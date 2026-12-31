/* LearnMore HK P4 Math Bank (Original 20/topic + 123 Authentic HK Real-Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">長 ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">凹口闊 ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">深 ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || '中心', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">北</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '數量') + '</text>' +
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
  var B = root.LM_MATH_BANKS;
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, '計算：' + a + ' × ' + b + ' ＝',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        '先算 ' + a + ' × ' + (b / 10) + ' ＝ ' + (a * b / 10) + '，再在積的末尾補回 1 個 0，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, '計算：' + a + ' × ' + b + ' ＝',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        '按直式拆解：' + a + ' × ' + (b % 10) + ' ＝ ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' ＝ ' + (a * Math.floor(b / 10) * 10) + '；相加得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, '計算：' + a + ' × ' + b + ' ＝',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' ＝ ' + (a * (b % 10)) + '，加上 ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' ＝ ' + (a * Math.floor(b / 10) * 10) + '，共得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, '計算：' + a + ' × ' + b + ' ＝',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        '十位是 0 乘任何數得 0，記得加上個位進位：' + a + ' × ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, '計算：' + a + ' × ' + b + ' ＝',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        '先算 ' + (a / 10) + ' × ' + (b / 10) + ' ＝ ' + ((a / 10) * (b / 10)) + '，再補回 2 個 0，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, '下列哪個數最接近「' + a + ' × ' + b + '」的估算結果？',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + '，估算約為 ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, '用直式計算「' + a + ' × ' + b + '」時，用乘數的十位數字「' + tens + '」去乘 ' + a + '，實際上是在計算哪一道算式？',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' ＋ ' + (tens * 10)],
        '乘數十位上的 ' + tens + ' 代表 ' + (tens * 10) + '，故第二行部分積是 ' + a + ' × ' + (tens * 10) + ' ＝ ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, '巧算：' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' ＝',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        '先算 ' + pack[0] + ' × ' + pack[1] + ' ＝ ' + (pack[0] * pack[1]) + '，再乘 ' + pack[2] + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, '學校訂購了 ' + q + ' 套' + item + '，每套售 ' + p + ' 元，共須付多少元？',
        tot + ' 元', [(tot + p) + ' 元', (tot - q) + ' 元', (p + q) + ' 元'],
        '總價 ＝ ' + p + ' × ' + q + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, '禮堂排了 ' + rows + ' 行椅子，每行有 ' + seats + ' 張，禮堂共有椅子多少張？',
        tot + ' 張', [(rows + seats) + ' 張', (tot + seats) + ' 張', (tot - rows) + ' 張'],
        '總數 ＝ ' + seats + ' × ' + rows + ' ＝ ' + tot + ' 張。', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, '任意一個「兩位數」乘以另一個「兩位數」，所得的積可能是幾位數？',
        '三位數或四位數', ['一定是三位數', '一定是四位數', '兩位數或三位數'],
        '最小：10 × 10 ＝ 100（三位數）；最大：99 × 99 ＝ 9801（四位數），故只可能是三位數或四位數。', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, '用四格拆數法計算 ' + a + ' × ' + b + '，把 ' + a + ' 拆成 (' + a1 + ' ＋ ' + a2 + ')，把 ' + b + ' 拆成 (' + b1 + ' ＋ ' + b2 + ')，四格加起來的總積是多少？',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        '四格分別是 ' + (a1 * b1) + ' ＋ ' + (a1 * b2) + ' ＋ ' + (a2 * b1) + ' ＋ ' + (a2 * b2) + ' ＝ ' + ans + '（勿漏算交叉兩格！）。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3 個', '1000'],
        [50, 60, '3 個', '3000'],
        [125, 80, '4 個', '10000'],
        [250, 40, '4 個', '10000']
      ]);
      return H.mkQ(2, '算式「' + pack[0] + ' × ' + pack[1] + '」的積的末尾共有多少個「0」？（小心相乘後會產生額外的 0！）',
        pack[2], ['1 個', '2 個', '5 個'],
        pack[0] + ' × ' + pack[1] + ' ＝ ' + pack[3] + '，末尾共有 ' + pack[2] + ' 0（不只數兩個因數原本的 0！）。',
        { mode: 'mc', trap: '因數相乘產生額外尾零' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + '每天練習寫 ' + perDay + ' 個中文字，連續練習了 ' + weeks + ' 個星期，共寫了多少個字？',
        tot + ' 個', [(perDay * weeks) + ' 個', (perDay * weeks * 5) + ' 個', (tot + perDay) + ' 個'],
        '1 星期 ＝ 7 天，' + weeks + ' 星期 ＝ ' + days + ' 天；共寫 ' + perDay + ' × ' + days + ' ＝ ' + tot + ' 個字。',
        { mode: 'fill', trap: '隱藏數量（1 星期＝7 天）' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['蛋撻', '麵包', '蘋果', '橙']);
      return H.mkQ(2, '一個' + snack + '售 ' + price + ' 元，黃阿姨買了「一打半」，共須付多少元？',
        ans + ' 元', [(price * 12) + ' 元', (price * 6) + ' 元', (price * 15) + ' 元'],
        '「一打半」＝ 12 ＋ 6 ＝ 18 個；總價 ＝ ' + price + ' × 18 ＝ ' + ans + ' 元。',
        { mode: 'fill', trap: '隱藏數量（一打半＝18）' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, '志豪家距離學校 ' + dist + ' 米，他每天步行上學及放學「來回一次」。' + days + ' 個上課天共步行了多少米？',
        ans + ' 米', [(dist * days) + ' 米', (ans + dist) + ' 米', (dist * 4 * days) + ' 米'],
        '每天來回距離 ＝ ' + dist + ' × 2 ＝ ' + (dist * 2) + ' 米；' + days + ' 天共步行 ' + (dist * 2) + ' × ' + days + ' ＝ ' + ans + ' 米（切勿漏乘 2！）。',
        { mode: 'fill', trap: '來回忘記乘 2' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, '書店每本百科全書售 ' + pBook + ' 元，每個書包售 ' + pBag + ' 元。圖書館只買了 ' + books + ' 本百科全書，共須付多少元？',
        ans + ' 元', [(ans + pBag) + ' 元', (books * pBag) + ' 元', (books * (pBook + pBag)) + ' 元'],
        '書包售價屬多餘資訊，總價 ＝ ' + pBook + ' × ' + books + ' ＝ ' + ans + ' 元。',
        { mode: 'fill', trap: '多餘資訊干擾' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, '小晴計算「' + a + ' × 12」時，不小心把 12 看成 21，算出的結果比正確答案多了多少？',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        '多算了 (21 － 12) ＝ 9 個 ' + a + '，故多了 ' + a + ' × 9 ＝ ' + diff + '。',
        { mode: 'fill', trap: '看錯乘數求差額' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '（列式應用題）樂園門票成人每位 ' + pAdult + ' 元，小童每位 ' + pKid + ' 元。2 位老師帶領 ' + name + ' 和 ' + friends + ' 位同學去樂園參觀，全部人共須付門票費用多少元？',
        tot + ' 元', [(friends * pKid + adults * pAdult) + ' 元', (kids * pKid) + ' 元', ((kids + adults) * pKid) + ' 元'],
        '小童總人數 ＝ ' + name + '（1 人）＋ ' + friends + ' 位同學 ＝ ' + kids + ' 人！橫式：' + pAdult + ' × ' + adults + ' ＋ ' + pKid + ' × (' + friends + ' ＋ 1) ＝ ' + (adults * pAdult) + ' ＋ ' + (kids * pKid) + ' ＝ ' + tot + ' 元。',
        { mode: 'word', trap: '主角和 N 位同學（漏計主角＋1）' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2、4、6、8', '82 × 64', 82 * 64, 84 * 62],
        ['3、5、7、9', '93 × 75', 93 * 75, 95 * 73],
        ['1、4、6、9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '（思考題）用數字卡「' + pack[0] + '」各一次，組成兩個兩位數相乘，要使「積最大」，這個最大的積是多少？',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        '高位放最大兩數、兩數越接近積越大：' + bestExpr + ' ＝ ' + best + '（比較兩組對調個位：' + pack[2] + ' 與 ' + pack[3] + '，取較大者 ' + best + '）。',
        { mode: 'word', trap: '組最大積須兩數差最小' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        '被除數和除數末尾同時劃去一個 0：' + (n / 10) + ' ÷ ' + (d / 10) + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' ＝ ' + n + '，所以商是 ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        '把 ' + d + ' 約成整十數試商，驗算 ' + d + ' × ' + q + ' ＝ ' + n + '，商為 ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        '先看前兩位除以 ' + d + ' 得十位商，再移下個位續除：' + n + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝（寫出商和餘數）',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' ＝ ' + (d * q) + '，餘數 ＝ ' + n + ' － ' + (d * q) + ' ＝ ' + r + '（餘數必小於除數 ' + d + '）。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, '計算：' + n + ' ÷ ' + d + ' ＝（留心商的個位不足除須補 0！）',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        '十位商 ' + (q / 10) + ' 後，個位餘數 ' + r + ' 比除數 ' + d + ' 小，個位必須補 0，得 ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, '不用直式計算，判斷「' + n + ' ÷ ' + d + '」的商是幾位數？',
        '一位數', ['兩位數', '三位數', '四位數'],
        '被除數前兩位 ' + Math.floor(n / 10) + ' 小於除數 ' + d + '，十位不夠商 1，故商是一位數。', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, '計算除數是「' + d + '」的除法時，我們常用四捨法把 ' + d + ' 看作 ' + (Math.floor(d / 10) * 10) + ' 來試商。如果發現試商乘除數大於被除數，應怎樣調商？',
        '把初商調小 1', ['把初商調大 1', '把餘數加到商上', '改用五入法重算'],
        '四捨把除數看小了，初商容易偏大，故若乘積過大應把商調小 1。', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, '一個數除以 ' + d + '，商是 ' + q + '，餘數是 ' + r + '。這個被除數是多少？',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        '被除數 ＝ 除數 × 商 ＋ 餘數 ＝ ' + d + ' × ' + q + ' ＋ ' + r + ' ＝ ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, '在算式「□ ÷ ' + d + ' ＝ 15 … ★」中，餘數 ★ 最大可以是多少？',
        String(d - 1), [String(d), String(d + 1), '14'],
        '餘數必須比除數小，故最大餘數 ＝ 除數 － 1 ＝ ' + d + ' － 1 ＝ ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, '工廠生產了 ' + tot + ' 塊月餅，每 ' + perBox + ' 塊裝成一盒，剛好可裝成多少盒？',
        boxes + ' 盒', [(boxes + 1) + ' 盒', (boxes - 1) + ' 盒', (boxes + 10) + ' 盒'],
        tot + ' ÷ ' + perBox + ' ＝ ' + boxes + ' 盒。', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, '陳老師買了 ' + qty + ' 件' + item + '，共付了 ' + tot + ' 元，平均每件' + item + '售多少元？',
        price + ' 元', [(price + 2) + ' 元', (price - 2) + ' 元', (qty) + ' 元'],
        '單價 ＝ ' + tot + ' ÷ ' + qty + ' ＝ ' + price + ' 元。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, '學校旅行共有 ' + people + ' 名師生出發，每輛旅遊巴最多可載 ' + cap + ' 人。最少需要租用多少輛旅遊巴？',
        need + ' 輛', [full + ' 輛', (need + 1) + ' 輛', rem + ' 輛'],
        people + ' ÷ ' + cap + ' ＝ ' + full + '（輛）… ' + rem + '（人）；餘下 ' + rem + ' 人仍需多租 1 輛（進一法），共需 ' + full + ' ＋ 1 ＝ ' + need + ' 輛。',
        { mode: 'fill', trap: '餘數邏輯：進一法（最少需要）' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, '每件' + item + '售 ' + price + ' 元，運動會預算有 ' + budget + ' 元，最多可買多少件' + item + '？',
        q + ' 件', [(q + 1) + ' 件', rem + ' 件', (q - 1) + ' 件'],
        budget + ' ÷ ' + price + ' ＝ ' + q + '（件）… ' + rem + '（元）；餘款不夠多買一件（去尾法），最多買 ' + q + ' 件。',
        { mode: 'fill', trap: '餘數邏輯：去尾法（最多可買）' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, '用簡便方法計算「' + n + ' ÷ ' + d + '」，所得的商和餘數分別是多少？（小心餘數！）',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        '把被除數和除數各劃去 1 個 0 後商不變（仍是 ' + q + '），但餘數縮小了 10 倍，必須補回 1 個 0，故餘數是 ' + r + '（非 ' + (r / 10) + '！）。',
        { mode: 'mc', trap: '商不變性質劃零後餘數忘補零' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, '餅房焗了 ' + tot + ' 塊曲奇，每 ' + box + ' 塊裝滿一罐。最少要再焗多少塊，才可把所有曲奇剛好裝成整數罐而沒有剩餘？',
        need + ' 塊', [rem + ' 塊', (full + 1) + ' 塊', (box + rem) + ' 塊'],
        tot + ' ÷ ' + box + ' ＝ ' + full + '（罐）… ' + rem + '（塊）；最後一罐還欠 ' + box + ' － ' + rem + ' ＝ ' + need + ' 塊。',
        { mode: 'fill', trap: '餘數再補足（除數減餘數）' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, '要使三位數「□' + mid + '8 ÷ ' + d + '」的商是【兩位數】，方格 □ 內最少應填上甚麼數字？',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        '商為兩位數，前兩位「□' + mid + '」必須大於或等於 ' + d + '。若填 ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' 不夠除，故最少填 ' + minDigit + '！',
        { mode: 'fill', trap: '商位數臨界值忘比較個位' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, '學校圖書館藏書中，故事書有 ' + a + ' 本，剛好是工具書的 ' + k + ' 倍。工具書有多少本？',
        b + ' 本', [(a * k) + ' 本', (a - k) + ' 本', (b + 2) + ' 本'],
        '故事書是工具書的 ' + k + ' 倍，求較少的工具書須用除法：' + a + ' ÷ ' + k + ' ＝ ' + b + ' 本。',
        { mode: 'fill', trap: '逆向倍數誤用乘法' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '（列式應用題）農場收成了 ' + tot + ' 個橙，每 ' + perBox + ' 個裝成一箱（每箱售 ' + pBox + ' 元），裝箱後餘下的橙則散賣（每個售 ' + pOne + ' 元）。全部售出共收得多少元？',
        rev + ' 元', [(boxes * pBox) + ' 元', ((boxes + 1) * pBox) + ' 元', (tot * pOne) + ' 元'],
        tot + ' ÷ ' + perBox + ' ＝ ' + boxes + '（箱）… ' + rem + '（個）；總收入 ＝ ' + pBox + ' × ' + boxes + ' ＋ ' + pOne + ' × ' + rem + ' ＝ ' + (boxes * pBox) + ' ＋ ' + (rem * pOne) + ' ＝ ' + rev + ' 元。',
        { mode: 'word', trap: '餘數再分配計算總收入' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '（列式應用題）甲超市賣 ' + n1 + ' 盒牛奶共 ' + tot1 + ' 元，乙超市賣 ' + n2 + ' 盒同款牛奶共 ' + tot2 + ' 元。哪一間超市平均每盒較便宜？每盒便宜多少元？',
        '乙超市，每盒便宜 2 元', ['甲超市，每盒便宜 2 元', '乙超市，每盒便宜 4 元', '兩間價錢相同'],
        '甲超市每盒 ＝ ' + tot1 + ' ÷ ' + n1 + ' ＝ ' + p1 + ' 元；乙超市每盒 ＝ ' + tot2 + ' ÷ ' + n2 + ' ＝ ' + p2 + ' 元；乙超市每盒便宜 ' + p1 + ' － ' + p2 + ' ＝ 2 元。',
        { mode: 'word', trap: '比較單價切勿直接比總價' });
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
      return H.mkQ(1, n + ' 的第 ' + k + ' 個倍數是多少？',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        '第 ' + k + ' 個倍數 ＝ ' + n + ' × ' + k + ' ＝ ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, '列出 ' + pack[0] + ' 的「所有因數」（全對才給分）：',
        pack[1], [pack[2], pack[3], pack[4]],
        '用彩虹橋成對配對找出所有能整除 ' + pack[0] + ' 的數，切勿漏掉 1 和它自己：' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, '數字 ' + n + ' 共有多少個不同的因數？',
        fs.length + ' 個', [(fs.length - 1) + ' 個', (fs.length + 1) + ' 個', (fs.length - 2) + ' 個'],
        n + ' 的所有因數為 ' + fs.join('、') + '，共有 ' + fs.length + ' 個。', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, '下列哪一個數是 ' + n + ' 的倍數？',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' ＝ ' + (good / n) + '，沒有餘數，故 ' + good + ' 是 ' + n + ' 的倍數。', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, '下列哪一個數是 ' + n + ' 的因數？',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' ＝ ' + (n / good) + '（整除），故 ' + good + ' 是 ' + n + ' 的因數。', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, '數 ' + n + ' 的「最大因數」和「最小倍數」分別是多少？',
        '都是 ' + n, ['1 和 ' + n, n + ' 和 ' + (2 * n), '1 和 ' + (2 * n)],
        '任何正整數的最小因數是 1，最大因數是它自己（' + n + '）；最小倍數亦是它自己（' + n + '）。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, '因為 ' + a + ' × ' + b + ' ＝ ' + prod + '，下列哪一句描述是「正確」的？',
        prod + ' 是 ' + a + ' 的倍數，' + a + ' 是 ' + prod + ' 的因數',
        [a + ' 是 ' + prod + ' 的倍數，' + prod + ' 是 ' + a + ' 的因數',
         prod + ' 是 ' + a + ' 和 ' + b + ' 的因數',
         a + ' 是 ' + b + ' 的倍數'],
        '記住口訣：「大數是小數的倍數，小數是大數的因數」。', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, '下列哪一個數是 2 的倍數（雙數）？',
        String(even), [String(odd1), String(odd2), String(odd3)],
        '個位數字是 0、2、4、6、8 的數都是 2 的倍數，只有 ' + even + ' 符合。', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, '下列哪一個數「能被 5 整除」？',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        '個位是 0 或 5 的數都是 5 的倍數，' + good + ' 符合。', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, '不用除法，利用數碼和判斷下列哪一個數是「3 的倍數」？',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        '把各位數字加起來能被 3 整除，該數便是 3 的倍數：' + good + ' 的各位數字和能被 3 整除。', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, '在 1 至 ' + limit + ' 之間，共有多少個 ' + n + ' 的倍數？',
        cnt + ' 個', [(cnt - 1) + ' 個', (cnt + 1) + ' 個', (cnt + 2) + ' 個'],
        limit + ' ÷ ' + n + ' ＝ ' + cnt + ' … ' + (limit % n) + '，故共有 ' + cnt + ' 個。', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, '把 ' + n + ' 張相同的正方形小卡紙無空隙拼成一個長方形（不計旋轉重複，如 2×6 與 6×2 算同一種），共有多少種不同的拼法？',
        pairs + ' 種', [(pairs * 2) + ' 種', (pairs + 1) + ' 種', (pairs - 1) + ' 種'],
        '拼法數等於 ' + n + ' 的因數成對組數（共 ' + getFactors(n).length + ' 個因數，配成 ' + pairs + ' 對），即 ' + pairs + ' 種。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, '一個神秘數同時是 ' + k + ' 的因數，又是 ' + k + ' 的倍數。這個神秘數是多少？',
        String(k), ['1', String(2 * k), String(k * k)],
        '一個數最大的因數和最小的倍數都是它自己，所以同時滿足兩者只能是 ' + k + '！',
        { mode: 'fill', trap: '最大因數等於最小倍數' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, '數 ' + n + ' 共有多少個不同的因數？（小心重複配對的 ' + s + ' × ' + s + '！）',
        fs.length + ' 個', [(fs.length + 1) + ' 個', (fs.length - 1) + ' 個', (fs.length + 2) + ' 個'],
        n + ' 的因數：' + fs.join('、') + '。由於 ' + s + ' × ' + s + ' ＝ ' + n + '，' + s + ' 只計一次，故共有單數個（' + fs.length + ' 個）因數！',
        { mode: 'fill', trap: '完全平方數重複因數只計一次' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, '同時是 2、3 和 5 的倍數的「最小' + (ask3 ? '三' : '兩') + '位數」是多少？',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        '同時是 2 和 5 的倍數，個位必是 0；又要被 3 整除，即 30 的倍數，最小' + (ask3 ? '三位數是 120' : '兩位數是 30') + '。',
        { mode: 'fill', trap: '2/3/5 共同倍數個位必為 0' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, '在 ' + lo + ' 至 ' + hi + ' 之間，所有 ' + n + ' 的倍數之和是多少？',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        '符合的倍數有 ' + list.join('、') + '，總和 ＝ ' + list.join(' ＋ ') + ' ＝ ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: '區間內倍數漏頭尾或誤答個數' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, '關於數字「1」的因數個數，下列哪一句是「正確」的？',
        '1 只有 1 個因數（就是 1 本身）', ['1 有 2 個因數', '1 沒有任何因數', '1 不是其他整數的因數'],
        '1 只有 1 個因數；而且 1 是所有正整數的最小因數。', { mode: 'mc', trap: '誤以為所有數至少有 2 個因數' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, '列出所有「既是 ' + pack[0] + ' 的因數，又是 ' + pack[1] + ' 的倍數」的數（全對才給分）：',
        pack[2], [pack[3], pack[4], pack[5]],
        '先找 ' + pack[0] + ' 的因數，再篩出能被 ' + pack[1] + ' 整除的數：' + pack[2] + '（切勿漏掉 ' + pack[1] + ' 和 ' + pack[0] + ' 本身！）。',
        { mode: 'mc', trap: '雙重條件篩選（含頭尾自身）' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '（思考題）三位數「' + d1 + '□' + d2 + '」是 3 的倍數。方格 □ 內「最大」可填上甚麼數字？所有可填數字共有多少個？',
        '最大填 ' + maxX + '，共有 ' + cands.length + ' 個',
        ['最大填 ' + (maxX - 3) + '，共有 ' + (cands.length - 1) + ' 個', '最大填 9，共有 3 個', '最大填 ' + maxX + '，共有 ' + (cands.length - 1) + ' 個'],
        '各位數字之和 ＝ ' + d1 + ' ＋ ' + d2 + ' ＋ □ 須為 3 的倍數，可填 ' + cands.join('、') + '，最大填 ' + maxX + '，共有 ' + cands.length + ' 個（留意 0 可填在十位！）。',
        { mode: 'mc', trap: '十位方格漏數 0' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '（列式應用題）體育課有 ' + tot + ' 名學生，老師要把他們平均分組，要求每組人數在 4 人至 10 人之間（包括 4 人和 10 人），且不能有學生落單。共有多少種不同的分法？',
        valid.length + ' 種', [(valid.length + 1) + ' 種', (valid.length - 1) + ' 種', getFactors(tot).length + ' 種'],
        '每組人數必為 ' + tot + ' 的因數，介乎 4 至 10 的因數有：' + valid.join('、') + '，故共有 ' + valid.length + ' 種分法。',
        { mode: 'word', trap: '區間限制的因數分組題' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, '求 ' + pack[0] + ' 和 ' + pack[1] + ' 的最大公因數（H.C.F.）：',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' 和 ' + pack[1] + ' 的公因數中最大的是 ' + h + '（切勿誤算 L.C.M.！）。', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, '求 ' + pack[0] + ' 和 ' + pack[1] + ' 的最小公倍數（L.C.M.）：',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' 和 ' + pack[1] + ' 第一個相同的倍數是 ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, '列出 ' + pack[0] + ' 和 ' + pack[1] + ' 的「所有公因數」（全對才給分）：',
        pack[2], [pack[3], pack[4], pack[5]],
        '先找 H.C.F.，再列出 H.C.F. 的所有因數即為全部公因數：' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, '列出 ' + pack[0] + ' 和 ' + pack[1] + ' 的「最初三個公倍數」（全對才給分）：',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        '所有公倍數都是 L.C.M.（' + l + '）的倍數：' + l + '、' + (l * 2) + '、' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, '已知 ' + bg + ' 是 ' + sm + ' 的倍數，則 ' + sm + ' 和 ' + bg + ' 的 H.C.F. 和 L.C.M. 分別是多少？',
        'H.C.F. ＝ ' + sm + '，L.C.M. ＝ ' + bg,
        ['H.C.F. ＝ ' + bg + '，L.C.M. ＝ ' + sm, 'H.C.F. ＝ 1，L.C.M. ＝ ' + (sm * bg), 'H.C.F. ＝ ' + (sm / 2) + '，L.C.M. ＝ ' + bg],
        '大數是小數的倍數時：小數就是 H.C.F.（' + sm + '），大數就是 L.C.M.（' + bg + '）！', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' 和 ' + pack[1] + ' 的 H.C.F. 和 L.C.M. 分別是多少？',
        'H.C.F. ＝ 1，L.C.M. ＝ ' + (pack[0] * pack[1]),
        ['H.C.F. ＝ 0，L.C.M. ＝ ' + (pack[0] * pack[1]), 'H.C.F. ＝ ' + pack[0] + '，L.C.M. ＝ ' + pack[1], 'H.C.F. ＝ 1，L.C.M. ＝ ' + (pack[0] + pack[1])],
        pack[0] + ' 與 ' + pack[1] + ' 沒有大於 1 的公因數（互質），故 H.C.F. ＝ 1，L.C.M. ＝ 兩數相乘 ＝ ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, '在 1 至 100 之間，' + pack[0] + ' 和 ' + pack[1] + ' 最大的公倍數是多少？',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. ＝ ' + l + '；100 ÷ ' + l + ' ＝ ' + Math.floor(100 / l) + ' … ' + (100 % l) + '，最大公倍數 ＝ ' + l + ' × ' + Math.floor(100 / l) + ' ＝ ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, '兩個數的最小公倍數（L.C.M.）是 ' + l + '，這兩個數的第 ' + k + ' 個公倍數是多少？',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        '第 ' + k + ' 個公倍數 ＝ L.C.M. × ' + k + ' ＝ ' + l + ' × ' + k + ' ＝ ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, '甲、乙兩數的最大公因數（H.C.F.）是 ' + h + '，甲、乙兩數共有多少個公因數？',
        fs.length + ' 個', [(fs.length - 1) + ' 個', (fs.length + 1) + ' 個', '1 個'],
        '兩數的所有公因數即 H.C.F.（' + h + '）的所有因數：' + fs.join('、') + '，共 ' + fs.length + ' 個。', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'A 號巴士每 ' + pack[0] + ' 分鐘開出一班，B 號巴士每 ' + pack[1] + ' 分鐘開出一班。兩車於上午 8:00 同時開出，最快多少分鐘後會再次同時開出？',
        pack[2] + ' 分鐘', [H.gcd(pack[0], pack[1]) + ' 分鐘', (pack[0] + pack[1]) + ' 分鐘', (pack[2] * 2) + ' 分鐘'],
        '求再次同時開出即求 L.C.M.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' 分鐘。', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, '有紅、藍兩條絲帶分別長 ' + pack[0] + ' cm 和 ' + pack[1] + ' cm，要把兩條都剪成相等長度的小段且沒有剩餘，每小段最長可以是多少 cm？',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        '求每小段最長長度即求 H.C.F.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, '對於任意兩個正整數，以下哪一項必定成立？',
        '最小公因數一定是 1，沒有最大公倍數',
        ['最大公倍數一定是兩數相乘', '最小公倍數一定小於最大公因數', '兩個數一定沒有公因數 1'],
        '1 是任何數的因數，所以最小公因數必為 1；倍數可無限延伸，故沒有最大公倍數。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, '把兩條分別長 ' + pack[0] + ' cm 和 ' + pack[1] + ' cm 的木條，截成最長且長度相等的小段（無剩餘），「一共可截成多少小段」？（小心問的是段數！）',
        seg + ' 段', [pack[2] + ' 段', (pack[0] / pack[2]) + ' 段', (pack[1] / pack[2]) + ' 段'],
        '每段最長 ＝ H.C.F.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' cm；總段數 ＝ ' + pack[0] + ' ÷ ' + pack[2] + ' ＋ ' + pack[1] + ' ÷ ' + pack[2] + ' ＝ ' + (pack[0] / pack[2]) + ' ＋ ' + (pack[1] / pack[2]) + ' ＝ ' + seg + ' 段（勿只答 H.C.F.！）。',
        { mode: 'fill', trap: 'H.C.F. 應用易錯答每段長而非總段數' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, '甲鐘每 ' + pack[0] + ' 分鐘響一次，乙鐘每 ' + pack[1] + ' 分鐘響一次。兩鐘於上午 8:00 同時響，下一次再次同時響是上午幾時幾分？',
        '上午 ' + pack[3], ['上午 8:' + (pack[0] + pack[1]), '上午 8:' + pack[1], '上午 10:00'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' 分鐘；上午 8:00 加 ' + pack[2] + ' 分鐘 ＝ 上午 ' + pack[3] + '。',
        { mode: 'mc', trap: 'L.C.M. 轉鐘面進位時間' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, '用長 ' + pack[1] + ' cm、闊 ' + pack[0] + ' cm 的長方形貼紙無重疊地拼成一個最小的正方形，最少需要多少張這樣的貼紙？',
        blocks + ' 張', [side + ' 張', ((side / pack[0]) + (side / pack[1])) + ' 張', (blocks * 2) + ' 張'],
        '正方形最小邊長 ＝ L.C.M.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + side + ' cm；長邊需 ' + (side / pack[1]) + ' 張，闊邊需 ' + (side / pack[0]) + ' 張，共需 ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' ＝ ' + blocks + ' 張（非直接答邊長 ' + side + '！）。',
        { mode: 'fill', trap: 'L.C.M. 拼正方形忘乘長闊張數' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, '老師把 ' + pack[0] + ' 粒糖和 ' + pack[1] + ' 塊餅乾平均分給最多的小朋友，剛好分完沒有剩餘。每人共分得糖和餅乾合共多少件？',
        each + ' 件', [kids + ' 件', (pack[0] / kids) + ' 件', (pack[1] / kids) + ' 件'],
        '最多人數 ＝ H.C.F.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + kids + ' 人；每人分得 ' + (pack[0] / kids) + ' 粒糖 ＋ ' + (pack[1] / kids) + ' 塊餅乾 ＝ ' + each + ' 件。',
        { mode: 'fill', trap: '問每人合共件數而非人數' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, '一袋波子超過 10 粒，無論平均分給 ' + pack[0] + ' 人還是 ' + pack[1] + ' 人，都會「餘下 1 粒」。這袋波子最少有多少粒？',
        ans + ' 粒', [pack[2] + ' 粒', (pack[2] - 1) + ' 粒', (pack[0] * pack[1] + 1) + ' 粒'],
        '先求 L.C.M.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + '，再加上餘下的 1 粒得 ' + ans + ' 粒。',
        { mode: 'fill', trap: '同餘數問題須 L.C.M.＋餘數' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, '甲數是 ' + pack[0] + '，甲、乙兩數的最大公因數是 ' + pack[2] + '，最小公倍數是 ' + pack[3] + '。乙數是多少？',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        '利用性質「甲 × 乙 ＝ H.C.F. × L.C.M.」：乙 ＝ ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' ＝ ' + pack[1] + '。',
        { mode: 'fill', trap: '反推未知數（兩數積＝HCF×LCM）' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '（列式應用題）小明每 ' + pack[0] + ' 天去一次圖書館，小晴每 ' + pack[1] + ' 天去一次圖書館。他們在 5 月 ' + startDay + ' 日一起去圖書館，請問他們在 5 月哪一日會再次在圖書館相遇？',
        '5 月 ' + nextDay + ' 日', ['5 月 ' + pack[2] + ' 日', '5 月 ' + (startDay + pack[0] + pack[1]) + ' 日', '5 月 ' + (nextDay - 1) + ' 日'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' 天；由 5 月 ' + startDay + ' 日起加 ' + pack[2] + ' 天 ＝ 5 月 ' + nextDay + ' 日（切勿直接答 ' + pack[2] + ' 日而忘加起始日期 ' + startDay + '！）。',
        { mode: 'word', trap: '日期推算忘記加起始日' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '（列式應用題）把一張長 ' + pack[0] + ' cm、闊 ' + pack[1] + ' cm 的長方形色紙，剪成若干張大小相同且面積最大的正方形，而且沒有紙張剩餘。共可剪出多少張正方形？',
        cnt + ' 張', [side + ' 張', ((pack[0] / side) + (pack[1] / side)) + ' 張', (cnt * 2) + ' 張'],
        '正方形最大邊長 ＝ H.C.F.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + side + ' cm；長可剪 ' + (pack[0] / side) + ' 張，闊可剪 ' + (pack[1] / side) + ' 張，共 ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' ＝ ' + cnt + ' 張。',
        { mode: 'word', trap: '長方形剪最大正方形（HCF 再求張數）' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' × ' + c + ' ＝',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        '先乘除、後加減：' + a + ' ＋ ' + (b * c) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, '計算：' + a + ' － ' + b + ' ÷ ' + d + ' ＝',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        '先算除法 ' + b + ' ÷ ' + d + ' ＝ ' + q + '，再算 ' + a + ' － ' + q + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, '計算：(' + a + ' ＋ ' + b + ') × ' + c + ' ＝',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        '先算括號內：' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '，再乘 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, '計算：(' + a + ' － ' + b + ') ÷ ' + d + ' ＝',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        '先算括號內：' + a + ' － ' + b + ' ＝ ' + (a - b) + '，再除以 ' + d + ' 得 ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, '計算：' + a + ' × ' + b + ' ＋ ' + c + ' × ' + d + ' ＝',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        '先算兩邊乘法：' + (a * b) + ' ＋ ' + (c * d) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, '根據乘法分配性質，(' + a + ' ＋ ' + b + ') × ' + c + ' 等於下列哪一道算式？',
        a + ' × ' + c + ' ＋ ' + b + ' × ' + c,
        [a + ' × ' + c + ' ＋ ' + b, a + ' ＋ ' + b + ' × ' + c, a + ' × ' + b + ' ＋ ' + c],
        '乘法分配律：括號內每一項都要分別乘以 ' + c + '，即 ' + a + ' × ' + c + ' ＋ ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, '運用乘法分配性質巧算：' + c + ' × ' + a + ' ＋ ' + c + ' × ' + b + ' ＝',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        '抽出公因數 ' + c + '：' + c + ' × (' + a + ' ＋ ' + b + ') ＝ ' + c + ' × 100 ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, '運用乘法分配性質巧算：' + c + ' × ' + a + ' － ' + c + ' × ' + b + ' ＝',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        '抽出公因數 ' + c + '：' + c + ' × (' + a + ' － ' + b + ') ＝ ' + c + ' × 100 ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, '利用乘法分配性質巧算：' + a + ' × ' + k + ' ＝',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        '把 ' + k + ' 拆成 (100 ＋ ' + (k - 100) + ')：' + a + ' × 100 ＋ ' + a + ' × ' + (k - 100) + ' ＝ ' + (a * 100) + ' ＋ ' + (a * (k - 100)) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, '利用乘法分配性質巧算：' + a + ' × ' + k + ' ＝',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        '把 ' + k + ' 寫成 (100 － ' + (100 - k) + ')：' + a + ' × 100 － ' + a + ' × ' + (100 - k) + ' ＝ ' + (a * 100) + ' － ' + (a * (100 - k)) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, '巧算：' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        '連減兩數等於減去兩數之和：' + a + ' － (' + b + ' ＋ ' + c + ') ＝ ' + a + ' － 100 ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + '買了 ' + qty + ' 套文具，每套包括一本 ' + p1 + ' 元的筆記簿和一支 ' + p2 + ' 元的筆，共須付多少元？（用括號列式）',
        tot + ' 元', [(p1 + p2 * qty) + ' 元', (p1 * qty + p2) + ' 元', (tot + p2) + ' 元'],
        '橫式：(' + p1 + ' ＋ ' + p2 + ') × ' + qty + ' ＝ ' + (p1 + p2) + ' × ' + qty + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, '巧算：' + a + ' × 99 ＋ ' + a + ' ＝（留意後面的 ' + a + ' 等於 ' + a + ' × 1！）',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 ＋ ' + a + ' × 1 ＝ ' + a + ' × (99 ＋ 1) ＝ ' + a + ' × 100 ＝ ' + ans + '。',
        { mode: 'fill', trap: '分配律隱藏 ×1 項' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, '計算：' + a + ' ÷ ' + b + ' × ' + c + ' ＝（留心乘除同級須由左至右！）',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        '乘除同級必須由左至右計算：' + a + ' ÷ ' + b + ' ＝ ' + (a / b) + '，再乘 ' + c + ' 得 ' + ans + '（不可先乘後除！）。',
        { mode: 'fill', trap: '同級乘除誤先算右邊乘法' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, '計算：' + a + ' － ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        '加減同級須由左至右：' + a + ' － ' + b + ' ＝ ' + (a - b) + '，再加 ' + c + ' 得 ' + ans + '（切勿誤把 ＋' + c + ' 放進減號括號內變成減！）。',
        { mode: 'fill', trap: '誤將 a－b＋c 當成 a－(b＋c)' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, '下列哪一道算式的左右兩邊「不相等」？（留心除法對除數不可拆開！）',
        '120 ÷ (4 ＋ 6) ＝ 120 ÷ 4 ＋ 120 ÷ 6',
        ['(40 ＋ 60) ÷ 5 ＝ 40 ÷ 5 ＋ 60 ÷ 5', '25 × (4 ＋ 8) ＝ 25 × 4 ＋ 25 × 8', '180 ÷ 6 ÷ 3 ＝ 180 ÷ (6 × 3)'],
        '120 ÷ (4 ＋ 6) ＝ 120 ÷ 10 ＝ 12，但 120 ÷ 4 ＋ 120 ÷ 6 ＝ 30 ＋ 20 ＝ 50，兩者完全不相等！',
        { mode: 'mc', trap: '誤對除數使用分配律' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, '利用連除性質巧算：' + a + ' ÷ 4 ÷ 5 ＝',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        '連除兩數等於除以兩數之積：' + a + ' ÷ (4 × 5) ＝ ' + a + ' ÷ 20 ＝ ' + k + '。',
        { mode: 'fill', trap: '連除誤把除數相減或先除後面' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, '小朗原有 ' + tot + ' 元，買書用去 ' + spent + ' 元後，把餘下的錢平均分成 ' + days + ' 天作零用錢。哪道橫式能正確求每天的零用錢？',
        '(' + tot + ' － ' + spent + ') ÷ ' + days,
        [tot + ' － ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' － ' + spent, '(' + tot + ' ＋ ' + spent + ') ÷ ' + days],
        '必須先求餘款（用括號包起減法），再除以 ' + days + '：(' + tot + ' － ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: '綜合列式漏加括號（橫式錯全題 0 分）' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '（列式應用題，必須用括號列式）' + name + '帶了 200 元買了 ' + q + ' 盒每盒 ' + p + ' 元的顏色筆，再把餘款平分給 2 位妹妹。每位妹妹分得多少元？',
        each + ' 元', [rem + ' 元', (paid - p * q / 2) + ' 元', (each + 5) + ' 元'],
        '橫式：(200 － ' + p + ' × ' + q + ') ÷ 2 ＝ (200 － ' + (p * q) + ') ÷ 2 ＝ ' + rem + ' ÷ 2 ＝ ' + each + ' 元。',
        { mode: 'word', trap: '必須加括號列式（否則先除後減出錯）' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '（高階巧算）不靠硬計，用乘法分配性質巧算：' + c + ' × ' + a + ' ＋ ' + (2 * c) + ' × ' + halfB + ' ＝',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        '把 ' + (2 * c) + ' × ' + halfB + ' 轉寫成 ' + c + ' × (2 × ' + halfB + ') ＝ ' + c + ' × ' + (2 * halfB) + '；再抽出 ' + c + '：' + c + ' × (' + a + ' ＋ ' + (2 * halfB) + ') ＝ ' + c + ' × 100 ＝ ' + ans + '！',
        { mode: 'word', trap: '倍數轉化後再用乘法分配律' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, '下列哪一個分數是「真分數」？',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 又 1/' + d],
        '真分數的分子必小於分母（值小於 1），只有 ' + n + '/' + d + ' 符合。', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, '下列哪一個分數是「假分數」？',
        n + '/' + d, [(d - 1) + '/' + d, '2 又 1/' + d, '1/' + d],
        '假分數的分子大於或等於分母（值 ≥ 1），故 ' + n + '/' + d + ' 是假分數。', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, '把帶分數「' + w + ' 又 ' + r + '/' + d + '」化為假分數：',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        '分子 ＝ 整數 × 分母 ＋ 原分子 ＝ ' + w + ' × ' + d + ' ＋ ' + r + ' ＝ ' + num + '，分母不變，得 ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, '把假分數「' + num + '/' + d + '」化為帶分數：',
        w + ' 又 ' + r + '/' + d, [(w - 1) + ' 又 ' + (r + d) + '/' + d, r + ' 又 ' + w + '/' + d, (w + 1) + ' 又 ' + r + '/' + d],
        num + ' ÷ ' + d + ' ＝ ' + w + ' … ' + r + '，商作整數部分、餘數作分子，得 ' + w + ' 又 ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, '把假分數「' + num + '/' + d + '」化為整數：',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' ＝ ' + w + '（無餘數），剛好等於整數 ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, '把整數「' + w + '」寫成分母是 ' + d + ' 的假分數：',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 ＝ ' + d + '/' + d + '，所以 ' + w + ' ＝ ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '「' + w + ' 又 ' + r + '/' + d + '」裏面共有多少個 1/' + d + '？',
        cnt + ' 個', [(w + r) + ' 個', (w * d) + ' 個', r + ' 個'],
        '先化作假分數 ' + cnt + '/' + d + '，即共有 ' + cnt + ' 個 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '「' + w + ' 又 ' + r + '/' + d + '」等於下列哪一個算式？',
        w + ' ＋ ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' － ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        '帶分數表示整數部分「加上」真分數部分，即 ' + w + ' ＋ ' + r + '/' + d + '（不是相乘！）。', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, '假分數「' + num + '/' + d + '」位於哪兩個相鄰整數之間？',
        w + ' 和 ' + (w + 1), [(w - 1) + ' 和 ' + w, (w + 1) + ' 和 ' + (w + 2), '0 和 1'],
        num + '/' + d + ' ＝ ' + w + ' 又 ' + r + '/' + d + '，大於 ' + w + ' 且小於 ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, '比較大小：「' + w + ' 又 ' + r + '/' + d + '」與「' + rightNum + '/' + d + '」，哪一個較大？',
        rightNum + '/' + d + ' 較大', [w + ' 又 ' + r + '/' + d + ' 較大', '兩者相等', '無法比較'],
        w + ' 又 ' + r + '/' + d + ' ＝ ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, '把假分數「' + num + '/' + d + '」化為帶分數，並約至最簡：',
        w + ' 又 1/2', [w + ' 又 ' + half + '/' + d, (w + 1) + ' 又 1/2', w + ' 又 1/' + d],
        num + ' ÷ ' + d + ' ＝ ' + w + ' … ' + half + ' → ' + w + ' 又 ' + half + '/' + d + '，約至最簡得 ' + w + ' 又 1/2。', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, '把 ' + a + ' 塊薄餅平均分給 ' + d + ' 位同學，每人分得多少塊？（用帶分數作答）',
        w + ' 又 ' + r + '/' + d + ' 塊', [d + '/' + a + ' 塊', (w + 1) + ' 塊', w + ' 又 ' + d + '/' + r + ' 塊'],
        a + ' ÷ ' + d + ' ＝ ' + a + '/' + d + ' ＝ ' + w + ' 又 ' + r + '/' + d + ' 塊。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, '分數「' + d + '/' + d + '」屬於哪一種分數？',
        '假分數', ['真分數', '帶分數', '既不是真分數也不是假分數'],
        '假分數的定義是「分子大於或【等於】分母」（值 ≥ 1），故 ' + d + '/' + d + '（＝ 1）屬於假分數！',
        { mode: 'mc', trap: '分子等於分母誤以為真分數' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, '若「a/' + d + '」是最大真分數，「b/' + d + '」是最小假分數（a、b 均為正整數），求 a ＋ b 的值：',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        '最大真分數分子 a ＝ ' + (d - 1) + '；最小假分數分子 b ＝ ' + d + '（切勿誤以為是 ' + (d + 1) + '！）；a ＋ b ＝ ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: '最小假分數誤以為分子為 d＋1' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, '把整數 ' + w + ' 借走 1 改寫成分數形式：' + w + ' ＝ ' + (w - 1) + ' 又 □/' + d + '，方格 □ 應填多少？',
        String(d), [String(w), '1', String(d - 1)],
        '借出的 1 ＝ ' + d + '/' + d + '，故 ' + w + ' ＝ ' + (w - 1) + ' 又 ' + d + '/' + d + '。',
        { mode: 'fill', trap: '借 1 拆餅改寫分母分子相同' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, '退位拆餅改寫：「' + w + ' 又 ' + r + '/' + d + ' ＝ ' + (w - 1) + ' 又 □/' + d + '」，方格 □ 應填多少？',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        '從整數借 1 化作 ' + d + '/' + d + '，加上原本的 ' + r + '/' + d + ' 得 ' + newR + '/' + d + '（不是加 10！）。',
        { mode: 'fill', trap: '帶分數借 1 誤以為加 10' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, '把下列四個數由【小至大】排列：2、9/5、1 又 3/5、11/5（全對才給分）：',
        '1 又 3/5 ＜ 9/5 ＜ 2 ＜ 11/5',
        ['9/5 ＜ 1 又 3/5 ＜ 2 ＜ 11/5', '1 又 3/5 ＜ 2 ＜ 9/5 ＜ 11/5', '11/5 ＜ 2 ＜ 9/5 ＜ 1 又 3/5'],
        '全化作同分母假分數：1 又 3/5 ＝ 8/5、9/5、2 ＝ 10/5、11/5，由小至大即 1 又 3/5 ＜ 9/5 ＜ 2 ＜ 11/5。',
        { mode: 'mc', trap: '混合形態分數比較排序' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, '把不合規格的分數「' + w + ' 又 ' + extra + '/' + d + '」整理成標準帶分數（分數部分必為最簡真分數）：',
        trueW + ' 又 ' + trueR + '/' + d,
        [w + ' 又 ' + trueR + '/' + d, (trueW + 1) + ' 又 ' + trueR + '/' + d, trueW + ' 又 ' + extra + '/' + d],
        extra + '/' + d + ' ＝ 1 又 ' + trueR + '/' + d + '，加上整數 ' + w + ' 得 ' + trueW + ' 又 ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: '假分數部分進位至整數' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '（思考題）假分數「' + num + '/' + d + '」最少要加上多少個「1/' + d + '」，才可以變成最小的整數？那個整數是多少？',
        '加 ' + need + ' 個，變成整數 ' + nextW,
        ['加 ' + r + ' 個，變成整數 ' + nextW, '加 ' + need + ' 個，變成整數 ' + w, '加 ' + (need + d) + ' 個，變成整數 ' + (nextW + 1)],
        num + '/' + d + ' ＝ ' + w + ' 又 ' + r + '/' + d + '，距離下一個整數 ' + nextW + ' 還差 ' + need + '/' + d + '，即 ' + need + ' 個 1/' + d + '。',
        { mode: 'mc', trap: '補齊至下一個整數' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '（列式應用題）把 ' + kg + ' 公斤米平均分成 ' + bags + ' 袋，每袋重多少公斤？（以最簡帶分數作答）',
        ans + ' 公斤', [H.frac(bags, kg) + ' 公斤', Math.floor(kg / bags) + ' 公斤', (Math.floor(kg / bags) + 1) + ' 公斤'],
        '橫式：' + kg + ' ÷ ' + bags + ' ＝ ' + kg + '/' + bags + ' ＝ ' + ans + ' 公斤（留意約至最簡！）。',
        { mode: 'word', trap: '除法化帶分數並約至最簡' });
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
  var B = root.LM_MATH_BANKS;
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, '附圖長方形被等分了，塗色部分佔全圖的幾分之幾？（必須約至最簡）',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        '全圖分 ' + pack[0] + ' 份，塗色 ' + pack[1] + ' 份，即 ' + pack[1] + '/' + pack[0] + '，約至最簡為 ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, '擴分填空：' + n + '/' + d + ' ＝ □/' + (d * k) + '，方格 □ 應填多少？',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        '分母由 ' + d + ' 乘 ' + k + ' 變 ' + (d * k) + '，分子亦乘 ' + k + '：' + n + ' × ' + k + ' ＝ ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, '擴分填空：' + n + '/' + d + ' ＝ ' + (n * k) + '/□，方格 □ 應填多少？',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        '分子乘了 ' + k + '，分母亦乘 ' + k + '：' + d + ' × ' + k + ' ＝ ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, '把分數「' + nn + '/' + dd + '」約至最簡：',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        '分子與分母同除以最大公因數 ' + k + '：' + nn + '/' + dd + ' ＝ ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, '下列哪一個分數「已經是最簡分數」？',
        base, ['6/9', '8/12', '10/15'],
        base + ' 的分子與分母只有公因數 1，不能再約分；其餘三項均可繼續約簡。', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, '下列哪一個分數與「' + base[0] + '/' + base[1] + '」相等？',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        '分子與分母同乘 ' + k + ' 得 ' + eq + '（切勿把分子分母同時「加上」同一個數！）。', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, '完成等值分數：' + n + '/' + d + ' ＝ ' + (n * k1) + '/' + (d * k1) + ' ＝ □/' + (d * k2) + '，□ 應填多少？',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        '由 ' + n + '/' + d + ' 擴分 ' + k2 + ' 倍：' + n + ' × ' + k2 + ' ＝ ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 較大', '2/3 ＝ 8/12，3/4 ＝ 9/12'],
        ['3/5', '7/10', '7/10 較大', '3/5 ＝ 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 較大', '5/6 ＝ 20/24，7/8 ＝ 21/24'],
        ['4/5', '7/10', '4/5 較大', '4/5 ＝ 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, '利用擴分比較「' + pack[0] + '」和「' + pack[1] + '」，哪一個較大？',
        pack[2], [pack[2] === pack[0] + ' 較大' ? pack[1] + ' 較大' : pack[0] + ' 較大', '兩者相等', '無法比較'],
        '通分比較：' + pack[3] + '，故 ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, '把帶分數「' + w + ' 又 ' + (base[0] * k) + '/' + (base[1] * k) + '」約至最簡：',
        w + ' 又 ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' 又 ' + base[0] + '/' + base[1], w + ' 又 ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' 又 ' + base[0] + '/' + base[1]],
        '約分只把分數部分的分子與分母同除以 ' + k + '，整數部分 ' + w + ' 不變，得 ' + w + ' 又 ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, '把「' + (base[0] * k) + '/' + (base[1] * k) + '」約至最簡分數：',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        '分子與分母最大公因數為 ' + k + '，同除以 ' + k + ' 得 ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, '4A 班共有 ' + tot + ' 名學生，其中 ' + part + ' 名有戴眼鏡。戴眼鏡的學生佔全班的幾分之幾？（約至最簡）',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' 約至最簡得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, '把真分數「2/3」的分子和分母【同時加上 2】，變成「4/5」，分數的值有甚麼變化？',
        '變大了', ['不變', '變小了', '變成原來的 2 倍'],
        '擴分只能同「乘」不能同「加」！2/3 ＝ 10/15，4/5 ＝ 12/15，同加正數令真分數變大了。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, '要把分數「' + n + '/' + d + '」的分子加上 ' + addN + '，為使分數大小不變，分母應該【加上】多少？',
        String(addD), [String(addN), String(d * k), String(k)],
        '分子由 ' + n + ' 變 ' + (n + addN) + '（乘了 ' + k + ' 倍），故分母亦須乘 ' + k + ' 變 ' + (d * k) + '，即加上 ' + (d * k) + ' － ' + d + ' ＝ ' + addD + '（切勿同加 ' + addN + '！）。',
        { mode: 'fill', trap: '分子加數求分母應加數（先轉倍數）' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 分鐘', '1 小時', '3/4', '45/60', '9/20', '4/5'],
        ['40 分鐘', '1 小時', '2/3', '4/10', '2/5', '3/5'],
        ['25 厘米', '1 米', '1/4', '1/40', '25/100', '1/5'],
        ['600 毫升', '1 升', '3/5', '3/50', '6/10', '2/3'],
        ['750 克', '1 公斤', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '「' + pack[0] + '」是「' + pack[1] + '」的幾分之幾？（必須約至最簡）',
        pack[2], [pack[3], pack[4], pack[5]],
        '先化為同一單位再約分：' + pack[0] + ' ÷ ' + pack[1] + ' ＝ ' + pack[2] + '。',
        { mode: 'fill', trap: '單位換算分數約至最簡' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, '下列哪一個分數介乎「' + pack[0] + '」和「' + pack[1] + '」之間？',
        pack[2], [pack[3], pack[4], pack[5]],
        '把兩端擴分至同一分母即可一眼找出介乎中間的分數是 ' + pack[2] + '。',
        { mode: 'mc', trap: '兩分數之間找中間分數需擴分' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, '把「2/3、5/8、7/12」由【大至小】排列（全對才給分）：',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        '通分至分母 24：2/3 ＝ 16/24、5/8 ＝ 15/24、7/12 ＝ 14/24，故 2/3 ＞ 5/8 ＞ 7/12。',
        { mode: 'mc', trap: '異分母三數排序（通分）' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, '看附圖，【空白（未塗色）】部分佔全圖的幾分之幾？（約至最簡，留心題目問空白！）',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        '空白有 ' + (pack[0] - pack[1]) + ' 份，佔全圖 ' + (pack[0] - pack[1]) + '/' + pack[0] + ' ＝ ' + pack[2] + '（切勿誤答塗色部分 ' + pack[3] + '！）。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: '反向問空白未塗色部分' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 又 2/3'], [7, 4, '1 又 3/4'], [9, 4, '2 又 1/4'], [11, 5, '2 又 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, '把假分數「' + (base[0] * k) + '/' + (base[1] * k) + '」約至最簡，並化為帶分數：',
        base[2], [base[0] + '/' + base[1], '1 又 1/' + base[1], '3 又 1/' + base[1]],
        '先同除以 ' + k + ' 得 ' + base[0] + '/' + base[1] + '，再化帶分數得 ' + base[2] + '。',
        { mode: 'fill', trap: '假分數忘記化帶分數或忘約簡' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '（思考題）一個分數約至最簡後是「' + base[0] + '/' + base[1] + '」，而它原來分子與分母的和是 ' + sum + '。這個分數原來是多少？',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        '最簡分數分子與分母和為 ' + (base[0] + base[1]) + '；擴分倍數 ＝ ' + sum + ' ÷ ' + (base[0] + base[1]) + ' ＝ ' + k + '；原分數 ＝ (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') ＝ ' + n + '/' + d + '。',
        { mode: 'word', trap: '按比例和倍還原約分前分數' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '（列式應用題）同樣大小的薄餅各一個，' + p[0] + '吃了 3/4 個，' + p[1] + '吃了 9/12 個，小軒吃了 5/6 個。誰吃得最多？哪兩人吃得一樣多？',
        '小軒最多；' + p[0] + '和' + p[1] + '一樣多',
        [p[1] + '最多；' + p[0] + '和小軒一樣多', p[0] + '最多；三人都不一樣', '三人吃得一樣多'],
        '通分至 12：3/4 ＝ 9/12（故 ' + p[0] + ' 與 ' + p[1] + ' 一樣多），而 5/6 ＝ 10/12 最大，故小軒最多！',
        { mode: 'mc', trap: '等值分數辨識兼三方比較' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, '計算：' + pack[1] + '/' + pack[0] + ' ＋ ' + pack[2] + '/' + pack[0] + ' ＝（約至最簡）',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        '同分母加法分母不變、分子相加：(' + pack[1] + '＋' + pack[2] + ')/' + pack[0] + ' ＝ ' + (pack[1] + pack[2]) + '/' + pack[0] + ' ＝ ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, '計算：' + pack[1] + '/' + pack[0] + ' － ' + pack[2] + '/' + pack[0] + ' ＝（約至最簡）',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' － ' + pack[2] + ')/' + pack[0] + ' ＝ ' + (pack[1] - pack[2]) + '/' + pack[0] + ' ＝ ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, '計算：1 － ' + n + '/' + d + ' ＝',
        ans, [n + '/' + d, '1 又 ' + n + '/' + d, H.frac(d - n + 1, d)],
        '把 1 化為 ' + d + '/' + d + '：' + d + '/' + d + ' － ' + n + '/' + d + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, '計算：' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝（以最簡帶分數作答）',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        '分子相加得 ' + (a + b) + '/' + d + '，化為最簡帶分數得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, '計算：' + w1 + ' 又 ' + a + '/' + d + ' ＋ ' + w2 + ' 又 ' + b + '/' + d + ' ＝（約至最簡）',
        ans, [(w1 + w2) + ' 又 ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        '整數加整數，分數加分數：(' + w1 + '＋' + w2 + ') ＋ (' + a + '＋' + b + ')/' + d + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, '計算：' + w1 + ' 又 ' + a + '/' + d + ' ＋ ' + w2 + ' 又 ' + b + '/' + d + ' ＝（以最簡帶分數作答）',
        ans, [(w1 + w2) + ' 又 ' + (a + b) + '/' + d, (w1 + w2) + ' 又 ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        '整數得 ' + (w1 + w2) + '，分數得 ' + (a + b) + '/' + d + '（滿 1 要進位！），整理並約簡得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, '計算：' + w1 + ' 又 ' + a + '/' + d + ' － ' + w2 + ' 又 ' + b + '/' + d + ' ＝（約至最簡）',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        '整數相減得 ' + (w1 - w2) + '，分子相減得 ' + (a - b) + '/' + d + '，約簡後得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' 又 ' + (d - r) + '/' + d;
      return H.mkQ(1, '計算：' + w1 + ' － ' + w2 + ' 又 ' + r + '/' + d + ' ＝',
        ans, [(w1 - w2) + ' 又 ' + r + '/' + d, (w1 - w2) + ' 又 ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' 又 ' + r + '/' + d],
        '把 ' + w1 + ' 拆成 ' + (w1 - 1) + ' 又 ' + d + '/' + d + '，再減 ' + w2 + ' 又 ' + r + '/' + d + ' ＝ ' + ans + '（切勿漏退 1！）。', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, '計算：' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝（以最簡帶分數作答）',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' ＋ ' + b + ' ＋ ' + c + ')/' + d + ' ＝ ' + (a + b + c) + '/' + d + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, '計算：' + a + '/' + d + ' － ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝（約至最簡）',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        '由左至右計算：(' + a + ' － ' + b + ' ＋ ' + c + ')/' + d + ' ＝ ' + totN + '/' + d + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, '紅繩長 ' + w1 + ' 又 ' + a + '/' + d + ' 米，藍繩長 ' + w2 + ' 又 ' + b + '/' + d + ' 米，兩條繩合共長多少米？（約至最簡）',
        ans + ' 米', [(w1 + w2) + ' 又 6/8 米', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' 米', (w1 + w2 + 1) + ' 米'],
        '(' + w1 + '＋' + w2 + ') ＋ (3＋3)/8 ＝ ' + (w1 + w2) + ' 又 6/8 ＝ ' + ans + ' 米。', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, '瓶內有 ' + w + ' 又 ' + r + '/' + d + ' 升橙汁，喝去 ' + drink + '/' + d + ' 升後，還餘橙汁多少升？',
        w + ' 又 ' + (r - drink) + '/' + d + ' 升', [(w - 1) + ' 又 ' + (r - drink) + '/' + d + ' 升', w + ' 又 ' + (r + drink) + '/' + d + ' 升', (r - drink) + '/' + d + ' 升'],
        w + ' 又 ' + r + '/' + d + ' － ' + drink + '/' + d + ' ＝ ' + w + ' 又 ' + (r - drink) + '/' + d + ' 升。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, '計算：' + w1 + ' 又 ' + a + '/' + d + ' － ' + w2 + ' 又 ' + b + '/' + d + ' ＝（小心分子不夠減須退位拆餅！）',
        ans, [(w1 - w2) + ' 又 ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        '分子 ' + a + ' ＜ ' + b + '，須借 1 拆餅：' + w1 + ' 又 ' + a + '/' + d + ' ＝ ' + (w1 - 1) + ' 又 ' + (a + d) + '/' + d + '，減去 ' + w2 + ' 又 ' + b + '/' + d + ' 得 ' + ans + '（切勿倒轉用 ' + b + ' － ' + a + '！）。',
        { mode: 'fill', trap: '帶分數退位減法誤倒轉減分子' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, '計算：' + wTot + ' － (' + wSub + ' 又 ' + b + '/' + d + ' ＋ ' + c + '/' + d + ') ＝',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        '先算括號內 ＝ ' + wSub + ' 又 ' + (b + c) + '/' + d + '，再由 ' + wTot + ' 退位減去，得 ' + ans + '。',
        { mode: 'fill', trap: '括號外減號展開未變號' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, '計算：' + a + '/' + d + ' － ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝（留心不可先算 ' + b + '/' + d + ' ＋ ' + c + '/' + d + '！）',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        '加減同級須由左至右：' + a + '/' + d + ' － ' + b + '/' + d + ' ＝ ' + (a - b) + '/' + d + '，再加 ' + c + '/' + d + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '同級加減誤先算右邊加法' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + '的書包重 ' + w1 + ' 又 ' + a + '/' + d + ' 公斤，比' + p[1] + '的書包「重」1 又 ' + b + '/' + d + ' 公斤。' + p[1] + '的書包重多少公斤？（約至最簡）',
        ans + ' 公斤', [H.mixedFrac(w1 * d + a + d + b, d) + ' 公斤', H.mixedFrac(diffN + d, d) + ' 公斤', (w1 - 1) + ' 又 1/4 公斤'],
        p[0] + '較重，故' + p[1] + '較輕，用減法：' + w1 + ' 又 ' + a + '/' + d + ' － 1 又 ' + b + '/' + d + ' ＝ ' + ans + ' 公斤（見「重」切勿誤用加法！）。',
        { mode: 'fill', trap: '逆向比較見重反減兼退位' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, '一條長 ' + orig + ' 米的絲帶，先剪去 ' + u1 + '/' + d + ' 米，再剪去 ' + u2 + '/' + d + ' 米，還餘多少米？（約至最簡）',
        ans + ' 米', [H.mixedFrac(orig * d - u1, d) + ' 米', H.mixedFrac(remN + d, d) + ' 米', (orig - 1) + ' 又 2/3 米'],
        '共剪去 10/6 ＝ 1 又 2/3 米；還餘 ' + orig + ' － 1 又 2/3 ＝ ' + ans + ' 米。',
        { mode: 'fill', trap: '連減兩分數後退位兼約簡' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, '巧算：' + w1 + ' 又 ' + a + '/' + d + ' － ' + w2 + ' 又 ' + b + '/' + d + ' ＋ ' + w3 + ' 又 ' + c + '/' + d + ' ＝',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        '帶符號搬家先湊整：(' + w1 + ' 又 2/7 ＋ ' + w3 + ' 又 5/7) － ' + w2 + ' 又 4/7 ＝ ' + (w1 + w3 + 1) + ' － ' + w2 + ' 又 4/7 ＝ ' + ans + '。',
        { mode: 'fill', trap: '帶符號交換湊整再退位減' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '（列式應用題）一個空水桶的容量是 ' + cap + ' 升。媽媽先倒入 ' + w1 + ' 又 ' + a + '/' + d + ' 升水，再倒入 ' + w2 + ' 又 ' + b + '/' + d + ' 升水。要把水桶剛好注滿，還須再倒入多少升水？（必須用括號列式，並約至最簡）',
        ans + ' 升', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' 升', H.mixedFrac(remN + d, d) + ' 升', H.mixedFrac(remN + 2, d) + ' 升'],
        '橫式：' + cap + ' － (' + w1 + ' 又 ' + a + '/' + d + ' ＋ ' + w2 + ' 又 ' + b + '/' + d + ') ＝ ' + cap + ' － 4 又 3/5 ＝ ' + ans + ' 升。',
        { mode: 'word', trap: '括號連加退位減兼約至最簡' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '（列式應用題）把一條長 ' + w1 + ' 又 ' + a + '/' + d + ' 米的麻繩和一條長 ' + w2 + ' 又 ' + b + '/' + d + ' 米的麻繩綁在一起，打結處共用了 ' + knot + '/' + d + ' 米。綁成後長繩的總長度是多少米？（約至最簡）',
        ans + ' 米', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' 米', H.mixedFrac(totN - knot, d) + ' 米', H.mixedFrac(totN + d, d) + ' 米'],
        '橫式：' + w1 + ' 又 ' + a + '/' + d + ' ＋ ' + w2 + ' 又 ' + b + '/' + d + ' － ' + knot + '/' + d + ' ＝ ' + ans + ' 米（留意不要忘減打結用去的長度！）。',
        { mode: 'word', trap: '接駁打結須扣減消耗長度' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
      var wRead = w >= 10 ? ('十' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + '點' + ch[d1] + ch[d2];
      var bad1 = wRead + '點' + ch[d1] + '十' + ch[d2];
      return H.mkQ(1, '小數「' + w + '.' + d1 + d2 + '」的正確中文讀法是甚麼？',
        ans, [bad1, wRead + '點零' + ch[d1] + ch[d2], ch[d1] + ch[d2] + '點' + wRead],
        '小數點後的數字必須逐個讀出（不可讀作「幾十幾」）：讀作「' + ans + '」。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, '在小數「' + a + '.' + b + c + '」中，哪一個數字在「十分位」？',
        String(b), [String(c), String(a), '0'],
        '小數點右面第 1 位是十分位，故是數字 ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, '在小數「' + a + '.' + b + c + '」中，數字「' + c + '」所代表的數值是多少？',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' 在百分位（小數點後第 2 位），代表 ' + c + ' 個 0.01，即 0.0' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, '由 ' + t + ' 個十、' + u + ' 個一、' + d1 + ' 個 0.1 和 ' + d2 + ' 個 0.01 組成的數是多少？',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        '按位值對齊寫出：' + (t * 10) + ' ＋ ' + u + ' ＋ 0.' + d1 + ' ＋ 0.0' + d2 + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, '下列哪一個小數與「' + w + '.' + d1 + '」的值相等？',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        '小數末尾添上或刪去「0」，小數大小不變（' + w + '.' + d1 + ' ＝ ' + w + '.' + d1 + '0）；但中間插 0 會改變大小！', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, '把小數「' + w + '.' + d1 + '00」化為最簡小數寫法：',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        '刪去小數末尾多餘的 0，得 ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, '把小數「' + pack[0] + '」化為最簡分數：',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' 寫成分數再約至最簡得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, '把「' + dollars + ' 元 ' + cents + ' 仙」用「元」作單位的小數表示（保留兩位小數）：',
        ans + ' 元', [dollars + '.' + cents + ' 元', (dollars + cents / 10).toFixed(2) + ' 元', (dollars * 10 + cents / 10).toFixed(2) + ' 元'],
        '1 元 ＝ 100 仙，' + cents + ' 仙 ＝ ' + (cents / 100).toFixed(2) + ' 元，故合共 ' + ans + ' 元。', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, '把「' + m + ' 米 ' + cm + ' 厘米」用「米」作單位的小數表示：',
        ans + ' 米', [H.fmt(m + cm / 10, 2) + ' 米', (m * 100 + cm) + ' 米', H.fmt(m + cm / 1000, 3) + ' 米'],
        '1 米 ＝ 100 厘米，' + cm + ' 厘米 ＝ ' + (cm / 100) + ' 米，合共 ' + ans + ' 米。', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, '比較「' + x + '」與「' + y + '」，哪一個小數較大？',
        x + ' 較大', [y + ' 較大', '兩者一樣大', '無法比較'],
        '先比十分位：' + x + ' ＝ ' + x + '0，十分位 ' + a + ' ＞ ' + b + '，故 ' + x + ' 較大（切勿以為位數多就較大！）。', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, '小數「' + w + '.' + d1 + d2 + '」合共包含多少個 0.01？',
        cnt + ' 個', [d2 + ' 個', (d1 * 10 + d2) + ' 個', (cnt * 10) + ' 個'],
        '1 ＝ 100 個 0.01，0.1 ＝ 10 個 0.01，故共有 ' + cnt + ' 個 0.01。', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, '一個數由 ' + w + ' 個一和 ' + c + ' 個 0.01 組成，寫作小數是多少？',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        '十分位沒有數字必須補 0 佔位：' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, '把下列哪一個小數中的所有「0」刪去後，它的數值「會改變」？',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' 中的 0 在十分位（中間佔位），刪去會變成 ' + w + '.' + d + '，數值變大了！其餘三項的 0 都在末尾。',
        { mode: 'mc', trap: '中間零不可刪去，末尾零才可刪' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, '把「' + c + '、' + a + '、' + d + '、' + b + '」由【小至大】排列（全對才給分）：',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        '把 ' + c + ' 補零看作 ' + c + '0，逐位比較得 ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: '一位小數誤當小於兩位小數' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, '100 米短跑決賽中，' + p[0] + '跑了 ' + t2 + ' 秒，' + p[1] + '跑了 ' + t1 + ' 秒，' + p[2] + '跑了 ' + t3 + ' 秒。誰是冠軍？',
        p[1], [p[0], p[2], p[0] + '和' + p[1] + '並列冠軍'],
        '賽跑時間越少越快！13.85 ＜ 13.90 ＜ 14.02，故 ' + p[1] + ' 是冠軍（切勿誤選數字最大的！）。',
        { mode: 'mc', trap: '賽跑時間越小越快' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, '介乎「0.5」和「0.6」之間（不包括 0.5 和 0.6），共有多少個「兩位小數」？',
        '9 個', ['0 個', '10 個', '無限多個'],
        '0.51、0.52、0.53、0.54、0.55、0.56、0.57、0.58、0.59，剛好 9 個兩位小數（若不限小數位數則有無限多個）。',
        { mode: 'mc', trap: '兩位小數個數（9 個，勿誤答 0 或 10）' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, '把「' + m + ' 米 ' + cm + ' 厘米」寫成以「米」為單位的小數，正確答案是甚麼？',
        m + '.0' + cm + ' 米', [m + '.' + cm + ' 米', m + '.' + cm + '0 米', '0.' + m + cm + ' 米'],
        cm + ' 厘米 ＝ ' + cm + '/100 米 ＝ 0.0' + cm + ' 米，十分位須補 0，得 ' + m + '.0' + cm + ' 米（' + m + '.' + cm + ' 米是 ' + m + ' 米 ' + (cm * 10) + ' 厘米！）。',
        { mode: 'mc', trap: '個位厘米化米漏補十分位 0' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, '在小數「' + d + '.0' + d + '」中，個位的「' + d + '」是百分位的「' + d + '」的多少倍？',
        '100 倍', ['10 倍', '1000 倍', '1 倍'],
        '個位代表 ' + d + '，百分位代表 0.0' + d + '，相隔兩位（10 × 10），故是 100 倍！',
        { mode: 'mc', trap: '跨兩位值為 100 倍而非 10 倍' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '（思考題）用數字卡「0、3、5、8」和小數點各一次，組成一個「大於 3 的最小兩位小數」，這個小數是多少？',
        '30.58', ['3.058', '35.08', '3.58'],
        '必須是「兩位小數」（小數點後剛好兩位）且用齊四張卡，故整數部分有兩位；要大於 3 且最小，整數取最小兩位數 30，小數取 58，得 30.58（3.058 是三位小數不合要求！）。',
        { mode: 'mc', trap: '限定兩位小數且用盡 4 張卡' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '（應用題）立定跳遠比賽中，' + p[0] + '跳了 1.65 米，' + p[1] + '跳了 1.7 米，' + p[2] + '跳了 1 米 68 厘米。請由高至低排出冠、亞、季軍（全對才給分）：',
        p[1] + '（冠）、' + p[2] + '（亞）、' + p[0] + '（季）',
        [p[2] + '（冠）、' + p[0] + '（亞）、' + p[1] + '（季）', p[0] + '（冠）、' + p[2] + '（亞）、' + p[1] + '（季）', p[1] + '（冠）、' + p[0] + '（亞）、' + p[2] + '（季）'],
        '全化成米：' + p[1] + ' 1.70 米 ＞ ' + p[2] + ' 1.68 米 ＞ ' + p[0] + ' 1.65 米（跳遠距離越遠名次越高！）。',
        { mode: 'mc', trap: '單位統一與一位小數補零比較' });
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
      return H.mkQ(1, '計算：' + a.toFixed(1) + ' ＋ ' + b.toFixed(1) + ' ＝',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        '小數點對齊相加：' + a.toFixed(1) + ' ＋ ' + b.toFixed(1) + ' ＝ ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '計算：' + a.toFixed(2) + ' ＋ ' + b.toFixed(2) + ' ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        '小數點對齊逐位相加，末尾如有 0 可化簡，得 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, '計算：' + a.toFixed(1) + ' － ' + b.toFixed(1) + ' ＝',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        '小數點對齊，十分位不夠減須向個位退 1：' + a.toFixed(1) + ' － ' + b.toFixed(1) + ' ＝ ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, '計算：' + a.toFixed(2) + ' － ' + b.toFixed(2) + ' ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        '小數點對齊退位相減，得 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝（小心小數點對齊，不是末尾對齊！）',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        '把 ' + a + ' 寫作 ' + a.toFixed(2) + ' 對齊小數點相加：' + a.toFixed(2) + ' ＋ ' + b + ' ＝ ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '計算：' + a + ' ＋ ' + b + ' ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        '整數小數點在個位右邊（' + a + '.00），對齊相加得 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + '買了一件 ' + p1.toFixed(1) + ' 元的' + i1 + '和一件 ' + p2.toFixed(1) + ' 元的' + i2 + '，共須付多少元？',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' ＋ ' + p2.toFixed(1) + ' ＝ ' + H.fmt(ans, 1) + ' 元。', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + '高 ' + h1.toFixed(2) + ' 米，' + p[1] + '高 ' + h2.toFixed(2) + ' 米。' + p[0] + '比' + p[1] + '高多少米？',
        H.fmt(diff, 2) + ' 米', [H.fmt(H.rd(h1 + h2, 2), 2) + ' 米', H.fmt(H.rd(diff + 0.1, 2), 2) + ' 米', H.fmt(H.rd(diff + 0.02, 2), 2) + ' 米'],
        h1.toFixed(2) + ' － ' + h2.toFixed(2) + ' ＝ ' + H.fmt(diff, 2) + ' 米。', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, '巧算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        '先把 ' + a + ' ＋ ' + c + ' 湊成 10，再加 ' + b + ' 得 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '計算：' + a.toFixed(2) + ' ＋ ' + b.toFixed(2) + ' ＝（刪去末尾多餘的 0）',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' ＋ ' + b.toFixed(2) + ' ＝ ' + ans.toFixed(2) + '，刪去末尾 0 後得 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, '巧算：' + a + ' － ' + b.toFixed(2) + ' － ' + c.toFixed(2) + ' ＝',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        '連減兩數 ＝ 減去兩數之和：' + a + ' － (' + b.toFixed(2) + ' ＋ ' + c.toFixed(2) + ') ＝ ' + a + ' － 5 ＝ ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, '下列哪個整數最接近「' + a + ' ＋ ' + b + '」的結果？',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + '，總和約為 ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, '計算：' + a + ' － ' + b.toFixed(2) + ' ＝（小心補 .00 連續退位！）',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        '必須把 ' + a + ' 補寫作 ' + a + '.00 再相減：' + a + '.00 － ' + b.toFixed(2) + ' ＝ ' + H.fmt(ans, 2) + '（最常錯：直接抄落小數部分而不退位！）。',
        { mode: 'fill', trap: '整數減小數漏補 .00 退位' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, '計算：' + a.toFixed(1) + ' － ' + b.toFixed(2) + ' ＝（記得先在被減數百分位補 0！）',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        '把 ' + a.toFixed(1) + ' 寫成 ' + a.toFixed(2) + ' 再退位相減：' + a.toFixed(2) + ' － ' + b.toFixed(2) + ' ＝ ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: '一位減兩位漏補百分位 0' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + '有 ' + a.toFixed(1) + ' 元，比' + p[1] + '「少」' + diff.toFixed(2) + ' 元。' + p[1] + '有多少元？',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + '比' + p[1] + '少，即' + p[1] + '較多，用加法：' + a.toFixed(1) + ' ＋ ' + diff.toFixed(2) + ' ＝ ' + H.fmt(b, 2) + ' 元（見「少」勿誤減！）。',
        { mode: 'fill', trap: '逆向比較見少反加' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, '一瓶果汁原有 ' + L + ' 升，媽媽再倒入 ' + ml + ' 毫升。現在瓶內共有果汁多少「升」？',
        H.fmt(ans, 2) + ' 升', [H.fmt(H.rd(L + ml, 2), 2) + ' 升', H.fmt(H.rd(L + ml / 100, 2), 2) + ' 升', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' 升'],
        '先統一單位：' + ml + ' 毫升 ＝ ' + (ml / 1000) + ' 升；合共 ' + L + ' ＋ ' + (ml / 1000) + ' ＝ ' + H.fmt(ans, 2) + ' 升。',
        { mode: 'fill', trap: '升與毫升未換算直接相加' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, '計算：' + a + ' － (' + b.toFixed(2) + ' ＋ ' + c.toFixed(1) + ') ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        '先計括號：' + b.toFixed(2) + ' ＋ ' + c.toFixed(2) + ' ＝ ' + H.fmt(b + c, 2) + '；再算 ' + a + '.00 － ' + H.fmt(b + c, 2) + ' ＝ ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: '拆括號未變號兼整數退位' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, '小晴計算「' + a + ' ＋ ' + b + '」時，不小心把 ' + b + ' 的小數點漏看了向右移一位，當成 ' + (b * 10).toFixed(1) + ' 來加。她算出的錯誤答案比正確答案大了多少？',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        '錯誤答案 ＝ ' + wrong + '，正確答案 ＝ ' + right + '；大了 ' + wrong + ' － ' + right + ' ＝ ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: '看錯小數點求差額' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '（列式應用題）' + name + '在書店買了一本 ' + p1.toFixed(1) + ' 元的故事書和一個 ' + p2.toFixed(1) + ' 元的筆袋，結帳時使用一張 10 元現金券（總價減 10 元）。她付 100 元紙幣，應找回多少元？（必須用括號列式）',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        '橫式：100 － (' + p1.toFixed(1) + ' ＋ ' + p2.toFixed(1) + ' － 10) ＝ 100 － ' + H.fmt(net, 1) + ' ＝ ' + H.fmt(change, 1) + ' 元。',
        { mode: 'word', trap: '現金券折減與括號找回' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '（列式應用題）一桶花生油連桶共重 ' + full.toFixed(2) + ' 公斤，用去「一半」花生油後，連桶共重 ' + half.toFixed(2) + ' 公斤。原來桶內有花生油多少公斤？空桶重多少公斤？',
        '花生油 ' + H.fmt(oil, 1) + ' 公斤，空桶 ' + empty.toFixed(2) + ' 公斤',
        ['花生油 ' + H.fmt(oil / 2, 1) + ' 公斤，空桶 ' + empty.toFixed(2) + ' 公斤',
         '花生油 ' + H.fmt(oil, 1) + ' 公斤，空桶 ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' 公斤',
         '花生油 ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' 公斤，空桶 ' + empty.toFixed(2) + ' 公斤'],
        '一半油重 ＝ ' + full.toFixed(2) + ' － ' + half.toFixed(2) + ' ＝ ' + H.fmt(oil / 2, 1) + ' 公斤；全桶油重 ＝ ' + H.fmt(oil / 2, 1) + ' ＋ ' + H.fmt(oil / 2, 1) + ' ＝ ' + H.fmt(oil, 1) + ' 公斤；空桶 ＝ ' + full.toFixed(2) + ' － ' + H.fmt(oil, 1) + ' ＝ ' + empty.toFixed(2) + ' 公斤。',
        { mode: 'word', trap: '連桶重減半油重不減桶重' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, '看附圖，計算這個長方形的周界：',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        '長方形周界 ＝ (長 ＋ 闊) × 2 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, '看附圖，計算這個正方形的周界：',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        '正方形周界 ＝ 邊長 × 4 ＝ ' + s + ' × 4 ＝ ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, '一個正方形手帕的周界是 ' + p + ' 厘米，它的邊長是多少厘米？',
        s + ' 厘米', [(p / 2) + ' 厘米', (p - 4) + ' 厘米', (s * s) + ' 厘米'],
        '正方形邊長 ＝ 周界 ÷ 4 ＝ ' + p + ' ÷ 4 ＝ ' + s + ' 厘米。', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, '一個長方形畫框的周界是 ' + p + ' cm，長是 ' + L + ' cm，它的闊是多少 cm？',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        '長 ＋ 闊 ＝ ' + p + ' ÷ 2 ＝ ' + (L + W) + ' cm；闊 ＝ ' + (L + W) + ' － ' + L + ' ＝ ' + W + ' cm（切勿忘除 2！）。', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, '看附圖的 L 形多邊形（所有角均為直角），運用邊長平移法求它的周界：',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        '把凹角的水平與垂直短邊向外平移，剛好補成一個長 ' + L + ' cm、闊 ' + W + ' cm 的完整長方形！周界 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, '長方形籃球場長 ' + L + ' 米、闊 ' + W + ' 米，浩然沿球場外圍跑了 ' + laps + ' 圈，共跑了多少米？',
        tot + ' 米', [p + ' 米', ((L + W) * laps) + ' 米', (L * W * laps) + ' 米'],
        '1 圈周界 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' 米；' + laps + ' 圈 ＝ ' + p + ' × ' + laps + ' ＝ ' + tot + ' 米。', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, '一個長方形闊 ' + W + ' 厘米，長是闊的 2 倍，它的周界是多少厘米？',
        p + ' 厘米', [(L + W) + ' 厘米', (W * 4) + ' 厘米', (L * W) + ' 厘米'],
        '長 ＝ ' + W + ' × 2 ＝ ' + L + ' 厘米；周界 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' 厘米。', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, '一個不規則四邊形的四條邊分別長 ' + a + ' cm、' + b + ' cm、' + c + ' cm 和 ' + d + ' cm，它的周界是多少 cm？',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        '把四條外圍邊長相加：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＋ ' + d + ' ＝ ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? '正五邊形' : (sides === 6 ? '正六邊形' : '正八邊形');
      return H.mkQ(1, '一個' + sName + '的每條邊都長 ' + len + ' cm，它的周界是多少 cm？',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + '有 ' + sides + ' 條等長的邊，周界 ＝ ' + len + ' × ' + sides + ' ＝ ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, '關於「周界」的概念，下列哪一句描述是「正確」的？',
        '周界是封閉平面圖形外圍邊線的總長度，用長度單位（如 cm、m）量度',
        ['周界是圖形內部佔據的大小，用 cm² 量度', '周界較大的長方形，面積一定也較大', '圖形內部的分隔線也要計入周界'],
        '周界只計算圖形「最外圍」一圈的總長度，單位為 cm 或 m（不是 cm²），亦不可加入內部線條。', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, '一張長方形書桌闊 ' + W + ' cm，長比闊多 ' + d + ' cm，書桌面的周界是多少 cm？',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        '長 ＝ ' + W + ' ＋ ' + d + ' ＝ ' + L + ' cm；周界 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, '把兩個邊長各為 ' + s + ' cm 的正方形並排拼成一個大長方形，這個大長方形的周界是多少 cm？',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        '新長方形長 ' + (2 * s) + ' cm、闊 ' + s + ' cm，周界 ＝ (' + (2 * s) + ' ＋ ' + s + ') × 2 ＝ ' + p + ' cm（貼合處 2 條邊藏在內部不算周界！）。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, '看附圖的「凹字形」多邊形（所有角皆直角），求它的周界：（小心頂部兩條凹入的垂直邊！）',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        '外框長方形周界 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + (2 * (L + W)) + ' cm；頂部橫底上移補平後，還多出左右 2 條深 ' + nd + ' cm 的凹邊，故總周界 ＝ ' + (2 * (L + W)) + ' ＋ 2 × ' + nd + ' ＝ ' + p + ' cm！',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: '凹字形周界漏加兩條凹入邊' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, '花農靠著一道長牆圍出一個長 ' + L + ' 米、闊 ' + W + ' 米的長方形花圃（靠牆一面不需圍網）。最少需用多少米圍網？',
        minFence + ' 米', [(2 * (L + W)) + ' 米', (2 * L + W) + ' 米', (L + W) + ' 米'],
        '把較長的一邊（' + L + ' 米）靠牆最省網：最少需圍 1 條長 ＋ 2 條闊 ＝ ' + L + ' ＋ ' + W + ' × 2 ＝ ' + minFence + ' 米！',
        { mode: 'fill', trap: '靠牆圍欄只圍 3 邊（長邊靠牆最省）' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, '把一條剛好圍成長 ' + L + ' cm、闊 ' + W + ' cm 長方形的鐵線拆開，重新圍成一個正方形。這個正方形的邊長是多少 cm？',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        '鐵線總長（周界）不變 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' cm；正方形邊長 ＝ ' + p + ' ÷ 4 ＝ ' + s + ' cm。',
        { mode: 'fill', trap: '重摺圖形周界不變' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, '從一張邊長 ' + big + ' cm 的正方形紙一角，剪去一個邊長 ' + cut + ' cm 的小正方形。餘下 L 形紙張的「周界」是多少 cm？',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        '角上剪去小正方形後，缺口兩條新邊剛好等於剪去的兩條外邊，平移後周界完全不變，仍是 ' + big + ' × 4 ＝ ' + p + ' cm！',
        { mode: 'fill', trap: '剪角誤以為周界變短' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, '一塊長方形告示板長 ' + L_m + ' 米、闊 ' + W_cm + ' 厘米，要在外框貼一圈花邊，共需花邊多少「厘米」？',
        p + ' 厘米', [Math.round(2 * (L_m + W_cm)) + ' 厘米', (L_cm + W_cm) + ' 厘米', (p / 100) + ' 厘米'],
        L_m + ' 米 ＝ ' + L_cm + ' 厘米；周界 ＝ (' + L_cm + ' ＋ ' + W_cm + ') × 2 ＝ ' + p + ' 厘米。',
        { mode: 'fill', trap: '米與厘米未換算求周界' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, '把一張長 ' + L + ' cm、闊 ' + W + ' cm 的長方形紙，沿平行於「闊」的中線一剪為二，變成兩個小長方形。這兩個小長方形的周界總和比原來多了多少 cm？',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        '剪一刀多出 2 條長 ' + W + ' cm 的新切邊，故總周界增加 ' + W + ' × 2 ＝ ' + (2 * W) + ' cm！',
        { mode: 'fill', trap: '剪開增加兩條切邊長度' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '（列式應用題）從一張長 ' + L + ' cm、闊 ' + W + ' cm 的長方形卡紙中，剪去一個最大的正方形。求餘下小長方形的周界是多少 cm？',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        '最大正方形邊長 ＝ ' + W + ' cm；餘下小長方形兩邊為 ' + W + ' cm 和 (' + L + ' － ' + W + ') ＝ ' + remW + ' cm；周界 ＝ (' + W + ' ＋ ' + remW + ') × 2 ＝ ' + remP + ' cm。',
        { mode: 'word', trap: '餘下長方形周界不可用大周界減小周界' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '（思考題）用 3 個完全相同的小長方形（長 ' + L + ' cm、闊 ' + w + ' cm）並排拼成一個大正方形。每個小長方形的周界與拼成的大正方形周界相差多少 cm？',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        '大正方形邊長 ＝ ' + L + ' cm，周界 ＝ ' + L + ' × 4 ＝ ' + bigP + ' cm；小長方形周界 ＝ (' + L + ' ＋ ' + w + ') × 2 ＝ ' + smallP + ' cm；相差 ＝ ' + bigP + ' － ' + smallP + ' ＝ ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: '拼圖長闊關係與周界比較' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, '看附圖，計算這個長方形的面積：',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        '長方形面積 ＝ 長 × 闊 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, '看附圖，計算這個正方形的面積：',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        '正方形面積 ＝ 邊長 × 邊長 ＝ ' + s + ' × ' + s + ' ＝ ' + area + ' cm²（切勿乘 4！）。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['一間課室的地面面積', '平方米（m²）', '平方厘米（cm²）', '米（m）', '厘米（cm）'],
        ['一張八達通卡的面積', '平方厘米（cm²）', '平方米（m²）', '厘米（cm）', '米（m）'],
        ['一個籃球場的面積', '平方米（m²）', '平方厘米（cm²）', '米（m）', '公里（km）'],
        ['一本數學作業簿封面的面積', '平方厘米（cm²）', '平方米（m²）', '厘米（cm）', '毫米（mm）']
      ]);
      return H.mkQ(1, '量度「' + pack[0] + '」，最適合使用哪一個單位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '房間／球場等大面積用平方米（m²）；卡片／書本封面用平方厘米（cm²）。', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, '一個長方形海報的面積是 ' + area + ' cm²，長是 ' + L + ' cm，它的闊是多少 cm？',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        '闊 ＝ 面積 ÷ 長 ＝ ' + area + ' ÷ ' + L + ' ＝ ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, '一個正方形地磚的面積是 ' + area + ' 平方厘米，它的邊長是多少厘米？',
        s + ' 厘米', [(area / 4) + ' 厘米', (area / 2) + ' 厘米', (s + 1) + ' 厘米'],
        '因為 ' + s + ' × ' + s + ' ＝ ' + area + '，故邊長是 ' + s + ' 厘米（切勿把面積除以 4！）。', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, '一間長方形電腦室長 ' + L + ' 米、闊 ' + W + ' 米，它的地面面積是多少平方米？',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        '面積 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, '在每格面積為 1 cm² 的方格紙上，一個圖案佔了 ' + cnt + ' 個完整方格和 4 個半格，這個圖案的面積是多少 cm²？',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '4 個半格合成 2 個整格，總面積 ＝ ' + cnt + ' ＋ 2 ＝ ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, '一個長方形闊 ' + W + ' cm，長是闊的 3 倍，它的面積是多少 cm²？',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        '長 ＝ ' + W + ' × 3 ＝ ' + L + ' cm；面積 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, '把 2 張長 ' + L + ' cm、闊 ' + W + ' cm 的長方形貼紙無重疊拼合，總面積是多少 cm²？',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        '面積無重疊直接相加：' + (L * W) + ' × 2 ＝ ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, '客廳長 ' + L + ' 米、闊 ' + W + ' 米，鋪木地板每平方米收費 ' + rate + ' 元，共須付多少元？',
        cost + ' 元', [(2 * (L + W) * rate) + ' 元', (area + rate) + ' 元', (cost + rate) + ' 元'],
        '面積 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' m²；費用 ＝ ' + area + ' × ' + rate + ' ＝ ' + cost + ' 元。', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, '一個邊長 8 cm 的正方形和一個長 10 cm、闊 6 cm 的長方形，它們周界相同（都是 32 cm）。哪一個的面積較大？大多少 cm²？',
        '正方形較大，大 4 cm²', ['長方形較大，大 4 cm²', '兩者面積相等', '正方形較大，大 8 cm²'],
        '正方形面積 ＝ 8 × 8 ＝ 64 cm²；長方形面積 ＝ 10 × 6 ＝ 60 cm²；周界相等時，正方形面積最大（大 4 cm²）。', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, '把一個正方形的邊長擴大至原來的 ' + k + ' 倍，它的面積會變成原來的多少倍？',
        (k * k) + ' 倍', [k + ' 倍', (k * 4) + ' 倍', (k * 2) + ' 倍'],
        '新面積 ＝ (' + k + 'a) × (' + k + 'a) ＝ ' + (k * k) + 'a²，即原來的 ' + (k * k) + ' 倍！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' 平方米（' + m2 + ' m²）等於多少平方厘米（cm²）？（小心進率不是 100！）',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m ＝ 100 cm，故 1 m² ＝ 100 × 100 ＝ 10,000 cm²；' + m2 + ' m² ＝ ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: '平方米化平方厘米誤當 100 倍' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, '一個正方形花圃的「周界」是 ' + p + ' 米，它的「面積」是多少平方米？',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        '先由周界求邊長 ＝ ' + p + ' ÷ 4 ＝ ' + s + ' 米；再求面積 ＝ ' + s + ' × ' + s + ' ＝ ' + area + ' m²。',
        { mode: 'fill', trap: '周界反推正方形面積' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, '一個長方形的周界是 ' + p + ' cm，長是 ' + L + ' cm，它的面積是多少 cm²？',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        '闊 ＝ ' + p + ' ÷ 2 － ' + L + ' ＝ ' + W + ' cm；面積 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', trap: '長方形周界反推闊漏除 2 再求面積' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, '一張正方形手工紙的面積是 ' + area + ' 平方厘米，它的「周界」是多少厘米？',
        p + ' 厘米', [s + ' 厘米', (area / 2) + ' 厘米', (area) + ' 厘米'],
        '先由 ' + s + ' × ' + s + ' ＝ ' + area + ' 找出邊長 ' + s + ' cm；周界 ＝ ' + s + ' × 4 ＝ ' + p + ' 厘米。',
        { mode: 'fill', trap: '面積反推周界' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, '一張長方形長枱長 ' + L_m + ' 米、闊 ' + W_cm + ' 厘米，枱面面積是多少平方厘米？',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' 米 ＝ ' + Math.round(L_m * 100) + ' 厘米；面積 ＝ ' + Math.round(L_m * 100) + ' × ' + W_cm + ' ＝ ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: '米與厘米未統一求面積' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, '從一張長 ' + L + ' cm、闊 ' + W + ' cm 的長方形紙中剪去一個最大的正方形，餘下紙張的面積是多少 cm²？',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        '最大正方形邊長 ＝ 闊 ' + W + ' cm；餘下面積 ＝ ' + L + ' × ' + W + ' － ' + W + ' × ' + W + ' ＝ (' + L + ' － ' + W + ') × ' + W + ' ＝ ' + rem + ' cm²。',
        { mode: 'fill', trap: '剪最大正方形問餘下面積' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '（列式應用題）一間長方形廚房長 ' + L_m + ' 米、闊 ' + W_m + ' 米，要用邊長 ' + tileCm + ' 厘米的正方形地磚鋪滿地面。一共需要多少塊地磚？',
        tiles + ' 塊', [(L_m * W_m) + ' 塊', (tiles / 100) + ' 塊', Math.round((L_m * W_m * 100) / tileCm) + ' 塊'],
        '先統一單位：長 ' + (L_m * 100) + ' cm 可鋪 ' + ((L_m * 100) / tileCm) + ' 塊，闊 ' + (W_m * 100) + ' cm 可鋪 ' + ((W_m * 100) / tileCm) + ' 塊；共需 ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' ＝ ' + tiles + ' 塊。',
        { mode: 'word', trap: '鋪地磚單位換算（m² 化 cm² 為 10,000 倍）' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '（思考題）花農有一條長 ' + len + ' 米的籬笆，想圍成一個四邊都是整數米的長方形（包括正方形）花壇。這塊花壇的面積最大可以是多少平方米？',
        maxA + ' 平方米', [(len * len) + ' 平方米', ((s + 1) * (s - 1)) + ' 平方米', ((s + 2) * (s - 2)) + ' 平方米'],
        '周界固定為 ' + len + ' 米，長＋闊 ＝ ' + (len / 2) + ' 米；兩數越接近乘積越大，當長＝闊＝ ' + s + ' 米（正方形）時面積最大：' + s + ' × ' + s + ' ＝ ' + maxA + ' 平方米！',
        { mode: 'word', trap: '等周界以正方形面積最大' });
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
  var B = root.LM_MATH_BANKS;
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, '看附圖的 L 形多邊形（所有角皆直角），求它的面積：',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        '填補法：大長方形 ' + L + ' × ' + W + ' ＝ ' + (L * W) + ' cm²，減去右上缺口 (' + L + '－' + topW + ') × (' + W + '－' + rightH + ') ＝ ' + ((L - topW) * (W - rightH)) + ' cm²，得 ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, '看附圖的凹字形圖形（所有角皆直角），求它的面積：',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        '填補法：外框長方形 ' + L + ' × ' + W + ' － 凹口 ' + nw + ' × ' + nd + ' ＝ ' + (L * W) + ' － ' + (nw * nd) + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, '一個長方形木相框外長 ' + L + ' cm、外闊 ' + W + ' cm，中央挖空一個長 ' + inL + ' cm、闊 ' + inW + ' cm 的長方形放相片。木框部分的面積是多少 cm²？',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        '木框面積 ＝ ' + L + ' × ' + W + ' － ' + inL + ' × ' + inW + ' ＝ ' + (L * W) + ' － ' + (inL * inW) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, '一個「T 字形」指示牌由上方長 ' + topL + ' cm、高 ' + topW + ' cm 的橫板，和下方闊 ' + stemW + ' cm、高 ' + stemH + ' cm 的直柱無重疊拼成。總面積是多少 cm²？',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        '分割法：橫板 ' + (topL * topW) + ' ＋ 直柱 ' + (stemW * stemH) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, '一個「凸字形」地台由下方長 ' + botL + ' 米、闊 ' + botH + ' 米的長方形，加上上方凸出一個邊長 ' + topS + ' 米的正方形組成。總面積是多少平方米？',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        '分割法：' + botL + ' × ' + botH + ' ＋ ' + topS + ' × ' + topS + ' ＝ ' + (botL * botH) + ' ＋ ' + (topS * topS) + ' ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, '把邊長 ' + s1 + ' cm 和邊長 ' + s2 + ' cm 的兩個正方形並排拼合（無重疊），總面積是多少 cm²？',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        '總面積 ＝ ' + s1 + ' × ' + s1 + ' ＋ ' + s2 + ' × ' + s2 + ' ＝ ' + (s1 * s1) + ' ＋ ' + (s2 * s2) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, '一個三級樓梯形側視圖，每級均闊 ' + w + ' cm，三級的高度依次是 ' + h1 + ' cm、' + (2 * h1) + ' cm 和 ' + (3 * h1) + ' cm。它的總面積是多少 cm²？',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        '豎切三條長方形相加：' + (w * h1) + ' ＋ ' + (w * 2 * h1) + ' ＋ ' + (w * 3 * h1) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, '從一張邊長 ' + big + ' cm 的正方形卡紙四個角，各剪去一個邊長 ' + cut + ' cm 的小正方形，餘下十字形卡紙的面積是多少 cm²？',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        '填補法：' + big + ' × ' + big + ' － 4 × (' + cut + ' × ' + cut + ') ＝ ' + (big * big) + ' － ' + (4 * cut * cut) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, '一個長 ' + L + ' 米、闊 ' + W + ' 米的長方形公園，中間建有一個邊長 ' + pool + ' 米的正方形魚池，其餘全部鋪草皮。草皮面積是多少平方米？',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        '草皮面積 ＝ ' + L + ' × ' + W + ' － ' + pool + ' × ' + pool + ' ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, '一個對稱的「H 字形」字牌外框長 ' + L + ' cm、高 ' + W + ' cm，上方和下方中央各有一個闊 ' + nw + ' cm、深 ' + nd + ' cm 的長方形缺口。字牌面積是多少 cm²？',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        '填補法：' + L + ' × ' + W + ' － 2 × (' + nw + ' × ' + nd + ') ＝ ' + (L * W) + ' － ' + (2 * nw * nd) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, '用「分割法」和「填補法」計算同一個 L 形多邊形的面積，哪一種方法得出的結果較大？',
        '兩種方法得出的面積完全相同', ['分割法得出的面積較大', '填補法得出的面積較大', '視乎圖形大小而定'],
        '無論用分割相加還是先補後減，量度的是同一個多邊形，最終面積必定相等！', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, '一個對稱十字標誌由 5 個邊長各為 ' + s + ' cm 的正方形無重疊拼成，它的總面積是多少 cm²？',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        '總面積 ＝ 5 × (' + s + ' × ' + s + ') ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, '一塊長 ' + L + ' 米、闊 ' + W + ' 米的長方形草地，中間開了橫直各一條闊 ' + rw + ' 米的十字形小路。餘下草地的總面積是多少平方米？（小心十字交叉口勿重減！）',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        '把小路平移到邊緣，草地剛好拼成一個長 (' + L + '－' + rw + ') 米、闊 (' + W + '－' + rw + ') 米的長方形：' + (L - rw) + ' × ' + (W - rw) + ' ＝ ' + grass + ' m²（若直接扣兩條路會把交叉口多減一次！）。',
        { mode: 'fill', trap: '十字路重疊交叉口不可減兩次' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, '一個長 ' + inL + ' 米、闊 ' + inW + ' 米的長方形花圃，四周外圍鋪設一條均勻闊 ' + d + ' 米的石仔路。這條石仔路的面積是多少平方米？',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        '外圍左右上下各加 ' + d + ' 米：外長 ＝ ' + inL + '＋2×' + d + ' ＝ ' + outL + ' 米，外闊 ＝ ' + inW + '＋2×' + d + ' ＝ ' + outW + ' 米；石仔路 ＝ ' + outL + '×' + outW + ' － ' + inL + '×' + inW + ' ＝ ' + border + ' m²（切勿只加 1 次 ' + d + '！）。',
        { mode: 'fill', trap: '外圍走道長闊須各加 2 倍闊度' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, '把兩張面積分別是 ' + (L1 * W1) + ' cm² 和 ' + (L2 * W2) + ' cm² 的長方形卡紙部分重疊平放在桌上，重疊部分面積是 ' + ov + ' cm²。桌面被覆蓋的總面積是多少 cm²？',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        '覆蓋面積 ＝ 兩張面積之和 － 重疊面積 ＝ ' + (L1 * W1) + ' ＋ ' + (L2 * W2) + ' － ' + ov + ' ＝ ' + cov + ' cm²。',
        { mode: 'fill', trap: '覆蓋面積只減 1 次重疊' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, '承重疊概念：甲、乙兩張卡紙面積分別是 ' + a1 + ' cm² 和 ' + a2 + ' cm²，重疊部分面積是 ' + ov + ' cm²。兩張卡紙「沒有重疊」的單層部分合共面積是多少 cm²？',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        '甲單層 ＝ ' + a1 + '－' + ov + '，乙單層 ＝ ' + a2 + '－' + ov + '，合共 ＝ ' + a1 + ' ＋ ' + a2 + ' － 2 × ' + ov + ' ＝ ' + nonOv + ' cm²（問單層非重疊須減 2 次！）。',
        { mode: 'fill', trap: '問非重疊單層面積須減 2 次重疊' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, '一個 L 形房間由左方長方形（闊 ' + topW + ' 米、高 ' + W + ' 米）和右方伸出部分（長 ' + (L - topW) + ' 米、高 y 米）組成。已知整個房間總面積是 ' + area + ' 平方米，求右方高度 y：',
        rightH + ' 米', [(W - rightH) + ' 米', (rightH + 2) + ' 米', Math.round(area / L) + ' 米'],
        '左方面積 ＝ ' + topW + ' × ' + W + ' ＝ ' + (topW * W) + ' m²；右方面積 ＝ ' + area + ' － ' + (topW * W) + ' ＝ ' + (area - topW * W) + ' m²；y ＝ ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' ＝ ' + rightH + ' 米。',
        { mode: 'fill', trap: '由組合面積反推缺失邊長' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, '一面長方形牆壁長 ' + wallL + ' 米、高 ' + wallH + ' 米，牆上有一道面積 ' + doorA + ' m² 的門和一扇面積 ' + winA + ' m² 的窗（門窗不需油漆）。需要油漆的牆面面積是多少平方米？',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        '油漆面積 ＝ ' + wallL + ' × ' + wallH + ' － ' + doorA + ' － ' + winA + ' ＝ ' + paintA + ' m²。',
        { mode: 'fill', trap: '實際油漆面積須扣減門窗' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '（列式應用題）看附圖是一個 L 形社區活動室的平面圖（單位改作米）。現要在全室鋪設防滑地膠，每平方米收費 ' + rate + ' 元，共須付多少元？',
        cost + ' 元', [(L * W * rate) + ' 元', (2 * (L + W) * rate) + ' 元', ((area + 10) * rate) + ' 元'],
        '活動室面積 ＝ 16 × 12 － (16 － 6) × (12 － 5) ＝ 192 － 70 ＝ 122 平方米；總費用 ＝ 122 × ' + rate + ' ＝ ' + cost + ' 元。',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: '先填補法求面積再乘單價' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '（列式應用題）一塊長 22 米、闊 16 米的長方形農地，開了「2 條直路」和「1 條橫路」，每條路都闊 2 米（把農地分成 6 塊小長方形）。餘下農地的總面積是多少平方米？',
        ans + ' 平方米', [((L - rw) * (W - rw)) + ' 平方米', (L * W - 2 * rw * W - rw * L) + ' 平方米', (L * W) + ' 平方米'],
        '平移合併法：長減去 2 條直路 ＝ 22 － 2 × 2 ＝ 18 米；闊減去 1 條橫路 ＝ 16 － 2 ＝ 14 米；餘下農地 ＝ 18 × 14 ＝ ' + ans + ' 平方米！',
        { mode: 'word', trap: '多條縱橫道路平移合併法' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: '北方', opp: '南方' },
    { key: 'NE', name: '東北方', opp: '西南方' },
    { key: 'E', name: '東方', opp: '西方' },
    { key: 'SE', name: '東南方', opp: '西北方' },
    { key: 'S', name: '南方', opp: '北方' },
    { key: 'SW', name: '西南方', opp: '東北方' },
    { key: 'W', name: '西方', opp: '東方' },
    { key: 'NW', name: '西北方', opp: '東南方' }
  ];
  function genGridMap() {
    var ps = H.pickN(['學校', '圖書館', '體育館', '公園', '港鐵站', '商場', '泳池', '郵局', '涼亭'], 9);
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
      return H.mkQ(1, '看附圖社區地圖，「' + place + '」在「' + m.items.C + '」的哪一個方向？',
        d.name, [d.opp, '北方', '東方'],
        '以' + m.items.C + '為中心點望向' + place + '，位於' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, '看附圖，位於「' + m.items.C + '」的【' + d.name + '】是甚麼地方？',
        m.items[d.key], bads,
        '由' + m.items.C + '向' + d.name + '看，正是' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, '介乎「東」和「南」正中間的方向，在中文裏應稱為甚麼？',
        '東南方', ['南東方', '西南方', '東北方'],
        '中文四偶方向習慣「先東西、後南北」：東北、東南、西北、西南（英文則相反：NE, SE, NW, SW）。', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, '與「' + d.name + '」完全相反的方向是哪一個？',
        d.opp, [d.name, '北方', '西方'],
        '東對西、南對北，故' + d.name + '的相反方向是' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, '在八個主要方向中，由「' + DIR_MAP[idx].name + '」順時針數下一個相鄰方向是甚麼？',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        '按順時針順序：北→東北→東→東南→南→西南→西→西北，下一個是' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, '看附圖，從「' + m.items.C + '」出發前往「' + m.items[d.key] + '」，應向哪一個方向走？',
        d.name, [d.opp, '東北方', '西南方'],
        '由' + m.items.C + '向' + d.name + '直走即達' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, '早上太陽從東方升起，如果' + H.pick(H.NAMES) + '早上背向太陽站立，他正面向哪一個方向？',
        isRise ? '西方' : '西方', ['東方', '南方', '北方'],
        '太陽在東方，背向東方即是面向正相反的西方。', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['北方', '右面', '東方', '西方', '南方', '東北方'],
        ['北方', '左面', '西方', '東方', '南方', '西北方'],
        ['東方', '右面', '南方', '北方', '西方', '東南方'],
        ['南方', '右面', '西方', '東方', '北方', '西南方']
      ]);
      return H.mkQ(1, '當你面向「' + pack[0] + '」時，你的【' + pack[1] + '】是哪一個方向？',
        pack[2], [pack[3], pack[4], pack[5]],
        '按「上北、下南、左西、右東」轉身想像：面向' + pack[0] + '時，' + pack[1] + '是' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, '介乎「西」和「北」正中間的方向是哪一個？',
        '西北方', ['北西方', '東北方', '西南方'],
        '介乎西與北之間的方向稱為西北方。', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, '看附圖，「' + m.items.NW + '」在「' + m.items.SW + '」的哪一個方向？',
        '北方', ['南方', '西北方', '西南方'],
        m.items.NW + '和' + m.items.SW + '在同一豎列，' + m.items.NW + '在正上方，故在北方！',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, '看附圖，「' + m.items.NE + '」在「' + m.items.NW + '」的哪一個方向？',
        '東方', ['西方', '東北方', '西北方'],
        m.items.NE + '與' + m.items.NW + '在同一橫排，' + m.items.NE + '在正右方，故在東方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, '看附圖，從「' + m.items.NW + '」斜向走到「' + m.items.SE + '」，是向哪一個方向行走？',
        '東南方', ['西北方', '東北方', '西南方'],
        '由左上角（西北）斜向右下角（東南）行走，方向是東南方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, '看附圖，「' + m.items.N + '」在「' + m.items.W + '」的哪一個方向？（小心：中心點是「' + m.items.W + '」！）',
        '東北方', ['西北方', '北方', '西南方'],
        '把觀測點放在「' + m.items.W + '」，向右上角望見「' + m.items.N + '」，故在東北方（切勿誤以為以' + m.items.C + '作中心！）。',
        { mode: 'mc', svg: m.svg, trap: '非中央參考點（以「在」字後地點為中心）' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + '在' + pl[1] + '的「' + d.name + '」。那麼，' + pl[1] + '在' + pl[0] + '的哪一個方向？',
        d.opp, [d.name, '北方', '東方'],
        '互逆方位定律：主客對調後方向必完全相反，' + d.name + '的相反是' + d.opp + '。',
        { mode: 'mc', trap: '互逆方位忘記取相反方向' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, '看附圖，哪一個地方在「' + m.items.E + '」的【西南方】？',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        '以「' + m.items.E + '」為中心向左下角（西南方）望去，剛好是「' + m.items.S + '」（不是整張圖的左下角 ' + m.items.SW + '！）。',
        { mode: 'mc', svg: m.svg, trap: '誤將整圖角落當作某點的西南方' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, '看附圖，小朗由「' + m.items.SW + '」出發，先走到「' + m.items.C + '」，再走到「' + m.items.N + '」。他這兩段路依次向甚麼方向走？',
        '先向東北方，再向北方', ['先向西南方，再向北方', '先向東方，再向北方', '先向東北方，再向南方'],
        '由' + m.items.SW + '斜右上到' + m.items.C + '是東北方，再向上到' + m.items.N + '是北方。',
        { mode: 'mc', svg: m.svg, trap: '多段路線方向組合' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, '在一張特殊地圖上，方向標顯示「北方」指向紙面的【左方】。那麼紙面的【上方】是哪一個方向？',
        '東方', ['西方', '南方', '北方'],
        '把紙面轉至北方朝上，或按順時針「北→東→南→西」推算：北在左 → 東必在上 → 南在右 → 西在下！',
        { mode: 'mc', trap: '非上北地圖順時針推算' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, '傍晚時太陽在西方快要下山，操場上旗杆的影子會指向哪一個方向？',
        '東方', ['西方', '北方', '南方'],
        '陽光由西方照來，物體的影子必定投射在相反方向——東方！',
        { mode: 'mc', trap: '影子方向與光源相反' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '（推理題）已知：' + pl[0] + '在' + pl[1] + '的正北方 100 米處，' + pl[2] + '在' + pl[1] + '的正東方 100 米處。請問' + pl[2] + '在' + pl[0] + '的哪一個方向？',
        '東南方', ['東北方', '西北方', '西南方'],
        '畫草圖：' + pl[1] + '在左下直角位，' + pl[0] + '在上（北），' + pl[2] + '在右（東）。從' + pl[0] + '望向' + pl[2] + '是右下方，即東南方！',
        { mode: 'mc', trap: '三點直角座標方位推理' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '（應用題）看附圖，小明從「' + m.items.SE + '」出發，先向北方走 1 格，再向西北方走 1 格，最後向南方走 1 格。他最後到達甚麼地方？',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        '逐格追蹤：' + m.items.SE + ' →（向北）' + m.items.E + ' →（向西北）' + m.items.N + ' →（向南）' + m.items.C + '！',
        { mode: 'mc', svg: m.svg, trap: '三步連續移動定位' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, '看附圖的菱形，以下哪一項是菱形「必定」具備的特性？',
        '四條邊的長度全部相等，且兩組對邊互相平行',
        ['四個角必定都是直角', '只有一組對邊平行', '四條邊長度兩兩不同'],
        '菱形四條邊全部相等、兩組對邊平行、對角相等；但四個角不一定是直角（只有正方形四邊相等且四角皆直角）。',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, '看附圖，一個菱形的其中一條邊長 ' + s + ' cm，它的周界是多少 cm？',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        '菱形四條邊長度相等，周界 ＝ ' + s + ' × 4 ＝ ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, '一個菱形風箏的周界是 ' + p + ' 厘米，它的每條邊長是多少厘米？',
        s + ' 厘米', [(p / 2) + ' 厘米', (p - 4) + ' 厘米', (s + 2) + ' 厘米'],
        '菱形四邊相等，邊長 ＝ ' + p + ' ÷ 4 ＝ ' + s + ' 厘米。', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', '菱形', '梯形', '長方形', '正方形'],
        ['trap', '梯形', '平行四邊形', '菱形', '正方形'],
        ['para', '平行四邊形', '梯形', '正方形', '長方形']
      ]);
      return H.mkQ(1, '觀察附圖的幾何特徵，這最可能是哪一種四邊形？',
        pack[1], [pack[2], pack[3], pack[4]],
        '按平行對邊組數與四邊是否相等判斷，附圖為' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, '正方形和一般菱形有甚麼「相同」的地方？',
        '四條邊都相等，且有兩組對邊平行',
        ['四個角都一定是直角', '都只有 1 條對稱軸', '都只有一組對邊平行'],
        '兩者同樣四邊相等且兩組對邊平行；不同在於正方形四角必為直角，一般菱形則有兩鈍角和兩銳角。', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, '按照香港小學數學四邊形分類定義，下列哪一句是「正確」的？',
        '所有正方形都屬於菱形',
        ['正方形不屬於菱形', '所有菱形都是正方形', '所有平行四邊形都是菱形'],
        '菱形定義為「四條邊相等的四邊形」，正方形四邊相等，故所有正方形都是特殊的菱形！', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, '按照香港小學數學定義，菱形屬於下列哪一個四邊形大家族？',
        '平行四邊形', ['長方形', '梯形', '正方形'],
        '菱形具有「兩組對邊平行」的特徵，因此所有菱形都屬於平行四邊形！', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, '為甚麼平行四邊形「不屬於」梯形？',
        '因為梯形只有一組對邊平行，而平行四邊形有兩組對邊平行',
        ['因為平行四邊形沒有直角', '因為梯形的四條邊都不相等', '因為平行四邊形的對邊不相等'],
        '香港小學數學採用嚴格定義：梯形「只有」一組對邊平行；平行四邊形有兩組對邊平行，兩者互不包含。', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, '在一個四個角都不是直角的菱形中，它的四個內角包含甚麼類型的角？',
        '兩個銳角和兩個鈍角（且對角相等）',
        ['三個銳角和一個鈍角', '兩個直角和兩個銳角', '四個都是鈍角'],
        '一般菱形對角相等、鄰角互補，必包含一對相等的銳角和一對相等的鈍角。', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, '鷂形（箏形）有兩組「鄰邊」相等，它與菱形最大的分別是甚麼？',
        '菱形四條邊全相等且對邊平行，一般鷂形四條邊不全相等且對邊不平行',
        ['鷂形有兩組對邊平行', '菱形沒有任何相等的邊', '鷂形一定是長方形'],
        '鷂形只有兩組鄰邊分別相等，一般沒有平行對邊；菱形則四邊皆相等且兩組對邊平行。', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, '畫出菱形的兩條對角線，這兩條對角線相交時有甚麼特別性質？',
        '互相垂直且互相平分', ['長度必定完全相等', '互相平行不會相交', '永遠不會相交於中心'],
        '菱形對角線必定「互相垂直（90°）」並互相平分（但長度一般不相等，只有正方形才相等）。', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, '用 4 枝長度完全相同的飲管首尾相連，可圍成下列哪兩種四邊形？',
        '正方形或菱形', ['長方形或梯形', '一般平行四邊形或梯形', '梯形或鷂形'],
        '四條邊相等必為菱形；若四角調成直角則成正方形！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, '一個四邊形同時屬於「長方形」又屬於「菱形」，它一定是甚麼圖形？',
        '正方形', ['一般平行四邊形', '梯形', '鷂形'],
        '長方形（四角皆直角）∩ 菱形（四邊皆相等）＝ 正方形！這是香港名校溫氏圖必考題。',
        { mode: 'mc', trap: '長方形與菱形交集為正方形' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, '在「正方形、長方形、菱形、梯形、鷂形」五種圖形中，哪些「必定屬於」平行四邊形？（全對才給分）',
        '正方形、長方形、菱形',
        ['只有正方形和長方形', '正方形、長方形、菱形、梯形', '長方形、菱形、鷂形'],
        '正方形、長方形、菱形都具備「兩組對邊平行」，故全部屬於平行四邊形；梯形只有一組，鷂形一般沒有。',
        { mode: 'mc', trap: '四邊形集合包含多項分類' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, '判斷以下說法是否正確：「四條邊長度都相等的四邊形，一定是正方形。」',
        '錯誤，它也可以是一般菱形（沒有直角）',
        ['正確，只有正方形四邊相等', '錯誤，它一定是梯形', '正確，四邊相等四角必為直角'],
        '四邊相等只保證它是「菱形」，必須同時有「四個直角」才一定是正方形！',
        { mode: 'mc', trap: '漏掉直角條件誤判正方形' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, '把一個用飲管砌成的「正方形」活動框架輕輕推斜（內角不再是 90°），它會變成哪一種四邊形？',
        '菱形', ['長方形', '梯形', '鷂形'],
        '推斜後四條邊長度仍然相等且兩組對邊平行，但不再有直角，故變成「菱形」（留意：長方形推斜才變一般平行四邊形！）。',
        { mode: 'mc', trap: '正方形推斜變菱形（非長方形）' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, '把兩個完全相同的「等邊三角形」沿一條邊拼在一起，拼成的大四邊形一定是甚麼圖形？',
        '菱形', ['正方形', '梯形', '長方形'],
        '外圍 4 條邊都等於等邊三角形的邊長（四邊相等），且內角為 60° 與 120°，故必定是菱形！',
        { mode: 'mc', trap: '雙等邊三角形拼成菱形' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, '如果一個平行四邊形其中「有一個角是直角」，那麼它的另外三個角會是怎樣？',
        '另外三個角也必定全是直角（成為長方形或正方形）',
        ['只會有一個直角和三個鈍角', '會有兩個直角和兩個銳角', '無法確定'],
        '平行四邊形對角相等、鄰角相加等於 180°，只要有一個 90°，其餘三角必然全為 90°！',
        { mode: 'mc', trap: '平行四邊形有一角 90° 必全為直角' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '（列式應用題）把一條剛好圍成邊長 ' + s + ' cm 菱形的鐵線拆開，改圍成一個長 ' + L + ' cm 的長方形，這個長方形的闊是多少 cm？',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        '鐵線總長 ＝ 菱形周界 ＝ ' + s + ' × 4 ＝ ' + p + ' cm；長方形闊 ＝ ' + p + ' ÷ 2 － ' + L + ' ＝ ' + W + ' cm。',
        { mode: 'word', trap: '菱形四邊相等轉化周界反推長方形闊' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '（高階推理）猜一個四邊形：① 它有兩組對邊平行；② 它的四條邊長度相等；③ 它剛好只有 2 條對稱軸。這是哪一種四邊形？',
        '（非正方形的）菱形', ['正方形', '長方形', '梯形'],
        '正方形有 4 條對稱軸不合條件③；長方形四邊不相等不合條件②；只有一般菱形同時滿足三項！',
        { mode: 'mc', trap: '用對稱軸數量排除正方形' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, '把一張正方形紙沿其中一條對角線剪開，會得到兩個甚麼圖形？',
        '兩個等腰直角三角形', ['兩個等邊三角形', '兩個長方形', '兩個平行四邊形'],
        '正方形鄰邊相等且夾直角，沿對角線剪開必得兩個完全相同的等腰直角三角形。', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, '把一張長方形紙（長不等於闊）沿對角線剪一刀，會得到兩個甚麼圖形？',
        '兩個相同的直角三角形', ['兩個等腰直角三角形', '兩個等邊三角形', '兩個梯形'],
        '長方形有直角但長闊不等，故沿對角線剪開得到兩個全等的非等腰直角三角形。', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, '用兩個完全相同的「等腰直角三角形」拼砌，【不可能】拼出下列哪一個圖形？',
        '梯形', ['正方形', '大等腰直角三角形', '平行四邊形'],
        '斜邊相拼得正方形；直角邊相拼可得大等腰直角三角形或平行四邊形，但兩個無法拼出只有一組平行邊的梯形。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, '把一個平行四邊形沿「高」剪開一刀，得到一個三角形和一個甚麼圖形？',
        '直角梯形', ['正方形', '菱形', '等邊三角形'],
        '沿高（非過兩對角頂點）剪開，左邊切下一個直角三角形，右邊餘下一個直角梯形（若剛好過對角頂點則得兩個直角三角形）。', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, '把一張正方形紙沿對邊中點連線剪一刀，會分成兩個甚麼圖形？',
        '兩個完全相同的長方形', ['兩個正方形', '兩個三角形', '兩個菱形'],
        '寬度減半而長度不變，必得到兩個完全相同、長是闊 2 倍的長方形。', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, '把兩個完全相同的「梯形」倒轉拼合，必定可以拼成一個甚麼四邊形？',
        '平行四邊形', ['正方形', '菱形', '五邊形'],
        '兩個全等梯形顛倒拼合必得一個平行四邊形（若為直角梯形更可拼成長方形）。', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, '把一個「正六邊形」從中心點連向 6 個頂點分割，會分成多少個完全相同的等邊三角形？',
        '6 個', ['3 個', '4 個', '8 個'],
        '正六邊形由中心分出 6 個全等的等邊三角形（每個圓心角 360° ÷ 6 ＝ 60°）。', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, '把一個大正方形剪成若干個「大小完全相同」的小正方形，最少要剪成多少個？',
        '4 個', ['2 個', '3 個', '6 個'],
        '2 × 2 ＝ 4 個相同小正方形（2 個或 3 個無法拼成正方形！）。', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, '把兩個完全相同的「直角梯形」沿斜腰倒轉拼合，必定可以拼成一個甚麼圖形？',
        '長方形（或正方形）', ['菱形', '三角形', '五邊形'],
        '直角梯形原本已有兩個直角，斜腰對接後四角全為直角，必拼成長方形（特殊時為正方形）。', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, '把一個菱形沿著「兩條對角線」剪開，會得到多少個、甚麼類型的三角形？',
        '4 個完全相同的直角三角形', ['4 個等邊三角形', '2 個等腰三角形', '4 個鈍角三角形'],
        '菱形對角線互相垂直且平分，因此剪開必得 4 個全等的直角三角形！', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, '把一個三角形沿平行於底邊的直線剪一刀，會分成一個小三角形和一個甚麼圖形？',
        '梯形', ['平行四邊形', '長方形', '菱形'],
        '切線平行於底邊，下方四邊形只有一組對邊平行，故為梯形！', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, '一套傳統中國「七巧板」內包含哪幾種平面圖形？',
        '5 個等腰直角三角形、1 個正方形和 1 個平行四邊形',
        ['4 個三角形、2 個正方形和 1 個梯形', '5 個等邊三角形、1 個長方形和 1 個菱形', '6 個三角形和 1 個正方形'],
        '七巧板共 7 塊：2 大、1 中、2 小等腰直角三角形 ＋ 1 正方形 ＋ 1 平行四邊形。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, '把一張三角形紙沿直線「剪去一個角」，餘下的紙片最多會有多少條邊（是甚麼多邊形）？',
        '四邊形（4 條邊）', ['三角形（3 條邊）', '五邊形（5 條邊）', '六邊形（6 條邊）'],
        '剪去一角會令原本 1 個頂點變成 2 個新頂點，所以 3 邊變 4 邊（四邊形）；若切線過對面頂點則仍是三角形。',
        { mode: 'mc', trap: '剪去一角反而多出一條邊' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, '把一張長方形紙沿直線「剪一刀」切去其中一個角，餘下部分最多可變成多少邊形？',
        '五邊形', ['三角形', '四邊形', '六邊形'],
        '在鄰邊中間剪去一角，4 個角減 1 個再加 2 個 ＝ 5 個角（五邊形）！依切法不同可得三、四或五邊形。',
        { mode: 'mc', trap: '長方形剪一刀最多成五邊形' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, '最少需要多少個完全相同的「等邊三角形」，才可以無重疊地拼成一個【梯形】？',
        '3 個', ['2 個', '4 個', '6 個'],
        '2 個等邊三角形拼出的是「菱形」（兩組平行邊）；必須用 3 個（正、倒、正並排）才拼出只有一組平行邊的等腰梯形！',
        { mode: 'mc', trap: '2 個拼成菱形而非梯形，需 3 個' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, '要把兩個完全相同的長方形拼成一個正方形，如果每個長方形的闊是 ' + w + ' cm，那麼每個長方形的長必須是多少 cm？',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        '兩條闊並排後成為新正方形的邊長（2 × ' + w + ' ＝ ' + (2 * w) + ' cm），故原本的長必須剛好是闊的 2 倍！',
        { mode: 'fill', trap: '兩長方形拼正方形必滿足長＝2×闊' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, '有一張長 18 cm、闊 12 cm 的長方形紙，每次都在餘下的紙張上剪出一個「最大的正方形」，直至整張紙完全剪完為止。一共可剪出多少個正方形？',
        '3 個', ['2 個', '4 個', '6 個'],
        '第 1 次剪出 1 個 12×12（餘 12×6）；第 2、3 次把 12×6 剛好剪成 2 個 6×6，合共 1 ＋ 2 ＝ 3 個正方形！',
        { mode: 'fill', trap: '連續剪最大正方形逐步追蹤' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, '把一個「任意形狀」的梯形沿一條對角線剪一刀，一定會分成兩個甚麼圖形？',
        '兩個三角形（面積一般不相等）', ['兩個完全相同的三角形', '一個三角形和一個平行四邊形', '兩個小梯形'],
        '梯形上下底不等長，沿對角線分出的兩個三角形雖等高但底不等，故是兩個面積不相等的三角形！',
        { mode: 'mc', trap: '誤以為梯形對角線平分兩全等三角形' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '（思考題）用 4 個完全相同的長方形（各長 ' + L + ' cm、闊 ' + W + ' cm）以風車形首尾相接，圍成一個邊長為 (' + L + ' ＋ ' + W + ') cm 的大正方形，中間剛好圍出一個空心小正方形。這個小正方形的面積是多少 cm²？',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        '中間空心小正方形邊長 ＝ 長 － 闊 ＝ ' + L + ' － ' + W + ' ＝ ' + holeS + ' cm，面積 ＝ ' + holeS + ' × ' + holeS + ' ＝ ' + holeA + ' cm²（亦可用 ' + bigS + '² － 4×' + L + '×' + W + ' 驗算）。',
        { mode: 'word', trap: '風車拼圖中間空心邊長為長減闊' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '（思考題）用 12 塊邊長 1 cm 的小正方形拼成一個完整的大長方形（全部用完），哪一種拼法得出的「周界最短」？該最短周界是多少 cm？',
        '3 cm × 4 cm，周界 14 cm', ['2 cm × 6 cm，周界 16 cm', '1 cm × 12 cm，周界 26 cm', '3 cm × 4 cm，周界 12 cm'],
        '12 ＝ 1×12（周界 26）＝ 2×6（周界 16）＝ 3×4（周界 14）；形狀越接近正方形，周界越短！',
        { mode: 'mc', trap: '等面積拼圖長闊越接近周界越短' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附圖的正方形，它共有多少條對稱軸？',
        '4 條', ['2 條', '1 條', '8 條'],
        '正方形有水平、垂直及兩條對角線，共 4 條對稱軸。',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附圖的長方形（長不等於闊），它共有多少條對稱軸？',
        '2 條', ['4 條', '1 條', '0 條'],
        '長方形只有水平與垂直 2 條中線對稱軸（對角線摺起來並不重合！）。',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附圖的等邊三角形，它共有多少條對稱軸？',
        '3 條', ['1 條', '2 條', '6 條'],
        '等邊三角形三條高皆為對稱軸，共 3 條。',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附圖的一般等腰三角形（非等邊），它共有多少條對稱軸？',
        '1 條', ['2 條', '3 條', '0 條'],
        '只有經過頂角垂到底邊中點的那 1 條直線是對稱軸。',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附圖的一般菱形（非正方形），它共有多少條對稱軸？',
        '2 條', ['4 條', '1 條', '0 條'],
        '菱形的 2 條對角線就是它的 2 條對稱軸。',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附圖的正五邊形，它共有多少條對稱軸？',
        '5 條', ['1 條', '2 條', '10 條'],
        '正 n 邊形必有 n 條對稱軸，故正五邊形有 5 條。',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附圖的正六邊形，它共有多少條對稱軸？',
        '6 條', ['3 條', '2 條', '12 條'],
        '正六邊形有 3 條對頂點連線 ＋ 3 條對邊中點連線 ＝ 6 條對稱軸。',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, '一個圓形共有多少條對稱軸？',
        '無限多條', ['1 條', '2 條', '4 條'],
        '任何經過圓心的直線（直徑所在直線）都是圓形的對稱軸，故有無限多條！', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, '下列哪一個大寫英文字母是「軸對稱圖形」？（按標準印刷體判斷）',
        good, ['F', 'N', 'Z'],
        '字母 ' + good + ' 沿垂直中線對摺可完全重合；F、N、Z 都沒有對稱軸（N、Z 只有旋轉對稱）。', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', '天', '大', '日']);
      return H.mkQ(1, '下列哪一個中文字（按對稱方體印刷）是軸對稱圖形？',
        good, ['水', '心', '少'],
        '「' + good + '」沿垂直中線對摺左右完全重合，屬軸對稱字體。', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, '一個「半圓形」共有多少條對稱軸？',
        '1 條', ['2 條', '0 條', '無限多條'],
        '只有垂直平分直徑的那 1 條中線是半圓形的對稱軸（切勿誤當圓形答無限多條！）。', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, '一個「等腰梯形」共有多少條對稱軸？',
        '1 條', ['2 條', '0 條', '4 條'],
        '等腰梯形只有連接上底中點與下底中點的那 1 條垂直對稱軸。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, '看附圖的一般平行四邊形（四邊不全相等、無直角），它共有多少條對稱軸？（極高頻陷阱！）',
        '0 條（它不是軸對稱圖形）', ['2 條', '1 條', '4 條'],
        '把一般平行四邊形沿任何直線對摺都不能完全重合！它有 0 條對稱軸（切勿與旋轉對稱或長方形混淆！）。',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: '平行四邊形誤以為有 2 條對稱軸' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, '小明說：「長方形的對角線把長方形平分成兩個一樣的三角形，所以對角線也是長方形的對稱軸。」他的說法正確嗎？',
        '錯誤，沿對角線對摺後兩個三角形不會完全重合',
        ['正確，因為兩邊面積相等', '正確，長方形共有 4 條對稱軸', '錯誤，長方形只有 1 條對稱軸'],
        '面積相等不代表對摺重合！長方形沿對角線對摺後頂點會錯開，故對角線「不是」對稱軸（正方形才是）。',
        { mode: 'mc', trap: '誤將長方形對角線當作對稱軸' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, '在標準印刷大寫英文字母中，下列哪一個字母同時具有水平和垂直「2 條」對稱軸？',
        good, ['A', 'E', 'S'],
        '字母 ' + good + ' 上下對摺、左右對摺都能完全重合（2 條對稱軸）；A、E 只有 1 條，S 有 0 條！',
        { mode: 'mc', trap: 'S/N/Z 容易誤判為軸對稱' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, '把一張正方形紙「對摺 1 次」後，在摺痕邊上剪去一個半圓形，再把紙張完全展開，中間會出現一個甚麼形狀的洞？',
        '圓形', ['半圓形', '正方形', '三角形'],
        '對摺 1 次展開後，兩個半圓沿摺痕對稱拼合，必成一個完整的圓形！',
        { mode: 'mc', trap: '對摺剪紙展開對稱還原' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, '把「一般平行四邊形、正方形、等腰梯形、長方形」按對稱軸數量由【多至小】排列（全對才給分）：',
        '正方形 ＞ 長方形 ＞ 等腰梯形 ＞ 一般平行四邊形',
        ['正方形 ＞ 長方形 ＞ 一般平行四邊形 ＞ 等腰梯形',
         '正方形 ＞ 等腰梯形 ＞ 長方形 ＞ 一般平行四邊形',
         '長方形 ＞ 正方形 ＞ 等腰梯形 ＞ 一般平行四邊形'],
        '對稱軸數依次為：正方形（4）＞ 長方形（2）＞ 等腰梯形（1）＞ 一般平行四邊形（0）。',
        { mode: 'mc', trap: '四邊形對稱軸數排序（平行四邊形為 0）' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, '在軸對稱圖形中，點 A 與點 B 是一對對稱點。如果點 A 到對稱軸的垂直距離是 ' + d + ' cm，那麼點 A 和點 B 之間的距離是多少 cm？',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        '兩對稱點在對稱軸兩側且到軸距離相等，故 AB 距離 ＝ ' + d + ' ＋ ' + d + ' ＝ ' + (2 * d) + ' cm！',
        { mode: 'fill', trap: '對稱點間距為到軸距離的 2 倍' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '（思考題）把一張正方形紙先左右對摺，再上下對摺（共對摺兩次），然後在「沒有摺痕的角」剪去一個小三角形。把紙完全展開後，紙上會有甚麼變化？',
        '四個外角各缺了一個小三角形（變成八邊形）',
        ['正中央出現一個菱形空洞', '只有兩個角缺了三角形', '正中央出現四個小洞'],
        '沒有摺痕的角對應展開後大正方形的「四個外角」，故四個角同時被剪去；若剪在「兩條摺痕交點（中心角）」才會在正中央形成一個菱形洞！',
        { mode: 'mc', trap: '二次對摺剪外角 vs 剪中心角' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '（應用題）一個軸對稱六邊形被垂直對稱軸平分成左右兩半。已知左半邊外圍（不包括對稱軸本身）的三條邊長分別是 ' + top + ' cm、' + side + ' cm 和 ' + bot + ' cm。整個完整軸對稱圖形的周界是多少 cm？',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        '左右完全對稱，右半邊外圍總長與左半邊相等：(' + top + ' ＋ ' + side + ' ＋ ' + bot + ') × 2 ＝ ' + halfPerimEdge + ' × 2 ＝ ' + fullP + ' cm。',
        { mode: 'word', trap: '對稱軸本身在內部不算入完整周界' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['故事書', '漫畫書', '科學書', '百科書', '歷史書'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, '本數') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, '根據附圖的棒形圖，圖書館有「' + b.cats[idx] + '」多少本？',
        b.vals[idx] + ' 本', [(b.vals[idx] / 10) + ' 本', (b.vals[idx] + 10) + ' 本', (b.vals[idx] - 10) + ' 本'],
        '縱軸每格代表 10 本，' + b.cats[idx] + '佔 ' + (b.vals[idx] / 10) + ' 格 ＝ ' + b.vals[idx] + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, '根據附圖的棒形圖，縱軸每 1 格代表 50 本，「' + b.cats[idx] + '」有多少本？',
        b.vals[idx] + ' 本', [(b.vals[idx] / 50) + ' 本', (b.vals[idx] + 50) + ' 本', (b.vals[idx] / 5) + ' 本'],
        b.cats[idx] + '對準縱軸 ' + b.vals[idx] + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, '根據附圖的棒形圖，「' + b.cats[idx] + '」有多少本？',
        b.vals[idx] + ' 本', [(b.vals[idx] / 100) + ' 本', (b.vals[idx] / 10) + ' 本', (b.vals[idx] + 100) + ' 本'],
        '縱軸每 1 格代表 100 本，故為 ' + b.vals[idx] + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, '觀察附圖的棒形圖，縱軸每「1 大格」代表多少本？',
        step + ' 本', [(step * 2) + ' 本', (step / 2) + ' 本', (step * 5) + ' 本'],
        '看縱軸由 0 至第一條格線刻度是 ' + step + '，故每格代表 ' + step + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, '根據附圖，數量【最多】和【最少】的圖書相差多少本？',
        diff + ' 本', [(mx + mn) + ' 本', mx + ' 本', (diff / step) + ' 本'],
        '最多 ' + mx + ' 本 － 最少 ' + mn + ' 本 ＝ ' + diff + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, '根據附圖，這四種圖書【合共】有多少本？',
        sum + ' 本', [(sum - b.vals[0]) + ' 本', (sum + step) + ' 本', (sum / step) + ' 本'],
        '總數 ＝ ' + b.vals.join(' ＋ ') + ' ＝ ' + sum + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, '製作「一格代表 10」的棒形圖前，把數據「' + n + '」以四捨五入法取近似值至【十位】，結果是多少？',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        '看個位數字四捨五入至十位：' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, '製作「一格代表 100」的棒形圖前，把數據「' + n + '」四捨五入至【百位】，結果是多少？',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        '看十位數字（滿 5 進 1，不足 5 捨去）：' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, '在一幅「一格代表 ' + step + ' 人」的棒形圖中，要表示 ' + val + ' 人，柱條應該畫多少格高？',
        grids + ' 格', [(grids * 2) + ' 格', (grids + 1) + ' 格', (val / 10) + ' 格'],
        val + ' ÷ ' + step + ' ＝ ' + grids + ' 格。', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, '根據附圖，「' + b.cats[0] + '」和「' + b.cats[2] + '」合共有多少本？',
        sum + ' 本', [Math.abs(b.vals[0] - b.vals[2]) + ' 本', (sum + 50) + ' 本', (b.vals[1] + b.vals[3]) + ' 本'],
        b.vals[0] + ' ＋ ' + b.vals[2] + ' ＝ ' + sum + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, '如果四項統計數據分別是 280、420、590 和 710，而棒形圖縱軸只有 8 格高，選用哪一個刻度最合適？',
        '一格代表 100', ['一格代表 10', '一格代表 20', '一格代表 50'],
        '最大數據 710，8 格最高須容納至少 800：8 × 100 ＝ 800（一格代表 50 最多只到 400 不夠畫！）。', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['星期一', '星期二', '星期三', '星期四'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, '根據附圖的參觀人數棒形圖，星期四的參觀人數是星期一的多少倍？',
        '4 倍', ['3 倍', '2 倍', '300 倍'],
        '星期四 400 人 ÷ 星期一 100 人 ＝ 4 倍。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, '人數') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['蘋果', '橙', '雪梨', '提子'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, '根據附圖（縱軸每 1 大格代表 100 個），售出「' + cats[idx] + '」的柱條位於兩條橫線正中央（半格），代表多少個？',
        vals[idx] + ' 個', [(vals[idx] - 45) + ' 個', (vals[idx] + 50) + ' 個', (vals[idx] - 50) + ' 個'],
        '每 1 格代表 100 個，故「半格」代表 50 個（不是 5 個！），' + cats[idx] + '是 ' + vals[idx] + ' 個。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, '個數'), trap: '大刻度半格誤讀作 5 或 0.5' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, '製作「一格代表 50」的棒形圖時，把數據「' + pack[0] + '」湊整至最接近的【五十】，應畫作多少？',
        pack[1], [pack[2], pack[3], pack[4]],
        '比較 ' + pack[0] + ' 與前後兩個 50 的倍數之距離，最接近的是 ' + pack[1] + '。',
        { mode: 'mc', trap: '湊整至五十倍數（非十位／百位）' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, '把數據「' + n + '」以四捨五入法取近似值至【十位】，結果是多少？（小心連續進位！）',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        '個位滿 5 向十位進 1，十位 9 ＋ 1 ＝ 10 須再向百位進 1，得 ' + ans + '！',
        { mode: 'fill', trap: '四捨五入遇 9 連續進位' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['小巴', '巴士', '港鐵', '步行'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, '附圖是學生上學交通工具棒形圖。乘搭「港鐵」的學生佔受訪總人數的幾分之幾？（約至最簡）',
        '2/5', ['1/2', '3/10', '2/3'],
        '總人數 ＝ 50 ＋ 150 ＋ 200 ＋ 100 ＝ 500 人；港鐵 200 人，佔 200/500 ＝ 2/5。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, '人數'), trap: '讀圖後忘記先求總人數再約簡' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['A 班', 'B 班', 'C 班'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, '附圖顯示小四 A、B、C 三班籌款金額，已知小四級 A、B、C、D 四班合共籌得 ' + tot + ' 元。請問圖中漏畫的 D 班籌得多少元？',
        dVal + ' 元', [(tot - v[0] - v[1]) + ' 元', (dVal + 50) + ' 元', (v[0] + v[1] + v[2]) + ' 元'],
        'A、B、C 三班合共 ＝ ' + v.join(' ＋ ') + ' ＝ ' + (v[0] + v[1] + v[2]) + ' 元；D 班 ＝ ' + tot + ' － ' + (v[0] + v[1] + v[2]) + ' ＝ ' + dVal + ' 元。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, '金額(元)'), trap: '反推漏畫棒的數值' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['1 月', '2 月', '3 月', '4 月'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, '根據附圖，銷量【少於 250 件】的月份合共售出多少件？',
        '350 件', ['650 件', '1000 件', '200 件'],
        '少於 250 件的是 1 月（150）和 3 月（200），合共 150 ＋ 200 ＝ 350 件。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, '件數'), trap: '條件篩選後只加符合月份' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['朱古力', '士多啤梨', '抹茶', '雲呢拿'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '（列式應用題）附圖是甜品店一星期售出四款雪糕的杯數，每杯雪糕一律售 ' + price + ' 元。甜品店這星期售出雪糕共收得多少元？',
        tot.toLocaleString('en-US') + ' 元',
        [(250 * price).toLocaleString('en-US') + ' 元', (700 + price) + ' 元', ((700 - 100) * price).toLocaleString('en-US') + ' 元'],
        '總杯數 ＝ 200 ＋ 150 ＋ 100 ＋ 250 ＝ 700 杯；總收入 ＝ 700 × ' + price + ' ＝ ' + tot.toLocaleString('en-US') + ' 元。',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, '杯數'), trap: '大數棒形圖讀數後乘單價' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '（思考題）某校參觀人數以四捨五入法取近似值至【百位】後，在棒形圖上畫成 ' + r + ' 人。原來實際參觀人數「最多」和「最少」分別可能是多少人？',
        '最多 ' + maxOrig + ' 人，最少 ' + minOrig + ' 人',
        ['最多 ' + (r + 50) + ' 人，最少 ' + (r - 50) + ' 人',
         '最多 ' + (r + 40) + ' 人，最少 ' + (r - 40) + ' 人',
         '最多 ' + (r + 49) + ' 人，最少 ' + (r - 49) + ' 人'],
        '四捨五入至百位看十位：最小是 ' + minOrig + '（十位 5 進位成 ' + r + '）；最大是 ' + maxOrig + '（十位 4 捨去成 ' + r + '，不是 ' + (r + 50) + '！）。',
        { mode: 'mc', trap: '四捨五入反推上下限（+49 / -50）' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* LearnMore HK P4 Real-Exam Addon (+123 authentic HK school exam templates, appended at index >= 20) */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS;
  B.P4 = B.P4 || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512；64 × 40 = 2560；512 + 2560 = 3072。 ｜ 評分紅線：答案正確給分。","fill","兩位數乘兩位數進位",null],[1,"70 × 136 = ?","9520",[],"先算 7 × 136 = 952，末尾補 1 個 0，得 9520。 ｜ 評分紅線：漏補 0 得 0 分。","fill","整十數乘三位數末尾補零",null],[2,"運用乘法巧算填空：32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4，4000",[],"把 32 拆成 4 × 8，先計 8 × 125 = 1000，再乘 4 得 4000。 ｜ 評分紅線：每空 1 分。","fill","乘法結合律拆數湊千巧算",null],[1,"子聰每月儲蓄 45 元，他用了一年的全部儲蓄剛好買了一部遙控車，這部遙控車售多少元？","540 元",[],"一年有 12 個月。\n遙控車售價：45 × 12 = 540（元）\n答：這部遙控車售 540 元。 ｜ 評分紅線：橫式、答案與答句齊全。","word","隱藏數量：一年12個月",null],[1,"24 小時營業的便利店平均每小時營業額是 265 元，這間便利店「半日」的營業額共是多少元？","3180 元",[],"一日有 24 小時，半日即 12 小時。\n半日營業額：265 × 12 = 3180（元）\n答：半日的營業額共是 3180 元。 ｜ 評分紅線：誤乘 24（未看清「半日」）全題 0 分。","word","隱藏數量：半日12小時",null],[1,"咖啡店店員每小時工資是 55 元，每天工作 8 小時。店員上月工作了 22 天，共得工資多少元？","9680 元",[],"共得工資：55 × 8 × 22 = 440 × 22 = 9680（元）\n答：共得工資 9680 元。 ｜ 評分紅線：橫式正確給分。","word","三數連乘工資計算",null],[1,"每箱鮮奶有 25 盒，每盒鮮奶有 236 毫升，4 箱鮮奶共有多少毫升？","23600 毫升",[],"共有鮮奶：236 × 25 × 4 = 236 × 100 = 23600（毫升）\n答：4 箱鮮奶共有 23600 毫升。 ｜ 評分紅線：橫式正確給分；先算 25 × 4 = 100 最不易出錯。","word","三數連乘(25×4湊百巧算)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560；756 - 560 = 196；196 ÷ 28 = 7；故商為 27。 ｜ 評分紅線：答案正確給分。","fill","除數為兩位數整除",null],[1,"943 ÷ 26 = ?（寫出商及餘數）","36 … 7",[],"26 × 36 = 936；943 - 936 = 7，故為 36 … 7。 ｜ 評分紅線：商與餘數必須全對。","fill","兩位數除數有餘數",null],[1,"689 ÷ 34 = ?（寫出商及餘數）","20 … 9",[],"34 × 20 = 680，餘 9；十位商 2 後，個位 9 不夠 34 除必須補 0，得 20 … 9。 ｜ 評分紅線：漏寫商的個位 0（寫成 2…9）得 0 分。","fill","三位數除以兩位數商末尾補0",null],[2,"媽媽用 4 張 50 元紙幣買每條售 18 元的毛巾，她「最多」可買毛巾多少條？（列式計算，須寫橫式、步驟、答案及答句）","11 條",[],"最多可買：50 × 4 ÷ 18 = 200 ÷ 18 = 11（條）… 2（元）\n餘下的 2 元不足買多一條。\n答：她最多可買毛巾 11 條。 ｜ 評分紅線：去尾法答案為 11 條；若誤用進一法答 12 條扣答案分。","word","餘數邏輯：去尾法(最多可買)、隱藏總金額(4張50元)",null],[3,"把 490 除以「最大的兩位雙數」，商是 ______。","5",[],"最大的兩位數是 99（單數），故最大的兩位雙數是 98；490 ÷ 98 = 5。 ｜ 評分紅線：誤除以 99 或 90 得 0 分。","fill","隱藏常識：最大兩位雙數=98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"先計除法：864 ÷ 18 = 48；再計減法：520 - 48 = 472。 ｜ 評分紅線：答案正確給分。","fill","先除後減四則順序",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"先計括號：12 × 3 = 36；再計除法：216 ÷ 36 = 6；最後 315 - 6 = 309。 ｜ 評分紅線：若忽略括號寫成 216 ÷ 12 × 3 = 54 得 0 分。","fill","多步括號內乘除再加減",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"括號內：14 × 9 = 126，126 ÷ 21 = 6；175 + 6 - 46 = 135。 ｜ 評分紅線：答案正確給分。","fill","括號連乘除再加減",null],[2,"每盒芒果有 16 個，每盒奇異果有 28 個。姨姨把 1 盒芒果和 2 盒奇異果平均分給 4 個家庭，每個家庭分得水果多少個？（必須用括號列綜合式）","18 個",[],"每個家庭分得：(16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18（個）\n答：每個家庭分得水果 18 個。 ｜ 評分紅線：漏寫括號寫成 16 + 28 × 2 ÷ 4 橫式錯全題 0 分！","word","必須用括號列式、合購再平分",null],[2,"午市飯盒原價每盒售 38 元，欣怡帶的款項剛好可買 3 盒。今天飯盒特價每盒 29 元，欣怡買了 2 盒後，還餘 ______ 元。","56",[],"欣怡原有款項：38 × 3 = 114 元；買 2 盒特價飯盒用去 29 × 2 = 58 元；還餘 114 - 58 = 56 元。 ｜ 評分紅線：答案正確給分。","fill","原價推本金再特價求餘額",null],[2,"弟弟有一罐 320 粒裝的果汁糖，吃掉了 264 粒後，餘下的糖剛好在兩星期內吃完。這兩星期內，他平均每天吃糖 ______ 粒。","4",[],"兩星期有 14 天；餘下 320 - 264 = 56 粒；平均每天吃 56 ÷ 14 = 4 粒。 ｜ 評分紅線：誤除以 2 或 7 得 0 分。","fill","先減餘下再除以兩星期(14天)",null],[3,"已知 2008 年是閏年，那麼「2008、2012、2016、2020、2024」這五年合共有 ______ 天。","1830",[],"這五個年份全都是 4 的倍數（皆為閏年），每年各有 366 天；合共有 366 × 5 = 1830 天。 ｜ 評分紅線：誤以平年 365 乘 5（1825 天）得 0 分。","fill","連續五個閏年總天數陷阱",null],[1,"一套百科全書原價 420 元，書展優惠價售 355 元。哥哥和弟弟以優惠價合資購買一套，平均每人應付 ______ 元 ______ 角。","177，5",[],"原價 420 元為多餘資訊；355 ÷ 2 = 177.5 元，即 177 元 5 角。 ｜ 評分紅線：全對才給分；誤把 0.5 元寫成 50 角得 0 分。","fill","合資買優惠套裝每人付幾元幾角",null],[2,"菜心每公斤售 16 元，白菜每公斤售價是菜心的一半。媽媽買菜心和白菜「各 2 公斤」，她共需付款多少元？","48 元",[],"白菜每公斤 16 ÷ 2 = 8 元；共需付：(16 + 16 ÷ 2) × 2 = 24 × 2 = 48（元）\n答：她共需付款 48 元。 ｜ 評分紅線：漏看「各 2 公斤」只算 1 公斤和答 24 元全題 0 分。","word","各買兩公斤＋單價一半兩步計算",null]],"MATH-P4-03-FACTORS":[[1,"下列哪些數可以被 3 整除？（填寫所有英文字母，全對才給分）\nA. 1245   B. 2468   C. 5070   D. 6214","A、C",[],"A: 1+2+4+5=12（可）；B: 2+4+6+8=20（否）；C: 5+0+7+0=12（可）；D: 6+2+1+4=13（否）。 ｜ 評分紅線：全對才給分。","fill","3的整除性(數字和為3的倍數)、全對才給分",null],[1,"(a) 782 最少要加上 ______，才可被 5 整除；(b) 3067 最少要減去 ______，才可被 10 整除。","(a) 3；(b) 7",[],"(a) 個位 2 加 3 變 5（785）可被 5 整除；(b) 個位減 7 變 0（3060）可被 10 整除。 ｜ 評分紅線：每空 1 分。","fill","最少加上或減去多少可被5/10整除",null],[2,"寫出一個最小而又「能被 5 整除」的四位單數：______","1005",[],"能被 5 整除的個位是 0 或 5；因須為單數，個位必為 5；最小四位數千位為 1、百十位補 0，得 1005。 ｜ 評分紅線：寫 1000（雙數）或 1025 均得 0 分。","fill","最小四位單數且能被5整除",null],[2,"三位數「★52」可以被 3 整除，★ 最大可能是 ______。","8",[],"數字和 ★ + 5 + 2 = ★ + 7 須為 3 的倍數；★ 可為 2、5 或 8，最大是 8（852 ÷ 3 = 284）。 ｜ 評分紅線：只答 2 或 5（非最大）得 0 分。","fill","三位數缺位能被3整除求最大值",null],[3,"四位數「2 □ 4 △」能同時被 2 和 3 整除，填入適當的數字使這個四位數的數值最大：2 ______ 4 ______","2946",[],"要令數值最大，先令百位 □ 取最大數字 9；此時數字和為 2 + 9 + 4 + △ = 15 + △；要同時被 2（偶數）和 3 整除，△ 須為偶數且令 15 + △ 為 3 的倍數，故 △ 可為 0 或 6，取最大 6 得 2946。 ｜ 評分紅線：寫 2848（不能被 3 整除）或 2940（非最大）得 0 分。","fill","同時被2和3整除求最大四位數",null],[2,"可以被 3 整除的最大兩位數和最小兩位數相差 ______。","87",[],"最大能被 3 整除的兩位數是 99，最小兩位數是 12；相差 99 - 12 = 87。 ｜ 評分紅線：誤以 3 為最小兩位數（99 - 3 = 96）得 0 分。","fill","被3整除最大與最小兩位數之差",null],[1,"列舉 24 的所有因數（全對才給分）：______","1，2，3，4，6，8，12，24",[],"配對相乘法：1×24、2×12、3×8、4×6，共 8 個因數。 ｜ 評分紅線：漏寫任何一個因數（尤易漏 1 或 24）全題 0 分。","fill","列舉所有因數防漏寫1與自己、全對才給分",null],[1,"某數的第 7 個倍數是 63，那麼在這個數的所有因數中，最小的是 ______，最大的是 ______。","1，9",[],"這個數是 63 ÷ 7 = 9；任何正整數最小的因數必為 1，最大的因數必為該數本身（即 9）。 ｜ 評分紅線：每空 1 分。","fill","由第k個倍數反推原數及其最小最大因數",null],[1,"列舉 10 至 25 以內的所有質數（全對才給分）：______","11，13，17，19，23",[],"逐一檢驗：11、13、17、19、23 皆只有 1 和自己兩個因數；15=3×5、21=3×7 均為合成數。 ｜ 評分紅線：全對才給分；常誤把 21 當質數。","fill","列舉區間質數防誤把15/21/27當質數、全對才給分",null],[2,"如果 P 是一個質數，下列哪一項描述是「不正確」的？","P 必定是單數",["P 只有兩個因數","1 是 P 的因數","P 的 2 倍是合成數"],"2 是質數，但 2 是雙數（偶數），所以「質數必定是單數」不正確！其餘 A、B、C 均對。 ｜ 評分紅線：選 D 給分。","mc","2是唯一偶數質數(打破「質數必為單數」迷思)",null],[1,"把任意兩個質數相乘，所得的積一定是甚麼數？","合成數",["質數","雙數","單數"],"設兩個質數為 p 和 q，其積 p×q 至少有 1、p、q、p×q（若 p=q 仍有 1、p、p² 共 3 個因數），故必為合成數。 ｜ 評分紅線：選 B 給分。","mc","兩個質數相乘的積必為合成數",null]],"MATH-P4-04-HCFLCM":[[1,"用列舉法找出 18 和 24 的最大公因數（H.C.F.）：\n(a) 18 的所有因數：______；(b) 24 的所有因數：______；(c) 18 和 24 的 H.C.F. 是 ______。","(a) 1, 2, 3, 6, 9, 18；(b) 1, 2, 3, 4, 6, 8, 12, 24；(c) 6",[],"兩者的公因數是 1、2、3、6，其中最大公因數（H.C.F.）是 6。 ｜ 評分紅線：(a)、(b) 全對才給該小題分。","fill","列舉法求HCF",null],[1,"利用短除法，求 24 和 36 的 H.C.F.：______","12",[],"24 和 36 同除以 2 得 12、18；再除以 2 得 6、9；再除以 3 得 2、3（互質）。H.C.F. = 2 × 2 × 3 = 12。 ｜ 評分紅線：答案正確給分；學生常漏除最後公因數 3 而誤答 4。","fill","短除法求HCF",null],[1,"求 12 和 18 的最小公倍數（L.C.M.）：______","36",[],"12 和 18 的 H.C.F. 是 6，餘商為 2 和 3，故 L.C.M. = 6 × 2 × 3 = 36。 ｜ 評分紅線：答案正確給分。","fill","短除法求LCM",null],[1,"已知 45 是 9 的倍數，那麼：(a) 9 和 45 的 H.C.F. 是 ______；(b) 9 和 45 的 L.C.M. 是 ______。","(a) 9；(b) 45",[],"若大數是小數的倍數，則 H.C.F. = 小數 (9)，L.C.M. = 大數 (45)。 ｜ 評分紅線：每空 1 分。","fill","倍數關係兩數的HCF與LCM速算",null],[1,"(a) 8 和 9 的最大公因數是 ______；(b) 8 和 9 的最小公倍數是 ______。","(a) 1；(b) 72",[],"相鄰兩正整數（8 和 9）互質，最大公因數為 1，最小公倍數為兩數之積 8 × 9 = 72。 ｜ 評分紅線：每空 1 分；學生常把互質 HCF 誤填 0。","fill","互質兩數的HCF=1與LCM=積",null],[1,"14 和 9 的第一個公倍數（L.C.M.）是 126，它們的第三個公倍數是 ______。","378",[],"所有公倍數皆是 L.C.M. 的倍數，故第三個公倍數 = 126 × 3 = 378。 ｜ 評分紅線：答案正確給分。","fill","由第1個公倍數求第k個公倍數",null],[2,"A 線巴士每 12 分鐘開出一班，B 線巴士每 15 分鐘開出一班。兩線巴士於上午 8 時正同時開出，它們下一次同時開出是上午 ______ 時 ______ 分。","9 時正（9 時 0 分）",[],"12 和 15 的 L.C.M. 是 60 分鐘（即 1 小時）；上午 8 時加 1 小時 = 上午 9 時正。 ｜ 評分紅線：答案正確給分。","fill","LCM生活應用：巴士同時開出",null],[2,"老師有 30 枝鉛筆和 45 塊擦膠，要把全部文具平均分裝成若干份完全相同的禮物包（沒有剩餘），最多可分裝成 ______ 份禮物包。","15",[],"最多可分份數即 30 和 45 的最大公因數（H.C.F.）= 15 份（每份有 2 枝鉛筆和 3 塊擦膠）。 ｜ 評分紅線：混淆 HCF 與 LCM 誤答 90 得 0 分。","fill","HCF生活應用：剪最大等長繩或最多禮包",null],[3,"兩個數的最大公因數是 6，最小公倍數是 36。已知其中一個數是 12，另一個數是 ______。","18",[],"利用性質「甲數 × 乙數 = H.C.F. × L.C.M.」：6 × 36 = 216，另一個數 = 216 ÷ 12 = 18。驗算：H.C.F.(12,18)=6，L.C.M.(12,18)=36。 ｜ 評分紅線：答案正確給分。","fill","由HCF與LCM及區間反推兩數",null]],"MATH-P4-06-IMPROPER":[[1,"下列哪一個分數「不是」假分數？","7/8",["8/8","19/7","15/6"],"假分數的分子大於或等於分母（故 8/8 也屬假分數）；只有 7/8 的分子小於分母，是真分數。 ｜ 評分紅線：選 C 給分；學生常誤把 8/8 當非假分數而錯選 A。","mc","分子等於分母(7/7)屬假分數",null],[1,"把 12 又 5/8 化為假分數：______","101/8",[],"分子 = 12 × 8 + 5 = 96 + 5 = 101，分母保持 8，得 101/8。 ｜ 評分紅線：答案正確給分。","fill","帶分數化假分數",null],[1,"把 42/8 化為最簡帶分數：______","5 又 1/4",[],"42 ÷ 8 = 5 … 2，即 5 又 2/8，再分子分母同除以 2 約至最簡得 5 又 1/4。 ｜ 評分紅線：未約至最簡（只寫 5 又 2/8）扣分或 0 分（小四起紅線！）。","fill","假分數化帶分數並約至最簡",null],[1,"比較大小，填上「>」、「<」或「=」：(a) 6 ___ 48/8；(b) 13/13 ___ 5/6。","(a) =；(b) >",[],"(a) 48 ÷ 8 = 6，故相等；(b) 13/13 = 1，大於真分數 5/6。 ｜ 評分紅線：每空 1 分。","fill","整數與假分數相等辨識",null],[3,"把 7/8、9/10 和 5/6 由大至小排列（全對才給分）：______ > ______ > ______","9/10 > 7/8 > 5/6",[],"三個分數都只差 1 份便等於 1：9/10 距 1 差 1/10（最小）、7/8 差 1/8、5/6 差 1/6（最大）；距離 1 愈近數值愈大，故 9/10 > 7/8 > 5/6。 ｜ 評分紅線：全對才給分；屬港校高階數感比較題。","fill","異分母巧化同分子或與1比較排序",null]],"MATH-P4-07-EQUIV":[[1,"在括號內填上適當的數：(a) 5/9 = ( ___ )/18 = ( ___ )/54；(b) 7 = ( ___ )/4。","(a) 10，30；(b) 28",[],"(a) 分子分母同乘 2 得 10/18，同乘 6 得 30/54；(b) 7 × 4 = 28，即 28/4。 ｜ 評分紅線：每空 1 分。","fill","連續擴分等值分數、整數化假分數",null],[1,"把 36/48 約至最簡分數：______","3/4",[],"36 和 48 的 H.C.F. 是 12；分子分母同除以 12 得 3/4。 ｜ 評分紅線：未約至最簡（如 6/8 或 9/12）不給分。","fill","約分至最簡分數",null],[2,"把 0.28、1.105 和 1 又 2/10 由大至小排列（全對才給分）：______ > ______ > ______","1 又 2/10 > 1.105 > 0.28",[],"把 1 又 2/10 化為小數 1.2（即 1.200）；比較十分位：1.200 > 1.105 > 0.28。 ｜ 評分紅線：全對才給分；常見失分為誤以為小數位較多的 1.105 較大。","fill","分數與小數混排比較、全對才給分",null],[2,"今年 2 月份有 28 天，其中 1/4 是公眾及學校假期，其餘的日子都要上學。今年 2 月份要上學的日子有 ______ 天。","21",[],"假期日數：28 ÷ 4 = 7 天；上學日數：28 - 7 = 21 天（或上學佔 3/4，28 ÷ 4 × 3 = 21 天）。 ｜ 評分紅線：只答假期 7 天（未看清問「上學日子」）得 0 分。","fill","已知假期佔1/4反求上學日數",null],[3,"右圖是一個 3×3 正方形方格圖（共 9 個相同小方格），其中 3 個完整小方格和 2 個沿對角線分開的半格塗了陰影。陰影部分佔全圖的幾分之幾？","4/9",[],"2 個半格可拼成 1 個完整小方格；陰影總面積 = 3 + 1 = 4 格，佔全圖的 4/9。 ｜ 評分紅線：若誤把半格當完整格數成 5/9 得 0 分。","fill","方格與對角線半格合併求最簡分數",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"如果 4/7 = 8/14 = y/21，那麼 y = ______。","12",[],"分母由 7 乘 3 變為 21，分子 4 亦乘 3 得 y = 12。 ｜ 評分紅線：答案正確給分。","fill","擴分求代數未知數y",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ?（答案必須約至最簡分數）","1 又 1/4",[],"7/16 + 13/16 = 20/16 = 1 又 4/16 = 1 又 1/4。 ｜ 評分紅線：答 20/16 或 1 又 4/16（未約至最簡）扣分。","fill","同分母分數加法化帶分數並約簡",null],[1,"5 又 5/9 + 4 又 7/9 = ?（答案必須約至最簡分數）","10 又 1/3",[],"整數 5+4=9，分數 5/9 + 7/9 = 12/9 = 1 又 3/9 = 1 又 1/3；合計 9 + 1 又 1/3 = 10 又 1/3。 ｜ 評分紅線：答 9 又 12/9 或 10 又 3/9 均未化最簡，扣分。","fill","帶分數相加進位並約簡",null],[1,"8 - 2 又 3/10 = ?","5 又 7/10",[],"把 8 寫成 7 又 10/10；7 - 2 = 5，10/10 - 3/10 = 7/10，得 5 又 7/10。 ｜ 評分紅線：常見錯誤：直接算 8 - 2 = 6 漏借 1 而誤寫 6 又 3/10（0 分）。","fill","整數減帶分數借1",null],[1,"3 又 5/14 + 9/14 - 6/14 = ?（答案必須約至最簡分數）","3 又 4/7",[],"分數部分：5/14 + 9/14 - 6/14 = 8/14 = 4/7；加上整數 3 得 3 又 4/7。 ｜ 評分紅線：未約簡寫 3 又 8/14 扣分。","fill","同分母分數連加減並約至最簡",null],[2,"6 又 1/12 - 2 又 7/12 = ?（答案必須約至最簡分數）","3 又 1/2",[],"1/12 不夠減 7/12，向 6 借 1 化為 5 又 13/12；5 - 2 = 3，13/12 - 7/12 = 6/12 = 1/2，得 3 又 1/2。 ｜ 評分紅線：未約至最簡（寫 3 又 6/12）扣分。","fill","帶分數退位減法借1並約簡",null],[1,"妹妹體重是 34 又 3/8 公斤，姊姊體重是 41 又 3/8 公斤，二人的體重合共多少公斤？（答案約至最簡）","75 又 3/4 公斤",[],"合共重：34 又 3/8 + 41 又 3/8 = 75 又 6/8 = 75 又 3/4（公斤）\n答：二人的體重合共 75 又 3/4 公斤。 ｜ 評分紅線：未約至最簡（75 又 6/8）扣答案分。","word","同分母帶分數加法應用",null],[2,"綠色絲帶長 5 又 3/10 米，橙色絲帶比綠色絲帶短 3 又 7/10 米。這兩條絲帶合共長多少米？（列式計算，答案須約至最簡）","6 又 9/10 米",[],"橙色絲帶長：5 又 3/10 - 3 又 7/10 = 1 又 6/10（米）\n兩條共長：5 又 3/10 + 1 又 6/10 = 6 又 9/10（米）\n答：這兩條絲帶合共長 6 又 9/10 米。 ｜ 評分紅線：常見錯誤：只求出橙色絲帶長度便作結，漏加綠色絲帶！","word","兩步帶分數減加求總長、須約至最簡",null],[2,"工程隊維修一段全長 40 米的道路，上午維修了 18 又 5/8 米，下午維修了 19 又 7/8 米，未完成的部分還餘多少米？（答案須約至最簡）","1 又 1/2 米",[],"未完成部分：40 - (18 又 5/8 + 19 又 7/8) = 40 - 38 又 4/8 = 1 又 4/8 = 1 又 1/2（米）\n答：未完成的部分還餘 1 又 1/2 米。 ｜ 評分紅線：答案未約簡（1 又 4/8）扣分。","word","整數減兩段帶分數和、必須約至最簡",null]],"MATH-P4-09-DEC1":[[1,"每個大正方格代表 1：。\n(a) 用小數表示着色部分：______；(b) 這個小數讀作：______。","(a) 2.06；(b) 二點零六",[],"2 個完整正方形為 2，100 格塗 6 格為 0.06，合起來是 2.06，讀作「二點零六」。 ｜ 評分紅線：誤寫 2.6 得 0 分；小數部分逐位讀出不可讀「零點零六個」。","fill","百格圖表示兩位小數補零讀法",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"在「364.287」這個數中：(a) 數字「8」在 ______ 位；(b) 數字「2」表示的數值是 ______。","(a) 百分；(b) 0.2（或 2/10）",[],"小數點後依次為十分位、百分位、千分位。「8」在百分位；「2」在十分位，數值為 0.2。 ｜ 評分紅線：每空 1 分；(a) 誤寫「百位」得 0 分。","fill","小數數位與數值",null],[1,"用小數表示下列分數：(a) 9/10 = ______；(b) 7 又 5/100 = ______；(c) 3 又 24/1000 = ______。","(a) 0.9；(b) 7.05；(c) 3.024",[],"分母 100 佔兩位小數（5/100 = 0.05）；分母 1000 佔三位小數（24/1000 = 0.024）。 ｜ 評分紅線：每空 1 分；(b) 誤寫 7.5、(c) 誤寫 3.24 均 0 分。","fill","十進分數化小數補零",null],[2,"用小數或整數進行單位換算：(a) 3 米 8 厘米 = ______ 米；(b) 6.07 升 = ______ 毫升；(c) 7 公里 5 米 = ______ 公里。","(a) 3.08；(b) 6070；(c) 7.005",[],"(a) 8 厘米 = 0.08 米，共 3.08 米；(b) 6.07 × 1000 = 6070 毫升；(c) 5 米 = 0.005 公里，共 7.005 公里。 ｜ 評分紅線：每空 1 分；(b) 極易誤寫 6007 或 670、(c) 誤寫 7.05。","fill","複名數轉小數單名數補零",null],[1,"用數字卡「5、0、3」和小數點卡「.」，每張只用一次，組成一個最小的兩位小數：______","0.35",[],"個位可放 0 使整數部分最小，十分位放較小的 3，百分位放 5，得 0.35。 ｜ 評分紅線：寫 3.05 得 0 分（小數個位可放 0！）。","fill","數字卡組最小兩位小數",null],[1,"用四捨五入法取近似值：(a) 把 96 取近似值至十位：______；(b) 把 581 取近似值至百位：______。","(a) 100；(b) 600",[],"(a) 個位 6 ≥ 5 須進位，90 加 10 進位變 100；(b) 十位 8 ≥ 5 進位變 600。 ｜ 評分紅線：每空 1 分。","fill","四捨五入取近似值至十位/百位",null],[2,"下列哪一個數取近似值至「百位」是 35000？","34991",["35711","34063","35528"],"取至百位看十位：A → 35700；B → 34100；C → 35500；D (34991) 十位是 9 進位，百位 9+1=10 再進千位得 35000！ ｜ 評分紅線：選 D 給分。","mc","四捨五入連續進位陷阱(34991→35000)",null],[3,"商店紀錄顯示某貨品售出約 60 件（已用四捨五入法湊整至十位）。實際銷量「最大」和「最小」可能相差多少件？","9 件",["5 件","10 件","11 件"],"湊整至十位得 60 的整數範圍是 55 至 64；最大 64 與最小 55 相差 64 - 55 = 9 件。 ｜ 評分紅線：選 B 給分；極多學生誤把 65 列入範圍而錯答 10 件。","mc","由湊整至十位近似值反推原數上下界",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"把 8 視為 8.00，小數點對齊相加：8.00 + 7.65 = 15.65。 ｜ 評分紅線：誤把 8 對齊百分位寫成 7.73 得 0 分。","fill","整數與小數加法對齊小數點",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20，去掉小數末尾多餘的 0，寫作 14.2。 ｜ 評分紅線：香港小學評分要求去掉小數末尾無意義的 0（除非題目要求取至指定小數位）。","fill","兩位小數相加末尾去零",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22。 ｜ 評分紅線：常見失分為直接落 78 誤答 8.78（0 分）。","fill","整數減兩位小數補零退位",null],[2,"在「15.56」這個數中，兩個「5」所表示的數值相差 ______。","4.5",[],"個位的「5」表示 5，十分位的「5」表示 0.5；兩者相差 5 - 0.5 = 4.5。 ｜ 評分紅線：答案正確給分。","fill","同一數字在不同小數數位之差",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"先加後減避免不夠減：(18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06。 ｜ 評分紅線：答案正確給分。","fill","小數帶符號搬家避負數巧算",null],[3,"如果 20.54 - 15.7 + ▲ = 24.1，那麼 ▲ = ______。","19.26",[],"先計左邊已知部分：20.54 - 15.7 = 4.84；因此 4.84 + ▲ = 24.1，▲ = 24.1 - 4.84 = 19.26。 ｜ 評分紅線：答案正確給分。","fill","小數混合逆推未知數",null],[2,"陳先生踏單車由甲地前往乙地走了 2400 米，再前往丙地走了 2 公里 850 米，他全程共走了 ______ 公里（用小數作答）。","5.25",[],"2400 米 = 2.4 公里；2 公里 850 米 = 2.85 公里；2.4 + 2.85 = 5.25 公里。 ｜ 評分紅線：須按題目要求用小數公里作答（不可漏去末尾 0）。","fill","小數單位連加(2000米+2公里800米)",null]],"MATH-P4-12-AREA1":[[1,"一張 20 元香港紙幣的面積約是 98 ______。","平方厘米",["厘米","米","平方米"],"面積必須用「平方」單位；紙幣尺寸約 14 cm × 7 cm ≈ 98 平方厘米。 ｜ 評分紅線：選 B 給分。","mc","區分長度單位與面積單位",null],[1,"一塊正方形木板的邊長是 8 m，它的面積是多少 m²？","64 m²",["16 m²","32 m²","80 m²"],"正方形面積 = 邊長 × 邊長 = 8 × 8 = 64 m²（32 m 是周界，不是面積）。 ｜ 評分紅線：選 C 給分。","mc","混淆正方形面積與周界(8×8 vs 8×4)",null],[1,"一個面積是 96 cm² 的長方形卡紙，闊是 8 cm，它的長是 ______ cm。","12",[],"長 = 面積 ÷ 闊 = 96 ÷ 8 = 12 cm。 ｜ 評分紅線：答案正確給分。","fill","已知長方形面積與闊反求長",null],[1,"一個長方形草坪長 36 米，闊是長的一半，這個草坪的面積是多少平方米？","648 平方米",[],"闊 = 36 ÷ 2 = 18（米）\n草坪面積：36 × (36 ÷ 2) = 36 × 18 = 648（平方米）\n答：這個草坪的面積是 648 平方米。 ｜ 評分紅線：橫式、單位與答句齊全。","word","闊是長的一半再求面積",null],[1,"細看方格紙上的着色圖形（每小格邊長 1 cm，面積 1 cm²）：圖中共有 11 個完整方格及 4 個半格三角形。着色部分的面積是 ______ cm²。","13",[],"4 個半格拼成 2 個完整方格；總面積 = 11 + 2 = 13 cm²。 ｜ 評分紅線：答案正確給分。","fill","方格紙數格子(2個半格=1格)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"老師把一張大畫紙平均剪成 4 份，每份都是一個邊長 9 cm 的正方形。原來這張大畫紙的面積是多少 cm²？","324 cm²",[],"原來畫紙面積：9 × 9 × 4 = 81 × 4 = 324（cm²）\n答：原來這張大畫紙的面積是 324 cm²。 ｜ 評分紅線：常見失分為只算 9 × 4 = 36（錯算周界）。","word","畫紙平分4個正方形求原畫紙面積",null],[2,"一張長方形地墊長 4 米，闊 200 厘米，這張地墊的面積是 ______ 平方米。","8",[],"先把單位統一成米：200 厘米 = 2 米；面積 = 4 × 2 = 8 平方米。 ｜ 評分紅線：直接算 4 × 200 = 800 得 0 分！","fill","面積單位混用(米與厘米先統一)",null],[2,"用一條長 1 米的鐵線剛好圍成一個正方形，這個正方形的面積是 ______ 平方厘米。","625",[],"1 米 = 100 厘米；正方形邊長 = 100 ÷ 4 = 25 厘米；面積 = 25 × 25 = 625 平方厘米。 ｜ 評分紅線：答案正確給分；雙重陷阱（先化 100 cm、再除以 4 得邊長、最後平方）。","fill","1米繩圍正方形求平方厘米(單位換算＋周界反推面積)",null],[2,"一塊長方形草地的周界是 256 米，闊是 58 米，這塊草地的面積是多少平方米？（列寫橫式、步驟、答案及答句）","4060 平方米",[],"長方形的長 = 256 ÷ 2 - 58 = 128 - 58 = 70（米）\n草地面積：70 × 58 = 4060（平方米）\n答：這塊草地的面積是 4060 平方米。 ｜ 評分紅線：先求長（2分）、再求面積（2分）、單位與答句（2分）。","word","周界反推面積(港校必考王牌題)",null],[2,"從一張長 18 cm、闊 11 cm 的長方形手工紙上，剪出一個「最大」的正方形，餘下部分的面積是 ______ cm²。","77",[],"最大正方形的邊長等於原長方形的闊（11 cm）；餘下部分長 11 cm、闊 18 - 11 = 7 cm，面積 = 11 × 7 = 77 cm²（或 18×11 - 11×11 = 77）。 ｜ 評分紅線：答案正確給分。","fill","從長方形剪出最大正方形求餘下面積",null],[1,"(a) 9 升 34 毫升 = ______ 毫升；(b) 50 厘米 1 毫米 = ______ 毫米。","(a) 9034；(b) 501",[],"(a) 9000 + 34 = 9034 毫升；(b) 50 × 10 + 1 = 501 毫米。 ｜ 評分紅線：每空 1 分。","fill","重溫容量與長度單位換算",null],[1,"航班 HX101 於 `10:20` 離港，航班 HX102 於 `16:55` 離港。兩班航班的離港時間相差 ______ 小時 ______ 分鐘。","6，35",[],"16 時 55 分減去 10 時 20 分 = 6 小時 35 分鐘。 ｜ 評分紅線：全對才給分。","fill","航班離港時間差計算",null],[2,"學校的聖誕及新年假期由 12 月 23 日開始至翌年 1 月 3 日結束（包括首尾兩天），整個假期共有 ______ 天。","12",[],"12 月有 31 天：12 月佔 31 - 23 + 1 = 9 天；1 月佔 3 天；合共 9 + 3 = 12 天。 ｜ 評分紅線：漏加 1（誤算 31 - 23 = 8）或忘記 12 月有 31 天均得 0 分。","fill","跨年假期首尾均計總天數(12月31天)",null]],"MATH-P4-11-PERIM":[[1,"計算下列圖形的周界：\n(a) 邊長 7 cm 的正方形周界是 ______ cm；\n(b) 長 23 m、闊 11 m 的長方形周界是 ______ m。","(a) 28；(b) 68",[],"(a) 7 × 4 = 28 cm；(b) (23 + 11) × 2 = 34 × 2 = 68 m。 ｜ 評分紅線：每空 1 分；(b) 常見錯誤漏乘 2 只寫 34 m。","fill","香港術語「周界」(非周長)",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"一個長方形花圃的周界是 72 米，花圃的長是 22 米，闊是多少米？","14 米",["28 米","36 米","50 米"],"長 + 闊 = 72 ÷ 2 = 36 米；闊 = 36 - 22 = 14 米。 ｜ 評分紅線：選 A 給分；干擾項 D = 72 - 22（忘記除以 2）。","mc","已知長方形周界與長反求闊",null],[2,"計算右面階梯形（所有轉角皆為直角）的周界：。這個圖形的周界是 ______ cm。","84",[],"利用平移法把右上階梯的橫邊向上推、豎邊向右推，剛好補成一個長 24 cm、闊 18 cm 的完整長方形！周界 = (24 + 18) × 2 = 84 cm。 ｜ 評分紅線：答案正確給分；學生常因不知局部短邊長而放棄。","fill","平移法求階梯形周界",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"在一張長 20 cm、闊 14 cm 的長方形紙的頂邊中間，剪去一個闊 6 cm、深 5 cm 的長方形缺口（成凹字形）。餘下圖形的周界是 ______ cm。","78",[],"把缺口底邊（6 cm）向上平移可補回原頂邊，但缺口左右兩條各長 5 cm 的垂直邊無法抵銷，必須額外加上！周界 = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm。 ｜ 評分紅線：極易套用階梯平移法而誤答 68 cm（漏加兩條 5 cm 內邊），得 0 分！","fill","凹槽「U字形」周界不可漏計兩條內深邊",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"把 3 個邊長都是 6 cm 的相同正方形排成一行拼成一個大長方形，這個大長方形的周界是 ______ cm。","48",[],"大長方形長 = 6 × 3 = 18 cm，闊 = 6 cm；周界 = (18 + 6) × 2 = 48 cm（不能用 24 × 3 = 72 cm，因中間 4 條接合邊已藏在內部）。 ｜ 評分紅線：誤用 3 個正方形周界相加答 72 cm 得 0 分。","fill","拼圖周界變化：並排拼成長方形周界減少內邊",null]],"MATH-P4-13-AREA2":[[1,"右圖由一個長 7 cm、闊 5 cm 的長方形和一個邊長 4 cm 的正方形並排拼成（不重疊）。整個圖形的面積是 ______ cm²。","51",[],"長方形面積 = 7 × 5 = 35 cm²；正方形面積 = 4 × 4 = 16 cm²；總面積 = 35 + 16 = 51 cm²。 ｜ 評分紅線：答案正確給分。","fill","分割法求L形複合圖形面積",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"把兩張大小相同的長方形卡紙（每張長 8 cm、闊 2 cm）成直角部分重疊成十字形 。整個圖形所佔的面積是多少 cm²？","28 cm²",["16 cm²","24 cm²","32 cm²"],"兩張卡紙面積和 = 8 × 2 × 2 = 32 cm²；中間重疊部分是一個邊長 2 cm 的正方形（面積 2 × 2 = 4 cm²）；淨佔面積 = 32 - 4 = 28 cm²。 ｜ 評分紅線：選 C 給分；干擾項 D = 32 cm² 專測忘記減去重疊區！","mc","重疊圖形面積須減去重疊正方形",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"一張長 14 cm、闊 10 cm 的長方形相框，中間露出長 8 cm、闊 6 cm 的相片位置 。相框木邊（陰影部分）的面積是 ______ cm²。","92",[],"大長方形面積 = 14 × 10 = 140 cm²；中間空白面積 = 8 × 6 = 48 cm²；陰影面積 = 140 - 48 = 92 cm²。 ｜ 評分紅線：答案正確給分。","fill","大減小求畫框陰影面積",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"按四邊形的包含關係，以下哪一種四邊形是「長方形的一種」？","正方形",["菱形","梯形","一般平行四邊形"],"正方形具備四個直角及對邊相等平行，完全符合長方形的定義，因此正方形是長方形（亦是菱形與平行四邊形）的一種。 ｜ 評分紅線：選 B 給分。","mc","香港集合包容：正方形是長方形的一種",null],[1,"一般平行四邊形和菱形有哪些「相同」的特性？\nI. 兩組對邊長度分別相等  II. 兩組對邊分別平行  III. 四條邊長度全部相等","只有 I 和 II",["只有 I 和 III","只有 II 和 III","I、II 和 III"],"兩者都有兩組對邊平行且相等（I 和 II）；但只有菱形一定四邊全相等（III 不適用於一般平行四邊形）。 ｜ 評分紅線：選 A 給分。","mc","平行四邊形與菱形共同特性(I/II/III選擇)",null],[1,"子樂有 3 枝竹籤，分別長 5 cm、5 cm 和 8 cm。要拼砌出一個平行四邊形，他還需要一枝長 ______ cm 的竹籤。","8",[],"平行四邊形兩組對邊分別相等，已有兩枝 5 cm 和一枝 8 cm，故還欠一枝 8 cm。 ｜ 評分紅線：答案正確給分。","fill","竹籤拼砌平行四邊形欠哪條邊",null],[1,"在 5×5 方格紙上，若四個頂點分別在 (2,4)、(4,2)、(2,0) 和 (0,2)，順次連線組成的圖形是正方形；若改把左右頂點收窄為 (3,2) 和 (1,2)，則會組成一個四邊相等但沒有直角的 ______ 形。","菱",[],"對角線互相垂直平分但長度不相等（縱 4 格、橫 2 格），四條斜邊全部相等且沒有直角，必為菱形。 ｜ 評分紅線：答案正確給分。","fill","釘板／方格紙繪畫菱形(四邊相等無直角)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"浩軒有兩條分別長 5 cm 和 8 cm 的木棒，他必須加上以下哪一條木棒，才可以圍成一個三角形？","8 cm",["3 cm","13 cm","15 cm"],"第三邊必須大於兩邊之差（8 - 5 = 3 cm）且小於兩邊之和（8 + 5 = 13 cm），即介乎 4 cm 至 12 cm 之間，故選 B（8 cm）。 ｜ 評分紅線：選 B 給分；A(3+5=8) 及 C(5+8=13) 剛好壓線，不能圍成三角形。","mc","三角形第三邊長度範圍",null]],"MATH-P4-16-DISSECT":[[2,"把兩個大小完全相同的「等腰直角三角形」沿等長邊拼合，以下哪一種圖形是「不能」拼砌出來的？","梯形",["正方形","平行四邊形","較大的等腰直角三角形"],"沿斜邊拼可得正方形；沿直角邊拼可得較大等腰直角三角形或平行四邊形；但任何拼法都無法只形成一組平行邊的梯形。 ｜ 評分紅線：選 D 給分。","mc","兩個相同等腰直角三角形拼圖(不能拼梯形)",null],[1,"把兩個大小和形狀完全相同的菱形（非正方形）沿其中一條邊貼合，一定可以拼成一個 ______。","平行四邊形",["正方形","長方形","梯形"],"菱形對邊平行且四邊相等，兩個相同菱形並排拼合後上下兩邊仍平行且左右兩邊平行，成平行四邊形。 ｜ 評分紅線：選 C 給分。","mc","兩相同菱形拼合",null],[1,"(a) 用 4 個完全相同的等邊三角形可拼砌出一個 ______ 體；(b) 用 2 個三角形和 3 個長方形可拼砌出一個 ______ 體。","(a) 三角錐；(b) 三角柱",[],"(a) 1 個三角形底面 + 3 個三角形側面 = 三角錐體；(b) 2 個三角形底面 + 3 個長方形側面 = 三角柱體。 ｜ 評分紅線：每空 1 分。","fill","由平面組件反推立體名稱",null],[3,"右圖由 4 個大小相同的等邊三角形拼砌成一個大等邊三角形（上 1 個、下排 3 個：左正、中倒、右正）。在這個圖中，合共可以數出多少個「菱形」？","3",[],"中間倒立的等邊三角形可分別與「上方三角形」、「左下三角形」和「右下三角形」兩兩拼合，共構成 3 個不同朝向的菱形！ ｜ 評分紅線：常漏數斜向菱形而誤答 1 或 2 個（0 分）。","fill","組合圖形防漏數菱形個數",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"下列哪一個平面圖形「不是」軸對稱圖形（即有 0 條對稱軸）？","一般平行四邊形（非長方形亦非菱形）",["長方形","菱形","等腰梯形"],"長方形有 2 條、菱形有 2 條、等腰梯形有 1 條對稱軸；一般平行四邊形無論沿哪條線對摺兩邊都不能完全重合，有 0 條對稱軸！ ｜ 評分紅線：選 D 給分；屬香港小學對稱單元第一號必考陷阱！","mc","一般平行四邊形沒有對稱軸(0條)",null],[1,"填寫以下平面圖形的對稱軸數目：(a) 正方形有 ______ 條；(b) 等邊三角形有 ______ 條；(c) 長方形（非正方形）有 ______ 條。","(a) 4；(b) 3；(c) 2",[],"正方形沿兩對中線及兩對角線共 4 條；等邊三角形 3 條；長方形只有 2 條（沿對角線對摺不會重合！）。 ｜ 評分紅線：每空 1 分；(c) 常被誤答 4 條。","fill","常見多邊形對稱軸數目",null],[1,"以下哪些英文字母是軸對稱圖形？（全對才給分）`A  F  H  M  N  S  T`","A、H、M、T",[],"A、M、T 有 1 條垂直對稱軸；H 有 2 條對稱軸；F、N、S 沒有對稱軸（註：N 和 S 只有旋轉對稱，非軸對稱）。 ｜ 評分紅線：全對才給分；學生常把旋轉對稱的 N、S 誤作軸對稱。","fill","英文字母軸對稱辨識、全對才給分",null]],"MATH-P4-14-COMPASS8":[[1,"如果思琪現在面向「東南方」，那麼她的背向是哪一方？","西北方",["西南方","東北方","西方"],"東對西、南對北，故東南方的相反方向是西北方。 ｜ 評分紅線：選 A 給分。","mc","八方向相反方向對應",null],[1,"子樂原本面向東北方，(a) 他向右轉一個直角後會面向 ______ 方；(b) 若改為向左轉兩個直角，則會面向 ______ 方。","(a) 東南；(b) 西南",[],"順時針八方向：北→東北→東→東南→南→西南→西→西北。每轉 1 個直角跨越 2 格：東北向右轉 90° 到東南；轉 180° 到相反方向西南。 ｜ 評分紅線：每空 1 分。","fill","八方向轉直角(順逆時針90°/180°)",null],[1,"根據動物公園位置圖（上方為北方，3×3 格網：上排「學校、鯊魚館、劇場」｜中排「熊貓館、巴士總站、洗手間」｜下排「小食亭、企鵝館、郵局」）：\n(a) 郵局在巴士總站的 ______ 方；\n(b) 學校在巴士總站的 ______ 方；\n(c) ______ 在巴士總站的西南方。","(a) 東南；(b) 西北；(c) 小食亭",[],"以巴士總站為中心：右下方郵局為東南方；左上方學校為西北方；左下方小食亭為西南方。 ｜ 評分紅線：每空 1 分。","fill","八方向格網相對參照定位",{"kind":"grid_map_8dir","northArrow":"up","grid":[["學校","鯊魚館","劇場"],["熊貓館","巴士總站","洗手間"],["小食亭","企鵝館","郵局"]]}],[2,"在操場 3×3 格網圖中（上方為北方：上排「小食部、花圃、溫室」｜中排「點 A、點 B、點 C」｜下排「入口、點 D、禮堂」）。已知小夏站在「小食部的東南方」，同時也站在「溫室的西南方」。小夏站在哪一點？______","點 B",[],"小食部（左上）的東南方對角線經過「點 B、禮堂」；溫室（右上）的西南方對角線經過「點 B、入口」；兩條線交點為「點 B」。 ｜ 評分紅線：答案正確給分。","fill","雙方向條件求交點位置",{"kind":"grid_map_8dir","northArrow":"up","grid":[["小食部","花圃","溫室"],["點A","點B","點C"],["入口","點D","禮堂"]]}],[2,"細看購物中心平面圖（注意：指北針 N 指向「左上方 45°」！3×3 格網：上排「珠寶店、餐廳、精品店」｜中排「詢問處、中庭、服裝店」｜下排「書店、洗手間、咖啡室」）：\n(a) 珠寶店在中庭的 ______ 方；\n(b) 餐廳在中庭的 ______ 方；\n(c) 服裝店在中庭的 ______ 方。","(a) 北；(b) 東北；(c) 東南",[],"因指北針 N 指左上方：左上=北、上=東北、右上=東、右=東南、右下=南、下=西南、左下=西、左=西北。故珠寶店(左上)在北方、餐廳(正上)在東北方、服裝店(正右)在東南方。 ｜ 評分紅線：每空 1 分；香港小四極經典斜向指北針陷阱！","fill","斜向指北針(N指左上方45°!)八方向重定",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["珠寶店","餐廳","精品店"],["詢問處","中庭","服裝店"],["書店","洗手間","咖啡室"]]}],[2,"在 3×3 社區地圖（上方為北方：上排「郵局、公園、學校」｜中排「書店、廣場、街市」｜下排「診所、車站、銀行」）中：\n(a) 書店在 ______ 的西南方；\n(b) 診所在 ______ 的南方。","(a) 公園；(b) 書店（或郵局）",[],"(a) 「書店在 X 的西南方」即 X 在書店的東北方——書店（中左）的東北方是公園（上中）！\n(b) 診所（下左）在書店（中左）和郵局（上左）的南方。 ｜ 評分紅線：每空 1 分；(a) 常見失分是找了書店的西南方（反方向）！","fill","反向問法：「A 在 ___ 的西南方」",null],[1,"45A 巴士從巴士總站 (0,2) 開出，先駛往東北方的公園 (1,1)，再向東方駛往商場 (2,1)，最後向北方到達泳池 (2,0)。若巴士沿原路「回程」從泳池駛回巴士總站，行駛方向依次是先向 ______ 方，再向 ______ 方，最後向 ______ 方。","南，西，西南",[],"回程每段方向完全相反：北→南、東→西、東北→西南。 ｜ 評分紅線：全對才給分。","fill","巴士行車多段方向描述",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"巴士總站","pos":[0,2]},{"name":"公園","pos":[1,1]},{"name":"商場","pos":[2,1]},{"name":"泳池","pos":[2,0]}]}],[3,"平面圖上沒有印上指北針，但已知點 A 在點 B 的正上方，且題目告知「A 在 B 的東南方」。若點 C 在點 B 的正右方，那麼 C 在 B 的 ______ 方。","西南",[],"若正上方為東南方，順時針轉 90°（正右方）應為東南方的順時針 90°：東南 → 南 → 西南！故點 C 在點 B 的西南方。 ｜ 評分紅線：答案正確給分；高階空間旋轉推理題。","fill","無北針由已知兩點方位反推第三點方位",null]],"MATH-P4-18-BAR2":[[1,"細看「小食部今天售出的小食數量」橫向棒形圖（每格代表 10 份）：三文治 30、香腸 20、雞翼 60、燒賣 70、魚蛋 100。\n(a) 售出雞翼的數量是三文治的 ______ 倍；\n(b) 售出燒賣的數量佔全部小食的 ______（約至最簡分數）。","(a) 2；(b) 1/4",[],"(a) 60 ÷ 30 = 2 倍；(b) 全部共 30+20+60+70+100 = 280 份，燒賣佔 70/280 = 1/4。 ｜ 評分紅線：(b) 未約至最簡（只寫 70/280）扣分。","fill","橫向棒形圖讀數＋分數約簡",{"kind":"bar_chart","orientation":"horizontal","title":"小食部今天售出的小食數量","unitPerGrid":10,"items":[{"label":"三文治","value":30},{"label":"香腸","value":20},{"label":"雞翼","value":60},{"label":"燒賣","value":70},{"label":"魚蛋","value":100}]}],[1,"根據「全校同學最喜愛的學科」棒形圖（每 1 格代表 50 人）：中文 100 人、英文 50 人、數學 150 人、常識 150 人、電腦 250 人。\n(a) 全校參與投票的學生共有 ______ 人；\n(b) 喜愛電腦科的人數是喜愛英文科的 ______ 倍。","(a) 700；(b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 人；(b) 250 ÷ 50 = 5 倍。 ｜ 評分紅線：每空 1 分。","fill","1格代表50人大單位統計",{"kind":"bar_chart","orientation":"vertical","title":"全校同學最喜愛的學科","unitPerGrid":50,"items":[{"label":"中文","value":100},{"label":"英文","value":50},{"label":"數學","value":150},{"label":"常識","value":150},{"label":"電腦","value":250}]}],[2,"學校統計同學報名的課外活動人數：拉丁舞 118 人、管樂團 104 人、乒乓球 135 人、足球 109 人。若把數據全部「四捨五入湊整至十位」再製作 1 格代表 10 人的棒形圖：\n(a) 乒乓球應畫 ______ 格；(b) 管樂團應畫 ______ 格。","(a) 14；(b) 10",[],"135 湊整至十位為 140（140 ÷ 10 = 14 格）；104 湊整至十位為 100（100 ÷ 10 = 10 格）。 ｜ 評分紅線：每空 1 分；135 個位為 5 必須「五入」成 140！","fill","製棒形圖前先把數據四捨五入湊整至十位",null],[2,"服裝店把各款上衣銷量「湊整至十位」後製成棒形圖，圖中顯示女裝上衣約售出 60 件。下列哪一個可能是女裝上衣的「實際」銷量？","64 件",["54 件","65 件","49 件"],"湊整至十位得 60 的範圍為 55 至 64；54→50、65→70、49→50，只有 64 件四捨五入後是 60。 ｜ 評分紅線：選 B 給分。","mc","由湊整棒形圖讀數(60件)反推可能實際數值",null],[1,"自動售賣機過去一小時飲品銷量：蘋果汁 5 盒、橙汁 6 盒、菊花茶 3 盒、提子汁 4 盒、綠茶 2 盒。\n(a) 過去一小時售出的「果汁」共有 ______ 盒；\n(b) 售出果汁的數量佔全部飲品的 ______（約至最簡分數）。","(a) 15；(b) 3/4",[],"(a) 果汁包括蘋果汁、橙汁、提子汁：5 + 6 + 4 = 15 盒（茶類不計）；(b) 總數 20 盒，15/20 = 3/4。 ｜ 評分紅線：誤把菊花茶或綠茶當果汁即錯；(b) 未約簡扣分。","fill","分類篩選求和(只計果汁不計茶類)",{"kind":"bar_chart","orientation":"vertical","title":"自動售賣機過去一小時飲品銷量","unitPerGrid":1,"items":[{"label":"蘋果汁","value":5},{"label":"橙汁","value":6},{"label":"菊花茶","value":3},{"label":"提子汁","value":4},{"label":"綠茶","value":2}]}],[1,"細看「四位同學本月的儲蓄金額」棒形圖（每 1 格代表 20 元）：梓軒 120 元、樂兒 160 元、尚林 90 元（4 格半）、家希 140 元。\n(a) 梓軒和樂兒共儲蓄了 ______ 元；\n(b) 尚林的儲蓄比家希少 ______ 元。","(a) 280；(b) 50",[],"(a) 120 + 160 = 280 元；(b) 140 - 90 = 50 元。 ｜ 評分紅線：每空 1 分。","fill","1格代表20元＋半格讀數(90元)",{"kind":"bar_chart","orientation":"vertical","title":"四位同學本月的儲蓄金額","unitPerGrid":20,"items":[{"label":"梓軒","value":120},{"label":"樂兒","value":160},{"label":"尚林","value":90},{"label":"家希","value":140}]}],[3,"承接服裝店棒形圖數據：男裝上衣實銷 68 件、女裝上衣實銷 54 件。每個紙箱最多可放 8 件衣物，要把所有男裝上衣全部裝箱運走，最少需要紙箱 ______ 個。","9",[],"只裝男裝上衣（女裝 54 件屬多餘資訊）：68 ÷ 8 = 8（箱）… 4（件），餘下 4 件需多用 1 個紙箱，最少需 8 + 1 = 9 個。 ｜ 評分紅線：誤加女裝或忘記進一（答 8 個）均得 0 分。","fill","棒形圖數據結合進一法紙箱包裝",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B.P4[tid] = B.P4[tid] || [];
    ADDON[tid].forEach(function (row) {
      B.P4[tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7]) : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);