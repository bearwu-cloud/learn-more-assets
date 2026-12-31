(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['zh-CN']=r.LM_MATH_BANKS_BY_LANG['zh-CN']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['小明', '小晴', '志豪', '嘉欣', '家朗', '子晴', '乐轩', '凯晴', '俊杰', '思颖', '柏翘', '颖彤', '宇轩', '芷晴', '浩然', '心悠'];
  var ADULTS = ['陈老师', '张老师', '李主任', '妈妈', '爸爸', '张太太', '黄阿姨', '陈伯伯', '林叔叔', '王先生'];
  var SHOPS = ['文具店', '超级市场', '运动用品店', '书店', '玩具店', '百货公司', '电子产品店', '面包店', '水果店', '服装店'];
  var PLACES = ['学校', '图书馆', '体育馆', '公园', '地铁站', '社区中心', '泳池', '商场', '自行车公园', '码头'];
  var ITEMS_STATIONERY = ['圆珠笔', '练习簿', '萤光笔', '直尺', '铅笔盒', '水彩笔', '文件夹', '橡皮擦'];
  var ITEMS_SNACK = ['饼干', '巧克力', '果汁', '牛奶', '蛋挞', '面包', '苹果', '橙', '冰棍', '三明治'];
  var ITEMS_SPORT = ['运动鞋', '书包', '足球', '羽毛球拍', '运动衫', '水壶', '自行车头盔', '泳镜'];
  var CLUBS = ['合唱团', '篮球队', '编程班', '奥数队', '绘画班', '田径队', '游泳队', '棋艺学会'];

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
    var DIRS8 = ['北方', '东北方', '东方', '东南方', '南方', '西南方', '西方', '西北方'];
    var SOLIDS8 = ['三角锥', '四角锥', '五角锥', '六角锥', '三角柱', '四角柱', '五角柱', '六角柱'];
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
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">长 ' + L + ' cm × 阔 ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || '物体') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">放入后（完全浸没）</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">直径 ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('直径 ' + rOrD + ' ' + u) : ('半径 ' + rOrD + ' ' + u);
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
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">阔(直径) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">大圆半径 ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">正方形边长 ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">距离(' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">时间(' + (tUnit || '小时') + ')</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '销量') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">直径 ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">高 ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">侧面（长方形）</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['zh-CN'] = root.LM_MATH_BANKS_BY_LANG['zh-CN'] || {};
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
      var labels = ['万', '千', '百', '十', '个'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || '橡皮擦') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">上边 A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">下边 C</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '人数') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, '观察附图计数器上的算珠，写出它所表示的五位数（阿剌伯数字）：',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        '由左至右依次数出万、千、百、十、个位上的珠子数（空柱补 0），得 ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', '三万零四百零五', '三万四百零五', '三万零四百五十', '三万四千零五'],
        ['50 082', '五万零八十二', '五万零零八十二', '五万八百零二', '五万八千零二'],
        ['74 006', '七万四千零六', '七万四千零零六', '七万零四百零六', '七万四百零六'],
        ['80 310', '八万零三百一十', '八万三百一十', '八万零三百零一', '八万三千零一十']
      ]);
      return H.mkQ(1, '把五位数「' + pack[0] + '」写作中国数字（中文读法）：',
        pack[1], [pack[2], pack[3], pack[4]],
        '中间连续多个 0 只读一个「零」，末尾的 0 不读，故读作「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['四万零六十', '40 060', '40 600', '4 060', '40 006'],
        ['六万五千零三', '65 003', '65 030', '60 503', '6 503'],
        ['九万零八百零一', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, '把「' + pack[0] + '」写作阿剌伯数字：',
        pack[1], [pack[2], pack[3], pack[4]],
        '对齐万、千、百、十、个五个数位，空缺补 0，得 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, '在「' + num + '」中，数字「' + d1 + '」是在哪一个数位？',
        '万位', ['千位', '百位', '十万位'],
        '由右起数第 5 位是万位，故 ' + d1 + ' 在万位。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, '在「' + num + '」中，数字「' + a + '」代表的数值是多少？',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' 在万位，代表 ' + a + ' 个一万，即 ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, '计算：' + (a * 10000) + ' ＋ ' + (b * 100) + ' ＋ ' + c + ' ＝',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        '千位和十位没有数须补 0，合起来得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, '10 000 等于多少个「' + (isHun ? '100' : '1 000') + '」？',
        isHun ? '100 个' : '10 个', isHun ? ['10 个', '1 000 个', '10 000 个'] : ['100 个', '1 000 个', '1 个'],
        isHun ? '100 × 100 ＝ 10 000，故有 100 个 100。' : '10 × 1 000 ＝ 10 000，故有 10 个 1 000。', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, '按规律每步加 1 000 顺数：' + start + '、' + (start + 1000) + '、' + (start + 2000) + '、□，方格内应填甚么数？',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        '千位加 1，得 ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, '比较「' + a + '」和「' + b + '」，哪一个数较大？',
        String(b), [String(a), '两数相等', '无法比较'],
        '万位相同，比较千位：' + b + ' 千位是 1，大于 ' + a + ' 千位的 0，故 ' + b + ' 较大。', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, '「最小的五位数」比「最大的四位数」大多少？',
        '1', ['10', '100', '1 000'],
        '最小五位数是 10 000，最大四位数是 9 999，相差 10 000 － 9 999 ＝ 1。', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, '最大的五位双数是多少？',
        '99 998', ['99 999', '98 764', '10 000'],
        '最大五位数是 99 999（单数），减 1 即得最大五位双数 99 998。', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, '一个数由 ' + w + ' 个一万和 ' + h + ' 个一百组成，这个数是多少？',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' 个一万是 ' + (w * 10000) + '，' + h + ' 个一百是 ' + (h * 100) + '，合起来是 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, '下列哪一个五位数读出来时，【不需要读出任何一个「零」】？',
        '45 000', ['40 500', '45 005', '40 050'],
        '只有末尾的 0 不读：45 000 读作「四万五千」；其余三数中间皆有 0，必须读出「零」！',
        { mode: 'mc', trap: '中间零必读、末尾零不读' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, '用数字卡「0、2、5、7、9」各一次，组成【最小的五位数】，答案是多少？（小心首位不可为 0！）',
        '20 579', ['02 579', '25 790', '20 759'],
        '万位不能放 0，所以万位先放最小非零数字 2，千位立即放 0，余下由小至大排得 20 579！',
        { mode: 'fill', trap: '组最小五位数首位不可放 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, '用数字卡「0、3、4、7、8」各一次，组成【最大的五位单数】，答案是多少？',
        '87 403', ['87 430', '87 340', '84 703'],
        '先由大至小排成 87 430（双数），但题目要求「单数」，须把最小单数 3 移到个位，得 87 403！',
        { mode: 'fill', trap: '组最大五位单数需调整个位' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, '在五柱计数器（万、千、百、十、个）上，把【5 粒算珠】全部放上去，能表示出的「最小五位数」是多少？',
        '10 004', ['50 000', '10 040', '00 005'],
        '五位数的万位最少要有 1 粒珠，余下 4 粒全放个位才能最小：10 004！',
        { mode: 'fill', trap: '计数器组最小五位数（万位必留 1 粒）' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, '把「60 509、65 009、60 590、65 090」由【大至小】排列（全对才给分）：',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        '先比千位（5 ＞ 0），再比十位与个位，得 65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509。',
        { mode: 'mc', trap: '近似数位五位数排序' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, '在「' + num + '」中，万位的「' + d + '」与百位的「' + d + '」所代表的数值【相差】多少？',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        '万位的 ' + d + ' 代表 ' + (d * 10000) + '，百位的 ' + d + ' 代表 ' + (d * 100) + '，相差 ' + (d * 10000) + ' － ' + (d * 100) + ' ＝ ' + diff + '！',
        { mode: 'fill', trap: '同数字异位值求差（非 0！）' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '（思考题）由「' + n + '」开始，每次减 1 倒数 ' + back + ' 次（即 ' + n + ' － ' + back + '），会到达哪一个五位数？',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        '跨万位连续退位：' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: '跨万位连续退位（补 999）' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '（思考题）用数字卡「1、4、6、8、9」各一次，组成一个【最接近 50 000】的五位数，答案是多少？',
        '49 861', ['61 489', '48 961', '49 681'],
        '比 50 000 小但最接近的是 49 861（相差仅 139）；比 50 000 大最接近的是 61 489（相差 11 489），故 49 861 最接近！',
        { mode: 'mc', trap: '最接近目标数须同时比较上方与下方候选' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        '个位起对齐相加并进位：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        '对齐数位由个位起退位相减：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' ＋ ' + b + ' ＝ ' + (a + b) + '，再加 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        '由左至右：' + a + ' － ' + b + ' ＝ ' + (a - b) + '，再加 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, '下列哪个整千数最接近「' + a + ' ＋ ' + b + '」的结果？',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + '，约为 ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, '估算「' + a + ' － ' + b + '」，结果最接近哪一个数？',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + '，相减约为 ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝（留意个位对齐个位！）',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        '三位数的百位对齐四位数的百位相加：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, '巧算：' + a + ' ＋ 998 ＝',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        '先把 998 当作 1000 相加，多加了 2 再减去 2：' + a + ' ＋ 1000 － 2 ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, '爸爸买了一部 ' + p1 + ' 元的平板电脑和一部 ' + p2 + ' 元的打印机，共须付多少元？',
        tot + ' 元', [(tot - 100) + ' 元', (tot + 100) + ' 元', Math.abs(p1 - p2) + ' 元'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, '书展星期六有 ' + sat + ' 人入场，星期日有 ' + sun + ' 人入场。星期六比星期日多多少人入场？',
        diff + ' 人', [(sat + sun) + ' 人', (diff + 100) + ' 人', (diff - 100) + ' 人'],
        sat + ' － ' + sun + ' ＝ ' + diff + ' 人。', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, '填空：□ ＋ ' + a + ' ＝ ' + b + '，方格 □ 应填多少？',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ ＝ ' + b + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, '妈妈带了 4 000 元，想买一张 ' + p1 + ' 元的书桌和一张 ' + p2 + ' 元的书架。估算一下，她带的钱足够吗？还余或欠多少元？',
        '足够，余下 60 元', ['不足够，欠 60 元', '足够，余下 160 元', '不足够，欠 140 元'],
        '1 890 ＋ 2 050 ＝ 3 940 元 ＜ 4 000 元，足够并余下 4 000 － 3 940 ＝ 60 元。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, '计算：' + th + ' － ' + sub + ' ＝（小心中间多个 0 连续退位！）',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        '由千位借 1 变 990＋10（百位 9、十位 9、个位 10）逐位相减：' + th + ' － ' + sub + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '整千连续退位忘记中间变 9' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        '个位不够减须向千位借 1，百位和十位由 0 变 9：' + a + ' － ' + b + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '中间双零跨位借位' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, '果园今年收成苹果 ' + a + ' 个，比去年「多」收成 ' + diff + ' 个。去年收成苹果多少个？',
        b + ' 个', [(a + diff) + ' 个', (b + 100) + ' 个', (b - 100) + ' 个'],
        '今年比去年多，即去年较少，用减法：' + a + ' － ' + diff + ' ＝ ' + b + ' 个（切勿见「多」就相加！）。',
        { mode: 'fill', trap: '逆向比较见多反减' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, '计算：' + a + ' － (' + b + ' ＋ ' + c + ') ＝',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        '先计括号内 ' + b + ' ＋ ' + c + ' ＝ ' + (b + c) + '，再算 ' + a + ' － ' + (b + c) + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '括号外减号展开未变号' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, '填空：' + a + ' － □ ＝ ' + b + '，方格 □ 应填多少？',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        '减数 ＝ 被减数 － 差：' + a + ' － ' + b + ' ＝ ' + x + '（切勿误用加法！）。',
        { mode: 'fill', trap: '求未知减数误用加法' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, '玩具车售 1 820 元，模型船售 2 140 元。如果要快速确定带 4 000 元「一定够付」，应把两价钱都怎样估算才稳妥？',
        '都向上估（1 900 ＋ 2 200 ＝ 4 100，或精确加至十位 1 820 ＋ 2 140 ＝ 3 960）',
        ['都向下估成 1 000 ＋ 2 000 ＝ 3 000 即可确定够', '随便估一个数即可', '只看千位数字相加'],
        '判断「钱是否一定够」若盲目向下估，会低估总价导致带不够钱；用向上估（或精算）才保险！',
        { mode: 'mc', trap: '预算估算方向（向下估易误判）' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '（列式应用题）家电店全场购物满 2 500 元即减 ' + disc + ' 元。陈先生买了一部 ' + p1 + ' 元的吸尘机和一部 ' + p2 + ' 元的风扇，付 4 000 元，应找回多少元？（必须用括号列式）',
        change + ' 元', [net + ' 元', (paid - p1 - p2) + ' 元', (change - disc) + ' 元'],
        '横式：4 000 － (' + p1 + ' ＋ ' + p2 + ' － ' + disc + ') ＝ 4 000 － ' + net + ' ＝ ' + change + ' 元。',
        { mode: 'word', trap: '满额扣减与括号找回' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '（列式应用题）慈善步行日，甲校筹得 ' + a + ' 元，乙校比甲校少筹 ' + d1 + ' 元，丙校比乙校多筹 ' + d2 + ' 元。三间学校合共筹得多少元？',
        tot + ' 元', [(a + b) + ' 元', (a + (a - d1) + (a + d2)) + ' 元', (tot - d1) + ' 元'],
        '乙校 ＝ ' + a + ' － ' + d1 + ' ＝ ' + b + ' 元；丙校 ＝ ' + b + ' ＋ ' + d2 + ' ＝ ' + c + ' 元；三校合共 ＝ ' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝ ' + tot + ' 元（留意丙校是比「乙校」而非甲校多！）。',
        { mode: 'word', trap: '连环比较看清比较对象' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, '计算：' + a + ' × ' + k + ' ＝',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        '分拆直式：' + (Math.floor(a / 10) * 10) + ' × ' + k + ' ＋ ' + (a % 10) + ' × ' + k + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, '计算：' + a + ' × ' + k + ' ＝',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        '由个位起逐位相乘并加上进位：' + a + ' × ' + k + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, '计算：' + h + ' × ' + k + ' ＝',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        '先算 ' + (h / 100) + ' × ' + k + ' ＝ ' + ((h / 100) * k) + '，再补回 2 个 0 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, '计算：' + a + ' × ' + k + ' ＝（小心十位是 0 要加上个位进位！）',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        '个位 ' + u + ' × ' + k + ' ＝ ' + (u * k) + '（进 ' + Math.floor(u * k / 10) + '），十位 0 × ' + k + ' ＋ ' + Math.floor(u * k / 10) + ' ＝ ' + Math.floor(u * k / 10) + '，百位 ' + h + ' × ' + k + ' ＝ ' + (h * k) + '，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, '计算：' + a + ' × ' + k + ' ＝',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        '先算 ' + (a / 10) + ' × ' + k + ' ＝ ' + ((a / 10) * k) + '，末尾补 0 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, '计算：' + a + ' × 0 ＋ ' + a + ' × 1 ＝',
        String(a), ['0', String(a * 2), '1'],
        '任何数乘 0 都等于 0，任何数乘 1 都等于原数，故 0 ＋ ' + a + ' ＝ ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, '计算：' + a + ' × ' + b + ' × ' + c + ' ＝',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        '先算 ' + a + ' × ' + b + ' ＝ ' + (a * b) + '，再乘 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, '估算「' + a + ' × ' + k + '」，结果最接近哪一个数？',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，估算约为 ' + (Math.round(a / 100) * 100) + ' × ' + k + ' ＝ ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, '体育组买了 ' + q + ' 件' + item + '，每件售 ' + p + ' 元，共须付多少元？',
        tot + ' 元', [(tot + p) + ' 元', (tot - 10) + ' 元', (p + q) + ' 元'],
        p + ' × ' + q + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + '每天阅读 ' + pages + ' 页故事书，一星期（7 天）共阅读了多少页？',
        tot + ' 页', [(pages * 5) + ' 页', (tot + pages) + ' 页', (pages + 7) + ' 页'],
        pages + ' × 7 ＝ ' + tot + ' 页。', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, '用分拆法计算「' + a + ' × ' + k + '」，可拆成哪两道算式相加？',
        tens + ' × ' + k + ' ＋ ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' ＋ ' + ones + ' × ' + k, tens + ' × ' + k + ' ＋ ' + ones, a + ' × ' + (k - 1) + ' ＋ ' + k],
        '把 ' + a + ' 拆成 ' + tens + ' ＋ ' + ones + '，分别乘以 ' + k + ' 再相加。', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, '小盒有积木 ' + a + ' 粒，大盒积木数量是小盒的 ' + k + ' 倍，大盒有积木多少粒？',
        b + ' 粒', [(a + k) + ' 粒', (b + a) + ' 粒', (b - a) + ' 粒'],
        a + ' × ' + k + ' ＝ ' + b + ' 粒。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3 个', '1 000'], [125, 8, '3 个', '1 000'], [150, 6, '2 个', '900'], [450, 2, '2 个', '900']]);
      return H.mkQ(2, '算式「' + pack[0] + ' × ' + pack[1] + '」的积的末尾共有多少个「0」？',
        pack[2], ['1 个', pack[2] === '3 个' ? '2 个' : '3 个', '4 个'],
        pack[0] + ' × ' + pack[1] + ' ＝ ' + pack[3] + '，末尾共有 ' + pack[2] + ' 0（切勿只看因数原本的 1 个 0！）。',
        { mode: 'mc', trap: '末尾相乘产生额外尾零' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, '比较「0 × 999」与「0 ＋ 999」，哪一个结果较大？大多少？',
        '0 ＋ 999 较大，大 999', ['两者相等', '0 × 999 较大，大 999', '0 ＋ 999 较大，大 1'],
        '0 × 999 ＝ 0，但 0 ＋ 999 ＝ 999，相差 999！', { mode: 'mc', trap: '混淆 0 的乘法与加法' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + '和 ' + friends + ' 位朋友一起买自助餐券，每位售 ' + price + ' 元，全部人共须付多少元？',
        tot + ' 元', [(friends * price) + ' 元', (tot + price) + ' 元', (price * 2) + ' 元'],
        '总人数 ＝ ' + name + '（1 人）＋ ' + friends + ' 位朋友 ＝ ' + people + ' 人；共付 ' + price + ' × ' + people + ' ＝ ' + tot + ' 元！',
        { mode: 'fill', trap: '主角和 N 位朋友（漏计主角）' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, '篮子内有苹果 ' + a + ' 个，橙的个数是苹果的 ' + k + ' 倍。篮子内【苹果和橙共有】多少个？',
        tot + ' 个', [(a * k) + ' 个', (a * (k - 1)) + ' 个', (a + k) + ' 个'],
        '橙 ＝ ' + a + ' × ' + k + ' ＝ ' + (a * k) + ' 个；合共 ＝ ' + a + ' ＋ ' + (a * k) + ' ＝ ' + tot + ' 个（切勿只答橙的个数！）。',
        { mode: 'fill', trap: '和倍题漏加原数本身' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, '要使算式「□35 × 3」的积是【四位数】，方格 □ 内最少应填上甚么数字？',
        '4', ['3', '5', '2'],
        '若填 3：335 × 3 ＝ 1 005（四位数！等一下！335 × 3 ＝ 1005 已经是四位数！）。小心验算！',
        { mode: 'fill', trap: '百位进位刚好破千' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, '标准泳池长 50 米，俊杰在泳池游了 ' + roundTrips + ' 个「来回」，他共游了多少米？',
        ans + ' 米', [(len * roundTrips) + ' 米', (ans + len) + ' 米', (len * 4 * roundTrips) + ' 米'],
        '1 个来回 ＝ 50 × 2 ＝ 100 米；' + roundTrips + ' 个来回 ＝ 100 × ' + roundTrips + ' ＝ ' + ans + ' 米。',
        { mode: 'fill', trap: '来回漏乘 2' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '（列式应用题）爸爸带了 500 元买 ' + q + ' 件' + item + '，每件售 ' + p + ' 元，应找回多少元？',
        change + ' 元', [(p * q) + ' 元', (paid - p) + ' 元', (change + 10) + ' 元'],
        '横式：500 － ' + p + ' × ' + q + ' ＝ 500 － ' + (p * q) + ' ＝ ' + change + ' 元。',
        { mode: 'word', trap: '乘法结合找回应用' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '（思考题）用数字卡「2、5、7、9」各一次，组成一道「三位数 × 一位数」的算式，使积【最大】，这个最大的积是多少？',
        '6 768', ['6 813', '6 594', '6 678'],
        '把最大数 9 放一位数乘数，其余从大至小排：752 × 9 ＝ 6 768；比较 952 × 7 ＝ 6 664，故 752 × 9 ＝ 6 768 最大！',
        { mode: 'mc', trap: '最大数字放一位乘数才得最大积' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, '要使算式「□25 × 3」的积是【四位数】，方格 □ 内最少应填上甚么数字？',
      '4', ['3', '5', '2'],
      '若填 3：325 × 3 ＝ 975（仍是三位数）；填 4：425 × 3 ＝ 1 275（四位数），故最少填 4！',
      { mode: 'fill', trap: '临界三位进四位检验' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' ＝ ' + q + '（验算：' + q + ' × ' + d + ' ＝ ' + n + '）。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        '由百位起逐位试商：' + n + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        '百位不够除，看前两位除以 ' + d + '，商写在十位：' + n + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝（写出商和余数）',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' ＝ ' + (d * q) + '，余数 ＝ ' + n + ' － ' + (d * q) + ' ＝ ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        '先算 ' + (n / 10) + ' ÷ ' + d + ' ＝ ' + q10 + '，个位 0 除以 ' + d + ' 商 0，得 ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, '计算：0 ÷ ' + d + ' ＝',
        '0', [String(d), '1', '无解'],
        '把 0 平均分成 ' + d + ' 份，每份都是 0（注意：0 不可作除数，但可作被除数）。', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, '不用直式计算，判断「' + n + ' ÷ ' + d + '」的商是几位数？',
        '两位数', ['三位数', '一位数', '四位数'],
        '被除数百位 ' + Math.floor(n / 100) + ' 小于除数 ' + d + '，故商是两位数。', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '一个数除以 ' + d + '，商是 ' + q + '，余数是 ' + r + '。这个数是多少？',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        '被除数 ＝ 除数 × 商 ＋ 余数 ＝ ' + d + ' × ' + q + ' ＋ ' + r + ' ＝ ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, '在「□ ÷ ' + d + ' ＝ 48 … ★」中，余数 ★ 最大可以是多少？',
        String(d - 1), [String(d), String(d + 1), '1'],
        '余数必须比除数小，故最大余数 ＝ ' + d + ' － 1 ＝ ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, '把 ' + tot + ' 枝铅笔平均分给 ' + boxes + ' 个班别，每班分得多少枝？',
        each + ' 枝', [(each + 10) + ' 枝', (each - 1) + ' 枝', (tot - boxes) + ' 枝'],
        tot + ' ÷ ' + boxes + ' ＝ ' + each + ' 枝。', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, '买 ' + n + ' 件相同的' + item + '共付了 ' + tot + ' 元，每件' + item + '售多少元？',
        p + ' 元', [(p + 2) + ' 元', (p - 2) + ' 元', (tot + n) + ' 元'],
        tot + ' ÷ ' + n + ' ＝ ' + p + ' 元。', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + '一星期（7 天）共看了 ' + tot + ' 页图书，平均每天看多少页？',
        perDay + ' 页', [(perDay + 2) + ' 页', (perDay - 2) + ' 页', (tot - 7) + ' 页'],
        tot + ' ÷ 7 ＝ ' + perDay + ' 页。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, '计算：' + n + ' ÷ ' + d + ' ＝（极高频陷阱：小心商的十位不足除要补 0！）',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        '百位商 ' + h + ' 后，十位数字小于 ' + d + ' 不够商 1，必须在十位补「0」，再落个位合除得 ' + q + '（切勿漏写 0 变成 ' + (h * 10 + u) + '！）。',
        { mode: 'fill', trap: '商中间不足除漏补 0' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, '计算：' + n + ' ÷ ' + d + ' ＝（写出商和余数，小心商的个位！）',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        '个位余数 ' + r + ' 不够除，商的个位必须补「0」，得 ' + q + ' … ' + r + '（切勿写成 ' + q10 + ' … ' + r + '！）。',
        { mode: 'fill', trap: '商末尾不足除漏补 0' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, '联欢会共有 ' + people + ' 位家长出席，每张长台最多坐 ' + cap + ' 人。最少需要准备多少张长台？',
        (full + 1) + ' 张', [full + ' 张', (full + 2) + ' 张', r + ' 张'],
        people + ' ÷ ' + cap + ' ＝ ' + full + '（张）… ' + r + '（人）；余下 ' + r + ' 人仍需多 1 张台（进一法），共需 ' + (full + 1) + ' 张。',
        { mode: 'fill', trap: '余数逻辑：进一法（最少需要）' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, '每 ' + need + ' 厘米丝带可扎 1 个蝴蝶结，现有一条长 ' + tot + ' 厘米的丝带，最多可扎多少个完整蝴蝶结？',
        q + ' 个', [(q + 1) + ' 个', r + ' 个', (q - 1) + ' 个'],
        tot + ' ÷ ' + need + ' ＝ ' + q + '（个）… ' + r + '（厘米）；余下 ' + r + ' 厘米不够扎 1 个（去尾法），最多扎 ' + q + ' 个。',
        { mode: 'fill', trap: '余数逻辑：去尾法（最多可做）' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, '要使算式「□45 ÷ ' + d + '」的商是【三位数】，方格 □ 内最少应填上甚么数字？',
        String(d), [String(d - 1), String(d + 1), '1'],
        '商为三位数，百位必须大于或等于除数 ' + d + '，故最少填 ' + d + '。',
        { mode: 'fill', trap: '百位等于除数已足商 1' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, '农场养了 ' + a + ' 只鸡，鸡的数目是鸭的 ' + k + ' 倍。农场养了多少只鸭？',
        b + ' 只', [(a * k) + ' 只', (a - k) + ' 只', (b + k) + ' 只'],
        '鸡多鸭少，求鸭用除法：' + a + ' ÷ ' + k + ' ＝ ' + b + ' 只（切勿见「倍」就乘！）。',
        { mode: 'fill', trap: '逆向倍数误用乘法' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '（列式应用题）面包店焗了 ' + tot + ' 个蛋挞，每 ' + box + ' 个装成一盒。(1) 最多可装满多少盒？(2) 要把余下的蛋挞装满多一盒，还需要多焗多少个？（请答第 (2) 题）',
        need + ' 个', [r + ' 个', (full + 1) + ' 个', (box + r) + ' 个'],
        tot + ' ÷ ' + box + ' ＝ ' + full + '（盒）… ' + r + '（个）；余下 ' + r + ' 个，还差 ' + box + ' － ' + r + ' ＝ ' + need + ' 个才够多装一盒。',
        { mode: 'word', trap: '余数补足（除数减余数）' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '（列式应用题）' + p[0] + '在 ' + t1 + ' 分钟内打了 ' + w1 + ' 个字，' + p[1] + '在 ' + t2 + ' 分钟内打了 ' + w2 + ' 个字。谁打字较快？平均每分钟多打多少个字？',
        p[1] + '较快，每分钟多打 6 个字', [p[0] + '较快，每分钟多打 6 个字', p[1] + '较快，每分钟多打 ' + (w2 - w1) + ' 个字', '两人一样快'],
        p[0] + '每分钟 ' + w1 + ' ÷ ' + t1 + ' ＝ ' + r1 + ' 字；' + p[1] + '每分钟 ' + w2 + ' ÷ ' + t2 + ' ＝ ' + r2 + ' 字；' + p[1] + '每分钟多打 ' + r2 + ' － ' + r1 + ' ＝ 6 个字。',
        { mode: 'word', trap: '比较效率须先除时间求每分钟数量' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' × ' + c + ' ＝',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        '先乘后加：' + a + ' ＋ ' + (b * c) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' × ' + c + ' ＝',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        '先算乘法 ' + b + ' × ' + c + ' ＝ ' + (b * c) + '，再算 ' + a + ' － ' + (b * c) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ÷ ' + d + ' ＝',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        '先除后加：' + a + ' ＋ ' + q + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ÷ ' + d + ' ＝',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        '先除后减：' + a + ' － ' + q + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, '计算：(' + a + ' ＋ ' + b + ') × ' + c + ' ＝',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        '先算圆括号内：' + (a + b) + ' × ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, '计算：(' + a + ' － ' + b + ') × ' + c + ' ＝',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        '先算括号内：' + (a - b) + ' × ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, '计算：(' + a + ' ＋ ' + b + ') ÷ ' + d + ' ＝',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        '先算括号内：' + (a + b) + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, '计算：(' + a + ' － ' + b + ') ÷ ' + d + ' ＝',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        '先算括号内：' + (a - b) + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, '计算：' + a + ' × ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        '先乘后加：' + (a * b) + ' ＋ ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, '计算：' + a + ' × ' + b + ' ＋ ' + c + ' × ' + d + ' ＝',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        '先算两组乘法：' + (a * b) + ' ＋ ' + (c * d) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, '计算混合算式「80 － (12 ＋ 8) × 3」时，第一步应该先计算哪一个部分？',
        '12 ＋ 8', ['80 － 12', '8 × 3', '80 － 3'],
        '混合运算口诀：「括号优先，先乘除、后加减」，故第一步必先算圆括号内的 12 ＋ 8。', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + '有 150 元，买了 ' + q + ' 盒每盒 ' + p + ' 元的饼干，还余多少元？',
        ans + ' 元', [(p * q) + ' 元', ((paid - p) * q) + ' 元', (ans + p) + ' 元'],
        '150 － ' + p + ' × ' + q + ' ＝ 150 － ' + (p * q) + ' ＝ ' + ans + ' 元。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, '计算：' + tot + ' － (' + a + ' ＋ ' + b + ' × ' + c + ') ＝（留心括号内也要先乘后加！）',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        '括号内先乘后加：' + a + ' ＋ ' + (b * c) + ' ＝ ' + inner + '；再算 ' + tot + ' － ' + inner + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '括号内忘记先乘除后加减' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, '计算：' + a + ' ÷ ' + b + ' × ' + c + ' ＝（小心：乘除同级须由左至右！）',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' ＝ ' + k + '，再乘 ' + c + ' 得 ' + ans + '（切勿先乘 ' + b + ' × ' + c + '！）。',
        { mode: 'fill', trap: '同级乘除误先算右边乘法' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, '把「① ' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '」和「② ' + (a + b) + ' ÷ ' + c + '」合并成一道综合算式，下列哪一项正确？',
        '(' + a + ' ＋ ' + b + ') ÷ ' + c,
        [a + ' ＋ ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' ＋ ' + b, '(' + a + ' － ' + b + ') ÷ ' + c],
        '要先算加法再算除法，必须替加法加上圆括号：(' + a + ' ＋ ' + b + ') ÷ ' + c + '！',
        { mode: 'mc', trap: '合并综合算式漏加圆括号' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, '比较「' + a + ' ＋ ' + b + ' × ' + c + '」和「(' + a + ' ＋ ' + b + ') × ' + c + '」，两者的结果相差多少？',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        '不加括号 ＝ ' + (a + b * c) + '；加括号 ＝ ' + target + '；相差 ' + (target - (a + b * c)) + '（可见括号绝不可漏写！）。',
        { mode: 'fill', trap: '有无括号结果差异' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, '把下列哪一道算式中的圆括号删去后，计算结果「不会改变」？',
        '(8 × 6) ＋ 25', ['(8 ＋ 6) × 25', '60 － (20 ＋ 15)', '72 ÷ (4 ＋ 5)'],
        '「8 × 6 ＋ 25」本来就会先乘后加，故 (8 × 6) 的括号属多余，删去后答案不变！其余三项删去括号都会改变运算次序。',
        { mode: 'mc', trap: '辨别必要括号与多余括号' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, '单买一包纸巾售 ' + pSingle + ' 元，买 4 包优惠装共售 ' + packP + ' 元。买优惠装平均每包比单买便宜多少元？',
        savePerOne + ' 元', ['12 元', (packP / packN) + ' 元', (savePerOne + 2) + ' 元'],
        '横式：' + pSingle + ' － ' + packP + ' ÷ ' + packN + ' ＝ ' + pSingle + ' － ' + (packP / packN) + ' ＝ ' + savePerOne + ' 元（切勿答总共便宜 12 元！）。',
        { mode: 'fill', trap: '问平均每件便宜而非总共便宜' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '（列式应用题，必须用括号列式）' + name + '有士多啤梨糖 ' + a + ' 粒，柠檬糖 ' + b + ' 粒。她把全部糖混合后平均分给 ' + kids + ' 位同学，每位同学分得多少粒？',
        each + ' 粒', [Math.round(a + b / kids) + ' 粒', (a + b) + ' 粒', (each + 2) + ' 粒'],
        '横式：(' + a + ' ＋ ' + b + ') ÷ ' + kids + ' ＝ ' + (a + b) + ' ÷ ' + kids + ' ＝ ' + each + ' 粒。',
        { mode: 'word', trap: '必须加括号列式（横式错全题 0 分）' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '（列式应用题）展览馆成人票每位 ' + pAdult + ' 元，小童票每位 ' + pKid + ' 元。张先生和太太带同 3 名子女入场，付 300 元，应找回多少元？',
        change + ' 元', [tot + ' 元', (paid - pAdult - pKid * 3) + ' 元', (change + pAdult) + ' 元'],
        '成人有 2 位（张先生和太太！）：300 － (' + pAdult + ' × 2 ＋ ' + pKid + ' × 3) ＝ 300 － (' + (pAdult * 2) + ' ＋ ' + (pKid * 3) + ') ＝ 300 － ' + tot + ' ＝ ' + change + ' 元。',
        { mode: 'word', trap: '隐藏人数（先生和太太＝2 位成人）' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, '附图圆形被平分了，涂色部分占全图的几分之几？',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        '圆形平分 ' + d + ' 份（分母），涂色 ' + n + ' 份（分子），即 ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', '七分之三', '三分之七', '七分三', '三份七'], ['5/8', '八分之五', '五分之八', '八分五', '五份八'], ['4/9', '九分之四', '四分之九', '九分四', '四份九']]);
      return H.mkQ(1, '分数「' + pack[0] + '」的正确中文读法是甚么？',
        pack[1], [pack[2], pack[3], pack[4]],
        '读分数时先读分母，再加「分之」，最后读分子：' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, '在分数「' + n + '/' + d + '」中，分子和分母分别是多少？',
        '分子是 ' + n + '，分母是 ' + d,
        ['分子是 ' + d + '，分母是 ' + n, '分子是 ' + (d - n) + '，分母是 ' + d, '分子是 1，分母是 ' + d],
        '分数线上面是分子（' + n + '），下面是分母（' + d + '）。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, '比较「' + a + '/' + d + '」和「' + b + '/' + d + '」，哪一个分数较大？',
        b + '/' + d, [a + '/' + d, '两者相等', '无法比较'],
        '分母相同时，分子越大分数越大：' + b + ' ＞ ' + a + '，故 ' + b + '/' + d + ' 较大。', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, '比较「' + n + '/' + d1 + '」和「' + n + '/' + d2 + '」，哪一个分数较大？',
        n + '/' + d1, [n + '/' + d2, '两者相等', '无法比较'],
        '同样一个饼，切越少份每份越大！分子相同时，分母越小分数越大，故 ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, '一盒巧克力共有 ' + tot + ' 粒，其中的「1/' + d + '」有多少粒？',
        each + ' 粒', [d + ' 粒', (tot - d) + ' 粒', (each * 2) + ' 粒'],
        '把 ' + tot + ' 粒平均分成 ' + d + ' 份，每份有 ' + tot + ' ÷ ' + d + ' ＝ ' + each + ' 粒。', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, '果篮有 ' + tot + ' 个橙，其中的「' + n + '/' + d + '」有多少个？',
        ans + ' 个', [each + ' 个', (tot - ans) + ' 个', (n * d) + ' 个'],
        '先求 1 份：' + tot + ' ÷ ' + d + ' ＝ ' + each + ' 个；取 ' + n + ' 份：' + each + ' × ' + n + ' ＝ ' + ans + ' 个。', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '「' + n + '/' + d + '」里面共有多少个「1/' + d + '」？',
        n + ' 个', [d + ' 个', (d - n) + ' 个', '1 个'],
        '分子是 ' + n + '，表示由 ' + n + ' 个 1/' + d + ' 组成。', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, '下列哪一个分数的值刚好等于「1」？',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        '把整体分成 ' + d + ' 份并取走全部 ' + d + ' 份，即 ' + d + '/' + d + ' ＝ 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, '把「5/' + d + '、2/' + d + '、8/' + d + '」由【小至大】排列（全对才给分）：',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        '同分母直接比分子：2 ＜ 5 ＜ 8。', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, '一星期有 7 天，其中的 ' + days + ' 天占一星期的几分之几？',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        '整体是 7 天，取 ' + days + ' 天即 7 分之 ' + days + '（' + days + '/7）。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, '一打（12 个）鸡蛋中有 ' + k + ' 个是啡壳蛋，啡壳蛋占一打鸡蛋的几分之几？',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        '一打有 12 个，故占 ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, '小明随手把一块大曲奇掰成一大一小两块，然后吃掉较小的一块。他能否说自己刚好吃了这块曲奇的「1/2」？',
        '不能，因为没有「平均分」成大小相等的 2 份',
        ['可以，因为分成 2 块取了 1 块就是 1/2', '可以，只要是 2 份就可以', '不能，他吃了 2/1'],
        '分数的前提是「平均分」（每份大小必须完全相等）！随手掰成大小不等的两块不可写成 1/2。',
        { mode: 'mc', trap: '忽略「平均分」前提' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, '把「' + n + '/9、' + n + '/5、' + n + '/7、' + n + '/4」由【大至小】排列（全对才给分）：',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        '分子相同时，分母越小分数越大：4 ＜ 5 ＜ 7 ＜ 9，故 ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9！',
        { mode: 'mc', trap: '同分子分数误以为分母越大越大' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, '看附图，【空白（没有涂色）】的部分占全图的几分之几？（留心题目问空白！）',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        '全图平分 ' + d + ' 份，空白有 ' + blank + ' 份，故占 ' + blank + '/' + d + '（勿误答涂色部分 ' + shaded + '/' + d + '！）。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: '反问空白未涂色部分' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + '喝了一瓶 500 毫升果汁的 1/2，' + p[1] + '喝了一瓶 1 升果汁的 1/2。谁喝的果汁较多？',
        p[1] + '喝得较多', ['两人喝得一样多', p[0] + '喝得较多', '无法比较'],
        '整体大小不同，各自的 1/2 就不同！' + p[0] + '喝了 250 mL，' + p[1] + '喝了 500 mL，故 ' + p[1] + ' 较多！',
        { mode: 'mc', trap: '不同整体的 1/2 不可当作相等' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, '同样大小的蛋糕各一个，' + p[0] + '吃了 1/4 个，' + p[1] + '吃了 1/6 个。谁【剩下】的蛋糕较多？',
        p[1] + '剩下较多', [p[0] + '剩下较多', '两人剩下一样多', '无法比较'],
        p[0] + '吃 1/4 ＞ ' + p[1] + '吃 1/6，吃得越少、剩下越多，故 ' + p[1] + ' 剩下较多！',
        { mode: 'mc', trap: '吃得越少则剩下越多' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, '若「1/6 ＜ 1/□ ＜ 1/3」，方格 □ 内可填上哪两个整数？（全对才给分）',
        '4 和 5', ['2 和 3', '7 和 8', '3 和 6'],
        '分子都是 1 时，分母须介乎 3 和 6 之间（越大分母越小值），故只能填 4 和 5。',
        { mode: 'mc', trap: '同分子不等式分母方向相反' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '（列式应用题）一箱梨共有 ' + tot + ' 个，妈妈送了其中的 ' + eatenN + '/' + d + ' 给邻居，箱内【还余下】多少个梨？',
        left + ' 个', [eaten + ' 个', (tot / d) + ' 个', (left - eatenN) + ' 个'],
        '送出 ＝ ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' ＝ ' + eaten + ' 个；还余下 ＝ ' + tot + ' － ' + eaten + ' ＝ ' + left + ' 个（切勿直接答送出数 ' + eaten + ' 个！）。',
        { mode: 'word', trap: '求余下个数而非取走个数' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '（列式应用题）盒内有 24 粒糖，' + p[0] + '取了全盒的 1/3，' + p[1] + '取了全盒的 1/4。盒内最后还余下多少粒糖？',
        rem + ' 粒', [(a + b) + ' 粒', a + ' 粒', (rem + 2) + ' 粒'],
        p[0] + '取 24 ÷ 3 ＝ 8 粒，' + p[1] + '取 24 ÷ 4 ＝ 6 粒；还余 24 － 8 － 6 ＝ ' + rem + ' 粒。',
        { mode: 'word', trap: '两个不同分母实物分数扣减' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, '计算：' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        '同分母加法分母不变，分子相加：' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '，得 ' + (a + b) + '/' + d + '（切勿把分母相加！）。', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, '计算：' + a + '/' + d + ' － ' + b + '/' + d + ' ＝',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        '分母不变，分子相减：(' + a + ' － ' + b + ')/' + d + ' ＝ ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, '计算：' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝（化为整数）',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝ ' + d + '/' + d + ' ＝ 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, '计算：1 － ' + a + '/' + d + ' ＝',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        '先把 1 写作 ' + d + '/' + d + '：' + d + '/' + d + ' － ' + a + '/' + d + ' ＝ ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, '填空：' + a + '/' + d + ' ＋ □/' + d + ' ＝ 1，方格 □ 应填多少？',
        String(need), [String(a), String(d), String(need + 1)],
        '1 ＝ ' + d + '/' + d + '，故 □ ＝ ' + d + ' － ' + a + ' ＝ ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, '计算：' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        '分母不变，分子连加：1 ＋ 2 ＋ 4 ＝ 7，得 ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, '计算：' + a + '/' + d + ' － ' + b + '/' + d + ' － ' + c + '/' + d + ' ＝',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' － ' + b + ' － ' + c + ')/' + d + ' ＝ ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, '计算：1 － ' + a + '/' + d + ' － ' + b + '/' + d + ' ＝',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        '把 1 化为 ' + d + '/' + d + '：(' + d + ' － ' + a + ' － ' + b + ')/' + d + ' ＝ ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, '计算：' + a + '/' + d + ' － ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        '由左至右计算分子：' + a + ' － ' + b + ' ＋ ' + c + ' ＝ ' + (a - b + c) + '，得 ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, '一个薄饼平分成 ' + d + ' 块，' + p[0] + '吃了 ' + a + '/' + d + ' 个，' + p[1] + '吃了 ' + b + '/' + d + ' 个，两人合共吃了多少个薄饼？',
        (a + b) + '/' + d + ' 个', [(a + b) + '/' + (2 * d) + ' 个', (d - a - b) + '/' + d + ' 个', Math.abs(a - b) + '/' + d + ' 个'],
        a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝ ' + (a + b) + '/' + d + ' 个。', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, '一条绳子长 ' + a + '/' + d + ' 米，剪去 ' + b + '/' + d + ' 米后，还余多少米？',
        (a - b) + '/' + d + ' 米', [(a + b) + '/' + d + ' 米', b + '/' + d + ' 米', (d - a + b) + '/' + d + ' 米'],
        a + '/' + d + ' － ' + b + '/' + d + ' ＝ ' + (a - b) + '/' + d + ' 米。', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, '下列哪一道算式的答案刚好等于「1」？',
        '3/8 ＋ 5/8', ['3/8 ＋ 4/8', '1/4 ＋ 2/4', '5/9 ＋ 3/9'],
        '3/8 ＋ 5/8 ＝ 8/8 ＝ 1；其余三项分子之和都不等于分母。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, '志豪计算「' + a + '/' + d + ' ＋ ' + b + '/' + d + '」时写出答案「' + (a + b) + '/' + (2 * d) + '」。他错在哪里？正确答案是多少？',
        '同分母加法分母不可相加，正确答案是 ' + (a + b) + '/' + d,
        ['他算对了，答案正是 ' + (a + b) + '/' + (2 * d), '分子不应相加，正确答案是 ' + a + '/' + (2 * d), '正确答案是 1'],
        '同分母分数相加代表「份数（分母）不变，只把取走的份（分子）相加」，故是 ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: '同分母加减误把分母相加' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, '一个蛋糕，' + p[0] + '吃了 ' + a + '/' + d + ' 个，' + p[1] + '吃了 ' + b + '/' + d + ' 个，这个蛋糕【还余下】几分之几？',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        '两人共吃 ' + (a + b) + '/' + d + '，还余下 1 － ' + (a + b) + '/' + d + ' ＝ ' + rem + '/' + d + '（切勿误答共吃了多少！）。',
        { mode: 'fill', trap: '吃掉后反问还余下几分之几' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, '计算：' + a + '/' + d + ' － ' + a + '/' + d + ' ＝',
        '0', ['1', '0/0', '1/' + d],
        '两个相同的数相减必得 0（0/' + d + ' ＝ 0）。', { mode: 'mc', trap: '同分数相减误写成 1 或 0/0' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, '计算：1 － (' + a + '/' + d + ' ＋ ' + b + '/' + d + ') ＝',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        '先算括号内 ' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝ ' + (a + b) + '/' + d + '，再用 1（' + d + '/' + d + '）减去得 ' + rem + '/' + d + '。',
        { mode: 'fill', trap: '括号外减号展开未变号' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, '填空：' + a + '/' + d + ' － □/' + d + ' ＝ ' + b + '/' + d + '，方格 □ 应填多少？',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        '分子相减：' + a + ' － □ ＝ ' + b + ' → □ ＝ ' + a + ' － ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '分数减法求未知减数' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, '红纸条长 ' + a + '/' + d + ' 米，比黄纸条「长」' + diff + '/' + d + ' 米。黄纸条长多少米？',
        b + '/' + d + ' 米', ['1 米', (a + diff) + '/' + d + ' 米', (d - b) + '/' + d + ' 米'],
        '红纸条较长，即黄纸条较短，用减法：' + a + '/' + d + ' － ' + diff + '/' + d + ' ＝ ' + b + '/' + d + ' 米。',
        { mode: 'fill', trap: '逆向比较见长反减' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '（列式应用题）全班同学中，步行上学的占 ' + w + '/' + d + '，乘巴士上学的占 ' + bus + '/' + d + '，其余全部乘港铁上学。乘港铁上学的同学占全班的几分之几？（必须用括号列式）',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        '横式：1 － (' + w + '/' + d + ' ＋ ' + bus + '/' + d + ') ＝ 1 － ' + (w + bus) + '/' + d + ' ＝ ' + rem + '/' + d + '。',
        { mode: 'word', trap: '把全班视为整体 1 再用括号扣减' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '（列式应用题）水壶内原有 ' + start + '/' + d + ' 升水，体育课时喝了 ' + drink + '/' + d + ' 升，小息时又加进 ' + add + '/' + d + ' 升。现在水壶内有水多少升？还差多少升才装满 1 升？',
        '现有 ' + ans + '/' + d + ' 升，还差 ' + (d - ans) + '/' + d + ' 升',
        ['现有 ' + (start - drink) + '/' + d + ' 升，还差 ' + (d - start + drink) + '/' + d + ' 升',
         '现有 1 升，还差 0 升',
         '现有 ' + (ans - 1) + '/' + d + ' 升，还差 ' + (d - ans + 1) + '/' + d + ' 升'],
        '现有 ＝ ' + start + '/' + d + ' － ' + drink + '/' + d + ' ＋ ' + add + '/' + d + ' ＝ ' + ans + '/' + d + ' 升；离 1 升还差 1 － ' + ans + '/' + d + ' ＝ ' + (d - ans) + '/' + d + ' 升。',
        { mode: 'word', trap: '双问分数加减与补满 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, '看附图直尺，这块橡皮擦的长度是多少毫米（mm）？',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        '由 0 cm 对准至 ' + Math.floor(mm / 10) + ' cm 多 ' + (mm % 10) + ' 小格，即 ' + mm + ' 毫米（' + mm + ' mm）。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, '橡皮擦') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' 厘米（cm）等于多少毫米（mm）？',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 厘米 ＝ 10 毫米，故 ' + cm + ' × 10 ＝ ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '「' + cm + ' 厘米 ' + mm + ' 毫米」等于多少毫米？',
        tot + ' 毫米', [(cm * 100 + mm) + ' 毫米', (cm + mm) + ' 毫米', (tot + 10) + ' 毫米'],
        cm + ' 厘米 ＝ ' + (cm * 10) + ' 毫米，加上 ' + mm + ' 毫米 ＝ ' + tot + ' 毫米。', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' 毫米等于多少厘米多少毫米？',
        cm + ' 厘米 ' + mm + ' 毫米', [mm + ' 厘米 ' + cm + ' 毫米', (cm + 1) + ' 厘米 ' + mm + ' 毫米', '0 厘米 ' + tot + ' 毫米'],
        tot + ' ÷ 10 ＝ ' + cm + ' 厘米余 ' + mm + ' 毫米。', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' 公里（km）等于多少米（m）？',
        (km * 1000) + ' 米', [(km * 100) + ' 米', (km * 10) + ' 米', (km * 10000) + ' 米'],
        '1 公里 ＝ 1 000 米，故 ' + km + ' 公里 ＝ ' + (km * 1000) + ' 米。', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '「' + km + ' 公里 ' + m + ' 米」等于多少米？',
        tot + ' 米', [(km * 100 + m) + ' 米', (km + m) + ' 米', (tot + 100) + ' 米'],
        km + ' 公里 ＝ ' + (km * 1000) + ' 米，加上 ' + m + ' 米 ＝ ' + tot + ' 米。', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' 米等于多少公里多少米？',
        km + ' 公里 ' + m + ' 米', [(km * 10) + ' 公里 ' + m + ' 米', km + ' 公里 ' + (m / 10) + ' 米', (km + 1) + ' 公里 ' + m + ' 米'],
        '每 1 000 米为 1 公里，故 ' + tot + ' 米 ＝ ' + km + ' 公里 ' + m + ' 米。', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['一枚 1 元硬币的厚度', '毫米（mm）', '厘米（cm）', '米（m）', '公里（km）'],
        ['红磡海底隧道的长度', '公里（km）', '厘米（cm）', '毫米（mm）', '分米'],
        ['一本数学课本的厚度', '毫米（mm）', '米（m）', '公里（km）', '升（L）'],
        ['马拉松长跑赛的总距离', '公里（km）', '毫米（mm）', '厘米（cm）', '克（g）']
      ]);
      return H.mkQ(1, '量度「' + pack[0] + '」，最适合用哪一个长度单位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '极薄极细物件用毫米（mm）；长途路程／隧道／马拉松用公里（km）。', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' 米等于多少毫米？',
        (m * 1000) + ' 毫米', [(m * 100) + ' 毫米', (m * 10) + ' 毫米', (m * 10000) + ' 毫米'],
        '1 米 ＝ 100 厘米 ＝ 1 000 毫米，故 ' + m + ' 米 ＝ ' + (m * 1000) + ' 毫米。', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, '运动场跑道一圈长 400 米，要跑完 ' + km + ' 公里，需要跑多少圈？',
        laps + ' 圈', [(laps * 2) + ' 圈', (laps - 1) + ' 圈', (km * 4) + ' 圈'],
        km + ' 公里 ＝ ' + (km * 1000) + ' 米；' + (km * 1000) + ' ÷ 400 ＝ ' + laps + ' 圈。', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, '一条红丝带长 ' + a + ' 毫米，蓝丝带长 ' + b + ' 毫米，两条合共长多少毫米？',
        (a + b) + ' 毫米', [(a - b) + ' 毫米', (a + b) * 10 + ' 毫米', (a + b + 10) + ' 毫米'],
        a + ' ＋ ' + b + ' ＝ ' + (a + b) + ' 毫米。', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, '「半公里」等于多少米？',
        '500 米', ['50 米', '5 000 米', '100 米'],
        '1 公里 ＝ 1 000 米，半公里 ＝ 1 000 ÷ 2 ＝ 500 米。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, '看附图，万字夹并不是对齐 0 cm 刻度！它从 2 cm 开始量度，它的实际长度是多少毫米（mm）？',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        '必须用终点刻度减去起点刻度：' + endMm + ' mm － ' + startMm + ' mm ＝ ' + lenMm + ' mm（切勿直接读终点刻度 ' + endMm + ' mm！）。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, '万字夹'), trap: '断尺量度忘减起点刻度' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '「' + km + ' 公里 ' + m + ' 米」等于多少米？（小心百位要补 0！）',
        tot + ' 米', [(km * 100 + m) + ' 米', (km * 1000 + m * 10) + ' 米', (km + m) + ' 米'],
        km + ' 公里 ＝ ' + (km * 1000) + ' 米，加上 ' + m + ' 米 ＝ ' + tot + ' 米（不是 ' + (km * 100 + m) + ' 米！）。',
        { mode: 'fill', trap: '公里化米漏补百位 0' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, '把「800 毫米、2 米、150 厘米、1 公里」由【短至长】排列（全对才给分）：',
        '800 毫米 ＜ 150 厘米 ＜ 2 米 ＜ 1 公里',
        ['150 厘米 ＜ 800 毫米 ＜ 2 米 ＜ 1 公里', '2 米 ＜ 150 厘米 ＜ 800 毫米 ＜ 1 公里', '1 公里 ＜ 2 米 ＜ 150 厘米 ＜ 800 毫米'],
        '全化成厘米比较：800 毫米＝80 cm ＜ 150 cm ＜ 2 米＝200 cm ＜ 1 公里＝100 000 cm。',
        { mode: 'mc', trap: '混合长度单位排序切勿只看数字' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, '一条铅笔原长 ' + cm + ' 厘米，用去 ' + mm + ' 毫米后，还余下多少「毫米」？',
        ans + ' 毫米', [(cm - mm > 0 ? cm - mm : mm - cm) + ' 毫米', (cm * 100 - mm) + ' 毫米', (ans + 10) + ' 毫米'],
        cm + ' 厘米 ＝ ' + (cm * 10) + ' 毫米；' + (cm * 10) + ' － ' + mm + ' ＝ ' + ans + ' 毫米。',
        { mode: 'fill', trap: '厘米与毫米未统一直接相减' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, '比较「' + km + ' 公里 ' + m + ' 米」与「' + v2 + ' 米」，哪一个较长？相差多少米？',
        v2 + ' 米较长，相差 ' + (v2 - v1) + ' 米',
        ['两者一样长', km + ' 公里 ' + m + ' 米较长，相差 ' + (v2 - v1) + ' 米', v2 + ' 米较长，相差 ' + m + ' 米'],
        km + ' 公里 ' + m + ' 米 ＝ ' + v1 + ' 米，比 ' + v2 + ' 米短了 ' + v2 + ' － ' + v1 + ' ＝ ' + (v2 - v1) + ' 米！',
        { mode: 'mc', trap: '3 km 80 m 误当作 3800 m' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, '每本漫画书厚 ' + mm + ' 毫米，把 ' + n + ' 本相同的漫画书叠在一起，总厚度是多少「厘米」？',
        totCm + ' 厘米', [totMm + ' 厘米', (totMm * 10) + ' 厘米', (totCm + 1) + ' 厘米'],
        '总厚 ＝ ' + mm + ' × ' + n + ' ＝ ' + totMm + ' 毫米 ＝ ' + totCm + ' 厘米（留心题目问厘米！）。',
        { mode: 'fill', trap: '毫米结果忘换算成厘米' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '（列式应用题）远足径全长 ' + targetKm + ' 公里，小明已经行了 ' + walked + ' 米，他还需要多行多少米才到达终点？',
        rem + ' 米', [(walked - targetKm) + ' 米', (rem + 1000) + ' 米', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' 米'],
        targetKm + ' 公里 ＝ ' + (targetKm * 1000) + ' 米；还差 ' + (targetKm * 1000) + ' － ' + walked + ' ＝ ' + rem + ' 米。',
        { mode: 'word', trap: '公里化米再作跨位退位减' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '（列式应用题）把两条各长 ' + len + ' 毫米的色纸条黏接成一条长纸条，中间重叠黏合处长 ' + ov + ' 毫米。黏接后长纸条总长多少毫米？',
        ans + ' 毫米', [(len * 2) + ' 毫米', (len * 2 + ov) + ' 毫米', (len * 2 - 2 * ov) + ' 毫米'],
        '横式：' + len + ' × 2 － ' + ov + ' ＝ 90 － ' + ov + ' ＝ ' + ans + ' 毫米（重叠处只减 1 次！）。',
        { mode: 'word', trap: '重叠黏合须扣减 1 次重叠长度' });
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
      return H.mkQ(1, '把「下午 ' + h + ':' + pad2(m) + '」改写为 24 小时报时制（全对才给分）：',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), '下午 ' + ans],
        '下午时间的「时」加 12，并删去「下午」二字：' + h + ' ＋ 12 ＝ ' + (h + 12) + '，得 ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, '把「上午 ' + h + ':' + pad2(m) + '」改写为 24 小时报时制（全对才给分）：',
        ans, [pad2(h + 12) + ':' + pad2(m), '上午 ' + ans, h + ':' + pad2(m) + '0'],
        '上午 1 时至 11 时直接保留小时数（不足两位补前导 0），并删去「上午」，写作 ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, '看附图 24 小时制电子钟，改写为 12 小时报时制（须写上午／下午，全对才给分）：',
        '下午 ' + h12 + ':' + pad2(m),
        ['上午 ' + h12 + ':' + pad2(m), '下午 ' + h24 + ':' + pad2(m), '下午 ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' ＞ 12，减去 12 得下午 ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' 分钟等于多少秒？',
        (min * 60) + ' 秒', [(min * 100) + ' 秒', (min * 10) + ' 秒', (min + 60) + ' 秒'],
        '1 分钟 ＝ 60 秒，故 ' + min + ' × 60 ＝ ' + (min * 60) + ' 秒。', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '「' + min + ' 分 ' + sec + ' 秒」共是多少秒？',
        tot + ' 秒', [(min * 100 + sec) + ' 秒', (min + sec) + ' 秒', (tot + 60) + ' 秒'],
        min + ' × 60 ＋ ' + sec + ' ＝ ' + (min * 60) + ' ＋ ' + sec + ' ＝ ' + tot + ' 秒。', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' 秒等于多少分多少秒？',
        min + ' 分 ' + sec + ' 秒', [(min - 1) + ' 分 ' + (sec + 60) + ' 秒', (min + 1) + ' 分 ' + sec + ' 秒', '1 分 ' + (tot - 100) + ' 秒'],
        tot + ' ÷ 60 ＝ ' + min + ' 分余 ' + sec + ' 秒。', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, '钟面上的秒针由数字 12 顺时针走到数字 ' + big + '，共经过了多少秒？',
        (big * 5) + ' 秒', [big + ' 秒', (big * 10) + ' 秒', (big * 60) + ' 秒'],
        '秒针走 1 大格是 5 秒，走 ' + big + ' 大格 ＝ ' + big + ' × 5 ＝ ' + (big * 5) + ' 秒。', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, '电影在 ' + pad2(h1) + ':' + pad2(m1) + ' 开始播放，在 ' + pad2(h2) + ':' + pad2(m2) + ' 结束。电影共长多少时间？',
        dh + ' 小时 ' + dm + ' 分钟', [(dh + 1) + ' 小时 ' + dm + ' 分钟', dh + ' 小时 ' + (dm + 15) + ' 分钟', (dh - 1) + ' 小时 ' + dm + ' 分钟'],
        pad2(h2) + ':' + pad2(m2) + ' － ' + pad2(h1) + ':' + pad2(m1) + ' ＝ ' + dh + ' 小时 ' + dm + ' 分钟。', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, '音乐会于 ' + pad2(h1) + ':' + pad2(m1) + ' 开始，历时 ' + dh + ' 小时 ' + dm + ' 分钟，音乐会于何时结束？（用 24 小时报时制作答）',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        '时加时、分加分：' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['跑完 100 米短跑', '秒', '分钟', '小时', '天'],
        ['拍一下手掌', '秒', '分钟', '小时', '星期'],
        ['上一节数学课', '分钟', '秒', '小时', '天']
      ]);
      return H.mkQ(1, '量度「' + pack[0] + '」所需的时间，最适合用哪一个单位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '极短暂动作或短跑用「秒」；一节课约 35 分钟用「分钟」。', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, '同一天内，下列哪一个时刻最「早」？',
        '08:45', ['13:10', '09:05', '18:00'],
        '24 小时制直接比较数字大小，08:45 最小，即最早。', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, '时针在钟面上转完整「2 圈」，刚好经过了多少时间？',
        '1 日（24 小时）', ['12 小时', '2 小时', '60 分钟'],
        '时针转 1 圈是 12 小时，转 2 圈 ＝ 24 小时 ＝ 1 日。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, '把深夜「上午 12:' + pad2(m) + '」改写为 24 小时报时制（全对才给分，小心午夜时分！）：',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        '午夜 12 时是一天的起点，在 24 小时报时制记作「00」时！故上午 12:' + pad2(m) + ' ＝ 00:' + pad2(m) + '（12:' + pad2(m) + ' 是中午！）。',
        { mode: 'mc', trap: '午夜上午 12 时转 24 小时制为 00 时' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, '把中午「下午 12:' + pad2(m) + '」改写为 24 小时报时制（全对才给分）：',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), '下午 12:' + pad2(m)],
        '中午 12 时至 12 时 59 分在 24 小时制保持「12」不加 12，即 12:' + pad2(m) + '（不存在 24:' + pad2(m) + '！）。',
        { mode: 'mc', trap: '中午下午 12 时误加 12 变 24 时' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, '看附图电子钟，用 12 小时报时制写出这个时刻（全对才给分）：',
        '上午 12:' + pad2(m), ['下午 12:' + pad2(m), '上午 00:' + pad2(m), '晚上 00:' + pad2(m)],
        '00:' + pad2(m) + ' 是午夜刚过，用 12 小时报时制记作「上午 12:' + pad2(m) + '」。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX 转 12 小时制为上午 12:XX' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, '展览由「上午 ' + h1 + ':30」开放至「下午 ' + h2 + ':30」，一共开放了多少小时？',
        diffH + ' 小时', [Math.abs(h1 - h2) + ' 小时', (diffH - 1) + ' 小时', (diffH + 1) + ' 小时'],
        '先转 24 小时制：上午 ' + h1 + ':30 ＝ ' + pad2(h1) + ':30，下午 ' + h2 + ':30 ＝ ' + (h2 + 12) + ':30；相减得 ' + diffH + ' 小时（切勿用 ' + h1 + ' － ' + h2 + '！）。',
        { mode: 'fill', trap: '跨中午经过时间忘先转 24 小时制' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, '数学比赛于 14:45 开始，16:20 结束，比赛共进行了多少时间？（小心 1 小时 ＝ 60 分钟！）',
        '1 小时 35 分钟', ['2 小时 25 分钟', '1 小时 75 分钟', '1 小时 25 分钟'],
        '20 分不足减 45 分，向时借 1 小时化 60 分：15:80 － 14:45 ＝ 1 小时 35 分钟（不可借 100！）。',
        { mode: 'mc', trap: '时间退位误当百进制' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, '400 米赛跑中，' + p[0] + '用了 1 分 15 秒，' + p[1] + '用了 80 秒。谁跑得较快？快了多少秒？',
        p[0] + '较快，快了 5 秒', [p[1] + '较快，快了 5 秒', p[0] + '较快，快了 35 秒', '两人一样快'],
        '1 分 15 秒 ＝ 60 ＋ 15 ＝ 75 秒 ＜ 80 秒；用时越少越快，故 ' + p[0] + ' 快了 80 － 75 ＝ 5 秒！',
        { mode: 'mc', trap: '分秒化秒兼赛跑用时越短越快' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '（应用题）话剧表演长 1 小时 45 分钟，于 20:15 圆满结束。话剧是在何时开始的？（用 24 小时报时制作答）',
        '18:30', ['19:30', '18:70', '22:00'],
        '20:15 借 1 小时变 19:75；减去 1 小时 45 分钟 ＝ 18:30 开始。',
        { mode: 'word', trap: '倒推开始时间兼 60 进制退位' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '（应用题）小朗晚上于 22:30 上床睡觉，翌日上午 06:15 起床。他一共睡了多少时间？',
        '7 小时 45 分钟', ['8 小时 15 分钟', '16 小时 15 分钟', '8 小时 45 分钟'],
        '分段计算：22:30 至 24:00（午夜）＝ 1 小时 30 分钟；再加 00:00 至 06:15 ＝ 6 小时 15 分钟；合共 7 小时 45 分钟！',
        { mode: 'word', trap: '跨午夜时间分段计算' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, '看附图量杯，杯内共有多少毫升（mL）的水？',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        '液面正对准刻度 ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' 升（L）等于多少毫升（mL）？',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 升 ＝ 1 000 毫升，故 ' + L + ' 升 ＝ ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '「' + L + ' 升 ' + ml + ' 毫升」等于多少毫升？',
        tot + ' 毫升', [(L * 100 + ml) + ' 毫升', (L + ml) + ' 毫升', (tot + 100) + ' 毫升'],
        L + ' 升 ＝ ' + (L * 1000) + ' 毫升，加上 ' + ml + ' 毫升 ＝ ' + tot + ' 毫升。', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL 等于多少升多少毫升？',
        L + ' 升 ' + ml + ' 毫升', [(L * 10) + ' 升 ' + ml + ' 毫升', L + ' 升 ' + (ml / 10) + ' 毫升', (L + 1) + ' 升 ' + ml + ' 毫升'],
        tot + ' mL ＝ ' + (L * 1000) + ' mL ＋ ' + ml + ' mL ＝ ' + L + ' 升 ' + ml + ' 毫升。', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['一盒纸包柠檬茶（250 单位）', '毫升（mL）', '升（L）', '克（g）', '毫米（mm）'],
        ['一个鱼缸的水量（40 单位）', '升（L）', '毫升（mL）', '公斤（kg）', '米（m）'],
        ['一枝眼药水（15 单位）', '毫升（mL）', '升（L）', '厘米（cm）', '公斤（kg）'],
        ['一个浴缸的容量（180 单位）', '升（L）', '毫升（mL）', '公里（km）', '毫米（mm）']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」，括号内最适合填入哪一个容量单位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '小盒饮品、药水用毫升（mL）；鱼缸、水桶、浴缸用升（L）。', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, '看附图 500 mL 量杯，杯内盛了多少毫升液体？',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        '液面正指 ' + val + ' mL 刻度线。',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, '1 升鲜奶刚好可以倒满多少个容量是 ' + cup + ' 毫升的杯子？',
        cnt + ' 个', [(cnt * 2) + ' 个', (cnt + 1) + ' 个', '10 个'],
        '1 升 ＝ 1 000 毫升；1 000 ÷ ' + cup + ' ＝ ' + cnt + ' 个。', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, '每罐汽水有 ' + each + ' mL，买 ' + n + ' 罐合共有汽水多少 mL？',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' ＝ ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, '量杯里原有 ' + a + ' 毫升水，还要再倒入多少毫升水才刚好是 1 升？',
        need + ' 毫升', [(100 - a > 0 ? 100 - a : need + 100) + ' 毫升', (need - 100) + ' 毫升', (1000 + a) + ' 毫升'],
        '1 升 ＝ 1 000 毫升；1 000 － ' + a + ' ＝ ' + need + ' 毫升。', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, '甲水壶容量是 2 500 毫升，乙水壶容量是 3 升。哪一个水壶容量较大？大多少毫升？',
        '乙水壶较大，大 500 毫升', ['甲水壶较大，大 500 毫升', '两者容量相同', '乙水壶较大，大 1 500 毫升'],
        '3 升 ＝ 3 000 毫升 ＞ 2 500 毫升，大 3 000 － 2 500 ＝ 500 毫升。', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, '「半升」果汁等于多少毫升？',
        '500 毫升', ['50 毫升', '5 毫升', '250 毫升'],
        '1 升 ＝ 1 000 毫升，半升 ＝ 1 000 ÷ 2 ＝ 500 毫升。', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, '把 500 mL 的水完全倒入一个空水壶后，水壶刚好满了。如果再把这壶水全部倒入一个大水盆，水盆只装了一半。这个大水盆的【容量】是多少？',
        '1 升（1 000 mL）', ['500 mL', '250 mL', '2 升'],
        '500 mL 只占大水盆的一半，故大水盆装满可盛 500 × 2 ＝ 1 000 mL ＝ 1 升！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, '看附图量杯（每 1 大格代表 200 mL），水面刚好停在两条刻度线正中央，杯内有多少 mL 水？',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        '每大格代表 200 mL，半格代表 100 mL，故水面指著 ' + val + ' mL！',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: '量杯半格读数（大格 200 的一半是 100）' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '「' + L + ' 升 ' + ml + ' 毫升」等于多少毫升？（小心百位补 0！）',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' 升 ＝ ' + (L * 1000) + ' mL，加上 ' + ml + ' mL ＝ ' + tot + ' mL（不是 ' + (L * 100 + ml) + ' mL！）。',
        { mode: 'fill', trap: '升化毫升漏补百位 0' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, '一桶矿泉水原有 ' + L + ' 升，倒出 ' + drink + ' 毫升后，桶内还余多少毫升？',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' 升 ＝ ' + (L * 1000) + ' 毫升；' + (L * 1000) + ' － ' + drink + ' ＝ ' + rem + ' mL。',
        { mode: 'fill', trap: '升减毫升须先化千位退位' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, '看附图 500 mL 量杯（每大格 100 mL），杯内现有 ' + val + ' mL 水，【还要再加】多少 mL 才刚好倒满至 500 mL？',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 － ' + val + ' ＝ ' + need + ' mL（留心量杯最大刻度是 500 mL，不是 1 L！）。',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: '误将 500 mL 量杯当 1 L 计算' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, '妈妈要把 1 升汤全部装进容量为 300 毫升的汤碗内，最少需要准备多少个汤碗才可把全部汤盛起？',
        '4 个', ['3 个', '5 个', '10 个'],
        '1 000 ÷ 300 ＝ 3（个）… 100（mL）；余下 100 mL 仍需多 1 个碗（进一法），共需 4 个！',
        { mode: 'fill', trap: '容量分装余数进一法' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, '把「1 升 80 毫升、1 800 毫升、2 升、950 毫升」由【大至小】排列（全对才给分）：',
        '2 升 ＞ 1 800 毫升 ＞ 1 升 80 毫升 ＞ 950 毫升',
        ['2 升 ＞ 1 升 80 毫升 ＞ 1 800 毫升 ＞ 950 毫升', '1 800 毫升 ＞ 950 毫升 ＞ 2 升 ＞ 1 升 80 毫升', '950 毫升 ＞ 1 升 80 毫升 ＞ 1 800 毫升 ＞ 2 升'],
        '全化毫升：2 000 mL ＞ 1 800 mL ＞ 1 080 mL ＞ 950 mL。',
        { mode: 'mc', trap: '1 升 80 毫升（1080 mL）小于 1800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '（列式应用题）妈妈把 1 升橙汁和 ' + apple + ' 毫升苹果汁混成杂果宾治，分给 ' + n + ' 位小朋友，每人喝了 ' + cup + ' 毫升，还余下杂果宾治多少毫升？',
        rem + ' 毫升', [(cup * n) + ' 毫升', tot + ' 毫升', (rem + 250) + ' 毫升'],
        '总量 ＝ 1 000 ＋ ' + apple + ' ＝ ' + tot + ' mL；喝去 ' + cup + ' × ' + n + ' ＝ ' + (cup * n) + ' mL；还余 ' + tot + ' － ' + (cup * n) + ' ＝ ' + rem + ' 毫升。',
        { mode: 'word', trap: '升化毫升后先加后乘减' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '（思考题）甲水桶有水 2 升 400 毫升，乙水桶有水 1 升 200 毫升。从甲桶倒出多少毫升水到乙桶，两桶的水就会一样多？',
        move + ' 毫升', ['1 200 毫升', '1 800 毫升', '400 毫升'],
        '甲比乙多 2 400 － 1 200 ＝ 1 200 mL；把多出的一半倒给乙两桶便相等：1 200 ÷ 2 ＝ 600 毫升（切勿倒 1 200 mL！）。',
        { mode: 'word', trap: '移多补少只移相差的一半' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, '看附图磅秤（每 1 大格代表 1 kg，每 1 小格代表 100 g），物件重多少克（g）？',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        '指针指向 ' + Math.floor(g / 1000) + ' kg 多 ' + ((g % 1000) / 100) + ' 小格 ＝ ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' 公斤（kg）等于多少克（g）？',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 公斤 ＝ 1 000 克，故 ' + kg + ' 公斤 ＝ ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '「' + kg + ' 公斤 ' + g + ' 克」等于多少克？',
        tot + ' 克', [(kg * 100 + g) + ' 克', (kg + g) + ' 克', (tot + 100) + ' 克'],
        kg + ' 公斤 ＝ ' + (kg * 1000) + ' 克，加上 ' + g + ' 克 ＝ ' + tot + ' 克。', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' 克等于多少公斤多少克？',
        kg + ' 公斤 ' + g + ' 克', [(kg * 10) + ' 公斤 ' + g + ' 克', kg + ' 公斤 ' + (g / 10) + ' 克', (kg + 1) + ' 公斤 ' + g + ' 克'],
        tot + ' 克 ＝ ' + (kg * 1000) + ' 克 ＋ ' + g + ' 克 ＝ ' + kg + ' 公斤 ' + g + ' 克。', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['一位小学三年级学生的体重（约 30 单位）', '公斤（kg）', '克（g）', '毫米（mm）', '毫升（mL）'],
        ['一粒士多啤梨的重量（约 20 单位）', '克（g）', '公斤（kg）', '升（L）', '米（m）'],
        ['一包家庭装白米（5 单位）', '公斤（kg）', '克（g）', '厘米（cm）', '毫升（mL）'],
        ['一枝铅笔的重量（约 8 单位）', '克（g）', '公斤（kg）', '升（L）', '公里（km）']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」，括号内最适合用哪一个重量单位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '较轻物件（士多啤梨、铅笔、饼干）用克（g）；较重物件（体重、米袋、西瓜）用公斤（kg）。', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' 公斤') : (Math.floor(g / 1000) + ' 公斤 ' + (g % 1000) + ' 克');
      return H.mkQ(1, '看附图 5 kg 磅秤（每 1 小格代表 100 g），这袋水果重多少？',
        lbl, [(g / 100) + ' 公斤', (Math.floor(g / 1000) + 1) + ' 公斤', g + ' 公斤'],
        '指针指在 ' + lbl + '（即 ' + g + ' g）。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, '每包面粉重 ' + packG + ' 克，多少包这样的面粉刚好合共重 1 公斤？',
        cnt + ' 包', [(cnt * 2) + ' 包', (cnt + 1) + ' 包', '10 包'],
        '1 公斤 ＝ 1 000 克；1 000 ÷ ' + packG + ' ＝ ' + cnt + ' 包。', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, '每个苹果重 ' + g + ' 克，' + n + ' 个同样重的苹果共重多少克？',
        tot + ' 克', [(tot + g) + ' 克', (g + n) + ' 克', (tot - g) + ' 克'],
        g + ' × ' + n + ' ＝ ' + tot + ' 克。', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, '一包糖重 ' + a + ' 克，一包盐重 ' + b + ' 克，两包合共重多少公斤多少克？',
        '1 公斤 ' + (tot - 1000) + ' 克', ['1 公斤 ' + tot + ' 克', '2 公斤 ' + (tot - 1000) + ' 克', (tot - 1000) + ' 克'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' 克 ＝ 1 公斤 ' + (tot - 1000) + ' 克。', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, '一包 1 公斤的红豆，用去 ' + sub + ' 克煮红豆沙后，还余下多少克？',
        rem + ' 克', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' 克', (rem - 100) + ' 克', (1000 + sub) + ' 克'],
        '1 000 － ' + sub + ' ＝ ' + rem + ' 克。', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, '比较「1 公斤铁」和「1 000 克棉花」，哪一个较重？',
        '两者一样重', ['1 公斤铁较重', '1 000 克棉花较重', '无法比较'],
        '1 公斤 ＝ 1 000 克，无论材质是铁还是棉花，重量完全相等！', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, '「半公斤」猪肉等于多少克？',
        '500 克', ['50 克', '5 克', '250 克'],
        '1 公斤 ＝ 1 000 克，半公斤 ＝ 500 克。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '「' + kg + ' 公斤 ' + g + ' 克」等于多少克？（小心百位补 0！）',
        tot + ' 克', [(kg * 100 + g) + ' 克', (kg * 1000 + g * 10) + ' 克', (kg + g) + ' 克'],
        kg + ' 公斤 ＝ ' + (kg * 1000) + ' 克，加 ' + g + ' 克 ＝ ' + tot + ' 克（切勿漏写百位 0 变 ' + (kg * 100 + g) + ' 克！）。',
        { mode: 'fill', trap: '公斤化克漏补百位 0' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, '一篮橙连篮共重 ' + tot + ' 克，已知空果篮重 ' + basket + ' 克，这篮橙净重多少克？',
        net + ' 克', [(tot + basket) + ' 克', tot + ' 克', (net - basket) + ' 克'],
        '净重 ＝ 连篮总重 － 空篮重 ＝ ' + tot + ' － ' + basket + ' ＝ ' + net + ' 克。',
        { mode: 'fill', trap: '连容器称重求净重' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, '把一个重 ' + known + ' g 的西瓜和一串提子一起放在附图磅秤上（每小格 100 g），磅秤显示总重。请问这串提子重多少克？',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        '由磅秤读出总重 ＝ ' + totG + ' g；提子重 ＝ ' + totG + ' － ' + known + ' ＝ ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: '读磅秤后扣减已知物件' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, '把「2 公斤 40 克、2 400 克、3 公斤、980 克」由【轻至重】排列（全对才给分）：',
        '980 克 ＜ 2 公斤 40 克 ＜ 2 400 克 ＜ 3 公斤',
        ['980 克 ＜ 2 400 克 ＜ 2 公斤 40 克 ＜ 3 公斤', '3 公斤 ＜ 2 公斤 40 克 ＜ 980 克 ＜ 2 400 克', '2 公斤 40 克 ＜ 980 克 ＜ 2 400 克 ＜ 3 公斤'],
        '全化克比较：980 g ＜ 2 040 g ＜ 2 400 g ＜ 3 000 g。',
        { mode: 'mc', trap: '2 kg 40 g（2040 g）小于 2400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, '一个手提环保袋最多只能承重 ' + limitKg + ' 公斤。把 ' + n + ' 盒各重 ' + boxG + ' 克的饼干放进去，环保袋会超重吗？超重或还可多放多少克？',
        '会超重，超重 ' + (totG - limitKg * 1000) + ' 克',
        ['不会超重，还可多放 250 克', '刚好等于 2 公斤', '会超重，超重 450 克'],
        '5 × 450 ＝ 2 250 克 ＞ 2 000 克（2 公斤），超重 2 250 － 2 000 ＝ 250 克！',
        { mode: 'mc', trap: '限重比较须统一为克' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, '甲包裹重 1 公斤 250 克，比乙包裹「轻」' + diff + ' 克。乙包裹重多少克？',
        b + ' 克', [(a - diff) + ' 克', (b + 100) + ' 克', (a + 1000) + ' 克'],
        '甲较轻即乙较重，用加法：1 250 ＋ ' + diff + ' ＝ ' + b + ' 克（见「轻」切勿误减！）。',
        { mode: 'fill', trap: '逆向比较见轻反加' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '（列式应用题）一盒礼盒装苹果共有 ' + n + ' 个大小一样的苹果，连盒共重 ' + tot + ' 克。已知空礼盒重 ' + box + ' 克，平均每个苹果重多少克？（必须用括号列式）',
        each + ' 克', [Math.round(tot / n) + ' 克', (tot - box) + ' 克', (each + 20) + ' 克'],
        '横式：(' + tot + ' － ' + box + ') ÷ ' + n + ' ＝ ' + (tot - box) + ' ÷ ' + n + ' ＝ ' + each + ' 克（切勿忘减空盒重直接除！）。',
        { mode: 'word', trap: '先减空盒再均分（必须加括号）' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '（思考题）天平显示 1 个西瓜的重量刚好等于 4 个相同苹果的重量。如果每个苹果重 ' + apple + ' 克，那么 1 个西瓜和 2 个苹果合共重多少克？',
        tot + ' 克', [melon + ' 克', (apple * 5) + ' 克', (apple * 8) + ' 克'],
        '1 个西瓜 ＋ 2 个苹果 ＝ 4 ＋ 2 ＝ 6 个苹果的重量：' + apple + ' × 6 ＝ ' + tot + ' 克！',
        { mode: 'word', trap: '等量代换求总重量' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, '把「' + d + ' 元 ' + c + ' 角」写成香港商店常见的标价形式（两位小数）：',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 角 ＝ 10 仙 ＝ $0.10，故 ' + d + ' 元 ' + c + ' 角写作 ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, '文具标价牌写著「$' + d + '.' + c + '0」，即是多少元多少角？',
        d + ' 元 ' + c + ' 角', [d + ' 元 ' + (c * 10) + ' 角', c + ' 元 ' + d + ' 角', d + ' 元 ' + c + ' 仙'],
        '小数点后第一位代表「角」（毫），故是 ' + d + ' 元 ' + c + ' 角。', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, '一支圆珠笔售 ' + d1 + ' 元 ' + c1 + ' 角，一本簿售 ' + d2 + ' 元 ' + c2 + ' 角，共须付多少元？',
        tot.toFixed(1) + ' 元', [H.rd(tot + 1, 1).toFixed(1) + ' 元', H.rd(tot - 1, 1).toFixed(1) + ' 元', H.rd(tot + 0.2, 1).toFixed(1) + ' 元'],
        '元对元、角对角相加：' + d1 + '.' + c1 + ' ＋ ' + d2 + '.' + c2 + ' ＝ ' + tot.toFixed(1) + ' 元。', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, '计算：$' + d1 + '.' + c1 + '0 ＋ $' + d2 + '.' + c2 + '0 ＝',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' 角 ＋ ' + c2 + ' 角 ＝ ' + (c1 + c2) + ' 角（进 1 元余 ' + (c1 + c2 - 10) + ' 角），总计 $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, '计算：$' + d1 + '.' + c1 + '0 － $' + d2 + '.' + c2 + '0 ＝',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' 角不够减 ' + c2 + ' 角，向元位退 1 元作 10 角：$' + d1 + '.' + c1 + '0 － $' + d2 + '.' + c2 + '0 ＝ $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, '多少个「5 角（$0.50）」硬币合起来刚好等于 ' + dollars + ' 元？',
        (dollars * 2) + ' 个', [dollars + ' 个', (dollars * 5) + ' 个', (dollars * 10) + ' 个'],
        '2 个 5 角 ＝ 1 元，故 ' + dollars + ' 元需要 ' + dollars + ' × 2 ＝ ' + (dollars * 2) + ' 个 5 角硬币。', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, '一张 ' + note + ' 元港币纸币，刚好可以换成多少张 ' + small + ' 元纸币？',
        cnt + ' 张', [(cnt * 2) + ' 张', (cnt + 1) + ' 张', (cnt - 1) + ' 张'],
        note + ' ÷ ' + small + ' ＝ ' + cnt + ' 张。', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, '钱包里有 ' + n5 + ' 个 5 元、' + n2 + ' 个 2 元和 ' + n50c + ' 个 5 角硬币，共有多少元？',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' ＋ ' + (n2 * 2) + ' ＋ ' + (n50c * 0.5).toFixed(1) + ' ＝ $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, '买一本故事书售 $' + price.toFixed(2) + '，付一张 50 元纸币，应找回多少元？',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 － $' + price.toFixed(2) + ' ＝ $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, '同款水壶在甲店售 $' + p1.toFixed(2) + '，在乙店售 $' + p2.toFixed(2) + '。乙店比甲店便宜多少元？',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' － $' + p2.toFixed(2) + ' ＝ $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, '香港现时流通的法定硬币中，【没有】以下哪一种面值？',
        '3 元', ['2 元', '5 角', '10 元'],
        '香港流通硬币有 1 角、2 角、5 角、1 元、2 元、5 元、10 元，没有 3 元硬币。', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, '小晴买了蛋挞 $' + a.toFixed(2) + '、果汁 $' + b.toFixed(2) + ' 和面包 $' + c.toFixed(2) + '，共须付多少元？',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 ＋ 8.80 ＋ 4.70 ＝ $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, '买一个书包售 $' + price.toFixed(2) + '，付一张 100 元纸币，应找回多少元？（小心借元作角退位！）',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '把 $100 写作 $100.00，向元位退 1：$100.00 － $' + price.toFixed(2) + ' ＝ $' + change.toFixed(2) + '（切勿误算 $' + wrong.toFixed(2) + '！）。',
        { mode: 'fill', trap: '整元减元角忘退 1 元' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, '一本画册售 ' + a + ' 元，一盒颜色笔售 $' + b.toFixed(2) + '，两样合共售多少元？',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' 元即 $' + a + '.00，小数点对齐相加：$' + a + '.00 ＋ $' + b.toFixed(2) + ' ＝ $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: '整元与元角小数点未对齐' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, '一只玩具模型售 $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + '现在只有 $' + have.toFixed(2) + '，他还欠多少元才够买？',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        '还欠 ＝ $' + price.toFixed(2) + ' － $' + have.toFixed(2) + ' ＝ $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: '元角退位求欠款' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, '小食部价目表：三明治 $12.80、热巧克力 $9.50、沙律 $25.00。小朗只买了一客三明治和一杯热巧克力，共须付多少元？',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        '沙律价钱属多余资讯，总价 ＝ $12.80 ＋ $9.50 ＝ $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: '价目表多余资讯干扰' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, '把「' + d + ' 元 ' + c + ' 角」写成标价时，小明写了「$' + d + '.0' + c + '」，这样写对吗？正确应写甚么？',
        '不对，应写作 $' + d + '.' + c + '0',
        ['正确，就是 $' + d + '.0' + c, '不对，应写作 $' + d + '.00' + c, '不对，应写作 $0.' + d + c],
        c + ' 角 ＝ ' + (c * 10) + ' 仙，应写在十分位作 $' + d + '.' + c + '0（$' + d + '.0' + c + ' 是 ' + c + ' 仙！）。',
        { mode: 'mc', trap: '元角误写成元仙（$X.0Y vs $X.Y0）' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, '买文具共需 $' + price.toFixed(2) + '，嘉欣付了【两张 20 元】纸币，应找回多少元？',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '两张 20 元共付 $40.00；找回 ＝ $40.00 － $' + price.toFixed(2) + ' ＝ $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: '多张纸币总付款额计算' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '（列式应用题）超市优惠「买满 $50 即减 $5」。妈妈买了 $28.50 的水果和 $26.80 的鲜奶，付 100 元纸币，应找回多少元？（必须用括号列式）',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        '横式：100 － (28.50 ＋ 26.80 － 5) ＝ 100 － 50.30 ＝ $' + change.toFixed(2) + '。',
        { mode: 'word', trap: '满额扣减与整百元小数找回' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '（列式应用题）每盒巧克力售 $' + p.toFixed(2) + '，爸爸买了 2 盒，付了一张 50 元纸币，应找回多少元？',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 盒共需 $' + p.toFixed(2) + ' ＋ $' + p.toFixed(2) + ' ＝ $' + tot.toFixed(2) + '；找回 $50.00 － $' + tot.toFixed(2) + ' ＝ $' + change.toFixed(2) + '。',
        { mode: 'word', trap: '两件同价货品合计再找回' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, '观察附图中的两条直线 A 和 B，它们互相之间是甚么关是？',
        '互相平行（是一组平行线）', ['互相垂直', '会相交成一个锐角', '弯曲的线'],
        '直线 A 与 B 无论向两端怎样延长都永不相交，且垂直距离处处相等，是一组平行线。',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, '附图中两条直线相交成一个直角（90°），这两条直线称为甚么？',
        '垂直线（互相垂直）', ['平行线（互相平行）', '曲线', '弧线'],
        '相交成直角的两条直线称为「垂直线」；永不相交的才叫「平行线」。',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, '在同一平面上，关于「一组平行线」的定义，下列哪一项最准确？',
        '两条直线永不相交，且它们之间的垂直距离处处相等',
        ['两条线段只要目前没有碰在一起就是平行线', '两条长度必须完全一样的线段', '两条必须水平摆放的直线'],
        '平行线的关键在于「无限延长永不相交」且「垂直距离处处相等」，不限长度亦不限必须水平。', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['笔直的港铁路轨两条铁轨', '直尺上下两条平直的边缘', '斑马线上的白色直条', '长方形黑板上下两条边框']);
      return H.mkQ(1, '下列哪一个生活实例最能代表「平行线」？',
        good, ['剪刀张开的两片刀刃', '时钟 3 时正的时针和分针', '英文字母「V」的两条笔画'],
        good + ' 之间的距离处处相等且不会相交，是平行线的实例。', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, '一个长方形共有多少组互相平行的对边？',
        '2 组', ['1 组', '4 组', '0 组'],
        '长方形有「上下」1 组和「左右」1 组，合共 2 组平行对边。', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, '看附图的梯形，它共有多少组互相平行的边？是哪两条？',
        '只有 1 组（上边 A 和下边 C）', ['有 2 组（A 与 C，以及 B 与 D）', '有 4 组', '没有平行边'],
        '梯形只有一组对边平行（A // C）；两腰 B 与 D 向上延长最终会相交。',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, '一个三角形最多可以有多少组互相平行的边？',
        '0 组（没有平行边）', ['1 组', '2 组', '3 组'],
        '三角形任意两条边都会在顶点相交，因此绝不可能有平行边！', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, '一个「正六边形」共有多少组互相平行的对边？',
        '3 组', ['2 组', '6 组', '1 组'],
        '正六边形 6 条边两两相对平行，共 6 ÷ 2 ＝ 3 组平行线。', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, '直线 A 和直线 B 互相平行。如果在左端量得两线之间的垂直距离是 ' + d + ' cm，那么向右移动 20 cm 后，两线之间的垂直距离是多少 cm？',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        '平行线之间处处等距，无论向右移多远，垂直距离依然是 ' + d + ' cm！', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, '要准确画出已知直线的一条平行线，通常利用哪一组几何工具配合滑动来画？',
        '一把直尺和一个直角三角尺', ['只需一个圆规', '只需一块橡皮擦', '只需量角器'],
        '把三角尺一条直角边靠紧直尺滑动平移，即可准确画出平行线。', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, '在标准印刷大写英文字母中，下列哪一个字母包含一组「平行线」？',
        good, ['L', 'T', 'V'],
        '字母 ' + good + ' 内含互相平行的笔画；L、T 只有垂直线，V 两边相交。', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, '两条向右上方倾斜 45° 的直线，它们之间距离处处相等。它们是平行线吗？',
        '是，平行线可以是水平、垂直或任何倾斜方向',
        ['不是，平行线必须是水平线', '不是，斜线一定不是平行线', '只有垂直线才算平行线'],
        '只要在同一平面上永不相交，任何方向（横、竖、斜）都可以是平行线！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, '看附图两条绿色线段，它们现在没有相交，它们是不是平行线？为甚么？',
        '不是，因为两边距离渐渐收窄，向右延长后必定会相交',
        ['是，因为图中两条线没有碰到一起', '是，因为它们都是直线', '无法判断'],
        '判断是否平行必须看「无限延长」后会否相交！附图左阔右窄，延长必交，不是平行线！',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: '短线段目前未相交误当平行线' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, '线段甲长 3 cm，线段乙长 10 cm，两条线段水平摆放且相距处处为 4 cm。它们互相平行吗？',
        '互相平行（平行与线段长短无关）', ['不平行，因为长度不相等', '不平行，因为太短了', '只能算垂直'],
        '平行只看方向是否一致及延长后是否永不相交，与两条线段本身的长短完全无关！',
        { mode: 'mc', trap: '误以为平行线段必须等长' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, '在同一平面上，直线 A 垂直于直线 C，直线 B 也垂直于直线 C（A 与 B 是不同直线）。请问直线 A 和直线 B 是甚么关是？',
        '互相平行', ['互相垂直', '相交成锐角', '没有任何关是'],
        '在同一平面内，同时垂直于同一条直线的两条直线必然「互相平行」（例如梯子的两条直脚都垂直于横木）。',
        { mode: 'mc', trap: '两线同垂直于第三线必互相平行' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, '两条平行线之间的垂直距离是 ' + d + ' cm。在两条平行线之间画一条「斜线段」连接两线，这条斜线段的长度一定是怎样？',
        '大于 ' + d + ' cm', ['等于 ' + d + ' cm', '小于 ' + d + ' cm', '一定是 ' + (d * 2) + ' cm'],
        '两平行线之间「垂直线段最短」，任何斜连接的线段必定比垂直距离 ' + d + ' cm 更长！',
        { mode: 'mc', trap: '平行线间垂线段最短' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, '在大写字母「E」中，上、中、下三条水平线段彼此之间都互相平行。它们合共可以配成多少对平行线？',
        '3 对（上配中、中配下、上配下）', ['1 对', '2 对', '6 对'],
        '3 条互相平行的直线两两配对：第 1 与第 2、第 2 与第 3、第 1 与第 3，共 3 对！',
        { mode: 'mc', trap: '3 条平行线可配成 3 对而非 2 对' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, '在两条水平平行线之间，画出 3 条垂直线段连接上下两线。这 3 条垂直线段的长度和位置关是是怎样？',
        '长度完全相等，而且彼此互相平行',
        ['长度各不相同，但互相平行', '长度相等，但会互相相交', '只有中间那一条最长'],
        '平行线间处处等距，且同垂直于底线的线段互相平行，故 3 条垂直线段既等长又互相平行！',
        { mode: 'mc', trap: '平行线间所有垂线段既等长又平行' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '（思考题）在同一平面上，把「两组不同方向的平行线」互相交叉叠在一起，它们在中间围出来的四边形「必定」属于哪一种图形？',
        '平行四边形', ['梯形', '正方形', '三角形'],
        '围出来的四边形刚好有「两组对边平行」，故必定属于平行四边形（若两组垂直则是长方形或正方形，但仍属平行四边形）！',
        { mode: 'mc', trap: '两组平行线相交必围出平行四边形' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '（思考题）在一个正五边形中，共有多少组互相平行的边？（小心正奇数边形！）',
        '0 组（没有互相平行的边）', ['1 组', '2 组', '5 组'],
        '只有正「偶数」边形（正四边形、正六边形、正八边形…）才有平行对边；正五边形没有任何两条边平行！',
        { mode: 'mc', trap: '正奇数边形没有平行对边' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, '关于「平行四边形」，下列哪一项是它必定具备的特性？',
        '有两组对边分别平行，且对边长度相等',
        ['只有一组对边平行', '四条边必定全部相等', '四个角必定都是直角'],
        '平行四边形有两组对边平行且相等、对角相等；但不一定有直角或四边全等。', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, '一个四边形如果「只有一组对边平行」，它称为甚么图形？',
        '梯形', ['平行四边形', '长方形', '正方形'],
        '只有一组对边平行的四边形是梯形。', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, '一个平行四边形其中两条相邻的边分别长 ' + a + ' cm 和 ' + b + ' cm，另外两条边分别长多少 cm？',
        a + ' cm 和 ' + b + ' cm', [a + ' cm 和 ' + a + ' cm', b + ' cm 和 ' + b + ' cm', (a + b) + ' cm 和 ' + b + ' cm'],
        '平行四边形对边相等，故对面两条边分别仍是 ' + a + ' cm 和 ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, '一个平行四边形的相邻两边分别长 ' + a + ' 厘米和 ' + b + ' 厘米，它四条边的总长度（周长）是多少厘米？',
        p + ' 厘米', [(a + b) + ' 厘米', (a * b) + ' 厘米', (2 * a + b) + ' 厘米'],
        '对边相等，总长度 ＝ (' + a + ' ＋ ' + b + ') × 2 ＝ ' + p + ' 厘米。', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, '一个「直角梯形」内共有多少个直角？',
        '2 个', ['1 个', '3 个', '4 个'],
        '梯形上下底平行，若一条腰垂直于底，必同时与上下底各成一个直角，共 2 个直角！', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, '「等腰梯形」除了只有一组对边平行外，还有甚么特别性质？',
        '两条不平行的腰长度相等', ['上底和下底长度相等', '四条边全部相等', '四个角都是直角'],
        '等腰梯形的两条斜腰长度相等（但上下底不可相等，否则变成平行四边形！）。', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, '按香港小学数学分类，以下哪一种四边形【属于】平行四边形？',
        '长方形和正方形都属于平行四边形',
        ['只有斜斜的才算平行四边形，长方形不算', '梯形属于平行四边形', '只有正方形算，长方形不算'],
        '长方形和正方形都有两组对边平行，故完全符合平行四边形的定义！', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, '小明想用 4 枝饮管砌一个平行四边形，下列哪一组饮管长度【可以】围成平行四边形？',
        '6 cm、6 cm、9 cm、9 cm', ['5 cm、6 cm、7 cm、8 cm', '4 cm、4 cm、4 cm、8 cm', '5 cm、5 cm、6 cm、9 cm'],
        '平行四边形对边必须相等，故 4 枝饮管需为两对相等长度（6、6、9、9）。', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, '想砌一个「等腰梯形」，下列哪一组边长最合适？',
        '上底 5 cm、下底 9 cm、两腰各 6 cm',
        ['上底 7 cm、下底 7 cm、两腰各 6 cm', '四条边都是 6 cm', '上底 5 cm、下底 9 cm、两腰 4 cm 和 7 cm'],
        '等腰梯形必须「两腰相等」且「上下底不等长」（若上下底同为 7 cm 则成平行四边形！）。', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, '在一个梯形中，互相平行的那一组对边称为甚么？',
        '上底和下底', ['两条腰', '对角线', '高和斜边'],
        '梯形中互相平行的那一对边是「上底」和「下底」（即使梯形打横放，平行对边仍是上下底！）。', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, '伸缩铁闸、衣架架子常设计成「平行四边形」网格，是利用了平行四边形的甚么特性？',
        '容易拉动变形（不具稳定性）', ['绝对不会变形（具稳定性）', '只有一组平行边', '四个角固定是直角'],
        '三角形具稳定性不易变形；平行四边形易于活动伸缩变形，适合做伸缩闸门。', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, '平行四边形和梯形都有多少条边和多少个角？',
        '4 条边、4 个角', ['3 条边、3 个角', '4 条边、2 个角', '5 条边、5 个角'],
        '两者都属于四边形，各有 4 条直边和 4 个角。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, '在钉子板上围了一个长方形（上底长 5 格、下底长 5 格）。如果只把右上角的橡筋向右拉长 2 格（变成上底 7 格、下底 5 格），它会变成甚么四边形？',
        '直角梯形', ['平行四边形', '正方形', '菱形'],
        '上下底仍然平行但长度不再相等（7 ≠ 5），且左边保留两个直角，故变成「直角梯形」！',
        { mode: 'mc', trap: '钉子板拉动单一顶点令平行四边形变梯形' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, '一个梯形「最多」可以有多少个直角？',
        '2 个', ['1 个', '3 个', '4 个'],
        '若一个四边形有 3 个直角，第 4 个角也必为直角，便成为长方形（两组对边平行，不再是梯形！）。故梯形最多只有 2 个直角！',
        { mode: 'mc', trap: '梯形不可能有 3 个或 4 个直角' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, '一个梯形「最多」可以有多少条边的长度相等？',
        '3 条', ['2 条', '4 条', '0 条'],
        '若 4 条边全相等就是菱形／正方形（两组平行边，不是梯形）；但「上底 ＝ 左腰 ＝ 右腰」的等腰梯形可以有 3 条边相等！',
        { mode: 'mc', trap: '梯形最多 3 条边相等（4 条则变菱形）' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, '把一个梯形旋转 90° 打横摆放，使互相平行的对边变成左边和右边。它还是一个梯形吗？',
        '是，图形的形状不会因旋转方向而改变', ['不是，梯形的平行边必须在上下', '变成平行四边形', '变成长方形'],
        '只要仍「只有一组对边平行」，无论旋转到甚么角度，它依然是梯形！',
        { mode: 'mc', trap: '图形旋转后形状不变' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, '把长方形框架推斜变成一般平行四边形，它的四条边长度和四个角有甚么变化？',
        '四条边长度不变；四个直角变成两个锐角和两个钝角',
        ['四条边变短了；四个角仍是直角', '对边不再相等；变成梯形', '四条边变长了；出现两个直角'],
        '框架边长没变，故对边仍然相等且平行；但 4 个 90° 变成 2 个锐角和 2 个钝角。',
        { mode: 'mc', trap: '框架拉斜边长不变而角变' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, '在「正方形、长方形、一般平行四边形、直角梯形、等腰梯形」中，共有多少种图形具有「两组对边平行」？（全对才给分）',
        '3 种（正方形、长方形、一般平行四边形）', ['1 种（只有一般平行四边形）', '2 种（长方形和正方形）', '5 种全部都有'],
        '两种梯形都只有一组平行边；正方形、长方形与一般平行四边形共有 3 种具两组平行边。',
        { mode: 'mc', trap: '四边形家族分类易漏计正方形和长方形' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '（应用题）一个等腰梯形的上底长 ' + top + ' cm、下底长 ' + bot + ' cm，其中一条腰长 ' + leg + ' cm。用一条长 30 cm 的丝带围绕这个等腰梯形外围一圈，丝带足够吗？余下或欠缺多少 cm？',
        '足够，余下 ' + (30 - p) + ' cm', ['不足够，欠 ' + (30 - p) + ' cm', '足够，余下 ' + (30 - top - bot - leg) + ' cm', '刚好用完'],
        '等腰梯形两腰均长 ' + leg + ' cm，周长 ＝ ' + top + ' ＋ ' + bot + ' ＋ ' + leg + ' ＋ ' + leg + ' ＝ ' + p + ' cm ＜ 30 cm，余下 30 － ' + p + ' ＝ ' + (30 - p) + ' cm。',
        { mode: 'word', trap: '等腰梯形须加两条腰求周长' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '（思考题）从一个上底 ' + top + ' cm、下底 ' + bot + ' cm、左腰 ' + leg + ' cm 的梯形中，沿平行于左腰的方向剪一刀，分出一个平行四边形和一个三角形。这个三角形的底边长多少 cm？',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        '分出的平行四边形上下底都是 ' + top + ' cm，故原下底剩下的部分（即三角形的底）＝ ' + bot + ' － ' + top + ' ＝ ' + (bot - top) + ' cm！',
        { mode: 'word', trap: '梯形分割平行四边形与三角形底边关是' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, '看附图三角形的三条边长，这是一个甚么三角形？',
        '等边三角形', ['不等边三角形', '直角三角形', '钝角三角形'],
        '三条边都长 ' + s + ' cm（三边全等），故是等边三角形。',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, '看附图三角形的边长，这是一个甚么三角形？',
        '等腰三角形', ['等边三角形', '不等边三角形', '直角三角形'],
        '有两条边长度相等（各 ' + leg + ' cm），另一条不同，是等腰三角形。',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, '看附图，这个三角形有一个直角且三边长度各不相同（6 cm、8 cm、10 cm），它称为甚么三角形？',
        '直角三角形', ['等边三角形', '等腰三角形', '等腰直角三角形'],
        '有一个直角且三边不等，属于直角三角形（非等腰）。',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, '看附图，这个三角形有一个直角，且夹直角的两条边均长 ' + s + ' cm。它同时具备哪两种三角形身分？',
        '等腰直角三角形（既是等腰，也是直角三角形）',
        ['等边直角三角形', '不等边直角三角形', '只是等腰三角形，不是直角三角形'],
        '既有两边相等又有一个直角，称为「等腰直角三角形」。',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, '一个等边三角形的一条边长 ' + s + ' 厘米，它的周长是多少厘米？',
        p + ' 厘米', [(s * 4) + ' 厘米', (s * 2) + ' 厘米', (s + 3) + ' 厘米'],
        '等边三角形三边相等：' + s + ' × 3 ＝ ' + p + ' 厘米。', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, '用一条长 ' + p + ' cm 的铁线刚好围成一个等边三角形，它的边长是多少 cm？',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        '边长 ＝ ' + p + ' ÷ 3 ＝ ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, '一个等腰三角形的底长 ' + base + ' cm，其中一条腰长 ' + leg + ' cm，它的周长是多少 cm？',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        '两条腰都是 ' + leg + ' cm，周长 ＝ ' + leg + ' ＋ ' + leg + ' ＋ ' + base + ' ＝ ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, '一个等腰三角形的周长是 ' + p + ' cm，底边长 ' + base + ' cm，每条腰长多少 cm？',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        '腰长 ＝ (' + p + ' － ' + base + ') ÷ 2 ＝ ' + (p - base) + ' ÷ 2 ＝ ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, '自行车车架、桥梁钢架常造成「三角形」结构，是利用了三角形的甚么特性？',
        '稳固不易变形（具稳定性）', ['容易拉长缩短', '三条边一定一样长', '一定有直角'],
        '三角形三边长度固定后形状不能改变，具有极高的稳定性。', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, '一个等边三角形的三个内角有甚么特性？',
        '三个角全部相等（都是锐角）', ['有一个直角和两个锐角', '有一个钝角和两个锐角', '三个角大小不同'],
        '等边三角形三边相等、三角也完全相等（都是 60° 锐角）。', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, '下列哪一组边长围成的是「不等边三角形」？',
        '5 cm、7 cm、9 cm', ['6 cm、6 cm、8 cm', '7 cm、7 cm、7 cm', '5 cm、5 cm、8 cm'],
        '5、7、9 三条边长度全不相同，故是不等边三角形。', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, '桌面有 4 cm、7 cm、7 cm、10 cm 四枝饮管，要选 3 枝砌成一个等腰三角形，可以怎样选？',
        '选 7 cm、7 cm 和 4 cm（或 7 cm、7 cm 和 10 cm）',
        ['选 4 cm、7 cm 和 10 cm', '只能用 4 枝一起砌', '无法砌成等腰三角形'],
        '必须包含两枝相等的 7 cm 作腰，配 4 cm 或 10 cm 作底均可（7＋7＞10）。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, '按照香港小学数学分类定义，下列哪一句说法是「正确」的？',
        '所有等边三角形都属于等腰三角形',
        ['等边三角形不属于等腰三角形', '所有等腰三角形都是等边三角形', '等边三角形可以是直角三角形'],
        '等腰三角形定义为「至少有两条边相等」，等边三角形三边相等，当然满足「至少两边相等」，故必定属于等腰三角形！',
        { mode: 'mc', trap: '香港集合包含定义：等边属等腰' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, '一个三角形「最多」可以有多少个直角？',
        '1 个', ['2 个', '3 个', '0 个'],
        '如果有 2 个直角，两条边会互相平行而无法相交成第三个顶点（且内角和超过 180°），故最多只能有 1 个直角！',
        { mode: 'mc', trap: '三角形最多只有 1 个直角' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, '小晴说：「我可以画出一个【等边直角三角形】。」你同意吗？为甚么？',
        '不同意，等边三角形三个角相等（都是锐角），不可能有直角',
        ['同意，把等边三角形拉正就有直角', '同意，正方形剪一半就是等边直角三角形', '不同意，等边三角形有钝角'],
        '正方形剪一半是「等腰」直角三角形（斜边比直角边长），绝不是等边直角三角形！等边三角形必定三个角都是 60° 锐角！',
        { mode: 'mc', trap: '等腰直角误作等边直角' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, '下列哪一组长度的饮管「不能」围成一个三角形？（留心两短边之和！）',
        '3 cm、4 cm、8 cm', ['4 cm、5 cm、6 cm', '5 cm、5 cm、8 cm', '6 cm、7 cm、10 cm'],
        '3 ＋ 4 ＝ 7 ＜ 8，两条短边加起来还不够最长边长，无法合拢围成三角形！',
        { mode: 'mc', trap: '两短边之和须大于第三边' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, '用长 4 cm、5 cm 和 9 cm 的三枝饮管首尾相连，能否围成一个三角形？',
        '不能，因为 4 ＋ 5 ＝ 9，只会叠成一条直线',
        ['可以，围成不等边三角形', '可以，围成直角三角形', '可以，围成等腰三角形'],
        '两短边之和必须「严格大于」第三边（4 ＋ 5 ＝ 9 只能拉平叠成直线，围不出三角形！）。',
        { mode: 'mc', trap: '两短边和等于第三边仍不能成三角形' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, '一个等腰三角形其中两条边分别长 3 cm 和 7 cm，这个等腰三角形的周长是多少 cm？（小心验证能否围成！）',
        '17 cm', ['13 cm', '13 cm 或 17 cm 都可以', '10 cm'],
        '若腰为 3 cm：3 ＋ 3 ＝ 6 ＜ 7 围不成三角形！故腰必须是 7 cm，三边为 7、7、3，周长 ＝ 7 ＋ 7 ＋ 3 ＝ 17 cm！',
        { mode: 'fill', trap: '等腰三角形两边求周长须用三边不等式筛除假解' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '（列式应用题）把一条刚好围成边长 ' + sqS + ' cm 正方形的铁线拆开，改围成一个等边三角形，这个等边三角形的边长是多少 cm？',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        '铁线总长 ＝ ' + sqS + ' × 4 ＝ ' + p + ' cm；等边三角形边长 ＝ ' + p + ' ÷ 3 ＝ ' + triS + ' cm。',
        { mode: 'word', trap: '周长守恒跨图形转换' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '（思考题）信封内藏著一个三角形，只露出「一个锐角」，这个三角形可能是哪一种？',
        '锐角、直角或钝角三角形都有可能',
        ['一定是锐角三角形', '一定是等边三角形', '一定不是钝角三角形'],
        '任何三角形都至少有 2 个锐角！所以单凭露出 1 个锐角无法确定其余两角，三种三角形皆有可能！',
        { mode: 'mc', trap: '任何三角形至少有两个锐角' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['校门', '操场', '图书馆', '音乐室', '凉亭', '饭堂', '视艺室', '礼堂', '花园'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, '北方'], [7, '南方'], [5, '东方'], [3, '西方']]);
      return H.mkQ(1, '看附图校园地图，「' + m.items[pack[0]] + '」在「' + m.items[4] + '」的哪一个方向？',
        pack[1], ['北方', '南方', '东方', '西方'].filter(function (x) { return x !== pack[1]; }),
        '以' + m.items[4] + '为中心，' + m.items[pack[0]] + '位于它的' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, '北方'], [7, '南方'], [5, '东方'], [3, '西方']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, '看附图，位于「' + m.items[4] + '」的【' + pack[1] + '】是甚么地方？',
        m.items[pack[0]], bads,
        '由' + m.items[4] + '望向' + pack[1] + '正是' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, '在一般标准地图上，如果正上方是「北方」，那么正左方和正右方分别是甚么方向？',
        '左方是西方，右方是东方', ['左方是东方，右方是西方', '左方是南方，右方是北方', '左方是北方，右方是南方'],
        '标准地图口诀：「上北、下南、左西、右东」。', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['东方', '西方'], ['西方', '东方'], ['北方', '南方'], ['南方', '北方']]);
      return H.mkQ(1, '与「' + pack[0] + '」完全相反的方向是哪一方？',
        pack[1], [pack[0], pack[0] === '东方' || pack[0] === '西方' ? '北方' : '东方', pack[0] === '东方' || pack[0] === '西方' ? '南方' : '西方'],
        '东对西、南对北，故相反方向为' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, '看附图，小明从「' + m.items[0] + '」出发，先向东走 1 格，再向南走 1 格，他会到达甚么地方？',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' →（向东）' + m.items[1] + ' →（向南）' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, '看附图，小晴从「' + m.items[6] + '」出发，先向北走 2 格，再向东走 1 格，到达甚么地方？',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' 向北 2 格到 ' + m.items[0] + '，再向东 1 格到 ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, '看附图，从「' + m.items[6] + '」出发沿方格边走（不可斜走），要到达「' + m.items[2] + '」，下列哪一条路线正确？',
        '向东走 2 格，再向北走 2 格',
        ['向西走 2 格，再向北走 2 格', '向东走 2 格，再向南走 2 格', '向东走 1 格，再向北走 2 格'],
        m.items[6] + '在左下角，' + m.items[2] + '在右上角，须向东 2 格、向北 2 格。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, '在户外使用指南针辨认方向时，标示「N」的磁针一端永远指向哪一个方向？',
        '北方', ['南方', '东方', '西方'],
        '英文 N 代表 North（北方），S 代表 South（南方），E 代表 East（东方），W 代表 West（西方）。', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, '方格地图上每走 1 格代表实际距离 ' + stepM + ' 米。嘉欣先向北走 2 格，再向东走 ' + (steps - 2) + ' 格，她一共走了多少米？',
        dist + ' 米', [(stepM * 2) + ' 米', steps + ' 米', (dist + stepM) + ' 米'],
        '共走了 ' + steps + ' 格：' + stepM + ' × ' + steps + ' ＝ ' + dist + ' 米。', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['北', '东'], ['东', '南'], ['南', '西'], ['西', '北']]);
      return H.mkQ(1, '你原本面向「' + pack[0] + '方」，向右转一个直角后，现在面向哪一个方向？',
        pack[1] + '方', [pack[0] + '方', pack[1] === '东' || pack[1] === '西' ? '南方' : '西方', pack[1] === '东' ? '西方' : '东方'],
        '向右转 ＝ 顺时针转 90°（北→东→南→西→北），由' + pack[0] + '方转向' + pack[1] + '方。', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, '看附图，「' + m.items[8] + '」在「' + m.items[2] + '」的哪一个方向？',
        '南方', ['北方', '东方', '西方'],
        m.items[8] + '在' + m.items[2] + '的正下方，故在南方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, '看附图，「' + m.items[3] + '」在「' + m.items[5] + '」的哪一个方向？',
        '西方', ['东方', '北方', '南方'],
        m.items[3] + '在' + m.items[5] + '的正左方，故在西方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, '看附图，志豪从「' + m.items[0] + '」出发，先向东走 2 格，再向南走 2 格，最后向西走 1 格。他停在甚么地方？',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' →（东 2）' + m.items[2] + ' →（南 2）' + m.items[8] + ' →（西 1）' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: '三步转折追踪定位' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, '看附图，小朗从某个地方出发，先向东走 1 格，再向南走 1 格，最后到达「' + m.items[5] + '」。请问他【原本】是从甚么地方出发的？',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        '倒推须反方向倒序行：由' + m.items[5] + '向北 1 格到' + m.items[2] + '，再向西 1 格回到起点' + m.items[1] + '！',
        { mode: 'mc', svg: m.svg, trap: '倒推起点须反向倒序' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, '小明上学时由家出发，先向【北】走 300 米，再向【东】走 200 米到达学校。放学时他沿原路回家，应怎样走？',
        '先向西走 200 米，再向南走 300 米',
        ['先向南走 300 米，再向西走 200 米', '先向东走 200 米，再向北走 300 米', '先向西走 300 米，再向南走 200 米'],
        '原路折返必须「先走后段再走前段」且「每段方向相反」：先向西 200 米，再向南 300 米！',
        { mode: 'mc', trap: '回程忘记倒转先后次序' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + '在' + pl[1] + '的正南方 400 米处。请问' + pl[1] + '在' + pl[0] + '的哪一个方向？',
        '正北方', ['正南方', '正东方', '正西方'],
        '主客对调方向取相反：' + pl[1] + '在' + pl[0] + '的正北方。',
        { mode: 'mc', trap: '观测参考点互换方向反转' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, '当你面向「南方」站立时，你的【左面】是哪一个方向？（小心不要背成左西右东！）',
        '东方', ['西方', '北方', '南方'],
        '「左西右东」只适用于面向北方！面向南方时身体转了 180°，左面变成东方、右面变成西方！',
        { mode: 'mc', trap: '面向南方误套用左西右东' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, '机械人从起点出发，先向北走 4 格，再向东走 3 格，然后向南走 4 格。它要直接回到起点，最后应怎样走？',
        '向西走 3 格', ['向东走 3 格', '向南走 4 格', '向北走 4 格'],
        '向北 4 格与向南 4 格互相抵消，现位于起点正东 3 格处，故向西走 3 格即回起点！',
        { mode: 'mc', trap: '南北抵消后求回起点向量' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '（应用题）在笔直的东西向海滨长廊上，小轩由码头出发，先向东慢跑 ' + e + ' 米，再转身向西跑 ' + w + ' 米。他现在距离码头多少米？在码头的哪一方？',
        '距离码头 ' + net + ' 米，在码头的东方',
        ['距离码头 ' + (e + w) + ' 米，在码头的东方', '距离码头 ' + net + ' 米，在码头的西方', '距离码头 200 米，在码头的西方'],
        '先东 ' + e + ' 米再回头向西 ' + w + ' 米，净位移 ＝ ' + e + ' － ' + w + ' ＝ ' + net + ' 米，仍在码头东方（留意问的是「距离码头多远」，非共跑了多远 700 米！）。',
        { mode: 'mc', trap: '区分「距起点距离」与「共走总路程」' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '（应用题）看附图，相邻每走 1 格代表 40 米（不可斜走）。小晴想从「' + m.items[0] + '」走到「' + m.items[8] + '」，途中必须先经过「' + m.items[4] + '」取物。她最少要走多少格？合共是多少米？',
        '最少 4 格，共 160 米', ['最少 2 格，共 80 米', '最少 3 格，共 120 米', '最少 5 格，共 200 米'],
        '由左上到中央最少 2 格（东 1 南 1），由中央到右下最少 2 格（东 1 南 1），共 4 格 ＝ 4 × 40 ＝ 160 米。',
        { mode: 'word', svg: m.svg, trap: '网格曼哈顿最短步数换算米数' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['苹果', '橙', '香蕉', '提子', '西瓜', '芒果'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, '人数', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, '看附图条形图（一格代表 1 人），最喜欢吃「' + b.cats[idx] + '」的同学有多少人？',
        b.vals[idx] + ' 人', [(b.vals[idx] + 1) + ' 人', (b.vals[idx] - 1) + ' 人', (b.vals[idx] * 2) + ' 人'],
        b.cats[idx] + '的柱条高度对准 ' + b.vals[idx] + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, '看附图条形图（一格代表 2 人），喜欢「' + b.cats[idx] + '」的有多少人？',
        b.vals[idx] + ' 人', [(b.vals[idx] / 2) + ' 人', (b.vals[idx] + 2) + ' 人', (b.vals[idx] - 2) + ' 人'],
        '纵轴每 1 格代表 2 人，' + b.cats[idx] + '占 ' + (b.vals[idx] / 2) + ' 格 ＝ ' + b.vals[idx] + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, '看附图条形图（一格代表 5 人），喜欢「' + b.cats[idx] + '」的有多少人？',
        b.vals[idx] + ' 人', [(b.vals[idx] / 5) + ' 人', (b.vals[idx] + 5) + ' 人', (b.vals[idx] - 5) + ' 人'],
        '每 1 格代表 5 人，故 ' + b.cats[idx] + ' 有 ' + b.vals[idx] + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, '观察附图的条形图，纵轴每「1 格」代表多少人？',
        step + ' 人', [step === 1 ? '2 人' : '1 人', step === 5 ? '10 人' : '5 人', (step * 4) + ' 人'],
        '看纵轴由 0 跳到第一条格线是 ' + step + '，故每格代表 ' + step + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, '根据附图，哪一种水果最受同学欢迎？',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + '的棒最高（' + mx + ' 人），故最受欢迎。',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, '根据附图，哪一种水果最少同学选择？',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + '的棒最矮（' + mn + ' 人）。',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, '根据附图，这次调查一共访问了多少位同学？',
        tot + ' 位', [(tot - b.vals[0]) + ' 位', (tot + step) + ' 位', (tot / step) + ' 位'],
        '把四组人数相加：' + b.vals.join(' ＋ ') + ' ＝ ' + tot + ' 位。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, '根据附图，最多人喜欢和最少人喜欢的水果相差多少人？',
        (mx - mn) + ' 人', [(mx + mn) + ' 人', mx + ' 人', ((mx - mn) / step) + ' 人'],
        mx + ' － ' + mn + ' ＝ ' + (mx - mn) + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, '在一幅「一格代表 5 本」的条形图上，要表示 ' + val + ' 本故事书，柱条应画多少格？',
        grids + ' 格', [val + ' 格', (grids + 1) + ' 格', (grids * 2) + ' 格'],
        val + ' ÷ 5 ＝ ' + grids + ' 格。', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, '根据附图，喜欢「' + b.cats[0] + '」和「' + b.cats[1] + '」的同学合共有多少人？',
        sum + ' 人', [Math.abs(b.vals[0] - b.vals[1]) + ' 人', (sum + 5) + ' 人', (b.vals[2] + b.vals[3]) + ' 人'],
        b.vals[0] + ' ＋ ' + b.vals[1] + ' ＝ ' + sum + ' 人。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, '制作一幅完整的条形图，必须包括标题、类别名称、纵轴刻度，而且各条棒的「阔度」应该怎样？',
        '每条棒阔度相等，且棒与棒之间的间距也应相等',
        ['越多人的那一条棒要画得越阔', '可以随意画不同阔度', '条形图不需要写标题'],
        '条形图只能用「长度（高度）」代表数值，各条棒的阔度与间距必须划一才不会误导读者。', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['篮球', '足球', '泳队', '田径'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, '看附图，参加「足球」的人数是参加「篮球」的多少倍？',
        '2 倍', ['10 倍', '3 倍', '4 倍'],
        '足球 20 人 ÷ 篮球 10 人 ＝ 2 倍。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, '人数', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['星期一', '星期二', '星期三', '星期四'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, '观察附图条形图（纵轴每 1 格代表 2 本，柱顶不标数字），「' + cats[idx] + '」的柱条刚停在两线正中央（半格），代表借出多少本？',
        vals[idx] + ' 本', [(vals[idx] - 1) + ' 本', (vals[idx] + 1) + ' 本', ((vals[idx] - 1) / 2) + ' 本'],
        '一格代表 2 本，所以「半格」代表 1 本！' + cats[idx] + '高 ' + ((vals[idx] - 1) / 2) + ' 格半 ＝ ' + vals[idx] + ' 本。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, '本数', true), trap: '一格代表 2 之半格读数' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, '在一幅「一格代表 2 人」的条形图中，要表示 ' + val + ' 人，柱条应该画多少格高？',
        whole + ' 格半', [val + ' 格', (whole + 1) + ' 格', whole + ' 格'],
        val + ' ÷ 2 ＝ ' + whole + ' 格余 1 人，1 人占半格，故要画 ' + whole + ' 格半！',
        { mode: 'mc', trap: '奇数在一格代表 2 须画半格' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['绘画', '书法', '围棋', '唱歌'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, '根据附图，「绘画」班需要再增加多少人，人数才会与最多人的兴趣班一样多？',
        '15 人', ['10 人', '25 人', '35 人'],
        '最多是书法 25 人，绘画现有 10 人，需增加 25 － 10 ＝ 15 人。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, '人数', false), trap: '补齐差额达最高组' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['红色', '蓝色', '黄色', '绿色'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, '根据附图，喜欢「红色和蓝色」的总人数，比喜欢「黄色」的多多少人？',
        '5 人', ['25 人', '10 人', '15 人'],
        '红＋蓝 ＝ 15 ＋ 10 ＝ 25 人；比黄色 20 人多 25 － 20 ＝ 5 人。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, '人数', false), trap: '两步读图先加后减' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['巴士', '港铁', '小巴', '步行'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, '看附图条形图（纵轴每 1 格代表 2 人），四种交通工具【合共】统计了多少位学生？（小心每格代表 2 人！）',
        '28 位', ['14 位', '24 位', '30 位'],
        '各组人数为 6 ＋ 10 ＋ 4 ＋ 8 ＝ 28 位（切勿只数格数 3＋5＋2＋4 ＝ 14！）。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, '人数', true), trap: '忘记每格代表 2 而直接数格数' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, '根据附图，借书量【超过 12 本】的班别合共借了多少本书？',
        '35 本', ['55 本', '20 本', '25 本'],
        '超过 12 本的是 3B（15）和 3C（20），合共 15 ＋ 20 ＝ 35 本。',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, '本数', false), trap: '条件筛选后加总' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['蛋挞', '菠萝包', '鸡尾包', '肠仔包'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '（列式应用题）附图是面包店一小时内售出的四款面包数量，每款面包一律售 ' + p + ' 元。面包店这一小时共收得多少元？',
        tot + ' 元', [(20 * p) + ' 元', (60 + p) + ' 元', ((60 - 10) * p) + ' 元'],
        '总个数 ＝ 20 ＋ 15 ＋ 10 ＋ 15 ＝ 60 个；总收入 ＝ 60 × ' + p + ' ＝ ' + tot + ' 元。',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, '个数', false), trap: '读图求总和再乘单价' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['春', '夏', '秋'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '（列式应用题）3A 班共有 ' + totalClass + ' 位同学，每人只选一个最喜欢的季节。附图已画出春、夏、秋三季的人数（每 1 格代表 2 人）。请问选择「冬季」的有多少人？在条形图上应画多少格高？',
        winter + ' 人，画 ' + (winter / 2) + ' 格',
        [winter + ' 人，画 ' + winter + ' 格', '8 人，画 4 格', '12 人，画 6 格'],
        '春＋夏＋秋 ＝ 6 ＋ 10 ＋ 8 ＝ 24 人；冬季 ＝ ' + totalClass + ' － 24 ＝ ' + winter + ' 人；一格代表 2 人，应画 ' + winter + ' ÷ 2 ＝ ' + (winter / 2) + ' 格！',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, '人数', false), trap: '反推缺组人数再换算格数' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["zh-CN"] = root.LM_MATH_BANKS_BY_LANG["zh-CN"] || {};
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"用中文数字写出“60028”：______","六万零二十八",[],"万位是 6（六万），千位和百位连续两个 0 只读一个“零”，十位和个位是二十八，故读作“六万零二十八”。 ｜ 评分要点：多写“零”或漏写“零”均不给分。","fill","中间连续补零读法",null],[1,"用阿拉伯数字写出“九万三千零四十”：______","93040",[],"万位 9、千位 3、百位补 0、十位 4、个位补 0，写作 93040。 ｜ 评分要点：写错任何一位得 0 分。","fill","中间与末尾同时补零",null],[1,"在“74815”这个数里：(a) 数字“4”在 ______ 位；(b) 数字“7”表示的数值是 ______。","(a) 千；(b) 70000",[],"由右至左依次为个、十、百、千、万位；“4”在千位，“7”在万位，数值是 70000。 ｜ 评分要点：(b) 若误写“万”而非“70000”得 0 分。","fill","数位与数值区分",null],[1,"下列哪一个数的万位数字是 8，而百位数字是 0？","83045",["80345","38045","83405"],"83045 的万位是 8、百位是 0；B 的千位是 0；C 的万位是 3；D 的十位是 0。 ｜ 评分要点：选 A 给分。","mc","双重位值条件筛选",null],[1,"把以下各数由小到大排列（全对才给分）：76420，9986，76240，78015","9986 < 76240 < 76420 < 78015",[],"先看位数：四位数 9986 最小；再比较三个五位数的千位及百位：76240 < 76420 < 78015。 ｜ 评分要点：全对才给分；常见失分为只看首位数字“9”误把 9986 当最大。","fill","混入四位数干扰排序、全对才给分",null],[1,"看计数器写出它表示的数：\n(a) 阿拉伯数字：______；(b) 中文数字读作：______。","(a) 40520；(b) 四万零五百二十",[],"万位 4、千位 0、百位 5、十位 2、个位 0，即 40520，读作四万零五百二十。 ｜ 评分要点：(a)、(b) 各占一半分。","fill","五柱计数器空位补零",{"kind":"abacus_5col","columns":["万","千","百","十","个"],"beads":[4,0,5,2,0]}],[2,"按规律倒数填上适当的数：50002，50001，50000，______，______，______","49999，49998，49997",[],"每次减 1；50000 减 1 跨越万位变成 49999，接着是 49998、49997。 ｜ 评分要点：全对才给分；常见失分为写成 59999 或 4999。","fill","跨千／跨万连续退位倒数",null],[2,"用数字卡“0、3、5、7、8”每张只用一次，组成一个最小的五位双数：______","30578",[],"万位不能是 0，选最小的非零数字 3；个位必须是双数，若把 0 放个位则十位起为 5、7、8 较大，把 8 放个位、0 放千位得 30578（比 35780 小）。 ｜ 评分要点：写 35780（未把 0 放千位）或 03578 均得 0 分。","fill","0不可放万位、偶数／双数个位限制",null],[2,"用数字卡“0、2、4、6、9”排出一个比 60000 大、比 62000 小的五位单数：______","60249（或 60429）",[],"比 60000 大且比 62000 小，万位必为 6、千位必为 0；五位单数的个位必为唯一奇数 9；余下 2 和 4 放百位与十位，得 60249 或 60429。 ｜ 评分要点：答 60249 或 60429 均给分。","fill","区间范围限制、单数限制",null],[3,"用火柴拼出相连的等边三角形：图 1 用 3 根，图 2 用 5 根，图 3 用 7 根，图 4 用 9 根。按此规律，拼出图 8 共需火柴 ______ 根。","17",[],"每增加 1 个三角形只多用 2 根火柴（共用 1 条边）。图 n 需 2 × n + 1 根，故图 8 需 2 × 8 + 1 = 17 根。 ｜ 评分要点：误以 3 × 8 = 24 根作答得 0 分。","fill","共用边数列规律推理",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"填上适当的数：42059 = 40000 + ______ + 50 + ______","2000，9",[],"42059 由 4 个万、2 个千、5 个十和 9 个一组成，故空位为 2000 和 9。 ｜ 评分要点：每空 1 分。","fill","五位数展开式",null],[2,"用数字卡“0、2、4、7、9”每张只用一次，组成一个最大的五位单数：______","94207",[],"要使数值最大，把最大数字 9 放万位；但个位必须是单数，故把较小的单数 7 留给个位，其余 4、2、0 由大到小放千、百、十位，得 94207。 ｜ 评分要点：若误把 9 放个位写 74209 或忘记单数条件写 97420 均得 0 分。","fill","用五张数字卡组最大五位单数",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"由个位起逐位相加进位：3867 + 2594 = 6461。 ｜ 评分要点：答案正确给分。","fill","四位数连续进位加法",null],[1,"5003 - 1768 = ?","3235",[],"连续跨位借位计算：5003 - 1768 = 3235。 ｜ 评分要点：答案正确给分；学生常漏减百位与十位的借位。","fill","被减数中间连续有0退位",null],[1,"1425 - 678 - 349 = ?","398",[],"由左至右：1425 - 678 = 747；747 - 349 = 398。 ｜ 评分要点：答案正确给分。","fill","三位数连减退位",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"个位 8×7=56（进 5），十位 0×7+5=5，百位 4×7=28，得 2856。 ｜ 评分要点：答案正确给分。","fill","三位数乘一位数(中间有0)",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42，末尾补上 3 个 0，得 42000。 ｜ 评分要点：漏写或多写 0 得 0 分。","fill","整千数乘一位数补零",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"百位 8÷8=1；十位 5 不够 8 除须补 0；56÷8=7，故商是 107。 ｜ 评分要点：常见错误答 17（漏写十位 0）得 0 分。","fill","商中间有0忘记补零",null],[1,"619 ÷ 6 = ?（答案须写出商及余数）","103 … 1",[],"600 ÷ 6 = 100；19 ÷ 6 = 3 余 1，故 619 ÷ 6 = 103 … 1。 ｜ 评分要点：商与余数必须全对；商漏写中间 0（答 13…1）得 0 分。","fill","有余数除法格式",null],[2,"下列哪一道除法算式的计算结果“没有余数”？","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64（整除）；314 ÷ 5 余 4；429 ÷ 4 余 1；265 ÷ 3 余 1。 ｜ 评分要点：选 C 给分。","mc","整除判别与无余数检验",null],[3,"在除法算式“★ ÷ 7 = 28 … ▲”中，如果余数 ▲ 是可能的最大整数，那么被除数 ★ = ______。","202",[],"余数必须小于除数 7，所以最大余数 ▲ = 6；被除数 ★ = 28 × 7 + 6 = 196 + 6 = 202。 ｜ 评分要点：误把余数当 7 得 203（0 分）。","fill","余数必须小于除数反推最大被除数",null],[2,"集邮册每页最多可贴 8 张邮票。梓谦要把 139 张邮票全部放进集邮册内，最少需要多少页？（写出横式、答案及答句）","18 页",[],"139 ÷ 8 = 17（页）… 3（张）\n余下的 3 张邮票仍需多用 1 页：17 + 1 = 18（页）\n答：最少需要 18 页。 ｜ 评分要点：横式 139 ÷ 8 = 17 … 3（1分），加 1 进位步骤与答句 18 页（2分）；只答 17 页扣去答案分。","word","余数逻辑：进一法(最少需要)",null],[2,"手工老师把一条长 1 米的丝带，剪成每段长 8 厘米的小丝带，最多可剪成 ______ 段，还余丝带 ______ 厘米。","12，4",[],"先统一单位：1 米 = 100 厘米；100 ÷ 8 = 12（段）… 4（厘米）。余下 4 厘米不足再剪一段。 ｜ 评分要点：全对才给分；常见失分为忘记把 1 米化为 100 厘米。","fill","余数逻辑：去尾法、单位混用换算(米化厘米)",null],[3,"美术老师有彩色铅笔 189 支，平均分给 8 个小组后，把余下的彩色铅笔全部分给第一组。第一组共有彩色铅笔 ______ 支。","28",[],"189 ÷ 8 = 23（支）… 5（支）；第一组原本分得 23 支，加上余下的 5 支：23 + 5 = 28 支。 ｜ 评分要点：只答商 23 或余数 5 均得 0 分。","fill","余数逻辑：余下全分给其中一组",null],[1,"果农把 144 个香梨每 6 个装成一袋，再把每 4 袋放进一个纸箱内。果农共需要纸箱多少个？（写出横式、答案及答句）","6 个",[],"共需纸箱：144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6（个）\n答：果农共需要纸箱 6 个。 ｜ 评分要点：横式 144 ÷ 6 ÷ 4 或 144 ÷ (6 × 4) 均可，横式错全题 0 分。","word","连除双层包装",null],[2,"嘉年华摊位推出“4 人同行优惠共 76 元”。宇轩和 3 位同学一起玩该摊位游戏，平均每人需付 ______ 元。","19",[],"宇轩连同 3 位同学合共 1 + 3 = 4 人，刚好符合 4 人优惠：76 ÷ 4 = 19 元。 ｜ 评分要点：误除以 3 得 0 分。","fill","隐藏数量：主角和三位朋友",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"先乘后减：48 × 9 = 432；620 - 432 = 188。 ｜ 评分要点：由左至右错算 (620 - 48) × 9 得 0 分。","fill","先乘后减运算顺序",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"先算括号：134 - 58 = 76；再算乘法：7 × 76 = 532；最后相减：850 - 532 = 318。 ｜ 评分要点：答案正确给分。","fill","先算括号再算乘法",null],[2,"2348 - 3000 + 852 = ?","200",[],"带着符号搬家先加后减：(2348 + 852) - 3000 = 3200 - 3000 = 200。 ｜ 评分要点：三年级未学负数，须先合并两个加数再减 3000。","fill","带符号搬家避负数巧算",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"提取公因数 7：(36 + 64) × 7 = 100 × 7 = 700。 ｜ 评分要点：答案正确给分。","fill","乘法分配律凑整十巧算",null],[1,"一部平板电脑售 4280 元。家豪存了 1895 元，妹妹存了 1460 元。两人合资购买这部平板电脑，还差多少元？（必须用括号列综合算式作答）","925 元",[],"还差金额：4280 - (1895 + 1460) = 4280 - 3355 = 925（元）\n答：还差 925 元。 ｜ 评分要点：题目指明须用括号列式，若未用括号（例如写成连减）须扣步骤分。","word","必须用括号列式、合资尚欠金额",null],[2,"运动鞋原价每双 385 元，季末降价现售每双 298 元。篮球队买了 6 双运动鞋，共便宜了多少元？（必须用括号列式作答）","522 元",[],"共便宜了：(385 - 298) × 6 = 87 × 6 = 522（元）\n答：共便宜了 522 元。 ｜ 评分要点：横式 (385 - 298) × 6（1分），计算与答句（2分）；若误算总现价 298 × 6 全题 0 分。","word","差价乘件数(便宜了多少)、必须用括号列式",null],[1,"陶瓷杯每个售 58 元，电热水壶的售价比 4 个陶瓷杯少 45 元。电热水壶的售价是多少元？","187 元",[],"电热水壶售：58 × 4 - 45 = 232 - 45 = 187（元）\n答：电热水壶的售价是 187 元。 ｜ 评分要点：横式正确给分。","word","倍数减差数混合应用",null],[2,"一箱橙子有 54 个，一箱橙子比一箱哈密瓜多 38 个。水果店购入 7 箱哈密瓜，共有哈密瓜多少个？","112 个",["266 个","378 个","644 个"],"一箱橙子比一箱哈密瓜多 38 个，即一箱哈密瓜较少：54 - 38 = 16 个；7 箱共有 16 × 7 = 112 个。 ｜ 评分要点：选 A 给分；干扰项 D = (54+38)×7 专测见“多”即加陷阱。","mc","逆向比较＋乘法",null],[1,"学校礼堂划分为 5 个区域，每个区域有座位 125 个。家长会时，礼堂还余空位 48 个，当时礼堂内共有家长多少人？","577 人",[],"共有家长：125 × 5 - 48 = 625 - 48 = 577（人）\n答：当时礼堂内共有家长 577 人。 ｜ 评分要点：横式、答案与单位齐全给分。","word","乘减求已入座人数",null],[2,"模型车每辆售 95 元，比毛绒公仔便宜 25 元。礼品店平均每天售出毛绒公仔 5 只，一星期售出毛绒公仔共收得 ______ 元。","4200",[],"模型车比毛绒公仔便宜 25 元，即毛绒公仔较贵：95 + 25 = 120 元；一星期有 7 天，共收得 120 × 5 × 7 = 4200 元。 ｜ 评分要点：常见失分：误算 95 - 25 或忘记一星期是 7 天。","fill","逆向比较＋一星期隐藏数量",null],[3,"如果 ♥ - 18 + 35 = 82，那么 ♥ = ？","65",["47","99","135"],"逆推法：82 - 35 = 47；47 + 18 = 65。验算：65 - 18 + 35 = 47 + 35 = 82。 ｜ 评分要点：选 B 给分。","mc","逆向还原符号算式",null],[3,"便利店汽水每罐售 9 元，现设“买 3 送 1”优惠。爸爸要买 12 罐汽水，最少需付 ______ 元。","81",[],"每“买 3 送 1”为一组共得 4 罐；12 ÷ 4 = 3 组，每组只付 3 罐钱，故共付 3 × 3 = 9 罐的价钱：9 × 9 = 81 元。 ｜ 评分要点：误以 9 × 12 = 108 元或只减 1 罐答 99 元均得 0 分。","fill","余数逻辑＋买N送1组合思维",null],[1,"(145 + 55) × 6 = ?","1200",[],"先算括号：145 + 55 = 200；再乘 6：200 × 6 = 1200。 ｜ 评分要点：答案正确给分。","fill","括号内加法后乘一位数",null],[1,"1800 - (1120 + 295) = ?","385",[],"先算括号：1120 + 295 = 1415；再算减法：1800 - 1415 = 385。 ｜ 评分要点：答案正确给分。","fill","去括号先算括号减法",null],[1,"每箱饼干有 8 盒，每盒有 15 块饼干。超市购入 5 箱饼干，共有饼干多少块？","600 块",[],"共有饼干：15 × 8 × 5 = 15 × 40 = 600（块）\n答：共有饼干 600 块。 ｜ 评分要点：横式正确给分；巧用 8 × 5 = 40 更易计算。","word","连乘求总数",null],[2,"超市 6 罐午餐肉共售 138 元，妈妈买 4 罐同样的午餐肉，共需付多少元？","92 元",[],"共需付：138 ÷ 6 × 4 = 23 × 4 = 92（元）\n答：共需付 92 元。 ｜ 评分要点：横式 138 ÷ 6 × 4（1分），计算与答句（2分）。","word","先求单件价钱再乘件数(归一法)",null]],"MATH-P3-12-MONEY3":[[2,"快餐店下午茶套餐每份售 42 元，现推出“凡购买一份，即可以半价购买第二份”优惠。思敏和表姐合共买 2 份下午茶套餐，共需付 ______ 元。","63",[],"第一份 42 元，第二份半价为 42 ÷ 2 = 21 元；合共需付 42 + 21 = 63 元。 ｜ 评分要点：只答半价 21 元（未加第一份）或误算 42 × 2 = 84 元均得 0 分。","fill","第二份半价促销逻辑",null],[1,"(a) 2 张 50 元纸币可换成 ______ 个 5 元硬币；(b) 1 张 1000 元纸币可换成 ______ 张 20 元纸币。","(a) 20；(b) 50",[],"(a) 50 × 2 = 100 元，100 ÷ 5 = 20 个；(b) 1000 ÷ 20 = 50 张。 ｜ 评分要点：每空 1 分。","fill","大额纸币兑换",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 表示 ______ 个 1/12；(b) 9 个 1/9 等于整数 ______。","(a) 7；(b) 1",[],"7/12 由 7 个 1/12 组成；分子与分母相等的分数 9/9 等于 1。 ｜ 评分要点：每空 1 分。","fill","分数单位概念",null],[2,"右图是一个被平均分成 10 等份的长方形，其中 3 份涂上了阴影。图中的“白色部分”占全图的 ______。（用分数表示）","7/10",[],"全图共 10 等份，阴影占 3 份，题目问的是白色部分：10 - 3 = 7 份，占全图的 7/10。 ｜ 评分要点：未看清题目误写阴影部分 3/10 得 0 分。","fill","问白色部分而非阴影部分",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"下列哪一个图形的涂色部分占全图的 1/3？","图 B",["图 A","图 C","图 D"],"分数的前提是把整体“平均分”成若干等份，只有图 B 平均分成 3 等份并涂上 1 份。 ｜ 评分要点：选 B 给分。","mc","必须“平均分”才构成真分数",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"抽屉里有星星贴纸 5 张和月亮贴纸 8 张。星星贴纸的数量占全部贴纸的 ______。（用分数作答）","5/13",[],"全部贴纸共有 5 + 8 = 13 张，星星贴纸占全部的 5/13。 ｜ 评分要点：常见失分为误用 8 作分母写 5/8（0 分）。","fill","部分占全部总数(先求和作分母)",null],[1,"下列哪一项分数比较是正确的？","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"同分子分数，分母越小分数越大，所以 3/5 > 3/11 正确；A、C、D 符号方向均颠倒。 ｜ 评分要点：选 B 给分。","mc","同分子分母越大数越小",null],[1,"把以下分数由小到大排列（全对才给分）：4/7，4/11，4/5","4/11 < 4/7 < 4/5",[],"分子相同（皆为 4），分母越大数值越小，故 4/11 < 4/7 < 4/5。 ｜ 评分要点：全对才给分。","fill","同分子排序、全对才给分",null],[2,"在括号内填上一个适当的整数，使“5 / ( ___ ) > 5 / 9”成立（须为真分数）：______","6、7 或 8（任一即可）",[],"分子相同皆为 5，要使分数大于 5/9，分母必须小于 9；又因为要成为真分数，分母必须大于 5，故可填 6、7 或 8。 ｜ 评分要点：填 6、7 或 8 均给分；填大于或等于 9 得 0 分。","fill","同分子填合适分母",null],[1,"以下两条等长纸条表示同一个整体：。根据涂色部分写出等值分数：4/6 = ( ___ ) / 3。","2",[],"两条纸条涂色长度完全相同，上条为 4/6，下条为 2/3，即 4/6 = 2/3。 ｜ 评分要点：答案正确给分。","fill","看图辨识等值分数",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"花店有 24 枝郁金香，其中红色的占全部的 5/8，红色郁金香有 ______ 枝。","15",[],"把 24 枝平均分成 8 份，每份有 24 ÷ 8 = 3 枝；红色占 5 份，共有 3 × 5 = 15 枝。 ｜ 评分要点：答案正确给分。","fill","求一组物体的几分之几",null],[3,"一盒巧克力有 20 粒，黑巧克力占全部的 2/5，白巧克力占“其余”的 3/4。白巧克力有 ______ 粒。","9",[],"黑巧克力：20 ÷ 5 × 2 = 8 粒；其余巧克力：20 - 8 = 12 粒；白巧克力占其余的 3/4：12 ÷ 4 × 3 = 9 粒。 ｜ 评分要点：若直接算 20 的 3/4 得 15 粒（未看清“其余”）得 0 分。","fill","承上题“占其余的几分之几”双步陷阱",null],[3,"明轩吃了自己披萨的 1/2，思颖也吃了自己披萨的 1/2，两人吃掉的披萨大小“一定”相同吗？","不一定相同，要看原本两个披萨是否一样大",["一定相同，因为 1/2 = 1/2","明轩吃得较多","思颖吃得较多"],"分数表示的是“部分占整体的比例”。如果两个披萨原本的尺寸（整体）不同，各自的 1/2 实际大小便会不同。 ｜ 评分要点：选 B 给分；属于小学核心分数概念辨析进阶题。","mc","不同整体的同一分数不能直接比较实数大小",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"同分母相加时分母保持 11 不变，分子相加：3 + 2 + 4 = 9，得 9/11。 ｜ 评分要点：误把分母也相加写成 9/33 得 0 分。","fill","同分母分数连加不可加分母",null],[2,"哥哥买了一个披萨与妹妹分享，两人“各吃”了 2/7 个披萨后，还余披萨多少个？","3/7 个",[],"两人各吃 2/7 个即减去两次 2/7。\n还余披萨：1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7（个）\n答：还余披萨 3/7 个。 ｜ 评分要点：横式只减一次 2/7（漏看“各吃”）全题 0 分。","word","整体“1”减同分母分数、“各吃”隐藏两份",null],[1,"13/15 - 6/15 = ?","7/15",[],"同分母相减，分母保持 15 不变，分子 13 - 6 = 7，得 7/15。 ｜ 评分要点：答案正确给分。","fill","同分母分数减法",null],[1,"俊朗用 5/12 小时慢跑，然后再用 7/12 小时跳绳，他做运动共用了多少小时？","1 小时",[],"共用时间：5/12 + 7/12 = 12/12 = 1（小时）\n答：他做运动共用了 1 小时。 ｜ 评分要点：须把 12/12 化简为 1 小时才给满分。","word","分数加起来刚好等于1小时",null]],"MATH-P3-08-MMKM":[[2,"单位换算：(a) 6 公里 35 米 = ______ 米；(b) 4 公斤 8 克 = ______ 克；(c) 70 毫米 = ______ 厘米。","(a) 6035；(b) 4008；(c) 7",[],"1 公里 = 1000 米，6000 + 35 = 6035 米；1 公斤 = 1000 克，4000 + 8 = 4008 克；1 厘米 = 10 毫米，70 ÷ 10 = 7 厘米。 ｜ 评分要点：每空 1 分；(a) 误写 635、(b) 误写 408 或 48 均为 0 分。","fill","1000进制中间补零陷阱",null],[1,"填上合适的常用度量单位（毫米 / 厘米 / 米 / 公里 / 克 / 公斤）：\n(a) 一枚 10 元硬币的厚度约 3 ______；\n(b) 港珠澳大桥全长约 55 ______；\n(c) 一位三年级学生的体重约 28 ______。","(a) 毫米；(b) 公里；(c) 公斤",[],"硬币厚度极小用毫米（mm）；跨海大桥距离用公里（km）；小学生体重用公斤（kg）。 ｜ 评分要点：每空 1 分；须按括号内提供的单位作答（毫米／公里／公斤）。","fill","生活度量单位感",null],[2,"下列哪一项长度是最长的？","3 km 450 m",["3 公里 45 米","3405 米","345 m"],"全部化为米比较：A = 3045 m；B = 3405 m；C = 3450 m；D = 345 m。故 C 最长。 ｜ 评分要点：选 C 给分。","mc","不同长度单位混排比较",null],[2,"细看直尺测量图（每大格 1 cm、每小格 1 mm）：\n(a) 荧光笔长 ______ 毫米；(b) 回形针比荧光笔短 ______ 毫米。","(a) 72；(b) 45",[],"荧光笔长 82 - 10 = 72 毫米；回形针长 82 - 55 = 27 毫米；回形针比荧光笔短 72 - 27 = 45 毫米。 ｜ 评分要点：每空 1 分；忘记减起点或写成厘米均得 0 分。","fill","非零起点测量、厘米刻度转毫米作答",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"荧光笔","startMm":10,"endMm":82},{"name":"回形针","startMm":55,"endMm":82}]}],[1,"要准确测量一块橡皮擦的厚度，最适合选用以下哪一种测量工具？","厘米尺",["滚轮","卷尺","米尺"],"橡皮擦厚度约数毫米至十多毫米，厘米尺上刻有精细的毫米刻度，最适合测量。 ｜ 评分要点：选 B 给分。","mc","小物件厚度合适工具",null],[1,"根据路线距离图（单位：公里）：从小区前往泳池有两条路线——经公交站（4 km + 5 km），或经公园（6 km + 4 km）。爸爸驾车从小区往泳池，最短的路程是 ______ 公里。","9",[],"经公交站：4 + 5 = 9 公里；经公园：6 + 4 = 10 公里；最短路程是 9 公里。 ｜ 评分要点：答案正确给分。","fill","多路径距离比较求最短路程",{"kind":"route_distance_map","nodes":["小区","公交站","公园","泳池"],"edges":[["小区","公交站",4],["公交站","泳池",5],["小区","公园",6],["公园","泳池",4]]}],[1,"(a) 8 m 60 cm = ______ cm；(b) 35 km = ______ m。","(a) 860；(b) 35000",[],"1 m = 100 cm，800 + 60 = 860 cm；1 km = 1000 m，35 × 1000 = 35000 m。 ｜ 评分要点：每空 1 分。","fill","米与厘米复名数转单名数",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 克 = ______ 公斤 ______ 克（全对才给分）","5，84",[],"5084 克 = 5000 克 + 84 克 = 5 公斤 84 克。 ｜ 评分要点：全对才给分。","fill","单名数转复名数",null],[1,"一个木瓜重 1680 克，它比一个西瓜轻 1450 克。这个西瓜重多少克？","3130 克",[],"木瓜比西瓜轻，即西瓜较重。\n西瓜重：1680 + 1450 = 3130（克）\n答：这个西瓜重 3130 克。 ｜ 评分要点：误见“轻”字而用减法全题 0 分。","word","逆向重量比较(比西瓜轻)",null],[3,"细看天平平衡图：。每只梨重 ______ 克。","120",[],"砝码总重 = 200 + 100 + 50 + 10 = 360 克；每只梨重 360 ÷ 3 = 120 克。 ｜ 评分要点：直接答总重 360 克（忘记除以 3）得 0 分。","fill","天平砝码加总再平均求单件重",{"kind":"balance_scale","left":[{"item":"梨","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"根据平衡天平图：。1 个 ▲ 的重量相等于 ______ 个 ■。","4",[],"2 个 ▲ = 8 个 ■，故 1 个 ▲ = 8 ÷ 2 = 4 个 ■。 ｜ 评分要点：答案正确给分。","fill","天平图形等量代换",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"把一盒连包装重 1 公斤 250 克的月饼放在磅秤上，已知空铁盒重 380 克，盒内的月饼净重 ______ 克。","870",[],"1 公斤 250 克 = 1250 克；月饼净重 = 1250 - 380 = 870 克。 ｜ 评分要点：须先将复名数化为克再相减。","fill","磅秤连盒重减空盒重",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 升 5 毫升 = ______ 毫升；(b) 3 升 40 毫升 = ______ 毫升；(c) 2007 毫升 = ______ 升 ______ 毫升。","(a) 8005；(b) 3040；(c) 2，7",[],"1 升 = 1000 毫升。(a) 8000+5=8005；(b) 3000+40=3040；(c) 2007 = 2000+7 = 2 升 7 毫升。 ｜ 评分要点：每题全对给分；(a) 误写 805 或 85 均得 0 分。","fill","升化毫升中间补双零",null],[1,"填上适当的容量单位（升 / 毫升）：\n(a) 一盒纸盒柠檬茶约有 250 ______；\n(b) 一个家用汤锅的容量约 4 ______；\n(c) 一个电热水壶的容量约 2000 ______。","(a) 毫升；(b) 升；(c) 毫升",[],"盒装饮品用毫升；家用汤锅约 4 升；2000 毫升即 2 升，刚好是电热水壶容量（若填“升”会变 2000 升过大）。 ｜ 评分要点：每空 1 分；(c) 刻意给大数 2000 测试数值配单位。","fill","常用容量单位（升／毫升）",null],[1,"下列哪一个日常容器的容量大于 1 升？","浴室水桶",["咖啡杯","罐装汽水","饭碗"],"咖啡杯、罐装汽水（约 330 mL）和饭碗的容量均小于 1 升；水桶容量约 8–10 升，大于 1 升。 ｜ 评分要点：选 D 给分。","mc","1升容量大小比较常识",null],[1,"细看 500 mL 量杯图（每大格 100 mL，分 2 小格即每小格 50 mL）：。量杯内有水 ______ 毫升。","350",[],"300 mL 加 1 小格（50 mL）= 350 毫升。 ｜ 评分要点：答案正确给分。","fill","量杯每小格刻度读取",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"把水壶和保温杯分别注满水，再把水全部倒进量杯：。水壶和保温杯的容量相差 ______ mL。","750",[],"水壶容量 1400 mL，保温杯容量 650 mL，相差 1400 - 650 = 750 mL。 ｜ 评分要点：注意两个量杯的总量程与每格代表量不同。","fill","两个不同量程量杯读数相减",{"kind":"measuring_cup_compare","cupA":{"name":"水壶","maxMl":2000,"waterMl":1400},"cupB":{"name":"保温杯","maxMl":1000,"waterMl":650}}],[1,"把一个大水桶注满水，全部倒进两个 2 L 量杯中，刚好装满第一个量杯，第二个量杯水面停在 800 mL 刻度。大水桶的容量是 ______ 毫升。","2800",[],"2 L = 2000 mL；2000 + 800 = 2800 毫升。 ｜ 评分要点：答 2 L 800 mL 未化单名数“毫升”须按题目单位要求扣分。","fill","多于一个量杯合计容量",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 升的果汁刚好可以倒满 4 个相同大小的玻璃杯，每个玻璃杯的容量是 ______ 毫升。","250",[],"1 升 = 1000 毫升；1000 ÷ 4 = 250 毫升。 ｜ 评分要点：答案正确给分。","fill","容器倒水倍数换算",null],[3,"把容量“小于 1 升”的杯子 P 注满水，再把全部水倒进空水壶 Q 里，水壶 Q 仍未注满。下列哪一项推论“一定正确”？","杯子 P 的容量比水壶 Q 小",["水壶 Q 的容量大于 1 升","水壶 Q 的容量小于 1 升","杯子 P 与水壶 Q 的容量相同"],"P 全部的水倒进 Q 仍未满，必然表示 Q 的容量 > P 的容量（即 P 较小）；但 Q 可以是 800 mL（小于 1 升）或 1500 mL（大于 1 升），故 A、B 均未必正确。 ｜ 评分要点：选 C 给分；本题为高阶逻辑常考易错题。","mc","倒水未满无法比较精准容量逻辑",null],[1,"一瓶橙汁有 2 升，浩然喝去了 450 毫升，这瓶橙汁还余多少毫升？","1550 毫升",[],"2 升 = 2000 毫升。\n还余橙汁：2000 - 450 = 1550（毫升）\n答：这瓶橙汁还余 1550 毫升。 ｜ 评分要点：未先将 2 升化为 2000 毫升而错算 450 - 2 全题 0 分。","word","升与毫升统一单位再相减",null]],"MATH-P3-09-TIME24":[[1,"钟面上的秒针走了 60 小格（即 1 圈），表示时间经过了多久？","1 分钟",["1 秒","1 小时","60 分钟"],"秒针走 1 小格是 1 秒，走 60 小格是 60 秒 = 1 分钟。 ｜ 评分要点：选 B 给分。","mc","秒针走一圈=1分钟",null],[1,"子聪在计时器显示 `00:14` 时开始系鞋带，完成时显示 `00:41`。他系鞋带用了 ______ 秒。","27",[],"41 - 14 = 27 秒。 ｜ 评分要点：答案正确给分。","fill","秒表起止时间差",null],[1,"下列哪一个时间与 24 小时计时法的 `21:08` 相同？","9:08 p.m.",["9:08 a.m.","1:08 p.m.","11:08 p.m."],"21 - 12 = 9，属于下午（p.m.），故为 9:08 p.m.。 ｜ 评分要点：选 C 给分。","mc","24小时计时法转12小时计时法",null],[2,"把以下时间改用“24 小时计时法”表示（全对才给分）：\n(a) 下午 4 时 05 分 = ______；\n(b) 上午 12 时 25 分（凌晨）= ______；\n(c) 下午 12 时 30 分 = ______。","(a) 16:05；(b) 00:25；(c) 12:30",[],"下午 4 时加 12 得 16:05；凌晨上午 12 时在 24 小时计时法写作 00:25；正午过后下午 12 时不加 12，仍为 12:30。 ｜ 评分要点：全对才给分；(b) 误写 12:25、(c) 误写 24:30 或 00:30 均得 0 分。","fill","午夜00时与正午12时转换、全对才给分",null],[1,"社区图书馆的开放时间由 `09:30` 至 `20:30`，图书馆全天共开放 ______ 小时。","11",[],"20 时 30 分减去 9 时 30 分 = 11 小时。 ｜ 评分要点：答案正确给分。","fill","营业总时数跨正午",null],[1,"中环往南丫岛渡轮开出时间如下：`07:15、07:45、08:15、08:45`。渡轮每 ______ 分钟开出一班；下一班渡轮将于 ______ 开出（用 24 小时计时法作答）。","30，09:15",[],"每两班相隔 30 分钟；08:45 加 30 分钟为 09:15。 ｜ 评分要点：每空 1 分；时间须写足四位（09:15）。","fill","渡轮班次固定间距",null],[2,"机场巴士时间表为：`19:46、20:20、21:18、22:05、23:02`。\n(a) `21:18` 与 `22:05` 两班车相隔 ______ 分钟；\n(b) 爸爸在下午 9 时 25 分到达车站，他最少要等 ______ 分钟才有车。","(a) 47；(b) 40",[],"(a) 21:18 到 22:00 是 42 分，再加 5 分共 47 分钟；(b) 下午 9 时 25 分即 21:25，已错过 21:18 班次，须等下一班 22:05：35 + 5 = 40 分钟。 ｜ 评分要点：每空 1 分；(b) 须先转 24 小时计时法并辨认已错过 21:18。","fill","巴士时间表跨小时相隔分钟、赶车候车时间推算",null],[2,"电影放映时间全长 1 小时 50 分钟，于 `15:20` 结束。这部电影在上午还是下午 ______ 时 ______ 分开场？（全对才给分）","下午 1 时 30 分",[],"15:20 减 1 小时 50 分钟 = 13:30，转为 12 小时计时法即下午 1 时 30 分。 ｜ 评分要点：全对才给分；漏写“下午”或未转 12 小时计时法得 0 分。","fill","12小时计时法倒推开始时间",null],[3,"夜班巴士于 `23:35` 由市区开出，行车时间为 50 分钟。巴士到达终点站的时间是 ______（用 24 小时计时法作答）。","00:25",[],"23:35 加 25 分钟到达午夜 00:00，再加余下 25 分钟即 00:25。 ｜ 评分要点：写作 24:25 不符合 24 小时计时法规范（00:00–23:59），得 0 分。","fill","跨午夜24小时计时法计算",null],[1,"(a) 2026 年是平年，这年的 2 月有 ______ 天；(b) 每星期的第一天是星期 ______。","(a) 28；(b) 日",[],"平年 2 月有 28 天；按照日历惯例，每星期的第一天是星期日。 ｜ 评分要点：每空 1 分。","fill","平年闰年与每星期首日常识",null]],"MATH-P3-13-PARALLEL":[[1,"在英文字母 `E  H  K  M  V  Z` 中，含有“平行线”的字母有：______（全对才给分）。","E、H、M、Z",[],"E 有三条平行横线；H 两条竖线平行；M 两侧边平行；Z 上下两横线平行；K 和 V 没有平行线。 ｜ 评分要点：全对才给分。","fill","平行线辨识、全对才给分",null]],"MATH-P3-15-TRIS":[[1,"把一条长 24 厘米的毛线平均剪成三段，用这三段毛线首尾相连可以拼成哪一种三角形？","等边三角形",["直角三角形","不等边三角形","等腰直角三角形"],"平均分成三段后，三条边各长 8 厘米，三边相等必拼成等边三角形。 ｜ 评分要点：选 A 给分。","mc","绳子平分三段拼三角形",null],[1,"观察四个三角形：。\n(a) 等腰直角三角形：______；(b) 不等边三角形：______；(c) 等边三角形：______。","(a) B；(b) C；(c) A",[],"B 同时有两边相等和一个直角；C 三边长度全不相等；A 三边长度相等。 ｜ 评分要点：每空 1 分。","fill","等腰直角三角形与等边属等腰(集合包含)",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"下列哪一组长度的吸管“不能”拼成一个三角形？","3 cm、4 cm、8 cm",["5 cm、5 cm、5 cm","4 cm、6 cm、7 cm","6 cm、6 cm、9 cm"],"三角形两条较短边的和必须大于最长边。C 组中 3 + 4 = 7 < 8，故不能围成三角形。 ｜ 评分要点：选 C 给分。","mc","三角形任意两边和大于第三边",null],[3,"沿一个正方形的一条对角线把它剪开，会得到两个什么三角形？","等腰直角三角形",["等边三角形","不等边直角三角形","钝角三角形"],"正方形四边相等且四角皆为直角，沿对角线剪开后，每个三角形有两条相等的边且夹着一个直角，故是等腰直角三角形。 ｜ 评分要点：选 C 给分；若改问长方形沿对角线剪开则为不等边直角三角形。","mc","四边形对角线分割成两个全等三角形",null]],"MATH-P3-14-QUADS2":[[1,"右图是一个平行四边形 ABCD，已知 AB = 7 cm，BC = 5 cm（附图不按比例绘制）。不用直尺测量，AD 的长度是 ______ cm，CD 的长度是 ______ cm。","5，7",[],"平行四边形的两组对边分别相等，故 AD = BC = 5 cm，CD = AB = 7 cm。 ｜ 评分要点：每空 1 分。","fill","平行四边形对边相等",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"细看下列四边形：（全对才给分）\n(a) 所有平行四边形：______；\n(b) 没有直角的平行四边形：______；\n(c) 只有一组对边平行的四边形（梯形）：______。","(a) A、B、C、E；(b) C、E；(c) D",[],"根据平行四边形的包含定义，正方形、长方形和菱形均具两组对边平行，全属平行四边形；其中没有直角的是 C 和 E；梯形 D 只有一组对边平行。 ｜ 评分要点：每小题全对才给分；(a) 若漏写正方形 A、长方形 B 或菱形 E 得 0 分。","fill","集合包含定义：正方形、长方形、菱形皆属平行四边形",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"一个等腰梯形的上底长 4 cm，其中一条腰长 5 cm，下底的长度是上底的 3 倍。它的另一条腰长 ______ cm，下底长 ______ cm。","5，12",[],"等腰梯形两条腰长度相等，故另一条腰长 5 cm；下底 = 4 × 3 = 12 cm。 ｜ 评分要点：每空 1 分。","fill","等腰梯形两腰相等＋倍数求下底",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"老师给小晴两根长 8 cm 和两根长 5 cm 的几何条，她“不能”用这四根几何条首尾相连拼出哪一种四边形？","菱形",["长方形","平行四边形","筝形（鸢形）"],"菱形的四条边必须全部相等，但这里只有两组长度（8 cm 和 5 cm），故不能拼成菱形。 ｜ 评分要点：选 C 给分。","mc","用4根棒条拼搭四边形",null],[2,"在 5×5 钉板上已有三个顶点 A(1,3)、B(3,3)、C(2,1) 连成两条边 AB 与 AC。要加上两条直线组成一个平行四边形 ABDC，第四个顶点 D 应设于哪一个格点？（须向右平移相同格数）","(4, 1)（由 C 向右移 2 格）",[],"边 AB 由 (1,3) 向右平移 2 格到 (3,3)；对边 CD 须与 AB 平行且等长，故由 C(2,1) 向右移 2 格得 D(4,1)。 ｜ 评分要点：在互动／练习纸钉板上画出并使用直尺连线给分。","fill","钉板／方格纸补画平行四边形顶点",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"一个立体图形共有 7 个面，下列哪一个“可能是”它的名称？","五棱柱",["四棱锥","五棱锥","六棱柱"],"五棱柱有 5 + 2 = 7 个面（若为棱锥则是六棱锥 6 + 1 = 7 个面）；四棱锥 5 面、五棱锥 6 面、六棱柱 8 面。 ｜ 评分要点：选 C 给分。","mc","由总面数反推棱柱或棱锥",null],[1,"一个立体图形共有 8 个面：(a) 如果它是棱锥，它是 ______ 棱锥；(b) 如果它是棱柱，它是 ______ 棱柱。","(a) 七；(b) 六",[],"棱锥底边数 = 面数 - 1 = 7（七棱锥）；棱柱底边数 = 面数 - 2 = 6（六棱柱）。 ｜ 评分要点：每空 1 分。","fill","区分棱柱与棱锥面数规律",null],[1,"下列哪一个立体图形“完全没有曲面”？","三棱柱",["圆柱体","圆锥体","球体"],"圆柱、圆锥与球体皆含有曲面；三棱柱由 2 个三角形和 3 个长方形组成，全是平面。 ｜ 评分要点：选 D 给分。","mc","立体曲面与平面辨识",null],[1,"一个七棱锥的底面是 ______ 形，共有 ______ 个三角形侧面。","七边，7",[],"n 棱锥底面为 n 边形、侧面有 n 个三角形，故七棱锥底面是七边形，有 7 个三角形侧面。 ｜ 评分要点：每空 1 分。","fill","立体底面形状识别",null],[1,"正方形有 ______ 组对边平行、______ 条相等的边和 ______ 个直角。","2，4，4",[],"正方形有 2 组对边平行、4 条边长度相等，以及 4 个直角。 ｜ 评分要点：每空 1 分。","fill","正方形与长方形四边形特性",null],[2,"把一个“圆柱体”的汽水罐直立放在白纸上，沿罐底边缘画一圈，会画出什么平面图形？","圆形",["正方形","长方形","椭圆形"],"圆柱体的两个底面都是完全相同的圆形，故沿罐底描边可得圆形。 ｜ 评分要点：选 C 给分。","mc","由立体底面推断描边平面图形",null]],"MATH-P3-16-GRIDMAP":[[2,"嘉颖原本面向东方，她向左转两个直角后，她的“背向”是哪一方？","东方",["南方","西方","北方"],"面向东向左转 1 个直角面向北，转 2 个直角（180°）改为面向西；题目问的是“背向”，面向西时背向东方！ ｜ 评分要点：选 A 给分；极多学生漏看“背向”而错选 C（西方）。","mc","左转两个直角再问“背向”双重陷阱",null],[2,"细看社区平面图（注意：指北针指向“左方”为北方！）：\n[上排：码头、喷水池、小巴站｜中排：便利店、公园、洗手间｜下排：出租车站、学校、邮局]\n(a) 喷水池在公园的 ______ 方；\n(b) 便利店在公园的 ______ 方；\n(c) 洗手间在公园的 ______ 方。","(a) 东；(b) 北；(c) 南",[],"因指北针指向左方（左=北、右=南、上=东、下=西）：喷水池在公园上方即东方；便利店在公园左方即北方；洗手间在公园右方即南方。 ｜ 评分要点：每空 1 分；若习惯性以为“上北下南”将全错！","fill","指北针向左(非向上)方向重定",{"kind":"grid_map_4dir","northArrow":"left","grid":[["码头","喷水池","小巴站"],["便利店","公园","洗手间"],["出租车站","学校","邮局"]]}],[1,"乐晴面向南方站立，她的左面站着表弟，表弟在乐晴的 ______ 方。","东",[],"面向南方时，左面是东方、右面是西方、背向是北方。 ｜ 评分要点：答案正确给分。","fill","面对南方判左右方向",null]],"MATH-P3-17-BARCHART":[[1,"细看“三年级学生最喜爱的开放日节目”横向条形统计图（每 1 格代表 2 人）：歌唱 12 人、话剧 24 人、魔术 18 人、舞蹈 16 人。\n(a) 喜欢话剧的人数是喜欢歌唱人数的 ______ 倍；\n(b) 喜欢魔术的比喜欢舞蹈的多 ______ 人；\n(c) 参与投票的三年级学生共有 ______ 人。","(a) 2；(b) 2；(c) 70",[],"(a) 24 ÷ 12 = 2 倍；(b) 18 - 16 = 2 人；(c) 12 + 24 + 18 + 16 = 70 人。 ｜ 评分要点：每空 1 分。","fill","横向条形统计图每格代表2人、倍数比较",{"kind":"bar_chart","orientation":"horizontal","title":"三年级学生最喜爱的开放日节目","unitPerGrid":2,"items":[{"label":"歌唱","value":12},{"label":"话剧","value":24},{"label":"魔术","value":18},{"label":"舞蹈","value":16}]}],[2,"根据“三丙班同学最喜爱的旅游地点”条形统计图（每人限投一票：日本 10 人、韩国 5 人、台湾 6 人、新加坡 5 人）：\n(a) 哪两个地点喜爱的人数相同？（全对才给分）______ 和 ______；\n(b) 已知三丙班全班有 30 人，投票当天有 ______ 位同学没有参与投票。","(a) 韩国、新加坡；(b) 4",[],"(a) 韩国和新加坡均为 5 人；(b) 已投票人数 = 10 + 5 + 6 + 5 = 26 人，没有投票：30 - 26 = 4 人。 ｜ 评分要点：(a) 全对才给分；(b) 须先加总 4 栏再用全班 30 人相减。","fill","由全班总人数减投票人数求缺席人数、相同数值并列(全对才给分)",{"kind":"bar_chart","orientation":"vertical","title":"三丙班同学最喜爱的旅游地点","unitPerGrid":1,"items":[{"label":"日本","value":10},{"label":"韩国","value":5},{"label":"台湾","value":6},{"label":"新加坡","value":5}]}],[1,"细看“小卖部昨日售出饮品数量”条形统计图（每 1 格代表 5 盒）：鲜奶 25 盒、豆奶 35 盒、橙汁 15 盒、清水 40 盒。\n(a) 售出 ______ 和 ______ 的总数量刚好与清水的销量相同（全对才给分）；\n(b) 售出最多和最少的饮品相差 ______ 盒。","(a) 鲜奶、橙汁；(b) 25",[],"(a) 鲜奶 25 + 橙汁 15 = 40 盒，刚好等于清水（40 盒）；(b) 40 - 15 = 25 盒。 ｜ 评分要点：(a) 全对才给分。","fill","1格代表5个单位与两项合计等于另一项",{"kind":"bar_chart","orientation":"vertical","title":"小卖部昨日售出饮品数量","unitPerGrid":5,"items":[{"label":"鲜奶","value":25},{"label":"豆奶","value":35},{"label":"橙汁","value":15},{"label":"清水","value":40}]}],[2,"学校规定报名人数“多于 15 人”的课外活动班才会加开新班。根据条形统计图（每 1 格代表 2 人）：合唱团 14 人、奥数班 18 人、游泳班 15 人（7 格半）、舞蹈班 22 人。哪些课外活动班会加开新班？（全对才给分）","奥数班、舞蹈班",[],"“多于 15 人”不包括刚刚好 15 人的游泳班，故只有奥数班（18 人）和舞蹈班（22 人）符合条件。 ｜ 评分要点：全对才给分；若误把 15 人的游泳班列入即得 0 分。","fill","“多于15人”不含等于15、半格判读(1格代表2)",{"kind":"bar_chart","orientation":"vertical","title":"课外活动班报名人数","unitPerGrid":2,"items":[{"label":"合唱团","value":14},{"label":"奥数班","value":18},{"label":"游泳班","value":15},{"label":"舞蹈班","value":22}]}],[1,"统计三乙班同学的上学方式：校车 9 人、地铁 7 人、公交车 6 人、步行 5 人。\n(a) 若用 1 个图案代表 1 人，校车一栏应画 ______ 个图案；\n(b) 乘坐公共交通工具（地铁和公交车）的共有 ______ 人；\n(c) 这个象形统计图的合适标题是：“______”。","(a) 9；(b) 13；(c) 三乙班同学上学方式统计（意思相符即可）",[],"(a) 校车 9 人画 9 个图案；(b) 7 + 6 = 13 人；(c) 标题须交代对象（三乙班同学）与统计项目（上学方式）。 ｜ 评分要点：(a)、(b) 精确评分；(c) 缺对象或主题酌扣。","fill","由统计数据绘制象形统计图及拟定标题",{"kind":"pictogram_1to1","title":"三乙班同学上学方式统计","unitPerIcon":1,"items":[{"label":"校车","count":9},{"label":"地铁","count":7},{"label":"公交车","count":6},{"label":"步行","count":5}]}],[1,"细看“图书馆一星期借出图书统计”条形统计图（每 1 格代表 10 本）：故事书 60 本、科学书 40 本、漫画书 80 本、工具书 20 本。\n(a) 借出最多的是 ______，共有 ______ 本；\n(b) 漫画书的借出量是工具书的 ______ 倍。","(a) 漫画书，80；(b) 4",[],"(a) 漫画书最高，共 80 本；(b) 80 ÷ 20 = 4 倍。 ｜ 评分要点：每空 1 分。","fill","1格代表10本读数与倍数",{"kind":"bar_chart","orientation":"vertical","title":"图书馆一星期借出图书统计","unitPerGrid":10,"items":[{"label":"故事书","value":60},{"label":"科学书","value":40},{"label":"漫画书","value":80},{"label":"工具书","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "zh-CN") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
