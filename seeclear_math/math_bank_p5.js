/* LearnMore HK P5 Math Bank (Original 20/topic + 130 Authentic HK Real-Exam Templates) */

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
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">底 ' + base + ' ' + u + '</text>' +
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
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">底 ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">底 ' + base + ' ' + u + '</text>' +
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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">上底 ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">下底 ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">長 ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">闊 ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">高 ' + Hh + ' ' + u + '</text>' +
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
        [0, '北'], [45, '東北'], [90, '東'], [135, '東南'],
        [180, '南'], [225, '西南'], [270, '西'], [315, '西北']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '人數') + '</text>' +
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
  var B = root.LM_MATH_BANKS;
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', '三百四十萬五千二百', '三百四十五萬二百', '三千四百零五萬二百', '三百四十萬零五千二百'],
        ['6 080 500', '六百零八萬零五百', '六百八十萬零五百', '六千零八十萬五百', '六百零八萬五千'],
        ['8 500 040', '八百五十萬零四十', '八百零五萬零四十', '八百五十萬四百', '八千五百萬零四十']
      ]);
      return H.mkQ(1, '把多位數「' + pack[0] + '」寫作中國數字（大寫讀法）：',
        pack[1], [pack[2], pack[3], pack[4]], '按香港四位一級分節（萬級、個級）讀出，每級中間連續的 0 只讀一個「零」，級尾的 0 不讀。', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['二千零五十萬零三百', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['四千三百萬零七十', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['七千零八萬四千', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, '把「' + pack[0] + '」寫作阿剌伯數字：',
        pack[1], [pack[2], pack[3], pack[4]], '先寫萬級，再補齊個級 4 個數位（不足補 0），得 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, '在「' + num + '」這個多位數中，數字「' + d + '」是在甚麼數位？',
        '百萬位', ['十萬位', '千萬位', '萬位'],
        '由右起數第 7 位是百萬位，故 ' + d + ' 代表 ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, '在「' + num + '」中，數字「' + d + '」代表多少？',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' 位於百萬位，代表 ' + d + ' 000 000（' + d + ' 百萬）。', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, '把 ' + num.toLocaleString('en-US') + ' 以四捨五入法取近似值至【萬位】：',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        '取至萬位要看千位數字「' + th + '」（≥ 5 進一），萬位加 1 後餘下補 0，得 ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, '把 ' + num.toLocaleString('en-US') + ' 以四捨五入法取近似值至【十萬位】：',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        '看萬位數字「' + tm + '」（< 5 捨去），十萬位不變、後五位補 0，得 ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, '香港某年總旅客量為 ' + num.toLocaleString('en-US') + ' 人次，取近似值至【百萬位】約是多少人次？',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        '看十萬位數字 ' + hm + ' ≥ 5，向百萬位進 1 得 ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, '把 ' + (w * 10000).toLocaleString('en-US') + ' 改寫成以「萬」為單位的數：',
        w + ' 萬', [(w * 10) + ' 萬', H.fmt(w / 10, 1) + ' 萬', (w * 100) + ' 萬'],
        '去掉末尾 4 個 0 即化作以「萬」為單位：' + w + ' 萬。', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, '一億等於多少個萬？「' + yi + ' 億」寫作阿剌伯數字時，' + yi + ' 後面共有多少個 0？',
        '10000 個萬，後面有 8 個 0', ['1000 個萬，後面有 7 個 0', '100 個萬，後面有 6 個 0', '100000 個萬，後面有 9 個 0'],
        '1 億 = 100 000 000 = 10000 個萬，後面共有 8 個 0。', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, '把下列四個多位數由小至大排列（全對才給分）：989 999、1 002 000、1 020 000、998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        '先比位數（六位數 < 七位數），同位數再由最高位逐位比較。', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, '圖書館把一面書牆劃分成 ' + boxes + ' 個大小相若的書格，其中一格約有 ' + perBox + ' 本書，估計整面書牆約有多少本書？',
        '約 ' + est + ' 本', ['約 ' + (perBox + boxes) + ' 本', '約 ' + (est * 10) + ' 本', '約 ' + Math.round(est / 2) + ' 本'],
        '分區抽樣估算法：' + perBox + ' × ' + boxes + ' = ' + est + ' 本。', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, '用數字卡「0、2、5、7、8、9」排出【最大】的六位數（每張卡只用一次）：',
        '987 520', ['987 502', '987 250', '897 520'],
        '把數字由大至小排在左至右高位：987 520。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, '用數字卡「0、0、3、5、7、9」排出【最小】的六位數（每張卡只用一次）：',
        '300 579', ['003 579', '305 079', '357 900'],
        '最高位不可放 0！須先放最小的非零數字 3，再把全部 0 緊接放在次高位，得 300 579。',
        { mode: 'mc', trap: '最小多位數最高位不可為 0' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, '把 ' + num.toLocaleString('en-US') + ' 四捨五入取近似值至【萬位】：',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        '連鎖進位陷阱！千位是 6（進一），令萬位 9→10 再進到十萬位 9→10，一路進位至百萬位得 ' + ans.toLocaleString('en-US') + '！',
        { mode: 'fill', trap: '四捨五入遇 9 連鎖進位' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, '某個整數四捨五入至【萬位】後是 ' + (k * 10000).toLocaleString('en-US') + '，這個數原本【最大】可能是多少？',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        '要使「捨去」後為 ' + k + ' 萬，千位最大只能是 4，其餘各位全填 9，故最大為 ' + maxOrig.toLocaleString('en-US') + '（最小則為 ' + minOrig.toLocaleString('en-US') + '）！',
        { mode: 'mc', trap: '近似值反推最大／最小可能原數' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, '下列哪一個多位數讀出來時【一個「零」也不用讀】？',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        '逐一分節讀：5400 萬 3000（五千四百萬三千，全部 0 都在萬級尾與個級尾，一個零都不讀！）。',
        { mode: 'mc', trap: '萬級／個級末尾 0 不讀規則' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, '數字「12,340,000」中的「12」代表多少？',
        '一千二百萬（1200 萬）', ['十二萬', '一億二千萬', '一千二百'],
        '英文逗號每 3 位分節，12,340,000 有 8 位數，換成中文四位分節是「1234 萬」，故 12 代表 1200 萬（切勿誤看逗號讀成十二萬！）。',
        { mode: 'mc', trap: '英文 3 位逗號 vs 中文 4 位分節陷阱' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, '在「4 840 000」這個數中，左邊的「4」所代表的數值是右邊的「4」的多少倍？',
        '100 倍', ['10 倍', '1000 倍', '2 倍'],
        '左邊的 4 在百萬位（4 000 000），右邊的 4 在萬位（40 000），相差 2 個數位即 100 倍！',
        { mode: 'fill', trap: '同數字跨數位倍數關係' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, '一個整數四捨五入至【萬位】後約為 ' + base.toLocaleString('en-US') + '，它的最大可能值與最小可能值相差多少？',
        '9 999', ['10 000', '5 000', '9 000'],
        '最大為 ' + (base + 4999).toLocaleString('en-US') + '，最小為 ' + (base - 5000).toLocaleString('en-US') + '，相差 4999 + 5000 = 9 999！',
        { mode: 'word', trap: '近似值最大與最小原數差 = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, '用「0、2、4、6、7、9」排出一個最接近 700 000 的六位【單數】（每張卡用一次）：',
        '702 469', ['697 420', '702 496', '697 240'],
        '比較接近 700 000 的兩個單數：702 469（差 2 469）vs 697 420（雙數不合！最大 6 字頭單數為 694 207，差 5 793）；故最接近且為單數是 702 469！',
        { mode: 'mc', trap: '兼顧最近值與單雙數條件' });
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
      return H.mkQ(1, '計算：' + n1 + '/' + d1 + ' ＋ ' + n2 + '/' + d2 + ' ＝ ？（約至最簡）',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        '通分母為 ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, '計算：' + pair[0] + '/' + pair[1] + ' ＋ ' + pair[2] + '/' + pair[3] + ' ＝ ？（約至最簡）',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        '用 L.C.M. = ' + den + ' 通分：' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, '計算：' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' ＝ ？（約至最簡）',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        '通分母相減並約至最簡，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' 又 5/6';
      return H.mkQ(1, '計算：' + w1 + ' 又 1/2 ＋ ' + w2 + ' 又 1/3 ＝ ？',
        ans, [(w1 + w2) + ' 又 2/5', (w1 + w2 + 1) + ' 又 1/6', (w1 + w2) + ' 又 1/6'],
        '整數加整數得 ' + (w1 + w2) + '，分數通分 3/6 + 2/6 = 5/6，合共 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' 又 5/12';
      return H.mkQ(1, '計算：' + w1 + ' 又 3/4 ＋ ' + w2 + ' 又 2/3 ＝ ？（約至最簡）',
        ans, [(w1 + w2) + ' 又 5/12', (w1 + w2) + ' 又 5/7', (w1 + w2 + 1) + ' 又 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 又 5/12，連同整數 (' + w1 + '+' + w2 + ') 進位得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' 又 7/12';
      return H.mkQ(1, '計算：' + w1 + ' 又 5/6 − ' + w2 + ' 又 1/4 ＝ ？',
        ans, [(w1 - w2) + ' 又 4/2', (w1 - w2) + ' 又 1/3', (w1 - w2 - 1) + ' 又 7/12'],
        '通分母 12：10/12 − 3/12 = 7/12，整數 ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + '，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 ＋ 1/4 ＋ 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 ＋ 1/4 ＋ 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 ＋ 1/3 ＋ 1/4', '1 又 1/12', '3/9', '11/12', '1 又 1/6']
      ]);
      return H.mkQ(1, '計算：' + pack[0] + ' ＝ ？（約至最簡）', pack[1], [pack[2], pack[3], pack[4]],
        '先找三個分母的 L.C.M. 一次過通分相加，約至最簡得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' 又 ' + H.frac(d - n, d);
      return H.mkQ(1, '計算：' + w + ' − ' + H.frac(n, d) + ' ＝ ？（約至最簡）',
        ans, [w + ' 又 ' + H.frac(d - n, d), (w - 1) + ' 又 ' + H.frac(n, d), (w - 1) + ''],
        '把 ' + w + ' 借 1 寫成 ' + (w - 1) + ' 又 ' + d + '/' + d + '，再減得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, '計算「1/' + pair[0] + ' ＋ 1/' + pair[1] + '」時，使用哪一個【最小公分母】通分最方便？',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' 和 ' + pair[1] + ' 的最小公倍數（L.C.M.）是 ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' 又 11/12 米';
      return H.mkQ(1, nm + '有紅絲帶 ' + w1 + ' 又 1/4 米和藍絲帶 ' + w2 + ' 又 2/3 米，兩條絲帶合共長多少米？',
        ans, [(w1 + w2) + ' 又 3/7 米', (w1 + w2 + 1) + ' 又 1/12 米', (w1 + w2) + ' 又 5/12 米'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12；合共 ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' 又 7/20 升';
      return H.mkQ(1, '雪櫃原有鮮奶 ' + w + ' 又 3/4 升，' + H.pick(H.NAMES) + '早餐喝去 2/5 升後，還餘鮮奶多少升？',
        ans, [w + ' 又 1/1 升', (w - 1) + ' 又 7/20 升', w + ' 又 11/20 升'],
        '通分母 20：15/20 − 8/20 = 7/20，餘下 ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, '「5/6」比「3/4」大多少？（答案約至最簡）',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' 又 7/12';
      var wrong = (w1 - w2) + ' 又 5/12';
      return H.mkQ(2, '計算：' + w1 + ' 又 1/4 − ' + w2 + ' 又 2/3 ＝ ？（約至最簡）',
        ans, [wrong, (w1 - w2) + ' 又 7/12', (w1 - w2 - 1) + ' 又 5/12'],
        '退位減法陷阱！3/12 不夠減 8/12，必須向整數借 1 化成 15/12 再減（15/12 − 8/12 = 7/12），切勿倒轉用大減小誤算成 ' + wrong + '！',
        { mode: 'mc', trap: '異分母帶分數退位借 1' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, '計算：4 − (1 又 1/2 ＋ 3/4) ＝ ？（約至最簡）',
        '1 又 3/4', ['3 又 1/4', '2 又 1/4', '1 又 1/4'],
        '先計括號內：1 又 2/4 + 3/4 = 2 又 1/4；再算 4 − 2 又 1/4 = 1 又 3/4（切勿漏看括號誤算成 4 − 1 又 1/2 + 3/4 = 3 又 1/4！）。',
        { mode: 'fill', trap: '括號優先與減號後連加' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + '的書包重 2 又 3/5 公斤，比' + p[1] + '的書包【輕】3/4 公斤。' + p[1] + '的書包重多少公斤？',
        '3 又 7/20 公斤', ['1 又 17/20 公斤', '2 又 17/20 公斤', '3 又 3/20 公斤'],
        '逆向比較陷阱！' + p[0] + '較輕，所以' + p[1] + '較重，必須用加法：2 又 12/20 + 15/20 = 3 又 7/20 公斤（切勿見「輕」即減！）。',
        { mode: 'word', trap: '逆向比較：A 比 B 輕 X，求 B' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + '計算「2/5 ＋ 1/3」時直接把分子加分子、分母加分母得出「3/8」。正確答案應比「3/8」大還是小？大／小多少？',
        '大，大 43/120', ['一樣大', '小，小 1/15', '大，大 11/15'],
        '正確：2/5 + 1/3 = 6/15 + 5/15 = 11/15；11/15 − 3/8 = 88/120 − 45/120 = 43/120！分母不可直接相加。',
        { mode: 'mc', trap: '拆解分子分母分開相加謬誤' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + '溫習中文用了 1 又 1/4 小時，溫習數學用了 40 分鐘，合共溫習了多少【小時】？（以最簡帶分數表示）',
        '1 又 11/12 小時', ['1 又 41/60 小時', '2 又 1/12 小時', '1 又 3/4 小時'],
        '先把 40 分鐘化為小時：40/60 = 2/3 小時；1 又 1/4 + 2/3 = 1 又 3/12 + 8/12 = 1 又 11/12 小時。',
        { mode: 'word', trap: '分數小時與分鐘單位混用' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, '計算：5/12 ＋ 1/4 ＝ ？（分數答案必須約至最簡）',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12，但香港小學小四及以上必考紅線：必須約至最簡得 2/3（寫 8/12 會被扣分或 0 分）。',
        { mode: 'mc', trap: '分數結果必須約至最簡' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, '一條長 5 米的彩帶，第一次剪去 1 又 5/6 米，第二次比第一次多剪去 1/4 米，這條彩帶還餘下多少米？（必須用括號列式）',
        '1 又 1/12 米', ['2 又 11/12 米', '1 又 11/12 米', '3 又 1/12 米'],
        '第二次剪去 1 又 5/6 + 1/4 = 2 又 1/12 米；餘下 ＝ 5 − (1 又 5/6 + 2 又 1/12) = 5 − 3 又 11/12 = 1 又 1/12 米。',
        { mode: 'word', trap: '多步連環比較＋括號列式' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, '巧算：' + w1 + ' 又 5/8 ＋ ' + w2 + ' 又 4/9 ＋ ' + w3 + ' 又 3/8 − 4/9 ＝ ？',
        String(ans), [String(ans - 1), ans + ' 又 1/8', String(ans + 1)],
        '運用加法交換律配同分母：(' + w1 + ' 又 5/8 + ' + w3 + ' 又 3/8) + (' + w2 + ' 又 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '！',
        { mode: 'fill', trap: '同分母湊整巧算' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, '計算：' + H.frac(n, d) + ' × ' + k + ' ＝ ？',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        '整數與分母先約分：' + k + ' ÷ ' + d + ' = ' + (k / d) + '，再乘分子得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, '計算：' + pack[0] + ' ＝ ？（先交叉約分，答案約至最簡）',
        pack[1], [pack[2], pack[3], pack[4]],
        '分子與分母先交叉約分再相乘，最簡答案為 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, '計算：' + w + ' 又 ' + n + '/' + d + ' × ' + k + ' ＝ ？',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        '先把帶分數化為假分數 ' + (w * d + n) + '/' + d + '，再與 ' + k + ' 約分得 ' + ans + '（切勿只把整數部分相乘！）。', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 又 2/5 × 5/8', '1 又 1/2', '2 又 1/4', '3/4', '1 又 1/4'],
        ['1 又 3/7 × 7/15', '2/3', '1 又 1/5', '1/3', '1 又 2/3'],
        ['3 又 1/3 × 3/5', '2', '3 又 1/5', '1 又 2/3', '3']
      ]);
      return H.mkQ(1, '計算：' + pack[0] + ' ＝ ？（約至最簡）', pack[1], [pack[2], pack[3], pack[4]],
        '先化帶分數為假分數，再交叉約分計算得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 又 1/2 × 1 又 1/3', '2', '1 又 1/6', '2 又 1/6', '1 又 2/3'],
        ['2 又 1/4 × 1 又 1/3', '3', '2 又 1/12', '2 又 1/3', '3 又 1/4'],
        ['1 又 3/5 × 1 又 1/4', '2', '1 又 3/20', '2 又 3/20', '1 又 4/5']
      ]);
      return H.mkQ(1, '計算：' + pack[0] + ' ＝ ？（約至最簡）', pack[1], [pack[2], pack[3], pack[4]],
        '必須把兩個帶分數都化為假分數後再交叉約分相乘（不可整數乘整數、分數乘分數！），得 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, '計算：' + pack[0] + ' ＝ ？（約至最簡）', pack[1], [pack[2], pack[3], pack[4]],
        '三個分數連乘可一次過交叉約去相同因數，得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, '圖書角共有 ' + tot + ' 本故事書，其中 ' + H.frac(num, den) + ' 是中文書，中文書有多少本？',
        ans + ' 本', [(tot - ans) + ' 本', (ans + 4) + ' 本', Math.round(tot / den) + ' 本'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' 本。', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' 小時等於多少分鐘？',
        f[2] + ' 分鐘', [(f[2] + 10) + ' 分鐘', (60 - f[2]) + ' 分鐘', (f[0] * 10) + ' 分鐘'],
        '1 小時 = 60 分鐘：' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' 分鐘。', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 又 3/4 m²';
      return H.mkQ(1, '一塊長方形畫布長 2 又 1/2 米、闊 1 又 1/2 米，它的面積是多少 m²？',
        ans, ['2 又 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 又 3/4 m²（切勿誤算 2×1 與 1/2×1/2 得 2 又 1/4！）。', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, '不經計算，判斷下列哪一道算式的積【小於】3/5？',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 又 1/3', '3/5 × 5/5'],
        '乘以小於 1 的真分數（4/7），積比原數小；乘以大於 1 的數則變大。', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + '有 ' + tot + ' 元零用錢，用去全部的 3/8 買文具後，還餘下多少元？',
        ans + ' 元', [(tot - ans) + ' 元', (ans - 5) + ' 元', (tot / 8) + ' 元'],
        '餘下佔 1 − 3/8 = 5/8；餘下 ' + tot + ' × 5/8 = ' + ans + ' 元。', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, '每包白米重 3/4 公斤，' + H.pick(H.ADULTS) + '買了 ' + bags + ' 包，共重多少公斤？',
        H.mixedFrac(bags * 3, 4) + ' 公斤', [H.mixedFrac(bags, 4) + ' 公斤', (bags + 3) + ' 公斤', (ans + 1) + ' 公斤'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' 公斤。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' 又 3/4 公斤';
      var wrong = H.mixedFrac(tot * 3, 4) + ' 公斤';
      return H.mkQ(2, '一盒士多啤梨重 ' + tot + ' 公斤，家人吃去了【1/4 公斤】（注意有單位！），還餘下多少公斤？',
        ans, [wrong, '1/4 公斤', (tot - 1) + ' 又 1/4 公斤'],
        '全港必考字眼陷阱！「1/4 公斤」帶單位代表具體重量，須用減法：' + tot + ' − 1/4 = ' + ans + '（若沒有「公斤」才用乘法算 ' + wrong + '！）。',
        { mode: 'mc', trap: '分數「有單位(減法)」vs「無單位(乘法)」' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + '計算「2 又 1/2 × 2 又 1/2」時，寫成「2×2 ＋ 1/2×1/2 = 4 又 1/4」。正確答案比她的錯答大多少？',
        '2', ['0（她算對了）', '1 又 3/4', '1'],
        '正確：5/2 × 5/2 = 25/4 = 6 又 1/4；比 4 又 1/4 大 2（帶分數相乘必須先化為假分數！）。',
        { mode: 'mc', trap: '帶分數乘法不可分開乘整數與分數' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + '有一本 ' + tot + ' 頁的漫畫，第一天看了全書的 1/3，第二天看了【餘下的】1/4，第二天看了多少頁？',
        day2 + ' 頁', [(tot / 4) + ' 頁', (tot / 3) + ' 頁', (tot / 2) + ' 頁'],
        '第一天後餘下 ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' 頁；第二天看 ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' 頁（切勿直接用 ' + tot + ' × 1/4！）。',
        { mode: 'word', trap: '分數「佔餘下的幾分之幾」' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 又 1/2 公斤'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, '每個罐頭重 3/8 公斤，買【一打】相同的罐頭共重多少公斤？',
        ans, ['2 又 1/4 公斤', '3 又 3/8 公斤', '9 公斤'],
        '隱藏數量「一打 = 12 個」：3/8 × 12 = 9/2 = 4 又 1/2 公斤。',
        { mode: 'fill', trap: '隱藏數量：一打 = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, '計算：(3/4 ＋ 2/5) × 20 ＝ ？',
        String(ans), ['17', '20', '25'],
        '運用乘法分配律分別約分：3/4 × 20 + 2/5 × 20 = 15 + 8 = 23。',
        { mode: 'fill', trap: '分數乘法分配律' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, '計算：5/6 − 1/6 × 3 ＝ ？（約至最簡）',
        '1/3', ['2', '2/3', '1/2'],
        '先乘除後加減陷阱！先算 1/6 × 3 = 1/2，再算 5/6 − 3/6 = 2/6 = 1/3（切勿先減成 4/6 × 3 = 2！）。',
        { mode: 'mc', trap: '先乘後減防由左至右錯算' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, '水箱原有 ' + tot + ' 升水，上午用去全部的 1/4，下午用去【餘下的】1/3，最後還剩下多少升水？（必須用括號列式）',
        left + ' 升', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' 升', (tot / 4) + ' 升', (tot * 3 / 4) + ' 升'],
        '橫式：' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' 升。',
        { mode: 'word', trap: '雙層餘下分數連乘' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, '巧算：' + num + '/7 × ' + a + ' ＋ ' + num + '/7 × ' + b + ' ＝ ？',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        '提取公因數 ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '！',
        { mode: 'fill', trap: '分數提取公因數巧算' });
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
      return H.mkQ(1, '計算：' + a + ' ÷ ' + n + '/' + d + ' ＝ ？',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        '除以分數等於乘以它的倒數：' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, '計算：' + n + '/' + d + ' ÷ ' + k + ' ＝ ？（約至最簡）',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        '除以 ' + k + ' 即乘以 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, '計算：' + pack[0] + ' ＝ ？（約至最簡）', pack[1], [pack[2], pack[3], pack[4]],
        '保持被除數不變，把「÷」轉成「×」並把除數上下倒轉，約分得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 又 2/5 ÷ 4', '3/5', '2 又 1/10', '9 又 3/5', '2/5'],
        ['3 又 1/3 ÷ 5', '2/3', '16 又 2/3', '3/5', '1 又 2/3'],
        ['4 又 1/2 ÷ 3', '1 又 1/2', '13 又 1/2', '1 又 1/6', '2 又 1/2']
      ]);
      return H.mkQ(1, '計算：' + pack[0] + ' ＝ ？（約至最簡）', pack[1], [pack[2], pack[3], pack[4]],
        '先化帶分數為假分數，再乘以整數的倒數約分得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 又 1/4 ÷ 1 又 1/2', '1 又 1/2', '2 又 1/2', '3 又 3/8', '2/3'],
        ['3 又 1/3 ÷ 1 又 2/3', '2', '3', '1/2', '5 又 5/9'],
        ['2 又 2/5 ÷ 1 又 1/5', '2', '2 又 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, '計算：' + pack[0] + ' ＝ ？（約至最簡）', pack[1], [pack[2], pack[3], pack[4]],
        '兩個帶分數均先化作假分數，再轉乘倒數相約得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 又 1/3', '3/7'], ['1 又 2/5', '5/7'], ['1 又 3/4', '4/7']]);
      return H.mkQ(1, '帶分數「' + pair[0] + '」的倒數是甚麼？',
        pair[1], ['2 又 3/1', '7/3', '1/2'],
        '先把帶分數化為假分數，再將分子分母上下對調，得倒數 ' + pair[1] + '（兩數相乘必等於 1）。', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, '米店有 ' + tot + ' 公斤白米，每 ' + cap[0] + '/' + cap[1] + ' 公斤裝成一袋，剛好可裝成多少袋？',
        bags + ' 袋', [(bags + 2) + ' 袋', (bags - 1) + ' 袋', Math.round(bags / 2) + ' 袋'],
        '袋數 ＝ ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' 袋。', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, '計算：3/4 × 2/5 ÷ 3/10 ＝ ？（約至最簡）',
        '1', ['9/100', '2', '1/2'],
        '全部化作乘法：3/4 × 2/5 × 10/3 = 1。', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, '計算：1/2 ＋ 3/4 ÷ 3/2 ＝ ？（約至最簡）',
        '1', ['5/6', '1 又 1/4', '3/4'],
        '先計除法 3/4 × 2/3 = 1/2，再算 1/2 + 1/2 = 1。', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, '計算：(2/3 ＋ 1/6) ÷ 5/6 ＝ ？',
        '1', ['13/15', '25/36', '2'],
        '先算括號內 4/6 + 1/6 = 5/6，再除以 5/6 等於 1。', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, '一個長方形花壇的面積是 3 又 3/4 m²，長是 2 又 1/2 米，它的闊是多少米？',
        '1 又 1/2 米', ['1 又 1/4 米', '9 又 3/8 米', '2 米'],
        '闊 ＝ 面積 ÷ 長 ＝ 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 又 1/2 米。', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, '下列哪一道算式的結果【大於】4/5？',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 又 1/4'],
        '除以小於 1 的真分數（2/3）等同乘以大於 1 的倒數（3/2），商必大於原數！', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + '把 2 升果汁每 3/5 升倒滿一瓶，最多可倒滿多少瓶？還餘下果汁多少升？',
        '3 瓶，餘下 1/5 升', ['3 瓶，餘下 1/3 升', '4 瓶，餘下 0 升', '3 瓶，餘下 2/5 升'],
        '王牌陷阱！2 ÷ 3/5 = 3 又 1/3 瓶，當中的「1/3」是指 1/3 瓶而非 1/3 升！實際餘下 2 − 3 × 3/5 = 1/5 升（或 1/3 × 3/5 = 1/5 升）！',
        { mode: 'mc', trap: '分數除法餘數陷阱（1/3 瓶 ≠ 1/3 升）' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, '計算：3/4 ÷ 1/2 ÷ 3/2 ＝ ？（約至最簡）',
        '1', ['2 又 1/4', '9/16', '1/2'],
        '由左至右依次把兩個除數都轉乘倒數：3/4 × 2/1 × 2/3 = 1（除法沒有結合律，切勿先算 1/2 ÷ 3/2！）。',
        { mode: 'mc', trap: '分數連除不可結合後兩項' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + '看了一本故事書的 3/5，剛好看了 ' + part + ' 頁。這本故事書共有多少頁？',
        tot + ' 頁', [H.fmt(H.rd(part * 3 / 5, 1)) + ' 頁', (tot - part) + ' 頁', (part + 20) + ' 頁'],
        '逆向求整體用除法：' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' 頁（切勿直接乘 3/5！）。',
        { mode: 'fill', trap: '已知部分分數逆求整體' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, '關於「倒數」的說法，下列哪一項是【錯誤】的？',
        '0 的倒數是 0',
        ['1 的倒數是 1', '真分數的倒數必定大於 1', '兩個互為倒數的數相乘，積必為 1'],
        '任何數乘 0 都不會等於 1（且分母不可為 0），因此 0 沒有倒數！',
        { mode: 'mc', trap: '0 沒有倒數概念' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + '步行 3 公里用了 3/4 小時，平均【每走 1 公里】需要多少小時？',
        '1/4 小時', ['4 小時', '2 又 1/4 小時', '3/4 小時'],
        '審題看清所求單位是「小時」！求小時就把「小時」放被除數：3/4 ÷ 3 = 1/4 小時（3 ÷ 3/4 = 4 是每小時走 4 公里！）。',
        { mode: 'mc', trap: '分數歸一問題：分清被除數與除數' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, '計算「2/3 ÷ 4/5」時，下列哪一條轉化算式是【正確】的？',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        '分數除法口訣：「前不變、除變乘、後顛倒」，只有除數 4/5 要翻轉成 5/4。',
        { mode: 'mc', trap: '切勿把被除數顛倒' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, '工程隊修築一條單車徑，已修了全長的 3/8，還餘下 ' + left + ' 公里未修。這條單車徑全長多少公里？（必須用括號列式）',
        tot + ' 公里', [H.fmt(H.rd(left * 8 / 3, 1)) + ' 公里', (left + 15) + ' 公里', (tot - left) + ' 公里'],
        '餘下 ' + left + ' 公里對應全長的 (1 − 3/8) = 5/8；全長 ＝ ' + left + ' ÷ (1 − 3/8) = ' + tot + ' 公里。',
        { mode: 'word', trap: '已知餘下量逆推全長' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, '計算：(3 又 1/2 − 1 又 3/4) ÷ 7/8 ＋ 1/2 ＝ ？（約至最簡）',
        '2 又 1/2', ['2', '1 又 1/2', '3 又 1/2'],
        '括號內：3 又 2/4 − 1 又 3/4 = 1 又 3/4 = 7/4；再除：7/4 × 8/7 = 2；最後加 1/2 得 2 又 1/2。',
        { mode: 'word', trap: '帶分數退位＋倒數除＋加法三步綜合' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, '在小數「4.18' + d + '」中，數字「' + d + '」是在甚麼數位？',
        '千分位', ['百分位', '十分位', '萬分位'],
        '小數點後第 1 位是十分位、第 2 位是百分位、第 3 位是千分位。', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, '在「7.05' + d + '」中，數字「' + d + '」代表多少？',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' 在千分位，代表 ' + d + '/1000 ＝ 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, '小數「12.045」的正確中文讀法是？',
        '十二點零四五', ['十二點零四十五', '十二點四五', '一二點零四五'],
        '整數部分按正常讀法讀作「十二」，小數部分必須逐個數字讀作「零四五」，不可讀「四十五」。', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, '把分數 ' + n + '/8 化為小數：', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + '（必背：1/8 = 0.125）。', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, '把帶分數 ' + w + ' 又 ' + pair[0] + '/' + pair[1] + ' 化為小數：',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        '整數部分不變，把分數部分化小數合拼得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, '把小數 ' + pair[0] + ' 化為最簡分數：', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100，約至最簡得 ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, '把小數 ' + pair[0] + ' 化為最簡分數：', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        '把分子分母同除最大公因數約至最簡，得 ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, '把小數 ' + (w + pair[0]) + ' 化為最簡帶分數：',
        w + ' 又 ' + pair[1], [w + ' 又 1/2', (w + 1) + ' 又 ' + pair[1], pair[1]],
        '整數部分寫作 ' + w + '，小數部分 ' + pair[0] + ' 化為 ' + pair[1] + '，合寫作 ' + w + ' 又 ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, '計算：4.325 ＋ 1.875 ＝ ？（末尾多餘的 0 須省去）',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200，化簡末尾的 0 寫作 6.2。', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, '把 ' + ml + ' 毫升化為升（以小數表示）：',
        ans + ' 升', [H.fmt(ml / 100, 2) + ' 升', H.fmt(ml / 10, 1) + ' 升', ml + ' 升'],
        '1 升 = 1000 毫升：' + ml + ' ÷ 1000 = ' + ans + ' 升。', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, '一袋蘋果重 ' + g + ' 克，即重多少公斤？（以小數表示）',
        ans + ' 公斤', [H.fmt(g / 100, 2) + ' 公斤', (g * 1000) + ' 公斤', H.fmt(g / 10, 1) + ' 公斤'],
        g + ' ÷ 1000 = ' + ans + ' 公斤。', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, '把分數 ' + pair[0] + ' 化為小數（答案取至小數點後兩個位）：',
        pair[1], [pair[2], pair[3], pair[4]], '除至小數點後第三位再四捨五入，得 ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, '把下列四個小數由大至小排列（全對才給分）：0.4、0.399、0.405、0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        '補齊三位小數比較：0.405 > 0.400 > 0.399 > 0.049（切勿以為位數多就較大！）。',
        { mode: 'mc', trap: '小數位數多不等於數值大' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, '把「3/8、0.38、2/5、0.308」由小至大排列（全對才給分）：',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        '統一化為三位小數：0.308 < 0.375（3/8）< 0.380 < 0.400（2/5）。',
        { mode: 'mc', trap: '分數與三位小數混合排序' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, '把小數「3.996」以四捨五入法取近似值至【百分位】（小數點後兩個位），正確寫法是？',
        '4.00', ['4', '3.99', '3.90'],
        '千分位 6 進一觸發連鎖進位得 4.00；取至百分位時末尾兩個 0 代表精確度，必須保留寫作 4.00！',
        { mode: 'mc', trap: '取近似值須保留有效末尾 0' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, '計算：10 − 2.045 ＝ ？',
        ans, ['8.045', '7.055', '8.955'],
        '把 10 補齊小數點寫成 10.000 再連環退位相減：10.000 − 2.045 = 7.955。',
        { mode: 'fill', trap: '整數減三位小數補 0 退位' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, '把「' + kg + ' 公斤 ' + g + ' 克」以小數表示為公斤：',
        ans + ' 公斤', [kg + '.' + g + ' 公斤', (kg * 1000 + g) + ' 公斤', kg + '.00' + g + ' 公斤'],
        g + ' 克 = ' + g + '/1000 公斤 = 0.0' + g + ' 公斤，故合為 ' + ans + ' 公斤（切勿漏十分位的 0 寫成 ' + kg + '.' + g + '！）。',
        { mode: 'mc', trap: '複名數化三位小數漏補十分位 0' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, '小數「' + d + '」裡面共有多少個 0.001（千分之一）？',
        cnt + ' 個', [Math.round(d * 100) + ' 個', Math.round(d * 10) + ' 個', '5 個'],
        d + ' ÷ 0.001 = ' + cnt + ' 個（切勿只看千分位數字答 0 或 5！）。',
        { mode: 'fill', trap: '總含多少個千分之一（整體計數）' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, '下列哪一個數介乎「3/8」與「2/5」之間？',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375，2/5 = 0.400，唯有 0.385 介乎 0.375 與 0.400 之間。',
        { mode: 'mc', trap: '分數化小數區間夾擊' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, '一個三位小數四捨五入至百分位後是 2.50，這個三位小數最大與最小可能值相差多少？',
        '0.009', ['0.01', '0.005', '0.004'],
        '最大為 2.504，最小為 2.495，相差 2.504 − 2.495 = 0.009。',
        { mode: 'word', trap: '三位小數近似值上下界差' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, '計算：' + a + ' × 10 ＝ ？', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        '乘 10 把小數點向右移 1 位，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, '計算：' + a + ' × 100 ＝ ？', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        '乘 100 把小數點向右移 2 位（位數不足補 0），得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, '計算：' + a + ' × 1000 ＝ ？', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        '乘 1000 把小數點向右移 3 位（不足補 0），得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, '計算：' + a + ' ÷ 10 ＝ ？', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        '除以 10 把小數點向左移 1 位，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, '計算：' + a + ' ÷ 100 ＝ ？', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        '除以 100 把小數點向左移 2 位（前方不足補 0），得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, '計算：' + a + ' ÷ 1000 ＝ ？', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        '除以 1000 把小數點向左移 3 位，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' 米 ＝ 多少厘米？', ans + ' 厘米',
        [H.fmt(m * 10, 2) + ' 厘米', H.fmt(m * 1000, 1) + ' 厘米', H.fmt(m / 100, 4) + ' 厘米'],
        '1 米 = 100 厘米，大化小乘 100：' + m + ' × 100 = ' + ans + ' 厘米。', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' 厘米 ＝ 多少米？', ans + ' 米',
        [H.fmt(cm / 10, 1) + ' 米', H.fmt(cm / 1000, 3) + ' 米', (cm * 100) + ' 米'],
        '小化大除以 100：' + cm + ' ÷ 100 = ' + ans + ' 米。', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, '一段遠足徑長 ' + km + ' 公里，即長多少米？', ans + ' 米',
        [H.fmt(km * 100, 1) + ' 米', H.fmt(km * 10, 2) + ' 米', H.fmt(km / 1000, 5) + ' 米'],
        '1 公里 = 1000 米：' + km + ' × 1000 = ' + ans + ' 米。', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, '100 張相同的影印紙疊起來共厚 ' + thick + ' cm，平均 1 張影印紙厚多少 cm？',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, '填上合適的數：0.72 × □ ＝ 720，□ 代表多少？',
        '1000', ['100', '10', '10000'],
        '0.72 的小數點向右移 3 位才變成 720，故乘以 1000。', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, '每個文件夾售 ' + H.money(p) + '，學校訂購 100 個共須付多少元？',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, '計算：' + a + ' × 0.01 ＝ ？', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        '陷阱：乘以 0.01（即 1/100）會令數值縮小，小數點向【左】移 2 位得 ' + ans + '（切勿見乘號便右移！）。',
        { mode: 'mc', trap: '乘 0.01 小數點左移 2 位' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, '計算：' + a + ' ÷ 0.01 ＝ ？', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        '陷阱：除以 0.01 等同乘 100，小數點向【右】移 2 位得 ' + ans + '！',
        { mode: 'mc', trap: '除 0.01 小數點右移 2 位' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, '把 ' + a + ' 先乘以 100，再除以 1000，最後得到的數是多少？',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '右移 2 位再左移 3 位 ＝ 淨左移 1 位，得 ' + ans + '。',
        { mode: 'fill', trap: '連續小數點移位淨位移' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, '把 ' + m + ' 米換算為【毫米（mm）】：', ans + ' 毫米',
        [H.fmt(m * 100, 1) + ' 毫米', H.fmt(m * 10, 2) + ' 毫米', H.fmt(m / 1000, 5) + ' 毫米'],
        '1 米 = 100 厘米 = 1000 毫米！' + m + ' × 1000 = ' + ans + ' 毫米（切勿只乘 100！）。',
        { mode: 'fill', trap: '米直接化毫米須乘 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, '把面積 ' + m2 + ' 平方米（m²）化為平方厘米（cm²）：',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        '面積進率是 100 × 100 = 10000！' + m2 + ' × 10000 = ' + ans + ' cm²（切勿誤乘 100！）。',
        { mode: 'mc', trap: '1 m² = 10000 cm²（非 100）' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, '計算：' + a + ' ÷ 500 ＝ ？', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        '分子分母同乘 2：(' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: '除以 500 轉化除以 1000 移位' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, '把一個小數的小數點向右移一位後，新數比原數大了 ' + H.fmt(diff) + '。原來的數是多少？',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        '小數點右移 1 位即變成原數的 10 倍，比原數多 (10 − 1) = 9 倍！原數 ＝ ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: '小數點右移 1 位差倍問題（÷ 9）' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, '把一個數的小數點向左移一位後，新數與原數的和是 ' + H.fmt(sum) + '。原來的數是多少？',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        '設新數為 1 份，原數是 10 份，合共 11 份！新數 ＝ ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + '，原數 ＝ ' + orig + '。',
        { mode: 'word', trap: '小數點左移 1 位和倍問題（÷ 11）' });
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
  var B = root.LM_MATH_BANKS;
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
      return H.mkQ(1, '計算：' + H.fmt(a / 10, 1) + ' × ' + k + ' ＝',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        '先算整數 ' + a + ' × ' + k + ' ＝ ' + (a * k) + '，積有 1 位小數，得 ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, '計算：' + (a / 100).toFixed(2) + ' × ' + k + ' ＝',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        '先算 ' + a + ' × ' + k + ' ＝ ' + (a * k) + '，再由右起點回 2 位小數，得 ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, '計算：' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' ＝',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        '兩個因數各有 1 位小數，積共有 1 ＋ 1 ＝ 2 位小數：' + a + ' × ' + b + ' ＝ ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, '不計算精確答案，判斷「' + a + ' × ' + b + '」的積應有多少位小數？',
        '3 位小數', ['2 位小數', '4 位小數', '1 位小數'],
        a + ' 有 2 位小數，' + b + ' 有 1 位小數，且末位數字相乘不為 0，故積有 2 ＋ 1 ＝ 3 位小數。', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, '已知 ' + a + ' × ' + b + ' ＝ ' + prod + '，不用直式，直接寫出 ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' 的答案：',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        '兩因數共有 1 ＋ 2 ＝ 3 位小數，把 ' + prod + ' 的小數點向左移 3 位得 ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + '買了 ' + qty + ' 件' + item + '，每件售 ' + price.toFixed(1) + ' 元，共須付多少元？',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' ＝ ' + H.fmt(tot, 1) + ' 元。', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, '計算：0.' + a + ' × 0.0' + b + ' ＝',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' ＝ ' + (a * b) + '，積應有 1 ＋ 2 ＝ 3 位小數，位數不足要在前面補 0，得 ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, '一張長方形卡紙長 ' + L + ' 厘米、闊 ' + W + ' 厘米，它的面積是多少平方厘米？',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        '長方形面積 ＝ 長 × 闊 ＝ ' + L + ' × ' + W + ' ＝ ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, '不用計算，判斷下列哪個算式的積「小於 ' + a + '」？',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        '一個正數乘以小於 1 的純小數（' + b + '），積會比原數小。', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, '計算 ' + a + ' × ' + b + '，把答案取近似值至「十分位」：',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        '精確積為 ' + exact + '，看百分位四捨五入至十分位得 ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, '下列哪個數最接近「' + a + ' × ' + b + '」的估算結果？',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        '把 ' + a + ' ≈ ' + Math.round(a) + '、' + b + ' ≈ ' + Math.round(b) + '，估算積約為 ' + Math.round(a) + ' × ' + Math.round(b) + ' ＝ ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, '運用乘法交換律巧算：' + pack[0] + ' ＝',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        '先湊整（0.25 × 4 ＝ 1 或 0.125 × 8 ＝ 1），再乘以 ' + mid + '，即得 ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 位小數'],
        [2.5, 0.4, '1', '0 位小數（整數）'],
        [0.16, 0.25, '0.04', '2 位小數']
      ]);
      return H.mkQ(2, '計算「' + pack[0] + ' × ' + pack[1] + '」，把末尾多餘的 0 刪去後，最簡答案是多少？',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' 末尾會產生 0，刪去多餘尾 0 後為 ' + pack[2] + '（' + pack[3] + '）。', { mode: 'fill', trap: '末尾消零小數位數' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + '買了 ' + q + ' 包' + s + '，每包售 ' + p.toFixed(1) + ' 元。她付了一張 50 元紙幣，應找回多少元？',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        '總價 ＝ ' + p.toFixed(1) + ' × ' + q + ' ＝ ' + H.fmt(p * q, 1) + ' 元；應找回 ＝ 50 － ' + H.fmt(p * q, 1) + ' ＝ ' + H.fmt(change, 1) + ' 元（勿直接答總價）。',
        { mode: 'fill', trap: '忘減總價求找回' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['蛋撻', '麵包', '果汁', '蘋果']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? '一打' : '半打';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + '在店內買了「' + lbl + '」' + snack + '，每個售 ' + unitP.toFixed(1) + ' 元，共須付多少元？',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + '即是 ' + cnt + ' 個，須付 ' + unitP.toFixed(1) + ' × ' + cnt + ' ＝ ' + H.fmt(ans, 1) + ' 元。',
        { mode: 'fill', trap: '隱藏數量（打/半打）' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, '一條絲帶長 ' + lenM + ' 米，做 1 個蝴蝶結需用一條，做 ' + n + ' 個蝴蝶結共需絲帶多少「厘米」？',
        cmAns + ' 厘米', [H.fmt(H.rd(lenM * n, 2), 2) + ' 厘米', (cmAns / 10) + ' 厘米', (cmAns * 10) + ' 厘米'],
        '先求總長：' + lenM + ' × ' + n + ' ＝ ' + H.fmt(H.rd(lenM * n, 2), 2) + ' 米 ＝ ' + cmAns + ' 厘米（留意題目問厘米！）。',
        { mode: 'fill', trap: '米與厘米單位換算' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, '巧算：' + c + ' × ' + a + ' ＋ ' + c + ' × ' + b + ' ＝',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        '抽出公因數 ' + c + '：' + c + ' × (' + a + ' ＋ ' + b + ') ＝ ' + c + ' × 10 ＝ ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: '乘法分配律湊整' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, '生果店蘋果每公斤售 ' + pApple.toFixed(1) + ' 元，旁邊小食店朱古力每盒售 ' + pChoc.toFixed(1) + ' 元。' + name + '只買了 ' + kg + ' 公斤蘋果，須付多少元？',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        '朱古力售價為多餘資訊，蘋果總價 ＝ ' + pApple.toFixed(1) + ' × ' + kg + ' ＝ ' + H.fmt(ans, 2) + ' 元。',
        { mode: 'fill', trap: '多餘資訊干擾' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '（列式應用題）' + name + '在書店買了 ' + n1 + ' 本故事書（每本 ' + p1.toFixed(1) + ' 元）和 ' + n2 + ' 本練習簿（每本 ' + p2.toFixed(1) + ' 元）。付 100 元，應找回多少元？（必須用括號列式）',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        '橫式：100 － (' + p1.toFixed(1) + ' × ' + n1 + ' ＋ ' + p2.toFixed(1) + ' × ' + n2 + ') ＝ 100 － (' + H.fmt(p1 * n1, 1) + ' ＋ ' + H.fmt(p2 * n2, 1) + ') ＝ 100 － ' + H.fmt(tot, 1) + ' ＝ ' + H.fmt(change, 1) + ' 元。',
        { mode: 'word', trap: '混合小數乘法與括號找回' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '（列式應用題）的士首 2 公里收費 29 元，其後每 0.2 公里（不足 0.2 公里亦作 0.2 公里計）加收 1.9 元。陳先生乘搭了剛好 ' + totalKm + ' 公里，共須付車資多少元？',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        '超出的路程 ＝ ' + totalKm + ' － 2 ＝ ' + extraKm + ' 公里，共有 ' + extraKm + ' ÷ 0.2 ＝ ' + extraHalf + ' 個收費段；車資 ＝ 29 ＋ ' + extraHalf + ' × 1.9 ＝ 29 ＋ ' + H.fmt(extraHalf * extraRate, 1) + ' ＝ ' + H.fmt(fare, 1) + ' 元。',
        { mode: 'word', trap: '分段收費須減首段公里數' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, '用最簡潔的代數式表示「' + v + ' × ' + k + '」：',
        k + v, [v + k, k + '＋' + v, v + '×' + k],
        '代數式中數字寫在英文字母前面，並省略乘號「×」，寫作 ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, '用代數式表示「把 ' + v + ' 粒糖平均分給 ' + k + ' 位同學，每人分得多少粒」：',
        v + '/' + k, [k + '/' + v, k + v, v + '－' + k],
        '除法在代數式中通常寫成分數形式：' + v + ' ÷ ' + k + ' ＝ ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + '有 ' + v + ' 元，' + p[1] + '比' + p[0] + '多 ' + d + ' 元。' + p[1] + '有多少元？',
        v + ' ＋ ' + d, [v + ' － ' + d, d + v, d + ' － ' + v],
        '比 ' + v + ' 多 ' + d + '，列式為 ' + v + ' ＋ ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + '原有 ' + tot + ' 件' + item + '，吃了 ' + v + ' 件後，還餘多少件？',
        tot + ' － ' + v, [v + ' － ' + tot, tot + ' ＋ ' + v, tot + v],
        '還餘數量 ＝ 原有 － 吃了 ＝ ' + tot + ' － ' + v + '（切勿倒轉寫成 ' + v + ' － ' + tot + '）。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, '每支' + item + '售 ' + p + ' 元，買 ' + v + ' 支共須付多少元？',
        p + v, [p + ' ＋ ' + v, v + '/' + p, p + ' － ' + v],
        '總價 ＝ 單價 × 數量 ＝ ' + p + ' × ' + v + ' ＝ ' + p + v + ' 元。', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '「' + v + ' 的 ' + k + ' 倍再加 ' + b + '」可寫成甚麼代數式？',
        k + v + ' ＋ ' + b, [k + '(' + v + ' ＋ ' + b + ')', b + v + ' ＋ ' + k, v + ' ＋ ' + (k + b)],
        '先乘後加：' + v + ' × ' + k + ' ＋ ' + b + ' ＝ ' + k + v + ' ＋ ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, '如果 a ＝ ' + x + '，求代數式 ' + k + 'a 的值：',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + 'a 表示 ' + k + ' × a ＝ ' + k + ' × ' + x + ' ＝ ' + ans + '（不是把數字拼成兩位數！）。', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, '如果 y ＝ ' + x + '，求 ' + k + 'y － ' + b + ' 的值：',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        '代入 y ＝ ' + x + '：' + k + ' × ' + x + ' － ' + b + ' ＝ ' + (k * x) + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, '如果 m ＝ ' + x + '，求 m/' + d + ' ＋ ' + b + ' 的值：',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        '先算除法：' + x + ' ÷ ' + d + ' ＋ ' + b + ' ＝ ' + q + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, '化簡代數式：' + a + v + ' ＋ ' + b + v + ' ＝',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' ＋ ' + v],
        a + ' 個 ' + v + ' 加 ' + b + ' 個 ' + v + ' 等於 ' + (a + b) + ' 個 ' + v + '，即 ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, '化簡代數式：' + v + ' ＋ ' + b + v + ' ＝',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' ＋ ' + v],
        '單獨的 ' + v + ' 等於 1' + v + '，故 1' + v + ' ＋ ' + b + v + ' ＝ ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, '一個正方形的邊長是 ' + v + ' 厘米，它的周界是多少厘米？',
        '4' + v, [v + ' ＋ 4', '2' + v, v + '²'],
        '正方形有 4 條相等的邊，周界 ＝ ' + v + ' × 4 ＝ 4' + v + ' 厘米。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + '原有 ' + v + ' 粒糖，再買多 ' + d + ' 粒後，把全部糖平均分成 ' + n + ' 份，每份有多少粒？',
        '(' + v + ' ＋ ' + d + ') ÷ ' + n, [v + ' ＋ ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' ＋ ' + d, n + '(' + v + ' ＋ ' + d + ')'],
        '必須先加總再用括號包起才除以 ' + n + '：(' + v + ' ＋ ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: '漏寫括號導致運算次序錯' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + '買了 ' + cnt + ' 件' + item + '，每件售 ' + v + ' 元，付 ' + paid + ' 元，應找回多少元？',
        paid + ' － ' + cnt + v, [cnt + v + ' － ' + paid, paid + ' － ' + v + ' × ' + cnt + ' ＋ 1', '(' + paid + ' － ' + v + ') × ' + cnt],
        '總花費為 ' + cnt + v + ' 元，應找回 ＝ 付款 － 總花費 ＝ ' + paid + ' － ' + cnt + v + ' 元。',
        { mode: 'mc', trap: '找回次序倒轉' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, '三個連續整數中，排在「中間」的數是 ' + v + '，這三個連續整數的總和是多少？',
        '3' + v, ['3' + v + ' ＋ 3', '3' + v + ' － 3', v + ' ＋ 3'],
        '三個數分別是 (' + v + ' － 1)、' + v + '、(' + v + ' ＋ 1)，相加後 －1 與 ＋1 抵消，總和 ＝ 3' + v + '。',
        { mode: 'mc', trap: '連續數設中間數化簡' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + '今年 ' + v + ' 歲，' + p[1] + '比' + p[0] + '大 ' + diff + ' 歲。' + yrs + ' 年後，' + p[1] + '是多少歲？',
        v + ' ＋ ' + (diff + yrs), [v + ' ＋ ' + diff, v + ' ＋ ' + yrs, v + ' ＋ ' + (diff * yrs)],
        p[1] + '今年是 (' + v + ' ＋ ' + diff + ') 歲，' + yrs + ' 年後再加 ' + yrs + '，得 ' + v + ' ＋ ' + (diff + yrs) + ' 歲。',
        { mode: 'mc', trap: '兩重時間/年齡差疊加' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, '一個長方形長 ' + v + ' 厘米，闊 ' + w + ' 厘米。它的周界是多少厘米？',
        '2' + v + ' ＋ ' + (2 * w), ['2' + v + ' ＋ ' + w, v + ' ＋ ' + w, w + v],
        '長方形周界 ＝ (' + v + ' ＋ ' + w + ') × 2 ＝ 2' + v + ' ＋ ' + (2 * w) + ' 厘米（切勿只把長乘 2 而忘把闊乘 2！）。',
        { mode: 'mc', trap: '長方形周界漏乘闊的 2 倍' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, '如果 a ＝ ' + x + '、b ＝ ' + y + '，求 ' + k + '(a － b) 的值：',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        '先計括號內：a － b ＝ ' + x + ' － ' + y + ' ＝ ' + (x - y) + '，再乘 ' + k + ' 得 ' + ans + '。',
        { mode: 'fill', trap: '分配括號漏乘第二項' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '（列式應用題）盒內有藍珠 y 粒，紅珠的數量是藍珠的 ' + k + ' 倍多 ' + b + ' 粒。(1) 用代數式表示盒內共有珠子多少粒（寫作最簡形式）；(2) 當 y ＝ ' + x + ' 時，共有珠子多少粒？（請答第 (2) 題的數值）',
        tot + ' 粒', [(k * x + b) + ' 粒', ((k + 1) * x - b) + ' 粒', (k * (x + b) + x) + ' 粒'],
        '(1) 共有 y ＋ (' + k + 'y ＋ ' + b + ') ＝ ' + (k + 1) + 'y ＋ ' + b + ' 粒；(2) 代入 y ＝ ' + x + '：' + (k + 1) + ' × ' + x + ' ＋ ' + b + ' ＝ ' + tot + ' 粒。',
        { mode: 'word', trap: '合併同類項後漏加藍珠本身' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '（列式應用題）用火柴棒拼連在一起的正方形：拼 1 個用 4 枝，拼 2 個用 7 枝，拼 3 個用 10 枝，以此類推，拼 n 個正方形需用 (3n ＋ 1) 枝火柴棒。現要拼 ' + n + ' 個相連正方形，共需火柴棒多少枝？',
        ans + ' 枝', [(4 * n) + ' 枝', (3 * n) + ' 枝', (3 * n + 4) + ' 枝'],
        '代入 n ＝ ' + n + '：3 × ' + n + ' ＋ 1 ＝ ' + (3 * n) + ' ＋ 1 ＝ ' + ans + ' 枝（相鄰正方形共用 1 條邊，不可直接用 4n）。',
        { mode: 'word', trap: '圖形規律誤當 4n 計算' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, '看天平平衡圖，解方程：x ＋ ' + a + ' ＝ ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        '天平兩邊同時減去 ' + a + '：x ＝ ' + rhs + ' － ' + a + ' ＝ ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x ＋ ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, '解方程：y － ' + a + ' ＝ ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        '方程兩邊同時加上 ' + a + '：y ＝ ' + b + ' ＋ ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, '看天平平衡圖，解方程：' + k + 'a ＝ ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        '天平兩邊同時除以 ' + k + '：a ＝ ' + rhs + ' ÷ ' + k + ' ＝ ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, '解方程：m ÷ ' + k + ' ＝ ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        '方程兩邊同時乘以 ' + k + '：m ＝ ' + q + ' × ' + k + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, '下列哪一項是「方程」？',
        a + 'x ＝ ' + b, [a + 'x ＋ ' + b, a + ' ＋ ' + b + ' ＝ ' + (a + b), 'x ＋ ' + a + ' ＞ ' + b],
        '方程必須同時具備「未知數」和「等號（＝）」，只有 ' + a + 'x ＝ ' + b + ' 符合。', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, '下列哪一個數值是方程「' + k + 'n ＝ ' + rhs + '」的解？',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        '代入驗算：左邊 ＝ ' + k + ' × ' + x + ' ＝ ' + rhs + ' ＝ 右邊，故 n ＝ ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, '解方程：' + a + ' ＋ p ＝ ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        '兩邊同減 ' + a + '：p ＝ ' + rhs + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, '解方程：x ＋ ' + a + ' ＝ ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        '兩邊同減 ' + a + '：x ＝ ' + rhs + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, '解方程：k － ' + H.frac(a, d) + ' ＝ ' + H.frac(b, d) + '（約至最簡）',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        '兩邊同加 ' + H.frac(a, d) + '：k ＝ ' + H.frac(b, d) + ' ＋ ' + H.frac(a, d) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, '右圖天平保持平衡，每個正方體重 w 克。下列哪道方程能正確表示天平的關係？',
        k + 'w ＝ ' + tot, ['w ＋ ' + k + ' ＝ ' + tot, 'w ÷ ' + k + ' ＝ ' + tot, tot + 'w ＝ ' + k],
        '左盤有 ' + k + ' 個 w（即 ' + k + 'w），右盤重 ' + tot + ' 克，故方程為 ' + k + 'w ＝ ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' 個 w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + '原有 y 元，媽媽再給他 ' + a + ' 元後，現在共有 ' + tot + ' 元。求 y 的值（列方程作答）：',
        x + ' 元', [(tot + a) + ' 元', (x + 4) + ' 元', (x - 4) + ' 元'],
        '方程：y ＋ ' + a + ' ＝ ' + tot + ' → y ＝ ' + tot + ' － ' + a + ' ＝ ' + x + ' 元。', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, '把 n 粒波子平均分給 ' + k + ' 位小朋友，每人分得 ' + each + ' 粒。原來共有波子多少粒？（列方程作答）',
        tot + ' 粒', [(each + k) + ' 粒', (each - k) + ' 粒', (tot + k) + ' 粒'],
        '方程：n ÷ ' + k + ' ＝ ' + each + ' → n ＝ ' + each + ' × ' + k + ' ＝ ' + tot + ' 粒。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, '解方程：' + a + ' － x ＝ ' + b + '（留心未知數在減數位置！）',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        '減數 ＝ 被減數 － 差：x ＝ ' + a + ' － ' + b + ' ＝ ' + x + '（切勿誤加 ' + a + ' ＋ ' + b + '！）。',
        { mode: 'fill', trap: '未知數在減數位置誤用加法' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, '解方程：' + a + ' ÷ y ＝ ' + b + '（留心未知數在除數位置！）',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        '除數 ＝ 被除數 ÷ 商：y ＝ ' + a + ' ÷ ' + b + ' ＝ ' + x + '（切勿誤算 ' + a + ' × ' + b + '！）。',
        { mode: 'fill', trap: '未知數在除數位置誤用乘法' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + '有貼紙 ' + a + ' 張，比' + p[1] + '「多」' + d + ' 張。設' + p[1] + '有 k 張，下列哪道方程可求出 k，並得出正確答案？',
        'k ＋ ' + d + ' ＝ ' + a + '；k ＝ ' + b,
        ['k － ' + d + ' ＝ ' + a + '；k ＝ ' + (a + d), 'k ＋ ' + a + ' ＝ ' + d + '；k ＝ ' + b, d + 'k ＝ ' + a + '；k ＝ ' + b],
        p[0] + '比' + p[1] + '多，即' + p[1] + '較少：k ＋ ' + d + ' ＝ ' + a + ' → k ＝ ' + b + '（切勿見「多」就用 ' + a + ' ＋ ' + d + '）。',
        { mode: 'mc', trap: '逆向比較（見多反減）' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + '有高年級生 ' + a + ' 人，是低年級生人數的 ' + k + ' 倍。設低年級生有 m 人，求 m 的值（必須列方程作答）：',
        b + ' 人', [(a * k) + ' 人', (a - k) + ' 人', (b + k) + ' 人'],
        '方程：' + k + 'm ＝ ' + a + ' → m ＝ ' + a + ' ÷ ' + k + ' ＝ ' + b + ' 人。',
        { mode: 'fill', trap: '逆向倍數誤用乘法' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, '先合併同類項，再解方程：' + a + 'x ＋ ' + b + 'x ＝ ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        '合併同類項得 ' + (a + b) + 'x ＝ ' + c + ' → x ＝ ' + c + ' ÷ ' + (a + b) + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '合併同類項係數漏相加' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, '一條繩子原長 y 厘米，剪去 ' + cutCm + ' 厘米後，餘下 ' + leftM + ' 米。列方程求 y 的值：',
        origCm + ' 厘米', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' 厘米', (leftCm - cutCm) + ' 厘米', (origCm + 10) + ' 厘米'],
        '先統一單位：' + leftM + ' 米 ＝ ' + leftCm + ' 厘米；方程：y － ' + cutCm + ' ＝ ' + leftCm + ' → y ＝ ' + origCm + ' 厘米。',
        { mode: 'fill', trap: '方程左右兩邊單位未統一' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '（必須列方程作答）一個長方形花圃的面積是 ' + area + ' 平方米，闊是 ' + W + ' 米。設花圃的長是 y 米，列方程求花圃的長，並寫出答句：',
        L + ' 米', [(area - W) + ' 米', Math.round(area / 2 - W) + ' 米', (L + 2) + ' 米'],
        '設花圃的長是 y 米。方程：' + W + 'y ＝ ' + area + ' → y ＝ ' + area + ' ÷ ' + W + ' ＝ ' + L + '。答：花圃的長是 ' + L + ' 米。',
        { mode: 'word', trap: '面積公式與周界公式混淆' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '（必須列方程作答）' + name + '在運動用品店買了一件' + item + '，付了 200 元，店員找回 ' + change + ' 元。設這件' + item + '原價是 p 元，列方程求 p 的值：',
        price + ' 元', [(paid + change) + ' 元', (price + 10) + ' 元', (price - 10) + ' 元'],
        '設原價是 p 元。方程：200 － p ＝ ' + change + '（或 p ＋ ' + change + ' ＝ 200）→ p ＝ 200 － ' + change + ' ＝ ' + price + '。答：這件' + item + '原價是 ' + price + ' 元。',
        { mode: 'word', trap: '列方程未知數在減數位置' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, '看右圖，計算這個平行四邊形的面積：',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        '平行四邊形面積 ＝ 底 × 高 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, '看附圖，求平行四邊形的面積（留心辨別高與斜邊）：',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        '高必須垂直於底，故高是 ' + h + ' cm（' + slant + ' cm 是斜邊），面積 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, '一塊平行四邊形草地，底是 ' + b + ' 米，對應的高是 ' + h + ' 米，草地面積是多少平方米？',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        '面積 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, '沿平行四邊形的高剪開一個三角形，平移到另一邊拼成一個長方形。這個長方形的「闊」等於原來平行四邊形的甚麼？',
        '高', ['斜邊', '底', '周界的一半'],
        '割補後長方形的長 ＝ 平行四邊形的底，長方形的闊 ＝ 平行四邊形的高，面積不變。', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, '一個平行四邊形的面積是 ' + area + ' 平方厘米，底是 ' + b + ' 厘米，對應的高是多少厘米？',
        h + ' 厘米', [(h * 2) + ' 厘米', (area - b) + ' 厘米', (h + 2) + ' 厘米'],
        '高 ＝ 面積 ÷ 底 ＝ ' + area + ' ÷ ' + b + ' ＝ ' + h + ' 厘米。', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, '一個平行四邊形的面積是 ' + area + ' cm²，高是 ' + h + ' cm，它的底是多少 cm？',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        '底 ＝ 面積 ÷ 高 ＝ ' + area + ' ÷ ' + h + ' ＝ ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, '一個平行四邊形的底是 ' + b + ' cm，高是 ' + h + ' cm，它的面積是多少 cm²？',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        '面積 ＝ ' + b + ' × ' + h + ' ＝ ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, '在一個平行四邊形內，以同一組對邊為底，可以畫出多少條垂直的高？',
        '無限多條', ['只能畫 1 條', '只能畫 2 條', '只能畫 4 條'],
        '兩條平行對邊之間的垂直距離處處相等，因此可以畫出無限多條等長的高。', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, '按照香港小學數學圖形分類定義，下列哪一句敘述是「正確」的？',
        '所有長方形和正方形都屬於平行四邊形',
        ['正方形不屬於平行四邊形', '所有平行四邊形都是長方形', '梯形屬於平行四邊形'],
        '只要有兩組對邊平行即為平行四邊形，故正方形、長方形、菱形全屬平行四邊形。', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, '平行四邊形甲與平行四邊形乙的底都是 ' + b + ' cm，高都是 ' + h + ' cm，但甲比乙更傾斜。哪一個的面積較大？',
        '兩者面積相等', ['甲的面積較大', '乙的面積較大', '無法比較'],
        '平行四邊形面積只取決於底與高（等底等高必等積），與傾斜度無關。', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, '把 2 塊大小相同、底 ' + b + ' cm、高 ' + h + ' cm 的平行四邊形地磚無重疊地拼合，總面積是多少 cm²？',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        '單塊面積 ＝ ' + b + ' × ' + h + ' ＝ ' + (b * h) + ' cm²；兩塊總面積 ＝ ' + (b * h) + ' × 2 ＝ ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, '一個平行四邊形面積是 ' + area + ' cm²。如果把它的底和高都各自擴大至原來的 2 倍，新面積是多少 cm²？',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        '新面積 ＝ (底 × 2) × (高 × 2) ＝ 原面積 × 4 ＝ ' + area + ' × 4 ＝ ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, '一個平行四邊形的一組底是 ' + b1 + ' cm，對應高是 ' + h1 + ' cm；另一組斜邊（作底）長 ' + b2 + ' cm，則這條 ' + b2 + ' cm 底邊上的對應高是多少 cm？',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        '同一平行四邊形面積相等：面積 ＝ ' + b1 + ' × ' + h1 + ' ＝ ' + (b1 * h1) + ' cm²；另一高 ＝ ' + (b1 * h1) + ' ÷ ' + b2 + ' ＝ ' + h2 + ' cm。',
        { mode: 'fill', trap: '雙底雙高對應混淆' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, '把一個用飲管砌成的長方形活動框架輕輕拉斜，變成一個平行四邊形。它的「周界」和「面積」有甚麼變化？',
        '周界不變，面積變小', ['周界不變，面積不變', '周界變大，面積變小', '周界變小，面積變小'],
        '4 條飲管長度沒變，故周界不變；但拉斜後垂直高度變矮，故面積變小！',
        { mode: 'mc', trap: '框架拉斜誤以為面積不變' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, '一塊平行四邊形木板底長 ' + bM + ' 米，高 ' + hCm + ' 厘米，它的面積是多少平方厘米？',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        '先化單位：' + bM + ' 米 ＝ ' + Math.round(bM * 100) + ' 厘米；面積 ＝ ' + Math.round(bM * 100) + ' × ' + hCm + ' ＝ ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: '米與厘米未換算直接相乘' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, '一個平行四邊形的周界是 ' + perim + ' cm，其中一條斜邊長 ' + slant + ' cm，底邊上的高是 ' + h + ' cm。求它的面積：',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        '先由周界求底：底 ＝ ' + perim + ' ÷ 2 － ' + slant + ' ＝ ' + b + ' cm；面積 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', trap: '周界反推底邊長' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, '看附圖，求這個平行四邊形的「周界」（小心不要錯用高來計算！）：',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        '周界是四條外邊之和：(' + b + ' ＋ ' + slant + ') × 2 ＝ ' + perim + ' cm（虛線 ' + h + ' cm 是內部高，不算入周界）。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: '求周界誤用內部高度' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, '公園有一塊平行四邊形花壇，底 ' + b + ' 米、高 ' + h + ' 米。每平方米可種鬱金香 ' + rate + ' 朵，這塊花壇共可種多少朵？',
        cost + ' 朵', [(area + rate) + ' 朵', Math.round(cost / 2) + ' 朵', ((b + h) * 2 * rate) + ' 朵'],
        '花壇面積 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' m²；總數 ＝ ' + area + ' × ' + rate + ' ＝ ' + cost + ' 朵。',
        { mode: 'fill', trap: '面積應用與周界混淆' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '（列式應用題）一塊長方形草地長 ' + L + ' 米、闊 ' + W + ' 米，中間開了一條闊 ' + roadW + ' 米的平行四邊形小路（貫穿上下兩邊）。餘下草地的總面積是多少平方米？',
        grass + ' 平方米', [(L * W) + ' 平方米', ((L - roadW) * (W - roadW)) + ' 平方米', (L * W - roadW) + ' 平方米'],
        '小路底 ＝ ' + roadW + ' 米、高 ＝ ' + W + ' 米，面積 ＝ ' + roadW + ' × ' + W + ' ＝ ' + (roadW * W) + ' m²；餘下草地 ＝ ' + L + ' × ' + W + ' － ' + roadW + ' × ' + W + ' ＝ (' + L + ' － ' + roadW + ') × ' + W + ' ＝ ' + grass + ' 平方米。',
        { mode: 'word', trap: '小路貫穿問題（平移法）' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '（列式應用題）從一張底 ' + b1 + ' 厘米、高 ' + h + ' 厘米的平行四邊形色紙中，剪去一個與它等高、底為 ' + b2 + ' 厘米的小平行四邊形，餘下部分的面積是多少平方厘米？（必須用括號列式）',
        diff + ' 平方厘米', [(b1 * h) + ' 平方厘米', ((b1 + b2) * h) + ' 平方厘米', Math.round(diff / 2) + ' 平方厘米'],
        '橫式：(' + b1 + ' － ' + b2 + ') × ' + h + ' ＝ ' + (b1 - b2) + ' × ' + h + ' ＝ ' + diff + ' 平方厘米。',
        { mode: 'word', trap: '須用括號列式簡化計算' });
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
      return H.mkQ(1, '看附圖，計算這個銳角三角形的面積：',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        '三角形面積 ＝ 底 × 高 ÷ 2 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + area + ' cm²（切記要除以 2！）。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, '看附圖，求這個直角三角形的面積：',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        '直角三角形兩條直角邊互為底和高（' + t[2] + ' cm 是斜邊），面積 ＝ ' + t[1] + ' × ' + t[0] + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, '看附圖，這個鈍角三角形的高畫在圖形外部，求它的面積：',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        '無論高在三角形內部還是外部延長線上，公式仍是 底 × 高 ÷ 2 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, '兩個「完全相同」的三角形拼在一起，必定可以拼成一個甚麼圖形，從而推導出三角形面積公式？',
        '平行四邊形', ['正方形', '梯形', '圓形'],
        '任意兩個全等三角形旋轉拼合必得等底等高的平行四邊形，故三角形面積 ＝ 平行四邊形面積 ÷ 2。', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, '看附圖，計算三角形的面積（留意選出垂直的高）：',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        '垂直於底 ' + b + ' cm 的高是 ' + h + ' cm，面積 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, '一個三角形底長 ' + b + ' 厘米，高 ' + h + ' 厘米，它的面積是多少平方厘米？',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        '面積 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + (b * h) + ' ÷ 2 ＝ ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, '一塊等腰直角三角形紅領巾，兩條直角邊均長 ' + s + ' 厘米，它的面積是多少平方厘米？',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        '面積 ＝ ' + s + ' × ' + s + ' ÷ 2 ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, '一個平行四邊形的面積是 ' + pa + ' cm²，一個與它「等底等高」的三角形面積是多少 cm²？',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        '等底等高的三角形面積是平行四邊形的一半：' + pa + ' ÷ 2 ＝ ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, '一個三角形的面積是 ' + ta + ' m²，一個與它等底等高的平行四邊形面積是多少 m²？',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        '等底等高的平行四邊形面積是三角形的 2 倍：' + ta + ' × 2 ＝ ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, '每一個三角形共有多少條不同的高（對應三條不同的底邊）？',
        '3 條', ['1 條', '2 條', '無限多條'],
        '三角形有 3 條邊，每條邊作底各對應 1 條高，故共有 3 條高。', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, '根據香港小學數學幾何分類，以下哪一句描述是「正確」的？',
        '所有等邊三角形都屬於等腰三角形',
        ['等邊三角形不屬於等腰三角形', '直角三角形一定有兩條高在外部', '鈍角三角形沒有高'],
        '等腰三角形定義為「至少有兩條邊相等」，等邊三角形三邊相等，故必定屬於等腰三角形。', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, '校慶要製作 ' + n + ' 面相同的三角形彩旗，每面底 ' + b + ' cm、高 ' + h + ' cm，共需布料多少 cm²？',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        '每面面積 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + ((b * h) / 2) + ' cm²；' + n + ' 面共需 ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, '一個三角形的面積是 ' + area + ' cm²，底是 ' + b + ' cm，它的高是多少 cm？（小心漏乘 2！）',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        '高 ＝ 面積 × 2 ÷ 底 ＝ ' + area + ' × 2 ÷ ' + b + ' ＝ ' + h + ' cm（最常失分：忘記先乘 2！）。',
        { mode: 'fill', trap: '反推三角形高忘記先乘 2' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, '一個三角形花圃面積是 ' + area + ' m²，高是 ' + h + ' m，它的底是多少 m？',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        '底 ＝ 面積 × 2 ÷ 高 ＝ ' + area + ' × 2 ÷ ' + h + ' ＝ ' + b + ' m。',
        { mode: 'fill', trap: '反推三角形底忘記先乘 2' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, '在兩條相距 ' + h + ' cm 的平行線之間，畫了兩個底都是 ' + b + ' cm 的三角形（一個是銳角，一個是鈍角）。這兩個三角形面積相差多少 cm²？',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        '兩平行線間距離處處相等，兩個三角形「同底等高」，面積均為 ' + area + ' cm²，故相差 0 cm²！',
        { mode: 'mc', trap: '平行線間等底等高面積相等' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, '在一張長 ' + L + ' cm、闊 ' + W + ' cm 的長方形畫紙上，剪出一個面積最大的三角形，這個三角形的面積是多少 cm²？',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        '最大三角形以長方形的長作底、闊作高，面積剛好是長方形的一半：' + L + ' × ' + W + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', trap: '長方形內最大三角形面積為一半' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, '一個直角三角形兩條直角邊分別是 ' + t[0] + ' cm 和 ' + t[1] + ' cm，斜邊長 ' + t[2] + ' cm。求這條斜邊上的垂直高是多少 cm？',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        '先由兩直角邊求面積 ＝ ' + t[0] + ' × ' + t[1] + ' ÷ 2 ＝ ' + area + ' cm²；斜邊上的高 ＝ ' + area + ' × 2 ÷ ' + t[2] + ' ＝ ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: '等積法求斜邊高' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, '一塊三角形指示牌的底是 ' + bM + ' 米，高是 ' + hCm + ' 厘米，它的面積是多少平方厘米？',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' 米 ＝ ' + Math.round(bM * 100) + ' 厘米；面積 ＝ ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 ＝ ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: '單位換算與除 2 雙陷阱' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '（列式應用題）一張長 ' + L + ' cm、闊 ' + W + ' cm 的長方形布料，要剪出直角邊均為 ' + side + ' cm 的等腰直角三角形小旗（不可拼補餘料）。最多可剪出多少面小旗？',
        maxFlags + ' 面', [(nx * ny) + ' 面', Math.floor((L * W) / ((side * side) / 2)) + ' 面', (maxFlags + 2) + ' 面'],
        '每 2 面小旗可拼成 1 個邊長 ' + side + ' cm 的正方形！長可剪 ' + L + ' ÷ ' + side + ' ＝ ' + nx + ' 個（餘 10 cm 不夠），闊可剪 ' + W + ' ÷ ' + side + ' ＝ ' + ny + ' 個（餘 8 cm 不夠），共 ' + nx + ' × ' + ny + ' ＝ ' + (nx * ny) + ' 個正方形，即 ' + (nx * ny) + ' × 2 ＝ ' + maxFlags + ' 面小旗（切勿用總面積相除！）。',
        { mode: 'word', trap: '裁剪不可拼料（先配正方形再逐邊取整）' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '（列式應用題）一張邊長 ' + S + ' 厘米的正方形手作紙，從其中一角沿兩條相鄰邊的中點剪去一個直角三角形。餘下紙張的面積是多少平方厘米？',
        rem + ' 平方厘米', [(S * S - cut * cut) + ' 平方厘米', triArea + ' 平方厘米', (S * S - S) + ' 平方厘米'],
        '正方形面積 ＝ ' + S + ' × ' + S + ' ＝ ' + (S * S) + ' cm²；剪去三角形兩直角邊均為 ' + S + ' ÷ 2 ＝ ' + cut + ' cm，面積 ＝ ' + cut + ' × ' + cut + ' ÷ 2 ＝ ' + triArea + ' cm²；餘下 ＝ ' + (S * S) + ' － ' + triArea + ' ＝ ' + rem + ' 平方厘米。',
        { mode: 'word', trap: '剪角三角形邊長為中點一半' });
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
      return H.mkQ(1, '看附圖，計算這個梯形的面積：',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        '梯形面積 ＝ (上底 ＋ 下底) × 高 ÷ 2 ＝ (' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, '看附圖，計算梯形的面積（留心分辨高與斜邊）：',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        '高是垂直於上下底的 ' + h + ' cm（不是斜邊 ' + slant + ' cm），面積 ＝ (' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, '一個直角梯形的上底是 ' + top + ' 米，下底是 ' + bot + ' 米，垂直的一條腰長 ' + h + ' 米。它的面積是多少平方米？',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        '直角梯形垂直於底的腰就是高：(' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, '把兩個完全相同的梯形倒轉拼合，可拼成一個平行四邊形。這個平行四邊形的「底」等於原來梯形的甚麼？',
        '上底加下底的和', ['下底減上底的差', '上底乘下底的積', '只有下底'],
        '倒轉拼合後，平行四邊形的底 ＝ 梯形的上底 ＋ 下底，高不變，故單個梯形面積 ＝ (上底 ＋ 下底) × 高 ÷ 2。', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, '一個梯形的上底和下底之和是 ' + sum + ' 厘米，高是 ' + h + ' 厘米，它的面積是多少平方厘米？',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        '直接把「上底＋下底」整體代入：' + sum + ' × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, '一個梯形上底 ' + top + ' cm、下底 ' + bot + ' cm、高 ' + h + ' cm，面積是多少 cm²？',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 ＝ ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, '一個小屋形標誌由下方的長方形（長 ' + w + ' cm、高 ' + hRect + ' cm）和上方的三角形屋頂（底 ' + w + ' cm、高 ' + hRoof + ' cm）組成。總面積是多少 cm²？',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        '分割法：長方形 ' + (w * hRect) + ' ＋ 三角形 ' + ((w * hRoof) / 2) + ' ＝ ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, '從一張長 ' + bigL + ' cm、闊 ' + bigW + ' cm 的長方形卡紙一角，剪去一個長 ' + cutL + ' cm、闊 ' + cutW + ' cm 的小長方形，餘下 L 形卡紙的面積是多少 cm²？',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        '填補法：大長方形 － 缺角小長方形 ＝ ' + (bigL * bigW) + ' － ' + (cutL * cutW) + ' ＝ ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, '一個大正方形邊長 ' + big + ' cm，正中央挖去一個邊長 ' + sm + ' cm 的小正方形，餘下外框的面積是多少 cm²？',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        '外框面積 ＝ ' + big + ' × ' + big + ' － ' + sm + ' × ' + sm + ' ＝ ' + (big * big) + ' － ' + (sm * sm) + ' ＝ ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, '一個梯形橫放著，互相平行的左右兩條底分別長 ' + top + ' cm 和 ' + bot + ' cm，兩條平行邊之間的水平距離是 ' + h + ' cm。它的面積是多少 cm²？',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        '互相平行的那一對邊才是上底與下底，它們之間的垂直距離就是高：(' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, '一個六邊形由兩個相同的梯形沿下底拼成，每個梯形上底 ' + top + ' cm、下底 ' + bot + ' cm、高 ' + h + ' cm。六邊形總面積是多少 cm²？',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        '兩個相同梯形面積之和 ＝ (' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 × 2 ＝ (' + top + ' ＋ ' + bot + ') × ' + h + ' ＝ ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, '根據香港小學數學課程定義，梯形具有以下哪一項特徵？',
        '只有一組對邊平行', ['有兩組對邊平行', '四條邊必定相等', '必定有兩個直角'],
        '在香港課程中，梯形是指「只有一組對邊平行」的四邊形（平行四邊形不屬於梯形）。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, '一個梯形的面積是 ' + area + ' cm²，上底是 ' + top + ' cm，下底是 ' + bot + ' cm，它的高是多少 cm？',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        '高 ＝ 面積 × 2 ÷ (上底 ＋ 下底) ＝ ' + area + ' × 2 ÷ (' + top + ' ＋ ' + bot + ') ＝ ' + (area * 2) + ' ÷ ' + (top + bot) + ' ＝ ' + h + ' cm。',
        { mode: 'fill', trap: '反推梯形高忘記先乘 2' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, '一個梯形面積是 ' + area + ' cm²，高是 ' + h + ' cm，下底是 ' + bot + ' cm，求它的上底是多少 cm？',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        '上底 ＋ 下底 ＝ ' + area + ' × 2 ÷ ' + h + ' ＝ ' + (top + bot) + ' cm；上底 ＝ ' + (top + bot) + ' － ' + bot + ' ＝ ' + top + ' cm。',
        { mode: 'fill', trap: '反推上底漏減下底或漏乘 2' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, '陳伯伯用長 ' + fence + ' 米的籬笆靠牆圍成一個直角梯形菜園（靠牆的一面不需籬笆，垂直於牆的一邊即高長 ' + h + ' 米）。菜園面積是多少平方米？',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        '上底 ＋ 下底 ＝ 籬笆總長 － 高 ＝ ' + fence + ' － ' + h + ' ＝ ' + sumBases + ' 米；面積 ＝ ' + sumBases + ' × ' + h + ' ÷ 2 ＝ ' + area + ' m²。',
        { mode: 'fill', trap: '靠牆圍梯形無需知道個別上下底' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, '從一個上底 ' + top + ' cm、下底 ' + bot + ' cm、高 ' + h + ' cm 的梯形中，剪去一個最大的平行四邊形，餘下部分的面積是多少 cm²？',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        '最大平行四邊形底 ＝ 上底 ' + top + ' cm，餘下為三角形（底 ' + (bot - top) + ' cm、高 ' + h + ' cm），面積 ＝ (' + bot + ' － ' + top + ') × ' + h + ' ÷ 2 ＝ ' + triArea + ' cm²。',
        { mode: 'fill', trap: '梯形剪最大平行四邊形餘下三角形' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, '木廠把圓木堆成梯形：最頂層有 ' + top + ' 條，以下每層比上一層多 1 條，最底層有 ' + bot + ' 條，共堆了 ' + layers + ' 層。這堆圓木共有多少條？',
        tot + ' 條', [((top + bot) * layers) + ' 條', (((top + bot) * (layers - 1)) / 2) + ' 條', (tot + layers) + ' 條'],
        '總條數 ＝ (頂層 ＋ 底層) × 層數 ÷ 2 ＝ (' + top + ' ＋ ' + bot + ') × ' + layers + ' ÷ 2 ＝ ' + tot + ' 條。',
        { mode: 'fill', trap: '圓木堆疊層數易錯算成底減頂' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, '把邊長 ' + s1 + ' cm 和邊長 ' + s2 + ' cm 的兩張正方形紙部分重疊平放，重疊部分的面積是 ' + ov + ' cm²。它們共覆蓋了桌面的面積是多少 cm²？',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        '覆蓋面積 ＝ 兩正方形面積之和 － 重疊面積（只減 1 次）＝ ' + (s1 * s1) + ' ＋ ' + (s2 * s2) + ' － ' + ov + ' ＝ ' + ans + ' cm²。',
        { mode: 'fill', trap: '重疊圖形覆蓋面積多減或漏減' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '（列式應用題）一個指示箭咀由長方形箭身（長 ' + bodyL + ' cm、闊 ' + bodyW + ' cm）和等腰三角形箭頭（底 ' + headBase + ' cm、高 ' + headH + ' cm）無重疊地拼成。求整個指示箭咀的面積：',
        ans + ' 平方厘米', [(bodyL * bodyW + headBase * headH) + ' 平方厘米', (bodyL * headBase) + ' 平方厘米', (ans - bodyW) + ' 平方厘米'],
        '長方形箭身 ＝ ' + bodyL + ' × ' + bodyW + ' ＝ ' + (bodyL * bodyW) + ' cm²；三角形箭頭 ＝ ' + headBase + ' × ' + headH + ' ÷ 2 ＝ ' + ((headBase * headH) / 2) + ' cm²；總面積 ＝ ' + (bodyL * bodyW) + ' ＋ ' + ((headBase * headH) / 2) + ' ＝ ' + ans + ' 平方厘米。',
        { mode: 'word', trap: '組合多邊形分割後三角形忘除 2' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '（列式應用題）從一張長 ' + L + ' cm、闊 ' + W + ' cm 的長方形海報中，剪出一個上底 ' + top + ' cm、下底 ' + bot + ' cm、高 ' + W + ' cm 的梯形圖案。剪去後餘下廢紙的總面積是多少平方厘米？',
        leftA + ' 平方厘米', [trapA + ' 平方厘米', (L * W - (top + bot) * W) + ' 平方厘米', (leftA + 10) + ' 平方厘米'],
        '長方形面積 ＝ ' + L + ' × ' + W + ' ＝ ' + (L * W) + ' cm²；梯形面積 ＝ (' + top + ' ＋ ' + bot + ') × ' + W + ' ÷ 2 ＝ ' + trapA + ' cm²；餘下 ＝ ' + (L * W) + ' － ' + trapA + ' ＝ ' + leftA + ' 平方厘米。',
        { mode: 'word', trap: '題目問餘下廢紙而非剪出梯形' });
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
  var B = root.LM_MATH_BANKS;
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, '邊長是多少的正方體積木，它的體積剛好是 1 立方厘米（1 cm³）？',
        '1 厘米', ['1 米', '10 厘米', '1 毫米'],
        '1 cm × 1 cm × 1 cm ＝ 1 cm³，故邊長是 1 厘米。', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, '一個邊長是 1 米的大正方體貨櫃箱，它的體積是多少？',
        '1 立方米（1 m³）', ['1 平方米（1 m²）', '100 立方厘米（100 cm³）', '1000 立方厘米（1000 cm³）'],
        '1 m × 1 m × 1 m ＝ 1 m³（體積單位是立方，而非平方）。', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['一間課室的空間', '立方米（m³）', '立方厘米（cm³）', '平方米（m²）', '厘米（cm）'],
        ['一塊擦膠的體積', '立方厘米（cm³）', '立方米（m³）', '平方厘米（cm²）', '毫米（mm）'],
        ['一輛雙層巴士的體積', '立方米（m³）', '立方厘米（cm³）', '平方米（m²）', '公里（km）'],
        ['一個紙包飲品盒的體積', '立方厘米（cm³）', '立方米（m³）', '平方厘米（cm²）', '米（m）']
      ]);
      return H.mkQ(1, '量度「' + pack[0] + '」，最適合使用下列哪一個單位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '大型空間（課室、巴士、貨櫃）用立方米（m³）；小型物品（擦膠、鉛筆盒、飲品盒）用立方厘米（cm³）。', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, '用體積 1 cm³ 的小正方體砌成立體：底層有 ' + l1 + ' 粒，上層有 ' + l2 + ' 粒，這個立體的體積是多少 cm³？',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        '分層相加：' + l1 + ' ＋ ' + l2 + ' ＝ ' + tot + ' 粒 ＝ ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, '一個由 1 cm³ 積木砌成的三層立體，由底至頂每層分別有 ' + l1 + ' 粒、' + l2 + ' 粒和 ' + l3 + ' 粒，總體積是多少 cm³？',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        '總體積 ＝ ' + l1 + ' ＋ ' + l2 + ' ＋ ' + l3 + ' ＝ ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + '和' + p[1] + '各自用了 ' + n + ' 粒 1 cm³ 的積木，' + p[0] + '砌成長方體，' + p[1] + '砌成樓梯形。誰的立體體積較大？',
        '一樣大，都是 ' + n + ' cm³', [p[0] + '的較大', p[1] + '的較大', '無法比較'],
        '只要所用 1 cm³ 積木粒數相同且無重疊，無論怎樣排列，體積都是 ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, '用 1 cm³ 積木砌長方體：每行放 ' + r + ' 粒，排成 ' + c + ' 行作一層，共疊了 ' + h + ' 層。體積是多少 cm³？',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        '每層有 ' + r + ' × ' + c + ' ＝ ' + (r * c) + ' 粒，共 ' + h + ' 層 ＝ ' + (r * c) + ' × ' + h + ' ＝ ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, '每粒小正方體積木的體積是 8 cm³，用 ' + n + ' 粒這樣的積木拼成的立體，總體積是多少 cm³？',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        '總體積 ＝ ' + n + ' × 8 ＝ ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, '現有 ' + cur + ' 粒 1 cm³ 小正方體，最少要再加多少粒，才可砌成一個邊長 ' + side + ' cm 的實心大正方體？',
        need + ' 粒', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' 粒', full + ' 粒', (need + 2) + ' 粒'],
        '邊長 ' + side + ' cm 的正方體共需 ' + side + ' × ' + side + ' × ' + side + ' ＝ ' + full + ' 粒，還差 ' + full + ' － ' + cur + ' ＝ ' + need + ' 粒。', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, '立體甲由 ' + v1 + ' 粒 1 cm³ 積木砌成，立體乙由 ' + v2 + ' 粒 1 cm³ 積木砌成。乙比甲的體積大多少 cm³？',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        '相差 ＝ ' + v2 + ' － ' + v1 + ' ＝ ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, '一個實心柱體每層由 ' + layer + ' 粒 1 cm³ 積木砌成，共有 ' + h + ' 層，總體積是多少 cm³？',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        '總體積 ＝ ' + layer + ' × ' + h + ' ＝ ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, '下列哪一項描述的是物體的「體積」？',
        '書本佔據空間的大小', ['書本封面的大小', '書本封面四條邊的總長度', '書本的重量'],
        '物體所佔空間的大小稱為「體積」；表面大小是面積，外圍長度是周界。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' 立方米（' + m3 + ' m³）等於多少立方厘米（cm³）？（小心進率不是 100！）',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m ＝ 100 cm，故 1 m³ ＝ 100 × 100 × 100 ＝ 1,000,000 cm³；' + m3 + ' m³ ＝ ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: '立方米化立方厘米誤當 100 或 1000 倍' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, '一個兩層實心立體由 1 cm³ 積木砌成（沒有懸空積木）：頂層有 ' + top + ' 粒，從上方看，底層「沒有被頂層遮蓋」而露出的有 ' + visibleBase + ' 粒。這個立體總體積是多少 cm³？',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        '頂層 ' + top + ' 粒正下方必藏有 ' + top + ' 粒底層積木！故底層共有 ' + visibleBase + ' ＋ ' + top + ' ＝ ' + base + ' 粒，總體積 ＝ ' + base + ' ＋ ' + top + ' ＝ ' + tot + ' cm³。',
        { mode: 'fill', trap: '漏數被上層遮擋的隱藏底層積木' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, '一個 4×4×' + Hh + '（單位：cm）的長方體積木組，從中間由頂至底貫穿挖去一個 2×2×' + Hh + ' 的方洞。餘下積木的體積是多少 cm³？',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        '整體 ＝ 4 × 4 × ' + Hh + ' ＝ ' + full + ' cm³；挖空 ＝ 2 × 2 × ' + Hh + ' ＝ ' + hole + ' cm³；餘下 ＝ ' + full + ' － ' + hole + ' ＝ ' + ans + ' cm³。',
        { mode: 'fill', trap: '空心貫穿忘乘高度層數' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, '用 1 cm³ 積木砌成 3 級實心樓梯：每級均闊 ' + w + ' 粒，第 1 級高 1 粒、第 2 級高 2 粒、第 3 級高 3 粒。總體積是多少 cm³？',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        '側面每片有 1 ＋ 2 ＋ 3 ＝ 6 粒，共闊 ' + w + ' 片，總體積 ＝ 6 × ' + w + ' ＝ ' + tot + ' cm³。',
        { mode: 'fill', trap: '漏數台階內部支撐積木' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, '比較「0.5 立方米」與「50,000 立方厘米」，哪一個體積較大？',
        '0.5 立方米較大', ['50,000 立方厘米較大', '兩者一樣大', '無法比較'],
        '0.5 m³ ＝ 0.5 × 1,000,000 ＝ 500,000 cm³，是 50,000 cm³ 的 10 倍！',
        { mode: 'mc', trap: '誤以為 1 m³ ＝ 100,000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, '用 ' + cnt + ' 粒「邊長是 2 cm」的小正方體拼成一個立體，這個立體的總體積是多少 cm³？（小心每粒的體積！）',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        '每粒邊長 2 cm 的正方體體積 ＝ 2 × 2 × 2 ＝ 8 cm³；總體積 ＝ ' + cnt + ' × 8 ＝ ' + ans + ' cm³。',
        { mode: 'fill', trap: '邊長 2 cm 正方體體積誤算作 2 或 4 cm³' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '（列式應用題）用邊長 ' + side + ' cm 的正方體積木在 2×2 方格底板上向上疊高，四格疊放的粒數分別是 ' + a + ' 粒、' + b + ' 粒、' + c + ' 粒和 ' + d + ' 粒。整個立體的總體積是多少立方厘米？',
        ans + ' 立方厘米', [sum + ' 立方厘米', (sum * side) + ' 立方厘米', (ans + unitVol) + ' 立方厘米'],
        '總粒數 ＝ ' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＋ ' + d + ' ＝ ' + sum + ' 粒；每粒體積 ＝ ' + side + ' × ' + side + ' × ' + side + ' ＝ ' + unitVol + ' cm³；總體積 ＝ ' + sum + ' × ' + unitVol + ' ＝ ' + ans + ' 立方厘米。',
        { mode: 'word', trap: '多格堆疊兼乘單粒體積' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '（列式應用題）小明現有 ' + have + ' 粒 1 cm³ 的木粒，想補買木粒砌成一個實心的 3 cm × 3 cm × 3 cm 大正方體。若每粒木粒售 ' + price.toFixed(1) + ' 元，他最少須付多少元？',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        '大正方體共需 3 × 3 × 3 ＝ 27 粒；須補買 27 － ' + have + ' ＝ ' + need + ' 粒；費用 ＝ ' + need + ' × ' + price.toFixed(1) + ' ＝ ' + H.fmt(cost, 1) + ' 元。',
        { mode: 'word', trap: '補齊正方體計算差額再乘單價' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, '看附圖，計算這個長方體的體積：',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        '長方體體積 ＝ 長 × 闊 × 高 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' ＝ ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, '一個正方體禮盒的邊長是 ' + s + ' cm，它的體積是多少 cm³？',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        '正方體體積 ＝ 邊長 × 邊長 × 邊長 ＝ ' + s + ' × ' + s + ' × ' + s + ' ＝ ' + vol + ' cm³（切勿誤算表面積 6×邊長² 或邊長×3！）。',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, '一個長方體水箱的底面積是 ' + baseA + ' cm²，高是 ' + Hh + ' cm，它的體積是多少 cm³？',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        '體積 ＝ 底面積 × 高 ＝ ' + baseA + ' × ' + Hh + ' ＝ ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, '一個長方體木箱的體積是 ' + vol + ' cm³，長是 ' + L + ' cm，闊是 ' + W + ' cm，它的高是多少 cm？',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        '高 ＝ 體積 ÷ 長 ÷ 闊 ＝ ' + vol + ' ÷ (' + L + ' × ' + W + ') ＝ ' + vol + ' ÷ ' + (L * W) + ' ＝ ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, '一個長方體積木的體積是 ' + vol + ' cm³，底面積是 ' + baseA + ' cm²，它的高是多少 cm？',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        '高 ＝ 體積 ÷ 底面積 ＝ ' + vol + ' ÷ ' + baseA + ' ＝ ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, '一個正方體的體積是 ' + vol + ' cm³，它的邊長是多少 cm？',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        '因為 ' + s + ' × ' + s + ' × ' + s + ' ＝ ' + vol + '，所以正方體的邊長是 ' + s + ' cm（切勿把體積除以 3！）。', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, '一個長方體貨櫃長 ' + L + ' 米、闊 ' + W + ' 米、高 ' + Hh + ' 米，它的體積是多少立方米？',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        '體積 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' ＝ ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, '一個長方體長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + Hh + ' cm，求它的體積：',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        '體積 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' ＝ ' + H.fmt(L * W, 1) + ' × ' + Hh + ' ＝ ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, '一個正方體其中一個面的面積是 ' + faceA + ' cm²，它的體積是多少 cm³？',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        '因為 ' + s + ' × ' + s + ' ＝ ' + faceA + '，故邊長為 ' + s + ' cm；體積 ＝ ' + faceA + ' × ' + s + ' ＝ ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, '正方體甲邊長 ' + s + ' cm，長方體乙長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + Hh + ' cm。兩者體積相差多少 cm³？',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        '甲 ＝ 6×6×6 ＝ 216 cm³；乙 ＝ 8×5×5 ＝ 200 cm³；相差 ＝ 216 － 200 ＝ ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, '把 2 塊長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + Hh + ' cm 的相同磚頭拼在一起，總體積是多少 cm³？',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        '單塊體積 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' ＝ ' + (L * W * Hh) + ' cm³；兩塊共 ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, '一個正方體的底面周界是 ' + perim + ' cm，它的體積是多少 cm³？',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        '邊長 ＝ ' + perim + ' ÷ 4 ＝ ' + s + ' cm；體積 ＝ ' + s + ' × ' + s + ' × ' + s + ' ＝ ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, '一個長方體盒內部長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + Hh + ' cm，最多可放進多少粒邊長 ' + s + ' cm 的正方體積木？（積木不可切割）',
        exact + ' 粒', [wrong + ' 粒', (nx * ny) + ' 粒', (exact + nx) + ' 粒'],
        '必須逐邊取整：長可放 ' + nx + ' 粒（餘 1 cm）、闊可放 ' + ny + ' 粒、高可放 ' + nz + ' 粒，最多放 ' + nx + ' × ' + ny + ' × ' + nz + ' ＝ ' + exact + ' 粒（不可用總體積相除！）。',
        { mode: 'fill', trap: '裝正方體積木逐邊取整' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, '如果把一個正方體的邊長擴大至原來的 ' + k + ' 倍，它的體積會變成原來的多少倍？',
        mult + ' 倍', [k + ' 倍', (k * k) + ' 倍', (k * 6) + ' 倍'],
        '新體積 ＝ (' + k + 'a) × (' + k + 'a) × (' + k + 'a) ＝ ' + mult + 'a³，即原來的 ' + mult + ' 倍！',
        { mode: 'mc', trap: '邊長倍增體積誤以為只乘 k 倍' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, '從一塊長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + s + ' cm 的長方體木塊中，切出一個最大的正方體，餘下木塊的體積是多少 cm³？',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        '最大正方體邊長受限於最短邊 ' + s + ' cm，體積 ＝ ' + s + '³ ＝ ' + cube + ' cm³；餘下 ＝ ' + total + ' － ' + cube + ' ＝ ' + rem + ' cm³。',
        { mode: 'fill', trap: '最大正方體邊長取最短邊' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, '一條長方體木柱長 ' + L_m + ' 米、闊 ' + W_cm + ' 厘米、高 ' + H_cm + ' 厘米，它的體積是多少立方厘米？',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' 米 ＝ ' + Math.round(L_m * 100) + ' 厘米；體積 ＝ ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' ＝ ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: '長方體三邊單位未統一' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, '把一塊長 ' + (L1 * scale) + ' cm、闊 ' + W1 + ' cm、高 ' + H1 + ' cm 的長方體泥膠，重新搓成一個長 ' + (L2 * scale) + ' cm、闊 ' + W2 + ' cm 的長方體，新長方體的高是多少 cm？',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        '體積不變 ＝ ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' ＝ ' + vol + ' cm³；新高 ＝ ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') ＝ ' + h2 + ' cm。',
        { mode: 'fill', trap: '體積守恆反推高' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, '一個「無蓋」長方體厚木箱，從外面量度長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + Hh + ' cm，木板厚 ' + t + ' cm。這個木箱內部的容量是多少 cm³？',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        '內長 ＝ ' + L + ' － 2 ＝ ' + inL + ' cm，內闊 ＝ ' + W + ' － 2 ＝ ' + inW + ' cm；因「無蓋」，內高只減底部 1 層厚度：' + Hh + ' － 1 ＝ ' + inH + ' cm；容量 ＝ ' + inL + ' × ' + inW + ' × ' + inH + ' ＝ ' + cap + ' cm³。',
        { mode: 'fill', trap: '無蓋厚木箱高只減 1 倍厚度' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '（列式應用題）一個 L 形實心石雕，可視為從長 ' + bigL + ' cm、闊 ' + bigW + ' cm、高 ' + bigH + ' cm 的大長方體頂部一側，切去一個長 ' + cutL + ' cm、闊 ' + bigW + ' cm、高 ' + cutH + ' cm 的小長方體。求石雕的體積：',
        ans + ' 立方厘米', [(bigL * bigW * bigH) + ' 立方厘米', (bigL * bigW * bigH + cutL * bigW * cutH) + ' 立方厘米', (ans - cutL * cutH) + ' 立方厘米'],
        '填補法：大長方體 － 切去小長方體 ＝ ' + bigL + ' × ' + bigW + ' × ' + bigH + ' － ' + cutL + ' × ' + bigW + ' × ' + cutH + ' ＝ ' + (bigL * bigW * bigH) + ' － ' + (cutL * bigW * cutH) + ' ＝ ' + ans + ' 立方厘米。',
        { mode: 'word', trap: '立體組合圖形填補扣減' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '（列式應用題）一個底面為正方形的長方體，把它的高截去 ' + dh + ' cm 後，剛好變成一個邊長 ' + s + ' cm 的正方體。原來這個長方體的體積是多少立方厘米？',
        origVol + ' 立方厘米', [(s * s * s) + ' 立方厘米', dVol + ' 立方厘米', (origVol + s * s) + ' 立方厘米'],
        '原來長方體的底面邊長都是 ' + s + ' cm，原來的高 ＝ ' + s + ' ＋ ' + dh + ' ＝ ' + origH + ' cm；原體積 ＝ ' + s + ' × ' + s + ' × ' + origH + ' ＝ ' + origVol + ' 立方厘米。',
        { mode: 'word', trap: '先還原原來高度再算原體積' });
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
      return H.mkQ(1, '觀察附圖的正方體展開圖（摺紙圖樣），把它摺成正方體後，與「' + letters[2] + '」相對的面是哪一個？',
        letters[4], [letters[0], letters[1], letters[3]],
        '同一直排相隔一格為對面：「' + letters[2] + '」與「' + letters[4] + '」隔著「' + letters[3] + '」，故互為對面。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, '觀察附圖的正方體摺紙圖樣，摺成正方體後，與「' + nums[0] + '」相對的面是哪一個？',
        nums[5], [nums[1], nums[2], nums[4]],
        '在 1-4-1 型展開圖中，位於頂行與底行的兩個面（' + nums[0] + ' 和 ' + nums[5] + '）摺合後必定互為上下對面。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, '一個正方體共有多少個面、多少條棱和多少個頂點？',
        '6 個面、12 條棱、8 個頂點',
        ['6 個面、8 條棱、12 個頂點', '8 個面、12 條棱、6 個頂點', '6 個面、12 條棱、6 個頂點'],
        '正方體與長方體同樣有 6 個面、12 條棱、8 個頂點。', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, '關於長方體的 6 個面，下列哪一項描述是「正確」的？',
        '最多可以有 2 個相對的面是正方形，其餘 4 個面是長方形',
        ['6 個面一定全是不同的長方形', '最多只能有 1 個面是正方形', '可以剛好有 4 個面是正方形、2 個面是長方形'],
        '長方體可以 6 個面全是長方形，或 2 個相對面是正方形、4 個側面是相同長方形；若有 4 個面是正方形則必成正方體（6 面全正方）。', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, '用鐵線屈折一個邊長是 ' + s + ' 厘米的正方體支架，最少需用鐵線多少厘米？',
        (s * 12) + ' 厘米', [(s * 6) + ' 厘米', (s * 8) + ' 厘米', (s * 4) + ' 厘米'],
        '正方體有 12 條等長的棱，總長 ＝ ' + s + ' × 12 ＝ ' + (s * 12) + ' 厘米。', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, '用飲管和泥膠砌一個長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + Hh + ' cm 的長方體框架，所有棱的總長度是多少 cm？',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        '長方體長、闊、高各有 4 條棱：總長 ＝ (' + L + ' ＋ ' + W + ' ＋ ' + Hh + ') × 4 ＝ ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['甲', '乙', '丙', '丁', '戊', '己']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, '觀察附圖的 2-3-1 型正方體摺紙圖樣，摺成正方體後，與「' + ch[2] + '」相對的面是哪一個？',
        ch[4], [ch[0], ch[1], ch[3]],
        '中排橫向「' + ch[2] + '、' + ch[3] + '、' + ch[4] + '」中，隔一格的「' + ch[2] + '」與「' + ch[4] + '」互為對面。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['東', '南', '西', '北', '上', '下']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, '附圖是 2-2-2 階梯形正方體展開圖，摺成正方體後，與「' + ch[0] + '」相對的面是哪一個？',
        ch[3], [ch[1], ch[2], ch[5]],
        '階梯形按 Z 字兩端對應法：「' + ch[0] + '」對「' + ch[3] + '」、「' + ch[1] + '」對「' + ch[4] + '」、「' + ch[2] + '」對「' + ch[5] + '」。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, '不計旋轉與翻轉重複，一個正方體合共有多少種不同的摺紙圖樣（展開圖）？',
        '11 種', ['6 種', '8 種', '12 種'],
        '正方體共有 11 種展開圖：1-4-1 型（6 種）、2-3-1 型（3 種）、2-2-2 型（1 種）、3-3 型（1 種）。', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, '一條長 ' + tot + ' cm 的鐵線剛好屈折成一個正方體框架，這個正方體的邊長是多少 cm？',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        '正方體有 12 條棱，邊長 ＝ ' + tot + ' ÷ 12 ＝ ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, '關於正方體與長方體的關係，下列哪一句是「正確」的？',
        '正方體是特殊的長方體', ['長方體是特殊的正方體', '正方體的棱數比長方體多', '正方體的頂點比長方體少'],
        '正方體滿足長方體的所有條件（6 個直角四邊形面、對面相等），且長＝闊＝高，故正方體是特殊的長方體。', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, '要用竹籤砌成一個長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + Hh + ' cm 的長方體，三種長度的竹籤各需要多少枝？',
        '各 4 枝，共 12 枝', ['各 2 枝，共 6 枝', '各 3 枝，共 9 枝', '各 6 枝，共 18 枝'],
        '長方體有 3 組互相平行的棱（長、闊、高），每組各 4 條，共 12 條棱。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, '附圖由 6 個相等正方形組成，它能否摺成一個完整的正方體？為甚麼？',
        '不能，因為圖中出現了 2×2「田字格」會重疊',
        ['可以，因為剛好有 6 個正方形', '不能，因為少了一個面', '可以，摺合後 1 與 6 相對'],
        '凡出現「田字格（2×2）」、「凹字格」或「一排 5 個」的圖樣，摺疊時必定有面重疊，無法摺成正方體！',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: '田字格假展開圖判別' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '？' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, '標準骰子相對兩面的點數之和必為 7。觀察附圖展開圖，標有「？」的一面應填上甚麼數字？',
        '6', ['1', '4', '2'],
        '「？」與「1」在橫排隔一格，互為對面，故「？」＝ 7 － 1 ＝ 6。',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: '對面點數和為 7 推理' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, '附圖是一個「無蓋」正方體紙盒的展開圖（十字形 5 格），摺起來後，哪一個面是「底面」（沒有對面）？',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' 對 ' + ch[4] + '，' + ch[1] + ' 對 ' + ch[3] + '，位於正中央的「' + ch[2] + '」沒有對面，是無蓋紙盒的底面！',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: '無蓋正方體找唯一底面' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, '用長 ' + tot + ' cm 的鐵線剛好圍成一個長方體框架，已知長 ' + L + ' cm、闊 ' + W + ' cm，它的高是多少 cm？',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        '一組（長＋闊＋高）＝ ' + tot + ' ÷ 4 ＝ ' + (L + W + Hh) + ' cm；高 ＝ ' + (L + W + Hh) + ' － ' + L + ' － ' + W + ' ＝ ' + Hh + ' cm（最常錯：忘先除 4！）。',
        { mode: 'fill', trap: '長方體總棱長反推高忘先除以 4' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, '把一個長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + Hh + ' cm 的長方體禮盒作十字形綁絲帶（底面與頂面各呈十字），打蝴蝶結另用 ' + bow + ' cm，共需絲帶多少 cm？',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        '十字綁法經過 2 條長、2 條闊和 4 條高！總長 ＝ 2×' + L + ' ＋ 2×' + W + ' ＋ 4×' + Hh + ' ＋ ' + bow + ' ＝ ' + tot + ' cm。',
        { mode: 'fill', trap: '禮盒十字綁絲帶高經過 4 次' });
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
      return H.mkQ(2, '觀察附圖的正方體展開圖，摺成正方體後，與「' + ch[0] + '」相對的面是哪一個？',
        ch[3], [ch[1], ch[2], ch[5]],
        '先配直排對面：' + ch[2] + ' 對 ' + ch[4] + '；上下翼：' + ch[1] + ' 對 ' + ch[5] + '；餘下 ' + ch[0] + ' 必對 ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Z 字轉折找相對面' });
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
      return H.mkQ(3, '（列式應用題）把一個長 ' + pack[0] + ' cm、闊 ' + pack[1] + ' cm、高 ' + pack[2] + ' cm 的長方體鐵線框架拆開，用全部鐵線重新屈折成一個正方體框架。這個正方體框架的體積是多少立方厘米？',
        vol + ' 立方厘米', [(pack[0] * pack[1] * pack[2]) + ' 立方厘米', (tot) + ' 立方厘米', (s * s * 6) + ' 立方厘米'],
        '鐵線總長 ＝ (' + pack[0] + ' ＋ ' + pack[1] + ' ＋ ' + pack[2] + ') × 4 ＝ ' + tot + ' cm；正方體邊長 ＝ ' + tot + ' ÷ 12 ＝ ' + s + ' cm；正方體體積 ＝ ' + s + ' × ' + s + ' × ' + s + ' ＝ ' + vol + ' 立方厘米。',
        { mode: 'word', trap: '棱長守恆（非體積守恆）轉求新體積' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '（列式應用題）美勞課要製作一個長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + Hh + ' cm 的有蓋長方體紙盒（不計駁口），裁剪展開圖最少需要多少平方厘米卡紙？',
        surf + ' 平方厘米', [(L * W + W * Hh + L * Hh) + ' 平方厘米', (L * W * Hh) + ' 平方厘米', (surf - L * W) + ' 平方厘米'],
        '6 個面兩兩相等：面積 ＝ (' + L + ' × ' + W + ' ＋ ' + W + ' × ' + Hh + ' ＋ ' + L + ' × ' + Hh + ') × 2 ＝ (' + (L * W) + ' ＋ ' + (W * Hh) + ' ＋ ' + (L * Hh) + ') × 2 ＝ ' + surf + ' 平方厘米。',
        { mode: 'word', trap: '長方體展開圖總面積漏乘 2' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: '三角', 4: '四角', 5: '五角', 6: '六角', 7: '七角', 8: '八角', 9: '九角', 10: '十角' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, '一個「' + PRISM_NAMES[n] + '柱」共有多少個頂點？',
        (2 * n) + ' 個', [(n + 1) + ' 個', (3 * n) + ' 個', (n + 2) + ' 個'],
        'n 角柱上下底面各有 n 個頂點，共 2n ＝ 2 × ' + n + ' ＝ ' + (2 * n) + ' 個頂點。', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, '一個「' + PRISM_NAMES[n] + '柱」共有多少條棱？',
        (3 * n) + ' 條', [(2 * n) + ' 條', (n + 2) + ' 條', (3 * n + 1) + ' 條'],
        'n 角柱有上底 n 條、下底 n 條、側棱 n 條，共 3n ＝ 3 × ' + n + ' ＝ ' + (3 * n) + ' 條棱。', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, '一個「' + PRISM_NAMES[n] + '柱」共有多少個面？',
        (n + 2) + ' 個', [(n + 1) + ' 個', (2 * n) + ' 個', n + ' 個'],
        'n 角柱有 2 個底面 ＋ n 個側面 ＝ ' + n + ' ＋ 2 ＝ ' + (n + 2) + ' 個面。', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, '一個「' + PRISM_NAMES[n] + '錐」共有多少個頂點？',
        (n + 1) + ' 個', [(2 * n) + ' 個', n + ' 個', (n + 2) + ' 個'],
        'n 角錐有底面 n 個頂點 ＋ 頂端 1 個尖頂 ＝ ' + n + ' ＋ 1 ＝ ' + (n + 1) + ' 個頂點。', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, '一個「' + PRISM_NAMES[n] + '錐」共有多少條棱？',
        (2 * n) + ' 條', [(3 * n) + ' 條', (n + 1) + ' 條', (2 * n + 1) + ' 條'],
        'n 角錐有底邊 n 條 ＋ 側棱 n 條 ＝ 2 × ' + n + ' ＝ ' + (2 * n) + ' 條棱。', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, '一個「' + PRISM_NAMES[n] + '錐」共有多少個面？',
        (n + 1) + ' 個', [(n + 2) + ' 個', (2 * n) + ' 個', n + ' 個'],
        'n 角錐有 1 個底面 ＋ n 個三角形側面 ＝ ' + n + ' ＋ 1 ＝ ' + (n + 1) + ' 個面。', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, '所有直立角柱的「側面」都是甚麼形狀？',
        '長方形（或正方形）', ['三角形', '梯形', '圓形'],
        '直立角柱的所有側面都是長方形（特殊情況為正方形），而所有角錐的側面都是三角形。', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, '所有角錐的「側面」都是甚麼形狀？',
        '三角形', ['長方形', '平行四邊形', '五邊形'],
        '角錐的側面全部匯聚於一個尖頂，故每個側面必為三角形。', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, '一個角柱共有 ' + (n + 2) + ' 個面，它是一個甚麼角柱？',
        PRISM_NAMES[n] + '柱', [PRISM_NAMES[Math.min(10, n + 1)] + '柱', PRISM_NAMES[n - 1] + '柱', PRISM_NAMES[n] + '錐'],
        '角柱面數 ＝ n ＋ 2，故底面邊數 n ＝ ' + (n + 2) + ' － 2 ＝ ' + n + '，是' + PRISM_NAMES[n] + '柱。', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, '一個角錐共有 ' + (2 * n) + ' 條棱，它是一個甚麼角錐？',
        PRISM_NAMES[n] + '錐', [PRISM_NAMES[Math.min(10, n + 1)] + '錐', PRISM_NAMES[Math.max(3, n - 1)] + '錐', PRISM_NAMES[n] + '柱'],
        '角錐棱數 ＝ 2n，故底面邊數 n ＝ ' + (2 * n) + ' ÷ 2 ＝ ' + n + '，是' + PRISM_NAMES[n] + '錐。', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, '一個角柱共有 ' + (3 * n) + ' 條棱，這個角柱的底面是甚麼多邊形？',
        n + ' 邊形', [(n + 2) + ' 邊形', (n - 1) + ' 邊形', (2 * n) + ' 邊形'],
        '角柱棱數 ＝ 3n，底面邊數 ＝ ' + (3 * n) + ' ÷ 3 ＝ ' + n + '，即 ' + n + ' 邊形。', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, '一個角柱共有 ' + (2 * n) + ' 個頂點，它共有多少個面？',
        (n + 2) + ' 個', [(n + 1) + ' 個', (2 * n) + ' 個', (3 * n) + ' 個'],
        '頂點 ＝ 2n → n ＝ ' + n + '；面數 ＝ n ＋ 2 ＝ ' + (n + 2) + ' 個。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, '下列哪一種立體圖形的「所有面（連底面）」都是三角形？',
        '三角錐', ['三角柱', '四角錐', '四角柱'],
        '三角錐的底面和 3 個側面全是三角形（共 4 個三角形面）；四角錐的底面是四邊形，三角柱的側面是長方形。',
        { mode: 'mc', trap: '混淆三角柱與三角錐的面形狀' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, '下列哪一個數目「不可能」是任何角柱的總棱數？',
        bad + ' 條', ['12 條', '15 條', '18 條'],
        '任何 n 角柱的總棱數都是 3n，必定是 3 的倍數，而 ' + bad + ' 不能被 3 整除！',
        { mode: 'mc', trap: '角柱棱數必為 3 的倍數' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, '一個立體圖形有 ' + v + ' 個面和 ' + v + ' 個頂點（面數與頂點數相等）。這是一個甚麼立體？',
        PRISM_NAMES[v - 1] + '錐', [PRISM_NAMES[v] + '錐', PRISM_NAMES[v - 2] + '柱', PRISM_NAMES[v - 1] + '柱'],
        '只有角錐的面數（n＋1）與頂點數（n＋1）相等！n ＝ ' + v + ' － 1 ＝ ' + (v - 1) + '，故為' + PRISM_NAMES[v - 1] + '錐。',
        { mode: 'mc', trap: '角錐面數等於頂點數（減 1 得底邊）' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? '柱' : '錐');
      return H.mkQ(2, '手工課用膠泥球作頂點、竹籤作棱，製作一個「' + name + '」框架，共需膠泥球和竹籤合共多少件？',
        (balls + sticks) + ' 件', [sticks + ' 件', balls + ' 件', (balls + sticks + n) + ' 件'],
        name + '需膠泥球（頂點）' + balls + ' 粒 ＋ 竹籤（棱）' + sticks + ' 枝 ＝ ' + (balls + sticks) + ' 件。',
        { mode: 'fill', trap: '問膠泥球與竹籤合共總數' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, '一個角柱的棱數比它的頂點數多 ' + n + '，這個角柱共有多少個面？',
        (n + 2) + ' 個', [(n + 1) + ' 個', (2 * n) + ' 個', n + ' 個'],
        '角柱棱數 － 頂點數 ＝ 3n － 2n ＝ n，故 n ＝ ' + n + '（' + PRISM_NAMES[n] + '柱），面數 ＝ ' + n + ' ＋ 2 ＝ ' + (n + 2) + ' 個！',
        { mode: 'fill', trap: '由棱頂差反推底面邊數再求面數' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, '一個' + PRISM_NAMES[n] + '柱與一個' + PRISM_NAMES[n] + '錐的「總棱數」相差多少條？',
        n + ' 條', [(n + 1) + ' 條', (2 * n) + ' 條', (n - 1) + ' 條'],
        PRISM_NAMES[n] + '柱有 ' + (3 * n) + ' 條棱，' + PRISM_NAMES[n] + '錐有 ' + (2 * n) + ' 條棱，相差 ' + (3 * n) + ' － ' + (2 * n) + ' ＝ ' + n + ' 條。',
        { mode: 'fill', trap: '混淆柱錐棱數公式' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '（列式應用題）一個角柱的頂點數、棱數和面數加起來共有 ' + tot + '。這個立體是幾角柱？它共有多少條棱？',
        PRISM_NAMES[n] + '柱，' + (3 * n) + ' 條棱',
        [PRISM_NAMES[n + 1] + '柱，' + (3 * (n + 1)) + ' 條棱', PRISM_NAMES[n - 1] + '柱，' + (3 * (n - 1)) + ' 條棱', PRISM_NAMES[n] + '錐，' + (2 * n) + ' 條棱'],
        '角柱頂＋棱＋面 ＝ 2n ＋ 3n ＋ (n ＋ 2) ＝ 6n ＋ 2 ＝ ' + tot + ' → 6n ＝ ' + (tot - 2) + ' → n ＝ ' + n + '（' + PRISM_NAMES[n] + '柱），棱數 ＝ 3 × ' + n + ' ＝ ' + (3 * n) + ' 條。',
        { mode: 'word', trap: '利用 6n＋2 反推柱體' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '（列式應用題）把一個' + PRISM_NAMES[n] + '錐的底面，完全貼合在一個等底的' + PRISM_NAMES[n] + '柱的頂面上，組成一座小塔。這座小塔外露的表面共有多少個面？共有多少條棱？',
        faces + ' 個面，' + edges + ' 條棱',
        [(2 * n + 3) + ' 個面，' + (5 * n) + ' 條棱', (2 * n + 1) + ' 個面，' + (5 * n) + ' 條棱', (2 * n + 2) + ' 個面，' + edges + ' 條棱'],
        '貼合後 2 個重合面隱藏：面數 ＝ (' + (n + 2) + ' ＋ ' + (n + 1) + ') － 2 ＝ ' + faces + ' 個；重合的 ' + n + ' 條底棱只計一次：棱數 ＝ ' + (3 * n) + ' ＋ ' + (2 * n) + ' － ' + n + ' ＝ ' + edges + ' 條。',
        { mode: 'word', trap: '立體貼合須減去隱藏面與重合棱' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['北方', '東北方', '東方', '東南方', '南方', '西南方', '西方', '西北方'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + '原本面向「' + DIRS8[start] + '」，順時針轉了 90° 後，現在面向哪一個方向？',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        '八方向相鄰每格為 45°，順時針轉 90° 即轉 2 格：' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + '原本面向「' + DIRS8[start] + '」，逆時針轉了 90° 後，現在面向哪一個方向？',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        '逆時針轉 90° 即逆轉 2 格：' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + '原本面向「' + DIRS8[start] + '」，順時針轉了 45° 後，現在面向哪一個方向？',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        '每轉 45° 等於轉 1 格，由' + DIRS8[start] + '順時針轉 1 格是' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + '原本面向「' + DIRS8[start] + '」，逆時針轉了 45° 後，現在面向哪一個方向？',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '逆時針轉 45° 即逆轉 1 格：' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + '原本面向「' + DIRS8[start] + '」，順時針轉了 135° 後，現在面向哪一個方向？',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° ＝ 3 格，由' + DIRS8[start] + '順時針數 3 格到達' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + '原本面向「' + DIRS8[start] + '」，逆時針轉了 135° 後，現在面向哪一個方向？',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° 等於 3 格，由' + DIRS8[start] + '逆時針數 3 格到達' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, '指南針指針原本指向「' + DIRS8[start] + '」，旋轉 180°（半圈）後會指向哪一個方向？',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        '轉 180° 即轉 4 格，剛好指向正相反的' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, '與「' + DIRS8[start] + '」完全相反的方向是哪一個？',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        '東對西、南對北，故' + DIRS8[start] + '的相反方向是' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + '面向「' + DIRS8[start] + '」，順時針轉了 3 個直角（270°）後，現在面向哪一個方向？',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        '順時針轉 270°（6 格）等同逆時針轉 90°（2 格），結果面向' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, '由「' + DIRS8[start] + '」順時針轉到「' + DIRS8[end] + '」，一共轉了多少度？',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        '由' + DIRS8[start] + '順時針數到' + DIRS8[end] + '共經過 ' + steps + ' 格：' + steps + ' × 45° ＝ ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + '面向「' + DIRS8[start] + '」站立，聽到「向' + (right ? '右' : '左') + '轉」口令（轉 90°）後，現在面向哪一方？',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        '向右轉 ＝ 順時針轉 90°；向左轉 ＝ 逆時針轉 90°，故轉向' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, '機械人原本面向「' + DIRS8[start] + '」，順時針旋轉 225° 後，現在面向哪一個方向？',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° ＝ 5 格，由' + DIRS8[start] + '順時針數 5 格到達' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, '地圖上，' + pl[0] + '在' + pl[1] + '的「' + DIRS8[d] + '」。那麼，' + pl[1] + '在' + pl[0] + '的哪一個方向？',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        '觀測中心由「' + pl[1] + '」換成「' + pl[0] + '」，方向必定完全相反：' + DIRS8[d] + '的相反是' + DIRS8[opp] + '！',
        { mode: 'mc', trap: '參考點對調方向須取相反' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + '順時針轉了 ' + deg + '° 後，現在面向「' + DIRS8[end] + '」。請問他「原來」面向哪一個方向？',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        '求原來方向須「反方向倒轉」：由' + DIRS8[end] + '逆時針轉 ' + deg + '°（' + steps + ' 格），回到' + DIRS8[orig] + '。',
        { mode: 'mc', trap: '倒推原方向誤順向再轉' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + '原本面向「' + DIRS8[start] + '」，先順時針轉 ' + (s1 * 45) + '°，再逆時針轉 ' + (s2 * 45) + '°。最後他面向哪一個方向？',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        '淨轉向 ＝ 順時針 ' + (s1 * 45) + '° － ' + (s2 * 45) + '° ＝ 順時針 ' + ((s1 - s2) * 45) + '°（' + (s1 - s2) + ' 格），到達' + DIRS8[end] + '。',
        { mode: 'mc', trap: '順逆抵消誤作相加' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['右方', '南方', '北方', '西方', '東方'],
        ['下方', '西方', '東方', '南方', '北方']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === '右方'
        ? '在一張特別方向標地圖上，「北方」指向紙面的【右方】。那麼紙面的【下方】代表哪一個方向？'
        : '在一張特別方向標地圖上，「北方」指向紙面的【下方】。那麼紙面的【右方】代表哪一個方向？';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        '按「北→東→南→西」順時針排列推算：若北方在右，則東方在下、南方在左…等等！小心核對！',
        { mode: 'mc', trap: '非標準上北地圖方向推算' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, '風向標原本指向「' + DIRS8[start] + '」，逆時針轉了 ' + deg + '° 後，指向哪一個方向？',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '逆時針轉 ' + deg + '°（' + steps + ' 格）＝ 順時針轉 ' + (360 - deg) + '°（' + (8 - steps) + ' 格），指向' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: '大角度逆時針轉向' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, '要由「' + DIRS8[start] + '」轉至「' + DIRS8[end] + '」，轉動「最少」度數的方法是怎樣？',
        '逆時針轉 ' + deg + '°', ['順時針轉 ' + deg + '°', '順時針轉 ' + (360 - deg) + '°', '逆時針轉 ' + (360 - deg) + '°'],
        '由' + DIRS8[start] + '逆時針只需 ' + Math.abs(steps) + ' 格（' + deg + '°），比順時針 ' + (360 - deg) + '° 更少！',
        { mode: 'mc', trap: '須選最小角而非順時針大角' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '（應用題）小明由' + pl[0] + '出發，先向「' + DIRS8[d1] + '」走到' + pl[1] + '，再向「' + DIRS8[d2] + '」走到' + pl[2] + '。若他沿原路從' + pl[2] + '返回' + pl[0] + '，應先向哪一方走到' + pl[1] + '，再向哪一方回到' + pl[0] + '？',
        '先向' + DIRS8[r2] + '，再向' + DIRS8[r1],
        ['先向' + DIRS8[r1] + '，再向' + DIRS8[r2], '先向' + DIRS8[d2] + '，再向' + DIRS8[d1], '先向' + DIRS8[d1] + '，再向' + DIRS8[d2]],
        '原路折返不但「每段方向要取相反」，而且「先後次序也要倒轉」：' + pl[2] + '→' + pl[1] + '（' + DIRS8[r2] + '），再 ' + pl[1] + '→' + pl[0] + '（' + DIRS8[r1] + '）。',
        { mode: 'mc', trap: '回程路線方向相反且次序倒轉' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['向北走 2 格，再向東走 2 格', '東北方', '西北方', '東南方', '西南方'],
        ['向南走 3 格，再向西走 3 格', '西南方', '東南方', '西北方', '東北方'],
        ['向北走 2 格，再向西走 2 格', '西北方', '東北方', '西南方', '東南方'],
        ['向南走 2 格，再向東走 2 格', '東南方', '西南方', '東北方', '西北方']
      ]);
      return H.mkQ(3, '（應用題）在方格紙上，' + name + '從起點 O 出發，先' + pack[0] + '到達終點 P。請問終點 P 在起點 O 的哪一個方向？（請寫出起點 O 望向終點 P 的方向）',
        pack[1], [pack[2], pack[3], pack[4]],
        '向北/南與向東/西走的格數相等，故合成 45° 對角方向：終點 P 在起點 O 的' + pack[1] + '。',
        { mode: 'mc', trap: '區分「P 在 O 的方向」與「O 在 P 的方向」' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['右方', '下方', '東方', '南方', '西方', '北方'],
      ['右方', '左方', '南方', '東方', '西方', '北方'],
      ['下方', '右方', '西方', '東方', '南方', '北方'],
      ['左方', '上方', '東方', '西方', '南方', '北方']
    ]);
    return H.mkQ(2, '在一張旋轉過的地圖上，方向標顯示「北方」指向紙面的【' + pack[0] + '】。按照「北→東→南→西」順時針排列，紙面的【' + pack[1] + '】代表哪一個方向？',
      pack[2], [pack[3], pack[4], pack[5]],
      '把指南針順時針配對（北→東→南→西）：當北方指向' + pack[0] + '時，' + pack[1] + '必為' + pack[2] + '！',
      { mode: 'mc', trap: '非標準上北地圖順時針配對' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['合唱團', '籃球隊', '編程班', '繪畫班', '田徑隊', '游泳隊'], 3);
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
    var svg = H.SVG5.compBar(cats, '男生', v1, '女生', v2, 50, 10, '人數');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, '根據附圖的複合棒形圖，參加「' + d.cats[idx] + '」的男生有多少人？',
        d.v1[idx] + ' 人', [d.v2[idx] + ' 人', (d.v1[idx] + d.v2[idx]) + ' 人', (d.v1[idx] + 5) + ' 人'],
        '看圖例藍色棒代表男生，' + d.cats[idx] + '藍色棒高度對準 ' + d.v1[idx] + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, '根據附圖的複合棒形圖，參加「' + d.cats[idx] + '」的女生有多少人？',
        d.v2[idx] + ' 人', [d.v1[idx] + ' 人', (d.v1[idx] + d.v2[idx]) + ' 人', (d.v2[idx] + 5) + ' 人'],
        '看圖例紅色棒代表女生，' + d.cats[idx] + '紅色棒高度對準 ' + d.v2[idx] + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, '根據附圖的複合棒形圖，參加「' + d.cats[idx] + '」的男女生合共有多少人？',
        sum + ' 人', [Math.abs(d.v1[idx] - d.v2[idx]) + ' 人', d.v1[idx] + ' 人', (sum + 10) + ' 人'],
        d.cats[idx] + '合共 ＝ ' + d.v1[idx] + ' ＋ ' + d.v2[idx] + ' ＝ ' + sum + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, '根據附圖的複合棒形圖，「' + d.cats[idx] + '」的男生和女生人數相差多少人？',
        diff + ' 人', [(d.v1[idx] + d.v2[idx]) + ' 人', (diff + 5) + ' 人', Math.max(d.v1[idx], d.v2[idx]) + ' 人'],
        '相差 ＝ ' + Math.max(d.v1[idx], d.v2[idx]) + ' － ' + Math.min(d.v1[idx], d.v2[idx]) + ' ＝ ' + diff + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, '根據附圖，三個興趣班的【男生】合共有多少人？',
        s1 + ' 人', [s2 + ' 人', (s1 + s2) + ' 人', (s1 + 10) + ' 人'],
        '三個班男生總和 ＝ ' + d.v1[0] + ' ＋ ' + d.v1[1] + ' ＋ ' + d.v1[2] + ' ＝ ' + s1 + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, '根據附圖，三個興趣班的【女生】合共有多少人？',
        s2 + ' 人', [s1 + ' 人', (s1 + s2) + ' 人', (s2 + 10) + ' 人'],
        '三個班女生總和 ＝ ' + d.v2[0] + ' ＋ ' + d.v2[1] + ' ＋ ' + d.v2[2] + ' ＝ ' + s2 + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['星期一', '星期二', '星期三'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, '觀察附圖的複合棒形圖，縱軸每「1 大格」代表多少本借閱量？',
        step + ' 本', [(step * 2) + ' 本', (step / 2) + ' 本', (step * 5) + ' 本'],
        '看縱軸相鄰刻度由 0 跳到 ' + step + '，故每大格代表 ' + step + ' 本。',
        { mode: 'fill', svg: H.SVG5.compBar(cats, '中文書', v1, '英文書', v2, step * 5, step, '本數') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, '根據附圖，哪一個興趣班的【男生】人數最多？',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], '三個一樣多'],
        '比較三支藍色棒，最高的是 ' + cats[bestIdx] + '（45 人）。',
        { mode: 'mc', svg: H.SVG5.compBar(cats, '男生', vals, '女生', v2, 50, 10, '人數') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, '根據附圖，哪一個興趣班的【總人數】最多？',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], '三個一樣多'],
        c2[bestIdx] + '共有 ' + a2[bestIdx] + ' ＋ ' + b2[bestIdx] + ' ＝ 75 人，為三組最多。',
        { mode: 'mc', svg: H.SVG5.compBar(c2, '男生', a2, '女生', b2, 50, 10, '人數') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, '根據附圖，' + cats[0] + '的男生比' + cats[1] + '的男生多多少人？',
        '20 人', ['15 人', '10 人', '70 人'],
        cats[0] + '男生 45 人 － ' + cats[1] + '男生 25 人 ＝ 20 人。',
        { mode: 'fill', svg: H.SVG5.compBar(cats, '男生', v1, '女生', v2, 50, 10, '人數') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, '根據附圖，三個興趣班的男生和女生【合共】有多少人次參加？',
        tot + ' 人次', [s1 + ' 人次', (tot - s1) + ' 人次', (tot + 10) + ' 人次'],
        '男生共 ' + s1 + ' ＋ 女生共 ' + (tot - s1) + ' ＝ ' + tot + ' 人次。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, '在統計學中，使用「複合棒形圖」（並排雙棒）比單一棒形圖有甚麼主要好處？',
        '能同時並排比較同一類別內兩組相關數據的差異',
        ['能顯示一天內氣溫的連續變化趨勢', '能精確顯示各部分佔總數的圓心角', '可以不需要畫出縱軸刻度'],
        '複合棒形圖適合並排比較兩組數據（例如男與女、上學期與下學期）；連續變化用折線圖，佔比用圓形圖。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, '根據附圖，哪一個興趣班的【男女生人數相差最多】？',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], '三組差距相同'],
        c2[bestIdx] + '男生 45 人、女生 20 人，相差 25 人，為三組最大差距（不可只看最高棒！）。',
        { mode: 'mc', svg: H.SVG5.compBar(c2, '男生', a2, '女生', b2, 50, 10, '人數'), trap: '相差最多易誤選總數最多' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, '根據附圖，哪一個興趣班的男女生人數【最接近】？',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], '沒有分別'],
        c2[bestIdx] + '男女只差 35 － 30 ＝ 5 人，兩棒高度最接近。',
        { mode: 'mc', svg: H.SVG5.compBar(c2, '男生', a2, '女生', b2, 50, 10, '人數'), trap: '最接近即高度差最小' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['4A 班', '4B 班', '4C 班'], ['5A 班', '5B 班', '5C 班'], ['甲組', '乙組', '丙組']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, '根據附圖，三組的【男生總人數】比【女生總人數】多多少人？',
        diff + ' 人', [(diff - 5) + ' 人', (diff + 10) + ' 人', (s1 + s2) + ' 人'],
        '男生共 ' + v1.join('＋') + ' ＝ ' + s1 + ' 人；女生共 ' + v2.join('＋') + ' ＝ ' + s2 + ' 人；多 ' + s1 + ' － ' + s2 + ' ＝ ' + diff + ' 人。',
        { mode: 'fill', svg: H.SVG5.compBar(grp, '男生', v1, '女生', v2, 50, 10, '人數'), trap: '全圖總和對比易只減一組' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['蘋果', '橙', '雪梨'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['蘋果', '香芒', '西瓜'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['提子', '橙', '士多啤梨'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, '附圖是生果店上下午銷量複合棒形圖。全日「' + set[0][idx] + '」的總銷量佔三種生果全日總銷量的幾分之幾？（約至最簡）',
        set[4], set[5],
        '全日' + set[0][idx] + ' ＝ ' + set[1][idx] + '＋' + set[2][idx] + ' ＝ ' + sumItem + ' 個；總數 ＝ ' + tot + ' 個；佔 ' + sumItem + '/' + tot + ' ＝ ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], '上午', set[1], '下午', set[2], 40, 10, '個數'), trap: '忘記加總上下午兩段再約簡' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['1 月', '2 月', '3 月'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, '附圖是文具店 1 至 3 月筆記簿（每本 ' + p1 + ' 元）和文件夾（每個 ' + p2 + ' 元）銷量。' + cats[mIdx] + '份兩款文具共收得多少元？',
        rev + ' 元', [((v1[mIdx] + v2[mIdx]) * p1) + ' 元', ((v1[mIdx] + v2[mIdx]) * p2) + ' 元', (rev + 50) + ' 元'],
        cats[mIdx] + '筆記簿 ' + v1[mIdx] + ' 本 × ' + p1 + ' 元 ＝ ' + (v1[mIdx] * p1) + ' 元；文件夾 ' + v2[mIdx] + ' 個 × ' + p2 + ' 元 ＝ ' + (v2[mIdx] * p2) + ' 元；共 ' + rev + ' 元（留心單價不同！）。',
        { mode: 'fill', svg: H.SVG5.compBar(cats, '筆記簿', v1, '文件夾', v2, 40, 10, '數量'), trap: '兩棒單價不同不可先相加再乘' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['數學組', '科學組', '藝術組', '音樂組', '戲劇組'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, '根據附圖，有幾多個組別的【女生人數比男生多】？這些組別的女生合共有多少人？',
        '2 個組別，共 ' + sumF + ' 人', ['1 個組別，共 ' + c + ' 人', '2 個組別，共 ' + (a + b + c) + ' 人', '3 個組別，共 ' + (a + b + c) + ' 人'],
        '女生多於男生的是' + cats[1] + '（' + b + '＞' + v1[1] + '）和' + cats[2] + '（' + c + '＞' + v1[2] + '），共 2 組；女生合共 ' + b + ' ＋ ' + c + ' ＝ ' + sumF + ' 人。',
        { mode: 'mc', svg: H.SVG5.compBar(cats, '男生', v1, '女生', v2, 50, 10, '人數'), trap: '條件篩選後只加符合組別' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['第一季', '第二季', '第三季'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '（列式應用題）附圖是甲、乙兩間分店首三季的單車銷量。乙店平均每季的銷量比甲店平均每季多多少輛？',
        dAvg + ' 輛', [(dAvg * 3) + ' 輛', (dAvg * 2) + ' 輛', (baseA + dAvg) + ' 輛'],
        '甲店總銷量 ＝ ' + v1.join('＋') + ' ＝ ' + s1 + ' 輛，平均 ' + baseA + ' 輛；乙店總銷量 ＝ ' + v2.join('＋') + ' ＝ ' + s2 + ' 輛，平均 ' + (baseA + dAvg) + ' 輛；相差 ＝ ' + dAvg + ' 輛。',
        { mode: 'word', svg: H.SVG5.compBar(cats, '甲店', v1, '乙店', v2, 50, 10, '銷量(輛)'), trap: '忘記除以季數 3 而誤答總差 ' + (dAvg * 3) + ' 輛' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '（列式應用題）附圖顯示高年級三級參加運動日的男女生人數。學校預計連同小三級在內，全部男生共有 ' + target + ' 人參加，請問小三級有多少名男生參加？（留心不要錯加女生人數！）',
        need + ' 名', [Math.abs(target - s2) + ' 名', (need + 10) + ' 名', (need + 5) + ' 名'],
        '高年級男生合共 ＝ ' + v1.join(' ＋ ') + ' ＝ ' + s1 + ' 名；小三男生 ＝ ' + target + ' － ' + s1 + ' ＝ ' + need + ' 名。',
        { mode: 'word', svg: H.SVG5.compBar(cats, '男生', v1, '女生', v2, 50, 10, '人數'), trap: '圖表含干擾女生數據' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* LearnMore HK P5 Real-Exam Addon (+130 authentic HK school exam templates, appended at index >= 20) */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS;
  B.P5 = B.P5 || {};
  var ADDON = {"MATH-P5-01-LARGENUM":[[1,"用中國數字寫出「600 741 000」：______","六億零七十四萬一千",[],"按四位分級：6｜0074｜1000 → 六億、零七十四萬、一千（末尾三個零不讀）。 ｜ 評分紅線：漏寫「零」或多寫末尾「零」均得 0 分。","fill","億級與萬級中間多零讀法",null],[1,"用阿拉伯數字寫出「四億零二萬八千三百」：______","400 028 300（或 400028300）",[],"億級 4、萬級 0002、個級 8300，合寫為 400 028 300。 ｜ 評分紅線：漏補任何一個 0 得 0 分。","fill","中國數字轉阿拉伯數字萬級補三零",null],[1,"用阿拉伯數字寫出「二千零六萬七千零四」：______","20 067 004（或 20067004）",[],"萬級 2006（二千零六萬）、個級 7004（七千零四），寫作 20 067 004。 ｜ 評分紅線：答案正確給分。","fill","萬級與個級同時中間有零",null],[1,"以下哪一個數的千萬位數字是 4，而萬位數字是 3？","45 039 000",["4 930 000","38 740 000","4 238 000"],"45 039 000 是八位數，千萬位是 4、百萬位 5、十萬位 0、萬位 3；A 與 D 只有七位數（最高百萬位）。 ｜ 評分紅線：選 C 給分。","mc","千萬位與萬位雙重數位篩選",null],[1,"(a) 把 84 783 324 取近似值至百萬位：______；(b) 把 217 763 取近似值至萬位：______。","(a) 85 000 000；(b) 220 000",[],"(a) 看十萬位 7 ≥ 5 進位，得 85 000 000；(b) 看千位 7 ≥ 5 進位，得 220 000。 ｜ 評分紅線：每空 1 分；不可漏寫後面的 0（或寫作「8500 萬」/「22 萬」亦可）。","fill","多位數取近似值至萬位與百萬位",null],[1,"依規律填空（全對才給分）：388 000 → 389 000 → ______ → ______ → 392 000","390 000，391 000",[],"每次順數加 1000，由 389 000 跨萬進位至 390 000、391 000。 ｜ 評分紅線：全對才給分。","fill","大數規律順數每加1000",null],[1,"用中國數字寫出「最小的七位奇數」：______","一百萬零一",[],"最小的七位數是 1 000 000（偶數），加 1 得最小的七位奇數 1 000 001，讀作「一百萬零一」。 ｜ 評分紅線：答一百萬（偶數）得 0 分。","fill","寫出最小七位奇數並讀寫",null],[2,"從以下 8 張數字卡「5、8、4、7、1、3、2、9」中選出 7 張，組成一個最大的七位奇數：______","9 875 431",[],"要令七位數最大，前六位盡可能取最大數字 9、8、7、5、4、3（捨棄偶數 2），把最小奇數 1 放個位，得 9 875 431（比捨棄 1 得到的 9 875 423 更大！）。 ｜ 評分紅線：常見失分：習慣性棄掉最小數字 1 而寫成 9 875 423（未發現棄掉偶數 2、把 1 放個位能讓十位多 1 變成 3！），0 分。","fill","八張數卡只選七張組最大七位奇數",null],[2,"「9 999 997」最少要加上 ______，才能成為一個八位奇數。","4",[],"最小八位數是 10 000 000（偶數），最小八位奇數是 10 000 001；10 000 001 - 9 999 997 = 4。 ｜ 評分紅線：極易漏看「奇數」而答 3（得 10 000 000 偶數），0 分！","fill","跨位進位成為八位「奇數」雙重陷阱",null],[2,"細看六柱算柱（表示 235 904）：。這個數中，萬位所表示的數值是千位所表示數值的 ______ 倍。","6",[],"萬位的「3」表示 30 000，千位的「5」表示 5000；30 000 ÷ 5000 = 6 倍！ ｜ 評分紅線：大量學生死背「相鄰數位相差 10 倍」而誤答 10，得 0 分！","fill","萬位數值是千位數值的幾倍(30000÷5000=6倍，非10倍!)",{"kind":"abacus_6col","columns":["十萬","萬","千","百","十","個"],"beads":[2,3,5,9,0,4]}],[2,"甲公司去年的支出是 635 694 元。當取近似值至「千位」時，甲公司和乙公司的支出完全一樣。下列哪一個可能是乙公司的實際支出？","636 423 元",["635 204 元","636 647 元","634 780 元"],"甲公司 635 694 取近似值至千位是 636 000；逐項驗算：A→635 000、B→637 000、C(636 423)→636 000、D→635 000。 ｜ 評分紅線：選 C 給分。","mc","兩公司取近似值至千位相同反推實際支出",null],[3,"把下列四個數由大至小排列（寫出英文字母，全對才給分）：\nA. 二億四千萬零九   B. 最小的九位奇數   C. 231 500 000   D. 九千八百萬","A > C > B > D",[],"化為阿拉伯數字比較：A = 240 000 009、B = 100 000 001、C = 231 500 000、D = 98 000 000；故 A > C > B > D。 ｜ 評分紅線：全對才給分；常誤把九千八百萬（八位數）排在最小九位奇數之前。","fill","中國數字、阿拉伯數字與文字定義(最小九位奇數)混排、全對才給分",null],[2,"已知正整數 K 恰好只有 3 個因數，分別是 1、5 和 K，那麼 K = ______。","25",[],"除了 1 和本身之外只有一個因數 5，表示 K = 5 × 5 = 25（其因數為 1、5、25 共 3 個）。 ｜ 評分紅線：答案正確給分。","fill","重溫因數推斷：恰好只有3個因數必為質數的平方",null]],"MATH-P5-02-FRACADD":[[1,"3 又 7/9 + 5 又 1/4 + 1/2 = ?（答案須約至最簡分數）","9 又 19/36",[],"通分至分母 36：3 又 28/36 + 5 又 9/36 + 18/36 = 8 又 55/36 = 9 又 19/36。 ｜ 評分紅線：答案須化為最簡帶分數。","fill","異分母帶分數連加通分與約簡",null],[1,"7 - 2 又 5/7 - 1/6 = ?","4 又 5/42",[],"先合並兩個減數：2 又 30/42 + 7/42 = 2 又 37/42；7 - 2 又 37/42 = 6 又 42/42 - 2 又 37/42 = 4 又 5/42。 ｜ 評分紅線：答案正確給分。","fill","整數連減兩個異分母分數",null],[1,"11 又 1/4 - 8 又 3/8 + 5 又 1/2 = ?","8 又 3/8",[],"通分至分母 8：11 又 2/8 - 8 又 3/8 + 5 又 4/8 = (11 - 8 + 5) + (2 - 3 + 4)/8 = 8 又 3/8。 ｜ 評分紅線：答案正確給分。","fill","異分母帶分數加減混合(進借位)",null],[1,"在 3 又 9/11、2 又 1/2 和 2 又 3/8 中，最小的分數是 ______。","2 又 3/8",[],"先比較整數部分，3 又 9/11 最大；再比較 1/2 (= 4/8) 與 3/8，3/8 較小，故 2 又 3/8 最小。 ｜ 評分紅線：答案正確給分。","fill","比較三個帶分數大小",null],[1,"哥哥參加全長 42 公里的馬拉松，先跑了 15 又 5/6 公里到第一休息站，再跑了 7 又 3/4 公里到第二休息站，餘下路程還有多少公里？","18 又 5/12 公里",[],"餘下路程：42 - 15 又 5/6 - 7 又 3/4 = 42 - (15 又 10/12 + 7 又 9/12) = 42 - 23 又 7/12 = 18 又 5/12（公里）\n答：餘下路程還有 18 又 5/12 公里。 ｜ 評分紅線：橫式、步驟、最簡答案與答句齊全。","word","三段路程減法求餘下公里",null]],"MATH-P5-03-FRACMUL":[[1,"6 又 2/9 × 1 又 3/8 = ?（答案須約至最簡）","8 又 5/9",[],"化假分數：(56/9) × (11/8) = (7/9) × (11/1) = 77/9 = 8 又 5/9。 ｜ 評分紅線：常見錯誤：誤把整數乘整數、分數乘分數（寫成 6×1 + 2/9×3/8），全題 0 分！","fill","帶分數乘法化假分數交叉約簡",null],[1,"5/12 × (3 - 1 又 1/5) = ?（答案須約至最簡）","3/4",[],"括號內 3 - 1 又 1/5 = 1 又 4/5 = 9/5；5/12 × 9/5 = 9/12 = 3/4。 ｜ 評分紅線：未約簡（寫 9/12）扣分。","fill","先算括號再算分數乘法",null],[2,"一套小說分為上、下兩冊。上冊有 240 頁，下冊的頁數是上冊的 1 又 1/15 倍。這套小說兩冊「共有」多少頁？","496 頁",[],"兩冊共有：240 + 240 × 1 又 1/15 = 240 + 256 = 496（頁）（或 240 × (1 + 1 又 1/15) = 496 頁）\n答：兩冊共有 496 頁。 ｜ 評分紅線：只求出下冊 256 頁而忘記加上冊 240 頁，橫式錯全題 0 分。","word","下冊是上冊1又1/15倍求「兩冊共有」",null],[2,"紙包檸檬茶每包有 250 mL，樽裝檸檬茶的容量比紙包檸檬茶「多 9/10」（即多紙包容量的 9/10）。樽裝檸檬茶有 ______ mL。","475",[],"250 × (1 + 9/10) = 250 × (19/10) = 475 mL（或 250 + 250 × 9/10 = 250 + 225 = 475 mL）。 ｜ 評分紅線：不可誤作 250 + 9/10 = 250 又 9/10 mL（漏乘基準量 250 mL）。","fill","分數「多9/10」是比例而非實數毫升",null],[3,"製作一個蝴蝶結需要絲帶 1 又 1/6 米，媽媽有絲帶 12 又 1/2 米，她想製作 10 個蝴蝶結。\n(a) 她有的絲帶足夠嗎？（足夠 / 不足夠）：______；\n(b) 為什麼？（用算式說明）：______。","(a) 足夠；(b) 製作 10 個只需 1 又 1/6 × 10 = 11 又 2/3 米，小於 12 又 1/2 米（還餘 5/6 米）",[],"所需絲帶 = (7/6) × 10 = 70/6 = 11 又 2/3 米；因為 11 又 2/3 < 12 又 1/2，所以足夠。 ｜ 評分紅線：結論與算式理據必須完全一致才給滿分。","fill","港式開放理由題：「足夠嗎？為什麼？」",null],[1,"小狗每天吃狗糧 1/6 公斤，牠一星期共吃狗糧多少公斤？（答案化為帶分數）","1 又 1/6 公斤",[],"一星期有 7 天。\n共吃狗糧：1/6 × 7 = 7/6 = 1 又 1/6（公斤）\n答：牠一星期共吃狗糧 1 又 1/6 公斤。 ｜ 評分紅線：須化帶分數 1 又 1/6（不留假分數 7/6）。","word","分數乘法連一星期(7天)",null],[1,"一袋紅米重 2 公斤，一袋白米的重量是紅米的 4 又 1/2 倍。陳先生一家上星期吃了 1/6 袋白米，即吃了白米 ______ 公斤。","1 又 1/2（或 1.5）",[],"一袋白米重 2 × 4 又 1/2 = 9 公斤；吃了 9 × 1/6 = 9/6 = 1 又 1/2 公斤。 ｜ 評分紅線：未約簡扣分。","fill","兩步分數乘法(先求白米重量再乘吃去份數)",null]],"MATH-P5-04-FRACDIV":[[1,"9/10 ÷ 6 = ?（答案須約至最簡）","3/20",[],"9/10 × 1/6 = (3/10) × (1/2) = 3/20。 ｜ 評分紅線：未約至最簡（寫 9/60）扣分。","fill","分數除以整數化乘倒數約簡",null],[1,"24 ÷ 3 又 3/13 = ?（答案須約至最簡）","7 又 3/7",[],"3 又 3/13 = 42/13；24 × (13/42) = (4 × 13) / 7 = 52/7 = 7 又 3/7。 ｜ 評分紅線：答案須化帶分數約至最簡。","fill","整數除以帶分數化假分數倒數",null],[1,"3/4 × 2 又 2/5 ÷ 6/7 = ?（答案須約至最簡）","2 又 1/10",[],"(3/4) × (12/5) × (7/6) = (3 × 12 × 7) / (4 × 5 × 6) = 21/10 = 2 又 1/10。 ｜ 評分紅線：答案正確且最簡給分。","fill","分數乘除混合(只顛倒除數)",null],[1,"12 ÷ 1 又 1/5 ÷ 2 又 2/3 = ?（答案須約至最簡）","3 又 3/4",[],"12 × (5/6) × (3/8) = 10 × (3/8) = 30/8 = 15/4 = 3 又 3/4。 ｜ 評分紅線：學生常忘記將第二個除數也取倒數。","fill","分數連除全部除數倒數相乘",null],[1,"2 又 1/12 × 4/5 + 3 又 2/3 ÷ 2 又 4/9 = ?（答案須約至最簡）","3 又 1/6",[],"左半：(25/12) × (4/5) = 5/3 = 1 又 2/3；右半：(11/3) × (9/22) = 3/2 = 1 又 1/2；合計 1 又 4/6 + 1 又 3/6 = 3 又 1/6。 ｜ 評分紅線：答案須約至最簡帶分數。","fill","分數乘除並存先乘除後加",null],[1,"以下哪一道算式最適合用來估計「5 又 7/10 ÷ 2 又 3/4」的值？","6 ÷ 3",["5 ÷ 2","5 ÷ 3","6 ÷ 2"],"5 又 7/10 接近 6（7/10 > 1/2）；2 又 3/4 接近 3（3/4 > 1/2）；故最適合用 6 ÷ 3 估計。 ｜ 評分紅線：選 D 給分。","mc","分數除法四捨五入至整數估算",null],[1,"多少個「5/7」相加後的總和是 8 又 4/7？","12",["4","8","10"],"8 又 4/7 = 60/7；(60/7) ÷ (5/7) = 60 ÷ 5 = 12 個。 ｜ 評分紅線：選 D 給分。","mc","連加轉除法：多少個5/7相加得8又4/7",null],[1,"一箱士多啤梨重 10 又 1/2 公斤，店員把其中的 1/2 箱平均分成 3 份，每份重多少公斤？（答案須約至最簡）","1 又 3/4 公斤",[],"每份重：10 又 1/2 × 1/2 ÷ 3 = (21/2) × (1/2) × (1/3) = 7/4 = 1 又 3/4（公斤）\n答：每份重 1 又 3/4 公斤。 ｜ 評分紅線：橫式、步驟、最簡答案及答句齊全。","word","平均分配分數除法",null],[2,"如果 6/11 ÷ □ = 1/33，那麼 □ = ______。","18",[],"除數 = 被除數 ÷ 商 = (6/11) ÷ (1/33) = (6/11) × 33 = 6 × 3 = 18。 ｜ 評分紅線：常見錯誤誤算 (6/11) × (1/33) 得 0 分。","fill","求分數除式中的未知除數",null],[2,"雜貨店內有 3 箱同樣重的米粉，共重 14 又 2/5 公斤。如果每包米粉重 2/5 公斤，「一箱」米粉共有多少包？","12 包",[],"一箱米粉共有：14 又 2/5 ÷ 3 ÷ 2/5 = (72/5) × (1/3) × (5/2) = 12（包）\n答：一箱米粉共有 12 包。 ｜ 評分紅線：常見失分為漏除以 3，直接求了 3 箱總包數 36 包（橫式錯全題 0 分！）。","word","3箱總重求「1箱」有多少包雙步除法",null],[2,"侍應把 3 又 4/5 升豉油倒進容量各是 3/8 升的瓶子裏，「最多」可注滿瓶子多少個？","10 個",["9 個","11 個","12 個"],"(3 又 4/5) ÷ (3/8) = (19/5) × (8/3) = 152/15 = 10 又 2/15（個）；餘下不足一瓶，故最多可注滿 10 個。 ｜ 評分紅線：選 B 給分。","mc","分數除法去尾法(最多可注滿幾瓶)",null],[2,"一個水族箱的容量是 30 升，每個水桶最多盛水 8 又 1/2 升。現用水桶盛水去注滿空的水族箱，「最少」需要盛水多少桶？","4 桶",[],"30 ÷ 8 又 1/2 = 30 × (2/17) = 60/17 = 3 又 9/17（桶）\n3 桶未能注滿，最少需要盛水 4 桶。\n答：最少需要盛水 4 桶。 ｜ 評分紅線：只寫 3 又 9/17 桶或 3 桶扣答案分。","word","分數除法進一法(最少要裝水桶多少個)",null],[3,"媽媽把 2 又 1/2 升豆漿倒入容量各是 4/5 升的瓶子中：\n(a) 最多可倒滿 ______ 瓶；\n(b) 倒滿後還餘豆漿 ______ 升；\n(c) 如果媽媽想「多倒滿一瓶」，最少要再添加豆漿 ______ 升。","(a) 3；(b) 1/10；(c) 7/10",[],"(a) (5/2) ÷ (4/5) = 25/8 = 3 又 1/8 瓶，最多倒滿 3 瓶；\n(b) 餘下豆漿 = 2 又 1/2 - 3 × (4/5) = 5/2 - 12/5 = 1/10 升（註：不是 1/8 升！1/8 是「1/8 瓶」）；\n(c) 還欠 4/5 - 1/10 = 8/10 - 1/10 = 7/10 升。 ｜ 評分紅線：(b) 全港學生最常錯答 1/8 升（混淆「餘下幾分之幾瓶」與「餘下幾分之幾升」），0 分！","fill","呈分試殺手題：分數除法餘數實量與「再添加多少滿一瓶」",null],[3,"明軒用了 1 又 3/4 小時做家課，若他在 `4:00 p.m.` 開始做家課，他會在 ______ 完成。（用「24 小時報時制」作答）","17:45",[],"1 又 3/4 小時 = 1 小時 45 分鐘；4:00 p.m. = 16:00；16:00 + 1 小時 45 分 = 17:45。 ｜ 評分紅線：未轉 24 小時制（寫 5:45 p.m.）得 0 分；誤當 3/4 小時為 34 分鐘或 75 分鐘均 0 分。","fill","分數小時化分鐘＋12小時制轉24小時報時制",null],[1,"用最簡分數表示商：(a) 4 ÷ 12 = ______；(b) 16 ÷ 14 = ______（化最簡帶分數）。","(a) 1/3；(b) 1 又 1/7",[],"(a) 4/12 = 1/3；(b) 16/14 = 8/7 = 1 又 1/7。 ｜ 評分紅線：未約至最簡扣分。","fill","兩整數相除用最簡分數表示",null],[1,"五甲班有男生 14 人，女生 16 人。\n(a) 女生人數是男生人數的 ______ 倍（最簡帶分數）；\n(b) 男生佔全班人數的 ______（最簡分數）。","(a) 1 又 1/7；(b) 7/15",[],"(a) 16 ÷ 14 = 1 又 1/7 倍；(b) 全班 14 + 16 = 30 人，男生佔 14/30 = 7/15。 ｜ 評分紅線：每空 1 分；未約至最簡扣分。","fill","求男生佔全班幾分之幾(先求全班總人數並約簡)",null],[2,"媽媽把 2 又 5/8 公斤的橡皮糖平均分成 7 份，弟弟拿了其中一份後吃去了「半份」。弟弟吃去橡皮糖 ______ 公斤。（約至最簡）","3/16",[],"每份重：2 又 5/8 ÷ 7 = (21/8) × (1/7) = 3/8 公斤；半份 = (3/8) × (1/2) = 3/16 公斤。 ｜ 評分紅線：漏計「半份」（只寫 3/8）得 0 分。","fill","分數除法兩步：平均分7份再吃「半份」",null],[2,"爸爸汽車的油箱有汽油 33 又 1/2 升，每天駕車來回公司需用汽油 3 又 3/10 升。油箱裏的汽油最多可供爸爸來回公司 ______ 次。","10",[],"(33 又 1/2) ÷ (3 又 3/10) = (67/2) × (10/33) = 335/33 = 10 又 5/33（次）；餘下汽油不夠再來回一次，故最多 10 次。 ｜ 評分紅線：答案正確給分。","fill","來回用油量除法去尾法(可供來回多少次)",null]],"MATH-P5-07-DECMUL":[[1,"1.06 × 3.2 = ?","3.392",[],"106 × 32 = 3392；兩數共有 2 + 1 = 3 位小數，點出小數點得 3.392。 ｜ 評分紅線：答案正確給分。","fill","兩位小數乘一位小數小數點定位",null],[1,"0.02 × 0.05 = ?","0.001",[],"2 × 5 = 10；兩數共有 2 + 2 = 4 位小數，先寫成 0.0010，再去掉末尾的 0 得 0.001。 ｜ 評分紅線：最易寫成 0.01 或 0.0001（0 分）。","fill","小數乘法前端補零兼末尾去零",null],[1,"24.8 × 25 = ?","620",[],"把 24.8 拆成 6.2 × 4；6.2 × (4 × 25) = 6.2 × 100 = 620。 ｜ 評分紅線：答案須去掉末尾 .0 寫成整數 620。","fill","小數乘25拆4湊百巧算",null],[1,"8.3 × 0.14 = ?（答案取近似值至十分位）","1.2",[],"8.3 × 0.14 = 1.162；取至十分位看百分位 6 ≥ 5 進位，得 1.2。 ｜ 評分紅線：漏取近似值寫 1.162 扣分。","fill","小數乘法取近似值至十分位",null],[1,"估計「21.49 × 9.9」的數值，下列哪一個算式最適合？","21 × 10",["21 × 9","22 × 9","22 × 10"],"21.49 十分位是 4 捨去約 21；9.9 十分位是 9 進位約 10；故最適合用 21 × 10 估算。 ｜ 評分紅線：選 B 給分。","mc","小數乘法估算",null],[1,"手工室原有 5 卷絲帶，每卷長 4.83 米，用去 13.45 米後，還餘絲帶多少米？","10.7 米",["1.7 米","17.7 米","24.15 米"],"4.83 × 5 - 13.45 = 24.15 - 13.45 = 10.7 米。 ｜ 評分紅線：選 B 給分。","mc","小數乘減應用",null],[2,"海味店把魷魚絲每 0.6 公斤裝成一包出售，每公斤魷魚絲售 32.4 元。媽媽買了 7 包魷魚絲，共須付多少元？（答案取近似值至十分位）","136.1 元",[],"共須付：32.4 × 0.6 × 7 = 19.44 × 7 = 136.08（元）≈ 136.1（元）\n答：共須付約 136.1 元。 ｜ 評分紅線：橫式正確，最後結果須取至十分位（136.1 元）。","word","小數連乘求總價再取至十分位",null],[1,"1.25 × 9 = ?","11.25",[],"125 × 9 = 1125，點出兩位小數得 11.25（或 1.25 × 8 + 1.25 = 10 + 1.25 = 11.25）。 ｜ 評分紅線：答案正確給分。","fill","三位小數乘一位整數",null]],"MATH-P5-06-DECSHIFT":[[1,"下列哪一道算式的值與「0.54 × 5.3」相同？","5.4 × 0.53",["5.4 × 5.3","54 × 5.3","54 × 0.0053"],"0.54 × 5.3 共有 2 + 1 = 3 位小數；C 項 5.4 × 0.53 亦有 1 + 2 = 3 位小數且有效數字相同，積不變。 ｜ 評分紅線：選 C 給分。","mc","積的小數位數移動不變規律",null]],"MATH-P5-05-DEC3":[[1,"以下哪一個數最小？","8.523",["8.53","9","8.8"],"依次比較個位、十分位、百分位：8.523 < 8.53 < 8.8 < 9。 ｜ 評分紅線：選 A 給分。","mc","小數大小比較(非位數愈多愈大)",null],[2,"哥哥的體重是 59.5997 kg，把他的體重取近似值至「百分位」，結果是多少？","59.60 kg",["59 kg","59.59 kg","59.6 kg"],"取至百分位看千分位 9 進位，百分位 9+1=10 再進十分位變 6，且須「保留百分位的 0」以標示精確度，寫作 59.60 kg！ ｜ 評分紅線：選 D 給分；選 C (59.6 kg) 屬港校經典失分陷阱（取近似值時不可省去指定數位上的 0）！","mc","小數取近似值至百分位「必須保留末尾0」紅線！",null],[2,"在「42.573」這個數中，數字「5」和數字「3」所表示的數值相差 ______。","0.497",[],"「5」在十分位表示 0.5，「3」在千分位表示 0.003；相差 0.500 - 0.003 = 0.497。 ｜ 評分紅線：答案正確給分；學生常錯算 0.5 - 0.3 = 0.2 或 5 - 3 = 2。","fill","小數中兩不同數位數值相差(補零減法)",null],[2,"一個水桶的容量是 2.3 升，內裏已有 1.25 升水。把一瓶 1.8 升的水倒進水桶直至注滿為止，這瓶水還餘多少升？","0.75 升",[],"水桶尚欠水量：2.3 - 1.25 = 1.05（升）\n水瓶還餘：1.8 - (2.3 - 1.25) = 1.8 - 1.05 = 0.75（升）\n答：這瓶水還餘 0.75 升。 ｜ 評分紅線：橫式須用括號 1.8 - (2.3 - 1.25) 或分兩步清楚交代。","word","注滿水桶後求水瓶餘水量(多餘條件邏輯)",null],[3,"姊姊用數卡「6、8、4、2」和小數點拼出一個「最大的兩位小數」，弟弟用同樣四張數卡拼出一個「最小的兩位小數」。兩人拼出的數相差 ______。","61.56",[],"最大兩位小數是 86.42，最小兩位小數是 24.86；相差 86.42 - 24.86 = 61.56。 ｜ 評分紅線：連續退位小數減法須核對百分位與十分位借位。","fill","4張數卡組最大與最小兩位小數求差(最小十位不能為0!)",null],[1,"50 - 1.49 = ?","48.51",[],"50.00 - 1.49 = 48.51。 ｜ 評分紅線：答案正確給分。","fill","整數減兩位小數退位",null]],"MATH-P5-10-PARAAREA":[[2,"計算平行四邊形的面積：。它的面積是 ______ cm²。","126",[],"平行四邊形面積 = 底 × 對應高 = 14 × 9 = 126 cm²（斜邊 11 cm 不是高，屬干擾數據！）。 ｜ 評分紅線：誤乘斜邊 14 × 11 = 154 得 0 分。","fill","平行四邊形斜邊多餘資訊干擾",{"kind":"parallelogram_area","baseCm":14,"heightCm":9,"slantCm":11}],[1,"平行四邊形的面積是 702 平方米，高 26 米，斜邊長 30 米 。它對應的底長 ______ 米。","27",[],"底 = 面積 ÷ 高 = 702 ÷ 26 = 27 米（斜邊 30 米為干擾項）。 ｜ 評分紅線：漏寫或錯寫單位扣分。","fill","已知平行四邊形面積與高反求底(含斜邊干擾)",{"kind":"parallelogram_find_base","areaM2":702,"heightM":26,"slantM":30}],[1,"平行四邊形的底長 20 cm，斜邊長 25 cm，面積是 440 cm² 。它的高是多少 cm？","22 cm",["20 cm","25 cm","44 cm"],"高 = 面積 ÷ 底 = 440 ÷ 20 = 22 cm。 ｜ 評分紅線：選 B 給分。","mc","已知平行四邊形面積與底反求高",{"kind":"parallelogram_find_h","areaCm2":440,"baseCm":20,"slantCm":25}],[2,"一個平行四邊形的相鄰兩條邊分別長 15 cm 和 10 cm，已知 15 cm 邊上的對應高是 8 cm，那麼 10 cm 邊上的對應高是 ______ cm。","12",[],"先求平行四邊形面積 = 15 × 8 = 120 cm²；再用同一面積除以另一底邊 10 cm：對應高 = 120 ÷ 10 = 12 cm。 ｜ 評分紅線：答案正確給分；經典呈分試雙底雙高轉換題！","fill","平行四邊形「底與高分別對應」：利用同一面積求另一組高",null],[3,"一塊長 25 m、闊 16 m 的長方形草地中間，闢建了一條闊 3 m 的斜直平行四邊形石春小路（貫穿上下兩邊，底長 3 m、垂直高 16 m）。餘下草地的總面積是 ______ m²。","352",[],"小路面積 = 3 × 16 = 48 m²；把左右兩塊草地向左併攏，剛好拼成長 (25 - 3) = 22 m、闊 16 m 的長方形，面積 = 22 × 16 = 352 m²。 ｜ 評分紅線：答案正確給分。","fill","高階面積：長方形內剪平行四邊形小路(等底等高不看斜寬)",null]],"MATH-P5-11-TRIAREA":[[1,"一個三角形的底是 16 cm，對應的高是 11 cm 。它的面積是 ______ cm²。","88",[],"三角形面積 = 底 × 高 ÷ 2 = 16 × 11 ÷ 2 = 88 cm²。 ｜ 評分紅線：忘記除以 2 寫 176 得 0 分。","fill","三角形面積忘記除以2",{"kind":"triangle_area_basic","baseCm":16,"heightCm":11}],[2,"細看鈍角三角形：。這個三角形的面積是 ______ cm²。","300",[],"鈍角三角形的底只計實線部分 25 cm（不可加上虛線延長的 20 cm！）。面積 = 25 × 24 ÷ 2 = 300 cm²。 ｜ 評分紅線：若誤把底當成 25 + 20 = 45 cm（得 540 cm²）全題 0 分！屬港校呈分試超級經典陷阱。","fill","鈍角三角形外高虛線延伸長度不可計入底邊！",{"kind":"obtuse_triangle_ext_height","baseCm":25,"extCm":20,"heightCm":24}],[1,"一個直角三角形的三條邊分別長 6 cm、8 cm 和 10 cm。它的面積是 ______ cm²。","24",[],"直角三角形兩條較短的直角邊（6 cm 和 8 cm）互相垂直，即互為底和高；斜邊 10 cm 不參與面積計算。面積 = 6 × 8 ÷ 2 = 24 cm²。 ｜ 評分紅線：誤用斜邊 10 cm 計算得 0 分。","fill","直角三角形兩直角邊互為底和高(斜邊干擾)",null],[1,"一個三角形的面積是 108 cm²，底長 18 cm，它的高是 ______ cm。","12",[],"高 = 面積 × 2 ÷ 底 = 108 × 2 ÷ 18 = 12 cm。 ｜ 評分紅線：最常見失分為忘記乘 2（直接算 108 ÷ 18 = 6 cm），得 0 分！","fill","已知三角形面積與底反求高(須先乘2)",null],[1,"在兩條平行線之間有兩個三角形，它們的底都在同一條平行線上且長度同為 12 cm，兩條平行線相距 7 cm。這兩個三角形的面積相差 ______ cm²。","0",[],"平行線間處處等距，兩三角形同底（12 cm）且等高（7 cm），面積皆為 42 cm²，故相差 0 cm²。 ｜ 評分紅線：答案正確給分。","fill","同底等高三角形面積相等概念",null]],"MATH-P5-12-TRAPAREA":[[1,"一個梯形的上底是 12 米，下底是 18 米，高是 10 米 。這個梯形的面積是 ______ 平方米。","150",[],"梯形面積 = (12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 平方米。 ｜ 評分紅線：答案正確給分。","fill","梯形面積公式(上底+下底)×高÷2",{"kind":"trapezium_area","topM":12,"bottomM":18,"heightM":10}],[1,"右圖由上、下兩個梯形沿中間 10 cm 的共用邊拼合而成 ：上梯形上底 15 cm、下底 10 cm、高 6 cm；下梯形上底 10 cm、下底 20 cm、高 8 cm。整個圖形的面積是 ______ cm²。","195",[],"上梯形 = (15+10)×6÷2 = 75 cm²；下梯形 = (10+20)×8÷2 = 120 cm²；總面積 = 75 + 120 = 195 cm²。 ｜ 評分紅線：答案正確給分。","fill","雙梯形上下拼合複合面積",{"kind":"double_trapezium_area","top1":15,"mid":10,"h1":6,"bot2":20,"h2":8}],[2,"右圖是由兩個大小完全相同的正方形並排拼成 。整個圖形的周界是 48 cm，那麼「一個」正方形的面積是多少 cm²？","64 cm²",["36 cm²","128 cm²","144 cm²"],"兩個正方形並排外圍共有 6 條邊（不是 8 條！）；每條邊長 = 48 ÷ 6 = 8 cm；一個正方形的面積 = 8 × 8 = 64 cm²。 ｜ 評分紅線：選 B 給分；若誤除以 8 得邊長 6 cm 就會錯選 A (36 cm²)。","mc","兩個相同正方形並排周界只計6條邊(非8條!)反推面積",{"kind":"two_squares_perim","totalPerimCm":48}],[2,"右圖是一個梯形，上底長 14 cm，下底長 38 cm。圖中以 38 cm 為底、頂點在上底的陰影三角形面積是 380 cm² 。\n(a) 這個梯形的高是 ______ cm；\n(b) 整個梯形的面積是 ______ cm²。","(a) 20；(b) 520",[],"(a) 三角形與梯形「同高」：高 = 380 × 2 ÷ 38 = 20 cm；\n(b) 梯形面積 = (14 + 38) × 20 ÷ 2 = 52 × 10 = 520 cm²。 ｜ 評分紅線：每空 1 分；香港呈分試高頻王牌幾何題！","fill","由梯形內三角形陰影面積反推梯形的高與整個梯形面積",{"kind":"trapezium_shaded_tri_height","topCm":14,"bottomCm":38,"triAreaCm2":380}],[1,"在一張長 16 cm、闊 10 cm 的長方形卡紙底邊剪去一個底 16 cm、高 6 cm 的三角形缺口 。餘下陰影部分的面積是 ______ cm²。","112",[],"長方形面積 = 16 × 10 = 160 cm²；三角形缺口 = 16 × 6 ÷ 2 = 48 cm²；餘下 = 160 - 48 = 112 cm²。 ｜ 評分紅線：答案正確給分。","fill","填補減法求多邊形陰影面積",{"kind":"rect_minus_tri","rectL":16,"rectW":10,"triBase":16,"triH":6}],[1,"一個梯形的面積是 120 cm²，高是 10 cm，上底是 9 cm，它的下底長 ______ cm。","15",[],"上底 + 下底 = 面積 × 2 ÷ 高 = 120 × 2 ÷ 10 = 24 cm；下底 = 24 - 9 = 15 cm。 ｜ 評分紅線：答案正確給分。","fill","已知梯形面積、高與上底反求下底",null],[2,"方格紙上畫有一個箭咀圖案（由一個長 8 cm、闊 4 cm 的長方形箭身，接上一個底 8 cm、高 5 cm 的三角形箭頭組成）。整個箭咀圖案的面積是 ______ cm²。","52",[],"箭身面積 = 8 × 4 = 32 cm²；箭頭面積 = 8 × 5 ÷ 2 = 20 cm²；總面積 = 32 + 20 = 52 cm²。 ｜ 評分紅線：答案正確給分。","fill","箭咀複合圖形分割為長方形加三角形",{"kind":"arrow_polygon_area","rectL":8,"rectW":4,"triBase":8,"triH":5}],[3,"農夫用長 46 米的鐵絲網靠着一面筆直的石牆圍出一個直角梯形菜園（斜腰靠着石牆，鐵絲網圍住上底、下底及垂直於上下兩底的高，已知垂直高為 14 米）。這個菜園的面積是 ______ 平方米。","224",[],"上底 + 下底 = 46 - 14 = 32 米（無須知道上底與下底各自長度！）；梯形面積 = 32 × 14 ÷ 2 = 224 平方米。 ｜ 評分紅線：整體代入「上底 + 下底 = 32」即可秒解。","fill","靠牆圍梯形菜園(總籬笆減高得上下底之和)",null],[1,"右圖中，O 點是圓心，OE 是半徑長 8 cm，線段 CF 穿過圓心 O 且兩端在圓周上 。CF 的長度是 ______ cm。","16",[],"穿過圓心且兩端在圓周上的線段 CF 是直徑，直徑 = 半徑 × 2 = 8 × 2 = 16 cm。 ｜ 評分紅線：答案正確給分。","fill","直徑等於半徑的2倍",{"kind":"circle_parts","center":"O","radiusCm":8,"diameterSeg":"CF","radiusSeg":"OE"}],[1,"關於圓的特性，下列哪一項敍述是「不正確」的？","連接圓周上兩點的線段可以比直徑長",["直徑是圓內最長的線段","一個圓內可以畫出無數條直徑","兩條半徑的長度之和等於一條直徑"],"圓內任意兩點連線（弦）都不可能比直徑更長，故 C 不正確。 ｜ 評分紅線：選 C 給分。","mc","直徑是圓內最長線段概念辨析",null],[1,"一個長方形 ABCD 內剛好並排裝有兩個完全相同且相切的圓，長方形的闊 BC 長 12 cm 。長方形的長 AB 是 ______ cm，每個圓的半徑是 ______ cm。","24，6",[],"長方形的闊等於圓的直徑（12 cm），故半徑 = 12 ÷ 2 = 6 cm；長等於兩條直徑 = 12 × 2 = 24 cm。 ｜ 評分紅線：每空 1 分。","fill","長方形內接兩個相同並排圓(長=2倍闊)",{"kind":"rect_two_circles","rectWidthBC":12}],[1,"從一張上底 30 cm、下底 60 cm、高 30 cm 的梯形紙板中，剪出一個「最大」的圓，該圓的直徑是多少 cm？","30 cm",["15 cm","45 cm","60 cm"],"圓的直徑不能超過梯形的高（30 cm），且上底亦夠寬容納，故最大圓的直徑為 30 cm。 ｜ 評分紅線：選 B 給分。","mc","從梯形或長方形剪最大圓的直徑受限於最短高/闊",{"kind":"trapezium_max_circle","topCm":30,"bottomCm":60,"heightCm":30}],[2,"右圖的正方形內剛好排滿 4 個大小相同的圓（2 行 × 2 列），每個圓的半徑是 5 cm 。這個正方形的面積是多少 cm²？","400 cm²",["100 cm²","200 cm²","80 cm²"],"每個圓直徑 = 5 × 2 = 10 cm；每邊排 2 個圓，故正方形邊長 = 10 × 2 = 20 cm；面積 = 20 × 20 = 400 cm²。 ｜ 評分紅線：選 C 給分；極易忘乘 2 把直徑當半徑而錯選 A (100 cm²)。","mc","正方形內切4個相同圓(邊長=4條半徑!)",{"kind":"square_four_circles","radiusCm":5}],[2,"一個半徑 4 cm 的圓剛好內切於一個傾斜擺放的正方形 ABCD 之內（圓周觸及四條邊）。正方形 ABCD 的面積是 ______ cm²。","64",[],"無論正方形是否傾斜擺放，其邊長皆等於圓的直徑 = 4 × 2 = 8 cm；面積 = 8 × 8 = 64 cm²。 ｜ 評分紅線：答案正確給分。","fill","圓外切正方形(不論是否斜擺)邊長皆等於直徑",{"kind":"circle_inscribed_square_outer","radiusCm":4}],[2,"大、中、小三個圓形兩兩外切，半徑分別是 15 cm、10 cm 和 5 cm。X、Y 和 Z 分別是三個圓的圓心，連成三角形 XYZ 。三角形 XYZ 的周界是多少 cm？","60 cm",[],"三邊長分別是 (15+10)、(10+5)、(15+5)，即每條半徑各用兩次：\n周界：(15 + 10 + 5) × 2 = 30 × 2 = 60（cm）\n答：三角形 XYZ 的周界是 60 cm。 ｜ 評分紅線：橫式、單位與答句齊全；誤忘乘 2 答 30 cm 扣分。","word","三個兩兩外切圓的圓心三角形周界 = 2(r1+r2+r3)",{"kind":"three_tangent_circles_triangle","r1":15,"r2":10,"r3":5}],[2,"小晴要用圓規在畫紙上畫一個直徑是 9 cm 的圓，圓規兩腳之間應張開 ______ cm。","4.5（或 4 又 1/2）",[],"圓規兩腳距離等於圓的半徑：9 ÷ 2 = 4.5 cm。 ｜ 評分紅線：寫 9 cm（混淆直徑與半徑）得 0 分。","fill","圓規張開距離等於「半徑」而非直徑",null],[3,"右圖由 4 個大小完全相同的圓排成一列，每個相鄰圓的圓周都剛好穿過隔鄰圓的圓心 。已知最左端 A 到最右端 B 的總長 AB 是 80 cm，每個圓的半徑是多少 cm？","16 cm",["10 cm","20 cm","12 cm"],"4 個圓共有 3 段「圓心距」（每段長 1r），加上最左圓的左半徑（1r）和最右圓的右半徑（1r），AB 總長合共 = 3r + 2r = 5r！因此 r = 80 ÷ 5 = 16 cm。 ｜ 評分紅線：選 B 給分；極多學生誤以為是 4 個直徑（8r）或 4 個半徑（4r）！","mc","呈分試高階題：4個相同圓相鄰互過圓心排成一列總長 = 5r！",{"kind":"four_overlapping_circles_line","count":4,"totalLenCm":80}],[3,"一個正方形內切一個大圓（圓心 M），大圓內切一個穿過圓心 M 的中圓（圓心 N），中圓內再切一個穿過圓心 N 的小圓（圓心 O）。已知小圓半徑是 3 cm，這個正方形的周界是 ______ cm。","96",[],"小圓半徑 3 cm → 直徑 6 cm = 中圓半徑；中圓直徑 12 cm = 大圓半徑；大圓直徑 24 cm = 正方形邊長！正方形周界 = 24 × 4 = 96 cm。 ｜ 評分紅線：層層倍增（3→6→12→24→×4=96），呈分試超經典挑戰題！","fill","大中小三圓逐級倍增(小圓直徑=中圓半徑、中圓直徑=大圓半徑)",{"kind":"nested_3_circles_in_square","smallRadiusCm":3}],[1,"把兩個形狀和大小完全相同的「梯形」拼合在一起，一定可以拼出一個 ______。","平行四邊形",["正方形","長方形","菱形"],"將其中一個梯形旋轉 180° 與另一個沿腰拼合，上下兩底長度同為 (上底+下底) 且互相平行，必拼成平行四邊形（這正是梯形面積公式的推導來源）。 ｜ 評分紅線：選 C 給分。","mc","兩個相同梯形可拼成平行四邊形",null]],"MATH-P5-16-PRISMPYR":[[1,"一個球體的球心是 O 點，A、B、C、D 和 E 都是球面上的點 。以下哪兩點之間的距離與其他選項「不一定」相同？","D 和 E",["A 和 O","B 和 O","C 和 O"],"球心 O 到球面上任意一點的距離皆等於球的半徑（OA = OB = OC）；但球面上兩點 D、E 之間的距離視乎位置而定，不一定等於半徑。 ｜ 評分紅線：選 D 給分。","mc","球心到球面各點距離相等(球面兩點距離未必相等)",{"kind":"sphere_points","center":"O","surfacePoints":["A","B","C","D","E"]}],[1,"沿水平方向把一個球體切開，得出三個圓形截面 X、Y 和 Z，其中只有截面 Y 穿過球心 O 。(a) 哪一個截面的面積最大？截面 ______；(b) 所有截面都是 ______ 形。","(a) Y；(b) 圓",[],"球體的任意截面都是圓形，穿過球心的截面半徑最大，故面積最大。 ｜ 評分紅線：每空 1 分。","fill","球體切過球心的截面面積最大",{"kind":"sphere_cross_sections","sections":["X(近頂)","Y(穿過球心)","Z(近底)"]}],[1,"一個正方體共有 ______ 個頂點、______ 個面和 ______ 條稜。（全對才給分）","8，6，12",[],"正方體（四角柱）有 8 個頂點、6 個正方形面、12 條等長的稜。 ｜ 評分紅線：全對才給分。","fill","正方體基本要素全對才給分",null],[1,"一個六角柱體共有 ______ 條稜、______ 個面和 ______ 個頂點。","18，8，12",[],"n 角柱：稜 = 3n = 18，面 = n + 2 = 8，頂點 = 2n = 12。 ｜ 評分紅線：每空 1 分。","fill","六角柱稜數與面數公式(3n, n+2)",null],[1,"一個立體圖形有 12 條稜和 7 個頂點，這個立體圖形的名稱是 ______ 體。","六角錐",[],"檢驗公式：四角柱雖有 12 條稜但有 8 個頂點；六角錐有 2×6 = 12 條稜和 6 + 1 = 7 個頂點，故為六角錐體！ ｜ 評分紅線：誤答長方體／正方體（只有 12 條稜但頂點是 8 個）得 0 分。","fill","由12條稜與7個頂點反推角錐名稱",null],[1,"把一個直立的圓柱體「平行於底面」橫切一刀，所得的截面是甚麼平面圖形？","圓形",["長方形","正方形","三角形"],"圓柱體平行於底面橫切，截面大小及形狀皆與底面相同，為圓形。 ｜ 評分紅線：選 C 給分。","mc","圓柱體橫切(平行於底)截面形狀",null],[1,"把一個圓錐體平行於底面橫切開，所得的截面與原本的底面比較，下列哪項描述正確？","同是圓形，但截面面積較小",["同是圓形，面積相同","是三角形","是橢圓形"],"錐體向頂尖收窄，平行於底面的截面形狀與底面相同（圓形），但愈近頂點面積愈小。 ｜ 評分紅線：選 B 給分。","mc","圓錐體橫切與底面形狀相同但面積較小",null],[1,"手工盒內有 5 個長方形和 2 個五邊形，恰好是某一個立體圖形的所有面，這個立體圖形是 ______ 體。","五角柱",[],"2 個五邊形作底面 + 5 個長方形作側面 = 五角柱體。 ｜ 評分紅線：須寫清「五角柱體」。","fill","由7個平面零件(5長方+2五邊)反推立體",null],[1,"在一個長方形上只畫「一條直線」把它剪開，以下哪一組圖形「不可能」剪出來？","兩個圓形",["兩個三角形","兩個長方形","一個三角形和一個梯形"],"直線分割多邊形只會產生直邊多邊形，不可能產生有曲線的圓形；A（沿對角線）、B（平行於邊）、C（由一頂點斜切對邊）皆可剪出。 ｜ 評分紅線：選 D 給分。","mc","用一條直線分割多邊形",null],[2,"桌上有 10 枝相同的膠棒（當稜）和 6 粒膠珠（當頂點）。利用這些材料（不需全數用完），可以砌出以下哪些立體支架？\nI. 六角錐  II. 四角錐  III. 三角柱","只有 II 和 III",["只有 I","只有 II","I、II 和 III"],"核對各立體需求：I. 六角錐需 12 棒 7 珠（不足！）；II. 四角錐需 8 棒 5 珠（足夠）；III. 三角柱需 9 棒 6 珠（足夠）。故選 C。 ｜ 評分紅線：選 C 給分；必先逐項列出稜數與頂點數對比！","mc","膠棒(稜)與膠珠(頂點)資源足夠性判斷(I/II/III)",null],[2,"一個正四角錐體：(a) 平行於底面橫切所得的截面是 ______ 形；(b) 從頂點垂直於底面切下去所得的截面是 ______ 形。","(a) 正方（或四邊）；(b) 三角",[],"四角錐底面是正方形，平行底面橫切得較小的正方形；過頂點直切得等腰三角形。 ｜ 評分紅線：每空 1 分。","fill","四角錐橫切與縱切(過頂點)所得截面不同",null]],"MATH-P5-15-CUBENET":[[1,"下列哪一個由 6 個正方形組成的摺紙圖樣「可以」摺成一個正方體？","圖 A",["圖 B","圖 C","圖 D"],"1-4-1 型可摺成正方體；凡含「田」字格、同側重疊或 5 個連成一行均無法摺成封閉正方體。 ｜ 評分紅線：選 A 給分。","mc","正方體摺紙圖樣(1-4-1合法；田字/同側4-2/五連不合法)",{"kind":"cube_nets_mc","options":[{"label":"A","pattern":"1-4-1","valid":true},{"label":"B","pattern":"2x2_block","valid":false},{"label":"C","pattern":"same_side_4_2","valid":false},{"label":"D","pattern":"five_in_row","valid":false}]}],[1,"製作一個完整的「圓柱體」摺紙圖樣，必須包含以下哪一組平面圖形？","1 個長方形和 2 個大小相同的圓形",["1 個長方形和 1 個圓形","1 個扇形和 1 個圓形","2 個長方形和 2 個圓形"],"圓柱側面展開為 1 個長方形，上下兩個底面為 2 個完全相同的圓形。 ｜ 評分紅線：選 B 給分。","mc","圓柱體摺紙圖樣零件(1長方形+2相等圓形)",null],[2,"要砌出一個長 8 cm、闊 5 cm、高 3 cm 的長方體支架，總共需要多長的鐵線？","64 cm",["16 cm","32 cm","120 cm"],"長方體的長、闊、高各有 4 條稜：總長度 = (8 + 5 + 3) × 4 = 16 × 4 = 64 cm。 ｜ 評分紅線：選 C 給分；干擾項 D = 120（誤算體積！）。","mc","長方體12條稜總長度與三組不同長度膠棒配搭",null],[2,"一個無蓋長方體紙盒（長 10 cm、闊 6 cm、高 4 cm）共有 ______ 個面；製作它需要 1 個 10×6 的底面、2 個 10×4 的側面和 ______ 個 6×4 的側面。","5，2",[],"無蓋長方體沒有頂面，共 5 個面：1 個底面（10×6）＋ 前後 2 個（10×4）＋ 左右 2 個（6×4）。 ｜ 評分紅線：每空 1 分。","fill","長方體摺紙圖樣中三對對面尺寸必須分別配對",null],[3,"把一個「1-4-1」正方體摺紙圖樣（上格 A、中排左至右 B、C、D、E、下格 F） 摺成正方體後：\n(a) 與「A」面相對的是 ______ 面；\n(b) 與「B」面相對的是 ______ 面；\n(c) 與「C」面相對的是 ______ 面。","(a) F；(b) D；(c) E",[],"在 1-4-1 型展開圖中，同一行相隔一格必為相對面（B 對 D、C 對 E），上下突出的 A 與 F 互為頂底相對面。 ｜ 評分紅線：全對才給分。","fill","正方體展開圖找相對面(隔一格為對面)",{"kind":"cube_net_opposite_face","pattern":"1-4-1","labels":{"top":"A","row":["B","C","D","E"],"bottom":"F"}}]],"MATH-P5-08-ALGEXPR":[[1,"下列哪一道代數式可以簡寫表示「y + y + y」？","3y",["y + 3","y/3","3 - y"],"3 個相同的 y 相加等於 3 × y，代數中省略乘號寫作 3y。 ｜ 評分紅線：選 B 給分。","mc","代數式簡寫：y+y+y = 3y(非y+3)",null],[1,"用代數式作答：(a) 雪櫃原有汽水 12 瓶，爸爸和媽媽共喝了 F 瓶，還餘汽水 ______ 瓶；(b) 明明的錢箱是空的，他每天放入 m 元，5 天後共有 ______ 元。","(a) 12 - F；(b) 5m",[],"(a) 原有減去喝掉 = 12 - F；(b) 每天 m 元乘 5 天 = 5m。 ｜ 評分紅線：每空 1 分；(a) 寫 F - 12 得 0 分；(b) 須省略乘號寫 5m。","fill","以代數式表示日常減法與乘法",null],[1,"下列哪一項代數式表示「6 除以 y 後再減 2」？","6/y - 2",["6/(y - 2)","(y - 2)/6","y/6 - 2"],"「6 除以 y」寫作 6/y，「後再減 2」即在分數外減 2，得 6/y - 2；B 項表示 6 除以 (y-2)。 ｜ 評分紅線：選 A 給分。","mc","先除後減 vs 減後再除(分數線括號效力)",null],[1,"根據 m 所代表的數，計算「m / 5」的值：(a) 當 m = 45 時，m / 5 = ______；(b) 當 m = 70 時，m / 5 = ______。","(a) 9；(b) 14",[],"45 ÷ 5 = 9；70 ÷ 5 = 14。 ｜ 評分紅線：每空 1 分。","fill","代數式代入求值",null],[2,"以下哪些是「方程」？（寫出所有代表答案的英文字母，全對才給分）\nA. 4W < 10   B. 12 ÷ 4 = 3   C. 6B = 2   D. 7 ≠ y/6   E. 5/k - 9   F. 8 = (Q - 3)/2","C、F",[],"方程必須同時具備未知數和等號「=」。A、D 是不等式；B 沒有未知數；E 沒有等號（只是代數式）；只有 C 和 F 是方程！ ｜ 評分紅線：全對才給分；學生常漏選未知數在右邊的 F。","fill","方程定義：必須同時含「未知數」與「等號」、全對才給分",null],[1,"一個等腰梯形的上底長 8 cm，下底長 12 cm，每條腰長 B cm 。用最簡代數式表示它的周界：______ cm。","20 + 2B（或 2B + 20）",[],"周界 = 8 + 12 + B + B = 20 + 2B cm。 ｜ 評分紅線：若未化簡（寫 8+12+B+B）或漏計一條腰寫 20 + B 均扣分／0 分。","fill","等腰梯形周界代數式(兩條腰共2B)",{"kind":"isosceles_trapezium_alg","topCm":8,"bottomCm":12,"legExpr":"B"}],[2,"一個平行四邊形的底長 9 米，高 Y 米，斜邊長 6 米 。用代數式表示它的面積：______ 平方米。","9Y",[],"平行四邊形面積 = 底 × 高 = 9 × Y = 9Y 平方米（斜邊 6 米為多餘干擾）。 ｜ 評分紅線：誤用 6Y 或 54 得 0 分。","fill","代數式求平行四邊形面積＋斜邊干擾",{"kind":"parallelogram_alg_area","baseM":9,"heightExpr":"Y","slantM":6}],[2,"老師把一瓶共有 K 粒的幸運星，平均分給芷晴和 3 位同學。用代數式表示每人分得幸運星 ______ 粒。","K / 4",[],"芷晴加上 3 位同學共有 1 + 3 = 4 人，故每人分得 K / 4 粒。 ｜ 評分紅線：誤寫 K / 3（漏計芷晴本人）得 0 分！","fill","代數式隱藏人數：主角和三個同學(除以4，非除以3!)",null],[3,"今天的紫外線指數是 P 度，剛好是昨天的 2 倍；而明天的預測指數比昨天多 3 度。用代數式表示明天的預測紫外線指數是 ______ 度。","P / 2 + 3",[],"今天是昨天的 2 倍，即昨天是 P / 2 度；明天比昨天多 3 度，故為 P / 2 + 3 度。 ｜ 評分紅線：逆向倍數常見錯誤寫成 2P + 3（0 分）。","fill","由今天量逆向寫昨天代數式(P÷2，非2P)",null],[1,"一盒鉛筆有 Y 枝，李老師買了 8 盒後把其中的 5 枝送給學生，李老師現有鉛筆 ______ 枝。","8Y - 5",[],"8 盒共有 8Y 枝，送出 5 枝餘下 8Y - 5 枝。 ｜ 評分紅線：答案正確給分。","fill","兩步代數式：買8盒每盒Y枝再送出5枝",null]],"MATH-P5-09-EQUATION1":[[1,"解下列各方程：(a) 4w = 72，w = ______；(b) y / 12 = 24，y = ______。","(a) 18；(b) 288",[],"(a) w = 72 ÷ 4 = 18；(b) y = 24 × 12 = 288。 ｜ 評分紅線：(b) 常見錯誤：誤把 24 ÷ 12 答 2（0 分）。","fill","解一步乘法與除法方程",null],[1,"解方程：y / 24 = 1 / 4，y = ______。","6",[],"兩邊同乘 24：y = (1/4) × 24 = 6。 ｜ 評分紅線：答案正確給分。","fill","解分數一步方程",null],[1,"解下列各方程：(a) 4H - 22 = 22，H = ______；(b) 2w - 60 = 34，w = ______。","(a) 11；(b) 47",[],"(a) 4H = 22 + 22 = 44，H = 11；(b) 2w = 34 + 60 = 94，w = 47。 ｜ 評分紅線：每空 1 分；(a) 常見錯誤：見兩個 22 誤抵銷成 0！","fill","解兩步方程先移常數項再除係數",null],[1,"哥哥有貼紙 k 張，妹妹有的貼紙數量是哥哥的 2 倍多 5 張。已知妹妹有貼紙 31 張，以下哪一道方程可以找出哥哥的貼紙數量？","2k + 5 = 31",["2k - 5 = 31","k/2 - 5 = 31","k/2 + 5 = 31"],"哥哥的 2 倍多 5 張即 2k + 5，等於妹妹的 31 張，故方程為 2k + 5 = 31。 ｜ 評分紅線：選 C 給分。","mc","由文字題意選擇正確方程",null],[1,"黃老師買了 2 個相同的文件夾和一盒 30 元的原子筆，共付 100 元。每個文件夾售多少元？（必須列方程計算）","35 元",[],"設每個文件夾售 y 元。\n2y + 30 = 100\n2y = 70\ny = 35\n答：每個文件夾售 35 元。 ｜ 評分紅線：香港評分紅線：須設未知數且列方程；若用算術式 (100-30)÷2 作答全題 0 分！","word","必須列方程作答(設未知數、列方程、解方程、答句)",null],[2,"媽媽買了一盒糖果，平均分進兩個玻璃瓶內；姊姊再在每個玻璃瓶內各放入 10 粒糖果後，每個玻璃瓶內便有 38 粒糖果。這盒糖果原有多少粒？（必須列方程計算）","56 粒",[],"設這盒糖果原有 x 粒。\nx / 2 + 10 = 38\nx / 2 = 28\nx = 56\n答：這盒糖果原有 56 粒。 ｜ 評分紅線：須列方程作答；解方程時須先減 10 再乘 2（誤先乘 2 未乘 10 寫 x+10=76 得 0 分）。","word","除法兩步方程應用題(x/2 + 10 = 38)",null],[3,"一個長方形的長是 y cm，闊是 7 cm，周界是 38 cm。列方程求長方形的長 y = ______ cm。","12",[],"列方程：2(y + 7) = 38 → y + 7 = 19 → y = 12（cm）。 ｜ 評分紅線：方程形式正確並解對 y = 12 給分。","fill","括號兩步方程(2(x + 6) = 38)結合長方形周界",null],[1,"解方程：5m + 18 = 63，m = ______。","9",[],"5m = 63 - 18 = 45；m = 45 ÷ 5 = 9。 ｜ 評分紅線：答案正確給分。","fill","解兩步加法方程",null]],"MATH-P5-18-COMPBAR":[[1,"細看「甜品店一至四月糖水銷量」並排複合棒形圖（紅豆沙 vs 綠豆沙，單位：碗）：一月(120,100)、二月(90,140)、三月(160,200)、四月(150,110)。\n(a) 三月賣出綠豆沙的數量是 ______ 月的 2 倍；\n(b) 綠豆沙銷量比紅豆沙少的月份是 ______ 月和 ______ 月（全對才給分）；\n(c) 一至四月共賣出紅豆沙 ______ 碗。","(a) 一；(b) 一、四；(c) 520",[],"(a) 三月綠豆沙 200 碗是一月 100 碗的 2 倍；(b) 一月(100<120)與四月(110<150)；(c) 120+90+160+150 = 520 碗。 ｜ 評分紅線：(b) 全對才給分。","fill","並排複合棒形圖雙系列對比",{"kind":"compound_bar_chart","style":"side_by_side","title":"甜品店一至四月糖水銷量","series":["紅豆沙","綠豆沙"],"items":[{"label":"一月","v1":120,"v2":100},{"label":"二月","v1":90,"v2":140},{"label":"三月","v1":160,"v2":200},{"label":"四月","v1":150,"v2":110}]}],[1,"細看「智能電話每年上、下半年產量」連接複合棒形圖（單位：萬部）：2021(上40,下35)、2022(上50,下0)、2023(上45,下55)、2024(上60,下60)。\n(a) 在 ______ 年的下半年，該公司沒有生產智能電話；\n(b) 2023 年上半年產量佔該年全年總產量的 ______（約至最簡分數）。","(a) 2022；(b) 9/20",[],"(a) 2022 年下半年為 0；(b) 2023 年全年 45 + 55 = 100 萬部，上半年佔 45/100 = 9/20。 ｜ 評分紅線：(b) 未約簡（45/100）扣分。","fill","連接(堆疊)複合棒形圖判讀總量與0產量年份",{"kind":"compound_bar_chart","style":"stacked","title":"智能電話每年上、下半年產量（萬部）","series":["上半年","下半年"],"items":[{"label":"2021","v1":40,"v2":35},{"label":"2022","v1":50,"v2":0},{"label":"2023","v1":45,"v2":55},{"label":"2024","v1":60,"v2":60}]}],[1,"根據「上月學校設施使用人次」並排複合棒形圖：圖書館(男60,女90)、電腦室(男80,女70)、音樂室(男40,女50)、禮堂(男75,女45)。\n(a) 哪兩項設施的「總使用人次」相同？（全對才給分）______ 和 ______；\n(b) 女同學使用圖書館的人次比音樂室多 ______ 人次。","(a) 圖書館、電腦室；(b) 40",[],"(a) 圖書館 60+90=150，電腦室 80+70=150，兩者相同；(b) 90 - 50 = 40 人次。 ｜ 評分紅線：(a) 全對才給分。","fill","複合棒形圖把男女合併求總使用人次相同設施",{"kind":"compound_bar_chart","style":"side_by_side","title":"上月學校設施使用人次","series":["男同學","女同學"],"items":[{"label":"圖書館","v1":60,"v2":90},{"label":"電腦室","v1":80,"v2":70},{"label":"音樂室","v1":40,"v2":50},{"label":"禮堂","v1":75,"v2":45}]}],[1,"酒樓上月售出點心：小點 8588 碟、中點 2262 碟、大點 4896 碟、特點 6933 碟。先將數據全部「湊整至千位」，再用 1 個 ● 代表 1000 碟繪製象形圖，小點與大點合共應畫 ______ 個 ●。","14",[],"小點 8588 → 9000（9 個 ●）；大點 4896 → 5000（5 個 ●）；合共 9 + 5 = 14 個 ●。 ｜ 評分紅線：先各自湊整再計格數（而非先相加再湊整）。","fill","數據湊整至千位製作1圖案代表1000碟象形圖",null],[1,"店員星期一工作 8 又 1/5 小時，星期二工作 7 小時，星期三工作 9 又 1/10 小時，他這三天平均每天工作多少小時？（答案約至最簡）","8 又 1/10 小時",[],"平均每天：(8 又 1/5 + 7 + 9 又 1/10) ÷ 3 = 24 又 3/10 ÷ 3 = (243/10) × (1/3) = 81/10 = 8 又 1/10（小時）\n答：他平均每天工作 8 又 1/10 小時。 ｜ 評分紅線：橫式、最簡分數及答句齊全。","word","帶分數平均數(三日工時除以3)",null],[2,"雪糕店分店 A 十月份售出 4 款雪糕：雲呢拿 240 杯、朱古力 310 杯、士多啤梨 190 杯、芒果 260 杯；分店 B 售出同 4 款共 920 杯。\n(a) 分店 A 平均每款雪糕售出 ______ 杯；\n(b) 兩間分店十月份總銷量相差 ______ 杯。","(a) 250；(b) 80",[],"(a) 分店 A 總銷量 = 240+310+190+260 = 1000 杯，平均每款 1000 ÷ 4 = 250 杯；(b) 1000 - 920 = 80 杯。 ｜ 評分紅線：每空 1 分。","fill","複合棒形圖計算分店A平均每款銷量",null],[2,"小美期終考試四科成績（每科滿分 100 分）：中文 82 分、英文 74 分、數學 91 分、常識 78 分。若 75–84 分為 B 級：\n(a) 小美有 ______ 科獲得 B 級成績；\n(b) 四科合計小美共失去了 ______ 分。","(a) 2；(b) 75",[],"(a) 75–84 分為中文 (82) 與常識 (78) 共 2 科（英文 74 分未達 75）；(b) 四科滿分 400 分，總得分 82+74+91+78 = 325 分，共失去 400 - 325 = 75 分。 ｜ 評分紅線：每空 1 分。","fill","由統計圖成績配合分數區間等級(75-84分)與失分計算",null],[3,"餅店兩間分店上星期各售出芝士蛋糕（每件 45 元）與芒果蛋糕（每件 38 元）：中環店售芝士 60 件、芒果 50 件；銅鑼灣店售芝士 48 件、芒果 65 件。兩間分店售出這兩款蛋糕的總款項相差 ______ 元。","30",[],"中環店 = 60×45 + 50×38 = 2700 + 1900 = 4600 元；銅鑼灣店 = 48×45 + 65×38 = 2160 + 2470 = 4630 元；相差 4630 - 4600 = 30 元。 ｜ 評分紅線：須準確分別加權求和再相減。","fill","複合棒形圖結合單價求兩分店總營業額之差",null]],"MATH-P5-17-BEARING":[[2,"小美面向東南方站立，她向左轉一個直角後，現在她的「背向」是哪一方？","西南",["東南","東北","西北"],"面向東南向左轉 90°（逆時針）改為面向東北；面向東北時的「背向」是西南方！ ｜ 評分紅線：選 B 給分；漏看「背向」會錯選 C（東北）。","mc","重溫八方向轉直角再問背向",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B.P5[tid] = B.P5[tid] || [];
    ADDON[tid].forEach(function (row) {
      B.P5[tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7]) : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);