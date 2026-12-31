(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['en']=r.LM_MATH_BANKS_BY_LANG['en']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Bottom ' + base + ' ' + u + '</text>' +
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
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Bottom ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Bottom ' + base + ' ' + u + '</text>' +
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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Upper sole ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Bottom bottom ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Long ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">Wide ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">High ' + Hh + ' ' + u + '</text>' +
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
        [0, 'North'], [45, 'North-East'], [90, 'East'], [135, 'South-East'],
        [180, 'South'], [225, 'South-West'], [270, 'West'], [315, 'North-West']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Number of people') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', '3,405,200', '3,452,000', '34,052,200', '3,400,520'],
        ['6 080 500', 'Six million eight thousand five hundred thousand', 'Six million eight hundred thousand five hundred thousand', 'Sixty million eight hundred thousand five hundred thousand', '6,085,085,000'],
        ['8 500 040', 'Eight million five hundred forty', 'Eight million fifty-five thousand forty thousand', 'Eight million five hundred four hundred', 'Eighty-five million and forty thousand']
      ]);
      return H.mkQ(1, 'Put multi-digit numbers "' + pack[0] + '" Write Chinese numerals (capitalized reading):',
        pack[1], [pack[2], pack[3], pack[4]], 'Reading is done according to the four-digit one-level segment in Hong Kong (tens of thousands and units). The consecutive zero in each level is read as a single zero, and the zero at the end of the level is not read.', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['Twenty million five hundred thousand three hundred thousand', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['Forty-three million and seventy', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['Seventy-four thousand and eighty-four thousand', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, 'Put "' + pack[0] + '" Written as Arab numerals:',
        pack[1], [pack[2], pack[3], pack[4]], 'First, write the ten thousand level, then fill in the four digits for each level (fill in the zeros if insufficient), and you\'re done ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, 'In "' + num + '" in this multi-digit number, the digit "' + d + '" What number is it in?"',
        'Millions', ['One hundred thousand people', 'Tens of millions', 'Ten thousand people'],
        'The 7th digit from the right is the million digit, so ' + d + ' Representative ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, 'In "' + num + ' In ", the digit "' + d + ' How much does it represent?',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' Located in the millions, representing ' + d + ' 000 000(' + d + ' million).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, 'Take ' + num.toLocaleString('en-US') + ' Rounding to get an approximate value to the tens of thousands place:',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        'To get the tens of thousands digit, look at the thousand-digit "' + th + ' (≥ 5 carries over), after adding 1 to the tens of thousands place, add 0 to the remainder, and you get ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, 'Take ' + num.toLocaleString('en-US') + ' Rounding to the nearest hundred thousand place:',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        'Look at the tens of thousands of digits "' + tm + ' (< 5 is rounded down), the 100,000 digit remains unchanged, the last five digits are added to zero, and the result is ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'Hong Kong\'s total passenger volume in a given year was ' + num.toLocaleString('en-US') + ' Person-trips, approximate to [million places], approximately how many visits?',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        'Look at the hundred-thousand-figure figure ' + hm + ' ≥ 5, rounding up the million digit by 1 ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, 'Take ' + (w * 10000).toLocaleString('en-US') + ' Rewrite it as a number using \'ten thousand\' as the unit:',
        w + ' Ten thousand', [(w * 10) + ' Ten thousand', H.fmt(w / 10, 1) + ' Ten thousand', (w * 100) + ' Ten thousand'],
        'Removing the last 4 zeros converts it to the unit of \'ten thousand\': ' + w + ' Ten thousand.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, 'How many tens of thousands is one hundred million? "' + yi + ' When the character \'億\' is written as the Arab numerals, ' + yi + ' How many zeros are there after?',
        '10,000 ten thousand with 8 zeros at the end', ['10 million with 7 zeros after it', '1 million with 6 zeros at the end', '100,000 ten-thousands, followed by 9 zeros'],
        '100 million = 100,000,000 = 10,000 tens of thousands, followed by 8 zeros.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, 'Arrange the following four multi-digit numbers in ascending order (points are awarded only when all are correct): 989,999, 1,002,000, 1,020,000, 998,999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'Compare the digits (six digits < seven digits), then compare the same digits from the highest digit to the digit.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, 'The library divides a wall of books into sections ' + boxes + ' There are about [number] of similar sizes, with one of the boxes roughly containing ' + perBox + ' This book—estimate how many books are on the entire wall?',
        'About ' + est + ' Original', ['About ' + (perBox + boxes) + ' Original', 'About ' + (est * 10) + ' Original', 'About ' + Math.round(est / 2) + ' Original'],
        'Partition sampling estimation method: ' + perBox + ' × ' + boxes + ' = ' + est + ' Original.', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, 'Use the number cards "0, 2, 5, 7, 8, 9" to draw the maximum six-digit number (each card is used only once):',
        '987 520', ['987 502', '987 250', '897 520'],
        'Arrange the numbers from largest to smallest in the highest order from left to right: 987 520.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, 'Use the number cards "0, 0, 3, 5, 7, 9" to draw the smallest six-digit number (each card is used only once):',
        '300 579', ['003 579', '305 079', '357 900'],
        'The highest digit cannot be set to 0! The smallest nonzero digit 3 must be placed first, then all zeros immediately followed by the next digit to get 300 579.',
        { mode: 'mc', trap: 'The minimum number of digits cannot be zero' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, 'Take ' + num.toLocaleString('en-US') + ' Round to the nearest ten thousand place:',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        'Chain Carry Trap! The thousand place is 6 (rounded up), so the tens of thousands place 9→10 is rounded up to the 100,000 place 9→10, rounding up all the way to the million place ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: 'Rounding to 9 is a chain carry' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'A certain integer rounded to the [tens of thousands place] is the ' + (k * 10000).toLocaleString('en-US') + ', what could the original [maximum] of this number be?',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        'One must "let go" what comes after ' + k + ' The maximum for the thousands and thousands can be 4, and all other digits are filled with 9, so the maximum is ' + maxOrig.toLocaleString('en-US') + ' (The smallest is ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: 'The approximation inversely induces the maximum/minimum possible primitive' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, 'Which of the following multi-digit numbers does not need to be read even if a single "zero" is read?',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        'Reading each segment one by one: 54 million 3000 (54 million 3,000, all zeros are at the end of the tens of thousands and the end of the individual levels, not a single zero is read!) )。',
        { mode: 'mc', trap: 'Ten thousand grades/number of grades ending with 0 do not read the rule' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, 'What does the "12" in the number "12,340,000" represent?',
        'Twelve million (12 million)', ['120,000', '120 million', 'One thousand two hundred'],
        'In English, commas are divided into 3 segments, and 12,340,000 has 8 digits. In Chinese, a four-digit segment is "12.34 million," so 12 represents 12 million (do not mistakenly read the comma as 120,000!). )。',
        { mode: 'mc', trap: 'English 3-digit comma vs. Chinese 4-digit segmentation trap' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, 'In the number "4,840,000," how many times is the value represented by the left "4" compared to the right "4"?',
        '100 times', ['10 times', '1000 times', '2 times'],
        'The 4 on the left is in the million digit (4,000,000), and the 4 on the right is in the tens of thousands (40,000), a difference of 2 digits means 100 times!',
        { mode: 'fill', trap: 'and the multiples of the number across digits' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'An integer rounded to the tens of thousands place is approximately ' + base.toLocaleString('en-US') + ', how much differs between its maximum and minimum possible values?',
        '9 999', ['10 000', '5 000', '9 000'],
        'The maximum is ' + (base + 4999).toLocaleString('en-US') + ', with a minimum of ' + (base - 5000).toLocaleString('en-US') + ', the difference is 4999 + 5000 = 9999!',
        { mode: 'word', trap: 'Approximate difference between the largest and minimum primitive = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, 'Use "0, 2, 4, 6, 7, 9" to draw one of the six odd digits closest to 700,000 (used once per card):',
        '702 469', ['697 420', '702 496', '697 240'],
        'Two odd numbers closer to 700,000: 702,469 (difference 2,469) vs. 697,420 (even numbers do not match!) The largest odd number starting with 6 is 694 207, difference 5,793); Therefore, the closest and most odd number is 702,469!',
        { mode: 'mc', trap: 'Considering both the nearest value and odd-even conditions' });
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
      return H.mkQ(1, 'Calculate: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ? (Approximately to the minimum)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        'The common denominator is ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Calculate: ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ? (Approximately to the minimum)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        'Use L.C.M. = ' + den + ' Common Divide: ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Calculate: ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ? (Approximately to the minimum)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        'Subtract the common denominator and reduce it to the simplest possible value, yielding the result ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' And 5/6';
      return H.mkQ(1, 'Calculate: ' + w1 + ' Another 1/2+ ' + w2 + ' And 1/3 = ?',
        ans, [(w1 + w2) + ' And 2/5', (w1 + w2 + 1) + ' Another 1/6', (w1 + w2) + ' Another 1/6'],
        'Adding an integer to an integer gives you ' + (w1 + w2) + ', the total score is 3/6 + 2/6 = 5/6, total ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' Another 5/12';
      return H.mkQ(1, 'Calculate: ' + w1 + ' Another 3/4+ ' + w2 + ' And 2/3 = ? (Approximate to the simplest)',
        ans, [(w1 + w2) + ' Another 5/12', (w1 + w2) + ' Another 5/7', (w1 + w2 + 1) + ' And 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 and 5/12, together with the integer (' + w1 + '+' + w2 + ') rounded up ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' And 7/12';
      return H.mkQ(1, 'Calculate: ' + w1 + ' And 5/6 − ' + w2 + ' And 1/4 = ?',
        ans, [(w1 - w2) + ' And 4/2', (w1 - w2) + ' Another 1/3', (w1 - w2 - 1) + ' And 7/12'],
        'Common denominator 12: 10/12 − 3/12 = 7/12, an integer ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', okay ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1 and 1/12', '3/9', '11/12', '1 and 1/6']
      ]);
      return H.mkQ(1, 'Calculate: ' + pack[0] + ' = ? (Approximately to the minimum)', pack[1], [pack[2], pack[3], pack[4]],
        'First, find the three denominators, L.C.M., and add them all together to the simplest possible value ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' Also ' + H.frac(d - n, d);
      return H.mkQ(1, 'Calculate: ' + w + ' − ' + H.frac(n, d) + ' = ? (Approximately to the minimum)',
        ans, [w + ' Also ' + H.frac(d - n, d), (w - 1) + ' Also ' + H.frac(n, d), (w - 1) + ''],
        'Take ' + w + ' Written with borrowed 1 ' + (w - 1) + ' Also ' + d + '/' + d + ', and then reduce it ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, 'Calculating "1/' + pair[0] + ' + 1/' + pair[1] + ' Which [least common denominator] is most convenient to use for the common denominator?',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' And ' + pair[1] + ' The least common multiple (L.C.M.) of is ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' And 11/12 metres';
      return H.mkQ(1, nm + ' There is a red ribbon ' + w1 + ' Another 1/4 metre and blue ribbon ' + w2 + ' And 2/3 metre, how long are the two ribbons in total metres?',
        ans, [(w1 + w2) + ' And 3/7 metre', (w1 + w2 + 1) + ' And 1/12 metre', (w1 + w2) + ' And 5/12 metre'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12; total ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' Another 7/20 litre';
      return H.mkQ(1, 'The refrigerator originally had fresh milk ' + w + ' Another 3/4 litre, ' + H.pick(H.NAMES) + ' After drinking 2/5 litre of fresh milk for breakfast, how many litres of fresh milk are left?',
        ans, [w + ' Another 1/1 litre', (w - 1) + ' Another 7/20 litre', w + ' And 11/20 litres'],
        'Common denominator 20: 15/20 − 8/20 = 7/20, the remainder ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, 'How much larger is "5/6" compared to "3/4"? (The answer is about the simplest)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' And 7/12';
      var wrong = (w1 - w2) + ' Another 5/12';
      return H.mkQ(2, 'Calculate: ' + w1 + ' And 1/4 − ' + w2 + ' And 2/3 = ? (Approximate to the simplest)',
        ans, [wrong, (w1 - w2) + ' And 7/12', (w1 - w2 - 1) + ' Another 5/12'],
        'Borrowing Subtraction Trap! 3/12 is not enough to subtract 8/12; you must borrow 1 from the integer to convert it to 15/12 and subtract (15/12 − 8/12 = 7/12). Do not reverse the calculation by using large subtraction to reduce small ' + wrong + '!',
        { mode: 'mc', trap: 'Borrow 1 with fractional decimation with different denominators' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, 'Calculate: 4 − (1 and 1/2 + 3/4) = ? (Approximately to the simplest)',
        '1 and 3/4', ['3 and 1/4', '2 and 1/4', '1 and 1/4'],
        'First, calculate inside the parentheses: 1 and 2/4 + 3/4 = 2 and 1/4; then calculate 4 − 2 and 1/4 = 1 and 3/4 (don\'t miss the parentheses and miscalculate as 4 − 1 and 1/2 + 3/4 = 3 and 1/4!) )。',
        { mode: 'fill', trap: 'Parentheses are added first and minus after the sign' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ' The backpack weighs 2 3/5 kilograms, which is ' + p[1] + ' The backpack is 【light】3/4 kilogram. ' + p[1] + ' How many kilograms does the backpack weigh?',
        '3 and 7/20 kilograms', ['1 and 17/20 kilograms', '2 and 17/20 kilograms', '3 and 3/20 kilograms'],
        'Reverse comparison trap! ' + p[0] + ' lighter, so ' + p[1] + ' Heavier weight, you must add: 2 and 12/20 + 15/20 = 3 and 7/20 kilograms (do not subtract just because you think "light"!) )。',
        { mode: 'word', trap: 'Reverse comparison: A is lighter than B, X, find B' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + ' When calculating "2/5 + 1/3," simply add numerators and denominators to denominators to get "3/8." Should the correct answer be greater or smaller than "3/8"? How much bigger/less?',
        'Big, big 43/120', ['Same size', 'Small, small 1/15', 'Big, big 11/15'],
        'Correct: 2/5 + 1/3 = 6/15 + 5/15 = 11/15; 11/15 − 3/8 = 88/120 − 45/120 = 43/120! Denominators cannot be added directly.',
        { mode: 'mc', trap: 'Break down the numerator denominator separate addition fallacy' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' I spent 1 and a quarter hours reviewing Chinese and 40 minutes reviewing math. How many [hours] have you reviewed in total? (Expressed in the simplest fraction)',
        '1 and 11/12 hours', ['1 and 41/60 hours', '2 and 1/12 hours', '1 3/4 hours'],
        'First, convert 40 minutes into hours: 40/60 = 2/3 hours; 1 and 1/4 + 2/3 = 1 and 3/12 + 8/12 = 1 and 11/12 hours.',
        { mode: 'word', trap: 'Minutes, hours, and minutes are used interchangeably' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, 'Calculate: 5/12 + 1/4 = ? (Scores must be rounded to the simplest)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12, but the compulsory red line for Hong Kong primary school Primary 4 and above: you must aim for at least 2/3 (writing 8/12 will result in deductions or 0 points).',
        { mode: 'mc', trap: 'Score results must be as simple as possible' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, 'A 5-metre-long ribbon, cut 1 and 5/6 metres the first time, and cut 1/4 metre more than the first time. How many metres of ribbon are left? (Must be listed in parentheses)',
        '1 1/12 metre', ['2 and 11/12 metres', '1 and 11/12 metres', '3 1/12 metre'],
        'The second cut is 1 and 5/6 + 1/4 = 2 and 1/12 metres; the remainder = 5 − (1 and 5/6 + 2 and 1/12) = 5 − 3 and 11/12 = 1 and 1/12 metres.',
        { mode: 'word', trap: 'Multi-step chain comparison + parenthesis list' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'Clever calculation: ' + w1 + ' Another 5/8+ ' + w2 + ' Another 4/9+ ' + w3 + ' And 3/8 − 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' And 1/8', String(ans + 1)],
        'Using the commutative law of addition to match the denominator: (' + w1 + ' Another 5/8+ ' + w3 + ' Also, 3/8) + (' + w2 + ' Also 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Rounding together the same denominator' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, 'Calculate: ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        'First, reduce integers to denominators: ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', multiply by the numerator to get ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, 'Calculate: ' + pack[0] + ' = ? (First, cross-point points, answer to the simplest)',
        pack[1], [pack[2], pack[3], pack[4]],
        'The numerator and denominator first intersect and reduce before multiplying; the simplest answer is ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, 'Calculate: ' + w + ' Also ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'First, convert the mixed fraction into an improper number ' + (w * d + n) + '/' + d + ', and then again ' + k + ' and roughly divided the amount ' + ans + ' (Never multiply only the integer part!) )。', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 and 2/5 × 5/8', '1 and 1/2', '2 and 1/4', '3/4', '1 and 1/4'],
        ['1 and 3/7 × 7/15', '2/3', '1 and 1/5', '1/3', '1 and 2/3'],
        ['3 and 1/3 × 3/5', '2', '3 and 1/5', '1 and 2/3', '3']
      ]);
      return H.mkQ(1, 'Calculate: ' + pack[0] + ' = ? (Approximately to the minimum)', pack[1], [pack[2], pack[3], pack[4]],
        'First, convert the mixed fraction into an improper fraction, then cross-reduce the fraction to calculate it ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 1/2 × 1 1/3', '2', '1 and 1/6', '2 and 1/6', '1 and 2/3'],
        ['2 1/4 × 1 1/3', '3', '2 and 1/12', '2 and 1/3', '3 and 1/4'],
        ['1 3/5 × 1 1/4', '2', '1 and 3/20', '2 and 3/20', '1 and 4/5']
      ]);
      return H.mkQ(1, 'Calculate: ' + pack[0] + ' = ? (Approximately to the minimum)', pack[1], [pack[2], pack[3], pack[4]],
        'You must convert both mixed numbers into improper fractions and then cross-reduce and multiply them (you cannot multiply integers by integers or fractions by fractions!). ), and you get it ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, 'Calculate: ' + pack[0] + ' = ? (Approximately to the minimum)', pack[1], [pack[2], pack[3], pack[4]],
        'The three consecutive fractions can be crossed and reduced to the same factors at once, resulting in ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, 'The library corner is shared ' + tot + ' This storybook, among them ' + H.frac(num, den) + ' It\'s a Chinese book. How many Chinese books are there?',
        ans + ' Original', [(tot - ans) + ' Original', (ans + 4) + ' Original', Math.round(tot / den) + ' Original'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' Original.', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' How many minutes are in an hour?',
        f[2] + ' minutes', [(f[2] + 10) + ' minutes', (60 - f[2]) + ' minutes', (f[0] * 10) + ' minutes'],
        '1 hour = 60 minutes: ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' minutes.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 and 3/4 m²';
      return H.mkQ(1, 'A rectangular canvas is 2 1/2 metres long and 1 1/2 metres wide; what is its area in m²?',
        ans, ['2 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 and 3/4 m² (do not miscalculate 2×1 and 1/2×1/2 to get 2 and 1/4!) )。', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, 'Without calculation, determine which of the following equencies has a product less than 3/5?',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 and 1/3', '3/5 × 5/5'],
        'Multiply by a proper fraction less than 1 (4/7); the product is smaller than the original number; Multiply by a number greater than 1, and the product becomes larger.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' Yes ' + tot + ' After spending all 3/8 of the money on stationery, how much is left?',
        ans + ' Yuan', [(tot - ans) + ' Yuan', (ans - 5) + ' Yuan', (tot / 8) + ' Yuan'],
        'The remainder accounts for 1 − 3/8 = 5/8; the remainder ' + tot + ' × 5/8 = ' + ans + ' Yuan.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, 'Each bag of white rice weighs 3/4 kilogram, ' + H.pick(H.ADULTS) + ' I bought it ' + bags + ' How many kilograms does the package weigh?',
        H.mixedFrac(bags * 3, 4) + ' Kilograms', [H.mixedFrac(bags, 4) + ' Kilograms', (bags + 3) + ' Kilograms', (ans + 1) + ' Kilograms'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' Kilograms.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' And 3/4 kilogram';
      var wrong = H.mixedFrac(tot * 3, 4) + ' Kilograms';
      return H.mkQ(2, 'A box of strawberries weighs a lot ' + tot + ' kilograms, my family ate [1/4 kilogram] (note the units!) ), how many kilograms are left?',
        ans, [wrong, '1/4 kilogram', (tot - 1) + ' Another quarter kilogram'],
        'Must-try word traps across Hong Kong! "1/4 kilogram" with units represents the specific weight, so subtraction is required: ' + tot + ' − 1/4 = ' + ans + ' (If there is no "kilogram," multiplication is used.) ' + wrong + '!)。',
        { mode: 'mc', trap: 'Fractions "unitized (subtraction)" vs. "unitless (multiplication)"' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + ' When calculating "2 and 1/2 × 2 and 1/2," write it as "2×2 + 1/2×1/2 = 4 and 1/4." How much larger is the correct answer than her incorrect answer?',
        '2', ['0 (She calculated correctly)', '1 and 3/4', '1'],
        'Correct: 5/2 × 5/2 = 25/4 = 6 and 1/4; greater than 4 and 1/4 by 2 (multiplying with fractions must first be converted to an improper fraction!) )。',
        { mode: 'mc', trap: 'Multiplication with fractions cannot be separated by integers and fractions' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' There is one ' + tot + ' On the first day, I read one-third of the entire book, and on the second day, I read the remaining one-quarter. How many pages did I read on the second day?',
        day2 + ' page', [(tot / 4) + ' page', (tot / 3) + ' page', (tot / 2) + ' page'],
        'The rest after the first day ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' Page; The next day ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' Page (do not use directly ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: 'Fractions "How many percent of the remainder"' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 1/2 kilograms'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, 'Each can weighs 3/8 kilogram. How much does a dozen of the same cans weigh in total?',
        ans, ['2 1/4 kilograms', '3 and 3/8 kilograms', '9 kilograms'],
        'Hidden quantity "dozen = 12": 3/8 × 12 = 9/2 = 4 and 1/2 kilograms.',
        { mode: 'fill', trap: 'Hidden quantity: one dozen = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, 'Calculate: (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        'Using the distributive law of multiplication, the divisions are: 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23.',
        { mode: 'fill', trap: 'Distributive law of fraction multiplication' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, 'Calculate: 5/6 − 1/6 × 3 = ? (Approximate to the simplest)',
        '1/3', ['2', '2/3', '1/2'],
        'Multiplication and division first, then addition and subtraction trap! First calculate 1/6 × 3 = 1/2, then 5/6 − 3/6 = 2/6 = 1/3 (never subtract to 4/6 × 3 = 2!) )。',
        { mode: 'mc', trap: 'Multiply first and subtract to prevent errors in counting from left to right' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, 'The water tank was original ' + tot + ' Litres of water: use one-quarter of the entire amount in the morning, use the remaining one-third in the afternoon. How much litres of water are left in the end? (Must be listed in parentheses)',
        left + ' Rise', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' Rise', (tot / 4) + ' Rise', (tot * 3 / 4) + ' Rise'],
        'Horizontal layout: ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' Rise.',
        { mode: 'word', trap: 'Double-layer remaining fractions are multiplied' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'Clever calculation: ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        'Extract the common factor ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: 'Extracting common divisors from fractions is cleverly calculated' });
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
      return H.mkQ(1, 'Calculate: ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        'Dividing by the fraction equals multiplying by its reciprocal: ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, 'Calculate: ' + n + '/' + d + ' ÷ ' + k + ' = ? (Approximately to the minimum)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        'Divide by ' + k + ' That is, multiply by 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, 'Calculate: ' + pack[0] + ' = ? (Approximately to the minimum)', pack[1], [pack[2], pack[3], pack[4]],
        'Keep the dividend unchanged, convert "÷" to "×" and reverse the divisor vertically to approximately get the dividend ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 and 2/5 ÷ 4', '3/5', '2 and 1/10', '9 and 3/5', '2/5'],
        ['3 and 1/3 ÷ 5', '2/3', '16 and 2/3', '3/5', '1 and 2/3'],
        ['4 and 1/2 ÷ 3', '1 and 1/2', '13 and 1/2', '1 and 1/6', '2 and 1/2']
      ]);
      return H.mkQ(1, 'Calculate: ' + pack[0] + ' = ? (Approximately to the minimum)', pack[1], [pack[2], pack[3], pack[4]],
        'First, convert the mixed number into an improper fraction, then multiply by the reciprocal of the integer to reduce the result ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 1/4 ÷ 1 1/2', '1 and 1/2', '2 and 1/2', '3 and 3/8', '2/3'],
        ['3 1/3 ÷ 1 and 2/3', '2', '3', '1/2', '5 and 5/9'],
        ['2 and 2/5 ÷ 1 and 1/5', '2', '2 and 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, 'Calculate: ' + pack[0] + ' = ? (Approximately to the minimum)', pack[1], [pack[2], pack[3], pack[4]],
        'Both mixed numbers are first converted to improper fractions, then multiplied by the reciprocal to get the result ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 and 1/3', '3/7'], ['1 and 2/5', '5/7'], ['1 and 3/4', '4/7']]);
      return H.mkQ(1, 'Mixed numbers "' + pair[0] + ' What is the reciprocal of "?"',
        pair[1], ['2 and 3/1', '7/3', '1/2'],
        'First, convert the mixed fraction into an improper fraction, then swap the numerator and denominator vertically to get the reciprocal ' + pair[1] + ' (The product of two numbers must equal 1).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'Rice shops have it ' + tot + ' kilograms of white rice, per kilogram ' + cap[0] + '/' + cap[1] + ' How many bags can be packed into one bag per kilogram?',
        bags + ' Bag', [(bags + 2) + ' Bag', (bags - 1) + ' Bag', Math.round(bags / 2) + ' Bag'],
        'Number of bags = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' Bag.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, 'Calculate: 3/4 × 2/5 ÷ 3/10 = ? (Approximately to the simplest)',
        '1', ['9/100', '2', '1/2'],
        'Multiply: 3/4 × 2/5 × 10/3 = 1.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, 'Calculate: 1/2 + 3/4 ÷ 3/2 = ? (Approximately to the simplest)',
        '1', ['5/6', '1 and 1/4', '3/4'],
        'First, calculate division 3/4 × 2/3 = 1/2, then calculate 1/2 + 1/2 = 1.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, 'Calculate: (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        'First, calculate the parentheses 4/6 + 1/6 = 5/6, then divide by 5/6 to get 1.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, 'A rectangular flower bed has an area of 3 3/4 m² and a length of 2 1/2 metres. What is its width?',
        '1 1/2 metres', ['1 1/4 metre', '9 and 3/8 metres', '2 metres'],
        'Width = Area ÷ Length = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 and 1/2 metres.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, 'Which of the following equations has a result greater than 4/5?',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 and 1/4'],
        'Dividing by the proper fraction less than 1 (2/3) equals multiplying by the reciprocal greater than 1 (3/2); the quotient must be greater than the original number!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' If you fill a bottle every 3/5 litre of 2 litres of juice, how many bottles can you fill at most? How many litres of juice are left?',
        '3 bottles, 1/5 litre left', ['3 bottles, 1/3 litre remaining', '4 bottles, 0 litres left', '3 bottles, with 2/5 litre left'],
        'Ace trap! 2 ÷ 3/5 = 3 and 1/3 bottles, where "1/3" refers to 1/3 bottle, not 1/3 litre! The actual remaining 2 − 3 × 3/5 = 1/5 litre (or 1/3 × 3/5 = 1/5 litre)!',
        { mode: 'mc', trap: 'Fraction Division Remainder Trap (1/3 bottle ≠ 1/3 litre)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, 'Calculate: 3/4 ÷ 1/2 ÷ 3/2 = ? (Approximate to the simplest)',
        '1', ['2 and 1/4', '9/16', '1/2'],
        'From left to right, multiply both divisors by the reciprocal: 3/4 × 2/1 × 2/3 = 1 (Division has no associative law, so do not calculate 1/2 ÷ 3/2 first!) )。',
        { mode: 'mc', trap: 'Division of fractions cannot combine the latter two terms' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' I read 3/5 of a storybook, just in time ' + part + ' Pages. How many pages does this storybook have?',
        tot + ' page', [H.fmt(H.rd(part * 3 / 5, 1)) + ' page', (tot - part) + ' page', (part + 20) + ' page'],
        'Reverse division to find the whole: ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' Page (do not directly multiply by 3/5!) )。',
        { mode: 'fill', trap: 'Given that some fractions are derived from the whole' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, 'Regarding the use of "reciprocal," which of the following is "incorrect"?',
        'The reciprocal of 0 is 0',
        ['The reciprocal of 1 is 1', 'The reciprocal of a proper fraction must be greater than 1', 'When two reciprocals of each other are multiplied, the product must be 1'],
        'Any number multiplied by 0 does not equal 1 (and the denominator cannot be 0), so 0 has no reciprocal!',
        { mode: 'mc', trap: '0 has no reciprocal concept' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' Walking 3 kilometres took 3/4 of an hour. On average, how many hours does it take to walk 1 kilometre?',
        '1/4 hour', ['4 hours', '2 1/4 hours', '3/4 hour'],
        'Understand the question and see that the unit you need is "hours"! To find hours, place "hours" as the dividend: 3/4 ÷ 3 = 1/4 hour (3 ÷ 3/4 = 4 is walking 4 kilometres per hour! )。',
        { mode: 'mc', trap: 'Score normalization problem: Distinguish between dividends and divisors' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, 'When calculating "2/3 ÷ 4/5," which of the following conversion expressions is [correct]?',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        'Division mnemonic: "Previous unchanged, division multiplied, reversed backward." Only the divisor 4/5 should be flipped to 5/4.',
        { mode: 'mc', trap: 'Never invert the dividend' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, 'The engineering team built a cycling path, which has already completed three-eighths of its length, with remaining ' + left + ' kilometres remain unrepaired. How long is this cycling track in kilometres? (Must be listed in parentheses)',
        tot + ' kilometres', [H.fmt(H.rd(left * 8 / 3, 1)) + ' kilometres', (left + 15) + ' kilometres', (tot - left) + ' kilometres'],
        'The rest ' + left + ' Kilometres correspond to (1 − 3/8) = 5/8; total length = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' kilometres.',
        { mode: 'word', trap: 'Given the remaining quantity, we can induce the full length backwards' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, 'Calculate: (3 and 1/2 − 1 and 3/4) ÷ 7/8 + 1/2 = ? (Approximate to the simplest)',
        '2 and 1/2', ['2', '1 and 1/2', '3 and 1/2'],
        'In parentheses: 3 and 2/4 − 1 and 3/4 = 1 and 3/4 = 7/4; divide: 7/4 × 8/7 = 2; finally add 1/2 to get 2 and 1/2.',
        { mode: 'word', trap: 'Combine fractional decoction + reciprocal division + addition in three steps' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, 'In the decimal "4.18."' + d + ' In ", the digit "' + d + '" What number is it in?"',
        'Thousandth place', ['Percentile', 'Tenths', 'Ten thousandth percentile'],
        'The first decimal place is the tenth place, the second is the percentile, and the third is the thousandth.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, 'On "7.05."' + d + ' In ", the digit "' + d + ' How much does it represent?',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' In the thousandth, it represents ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, 'What is the correct Chinese pronunciation of the decimal "12.045"?',
        '12:045', ['Twelve point forty-five', '12:45', '12.045'],
        'The integer part should be pronounced as "twelve" according to normal pronunciation, and the decimal part must be read as "045" one by one; it cannot be read as "forty-five."', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, 'Score the score ' + n + '/8 Convert to a decimal:', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (Must recite: 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, 'Hold the fraction ' + w + ' Also ' + pair[0] + '/' + pair[1] + ' Convert to a decimal:',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        'The integer part remains unchanged; the fraction part is divided into decimals to get the sumption ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, 'Take the decimal ' + pair[0] + ' Reduce to the simplest fraction:', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100, approximate to the simplest possible point ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, 'Take the decimal ' + pair[0] + ' Reduce to the simplest fraction:', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        'Reduce the numerator denominator to the simplest point by dividing the greatest common divisor to the simplest ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, 'Take the decimal ' + (w + pair[0]) + ' Reduce to the simplest band fraction:',
        w + ' Also ' + pair[1], [w + ' And 1/2', (w + 1) + ' Also ' + pair[1], pair[1]],
        'The integer part is written ' + w + ', the decimal part ' + pair[0] + ' Transformed ' + pair[1] + ', co-authored ' + w + ' Also ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, 'Calculate: 4.325 + 1.875 = ? (Extra zeros at the end must be omitted)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200, simplified to the final 0 to write 6.2.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, 'Take ' + ml + ' Millilitres converted to litres (expressed as decimal):',
        ans + ' Rise', [H.fmt(ml / 100, 2) + ' Rise', H.fmt(ml / 10, 1) + ' Rise', ml + ' Rise'],
        '1 litre = 1000 millilitres: ' + ml + ' ÷ 1000 = ' + ans + ' Rise.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'A bag of apples weighs a lot ' + g + ' Grams, which means how many kilograms do they weigh? (Expressed as decimal)',
        ans + ' Kilograms', [H.fmt(g / 100, 2) + ' Kilograms', (g * 1000) + ' Kilograms', H.fmt(g / 10, 1) + ' Kilograms'],
        g + ' ÷ 1000 = ' + ans + ' Kilograms.', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, 'Score the score ' + pair[0] + ' Convert to a decimal (answer is taken to two decimal places):',
        pair[1], [pair[2], pair[3], pair[4]], 'Divide by the third decimal place, then round to get the result ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, 'Arrange the following four decimals in ascending order (points are awarded only when all are correct): 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        'Three-digit comparison of completing the numbers: 0.405 > 0.400 > 0.399 > 0.049 (Don\'t assume that more digits mean bigger!) )。',
        { mode: 'mc', trap: 'More decimal places do not equal larger values' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, 'Arrange "3/8, 0.38, 2/5, 0.308" from smallest to largest (points awarded only if all are correct):',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'Standardized to three decimal places: 0.308 < 0.375 (3/8)< 0.380 < 0.400 (2/5).',
        { mode: 'mc', trap: 'Fractions are sorted by mixing three decimal places' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, 'Rounding the decimal "3.996" to the nearest percentile (two decimal places), what is the correct way to write it?',
        '4.00', ['4', '3.99', '3.90'],
        'Six percentiles trigger a carry-on chain of 4.00; when taken to percentile, the last two zeros represent precision, so you must keep 4.00 in writing!',
        { mode: 'mc', trap: 'To obtain an approximate value, a valid trailing 0 must be retained' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, 'Calculate: 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        'Fill 10 to the decimal point and write it as 10.000, then subtract the consecutive borrowed parts: 10.000 − 2.045 = 7.955.',
        { mode: 'fill', trap: 'Subtract three decimal places from an integer and add zero to borrow' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, 'Put "' + kg + ' Kilograms ' + g + ' "gram" is expressed as kilogram in decimal:',
        ans + ' Kilograms', [kg + '.' + g + ' Kilograms', (kg * 1000 + g) + ' Kilograms', kg + '.00' + g + ' Kilograms'],
        g + ' Grams = ' + g + '/1000 kilograms = 0.0 ' + g + ' kilograms, so they combine to form ' + ans + ' kilogram (do not omit zeros in the tenth place). ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: 'Complex digitized three-digit decimal places missing the tenths place 0' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, 'Decimal "' + d + ' How many 0.001 (one thousandth) are there in it?',
        cnt + ' One', [Math.round(d * 100) + ' One', Math.round(d * 10) + ' One', '5'],
        d + ' ÷ 0.001 = ' + cnt + ' (Do not just look at the thousandths when answering 0 or 5!) )。',
        { mode: 'fill', trap: 'How many thousandths are there in total (total count)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, 'Which of the following numbers falls between "3/8" and "2/5"?',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375, 2/5 = 0.400, and only 0.385 falls between 0.375 and 0.400.',
        { mode: 'mc', trap: 'Split decimal interval pincer attack' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, 'A three-digit decimal rounded to the percentile is 2.50. How much difference is the maximum and minimum possible values of this three-digit decimal?',
        '0.009', ['0.01', '0.005', '0.004'],
        'The maximum is 2.504, the minimum is 2.495, and the difference is 2.504 − 2.495 = 0.009.',
        { mode: 'word', trap: 'Difference between the upper and lower bounds of the three-digit decimal approximate value' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, 'Calculate: ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        'Multiply by 10 and move the decimal point one place to the right, and you get ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, 'Calculate: ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        'Multiply by 100 and move the decimal point 2 places to the right (if there are fewer places, add zeros), and you get ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, 'Calculate: ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        'Multiply by 1000 and move the decimal point 3 places to the right (fill in the 0 if insufficient), and you get ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, 'Calculate: ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        'Divide by 10 and move the decimal point one place to the left, and you get ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, 'Calculate: ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        'Divide by 100 and move the decimal point 2 places to the left (if the front is insufficient, add 0s), and you get ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, 'Calculate: ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        'Divide by 1000 and move the decimal point 3 places to the left ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' Metres = how many centimetres?', ans + ' Centimetres',
        [H.fmt(m * 10, 2) + ' Centimetres', H.fmt(m * 1000, 1) + ' Centimetres', H.fmt(m / 100, 4) + ' Centimetres'],
        '1 metre = 100 centimetres, multiplying the small vehicle by 100: ' + m + ' × 100 = ' + ans + ' Centimetres.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' Centimetres = How many metres?', ans + ' metres',
        [H.fmt(cm / 10, 1) + ' metres', H.fmt(cm / 1000, 3) + ' metres', (cm * 100) + ' metres'],
        'Small to large divided by 100: ' + cm + ' ÷ 100 = ' + ans + ' metres.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'A long hiking trail ' + km + ' Kilometres, that is, how long is the metre?', ans + ' metres',
        [H.fmt(km * 100, 1) + ' metres', H.fmt(km * 10, 2) + ' metres', H.fmt(km / 1000, 5) + ' metres'],
        '1 kilometre = 1000 metres: ' + km + ' × 1000 = ' + ans + ' metres.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, 'Stack 100 identical sheets of copy paper to be thick ' + thick + ' cm, how thick is the average thickness of one copy sheet?',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, 'Fill in the appropriate number: 0.72 × □ = 720, what does □ represent?',
        '1000', ['100', '10', '10000'],
        'The decimal point of 0.72 is shifted 3 places to the right to become 720, so multiply by 1000.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'Each folder is sold ' + H.money(p) + ', How much must the school pay for ordering 100 units?',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, 'Calculate: ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'Trap: Multiplying by 0.01 (i.e., 1/100) shrinks the value, shifting the decimal point by 2 places to the left ' + ans + ' (Do not move right when seeing the multiplication sign!) )。',
        { mode: 'mc', trap: 'Multiply by 0.01 decimal point to the left by 2 places' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, 'Calculate: ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'Trap: divide by 0.01 equals 100, then move the decimal point to the right by 2 places ' + ans + '!',
        { mode: 'mc', trap: 'Divide by 0.01 decimal point and move 2 places to the right' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, 'Take ' + a + ' Multiply by 100, then divide by 1000. What is the final number?',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        'Shift 2 positions to the right then 3 places to the left = net shift 1 position to the left, you get that ' + ans + '。',
        { mode: 'fill', trap: 'Net offset of consecutive decimal points' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, 'Take ' + m + ' Metre conversion to [millimetre (mm)]:', ans + ' millimetres',
        [H.fmt(m * 100, 1) + ' millimetres', H.fmt(m * 10, 2) + ' millimetres', H.fmt(m / 1000, 5) + ' millimetres'],
        '1 metre = 100 centimetres = 1000 millimetres! ' + m + ' × 1000 = ' + ans + ' millimetres (never multiply by 100!) )。',
        { mode: 'fill', trap: 'To convert metres directly to millimetres, multiply by 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, 'Area ' + m2 + ' square metres (m²) converted to square centimetres (cm²):',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        'The area rate is 100 × 100 = 10,000! ' + m2 + ' × 10000 = ' + ans + ' cm² (Do not mistakenly multiply by 100!) )。',
        { mode: 'mc', trap: '1 m² = 10,000 cm² (not 100)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, 'Calculate: ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        'Multiply the numerator and denominator by 2:(' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: 'Divide by 500 conversions divided by 1000 shifts' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'After moving the decimal point of a decimal one place to the right, the new number becomes larger than the original ' + H.fmt(diff) + ' 。 What was the original number?',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        'Shifting the decimal point by 1 place to the right makes it 10 times the original number, which is more than the original number (10 − 1) = 9 times! The original number = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: 'Decimal point right shift by 1 place difference problem (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'After shifting the decimal point of a number one place to the left, the sum of the new number and the original number is ' + H.fmt(sum) + ' 。 What was the original number?',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        'Let the new number be 1, the original number is 10, totaling 11 parts! New number = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', original number = ' + orig + '。',
        { mode: 'word', trap: 'Decimal Point Left Shift 1 Place and Multiples Problem (÷ 11)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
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
      return H.mkQ(1, 'Calculate: ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'Let\'s start with the whole number ' + a + ' × ' + k + ' = ' + (a * k) + ', and the product has 1 decimal place, we get ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, 'Calculate: ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'Let\'s count first ' + a + ' × ' + k + ' = ' + (a * k) + ', then return 2 decimal places from the right origin, we get ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, 'Calculate: ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'Each of the two factors has 1 decimal place, so the product has 1 + 1 = 2 decimal places: ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, 'Without calculating the exact answer, judge "' + a + ' × ' + b + ' How many decimal places should the product of " have?',
        '3 decimal places', ['2 decimal places', '4 decimal places', '1 decimal place'],
        a + ' There are 2 decimal places, ' + b + ' There is 1 decimal place, and the last digit is not multiplied by 0, so the product is 2 + 1 = 3 decimal places.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Known ' + a + ' × ' + b + ' = ' + prod + ', no vertical format, just write it out ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' Answer:',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        'The two factors have a total of 1 + 2 = 3 decimal places, so take ' + prod + ' Move the decimal point 3 places to the left ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' I bought it ' + qty + ' Piece ' + item + ', sold individually ' + price.toFixed(1) + ' How much do you need to pay in total?',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' Yuan.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Calculate: 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ', the product should have 1 + 2 = 3 decimal places; if the number of digits is insufficient, add a 0 in front to get it ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, 'A rectangular card is long ' + L + ' centimetres, width ' + W + ' Centimetres, what is its area in square centimetres?',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        'Area of a rectangle = length × width = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, 'Without calculating, determine which of the following expressions has a product of less than ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        'A positive number multiplied by a pure decimal less than 1 (' + b + '), the product will be smaller than the original number.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, 'Calculation ' + a + ' × ' + b + ', take the answer to the nearest \'tenths\':',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        'The exact product is ' + exact + ', round the percentile to the tenth place ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, 'Which of the following numbers is closest to "' + a + ' × ' + b + '"" estimate results?',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        'Take ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ', the estimated product is approximately ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'Using the commutative law of multiplication: ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        'First, round up (0.25 × 4 = 1 or 0.125 × 8 = 1), then multiply by ' + mid + ', and that\'s it ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 decimal place'],
        [2.5, 0.4, '1', '0 decimal places (integer)'],
        [0.16, 0.25, '0.04', '2 decimal places']
      ]);
      return H.mkQ(2, 'Calculate "' + pack[0] + ' × ' + pack[1] + '", after removing the extra zero at the end, what is the simplest answer?',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' Ending with 0, removing extra trailing 0s results in ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: 'Rounding out the final decimal place' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' I bought it ' + q + ' Bag ' + s + ', sold per pack ' + p.toFixed(1) + ' Yuan. She paid a 50-dollar bill; how much should she get back?',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        'Total price = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' Yuan; Should be retrieved = 50 - ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' (Do not directly answer the total price).',
        { mode: 'fill', trap: 'I forgot to lower the total price and sought to get it back' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['Egg tarts', 'Bread', 'Juice', 'Apple']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? 'A dozen' : 'Half a dozen';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' I bought "' + lbl + '"' + snack + ', each for sale ' + unitP.toFixed(1) + ' How much do you need to pay in total?',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' That is ' + cnt + ' Individual, must be paid ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' Yuan.',
        { mode: 'fill', trap: 'Hidden Quantity (Strike/Half Dozen)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'A ribbon long ' + lenM + ' Rice, to make 1 bow, you need one ribbon, make it ' + n + ' How many ribbons in centimetres are needed for a bow?',
        cmAns + ' Centimetres', [H.fmt(H.rd(lenM * n, 2), 2) + ' Centimetres', (cmAns / 10) + ' Centimetres', (cmAns * 10) + ' Centimetres'],
        'First, ask the chief: ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' Metre = ' + cmAns + ' centimetres (pay attention to the question asking centimetres!) )。',
        { mode: 'fill', trap: 'Conversion between metres and centimetres' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'Clever calculation: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        'Extract the common divisors ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'The distributive law of multiplication is rounded' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, 'Apples sold per kilogram at fruit shops ' + pApple.toFixed(1) + ' The snack shop next door sells chocolates per box ' + pChoc.toFixed(1) + ' Yuan. ' + name + ' I only bought it ' + kg + ' How much do you have to pay for kilograms of apples?',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'Chocolate prices are redundant information, total Apple price = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' Yuan.',
        { mode: 'fill', trap: 'Unnecessary information interference' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Listing word problems) ' + name + ' I bought it at a bookstore ' + n1 + ' This storybook (each one ' + p1.toFixed(1) + ' Yuan) and ' + n2 + ' This exercise book (each copy ' + p2.toFixed(1) + ' yuan). If you pay 100 yuan, how much should you get back? (Must be listed in parentheses)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        'Horizontal: 100 - (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' Yuan.',
        { mode: 'word', trap: 'Mixed decimal multiplication and parenthesis retrieval' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(Write word problems) The taxi fare for the first 2 kilometres is 29 HKD, and for every additional 0.2 km thereafter (if less than 0.2 km is counted as 0.2 km), an additional charge of 1.9 HKD is charged. Mr. Chen took the ride just in time ' + totalKm + ' kilometres, how much do you need to pay in total?',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        'Excess distance = ' + totalKm + ' − 2 = ' + extraKm + ' kilometres, with a total of kilometres ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' fare sections; fare = 29+ ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' Yuan.',
        { mode: 'word', trap: 'Sectional fares must be deducted from the first section\'s mileage' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, 'In the simplest algebraic expression, "' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        'In algebraic expressions, numbers are written before the English letters, and the multiplication sign "×" is omitted ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, 'Using an algebraic expression to express \'hold.\' ' + v + ' Distribute the sugar evenly ' + k + ' How many capsules did each student receive?"',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        'Division is usually written as a fraction in algebraic expressions: ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' Yes ' + v + ' Yuan, ' + p[1] + ' Compare ' + p[0] + ' Many ' + d + ' Yuan. ' + p[1] + ' How many yuan are there?',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        'Compare ' + v + ' Many ' + d + ', the formula is ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ' Originally ' + tot + ' Piece ' + item + ', eat ' + v + ' How many pieces are left after the items?',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        'Remaining quantity = Original - Eaten = ' + tot + ' − ' + v + ' (Do not write it backwards.) ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, 'Each stick ' + item + ' Sell ' + p + ' Yuan, buy ' + v + ' How much must I pay in total?',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        'Total price = unit price × quantity = ' + p + ' × ' + v + ' = ' + p + v + ' Yuan.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' Yes ' + k + ' Double and add again ' + b + ' What algebraic expression can " be written as?',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        'Multiply first, then add: ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'If a = ' + x + ', find the algebraic expression ' + k + ' The value of a:',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a states ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' (It\'s not about spelling numbers into two-digit numbers!) )。', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'If y = ' + x + ', please ' + k + 'y − ' + b + ' Values:',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        'Substitute y = ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'If m = ' + x + ', find m/' + d + ' + ' + b + ' Values:',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        'First, calculate the division method: ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, 'Simplified algebraic expressions: ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' One ' + v + ' Plus ' + b + ' One ' + v + ' Equal ' + (a + b) + ' One ' + v + ', that is ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, 'Simplified algebraic expressions: ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        'Individually ' + v + ' Equals 1 ' + v + ', so 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, 'The side length of a square is ' + v + ' Centimetres, what is its perimeter?',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        'A square has 4 equal sides, with a perimeter = ' + v + ' × 4 = 4' + v + ' Centimetres.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ' Originally ' + v + ' A piece of candy, buy more ' + d + ' After the grains, divide all the sugar evenly ' + n + ' How many capsules are in each serving?',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        'You must sum before starting with parentheses before division ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'Missing parentheses causes the order of operations to be incorrect' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' I bought it ' + cnt + ' Piece ' + item + ', sold individually ' + v + ' Yuan, to pay ' + paid + ' How much should be recovered?',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        'Total cost is ' + cnt + v + ' Yuan, should be recovered = payment - total expenditure = ' + paid + ' − ' + cnt + v + ' Yuan.',
        { mode: 'mc', trap: 'Retrieve the order backward' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, 'Among three consecutive integers, the number in the "middle" is ' + v + ', What is the sum of these three consecutive integers?',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        'The three numbers are (' + v + ' − 1), ' + v + ', (' + v + ' +1), after adding -1 and +1 cancel out, the total = 3 ' + v + '。',
        { mode: 'mc', trap: 'Continuous numbers are simplified by the middle number' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' This year ' + v + ' In that year, ' + p[1] + ' Compare ' + p[0] + ' Large ' + diff + ' years. ' + yrs + ' Years later, ' + p[1] + ' How old are you?',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' This year is (' + v + ' + ' + diff + ') years old, ' + yrs + ' Add more after the New Year ' + yrs + ', okay ' + v + ' + ' + (diff + yrs) + ' years.',
        { mode: 'mc', trap: 'Double time/age difference overlaps' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, 'A rectangle long ' + v + ' centimetres, width ' + w + ' Centimetres. What is its perimeter in centimetres?',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        'Rectangular perimeter = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' centimetres (do not only multiply length by 2 and forget to multiply width by 2!) )。',
        { mode: 'mc', trap: 'The perimeter of a rectangle is twice the width' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'If a = ' + x + ', b = ' + y + ', please ' + k + ' Values of (a - b):',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        'First, calculate inside parentheses: a - b = ' + x + ' − ' + y + ' = ' + (x - y) + ', multiply again ' + k + ' Sure ' + ans + '。',
        { mode: 'fill', trap: 'Assign parentheses to overmultiply the second term' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(Write the word problem) There are Y blue beads in the box, and the number of red beads is that of blue beads ' + k + ' More than double ' + b + ' grains. (1) Use an algebraic expression to express how many beads are in the box (written in the simplest form); (2) When y = ' + x + ' How many beads are there in total? (Please answer the value of question (2))',
        tot + ' grain', [(k * x + b) + ' grain', ((k + 1) * x - b) + ' grain', (k * (x + b) + x) + ' grain'],
        '(1) Total y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' grain; (2) Substitute y = ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' grain.',
        { mode: 'word', trap: 'After merging similar items, the blue bead itself is omitted' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(Write word problems) Use matchsticks to connect squares: 1 uses 4 sticks, 2 uses 7 sticks, 3 uses 10 sticks, and so on. To form n squares, you need (3n + 1) matchsticks. Now we need to assemble ' + n + ' How many matchsticks are needed for connected squares?',
        ans + ' Branch', [(4 * n) + ' Branch', (3 * n) + ' Branch', (3 * n + 4) + ' Branch'],
        'Substitute n = ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' Branches (adjacent squares share one side, do not use 4n directly).',
        { mode: 'word', trap: 'Graphical patterns are mistakenly calculated as 4n' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'Look at the balance diagram and solve the equation: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        'Subtract both sides of the balance at the same time ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, 'Solve the equation: y - ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        'Both sides of the equation are added simultaneously ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'Look at the balance diagram and solve the equation: ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        'Divide both sides of the balance scale simultaneously ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, 'Solving the equation: m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        'Multiply both sides of the equation by ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, 'Which of the following is an "equation"?',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        'The equation must have both the "unknown" and the "equal sign (=)", only ' + a + 'x = ' + b + ' Compliant.', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, 'Which of the following values is the equation "' + k + 'n = ' + rhs + '"" solution?',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'Substitute for verification: left = ' + k + ' × ' + x + ' = ' + rhs + ' = right side, so n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, 'Solving the equation: ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        'Both sides are subtracted ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, 'Solve the equation: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        'Both sides are subtracted ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, 'Solve the equation: k - ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (Approximately to the minimum)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        'Both sides are added ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, 'The balance in the right diagram is balanced, with each square weighing w grams. Which of the following equations correctly represents the relationship between the scales?',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        'Left disk has it ' + k + ' The w (i.e ' + k + ' w), right side heavier ' + tot + ' Ke (k), so the equation is ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' The w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' Originally Y dollars, Mum gave him more ' + a + ' After the Yuan dynasty, there is now a total of them ' + tot + ' Yuan. Find the value of y (answer with equations):',
        x + ' Yuan', [(tot + a) + ' Yuan', (x + 4) + ' Yuan', (x - 4) + ' Yuan'],
        'Equation: y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' Yuan.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'Distribute n particles evenly ' + k + ' Children, each got a share ' + each + ' grains. How many waves are there in total? (Answer by writing equations)',
        tot + ' grain', [(each + k) + ' grain', (each - k) + ' grain', (tot + k) + ' grain'],
        'Equation: n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' grain.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, 'Solving the equation: ' + a + ' − x = ' + b + ' (Pay attention to the unknown at the subtractive position!) )',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'Subtrahend = minuend - difference: x = ' + a + ' − ' + b + ' = ' + x + ' (Do not add by mistake.) ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: 'Unknowns are mistakenly used in the subtract position' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, 'Solving the equation: ' + a + ' ÷ y = ' + b + ' (Pay attention to the unknown at the divisor position!) )',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'Divisor = dividend ÷ quotient: y = ' + a + ' ÷ ' + b + ' = ' + x + ' (Do not miscalculate.) ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: 'Unknowns are misused in multiplication at the divisor position' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' There are stickers ' + a + ' Zhang, compare ' + p[1] + '" More"' + d + ' Zhang. Set ' + p[1] + ' There are k sheets. Which of the following equations can yield k and yield the correct answer?',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ' Compare ' + p[1] + ' Many, that is ' + p[1] + ' Less: k + ' + d + ' = ' + a + ' → k = ' + b + ' (Do not use it just because you see "too much".) ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: 'Reverse comparison (see bullish but subtract)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' There are upperclassmen ' + a + ' The number of students in the lower grades refers to the number of students ' + k + ' multiplied. Suppose there are m students in the lower grades. Find the value of m (answer must be given an equation):',
        b + ' People', [(a * k) + ' People', (a - k) + ' People', (b + k) + ' People'],
        'Equation: ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' People.',
        { mode: 'fill', trap: 'Inverse multiples are misused in multiplication' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, 'First, combine similar terms, then solve the equation: ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        'Combine similar items to obtain the solution ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: 'Merge and omit the coefficients of the same terms' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, 'A rope originally y centimetres long cut off ' + cutCm + ' centimetres later, the rest ' + leftM + ' metres. Calculate the value of y by equation:',
        origCm + ' Centimetres', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' Centimetres', (leftCm - cutCm) + ' Centimetres', (origCm + 10) + ' Centimetres'],
        'First, unify the units: ' + leftM + ' Metre = ' + leftCm + ' centimetres; Equation: y - ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' Centimetres.',
        { mode: 'fill', trap: 'The units on the left and right sides of the equation are not unified' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(You must write an equation to answer) The area of a rectangular flower bed is ' + area + ' square metres, width is ' + W + ' metres. Let the length of the flower bed be y metres. Write the equation to find the length of the flower bed, and write the answer:',
        L + ' metres', [(area - W) + ' metres', Math.round(area / 2 - W) + ' metres', (L + 2) + ' metres'],
        'Let the length of the flower bed be y metres. Equation: ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + ' 。 Answer: The flower bed grows as follows ' + L + ' metres.',
        { mode: 'word', trap: 'The area formula is confused with the perimeter formula' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(Equations must be provided in the answer) ' + name + ' I bought one at a sporting goods store ' + item + ', paid 200 yuan, and the staff retrieved it ' + change + ' Yuan. Set this piece ' + item + ' The original price is p yuan. Write the equation to find the value of p:',
        price + ' Yuan', [(paid + change) + ' Yuan', (price + 10) + ' Yuan', (price - 10) + ' Yuan'],
        'Let the original price be p yuan. Equation: 200 - p = ' + change + ' (Or p+ ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + ' 。 Answer: This one ' + item + ' The original price was ' + price + ' Yuan.',
        { mode: 'word', trap: 'List the unknowns of the equation at the subtrahend position' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, 'Look at the diagram on the right, calculate the area of this parallelogram:',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        'Parallelogram area = base × height = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, 'See the diagram to find the area of a parallelogram (pay attention to the height and hypotenuse):',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        'The height must be perpendicular to the base, so the height is ' + h + ' cm(' + slant + ' cm is the hypotenuse), area = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'A parallelogram-shaped grass field, with the base being ' + b + ' metres, corresponding to height ' + h + ' metres, how many square metres is the lawn area?',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        'Area = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, 'Cut a triangle along the height of the parallelogram, then move it to the other side to form a rectangle. What does the "width" of this rectangle equal to the original parallelogram?',
        'High', ['Hypotenuse', 'Bottom', 'Half of the perimeter'],
        'After truncation, the length of the rectangle = the base of the parallelogram, and the width of the rectangle = the height of the parallelogram, with the area remaining unchanged.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'The area of a parallelogram is ' + area + ' square centimetres, the base is ' + b + ' centimetres, what is the corresponding height in centimetres?',
        h + ' Centimetres', [(h * 2) + ' Centimetres', (area - b) + ' Centimetres', (h + 2) + ' Centimetres'],
        'Height = area ÷ base = ' + area + ' ÷ ' + b + ' = ' + h + ' Centimetres.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'The area of a parallelogram is ' + area + ' cm², height is ' + h + ' cm, what is its base in cm?',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        'Base = area ÷ height = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, 'The base of a parallelogram is ' + b + ' cm, height is ' + h + ' cm, what is its area in cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        'Area = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, 'Within a parallelogram, using the same set of opposite sides as the base, how many vertical heights can be drawn?',
        'Infinite more', ['Only one can be drawn', 'Only 2 lines can be drawn', 'Only 4 lines can be drawn'],
        'The vertical distances between two parallel opposite sides are equal everywhere, allowing for the drawing of infinitely many equal-length heights.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, 'According to the definition of mathematics shapes in Hong Kong primary schools, which of the following statements is "correct"?',
        'All rectangles and squares belong to parallelograms',
        ['Squares are not parallelograms', 'All parallelograms are rectangles', 'The trapezium is a parallelogram'],
        'As long as two pairs of opposite sides are parallel, a parallelogram is a parallelogram; therefore, squares, rectangles, and rhombus shapes are all parallelograms.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, 'Parallelogram A and parallelogram B have both bases ' + b + ' cm, all the heights ' + h + ' cm, but A is more inclined than B. Which one has a larger area?',
        'The two have equal areas', ['A has a larger area', 'Unit B has a larger area', 'Cannot be compared to others'],
        'The area of a parallelogram depends only on the base and height (equal base and height must be equal in volume), and is independent of the slope.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, 'Place two pieces of the same size, bottom ' + b + ' cm, height ' + h + ' What is the total area of parallelogram tiles in cm when laid together without overlap?',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        'Individual block area = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm²； The total area of the two pieces = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, 'The area of a parallelogram is ' + area + ' cm²。 If both its base and height are doubled to twice their original size, what is the new area in cm²?',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        'New area = (base × 2) × (height × 2) = original area × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, 'A base of a parallelogram is ' + b1 + ' cm, corresponding to height ' + h1 + ' cm； The other set of hypotenuses (as the base) is long ' + b2 + ' cm, then this one ' + b2 + ' What is the corresponding height on the base of cm?',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        'The area of the same parallelogram is equal: area = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm²； Another high = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Confusion between double bottom and double high' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'Gently pull a rectangular movable frame made of straws to form a parallelogram. What changes occur in its "perimeter" and "area"?',
        'The perimeter remains unchanged, and the area decreases', ['The perimeter remains unchanged, and the area remains unchanged', 'The perimeter increases, and the area decreases', 'The perimeter shrinks, and the area shrinks'],
        'The length of the four straws remains unchanged, so the perimeter remains unchanged; but after pulling the slanting, the vertical height decreases, so the area decreases!',
        { mode: 'mc', trap: 'Frame angles mistakenly assume the area remains unchanged' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, 'A parallelogram plank with a base length is the length of the board ' + bM + ' metres, high ' + hCm + ' Centimetres, what is its area in square centimetres?',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        'Pre-Formation Units: ' + bM + ' Metre = ' + Math.round(bM * 100) + ' cm; Area = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'metres and centimetres are not converted and are directly multiplied' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, 'The perimeter of a parallelogram is ' + perim + ' cm, one of the hypotenuses is long ' + slant + ' cm, the height on the bottom edge is ' + h + ' cm。 Find its area:',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        'First, find the base from the perimeter: base = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm； Area = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'The perimeter is inversely inferred from the base side length' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, 'Look at the diagram and find the "perimeter" of this parallelogram (be careful not to mistakenly calculate by height!). ): ',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        'The perimeter is the sum of four outer edges :(' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (dashed line). ' + h + ' cm is the internal height, not included in the perimeter).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: 'Finding the perimeter is a misuse of internal height' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, 'The park has a parallelogram flower bed at the bottom ' + b + ' metres, height ' + h + ' Rice. Tulips can be planted per square metre ' + rate + ' How many flowers can be planted in this flower bed in total?',
        cost + ' Cluster', [(area + rate) + ' Cluster', Math.round(cost / 2) + ' Cluster', ((b + h) * 2 * rate) + ' Cluster'],
        'Flower bed area = ' + b + ' × ' + h + ' = ' + area + ' m²； Total = ' + area + ' × ' + rate + ' = ' + cost + ' Cluster.',
        { mode: 'fill', trap: 'Area application is confused with perimeter' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(Word problem) A rectangular patch of grass is long ' + L + ' metres, width ' + W + ' metres, with a wide strip in the middle ' + roadW + ' metres of parallelogram paths (running through both the upper and lower sides). What is the total area of the remaining lawn in square metres?',
        grass + ' square metres', [(L * W) + ' square metres', ((L - roadW) * (W - roadW)) + ' square metres', (L * W - roadW) + ' square metres'],
        'Path bottom = ' + roadW + ' metres, height = ' + W + ' metres, area = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m²； Remaining grass = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' square metres.',
        { mode: 'word', trap: 'Path Penetration Problem (Transposition Method)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(Write the word problems) Start from the bottom of one sheet ' + b1 + ' centimetres, height ' + h + ' Cut out one of centimetres from parallelogram colored paper, equal in height and base to the bottom ' + b2 + ' For a small parallelogram in centimetres, what is the area of the remaining part in square centimetres? (The formula must be listed in parentheses)',
        diff + ' square centimetres', [(b1 * h) + ' square centimetres', ((b1 + b2) * h) + ' square centimetres', Math.round(diff / 2) + ' square centimetres'],
        'Horizontal: (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' square centimetres.',
        { mode: 'word', trap: 'Calculations must be simplified using parentheses' });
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
      return H.mkQ(1, 'See the diagram and calculate the area of this acute triangle:',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        'Triangle area = base × height ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm² (remember to divide by 2!) )。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, 'Look at the diagram and find the area of this right triangle:',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        'The two right angles of a right triangle are each other\'s bases and heights (' + t[2] + ' cm is the hypotenuse), area = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Looking at the attached figure, the height of this obtuse triangle is outside the figure. Find its area:',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        'Whether the height is inside or outside the triangle, the formula is still base × height ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, 'When two "identical" triangles are joined together, what kind of figure must be formed to derive the triangle area formula?',
        'Parallelogram', ['Square', 'Trapezium', 'Circular'],
        'The rotation and assembly of any two congruent triangles yields parallelograms with equal bases and equal heights, so the area of the triangle = area of the parallelogram ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, 'See the diagram and calculate the area of the triangle (pay attention to the vertical height selected):',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        'Perpendicular to the bottom ' + b + ' The height of cm is ' + h + ' cm, area = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, 'A triangle base length ' + b + ' centimetres, tall ' + h + ' Centimetres, what is its area in square centimetres?',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        'Area = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, 'An isosceles right-angled triangle red scarf with two right-angled sides of length ' + s + ' Centimetres, what is its area in square centimetres?',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        'Area = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'The area of a parallelogram is ' + pa + ' cm², what is the area of a triangle that is "equal in base and height" to it in cm²?',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        'The area of a triangle with equal base and height is half that of a parallelogram: ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, 'The area of a triangle is ' + ta + ' m², what is the area of a parallelogram with the same base and height in m²?',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        'The area of a parallelogram with equal base and height is twice that of a triangle: ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, 'How many different heights does each triangle have (corresponding to three different bases)?',
        '3 items', ['1 item', '2 items', 'Infinite more'],
        'A triangle has 3 sides, each side as the base corresponding to 1 height, so there are 3 heights in total.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, 'According to the mathematics geometry classification for primary schools in Hong Kong, which of the following statements is "correct"?',
        'All equilateral triangles are isosceles',
        ['An equilateral triangle is not an isosceles triangle', 'A right triangle must have two heights on the outside', 'An obtuse triangle has no height'],
        'An isosceles triangle is defined as having at least two equal sides. Since all three sides of an equilateral triangle are equal, it must be an isosceles triangle.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, 'The anniversary celebration needs to be produced ' + n + ' The same triangular flag face, each side on the bottom ' + b + ' cm, height ' + h + ' cm, how much fabric is needed in cm²?',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        'Area per face = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' and the noodles are all needed ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'The area of a triangle is ' + area + ' cm², the base is ' + b + ' cm, how tall is it in cm? (Be careful not to miss 2!) )',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        'Height = Area × 2 ÷ Base = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm (Most frequently lost: Forgot to multiply 2 first! )。',
        { mode: 'fill', trap: 'Reverse triangle high, forget to multiply by 2 first' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'The area of a triangular flower bed is ' + area + ' m², height is ' + h + ' m, what is its base?',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        'Bottom = Area × 2 ÷ Height = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: 'Reverse triangle bottom forgot to multiply by 2 first' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, 'At a distance between two lines ' + h + ' Between the parallel lines of cm, both bases are drawn ' + b + ' A triangle in cm (one is an acute angle, the other an obtuse angle). How much is the difference in area between these two triangles in cm²?',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        'The distance between two parallel lines is equal everywhere, and the two triangles are "same base and same height," each with an area of ' + area + ' cm², so the difference is 0 cm²!',
        { mode: 'mc', trap: 'The areas of parallel lines are equal in base and height' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, 'On a long sheet ' + L + ' cm, width ' + W + ' On a rectangular drawing paper measuring cm, cut out the triangle with the largest area. What is the area of this triangle in cm²?',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'The largest triangle uses the length of the rectangle as the base and the width as the height, with an area exactly half the length of the rectangle: ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: 'The area of the largest triangle inside a rectangle is half of it' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, 'A right triangle has two right angles that are respectively ' + t[0] + ' cm and ' + t[1] + ' cm, with the hypotenuse length ' + t[2] + ' cm。 Find the vertical height on this hypotenuse in cm?',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'First, take the area = from the two right angles ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm²； Height on the hypotenuse = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: 'Equal-product method to find hypotenuse height' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, 'The base of a triangular indicator is ' + bM + ' metres, height is ' + hCm + ' Centimetres, what is its area in square centimetres?',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' Metre = ' + Math.round(bM * 100) + ' cm; Area = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Unit conversion and division by 2 double trap' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(Write a word problem) One sheet long ' + L + ' cm, width ' + W + ' For rectangular fabric with cm in size, all right-angle edges must be cut to the right edges ' + side + ' cm, isosceles right triangle small flags (no patching leftovers). How many small flags can be cut out at most?',
        maxFlags + ' face', [(nx * ny) + ' face', Math.floor((L * W) / ((side * side) / 2)) + ' face', (maxFlags + 2) + ' face'],
        'Every 2 small flags can be assembled into 1 side length ' + side + ' cm square! Long and cut-off ' + L + ' ÷ ' + side + ' = ' + nx + ' (less than 10 cm remaining), wide and cutable ' + W + ' ÷ ' + side + ' = ' + ny + ' (with 8 cm remaining not enough), total ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' The square, i.e ' + (nx * ny) + ' × 2 = ' + maxFlags + ' (Do not divide by total area!) )。',
        { mode: 'word', trap: 'Cutting does not allow assembling materials (first add squares, then round each side)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(Listing word problem) One side length ' + S + ' For square handmade paper in centimetres, cut a right triangle from one corner along the midpoint of two adjacent sides. What is the area of the remaining paper in square centimetres?',
        rem + ' square centimetres', [(S * S - cut * cut) + ' square centimetres', triArea + ' square centimetres', (S * S - S) + ' square centimetres'],
        'Square area = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm²； Cut off both right angles of a triangle as ' + S + ' ÷ 2 = ' + cut + ' cm, area = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm²； Rest = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' square centimetres.',
        { mode: 'word', trap: 'The side length of a scissor triangle is half of the midpoint' });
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
      return H.mkQ(1, 'Look at the diagram and calculate the area of this trapezium:',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        'Trapezoidal area = (top base + bottom base) × height ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'See the diagram and calculate the area of the trapezium (pay attention to distinguishing height and hypotenuse):',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        'The height is perpendicular to the bottom and bottom ' + h + ' cm (not hypotenuse). ' + slant + ' cm), area = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'The upper base of a right trapezium is ' + top + ' Rice, the bottom is ' + bot + ' metres, a vertical waist length ' + h + ' metres. What is its area in square metres?',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        'The waist of a right trapezium perpendicular to the base is the height :(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, 'By reversing two identical trapeziums upside down, they form a parallelogram. What does the \'base\' of this parallelogram equal to the original trapezium?',
        'The sum of the top base plus the bottom base', ['The difference between the bottom and the bottom of the bottom', 'The product of the upper base multiplied by the lower base', 'Only the bottom bottom'],
        'After joining upside down, the base of a parallelogram = the top base + bottom of the trapezium, with the height unchanged, so the area of a single trapezium = (top base + bottom base) × height ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'The sum of the upper and lower bases of a trapezium is ' + sum + ' centimetres, height is ' + h + ' Centimetres, what is its area in square centimetres?',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        'Directly substituting the overall "upper base + lower base" as a whole: ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, 'A trapezoidal upper base ' + top + ' cm, bottom sole ' + bot + ' cm, height ' + h + ' cm, what is the area in cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, 'A cottage-shaped sign is made up of a rectangle (long) below ' + w + ' cm, height ' + hRect + ' cm) and the triangular roof above (bottom ' + w + ' cm, height ' + hRoof + ' cm) composition. What is the total area in cm²?',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        'Division: Rectangle ' + (w * hRect) + ' + Triangle ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'From a long sheet ' + bigL + ' cm, width ' + bigW + ' Cut off one corner of the rectangular cardstock in cm ' + cutL + ' cm, width ' + cutW + ' For a small rectangle in cm², what is the area of the remaining L-shaped cardstock?',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        'Filling method: Large rectangle - Small rectangle with missing corner = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, 'A large square side length ' + big + ' cm, and cut out a side length from the center ' + sm + ' For a small square in cm², what is the area of the remaining outer frame?',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'Outer frame area = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'A trapezium is laid horizontally, with two parallel bases on the left and right sides each long ' + top + ' cm and ' + bot + ' cm, the horizontal distance between two parallel sides is ' + h + ' cm。 What is its area in cm²?',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        'The pair of parallel sides are the top and bottom bases, and the vertical distance between them is the height :(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'A hexagon is formed by two identical trapeziums along the bottom base, each with the top base ' + top + ' cm, bottom sole ' + bot + ' cm, height ' + h + ' cm。 What is the total area of a hexagon in cm²?',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        'The sum of the areas of two identical trapeziums = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, 'According to the definition of the Hong Kong primary school mathematics curriculum, which of the following characteristics does a trapezium have?',
        'Only one pair of opposite sides is parallel', ['There are two pairs of opposite sides running parallel', 'The four edges must be equal', 'There must be two right angles'],
        'In the Hong Kong curriculum, a trapezium refers to a quadrilateral with only one pair of parallel sides (parallelograms are not considered trapeziums).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'The area of a trapezium is ' + area + ' cm², the upper bottom is ' + top + ' cm, the bottom is ' + bot + ' cm, how tall is it in cm?',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        'Height = Area × 2 ÷ (top base + bottom base) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: 'Pushing the trapezium height backward, forgot to multiply by 2 first' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'The area of a trapezium is ' + area + ' cm², height is ' + h + ' cm, the bottom is ' + bot + ' cm, find its top base in cm?',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        'Top base + bottom bottom = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm； Top base = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: 'Reverse the upper base omission minus the lower base or omission multiply by 2' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'Uncle Chen employed the elder ' + fence + ' The fence against the wall forms a right-angled trapezoidal vegetable garden (the side against the wall does not need a fence; the side perpendicular to the wall is tall and long). ' + h + ' metres). How many square metres is the vegetable garden?',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        'Upper base + lower base = total fence length - height = ' + fence + ' − ' + h + ' = ' + sumBases + ' metres; Area = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: 'The trapezium is built against the wall, without knowing the individual upper and lower bases' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, 'From an upper sole ' + top + ' cm, bottom sole ' + bot + ' cm, height ' + h + ' In a trapezium in cm, if you cut out the largest parallelogram, what is the area of the remaining part in cm²?',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        'Maximum parallelogram base = top base ' + top + ' cm, the remainder is a triangle (base). ' + (bot - top) + ' cm, height ' + h + ' cm), area = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: 'The trapezoidal shear is the largest parallelogram and the remaining triangle' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, 'The lumber mill stacks logs into trapeziums: the very top layer has one ' + top + ' Each layer below has one more strip than the previous one, with the lowest layer having one ' + bot + ' The total number of strips is piled up ' + layers + ' Layer. How many logs are there in this pile?',
        tot + ' Strip', [((top + bot) * layers) + ' Strip', (((top + bot) * (layers - 1)) / 2) + ' Strip', (tot + layers) + ' Strip'],
        'Total number of strips = (top layer + bottom layer) × number of layers ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' Strip.',
        { mode: 'fill', trap: 'The number of stacked logs is easily miscalculated as bottom minus top' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, 'Extend the edge ' + s1 + ' cm and side length ' + s2 + ' The two square sheets of paper are partially overlapped and laid flat, with an overlapping area of ' + ov + ' cm²。 What is the total area of the tabletop covered in cm²?',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'Coverage area = sum of the two squares\' areas - overlapping area (minus 1 time) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: 'Over-reduction or missing overlay of overlapping graphic coverage' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(Word problem) An indicator arrow is formed from a rectangular arrow body (long). ' + bodyL + ' cm, width ' + bodyW + ' cm) and an isosceles triangle arrow (base ' + headBase + ' cm, height ' + headH + ' cm) are assembled without overlap. Find the total area of the indicator arrow:',
        ans + ' square centimetres', [(bodyL * bodyW + headBase * headH) + ' square centimetres', (bodyL * headBase) + ' square centimetres', (ans - bodyW) + ' square centimetres'],
        'Rectangular arrow body = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm²； Triangle arrow = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm²； Total area = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' square centimetres.',
        { mode: 'word', trap: 'After dividing the combinatorial polygon, forget about triangle 2' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(Listing word problems) From a sheet of length ' + L + ' cm, width ' + W + ' In the rectangular poster of cm, cut out an upper base ' + top + ' cm, bottom sole ' + bot + ' cm, height ' + W + ' cm\'s trapezoidal pattern. What is the total area of waste paper left after cutting, in square centimetres?',
        leftA + ' square centimetres', [trapA + ' square centimetres', (L * W - (top + bot) * W) + ' square centimetres', (leftA + 10) + ' square centimetres'],
        'Rectangular area = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²； Trapezoidal area = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm²； Rest = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' square centimetres.',
        { mode: 'word', trap: 'The question asks about leftover waste paper rather than cutting out trapeziums' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, 'What is the side length of a cubic block, and its volume is exactly 1 cubic centimetre (1 cm³)?',
        '1 cm', ['1 metre', '10 centimetres', '1 millimetre'],
        '1 cm × 1 cm × 1 cm = 1 cm³, so the side length is 1 cm³.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, 'What is the volume of a large cube container with a side length of 1 metre?',
        '1 cubic metre (1 m³)', ['1 square metre (1 m²)', '100 cubic centimetres (100 cm³)', '1000 cubic centimetres (1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³ (volume units are cubes, not squares).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['The space of a classroom', 'Cubic Metre (m³)', 'Cubic centimetre (cm³)', 'square metres (m²)', 'Centimetre (cm)'],
        ['The volume of a piece of eraser', 'Cubic centimetre (cm³)', 'Cubic Metre (m³)', 'Square centimetres (cm²)', 'millimetre (mm)'],
        ['The volume of a double-decker bus', 'Cubic Metre (m³)', 'Cubic centimetre (cm³)', 'square metres (m²)', 'kilometres (km)'],
        ['The volume of a carton of a paper drink carton', 'Cubic centimetre (cm³)', 'Cubic Metre (m³)', 'Square centimetres (cm²)', 'Metre (m)']
      ]);
      return H.mkQ(1, 'Measure "' + pack[0] + ' Which of the following units is most suitable to use?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Cubic metres (m³) for large spaces (classrooms, buses, containers); cubic centimetres (cm³) for small items (erasers, pencil cases, beverage containers).', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, 'A 3D is assembled from a small cube with a volume of 1 cm³: the bottom layer is included ' + l1 + ' grain, the upper layer is present ' + l2 + ' What is the volume of this solid in cm³?',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        'Layered Add-up: ' + l1 + ' + ' + l2 + ' = ' + tot + ' Grain = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, 'A three-layer solid made from 1 cm³ blocks, with each layer from bottom to top ' + l1 + ' grains, ' + l2 + ' Grain and grain ' + l3 + ' Grains, what is the total volume in cm³?',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        'Total volume = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' And ' + p[1] + ' Each used their own use ' + n + ' 1 cm³ building block, ' + p[0] + ' Built into a rectangular shape, ' + p[1] + ' Built into a staircase shape. Whose solid has the larger volume?',
        'Same size, all the same ' + n + ' cm³', [p[0] + ' The larger one', p[1] + ' The larger one', 'Cannot be compared to others'],
        'As long as the number of 1 cm³ blocks used is the same and there is no overlap, the volume remains regardless of how they are arranged ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, 'Build a rectangular prism with 1 cm³ blocks: place each row ' + r + ' grains, arranged in order ' + c + ' Each row is stacked in one layer, stacked together ' + h + ' Layer. What is the volume in cm³?',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        'Present on every floor ' + r + ' × ' + c + ' = ' + (r * c) + ' Grain in total ' + h + ' Layer = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, 'Each small cube block has a volume of 8 cm³, used as ' + n + ' What is the total volume of a solid formed by such bricks?',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        'Total volume = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, 'Existing ' + cur + ' For a 1 cm³ small cube, at least how many more cubes need to be added to form a side length ' + side + ' cm, a solid large cube?',
        need + ' grain', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' grain', full + ' grain', (need + 2) + ' grain'],
        'Side length ' + side + ' cm, cubes, are all required ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' Grain is still lacking ' + full + ' − ' + cur + ' = ' + need + ' grain.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, 'Three-dimensional armor ' + v1 + ' 1 cm³ block pieces, 3D made from ' + v2 + ' Pieces 1 cm³ building blocks are assembled. How many cm³ is B larger than A?',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'Difference = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, 'A solid prism with each layer consisting of ' + layer + ' 1 cm³ of bricks each, total in total ' + h + ' Layers, what is the total volume in cm³?',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        'Total volume = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, 'Which of the following describes the "volume" of an object?',
        'The size of the book occupying space', ['The size of the book cover', 'The total length of the four edges of the book cover', 'The weight of the book'],
        'The size of the space occupied by an object is called "volume"; surface size is the area, and the outer length is the perimeter.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' cubic metre (' + m3 + ' m³) is equal to how many cubic centimetres (cm³)? (Be careful, the progressive rate is not 100!) )',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm, so 1 m³ = 100 × 100 × 100 = 1,000,000 cm³; ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Cubic metres are mistaken for 100 or 1000 times cubic centimetres' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, 'A two-layer solid 3D is built from 1 cm³ blocks (without suspended blocks): the top layer is included ' + top + ' grain, and from above, the bottom layer is \'not covered by the top\' and is exposed ' + visibleBase + ' Granules. What is the total volume of this solid in cm³?',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        'Top floor ' + top + ' Hidden directly beneath the grain ' + top + ' The building blocks at the bottom of the layer! Therefore, the underlying layer is shared ' + visibleBase + ' + ' + top + ' = ' + base + ' grain, total volume = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Missing the hidden underlying blocks obscured by the upper layer' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, 'A 4×4 × ' + Hh + ' (unit: cm) rectangular block set, carving out a 2×2 × from top to bottom from the middle ' + Hh + ' square hole. What is the volume of the remaining blocks? cm³?',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        'Overall = 4 × 4 × ' + Hh + ' = ' + full + ' cm³； Hollow = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³； Rest = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Hollow penetration forgot to multiply the height layer' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, '3 solid steps made from 1 cm³ blocks: each step is wide ' + w + ' Grains: 1 grain high at level 1, 2 grains at level 2, and 3 grains at level 3. What is the total volume in cm³?',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        'Each lateral plate has 1 + 2 + 3 = 6 grains, with a total width ' + w + ' Plate, total volume = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Leak several internal support blocks for the steps' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, 'Comparing "0.5 cubic metres" and "50,000 cubic centimetres," which has a larger volume?',
        '0.5 cubic metres is larger', ['50,000 cubic centimetres is larger', 'Both are equally large', 'Cannot be compared to others'],
        '0.5 m³ = 0.5 × 1,000,000 = 500,000 cm³, which is 10 times 50,000 cm³!',
        { mode: 'mc', trap: 'Mistakenly believe that 1 m³ = 100,000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, 'Use ' + cnt + ' Small cubes with side lengths of 2 cm are joined together to form a solid. What is the total volume of this solid in cm³? (Be careful of the volume of each piece!) )',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        'Volume of cubes with side length of 2 cm = 2 × 2 × 2 = 8 cm³; Total volume = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'The cube\'s volume with a side length of 2 cm is miscalculated as 2 or 4 cm³' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(Word problems) Use side length ' + side + ' The cubic blocks of cm are stacked upward on a 2×2 grid baseboard, and the number of pieces stacked in each of the four tiles is ' + a + ' grains, ' + b + ' grains, ' + c + ' Grain and grain ' + d + ' Grain. What is the total volume of the entire solid in cubic centimetres?',
        ans + ' Cubic centimetres', [sum + ' Cubic centimetres', (sum * side) + ' Cubic centimetres', (ans + unitVol) + ' Cubic centimetres'],
        'Total number of grains = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' grain; Volume per grain = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³； Total volume = ' + sum + ' × ' + unitVol + ' = ' + ans + ' Cubic centimetres.',
        { mode: 'word', trap: 'Multi-stack and multiply by single grain volume' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(Word problems) Xiao Ming currently has ' + have + ' 1 cm³ of wood grains, want to buy additional wood grains to assemble into a solid 3 cm × 3 cm × 3 cm large cube. If each wood grain is sold ' + price.toFixed(1) + ' Yuan, what is the minimum amount he must pay?',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        'Large cubes require 3 × 3 × 3 = 27 pieces; You need to buy 27 - ' + have + ' = ' + need + ' grain; Cost = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' Yuan.',
        { mode: 'word', trap: 'Fill in the cube, calculate the difference, then multiply the unit price' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, 'See the diagram and calculate the volume of this cuboid:',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        'Cuboid volume = length × width × height = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, 'The side length of a cube gift box is ' + s + ' cm, what is its volume in cm³?',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        'Cube volume = side length × side length × side length = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³ (do not miscalculate surface area 6× side length ² or side length ×3!) )。',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, 'The base area of a rectangular water tank is ' + baseA + ' cm², height is ' + Hh + ' cm, what is its volume in cm³?',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        'Volume = base area × height = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, 'The volume of a cuboid wooden box is ' + vol + ' cm³, length is ' + L + ' cm, width is ' + W + ' cm, how tall is it in cm?',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        'Height = volume ÷ length ÷ width = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, 'The volume of a rectangular block is ' + vol + ' cm³, base area is ' + baseA + ' cm², what is its height in cm²?',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        'Height = volume ÷ base area = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, 'The volume of a cube is ' + vol + ' cm³, what is its side length in cm?',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        'Because ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ', so the side length of the cube is ' + s + ' cm (never divide volume by 3!) )。', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, 'A rectangular container is long ' + L + ' metres, width ' + W + ' metres, height ' + Hh + ' Metres, what is its volume in cubic metres?',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        'Volume = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, 'One rectangular prism ' + L + ' cm, width ' + W + ' cm, height ' + Hh + ' cm, find its volume:',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        'Volume = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, 'The area of one face of a cube is ' + faceA + ' cm², what is its volume in cm³?',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        'Because ' + s + ' × ' + s + ' = ' + faceA + ', so the side length is ' + s + ' cm； Volume = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, 'Cube has long edges of the armor ' + s + ' cm, rectangular prism length B ' + L + ' cm, width ' + W + ' cm, height ' + Hh + ' cm。 How much is the difference in volume between the two in cm³?',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'A = 6×6×6 = 216 cm³; B = 8×5×5 = 200 cm³; Difference = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'Take 2 pieces in length ' + L + ' cm, width ' + W + ' cm, height ' + Hh + ' What is the total volume of the same bricks in cm³ when assembled?',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        'Volume of a single block = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³； Two pieces in total ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, 'The base perimeter of a cube is ' + perim + ' cm, what is its volume in cm³?',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        'Side length = ' + perim + ' ÷ 4 = ' + s + ' cm； Volume = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, 'A rectangular box is internally long ' + L + ' cm, width ' + W + ' cm, height ' + Hh + ' cm, and the maximum length of the grains on each side ' + s + ' cm-cubed blocks? (Blocks cannot be cut)',
        exact + ' grain', [wrong + ' grain', (nx * ny) + ' grain', (exact + nx) + ' grain'],
        'One must round each side in a rounded manner: the length can be used ' + nx + ' Grain (1 cm remaining), wide enough to be placed ' + ny + ' Grain and high grains can be stored ' + nz + ' grains, maximum capacity ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' grains (cannot be divided by total volume!) )。',
        { mode: 'fill', trap: 'Assemble the cube-sized block and round it up one by one' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, 'If you extend the side length of a cube to the original value ' + k + ' multiple, how many times its volume will increase?',
        mult + ' Double', [k + ' Double', (k * k) + ' Double', (k * 6) + ' Double'],
        'New volume = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³ means the original ' + mult + ' Double!',
        { mode: 'mc', trap: 'Side length doubling volume is mistakenly thought to be multiplied by k' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'From one piece long ' + L + ' cm, width ' + W + ' cm, height ' + s + ' In a cuboid block of cm, cut out the largest cube, what is the volume of the remaining block in cm³?',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        'The maximum cube side length is limited by its shortest side ' + s + ' cm, volume = ' + s + '³ = ' + cube + ' cm³； Rest = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: 'The shortest side of the largest cube is taken as the length' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, 'A rectangular wooden column is long ' + L_m + ' metres, width ' + W_cm + ' centimetres, height ' + H_cm + ' Centimetres, what is its volume in cubic centimetres?',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' Metre = ' + Math.round(L_m * 100) + ' centimetres; volume = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'The cuboid has no unified units on its three sides' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'Take a piece as long ' + (L1 * scale) + ' cm, width ' + W1 + ' cm, height ' + H1 + ' cm, rectangular cuboid clay, twisted into a longer one ' + (L2 * scale) + ' cm, width ' + W2 + ' What is the height of a cuboid in cm, in cm?',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Volume unchanged = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³； New high = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Volume conservation pushes higher' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, 'A "lidless" rectangular thick wooden box, measured from the outside ' + L + ' cm, width ' + W + ' cm, height ' + Hh + ' cm, the wooden board is thick ' + t + ' cm。 What is the internal capacity of this wooden box in cm³?',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        'Interior length = ' + L + ' − 2 = ' + inL + ' cm, internal width = ' + W + ' − 2 = ' + inW + ' cm； Because it is "coverless," the inner height is only reduced by one layer of thickness at the bottom: ' + Hh + ' − 1 = ' + inH + ' cm； Capacity = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: 'The thick wooden box without a lid is only half as thick' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(Write the word problem) An L-shaped solid stone sculpture can be considered a long one ' + bigL + ' cm, width ' + bigW + ' cm, height ' + bigH + ' Cut off one length from the top side of the cm rectangular prism ' + cutL + ' cm, width ' + bigW + ' cm, height ' + cutH + ' cm. Find the volume of the stone carving:',
        ans + ' Cubic centimetres', [(bigL * bigW * bigH) + ' Cubic centimetres', (bigL * bigW * bigH + cutL * bigW * cutH) + ' Cubic centimetres', (ans - cutL * cutH) + ' Cubic centimetres'],
        'Filling method: large rectangular prism - truncate small cuboid = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' Cubic centimetres.',
        { mode: 'word', trap: 'Fill in and deduct the three-dimensional composite shape' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(Word problem) A rectangular prism with a square base truncates its height ' + dh + ' cm, it becomes exactly one side length ' + s + ' A cube in cm. What is the original volume of this cuboid in cubic centimetres?',
        origVol + ' Cubic centimetres', [(s * s * s) + ' Cubic centimetres', dVol + ' Cubic centimetres', (origVol + s * s) + ' Cubic centimetres'],
        'It turns out that the base of a cuboid has all edges ' + s + ' cm, original height = ' + s + ' + ' + dh + ' = ' + origH + ' cm； Original volume = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' Cubic centimetres.',
        { mode: 'word', trap: 'Restore the original height first, then calculate the original volume' });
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
      return H.mkQ(1, 'Observe the cube unfolded diagram (origami pattern) in the diagram, fold it into a cube, and then compare it with "' + letters[2] + ' Which side is the opposite one?',
        letters[4], [letters[0], letters[1], letters[3]],
        'and the row is separated by one grid from the opposite side:"' + letters[2] + '" and "' + letters[4] + '" Separated by "' + letters[3] + '", so they are opposite each other.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, 'Observe the cube origami pattern in the attached illustration. After folding into a cube, ' + nums[0] + ' Which side is the opposite one?',
        nums[5], [nums[1], nums[2], nums[4]],
        'In a 1-4-1 type unfolded diagram, the two faces located in the top row and bottom row (' + nums[0] + ' And ' + nums[5] + ') When folded, they must be opposite each other.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, 'How many faces, edges, and vertices does a cube have?',
        '6 faces, 12 edges, 8 vertices',
        ['6 faces, 8 edges, 12 vertices', '8 faces, 12 edges, 6 vertices', '6 faces, 12 edges, 6 vertices'],
        'The cube, like the cuboid, has 6 faces, 12 edges, and 8 vertices.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, 'Regarding the six faces of a rectangular prism, which of the following statements is "correct"?',
        'Up to 2 opposite faces can be squares, and the remaining 4 faces are rectangles',
        ['All 6 faces must be different rectangles', 'At most one face can be a square', 'There can be exactly 4 faces that are squares and 2 faces that are rectangles'],
        'A rectangular prism can have 6 faces that are all rectangular, or 2 opposite faces being squares and 4 faces identical rectangles; if 4 faces are squares, it must be a cube (6-sided perfect square).', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, 'Bend a side length with iron wire ' + s + ' For a cube frame with centimetres in centimetres, how many centimetres of wire are needed?',
        (s * 12) + ' Centimetres', [(s * 6) + ' Centimetres', (s * 8) + ' Centimetres', (s * 4) + ' Centimetres'],
        'The cube has 12 edges of equal length, with a total length = ' + s + ' × 12 = ' + (s * 12) + ' Centimetres.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'Build a long piece of straw and clay ' + L + ' cm, width ' + W + ' cm, height ' + Hh + ' For a cuboid frame in cm, what is the total length of all edges in cm?',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        'The cuboid has 4 edges each in length, width, and height: total length = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['A', 'B', 'Bing', 'D', 'Wu', 'Ji']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, 'Observe the attached 2-3-1 cube origami pattern. After folding into a cube, ' + ch[2] + ' Which side is the opposite one?',
        ch[4], [ch[0], ch[1], ch[3]],
        'The middle row features horizontal "' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + '" in the space, the intersection "' + ch[2] + '" and "' + ch[4] + '" They are opposite each other."',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['East', 'South', 'West', 'North', 'Up', 'Down']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, 'the diagram is a 2-2-2 echelon cubic unfolded diagram. After folding into a cube, ' + ch[0] + ' Which side is the opposite one?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Step-shaped correspondence by the Z-shaped ends: "' + ch[0] + '" Regarding "' + ch[3] + '", "' + ch[1] + '" Regarding "' + ch[4] + '", "' + ch[2] + '" Regarding "' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, 'Excluding rotation and flipping repetitions, how many different origami patterns (unfolded diagrams) are there in a single cube?',
        '11 types', ['6 types', '8 types', '12 types'],
        'There are 11 types of development diagrams for cubes: 1-4-1 (6 types), 2-3-1 (3 types), 2-2-2 (1 type), and 3-3 (1 type).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, 'One long ' + tot + ' A wire in cm is bent into a cube frame. What are the side lengths of this cube in cm?',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        'A cube has 12 edges, with side length = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, 'Regarding the relationship between cubes and rectangular prisms, which of the following statements is "correct"?',
        'A cube is a special type of cuboid', ['A cuboid is a special type of cube', 'A cube has more edges than a cuboid', 'A cube has fewer vertices than a cuboid'],
        'A cube satisfies all the conditions of a cuboid (6 right quadrilateral faces equal to each other), and its length = width = height, so the cube is a special cuboid.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, 'Make a long piece of bamboo stick ' + L + ' cm, width ' + W + ' cm, height ' + Hh + ' For a cuboid with centimetres, how many sticks are needed for each of the three lengths?',
        '4 branches each, total 12 branches', ['2 branches each, total 6 branches', '3 branches each, total 9 branches', '6 branches each, total 18 branches'],
        'The cuboid has three sets of parallel edges (length, width, height), each group has 4 edges, totaling 12 edges.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, 'The illustration consists of 6 equal squares. Can it be folded into a complete cube? Why?',
        'No, because the diagram shows 2×2 \'田字格\' (田字格) and overlaps',
        ['Yes, because there are exactly 6 squares', 'No, because one side is missing', 'Yes, folded 1 and 6 face each other'],
        'Any pattern appearing in the \'田字字(2×2)\', \'concave\' grid\', or \'5 in a row\' will inevitably have overlapping surfaces when folding and cannot be folded into a cube!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Identification of false development diagrams in the Tianzi pattern' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'The sum of the numbers on both sides of a standard die must be 7. Look at the diagram unfolding diagram, and on the side marked with "?" What number should be filled?',
        '6', ['1', '4', '2'],
        '"?" The character "1" is separated by one space horizontally, facing each other, so "?" = 7 − 1 = 6。',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: 'The sum of the opposite points is 7 inference' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, 'the diagram shows an unfolded diagram of a "lidless" cube paper box (cross-shaped with 5 slots). After folding, which side is the "bottom side" (no opposite side)?',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' Yes ' + ch[4] + '，' + ch[1] + ' Yes ' + ch[3] + ', located at the very center "' + ch[2] + '" There is no other side, only the bottom of an uncovered cardboard box!"',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Find the unique base of the uncovered cube' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, 'Use length ' + tot + ' The wire of cm forms a rectangular prism frame with known length ' + L + ' cm, width ' + W + ' cm, how tall is it in cm?',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        'One set (length + width + height) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm； High = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm (Most common mistake: forgetting to remove 4 first! )。',
        { mode: 'fill', trap: 'The total length of the rectangular prism is pushed higher, but the first step is to divide by 4' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'Hold one long ' + L + ' cm, width ' + W + ' cm, height ' + Hh + ' cm\'s rectangular gift box is tied with a cross-shaped ribbon (crosses on both the bottom and top), and a bow is used separately ' + bow + ' cm, how many cm of ribbon are needed?',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        'Cross tying is done through 2 lengths, 2 widths, and 4 heights! Total length = 2 × ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: 'The gift box is cross-tied with ribbons and passes through 4 times' });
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
      return H.mkQ(2, 'Observe the cube unfolded diagram in the attached figure. After folding into a cube, compare with "' + ch[0] + ' Which side is the opposite one?',
        ch[3], [ch[1], ch[2], ch[5]],
        'First, line up the opposite side: ' + ch[2] + ' Yes ' + ch[4] + ' ； Upper and lower wings: ' + ch[1] + ' Yes ' + ch[5] + ' ； The rest ' + ch[0] + ' and must answer ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Z-shaped turns to find the opposite side' });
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
      return H.mkQ(3, '(Write a word problem) Make a long one ' + pack[0] + ' cm, width ' + pack[1] + ' cm, height ' + pack[2] + ' The rectangular iron wire frame in cm is disassembled and re-bent with all the iron wire into a cube frame. What is the volume of this cube frame in cubic centimetres?',
        vol + ' Cubic centimetres', [(pack[0] * pack[1] * pack[2]) + ' Cubic centimetres', (tot) + ' Cubic centimetres', (s * s * 6) + ' Cubic centimetres'],
        'Total wire length = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm； Cube side length = ' + tot + ' ÷ 12 = ' + s + ' cm； Cube volume = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' Cubic centimetres.',
        { mode: 'word', trap: 'Edge length conservation (non-volume conservation) to find the new volume' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(Write word problems) Art and crafts class requires creating a long one ' + L + ' cm, width ' + W + ' cm, height ' + Hh + ' For a covered rectangular carton (excluding the retaining slot), how many square centimetres of cardstock are needed to cut out the unfolded view?',
        surf + ' square centimetres', [(L * W + W * Hh + L * Hh) + ' square centimetres', (L * W * Hh) + ' square centimetres', (surf - L * W) + ' square centimetres'],
        'Six faces are equal pairwise: area = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' square centimetres.',
        { mode: 'word', trap: 'The total area of the cuboid\'s unfolded diagram is omissionally multiplied by 2' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: 'Triangle', 4: 'Four corners', 5: 'Five cents', 6: 'Hexagonal', 7: 'Heptagon', 8: 'Star anise', 9: 'Nine corners', 10: 'Ten corners' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'A "' + PRISM_NAMES[n] + ' How many vertices does a "column" have?',
        (2 * n) + ' One', [(n + 1) + ' One', (3 * n) + ' One', (n + 2) + ' One'],
        'The upper and lower bases of an n-sided prism each have n vertices, totaling 2n = 2 × ' + n + ' = ' + (2 * n) + ' The apex.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'A "' + PRISM_NAMES[n] + ' How many edges does a column have?',
        (3 * n) + ' Strip', [(2 * n) + ' Strip', (n + 2) + ' Strip', (3 * n + 1) + ' Strip'],
        'The n-corner prism has n upper bases, n lower bases, and n lateral ridges, totaling 3n = 3 × ' + n + ' = ' + (3 * n) + ' Edge.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'A "' + PRISM_NAMES[n] + ' How many faces does the "pillar" have?',
        (n + 2) + ' One', [(n + 1) + ' One', (2 * n) + ' One', n + ' One'],
        'An n-corner prism has 2 bases + n faces = ' + n + ' + 2 = ' + (n + 2) + ' The face.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'A "' + PRISM_NAMES[n] + ' How many vertices does a "cone" have?',
        (n + 1) + ' One', [(2 * n) + ' One', n + ' One', (n + 2) + ' One'],
        'An n-corner pyramid has n vertices on the base + 1 cusp at the top = ' + n + ' + 1 = ' + (n + 1) + ' The apex.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'A "' + PRISM_NAMES[n] + ' How many edges does a "cone" have?',
        (2 * n) + ' Strip', [(3 * n) + ' Strip', (n + 1) + ' Strip', (2 * n + 1) + ' Strip'],
        'An n-corner pyramid has n base edges + n side edges = 2 × ' + n + ' = ' + (2 * n) + ' Edge.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'A "' + PRISM_NAMES[n] + ' How many faces does a "cone" have?',
        (n + 1) + ' One', [(n + 2) + ' One', (2 * n) + ' One', n + ' One'],
        'An n-corner pyramid has 1 base + n triangular sides = ' + n + ' + 1 = ' + (n + 1) + ' The face.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, 'What is the shape of all the "sides" of vertical square columns?',
        'Rectangle (or square)', ['Triangle', 'Trapezium', 'Circular'],
        'All sides of an upright prism are rectangles (in special cases, squares), while all sides of pyramids are triangular.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, 'What shape do all the "sides" of cones have?',
        'Triangle', ['Rectangle', 'Parallelogram', 'Pentagon'],
        'All sides of a conical converges into a single pointed top, so each side must be triangular.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'One corner column has a total of these ' + (n + 2) + ' What kind of angle is it?',
        PRISM_NAMES[n] + ' Pillar', [PRISM_NAMES[Math.min(10, n + 1)] + ' Pillar', PRISM_NAMES[n - 1] + ' Pillar', PRISM_NAMES[n] + ' Cone'],
        'Number of faces of the angle cylinder = n + 2, so the number of sides on the base = ' + (n + 2) + ' − 2 = ' + n + ', yes ' + PRISM_NAMES[n] + ' Pillar.', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'A single cone is in total ' + (2 * n) + ' What kind of cone is a ridge?',
        PRISM_NAMES[n] + ' Cone', [PRISM_NAMES[Math.min(10, n + 1)] + ' Cone', PRISM_NAMES[Math.max(3, n - 1)] + ' Cone', PRISM_NAMES[n] + ' Pillar'],
        'Number of pyramid edges = 2n, so the number of sides on the base = n ' + (2 * n) + ' ÷ 2 = ' + n + ', yes ' + PRISM_NAMES[n] + ' Cone.', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'One corner column has a total of these ' + (3 * n) + ' What polygon is the base of this corner prism?',
        n + ' Side', [(n + 2) + ' Side', (n - 1) + ' Side', (2 * n) + ' Side'],
        'Number of corners = 3n, number of sides on the base = ' + (3 * n) + ' ÷ 3 = ' + n + ', that is ' + n + ' Side.', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'One corner column has a total of these ' + (2 * n) + ' vertices, how many faces does it have in total?',
        (n + 2) + ' One', [(n + 1) + ' One', (2 * n) + ' One', (3 * n) + ' One'],
        'Vertex = 2n → n = ' + n + ' ； Number of faces = n + 2 = ' + (n + 2) + ' One.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, 'Which of the following solids has \'all faces (including the base)\' triangles?',
        'Triangular pyramid', ['Triangular prism', 'Square pyramid', 'Four-corner column'],
        'The base and all three sides of a triangular pyramid are triangles (a total of four triangular faces); The base of a quadrilateral pyramid is a quadrilateral, and the sides of a triangular prism are rectangles.',
        { mode: 'mc', trap: 'Confuse the faces of triangular prisms and pyramids' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, 'Which of the following numbers is "impossible" to represent the total number of edges of any corner prism?',
        bad + ' Strip', ['12 items', '15 items', '18 items'],
        'The total number of edges of any n-sided prism is 3n, which must be a multiple of 3, and ' + bad + ' It cannot be divided by 3!',
        { mode: 'mc', trap: 'The number of edges of a corner prism must be a multiple of 3' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'A solid figure has ' + v + ' The face is harmonious ' + v + ' vertices (the number of faces equals the number of vertices). What kind of solid is this?',
        PRISM_NAMES[v - 1] + ' Cone', [PRISM_NAMES[v] + ' Cone', PRISM_NAMES[v - 2] + ' Pillar', PRISM_NAMES[v - 1] + ' Pillar'],
        'Only the number of faces (n+1) of a pyramid equals the number of vertices (n+1)! n = ' + v + ' − 1 = ' + (v - 1) + ', so it is ' + PRISM_NAMES[v - 1] + ' Cone.',
        { mode: 'mc', trap: 'The number of cones equals the number of vertices (minus 1 gives the base).' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? 'Pillar' : 'Cone');
      return H.mkQ(2, 'In the craft class, use a putty ball as the top and bamboo skewers as the edges to make a "' + name + '" Frame," how many pieces of clay balls and bamboo skewers are needed in total?',
        (balls + sticks) + ' Piece', [sticks + ' Piece', balls + ' Piece', (balls + sticks + n) + ' Piece'],
        name + ' Requires a putty ball (vertex) ' + balls + ' Grain + bamboo skewer (ridge) ' + sticks + ' Branch = ' + (balls + sticks) + ' Piece.',
        { mode: 'fill', trap: 'Asked about the total number of clay balls and bamboo skewers' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'A corner prism has more edges than its vertices ' + n + ', how many faces does this corner prism have?',
        (n + 2) + ' One', [(n + 1) + ' One', (2 * n) + ' One', n + ' One'],
        'Number of prism edges - number of vertices = 3n - 2n = n, so n = ' + n + '(' + PRISM_NAMES[n] + ' Columns), number of faces = ' + n + ' + 2 = ' + (n + 2) + ' Someone!',
        { mode: 'fill', trap: 'From the edge apex difference, we deduce the number of sides on the base and then find the number of faces' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, 'One ' + PRISM_NAMES[n] + ' Pillar and one ' + PRISM_NAMES[n] + ' How many differences are there in the \'total number of edges\' of a cone on?',
        n + ' Strip', [(n + 1) + ' Strip', (2 * n) + ' Strip', (n - 1) + ' Strip'],
        PRISM_NAMES[n] + ' The pillars are ' + (3 * n) + ' with ridges and ridges, ' + PRISM_NAMES[n] + ' There are spikes ' + (2 * n) + ' Ridges and ridges, differences between them ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' Strip.',
        { mode: 'fill', trap: 'Confuse the formula for the number of pyramid edges of the cylinder' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(Word problem) The total number of vertices, edges, and faces of a corner prism is the sum of the total number ' + tot + ' 。 How many angles is this solid? How many edges does it have?',
        PRISM_NAMES[n] + ' Pillar, ' + (3 * n) + ' Edge',
        [PRISM_NAMES[n + 1] + ' Pillar, ' + (3 * (n + 1)) + ' Edge', PRISM_NAMES[n - 1] + ' Pillar, ' + (3 * (n - 1)) + ' Edge', PRISM_NAMES[n] + ' Awl, ' + (2 * n) + ' Edge'],
        'Prism top + edge + face = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' column), number of edges = 3 × ' + n + ' = ' + (3 * n) + ' Strip.',
        { mode: 'word', trap: 'Use 6n+2 reverse pushing bars' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(Listing word problems) Take one ' + PRISM_NAMES[n] + ' The base of the cone fits perfectly into an equal-bottom structure ' + PRISM_NAMES[n] + ' On the top surface of the column, a small tower is formed. How many faces are there exposed on this small tower? How many ridges are there in total?',
        faces + ' The face, ' + edges + ' Edge',
        [(2 * n + 3) + ' The face, ' + (5 * n) + ' Edge', (2 * n + 1) + ' The face, ' + (5 * n) + ' Edge', (2 * n + 2) + ' The face, ' + edges + ' Edge'],
        'After mating, hide the two overlapping surfaces: number of faces = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' individual; overlapping ' + n + ' The bottom edge of the strip is calculated only once: number of edges = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' Strip.',
        { mode: 'word', trap: 'For three-dimensional fitting, hidden faces and overlapping edges must be removed' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['North', 'Northeast', 'The East', 'Southeast direction', 'South', 'Southwest', 'West', 'Northwest'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' Originally, it was oriented towards "' + DIRS8[start] + ' After turning 90° clockwise, which direction are you facing now?',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        'Each square adjacent in eight directions is 45°; turning 90° clockwise equals turning 2 squares: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' Originally, it was oriented towards "' + DIRS8[start] + ' After turning 90° counterclockwise, which direction are you now facing?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        'Turning 90° counterclockwise means reversing 2 steps: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' Originally, it was oriented towards "' + DIRS8[start] + ' After turning 45° clockwise, which direction do you now face?',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        'Every 45° rotation equals 1 rotation, from ' + DIRS8[start] + ' Turn clockwise one square yes ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' Originally, it was oriented towards "' + DIRS8[start] + ' After turning 45° counterclockwise, which direction are you now facing?',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'Turning 45° counterclockwise means reversing 1 position: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' Originally, it was oriented towards "' + DIRS8[start] + ' After turning 135° clockwise, which direction are you now facing?',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3 units, from ' + DIRS8[start] + ' Arrive clockwise by 3 squares ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' Originally, it was oriented towards "' + DIRS8[start] + ' After turning 135° counterclockwise, which direction do you now face?',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° equals 3 units, from ' + DIRS8[start] + ' Arrive counterclockwise by 3 squares ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, 'The compass hand originally pointed to "' + DIRS8[start] + '"", after rotating 180° (half a turn), which direction will it point to?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        'Turning 180° means turning 4 stops, which points exactly to the opposite direction ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, 'and "' + DIRS8[start] + ' Which direction is completely opposite?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        'East to West, South to North, hence ' + DIRS8[start] + ' The opposite direction is ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + ' Facing "' + DIRS8[start] + ' After turning three right angles (270°) clockwise, which direction do you now face?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        'Turning 270° clockwise (6 slots) is equivalent to turning 90° counterclockwise (2 slots), resulting in facing ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, 'By "' + DIRS8[start] + ' Turn clockwise to "' + DIRS8[end] + '"", how many degrees have you rotated in total?',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        'From ' + DIRS8[start] + ' Clockwise ' + DIRS8[end] + ' passing through in total ' + steps + ' Grid: ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + ' Facing "' + DIRS8[start] + '" Standing up, I heard the voice of "Xiang."' + (right ? 'Right' : 'Left') + ' After the "turn" command (turn 90°), which side are you facing now?',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        'Turn right = turn 90° clockwise; Turn left = turn 90° counterclockwise, so turn around ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'The robot originally faced "' + DIRS8[start] + ' After rotating 225° clockwise, which direction are you now facing?',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5 units, from ' + DIRS8[start] + ' Arrive clockwise by 5 squares ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, 'On the map, ' + pl[0] + ' Yes ' + pl[1] + '"' + DIRS8[d] + '"。 So, ' + pl[1] + ' Yes ' + pl[0] + ' Which direction should you go in?',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        'The observation center is organized by "' + pl[1] + '" replaced with "' + pl[0] + '", the direction must be completely opposite: ' + DIRS8[d] + ' The opposite is ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: 'The reference points must be reversed in direction' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' Turned clockwise ' + deg + ' ° afterward, now facing "' + DIRS8[end] + '"。 May I ask which direction he was "originally" facing?',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'To find the original direction, you must "reverse the direction": from ' + DIRS8[end] + ' Counterclockwise ' + deg + '°(' + steps + ' Grid), return to ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: 'Reverse the original direction but mistakenly turn forward again' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' Originally, it was oriented towards "' + DIRS8[start] + '", first turn clockwise ' + (s1 * 45) + ' °, then turn counterclockwise ' + (s2 * 45) + ' °。 Which direction did he ultimately face?',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        'Net turn = clockwise ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = Clockwise ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' Arrived ' + DIRS8[end] + '。',
        { mode: 'mc', trap: 'Forward and reverse offsets mistakenly add up' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['Right side', 'South', 'North', 'West', 'The East'],
        ['Below', 'West', 'The East', 'South', 'North']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === 'Right side'
        ? 'On a special directional map, "North" points to the [right] on the paper. So which direction does the 【Bottom】 on the paper represent?'
        : 'On a special directional map, \'north\' points to the [down] on the paper. So which direction does the [right] on the paper represent?';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        'Calculate clockwise according to the "North → East → South → West": if North is on the right, then East is below, South is on the left... Wait! Check carefully!',
        { mode: 'mc', trap: 'Non-standard northern map direction projection' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, 'The weather vane originally pointed to "' + DIRS8[start] + '", it turned counterclockwise ' + deg + ' °, which direction does it point to?',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'Counterclockwise ' + deg + '°(' + steps + ' Grid) = Clockwise ' + (360 - deg) + '°(' + (8 - steps) + ' lattice), pointing to ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: 'Turn at a large angle counterclockwise' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, 'It must be started from "' + DIRS8[start] + '" redirected to "' + DIRS8[end] + '", how do you turn the "fewest" degree?',
        'Counterclockwise ' + deg + '°', ['Clockwise ' + deg + '°', 'Clockwise ' + (360 - deg) + '°', 'Counterclockwise ' + (360 - deg) + '°'],
        'From ' + DIRS8[start] + ' Counterclockwise only ' + Math.abs(steps) + ' Grid (' + deg + ' °), and clockwise ' + (360 - deg) + ' ° Less!',
        { mode: 'mc', trap: 'The smallest angle must be chosen rather than the major clockwise angle' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(Word problem) Xiao Ming is ' + pl[0] + ' Setting out, first head to "' + DIRS8[d1] + '" Walked over."' + pl[1] + ', then proceed to "' + DIRS8[d2] + '" Walked over."' + pl[2] + ' 。 If he follows the same path ' + pl[2] + ' Return ' + pl[0] + ', which side should you go in first? ' + pl[1] + ', which side will you return to? ' + pl[0] + '?',
        'Facing first ' + DIRS8[r2] + ', and then again ' + DIRS8[r1],
        ['Facing first ' + DIRS8[r1] + ', and then again ' + DIRS8[r2], 'Facing first ' + DIRS8[d2] + ', and then again ' + DIRS8[d1], 'Facing first ' + DIRS8[d1] + ', and then again ' + DIRS8[d2]],
        'Returning along the original route not only requires each segment to take the opposite direction, but also reverses the sequence: ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), again ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: 'The return route is reversed in the direction and reversed' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['Go 2 blocks north, then 2 blocks east', 'Northeast', 'Northwest', 'Southeast direction', 'Southwest'],
        ['Go 3 blocks south, then 3 blocks west', 'Southwest', 'Southeast direction', 'Northwest', 'Northeast'],
        ['Go 2 blocks north, then 2 blocks west', 'Northwest', 'Northeast', 'Southwest', 'Southeast direction'],
        ['Go 2 blocks south then 2 blocks east', 'Southeast direction', 'Southwest', 'Northeast', 'Northwest']
      ]);
      return H.mkQ(3, '(Word problem) On graph paper, ' + name + ' Start from the starting point O, first ' + pack[0] + ' Arrive at the endpoint P. May I ask in which direction of the endpoint P is at the start point O? (Please write the direction in which the starting point O looks toward the end point P)',
        pack[1], [pack[2], pack[3], pack[4]],
        'The number of grids heading north/south is equal to that of going east/west, so the combined 45° diagonal direction is as follows: the endpoint P is at the starting point O ' + pack[1] + '。',
        { mode: 'mc', trap: 'Distinguishing between "P in the direction of O" and "O in the direction of P"' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['Right side', 'Below', 'The East', 'South', 'West', 'North'],
      ['Right side', 'On the left', 'South', 'The East', 'West', 'North'],
      ['Below', 'Right side', 'West', 'The East', 'South', 'North'],
      ['On the left', 'Upstairs', 'The East', 'West', 'South', 'North']
    ]);
    return H.mkQ(2, 'On a rotating map, the direction markers show "North" pointing to the 【 ' + pack[0] + ' 】。 Arranged clockwise according to the pattern of \'north→ east→ south→ west\', the paper [' + pack[1] + '] Which direction does it represent?',
      pack[2], [pack[3], pack[4], pack[5]],
      'Pair the compass clockwise (North→ East→ South→ West): when pointing north ' + pack[0] + ' At that time, ' + pack[1] + ' It must be done ' + pack[2] + '!',
      { mode: 'mc', trap: 'Non-standard Upper North maps are paired clockwise' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['Choir', 'Basketball team', 'Coding class', 'Painting class', 'Track team', 'Swim team'], 3);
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
    var svg = H.SVG5.compBar(cats, 'Boys', v1, 'Girls', v2, 50, 10, 'Number of people');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'According to the composite rod diagram in the attached figure, participate in the ' + d.cats[idx] + ' How many boys are there?',
        d.v1[idx] + ' People', [d.v2[idx] + ' People', (d.v1[idx] + d.v2[idx]) + ' People', (d.v1[idx] + 5) + ' People'],
        'Looking at the legend, the blue bar represents a boy, ' + d.cats[idx] + ' Blue rod alignment ' + d.v1[idx] + ' People.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'According to the composite rod diagram in the attached figure, participate in the ' + d.cats[idx] + ' How many girls are there?',
        d.v2[idx] + ' People', [d.v1[idx] + ' People', (d.v1[idx] + d.v2[idx]) + ' People', (d.v2[idx] + 5) + ' People'],
        'Looking at the illustration, the red bar represents a girl, ' + d.cats[idx] + ' Red rod height alignment ' + d.v2[idx] + ' People.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, 'According to the composite rod diagram in the attached figure, participate in the ' + d.cats[idx] + ' How many boys and girls are there in total?',
        sum + ' People', [Math.abs(d.v1[idx] - d.v2[idx]) + ' People', d.v1[idx] + ' People', (sum + 10) + ' People'],
        d.cats[idx] + ' Total = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' People.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, 'According to the composite rod diagram in the attached figure, "' + d.cats[idx] + ' How many boys and girls are different from the number of boys in ""',
        diff + ' People', [(d.v1[idx] + d.v2[idx]) + ' People', (diff + 5) + ' People', Math.max(d.v1[idx], d.v2[idx]) + ' People'],
        'Difference = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' People.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'According to the attached chart, how many male students are there in total across the three interest classes?',
        s1 + ' People', [s2 + ' People', (s1 + s2) + ' People', (s1 + 10) + ' People'],
        'The sum of the boys in the three classes = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' People.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'According to the attached chart, how many female students are there in total across the three interest classes?',
        s2 + ' People', [s1 + ' People', (s1 + s2) + ' People', (s2 + 10) + ' People'],
        'The sum of the girls in the three classes = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' People.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['Monday', 'Tuesday', 'Wednesday'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, 'Observing the composite bar chart in the attached figure, how many borrowed books does each "1 large cell" on the vertical axis represent?',
        step + ' Original', [(step * 2) + ' Original', (step / 2) + ' Original', (step * 5) + ' Original'],
        'Watch the vertical axis jump from 0 to adjacent scales ' + step + ', so each large grid represents ' + step + ' Original.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Chinese books', v1, 'English books', v2, step * 5, step, 'Principal number') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, 'According to the attached image, which interest class has the largest number of male students?',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], 'Three equal amounts'],
        'Comparing the three blue sticks, the highest is the one ' + cats[bestIdx] + ' (45 people).',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Boys', vals, 'Girls', v2, 50, 10, 'Number of people') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, 'According to the attached chart, which interest class has the largest total enrollment?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Three equal amounts'],
        c2[bestIdx] + ' Shared ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75 people, the most in Group 3.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Boys', a2, 'Girls', b2, 50, 10, 'Number of people') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, 'According to the attached chart, ' + cats[0] + ' Compared to the boys ' + cats[1] + ' How many boys are there?',
        '20 people', ['15 people', '10 people', '70 people'],
        cats[0] + ' 45 boys - ' + cats[1] + ' 25 boys = 20.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Boys', v1, 'Girls', v2, 50, 10, 'Number of people') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, 'According to the attached chart, how many male and female students participated in the three interest classes in total?',
        tot + ' Person-times', [s1 + ' Person-times', (tot - s1) + ' Person-times', (tot + 10) + ' Person-times'],
        'Boys share ' + s1 + ' + Shared by the girls ' + (tot - s1) + ' = ' + tot + ' Person-times.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'In statistics, what are the main advantages of using a "compound bar chart" (two bars side by side) compared to a single bar chart?',
        'It can simultaneously compare the differences between two sets of related data within the same category',
        ['It can show the continuous trend of temperature changes throughout the day', 'It can accurately display the central angle of each part in the total', 'You don\'t need to draw vertical axis scales'],
        'Composite bar charts are suitable for comparing two data sets side by side (e.g. boy vs girl, first semester vs second semester); Line charts for continuous changes, and pie charts for proportions.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, 'According to the attached chart, which interest class has the largest difference in student numbers between boys and girls?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'The gap between the three groups is the same'],
        c2[bestIdx] + ' There are 45 boys and 20 girls, a difference of 25 people, which is the largest gap among the three groups (don\'t just look at the best!). )。',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Boys', a2, 'Girls', b2, 50, 10, 'Number of people'), trap: 'The difference is the most common, and the total number of mistakes is the highest' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, 'According to the attached chart, which interest class has the closest number of boys and girls to the students?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'No difference'],
        c2[bestIdx] + ' The difference between men and women is only 35 - 30 = 5 people, with the two poles closest in height.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Boys', a2, 'Girls', b2, 50, 10, 'Number of people'), trap: 'The closest is the smallest height difference' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['Class 4A', 'Class 4B', 'Class 4C'], ['Class 5A', 'Class 5B', 'Class 5C'], ['Group A', 'Group B', 'Group C']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, 'According to the attached chart, how many more boys are there in Group 3 than the total number of girls?',
        diff + ' People', [(diff - 5) + ' People', (diff + 10) + ' People', (s1 + s2) + ' People'],
        'Boys share ' + v1.join('+') + ' = ' + s1 + ' People; Girls share it ' + v2.join('+') + ' = ' + s2 + ' People; Many ' + s1 + ' − ' + s2 + ' = ' + diff + ' People.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, 'Boys', v1, 'Girls', v2, 50, 10, 'Number of people'), trap: 'The total comparison of the entire map is easily reduced by one group' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['Apple', 'Orange', 'Sydney'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['Apple', 'Fragrant mango', 'Watermelon'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['Grapes', 'Orange', 'Strawberries'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, 'The attached image shows a composite bar chart of fruit shop sales in the morning and afternoon. All day "' + set[0][idx] + ' What percentage of the total sales of these three fruits make up the total daily sales of these three fruits? (Approximate to the simplest)',
        set[4], set[5],
        'All day ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' Number; Total = ' + tot + ' Individual; occupying ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], 'Morning', set[1], 'Afternoon', set[2], 40, 10, 'The number'), trap: 'I forgot to add up the morning and afternoon sessions before making a summary' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['January', 'February', 'March'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, 'The attached image shows notebooks from the stationery store from January to March (each copy). ' + p1 + ' Yuan) and folders (each ' + p2 + ' Yuan) sales. ' + cats[mIdx] + ' How much did the two stationery sets charge together?',
        rev + ' Yuan', [((v1[mIdx] + v2[mIdx]) * p1) + ' Yuan', ((v1[mIdx] + v2[mIdx]) * p2) + ' Yuan', (rev + 50) + ' Yuan'],
        cats[mIdx] + ' Notebook ' + v1[mIdx] + ' This × ' + p1 + ' Yuan = ' + (v1[mIdx] * p1) + ' yuan; folder ' + v2[mIdx] + ' The × ' + p2 + ' Yuan = ' + (v2[mIdx] * p2) + ' Yuan; Together ' + rev + ' (Note the price differences!) )。',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Notebook', v1, 'Folder', v2, 40, 10, 'Quantity'), trap: 'The unit prices of the two sticks are different, so do not add them up and then multiply' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['Mathematics', 'Science group', 'Art group', 'Music group', 'Drama group'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, 'According to the attached chart, how many groups have more girls than boys? How many girls are there in total in these groups?',
        '2 groups, in total ' + sumF + ' People', ['1 group, total ' + c + ' People', '2 groups, in total ' + (a + b + c) + ' People', '3 groups, in total ' + (a + b + c) + ' People'],
        'There are more girls than boys ' + cats[1] + '(' + b + '＞' + v1[1] + ') and ' + cats[2] + '(' + c + '＞' + v1[2] + '), a total of 2 groups; Female students total ' + b + ' + ' + c + ' = ' + sumF + ' People.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Boys', v1, 'Girls', v2, 50, 10, 'Number of people'), trap: 'After filtering the criteria, only matching groups are added' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['Season 1', 'Season 2', 'Season 3'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(Write the word problems) The attached chart shows the bicycle sales for Branch A and Store B for the first three quarters. How many more units per quarter is Store B\'s average sales each quarter compared to Store A?',
        dAvg + ' vehicles', [(dAvg * 3) + ' vehicles', (dAvg * 2) + ' vehicles', (baseA + dAvg) + ' vehicles'],
        'Total sales volume of Store A = ' + v1.join('+') + ' = ' + s1 + ' vehicles, average ' + baseA + ' vehicles; Total sales volume of Store B = ' + v2.join('+') + ' = ' + s2 + ' vehicles, average ' + (baseA + dAvg) + ' vehicle; difference = ' + dAvg + ' vehicles.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Jia Dian', v1, 'Shop B', v2, 50, 10, 'Sales (units)'), trap: 'Forgetting to divide by season 3 and incorrectly answering the total difference ' + (dAvg * 3) + ' vehicles' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(Word problems) the diagram shows the number of boys and girls participating in sports days in Grade 3. The school expects that including Grade 3, all boys will have a total of these students ' + target + ' How many boys are participating in Grade 3? (Be careful not to add the wrong number of girls!) )',
        need + ' Name', [Math.abs(target - s2) + ' Name', (need + 10) + ' Name', (need + 5) + ' Name'],
        'Senior boys total = ' + v1.join(' + ') + ' = ' + s1 + ' Name; Third grade boy = ' + target + ' − ' + s1 + ' = ' + need + ' Name.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Boys', v1, 'Girls', v2, 50, 10, 'Number of people'), trap: 'The chart contains data that disrupts female data' });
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
  B["P5"] = B["P5"] || {};
  var ADDON = {"MATH-P5-01-LARGENUM":[[1,"Write \"600 741 000\" in words: ______","six hundred million, seven hundred and forty-one thousand",[],"Group the digits in threes from the right: 600 | 741 | 000 -> six hundred million, seven hundred and forty-one thousand (trailing zeros are not read). | Marking guideline: 0 marks if any place-value word is omitted or trailing zeros are wrongly added.","fill","Reading multi-digit numbers with multiple zeros between millions and thousands",null],[1,"Write \"four hundred million, twenty-eight thousand, three hundred\" in Arabic numerals: ______","400 028 300 (or 400028300)",[],"Millions period: 400, thousands period: 028, ones period: 300, combined as 400 028 300. | Marking guideline: 0 marks if any zero placeholder is omitted.","fill","Converting number words to Arabic numerals with zero placeholders",null],[1,"Write \"twenty million, sixty-seven thousand and four\" in Arabic numerals: ______","20 067 004 (or 20067004)",[],"Millions period: 20, thousands period: 067, ones period: 004, written as 20 067 004. | Marking guideline: Award mark for the correct numeral.","fill","Internal zeros in both thousands and ones periods",null],[1,"Which of the following numbers has 4 in the ten millions place and 3 in the ten thousands place?","45 039 000",["4 930 000","38 740 000","4 238 000"],"45 039 000 is an 8-digit number with 4 in the ten millions place, 5 in the millions place, 0 in the hundred thousands place, and 3 in the ten thousands place; 4 930 000 and 4 238 000 are only 7-digit numbers (highest place is millions). | Marking guideline: Award mark for choosing 45 039 000.","mc","Double place-value check on ten millions and ten thousands",null],[1,"(a) Round 84 783 324 to the nearest million: ______; (b) Round 217 763 to the nearest ten thousand: ______.","(a) 85 000 000; (b) 220 000",[],"(a) The hundred thousands digit is 7 >= 5, so round up to 85 000 000; (b) The thousands digit is 7 >= 5, so round up to 220 000. | Marking guideline: 1 mark per blank; do not omit the trailing zeros.","fill","Rounding multi-digit numbers to the nearest ten thousand and million",null],[1,"Fill in the blanks according to the pattern (all must be correct for marks): 388 000 -> 389 000 -> ______ -> ______ -> 392 000","390 000, 391 000",[],"Count on by 1000 each time, carrying over across the ten thousands place from 389 000 to 390 000 and 391 000. | Marking guideline: All answers must be correct for marks.","fill","Counting on by 1000 across a ten-thousand boundary",null],[1,"Write the \"smallest 7-digit odd number\" in words: ______","one million and one",[],"The smallest 7-digit number is 1 000 000 (even); adding 1 gives the smallest 7-digit odd number 1 000 001, read as \"one million and one\". | Marking guideline: 0 marks for answering \"one million\" (even).","fill","Writing the smallest 7-digit odd number in words",null],[2,"Select 7 cards from the following 8 number cards \"5, 8, 4, 7, 1, 3, 2, 9\" to form the largest 7-digit odd number: ______","9 875 431",[],"To maximise the 7-digit number, place the largest digits 9, 8, 7, 5, 4, 3 in the first six places (discarding the even digit 2) and put the smallest odd digit 1 in the units place, giving 9 875 431 (which is larger than 9 875 423 obtained by discarding 1!). | Marking guideline: Common mistake: habitually discarding the smallest digit 1 to get 9 875 423 (missing that discarding 2 allows 3 in the tens place), 0 marks.","fill","Choosing 7 of 8 cards to form the largest 7-digit odd number",null],[2,"What is the smallest number that must be added to \"9 999 997\" to make an 8-digit odd number? ______","4",[],"The smallest 8-digit number is 10 000 000 (even), so the smallest 8-digit odd number is 10 000 001; 10 000 001 - 9 999 997 = 4. | Marking guideline: Easy to miss \"odd\" and answer 3 (giving even 10 000 000), 0 marks!","fill","Double trap: carrying over to an 8-digit \"odd\" number",null],[2,"Look closely at the 6-column abacus (showing 235 904). In this number, the value represented by the ten thousands digit is ______ times the value represented by the thousands digit.","6",[],"The \"3\" in the ten thousands place stands for 30 000, and the \"5\" in the thousands place stands for 5000; 30 000 ÷ 5000 = 6 times! | Marking guideline: Many students rote-memorise \"adjacent places differ by 10 times\" and wrongly answer 10, 0 marks!","fill","Ratio of values of ten thousands digit to thousands digit (30000 ÷ 5000 = 6, not 10!)",{"kind":"abacus_6col","columns":["HTh","TTh","Th","H","T","U"],"beads":[2,3,5,9,0,4]}],[2,"Company A's expenditure last year was $635 694. When rounded to the nearest \"thousand\", Company A and Company B had the exact same expenditure. Which of the following could be Company B's actual expenditure?","$636 423",["$635 204","$636 647","$634 780"],"Rounding Company A's $635 694 to the nearest thousand gives $636 000. Checking each option: $635 204 -> $635 000, $636 647 -> $637 000, $636 423 -> $636 000, $634 780 -> $635 000. | Marking guideline: Award mark for choosing $636 423.","mc","Deducing actual value from identical rounded value to the nearest thousand",null],[3,"Arrange the following four numbers from the largest to the smallest (write the letters; all must be correct for marks):\nA. two hundred and forty million and nine   B. the smallest 9-digit odd number   C. 231 500 000   D. ninety-eight million","A > C > B > D",[],"Convert to Arabic numerals to compare: A = 240 000 009, B = 100 000 001, C = 231 500 000, D = 98 000 000; therefore A > C > B > D. | Marking guideline: All must be correct; students often mistakenly rank ninety-eight million (8 digits) ahead of the smallest 9-digit odd number.","fill","Ordering mixed number words, Arabic numerals and verbal definitions (all-or-nothing)",null],[2,"Given that a positive whole number K has exactly 3 factors, namely 1, 5 and K, then K = ______.","25",[],"Having only one factor (5) besides 1 and itself means K = 5 × 5 = 25 (its 3 factors are 1, 5 and 25). | Marking guideline: Award mark for the correct answer.","fill","Factor review: a number with exactly 3 factors must be the square of a prime",null]],"MATH-P5-02-FRACADD":[[1,"3 7/9 + 5 1/4 + 1/2 = ? (Give your answer in its simplest form)","9 19/36",[],"Find the common denominator 36: 3 28/36 + 5 9/36 + 18/36 = 8 55/36 = 9 19/36. | Marking guideline: Answer must be reduced to a mixed number in its lowest terms.","fill","Adding mixed numbers with different denominators and simplifying",null],[1,"7 - 2 5/7 - 1/6 = ?","4 5/42",[],"Combine the two subtrahends first: 2 30/42 + 7/42 = 2 37/42; 7 - 2 37/42 = 6 42/42 - 2 37/42 = 4 5/42. | Marking guideline: Award mark for the correct answer.","fill","Subtracting two unlike fractions consecutively from a whole number",null],[1,"11 1/4 - 8 3/8 + 5 1/2 = ?","8 3/8",[],"Convert to denominator 8: 11 2/8 - 8 3/8 + 5 4/8 = (11 - 8 + 5) + (2 - 3 + 4)/8 = 8 3/8. | Marking guideline: Award mark for the correct answer.","fill","Mixed addition and subtraction of unlike mixed numbers with regrouping",null],[1,"Among 3 9/11, 2 1/2 and 2 3/8, the smallest fraction is ______.","2 3/8",[],"Compare the whole-number parts first: 3 9/11 is the largest; next compare 1/2 (= 4/8) and 3/8: 3/8 is smaller, so 2 3/8 is the smallest. | Marking guideline: Award mark for the correct answer.","fill","Comparing the sizes of three mixed numbers",null],[1,"Elder brother takes part in a 42 km marathon. He runs 15 5/6 km to the first water station, and then runs another 7 3/4 km to the second water station. How many km of the race are left?","18 5/12 km",[],"Remaining distance: 42 - 15 5/6 - 7 3/4 = 42 - (15 10/12 + 7 9/12) = 42 - 23 7/12 = 18 5/12 (km)\nAnswer: There are 18 5/12 km of the race left. | Marking guideline: Full equation, steps, simplified answer and concluding statement required.","word","Word problem finding remaining distance in km by subtraction",null]],"MATH-P5-03-FRACMUL":[[1,"6 2/9 × 1 3/8 = ? (Give your answer in its simplest form)","8 5/9",[],"Convert to improper fractions: (56/9) × (11/8) = (7/9) × (11/1) = 77/9 = 8 5/9. | Marking guideline: Common error: multiplying whole parts and fraction parts separately (writing 6×1 + 2/9×3/8), 0 marks!","fill","Multiplying mixed numbers by converting to improper fractions and cross-cancelling",null],[1,"5/12 × (3 - 1 1/5) = ? (Give your answer in its simplest form)","3/4",[],"Inside brackets: 3 - 1 1/5 = 1 4/5 = 9/5; 5/12 × 9/5 = 9/12 = 3/4. | Marking guideline: Deduct marks if not reduced to lowest terms (writing 9/12).","fill","Evaluating brackets before multiplying fractions",null],[2,"A novel consists of Book 1 and Book 2. Book 1 has 240 pages, and Book 2 has 1 1/15 times as many pages as Book 1. How many pages do the two books have \"altogether\"?","496 pages",[],"Total pages: 240 + 240 × 1 1/15 = 240 + 256 = 496 (pages) (or 240 × (1 + 1 1/15) = 496 pages)\nAnswer: The two books have 496 pages altogether. | Marking guideline: Finding only Book 2 (256 pages) and forgetting to add Book 1 (240 pages) results in a wrong horizontal expression and 0 marks.","word","Book 2 is 1 1/15 times Book 1; finding total pages of both books",null],[2,"Each carton of lemon tea has 250 mL. A bottle of lemon tea has \"9/10 more\" capacity than a carton (i.e. 9/10 of a carton's capacity more). A bottle of lemon tea has ______ mL.","475",[],"250 × (1 + 9/10) = 250 × (19/10) = 475 mL (or 250 + 250 × 9/10 = 250 + 225 = 475 mL). | Marking guideline: Do not wrongly calculate 250 + 9/10 = 250 9/10 mL (forgetting to multiply by the base 250 mL).","fill","\"9/10 more\" is a fractional proportion, not an actual quantity in mL",null],[3,"Making one ribbon bow requires 1 1/6 m of ribbon. Mum has 12 1/2 m of ribbon and wants to make 10 bows.\n(a) Does she have enough ribbon? (Yes / No): ______;\n(b) Why? (Explain using an expression): ______.","(a) Yes; (b) Making 10 bows only requires 1 1/6 × 10 = 11 2/3 m, which is less than 12 1/2 m (with 5/6 m left over)",[],"Ribbon needed = (7/6) × 10 = 70/6 = 11 2/3 m; since 11 2/3 < 12 1/2, she has enough ribbon. | Marking guideline: Conclusion and mathematical justification must fully agree for full marks.","fill","HK-style open justification question: \"Is it enough? Why?\"",null],[1,"A puppy eats 1/6 kg of dog food every day. How many kg of dog food does it eat in one week? (Give your answer as a mixed number)","1 1/6 kg",[],"There are 7 days in a week.\nTotal dog food eaten: 1/6 × 7 = 7/6 = 1 1/6 (kg)\nAnswer: It eats 1 1/6 kg of dog food in one week. | Marking guideline: Must be expressed as the mixed number 1 1/6 (not left as the improper fraction 7/6).","word","Fraction multiplication combined with 1 week (7 days)",null],[1,"A bag of red rice weighs 2 kg, and a bag of white rice weighs 4 1/2 times as much as the bag of red rice. Mr Chan's family ate 1/6 of a bag of white rice last week, which means they ate ______ kg of white rice.","1 1/2 (or 1.5)",[],"One bag of white rice weighs 2 × 4 1/2 = 9 kg; amount eaten = 9 × 1/6 = 9/6 = 1 1/2 kg. | Marking guideline: Deduct marks if not simplified.","fill","Two-step fraction multiplication (find weight of white rice, then multiply by fraction eaten)",null]],"MATH-P5-04-FRACDIV":[[1,"9/10 ÷ 6 = ? (Give your answer in its simplest form)","3/20",[],"9/10 × 1/6 = (3/10) × (1/2) = 3/20. | Marking guideline: Deduct marks if not reduced to lowest terms (writing 9/60).","fill","Dividing a fraction by a whole number using reciprocal and cancelling",null],[1,"24 ÷ 3 3/13 = ? (Give your answer in its simplest form)","7 3/7",[],"3 3/13 = 42/13; 24 × (13/42) = (4 × 13) / 7 = 52/7 = 7 3/7. | Marking guideline: Answer must be a mixed number in its lowest terms.","fill","Dividing a whole number by a mixed number via improper fraction reciprocal",null],[1,"3/4 × 2 2/5 ÷ 6/7 = ? (Give your answer in its simplest form)","2 1/10",[],"(3/4) × (12/5) × (7/6) = (3 × 12 × 7) / (4 × 5 × 6) = 21/10 = 2 1/10. | Marking guideline: Award mark for the correct simplified answer.","fill","Mixed multiplication and division of fractions (invert only the divisor)",null],[1,"12 ÷ 1 1/5 ÷ 2 2/3 = ? (Give your answer in its simplest form)","3 3/4",[],"12 × (5/6) × (3/8) = 10 × (3/8) = 30/8 = 15/4 = 3 3/4. | Marking guideline: Students often forget to take the reciprocal of the second divisor as well.","fill","Consecutive division of fractions by multiplying reciprocals of all divisors",null],[1,"2 1/12 × 4/5 + 3 2/3 ÷ 2 4/9 = ? (Give your answer in its simplest form)","3 1/6",[],"Left part: (25/12) × (4/5) = 5/3 = 1 2/3; right part: (11/3) × (9/22) = 3/2 = 1 1/2; sum = 1 4/6 + 1 3/6 = 3 1/6. | Marking guideline: Answer must be a mixed number in its simplest form.","fill","Order of operations: multiplication and division before addition with fractions",null],[1,"Which of the following expressions is most suitable for estimating the value of \"5 7/10 ÷ 2 3/4\"?","6 ÷ 3",["5 ÷ 2","5 ÷ 3","6 ÷ 2"],"5 7/10 is close to 6 (7/10 > 1/2); 2 3/4 is close to 3 (3/4 > 1/2); hence 6 ÷ 3 is the most suitable estimate. | Marking guideline: Award mark for choosing 6 ÷ 3.","mc","Estimating division of mixed numbers by rounding to the nearest whole number",null],[1,"How many \"5/7\" added together give a sum of 8 4/7?","12",["4","8","10"],"8 4/7 = 60/7; (60/7) ÷ (5/7) = 60 ÷ 5 = 12. | Marking guideline: Award mark for choosing 12.","mc","Repeated addition to division: how many 5/7 sum to 8 4/7",null],[1,"A box of strawberries weighs 10 1/2 kg. A shopkeeper divides 1/2 of the box equally into 3 portions. How many kg does each portion weigh? (Give your answer in its simplest form)","1 3/4 kg",[],"Weight of each portion: 10 1/2 × 1/2 ÷ 3 = (21/2) × (1/2) × (1/3) = 7/4 = 1 3/4 (kg)\nAnswer: Each portion weighs 1 3/4 kg. | Marking guideline: Full expression, steps, simplest form and answer sentence required.","word","Equal-sharing word problem using fraction division",null],[2,"If 6/11 ÷ □ = 1/33, then □ = ______.","18",[],"Divisor = Dividend ÷ Quotient = (6/11) ÷ (1/33) = (6/11) × 33 = 6 × 3 = 18. | Marking guideline: Common error: calculating (6/11) × (1/33), 0 marks.","fill","Finding the unknown divisor in a fraction division",null],[2,"A grocery store has 3 boxes of rice noodles of equal weight, weighing 14 2/5 kg in total. If each pack of rice noodles weighs 2/5 kg, how many packs are there in \"one box\"?","12 packs",[],"Packs in one box: 14 2/5 ÷ 3 ÷ 2/5 = (72/5) × (1/3) × (5/2) = 12 (packs)\nAnswer: There are 12 packs in one box. | Marking guideline: Common error: forgetting to divide by 3 and finding 36 packs for all 3 boxes (wrong expression, 0 marks!).","word","Two-step division: total weight of 3 boxes to packs in \"1 box\"",null],[2,"A waiter pours 3 4/5 L of soy sauce into bottles each with a capacity of 3/8 L. \"At most\" how many bottles can be completely filled?","10 bottles",["9 bottles","11 bottles","12 bottles"],"(3 4/5) ÷ (3/8) = (19/5) × (8/3) = 152/15 = 10 2/15 (bottles); the remainder is not enough to fill another bottle, so at most 10 bottles can be filled. | Marking guideline: Award mark for choosing 10 bottles.","mc","Fraction division rounding down (at most how many bottles can be filled)",null],[2,"The capacity of a fish tank is 30 L, and each bucket holds at most 8 1/2 L of water. To fill the empty fish tank using the bucket, \"at least\" how many buckets of water are needed?","4 buckets",[],"30 ÷ 8 1/2 = 30 × (2/17) = 60/17 = 3 9/17 (buckets)\n3 buckets are not enough to fill the tank, so at least 4 buckets are needed.\nAnswer: At least 4 buckets of water are needed. | Marking guideline: Writing 3 9/17 buckets or 3 buckets loses the answer mark.","word","Fraction division rounding up (at least how many buckets are needed)",null],[3,"Mum pours 2 1/2 L of soya milk into bottles each with a capacity of 4/5 L:\n(a) At most ______ bottles can be filled;\n(b) After filling the bottles, ______ L of soya milk is left;\n(c) If Mum wants to fill \"one more bottle\", she needs to add at least ______ L of soya milk.","(a) 3; (b) 1/10; (c) 7/10",[],"(a) (5/2) ÷ (4/5) = 25/8 = 3 1/8 bottles, so at most 3 bottles can be filled;\n(b) Remaining soya milk = 2 1/2 - 3 × (4/5) = 5/2 - 12/5 = 1/10 L (Note: NOT 1/8 L! 1/8 means \"1/8 of a bottle\");\n(c) Amount still needed = 4/5 - 1/10 = 8/10 - 1/10 = 7/10 L. | Marking guideline: In (b), the most frequent error in HK is writing 1/8 L (confusing fraction of a bottle with litres), 0 marks!","fill","SSPA killer problem: actual remainder in litres and amount needed to fill one more bottle",null],[3,"Ming Hin spent 1 3/4 hours doing homework. If he started at `4:00 p.m.`, he finished at ______. (Give your answer in \"24-hour time\")","17:45",[],"1 3/4 hours = 1 hour 45 minutes; 4:00 p.m. = 16:00; 16:00 + 1 hour 45 minutes = 17:45. | Marking guideline: Writing 5:45 p.m. (not 24-hour time) gets 0 marks; treating 3/4 hour as 34 min or 75 min gets 0 marks.","fill","Converting fractional hours to minutes plus 12-hour to 24-hour time",null],[1,"Express each quotient as a fraction in its simplest form: (a) 4 ÷ 12 = ______; (b) 16 ÷ 14 = ______ (as a mixed number in simplest form).","(a) 1/3; (b) 1 1/7",[],"(a) 4/12 = 1/3; (b) 16/14 = 8/7 = 1 1/7. | Marking guideline: Deduct marks if not reduced to lowest terms.","fill","Expressing division of two whole numbers as a fraction in simplest form",null],[1,"Class 5A has 14 boys and 16 girls.\n(a) The number of girls is ______ times the number of boys (mixed number in simplest form);\n(b) Boys make up ______ of the whole class (fraction in simplest form).","(a) 1 1/7; (b) 7/15",[],"(a) 16 ÷ 14 = 1 1/7 times; (b) Whole class = 14 + 16 = 30 pupils, so boys make up 14/30 = 7/15. | Marking guideline: 1 mark per blank; deduct marks if not simplified.","fill","Finding fraction of the whole class (sum total pupils first and simplify)",null],[2,"Mum divides 2 5/8 kg of gummy sweets equally into 7 shares. Younger brother takes one share and eats \"half a share\". Younger brother eats ______ kg of gummy sweets. (In simplest form)","3/16",[],"Each share weighs: 2 5/8 ÷ 7 = (21/8) × (1/7) = 3/8 kg; half a share = (3/8) × (1/2) = 3/16 kg. | Marking guideline: Forgetting to take \"half a share\" (writing 3/8) gets 0 marks.","fill","Two-step fraction division: divide into 7 shares then take \"half a share\"",null],[2,"Dad's car fuel tank has 33 1/2 L of petrol. Driving to and from the office each day uses 3 3/10 L of petrol. At most how many round trips to the office can the petrol in the tank support? ______","10",[],"(33 1/2) ÷ (3 3/10) = (67/2) × (10/33) = 335/33 = 10 5/33 (trips); the remaining petrol is not enough for another round trip, so at most 10 times. | Marking guideline: Award mark for the correct answer.","fill","Rounding down in fraction division for maximum number of round trips",null]],"MATH-P5-07-DECMUL":[[1,"1.06 × 3.2 = ?","3.392",[],"106 × 32 = 3392; the two numbers have 2 + 1 = 3 decimal places in total, giving 3.392. | Marking guideline: Award mark for the correct answer.","fill","Decimal point placement in multiplying a 2-d.p. decimal by a 1-d.p. decimal",null],[1,"0.02 × 0.05 = ?","0.001",[],"2 × 5 = 10; the two numbers have 2 + 2 = 4 decimal places in total, first giving 0.0010, then dropping the trailing 0 to get 0.001. | Marking guideline: Very easy to miswrite as 0.01 or 0.0001 (0 marks).","fill","Decimal multiplication requiring leading zeros and dropping trailing zero",null],[1,"24.8 × 25 = ?","620",[],"Split 24.8 into 6.2 × 4; 6.2 × (4 × 25) = 6.2 × 100 = 620. | Marking guideline: Drop the trailing .0 and write the whole number 620.","fill","Smart calculation: multiplying a decimal by 25 by factoring out 4 to make 100",null],[1,"8.3 × 0.14 = ? (Round your answer to the nearest tenth)","1.2",[],"8.3 × 0.14 = 1.162; rounding to the nearest tenth, the hundredths digit is 6 >= 5, so round up to 1.2. | Marking guideline: Deduct marks if not rounded (writing 1.162).","fill","Rounding the product of decimals to the nearest tenth",null],[1,"Which of the following expressions is most suitable for estimating the value of \"21.49 × 9.9\"?","21 × 10",["21 × 9","22 × 9","22 × 10"],"21.49 has 4 in the tenths place so it rounds down to about 21; 9.9 has 9 in the tenths place so it rounds up to about 10; thus 21 × 10 is most suitable. | Marking guideline: Award mark for choosing 21 × 10.","mc","Estimating decimal multiplication",null],[1,"The craft room originally had 5 rolls of ribbon, each 4.83 m long. After using 13.45 m, how many m of ribbon are left?","10.7 m",["1.7 m","17.7 m","24.15 m"],"4.83 × 5 - 13.45 = 24.15 - 13.45 = 10.7 m. | Marking guideline: Award mark for choosing 10.7 m.","mc","Decimal multiplication and subtraction application",null],[2,"A dried seafood shop packs shredded squid into bags of 0.6 kg each. Shredded squid costs $32.4 per kg. Mum buys 7 bags of shredded squid. How much must she pay in total? (Round your answer to the nearest tenth)","$136.1",[],"Total amount to pay: 32.4 × 0.6 × 7 = 19.44 × 7 = 136.08 (dollars) ≈ 136.1 (dollars)\nAnswer: She must pay about $136.1 in total. | Marking guideline: Correct horizontal expression; final answer must be rounded to the nearest tenth ($136.1).","word","Chained decimal multiplication for total price then rounding to the nearest tenth",null],[1,"1.25 × 9 = ?","11.25",[],"125 × 9 = 1125, placing two decimal places gives 11.25 (or 1.25 × 8 + 1.25 = 10 + 1.25 = 11.25). | Marking guideline: Award mark for the correct answer.","fill","Multiplying a 2-decimal-place number by a 1-digit whole number",null]],"MATH-P5-06-DECSHIFT":[[1,"Which of the following expressions has the same value as \"0.54 × 5.3\"?","5.4 × 0.53",["5.4 × 5.3","54 × 5.3","54 × 0.0053"],"0.54 × 5.3 has 2 + 1 = 3 decimal places in total; 5.4 × 0.53 also has 1 + 2 = 3 decimal places with the same significant digits, so the product is unchanged. | Marking guideline: Award mark for choosing 5.4 × 0.53.","mc","Invariance of product under complementary decimal point shifts",null]],"MATH-P5-05-DEC3":[[1,"Which of the following numbers is the smallest?","8.523",["8.53","9","8.8"],"Compare units, tenths, then hundredths in order: 8.523 < 8.53 < 8.8 < 9. | Marking guideline: Award mark for choosing 8.523.","mc","Comparing decimals (more decimal digits does not mean larger)",null],[2,"Elder brother's weight is 59.5997 kg. What is the result when rounding his weight to the nearest \"hundredth\"?","59.60 kg",["59 kg","59.59 kg","59.6 kg"],"Rounding to the nearest hundredth, the thousandths digit 9 rounds up; 9 + 1 = 10 in the hundredths place carries 1 to the tenths place to make 6, and the \"0 in the hundredths place must be kept\" to show accuracy, written as 59.60 kg! | Marking guideline: Choosing 59.6 kg is a classic HK school trap (never drop the trailing 0 at the rounded place)!","mc","Rounding to the nearest hundredth: red-line rule to keep trailing 0!",null],[2,"In the number \"42.573\", the difference between the values represented by the digit \"5\" and the digit \"3\" is ______.","0.497",[],"\"5\" in the tenths place stands for 0.5, and \"3\" in the thousandths place stands for 0.003; difference = 0.500 - 0.003 = 0.497. | Marking guideline: Award mark for the correct answer; students often wrongly compute 0.5 - 0.3 = 0.2 or 5 - 3 = 2.","fill","Difference between two place values in a decimal (padding zeros to subtract)",null],[2,"The capacity of a bucket is 2.3 L, and it already contains 1.25 L of water. Water from a 1.8 L bottle is poured into the bucket until the bucket is completely full. How many L of water are left in the bottle?","0.75 L",[],"Water needed to fill the bucket: 2.3 - 1.25 = 1.05 (L)\nWater left in the bottle: 1.8 - (2.3 - 1.25) = 1.8 - 1.05 = 0.75 (L)\nAnswer: 0.75 L of water are left in the bottle. | Marking guideline: Use brackets 1.8 - (2.3 - 1.25) or show the two steps clearly.","word","Finding water left in a bottle after filling a partially filled bucket",null],[3,"Elder sister uses the number cards \"6, 8, 4, 2\" and a decimal point to form the \"largest 2-decimal-place number\", while younger brother uses the same four cards to form the \"smallest 2-decimal-place number\". The difference between their two numbers is ______.","61.56",[],"The largest 2-decimal-place number is 86.42, and the smallest 2-decimal-place number is 24.86; difference = 86.42 - 24.86 = 61.56. | Marking guideline: Carefully check borrowing in both the hundredths and tenths places during decimal subtraction.","fill","Difference between largest and smallest 2-decimal-place numbers from 4 cards",null],[1,"50 - 1.49 = ?","48.51",[],"50.00 - 1.49 = 48.51. | Marking guideline: Award mark for the correct answer.","fill","Subtracting a 2-decimal-place number from a whole number with borrowing",null]],"MATH-P5-10-PARAAREA":[[2,"Find the area of the parallelogram. Its area is ______ cm².","126",[],"Area of parallelogram = base × corresponding height = 14 × 9 = 126 cm² (the slanted side 11 cm is not the height; it is a distractor!). | Marking guideline: Multiplying by the slanted side 14 × 11 = 154 gets 0 marks.","fill","Parallelogram area with slanted side as redundant distractor",{"kind":"parallelogram_area","baseCm":14,"heightCm":9,"slantCm":11}],[1,"A parallelogram has an area of 702 m², a height of 26 m, and a slanted side of 30 m. The length of its corresponding base is ______ m.","27",[],"Base = Area ÷ Height = 702 ÷ 26 = 27 m (the slanted side 30 m is a distractor). | Marking guideline: Deduct marks for missing or wrong unit.","fill","Finding base of a parallelogram given area and height (with slanted side distractor)",{"kind":"parallelogram_find_base","areaM2":702,"heightM":26,"slantM":30}],[1,"A parallelogram has a base of 20 cm, a slanted side of 25 cm, and an area of 440 cm². What is its height in cm?","22 cm",["20 cm","25 cm","44 cm"],"Height = Area ÷ Base = 440 ÷ 20 = 22 cm. | Marking guideline: Award mark for choosing 22 cm.","mc","Finding height of a parallelogram given area and base",{"kind":"parallelogram_find_h","areaCm2":440,"baseCm":20,"slantCm":25}],[2,"Two adjacent sides of a parallelogram are 15 cm and 10 cm long respectively. Given that the corresponding height to the 15 cm side is 8 cm, the corresponding height to the 10 cm side is ______ cm.","12",[],"First find the area of the parallelogram = 15 × 8 = 120 cm²; then divide the same area by the other base 10 cm: corresponding height = 120 ÷ 10 = 12 cm. | Marking guideline: Award mark for the correct answer; classic SSPA dual base-height conversion problem!","fill","Corresponding base and height of a parallelogram: using equal area to find the other height",null],[3,"Across a rectangular lawn 25 m long and 16 m wide, a slanted parallelogram pebble path 3 m wide is built (cutting from the top edge to the bottom edge, with base 3 m and perpendicular height 16 m). The total area of the remaining lawn is ______ m².","352",[],"Area of path = 3 × 16 = 48 m²; sliding the left and right lawn pieces together forms a rectangle of length (25 - 3) = 22 m and width 16 m, so area = 22 × 16 = 352 m². | Marking guideline: Award mark for the correct answer.","fill","Advanced area: removing a parallelogram path from a rectangle (same base and height)",null]],"MATH-P5-11-TRIAREA":[[1,"A triangle has a base of 16 cm and a corresponding height of 11 cm. Its area is ______ cm².","88",[],"Area of triangle = base × height ÷ 2 = 16 × 11 ÷ 2 = 88 cm². | Marking guideline: Forgetting to divide by 2 and writing 176 gets 0 marks.","fill","Triangle area: forgetting to divide by 2",{"kind":"triangle_area_basic","baseCm":16,"heightCm":11}],[2,"Look closely at the obtuse-angled triangle. The area of this triangle is ______ cm².","300",[],"The base of an obtuse-angled triangle only counts the solid side 25 cm (never add the dotted extension of 20 cm!). Area = 25 × 24 ÷ 2 = 300 cm². | Marking guideline: Taking the base as 25 + 20 = 45 cm (giving 540 cm²) gets 0 marks! Super-classic HK SSPA trap.","fill","Obtuse-angled triangle external height: do not include the dotted base extension!",{"kind":"obtuse_triangle_ext_height","baseCm":25,"extCm":20,"heightCm":24}],[1,"The three sides of a right-angled triangle are 6 cm, 8 cm and 10 cm long. Its area is ______ cm².","24",[],"The two shorter sides adjacent to the right angle (6 cm and 8 cm) are perpendicular and serve as base and height; the hypotenuse 10 cm is not used. Area = 6 × 8 ÷ 2 = 24 cm². | Marking guideline: Using the hypotenuse 10 cm gets 0 marks.","fill","Right-angled triangle: the two perpendicular sides are base and height (hypotenuse distractor)",null],[1,"A triangle has an area of 108 cm² and a base of 18 cm. Its height is ______ cm.","12",[],"Height = Area × 2 ÷ Base = 108 × 2 ÷ 18 = 12 cm. | Marking guideline: Most common error is forgetting to multiply by 2 (calculating 108 ÷ 18 = 6 cm), 0 marks!","fill","Finding height of a triangle from area and base (must multiply by 2 first)",null],[1,"Two triangles lie between a pair of parallel lines. Both have their bases on the same parallel line with an equal length of 12 cm, and the two parallel lines are 7 cm apart. The difference in area between the two triangles is ______ cm².","0",[],"Parallel lines are equidistant everywhere, so both triangles have the same base (12 cm) and equal height (7 cm), each with area 42 cm²; the difference is 0 cm². | Marking guideline: Award mark for the correct answer.","fill","Concept that triangles with equal base and equal height have equal area",null]],"MATH-P5-12-TRAPAREA":[[1,"A trapezium has an upper base of 12 m, a lower base of 18 m, and a height of 10 m. The area of this trapezium is ______ m².","150",[],"Area of trapezium = (12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 m². | Marking guideline: Award mark for the correct answer.","fill","Trapezium area formula: (upper base + lower base) × height ÷ 2",{"kind":"trapezium_area","topM":12,"bottomM":18,"heightM":10}],[1,"The figure on the right is formed by joining an upper and a lower trapezium along a shared side of 10 cm: the upper trapezium has upper base 15 cm, lower base 10 cm and height 6 cm; the lower trapezium has upper base 10 cm, lower base 20 cm and height 8 cm. The area of the whole figure is ______ cm².","195",[],"Upper trapezium = (15 + 10) × 6 ÷ 2 = 75 cm²; lower trapezium = (10 + 20) × 8 ÷ 2 = 120 cm²; total area = 75 + 120 = 195 cm². | Marking guideline: Award mark for the correct answer.","fill","Composite figure area of two stacked trapezia",{"kind":"double_trapezium_area","top1":15,"mid":10,"h1":6,"bot2":20,"h2":8}],[2,"The figure on the right is formed by placing two identical squares side by side. The perimeter of the whole figure is 48 cm. What is the area of \"one\" square in cm²?","64 cm²",["36 cm²","128 cm²","144 cm²"],"Two squares side by side have 6 outer sides (not 8!); each side = 48 ÷ 6 = 8 cm; area of one square = 8 × 8 = 64 cm². | Marking guideline: Award mark for choosing 64 cm²; dividing by 8 to get side 6 cm leads to the wrong choice 36 cm².","mc","Two identical squares side by side: perimeter has 6 sides (not 8!) to deduce area",{"kind":"two_squares_perim","totalPerimCm":48}],[2,"The figure on the right is a trapezium with upper base 14 cm and lower base 38 cm. The shaded triangle with base 38 cm and apex on the upper base has an area of 380 cm².\n(a) The height of this trapezium is ______ cm;\n(b) The area of the whole trapezium is ______ cm².","(a) 20; (b) 520",[],"(a) The triangle and the trapezium share the \"same height\": height = 380 × 2 ÷ 38 = 20 cm;\n(b) Area of trapezium = (14 + 38) × 20 ÷ 2 = 52 × 10 = 520 cm². | Marking guideline: 1 mark per blank; high-frequency signature HK SSPA geometry problem!","fill","Deducing trapezium height and total area from an inscribed shaded triangle's area",{"kind":"trapezium_shaded_tri_height","topCm":14,"bottomCm":38,"triAreaCm2":380}],[1,"A triangular notch with base 16 cm and height 6 cm is cut from the bottom edge of a rectangular card 16 cm long and 10 cm wide. The area of the remaining shaded part is ______ cm².","112",[],"Area of rectangle = 16 × 10 = 160 cm²; triangular notch = 16 × 6 ÷ 2 = 48 cm²; remaining area = 160 - 48 = 112 cm². | Marking guideline: Award mark for the correct answer.","fill","Filling/subtraction method for shaded composite figure area",{"kind":"rect_minus_tri","rectL":16,"rectW":10,"triBase":16,"triH":6}],[1,"A trapezium has an area of 120 cm², a height of 10 cm, and an upper base of 9 cm. Its lower base is ______ cm long.","15",[],"Upper base + lower base = Area × 2 ÷ Height = 120 × 2 ÷ 10 = 24 cm; lower base = 24 - 9 = 15 cm. | Marking guideline: Award mark for the correct answer.","fill","Finding lower base of a trapezium given area, height and upper base",null],[2,"An arrow pattern is drawn on grid paper (composed of a rectangular shaft 8 cm long and 4 cm wide joined to a triangular arrowhead of base 8 cm and height 5 cm). The area of the whole arrow pattern is ______ cm².","52",[],"Shaft area = 8 × 4 = 32 cm²; arrowhead area = 8 × 5 ÷ 2 = 20 cm²; total area = 32 + 20 = 52 cm². | Marking guideline: Award mark for the correct answer.","fill","Dissecting an arrow composite figure into a rectangle and a triangle",{"kind":"arrow_polygon_area","rectL":8,"rectW":4,"triBase":8,"triH":5}],[3,"A farmer uses 46 m of wire fencing against a straight stone wall to enclose a right-angled trapezium vegetable garden (the slanted side lies against the stone wall, while the fencing forms the upper base, lower base, and the perpendicular height of 14 m). The area of this garden is ______ m².","224",[],"Upper base + lower base = 46 - 14 = 32 m (no need to know the individual lengths of the two bases!); area of trapezium = 32 × 14 ÷ 2 = 224 m². | Marking guideline: Substitute \"upper base + lower base = 32\" directly as a whole.","fill","Trapezium fenced against a wall (total fencing minus height gives sum of bases)",null],[1,"In the figure on the right, point O is the centre of the circle, OE is a radius of 8 cm, and line segment CF passes through the centre O with both endpoints on the circumference. The length of CF is ______ cm.","16",[],"Line segment CF passes through the centre with both endpoints on the circumference, so it is a diameter; diameter = radius × 2 = 8 × 2 = 16 cm. | Marking guideline: Award mark for the correct answer.","fill","Diameter equals 2 times the radius",{"kind":"circle_parts","center":"O","radiusCm":8,"diameterSeg":"CF","radiusSeg":"OE"}],[1,"Regarding the properties of a circle, which of the following statements is \"incorrect\"?","A line segment joining two points on the circumference can be longer than the diameter",["The diameter is the longest line segment in a circle","Infinitely many diameters can be drawn in a circle","The sum of the lengths of two radii equals one diameter"],"No line segment joining any two points on the circumference (chord) can be longer than the diameter, so that statement is incorrect. | Marking guideline: Award mark for choosing the incorrect statement.","mc","Identifying that diameter is the longest line segment in a circle",null],[1,"Two identical tangent circles fit snugly side by side inside rectangle ABCD. The width BC of the rectangle is 12 cm. The length AB of the rectangle is ______ cm, and the radius of each circle is ______ cm.","24, 6",[],"The width of the rectangle equals the diameter of a circle (12 cm), so radius = 12 ÷ 2 = 6 cm; the length equals two diameters = 12 × 2 = 24 cm. | Marking guideline: 1 mark per blank.","fill","Two identical circles inscribed side by side in a rectangle (length = 2 × width)",{"kind":"rect_two_circles","rectWidthBC":12}],[1,"From a trapezium cardboard with upper base 30 cm, lower base 60 cm and height 30 cm, the \"largest\" possible circle is cut out. What is the diameter of this circle in cm?","30 cm",["15 cm","45 cm","60 cm"],"The diameter of the circle cannot exceed the height of the trapezium (30 cm), and the upper base is wide enough to accommodate it, so the maximum diameter is 30 cm. | Marking guideline: Award mark for choosing 30 cm.","mc","Largest circle cut from a trapezium or rectangle is limited by the shortest height/width",{"kind":"trapezium_max_circle","topCm":30,"bottomCm":60,"heightCm":30}],[2,"The square on the right fits 4 identical circles snugly inside (2 rows × 2 columns), each with a radius of 5 cm. What is the area of this square in cm²?","400 cm²",["100 cm²","200 cm²","80 cm²"],"Diameter of each circle = 5 × 2 = 10 cm; 2 circles lie along each side, so the side of the square = 10 × 2 = 20 cm; area = 20 × 20 = 400 cm². | Marking guideline: Award mark for choosing 400 cm²; very easy to forget to multiply by 2 and confuse diameter with radius, wrongly picking 100 cm².","mc","4 identical circles inscribed in a square (side length = 4 radii!)",{"kind":"square_four_circles","radiusCm":5}],[2,"A circle of radius 4 cm is tightly inscribed inside a tilted square ABCD (the circumference touches all four sides). The area of square ABCD is ______ cm².","64",[],"Whether the square is tilted or not, its side length equals the diameter of the circle = 4 × 2 = 8 cm; area = 8 × 8 = 64 cm². | Marking guideline: Award mark for the correct answer.","fill","Square circumscribed about a circle (even when tilted) has side equal to diameter",{"kind":"circle_inscribed_square_outer","radiusCm":4}],[2,"Three circles (large, medium and small) touch each other externally, with radii 15 cm, 10 cm and 5 cm respectively. X, Y and Z are the centres of the three circles, joined to form triangle XYZ. What is the perimeter of triangle XYZ in cm?","60 cm",[],"The three side lengths are (15 + 10), (10 + 5), and (15 + 5), so each radius is counted twice:\nPerimeter: (15 + 10 + 5) × 2 = 30 × 2 = 60 (cm)\nAnswer: The perimeter of triangle XYZ is 60 cm. | Marking guideline: Horizontal expression, unit and answer statement required; forgetting to multiply by 2 (30 cm) loses marks.","word","Perimeter of centre triangle of three mutually tangent circles = 2(r1 + r2 + r3)",{"kind":"three_tangent_circles_triangle","r1":15,"r2":10,"r3":5}],[2,"Siu Ching wants to use a pair of compasses to draw a circle of diameter 9 cm on drawing paper. The two legs of the compasses should be opened ______ cm apart.","4.5 (or 4 1/2)",[],"The distance between the two legs of the compasses equals the radius of the circle: 9 ÷ 2 = 4.5 cm. | Marking guideline: Writing 9 cm (confusing diameter with radius) gets 0 marks.","fill","Compasses opening equals the \"radius\", not the diameter",null],[3,"The figure on the right shows 4 identical circles arranged in a row, where the circumference of each adjacent circle passes exactly through the centre of its neighbouring circle. Given that the total length AB from the leftmost point A to the rightmost point B is 80 cm, what is the radius of each circle in cm?","16 cm",["10 cm","20 cm","12 cm"],"The 4 circles have 3 centre-to-centre intervals (each 1r), plus the left radius of the leftmost circle (1r) and the right radius of the rightmost circle (1r), so AB = 3r + 2r = 5r! Hence r = 80 ÷ 5 = 16 cm. | Marking guideline: Award mark for choosing 16 cm; many students wrongly assume 4 diameters (8r) or 4 radii (4r)!","mc","Advanced SSPA question: 4 overlapping circles passing through neighbouring centres have total length 5r!",{"kind":"four_overlapping_circles_line","count":4,"totalLenCm":80}],[3,"A square has a large circle (centre M) inscribed in it; a medium circle (centre N) is inscribed in the large circle and passes through M; a small circle (centre O) is inscribed in the medium circle and passes through N. Given that the radius of the small circle is 3 cm, the perimeter of the square is ______ cm.","96",[],"Small circle radius 3 cm -> diameter 6 cm = medium circle radius; medium circle diameter 12 cm = large circle radius; large circle diameter 24 cm = side of square! Perimeter of square = 24 × 4 = 96 cm. | Marking guideline: Stepwise doubling (3 -> 6 -> 12 -> 24 -> ×4 = 96), a classic SSPA challenge!","fill","Three nested circles doubling stepwise (small diameter = medium radius, medium diameter = large radius)",{"kind":"nested_3_circles_in_square","smallRadiusCm":3}],[1,"Putting two \"trapezia\" of the exact same shape and size together will always form a ______.","parallelogram",["square","rectangle","rhombus"],"Rotating one trapezium by 180° and joining it along a slanted side gives two parallel horizontal sides each equal to (upper base + lower base), always forming a parallelogram (which is how the trapezium area formula is derived). | Marking guideline: Award mark for choosing parallelogram.","mc","Two identical trapezia can always be joined to form a parallelogram",null]],"MATH-P5-16-PRISMPYR":[[1,"A sphere has centre O, and points A, B, C, D and E all lie on the surface of the sphere. The distance between which pair of points is \"not necessarily\" the same as the others?","D and E",["A and O","B and O","C and O"],"The distance from the centre O to any point on the sphere's surface equals the radius (OA = OB = OC); however, the distance between two surface points D and E depends on their positions and does not necessarily equal the radius. | Marking guideline: Award mark for choosing D and E.","mc","Distances from sphere centre to surface points are equal (but not necessarily between two surface points)",{"kind":"sphere_points","center":"O","surfacePoints":["A","B","C","D","E"]}],[1,"A sphere is cut horizontally to obtain three circular cross-sections X, Y and Z, where only cross-section Y passes through the centre O. (a) Which cross-section has the largest area? Cross-section ______; (b) All cross-sections are ______ in shape.","(a) Y; (b) circular (or circles)",[],"Every cross-section of a sphere is a circle, and the one passing through the centre has the largest radius and hence the largest area. | Marking guideline: 1 mark per blank.","fill","Cross-section through the centre of a sphere has the largest area",{"kind":"sphere_cross_sections","sections":["X (near top)","Y (through centre)","Z (near bottom)"]}],[1,"A cube has ______ vertices, ______ faces and ______ edges in total. (All must be correct for marks)","8, 6, 12",[],"A cube (a special quadrilateral prism) has 8 vertices, 6 square faces, and 12 equal edges. | Marking guideline: All answers must be correct for marks.","fill","Basic properties of a cube (vertices, faces, edges; all-or-nothing)",null],[1,"A hexagonal prism has ______ edges, ______ faces and ______ vertices in total.","18, 8, 12",[],"For an n-gonal prism: edges = 3n = 18, faces = n + 2 = 8, vertices = 2n = 12. | Marking guideline: 1 mark per blank.","fill","Hexagonal prism formulas for edges, faces and vertices (3n, n+2, 2n)",null],[1,"A 3-D shape has 12 edges and 7 vertices. The name of this 3-D shape is a ______.","hexagonal pyramid",[],"Check the formulas: a quadrilateral prism has 12 edges but 8 vertices; a hexagonal pyramid has 2 × 6 = 12 edges and 6 + 1 = 7 vertices, so it is a hexagonal pyramid! | Marking guideline: Answering cuboid / cube (12 edges but 8 vertices) gets 0 marks.","fill","Identifying a pyramid from 12 edges and 7 vertices",null],[1,"When an upright cylinder is cut once \"parallel to its base\", what 2-D shape is the resulting cross-section?","Circle",["Rectangle","Square","Triangle"],"Cutting a cylinder parallel to its base yields a cross-section identical in shape and size to its base, which is a circle. | Marking guideline: Award mark for choosing Circle.","mc","Horizontal cross-section of a cylinder (parallel to the base)",null],[1,"When a cone is cut horizontally parallel to its base, which of the following best describes the resulting cross-section compared with the original base?","Also a circle, but with a smaller area",["Also a circle, with the same area","A triangle","An oval"],"A cone tapers towards its apex, so a cross-section parallel to the base has the same shape as the base (a circle), but a smaller area closer to the apex. | Marking guideline: Award mark for choosing \"Also a circle, but with a smaller area\".","mc","Horizontal cross-section of a cone has the same shape as the base but smaller area",null],[1,"A craft box contains 5 rectangles and 2 pentagons, which are exactly all the faces of a 3-D shape. This 3-D shape is a ______.","pentagonal prism",[],"2 pentagons as the two bases + 5 rectangles as lateral faces = pentagonal prism. | Marking guideline: Must clearly state \"pentagonal prism\".","fill","Identifying a 3-D shape from 7 face pieces (5 rectangles + 2 pentagons)",null],[1,"By drawing only \"one straight line\" on a rectangle and cutting along it, which of the following pairs of shapes is \"impossible\" to obtain?","Two circles",["Two triangles","Two rectangles","One triangle and one trapezium"],"Cutting a polygon along a straight line only produces straight-sided polygons and can never produce curved circles; two triangles (along a diagonal), two rectangles (parallel to a side), and a triangle plus a trapezium (from a vertex to an opposite side) are all possible. | Marking guideline: Award mark for choosing Two circles.","mc","Dissecting a polygon with one straight cut",null],[2,"On a table there are 10 identical plastic sticks (as edges) and 6 plastic beads (as vertices). Using these materials (not all need to be used), which of the following 3-D frameworks can be built?\nI. Hexagonal pyramid  II. Square pyramid  III. Triangular prism","II and III only",["I only","II only","I, II and III"],"Check requirements: I. Hexagonal pyramid needs 12 sticks and 7 beads (not enough!); II. Square pyramid needs 8 sticks and 5 beads (enough); III. Triangular prism needs 9 sticks and 6 beads (enough). Hence II and III only. | Marking guideline: Always list the required edges and vertices for each option to compare!","mc","Sufficiency of plastic sticks (edges) and beads (vertices) for 3-D frameworks (I/II/III)",null],[2,"For a regular square pyramid: (a) the cross-section obtained by cutting parallel to the base is a ______; (b) the cross-section obtained by cutting vertically through the apex perpendicular to the base is a ______.","(a) square (or quadrilateral); (b) triangle",[],"The base of a square pyramid is a square, so cutting parallel to the base produces a smaller square; cutting vertically through the apex gives an isosceles triangle. | Marking guideline: 1 mark per blank.","fill","Different cross-sections of a square pyramid: parallel to base vs vertical through apex",null]],"MATH-P5-15-CUBENET":[[1,"Which of the following nets made of 6 squares \"can\" be folded into a cube?","Figure A",["Figure B","Figure C","Figure D"],"The 1-4-1 pattern can be folded into a cube; nets with a 2×2 block, overlapping faces on the same side, or 5 squares in a row cannot form a closed cube. | Marking guideline: Award mark for choosing Figure A.","mc","Valid cube net (1-4-1 valid; 2x2 block, same-side 4-2, five-in-a-row invalid)",{"kind":"cube_nets_mc","options":[{"label":"A","pattern":"1-4-1","valid":true},{"label":"B","pattern":"2x2_block","valid":false},{"label":"C","pattern":"same_side_4_2","valid":false},{"label":"D","pattern":"five_in_row","valid":false}]}],[1,"To make a complete net of a \"cylinder\", which of the following sets of 2-D shapes is required?","1 rectangle and 2 identical circles",["1 rectangle and 1 circle","1 sector and 1 circle","2 rectangles and 2 circles"],"Unfolding the curved surface of a cylinder gives 1 rectangle, and the top and bottom bases are 2 identical circles. | Marking guideline: Award mark for choosing 1 rectangle and 2 identical circles.","mc","Parts of a cylinder net (1 rectangle + 2 identical circles)",null],[2,"To build a cuboid framework of length 8 cm, width 5 cm and height 3 cm, what is the total length of wire required?","64 cm",["16 cm","32 cm","120 cm"],"A cuboid has 4 edges each for its length, width and height: total length = (8 + 5 + 3) × 4 = 16 × 4 = 64 cm. | Marking guideline: Award mark for choosing 64 cm; 120 cm is a distractor from mistakenly finding volume!","mc","Total length of 12 edges of a cuboid framework (3 groups of 4 edges)",null],[2,"An open-top cuboid cardboard box (length 10 cm, width 6 cm, height 4 cm) has ______ faces in total; making it requires 1 base of 10×6, 2 side faces of 10×4, and ______ side faces of 6×4.","5, 2",[],"An open-top cuboid has no top face, giving 5 faces in total: 1 base (10×6) + 2 front/back faces (10×4) + 2 left/right faces (6×4). | Marking guideline: 1 mark per blank.","fill","Matching opposite face dimensions in an open-top cuboid net",null],[3,"When a \"1-4-1\" net of a cube (top square A; middle row from left to right B, C, D, E; bottom square F) is folded into a cube:\n(a) The face opposite to \"A\" is face ______;\n(b) The face opposite to \"B\" is face ______;\n(c) The face opposite to \"C\" is face ______.","(a) F; (b) D; (c) E",[],"In a 1-4-1 net, faces separated by one square in the same row are opposite (B opposite D, C opposite E), and the top and bottom flaps A and F are opposite each other. | Marking guideline: All answers must be correct for marks.","fill","Finding opposite faces in a cube net (skip one square for opposite face)",{"kind":"cube_net_opposite_face","pattern":"1-4-1","labels":{"top":"A","row":["B","C","D","E"],"bottom":"F"}}]],"MATH-P5-08-ALGEXPR":[[1,"Which of the following algebraic expressions is the simplified form of \"y + y + y\"?","3y",["y + 3","y/3","3 - y"],"Adding 3 identical y's equals 3 × y; in algebra the multiplication sign is omitted, written as 3y. | Marking guideline: Award mark for choosing 3y.","mc","Simplifying algebraic expression: y + y + y = 3y (not y + 3)",null],[1,"Answer using algebraic expressions: (a) There were 12 bottles of soft drink in the fridge. Dad and Mum drank F bottles in total. There are ______ bottles of soft drink left; (b) Ming Ming's money box is empty. He puts $m into it every day. After 5 days, he has $______ in total.","(a) 12 - F; (b) 5m",[],"(a) Original minus drunk = 12 - F; (b) $m per day × 5 days = 5m. | Marking guideline: 1 mark per blank; writing F - 12 for (a) gets 0 marks; omit the multiplication sign to write 5m for (b).","fill","Representing everyday subtraction and multiplication with algebraic expressions",null],[1,"Which of the following algebraic expressions represents \"6 divided by y, then subtract 2\"?","6/y - 2",["6/(y - 2)","(y - 2)/6","y/6 - 2"],"\"6 divided by y\" is written as 6/y, and \"then subtract 2\" subtracts 2 outside the fraction, giving 6/y - 2; 6/(y - 2) means 6 divided by (y - 2). | Marking guideline: Award mark for choosing 6/y - 2.","mc","Divide first then subtract vs subtract first then divide (grouping effect of fraction bar)",null],[1,"Find the value of \"m / 5\" according to the value of m: (a) When m = 45, m / 5 = ______; (b) When m = 70, m / 5 = ______.","(a) 9; (b) 14",[],"45 ÷ 5 = 9; 70 ÷ 5 = 14. | Marking guideline: 1 mark per blank.","fill","Substitution into an algebraic expression",null],[2,"Which of the following are \"equations\"? (Write all letters representing the answers; all must be correct for marks)\nA. 4W < 10   B. 12 ÷ 4 = 3   C. 6B = 2   D. 7 ≠ y/6   E. 5/k - 9   F. 8 = (Q - 3)/2","C, F",[],"An equation must contain both an unknown and an equals sign \"=\". A and D are inequalities; B has no unknown; E has no equals sign (it is just an algebraic expression); only C and F are equations! | Marking guideline: All must be correct; students often overlook F because the unknown is on the right-hand side.","fill","Definition of an equation: must have both an unknown and an equals sign (all-or-nothing)",null],[1,"An isosceles trapezium has an upper base of 8 cm, a lower base of 12 cm, and each slanted leg is B cm long. Express its perimeter as an algebraic expression in its simplest form: ______ cm.","20 + 2B (or 2B + 20)",[],"Perimeter = 8 + 12 + B + B = 20 + 2B cm. | Marking guideline: Deduct marks / 0 marks if unsimplified (8 + 12 + B + B) or if one leg is missed (20 + B).","fill","Algebraic expression for perimeter of an isosceles trapezium (two legs = 2B)",{"kind":"isosceles_trapezium_alg","topCm":8,"bottomCm":12,"legExpr":"B"}],[2,"A parallelogram has a base of 9 m, a height of Y m, and a slanted side of 6 m. Express its area as an algebraic expression: ______ m².","9Y",[],"Area of parallelogram = base × height = 9 × Y = 9Y m² (the slanted side 6 m is redundant). | Marking guideline: Writing 6Y or 54 gets 0 marks.","fill","Algebraic expression for parallelogram area with slanted side distractor",{"kind":"parallelogram_alg_area","baseM":9,"heightExpr":"Y","slantM":6}],[2,"A teacher shares a bottle of K lucky stars equally among Tsz Ching and 3 classmates. Express the number of lucky stars each person gets as an algebraic expression: ______.","K / 4",[],"Tsz Ching plus 3 classmates makes 1 + 3 = 4 people in total, so each person gets K / 4 lucky stars. | Marking guideline: Writing K / 3 (forgetting to include Tsz Ching) gets 0 marks!","fill","Hidden headcount in algebraic expression: protagonist plus 3 classmates (divide by 4, not 3!)",null],[3,"Today's UV index is P, which is exactly 2 times yesterday's UV index; tomorrow's forecast UV index is 3 more than yesterday's. Express tomorrow's forecast UV index as an algebraic expression: ______.","P / 2 + 3",[],"Today is 2 times yesterday, so yesterday's UV index was P / 2; tomorrow is 3 more than yesterday, giving P / 2 + 3. | Marking guideline: Common reverse-multiple error is writing 2P + 3 (0 marks).","fill","Reversing a multiple to express yesterday's quantity algebraically (P ÷ 2, not 2P)",null],[1,"Each box of pencils contains Y pencils. Miss Lee buys 8 boxes and gives 5 of the pencils to her pupils. Miss Lee now has ______ pencils.","8Y - 5",[],"8 boxes contain 8Y pencils in total; after giving away 5 pencils, 8Y - 5 pencils remain. | Marking guideline: Award mark for the correct answer.","fill","Two-step algebraic expression: buying 8 boxes of Y pencils and giving away 5",null]],"MATH-P5-09-EQUATION1":[[1,"Solve the following equations: (a) 4w = 72, w = ______; (b) y / 12 = 24, y = ______.","(a) 18; (b) 288",[],"(a) w = 72 ÷ 4 = 18; (b) y = 24 × 12 = 288. | Marking guideline: Common error in (b): computing 24 ÷ 12 = 2 (0 marks).","fill","Solving one-step multiplication and division equations",null],[1,"Solve the equation: y / 24 = 1 / 4, y = ______.","6",[],"Multiply both sides by 24: y = (1/4) × 24 = 6. | Marking guideline: Award mark for the correct answer.","fill","Solving a one-step equation involving a fraction",null],[1,"Solve the following equations: (a) 4H - 22 = 22, H = ______; (b) 2w - 60 = 34, w = ______.","(a) 11; (b) 47",[],"(a) 4H = 22 + 22 = 44, H = 11; (b) 2w = 34 + 60 = 94, w = 47. | Marking guideline: 1 mark per blank; common error in (a): seeing two 22s and wrongly cancelling them to 0!","fill","Solving two-step equations: move constant term first then divide by coefficient",null],[1,"Elder brother has k stickers. Younger sister has 5 more than 2 times the number of elder brother's stickers. Given that younger sister has 31 stickers, which of the following equations can be used to find the number of elder brother's stickers?","2k + 5 = 31",["2k - 5 = 31","k/2 - 5 = 31","k/2 + 5 = 31"],"5 more than 2 times elder brother's stickers is 2k + 5, which equals younger sister's 31 stickers, so the equation is 2k + 5 = 31. | Marking guideline: Award mark for choosing 2k + 5 = 31.","mc","Selecting the correct equation from a word description",null],[1,"Mr Wong buys 2 identical folders and a box of ballpoint pens costing $30, paying $100 in total. How much does each folder cost? (Solve by the method of equation)","$35",[],"Let $y be the price of each folder.\n2y + 30 = 100\n2y = 70\ny = 35\nAnswer: Each folder costs $35. | Marking guideline: HK marking red line: must define an unknown and set up an equation; using arithmetic (100 - 30) ÷ 2 gets 0 marks for the whole question!","word","Must solve by equation (define unknown, set up equation, solve, concluding statement)",null],[2,"Mum buys a box of sweets and divides them equally into two glass jars. After elder sister puts 10 more sweets into each glass jar, each jar has 38 sweets. How many sweets were in the box originally? (Solve by the method of equation)","56 sweets",[],"Let x be the original number of sweets in the box.\nx / 2 + 10 = 38\nx / 2 = 28\nx = 56\nAnswer: There were 56 sweets in the box originally. | Marking guideline: Must solve by equation; subtract 10 first before multiplying by 2 (multiplying by 2 first without multiplying 10 to get x + 10 = 76 gets 0 marks).","word","Two-step division equation word problem (x/2 + 10 = 38)",null],[3,"A rectangle has a length of y cm, a width of 7 cm, and a perimeter of 38 cm. Set up an equation to find the length of the rectangle: y = ______ cm.","12",[],"Equation: 2(y + 7) = 38 -> y + 7 = 19 -> y = 12 (cm). | Marking guideline: Award mark for a valid equation and solving y = 12 correctly.","fill","Two-step equation with brackets (2(y + 7) = 38) linked to rectangle perimeter",null],[1,"Solve the equation: 5m + 18 = 63, m = ______.","9",[],"5m = 63 - 18 = 45; m = 45 ÷ 5 = 9. | Marking guideline: Award mark for the correct answer.","fill","Solving a two-step addition equation",null]],"MATH-P5-18-COMPBAR":[[1,"Look closely at the side-by-side compound bar chart \"Dessert Shop Sweet Soup Sales (Jan–Apr)\" (Red Bean Soup vs Green Bean Soup, in bowls): Jan (120, 100), Feb (90, 140), Mar (160, 200), Apr (150, 110).\n(a) The number of bowls of Green Bean Soup sold in March is 2 times that sold in ______;\n(b) The months in which fewer bowls of Green Bean Soup than Red Bean Soup were sold are ______ and ______ (all must be correct for marks);\n(c) From January to April, ______ bowls of Red Bean Soup were sold in total.","(a) January (or Jan); (b) January, April (or Jan, Apr); (c) 520",[],"(a) 200 bowls of Green Bean Soup in March is 2 times 100 bowls in January; (b) January (100 < 120) and April (110 < 150); (c) 120 + 90 + 160 + 150 = 520 bowls. | Marking guideline: All answers in (b) must be correct for marks.","fill","Comparing two series in a side-by-side compound bar chart",{"kind":"compound_bar_chart","style":"side_by_side","title":"Dessert Shop Sweet Soup Sales (Jan–Apr)","series":["Red Bean Soup","Green Bean Soup"],"items":[{"label":"Jan","v1":120,"v2":100},{"label":"Feb","v1":90,"v2":140},{"label":"Mar","v1":160,"v2":200},{"label":"Apr","v1":150,"v2":110}]}],[1,"Look closely at the stacked compound bar chart \"Annual Smartphone Production (10 000 units)\" (1st Half, 2nd Half): 2021 (40, 35), 2022 (50, 0), 2023 (45, 55), 2024 (60, 60).\n(a) In the 2nd half of ______, the company did not produce any smartphones;\n(b) The 1st-half production in 2023 makes up ______ of that year's total production (in simplest form).","(a) 2022; (b) 9/20",[],"(a) 2nd-half production in 2022 is 0; (b) Total production in 2023 = 45 + 55 = 100 (ten thousand units), so 1st half = 45/100 = 9/20. | Marking guideline: Deduct marks if (b) is not simplified (45/100).","fill","Reading totals and zero-production year from a stacked compound bar chart",{"kind":"compound_bar_chart","style":"stacked","title":"Annual Smartphone Production (10 000 units)","series":["1st Half","2nd Half"],"items":[{"label":"2021","v1":40,"v2":35},{"label":"2022","v1":50,"v2":0},{"label":"2023","v1":45,"v2":55},{"label":"2024","v1":60,"v2":60}]}],[1,"According to the side-by-side compound bar chart \"School Facility Usage Last Month (Visits)\": Library (Boys 60, Girls 90), Computer Room (Boys 80, Girls 70), Music Room (Boys 40, Girls 50), Hall (Boys 75, Girls 45).\n(a) Which two facilities had the same \"total number of visits\"? (All must be correct for marks) ______ and ______;\n(b) Girls made ______ more visits to the Library than to the Music Room.","(a) Library, Computer Room; (b) 40",[],"(a) Library: 60 + 90 = 150, Computer Room: 80 + 70 = 150, which are equal; (b) 90 - 50 = 40 visits. | Marking guideline: All answers in (a) must be correct for marks.","fill","Combining boys and girls in a compound bar chart to find facilities with equal totals",{"kind":"compound_bar_chart","style":"side_by_side","title":"School Facility Usage Last Month (Visits)","series":["Boys","Girls"],"items":[{"label":"Library","v1":60,"v2":90},{"label":"Computer Room","v1":80,"v2":70},{"label":"Music Room","v1":40,"v2":50},{"label":"Hall","v1":75,"v2":45}]}],[1,"A Chinese restaurant sold dim sum last month: Small 8588 plates, Medium 2262 plates, Large 4896 plates, Special 6933 plates. First \"round all data to the nearest thousand\", then draw a pictogram using 1 ● to represent 1000 plates. How many ● should be drawn for Small and Large dim sum altogether? ______","14",[],"Small: 8588 -> 9000 (9 ●); Large: 4896 -> 5000 (5 ●); altogether 9 + 5 = 14 ●. | Marking guideline: Round each category first before counting symbols (do not add first then round).","fill","Rounding data to the nearest thousand to make a 1-symbol-represents-1000 pictogram",null],[1,"A shop assistant worked 8 1/5 hours on Monday, 7 hours on Tuesday, and 9 1/10 hours on Wednesday. What was his average working time per day over these three days? (Give your answer in its simplest form)","8 1/10 hours",[],"Average per day: (8 1/5 + 7 + 9 1/10) ÷ 3 = 24 3/10 ÷ 3 = (243/10) × (1/3) = 81/10 = 8 1/10 (hours)\nAnswer: His average working time was 8 1/10 hours per day. | Marking guideline: Full expression, simplest form and concluding statement required.","word","Average of mixed numbers (total working hours over 3 days divided by 3)",null],[2,"In October, Ice Cream Shop Branch A sold 4 flavours of ice cream: Vanilla 240 cups, Chocolate 310 cups, Strawberry 190 cups, and Mango 260 cups; Branch B sold 920 cups of the same 4 flavours in total.\n(a) Branch A sold an average of ______ cups per flavour;\n(b) The difference in total sales between the two branches in October was ______ cups.","(a) 250; (b) 80",[],"(a) Branch A total = 240 + 310 + 190 + 260 = 1000 cups, average per flavour = 1000 ÷ 4 = 250 cups; (b) 1000 - 920 = 80 cups. | Marking guideline: 1 mark per blank.","fill","Finding average sales per flavour for Branch A and total sales difference",null],[2,"Siu Mei's final exam scores in four subjects (full marks 100 per subject): Chinese 82, English 74, Mathematics 91, General Studies 78. If 75–84 marks is Grade B:\n(a) Siu Mei obtained Grade B in ______ subjects;\n(b) Across all four subjects, Siu Mei lost ______ marks in total.","(a) 2; (b) 75",[],"(a) Scores in 75–84 are Chinese (82) and General Studies (78), 2 subjects (English 74 is below 75); (b) Full marks for 4 subjects = 400, total scored = 82 + 74 + 91 + 78 = 325, total marks lost = 400 - 325 = 75. | Marking guideline: 1 mark per blank.","fill","Interpreting grade bands (75-84) and computing total marks lost from exam scores",null],[3,"Last week, two branches of a bakery sold cheesecakes ($45 each) and mango cakes ($38 each): the Central branch sold 60 cheesecakes and 50 mango cakes; the Causeway Bay branch sold 48 cheesecakes and 65 mango cakes. The total revenue from these two types of cakes at the two branches differed by $______.","30",[],"Central branch = 60 × 45 + 50 × 38 = 2700 + 1900 = $4600; Causeway Bay branch = 48 × 45 + 65 × 38 = 2160 + 2470 = $4630; difference = 4630 - 4600 = $30. | Marking guideline: Compute each weighted sum accurately before subtracting.","fill","Combining sales data with unit prices to find revenue difference between two branches",null]],"MATH-P5-17-BEARING":[[2,"Siu Mei is standing facing South-East. After turning left through a right angle, which direction is her \"back\" facing now?","South-West",["South-East","North-East","North-West"],"Facing South-East and turning left 90° (anticlockwise) makes her face North-East; when facing North-East, her \"back\" faces South-West! | Marking guideline: Award mark for choosing South-West; missing \"back\" leads to wrongly choosing North-East.","mc","Review of 8 compass directions: turning a right angle then asking for back direction",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P5"][tid] = B["P5"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P5"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "en") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
