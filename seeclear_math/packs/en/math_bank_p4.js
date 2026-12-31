(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['en']=r.LM_MATH_BANKS_BY_LANG['en']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Long ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">The notch is wide ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">Deep ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || 'Center', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">North</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Quantity') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'Let\'s count first ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ', then add one zero at the end of the product, resulting in ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        'Disassembled by vertical type: ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ' ； Add them together to obtain the result ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', plus ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ', resulting in a total of ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        'The tens digit is 0 multiplied by any number to get 0, so remember to add the units place to carry up: ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'Let\'s count first ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ', then add two zeros, okay ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, 'Which of the following numbers is closest to "' + a + ' × ' + b + '"" estimate results?',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', estimated to be approximately ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, 'Using vertical calculation "' + a + ' × ' + b + '", using the tens digit of the multiplier "' + tens + '" Ride away." ' + a + ', which equation are you actually calculating?',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        'Multiply by dozens of digits ' + tens + ' Representative ' + (tens * 10) + ', so the second row of subproducts is ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'Clever calculation: ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'Let\'s count first ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', multiply again ' + pack[2] + ' Sure ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, 'The school ordered it ' + q + ' Sleeve ' + item + ', sold per set ' + p + ' How much do you need to pay in total?',
        tot + ' Yuan', [(tot + p) + ' Yuan', (tot - q) + ' Yuan', (p + q) + ' Yuan'],
        'Total price = ' + p + ' × ' + q + ' = ' + tot + ' Yuan.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, 'The auditorium was lined up ' + rows + ' Rows of chairs, each row has one ' + seats + ' How many chairs are there in the auditorium?',
        tot + ' Zhang', [(rows + seats) + ' Zhang', (tot + seats) + ' Zhang', (tot - rows) + ' Zhang'],
        'Total = ' + seats + ' × ' + rows + ' = ' + tot + ' Zhang.', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'Multiplying any "two-digit number" by another "two-digit number" results in a product of how many digits it might be?',
        'Three-digit or four-digit number', ['It must be a three-digit number', 'It must be four digits', 'Two-digit or three-digit number'],
        'Minimum: 10 × 10 = 100 (three-digit number); Maximum: 99 × 99 = 9801 (four-digit number), so it can only be a three-digit or four-digit number.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, 'Calculate using the four-grid splitting method ' + a + ' × ' + b + ', take ' + a + ' Split into (' + a1 + ' + ' + a2 + '), take ' + b + ' Split into (' + b1 + ' + ' + b2 + '), what is the total product of the four squares combined?',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        'The four grids are respectively ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' (Do not miss the crossing of two squares!) )。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3', '1000'],
        [50, 60, '3', '3000'],
        [125, 80, '4', '10000'],
        [250, 40, '4', '10000']
      ]);
      return H.mkQ(2, 'Formula "' + pack[0] + ' × ' + pack[1] + ' How many \'0s\' are there at the end of the product of ""? (Be careful that multiplying produces an extra 0!) )',
        pack[2], ['1', '2', '5'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', ending with a total of ' + pack[2] + ' 0 (not just counting the original 0 of the two factors!) )。',
        { mode: 'mc', trap: 'Multiplying the factors produces an extra tail' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' Practice writing every day ' + perDay + ' Chinese characters, practiced continuously ' + weeks + ' In a week, how many words were written in total?',
        tot + ' One', [(perDay * weeks) + ' One', (perDay * weeks * 5) + ' One', (tot + perDay) + ' One'],
        '1 week = 7 days, ' + weeks + ' Week = ' + days + ' Heaven; Written together ' + perDay + ' × ' + days + ' = ' + tot + ' The word.',
        { mode: 'fill', trap: 'Hidden Quantity (1 week = 7 days)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['Egg tarts', 'Bread', 'Apple', 'Orange']);
      return H.mkQ(2, 'One ' + snack + ' Sell ' + price + ' Aunt Huang bought a "1.5 dozen" dollar. How much did she have to pay in total?',
        ans + ' Yuan', [(price * 12) + ' Yuan', (price * 6) + ' Yuan', (price * 15) + ' Yuan'],
        '"One and a half" = 12 + 6 = 18; Total price = ' + price + ' × 18 = ' + ans + ' Yuan.',
        { mode: 'fill', trap: 'Hidden quantity (one and a half = 18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'Zhihao\'s house is close to school ' + dist + ' He walks to and from school every day, "once back and forth."' + days + ' How many metres did you walk in a day of class?',
        ans + ' metres', [(dist * days) + ' metres', (ans + dist) + ' metres', (dist * 4 * days) + ' metres'],
        'Round-trip distance per day = ' + dist + ' × 2 = ' + (dist * 2) + ' metres; ' + days + ' Heaven walks together ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' Rice (do not owe 2!) )。',
        { mode: 'fill', trap: 'Forgot to multiply by 2 back and forth' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, 'Each encyclopedia is sold in bookstores ' + pBook + ' Each school bag is sold for a fee ' + pBag + ' Yuan. The library only bought it ' + books + ' How much do you need to pay in total for this encyclopedia?',
        ans + ' Yuan', [(ans + pBag) + ' Yuan', (books * pBag) + ' Yuan', (books * (pBook + pBag)) + ' Yuan'],
        'The price of the backpack is supernumerous; total price = ' + pBook + ' × ' + books + ' = ' + ans + ' Yuan.',
        { mode: 'fill', trap: 'Unnecessary information interference' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'Xiao Qing calculated "' + a + ' When ×12" and you accidentally misread 12 for 21, how much more is the result than the correct answer?',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        'Counted (21 - 12) = 9 ' + a + ', so there are many of them ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: 'Misread the multiplier to find the difference' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(Write word problems) Park tickets per adult ' + pAdult + ' Yuan, each child ' + pKid + ' Yuan. Led by 2 teachers ' + name + ' And ' + friends + ' When students visit the park, how much do all people need to pay for the ticket?',
        tot + ' Yuan', [(friends * pKid + adults * pAdult) + ' Yuan', (kids * pKid) + ' Yuan', ((kids + adults) * pKid) + ' Yuan'],
        'Total number of children = ' + name + ' (1 person)+ ' + friends + ' Students = ' + kids + ' Person! Horizontal: ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' Yuan.',
        { mode: 'word', trap: 'Main character and N classmates (main character missed +1)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(Thinking question) Use a number card "' + pack[0] + ' Each is done once, forming two two-digit multiplications to maximize the product. What is the largest product?',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        'Place the largest two numbers at the high position; the closer the two numbers get, the larger the product: ' + bestExpr + ' = ' + best + ' (Compare the two sets of swapped positions: ' + pack[2] + ' and ' + pack[3] + ', taking the larger one ' + best + ')。',
        { mode: 'word', trap: 'The maximum product of the set must have the smallest difference between the two numbers' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'Strike a zero at the end of both the dividend and the divisor: ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ', so Shang is ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        'Take ' + d + ' Roughly a dozen or so rounds are tested and verified for calculation ' + d + ' × ' + q + ' = ' + n + ', Shang Wei ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'First, look at the first two digits divided by ' + d + ' When you get ten quotients, move the next digit to continue division: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =(Write the quotient and remainder)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', remainder = ' + n + ' − ' + (d * q) + ' = ' + r + ' (The remainder must be less than the divisor.) ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, 'Calculate: ' + n + ' ÷ ' + d + ' =(Note that the quotient\'s units are insufficient, you need to add 0!) )',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Ten-digit quotient ' + (q / 10) + ' Then, the units remainder ' + r + ' Ratio divisor ' + d + ' Small, the units digit must be rounded to 0, okay ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, 'No vertical calculation is needed; judge "' + n + ' ÷ ' + d + ' What is the quotient of "?"',
        'Single digits', ['Double digits', 'Three digits', 'Four digits'],
        'The first two digits of the dividend ' + Math.floor(n / 10) + ' Less than the divisor ' + d + ', tens are not enough to equal the quotient of 1, so the quotient is a single digit.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'The calculated divisor is "' + d + ' When dividing by "", we often use the rounding method to ' + d + ' Regarded as ' + (Math.floor(d / 10) * 10) + ' Let\'s try the quotient. If you find that the quotient multiplied by the divisor is greater than the dividend, how should you adjust the quotient?',
        'Reduce the initial quotient by 1', ['Increase the initial quotient to 1', 'Add the remainder to the quotient', 'Switched to the five-entry method for recalculation'],
        'Rounding the divisor is too small, so the initial quotient tends to be too large, so if the product is too large, the quotient should be reduced by 1.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'A number divided by ' + d + ', Shang is ' + q + ', the remainder is ' + r + ' 。 What is the dividend of this?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'Dividend = divisor × quotient + remainder = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, 'In the equation "□ ÷ ' + d + ' = 15 … ★ In ", what is the maximum remainder ★ can be?',
        String(d - 1), [String(d), String(d + 1), '14'],
        'The remainder must be smaller than the divisor, so the maximum remainder = divisor - 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, 'The factory produced it ' + tot + ' A piece of mooncake, every piece ' + perBox + ' Packed into one box, how many boxes can it fit exactly?',
        boxes + ' Box', [(boxes + 1) + ' Box', (boxes - 1) + ' Box', (boxes + 10) + ' Box'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' Box.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'Teacher Chen bought it ' + qty + ' Piece ' + item + ', co-payed ' + tot + ' yuan, averaging each piece ' + item + ' How much does it sell for?',
        price + ' Yuan', [(price + 2) + ' Yuan', (price - 2) + ' Yuan', (qty) + ' Yuan'],
        'Unit price = ' + tot + ' ÷ ' + qty + ' = ' + price + ' Yuan.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, 'School trips are shared ' + people + ' Famous teachers and students depart, each tour bus can carry up to a maximum capacity ' + cap + ' People. How many tour buses do you need to rent at minimum?',
        need + ' vehicles', [full + ' vehicles', (need + 1) + ' vehicles', rem + ' vehicles'],
        people + ' ÷ ' + cap + ' = ' + full + ' (vehicles)... ' + rem + ' (person); the rest ' + rem + ' Passengers still need to rent one more vehicle (rounding up the method), so the total needs are met ' + full + ' + 1 = ' + need + ' vehicles.',
        { mode: 'fill', trap: 'Remainder logic: roundup (minimum required)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, 'Each piece ' + item + ' Sell ' + price + ' The sports festival budget is allowed ' + budget + ' yuan, and the maximum number of items you can buy ' + item + '?',
        q + ' Piece', [(q + 1) + ' Piece', rem + ' Piece', (q - 1) + ' Piece'],
        budget + ' ÷ ' + price + ' = ' + q + ' (Item)... ' + rem + ' (yuan); If the remaining balance is not enough, buy one item (trimming the tail), buy the most ' + q + ' Piece.',
        { mode: 'fill', trap: 'Remainder logic: Rounding off the tail (maximum buy)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'Using a simple method to calculate "' + n + ' ÷ ' + d + ' What are the quotient and remainder of the result? (Watch out for the remainder!) )',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'After crossing out one zero each from the dividend and the divisor, the quotient remains unchanged (still ' + q + '), but the remainder is reduced by 10 times, so one zero must be added, so the remainder is ' + r + ' (No ' + (r / 10) + '!)。',
        { mode: 'mc', trap: 'The quotient is invariant property: after zeroing, the remainder is left to zero' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'The bakery is baked ' + tot + ' Cookie, each ' + box + ' Fill a jar with cookies. At minimum, how many more cookies do you need to bake to fit all the cookies into just a few jars without any leftovers?',
        need + ' Block', [rem + ' Block', (full + 1) + ' Block', (box + rem) + ' Block'],
        tot + ' ÷ ' + box + ' = ' + full + ' (Can)... ' + rem + ' (block); The last jar is still owed ' + box + ' − ' + rem + ' = ' + need + ' Block.',
        { mode: 'fill', trap: 'The remainder is then supplemented (divisor minus remainder)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, 'To make the three-digit number "□ ' + mid + '8 ÷ ' + d + ' The quotient is a two-digit number. What is the minimum number to fill in the □ of the square?',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        'The quotient is a two-digit number, with the first two digits being "□ ' + mid + '" must be greater than or equal to." ' + d + ' 。 If filled ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' Not enough to divide, so fill in at least the few ' + minDigit + '!',
        { mode: 'fill', trap: 'Quotient number threshold value forgot to compare the one digit' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, 'The school library holds books and storybooks ' + a + ' The book happened to be a reference book ' + k + ' Times the number. How many reference books are there?',
        b + ' Original', [(a * k) + ' Original', (a - k) + ' Original', (b + 2) + ' Original'],
        'Storybooks are reference books ' + k + ' To find fewer reference books, division is required: ' + a + ' ÷ ' + k + ' = ' + b + ' Original.',
        { mode: 'fill', trap: 'Inverse multiples are misused in multiplication' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(Write the equation word problem) The farm has harvested ' + tot + ' The orange, every ' + perBox + ' Each box is sold per box ' + pBox + ' After packing, the remaining oranges are sold individually (sold individually). ' + pOne + ' yuan). How much yuan was collected from all sales?',
        rev + ' Yuan', [(boxes * pBox) + ' Yuan', ((boxes + 1) * pBox) + ' Yuan', (tot * pOne) + ' Yuan'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (Box)... ' + rem + ' (units); Total income = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' Yuan.',
        { mode: 'word', trap: 'Redistribution of the remainder calculates total income' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(Word problems) Supermarket A sells it ' + n1 + ' A box of milk in total ' + tot1 + ' Sold at Supermarket Yi ' + n2 + ' The same type of milk in the box ' + tot2 + ' Yuan. Which supermarket is on average cheaper per box? How much cheaper per box?',
        'Supermarket B offers 2 yuan cheaper per box', ['Supermarket A, each box is 2 yuan cheaper', 'Supermarket B offers 4 yuan cheaper per box', 'Both places have the same price'],
        'Supermarket A per box = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' yuan; Supermarket B per box = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' yuan; Supermarket B is cheaper per box ' + p1 + ' − ' + p2 + ' = 2 yuan.',
        { mode: 'word', trap: 'When comparing unit prices, do not directly compare the total price' });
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
      return H.mkQ(1, n + ' The number one ' + k + ' What are the multiples of ?',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        'Position ' + k + ' The multiples = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, 'List ' + pack[0] + ' All factors (points awarded only when all are correct):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Use pairs of rainbow bridges to find all divisors ' + pack[0] + ' The number of 1 must never be omitted or itself: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, 'Numbers ' + n + ' How many different factors are there in total?',
        fs.length + ' One', [(fs.length - 1) + ' One', (fs.length + 1) + ' One', (fs.length - 2) + ' One'],
        n + ' All the factors are ' + fs.join(', ') + ', a total of ' + fs.length + ' One.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, 'Which of the following numbers is? ' + n + ' Multiples of ?',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ', there is no remainder, hence ' + good + ' Yes ' + n + ' Multiples of .', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, 'Which of the following numbers is? ' + n + ' The factor?',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (Divisibility), therefore ' + good + ' Yes ' + n + ' Factors.', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, 'Count ' + n + ' What are the "greatest factor" and "least multiple" of ?',
        'All of them ' + n, ['1 and ' + n, n + ' And ' + (2 * n), '1 and ' + (2 * n)],
        'The smallest factor of any positive integer is 1, and the greatest factor is itself (' + n + ')； The smallest multiple is also itself (' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, 'Because ' + a + ' × ' + b + ' = ' + prod + ', which of the following statements is "correct"?',
        prod + ' Yes ' + a + ' Multiples of , ' + a + ' Yes ' + prod + ' Factors',
        [a + ' Yes ' + prod + ' Multiples of , ' + prod + ' Yes ' + a + ' Factors',
         prod + ' Yes ' + a + ' And ' + b + ' Factors',
         a + ' Yes ' + b + ' Multiples of'],
        'Remember the mnemonic: "Large numbers are multiples of decimals, small numbers are factors of large numbers."', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, 'Which of the following numbers is a multiple of 2 (even number)?',
        String(even), [String(odd1), String(odd2), String(odd3)],
        'Numbers with units digits 0, 2, 4, 6, and 8 are all multiples of 2, except for ' + even + ' Compliant.', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, 'Which of the following numbers is \'divisible by 5\'?',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        'Numbers with the units digit 0 or 5 are multiples of 5, ' + good + ' Compliant.', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'Without division, use numbers and to determine which of the following numbers is a multiple of 3?',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        'If you add up the digits and it is divisible by 3, the number is a multiple of 3: ' + good + ' The sum of all digits is divisible by 3.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, 'From 1 to ' + limit + ' How many are there in total? ' + n + ' Multiples of ?',
        cnt + ' One', [(cnt - 1) + ' One', (cnt + 1) + ' One', (cnt + 2) + ' One'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ', so it is shared ' + cnt + ' One.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, 'Take ' + n + ' Sheets of identical small square cardstock are assembled into a rectangle without gaps (excluding rotation and repetition, e.g., 2×6 and 6×2 count as the same type). How many different spelling methods are there?',
        pairs + ' Species', [(pairs * 2) + ' Species', (pairs + 1) + ' Species', (pairs - 1) + ' Species'],
        'The number of spellings equals ' + n + ' The factors of pairs of pairs (combined ' + getFactors(n).length + ' The factor is configured to form ' + pairs + ' Right), that is ' + pairs + ' Species.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'A mysterious number is simultaneously ' + k + ' The factor of , again ' + k + ' A multiple of . What is this mystery number?',
        String(k), ['1', String(2 * k), String(k * k)],
        'The largest divisor and smallest multiple of a number are both themselves, so satisfying both simultaneously can only be ' + k + '!',
        { mode: 'fill', trap: 'The maximum factor equals the smallest multiple' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, 'Count ' + n + ' How many different factors are there in total? (Be careful not to duplicate the match.) ' + s + ' × ' + s + '!)',
        fs.length + ' One', [(fs.length + 1) + ' One', (fs.length - 1) + ' One', (fs.length + 2) + ' One'],
        n + ' Factors of: ' + fs.join(', ') + ' 。 Because ' + s + ' × ' + s + ' = ' + n + '，' + s + ' Only counted once, so there are a single number of odd numbers (' + fs.length + ' Factor!',
        { mode: 'fill', trap: 'Perfect squares repeat factors only once' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, 'It is the "minimum" of multiples of 2, 3, and 5 ' + (ask3 ? 'Three' : 'Two') + ' What is the number of digits?',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        'If it is both a multiple of 2 and 5, the units digit must be 0; it must be divisible by 3, which is a multiple of 30, which is the minimum ' + (ask3 ? 'A three-digit number is 120' : 'The two-digit number is 30') + '。',
        { mode: 'fill', trap: '2/3/5 common multiples must have zero' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'Yes ' + lo + ' Arrived ' + hi + ' between, everything ' + n + ' What is the sum of multiples?',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'The multiple of the match is ' + list.join(', ') + ', the sum = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: 'Multiples within intervals omit the beginning and end or the number of incorrect answers' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, 'Regarding the number of factors in the number "1," which of the following statements is "correct"?',
        '1 has only 1 factor (which is 1 itself).', ['1 has 2 factors', '1 has no factor', '1 is not a factor of any other integer'],
        '1 has only 1 factor; and 1 is the smallest factor of all positive integers.', { mode: 'mc', trap: 'Mistakenly believe that all numbers have at least 2 factors' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, 'List all "Are." ' + pack[0] + ' The factor of , again ' + pack[1] + ' (points awarded only if all pairs are correct):',
        pack[2], [pack[3], pack[4], pack[5]],
        'First, look for it ' + pack[0] + ' and then sift through the possible factors ' + pack[1] + ' Divisibility: ' + pack[2] + ' (Do not omit anything.) ' + pack[1] + ' And ' + pack[0] + ' Itself! )。',
        { mode: 'mc', trap: 'Dual-Condition Filtering (Including Head and Tail Itself)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(Discussion question) Three-digit number "' + d1 + '□' + d2 + '" is a multiple of 3. What number can be filled in the "largest" in square □? How many numbers are there that can be filled?',
        'Maximum fill ' + maxX + ', a total of ' + cands.length + ' One',
        ['Maximum fill ' + (maxX - 3) + ', a total of ' + (cands.length - 1) + ' One', 'Maximum 9, total 3', 'Maximum fill ' + maxX + ', a total of ' + (cands.length - 1) + ' One'],
        'The sum of all digits = ' + d1 + ' + ' + d2 + ' + □ must be a multiple of 3 and can be filled ' + cands.join(', ') + ', maximum fill ' + maxX + ', a total of ' + cands.length + ' (Note that 0 can be filled in the tens place!) )。',
        { mode: 'mc', trap: 'Ten-digit grid leak 0' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(Write word problems) PE class has it ' + tot + ' The teacher divides students evenly, requiring each group to be between 4 and 10 (including 4 and 10), and no student is allowed to be left alone. How many different divisions are there?',
        valid.length + ' Species', [(valid.length + 1) + ' Species', (valid.length - 1) + ' Species', getFactors(tot).length + ' Species'],
        'Each group must have a certain number of members ' + tot + ' The factors between 4 and 10 are: ' + valid.join(', ') + ', so it is shared ' + valid.length + ' Species Division.',
        { mode: 'word', trap: 'Factor group problems with interval constraints' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, 'Request ' + pack[0] + ' And ' + pack[1] + ' Greatest common factor (H.C.F.):',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' And ' + pack[1] + ' The largest common divisor of is ' + h + ' (Don\'t miscalculate L.C.M.!) )。', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, 'Request ' + pack[0] + ' And ' + pack[1] + ' Least common multiple (L.C.M.):',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' And ' + pack[1] + ' The first identical multiple is ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, 'List ' + pack[0] + ' And ' + pack[1] + ' (all common divisors are scored only when all pairs are paired):',
        pack[2], [pack[3], pack[4], pack[5]],
        'First, find H.C.F., then list all the factors of H.C.F. to obtain all common factors: ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, 'List ' + pack[0] + ' And ' + pack[1] + ' The "first three common multiples" (points awarded only when all are correct):',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'All common multiples are L.C.M. (' + l + ' Multiples of ) are: ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'Known ' + bg + ' Yes ' + sm + ' multiples of , then ' + sm + ' And ' + bg + ' What are the H.C.F. and L.C.M., respectively?',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        'When the large number is a multiple of the small: the decimal is H.C.F. (' + sm + '), the large number is L.C.M. (' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' And ' + pack[1] + ' What are the H.C.F. and L.C.M., respectively?',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' and ' + pack[1] + ' There is no common divisor greater than 1 (coprime), so H.C.F. = 1, L.C.M. = product of two numbers = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, 'Between 1 and 100, ' + pack[0] + ' And ' + pack[1] + ' What is the greatest common multiple?',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', maximum common multiple = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, 'The least common multiple (L.C.M.) of two numbers is ' + l + ', the nth of these two numbers ' + k + ' What are the common multiples?',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        'Position ' + k + ' The common multiple = L.C.M. × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'The greatest common divisor (H.C.F.) of numbers A and B is ' + h + ', How many common factors do numbers A and B have in total?',
        fs.length + ' One', [(fs.length - 1) + ' One', (fs.length + 1) + ' One', '1'],
        'All common factors of two numbers, namely H.C.F. (' + h + ') all factors: ' + fs.join(', ') + ', in total ' + fs.length + ' One.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'Bus A is every one ' + pack[0] + ' Every minute, there is a bus number B ' + pack[1] + ' Every minute, the bus departs. Both buses depart simultaneously at 8:00 AM. What is the fastest time after the same departure?',
        pack[2] + ' minutes', [H.gcd(pack[0], pack[1]) + ' minutes', (pack[0] + pack[1]) + ' minutes', (pack[2] * 2) + ' minutes'],
        'Find the same results again, then find L.C.M. (' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' minutes.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, 'There are two ribbons, one red and one blue, each of different lengths ' + pack[0] + ' cm and ' + pack[1] + ' cm. To cut both strips into equal segments with no leftovers, what is the maximum length per segment in cm?',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        'To find the longest length of each segment, find H.C.F. (' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'For any two positive integers, which of the following must hold?',
        'The least common divisor is always 1; there is no greatest common multiple',
        ['The greatest common multiple is always the product of two numbers', 'The least common multiple is always less than the greatest common divisor', 'Two numbers must have no common divisor 1'],
        '1 is a factor of any number, so its least common divisor must be 1; multiples can extend infinitely, so there is no greatest common multiple.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, 'Separate the two strips ' + pack[0] + ' cm and ' + pack[1] + ' cm, cut into the longest and equal segments (no leftovers). "How many segments can be cut into total?" (Be careful not to ask about the number of segments!) )',
        seg + ' Section', [pack[2] + ' Section', (pack[0] / pack[2]) + ' Section', (pack[1] / pack[2]) + ' Section'],
        'Maximum length per segment = H.C.F.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm； Total number of segments = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' Paragraph (Don\'t just answer H.C.F.! )。',
        { mode: 'fill', trap: 'H.C.F. applications often mistakenly answer the length of each paragraph rather than the total number of paragraphs' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, 'Jia Zhong is always present ' + pack[0] + ' Every minute it rings, every two bells ' + pack[1] + ' It rings once every minute. Two bells ring simultaneously at 8:00 AM. When will the next simultaneous ring be at what time in the morning?',
        'Morning ' + pack[3], ['8 AM: ' + (pack[0] + pack[1]), '8 AM: ' + pack[1], '10:00 AM'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' minutes; 8:00 AM added ' + pack[2] + ' Minutes = morning ' + pack[3] + '。',
        { mode: 'mc', trap: 'L.C.M. Turn clock face carry time' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, 'Use length ' + pack[1] + ' cm, width ' + pack[0] + ' Rectangular stickers of cm are pieced together without overlap into a smallest square. How many of these stickers are needed?',
        blocks + ' Zhang', [side + ' Zhang', ((side / pack[0]) + (side / pack[1])) + ' Zhang', (blocks * 2) + ' Zhang'],
        'Minimum side length of a square = L.C.M. (' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm； Long-term demand ' + (side / pack[1]) + ' Zhang, broad border needs ' + (side / pack[0]) + ' Zhang, shared needs ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' Zhang (not directly answering the side chief.) ' + side + '!)。',
        { mode: 'fill', trap: 'L.C.M. forgot to multiply by the length and width of a square when trying to form a square' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, 'Teacher ' + pack[0] + ' Sugar grains and coarse ' + pack[1] + ' The cookies are evenly distributed to the children with the most parts, and there are no leftovers. How many pieces of candy and cookies does each person get in total?',
        each + ' Piece', [kids + ' Piece', (pack[0] / kids) + ' Piece', (pack[1] / kids) + ' Piece'],
        'Maximum number = H.C.F.(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' People; Each person gets their share ' + (pack[0] / kids) + ' Sugar + ' + (pack[1] / kids) + ' Cookie = ' + each + ' Piece.',
        { mode: 'fill', trap: 'Ask about the total number of cases per person, not the number of cases' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'A bag of marbles contains more than 10 pieces, regardless of the evenly distributed portion ' + pack[0] + ' The person is still ' + pack[1] + ' Everyone always has \'one ball left.\' How many balls are there in this bag?',
        ans + ' grain', [pack[2] + ' grain', (pack[2] - 1) + ' grain', (pack[0] * pack[1] + 1) + ' grain'],
        'First, find L.C.M. (' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ', plus the remaining 1 piece ' + ans + ' grain.',
        { mode: 'fill', trap: 'For the same remainder problem, you need L.C.M. + remainder' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'The number A is ' + pack[0] + ', the greatest common divisor of numbers A and B is ' + pack[2] + ', the least common multiple is ' + pack[3] + ' 。 What is the number B?',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        'Using the property "A × B = H.C.F. × L.C.M.": B = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: 'Back-deducting the unknown (product of two numbers = HCF × LCM)' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(Listing word problems) Xiao Ming each time ' + pack[0] + ' Every day, Xiao Qing goes to the library ' + pack[1] + ' Visiting the library once a day. They are in May ' + startDay + ' May I ask on which day in May they will meet again at the library?',
        'May ' + nextDay + ' Day', ['May ' + pack[2] + ' Day', 'May ' + (startDay + pack[0] + pack[1]) + ' Day', 'May ' + (nextDay - 1) + ' Day'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' Days; From May ' + startDay + ' and from the start of the day, the increase was ' + pack[2] + ' Day = May ' + nextDay + ' Day (Do not answer directly ' + pack[2] + ' but forgot to add the starting date ' + startDay + '!)。',
        { mode: 'word', trap: 'Forgot to add the start date in the date calculation' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(Write a word problem) Make one sheet longer ' + pack[0] + ' cm, width ' + pack[1] + ' cm, cut into several squares of the same size and largest area, with no paper left. How many squares can be cut out in total?',
        cnt + ' Zhang', [side + ' Zhang', ((pack[0] / side) + (pack[1] / side)) + ' Zhang', (cnt * 2) + ' Zhang'],
        'Maximum side length of a square = H.C.F. (' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm； and long enough to be trimmed ' + (pack[0] / side) + ' Zhang, wide enough to be cut ' + (pack[1] / side) + ' Zhang, together ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' Zhang.',
        { mode: 'word', trap: 'Rectangle cuts the largest square (HCF then find the number of sheets)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'Multiply and divide first, then add and subtract: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'First, calculate the division method ' + b + ' ÷ ' + d + ' = ' + q + ', then count ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, 'Calculate: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Let\'s count in parentheses: ' + a + ' + ' + b + ' = ' + (a + b) + ', multiply again ' + c + ' Sure ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, 'Calculate: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        'Let\'s count in parentheses: ' + a + ' − ' + b + ' = ' + (a - b) + ', then divide by ' + d + ' Sure ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, 'Calculate: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'First, calculate the two-sided multiplication: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'According to the distributive property of multiplication, (' + a + ' + ' + b + ') × ' + c + ' Which of the following equations equals this?',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        'Distributive law of multiplication: Each term in parentheses is multiplied by ' + c + ', that is ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'Using the properties of multiplicative distributions to calculate cleverly: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        'Extract the common divisors ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'Using the properties of multiplicative distributions to calculate cleverly: ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        'Extract the common divisors ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'Using the multiplicative distribution property to calculate cleverly: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        'Take ' + k + ' Split into (100+ ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'Using the multiplicative distribution property to calculate cleverly: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        'Take ' + k + ' Written as (100 - ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'Clever calculation: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Subtracting two numbers in a row equals the sum of the subtractions: ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' I bought it ' + qty + ' A set of stationery, each set includes one book ' + p1 + ' Yuan notebook and one piece ' + p2 + ' How much yuan must be paid in total? (Listed in parentheses)',
        tot + ' Yuan', [(p1 + p2 * qty) + ' Yuan', (p1 * qty + p2) + ' Yuan', (tot + p2) + ' Yuan'],
        'Horizontal: (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' Yuan.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'Clever calculation: ' + a + ' × 99 + ' + a + ' =(Note the later one.) ' + a + ' Equal ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: 'Distribution law hides ×1 item' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, 'Calculate: ' + a + ' ÷ ' + b + ' × ' + c + ' =(Note: Multiplication and division of the same level must be done from left to right!) )',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'Multiplication and division of the same level must be calculated from left to right: ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', multiply again ' + c + ' Sure ' + ans + ' (Do not multiply first and divide later!) )。',
        { mode: 'fill', trap: 'For same-degree multiplication errors, right-side multiplication is calculated first' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, 'Calculate: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'Addition or subtraction of the same level must be done from left to right: ' + a + ' − ' + b + ' = ' + (a - b) + ', and more ' + c + ' Sure ' + ans + ' (Do not mistakenly add +.) ' + c + ' Put it inside the minus bracket to get a minus! )。',
        { mode: 'fill', trap: 'Mistakenly taking a-b+c as a-(b+c)' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, 'Which of the following equations has \'not equal\' on both sides? (Note: Division does not separate the divisors!) )',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12, but 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50, the two are completely unequal!',
        { mode: 'mc', trap: 'Misuse of the distributive law for divisors' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'Using the property of continuous division to calculate cleverly: ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        'Dividing two numbers equals the product of dividing by two numbers: ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: 'Consecutive division mistakenly subtracts the divisors or divides the next part first' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'Xiaolang originally existed ' + tot + ' Yuan, to buy books and use them ' + spent + ' After the Yuan dynasty, the remaining money was divided evenly ' + days + ' Heaven creates pocket money. Which horizontal equation correctly calculates the daily allowance?',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        'You must first find the remainder (start and subtract using parentheses), then divide by ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: 'Comprehensive list missing parentheses (horizontal column errors full question, 0 points)' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(For equation application problems, parentheses must be used) ' + name + ' I bought it with 200 yen ' + q + ' Box per box ' + p + ' The remaining amount is divided equally among the two sisters. How much does each sister receive?',
        each + ' Yuan', [rem + ' Yuan', (paid - p * q / 2) + ' Yuan', (each + 5) + ' Yuan'],
        'Horizontal: (200 - ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' Yuan.',
        { mode: 'word', trap: 'You must include parentheses to list the formula (otherwise, subtract before you get the error).' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(Advanced calculation) Instead of hard calculations, use the distributive properties of multiplication to calculate cleverly: ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        'Take ' + (2 * c) + ' × ' + halfB + ' Transliterated as ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + ' ； Pull it out again ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: 'Multiplying is converted and then the distributive law of multiplication is applied' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Which of the following fractions is a "proper fraction"?',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 and 1/' + d],
        'The numerator of a proper fraction must be less than the denominator (value less than 1), and only ' + n + '/' + d + ' Compliant.', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, 'Which of the following fractions is an "improper fraction"?',
        n + '/' + d, [(d - 1) + '/' + d, '2 and 1/' + d, '1/' + d],
        'The numerator of an improper fraction is greater than or equal to the denominator (value ≥ 1), hence ' + n + '/' + d + ' It is an improper fraction.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, 'Put the fractional "' + w + ' Also ' + r + '/' + d + '" is converted to an improper number:',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        'Numerator = integer × denominator + original numerator = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + ', the denominator remains unchanged, we get ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, 'Put the improper fraction "' + num + '/' + d + '" is converted to a mixed number:',
        w + ' Also ' + r + '/' + d, [(w - 1) + ' Also ' + (r + d) + '/' + d, r + ' Also ' + w + '/' + d, (w + 1) + ' Also ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + ', the quotient is the integer part, the remainder is the numerator, and we get ' + w + ' Also ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, 'Put the improper fraction "' + num + '/' + d + '" converted to an integer:',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (No remainder), which exactly equals the integer number ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, 'Put the integer "' + w + '" is written as the denominator ' + d + ' Improper fractions of:',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ', so ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' Also ' + r + '/' + d + ' How many 1/ are there in total? ' + d + '?',
        cnt + ' One', [(w + r) + ' One', (w * d) + ' One', r + ' One'],
        'First, convert it into an improper fraction ' + cnt + '/' + d + ', that is, shared ownership ' + cnt + ' Individual 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' Also ' + r + '/' + d + '"" equals which of the following expressions?',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        'A mixed number means that the integer part "adds" the proper fraction part, i.e., ' + w + ' + ' + r + '/' + d + ' (Not multiply!) )。', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, 'Improper fraction "' + num + '/' + d + '" is located between which two adjacent integers?',
        w + ' And ' + (w + 1), [(w - 1) + ' And ' + w, (w + 1) + ' And ' + (w + 2), '0 and 1'],
        num + '/' + d + ' = ' + w + ' Also ' + r + '/' + d + ', greater than ' + w + ' And it is smaller than ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, 'Comparing sizes: "' + w + ' Also ' + r + '/' + d + '" and "' + rightNum + '/' + d + ' Which one is larger?',
        rightNum + '/' + d + ' Larger', [w + ' Also ' + r + '/' + d + ' Larger', 'The two are equal', 'Cannot be compared to others'],
        w + ' Also ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, 'Put the improper fraction "' + num + '/' + d + '" is reduced to a mixed number, and approximates to the simplest:',
        w + ' And 1/2', [w + ' Also ' + half + '/' + d, (w + 1) + ' And 1/2', w + ' Also 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' Also ' + half + '/' + d + ', about the simplest possible way ' + w + ' And 1/2.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, 'Take ' + a + ' Distribute the pizza evenly ' + d + ' How many yuan did each student receive? (Answer with scores)',
        w + ' Also ' + r + '/' + d + ' Block', [d + '/' + a + ' Block', (w + 1) + ' Block', w + ' Also ' + d + '/' + r + ' Block'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' Also ' + r + '/' + d + ' Block.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, 'Fraction "' + d + '/' + d + ' Which fraction does it belong to?',
        'Improper fractions', ['True fractions', 'Mixed numbers', 'It is neither a true score nor an improper fraction'],
        'The definition of an improper fraction is that the numerator is greater than or equal to the denominator (value ≥ 1), hence ' + d + '/' + d + ' (= 1) is an improper fraction!',
        { mode: 'mc', trap: 'The numerator equals the denominator, mistakenly taking it as a true fraction' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'If "a/' + d + '" is the greatest proper fraction, "b/' + d + '" is the smallest improper fraction (both a and b are positive integers). Find the value of a + b:',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        'The numerator of the largest proper fraction a = ' + (d - 1) + ' ； The smallest improper fraction numerator b = ' + d + ' (Do not mistake this for the truth.) ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: 'The least improper fraction mistakenly believes the numerator is d+1' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, 'Take the integer number ' + w + ' Borrow 1 Rewrite fractional form: ' + w + ' = ' + (w - 1) + ' □/' + d + ', how much should be filled in the □ square?',
        String(d), [String(w), '1', String(d - 1)],
        '1 lending = ' + d + '/' + d + ', so ' + w + ' = ' + (w - 1) + ' Also ' + d + '/' + d + '。',
        { mode: 'fill', trap: 'Borrow 1 to split the cake and rewrite the denominator with the same numerator' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'Abdicate and rewrite the pastry: "' + w + ' Also ' + r + '/' + d + ' = ' + (w - 1) + ' □/' + d + ' How much should be filled in the □ square?',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        'Borrow 1 from the integer to transform into ' + d + '/' + d + ', plus the original ' + r + '/' + d + ' Sure ' + newR + '/' + d + ' (Not an extra 10!) )。',
        { mode: 'fill', trap: 'Borrowing 1 with fractions mistakenly thinks adding 10' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, 'Arrange the following four numbers in ascending order: 2, 9/5, 1, then 3/5, 11/5 (points awarded only if all are correct):',
        '1 and 3/5 < 9/5 < 2 < 11/5',
        ['9/5 < 1 and 3/5 < 2 < 11/5', '1 and 3/5 < 2 < 9/5 < 11/5', '11/5 < 2 < 9/5 < 1 and 3/5'],
        'Fully converted to improper fractions with the same denominator: 1 and 3/5 = 8/5, 9/5, 2 = 10/5, 11/5, from smallest to largest, i.e., 1 and 3/5< 9/5 < 2 < 11/5.',
        { mode: 'mc', trap: 'Mixed form score comparison ranking' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, 'Scores that do not meet the standards "' + w + ' Also ' + extra + '/' + d + '" is organized into standard mixed numbers (the fraction part must be the simplest proper fraction):',
        trueW + ' Also ' + trueR + '/' + d,
        [w + ' Also ' + trueR + '/' + d, (trueW + 1) + ' Also ' + trueR + '/' + d, trueW + ' Also ' + extra + '/' + d],
        extra + '/' + d + ' = 1 Again ' + trueR + '/' + d + ', plus an integer ' + w + ' Sure ' + trueW + ' Also ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: 'Improper fractions are rounded up to integers' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(Review question) Improper fraction "' + num + '/' + d + '" At minimum, how many \'1/ s\' should be added. ' + d + '", can it become the smallest integer? What is that integer?',
        'Plus ' + need + ' , becomes an integer ' + nextW,
        ['Plus ' + r + ' , becomes an integer ' + nextW, 'Plus ' + need + ' , becomes an integer ' + w, 'Plus ' + (need + d) + ' , becomes an integer ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' Also ' + r + '/' + d + ', distance to the next integer ' + nextW + ' Still not enough ' + need + '/' + d + ', that is ' + need + ' Individual 1/' + d + '。',
        { mode: 'mc', trap: 'Fill in to the next integer' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(Write the word problem) Take ' + kg + ' Kilometres are evenly divided ' + bags + ' Bags, how much does each bag weigh? (Answer with the simplest fraction)',
        ans + ' Kilograms', [H.frac(bags, kg) + ' Kilograms', Math.floor(kg / bags) + ' Kilograms', (Math.floor(kg / bags) + 1) + ' Kilograms'],
        'Horizontal layout: ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' kilograms (note to keep it to the simplest!) )。',
        { mode: 'word', trap: 'Division is simplified to the simplest of the numbers with fractions' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, 'The rectangle in the attached image is divided equally. How much of the colored part of the entire image does it occupy? (It must be kept to the minimum)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        'The entire map is divided ' + pack[0] + ' Fen, coloring ' + pack[1] + ' Share, that is ' + pack[1] + '/' + pack[0] + ', approximately as simple as ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Expanded Score Fill-in-the-Blank: ' + n + '/' + d + ' = □/' + (d * k) + ', how much should be filled in the □ square?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        'The denominator is derived from ' + d + ' Ride ' + k + ' Change ' + (d * k) + ', the numerator is also multiplied ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, 'Expanded Score Fill-in-the-Blank: ' + n + '/' + d + ' = ' + (n * k) + '/□, how much should be filled in the □ box?',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        'The numerator is multiplied ' + k + ', the denominator is also multiplied ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, 'Convert the fraction "' + nn + '/' + dd + '" Approximate to the simplest:',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        'The numerator and denominator are divided by the greatest common divisor ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, 'Which of the following fractions is \'already the simplest fraction\'?',
        base, ['6/9', '8/12', '10/15'],
        base + ' The numerator and denominator of the numerator have only a common divisor of 1 and cannot be further reduced; The other three terms can all continue to be reduced.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, 'Which of the following fractions is related to "' + base[0] + '/' + base[1] + '" Equal?"',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        'The numerator and denominator are multiplied together ' + k + ' Sure ' + eq + ' (Never add the same number to the denominator at the same time!) )。', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, 'Complete equivalent scores: ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + ' □ How much should be filled?',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        'From ' + n + '/' + d + ' Expansion ' + k2 + ' Multiple: ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 Larger', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', '7/10 Larger', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 Larger', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', '4/5 Larger', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, 'Using expansion comparison "' + pack[0] + '" and "' + pack[1] + ' Which one is larger?',
        pack[2], [pack[2] === pack[0] + ' Larger' ? pack[1] + ' Larger' : pack[0] + ' Larger', 'The two are equal', 'Cannot be compared to others'],
        'Common Points Comparison: ' + pack[3] + ', so ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, 'Put the fractional "' + w + ' Also ' + (base[0] * k) + '/' + (base[1] * k) + '" Approximate to the simplest:',
        w + ' Also ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' Also ' + base[0] + '/' + base[1], w + ' Also ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' Also ' + base[0] + '/' + base[1]],
        'The reduction only divides the numerator and denominator of the fractional part by the same as the denominator ' + k + ', the integer part ' + w + ' If not unchanged, it is obtained ' + w + ' Also ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, 'Put "' + (base[0] * k) + '/' + (base[1] * k) + '" Approximate to the simplest fraction:',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        'The greatest common divisor of the numerator and denominator is ' + k + ', dividing by the same as ' + k + ' Sure ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, 'Class 4A has a total of these ' + tot + ' Among them, ' + part + ' Some wear glasses. What percentage of the class do students who wear glasses? (Approximate to the simplest)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' The approximate simplicity and straightforwardness are the most straightforward ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, 'If you add 2 to the numerator and denominator of the proper fraction "2/3" to make it "4/5," what changes will the fraction\'s value change?',
        'It got bigger', ['and remained unchanged', 'It has become smaller', 'Double the original amount'],
        'Expansion can only be used with multiplication, not with addition! 2/3 = 10/15, 4/5 = 12/15; adding positive numbers makes the proper fraction larger.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, 'To put the fraction "' + n + '/' + d + '" numerator added ' + addN + ', To keep the fraction size unchanged, how much should the denominator be added?',
        String(addD), [String(addN), String(d * k), String(k)],
        'The molecule is derived from ' + n + ' Change ' + (n + addN) + ' (Multiplied.) ' + k + ' multiply), so the denominator must also be multiplied ' + k + ' Change ' + (d * k) + ', that is, add ' + (d * k) + ' − ' + d + ' = ' + addD + ' (Do not add them together.) ' + addN + '!)。',
        { mode: 'fill', trap: 'Numerator addends to find the denominator should be added (convert multiples first)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 minutes', '1 hour', '3/4', '45/60', '9/20', '4/5'],
        ['40 minutes', '1 hour', '2/3', '4/10', '2/5', '3/5'],
        ['25 centimetres', '1 metre', '1/4', '1/40', '25/100', '1/5'],
        ['600 millilitres', '1 litre', '3/5', '3/50', '6/10', '2/3'],
        ['750 grams', '1 kilogram', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + '" is "' + pack[1] + ' What fraction of "" is it? (Must be shortened to the minimum)',
        pack[2], [pack[3], pack[4], pack[5]],
        'First convert to the same unit, then reduce it: ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: 'Unit conversion to fractions is about as simple as possible' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, 'Which of the following fractions falls between "' + pack[0] + '" and "' + pack[1] + '" between?"',
        pack[2], [pack[3], pack[4], pack[5]],
        'Expanding both ends to the same denominator allows you to immediately identify the fraction in between which is ' + pack[2] + '。',
        { mode: 'mc', trap: 'To find the middle fraction between two fractions, the score must be expanded' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, 'Arrange "2/3, 5/8, 7/12" from largest to smallest (points awarded only if all are correct):',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        'Common denominator 24: 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24, so 2/3 > 5/8 > 7/12.',
        { mode: 'mc', trap: 'Sorting of three numbers with different denominators (common denominator)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, 'Looking at the attached image, what percentage of the entire picture is the blank (uncolored)] part? (To keep it simple, pay attention to the blank questions in the question!) )',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        'Blank exists ' + (pack[0] - pack[1]) + ' Accounting for the entire image ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' (Do not answer the coloring part incorrectly.) ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: 'Reverse ask for blank uncolored areas' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 and 2/3'], [7, 4, '1 and 3/4'], [9, 4, '2 and 1/4'], [11, 5, '2 and 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, 'Put the improper fraction "' + (base[0] * k) + '/' + (base[1] * k) + '" is reduced to the simplest and reduced to a mixed number:',
        base[2], [base[0] + '/' + base[1], '1 and 1/' + base[1], '3 and 1/' + base[1]],
        'First, divide by the same method ' + k + ' Sure ' + base[0] + '/' + base[1] + ', then convert to a mixed number ' + base[2] + '。',
        { mode: 'fill', trap: 'Improper fractions are forgotten to convert to mixed fractions or forget to reduce them' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(Thinking question) A fraction that is reduced to its simplest value is "' + base[0] + '/' + base[1] + '", and its original sum of the numerator and denominator is ' + sum + ' 。 What was this original score?',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        'The sum of the simplest fraction numerator and denominator is ' + (base[0] + base[1]) + ' ； Expansion multiples = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + ' ； Original fraction = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: 'Reduce the pre-fraction ratio and multiplication accordingly' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Write word problems) One pizza of the same size, ' + p[0] + ' Ate 3/4 of them, ' + p[1] + ' He ate 9/12, and Xiao Xuan ate 5/6. Who ate the most? Which two people ate the same amount?',
        'Xiaoxuan had the most of them; ' + p[0] + ' And ' + p[1] + ' Equally',
        [p[1] + ' most; ' + p[0] + ' Just as many as Xiao Xuan', p[0] + ' At most; The three are all different', 'The three of them ate the same amount'],
        'Common division to 12: 3/4 = 9/12 (hence ' + p[0] + ' and ' + p[1] + ' and 5/6 = 10/12 is the largest, so Xiao Xuan has the most!',
        { mode: 'mc', trap: 'Equivalent fraction recognition and three-way comparison' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, 'Calculate: ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (approximately to the simplest)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        'For addition with the same denominator, the denominator remains unchanged, numerator addition: (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, 'Calculate: ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (approximately to the simplest)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, 'Calculate: 1 - ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1 Again ' + n + '/' + d, H.frac(d - n + 1, d)],
        'Convert 1 to ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, 'Calculate: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (answer with the simplest fraction)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        'The numerators are added together ' + (a + b) + '/' + d + ', and convert to the simplest fraction to get ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Calculate: ' + w1 + ' Also ' + a + '/' + d + ' + ' + w2 + ' Also ' + b + '/' + d + ' = (approximately to the simplest)',
        ans, [(w1 + w2) + ' Also ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        'Integer plus integer, fraction plus score: (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Calculate: ' + w1 + ' Also ' + a + '/' + d + ' + ' + w2 + ' Also ' + b + '/' + d + ' = (answer with the simplest fraction)',
        ans, [(w1 + w2) + ' Also ' + (a + b) + '/' + d, (w1 + w2) + ' Also ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        'Integer ' + (w1 + w2) + ', the score is obtained ' + (a + b) + '/' + d + ' (Rounding up to 1!) ), organize and simplify to get it ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, 'Calculate: ' + w1 + ' Also ' + a + '/' + d + ' − ' + w2 + ' Also ' + b + '/' + d + ' = (approximately to the simplest)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        'Subtract the integer to get it ' + (w1 - w2) + ', subtracting the numerator to obtain it ' + (a - b) + '/' + d + ', which is simplified to obtain the result ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' Also ' + (d - r) + '/' + d;
      return H.mkQ(1, 'Calculate: ' + w1 + ' − ' + w2 + ' Also ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' Also ' + r + '/' + d, (w1 - w2) + ' Also ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' Also ' + r + '/' + d],
        'Take ' + w1 + ' Break it down ' + (w1 - 1) + ' Also ' + d + '/' + d + ', then subtract ' + w2 + ' Also ' + r + '/' + d + ' = ' + ans + ' (Do not forget to return 1!) )。', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, 'Calculate: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (answer with the simplest fraction)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, 'Calculate: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (approximately to the simplest)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        'Count from left to right: (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'The red cord is long ' + w1 + ' Also ' + a + '/' + d + ' metres, the blue cord is long ' + w2 + ' Also ' + b + '/' + d + ' metres, how many metres is the total length of the two ropes? (Approximate to the simplest)',
        ans + ' metres', [(w1 + w2) + ' And 6/8 metre', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' metres', (w1 + w2 + 1) + ' metres'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' And 6/8 = ' + ans + ' metres.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'Inside the bottle ' + w + ' Also ' + r + '/' + d + ' Drink the orange juice ' + drink + '/' + d + ' After litres, how many litres of orange juice are left?',
        w + ' Also ' + (r - drink) + '/' + d + ' Rise', [(w - 1) + ' Also ' + (r - drink) + '/' + d + ' Rise', w + ' Also ' + (r + drink) + '/' + d + ' Rise', (r - drink) + '/' + d + ' Rise'],
        w + ' Also ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' Also ' + (r - drink) + '/' + d + ' Rise.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, 'Calculate: ' + w1 + ' Also ' + a + '/' + d + ' − ' + w2 + ' Also ' + b + '/' + d + ' =(Beware of insufficient molecules and may step down and break the pie!) )',
        ans, [(w1 - w2) + ' Also ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        'Molecule ' + a + ' ＜ ' + b + ', you must borrow 1 piece to split the cake: ' + w1 + ' Also ' + a + '/' + d + ' = ' + (w1 - 1) + ' Also ' + (a + d) + '/' + d + ', subtract ' + w2 + ' Also ' + b + '/' + d + ' Sure ' + ans + ' (Do not use it backwards.) ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: 'Partial regression subtraction mistakenly reverses numerator' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Calculate: ' + wTot + ' − (' + wSub + ' Also ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'First, calculate the parentheses = ' + wSub + ' Also ' + (b + c) + '/' + d + ', and then by ' + wTot + ' Subtract the abdication, and you get it ' + ans + '。',
        { mode: 'fill', trap: 'Expansion of the minus sign outside parentheses remains unchanged' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, 'Calculate: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (Pay attention but don\'t calculate first.) ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'Addition or subtraction of the same level must be done from left to right: ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ', and more ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Mistakes in addition and subtraction at the same level count as right-side additions' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ' The backpack is heavy ' + w1 + ' Also ' + a + '/' + d + ' kilograms, compared to ' + p[1] + ' The backpack is \'heavy\' 1 again ' + b + '/' + d + ' Kilograms. ' + p[1] + ' How much does a backpack weigh? (About to the simplest)',
        ans + ' Kilograms', [H.mixedFrac(w1 * d + a + d + b, d) + ' Kilograms', H.mixedFrac(diffN + d, d) + ' Kilograms', (w1 - 1) + ' Another quarter kilogram'],
        p[0] + ' Heavier, hence ' + p[1] + ' Lighter than the lighter method, subtraction: ' + w1 + ' Also ' + a + '/' + d + ' - 1 Again ' + b + '/' + d + ' = ' + ans + ' kilograms (see \'weight\'—do not mistakenly use addition!) )。',
        { mode: 'fill', trap: 'Reverse comparison leads to weight but diminishing and relinquishing position' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, 'One long ' + orig + ' Cut off the rice ribbons first ' + u1 + '/' + d + ' Rice, then cut it off ' + u2 + '/' + d + ' metres, how much rice remains? (Approximate to the simplest)',
        ans + ' metres', [H.mixedFrac(orig * d - u1, d) + ' metres', H.mixedFrac(remN + d, d) + ' metres', (orig - 1) + ' And 2/3 metre'],
        'Cut off 10/6 = 1 and 2/3 metres; Still remaining ' + orig + ' - 1 and 2/3 = ' + ans + ' metres.',
        { mode: 'fill', trap: 'After subtracting two points in a row, it is absent and simplified' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Clever calculation: ' + w1 + ' Also ' + a + '/' + d + ' − ' + w2 + ' Also ' + b + '/' + d + ' + ' + w3 + ' Also ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        'Move with symbols to complete the list first :(' + w1 + ' Another 2/7+ ' + w3 + ' 5/7) - ' + w2 + ' And 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' And 4/7 = ' + ans + '。',
        { mode: 'fill', trap: 'Swap and complete with symbols, then subtract by stepping down' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(Write an equation word problem) The capacity of an empty bucket is ' + cap + ' Rise. Mommy pours first ' + w1 + ' Also ' + a + '/' + d + ' Pour in water again ' + w2 + ' Also ' + b + '/' + d + ' Litres of water. To fill the bucket just right, how many more litres of water do you need to add? (Must be listed in parentheses and reduced to the simplest)',
        ans + ' Rise', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' Rise', H.mixedFrac(remN + d, d) + ' Rise', H.mixedFrac(remN + 2, d) + ' Rise'],
        'Horizontal layout: ' + cap + ' − (' + w1 + ' Also ' + a + '/' + d + ' + ' + w2 + ' Also ' + b + '/' + d + ') = ' + cap + ' - 4 and 3/5 = ' + ans + ' Rise.',
        { mode: 'word', trap: 'Parentheses are added and lowered to minimize the summation of the abbreviation' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(Write a word problem) Make a long strip ' + w1 + ' Also ' + a + '/' + d + ' A rope of rice and a long rope ' + w2 + ' Also ' + b + '/' + d + ' The hemp rope of rice is tied together, and the knotting points are shared ' + knot + '/' + d + ' metres. What is the total length of the long rope tied after tying in metres? (Approximate to the simplest)',
        ans + ' metres', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' metres', H.mixedFrac(totN - knot, d) + ' metres', H.mixedFrac(totN + d, d) + ' metres'],
        'Horizontal layout: ' + w1 + ' Also ' + a + '/' + d + ' + ' + w2 + ' Also ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' Rice (be careful not to forget to reduce the length used for tying knots!) )。',
        { mode: 'word', trap: 'The length consumed for connecting knots must be deducted' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
      var wRead = w >= 10 ? ('Ten ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' Point ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' Point ' + ch[d1] + ' Ten ' + ch[d2];
      return H.mkQ(1, 'Decimal "' + w + '.' + d1 + d2 + ' What is the correct Chinese pronunciation of ""?',
        ans, [bad1, wRead + ' Point zero ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' Point ' + wRead],
        'Numbers after the decimal point must be read one by one (not to be read as "dozens or so"): read as "' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, 'In the decimal "' + a + '.' + b + c + ' Which digit is in the \'tenth place\'?',
        String(b), [String(c), String(a), '0'],
        'The first digit to the right of the decimal point is the tenth place, so it is a number ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, 'In the decimal "' + a + '.' + b + c + ' In ", the digit "' + c + ' What is the value represented by "?"',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' In the percentile (2nd decimal place), it represents ' + c + ' 0.01, i.e. 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, 'From ' + t + ' Ten, ' + u + ' One person, ' + d1 + ' 0.1 and ' + d2 + ' What is the number made up of 0.01?',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        'Write by bitwise alignment: ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Which of the following decimals is the same as "' + w + '.' + d1 + '"" is equal?',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        'Add or remove "0" at the end of the decimal, but the decimal remains unchanged (' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0)； But inserting 0 in the middle will change the size!', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Put the decimal "' + w + '.' + d1 + ' 00" is converted to the simplest decimal form:',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        'Remove the extra zeros at the end of the decimal to get it ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, 'Put the decimal "' + pack[0] + '" is reduced to the simplest fraction:',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' Write the fractional number and approximate it to the simplest ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, 'Put "' + dollars + ' Yuan ' + cents + ' "仙" is expressed using the decimal unit "yuan" (keeping two decimal places):',
        ans + ' Yuan', [dollars + '.' + cents + ' Yuan', (dollars + cents / 10).toFixed(2) + ' Yuan', (dollars * 10 + cents / 10).toFixed(2) + ' Yuan'],
        '1 dollar = 100 cents, ' + cents + ' Immortal = ' + (cents / 100).toFixed(2) + ' Yuan, so the total is combined ' + ans + ' Yuan.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, 'Put "' + m + ' metres ' + cm + ' "厘米" is expressed using the decimal unit "米":',
        ans + ' metres', [H.fmt(m + cm / 10, 2) + ' metres', (m * 100 + cm) + ' metres', H.fmt(m + cm / 1000, 3) + ' metres'],
        '1 metre = 100 centimetres, ' + cm + ' centimetre = ' + (cm / 100) + ' metres, in total ' + ans + ' metres.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, 'Compare "' + x + '" and "' + y + ' Which decimal is larger?',
        x + ' Larger', [y + ' Larger', 'Both are equally large', 'Cannot be compared to others'],
        'Let\'s first compare the tenths of the digits: ' + x + ' = ' + x + ' 0, tenths ' + a + ' ＞ ' + b + ', so ' + x + ' Larger (don\'t assume that more digits mean bigger!) )。', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, 'Decimal "' + w + '.' + d1 + d2 + ' How many 0.01s are contained in total?',
        cnt + ' One', [d2 + ' One', (d1 * 10 + d2) + ' One', (cnt * 10) + ' One'],
        '1 = 100 0.01s, 0.1 = 10 0.01s, so there is a total of 0.01 ' + cnt + ' 0.01.', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'A number from ' + w + ' One harmony ' + c + ' 0.01 is composed, how many decimals are written as it?',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        'Deciles without digits must be filled with zeros to occupy place: ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, 'If you delete all the "0s" in which decimal below, its value "changes"?',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' 0 in the tenths (occupying a place in the middle); removing it will become ' + w + '.' + d + ', the value has increased! The other three terms have zeros at the end.',
        { mode: 'mc', trap: 'Middle zeros cannot be deleted; trailing zeros can be deleted' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, 'Put "' + c + ', ' + a + ', ' + d + ', ' + b + '" arranged from smallest to largest (points awarded only if all matches are correct):',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        'Take ' + c + ' Zero supplementation is considered as ' + c + ' 0, bitwise comparison ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: 'One decimal place is mistakenly less than two decimal places' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, 'In the 100-metre sprint final, ' + p[0] + ' He ran away ' + t2 + ' seconds, ' + p[1] + ' He ran away ' + t1 + ' seconds, ' + p[2] + ' He ran away ' + t3 + ' Seconds. Who is the champion?',
        p[1], [p[0], p[2], p[0] + ' And ' + p[1] + ' Tying for the championship'],
        'The shorter the race time, the faster! 13:85 < 13:90 < 14.02, so ' + p[1] + ' It\'s the champion (don\'t mistakenly pick the highest number!) )。',
        { mode: 'mc', trap: 'The shorter the race time, the faster' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, 'How many "two-decimal places" are there between "0.5" and "0.6" (excluding 0.5 and 0.6)?',
        '9', ['0', '10', 'Infinitely'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59—exactly nine two-digit decimal places (if there is no limit to decimal places, there are infinitely many).',
        { mode: 'mc', trap: 'Number of two-digit decimals (9, do not mistakenly answer 0 or 10)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, 'Put "' + m + ' metres ' + cm + ' "厘米" is written as a decimal using the unit "米". What is the correct answer?',
        m + '.0' + cm + ' metres', [m + '.' + cm + ' metres', m + '.' + cm + ' 0 metres', '0.' + m + cm + ' metres'],
        cm + ' centimetre = ' + cm + '/100 metre = 0.0 ' + cm + ' metres, the tenths place must be supplemented with 0, and we get it ' + m + '.0' + cm + ' Rice (' + m + '.' + cm + ' Rice is ' + m + ' metres ' + (cm * 10) + ' Centimetres! )。',
        { mode: 'mc', trap: 'The units place is centimeterized rice, missing the tenth place 0' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, 'In the decimal "' + d + '.0' + d + '", the units place "' + d + '" is the percentile "' + d + ' How many times is that?',
        '100 times', ['10 times', '1000 times', '1x'],
        'The representative ' + d + ', percentile represents 0.0 ' + d + ', separated by two places (10 × 10), so it is 100 times!',
        { mode: 'mc', trap: 'The value spanning two bits is 100x instead of 10x' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(Review question) Use the number cards "0, 3, 5, 8" and the decimal point once each to form a "smallest two-digit decimal greater than 3." What is this decimal?',
        '30.58', ['3.058', '35.08', '3.58'],
        'It must be a "two-digit decimal" (exactly two digits after the decimal point) and use all four cards, so the integer part has two digits; It must be greater than 3 and the smallest. The integer should be the smallest two-digit number 30, and the decimal number 58 to get 30.58 (3.058 is a three-digit decimal number and does not meet the requirement!). )。',
        { mode: 'mc', trap: 'Limit to two decimal places and use up 4 cards' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(Word problem) In the standing long jump competition, ' + p[0] + ' Jumped 1.65 metres, ' + p[1] + ' Jumped 1.7 metres, ' + p[2] + ' Jumped 1 metre 68 centimetres. Please rank champion, runner-up, and third place from highest to lowest (points awarded only if all matches are correct):',
        p[1] + ' (Crown), ' + p[2] + ' (Runner-up), ' + p[0] + ' (Quarter)',
        [p[2] + ' (Crown), ' + p[0] + ' (Runner-up), ' + p[1] + ' (Quarter)', p[0] + ' (Crown), ' + p[2] + ' (Runner-up), ' + p[1] + ' (Quarter)', p[1] + ' (Crown), ' + p[0] + ' (Runner-up), ' + p[2] + ' (Quarter)'],
        'Whole Processed Rice: ' + p[1] + ' 1.70 metres > ' + p[2] + ' 1.68 metres > ' + p[0] + ' 1.65 metres (the longer the jump, the higher the rank!) )。',
        { mode: 'mc', trap: 'Unit uniformity and one-digit zero comparison' });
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
      return H.mkQ(1, 'Calculate: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        'Decimal point alignment and addition: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calculate: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Align the decimal points and add them bit by bit; if there is a zero at the end, it can be simplified to obtain ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, 'Calculate: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        'Decimal point alignment; if the tenths place is insufficient, the unit must be retraced by 1: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, 'Calculate: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        'Align the decimal points and subtract the removal, and we get ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =(Be careful with decimal alignment, not end alignment!) )',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Take ' + a + ' Writing ' + a.toFixed(2) + ' Aligned decimal point addition: ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'The decimal point of an integer is to the right of the units place (' + a + '.00), aligned and added to the sum ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' I bought one ' + p1.toFixed(1) + ' Yuan ' + i1 + ' And one piece ' + p2.toFixed(1) + ' Yuan ' + i2 + ' How much must be paid in total?',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' Yuan.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' High ' + h1.toFixed(2) + ' Rice, ' + p[1] + ' High ' + h2.toFixed(2) + ' metres. ' + p[0] + ' Compare ' + p[1] + ' How high is it?',
        H.fmt(diff, 2) + ' metres', [H.fmt(H.rd(h1 + h2, 2), 2) + ' metres', H.fmt(H.rd(diff + 0.1, 2), 2) + ' metres', H.fmt(H.rd(diff + 0.02, 2), 2) + ' metres'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' metres.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'Clever calculation: ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'First, ' + a + ' + ' + c + ' Make 10 and add up ' + b + ' Sure ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Calculate: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =(Remove extra trailing zeros)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + ', and you get it by removing the trailing zero ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'Clever calculation: ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        'Subtract two numbers in a row = subtract the sum of two numbers: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, 'Which of the following integers is closest to "' + a + ' + ' + b + '"" result?',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + ', with a total sum of approximately ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Calculate: ' + a + ' − ' + b.toFixed(2) + ' =(Careful, add .00 consecutive resignations! )',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'It must be taken ' + a + ' Supplementary writing ' + a + '.00 subtract: ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (Most common mistake: just copy down the decimal part without stepping down!) )。',
        { mode: 'fill', trap: 'Integer minus decimal missing .00 removal' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Calculate: ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' =(Remember to add 0 first at the reduced percentile!) )',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Take ' + a.toFixed(1) + ' Written as follows ' + a.toFixed(2) + ' Subtract by subtraction again: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'One digit minus two digits is missing the percentile 0' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' Yes ' + a.toFixed(1) + ' Yuan, Bi ' + p[1] + '" Little."' + diff.toFixed(2) + ' Yuan. ' + p[1] + ' How many yuan are there?',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ' Compare ' + p[1] + ' Less, that is ' + p[1] + ' For more often, use addition: ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' Yuan (see \'few\', do not mistakenly subtract!) )。',
        { mode: 'fill', trap: 'Reverse comparison is less frequent but rather increased' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, 'A bottle of juice was already there ' + L + ' Rise, and Mum pours it in ' + ml + ' Millilitres. How many \'litres\' of juice are currently in the bottle?',
        H.fmt(ans, 2) + ' Rise', [H.fmt(H.rd(L + ml, 2), 2) + ' Rise', H.fmt(H.rd(L + ml / 100, 2), 2) + ' Rise', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' Rise'],
        'First, unify the units: ' + ml + ' Millilitres = ' + (ml / 1000) + ' Ascend; Together ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' Rise.',
        { mode: 'fill', trap: 'Li and millilitre are not converted and added directly' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, 'Calculate: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'First, count the parentheses: ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + ' ； Count again ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Split parentheses remain unchanged and are integer decreased' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'Xiao Qing calculated "' + a + ' + ' + b + '"" at that moment, accidentally pulled it ' + b + ' The decimal point was shifted one place to the right and treated as the mark ' + (b * 10).toFixed(1) + ' Come on. How much bigger is the wrong answer she calculated than the correct one?',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'Wrong answer = ' + wrong + ', the correct answer is = ' + right + ' ； Big ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: 'Misread the decimal point and find the difference' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Listing word problems) ' + name + ' I bought a copy at a bookstore ' + p1.toFixed(1) + ' Yuan\'s storybook and one ' + p2.toFixed(1) + ' A pen case with NT$10, and a NT$10 cash voucher is used at checkout (NT$10 off the total price). If she pays a NT$100 bill, how much should she recover? (Must be listed in parentheses)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        'Horizontal: 100 - (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' Yuan.',
        { mode: 'word', trap: 'Cash voucher reduction and parenthesis recovery' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(Write the word problem) A bucket of peanut oil weighs the same weight as the barrel ' + full.toFixed(2) + ' kilograms, after using "half" of peanut oil, the total weight with the barrel is used ' + half.toFixed(2) + ' Kilograms. How many kilograms of peanut oil are in the original barrel? How many kilograms does an empty barrel weigh?',
        'Peanut oil ' + H.fmt(oil, 1) + ' Kilograms, empty barrels ' + empty.toFixed(2) + ' Kilograms',
        ['Peanut oil ' + H.fmt(oil / 2, 1) + ' Kilograms, empty barrels ' + empty.toFixed(2) + ' Kilograms',
         'Peanut oil ' + H.fmt(oil, 1) + ' Kilograms, empty barrels ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' Kilograms',
         'Peanut oil ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' Kilograms, empty barrels ' + empty.toFixed(2) + ' Kilograms'],
        'Half the oil weight = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' kilograms; Full barrel oil weight = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' kilograms; empty barrel = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' Kilograms.',
        { mode: 'word', trap: 'Including drum weight, oil weight is halved, but barrel weight is not reduced' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, 'See the diagram and calculate the perimeter of this rectangle:',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        'Rectangle perimeter = (length + width) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, 'See the diagram and calculate the perimeter of this square:',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        'Square perimeter = side length × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'The perimeter of a square handkerchief is ' + p + ' Centimetres, and what is the length of each side?',
        s + ' Centimetres', [(p / 2) + ' Centimetres', (p - 4) + ' Centimetres', (s * s) + ' Centimetres'],
        'Square side length = perimeter ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' Centimetres.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, 'The perimeter of a rectangular picture frame is ' + p + ' cm, length is ' + L + ' cm, what is its width in cm?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'Length + width = ' + p + ' ÷ 2 = ' + (L + W) + ' cm； Wide = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (Don\'t forget to remove 2!) )。', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, 'Look at the attached L-shaped polygon (all angles are right angles), and use the side length translation method to find its perimeter:',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'Shift the short horizontal and vertical sides of the concave corner outward to make a length ' + L + ' cm, width ' + W + ' cm is a complete rectangle! Perimeter = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, 'Rectangular basketball court length ' + L + ' metres, width ' + W + ' Haoran ran along the edge of the court ' + laps + ' How many metres did he run in total?',
        tot + ' metres', [p + ' metres', ((L + W) * laps) + ' metres', (L * W * laps) + ' metres'],
        '1 circle perimeter = (' + L + ' + ' + W + ') × 2 = ' + p + ' metres; ' + laps + ' Circle = ' + p + ' × ' + laps + ' = ' + tot + ' metres.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, 'A rectangle wide ' + W + ' Centimetres, when the length is twice the width, what is its circumference in centimetres?',
        p + ' Centimetres', [(L + W) + ' Centimetres', (W * 4) + ' Centimetres', (L * W) + ' Centimetres'],
        'Long = ' + W + ' × 2 = ' + L + ' centimetres; perimeter = (' + L + ' + ' + W + ') × 2 = ' + p + ' Centimetres.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, 'The four sides of an irregular quadrilateral are each of different lengths ' + a + ' cm, ' + b + ' cm, ' + c + ' cm and ' + d + ' cm, what is its perimeter in cm?',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        'Add the lengths of the four outer edges: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? 'Regular pentagon' : (sides === 6 ? 'Regular hexagon' : 'Regular octagon');
      return H.mkQ(1, 'One ' + sName + ' Each side of the tree is long ' + len + ' cm, what is its perimeter in cm?',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' Yes ' + sides + ' Edges of equal length, perimeter = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, 'Regarding the concept of "perimeter," which of the following statements is "correct"?',
        'The perimeter is the total length of the outer edge of a closed plane figure, measured in length units such as cm and m',
        ['The perimeter is the size occupied inside the shape, measured in cm²', 'A rectangle with a larger perimeter will also have a larger area', 'Dividers inside the shape must also be included in the perimeter'],
        'The perimeter only counts the total length of the "outermost" ring of the figure, measured in cm or m (not cm²), and cannot include internal lines.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, 'A rectangular desk is wide ' + W + ' cm, longer than wide ' + d + ' cm, what is the perimeter of a book table in cm?',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'Long = ' + W + ' + ' + d + ' = ' + L + ' cm； Perimeter = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, 'Set the two side lengths to ' + s + ' Squares in cm are arranged side by side to form a large rectangle. What is the perimeter of this large rectangle in cm?',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        'New rectangle length ' + (2 * s) + ' cm, width ' + s + ' cm, perimeter = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (the two edges at the fitting area are hidden inside and not considered the perimeter!) )。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, 'Look at the attached "concave" polygon (all angles are right angles) and find its perimeter: (Be careful of the two vertical sides at the top that are indented!) )',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        'Outer frame rectangle perimeter = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm； After moving the top horizontal bottom upward to level it, there are two extra left and right depths ' + nd + ' The concave edge of cm, so the total perimeter = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: 'Two recessed edges are added to the concave perimeter omission' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, 'The flower farmer built a long wall around it ' + L + ' metres, width ' + W + ' A rectangular flower bed (the side facing the wall does not require a fence). How many metres of mesh are needed?',
        minFence + ' metres', [(2 * (L + W)) + ' metres', (2 * L + W) + ' metres', (L + W) + ' metres'],
        'Put the longer side (' + L + ' metres) Wall-mounted area is the most economical: at least 1 strip length + 2 strips width = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' Rice!',
        { mode: 'fill', trap: 'The fence against the wall only encloses three sides (the longest side is the most economical).' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'Wrap one strip around just the right length ' + L + ' cm, width ' + W + ' The wire of a rectangle is taken apart and re-enclosed into a square. What are the side lengths of this square, in cm?',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        'Total length of the wire (perimeter) remains unchanged = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm； Square side length = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: 'The perimeter of the folded shape remains unchanged' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, 'From one side length ' + big + ' Cut off one side length from one corner of the square paper cm ' + cut + ' A small square in cm. What is the "perimeter" of the remaining L-shaped paper in cm?',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'After cutting out the small square on the angle, the two new sides of the notch exactly equal the two outer edges cut off; after translation, the perimeter remains completely unchanged, which remains the same ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: 'Cutting corners is mistaken for shorter perimeter boundaries' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, 'A rectangular notice board is long ' + L_m + ' metres, width ' + W_cm + ' centimetres. To put a ring of lace on the outer frame, how many "centimetres" of lace are needed?',
        p + ' Centimetres', [Math.round(2 * (L_m + W_cm)) + ' Centimetres', (L_cm + W_cm) + ' Centimetres', (p / 100) + ' Centimetres'],
        L_m + ' Metre = ' + L_cm + ' centimetres; perimeter = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' Centimetres.',
        { mode: 'fill', trap: 'Metres and centimetres are not converted to determine the perimeter' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'Stretch one sheet to length ' + L + ' cm, width ' + W + ' Cut the length of the rectangle paper in centimetres along the centerline parallel to the \'width\' in two, forming two small rectangles. How many centimetres is the sum of the perimeters of these two small rectangles compared to the original?',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        'One cut adds 2 extra strips ' + W + ' cm, so the total perimeter increases ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: 'Cutting adds two trimming lengths' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(Listing word problems) From a sheet of length ' + L + ' cm, width ' + W + ' Cut out the largest square from the cm rectangle cardstock. Find the perimeter of the remaining small rectangle in cm?',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        'Maximum square side length = ' + W + ' cm； The remaining small rectangle has two sides as ' + W + ' cm and (' + L + ' − ' + W + ') = ' + remW + ' cm； Perimeter = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: 'The remaining rectangular perimeter cannot be reduced by the large perimeter' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(Thinking question) Use three identical small rectangles (long). ' + L + ' cm, width ' + w + ' cm) are arranged side by side to form a large square. What is the difference in cm between the perimeter of each small rectangle and the boundary of the large square that is assembled?',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        'The side length of the large square = ' + L + ' cm, perimeter = ' + L + ' × 4 = ' + bigP + ' cm； Small rectangle perimeter = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm； Difference = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: 'Comparison of the puzzle\'s length-width relationship and perimeter' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, 'See the diagram and calculate the area of this rectangle:',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        'Area of a rectangle = length × width = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, 'Look at the diagram and calculate the area of this square:',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        'Area of a square = side length × side length = ' + s + ' × ' + s + ' = ' + area + ' cm² (do not multiply by 4!) )。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['The floor area of a classroom', 'square metres (m²)', 'Square centimetres (cm²)', 'Metre (m)', 'Centimetre (cm)'],
        ['The area of an Octopus card', 'Square centimetres (cm²)', 'square metres (m²)', 'Centimetre (cm)', 'Metre (m)'],
        ['The area of a basketball court', 'square metres (m²)', 'Square centimetres (cm²)', 'Metre (m)', 'kilometres (km)'],
        ['The area of the cover of a math workbook', 'Square centimetres (cm²)', 'square metres (m²)', 'Centimetre (cm)', 'millimetre (mm)']
      ]);
      return H.mkQ(1, 'Measure "' + pack[0] + '"", which unit is best to use?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Large areas such as rooms/sports courts use square metres (m²); Card or book covers use square centimetres (cm²).', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, 'The area of a rectangular poster is ' + area + ' cm², length is ' + L + ' cm, what is its width in cm?',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        'Width = Area ÷ Length = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, 'The area of a square floor tile is ' + area + ' Square centimetres, how long are the sides in centimetres?',
        s + ' Centimetres', [(area / 4) + ' Centimetres', (area / 2) + ' Centimetres', (s + 1) + ' Centimetres'],
        'Because ' + s + ' × ' + s + ' = ' + area + ', so the side chief is ' + s + ' centimetres (never divide area by 4!) )。', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, 'A rectangular computer room chief ' + L + ' metres, width ' + W + ' metres, what is its surface area in square metres?',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        'Area = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, 'On graph paper with an area of 1 cm², a pattern occupies the area ' + cnt + ' For complete squares and 4 half-squares, what is the area of this pattern in cm²?',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        'Four half-cells combine two whole cells, total area = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, 'A rectangle wide ' + W + ' cm, its length is three times its width, and what is its area in cm²?',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'Long = ' + W + ' × 3 = ' + L + ' cm； Area = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, 'Make 2 sheets long ' + L + ' cm, width ' + W + ' What is the total area of cm² for a rectangular sticker with no overlap stitching?',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Direct addition of areas without overlap: ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'Living room chief ' + L + ' metres, width ' + W + ' metres, and wooden flooring is charged per square metre ' + rate + ' How much do you need to pay in total?',
        cost + ' Yuan', [(2 * (L + W) * rate) + ' Yuan', (area + rate) + ' Yuan', (cost + rate) + ' Yuan'],
        'Area = ' + L + ' × ' + W + ' = ' + area + ' m²； Cost = ' + area + ' × ' + rate + ' = ' + cost + ' Yuan.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, 'A square with sides 8 cm and a rectangle 10 cm long and 6 cm wide have the same perimeter (both 32 cm). Which one has the larger area? How many cm² are larger?',
        'The square is larger, about 4 cm² in size', ['The rectangle is larger, about 4 cm²', 'The two have equal areas', 'The square is larger, about 8 cm²'],
        'Square area = 8 × 8 = 64 cm²; Rectangle area = 10 × 6 = 60 cm²; When perimeters are equal, the square area is largest (4 cm² larger).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, 'Expand the side length of a square to the original length ' + k + ' multiple, how many times will its area become compared to the original?',
        (k * k) + ' Double', [k + ' Double', (k * 4) + ' Double', (k * 2) + ' Double'],
        'New area = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a² means the original ' + (k * k) + ' Double!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' square metres (' + m2 + ' m²) equals how many square centimetres (cm²)? (Be careful, the progressive rate is not 100!) )',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm, so 1 m² = 100 × 100 = 10,000 cm²; ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Square centimetres in square metres are mistakenly taken as 100 times' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, 'The "perimeter" of a square flower bed is ' + p + ' metres, what is its "area" in square metres?',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'First, use the perimeter to find the side length = ' + p + ' ÷ 4 = ' + s + ' metres; then find the area = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: 'The perimeter is inversely derived from the area of the square' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'The perimeter of a rectangle is ' + p + ' cm, length is ' + L + ' cm, what is its area in cm²?',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        'Wide = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm； Area = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'The rectangle perimeter is inversely widened by omissions 2 to find the area' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, 'The area of a square handmade paper is ' + area + ' Square centimetres, what is its "perimeter" in centimetres?',
        p + ' Centimetres', [s + ' Centimetres', (area / 2) + ' Centimetres', (area) + ' Centimetres'],
        'First ' + s + ' × ' + s + ' = ' + area + ' Find the side length ' + s + ' cm； Perimeter = ' + s + ' × 4 = ' + p + ' Centimetres.',
        { mode: 'fill', trap: 'Area is induced by circumspection' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, 'A rectangular table length ' + L_m + ' metres, width ' + W_cm + ' Centimetres, what is the surface area in square centimetres?',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' Metre = ' + Math.round(L_m * 100) + ' cm; Area = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Metres and centimetres are not unified to calculate area' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'From a long sheet ' + L + ' cm, width ' + W + ' Cut out the largest square from a rectangular paper in cm², and what is the area of the remaining paper in cm²?',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        'Maximum square side length = width ' + W + ' cm； Remaining area = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: 'Cut the largest square and ask for the remaining area' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(Write word problems) A rectangular kitchen is long ' + L_m + ' metres, width ' + W_m + ' Metres, you need to use side length ' + tileCm + ' Square floor tiles of centimetres are laid to cover the floor. How many floor tiles are needed in total?',
        tiles + ' Block', [(L_m * W_m) + ' Block', (tiles / 100) + ' Block', Math.round((L_m * W_m * 100) / tileCm) + ' Block'],
        'First, unify the unit: Chief ' + (L_m * 100) + ' cm can be laid out ' + ((L_m * 100) / tileCm) + ' Block, wide ' + (W_m * 100) + ' cm can be laid out ' + ((W_m * 100) / tileCm) + ' block; shared needs ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' Block.',
        { mode: 'word', trap: 'Unit conversion for tiling (m² to cm² is 10,000 times)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(Reflection question) Flower farmers have a long one ' + len + ' A fence of metres, aiming to form a rectangular (including square) flower bed with whole metres on all sides. What is the maximum area in square metres of this flower bed?',
        maxA + ' square metres', [(len * len) + ' square metres', ((s + 1) * (s - 1)) + ' square metres', ((s + 2) * (s - 2)) + ' square metres'],
        'The perimeter is fixed as ' + len + ' metres, length + width = ' + (len / 2) + ' metres; The closer two numbers are to the product, the larger the product, so when length = width = ' + s + ' Maximum area in metres (square): ' + s + ' × ' + s + ' = ' + maxA + ' square metres!',
        { mode: 'word', trap: 'The area of the equal perimeter is the largest in the square' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, 'Look at the attached L-shaped polygon (all angles are right angles) and find its area:',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Filling method: Large rectangle ' + L + ' × ' + W + ' = ' + (L * W) + ' cm², subtract the upper right notch (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm², okay ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, 'Look at the concave shape in the diagram (all angles are right angles) to find its area:',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        'Filling method: Outer frame is rectangular ' + L + ' × ' + W + ' - Notches ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, 'A rectangular wooden picture frame exterior ' + L + ' cm, outer width ' + W + ' cm, with a hollow hole in the center for one length ' + inL + ' cm, width ' + inW + ' A rectangle in cm is placed in photos. What is the area of the wooden frame part in cm²?',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        'Wooden frame area = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, 'A "T" sign is long from the top ' + topL + ' cm, height ' + topW + ' The horizontal plate is centimetres wide, and the width at the bottom ' + stemW + ' cm, height ' + stemH + ' cm of columns are assembled without overlap. What is the total area in cm²?',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        'Division: transverse board ' + (topL * topW) + ' + Straight column ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, 'A "convex shaped" platform extends from the bottom ' + botL + ' metres, width ' + botH + ' A rectangle of metres, with a side length protruding at the top ' + topS + ' Square composition of metres. What is the total area in square metres?',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        'Division method: ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, 'Extend the edge ' + s1 + ' cm and side length ' + s2 + ' Two squares in cm are joined side by side (without overlap), what is the total area in cm²?',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        'Total area = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, 'A three-step side view with each step wide ' + w + ' cm, and the three levels of height are in order ' + h1 + ' cm, ' + (2 * h1) + ' cm and ' + (3 * h1) + ' cm。 What is its total area in cm²?',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        'Adding three rectangles vertically: ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, 'From one side length ' + big + ' Cut one side length off each of the four corners of the square cardstock (cm). ' + cut + ' For a small square in cm, what is the area of the remaining cross-shaped cardstock in cm²?',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        'Filling Method: ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, 'One long ' + L + ' metres, width ' + W + ' The rectangular park is metres long, with a side length built in the middle ' + pool + ' square fish ponds with metres, and the rest are all covered with turf. What is the area of turf in square metres?',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        'Turf area = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, 'A symmetrical "H-shaped" sign with a long outer frame ' + L + ' cm, height ' + W + ' cm, with one width at the top and one in the center below ' + nw + ' cm, depth ' + nd + ' A rectangular notch in cm. What is the area of a letter card in cm²?',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        'Filling Method: ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, 'Using the \'partitioning method\' and \'filling method\' to calculate the area of the same L-shaped polygon, which method yields the larger result?',
        'The area obtained by both methods is exactly the same', ['The subdivision method yields a larger area', 'The area obtained by the filling method is larger', 'Depends on the size of the graph'],
        'Whether you add by division or subtract first, the measurement is the same polygon, and the final area will always be equal!', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, 'A symmetrical cross symbol consists of 5 side lengths each ' + s + ' If a square of cm is assembled without overlapping, what is its total area in cm²?',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        'Total area = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, 'One piece long ' + L + ' metres, width ' + W + ' A rectangular meadow with a horizontal and vertical width cut in the middle ' + rw + ' A cross-shaped path of metres. What is the total area of the remaining lawn in square metres? (Be careful not to reduce the cross at the cross crossing!) )',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        'Slide the path to the edge, and the grass just fits together into a long (' + L + '−' + rw + ') metres, width (' + W + '−' + rw + ') Rectangle in metres: ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (If you deduct two roads directly, the intersection will be reduced by one extra time!) )。',
        { mode: 'fill', trap: 'Crossroads overlapping intersections cannot be reduced twice' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, 'One long ' + inL + ' metres, width ' + inW + ' A rectangular flower bed with a uniformly wide strip laid around the perimeter ' + d + ' A pebble road of metres. What is the area of this pebble road in square metres?',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        'Outer edges are added to the left, right, top, and bottom ' + d + ' Metres: External length = ' + inL + '+2×' + d + ' = ' + outL + ' metres, outer width = ' + inW + '+2×' + d + ' = ' + outW + ' metres; Stone Road = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (never add just once). ' + d + '!)。',
        { mode: 'fill', trap: 'The outer corridor length and width must be doubled in width' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, 'The two sheets have separate areas ' + (L1 * W1) + ' cm² and ' + (L2 * W2) + ' The rectangular cardstock section of cm² overlaps and lies flat on the table, with the overlapping area being ' + ov + ' cm²。 What is the total area covered by the tabletop in cm²?',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'Coverage area = sum of the two sheets\' areas - overlapping area = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: 'Coverage area is reduced by 1 overlap' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, 'Concept of load stacking: The areas of cardboard A and B are respectively ' + a1 + ' cm² and ' + a2 + ' cm², overlapping area is ' + ov + ' cm²。 What is the total area of the single layer portions of two cardstock sheets with no overlap in cm²?',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'A single layer = ' + a1 + '−' + ov + ', B single-layer = ' + a2 + '−' + ov + ', sum = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (For single-layer non-overlapping items, you need to reduce it twice!) )。',
        { mode: 'fill', trap: 'Question: For non-overlapping single floors, the area must be reduced by 2 overlaps' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'An L-shaped room is rectangular (wide) on the left ' + topW + ' metres, height ' + W + ' metres) and the right protruding part (length ' + (L - topW) + ' metres, height y metres). The total area of the entire room is known to be ' + area + ' square metres, find the height on the right side y:',
        rightH + ' metres', [(W - rightH) + ' metres', (rightH + 2) + ' metres', Math.round(area / L) + ' metres'],
        'Area on the left = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m²； Area on the right = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' metres.',
        { mode: 'fill', trap: 'Derived from the combined area of the missing side' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, 'One rectangular wall is long ' + wallL + ' metres, height ' + wallH + ' metres, and there was an area on the wall ' + doorA + ' m² of doors and a single panel ' + winA + ' m² of windows (doors and windows do not require painting). What is the area in square metres of wall area that needs to be painted?',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'Paint area = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: 'The actual painted area must be minus doors and windows' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(Write out word problems) the diagram shows a floor plan of an L-shaped community activity room (unit changed to metres). Currently, anti-slip flooring must be laid throughout the room, charging per square metre ' + rate + ' How much do you need to pay in total?',
        cost + ' Yuan', [(L * W * rate) + ' Yuan', (2 * (L + W) * rate) + ' Yuan', ((area + 10) * rate) + ' Yuan'],
        'Activity room area = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 square metres; Total cost = 122 × ' + rate + ' = ' + cost + ' Yuan.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: 'First, use the fill-in-the-blank method to find the area, then multiply by the unit price' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(Write word problems) A rectangular farmland 22 metres long and 16 metres wide has "2 straight roads" and "1 crossroad," each 2 metres wide (dividing the farmland into 6 small rectangles). What is the total area of the remaining farmland in square metres?',
        ans + ' square metres', [((L - rw) * (W - rw)) + ' square metres', (L * W - 2 * rw * W - rw * L) + ' square metres', (L * W) + ' square metres'],
        'Parallel merge method: length minus 2 straight roads = 22 - 2 × 2 = 18 metres; width minus 1 cross road = 16 - 2 = 14 metres; remaining farmland = 18 × 14 = ' + ans + ' square metres!',
        { mode: 'word', trap: 'Multiple Parallel and Transverse Roads Parallel and Merger Method' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: 'North', opp: 'South' },
    { key: 'NE', name: 'Northeast', opp: 'Southwest' },
    { key: 'E', name: 'The East', opp: 'West' },
    { key: 'SE', name: 'Southeast direction', opp: 'Northwest' },
    { key: 'S', name: 'South', opp: 'North' },
    { key: 'SW', name: 'Southwest', opp: 'Northeast' },
    { key: 'W', name: 'West', opp: 'The East' },
    { key: 'NW', name: 'Northwest', opp: 'Southeast direction' }
  ];
  function genGridMap() {
    var ps = H.pickN(['School', 'Library', 'Gymnasium', 'Park', 'MTR station', 'The mall', 'Pool', 'Post office', 'Pavilion'], 9);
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
      return H.mkQ(1, 'Looking at the attached community map, "' + place + '" In "' + m.items.C + ' Which direction is \'\'?',
        d.name, [d.opp, 'North', 'The East'],
        'With this ' + m.items.C + ' Viewed from the center point ' + place + ', located in ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, 'See the attached image, located at "' + m.items.C + '"\' [' + d.name + ' 】What is this place?',
        m.items[d.key], bads,
        'From ' + m.items.C + ' Towards ' + d.name + ' See, that\'s right ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, 'What should the direction between \'East\' and \'South\' be called in Chinese?',
        'Southeast direction', ['Southeast', 'Southwest', 'Northeast'],
        'The Chinese quadruple directions are customarily \'east and west, then north-south\': northeast, southeast, northwest, southwest (in English, the opposite is done: NE, SE, NW, SW).', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, 'and "' + d.name + ' Which direction is completely opposite?',
        d.opp, [d.name, 'North', 'West'],
        'East to West, South to North, hence ' + d.name + ' The opposite direction is ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, 'Among the eight main directions, the ' + DIR_MAP[idx].name + '" Count clockwise to the next adjacent direction."',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        'Clockwise: North → Northeast→ East → Southeast → South → Southwest→ West → Northwest, the next one is ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, 'Looking at the attached image, from "' + m.items.C + '" Setting off toward "' + m.items[d.key] + '"", which direction should we go?',
        d.name, [d.opp, 'Northeast', 'Southwest'],
        'From ' + m.items.C + ' Towards ' + d.name + ' Just walk straight and you\'ll arrive ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, 'In the morning, the sun rises from the east, if ' + H.pick(H.NAMES) + ' In the morning, standing with his back to the sun, which direction did he face directly?',
        isRise ? 'West' : 'West', ['The East', 'South', 'North'],
        'If the sun is in the east, facing away from the east means facing the opposite west.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['North', 'Right side', 'The East', 'West', 'South', 'Northeast'],
        ['North', 'Left side', 'West', 'The East', 'South', 'Northwest'],
        ['The East', 'Right side', 'South', 'North', 'West', 'Southeast direction'],
        ['South', 'Right side', 'West', 'The East', 'North', 'Southwest']
      ]);
      return H.mkQ(1, 'When you face the "' + pack[0] + ' At that moment, your 【 ' + pack[1] + '] Which direction is it?',
        pack[2], [pack[3], pack[4], pack[5]],
        'According to the pattern of \'up north, down south, left west, right east\' to turn around and imagine: facing forward ' + pack[0] + ' At that time, ' + pack[1] + ' Yes ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, 'Which direction lies between \'West\' and \'North\'?',
        'Northwest', ['Northwest', 'Northeast', 'Southwest'],
        'The direction between west and north is called northwest.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Looking at the attached image, "' + m.items.NW + '" In "' + m.items.SW + ' Which direction is \'\'?',
        'North', ['South', 'Northwest', 'Southwest'],
        m.items.NW + ' And ' + m.items.SW + ' all in the same vertical row, ' + m.items.NW + ' Directly above, therefore in the north!',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Looking at the attached image, "' + m.items.NE + '" In "' + m.items.NW + ' Which direction is \'\'?',
        'The East', ['West', 'Northeast', 'Northwest'],
        m.items.NE + ' and ' + m.items.NW + ' In the same horizontal row, ' + m.items.NE + ' It is located directly to the right, hence it is in the east.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Looking at the attached image, from "' + m.items.NW + '" Walk diagonally to "' + m.items.SE + '"", which direction is it walking in?',
        'Southeast direction', ['Northwest', 'Northeast', 'Southwest'],
        'Walk diagonally from the upper left corner (northwest) to the lower right corner (southeast), heading southeast.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, 'Looking at the attached image, "' + m.items.N + '" In "' + m.items.W + ' Which direction is "? (Caution: The center point is "' + m.items.W + '"!)',
        'Northeast', ['Northwest', 'North', 'Southwest'],
        'Placing the observation point in "' + m.items.W + '", looking up to the upper right, you can see "' + m.items.N + '", so it is located in the northeast (do not mistake it for ' + m.items.C + ' Serve as the center! )。',
        { mode: 'mc', svg: m.svg, trap: 'Non-central reference points (centered on the location after the character "在")' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' Yes ' + pl[1] + '"' + d.name + '"。 So, ' + pl[1] + ' Yes ' + pl[0] + ' Which direction should you go in?',
        d.opp, [d.name, 'North', 'The East'],
        'Law of mutual reversal of directions: after reversing the host and guest, the directions must be completely opposite, ' + d.name + ' The opposite is ' + d.opp + '。',
        { mode: 'mc', trap: 'Forget to take the opposite direction from the opposite direction' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, 'Looking at the attached map, which place is in "' + m.items.E + '" Southwest"?',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        'Using "' + m.items.E + ' Looking toward the lower left corner (southwest) from the center, it happens to be "' + m.items.S + ' (Not the lower left corner of the entire image.) ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: 'Mistakenly consider the entire map corner as the southwest of a certain point' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, 'Looking at the attached image, Xiao Lang is named "' + m.items.SW + '" Setting off, first reaching "' + m.items.C + '", then proceeded to "' + m.items.N + '"。 Which direction did he take in these two sections of the road?',
        'First northeast, then north', ['First southwest, then north', 'First east, then north', 'First northeast, then south'],
        'From ' + m.items.SW + ' Diagonally right up ' + m.items.C + ' It is northeast, and then further up ' + m.items.N + ' It is the north.',
        { mode: 'mc', svg: m.svg, trap: 'Multi-segment route direction combinations' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, 'On a special map, the direction markers show "North" pointing to the [left] on the paper. So which direction is the 【Up】 on the paper?',
        'The East', ['West', 'South', 'North'],
        'Turn the paper face north up, or calculate clockwise "North → East→ South → West": North is on the left, → East must be on top, → South is on the right→ West is below!',
        { mode: 'mc', trap: 'Not a clockwise count on the northern map' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, 'In the evening, the sun is in the west and is about to set. Which direction will the flagpole shadow on the playground point to?',
        'The East', ['West', 'North', 'South'],
        'Sunlight comes from the west, and the shadow of the object must be cast in the opposite direction—the east!',
        { mode: 'mc', trap: 'The shadow direction is opposite to the light source' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(Reasoning problem) Given: ' + pl[0] + ' Yes ' + pl[1] + ' 100 metres due north, ' + pl[2] + ' Yes ' + pl[1] + ' 100 metres directly east. May I ask? ' + pl[2] + ' Yes ' + pl[0] + ' Which direction should you go in?',
        'Southeast direction', ['Northeast', 'Northwest', 'Southwest'],
        'Sketching: ' + pl[1] + ' located at the right angle to the lower left, ' + pl[0] + ' Above (to the north), ' + pl[2] + ' On the right (east). Follow ' + pl[0] + ' Looking ahead ' + pl[2] + ' It\'s the lower right, that is, the southeast!',
        { mode: 'mc', trap: 'Three-point rectangular coordinate azimuth reasoning' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(Application problem) Looking at the diagram, Xiao Ming starts from "' + m.items.SE + '" Set out, first walk one block north, then one block northwest, and finally one block south. Where does he finally arrive?',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        'Frame by Frame Tracking: ' + m.items.SE + ' → (north) ' + m.items.E + ' → (northwest) ' + m.items.N + ' → (southbound) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: 'Three-step continuous movement positioning' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, 'Looking at the rhombus in the diagram, which of the following is a characteristic that a rhombus must have?',
        'All four sides are equal in length, and the two pairs of opposite sides are parallel to each other',
        ['All four corners must be right angles', 'Only one pair of opposite sides is parallel', 'The four sides have different lengths'],
        'A rhombus has all four equal sides, two pairs of opposite sides are parallel, and opposite angles are equal; However, the four angles are not necessarily right angles (only a square with equal sides and all four angles is a right angle).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, 'Look at the diagram: one side of a diamond is long ' + s + ' cm, what is its perimeter in cm?',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'The four sides of the rhombus are equal in length, and the perimeter = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'The perimeter of a diamond-shaped kite is ' + p + ' Centimetres, how long is each side in centimetres?',
        s + ' Centimetres', [(p / 2) + ' Centimetres', (p - 4) + ' Centimetres', (s + 2) + ' Centimetres'],
        'The four sides of the rhombus are equal, and the side length = ' + p + ' ÷ 4 = ' + s + ' Centimetres.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'Rhombus', 'Trapezium', 'Rectangle', 'Square'],
        ['trap', 'Trapezium', 'Parallelogram', 'Rhombus', 'Square'],
        ['para', 'Parallelogram', 'Trapezium', 'Square', 'Rectangle']
      ]);
      return H.mkQ(1, 'Observing the geometric features of the drawing, which quadrilateral is most likely to be this?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Determine by whether the number of parallel opposite side groups equals the four sides. the diagram shows ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, 'What are the \'similar\' features between a square and a regular rhombus?',
        'All four sides are equal and have two pairs of opposite sides parallel',
        ['All four angles must be right angles', 'Each has only one axis of symmetry', 'There is only one pair of parallel sides'],
        'Both have equal four sides and two pairs of opposite sides parallel; The difference is that a square has four right angles, whereas a typical rhombus has two obtuse angles and two acute angles.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, 'According to the classification of quadrilaterals in Hong Kong primary school mathematics, which of the following statements is "correct"?',
        'All squares are rhombus',
        ['Squares are not considered rhombuses', 'All rhombus shapes are squares', 'All parallelograms are diamonds'],
        'A rhombus is defined as a quadrilateral with four equal sides. A square has all four sides equal, so all squares are special diamonds!', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, 'According to the definition of primary school mathematics in Hong Kong, which of the following quadrilateral families does a rhombus belong to?',
        'Parallelogram', ['Rectangle', 'Trapezium', 'Square'],
        'A rhombus has the characteristic of "two pairs of opposite sides parallel," so all rhombus shapes are parallelograms!', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, 'Why does a parallelogram "not belong to" a trapezium?',
        'This is because a trapezium has only one set of opposite sides parallel, while a parallelogram has two sets of opposite sides parallel',
        ['Because parallelograms have no right angles', 'Because all four sides of a trapezium are not equal', 'Because the opposite sides of a parallelogram are not equal'],
        'Hong Kong primary school mathematics adopts a strict definition: a trapezium has "only" one pair of opposite sides parallel; a parallelogram has two pairs of opposite sides parallel, and the two are not mutually exclusive.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, 'In a rhombus whose four angles are not right angles, what types of angles are included in its four interior angles?',
        'Two acute angles and two obtuse angles (with equal diagonal angles)',
        ['Three acute angles and one obtuse angle', 'Two right angles and two acute angles', 'All four are obtuse angles'],
        'Generally, a rhombus with equal opposite angles and complementary adjacent angles must include a pair of equal acute angles and a pair of equally obtuse angles.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'The kite-shaped (zither-shape) has two equal sets of "adjacent sides." What is the biggest difference between it and the diamond shape?',
        'The four sides of a rhombus are all equal and parallel to each other, whereas in a typical harrier, the four sides are not exactly equal and the opposite sides are not parallel',
        ['Harriers have two pairs of opposite sides parallel', 'A rhombus has no equal sides', 'A hawk must be rectangular'],
        'A harrier has only two sets of adjacent sides that are equal, and generally has no parallel opposite sides; In a rhombus, all four sides are equal and the two pairs of opposite sides are parallel.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'Draw the two diagonals of a rhombus. What special properties do these two diagonals have when they intersect?',
        'Perpendicular to each other and bisect each other', ['The lengths must be exactly equal', 'They are parallel and do not intersect', 'They never intersect at the center'],
        'The diagonals of a rhombus must be "perpendicular (90°)" and bisect each other (though their lengths are generally unequal; only squares are equal).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, 'If you connect four straws of exactly the same length, end to end, which of the following two quadrilaterals can be formed?',
        'Square or diamond-shaped', ['Rectangular or trapezoidal', 'It is generally parallelogram or trapezoidal', 'Trapezoidal or harrier-shaped'],
        'If all four sides are equal, it must be a diamond; If the four corners are set to right angles, it becomes a square!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, 'A quadrilateral is both a "rectangle" and a "rhombus"; what shape must it be?',
        'Square', ['Generally, parallelograms', 'Trapezium', 'Hawk-shaped'],
        'Rectangle (all four corners are right angles) ∩ Diamond (all four sides equal) = square! This is a must-test question for the Wen family diagram at Hong Kong\'s prestigious schools.',
        { mode: 'mc', trap: 'The intersection of a rectangle and a rhombus forms a square' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, 'Among the five shapes—square, rectangle, diamond, trapezium, and kite—which one is \'definitely a parallelogram\'? (Points awarded only if all are correct)',
        'Square, rectangle, diamond',
        ['Only squares and rectangles are available', 'Square, rectangular, diamond, trapezium', 'Rectangular, diamond-shaped, harrier-shaped'],
        'Squares, rectangles, and rhombus shapes all have two pairs of opposite sides parallel, so they all belong to parallelograms; trapeziums have only one group, while harriers generally do not.',
        { mode: 'mc', trap: 'The quadrilateral set contains multiple classifications' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, 'Judge whether the following statement is correct: "A quadrilateral with all four sides equal in length must be a square."',
        'Incorrect, it can also be a general rhombus (without right angles)',
        ['Correct, only the four sides of a square are equal', 'Wrong, it must be trapezoidal', 'Correct, all four sides are equal and the four angles are right angles'],
        'Having all four sides equal only guarantees a \'diamond\'; there must be four right angles at the same time to be considered a square!',
        { mode: 'mc', trap: 'Missing the right angle condition misjudges squares' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'If you gently push a "square" movable frame made of straws (the interior angle is no longer 90°), which quadrilateral will it become?',
        'Rhombus', ['Rectangle', 'Trapezium', 'Hawk-shaped'],
        'After pushing the angle, the four sides remain equal in length and the two pairs of opposite sides are parallel, but there are no longer right angles, so it becomes a "diamond" (note: only when a rectangle is pushed does it become a regular parallelogram!). )。',
        { mode: 'mc', trap: 'Square pushed diagonal to diamond (non-rectangular)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'If you join two identical \'equilateral triangles\' along one side, what must the large quadrilateral shape be?',
        'Rhombus', ['Square', 'Trapezium', 'Rectangle'],
        'All four outer sides are equal to the sides of an equilateral triangle (all four sides are equal), and the interior angles are 60° and 120°, so it must be a diamond!',
        { mode: 'mc', trap: 'Biequilateral triangles are arranged into a diamond shape' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'If one of the parallelograms is a right angle, what about its other three angles?',
        'The other three angles must also be all right angles (forming a rectangle or a square).',
        ['There will only be one right angle and three obtuse angles', 'There will be two right angles and two acute angles', 'Cannot be certain'],
        'The parallelogram\'s opposite angles are equal, and the sum of adjacent angles equals 180°. As long as there is one 90°, all other triangles must be 90°!',
        { mode: 'mc', trap: 'A parallelogram has one angle that is 90° and must be a right angle' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(Write a word problem) Make a strip exactly the length of each side ' + s + ' cm The diamond-shaped wire is untied and rearranged into a long piece ' + L + ' A rectangle in cm, and what is the width of this rectangle in cm?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        'Total length of wire = diamond perimeter = ' + s + ' × 4 = ' + p + ' cm； Rectangular width = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: 'The four sides of the rhombus are equal, the transformation perimeter is reversed, and the rectangle is wide' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(Advanced reasoning) Guess a quadrilateral: (1) It has two pairs of opposite sides parallel; (2) Its four sides are equal in length; (3) It has exactly two axes of symmetry. Which type of quadrilateral is this?',
        '(Non-square) diamond', ['Square', 'Rectangle', 'Trapezium'],
        'A square with 4 axes of symmetry does not meet the condition (3); A rectangle has four sides that are not equal and does not meet the condition (2); Only a general rhombus satisfies all three at once!',
        { mode: 'mc', trap: 'Exclude squares by the number of symmetry axes' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, 'If you cut a square sheet along one of the diagonal lines, what two shapes will you get?',
        'Two isosceles right triangles', ['Two equilateral triangles', 'Two rectangles', 'Two parallelograms'],
        'If the adjacent sides of a square are equal and have right angles, cutting along the diagonal will yield two identical isosceles right triangles.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, 'If you cut a rectangular sheet of paper (length not equal to width) along the diagonal, what shapes do you get?',
        'Two identical right triangles', ['Two isosceles right triangles', 'Two equilateral triangles', 'Two trapeziums'],
        'A rectangle has right angles but differs in length and width, so cutting along the diagonal yields two congruent non-isosceles right triangles.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'Using two identical "isosceles right triangles" to build together, which of the following shapes is [impossible]?',
        'Trapezium', ['Square', 'Great isosceles right triangle', 'Parallelogram'],
        'Hypotenuse sides form a square; Right angles combine to form a large isosceles right triangle or parallelogram, but the two cannot be joined into a trapezium with only one set of parallel sides.', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, 'Cut a parallelogram along the "height" to get a triangle and what shape?',
        'A right-angled trapezium', ['Square', 'Rhombus', 'Equilateral triangle'],
        'Cut along the height (not passing through the two diagonal vertices), cut down a right triangle on the left side, and leave a right trapezium on the right side (if the vertices just pass through the opposite angles, then two right triangles are formed).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, 'If you cut a square sheet of paper along the midpoint of the opposite side, what shapes will it split into two?',
        'Two identical rectangles', ['Two squares', 'Two triangles', 'Two diamonds'],
        'If the width is halved while the length remains unchanged, you will get two identical rectangles with twice the width.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'If you reverse-and-match two identical \'trapeziums,\' you can definitely form a quadrilateral.',
        'Parallelogram', ['Square', 'Rhombus', 'Pentagon'],
        'Two congruent trapeziums are joined upside down to form a parallelogram (if a right trapezium is a right angle, rectangles can be formed).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, 'If you connect a regular hexagon from the center point to 6 vertices and divide it, how many identical equilateral triangles will it become?',
        '6', ['3', '4', '8'],
        'A regular hexagon is divided from the center into six congruent equilateral triangles (each with central angles 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, 'To cut a large square into several smaller squares of exactly the same size, how many pieces should you cut into at minimum?',
        '4', ['2', '3', '6'],
        '2 × 2 = 4 identical small squares (2 or 3 cannot be combined into squares!) )。', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'If you reinvert two identical \'right trapeziums\' along the slanted waist and join them, what kind of shape must they form?',
        'Rectangle (or square)', ['Rhombus', 'Triangle', 'Pentagon'],
        'The right trapezium originally has two right angles; after the diagonal hip joins, all four corners are right angles, and they must be assembled into rectangles (sometimes squares).', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'If you cut a diamond along the "two diagonals," how many and what types of triangles do you get?',
        'Four identical right triangles', ['4 equilateral triangles', '2 isosceles triangles', '4 obtuse triangles'],
        'The diagonals of the diamond are perpendicular and bisect each other, so cutting it will yield four congruent right triangles!', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, 'If you cut a triangle along a line parallel to its base, it will be divided into a small triangle and what shape will it be?',
        'Trapezium', ['Parallelogram', 'Rectangle', 'Rhombus'],
        'The tangent line is parallel to the base, and the quadrilateral below has only one pair of opposite sides parallel, so it is a trapezium!', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, 'What types of flat shapes are included in a traditional Chinese tangram?',
        '5 isosceles right triangles, 1 square, and 1 parallelogram',
        ['4 triangles, 2 squares, and 1 trapezium', '5 equilateral triangles, 1 rectangle, and 1 rhombus', '6 triangles and 1 square'],
        'There are 7 tangrams in total: 2 large, 1 medium, 2 small isosceles right triangles + 1 square + 1 parallelogram.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, 'If you cut one corner along a straight line from a triangular piece of paper, how many sides will there be at most (what kind of polygon is it)?',
        'Quadrilateral (4 sides)', ['Triangle (3 sides)', 'Pentagon (5 sides)', 'Hexagon (6 sides)'],
        'Cutting off one corner turns one vertex into two new vertices, so three sides become four sides (quadrilateral); If the tangent line passes through the opposite vertex, it remains a triangle.',
        { mode: 'mc', trap: 'Cutting off a corner creates an extra edge' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, 'If you cut off one corner of a rectangular sheet of paper along a straight line, how many sides can the remaining part become?',
        'Pentagon', ['Triangle', 'Quadrilateral', 'Hexagon'],
        'Cut one corner from the middle of the adjacent side, subtract 1 from 4 corners, then add 2 = 5 corners (pentagon)! Depending on the cutting method, you can get three, four, or pentagons.',
        { mode: 'mc', trap: 'A rectangular cut can form a pentagon at most' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, 'At least how many identical "equilateral triangles" are needed to form a trapezium without overlapping?',
        '3', ['2', '4', '6'],
        'Two equilateral triangles form a "diamond" (two pairs of parallel sides); You must use three (upright, inverted, and upright side by side) to form an isosceles trapezium with only one pair of parallel sides!',
        { mode: 'mc', trap: 'Two pieces are arranged into a diamond shape instead of a trapezium, requiring three pieces' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'To combine two identical rectangles into a square, if the width of each rectangle is ' + w + ' cm, so how long must each rectangle be in cm?',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        'Two widths placed side by side form the side length of the new square (2 × ' + w + ' = ' + (2 * w) + ' cm), so the original length must be exactly twice the width!',
        { mode: 'fill', trap: 'Two rectangles joined into squares must satisfy length = 2× width' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'There is a rectangular sheet of paper 18 cm long and 12 cm wide, and each time cut out the "largest square" from the remaining paper until the entire sheet is completely cut. How many squares can be cut out in total?',
        '3', ['2', '4', '6'],
        'Cut 1 12×12 (remainder 12×6); 2nd and 3rd times, cut 12×6 exactly into 2 6×6, totaling 1 + 2 = 3 squares!',
        { mode: 'fill', trap: 'Continuously trim the largest square to track step by step' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, 'If you cut a "trapezoidal shape of any shape" along a diagonal, it will definitely split into two shapes.',
        'Two triangles (generally unequal in area)', ['Two identical triangles', 'A triangle and a parallelogram', 'Two small trapeziums'],
        'The upper and lower bases of a trapezium are not equal in length. Two triangles separated along the diagonal may have equal heights but unequal bases, so they are two triangles with unequal areas!',
        { mode: 'mc', trap: 'It is mistakenly thought that the diagonals of a trapezium bisect two congruent triangles' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(Review question) Use 4 identical rectangles (each of the same length). ' + L + ' cm, width ' + W + ' cm) are joined end to end in a windmill shape, forming a side length of (' + L + ' + ' + W + ') cm large square, with a hollow small square enclosed in the middle. What is the area of this small square in cm²?',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        'The side length of the hollow small square in the middle = length - width = ' + L + ' − ' + W + ' = ' + holeS + ' cm, area = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm² (can also be used ' + bigS + '² − 4×' + L + '×' + W + ' Verification and calculation).',
        { mode: 'word', trap: 'The hollow center of the windmill puzzle has side lengths that decrease width' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(Thinking question) Using 12 small squares with sides of 1 cm to form a complete large rectangle (all used up), which spelling method yields the "shortest perimeter"? What is the shortest perimeter in cm?',
        '3 cm × 4 cm, perimeter 14 cm', ['2 cm × 6 cm, perimeter 16 cm', '1 cm × 12 cm, circumference 26 cm', '3 cm × 4 cm, perimeter 12 cm'],
        '12 = 1×12 (perimeter 26) = 2×6 (perimeter 16) = 3×4 (perimeter 14); The closer the shape is to a square, the shorter the perimeter!',
        { mode: 'mc', trap: 'The length and width of a uniform piece are shorter the closer to the perimeter' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Looking at the square in the diagram, how many axes of symmetry does it have?',
        '4 points', ['2 items', '1 item', '8 items'],
        'A square has four axes of symmetry including horizontal, vertical, and two diagonals.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Looking at the rectangle in the diagram (length not equal to width), how many axes of symmetry does it have?',
        '2 items', ['4 points', '1 item', '0 bars'],
        'A rectangle has only two axes of symmetry: the horizontal and the vertical median (the diagonals do not overlap when folded!). )。',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Looking at the equilateral triangle shown in the attached figure, how many axes of symmetry does it have?',
        '3 items', ['1 item', '2 items', '6 items'],
        'The three equilateral triangles have three axes of symmetry, totaling three axes.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Looking at the diagram, how many axes of symmetry does a general isosceles triangle (non-equilateral) have?',
        '1 item', ['2 items', '3 items', '0 bars'],
        'Only the single line passing through the midpoint of the vertex angle at the base is the axis of symmetry.',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Looking at the diagram, how many axes of symmetry does a typical rhombus (not a square) have?',
        '2 items', ['4 points', '1 item', '0 bars'],
        'The two diagonals of a rhombus are its two axes of symmetry.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Looking at the regular pentagon in the attached figure, how many axes of symmetry does it have?',
        '5 items', ['1 item', '2 items', '10 items'],
        'A regular n-gon must have n axes of symmetry, so a regular pentagon has 5 axes.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Looking at the regular hexagon in the attached figure, how many axes of symmetry does it have?',
        '6 items', ['3 items', '2 items', '12 items'],
        'A regular hexagon has 3 vertex connections + 3 midpoint lines to sides = 6 axes of symmetry.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, 'How many axes of symmetry are there in a circle?',
        'Infinite more', ['1 item', '2 items', '4 points'],
        'Any line passing through the center of a circle (the line with its diameter) is an axis of symmetry of a circle, so there are infinitely many of them!', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, 'Which of the following uppercase English letters is an "axisymmetric figure"? (Judged according to standard printed typeface)',
        good, ['F', 'N', 'Z'],
        'Alphabet ' + good + ' folding along the vertical centerline can perfectly coincide; F, N, and Z have no axis of symmetry (N and Z only have rotational symmetry).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['Middle', 'Fields', 'Wood', 'King', 'Heaven', 'Large', 'Day']);
      return H.mkQ(1, 'Which of the following Chinese characters (printed in symmetrical cubes) is an axisymmetric figure?',
        good, ['Water', 'Heart', 'Few'],
        '"' + good + ' Folded left and right along the vertical centerline, perfectly aligned, it is an axisymmetrical font.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, 'How many axes of symmetry does a "semicircle" have?',
        '1 item', ['2 items', '0 bars', 'Infinite more'],
        'Only the single median line that perpendicularly bisects the diameter is the axis of symmetry of the semicircle (do not mistake it for a circle; answer infinitely many!). )。', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, 'How many axes of symmetry does an "isosceles trapezium" have?',
        '1 item', ['2 items', '0 bars', '4 points'],
        'An isosceles trapezium has only one vertical axis of symmetry connecting the midpoint of the top base and the midpoint of the bottom base.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, 'Look at the diagram of a typical parallelogram (whose sides are not all equal, no right angles). How many axes of symmetry does it have? (Ultra-high frequency trap!) )',
        '0 lines (it is not an axisymmetric figure)', ['2 items', '1 item', '4 points'],
        'Folding a regular parallelogram along any straight line cannot perfectly coincide! It has zero axes of symmetry (never confuse with rotational symmetry or rectangles!). )。',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: 'A parallelogram is mistakenly thought to have 2 axes of symmetry' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'Xiao Ming said: "The diagonal of a rectangle divides the rectangle into two identical triangles, so the diagonal is also the axis of symmetry of the rectangle." Is his statement correct?',
        'Incorrect, folding diagonally will not make two triangles completely align',
        ['Correct, because the two sides have equal area', 'Correct, a rectangle has a total of 4 axes of symmetry', 'Wrong, a rectangle has only one axis of symmetry'],
        'Equal area does not mean the folds coincide! After folding a rectangle along the diagonal, the vertices are offset, so the diagonal is "not" the axis of symmetry (only the square is).',
        { mode: 'mc', trap: 'Mistakenly taking the diagonal of a rectangle as the axis of symmetry' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, 'In standard printed uppercase English letters, which of the following letters has both horizontal and vertical axes of symmetry?',
        good, ['A', 'E', 'S'],
        'Alphabet ' + good + ' Folding vertically and horizontally can perfectly align (2 axes of symmetry); A and E have only 1 piece, S has 0!',
        { mode: 'mc', trap: 'S/N/Z are easily misidentified as axisymmetric' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, 'After folding a square sheet of paper once, cut a semicircle along the crease, then fully unfold the paper. What shape of hole will appear in the middle?',
        'Circular', ['Semicircle', 'Square', 'Triangle'],
        'After folding and unfolding once, the two semicircles symmetrically join along the crease, forming a complete circle!',
        { mode: 'mc', trap: 'Fold paper cutting in half to unfold symmetrical restoration' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, 'Arrange "general parallelograms, squares, isosceles trapeziums, rectangles" by the number of symmetry axes from most to smallest (points awarded only for all pairs):',
        'Square > rectangle > isosceles trapezium > general parallelogram',
        ['Square> rectangle> general parallelogram > isosceles trapezium',
         'Square > Isosceles trapezium > Rectangle > Regular parallelogram',
         'Rectangle > Square > Isosceles Trapezium > General parallelogram'],
        'The number of symmetry axes is: square (4)> rectangle (2)> isosceles trapezium (1)> general parallelogram (0).',
        { mode: 'mc', trap: 'Quadrilateral symmetric sorting by number of axes (parallelogram is 0)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, 'In an axisymmetric figure, points A and B are a pair of symmetric points. If the vertical distance from point A to the axis of symmetry is ' + d + ' cm, then what is the distance in cm between point A and point B?',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        'The two symmetry points lie on either side of the axis of symmetry and are equal distances from the axis, so distance AB = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: 'The distance between symmetry points is twice the distance from the axis' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(Thinking question) Fold a square sheet of paper left and right first, then top and bottom (folding twice), and then cut a small triangle from the \'corner without creases.\' What changes occur on the paper after fully unfolding it?',
        'Each of the four outer corners is missing a small triangle (turning it into an octagon).',
        ['A diamond-shaped void appeared in the center', 'Only two corners are missing triangles', 'Four small holes appeared in the center'],
        'Corners without creases correspond to the "four outer corners" of the expanded large square, so all four corners are cut off simultaneously; If cut at the "intersection of two creases (center angle)," a diamond-shaped hole forms at the center!',
        { mode: 'mc', trap: 'Double fold cutting outer corner vs. cutting center angle' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(Application problem) An axisymmetric hexagon is bisected by the perpendicular axis of symmetry into left and right halves. Given that the three sides of the left half (excluding the axis of symmetry itself) have corresponding lengths ' + top + ' cm, ' + side + ' cm and ' + bot + ' cm。 What is the perimeter of the entire complete axisymmetric figure, in cm?',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        'Left and right sides are perfectly symmetrical, with the total outer length of the right half equal to the left half :(' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: 'The axis of symmetry itself is not counted as a complete perimeter internally' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['Storybook', 'Comic books', 'Science books', 'Encyclopedia', 'History books'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, 'Principal number') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, 'According to the rod-shaped diagram in the diagram, the library has "' + b.cats[idx] + ' How many copies?',
        b.vals[idx] + ' Original', [(b.vals[idx] / 10) + ' Original', (b.vals[idx] + 10) + ' Original', (b.vals[idx] - 10) + ' Original'],
        'Each vertical axis represents 10 copies, ' + b.cats[idx] + ' occupying the majority ' + (b.vals[idx] / 10) + ' Grid = ' + b.vals[idx] + ' Original.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, 'According to the rod diagram in the attached figure, each vertical axis cell represents 50 books, ' + b.cats[idx] + ' How many copies are there?',
        b.vals[idx] + ' Original', [(b.vals[idx] / 50) + ' Original', (b.vals[idx] + 50) + ' Original', (b.vals[idx] / 5) + ' Original'],
        b.cats[idx] + ' Align with the vertical axis ' + b.vals[idx] + ' Original.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, 'According to the rod diagram in the attached figure, "' + b.cats[idx] + ' How many copies are there?',
        b.vals[idx] + ' Original', [(b.vals[idx] / 100) + ' Original', (b.vals[idx] / 10) + ' Original', (b.vals[idx] + 100) + ' Original'],
        'Each vertical axis cell represents 100 books, hence ' + b.vals[idx] + ' Original.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, 'Observing the bar chart in the attached figure, how many books does each \'large grid\' on the vertical axis represent?',
        step + ' Original', [(step * 2) + ' Original', (step / 2) + ' Original', (step * 5) + ' Original'],
        'Look at the vertical axis from 0 to the first grid scale is ' + step + ', so each cell represents ' + step + ' Original.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, 'According to the attached map, how much is the difference between the books with the most and the fewest numbers?',
        diff + ' Original', [(mx + mn) + ' Original', mx + ' Original', (diff / step) + ' Original'],
        'The most ' + mx + ' Ben - the least ' + mn + ' Ben = ' + diff + ' Original.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'According to the attached chart, how many volumes of these four books are there in total?',
        sum + ' Original', [(sum - b.vals[0]) + ' Original', (sum + step) + ' Original', (sum / step) + ' Original'],
        'Total = ' + b.vals.join(' + ') + ' = ' + sum + ' Original.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, 'Before creating a bar chart where "one cell represents 10," put the data "' + n + '" Using rounding to approximate the value to the tens place, what is the result?"',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        'Look at the singles digit, rounded to the tenth place: ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, 'Before creating a bar chart where "one cell represents 100,"' + n + '" Round to the nearest hundreds, what is the result?"',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        'Look at the tens digits (round to 1 if 5, round down to 5): ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, 'In one painting, \'One Panel Represents.\' ' + step + ' In the bar diagram of \'person\', it must be represented as follows ' + val + ' How high should the columns be drawn?',
        grids + ' Pattern', [(grids * 2) + ' Pattern', (grids + 1) + ' Pattern', (val / 10) + ' Pattern'],
        val + ' ÷ ' + step + ' = ' + grids + ' Pattern.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, 'According to the attached figure, "' + b.cats[0] + '" and "' + b.cats[2] + ' How many volumes are there in total?',
        sum + ' Original', [Math.abs(b.vals[0] - b.vals[2]) + ' Original', (sum + 50) + ' Original', (b.vals[1] + b.vals[3]) + ' Original'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' Original.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, 'If the four statistics are 280, 420, 590, and 710, but the vertical axis of the bar chart is only 8 units high, which scale is most appropriate?',
        'One cell represents 100', ['One cell represents 10', 'One cell represents 20', 'One cell represents 50'],
        'Maximum data is 710, and 8 slots must hold at least 800: 8 × 100 = 800 (one slot represents 50, up to 400 is not enough to draw!). )。', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['Monday', 'Tuesday', 'Wednesday', 'Thursday'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, 'According to the visitor bar chart in the attached figure, how many times more are the visitors on Thursday compared to Monday?',
        '4 times', ['3 times', '2 times', '300 times'],
        '400 people on Thursday ÷ 100 people on Monday = 4 times.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, 'Number of people') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['Apple', 'Orange', 'Sydney', 'Grapes'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, 'According to the attached chart (1 large column on the vertical axis represents 100 units), the sale of "' + cats[idx] + ' The column is located at the center of the two horizontal lines (half a grid). How many do they represent?',
        vals[idx] + ' One', [(vals[idx] - 45) + ' One', (vals[idx] + 50) + ' One', (vals[idx] - 50) + ' One'],
        'Each square represents 100, so \'half square\' means 50 (not 5!). )， ' + cats[idx] + ' Yes ' + vals[idx] + ' One.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'The number'), trap: 'The large scale half-bar is mistakenly read as 5 or 0.5' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, 'When creating a bar chart where "one cell represents 50," the data "' + pack[0] + '" Rounding up to the closest [fifty], how many should be drawn?"',
        pack[1], [pack[2], pack[3], pack[4]],
        'Comparison ' + pack[0] + ' The closest distance to the two multiples of 50 before and after is ' + pack[1] + '。',
        { mode: 'mc', trap: 'Rounded up to fifty multiples (not tens/hundreds)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, 'Put the data "' + n + '" Using rounding to get an approximate value to the tens place, what is the result?" (Be careful with consecutive roundings!) )',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        'When the units digit reaches 5, round 1 to the tens place; for the tens place 9 + 1 = 10, you need to round 1 further to the hundreds place, and you get it ' + ans + '!',
        { mode: 'fill', trap: 'Rounding to 9 consecutive carries' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['Minibus', 'Bus', 'MTR', 'On foot'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, 'The attached image is a rod-shaped diagram of students\' transportation to school. What percentage of the total respondents are students taking the MTR? (About to the simplest)',
        '2/5', ['1/2', '3/10', '2/3'],
        'Total number = 50 + 150 + 200 + 100 = 500 people; MTR 200 people, accounting for 200/500 = 2/5.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, 'Number of people'), trap: 'After reading the chart, I forgot to calculate the total number of people before simplifying' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['Class A', 'Class B', 'Class C'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, 'The attached chart shows the fundraising amounts for Primary 4 classes A, B, and C, with known total funds raised for Primary 4 classes A, B, C, and D ' + tot + ' Yuan. May I ask how much the D class raised for the missing drawing in the picture?',
        dVal + ' Yuan', [(tot - v[0] - v[1]) + ' Yuan', (dVal + 50) + ' Yuan', (v[0] + v[1] + v[2]) + ' Yuan'],
        'Classes A, B, and C total = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' yuan; Class D = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' Yuan.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, 'Amount (NTD)'), trap: 'Reverse the value of the stick' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['January', 'February', 'March', 'April'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, 'According to the attached chart, how many units were sold in total for months with sales volume of less than 250 units?',
        '350 items', ['650 pieces', '1000 pieces', '200 pieces'],
        'Fewer than 250 items are January (150) and March (200), totaling 150 + 200 = 350 items.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Number of cases'), trap: 'After filtering criteria, only matching months are added' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['Chocolate', 'Strawberries', 'Matcha', 'Vanilla'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(Write out the word problems) the diagram shows the number of cups sold by the dessert shop in one week of four types of ice cream, with each cup sold uniformly ' + price + ' Yuan. How much did dessert shops sell ice cream this week?',
        tot.toLocaleString('en-US') + ' Yuan',
        [(250 * price).toLocaleString('en-US') + ' Yuan', (700 + price) + ' Yuan', ((700 - 100) * price).toLocaleString('en-US') + ' Yuan'],
        'Total cup count = 200 + 150 + 100 + 250 = 700 cups; Total income = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' Yuan.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'Cups'), trap: 'Multiply the large number bar chart reading by the unit price' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(Review question) The number of visitors at a certain school is rounded to the nearest hundreds, and then drawn on a stick chart ' + r + ' People. So, what exactly are the actual number of visitors for the "most" and "fewest"?',
        'The most ' + maxOrig + ' People, at least ' + minOrig + ' People',
        ['The most ' + (r + 50) + ' People, at least ' + (r - 50) + ' People',
         'The most ' + (r + 40) + ' People, at least ' + (r - 40) + ' People',
         'The most ' + (r + 49) + ' People, at least ' + (r - 49) + ' People'],
        'Round to the hundredth place to look at the tenth place: the smallest is ' + minOrig + ' (Ten places are base 5.) ' + r + ')； The largest is ' + maxOrig + ' (Ten digit 4 rounded out.) ' + r + ', No ' + (r + 50) + '!)。',
        { mode: 'mc', trap: 'Rounding backward to lower and lower bounds (+49 / -50)' });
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
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512; 64 × 40 = 2560; 512 + 2560 = 3072. | Marking Scheme: Award mark for the correct answer.","fill","2-digit by 2-digit multiplication with carrying",null],[1,"70 × 136 = ?","9520",[],"First calculate 7 × 136 = 952, then append one 0 to get 9520. | Marking Scheme: Omitting the trailing 0 scores 0.","fill","Multiplying a 3-digit number by a multiple of 10 (trailing zero)",null],[2,"Use a smart multiplication method to fill in the blanks: 32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4, 4000",[],"Split 32 into 4 × 8, first calculate 8 × 125 = 1000, then multiply by 4 to get 4000. | Marking Scheme: 1 mark for each blank.","fill","Associative property of multiplication (making 1000)",null],[1,"Chi Chung saves $45 every month. He uses all his savings from one year to buy a remote-controlled car. How much does the remote-controlled car cost?","$540",[],"There are 12 months in a year.\nCost of the remote-controlled car: 45 × 12 = 540 (dollars)\nAnswer: The remote-controlled car costs $540. | Marking Scheme: Horizontal expression, answer and concluding sentence required.","word","Hidden quantity: 1 year = 12 months",null],[1,"A 24-hour convenience store has an average revenue of $265 per hour. What is the total revenue of this convenience store in 'half a day'?","$3180",[],"There are 24 hours in a day, so half a day is 12 hours.\nRevenue for half a day: 265 × 12 = 3180 (dollars)\nAnswer: The total revenue for half a day is $3180. | Marking Scheme: Multiplying by 24 (misreading 'half a day') scores 0 for the whole question.","word","Hidden quantity: half a day = 12 hours",null],[1,"A coffee shop assistant earns $55 per hour and works 8 hours a day. The assistant worked 22 days last month. How much did the assistant earn in total?","$9680",[],"Total wages: 55 × 8 × 22 = 440 × 22 = 9680 (dollars)\nAnswer: The assistant earned $9680 in total. | Marking Scheme: Award marks for the correct horizontal expression.","word","3-number repeated multiplication for wages",null],[1,"Each crate of fresh milk contains 25 cartons, and each carton holds 236 mL of milk. How many mL of fresh milk are there in 4 crates altogether?","23600 mL",[],"Total volume of milk: 236 × 25 × 4 = 236 × 100 = 23600 (mL)\nAnswer: There are 23600 mL of fresh milk in 4 crates altogether. | Marking Scheme: Award marks for the correct horizontal expression; calculating 25 × 4 = 100 first minimises errors.","word","3-number multiplication (grouping 25 × 4 = 100)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560; 756 - 560 = 196; 196 ÷ 28 = 7; so the quotient is 27. | Marking Scheme: Award mark for the correct answer.","fill","Exact division by a 2-digit divisor",null],[1,"943 ÷ 26 = ? (Write the quotient and remainder)","36 … 7",[],"26 × 36 = 936; 943 - 936 = 7, so the answer is 36 … 7. | Marking Scheme: Both the quotient and remainder must be correct.","fill","Division by a 2-digit divisor with remainder",null],[1,"689 ÷ 34 = ? (Write the quotient and remainder)","20 … 9",[],"34 × 20 = 680 with remainder 9. After getting 2 in the tens place, 9 cannot be divided by 34 so a 0 must be placed in the units place, giving 20 … 9. | Marking Scheme: Omitting the 0 in the units place (writing 2 … 9) scores 0.","fill","3-digit divided by 2-digit with 0 in units place of quotient",null],[2,"Mum uses 4 $50 banknotes to buy towels that cost $18 each. At most, how many towels can she buy? (Show your horizontal expression, steps, answer and concluding sentence)","11 towels",[],"Maximum number of towels: 50 × 4 ÷ 18 = 200 ÷ 18 = 11 (towels) … 2 (dollars)\nThe remaining $2 is not enough to buy another towel.\nAnswer: She can buy at most 11 towels. | Marking Scheme: Rounding down gives 11 towels; incorrectly rounding up to 12 deducts the answer mark.","word","Remainder logic: round down ('at most'), hidden total (4 × $50)",null],[3,"Divide 490 by the 'largest 2-digit even number'. The quotient is ______.","5",[],"The largest 2-digit number is 99 (odd), so the largest 2-digit even number is 98; 490 ÷ 98 = 5. | Marking Scheme: Dividing by 99 or 90 scores 0.","fill","Hidden knowledge: largest 2-digit even number = 98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"Divide first: 864 ÷ 18 = 48; then subtract: 520 - 48 = 472. | Marking Scheme: Award mark for the correct answer.","fill","Order of operations: division before subtraction",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"Calculate inside brackets first: 12 × 3 = 36; then divide: 216 ÷ 36 = 6; finally 315 - 6 = 309. | Marking Scheme: Ignoring brackets to get 216 ÷ 12 × 3 = 54 scores 0.","fill","Multi-step mixed operations with brackets",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"Inside brackets: 14 × 9 = 126, 126 ÷ 21 = 6; then 175 + 6 - 46 = 135. | Marking Scheme: Award mark for the correct answer.","fill","Multiplication and division in brackets followed by addition and subtraction",null],[2,"Each box of mangoes has 16 mangoes and each box of kiwis has 28 kiwis. Auntie shares 1 box of mangoes and 2 boxes of kiwis equally among 4 families. How many pieces of fruit does each family get? (Must write a single expression with brackets)","18 pieces",[],"Fruit per family: (16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18 (pieces)\nAnswer: Each family gets 18 pieces of fruit. | Marking Scheme: Omitting brackets (writing 16 + 28 × 2 ÷ 4) makes the horizontal expression wrong and scores 0 for the whole question!","word","Mandatory brackets in combined expression (combine then share equally)",null],[2,"The original price of a lunchbox is $38, and Yan Yee has just enough money to buy 3 lunchboxes. Today, the lunchboxes are on sale at $29 each. After buying 2 lunchboxes at the sale price, Yan Yee has $______ left.","56",[],"Money Yan Yee had at first: 38 × 3 = $114; spent on 2 sale lunchboxes: 29 × 2 = $58; remaining: 114 - 58 = $56. | Marking Scheme: Award mark for the correct answer.","fill","Find original budget from original price, then find change at sale price",null],[2,"Younger brother has a jar of 320 fruit sweets. After eating 264 sweets, he finishes the rest in exactly two weeks. During these two weeks, he eats an average of ______ sweets per day.","4",[],"Two weeks = 14 days; remaining sweets = 320 - 264 = 56; average eaten per day = 56 ÷ 14 = 4 sweets. | Marking Scheme: Dividing by 2 or 7 scores 0.","fill","Subtract first then divide by two weeks (14 days)",null],[3,"Given that 2008 was a leap year, how many days are there altogether in the five years '2008, 2012, 2016, 2020, 2024'? ______","1830",[],"All five years are multiples of 4 (all are leap years), each having 366 days; total days = 366 × 5 = 1830 days. | Marking Scheme: Using 365 × 5 = 1825 scores 0.","fill","Total days in five consecutive leap years trap",null],[1,"The original price of an encyclopaedia set is $420, and the Book Fair promotional price is $355. Elder brother and younger brother share the cost equally to buy one set at the promotional price. On average, each person pays ______ dollars ______ cents.","177, 50",[],"The original price of $420 is extra information. 355 ÷ 2 = $177.5, which is 177 dollars 50 cents. | Marking Scheme: Full marks only if both blanks are correct; writing $0.5 as 5 cents scores 0.","fill","Sharing promotional set equally in dollars and cents (distractor original price)",null],[2,"Choy sum costs $16 per kg, and pak choi costs half as much per kg as choy sum. Mum buys '2 kg each' of choy sum and pak choi. How much does she need to pay in total?","$48",[],"Pak choi price per kg: 16 ÷ 2 = $8; Total payment: (16 + 16 ÷ 2) × 2 = 24 × 2 = 48 (dollars)\nAnswer: She needs to pay $48 in total. | Marking Scheme: Overlooking '2 kg each' and answering $24 scores 0 for the whole question.","word","Buying 2 kg of each + half unit price (two-step calculation)",null]],"MATH-P4-03-FACTORS":[[1,"Which of the following numbers are divisible by 3? (Write all the correct letters; all must be correct for marks)\nA. 1245   B. 2468   C. 5070   D. 6214","A, C",[],"A: 1+2+4+5=12 (yes); B: 2+4+6+8=20 (no); C: 5+0+7+0=12 (yes); D: 6+2+1+4=13 (no). | Marking Scheme: All must be correct for marks.","fill","Divisibility by 3 (sum of digits is a multiple of 3); all-or-nothing",null],[1,"(a) What is the smallest number that must be added to 782 so that it is divisible by 5? ______; (b) What is the smallest number that must be subtracted from 3067 so that it is divisible by 10? ______.","(a) 3; (b) 7",[],"(a) Adding 3 to the units digit 2 gives 5 (785), which is divisible by 5; (b) Subtracting 7 from the units digit gives 0 (3060), which is divisible by 10. | Marking Scheme: 1 mark for each blank.","fill","Smallest number to add/subtract for divisibility by 5 and 10",null],[2,"Write the smallest 4-digit odd number that is 'divisible by 5': ______","1005",[],"A number divisible by 5 ends in 0 or 5. Since it must be odd, the units digit must be 5. For the smallest 4-digit number, put 1 in the thousands place and 0 in the hundreds and tens places, giving 1005. | Marking Scheme: Writing 1000 (even) or 1025 scores 0.","fill","Smallest 4-digit odd number divisible by 5",null],[2,"The 3-digit number '★52' is divisible by 3. The largest possible value of ★ is ______.","8",[],"The sum of digits ★ + 5 + 2 = ★ + 7 must be a multiple of 3. ★ can be 2, 5 or 8, so the largest is 8 (852 ÷ 3 = 284). | Marking Scheme: Answering 2 or 5 (not the largest) scores 0.","fill","Missing digit in 3-digit number divisible by 3 (find maximum)",null],[3,"The 4-digit number '2 □ 4 △' is divisible by both 2 and 3. Fill in appropriate digits to make this 4-digit number as large as possible: 2 ______ 4 ______","2946",[],"To maximise the value, first set the hundreds digit □ to the largest digit 9. The digit sum is 2 + 9 + 4 + △ = 15 + △. To be divisible by both 2 (even) and 3, △ must be even and make 15 + △ a multiple of 3, so △ can be 0 or 6. Taking the largest gives 6, i.e. 2946. | Marking Scheme: Writing 2848 (not divisible by 3) or 2940 (not the largest) scores 0.","fill","Largest 4-digit number divisible by both 2 and 3",null],[2,"What is the difference between the largest 2-digit number and the smallest 2-digit number that are divisible by 3? ______","87",[],"The largest 2-digit number divisible by 3 is 99, and the smallest 2-digit number divisible by 3 is 12; the difference is 99 - 12 = 87. | Marking Scheme: Mistaking 3 as the smallest 2-digit number (99 - 3 = 96) scores 0.","fill","Difference between largest and smallest 2-digit multiples of 3",null],[1,"List all the factors of 24 (all must be correct for marks): ______","1, 2, 3, 4, 6, 8, 12, 24",[],"Factor pairs: 1×24, 2×12, 3×8, 4×6 — 8 factors in total. | Marking Scheme: Omitting any factor (especially 1 or 24) scores 0 for the whole question.","fill","Listing all factors without missing 1 or the number itself; all-or-nothing",null],[1,"The 7th multiple of a certain number is 63. Among all the factors of this number, the smallest is ______ and the largest is ______.","1, 9",[],"This number is 63 ÷ 7 = 9. For any positive whole number, the smallest factor is always 1 and the largest factor is always the number itself (9). | Marking Scheme: 1 mark for each blank.","fill","Finding a number from its kth multiple, then its smallest and largest factors",null],[1,"List all the prime numbers between 10 and 25 (all must be correct for marks): ______","11, 13, 17, 19, 23",[],"Check one by one: 11, 13, 17, 19 and 23 each have only two factors (1 and themselves); 15 = 3×5 and 21 = 3×7 are composite numbers. | Marking Scheme: All must be correct for marks; students often mistake 21 for a prime number.","fill","Listing prime numbers in a range (avoiding 15/21/27 trap); all-or-nothing",null],[2,"If P is a prime number, which of the following statements is 'INCORRECT'?","P must be an odd number",["P has only two factors","1 is a factor of P","2 times P is a composite number"],"2 is a prime number, yet 2 is an even number, so 'P must be an odd number' is incorrect! All other statements are correct. | Marking Scheme: Award mark for choosing 'P must be an odd number'.","mc","2 is the only even prime number (breaking the 'all primes are odd' myth)",null],[1,"When any two prime numbers are multiplied together, the product must be what kind of number?","Composite number",["Prime number","Even number","Odd number"],"Let the two prime numbers be p and q. Their product p×q has at least factors 1, p, q and p×q (or if p = q, it still has 3 factors: 1, p, p²), so it must be a composite number. | Marking Scheme: Award mark for choosing 'Composite number'.","mc","Product of two prime numbers is always a composite number",null]],"MATH-P4-04-HCFLCM":[[1,"Use the listing method to find the Highest Common Factor (H.C.F.) of 18 and 24:\n(a) All factors of 18: ______; (b) All factors of 24: ______; (c) The H.C.F. of 18 and 24 is ______.","(a) 1, 2, 3, 6, 9, 18; (b) 1, 2, 3, 4, 6, 8, 12, 24; (c) 6",[],"Their common factors are 1, 2, 3 and 6, so the Highest Common Factor (H.C.F.) is 6. | Marking Scheme: All factors in (a) and (b) must be correct to score marks for those parts.","fill","Finding H.C.F. by listing",null],[1,"Use short division to find the H.C.F. of 24 and 36: ______","12",[],"Divide 24 and 36 by 2 to get 12 and 18; divide by 2 again to get 6 and 9; divide by 3 to get 2 and 3 (coprime). H.C.F. = 2 × 2 × 3 = 12. | Marking Scheme: Award mark for the correct answer; students often forget to divide by the last common factor 3 and answer 4.","fill","Finding H.C.F. by short division",null],[1,"Find the Least Common Multiple (L.C.M.) of 12 and 18: ______","36",[],"The H.C.F. of 12 and 18 is 6, with remaining quotients 2 and 3, so L.C.M. = 6 × 2 × 3 = 36. | Marking Scheme: Award mark for the correct answer.","fill","Finding L.C.M. by short division",null],[1,"Given that 45 is a multiple of 9: (a) The H.C.F. of 9 and 45 is ______; (b) The L.C.M. of 9 and 45 is ______.","(a) 9; (b) 45",[],"When the larger number is a multiple of the smaller number, H.C.F. = smaller number (9) and L.C.M. = larger number (45). | Marking Scheme: 1 mark for each blank.","fill","Shortcut for H.C.F. and L.C.M. when one number is a multiple of the other",null],[1,"(a) The H.C.F. of 8 and 9 is ______; (b) The L.C.M. of 8 and 9 is ______.","(a) 1; (b) 72",[],"Two consecutive positive integers (8 and 9) are coprime: their H.C.F. is 1 and their L.C.M. is their product 8 × 9 = 72. | Marking Scheme: 1 mark for each blank; students often write 0 for the H.C.F. of coprime numbers.","fill","Coprime numbers: H.C.F. = 1 and L.C.M. = product",null],[1,"The first common multiple (L.C.M.) of 14 and 9 is 126. Their third common multiple is ______.","378",[],"All common multiples are multiples of the L.C.M., so the third common multiple = 126 × 3 = 378. | Marking Scheme: Award mark for the correct answer.","fill","Finding the kth common multiple from the L.C.M.",null],[2,"Bus route A departs every 12 minutes, and bus route B departs every 15 minutes. Both bus routes depart together at 8:00 a.m. They will next depart together at ______ : ______ a.m.","9:00 a.m. (9 h 0 min)",[],"The L.C.M. of 12 and 15 is 60 minutes (i.e. 1 hour); 8:00 a.m. + 1 hour = 9:00 a.m. | Marking Scheme: Award mark for the correct answer.","fill","Real-life L.C.M. application: buses departing together",null],[2,"A teacher has 30 pencils and 45 rubbers. She wants to pack all the stationery equally into several identical gift packs with none left over. At most, how many gift packs can be made? ______","15",[],"The maximum number of gift packs is the H.C.F. of 30 and 45 = 15 packs (each containing 2 pencils and 3 rubbers). | Marking Scheme: Confusing H.C.F. with L.C.M. and answering 90 scores 0.","fill","Real-life H.C.F. application: maximum number of identical gift packs",null],[3,"The H.C.F. of two numbers is 6 and their L.C.M. is 36. Given that one of the numbers is 12, the other number is ______.","18",[],"Using the property 'First number × Second number = H.C.F. × L.C.M.': 6 × 36 = 216, so the other number = 216 ÷ 12 = 18. Check: H.C.F.(12, 18) = 6, L.C.M.(12, 18) = 36. | Marking Scheme: Award mark for the correct answer.","fill","Finding the unknown number from H.C.F. and L.C.M.",null]],"MATH-P4-06-IMPROPER":[[1,"Which of the following fractions is 'NOT' an improper fraction?","7/8",["8/8","19/7","15/6"],"An improper fraction has a numerator greater than or equal to its denominator (so 8/8 is also an improper fraction). Only 7/8 has a numerator smaller than its denominator, making it a proper fraction. | Marking Scheme: Award mark for choosing 7/8; students often mistake 8/8 for a proper fraction.","mc","Fraction with numerator equal to denominator (8/8) is an improper fraction",null],[1,"Convert 12 5/8 into an improper fraction: ______","101/8",[],"Numerator = 12 × 8 + 5 = 96 + 5 = 101; denominator stays 8, giving 101/8. | Marking Scheme: Award mark for the correct answer.","fill","Converting a mixed number to an improper fraction",null],[1,"Convert 42/8 into a mixed number in its simplest form: ______","5 1/4",[],"42 ÷ 8 = 5 … 2, which is 5 2/8. Divide numerator and denominator by 2 to reduce to simplest form: 5 1/4. | Marking Scheme: Failing to reduce to simplest form (writing 5 2/8) deducts marks or scores 0 (strict P4+ rule!).","fill","Converting an improper fraction to a mixed number in simplest form",null],[1,"Compare and fill in '>', '<' or '=': (a) 6 ___ 48/8; (b) 13/13 ___ 5/6.","(a) =; (b) >",[],"(a) 48 ÷ 8 = 6, so they are equal; (b) 13/13 = 1, which is greater than the proper fraction 5/6. | Marking Scheme: 1 mark for each blank.","fill","Recognising equivalence between whole numbers and improper fractions",null],[3,"Arrange 7/8, 9/10 and 5/6 in descending order (all must be correct for marks): ______ > ______ > ______","9/10 > 7/8 > 5/6",[],"Each fraction is 1 part away from 1: 9/10 is 1/10 from 1 (smallest gap), 7/8 is 1/8 from 1, and 5/6 is 1/6 from 1 (largest gap). The closer to 1, the larger the fraction, so 9/10 > 7/8 > 5/6. | Marking Scheme: All must be correct for marks; classic HK high-order number-sense question.","fill","Comparing fractions with different denominators by distance from 1",null]],"MATH-P4-07-EQUIV":[[1,"Fill in the blanks with suitable numbers: (a) 5/9 = ( ___ )/18 = ( ___ )/54; (b) 7 = ( ___ )/4.","(a) 10, 30; (b) 28",[],"(a) Multiply numerator and denominator by 2 to get 10/18, and by 6 to get 30/54; (b) 7 × 4 = 28, i.e. 28/4. | Marking Scheme: 1 mark for each blank.","fill","Equivalent fractions by expansion; whole number as improper fraction",null],[1,"Reduce 36/48 to its simplest form: ______","3/4",[],"The H.C.F. of 36 and 48 is 12; dividing numerator and denominator by 12 gives 3/4. | Marking Scheme: Not reduced to simplest form (e.g. 6/8 or 9/12) scores 0.","fill","Reducing a fraction to its simplest form (lowest terms)",null],[2,"Arrange 0.28, 1.105 and 1 2/10 in descending order (all must be correct for marks): ______ > ______ > ______","1 2/10 > 1.105 > 0.28",[],"Convert 1 2/10 to the decimal 1.2 (i.e. 1.200). Comparing the tenths digit: 1.200 > 1.105 > 0.28. | Marking Scheme: All must be correct for marks; a common mistake is thinking 1.105 is larger because it has more decimal places.","fill","Ordering mixed fractions and decimals; all-or-nothing",null],[2,"February this year has 28 days, of which 1/4 are public and school holidays, and the remaining days are school days. How many school days are there in February this year? ______","21",[],"Number of holidays: 28 ÷ 4 = 7 days; school days: 28 - 7 = 21 days (or school days make up 3/4: 28 ÷ 4 × 3 = 21 days). | Marking Scheme: Answering 7 days (failing to read 'school days') scores 0.","fill","Finding complementary fraction (school days when holidays are 1/4)",null],[3,"The figure on the right is a 3×3 square grid (9 identical small squares in total), with 3 full small squares and 2 half-squares divided along a diagonal shaded. What fraction of the whole figure is shaded?","4/9",[],"2 half-squares combine to form 1 full small square; total shaded area = 3 + 1 = 4 squares, which is 4/9 of the whole figure. | Marking Scheme: Counting half-squares as full squares (answering 5/9) scores 0.","fill","Combining diagonal half-squares on a grid to find the simplest fraction",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"If 4/7 = 8/14 = y/21, then y = ______.","12",[],"The denominator increases from 7 to 21 (× 3), so multiply the numerator 4 by 3 to get y = 12. | Marking Scheme: Award mark for the correct answer.","fill","Finding an unknown numerator using equivalent fractions",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ? (Express the answer in its simplest form)","1 1/4",[],"7/16 + 13/16 = 20/16 = 1 4/16 = 1 1/4. | Marking Scheme: Answering 20/16 or 1 4/16 (not in simplest form) deducts marks.","fill","Adding fractions with same denominator, converting to mixed number and simplifying",null],[1,"5 5/9 + 4 7/9 = ? (Express the answer in its simplest form)","10 1/3",[],"Whole numbers: 5 + 4 = 9; fractions: 5/9 + 7/9 = 12/9 = 1 3/9 = 1 1/3; total = 9 + 1 1/3 = 10 1/3. | Marking Scheme: Answering 9 12/9 or 10 3/9 (not simplified) deducts marks.","fill","Adding mixed numbers with carrying and simplifying",null],[1,"8 - 2 3/10 = ?","5 7/10",[],"Rewrite 8 as 7 10/10; 7 - 2 = 5 and 10/10 - 3/10 = 7/10, giving 5 7/10. | Marking Scheme: Common error: doing 8 - 2 = 6 without borrowing 1 and writing 6 3/10 (scores 0).","fill","Subtracting a mixed number from a whole number with borrowing",null],[1,"3 5/14 + 9/14 - 6/14 = ? (Express the answer in its simplest form)","3 4/7",[],"Fractional part: 5/14 + 9/14 - 6/14 = 8/14 = 4/7; adding the whole number 3 gives 3 4/7. | Marking Scheme: Leaving as 3 8/14 without simplifying deducts marks.","fill","Mixed addition and subtraction of like fractions with simplification",null],[2,"6 1/12 - 2 7/12 = ? (Express the answer in its simplest form)","3 1/2",[],"1/12 is smaller than 7/12, so borrow 1 from 6 to rewrite as 5 13/12; 5 - 2 = 3 and 13/12 - 7/12 = 6/12 = 1/2, giving 3 1/2. | Marking Scheme: Writing 3 6/12 (not simplified) deducts marks.","fill","Subtracting mixed numbers with borrowing and simplifying",null],[1,"Younger sister weighs 34 3/8 kg and elder sister weighs 41 3/8 kg. What is their total weight in kg? (Express the answer in its simplest form)","75 3/4 kg",[],"Total weight: 34 3/8 + 41 3/8 = 75 6/8 = 75 3/4 (kg)\nAnswer: Their total weight is 75 3/4 kg. | Marking Scheme: Failing to simplify (75 6/8) deducts the answer mark.","word","Word problem on adding mixed numbers with same denominator",null],[2,"A green ribbon is 5 3/10 m long. An orange ribbon is 3 7/10 m shorter than the green ribbon. What is the total length of the two ribbons in m? (Show working; express the answer in its simplest form)","6 9/10 m",[],"Length of orange ribbon: 5 3/10 - 3 7/10 = 1 6/10 (m)\nTotal length: 5 3/10 + 1 6/10 = 6 9/10 (m)\nAnswer: The total length of the two ribbons is 6 9/10 m. | Marking Scheme: Common mistake: stopping after finding the orange ribbon and forgetting to add the green ribbon!","word","Two-step mixed number word problem (subtract then add); simplest form",null],[2,"An engineering team is repairing a 40 m road. They repaired 18 5/8 m in the morning and 19 7/8 m in the afternoon. How many metres of the road are still unrepaired? (Express the answer in its simplest form)","1 1/2 m",[],"Unrepaired length: 40 - (18 5/8 + 19 7/8) = 40 - 38 4/8 = 1 4/8 = 1 1/2 (m)\nAnswer: 1 1/2 m of the road is still unrepaired. | Marking Scheme: Failing to simplify (1 4/8) deducts marks.","word","Whole number minus sum of two mixed numbers; must simplify",null]],"MATH-P4-09-DEC1":[[1,"Each large square grid represents 1.\n(a) Express the shaded part as a decimal: ______; (b) Write this decimal in words: ______.","(a) 2.06; (b) two point zero six",[],"2 whole squares represent 2, and 6 out of 100 small squares represent 0.06, giving 2.06, read as 'two point zero six'. | Marking Scheme: Writing 2.6 scores 0; digits after the decimal point must be read individually.","fill","Hundred-grid representation of a 2-decimal-place number with placeholder zero",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"In the number '364.287': (a) the digit '8' is in the ______ place; (b) the digit '2' stands for ______.","(a) hundredths; (b) 0.2 (or 2/10)",[],"The places after the decimal point are tenths, hundredths and thousandths. '8' is in the hundredths place; '2' is in the tenths place and stands for 0.2. | Marking Scheme: 1 mark for each blank; writing 'hundreds' for (a) scores 0.","fill","Decimal place value and value of a digit",null],[1,"Express the following fractions as decimals: (a) 9/10 = ______; (b) 7 5/100 = ______; (c) 3 24/1000 = ______.","(a) 0.9; (b) 7.05; (c) 3.024",[],"Denominator 100 takes 2 decimal places (5/100 = 0.05); denominator 1000 takes 3 decimal places (24/1000 = 0.024). | Marking Scheme: 1 mark for each blank; writing 7.5 for (b) or 3.24 for (c) scores 0.","fill","Converting decimal fractions to decimals with placeholder zeros",null],[2,"Convert the units using decimals or whole numbers: (a) 3 m 8 cm = ______ m; (b) 6.07 L = ______ mL; (c) 7 km 5 m = ______ km.","(a) 3.08; (b) 6070; (c) 7.005",[],"(a) 8 cm = 0.08 m, so 3.08 m; (b) 6.07 × 1000 = 6070 mL; (c) 5 m = 0.005 km, so 7.005 km. | Marking Scheme: 1 mark for each blank; common traps: writing 6007 or 670 for (b), or 7.05 for (c).","fill","Compound unit conversion to decimal single units with zeros",null],[1,"Use the number cards '5, 0, 3' and the decimal point card '.' once each to form the smallest possible 2-decimal-place number: ______","0.35",[],"Place 0 in the units place to minimise the whole-number part, put the smaller digit 3 in the tenths place, and 5 in the hundredths place, giving 0.35. | Marking Scheme: Writing 3.05 scores 0 (0 can be placed in the units place of a decimal!).","fill","Forming the smallest 2-decimal-place number from digit cards",null],[1,"Round off the following numbers: (a) Round 96 to the nearest ten: ______; (b) Round 581 to the nearest hundred: ______.","(a) 100; (b) 600",[],"(a) The units digit 6 ≥ 5 rounds up, so 90 + 10 = 100; (b) The tens digit 8 ≥ 5 rounds up to 600. | Marking Scheme: 1 mark for each blank.","fill","Rounding off to the nearest ten and nearest hundred",null],[2,"Which of the following numbers gives 35000 when rounded to the 'nearest hundred'?","34991",["35711","34063","35528"],"Look at the tens digit when rounding to the nearest hundred: 35711 → 35700; 34063 → 34100; 35528 → 35500; for 34991, the tens digit 9 rounds up, carrying over the hundreds digit (9 + 1 = 10) into the thousands place to give 35000! | Marking Scheme: Award mark for choosing 34991.","mc","Rounding with consecutive carrying trap (34991 → 35000)",null],[3,"A shop record shows that about 60 pieces of an item were sold (rounded to the nearest ten). What is the difference between the 'largest' and 'smallest' possible actual sales?","9 pieces",["5 pieces","10 pieces","11 pieces"],"Whole numbers that round to 60 to the nearest ten range from 55 to 64. The difference between the largest (64) and smallest (55) is 64 - 55 = 9 pieces. | Marking Scheme: Award mark for choosing 9 pieces; many students wrongly include 65 and answer 10 pieces.","mc","Finding upper and lower bounds from a number rounded to the nearest ten",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"Treat 8 as 8.00 and align the decimal points: 8.00 + 7.65 = 15.65. | Marking Scheme: Misaligning 8 with the hundredths place (writing 7.73) scores 0.","fill","Adding a whole number and a decimal (aligning decimal points)",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20; remove the unnecessary trailing 0 to write 14.2. | Marking Scheme: HK primary exam marking requires dropping meaningless trailing zeros in decimals (unless a specific number of decimal places is requested).","fill","Adding 2-decimal-place numbers and dropping trailing zero",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22. | Marking Scheme: Common error: bringing down .78 directly and answering 8.78 (scores 0).","fill","Subtracting a 2-decimal-place number from a whole number with borrowing",null],[2,"In the number '15.56', what is the difference between the values represented by the two '5's? ______","4.5",[],"The '5' in the units place represents 5, and the '5' in the tenths place represents 0.5; their difference is 5 - 0.5 = 4.5. | Marking Scheme: Award mark for the correct answer.","fill","Difference between values of the same digit in different decimal places",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"Add first before subtracting to avoid negative numbers: (18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06. | Marking Scheme: Award mark for the correct answer.","fill","Rearranging decimal addition/subtraction terms to avoid negative numbers",null],[3,"If 20.54 - 15.7 + ▲ = 24.1, then ▲ = ______.","19.26",[],"First calculate the known part on the left: 20.54 - 15.7 = 4.84; thus 4.84 + ▲ = 24.1, so ▲ = 24.1 - 4.84 = 19.26. | Marking Scheme: Award mark for the correct answer.","fill","Reverse calculation to find an unknown in mixed decimal operations",null],[2,"Mr Chan cycled 2400 m from Town A to Town B, and then cycled 2 km 850 m to Town C. He cycled ______ km in total (give your answer as a decimal).","5.25",[],"2400 m = 2.4 km; 2 km 850 m = 2.85 km; 2.4 + 2.85 = 5.25 km. | Marking Scheme: Give the answer as a decimal in km (drop any trailing zero).","fill","Decimal unit conversion and addition (m and km)",null]],"MATH-P4-12-AREA1":[[1,"The area of a $20 Hong Kong banknote is about 98 ______.","square centimetres",["centimetres","metres","square metres"],"Area must be measured in 'square' units; a banknote measures about 14 cm × 7 cm ≈ 98 square centimetres. | Marking Scheme: Award mark for choosing square centimetres.","mc","Distinguishing units of length from units of area",null],[1,"A square wooden board has a side length of 8 m. What is its area in m²?","64 m²",["16 m²","32 m²","80 m²"],"Area of square = side × side = 8 × 8 = 64 m² (32 m is the perimeter, not the area). | Marking Scheme: Award mark for choosing 64 m².","mc","Confusing area and perimeter of a square (8×8 vs 8×4)",null],[1,"A rectangular cardboard has an area of 96 cm² and a width of 8 cm. Its length is ______ cm.","12",[],"Length = Area ÷ Width = 96 ÷ 8 = 12 cm. | Marking Scheme: Award mark for the correct answer.","fill","Finding length of a rectangle from area and width",null],[1,"A rectangular lawn is 36 m long, and its width is half of its length. What is the area of this lawn in m²?","648 m²",[],"Width = 36 ÷ 2 = 18 (m)\nArea of lawn: 36 × (36 ÷ 2) = 36 × 18 = 648 (m²)\nAnswer: The area of this lawn is 648 m². | Marking Scheme: Horizontal expression, units and concluding sentence required.","word","Width is half the length, then calculate area",null],[1,"Look at the shaded figure on the grid paper (each small square has a side length of 1 cm and an area of 1 cm²): there are 11 full squares and 4 half-square triangles. The area of the shaded part is ______ cm².","13",[],"4 half-squares form 2 full squares; total area = 11 + 2 = 13 cm². | Marking Scheme: Award mark for the correct answer.","fill","Counting squares on grid paper (2 half-squares = 1 full square)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"A teacher cuts a large piece of drawing paper equally into 4 parts, and each part is a square with a side length of 9 cm. What was the original area of the large drawing paper in cm²?","324 cm²",[],"Original area of drawing paper: 9 × 9 × 4 = 81 × 4 = 324 (cm²)\nAnswer: The original area of the large drawing paper was 324 cm². | Marking Scheme: Common error: calculating 9 × 4 = 36 (mistakenly finding perimeter).","word","Finding original area of paper cut into 4 equal squares",null],[2,"A rectangular floor mat is 4 m long and 200 cm wide. The area of this floor mat is ______ m².","8",[],"First unify the units to metres: 200 cm = 2 m; Area = 4 × 2 = 8 m². | Marking Scheme: Calculating 4 × 200 = 800 directly scores 0!","fill","Mixed length units in area calculation (convert cm to m first)",null],[2,"A wire 1 m long is bent to form a square exactly. The area of this square is ______ cm².","625",[],"1 m = 100 cm; side length of square = 100 ÷ 4 = 25 cm; Area = 25 × 25 = 625 cm². | Marking Scheme: Award mark for the correct answer; double trap (convert to 100 cm, divide by 4 for side length, then square).","fill","1 m wire bent into a square: unit conversion + perimeter to area",null],[2,"A rectangular lawn has a perimeter of 256 m and a width of 58 m. What is the area of this lawn in m²? (Show your horizontal expression, steps, answer and concluding sentence)","4060 m²",[],"Length of rectangle = 256 ÷ 2 - 58 = 128 - 58 = 70 (m)\nArea of lawn: 70 × 58 = 4060 (m²)\nAnswer: The area of this lawn is 4060 m². | Marking Scheme: Finding length (2 marks), finding area (2 marks), units and concluding sentence (2 marks).","word","Finding area from perimeter (classic HK exam staple)",null],[2,"From a rectangular craft paper measuring 18 cm long and 11 cm wide, the 'largest' possible square is cut out. The area of the remaining part is ______ cm².","77",[],"The side length of the largest square equals the width of the rectangle (11 cm). The remaining part is 11 cm long and 18 - 11 = 7 cm wide, so its area = 11 × 7 = 77 cm² (or 18×11 - 11×11 = 77). | Marking Scheme: Award mark for the correct answer.","fill","Cutting the largest square from a rectangle and finding remaining area",null],[1,"(a) 9 L 34 mL = ______ mL; (b) 50 cm 1 mm = ______ mm.","(a) 9034; (b) 501",[],"(a) 9000 + 34 = 9034 mL; (b) 50 × 10 + 1 = 501 mm. | Marking Scheme: 1 mark for each blank.","fill","Revision of capacity and length unit conversions",null],[1,"Flight HX101 departs Hong Kong at `10:20`, and Flight HX102 departs at `16:55`. The difference between the departure times of the two flights is ______ hours ______ minutes.","6, 35",[],"16:55 minus 10:20 = 6 hours 35 minutes. | Marking Scheme: Both blanks must be correct for marks.","fill","Calculating time interval between flight departures",null],[2,"The school's Christmas and New Year holiday starts on 23 December and ends on 3 January of the following year (both days inclusive). How many days does the entire holiday last? ______","12",[],"December has 31 days: days in December = 31 - 23 + 1 = 9 days; days in January = 3 days; total = 9 + 3 = 12 days. | Marking Scheme: Forgetting to add 1 (calculating 31 - 23 = 8) or forgetting December has 31 days scores 0.","fill","Cross-year inclusive date counting (December has 31 days)",null]],"MATH-P4-11-PERIM":[[1,"Find the perimeter of the following shapes:\n(a) A square with a side length of 7 cm has a perimeter of ______ cm;\n(b) A rectangle with a length of 23 m and a width of 11 m has a perimeter of ______ m.","(a) 28; (b) 68",[],"(a) 7 × 4 = 28 cm; (b) (23 + 11) × 2 = 34 × 2 = 68 m. | Marking Scheme: 1 mark for each blank; common error in (b) is forgetting to multiply by 2 and writing 34 m.","fill","Perimeter of square and rectangle",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"A rectangular flowerbed has a perimeter of 72 m and a length of 22 m. What is its width in m?","14 m",["28 m","36 m","50 m"],"Length + Width = 72 ÷ 2 = 36 m; Width = 36 - 22 = 14 m. | Marking Scheme: Award mark for choosing 14 m; distractor 50 m = 72 - 22 (forgetting to divide by 2).","mc","Finding width of a rectangle from perimeter and length",null],[2,"Find the perimeter of the staircase shape on the right (all corners are right angles). The perimeter of this shape is ______ cm.","84",[],"Using the translation method, shift the upper-right horizontal steps upward and vertical steps rightward to form a complete 24 cm by 18 cm rectangle! Perimeter = (24 + 18) × 2 = 84 cm. | Marking Scheme: Award mark for the correct answer; students often give up because individual step lengths are not all given.","fill","Translation method for staircase perimeter",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"A rectangular notch 6 cm wide and 5 cm deep is cut from the middle of the top edge of a 20 cm long by 14 cm wide rectangular paper (forming a U-shape). The perimeter of the remaining shape is ______ cm.","78",[],"Shifting the bottom edge of the notch (6 cm) upward restores the original top edge, but the two vertical inner edges of 5 cm each cannot be cancelled and must be added! Perimeter = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm. | Marking Scheme: Blindly applying the staircase shortcut and answering 68 cm (forgetting the two 5 cm inner edges) scores 0!","fill","Concave U-shape perimeter (must include the two inner vertical edges)",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"3 identical squares, each with a side length of 6 cm, are placed side by side in a row to form a large rectangle. The perimeter of this large rectangle is ______ cm.","48",[],"Length of the large rectangle = 6 × 3 = 18 cm, width = 6 cm; Perimeter = (18 + 6) × 2 = 48 cm (cannot do 24 × 3 = 72 cm because 4 touching sides are hidden inside). | Marking Scheme: Adding the perimeters of 3 squares (72 cm) scores 0.","fill","Perimeter change when joining squares side by side (hidden inner edges)",null]],"MATH-P4-13-AREA2":[[1,"The figure on the right is formed by placing a 7 cm by 5 cm rectangle and a square of side 4 cm side by side (without overlapping). The total area of the figure is ______ cm².","51",[],"Area of rectangle = 7 × 5 = 35 cm²; Area of square = 4 × 4 = 16 cm²; Total area = 35 + 16 = 51 cm². | Marking Scheme: Award mark for the correct answer.","fill","Dissection method for L-shaped composite area",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"Two identical rectangular cards (each 8 cm long and 2 cm wide) partially overlap at right angles to form a cross shape. What is the total area covered by the whole figure in cm²?","28 cm²",["16 cm²","24 cm²","32 cm²"],"Sum of areas of two cards = 8 × 2 × 2 = 32 cm²; the overlapping region in the middle is a square of side 2 cm (area = 2 × 2 = 4 cm²); net area covered = 32 - 4 = 28 cm². | Marking Scheme: Award mark for choosing 28 cm²; distractor 32 cm² tests forgetting to subtract the overlapping area!","mc","Overlapping shapes area (must subtract the overlapping square)",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"A rectangular photo frame measures 14 cm long and 10 cm wide, with an inner rectangular opening measuring 8 cm long and 6 cm wide for the photo. The area of the wooden border (shaded part) is ______ cm².","92",[],"Area of large rectangle = 14 × 10 = 140 cm²; Area of inner blank opening = 8 × 6 = 48 cm²; Shaded area = 140 - 48 = 92 cm². | Marking Scheme: Award mark for the correct answer.","fill","Subtraction method (outer minus inner) for hollow photo frame area",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"According to the inclusive classification of quadrilaterals, which of the following quadrilaterals is a 'type of rectangle'?","Square",["Rhombus","Trapezium","General parallelogram"],"A square has four right angles and opposite sides equal and parallel, fully meeting the definition of a rectangle. Therefore, a square is a type of rectangle (as well as a rhombus and a parallelogram). | Marking Scheme: Award mark for choosing Square.","mc","HK inclusive hierarchy of quadrilaterals: a square is a type of rectangle",null],[1,"Which of the following are 'common' properties of a general parallelogram and a rhombus?\nI. Two pairs of opposite sides are equal in length  II. Two pairs of opposite sides are parallel  III. All four sides are equal in length","I and II only",["I and III only","II and III only","I, II and III"],"Both have two pairs of opposite sides that are parallel and equal in length (I and II); however, only a rhombus necessarily has all four sides equal (III does not apply to a general parallelogram). | Marking Scheme: Award mark for choosing 'I and II only'.","mc","Common properties of parallelogram and rhombus (I/II/III MC)",null],[1,"Tsz Lok has 3 bamboo sticks measuring 5 cm, 5 cm and 8 cm. To form a parallelogram, he needs one more bamboo stick of length ______ cm.","8",[],"Opposite sides of a parallelogram are equal in length. He already has two 5 cm sticks and one 8 cm stick, so he needs one more 8 cm stick. | Marking Scheme: Award mark for the correct answer.","fill","Finding the missing side stick to form a parallelogram",null],[1,"On a 5×5 grid paper, joining the four vertices (2, 4), (4, 2), (2, 0) and (0, 2) in order forms a square. If the left and right vertices are moved inward to (3, 2) and (1, 2) instead, the resulting shape has four equal sides and no right angles. It is a ______.","rhombus",[],"The diagonals bisect each other at right angles but are unequal in length (4 units vertically, 2 units horizontally). All four slanted sides are equal with no right angles, so it must be a rhombus. | Marking Scheme: Award mark for the correct answer.","fill","Drawing a rhombus on pinboard/grid paper (4 equal sides, no right angles)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"Ho Hin has two wooden sticks measuring 5 cm and 8 cm. Which of the following sticks must he add so that he can form a triangle?","8 cm",["3 cm","13 cm","15 cm"],"The third side must be greater than the difference of the two sides (8 - 5 = 3 cm) and less than their sum (8 + 5 = 13 cm), i.e. between 4 cm and 12 cm, so 8 cm is correct. | Marking Scheme: Award mark for choosing 8 cm; 3 cm (3+5=8) and 13 cm (5+8=13) lie on the boundary and cannot form a triangle.","mc","Triangle inequality: valid length range of the third side",null]],"MATH-P4-16-DISSECT":[[2,"By joining two identical 'isosceles right-angled triangles' along equal edges, which of the following shapes 'CANNOT' be formed?","Trapezium",["Square","Parallelogram","Larger isosceles right-angled triangle"],"Joining along the hypotenuses gives a square; joining along the right-angled sides gives a larger isosceles right-angled triangle or a parallelogram; no arrangement can form a trapezium with only one pair of parallel sides. | Marking Scheme: Award mark for choosing Trapezium.","mc","Joining two identical isosceles right-angled triangles (cannot form trapezium)",null],[1,"When two identical rhombuses (which are not squares) are joined along one side, they will definitely form a ______.","Parallelogram",["Square","Rectangle","Trapezium"],"A rhombus has parallel opposite sides and four equal sides; placing two identical rhombuses side by side keeps the top/bottom edges parallel and the left/right edges parallel, forming a parallelogram. | Marking Scheme: Award mark for choosing Parallelogram.","mc","Joining two identical rhombuses",null],[1,"(a) 4 identical equilateral triangles can be assembled to form a ______; (b) 2 triangles and 3 rectangles can be assembled to form a ______.","(a) triangular pyramid; (b) triangular prism",[],"(a) 1 triangular base + 3 triangular lateral faces = triangular pyramid; (b) 2 triangular bases + 3 rectangular lateral faces = triangular prism. | Marking Scheme: 1 mark for each blank.","fill","Identifying 3-D shapes from their 2-D face components",null],[3,"The figure on the right is formed by 4 identical small equilateral triangles making one large equilateral triangle (1 on top, 3 on the bottom row: upright-left, inverted-middle, upright-right). How many 'rhombuses' can be counted in this figure altogether?","3",[],"The inverted equilateral triangle in the middle can pair up with the 'top triangle', the 'bottom-left triangle' and the 'bottom-right triangle' separately, forming 3 rhombuses in different orientations! | Marking Scheme: Missing the slanted rhombuses and answering 1 or 2 scores 0.","fill","Counting all rhombuses in a composite triangle figure without omissions",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"Which of the following 2-D shapes is 'NOT' an axially symmetric shape (i.e. has 0 axes of symmetry)?","General parallelogram (neither a rectangle nor a rhombus)",["Rectangle","Rhombus","Isosceles trapezium"],"A rectangle has 2 axes of symmetry, a rhombus has 2, and an isosceles trapezium has 1. A general parallelogram cannot be folded along any straight line so that the two halves overlap completely, so it has 0 axes of symmetry! | Marking Scheme: Award mark for choosing General parallelogram; the #1 must-test symmetry trap in HK primary exams!","mc","General parallelogram has 0 axes of symmetry",null],[1,"Write the number of axes of symmetry for each 2-D shape: (a) A square has ______; (b) An equilateral triangle has ______; (c) A rectangle (not a square) has ______.","(a) 4; (b) 3; (c) 2",[],"A square has 4 (2 midlines and 2 diagonals); an equilateral triangle has 3; a rectangle has only 2 (folding along a diagonal does not overlap!). | Marking Scheme: 1 mark for each blank; (c) is often mistakenly answered as 4.","fill","Number of axes of symmetry of common polygons",null],[1,"Which of the following English letters are axially symmetric shapes? (All must be correct for marks) `A  F  H  M  N  S  T`","A, H, M, T",[],"A, M and T each have 1 vertical axis of symmetry; H has 2 axes of symmetry; F, N and S have no axes of symmetry (note: N and S have rotational symmetry only, not axial symmetry). | Marking Scheme: All must be correct for marks; students often confuse rotational symmetry (N, S) with axial symmetry.","fill","Identifying axially symmetric English letters; all-or-nothing",null]],"MATH-P4-14-COMPASS8":[[1,"If Sze Ki is currently facing 'south-east (SE)', which direction is behind her?","North-west (NW)",["South-west (SW)","North-east (NE)","West (W)"],"East is opposite to West and South is opposite to North, so the opposite direction of south-east (SE) is north-west (NW). | Marking Scheme: Award mark for choosing North-west (NW).","mc","Opposite directions among the 8 compass points",null],[1,"Tsz Lok is facing north-east (NE). (a) After turning right through one right angle, he will face ______; (b) If instead he turns left through two right angles, he will face ______.","(a) South-east (SE); (b) South-west (SW)",[],"Clockwise 8 compass points: N → NE → E → SE → S → SW → W → NW. Each right angle (90°) moves 2 steps: turning right 90° from NE reaches SE; turning 180° reaches the opposite direction SW. | Marking Scheme: 1 mark for each blank.","fill","Turning through right angles (90°/180° clockwise/anticlockwise) on 8-point compass",null],[1,"Refer to the Animal Park map (North is at the top; 3×3 grid: top row 'School, Shark Hall, Theatre' | middle row 'Panda Hall, Bus Terminus, Toilet' | bottom row 'Tuck Shop, Penguin Hall, Post Office'):\n(a) The Post Office is to the ______ of the Bus Terminus;\n(b) The School is to the ______ of the Bus Terminus;\n(c) The ______ is to the south-west (SW) of the Bus Terminus.","(a) South-east (SE); (b) North-west (NW); (c) Tuck Shop",[],"Taking Bus Terminus as the reference centre: Post Office (bottom-right) is to the SE; School (top-left) is to the NW; Tuck Shop (bottom-left) is to the SW. | Marking Scheme: 1 mark for each blank.","fill","Relative positioning on an 8-direction compass grid map",{"kind":"grid_map_8dir","northArrow":"up","grid":[["School","Shark Hall","Theatre"],["Panda Hall","Bus Terminus","Toilet"],["Tuck Shop","Penguin Hall","Post Office"]]}],[2,"In the 3×3 playground grid map (North is at the top: top row 'Tuck Shop, Flower Bed, Greenhouse' | middle row 'Point A, Point B, Point C' | bottom row 'Entrance, Point D, Hall'), Summer is standing 'south-east (SE) of the Tuck Shop' and also 'south-west (SW) of the Greenhouse'. Which point is Summer standing at? ______","Point B",[],"The SE diagonal from Tuck Shop (top-left) passes through 'Point B, Hall'; the SW diagonal from Greenhouse (top-right) passes through 'Point B, Entrance'; their intersection is 'Point B'. | Marking Scheme: Award mark for the correct answer.","fill","Finding an intersection point from two compass direction clues",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Tuck Shop","Flower Bed","Greenhouse"],["Point A","Point B","Point C"],["Entrance","Point D","Hall"]]}],[2,"Look at the shopping mall floor plan (Note: the North arrow N points '45° to the top-left'! 3×3 grid: top row 'Jewellery, Restaurant, Boutique' | middle row 'Info Desk, Atrium, Clothing' | bottom row 'Bookshop, Toilet, Cafe'):\n(a) Jewellery is to the ______ of the Atrium;\n(b) Restaurant is to the ______ of the Atrium;\n(c) Clothing is to the ______ of the Atrium.","(a) North (N); (b) North-east (NE); (c) South-east (SE)",[],"Since N points top-left: top-left = N, top = NE, top-right = E, right = SE, bottom-right = S, bottom = SW, bottom-left = W, left = NW. Therefore, Jewellery (top-left) is N, Restaurant (top) is NE, and Clothing (right) is SE. | Marking Scheme: 1 mark for each blank; classic HK P4 slanted North arrow trap!","fill","Re-orienting 8 compass directions with a slanted North arrow (45° top-left)",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["Jewellery","Restaurant","Boutique"],["Info Desk","Atrium","Clothing"],["Bookshop","Toilet","Cafe"]]}],[2,"In a 3×3 neighbourhood map (North is at the top: top row 'Post Office, Park, School' | middle row 'Bookshop, Plaza, Market' | bottom row 'Clinic, Station, Bank'):\n(a) The Bookshop is to the south-west (SW) of the ______;\n(b) The Clinic is to the south (S) of the ______.","(a) Park; (b) Bookshop (or Post Office)",[],"(a) 'Bookshop is SW of X' means X is NE of the Bookshop — NE of Bookshop (middle-left) is Park (top-middle)!\n(b) Clinic (bottom-left) is south of Bookshop (middle-left) and Post Office (top-left). | Marking Scheme: 1 mark for each blank; common error in (a) is looking SW from the Bookshop (reversed direction)!","fill","Reversed compass phrasing: 'A is SW of ___'",null],[1,"Bus 45A departs from Bus Terminus (0, 2), first travels north-east (NE) to Park (1, 1), then east (E) to Mall (2, 1), and finally north (N) to Swimming Pool (2, 0). On its 'return trip' along the same route from Swimming Pool back to Bus Terminus, it travels first ______, then ______, and finally ______.","South (S), West (W), South-west (SW)",[],"Each leg of the return trip is the exact opposite direction: N → S, E → W, NE → SW. | Marking Scheme: All three directions must be correct for marks.","fill","Multi-leg bus route return directions",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"Bus Terminus","pos":[0,2]},{"name":"Park","pos":[1,1]},{"name":"Mall","pos":[2,1]},{"name":"Swimming Pool","pos":[2,0]}]}],[3,"There is no North arrow on a map, but Point A is directly above Point B, and we are told that 'Point A is to the south-east (SE) of Point B'. If Point C is directly to the right of Point B, then Point C is to the ______ of Point B.","South-west (SW)",[],"If directly upward is SE, then turning 90° clockwise (directly to the right) corresponds to 90° clockwise from SE: SE → S → SW! Thus Point C is to the south-west (SW) of Point B. | Marking Scheme: Award mark for the correct answer; high-order spatial rotation reasoning.","fill","Deducing direction of a third point without a North arrow",null]],"MATH-P4-18-BAR2":[[1,"Look at the horizontal bar chart 'Snacks Sold at the Tuck Shop Today' (each division represents 10 servings): Sandwich 30, Sausage 20, Wings 60, Siu Mai 70, Fishball 100.\n(a) The number of Wings sold is ______ times that of Sandwiches;\n(b) Siu Mai accounts for ______ of all snacks sold (express in simplest form).","(a) 2; (b) 1/4",[],"(a) 60 ÷ 30 = 2 times; (b) Total = 30 + 20 + 60 + 70 + 100 = 280 servings; Siu Mai = 70/280 = 1/4. | Marking Scheme: Failing to simplify (b) (writing 70/280) deducts marks.","fill","Reading a horizontal bar chart + simplifying fraction",{"kind":"bar_chart","orientation":"horizontal","title":"Snacks Sold at the Tuck Shop Today","unitPerGrid":10,"items":[{"label":"Sandwich","value":30},{"label":"Sausage","value":20},{"label":"Wings","value":60},{"label":"Siu Mai","value":70},{"label":"Fishball","value":100}]}],[1,"Refer to the bar chart 'Students' Favourite Subjects' (1 division represents 50 students): Chinese 100, English 50, Maths 150, G.S. 150, Computer 250.\n(a) How many students voted in total? ______;\n(b) The number of students who like Computer is ______ times that of English.","(a) 700; (b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 students; (b) 250 ÷ 50 = 5 times. | Marking Scheme: 1 mark for each blank.","fill","Large-scale bar chart (1 division = 50)",{"kind":"bar_chart","orientation":"vertical","title":"Students' Favourite Subjects","unitPerGrid":50,"items":[{"label":"Chinese","value":100},{"label":"English","value":50},{"label":"Maths","value":150},{"label":"G.S.","value":150},{"label":"Computer","value":250}]}],[2,"A school records the number of students enrolled in extra-curricular activities: Latin Dance 118, Symphonic Band 104, Table Tennis 135, Football 109. If all figures are 'rounded to the nearest ten' before drawing a bar chart where 1 division represents 10 students:\n(a) Table Tennis should be drawn with ______ divisions; (b) Symphonic Band should be drawn with ______ divisions.","(a) 14; (b) 10",[],"135 rounds to 140 (140 ÷ 10 = 14 divisions); 104 rounds to 100 (100 ÷ 10 = 10 divisions). | Marking Scheme: 1 mark for each blank; 135 has units digit 5 and must round up to 140!","fill","Rounding data to the nearest ten before plotting a bar chart",null],[2,"A clothing shop rounds the sales of different tops 'to the nearest ten' to make a bar chart, which shows about 60 ladies' tops sold. Which of the following could be the 'actual' sales of ladies' tops?","64 pieces",["54 pieces","65 pieces","49 pieces"],"Numbers that round to 60 to the nearest ten range from 55 to 64: 54 → 50, 65 → 70, 49 → 50; only 64 pieces rounds to 60. | Marking Scheme: Award mark for choosing 64 pieces.","mc","Deducing possible actual values from a rounded bar chart reading (60)",null],[1,"Drinks sold by a vending machine in the past hour: Apple Juice 5 cartons, Orange Juice 6 cartons, Chrysanthemum Tea (Chry. Tea) 3 cartons, Grape Juice 4 cartons, Green Tea 2 cartons.\n(a) How many cartons of 'juice' were sold in the past hour? ______;\n(b) Juice accounted for ______ of all drinks sold (express in simplest form).","(a) 15; (b) 3/4",[],"(a) Juices include Apple Juice, Orange Juice and Grape Juice: 5 + 6 + 4 = 15 cartons (exclude teas); (b) Total drinks = 20 cartons, so 15/20 = 3/4. | Marking Scheme: Including Chrysanthemum Tea or Green Tea as juice is wrong; failing to simplify (b) deducts marks.","fill","Filtering categories before summing (count juices only, exclude teas)",{"kind":"bar_chart","orientation":"vertical","title":"Drinks Sold by Vending Machine (Past Hour)","unitPerGrid":1,"items":[{"label":"Apple Juice","value":5},{"label":"Orange Juice","value":6},{"label":"Chry. Tea","value":3},{"label":"Grape Juice","value":4},{"label":"Green Tea","value":2}]}],[1,"Look at the bar chart 'Monthly Savings of Four Students' (1 division represents $20): Alex $120, Chloe $160, Ryan $90 (4.5 divisions), Sonia $140.\n(a) Alex and Chloe saved $______ altogether;\n(b) Ryan saved $______ less than Sonia.","(a) 280; (b) 50",[],"(a) 120 + 160 = $280; (b) 140 - 90 = $50. | Marking Scheme: 1 mark for each blank.","fill","Bar chart with 1 division = $20 and half-division reading ($90)",{"kind":"bar_chart","orientation":"vertical","title":"Monthly Savings of Four Students","unitPerGrid":20,"items":[{"label":"Alex","value":120},{"label":"Chloe","value":160},{"label":"Ryan","value":90},{"label":"Sonia","value":140}]}],[3,"Continuing from the clothing shop bar chart data: actual sales were 68 men's tops and 54 ladies' tops. Each cardboard box can hold at most 8 garments. To pack all the men's tops for delivery, at least ______ cardboard boxes are needed.","9",[],"Pack only men's tops (54 ladies' tops is extra information): 68 ÷ 8 = 8 (boxes) … 4 (garments). The remaining 4 garments require 1 more box, so at least 8 + 1 = 9 boxes are needed. | Marking Scheme: Adding ladies' tops or forgetting to round up (answering 8) scores 0.","fill","Bar chart data with extra information + rounding-up remainder logic",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "en") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
