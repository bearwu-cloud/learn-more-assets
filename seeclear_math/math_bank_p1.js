/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['小明', '小晴', '志豪', '嘉欣', '家朗', '子晴', '樂軒', '凱晴', '俊傑', '思穎', '柏翹', '穎彤', '宇軒', '芷晴', '浩然', '心悠'];
  var ADULTS = ['陳老師', '張老師', '李主任', '媽媽', '爸爸', '張太太', '黃阿姨', '陳伯伯', '林叔叔', '王先生'];
  var SHOPS = ['文具店', '超級市場', '運動用品店', '書店', '玩具店', '百貨公司', '電子產品店', '麵包店', '生果店', '服裝店'];
  var PLACES = ['學校', '圖書館', '體育館', '公園', '港鐵站', '社區中心', '泳池', '商場', '單車公園', '碼頭'];
  var ITEMS_STATIONERY = ['原子筆', '練習簿', '螢光筆', '間尺', '鉛筆盒', '水彩筆', '文件夾', '擦膠'];
  var ITEMS_SNACK = ['餅乾', '朱古力', '果汁', '牛奶', '蛋撻', '麵包', '蘋果', '橙', '雪條', '三文治'];
  var ITEMS_SPORT = ['波鞋', '書包', '足球', '羽毛球拍', '運動衫', '水壺', '單車頭盔', '泳鏡'];
  var CLUBS = ['合唱團', '籃球隊', '編程班', '奧數隊', '繪畫班', '田徑隊', '游泳隊', '棋藝學會'];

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
      return r ? (w + ' 又 ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' 元') : (v.toFixed(1).replace(/\.0$/, '') + ' 元');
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
    var DIRS8 = ['北方', '東北方', '東方', '東南方', '南方', '西南方', '西方', '西北方'];
    var SOLIDS8 = ['三角錐', '四角錐', '五角錐', '六角錐', '三角柱', '四角柱', '五角柱', '六角柱'];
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
          cand = '先向' + DIRS8[(i1 + guard) % 8] + '，再向' + DIRS8[(i2 + guard + 1) % 8];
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
        cand = ansStr + '（' + guard + '）';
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">放入前</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">長 ' + L + ' cm × 闊 ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || '物體') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">放入後（完全浸沒）</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">直徑 ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('直徑 ' + rOrD + ' ' + u) : ('半徑 ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">直道 ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">闊(直徑) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">大圓半徑 ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">正方形邊長 ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">距離(' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">時間(' + (tUnit || '小時') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">反角 a</text>' +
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
          '<text x="168" y="' + (30 + i * 22) + '" font-size="11" font-weight="700" fill="#1E293B">' + sl.name + '（' + sl.txt + '）</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '銷量') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">直徑 ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">高 ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">側面（長方形）</text>' +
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
  root.LM_MATH_BANKS = root.LM_MATH_BANKS || {};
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
      var vals = [tens, ones], lbls = ['十', '個'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || '蠟筆') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← 左</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">右 →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['日', '一', '二', '三', '四', '五', '六'];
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
  var B = root.LM_MATH_BANKS;
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, '看附圖十格盒，一共有多少粒圓點？',
        n + ' 粒', [(n + 1) + ' 粒', (n - 1) + ' 粒', (n - 10) + ' 粒'],
        '左盒滿 10 粒，右盒有 ' + (n - 10) + ' 粒，合共 ' + n + ' 粒。',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, '按順數規律填空：' + start + '、' + (start + 1) + '、□、' + (start + 3) + '，□ 應填多少？',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        '每次加 1 順數：' + (start + 1) + ' 後面是 ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, '按倒數規律填空：' + start + '、' + (start - 1) + '、' + (start - 2) + '、□，□ 應填多少？',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        '每次減 1 倒數，得 ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, '下列哪一個數是「單數」？',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        '兩個兩個配對後會落單多出 1 個的是單數（個位是 1、3、5、7、9），故 ' + odd + ' 是單數。', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, '下列哪一個數是「雙數」？',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        '兩個兩個配對剛好沒有剩下的是雙數（個位是 0、2、4、6、8），故 ' + even + ' 是雙數。', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, '兩個兩個地順數：' + start + '、' + (start + 2) + '、' + (start + 4) + '、□，□ 應填多少？',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        '每次加 2：' + (start + 4) + ' ＋ 2 ＝ ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, '按單數規律填空：' + start + '、' + (start + 2) + '、' + (start + 4) + '、□，□ 應填多少？',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        '相鄰單數每次加 2：' + (start + 4) + ' ＋ 2 ＝ ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, '在「' + a + '、' + b + '、9、' + (a - 2) + '」四個數中，哪一個數【最大】？',
        String(b), [String(a), '9', String(a - 2)],
        '順數越排在後面的數越大，' + b + ' 最大。', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, '緊排在「' + n + '」前面和後面的兩個相鄰數分別是多少？',
        (n - 1) + ' 和 ' + (n + 1), [(n - 2) + ' 和 ' + (n + 2), n + ' 和 ' + (n + 1), (n - 1) + ' 和 ' + (n + 2)],
        '前面一個數是 ' + n + ' － 1 ＝ ' + (n - 1) + '，後面一個數是 ' + n + ' ＋ 1 ＝ ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, '1 個十和 ' + u + ' 個一合起來是多少？',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 ＋ ' + u + ' ＝ ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, '數「20」是由多少個「十」組成的？',
        '2 個十', ['20 個十', '1 個十', '10 個十'],
        '10 ＋ 10 ＝ 20，故 20 由 2 個十組成。', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', '十四', '四十', '一十四', '十一'], ['17', '十七', '七十', '一七', '十一'], ['19', '十九', '九十', '一九', '十二']]);
      return H.mkQ(1, '把「' + pack[0] + '」寫作中國數字（中文讀法）：',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' 讀作「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, '在 1 至 10 之間（包括 1 和 10），共有多少個「雙數」？',
        '5 個', ['4 個', '6 個', '10 個'],
        '雙數有 2、4、6、8、10，剛好 5 個！',
        { mode: 'fill', trap: '區間內雙數漏數尾數 10' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, '有一個數比 15 大，但比 19 小，而且它是一個「單數」。這個數是多少？',
        '17', ['16', '18', '15'],
        '介乎 15 和 19 之間有 16、17、18，其中只有 17 是單數！',
        { mode: 'fill', trap: '多條件篩選單雙數與區間' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 個小朋友排成一隊買雪糕，小明排在「第 5 個」。小明【前面】有多少位小朋友？',
        '4 位', ['5 位', '3 位', '8 位'],
        '排第 5 個代表前面有 5 － 1 ＝ 4 位小朋友（第 1、2、3、4 個）！',
        { mode: 'fill', trap: '排第 N 個前面有 N－1 人' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' 個小朋友排成一隊，小晴由前面數起排第 ' + pos + ' 個。小晴【後面】有多少位小朋友？',
        behind + ' 位', [(behind + 1) + ' 位', (pos - 1) + ' 位', pos + ' 位'],
        '把小晴和她前面的 ' + pos + ' 人減去：' + tot + ' － ' + pos + ' ＝ ' + behind + ' 位！',
        { mode: 'fill', trap: '排隊後面人數＝總數減名次' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, '兩個兩個地【倒數】：' + start + '、' + (start - 2) + '、' + (start - 4) + '、□，□ 應填多少？',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        '倒數每次減 2：' + (start - 4) + ' － 2 ＝ ' + (start - 6) + '（小心勿當順數加 2！）。',
        { mode: 'fill', trap: '跳數倒數誤當順數' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, '把「13、9、20、16」由【大至小】排列（全對才給分）：',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        '由大至小排：20 ＞ 16 ＞ 13 ＞ 9（小心題目要求大至小！）。',
        { mode: 'mc', trap: '未看清由大至小方向' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '（思考題）小朋友排隊領獎，小朗的前面有 ' + front + ' 位同學，後面有 ' + back + ' 位同學。這條隊伍【一共有】多少位同學？（別忘了算小朗自己！）',
        tot + ' 位', [(front + back) + ' 位', (front + back - 1) + ' 位', (tot + 1) + ' 位'],
        front + ' ＋ ' + back + ' ＋ 1（小朗自己）＝ ' + tot + ' 位！',
        { mode: 'word', trap: '排隊總人數忘記加上主角自己' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '（思考題）同學們排成一橫排拍照，從左邊數起嘉欣排第 ' + L + ' 個，從右邊數起嘉欣排第 ' + R + ' 個。這排一共有多少位同學？（小心嘉欣被數了兩次！）',
        tot + ' 位', [(L + R) + ' 位', (L + R + 1) + ' 位', (tot - 1) + ' 位'],
        L + ' ＋ ' + R + ' － 1 ＝ ' + tot + ' 位（嘉欣數重了一次須減 1！）。',
        { mode: 'word', trap: '左右序數相加須減去重複的主角' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, '把 10 分成兩份：10 可以分成 ' + a + ' 和 □，□ 是多少？',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' 和 ' + b + ' 合成 10。', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' 和 ' + b + ' 合成多少？',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' ＋ ' + b + ' ＝ ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' 可以分成 ' + a + ' 和多少？',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' － ' + a + ' ＝ ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' 可以分成 ' + a + ' 和多少？',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' ＋ ' + b + ' ＝ ' + tot + '，故分成 ' + a + ' 和 ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' 可以平均分成兩個相同的數：' + tot + ' ＝ □ ＋ □，□ 是多少？',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' ＋ ' + half + ' ＝ ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 和 ' + u + ' 合成多少？',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 ＋ ' + u + ' ＝ ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, '有 ' + tot + ' 個蘋果分放在紅、黃兩個籃子裏，紅籃放了 ' + a + ' 個，黃籃放了多少個？',
        b + ' 個', [(b + 1) + ' 個', (b - 1) + ' 個', (tot + a) + ' 個'],
        tot + ' 分成 ' + a + ' 和 ' + b + '，黃籃有 ' + b + ' 個。', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, '下列哪一組數合起來剛好等於「' + tot + '」？',
        a + ' 和 ' + b, [a + ' 和 ' + (b + 1), (a - 1) + ' 和 ' + b, (a + 1) + ' 和 ' + (b + 1)],
        a + ' ＋ ' + b + ' ＝ ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, '看附圖十格盒，已有 ' + n + ' 粒圓點，還要再加多少粒才剛好放滿 10 粒？',
        need + ' 粒', [n + ' 粒', (need + 1) + ' 粒', (need - 1) + ' 粒'],
        '數空白格（或算 10 － ' + n + '）＝ ' + need + ' 粒。',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' 和 ' + b + ' 合起來是多少？',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' ＋ ' + b + ' ＝ ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, '把 15 粒糖分給兩兄妹，哥哥得 ' + a + ' 粒，妹妹得多少粒？',
        b + ' 粒', [(b + 1) + ' 粒', (b - 1) + ' 粒', (tot + a) + ' 粒'],
        '15 分成 ' + a + ' 和 ' + b + '，妹妹得 ' + b + ' 粒。', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, '下列哪一組數【不能】合成 10？',
        '4 和 7', ['3 和 7', '2 和 8', '4 和 6'],
        '4 ＋ 7 ＝ 11 ≠ 10，其餘三組都合成 10。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, '把 ' + tot + ' 分成三份：' + a + '、' + b + ' 和 □，方格 □ 應填多少？',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        '先加已知兩份：' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '；第三份 ＝ ' + tot + ' － ' + (a + b) + ' ＝ ' + c + '。',
        { mode: 'fill', trap: '三數分解忘減第二份' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, '把 6 粒糖分給哥哥和弟弟兩個人（每人最少分到 1 粒），一共有多少種不同的分法？',
        '5 種（1和5、2和4、3和3、4和2、5和1）', ['3 種', '6 種', '4 種'],
        '哥哥可拿 1、2、3、4 或 5 粒，共 5 種分法！',
        { mode: 'mc', trap: '區分給兩人（有序）的所有組合' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, '可以把 ' + odd + ' 粒波子平均分給兩個人（不切開波子），令兩人粒數完全相同嗎？',
        '不可以，因為 ' + odd + ' 是單數，平分後一定會多出 1 粒',
        ['可以，每人分得 ' + Math.floor(odd / 2) + ' 粒沒有餘下', '可以，因為大於 10 都可以平分', '可以，每人分得 5 粒'],
        '只有雙數才能平分成兩個相同的整數；單數必定餘 1 粒！',
        { mode: 'mc', trap: '單數不可整數平分成兩等份' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, '一個數可以分成 ' + a + ' 和 ' + b + '，如果把它改分成 10 和 □，方格 □ 是多少？',
        String(tot - 10), [String(tot), String(a), String(b)],
        '這個數原本是 ' + a + ' ＋ ' + b + ' ＝ ' + tot + '，改分成 10 和 ' + (tot - 10) + '！',
        { mode: 'fill', trap: '先合成原數再重新分解' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, '盒內有 ' + n + ' 枝筆，全部放在紅袋和藍袋內。如果紅袋放了 ' + n + ' 枝，那麼藍袋有多少枝？',
        '0 枝', ['1 枝', n + ' 枝', (n - 1) + ' 枝'],
        n + ' 可以分成 ' + n + ' 和 0，藍袋是空的（0 枝）。',
        { mode: 'fill', trap: '含 0 的分解組合' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, '把 10 粒糖分給小明和小晴，要求小明比小晴「多 2 粒」。他們兩人各分得多少粒？',
        '小明 6 粒，小晴 4 粒', ['小明 7 粒，小晴 3 粒', '小明 5 粒，小晴 5 粒', '小明 8 粒，小晴 2 粒'],
        '6 ＋ 4 ＝ 10，且 6 － 4 ＝ 2，完全符合條件！',
        { mode: 'mc', trap: '條件分解（兩數和 10 且差 2）' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2、3、4', '1、3、5', '2、2、5', '3、3、3'], [12, '3、4、5', '2、4、6', '4、4、4', '2、5、5'], [15, '4、5、6', '3、5、7', '5、5、5', '3、4、8']]);
      return H.mkQ(3, '（思考題）把「' + pack[0] + '」分成三個「連續整數」（一個接一個相差 1）相加，這三個數是哪三個？',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' 連續相差 1，而且加起來剛好等於 ' + pack[0] + '！',
        { mode: 'mc', trap: '分解為三個連續整數' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '（思考題）已知 ☆ ＋ ● ＝ ' + (a + b) + '，● ＋ ▲ ＝ ' + (b + c) + '，而且 ● ＝ ' + b + '。請問 ☆ ＋ ▲ 等於多少？',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ ＝ ' + (a + b) + ' － ' + b + ' ＝ ' + a + '；▲ ＝ ' + (b + c) + ' － ' + b + ' ＝ ' + c + '；☆ ＋ ▲ ＝ ' + a + ' ＋ ' + c + ' ＝ ' + (a + c) + '！',
        { mode: 'word', trap: '雙步符號分解代入' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, '計算：9 ＋ ' + b + ' ＝',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        '湊十法：把 ' + b + ' 分成 1 和 ' + (b - 1) + '，9 ＋ 1 ＝ 10，10 ＋ ' + (b - 1) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        '湊十法：' + a + ' ＋ ' + (10 - a) + ' ＝ 10，再加 ' + (b - (10 - a)) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, '計算：' + a + ' － 9 ＝',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        '破十法：把 ' + a + ' 分成 10 和 ' + (a - 10) + '，10 － 9 ＝ 1，1 ＋ ' + (a - 10) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        '破十法：10 － ' + b + ' ＝ ' + (10 - b) + '，再加個位 ' + (a - 10) + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        '個位相加：' + (a - 10) + ' ＋ ' + b + ' ＝ ' + (ans - 10) + '，加 10 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        '個位相減，十位 1 保留：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        '先算 ' + a + ' ＋ ' + c + ' ＝ 10，再加 ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        '先算 ' + a + ' － ' + b + ' ＝ 10，再算 10 － ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, '用「湊十法」計算 8 ＋ ' + b + ' 時，應先把 ' + b + ' 分成哪兩個數，好讓 8 湊成 10？',
        '2 和 ' + (b - 2), ['1 和 ' + (b - 1), '3 和 ' + (b - 3), '8 和 ' + b],
        '8 要加 2 才湊成 10，故把 ' + b + ' 拆成 2 和 ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + '原有 ' + a + ' 粒糖，媽媽再給她 ' + b + ' 粒，她現在共有多少粒糖？',
        tot + ' 粒', [(tot - 1) + ' 粒', (tot + 1) + ' 粒', Math.abs(a - b) + ' 粒'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' 粒。', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, '碟上有 ' + a + ' 塊餅乾，小狗偷吃了 ' + b + ' 塊，碟上還餘多少塊？',
        rem + ' 塊', [(rem + 1) + ' 塊', (rem - 1) + ' 塊', (a + b) + ' 塊'],
        a + ' － ' + b + ' ＝ ' + rem + ' 塊。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, '填空：' + a + ' ＋ □ ＝ ' + tot + '，方格 □ 應填多少？',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ ＝ ' + tot + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill', trap: '求未知加數用減法' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, '填空：' + a + ' － □ ＝ ' + b + '，方格 □ 應填多少？（小心不要誤用加法！）',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        '減數 ＝ ' + a + ' － ' + b + ' ＝ ' + x + '。', { mode: 'fill', trap: '求未知減數誤用加法' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + '有 ' + a + ' 張貼紙，比' + p[1] + '「多」' + diff + ' 張。' + p[1] + '有多少張貼紙？',
        b + ' 張', [(a + diff) + ' 張', (b + 1) + ' 張', (b - 1) + ' 張'],
        p[0] + '較多即' + p[1] + '較少：' + a + ' － ' + diff + ' ＝ ' + b + ' 張（見「多」切勿相加！）。',
        { mode: 'fill', trap: '逆向比較見多反減' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + '有 ' + a + ' 枝顏色筆，比' + p[1] + '「少」' + diff + ' 枝。' + p[1] + '有多少枝顏色筆？',
        b + ' 枝', [Math.abs(a - diff) + ' 枝', (b - 1) + ' 枝', (b + 1) + ' 枝'],
        p[0] + '較少即' + p[1] + '較多：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' 枝（見「少」切勿相減！）。',
        { mode: 'fill', trap: '逆向比較見少反加' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, '桌上有 ' + a + ' 個蘋果、' + b + ' 個橙和 ' + c + ' 架玩具車。桌上共有【水果】多少個？',
        tot + ' 個', [(tot + c) + ' 個', (a + c) + ' 個', (b + c) + ' 個'],
        '玩具車不是水果！水果共有 ' + a + ' ＋ ' + b + ' ＝ ' + tot + ' 個。',
        { mode: 'fill', trap: '多餘資訊干擾' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, '使左右兩邊相等：' + a + ' ＋ ' + b + ' ＝ ' + c + ' ＋ □，方格 □ 應填多少？',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        '左邊 ＝ ' + sum + '，右邊 ' + c + ' ＋ □ ＝ ' + sum + ' → □ ＝ ' + x + '（切勿把總和 ' + sum + ' 直接填進 □！）。',
        { mode: 'fill', trap: '等式平衡誤把左邊總和直接填右邊' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '（應用題）校巴上原有 ' + start + ' 位學生，到站後有 ' + off + ' 位下車，又有 ' + on + ' 位上車。現在校巴上有多少位學生？',
        ans + ' 位', [(start - off) + ' 位', (start + off + on) + ' 位', (ans + 1) + ' 位'],
        start + ' － ' + off + ' ＋ ' + on + ' ＝ ' + (start - off) + ' ＋ ' + on + ' ＝ ' + ans + ' 位。',
        { mode: 'word', trap: '先減後加兩步應用題' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '（思考題）小明吃了 ' + eaten + ' 粒士多啤梨後，碟上還剩下 ' + left + ' 粒。碟上【原來】有多少粒士多啤梨？',
        orig + ' 粒', [Math.abs(eaten - left) + ' 粒', (orig - 1) + ' 粒', (orig + 1) + ' 粒'],
        '把吃了的和剩下的合起來：' + eaten + ' ＋ ' + left + ' ＝ ' + orig + ' 粒（見「吃了」切勿盲目用減法！）。',
        { mode: 'word', trap: '倒推原有數量（見吃了反用加法）' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, '碟子上原本有 5 塊曲奇，全部吃光了，現在碟子上有多少塊曲奇？',
        '0 塊', ['1 塊', '5 塊', '10 塊'],
        '全部吃完即「沒有」，用數字 0 表示。', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, '計算：' + a + ' ＋ 0 ＝',
        String(a), ['0', String(a + 1), String(a * 10)],
        '任何數加上 0 仍然等於原來的數 ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, '計算：0 ＋ ' + a + ' ＝',
        String(a), ['0', '1', String(a - 1)],
        '0 ＋ ' + a + ' ＝ ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, '計算：' + a + ' － 0 ＝',
        String(a), ['0', String(a - 1), String(a + 1)],
        '減去 0 等於沒有拿走任何東西，答案仍是 ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, '計算：' + a + ' － ' + a + ' ＝',
        '0', ['1', String(a), String(a + a)],
        '兩個相同的數相減，答案必為 0。', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, '在直尺最左邊的刻度「0」代表甚麼意思？',
        '量度長度的「起點」', ['這把尺壞了', '長度是 10 厘米', '不用對齊的地方'],
        '0 除了表示「沒有」，在直尺上還表示量度的「起點」。', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, '在「0、3、1、5」四個數中，哪一個數【最小】？',
        '0', ['1', '3', '5'],
        '0 比 1 還要小，故 0 最小。', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, '計算：0 ＋ 0 － 0 ＝',
        '0', ['1', '2', '3'],
        '0 加 0 減 0 仍是 0。', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, '按順數順序填空：0、□、2、3、4，方格 □ 應填多少？',
        '1', ['0', '5', '10'],
        '0 的下一個數是 1。', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, '在數字「20」中，個位的「0」有甚麼作用？',
        '表示個位沒有餘數，用來佔住個位（如果刪去就變成 2！）',
        ['沒有作用，可以隨便刪去', '表示有 20 個一', '表示少了 1 個'],
        '個位的 0 起到「佔位」作用，使 2 留在十位代表 20。', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, '在數學上，數字「0」屬於單數還是雙數？',
        '雙數', ['單數', '既是單數又是雙數', '大於 1 的數'],
        '0 能被 2 整除且和 2、4、6 一樣相隔 2，故 0 是雙數！', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, '一枝筆售 ' + p + ' 元，小明剛好付了 ' + p + ' 元，店員應找回多少元？',
        '0 元', ['1 元', p + ' 元', '10 元'],
        p + ' － ' + p + ' ＝ 0 元。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, '填空：' + a + ' － □ ＝ 0，方格 □ 應填多少？',
        String(a), ['0', '1', String(a - 1)],
        '減去自己才得 0：' + a + ' － ' + a + ' ＝ 0（切勿誤填 0！）。',
        { mode: 'fill', trap: 'a－□＝0 誤填 0' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, '填空：' + a + ' － □ ＝ ' + a + '，方格 □ 應填多少？',
        '0', [String(a), '1', String(a - 1)],
        '減去 0 數值才不變：' + a + ' － 0 ＝ ' + a + '。',
        { mode: 'fill', trap: 'a－□＝a 誤填 a' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, '冬天雪山的氣溫顯示「0°C」，這代表甚麼意思？',
        '氣溫剛好達到水結冰的零度（非常寒冷）',
        ['完全沒有溫度', '天氣非常炎熱', '溫度計壞了'],
        '溫度計上的 0°C 是結冰點（基準刻度），不是「沒有溫度」！',
        { mode: 'mc', trap: '0 在溫度計為基準刻度而非沒有' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, '比較「9 － 9」與「0 ＋ 1」，哪一道算式的答案較大？',
        '0 ＋ 1 較大', ['9 － 9 較大', '兩者相等', '兩者都是 0'],
        '9 － 9 ＝ 0，0 ＋ 1 ＝ 1，故 0 ＋ 1 較大。',
        { mode: 'mc', trap: '比較含 0 算式結果' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, '填空：' + a + ' － ' + b + ' － □ ＝ 0，方格 □ 應填多少？',
        String(c), ['0', String(b), String(a)],
        a + ' － ' + b + ' ＝ ' + c + '，再減去 ' + c + ' 才剛好變成 0！',
        { mode: 'fill', trap: '連減至 0 易誤填 0' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, '由「0」數到「10」（包括 0 和 10），一共數了多少個整數？',
        '11 個', ['10 個', '9 個', '12 個'],
        '0、1、2、3、4、5、6、7、8、9、10，多了個 0，所以共有 11 個數！',
        { mode: 'fill', trap: '從 0 數到 10 漏數 0 本身' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '（思考題）用數字卡「0」和「6」組成一個兩位數，只能組成哪一個兩位數？為甚麼不能寫成「06」？',
        '只能組成 60，因為兩位數的十位（首位）不能是 0',
        ['可以組成 60 和 06 兩個兩位數', '只能組成 06', '不能組成任何兩位數'],
        '首位是 0 的「06」其實只是個位數 6，不是兩位數，所以只能組成 60！',
        { mode: 'mc', trap: '兩位數十位不可放 0' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '（應用題）箱內原有 ' + a + ' 個紅球和 ' + b + ' 個黃球，體育老師把全部球都拿去上課了，再放回 0 個球。箱內最後剩下多少個球？老師共拿走了多少個球？',
        '剩下 0 個，拿走了 ' + tot + ' 個', ['剩下 ' + tot + ' 個，拿走了 0 個', '剩下 0 個，拿走了 ' + a + ' 個', '剩下 1 個，拿走了 ' + (tot - 1) + ' 個'],
        '總球數 ＝ ' + a + ' ＋ ' + b + ' ＝ ' + tot + ' 個全部拿走，剩下 0 個。',
        { mode: 'mc', trap: '雙問餘下與拿走總數' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, '看附圖算柱上的珠子，寫出它表示的兩位數：',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        '十位有 ' + t + ' 粒、個位有 ' + u + ' 粒，表示 ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' 個十和 ' + u + ' 個一合起來是多少？',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' ＋ ' + u + ' ＝ ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, '在兩位數「' + num + '」中，十位數字和個位數字分別是多少？',
        '十位是 ' + t + '，個位是 ' + u, ['十位是 ' + u + '，個位是 ' + t, '十位是 ' + (t * 10) + '，個位是 ' + u, '十位是 1，個位是 ' + u],
        '左邊是十位（' + t + '），右邊是個位（' + u + '）。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, '在「' + num + '」中，數字「' + t + '」代表的數值是多少？',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' 在十位，代表 ' + t + ' 個十，即 ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, '十個十個地數：' + start + '、' + (start + 10) + '、' + (start + 20) + '、□，□ 應填多少？',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        '每次加 10：' + (start + 20) + ' ＋ 10 ＝ ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, '五個五個地數：' + start + '、' + (start + 5) + '、' + (start + 10) + '、□，□ 應填多少？',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        '每次加 5：' + (start + 10) + ' ＋ 5 ＝ ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, '10 個「十」合起來是多少？',
        '100', ['10', '20', '1 000'],
        '10 個十 ＝ 100。', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, '比較「' + a + '」和「' + b + '」，哪一個數較大？',
        String(b), [String(a), '一樣大', '無法比較'],
        '先比十位：' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + '，故 ' + b + ' 較大（勿只看個位 9！）。', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, '緊排在「99」後面的下一個數是多少？',
        '100', ['98', '90', '101'],
        '99 ＋ 1 ＝ 100（最小的三位數）。', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, '下列哪一個數是「單數」？',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        '個位是 1、3、5、7、9 的數是單數，故 ' + odd + ' 是單數。', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', '四十七', '七十四', '四七', '四百零七'], ['80', '八十', '零八', '八零', '八百'], ['93', '九十三', '三十九', '九三', '九百零三']]);
      return H.mkQ(1, '把「' + pack[0] + '」寫作中國數字：',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' 讀作「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, '「最大的兩位數」和「最小的兩位數」分別是多少？',
        '99 和 10', ['100 和 10', '99 和 11', '98 和 10'],
        '最小兩位數是 10，最大兩位數是 99。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, '緊排在「' + tens + '」【前面】的那一個整數是多少？（小心跨十位！）',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' － 1 ＝ ' + (tens - 1) + '（切勿誤答 ' + (tens - 10) + '！）。',
        { mode: 'fill', trap: '整十數前一個數誤減 10' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, '把數字卡「' + a + '」和「' + b + '」組成兩位數，組成的「最大兩位數」比「最小兩位數」大多少？',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        '最大是 ' + (b * 10 + a) + '，最小是 ' + (a * 10 + b) + '，相差 ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: '組最大最小兩位數再求差' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, '在兩位數「' + d + '' + d + '」中，左邊的「' + d + '」比右邊的「' + d + '」所代表的數值大多少？',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        '左邊的 ' + d + ' 在十位代表 ' + (d * 10) + '，右邊的 ' + d + ' 在個位代表 ' + d + '，大 ' + (d * 10) + ' － ' + d + ' ＝ ' + (d * 10 - d) + '！',
        { mode: 'fill', trap: '相同數字在十位與個位值不同' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, '在十位和個位兩條算柱上，把【5 粒算珠】全部放上去，能表示出的「最小兩位數」是多少？',
        '14', ['50', '05', '23'],
        '兩位數十位最少要有 1 粒珠，餘下 4 粒放個位，得最小兩位數 14（05 不是兩位數！）。',
        { mode: 'fill', trap: '算柱組最小兩位數十位須留 1 粒' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, '下列哪一個數【最接近 70】？',
        '68', ['62', '75', '80'],
        '68 與 70 只差 2（比 75 差 5、62 差 8 更接近！）。',
        { mode: 'mc', trap: '最接近目標數須算絕對差距' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, '把「58、85、50、80」由【小至大】排列（全對才給分）：',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        '先比十位再比個位：50 ＜ 58 ＜ 80 ＜ 85。',
        { mode: 'mc', trap: '顛倒數位兩位數排序' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '（思考題）在每行有 10 個數的「1 至 100 百數表」上，數字 ' + n + ' 正下方那一格是 ' + (n + 10) + '。請問數字 ' + n + ' 的「右下方斜對角」那一格是甚麼數？',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        '向下移 1 格加 10（' + (n + 10) + '），再向右移 1 格加 1，得 ' + (n + 11) + '！',
        { mode: 'fill', trap: '百數表下移加 10 右移加 1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '（思考題）一個兩位數的「個位數字比十位數字大 3」，符合這個條件的【最大】兩位數是多少？',
        '69', ['96', '58', '79'],
        '個位最大只能是 9，那麼十位 ＝ 9 － 3 ＝ 6，故最大是 69（96 是十位比個位大 3，相反了！）。',
        { mode: 'mc', trap: '個位比十位大 3 勿倒轉寫成 96' });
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
  var B = root.LM_MATH_BANKS;
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        '個位加個位、十位加十位：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        '個位對齊個位相加：' + a + ' ＋ ' + b + ' ＝ ' + ans + '（勿加到十位上！）。', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        '只把十位相加，個位不變：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        '個位 ' + u + ' ＋ ' + b + ' ＝ ' + (u + b) + '（滿十進一到十位），得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '個位滿 10 向十位進 1：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '個位 ' + u1 + ' ＋ ' + u2 + ' ＝ 10，個位寫 0 並進 1 到十位，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, '不用計算，「' + a + ' ＋ ' + b + '」與下列哪一道算式的結果相等？',
        b + ' ＋ ' + a, [a + ' － ' + b, (a + 1) + ' ＋ ' + (b + 1), b + ' － ' + a],
        '加法交換律：交換兩個加數的位置，和不變。', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '先湊整：' + a + ' ＋ ' + c + ' ＝ 40，再加 ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, '一本圖書售 ' + p1 + ' 元，一個筆袋售 ' + p2 + ' 元，合共售多少元？',
        tot + ' 元', [(tot - 10) + ' 元', Math.abs(p1 - p2) + ' 元', (tot + 10) + ' 元'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, '1A 班有 ' + c1 + ' 位同學，1B 班有 ' + c2 + ' 位同學，兩班共有多少位同學？',
        tot + ' 位', [(tot - 10) + ' 位', (tot + 10) + ' 位', (tot - 1) + ' 位'],
        c1 + ' ＋ ' + c2 + ' ＝ ' + tot + ' 位。', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, '一盒餅乾有 ' + a + ' 塊，買 2 盒共有餅乾多少塊？',
        ans + ' 塊', [(a + 2) + ' 塊', (ans - 10) + ' 塊', (ans + 2) + ' 塊'],
        a + ' ＋ ' + a + ' ＝ ' + ans + ' 塊。', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        '100', ['90', '99', '110'],
        '個位和十位連續進位，剛好等於 100。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, '小明計算「' + a + ' ＋ ' + b + '」時錯算成「' + wrong + '」，因為他把 ' + b + ' 誤加到十位上去了！正確答案是多少？',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' 是一對齊個位的個位數，' + a + ' ＋ ' + b + ' ＝ ' + ans + '！',
        { mode: 'fill', trap: '一位數誤對齊十位相加' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, '計算：' + a + ' ＋ ' + b + ' ＝（小心十位要加上個位進上來的 1！）',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '個位 ' + u1 + ' ＋ ' + u2 + ' ＝ ' + (u1 + u2) + ' 進 1；十位 ' + t1 + ' ＋ ' + t2 + ' ＋ 1 ＝ ' + (t1 + t2 + 1) + '，得 ' + ans + '。',
        { mode: 'fill', trap: '十位漏加進位 1' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + '有 ' + a + ' 粒星形貼紙，比' + p[1] + '「少」' + diff + ' 粒。' + p[1] + '有多少粒？',
        b + ' 粒', [(a - diff) + ' 粒', (b - 10) + ' 粒', (b + 10) + ' 粒'],
        p[0] + '較少即' + p[1] + '較多，用加法：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' 粒（見「少」切勿相減！）。',
        { mode: 'fill', trap: '逆向比較見少反加' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, '花店賣出了 ' + out + ' 朵向日葵後，還餘下 ' + left + ' 朵。花店【原來】有向日葵多少朵？',
        orig + ' 朵', [Math.abs(left - out) + ' 朵', (orig - 10) + ' 朵', (orig + 10) + ' 朵'],
        '把賣出和餘下的合起來：' + out + ' ＋ ' + left + ' ＝ ' + orig + ' 朵！',
        { mode: 'fill', trap: '見賣出誤減（求原數應用加）' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, '填空：□ － ' + a + ' ＝ ' + b + '，方格 □ 應填多少？',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        '被減數 ＝ 差 ＋ 減數 ＝ ' + b + ' ＋ ' + a + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '求被減數須用加法' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, '媽媽原有 ' + a + ' 隻雞蛋，今天再買了「一打」雞蛋，現在共有雞蛋多少隻？',
        tot + ' 隻', [(a + 6) + ' 隻', (a + 10) + ' 隻', (tot - 10) + ' 隻'],
        '一打 ＝ 12 隻；' + a + ' ＋ 12 ＝ ' + tot + ' 隻！',
        { mode: 'fill', trap: '隱藏數量（一打＝12）' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '（應用題）小軒買了一盒 ' + a + ' 元的蠟筆、一本 ' + b + ' 元的畫簿和一個 ' + c + ' 元的膠擦，共須付多少元？',
        tot + ' 元', [(a + b) + ' 元', (tot - 10) + ' 元', (tot + 10) + ' 元'],
        a + ' ＋ ' + b + ' ＋ ' + c + ' ＝ ' + (a + b) + ' ＋ ' + c + ' ＝ ' + tot + ' 元。',
        { mode: 'word', trap: '三個兩位數連加多次進位' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '（思考題）在加法算式「3★ ＋ ▲7 ＝ 85」中（★ 和 ▲ 各代表一個數字），請問 ★ 和 ▲ 分別是多少？',
        '★ ＝ 8，▲ ＝ 4', ['★ ＝ 8，▲ ＝ 5', '★ ＝ 2，▲ ＝ 5', '★ ＝ 8，▲ ＝ 3'],
        '看個位：★ ＋ 7 尾數是 5，故 ★ ＝ 8（8 ＋ 7 ＝ 15 進 1）；看十位：3 ＋ ▲ ＋ 1 ＝ 8 → ▲ ＝ 4（驗算 38 ＋ 47 ＝ 85）！',
        { mode: 'mc', trap: '直式字謎十位漏計進位 1' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '個位減個位、十位減十位：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        '個位對齊個位相減，十位不變：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        '只把十位相減，個位保留：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        '個位不夠減向十位借 1 作 10：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        '個位借 1 變 ' + (u1 + 10) + ' － ' + u2 + ' ＝ ' + (u1 + 10 - u2) + '，十位退 1 後變 ' + (t1 - 1) + ' － ' + t2 + ' ＝ ' + (t1 - 1 - t2) + '，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, '計算：' + t + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        '借 1 個十變 10 － ' + b + ' ＝ ' + (10 - b) + '，十位退 1，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, '計算：' + t + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, '紅氣球有 ' + a + ' 個，藍氣球有 ' + b + ' 個，紅氣球比藍氣球多多少個？',
        diff + ' 個', [(a + b) + ' 個', (diff + 10) + ' 個', (diff - 10) + ' 個'],
        a + ' － ' + b + ' ＝ ' + diff + ' 個。', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, '一本圖畫書售 ' + p + ' 元，付 50 元，應找回多少元？',
        change + ' 元', [(change + 10) + ' 元', p + ' 元', (change - 1) + ' 元'],
        '50 － ' + p + ' ＝ ' + change + ' 元。', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        '十位退 1 後相減為 0 不必寫出，答案是一位數 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' － ' + b + ' ＝ ' + (a - b) + '，再減 ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, '一本故事書共有 ' + tot + ' 頁，小明已看了 ' + read + ' 頁，還餘多少頁未看？',
        rem + ' 頁', [(rem + 10) + ' 頁', (tot + read) + ' 頁', (rem - 1) + ' 頁'],
        tot + ' － ' + read + ' ＝ ' + rem + ' 頁。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, '計算：' + a + ' － ' + b + ' ＝（極高頻陷阱：個位不夠減要借十，切勿倒轉用 ' + u2 + ' － ' + u1 + '！）',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        '個位 ' + u1 + ' 不夠減 ' + u2 + '，須向十位借 1：' + a + ' － ' + b + ' ＝ ' + ans + '（倒轉減會錯算出 ' + wrong + '！）。',
        { mode: 'fill', trap: '退位減法倒轉大減小' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, '計算：100 － ' + b + ' ＝（小心十位退位後變成 9！）',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '100 借位拆成 90 ＋ 10，個位 10 － ' + (b % 10) + '，十位 9 － ' + Math.floor(b / 10) + '，得 ' + ans + '。',
        { mode: 'fill', trap: '100 減兩位數十位忘變 9' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + '有 ' + a + ' 元，比' + p[1] + '「多」' + diff + ' 元。' + p[1] + '有多少元？',
        b + ' 元', [(a + diff) + ' 元', (b + 10) + ' 元', (b - 10) + ' 元'],
        p[0] + '較多即' + p[1] + '較少：' + a + ' － ' + diff + ' ＝ ' + b + ' 元（切勿見「多」就加！）。',
        { mode: 'fill', trap: '逆向比較見多反減' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, '填空：' + a + ' － □ ＝ ' + b + '，方格 □ 應填多少？',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ ＝ ' + a + ' － ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '未知減數誤用加法' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, '媽媽今年 ' + mom + ' 歲，小晴今年 ' + kid + ' 歲。請問【5 年後】，媽媽比小晴大多少歲？',
        diff + ' 歲', [(diff + 5) + ' 歲', (diff - 5) + ' 歲', (diff + 10) + ' 歲'],
        '兩人同時長大 5 歲，年齡差永遠不變！' + mom + ' － ' + kid + ' ＝ ' + diff + ' 歲（切勿再加 5！）。',
        { mode: 'fill', trap: '年齡差不隨年份改變' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, '爸爸付 50 元買了一杯 ' + p1 + ' 元的咖啡和一件 ' + p2 + ' 元的三文治，應找回多少元？',
        rem + ' 元', [(p1 + p2) + ' 元', (50 - p1) + ' 元', (rem + 10) + ' 元'],
        '50 － ' + p1 + ' － ' + p2 + ' ＝ ' + rem + ' 元。',
        { mode: 'fill', trap: '連減兩物求找回' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '（應用題）文具店書包售 ' + p1 + ' 元，水壺售 ' + p2 + ' 元。媽媽帶了 100 元買這兩樣物品，應找回多少元？',
        rem + ' 元', [(p1 + p2) + ' 元', (100 - p1) + ' 元', (rem + 10) + ' 元'],
        '100 － ' + p1 + ' － ' + p2 + ' ＝ ' + (100 - p1) + ' － ' + p2 + ' ＝ ' + rem + ' 元。',
        { mode: 'word', trap: '整百元連減兩件物品' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '（思考題）在減法算式「7★ － 28 ＝ ▲5」中，★ 和 ▲ 各代表甚麼數字？',
        '★ ＝ 3，▲ ＝ 4', ['★ ＝ 3，▲ ＝ 5', '★ ＝ 2，▲ ＝ 4', '★ ＝ 3，▲ ＝ 6'],
        '看個位：★ － 8 得 5，必向十位借 1 變 13 － 8 ＝ 5，故 ★ ＝ 3；十位 7 退 1 變 6，6 － 2 ＝ 4，故 ▲ ＝ 4（驗算 73 － 28 ＝ 45）！',
        { mode: 'mc', trap: '減法字謎十位忘減退位 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, '看附圖直尺，這枝蠟筆長多少厘米（cm）？',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        '左端對準 0 cm，右端對準 ' + len + ' cm，長度是 ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, '蠟筆') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, '香港常用的長度單位「厘米」，它的英文簡寫是甚麼？',
        'cm', ['kg', 'mL', 'km'],
        '厘米的簡寫是 cm（centimetre）。', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, '下列哪一件物件的長度最接近「1 厘米（1 cm）」？',
        '小學生手指甲的闊度', ['一輛巴士的長度', '課室黑板的長度', '一張書桌的高度'],
        '手指甲闊度約 1 厘米，是認識 1 cm 的好幫手！', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, '看附圖直尺，這枝鉛筆的長度是多少厘米？',
        len + ' 厘米', [(len + 1) + ' 厘米', (len - 1) + ' 厘米', '9 厘米'],
        '由 0 cm 量至 ' + len + ' cm，即 ' + len + ' 厘米。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, '鉛筆') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, '紅紙條長 ' + a + ' cm，黃紙條長 ' + b + ' cm，兩條接連起來（不重疊）共長多少 cm？',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, '甲絲帶長 ' + a + ' 厘米，乙絲帶長 ' + b + ' 厘米，甲絲帶比乙絲帶長多少厘米？',
        diff + ' 厘米', [(a + b) + ' 厘米', (diff + 1) + ' 厘米', (diff - 1) + ' 厘米'],
        a + ' － ' + b + ' ＝ ' + diff + ' 厘米。', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, '一條彩帶原長 ' + a + ' cm，剪去 ' + cut + ' cm 後，還餘下多少 cm？',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' － ' + cut + ' ＝ ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, '用直尺量度一支鉛筆的長度時，鉛筆的一端應該對準哪裏最方便直接讀數？',
        '對準「0」刻度線（且直尺要放平緊貼鉛筆）',
        ['對準「1」刻度線直接讀右端數字', '把直尺斜斜地放', '對準直尺最邊緣沒有刻度的膠邊'],
        '一般量度應把物件一端對齊「0」刻度線並放平直尺！', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, '紅筆長 12 cm，藍筆長 9 cm，綠筆長 15 cm。哪一枝筆最長？哪一枝最短？',
        '綠筆最長，藍筆最短', ['綠筆最長，紅筆最短', '紅筆最長，藍筆最短', '藍筆最長，綠筆最短'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, '小明用「手拃」量書桌是 5 拃，爸爸用手拃量同一張書桌是 3 拃。為甚麼結果不同？',
        '因為每個人的手掌大小不同，需要用統一的標準單位（如厘米）量度',
        ['因為書桌縮水了', '因為爸爸數錯了', '因為小明量錯了'],
        '自訂單位每人長短不一，所以必須用「厘米（cm）」等標準單位！', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, '每個萬字夾長 3 cm，排成一行的 ' + n + ' 個萬字夾剛好和一枝牙刷一樣長。這枝牙刷長多少 cm？',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' 個 3 cm 相加 ＝ ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, '一塊普通小擦膠的長度大約是多少厘米？',
        '4 厘米', ['40 厘米', '100 厘米', '0 厘米'],
        '普通擦膠長約 3 至 5 厘米。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, '看附圖，這把尺左邊斷了！擦膠從「' + start + ' cm」對起，右端對準「' + end + ' cm」。擦膠實際長多少 cm？',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        '斷尺量度必用「終點減起點」：' + end + ' － ' + start + ' ＝ ' + len + ' cm（切勿直接讀右端數字 ' + end + ' cm！）。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, '擦膠'), trap: '斷尺量度誤讀終點刻度' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, '看附圖，小朗把間尺的「1 cm」對準鉛筆左端，右端停在「' + end + ' cm」。這枝鉛筆實際長多少 cm？',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        '從 1 cm 起量不是從 0 起量！實際長度 ＝ ' + end + ' － 1 ＝ ' + len + ' cm！',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, '鉛筆'), trap: '從 1 cm 起量忘減 1' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, '兩條棉繩左右兩端都對齊在 0 cm 和 8 cm 之間，但甲繩是「拉直的」，乙繩是「彎彎曲曲的」。哪一條繩子實際較長？',
        '乙繩（彎曲的）較長', ['兩條一樣長', '甲繩（拉直的）較長', '無法判斷'],
        '彎曲的乙繩如果拉直一定會超過 8 cm，故乙繩實際較長！',
        { mode: 'mc', trap: '兩端對齊但彎曲的繩較長' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, '從學校走到公園有 3 條路：路 A 是筆直的，路 B 和路 C 都是彎彎曲曲的。哪一條路的距離最短？',
        '路 A（筆直的路）', ['路 B', '路 C', '三條一樣短'],
        '兩點之間以「直線」距離最短！',
        { mode: 'mc', trap: '兩點間直線最短' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, '紅繩長 ' + a + ' cm，比藍繩「短」' + diff + ' cm。藍繩長多少 cm？',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        '紅繩較短即藍繩較長：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' cm（見「短」切勿相減！）。',
        { mode: 'fill', trap: '逆向比較見短反加' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, '鉛筆比擦膠長，間尺比鉛筆長。這三件文具中哪一件【最短】？',
        '擦膠', ['鉛筆', '間尺', '一樣長'],
        '間尺 ＞ 鉛筆 ＞ 擦膠，故擦膠最短。',
        { mode: 'mc', trap: '三物傳遞比較反問最短' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '（應用題）萬字夾從 2 cm 量到 6 cm，蠟筆從 3 cm 量到 9 cm。蠟筆比萬字夾長多少 cm？',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        '萬字夾長 6 － 2 ＝ 4 cm；蠟筆長 9 － 3 ＝ 6 cm；蠟筆長 6 － 4 ＝ 2 cm！',
        { mode: 'word', trap: '雙斷尺分別相減再比較' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '（思考題）把一條絲帶對摺成一樣長的兩半後，用直尺量得長度是 ' + half + ' 厘米。這條絲帶拉開原來長多少厘米？',
        full + ' 厘米', [half + ' 厘米', (half + 2) + ' 厘米', (half - 2) + ' 厘米'],
        '對摺成兩半各長 ' + half + ' 厘米，拉開原長 ＝ ' + half + ' ＋ ' + half + ' ＝ ' + full + ' 厘米！',
        { mode: 'word', trap: '對摺絲帶還原雙倍原長' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, '1 個「1 元」硬幣可以換成多少個「1 角」硬幣？',
        '10 個', ['2 個', '5 個', '100 個'],
        '1 元 ＝ 10 角，故可換 10 個 1 角硬幣。', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 個「1 元」硬幣剛好可以換成多少個「' + (is5 ? '5 角' : '2 角') + '」硬幣？',
        is5 ? '2 個' : '5 個', is5 ? ['5 個', '10 個', '1 個'] : ['2 個', '10 個', '4 個'],
        is5 ? '5 角 ＋ 5 角 ＝ 10 角 ＝ 1 元（2 個）。' : '5 個 2 角 ＝ 10 角 ＝ 1 元。', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, '在香港流通的硬幣中，哪一種面值的硬幣邊緣是特別的「波浪形（十二邊波浪邊）」？',
        '2 元', ['1 元', '5 元', '10 元'],
        '香港的 2 元硬幣（以及 2 角硬幣）採用波浪形邊緣，方便分辨！', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, '香港哪一種硬幣是外圈銀色、內圈金色的「雙色硬幣」，而且面值最大？',
        '10 元', ['5 元', '2 元', '1 元'],
        '10 元硬幣是香港最大面值的金銀雙色硬幣。', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 個「10 元」硬幣可以換成多少個「' + (is5 ? '5 元' : '2 元') + '」硬幣？',
        is5 ? '2 個' : '5 個', is5 ? ['5 個', '10 個', '4 個'] : ['2 個', '10 個', '4 個'],
        is5 ? '5 ＋ 5 ＝ 10 元，換 2 個。' : '5 個 2 元 ＝ 10 元，換 5 個。', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, '錢罌內有 ' + n5 + ' 個 5 元、' + n2 + ' 個 2 元和 ' + n1 + ' 個 1 元硬幣，共有多少元？',
        tot + ' 元', [(n5 + n2 + n1) + ' 元', (tot + 2) + ' 元', (tot - 1) + ' 元'],
        (n5 * 5) + ' ＋ ' + (n2 * 2) + ' ＋ ' + n1 + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, '桌上有 1 個 5 角、1 個 2 角和 1 個 1 角硬幣，合共有多少角？',
        totC + ' 角', ['3 角', '10 角', '7 角'],
        '5 ＋ 2 ＋ 1 ＝ 8 角。', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, '一塊擦膠售 ' + p + ' 元，小明付 1 個 10 元硬幣，應找回多少元？',
        change + ' 元', [p + ' 元', (change + 1) + ' 元', (10 + p) + ' 元'],
        '10 － ' + p + ' ＝ ' + change + ' 元。', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, '一個麵包售 ' + p1 + ' 元，一盒牛奶售 ' + p2 + ' 元，共須付多少元？',
        tot + ' 元', [Math.abs(p1 - p2) + ' 元', (tot + 1) + ' 元', (tot - 1) + ' 元'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, '以下哪一個是香港【沒有】的硬幣面值？',
        '3 元', ['2 元', '5 角', '2 角'],
        '香港硬幣有 1 角、2 角、5 角、1 元、2 元、5 元、10 元，沒有 3 元硬幣。', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '1 個 ' + d + ' 元硬幣和 1 個 ' + c + ' 角硬幣合起來是多少？',
        d + ' 元 ' + c + ' 角', [(d + c) + ' 元', (d + c) + ' 角', c + ' 元 ' + d + ' 角'],
        '元和角分開讀寫，合共 ' + d + ' 元 ' + c + ' 角（切勿把 ' + d + ' ＋ ' + c + ' 直接相加！）。', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' 個「5 元」硬幣合共等於多少元？',
        (n * 5) + ' 元', [(n + 5) + ' 元', (n * 2) + ' 元', (n * 10) + ' 元'],
        n + ' 個 5 相加 ＝ ' + (n * 5) + ' 元。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, '小明有「5 個 1 角」硬幣，小晴有「1 個 1 元」硬幣。誰的錢較多？多多少角？',
        '小晴較多，多 5 角', ['小明較多，因為他有 5 個硬幣', '兩人一樣多', '小晴較多，多 1 角'],
        '小明有 5 角，小晴有 1 元 ＝ 10 角，小晴比小明多 10 － 5 ＝ 5 角（不可只數硬幣個數！）。',
        { mode: 'mc', trap: '以硬幣個數誤判金額大小' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, '3 個「5 角」硬幣合起來共有多少元多少角？',
        '1 元 5 角', ['15 元', '3 元 5 角', '8 角'],
        '5 角 ＋ 5 角 ＋ 5 角 ＝ 15 角 ＝ 1 元 5 角！',
        { mode: 'mc', trap: '15 角須進位寫成 1 元 5 角' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, '一粒糖售 ' + c + ' 角，嘉欣付了 1 個「1 元」硬幣，應找回多少角？',
        ch + ' 角', [(c - 1) + ' 角', '1 元 ' + c + ' 角', (10 + c) + ' 角'],
        '把 1 元換作 10 角：10 角 － ' + c + ' 角 ＝ ' + ch + ' 角！',
        { mode: 'fill', trap: '元減角須先化 10 角' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, '一本練習簿售 ' + p + ' 元，志豪付了【2 個 5 元】硬幣，應找回多少元？',
        ch + ' 元', [(p - 5) + ' 元', (ch + 5) + ' 元', p + ' 元'],
        '2 個 5 元 ＝ 10 元；找回 10 － ' + p + ' ＝ ' + ch + ' 元。',
        { mode: 'fill', trap: '多枚硬幣先合算總付款' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, '用香港硬幣剛好湊出「8 元」，【最少】需要多少個硬幣？',
        '3 個（5 元、2 元、1 元各 1 個）', ['4 個（4 個 2 元）', '8 個（8 個 1 元）', '2 個（5 元和 3 元）'],
        '香港沒有 3 元硬幣，故最少用 5 元 ＋ 2 元 ＋ 1 元 ＝ 3 個硬幣！',
        { mode: 'mc', trap: '湊最少硬幣個數（無 3 元幣）' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, '小朗有 15 元，想買一枝 ' + p1 + ' 元的筆和一盒 ' + p2 + ' 元的擦膠。他帶的錢夠嗎？還差多少元？',
        '不夠，還差 ' + need + ' 元', ['夠，餘下 ' + need + ' 元', '不夠，還差 3 元', '剛剛好'],
        '9 ＋ 8 ＝ 17 元 ＞ 15 元，還差 17 － 15 ＝ ' + need + ' 元。',
        { mode: 'mc', trap: '兩物合計與現款比較' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '（思考題）錢包裏有 1 個 5 元、3 個 2 元和 4 個 1 元，要剛好付「7 元」而且不找贖，下列哪一種付法【不正確】？',
        '1 個 5 元 ＋ 2 個 2 元',
        ['1 個 5 元 ＋ 1 個 2 元', '3 個 2 元 ＋ 1 個 1 元', '1 個 5 元 ＋ 2 個 1 元'],
        '1 個 5 元 ＋ 2 個 2 元 ＝ 9 元（不是 7 元！），其餘三種剛好等於 7 元！',
        { mode: 'mc', trap: '多種硬幣組合湊定額' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '（應用題）每粒魚蛋串售 ' + p + ' 元，小晴買了 2 串，付 1 個 10 元硬幣，應找回多少元？',
        change + ' 元', ['6 元', '8 元', '4 元'],
        '2 串共 4 ＋ 4 ＝ 8 元；找回 10 － 8 ＝ ' + change + ' 元。',
        { mode: 'word', trap: '買兩件相同物品再找回' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, '看附圖鐘面，現在是幾時？',
        h + ' 時正', [h + ' 時半', '12 時正', (h === 11 ? 10 : h + 1) + ' 時正'],
        '長針（分針）指著 12，短針（時針）指著 ' + h + '，是 ' + h + ' 時正。',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, '看附圖鐘面，現在是幾時？',
        h + ' 時半', [h + ' 時正', (h + 1) + ' 時半', '6 時正'],
        '長針指著 6，短針剛好在 ' + h + ' 和 ' + (h + 1) + ' 正中間，是 ' + h + ' 時半！',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, '在傳統指針時鐘上，較「短」的針和較「長」的針分別稱為甚麼？',
        '短的是時針，長的是分針', ['短的是分針，長的是時針', '兩條都叫時針', '短的是秒針，長的是時針'],
        '記口訣：「短胖是時針，長瘦是分針」。', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, '每當鐘面顯示「幾時正」（整點）時，分針一定指著哪一個數字？',
        '12', ['6', '3', '9'],
        '整點時分針必定指向正上方的 12。', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, '每當鐘面顯示「幾時半」時，分針一定指著哪一個數字？',
        '6', ['12', '3', '9'],
        '半點時分針剛好走完半圈指向正下方的 6。', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, '看附圖，時針和分針完全重疊並一起指著「12」，現在是幾時？',
        '12 時正', ['12 時半', '6 時正', '1 時正'],
        '時針與分針同指 12，是 12 時正！',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, '看附圖，分針指 12、時針指 6，兩針成一條垂直線，現在是幾時？',
        '6 時正', ['12 時半', '6 時半', '12 時正'],
        '分針指 12 是整點，時針指 6，故是 6 時正。',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, '現在是 ' + h + ' 時正，1 小時後是幾時？',
        (h + 1) + ' 時正', [h + ' 時半', (h + 2) + ' 時正', (h - 1) + ' 時正'],
        h + ' ＋ 1 ＝ ' + (h + 1) + ' 時正。', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, '故事時間在 ' + h + ' 時半開始，2 小時後結束，結束時間是幾時？',
        (h + 2) + ' 時半', [(h + 2) + ' 時正', (h + 1) + ' 時半', (h + 3) + ' 時半'],
        '經過 2 小時，分針不變、時針加 2：' + (h + 2) + ' 時半。', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, '圖書館由 ' + h1 + ' 時正開放至 ' + h2 + ' 時正，一共開放了多少小時？',
        dur + ' 小時', [(dur + 1) + ' 小時', (dur - 1) + ' 小時', h2 + ' 小時'],
        h2 + ' － ' + h1 + ' ＝ ' + dur + ' 小時。', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, '現在是 ' + h + ' 時正，再過「半小時」後是幾時？',
        h + ' 時半', [(h + 1) + ' 時正', (h + 1) + ' 時半', (h - 1) + ' 時半'],
        h + ' 時正過半小時就是 ' + h + ' 時半。', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, '附圖顯示小明早上準時回到學校上課的時間，是幾時？',
        '8 時正', ['8 時半', '12 時正', '9 時正'],
        '分針指 12，時針指 8，是 8 時正。',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, '看附圖，短針停在「' + h + '」和「' + (h + 1) + '」正中間，長針指著 6。現在是幾時？（小心勿讀成 ' + (h + 1) + ' 時半！）',
        h + ' 時半', [(h + 1) + ' 時半', h + ' 時正', (h + 1) + ' 時正'],
        '時針剛走過 ' + h + ' 還未到 ' + (h + 1) + '，故必須讀剛走過的數——' + h + ' 時半！',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: '半點誤讀成後面較大數字' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, '看附圖，短針在「12」和「1」之間，長針指著 6。現在是幾時？（極高頻陷阱！）',
        '12 時半', ['1 時半', '6 時正', '12 時正'],
        '時針剛走過 12、未到 1，所以是「12 時半」（切勿見 1 較小就讀 1 時半！）。',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: '12 時半誤讀成 1 時半' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, '現在是 ' + h + ' 時半，再過「半小時」後會是幾時？',
        (h + 1) + ' 時正', [h + ' 時正', (h + 1) + ' 時半', (h + 2) + ' 時正'],
        '半小時 ＋ 半小時 ＝ 1 小時，分針由 6 走到 12 變成整點：' + (h + 1) + ' 時正！',
        { mode: 'mc', trap: '半點加半小時進位成下一個整點' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, '看附圖鐘面，長針指著 6，短針指在 6 和 7 之間，現在是幾時？',
        '6 時半', ['7 時半', '6 時正', '12 時半'],
        '時針剛過 6、分針指 6，是 6 時半。',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: '6 時半與 6 時正混淆' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, '現在是「1 時正」，請問【1 小時前】是幾時？',
        '12 時正', ['0 時正', '2 時正', '11 時正'],
        '鐘面上 1 的前一格是 12，故 1 小時前是 12 時正！',
        { mode: 'mc', trap: '1 時前 1 小時跨 12 循環' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + '和' + p[1] + '在 2 時正同時出發去公園，' + p[0] + '在 2 時半到達，' + p[1] + '在 3 時正到達。誰行得較快？',
        p[0] + '較快', [p[1] + '較快', '兩人一樣快', '無法比較'],
        p[0] + '只用了半小時便到達，' + p[1] + '用了 1 小時，早到／用時少代表較快！',
        { mode: 'mc', trap: '較早到達代表速度較快' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '（應用題）午間派對在「11 時半」開始，歷時 2 小時，派對會在幾時結束？',
        '1 時半', ['13 時正', '12 時半', '2 時半'],
        '11 時半 → 12 時半（過 1 小時）→ 1 時半（過 2 小時）！',
        { mode: 'mc', trap: '跨 12 時鐘面循環' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '（思考題）附圖的時鐘【慢了半小時】，現在的正確時間應該是幾時？',
        (h + 1) + ' 時正', [h + ' 時正', (h + 1) + ' 時半', (h - 1) + ' 時半'],
        '鐘面顯示 ' + h + ' 時半，因為慢了半小時，要把正確時間撥快半小時 → ' + (h + 1) + ' 時正！',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: '鐘慢了求正確時間須撥快' });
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
  var B = root.LM_MATH_BANKS;
  B.P1 = B.P1 || {};

  var DOWS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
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
      return H.mkQ(1, '一星期共有多少天？',
        '7 天', ['5 天', '6 天', '10 天'],
        '一星期由星期日至星期六，共有 7 天。', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, '一年共有多少個月？',
        '12 個月', ['10 個月', '7 個月', '14 個月'],
        '一年由一月至十二月，共有 12 個月。', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, '今天是' + DOWS[d] + '，明天是星期幾？',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + '的下一天是' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, '今天是' + DOWS[d] + '，昨天是星期幾？',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + '的前一天是' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, '在' + DOWS[before] + '和' + DOWS[after] + '之間的是哪一天？',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        '順序是' + DOWS[before] + '、' + DOWS[d] + '、' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' 月的' + (askNext ? '下一個月' : '上一個月') + '是幾月？',
        ans + ' 月', [w1 + ' 月', w2 + ' 月', m + ' 月'],
        m + ' 月' + (askNext ? '之後是 ' : '之前是 ') + ans + ' 月。', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' 月是大月，這個月共有多少天？',
        '31 天', ['30 天', '28 天', '29 天'],
        '一、三、五、七、八、十、十二月都是大月，每月有 31 天。', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' 月是小月，這個月共有多少天？',
        '30 天', ['31 天', '28 天', '29 天'],
        '四、六、九、十一月都是小月，每月有 30 天。', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, '觀察下方 ' + m + ' 月月曆，' + m + ' 月 1 日是星期幾？',
        DOWS[sd], wr,
        '在月曆找出數字「1」所屬的一欄，對上便是' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, '觀察下方 ' + m + ' 月月曆，' + m + ' 月 ' + day + ' 日是星期幾？',
        DOWS[ansDow], wr,
        '找出 ' + day + ' 日所屬的直欄，對應上方為' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, '觀察下方 ' + m + ' 月月曆，這個月第一個' + DOWS[targetDow] + '是幾日？',
        firstDay + ' 日', [(firstDay + 7) + ' 日', (firstDay + 1) + ' 日', (firstDay === 1 ? 2 : firstDay - 1) + ' 日'],
        '看' + DOWS[targetDow] + '一欄最上面的日期，是 ' + firstDay + ' 日。',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, '小息展覽舉行 1 星期又多 ' + extra + ' 天，合共舉行了多少天？',
        tot + ' 天', [(extra + 5) + ' 天', (tot + 1) + ' 天', (tot - 1) + ' 天'],
        '1 星期 ＝ 7 天，7 ＋ ' + extra + ' ＝ ' + tot + ' 天。', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, '觀察下方月曆，' + m + ' 月 ' + d1 + ' 日是' + DOWS[dow] + '，下一個' + DOWS[dow] + '是 ' + m + ' 月幾日？',
        d2 + ' 日', [(d1 + 6) + ' 日', (d1 + 8) + ' 日', (d1 + 10) + ' 日'],
        '每過一星期加 7 天：' + d1 + ' ＋ 7 ＝ ' + d2 + ' 日（切勿誤加 6 或 10！）。',
        { mode: 'fill', trap: '下星期誤加 6 天或 10 天', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '【昨天】是' + DOWS[yest] + '，請問【明天】是星期幾？',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        '昨天是' + DOWS[yest] + ' → 今天是' + DOWS[today] + ' → 明天是' + DOWS[tom] + '（勿只加 1 天答今天！）。',
        { mode: 'mc', trap: '昨天問明天漏加今天' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '【明天】是' + DOWS[tom] + '，請問【昨天】是星期幾？',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        '明天是' + DOWS[tom] + ' → 今天是' + DOWS[today] + ' → 昨天是' + DOWS[yest] + '（要倒數 2 天！）。',
        { mode: 'mc', trap: '明天問昨天只倒數 1 天' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? '閏年' : '平年') + '的 2 月有多少天？',
        (isLeap ? '29 天' : '28 天'), [(isLeap ? '28 天' : '29 天'), '30 天', '31 天'],
        '2 月是最短的月份，平年有 28 天，閏年有 29 天（絕不是 30 天！）。',
        { mode: 'mc', trap: '誤以為二月有 30 天或混淆平閏年' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + '由' + DOWS[sd] + '開始（包括' + DOWS[sd] + '），連續去游泳 ' + dur + ' 天，最後一天是星期幾？',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        '由' + DOWS[sd] + '當第 1 天逐日數 ' + dur + ' 天，最後一天是' + DOWS[endDow] + '（小心不可直接加 ' + dur + '！）。',
        { mode: 'mc', trap: '連續天數未把第一天算在內' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, '12 月的下一個月是哪一個月？',
          '1 月', ['13 月', '11 月', '2 月'],
          '一年只有 12 個月，12 月之後就踏入新一年的 1 月（沒有 13 月！）。',
          { mode: 'mc', trap: '12 月之後誤答 13 月' });
      }
      return H.mkQ(2, '1 月的上一個月是哪一個月？',
        '12 月', ['0 月', '2 月', '11 月'],
        '1 月之前是上一年的 12 月（沒有 0 月！）。',
        { mode: 'mc', trap: '1 月之前誤答 0 月' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5 個' : '4 個';
      return H.mkQ(3, m + ' 月共有 31 天，且 1 日是' + DOWS[sd] + '（見下圖）。這整個 ' + m + ' 月共有多少個' + DOWS[target] + '？',
        ans, [askFive ? '4 個' : '5 個', '3 個', '6 個'],
        '由 1 日起每加 7 天推算：1、8、15、22、29 日都是' + DOWS[sd] + '（共 5 個），而' + DOWS[(sd + 4) % 7] + '落在 5、12、19、26 日（共 4 個）。',
        { mode: 'mc', trap: '高階月曆全月推算（29/30/31 日多出第 5 個）', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '【後天】是' + DOWS[d] + '。由【今天】起再過 ' + k + ' 天是星期幾？',
        DOWS[ans], wr,
        '後天是' + DOWS[d] + ' → 先倒推 2 天得今天是' + DOWS[today] + '，再加 ' + k + ' 天是' + DOWS[ans] + '！',
        { mode: 'mc', trap: '未先求出「今天」就直接由後天起算' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, '下圖是什麼立體圖形？',
        '角柱', ['圓柱', '角錐', '球體'],
        '上下兩個底面大小形狀相同，側面是平平的四邊形，這是角柱。',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, '下圖是什麼立體圖形？',
        '圓柱', ['角柱', '圓錐', '球體'],
        '上下兩個底面是相同大小的圓形，中間是曲面，這是圓柱。',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, '下圖是什麼立體圖形？',
        '角錐', ['角柱', '圓錐', '圓柱'],
        '有一個尖頂，全部面都是平面（側面是三角形），這是角錐。',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, '下圖是什麼立體圖形？',
        '圓錐', ['角錐', '圓柱', '球體'],
        '有一個尖頂、一個圓形底面和彎曲側面，這是圓錐。',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, '下圖是什麼立體圖形？',
        '球體', ['圓柱', '圓錐', '角柱'],
        '整個表面都是圓滑的曲面，沒有平面也沒有尖頂，這是球體。',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['籃球', '乒乓球', '足球', '玻璃彈珠']);
      return H.mkQ(1, '「' + obj + '」的形狀最接近哪一種立體圖形？',
        '球體', ['圓柱', '圓錐', '角柱'],
        obj + '圓滾滾的，屬於球體。', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['汽水罐', '捲筒廁紙', '圓筒形薯片罐', '圓形電池']);
      return H.mkQ(1, '「' + obj + '」的形狀最接近哪一種立體圖形？',
        '圓柱', ['角柱', '圓錐', '球體'],
        obj + '上下都是圓形平面，中間是曲面，屬於圓柱。', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['盒裝紙巾', '鞋盒', '魔術方塊', '長方體磚頭']);
      return H.mkQ(1, '「' + obj + '」的形狀最接近哪一種立體圖形？',
        '角柱', ['圓柱', '角錐', '圓錐'],
        obj + '全是平面且上下底面相同，屬於角柱。', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['雪糕筒', '生日尖頂帽', '馬路旁的交通雪糕筒', '聖誕樹尖帽']);
      return H.mkQ(1, '「' + obj + '」的形狀最接近哪一種立體圖形？',
        '圓錐', ['角錐', '圓柱', '球體'],
        obj + '底部是圓形、頂部尖尖的，屬於圓錐。', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, '在平桌上輕輕一推，哪一種立體圖形最容易向【任何方向】滾動？',
        '球體', ['角柱', '角錐', '正方體'],
        '球體全身都是曲面，沒有平面，最容易向四面八方滾動。', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? '角柱' : '角錐';
      return H.mkQ(1, '以下哪一種立體圖形【全部都是平面】，完全沒有曲面？',
        ans, ['圓柱', '圓錐', '球體'],
        ans + '所有面都是平平的平面；圓柱、圓錐、球體都有曲面。', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, '一個圓柱有多少個【平面】？',
        '2 個', ['1 個', '0 個', '3 個'],
        '圓柱只有頂部和底部共 2 個圓形平面，中間則是 1 個曲面。', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, '關於下圖的「圓柱」，以下哪一句說法是【正確】的？',
        '把平面放下面可以穩穩疊起，把曲面橫放可以滾動',
        ['完全不能滾動，只能疊起', '只能滾動，絕對不能穩穩站立', '有一個尖尖的頂'],
        '圓柱有 2 個平面和 1 個曲面：立着可疊高、橫放可滾動！',
        { mode: 'mc', trap: '以為圓柱只能滾動或只能疊起', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, '角錐和圓錐都有一個尖頂，但哪一種立體【完全沒有曲面】？',
        '角錐', ['圓錐', '兩者都沒有曲面', '兩者都有曲面'],
        '角錐的側面和底面全都是平面；圓錐的側面是曲面！',
        { mode: 'mc', trap: '混淆角錐與圓錐有沒有曲面', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['圓錐', 'cone', '把雪糕筒（圓錐）尖頂向下倒轉拿着'],
        ['圓柱', 'cylinder', '把汽水罐（圓柱）橫着平放在桌上'],
        ['角柱', 'prism', '把盒裝紙巾（角柱）直立豎起來放']
      ]);
      var others = ['角柱', '圓柱', '圓錐', '球體'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + '，它現在屬於哪一種立體圖形？',
        pair[0], others,
        '改變擺放方向不會改變立體的形狀，它仍然是' + pair[0] + '！',
        { mode: 'mc', trap: '擺放方向改變誤以為換了立體類別', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, '一個球體有多少個【平面】？',
        '0 個', ['1 個', '2 個', '4 個'],
        '球體整個表面都是曲面，沒有任何平面，所以平面數量是 0 個！',
        { mode: 'mc', trap: '誤把球體的 1 個曲面當成 1 個平面' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, '小朋友想用積木疊高塔，以下哪一種立體【最不適合】放在最底層來放其他積木在上面？',
        '球體', ['正方體（角柱）', '長方體（角柱）', '直立的圓柱'],
        '球體沒有平面，放在最底層會滾走，無法穩穩承托上面的積木！',
        { mode: 'mc', trap: '未考慮承托面必須是平面' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, '「圓柱」和「圓錐」有什麼共同點？',
        '兩者都有圓形底面和曲面',
        ['兩者都有尖頂', '兩者都有 2 個平面', '兩者全都由平面組成'],
        '圓柱和圓錐都有曲面及圓形平面底（圓柱有 2 個圓底無尖頂，圓錐有 1 個圓底和 1 個尖頂）。',
        { mode: 'mc', trap: '混淆柱體與錐體的共同特徵' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + '用了 ' + nPrism + ' 個角柱、' + nPyr + ' 個角錐、' + nCyl + ' 個圓柱、' + nCone + ' 個圓錐和 ' + nSph + ' 個球體砌城堡。其中【有曲面】的立體共有多少個？',
        curved + ' 個', [tot + ' 個', (nCyl + nSph) + ' 個', (nPrism + nPyr) + ' 個'],
        '有曲面的是圓柱、圓錐和球體：' + nCyl + ' ＋ ' + nCone + ' ＋ ' + nSph + ' ＝ ' + curved + ' 個（角柱和角錐全都是平面，不計在內！）。',
        { mode: 'fill', trap: '高階分類篩選：漏算圓錐或誤加角柱角錐' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: '它有 1 個尖頂，底面是平的圓形，側面彎彎的', ans: '圓錐', wr: ['角錐', '圓柱', '球體'] },
        { clue: '它沒有尖頂，有 2 個大小相同的圓形平面，橫放會滾動', ans: '圓柱', wr: ['圓錐', '角柱', '球體'] },
        { clue: '它有 1 個尖頂，摸起來全都是平面，完全沒有曲面', ans: '角錐', wr: ['圓錐', '角柱', '圓柱'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, '神秘箱內有一個立體。小明伸手進去摸後說：「' + r.clue + '。」這個立體是什麼？',
        r.ans, r.wr,
        '根據線索「' + r.clue + '」，可推理出這一定是' + r.ans + '！',
        { mode: 'mc', trap: '高階綜合特徵推理' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, '下圖是什麼平面圖形？',
        '三角形', ['四邊形', '五邊形', '圓形'],
        '圖形由 3 條直線圍成，有 3 隻角，是三角形。',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, '下圖是什麼平面圖形？',
        '四邊形', ['三角形', '五邊形', '六邊形'],
        '圖形由 4 條直線圍成，是四邊形。',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, '數一數直邊的數量，下圖是什麼平面圖形？',
        '五邊形', ['四邊形', '六邊形', '三角形'],
        '數出有 5 條直邊，所以是五邊形。',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, '數一數直邊的數量，下圖是什麼平面圖形？',
        '六邊形', ['五邊形', '四邊形', '三角形'],
        '數出有 6 條直邊，所以是六邊形。',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, '下圖是什麼平面圖形？',
        '圓形', ['球體', '三角形', '四邊形'],
        '這是平面的圓形（注意：球體是立體，平面才叫圓形）。',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['三角形', 3], ['四邊形', 4], ['五邊形', 5], ['六邊形', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' 條'; });
      return H.mkQ(1, '一個' + p[0] + '有多少條直邊？',
        p[1] + ' 條', wr,
        p[0] + '由 ' + p[1] + ' 條直邊圍成。', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['三角形', 3], ['四邊形', 4], ['五邊形', 5], ['六邊形', 6]]);
      var wr = ['三角形', '四邊形', '五邊形', '六邊形'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, '一個封閉的平面圖形剛好由 ' + p[1] + ' 條直線圍成，它是什麼圖形？',
        p[0], wr,
        '由 ' + p[1] + ' 條直線圍成的封閉圖形是' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, '一個圓形有多少條【直邊】？',
        '0 條', ['1 條', '2 條', '4 條'],
        '圓形只由 1 條閉合曲線圍成，沒有直邊（0 條）。', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['八達通卡表面', '四邊形', ['三角形', '圓形', '五邊形']],
        ['一元硬幣表面', '圓形', ['四邊形', '三角形', '六邊形']],
        ['文具三角尺表面', '三角形', ['四邊形', '圓形', '五邊形']],
        ['蜂巢的每一小格', '六邊形', ['四邊形', '三角形', '圓形']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '「' + it[0] + '」的形狀是什麼？',
        it[1], it[2],
        it[0] + '的形狀是' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: '三角形', 4: '四邊形', 5: '五邊形', 6: '六邊形' };
      var wr = ['三角形', '四邊形', '五邊形', '六邊形'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, '用 ' + n + ' 支直飲管首尾相接圍成一個封閉圖形，會圍成什麼形？',
        map[n], wr,
        n + ' 支直飲管即 ' + n + ' 條直邊，可圍成' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['三角形', 3], ['五邊形', 5], ['六邊形', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' 隻'; });
      return H.mkQ(1, '在釘板上用橡筋圍出一個' + p[0] + '，它共有多少隻角？',
        p[1] + ' 隻', wr,
        p[0] + '有 ' + p[1] + ' 條邊和 ' + p[1] + ' 隻角。', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['五邊形', '六邊形', '三角形', '圓形']);
      return H.mkQ(1, '以下哪一個是【平面圖形】（不是立體）？',
        ans, ['球體', '圓柱', '角錐'],
        ans + '是平面圖形；球體、圓柱和角錐都是立體圖形。', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['圓柱', 'cylinder', '圓形', ['三角形', '四邊形', '五邊形']],
        ['圓錐', 'cone', '圓形', ['三角形', '四邊形', '六邊形']],
        ['長方體（四角柱）', 'prism', '四邊形', ['圓形', '三角形', '五邊形']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, '把一個「' + c[0] + '」的平面底沾上印泥，印在白紙上，會印出什麼平面圖形？',
        c[2], c[3],
        c[0] + '的底面是' + c[2] + '，所以印出來的圖形是' + c[2] + '！',
        { mode: 'mc', trap: '混淆立體名稱與底面平面形狀', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, '把一個正方形斜斜地旋轉擺放（尖角朝上），它現在還是四邊形嗎？',
        '是，它仍然是正方形（也是四邊形）',
        ['不是，它變成了三角形', '不是，它變成了五邊形', '不是，它變成了圓形'],
        '旋轉圖形不會改變邊的數量與形狀，它依然是正方形／四邊形！',
        { mode: 'mc', trap: '誤以為正方形斜放後不是正方形／四邊形' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, '小敏畫了 4 條直線，但其中兩條線沒有連接起來（留下了一個缺口）。這個圖形是四邊形嗎？',
        '不是，因為它沒有封閉',
        ['是，因為有 4 條直線', '是，因為有直邊', '是，它是五邊形'],
        '多邊形必須由直線【首尾相接、完全封閉】圍成，有缺口就不算四邊形！',
        { mode: 'mc', trap: '忽略多邊形必須封閉的條件' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, '一塊薄餅的圖形由「2 條直線和 1 條曲線」圍成（扇形）。它是三角形嗎？',
        '不是，因為三角形必須全部由直線圍成',
        ['是，因為剛好有 3 條邊', '是，它是四邊形', '是，因為它有尖角'],
        '三角形的 3 條邊【必須全都是直線】，只要有曲線就不是三角形！',
        { mode: 'mc', trap: '忽略多邊形所有邊必須是直線' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, '把 2 個一樣大小的正方形緊貼並排拼在一起，外框會拼成一個什麼圖形？',
        '長方形（四邊形）', ['八邊形', '六邊形', '三角形'],
        '兩個正方形拼在一起，外圍仍只有 4 條直邊，是一個長方形（四邊形），絕不是八邊形！',
        { mode: 'mc', trap: '誤將邊數相加答成八邊形' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, '按照香港小學數學分類，以下哪一種說法是【正確】的？',
        '正方形和長方形都屬於四邊形',
        ['只有長方形屬於四邊形，正方形不是', '只有正方形屬於四邊形，長方形不是', '正方形、長方形和圓形都屬於四邊形'],
        '凡是由 4 條直線圍成的封閉平面圖形都是四邊形，所以正方形和長方形都屬於四邊形！',
        { mode: 'mc', trap: '忽略正方形與長方形均屬四邊形' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, '一張長方形手工紙原本有 4 隻角。如果沿直線【剪去其中 1 隻小角】，剩下的大紙變成了什麼圖形？',
        '五邊形', ['三角形', '四邊形', '六邊形'],
        '剪去 1 隻小角會多出 1 條新的斜邊，由原本 4 條邊變成 5 條邊，所以是五邊形！',
        { mode: 'mc', trap: '高階空間想像：誤以為剪去 1 角就剩 3 角變三角形' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, '把 2 個相同的小正方形並排緊貼畫成「日」字（左右各 1 格）。圖中【總共】可以數出多少個四邊形？',
          '3 個', ['2 個', '4 個', '1 個'],
          '左邊小正方形 1 個 ＋ 右邊小正方形 1 個 ＋ 整個合起來的大長方形 1 個 ＝ 共 3 個四邊形！',
          { mode: 'fill', trap: '高階組合數圖：漏數外圍合起來的大四邊形' });
      }
      return H.mkQ(3, '在一個大三角形中間由頂點畫一條直線落到底邊，把它分成左右 2 個小三角形。圖中【總共】可以數出多少個三角形？',
        '3 個', ['2 個', '4 個', '1 個'],
        '左邊小三角形 1 個 ＋ 右邊小三角形 1 個 ＋ 整個大三角形 1 個 ＝ 共 3 個三角形！',
        { mode: 'fill', trap: '高階組合數圖：漏數外圍大三角形' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, '下圖畫出的是什麼線？',
        '直線', ['曲線', '圓形', '角錐'],
        '這條線筆直不彎曲，是直線。',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, '下圖畫出的是什麼線？',
        '曲線', ['直線', '正方形', '三角形'],
        '這條線彎彎曲曲的，是曲線。',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, '觀察下方的半圓形外框，它是由什麼線組成的？',
        '同時有直線和曲線', ['只有直線', '只有曲線', '沒有線'],
        '半圓的底部是直線，上方拱起的是曲線，所以同時有直線和曲線。',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, '在作業簿上畫一條筆直的直線，應該使用以下哪一件文具幫忙？',
        '直尺', ['圓形硬幣', '膠擦', '鉛筆刨'],
        '用直尺的直邊可以畫出筆直的直線。', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['書本的直邊', '黑板的直邊', '拉直的鞋帶', '門框的邊緣']);
      return H.mkQ(1, '以下哪一個生活例子最像【直線】？',
        straightObj, ['天上的彩虹', '圓形呼拉圈', '彎彎的香蕉輪廓'],
        straightObj + '筆直不彎曲，是直線的例子。', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['天上的彩虹', '圓形呼拉圈', '波浪形絲帶', '香蕉的邊緣']);
      return H.mkQ(1, '以下哪一個生活例子最像【曲線】？',
        curveObj, ['直尺的邊緣', '數學課本的邊', '拉緊的橡筋'],
        curveObj + '是彎曲的，屬於曲線。', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, '「圓形」的外框是由什麼線組成的？',
        '只有曲線', ['只有直線', '同時有直線和曲線', '只有 4 條直線'],
        '圓形由 1 條平滑的曲線圍成，沒有直線。', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['三角形', '正方形', '長方形', '五邊形']);
      return H.mkQ(1, '「' + shape + '」的外框是由什麼線組成的？',
        '只有直線', ['只有曲線', '同時有直線和曲線', '沒有直線'],
        shape + '的邊全都是直線。', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, '標準印刷大楷英文字母「' + ch + '」是由什麼線組成的？',
        '只有直線', ['只有曲線', '同時有直線和曲線', '只有圓形'],
        '字母 ' + ch + ' 的筆畫全是筆直的直線。', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, '標準印刷大楷英文字母「' + ch + '」是由什麼線組成的？',
        '只有曲線', ['只有直線', '同時有直線和曲線', '只有 2 條直線'],
        '字母 ' + ch + ' 整個字都是彎曲的，只有曲線。', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, '標準數字「' + num + '」是由什麼線組成的？',
        isCur ? '只有曲線' : '只有直線',
        [isCur ? '只有直線' : '只有曲線', '同時有直線和曲線', '什麼線都沒有'],
        '數字 ' + num + (isCur ? ' 全是彎曲的曲線。' : ' 全是筆直的直線。'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + '從家走到學校，有兩條路：甲路是一條【直線】，乙路是一條彎彎的【曲線】。哪一條路比較短？',
        '甲路（直線較短）', ['乙路（曲線較短）', '兩條路一樣長', '無法比較'],
        '兩點之間，直線的距離最短！', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, '下圖這條線是斜斜放着的（既不是橫平也不是直豎）。它屬於哪一種線？',
        '直線', ['曲線', '半直線半曲線', '圓弧線'],
        '只要線條本身筆直不彎曲，不論橫放、直放還是斜放，都是【直線】！',
        { mode: 'mc', trap: '誤以為斜線不算直線', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, '標準印刷大楷英文字母「' + ch + '」是由什麼線組成的？',
        '同時有直線和曲線', ['只有曲線', '只有直線', '只有 1 條直線'],
        '字母 ' + ch + ' 左邊有筆直的直線，右邊有彎曲的曲線，兩者皆有！',
        { mode: 'mc', trap: '漏看直線部分誤答只有曲線' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, '小晴用直尺畫出一個像閃電一樣的「Z」字形折線。這個圖形包含曲線嗎？',
        '不包含，全部都是直線', ['包含，因為它有轉彎位', '全部都是曲線', '有 2 條曲線和 1 條直線'],
        '有尖尖轉角的折線是由幾條筆直的直線連接而成，【完全沒有曲線】！',
        { mode: 'mc', trap: '誤將有轉角的折線當成曲線' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, '一條原本彎成波浪形的毛線放在桌上（曲線）。把毛線兩端用力拉緊後，它現在變成了什麼線？',
        '直線', ['仍然是曲線', '圓形', '同時有直線和曲線'],
        '把軟線拉緊成筆直狀態，就由曲線變成了直線！',
        { mode: 'mc', trap: '未注意物體拉直後線條性質改變' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, '觀察下方的半圓形，它的外框共有多少條直線和多少條曲線？',
        '1 條直線和 1 條曲線', ['0 條直線和 1 條曲線', '2 條直線和 1 條曲線', '1 條直線和 2 條曲線'],
        '半圓底部是 1 條直線，頂部拱形是 1 條曲線！',
        { mode: 'mc', trap: '漏數半圓底部的 1 條直線', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, '學校運動場的跑道有兩條長長的直道和兩端彎彎的彎道。跑道外框由什麼線組成？',
        '2 條直線和 2 條曲線', ['只有 1 條曲線', '4 條直線', '1 條直線和 1 條曲線'],
        '跑道左右兩邊是 2 條直線，前後兩端是 2 條曲線，合起來既有直線也有曲線！',
        { mode: 'mc', trap: '誤將跑道整個當成只有曲線的圓形' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['十', '工', '王', '土']);
      return H.mkQ(3, '以下哪一個中文字的印刷字形【全部只由直線組成】，完全沒有彎曲的筆畫？',
        '「' + straightChar + '」', ['「九」', '「心」', '「乙」'],
        '「' + straightChar + '」只由筆直的橫畫與豎畫組成；而「九、心、乙」都帶有彎曲的曲線筆畫！',
        { mode: 'mc', trap: '高階文字幾何觀察' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, '一個窗戶的【外框】由「下方 1 個長方形」和「頂部 1 個半圓」無縫拼成拱門形（中間連接處沒有畫線）。這個拱門【外框】共有多少條直線和多少條曲線？',
        '3 條直線和 1 條曲線', ['4 條直線和 1 條曲線', '2 條直線和 2 條曲線', '3 條直線和 2 條曲線'],
        '拱門外框只有左、右、底共 3 條直線（長方形頂邊在內部不屬外框），加上頂部 1 條半圓曲線！',
        { mode: 'mc', trap: '高階組合外框：誤把內部隱藏邊算成 4 條直線' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['蘋果', '香蕉', '橙', '雪梨', '提子'],
    ['小貓', '小狗', '小兔', '小熊', '小鴨'],
    ['鉛筆', '膠擦', '直尺', '剪刀', '書包'],
    ['巴士', '的士', '電車', '小巴', '單車']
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
      return H.mkQ(1, '觀察下圖，排在【最左邊】的是哪一個？',
        items[0], [items[4], items[1], items[2]],
        '最靠近「← 左」箭頭的一格是「' + items[0] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, '觀察下圖，排在【最右邊】的是哪一個？',
        items[4], [items[0], items[3], items[2]],
        '最靠近「右 →」箭頭的一格是「' + items[4] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, '觀察下圖，緊貼在「' + items[k] + '」【左邊】的是哪一個？',
        items[k - 1], wr,
        '在「' + items[k] + '」向左移一格是「' + items[k - 1] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, '觀察下圖，緊貼在「' + items[k] + '」【右邊】的是哪一個？',
        items[k + 1], wr,
        '在「' + items[k] + '」向右移一格是「' + items[k + 1] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, '觀察下圖，排在「' + items[k - 1] + '」和「' + items[k + 1] + '」【之間】的是哪一個？',
        items[k], wr,
        '夾在「' + items[k - 1] + '」和「' + items[k + 1] + '」中間的是「' + items[k] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, '觀察下圖，排在 5 個物品【正中間】的是哪一個？',
        items[2], [items[1], items[3], items[0]],
        '5 個物品的正中間是第 3 個，即「' + items[2] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, '觀察下圖，由【左】數起，第 ' + n + ' 個是哪一個？',
        items[n - 1], wr,
        '由左至右順序數到第 ' + n + ' 格，是「' + items[n - 1] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, '觀察下圖，由【右】數起，第 ' + n + ' 個是哪一個？',
        items[idx], wr,
        '由右邊開始向左數第 ' + n + ' 格，是「' + items[idx] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['故事書', '數學書', '圖畫書'], ['公仔', '積木', '足球']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, '玩具架共有三層：「' + books[0] + '」放在「' + books[1] + '」的上面，「' + books[2] + '」放在「' + books[1] + '」的下面。放在【' + (askTop ? '最上面' : '最下面') + '】的是什麼？',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], '一樣高'],
        '由上至下順序為：' + books[0] + '、' + books[1] + '、' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, '排隊買車票時，' + ps[0] + '排在' + ps[1] + '的前面，' + ps[2] + '排在' + ps[1] + '的後面。誰排在【' + (askFront ? '最前面' : '最後面') + '】？',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], '不能確定'],
        '由前至後次序為：' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' 個'; });
      return H.mkQ(1, '觀察下圖，「' + items[k] + '」的【左邊】共有多少個物品？',
        k + ' 個', wr,
        '數「' + items[k] + '」左面的全部格子（不包括自己），共有 ' + k + ' 個。',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' 個'; });
      return H.mkQ(1, '觀察下圖，「' + items[k] + '」的【右邊】共有多少個物品？',
        ans + ' 個', wr,
        '數「' + items[k] + '」右面的全部格子（不包括自己），共有 ' + ans + ' 個。',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, '細心看清方向：觀察下圖，從【右邊】數起第 ' + n + ' 個是哪一個？',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        '必須從右端「' + items[4] + '」當第 1 個向左數，第 ' + n + ' 個是「' + items[rightIdx] + '」（勿誤從左邊數成「' + items[leftTrap] + '」！）。',
        { mode: 'mc', trap: '看漏「由右數起」而習慣從左數', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, '細心審題！觀察下圖，「' + items[k] + '」緊貼在哪一個物品的【左邊】？',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '「' + items[k] + '」在「' + items[ansIdx] + '」的左邊（小心不是問「' + items[k] + '」的左邊是誰！）。',
        { mode: 'mc', trap: '逆向句「A 在誰的左邊」誤當成「A 的左邊是誰」', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, '細心審題！觀察下圖，「' + items[k] + '」緊貼在哪一個物品的【右邊】？',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '「' + items[k] + '」在「' + items[ansIdx] + '」的右邊（小心不是問「' + items[k] + '」的右邊是誰！）。',
        { mode: 'mc', trap: '逆向句「A 在誰的右邊」誤當成「A 的右邊是誰」', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, '同學排隊上校巴，' + name + '前面有 ' + a + ' 人，後面有 ' + b + ' 人。這條隊【共有】多少人？',
        tot + ' 人', [(a + b) + ' 人', (tot + 1) + ' 人', (a + b - 1) + ' 人'],
        '前面 ' + a + ' 人 ＋ ' + name + '自己 1 人 ＋ 後面 ' + b + ' 人 ＝ ' + tot + ' 人（切勿漏算自己！）。',
        { mode: 'fill', trap: '排隊計總數漏算主角自己' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, '同學排隊領獎，從前面數起，' + name + '排第 ' + n + ' 個。' + name + '的【前面】有多少位同學？',
        ans + ' 位', [n + ' 位', (n + 1) + ' 位', (ans - 1) + ' 位'],
        '排第 ' + n + ' 個表示連自己在內有 ' + n + ' 人，所以前面有 ' + n + ' － 1 ＝ ' + ans + ' 位同學！',
        { mode: 'fill', trap: '混淆「第幾個」與「前面有幾人」' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + '原本在 ' + startF + ' 樓，乘升降機向上走了 ' + up + ' 層，現在到達幾樓？',
        endF + ' 樓', [(endF - 1) + ' 樓', (endF + 1) + ' 樓', Math.abs(startF - up) + ' 樓'],
        '由 ' + startF + ' 樓向上走 ' + up + ' 層：' + startF + ' ＋ ' + up + ' ＝ ' + endF + ' 樓。',
        { mode: 'fill', trap: '樓層加減混淆或漏算層數' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, '一排小朋友拍大合照，由左數起' + name + '排第 ' + a + ' 個，由右數起' + name + '排第 ' + b + ' 個。這排【共有】多少位小朋友？',
        tot + ' 位', [(a + b) + ' 位', (a + b + 1) + ' 位', (tot - 1) + ' 位'],
        name + '被左右兩次都數了一遍，要減去重複的 1 次：' + a + ' ＋ ' + b + ' － 1 ＝ ' + tot + ' 位！',
        { mode: 'fill', trap: '高階排隊問題：重複計算主角兩次未減 1' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? '右手' : '左手';
      var opp = hand === '右手' ? '左邊' : '右邊';
      var same = hand === '右手' ? '右邊' : '左邊';
      return H.mkQ(3, '陳老師【面向】全班同學站着做早操。老師舉起自己的【' + hand + '】，從坐着的同學望過去，老師舉起的手在同學的哪一邊？',
        opp, [same, '前面', '後面'],
        '當兩個人【面對面】時，左右方向會完全相反：老師的' + hand + '會在同學的' + opp + '！',
        { mode: 'mc', trap: '高階空間相對性：忘記面對面時左右相反' });
    }
  ];
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {};
  root.LM_MATH_BANKS_BY_LANG['zh-HK'] = root.LM_MATH_BANKS_BY_LANG['zh-HK'] || {};
  root.LM_MATH_BANKS_BY_LANG['zh-HK']['P1'] = root.LM_MATH_BANKS['P1'];
})(typeof window !== 'undefined' ? window : globalThis);
