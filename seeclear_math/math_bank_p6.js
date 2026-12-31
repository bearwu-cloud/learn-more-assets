/* LearnMore HK P6 Math Bank (Original 20/topic + 141 Authentic HK Real-Exam Templates) */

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
  var B = root.LM_MATH_BANKS;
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
      return H.mkQ(1, '計算：' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        '除數與被除數同時乘 10 化成整數除法：' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, '計算：' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        '同時把小數點右移一位：' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, '計算：' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        '除數有兩位小數，被除數與除數同乘 100：' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, '計算：' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        '十分位不夠除必須補「0」占位，不可跳過十分位寫成 ' + noZero + '，正確商為 ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, '計算 ' + a + ' ÷ ' + d + '（答案取至小數點後兩個位）：', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        '除至小數點後第三個位（' + (a / d).toFixed(3) + '），再以四捨五入取至百分位得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, '計算：' + H.fmt(b) + ' ＋ ' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        '依先乘除、後加減原則，先算 ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + '，再加 ' + H.fmt(b) + ' 得 ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, '計算：(' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' ＝ ？', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        '先計括號內 ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + '，再除以 ' + d + ' 得 ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + '把 ' + H.fmt(total) + ' 升果汁平均倒入每個容量是 ' + cap + ' 升的杯子內，剛好可以倒滿多少杯？',
        cups + ' 杯', [(cups - 1) + ' 杯', (cups + 2) + ' 杯', (cups * 10) + ' 杯'],
        '橫式：' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + '（杯）。', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + '在' + H.pick(H.SHOPS) + '買了 ' + qty + ' 件相同的' + item + '，共付款 ' + H.money(total) + '，平均每件' + item + '售多少元？',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        '單價 ＝ 總價 ÷ 數量 ＝ ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, '手工課有一條長 ' + H.fmt(total) + ' 米的絲帶，每 ' + lenEach + ' 米剪成一段用來做蝴蝶結，共可剪成多少段？',
        segs + ' 段', [(segs + 1) + ' 段', (segs - 2) + ' 段', (segs * 10) + ' 段'],
        '段數 ＝ ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + '（段）。', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, '下列哪一道算式的結果大於 ' + H.fmt(a) + '？',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        '一個正數除以小於 1 的正小數（如 0.8），商會比原數大；除以大於 1 或乘小於 1 則變小。', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, '下列哪一道算式的商與「' + H.fmt(a) + ' ÷ ' + b + '」相等？',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        '商不變性質：被除數與除數必須同時乘相同的數（同乘 100），商才會相等。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + '把 ' + H.fmt(total) + ' 升豆漿每 ' + cap + ' 升裝滿一瓶，最多可裝滿多少瓶？還餘下豆漿多少升？',
        full + ' 瓶，餘下 ' + H.fmt(rem) + ' 升',
        [full + ' 瓶，餘下 ' + H.fmt(rem * 10) + ' 升', (full + 1) + ' 瓶，餘下 0 升', (full - 1) + ' 瓶，餘下 ' + H.fmt(H.rd(rem + cap, 1)) + ' 升'],
        '去尾法得最多 ' + full + ' 瓶；常見失分：化整數計算後忘記把餘數還原小數點，誤寫成餘 ' + H.fmt(rem * 10) + ' 升！正確餘數為 ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' 升。',
        { mode: 'mc', trap: '小數除法餘數還原小數點' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, '超級市場把 ' + H.fmt(total) + ' 公斤果仁分裝入袋，每袋最多裝 ' + cap + ' 公斤，要把全部果仁裝好，最少需要袋子多少個？',
        need + ' 個', [full + ' 個', (need + 1) + ' 個', (full - 1) + ' 個'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' 袋餘 ' + H.fmt(extra) + ' 公斤，餘下的果仁仍需多用 1 個袋（進一法），故最少需 ' + need + ' 個。',
        { mode: 'word', trap: '餘數邏輯：進一法' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + '有一大壺 ' + H.fmt(totalL) + ' 升的檸檬茶，若每杯倒入 ' + cupMl + ' 毫升，最多可倒滿多少杯？',
        full + ' 杯', [Math.floor(totalL / cupMl) + ' 杯', (full + 1) + ' 杯', (full * 10) + ' 杯'],
        '必須先統一單位：' + H.fmt(totalL) + ' 升 = ' + Math.round(totalL * 1000) + ' 毫升（或 ' + cupMl + ' 毫升 = ' + (cupMl / 1000) + ' 升），再相除取整得 ' + full + ' 杯。',
        { mode: 'fill', trap: '升與毫升單位混用' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + '買了一打相同的原子筆，付 ' + pay + ' 元紙幣，店員找回 ' + H.money(change) + '，平均每枝原子筆售多少元？（必須用括號列式）',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        '隱藏數量「一打 = 12 枝」。橫式：(' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: '隱藏數量（一打 = 12）＋ 找回' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + '的體重資料卡顯示她的行李重 ' + H.fmt(a) + ' 公斤，剛好是' + p[1] + '行李重量的 ' + mult + ' 倍。' + p[1] + '的行李重多少公斤？',
        H.fmt(b) + ' 公斤', [H.fmt(H.rd(a * mult, 2)) + ' 公斤', H.fmt(H.rd(a - mult, 2)) + ' 公斤', H.fmt(H.rd(b + 1, 1)) + ' 公斤'],
        '逆向倍數比較：已知較大者（' + H.fmt(a) + '）是較小者的 ' + mult + ' 倍，求較小者要用除法：' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' 公斤（切勿見「倍」即乘）。',
        { mode: 'fill', trap: '逆向倍數比較' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, '餅店內曲奇每包重 0.25 公斤，朱古力每盒售 ' + H.money(extraPrice) + '。' + nm + '買了 ' + qty + ' 包曲奇共付款 ' + H.money(total) + '，平均每包曲奇售多少元？',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '「0.25 公斤」與「朱古力售價」均屬多餘資訊。直接用總價 ÷ 包數：' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: '多餘資訊干擾' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, '超級市場出售兩款同品牌鮮奶：甲裝 6 盒售 ' + H.money(priceA) + '，乙裝 8 盒售 ' + H.money(priceB) + '。買較便宜的一種，平均每盒可節省多少元？',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        '甲裝每盒：' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '；乙裝每盒：' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '；每盒節省 ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: '跨包裝單價比較' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + '原有 ' + H.fmt(total) + ' 公斤麵粉，焗蛋糕用去 ' + H.fmt(used) + ' 公斤後，把餘下的每 0.4 公斤裝成一小袋，最多可裝成多少小袋？還餘麵粉多少公斤？',
        bags + ' 小袋，餘 ' + H.fmt(left) + ' 公斤',
        [(bags + 1) + ' 小袋，餘 0 公斤', bags + ' 小袋，餘 ' + H.fmt(H.rd(left * 10, 1)) + ' 公斤', Math.floor(total / pack) + ' 小袋，餘 ' + H.fmt(left) + ' 公斤'],
        '先減已用：' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' 公斤；再除：' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' 袋餘 ' + H.fmt(left) + ' 公斤。',
        { mode: 'word', trap: '先減後除＋小數餘數還原' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, '把 ' + p + '% 化為小數：', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        '去掉「%」並把小數點向左移兩位：' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, '把小數 ' + d + ' 化為百分數：', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        '把小數點向右移兩位並加上「%」：' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, '把分數 ' + pair[0] + '/' + pair[1] + ' 化為百分數：', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, '把 ' + p + '% 化為分數（答案必須約至最簡）：', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100，分子分母同除最大公因數 ' + H.gcd(p, 100) + '，約至最簡得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, '把分數 ' + n + '/8 化為百分數：', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        '緊記 1/8 = 12.5%，故 ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, '把帶分數 ' + w + ' 又 ' + pair[0] + '/' + pair[1] + ' 化為百分數：', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        '整數部分 ' + w + ' = ' + (w * 100) + '%，加上 ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%，合共 ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, '把小數 ' + d + ' 化為百分數：', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '%（小數點向右移兩位）。', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, '把 ' + p + '% 化為小數：', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        '把小數點向左移兩位：' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, '一個由 100 個相同小方格組成的百格圖中，有 ' + shaded + ' 格塗上顏色。空白部分佔整個圖形的百分之幾？',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        '審清題目問「空白部分」：100 − ' + shaded + ' = ' + (100 - shaded) + ' 格，即佔 ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, '把整數 ' + k + ' 化為百分數是：', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%，因此 ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, '計算：' + a + '% ＋ ' + b + '% ＝ ？', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        '同為百分數可直接把數字相加：' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, '計算：1 − ' + p + '% ＝ ？（答案以百分數表示）', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        '先把 1 化為 100%，100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, '把個位百分數「' + p + '%」化為小數是多少？', ans,
        ['0.' + p, '0.00' + p, String(p)],
        '高頻失分陷阱：' + p + '% = ' + p + '/100 = 0.0' + p + '，切勿只移一位誤寫成 0.' + p + '（0.' + p + ' 是 ' + (p * 10) + '%）。',
        { mode: 'mc', trap: '個位百分數小數點移位補 0' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, '把 ' + p + '% 化為小數：', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        '小數點向左移兩位：' + p + '% = ' + ans + '（切勿誤作 ' + H.fmt(p / 10, 2) + '）。',
        { mode: 'fill', trap: '小於 1% 化小數連補兩個 0' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 又 1/3%'], [2, 3, '66 又 2/3%'], [1, 6, '16 又 2/3%'], [5, 6, '83 又 1/3%'], [1, 7, '14 又 2/7%']]);
      return H.mkQ(2, '把分數 ' + pair[0] + '/' + pair[1] + ' 化為百分數（以帶分數表示並約至最簡）：', pair[2],
        ['33%', '66%', '16 又 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + '（分數部分必須約至最簡）。',
        { mode: 'fill', trap: '除不盡分數化帶分數百分數並約至最簡' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: '全部化作百分數：60% < 62% < 62.5%（5/8）' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: '全部化作百分數：30.8% < 35%（7/20）< 38%' },
        { arr: ['1.08', '1 又 1/5', '115%'], sorted: '1.08 < 115% < 1 又 1/5', w1: '1.08 < 1 又 1/5 < 115%', w2: '115% < 1.08 < 1 又 1/5', w3: '1 又 1/5 < 115% < 1.08', note: '全部化作百分數：108% < 115% < 120%（1 又 1/5）' }
      ]);
      return H.mkQ(2, '把「' + pack.arr.join('、') + '」由小至大排列（全對才給分）：', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + '，再按原本寫法順序排好。',
        { mode: 'mc', trap: '分數小數百分數混合排序（全對才給分）' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, '把 ' + pair[0] + '% 化為最簡分數：', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000，分子分母約簡至最簡得 ' + pair[1] + '。',
        { mode: 'fill', trap: '小數百分數擴分後約至最簡' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 又 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, '下列哪一個數與「' + pack.q + '」【不相等】？', pack.neq, pack.eq,
        '審題留意【不相等】！' + pack.eq.join('、') + ' 均等於 ' + pack.q + '，唯獨 ' + pack.neq + ' 不相等。',
        { mode: 'mc', trap: '否定字眼「不相等」審題陷阱' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, '下列哪一個百分數的值介乎 ' + lo[0] + ' 與 ' + hi + ' 之間？', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        '把兩端同化為百分數比較：' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + '，唯有 ' + ans + ' 落在區間內。',
        { mode: 'mc', trap: '區間夾擊估算' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, '計算：' + w + ' 又 ' + H.frac(p, 100) + ' ＋ ' + addDec + ' − 50% ＝ ？（答案以百分數表示）',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        '全部化作百分數計算：' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: '分數、小數、百分數三合一混合計算' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + '共有隊員 ' + tot + ' 人，其中高年級佔 ' + pct + '%，高年級隊員有多少人？',
        H.fmt(ans) + ' 人', [H.fmt(tot - ans) + ' 人', H.fmt(ans + 10) + ' 人', H.fmt(H.rd(tot / pct, 1)) + ' 人'],
        '部分 ＝ 總數 × 百分率 ＝ ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' 人。', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, '六年級某班共有 ' + tot + ' 名學生，今天有 ' + part + ' 人參加早會朗誦，參加早會朗誦的學生佔全班的百分之幾？',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        '百分率 ＝ (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + '有一本 ' + tot + ' 頁的故事書，已閱讀了全書的 ' + used + '%，還未閱讀的有多少頁？',
        H.fmt(ans) + ' 頁', [H.fmt(tot - ans) + ' 頁', (100 - used) + ' 頁', H.fmt(ans + 20) + ' 頁'],
        '未閱頁數 ＝ ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' 頁。', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, '圖書館上月借出圖書 ' + orig + ' 本，本月借出量比上月增加了 ' + inc + '%，本月借出圖書多少本？',
        H.fmt(ans) + ' 本', [H.fmt(orig + inc) + ' 本', H.fmt(H.rd(orig * inc / 100, 1)) + ' 本', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' 本'],
        '新值 ＝ 原值 × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' 本。', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, '學校今月用電量比上月的 ' + orig + ' 度減少了 ' + dec + '%，今月用電量是多少度？',
        H.fmt(ans) + ' 度', [H.fmt(orig - dec) + ' 度', H.fmt(H.rd(orig * dec / 100, 1)) + ' 度', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' 度'],
        '今月用電量 ＝ ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' 度。', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, '一本雜誌的售價由原來的 ' + orig + ' 元加價至 ' + now + ' 元，售價增加了百分之幾？',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        '增加百分率 ＝ (新值 − 原值) ÷ 原值 × 100% ＝ (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '%（分母必定是原值！）。', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, '水庫的存水量由 ' + orig + ' 萬立方米下降至 ' + now + ' 萬立方米，減少了百分之幾？',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        '減少百分率 ＝ (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, '小六級共有 ' + tot + ' 名學生，今天有 ' + absent + ' 人請假缺席，今天的出席率是多少？',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        '先求出席人數：' + tot + ' − ' + absent + ' = ' + present + ' 人；出席率 ＝ ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, '書展攤位共有 ' + tot + ' 本書，故事書佔 ' + p1 + '%，科普書佔 ' + p2 + '%，這兩類書合共有多少本？',
        ans + ' 本', [H.rd(tot * p1 / 100, 0) + ' 本', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' 本', (ans + 20) + ' 本'],
        '合共佔 (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%，共 ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' 本。', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, '學校種植日共有 ' + tot + ' 盆植物，玫瑰佔 ' + p1 + '%，太陽花佔 ' + p2 + '%，玫瑰比太陽花多多少盆？',
        ans + ' 盆', [(p1 - p2) + ' 盆', H.rd(tot * (p1 + p2) / 100, 0) + ' 盆', (ans + 10) + ' 盆'],
        '相差 ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' 盆。', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + '集齊了 ' + part + ' 張貼紙，剛好是整套貼紙的 ' + pct + '%，整套貼紙共有多少張？',
        tot + ' 張', [H.rd(part * pct / 100, 1) + ' 張', (part + pct) + ' 張', (tot + 40) + ' 張'],
        '總數 ＝ 部分 ÷ 百分率 ＝ ' + part + ' ÷ ' + pct + '% = ' + tot + ' 張。', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, '合唱團共有 ' + tot + ' 人，男生佔 ' + boysPct + '%，女生有多少人？',
        girls + ' 人', [(tot - girls) + ' 人', (100 - boysPct) + ' 人', (girls + 10) + ' 人'],
        '女生佔 100% − ' + boysPct + '% = ' + (100 - boysPct) + '%，女生有 ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' 人。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + '有零用錢 ' + a + ' 元，比' + p[1] + '多 ' + pct + '%。' + p[1] + '有零用錢多少元？',
        b + ' 元', [H.fmt(a * (1 - pct / 100)) + ' 元', (a - pct) + ' 元', H.fmt(a * (1 + pct / 100)) + ' 元'],
        '名校必考逆向比較陷阱！基準量（100%）是' + p[1] + '，故 ' + p[0] + ' 是 (1 + ' + pct + '%)；求' + p[1] + '須用除法：' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' 元（切勿算 ' + a + ' × (1 − ' + pct + '%)！）。',
        { mode: 'mc', trap: '逆向比較：A 比 B 多 X%，求 B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, '某款運動鞋現售 ' + a + ' 元，比原價便宜了 ' + pct + '%，這款運動鞋的原價是多少元？',
        b + ' 元', [H.fmt(a * (1 + pct / 100)) + ' 元', (a + pct) + ' 元', H.fmt(a / (pct / 100)) + ' 元'],
        '現價是原價的 (1 − ' + pct + '%) = ' + (100 - pct) + '%；原價 ＝ ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' 元（切勿用現價直接乘 1 + ' + pct + '%）。',
        { mode: 'word', trap: '逆向比較：比原價少 X%，求原價' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + '原有 ' + tot + ' 元，第一天用去全部的 ' + p1 + '%，第二天用去【餘下的】' + p2 + '%。第二天用去多少元？',
        H.fmt(day2) + ' 元', [H.fmt(wrong) + ' 元', H.fmt(rem1 - day2) + ' 元', H.fmt(tot - rem1 + day2) + ' 元'],
        '王牌陷阱「餘下的 ' + p2 + '%」！第一天後餘下 ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' 元，第二天用去 ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' 元（切勿直接用 ' + tot + ' × ' + p2 + '%）。',
        { mode: 'word', trap: '百分數「佔餘下的 X%」' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 又 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 又 1/3%', w1: '50%', w2: '25%', w3: '66 又 2/3%' }
      ]);
      return H.mkQ(2, '甲數比乙數多 ' + pack.up + '%，那麼乙數比甲數少百分之幾？', pack.down,
        [pack.w1, pack.w2, pack.w3],
        '設乙 = 100，則甲 = ' + (100 + pack.up) + '；乙比甲少 ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + '（分母已改為甲數，答案絕不是 ' + pack.up + '%！）。',
        { mode: 'mc', trap: '基準量對調陷阱' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, '派對桌上放了 ' + apples + ' 個蘋果、' + oranges + ' 個橙和 ' + choc + ' 粒朱古力。蘋果佔全部【水果】的百分之幾？',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        '多餘資訊干擾：朱古力不是水果！水果總數 ＝ ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' 個，蘋果佔 ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: '多餘資訊干擾（朱古力非水果）' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, '生果店運來 ' + dozens + ' 打雞蛋，檢查後發現有 ' + badPct + '% 破了，完好的雞蛋有多少隻？',
        good + ' 隻', [(total - good) + ' 隻', (dozens * 3) + ' 隻', (good + 6) + ' 隻'],
        '先化隱藏數量：' + dozens + ' 打 = ' + total + ' 隻；完好佔 1 − 25% = 75%，共 ' + total + ' × 75% = ' + good + ' 隻。',
        { mode: 'fill', trap: '隱藏數量（打 = 12）＋ 問完好非破了' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, '一件原價 ' + orig + ' 元的波鞋，先加價 ' + pct + '%，一個月後再按新價減價 ' + pct + '%。最終售價比原價便宜了多少元？',
        H.fmt(orig - finalP) + ' 元', ['0 元（與原價相同）', H.fmt(orig * pct / 100) + ' 元', H.fmt(orig - finalP + 10) + ' 元'],
        '加價後：' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' 元；再減價：× (1 − ' + pct + '%) = ' + finalP + ' 元，比原價便宜 ' + (orig - finalP) + ' 元（淨跌 ' + diffPct + '%，絕非不變！）。',
        { mode: 'word', trap: '先增後減同百分率必降' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + '把一筆零用錢的 ' + p1 + '% 買書，又把餘下的 ' + p2 + '% 買文具，最後還剩下 ' + left + ' 元。她原來有多少元？（必須列式計算）',
        tot + ' 元', [H.fmt(H.rd(left / 0.55, 1)) + ' 元', (left * 2) + ' 元', (tot + 50) + ' 元'],
        '剩餘佔全部的 (1 − 20%) × (1 − 25%) = 80% × 75% = 60%；原款 ＝ ' + left + ' ÷ 60% = ' + tot + ' 元（切勿誤減成 1 − 20% − 25% = 55%）。',
        { mode: 'word', trap: '「佔餘下的 X%」逆推總數' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '八折', 0.8], [7, '七折', 0.7], [9, '九折', 0.9], [6, '六折', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, '一個' + H.pick(H.ITEMS_SPORT) + '標價 ' + mp + ' 元，現以' + disc[1] + '出售，折實售價是多少元？',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + '即按標價的 ' + (disc[2] * 100) + '% 出售：' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['八五折', 0.85], ['七五折', 0.75], ['九五折', 0.95], ['六五折', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + '舉行大減價，原價 ' + mp + ' 元的貨品一律' + disc[0] + '，現售多少元？',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%；售價 ＝ ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['八折', 0.8], ['七折', 0.7], ['八五折', 0.85], ['七五折', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, '一件原價 ' + mp + ' 元的外套現以' + disc[0] + '發售，顧客購買這件外套可節省多少元？',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        '節省金額 ＝ 標價 × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '八折'], [0.7, '七折'], [0.75, '七五折'], [0.85, '八五折'], [0.6, '六折']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, '一對原價 ' + mp + ' 元的波鞋現減價至 ' + sp + ' 元出售，這對波鞋是以幾折出售？',
        pair[1], ['二折', '三折', pair[1] === '八折' ? '七五折' : '八折'],
        '折扣 ＝ 售價 ÷ 原價 × 100% ＝ ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%，即' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['八折', 0.8], ['九折', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, '每件' + item + '標價 ' + mp + ' 元，' + nm + '買了 ' + qty + ' 件並享' + disc[0] + '優惠，共須付多少元？',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        '總價 ＝ ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + '把 ' + p + ' 元存入銀行，年利率為 ' + r + '%，存款 1 年後可獲得利息多少元？',
        inter + ' 元', [(p + inter) + ' 元', (inter * 10) + ' 元', (inter / 2) + ' 元'],
        '單利息 ＝ 本金 × 年利率 × 年數 ＝ ' + p + ' × ' + r + '% × 1 = ' + inter + ' 元。', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + '把 ' + p + ' 元存入銀行作 2 年定期存款，年利率 ' + r + '%，期滿時可連本帶利取回多少元？',
        (p + inter) + ' 元', [inter + ' 元', (p + inter / 2) + ' 元', (p + inter * 2) + ' 元'],
        '2 年利息 ＝ ' + p + ' × ' + r + '% × 2 = ' + inter + ' 元；本利和 ＝ ' + p + ' + ' + inter + ' = ' + (p + inter) + ' 元。', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, '玩具店以成本價 ' + cost + ' 元購入一盒模型，並以賺 ' + prof + '% 的價錢售出，售價是多少元？',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        '售價 ＝ 成本 × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, '店主以 ' + cost + ' 元購入一件貨品，清貨時蝕 ' + loss + '% 賣出，這件貨品的售價是多少元？',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        '售價 ＝ ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + '一家在餐廳午膳，食物原價合共 ' + bill + ' 元，另須付「加一服務費」（10%），結賬共須付多少元？',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        '加一服務費 ＝ ' + bill + ' × 10% = ' + (bill * 0.1) + ' 元；結賬總額 ＝ ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + '買了一個標價 ' + mp + ' 元、現售七五折的書包，付 200 元紙幣，應找回多少元？',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        '折實價 ＝ ' + mp + ' × 75% = ' + H.money(sp) + '；找回 ＝ 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: '買三送一', ans: '七五折', w: ['三折', '二五折', '六七折'], note: '付 3 件價錢得 4 件：3 ÷ 4 = 75% = 七五折' },
        { txt: '買四送一', ans: '八折', w: ['二折', '七五折', '八五折'], note: '付 4 件價錢得 5 件：4 ÷ 5 = 80% = 八折' },
        { txt: '買一送一', ans: '五折', w: ['一折', '九折', '七五折'], note: '付 1 件價錢得 2 件：1 ÷ 2 = 50% = 五折' }
      ]);
      return H.mkQ(1, '超級市場飲品「' + pack.txt + '」（每支同價），這項優惠相當於打幾折？',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, '商場海報寫著「全場 ' + offPct + '% OFF」。一件標價 ' + mp + ' 元的運動衫，折實售價是多少元？',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        '香港常見中英折扣陷阱！「' + offPct + '% OFF」是指減去 ' + offPct + '%（即付 ' + (100 - offPct) + '%），絕非乘 ' + offPct + '%！售價 ＝ ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: '中文「幾折」與英文「% OFF」區別' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['八折', 0.8], ['七五折', 0.75], ['六折', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, '一個行李箱以' + disc[0] + '出售，折實售價是 ' + H.money(sp) + '。它的原價（標價）是多少元？',
        mp + ' 元', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' 元'],
        '原價 ＝ 折實價 ÷ 折扣 ＝ ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' 元。',
        { mode: 'fill', trap: '已知折實價逆求標價' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['八折', 0.8, 20], ['七五折', 0.75, 25], ['七折', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, '一本精裝詞典以' + disc[0] + '發售，比標價便宜了 ' + save + ' 元，這本詞典的標價是多少元？',
        mp + ' 元', [H.fmt(H.rd(save / disc[1], 1)) + ' 元', (save * 2) + ' 元', (mp - save) + ' 元'],
        '審題關鍵：' + save + ' 元是「便宜的金額」，對應折扣減幅 (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%！標價 ＝ ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' 元。',
        { mode: 'word', trap: '已知節省金額反推原價' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, '一件標價 ' + mp + ' 元的羽絨外套先以八折發售，會員可再享額外九折（「折上折」）。會員最終須付多少元？',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        '疊加折扣陷阱：八折再九折是 × 80% × 90% = 72%（七二折），絕非七折（70%）！售價 ＝ ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: '疊加折扣「折上折」' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + '把 ' + p + ' 元存入銀行，年利率為 ' + r + '%，存款「半年」後可得利息多少元？',
        inter + ' 元', [(inter * 2) + ' 元', (inter * 12) + ' 元', (p + inter) + ' 元'],
        '隱藏時間陷阱：「半年」= 0.5 年（6/12 年）！利息 ＝ ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' 元（切勿漏乘 0.5）。',
        { mode: 'fill', trap: '隱藏數量：半年 = 0.5 年' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, '同一款標價 400 元的書包在四間店有不同優惠，哪一間店的折實價【最便宜】？',
        '丙店：30% OFF',
        ['甲店：七五折', '乙店：20% OFF', '丁店：八折後再減 25 元'],
        '逐一計算：甲店 400×75%=300 元；乙店 400×80%=320 元；丙店 400×70%=280 元；丁店 400×80%−25=295 元；故丙店最便宜！',
        { mode: 'mc', trap: '四店折扣方式比較' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, '店主以成本 ' + cost + ' 元購入一款耳機，先按成本提高 50% 定出標價，其後再以八折出售。售出這款耳機最終賺了多少元？（或賺了百分之幾？）',
        '賺了 ' + profit + ' 元（20%）',
        ['賺了 ' + (mp - cost) + ' 元（30%）', '蝕了 ' + profit + ' 元', '不賺不蝕（0 元）'],
        '步驟：(1) 標價 = ' + cost + ' × (1 + 50%) = ' + mp + ' 元；(2) 售價 = ' + mp + ' × 80% = ' + sp + ' 元；(3) 盈利 = ' + sp + ' − ' + cost + ' = ' + profit + ' 元（20%）。',
        { mode: 'word', trap: '成本→標價→折扣→淨盈利' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, '餐廳食物原價 ' + bill + ' 元，會員享食物八折優惠，但「加一服務費」須按【原價】計算。結賬總額是多少元？',
        total + ' 元', [(discSp * 1.1) + ' 元', (bill * 0.9) + ' 元', (discSp + 10) + ' 元'],
        '香港地道審題陷阱：服務費按原價計算！食物折實價 = ' + bill + ' × 80% = ' + discSp + ' 元，加一服務費 = ' + bill + ' × 10% = ' + svc + ' 元，總額 = ' + total + ' 元。',
        { mode: 'word', trap: '加一服務費按原價計' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, '解方程：' + a + 'x ＋ ' + b + ' ＝ ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        '先消加減：' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '；再消乘除：x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, '解方程：' + a + 'x − ' + b + ' ＝ ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        '兩邊加 ' + b + ' 得 ' + a + 'x = ' + (c + b) + '，再同除 ' + a + ' 得 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, '解方程：x/' + a + ' ＋ ' + b + ' ＝ ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        '先減 ' + b + ' 得 x/' + a + ' = ' + q + '，再乘 ' + a + ' 得 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, '解方程：x/' + a + ' − ' + b + ' ＝ ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        '先加 ' + b + ' 得 x/' + a + ' = ' + q + '，再乘 ' + a + ' 得 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, '解方程：' + a + '(x ＋ ' + b + ') ＝ ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        '先把整個括號看成一組，兩邊同除 ' + a + ' 得 x + ' + b + ' = ' + (x + b) + '，故 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, '解方程：' + a + '(x − ' + b + ') ＝ ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        '兩邊同除 ' + a + ' 得 x − ' + b + ' = ' + (x - b) + '，再加 ' + b + ' 得 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, '解方程：' + a + 'x ＋ ' + b + 'x ＝ ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        '先合併同類項：(' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + '，故 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, '解方程：' + a + 'x − ' + b + 'x ＝ ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        '先合併：' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, '解方程：' + num + '/' + den + ' x ＝ ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        '兩邊同乘倒數 ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, '解方程：(1 ＋ ' + p + '%) y ＝ ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + '買了 ' + qty + ' 件相同的' + item + '和一個售 ' + extra + ' 元的筆袋，共付 ' + tot + ' 元。每件' + item + '售多少元？（必須列方程作答）',
        unit + ' 元', [Math.round((tot + extra) / qty) + ' 元', (unit + 2) + ' 元', (tot - extra) + ' 元'],
        '設每件' + item + '售 x 元：' + qty + 'x + ' + extra + ' = ' + tot + '，解得 x = ' + unit + '。答：每件售 ' + unit + ' 元。', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, '一個長方形花圃的周界是 ' + P + ' 米，長是 ' + L + ' 米，它的闊是多少米？（必須列方程作答）',
        W + ' 米', [(P - L) + ' 米', (P / 2 + L) + ' 米', (W + 2) + ' 米'],
        '設闊是 y 米：2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, '若 ' + a + 'x − ' + b + ' ＝ ' + c + '，那麼「x ＋ ' + askAdd + '」的值是多少？',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        '審題陷阱！先解出 x = ' + x + '，但題目問的是 x + ' + askAdd + '，不要計出 x 就停手！答案 ＝ ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: '解出 x 後須代回求代數式的值' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, '解方程：' + c + ' − ' + a + 'k ＝ ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        '未知數在減號後切勿把 ' + c + ' 與 ' + b + ' 相加！' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + '，故 k = ' + x + '。',
        { mode: 'fill', trap: '未知數位於減數位置' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + '有 ' + a + ' 張貼紙，比' + p[1] + '的 ' + m + ' 倍少 ' + less + ' 張。' + p[1] + '有多少張貼紙？（必須列方程作答）',
        b + ' 張', [Math.round((a - less) / m) + ' 張', (a * m - less) + ' 張', (b + 4) + ' 張'],
        '設' + p[1] + '有 x 張：' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + '（切勿見「少」就減！）。',
        { mode: 'word', trap: '逆向比較：比 B 的 N 倍少 X，求 B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + '和 ' + friends + ' 位朋友一起點了相同的午市套餐，使用 ' + disc + ' 元優惠券後合共付款 ' + paid + ' 元。每份套餐原價多少元？（必須列方程作答）',
        each + ' 元', [Math.round((paid + disc) / friends) + ' 元', Math.round((paid - disc) / people) + ' 元', (each + 5) + ' 元'],
        '隱藏人數陷阱：「' + nm + '和 ' + friends + ' 位朋友」共有 ' + people + ' 人！設每份原價 x 元：' + people + 'x − ' + disc + ' = ' + paid + '，解得 x = ' + each + '。',
        { mode: 'word', trap: '隱藏數量：主角和 N 位朋友共 N+1 人' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, '一個梯形的面積是 ' + area + ' cm²，下底是 ' + b + ' cm，高是 ' + h + ' cm，它的上底是多少 cm？（必須列方程作答）',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        '設上底為 y cm：(y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + '，先乘 2 得 (y + ' + b + ') × ' + h + ' = ' + (area * 2) + '，解得 y = ' + a + ' cm。',
        { mode: 'word', trap: '梯形公式逆推忘乘 2' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + '和' + p[1] + '合共有 ' + tot + ' 粒彈珠，' + p[0] + '的數量是' + p[1] + '的 ' + m + ' 倍。' + p[0] + '有多少粒彈珠？',
        (m * b) + ' 粒', [b + ' 粒', Math.round(tot / m) + ' 粒', (m * b - b) + ' 粒'],
        '設' + p[1] + '有 x 粒，則' + p[0] + '有 ' + m + 'x 粒；x + ' + m + 'x = ' + tot + ' 得 x = ' + b + '。注意題目問【' + p[0] + '】，故為 ' + m + ' × ' + b + ' = ' + (m * b) + ' 粒！',
        { mode: 'mc', trap: '和倍方程＋問較大者非 x' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, '解方程：x/2 ＋ x/3 ＝ ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        '通分合併：3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: '異分母分數方程通分合併' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, '三個連續雙數（偶數）之和是 ' + tot + '，其中【最大】的一個雙數是多少？（必須列方程作答）',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        '設最小雙數為 x，其餘兩數為 (x + 2) 及 (x + 4)：x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '；最大數為 ' + (mid + 2) + '。',
        { mode: 'word', trap: '連續雙數相差 2 且問最大數' });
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
      return H.mkQ(1, '如圖所示，長方體水箱長 ' + L + ' cm、闊 ' + W + ' cm，原來水深 ' + h1 + ' cm。放入一塊石頭完全浸沒後，水位升至 ' + h2 + ' cm，石頭的體積是多少 cm³？',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        '石頭體積 ＝ 水箱底面積 × 水位上升高度 ＝ ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, '石頭') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, '長方體水箱長 ' + L + ' cm、闊 ' + W + ' cm，放入 ' + n + ' 粒大小相同的玻璃彈珠（全部浸沒）後，水深由 ' + h1 + ' cm 上升至 ' + h2 + ' cm。平均每粒彈珠的體積是多少 cm³？',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        '先求 ' + n + ' 粒總體積：' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³；再除以 ' + n + ' 得每粒 ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + '粒珠') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, '量杯內原有水 ' + v1 + ' mL，放入一個鐵球完全浸沒後，水面刻度升至 ' + v2 + ' mL，這個鐵球的體積是多少 cm³？',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³，鐵球體積 ＝ ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, '把 ' + L + ' 升（L）化為立方厘米（cm³）：', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 升 = 1000 毫升 = 1000 cm³，故 ' + L + ' 升 = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, '一個魚缸的容量是 ' + cm3 + ' cm³，即相等於多少升（L）？', L + ' 升',
        [H.fmt(cm3 / 100, 1) + ' 升', H.fmt(cm3 / 10, 1) + ' 升', cm3 + ' 升'],
        cm3 + ' ÷ 1000 = ' + L + ' 升。', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, '一個長方體水箱的內部尺寸為長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + Hh + ' cm，它最多可裝水多少升？',
        capL + ' 升', [(L * W * Hh) + ' 升', H.fmt((L * W * Hh) / 100, 1) + ' 升', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' 升'],
        '容量 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' 升。', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, '長方體水缸長 ' + L + ' cm、闊 ' + W + ' cm，內有一塊完全浸沒的珊瑚，此時水深 ' + h2 + ' cm。取出珊瑚後水深降至 ' + h1 + ' cm，珊瑚體積是多少 cm³？',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        '下降水的體積即珊瑚體積：' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, '長 ' + L + ' cm、闊 ' + W + ' cm 的長方體水箱內注有適量的水，放入體積為 ' + vol + ' cm³ 的金屬塊（完全浸沒且水無溢出）後，水位上升了多少 cm？',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        '上升高度 ＝ 物體體積 ÷ 底面積 ＝ ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, '一個【注滿水】的溢水杯，放入一個實心木偶（完全浸沒）後，溢出的水剛好倒滿 ' + overflow + ' mL 的量杯。這個木偶的體積是多少 cm³？',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        '滿水箱時，溢出的水體積 ＝ 浸沒物體體積 ＝ ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, '把 ' + Ltr + ' 升清水倒入一個長 ' + L + ' cm、闊 ' + W + ' cm 的空長方體魚缸內，缸內水深是多少 cm？',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' 升 = ' + (L * W * h) + ' cm³；水深 ＝ ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, '一個內部邊長是 ' + s + ' cm 的正方體膠箱，最多可盛載多少升水？',
        capL + ' 升', [(s * s * s) + ' 升', (s * 3) + ' 升', (capL * 10) + ' 升'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' 升。', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, '使用「排水法」準確量度一塊不規則石頭的體積時，以下哪項條件【必須】符合？',
        '石頭必須完全浸沒在水中',
        ['石頭必須浮在水面', '水箱必須先完全注滿至水箱邊緣', '水箱必須是正方體', ],
        '若物體只有一半浸入水中，排開的水只等於浸入部分的體積，無法測出整體積；因此必須完全浸沒。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, '一個【無蓋】厚木箱用厚 ' + th + ' cm 的木板製成，從外面量度得長 ' + outL + ' cm、闊 ' + outW + ' cm、高 ' + outH + ' cm。它的容量是多少 cm³？',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        '超級名校陷阱！「無蓋」代表只有箱底有木板，頂部沒有木板：內長 = ' + outL + ' − 2×' + th + ' = 20 cm，內闊 = ' + outW + ' − 2×' + th + ' = 15 cm，內高只減 1 倍厚度 = ' + outH + ' − ' + th + ' = 10 cm！容量 = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: '無蓋厚木箱（高只減 1 倍厚度）' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, '一個長方體紙盒內部尺寸是長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + Hh + ' cm，最多可放進多少個邊長 ' + s + ' cm 的正方體積木？',
        ans + ' 個', [wrong + ' 個', (ans + 4) + ' 個', (ans * 2) + ' 個'],
        '必考「逐邊取整」陷阱！不可把體積直接相除（會誤得 ' + wrong + ' 個），必須逐邊看能排幾個：長 11÷3=3個、闊 7÷3=2個、高 8÷3=2層，最多放 3 × 2 × 2 = ' + ans + ' 個。',
        { mode: 'mc', trap: '裝正方體積木逐邊取整' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, '長 ' + L + ' cm、闊 ' + W + ' cm、高 ' + boxH + ' cm 的長方體水箱內原有水深 ' + h1 + ' cm。放入一塊大石完全浸沒後，水箱注滿並溢出 ' + overflow + ' mL 水。大石的體積是多少 cm³？',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        '滿溢兩段合算陷阱：大石體積 ＝ 先填滿剩餘空間 + 溢出水量 ＝ ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³！',
        { mode: 'word', trap: '未滿水箱放入物體致溢出' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, '長方體水箱內部「長 0.5 米」、「闊 20 厘米」，放入模型完全浸沒後水位上升了「' + (dhCm * 10) + ' 毫米」，模型的體積是多少 cm³？',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        '先全部統一為厘米：0.5 米 = 50 cm，' + (dhCm * 10) + ' 毫米 = ' + dhCm + ' cm；體積 ＝ 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: '米、厘米、毫米三單位混用' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, '長 ' + L + ' cm、闊 ' + W + ' cm 的魚缸原來水深 ' + h1 + ' cm，放入體積 ' + vol + ' cm³ 的裝飾石（完全浸沒且無水溢出）後，現在水深【上升至】多少 cm？',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        '審題陷阱：「上升了」是 ' + dh + ' cm，但題目問「上升至」現在水深 ＝ ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm！',
        { mode: 'mc', trap: '「上升了」vs「上升至」關鍵字陷阱' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, '底面積 100 cm² 的水箱原水深 ' + h0 + ' cm。先放入大球後水深升至 ' + h1 + ' cm；再放入小球（兩球均浸沒）後水深升至 ' + h2 + ' cm。小球的體積是多少 cm³？',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        '小球只令水位由 ' + h1 + ' cm 升至 ' + h2 + ' cm，故小球體積 ＝ 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³（切勿減原水深 ' + h0 + ' cm）。',
        { mode: 'fill', trap: '先後放入兩物體只計第二次水位差' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, '在注滿水的溢水箱中，放入 1 個大鐵球和 2 個小鐵球會溢出 ' + w1 + ' mL 水；若放入 1 個大鐵球和 5 個小鐵球則會溢出 ' + w2 + ' mL 水。每個大鐵球的體積是多少 cm³？',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        '兩次相差 3 個小鐵球：(' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³；大鐵球 ＝ ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: '排水法消元反推大小球體積' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, '甲水箱長 ' + L1 + ' cm、闊 ' + W1 + ' cm，內有水深 ' + h1 + ' cm。現把甲箱的水全部倒入長 ' + L2 + ' cm、闊 ' + W2 + ' cm 的空乙水箱內，乙水箱的水深是多少 cm？',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        '水的體積不變：' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³；乙水箱水深 ＝ ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: '轉移容器水體積不變' });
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
  var B = root.LM_MATH_BANKS;
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, '如圖所示，圓的直徑是 ' + d + ' cm，求這個圓的圓周。（取 π = 3.14）',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        '圓周 ＝ π × 直徑 ＝ 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, '如圖所示，圓的半徑是 ' + r + ' cm，求這個圓的圓周。（取 π = 3.14）',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        '先由半徑求直徑：' + r + ' × 2 = ' + (2 * r) + ' cm；圓周 ＝ 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, '一個圓形碟子的直徑是 ' + d + ' cm，它的圓周是多少 cm？（取 π = 22/7）',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        '直徑是 7 的倍數，用 π = 22/7 約分最準確：' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, '一個圓形花壇的半徑是 ' + r + ' 米，圍繞花壇邊緣建一圈鐵絲網，鐵絲網長多少米？（取 π = 22/7）',
        c + ' 米', [(c / 2) + ' 米', (r * 2) + ' 米', (c + 22) + ' 米'],
        '圓周 ＝ 2 × ' + r + ' × 22/7 = ' + c + ' 米。', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, '一個圓的圓周是 ' + H.fmt(c) + ' cm，它的直徑是多少 cm？（取 π = 3.14）',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        '直徑 ＝ 圓周 ÷ π ＝ ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, '一條長 ' + c + ' cm 的鐵線剛好圍成一個圓形，這個圓形的半徑是多少 cm？（取 π = 22/7）',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        '直徑 ＝ ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm；半徑 ＝ ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, '一輛單車車輪的直徑是 ' + d + ' cm，車輪向前滾動了 ' + turns + ' 圈，共前進了多少米？（取 π = ' + piLbl + '）',
        H.fmt(distM) + ' 米', [H.fmt(H.rd(distM * 100, 1)) + ' 米', H.fmt(H.rd(distM / 2, 2)) + ' 米', H.fmt(H.rd(distM * 2, 2)) + ' 米'],
        '1 圈距離 = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' 圈 = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' 米（切記化作米！）。',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, '關於圓的性質，下列哪一項描述是【正確】的？',
        '同一個圓內，直徑是半徑的 2 倍，且圓有無數條對稱軸',
        ['圓周率 π 的準確值剛好等於 3.14', '大圓的圓周率比小圓的圓周率大', '圓只有 4 條對稱軸'],
        '不論圓的大小，圓周率 π 均為固定無限不循環小數（約 3.14159…），3.14 只是近似值；圓有無數條對稱軸。', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, '大圓直徑是 ' + d1 + ' cm，小圓直徑是 ' + d2 + ' cm，大圓的圓周比小圓長多少 cm？（取 π = 22/7）',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        '圓周差 ＝ (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, '掛鐘的分針長 ' + r + ' cm，經過 1 小時，分針的針尖走過了多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        '分針長即半徑 ' + r + ' cm，1 小時剛好轉 1 整圈：2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, '把一個圓的半徑擴大為原來的 ' + k + ' 倍，它的圓周會擴大為原來的多少倍？',
        k + ' 倍', [(k * k) + ' 倍', (k * 2) + ' 倍', '不變'],
        '因為 C = 2πr，圓周與半徑成正比，半徑放大 ' + k + ' 倍，圓周同樣放大 ' + k + ' 倍（面積才是 ' + (k * k) + ' 倍！）。', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, '用一條長 ' + H.fmt(rope) + ' cm 的麻繩剛好繞圓形樹幹 ' + wraps + ' 圈，樹幹橫切面的直徑是多少 cm？（取 π = 3.14）',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        '先求 1 圈圓周：' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm；直徑 ＝ ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + '用一條長 ' + total + ' cm 的繩子繞圓柱形罐子 ' + wraps + ' 圈後，還餘下 ' + extra + ' cm。罐子底面的直徑是多少 cm？（取 π = 22/7）',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        '先扣除餘下的 ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm；直徑 ＝ ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: '先減餘繩再除以圈數' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, '從一張長 ' + L + ' cm、闊 ' + W + ' cm 的長方形手工紙剪出一個【最大】的圓，這個圓的圓周是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        '最大圓的直徑受限於長方形較短的一邊（闊 ' + W + ' cm，絕非長 ' + L + ' cm）！圓周 ＝ ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: '長方形內剪最大圓（直徑 = 闊）' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, '滾輪（trundle wheel）的半徑是 ' + r + ' cm，沿直線跑道滾過了 ' + H.fmt(distM) + ' 米，滾輪共轉動了多少圈？（取 π = 22/7）',
        turns + ' 圈', [(turns * 2) + ' 圈', H.fmt(turns / 100) + ' 圈', (turns + 10) + ' 圈'],
        '1 圈圓周 ＝ 2 × 35 × 22/7 = 220 cm = 2.2 米；圈數 ＝ ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' 圈（雙陷阱：給半徑＋米/厘米換算）。',
        { mode: 'word', trap: '半徑×2＋米與厘米單位混用' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, '大鐘的分針長 ' + r + ' cm，由下午 2 時 00 分走到 2 時 ' + mins + ' 分，分針針尖移動了多少 cm？（取 π = 22/7）',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        '經過 ' + mins + ' 分鐘即 ' + H.frac(mins, 60) + ' 圈；距離 ＝ 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: '鐘面分鐘比例轉圈數' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, '一條剛好圍成邊長 ' + side + ' cm 正方形的鐵線，拉直後重新圍成一個圓形，這個圓形的直徑是多少 cm？（取 π = 22/7）',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        '鐵線總長不變 ＝ ' + side + ' × 4 = ' + c + ' cm；圓直徑 ＝ ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: '正方形變圓形周界不變' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, '如圖所示，一個圓剛好內接在邊長 ' + s + ' cm 的正方形內，求這個圓的圓周。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        '內接圓直徑等於正方形邊長 ' + s + ' cm（不是半徑！），圓周 ＝ ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: '正方形邊長 = 內接圓直徑' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, '用一條繩子緊緊捆綁 2 個橫切面直徑同為 ' + d + ' cm 的圓柱體飲品罐一圈（不計打結長度），最少需要繩子多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        '左右兩端各半圓合起來剛好是 1 個圓周（' + H.fmt(H.rd(d * pi, 2)) + ' cm），上下兩條直段各長 1 條直徑（2 × ' + d + ' = ' + (2 * d) + ' cm），合共 ' + H.fmt(ans) + ' cm！',
        { mode: 'word', trap: '捆綁兩圓罐 = 1 圓周 + 2 直徑' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, '圓形運動場有內、外兩條相距 ' + gap + ' 米的同心圓跑道（內圈半徑 20 米）。跑完一圈後，外圈比內圈長多少米？（取 π = 3.14）',
        H.fmt(diff) + ' 米', [H.fmt(H.rd(3.14 * gap, 2)) + ' 米', gap + ' 米', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' 米'],
        '外圈半徑比內圈多 ' + gap + ' 米，周界差 ＝ 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' 米（與內圈半徑 20 米無關！）。',
        { mode: 'word', trap: '同心圓周界差 = 2π × 闊度' });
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
      return H.mkQ(1, '一個半圓的直徑是 ' + d + ' cm，求這個半圓的【弧長】（不計直徑，取 π = ' + piLbl + '）：',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        '注意題目只問「弧長」：半圓弧長 ＝ ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, '如圖所示，求這個直徑為 ' + d + ' cm 的半圓的【周界】。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        '半圓周界 ＝ 半圓弧長 ＋ 直徑 ＝ ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '如圖所示，半圓的半徑是 ' + r + ' cm，求這個半圓的周界。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        '半圓周界 ＝ πr + 2r ＝ ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm（切記加回兩條半徑即直徑！）。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '如圖所示，求這個半徑為 ' + r + ' cm 的四分一圓的周界。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '四分一圓周界 ＝ 1/4 圓周 ＋ 兩條半徑 ＝ ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, '如圖所示，運動場跑道由中間長方形和左右兩個半圓組成。直道長 ' + straight + ' 米，闊（半圓直徑）' + d + ' 米，跑道一圈全長多少米？（取 π = 22/7）',
        ans + ' 米', [(c + straight) + ' 米', (c + 2 * straight + 2 * d) + ' 米', (2 * (straight + d)) + ' 米'],
        '左右兩半圓拼成 1 個完整圓周（' + d + ' × 22/7 = ' + c + ' 米），加上上下兩條直道（' + straight + ' × 2 = ' + (2 * straight) + ' 米），合共 ' + ans + ' 米（切勿加回虛線直徑！）。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, '米') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '一個圓形薄餅（半徑 ' + r + ' cm）被切走了 1/4，餘下 3/4 塊薄餅的周界是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '周界 ＝ 3/4 圓周 ＋ 切口的兩條半徑 ＝ ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, '一個圓心角為 60°、半徑為 ' + r + ' cm 的扇形，它的弧長是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 個圓；弧長 ＝ 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '一個圓心角為 120°、半徑為 ' + r + ' cm 的扇形，它的【周界】是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 圓周 ＝ ' + H.fmt(arc) + ' cm，加回兩條半徑 ' + (2 * r) + ' cm，周界 ＝ ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, '一扇拱門由下方寬 ' + d + ' cm、高 ' + sideH + ' cm 的長方形，加上頂部直徑 ' + d + ' cm 的半圓組成。求整扇拱門的外周界。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        '外周界包含：半圓弧長（' + H.fmt(arc) + '）＋ 左右兩直邊（' + (2 * sideH) + '）＋ 底邊（' + d + '）＝ ' + H.fmt(ans) + ' cm（中間接縫不可重複計入）。', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, '農夫靠著一面直牆用籬笆圍出一個直徑 ' + d + ' 米的半圓形菜園（靠牆的一邊不需籬笆），需要籬笆多少米？（取 π = 22/7）',
        ans + ' 米', [(ans + d) + ' 米', (ans * 2) + ' 米', (ans + d / 2) + ' 米'],
        '直徑已靠牆，只需圍半圓弧長：' + d + ' × 22/7 ÷ 2 = ' + ans + ' 米。', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, '把兩段直徑同為 ' + d + ' cm 的半圓弧首尾相接成一條「S 形」曲線，這條曲線全長多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        '兩個相同的半圓弧合起來剛好等於 1 個完整圓周：' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, '把一個直徑 ' + d + ' cm 的圓形紙卡沿直徑剪成兩個半圓，這兩個半圓的周界總和比原來圓周【增加了】多少 cm？',
        (d * 2) + ' cm', [d + ' cm', '0 cm（周界總和不變）', (d / 2) + ' cm'],
        '剪開一刀會多出「兩條直徑」的切口邊，故周界總和增加 2 × ' + d + ' = ' + (d * 2) + ' cm！', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, '一塊半圓形木板的半徑是 ' + r + ' cm，它的周界是多少 cm？（取 π = 22/7）',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        '小六頭號失分陷阱！半圓周界必須加回「直徑（2r = ' + (2 * r) + ' cm）」：' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm（只加 1 條半徑或忘加直徑均全題失分）。',
        { mode: 'mc', trap: '半圓周界須加回直徑（2r）' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, '一個半圓的周界是 ' + H.fmt(p) + ' cm，求這個半圓的半徑。（取 π = ' + piLbl + '）',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        '半圓周界 ＝ (π + 2) × r；r ＝ ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm（切勿直接除以 π！）。',
        { mode: 'word', trap: '已知半圓周界反求半徑（÷(π+2)）' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + '圍繞一個直道長 90 米、兩端半圓直徑 70 米的標準跑道跑了 ' + laps + ' 圈，她共跑了多少【公里】？（取 π = 22/7）',
        totalKm + ' 公里', [(400 * laps) + ' 公里', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' 公里', H.fmt((400 * laps) / 100, 1) + ' 公里'],
        '1 圈 ＝ 70 × 22/7 + 90 × 2 = 220 + 180 = 400 米；' + laps + ' 圈 ＝ ' + (400 * laps) + ' 米 ＝ ' + totalKm + ' 公里（小心米化公里 ÷ 1000！）。',
        { mode: 'word', trap: '跑道多圈＋米化公里單位陷阱' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, '一個圖案由上方 1 個直徑 ' + D + ' cm 的大半圓弧，及下方 2 個直徑各 ' + (D / 2) + ' cm 的小半圓弧圍成（沒有直線邊）。這個圖案的周界是多少 cm？（取 π = 22/7）',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        '大半圓弧 ＝ ' + (ans / 2) + ' cm；兩個小半圓弧合起來剛好等於 1 個直徑 ' + (D / 2) + ' cm 的圓周 ＝ ' + (ans / 2) + ' cm；總周界 ＝ ' + ans + ' cm！',
        { mode: 'mc', trap: '大半圓弧 ＋ 兩小半圓弧（無直徑邊）' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, '從一個【直徑】為 ' + d + ' cm 的圓形薄餅中切出一個圓心角 90° 的扇形，這塊扇形的周界是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        '審題給的是直徑 ' + d + ' cm（半徑 ' + r + ' cm）：弧長 ＝ ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm，加上兩條半徑（共 ' + d + ' cm）＝ ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: '給直徑求 90° 扇形周界' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, '計算一個由長方形和左右兩個半圓組成的標準跑道【外周界】時，以下哪條算式正確？（設直道長 L，半圓直徑 D）',
        'π × D ＋ 2 × L',
        ['π × D ＋ 2 × L ＋ 2 × D', 'π × D ＋ L', '2 × π × D ＋ 2 × L'],
        '跑道內部的兩條直徑在圖形裡面，不屬於外周界，因此只需計「1 個完整圓周（πD）＋ 2 條直道（2L）」。',
        { mode: 'mc', trap: '外周界不可重複計入內部接縫' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, '一個「四分一圓環」形狀的紙扇面，大圓半徑是 14 cm，小圓半徑是 7 cm，求這個紙扇面的周界。（取 π = 22/7）',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        '外弧長 ＝ 2×14×22/7÷4 = 22 cm；內弧長 ＝ 2×7×22/7÷4 = 11 cm；左右兩條直邊各長 (14 − 7) = 7 cm，合共 22 + 11 + 7×2 = ' + ans + ' cm！',
        { mode: 'word', trap: '扇形圓環周界 = 外弧 + 內弧 + 2×環闊' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, '以一個邊長 ' + s + ' cm 的正方形的四條邊為直徑，分別向外畫出 4 個半圓，組成一朵四葉花圖案。求這朵四葉花的【外周界】。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        '外周界全由 4 個半圓弧組成（＝ 2 個完整圓周），正方形的四條邊在內部不計！周界 ＝ 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: '四葉花外周界 = 2 個圓周（不計內部正方形）' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, '如圖所示，圓的半徑是 ' + r + ' cm，求這個圓的面積。（取 π = 3.14）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        '圓面積 ＝ π × 半徑 × 半徑 ＝ 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²（切勿寫成 cm）。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, '如圖所示，圓的直徑是 ' + d + ' cm，求這個圓的面積。（取 π = 3.14）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        '先求半徑：' + d + ' ÷ 2 = ' + r + ' cm；面積 ＝ 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, '一個圓形水池的半徑是 ' + r + ' 米，它的水面面積是多少 m²？（取 π = 22/7）',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        '面積 ＝ 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, '如圖所示，半圓的半徑是 ' + r + ' cm，求這個半圓的面積。（取 π = ' + piLbl + '）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        '半圓面積 ＝ ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm²（面積不需加直徑！）。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, '如圖所示，求這個半徑 ' + r + ' cm 的四分一圓的面積。（取 π = ' + piLbl + '）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        '四分一圓面積 ＝ ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, '如圖所示，一個同心圓環的大圓半徑是 ' + R + ' cm，小圓半徑是 ' + r + ' cm，求塗色圓環的面積。（取 π = ' + piLbl + '）',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        '圓環面積 ＝ π × (R² − r²) ＝ ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm²（切勿誤算 π × (R − r)² = ' + H.fmt(wrongDiffSq) + '！）。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, '把一個半徑 ' + r + ' cm 的圓平均分成很多個相等小扇形，拼成一個近似長方形。這個近似長方形的「長」和「闊」分別接近甚麼？',
        '長 ＝ 圓周的一半（πr），闊 ＝ 半徑（r）',
        ['長 ＝ 整個圓周（2πr），闊 ＝ 半徑（r）', '長 ＝ 直徑（2r），闊 ＝ 半徑（r）', '長 ＝ 圓周的一半（πr），闊 ＝ 直徑（2r）'],
        '拼成長方形後，上下兩邊各由一半圓弧組成，故長 = πr，闊 = r，由此推導出圓面積 = πr × r = πr²。', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, '一個圓形花圃的圓周是 ' + H.fmt(c) + ' 米，它的面積是多少 m²？（取 π = ' + piLbl + '）',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        '步驟：(1) 半徑 ＝ ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' 米；(2) 面積 ＝ ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, '如圖所示，正方形邊長是 ' + s + ' cm，內接一個最大的圓。求灰色陰影部分的面積。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        '陰影面積 ＝ 正方形面積 − 圓面積 ＝ ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, '求一個半徑 ' + r + ' cm、圓心角 ' + deg + '° 的扇形面積。（取 π = 3.14）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        '扇形面積 ＝ 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, '如圖所示，運動場由中間長 ' + L + ' 米、闊 ' + d + ' 米的長方形和左右兩個半圓組成，求整個運動場的面積。（取 π = 22/7）',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        '兩端半圓拼成 1 個半徑 7 米的圓（154 m²）＋ 中間長方形（' + L + ' × 14 = ' + (L * d) + ' m²）＝ ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, '米') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, '一隻羊被一條長 ' + rope + ' 米的繩子綁在平坦大草地中央的木樁上，這隻羊最多能吃到多大面積的青草？（取 π = ' + piLbl + '）',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        '繩長 ' + rope + ' 米即圓的半徑：面積 ＝ ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, '若一個圓的直徑擴大為原來的 ' + k + ' 倍，它的【面積】會擴大為原來的多少倍？',
        (k * k) + ' 倍', [k + ' 倍', (k * 2) + ' 倍', (k * k * k) + ' 倍'],
        '面積與半徑（直徑）的平方成正比！擴大 ' + k + ' 倍時，面積擴大 ' + k + ' × ' + k + ' = ' + (k * k) + ' 倍（切勿與圓周混淆誤選 ' + k + ' 倍）。',
        { mode: 'mc', trap: '面積隨半徑平方變化（k² 倍）' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, '一個半徑 ' + r + ' 米的圓形水池四周鋪了一條闊 ' + road + ' 米的圓環小路，這條小路的面積是多少 m²？（取 π = ' + piLbl + '）',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        '先求外圓半徑 R ＝ ' + r + ' + ' + road + ' = ' + R + ' 米；小路面積 ＝ ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: '圓環外半徑 = 內半徑 + 路闊' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, '計算半徑為 ' + r + ' cm 的圓面積時，' + H.pick(H.NAMES) + '錯算成「3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + '」。正確答案比她多出多少 cm²？（取 π = 3.14）',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        '正確圓面積 ＝ 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm²，比誤算的圓周多出 ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: '區分 r²（面積）與 2r（圓周）' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, '把一個圓等分並拼成近似長方形後，發現這個近似長方形的周界比原來圓周【多了 ' + (2 * r) + ' cm】。原來這個圓的面積是多少 cm²？（取 π = 3.14）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        '拼成長方形後多出的兩條闊正好是「2 條半徑」！故 r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm，圓面積 ＝ 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: '拼長方形多出周界 = 2r 反推面積' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, '在一個直徑 ' + d + ' cm 的圓形內，畫一個【最大】的正方形（對角線即直徑），圓內正方形以外的餘下部分面積是多少 cm²？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        '圓面積 ＝ ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²；內接正方形可拆成兩個底 ' + d + '、高 ' + r + ' 的三角形，面積 ＝ ' + d + ' × ' + r + ' = ' + sqArea + ' cm²；餘下 ＝ ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: '圓內最大正方形面積 = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, '用三條長度完全相同的鐵線，分別圍成一個圓形、一個正方形和一個長方形，哪一個圖形的面積【最大】？',
        '圓形', ['正方形', '長方形', '三個圖形面積一樣大'],
        '等周界定理：周界相同時，邊數越多的正多邊形面積越大，圓形面積最大（圓 > 正方形 > 長方形）。',
        { mode: 'mc', trap: '等周界比面積（圓最大）' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, '在一個邊長 ' + r + ' cm 的正方形內，分別以對角兩個頂點為圓心、' + r + ' cm 為半徑各畫一個四分一圓，兩者重疊成一片「欖核形（葉片）」陰影。求葉片陰影面積。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        '呈分試經典重疊面積！重疊葉片 ＝ 2 個四分一圓面積 − 正方形面積 ＝ 半圓面積 − 正方形面積 ＝ ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: '重疊圖形葉片面積（半圓 − 正方形）' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, '一個正方形的面積是 ' + sq + ' cm²，若以這個正方形的邊長作為半徑畫一個圓，這個圓的面積是多少 cm²？（取 π = 3.14）',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        '高階整體代換思維：正方形面積 ＝ 邊長 × 邊長 ＝ r² ＝ ' + sq + ' cm²！無須求 r，直接代入圓面積 ＝ πr² ＝ 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²！',
        { mode: 'mc', trap: '整體代換 r² 求圓面積' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, '一輛巴士在高速公路行駛了 ' + d + ' 公里，用了 ' + t + ' 小時，巴士的平均速率是多少 km/h？',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        '速率 ＝ 距離 ÷ 時間 ＝ ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + '以 ' + v + ' m/s 的速率在田徑場跑步，跑了 ' + t + ' 秒，共跑了多少米？',
        d + ' 米', [(d + v) + ' 米', H.fmt(H.rd(t / v, 1)) + ' 米', (v + t) + ' 米'],
        '距離 ＝ 速率 × 時間 ＝ ' + v + ' × ' + t + ' = ' + d + ' 米。', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, '一艘渡輪以 ' + v + ' km/h 的速率航行 ' + H.fmt(d) + ' 公里，需要多少小時？',
        H.fmt(t) + ' 小時', [H.fmt(t + 1) + ' 小時', H.fmt(d * v) + ' 小時', H.fmt(H.rd(t / 2, 2)) + ' 小時'],
        '時間 ＝ 距離 ÷ 速率 ＝ ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' 小時。', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, '如圖所示為' + H.pick(H.NAMES) + '踩單車的行程圖，他在中途【休息（靜止）】了多少分鐘？',
        restMin + ' 分鐘', [Math.round(t1 * 60) + ' 分鐘', Math.round(t3 * 60) + ' 分鐘', '0 分鐘'],
        '行程圖中水平線段代表距離不變（靜止休息）：由 ' + t1 + ' 小時至 ' + t2 + ' 小時，共 ' + H.fmt(t2 - t1) + ' 小時 ＝ ' + restMin + ' 分鐘。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, '小時', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, '根據下方行程圖，求首 ' + t1 + ' 小時的平均速率是多少 km/h？',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        '首 ' + t1 + ' 小時走了 ' + d1 + ' km，速率 ＝ ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, '小時', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, '把速率 ' + ms + ' m/s 換算為 km/h：', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 小時 = 3600 秒、1 公里 = 1000 米：' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, '一列港鐵列車以 ' + kmh + ' km/h 的速率行駛，即每秒行駛多少米（m/s）？',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, '私家車以 ' + v + ' km/h 的速率行駛了 ' + mins + ' 分鐘，共行駛了多少公里？',
        d + ' 公里', [(v * mins) + ' 公里', (d * 2) + ' 公里', (v / mins) + ' 公里'],
        '先把 ' + mins + ' 分鐘化為小時：' + mins + '/60 = ' + H.frac(mins, 60) + ' 小時；距離 ＝ ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' 公里。', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, '甲、乙兩車分別從相距 ' + d + ' 公里的兩鎮同時出發相向而行，甲車速率 ' + v1 + ' km/h，乙車速率 ' + v2 + ' km/h，經過多少小時兩車相遇？',
        t + ' 小時', [(t + 1) + ' 小時', H.fmt(H.rd(d / v1, 1)) + ' 小時', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' 小時'],
        '相遇時間 ＝ 總距離 ÷ 速率之和 ＝ ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' 小時。', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, '貨車與私家車同時從同一車站同向出發，私家車速率 ' + v1 + ' km/h，貨車速率 ' + v2 + ' km/h，' + t + ' 小時後兩車相距多少公里？',
        gap + ' 公里', [((v1 + v2) * t) + ' 公里', (v1 - v2) + ' 公里', (gap + 10) + ' 公里'],
        '同向相距 ＝ (速率差) × 時間 ＝ (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' 公里。', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, '四位同學參加 100 米短跑決賽，成績如下，哪一位同學的速率【最快】？',
        '志豪：14.8 秒',
        ['小明：15.4 秒', '家朗：16.1 秒', '樂軒：15.05 秒'],
        '距離相同時，所用時間越短代表速率越快！14.8 秒最短，故志豪最快。', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, '旅遊巴於上午 9 時 15 分從學校出發，上午 10 時 45 分到達目的地，全程共行駛 ' + d + ' 公里，平均速率是多少 km/h？',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        '行車時間 ＝ 10:45 − 9:15 = 1 小時 30 分鐘 = 1.5 小時（切勿誤作 1.3 小時！）；速率 ＝ ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, '一輛汽車由甲地駛往相距 ' + pack.d + ' 公里的乙地，去程速率是 ' + pack.v1 + ' km/h，回程沿原路以 ' + pack.v2 + ' km/h 返回甲地。全程往返的平均速率是多少 km/h？',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        '全港小六必考陷阱！平均速率 ＝ 總距離 ÷ 總時間，絕不可直接把 (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '！總距離 = ' + (pack.d * 2) + ' km，總時間 = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' 小時，平均速率 = ' + pack.ans + ' km/h！',
        { mode: 'mc', trap: '往返平均速率 = 總距離 ÷ 總時間' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + '從家步行往相距 ' + d + ' 米的' + H.pick(H.PLACES) + '取書後隨即沿原路回家，【來回】共用 ' + tMin + ' 分鐘，平均每分鐘步行多少米？',
        ans + ' 米/分鐘', [(ans / 2) + ' 米/分鐘', (d * 2) + ' 米/分鐘', (ans + 20) + ' 米/分鐘'],
        '隱藏數量「來回」＝ 2 程！總距離 ＝ ' + d + ' × 2 = ' + (d * 2) + ' 米；速率 ＝ ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' 米/分鐘。',
        { mode: 'fill', trap: '隱藏數量：來回距離 × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, '根據下方行程圖（中途曾休息 1 小時），求【整個行程（由出發至到達）】的平均速率是多少 km/h？',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        '全程平均速率的分母必須包含休息時間！總距離 24 km ÷ 總用時 3 小時 ＝ 8 km/h（若扣走休息時間會誤得 12 km/h）。',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, '小時', 'km'), trap: '全程平均速率須計入休息時間' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, '一輛私家車以 ' + v + ' km/h 的速率行駛了 1 小時 15 分鐘，共行駛了多少公里？',
        H.fmt(d) + ' 公里', [H.fmt(H.rd(v * 1.15, 1)) + ' 公里', (v + 15) + ' 公里', H.fmt(v * 1.5) + ' 公里'],
        '時間 60 進制陷阱！1 小時 15 分鐘 ＝ 1 又 15/60 ＝ 1.25 小時（絕非 1.15 小時！）；距離 ＝ ' + v + ' × 1.25 = ' + H.fmt(d) + ' 公里。',
        { mode: 'fill', trap: '1 小時 15 分 = 1.25 小時（非 1.15）' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, '獵豹奔跑速率是 25 m/s，快艇航行速率是 72 km/h，哪一者的速率較快？相差多少 km/h？',
        '獵豹較快，快 18 km/h',
        ['快艇較快，快 47 km/h', '兩者一樣快', '獵豹較快，快 10 km/h'],
        '先統一為 km/h：獵豹 ＝ 25 × 3.6 = 90 km/h，快艇 ＝ 72 km/h，故獵豹較快 90 − 72 = 18 km/h。',
        { mode: 'mc', trap: 'km/h 與 m/s 單位混用比較' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, '貨車以 40 km/h 先出發 ' + H.fmt(leadH) + ' 小時後，私家車以 60 km/h 從同一地點沿同路追趕，私家車需要多少小時才追上貨車？',
        H.fmt(catchT) + ' 小時', [H.fmt(H.rd(gap / vFast, 1)) + ' 小時', H.fmt(catchT + leadH) + ' 小時', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' 小時'],
        '貨車先走了 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km；每小時拉近 (60 − 40) = 20 km；追及時間 ＝ ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' 小時。',
        { mode: 'word', trap: '追及問題 = 領先距離 ÷ 速率差' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, '一列長 ' + train + ' 米的火車以 ' + v + ' m/s 的速率完全駛過一條長 ' + bridge + ' 米的大橋（由車頭上橋至車尾離橋），共需多少秒？',
        t + ' 秒', [(bridge / v) + ' 秒', ((bridge - train) / v) + ' 秒', (t + 5) + ' 秒'],
        '火車過橋經典題：完全通過須走「橋長 ＋ 車長」＝ ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' 米；時間 ＝ ÷ ' + v + ' = ' + t + ' 秒。',
        { mode: 'word', trap: '火車過橋距離 = 橋長 + 車長' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, '甲、乙兩城相距 300 公里，兩車同時從兩城出發相向而行，2.5 小時後相遇。已知甲車平均速率是 ' + v1 + ' km/h，乙車的平均速率是多少 km/h？',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        '兩車速率之和 ＝ 300 ÷ 2.5 = 120 km/h；乙車速率 ＝ 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: '相遇問題逆求單車速率' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, '下列哪一個角屬於「反角」（reflex angle）？',
        ref + '°', ['90°', '135°', '180°'],
        '反角是大於 180° 而小於 360° 的角；180° 是平角、135° 是鈍角、90° 是直角。', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, '如圖所示，兩條射線之間的較小角是 ' + deg + '°，求外側反角 a 的度數：',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        '周角 ＝ 360°，反角 a ＝ 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, '如圖所示，直線上兩個相鄰角分別是 ' + deg + '° 和 a，求角 a 的度數：',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        '直線上的鄰角之和為平角 180°：a ＝ 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, '如圖所示，三條射線交於一點，已知其中兩個角為 ' + d1 + '° 和 ' + d2 + '°，求角 a 的度數：',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        '同頂點各角之和 ＝ 360°（周角）：a ＝ 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, '一個直角被一條射線分成兩個角，其中一個是 ' + d + '°，另一個角是多少度？',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        '直角 ＝ 90°，另一個角 ＝ 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, '下午 ' + hr + ' 時正，鐘面上時針與分針所夾的【較小角】是多少度？',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        '鐘面每大格 ＝ 360° ÷ 12 = 30°，' + hr + ' 時正夾 ' + Math.min(hr, 12 - hr) + ' 格 ＝ ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, '把下列各角由小至大排列（全對才給分）：平角、反角、鈍角、直角',
        '直角 < 鈍角 < 平角 < 反角',
        ['直角 < 平角 < 鈍角 < 反角', '鈍角 < 直角 < 平角 < 反角', '直角 < 鈍角 < 反角 < 平角'],
        '直角 = 90° < 鈍角 (90°–180°) < 平角 = 180° < 反角 (180°–360°)。', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, '一個三角形的其中兩個內角分別是 ' + a + '° 和 ' + b + '°，第三個內角是多少度？',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        '三角形內角和 ＝ 180°：180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, '一個等腰三角形的頂角是 ' + top + '°，它的每個底角是多少度？',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        '兩個底角相等：(180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, '一個四邊形的其中三個內角分別是 ' + a + '°、' + b + '° 和 ' + c + '°，第四個內角是多少度？',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        '四邊形內角和 ＝ 360°：360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? '平角（180°）' : (k === 3 ? '270°（反角）' : '周角（360°）');
      return H.mkQ(1, k + ' 個直角合起來等於多少度？', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        '每個直角 90°，' + k + ' × 90° = ' + (k * 90) + '°（' + nm + '）。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: '北方', deg: 135, dir: '順時針', ans: '東南方', w: ['東北方', '西南方', '東方'] },
        { from: '東方', deg: 225, dir: '順時針', ans: '西北方', w: ['西南方', '東北方', '西方'] },
        { from: '南方', deg: 135, dir: '逆時針', ans: '東北方', w: ['西北方', '東南方', '東方'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + '原本面向' + pack.from + '，' + pack.dir + '轉了 ' + pack.deg + '°（' + (pack.deg / 45) + ' 個八分之一周角）後，現在面向哪個方向？',
        pack.ans, pack.w, '每轉 45° 移 1 個八方向格，轉 ' + pack.deg + '° 即移 ' + (pack.deg / 45) + ' 格至' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + '用量角器量度一個明顯大於直角的【鈍角】，卻錯讀了另一圈刻度而寫下「' + wrong + '°」。這個角的正確度數應是多少？',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        '量角器內外圈互補（和為 180°）！既然圖形是鈍角，正確讀數 ＝ 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: '量角器內外圈刻度互補誤讀' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, '把角的一條邊對準量角器內圈的 ' + s + '° 刻度，另一條邊指向內圈的 ' + e + '° 刻度，這個角是多少度？',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        '沒有對準 0° 時不可直接讀 ' + e + '°！角的度數 ＝ ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: '量角器非零起點須相減' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, '上午 ' + hr + ' 時正，時針與分針所夾的【反角】是多少度？',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        '審題看清【反角】（>180°）！較小角 ＝ ' + hr + ' × 30° = ' + small + '°，反角 ＝ 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: '鐘面求「反角」而非較小角' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, '用普通半圓量角器量度一個反角時，先量得其內側較小角為 ' + small + '°，那麼該反角是多少度？',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        '正確量反角方法：360° − 較小角 ＝ 360° − ' + small + '° = ' + (360 - small) + '°（切勿誤加 180°！）。',
        { mode: 'fill', trap: '反角 = 360° − 較小角（非 180° + 較小角）' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3 時 30 分', ans: '75°', w: ['90°', '60°', '105°'], note: '3:30 時分針指 6 (180°)，時針在 3 與 4 正中間 (105°)，夾角 = 180° − 105° = 75°（絕非 90°！）' },
        { t: '2 時 30 分', ans: '105°', w: ['120°', '90°', '115°'], note: '2:30 時分針指 6 (180°)，時針在 2 與 3 正中間 (75°)，夾角 = 180° − 75° = 105°' },
        { t: '1 時 30 分', ans: '135°', w: ['150°', '120°', '145°'], note: '1:30 時分針指 6 (180°)，時針在 1 與 2 正中間 (45°)，夾角 = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, '鐘面顯示「' + pack.t + '」時，時針與分針之間的較小夾角是多少度？',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: '鐘面半時時針已移動 15°' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, '直線上三個相鄰角分別是 a、2a 和 ' + extra + '°，求角「2a」的度數：',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + '° = 180° 得 a = ' + a + '°；注意題目問 2a ＝ ' + (2 * a) + '°！',
        { mode: 'fill', trap: '平角方程＋問 2a 非 a' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, '兩條直線相交於一點，形成四個角。已知其中一個銳角是 ' + a + '°，那麼其相鄰鈍角與對頂角分別是多少度？',
        '相鄰鈍角 ' + (180 - a) + '°，對頂角 ' + a + '°',
        ['相鄰鈍角 ' + a + '°，對頂角 ' + (180 - a) + '°', '相鄰鈍角 ' + (90 + a) + '°，對頂角 ' + a + '°', '兩者皆為 ' + (180 - a) + '°'],
        '兩直線相交：對頂角相等（' + a + '°），相鄰兩角在同一直線上互補（180° − ' + a + '° = ' + (180 - a) + '°）。',
        { mode: 'mc', trap: '對頂角與鄰補角綜合' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, '把一張長方形紙條沿摺線向上對摺，摺線與底邊形成 ' + fold + '° 角，由於摺疊處兩層角完全相等，求餘下未覆蓋的平角部分是多少度？',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        '對摺使底邊形成兩個相同的 ' + fold + '° 角，餘下角 ＝ 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: '紙張摺疊隱藏等角（減 2 倍角）' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, '關於「圖形密鋪」（Tessellation）的定義，以下哪項最準確？',
        '用圖形鋪滿平面時，圖形之間沒有空隙，也沒有重疊',
        ['圖形之間可以有少量空隙，只要排列整齊', '圖形必須全部是正方形', '圖形可以互相重疊覆蓋'],
        '密鋪兩大基本條件：無縫隙（不留空位）且不重疊。', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['正五邊形', '正七邊形', '正八邊形', '正十邊形']);
      return H.mkQ(1, '下列哪一種正多邊形【不能】單獨密鋪平面？',
        bad, ['等邊三角形', '正方形', '正六邊形'],
        '只有內角能整除 360° 的正多邊形（等邊三角形 60°、正方形 90°、正六邊形 120°）才能單獨密鋪！', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, '用相同的多邊形進行密鋪時，在每個公共頂點處匯聚的所有內角之和必須等於多少度？',
        '360°', ['180°', '270°', '90°'],
        '公共頂點處要無縫、不重疊地圍滿一圈，內角總和必須剛好等於一個周角 360°。', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, '等邊三角形每個內角是 60°，用它密鋪平面時，每個公共頂點會匯聚多少個等邊三角形？',
        '6 個', ['3 個', '4 個', '5 個'],
        '360° ÷ 60° = 6 個。', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, '蜜蜂蜂巢由正六邊形密鋪而成，正六邊形每個內角是 120°，每個頂點由多少個正六邊形拼合？',
        '3 個', ['4 個', '6 個', '5 個'],
        '360° ÷ 120° = 3 個（3 × 120° = 360°）。', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, '下列關於三角形密鋪的說法，哪一項正確？',
        '任何形狀的三角形（包括不等邊三角形）都可以單獨密鋪',
        ['只有等邊三角形可以單獨密鋪', '只有直角三角形和等邊三角形可以密鋪', '鈍角三角形不能單獨密鋪'],
        '兩個相同的任意三角形倒轉拼合即成一個平行四邊形，而平行四邊形必可密鋪，故「任何三角形」皆可密鋪（內角和 180°×2 = 360°）！', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, '下列四種圖形中，哪一種【不能】單獨密鋪平面？',
        '圓形', ['不規則凸四邊形', '梯形', '平行四邊形'],
        '任何四邊形（內角和 360°）均可把四個不同角拼於一點密鋪；圓形邊緣是曲線，相切必留空隙，無法密鋪。', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, '正五邊形每個內角是 108°。把 3 個正五邊形拼在同一個頂點，會留下一道多少度的空隙？',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°，與周角 360° 相差 360° − 324° = 36°（放第 4 個又會超逾 360° 重疊），故無法單獨密鋪！', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, '把 2 個正方形（每個角 90°）和若干個等邊三角形（每個角 60°）拼在同一個頂點進行組合密鋪，該頂點需要多少個等邊三角形？',
        '3 個', ['2 個', '4 個', '1 個'],
        '2 × 90° = 180°，餘下 360° − 180° = 180°，180° ÷ 60° = 3 個等邊三角形。', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, '正八邊形每個內角是 135°。在商場地磚的組合密鋪中，每個頂點有 2 個正八邊形和 1 個正多邊形，該正多邊形是甚麼形狀？',
        '正方形（內角 90°）', ['等邊三角形（內角 60°）', '正五邊形（內角 108°）', '正六邊形（內角 120°）'],
        '360° − 2 × 135° = 360° − 270° = 90°，90° 對應正方形！', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, '在一個組合密鋪的頂點處，已經放了 2 個正六邊形（每個內角 120°），還需放入多少個等邊三角形（每個內角 60°）才能填滿 360°？',
        '2 個', ['1 個', '3 個', '4 個'],
        '360° − 2 × 120° = 120°，120° ÷ 60° = 2 個等邊三角形。', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, '從一個正方形的左邊剪下一塊彎曲圖案，【平移】貼到它的右邊形成新圖形。這個新圖形能否單獨密鋪平面？',
        '可以，因為左右凹凸邊剛好互相吻合無縫拼合',
        ['不可以，因為它不再是正多邊形', '不可以，因為曲線絕對不能密鋪', '只能與三角形一起組合密鋪'],
        '透過平移割補法製成的圖形，面積與拼合週期完全保留，左右凹凸完全互補，可以單獨密鋪（艾雪鑲嵌藝術原理）。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, '老師派給同學四組地磚：甲（菱形）、乙（直角梯形）、丙（不等邊三角形）、丁（正五邊形）。以上共有【多少組】可以單獨密鋪平面？',
        '3 組（甲、乙、丙）', ['1 組（只有甲）', '2 組（甲、乙）', '4 組（全部皆可）'],
        '任何三角形及任何四邊形（包括菱形、梯形）均可單獨密鋪！只有正五邊形（108° 不能整除 360°）不可，故共 3 組。',
        { mode: 'mc', trap: '任意三角形與四邊形皆可密鋪' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, '正十二邊形每個內角為 150°。若把 2 個正十二邊形拼在同一頂點，再補上 1 個正多邊形剛好密鋪，這個正多邊形是？',
        '等邊三角形（60°）', ['正方形（90°）', '正六邊形（120°）', '無法密鋪'],
        '360° − 2 × 150° = 60°，剛好放 1 個等邊三角形！',
        { mode: 'mc', trap: '150° × 2 + 60° = 360° 組合密鋪' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, '以下哪一句關於密鋪的判斷是【錯誤】的？',
        '只有邊長全部相等的正多邊形才能單獨密鋪平面',
        ['正六邊形與等邊三角形可以組合密鋪', '把長方形對角線剪開得到的直角三角形可以密鋪', '圓形無法在平面上無縫密鋪'],
        '審題找【錯誤】選項！長方形、平行四邊形、任意梯形與任意三角形都不是正多邊形，但全部都能單獨密鋪！',
        { mode: 'mc', trap: '否定審題「哪項錯誤」' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, '走廊長 ' + (L / 100) + ' 米、闊 ' + (W / 100) + ' 米，用邊長 ' + s + ' cm 的正方形地磚密鋪整個地面，共需地磚多少塊？',
        cnt + ' 塊', [((L * W) / s) + ' 塊', (cnt / 10) + ' 塊', (cnt * 10) + ' 塊'],
        '先化米為厘米：長 ' + L + ' cm ÷ 30 = ' + (L / s) + ' 塊，闊 ' + W + ' cm ÷ 30 = ' + (W / s) + ' 塊，共 ' + cnt + ' 塊（小心米/厘米單位混用！）。',
        { mode: 'word', trap: '密鋪地磚＋米與厘米單位換算' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, '某款彩色地磚在每個頂點由 1 個正六邊形（120°）、2 個正方形（各 90°）和 1 個未知正多邊形無縫拼成，這個未知正多邊形的每個內角是多少度？',
        '60°（等邊三角形）', ['90°（正方形）', '120°（正六邊形）', '45°'],
        '360° − 120° − 90° × 2 = 60°，是等邊三角形！',
        { mode: 'fill', trap: '三形組合密鋪反推內角' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, '平行四邊形的內角分別為 ' + a + '° 和 ' + b + '°。用它密鋪時，每個頂點剛好由 2 個 ' + a + '° 角和多少個 ' + b + '° 角組成？',
        '2 個', ['1 個', '3 個', '4 個'],
        '2 × ' + a + '° + 2 × ' + b + '° = 2 × 180° = 360°，故需 2 個 ' + b + '° 角。',
        { mode: 'fill', trap: '平行四邊形鄰角互補拼 360°' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, '下列哪一組正多邊形在單一頂點【無法】剛好拼成 360° 密鋪？',
        '2 個正五邊形（108°）＋ 1 個正八邊形（135°）',
        ['1 個正六邊形（120°）＋ 4 個等邊三角形（60°）', '2 個正八邊形（135°）＋ 1 個正方形（90°）', '2 個正十二邊形（150°）＋ 1 個等邊三角形（60°）'],
        '逐項驗算內角和：2×108° + 135° = 351° ≠ 360°（差 9° 有空隙），其餘三項均剛好等於 360°！',
        { mode: 'mc', trap: '多組正多邊形內角和 360° 驗證' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, '一塊長 120 cm、闊 90 cm 的壁報板，用直角邊分別為 30 cm 和 15 cm 的全等直角三角形彩紙無縫密鋪，共需多少張三角形彩紙？',
        cnt + ' 張', [(cnt / 2) + ' 張', (cnt * 2) + ' 張', '24 張'],
        '2 張直角三角形拼成 1 個 30 cm × 15 cm 的長方形（450 cm²）；總面積 10800 ÷ 225 = ' + cnt + ' 張。',
        { mode: 'word', trap: '直角三角形兩兩拼矩形密鋪計數' });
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
  var B = root.LM_MATH_BANKS;
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, '把一個圓柱體【平行於底面】橫切一刀，切出來的截面是甚麼形狀？',
        '與底面大小相同的圓形', ['長方形', '橢圓形', '三角形'],
        '柱體平行底面橫切時，截面形狀與大小必定與底面完全相同（圓形）。', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, '把一個圓柱體【垂直於底面】直切一刀，所得的截面是甚麼形狀？',
        '長方形（或正方形）', ['圓形', '三角形', '梯形'],
        '垂直於圓柱底面直切，截面是一組對邊相等、四角成直角的長方形（若高與弦長相等則為正方形）。', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['三角柱', '三角形'], ['五角柱', '五邊形'], ['六角柱', '六邊形']]);
      return H.mkQ(1, '把一個' + p[0] + '平行於底面橫切，所得截面的形狀與大小是？',
        '與底面大小相同的' + p[1], ['比底面小的' + p[1], '長方形', '圓形'],
        '角柱上下粗細一致，平行底面橫切必得與底面全等的' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['圓錐體', '圓形'], ['四角錐', '四邊形'], ['三角錐', '三角形']]);
      return H.mkQ(1, '把一個' + p[0] + '平行於底面橫切，所得截面是甚麼形狀？大小與底面比較如何？',
        '形狀與底面相同的' + p[1] + '，但面積比底面小',
        ['與底面大小完全相同的' + p[1], '比底面大的' + p[1], '長方形'],
        '錐體向上收窄，平行底面橫切形狀相同，但越接近頂點截面越小！', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, '無論從任何角度平直切開一個實心球體，所得截面必定是甚麼形狀？',
        '圓形', ['橢圓形', '半圓形', '三角形'],
        '球體任何平直截面均為圓形，其中經過球心的截面面積最大。', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, '如圖所示為一個圓柱體的展開圖，側面展開後長方形的「長」等於圓柱底面的甚麼？',
        '底面的圓周', ['底面的直徑', '底面的半徑', '圓柱的高'],
        '捲起側面長方形時，長方形的長剛好包圍底面圓形一圈，故等於底面圓周（πd）。',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, '如圖所示，圓柱底面直徑 ' + d + ' cm，高 ' + h + ' cm。把側面沿高剪開攤平，這個長方形的長是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        '側面長方形的長 ＝ 底面圓周 ＝ ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, '一個圓柱形汽水罐底面直徑 ' + d + ' cm、高 ' + h + ' cm，側面貼滿一圈商標紙（不重疊），商標紙的面積是多少 cm²？（取 π = ' + piLbl + '）',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        '側面積 ＝ 底面圓周 × 高 ＝ ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, '把一個直立圓錐體從頂點垂直向下切至底面圓心，所得的截面是甚麼圖形？',
        '等腰三角形', ['圓形', '長方形', '梯形'],
        '經過頂點垂直縱切圓錐，左右兩斜邊等長，底邊為直徑，必得等腰三角形。', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, '一個圓柱體底面直徑是 ' + d + ' cm，它的側面展開後剛好是一個【正方形】，這個圓柱體的高是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        '側面展開為正方形即「高 ＝ 底面圓周」＝ ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, '把一個圓錐體剪開攤平後，它的展開圖由哪兩個平面圖形組成？',
        '1 個扇形和 1 個圓形', ['1 個三角形和 1 個圓形', '1 個長方形和 2 個圓形', '2 個扇形'],
        '圓錐的曲面側面展開是扇形，底面是圓形。', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, '把下列哪一個立體圖形平行於底面橫切在不同高度，每次得到的截面都【大小完全一樣】？',
        '六角柱', ['四角錐', '圓錐體', '球體'],
        '所有柱體（角柱、圓柱）上下均勻，平行底面切任何高度皆全等；錐體與球體則會改變大小。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, '把一條圓柱形火腿【斜切】一刀（不平行於底面，亦未切到上下底），切出來的截面是甚麼形狀？',
        '橢圓形', ['圓形', '長方形', '梯形'],
        '高頻辨析陷阱：平行底面切圓柱才得圓形，斜切圓柱必得橢圓形！',
        { mode: 'mc', trap: '斜切圓柱得橢圓形（非圓形）' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, '用一刀平直切開一個正方體，【不可能】切出下列哪一種截面形狀？',
        '圓形（或七邊形）', ['等邊三角形', '長方形', '六邊形'],
        '正方體只有 6 個平面，一刀最多同時切過 6 個面（最多六邊形），且全為直邊，絕對切不出圓形或七邊形！',
        { mode: 'mc', trap: '正方體截面邊數上限為 6 且必為直邊' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, '要用一張長方形卡紙和兩個圓片拼成一個圓柱體（無重疊無空隙），若圓片直徑是 10 cm，長方形卡紙的邊長應選哪一張？（取 π = 3.14）',
        '長 31.4 cm × 闊 15 cm',
        ['長 10 cm × 闊 15 cm', '長 20 cm × 闊 10 cm', '長 78.5 cm × 闊 10 cm'],
        '長方形必須有一邊剛好等於圓周 10 × 3.14 = 31.4 cm（78.5 是面積陷阱，10 是直徑陷阱！）。',
        { mode: 'mc', trap: '圓柱展開圖驗證：長 = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, '把一條長 ' + L + ' cm、闊 ' + w + ' cm、高 ' + h + ' cm 的長方體木條，垂直於長度方向橫鋸成 2 段，總表面積【增加了】多少 cm²？',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        '每鋸一刀會多出「2 個新截面」！截面面積 = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm²，增加 2 × ' + (w * h) + ' = ' + inc + ' cm²（長 ' + L + ' cm 是多餘干擾資訊）。',
        { mode: 'fill', trap: '切一刀增加 2 個截面面積' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, '把一條底面半徑 7 cm 的圓柱形原木橫鋸成【3 段】小圓柱，總表面積比原來增加了多少 cm²？（取 π = 22/7）',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        '雙陷阱！鋸成 3 段需要鋸「2 刀」，每刀多 2 個圓面，共多出 4 個底面：4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²！',
        { mode: 'word', trap: '鋸成 3 段 = 2 刀 = 增加 4 個截面' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, '一個圓柱形蛋糕的底面半徑是 10 cm、高 12 cm。如果垂直於底面經過圓心直切一刀，切面（長方形）的面積是多少 cm²？',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        '審題陷阱！經過圓心直切，長方形的闊是「直徑」20 cm（不是半徑 10 cm！），高 12 cm，截面面積 = 20 × 12 = 240 cm²！',
        { mode: 'fill', trap: '過圓心直切圓柱截面闊 = 直徑（2r）' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, '如圖所示，一個有蓋圓柱形鐵罐的底面直徑是 14 cm、高 ' + h + ' cm，製作這個鐵罐共需鐵皮多少 cm²？（取 π = 22/7）',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        '側面積 ＝ 14 × 22/7 × ' + h + ' = ' + side + ' cm²；上下兩底 ＝ 2 × (22/7 × 7²) = 308 cm²；總表面積 ＝ ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: '圓柱總表面積 = 側面積 + 2 底面積' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + '用卡紙製作一個【無蓋】圓柱形筆筒，底面直徑 10 cm、高 ' + h + ' cm，至少需要卡紙多少 cm²？（取 π = 3.14）',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '「無蓋」只計 1 個底面！側面積 ＝ 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm²，加 1 個底面 78.5 cm² ＝ ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: '無蓋圓柱只加 1 個底面積' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, '正方形繞中心旋轉一周（360°）過程中，與原圖形重合多少次（即幾折旋轉對稱）？',
        '4 折', ['2 折', '1 折', '8 折'],
        '正方形每旋轉 90° 即與原圖重合一次：360° ÷ 90° = 4 折旋轉對稱。', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, '一個長和闊不相等的長方形，共有多少條對稱軸？是幾折旋轉對稱圖形？',
        '2 條對稱軸，2 折旋轉對稱',
        ['4 條對稱軸，4 折旋轉對稱', '2 條對稱軸，4 折旋轉對稱', '4 條對稱軸，2 折旋轉對稱'],
        '長方形（非正方形）對角線不是對稱軸！只有 2 條對稱軸，每轉 180° 重合，屬 2 折旋轉對稱。', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['等邊三角形', 3], ['正五邊形', 5], ['正六邊形', 6], ['正八邊形', 8]]);
      return H.mkQ(1, p[0] + '是幾折旋轉對稱圖形？它有多少條對稱軸？',
        p[1] + ' 折旋轉對稱，' + p[1] + ' 條對稱軸',
        [p[1] + ' 折旋轉對稱，' + (p[1] * 2) + ' 條對稱軸', '2 折旋轉對稱，' + p[1] + ' 條對稱軸', '1 折，' + p[1] + ' 條對稱軸'],
        '正 n 邊形必有 n 條對稱軸，且為 n 折旋轉對稱（最小旋轉角 = 360° ÷ n）。', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, '一個 ' + n + ' 折旋轉對稱圖形，繞旋轉中心最少順時針旋轉多少度便會首次與原圖重合？',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        '最小重合角 ＝ 360° ÷ 折數 ＝ 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, '一朵風車圖案繞中心每順時針旋轉 ' + ang + '° 就會與原本樣子完全重合，它是幾折旋轉對稱圖形？',
        fold + ' 折', [(180 / ang) + ' 折', (fold * 2) + ' 折', ang + ' 折'],
        '折數 ＝ 360° ÷ ' + ang + '° = ' + fold + ' 折。', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, '關於一個四個角不是直角的「菱形」，它的對稱性質是？',
        '2 條對稱軸，2 折旋轉對稱',
        ['4 條對稱軸，4 折旋轉對稱', '0 條對稱軸，2 折旋轉對稱', '2 條對稱軸，沒有旋轉對稱'],
        '菱形的兩條對角線即其 2 條對稱軸，旋轉 180° 後重合，故為 2 折旋轉對稱。', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, '下列哪一個大楷英文字母【同時】是軸對稱圖形和旋轉對稱圖形？',
        good, ['A', 'M', 'S'],
        'A、M 只有軸對稱；S 只有 2 折旋轉對稱；' + good + ' 同時具備軸對稱及 2 折（O 為無數折）旋轉對稱。', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, '下列哪一個大楷英文字母【有旋轉對稱，但沒有對稱軸】？',
        good, ['H', 'T', 'B'],
        good + ' 旋轉 180° 後與原字重合（2 折旋轉對稱），但無論怎樣對摺兩邊都不會完全重合（0 條對稱軸）！', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, '關於「等腰梯形」的對稱性質，下列哪項正確？',
        '有 1 條對稱軸，不是旋轉對稱圖形',
        ['有 2 條對稱軸，2 折旋轉對稱', '沒有對稱軸，2 折旋轉對稱', '有 1 條對稱軸，2 折旋轉對稱'],
        '等腰梯形沿上下底中點連線對摺重合（1 條對稱軸），但旋轉 180° 會上下倒轉，不屬旋轉對稱。', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, '圓形有多少條對稱軸？',
        '無數條', ['4 條', '2 條', '360 條'],
        '任何經過圓心的直線都是圓的對稱軸，共有無數條。', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['等腰三角形（非等邊）', '半圓', '等腰梯形', '正五角星切去一角']);
      return H.mkQ(1, '下列哪一個平面圖形【不是】旋轉對稱圖形？',
        bad, ['平行四邊形', '正六邊形', '長方形'],
        bad + ' 必須轉足 360° 才首次與原圖重合（只有 1 次），按定義不屬於旋轉對稱圖形。', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, '香港特別行政區區徽的洋紫荊圖案由 5 片形狀大小完全相同、順時針排佈的花瓣組成，它是幾折旋轉對稱圖形？有沒有對稱軸？',
        '5 折旋轉對稱，0 條對稱軸',
        ['5 折旋轉對稱，5 條對稱軸', '1 折，5 條對稱軸', '10 折旋轉對稱，5 條對稱軸'],
        '5 片同方向彎曲花瓣每轉 72° 重合一次（5 折），因花瓣朝同一方向彎曲，對摺無法重合（0 條對稱軸）！', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, '一個四條邊不等長、四角不是直角的普通「平行四邊形」，它的對稱軸數目和旋轉對稱折數分別是？',
        '0 條對稱軸，2 折旋轉對稱',
        ['2 條對稱軸，2 折旋轉對稱', '2 條對稱軸，沒有旋轉對稱', '0 條對稱軸，沒有旋轉對稱'],
        '全港最高失分幾何陷阱！普通平行四邊形「完全沒有對稱軸」（對摺不能重合），但旋轉 180° 後會重合（2 折旋轉對稱）！',
        { mode: 'mc', trap: '平行四邊形：0 軸對稱、2 折旋轉對稱' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + '說：「任何圖形轉一圈 360° 都會回到原位，所以所有圖形都是旋轉對稱圖形。」她的說法正確嗎？',
        '不正確，旋轉對稱圖形在轉動一周內必須重合【至少 2 次】',
        ['正確，每個圖形最少都是 1 折旋轉對稱', '不正確，必須有對稱軸才算旋轉對稱', '正確，只要面積不變就是旋轉對稱'],
        '數學定義：圖形繞固定點旋轉一周（360°）內與原圖重合【2 次或以上】才稱為旋轉對稱圖形。',
        { mode: 'mc', trap: '旋轉對稱定義：一周內重合 >= 2 次' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, '長 10 cm、闊 6 cm 的長方形沿著其中一條對角線對摺，左右兩部分能否完全重合？這條對角線是不是對稱軸？',
        '不能完全重合，對角線【不是】長方形的對稱軸',
        ['可以完全重合，因為兩個三角形全等', '可以完全重合，長方形有 4 條對稱軸', '不能重合，因為長方形沒有對稱軸'],
        '雖然對角線把長方形分成兩個全等三角形，但對摺時頂點會錯開而不重合！只有正方形的對角線才是對稱軸。',
        { mode: 'mc', trap: '長方形對角線非對稱軸' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, '下列關於香港小學四邊形分類與對稱性的說法，哪一項是【正確】的？',
        '所有正方形都是特殊的長方形和菱形，也是 4 折旋轉對稱圖形',
        ['所有平行四邊形都沒有對稱軸', '所有等腰三角形都只有 1 條對稱軸', '長方形不是平行四邊形'],
        '依香港集合包容定義：正方形屬平行四邊形（有 4 條對稱軸），等邊三角形屬等腰三角形（有 3 條對稱軸），故只有首項完全正確！',
        { mode: 'mc', trap: '香港幾何集合包容定義' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, '下列哪一組電子錶數字卡片倒轉 180° 後，讀起來仍然和原來完全一樣（具 2 折旋轉對稱）？',
        code, ['828', '151', '639'],
        '0、1、8 轉 180° 不變，6 與 9 轉 180° 互變，因此 ' + code + ' 倒轉 180° 後依然讀作 ' + code + '！',
        { mode: 'mc', trap: '180° 旋轉對稱數字辨析' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, '一個 4 格白底正方形（原本 4 折旋轉對稱），把對角的 2 個小格塗上黑色，其餘 2 格留白。塗色後的圖案變成幾折旋轉對稱？',
        '2 折', ['4 折', '沒有旋轉對稱', '3 折'],
        '對角 2 格塗黑後，轉 90° 黑白會互換不重合，要轉 180° 才重合，故由 4 折降為 2 折！',
        { mode: 'mc', trap: '塗色改變旋轉對稱折數' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, '一枚徽章的內圈是正方形（4 折旋轉對稱），外圈同心畫著正六邊形（6 折旋轉對稱）。整個徽章合起來是幾折旋轉對稱圖形？',
        '2 折', ['4 折', '6 折', '12 折'],
        '整個圖案要同時令內外兩層重合，折數為 4 和 6 的最大公因數 H.C.F.(4, 6) = 2 折（每轉 180° 同時重合）！',
        { mode: 'mc', trap: '雙層同心圖案折數 = H.C.F.' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, '在一個 3×3 九宮格中，已塗黑左上角 (第1行第1列) 和正上方 (第1行第2列) 共 2 格。最少要再塗黑多少格，才能使整張九宮格成為「2 折旋轉對稱」圖案？',
        '2 格（右下角及正下方）', ['1 格（中心格）', '3 格', '4 格'],
        '2 折旋轉對稱即每個黑格關於中心點 (2,2) 的 180° 對應格也必須塗黑：(1,1)→(3,3)、(1,2)→(3,2)，最少再塗 2 格！',
        { mode: 'mc', trap: '九宮格中心對稱配對' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + '四次數學小測的成績分別是 ' + a + ' 分、' + b + ' 分、' + c + ' 分和 ' + d + ' 分，他的平均分是多少？',
        avg + ' 分', [(avg + 2) + ' 分', (avg - 2) + ' 分', (a + b + c + d) + ' 分'],
        '平均數 ＝ 總和 ÷ 項數 ＝ (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' 分。', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, '某書店星期一至星期五分別售出兒童雜誌 ' + arr.join('、') + ' 本，這五天平均每天售出多少本？',
        H.fmt(ans) + ' 本', [base + ' 本', H.fmt(ans + 1) + ' 本', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' 本'],
        '總和 ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' 本。', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' 位同學的平均體重是 ' + avg + ' 公斤（或平均分 ' + avg + ' 分），這 ' + n + ' 位同學的總和是多少？',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        '總和 ＝ 平均數 × 項數 ＝ ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + '中、英、數、常四科測驗平均分是 ' + avg + ' 分，已知中文 ' + s1 + ' 分、英文 ' + s2 + ' 分、常識 ' + s3 + ' 分，數學科得多少分？',
        s4 + ' 分', [(s4 - 4) + ' 分', (s4 + 4) + ' 分', avg + ' 分'],
        '四科總分 ＝ ' + avg + ' × 4 = ' + (avg * 4) + ' 分；數學 ＝ ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' 分。', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + '前 3 次默書平均分是 ' + curAvg + ' 分，他希望 4 次默書的總平均分提高至 ' + targetAvg + ' 分，第 4 次默書必須取得多少分？',
        need + ' 分', [(targetAvg + 3) + ' 分', (need - 3) + ' 分', (targetAvg * 2 - curAvg) + ' 分'],
        '4 次目標總分 ＝ ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '；第 4 次須得 ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' 分。', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, '甲組 3 名同學平均捐款 80 元，乙組 2 名同學平均捐款 90 元，這 5 名同學合共平均每人捐款多少元？',
        ans + ' 元', ['85 元', '82 元', '86 元'],
        '總捐款 ＝ 3 × 80 + 2 × 90 = 420 元；整體平均 ＝ 420 ÷ 5 = 84 元（切勿把 (80+90)÷2 = 85 元！）。', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, '五位同學的身高分別介乎 138 cm 至 156 cm 之間，他們的平均身高【可能是】下列哪一個數值？',
        '147 cm', ['135 cm', '158 cm', '138 cm 以下'],
        '平均數必定介乎該組數據的最小值與最大值之間（138 cm 至 156 cm 之間）。', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + '在【一星期】內共花了交通費 ' + tot + ' 元，平均每天花交通費多少元？',
        avg + ' 元', [H.fmt(H.rd(tot / 5, 1)) + ' 元', (avg + 5) + ' 元', (avg - 5) + ' 元'],
        '隱藏數量「一星期 = 7 天」：' + tot + ' ÷ 7 = ' + avg + ' 元（切勿誤除 5 天）。', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, '4 個數的平均數是 ' + avg + '，再加入一個數 ' + add + ' 後，這 5 個數的新平均數是多少？',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        '新總和 ＝ ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '；新平均 ＝ ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, '5 位評判給表演的平均分是 82 分。如果刪去最高分 98 分，餘下 4 位評判的平均分是多少？',
        newAvg + ' 分', ['80 分', '79 分', '86 分'],
        '5 位總分 410 − 98 = 312 分；餘下 4 位平均 ＝ 312 ÷ 4 = 78 分。', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, '甲籃有 ' + b + ' 個蘋果，乙籃有 ' + a + ' 個蘋果，從甲籃移多少個蘋果到乙籃，兩籃的蘋果數量才會剛好相等（等於平均數）？',
        '4 個', ['8 個', '2 個', '6 個'],
        '相差 8 個，把相差的一半（8 ÷ 2 = 4 個）移過去，兩籃皆為 ' + (a + 4) + ' 個！', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, '三瓶果汁的容量分別是 1.4 升、1.8 升和 2.2 升，平均每瓶果汁有多少升？',
        '1.8 升', ['1.6 升', '2.0 升', '5.4 升'],
        '(1.4 + 1.8 + 2.2) ÷ 3 = 5.4 ÷ 3 = 1.8 升。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「含 0 分」必須計入分母！（全港第一平均數陷阱！）
      var n1 = H.pick([12, 16, 20]), n2 = H.pick([18, 22, 26]), n3 = H.pick([20, 24, 28]);
      var sum = n1 + n2 + n3;
      while (sum % 4 !== 0) { n3 += 1; sum = n1 + n2 + n3; }
      var ans = sum / 4;
      var wrong = H.fmt(H.rd(sum / 3, 1));
      return H.mkQ(2, H.pick(H.NAMES) + '在星期一至星期四的跳繩次數紀錄為：' + n1 + ' 次、0 次（休息）、' + n2 + ' 次、' + n3 + ' 次。這【四天】平均每天跳繩多少次？',
        ans + ' 次', [wrong + ' 次', (ans + 4) + ' 次', sum + ' 次'],
        '香港呈分試頭號陷阱！「0」是有效數據，分母必須除以 4（四天）而非 3！(' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' 次。',
        { mode: 'mc', trap: '平均數含「0」必須計入分母' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, '一組 4 名同學參加測驗，其中 1 人請病假【沒有參加】，其餘 3 人的成績是 80 分、86 分和 92 分。有參加測驗的同學平均分是多少？',
        '86 分', ['64.5 分', '84 分', '88 分'],
        '病假沒有參加不計入分母！只除以有參加的 3 人：(80 + 86 + 92) ÷ 3 = 86 分（區分「0 分」與「缺席沒有數據」）。',
        { mode: 'mc', trap: '區分「缺席無數據」與「0 分」' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, '六年級有男生 20 人（數學平均 75 分）及女生 30 人（數學平均 85 分），全級學生的數學平均分是多少？',
        ans + ' 分', ['80 分', '82 分', '79 分'],
        '人數不等絕不可算 (75+85)÷2 = 80！總分 ＝ 20×75 + 30×85 = 4050 分，全級平均 ＝ 4050 ÷ 50 = 81 分。',
        { mode: 'word', trap: '加權平均數不可直接取兩平均之中間值' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + '和 3 位朋友合資 ' + sum + ' 元買生日禮物，平均每人須付多少元？',
        avg + ' 元', [H.fmt(H.rd(sum / 3, 1)) + ' 元', (avg - 4) + ' 元', (avg + 6) + ' 元'],
        '隱藏人數陷阱：' + nm + '和 3 位朋友共有 4 人！平均每人 ＝ ' + sum + ' ÷ 4 = ' + avg + ' 元（切勿誤除 3）。',
        { mode: 'fill', trap: '隱藏人數：主角和 N 位朋友 = N+1 人' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, '老師計算 5 位同學的平均分得 78 分，複查時發現把其中一人的 89 分誤抄成 74 分。修正後這 5 人的正確平均分是多少？',
        '81 分', ['75 分', '93 分', '80 分'],
        '少計了 89 − 74 = 15 分，平分給 5 人每人加 15 ÷ 5 = 3 分；正確平均 ＝ 78 + 3 = 81 分！',
        { mode: 'word', trap: '抄錯數據修正平均數' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, '四個數的平均數是 24，已知其中兩個數是 18 和 22，餘下兩個數相等，這兩個相等的數各是多少？',
        '28', ['56', '24', '26'],
        '四數總和 ＝ 24 × 4 = 96；餘下兩數之和 ＝ 96 − 18 − 22 = 56；每個數 ＝ 56 ÷ 2 = 28。',
        { mode: 'fill', trap: '反求兩個相等未知數' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, '朗誦比賽有 5 位評判，打分分別為 94、88、86、84、72 分。按賽例須先去掉 1 個最高分和 1 個最低分再計最後平均分，選手的最後得分是多少？',
        trimAvg + ' 分', ['84.8 分', '85 分', '87 分'],
        '去掉最高 94 及最低 72，餘下 3 個分數：(88 + 86 + 84) ÷ 3 = 86 分（注意分母變為 3）。',
        { mode: 'word', trap: '去頭尾極值後分母減 2' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, '有 5 個數的平均數是 ' + mid + '，其中前 3 個數的平均數是 ' + (mid - 4) + '，後 3 個數的平均數是 ' + (mid + 4) + '。最中間（第 3 個）的數是多少？',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        '名校高階思維題：前 3 數總和（' + sumF3 + '）＋ 後 3 數總和（' + sumL3 + '）剛好把中間數多算了一次！中間數 ＝ ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: '重疊項逆推（前3總 + 後3總 − 5數總）' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['1月', '2月', '3月', '4月', '5月'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, '根據下方折線圖，哪一個月的銷量【最高】？共售出多少件？',
        '4月，50 件', ['5月，40 件', '2月，35 件', '4月，45 件'],
        '折線圖最高點位於 4 月，對應縱軸數值為 50 件。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '銷量(件)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['星期一', '星期二', '星期三', '星期四', '星期五'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, '下方折線圖記錄了某星期五天的氣溫，哪一天的氣溫【最低】？',
        '星期三（18°C）', ['星期二（22°C）', '星期四（24°C）', '星期五（28°C）'],
        '最低節點在星期三，氣溫 18°C。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '氣溫(°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['3月', '4月', '5月', '6月', '7月'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, '根據下方折線圖，6 月的借書量比 3 月【多了】多少本？',
        (v2 - v1) + ' 本', [v2 + ' 本', (v2 + v1) + ' 本', (v2 - v1 - 5) + ' 本'],
        '6 月 ' + v2 + ' 本 − 3 月 ' + v1 + ' 本 ＝ 多了 ' + (v2 - v1) + ' 本。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '借書量(本)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9時', '10時', '11時', '12時', '13時'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, '根據下方商場人流折線圖，哪一個時段的人流【上升得最快】（線段最陡峭）？',
        '10時至 11時', ['9時至 10時', '11時至 12時', '12時至 13時'],
        '10時至 11時由 15 急升至 45（上升 30），線段斜率最陡峭！',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '人數(百人)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['7月', '8月', '9月', '10月', '11月'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, '根據下方雪糕銷量折線圖，哪兩個相鄰月份之間的銷量【下跌最多】？',
        '8月至 9月', ['7月至 8月', '9月至 10月', '10月至 11月'],
        '8月至 9月由 50 急跌至 20（跌 30），跌幅最大。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '銷量(箱)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['第1週', '第2週', '第3週', '第4週', '第5週'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, '根據下方植物高度折線圖，哪段期間植物的高度【保持不變】？',
        '第2週至第3週', ['第1週至第2週', '第3週至第4週', '第4週至第5週'],
        '折線圖中的水平線段表示數值沒有變化（第 2 週與第 3 週均為 30 cm）。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '高度(cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['1月', '2月', '3月', '4月', '5月'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, '根據下方折線圖，1 月至 5 月合共售出雨傘多少把？',
        '100 把', ['90 把', '110 把', '20 把'],
        '總和 ＝ 10 + 20 + 15 + 25 + 30 = 100 把。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '銷量(把)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['1月', '2月', '3月', '4月', '5月'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, '根據下方折線圖，這 5 個月平均每月的銷量是多少件？',
        '20 件', ['100 件', '22 件', '18 件'],
        '總和 12 + 18 + 20 + 24 + 26 = 100 件；平均 ＝ 100 ÷ 5 = 20 件。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '銷量(件)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, '觀察下方電子書借閱量折線圖，2021 至 2025 年的整體變化趨勢是？',
        '持續上升', ['持續下降', '先升後跌', '保持不變'],
        '數值逐年遞增（15→25→35→42→55），呈明顯持續上升趨勢。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '借閱(千本)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['8時', '10時', '12時', '14時'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, '根據下方氣溫折線圖，估計上午「9 時」（8 時與 10 時正中間）的氣溫大約是多少 °C？',
        '25°C', ['20°C', '30°C', '22°C'],
        '8 時為 20°C、10 時為 30°C，線段正中間（9 時）估計約為 (20 + 30) ÷ 2 = 25°C。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '氣溫(°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['一', '二', '三', '四', '五'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, '根據下方折線圖，這五天中最高與最低紀錄相差多少？',
        '36', ['54', '18', '24'],
        '最高 54 − 最低 18 ＝ 相差 36。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '人數', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, '折線圖最適合用來顯示哪一類統計數據？',
        '數據隨時間先後變化的趨勢',
        ['各個部分佔整體的百分率', '不同班級喜歡的水果種類比較', '全校男女人數對比'],
        '折線圖的核心優勢是清晰呈現連續時間內的上升、下跌及變化速度（斜率）。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['1月', '2月', '3月', '4月'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, '根據下方折線圖，2 月的銷量比 1 月【增加了百分之幾】？',
        '25%', ['10%', '20%', '125%'],
        '增加百分率 ＝ (50 − 40) ÷ 40 × 100% = 25%（切勿誤答多了 10 件即 10%，亦勿用 50 作分母！）。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '銷量(件)', 60, 15), trap: '折線圖＋求增加百分率（以舊值作分母）' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['3月', '4月', '5月', '6月'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, '觀察下方展覽入場人數折線圖（注意縱軸單位為「千人」），5 月的入場人數是多少人？',
        '25000 人', ['25 人', '2500 人', '250 人'],
        '縱軸標題標明「(千人)」，讀數 25 代表 25 × 1000 = 25000 人！漏看單位括號必失分。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '人數(千人)', 30, 10), trap: '縱軸單位倍率「(千人)」陷阱' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['3月', '4月', '5月', '6月'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, '根據下方折線圖，6 月與 3 月相比，銷量淨增加了多少件？',
        '15 件', ['30 件', '35 件', '50 件'],
        '審題只比較 6 月（35）與 3 月（20）：35 − 20 = 15 件（中間 5 月的最高點 50 是干擾項）。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '銷量(件)', 60, 15), trap: '忽略中間極值只比首尾兩月' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10時', '11時', '12時', '13時'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, '根據下方折線圖，水溫由 11 時的 30°C 勻速升至 12 時的 50°C，大約在何時達到 40°C？',
        '11 時 30 分', ['11 時 15 分', '11 時 45 分', '12 時 30 分'],
        '40°C 正好在 30°C 與 50°C 正中間，故對應 11 時與 12 時正中間 ＝ 11 時 30 分。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '水溫(°C)', 60, 15), trap: '由縱軸中間值反推橫軸時間' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + '用折線圖畫出「蘋果、橙、香蕉、西瓜」四種水果的銷量，老師說這樣畫不恰當，原因是？',
        '不同水果屬於獨立類別而非連續時間變化，應改用棒形圖',
        ['水果銷量不能用數字表示', '折線圖只能畫 3 個項目', '必須改用圓形圖才可顯示銷量'],
        '折線圖只適用於具先後順序的連續數據（如年份、月份、時間），獨立類別比較應選用棒形圖。',
        { mode: 'mc', trap: '類別數據不可誤用折線圖' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['1月', '2月', '3月', '4月', '5月'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, '根據下方折線圖，2 月的銷量佔這五個月【總銷量】的百分之幾？',
        '25%', ['20%', '30%', '15%'],
        '五個月總銷量 ＝ 15 + 25 + 20 + 10 + 30 = 100 件；2 月佔 25 ÷ 100 × 100% = 25%。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '銷量(件)', 40, 10), trap: '折線圖跨題型求佔總量百分率' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['1月', '2月', '3月', '4月'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, '下方折線圖顯示某商店首 4 個月的環保袋銷量，若按相同的每月增長規律持續上升，推算 6 月的銷量會是多少個？',
        '56 個', ['48 個', '50 個', '64 個'],
        '每月穩定增加 8 個！小心題目跳問【6 月】（不是 5 月的 48 個）：5 月 48 個 → 6 月 48 + 8 = 56 個！',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, '銷量(個)', 48, 12), trap: '跳月預測（問 6 月非 5 月）' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['1月', '2月', '3月', '4月'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, '下方折線圖記錄了 1 月至 4 月的儲蓄金額（單位：元）。若 1 月至 5 月【五個月的平均儲蓄】是 38 元，5 月應儲蓄多少元？',
        '40 元', ['38 元', '45 元', '35 元'],
        '5 個月總儲蓄 ＝ 38 × 5 = 190 元；首 4 個月合共 30 + 40 + 35 + 45 = 150 元；5 月 ＝ 190 − 150 = 40 元。',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, '儲蓄(元)', 50, 10), trap: '折線圖與平均數跨課題逆推' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, '下方圓形圖顯示小六學生最喜愛運動的分布，求喜愛「羽毛球」的學生佔全級的百分之幾？',
        x + '%', ['20%', '30%', '75%'],
        '圓形圖整體為 100%：羽毛球 ＝ 100% − 35% − 25% − 15% = 25%。',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: '足球', val: a, txt: a + '%' }, { name: '籃球', val: b, txt: b + '%' }, { name: '游泳', val: c, txt: c + '%' }, { name: '羽毛球', val: x, txt: '？%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, '下方圓形圖顯示 ' + tot + ' 名學生上學的交通方式，乘「巴士」上學的有多少人？',
        ans + ' 人', [(tot * p1 / 100) + ' 人', p2 + ' 人', (ans + 20) + ' 人'],
        '巴士佔 25%：' + tot + ' × 25% = ' + ans + ' 人。',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: '步行', val: p1, txt: '40%' }, { name: '巴士', val: p2, txt: '25%' }, { name: '港鐵', val: p3, txt: '20%' }, { name: '校巴', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, '在圓形圖中，一個佔整體 ' + pct + '% 的扇形，它的圓心角是多少度？',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        '圓心角 ＝ 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, '在圓形圖中，某項目的扇形圓心角是 ' + pair[0] + '°，這個項目佔整體的百分之幾？',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, '下方圓形圖以圓心角顯示圖書館藏書分布，求「漫畫」所佔扇形的圓心角是多少度？',
        x + '°', ['60°', '120°', '100°'],
        '圓心角總和為 360°：360° − 120° − 90° − 60° = 90°。',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: '故事', val: a, txt: '120°' }, { name: '科普', val: b, txt: '90°' }, { name: '歷史', val: c, txt: '60°' }, { name: '漫畫', val: x, txt: '？°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, '在顯示 ' + tot + ' 名學生課外活動的圓形圖中，「繪畫班」扇形的圓心角剛好是直角（90°），參加繪畫班的有多少人？',
        ans + ' 人', [(tot / 2) + ' 人', '90 人', (ans + 10) + ' 人'],
        '90° ÷ 360° = 1/4（25%），故有 ' + tot + ' × 1/4 = ' + ans + ' 人。', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, '下方圓形圖記錄了 ' + tot + ' 名顧客選購的飲品，選「奶茶」的人數比選「咖啡」的多多少人？',
        diff + ' 人', ['25 人', (tot * 0.45) + ' 人', (tot * 0.65) + ' 人'],
        '兩者相差 45% − 20% = 25%，人數差 ＝ ' + tot + ' × 25% = ' + diff + ' 人。',
        { mode: 'word', svg: H.SVG.pieChart([{ name: '奶茶', val: 45, txt: '45%' }, { name: '檸檬茶', val: 25, txt: '25%' }, { name: '咖啡', val: 20, txt: '20%' }, { name: '其他', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, '一個圓形圖分為三塊：甲佔 1/2，乙佔 1/3，丙佔餘下部分。丙佔整個圓形圖的幾分之幾？（約至最簡）',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, '在總共 ' + tot + ' 份問卷的圓形圖中，「非常滿意」佔圓心角 ' + deg + '°，選「非常滿意」的有多少份？',
        ans + ' 份', [deg + ' 份', (tot - ans) + ' 份', (ans * 2) + ' 份'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' 份。', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, '繪製圓形圖表示 60 盆花：玫瑰 15 盆、鬱金香 25 盆、菊花 20 盆。「鬱金香」的扇形圓心角應畫多少度？',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, '在圓形圖中，故事書佔 35%，漫畫書佔 25%，這兩類書合共佔全部藏書的幾分之幾？（約至最簡）',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, '圓形圖最主要的功能是顯示甚麼？',
        '各部分佔整體的比例（百分率或分數）',
        ['每天的氣溫變化趨勢', '精確列出每個人的身高數值', '比較兩個不同學校的總人數'],
        '圓形圖把整個圓代表整體（100%），能一目了然看出各項目所佔份額比例。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, '根據下方圓形圖，已知乘「港鐵」上學的學生有 ' + part + ' 人，問全級共有學生多少人？',
        tot + ' 人', [(part * 3) + ' 人', H.fmt(part * 0.25) + ' 人', (tot + part) + ' 人'],
        '逆推總人數：港鐵佔 25% 對應 ' + part + ' 人，總人數 ＝ ' + part + ' ÷ 25% = ' + tot + ' 人！',
        { mode: 'word', svg: H.SVG.pieChart([{ name: '步行', val: 40, txt: '40%' }, { name: '港鐵', val: 25, txt: '25%' }, { name: '巴士', val: 20, txt: '20%' }, { name: '校巴', val: 15, txt: '15%' }]), trap: '由單一扇形反推總數' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, '在下方圓形圖中，選「故事書」（45%）的同學比選「科普書」（25%）的多 ' + diff + ' 人，受訪同學共有多少人？',
        tot + ' 人', [(diff * 4) + ' 人', (diff * 2) + ' 人', (tot / 2) + ' 人'],
        '百分率差 ＝ 45% − 25% = 20%，對應 ' + diff + ' 人；總人數 ＝ ' + diff + ' ÷ 20% = ' + tot + ' 人！',
        { mode: 'word', svg: H.SVG.pieChart([{ name: '故事書', val: 45, txt: '45%' }, { name: '科普書', val: 25, txt: '25%' }, { name: '漫畫', val: 20, txt: '20%' }, { name: '其他', val: 10, txt: '10%' }]), trap: '已知兩扇形人數差反求總數' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, '甲校圓形圖顯示女生佔 60%，乙校圓形圖顯示女生佔 50%。' + H.pick(H.NAMES) + '斷言「甲校女生人數必定比乙校多」，她的說法正確嗎？',
        '不正確，因為不知道甲、乙兩校各自的總人數',
        ['正確，因為 60% 大於 50%', '正確，因為圓形圖面積相同', '不正確，乙校女生必定較多'],
        '王牌概念陷阱！若甲校總人數 100 人（女生 60 人），乙校總人數 500 人（女生 250 人），乙校女生反而更多！不知總數無法比較實際人數。',
        { mode: 'mc', trap: '缺總數不可由圓形圖百分率比較實數' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, '一個圓形圖被一條直徑平分為上下兩半圓，上半圓全部是「食物」（50%），下半圓分為「交通（' + p + '%）」和「儲蓄」兩部分。「儲蓄」佔全部的百分之幾？',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        '直徑平分圓形即下半圓佔 50%，故儲蓄 ＝ 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: '直徑平分隱藏 50% 條件' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, '一個圓形圖有四個部分：甲佔 1/4、乙佔 35%、丙的圓心角是 72°、丁佔餘下部分。丁佔整體的百分之幾？',
        '20%', ['25%', '18%', '30%'],
        '全部統一化作百分率：甲 1/4 = 25%，丙 72°÷360° = 20%；丁 ＝ 100% − 25% − 35% − 20% = 20%！',
        { mode: 'mc', trap: '分數、百分率、圓心角混標統一換算' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, '在圓形圖中，「游泳」佔 20%，「球類」佔 35%。已知選「游泳」的有 ' + cntA + ' 人，選「球類」的有多少人？',
        cntB + ' 人', [(cntA * 5) + ' 人', (cntA + 15) + ' 人', (cntB + 10) + ' 人'],
        '先求總數 ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' 人；再求球類 ' + (cntA * 5) + ' × 35% = ' + cntB + ' 人。',
        { mode: 'word', trap: '由 A 扇形跨求 B 扇形人數' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, '爸爸月薪 ' + salary + ' 元，在支出圓形圖中：租金佔 40%、膳食佔 30%、雜費佔 15%，其餘全數儲蓄。爸爸每月儲蓄多少元？儲蓄扇形的圓心角是多少度？',
        saveAmt + ' 元，54°', [(saveAmt * 2) + ' 元，108°', saveAmt + ' 元，15°', (salary * 0.25) + ' 元，90°'],
        '儲蓄佔 100% − 40% − 30% − 15% = 15%；儲蓄額 ＝ ' + salary + ' × 15% = ' + saveAmt + ' 元；圓心角 ＝ 360° × 15% = 54°。',
        { mode: 'word', trap: '金額與圓心角雙問' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, '甲校共有 400 人，圓形圖顯示戴眼鏡學生佔 35%；乙校共有 500 人，戴眼鏡學生佔 30%。哪一間學校戴眼鏡的學生較多？多多少人？',
        '乙校較多，多 10 人', ['甲校較多，多 5 人', '甲校較多，多 20 人', '兩校一樣多'],
        '甲校：400 × 35% = 140 人；乙校：500 × 30% = 150 人；乙校雖百分率較低，但總人數多，實際反而多 10 人！',
        { mode: 'word', trap: '雙圓形圖跨總數比較實際人數' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, '觀察下方銷量棒形圖，甲品牌看來比乙品牌高出很多，這幅圖有何【誤導】之處？',
        '縱軸沒有由 0 開始（由 90 開始），誇大了兩者的差距',
        ['沒有寫出數字標籤', '棒子的顏色太鮮豔', '橫軸項目太少'],
        '縱軸由 90 起跳，令 98 與 92（實際只差 6）在視覺上看起來相差 4 倍！',
        { mode: 'mc', svg: H.SVG.misleadingBar(['甲牌', '乙牌', '丙牌'], [98, 92, 95], 90, 100, '滿意度') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, '學校想比較 6A 至 6E 五個班級的慈善籌款總額，最適合選用哪一種統計圖？',
        '棒形圖', ['折線圖', '圓形圖', '象形圖（不能顯示精確金額）'],
        '棒形圖最適合清晰比較不同獨立類別的具體數值大小。', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, '天文台想展示香港全年 1 月至 12 月平均氣溫的變化趨勢，最適合選用哪一種統計圖？',
        '折線圖', ['圓形圖', '複合棒形圖', '象形圖'],
        '顯示隨時間推移的上升／下跌趨勢，首選折線圖。', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, '爸爸想一眼看出租金、膳食、交通和儲蓄各自佔每月總收入的百分率，最適合選用哪一種統計圖？',
        '圓形圖', ['折線圖', '象形圖', '直方圖'],
        '圓形圖專用來呈現各部分佔整體 100% 的比例分布。', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, '訓導組想在同一幅統計圖中比較小一至小六各級「男生」與「女生」參加課外活動的人數，最適合選用？',
        '複合棒形圖', ['單式折線圖', '圓形圖', '單式象形圖'],
        '複合棒形圖可在每個年級並排顯示男、女兩組數據，方便跨組比較。', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, '觀察下方縱軸由 100 開始的棒形圖，甲店與乙店的實際銷量只相差多少件？',
        (v1 - v2) + ' 件', [v1 + ' 件', ((v1 - v2) * 3) + ' 件', '100 件'],
        '不要被棒子高度差欺騙！直接讀取實際數值：' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' 件。',
        { mode: 'fill', svg: H.SVG.misleadingBar(['甲店', '乙店', '丙店'], [v1, v2, v2 + 2], 100, 112, '銷量(件)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, '某廣告的象形圖中，代表「本公司銷量」的汽車圖案比「競爭對手」畫得大一倍，但旁邊只寫「每架車代表 100 輛」。這種畫法有何問題？',
        '圖案大小不一致，在視覺面積上誇大了本公司銷量',
        ['每架車代表 100 輛太大', '應該用橫向排列', '汽車圖案太複雜'],
        '象形圖所有圖案必須大小完全相同，否則會誤導讀者以為大圖案代表更多數量。', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, '廣告把圓形圖傾斜畫成立體（3D）效果，並把自家產品的扇形放在最前方。這種做法會造成甚麼視覺誤導？',
        '把前方的扇形在視覺上放大，看起來比例比實際更大',
        ['令百分率總和大於 100%', '令圓心角變得無法量度', '沒有任何誤導'],
        '立體透視會使靠近讀者的前景扇形顯得更厚、面積更大，常被廣告用來誇大市場佔有率。', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, '一幅折線圖的橫軸等距標示著「2015年、2020年、2021年、2022年」，這種標示方法有何問題？',
        '橫軸時間間距不均勻（前段隔 5 年、後段隔 1 年），會扭曲變化斜率',
        ['年份太少不能畫折線圖', '應該改由 2022 年倒序排列', '完全正確沒有問題'],
        '折線圖橫軸必須按相等時間刻度排列，否則斜率無法真實反映增長快慢。', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, '一幅複合棒形圖畫有藍色和紅色兩組棒子，但整幅圖既沒有「圖例」也沒有縱軸單位。讀者會遇到甚麼問題？',
        '無法分辨藍、紅棒各自代表甚麼項目及數據的真實單位',
        ['無法判斷哪條棒較高', '棒子寬度一定出錯', '無法使用計算機'],
        '完整的統計圖必須具備標題、軸標籤（含單位）及圖例（複合圖）。', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, '要展示香港五個主要遊樂景點的全年入場人次（介乎 12 萬至 48 萬），最適合採用？',
        '一格代表 5 萬或 10 萬的棒形圖', ['一格代表 1 人的象形圖', '一格代表 10 人的棒形圖', '不標刻度的圓形圖'],
        '數據龐大時應配合合適比例尺（如一格代表 5 萬人）的棒形圖。', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, '一幅棒形圖的縱軸由下至上等距標寫「0、10、20、50、100」，這幅圖錯在哪裡？',
        '縱軸每格代表的數值不一致（刻度不均勻）',
        ['縱軸不應該由 0 開始', '最大數值不應超過 50', '橫軸未有寫 0'],
        '統計圖縱軸每一等格必須代表相同數值（例如每格均代表 20），否則棒長比例完全失真。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, '觀察下方縱軸從 80 開始的棒形圖：甲牌（96 分）的棒子高度是乙牌（84 分）的【4 倍】，但實際上甲牌只比乙牌高出百分之幾？（取至個位）',
        '約 14%（實際只高 12 分）', ['300%（4 倍）', '400%', '12%'],
        '視覺陷阱！棒高 16 格 vs 4 格（看似 4 倍），但真實數值為 96 vs 84：高出 (96 − 84) ÷ 84 × 100% ≈ 14.3%！',
        { mode: 'mc', svg: H.SVG.misleadingBar(['甲牌', '乙牌', '丙牌'], [96, 84, 88], 80, 100, '評分'), trap: '縱軸截斷：視覺倍數 vs 真實增幅' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, '某公司今年利潤是去年的 2 倍，海報上畫了一個邊長都是去年 2 倍的大正方形錢袋代表今年利潤。這幅圖在面積上把增長誇大成了幾倍？',
        '4 倍', ['2 倍', '3 倍', '8 倍'],
        '邊長放大 2 倍，平面面積會放大 2 × 2 = 4 倍！用放大整個圖示代替增加圖示數量會嚴重誇大倍數。',
        { mode: 'mc', trap: '長闊齊倍增令面積放大 4 倍' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, '報章並排刊登甲、乙兩間商店的銷量折線圖：甲圖縱軸每格代表 10 件，乙圖縱軸每格代表 100 件，兩幅圖的斜線傾斜度看來一樣。哪間商店增長較快？',
        '乙商店增長快得多（每格是甲店的 10 倍）',
        ['兩間商店增長速度完全相同', '甲商店增長較快', '無法比較'],
        '跨圖比較必先檢查兩圖的縱軸刻度！相同斜率下，每格 100 件的乙店實際增幅是每格 10 件甲店的 10 倍！',
        { mode: 'mc', trap: '兩圖縱軸刻度不同不可直比斜率' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, '一款新汽水廣告宣稱「高達 80% 市民最愛喝本品牌！」，細看小字發現只訪問了 5 個人（其中 4 人是該公司職員）。這項調查有何嚴重問題？',
        '受訪樣本太少且對象具偏頗性，不能代表全港市民',
        ['4 ÷ 5 不等於 80%', '不應該用百分數表示結果', '應該訪問 6 個人就足夠'],
        '雖然 4/5 = 80% 算術無誤，但樣本數過少（僅 5 人）加上訪問自家職員欠缺代表性，屬典型誤導統計！',
        { mode: 'mc', trap: '樣本過小與偏頗抽樣誤導' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, '一項「可多選」興趣調查結果：看書 60%、運動 55%、音樂 45%（總和 160%）。為何【不能】把這組數據畫成圓形圖？',
        '因為可複選令各部分總和超過 100%，圓形圖各扇形總和必須剛好等於 100%',
        ['因為沒有超過 4 個項目', '因為百分數不能大於 50%', '因為應該先全部除以 2'],
        '圓形圖只適用於互斥且總和為 100% 的單選數據；可複選數據應改用棒形圖！',
        { mode: 'mc', trap: '複選題總和超過 100% 不可畫圓形圖' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, '若要把一幅縱軸由 50 開始、容易造成誤導的棒形圖改為【客觀不誤導】的棒形圖，最直接的修正方法是？',
        '把縱軸改由 0 開始並使用均勻刻度',
        ['把全部棒子塗成同一顏色', '把橫軸和縱軸對調', '刪去數值最小的一條棒'],
        '棒形圖要以棒長忠實反映數值比例，縱軸必須由 0 開始且每格刻度均勻。',
        { mode: 'mc', trap: '修正截斷縱軸誤導圖的方法' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, '某補習社印製下方棒形圖宣傳「使用本教材後，成績大幅飆升三倍！」。根據圖中實際數據（原為 82 分，現為 88 分），請指出廣告的誤導原因並算出實際只提升了多少分？',
        '縱軸由 80 開始誇大視覺高度，實際只提升了 6 分（約 7.3%）',
        ['縱軸刻度完全正確，確實提升了 3 倍', '實際提升了 24 分', '橫軸時間間隔出錯，實際下降了 6 分'],
        '棒高由 2 格變 8 格看似 4 倍，其實是 80 起跳的視覺戲法；真實升幅只有 88 − 82 = 6 分（6 ÷ 82 ≈ 7.3%）。',
        { mode: 'word', svg: H.SVG.misleadingBar(['使用前', '使用後', '目標'], [82, 88, 90], 80, 92, '平均分'), trap: '用真實數據拆穿廣告誇大' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, '請為以下三項調查依次配對最適合的統計圖（全對才給分）：(甲) 過去 10 年本校每年畢業人數趨勢；(乙) 今年小六畢業生升中各區所佔百分率；(丙) 六年級四班男、女生圖書借閱量。',
        '(甲) 折線圖、(乙) 圓形圖、(丙) 複合棒形圖',
        ['(甲) 棒形圖、(乙) 折線圖、(丙) 圓形圖', '(甲) 圓形圖、(乙) 棒形圖、(丙) 折線圖', '(甲) 折線圖、(乙) 複合棒形圖、(丙) 圓形圖'],
        '時間趨勢→折線圖；佔整體百分率→圓形圖；跨組男女雙項比較→複合棒形圖。',
        { mode: 'mc', trap: '三大統計圖綜合配對（全對才給分）' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* LearnMore HK P6 Real-Exam Addon (+141 authentic HK school exam templates, appended at index >= 20) */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS;
  B.P6 = B.P6 || {};
  var ADDON = {"MATH-P6-01-DECDIV":[[1,"3.63 ÷ 1.1 = ?","3.3",[],"被除數與除數同乘 10 變成 36.3 ÷ 11 = 3.3。 ｜ 評分紅線：答案正確給分。","fill","除數化整數小數點同移",null],[1,"0.07 ÷ 0.1 ÷ 0.1 = ?","7",[],"除以 0.1 等於乘以 10；0.07 × 10 × 10 = 7。 ｜ 評分紅線：極易與乘 0.1 混淆而錯答 0.0007（0 分）。","fill","除以0.1等於乘以10",null],[1,"7.2 ÷ 0.09 × 2 = ?","160",[],"7.2 ÷ 0.09 = 720 ÷ 9 = 80；80 × 2 = 160。 ｜ 評分紅線：答案正確給分。","fill","小數除兩位小數補零再乘",null],[1,"57 ÷ 0.13 × 5 × 0.13 = ?","285",[],"先抵銷 ÷ 0.13 與 × 0.13：57 × 5 = 285。 ｜ 評分紅線：直接硬算 57 ÷ 0.13 會出現無限小數，必須巧算抵銷！","fill","帶符號乘除搬家抵銷0.13巧算",null],[1,"(2.37 + 2.73) × 7.77 = ?（答案取近似值至兩位小數）","39.63",[],"2.37 + 2.73 = 5.1；5.1 × 7.77 = 39.627 ≈ 39.63。 ｜ 評分紅線：須取至兩位小數。","fill","括號加法湊小數整數後乘取近似值至兩位小數",null],[1,"下列哪一道算式最適合用來估算「15.97 ÷ 4.28」的數值？","16 ÷ 4",["16 ÷ 5","15 ÷ 5","17 ÷ 4"],"15.97 約 16，4.28 約 4，且 16 能被 4 整除，故選 B。 ｜ 評分紅線：選 B 給分。","mc","小數除法估算",null],[1,"下列哪一道算式的值等於 0.78？","78 ÷ 100",["78 ÷ 0.1","78 ÷ 0.01","78 ÷ 10"],"78 ÷ 100 = 0.78；除以 0.1 和 0.01 會把數放大為 780 與 7800。 ｜ 評分紅線：選 D 給分。","mc","除以100小數點左移兩位",null],[1,"茶葉店 1.8 公斤茶葉售 50.4 元，平均每公斤茶葉售多少元？","28 元",[],"平均每公斤售：50.4 ÷ 1.8 = 504 ÷ 18 = 28（元）\n答：平均每公斤茶葉售 28 元。 ｜ 評分紅線：橫式、單位與答句齊全。","word","小數除法求單價",null],[1,"把一條長 4.14 米的絲帶每 0.23 米剪成一段，最多可剪成 ______ 段。","18",[],"4.14 ÷ 0.23 = 414 ÷ 23 = 18 段。 ｜ 評分紅線：答案正確給分。","fill","小數除法去尾法(剪絲帶段數)",null],[1,"樽裝豆漿每瓶原價 39.8 元，現特價每瓶減 7.5 元。媽媽付 100 元買特價豆漿 2 瓶，應找回多少元？","35.4 元",[],"應找回：100 - (39.8 - 7.5) × 2 = 100 - 32.3 × 2 = 100 - 64.6 = 35.4（元）\n答：應找回 35.4 元。 ｜ 評分紅線：橫式須正確使用括號。","word","減價兩瓶付款找回(用「找回」非找零)",null],[2,"前往科學館的學生車費是每位 4.7 元，老師現有 147.7 元，最多可供 ______ 位學生乘車，還餘 ______ 元。","31，2",[],"147.7 ÷ 4.7 = 1477 ÷ 47 = 31 … 20（縮小 10 倍，實餘 2.0 元）；最多可供 31 位學生乘車，還餘 2 元。 ｜ 評分紅線：餘數極易忘記縮小 10 倍而誤寫餘 20 元（0 分）！","fill","小數除法去尾法(最多可供幾位學生乘車)",null],[2,"少芳原有儲蓄 155.3 元，她想買一套售 500 元的百科全書。如果她由明天起每天儲蓄 8.5 元，最少要儲蓄多少天？","41 天",[],"尚欠金額：500 - 155.3 = 344.7（元）\n需儲蓄天數：344.7 ÷ 8.5 ≈ 40.55（天）\n40 天仍未夠錢，最少要儲蓄 41 天。\n答：最少要儲蓄 41 天。 ｜ 評分紅線：進一法必須進位至 41 天；答 40 天扣答案分。","word","小數除法進一法(最少要儲蓄多少天)",null],[2,"一瓶彩珠連玻璃瓶共重 1.4 公斤，取出一半彩珠後，剩下的彩珠連玻璃瓶共重 0.8 公斤。玻璃瓶內「原有」的彩珠重 ______ 公斤，空玻璃瓶重 ______ 公斤。","1.2，0.2",[],"取出的一半彩珠重 1.4 - 0.8 = 0.6 公斤；故原有彩珠 = 0.6 × 2 = 1.2 公斤；空玻璃瓶 = 1.4 - 1.2 = 0.2 公斤。 ｜ 評分紅線：每空 1 分。","fill","連瓶減半重量反推原有淨重",null],[2,"把 27.536 化為最簡帶分數：______","27 又 67/125",[],"0.536 = 536/1000；分子分母同除以 8（HCF）得 67/125，故為 27 又 67/125。 ｜ 評分紅線：未約至最簡扣分。","fill","小數與分數互化：三位小數化最簡帶分數",null],[3,"速遞公司郵費標準如下：首 0.5 kg 收費 16 元，以後每 0.1 kg 加收 4.50 元（重量不足 0.1 kg 亦作 0.1 kg 計算）。陳先生投寄一個重 0.86 kg 的包裹，須付郵費 ______ 元。","34",[],"超出首 0.5 kg 的重量 = 0.86 - 0.5 = 0.36 kg；因不足 0.1 kg 作 0.1 kg 計，0.36 kg 按 0.4 kg（即 4 份 0.1 kg）收費：16 + 4.5 × 4 = 16 + 18 = 34 元！ ｜ 評分紅線：未進一按 3.6 份計算得 32.2 元（0 分）！香港呈分試高頻生活數學難題。","fill","分段收費郵費進一法(不足0.1kg也作0.1kg計算)",null],[3,"A 店口罩每盒 120 元，設「買二送一」優惠；B 店同款口罩每盒 149 元，設「加 1 元多 1 盒」優惠。叔叔需要買 6 盒口罩，他選擇平均售價較便宜的商店付款 500 元購買，應找回 ______ 元。","50",[],"買 6 盒對比：A 店買二送一（3 盒為一組付 240 元），6 盒需 2 組 = 240 × 2 = 480 元；B 店加 1 元多 1 盒（2 盒共 150 元），6 盒需 3 組 = 150 × 3 = 450 元（較便宜！）。付 500 元應找回 500 - 450 = 50 元。 ｜ 評分紅線：誤選 A 店答找回 20 元得 0 分。","fill","兩店促銷方案比價再求找回(買二送一 vs 加1元多1盒)",null],[1,"3 又 3/5 - 1 又 4/5 ÷ 3/5 = ?（答案約至最簡）","3/5",[],"先計除法：(9/5) ÷ (3/5) = 3；再計減法：3 又 3/5 - 3 = 3/5。 ｜ 評分紅線：先除後減，答案約至最簡。","fill","分數乘除混合(先除後減)",null],[1,"2.3 × 51 ÷ 3 = ?","39.1",[],"先計 51 ÷ 3 = 17，再算 2.3 × 17 = 39.1。 ｜ 評分紅線：答案正確給分。","fill","小數乘除巧算先除51÷3=17",null],[1,"下列哪一組數的「積」剛好等於它們的最小公倍數（L.C.M.）？","13 和 15",["2 和 4","6 和 9","14 和 21"],"只有互質兩數（H.C.F. = 1）的積才等於其 L.C.M.；13 與 15 互質，其餘三組皆有大於 1 的公因數。 ｜ 評分紅線：選 C 給分。","mc","互質兩數的積即為它們的LCM",null],[2,"兒童書桌的建議高度是學生身高的一半。小誠身高 135.4 cm，他現在使用的書桌高 69.5 cm，他的書桌比建議高度高了 ______ cm。","1.8",[],"建議高度 = 135.4 ÷ 2 = 67.7 cm；比建議高 69.5 - 67.7 = 1.8 cm。 ｜ 評分紅線：答案正確給分。","fill","建議書桌高(身高一半)與實際高度差",null]],"MATH-P6-02-PCT1":[[1,"(a) 把 2 又 7/10 化為百分數：______；(b) 把 24% 化為最簡分數：______。","(a) 270%；(b) 6/25",[],"(a) 2.7 × 100% = 270%；(b) 24/100 = 6/25。 ｜ 評分紅線：每空 1 分；(b) 未約簡扣分。","fill","帶分數與百分數互化並約簡",null],[1,"下列哪一個數的數值「最小」？","0.2%",["0.02","2%","0.2"],"全化小數：0.2% = 0.002、0.02 = 0.02、2% = 0.02、0.2 = 0.2；故 0.2% 最小。 ｜ 評分紅線：選 A 給分。","mc","0.2% vs 0.02 vs 2%大小辨析",null],[1,"已知甲 = 7 又 19/25，丙 = 779%，乙的數值介乎甲與丙之間，下列哪一個可能是乙的數值？","7.77",["7.73","7.79","7.8"],"甲 = 7.76，丙 = 7.79；介乎 7.76 與 7.79 之間（不含端點）只有 7.77。 ｜ 評分紅線：選 B 給分。","mc","介乎帶分數與百分數之間的小數",null],[1,"1.76 × 50% ÷ 3/5 = ?（答案以最簡分數或循環小數外之最簡帶分數作答）","1 又 7/15",[],"1.76 × 0.5 = 0.88 = 22/25；(22/25) × (5/3) = 22/15 = 1 又 7/15。 ｜ 評分紅線：答案須約至最簡。","fill","小數、百分數與分數混合乘除",null],[1,"(a) 1 + 30% = ______ %；(b) 38 的 150% 是 ______。","(a) 130；(b) 57",[],"(a) 100% + 30% = 130%；(b) 38 × 1.5 = 57。 ｜ 評分紅線：每空 1 分。","fill","1加30%與百分數乘加",null]],"MATH-P6-03-PCT2":[[1,"六甲班有男生 12 人和女生 13 人，女生佔全班人數的 ______ %。","52",[],"全班人數 = 12 + 13 = 25 人；女生佔 (13 / 25) × 100% = 52%。 ｜ 評分紅線：答案正確給分。","fill","求部分佔全部百分率(先求全班總人數)",null],[1,"嘉霖把 160 毫升椰漿和 90 毫升豆奶混和成一杯椰漿豆奶，椰漿佔全杯飲品的百分之幾？","64%",["36%","56.25%","70%"],"全杯共有 160 + 90 = 250 毫升；椰漿佔 (160 / 250) × 100% = 64%。 ｜ 評分紅線：選 C 給分。","mc","混合飲品先求總量再算佔百分之幾",null],[1,"一包補充裝洗衣液原有容量 2 升，優惠裝免費加送 200 毫升。多送的洗衣液是原來容量的 ______ %。","10",[],"2 升 = 2000 毫升；多送佔原來的 (200 / 2000) × 100% = 10%。 ｜ 評分紅線：未統一升與毫升直接算 200 ÷ 2 得 0 分。","fill","單位統一後求加送部分佔原來百分之幾",null],[1,"一盒橙汁原有 1.6 升，推出增量裝增加 25% 後，每盒共有橙汁 ______ 升。","2",[],"1.6 × (1 + 25%) = 1.6 × 1.25 = 2 升。 ｜ 評分紅線：答案正確給分。","fill","增量裝增加25%求新容量",null],[1,"一條絲帶長 500 厘米，做花球用去全長的 40%，包裝禮物用去全長的 35%，還餘絲帶多少厘米？","125 厘米",[],"還餘絲帶：500 × (1 - 40% - 35%) = 500 × 25% = 125（厘米）\n答：還餘絲帶 125 厘米。 ｜ 評分紅線：橫式、單位與答句齊全。","word","兩次用去總百分率求餘下實數",null],[1,"林小姐月薪 25 000 元，每月支出 12 000 元，並把全部餘款儲蓄起來。她每月的儲蓄佔月薪的百分之幾？","52%",[],"儲蓄佔月薪：(25000 - 12000) ÷ 25000 × 100% = 13000 ÷ 25000 × 100% = 52%\n答：她每月的儲蓄佔月薪的 52%。 ｜ 評分紅線：誤計支出佔比 48% 全題 0 分。","word","先求儲蓄餘款再算佔月薪百分之幾",null],[2,"老師買了蛋撻五打，同學吃去了 28 個，吃去的蛋撻佔全部的百分之幾？","46 又 2/3 %",["17 又 6/7 %","50%","53 又 1/3 %"],"五打 = 12 × 5 = 60 個；吃去佔 (28 / 60) × 100% = (7 / 15) × 100% = 140/3 % = 46 又 2/3 %。 ｜ 評分紅線：選 B 給分；須保留帶分數百分率最簡形式。","mc","隱藏數量「五打」＋帶分數百分率(46又2/3%)",null],[2,"盒子裏有紅色積木 25 塊，藍色積木比紅色積木少 5 塊。紅色積木的數量是「藍色積木」的 ______ %。","125",[],"藍色積木 = 25 - 5 = 20 塊；以藍色積木（20 塊）為分母：(25 / 20) × 100% = 125%。 ｜ 評分紅線：誤以紅色積木 25 為分母答 80%（0 分）。","fill","A比B多/少求A是B的百分之幾(分母須放基準量B)",null],[2,"爸爸有 1000 元，他把其中的 33% 分給哥哥，又把其中的 7/20 分給弟弟。姊姊說「弟弟所得的錢多於哥哥」，她的說法（正確 / 錯誤）：______，因為弟弟比哥哥多 ______ 元。","正確，20",[],"哥哥得 1000 × 33% = 330 元；弟弟得 1000 × 7/20 = 350 元（即 35%）；350 - 330 = 20 元，故說法正確。 ｜ 評分紅線：每空 1 分。","fill","百分數與分數比較並判斷說法對錯",null],[2,"1 升混合飲品之中，70% 是清水，15% 是濃縮橙汁，清水比濃縮橙汁多多少毫升？","550 毫升",["55 毫升","5.5 毫升","75 毫升"],"1 升 = 1000 毫升；清水比橙汁多 1000 × (70% - 15%) = 1000 × 55% = 550 毫升。 ｜ 評分紅線：選 B 給分。","mc","1升單位化毫升配合兩項百分率差",null],[3,"一本書共有 200 頁，梓軒第一天看了全書的 25%，第二天看了「餘下」的 40%。這本書還餘 ______ 頁未看。","90",[],"第一天餘下：200 × (1 - 25%) = 150 頁；第二天看餘下的 40%，即再餘下 150 × (1 - 40%) = 90 頁！ ｜ 評分紅線：極多學生直接算 200 × (1 - 25% - 40%) = 70 頁（無視「餘下」二字），得 0 分！","fill","高階「佔餘下的X%」兩次分層消耗陷阱",null],[1,"貨倉內有 5000 盒蘋果汁，當中有 5% 已過食用限期，未過食用限期的蘋果汁佔全部的 ______ %。","95",[],"100% - 5% = 95%（5000 盒為多餘干擾資訊）。 ｜ 評分紅線：答案正確給分。","fill","未過期佔總數百分率(5000盒為多餘數據)",null],[2,"爸爸有 100 元，買零食用了 23 元 5 角，買文具用了 37.2 元，餘下的款項佔原來款項的百分之幾？","39.3%",[],"23 元 5 角 = 23.5 元；餘款 = 100 - 23.5 - 37.2 = 39.3 元；佔原來的 39.3 ÷ 100 × 100% = 39.3%。\n答：餘款佔原來款項的 39.3%。 ｜ 評分紅線：須寫出 % 符號。","word","元角與小數減法求餘款佔原來百分之幾",null]],"MATH-P6-04-DISCOUNT":[[1,"陳小姐以特價 520 元買了一雙原價 800 元的皮鞋，這雙皮鞋以多少折出售？","六五折",[],"520 ÷ 800 × 100% = 65%，即六五折。\n答：這雙皮鞋以六五折出售。 ｜ 評分紅線：香港規範：65% 讀作「六五折」（不可寫作 35 折或 6.5 折）。","word","由原價與特價求香港中文折扣(六五折)",null],[1,"書店結業大減價以三折出售所有圖書。購買一本原價 180 元的精裝書，便宜了多少元？","126 元",[],"便宜了：180 × (1 - 30%) = 180 × 70% = 126（元）\n答：便宜了 126 元。 ｜ 評分紅線：誤求售價 180 × 30% = 54 元（未看清問「便宜了多少元」）全題 0 分！","word","求折扣「便宜了多少元」(非求售價)",null],[2,"下列哪一種折扣標示給予顧客的「優惠最多」（即減價最多）？","55% OFF",["五五折","五折","Less 5%"],"全數化為「實付百分率」比較：A 五五折 = 付 55%（減 45%）；B 55% OFF = 減 55%，只付 45%（相當於四五折！）；C 五折 = 付 50%；D Less 5% = 付 95%。故 B 優惠最多！ ｜ 評分紅線：選 B 給分；香港小學呈分試頭號折扣文字陷阱！","mc","香港必考折扣紅線：中文「幾折」vs 英文「% OFF」",null],[2,"風筒 A 原價 220 元以九折出售；風筒 B 原價 240 元以八折出售。風筒 ______（A / B）的售價較低，它的售價是 ______ 元。","B，192",[],"風筒 A = 220 × 90% = 198 元；風筒 B = 240 × 80% = 192 元；風筒 B 較低，售 192 元。 ｜ 評分紅線：全對才給分。","fill","兩商品不同原價與不同折扣對比實付售價",null],[3,"一個手袋以七折出售，比原價便宜了 297 元，這個手袋的「售價」是 ______ 元。","693",[],"七折即減價 1 - 70% = 30%，對應便宜了 297 元；\n原價 = 297 ÷ 30% = 990 元；\n題目問的是「售價」：990 - 297 = 693 元（或 990 × 70% = 693 元）！ ｜ 評分紅線：雙重陷阱：(1) 誤把 297 ÷ 70%；(2) 求出原價 990 元忘記再減 297 元求售價！","fill","呈分試王牌難題：已知七折「便宜了297元」反推「售價」",null]],"MATH-P6-07-CIRCUM":[[1,"(a) 一個圓的直徑是 4 cm，圓周是 ______ cm（取 π = 3.14）；(b) 一張圓形牛油紙半徑是 7 cm，圓周是 ______ cm（取 π = 22/7）。","(a) 12.56；(b) 44",[],"(a) 4 × 3.14 = 12.56 cm；(b) 7 × 2 × 22/7 = 44 cm。 ｜ 評分紅線：必須按每小題指定的 π 值作答。","fill","按指定π值(3.14 vs 22/7)求圓周",null],[1,"芷桐把圓規兩腳張開 3 cm 畫出一個圓，這個圓的圓周是多少 cm？（取 π = 3.14）","18.84 cm",["6 cm","9.42 cm","28.26 cm"],"圓規腳距 = 半徑 r = 3 cm；圓周 = 3 × 2 × 3.14 = 18.84 cm。 ｜ 評分紅線：選 C 給分；B 項 9.42 誤把腳距當直徑、D 項 28.26 誤算面積。","mc","圓規腳距即「半徑」非直徑",null],[1,"下列哪一條關於圓的公式是「正確」的？","圓周 = 半徑 × 2 × π",["半徑 = 直徑 × 2","半徑 = 圓周 ÷ π","π = 直徑 ÷ 圓周"],"圓周 C = 直徑 × π = 半徑 × 2 × π；故 B 正確，其餘皆顛倒或漏乘／除 2。 ｜ 評分紅線：選 B 給分。","mc","圓周率公式概念辨析",null],[1,"一張圓形紙的圓周是 31.4 cm，它的半徑是 ______ cm。（取 π = 3.14）","5",[],"直徑 = 31.4 ÷ 3.14 = 10 cm；半徑 = 10 ÷ 2 = 5 cm。 ｜ 評分紅線：忘記除以 2 答直徑 10 cm 得 0 分。","fill","已知圓周反求半徑(除以π後須再除以2)",null],[1,"一個直徑 58 cm 的單車車輪在平地上滾動了 5 周，它向前移動了 ______ cm。（取 π = 3.14）","910.6",[],"移動距離 = 58 × 3.14 × 5 = 290 × 3.14 = 910.6 cm。 ｜ 評分紅線：答案正確給分。","fill","車輪滾動5周求移動距離",null],[1,"一條長 62.8 cm 的銅線，剛好可製成多少個半徑是 5 cm 的圓形銅圈？（取 π = 3.14）","2 個",[],"可製圓圈：62.8 ÷ (5 × 2 × 3.14) = 62.8 ÷ 31.4 = 2（個）\n答：剛好可製成 2 個圓形銅圈。 ｜ 評分紅線：橫式須加括號除以單圈圓周。","word","銅線總長除以單圓圓周求可製圓圈個數",null],[1,"如果一個正方形的每條邊長（或一個圓的半徑）擴大為原來的 2 倍，它的面積會擴大為原來的多少倍？","4 倍",["2 倍","6 倍","8 倍"],"面積與邊長（或半徑）的平方成正比：2 × 2 = 4 倍。 ｜ 評分紅線：選 B 給分。","mc","邊長/半徑擴大2倍面積擴大4倍",null],[1,"一個梯形的上底是 5 cm，下底是 6 cm（圖中沒有標示梯形的高），這個梯形的面積是多少？","無法計算",["5.5 cm²","11 cm²","22 cm²"],"梯形面積 = (上底 + 下底) × 高 ÷ 2，缺少高度數據故無法計算面積。 ｜ 評分紅線：選 D 給分；香港校考常考「條件不足／無法計算」思維。","mc","梯形欠缺高度條件「無法計算」邏輯判別",null],[2,"右圖是一個正方形，內裏畫有一個底與正方形底邊重合、頂點在對邊上的三角形，已知三角形的面積是 390 cm²，高是 26 cm 。正方形的邊長是多少 cm？","30 cm",[],"三角形的底即正方形的邊長：390 × 2 ÷ 26 = 780 ÷ 26 = 30（cm）\n答：正方形的邊長是 30 cm。 ｜ 評分紅線：忘記乘 2 答 15 cm 全題 0 分。","word","由正方形內接等邊／等高三角形面積反推正方形邊長",{"kind":"square_with_inscribed_tri","triAreaCm2":390,"triHeightCm":26}],[1,"一個正方形的周界是 44 cm，它的面積是 ______ cm²。","121",[],"邊長 = 44 ÷ 4 = 11 cm；面積 = 11 × 11 = 121 cm²。 ｜ 評分紅線：答案正確給分。","fill","重溫正方形周界反求面積",null],[2,"一個正方形的邊長是 16 cm，把其中「一對平行邊」的長度縮短至原來的 0.25 倍（另一對平行邊長度不變），所得長方形的周界是 ______ cm。","40",[],"縮短後一對邊長 = 16 × 0.25 = 4 cm，另一對邊仍為 16 cm；新長方形周界 = (16 + 4) × 2 = 40 cm。 ｜ 評分紅線：誤把四條邊全部乘 0.25（答 16 cm）得 0 分！","fill","正方形其中一對平行邊縮短為0.25倍後的新周界",null]],"MATH-P6-09-CIRCAREA":[[1,"一個圓形花園的直徑是 56 米，在整個花園鋪上每平方米售 30 元的人造草皮，共需要多少元？（取 π = 22/7）","73 920 元",[],"半徑 = 56 ÷ 2 = 28（米）\n圓面積 = 28 × 28 × 22/7 = 2464（平方米）\n共需費用：2464 × 30 = 73 920（元）\n答：共需要 73 920 元。 ｜ 評分紅線：誤把直徑 56 直接平方（56 × 56 × 22/7）全題 0 分！","word","圓面積公式(須先由直徑除2得半徑)結合鋪草皮費用",null],[2,"右圖中間是一個邊長 10 cm 的正方形，左右兩側各接上一個半徑 10 cm 的四分之一圓 。整個着色圖形的面積是 ______ cm²。（取 π = 3.14）","257",[],"兩個四分之一圓剛好拼成 1 個半圓：半圓面積 = 10 × 10 × 3.14 ÷ 2 = 157 cm²；正方形面積 = 10 × 10 = 100 cm²；總面積 = 100 + 157 = 257 cm²。 ｜ 評分紅線：答案正確給分。","fill","正方形左右各接一個1/4圓(合成半圓)求總面積",{"kind":"square_plus_two_quarters_area","sideCm":10,"pi":"3.14"}],[3,"一個圓形花壇半徑是 6 m，花壇外圍鋪了一條闊 4 m 的圓環形石春路 。這條石春路的面積是 ______ m²。（取 π = 3.14）","200.96",[],"外圓半徑 R = 6 + 4 = 10 m，內圓半徑 r = 6 m；\n圓環面積 = (10² - 6²) × 3.14 = (100 - 36) × 3.14 = 64 × 3.14 = 200.96 m²！ ｜ 評分紅線：最常見失分為誤算 (10 - 6)² × 3.14 = 50.24（0 分）！","fill","圓環面積(π(R²-r²)非π(R-r)²!)",{"kind":"concentric_ring_area","outerRCm":10,"innerRCm":6,"pi":"3.14"}],[3,"在邊長 20 cm 的正方形紙板上剪去一個最大的圓（內切圓）（取 π = 3.14）：\n(a) 餘下四個角（陰影部分）的總面積是 ______ cm²；\n(b) 餘下陰影部分的總周界是 ______ cm。","(a) 86；(b) 142.8",[],"(a) 正方形面積 20×20 = 400 cm²；圓半徑 10 cm，圓面積 10×10×3.14 = 314 cm²；陰影面積 = 400 - 314 = 86 cm²。\n(b) 陰影周界由「正方形外四邊」＋「中間圓周」合共組成：20×4 + 20×3.14 = 80 + 62.8 = 142.8 cm！ ｜ 評分紅線：(b) 屬名校呈分試超級陷阱：剪去中間圓後，陰影周界反而增加了一整個圓周！","fill","正方形內切圓剩餘四角陰影面積與陰影周界雙考",{"kind":"square_minus_circle_corners","squareSideCm":20,"pi":"3.14"}]],"MATH-P6-08-SEMIARC":[[2,"計算右面「半圓」的周界（直徑長 28 m，取 π = 22/7）：周界是 ______ m。","72",[],"半圓周界 = 圓周的一半 + 1 條直徑 = 28 × (22/7) ÷ 2 + 28 = 44 + 28 = 72 m！ ｜ 評分紅線：漏加直徑只寫弧長 44 m，全題 0 分！（港式幾何第一大紅線）","fill","半圓周界評分紅線：必須加回直徑！",{"kind":"semicircle_perimeter","diameterM":28,"pi":"22/7"}],[2,"計算一個半徑是 10 cm 的「四分之一圓」（90° 扇形）的周界 （取 π = 3.14）：周界是 ______ cm。","35.7",[],"四分之一圓弧長 = 10 × 2 × 3.14 ÷ 4 = 15.7 cm；周界須加上兩條半徑：15.7 + 10 + 10 = 35.7 cm！ ｜ 評分紅線：漏加兩條半徑（只寫 15.7）或只加一條半徑（寫 25.7）均得 0 分。","fill","四分之一圓(扇形)周界必須加回兩條半徑！",{"kind":"quarter_circle_perimeter","radiusCm":10,"pi":"3.14"}],[2,"右圖由 1 個邊長 10 m 的正方形和 1 個接於其頂邊的半圓組成 。整個組合圖形的周界是 ______ m。（取 π = 3.14）","45.7",[],"接合處的 10 m 在圖形內部不計！外圍由「半圓弧」加「正方形的 3 條邊」組成：10 × 3.14 ÷ 2 + 10 × 3 = 15.7 + 30 = 45.7 m。 ｜ 評分紅線：常見錯誤：算了 4 條正方形邊（誤加內部接合線）答 55.7 m，0 分！","fill","半圓接正方形周界：接合直徑在內部不可重複計算！",{"kind":"semicircle_plus_square_perim","sideM":10,"pi":"3.14"}]],"MATH-P6-06-VOLWATER":[[1,"一個長方體紙盒長 30 cm、闊 25 cm、高 10 cm，它的體積是 ______ cm³，相等於 ______ 升。","7500，7.5",[],"體積 = 30 × 25 × 10 = 7500 cm³；因 1000 cm³ = 1 升，故為 7.5 升。 ｜ 評分紅線：每空 1 分。","fill","長方體體積與升換算(1000 cm³ = 1 L)",null],[1,"右面是一個階梯形立體 ：下層長 6 cm、闊 6 cm、高 6 cm；上層長 6 cm、闊 4 cm、高 3 cm。整個立體的體積是 ______ cm³。","288",[],"下層體積 = 6×6×6 = 216 cm³；上層體積 = 6×4×3 = 72 cm³；總體積 = 216 + 72 = 288 cm³。 ｜ 評分紅線：答案正確給分。","fill","分割法求階梯形立體體積",{"kind":"stepped_3d_volume","baseL":6,"baseW":6,"lowerH":6,"upperW":4,"upperH":3}],[1,"1000 mL 量杯原有 450 mL 水，把 2 隻完全相同的小熊公仔完全浸入水中後，水面升至 790 mL 刻度 。每隻小熊公仔的體積是 ______ cm³。","170",[],"1 mL = 1 cm³；2 隻小熊總體積 = 790 - 450 = 340 cm³；1 隻小熊 = 340 ÷ 2 = 170 cm³。 ｜ 評分紅線：漏除以 2 答 340 cm³ 得 0 分。","fill","量杯排水法求「1隻」小熊體積(須除以2)",{"kind":"displacement_cup","maxMl":1000,"beforeMl":450,"afterMl":790,"itemCount":2,"itemName":"小熊公仔"}],[1,"把 4.5 升水倒進一個內部底長 30 cm、闊 20 cm、高 15 cm 的空長方體魚缸中，水深是 ______ cm。","7.5",[],"4.5 升 = 4500 cm³；水深 = 4500 ÷ (30 × 20) = 4500 ÷ 600 = 7.5 cm（魚缸高 15 cm 屬干擾數據，僅作確認未溢出）。 ｜ 評分紅線：答案正確給分。","fill","已知魚缸底面積與倒水升數求水深",null],[1,"一條橫截面為 2 cm × 2 cm 的長方體木條，剛好可以分割成 56 個體積各為 8 cm³ 的正方體木塊 。這條木條的長度是多少 cm？","112 cm",["56 cm","98 cm","224 cm"],"每個正方體體積 8 cm³（邊長 2 cm），56 個共 56 × 8 = 448 cm³；木條長 = 448 ÷ (2 × 2) = 112 cm（或直接 2 × 56 = 112 cm）。 ｜ 評分紅線：選 C 給分。","mc","長方體木條切割成56個體積8cm³正方體反推長度",{"kind":"wood_bar_cut_cubes","crossSection":[2,2],"cubeCount":56,"cubeVol":8}],[1,"一個正方體木盒的體積是 64 cm³，它的邊長是 ______ cm，6 個面的總表面積是 ______ cm²。","4，96",[],"因為 4 × 4 × 4 = 64，邊長為 4 cm；每個面 4×4 = 16 cm²，6 個面共 16 × 6 = 96 cm²。 ｜ 評分紅線：每空 1 分。","fill","由正方體體積推邊長(64=4×4×4)",null],[1,"用體積各是 1 cm³ 的小正方體拼成一個兩層立體：底層排成 4 行 × 3 列，上層只在底層左半邊放了 2 行 × 3 列。這個立體的體積是 ______ cm³。","18",[],"底層 4 × 3 = 12 粒，上層 2 × 3 = 6 粒，合共 18 cm³。 ｜ 評分紅線：答案正確給分。","fill","把1cm³小正方體拼砌成兩層立體計數",null],[1,"三個水瓶的容量分別是：瓶子 P（1 又 1/10 L）、瓶子 Q（1.18 L）、瓶子 R（4/5 L）。哪一個瓶子的容量「最接近」1 升？瓶子 ______。","P",[],"分別求與 1 L 的相差：P 差 0.1 L、Q 差 0.18 L、R (0.8 L) 差 0.2 L；故 P 最接近 1 升。 ｜ 評分紅線：答案正確給分。","fill","分數與小數容量接近1升比較",null],[2,"一個長方體魚缸內部底長 15 cm、闊 12 cm，內裏載有水深 10 cm。從魚缸中取出一個完全浸沒、體積為 216 cm³ 的水晶球後，魚缸內的水位會「下降至」______ cm。","8.8",[],"水位下降高度 = 216 ÷ (15 × 12) = 216 ÷ 180 = 1.2 cm；\n題目問「下降至」：10 - 1.2 = 8.8 cm！ ｜ 評分紅線：極易答了「下降了 1.2 cm」而漏用 10 減去，0 分！","fill","排水法看清問「下降了」還是「下降至」！",null],[2,"一個內部底長 20 cm、闊 15 cm、高 12 cm 的魚缸盛有 10 cm 深的水。放進一塊大鐵塊完全浸沒後，有 250 mL 的水溢出缸外。這塊鐵塊的體積是多少 cm³？","850 cm³",[],"魚缸原本水面距頂部空位高度 = 12 - 10 = 2 cm，空位體積 = 20 × 15 × 2 = 600 cm³；\n鐵塊體積 = 填滿空位 + 溢出水量 = 600 + 250 = 850（cm³）\n答：這塊鐵塊的體積是 850 cm³。 ｜ 評分紅線：只答溢出水量 250 cm³ 全題 0 分！","word","排水法滿水溢出：鐵塊體積 = 補滿空位 + 溢出水量！",null],[2,"每個正方體積木的 6 個面各有 1 個小圓點。現把 3 粒正方體積木排成一列黏合成一條長方體，新立體的外表面共有小圓點 ______ 個。","14",[],"3 粒積木原本共有 3 × 6 = 18 個面；排成一列有 2 處黏合，共遮蓋 2 × 2 = 4 個面；外露圓點 = 18 - 4 = 14 個。 ｜ 評分紅線：誤以 18 - 2 = 16（每處黏合遮蓋 2 個面而非 1 個面）得 0 分。","fill","兩個正方體黏合表面積減少2個接合面",null],[2,"一個內部底面積為 240 cm² 的長方體水槽，放入若干個體積各為 40 cm³ 的鋼球（全部浸沒且水沒有溢出）後，水位上升了 1.5 cm。水槽內共放入了 ______ 個鋼球。","9",[],"上升水柱體積 = 240 × 1.5 = 360 cm³；鋼球數目 = 360 ÷ 40 = 9 個。 ｜ 評分紅線：答案正確給分。","fill","由魚缸放入物體後水位上升反推物體數目",null],[3,"一個「無蓋」長方體木箱用厚 2 cm 的木板製成，從外面量度，木箱長 34 cm、闊 24 cm、高 17 cm。這個無蓋木箱的容量是多少毫升？","9000 毫升",[],"內部尺寸：內長 = 34 - 2×2 = 30 cm，內闊 = 24 - 2×2 = 20 cm；\n因木箱「無蓋」，頂部沒有木板，內高只減 1 倍木板厚度：17 - 2 = 15 cm！\n容量 = 30 × 20 × 15 = 9000 cm³ = 9000 毫升。\n答：這個無蓋木箱的容量是 9000 毫升。 ｜ 評分紅線：高誤減 2 倍厚度（17 - 4 = 13 → 7800 mL）全題 0 分！","word","呈分試必殺紅線：無蓋厚木箱容量(長闊減2倍厚度，高只減1倍厚度！)",null],[3,"一個長方體紙箱內部尺寸為長 17 cm、闊 13 cm、高 10 cm。把邊長 3 cm 的正方體木塊放進紙箱內（木塊不可切割），最多可放入 ______ 塊正方體木塊。","60",[],"必須逐邊去尾取整計算：\n長可放：17 ÷ 3 = 5 塊（餘 2 cm 放不下）；\n闊可放：13 ÷ 3 = 4 塊（餘 1 cm）；\n高可放：10 ÷ 3 = 3 塊（餘 1 cm）；\n最多可放 = 5 × 4 × 3 = 60 塊！ ｜ 評分紅線：若誤用「大體積 ÷ 小體積」算 (17×13×10) ÷ 27 ≈ 81 塊，全題 0 分！","fill","呈分試必殺紅線：裝正方體積木必須「逐邊取整」絕不可用體積相除！",null]],"MATH-P6-10-SPEED":[[1,"填寫下表：(a) 時間 2 h，速率 17 km/h → 路程 = ______ km；(b) 路程 96 km，速率 32 km/h → 時間 = ______ h；(c) 路程 18 m，時間 4.5 s → 速率 = ______ m/s。","(a) 34；(b) 3；(c) 4",[],"(a) 17 × 2 = 34 km；(b) 96 ÷ 32 = 3 h；(c) 18 ÷ 4.5 = 4 m/s。 ｜ 評分紅線：每空 1 分。","fill","速率三元基本公式(路程=速率×時間)",null],[1,"下列哪一個單位最適合用來表示貨車在公路上行駛的速率？","km/h",["m/s","h/km","km/s"],"車輛行駛速率以「公里每小時」（km/h）表示；跑步或游泳通常用「米每秒」（m/s）。 ｜ 評分紅線：選 C 給分。","mc","常用交通工具速率單位感",null],[1,"希澄在 50 米蝶泳比賽中以 40 秒完成，她的平均速率是多少 m/s？","1.25 m/s",["0.8 m/s","1.5 m/s","2 m/s"],"速率 = 路程 ÷ 時間 = 50 ÷ 40 = 1.25 m/s。 ｜ 評分紅線：選 B 給分；干擾項 A = 40 ÷ 50 = 0.8（顛倒公式！）。","mc","平均速率(50m÷40s = 1.25 m/s)",null],[1,"時間單位換算：(a) 0.6 小時 = ______ 分鐘；(b) 190 分鐘 = ______ 小時（以最簡帶分數作答）；(c) 672 分鐘 = ______ 小時（以小數作答）。","(a) 36；(b) 3 又 1/6；(c) 11.2",[],"(a) 0.6 × 60 = 36 分鐘；(b) 190 ÷ 60 = 3 又 10/60 = 3 又 1/6 小時；(c) 672 ÷ 60 = 11.2 小時。 ｜ 評分紅線：(a) 誤以百進制寫 60 分鐘或 6 分鐘均 0 分。","fill","小數與分數小時化分鐘(60進制非100進制!)",null],[1,"弟弟今天用了 8/15 小時完成功課，並在 `5:15 p.m.` 完成。他在何時開始做功課？","4:43 p.m.",["5:47 p.m.","4:45 p.m.","4:37 p.m."],"8/15 小時 = (8/15) × 60 = 32 分鐘；5:15 p.m. 減去 32 分鐘 = 4:43 p.m.。 ｜ 評分紅線：選 C 給分。","mc","分數小時化分鐘再倒推開始時間",null],[1,"陳先生從家駕車到學校，全程長 13 km 200 m，他以平均速率 44 km/h 行駛，全程需時多少小時？","0.3 小時（或 3/10 小時 / 18 分鐘）",[],"13 km 200 m = 13.2 km。\n全程需時：13.2 ÷ 44 = 0.3（小時）\n答：全程需時 0.3 小時。 ｜ 評分紅線：未先化 13.2 km（誤用 13.02 或 13200 ÷ 44）全題 0 分。","word","複名數距離(13 km 200 m)化小數公里再求時間",null],[1,"心悅騎單車從博物館經體育館到達公園（博物館至體育館 1.4 km，體育館至公園 2.6 km；另有一條直路連接公園與博物館長 2.7 km），全程平均速率是 16 km/h，她騎這趟單車共需時多少小時？","0.25 小時（或 1/4 小時）",[],"2.7 km 是沒有行經的多餘資訊；實際路程 = 1.4 + 2.6 = 4 km。\n需時：(1.4 + 2.6) ÷ 16 = 4 ÷ 16 = 0.25（小時）\n答：共需時 0.25 小時。 ｜ 評分紅線：誤加上未行經的 2.7 km 全題 0 分。","word","多餘路段干擾：只計實際行經路線",null],[1,"一隻蝸牛沿花盆邊緣以 0.1 米每秒的速率爬行了 7.1 米，牠共爬行了 ______ 秒。","71",[],"時間 = 7.1 ÷ 0.1 = 71 秒。 ｜ 評分紅線：答案正確給分。","fill","小數除以0.1秒速求時間",null],[1,"四位同學砌模型車所用的時間：皓晴 1 小時、穎晞 98 分鐘、傲伽 1 又 1/2 小時、妙恩 56 分鐘。哪位同學用的時間最長？","穎晞",["皓晴","傲伽","妙恩"],"全化分鐘：皓晴 60 分、穎晞 98 分、傲伽 90 分、妙恩 56 分；故穎晞最長。 ｜ 評分紅線：選 B 給分。","mc","四人耗時混用小時與分鐘比較最長",null],[2,"炫斌和智泓一起參加長跑賽，平均速率分別是 12 km/h 和 8.5 km/h。炫斌用了 2 小時率先完成賽事，這時智泓距離終點還有多少 km？","7 km",["3.5 km","17 km","24 km"],"全程距離 = 12 × 2 = 24 km；2 小時後智泓跑了 8.5 × 2 = 17 km；距終點還有 24 - 17 = 7 km（或 (12 - 8.5) × 2 = 7 km）。 ｜ 評分紅線：選 B 給分；C 項 17 km 是「已跑距離」非「距終點距離」！","mc","兩人同賽求領先者抵終點時落後者距離終點多遠",null],[2,"細看陳先生往返公園的行程圖 ：09:00 由家(0 km)出發 → 09:30 抵 6 km 處 → 09:30 至 09:45 停留於 6 km 處 → 10:15 抵達公園(12 km) → 10:45 離開公園 → 11:45 返抵家(0 km)。\n(a) 陳先生去程途中停留了 ______ 分鐘；\n(b) 陳先生從家往公園全程的平均速率是 ______ km/h（含中途停留）；\n(c) 陳先生由公園返家的平均速率是 ______ km/h。","(a) 15；(b) 9.6；(c) 12",[],"(a) 09:30 至 09:45 共停留 15 分鐘；\n(b) 由家到公園總路程 12 km，總耗時 09:00 至 10:15 = 1.25 小時，平均速率 = 12 ÷ 1.25 = 9.6 km/h（香港課程規定全程平均速率須把中途停留計入總時間！）；\n(c) 返家路程 12 km，耗時 10:45 至 11:45 = 1 小時，速率 = 12 ÷ 1 = 12 km/h。 ｜ 評分紅線：(b) 若誤扣除停留時間只除 1 小時答 12 km/h 得 0 分！","fill","行程圖水平線段表示停留、去程平均速率「須包括中途停留時間」！",{"kind":"travel_graph","title":"陳先生往返公園行程圖","points":[["09:00",0],["09:30",6],["09:45",6],["10:15",12],["10:45",12],["11:45",0]]}],[2,"獵豹奔跑的速率是 25 m/s，私家車的行駛速率是 80 km/h，哪一個行得較快？（獵豹 / 私家車）______，兩者每小時行駛的路程相差 ______ km。","獵豹，10",[],"把 25 m/s 化為 km/h：每秒 25 米，1 小時（3600 秒）跑 25 × 3600 = 90 000 米 = 90 km/h；90 > 80，獵豹較快，相差 90 - 80 = 10 km。 ｜ 評分紅線：每空 1 分；記住速換倍率 × 3.6（25 × 3.6 = 90 km/h）。","fill","單位混用轉換：m/s 與 km/h 比較快慢",null],[2,"家到青衣的路程是 36 公里。如果陸先生駕車以平均速率 50 km/h 行駛且中途不停留，他「可以」在 40 分鐘之內到達青衣嗎？為什麼？","不可以，因為 40 分鐘（2/3 小時）內最多只可行駛 50 × 2/3 = 33 又 1/3 公里，少於 36 公里（或需時 36 ÷ 50 = 0.72 小時 = 43.2 分鐘 > 40 分鐘）",[],"40 分鐘 = 40/60 = 2/3 小時；可走距離 50 × 2/3 = 33 又 1/3 km < 36 km，故不可以。 ｜ 評分紅線：結論與算式理據一致才給滿分。","fill","行程圖結合開放說理題：「能否在40分鐘內到達？為什麼？」",null],[3,"單車手由甲鎮騎往 24 公里外的乙鎮，去程上坡速率是 12 km/h，回程下坡速率是 24 km/h。他這趟「來回全程」的平均速率是多少 km/h？","16 km/h",[],"去程需時 = 24 ÷ 12 = 2（小時）；回程需時 = 24 ÷ 24 = 1（小時）；\n來回總路程 = 24 × 2 = 48（公里），總時間 = 2 + 1 = 3（小時）；\n全程平均速率 = 48 ÷ 3 = 16（km/h）！\n答：來回全程的平均速率是 16 km/h。 ｜ 評分紅線：全港最著名陷阱：誤算 (12 + 24) ÷ 2 = 18 km/h，全題 0 分！","word","呈分試大陷阱：往返平均速率絕非兩段速率的算術平均！",null],[3,"甲、乙兩地相距 150 公里。上午 9 時正，貨車（速率 55 km/h）由甲地開出，私家車（速率 70 km/h）同時由乙地開出，兩車相向而行。它們會在上午 ______ 時 ______ 分相遇。","10 時 12 分",[],"兩車速率和 = 55 + 70 = 125 km/h；相遇時間 = 150 ÷ 125 = 1.2 小時 = 1 小時 12 分鐘；上午 9 時 + 1 小時 12 分 = 上午 10 時 12 分。 ｜ 評分紅線：全對才給分；須把 0.2 小時化為 12 分鐘（不可寫 20 分鐘！）。","fill","相向而行相遇問題(總距離÷速率和)",null],[1,"偉雄在上午 7 時 55 分到達學校，下午 3 時 30 分放學，他在學校共逗留了 ______ 小時 ______ 分鐘。（全對才給分）","7，35",[],"下午 3 時 30 分 = 15:30；15:30 - 07:55 = 7 小時 35 分鐘。 ｜ 評分紅線：全對才給分。","fill","上午至下午在校逗留時間計算",null],[2,"媽媽在下午 8 時 27 分開始為手提電話充電，她在同日下午 11 時 03 分檢視電話時，發現電話「已經」充電完畢。下列哪一個「可能」是手提電話實際充電所需的時間？","2 小時 31 分鐘",["2 小時 42 分鐘","3 小時 06 分鐘","3 小時 24 分鐘"],"由 8:27 p.m. 到 11:03 p.m. 共經過 2 小時 36 分鐘；因檢視時已充完，實際所需充電時間必「≤ 2 小時 36 分鐘」，只有 A（2 小時 31 分鐘）符合！ ｜ 評分紅線：選 A 給分；屬港校極精妙生活時間邏輯題！","mc","充電完畢時刻「不大於」檢視時間差邏輯推理",null]],"MATH-P6-05-EQUATION2":[[1,"解方程：5r - 10.2 = 3.3，r = ______。","2.7",[],"5r = 3.3 + 10.2 = 13.5；r = 13.5 ÷ 5 = 2.7。 ｜ 評分紅線：答案正確給分。","fill","小數兩步方程",null],[1,"解方程：p / 5 - 8.1 = 1.4，p = ______。","47.5",[],"p / 5 = 1.4 + 8.1 = 9.5；p = 9.5 × 5 = 47.5。 ｜ 評分紅線：答案正確給分。","fill","除法小數方程",null],[1,"解下列各方程：(a) M × 15% = 6，M = ______；(b) k × 120% + 6 = 66，k = ______。","(a) 40；(b) 50",[],"(a) M = 6 ÷ 0.15 = 40；(b) 1.2k = 60，k = 60 ÷ 1.2 = 50。 ｜ 評分紅線：每空 1 分。","fill","百分數一步與兩步方程",null],[1,"解方程：(B - 100) × 70% = 350，B = ______。","600",[],"B - 100 = 350 ÷ 0.7 = 500；B = 500 + 100 = 600。 ｜ 評分紅線：答案正確給分。","fill","帶括號百分數方程",null],[1,"解方程：(57 - T) / 3 = 9，T = ______。","30",[],"57 - T = 9 × 3 = 27；T = 57 - 27 = 30。 ｜ 評分紅線：常見失分為移項變號錯誤算成 57 + 27 = 84（0 分）。","fill","減數為未知數的分數線方程",null],[1,"解方程：7(w + 14.5) / 5 = 28，w = ______。","5.5",[],"7(w + 14.5) = 28 × 5 = 140；w + 14.5 = 140 ÷ 7 = 20；w = 20 - 14.5 = 5.5。 ｜ 評分紅線：答案正確給分。","fill","分數括號方程含小數常數",null],[1,"解方程：3w - 24/25 = 45，w = ？","15.32",["15.33","15.34","16.57"],"24/25 = 0.96；3w = 45 + 0.96 = 45.96；w = 45.96 ÷ 3 = 15.32。 ｜ 評分紅線：選 A 給分。","mc","小數與分數方程求解(24/25 = 0.96)",null],[1,"一包襪子有 3 對，原價每包 30 元。減價後每包售 k 元，平均每對售 6 元。下列哪一道方程可以找出每包襪子減價後的售價 k？","k / 3 = 6",["30 - k = 6","3k = 6","6k = 30"],"原價 30 元是干擾數據；減價後每包 k 元有 3 對，平均每對 k / 3 = 6 元。 ｜ 評分紅線：選 D 給分。","mc","多餘原價干擾選正確方程",null],[1,"每本筆記簿售 23.5 元，每枝鉛筆售 4.5 元。小進買了 1 本筆記簿和若干枝鉛筆，共付 50.5 元。小進買了鉛筆多少枝？（必須列方程計算）","6 枝",[],"設小進買了鉛筆 y 枝。\n23.5 + 4.5y = 50.5\n4.5y = 27\ny = 6\n答：小進買了鉛筆 6 枝。 ｜ 評分紅線：須列方程並清楚設未知數，算術法作答 0 分。","word","必須列方程作答：買1本筆記簿與若干枝鉛筆",null],[1,"戲院裏男觀眾的人數是女觀眾的 125%，已知男觀眾有 120 人。戲院裏有女觀眾多少人？（必須列方程計算）","96 人",[],"設戲院裏有女觀眾 x 人。\n125% x = 120\n1.25x = 120\nx = 96\n答：戲院裏有女觀眾 96 人。 ｜ 評分紅線：須設未知數列方程；常見算術誤算 120 × 125% = 150 人（0 分）。","word","百分數逆向方程：男觀眾是女觀眾的125%求女觀眾",null],[2,"如果 2(R + 8) / 5 = 8，那麼「1.5R」的值是多少？","18",["12","32","48"],"先解 R：2(R + 8) = 40 → R + 8 = 20 → R = 12；\n題目問的是 1.5R = 1.5 × 12 = 18！ ｜ 評分紅線：選 B 給分；極多學生求出 R = 12 就立刻錯選 A！","mc","解出R後須再代入求1.5R(兩步陷阱！)",null],[2,"妹妹原有糖果 Y 顆，她把其中的 2/3 送給弟弟，再從餘下的糖果中吃掉 3 顆。用最簡代數式表示妹妹現餘糖果 ______ 顆。","Y / 3 - 3（或 1/3 Y - 3）",[],"送走 2/3 後餘下 1 - 2/3 = 1/3，即 Y/3 顆；再吃掉 3 顆，現餘 Y/3 - 3 顆。 ｜ 評分紅線：誤寫 2Y/3 - 3（未減 2/3 拿了送出量）得 0 分！","fill","兩步分數餘下代數式(送去2/3即餘下1/3!)",null],[2,"一個梯形的上底是 5 cm，下底是上底的 1.5 倍，梯形的面積是 37.5 cm²。這個梯形的高是多少 cm？（必須列方程計算）","6 cm",[],"下底 = 5 × 1.5 = 7.5 cm；設梯形的高是 h cm。\n(5 + 7.5) × h ÷ 2 = 37.5\n12.5h = 75\nh = 6\n答：這個梯形的高是 6 cm。 ｜ 評分紅線：須列方程作答；漏乘 2 扣分。","word","列方程解幾何：梯形下底是上底1.5倍反求高",null],[2,"小明有 P 元，他把款項平均分成三份，一份給弟弟，自己留兩份並從中拿出 50 元買水果。下列哪一個代數式代表小明自己餘下的款項？","2P/3 - 50",["3P/2 - 50","P/3 - 50","(2P - 50)/3"],"自己留 2/3 即 2P/3 元，再減去 50 元得 2P/3 - 50。 ｜ 評分紅線：選 C 給分。","mc","代數式分份並購物餘額(2P/3 - 50)",null],[3,"已知 67 = 7.7 + (★ / 11) ÷ (5 / 11)，那麼 ★ = ？","296.5",["373.5","343.5","303"],"先化簡 (★/11) ÷ (5/11) = ★/5；\n★/5 = 67 - 7.7 = 59.3；\n★ = 59.3 × 5 = 296.5！ ｜ 評分紅線：選 D 給分；巧約分母 11 是解題關鍵。","mc","小數與分數除法混合逆推未知符號",null],[3,"玩具店今年的營業額比去年增加了 25%，今年營業額為 150 000 元。去年的營業額是多少元？（必須列方程計算）","120 000 元",[],"設去年的營業額是 x 元。\nx × (1 + 25%) = 150 000\n1.25x = 150 000\nx = 120 000\n答：去年的營業額是 120 000 元。 ｜ 評分紅線：極易錯算 150 000 × (1 - 25%) = 112 500 元（全題 0 分！）。","word","含同類項合併(x + 25%x = 1.25x)百分增加逆向列方程",null],[1,"解方程：1.8E + 1.2 = 10.2，E = ______。","5",[],"1.8E = 10.2 - 1.2 = 9；E = 9 ÷ 1.8 = 5。驗算：1.8×5 + 1.2 = 9 + 1.2 = 10.2。 ｜ 評分紅線：答案正確給分。","fill","解方程並驗算",null]],"MATH-P6-15-AVERAGE":[[1,"(a) 求 33、34、35、36、37 的平均數：______；(b) 求 24、26、28、30 的平均數：______。","(a) 35；(b) 27",[],"連續等差數列的平均數等於首尾之和除以 2：(a) (33+37)÷2 = 35；(b) (24+30)÷2 = 27。 ｜ 評分紅線：每空 1 分。","fill","等差數列速算平均數(中位即平均)",null],[2,"(a) 求 11、17、12、0、14 和 6 的平均數：______；(b) 求 86、90、0、76 的平均數：______。","(a) 10；(b) 63",[],"(a) 共有 6 個數（0 必須計入項數！）：(11+17+12+0+14+6) ÷ 6 = 60 ÷ 6 = 10；\n(b) 共有 4 個數：(86+90+0+76) ÷ 4 = 252 ÷ 4 = 63。 ｜ 評分紅線：漏計 0 作項數（誤除以 5 或 3）全題 0 分！","fill","香港必考平均數紅線：「0」必須計入分母！",null],[1,"計算以下六個數的平均數：22、0、5.5、5.5、9、9。平均數是 ______。","8.5",[],"總和 = 22 + 0 + 5.5 + 5.5 + 9 + 9 = 51；平均數 = 51 ÷ 6 = 8.5。 ｜ 評分紅線：漏計 0 誤除以 5 得 10.2（0 分）。","fill","小數平均數(含0計入分母)",null],[1,"小玲五次英文默書的平均分是 89 分，首四次得分分別是 82 分、95 分、92 分和 86 分，她第五次默書得了多少分？","90 分",[],"第五次得分：89 × 5 - (82 + 95 + 92 + 86) = 445 - 355 = 90（分）\n答：她第五次默書得了 90 分。 ｜ 評分紅線：橫式、步驟與答句齊全。","word","已知五次平均分與首四次得分反求第五次",null],[1,"某社區有 3765 位長者，他們的平均年齡是 65 歲。假設一年後這 3765 人仍在該社區，一年後他們的平均年齡會怎樣變化？","增加 1 歲",["保持不變","減少 1 歲","無法計算"],"每個人都長大 1 歲，所有數據同加 1，平均數亦必定增加 1 歲（變成 66 歲），與總人數 3765 無關。 ｜ 評分紅線：選 A 給分。","mc","平均數平移性質(所有人同加1歲平均即加1歲)",null],[2,"六位同學的平均身高是 170 cm，其中五人的身高分別是 150 cm、165 cm、165 cm、175 cm 和 175 cm。這六人中，最高者與最矮者的身高相差多少 cm？","40 cm",[],"第六人身高 = 170 × 6 - (150 + 165 + 165 + 175 + 175) = 1020 - 830 = 190（cm）（是最高者！）\n最高與最矮相差：190 - 150 = 40（cm）\n答：最高者與最矮者的身高相差 40 cm。 ｜ 評分紅線：求出第 6 人 190 cm 後切勿忘記減去最矮 150 cm！","word","反求第6人身高後再求最高與最矮之差",null],[2,"9 個數的平均數是 1.5，其中 3 個數都是 2，另外 4 個數都是 1.2，還有 1 個數是 0。餘下的最後 1 個數是 ______。","2.7",[],"9 個數總和 = 1.5 × 9 = 13.5；已知 8 個數總和 = 2×3 + 1.2×4 + 0 = 6 + 4.8 = 10.8；餘下 1 個數 = 13.5 - 10.8 = 2.7。 ｜ 評分紅線：答案正確給分。","fill","9個數分組總和減去已知8個數(含0)求餘下1個數",null],[2,"哥哥星期一至五的平均每天開支是 85 元，已知星期一用 55 元、星期三用 79 元、星期五用 205 元，且星期四的開支比星期二多 12 元。\n(a) 星期二的開支是 ______ 元；(b) 星期四的開支是 ______ 元。","(a) 37；(b) 49",[],"五天總開支 = 85 × 5 = 425 元；星期二與星期四合共 = 425 - (55 + 79 + 205) = 86 元；\n和差計算：星期二 = (86 - 12) ÷ 2 = 37 元；星期四 = 37 + 12 = 49 元。 ｜ 評分紅線：每空 1 分。","fill","由5天平均開支與週四比週二多12元解和差反推兩天開支",null],[2,"六位朋友的零用錢分別是：小明 35 元、小美 50 元、小強 43 元、大強 27 元、阿偉 38 元，以及小華未知。若六人的平均零用錢「多於 43 元且少於 50 元」，小華可能有多少元？","79 元",["52 元","115 元","150 元"],"已知 5 人總和 = 35+50+43+27+38 = 193 元；\n六人總和須介乎 43×6 = 258 元 與 50×6 = 300 元之間；\n小華須介乎 258 - 193 = 65 元 與 300 - 193 = 107 元之間，只有 B (79 元) 符合！ ｜ 評分紅線：選 B 給分。","mc","由平均零用錢區間(介乎43元與50元)反推第六人金額",null],[1,"七位同學測驗得分分別是：50、63、72、41、59、0 和 33。求這七位同學的平均分（如除不盡，以最簡帶分數作答）：______ 分。","45 又 3/7",[],"總分 = 50+63+72+41+59+0+33 = 318 分；除以 7（必須計入 0 分！）：318 ÷ 7 = 45 又 3/7 分。 ｜ 評分紅線：漏計 0 分誤除以 6 答 53 分（0 分）！","fill","除不盡超過三位小數按要求用最簡帶分數表示平均數",null],[3,"合唱團共有 42 人，全體平均年齡是 12.4 歲。已知其中有男生 30 人，男生的平均年齡是 12 歲，那麼女生的平均年齡是多少歲？","13.4 歲",[],"全體年齡總和 = 12.4 × 42 = 520.8（歲）；\n男生年齡總和 = 12 × 30 = 360（歲）；\n女生人數 = 42 - 30 = 12（人）；\n女生平均年齡 = (520.8 - 360) ÷ 12 = 160.8 ÷ 12 = 13.4（歲）\n答：女生的平均年齡是 13.4 歲。 ｜ 評分紅線：絕不可誤算 12.4 × 2 - 12 = 12.8 歲（忽略男女生人數不相等！），0 分！","word","呈分試高階題：男女分組加權平均反推女生平均年齡",null],[3,"爸爸上半年一至六月的收入分別為：30 050、21 670、22 690、15 730、30 000 和 42 000 元。如果要把上半年平均月入提升至 30 000 元（其餘五個月不變），四月份的收入必須改為 ______ 元。","33 590",[],"目標半年總收入 = 30 000 × 6 = 180 000 元；其餘五個月總和 = 30050 + 21670 + 22690 + 30000 + 42000 = 146 410 元；\n四月份須改為 180 000 - 146 410 = 33 590 元。 ｜ 評分紅線：注意問「改為多少元」而非「增加多少元」（增加為 17 860 元）。","fill","由目標平均月入(30000元)反推調整單月收入",null],[2,"麵包店半打蛋撻售 25.20 元，每件果撻售 12.80 元。\n(a) 平均每件蛋撻比每件果撻便宜 ______ 元；\n(b) 今日果撻「買三送一」，媽媽要 8 件果撻並付 100 元，應找回 ______ 元。","(a) 8.6；(b) 23.2",[],"(a) 半打 = 6 件，每件蛋撻 25.2 ÷ 6 = 4.2 元；便宜 12.8 - 4.2 = 8.6 元。\n(b) 買三送一（4 件為一組付 3 件錢），8 件需 2 組即付 6 件錢：12.8 × 6 = 76.8 元；應找回 100 - 76.8 = 23.2 元。 ｜ 評分紅線：每空 1 分。","fill","半打蛋撻求平均單價比價＋買三送一找回",null]],"MATH-P6-17-PIECHART":[[1,"根據「全級 120 位同學最喜愛壁報底紙顏色」圓形圖 ：紅色 30%、藍色 25%、黃色 20%、綠色 20%、其他 5%。\n(a) 選擇紅色的有 ______ 人；\n(b) 選擇藍色的比選擇其他的多 ______ 人。","(a) 36；(b) 24",[],"(a) 120 × 30% = 36 人；(b) 120 × (25% - 5%) = 120 × 20% = 24 人。 ｜ 評分紅線：每空 1 分。","fill","圓形圖各百分率乘總人數",{"kind":"pie_chart","title":"全級 120 人最喜愛壁報底紙顏色","total":120,"slices":[{"label":"紅色","pct":30},{"label":"藍色","pct":25},{"label":"黃色","pct":20},{"label":"綠色","pct":20},{"label":"其他","pct":5}]}],[2,"細看「180 位學生上學方式」圓形圖（標示圓心角度數）：港鐵 144°、巴士 90°、校巴 72°、步行 54°。\n(a) 乘搭港鐵的學生佔全部的 ______ %；\n(b) 乘搭校巴的學生有 ______ 人。","(a) 40；(b) 36",[],"(a) (144° / 360°) × 100% = 40%；(b) 180 × (72° / 360°) = 180 × 1/5 = 36 人。 ｜ 評分紅線：每空 1 分。","fill","由圓形圖圓心角(360°)推算百分率及人數",{"kind":"pie_chart_angles","title":"學生上學方式圓形圖","total":180,"slices":[{"label":"港鐵","deg":144},{"label":"巴士","deg":90},{"label":"校巴","deg":72},{"label":"步行","deg":54}]}]],"MATH-P6-16-LINEDESC":[[1,"根據「鄧家過去半年每月用電量」折線圖（縱軸每大格 50 度，分 5 小格）：1 月 240、2 月 210、3 月 210、4 月 260、5 月 320、6 月 380 度。\n(a) 縱軸每一小格代表 ______ 度；\n(b) ______ 月和 ______ 月的用電量相同；\n(c) 用電量增幅最大的相鄰兩個月是 ______ 月至 ______ 月（增加了 ______ 度）。","(a) 10；(b) 2、3；(c) 4 至 5（或 5 至 6，同為 60 度）",[],"(a) 50 ÷ 5 = 10 度；(b) 2 月與 3 月皆為 210 度（水平線段）；(c) 4→5 月與 5→6 月均增加 60 度（最大）。 ｜ 評分紅線：(a) 1 分；(b) 全對 1 分；(c) 寫 4 至 5 或 5 至 6 並答 60 度均給分。","fill","折線圖大格小格讀數與趨勢判讀",{"kind":"line_chart","title":"鄧家過去半年每月用電量（度）","majorStep":50,"minorStep":10,"items":[{"label":"1月","value":240},{"label":"2月","value":210},{"label":"3月","value":210},{"label":"4月","value":260},{"label":"5月","value":320},{"label":"6月","value":380}]}],[1,"根據「餐廳下半年即棄筷子使用量」折線圖（單位：千雙）：7 月 28、8 月 32、9 月 26、10 月 38、11 月 20、12 月 16。\n(a) 餐廳下半年共用去即棄筷子 ______ 雙；\n(b) 十月的使用量佔下半年總使用量的 ______（以最簡分數作答）。","(a) 160 000；(b) 19/80",[],"(a) (28+32+26+38+20+16) × 1000 = 160 000 雙；(b) 38/160 = 19/80。 ｜ 評分紅線：(a) 忘記乘單位「千雙」只寫 160 得 0 分！","fill","折線圖大單位(千雙)求和及最簡分數佔比",{"kind":"line_chart","title":"餐廳下半年即棄筷子使用量（千雙）","majorStep":10,"minorStep":2,"items":[{"label":"7月","value":28},{"label":"8月","value":32},{"label":"9月","value":26},{"label":"10月","value":38},{"label":"11月","value":20},{"label":"12月","value":16}]}],[1,"某出版社去年出版各科圖書：中文 8000 冊、英文 6500 冊、音樂 2000 冊、電腦 4500 冊。\n(a) 去年音樂書的出版量是中文書的 ______ %；\n(b) 今年上半年數學書出版量是去年英文書的 40%，即出版了 ______ 冊。","(a) 25；(b) 2600",[],"(a) 2000 ÷ 8000 × 100% = 25%；(b) 6500 × 40% = 2600 冊。 ｜ 評分紅線：每空 1 分。","fill","統計圖結合百分率計算",null],[1,"火鍋店上星期售出配料：肉類 944 碟、丸類 632 碟、菜類 698 碟、餃子類 377 碟。先把各數取近似值至「百位」：菜類約 ______ 碟、餃子類約 ______ 碟。","700，400",[],"698 十位是 9 進位成 700；377 十位是 7 進位成 400。 ｜ 評分紅線：每空 1 分。","fill","火鍋配料數據取近似值至百位",null]],"MATH-P6-11-PROTRACTOR":[[1,"1 個周角 = ______ ° = ______ 個平角 = ______ 個直角。","360，2，4",[],"周角 360°、平角 180°、直角 90°；360 ÷ 180 = 2，360 ÷ 90 = 4。 ｜ 評分紅線：每空 1 分。","fill","周角、平角與直角倍數關係",null],[1,"下列哪一個度數屬於「反角」？","245°",["90°","175°","180°"],"反角大於 180° 而小於 360°（180° 是平角，175° 是鈍角），故 245° 是反角。 ｜ 評分紅線：選 D 給分。","mc","反角定義(大於180°且小於360°)",null],[1,"用量角器量度角 PQR 的內側鈍角為 115° ，那麼「反角 PQR」的度數是 ______ °。","245",[],"反角 PQR = 360° - 115° = 245°。 ｜ 評分紅線：寫內角 115° 得 0 分。","fill","量度反角巧法：360°減內角",{"kind":"reflex_angle_measure","innerDeg":115,"reflexDeg":245,"label":"PQR"}],[1,"爵安現在面向東南方，他向左轉 270° 後，會面向 ______ 方。","西南",[],"向左轉（逆時針）270° 等於向右轉（順時針）90°；由東南順時針轉 90° 即西南方。 ｜ 評分紅線：答案正確給分。","fill","向左轉270°等於向右轉90°",null]],"MATH-P6-14-ROTSYM":[[1,"(a) 一個正五邊形共有 ______ 條對稱軸；(b) 一個正六邊形共有 ______ 條對稱軸；(c) 一個圓形共有 ______ 條對稱軸。","(a) 5；(b) 6；(c) 無數",[],"正 n 邊形有 n 條對稱軸；任何穿過圓心的直線皆是圓的對稱軸，故有無數條。 ｜ 評分紅線：每空 1 分。","fill","正多邊形對稱軸數量等於邊數",null],[2,"在一個長方形內，由左下角畫一條彎曲的曲線連接至右上角，把長方形分成左上區 X 和右下區 Y 。下列哪一項描述正確？","X 和 Y 的周界相等",["X 的周界比 Y 短","X 的周界比 Y 長","無法比較"],"X 的周界 = 1 條長 + 1 條闊 + 中間共用曲線；Y 的周界 = 1 條長 + 1 條闊 + 同一條共用曲線！故 X 和 Y 周界完全相等（面積雖不等，但周界相等）。 ｜ 評分紅線：選 B 給分；學生常受視覺面積大小誤導而選錯！","mc","長方形內以曲線從左下角連至右上角分兩區：X與Y周界完全相等！",{"kind":"rect_split_curve_perim","parts":["X","Y"]}]],"MATH-P6-13-CROSSSEC":[[1,"在一個六角柱體中，稜的數量是頂點數量的 ______ 倍（以小數或分數表示）。","1.5（或 1 又 1/2）",[],"六角柱體有 18 條稜和 12 個頂點；18 ÷ 12 = 1.5 倍（任何 n 角柱皆為 3n ÷ 2n = 1.5 倍！）。 ｜ 評分紅線：答案正確給分。","fill","六角柱稜數是頂點數的幾倍(18÷12=1.5倍)",null],[1,"哪一種立體圖形恰好有 10 個面、18 條稜和 10 個頂點？______ 體。","九角錐",[],"頂點數 = 面數 = 10，即為 (10 - 1) = 九角錐體；驗算稜數 = 2 × 9 = 18 條，吻合。 ｜ 評分紅線：須寫清「九角錐體」。","fill","由10面、18稜、10頂推九角錐",null],[1,"一個圓柱體共有 ______ 個面，其中包括 ______ 個平面和 ______ 個曲面。","3，2，1",[],"圓柱體有上下 2 個圓形平面及 1 個側面曲面，共 3 個面。 ｜ 評分紅線：每空 1 分。","fill","圓柱體的面數(2平面+1曲面=3個面)",null],[2,"按照香港數學課程定義，正方體是長方體的一種。因此，一個長方體「最多」可以有 ______ 個正方形的面；如果該長方體不是正方體，則最多有 ______ 個正方形的面。","6，2",[],"正方體屬特殊長方體，故長方體最多有 6 個正方形面；若非正方體，一對相對底面可為正方形（2 個），其餘 4 個側面必為非正方形長方形。 ｜ 評分紅線：每空 1 分。","fill","香港集合包容定義：正方體是長方體一種→長方體最多有6個正方形面！",null],[2,"拆開一個三角柱體模型（6 粒膠珠、9 枝膠棒）和一個四角錐體模型（5 粒膠珠、8 枝膠棒），把材料合併後改製成一個八角錐體，最後會餘下 ______ 粒膠珠和 ______ 枝膠棒。","2，1",[],"總材料：膠珠 6 + 5 = 11 粒、膠棒 9 + 8 = 17 枝；\n八角錐體需 8 + 1 = 9 粒膠珠、8 × 2 = 16 枝膠棒；\n餘下：膠珠 11 - 9 = 2 粒、膠棒 17 - 16 = 1 枝。 ｜ 評分紅線：每空 1 分。","fill","拆解兩個舊立體支架(三角柱+四角錐)重組八角錐求餘料",null],[3,"用一張長 1 米、闊 60 厘米的長方形卡紙，剪出一個「1-4-1」型（橫佔 4 格、直佔 3 格）的正方體摺紙圖樣 。這個展開圖摺出的正方體，每條邊最長可以是 ______ 厘米。","20",[],"1 米 = 100 厘米；\n沿長邊放 4 格：每格最長 100 ÷ 4 = 25 厘米；\n沿闊邊放 3 格：每格最長 60 ÷ 3 = 20 厘米；\n必須同時滿足長和闊兩個限制，取較小值，故正方體邊長最長是 20 厘米！ ｜ 評分紅線：只看長邊 100 ÷ 4 = 25 厘米（闊邊 3 × 25 = 75 > 60 會超界！）得 0 分！","fill","呈分試高階剪裁：長1m闊60cm紙剪1-4-1正方體展開圖受雙向限制",{"kind":"paper_cut_cube_net","paperLenCm":100,"paperWidCm":60,"netCols":4,"netRows":3}],[3,"從數字卡「5、6、9、1、7、3、8」中選出 6 張，組成一個「能被 6 整除」的最大六位數：______","987 516",[],"7 張卡數字總和 = 5+6+9+1+7+3+8 = 39（為 3 的倍數）。要捨棄 1 張卡後餘下 6 張仍能被 3 整除，必須捨棄 3 的倍數（3、6 或 9）；為令數值最大應捨棄最小的「3」，餘下 9、8、7、6、5、1（數字和 36）；再把較小偶數 6 放個位以被 2 整除，其餘由大至小排，得 987 516！ ｜ 評分紅線：程式全排列窮舉驗算得出唯一最大值 987 516。","fill","7張數卡選6張組最大能被6整除的六位數(須同時被2和3整除)",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B.P6[tid] = B.P6[tid] || [];
    ADDON[tid].forEach(function (row) {
      B.P6[tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7]) : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);