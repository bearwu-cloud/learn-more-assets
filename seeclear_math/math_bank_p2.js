/* LearnMore HK P2 Math Bank (Original 20/topic + 74 Authentic HK Real-Exam Templates) */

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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (最大1kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">北</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">每個 ● 代表 1 ' + (legendTxt || '人') + '</text>' +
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
  var B = root.LM_MATH_BANKS;
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, '看附圖算柱上的珠子，寫出它表示的三位數：',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        '百位 ' + d[0] + ' 粒、十位 ' + d[1] + ' 粒、個位 ' + d[2] + ' 粒，合起來是 ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['百', '十', '個']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', '三百零五', '三百五', '三百五十', '三十五'],
        ['608', '六百零八', '六百八', '六百八十', '六十八'],
        ['409', '四百零九', '四百九', '四百九十', '四十九'],
        ['702', '七百零二', '七百二', '七百二十', '七十二']
      ]);
      return H.mkQ(1, '把三位數「' + pack[0] + '」寫作中國數字（中文讀法）：',
        pack[1], [pack[2], pack[3], pack[4]],
        '十位是 0 必須讀作「零」，故讀作「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['五百零七', '507', '570', '57', '5007'],
        ['八百四十', '840', '804', '84', '480'],
        ['九百一十二', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, '把「' + pack[0] + '」寫作阿剌伯數字：',
        pack[1], [pack[2], pack[3], pack[4]],
        '對齊百、十、個三位寫出，空缺補 0，得 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, '在「' + num + '」中，數字「' + a + '」是在哪一個數位？',
        '百位', ['十位', '個位', '千位'],
        '由右起數第 3 位是百位，' + a + ' 代表 ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, '在「' + num + '」中，數字「' + b + '」所代表的數值是多少？',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' 在十位，代表 ' + b + ' 個十，即 ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, '由 ' + h + ' 個百、' + t + ' 個十和 ' + u + ' 個一組成的數是多少？',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' ＋ ' + (t * 10) + ' ＋ ' + u + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, '比較「' + a + '」和「' + b + '」，哪一個數較大？',
        String(b), [String(a), '一樣大', '無法比較'],
        '百位相同都是 ' + h + '，比較十位：5 ＞ 4，故 ' + b + ' 較大。', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, '按規律填數：' + start + '、' + (start + 50) + '、' + (start + 100) + '、□，□ 應填多少？',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        '每次加 50：' + (start + 100) + ' ＋ 50 ＝ ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, '按規律倒數：' + start + '、' + (start - 100) + '、' + (start - 200) + '、□，□ 應填多少？',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        '每次減 100，百位少 1 得 ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, '10 個「100」合起來是多少？',
        '1 000', ['100', '110', '10 000'],
        '10 個一百剛好滿一千（1 000）。', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, '下列哪一個三位數是「雙數」？',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        '看個位數字：個位是 0、2、4、6、8 的是雙數，只有 ' + even + ' 符合。', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, '「最大的三位數」和「最小的三位數」分別是多少？',
        '999 和 100', ['999 和 101', '998 和 100', '1000 和 100'],
        '最小三位數是 100，最大三位數是 999。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, '用數字卡「0、4、7」各一次，組成【最小的三位數】，答案是多少？（小心百位不能放 0！）',
        '407', ['047', '470', '704'],
        '百位不能是 0，須放最小的非零數字 4，十位立即放 0，得 407！',
        { mode: 'fill', trap: '組最小三位數百位不可為 0' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, '用數字卡「2、5、8」各一次，組成【最大的三位單數】，答案是多少？',
        '825', ['852', '582', '285'],
        '單數個位必放單數 5，剩下 8 和 2 放高位由大至小排，得 825（852 是雙數不合題意！）。',
        { mode: 'fill', trap: '最大單數須鎖定個位為奇數' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, '由「' + start + '」開始，逐一減 1 倒數 4 次，會到達哪一個數？',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: '跨百位倒數易跳錯十位' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, '在百、十、個三柱算柱上，把【4 粒珠】全部放上去，能表示出的「最小三位數」是多少？',
        '103', ['400', '130', '004'],
        '三位數百位最少要有 1 粒珠，餘下 3 粒全放個位才能最小：103！',
        { mode: 'fill', trap: '算柱最小三位數百位必留 1 粒' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, '把「508、580、805、850」由【大至小】排列（全對才給分）：',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        '留心題目要求由「大至小」排列：850 ＞ 805 ＞ 580 ＞ 508。',
        { mode: 'mc', trap: '方向由大至小勿誤排小至大' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, '數「' + num + '」裏面【合共】有多少個「10」？（留心百位也要拆成 10！）',
        tens + ' 個', [(tens % 10) + ' 個', Math.floor(tens / 10) + ' 個', num + ' 個'],
        '每 100 有 10 個 10，故 ' + num + ' 合共有 ' + tens + ' 個 10（切勿只看十位數字 ' + (tens % 10) + '！）。',
        { mode: 'fill', trap: '只看十位數而忘計百位含有的十' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '（應用題）手工紙每 50 張一包，老師需要 320 張手工紙派給學生，最少要買多少包？買回來會多出多少張？',
        '最少買 7 包，多出 30 張', ['最少買 6 包，多出 20 張', '最少買 7 包，多出 20 張', '最少買 8 包，多出 80 張'],
        '6 包只有 300 張不夠；7 包有 350 張足夠，多出 350 － 320 ＝ 30 張！',
        { mode: 'mc', trap: '整包購買不足須多買 1 包' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '（思考題）猜一個三位數：① 它是雙數；② 百位數字是最大的一位數；③ 十位數字比個位數字大 2；④ 各位數字加起來等於 15。這個三位數是多少？',
        '942', ['924', '951', '960'],
        '百位是 9，十位＋個位 ＝ 15 － 9 ＝ 6；又十位比個位大 2，故十位 4、個位 2（雙數），答案 942！',
        { mode: 'mc', trap: '多條件推理數位組合' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        '由個位起對齊相加並進位：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        '個位滿 10 進十位，十位滿 10 進百位，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        '對齊數位退位相減：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝（留意個位對齊個位！）',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        '個位對齊個位、十位對齊十位：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' 個百加 ' + (b / 100) + ' 個百 ＝ ' + ((a + b) / 100) + ' 個百 ＝ ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, '已知 ' + a + ' ＋ ' + b + ' ＝ ' + sum + '，那麼 ' + sum + ' － ' + b + ' 等於多少？',
        String(a), [String(b), String(sum), String(a + 10)],
        '加法與減法互為逆運算，和減去其中一個加數必得另一個加數 ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, '玩具車售 ' + p1 + ' 元，積木盒售 ' + p2 + ' 元，買這兩件玩具共須付多少元？',
        tot + ' 元', [Math.abs(p1 - p2) + ' 元', (tot - 10) + ' 元', (tot + 100) + ' 元'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, '書架上層有故事書 ' + a + ' 本，下層有 ' + b + ' 本。上層比下層多多少本？',
        diff + ' 本', [(a + b) + ' 本', (diff + 10) + ' 本', (diff - 10) + ' 本'],
        a + ' － ' + b + ' ＝ ' + diff + ' 本。', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, '填空：□ ＋ ' + a + ' ＝ ' + b + '，方格 □ 應填多少？',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ ＝ ' + b + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        '500', ['400', '490', '510'],
        '個位和十位連續滿十進位，剛好湊成 500。', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        '百位相減後變成 0 不須寫出，答案是兩位數 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, '計算：' + h + ' － ' + b + ' ＝（小心十位是 0 須向百位借 1 變 9！）',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' 的個位不夠減，從百位借 1 後十位變 9、個位變 10：' + h + ' － ' + b + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '整百退位忘記十位變 9' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, '計算：' + a + ' － ' + b + ' ＝（小心十位 0 退位！）',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        '個位不夠減向十位借 1（十位 0 須再向百位借 1 變 9）：' + a + ' － ' + b + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '中間零跨位借位' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + '有儲蓄 ' + a + ' 元，比' + p[1] + '「多」' + diff + ' 元。' + p[1] + '有儲蓄多少元？',
        b + ' 元', [(a + diff) + ' 元', (b + 10) + ' 元', (b - 10) + ' 元'],
        p[0] + '較多，即' + p[1] + '較少，用減法：' + a + ' － ' + diff + ' ＝ ' + b + ' 元（切勿見「多」就相加！）。',
        { mode: 'fill', trap: '逆向比較見多反減' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, '男生有 ' + a + ' 人，比女生「少」' + diff + ' 人。女生有多少人？',
        b + ' 人', [(a - diff) + ' 人', (b - 10) + ' 人', (a + b) + ' 人'],
        '男生較少，即女生較多，用加法：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' 人（切勿見「少」就相減！）。',
        { mode: 'fill', trap: '逆向比較見少反加' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, '填空：' + a + ' － □ ＝ ' + b + '，方格 □ 應填多少？',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '減數 ＝ 被減數 － 差 ＝ ' + a + ' － ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '未知減數誤用加法' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, '店內有蘋果 ' + apples + ' 個、橙 ' + oranges + ' 個和朱古力 ' + chocs + ' 盒。店內共有【水果】多少個？',
        tot + ' 個', [(tot + chocs) + ' 個', (apples + chocs) + ' 個', (oranges + chocs) + ' 個'],
        '朱古力不是水果（多餘資訊），水果總數 ＝ ' + apples + ' ＋ ' + oranges + ' ＝ ' + tot + ' 個！',
        { mode: 'fill', trap: '多餘資訊干擾（朱古力非水果）' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '（列式應用題）爸爸帶了 500 元，買了一對 ' + p1 + ' 元的波鞋和一個 ' + p2 + ' 元的背囊，應找回多少元？',
        change + ' 元', [tot + ' 元', (500 - p1) + ' 元', (change + 10) + ' 元'],
        '橫式：500 － ' + p1 + ' － ' + p2 + ' ＝ ' + (500 - p1) + ' － ' + p2 + ' ＝ ' + change + ' 元。',
        { mode: 'word', trap: '兩步購物連減找回' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '（思考題）小明計算「' + a + ' ＋ ' + b + '」時，不小心把 ' + b + ' 的十位「5」看成了「8」，他算出的錯誤結果比正確答案大了多少？',
        '30', ['3', '300', '80'],
        '十位多看了 8 － 5 ＝ 3 個十，所以結果大了 30！',
        { mode: 'mc', trap: '看錯十位差值為幾十而非幾' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' ＋ ' + b + ' ＝ ' + (a + b) + '，再加 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        '由左至右相減：' + a + ' － ' + b + ' ＝ ' + (a - b) + '，再減 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' － ' + c + ' ＝',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        '由左至右：' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '，再減 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        '由左至右：' + a + ' － ' + b + ' ＝ ' + (a - b) + '，再加 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, '巴士上原有 ' + start + ' 位乘客，到站後有 ' + off + ' 位下車，再有 ' + on + ' 位上車。現在巴士上有多少位乘客？',
        ans + ' 位', [(start - off - on > 0 ? start - off - on : start) + ' 位', (start + off + on) + ' 位', (ans + 2) + ' 位'],
        start + ' － ' + off + ' ＋ ' + on + ' ＝ ' + ans + ' 位。', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, '巧算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        '先湊整：' + a + ' ＋ ' + c + ' ＝ 100，再加 ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, '圖書館原有兒童故事書 ' + orig + ' 本，上午借出 ' + out + ' 本，下午同學歸還 ' + ret + ' 本。現在共有多少本？',
        ans + ' 本', [(orig - out - ret) + ' 本', (orig + out + ret) + ' 本', (ans + 10) + ' 本'],
        orig + ' － ' + out + ' ＋ ' + ret + ' ＝ ' + ans + ' 本。', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, '媽媽帶了 300 元，買菜用了 ' + p1 + ' 元，買生果用了 ' + p2 + ' 元，還餘多少元？',
        ans + ' 元', [(p1 + p2) + ' 元', (tot - p1 + p2) + ' 元', (ans + 10) + ' 元'],
        '300 － ' + p1 + ' － ' + p2 + ' ＝ ' + ans + ' 元。', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, '2A 班有 ' + c1 + ' 人、2B 班有 ' + c2 + ' 人、2C 班有 ' + c3 + ' 人，小二級這三班共有多少人？',
        ans + ' 人', [(c1 + c2) + ' 人', (ans + 10) + ' 人', (ans - 10) + ' 人'],
        c1 + ' ＋ ' + c2 + ' ＋ ' + c3 + ' ＝ ' + ans + ' 人。', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, '計算「120 － 40 ＋ 30」時，正確的計算次序是甚麼？',
        '由左至右：先算 120 － 40 ＝ 80，再算 80 ＋ 30 ＝ 110',
        ['先算 40 ＋ 30 ＝ 70，再算 120 － 70 ＝ 50', '先算 120 ＋ 30 ＝ 150，再減 40 必須改作減 70', '哪個容易就先算後面'],
        '沒有括號的加減混合必須「由左至右」依次計算！先算後面 40＋30 會算出錯誤答案 50。', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, '花店原有 400 枝玫瑰，上午賣出 ' + sold + ' 枝，中午新運到 ' + restock + ' 枝。現在花店有玫瑰多少枝？',
        ans + ' 枝', [(start - sold) + ' 枝', (start + sold - restock) + ' 枝', (ans + 10) + ' 枝'],
        '400 － ' + sold + ' ＋ ' + restock + ' ＝ ' + ans + ' 枝。', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + '有 ' + a + ' 元，' + p[1] + '有 ' + b + ' 元，兩人合買一份售 ' + price + ' 元的生日禮物後，還餘下多少元？',
        ans + ' 元', [(a + b) + ' 元', (a + b + price) + ' 元', (ans + 10) + ' 元'],
        a + ' ＋ ' + b + ' － ' + price + ' ＝ ' + ans + ' 元。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, '計算：' + a + ' － ' + b + ' ＋ ' + c + ' ＝（極高頻陷阱：切勿先算 ' + b + ' ＋ ' + c + ' ＝ 100！）',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        '由左至右計算：' + a + ' － ' + b + ' ＝ ' + (a - b) + '，再加 ' + c + ' 得 ' + ans + '（誤先加 ' + b + '＋' + c + ' 會錯得 ' + (a - 100) + '！）。',
        { mode: 'fill', trap: 'a－b＋c 誤先湊整 b＋c' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, '計算：' + a + ' － ' + b + ' ＋ ' + c + ' ＝（提示：可把「＋' + c + '」連同加號搬到前面先算！）',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        '帶符號搬家：' + a + ' ＋ ' + c + ' － ' + b + ' ＝ ' + (a + c) + ' － ' + b + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '帶符號搬家調整次序' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, '車廂內到站後有 ' + off + ' 人下車、' + on + ' 人上車，現在車廂內共有 ' + now + ' 人。請問巴士【原來】有多少位乘客？',
        orig + ' 位', [(now - off + on) + ' 位', (now + off + on) + ' 位', (orig + 2) + ' 位'],
        '倒推還原：上車的要減去、下車的要加回：' + now + ' － ' + on + ' ＋ ' + off + ' ＝ ' + orig + ' 位！',
        { mode: 'fill', trap: '倒推原來人數加減號相反' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, '巧算：' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(a - b + c), String(310), String(290)],
        '連減兩數 ＝ 減去兩數之和：500 － (' + b + ' ＋ ' + c + ') ＝ 500 － 200 ＝ 300！',
        { mode: 'fill', trap: '連減湊整與 a－b＋c 區別' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, '乙盒有波子 ' + b + ' 粒，甲盒比乙盒多 ' + d1 + ' 粒，丙盒比甲盒少 ' + d2 + ' 粒。丙盒有波子多少粒？',
        c + ' 粒', [(b - d2) + ' 粒', (b + d1 + d2) + ' 粒', a + ' 粒'],
        '先求甲盒 ＝ ' + b + ' ＋ ' + d1 + ' ＝ ' + a + ' 粒；再求丙盒 ＝ ' + a + ' － ' + d2 + ' ＝ ' + c + ' 粒。',
        { mode: 'fill', trap: '兩步連環比較看清參照對象' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, '計算：400 － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 － ' + b + ' ＝ ' + (400 - b) + '，再減 ' + c + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '整百退位後再連減' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '（列式應用題）小一級有 ' + a + ' 人，小二級有 ' + b + ' 人，小三級有 ' + c + ' 人。小一和小二兩級的總人數比小三級多多少人？',
        diff + ' 人', [(a + b) + ' 人', (a + b + c) + ' 人', (diff + 10) + ' 人'],
        '橫式：' + a + ' ＋ ' + b + ' － ' + c + ' ＝ ' + (a + b) + ' － ' + c + ' ＝ ' + diff + ' 人。',
        { mode: 'word', trap: '兩組總和再與第三組求差' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '（思考題）甲籃原本比乙籃多一些蘋果。媽媽從甲籃拿了 ' + move + ' 個蘋果放到乙籃後，兩籃的蘋果剛好一樣多。請問甲籃【原來】比乙籃多多少個蘋果？',
        diff + ' 個', [move + ' 個', (move + 10) + ' 個', (move * 4) + ' 個'],
        '甲少 ' + move + ' 個同時乙多 ' + move + ' 個，兩籃差距縮短了 ' + move + ' ＋ ' + move + ' ＝ ' + diff + ' 個，故原來多 ' + diff + ' 個！',
        { mode: 'mc', trap: '移多補少原差為移動數的 2 倍' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' ＋ ').slice(0, -3);
      return H.mkQ(1, '把連加算式「' + expr + '」改寫成乘法算式，並寫出答案：',
        n + ' × ' + times + ' ＝ ' + (n * times),
        [n + ' ＋ ' + times + ' ＝ ' + (n + times), n + ' × ' + (times - 1) + ' ＝ ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' ＝ ' + (n * (times + 1))],
        '有 ' + times + ' 個 ' + n + ' 相加，寫作 ' + n + ' × ' + times + ' ＝ ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, '計算：' + a + ' × ' + b + ' ＝',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, '填空：□ × ' + a + ' ＝ ' + prod + '，方格 □ 應填多少？',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        '背 ' + a + ' 的乘法表：' + x + ' × ' + a + ' ＝ ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, '下列哪一道算式的答案與「' + a + ' × ' + b + '」相等？',
        b + ' × ' + a, [a + ' ＋ ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        '乘法交換律：交換被乘數與乘數位置，積不變（' + a + ' × ' + b + ' ＝ ' + b + ' × ' + a + '）。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, '計算：' + a + ' × 0 ＝',
        '0', [String(a), '1', String(a * 10)],
        '0 個 ' + a + ' 相加等於 0，任何數乘 0 都是 0。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, '計算：1 × ' + a + ' ＝',
        String(a), ['1', '0', String(a + 1)],
        '1 個 ' + a + ' 就是 ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, '每盒蛋撻有 ' + per + ' 個，媽媽買了 ' + boxes + ' 盒，共有蛋撻多少個？',
        tot + ' 個', [(per + boxes) + ' 個', (tot + per) + ' 個', (tot - boxes) + ' 個'],
        per + ' × ' + boxes + ' ＝ ' + tot + ' 個。', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? '螞蟻（每隻 6 條腿）' : '小狗（每隻 4 條腿）';
      return H.mkQ(1, '草地上有 ' + n + ' 隻' + ani + '，牠們合共有多少條腿？',
        (legs * n) + ' 條', [(legs + n) + ' 條', (legs * (n + 1)) + ' 條', (legs * (n - 1)) + ' 條'],
        legs + ' × ' + n + ' ＝ ' + (legs * n) + ' 條。', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' 個星期合共有多少天？',
        days + ' 天', [(weeks * 5) + ' 天', (weeks + 7) + ' 天', (days + 7) + ' 天'],
        '1 星期 ＝ 7 天，' + weeks + ' × 7 ＝ ' + days + ' 天。', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, '每張貼紙簿可貼 10 張貼紙，' + n + ' 本貼紙簿合共可貼多少張貼紙？',
        (n * 10) + ' 張', [(n + 10) + ' 張', (n * 5) + ' 張', (n * 10 + 10) + ' 張'],
        '10 × ' + n + ' ＝ ' + (n * 10) + ' 張。', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, '紅珠有 ' + base + ' 粒，藍珠的數量是紅珠的 ' + k + ' 倍，藍珠有多少粒？',
        ans + ' 粒', [(base + k) + ' 粒', (ans + base) + ' 粒', (ans - k) + ' 粒'],
        base + ' × ' + k + ' ＝ ' + ans + ' 粒。', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, '早會時學生排成 ' + r + ' 行，每行有 ' + c + ' 人，共有學生多少人？',
        tot + ' 人', [(r + c) + ' 人', (tot + r) + ' 人', (tot - c) + ' 人'],
        c + ' × ' + r + ' ＝ ' + tot + ' 人。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '「' + a + ' × ' + b + ' ＋ ' + a + '」等於「' + a + ' × □」，方格 □ 應填多少？',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' 個 ' + a + ' 再加 1 個 ' + a + '，共有 ' + (b + 1) + ' 個 ' + a + '，即 ' + a + ' × ' + (b + 1) + '！',
        { mode: 'fill', trap: '乘法意義：多加 1 個即乘數加 1' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, '比較「0 × ' + n + '」與「0 ＋ ' + n + '」，哪一個結果較大？',
        '0 ＋ ' + n + ' 較大', ['0 × ' + n + ' 較大', '兩者相等', '兩者都是 0'],
        '0 × ' + n + ' ＝ 0，但 0 ＋ ' + n + ' ＝ ' + n + '，故 0 ＋ ' + n + ' 較大！',
        { mode: 'mc', trap: '0 乘任何數為 0，0 加任何數不變' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + '和 ' + friends + ' 位朋友每人各買了 ' + each + ' 粒魚蛋，他們合共買了多少粒魚蛋？',
        tot + ' 粒', [(friends * each) + ' 粒', (each + friends) + ' 粒', (tot + each) + ' 粒'],
        '總人數 ＝ ' + name + '（1 人）＋ ' + friends + ' 位朋友 ＝ ' + people + ' 人！共買 ' + each + ' × ' + people + ' ＝ ' + tot + ' 粒。',
        { mode: 'fill', trap: '主角和 N 位朋友（漏計主角）' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, '鞋櫃裏放了 ' + pairs + ' 對波鞋，鞋櫃裏合共有多少【隻】波鞋？',
        tot + ' 隻', [pairs + ' 隻', (pairs + 2) + ' 隻', (pairs * 4) + ' 隻'],
        '1 對 ＝ 2 隻，' + pairs + ' 對 ＝ 2 × ' + pairs + ' ＝ ' + tot + ' 隻！',
        { mode: 'fill', trap: '隱藏數量（1 對＝2 隻）' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, '每枝筆售 ' + p + ' 元，小朗買了 ' + q + ' 枝，付 60 元，應找回多少元？',
        change + ' 元', [(p * q) + ' 元', (paid - p) + ' 元', (change + p) + ' 元'],
        '總價 ＝ ' + p + ' × ' + q + ' ＝ ' + (p * q) + ' 元；找回 ＝ 60 － ' + (p * q) + ' ＝ ' + change + ' 元（勿直接答總價！）。',
        { mode: 'fill', trap: '乘法後忘減原款求找回' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, '每個菠蘿包售 ' + p + ' 元，爸爸買了「半打」菠蘿包，共須付多少元？',
        tot + ' 元', [(p * 12) + ' 元', (p * 5) + ' 元', (p + 6) + ' 元'],
        '半打 ＝ 6 個，共須付 ' + p + ' × 6 ＝ ' + tot + ' 元。',
        { mode: 'fill', trap: '隱藏數量（半打＝6）' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '（思考題）校門前筆直的路上種了 ' + trees + ' 棵樹，每相鄰兩棵樹之間相距 ' + gap + ' 米。第 1 棵樹到最後一棵（第 ' + trees + ' 棵）樹相距多少米？（小心數間隔！）',
        dist + ' 米', [(trees * gap) + ' 米', ((trees + 1) * gap) + ' 米', (trees + gap) + ' 米'],
        trees + ' 棵樹之間只有 (' + trees + ' － 1) ＝ ' + (trees - 1) + ' 個間隔！距離 ＝ ' + gap + ' × ' + (trees - 1) + ' ＝ ' + dist + ' 米（切勿直接乘 ' + trees + '！）。',
        { mode: 'word', trap: '植樹間隔數＝棵數減 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 和 3 × 4', '2 × 5 和 3 × 4', '2 × 6 和 3 × 5', '2 × 7 和 3 × 4'],
        [18, '2 × 9 和 3 × 6', '2 × 8 和 3 × 6', '2 × 9 和 4 × 5', '3 × 5 和 2 × 9'],
        [24, '3 × 8 和 4 × 6', '3 × 7 和 4 × 6', '3 × 8 和 4 × 5', '4 × 7 和 3 × 8']
      ]);
      return H.mkQ(3, '（思考題）下列哪一組乘法算式的積都剛好等於「' + pack[0] + '」？',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' 的積同樣等於 ' + pack[0] + '。',
        { mode: 'mc', trap: '同積異乘法口訣配對' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        '想乘法口訣：' + d + ' × ' + q + ' ＝ ' + n + '，所以商是 ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, '把 ' + n + ' 粒糖平均分給 ' + d + ' 位小朋友，每人分得多少粒？',
        q + ' 粒', [(q + 1) + ' 粒', (n - d) + ' 粒', (q - 1) + ' 粒'],
        n + ' ÷ ' + d + ' ＝ ' + q + ' 粒。', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, '有 ' + tot + ' 個蘋果，每 ' + per + ' 個裝成一袋，剛好可裝成多少袋？',
        bags + ' 袋', [per + ' 袋', (bags + 1) + ' 袋', (tot - per) + ' 袋'],
        tot + ' ÷ ' + per + ' ＝ ' + bags + ' 袋。', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, '根據乘法算式「' + a + ' × ' + b + ' ＝ ' + prod + '」，可以寫出哪一道除法算式？',
        prod + ' ÷ ' + a + ' ＝ ' + b,
        [a + ' ÷ ' + b + ' ＝ ' + prod, prod + ' ÷ ' + a + ' ＝ ' + a, b + ' ÷ ' + a + ' ＝ ' + prod],
        '積除以其中一個因數等於另一個因數：' + prod + ' ÷ ' + a + ' ＝ ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, '在除法算式「' + n + ' ÷ ' + d + ' ＝ ' + q + '」中，除數和商分別是多少？',
        '除數是 ' + d + '，商是 ' + q,
        ['除數是 ' + n + '，商是 ' + d, '除數是 ' + q + '，商是 ' + d, '除數是 ' + d + '，商是 ' + n],
        n + ' 是被除數，' + d + ' 是除數，' + q + ' 是商。', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, '計算：' + a + ' ÷ ' + a + ' ＝',
        '1', ['0', String(a), String(a * a)],
        '把 ' + a + ' 件物品平均分給 ' + a + ' 人，每人分得 1 件！', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, '計算：' + a + ' ÷ 1 ＝',
        String(a), ['1', '0', String(a - 1)],
        '任何數除以 1 仍得原數 ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, '計算：0 ÷ ' + d + ' ＝',
        '0', [String(d), '1', String(d - 1)],
        '空碟子裏有 0 粒糖，分給 ' + d + ' 人每人分得 0 粒。', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, '買 ' + q + ' 支相同的原子筆共付 ' + tot + ' 元，平均每支原子筆售多少元？',
        p + ' 元', [(p + 1) + ' 元', (tot - q) + ' 元', (p - 1) + ' 元'],
        tot + ' ÷ ' + q + ' ＝ ' + p + ' 元。', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, '從 ' + n + ' 裏面連續減去 ' + d + '，要減多少次才剛好變成 0？',
        q + ' 次', [d + ' 次', (q + 1) + ' 次', (n - d) + ' 次'],
        '除法就是連減的簡便算法：' + n + ' ÷ ' + d + ' ＝ ' + q + ' 次。', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, '籃子內有 ' + a + ' 個橙和 ' + b + ' 個蘋果，橙的數量是蘋果的多少倍？',
        k + ' 倍', [(a - b) + ' 倍', (k + 1) + ' 倍', b + ' 倍'],
        a + ' ÷ ' + b + ' ＝ ' + k + ' 倍。', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' 天等於多少個星期？',
        w + ' 個星期', [(w + 1) + ' 個星期', (days - 7) + ' 個星期', (w - 1) + ' 個星期'],
        days + ' ÷ 7 ＝ ' + w + ' 個星期。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, '填空：□ ÷ ' + a + ' ＝ ' + b + '，方格 □ 應填多少？（小心不要用除法！）',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        '被除數 ＝ 除數 × 商 ＝ ' + a + ' × ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '求被除數須用乘法' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, '填空：' + a + ' ÷ □ ＝ ' + b + '，方格 □ 應填多少？',
        String(x), [String(a - b), String(x + 1), String(b)],
        '除數 ＝ 被除數 ÷ 商 ＝ ' + a + ' ÷ ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '求未知除數誤用減法或乘法' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + '和 ' + friends + ' 位朋友平分 ' + tot + ' 張貼紙，每人分得多少張？',
        each + ' 張', [Math.round(tot / friends) + ' 張', (each + 1) + ' 張', (tot - friends) + ' 張'],
        '共有 ' + name + '（1 人）＋ ' + friends + ' 位朋友 ＝ ' + people + ' 人！每人分得 ' + tot + ' ÷ ' + people + ' ＝ ' + each + ' 張。',
        { mode: 'fill', trap: '主角和 N 位朋友平分（除數為 N＋1）' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, '故事書有 ' + a + ' 本，故事書的數量是漫畫書的 ' + k + ' 倍。漫畫書有多少本？',
        b + ' 本', [(a - k) + ' 本', (a + k) + ' 本', (b + 1) + ' 本'],
        '故事書多、漫畫書少，求漫畫書須用除法：' + a + ' ÷ ' + k + ' ＝ ' + b + ' 本（見「倍」勿誤乘！）。',
        { mode: 'fill', trap: '逆向倍數誤用乘法' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, '下列哪一道算式是「有意義而且答案等於 0」的？',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 － 0'],
        '0 可以作被除數（0 ÷ 6 ＝ 0），但 0 絕對不能作除數（6 ÷ 0 無意義）！',
        { mode: 'mc', trap: '0 不可作除數' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, '把一條長 ' + len + ' 厘米的絲帶對摺一次，再對摺一次（共對摺兩次），剪開後每段長多少厘米？',
        ans + ' 厘米', [(len / 2) + ' 厘米', (len - 2) + ' 厘米', (ans + 2) + ' 厘米'],
        '對摺 1 次變 2 段，對摺 2 次變 2 × 2 ＝ 4 段！每段長 ' + len + ' ÷ 4 ＝ ' + ans + ' 厘米（不是除以 2！）。',
        { mode: 'fill', trap: '對摺兩次變 4 段而非 2 段' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '（列式應用題）老師有紅蘋果 ' + a + ' 個和青蘋果 ' + b + ' 個，把全部蘋果平均分成 ' + d + ' 碟，每碟有多少個蘋果？',
        each + ' 個', [tot + ' 個', (each + 1) + ' 個', (each - 1) + ' 個'],
        '總數 ＝ ' + a + ' ＋ ' + b + ' ＝ ' + tot + ' 個；每碟 ＝ ' + tot + ' ÷ ' + d + ' ＝ ' + each + ' 個。',
        { mode: 'word', trap: '兩步應用：先合共再均分' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '（思考題）把一條長 ' + tot + ' 厘米的木條均勻地「鋸了 ' + cuts + ' 刀」，每小段木條長多少厘米？（小心：鋸 ' + cuts + ' 刀會變成幾段？）',
        each + ' 厘米', [Math.round(tot / cuts) + ' 厘米', (each + 1) + ' 厘米', (tot - cuts) + ' 厘米'],
        '鋸 ' + cuts + ' 刀會分成 ' + cuts + ' ＋ 1 ＝ ' + segs + ' 段！每段長 ' + tot + ' ÷ ' + segs + ' ＝ ' + each + ' 厘米（切勿直接除以 ' + cuts + '！）。',
        { mode: 'word', trap: '鋸木段數＝刀數加 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝（寫出商和餘數）',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' ＝ ' + (d * q) + '，餘下 ' + n + ' － ' + (d * q) + ' ＝ ' + r + '（' + r + ' ＜ ' + d + '）。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, '在有餘數的除法算式「□ ÷ ' + d + ' ＝ 6 … ★」中，餘數 ★ 最大可以是多少？',
        String(d - 1), [String(d), String(d + 1), '1'],
        '餘數必須比除數小，故最大餘數 ＝ ' + d + ' － 1 ＝ ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, '下列哪一道有餘數除法算式是【錯誤】的？',
        '31 ÷ 6 ＝ 4 … 7', ['31 ÷ 6 ＝ 5 … 1', '29 ÷ 6 ＝ 4 … 5', '25 ÷ 6 ＝ 4 … 1'],
        '31 ÷ 6 ＝ 4 … 7 中，餘數 7 大於除數 6，代表商不夠大（應商 5 餘 1）！', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '把 ' + n + ' 粒波子平均分給 ' + d + ' 位小朋友，每人分得 ' + q + ' 粒後，還餘下多少粒？',
        r + ' 粒', [q + ' 粒', (d - r) + ' 粒', (r + 1) + ' 粒'],
        n + ' ÷ ' + d + ' ＝ ' + q + ' … ' + r + '，還餘下 ' + r + ' 粒。', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, '有 ' + n + ' 個橙，每 ' + per + ' 個裝成一袋，最多可裝滿多少袋？還餘多少個？',
        q + ' 袋，餘 ' + r + ' 個', [r + ' 袋，餘 ' + q + ' 個', (q + 1) + ' 袋，餘 0 個', (q - 1) + ' 袋，餘 ' + (r + per) + ' 個'],
        n + ' ÷ ' + per + ' ＝ ' + q + '（袋）… ' + r + '（個）。', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '一個數除以 ' + d + '，商是 ' + q + '，餘數是 ' + r + '。這個數是多少？',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        '被除數 ＝ ' + d + ' × ' + q + ' ＋ ' + r + ' ＝ ' + (d * q) + ' ＋ ' + r + ' ＝ ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' 天等於多少個星期零多少天？',
        w + ' 個星期零 ' + r + ' 天', [(w + 1) + ' 個星期零 ' + r + ' 天', r + ' 個星期零 ' + w + ' 天', w + ' 個星期零 ' + (7 - r) + ' 天'],
        days + ' ÷ 7 ＝ ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, '下列哪一個數除以 ' + d + ' 之後「沒有餘數」？',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' ＝ ' + (good / d) + '，剛好整除無餘數。', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, '在「□ ÷ ▲ ＝ 5 … ' + r + '」中，除數 ▲ 【最少】是多少？',
        String(r + 1), [String(r), String(r - 1), '1'],
        '除數必須大於餘數 ' + r + '，故除數最少是 ' + r + ' ＋ 1 ＝ ' + (r + 1) + '！', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, '把任何一個「單數」（例如 ' + odd + '）除以 2，餘數一定是甚麼？',
        '1', ['0', '2', '3'],
        '雙數除以 2 餘 0，單數除以 2 必餘 1。', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, '方格 □ 內最大可填上甚麼整數，使「□ × ' + d + ' ＜ ' + n + '」成立？',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' ＝ ' + (d * q) + ' ＜ ' + n + '，而 ' + (q + 1) + ' × ' + d + ' ＝ ' + (d * (q + 1)) + ' ＞ ' + n + '，故最大填 ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, '每張貼紙售 ' + p + ' 元，小晴有 ' + money + ' 元，最多可買多少張？還餘多少元？',
        q + ' 張，餘 ' + r + ' 元', [(q + 1) + ' 張，餘 0 元', r + ' 張，餘 ' + q + ' 元', q + ' 張，餘 ' + (p - r) + ' 元'],
        money + ' ÷ ' + p + ' ＝ ' + q + '（張）… ' + r + '（元）。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, '有 ' + people + ' 位小朋友坐的士去公園，每輛的士最多坐 ' + cap + ' 人。最少需要多少輛的士？',
        (full + 1) + ' 輛', [full + ' 輛', (full + 2) + ' 輛', r + ' 輛'],
        people + ' ÷ ' + cap + ' ＝ ' + full + '（輛）… ' + r + '（人）；餘下 ' + r + ' 人仍要多坐 1 輛（進一法），最少需 ' + (full + 1) + ' 輛！',
        { mode: 'fill', trap: '餘數進一法（最少需要）' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, '每 ' + need + ' 朵花紮成一束，花店有 ' + tot + ' 朵花，最多可紮成多少束完整的花束？',
        q + ' 束', [(q + 1) + ' 束', r + ' 束', (q - 1) + ' 束'],
        tot + ' ÷ ' + need + ' ＝ ' + q + '（束）… ' + r + '（朵）；餘下 ' + r + ' 朵不夠紮 1 束（去尾法），最多紮 ' + q + ' 束！',
        { mode: 'fill', trap: '餘數去尾法（最多可做）' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, '老師有 ' + tot + ' 粒糖，想平均分給 ' + d + ' 位同學而沒有剩餘。老師最少要「再買多」多少粒糖？',
        add + ' 粒', [r + ' 粒', d + ' 粒', (add + d) + ' 粒'],
        tot + ' ÷ ' + d + ' ＝ ' + q + ' … ' + r + '；已有餘數 ' + r + ' 粒，再買 ' + d + ' － ' + r + ' ＝ ' + add + ' 粒就剛好湊夠多派一輪！',
        { mode: 'fill', trap: '補足餘數（除數減餘數）' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, '盒內有 ' + tot + ' 塊餅乾，每 ' + d + ' 塊裝一包。最少要「拿走」多少塊，剩下的才剛好能裝滿整數包？',
        r + ' 塊', [(d - r) + ' 塊', q + ' 塊', d + ' 塊'],
        tot + ' ÷ ' + d + ' ＝ ' + q + ' … ' + r + '；把多出的餘數 ' + r + ' 塊拿走就剛好整除！',
        { mode: 'fill', trap: '區分拿走（餘數）與加多（除數減餘數）' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, '在「□ ÷ ' + d + ' ＝ ' + q + ' … ★」中，被除數 □ 【最大】可以是多少？',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        '要使被除數最大，餘數須取最大值 (' + d + ' － 1) ＝ ' + maxR + '：□ ＝ ' + d + ' × ' + q + ' ＋ ' + maxR + ' ＝ ' + maxN + '！',
        { mode: 'fill', trap: '最大被除數須取最大餘數 d－1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['紅色', '黃色', '藍色', '綠色'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, '禮堂彩旗按「紅、黃、藍、綠、紅、黃、藍、綠…」4 色依次重複排列，第 ' + n + ' 面彩旗是甚麼顏色？',
        ans, colors.filter(function (c) { return c !== ans; }),
        '每 4 面一組：' + n + ' ÷ 4 ＝ ' + Math.floor(n / 4) + ' 組餘 ' + r + ' 面，餘 ' + r + ' 對應每組第 ' + (r || 4) + ' 個顏色——' + ans + '！',
        { mode: 'mc', trap: '週期問題用餘數對應位置' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['紅珠', '黃珠', '藍珠', '白珠', '綠珠'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '（思考題）一條手鏈按「紅、黃、藍、白、綠」5 粒一組重複穿成，第 ' + n + ' 粒是甚麼顏色的珠子？（小心沒有餘數！）',
        '綠珠', ['紅珠', '黃珠', '白珠'],
        n + ' ÷ 5 ＝ ' + (n / 5) + ' 組剛好沒有餘數，代表這粒正是第 ' + (n / 5) + ' 組的【最後一粒】——綠珠（切勿誤答第 1 粒紅珠！）。',
        { mode: 'mc', trap: '週期整除（餘 0）對應組尾最後一項' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '（列式應用題）2A 班有男生 ' + boys + ' 人和女生 ' + girls + ' 人去划艇，每艘小艇最多載 ' + cap + ' 人。全班最少需要租多少艘小艇？',
        boats + ' 艘', [Math.floor(tot / cap) + ' 艘', (boats + 1) + ' 艘', (tot % cap) + ' 艘'],
        '總人數 ＝ ' + boys + ' ＋ ' + girls + ' ＝ ' + tot + ' 人；' + tot + ' ÷ ' + cap + ' ＝ ' + Math.floor(tot / cap) + '（艘）… ' + (tot % cap) + '（人）；進一法最少需 ' + boats + ' 艘。',
        { mode: 'word', trap: '先加總人數再用進一法租船' });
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
  var B = root.LM_MATH_BANKS;
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, '看附圖算柱上的算珠，寫出它表示的四位數：',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        '千位 ' + d[0] + '、百位 ' + d[1] + '、十位 ' + d[2] + '、個位 ' + d[3] + '，寫作 ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['千', '百', '十', '個']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', '三千零四十五', '三千四十五', '三千零四五', '三百四十五'],
        ['5 208', '五千二百零八', '五千二百八', '五千零二百零八', '五千二百八十'],
        ['7 060', '七千零六十', '七千六十', '七千零六', '七千六百']
      ]);
      return H.mkQ(1, '把四位數「' + pack[0] + '」寫作中國數字（中文讀法）：',
        pack[1], [pack[2], pack[3], pack[4]],
        '中間的 0 必須讀作「零」，末尾的 0 不讀，讀作「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', '四千零六', '四千零零六', '四千六十', '四千六百'],
        ['6 009', '六千零九', '六千零零九', '六千九十', '六百零九'],
        ['8 003', '八千零三', '八千零零三', '八千三十', '八千三百']
      ]);
      return H.mkQ(1, '把四位數「' + pack[0] + '」寫作中國數字（中文讀法）：',
        pack[1], [pack[2], pack[3], pack[4]],
        '中間連續兩個 0 只讀一個「零」，讀作「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['二千零五十', '2 050', '2 500', '2 005', '250'],
        ['五千三百零四', '5 304', '5 340', '5 034', '534'],
        ['九千零八', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, '把「' + pack[0] + '」寫作阿剌伯數字：',
        pack[1], [pack[2], pack[3], pack[4]],
        '對齊千、百、十、個四個數位補齊 0，得 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, '在「' + num + '」中，數字「' + a + '」是在哪一個數位？',
        '千位', ['百位', '十位', '萬位'],
        '由右起數第 4 位是千位，' + a + ' 代表 ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, '在「' + num + '」中，數字「' + b + '」所代表的數值是多少？',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' 在百位，代表 ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, '計算：' + (th * 1000) + ' ＋ ' + (t * 10) + ' ＋ ' + u + ' ＝',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        '百位沒有數須補 0，合起來得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, '比較「' + a + '」和「' + b + '」，哪一個較大？',
        String(b), [String(a), '一樣大', '無法比較'],
        '千位相同，百位 9 ＞ 8，故 ' + b + ' 較大。', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, '按規律順數：' + start + '、' + (start + 500) + '、' + (start + 1000) + '、□，□ 應填多少？',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        '每次加 500：' + (start + 1000) + ' ＋ 500 ＝ ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, '多少個「' + unit + '」合起來剛好等於 1 000？',
        cnt + ' 個', [(cnt * 2) + ' 個', (cnt + 1) + ' 個', (cnt === 10 ? 100 : 10) + ' 個'],
        unit + ' × ' + cnt + ' ＝ 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, '「最小的四位數」比「最大的三位數」大多少？',
        '1', ['10', '100', '1 000'],
        '1 000 － 999 ＝ 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, '由 ' + th + ' 個千和 ' + t + ' 個十組成的數是多少？',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' ＋ ' + (t * 10) + ' ＝ ' + ans + '（百位與個位補 0）。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, '下列哪一個四位數讀作中國數字時，【不需要讀出任何一個「零」】？',
        '3 400', ['3 040', '3 404', '3 004'],
        '3 400 的兩個 0 都在末尾不須讀（讀「三千四百」）；其餘三數中間皆有 0 必讀「零」！',
        { mode: 'mc', trap: '末尾零不讀、中間零必讀' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, '用數字卡「0、3、6、8」各一次，組成【最小的四位數】，答案是多少？',
        '3 068', ['0 368', '3 608', '3 680'],
        '千位不能放 0，先放最小非零數字 3，百位緊接放 0，其餘從小到大排得 3 068！',
        { mode: 'fill', trap: '組最小四位數千位不可為 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, '用數字卡「1、4、7、9」各一次，組成【最大的四位雙數】，答案是多少？',
        '9 714', ['9 741', '9 471', '7 914'],
        '雙數個位必放雙數 4，其餘 9、7、1 由大至小放高位，得 9 714（9 741 是單數！）。',
        { mode: 'fill', trap: '最大雙數須鎖定個位為偶數' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, '由「' + start + '」開始，每次減 1 倒數 4 次，會到達哪一個數？',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: '跨千位倒數連續退位' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, '把「4 080、4 008、4 800、4 088」由【小至大】排列（全對才給分）：',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        '先比百位再比十位與個位：4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800。',
        { mode: 'mc', trap: '多零四位數大小排序' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, '數「' + num + '」裏面【合共】包含多少個「100」？',
        h + ' 個', [(h % 10) + ' 個', Math.floor(h / 10) + ' 個', (h * 10) + ' 個'],
        '每 1 000 有 10 個 100，故 ' + num + ' 合共包含 ' + h + ' 個 100（勿只看百位數字！）。',
        { mode: 'fill', trap: '只看百位數忘計千位含有的百' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '（思考題）在千、百、十、個四柱算柱上，把【5 粒算珠】全部放上去，能表示出的「最大四位數」和「最小四位數」分別是多少？',
        '最大 5 000，最小 1 004', ['最大 5 000，最小 1 040', '最大 5 555，最小 1 004', '最大 4 100，最小 1 004'],
        '全放千位得最大 5 000；千位留 1 粒、餘下 4 粒全放個位得最小 1 004！',
        { mode: 'mc', trap: '算柱限定珠數組最大與最小四位數' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '（思考題）用數字卡「1、5、8、9」各一次，組成一個【最接近 6 000】的四位數，答案是多少？',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 與 6 000 只相差 19，是所有排列中最接近 6 000 的！',
        { mode: 'mc', trap: '最接近 6000 須用 59XX 盡量放大' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' 米（m）等於多少厘米（cm）？',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 米 ＝ 100 厘米，故 ' + m + ' 米 ＝ ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' 厘米等於多少米？',
        m + ' 米', [(m * 10) + ' 米', (m * 100) + ' 米', (m + 1) + ' 米'],
        '每 100 厘米等於 1 米，故 ' + (m * 100) + ' 厘米 ＝ ' + m + ' 米。', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '「' + m + ' 米 ' + cm + ' 厘米」等於多少厘米？',
        tot + ' 厘米', [(m * 10 + cm) + ' 厘米', (m + cm) + ' 厘米', (tot + 10) + ' 厘米'],
        m + ' 米 ＝ ' + (m * 100) + ' 厘米，加 ' + cm + ' 厘米 ＝ ' + tot + ' 厘米。', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' 厘米等於多少米多少厘米？',
        m + ' 米 ' + cm + ' 厘米', [cm + ' 米 ' + m + ' 厘米', (m * 10) + ' 米 ' + cm + ' 厘米', (m + 1) + ' 米 ' + cm + ' 厘米'],
        tot + ' cm ＝ ' + (m * 100) + ' cm ＋ ' + cm + ' cm ＝ ' + m + ' 米 ' + cm + ' 厘米。', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['一枝鉛筆的長度（約 16 單位）', '厘米（cm）', '米（m）', '克（g）', '升（L）'],
        ['課室黑板的長度（約 4 單位）', '米（m）', '厘米（cm）', '公斤（kg）', '毫升（mL）'],
        ['一輛雙層巴士的高度（約 4 單位）', '米（m）', '厘米（cm）', '克（g）', '分鐘'],
        ['一本故事書的闊度（約 18 單位）', '厘米（cm）', '米（m）', '公斤（kg）', '小時']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」，括號內最適合填入哪一個長度單位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '較短物件用厘米（cm）；黑板、巴士、旗杆、泳池用米（m）。', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, '「半米」等於多少厘米？',
        '50 厘米', ['5 厘米', '500 厘米', '10 厘米'],
        '1 米 ＝ 100 厘米，半米 ＝ 100 ÷ 2 ＝ 50 厘米。', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, '紅繩長 ' + a + ' cm，藍繩長 ' + b + ' cm，兩條繩合共長多少米多少厘米？',
        '1 米 ' + (tot - 100) + ' 厘米', ['1 米 ' + tot + ' 厘米', '2 米 ' + (tot - 100) + ' 厘米', (tot - 100) + ' 厘米'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' cm ＝ 1 米 ' + (tot - 100) + ' 厘米。', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, '一條長 1 米的絲帶，剪去 ' + cut + ' 厘米後，還餘多少厘米？',
        rem + ' 厘米', [(cut - 1) + ' 厘米', (rem + 10) + ' 厘米', (100 + cut) + ' 厘米'],
        '1 米 ＝ 100 厘米；100 － ' + cut + ' ＝ ' + rem + ' 厘米。', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + '身高 1 米 35 厘米，' + p[1] + '身高 128 厘米。誰較高？高多少厘米？',
        p[0] + '較高，高 ' + diff + ' 厘米', [p[1] + '較高，高 ' + diff + ' 厘米', p[0] + '較高，高 17 厘米', '兩人一樣高'],
        '1 米 35 厘米 ＝ 135 厘米 ＞ 128 厘米，高 135 － 128 ＝ ' + diff + ' 厘米。', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, '要量度學校操場跑道的長度，選用哪一種量度工具最方便？',
        '滾輪（或拉尺）', ['15 厘米短間尺', '三角尺', '磅秤'],
        '較長距離適合用滾輪或長拉尺量度。', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, '甲繩長 ' + a + ' cm，乙繩長 ' + b + ' cm，再加一條長多少 cm 的丙繩，三條合共剛好是 2 米？',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 米 ＝ 200 cm；200 － ' + a + ' － ' + b + ' ＝ ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, '小明每一步長 50 厘米，他走多少步剛好是 ' + m + ' 米？',
        steps + ' 步', [m + ' 步', (steps * 2) + ' 步', (steps + 1) + ' 步'],
        m + ' 米 ＝ ' + (m * 100) + ' 厘米；' + (m * 100) + ' ÷ 50 ＝ ' + steps + ' 步。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '「' + m + ' 米 ' + cm + ' 厘米」等於多少厘米？（小心十位要補 0！）',
        tot + ' 厘米', [(m * 10 + cm) + ' 厘米', (m * 100 + cm * 10) + ' 厘米', (m + cm) + ' 厘米'],
        m + ' 米 ＝ ' + (m * 100) + ' 厘米，加 ' + cm + ' 厘米 ＝ ' + tot + ' 厘米（不是 ' + (m * 10 + cm) + ' 或 ' + (m * 100 + cm * 10) + ' 厘米！）。',
        { mode: 'fill', trap: '米化厘米漏補十位 0' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, '比較「' + m + ' 米 ' + cm + ' 厘米」和「' + v2 + ' 厘米」，哪一個較長？',
        v2 + ' 厘米較長', ['兩者一樣長', m + ' 米 ' + cm + ' 厘米較長', '無法比較'],
        m + ' 米 ' + cm + ' 厘米 ＝ ' + v1 + ' 厘米 ＜ ' + v2 + ' 厘米！',
        { mode: 'mc', trap: 'X 米 Y 厘米誤當作 XY0 厘米' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, '把「2 米 5 厘米、250 厘米、198 厘米、3 米」由【短至長】排列（全對才給分）：',
        '198 厘米 ＜ 2 米 5 厘米 ＜ 250 厘米 ＜ 3 米',
        ['198 厘米 ＜ 250 厘米 ＜ 2 米 5 厘米 ＜ 3 米', '2 米 5 厘米 ＜ 198 厘米 ＜ 250 厘米 ＜ 3 米', '3 米 ＜ 250 厘米 ＜ 2 米 5 厘米 ＜ 198 厘米'],
        '全化厘米：198 cm ＜ 205 cm ＜ 250 cm ＜ 300 cm。',
        { mode: 'mc', trap: '米與厘米混合排序' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, '一條布長 ' + m + ' 米，剪去 ' + cut + ' 厘米做手工，還餘下多少「厘米」？',
        rem + ' 厘米', [(cut - m) + ' 厘米', (rem + 100) + ' 厘米', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' 厘米'],
        m + ' 米 ＝ ' + (m * 100) + ' 厘米；' + (m * 100) + ' － ' + cut + ' ＝ ' + rem + ' 厘米。',
        { mode: 'fill', trap: '米與厘米未換算直接減' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + '高 ' + a + ' 厘米，比' + p[1] + '「矮」' + diff + ' 厘米。' + p[1] + '高多少厘米？',
        b + ' 厘米', [(a - diff) + ' 厘米', (b + 10) + ' 厘米', (a + 100) + ' 厘米'],
        p[0] + '較矮即' + p[1] + '較高，用加法：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' 厘米！',
        { mode: 'fill', trap: '逆向比較見矮反加' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, '把一條繩子對摺成兩等份後，量得長度是 ' + half + ' 厘米。這條繩子原本長多少米多少厘米？',
        '1 米 ' + (full - 100) + ' 厘米', [half + ' 厘米', '2 米 ' + (full - 100) + ' 厘米', '1 米 ' + half + ' 厘米'],
        '原長 ＝ ' + half + ' ＋ ' + half + ' ＝ ' + full + ' 厘米 ＝ 1 米 ' + (full - 100) + ' 厘米。',
        { mode: 'mc', trap: '對摺還原原長再化米和厘米' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '（列式應用題）浩然第一跳跳了 1 米 28 厘米，第二跳跳了 1 米 35 厘米。兩跳合共距離 3 米還差多少厘米？',
        rem + ' 厘米', [tot + ' 厘米', (rem + 100) + ' 厘米', (300 - j1) + ' 厘米'],
        '兩跳合共 ＝ 128 ＋ 135 ＝ 263 厘米；離 300 厘米還差 300 － 263 ＝ ' + rem + ' 厘米。',
        { mode: 'word', trap: '複名數先統一為厘米再連減' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '（列式應用題）把一條長 1 米 20 厘米和一條長 1 米 10 厘米的竹竿綁在一起，中間重疊部分長 15 厘米。綁成後長竹竿總長多少厘米？',
        ans + ' 厘米', [(a + b) + ' 厘米', (a + b + ov) + ' 厘米', (a + b - 2 * ov) + ' 厘米'],
        '120 ＋ 110 － 15 ＝ ' + ans + ' 厘米（重疊處只減一次！）。',
        { mode: 'word', trap: '接駁重疊減去一次重疊長' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, '看附圖鐘面，現在是幾時幾分？',
        h + ' 時 ' + m + ' 分', [(h + 1) + ' 時 ' + m + ' 分', h + ' 時 ' + (m / 5) + ' 分', Math.round(m / 5) + ' 時 ' + (h * 5) + ' 分'],
        '短針（時針）剛過 ' + h + '，長針（分針）指著數字 ' + (m / 5) + '（' + (m / 5) + ' × 5 ＝ ' + m + ' 分），是 ' + h + ' 時 ' + m + ' 分。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, '看附圖鐘面，現在是甚麼時間？',
        h + ' 時 30 分', [h + ' 時 6 分', (h + 1) + ' 時 30 分', '6 時 ' + (h * 5) + ' 分'],
        '時針在 ' + h + ' 和 ' + (h === 12 ? 1 : h + 1) + ' 正中間，分針指 6，是 ' + h + ' 時 30 分（' + h + ' 時半）。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' 小時等於多少分鐘？',
        (hrs * 60) + ' 分鐘', [(hrs * 100) + ' 分鐘', (hrs * 30) + ' 分鐘', (hrs + 60) + ' 分鐘'],
        '1 小時 ＝ 60 分鐘，' + hrs + ' × 60 ＝ ' + (hrs * 60) + ' 分鐘。', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '「1 小時 ' + m + ' 分鐘」等於多少分鐘？',
        tot + ' 分鐘', [(100 + m) + ' 分鐘', (m + 1) + ' 分鐘', (tot + 10) + ' 分鐘'],
        '60 ＋ ' + m + ' ＝ ' + tot + ' 分鐘。', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' 分鐘等於多少小時多少分鐘？',
        '1 小時 ' + m + ' 分鐘', ['1 小時 ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' 分鐘', '2 小時 ' + m + ' 分鐘', '1 小時 ' + (60 - m) + ' 分鐘'],
        tot + ' － 60 ＝ ' + m + '，故是 1 小時 ' + m + ' 分鐘。', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, '分針從數字 12 順時針走到數字 ' + g + '，共經過了多少分鐘？',
        (g * 5) + ' 分鐘', [g + ' 分鐘', (g * 10) + ' 分鐘', (g * 60) + ' 分鐘'],
        '分針每走 1 大格是 5 分鐘，走 ' + g + ' 大格 ＝ ' + g + ' × 5 ＝ ' + (g * 5) + ' 分鐘。', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, '中文課在 ' + h + ' 時 ' + m1 + ' 分開始，在 ' + h + ' 時 ' + m2 + ' 分結束。這節課長多少分鐘？',
        (m2 - m1) + ' 分鐘', [(m2 + m1) + ' 分鐘', m2 + ' 分鐘', (m2 - m1 + 10) + ' 分鐘'],
        m2 + ' － ' + m1 + ' ＝ ' + (m2 - m1) + ' 分鐘。', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, '現在是 ' + h + ' 時 ' + m + ' 分，再過 1 小時後是幾時幾分？',
        (h + 1) + ' 時 ' + m + ' 分', [h + ' 時 ' + (m + 1) + ' 分', (h + 2) + ' 時 ' + m + ' 分', (h + 1) + ' 時 ' + (m + 10) + ' 分'],
        '經過 1 小時，時針多走 1 格，分鐘不變：' + (h + 1) + ' 時 ' + m + ' 分。', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, '「半小時」和「一小時」分別等於多少分鐘？',
        '30 分鐘和 60 分鐘', ['50 分鐘和 100 分鐘', '15 分鐘和 30 分鐘', '20 分鐘和 60 分鐘'],
        '1 小時 ＝ 60 分鐘，半小時 ＝ 30 分鐘。', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, '動畫片在 ' + h + ' 時 ' + m1 + ' 分開始，播放 ' + dur + ' 分鐘，在幾時幾分結束？',
        h + ' 時 ' + (m1 + dur) + ' 分', [(h + 1) + ' 時 ' + (m1 + dur) + ' 分', h + ' 時 ' + dur + ' 分', h + ' 時 ' + (m1 + dur - 10) + ' 分'],
        m1 + ' ＋ ' + dur + ' ＝ ' + (m1 + dur) + ' 分，故是 ' + h + ' 時 ' + (m1 + dur) + ' 分。', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, '鐘面上的分針順時針走完「1 整圈」，時針會走多少大格？',
        '1 大格（1 小時）', ['5 大格', '12 大格', '60 大格'],
        '分針走 1 圈 ＝ 60 分鐘 ＝ 1 小時，時針剛好移動 1 大格。', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, '看附圖鐘面，下列哪一個時間最準確？',
        h + ' 時 ' + m + ' 分', [(h + 1) + ' 時 ' + m + ' 分', h + ' 時 ' + (m + 5) + ' 分', h + ' 時 ' + (m - 5) + ' 分'],
        '時針剛過 ' + h + '，分針超過 ' + (Math.floor(m / 5) * 5) + ' 分再多 ' + (m % 5) + ' 小格，即 ' + h + ' 時 ' + m + ' 分。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, '看附圖鐘面，現在是幾時幾分？（極高頻陷阱：小心短針還沒到達 ' + (h + 1) + '！）',
        h + ' 時 55 分', [(h + 1) + ' 時 55 分', (h + 1) + ' 時 11 分', h + ' 時 11 分'],
        '分針指向 11（55 分）快到整點，短針雖非常接近 ' + (h + 1) + ' 但仍未過 ' + (h + 1) + '，所以仍是 ' + h + ' 時 55 分！',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: '55 分鐘面時針近下一點易誤讀多 1 小時' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, '故事時間由 ' + h + ' 時 40 分開始，至 ' + (h + 1) + ' 時 15 分結束，共長多少分鐘？（跨整點！）',
        '35 分鐘', ['25 分鐘', '55 分鐘', '75 分鐘'],
        '分段搭橋至整點：' + h + ':40 → ' + (h + 1) + ':00 是 20 分鐘；' + (h + 1) + ':00 → ' + (h + 1) + ':15 是 15 分鐘；合共 20 ＋ 15 ＝ 35 分鐘！',
        { mode: 'fill', trap: '跨小時經過時間不可直接大減小' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, '美術班在 ' + h + ' 時 45 分開始，上課 35 分鐘，會在幾時幾分下課？',
        (h + 1) + ' 時 20 分', [h + ' 時 80 分', (h + 1) + ' 時 10 分', (h + 1) + ' 時 35 分'],
        '45 ＋ 35 ＝ 80 分 ＝ 1 小時 20 分，進位後得 ' + (h + 1) + ' 時 20 分！',
        { mode: 'mc', trap: '滿 60 分進 1 小時（非滿 100）' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, '巴士在 ' + h + ' 時 10 分到達終點，全程行駛了 30 分鐘。巴士是在幾時幾分開出的？',
        (h - 1) + ' 時 40 分', [h + ' 時 40 分', (h - 1) + ' 時 20 分', (h - 1) + ' 時 80 分'],
        '10 分不夠減 30 分，借 1 小時化 60 分：' + (h - 1) + ' 時 70 分 － 30 分 ＝ ' + (h - 1) + ' 時 40 分！',
        { mode: 'mc', trap: '倒推開始時間跨整點借 60 分' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, '附圖的掛鐘比正確時間【快了 10 分鐘】，現在的正確時間應是幾時幾分？',
        h + ' 時 15 分', [h + ' 時 35 分', (h - 1) + ' 時 15 分', h + ' 時 25 分'],
        '鐘面顯示 ' + h + ' 時 25 分，因為鐘「快了」10 分鐘，正確時間要減回 10 分鐘：' + h + ' 時 15 分（切勿誤加！）。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: '鐘快了求正確時間要減' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + '溫習了 1 小時 10 分鐘，' + p[1] + '溫習了 75 分鐘。誰溫習的時間較長？長多少分鐘？',
        p[1] + '較長，長 5 分鐘', [p[0] + '較長，長 35 分鐘', p[1] + '較長，長 65 分鐘', '兩人一樣長'],
        '1 小時 10 分 ＝ 60 ＋ 10 ＝ 70 分鐘 ＜ 75 分鐘，' + p[1] + '長 75 － 70 ＝ 5 分鐘。',
        { mode: 'mc', trap: '1 小時 10 分誤當作 110 分鐘' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '（應用題）早上 8 時 30 分開始上第一節課（35 分鐘），接著有 15 分鐘小息，然後上第二節課（35 分鐘）。第二節課在幾時幾分結束？',
        '9 時 55 分', ['9 時 40 分', '10 時 05 分', '9 時 15 分'],
        '總時長 ＝ 35 ＋ 15 ＋ 35 ＝ 85 分鐘 ＝ 1 小時 25 分鐘；8 時 30 分加 1 小時 25 分 ＝ 9 時 55 分！',
        { mode: 'word', trap: '連加三段時間進位成小時' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '（應用題）參觀科學館由上午 8 時 45 分開始，至上午 11 時 20 分結束，參觀共歷時多少小時多少分鐘？',
        '2 小時 35 分鐘', ['3 小時 25 分鐘', '2 小時 25 分鐘', '3 小時 35 分鐘'],
        '8:45 → 10:45 是 2 小時；10:45 → 11:20 是 35 分鐘；合共 2 小時 35 分鐘！',
        { mode: 'word', trap: '跨兩小時兼分鐘退位' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, '英文縮寫「a.m.」和「p.m.」分別代表一天中的哪個時段？',
        'a.m. 代表上午，p.m. 代表下午',
        ['a.m. 代表下午，p.m. 代表上午', '兩者都代表早上', 'a.m. 代表晚上，p.m. 代表中午'],
        '上午（午夜 12 時至正午 12 時前）用 a.m.；下午（正午 12 時至午夜 12 時前）用 p.m.。', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, '小明每天早上 7 時 30 分吃早餐準備上學，應記作甚麼？',
        '7:30 a.m.（上午 7 時 30 分）', ['7:30 p.m.（下午 7 時 30 分）', '19:30 a.m.', '下午 7 時 30 分'],
        '早上屬於上午（a.m.）。', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, '一家人在晚上 7 時正吃晚飯，用 12 小時報時制應記作甚麼？',
        '7:00 p.m.（下午 7 時正）', ['7:00 a.m.（上午 7 時正）', '上午 7 時正', '7:00 noon'],
        '中午 12 時之後至午夜前均屬下午（p.m.），晚上 7 時記作下午 7 時（7:00 p.m.）。', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, '一日（一天）合共有多少小時？時針在鐘面上會轉動多少圈？',
        '24 小時，轉 2 圈', ['12 小時，轉 1 圈', '24 小時，轉 1 圈', '60 小時，轉 2 圈'],
        '上午 12 小時 ＋ 下午 12 小時 ＝ 24 小時，時針走 2 整圈。', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' 日合共有多少小時？',
        (d * 24) + ' 小時', [(d * 12) + ' 小時', (d * 60) + ' 小時', (d + 24) + ' 小時'],
        '1 日 ＝ 24 小時，' + d + ' 日 ＝ ' + d + ' × 24 ＝ ' + (d * 24) + ' 小時。', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, '同一天內，下列哪一個時刻最「早」？',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        '上午（a.m.）早於下午（p.m.），8:15 a.m. 最早。', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, '同一天內，下列哪一個時刻最「遲」？',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        '晚上 10:20 p.m. 最接近午夜，為最遲時刻。', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, '放學後，小晴看附圖掛鐘準備做功課。這時應記作甚麼時間？',
        '3:45 p.m.（下午 3 時 45 分）', ['3:45 a.m.（上午 3 時 45 分）', '4:45 p.m.', '3:09 p.m.'],
        '放學屬下午（p.m.），鐘面是 3 時 45 分，即 3:45 p.m.。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, '圖書館於上午 ' + h + ' 時開門，' + add + ' 小時後是甚麼時間？',
        '上午 ' + (h + add) + ' 時', ['下午 ' + (h + add) + ' 時', '上午 ' + (h + add + 1) + ' 時', '上午 ' + (h - add) + ' 時'],
        h + ' ＋ ' + add + ' ＝ ' + (h + add) + '，仍未過中午 12 時，是上午 ' + (h + add) + ' 時。', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, '下午 ' + h + ' 時正開始練習游泳，' + add + ' 小時後是幾時？',
        '下午 ' + (h + add) + ' 時正', ['上午 ' + (h + add) + ' 時正', '下午 ' + (h + add + 1) + ' 時正', '下午 ' + (h + 1) + ' 時正'],
        '下午 ' + (h + add) + ' 時正。', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, '「半日」等於多少小時？',
        '12 小時', ['6 小時', '24 小時', '30 小時'],
        '1 日 ＝ 24 小時，半日 ＝ 24 ÷ 2 ＝ 12 小時。', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, '一天開始的那一刻是甚麼時間？',
        '午夜 12 時（深夜）', ['正午 12 時（中午）', '上午 6 時（日出）', '下午 6 時（日落）'],
        '每一天由午夜 12 時開始，至下一晚午夜 12 時完結（共 24 小時）。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, '中午吃午飯時，時鐘指著 12 時 30 分，應寫作「上午（a.m.）」還是「下午（p.m.）」？',
        '下午 12 時 30 分（12:30 p.m.）', ['上午 12 時 30 分（12:30 a.m.）', '既不是上午也不是下午', '下午 1 時 30 分'],
        '過了正午 12 時正就進入下午！中午 12 時 30 分記作 12:30 p.m.（下午）；12:30 a.m. 是半夜三更！',
        { mode: 'mc', trap: '中午 12:30 誤寫作 a.m.' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, '大家都已入睡的深夜，過了午夜 15 分鐘（12 時 15 分），應寫作「a.m.」還是「p.m.」？',
        '12:15 a.m.（上午 12 時 15 分）', ['12:15 p.m.（下午 12 時 15 分）', '1:15 p.m.', '12:15 noon'],
        '午夜 12 時是新一天的開始，故午夜後 15 分鐘是 12:15 a.m.（上午 12 時 15 分）！',
        { mode: 'mc', trap: '深夜 12:15 誤寫作 p.m.' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, '現在是上午 ' + h + ' 時正，再過 ' + add + ' 小時後是甚麼時間？（留心跨越中午！）',
        '下午 ' + end + ' 時正', ['上午 ' + end + ' 時正', '下午 ' + (h + add) + ' 時正', '上午 ' + (h + add) + ' 時正'],
        '由上午 ' + h + ' 時到中午 12 時過了 ' + (12 - h) + ' 小時，餘下 ' + end + ' 小時進入下午，故為下午 ' + end + ' 時正！',
        { mode: 'mc', trap: '跨中午忘記把上午轉下午' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, '商店由上午 ' + h1 + ' 時營業至下午 ' + h2 + ' 時，一共營業了多少小時？',
        diff + ' 小時', [Math.abs(h1 - h2) + ' 小時', (diff + 1) + ' 小時', (diff - 1) + ' 小時'],
        '上午 ' + h1 + ' 時到正午 12 時有 ' + (12 - h1) + ' 小時，正午 12 時到下午 ' + h2 + ' 時有 ' + h2 + ' 小時，合共 ' + diff + ' 小時（不可用 ' + h1 + ' － ' + h2 + '！）。',
        { mode: 'fill', trap: '跨中午經過小時不可直接兩數相減' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, '把同一天內四個時刻「12:30 p.m.、9:00 a.m.、12:30 a.m.、3:00 p.m.」由【早至遲】排列（全對才給分）：',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. 是凌晨最早！接著是 9:00 a.m.、中午 12:30 p.m.、最後 3:00 p.m.。',
        { mode: 'mc', trap: '12:30 a.m. 是一天最早時刻' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, '從「上午 ' + h + ' 時正」起經過剛好 12 小時，會是甚麼時刻？',
        '下午 ' + h + ' 時正', ['上午 ' + h + ' 時正', '翌日凌晨 ' + h + ' 時正', '下午 12 時正'],
        '經過 12 小時剛好由上午切換成同一個鐘點數的下午：下午 ' + h + ' 時正！',
        { mode: 'mc', trap: '過 12 小時鐘點不變但上午下午互換' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '（應用題）嘉欣在晚上 ' + bed + ' 時正（' + bed + ':00 p.m.）上床睡覺，翌日上午 ' + wake + ' 時正（' + wake + ':00 a.m.）起床，她一共睡了多少小時？',
        hrs + ' 小時', [Math.abs(bed - wake) + ' 小時', (hrs + 2) + ' 小時', (hrs - 1) + ' 小時'],
        '晚上 ' + bed + ' 時到午夜 12 時有 ' + (12 - bed) + ' 小時，午夜到早上 ' + wake + ' 時有 ' + wake + ' 小時，合共 ' + hrs + ' 小時！',
        { mode: 'word', trap: '跨午夜睡覺時數分段相加' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '（應用題）展覽館由上午 10 時 30 分開放至下午 2 時正，一共開放了多少小時多少分鐘？',
        '3 小時 30 分鐘', ['4 小時 30 分鐘', '8 小時 30 分鐘', '2 小時 30 分鐘'],
        '10:30 a.m. → 12:00 noon ＝ 1 小時 30 分鐘；再加 12:00 → 2:00 p.m. ＝ 2 小時；合共 3 小時 30 分鐘！',
        { mode: 'word', trap: '跨中午含半小時營業總時長' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, '以下哪一種是香港流通的法定「紙幣」面值？',
        '50 元', ['5 元', '2 元', '30 元'],
        '香港紙幣面值有 10、20、50、100、500、1000 元；5 元和 2 元是硬幣，沒有 30 元紙幣。', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1 張 ' + pack[0] + ' 元紙幣，剛好可以換取多少張 ' + pack[1] + ' 元紙幣？',
        pack[2] + ' 張', [(pack[2] * 2) + ' 張', (pack[2] + 1) + ' 張', (pack[2] - 1 || 10) + ' 張'],
        pack[0] + ' ÷ ' + pack[1] + ' ＝ ' + pack[2] + ' 張。', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, '利是封內有 ' + n100 + ' 張 100 元、' + n50 + ' 張 50 元和 ' + n20 + ' 張 20 元紙幣，共有多少元？',
        tot + ' 元', [(tot + 20) + ' 元', (tot - 50) + ' 元', (n100 + n50 + n20) + ' 元'],
        (n100 * 100) + ' ＋ ' + (n50 * 50) + ' ＋ ' + (n20 * 20) + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, '玩具架的價錢牌寫著「$' + d + '.' + c + '0」，表示多少元多少角？',
        d + ' 元 ' + c + ' 角', [d + ' 元 ' + (c * 10) + ' 角', c + ' 元 ' + d + ' 角', (d + c) + ' 元'],
        '小數點前是元（' + d + ' 元），小數點後第一位是角（' + c + ' 角）。', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, '一盒顏色筆售「' + d + ' 元 ' + c + ' 角」，寫在價錢牌上應是甚麼？',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' 元 ' + c + ' 角寫成價錢牌為 $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, '買一個筆袋售 ' + price + ' 元，付 1 張 100 元紙幣，應找回多少元？',
        change + ' 元', [(change + 10) + ' 元', (change - 10) + ' 元', price + ' 元'],
        '100 － ' + price + ' ＝ ' + change + ' 元。', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, '一本書售 ' + p1 + ' 元，一盒砌圖售 ' + p2 + ' 元，買這兩件物品共須付多少元？',
        tot + ' 元', [Math.abs(p1 - p2) + ' 元', (tot - 10) + ' 元', (tot + 10) + ' 元'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, '小晴買了一盒售 $' + price.toFixed(2) + ' 的壽司，付 1 張 50 元紙幣，應找回多少元？',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        '50 元先減 ' + d + ' 元餘 ' + (50 - d) + ' 元，再減 5 角得 $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, '錢包裏有 1 張 50 元、' + n10 + ' 個 10 元和 ' + n5 + ' 個 5 元，共有多少元？',
        tot + ' 元', [(tot + 5) + ' 元', (tot - 10) + ' 元', (50 + n10 + n5) + ' 元'],
        '50 ＋ ' + (n10 * 10) + ' ＋ ' + (n5 * 5) + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, '香港現行流通的紙幣中，面值【最大】的是哪一張？',
        '1 000 元', ['500 元', '100 元', '2 000 元'],
        '香港最大面值紙幣是 1 000 元（俗稱「金牛」）。', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, '麵包售 $' + d1 + '.30，牛奶售 $' + d2 + '.50，合共售多少元？',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        '元加元得 ' + (d1 + d2) + ' 元，3 角加 5 角得 8 角，合共 $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, '下列哪一件貨品的標價最「便宜」？',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        '先比元位（19 ＜ 20），再比角位（8 角 ＜ 9 角），故 $19.80 最便宜。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, '比較兩個標價「$' + d + '.50」和「$' + d + '.05」，下列哪一句是「正確」的？',
        '$' + d + '.50 是 ' + d + ' 元 5 角，比 $' + d + '.05（' + d + ' 元 5 仙）貴',
        ['兩個標價一樣貴，都是 ' + d + ' 元 5 角', '$' + d + '.05 較貴', '$' + d + '.50 是 ' + d + ' 元 5 仙'],
        '小數點後第 1 位是角（50 仙＝5 角），第 2 位是仙（05 仙），兩者相差 4 角 5 仙！',
        { mode: 'mc', trap: '混淆 .50（5角）與 .05（5仙）' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, '買玩具售 $' + price.toFixed(2) + '，付一張 50 元紙幣，應找回多少元？（小心退 1 元變 10 角！）',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 － $' + price.toFixed(2) + ' ＝ $' + change.toFixed(2) + '（切勿誤算 $' + wrong.toFixed(2) + '！）。',
        { mode: 'fill', trap: '整元減元角忘向元退 1' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, '志豪身上全部都是「20 元」紙幣。他要買一件售 ' + price + ' 元的玩具，最少要付多少張 20 元紙幣？',
        notes + ' 張', [(notes - 1) + ' 張', (notes + 1) + ' 張', price + ' 張'],
        (notes - 1) + ' 張只有 ' + ((notes - 1) * 20) + ' 元不夠，最少要付 ' + notes + ' 張（共 ' + (notes * 20) + ' 元）！',
        { mode: 'fill', trap: '紙幣付款張數進一法' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, '一個書包售 ' + p + ' 元，媽媽付了【2 張 50 元】紙幣，應找回多少元？',
        change + ' 元', [(p - 50) + ' 元', (change + 10) + ' 元', (50 + change) + ' 元'],
        '2 張 50 元 ＝ 100 元；應找回 100 － ' + p + ' ＝ ' + change + ' 元。',
        { mode: 'fill', trap: '多張紙幣先算總付款額' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, '果汁售 $' + d1 + '.50，蛋糕售 $' + d2 + '.50，買這兩樣共須付多少元？',
        tot + ' 元', [(d1 + d2) + ' 元', '$' + (d1 + d2) + '.50', (tot + 1) + ' 元'],
        '5 角 ＋ 5 角 ＝ 1 元，故 ' + d1 + ' ＋ ' + d2 + ' ＋ 1 ＝ ' + tot + ' 元！',
        { mode: 'fill', trap: '兩份 5 角進位成 1 元' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, '小朗只有 1 張 50 元紙幣，他想買一本 ' + p1 + ' 元的故事書和一盒 ' + p2 + ' 元的積木。他帶的錢足夠嗎？還欠多少元？',
        '不足夠，還欠 ' + need + ' 元', ['足夠，餘下 ' + need + ' 元', '不足夠，還欠 22 元', '剛剛好'],
        '總價 ＝ ' + p1 + ' ＋ ' + p2 + ' ＝ ' + (p1 + p2) + ' 元 ＞ 50 元，還欠 ' + (p1 + p2) + ' － 50 ＝ ' + need + ' 元。',
        { mode: 'mc', trap: '判斷是否夠錢並求差額' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '（列式應用題）每盒彩色泥膠售 ' + p + ' 元，陳阿姨買了 3 盒，付 1 張 100 元紙幣，應找回多少元？',
        change + ' 元', [tot + ' 元', (100 - p) + ' 元', (change + 10) + ' 元'],
        '3 盒總價 ＝ ' + p + ' × 3 ＝ ' + tot + ' 元；找回 ＝ 100 － ' + tot + ' ＝ ' + change + ' 元。',
        { mode: 'word', trap: '先乘總價再由 100 元找回' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '（思考題）用香港現行流通的紙幣（10 元、20 元、50 元、100 元）剛好湊出「80 元」，【最少】需要多少張紙幣？是哪幾張？',
        '3 張（50 元、20 元、10 元各 1 張）',
        ['4 張（4 張 20 元）', '2 張（50 元和 30 元）', '8 張（8 張 10 元）'],
        '沒有 30 元紙幣！最少需要 1 張 50 元 ＋ 1 張 20 元 ＋ 1 張 10 元 ＝ 3 張紙幣。',
        { mode: 'mc', trap: '湊最少紙幣張數（無 30 元鈔）' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, '看附圖天平，蘋果和雪梨哪一個「較重」？',
        leftHeavy ? '蘋果較重' : '雪梨較重',
        [leftHeavy ? '雪梨較重' : '蘋果較重', '兩者一樣重', '無法比較'],
        '天平「下沉」的一邊較重，翹起的一邊較輕，故' + (leftHeavy ? '蘋果' : '雪梨') + '較重。',
        { mode: 'mc', svg: H.SVG2.balanceCompare('蘋果', '雪梨', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, '看附圖磅秤（每 1 大格代表 100 g），這袋餅乾重多少克（g）？',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        '指針正對準 ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, '1 公斤（kg）等於多少克（g）？',
        '1 000 克', ['100 克', '10 克', '500 克'],
        '1 公斤 ＝ 1 000 克。', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' 公斤等於多少克？',
        (kg * 1000) + ' 克', [(kg * 100) + ' 克', (kg * 10) + ' 克', (kg + 1000) + ' 克'],
        kg + ' × 1 000 ＝ ' + (kg * 1000) + ' 克。', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['一包薯片（約 60 單位）', '克（g）', '公斤（kg）', '厘米（cm）', '米（m）'],
        ['一個大西瓜（約 4 單位）', '公斤（kg）', '克（g）', '厘米（cm）', '小時'],
        ['一枚硬幣（約 5 單位）', '克（g）', '公斤（kg）', '米（m）', '升（L）'],
        ['一位小學生的體重（約 25 單位）', '公斤（kg）', '克（g）', '厘米（cm）', '毫升（mL）']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」，括號內最適合用哪一個重量單位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '較輕物品用克（g）；較重物品或人體重用公斤（kg）。', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, '看附圖，天平左右兩盤保持水平平衡，左盤放著 1 個橙，右盤放著 200 g 法碼。這個橙重多少克？',
        '200 克', ['100 克', '400 克', '0 克'],
        '天平保持水平代表左右一樣重，故橙重 200 克。',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 個橙', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, '「半公斤」等於多少克？',
        '500 克', ['50 克', '5 克', '250 克'],
        '1 000 克的一半是 500 克。', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, '一包餅乾重 ' + a + ' 克，一包花生重 ' + b + ' 克，兩包合共重多少克？',
        tot + ' 克', [Math.abs(a - b) + ' 克', (tot + 100) + ' 克', (tot - 100) + ' 克'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' 克。', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, '每盒牛油重 ' + g + ' 克，多少盒牛油合共剛好重 1 公斤？',
        cnt + ' 盒', [(cnt * 2) + ' 盒', (cnt + 1) + ' 盒', '10 盒'],
        '1 公斤 ＝ 1 000 克，' + cnt + ' × ' + g + ' ＝ 1 000 克。', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, '一包 1 公斤的砂糖，做蛋糕用去 ' + use + ' 克後，還餘下多少克？',
        rem + ' 克', [(use - 100) + ' 克', (rem + 100) + ' 克', (1000 + use) + ' 克'],
        '1 000 － ' + use + ' ＝ ' + rem + ' 克。', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, '書包裏故事書重 ' + a + ' 克，練習簿重 ' + b + ' 克。故事書比練習簿重多少克？',
        diff + ' 克', [(a + b) + ' 克', (diff + 100) + ' 克', (diff - 10) + ' 克'],
        a + ' － ' + b + ' ＝ ' + diff + ' 克。', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, '比較「1 公斤」和「950 克」，哪一個較重？重多少克？',
        '1 公斤較重，重 50 克', ['950 克較重，重 949 克', '兩者一樣重', '1 公斤較重，重 150 克'],
        '1 公斤 ＝ 1 000 克 ＞ 950 克，重 1 000 － 950 ＝ 50 克。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, '看附圖磅秤（每 1 大格代表 100 g，每 1 小格代表 50 g），指針停在兩大格正中，這串香蕉重多少克？',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        '每 1 小格代表 50 g，指針指著 ' + g + ' g（小心不是 5 g！）。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: '磅秤半格讀數（100 g 一半是 50 g）' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, '把「1 公斤棉花」和「1 000 克鐵塊」分別放在天平兩端，天平會怎樣？',
        '保持水平平衡（兩者一樣重）', ['鐵塊那一邊下沉', '棉花那一邊下沉', '棉花會飛起來'],
        '1 公斤 ＝ 1 000 克，兩者重量完全相等，與體積大小或物料無關！',
        { mode: 'mc', trap: '誤以材質或體積判斷重量' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, '用天平量度水果：蘋果比橙重，雪梨比蘋果重。請問哪一種水果【最輕】？（留心問最輕！）',
        '橙', ['蘋果', '雪梨', '無法比較'],
        '由重至輕排：雪梨 ＞ 蘋果 ＞ 橙，故「橙」最輕（切勿誤答最重的雪梨！）。',
        { mode: 'mc', trap: '三物傳遞比較反問最輕' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, '看附圖天平保持平衡：1 個波蘿的重量等於 3 個相同檸檬的重量。如果每個檸檬重 ' + sm + ' 克，1 個波蘿重多少克？',
        big + ' 克', [sm + ' 克', (sm * 2) + ' 克', (sm + 3) + ' 克'],
        sm + ' × 3 ＝ ' + big + ' 克。',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 波蘿', '3 檸檬', 0), trap: '天平等量代換' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, '一碗提子連碗放在磅秤上共重 ' + tot + ' 克，已知空碗重 ' + bowl + ' 克，這碗提子淨重多少克？',
        net + ' 克', [(tot + bowl) + ' 克', tot + ' 克', (net - bowl) + ' 克'],
        '淨重 ＝ ' + tot + ' － ' + bowl + ' ＝ ' + net + ' 克。',
        { mode: 'fill', trap: '連碗稱重忘減空碗' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, '甲袋水果重 ' + a + ' 克，比乙袋「重」' + diff + ' 克。乙袋水果重多少克？',
        b + ' 克', [(a + diff) + ' 克', (b + 100) + ' 克', (a - 100) + ' 克'],
        '甲較重即乙較輕，用減法：' + a + ' － ' + diff + ' ＝ ' + b + ' 克。',
        { mode: 'fill', trap: '逆向比較見重反減' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '（列式應用題）把 ' + n + ' 個同樣重的橙放在磅秤上，共重 ' + tot + ' 克。每個橙重多少克？',
        each + ' 克', [(tot * n) + ' 克', (tot - n) + ' 克', (each + 50) + ' 克'],
        '每個橙重 ＝ ' + tot + ' ÷ ' + n + ' ＝ ' + each + ' 克。',
        { mode: 'word', trap: '總重均分求單件重' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '（思考題）天平顯示：1 個哈密瓜與 2 個雪梨一樣重，而 1 個雪梨又與 3 個水蜜桃一樣重。請問 1 個哈密瓜與多少個水蜜桃一樣重？',
        '6 個', ['5 個', '3 個', '4 個'],
        '2 個雪梨 ＝ 2 × 3 ＝ 6 個水蜜桃，故 1 個哈密瓜與 6 個水蜜桃一樣重（切勿把 2 ＋ 3 ＝ 5！）。',
        { mode: 'mc', trap: '雙重天平代換須用乘法而非加法' });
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
  var B = root.LM_MATH_BANKS;
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, '看附圖，這是一個甚麼角？',
        '直角', ['銳角', '鈍角', '平角'],
        '兩條邊互相垂直（可用三角尺直角完全吻合），這是直角。',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, '看附圖，這個角比直角小，它稱為甚麼角？',
        '銳角', ['直角', '鈍角', '曲線'],
        '張口比直角小的角稱為「銳角」。',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, '看附圖，這個角比直角大，它稱為甚麼角？',
        '鈍角', ['銳角', '直角', '平角'],
        '張口比直角大（但未拉成直線）的角稱為「鈍角」。',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, '一個「角」是由甚麼組成的？',
        '1 個頂點和 2 條直邊', ['2 個頂點和 1 條直邊', '1 個頂點和 2 條曲線', '3 個頂點和 3 條直邊'],
        '每個角都有 1 個尖尖的頂點，以及由頂點伸出的 2 條直邊。', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, '把「鈍角、銳角、直角」由【小至大】排列（全對才給分）：',
        '銳角 ＜ 直角 ＜ 鈍角', ['直角 ＜ 銳角 ＜ 鈍角', '鈍角 ＜ 直角 ＜ 銳角', '銳角 ＜ 鈍角 ＜ 直角'],
        '銳角比直角小，鈍角比直角大，故 銳角 ＜ 直角 ＜ 鈍角。', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, '看附圖鐘面（' + h + ' 時正），時針和分針之間形成的較小角是甚麼角？',
        '直角', ['銳角', '鈍角', '不是角'],
        '3 時正和 9 時正時，時針與分針剛好互相垂直成直角！',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, '看附圖鐘面（' + h + ' 時正），時針和分針之間的較小角是甚麼角？',
        '銳角', ['直角', '鈍角', '圓形'],
        '張口比 3 時正的直角小，故是銳角。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, '看附圖鐘面（' + h + ' 時正），時針和分針之間的較小角是甚麼角？',
        '鈍角', ['銳角', '直角', '沒有角'],
        '張口比 3 時正的直角大，故是鈍角。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, '一本長方形數學課本的封面，共有多少個直角？',
        '4 個', ['2 個', '3 個', '1 個'],
        '長方形四個角全部都是直角。', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, '我們文具盒裏的直角三角尺，它的三個角分別是甚麼角？',
        '1 個直角和 2 個銳角', ['3 個都是直角', '1 個直角、1 個銳角、1 個鈍角', '2 個直角和 1 個銳角'],
        '直角三角尺必有 1 個直角和 2 個銳角。', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, '如果手邊沒有量角器，最準確檢驗一個角是不是「直角」的方法是甚麼？',
        '用三角尺的直角（或紙張的直方角）去比對重合',
        ['用直尺量度兩條邊的長度', '只靠眼睛隨便猜', '量度角有多重'],
        '用三角尺的直角頂點和兩邊對齊比對，完全重合就是直角。', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, '把剪刀的兩片刀刃越張越開，兩片刀刃之間形成的角會怎樣變化？',
        '越來越大', ['越來越小', '完全不變', '變成曲線'],
        '角的大小取決於兩條邊「張開的程度」，張開越大角越大！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, '把一個銳角的兩條直邊用直尺各畫長 5 厘米，這個角的大小會有甚麼變化？',
        '完全不變', ['變大了', '變小了', '變成直角'],
        '角的大小只與「兩邊張開的幅度」有關，與邊畫得多長多短完全無關！',
        { mode: 'mc', trap: '誤以為邊越長角越大' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, '小明用「放大 5 倍的放大鏡」去看書本上的一個直角，在放大鏡裏看到的角是甚麼角？',
        '仍然是直角', ['變成鈍角', '變成 5 個直角', '變成銳角'],
        '放大鏡只把線條看粗看長，不會改變兩條邊的張開角度，故仍是直角！',
        { mode: 'mc', trap: '放大鏡看角誤以為變大' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, '比較「課室大黑板的直角」與「手中小三角尺的直角」，哪一個角較大？',
        '兩個直角一樣大', ['大黑板的直角較大', '小三角尺的直角較大', '無法比較'],
        '世界上所有的直角張開程度都完全相同，一樣大！',
        { mode: 'mc', trap: '所有直角都一樣大' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, '一個鈍角三角形的 3 個內角中，最多可以有多少個鈍角？其餘是什麼角？',
        '只有 1 個鈍角，其餘 2 個都是銳角', ['可以有 2 個鈍角', '有 1 個鈍角、1 個直角、1 個銳角', '3 個都是鈍角'],
        '三角形最多只能有 1 個鈍角（或 1 個直角），其餘 2 個必為銳角！',
        { mode: 'mc', trap: '三角形最多只有 1 個鈍角' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, '看附圖鐘面「3 時 30 分」，時針和分針之間的夾角是直角、銳角還是鈍角？（小心時針已走過 3！）',
        '銳角', ['直角', '鈍角', '平角'],
        '3 時 30 分時，時針已經走到 3 和 4 正中間，與指著 6 的分針只相隔 2.5 大格（小於 3 大格的直角），所以是銳角！',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: '3 時半誤當直角（實為銳角）' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, '以下哪一個圖形中「沒有」數學上所說的角？',
        '圓形', ['正方形', '三角形', '長方形'],
        '角的兩條邊必須是「直線」，圓形只有曲線沒有直邊，故沒有角。',
        { mode: 'mc', trap: '角的邊必須是直邊' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '（思考題）從同一個頂點 O 畫出 3 條不同方向的直線（像一把張開有三條骨的扇子），圖中合共可以數出多少個角？（記得連併起來的大角也要數！）',
        '3 個', ['2 個', '1 個', '6 個'],
        '左邊 1 個小角 ＋ 右邊 1 個小角 ＋ 兩者併成的 1 個大角 ＝ 2 ＋ 1 ＝ 3 個角！',
        { mode: 'mc', trap: '數角忘記數合併的大角' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '（思考題）把一張長方形手工紙沿直線剪去其中一個角（切線不經過其他頂點），餘下的五邊形紙片中，還剩下多少個「直角」？',
        '3 個直角（另外多了 2 個鈍角）', ['4 個直角', '2 個直角', '5 個直角'],
        '原來 4 個直角被剪去 1 個，餘下 3 個直角，而新切口處形成 2 個鈍角！',
        { mode: 'mc', trap: '剪去長方形一角後剩 3 個直角' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, '看附圖，這兩條相交成直角的直線稱為甚麼？',
        '垂直線（互相垂直）', ['平行線', '曲線', '斜線'],
        '兩條直線相交成直角，它們就是互相垂直的垂直線。',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, '看附圖兩條相交的直線，它們是不是互相垂直？',
        '不是，因為它們相交形成的不是直角', ['是，只要相交就一定垂直', '是，因為它們都是直線', '無法判斷'],
        '相交成銳角和鈍角而非直角，故不是垂直線！',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['數學課本相鄰的兩條直邊', '黑板相鄰的橫邊與直邊', '十字架橫木與直木的相交處', '正方形地磚相鄰的兩條邊']);
      return H.mkQ(1, '下列哪一項最能代表「互相垂直的線」？',
        good, ['筆直路軌的兩條平行鐵軌', '英文字母「V」的兩條邊', '斜放的滑梯兩邊扶手'],
        good + ' 相交成直角，是一組垂直線。', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, '一個長方形共有多少對互相垂直的相鄰邊（即多少個直角角位）？',
        '4 對', ['2 對', '1 對', '8 對'],
        '長方形有 4 個直角，每個直角對應 1 對互相垂直的相鄰邊，共 4 對。', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, '在標準印刷大寫英文字母中，下列哪一個字母包含「互相垂直的線段」？',
        good, ['V', 'W', 'Z'],
        '字母 ' + good + ' 的橫畫與直畫互相垂直成直角；V、W、Z 全為斜交銳角。', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['十', '工', '土', '王', '田']);
      return H.mkQ(1, '下列哪一個漢字（按方正印刷體）包含互相垂直的筆畫？',
        good, ['人', '八', '入'],
        '「' + good + '」的橫畫與豎畫相交成直角，互相垂直。', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, '想過一個點向一條直線畫出一條準確的垂直線，最適合使用甚麼工具？',
        '直角三角尺', ['圓規', '膠擦', '綿繩'],
        '把三角尺一條直角邊貼緊已知直線，沿另一條直角邊畫線即可畫出垂直線。', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, '在數學圖形中，我們通常在兩條垂直線的相交處畫上甚麼符號，代表它們互相垂直？',
        '一個小正方形記號（直角符號）', ['一個圓圈', '一條波浪線', '一個星號'],
        '在相交角畫上小正方形直角符號，即表示兩線成直角互相垂直。', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, '兩條直線像「十」字那樣互相垂直交叉，交叉點周圍合共形成多少個直角？',
        '4 個', ['1 個', '2 個', '3 個'],
        '十字形交叉的四個角全都是直角，共 4 個！', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, '英文字母「T」的橫畫和豎畫互相垂直，相交處共有多少個直角？',
        '2 個', ['1 個', '4 個', '0 個'],
        '「T」字交點左右兩邊各有 1 個直角，共 2 個直角。', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, '英文字母「L」的豎畫和底橫互相垂直，角位共有多少個直角？',
        '1 個', ['2 個', '4 個', '0 個'],
        '「L」字只有內側 1 個直角。', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, '一個「等邊三角形」的三條邊中，有沒有互相垂直的邊？',
        '沒有（因為三個角都是銳角）', ['有 1 對', '有 2 對', '有 3 對'],
        '等邊三角形沒有直角，因此沒有任何互相垂直的邊。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, '看附圖，這兩條傾斜擺放的直線相交成一個直角。它們是不是「垂直線」？',
        '是，只要相交成直角就是垂直線，不限必須一橫一豎',
        ['不是，垂直線必須一條水平一條垂直向上', '不是，因為線條是斜的', '只能算銳角線'],
        '「互相垂直」是指兩線夾角為直角（90°），即使整組圖形旋轉傾斜擺放，它們依然互相垂直！',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: '斜放的垂直線誤判為不垂直' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, '一個正方形被兩條對角線交叉分成四份，正方形的「兩條對角線」之間是甚麼關係？',
        '互相垂直（相交成 4 個直角）', ['互相平行', '不會相交', '相交成鈍角'],
        '正方形兩條對角線在中心互相垂直！',
        { mode: 'mc', trap: '正方形對角線互相垂直' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, '小晴站在泳池邊外 3 米處，要以「最短的路程」走到直直的泳池邊，她應該沿哪一條路線走？',
        '沿垂直於泳池邊的直線走', ['斜斜地向左走', '斜斜地向右走', '走彎曲的路'],
        '從一點到一條直線的所有連線中，「垂直線段最短」！',
        { mode: 'mc', trap: '點到直線垂線段最短' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, '在方正印刷體大寫字母「H」中，中間一橫分別垂直於左右兩豎，合共形成多少個直角？',
        '4 個', ['2 個', '1 個', '8 個'],
        '左交點上下各有 1 個直角（2 個），右交點上下各有 1 個直角（2 個），合共 4 個直角！',
        { mode: 'fill', trap: '數字母 H 直角數易漏計上下兩側' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, '經過直線外的一個點 P，向這條直線畫垂直線，最多可以畫出多少條？',
        '只能畫出 1 條', ['可以畫出 2 條', '可以畫出無限多條', '1 條也畫不出'],
        '經過直線外一點，有且僅有 1 條直線與已知直線垂直！',
        { mode: 'mc', trap: '過線外一點僅有 1 條垂線' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, '直線 A 和直線 B 相交成直角，下列哪一句說法最正確？',
        '直線 A 垂直於直線 B，直線 B 也垂直於直線 A（兩者互相垂直）',
        ['只有直線 A 是垂直線，直線 B 不是', '只有橫的那條線叫垂直線', '兩條線互相平行'],
        '垂直是兩條直線之間「互相」的關係，不能單獨說其中一條是垂直線。',
        { mode: 'mc', trap: '垂直關係具對稱互相性' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '（思考題）用直尺畫一個由 4 個小正方形組成的「田」字，4 個小正方形合共包含多少個 90° 直角？（每個小正方形有 4 個角）',
        '16 個', ['4 個', '8 個', '12 個'],
        '每個小正方形內部有 4 個直角，4 × 4 ＝ 16 個直角！',
        { mode: 'fill', trap: '田字格 4×4＝16 個內部直角' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '（思考題）在紙上先畫兩條互相垂直的線段 AB 和 BC（交於 B 點），再把 A 點和 C 點連成一條直線，會圍出一個甚麼圖形？',
        '直角三角形', ['正方形', '長方形', '等邊三角形'],
        '三條直邊圍成三角形，且角 B 是直角，故必定圍成直角三角形！',
        { mode: 'mc', trap: '兩垂直線段連端點必成直角三角形' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, '關於「正方形」，以下哪一項描述完全正確？',
        '四條邊長度全部相等，而且四個角都是直角',
        ['只有兩條對邊相等，四個角都是直角', '四條邊相等，但沒有直角', '只有三個角是直角'],
        '正方形同時滿足：4 條邊全相等 ＋ 4 個角都是直角。', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, '關於「長方形」，以下哪一項描述是「正確」的？',
        '對邊長度相等，而且四個角都是直角',
        ['四條邊一定全部相等', '只有兩個角是直角', '沒有互相平行的邊'],
        '長方形兩組對邊分別相等，且四個角全為直角。', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, '一個正方形其中一條邊長 ' + s + ' cm，另外三條邊各長多少 cm？',
        '都是 ' + s + ' cm', ['都是 ' + (s * 2) + ' cm', '無法知道', '分別是 ' + s + '、' + (s + 2) + '、' + (s + 2) + ' cm'],
        '正方形四條邊長度全部相等，故每條都是 ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, '一個長方形上邊長 ' + L + ' cm，左邊長 ' + W + ' cm。它的下邊和右邊分別長多少 cm？',
        '下邊 ' + L + ' cm，右邊 ' + W + ' cm',
        ['下邊 ' + W + ' cm，右邊 ' + L + ' cm', '兩條都是 ' + L + ' cm', '兩條都是 ' + W + ' cm'],
        '長方形對邊相等：下邊 ＝ 上邊 ＝ ' + L + ' cm，右邊 ＝ 左邊 ＝ ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, '正方形和長方形有甚麼「共同點」？',
        '都有 4 條直邊，對邊相等，且 4 個角都是直角',
        ['4 條邊都一定相等', '都只有 2 個直角', '都不是四邊形'],
        '兩者都是四邊形、4 個直角、對邊相等且平行。', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, '想用 4 枝飲管圍成一個「長方形」，應挑選哪一組飲管？',
        '5 cm、5 cm、8 cm、8 cm', ['5 cm、6 cm、7 cm、8 cm', '4 cm、4 cm、4 cm、7 cm', '3 cm、5 cm、8 cm、8 cm'],
        '長方形對邊相等，必須有兩對等長飲管（5、5 與 8、8）。', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, '要用 4 枝飲管砌一個正方形，這 4 枝飲管的長度必須怎樣？',
        '4 枝長度完全相等', ['2 枝長、2 枝短', '3 枝相等、1 枝不同', '4 枝長度全不同'],
        '正方形四條邊必須完全等長。', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, '用鐵線圍成一個邊長 ' + s + ' cm 的正方形，共需鐵線多少 cm？',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        '四條邊相等：' + s + ' × 4 ＝ ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, '一張長方形卡片長 ' + L + ' cm、闊 ' + W + ' cm，它四條邊的總長度是多少 cm？',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' ＋ ' + W + ' ＋ ' + L + ' ＋ ' + W + ' ＝ ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, '在正方形點陣釘板上圍正方形，如果頂邊佔了 ' + g + ' 格，那麼左邊應該佔多少格？',
        g + ' 格', [(g * 2) + ' 格', (g - 1) + ' 格', (g + 1) + ' 格'],
        '正方形四邊等長，故每邊都佔 ' + g + ' 格。', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, '所有四邊形都一定有多少條直邊和多少個頂點？',
        '4 條直邊、4 個頂點', ['3 條直邊、3 個頂點', '4 條直邊、2 個頂點', '5 條直邊、5 個頂點'],
        '四邊形顧名思義有 4 條直邊和 4 個角（頂點）。', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, '把兩個大小完全相同的正方形並排拼在一起，會拼成一個甚麼圖形？',
        '長方形', ['正方形', '三角形', '圓形'],
        '並排後長度變成原來的 2 倍而闊度不變，四角仍是直角，故拼成長方形！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, '按照香港小學數學四邊形分類，下列哪一句說法是「正確」的？',
        '正方形是特殊的長方形（正方形屬於長方形）',
        ['正方形不屬於長方形', '所有長方形都是正方形', '長方形不是四邊形'],
        '長方形的定義是「四個角都是直角、對邊相等」，正方形完全符合這條件，故正方形是特殊的長方形！',
        { mode: 'mc', trap: '香港集合包含定義：正方形屬長方形' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, '把一張正方形紙旋轉 45° 變成尖角向上擺放（像鑽石一樣），它還是不是正方形？',
        '仍然是正方形（圖形旋轉後形狀不變）',
        ['不是，已經變成三角形', '不是，正方形必須平放', '變成沒有直角的圖形'],
        '旋轉不會改變邊長與直角！它依然四邊相等且四角皆直角，仍是正方形！',
        { mode: 'mc', trap: '旋轉 45° 正方形仍屬正方形' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, '從一張長 ' + L + ' cm、闊 ' + W + ' cm 的長方形紙上剪出一個「最大的正方形」，這個正方形的邊長是多少 cm？',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        '正方形四邊等長，最大只能取較短的「闊」作為邊長：' + W + ' cm（若取 ' + L + ' cm 紙張闊度不夠！）。',
        { mode: 'fill', trap: '長方形剪最大正方形邊長取闊' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, '從長 ' + L + ' cm、闊 ' + W + ' cm 的長方形紙剪去一個最大的正方形（邊長 ' + W + ' cm）後，餘下小長方形的長和闊分別是多少 cm？',
        W + ' cm 和 ' + (L - W) + ' cm',
        [L + ' cm 和 ' + (L - W) + ' cm', (L - W) + ' cm 和 ' + (L - W) + ' cm', W + ' cm 和 ' + W + ' cm'],
        '原長 ' + L + ' cm 減去 ' + W + ' cm 餘下 ' + (L - W) + ' cm，另一邊仍是 ' + W + ' cm！',
        { mode: 'mc', trap: '剪最大正方形餘下長方形尺寸' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, '最少需要多少張大小相同的小正方形卡紙，才可以無重疊地拼成一個「更大的正方形」？',
        '4 張（2 × 2）', ['2 張', '3 張', '6 張'],
        '2 張拼出長方形，3 張拼出 L 形或長條，最少需要 2 × 2 ＝ 4 張才拼成更大的正方形！',
        { mode: 'mc', trap: '拼大正方最少需 4 個（非 2 個）' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, '一條長 ' + tot + ' 厘米的繩子剛好圍成一個正方形，這個正方形的邊長是多少厘米？',
        s + ' 厘米', [(tot / 2) + ' 厘米', (tot - 4) + ' 厘米', (s + 2) + ' 厘米'],
        '正方形四邊相等：' + tot + ' ÷ 4 ＝ ' + s + ' 厘米。',
        { mode: 'fill', trap: '總長反推正方形邊長' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '（思考題）用 4 個同樣大小的小正方形拼成一個「田」字，整個圖形中合共可以數出多少個正方形？（別漏了外框大正方形！）',
        '5 個', ['4 個', '6 個', '8 個'],
        '4 個小正方形 ＋ 1 個外框大正方形 ＝ 5 個正方形！',
        { mode: 'fill', trap: '數組合圖形忘計外框大正方形' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '（思考題）把 3 個小長方形橫向並排連成一長條（像三節相連的火車卡），圖中合共可以數出多少個大大小小的長方形？',
        '6 個', ['3 個', '4 個', '5 個'],
        '單節 3 個 ＋ 兩節相連 2 個 ＋ 三節連成大長方形 1 個 ＝ 3 ＋ 2 ＋ 1 ＝ 6 個長方形！',
        { mode: 'fill', trap: '數長方形忘計兩節與三節合併' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['學校', '公園', '商場', '泳池', '圖書館', '車站', '郵局', '涼亭'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '看附圖，「' + m.N + '」在「' + m.C + '」的哪一個方向？',
        '北方', ['南方', '東方', '西方'],
        '方向標顯示上方是北方，' + m.N + '在' + m.C + '的上方，即北方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '看附圖，「' + m.S + '」在「' + m.C + '」的哪一個方向？',
        '南方', ['北方', '東方', '西方'],
        '上北下南，' + m.S + '在' + m.C + '的下方，即南方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '看附圖，「' + m.E + '」在「' + m.C + '」的哪一個方向？',
        '東方', ['西方', '北方', '南方'],
        '左西右東，' + m.E + '在' + m.C + '的右方，即東方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '看附圖，「' + m.W + '」在「' + m.C + '」的哪一個方向？',
        '西方', ['東方', '北方', '南方'],
        '左西右東，' + m.W + '在' + m.C + '的左方，即西方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['北方', m.N], ['南方', m.S], ['東方', m.E], ['西方', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, '看附圖，位於「' + m.C + '」【' + pack[0] + '】的是甚麼地方？',
        pack[1], bads,
        '從' + m.C + '向' + pack[0] + '看，正是' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, '每天早上太陽從哪一個方向升起？傍晚從哪一個方向落下？',
        '東方升起，西方落下', ['西方升起，東方落下', '北方升起，南方落下', '南方升起，北方落下'],
        '日出東方、日落西方。', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['東方', '西方'], ['西方', '東方'], ['北方', '南方'], ['南方', '北方']]);
      return H.mkQ(1, '與「' + pack[0] + '」正相反的方向是哪一個？',
        pack[1], [pack[0], pack[0] === '東方' || pack[0] === '西方' ? '北方' : '東方', pack[0] === '東方' || pack[0] === '西方' ? '南方' : '西方'],
        '東與西相反，南與北相反。', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, '當你面向「北方」站立時，你的背後、左面和右面分別是哪三個方向？',
        '背後是南、左面是西、右面是東',
        ['背後是南、左面是東、右面是西', '背後是東、左面是西、右面是南', '背後是西、左面是南、右面是東'],
        '面向北方時：前北、後南、左西、右東。', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, '早上小明面向剛升起的太陽（東方）站立，他的背後是甚麼方向？',
        '西方', ['東方', '北方', '南方'],
        '面向東方，背後必是正相反的西方。', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, '在指南針上，從「北」開始按「順時針」方向依次經過哪幾個方向？',
        '北 → 東 → 南 → 西', ['北 → 西 → 南 → 東', '北 → 南 → 東 → 西', '東 → 北 → 西 → 南'],
        '順時針順序記口訣：「北、東、南、西」。', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, '遠足迷路時，哪一種工具可以幫助我們辨別東、南、西、北方向？',
        '指南針（羅盤）', ['直尺', '磅秤', '量杯'],
        '指南針利用地磁指示南北方向。', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, '看附圖，小晴從「' + m.S + '」出發，經過「' + m.C + '」走到「' + m.N + '」，她一直向哪一個方向走？',
        '北方', ['南方', '東方', '西方'],
        '由下方直直往上走，方向是北方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + '在' + pl[1] + '的東方。那麼，' + pl[1] + '在' + pl[0] + '的哪一個方向？',
        '西方', ['東方', '北方', '南方'],
        '觀測位置互換，方向必定相反：' + pl[1] + '在' + pl[0] + '的西方！',
        { mode: 'mc', trap: '參考點對調方向須相反' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, '嘉欣面向「南方」站立，請問她的【右面】是哪一個方向？（小心不要背成右東！）',
        '西方', ['東方', '北方', '南方'],
        '面向南方時身體轉了半圈，左面是東方、右面變成西方！',
        { mode: 'mc', trap: '面向南方左右方向反轉' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, '傍晚時志豪面向落日（西方）站立，請問他的【右面】是哪一個方向？',
        '北方', ['南方', '東方', '西方'],
        '面向西方時，按順時針西→北，右面正是北方！',
        { mode: 'mc', trap: '面向西方時右面為北' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, '看附圖，「' + m.C + '」在「' + m.E + '」的哪一個方向？（小心以「' + m.E + '」為中心看！）',
        '西方', ['東方', '北方', '南方'],
        '站在' + m.E + '望向' + m.C + '是在左方，即西方！',
        { mode: 'mc', svg: m.svg, trap: '中心點非圖中央位置' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, '看附圖，小明從「' + m.E + '」先走到「' + m.C + '」，再走到「' + m.S + '」，他依次向哪兩個方向走？',
        '先向西方，再向南方', ['先向東方，再向南方', '先向西方，再向北方', '先向南方，再向西方'],
        m.E + ' → ' + m.C + ' 是向左（西方），' + m.C + ' → ' + m.S + ' 是向下（南方）。',
        { mode: 'mc', svg: m.svg, trap: '連續兩步方向判斷' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, '冬天吹「北風」（風從北方吹來），操場上的國旗會被吹向哪一個方向飄揚？',
        '南方', ['北方', '東方', '西方'],
        '北風是由北方吹往南方的風，所以國旗會飄向南方！',
        { mode: 'mc', trap: '風向是來向，旗飄向相反方向' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '（推理題）四間店鋪排成一橫排由西至東：麵包店在書店的西方，玩具店在書店的東方，花店在麵包店的西方。請問最【西面】是哪一間店鋪？',
        '花店', ['麵包店', '書店', '玩具店'],
        '由西至東排列：花店 → 麵包店 → 書店 → 玩具店，最西面是花店！',
        { mode: 'mc', trap: '東西方向橫排多條件推理' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '（思考題）小明原本面向「北方」，他先「向右轉」，再「向後轉」。他最後面向哪一個方向？',
        '西方', ['東方', '南方', '北方'],
        '面向北 → 向右轉變面向「東」→ 再向後轉（相反方向）變面向「西」！',
        { mode: 'mc', trap: '連續向右轉再向後轉' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['蘋果', '橙', '香蕉', '提子', '西瓜', '士多啤梨'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, '人') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, '看附圖象形圖（每個 ● 代表 1 人），喜歡吃「' + p.cats[idx] + '」的有多少人？',
        p.vals[idx] + ' 人', [(p.vals[idx] + 1) + ' 人', (p.vals[idx] - 1) + ' 人', (p.vals[idx] + 2) + ' 人'],
        '點數「' + p.cats[idx] + '」一行的圓點數，共有 ' + p.vals[idx] + ' 個 ＝ ' + p.vals[idx] + ' 人。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, '看附圖象形圖，最受同學歡迎的是哪一種水果？',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' 共有 ' + mx + ' 個 ●，為四項最多。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, '看附圖象形圖，最少同學喜歡哪一種水果？',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' 只有 ' + mn + ' 個 ●，為四項最少。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, '根據附圖，最多人喜歡和最少人喜歡的水果相差多少人？',
        (mx - mn) + ' 人', [(mx + mn) + ' 人', mx + ' 人', mn + ' 人'],
        mx + ' － ' + mn + ' ＝ ' + (mx - mn) + ' 人。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, '根據附圖，這次統計【一共】訪問了多少位同學？',
        tot + ' 位', [(tot - 2) + ' 位', (tot + 2) + ' 位', (tot - p.vals[0]) + ' 位'],
        p.vals.join(' ＋ ') + ' ＝ ' + tot + ' 位。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, '根據附圖，喜歡「' + p.cats[0] + '」和「' + p.cats[1] + '」的同學合共有多少人？',
        sum + ' 人', [Math.abs(p.vals[0] - p.vals[1]) + ' 人', (sum + 1) + ' 人', (p.vals[2] + p.vals[3]) + ' 人'],
        p.vals[0] + ' ＋ ' + p.vals[1] + ' ＝ ' + sum + ' 人。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, '根據附圖，喜歡「' + p.cats[1] + '」和「' + p.cats[2] + '」的人數相差多少人？',
        diff + ' 人', [(p.vals[1] + p.vals[2]) + ' 人', (diff + 1) + ' 人', Math.max(p.vals[1], p.vals[2]) + ' 人'],
        Math.max(p.vals[1], p.vals[2]) + ' － ' + Math.min(p.vals[1], p.vals[2]) + ' ＝ ' + diff + ' 人。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, '根據附圖，受歡迎程度排「第 2 位」的是哪一種水果？',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        '由多至少依次為 8、6、5、3，第 2 位是 6 人的 ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, '畫「象形圖」時，為甚麼每個圖案的大小和彼此之間的空位必須畫得一樣大？',
        '這樣才可直接比較各排的長短，不會造成視覺誤導',
        ['因為數量越多的圖案應該畫越大', '只是為了好看，其實不用對齊', '畫不同大小會更好數'],
        '圖案大小及間距統一對齊，才能用圖案排出的長度正確比較多寡！', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['小狗', '小貓', '倉鼠', '金魚'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, '附圖記錄了 2B 班同學飼養的寵物數目（每個 ● 代表 1 隻），同學共養了多少隻「' + cats[idx] + '」？',
        vals[idx] + ' 隻', [(vals[idx] + 1) + ' 隻', (vals[idx] - 1) + ' 隻', (vals[idx] + 2) + ' 隻'],
        '數「' + cats[idx] + '」一排共有 ' + vals[idx] + ' 隻。',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '隻') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['紅色', '藍色', '黃色', '綠色'], vals = [5, 7, 5, 3];
      return H.mkQ(1, '看附圖象形圖，哪兩種顏色的喜愛人數「一樣多」？',
        '紅色和黃色', ['紅色和藍色', '藍色和綠色', '黃色和綠色'],
        '紅色和黃色同樣各有 5 個 ●（5 人）。',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, '人') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['足球', '籃球', '游泳', '跑步'], vals = [8, 4, 5, 7];
      return H.mkQ(1, '看附圖，喜歡「足球」的人數是喜歡「籃球」的多少倍？',
        '2 倍', ['4 倍', '3 倍', '12 倍'],
        '足球 8 人 ÷ 籃球 4 人 ＝ 2 倍。',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['蘋果', '橙', '香蕉', '提子'], vals = [6, 7, 4, 5];
      return H.mkQ(2, '看附圖，如果今天新來了 3 位喜歡「蘋果」的插班生，現在最受歡迎的是哪一種水果？有多少人喜歡？',
        '蘋果，有 9 人', ['橙，有 7 人', '蘋果，有 6 人', '橙，有 10 人'],
        '蘋果原本 6 人 ＋ 3 人 ＝ 9 人，超越橙（7 人）成為最多！',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '動態新增人數改變排名' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['巴士', '港鐵', '校巴', '步行'], vals = [5, 9, 6, 4];
      return H.mkQ(2, '看附圖，乘「巴士」的同學要再多幾人，才會和最多人使用的交通工具人數一樣？',
        '4 人', ['5 人', '9 人', '14 人'],
        '最多是港鐵 9 人，巴士有 5 人，還差 9 － 5 ＝ 4 人。',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '補齊差額達最高組' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['繪畫', '跳舞', '唱歌', '下棋'], vals = [7, 4, 6, 5];
      return H.mkQ(2, '看附圖，人數【多於 5 人】（不包括剛好 5 人）的興趣班合共有多少人？',
        '13 人', ['18 人', '22 人', '7 人'],
        '「多於 5 人」不包括剛好 5 人的下棋！只有繪畫（7）和唱歌（6），合共 7 ＋ 6 ＝ 13 人！',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '「多於 5」不含 5 本身' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['晴天', '多雲', '雨天', '打風'], vals = [8, 5, 3, 0];
      return H.mkQ(2, '附圖記錄了過去 16 天的天氣，請問這 16 天裏有多少天「打風」？晴天比雨天多幾天？',
        '打風 0 天；晴天比雨天多 5 天',
        ['打風 1 天；晴天比雨天多 5 天', '打風 0 天；晴天比雨天多 3 天', '打風 0 天；晴天比雨天多 11 天'],
        '打風一排沒有圖案代表 0 天；晴天 8 － 雨天 3 ＝ 多 5 天。',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, '天'), trap: '空排代表 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['蛋撻', '麵包', '蛋糕', '餅乾'], vals = [6, 5, 8, 4];
      return H.mkQ(2, '看附圖，買「蛋撻」和「麵包」的總人數，比買「蛋糕」的多多少人？',
        '3 人', ['11 人', '19 人', '2 人'],
        '蛋撻 6 ＋ 麵包 5 ＝ 11 人；比蛋糕 8 人多 11 － 8 ＝ 3 人。',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '先加兩組再與第三組求差' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['春', '夏', '秋', '冬'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, '2A 班全班共有 26 位同學，附圖記錄了今天有上學的同學最喜歡的季節（每人只選 1 個）。請問今天有幾位同學【缺席】未投票？',
        '4 位', ['22 位', '5 位', '6 位'],
        '已投票 ＝ 5 ＋ 7 ＋ 4 ＋ 6 ＝ 22 位；缺席 ＝ 26 － 22 ＝ 4 位！',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '全班總數減圖中總人數求缺席' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['原子筆', '鉛筆', '間尺', '擦膠'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '（列式應用題）附圖記錄了文具店上午售出四款文具的數量（每個 ● 代表 1 件）。如果每件文具一律特價 ' + p + ' 元，上午共收得多少元？',
        tot + ' 元', ['18 元', (6 * p) + ' 元', (tot + p) + ' 元'],
        '總件數 ＝ 4 ＋ 6 ＋ 3 ＋ 5 ＝ 18 件；總收入 ＝ ' + p + ' × 18 ＝ ' + tot + ' 元。',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, '件'), trap: '點數總件數再乘單價' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['故事書', '漫畫書', '科學書'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '（列式應用題）小晴共有 25 本圖書，分為故事書、漫畫書、科學書和百科書四類。附圖已畫出前三類的本數（每個 ● 代表 1 本），請問小晴有多少本「百科書」？',
        fourth + ' 本', ['18 本', (fourth + 1) + ' 本', (fourth - 1) + ' 本'],
        '前三類合共 ＝ 7 ＋ 6 ＋ 5 ＝ 18 本；百科書 ＝ 25 － 18 ＝ ' + fourth + ' 本！',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, '本'), trap: '由總數倒扣圖中三組求第四組' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* LearnMore HK P2 Real-Exam Addon (+74 authentic HK school exam templates, appended at index >= 20) */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS;
  B.P2 = B.P2 || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"用中國數字寫出「608」：______","六百零八",[],"百位是 6（六百），十位是 0（讀作「零」），個位是 8（八），合起來是「六百零八」。 ｜ 評分紅線：錯字或漏寫「零」均不給分。","fill","中間補零讀寫",null],[1,"用阿拉伯數字寫出「八百五十」：______","850",[],"八百即百位為 8，五十即十位為 5，個位沒有數字補 0，寫作 850。 ｜ 評分紅線：全對給分。","fill","末尾補零",null],[1,"在「839」這個數裏：(a) 數字「3」在 ______ 位；(b) 數字「8」表示的數值是 ______。","(a) 十；(b) 800",[],"從右起依次為個位、十位、百位。「3」在十位；「8」在百位，所以數值是 800。 ｜ 評分紅線：(a)、(b) 各佔一半分數；若(b)寫「百」而非「800」不給分。","fill","混淆數位與數值",null],[1,"填上適當的數：574 = 70 +  ______ +  ______","500，4（次序可互換）",[],"574 由 500、70 和 4 組成，已寫出 70，餘下為 500 和 4。 ｜ 評分紅線：全對才給分，兩個空格次序可互換。","fill","展開式順序打亂",null],[1,"把以下的數由大至小排列：472，742，427，724（全對才給分）","742 > 724 > 472 > 427",[],"先比較百位（7 > 4），再比較十位（742 > 724；472 > 427）。 ｜ 評分紅線：必須由大至小完整排列，錯一個或排反方向全題 0 分。","fill","全對才給分",null],[1,"依規律填寫數字：(a) 350，400，______，500，______；(b) 900，______，700，______，500","(a) 450，550；(b) 800，600",[],"(a) 每次順數加 50；(b) 每次倒數減 100。 ｜ 評分紅線：每空 1 分。","fill","順數與倒數混考",null],[1,"最大的三位雙數是多少？","998",["900","990","999"],"最大的三位數是 999（單數），減 1 得最大的三位雙數 998。 ｜ 評分紅線：選 C 給分。","mc","單雙數極值概念",null],[2,"用數字卡「0、4、7」組成一個最小的三位單數：______","407",[],"百位不能是 0，且單數的個位必須是單數（只能放 7），故百位放 4、十位放 0、個位放 7，得 407。 ｜ 評分紅線：寫「047」或「470」均為 0 分。","fill","0不可放百位、單雙數限制",null],[1,"看算柱作答：\n(a) 算柱表示的數讀作：______；(b) 十位數字是 ______，表示 ______。","(a) 六百零五；(b) 0，0",[],"百位 6 粒、十位空柱即 0、個位 5 粒，數為 605，讀作六百零五。 ｜ 評分紅線：(a) 讀作必須寫中國數字；(b) 兩空全對給分。","fill","十位無算珠補零",{"kind":"abacus_3col","columns":["百","十","個"],"beads":[6,0,5]}],[3,"在算柱（現顯示 524）上再加 2 粒算珠，使它成為一個最大的三位單數，這個數是 ______。","625",[],"要令數值最大，應盡量把算珠加在百位，但個位現為 4（雙數），必須先加 1 粒在個位變成 5（單數），餘下 1 粒加在百位變成 6，得 625。 ｜ 評分紅線：答 724（忽略單數條件）得 0 分。","fill","算柱加珠求最大單數",{"kind":"abacus_3col","columns":["百","十","個"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"個位 7+6=13（進 1），十位 8+5+1=14（進 1），百位 4+3+1=8，得 843。 ｜ 評分紅線：答案正確給分。","fill","連續進位",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463；463 + 347 = 810。 ｜ 評分紅線：答案正確給分。","fill","三個三位數連加",null],[1,"82 - 37 = ?","45",[],"個位 2 不夠減 7，向十位借 1 變 12 - 7 = 5；十位 7 - 3 = 4，得 45。 ｜ 評分紅線：答案正確給分。","fill","退位減法",null],[1,"91 - 36 - 28 = ?","27",[],"由左至右計算：91 - 36 = 55；55 - 28 = 27。 ｜ 評分紅線：答案正確給分；學生常誤先算 36 - 28。","fill","兩位數連減",null],[2,"348 + square = 523，square =  ______","175",[],"用和減去已知加數：523 - 348 = 175。 ｜ 評分紅線：答案正確給分。","fill","逆向加數求解",null],[2,"下列哪一道算式最適合用來估算 289 + 412 的結果？","300 + 400",["200 + 400","300 + 500","200 + 500"],"289 最接近 300，412 最接近 400，故最適合用 300 + 400 估算。 ｜ 評分紅線：選 B 給分。","mc","百位估算四捨五入",null],[3,"在加法直式方格內填上適當數字，使算式成立：2square 7 + \triangle 68 = 645，則 square =  ______，\triangle =  ______。","□ = 7，△ = 3",[],"個位 7+8=15（寫 5 進 1）；十位 □+6+1 尾數為 4，故 □=7（進 1）；百位 2+△+1=6，故 △=3。驗算：277 + 368 = 645。 ｜ 評分紅線：兩格全對給滿分，常見錯誤為忘記加上個位進位的 1。","fill","直式進位反推空格",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"烘焙店昨天賣出蛋撻 368 個，今天賣出蛋撻 275 個，兩天共賣出蛋撻多少個？","643 個",[],"兩天共賣出蛋撻：\n368 + 275 = 643（個）\n答：兩天共賣出蛋撻 643 個。 ｜ 評分紅線：橫式 1.5 分、答案 1 分、題解及名數 0.5 分；橫式錯全題 0 分。","word","港式評分紅線",null],[1,"花店原有鬱金香 94 枝，上午賣出 28 枝，下午賣出 37 枝，花店還餘鬱金香多少枝？","29 枝",[],"花店還餘鬱金香：\n94 - 28 - 37 = 29（枝）\n答：花店還餘鬱金香 29 枝。 ｜ 評分紅線：橫式正確給分；亦可分兩步算總賣出再減。","word","兩次賣出求餘下",null],[2,"果籃裏有曲奇餅 24 塊、士多啤梨 38 粒和提子 126 粒。果籃裏共有水果多少粒？","164 粒",[],"曲奇餅不是水果，屬多餘資訊。\n共有水果：38 + 126 = 164（粒）\n答：果籃裏共有水果 164 粒。 ｜ 評分紅線：若把曲奇餅 24 也加進去，橫式錯全題 0 分！","word","多餘資訊干擾：分類篩選",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"由左至右：420 - 38 = 382；382 + 75 = 457。 ｜ 評分紅線：答案正確給分；學生常誤先算 38 + 75。","fill","加減混合由左至右",null],[2,"84 - (quad) = 39，(quad) =  ______","45",[],"減數 = 被減數 - 差 = 84 - 39 = 45。 ｜ 評分紅線：答案正確給分；學生常誤把兩數相加。","fill","逆向減數求解",null],[2,"模型店昨天售出積木 178 盒，比今天少售出 36 盒。今天售出積木多少盒？","214 盒",[],"昨天比今天少，代表今天比昨天多，要用加法。\n今天售出積木：\n178 + 36 = 214（盒）\n答：今天售出積木 214 盒。 ｜ 評分紅線：橫式錯（誤寫 178 - 36）全題 0 分！","word","逆向比較",null],[2,"詠詩用了 245 元買了一對運動鞋後，還餘下 168 元。詠詩原有多少元？","413 元",[],"原有的錢 = 用去的錢 + 餘下的錢。\n詠詩原有：\n245 + 168 = 413（元）\n答：詠詩原有 413 元。 ｜ 評分紅線：橫式誤寫 245 - 168 全題 0 分。","word","原有量反推",null],[2,"表姐買了 45 隻雞蛋，製作布甸用了兩打後，還餘雞蛋多少隻？","21 隻",[],"一打 = 12 隻，兩打 = 24 隻。\n還餘雞蛋：45 - 24 = 21（隻）\n答：還餘雞蛋 21 隻。 ｜ 評分紅線：若誤以兩打為 2 隻或 20 隻，橫式錯全題 0 分。","word","隱藏數量：半打/兩打",null],[3,"如果 ★ + ★ = 16，且 ★ + ▲ = 15，那麼 ▲ = ？","7",["6","8","9"],"由 ★ + ★ = 16 得 ★ = 8；再代入 8 + ▲ = 15，得 ▲ = 7。 ｜ 評分紅線：選 B 給分。","mc","圖形代數思維",null]],"MATH-P2-04-MULT":[[1,"8 \times 7 = ?","56",[],"根據八的乘法口訣：八七五十六，得 56。 ｜ 評分紅線：答案正確給分。","fill","乘法口訣熟練度",null],[1,"9 \times 0 =  ______ ；若 100 \times square = 0，則 square =  ______。","0；0",[],"0 乘任何數都等於 0；100 乘 0 才等於 0。 ｜ 評分紅線：每空 1 分；學生常誤答 9 或 1。","fill","0乘任何數得0",null],[1,"(a) 6 \times (quad) = 48 ； (b) (quad) \times 9 = 63","(a) 8；(b) 7",[],"(a) 六八四十八，填 8；(b) 七九六十三，填 7。 ｜ 評分紅線：每空 1 分。","fill","逆向乘數表",null],[1,"下列哪一道算式與 7 \times 4 的結果相同？","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 表示 4 個 7 連加，即 7 + 7 + 7 + 7 = 28。 ｜ 評分紅線：選 C 給分。","mc","連加與乘法意義轉換",null],[1,"在空格內填上適當數字：9 \times 4 = 4 \times square，square =  ______。","9",[],"乘法具交換性質，9 × 4 = 4 × 9 = 36，故填 9。 ｜ 評分紅線：答 36（誤填積而非乘數）得 0 分。","fill","乘法交換性質",null],[1,"看圖填寫：\n(a) ______ 個 ______ 連加；(b) 乘式：______ × ______ = ______ 粒。","(a) 5 個 6 連加；(b) 6 × 5 = 30 粒（香港亦接納 5 × 6）",[],"每碟 6 粒，共 5 碟，即 5 個 6 連加，6 × 5 = 30 粒。 ｜ 評分紅線：全對才給分。","fill","每組數量×組數概念",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"在橫線上填上合適的兩個數字（不可填 0）：8 \times  ______ = 4 \times  ______","例如：1 與 2（或 2 與 4、3 與 6、4 與 8 等，後數為前數的 2 倍）",[],"8 是 4 的 2 倍，所以左邊乘數為 k 時，右邊乘數須為 2k（如 8 × 3 = 4 × 6 = 24）。 ｜ 評分紅線：凡左右兩邊乘積相等且非 0 均給分。","fill","倍半拆分等式",null],[1,"每盒彩色蠟筆有 50 枝，圖書館買了 6 盒，共有 ______ 個 50，即是 ______ 枝。","6；300",[],"6 盒即 6 個 50；50 × 6 = 300 枝。 ｜ 評分紅線：每空 1 分。","fill","數個50/100的倍數計算",null],[2,"科學故事書有 135 頁，偵探故事書比科學故事書多 48 頁。兩本書共有多少頁？","318 頁",[],"先求偵探故事書頁數：135 + 48 = 183（頁）\n兩本書共有：135 + 183 = 318（頁）\n（或橫式：135 + 48 + 135 = 318）\n答：兩本書共有 318 頁。 ｜ 評分紅線：學生最常漏加第一本書（只答 183 頁），只給部分步驟分或扣橫式分。","word","兩步比較再求和",null],[2,"俊熙和 5 位同學各買一盒價值 8 元的果汁，他們共需付 ______ 元。","48",[],"俊熙加上 5 位同學共有 1 + 5 = 6 人；8 × 6 = 48 元。 ｜ 評分紅線：答 40（漏計主角本人）得 0 分。","fill","隱藏數量：主角和N位朋友",null],[2,"樂兒每天練習彈琴 6 首樂曲，她一星期共練習了多少首樂曲？","42 首",[],"一星期有 7 天。\n一星期共練習：6 × 7 = 42（首）\n答：她一星期共練習了 42 首樂曲。 ｜ 評分紅線：橫式 6 × 7 = 42（首），答句與名數齊全。","word","隱藏數量：一星期",null],[2,"一盒蛋卷有 8 條，每盒售 15 元。爸爸買了 4 盒，共買了蛋卷多少條？","32 條",[],"題目問「多少條」，價錢 15 元為多餘資訊。\n共買蛋卷：8 × 4 = 32（條）\n答：共買了蛋卷 32 條。 ｜ 評分紅線：誤用 15 × 4 全題 0 分。","word","多餘資訊干擾：價錢vs數量",null],[3,"公園小路旁排了一行街燈，共有 9 盞，每兩盞街燈之間相隔 5 米。從第 1 盞到第 9 盞街燈共有 ______ 米。","40",[],"9 盞街燈之間共有 9 - 1 = 8 個間隔；5 × 8 = 40 米。 ｜ 評分紅線：最常見失分為直接算 5 × 9 = 45 米（0 分）。","fill","植樹間隔問題(N-1)",null]],"MATH-P2-11-NOTES":[[2,"8 歲的子朗跟爸爸、媽媽到海洋館參觀。成人門票每位 295 元，小童門票每位 160 元。子朗一家共需付門票多少元？","750 元",[],"「8 歲」只用來判斷子朗買小童票；爸爸和媽媽共 2 位成人。\n共需付：295 + 295 + 160 = 750（元）\n答：子朗一家共需付門票 750 元。 ｜ 評分紅線：常見錯誤：只加 1 次成人票（295 + 160）或誤加上 8 歲。","word","隱藏數量：一家人、多餘資訊干擾：年齡",null],[3,"一個菠蘿包售 6 元，現推出「買 5 送 1」優惠。哥哥要買 6 個菠蘿包，只需付 ______ 元。","30",[],"買 5 個即免費送 1 個（合共 6 個），所以只需付 5 個的價錢：6 × 5 = 30 元。 ｜ 評分紅線：誤答 36 元得 0 分。","fill","買N送1促銷邏輯",null],[1,"$24.60 即是 ______ 元 ______ 角。","24，6",[],"小數點前為元（24 元），小數點後第一位為角（6 角）。 ｜ 評分紅線：若誤把 .60 寫成 60 角得 0 分。","fill","小數標價轉元角",null],[1,"一盒牛奶售 20 元，小琪只用 5 元硬幣付款，需要付 5 元硬幣 ______ 個。","4",[],"5 × 4 = 20，所以需付 4 個 5 元硬幣。 ｜ 評分紅線：答案正確給分。","fill","硬幣個數換算",null],[1,"鮮奶每盒售 14 元，三文治每份售 19 元。媽媽付 50 元買鮮奶和三文治各一份，應找回多少元？","17 元",[],"應找回：\n50 - 14 - 19 = 17（元）\n答：應找回 17 元。 ｜ 評分紅線：必須使用「找回」；橫式正確才給分。","word","付款找回兩步連減",null],[2,"背囊售 288 元、水壺售 165 元、餐盒售 215 元。子軒有 400 元，他最多可同時買哪兩件物品？","水壺和餐盒",[],"逐組相加：背囊+水壺 = 453 元（超過）；背囊+餐盒 = 503 元（超過）；水壺+餐盒 = 165 + 215 = 380 元（≤ 400 元）。 ｜ 評分紅線：全對才給分。","fill","預算組合判斷",null]],"MATH-P2-08-METER":[[2,"以單名數或複名數填寫：(a) 4 米 7 厘米 = ______ 厘米；(b) 325 厘米 = ______ 米 ______ 厘米。","(a) 407；(b) 3，25",[],"1 米 = 100 厘米。(a) 400 + 7 = 407 厘米；(b) 325 = 300 + 25 = 3 米 25 厘米。 ｜ 評分紅線：(a) 極易誤寫 47 厘米（漏補 0）；每題全對給分。","fill","單位混用換算：中間補零",null],[1,"填上適當的長度單位（厘米 / 米）：(a) 課室的門約高 210 ______；(b) 標準籃球場長約 28 ______。","(a) 厘米；(b) 米",[],"門高約 2 米即約 210 厘米（若寫米會變 210 米過高）；籃球場長約 28 米。 ｜ 評分紅線：每空 1 分；必須使用香港術語「厘米／米」。","fill","生活長度感(厘米vs米)",null],[1,"下列哪一種工具最適合用來量度學校操場跑道的長度？","滾輪",["厘米尺","米尺","軟尺"],"操場跑道較長且有彎道，最適合用滾輪（trundle wheel）量度。 ｜ 評分紅線：選 C 給分。","mc","合適量度工具",null],[2,"細看直尺量度圖：\n(a) 水彩筆長 ______ 厘米；(b) 萬字夾比水彩筆短 ______ 厘米。","(a) 9；(b) 5",[],"水彩筆起點在 2 cm 而非 0 cm，故長度 = 11 - 2 = 9 厘米；兩者相差 9 - 4 = 5 厘米。 ｜ 評分紅線：(a) 誤讀終點 11 厘米得 0 分。","fill","非零刻度起點量度",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"水彩筆","startCm":2,"endCm":11},{"name":"萬字夾","startCm":0,"endCm":4}]}],[1,"明軒一隻腳掌長約 18 厘米，他用腳量度鞋櫃的長度，剛好是 5 隻腳掌的長度。鞋櫃約長 ______ 厘米。","90",[],"18 × 5 = 90（或 18+18+18+18+18 = 90）厘米。 ｜ 評分紅線：答案正確給分。","fill","以自訂單位估計長度",null],[1,"把下列物件依實物厚度由厚至薄排列（填寫英文字母，全對才給分）：\nA. 盒裝紙巾  B. 八達通卡  C. 數學課本","A > C > B",[],"盒裝紙巾最厚，其次是數學課本，八達通卡最薄。 ｜ 評分紅線：全對才給分。","fill","實物厚度常識排序、全對才給分",null]],"MATH-P2-09-TIME3":[[1,"寫出鐘面所顯示的時間：\n______ 時 ______ 分","4 時 48 分",[],"時針已過 4 但未到 5，故為 4 時；分針在 9（45 分）後 3 小格，即 48 分。 ｜ 評分紅線：極易誤讀成「5 時 48 分」（全題 0 分）。","fill","分針近整點易誤讀下一小時",{"kind":"analog_clock","hour":4,"minute":48}],[1,"思穎在上午 7 時 16 分開始吃早餐，在上午 7 時 49 分吃完。她吃早餐用了 ______ 分鐘。","33",[],"49 - 16 = 33 分鐘。 ｜ 評分紅線：答案正確給分。","fill","同小時時間差",null],[1,"1 小時 35 分鐘共有 ______ 分鐘。","95",[],"1 小時 = 60 分鐘；60 + 35 = 95 分鐘。 ｜ 評分紅線：誤以 100 進制寫 135 分鐘得 0 分。","fill","小時化分鐘60進制",null]],"MATH-P2-10-AMPM":[[2,"音樂會於 `11:25 a.m.` 開始，歷時 1 小時 45 分鐘，音樂會於 ______ 午 ______ 時 ______ 分結束。","下午 1 時 10 分（或 1:10 p.m.）",[],"25 分 + 45 分 = 70 分 = 1 小時 10 分；11 時 + 1 小時 + 1 小時 10 分 = 下午 1 時 10 分。 ｜ 評分紅線：全對才給分；漏改「上午」為「下午」扣分或 0 分。","fill","跨越正午(a.m.轉p.m.)、60進制進位",null],[1,"(a) 2024 年是閏年，這年共有 ______ 天，2 月有 ______ 天；下一個閏年是 ______ 年。\n(b) 一星期的第一天是星期 ______；______ 12 時是一天的結束（填「正午」或「午夜」）。","(a) 366，29，2028；(b) 日，午夜",[],"閏年 366 天（2 月 29 天），每 4 年一閏（2024 + 4 = 2028）；一星期首日是星期日；午夜 12 時為一天結束。 ｜ 評分紅線：每空 1 分。","fill","平年閏年與月大月小常識",null],[2,"學校在 5 月 14 日開始舉行一連 4 天的書展，書展的完結日期是 ______ 月 ______ 日。","5 月 17 日",[],"包括 5 月 14、15、16、17 日共 4 天（14 + 4 - 1 = 17 日）。 ｜ 評分紅線：學生最常誤答 5 月 18 日（14 + 4），得 0 分。","fill","首尾均計日數(加日減1)",null],[3,"科學館在 7 月 30 日至 8 月 2 日期間進行維修關閉，科學館共關閉了 ______ 天。","4",[],"7 月是月大有 31 天，關閉日期為 7 月 30 日、31 日、8 月 1 日、2 日，共 4 天。 ｜ 評分紅線：須記清 7 月有 31 天（誤當 30 天會漏計 1 天）。","fill","跨月首尾均計日數",null],[2,"觀察 2026 年 5 月月曆（5 月 1 日為星期五，全月 31 天）：\n(a) 這個月的第二個星期六是 ______ 月 ______ 日；\n(b) 5 月共有 ______ 個星期五。","(a) 5 月 9 日；(b) 5",[],"5 月 1 日是星期五，故星期六為 2、9、16、23、30 日（第二個為 9 日）；星期五為 1、8、15、22、29 日共 5 個。 ｜ 評分紅線：每題全對才給分。","fill","月曆星期推算、全對才給分",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"細看下列英文字母：`H  O  P  T  S  B`（全對才給分）\n(a) 只由直線組成的字母：______；(b) 由直線和曲線組成的字母：______。","(a) H、T；(b) P、B",[],"H 和 T 全是直線；O 和 S 全是曲線；P 和 B 同時包含直線和曲線。 ｜ 評分紅線：每小題漏寫或多寫任何一個字母均得 0 分。","fill","全對才給分",null],[1,"把以下含有垂直線的英文字母全部寫出來（全對才給分）：`A  E  L  N  H  S`","E、L、H",[],"E、L、H 均含有相交成直角的橫線與豎線（垂直線）；A、N 為斜線相交，S 為曲線。 ｜ 評分紅線：全對才給分。","fill","垂直線辨識",null]],"MATH-P2-13-ANGLES":[[1,"比較以下三個角的大小，由大至小排列（寫出英文字母，全對才給分）：\n______ > ______ > ______","B > C > A",[],"角的大小取決於兩條邊張開的幅度，與邊的長短無關。鈍角 B (125°) > 直角 C (90°) > 銳角 A (55°)。 ｜ 評分紅線：全對才給分；故意把銳角畫得邊長較長以測真概念。","fill","角的大小與邊長無關、全對才給分",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"觀察圖中的四邊形：\n這個圖形有直角 ______ 個、銳角 ______ 個、鈍角 ______ 個。","2，1，1",[],"左邊上下兩角為直角（2 個），右上為鈍角（1 個），右下為銳角（1 個）。 ｜ 評分紅線：每空 1 分。","fill","圖形內角分類計數",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"下列哪一個整點鐘面的時針和分針之間形成了「銳角」？","2 時正",["3 時正","5 時正","6 時正"],"2 時正兩針相隔 2 大格（60° 銳角）；3 時正為 90° 直角；5 時正為 150° 鈍角；6 時正為 180° 平角。 ｜ 評分紅線：選 A 給分。","mc","鐘面指針形成銳角/直角/鈍角",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"一個五角錐體共有 ______ 個面，它的底面是 ______ 形，所有側面都是 ______ 形。","6，五邊，三角",[],"n 角錐共有 n + 1 個面（1 個 n 邊形底面 + n 個三角形側面），故五角錐有 6 個面。 ｜ 評分紅線：每空 1 分。","fill","角錐面數與底面形狀",null],[1,"一個六角柱體共有 ______ 個面，它的兩個底面都是 ______ 形，側面是 ______ 形。","8，六邊，長方（或四邊）",[],"n 角柱共有 n + 2 個面（2 個 n 邊形底面 + n 個長方形側面），故六角柱有 8 個面。 ｜ 評分紅線：每空 1 分。","fill","角柱面數與底側面特性",null],[2,"手工課上有 1 個六邊形和 6 個三角形的硬卡紙，把它們剛好拼合起來，可以拼出哪一種立體圖形？______ 體。","六角錐",[],"1 個六邊形作底面、6 個三角形作側面，可拼出六角錐體。 ｜ 評分紅線：須寫清「六角錐體」（只寫「錐體」不給全分）。","fill","由平面零件反推立體名稱",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"下列哪一個立體圖形「只有曲面，沒有平面」，而且向任何方向都能滾動？","球體",["圓柱體","圓錐體","三角柱體"],"圓柱有 2 個平面和 1 個曲面；圓錐有 1 個平面和 1 個曲面；只有球體全是曲面。 ｜ 評分紅線：選 C 給分。","mc","立體曲面與滾動特性",null],[1,"看圖分類：（全對才給分）\n(a) 四邊形：______；(b) 五邊形：______；(c) 六邊形：______。","(a) B、E；(b) C；(c) D",[],"正方形和長方形均有 4 條直邊，均屬四邊形（符合香港集合包容定義）。 ｜ 評分紅線：(a) 若漏寫正方形 B 得 0 分。","fill","集合包容定義：正方形屬四邊形",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"心瑜正面向西方站立，她的背向是 ______ 方。","東",[],"東與西相對，南與北相對；面向西方時背向東方。 ｜ 評分紅線：答案正確給分。","fill","相反方向對應",null],[2,"朗軒面向東方，他向右轉一個直角後，會面向 ______ 方。","南",[],"順時針順序為北 → 東 → 南 → 西。面向東向右轉（順時針）90° 會面向南方。 ｜ 評分紅線：答案正確給分；學生常混淆左轉與右轉。","fill","左右轉直角方向感",null],[2,"根據社區平面圖（上方為北方）：\n[上排：圖書館、公園、泳池｜中排：郵局、中心廣場、學校｜下排：麵包店、港鐵站、超級市場]\n(a) 學校在中心廣場的 ______ 方；\n(b) 中心廣場在港鐵站的 ______ 方；\n(c) 小晴從麵包店出發，先向東走一格，再向北走兩格，便到達 ______。","(a) 東；(b) 北；(c) 公園",[],"(a) 以中心廣場為參照，學校在右邊即東方；(b) 以港鐵站為參照，中心廣場在上方即北方；(c) 麵包店向東到港鐵站，再向北兩格經中心廣場到達公園。 ｜ 評分紅線：每小題 1 分；(b) 常見錯誤為把參照物顛倒答「南」。","fill","相對參照物反轉陷阱",{"kind":"grid_map_4dir","northArrow":"up","grid":[["圖書館","公園","泳池"],["郵局","中心廣場","學校"],["麵包店","港鐵站","超級市場"]]}]],"MATH-P2-17-PICTO":[[1,"細看「二乙班同學最喜愛的課外活動」象形圖（每個圖案代表 1 人）：羽毛球 7 人、繪畫 9 人、游泳 6 人、下棋 4 人、單車 5 人。\n(a) 最多同學喜愛的活動是 ______，有 ______ 人；\n(b) 喜愛繪畫的比喜愛下棋的多 ______ 人；\n(c) 二乙班共有同學 ______ 人。","(a) 繪畫，9；(b) 5；(c) 31",[],"(a) 最多是繪畫（9 人）；(b) 9 - 4 = 5 人；(c) 7 + 9 + 6 + 4 + 5 = 31 人。 ｜ 評分紅線：每空 1 分。","fill","總人數求和防漏數",{"kind":"pictogram_1to1","title":"二乙班同學最喜愛的課外活動","unitPerIcon":1,"items":[{"label":"羽毛球","count":7},{"label":"繪畫","count":9},{"label":"游泳","count":6},{"label":"下棋","count":4},{"label":"單車","count":5}]}],[3,"承接水果攤象形圖（每個圖案代表 1 個：蘋果 8、橙 6、梨 5、芒果 9）。如果下午再賣出 4 個橙，屆時哪一種水果的全日總銷量最高？共有多少個？","橙，10 個",[],"橙原本 6 個，下午加 4 個變 10 個，超越芒果（9 個）成為最高。 ｜ 評分紅線：兩部分全對才給分。","fill","象形圖結合條件推理",{"kind":"pictogram_1to1","title":"水果攤上午售出的水果數量","unitPerIcon":1,"items":[{"label":"蘋果","count":8},{"label":"橙","count":6},{"label":"梨","count":5},{"label":"芒果","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B.P2[tid] = B.P2[tid] || [];
    ADDON[tid].forEach(function (row) {
      B.P2[tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7]) : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);