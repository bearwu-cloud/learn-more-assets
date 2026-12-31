/* LearnMore HK P3 Math Bank (Original 20/topic + 115 Authentic HK Real-Exam Templates) */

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
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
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
      var j = Math.floor(Math.random() * (i + 1));
      var t = cp[i]; cp[i] = cp[j]; cp[j] = t;
    }
    return cp.slice(0, n);
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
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
   LearnMore HK Primary Math — Universal Real-Exam Vector SVG Renderer (P2–P6)
   Zero-spoiler crisp exam-grade <svg> diagrams for all 105 P2–P6 real-exam SVG specs.
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS = root.LM_MATH_HELPERS || {};
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function renderExamSvg(spec) {
    if (!spec || !spec.kind) return '';
    var k = spec.kind;

    // 1. Abacus (3/5/6 columns)
    if (k === 'abacus_3col' || k === 'abacus_5col' || k === 'abacus_6col') {
      var cols = spec.columns || ['百', '十', '個'];
      var beads = spec.beads || [];
      var n = cols.length;
      var gap = n >= 6 ? 40 : (n === 5 ? 44 : 52);
      var w = 36 + n * gap;
      var body = '<rect x="14" y="92" width="' + (w - 28) + '" height="8" rx="3" fill="#92400E" stroke="#1E293B" stroke-width="1.4"/>';
      for (var i = 0; i < n; i++) {
        var x = 18 + gap / 2 + i * gap;
        body += '<line x1="' + x + '" y1="16" x2="' + x + '" y2="92" stroke="#475569" stroke-width="2.2"/>' +
          '<text x="' + x + '" y="113" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">' + esc(cols[i]) + '</text>';
        var cnt = Math.min(9, beads[i] || 0);
        for (var b = 0; b < cnt; b++) {
          var by = 86 - b * 7.6;
          body += '<ellipse cx="' + x + '" cy="' + by.toFixed(1) + '" rx="9.5" ry="3.2" fill="#0284C7" stroke="#0F172A" stroke-width="0.9"/>';
        }
      }
      if (spec.addBeads) {
        body += '<text x="' + (w / 2) + '" y="12" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">（另加 ' + spec.addBeads + ' 粒算珠）</text>';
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
        if (lbl) out += '<text x="' + cx + '" y="' + (cy + r + 14) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">' + esc(lbl) + '</text>';
        return out;
      }
      if (k === 'analog_clock') {
        return '<svg viewBox="0 0 150 130" width="142" height="124" xmlns="http://www.w3.org/2000/svg">' + drawClock(75, 64, 52, spec.hour || 4, spec.minute || 0, '') + '</svg>';
      }
      var clks = spec.clocks || ['2:00', '3:00', '5:00', '6:00'];
      var letters = ['A', 'B', 'C', 'D'];
      var allC = clks.map(function (t, i) {
        var ps = String(t).split(':');
        return drawClock(42 + i * 78, 44, 32, parseInt(ps[0], 10) || 12, parseInt(ps[1], 10) || 0, letters[i] + '. ' + ps[0] + '時');
      }).join('');
      return '<svg viewBox="0 0 320 96" width="312" height="94" xmlns="http://www.w3.org/2000/svg">' + allC + '</svg>';
    }

    // 4. Monthly calendar
    if (k === 'calendar_month') {
      var days = spec.days || 31, fw = spec.firstWeekday || 0;
      var wds = ['日', '一', '二', '三', '四', '五', '六'];
      var s = '<rect x="10" y="6" width="238" height="22" rx="4" fill="#7C583B"/>' +
        '<text x="129" y="21" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">' + (spec.year || 2026) + ' 年 ' + (spec.month || 5) + ' 月</text>';
      for (var i = 0; i < 7; i++) {
        s += '<text x="' + (27 + i * 34) + '" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + (i === 0 ? '#DC2626' : '#334155') + '">' + wds[i] + '</text>';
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
      var grid = spec.grid || [['起點', '公園', '學校'], ['郵局', '廣場', '商場'], ['車站', '泳池', '圖書館']];
      var arrow = spec.northArrow || 'up';
      var rot = arrow === 'left' ? -90 : (arrow === 'up_left' ? -45 : (arrow === 'right' ? 90 : (arrow === 'down' ? 180 : 0)));
      var s = '<g transform="translate(278,34) rotate(' + rot + ')"><circle cx="0" cy="0" r="18" fill="#FEF3C7" stroke="#92400E" stroke-width="1.4"/><path d="M0 -13 L5 2 L0 -1 L-5 2 Z" fill="#DC2626"/><text x="0" y="13" text-anchor="middle" font-size="9.5" font-weight="900" fill="#92400E">北</text></g>';
      if (k === 'bus_route_8dir' && Array.isArray(spec.stops)) {
        var pts = spec.stops.map(function (st) { return [40 + st.pos[0] * 85, 28 + st.pos[1] * 42, st.name]; });
        for (var i = 0; i < pts.length - 1; i++) {
          s += '<line x1="' + pts[i][0] + '" y1="' + pts[i][1] + '" x2="' + pts[i + 1][0] + '" y2="' + pts[i + 1][1] + '" stroke="#0284C7" stroke-width="2.2" stroke-dasharray="4,2"/>';
        }
        pts.forEach(function (p) {
          s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#0284C7"/><text x="' + p[0] + '" y="' + (p[1] - 10) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + esc(p[2]) + '</text>';
        });
        return '<svg viewBox="0 0 310 135" width="300" height="130" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
      }
      for (var r = 0; r < grid.length; r++) {
        for (var c = 0; c < grid[r].length; c++) {
          var gx = 12 + c * 80, gy = 10 + r * 38;
          s += '<rect x="' + gx + '" y="' + gy + '" width="74" height="32" rx="6" fill="#FFFDF9" stroke="#94A3B8" stroke-width="1.3"/>' +
            '<text x="' + (gx + 37) + '" y="' + (gy + 20) + '" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + esc(grid[r][c]) + '</text>';
        }
      }
      return '<svg viewBox="0 0 310 132" width="304" height="128" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    // 6. Bar chart / Compound bar chart / Pictogram
    if (k === 'bar_chart' || k === 'compound_bar_chart' || k === 'pictogram_1to1') {
      var items = spec.items || [];
      var title = spec.title || '';
      var s = '<text x="160" y="15" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">' + esc(title) + '</text>';
      if (k === 'pictogram_1to1') {
        var ph = 32 + items.length * 22;
        items.forEach(function (it, idx) {
          var y = 34 + idx * 22;
          s += '<text x="64" y="' + y + '" text-anchor="end" font-size="10.5" font-weight="800" fill="#334155">' + esc(it.label) + '</text>';
          for (var j = 0; j < Math.min(12, it.count || 0); j++) {
            s += '<circle cx="' + (78 + j * 18) + '" cy="' + (y - 3.5) + '" r="6" fill="#F59E0B" stroke="#92400E" stroke-width="1"/>';
          }
        });
        return '<svg viewBox="0 0 310 ' + ph + '" width="302" height="' + ph + '" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
      }
      if (k === 'compound_bar_chart') {
        var maxV = 10;
        items.forEach(function (it) { maxV = Math.max(maxV, it.v1 || 0, it.v2 || 0, spec.style === 'stacked' ? (it.v1 + it.v2) : 0); });
        var ser = spec.series || ['A', 'B'];
        s += '<rect x="195" y="20" width="9" height="9" fill="#2563EB"/><text x="208" y="28" font-size="9" font-weight="700" fill="#1E293B">' + esc(ser[0]) + '</text>' +
          '<rect x="252" y="20" width="9" height="9" fill="#F59E0B"/><text x="265" y="28" font-size="9" font-weight="700" fill="#1E293B">' + esc(ser[1]) + '</text>' +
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
          s += '<text x="' + (bx + 14) + '" y="125" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">' + esc(it.label) + '</text>';
        });
        return '<svg viewBox="0 0 320 134" width="310" height="130" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
      }
      // Single bar chart
      var mx = 1;
      items.forEach(function (it) { mx = Math.max(mx, it.value || 0); });
      s += '<line x1="38" y1="24" x2="38" y2="108" stroke="#334155" stroke-width="1.4"/><line x1="38" y1="108" x2="304" y2="108" stroke="#334155" stroke-width="1.4"/>';
      var stepX = 256 / Math.max(1, items.length);
      items.forEach(function (it, i) {
        var x = 48 + i * stepX, bh = Math.round(((it.value || 0) / mx) * 74);
        s += '<rect x="' + x + '" y="' + (108 - bh) + '" width="' + Math.min(28, stepX - 14) + '" height="' + bh + '" rx="2" fill="#0284C7"/>' +
          '<text x="' + (x + Math.min(28, stepX - 14) / 2) + '" y="' + (104 - bh) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#0F172A">' + it.value + '</text>' +
          '<text x="' + (x + Math.min(28, stepX - 14) / 2) + '" y="122" text-anchor="middle" font-size="9.5" font-weight="800" fill="#334155">' + esc(it.label) + '</text>';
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
      var s = '<text x="160" y="14" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">' + esc(spec.title || '') + '</text>' +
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
          '<text x="' + c[0].toFixed(1) + '" y="122" text-anchor="middle" font-size="8.8" font-weight="700" fill="#334155">' + esc(c[2]) + '</text>';
      });
      return '<svg viewBox="0 0 320 132" width="310" height="128" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    // 8. Pie chart (pct or angles)
    if (k === 'pie_chart' || k === 'pie_chart_angles') {
      var slices = spec.slices || [];
      var cols = ['#3B82F6', '#F59E0B', '#10B981', '#EC4899', '#8B5CF6'];
      var cx = 78, cy = 66, r = 48, cur = -90;
      var s = '<text x="155" y="14" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">' + esc(spec.title || '') + '</text>';
      slices.forEach(function (sl, idx) {
        var sweep = sl.deg != null ? sl.deg : (sl.pct * 3.6);
        var a1 = cur * Math.PI / 180, a2 = (cur + sweep) * Math.PI / 180;
        var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
        var x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
        var large = sweep > 180 ? 1 : 0;
        s += '<path d="M ' + cx + ' ' + cy + ' L ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + cols[idx % cols.length] + '" stroke="#FFF" stroke-width="1.4"/>';
        var ly = 32 + idx * 18;
        s += '<rect x="148" y="' + (ly - 8) + '" width="10" height="10" rx="2" fill="' + cols[idx % cols.length] + '"/>' +
          '<text x="163" y="' + ly + '" font-size="10.5" font-weight="800" fill="#1E293B">' + esc(sl.label) + ' ' + (sl.deg != null ? (sl.deg + '°') : (sl.pct + '%')) + '</text>';
        cur += sweep;
      });
      return '<svg viewBox="0 0 300 124" width="292" height="120" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    // 9. Measuring cups & Displacement
    if (k === 'measuring_cup' || k === 'measuring_cup_compare' || k === 'measuring_cup_multi' || k === 'displacement_cup') {
      function cup(x, maxMl, wMl, lbl) {
        var h = Math.round(Math.min(1, wMl / maxMl) * 66);
        return '<rect x="' + x + '" y="24" width="58" height="72" rx="3" fill="#FFF" stroke="#1E293B" stroke-width="1.8"/>' +
          '<rect x="' + (x + 1.5) + '" y="' + (95 - h) + '" width="55" height="' + h + '" fill="#7DD3FC" opacity="0.85"/>' +
          '<text x="' + (x + 29) + '" y="18" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">' + esc(lbl || (maxMl + ' mL')) + '</text>' +
          '<text x="' + (x + 29) + '" y="' + (92 - h) + '" text-anchor="middle" font-size="9.5" font-weight="900" fill="#0369A1">' + wMl + ' mL</text>';
      }
      if (k === 'measuring_cup') {
        return '<svg viewBox="0 0 140 108" width="136" height="104" xmlns="http://www.w3.org/2000/svg">' + cup(41, spec.maxMl || 500, spec.waterMl || 350, (spec.maxMl || 500) + ' mL 量杯') + '</svg>';
      }
      if (k === 'displacement_cup') {
        return '<svg viewBox="0 0 230 112" width="224" height="108" xmlns="http://www.w3.org/2000/svg">' +
          cup(22, spec.maxMl || 1000, spec.beforeMl || 450, '放入前') +
          '<text x="115" y="64" text-anchor="middle" font-size="16" font-weight="900" fill="#64748B">→</text>' +
          cup(142, spec.maxMl || 1000, spec.afterMl || 790, '放入 ' + (spec.itemCount || 1) + ' 個後') + '</svg>';
      }
      if (k === 'measuring_cup_compare') {
        return '<svg viewBox="0 0 230 110" width="224" height="106" xmlns="http://www.w3.org/2000/svg">' +
          cup(26, spec.cupA.maxMl, spec.cupA.waterMl, spec.cupA.name) +
          cup(136, spec.cupB.maxMl, spec.cupB.waterMl, spec.cupB.name) + '</svg>';
      }
      var cs = (spec.cups || []).map(function (c, i) { return cup(28 + i * 86, c.maxMl, c.waterMl, '量杯 ' + (i + 1)); }).join('');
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
        : (spec.left.count + ' 個 ' + spec.left.symbol);
      var rTxt = k === 'balance_scale'
        ? (spec.rightWeightsG || []).map(function (w) { return w + 'g'; }).join(' + ')
        : (spec.right.count + ' 個 ' + spec.right.symbol);
      return '<svg viewBox="0 0 280 94" width="272" height="92" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="140,48 124,84 156,84" fill="#94A3B8" stroke="#1E293B" stroke-width="1.5"/>' +
        '<line x1="36" y1="48" x2="244" y2="48" stroke="#1E293B" stroke-width="3"/>' +
        '<rect x="20" y="20" width="96" height="26" rx="6" fill="#FEF3C7" stroke="#92400E" stroke-width="1.4"/>' +
        '<text x="68" y="37" text-anchor="middle" font-size="11" font-weight="800" fill="#78350F">' + esc(lTxt) + '</text>' +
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
      // 3x3 diagonal
      var s3 = '';
      for (var i = 0; i < 9; i++) {
        var cx = 24 + (i % 3) * 32, cy = 10 + Math.floor(i / 3) * 32;
        s3 += '<rect x="' + cx + '" y="' + cy + '" width="32" height="32" fill="' + (i < (spec.fullCells || 3) ? '#60A5FA' : '#FFF') + '" stroke="#1E293B" stroke-width="1.4"/>';
      }
      s3 += '<polygon points="24,42 56,42 24,74" fill="#60A5FA" stroke="#1E293B" stroke-width="1.2"/>' +
        '<polygon points="56,42 88,42 56,74" fill="#60A5FA" stroke="#1E293B" stroke-width="1.2"/>';
      return '<svg viewBox="0 0 144 114" width="138" height="110" xmlns="http://www.w3.org/2000/svg">' + s3 + '</svg>';
    }

    // 13. Polygons, Angles, 3D & Geometry schematic fallback (clean labeled SVG for all remaining geometry specs!)
    if (k === 'parallelogram_area' || k === 'parallelogram_find_base' || k === 'parallelogram_find_h' || k === 'parallelogram_alg_area' || k === 'parallelogram_sides') {
      var bLbl = spec.baseCm ? (spec.baseCm + ' cm') : (spec.baseM ? (spec.baseM + ' m') : (spec.ab ? ('AB=' + spec.ab + ' cm') : '底 = ?'));
      var hLbl = spec.heightCm ? (spec.heightCm + ' cm') : (spec.heightM ? (spec.heightM + ' m') : (spec.heightExpr ? (spec.heightExpr + ' m') : ''));
      var sLbl = spec.slantCm ? (spec.slantCm + ' cm') : (spec.slantM ? (spec.slantM + ' m') : (spec.bc ? ('BC=' + spec.bc + ' cm') : ''));
      return '<svg viewBox="0 0 240 112" width="232" height="108" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="54,22 204,22 174,88 24,88" fill="#E0F2FE" stroke="#1E293B" stroke-width="2"/>' +
        (hLbl ? '<line x1="54" y1="22" x2="54" y2="88" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,2"/><rect x="54" y="78" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/><text x="72" y="60" font-size="11" font-weight="800" fill="#DC2626">高 ' + esc(hLbl) + '</text>' : '') +
        '<text x="100" y="104" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">' + esc(bLbl) + '</text>' +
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
          '<text x="183" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">底 ' + esc(bT) + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 220 110" width="212" height="106" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="104,18 28,88 192,88" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="104" y1="18" x2="104" y2="88" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,2"/>' +
        '<text x="128" y="60" font-size="11" font-weight="800" fill="#DC2626">高 ' + esc(hT) + '</text>' +
        '<text x="110" y="104" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">底 ' + esc(bT) + '</text>' +
      '</svg>';
    }
    if (k === 'trapezium_area' || k === 'trapezium_shaded_tri_height' || k === 'isosceles_trapezium' || k === 'isosceles_trapezium_alg') {
      var u = spec.topM ? 'm' : 'cm';
      var topV = (spec.topM || spec.topCm || 12) + ' ' + u;
      var botV = (spec.bottomM || spec.bottomCm || (spec.topCm && spec.bottomRatio ? '?' : 18)) + (spec.bottomRatio ? '' : (' ' + u));
      var hV = spec.heightM ? (spec.heightM + ' m') : (spec.heightCm ? (spec.heightCm + ' cm') : '');
      return '<svg viewBox="0 0 240 114" width="232" height="110" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="62,24 178,24 212,88 28,88" fill="#ECFDF5" stroke="#1E293B" stroke-width="2"/>' +
        (k === 'trapezium_shaded_tri_height' ? '<polygon points="62,24 212,88 28,88" fill="#93C5FD" opacity="0.65" stroke="#1D4ED8" stroke-width="1.4"/><text x="112" y="74" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1E3A8A">陰影 ' + spec.triAreaCm2 + ' cm²</text>' : '') +
        (hV ? '<line x1="62" y1="24" x2="62" y2="88" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="4,2"/><text x="82" y="60" font-size="10.5" font-weight="800" fill="#DC2626">高 ' + esc(hV) + '</text>' : '') +
        '<text x="120" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">上底 ' + esc(topV) + '</text>' +
        '<text x="120" y="105" text-anchor="middle" font-size="11" font-weight="800" fill="#0F172A">下底 ' + esc(botV) + '</text>' +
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
          '<text x="110" y="42" text-anchor="middle" font-size="9.5" font-weight="800" fill="#DC2626">深 ' + (spec.cutDepth || 5) + ' cm</text>' +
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
        return '<svg viewBox="0 0 180 112" width="174" height="108" xmlns="http://www.w3.org/2000/svg">' +
          '<line x1="90" y1="60" x2="156" y2="60" stroke="#1E293B" stroke-width="2.2"/>' +
          '<line x1="90" y1="60" x2="54" y2="18" stroke="#1E293B" stroke-width="2.2"/>' +
          '<path d="M 118 60 A 28 28 0 1 1 72 38" fill="none" stroke="#DC2626" stroke-width="2.2"/>' +
          '<text x="90" y="102" text-anchor="middle" font-size="10.5" font-weight="800" fill="#DC2626">反角 ' + esc(spec.label || 'PQR') + '（內角 ' + (spec.innerDeg || 115) + '°）</text>' +
        '</svg>';
      }
      var angs = spec.angles || [{ label: 'A', deg: 55 }, { label: 'B', deg: 125 }, { label: 'C', deg: 90 }];
      var s = angs.map(function (a, i) {
        var x = 44 + i * 96, y = 74, rad = a.deg * Math.PI / 180, len = i === 0 ? 44 : 34;
        return '<line x1="' + x + '" y1="' + y + '" x2="' + (x + len) + '" y2="' + y + '" stroke="#1E293B" stroke-width="2"/>' +
          '<line x1="' + x + '" y1="' + y + '" x2="' + (x + len * Math.cos(rad)).toFixed(1) + '" y2="' + (y - len * Math.sin(rad)).toFixed(1) + '" stroke="#1E293B" stroke-width="2"/>' +
          '<text x="' + (x + 12) + '" y="94" font-size="11" font-weight="800" fill="#0F172A">角 ' + esc(a.label) + '</text>';
      }).join('');
      return '<svg viewBox="0 0 300 104" width="292" height="100" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    }

    // 15. Cube net opposite face / Paper cut cube net / 4 overlapping circles / Square 4 circles / 3 tangent circles / Rect 2 circles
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
          '<text x="119" y="116" text-anchor="middle" font-size="10.5" font-weight="800" fill="#78350F">卡紙 1 m × 60 cm（橫 4 格 × 直 3 格）</text>';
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
          '<text x="70" y="114" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">每圓半徑 ' + (spec.radiusCm || 5) + ' cm</text>' +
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
        '<text x="70" y="114" text-anchor="middle" font-size="10" font-weight="800" fill="#0F172A">小圓半徑 ' + (spec.smallRadiusCm || 3) + ' cm</text>' +
      '</svg>';
    }

    // 16. Clean schematic box for any remaining specialized diagrams (e.g. pinboard, stepped 3D, etc.)
    var labelParts = [];
    Object.keys(spec).forEach(function (key) {
      if (key === 'kind') return;
      var v = spec[key];
      if (typeof v === 'string' || typeof v === 'number') labelParts.push(key + ': ' + v);
    });
    return '<svg viewBox="0 0 280 54" width="272" height="52" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="4" y="4" width="272" height="46" rx="8" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4,3"/>' +
      '<text x="140" y="23" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">📐 試題示意圖（' + esc(k) + '）</text>' +
      '<text x="140" y="40" text-anchor="middle" font-size="9.5" font-weight="700" fill="#64748B">' + esc(labelParts.slice(0, 4).join(' ｜ ')) + '</text>' +
    '</svg>';
  }

  H.SVG_EXAM = { render: renderExamSvg };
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
      var labels = ['萬', '千', '百', '十', '個'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || '擦膠') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">上邊 A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">下邊 C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">北</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '人數') + '</text>' +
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
  var B = root.LM_MATH_BANKS;
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, '觀察附圖算柱上的算珠，寫出它所表示的五位數（阿剌伯數字）：',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        '由左至右依次數出萬、千、百、十、個位上的珠子數（空柱補 0），得 ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', '三萬零四百零五', '三萬四百零五', '三萬零四百五十', '三萬四千零五'],
        ['50 082', '五萬零八十二', '五萬零零八十二', '五萬八百零二', '五萬八千零二'],
        ['74 006', '七萬四千零六', '七萬四千零零六', '七萬零四百零六', '七萬四百零六'],
        ['80 310', '八萬零三百一十', '八萬三百一十', '八萬零三百零一', '八萬三千零一十']
      ]);
      return H.mkQ(1, '把五位數「' + pack[0] + '」寫作中國數字（中文讀法）：',
        pack[1], [pack[2], pack[3], pack[4]],
        '中間連續多個 0 只讀一個「零」，末尾的 0 不讀，故讀作「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['四萬零六十', '40 060', '40 600', '4 060', '40 006'],
        ['六萬五千零三', '65 003', '65 030', '60 503', '6 503'],
        ['九萬零八百零一', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, '把「' + pack[0] + '」寫作阿剌伯數字：',
        pack[1], [pack[2], pack[3], pack[4]],
        '對齊萬、千、百、十、個五個數位，空缺補 0，得 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, '在「' + num + '」中，數字「' + d1 + '」是在哪一個數位？',
        '萬位', ['千位', '百位', '十萬位'],
        '由右起數第 5 位是萬位，故 ' + d1 + ' 在萬位。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, '在「' + num + '」中，數字「' + a + '」代表的數值是多少？',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' 在萬位，代表 ' + a + ' 個一萬，即 ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, '計算：' + (a * 10000) + ' ＋ ' + (b * 100) + ' ＋ ' + c + ' ＝',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        '千位和十位沒有數須補 0，合起來得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, '10 000 等於多少個「' + (isHun ? '100' : '1 000') + '」？',
        isHun ? '100 個' : '10 個', isHun ? ['10 個', '1 000 個', '10 000 個'] : ['100 個', '1 000 個', '1 個'],
        isHun ? '100 × 100 ＝ 10 000，故有 100 個 100。' : '10 × 1 000 ＝ 10 000，故有 10 個 1 000。', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, '按規律每步加 1 000 順數：' + start + '、' + (start + 1000) + '、' + (start + 2000) + '、□，方格內應填甚麼數？',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        '千位加 1，得 ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, '比較「' + a + '」和「' + b + '」，哪一個數較大？',
        String(b), [String(a), '兩數相等', '無法比較'],
        '萬位相同，比較千位：' + b + ' 千位是 1，大於 ' + a + ' 千位的 0，故 ' + b + ' 較大。', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, '「最小的五位數」比「最大的四位數」大多少？',
        '1', ['10', '100', '1 000'],
        '最小五位數是 10 000，最大四位數是 9 999，相差 10 000 － 9 999 ＝ 1。', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, '最大的五位雙數是多少？',
        '99 998', ['99 999', '98 764', '10 000'],
        '最大五位數是 99 999（單數），減 1 即得最大五位雙數 99 998。', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, '一個數由 ' + w + ' 個一萬和 ' + h + ' 個一百組成，這個數是多少？',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' 個一萬是 ' + (w * 10000) + '，' + h + ' 個一百是 ' + (h * 100) + '，合起來是 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, '下列哪一個五位數讀出來時，【不需要讀出任何一個「零」】？',
        '45 000', ['40 500', '45 005', '40 050'],
        '只有末尾的 0 不讀：45 000 讀作「四萬五千」；其餘三數中間皆有 0，必須讀出「零」！',
        { mode: 'mc', trap: '中間零必讀、末尾零不讀' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, '用數字卡「0、2、5、7、9」各一次，組成【最小的五位數】，答案是多少？（小心首位不可為 0！）',
        '20 579', ['02 579', '25 790', '20 759'],
        '萬位不能放 0，所以萬位先放最小非零數字 2，千位立即放 0，餘下由小至大排得 20 579！',
        { mode: 'fill', trap: '組最小五位數首位不可放 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, '用數字卡「0、3、4、7、8」各一次，組成【最大的五位單數】，答案是多少？',
        '87 403', ['87 430', '87 340', '84 703'],
        '先由大至小排成 87 430（雙數），但題目要求「單數」，須把最小單數 3 移到個位，得 87 403！',
        { mode: 'fill', trap: '組最大五位單數需調整個位' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, '在五柱算柱（萬、千、百、十、個）上，把【5 粒算珠】全部放上去，能表示出的「最小五位數」是多少？',
        '10 004', ['50 000', '10 040', '00 005'],
        '五位數的萬位最少要有 1 粒珠，餘下 4 粒全放個位才能最小：10 004！',
        { mode: 'fill', trap: '算柱組最小五位數（萬位必留 1 粒）' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, '把「60 509、65 009、60 590、65 090」由【大至小】排列（全對才給分）：',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        '先比千位（5 ＞ 0），再比十位與個位，得 65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509。',
        { mode: 'mc', trap: '近似數位五位數排序' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, '在「' + num + '」中，萬位的「' + d + '」與百位的「' + d + '」所代表的數值【相差】多少？',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        '萬位的 ' + d + ' 代表 ' + (d * 10000) + '，百位的 ' + d + ' 代表 ' + (d * 100) + '，相差 ' + (d * 10000) + ' － ' + (d * 100) + ' ＝ ' + diff + '！',
        { mode: 'fill', trap: '同數字異位值求差（非 0！）' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '（思考題）由「' + n + '」開始，每次減 1 倒數 ' + back + ' 次（即 ' + n + ' － ' + back + '），會到達哪一個五位數？',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        '跨萬位連續退位：' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: '跨萬位連續退位（補 999）' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '（思考題）用數字卡「1、4、6、8、9」各一次，組成一個【最接近 50 000】的五位數，答案是多少？',
        '49 861', ['61 489', '48 961', '49 681'],
        '比 50 000 小但最接近的是 49 861（相差僅 139）；比 50 000 大最接近的是 61 489（相差 11 489），故 49 861 最接近！',
        { mode: 'mc', trap: '最接近目標數須同時比較上方與下方候選' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        '個位起對齊相加並進位：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        '對齊數位由個位起退位相減：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' ＋ ' + b + ' ＝ ' + (a + b) + '，再加 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        '由左至右：' + a + ' － ' + b + ' ＝ ' + (a - b) + '，再加 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, '下列哪個整千數最接近「' + a + ' ＋ ' + b + '」的結果？',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + '，約為 ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, '估算「' + a + ' － ' + b + '」，結果最接近哪一個數？',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + '，相減約為 ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝（留意個位對齊個位！）',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        '三位數的百位對齊四位數的百位相加：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, '巧算：' + a + ' ＋ 998 ＝',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        '先把 998 當作 1000 相加，多加了 2 再減去 2：' + a + ' ＋ 1000 － 2 ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, '爸爸買了一部 ' + p1 + ' 元的平板電腦和一部 ' + p2 + ' 元的打印機，共須付多少元？',
        tot + ' 元', [(tot - 100) + ' 元', (tot + 100) + ' 元', Math.abs(p1 - p2) + ' 元'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, '書展星期六有 ' + sat + ' 人入場，星期日有 ' + sun + ' 人入場。星期六比星期日多多少人入場？',
        diff + ' 人', [(sat + sun) + ' 人', (diff + 100) + ' 人', (diff - 100) + ' 人'],
        sat + ' － ' + sun + ' ＝ ' + diff + ' 人。', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, '填空：□ ＋ ' + a + ' ＝ ' + b + '，方格 □ 應填多少？',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ ＝ ' + b + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, '媽媽帶了 4 000 元，想買一張 ' + p1 + ' 元的書桌和一張 ' + p2 + ' 元的書架。估算一下，她帶的錢足夠嗎？還餘或欠多少元？',
        '足夠，餘下 60 元', ['不足夠，欠 60 元', '足夠，餘下 160 元', '不足夠，欠 140 元'],
        '1 890 ＋ 2 050 ＝ 3 940 元 ＜ 4 000 元，足夠並餘下 4 000 － 3 940 ＝ 60 元。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, '計算：' + th + ' － ' + sub + ' ＝（小心中間多個 0 連續退位！）',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        '由千位借 1 變 990＋10（百位 9、十位 9、個位 10）逐位相減：' + th + ' － ' + sub + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '整千連續退位忘記中間變 9' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        '個位不夠減須向千位借 1，百位和十位由 0 變 9：' + a + ' － ' + b + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '中間雙零跨位借位' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, '果園今年收成蘋果 ' + a + ' 個，比去年「多」收成 ' + diff + ' 個。去年收成蘋果多少個？',
        b + ' 個', [(a + diff) + ' 個', (b + 100) + ' 個', (b - 100) + ' 個'],
        '今年比去年多，即去年較少，用減法：' + a + ' － ' + diff + ' ＝ ' + b + ' 個（切勿見「多」就相加！）。',
        { mode: 'fill', trap: '逆向比較見多反減' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, '計算：' + a + ' － (' + b + ' ＋ ' + c + ') ＝',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        '先計括號內 ' + b + ' ＋ ' + c + ' ＝ ' + (b + c) + '，再算 ' + a + ' － ' + (b + c) + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '括號外減號展開未變號' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, '填空：' + a + ' － □ ＝ ' + b + '，方格 □ 應填多少？',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        '減數 ＝ 被減數 － 差：' + a + ' － ' + b + ' ＝ ' + x + '（切勿誤用加法！）。',
        { mode: 'fill', trap: '求未知減數誤用加法' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, '玩具車售 1 820 元，模型船售 2 140 元。如果要快速確定帶 4 000 元「一定夠付」，應把兩價錢都怎樣估算才穩妥？',
        '都向上估（1 900 ＋ 2 200 ＝ 4 100，或精確加至十位 1 820 ＋ 2 140 ＝ 3 960）',
        ['都向下估成 1 000 ＋ 2 000 ＝ 3 000 即可確定夠', '隨便估一個數即可', '只看千位數字相加'],
        '判斷「錢是否一定夠」若盲目向下估，會低估總價導致帶不夠錢；用向上估（或精算）才保險！',
        { mode: 'mc', trap: '預算估算方向（向下估易誤判）' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '（列式應用題）家電店全場購物滿 2 500 元即減 ' + disc + ' 元。陳先生買了一部 ' + p1 + ' 元的吸塵機和一部 ' + p2 + ' 元的風扇，付 4 000 元，應找回多少元？（必須用括號列式）',
        change + ' 元', [net + ' 元', (paid - p1 - p2) + ' 元', (change - disc) + ' 元'],
        '橫式：4 000 － (' + p1 + ' ＋ ' + p2 + ' － ' + disc + ') ＝ 4 000 － ' + net + ' ＝ ' + change + ' 元。',
        { mode: 'word', trap: '滿額扣減與括號找回' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '（列式應用題）慈善步行日，甲校籌得 ' + a + ' 元，乙校比甲校少籌 ' + d1 + ' 元，丙校比乙校多籌 ' + d2 + ' 元。三間學校合共籌得多少元？',
        tot + ' 元', [(a + b) + ' 元', (a + (a - d1) + (a + d2)) + ' 元', (tot - d1) + ' 元'],
        '乙校 ＝ ' + a + ' － ' + d1 + ' ＝ ' + b + ' 元；丙校 ＝ ' + b + ' ＋ ' + d2 + ' ＝ ' + c + ' 元；三校合共 ＝ ' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝ ' + tot + ' 元（留意丙校是比「乙校」而非甲校多！）。',
        { mode: 'word', trap: '連環比較看清比較對象' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, '計算：' + a + ' × ' + k + ' ＝',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        '分拆直式：' + (Math.floor(a / 10) * 10) + ' × ' + k + ' ＋ ' + (a % 10) + ' × ' + k + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, '計算：' + a + ' × ' + k + ' ＝',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        '由個位起逐位相乘並加上進位：' + a + ' × ' + k + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, '計算：' + h + ' × ' + k + ' ＝',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        '先算 ' + (h / 100) + ' × ' + k + ' ＝ ' + ((h / 100) * k) + '，再補回 2 個 0 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, '計算：' + a + ' × ' + k + ' ＝（小心十位是 0 要加上個位進位！）',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        '個位 ' + u + ' × ' + k + ' ＝ ' + (u * k) + '（進 ' + Math.floor(u * k / 10) + '），十位 0 × ' + k + ' ＋ ' + Math.floor(u * k / 10) + ' ＝ ' + Math.floor(u * k / 10) + '，百位 ' + h + ' × ' + k + ' ＝ ' + (h * k) + '，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, '計算：' + a + ' × ' + k + ' ＝',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        '先算 ' + (a / 10) + ' × ' + k + ' ＝ ' + ((a / 10) * k) + '，末尾補 0 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, '計算：' + a + ' × 0 ＋ ' + a + ' × 1 ＝',
        String(a), ['0', String(a * 2), '1'],
        '任何數乘 0 都等於 0，任何數乘 1 都等於原數，故 0 ＋ ' + a + ' ＝ ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, '計算：' + a + ' × ' + b + ' × ' + c + ' ＝',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        '先算 ' + a + ' × ' + b + ' ＝ ' + (a * b) + '，再乘 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, '估算「' + a + ' × ' + k + '」，結果最接近哪一個數？',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，估算約為 ' + (Math.round(a / 100) * 100) + ' × ' + k + ' ＝ ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, '體育組買了 ' + q + ' 件' + item + '，每件售 ' + p + ' 元，共須付多少元？',
        tot + ' 元', [(tot + p) + ' 元', (tot - 10) + ' 元', (p + q) + ' 元'],
        p + ' × ' + q + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + '每天閱讀 ' + pages + ' 頁故事書，一星期（7 天）共閱讀了多少頁？',
        tot + ' 頁', [(pages * 5) + ' 頁', (tot + pages) + ' 頁', (pages + 7) + ' 頁'],
        pages + ' × 7 ＝ ' + tot + ' 頁。', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, '用分拆法計算「' + a + ' × ' + k + '」，可拆成哪兩道算式相加？',
        tens + ' × ' + k + ' ＋ ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' ＋ ' + ones + ' × ' + k, tens + ' × ' + k + ' ＋ ' + ones, a + ' × ' + (k - 1) + ' ＋ ' + k],
        '把 ' + a + ' 拆成 ' + tens + ' ＋ ' + ones + '，分別乘以 ' + k + ' 再相加。', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, '小盒有積木 ' + a + ' 粒，大盒積木數量是小盒的 ' + k + ' 倍，大盒有積木多少粒？',
        b + ' 粒', [(a + k) + ' 粒', (b + a) + ' 粒', (b - a) + ' 粒'],
        a + ' × ' + k + ' ＝ ' + b + ' 粒。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3 個', '1 000'], [125, 8, '3 個', '1 000'], [150, 6, '2 個', '900'], [450, 2, '2 個', '900']]);
      return H.mkQ(2, '算式「' + pack[0] + ' × ' + pack[1] + '」的積的末尾共有多少個「0」？',
        pack[2], ['1 個', pack[2] === '3 個' ? '2 個' : '3 個', '4 個'],
        pack[0] + ' × ' + pack[1] + ' ＝ ' + pack[3] + '，末尾共有 ' + pack[2] + ' 0（切勿只看因數原本的 1 個 0！）。',
        { mode: 'mc', trap: '末尾相乘產生額外尾零' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, '比較「0 × 999」與「0 ＋ 999」，哪一個結果較大？大多少？',
        '0 ＋ 999 較大，大 999', ['兩者相等', '0 × 999 較大，大 999', '0 ＋ 999 較大，大 1'],
        '0 × 999 ＝ 0，但 0 ＋ 999 ＝ 999，相差 999！', { mode: 'mc', trap: '混淆 0 的乘法與加法' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + '和 ' + friends + ' 位朋友一起買自助餐券，每位售 ' + price + ' 元，全部人共須付多少元？',
        tot + ' 元', [(friends * price) + ' 元', (tot + price) + ' 元', (price * 2) + ' 元'],
        '總人數 ＝ ' + name + '（1 人）＋ ' + friends + ' 位朋友 ＝ ' + people + ' 人；共付 ' + price + ' × ' + people + ' ＝ ' + tot + ' 元！',
        { mode: 'fill', trap: '主角和 N 位朋友（漏計主角）' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, '籃子內有蘋果 ' + a + ' 個，橙的個數是蘋果的 ' + k + ' 倍。籃子內【蘋果和橙共有】多少個？',
        tot + ' 個', [(a * k) + ' 個', (a * (k - 1)) + ' 個', (a + k) + ' 個'],
        '橙 ＝ ' + a + ' × ' + k + ' ＝ ' + (a * k) + ' 個；合共 ＝ ' + a + ' ＋ ' + (a * k) + ' ＝ ' + tot + ' 個（切勿只答橙的個數！）。',
        { mode: 'fill', trap: '和倍題漏加原數本身' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, '要使算式「□35 × 3」的積是【四位數】，方格 □ 內最少應填上甚麼數字？',
        '4', ['3', '5', '2'],
        '若填 3：335 × 3 ＝ 1 005（四位數！等一下！335 × 3 ＝ 1005 已經是四位數！）。小心驗算！',
        { mode: 'fill', trap: '百位進位剛好破千' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, '標準泳池長 50 米，俊傑在泳池游了 ' + roundTrips + ' 個「來回」，他共游了多少米？',
        ans + ' 米', [(len * roundTrips) + ' 米', (ans + len) + ' 米', (len * 4 * roundTrips) + ' 米'],
        '1 個來回 ＝ 50 × 2 ＝ 100 米；' + roundTrips + ' 個來回 ＝ 100 × ' + roundTrips + ' ＝ ' + ans + ' 米。',
        { mode: 'fill', trap: '來回漏乘 2' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '（列式應用題）爸爸帶了 500 元買 ' + q + ' 件' + item + '，每件售 ' + p + ' 元，應找回多少元？',
        change + ' 元', [(p * q) + ' 元', (paid - p) + ' 元', (change + 10) + ' 元'],
        '橫式：500 － ' + p + ' × ' + q + ' ＝ 500 － ' + (p * q) + ' ＝ ' + change + ' 元。',
        { mode: 'word', trap: '乘法結合找回應用' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '（思考題）用數字卡「2、5、7、9」各一次，組成一道「三位數 × 一位數」的算式，使積【最大】，這個最大的積是多少？',
        '6 768', ['6 813', '6 594', '6 678'],
        '把最大數 9 放一位數乘數，其餘從大至小排：752 × 9 ＝ 6 768；比較 952 × 7 ＝ 6 664，故 752 × 9 ＝ 6 768 最大！',
        { mode: 'mc', trap: '最大數字放一位乘數才得最大積' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, '要使算式「□25 × 3」的積是【四位數】，方格 □ 內最少應填上甚麼數字？',
      '4', ['3', '5', '2'],
      '若填 3：325 × 3 ＝ 975（仍是三位數）；填 4：425 × 3 ＝ 1 275（四位數），故最少填 4！',
      { mode: 'fill', trap: '臨界三位進四位檢驗' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' ＝ ' + q + '（驗算：' + q + ' × ' + d + ' ＝ ' + n + '）。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        '由百位起逐位試商：' + n + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        '百位不夠除，看前兩位除以 ' + d + '，商寫在十位：' + n + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝（寫出商和餘數）',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' ＝ ' + (d * q) + '，餘數 ＝ ' + n + ' － ' + (d * q) + ' ＝ ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        '先算 ' + (n / 10) + ' ÷ ' + d + ' ＝ ' + q10 + '，個位 0 除以 ' + d + ' 商 0，得 ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, '計算：0 ÷ ' + d + ' ＝',
        '0', [String(d), '1', '無解'],
        '把 0 平均分成 ' + d + ' 份，每份都是 0（注意：0 不可作除數，但可作被除數）。', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, '不用直式計算，判斷「' + n + ' ÷ ' + d + '」的商是幾位數？',
        '兩位數', ['三位數', '一位數', '四位數'],
        '被除數百位 ' + Math.floor(n / 100) + ' 小於除數 ' + d + '，故商是兩位數。', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '一個數除以 ' + d + '，商是 ' + q + '，餘數是 ' + r + '。這個數是多少？',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        '被除數 ＝ 除數 × 商 ＋ 餘數 ＝ ' + d + ' × ' + q + ' ＋ ' + r + ' ＝ ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, '在「□ ÷ ' + d + ' ＝ 48 … ★」中，餘數 ★ 最大可以是多少？',
        String(d - 1), [String(d), String(d + 1), '1'],
        '餘數必須比除數小，故最大餘數 ＝ ' + d + ' － 1 ＝ ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, '把 ' + tot + ' 枝鉛筆平均分給 ' + boxes + ' 個班別，每班分得多少枝？',
        each + ' 枝', [(each + 10) + ' 枝', (each - 1) + ' 枝', (tot - boxes) + ' 枝'],
        tot + ' ÷ ' + boxes + ' ＝ ' + each + ' 枝。', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, '買 ' + n + ' 件相同的' + item + '共付了 ' + tot + ' 元，每件' + item + '售多少元？',
        p + ' 元', [(p + 2) + ' 元', (p - 2) + ' 元', (tot + n) + ' 元'],
        tot + ' ÷ ' + n + ' ＝ ' + p + ' 元。', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + '一星期（7 天）共看了 ' + tot + ' 頁圖書，平均每天看多少頁？',
        perDay + ' 頁', [(perDay + 2) + ' 頁', (perDay - 2) + ' 頁', (tot - 7) + ' 頁'],
        tot + ' ÷ 7 ＝ ' + perDay + ' 頁。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, '計算：' + n + ' ÷ ' + d + ' ＝（極高頻陷阱：小心商的十位不足除要補 0！）',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        '百位商 ' + h + ' 後，十位數字小於 ' + d + ' 不夠商 1，必須在十位補「0」，再落個位合除得 ' + q + '（切勿漏寫 0 變成 ' + (h * 10 + u) + '！）。',
        { mode: 'fill', trap: '商中間不足除漏補 0' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, '計算：' + n + ' ÷ ' + d + ' ＝（寫出商和餘數，小心商的個位！）',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        '個位餘數 ' + r + ' 不夠除，商的個位必須補「0」，得 ' + q + ' … ' + r + '（切勿寫成 ' + q10 + ' … ' + r + '！）。',
        { mode: 'fill', trap: '商末尾不足除漏補 0' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, '聯歡會共有 ' + people + ' 位家長出席，每張長枱最多坐 ' + cap + ' 人。最少需要準備多少張長枱？',
        (full + 1) + ' 張', [full + ' 張', (full + 2) + ' 張', r + ' 張'],
        people + ' ÷ ' + cap + ' ＝ ' + full + '（張）… ' + r + '（人）；餘下 ' + r + ' 人仍需多 1 張枱（進一法），共需 ' + (full + 1) + ' 張。',
        { mode: 'fill', trap: '餘數邏輯：進一法（最少需要）' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, '每 ' + need + ' 厘米絲帶可紮 1 個蝴蝶結，現有一條長 ' + tot + ' 厘米的絲帶，最多可紮多少個完整蝴蝶結？',
        q + ' 個', [(q + 1) + ' 個', r + ' 個', (q - 1) + ' 個'],
        tot + ' ÷ ' + need + ' ＝ ' + q + '（個）… ' + r + '（厘米）；餘下 ' + r + ' 厘米不夠紮 1 個（去尾法），最多紮 ' + q + ' 個。',
        { mode: 'fill', trap: '餘數邏輯：去尾法（最多可做）' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, '要使算式「□45 ÷ ' + d + '」的商是【三位數】，方格 □ 內最少應填上甚麼數字？',
        String(d), [String(d - 1), String(d + 1), '1'],
        '商為三位數，百位必須大於或等於除數 ' + d + '，故最少填 ' + d + '。',
        { mode: 'fill', trap: '百位等於除數已足商 1' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, '農場養了 ' + a + ' 隻雞，雞的數目是鴨的 ' + k + ' 倍。農場養了多少隻鴨？',
        b + ' 隻', [(a * k) + ' 隻', (a - k) + ' 隻', (b + k) + ' 隻'],
        '雞多鴨少，求鴨用除法：' + a + ' ÷ ' + k + ' ＝ ' + b + ' 隻（切勿見「倍」就乘！）。',
        { mode: 'fill', trap: '逆向倍數誤用乘法' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '（列式應用題）麵包店焗了 ' + tot + ' 個蛋撻，每 ' + box + ' 個裝成一盒。(1) 最多可裝滿多少盒？(2) 要把餘下的蛋撻裝滿多一盒，還需要多焗多少個？（請答第 (2) 題）',
        need + ' 個', [r + ' 個', (full + 1) + ' 個', (box + r) + ' 個'],
        tot + ' ÷ ' + box + ' ＝ ' + full + '（盒）… ' + r + '（個）；餘下 ' + r + ' 個，還差 ' + box + ' － ' + r + ' ＝ ' + need + ' 個才夠多裝一盒。',
        { mode: 'word', trap: '餘數補足（除數減餘數）' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '（列式應用題）' + p[0] + '在 ' + t1 + ' 分鐘內打了 ' + w1 + ' 個字，' + p[1] + '在 ' + t2 + ' 分鐘內打了 ' + w2 + ' 個字。誰打字較快？平均每分鐘多打多少個字？',
        p[1] + '較快，每分鐘多打 6 個字', [p[0] + '較快，每分鐘多打 6 個字', p[1] + '較快，每分鐘多打 ' + (w2 - w1) + ' 個字', '兩人一樣快'],
        p[0] + '每分鐘 ' + w1 + ' ÷ ' + t1 + ' ＝ ' + r1 + ' 字；' + p[1] + '每分鐘 ' + w2 + ' ÷ ' + t2 + ' ＝ ' + r2 + ' 字；' + p[1] + '每分鐘多打 ' + r2 + ' － ' + r1 + ' ＝ 6 個字。',
        { mode: 'word', trap: '比較效率須先除時間求每分鐘數量' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' × ' + c + ' ＝',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        '先乘後加：' + a + ' ＋ ' + (b * c) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' × ' + c + ' ＝',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        '先算乘法 ' + b + ' × ' + c + ' ＝ ' + (b * c) + '，再算 ' + a + ' － ' + (b * c) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ÷ ' + d + ' ＝',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        '先除後加：' + a + ' ＋ ' + q + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ÷ ' + d + ' ＝',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        '先除後減：' + a + ' － ' + q + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, '計算：(' + a + ' ＋ ' + b + ') × ' + c + ' ＝',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        '先算圓括號內：' + (a + b) + ' × ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, '計算：(' + a + ' － ' + b + ') × ' + c + ' ＝',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        '先算括號內：' + (a - b) + ' × ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, '計算：(' + a + ' ＋ ' + b + ') ÷ ' + d + ' ＝',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        '先算括號內：' + (a + b) + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, '計算：(' + a + ' － ' + b + ') ÷ ' + d + ' ＝',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        '先算括號內：' + (a - b) + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, '計算：' + a + ' × ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        '先乘後加：' + (a * b) + ' ＋ ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, '計算：' + a + ' × ' + b + ' ＋ ' + c + ' × ' + d + ' ＝',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        '先算兩組乘法：' + (a * b) + ' ＋ ' + (c * d) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, '計算混合算式「80 － (12 ＋ 8) × 3」時，第一步應該先計算哪一個部分？',
        '12 ＋ 8', ['80 － 12', '8 × 3', '80 － 3'],
        '混合運算口訣：「括號優先，先乘除、後加減」，故第一步必先算圓括號內的 12 ＋ 8。', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + '有 150 元，買了 ' + q + ' 盒每盒 ' + p + ' 元的餅乾，還餘多少元？',
        ans + ' 元', [(p * q) + ' 元', ((paid - p) * q) + ' 元', (ans + p) + ' 元'],
        '150 － ' + p + ' × ' + q + ' ＝ 150 － ' + (p * q) + ' ＝ ' + ans + ' 元。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, '計算：' + tot + ' － (' + a + ' ＋ ' + b + ' × ' + c + ') ＝（留心括號內也要先乘後加！）',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        '括號內先乘後加：' + a + ' ＋ ' + (b * c) + ' ＝ ' + inner + '；再算 ' + tot + ' － ' + inner + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '括號內忘記先乘除後加減' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, '計算：' + a + ' ÷ ' + b + ' × ' + c + ' ＝（小心：乘除同級須由左至右！）',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' ＝ ' + k + '，再乘 ' + c + ' 得 ' + ans + '（切勿先乘 ' + b + ' × ' + c + '！）。',
        { mode: 'fill', trap: '同級乘除誤先算右邊乘法' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, '把「① ' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '」和「② ' + (a + b) + ' ÷ ' + c + '」合併成一道綜合算式，下列哪一項正確？',
        '(' + a + ' ＋ ' + b + ') ÷ ' + c,
        [a + ' ＋ ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' ＋ ' + b, '(' + a + ' － ' + b + ') ÷ ' + c],
        '要先算加法再算除法，必須替加法加上圓括號：(' + a + ' ＋ ' + b + ') ÷ ' + c + '！',
        { mode: 'mc', trap: '合併綜合算式漏加圓括號' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, '比較「' + a + ' ＋ ' + b + ' × ' + c + '」和「(' + a + ' ＋ ' + b + ') × ' + c + '」，兩者的結果相差多少？',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        '不加括號 ＝ ' + (a + b * c) + '；加括號 ＝ ' + target + '；相差 ' + (target - (a + b * c)) + '（可見括號絕不可漏寫！）。',
        { mode: 'fill', trap: '有無括號結果差異' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, '把下列哪一道算式中的圓括號刪去後，計算結果「不會改變」？',
        '(8 × 6) ＋ 25', ['(8 ＋ 6) × 25', '60 － (20 ＋ 15)', '72 ÷ (4 ＋ 5)'],
        '「8 × 6 ＋ 25」本來就會先乘後加，故 (8 × 6) 的括號屬多餘，刪去後答案不變！其餘三項刪去括號都會改變運算次序。',
        { mode: 'mc', trap: '辨別必要括號與多餘括號' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, '單買一包紙巾售 ' + pSingle + ' 元，買 4 包優惠裝共售 ' + packP + ' 元。買優惠裝平均每包比單買便宜多少元？',
        savePerOne + ' 元', ['12 元', (packP / packN) + ' 元', (savePerOne + 2) + ' 元'],
        '橫式：' + pSingle + ' － ' + packP + ' ÷ ' + packN + ' ＝ ' + pSingle + ' － ' + (packP / packN) + ' ＝ ' + savePerOne + ' 元（切勿答總共便宜 12 元！）。',
        { mode: 'fill', trap: '問平均每件便宜而非總共便宜' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '（列式應用題，必須用括號列式）' + name + '有士多啤梨糖 ' + a + ' 粒，檸檬糖 ' + b + ' 粒。她把全部糖混合後平均分給 ' + kids + ' 位同學，每位同學分得多少粒？',
        each + ' 粒', [Math.round(a + b / kids) + ' 粒', (a + b) + ' 粒', (each + 2) + ' 粒'],
        '橫式：(' + a + ' ＋ ' + b + ') ÷ ' + kids + ' ＝ ' + (a + b) + ' ÷ ' + kids + ' ＝ ' + each + ' 粒。',
        { mode: 'word', trap: '必須加括號列式（橫式錯全題 0 分）' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '（列式應用題）展覽館成人票每位 ' + pAdult + ' 元，小童票每位 ' + pKid + ' 元。張先生和太太帶同 3 名子女入場，付 300 元，應找回多少元？',
        change + ' 元', [tot + ' 元', (paid - pAdult - pKid * 3) + ' 元', (change + pAdult) + ' 元'],
        '成人有 2 位（張先生和太太！）：300 － (' + pAdult + ' × 2 ＋ ' + pKid + ' × 3) ＝ 300 － (' + (pAdult * 2) + ' ＋ ' + (pKid * 3) + ') ＝ 300 － ' + tot + ' ＝ ' + change + ' 元。',
        { mode: 'word', trap: '隱藏人數（先生和太太＝2 位成人）' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, '附圖圓形被平分了，塗色部分佔全圖的幾分之幾？',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        '圓形平分 ' + d + ' 份（分母），塗色 ' + n + ' 份（分子），即 ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', '七分之三', '三分之七', '七分三', '三份七'], ['5/8', '八分之五', '五分之八', '八分五', '五份八'], ['4/9', '九分之四', '四分之九', '九分四', '四份九']]);
      return H.mkQ(1, '分數「' + pack[0] + '」的正確中文讀法是甚麼？',
        pack[1], [pack[2], pack[3], pack[4]],
        '讀分數時先讀分母，再加「分之」，最後讀分子：' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, '在分數「' + n + '/' + d + '」中，分子和分母分別是多少？',
        '分子是 ' + n + '，分母是 ' + d,
        ['分子是 ' + d + '，分母是 ' + n, '分子是 ' + (d - n) + '，分母是 ' + d, '分子是 1，分母是 ' + d],
        '分數線上面是分子（' + n + '），下面是分母（' + d + '）。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, '比較「' + a + '/' + d + '」和「' + b + '/' + d + '」，哪一個分數較大？',
        b + '/' + d, [a + '/' + d, '兩者相等', '無法比較'],
        '分母相同時，分子越大分數越大：' + b + ' ＞ ' + a + '，故 ' + b + '/' + d + ' 較大。', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, '比較「' + n + '/' + d1 + '」和「' + n + '/' + d2 + '」，哪一個分數較大？',
        n + '/' + d1, [n + '/' + d2, '兩者相等', '無法比較'],
        '同樣一個餅，切越少份每份越大！分子相同時，分母越小分數越大，故 ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, '一盒朱古力共有 ' + tot + ' 粒，其中的「1/' + d + '」有多少粒？',
        each + ' 粒', [d + ' 粒', (tot - d) + ' 粒', (each * 2) + ' 粒'],
        '把 ' + tot + ' 粒平均分成 ' + d + ' 份，每份有 ' + tot + ' ÷ ' + d + ' ＝ ' + each + ' 粒。', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, '果籃有 ' + tot + ' 個橙，其中的「' + n + '/' + d + '」有多少個？',
        ans + ' 個', [each + ' 個', (tot - ans) + ' 個', (n * d) + ' 個'],
        '先求 1 份：' + tot + ' ÷ ' + d + ' ＝ ' + each + ' 個；取 ' + n + ' 份：' + each + ' × ' + n + ' ＝ ' + ans + ' 個。', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '「' + n + '/' + d + '」裏面共有多少個「1/' + d + '」？',
        n + ' 個', [d + ' 個', (d - n) + ' 個', '1 個'],
        '分子是 ' + n + '，表示由 ' + n + ' 個 1/' + d + ' 組成。', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, '下列哪一個分數的值剛好等於「1」？',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        '把整體分成 ' + d + ' 份並取走全部 ' + d + ' 份，即 ' + d + '/' + d + ' ＝ 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, '把「5/' + d + '、2/' + d + '、8/' + d + '」由【小至大】排列（全對才給分）：',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        '同分母直接比分子：2 ＜ 5 ＜ 8。', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, '一星期有 7 天，其中的 ' + days + ' 天佔一星期的幾分之幾？',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        '整體是 7 天，取 ' + days + ' 天即 7 分之 ' + days + '（' + days + '/7）。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, '一打（12 個）雞蛋中有 ' + k + ' 個是啡殼蛋，啡殼蛋佔一打雞蛋的幾分之幾？',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        '一打有 12 個，故佔 ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, '小明隨手把一塊大曲奇掰成一大一小兩塊，然後吃掉較小的一塊。他能否說自己剛好吃了這塊曲奇的「1/2」？',
        '不能，因為沒有「平均分」成大小相等的 2 份',
        ['可以，因為分成 2 塊取了 1 塊就是 1/2', '可以，只要是 2 份就可以', '不能，他吃了 2/1'],
        '分數的前提是「平均分」（每份大小必須完全相等）！隨手掰成大小不等的兩塊不可寫成 1/2。',
        { mode: 'mc', trap: '忽略「平均分」前提' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, '把「' + n + '/9、' + n + '/5、' + n + '/7、' + n + '/4」由【大至小】排列（全對才給分）：',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        '分子相同時，分母越小分數越大：4 ＜ 5 ＜ 7 ＜ 9，故 ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9！',
        { mode: 'mc', trap: '同分子分數誤以為分母越大越大' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, '看附圖，【空白（沒有塗色）】的部分佔全圖的幾分之幾？（留心題目問空白！）',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        '全圖平分 ' + d + ' 份，空白有 ' + blank + ' 份，故佔 ' + blank + '/' + d + '（勿誤答塗色部分 ' + shaded + '/' + d + '！）。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: '反問空白未塗色部分' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + '喝了一瓶 500 毫升果汁的 1/2，' + p[1] + '喝了一瓶 1 升果汁的 1/2。誰喝的果汁較多？',
        p[1] + '喝得較多', ['兩人喝得一樣多', p[0] + '喝得較多', '無法比較'],
        '整體大小不同，各自的 1/2 就不同！' + p[0] + '喝了 250 mL，' + p[1] + '喝了 500 mL，故 ' + p[1] + ' 較多！',
        { mode: 'mc', trap: '不同整體的 1/2 不可當作相等' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, '同樣大小的蛋糕各一個，' + p[0] + '吃了 1/4 個，' + p[1] + '吃了 1/6 個。誰【剩下】的蛋糕較多？',
        p[1] + '剩下較多', [p[0] + '剩下較多', '兩人剩下一樣多', '無法比較'],
        p[0] + '吃 1/4 ＞ ' + p[1] + '吃 1/6，吃得越少、剩下越多，故 ' + p[1] + ' 剩下較多！',
        { mode: 'mc', trap: '吃得越少則剩下越多' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, '若「1/6 ＜ 1/□ ＜ 1/3」，方格 □ 內可填上哪兩個整數？（全對才給分）',
        '4 和 5', ['2 和 3', '7 和 8', '3 和 6'],
        '分子都是 1 時，分母須介乎 3 和 6 之間（越大分母越小值），故只能填 4 和 5。',
        { mode: 'mc', trap: '同分子不等式分母方向相反' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '（列式應用題）一箱梨共有 ' + tot + ' 個，媽媽送了其中的 ' + eatenN + '/' + d + ' 給鄰居，箱內【還餘下】多少個梨？',
        left + ' 個', [eaten + ' 個', (tot / d) + ' 個', (left - eatenN) + ' 個'],
        '送出 ＝ ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' ＝ ' + eaten + ' 個；還餘下 ＝ ' + tot + ' － ' + eaten + ' ＝ ' + left + ' 個（切勿直接答送出數 ' + eaten + ' 個！）。',
        { mode: 'word', trap: '求餘下個數而非取走個數' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '（列式應用題）盒內有 24 粒糖，' + p[0] + '取了全盒的 1/3，' + p[1] + '取了全盒的 1/4。盒內最後還餘下多少粒糖？',
        rem + ' 粒', [(a + b) + ' 粒', a + ' 粒', (rem + 2) + ' 粒'],
        p[0] + '取 24 ÷ 3 ＝ 8 粒，' + p[1] + '取 24 ÷ 4 ＝ 6 粒；還餘 24 － 8 － 6 ＝ ' + rem + ' 粒。',
        { mode: 'word', trap: '兩個不同分母實物分數扣減' });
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
  var B = root.LM_MATH_BANKS;
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, '計算：' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        '同分母加法分母不變，分子相加：' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '，得 ' + (a + b) + '/' + d + '（切勿把分母相加！）。', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, '計算：' + a + '/' + d + ' － ' + b + '/' + d + ' ＝',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        '分母不變，分子相減：(' + a + ' － ' + b + ')/' + d + ' ＝ ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, '計算：' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝（化為整數）',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝ ' + d + '/' + d + ' ＝ 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, '計算：1 － ' + a + '/' + d + ' ＝',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        '先把 1 寫作 ' + d + '/' + d + '：' + d + '/' + d + ' － ' + a + '/' + d + ' ＝ ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, '填空：' + a + '/' + d + ' ＋ □/' + d + ' ＝ 1，方格 □ 應填多少？',
        String(need), [String(a), String(d), String(need + 1)],
        '1 ＝ ' + d + '/' + d + '，故 □ ＝ ' + d + ' － ' + a + ' ＝ ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, '計算：' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        '分母不變，分子連加：1 ＋ 2 ＋ 4 ＝ 7，得 ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, '計算：' + a + '/' + d + ' － ' + b + '/' + d + ' － ' + c + '/' + d + ' ＝',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' － ' + b + ' － ' + c + ')/' + d + ' ＝ ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, '計算：1 － ' + a + '/' + d + ' － ' + b + '/' + d + ' ＝',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        '把 1 化為 ' + d + '/' + d + '：(' + d + ' － ' + a + ' － ' + b + ')/' + d + ' ＝ ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, '計算：' + a + '/' + d + ' － ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        '由左至右計算分子：' + a + ' － ' + b + ' ＋ ' + c + ' ＝ ' + (a - b + c) + '，得 ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, '一個薄餅平分成 ' + d + ' 塊，' + p[0] + '吃了 ' + a + '/' + d + ' 個，' + p[1] + '吃了 ' + b + '/' + d + ' 個，兩人合共吃了多少個薄餅？',
        (a + b) + '/' + d + ' 個', [(a + b) + '/' + (2 * d) + ' 個', (d - a - b) + '/' + d + ' 個', Math.abs(a - b) + '/' + d + ' 個'],
        a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝ ' + (a + b) + '/' + d + ' 個。', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, '一條繩子長 ' + a + '/' + d + ' 米，剪去 ' + b + '/' + d + ' 米後，還餘多少米？',
        (a - b) + '/' + d + ' 米', [(a + b) + '/' + d + ' 米', b + '/' + d + ' 米', (d - a + b) + '/' + d + ' 米'],
        a + '/' + d + ' － ' + b + '/' + d + ' ＝ ' + (a - b) + '/' + d + ' 米。', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, '下列哪一道算式的答案剛好等於「1」？',
        '3/8 ＋ 5/8', ['3/8 ＋ 4/8', '1/4 ＋ 2/4', '5/9 ＋ 3/9'],
        '3/8 ＋ 5/8 ＝ 8/8 ＝ 1；其餘三項分子之和都不等於分母。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, '志豪計算「' + a + '/' + d + ' ＋ ' + b + '/' + d + '」時寫出答案「' + (a + b) + '/' + (2 * d) + '」。他錯在哪裏？正確答案是多少？',
        '同分母加法分母不可相加，正確答案是 ' + (a + b) + '/' + d,
        ['他算對了，答案正是 ' + (a + b) + '/' + (2 * d), '分子不應相加，正確答案是 ' + a + '/' + (2 * d), '正確答案是 1'],
        '同分母分數相加代表「份數（分母）不變，只把取走的份（分子）相加」，故是 ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: '同分母加減誤把分母相加' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, '一個蛋糕，' + p[0] + '吃了 ' + a + '/' + d + ' 個，' + p[1] + '吃了 ' + b + '/' + d + ' 個，這個蛋糕【還餘下】幾分之幾？',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        '兩人共吃 ' + (a + b) + '/' + d + '，還餘下 1 － ' + (a + b) + '/' + d + ' ＝ ' + rem + '/' + d + '（切勿誤答共吃了多少！）。',
        { mode: 'fill', trap: '吃掉後反問還餘下幾分之幾' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, '計算：' + a + '/' + d + ' － ' + a + '/' + d + ' ＝',
        '0', ['1', '0/0', '1/' + d],
        '兩個相同的數相減必得 0（0/' + d + ' ＝ 0）。', { mode: 'mc', trap: '同分數相減誤寫成 1 或 0/0' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, '計算：1 － (' + a + '/' + d + ' ＋ ' + b + '/' + d + ') ＝',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        '先算括號內 ' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝ ' + (a + b) + '/' + d + '，再用 1（' + d + '/' + d + '）減去得 ' + rem + '/' + d + '。',
        { mode: 'fill', trap: '括號外減號展開未變號' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, '填空：' + a + '/' + d + ' － □/' + d + ' ＝ ' + b + '/' + d + '，方格 □ 應填多少？',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        '分子相減：' + a + ' － □ ＝ ' + b + ' → □ ＝ ' + a + ' － ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '分數減法求未知減數' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, '紅紙條長 ' + a + '/' + d + ' 米，比黃紙條「長」' + diff + '/' + d + ' 米。黃紙條長多少米？',
        b + '/' + d + ' 米', ['1 米', (a + diff) + '/' + d + ' 米', (d - b) + '/' + d + ' 米'],
        '紅紙條較長，即黃紙條較短，用減法：' + a + '/' + d + ' － ' + diff + '/' + d + ' ＝ ' + b + '/' + d + ' 米。',
        { mode: 'fill', trap: '逆向比較見長反減' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '（列式應用題）全班同學中，步行上學的佔 ' + w + '/' + d + '，乘巴士上學的佔 ' + bus + '/' + d + '，其餘全部乘港鐵上學。乘港鐵上學的同學佔全班的幾分之幾？（必須用括號列式）',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        '橫式：1 － (' + w + '/' + d + ' ＋ ' + bus + '/' + d + ') ＝ 1 － ' + (w + bus) + '/' + d + ' ＝ ' + rem + '/' + d + '。',
        { mode: 'word', trap: '把全班視為整體 1 再用括號扣減' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '（列式應用題）水壺內原有 ' + start + '/' + d + ' 升水，體育課時喝了 ' + drink + '/' + d + ' 升，小息時又加進 ' + add + '/' + d + ' 升。現在水壺內有水多少升？還差多少升才裝滿 1 升？',
        '現有 ' + ans + '/' + d + ' 升，還差 ' + (d - ans) + '/' + d + ' 升',
        ['現有 ' + (start - drink) + '/' + d + ' 升，還差 ' + (d - start + drink) + '/' + d + ' 升',
         '現有 1 升，還差 0 升',
         '現有 ' + (ans - 1) + '/' + d + ' 升，還差 ' + (d - ans + 1) + '/' + d + ' 升'],
        '現有 ＝ ' + start + '/' + d + ' － ' + drink + '/' + d + ' ＋ ' + add + '/' + d + ' ＝ ' + ans + '/' + d + ' 升；離 1 升還差 1 － ' + ans + '/' + d + ' ＝ ' + (d - ans) + '/' + d + ' 升。',
        { mode: 'word', trap: '雙問分數加減與補滿 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, '看附圖直尺，這塊擦膠的長度是多少毫米（mm）？',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        '由 0 cm 對準至 ' + Math.floor(mm / 10) + ' cm 多 ' + (mm % 10) + ' 小格，即 ' + mm + ' 毫米（' + mm + ' mm）。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, '擦膠') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' 厘米（cm）等於多少毫米（mm）？',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 厘米 ＝ 10 毫米，故 ' + cm + ' × 10 ＝ ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '「' + cm + ' 厘米 ' + mm + ' 毫米」等於多少毫米？',
        tot + ' 毫米', [(cm * 100 + mm) + ' 毫米', (cm + mm) + ' 毫米', (tot + 10) + ' 毫米'],
        cm + ' 厘米 ＝ ' + (cm * 10) + ' 毫米，加上 ' + mm + ' 毫米 ＝ ' + tot + ' 毫米。', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' 毫米等於多少厘米多少毫米？',
        cm + ' 厘米 ' + mm + ' 毫米', [mm + ' 厘米 ' + cm + ' 毫米', (cm + 1) + ' 厘米 ' + mm + ' 毫米', '0 厘米 ' + tot + ' 毫米'],
        tot + ' ÷ 10 ＝ ' + cm + ' 厘米餘 ' + mm + ' 毫米。', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' 公里（km）等於多少米（m）？',
        (km * 1000) + ' 米', [(km * 100) + ' 米', (km * 10) + ' 米', (km * 10000) + ' 米'],
        '1 公里 ＝ 1 000 米，故 ' + km + ' 公里 ＝ ' + (km * 1000) + ' 米。', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '「' + km + ' 公里 ' + m + ' 米」等於多少米？',
        tot + ' 米', [(km * 100 + m) + ' 米', (km + m) + ' 米', (tot + 100) + ' 米'],
        km + ' 公里 ＝ ' + (km * 1000) + ' 米，加上 ' + m + ' 米 ＝ ' + tot + ' 米。', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' 米等於多少公里多少米？',
        km + ' 公里 ' + m + ' 米', [(km * 10) + ' 公里 ' + m + ' 米', km + ' 公里 ' + (m / 10) + ' 米', (km + 1) + ' 公里 ' + m + ' 米'],
        '每 1 000 米為 1 公里，故 ' + tot + ' 米 ＝ ' + km + ' 公里 ' + m + ' 米。', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['一枚 1 元硬幣的厚度', '毫米（mm）', '厘米（cm）', '米（m）', '公里（km）'],
        ['紅磡海底隧道的長度', '公里（km）', '厘米（cm）', '毫米（mm）', '分米'],
        ['一本數學課本的厚度', '毫米（mm）', '米（m）', '公里（km）', '升（L）'],
        ['馬拉松長跑賽的總距離', '公里（km）', '毫米（mm）', '厘米（cm）', '克（g）']
      ]);
      return H.mkQ(1, '量度「' + pack[0] + '」，最適合用哪一個長度單位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '極薄極細物件用毫米（mm）；長途路程／隧道／馬拉松用公里（km）。', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' 米等於多少毫米？',
        (m * 1000) + ' 毫米', [(m * 100) + ' 毫米', (m * 10) + ' 毫米', (m * 10000) + ' 毫米'],
        '1 米 ＝ 100 厘米 ＝ 1 000 毫米，故 ' + m + ' 米 ＝ ' + (m * 1000) + ' 毫米。', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, '運動場跑道一圈長 400 米，要跑完 ' + km + ' 公里，需要跑多少圈？',
        laps + ' 圈', [(laps * 2) + ' 圈', (laps - 1) + ' 圈', (km * 4) + ' 圈'],
        km + ' 公里 ＝ ' + (km * 1000) + ' 米；' + (km * 1000) + ' ÷ 400 ＝ ' + laps + ' 圈。', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, '一條紅絲帶長 ' + a + ' 毫米，藍絲帶長 ' + b + ' 毫米，兩條合共長多少毫米？',
        (a + b) + ' 毫米', [(a - b) + ' 毫米', (a + b) * 10 + ' 毫米', (a + b + 10) + ' 毫米'],
        a + ' ＋ ' + b + ' ＝ ' + (a + b) + ' 毫米。', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, '「半公里」等於多少米？',
        '500 米', ['50 米', '5 000 米', '100 米'],
        '1 公里 ＝ 1 000 米，半公里 ＝ 1 000 ÷ 2 ＝ 500 米。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, '看附圖，萬字夾並不是對齊 0 cm 刻度！它從 2 cm 開始量度，它的實際長度是多少毫米（mm）？',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        '必須用終點刻度減去起點刻度：' + endMm + ' mm － ' + startMm + ' mm ＝ ' + lenMm + ' mm（切勿直接讀終點刻度 ' + endMm + ' mm！）。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, '萬字夾'), trap: '斷尺量度忘減起點刻度' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '「' + km + ' 公里 ' + m + ' 米」等於多少米？（小心百位要補 0！）',
        tot + ' 米', [(km * 100 + m) + ' 米', (km * 1000 + m * 10) + ' 米', (km + m) + ' 米'],
        km + ' 公里 ＝ ' + (km * 1000) + ' 米，加上 ' + m + ' 米 ＝ ' + tot + ' 米（不是 ' + (km * 100 + m) + ' 米！）。',
        { mode: 'fill', trap: '公里化米漏補百位 0' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, '把「800 毫米、2 米、150 厘米、1 公里」由【短至長】排列（全對才給分）：',
        '800 毫米 ＜ 150 厘米 ＜ 2 米 ＜ 1 公里',
        ['150 厘米 ＜ 800 毫米 ＜ 2 米 ＜ 1 公里', '2 米 ＜ 150 厘米 ＜ 800 毫米 ＜ 1 公里', '1 公里 ＜ 2 米 ＜ 150 厘米 ＜ 800 毫米'],
        '全化成厘米比較：800 毫米＝80 cm ＜ 150 cm ＜ 2 米＝200 cm ＜ 1 公里＝100 000 cm。',
        { mode: 'mc', trap: '混合長度單位排序切勿只看數字' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, '一條鉛筆原長 ' + cm + ' 厘米，用去 ' + mm + ' 毫米後，還餘下多少「毫米」？',
        ans + ' 毫米', [(cm - mm > 0 ? cm - mm : mm - cm) + ' 毫米', (cm * 100 - mm) + ' 毫米', (ans + 10) + ' 毫米'],
        cm + ' 厘米 ＝ ' + (cm * 10) + ' 毫米；' + (cm * 10) + ' － ' + mm + ' ＝ ' + ans + ' 毫米。',
        { mode: 'fill', trap: '厘米與毫米未統一直接相減' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, '比較「' + km + ' 公里 ' + m + ' 米」與「' + v2 + ' 米」，哪一個較長？相差多少米？',
        v2 + ' 米較長，相差 ' + (v2 - v1) + ' 米',
        ['兩者一樣長', km + ' 公里 ' + m + ' 米較長，相差 ' + (v2 - v1) + ' 米', v2 + ' 米較長，相差 ' + m + ' 米'],
        km + ' 公里 ' + m + ' 米 ＝ ' + v1 + ' 米，比 ' + v2 + ' 米短了 ' + v2 + ' － ' + v1 + ' ＝ ' + (v2 - v1) + ' 米！',
        { mode: 'mc', trap: '3 km 80 m 誤當作 3800 m' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, '每本漫畫書厚 ' + mm + ' 毫米，把 ' + n + ' 本相同的漫畫書疊在一起，總厚度是多少「厘米」？',
        totCm + ' 厘米', [totMm + ' 厘米', (totMm * 10) + ' 厘米', (totCm + 1) + ' 厘米'],
        '總厚 ＝ ' + mm + ' × ' + n + ' ＝ ' + totMm + ' 毫米 ＝ ' + totCm + ' 厘米（留心題目問厘米！）。',
        { mode: 'fill', trap: '毫米結果忘換算成厘米' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '（列式應用題）遠足徑全長 ' + targetKm + ' 公里，小明已經行了 ' + walked + ' 米，他還需要多行多少米才到達終點？',
        rem + ' 米', [(walked - targetKm) + ' 米', (rem + 1000) + ' 米', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' 米'],
        targetKm + ' 公里 ＝ ' + (targetKm * 1000) + ' 米；還差 ' + (targetKm * 1000) + ' － ' + walked + ' ＝ ' + rem + ' 米。',
        { mode: 'word', trap: '公里化米再作跨位退位減' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '（列式應用題）把兩條各長 ' + len + ' 毫米的色紙條黏接成一條長紙條，中間重疊黏合處長 ' + ov + ' 毫米。黏接後長紙條總長多少毫米？',
        ans + ' 毫米', [(len * 2) + ' 毫米', (len * 2 + ov) + ' 毫米', (len * 2 - 2 * ov) + ' 毫米'],
        '橫式：' + len + ' × 2 － ' + ov + ' ＝ 90 － ' + ov + ' ＝ ' + ans + ' 毫米（重疊處只減 1 次！）。',
        { mode: 'word', trap: '重疊黏合須扣減 1 次重疊長度' });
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
      return H.mkQ(1, '把「下午 ' + h + ':' + pad2(m) + '」改寫為 24 小時報時制（全對才給分）：',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), '下午 ' + ans],
        '下午時間的「時」加 12，並刪去「下午」二字：' + h + ' ＋ 12 ＝ ' + (h + 12) + '，得 ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, '把「上午 ' + h + ':' + pad2(m) + '」改寫為 24 小時報時制（全對才給分）：',
        ans, [pad2(h + 12) + ':' + pad2(m), '上午 ' + ans, h + ':' + pad2(m) + '0'],
        '上午 1 時至 11 時直接保留小時數（不足兩位補前導 0），並刪去「上午」，寫作 ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, '看附圖 24 小時制電子鐘，改寫為 12 小時報時制（須寫上午／下午，全對才給分）：',
        '下午 ' + h12 + ':' + pad2(m),
        ['上午 ' + h12 + ':' + pad2(m), '下午 ' + h24 + ':' + pad2(m), '下午 ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' ＞ 12，減去 12 得下午 ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' 分鐘等於多少秒？',
        (min * 60) + ' 秒', [(min * 100) + ' 秒', (min * 10) + ' 秒', (min + 60) + ' 秒'],
        '1 分鐘 ＝ 60 秒，故 ' + min + ' × 60 ＝ ' + (min * 60) + ' 秒。', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '「' + min + ' 分 ' + sec + ' 秒」共是多少秒？',
        tot + ' 秒', [(min * 100 + sec) + ' 秒', (min + sec) + ' 秒', (tot + 60) + ' 秒'],
        min + ' × 60 ＋ ' + sec + ' ＝ ' + (min * 60) + ' ＋ ' + sec + ' ＝ ' + tot + ' 秒。', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' 秒等於多少分多少秒？',
        min + ' 分 ' + sec + ' 秒', [(min - 1) + ' 分 ' + (sec + 60) + ' 秒', (min + 1) + ' 分 ' + sec + ' 秒', '1 分 ' + (tot - 100) + ' 秒'],
        tot + ' ÷ 60 ＝ ' + min + ' 分餘 ' + sec + ' 秒。', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, '鐘面上的秒針由數字 12 順時針走到數字 ' + big + '，共經過了多少秒？',
        (big * 5) + ' 秒', [big + ' 秒', (big * 10) + ' 秒', (big * 60) + ' 秒'],
        '秒針走 1 大格是 5 秒，走 ' + big + ' 大格 ＝ ' + big + ' × 5 ＝ ' + (big * 5) + ' 秒。', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, '電影在 ' + pad2(h1) + ':' + pad2(m1) + ' 開始播放，在 ' + pad2(h2) + ':' + pad2(m2) + ' 結束。電影共長多少時間？',
        dh + ' 小時 ' + dm + ' 分鐘', [(dh + 1) + ' 小時 ' + dm + ' 分鐘', dh + ' 小時 ' + (dm + 15) + ' 分鐘', (dh - 1) + ' 小時 ' + dm + ' 分鐘'],
        pad2(h2) + ':' + pad2(m2) + ' － ' + pad2(h1) + ':' + pad2(m1) + ' ＝ ' + dh + ' 小時 ' + dm + ' 分鐘。', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, '音樂會於 ' + pad2(h1) + ':' + pad2(m1) + ' 開始，歷時 ' + dh + ' 小時 ' + dm + ' 分鐘，音樂會於何時結束？（用 24 小時報時制作答）',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        '時加時、分加分：' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['跑完 100 米短跑', '秒', '分鐘', '小時', '天'],
        ['拍一下手掌', '秒', '分鐘', '小時', '星期'],
        ['上一節數學課', '分鐘', '秒', '小時', '天']
      ]);
      return H.mkQ(1, '量度「' + pack[0] + '」所需的時間，最適合用哪一個單位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '極短暫動作或短跑用「秒」；一節課約 35 分鐘用「分鐘」。', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, '同一天內，下列哪一個時刻最「早」？',
        '08:45', ['13:10', '09:05', '18:00'],
        '24 小時制直接比較數字大小，08:45 最小，即最早。', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, '時針在鐘面上轉完整「2 圈」，剛好經過了多少時間？',
        '1 日（24 小時）', ['12 小時', '2 小時', '60 分鐘'],
        '時針轉 1 圈是 12 小時，轉 2 圈 ＝ 24 小時 ＝ 1 日。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, '把深夜「上午 12:' + pad2(m) + '」改寫為 24 小時報時制（全對才給分，小心午夜時分！）：',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        '午夜 12 時是一天的起點，在 24 小時報時制記作「00」時！故上午 12:' + pad2(m) + ' ＝ 00:' + pad2(m) + '（12:' + pad2(m) + ' 是中午！）。',
        { mode: 'mc', trap: '午夜上午 12 時轉 24 小時制為 00 時' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, '把中午「下午 12:' + pad2(m) + '」改寫為 24 小時報時制（全對才給分）：',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), '下午 12:' + pad2(m)],
        '中午 12 時至 12 時 59 分在 24 小時制保持「12」不加 12，即 12:' + pad2(m) + '（不存在 24:' + pad2(m) + '！）。',
        { mode: 'mc', trap: '中午下午 12 時誤加 12 變 24 時' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, '看附圖電子鐘，用 12 小時報時制寫出這個時刻（全對才給分）：',
        '上午 12:' + pad2(m), ['下午 12:' + pad2(m), '上午 00:' + pad2(m), '晚上 00:' + pad2(m)],
        '00:' + pad2(m) + ' 是午夜剛過，用 12 小時報時制記作「上午 12:' + pad2(m) + '」。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX 轉 12 小時制為上午 12:XX' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, '展覽由「上午 ' + h1 + ':30」開放至「下午 ' + h2 + ':30」，一共開放了多少小時？',
        diffH + ' 小時', [Math.abs(h1 - h2) + ' 小時', (diffH - 1) + ' 小時', (diffH + 1) + ' 小時'],
        '先轉 24 小時制：上午 ' + h1 + ':30 ＝ ' + pad2(h1) + ':30，下午 ' + h2 + ':30 ＝ ' + (h2 + 12) + ':30；相減得 ' + diffH + ' 小時（切勿用 ' + h1 + ' － ' + h2 + '！）。',
        { mode: 'fill', trap: '跨中午經過時間忘先轉 24 小時制' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, '數學比賽於 14:45 開始，16:20 結束，比賽共進行了多少時間？（小心 1 小時 ＝ 60 分鐘！）',
        '1 小時 35 分鐘', ['2 小時 25 分鐘', '1 小時 75 分鐘', '1 小時 25 分鐘'],
        '20 分不足減 45 分，向時借 1 小時化 60 分：15:80 － 14:45 ＝ 1 小時 35 分鐘（不可借 100！）。',
        { mode: 'mc', trap: '時間退位誤當百進制' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, '400 米賽跑中，' + p[0] + '用了 1 分 15 秒，' + p[1] + '用了 80 秒。誰跑得較快？快了多少秒？',
        p[0] + '較快，快了 5 秒', [p[1] + '較快，快了 5 秒', p[0] + '較快，快了 35 秒', '兩人一樣快'],
        '1 分 15 秒 ＝ 60 ＋ 15 ＝ 75 秒 ＜ 80 秒；用時越少越快，故 ' + p[0] + ' 快了 80 － 75 ＝ 5 秒！',
        { mode: 'mc', trap: '分秒化秒兼賽跑用時越短越快' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '（應用題）話劇表演長 1 小時 45 分鐘，於 20:15 圓滿結束。話劇是在何時開始的？（用 24 小時報時制作答）',
        '18:30', ['19:30', '18:70', '22:00'],
        '20:15 借 1 小時變 19:75；減去 1 小時 45 分鐘 ＝ 18:30 開始。',
        { mode: 'word', trap: '倒推開始時間兼 60 進制退位' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '（應用題）小朗晚上於 22:30 上床睡覺，翌日上午 06:15 起床。他一共睡了多少時間？',
        '7 小時 45 分鐘', ['8 小時 15 分鐘', '16 小時 15 分鐘', '8 小時 45 分鐘'],
        '分段計算：22:30 至 24:00（午夜）＝ 1 小時 30 分鐘；再加 00:00 至 06:15 ＝ 6 小時 15 分鐘；合共 7 小時 45 分鐘！',
        { mode: 'word', trap: '跨午夜時間分段計算' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, '看附圖量杯，杯內共有多少毫升（mL）的水？',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        '液面正對準刻度 ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' 升（L）等於多少毫升（mL）？',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 升 ＝ 1 000 毫升，故 ' + L + ' 升 ＝ ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '「' + L + ' 升 ' + ml + ' 毫升」等於多少毫升？',
        tot + ' 毫升', [(L * 100 + ml) + ' 毫升', (L + ml) + ' 毫升', (tot + 100) + ' 毫升'],
        L + ' 升 ＝ ' + (L * 1000) + ' 毫升，加上 ' + ml + ' 毫升 ＝ ' + tot + ' 毫升。', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL 等於多少升多少毫升？',
        L + ' 升 ' + ml + ' 毫升', [(L * 10) + ' 升 ' + ml + ' 毫升', L + ' 升 ' + (ml / 10) + ' 毫升', (L + 1) + ' 升 ' + ml + ' 毫升'],
        tot + ' mL ＝ ' + (L * 1000) + ' mL ＋ ' + ml + ' mL ＝ ' + L + ' 升 ' + ml + ' 毫升。', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['一盒紙包檸檬茶（250 單位）', '毫升（mL）', '升（L）', '克（g）', '毫米（mm）'],
        ['一個魚缸的水量（40 單位）', '升（L）', '毫升（mL）', '公斤（kg）', '米（m）'],
        ['一枝眼藥水（15 單位）', '毫升（mL）', '升（L）', '厘米（cm）', '公斤（kg）'],
        ['一個浴缸的容量（180 單位）', '升（L）', '毫升（mL）', '公里（km）', '毫米（mm）']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」，括號內最適合填入哪一個容量單位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '小盒飲品、藥水用毫升（mL）；魚缸、水桶、浴缸用升（L）。', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, '看附圖 500 mL 量杯，杯內盛了多少毫升液體？',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        '液面正指 ' + val + ' mL 刻度線。',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, '1 升鮮奶剛好可以倒滿多少個容量是 ' + cup + ' 毫升的杯子？',
        cnt + ' 個', [(cnt * 2) + ' 個', (cnt + 1) + ' 個', '10 個'],
        '1 升 ＝ 1 000 毫升；1 000 ÷ ' + cup + ' ＝ ' + cnt + ' 個。', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, '每罐汽水有 ' + each + ' mL，買 ' + n + ' 罐合共有汽水多少 mL？',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' ＝ ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, '量杯裏原有 ' + a + ' 毫升水，還要再倒入多少毫升水才剛好是 1 升？',
        need + ' 毫升', [(100 - a > 0 ? 100 - a : need + 100) + ' 毫升', (need - 100) + ' 毫升', (1000 + a) + ' 毫升'],
        '1 升 ＝ 1 000 毫升；1 000 － ' + a + ' ＝ ' + need + ' 毫升。', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, '甲水壺容量是 2 500 毫升，乙水壺容量是 3 升。哪一個水壺容量較大？大多少毫升？',
        '乙水壺較大，大 500 毫升', ['甲水壺較大，大 500 毫升', '兩者容量相同', '乙水壺較大，大 1 500 毫升'],
        '3 升 ＝ 3 000 毫升 ＞ 2 500 毫升，大 3 000 － 2 500 ＝ 500 毫升。', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, '「半升」果汁等於多少毫升？',
        '500 毫升', ['50 毫升', '5 毫升', '250 毫升'],
        '1 升 ＝ 1 000 毫升，半升 ＝ 1 000 ÷ 2 ＝ 500 毫升。', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, '把 500 mL 的水完全倒入一個空水壺後，水壺剛好滿了。如果再把這壺水全部倒入一個大水盆，水盆只裝了一半。這個大水盆的【容量】是多少？',
        '1 升（1 000 mL）', ['500 mL', '250 mL', '2 升'],
        '500 mL 只佔大水盆的一半，故大水盆裝滿可盛 500 × 2 ＝ 1 000 mL ＝ 1 升！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, '看附圖量杯（每 1 大格代表 200 mL），水面剛好停在兩條刻度線正中央，杯內有多少 mL 水？',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        '每大格代表 200 mL，半格代表 100 mL，故水面指著 ' + val + ' mL！',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: '量杯半格讀數（大格 200 的一半是 100）' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '「' + L + ' 升 ' + ml + ' 毫升」等於多少毫升？（小心百位補 0！）',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' 升 ＝ ' + (L * 1000) + ' mL，加上 ' + ml + ' mL ＝ ' + tot + ' mL（不是 ' + (L * 100 + ml) + ' mL！）。',
        { mode: 'fill', trap: '升化毫升漏補百位 0' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, '一桶礦泉水原有 ' + L + ' 升，倒出 ' + drink + ' 毫升後，桶內還餘多少毫升？',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' 升 ＝ ' + (L * 1000) + ' 毫升；' + (L * 1000) + ' － ' + drink + ' ＝ ' + rem + ' mL。',
        { mode: 'fill', trap: '升減毫升須先化千位退位' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, '看附圖 500 mL 量杯（每大格 100 mL），杯內現有 ' + val + ' mL 水，【還要再加】多少 mL 才剛好倒滿至 500 mL？',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 － ' + val + ' ＝ ' + need + ' mL（留心量杯最大刻度是 500 mL，不是 1 L！）。',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: '誤將 500 mL 量杯當 1 L 計算' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, '媽媽要把 1 升湯全部裝進容量為 300 毫升的湯碗內，最少需要準備多少個湯碗才可把全部湯盛起？',
        '4 個', ['3 個', '5 個', '10 個'],
        '1 000 ÷ 300 ＝ 3（個）… 100（mL）；餘下 100 mL 仍需多 1 個碗（進一法），共需 4 個！',
        { mode: 'fill', trap: '容量分裝餘數進一法' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, '把「1 升 80 毫升、1 800 毫升、2 升、950 毫升」由【大至小】排列（全對才給分）：',
        '2 升 ＞ 1 800 毫升 ＞ 1 升 80 毫升 ＞ 950 毫升',
        ['2 升 ＞ 1 升 80 毫升 ＞ 1 800 毫升 ＞ 950 毫升', '1 800 毫升 ＞ 950 毫升 ＞ 2 升 ＞ 1 升 80 毫升', '950 毫升 ＞ 1 升 80 毫升 ＞ 1 800 毫升 ＞ 2 升'],
        '全化毫升：2 000 mL ＞ 1 800 mL ＞ 1 080 mL ＞ 950 mL。',
        { mode: 'mc', trap: '1 升 80 毫升（1080 mL）小於 1800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '（列式應用題）媽媽把 1 升橙汁和 ' + apple + ' 毫升蘋果汁混成雜果賓治，分給 ' + n + ' 位小朋友，每人喝了 ' + cup + ' 毫升，還餘下雜果賓治多少毫升？',
        rem + ' 毫升', [(cup * n) + ' 毫升', tot + ' 毫升', (rem + 250) + ' 毫升'],
        '總量 ＝ 1 000 ＋ ' + apple + ' ＝ ' + tot + ' mL；喝去 ' + cup + ' × ' + n + ' ＝ ' + (cup * n) + ' mL；還餘 ' + tot + ' － ' + (cup * n) + ' ＝ ' + rem + ' 毫升。',
        { mode: 'word', trap: '升化毫升後先加後乘減' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '（思考題）甲水桶有水 2 升 400 毫升，乙水桶有水 1 升 200 毫升。從甲桶倒出多少毫升水到乙桶，兩桶的水就會一樣多？',
        move + ' 毫升', ['1 200 毫升', '1 800 毫升', '400 毫升'],
        '甲比乙多 2 400 － 1 200 ＝ 1 200 mL；把多出的一半倒給乙兩桶便相等：1 200 ÷ 2 ＝ 600 毫升（切勿倒 1 200 mL！）。',
        { mode: 'word', trap: '移多補少只移相差的一半' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, '看附圖磅秤（每 1 大格代表 1 kg，每 1 小格代表 100 g），物件重多少克（g）？',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        '指針指向 ' + Math.floor(g / 1000) + ' kg 多 ' + ((g % 1000) / 100) + ' 小格 ＝ ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' 公斤（kg）等於多少克（g）？',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 公斤 ＝ 1 000 克，故 ' + kg + ' 公斤 ＝ ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '「' + kg + ' 公斤 ' + g + ' 克」等於多少克？',
        tot + ' 克', [(kg * 100 + g) + ' 克', (kg + g) + ' 克', (tot + 100) + ' 克'],
        kg + ' 公斤 ＝ ' + (kg * 1000) + ' 克，加上 ' + g + ' 克 ＝ ' + tot + ' 克。', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' 克等於多少公斤多少克？',
        kg + ' 公斤 ' + g + ' 克', [(kg * 10) + ' 公斤 ' + g + ' 克', kg + ' 公斤 ' + (g / 10) + ' 克', (kg + 1) + ' 公斤 ' + g + ' 克'],
        tot + ' 克 ＝ ' + (kg * 1000) + ' 克 ＋ ' + g + ' 克 ＝ ' + kg + ' 公斤 ' + g + ' 克。', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['一位小學三年級學生的體重（約 30 單位）', '公斤（kg）', '克（g）', '毫米（mm）', '毫升（mL）'],
        ['一粒士多啤梨的重量（約 20 單位）', '克（g）', '公斤（kg）', '升（L）', '米（m）'],
        ['一包家庭裝白米（5 單位）', '公斤（kg）', '克（g）', '厘米（cm）', '毫升（mL）'],
        ['一枝鉛筆的重量（約 8 單位）', '克（g）', '公斤（kg）', '升（L）', '公里（km）']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」，括號內最適合用哪一個重量單位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '較輕物件（士多啤梨、鉛筆、餅乾）用克（g）；較重物件（體重、米袋、西瓜）用公斤（kg）。', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' 公斤') : (Math.floor(g / 1000) + ' 公斤 ' + (g % 1000) + ' 克');
      return H.mkQ(1, '看附圖 5 kg 磅秤（每 1 小格代表 100 g），這袋水果重多少？',
        lbl, [(g / 100) + ' 公斤', (Math.floor(g / 1000) + 1) + ' 公斤', g + ' 公斤'],
        '指針指在 ' + lbl + '（即 ' + g + ' g）。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, '每包麵粉重 ' + packG + ' 克，多少包這樣的麵粉剛好合共重 1 公斤？',
        cnt + ' 包', [(cnt * 2) + ' 包', (cnt + 1) + ' 包', '10 包'],
        '1 公斤 ＝ 1 000 克；1 000 ÷ ' + packG + ' ＝ ' + cnt + ' 包。', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, '每個蘋果重 ' + g + ' 克，' + n + ' 個同樣重的蘋果共重多少克？',
        tot + ' 克', [(tot + g) + ' 克', (g + n) + ' 克', (tot - g) + ' 克'],
        g + ' × ' + n + ' ＝ ' + tot + ' 克。', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, '一包糖重 ' + a + ' 克，一包鹽重 ' + b + ' 克，兩包合共重多少公斤多少克？',
        '1 公斤 ' + (tot - 1000) + ' 克', ['1 公斤 ' + tot + ' 克', '2 公斤 ' + (tot - 1000) + ' 克', (tot - 1000) + ' 克'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' 克 ＝ 1 公斤 ' + (tot - 1000) + ' 克。', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, '一包 1 公斤的紅豆，用去 ' + sub + ' 克煮紅豆沙後，還餘下多少克？',
        rem + ' 克', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' 克', (rem - 100) + ' 克', (1000 + sub) + ' 克'],
        '1 000 － ' + sub + ' ＝ ' + rem + ' 克。', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, '比較「1 公斤鐵」和「1 000 克棉花」，哪一個較重？',
        '兩者一樣重', ['1 公斤鐵較重', '1 000 克棉花較重', '無法比較'],
        '1 公斤 ＝ 1 000 克，無論材質是鐵還是棉花，重量完全相等！', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, '「半公斤」豬肉等於多少克？',
        '500 克', ['50 克', '5 克', '250 克'],
        '1 公斤 ＝ 1 000 克，半公斤 ＝ 500 克。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '「' + kg + ' 公斤 ' + g + ' 克」等於多少克？（小心百位補 0！）',
        tot + ' 克', [(kg * 100 + g) + ' 克', (kg * 1000 + g * 10) + ' 克', (kg + g) + ' 克'],
        kg + ' 公斤 ＝ ' + (kg * 1000) + ' 克，加 ' + g + ' 克 ＝ ' + tot + ' 克（切勿漏寫百位 0 變 ' + (kg * 100 + g) + ' 克！）。',
        { mode: 'fill', trap: '公斤化克漏補百位 0' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, '一籃橙連籃共重 ' + tot + ' 克，已知空果籃重 ' + basket + ' 克，這籃橙淨重多少克？',
        net + ' 克', [(tot + basket) + ' 克', tot + ' 克', (net - basket) + ' 克'],
        '淨重 ＝ 連籃總重 － 空籃重 ＝ ' + tot + ' － ' + basket + ' ＝ ' + net + ' 克。',
        { mode: 'fill', trap: '連容器稱重求淨重' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, '把一個重 ' + known + ' g 的西瓜和一串提子一起放在附圖磅秤上（每小格 100 g），磅秤顯示總重。請問這串提子重多少克？',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        '由磅秤讀出總重 ＝ ' + totG + ' g；提子重 ＝ ' + totG + ' － ' + known + ' ＝ ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: '讀磅秤後扣減已知物件' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, '把「2 公斤 40 克、2 400 克、3 公斤、980 克」由【輕至重】排列（全對才給分）：',
        '980 克 ＜ 2 公斤 40 克 ＜ 2 400 克 ＜ 3 公斤',
        ['980 克 ＜ 2 400 克 ＜ 2 公斤 40 克 ＜ 3 公斤', '3 公斤 ＜ 2 公斤 40 克 ＜ 980 克 ＜ 2 400 克', '2 公斤 40 克 ＜ 980 克 ＜ 2 400 克 ＜ 3 公斤'],
        '全化克比較：980 g ＜ 2 040 g ＜ 2 400 g ＜ 3 000 g。',
        { mode: 'mc', trap: '2 kg 40 g（2040 g）小於 2400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, '一個手提環保袋最多只能承重 ' + limitKg + ' 公斤。把 ' + n + ' 盒各重 ' + boxG + ' 克的餅乾放進去，環保袋會超重嗎？超重或還可多放多少克？',
        '會超重，超重 ' + (totG - limitKg * 1000) + ' 克',
        ['不會超重，還可多放 250 克', '剛好等於 2 公斤', '會超重，超重 450 克'],
        '5 × 450 ＝ 2 250 克 ＞ 2 000 克（2 公斤），超重 2 250 － 2 000 ＝ 250 克！',
        { mode: 'mc', trap: '限重比較須統一為克' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, '甲包裹重 1 公斤 250 克，比乙包裹「輕」' + diff + ' 克。乙包裹重多少克？',
        b + ' 克', [(a - diff) + ' 克', (b + 100) + ' 克', (a + 1000) + ' 克'],
        '甲較輕即乙較重，用加法：1 250 ＋ ' + diff + ' ＝ ' + b + ' 克（見「輕」切勿誤減！）。',
        { mode: 'fill', trap: '逆向比較見輕反加' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '（列式應用題）一盒禮盒裝蘋果共有 ' + n + ' 個大小一樣的蘋果，連盒共重 ' + tot + ' 克。已知空禮盒重 ' + box + ' 克，平均每個蘋果重多少克？（必須用括號列式）',
        each + ' 克', [Math.round(tot / n) + ' 克', (tot - box) + ' 克', (each + 20) + ' 克'],
        '橫式：(' + tot + ' － ' + box + ') ÷ ' + n + ' ＝ ' + (tot - box) + ' ÷ ' + n + ' ＝ ' + each + ' 克（切勿忘減空盒重直接除！）。',
        { mode: 'word', trap: '先減空盒再均分（必須加括號）' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '（思考題）天平顯示 1 個西瓜的重量剛好等於 4 個相同蘋果的重量。如果每個蘋果重 ' + apple + ' 克，那麼 1 個西瓜和 2 個蘋果合共重多少克？',
        tot + ' 克', [melon + ' 克', (apple * 5) + ' 克', (apple * 8) + ' 克'],
        '1 個西瓜 ＋ 2 個蘋果 ＝ 4 ＋ 2 ＝ 6 個蘋果的重量：' + apple + ' × 6 ＝ ' + tot + ' 克！',
        { mode: 'word', trap: '等量代換求總重量' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, '把「' + d + ' 元 ' + c + ' 角」寫成香港商店常見的標價形式（兩位小數）：',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 角 ＝ 10 仙 ＝ $0.10，故 ' + d + ' 元 ' + c + ' 角寫作 ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, '文具標價牌寫著「$' + d + '.' + c + '0」，即是多少元多少角？',
        d + ' 元 ' + c + ' 角', [d + ' 元 ' + (c * 10) + ' 角', c + ' 元 ' + d + ' 角', d + ' 元 ' + c + ' 仙'],
        '小數點後第一位代表「角」（毫），故是 ' + d + ' 元 ' + c + ' 角。', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, '一支原子筆售 ' + d1 + ' 元 ' + c1 + ' 角，一本簿售 ' + d2 + ' 元 ' + c2 + ' 角，共須付多少元？',
        tot.toFixed(1) + ' 元', [H.rd(tot + 1, 1).toFixed(1) + ' 元', H.rd(tot - 1, 1).toFixed(1) + ' 元', H.rd(tot + 0.2, 1).toFixed(1) + ' 元'],
        '元對元、角對角相加：' + d1 + '.' + c1 + ' ＋ ' + d2 + '.' + c2 + ' ＝ ' + tot.toFixed(1) + ' 元。', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, '計算：$' + d1 + '.' + c1 + '0 ＋ $' + d2 + '.' + c2 + '0 ＝',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' 角 ＋ ' + c2 + ' 角 ＝ ' + (c1 + c2) + ' 角（進 1 元餘 ' + (c1 + c2 - 10) + ' 角），總計 $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, '計算：$' + d1 + '.' + c1 + '0 － $' + d2 + '.' + c2 + '0 ＝',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' 角不夠減 ' + c2 + ' 角，向元位退 1 元作 10 角：$' + d1 + '.' + c1 + '0 － $' + d2 + '.' + c2 + '0 ＝ $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, '多少個「5 角（$0.50）」硬幣合起來剛好等於 ' + dollars + ' 元？',
        (dollars * 2) + ' 個', [dollars + ' 個', (dollars * 5) + ' 個', (dollars * 10) + ' 個'],
        '2 個 5 角 ＝ 1 元，故 ' + dollars + ' 元需要 ' + dollars + ' × 2 ＝ ' + (dollars * 2) + ' 個 5 角硬幣。', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, '一張 ' + note + ' 元港幣紙幣，剛好可以換成多少張 ' + small + ' 元紙幣？',
        cnt + ' 張', [(cnt * 2) + ' 張', (cnt + 1) + ' 張', (cnt - 1) + ' 張'],
        note + ' ÷ ' + small + ' ＝ ' + cnt + ' 張。', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, '錢包裏有 ' + n5 + ' 個 5 元、' + n2 + ' 個 2 元和 ' + n50c + ' 個 5 角硬幣，共有多少元？',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' ＋ ' + (n2 * 2) + ' ＋ ' + (n50c * 0.5).toFixed(1) + ' ＝ $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, '買一本故事書售 $' + price.toFixed(2) + '，付一張 50 元紙幣，應找回多少元？',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 － $' + price.toFixed(2) + ' ＝ $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, '同款水壺在甲店售 $' + p1.toFixed(2) + '，在乙店售 $' + p2.toFixed(2) + '。乙店比甲店便宜多少元？',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' － $' + p2.toFixed(2) + ' ＝ $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, '香港現時流通的法定硬幣中，【沒有】以下哪一種面值？',
        '3 元', ['2 元', '5 角', '10 元'],
        '香港流通硬幣有 1 角、2 角、5 角、1 元、2 元、5 元、10 元，沒有 3 元硬幣。', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, '小晴買了蛋撻 $' + a.toFixed(2) + '、果汁 $' + b.toFixed(2) + ' 和麵包 $' + c.toFixed(2) + '，共須付多少元？',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 ＋ 8.80 ＋ 4.70 ＝ $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, '買一個書包售 $' + price.toFixed(2) + '，付一張 100 元紙幣，應找回多少元？（小心借元作角退位！）',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '把 $100 寫作 $100.00，向元位退 1：$100.00 － $' + price.toFixed(2) + ' ＝ $' + change.toFixed(2) + '（切勿誤算 $' + wrong.toFixed(2) + '！）。',
        { mode: 'fill', trap: '整元減元角忘退 1 元' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, '一本畫冊售 ' + a + ' 元，一盒顏色筆售 $' + b.toFixed(2) + '，兩樣合共售多少元？',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' 元即 $' + a + '.00，小數點對齊相加：$' + a + '.00 ＋ $' + b.toFixed(2) + ' ＝ $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: '整元與元角小數點未對齊' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, '一隻玩具模型售 $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + '現在只有 $' + have.toFixed(2) + '，他還欠多少元才夠買？',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        '還欠 ＝ $' + price.toFixed(2) + ' － $' + have.toFixed(2) + ' ＝ $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: '元角退位求欠款' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, '小食部價目表：三文治 $12.80、熱朱古力 $9.50、沙律 $25.00。小朗只買了一客三文治和一杯熱朱古力，共須付多少元？',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        '沙律價錢屬多餘資訊，總價 ＝ $12.80 ＋ $9.50 ＝ $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: '價目表多餘資訊干擾' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, '把「' + d + ' 元 ' + c + ' 角」寫成標價時，小明寫了「$' + d + '.0' + c + '」，這樣寫對嗎？正確應寫甚麼？',
        '不對，應寫作 $' + d + '.' + c + '0',
        ['正確，就是 $' + d + '.0' + c, '不對，應寫作 $' + d + '.00' + c, '不對，應寫作 $0.' + d + c],
        c + ' 角 ＝ ' + (c * 10) + ' 仙，應寫在十分位作 $' + d + '.' + c + '0（$' + d + '.0' + c + ' 是 ' + c + ' 仙！）。',
        { mode: 'mc', trap: '元角誤寫成元仙（$X.0Y vs $X.Y0）' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, '買文具共需 $' + price.toFixed(2) + '，嘉欣付了【兩張 20 元】紙幣，應找回多少元？',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '兩張 20 元共付 $40.00；找回 ＝ $40.00 － $' + price.toFixed(2) + ' ＝ $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: '多張紙幣總付款額計算' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '（列式應用題）超市優惠「買滿 $50 即減 $5」。媽媽買了 $28.50 的水果和 $26.80 的鮮奶，付 100 元紙幣，應找回多少元？（必須用括號列式）',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        '橫式：100 － (28.50 ＋ 26.80 － 5) ＝ 100 － 50.30 ＝ $' + change.toFixed(2) + '。',
        { mode: 'word', trap: '滿額扣減與整百元小數找回' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '（列式應用題）每盒朱古力售 $' + p.toFixed(2) + '，爸爸買了 2 盒，付了一張 50 元紙幣，應找回多少元？',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 盒共需 $' + p.toFixed(2) + ' ＋ $' + p.toFixed(2) + ' ＝ $' + tot.toFixed(2) + '；找回 $50.00 － $' + tot.toFixed(2) + ' ＝ $' + change.toFixed(2) + '。',
        { mode: 'word', trap: '兩件同價貨品合計再找回' });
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
  var B = root.LM_MATH_BANKS;
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, '觀察附圖中的兩條直線 A 和 B，它們互相之間是甚麼關係？',
        '互相平行（是一組平行線）', ['互相垂直', '會相交成一個銳角', '彎曲的線'],
        '直線 A 與 B 無論向兩端怎樣延長都永不相交，且垂直距離處處相等，是一組平行線。',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, '附圖中兩條直線相交成一個直角（90°），這兩條直線稱為甚麼？',
        '垂直線（互相垂直）', ['平行線（互相平行）', '曲線', '弧線'],
        '相交成直角的兩條直線稱為「垂直線」；永不相交的才叫「平行線」。',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, '在同一平面上，關於「一組平行線」的定義，下列哪一項最準確？',
        '兩條直線永不相交，且它們之間的垂直距離處處相等',
        ['兩條線段只要目前沒有碰在一起就是平行線', '兩條長度必須完全一樣的線段', '兩條必須水平擺放的直線'],
        '平行線的關鍵在於「無限延長永不相交」且「垂直距離處處相等」，不限長度亦不限必須水平。', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['筆直的港鐵路軌兩條鐵軌', '直尺上下兩條平直的邊緣', '斑馬線上的白色直條', '長方形黑板上下兩條邊框']);
      return H.mkQ(1, '下列哪一個生活實例最能代表「平行線」？',
        good, ['剪刀張開的兩片刀刃', '時鐘 3 時正的時針和分針', '英文字母「V」的兩條筆畫'],
        good + ' 之間的距離處處相等且不會相交，是平行線的實例。', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, '一個長方形共有多少組互相平行的對邊？',
        '2 組', ['1 組', '4 組', '0 組'],
        '長方形有「上下」1 組和「左右」1 組，合共 2 組平行對邊。', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, '看附圖的梯形，它共有多少組互相平行的邊？是哪兩條？',
        '只有 1 組（上邊 A 和下邊 C）', ['有 2 組（A 與 C，以及 B 與 D）', '有 4 組', '沒有平行邊'],
        '梯形只有一組對邊平行（A // C）；兩腰 B 與 D 向上延長最終會相交。',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, '一個三角形最多可以有多少組互相平行的邊？',
        '0 組（沒有平行邊）', ['1 組', '2 組', '3 組'],
        '三角形任意兩條邊都會在頂點相交，因此絕不可能有平行邊！', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, '一個「正六邊形」共有多少組互相平行的對邊？',
        '3 組', ['2 組', '6 組', '1 組'],
        '正六邊形 6 條邊兩兩相對平行，共 6 ÷ 2 ＝ 3 組平行線。', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, '直線 A 和直線 B 互相平行。如果在左端量得兩線之間的垂直距離是 ' + d + ' cm，那麼向右移動 20 cm 後，兩線之間的垂直距離是多少 cm？',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        '平行線之間處處等距，無論向右移多遠，垂直距離依然是 ' + d + ' cm！', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, '要準確畫出已知直線的一條平行線，通常利用哪一組幾何工具配合滑動來畫？',
        '一把直尺和一個直角三角尺', ['只需一個圓規', '只需一塊擦膠', '只需量角器'],
        '把三角尺一條直角邊靠緊直尺滑動平移，即可準確畫出平行線。', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, '在標準印刷大寫英文字母中，下列哪一個字母包含一組「平行線」？',
        good, ['L', 'T', 'V'],
        '字母 ' + good + ' 內含互相平行的筆畫；L、T 只有垂直線，V 兩邊相交。', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, '兩條向右上方傾斜 45° 的直線，它們之間距離處處相等。它們是平行線嗎？',
        '是，平行線可以是水平、垂直或任何傾斜方向',
        ['不是，平行線必須是水平線', '不是，斜線一定不是平行線', '只有垂直線才算平行線'],
        '只要在同一平面上永不相交，任何方向（橫、豎、斜）都可以是平行線！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, '看附圖兩條綠色線段，它們現在沒有相交，它們是不是平行線？為甚麼？',
        '不是，因為兩邊距離漸漸收窄，向右延長後必定會相交',
        ['是，因為圖中兩條線沒有碰到一起', '是，因為它們都是直線', '無法判斷'],
        '判斷是否平行必須看「無限延長」後會否相交！附圖左闊右窄，延長必交，不是平行線！',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: '短線段目前未相交誤當平行線' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, '線段甲長 3 cm，線段乙長 10 cm，兩條線段水平擺放且相距處處為 4 cm。它們互相平行嗎？',
        '互相平行（平行與線段長短無關）', ['不平行，因為長度不相等', '不平行，因為太短了', '只能算垂直'],
        '平行只看方向是否一致及延長後是否永不相交，與兩條線段本身的長短完全無關！',
        { mode: 'mc', trap: '誤以為平行線段必須等長' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, '在同一平面上，直線 A 垂直於直線 C，直線 B 也垂直於直線 C（A 與 B 是不同直線）。請問直線 A 和直線 B 是甚麼關係？',
        '互相平行', ['互相垂直', '相交成銳角', '沒有任何關係'],
        '在同一平面內，同時垂直於同一條直線的兩條直線必然「互相平行」（例如梯子的兩條直腳都垂直於橫木）。',
        { mode: 'mc', trap: '兩線同垂直於第三線必互相平行' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, '兩條平行線之間的垂直距離是 ' + d + ' cm。在兩條平行線之間畫一條「斜線段」連接兩線，這條斜線段的長度一定是怎樣？',
        '大於 ' + d + ' cm', ['等於 ' + d + ' cm', '小於 ' + d + ' cm', '一定是 ' + (d * 2) + ' cm'],
        '兩平行線之間「垂直線段最短」，任何斜連接的線段必定比垂直距離 ' + d + ' cm 更長！',
        { mode: 'mc', trap: '平行線間垂線段最短' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, '在大寫字母「E」中，上、中、下三條水平線段彼此之間都互相平行。它們合共可以配成多少對平行線？',
        '3 對（上配中、中配下、上配下）', ['1 對', '2 對', '6 對'],
        '3 條互相平行的直線兩兩配對：第 1 與第 2、第 2 與第 3、第 1 與第 3，共 3 對！',
        { mode: 'mc', trap: '3 條平行線可配成 3 對而非 2 對' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, '在兩條水平平行線之間，畫出 3 條垂直線段連接上下兩線。這 3 條垂直線段的長度和位置關係是怎樣？',
        '長度完全相等，而且彼此互相平行',
        ['長度各不相同，但互相平行', '長度相等，但會互相相交', '只有中間那一條最長'],
        '平行線間處處等距，且同垂直於底線的線段互相平行，故 3 條垂直線段既等長又互相平行！',
        { mode: 'mc', trap: '平行線間所有垂線段既等長又平行' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '（思考題）在同一平面上，把「兩組不同方向的平行線」互相交叉疊在一起，它們在中間圍出來的四邊形「必定」屬於哪一種圖形？',
        '平行四邊形', ['梯形', '正方形', '三角形'],
        '圍出來的四邊形剛好有「兩組對邊平行」，故必定屬於平行四邊形（若兩組垂直則是長方形或正方形，但仍屬平行四邊形）！',
        { mode: 'mc', trap: '兩組平行線相交必圍出平行四邊形' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '（思考題）在一個正五邊形中，共有多少組互相平行的邊？（小心正奇數邊形！）',
        '0 組（沒有互相平行的邊）', ['1 組', '2 組', '5 組'],
        '只有正「偶數」邊形（正四邊形、正六邊形、正八邊形…）才有平行對邊；正五邊形沒有任何兩條邊平行！',
        { mode: 'mc', trap: '正奇數邊形沒有平行對邊' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, '關於「平行四邊形」，下列哪一項是它必定具備的特性？',
        '有兩組對邊分別平行，且對邊長度相等',
        ['只有一組對邊平行', '四條邊必定全部相等', '四個角必定都是直角'],
        '平行四邊形有兩組對邊平行且相等、對角相等；但不一定有直角或四邊全等。', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, '一個四邊形如果「只有一組對邊平行」，它稱為甚麼圖形？',
        '梯形', ['平行四邊形', '長方形', '正方形'],
        '只有一組對邊平行的四邊形是梯形。', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, '一個平行四邊形其中兩條相鄰的邊分別長 ' + a + ' cm 和 ' + b + ' cm，另外兩條邊分別長多少 cm？',
        a + ' cm 和 ' + b + ' cm', [a + ' cm 和 ' + a + ' cm', b + ' cm 和 ' + b + ' cm', (a + b) + ' cm 和 ' + b + ' cm'],
        '平行四邊形對邊相等，故對面兩條邊分別仍是 ' + a + ' cm 和 ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, '一個平行四邊形的相鄰兩邊分別長 ' + a + ' 厘米和 ' + b + ' 厘米，它四條邊的總長度（周界）是多少厘米？',
        p + ' 厘米', [(a + b) + ' 厘米', (a * b) + ' 厘米', (2 * a + b) + ' 厘米'],
        '對邊相等，總長度 ＝ (' + a + ' ＋ ' + b + ') × 2 ＝ ' + p + ' 厘米。', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, '一個「直角梯形」內共有多少個直角？',
        '2 個', ['1 個', '3 個', '4 個'],
        '梯形上下底平行，若一條腰垂直於底，必同時與上下底各成一個直角，共 2 個直角！', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, '「等腰梯形」除了只有一組對邊平行外，還有甚麼特別性質？',
        '兩條不平行的腰長度相等', ['上底和下底長度相等', '四條邊全部相等', '四個角都是直角'],
        '等腰梯形的兩條斜腰長度相等（但上下底不可相等，否則變成平行四邊形！）。', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, '按香港小學數學分類，以下哪一種四邊形【屬於】平行四邊形？',
        '長方形和正方形都屬於平行四邊形',
        ['只有斜斜的才算平行四邊形，長方形不算', '梯形屬於平行四邊形', '只有正方形算，長方形不算'],
        '長方形和正方形都有兩組對邊平行，故完全符合平行四邊形的定義！', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, '小明想用 4 枝飲管砌一個平行四邊形，下列哪一組飲管長度【可以】圍成平行四邊形？',
        '6 cm、6 cm、9 cm、9 cm', ['5 cm、6 cm、7 cm、8 cm', '4 cm、4 cm、4 cm、8 cm', '5 cm、5 cm、6 cm、9 cm'],
        '平行四邊形對邊必須相等，故 4 枝飲管需為兩對相等長度（6、6、9、9）。', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, '想砌一個「等腰梯形」，下列哪一組邊長最合適？',
        '上底 5 cm、下底 9 cm、兩腰各 6 cm',
        ['上底 7 cm、下底 7 cm、兩腰各 6 cm', '四條邊都是 6 cm', '上底 5 cm、下底 9 cm、兩腰 4 cm 和 7 cm'],
        '等腰梯形必須「兩腰相等」且「上下底不等長」（若上下底同為 7 cm 則成平行四邊形！）。', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, '在一個梯形中，互相平行的那一組對邊稱為甚麼？',
        '上底和下底', ['兩條腰', '對角線', '高和斜邊'],
        '梯形中互相平行的那一對邊是「上底」和「下底」（即使梯形打橫放，平行對邊仍是上下底！）。', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, '伸縮鐵閘、衣架架子常設計成「平行四邊形」網格，是利用了平行四邊形的甚麼特性？',
        '容易拉動變形（不具穩定性）', ['絕對不會變形（具穩定性）', '只有一組平行邊', '四個角固定是直角'],
        '三角形具穩定性不易變形；平行四邊形易於活動伸縮變形，適合做伸縮閘門。', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, '平行四邊形和梯形都有多少條邊和多少個角？',
        '4 條邊、4 個角', ['3 條邊、3 個角', '4 條邊、2 個角', '5 條邊、5 個角'],
        '兩者都屬於四邊形，各有 4 條直邊和 4 個角。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, '在釘板上圍了一個長方形（上底長 5 格、下底長 5 格）。如果只把右上角的橡筋向右拉長 2 格（變成上底 7 格、下底 5 格），它會變成甚麼四邊形？',
        '直角梯形', ['平行四邊形', '正方形', '菱形'],
        '上下底仍然平行但長度不再相等（7 ≠ 5），且左邊保留兩個直角，故變成「直角梯形」！',
        { mode: 'mc', trap: '釘板拉動單一頂點令平行四邊形變梯形' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, '一個梯形「最多」可以有多少個直角？',
        '2 個', ['1 個', '3 個', '4 個'],
        '若一個四邊形有 3 個直角，第 4 個角也必為直角，便成為長方形（兩組對邊平行，不再是梯形！）。故梯形最多只有 2 個直角！',
        { mode: 'mc', trap: '梯形不可能有 3 個或 4 個直角' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, '一個梯形「最多」可以有多少條邊的長度相等？',
        '3 條', ['2 條', '4 條', '0 條'],
        '若 4 條邊全相等就是菱形／正方形（兩組平行邊，不是梯形）；但「上底 ＝ 左腰 ＝ 右腰」的等腰梯形可以有 3 條邊相等！',
        { mode: 'mc', trap: '梯形最多 3 條邊相等（4 條則變菱形）' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, '把一個梯形旋轉 90° 打橫擺放，使互相平行的對邊變成左邊和右邊。它還是一個梯形嗎？',
        '是，圖形的形狀不會因旋轉方向而改變', ['不是，梯形的平行邊必須在上下', '變成平行四邊形', '變成長方形'],
        '只要仍「只有一組對邊平行」，無論旋轉到甚麼角度，它依然是梯形！',
        { mode: 'mc', trap: '圖形旋轉後形狀不變' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, '把長方形框架推斜變成一般平行四邊形，它的四條邊長度和四個角有甚麼變化？',
        '四條邊長度不變；四個直角變成兩個銳角和兩個鈍角',
        ['四條邊變短了；四個角仍是直角', '對邊不再相等；變成梯形', '四條邊變長了；出現兩個直角'],
        '框架邊長沒變，故對邊仍然相等且平行；但 4 個 90° 變成 2 個銳角和 2 個鈍角。',
        { mode: 'mc', trap: '框架拉斜邊長不變而角變' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, '在「正方形、長方形、一般平行四邊形、直角梯形、等腰梯形」中，共有多少種圖形具有「兩組對邊平行」？（全對才給分）',
        '3 種（正方形、長方形、一般平行四邊形）', ['1 種（只有一般平行四邊形）', '2 種（長方形和正方形）', '5 種全部都有'],
        '兩種梯形都只有一組平行邊；正方形、長方形與一般平行四邊形共有 3 種具兩組平行邊。',
        { mode: 'mc', trap: '四邊形家族分類易漏計正方形和長方形' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '（應用題）一個等腰梯形的上底長 ' + top + ' cm、下底長 ' + bot + ' cm，其中一條腰長 ' + leg + ' cm。用一條長 30 cm 的絲帶圍繞這個等腰梯形外圍一圈，絲帶足夠嗎？餘下或欠缺多少 cm？',
        '足夠，餘下 ' + (30 - p) + ' cm', ['不足夠，欠 ' + (30 - p) + ' cm', '足夠，餘下 ' + (30 - top - bot - leg) + ' cm', '剛好用完'],
        '等腰梯形兩腰均長 ' + leg + ' cm，周界 ＝ ' + top + ' ＋ ' + bot + ' ＋ ' + leg + ' ＋ ' + leg + ' ＝ ' + p + ' cm ＜ 30 cm，餘下 30 － ' + p + ' ＝ ' + (30 - p) + ' cm。',
        { mode: 'word', trap: '等腰梯形須加兩條腰求周界' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '（思考題）從一個上底 ' + top + ' cm、下底 ' + bot + ' cm、左腰 ' + leg + ' cm 的梯形中，沿平行於左腰的方向剪一刀，分出一個平行四邊形和一個三角形。這個三角形的底邊長多少 cm？',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        '分出的平行四邊形上下底都是 ' + top + ' cm，故原下底剩下的部分（即三角形的底）＝ ' + bot + ' － ' + top + ' ＝ ' + (bot - top) + ' cm！',
        { mode: 'word', trap: '梯形分割平行四邊形與三角形底邊關係' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, '看附圖三角形的三條邊長，這是一個甚麼三角形？',
        '等邊三角形', ['不等邊三角形', '直角三角形', '鈍角三角形'],
        '三條邊都長 ' + s + ' cm（三邊全等），故是等邊三角形。',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, '看附圖三角形的邊長，這是一個甚麼三角形？',
        '等腰三角形', ['等邊三角形', '不等邊三角形', '直角三角形'],
        '有兩條邊長度相等（各 ' + leg + ' cm），另一條不同，是等腰三角形。',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, '看附圖，這個三角形有一個直角且三邊長度各不相同（6 cm、8 cm、10 cm），它稱為甚麼三角形？',
        '直角三角形', ['等邊三角形', '等腰三角形', '等腰直角三角形'],
        '有一個直角且三邊不等，屬於直角三角形（非等腰）。',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, '看附圖，這個三角形有一個直角，且夾直角的兩條邊均長 ' + s + ' cm。它同時具備哪兩種三角形身分？',
        '等腰直角三角形（既是等腰，也是直角三角形）',
        ['等邊直角三角形', '不等邊直角三角形', '只是等腰三角形，不是直角三角形'],
        '既有兩邊相等又有一個直角，稱為「等腰直角三角形」。',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, '一個等邊三角形的一條邊長 ' + s + ' 厘米，它的周界是多少厘米？',
        p + ' 厘米', [(s * 4) + ' 厘米', (s * 2) + ' 厘米', (s + 3) + ' 厘米'],
        '等邊三角形三邊相等：' + s + ' × 3 ＝ ' + p + ' 厘米。', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, '用一條長 ' + p + ' cm 的鐵線剛好圍成一個等邊三角形，它的邊長是多少 cm？',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        '邊長 ＝ ' + p + ' ÷ 3 ＝ ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, '一個等腰三角形的底長 ' + base + ' cm，其中一條腰長 ' + leg + ' cm，它的周界是多少 cm？',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        '兩條腰都是 ' + leg + ' cm，周界 ＝ ' + leg + ' ＋ ' + leg + ' ＋ ' + base + ' ＝ ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, '一個等腰三角形的周界是 ' + p + ' cm，底邊長 ' + base + ' cm，每條腰長多少 cm？',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        '腰長 ＝ (' + p + ' － ' + base + ') ÷ 2 ＝ ' + (p - base) + ' ÷ 2 ＝ ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, '單車車架、橋樑鋼架常造成「三角形」結構，是利用了三角形的甚麼特性？',
        '穩固不易變形（具穩定性）', ['容易拉長縮短', '三條邊一定一樣長', '一定有直角'],
        '三角形三邊長度固定後形狀不能改變，具有極高的穩定性。', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, '一個等邊三角形的三個內角有甚麼特性？',
        '三個角全部相等（都是銳角）', ['有一個直角和兩個銳角', '有一個鈍角和兩個銳角', '三個角大小不同'],
        '等邊三角形三邊相等、三角也完全相等（都是 60° 銳角）。', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, '下列哪一組邊長圍成的是「不等邊三角形」？',
        '5 cm、7 cm、9 cm', ['6 cm、6 cm、8 cm', '7 cm、7 cm、7 cm', '5 cm、5 cm、8 cm'],
        '5、7、9 三條邊長度全不相同，故是不等邊三角形。', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, '桌面有 4 cm、7 cm、7 cm、10 cm 四枝飲管，要選 3 枝砌成一個等腰三角形，可以怎樣選？',
        '選 7 cm、7 cm 和 4 cm（或 7 cm、7 cm 和 10 cm）',
        ['選 4 cm、7 cm 和 10 cm', '只能用 4 枝一起砌', '無法砌成等腰三角形'],
        '必須包含兩枝相等的 7 cm 作腰，配 4 cm 或 10 cm 作底均可（7＋7＞10）。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, '按照香港小學數學分類定義，下列哪一句說法是「正確」的？',
        '所有等邊三角形都屬於等腰三角形',
        ['等邊三角形不屬於等腰三角形', '所有等腰三角形都是等邊三角形', '等邊三角形可以是直角三角形'],
        '等腰三角形定義為「至少有兩條邊相等」，等邊三角形三邊相等，當然滿足「至少兩邊相等」，故必定屬於等腰三角形！',
        { mode: 'mc', trap: '香港集合包含定義：等邊屬等腰' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, '一個三角形「最多」可以有多少個直角？',
        '1 個', ['2 個', '3 個', '0 個'],
        '如果有 2 個直角，兩條邊會互相平行而無法相交成第三個頂點（且內角和超過 180°），故最多只能有 1 個直角！',
        { mode: 'mc', trap: '三角形最多只有 1 個直角' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, '小晴說：「我可以畫出一個【等邊直角三角形】。」你同意嗎？為甚麼？',
        '不同意，等邊三角形三個角相等（都是銳角），不可能有直角',
        ['同意，把等邊三角形拉正就有直角', '同意，正方形剪一半就是等邊直角三角形', '不同意，等邊三角形有鈍角'],
        '正方形剪一半是「等腰」直角三角形（斜邊比直角邊長），絕不是等邊直角三角形！等邊三角形必定三個角都是 60° 銳角！',
        { mode: 'mc', trap: '等腰直角誤作等邊直角' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, '下列哪一組長度的飲管「不能」圍成一個三角形？（留心兩短邊之和！）',
        '3 cm、4 cm、8 cm', ['4 cm、5 cm、6 cm', '5 cm、5 cm、8 cm', '6 cm、7 cm、10 cm'],
        '3 ＋ 4 ＝ 7 ＜ 8，兩條短邊加起來還不夠最長邊長，無法合攏圍成三角形！',
        { mode: 'mc', trap: '兩短邊之和須大於第三邊' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, '用長 4 cm、5 cm 和 9 cm 的三枝飲管首尾相連，能否圍成一個三角形？',
        '不能，因為 4 ＋ 5 ＝ 9，只會疊成一條直線',
        ['可以，圍成不等邊三角形', '可以，圍成直角三角形', '可以，圍成等腰三角形'],
        '兩短邊之和必須「嚴格大於」第三邊（4 ＋ 5 ＝ 9 只能拉平疊成直線，圍不出三角形！）。',
        { mode: 'mc', trap: '兩短邊和等於第三邊仍不能成三角形' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, '一個等腰三角形其中兩條邊分別長 3 cm 和 7 cm，這個等腰三角形的周界是多少 cm？（小心驗證能否圍成！）',
        '17 cm', ['13 cm', '13 cm 或 17 cm 都可以', '10 cm'],
        '若腰為 3 cm：3 ＋ 3 ＝ 6 ＜ 7 圍不成三角形！故腰必須是 7 cm，三邊為 7、7、3，周界 ＝ 7 ＋ 7 ＋ 3 ＝ 17 cm！',
        { mode: 'fill', trap: '等腰三角形兩邊求周界須用三邊不等式篩除假解' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '（列式應用題）把一條剛好圍成邊長 ' + sqS + ' cm 正方形的鐵線拆開，改圍成一個等邊三角形，這個等邊三角形的邊長是多少 cm？',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        '鐵線總長 ＝ ' + sqS + ' × 4 ＝ ' + p + ' cm；等邊三角形邊長 ＝ ' + p + ' ÷ 3 ＝ ' + triS + ' cm。',
        { mode: 'word', trap: '周界守恆跨圖形轉換' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '（思考題）信封內藏著一個三角形，只露出「一個銳角」，這個三角形可能是哪一種？',
        '銳角、直角或鈍角三角形都有可能',
        ['一定是銳角三角形', '一定是等邊三角形', '一定不是鈍角三角形'],
        '任何三角形都至少有 2 個銳角！所以單憑露出 1 個銳角無法確定其餘兩角，三種三角形皆有可能！',
        { mode: 'mc', trap: '任何三角形至少有兩個銳角' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['校門', '操場', '圖書館', '音樂室', '涼亭', '飯堂', '視藝室', '禮堂', '花園'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, '北方'], [7, '南方'], [5, '東方'], [3, '西方']]);
      return H.mkQ(1, '看附圖校園地圖，「' + m.items[pack[0]] + '」在「' + m.items[4] + '」的哪一個方向？',
        pack[1], ['北方', '南方', '東方', '西方'].filter(function (x) { return x !== pack[1]; }),
        '以' + m.items[4] + '為中心，' + m.items[pack[0]] + '位於它的' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, '北方'], [7, '南方'], [5, '東方'], [3, '西方']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, '看附圖，位於「' + m.items[4] + '」的【' + pack[1] + '】是甚麼地方？',
        m.items[pack[0]], bads,
        '由' + m.items[4] + '望向' + pack[1] + '正是' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, '在一般標準地圖上，如果正上方是「北方」，那麼正左方和正右方分別是甚麼方向？',
        '左方是西方，右方是東方', ['左方是東方，右方是西方', '左方是南方，右方是北方', '左方是北方，右方是南方'],
        '標準地圖口訣：「上北、下南、左西、右東」。', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['東方', '西方'], ['西方', '東方'], ['北方', '南方'], ['南方', '北方']]);
      return H.mkQ(1, '與「' + pack[0] + '」完全相反的方向是哪一方？',
        pack[1], [pack[0], pack[0] === '東方' || pack[0] === '西方' ? '北方' : '東方', pack[0] === '東方' || pack[0] === '西方' ? '南方' : '西方'],
        '東對西、南對北，故相反方向為' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, '看附圖，小明從「' + m.items[0] + '」出發，先向東走 1 格，再向南走 1 格，他會到達甚麼地方？',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' →（向東）' + m.items[1] + ' →（向南）' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, '看附圖，小晴從「' + m.items[6] + '」出發，先向北走 2 格，再向東走 1 格，到達甚麼地方？',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' 向北 2 格到 ' + m.items[0] + '，再向東 1 格到 ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, '看附圖，從「' + m.items[6] + '」出發沿方格邊走（不可斜走），要到達「' + m.items[2] + '」，下列哪一條路線正確？',
        '向東走 2 格，再向北走 2 格',
        ['向西走 2 格，再向北走 2 格', '向東走 2 格，再向南走 2 格', '向東走 1 格，再向北走 2 格'],
        m.items[6] + '在左下角，' + m.items[2] + '在右上角，須向東 2 格、向北 2 格。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, '在戶外使用指南針辨認方向時，標示「N」的磁針一端永遠指向哪一個方向？',
        '北方', ['南方', '東方', '西方'],
        '英文 N 代表 North（北方），S 代表 South（南方），E 代表 East（東方），W 代表 West（西方）。', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, '方格地圖上每走 1 格代表實際距離 ' + stepM + ' 米。嘉欣先向北走 2 格，再向東走 ' + (steps - 2) + ' 格，她一共走了多少米？',
        dist + ' 米', [(stepM * 2) + ' 米', steps + ' 米', (dist + stepM) + ' 米'],
        '共走了 ' + steps + ' 格：' + stepM + ' × ' + steps + ' ＝ ' + dist + ' 米。', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['北', '東'], ['東', '南'], ['南', '西'], ['西', '北']]);
      return H.mkQ(1, '你原本面向「' + pack[0] + '方」，向右轉一個直角後，現在面向哪一個方向？',
        pack[1] + '方', [pack[0] + '方', pack[1] === '東' || pack[1] === '西' ? '南方' : '西方', pack[1] === '東' ? '西方' : '東方'],
        '向右轉 ＝ 順時針轉 90°（北→東→南→西→北），由' + pack[0] + '方轉向' + pack[1] + '方。', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, '看附圖，「' + m.items[8] + '」在「' + m.items[2] + '」的哪一個方向？',
        '南方', ['北方', '東方', '西方'],
        m.items[8] + '在' + m.items[2] + '的正下方，故在南方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, '看附圖，「' + m.items[3] + '」在「' + m.items[5] + '」的哪一個方向？',
        '西方', ['東方', '北方', '南方'],
        m.items[3] + '在' + m.items[5] + '的正左方，故在西方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, '看附圖，志豪從「' + m.items[0] + '」出發，先向東走 2 格，再向南走 2 格，最後向西走 1 格。他停在甚麼地方？',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' →（東 2）' + m.items[2] + ' →（南 2）' + m.items[8] + ' →（西 1）' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: '三步轉折追蹤定位' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, '看附圖，小朗從某個地方出發，先向東走 1 格，再向南走 1 格，最後到達「' + m.items[5] + '」。請問他【原本】是從甚麼地方出發的？',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        '倒推須反方向倒序行：由' + m.items[5] + '向北 1 格到' + m.items[2] + '，再向西 1 格回到起點' + m.items[1] + '！',
        { mode: 'mc', svg: m.svg, trap: '倒推起點須反向倒序' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, '小明上學時由家出發，先向【北】走 300 米，再向【東】走 200 米到達學校。放學時他沿原路回家，應怎樣走？',
        '先向西走 200 米，再向南走 300 米',
        ['先向南走 300 米，再向西走 200 米', '先向東走 200 米，再向北走 300 米', '先向西走 300 米，再向南走 200 米'],
        '原路折返必須「先走後段再走前段」且「每段方向相反」：先向西 200 米，再向南 300 米！',
        { mode: 'mc', trap: '回程忘記倒轉先後次序' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + '在' + pl[1] + '的正南方 400 米處。請問' + pl[1] + '在' + pl[0] + '的哪一個方向？',
        '正北方', ['正南方', '正東方', '正西方'],
        '主客對調方向取相反：' + pl[1] + '在' + pl[0] + '的正北方。',
        { mode: 'mc', trap: '觀測參考點互換方向反轉' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, '當你面向「南方」站立時，你的【左面】是哪一個方向？（小心不要背成左西右東！）',
        '東方', ['西方', '北方', '南方'],
        '「左西右東」只適用於面向北方！面向南方時身體轉了 180°，左面變成東方、右面變成西方！',
        { mode: 'mc', trap: '面向南方誤套用左西右東' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, '機械人從起點出發，先向北走 4 格，再向東走 3 格，然後向南走 4 格。它要直接回到起點，最後應怎樣走？',
        '向西走 3 格', ['向東走 3 格', '向南走 4 格', '向北走 4 格'],
        '向北 4 格與向南 4 格互相抵消，現位於起點正東 3 格處，故向西走 3 格即回起點！',
        { mode: 'mc', trap: '南北抵消後求回起點向量' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '（應用題）在筆直的東西向海濱長廊上，小軒由碼頭出發，先向東慢跑 ' + e + ' 米，再轉身向西跑 ' + w + ' 米。他現在距離碼頭多少米？在碼頭的哪一方？',
        '距離碼頭 ' + net + ' 米，在碼頭的東方',
        ['距離碼頭 ' + (e + w) + ' 米，在碼頭的東方', '距離碼頭 ' + net + ' 米，在碼頭的西方', '距離碼頭 200 米，在碼頭的西方'],
        '先東 ' + e + ' 米再回頭向西 ' + w + ' 米，淨位移 ＝ ' + e + ' － ' + w + ' ＝ ' + net + ' 米，仍在碼頭東方（留意問的是「距離碼頭多遠」，非共跑了多遠 700 米！）。',
        { mode: 'mc', trap: '區分「距起點距離」與「共走總路程」' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '（應用題）看附圖，相鄰每走 1 格代表 40 米（不可斜走）。小晴想從「' + m.items[0] + '」走到「' + m.items[8] + '」，途中必須先經過「' + m.items[4] + '」取物。她最少要走多少格？合共是多少米？',
        '最少 4 格，共 160 米', ['最少 2 格，共 80 米', '最少 3 格，共 120 米', '最少 5 格，共 200 米'],
        '由左上到中央最少 2 格（東 1 南 1），由中央到右下最少 2 格（東 1 南 1），共 4 格 ＝ 4 × 40 ＝ 160 米。',
        { mode: 'word', svg: m.svg, trap: '網格曼哈頓最短步數換算米數' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['蘋果', '橙', '香蕉', '提子', '西瓜', '芒果'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, '人數', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, '看附圖棒形圖（一格代表 1 人），最喜歡吃「' + b.cats[idx] + '」的同學有多少人？',
        b.vals[idx] + ' 人', [(b.vals[idx] + 1) + ' 人', (b.vals[idx] - 1) + ' 人', (b.vals[idx] * 2) + ' 人'],
        b.cats[idx] + '的柱條高度對準 ' + b.vals[idx] + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, '看附圖棒形圖（一格代表 2 人），喜歡「' + b.cats[idx] + '」的有多少人？',
        b.vals[idx] + ' 人', [(b.vals[idx] / 2) + ' 人', (b.vals[idx] + 2) + ' 人', (b.vals[idx] - 2) + ' 人'],
        '縱軸每 1 格代表 2 人，' + b.cats[idx] + '佔 ' + (b.vals[idx] / 2) + ' 格 ＝ ' + b.vals[idx] + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, '看附圖棒形圖（一格代表 5 人），喜歡「' + b.cats[idx] + '」的有多少人？',
        b.vals[idx] + ' 人', [(b.vals[idx] / 5) + ' 人', (b.vals[idx] + 5) + ' 人', (b.vals[idx] - 5) + ' 人'],
        '每 1 格代表 5 人，故 ' + b.cats[idx] + ' 有 ' + b.vals[idx] + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, '觀察附圖的棒形圖，縱軸每「1 格」代表多少人？',
        step + ' 人', [step === 1 ? '2 人' : '1 人', step === 5 ? '10 人' : '5 人', (step * 4) + ' 人'],
        '看縱軸由 0 跳到第一條格線是 ' + step + '，故每格代表 ' + step + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, '根據附圖，哪一種水果最受同學歡迎？',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + '的棒最高（' + mx + ' 人），故最受歡迎。',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, '根據附圖，哪一種水果最少同學選擇？',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + '的棒最矮（' + mn + ' 人）。',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, '根據附圖，這次調查一共訪問了多少位同學？',
        tot + ' 位', [(tot - b.vals[0]) + ' 位', (tot + step) + ' 位', (tot / step) + ' 位'],
        '把四組人數相加：' + b.vals.join(' ＋ ') + ' ＝ ' + tot + ' 位。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, '根據附圖，最多人喜歡和最少人喜歡的水果相差多少人？',
        (mx - mn) + ' 人', [(mx + mn) + ' 人', mx + ' 人', ((mx - mn) / step) + ' 人'],
        mx + ' － ' + mn + ' ＝ ' + (mx - mn) + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, '在一幅「一格代表 5 本」的棒形圖上，要表示 ' + val + ' 本故事書，柱條應畫多少格？',
        grids + ' 格', [val + ' 格', (grids + 1) + ' 格', (grids * 2) + ' 格'],
        val + ' ÷ 5 ＝ ' + grids + ' 格。', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, '根據附圖，喜歡「' + b.cats[0] + '」和「' + b.cats[1] + '」的同學合共有多少人？',
        sum + ' 人', [Math.abs(b.vals[0] - b.vals[1]) + ' 人', (sum + 5) + ' 人', (b.vals[2] + b.vals[3]) + ' 人'],
        b.vals[0] + ' ＋ ' + b.vals[1] + ' ＝ ' + sum + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, '製作一幅完整的棒形圖，必須包括標題、類別名稱、縱軸刻度，而且各條棒的「闊度」應該怎樣？',
        '每條棒闊度相等，且棒與棒之間的間距也應相等',
        ['越多人的那一條棒要畫得越闊', '可以隨意畫不同闊度', '棒形圖不需要寫標題'],
        '棒形圖只能用「長度（高度）」代表數值，各條棒的闊度與間距必須劃一才不會誤導讀者。', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['籃球', '足球', '泳隊', '田徑'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, '看附圖，參加「足球」的人數是參加「籃球」的多少倍？',
        '2 倍', ['10 倍', '3 倍', '4 倍'],
        '足球 20 人 ÷ 籃球 10 人 ＝ 2 倍。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, '人數', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['星期一', '星期二', '星期三', '星期四'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, '觀察附圖棒形圖（縱軸每 1 格代表 2 本，柱頂不標數字），「' + cats[idx] + '」的柱條剛停在兩線正中央（半格），代表借出多少本？',
        vals[idx] + ' 本', [(vals[idx] - 1) + ' 本', (vals[idx] + 1) + ' 本', ((vals[idx] - 1) / 2) + ' 本'],
        '一格代表 2 本，所以「半格」代表 1 本！' + cats[idx] + '高 ' + ((vals[idx] - 1) / 2) + ' 格半 ＝ ' + vals[idx] + ' 本。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, '本數', true), trap: '一格代表 2 之半格讀數' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, '在一幅「一格代表 2 人」的棒形圖中，要表示 ' + val + ' 人，柱條應該畫多少格高？',
        whole + ' 格半', [val + ' 格', (whole + 1) + ' 格', whole + ' 格'],
        val + ' ÷ 2 ＝ ' + whole + ' 格餘 1 人，1 人佔半格，故要畫 ' + whole + ' 格半！',
        { mode: 'mc', trap: '奇數在一格代表 2 須畫半格' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['繪畫', '書法', '圍棋', '唱歌'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, '根據附圖，「繪畫」班需要再增加多少人，人數才會與最多人的興趣班一樣多？',
        '15 人', ['10 人', '25 人', '35 人'],
        '最多是書法 25 人，繪畫現有 10 人，需增加 25 － 10 ＝ 15 人。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, '人數', false), trap: '補齊差額達最高組' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['紅色', '藍色', '黃色', '綠色'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, '根據附圖，喜歡「紅色和藍色」的總人數，比喜歡「黃色」的多多少人？',
        '5 人', ['25 人', '10 人', '15 人'],
        '紅＋藍 ＝ 15 ＋ 10 ＝ 25 人；比黃色 20 人多 25 － 20 ＝ 5 人。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, '人數', false), trap: '兩步讀圖先加後減' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['巴士', '港鐵', '小巴', '步行'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, '看附圖棒形圖（縱軸每 1 格代表 2 人），四種交通工具【合共】統計了多少位學生？（小心每格代表 2 人！）',
        '28 位', ['14 位', '24 位', '30 位'],
        '各組人數為 6 ＋ 10 ＋ 4 ＋ 8 ＝ 28 位（切勿只數格數 3＋5＋2＋4 ＝ 14！）。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, '人數', true), trap: '忘記每格代表 2 而直接數格數' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, '根據附圖，借書量【超過 12 本】的班別合共借了多少本書？',
        '35 本', ['55 本', '20 本', '25 本'],
        '超過 12 本的是 3B（15）和 3C（20），合共 15 ＋ 20 ＝ 35 本。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, '本數', false), trap: '條件篩選後加總' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['蛋撻', '菠蘿包', '雞尾包', '腸仔包'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '（列式應用題）附圖是麵包店一小時內售出的四款麵包數量，每款麵包一律售 ' + p + ' 元。麵包店這一小時共收得多少元？',
        tot + ' 元', [(20 * p) + ' 元', (60 + p) + ' 元', ((60 - 10) * p) + ' 元'],
        '總個數 ＝ 20 ＋ 15 ＋ 10 ＋ 15 ＝ 60 個；總收入 ＝ 60 × ' + p + ' ＝ ' + tot + ' 元。',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, '個數', false), trap: '讀圖求總和再乘單價' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['春', '夏', '秋'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '（列式應用題）3A 班共有 ' + totalClass + ' 位同學，每人只選一個最喜歡的季節。附圖已畫出春、夏、秋三季的人數（每 1 格代表 2 人）。請問選擇「冬季」的有多少人？在棒形圖上應畫多少格高？',
        winter + ' 人，畫 ' + (winter / 2) + ' 格',
        [winter + ' 人，畫 ' + winter + ' 格', '8 人，畫 4 格', '12 人，畫 6 格'],
        '春＋夏＋秋 ＝ 6 ＋ 10 ＋ 8 ＝ 24 人；冬季 ＝ ' + totalClass + ' － 24 ＝ ' + winter + ' 人；一格代表 2 人，應畫 ' + winter + ' ÷ 2 ＝ ' + (winter / 2) + ' 格！',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, '人數', false), trap: '反推缺組人數再換算格數' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* LearnMore HK P3 Real-Exam Addon (+115 authentic HK school exam templates, appended at index >= 20) */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS;
  B.P3 = B.P3 || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"用中國數字寫出「60028」：______","六萬零二十八",[],"萬位是 6（六萬），千位和百位連續兩個 0 只讀一個「零」，十位和個位是二十八，故讀作「六萬零二十八」。 ｜ 評分紅線：多寫「零」或漏寫「零」均不給分。","fill","中間連續補零讀法",null],[1,"用阿拉伯數字寫出「九萬三千零四十」：______","93040",[],"萬位 9、千位 3、百位補 0、十位 4、個位補 0，寫作 93040。 ｜ 評分紅線：寫錯任何一位得 0 分。","fill","中間與末尾同時補零",null],[1,"在「74815」這個數裏：(a) 數字「4」在 ______ 位；(b) 數字「7」表示的數值是 ______。","(a) 千；(b) 70000",[],"由右至左依次為個、十、百、千、萬位；「4」在千位，「7」在萬位，數值是 70000。 ｜ 評分紅線：(b) 若誤寫「萬」而非「70000」得 0 分。","fill","數位與數值區分",null],[1,"下列哪一個數的萬位數字是 8，而百位數字是 0？","83045",["80345","38045","83405"],"83045 的萬位是 8、百位是 0；B 的千位是 0；C 的萬位是 3；D 的十位是 0。 ｜ 評分紅線：選 A 給分。","mc","雙重位值條件篩選",null],[1,"把以下各數由小至大排列（全對才給分）：76420，9986，76240，78015","9986 < 76240 < 76420 < 78015",[],"先看位數：四位數 9986 最小；再比較三個五位數的千位及百位：76240 < 76420 < 78015。 ｜ 評分紅線：全對才給分；常見失分為只看首位數字「9」誤把 9986 當最大。","fill","混入四位數干擾排序、全對才給分",null],[1,"看算柱寫出它表示的數：\n(a) 阿拉伯數字：______；(b) 中國數字讀作：______。","(a) 40520；(b) 四萬零五百二十",[],"萬位 4、千位 0、百位 5、十位 2、個位 0，即 40520，讀作四萬零五百二十。 ｜ 評分紅線：(a)、(b) 各佔一半分數。","fill","五柱算柱空位補零",{"kind":"abacus_5col","columns":["萬","千","百","十","個"],"beads":[4,0,5,2,0]}],[2,"依規律倒數填上適當的數：50002，50001，50000，______，______，______","49999，49998，49997",[],"每次減 1；50000 減 1 跨越萬位變成 49999，接著是 49998、49997。 ｜ 評分紅線：全對才給分；常見失分為寫成 59999 或 4999。","fill","跨千／跨萬連續退位倒數",null],[2,"用數字卡「0、3、5、7、8」每張只用一次，組成一個最小的五位雙數：______","30578",[],"萬位不能是 0，選最小的非零數字 3；個位必須是雙數，若把 0 放個位則十位起為 5、7、8 較大，把 8 放個位、0 放千位得 30578（比 35780 小）。 ｜ 評分紅線：寫 35780（未把 0 放千位）或 03578 均得 0 分。","fill","0不可放萬位、偶數／雙數個位限制",null],[2,"用數字卡「0、2、4、6、9」排出一個比 60000 大、比 62000 小的五位單數：______","60249（或 60429）",[],"比 60000 大且比 62000 小，萬位必為 6、千位必為 0；五位單數的個位必為唯一奇數 9；餘下 2 和 4 放百位與十位，得 60249 或 60429。 ｜ 評分紅線：答 60249 或 60429 均給分。","fill","區間範圍限制、單數限制",null],[3,"用火柴拼砌相連的等邊三角形：圖 1 用 3 枝，圖 2 用 5 枝，圖 3 用 7 枝，圖 4 用 9 枝。依此規律，拼砌圖 8 共需火柴 ______ 枝。","17",[],"每增加 1 個三角形只多用 2 枝火柴（共用 1 條邊）。圖 n 需 2 × n + 1 枝，故圖 8 需 2 × 8 + 1 = 17 枝。 ｜ 評分紅線：誤以 3 × 8 = 24 枝作答得 0 分。","fill","共用邊數列規律推理",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"填上適當的數：42059 = 40000 + ______ + 50 + ______","2000，9",[],"42059 由 4 個萬、2 個千、5 個十和 9 個一組成，故空位為 2000 和 9。 ｜ 評分紅線：每空 1 分。","fill","五位數展開式",null],[2,"用數字卡「0、2、4、7、9」每張只用一次，組成一個最大的五位單數：______","94207",[],"要令數值最大，把最大數字 9 放萬位；但個位必須是單數，故把較小的單數 7 留給個位，其餘 4、2、0 由大至小放千、百、十位，得 94207。 ｜ 評分紅線：若誤把 9 放個位寫 74209 或忘記單數條件寫 97420 均得 0 分。","fill","用五張數字卡組最大五位單數",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"由個位起逐位相加進位：3867 + 2594 = 6461。 ｜ 評分紅線：答案正確給分。","fill","四位數連續進位加法",null],[1,"5003 - 1768 = ?","3235",[],"連續跨位借位計算：5003 - 1768 = 3235。 ｜ 評分紅線：答案正確給分；學生常漏減百位與十位的借位。","fill","被減數中間連續有0退位",null],[1,"1425 - 678 - 349 = ?","398",[],"由左至右：1425 - 678 = 747；747 - 349 = 398。 ｜ 評分紅線：答案正確給分。","fill","三位數連減退位",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"個位 8×7=56（進 5），十位 0×7+5=5，百位 4×7=28，得 2856。 ｜ 評分紅線：答案正確給分。","fill","三位數乘一位數(中間有0)",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42，末尾補上 3 個 0，得 42000。 ｜ 評分紅線：漏寫或多寫 0 得 0 分。","fill","整千數乘一位數補零",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"百位 8÷8=1；十位 5 不夠 8 除須補 0；56÷8=7，故商是 107。 ｜ 評分紅線：常見錯誤答 17（漏寫十位 0）得 0 分。","fill","商中間有0忘記補零",null],[1,"619 ÷ 6 = ?（答案須寫出商及餘數）","103 … 1",[],"600 ÷ 6 = 100；19 ÷ 6 = 3 餘 1，故 619 ÷ 6 = 103 … 1。 ｜ 評分紅線：商與餘數必須全對；商漏寫中間 0（答 13…1）得 0 分。","fill","有餘數除法格式",null],[2,"下列哪一道除式的計算結果「沒有餘數」？","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64（整除）；314 ÷ 5 餘 4；429 ÷ 4 餘 1；265 ÷ 3 餘 1。 ｜ 評分紅線：選 C 給分。","mc","整除判別與無餘數檢驗",null],[3,"在除式「★ ÷ 7 = 28 … ▲」中，如果餘數 ▲ 是可能的最大整數，那麼被除數 ★ = ______。","202",[],"餘數必須小於除數 7，所以最大餘數 ▲ = 6；被除數 ★ = 28 × 7 + 6 = 196 + 6 = 202。 ｜ 評分紅線：誤把餘數當 7 得 203（0 分）。","fill","餘數必須小於除數反推最大被除數",null],[2,"集郵冊每頁最多可貼 8 張郵票。梓謙要把 139 張郵票全部放進集郵冊內，最少需要多少頁？（列寫橫式、答案及答句）","18 頁",[],"139 ÷ 8 = 17（頁）… 3（張）\n餘下的 3 張郵票仍需多用 1 頁：17 + 1 = 18（頁）\n答：最少需要 18 頁。 ｜ 評分紅線：橫式 139 ÷ 8 = 17 … 3（1分），加 1 進位步驟與答句 18 頁（2分）；只答 17 頁扣去答案分。","word","餘數邏輯：進一法(最少需要)",null],[2,"手工老師把一條長 1 米的絲帶，剪成每段長 8 厘米的小絲帶，最多可剪成 ______ 段，還餘絲帶 ______ 厘米。","12，4",[],"先統一單位：1 米 = 100 厘米；100 ÷ 8 = 12（段）… 4（厘米）。餘下 4 厘米不足再剪一段。 ｜ 評分紅線：全對才給分；常見失分為忘記把 1 米化為 100 厘米。","fill","餘數邏輯：去尾法、單位混用換算(米化厘米)",null],[3,"視藝老師有木顏色筆 189 枝，平均分給 8 個小組後，把餘下的木顏色筆全部分給第一組。第一組共有木顏色筆 ______ 枝。","28",[],"189 ÷ 8 = 23（枝）… 5（枝）；第一組原本分得 23 枝，加上餘下的 5 枝：23 + 5 = 28 枝。 ｜ 評分紅線：只答商 23 或餘數 5 均得 0 分。","fill","餘數邏輯：餘下全分給其中一組",null],[1,"果農把 144 個香梨每 6 個裝成一袋，再把每 4 袋放進一個紙箱內。果農共需要紙箱多少個？（列寫橫式、答案及答句）","6 個",[],"共需紙箱：144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6（個）\n答：果農共需要紙箱 6 個。 ｜ 評分紅線：橫式 144 ÷ 6 ÷ 4 或 144 ÷ (6 × 4) 均可，橫式錯全題 0 分。","word","連除雙層包裝",null],[2,"嘉年華攤位推出「4 人同行優惠共 76 元」。宇軒和 3 位同學一起玩該攤位遊戲，平均每人需付 ______ 元。","19",[],"宇軒連同 3 位同學合共 1 + 3 = 4 人，剛好符合 4 人優惠：76 ÷ 4 = 19 元。 ｜ 評分紅線：誤除以 3 得 0 分。","fill","隱藏數量：主角和三位朋友",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"先乘後減：48 × 9 = 432；620 - 432 = 188。 ｜ 評分紅線：由左至右錯算 (620 - 48) × 9 得 0 分。","fill","先乘後減運算次序",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"先計括號：134 - 58 = 76；再計乘法：7 × 76 = 532；最後相減：850 - 532 = 318。 ｜ 評分紅線：答案正確給分。","fill","先算括號再算乘法",null],[2,"2348 - 3000 + 852 = ?","200",[],"帶着符號搬家先加後減：(2348 + 852) - 3000 = 3200 - 3000 = 200。 ｜ 評分紅線：小三未學負數，須先合併兩個加數再減 3000。","fill","帶符號搬家避負數巧算",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"抽取公因數 7：(36 + 64) × 7 = 100 × 7 = 700。 ｜ 評分紅線：答案正確給分。","fill","乘法分配律湊整十巧算",null],[1,"一部平板電腦售 4280 元。家豪儲了 1895 元，妹妹儲了 1460 元。兩人合資購買這部平板電腦，尚欠多少元？（必須用括號列綜合式作答）","925 元",[],"尚欠金額：4280 - (1895 + 1460) = 4280 - 3355 = 925（元）\n答：尚欠 925 元。 ｜ 評分紅線：題目指明須用括號列式，若未用括號（例如寫成連減）依港式評分扣步驟分。","word","必須用括號列式、合資尚欠金額",null],[2,"運動鞋原價每對 385 元，季末減價現售每對 298 元。籃球隊買了 6 對運動鞋，共便宜了多少元？（必須用括號列式作答）","522 元",[],"共便宜了：(385 - 298) × 6 = 87 × 6 = 522（元）\n答：共便宜了 522 元。 ｜ 評分紅線：橫式 (385 - 298) × 6（1分），計算與答句（2分）；若誤算總現價 298 × 6 全題 0 分。","word","差價乘件數(便宜了多少)、必須用括號列式",null],[1,"陶瓷杯每個售 58 元，電熱水壺的售價比 4 個陶瓷杯少 45 元。電熱水壺的售價是多少元？","187 元",[],"電熱水壺售：58 × 4 - 45 = 232 - 45 = 187（元）\n答：電熱水壺的售價是 187 元。 ｜ 評分紅線：橫式正確給分。","word","倍數減差數混合應用",null],[2,"一箱橙有 54 個，一箱橙比一箱哈密瓜多 38 個。生果店購入 7 箱哈密瓜，共有哈密瓜多少個？","112 個",["266 個","378 個","644 個"],"一箱橙比一箱哈密瓜多 38 個，即一箱哈密瓜較少：54 - 38 = 16 個；7 箱共有 16 × 7 = 112 個。 ｜ 評分紅線：選 A 給分；干擾項 D = (54+38)×7 專測見「多」即加陷阱。","mc","逆向比較＋乘法",null],[1,"學校禮堂劃分為 5 個區域，每個區域有座位 125 個。家長日開會時，禮堂還餘空位 48 個，當時禮堂內共有家長多少人？","577 人",[],"共有家長：125 × 5 - 48 = 625 - 48 = 577（人）\n答：當時禮堂內共有家長 577 人。 ｜ 評分紅線：橫式、答案與名數齊全給分。","word","乘減求已入座人數",null],[2,"模型車每輛售 95 元，比毛公仔便宜 25 元。禮品店平均每天售出毛公仔 5 隻，一星期售出毛公仔共收得 ______ 元。","4200",[],"模型車比毛公仔便宜 25 元，即毛公仔較貴：95 + 25 = 120 元；一星期有 7 天，共收得 120 × 5 × 7 = 4200 元。 ｜ 評分紅線：常見失分：誤算 95 - 25 或忘記一星期是 7 天。","fill","逆向比較＋一星期隱藏數量",null],[3,"如果 ♥ - 18 + 35 = 82，那麼 ♥ = ？","65",["47","99","135"],"逆推法：82 - 35 = 47；47 + 18 = 65。驗算：65 - 18 + 35 = 47 + 35 = 82。 ｜ 評分紅線：選 B 給分。","mc","逆向還原符號算式",null],[3,"便利店汽水每罐售 9 元，現設「買 3 送 1」優惠。爸爸要買 12 罐汽水，最少需付 ______ 元。","81",[],"每「買 3 送 1」為一組共得 4 罐；12 ÷ 4 = 3 組，每組只付 3 罐錢，故共付 3 × 3 = 9 罐的價錢：9 × 9 = 81 元。 ｜ 評分紅線：誤以 9 × 12 = 108 元或只減 1 罐答 99 元均得 0 分。","fill","餘數邏輯＋買N送1組合思維",null],[1,"(145 + 55) × 6 = ?","1200",[],"先計括號：145 + 55 = 200；再乘 6：200 × 6 = 1200。 ｜ 評分紅線：答案正確給分。","fill","括號內加法後乘一位數",null],[1,"1800 - (1120 + 295) = ?","385",[],"先計括號：1120 + 295 = 1415；再算減法：1800 - 1415 = 385。 ｜ 評分紅線：答案正確給分。","fill","去括號先算括號減法",null],[1,"每箱餅乾有 8 盒，每盒有 15 塊餅乾。超級市場購入 5 箱餅乾，共有餅乾多少塊？","600 塊",[],"共有餅乾：15 × 8 × 5 = 15 × 40 = 600（塊）\n答：共有餅乾 600 塊。 ｜ 評分紅線：橫式正確給分；巧用 8 × 5 = 40 更易計算。","word","連乘求總數",null],[2,"超級市場 6 罐午餐肉共售 138 元，媽媽買 4 罐同樣的午餐肉，共需付多少元？","92 元",[],"共需付：138 ÷ 6 × 4 = 23 × 4 = 92（元）\n答：共需付 92 元。 ｜ 評分紅線：橫式 138 ÷ 6 × 4（1分），計算與答句（2分）。","word","先求單件價錢再乘件數(歸一法)",null]],"MATH-P3-12-MONEY3":[[2,"快餐店下午茶餐每份售 42 元，現推出「凡購買一份，即可以半價購買第二份」優惠。思敏和表姐合共買 2 份下午茶餐，共需付 ______ 元。","63",[],"第一份 42 元，第二份半價為 42 ÷ 2 = 21 元；合共需付 42 + 21 = 63 元。 ｜ 評分紅線：只答半價 21 元（未加第一份）或誤算 42 × 2 = 84 元均得 0 分。","fill","第二份半價促銷邏輯",null],[1,"(a) 2 張 50 元紙幣可換成 ______ 個 5 元硬幣；(b) 1 張 1000 元紙幣可換成 ______ 張 20 元紙幣。","(a) 20；(b) 50",[],"(a) 50 × 2 = 100 元，100 ÷ 5 = 20 個；(b) 1000 ÷ 20 = 50 張。 ｜ 評分紅線：每空 1 分。","fill","大額紙幣兌換",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 表示 ______ 個 1/12；(b) 9 個 1/9 等於整數 ______。","(a) 7；(b) 1",[],"7/12 由 7 個 1/12 組成；分子與分母相等的分數 9/9 等於 1。 ｜ 評分紅線：每空 1 分。","fill","分數單位概念",null],[2,"右圖是一個被均分成 10 等份的長方形，其中 3 份塗上了陰影。圖中的「白色部分」佔全圖的 ______。（用分數表示）","7/10",[],"全圖共 10 等份，陰影佔 3 份，題目問的是白色部分：10 - 3 = 7 份，佔全圖的 7/10。 ｜ 評分紅線：未看清題目誤寫陰影部分 3/10 得 0 分。","fill","問白色部分而非陰影部分",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"下列哪一個圖形的着色部分佔全圖的 1/3？","圖 B",["圖 A","圖 C","圖 D"],"分數的前提是把整體「平均分」成若干等份，只有圖 B 平均分成 3 等份並塗上 1 份。 ｜ 評分紅線：選 B 給分。","mc","必須「均分」才構成真分數",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"抽屜裏有星星貼紙 5 張和月亮貼紙 8 張。星星貼紙的數量佔全部貼紙的 ______。（用分數作答）","5/13",[],"全部貼紙共有 5 + 8 = 13 張，星星貼紙佔全部的 5/13。 ｜ 評分紅線：常見失分為誤用 8 作分母寫 5/8（0 分）。","fill","部分佔全部總數(先求和作分母)",null],[1,"下列哪一項分數比較是正確的？","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"同分子分數，分母愈小分數愈大，所以 3/5 > 3/11 正確；A、C、D 符號方向均顛倒。 ｜ 評分紅線：選 B 給分。","mc","同分子分母愈大數愈小",null],[1,"把以下分數由小至大排列（全對才給分）：4/7，4/11，4/5","4/11 < 4/7 < 4/5",[],"分子相同（皆為 4），分母愈大數值愈小，故 4/11 < 4/7 < 4/5。 ｜ 評分紅線：全對才給分。","fill","同分子排序、全對才給分",null],[2,"在括號內填上一個適當的整數，使「5 / ( ___ ) > 5 / 9」成立（須為真分數）：______","6、7 或 8（任一即可）",[],"分子相同皆為 5，要令分數大於 5/9，分母必須小於 9；又因為要成為真分數，分母必須大於 5，故可填 6、7 或 8。 ｜ 評分紅線：填 6、7 或 8 均給分；填大於或等於 9 得 0 分。","fill","同分子填合適分母",null],[1,"以下兩條等長紙條表示同一個整體：。依着色部分寫出等值分數：4/6 = ( ___ ) / 3。","2",[],"兩條紙條塗色長度完全相同，上條為 4/6，下條為 2/3，即 4/6 = 2/3。 ｜ 評分紅線：答案正確給分。","fill","看圖辨識等值分數",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"花店有 24 枝鬱金香，其中紅色的佔全部的 5/8，紅色鬱金香有 ______ 枝。","15",[],"把 24 枝平均分成 8 份，每份有 24 ÷ 8 = 3 枝；紅色佔 5 份，共有 3 × 5 = 15 枝。 ｜ 評分紅線：答案正確給分。","fill","求一組物件的幾分之幾",null],[3,"一盒朱古力有 20 粒，黑朱古力佔全部的 2/5，白朱古力佔「其餘」的 3/4。白朱古力有 ______ 粒。","9",[],"黑朱古力：20 ÷ 5 × 2 = 8 粒；其餘朱古力：20 - 8 = 12 粒；白朱古力佔其餘的 3/4：12 ÷ 4 × 3 = 9 粒。 ｜ 評分紅線：若直接算 20 的 3/4 得 15 粒（未看清「其餘」）得 0 分。","fill","承上題「佔其餘的幾分之幾」雙步陷阱",null],[3,"明軒吃了自己薄餅的 1/2，思穎也吃了自己薄餅的 1/2，兩人吃掉的薄餅大小「一定」相同嗎？","不一定相同，要看原本兩個薄餅是否一樣大",["一定相同，因為 1/2 = 1/2","明軒吃得較多","思穎吃得較多"],"分數表示的是「部分佔整體的比例」。如果兩個薄餅原本的尺寸（整體）不同，各自的 1/2 實際大小便會不同。 ｜ 評分紅線：選 B 給分；屬香港小學核心分數概念辨析高階題。","mc","不同整體的同一分數不能直接比較實數大小",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"同分母相加時分母保持 11 不變，分子相加：3 + 2 + 4 = 9，得 9/11。 ｜ 評分紅線：誤把分母也相加寫成 9/33 得 0 分。","fill","同分母分數連加不可加分母",null],[2,"哥哥買了一個薄餅與妹妹分享，兩人「各吃」了 2/7 個薄餅後，還餘薄餅多少個？","3/7 個",[],"兩人各吃 2/7 個即減去兩次 2/7。\n還餘薄餅：1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7（個）\n答：還餘薄餅 3/7 個。 ｜ 評分紅線：橫式只減一次 2/7（漏看「各吃」）全題 0 分。","word","整體「1」減同分母分數、「各吃」隱藏兩份",null],[1,"13/15 - 6/15 = ?","7/15",[],"同分母相減，分母保持 15 不變，分子 13 - 6 = 7，得 7/15。 ｜ 評分紅線：答案正確給分。","fill","同分母分數減法",null],[1,"俊朗用 5/12 小時緩步跑，然後再用 7/12 小時跳繩，他做運動共用了多少小時？","1 小時",[],"共用時間：5/12 + 7/12 = 12/12 = 1（小時）\n答：他做運動共用了 1 小時。 ｜ 評分紅線：須把 12/12 化簡為 1 小時才給滿分。","word","分數加起來剛好等於1小時",null]],"MATH-P3-08-MMKM":[[2,"單位換算：(a) 6 公里 35 米 = ______ 米；(b) 4 公斤 8 克 = ______ 克；(c) 70 毫米 = ______ 厘米。","(a) 6035；(b) 4008；(c) 7",[],"1 公里 = 1000 米，6000 + 35 = 6035 米；1 公斤 = 1000 克，4000 + 8 = 4008 克；1 厘米 = 10 毫米，70 ÷ 10 = 7 厘米。 ｜ 評分紅線：每空 1 分；(a) 誤寫 635、(b) 誤寫 408 或 48 均為 0 分。","fill","1000進制中間補零陷阱",null],[1,"填上合適的香港常用度量單位（毫米 / 厘米 / 米 / 公里 / 克 / 公斤）：\n(a) 一枚 10 元硬幣的厚度約 3 ______；\n(b) 港珠澳大橋全長約 55 ______；\n(c) 一位小三學生的體重約 28 ______。","(a) 毫米；(b) 公里；(c) 公斤",[],"硬幣厚度極小用毫米（mm）；跨海大橋距離用公里（km）；小學生體重用公斤（kg）。 ｜ 評分紅線：每空 1 分；必須使用香港術語（毫米／公里／公斤）。","fill","香港生活度量單位感",null],[2,"下列哪一項長度是最長的？","3 km 450 m",["3 公里 45 米","3405 米","345 m"],"全部化為米比較：A = 3045 m；B = 3405 m；C = 3450 m；D = 345 m。故 C 最長。 ｜ 評分紅線：選 C 給分。","mc","不同長度單位混排比較",null],[2,"細看直尺量度圖（每大格 1 cm、每小格 1 mm）：\n(a) 螢光筆長 ______ 毫米；(b) 萬字夾比螢光筆短 ______ 毫米。","(a) 72；(b) 45",[],"螢光筆長 82 - 10 = 72 毫米；萬字夾長 82 - 55 = 27 毫米；萬字夾比螢光筆短 72 - 27 = 45 毫米。 ｜ 評分紅線：每空 1 分；忘記減起點或寫成厘米均得 0 分。","fill","非零起點量度、厘米刻度轉毫米作答",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"螢光筆","startMm":10,"endMm":82},{"name":"萬字夾","startMm":55,"endMm":82}]}],[1,"要準確量度一塊擦膠的厚度，最適合選用以下哪一種量度工具？","厘米尺",["滾輪","捲尺","米尺"],"擦膠厚度約數毫米至十多毫米，厘米尺上刻有精細的毫米刻度，最適合量度。 ｜ 評分紅線：選 B 給分。","mc","小物件厚度合適工具",null],[1,"根據路線距離圖（單位：公里）：從屋苑前往泳池有兩條路線——經巴士站（4 km + 5 km），或經公園（6 km + 4 km）。爸爸駕車從屋苑往泳池，最短的路程是 ______ 公里。","9",[],"經巴士站：4 + 5 = 9 公里；經公園：6 + 4 = 10 公里；最短路程是 9 公里。 ｜ 評分紅線：答案正確給分。","fill","多路徑距離比較求最短路程",{"kind":"route_distance_map","nodes":["屋苑","巴士站","公園","泳池"],"edges":[["屋苑","巴士站",4],["巴士站","泳池",5],["屋苑","公園",6],["公園","泳池",4]]}],[1,"(a) 8 m 60 cm = ______ cm；(b) 35 km = ______ m。","(a) 860；(b) 35000",[],"1 m = 100 cm，800 + 60 = 860 cm；1 km = 1000 m，35 × 1000 = 35000 m。 ｜ 評分紅線：每空 1 分。","fill","米與厘米複名數轉單名數",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 克 = ______ 公斤 ______ 克（全對才給分）","5，84",[],"5084 克 = 5000 克 + 84 克 = 5 公斤 84 克。 ｜ 評分紅線：全對才給分。","fill","單名數轉複名數",null],[1,"一個木瓜重 1680 克，它比一個西瓜輕 1450 克。這個西瓜重多少克？","3130 克",[],"木瓜比西瓜輕，即西瓜較重。\n西瓜重：1680 + 1450 = 3130（克）\n答：這個西瓜重 3130 克。 ｜ 評分紅線：誤見「輕」字而用減法全題 0 分。","word","逆向重量比較(比西瓜輕)",null],[3,"細看天平平衡圖：。每隻梨重 ______ 克。","120",[],"砝碼總重 = 200 + 100 + 50 + 10 = 360 克；每隻梨重 360 ÷ 3 = 120 克。 ｜ 評分紅線：直接答總重 360 克（忘記除以 3）得 0 分。","fill","天平砝碼加總再平均求單件重",{"kind":"balance_scale","left":[{"item":"梨","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"根據平衡天平圖：。1 個 ▲ 的重量相等於 ______ 個 ■。","4",[],"2 個 ▲ = 8 個 ■，故 1 個 ▲ = 8 ÷ 2 = 4 個 ■。 ｜ 評分紅線：答案正確給分。","fill","天平圖形等量代換",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"把一盒連包裝重 1 公斤 250 克的月餅放在磅秤上，已知空鐵盒重 380 克，盒內的月餅淨重 ______ 克。","870",[],"1 公斤 250 克 = 1250 克；月餅淨重 = 1250 - 380 = 870 克。 ｜ 評分紅線：須先將複名數化為克再相減。","fill","磅秤連盒重減空盒重",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 升 5 毫升 = ______ 毫升；(b) 3 升 40 毫升 = ______ 毫升；(c) 2007 毫升 = ______ 升 ______ 毫升。","(a) 8005；(b) 3040；(c) 2，7",[],"1 升 = 1000 毫升。(a) 8000+5=8005；(b) 3000+40=3040；(c) 2007 = 2000+7 = 2 升 7 毫升。 ｜ 評分紅線：每題全對給分；(a) 誤寫 805 或 85 均得 0 分。","fill","升化毫升中間補雙零",null],[1,"填上適當的容量單位（升 / 毫升）：\n(a) 一包紙包檸檬茶約有 250 ______；\n(b) 一個家用湯鍋的容量約 4 ______；\n(c) 一個電熱水煲的容量約 2000 ______。","(a) 毫升；(b) 升；(c) 毫升",[],"紙包飲品用毫升；家用湯鍋約 4 升；2000 毫升即 2 升，剛好是電熱水煲容量（若填「升」會變 2000 升過大）。 ｜ 評分紅線：每空 1 分；(c) 刻意給大數 2000 測試數值配單位。","fill","香港容量術語（升／毫升）",null],[1,"下列哪一個日常容器的容量大於 1 升？","浴室水桶",["咖啡杯","罐裝汽水","飯碗"],"咖啡杯、罐裝汽水（約 330 mL）和飯碗的容量均小於 1 升；水桶容量約 8–10 升，大於 1 升。 ｜ 評分紅線：選 D 給分。","mc","1升容量大小比較常識",null],[1,"細看 500 mL 量杯圖（每大格 100 mL，分 2 小格即每小格 50 mL）：。量杯內有水 ______ 毫升。","350",[],"300 mL 加 1 小格（50 mL）= 350 毫升。 ｜ 評分紅線：答案正確給分。","fill","量杯每小格刻度讀取",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"把水壺和保溫杯分別注滿水，再把水全部倒進量杯：。水壺和保溫杯的容量相差 ______ mL。","750",[],"水壺容量 1400 mL，保溫杯容量 650 mL，相差 1400 - 650 = 750 mL。 ｜ 評分紅線：注意兩個量杯的總量程與每格代表量不同。","fill","兩個不同量程量杯讀數相減",{"kind":"measuring_cup_compare","cupA":{"name":"水壺","maxMl":2000,"waterMl":1400},"cupB":{"name":"保溫杯","maxMl":1000,"waterMl":650}}],[1,"把一個大水桶注滿水，全部倒進兩個 2 L 量杯中，剛好裝滿第一個量杯，第二個量杯水面停在 800 mL 刻度。大水桶的容量是 ______ 毫升。","2800",[],"2 L = 2000 mL；2000 + 800 = 2800 毫升。 ｜ 評分紅線：答 2 L 800 mL 未化單名數「毫升」須按題目單位要求扣分。","fill","多於一個量杯合計容量",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 升的果汁剛好可以倒滿 4 個相同大小的玻璃杯，每個玻璃杯的容量是 ______ 毫升。","250",[],"1 升 = 1000 毫升；1000 ÷ 4 = 250 毫升。 ｜ 評分紅線：答案正確給分。","fill","容器倒水倍數換算",null],[3,"把容量「小於 1 升」的杯子 P 注滿水，再把全部水倒進空水壺 Q 裏，水壺 Q 仍未注滿。下列哪一項推論「一定正確」？","杯子 P 的容量比水壺 Q 小",["水壺 Q 的容量大於 1 升","水壺 Q 的容量小於 1 升","杯子 P 與水壺 Q 的容量相同"],"P 全部的水倒進 Q 仍未滿，必然表示 Q 的容量 > P 的容量（即 P 較小）；但 Q 可以是 800 mL（小於 1 升）或 1500 mL（大於 1 升），故 A、B 均未必正確。 ｜ 評分紅線：選 C 給分；本題為港校高階邏輯必考陷阱。","mc","倒水未滿無法比較精準容量邏輯",null],[1,"一瓶橙汁有 2 升，浩然喝去了 450 毫升，這瓶橙汁還餘多少毫升？","1550 毫升",[],"2 升 = 2000 毫升。\n還餘橙汁：2000 - 450 = 1550（毫升）\n答：這瓶橙汁還餘 1550 毫升。 ｜ 評分紅線：未先將 2 升化為 2000 毫升而錯算 450 - 2 全題 0 分。","word","升與毫升統一單位再相減",null]],"MATH-P3-09-TIME24":[[1,"鐘面上的秒針走了 60 小格（即 1 圈），表示時間經過了多久？","1 分鐘",["1 秒","1 小時","60 分鐘"],"秒針走 1 小格是 1 秒，走 60 小格是 60 秒 = 1 分鐘。 ｜ 評分紅線：選 B 給分。","mc","秒針走一圈=1分鐘",null],[1,"子聰在計時器顯示 `00:14` 時開始綁鞋帶，完成時顯示 `00:41`。他綁鞋帶用了 ______ 秒。","27",[],"41 - 14 = 27 秒。 ｜ 評分紅線：答案正確給分。","fill","秒錶起止時間差",null],[1,"下列哪一個時間與 24 小時報時制的 `21:08` 相同？","9:08 p.m.",["9:08 a.m.","1:08 p.m.","11:08 p.m."],"21 - 12 = 9，屬於下午（p.m.），故為 9:08 p.m.。 ｜ 評分紅線：選 C 給分。","mc","24小時報時制轉12小時制",null],[2,"把以下時間改用「24 小時報時制」表示（全對才給分）：\n(a) 下午 4 時 05 分 = ______；\n(b) 上午 12 時 25 分（凌晨）= ______；\n(c) 下午 12 時 30 分 = ______。","(a) 16:05；(b) 00:25；(c) 12:30",[],"下午 4 時加 12 得 16:05；凌晨上午 12 時在 24 小時制寫作 00:25；正午過後下午 12 時不加 12，仍為 12:30。 ｜ 評分紅線：全對才給分；(b) 誤寫 12:25、(c) 誤寫 24:30 或 00:30 均得 0 分。","fill","午夜00時與正午12時轉換、全對才給分",null],[1,"社區圖書館的開放時間由 `09:30` 至 `20:30`，圖書館全日共開放 ______ 小時。","11",[],"20 時 30 分減去 9 時 30 分 = 11 小時。 ｜ 評分紅線：答案正確給分。","fill","營業總時數跨正午",null],[1,"中環往南丫島渡輪開出時間如下：`07:15、07:45、08:15、08:45`。渡輪每 ______ 分鐘開出一班；下一班渡輪將於 ______ 開出（用 24 小時報時制作答）。","30，09:15",[],"每兩班相隔 30 分鐘；08:45 加 30 分鐘為 09:15。 ｜ 評分紅線：每空 1 分；時間須寫足四位（09:15）。","fill","渡輪班次固定間距",null],[2,"機場巴士時間表為：`19:46、20:20、21:18、22:05、23:02`。\n(a) `21:18` 與 `22:05` 兩班車相隔 ______ 分鐘；\n(b) 爸爸在下午 9 時 25 分到達車站，他最少要等 ______ 分鐘才有車。","(a) 47；(b) 40",[],"(a) 21:18 到 22:00 是 42 分，再加 5 分共 47 分鐘；(b) 下午 9 時 25 分即 21:25，已錯過 21:18 班次，須等下一班 22:05：35 + 5 = 40 分鐘。 ｜ 評分紅線：每空 1 分；(b) 須先轉 24 小時制並辨認已錯過 21:18。","fill","巴士時間表跨小時相隔分鐘、趕車候車時間推算",null],[2,"電影放映時間全長 1 小時 50 分鐘，於 `15:20` 完場。這套電影在上午還是下午 ______ 時 ______ 分開場？（全對才給分）","下午 1 時 30 分",[],"15:20 減 1 小時 50 分鐘 = 13:30，轉為 12 小時制即下午 1 時 30 分。 ｜ 評分紅線：全對才給分；漏寫「下午」或未轉 12 小時制得 0 分。","fill","12小時制倒推開始時間",null],[3,"通宵巴士於 `23:35` 由市區開出，行車時間為 50 分鐘。巴士到達終點站的時間是 ______（用 24 小時報時制作答）。","00:25",[],"23:35 加 25 分鐘到達午夜 00:00，再加餘下 25 分鐘即 00:25。 ｜ 評分紅線：寫作 24:25 依香港小學 24 小時報時制規範（00:00–23:59）得 0 分。","fill","跨午夜24小時制計算",null],[1,"(a) 2026 年是平年，這年的 2 月有 ______ 天；(b) 每星期的第一天是星期 ______。","(a) 28；(b) 日",[],"平年 2 月有 28 天；香港課程規定每星期第一天是星期日。 ｜ 評分紅線：每空 1 分。","fill","平年閏年與每星期首日常識",null]],"MATH-P3-13-PARALLEL":[[1,"在英文字母 `E  H  K  M  V  Z` 中，含有「平行線」的字母有：______（全對才給分）。","E、H、M、Z",[],"E 有三條平行橫線；H 兩條豎線平行；M 兩側邊平行；Z 上下兩橫線平行；K 和 V 沒有平行線。 ｜ 評分紅線：全對才給分。","fill","平行線辨識、全對才給分",null]],"MATH-P3-15-TRIS":[[1,"把一條長 24 厘米的毛線平均剪成三段，用這三段毛線首尾相連可以拼成哪一種三角形？","等邊三角形",["直角三角形","不等邊三角形","等腰直角三角形"],"平均分成三段後，三條邊各長 8 厘米，三邊相等必拼成等邊三角形。 ｜ 評分紅線：選 A 給分。","mc","繩子平分三段拼三角形",null],[1,"觀察四個三角形：。\n(a) 等腰直角三角形：______；(b) 不等邊三角形：______；(c) 等邊三角形：______。","(a) B；(b) C；(c) A",[],"B 同時有兩邊相等和一個直角；C 三邊長度全不相等；A 三邊長度相等。 ｜ 評分紅線：每空 1 分。","fill","等腰直角三角形與等邊屬等腰(香港集合包容)",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"下列哪一組長度的飲管「不能」拼砌成一個三角形？","3 cm、4 cm、8 cm",["5 cm、5 cm、5 cm","4 cm、6 cm、7 cm","6 cm、6 cm、9 cm"],"三角形兩條較短邊的和必須大於最長邊。C 組中 3 + 4 = 7 < 8，故不能圍成三角形。 ｜ 評分紅線：選 C 給分。","mc","三角形任意兩邊和大於第三邊",null],[3,"沿一個正方形的一條對角線把它剪開，會得到兩個甚麼三角形？","等腰直角三角形",["等邊三角形","不等邊直角三角形","鈍角三角形"],"正方形四邊相等且四角皆為直角，沿對角線剪開後，每個三角形有兩條相等的邊且夾着一個直角，故是等腰直角三角形。 ｜ 評分紅線：選 C 給分；若改問長方形沿對角線剪開則為不等邊直角三角形。","mc","四邊形對角線分割成兩個全等三角形",null]],"MATH-P3-14-QUADS2":[[1,"右圖是一個平行四邊形 ABCD，已知 AB = 7 cm，BC = 5 cm（附圖不依比例繪畫）。不用直尺量度，AD 的長度是 ______ cm，CD 的長度是 ______ cm。","5，7",[],"平行四邊形的兩組對邊分別相等，故 AD = BC = 5 cm，CD = AB = 7 cm。 ｜ 評分紅線：每空 1 分。","fill","平行四邊形對邊相等",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"細看下列四邊形：（全對才給分）\n(a) 所有平行四邊形：______；\n(b) 沒有直角的平行四邊形：______；\n(c) 只有一組對邊平行的四邊形（梯形）：______。","(a) A、B、C、E；(b) C、E；(c) D",[],"按香港教育局課程集合包容定義，正方形、長方形和菱形均具兩組對邊平行，全屬平行四邊形；其中沒有直角的是 C 和 E；梯形 D 只有一組對邊平行。 ｜ 評分紅線：每小題全對才給分；(a) 若漏寫正方形 A、長方形 B 或菱形 E 得 0 分。","fill","香港集合包容定義：正方形、長方形、菱形皆屬平行四邊形",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"一個等腰梯形的上底長 4 cm，其中一條腰長 5 cm，下底的長度是上底的 3 倍。它的另一條腰長 ______ cm，下底長 ______ cm。","5，12",[],"等腰梯形兩條腰長度相等，故另一條腰長 5 cm；下底 = 4 × 3 = 12 cm。 ｜ 評分紅線：每空 1 分。","fill","等腰梯形兩腰相等＋倍數求下底",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"老師給小晴兩枝長 8 cm 和兩枝長 5 cm 的幾何條，她「不能」用這四枝幾何條首尾相連拼砌出哪一種四邊形？","菱形",["長方形","平行四邊形","鳶形（鷂形）"],"菱形的四條邊必須全部相等，但這裡只有兩組長度（8 cm 和 5 cm），故不能拼成菱形。 ｜ 評分紅線：選 C 給分。","mc","用4枝棒條拼砌四邊形",null],[2,"在 5×5 釘板上已有三個頂點 A(1,3)、B(3,3)、C(2,1) 連成兩條邊 AB 與 AC。要加上兩條直線組成一個平行四邊形 ABDC，第四個頂點 D 應設於哪一個格點？（須向右平移相同格數）","(4, 1)（由 C 向右移 2 格）",[],"邊 AB 由 (1,3) 向右平移 2 格到 (3,3)；對邊 CD 須與 AB 平行且等長，故由 C(2,1) 向右移 2 格得 D(4,1)。 ｜ 評分紅線：在互動／工作紙釘板上畫出並使用直尺連線給分。","fill","釘板／方格紙補畫平行四邊形頂點",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"一個立體圖形共有 7 個面，下列哪一個「可能是」它的名稱？","五角柱",["四角錐","五角錐","六角柱"],"五角柱有 5 + 2 = 7 個面（若為錐體則是六角錐 6 + 1 = 7 個面）；四角錐 5 面、五角錐 6 面、六角柱 8 面。 ｜ 評分紅線：選 C 給分。","mc","由總面數反推柱體或錐體",null],[1,"一個立體圖形共有 8 個面：(a) 如果它是角錐體，它是 ______ 角錐；(b) 如果它是角柱體，它是 ______ 角柱。","(a) 七；(b) 六",[],"角錐底邊數 = 面數 - 1 = 7（七角錐）；角柱底邊數 = 面數 - 2 = 6（六角柱）。 ｜ 評分紅線：每空 1 分。","fill","區分角柱與角錐面數規律",null],[1,"下列哪一個立體圖形「完全沒有曲面」？","三角柱體",["圓柱體","圓錐體","球體"],"圓柱、圓錐與球體皆含有曲面；三角柱由 2 個三角形和 3 個長方形組成，全是平面。 ｜ 評分紅線：選 D 給分。","mc","立體曲面與平面辨識",null],[1,"一個七角錐體的底面是 ______ 形，共有 ______ 個三角形側面。","七邊，7",[],"n 角錐底面為 n 邊形、側面有 n 個三角形，故七角錐底面是七邊形，有 7 個三角形側面。 ｜ 評分紅線：每空 1 分。","fill","立體底面形狀識別",null],[1,"正方形有 ______ 組對邊平行、______ 條相等的邊和 ______ 個直角。","2，4，4",[],"正方形有 2 組對邊平行、4 條邊長度相等，以及 4 個直角。 ｜ 評分紅線：每空 1 分。","fill","正方形與長方形四邊形特性",null],[2,"把一個「圓柱體」的汽水罐直立放在白紙上，沿罐底邊緣畫一圈，會畫出甚麼平面圖形？","圓形",["正方形","長方形","橢圓形"],"圓柱體的兩個底面都是完全相同的圓形，故沿罐底拓印可得圓形。 ｜ 評分紅線：選 C 給分。","mc","由立體底面推斷拓印平面圖形",null]],"MATH-P3-16-GRIDMAP":[[2,"嘉穎原本面向東方，她向左轉兩個直角後，她的「背向」是哪一方？","東方",["南方","西方","北方"],"面向東向左轉 1 個直角面向北，轉 2 個直角（180°）改為面向西；題目問的是「背向」，面向西時背向東方！ ｜ 評分紅線：選 A 給分；極多學生漏看「背向」而錯選 C（西方）。","mc","左轉兩個直角再問「背向」雙重陷阱",null],[2,"細看社區平面圖（注意：指北針指向「左方」為北方！）：\n[上排：碼頭、噴水池、小巴站｜中排：便利店、公園、洗手間｜下排：的士站、學校、郵局]\n(a) 噴水池在公園的 ______ 方；\n(b) 便利店在公園的 ______ 方；\n(c) 洗手間在公園的 ______ 方。","(a) 東；(b) 北；(c) 南",[],"因指北針指向左方（左=北、右=南、上=東、下=西）：噴水池在公園上方即東方；便利店在公園左方即北方；洗手間在公園右方即南方。 ｜ 評分紅線：每空 1 分；若習慣性以為「上北下南」將全錯！","fill","指北針向左(非向上)方向重定",{"kind":"grid_map_4dir","northArrow":"left","grid":[["碼頭","噴水池","小巴站"],["便利店","公園","洗手間"],["的士站","學校","郵局"]]}],[1,"樂晴面向南方站立，她的左面站着表弟，表弟在樂晴的 ______ 方。","東",[],"面向南方時，左面是東方、右面是西方、背向是北方。 ｜ 評分紅線：答案正確給分。","fill","面對南方判左右方向",null]],"MATH-P3-17-BARCHART":[[1,"細看「三年級學生最喜愛的開放日節目」橫向棒形圖（每 1 格代表 2 人）：歌唱 12 人、話劇 24 人、魔術 18 人、舞蹈 16 人。\n(a) 喜歡話劇的人數是喜歡歌唱人數的 ______ 倍；\n(b) 喜歡魔術的比喜歡舞蹈的多 ______ 人；\n(c) 參與投票的三年級學生共有 ______ 人。","(a) 2；(b) 2；(c) 70",[],"(a) 24 ÷ 12 = 2 倍；(b) 18 - 16 = 2 人；(c) 12 + 24 + 18 + 16 = 70 人。 ｜ 評分紅線：每空 1 分。","fill","橫向棒形圖每格代表2人、倍數比較",{"kind":"bar_chart","orientation":"horizontal","title":"三年級學生最喜愛的開放日節目","unitPerGrid":2,"items":[{"label":"歌唱","value":12},{"label":"話劇","value":24},{"label":"魔術","value":18},{"label":"舞蹈","value":16}]}],[2,"根據「三丙班同學最喜愛的旅遊地點」棒形圖（每人限投一票：日本 10 人、韓國 5 人、台灣 6 人、新加坡 5 人）：\n(a) 哪兩個地點喜愛的人數相同？（全對才給分）______ 和 ______；\n(b) 已知三丙班全班有 30 人，投票當天有 ______ 位同學沒有參與投票。","(a) 韓國、新加坡；(b) 4",[],"(a) 韓國和新加坡均為 5 人；(b) 已投票人數 = 10 + 5 + 6 + 5 = 26 人，沒有投票：30 - 26 = 4 人。 ｜ 評分紅線：(a) 全對才給分；(b) 須先加總 4 欄再用全班 30 人相減。","fill","由全班總人數減投票人數求缺席人數、相同數值並列(全對才給分)",{"kind":"bar_chart","orientation":"vertical","title":"三丙班同學最喜愛的旅遊地點","unitPerGrid":1,"items":[{"label":"日本","value":10},{"label":"韓國","value":5},{"label":"台灣","value":6},{"label":"新加坡","value":5}]}],[1,"細看「小賣部昨日售出飲品數量」棒形圖（每 1 格代表 5 盒）：鮮奶 25 盒、豆奶 35 盒、橙汁 15 盒、清水 40 盒。\n(a) 售出 ______ 和 ______ 的總數量剛好與清水的銷量相同（全對才給分）；\n(b) 售出最多和最少的飲品相差 ______ 盒。","(a) 鮮奶、橙汁；(b) 25",[],"(a) 鮮奶 25 + 橙汁 15 = 40 盒，剛好等於清水（40 盒）；(b) 40 - 15 = 25 盒。 ｜ 評分紅線：(a) 全對才給分。","fill","1格代表5個單位與兩項合計等於另一項",{"kind":"bar_chart","orientation":"vertical","title":"小賣部昨日售出飲品數量","unitPerGrid":5,"items":[{"label":"鮮奶","value":25},{"label":"豆奶","value":35},{"label":"橙汁","value":15},{"label":"清水","value":40}]}],[2,"學校規定報名人數「多於 15 人」的課外活動班才會加開新班。根據棒形圖（每 1 格代表 2 人）：合唱團 14 人、奧數班 18 人、游泳班 15 人（7 格半）、舞蹈班 22 人。哪些課外活動班會加開新班？（全對才給分）","奧數班、舞蹈班",[],"「多於 15 人」不包括剛剛好 15 人的游泳班，故只有奧數班（18 人）和舞蹈班（22 人）符合條件。 ｜ 評分紅線：全對才給分；若誤把 15 人的游泳班列入即得 0 分。","fill","「多於15人」不含等於15、半格判讀(1格代表2)",{"kind":"bar_chart","orientation":"vertical","title":"課外活動班報名人數","unitPerGrid":2,"items":[{"label":"合唱團","value":14},{"label":"奧數班","value":18},{"label":"游泳班","value":15},{"label":"舞蹈班","value":22}]}],[1,"統計三乙班同學的上學方法：校巴 9 人、港鐵 7 人、巴士 6 人、步行 5 人。\n(a) 若用 1 個圖案代表 1 人，校巴一欄應畫 ______ 個圖案；\n(b) 乘搭公共交通工具（港鐵和巴士）的共有 ______ 人；\n(c) 這個象形圖的合適標題是：「______」。","(a) 9；(b) 13；(c) 三乙班同學上學方法統計（意思相符即可）",[],"(a) 校巴 9 人畫 9 個圖案；(b) 7 + 6 = 13 人；(c) 標題須交代對象（三乙班同學）與統計項目（上學方法）。 ｜ 評分紅線：(a)、(b) 精確評分；(c) 缺對象或主題酌扣。","fill","由統計數據繪製象形圖及擬定標題",{"kind":"pictogram_1to1","title":"三乙班同學上學方法統計","unitPerIcon":1,"items":[{"label":"校巴","count":9},{"label":"港鐵","count":7},{"label":"巴士","count":6},{"label":"步行","count":5}]}],[1,"細看「圖書館一星期借出圖書統計」棒形圖（每 1 格代表 10 本）：故事書 60 本、科學書 40 本、漫畫書 80 本、工具書 20 本。\n(a) 借出最多的是 ______，共有 ______ 本；\n(b) 漫畫書的借出量是工具書的 ______ 倍。","(a) 漫畫書，80；(b) 4",[],"(a) 漫畫書最高，共 80 本；(b) 80 ÷ 20 = 4 倍。 ｜ 評分紅線：每空 1 分。","fill","1格代表10本讀數與倍數",{"kind":"bar_chart","orientation":"vertical","title":"圖書館一星期借出圖書統計","unitPerGrid":10,"items":[{"label":"故事書","value":60},{"label":"科學書","value":40},{"label":"漫畫書","value":80},{"label":"工具書","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B.P3[tid] = B.P3[tid] || [];
    ADDON[tid].forEach(function (row) {
      B.P3[tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7]) : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);