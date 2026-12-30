(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['en']=r.LM_MATH_BANKS_BY_LANG['en']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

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
   P1 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG1 = {
    // 1. 雙層十格盒（1–20 粒圓點，零文字答案劇透）
    tenFrame: function (n) {
      var boxes = '', dots = '';
      var frames = n > 10 ? 2 : 1;
      for (var f = 0; f < frames; f++) {
        var ox = 16 + f * 124, oy = 18;
        for (var r = 0; r < 2; r++) {
          for (var c = 0; c < 5; c++) {
            var x = ox + c * 22, y = oy + r * 22;
            boxes += '<rect x="' + x + '" y="' + y + '" width="22" height="22" fill="#FFFFFF" stroke="#334155" stroke-width="1.4"/>';
            var idx = f * 10 + r * 5 + c;
            if (idx < n) {
              dots += '<circle cx="' + (x + 11) + '" cy="' + (y + 11) + '" r="7" fill="' + (f === 0 ? '#0284C7' : '#E11D48') + '"/>';
            }
          }
        }
      }
      var w = frames === 2 ? 258 : 142;
      return '<svg viewBox="0 0 ' + w + ' 78" width="' + (w - 6) + '" height="74" xmlns="http://www.w3.org/2000/svg">' + boxes + dots + '</svg>';
    },

    // 2. 兩柱算柱（十位、個位）
    abacus2: function (tens, ones) {
      var rods = '';
      var vals = [tens, ones], lbls = ['Ten', 'One'];
      for (var i = 0; i < 2; i++) {
        var x = 48 + i * 64;
        rods += '<line x1="' + x + '" y1="16" x2="' + x + '" y2="90" stroke="#475569" stroke-width="2.4"/>' +
          '<text x="' + x + '" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="#0F172A">' + lbls[i] + '</text>';
        for (var b = 0; b < vals[i]; b++) {
          var by = 84 - b * 7.6;
          rods += '<ellipse cx="' + x + '" cy="' + by.toFixed(1) + '" rx="11" ry="3.5" fill="#0284C7" stroke="#0F172A" stroke-width="1"/>';
        }
      }
      return '<svg viewBox="0 0 160 122" width="152" height="116" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="18" y="90" width="124" height="8" rx="3" fill="#92400E" stroke="#1E293B" stroke-width="1.4"/>' +
        rods +
      '</svg>';
    },

    // 3. 厘米直尺量度圖（支援 0 cm 或斷尺 startCm）
    rulerCm: function (startCm, lenCm, objName) {
      var endCm = startCm + lenCm;
      var maxCm = Math.max(9, endCm + 1);
      var x0 = 24, pxPerCm = 216 / maxCm;
      var ticks = '';
      for (var cm = 0; cm <= maxCm; cm++) {
        var x = x0 + cm * pxPerCm;
        ticks += '<line x1="' + x.toFixed(1) + '" y1="52" x2="' + x.toFixed(1) + '" y2="68" stroke="#1E293B" stroke-width="1.6"/>' +
          '<text x="' + x.toFixed(1) + '" y="83" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + cm + '</text>';
      }
      var bx = x0 + startCm * pxPerCm, bw = lenCm * pxPerCm;
      return '<svg viewBox="0 0 266 96" width="254" height="92" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="' + bx.toFixed(1) + '" y="22" width="' + bw.toFixed(1) + '" height="22" rx="4" fill="#FDE68A" stroke="#B45309" stroke-width="1.8"/>' +
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'Crayons') + '</text>' +
        '<line x1="' + bx.toFixed(1) + '" y1="44" x2="' + bx.toFixed(1) + '" y2="52" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="2,2"/>' +
        '<line x1="' + (bx + bw).toFixed(1) + '" y1="44" x2="' + (bx + bw).toFixed(1) + '" y2="52" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="2,2"/>' +
        '<rect x="16" y="52" width="236" height="38" rx="3" fill="#F8FAFC" stroke="#1E293B" stroke-width="1.6"/>' +
        ticks +
        '<text x="248" y="83" text-anchor="end" font-size="9.5" font-weight="800" fill="#475569">cm</text>' +
      '</svg>';
    },

    // 4. 幾時正／幾時半鐘面
    clockHalf: function (h, isHalf) {
      var m = isHalf ? 30 : 0;
      var cx = 64, cy = 62, r = 48;
      var marks = '';
      for (var i = 1; i <= 12; i++) {
        var ang = ((i * 30 - 90) * Math.PI) / 180;
        var lx = cx + (r - 13) * Math.cos(ang), ly = cy + (r - 13) * Math.sin(ang) + 3.5;
        marks += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A">' + i + '</text>';
      }
      var mAng = ((m * 6 - 90) * Math.PI) / 180;
      var hAng = ((((h % 12) + m / 60) * 30 - 90) * Math.PI) / 180;
      var mx = cx + (r - 12) * Math.cos(mAng), my = cy + (r - 12) * Math.sin(mAng);
      var hx = cx + (r - 24) * Math.cos(hAng), hy = cy + (r - 24) * Math.sin(hAng);
      return '<svg viewBox="0 0 128 124" width="122" height="118" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>' +
        marks +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) + '" stroke="#0F172A" stroke-width="3.6" stroke-linecap="round"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3.2" fill="#1E293B"/>' +
      '</svg>';
    },

    // 5. 立體圖形示意圖（prism / cylinder / pyramid / cone / sphere）
    solidFig: function (kind) {
      var s = '';
      if (kind === 'prism') {
        s = '<polygon points="48,38 118,38 118,92 48,92" fill="#BAE6FD" stroke="#1E293B" stroke-width="1.8"/>' +
            '<polygon points="48,38 72,20 142,20 118,38" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
            '<polygon points="118,38 142,20 142,74 118,92" fill="#7DD3FC" stroke="#1E293B" stroke-width="1.8"/>';
      } else if (kind === 'cylinder') {
        s = '<path d="M 56 30 L 56 86 A 38 12 0 0 0 132 86 L 132 30 Z" fill="#FDE68A" stroke="#1E293B" stroke-width="1.8"/>' +
            '<ellipse cx="94" cy="30" rx="38" ry="12" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.8"/>';
      } else if (kind === 'pyramid') {
        s = '<polygon points="94,16 46,88 112,96" fill="#DDD6FE" stroke="#1E293B" stroke-width="1.8"/>' +
            '<polygon points="94,16 112,96 144,74" fill="#C4B5FD" stroke="#1E293B" stroke-width="1.8"/>';
      } else if (kind === 'cone') {
        s = '<path d="M 94 16 L 52 84 A 42 12 0 0 0 136 84 Z" fill="#FECDD3" stroke="#1E293B" stroke-width="1.8"/>' +
            '<ellipse cx="94" cy="84" rx="42" ry="12" fill="none" stroke="#1E293B" stroke-width="1.4" stroke-dasharray="3,2"/>';
      } else {
        s = '<circle cx="94" cy="58" r="38" fill="#BBF7D0" stroke="#1E293B" stroke-width="2"/>' +
            '<ellipse cx="94" cy="58" rx="38" ry="12" fill="none" stroke="#15803D" stroke-width="1.3" stroke-dasharray="3,2"/>';
      }
      return '<svg viewBox="0 0 188 112" width="178" height="106" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 6. 平面圖形（circle / tri / quad / pent / hex）
    shape2D: function (kind) {
      var s = '';
      if (kind === 'circle') s = '<circle cx="94" cy="54" r="38" fill="#DBEAFE" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'tri') s = '<polygon points="94,16 140,92 48,92" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'quad') s = '<polygon points="56,24 138,24 128,88 46,88" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'pent') s = '<polygon points="94,14 140,46 122,94 66,94 48,46" fill="#EDE9FE" stroke="#1E293B" stroke-width="2"/>';
      else s = '<polygon points="70,18 118,18 142,54 118,90 70,90 46,54" fill="#FCE7F3" stroke="#1E293B" stroke-width="2"/>';
      return '<svg viewBox="0 0 188 108" width="176" height="102" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 7. 直線與曲線示意圖
    lineFig: function (kind) {
      var s = '';
      if (kind === 'straight') s = '<line x1="28" y1="54" x2="176" y2="30" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>';
      else if (kind === 'curve') s = '<path d="M 28 60 Q 70 12 106 54 T 178 44" fill="none" stroke="#E11D48" stroke-width="3" stroke-linecap="round"/>';
      else s = '<path d="M 52 72 A 48 48 0 0 1 148 72 Z" fill="#FEF3C7" stroke="#1E293B" stroke-width="2.2"/>';
      return '<svg viewBox="0 0 204 92" width="194" height="88" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 8. 5 格橫排位置圖（由左至右）
    posRow: function (items) {
      var cells = '';
      for (var i = 0; i < items.length; i++) {
        var x = 14 + i * 52;
        cells += '<rect x="' + x + '" y="20" width="48" height="44" rx="8" fill="#F8FAFC" stroke="#475569" stroke-width="1.6"/>' +
          '<text x="' + (x + 24) + '" y="47" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">' + items[i] + '</text>';
      }
      return '<svg viewBox="0 0 284 82" width="272" height="78" xmlns="http://www.w3.org/2000/svg">' +
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← Left</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">Right →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['Day', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
      var html = '<rect x="10" y="6" width="252" height="114" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/>' +
        '<rect x="10" y="6" width="252" height="22" rx="5" fill="#0284C7"/>' +
        '<text x="136" y="21" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">' + title + '</text>';
      for (var c = 0; c < 7; c++) {
        html += '<text x="' + (28 + c * 36) + '" y="43" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + (c === 0 ? '#DC2626' : '#334155') + '">' + dows[c] + '</text>';
      }
      var day = 1;
      for (var r = 0; r < 3; r++) {
        for (var c2 = 0; c2 < 7; c2++) {
          if (r === 0 && c2 < startDow) continue;
          if (day > 15) break;
          html += '<text x="' + (28 + c2 * 36) + '" y="' + (65 + r * 22) + '" text-anchor="middle" font-size="11" font-weight="800" fill="' + (c2 === 0 ? '#DC2626' : '#0F172A') + '">' + day + '</text>';
          day++;
        }
      }
      return '<svg viewBox="0 0 272 126" width="262" height="122" xmlns="http://www.w3.org/2000/svg">' + html + '</svg>';
    }
  };

  H.SVG1 = SVG1;
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P1 Topics 01–05（每課 20 種獨立參數化題型 ＝ 100 種題型）
   - 01: MATH-P1-01-NUM20   1 至 20 的認識（順倒數與單雙數）
   - 02: MATH-P1-02-BONDS   數的組合與分解（2 至 18 基本拆數）
   - 03: MATH-P1-03-ADD20   18 以內的加法與減法（湊十法與破十法）
   - 04: MATH-P1-04-ZERO    0 的認識（沒有與直尺起點）
   - 05: MATH-P1-05-NUM100  100 以內的數（十位與個位位值）
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Looking at the diagram of the ten-frame, how many dots are there in total?',
        n + ' grain', [(n + 1) + ' grain', (n - 1) + ' grain', (n - 10) + ' grain'],
        'The left box is full of 10 capsules, the right box has it ' + (n - 10) + ' grain, in total ' + n + ' grain.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'Fill in the blanks following the sequence rule: ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + ' □ How much should be filled?',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        'Add 1 in a sequence each time: ' + (start + 1) + ' The back is ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'Fill in the blanks according to the countdown pattern: ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □, □ How much should be filled?',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        'Subtract 1 from the countdown each time, and you can do it ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, 'Which of the following numbers is \'singular\'?',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        'After pairing two in two, the extra one will be left with an odd number (the units digit is 1, 3, 5, 7, 9), so ' + odd + ' It is singular.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, 'Which of the following numbers is a "dual number"?',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        'Two pairs of pairs happen to leave no even numbers (the units digits are 0, 2, 4, 6, 8), so ' + even + ' It is an even number.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, 'Two two consecutive Land Sequences: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □, □ How much should be filled?',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        'Add 2 each time: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, 'Fill in the blanks according to the odd number: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □, □ How much should be filled?',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        'Adjacent singular numbers add 2 each time: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, 'In "' + a + ', ' + b + ', 9, ' + (a - 2) + ' Among the four numbers, which one is the largest?',
        String(b), [String(a), '9', String(a - 2)],
        'The later the sequence in the sequence, the larger the number, ' + b + ' Maximum.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Ranked right next to "' + n + ' What are the two adjacent numbers before and after "respectively?"',
        (n - 1) + ' And ' + (n + 1), [(n - 2) + ' And ' + (n + 2), n + ' And ' + (n + 1), (n - 1) + ' And ' + (n + 2)],
        'The first number is ' + n + ' − 1 = ' + (n - 1) + ', the following number is ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, '1 Ten sum ' + u + ' How many do you add up?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, 'How many \'tens\' are in the number \'20\'?',
        '2 tens', ['20 tens', '1 ten', 'Ten tens'],
        '10 + 10 = 20, so 20 consists of 2 tens.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', 'Fourteen', 'Forty', 'Fourteen', 'Eleven'], ['17', 'Seventeen', 'Seventy', 'Seventeen', 'Eleven'], ['19', 'Nineteen', 'Ninety', 'Nineteen', 'Twelve']]);
      return H.mkQ(1, 'Put "' + pack[0] + '" Written as Chinese numerals (Chinese pronunciation):',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' Pronounced as "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, 'How many "even numbers" are there between 1 and 10 (including 1 and 10)?',
        '5', ['4', '6', '10'],
        'Even numbers are 2, 4, 6, 8, 10—exactly 5!',
        { mode: 'fill', trap: 'Even numbers, omissions, and tails within the interval are 10' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, 'There is a number greater than 15 but less than 19, and it is a "singular." What is this number?',
        '17', ['16', '18', '15'],
        'Between 15 and 19 are 16, 17, and 18, of which only 17 is singular!',
        { mode: 'fill', trap: 'Multi-condition filtering for odd-even numbers and intervals' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, 'Eight children lined up to buy ice cream, and Xiaoming was the "fifth." Xiaoming [front] How many children are there?',
        '4 people', ['5 people', '3 people', '8 digits'],
        'The fifth child means there are 5 - 1 = 4 children ahead (1st, 2nd, 3rd, 4th)!',
        { mode: 'fill', trap: 'Ahead of the N is N-1' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' The children lined up in a line, and Xiaoqing started counting from the front ' + pos + ' Individual. Xiao Qing [Later] How many children are there?',
        behind + ' Position', [(behind + 1) + ' Position', (pos - 1) + ' Position', pos + ' Position'],
        'Put Xiao Qing and the one in front of her ' + pos + ' People minus: ' + tot + ' − ' + pos + ' = ' + behind + ' Position!',
        { mode: 'fill', trap: 'Number of people at the back of the line = total minus rank' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, 'Two, two, two [countdown]: ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □, □ How much should be filled?',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'Countdown minus 2 each time: ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (Be careful not to add 2 in sequence!) )。',
        { mode: 'fill', trap: 'Jump count count mistakenly counts as a sequence' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, 'Arrange "13, 9, 20, 16" from largest to smallest (points awarded only if all are correct):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        'From largest to smallest: 20 > 16 > 13 > 9 (Be careful with questions requiring from largest to smallest!) )。',
        { mode: 'mc', trap: 'I couldn\'t see clearly from large to small' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(Discussion question) The children are lining up to receive their awards, and Xiao Lang is in front of them ' + front + ' Students, and behind them are the others ' + back + ' Number of classmates. How many classmates does this team have? (Don\'t forget to count Xiaolang himself!) )',
        tot + ' Position', [(front + back) + ' Position', (front + back - 1) + ' Position', (tot + 1) + ' Position'],
        front + ' + ' + back + ' + 1 (Xiaolang himself) = ' + tot + ' Position!',
        { mode: 'word', trap: 'Forgot to add the total number of people in line plus the protagonist himself' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(Discussion question) The students lined up in a horizontal row to take photos, and from the left, Jiaxin ranked first ' + L + ' Counting from the right, Ka Yan ranks first ' + R + ' Individuals. How many classmates are there in this row? (Careful, Jiaxin might get counted twice!) )',
        tot + ' Position', [(L + R) + ' Position', (L + R + 1) + ' Position', (tot - 1) + ' Position'],
        L + ' + ' + R + ' − 1 = ' + tot + ' (Jiaxin counted once and must be subtracted by 1!) )。',
        { mode: 'word', trap: 'Adding left and right ordinals requires subtracting duplicate protagonists' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, 'Split 10 into two parts: 10 can be divided into two parts ' + a + ' And □, what is □?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' And ' + b + ' Synthesis 10.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' And ' + b + ' How much do you synthesize?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' It can be divided ' + a + ' And how much?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' It can be divided ' + a + ' And how much?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ', hence the division ' + a + ' And ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' It can be evenly divided into two identical numbers: ' + tot + ' = □ + □, what is □?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 and ' + u + ' How much do you synthesize?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'Yes ' + tot + ' The apples were placed in two baskets, red and yellow, and the red basket was placed ' + a + ' How many were placed in the yellow basket?',
        b + ' One', [(b + 1) + ' One', (b - 1) + ' One', (tot + a) + ' One'],
        tot + ' Divide ' + a + ' And ' + b + ', yellow basket included ' + b + ' One.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, 'Which of the following numbers exactly equals "' + tot + '"?',
        a + ' And ' + b, [a + ' And ' + (b + 1), (a - 1) + ' And ' + b, (a + 1) + ' And ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, 'See the diagram of the ten-frame, it already exists ' + n + ' Dots, how many more dots do you need to fit just enough to fit 10?',
        need + ' grain', [n + ' grain', (need + 1) + ' grain', (need - 1) + ' grain'],
        'Count blank cells (or count 10 - ' + n + ')= ' + need + ' grain.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' And ' + b + ' How much do they add up?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, 'Divide 15 pieces of candy between the two siblings, and the older brother gets it ' + a + ' How many grains does my sister have?',
        b + ' grain', [(b + 1) + ' grain', (b - 1) + ' grain', (tot + a) + ' grain'],
        '15 Percent ' + a + ' And ' + b + ', sister is fine ' + b + ' grain.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, 'Which of the following numbers cannot be combined with 10?',
        '4 and 7', ['3 and 7', '2 and 8', '4 and 6'],
        '4 + 7 = 11 ≠ 10, and the other three groups combine to 10.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, 'Take ' + tot + ' Divided into three parts: ' + a + ', ' + b + ' And □, how much should square □ fill?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'Add two known copies first: ' + a + ' + ' + b + ' = ' + (a + b) + ' ； Third portion = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: 'Break down the three numbers and forget to subtract the second portion' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, 'If you divide 6 pieces of sugar between the older brother and the younger brother (each receiving at least 1 piece), how many different ways are there in total?',
        '5 types (1 and 5, 2 and 4, 3 and 3, 4 and 2, 5 and 1)', ['3 types', '6 types', '4 types'],
        'Brother can take 1, 2, 3, 4, or 5 pills—five different ways to divide them!',
        { mode: 'mc', trap: 'All combinations are distinguished for two people (ordered).' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, 'You can take it ' + odd + ' Are the particles evenly distributed between two people (without slicing), so that the two have exactly the same number of grains?',
        'No, because ' + odd + ' It\'s odd, and after splitting evenly, there will always be one extra grain',
        ['Yes, everyone gets a share ' + Math.floor(odd / 2) + ' No grains remain', 'Yes, because anything greater than 10 can be evenly divided', 'Yes, 5 per person'],
        'Only even numbers can be divided into two identical integers; Odd numbers always have 1 grain left!',
        { mode: 'mc', trap: 'Singular cannot be an integer divided into two equal parts' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, 'A number can be divided into ' + a + ' And ' + b + ' If you divide it into 10 and □, what is the □ of the square?',
        String(tot - 10), [String(tot), String(a), String(b)],
        'This number was originally ' + a + ' + ' + b + ' = ' + tot + ', split into 10 and ' + (tot - 10) + '!',
        { mode: 'fill', trap: 'Combine the original numbers and then refactor' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, 'Inside the box ' + n + ' Pencils, all placed inside the red and blue bags. If the red bags were put in ' + n + ' So how many branches does the blue bag have?',
        '0 branches', ['1 branch', n + ' Branch', (n - 1) + ' Branch'],
        n + ' It can be divided ' + n + ' And 0, the blue bag is empty (0 branches).',
        { mode: 'fill', trap: 'Decomposition with 0' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, 'Give 10 sugars to Xiaoming and Xiaoqing, asking Xiaoming to have "2 more sugars" than Xiaoqing. How many do they each get?',
        'Xiaoming has 6 capsules, Xiaoqing has 4 capsules', ['Xiaoming has 7 capsules, Xiaoqing has 3 capsules', 'Xiaoming has 5 capsules, Xiaoqing has 5 capsules', 'Xiaoming has 8 capsules, Xiaoqing has 2 capsules'],
        '6 + 4 = 10, and 6 - 4 = 2, which fully meets the criteria!',
        { mode: 'mc', trap: 'Conditional decomposition (two numbers sum 10 and differ by 2)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(Thinking question) Put "' + pack[0] + '" is divided into three "consecutive integers" (one after another with a difference of 1). What are these three numbers?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' Consecutive differences of 1, and the sum exactly equals ' + pack[0] + '!',
        { mode: 'mc', trap: 'Factorize into three consecutive integers' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(Thinking question) Given ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ', and ● = ' + b + ' 。 What is ☆ + ▲ equal?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: 'Two-step symbol decomposition and substitution' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, 'Calculate: 9+ ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Ten Methods of Assembling Together: Hold ' + b + ' Divide into 1 sum ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Method for Making Ten: ' + a + ' + ' + (10 - a) + ' = 10, then add up ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, 'Calculate: ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Breaking the Ten Methods: to grab ' + a + ' Divide into 10 sums ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Breaking the Ten Methods: 10 - ' + b + ' = ' + (10 - b) + ', and add another seat ' + (a - 10) + ' Sure ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        'Add the digits: ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', add 10 to get it ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        'Subtract the units place, keeping the tens place 1: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Let\'s count first ' + a + ' + ' + c + ' = 10, then add up ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'Let\'s count first ' + a + ' − ' + b + ' = 10, then calculate 10 - ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, 'Use the \'Ten Method\' to calculate 8+ ' + b + ' At that time, one should first hold it ' + b + ' Which two numbers are divided so that 8 becomes 10?',
        '2 and ' + (b - 2), ['1 and ' + (b - 1), '3 and ' + (b - 3), '8 and ' + b],
        '8 You need to add 2 to make 10, so take it ' + b + ' Split into 2 sums ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ' Originally ' + a + ' A piece of candy, mom will give her more ' + b + ' How many pieces of candy does she have now?',
        tot + ' grain', [(tot - 1) + ' grain', (tot + 1) + ' grain', Math.abs(a - b) + ' grain'],
        a + ' + ' + b + ' = ' + tot + ' grain.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, 'On the plate ' + a + ' A cookie, the puppy sneaked into it ' + b + ' How many pieces are left on the disk?',
        rem + ' Block', [(rem + 1) + ' Block', (rem - 1) + ' Block', (a + b) + ' Block'],
        a + ' − ' + b + ' = ' + rem + ' Block.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, 'Fill in the blanks: ' + a + ' + □ = ' + tot + ', how much should be filled in the □ square?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: 'To find the unknown add, use the subtraction method' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, 'Fill in the blanks: ' + a + ' − □ = ' + b + ', how much should be filled in □ square? (Be careful not to misuse addition!) )',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Subtrahend = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: 'Mistakenly using addition to find unknown subtraction' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' Yes ' + a + ' A sticker, compare ' + p[1] + '" More"' + diff + ' Zhang. ' + p[1] + ' How many stickers are there?',
        b + ' Zhang', [(a + diff) + ' Zhang', (b + 1) + ' Zhang', (b - 1) + ' Zhang'],
        p[0] + ' More often, that is ' + p[1] + ' Less: ' + a + ' − ' + diff + ' = ' + b + ' Cheung (see \'many\', do not add them together!) )。',
        { mode: 'fill', trap: 'Contrarian comparisons show bullish but declining instead' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' Yes ' + a + ' Branches with colored brushes, compared to others ' + p[1] + '" Little."' + diff + ' Branch. ' + p[1] + ' How many colored pens are there?',
        b + ' Branch', [Math.abs(a - diff) + ' Branch', (b - 1) + ' Branch', (b + 1) + ' Branch'],
        p[0] + ' Less immediately ' + p[1] + ' More often: ' + a + ' + ' + diff + ' = ' + b + ' Branch (see \'few\', do not subtract from it!) )。',
        { mode: 'fill', trap: 'Reverse comparison is less frequent but rather increased' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'On the table ' + a + ' The apple, ' + b + ' The orange and ' + c + ' A toy car. How many fruits are there on the table?',
        tot + ' One', [(tot + c) + ' One', (a + c) + ' One', (b + c) + ' One'],
        'Toy cars are not fruit! Fruit is shared ' + a + ' + ' + b + ' = ' + tot + ' One.',
        { mode: 'fill', trap: 'Unnecessary information interference' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, 'Make the left and right sides equal: ' + a + ' + ' + b + ' = ' + c + ' + □, how much should the □ square be filled?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        'Left side = ' + sum + ', right side ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (Do not sum them all together.) ' + sum + ' Fill in directly into □! )。',
        { mode: 'fill', trap: 'The equation balance mistakenly fills the left sum directly into the right side' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(Word problem) The school bus was originally there ' + start + ' There were students after arriving at the station ' + off + ' When Wei dismounted, there was another ' + on + ' Get on the bus. How many students are on the school bus now?',
        ans + ' Position', [(start - off) + ' Position', (start + off + on) + ' Position', (ans + 1) + ' Position'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' Position.',
        { mode: 'word', trap: 'Subtract first, add later—two-step word problems' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(Discussion question) Xiaoming ate it ' + eaten + ' After a strawberry, there was still some left on the plate ' + left + ' grains. How many strawberries are on the plate?',
        orig + ' grain', [Math.abs(eaten - left) + ' grain', (orig - 1) + ' grain', (orig + 1) + ' grain'],
        'Combine what you eat with what\'s leftover: ' + eaten + ' + ' + left + ' = ' + orig + ' Grain (see \'eaten\'), do not blindly subtract it!) )。',
        { mode: 'word', trap: 'Reverse the original quantity (see \'eat\' and then add)' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'There were originally 5 cookies on the plate, but all were eaten. How many cookies are on the plate now?',
        '0 pieces', ['1 piece', '5 pieces', '10 pieces'],
        'Eating all of it means "no," indicated by the number 0.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Calculate: ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        'Any number plus 0 still equals the original number ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, 'Calculate: 0+ ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Calculate: ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        'Subtracting 0 means nothing is taken away; the answer is still yes ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        'Subtracting two identical numbers will always result in zero.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, 'What does the \'0\' mark on the far left of the ruler mean?',
        'The "starting point" for measuring length', ['This ruler is broken', 'The length is 10 centimetres', 'Places that do not need alignment'],
        '0 not only means "none," but on the ruler it also indicates the "starting point" of the measurement.', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, 'Among the four numbers "0, 3, 1, 5," which number is the 【smallest】?',
        '0', ['1', '3', '5'],
        '0 is less than 1, so 0 is the minimum.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, 'Calculate: 0 + 0 - 0 =',
        '0', ['1', '2', '3'],
        '0 plus 0 minus 0 is still 0.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'Fill in the blanks in sequential order: 0, □, 2, 3, 4. How much should be filled in the □ square?',
        '1', ['0', '5', '10'],
        'The number after 0 is 1.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, 'What is the function of the units digit \'0\' in the number \'20\'?',
        'Indicates that the units digit has no remainder and is used to occupy the units digit (if removed, it becomes 2!). )',
        ['If it doesn\'t work, you can delete it at will', 'Indicates 20 ones', 'Indicates one less item'],
        'The zero in the units place acts as a "place holder," leaving 2 in the tens place to represent 20.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, 'In mathematics, is the number "0" odd or even?',
        'Even', ['Odd', 'It is both singular and even', 'Numbers greater than 1'],
        '0 is divisible by 2 and, like 2, 4, and 6, is separated by 2, so 0 is even!', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'A single pen for sale ' + p + ' Yuan, Xiaoming just paid ' + p + ' How much should the staff recover?',
        '0 yuan', ['1 yuan', p + ' Yuan', '10 yuan'],
        p + ' − ' + p + ' = 0 yuan.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, 'Fill in the blanks: ' + a + ' - □ = 0, how much should square □ fill?',
        String(a), ['0', '1', String(a - 1)],
        'Subtract yourself to get 0: ' + a + ' − ' + a + ' = 0 (Do not mistakenly fill in 0!) )。',
        { mode: 'fill', trap: 'a-□=0 Incorrect 0' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, 'Fill in the blanks: ' + a + ' − □ = ' + a + ', how much should be filled in the □ square?',
        '0', [String(a), '1', String(a - 1)],
        'Subtracting 0 to keep the value unchanged: ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'a-□=a, misfilled a' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, 'What does the temperature on Snow Mountain show "0°C" in winter?',
        'The temperature just reached zero degrees of freezing water (extremely cold).',
        ['There was absolutely no warmth', 'The weather was extremely hot', 'The thermometer is broken'],
        'The 0°C on the thermometer is the freezing point (reference scale), not "no temperature"!',
        { mode: 'mc', trap: '0 is the reference scale on the thermometer, not none' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, 'Comparing "9 - 9" and "0 + 1," which equation has a larger answer?',
        '0 + 1 is larger', ['9 - 9 is larger', 'The two are equal', 'Both are 0'],
        '9 - 9 = 0, 0 + 1 = 1, so 0 + 1 is larger.',
        { mode: 'mc', trap: 'Compare results of expressions containing zero' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, 'Fill in the blanks: ' + a + ' − ' + b + ' - □ = 0, how much should square □ fill?',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', then subtract ' + c + ' It just happened to become zero!',
        { mode: 'fill', trap: 'Repeatedly reducing to 0 easily leads to mistaken zero filling' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, 'How many integers are counted from "0" to "10" (including 0 and 10)?',
        '11', ['10', '9', '12'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10—with an extra zero, there are 11 numbers in total!',
        { mode: 'fill', trap: 'Counting from 0 to 10, leaking 0 itself' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(Thinking question) If you use the number cards \'0\' and \'6\' to form a two-digit number, which two-digit number can you make? Why can\'t it be written as \'06\'?',
        'Only 60 can be formed, because the tens digit (first bit) of a two-digit number cannot be 0',
        ['It can form two two-digit numbers: 60 and 06', 'Only 06 can be formed', 'It cannot form any two-digit number'],
        'The first zero digit "06" is actually just a single digit 6, not a two-digit number, so it can only form 60!',
        { mode: 'mc', trap: 'Two tens of bits, no zeros allowed' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(Application problem) The original inside of the box ' + a + ' The red ball is a sum ' + b + ' The PE teacher took all the balls to class and then put back the 0 balls. How many balls were left in the box at the end? How many balls did the teacher take in total?',
        'Zero left, taken away ' + tot + ' One', ['The rest ' + tot + ' Took 0', 'Zero left, taken away ' + a + ' One', 'The remaining one was taken away ' + (tot - 1) + ' One'],
        'Total balls = ' + a + ' + ' + b + ' = ' + tot + ' Take all of them, leaving 0.',
        { mode: 'mc', trap: 'Double ask about the remaining and the total number taken away' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, 'Look at the bead on the abacus in the diagram and write down the two-digit number it represents:',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        'Ten people have it ' + t + ' There is a spot for the grain ' + u + ' grain, indicates ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' The ten sums ' + u + ' How many do you add up?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'In two-digit "' + num + ' What are the tens digits and the units digits?',
        'Ten are yes ' + t + ', the number of units is ' + u, ['Ten are yes ' + u + ', the number of units is ' + t, 'Ten are yes ' + (t * 10) + ', the number of units is ' + u, 'The tens digit is 1, the ones digit is ' + u],
        'On the left is the ten digits (' + t + '), and the one digit on the right (' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'In "' + num + ' In ", the digit "' + t + ' What is the value represented by "?"',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' In the ten position, it represents ' + t + ' Ten, that is ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, 'Ten ten-ten-land numbers: ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □, □ How much should be filled?',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        'Add 10 each time: ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, 'Five of five lands: ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □, □ How much should be filled?',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        'Add 5 each time: ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, 'What is the total of 10 tens?',
        '100', ['10', '20', '1 000'],
        'Tens of ten = 100.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, 'Compare "' + a + '" and "' + b + ' Which number is larger?',
        String(b), [String(a), 'Same size', 'Cannot be compared to others'],
        'Let\'s start with ten people: ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ', so ' + b + ' Larger (don\'t just look at the unit 9! )。', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, 'What is the next number immediately after "99"?',
        '100', ['98', '90', '101'],
        '99 + 1 = 100 (the smallest three-digit number).', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, 'Which of the following numbers is \'singular\'?',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        'Numbers with the units digit 1, 3, 5, 7, 9 are odd, so ' + odd + ' It is singular.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', 'Forty-seven', 'Seventy-four', 'Forty-seven', 'Four hundred seven'], ['80', 'Eighty', 'Zero eight', '80', 'Eight hundred'], ['93', 'ninety-three', 'Thirty-nine', 'Nine three', 'Nine hundred and three']]);
      return H.mkQ(1, 'Put "' + pack[0] + '" Write Chinese numbers":',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' Pronounced as "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, 'What are the "largest two-digit number" and the "smallest two-digit number"?',
        '99 and 10', ['100 and 10', '99 and 11', '98 and 10'],
        'The smallest two-digit number is 10, and the largest two-digit number is 99.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, 'Ranked right next to "' + tens + ' What is the integer in front of [[Front]? (Be careful not to cross ten places!) )',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (Do not give the wrong answer.) ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: 'The number before the whole number of tens mistakenly subtracts 10' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, 'Put the number card "' + a + '" and "' + b + '" Forming a two-digit number, how much larger is the "largest two-digit number" compared to the "smallest two-digit number"?',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'The largest is ' + (b * 10 + a) + ', the smallest is ' + (a * 10 + b) + ', the difference ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'Set the maximum and minimum two-digit numbers and then find the difference' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, 'In two-digit "' + d + '' + d + '" on the left ' + d + '" Compared to the one on the right"' + d + ' How much larger is the value represented by ""?',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        'On the left ' + d + ' In the ten representatives ' + (d * 10) + ', the one on the right ' + d + ' Represents in the \' position ' + d + ', large ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: 'The same digit differs from the units digit in tens places' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, 'On the ten and one units places, placing all [5 counting beads] on the abacus yields the "smallest two-digit number" you can represent?',
        '14', ['50', '05', '23'],
        'For two tens of positions, there must be at least one bead; the remaining 4 beads are placed in the slot, resulting in the smallest two-digit number 14 (05 is not a two-digit number!). )。',
        { mode: 'fill', trap: 'For the abacus group, the minimum two digits and dozens of digits must reserve one grain' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, 'Which of the following numbers is 【closest to 70】?',
        '68', ['62', '75', '80'],
        '68 and 70 are only 2 (closer than 75 by 5 and 62 by 8 differences!) )。',
        { mode: 'mc', trap: 'The closest to the target must be calculated as absolute difference' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, 'Arrange "58, 85, 50, 80" from smallest to largest (points awarded only if all are correct):',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'Compete for tens and then for the singles: 50 < 58 < 80 < 85.',
        { mode: 'mc', trap: 'Sort by reversing two-digit numbers' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(Thinking question) On the "1 to 100 hundreds" table with 10 numbers per row, the numbers ' + n + ' The one directly below is the one ' + (n + 10) + ' 。 May I ask the numbers? ' + n + ' What number is the \'diagonal diagonal at the bottom right\'?',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        'Move down 1 grid plus 10 (' + (n + 10) + '), then move it one square to the right and add 1, and you get it ' + (n + 11) + '!',
        { mode: 'fill', trap: 'Move the hundred-count table down by 10, move it right and add 1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(Discussion question) For a two-digit number, what is the largest two-digit number that meets this condition where the units digit is 3 times greater than the tens digit?',
        '69', ['96', '58', '79'],
        'The largest units place can only be 9, so tens = 9 - 3 = 6, so the maximum is 69 (96 is 3 times greater than the ones place, which is the opposite!). )。',
        { mode: 'mc', trap: 'The units digit is greater than the tens digit, 3, do not reverse it to 96' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P1 Topics 06–10（每課 20 種獨立參數化題型 ＝ 100 種題型）
   - 06: MATH-P1-06-ADD2D   兩位數加法（不進位與滿十進一直式）
   - 07: MATH-P1-07-SUB2D   兩位數減法（不退位與拆十借位直式）
   - 08: MATH-P1-08-LENGTH  長度與距離（厘米 cm 與斷尺量度）
   - 09: MATH-P1-09-COINS   香港貨幣（硬幣辨識、兌換與付款）
   - 10: MATH-P1-10-CLOCK   時間（一）：幾時正與幾時半
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        'Digits plus digits, tens digits plus ten: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        'Align bits and add bits: ' + a + ' + ' + b + ' = ' + ans + ' (Do not add it to the top ten!) )。', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        'Only adding the tens digits remains the units place: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        'Position ' + u + ' + ' + b + ' = ' + (u + b) + ' (Ten to ten digits), you get it ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'When the units reach 10, advance 1 toward the tens place: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Position ' + u1 + ' + ' + u2 + ' = 10, write 0 in the units digit and carry 1 to the tens place, you get it ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, 'No need to calculate, "' + a + ' + ' + b + '" is equal to the result of which of the following equations?',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        'Commutative law of addition: swap the positions of two addends, and the sum remains unchanged.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Let\'s start by compiling the following: ' + a + ' + ' + c + ' = 40, then add ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, 'One book for sale ' + p1 + ' Yuan, sold for a single pencil case ' + p2 + ' How much is the total selling price?',
        tot + ' Yuan', [(tot - 10) + ' Yuan', Math.abs(p1 - p2) + ' Yuan', (tot + 10) + ' Yuan'],
        p1 + ' + ' + p2 + ' = ' + tot + ' Yuan.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, 'Class 1A does ' + c1 + ' Classmates in class 1B ' + c2 + ' Number of students. How many students are there in both classes in total?',
        tot + ' Position', [(tot - 10) + ' Position', (tot + 10) + ' Position', (tot - 1) + ' Position'],
        c1 + ' + ' + c2 + ' = ' + tot + ' Position.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, 'A box of biscuits is available ' + a + ' Block blocks, how many cookies does buying 2 boxes have in total?',
        ans + ' Block', [(a + 2) + ' Block', (ans - 10) + ' Block', (ans + 2) + ' Block'],
        a + ' + ' + a + ' = ' + ans + ' Block.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, 'Calculate: ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        'The units and tens digits are carried in succession, exactly equal to 100.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'Xiao Ming calculated "' + a + ' + ' + b + '" is mistakenly counted as "' + wrong + '", because he took it ' + b + ' I accidentally added it to the tens place! What is the correct answer?',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' is a pair of units digits, ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: 'One digit misaligned with the sum of the tens digits' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, 'Calculate: ' + a + ' + ' + b + ' =(Be careful, the 1 in the tens digit will be added to the units digit! )',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Position ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' Advance 1; ten places ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', okay ' + ans + '。',
        { mode: 'fill', trap: 'Ten places are omitted and rounded up by 1' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' Yes ' + a + ' Star-shaped stickers, compare ' + p[1] + '" Little."' + diff + ' grain. ' + p[1] + ' How many are there?',
        b + ' grain', [(a - diff) + ' grain', (b - 10) + ' grain', (b + 10) + ' grain'],
        p[0] + ' Less immediately ' + p[1] + ' For more often, use addition: ' + a + ' + ' + diff + ' = ' + b + ' Grain (see \'few\', do not subtract from each other!) )。',
        { mode: 'fill', trap: 'Reverse comparison is less frequent but rather increased' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, 'The flower shop sold it ' + out + ' After the sunflower, there is still some remainder ' + left + ' Florists. How many sunflowers does the flower shop have?',
        orig + ' Cluster', [Math.abs(left - out) + ' Cluster', (orig - 10) + ' Cluster', (orig + 10) + ' Cluster'],
        'Combine the sell and the remainder: ' + out + ' + ' + left + ' = ' + orig + ' Bloom!',
        { mode: 'fill', trap: 'Saw a sell-off mistake (calculate the original number and add it)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'Fill in the blanks: □ - ' + a + ' = ' + b + ', how much should be filled in the □ square?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'Minuend = difference + subtrahend = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: 'To find the subtracted, we need to use addition' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'Mother was original ' + a + ' Eggs, and today I bought another dozen eggs. How many eggs are there now?',
        tot + ' Only', [(a + 6) + ' Only', (a + 10) + ' Only', (tot - 10) + ' Only'],
        'A dozen = 12; ' + a + ' + 12 = ' + tot + ' Only!',
        { mode: 'fill', trap: 'Hidden quantity (one dozen = 12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(Application problem) Xiao Xuan bought a box ' + a + ' Moto\'s crayons, one book ' + b + ' Yuan\'s sketchbook and one ' + c + ' How much do you have to pay in total for a plastic eraser?',
        tot + ' Yuan', [(a + b) + ' Yuan', (tot - 10) + ' Yuan', (tot + 10) + ' Yuan'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' Yuan.',
        { mode: 'word', trap: 'Three two-digit numbers are added multiple times to carry up' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(Thinking question) In the addition equation "3★ + ▲7 = 85" ( ★ and ▲ each represent a number), ★ what are the values of and ▲?',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        'Look at the units digit: ★ +7 The last digit is 5, so ★ = 8 (8 + 7 = 15 rounded to 1); Look at the tens digit: 3 + ▲ + 1 = 8 → ▲ = 4 (check 38 + 47 = 85)!',
        { mode: 'mc', trap: 'Vertical anagram ten digits omission roundup 1' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Digit minus digit, Ten digit minus ten: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        'The units digit is aligned and the units digit is subtracted, so the tens digit remains unchanged: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        'Subtract only the tens digit, keeping the units place: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        'If the units place is insufficient, borrow 1 from the tens place to make 10: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        'Borrow 1 for each position ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ', after the ten places retreat by one, it changes ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', okay ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, 'Calculate: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        'Borrow 1 Ten Turns 10 - ' + b + ' = ' + (10 - b) + ', ten digits retreat by one, got it ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, 'Calculate: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, 'Red balloon does ' + a + ' Yes, blue balloon is ' + b + ' How many more red balloons are there than blue balloons?',
        diff + ' One', [(a + b) + ' One', (diff + 10) + ' One', (diff - 10) + ' One'],
        a + ' − ' + b + ' = ' + diff + ' One.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, 'One picture book for sale ' + p + ' Yuan, paying 50 yuan, how much should be recovered?',
        change + ' Yuan', [(change + 10) + ' Yuan', p + ' Yuan', (change - 1) + ' Yuan'],
        '50 − ' + p + ' = ' + change + ' Yuan.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        'Subtract 1 from the tens to 0, so you don\'t need to write it out; the answer is a single digit ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, 'Calculate: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', then subtract ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, 'A storybook is shared ' + tot + ' Xiao Ming had already read the page ' + read + ' How many pages remain unread?',
        rem + ' page', [(rem + 10) + ' page', (tot + read) + ' page', (rem - 1) + ' page'],
        tot + ' − ' + read + ' = ' + rem + ' page.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, 'Calculate: ' + a + ' − ' + b + ' =(Very high-frequency trap: If the units digit is not enough to subtract, borrow ten; do not use it backwards.) ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        'Position ' + u1 + ' Not enough to reduce it ' + u2 + ', you must borrow 1 from the tens place: ' + a + ' − ' + b + ' = ' + ans + ' (Reverse subtraction will result in incorrect calculations.) ' + wrong + '!)。',
        { mode: 'fill', trap: 'Reverse the large subtraction of the lower part of the lower part of the lower equation' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, 'Calculate: 100 - ' + b + ' =(Be careful that after ten digits abdicate, it becomes 9! )',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '100 borrowed position split into 90 + 10, units digit 10 - ' + (b % 10) + ', tens 9 - ' + Math.floor(b / 10) + ', okay ' + ans + '。',
        { mode: 'fill', trap: '100 minus two digits and dozens of digits to forget about transformation 9' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' Yes ' + a + ' Yuan, Bi ' + p[1] + '" More"' + diff + ' Yuan. ' + p[1] + ' How many yuan are there?',
        b + ' Yuan', [(a + diff) + ' Yuan', (b + 10) + ' Yuan', (b - 10) + ' Yuan'],
        p[0] + ' More often, that is ' + p[1] + ' Less: ' + a + ' − ' + diff + ' = ' + b + ' Yuan (do not add just because you see \'too much\'!) )。',
        { mode: 'fill', trap: 'Contrarian comparisons show bullish but declining instead' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, 'Fill in the blanks: ' + a + ' − □ = ' + b + ', how much should be filled in the □ square?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Unknown subtraction is misused for addition' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'Mum, this year ' + mom + ' Year, this year is slightly clear ' + kid + ' Age. May I ask, [5 years later], how much older is Mum than Xiao Qing?',
        diff + ' years', [(diff + 5) + ' years', (diff - 5) + ' years', (diff + 10) + ' years'],
        'The two of them grew up by 5 years at the same time, and the age difference never changed! ' + mom + ' − ' + kid + ' = ' + diff + ' (Do not add 5!) )。',
        { mode: 'fill', trap: 'The age difference does not change with the year' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'Dad paid 50 yen to buy a cup ' + p1 + ' Yuan coffee and one piece ' + p2 + ' How much should you get back for a sandwich worth a dollar?',
        rem + ' Yuan', [(p1 + p2) + ' Yuan', (50 - p1) + ' Yuan', (rem + 10) + ' Yuan'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' Yuan.',
        { mode: 'fill', trap: 'Losing two items in a row to seek recovery' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(Application question) Schoolbags sold at stationery stores ' + p1 + ' Yuan, water bottles for sale ' + p2 + ' Yuan. Mum brought 100 yuan to buy these two items. How much should she get back?',
        rem + ' Yuan', [(p1 + p2) + ' Yuan', (100 - p1) + ' Yuan', (rem + 10) + ' Yuan'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' Yuan.',
        { mode: 'word', trap: 'Discounted two items for the full 100 NT dollar' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(Discussion question) In the subtraction equation "7★ - 28 = ▲5", ★ what numbers do ▲ and ▲ represent?',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        'Look at the units place: ★ -8 gets 5, so you must borrow 1 from the tens place to become 13 - 8 = 5, so ★ = 3; 7 in the tens place subtracts 1 to become 6, 6 - 2 = 4, so ▲ = 4 (check 73 - 28 = 45)!',
        { mode: 'mc', trap: 'Subtractive word anagrams: ten digits forgotten to subtract or retreat 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, 'Looking at the attached ruler, how long is this crayon?',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        'Align the left end with 0 cm, and the right end align ' + len + ' cm, length is ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Crayons') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, 'What is the English abbreviation for the commonly used length unit in Hong Kong, \'centimetre\'?',
        'cm', ['kg', 'mL', 'km'],
        'The abbreviation for centimetre is cm (centimetre).', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, 'Which of the following objects is the closest in length to "1 cm (1 cm)"?',
        'The width of an elementary school student\'s fingernail', ['The length of a bus', 'The length of the classroom blackboard', 'The height of a desk'],
        'Fingernails are about 1 cm wide, making them a great helper for understanding 1 cm!', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, 'Looking at the attached straightedge, what is the length of this pencil in centimetres?',
        len + ' Centimetres', [(len + 1) + ' Centimetres', (len - 1) + ' Centimetres', '9 cm'],
        'Measure from 0 cm ' + len + ' cm, that is ' + len + ' Centimetres.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Pencil') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, 'The red paper strips are long ' + a + ' cm, yellow strips of paper long ' + b + ' cm, how long is the total length of two stripes connected (without overlapping)?',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'The silk ribbons of the armor are long ' + a + ' centimetres, ribbon length Yi ' + b + ' In centimetres, how long is tape A compared to ribbon B?',
        diff + ' Centimetres', [(a + b) + ' Centimetres', (diff + 1) + ' Centimetres', (diff - 1) + ' Centimetres'],
        a + ' − ' + b + ' = ' + diff + ' Centimetres.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'A ribbon is long ' + a + ' cm, cut off ' + cut + ' How many centimetres remain after cm?',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'When measuring the length of a pencil with a ruler, where should one end of the pencil be aligned for the most convenient direct reading?',
        'Align with the "0" mark (and make sure the ruler is flat and snug against the pencil)',
        ['Align with the "1" scale and read the rightmost digit directly', 'Place the ruler diagonally', 'Align with the glue edge of the ruler without markings'],
        'For general measurement, align one end of the object with the "0" scale and place it on a flat ruler!', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, 'The red pen is 12 cm long, the blue pen 9 cm, and the green pen 15 cm long. Which pen is the longest? Which pen is the shortest?',
        'Green pen is the longest, blue pen is shortest', ['The green pen is the longest, the red pen the shortest', 'The red pen is the longest, the blue pen is the shortest', 'The blue pen is the longest, the green pen the shortest'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'Xiaoming measured the desk with his hand as 5 pins, while Dad measured the same desk with his hand as 3 pins. Why are the results different?',
        'Because everyone\'s palm size is different, it needs to be measured using a standardized unit (such as centimetres).',
        ['Because the desk has shrunk', 'Because Dad counted wrong', 'Because Xiaoming had made a mistake'],
        'Custom units vary in length for each person, so you must use standard units like "centimetre (cm)"!', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, 'Each swastika clip is 3 cm long and arranged in a single row ' + n + ' A swastika clip is exactly as long as a toothbrush. How long is this toothbrush?',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' Add the 3 cm = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, 'What is the approximate length of a regular small eraser?',
        '4 centimetres', ['40 cm', '100 centimetres', '0 centimetres'],
        'Regular erasers are about 3 to 5 centimetres long.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, 'Looking at the diagram, the left side of this ruler is broken! The eraser started from "' + start + ' cm" and align the right end with "' + end + ' cm"。 How long is the eraser in cm?',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        'Measuring with a truncation scale must use "end point minus start point": ' + end + ' − ' + start + ' = ' + len + ' cm (Do not read the right-end digit directly ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, 'Eraser'), trap: 'Measurement of the Metering Misread the End Scale Scale' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, 'Looking at the diagram, Xiao Lang aligns the "1 cm" ruler with the left end of the pencil, and stops at the right end at the ' + end + ' cm"。 How long is this pencil in cm?',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        'Starting from 1 cm is not starting from 0! Actual length = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'Pencil'), trap: 'Starting from 1 cm, I forgot to subtract 1' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, 'Both ends of the two cotton ropes are aligned between 0 cm and 8 cm, but string A is "straight" and rope B is "twisted." Which rope is actually longer?',
        'Rope B (curved) is longer', ['Both are the same length', 'The nail rope (straightened) is longer', 'Impossible to determine'],
        'If a bent rope is straightened, it will definitely exceed 8 cm, so rope B is actually longer!',
        { mode: 'mc', trap: 'Strings with both ends aligned but bent are longer' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, 'There are three paths from school to park: Route A is straight, while Route B and Route C are winding. Which road is the shortest?',
        'Road A (Straight Road)', ['Road B', 'Road C', 'All three are equally short'],
        'The shortest distance between two points is in a straight line!',
        { mode: 'mc', trap: 'The line between the two points is the shortest' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, 'The red cord is long ' + a + ' cm, which is "shorter" than the blue cord. ' + diff + ' cm。 How long is the blue cord in cm?',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        'The red string is shorter, meaning the blue string is longer: ' + a + ' + ' + diff + ' = ' + b + ' cm (see \'short\', do not subtract!) )。',
        { mode: 'fill', trap: 'Reverse comparison shows shortness but increases instead' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'A pencil is longer than an eraser, and a ruler is longer than a pencil. Which of these three stationery items is the shortest?',
        'Eraser', ['Pencil', 'measuring the ruler', 'Same length'],
        'Ruler > pencil > eraser, so the eraser is the shortest.',
        { mode: 'mc', trap: 'The three-item transmission comparison is the shortest counter-question' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(Application problem) Paper clips measure from 2 cm to 6 cm, and crayons measure from 3 cm to 9 cm. How long is a crayon in cm compared to a paper clip?',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'Paper clip length 6 - 2 = 4 cm; Crayon length 9 - 3 = 6 cm; Crayon length 6 - 4 = 2 cm!',
        { mode: 'word', trap: 'Subtract the two broken rulers separately and then compare' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(Discussion question) After folding a ribbon into two halves of equal length, measure the length with a ruler to get the length of the ribbon ' + half + ' Centimetres. How long is this ribbon originally when pulled open?',
        full + ' Centimetres', [half + ' Centimetres', (half + 2) + ' Centimetres', (half - 2) + ' Centimetres'],
        'Fold in half to the length of each piece ' + half + ' centimetres, stretch the original length = ' + half + ' + ' + half + ' = ' + full + ' Centimetres!',
        { mode: 'word', trap: 'Folded ribbons restore double the original length' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, 'How many "1 jiao" coins can one "1 dollar" coin be exchanged for?',
        '10', ['2', '5', '100'],
        '1 yuan = 10 jiao, so you can exchange for 10 0.1 jiao coins.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, 'How many \'1 yuan\' coins can be exchanged for exactly how many \'' + (is5 ? '5 jiao' : '2 jiao') + '" Coins?"',
        is5 ? '2' : '5', is5 ? ['5', '10', '1'] : ['2', '10', '4'],
        is5 ? '5 jiao + 5 jiao = 10 jiao = 1 yuan (2 units).' : '5 2 jiao = 10 jiao = 1 yuan.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, 'Among the coins circulating in Hong Kong, which denomination has a special "wavy edge" (twelve-sided wavy edge)?',
        '2 yuan', ['1 yuan', '5 yuan', '10 yuan'],
        'Hong Kong\'s 2-dollar coin (and 2-cent coin) feature wavy edges for easy identification!', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, 'Which type of Hong Kong coin is a "two-tone coin" with a silver outer ring and a gold inner ring, and has the highest face value?',
        '10 yuan', ['5 yuan', '2 yuan', '1 yuan'],
        'The 10-dollar coin is the largest gold and silver bicolor coin in Hong Kong.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, 'How many \'10 dollar\' coins can be exchanged for ' + (is5 ? '5 yuan' : '2 yuan') + '" Coins?"',
        is5 ? '2' : '5', is5 ? ['5', '10', '4'] : ['2', '10', '4'],
        is5 ? '5 + 5 = 10 yuan, exchange for 2.' : '5 2 yuan = 10 yuan, exchange for 5 units.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, 'Inside the money jar ' + n5 + ' Each for 5 NTD, ' + n2 + ' 2 yuan and sum ' + n1 + ' 1 dollar coin, how many dollars are there in total?',
        tot + ' Yuan', [(n5 + n2 + n1) + ' Yuan', (tot + 2) + ' Yuan', (tot - 1) + ' Yuan'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' Yuan.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'There are 1 5 jiao, 1 2 jiao, and 1 1 jiao coin on the table. How many jiao are there in total?',
        totC + ' Horn', ['3 jiao', '10 cents', '7 jiao'],
        '5 + 2 + 1 = 8 jiao.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, 'One piece of eraser is for sale ' + p + ' Yuan, Xiaoming pays one 10-dollar coin. How much should be recovered?',
        change + ' Yuan', [p + ' Yuan', (change + 1) + ' Yuan', (10 + p) + ' Yuan'],
        '10 − ' + p + ' = ' + change + ' Yuan.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'One bread for sale ' + p1 + ' Yuan, sold per carton of milk ' + p2 + ' How much do you need to pay in total?',
        tot + ' Yuan', [Math.abs(p1 - p2) + ' Yuan', (tot + 1) + ' Yuan', (tot - 1) + ' Yuan'],
        p1 + ' + ' + p2 + ' = ' + tot + ' Yuan.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, 'Which of the following coin denominations is the one that Hong Kong does not have?',
        '3 yuan', ['2 yuan', '5 jiao', '2 jiao'],
        'Hong Kong coins come in denominations of 1 jiao, 2 jiao, 5 jiao, 1 dollar, 2 dollars, 5 dollars, and 10 dollars; there is no 3 dollar coin.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '1 ' + d + ' Yuan coin and 1 piece ' + c + ' How much do dime coins add up?',
        d + ' Yuan ' + c + ' Horn', [(d + c) + ' Yuan', (d + c) + ' Horn', c + ' Yuan ' + d + ' Horn'],
        'Yuan and Jiao are read and written separately, totaling ' + d + ' Yuan ' + c + ' Corner (do not hold ' + d + ' + ' + c + ' Add them up directly! )。', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' How many "5 dollars" coins are worth in total?',
        (n * 5) + ' Yuan', [(n + 5) + ' Yuan', (n * 2) + ' Yuan', (n * 10) + ' Yuan'],
        n + ' Add the 5s = ' + (n * 5) + ' Yuan.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'Xiaoming has "5 1 jiao" coins, Xiao Qing has "1 1 yuan" coin. Whose money is more? How much more jiao?',
        'Xiao Qing is more common, with more 5 jiao', ['Xiao Ming has more because he has 5 coins', 'The two of them had equal amounts', 'Xiao Qing is more common, with an extra 1 jiao'],
        'Xiaoming has 5 cents, Xiaoqing has 1 dollar = 10 cents, and Xiaoqing has 10 - 5 = 5 cents more than Xiaoming (don\'t just count the number of coins!). )。',
        { mode: 'mc', trap: 'Misjudge the amount based on the number of coins' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, 'How many yuan and jiao do three "0.5 jiao" coins combine for?',
        '1 yuan 5 jiao', ['15 yuan', '3 yuan and 5 jiao', '8 jiao'],
        '5 jiao + 5 jiao + 5 jiao = 15 jiao = 1 yuan 5 jiao!',
        { mode: 'mc', trap: '15 jiao must be written as 1 yuan 5 jiao' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'One piece of candy for sale ' + c + ' Jiao, Jiaxin paid one "1 dollar" coin. How much jiao should she recover?',
        ch + ' Horn', [(c - 1) + ' Horn', '1 yuan ' + c + ' Horn', (10 + c) + ' Horn'],
        'Convert 1 yuan to 10 jiao: 10 jiao - ' + c + ' Angle = ' + ch + ' Horn!',
        { mode: 'fill', trap: 'The subtractive angle of the element must first be converted to 10 jiao' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'One workbook for sale ' + p + ' Zhihao paid [2 5-dollar] coins. How much should he recover?',
        ch + ' Yuan', [(p - 5) + ' Yuan', (ch + 5) + ' Yuan', p + ' Yuan'],
        '2 5 yuan = 10 yuan; Retrieve 10 - ' + p + ' = ' + ch + ' Yuan.',
        { mode: 'fill', trap: 'Multiple coins are combined to make the total payment' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, 'Using Hong Kong coins, you can barely scrape together "8 dollars." How many coins are needed at minimum?',
        '3 pieces (one each of 5 yen, 2 yen, and 1 yen)', ['4 pieces (4 pieces 2 NTD)', '8 pieces (8 pieces for 1 yuan)', '2 units (5 yuan and 3 yuan)'],
        'Hong Kong does not have 3-dollar coins, so at least 5 dollars + 2 dollars + 1 dollar = 3 coins!',
        { mode: 'mc', trap: 'Meet the minimum number of coins (no 3-dollar coins)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'Xiao Lang has 15 yuan and wants to buy one ' + p1 + ' Yuan\'s pen and a box ' + p2 + ' Yuan eraser. Is he bringing enough money? How much is still missing?',
        'Not enough, still lacking ' + need + ' Yuan', ['Enough, the rest ' + need + ' Yuan', 'Not enough, still 3 yuan short', 'Just right'],
        '9 + 8 = 17 yuan > 15 yuan, and the difference is 17 - 15 = ' + need + ' Yuan.',
        { mode: 'mc', trap: 'Comparing the two items together with the current model' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(Discussion question) There is 1 5-dollar coin, 3 2-dollar coins, and 4 1-dollar coins in the wallet. If you need to pay exactly 7 dollars without making any change, which of the following payment methods is [incorrect]?',
        '1 5 yuan + 2 2 yuan units',
        ['1 5 yuan + 1 2 yuan', '3 2-dollar + 1-dollar 1-dollar', '1 5-dollar + 2 1-dollar units'],
        'One 5-dollar + two 2-dollar = 9 dollars (not 7 dollars!) ), the other three types exactly equal 7 dollars!',
        { mode: 'mc', trap: 'Multiple coin combinations form a fixed amount' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(Application problem) Each fish ball is sold on a skewer of fish ' + p + ' Yuan, Xiaoqing bought 2 skewers and paid 1 10-dollar coin. How much should she get back?',
        change + ' Yuan', ['6 yuan', '8 yuan', '4 dollars'],
        '2 strands totaling 4 + 4 = 8 yuan; Retrieve 10 - 8 = ' + change + ' Yuan.',
        { mode: 'word', trap: 'Buy two identical items and retrieve them' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Looking at the attached clock face, what time is it now?',
        h + ' The time was right', [h + ' Half past the hour', '12:00', (h === 11 ? 10 : h + 1) + ' The time was right'],
        'The minute hand points to 12, and the hour hand points to 12 ' + h + ', yes ' + h + ' The time was right.',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Looking at the attached clock face, what time is it now?',
        h + ' Half past the hour', [h + ' The time was right', (h + 1) + ' Half past the hour', '6 o\'clock'],
        'The long hand points to 6, and the single hand is right there ' + h + ' And ' + (h + 1) + ' Right in the center, yes ' + h + ' Half past the hour!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'On traditional analog clocks, what are the "shorter" hands and the "longer" hands respectively?',
        'The short hand is the hour hand, the long hand is the minute hand', ['The short hand is the minute hand, the long is the hour hand', 'Both are called hour hands', 'The short hand is the second hand, the long is the hour hand'],
        'Remember the mnemonic: "Short and plump is the hour hand; long and thin is the minute hand."', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'Whenever the clock face displays "hour," which number does the minute hand always point to?',
        '12', ['6', '3', '9'],
        'At the hour, the minute hand always points directly upward to 12.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'Whenever the clock face displays "what time is thirty-three," which number does the minute hand always point to?',
        '6', ['12', '3', '9'],
        'At mid-hour, the minute hand has just completed half a full circle, pointing directly down to 6.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, 'Looking at the attached image, the hour and minute hands are completely overlapping and pointing to "12" together. What time is it now?',
        '12:00', ['12:30', '6 o\'clock', '1 o\'clock'],
        'The hour hand and minute hand both point to 12, which is exactly 12 o\'clock!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, 'Looking at the diagram, the minute hand is 12, the hour hand is 6, and the two hands form a vertical line. What time is it now?',
        '6 o\'clock', ['12:30', '6:30', '12:00'],
        'The minute hand points to 12 for the hour, and the hour hand points to 6, so 6 o\'clock is exactly the hour.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Now, yes ' + h + ' Exactly hour—what time is it one hour later?',
        (h + 1) + ' The time was right', [h + ' Half past the hour', (h + 2) + ' The time was right', (h - 1) + ' The time was right'],
        h + ' + 1 = ' + (h + 1) + ' The time was right.', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'The story time ' + h + ' It starts at half an hour and ends after 2 hours. When does it end?',
        (h + 2) + ' Half past the hour', [(h + 2) + ' The time was right', (h + 1) + ' Half past the hour', (h + 3) + ' Half past the hour'],
        'After 2 hours, the minute hand remains unchanged and the hour hand increases by 2: ' + (h + 2) + ' Half past the hour.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, 'The library is provided by ' + h1 + ' The season was just beginning to open ' + h2 + ' Shizheng, how many hours has it been open in total?',
        dur + ' Hours', [(dur + 1) + ' Hours', (dur - 1) + ' Hours', h2 + ' Hours'],
        h2 + ' − ' + h1 + ' = ' + dur + ' Hours.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Now, yes ' + h + ' Shi Zheng—what time will it be in another \'half hour\'?',
        h + ' Half past the hour', [(h + 1) + ' The time was right', (h + 1) + ' Half past the hour', (h - 1) + ' Half past the hour'],
        h + ' It was exactly half an hour later ' + h + ' Half past the hour.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, 'The attached image shows Xiaoming returning to school punctually for class in the morning. When is it?',
        '8 o\'clock', ['8:30', '12:00', '9 o\'clock sharp'],
        'The minute hand points to 12, the hour hand to 8, which is exactly 8 o\'clock.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, 'Looking at the attached image, the single hand stops at "' + h + '" and "' + (h + 1) + '" Right in the middle, the long hand points to 6. What time is it now? (Be careful not to pronounce it as such.) ' + (h + 1) + ' Half past the hour! )',
        h + ' Half past the hour', [(h + 1) + ' Half past the hour', h + ' The time was right', (h + 1) + ' The time was right'],
        'The clock hand had just passed ' + h + ' Not yet there ' + (h + 1) + ', so you must read the numbers you just walked— ' + h + ' Half past the hour!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Half a dot is misread as the larger number at the end' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, 'Looking at the attached image, the single hand is between \'12\' and \'1\', and the long hand points to 6. What time is it now? (Very high frequency trap!) )',
        '12:30', ['1:30', '6 o\'clock', '12:00'],
        'The hour hand has just passed 12 and has not yet reached 1, so it is \'12:30\' (do not see 1 as smaller as 1 and read 1:30!). )。',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: '12:30 was mistakenly read as 1:30' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'Now, yes ' + h + ' Half an hour—what time will it be in another \'half an hour\'?',
        (h + 1) + ' The time was right', [h + ' The time was right', (h + 1) + ' Half past the hour', (h + 2) + ' The time was right'],
        'Half hour + half hour = 1 hour, and the minute hand moves from 6 to 12 to the hour: ' + (h + 1) + ' The right time!',
        { mode: 'mc', trap: 'Half a point plus half an hour is rounded up to the next hour' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, 'Looking at the attached clock face, the long hand points to 6, the short hand points between 6 and 7. What time is it now?',
        '6:30', ['7:30', '6 o\'clock', '12:30'],
        'The hour hand just passed 6, and the minute hand pointed to 6, so it was 6:30.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: '6:30 and 6:00 are confused' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'It is currently "1 o\'clock sharp." May I ask what time [1 hour ago] was?',
        '12:00', ['0 o\'clock', '2 o\'clock', '11:00 o\'clock'],
        'The position before the 1 on the clock face is 12, so 1 hour ago is exactly 12 o\'clock!',
        { mode: 'mc', trap: '1 hour before 1 o\'clock spans 12 loops' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' And ' + p[1] + ' At exactly 2 o\'clock, we set off for the park, ' + p[0] + ' Arriving at 2:30 AM, ' + p[1] + ' Arrived at 3 o\'clock. Who walked faster?',
        p[0] + ' Faster', [p[1] + ' Faster', 'Both of them were equally fast', 'Cannot be compared to others'],
        p[0] + ' It took only half an hour to arrive, ' + p[1] + ' It took 1 hour; arriving early or taking less time means faster!',
        { mode: 'mc', trap: 'Earlier arrival means faster speed' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(Application question) The lunch party starts at 11:30 and lasts for 2 hours. When will the party end?',
        '1:30', ['13:00', '12:30', '2:30'],
        '11:30 → 12:30 (after 1 hour) → 1:30 (after 2 hours)!',
        { mode: 'mc', trap: 'Cycles across 12 clock faces' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(Discussion question) The clock shown in the diagram is [half an hour behind]. What is the correct time now?',
        (h + 1) + ' The time was right', [h + ' The time was right', (h + 1) + ' Half past the hour', (h - 1) + ' Half past the hour'],
        'The clock display is shown ' + h + ' At half an hour, since it was half an hour late, the correct time had to be moved up by half an hour → ' + (h + 1) + ' The right time!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'If the clock is slow, to get the correct time, you must set it faster' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P1 Topics 11–15（每課 20 種獨立參數化題型 ＝ 100 種題型）
   - 11: MATH-P1-11-CALENDAR  時間（二）：星期與月曆閱讀
   - 12: MATH-P1-12-SOLIDS    立體圖形（角柱、圓柱、角錐、圓錐、球體）
   - 13: MATH-P1-13-SHAPES2D  平面圖形（圓、三角、四邊、五邊、六邊形）
   - 14: MATH-P1-14-LINES     直線與曲線
   - 15: MATH-P1-15-POSITION  基本方向與相對位置（上、下、左、右、之間）
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['en'];
  B.P1 = B.P1 || {};

  var DOWS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function pickOtherDows(idx, count) {
    var pool = [];
    for (var i = 0; i < 7; i++) if (i !== idx) pool.push(DOWS[i]);
    for (var j = pool.length - 1; j > 0; j--) {
      var k = H.ri(0, j), tmp = pool[j]; pool[j] = pool[k]; pool[k] = tmp;
    }
    return pool.slice(0, count);
  }

  // =========================================================================
  // 11. MATH-P1-11-CALENDAR：時間（二）：星期與月曆閱讀（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-11-CALENDAR'] = [
    function () { // T01 一星期有多少天
      return H.mkQ(1, 'How many days are there in a week?',
        '7 days', ['5 days', '6 days', '10 days'],
        'The week runs from Sunday to Saturday, with a total of 7 days.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, 'How many months are there in a year?',
        '12 months', ['10 months', '7 months', '14 months'],
        'The year runs from January to December, totaling 12 months.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, 'Today it is ' + DOWS[d] + ' What day is tomorrow?',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' The next day is ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, 'Today it is ' + DOWS[d] + ' What day was it yesterday?',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' The day before ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, 'Yes ' + DOWS[before] + ' And ' + DOWS[after] + ' What day is it between them?',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        'The order is as follows ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' Monthly ' + (askNext ? 'The next month' : 'Last month') + ' What month is it?',
        ans + ' month', [w1 + ' month', w2 + ' month', m + ' month'],
        m + ' month ' + (askNext ? 'After that, ' : 'Previously, it was ') + ans + ' month.', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' The month is a large month. How many days does this month have?',
        '31 days', ['30 days', '28 days', '29 days'],
        'January, March, May, July, August, October, and December are all major months, with 31 days per month.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' The month is a small month. How many days does this month have?',
        '30 days', ['31 days', '28 days', '29 days'],
        'April, June, September, and November are all small months, with 30 days per month.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, 'Observe below ' + m + ' Monthly calendar, ' + m + ' What day of the week is the 1st of the month?',
        DOWS[sd], wr,
        'Find the column corresponding to the number "1" in the calendar, and that is the correct column ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' month', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, 'Observe below ' + m + ' Monthly calendar, ' + m + ' month ' + day + ' What day of the week is \'day\'?',
        DOWS[ansDow], wr,
        'Find out ' + day + ' The vertical column to which the day belongs, corresponding to the top column ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' month', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, 'Observe below ' + m + ' Monthly calendar, the first of this month ' + DOWS[targetDow] + ' How many days is it?',
        firstDay + ' Day', [(firstDay + 7) + ' Day', (firstDay + 1) + ' Day', (firstDay === 1 ? 2 : firstDay - 1) + ' Day'],
        'Look ' + DOWS[targetDow] + ' The date at the top of the column is yes ' + firstDay + ' Day.',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' month', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, 'The recess exhibition lasted more than a week ' + extra + ' How many days was it held in total?',
        tot + ' Heaven', [(extra + 5) + ' Heaven', (tot + 1) + ' Heaven', (tot - 1) + ' Heaven'],
        '1 week = 7 days, 7 + ' + extra + ' = ' + tot + ' Heaven.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, 'Observe the calendar below, ' + m + ' month ' + d1 + ' The day is right ' + DOWS[dow] + ', Next ' + DOWS[dow] + ' Yes ' + m + ' What day is it?',
        d2 + ' Day', [(d1 + 6) + ' Day', (d1 + 8) + ' Day', (d1 + 10) + ' Day'],
        'Add 7 days every week: ' + d1 + ' + 7 = ' + d2 + ' (Do not mistakenly add 6 or 10!) )。',
        { mode: 'fill', trap: 'Next week, I mistakenly added 6 or 10 days', svg: H.SVG1.miniCal(m + ' month', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '[Yesterday] Yes ' + DOWS[yest] + ' May I ask what day of the week is 【Tomorrow】?',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        'Yesterday it was ' + DOWS[yest] + ' → Today is ' + DOWS[today] + ' → Tomorrow is ' + DOWS[tom] + ' (Don\'t just add one day to answer today!) )。',
        { mode: 'mc', trap: 'Yesterday I asked about it, but today is missing tomorrow' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '[Tomorrow] Yes ' + DOWS[tom] + ' May I ask, what day of the week was [yesterday]?',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        'Tomorrow is ' + DOWS[tom] + ' → Today is ' + DOWS[today] + ' → Yesterday it was ' + DOWS[yest] + ' (Countdown is 2 days!) )。',
        { mode: 'mc', trap: 'Tomorrow I asked, and yesterday is only one day countdown' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'Leap year' : 'Ordinary years') + ' How many days are there in February?',
        (isLeap ? '29 days' : '28 days'), [(isLeap ? '28 days' : '29 days'), '30 days', '31 days'],
        'February is the shortest month, with 28 days in a common year and 29 days in a leap year (definitely not 30 days!). )。',
        { mode: 'mc', trap: 'Mistakenly thinking that February has 30 days or confusing it with a leap year' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' From ' + DOWS[sd] + ' Begin (including ' + DOWS[sd] + '), and went swimming continuously ' + dur + ' What day of the week is the last day?',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        'From ' + DOWS[sd] + ' When day 1 counts day by day ' + dur + ' The last day is ' + DOWS[endDow] + ' (Be careful not to add directly to the list.) ' + dur + '!)。',
        { mode: 'mc', trap: 'The consecutive days do not include the first day' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, 'Which month is the month after December?',
          'January', ['March', 'November', 'February'],
          'There are only 12 months in a year; after December comes the new year\'s January (no March!). )。',
          { mode: 'mc', trap: 'After Dec I misanswered 13' });
      }
      return H.mkQ(2, 'Which month is the month before January?',
        'December', ['Month 0', 'February', 'November'],
        'Before January, it was December of the previous year (no Month 0!). )。',
        { mode: 'mc', trap: 'Misanswered 0 months before January' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5' : '4';
      return H.mkQ(3, m + ' A month has 31 days, and 1 day is the same ' + DOWS[sd] + ' (See the image below). This whole thing ' + m + ' How many are there in a month? ' + DOWS[target] + '?',
        ans, [askFive ? '4' : '5', '3', '6'],
        'Starting from the 1st, calculate every 7 days: 1st, 8th, 15th, 22nd, and 29th ' + DOWS[sd] + ' (A total of 5), and ' + DOWS[(sd + 4) % 7] + ' Fell on the 5th, 12th, 19th, and 26th (4 in total).',
        { mode: 'mc', trap: 'Advanced calendar full-month estimate (5th extra on 29/30/31)', svg: H.SVG1.miniCal(m + ' month', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '[The day after tomorrow] Yes ' + DOWS[d] + ' 。 Starting today, we will revisit ' + k + ' What day of the week is it?',
        DOWS[ans], wr,
        'The day after tomorrow ' + DOWS[d] + ' → Let\'s rewind 2 days and get today ' + DOWS[today] + ', and more ' + k + ' Heaven is ' + DOWS[ans] + '!',
        { mode: 'mc', trap: 'Before calculating "today," we count directly from the day after tomorrow' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, 'What is the 3D figure below?',
        'Corner pillars', ['Cylinder', 'Pyramid', 'Sphere'],
        'The two bases above and below are the same size and shape, with flat quadrilateral sides—these are corner prisms.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, 'What is the 3D figure below?',
        'Cylinder', ['Corner pillars', 'Cone', 'Sphere'],
        'The two bases above and below are circles of equal size, with the center being curved, which is a cylinder.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, 'What is the 3D figure below?',
        'Pyramid', ['Corner pillars', 'Cone', 'Cylinder'],
        'There is a pointed top, all faces are flat (the sides are triangular), which is a cone.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, 'What is the 3D figure below?',
        'Cone', ['Pyramid', 'Cylinder', 'Sphere'],
        'It has a pointed top, a rounded base, and curved sides, which is a cone.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, 'What is the 3D figure below?',
        'Sphere', ['Cylinder', 'Cone', 'Corner pillars'],
        'The entire surface is a smooth curved surface, with no flat surfaces or sharp tops; this is a sphere.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['Basketball', 'Table tennis', 'Football', 'Glass marbles']);
      return H.mkQ(1, '"' + obj + ' Which three-dimensional figure is closest to the shape of ""?',
        'Sphere', ['Cylinder', 'Cone', 'Corner pillars'],
        obj + ' Round and plump, belonging to a sphere.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['Soda cans', 'Roll toilet paper', 'Cylindrical potato chip jar', 'Round batteries']);
      return H.mkQ(1, '"' + obj + ' Which three-dimensional figure is closest to the shape of ""?',
        'Cylinder', ['Corner pillars', 'Cone', 'Sphere'],
        obj + ' Both the top and bottom are circular planes, with curved surfaces in the middle, making it a cylinder.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['Box tissues', 'Shoebox', 'Rubik\'s Cube', 'Rectangular bricks']);
      return H.mkQ(1, '"' + obj + ' Which three-dimensional figure is closest to the shape of ""?',
        'Corner pillars', ['Cylinder', 'Pyramid', 'Cone'],
        obj + ' All are flat with identical bases and belong to the category of angular prisms.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['Ice cream cones', 'Birthday pointed hat', 'Traffic ice cream cones by the roadside', 'Christmas tree pointer hat']);
      return H.mkQ(1, '"' + obj + ' Which three-dimensional figure is closest to the shape of ""?',
        'Cone', ['Pyramid', 'Cylinder', 'Sphere'],
        obj + ' The base is round, with a pointed top, belonging to the conical type.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, 'When gently pushing on a flat table, which 3D shape is easiest to scroll in any direction?',
        'Sphere', ['Corner pillars', 'Pyramid', 'Cube'],
        'The entire sphere is curved, with no flat surfaces, making it most likely to roll in all directions.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? 'Corner pillars' : 'Pyramid';
      return H.mkQ(1, 'Which of the following solid figures is entirely flat and has no curved surfaces at all?',
        ans, ['Cylinder', 'Cone', 'Sphere'],
        ans + ' All faces are flat planes; Cylinders, cones, and spheres all have curved surfaces.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, 'How many planes does a cylinder have?',
        '2', ['1', '0', '3'],
        'The cylinder has only two circular planes at the top and bottom, with one curved surface in the middle.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, 'Regarding the "cylinder" in the image below, which of the following statements is [correct]?',
        'Placing the flat surface underneath allows it to stack steadily; placing the curved surface horizontally allows it to roll',
        ['You can\'t scroll at all, only stack', 'You can only roll, never stand firmly', 'It has a pointed top'],
        'The cylinder has 2 flat surfaces and 1 curved surface: it can be stacked upright and rolled horizontally!',
        { mode: 'mc', trap: 'Thinking cylinders can only roll or stack', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, 'Both cones and cones have a pointed tip, but which solid has no surface at all?',
        'Pyramid', ['Cone', 'Neither has a curved surface', 'Both have curved surfaces'],
        'The sides and base of a cone are all flat; The side of a cone is a curved surface!',
        { mode: 'mc', trap: 'Confuse whether a conical cone\'s surface is present with a cone', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['Cone', 'cone', 'Hold the cone (cone) upside down with the tip downward'],
        ['Cylinder', 'cylinder', 'Place the soda can (cylinder) horizontally on the table'],
        ['Corner pillars', 'prism', 'Place the boxed tissue (corner post) upright']
      ]);
      var others = ['Corner pillars', 'Cylinder', 'Cone', 'Sphere'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + ', which type of solid figure does it belong to now?',
        pair[0], others,
        'Changing the placement direction does not alter the shape of the three-dimensional body; it still exists ' + pair[0] + '!',
        { mode: 'mc', trap: 'The placement direction changed and mistakenly thought it was a 3D category', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, 'How many planes does a sphere have?',
        '0', ['1', '2', '4'],
        'The entire surface of the sphere is curved, with no flat surfaces, so the number of planes is zero!',
        { mode: 'mc', trap: 'Mistakenly treating one surface of a sphere as a plane' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, 'Children want to use blocks to stack a tower. Which of the following 3D objects is least suitable for placing them on the bottom layer to place other blocks on top?',
        'Sphere', ['Cube (prism)', 'Rectangular prism (prism)', 'Upright columns'],
        'The sphere has no flat surface; if placed at the bottom, it will roll away and cannot securely support the blocks above!',
        { mode: 'mc', trap: 'It is not considered that the support surface must be planar' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, 'What do "cylinders" and "cones" have in common?',
        'Both have a circular base and a curved surface',
        ['Both have pointed tops', 'Both have 2 planes', 'Both are made up of planes'],
        'Both cylinders and cones have curved surfaces and circular flat bases (cylinders have 2 bases without pointed tops, cones have 1 rounded base and 1 pointed tip).',
        { mode: 'mc', trap: 'Confuse the common features of cylinders and pyramids' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' Yes, I did ' + nPrism + ' The corner pillar, ' + nPyr + ' The pyramid, ' + nCyl + ' The cylinder, ' + nCone + ' The cone sums ' + nSph + ' Spheres to build castles. How many of these solid bodies have curved surfaces?',
        curved + ' One', [tot + ' One', (nCyl + nSph) + ' One', (nPrism + nPyr) + ' One'],
        'Surfaces include cylinders, cones, and spheres: ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' (All prisms and pyramids are flat planes, not counted!) )。',
        { mode: 'fill', trap: 'Advanced classification filtering: Missing cones or mistakenly adding columns and cones' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: 'It has one pointed top, a flat round base with curved sides', ans: 'Cone', wr: ['Pyramid', 'Cylinder', 'Sphere'] },
        { clue: 'It has no pointed top, only two equally sized circular planes that roll horizontally', ans: 'Cylinder', wr: ['Cone', 'Corner pillars', 'Sphere'] },
        { clue: 'It has one pointed top, feels completely flat to the touch, and has no curved surface at all', ans: 'Pyramid', wr: ['Cone', 'Corner pillars', 'Cylinder'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'Inside the mystery box was a three-dimensional object. Xiao Ming reached in and touched it, saying: ' + r.clue + ' 。" What is this solid?',
        r.ans, r.wr,
        'According to the clues, "' + r.clue + '", it can be inferred that this must be ' + r.ans + '!',
        { mode: 'mc', trap: 'Advanced Comprehensive Feature Reasoning' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, 'What kind of flat figure is the figure below?',
        'Triangle', ['Quadrilateral', 'Pentagon', 'Circular'],
        'The figure is formed by three straight lines with three angles, forming a triangle.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, 'What kind of flat figure is the figure below?',
        'Quadrilateral', ['Triangle', 'Pentagon', 'Hexagon'],
        'The shape is enclosed by four straight lines and is a quadrilateral.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'Count the number of straight sides. What kind of plane figure is the figure below?',
        'Pentagon', ['Quadrilateral', 'Hexagon', 'Triangle'],
        'Counting it shows there are 5 straight sides, so it is a pentagon.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'Count the number of straight sides. What kind of plane figure is the figure below?',
        'Hexagon', ['Pentagon', 'Quadrilateral', 'Triangle'],
        'Counting shows there are 6 straight sides, so it is a hexagon.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, 'What kind of flat figure is the figure below?',
        'Circular', ['Sphere', 'Triangle', 'Quadrilateral'],
        'This is a circle of a flat plane (note: a sphere is a solid; only a flat plane is called a circle).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['Triangle', 3], ['Quadrilateral', 4], ['Pentagon', 5], ['Hexagon', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' Strip'; });
      return H.mkQ(1, 'One ' + p[0] + ' How many straight sides are there?',
        p[1] + ' Strip', wr,
        p[0] + ' From ' + p[1] + ' The straight edge forms a fence.', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['Triangle', 3], ['Quadrilateral', 4], ['Pentagon', 5], ['Hexagon', 6]]);
      var wr = ['Triangle', 'Quadrilateral', 'Pentagon', 'Hexagon'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, 'A closed flat figure is just created by ' + p[1] + ' A straight line forms a circle. What kind of figure is it?',
        p[0], wr,
        'From ' + p[1] + ' The closed figure enclosed by a straight line is ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, 'How many straight sides does a circle have?',
        '0 bars', ['1 item', '2 items', '4 points'],
        'A circle is enclosed only by one closed curve and has no straight edge (zero).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['Octopus card surface', 'Quadrilateral', ['Triangle', 'Circular', 'Pentagon']],
        ['Front of the one-dollar coin', 'Circular', ['Quadrilateral', 'Triangle', 'Hexagon']],
        ['Stationery triangle ruler surface', 'Triangle', ['Quadrilateral', 'Circular', 'Pentagon']],
        ['Every small cell of the hive', 'Hexagon', ['Quadrilateral', 'Triangle', 'Circular']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + ' What is the shape of "?"',
        it[1], it[2],
        it[0] + ' The shape is ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: 'Triangle', 4: 'Quadrilateral', 5: 'Pentagon', 6: 'Hexagon' };
      var wr = ['Triangle', 'Quadrilateral', 'Pentagon', 'Hexagon'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, 'Use ' + n + ' A straight straw connects end to end forming a closed shape. What shape will it take?',
        map[n], wr,
        n + ' Straight straw is ready ' + n + ' The straight edge can be enclosed as a fence ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['Triangle', 3], ['Pentagon', 5], ['Hexagon', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' Only'; });
      return H.mkQ(1, 'Wrap one around the nail board with rubber bands ' + p[0] + ', how many horns does it have in total?',
        p[1] + ' Only', wr,
        p[0] + ' Yes ' + p[1] + ' The strips and the edges are balanced ' + p[1] + ' The horn.', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['Pentagon', 'Hexagon', 'Triangle', 'Circular']);
      return H.mkQ(1, 'Which of the following is a [flat figure] (not a solid)?',
        ans, ['Sphere', 'Cylinder', 'Pyramid'],
        ans + ' is a plane figure; a sphere, cylinder, and pyramid are all three-dimensional figures.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['Cylinder', 'cylinder', 'Circular', ['Triangle', 'Quadrilateral', 'Pentagon']],
        ['Cone', 'cone', 'Circular', ['Triangle', 'Quadrilateral', 'Hexagon']],
        ['Cuboid (Quadrilateral Prism)', 'prism', 'Quadrilateral', ['Circular', 'Triangle', 'Pentagon']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, 'Put a "' + c[0] + '" The flat base of the paper is dipped in ink paste and printed on white paper. What kind of flat pattern will be printed?',
        c[2], c[3],
        c[0] + ' The bottom of is ' + c[2] + ', so the printed graphic is ' + c[2] + '!',
        { mode: 'mc', trap: 'Confuse the name of the solid with the shape of the base plan', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, 'If you rotate a square diagonally (with the sharp corners facing up), is it still a quadrilateral?',
        'Yes, it is still a square (also a quadrilateral)',
        ['No, it turned into a triangle', 'No, it became a pentagon', 'No, it became circular'],
        'Rotating a shape does not change the number or shape of the edges; it remains a square/quadrilateral!',
        { mode: 'mc', trap: 'Mistakenly thinking that a square placed at an angle is not a square/quadrilateral' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'Xiaomin drew 4 straight lines, but two of them didn\'t connect (leaving a gap). Is this figure a quadrilateral?',
        'No, because it is not sealed',
        ['Yes, because there are four straight lines', 'Yes, because it has straight edges', 'Yes, it is a pentagon'],
        'A polygon must be enclosed by straight lines [end to end, completely closed]; if there is a gap, it is not a quadrilateral!',
        { mode: 'mc', trap: 'Ignore the condition that polygons must be closed' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'The shape of a slice of pizza is enclosed by "2 straight lines and 1 curve" (fan-shaped). Is it a triangle?',
        'No, because triangles must be entirely enclosed by straight lines',
        ['Yes, because there are exactly three edges', 'Yes, it is a quadrilateral', 'Yes, because it has sharp horns'],
        'All three sides of a triangle must be straight lines; as long as there are curves, it\'s not a triangle!',
        { mode: 'mc', trap: 'Ignore all edges of a polygon must be straight lines' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, 'If you fit two identical squares side by side, what shape will the outer border be?',
        'Rectangle (quadrilateral)', ['Octagon', 'Hexagon', 'Triangle'],
        'Two squares joined together, with only four straight edges on the outside, forming a rectangle (quadrilateral), definitely not an octagon!',
        { mode: 'mc', trap: 'Mistakenly adding the number of sides to answer an octagon' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, 'According to the classification of primary school mathematics in Hong Kong, which of the following statements is [correct]?',
        'Both squares and rectangles belong to quadrilaterals',
        ['Only rectangles are quadrilaterals; squares are not', 'Only squares are quadrilaterals; rectangles are not', 'Squares, rectangles, and circles all belong to quadrilaterals'],
        'Any closed plane shape formed by four straight lines is a quadrilateral, so both squares and rectangles are quadrilaterals!',
        { mode: 'mc', trap: 'Ignore that both squares and rectangles are quadrilaterals' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, 'A rectangular handmade sheet of paper originally has 4 corners. If you cut out one small corner along a straight line, what shape does the remaining large paper become?',
        'Pentagon', ['Triangle', 'Quadrilateral', 'Hexagon'],
        'Cutting off one small corner adds one new hypotenuse, changing from 4 to 5 sides, so it\'s pentagonal!',
        { mode: 'mc', trap: 'High-level spatial imagination: mistakenly thinking that cutting off 1 corner leaves 3 corners to form a triangle' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, 'Draw two identical small squares side by side closely together forming the character "日" (one square on each side). How many quadrilaterals can be counted in total?',
          '3', ['2', '4', '1'],
          '1 small square on the left + 1 small square on the right + 1 large rectangle combined = 3 quadrilaterals in total!',
          { mode: 'fill', trap: 'Advanced combinatorial graph: a large quadrilateral formed by the outer layers of the leaks' });
      }
      return H.mkQ(3, 'Draw a straight line from the vertex to the base of a large triangle, dividing it into two smaller triangles on the left and right. How many triangles can be counted in total in the figure?',
        '3', ['2', '4', '1'],
        '1 small triangle on the left + 1 small triangle on the right + 1 large triangle = 3 triangles in total!',
        { mode: 'fill', trap: 'Advanced combinatorial chart: large triangle on the outer edge of the leak' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, 'What line is drawn in the picture below?',
        'Straight line', ['Curves', 'Circular', 'Pyramid'],
        'This line is straight and unbent; it is a straight line.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, 'What line is drawn in the picture below?',
        'Curves', ['Straight line', 'Square', 'Triangle'],
        'This line is winding and winding—it\'s a curve.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, 'Observe the semicircular outer frame below—what lines are made of?',
        'There are both straight lines and curves', ['Only straight lines', 'Only curves', 'No wires'],
        'The bottom of the semicircle is a straight line, and the upper part arches out a curve, so there are both straight and curved lines.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'When drawing a straight line in your workbook, which of the following stationery items should you use?',
        'measuring a straight chi', ['Round coins', 'Eraser', 'Pencil sharpener'],
        'Using the straight edge of a ruler, you can draw straight lines.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['The straight edge of a book', 'The straight edge of the blackboard', 'Straightened shoelaces', 'The edge of the door frame']);
      return H.mkQ(1, 'Which of the following life examples most resembles a [straight line]?',
        straightObj, ['Rainbows in the sky', 'Round hula hoops', 'The curved banana outline'],
        straightObj + ' Straight without bending is an example of a straight line.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['Rainbows in the sky', 'Round hula hoops', 'Wavy ribbon', 'The edge of the banana']);
      return H.mkQ(1, 'Which of the following life examples most resembles a curve?',
        curveObj, ['The edge of the ruler', 'The edge of the math textbook', 'Tighten the elastic band'],
        curveObj + ' It is curved and belongs to the curve.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, 'What lines are made up of the outline of a "circle"?',
        'Only curves', ['Only straight lines', 'There are both straight lines and curves', 'There are only 4 straight lines'],
        'A circle is enclosed by a single smooth curve, with no straight lines.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['Triangle', 'Square', 'Rectangle', 'Pentagon']);
      return H.mkQ(1, '"' + shape + ' What lines are made up of the outer frame of ""?',
        'Only straight lines', ['Only curves', 'There are both straight lines and curves', 'There are no straight lines'],
        shape + ' All sides are straight lines.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, 'Standard printed uppercase English letters "' + ch + ' What kind of line is it made of?',
        'Only straight lines', ['Only curves', 'There are both straight lines and curves', 'Only the circle'],
        'Alphabet ' + ch + ' All strokes are straight lines.', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, 'Standard printed uppercase English letters "' + ch + ' What kind of line is it made of?',
        'Only curves', ['Only straight lines', 'There are both straight lines and curves', 'There are only 2 straight lines'],
        'Alphabet ' + ch + ' The entire character is curved, with only curves.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, 'Standard number "' + num + ' What kind of line is it made of?',
        isCur ? 'Only curves' : 'Only straight lines',
        [isCur ? 'Only straight lines' : 'Only curves', 'There are both straight lines and curves', 'There was no string at all'],
        'Numbers ' + num + (isCur ? ' All are curved lines.' : ' All straight lines.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' There are two roads from home to school: Route A is a straight line, and Route B is a winding curve. Which road is shorter?',
        'Route A (shorter straight line)', ['Route B (shorter curve)', 'Both roads are equally long', 'Cannot be compared to others'],
        'The straight-line distance between the two points is the shortest!', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, 'The line shown below is placed diagonally (neither horizontal nor vertical). What type of line does it belong to?',
        'Straight line', ['Curves', 'Half straight, half curved', 'Arc'],
        'As long as the lines themselves are straight and uncurved, whether horizontal, vertical, or diagonal, they are all \'straight lines\'!',
        { mode: 'mc', trap: 'Mistakenly thinking that a diagonal line is not a straight line', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, 'Standard printed uppercase English letters "' + ch + ' What kind of line is it made of?',
        'There are both straight lines and curves', ['Only curves', 'Only straight lines', 'There is only one straight line'],
        'Alphabet ' + ch + ' There are straight lines on the left and curved curves on the right—both!',
        { mode: 'mc', trap: 'I missed the straight line part and mistakenly answered only the curve' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'Xiaoqing used a ruler to draw a "Z"-shaped fold line like lightning. Does this figure contain curves?',
        'Not included, all straight lines', ['Included because it has a turning point', 'All are curves', 'There are 2 curves and 1 straight line'],
        'The crease with sharp corners is made up of several straight lines connected together—there are absolutely no curves!',
        { mode: 'mc', trap: 'Mistakenly think a polyline with corners is a curve' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, 'A piece of yarn originally bent into a wavy shape is placed on the table (curve). After tightly pulling both ends of the yarn, what kind of yarn does it become now?',
        'Straight line', ['Still a curve', 'Circular', 'There are both straight lines and curves'],
        'Stretch the flexible line tightly until straight, and it turns from a curve into a straight line!',
        { mode: 'mc', trap: 'Didn\'t notice the change in line properties after the object was straightened' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, 'Looking at the semicircle below, how many straight lines and how many curves are there in its outer frame?',
        'One straight line and one curve', ['0 straight lines and 1 curve', '2 straight lines and 1 curve', '1 straight line and 2 curves'],
        'The bottom of the semicircle is one straight line, and the top arch is one curve!',
        { mode: 'mc', trap: 'Leak counts the 1 straight line at the bottom of the semicircle', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, 'The school sports field track has two long straight lanes and curves at both ends. What lines make up the outer frame of the track?',
        '2 straight lines and 2 curves', ['There is only one curve', '4 straight lines', 'One straight line and one curve'],
        'There are two straight lines on both sides of the track, and two curves at the front and back ends—combining them to form both straight and curved lines!',
        { mode: 'mc', trap: 'Mistakenly treating the entire runway as a circle with only curves' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['Ten', 'Work', 'King', 'Earth']);
      return H.mkQ(3, 'Which of the following Chinese characters is printed with only straight lines, and has no curved strokes at all?',
        '"' + straightChar + '"', ['"Nine"', '"Heart"', '"Yi"'],
        '"' + straightChar + ' It consists only of straight horizontal and vertical strokes; while the characters \'Nine, Heart, and B\' all feature curved strokes!',
        { mode: 'mc', trap: 'Advanced literal geometric observation' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, 'The [frame] of a window is seamlessly formed into an arch shape by "one rectangle at the bottom" and "one semicircle at the top" (no lines are drawn at the middle connection). How many straight lines and how many curves does this arch [frame] have?',
        '3 straight lines and 1 curve', ['4 straight lines and 1 curve', '2 straight lines and 2 curves', '3 straight lines and 2 curves'],
        'The arch\'s outer frame only has three straight lines on the left, right, and bottom (the rectangular top edge is not part of the outer frame inside), plus one semicircular curve at the top!',
        { mode: 'mc', trap: 'Advanced composite border: Mistakenly counts hidden inner edges as 4 straight lines' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['Apple', 'Bananas', 'Orange', 'Sydney', 'Grapes'],
    ['Kittens', 'Puppy', 'Little Rabbit', 'Little Bear', 'Little duck'],
    ['Pencil', 'Eraser', 'measuring a straight chi', 'Scissors', 'Backpack'],
    ['Bus', 'Taxi', 'Train', 'Minibus', 'Bike']
  ];
  function pickRow() {
    var base = H.pick(ROW_SETS).slice();
    for (var i = base.length - 1; i > 0; i--) {
      var j = H.ri(0, i), t = base[i]; base[i] = base[j]; base[j] = t;
    }
    return base;
  }
  function otherItems(arr, ansIdx) {
    var out = [];
    for (var i = 0; i < arr.length; i++) if (i !== ansIdx) out.push(arr[i]);
    return out.slice(0, 3);
  }

  B.P1['MATH-P1-15-POSITION'] = [
    function () { // T01 [SVG] 最左邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Look at the image below—which one is on the far left?',
        items[0], [items[4], items[1], items[2]],
        'The cell closest to the "← Left" arrow is "' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Look at the image below—which one is on the far right?',
        items[4], [items[0], items[3], items[2]],
        'The slot closest to the \'Right →\' arrow is "' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, 'Observe the image below, closely following the "' + items[k] + '" Which one is on the left?"',
        items[k - 1], wr,
        'In "' + items[k] + ' Move it one notch to the left as "' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, 'Observe the image below, closely following the "' + items[k] + '" Which one is on the right?"',
        items[k + 1], wr,
        'In "' + items[k] + ' Move it one square to the right as "' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, 'Look at the image below, ranked in "' + items[k - 1] + '" and "' + items[k + 1] + ' Which one is the one in between?',
        items[k], wr,
        'Clipped to the ' + items[k - 1] + '" and "' + items[k + 1] + ' In the middle is "' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Look at the image below—which one is in the middle of the five items?',
        items[2], [items[1], items[3], items[0]],
        'The center of the 5 items is the 3rd, which is "' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, 'Observe the diagram below, starting from [left], number ' + n + ' Which one is that?',
        items[n - 1], wr,
        'From left to right, the order is up to the nth ' + n + ' Pattern, is "' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, 'Observe the diagram below, starting from [right], number ' + n + ' Which one is that?',
        items[idx], wr,
        'Count from the right and then to the left ' + n + ' Pattern, is "' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['Storybook', 'Math books', 'Picture books'], ['Dolls', 'Building blocks', 'Football']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'The toy rack has three layers: "' + books[0] + '" placed in "' + books[1] + '", "' + books[2] + '" placed in "' + books[1] + '". placed under 【 ' + (askTop ? 'At the top' : 'At the bottom') + ' 】What is it?',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], 'Same height'],
        'From top to bottom: ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'While queuing to buy tickets, ' + ps[0] + ' Ranked in ' + ps[1] + ' In front of it, ' + ps[2] + ' Ranked in ' + ps[1] + ' behind. Who is lining up at 【 ' + (askFront ? 'At the front' : 'At the back') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], 'Cannot be sure'],
        'From first to last, the order is: ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' One'; });
      return H.mkQ(1, 'Looking at the image below, "' + items[k] + ' How many items are there on the left side of ""?',
        k + ' One', wr,
        'Several "' + items[k] + ' All the squares on the left (excluding yourself) are in total ' + k + ' One.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' One'; });
      return H.mkQ(1, 'Looking at the image below, "' + items[k] + ' How many items are there on the right side of "" in total?',
        ans + ' One', wr,
        'Several "' + items[k] + ' All the squares on the right (excluding yourself) are in total ' + ans + ' One.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, 'Carefully check the direction: observe the diagram below and count from the [right] side ' + n + ' Which one is that?',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        'must be accessed from the right end "' + items[4] + '" When the 1st counts to the left, the 1th ' + n + ' The one is "' + items[rightIdx] + ' (Do not mistakenly count from the left as "' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: 'Overlooking \'counting from the right\' and habitually counting from the left', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Carefully analyze the topic! Observe the chart below, "' + items[k] + '" On the left side of which item?"',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '" In "' + items[ansIdx] + ' (careful, not asking "' + items[k] + ' Who is to the left of "!" )。',
        { mode: 'mc', trap: 'The reverse sentence "A is on whose left side" is mistaken for "Who is to the left of A?"', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Carefully analyze the topic! Observe the chart below, "' + items[k] + '" Right side" of which item is it placed right next to?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '" In "' + items[ansIdx] + ' (be careful, not asking "' + items[k] + ' Who is to the right of that! )。',
        { mode: 'mc', trap: 'The reverse sentence "Whose right side is A" mistakenly read as "Who is to the right of A?"', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'Students lined up to board the school bus, ' + name + ' Up front ' + a + ' People, behind them ' + b + ' People. How many people does this team have in total?',
        tot + ' People', [(a + b) + ' People', (tot + 1) + ' People', (a + b - 1) + ' People'],
        'Front ' + a + ' People + ' + name + ' Yourself 1 person + behind ' + b + ' People = ' + tot + ' People (Don\'t overlook yourself!) )。',
        { mode: 'fill', trap: 'The queue count overlooks the protagonist himself' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'Students lined up to receive their awards, starting from the front, ' + name + ' Ranked first ' + n + ' One. ' + name + ' How many students are in front of it?',
        ans + ' Position', [n + ' Position', (n + 1) + ' Position', (ans - 1) + ' Position'],
        'Ranked first ' + n + ' It means even oneself is included ' + n + ' people, so there was one ahead ' + n + ' − 1 = ' + ans + ' Classmates!',
        { mode: 'fill', trap: 'Confusing \'number one\' with \'how many people are in front\'' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Originally, it was ' + startF + ' Took the elevator upstairs ' + up + ' Floor, which floor are we on now?',
        endF + ' Floor', [(endF - 1) + ' Floor', (endF + 1) + ' Floor', Math.abs(startF - up) + ' Floor'],
        'From ' + startF + ' Ascend upstairs ' + up + ' Layer: ' + startF + ' + ' + up + ' = ' + endF + ' Floor.',
        { mode: 'fill', trap: 'Confusion or omission of floor counts in addition or subtraction' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, 'A row of children took a group photo, starting from the left ' + name + ' Ranked first ' + a + ' Count from the right ' + name + ' Ranked first ' + b + ' Number. How many children are there in this row in total?',
        tot + ' Position', [(a + b) + ' Position', (a + b + 1) + ' Position', (tot - 1) + ' Position'],
        name + ' Count both times left and right, subtract the 1 repeat: ' + a + ' + ' + b + ' − 1 = ' + tot + ' Position!',
        { mode: 'fill', trap: 'Advanced queue problem: Double counting of the main character twice without subtracting 1' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? 'Right hand' : 'Left hand';
      var opp = hand === 'Right hand' ? 'Left' : 'Right';
      var same = hand === 'Right hand' ? 'Right' : 'Left';
      return H.mkQ(3, 'Teacher Chen [Faces] The whole class stands and does morning exercises. The teacher raises her own [' + hand + ' Looking from the seated classmate, on which side is the teacher\'s raised hand on the student?',
        opp, [same, 'Front', 'Back'],
        'When two people face each other, the left and right directions are completely opposite: the teacher\'s ' + hand + ' It will be with classmates ' + opp + '!',
        { mode: 'mc', trap: 'High-level spatial relativity: forgetting that left and right are opposite when facing each other' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
