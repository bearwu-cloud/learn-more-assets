(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['zh-CN']=r.LM_MATH_BANKS_BY_LANG['zh-CN']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">每个 ● 代表 1 ' + (legendTxt || '人') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, '看附图计数器上的珠子，写出它表示的三位数：',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        '百位 ' + d[0] + ' 粒、十位 ' + d[1] + ' 粒、个位 ' + d[2] + ' 粒，合起来是 ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['百', '十', '个']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', '三百零五', '三百五', '三百五十', '三十五'],
        ['608', '六百零八', '六百八', '六百八十', '六十八'],
        ['409', '四百零九', '四百九', '四百九十', '四十九'],
        ['702', '七百零二', '七百二', '七百二十', '七十二']
      ]);
      return H.mkQ(1, '把三位数「' + pack[0] + '」写作中国数字（中文读法）：',
        pack[1], [pack[2], pack[3], pack[4]],
        '十位是 0 必须读作「零」，故读作「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['五百零七', '507', '570', '57', '5007'],
        ['八百四十', '840', '804', '84', '480'],
        ['九百一十二', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, '把「' + pack[0] + '」写作阿剌伯数字：',
        pack[1], [pack[2], pack[3], pack[4]],
        '对齐百、十、个三位写出，空缺补 0，得 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, '在「' + num + '」中，数字「' + a + '」是在哪一个数位？',
        '百位', ['十位', '个位', '千位'],
        '由右起数第 3 位是百位，' + a + ' 代表 ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, '在「' + num + '」中，数字「' + b + '」所代表的数值是多少？',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' 在十位，代表 ' + b + ' 个十，即 ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, '由 ' + h + ' 个百、' + t + ' 个十和 ' + u + ' 个一组成的数是多少？',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' ＋ ' + (t * 10) + ' ＋ ' + u + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, '比较「' + a + '」和「' + b + '」，哪一个数较大？',
        String(b), [String(a), '一样大', '无法比较'],
        '百位相同都是 ' + h + '，比较十位：5 ＞ 4，故 ' + b + ' 较大。', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, '按规律填数：' + start + '、' + (start + 50) + '、' + (start + 100) + '、□，□ 应填多少？',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        '每次加 50：' + (start + 100) + ' ＋ 50 ＝ ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, '按规律倒数：' + start + '、' + (start - 100) + '、' + (start - 200) + '、□，□ 应填多少？',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        '每次减 100，百位少 1 得 ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, '10 个「100」合起来是多少？',
        '1 000', ['100', '110', '10 000'],
        '10 个一百刚好满一千（1 000）。', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, '下列哪一个三位数是「双数」？',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        '看个位数字：个位是 0、2、4、6、8 的是双数，只有 ' + even + ' 符合。', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, '「最大的三位数」和「最小的三位数」分别是多少？',
        '999 和 100', ['999 和 101', '998 和 100', '1000 和 100'],
        '最小三位数是 100，最大三位数是 999。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, '用数字卡「0、4、7」各一次，组成【最小的三位数】，答案是多少？（小心百位不能放 0！）',
        '407', ['047', '470', '704'],
        '百位不能是 0，须放最小的非零数字 4，十位立即放 0，得 407！',
        { mode: 'fill', trap: '组最小三位数百位不可为 0' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, '用数字卡「2、5、8」各一次，组成【最大的三位单数】，答案是多少？',
        '825', ['852', '582', '285'],
        '单数个位必放单数 5，剩下 8 和 2 放高位由大至小排，得 825（852 是双数不合题意！）。',
        { mode: 'fill', trap: '最大单数须锁定个位为奇数' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, '由「' + start + '」开始，逐一减 1 倒数 4 次，会到达哪一个数？',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: '跨百位倒数易跳错十位' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, '在百、十、个三柱计数器上，把【4 粒珠】全部放上去，能表示出的「最小三位数」是多少？',
        '103', ['400', '130', '004'],
        '三位数百位最少要有 1 粒珠，余下 3 粒全放个位才能最小：103！',
        { mode: 'fill', trap: '计数器最小三位数百位必留 1 粒' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, '把「508、580、805、850」由【大至小】排列（全对才给分）：',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        '留心题目要求由「大至小」排列：850 ＞ 805 ＞ 580 ＞ 508。',
        { mode: 'mc', trap: '方向由大至小勿误排小至大' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, '数「' + num + '」里面【合共】有多少个「10」？（留心百位也要拆成 10！）',
        tens + ' 个', [(tens % 10) + ' 个', Math.floor(tens / 10) + ' 个', num + ' 个'],
        '每 100 有 10 个 10，故 ' + num + ' 合共有 ' + tens + ' 个 10（切勿只看十位数字 ' + (tens % 10) + '！）。',
        { mode: 'fill', trap: '只看十位数而忘计百位含有的十' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '（应用题）手工纸每 50 张一包，老师需要 320 张手工纸派给学生，最少要买多少包？买回来会多出多少张？',
        '最少买 7 包，多出 30 张', ['最少买 6 包，多出 20 张', '最少买 7 包，多出 20 张', '最少买 8 包，多出 80 张'],
        '6 包只有 300 张不够；7 包有 350 张足够，多出 350 － 320 ＝ 30 张！',
        { mode: 'mc', trap: '整包购买不足须多买 1 包' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '（思考题）猜一个三位数：① 它是双数；② 百位数字是最大的一位数；③ 十位数字比个位数字大 2；④ 各位数字加起来等于 15。这个三位数是多少？',
        '942', ['924', '951', '960'],
        '百位是 9，十位＋个位 ＝ 15 － 9 ＝ 6；又十位比个位大 2，故十位 4、个位 2（双数），答案 942！',
        { mode: 'mc', trap: '多条件推理数位组合' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        '由个位起对齐相加并进位：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        '个位满 10 进十位，十位满 10 进百位，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        '对齐数位退位相减：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝（留意个位对齐个位！）',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        '个位对齐个位、十位对齐十位：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' 个百加 ' + (b / 100) + ' 个百 ＝ ' + ((a + b) / 100) + ' 个百 ＝ ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, '已知 ' + a + ' ＋ ' + b + ' ＝ ' + sum + '，那么 ' + sum + ' － ' + b + ' 等于多少？',
        String(a), [String(b), String(sum), String(a + 10)],
        '加法与减法互为逆运算，和减去其中一个加数必得另一个加数 ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, '玩具车售 ' + p1 + ' 元，积木盒售 ' + p2 + ' 元，买这两件玩具共须付多少元？',
        tot + ' 元', [Math.abs(p1 - p2) + ' 元', (tot - 10) + ' 元', (tot + 100) + ' 元'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, '书架上层有故事书 ' + a + ' 本，下层有 ' + b + ' 本。上层比下层多多少本？',
        diff + ' 本', [(a + b) + ' 本', (diff + 10) + ' 本', (diff - 10) + ' 本'],
        a + ' － ' + b + ' ＝ ' + diff + ' 本。', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, '填空：□ ＋ ' + a + ' ＝ ' + b + '，方格 □ 应填多少？',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ ＝ ' + b + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        '500', ['400', '490', '510'],
        '个位和十位连续满十进位，刚好凑成 500。', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        '百位相减后变成 0 不须写出，答案是两位数 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, '计算：' + h + ' － ' + b + ' ＝（小心十位是 0 须向百位借 1 变 9！）',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' 的个位不够减，从百位借 1 后十位变 9、个位变 10：' + h + ' － ' + b + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '整百退位忘记十位变 9' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, '计算：' + a + ' － ' + b + ' ＝（小心十位 0 退位！）',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        '个位不够减向十位借 1（十位 0 须再向百位借 1 变 9）：' + a + ' － ' + b + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '中间零跨位借位' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + '有储蓄 ' + a + ' 元，比' + p[1] + '「多」' + diff + ' 元。' + p[1] + '有储蓄多少元？',
        b + ' 元', [(a + diff) + ' 元', (b + 10) + ' 元', (b - 10) + ' 元'],
        p[0] + '较多，即' + p[1] + '较少，用减法：' + a + ' － ' + diff + ' ＝ ' + b + ' 元（切勿见「多」就相加！）。',
        { mode: 'fill', trap: '逆向比较见多反减' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, '男生有 ' + a + ' 人，比女生「少」' + diff + ' 人。女生有多少人？',
        b + ' 人', [(a - diff) + ' 人', (b - 10) + ' 人', (a + b) + ' 人'],
        '男生较少，即女生较多，用加法：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' 人（切勿见「少」就相减！）。',
        { mode: 'fill', trap: '逆向比较见少反加' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, '填空：' + a + ' － □ ＝ ' + b + '，方格 □ 应填多少？',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '减数 ＝ 被减数 － 差 ＝ ' + a + ' － ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '未知减数误用加法' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, '店内有苹果 ' + apples + ' 个、橙 ' + oranges + ' 个和巧克力 ' + chocs + ' 盒。店内共有【水果】多少个？',
        tot + ' 个', [(tot + chocs) + ' 个', (apples + chocs) + ' 个', (oranges + chocs) + ' 个'],
        '巧克力不是水果（多余资讯），水果总数 ＝ ' + apples + ' ＋ ' + oranges + ' ＝ ' + tot + ' 个！',
        { mode: 'fill', trap: '多余资讯干扰（巧克力非水果）' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '（列式应用题）爸爸带了 500 元，买了一对 ' + p1 + ' 元的运动鞋和一个 ' + p2 + ' 元的背囊，应找回多少元？',
        change + ' 元', [tot + ' 元', (500 - p1) + ' 元', (change + 10) + ' 元'],
        '横式：500 － ' + p1 + ' － ' + p2 + ' ＝ ' + (500 - p1) + ' － ' + p2 + ' ＝ ' + change + ' 元。',
        { mode: 'word', trap: '两步购物连减找回' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '（思考题）小明计算「' + a + ' ＋ ' + b + '」时，不小心把 ' + b + ' 的十位「5」看成了「8」，他算出的错误结果比正确答案大了多少？',
        '30', ['3', '300', '80'],
        '十位多看了 8 － 5 ＝ 3 个十，所以结果大了 30！',
        { mode: 'mc', trap: '看错十位差值为几十而非几' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' ＋ ' + b + ' ＝ ' + (a + b) + '，再加 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        '由左至右相减：' + a + ' － ' + b + ' ＝ ' + (a - b) + '，再减 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' － ' + c + ' ＝',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        '由左至右：' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '，再减 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        '由左至右：' + a + ' － ' + b + ' ＝ ' + (a - b) + '，再加 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, '巴士上原有 ' + start + ' 位乘客，到站后有 ' + off + ' 位下车，再有 ' + on + ' 位上车。现在巴士上有多少位乘客？',
        ans + ' 位', [(start - off - on > 0 ? start - off - on : start) + ' 位', (start + off + on) + ' 位', (ans + 2) + ' 位'],
        start + ' － ' + off + ' ＋ ' + on + ' ＝ ' + ans + ' 位。', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, '巧算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        '先凑整：' + a + ' ＋ ' + c + ' ＝ 100，再加 ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, '图书馆原有儿童故事书 ' + orig + ' 本，上午借出 ' + out + ' 本，下午同学归还 ' + ret + ' 本。现在共有多少本？',
        ans + ' 本', [(orig - out - ret) + ' 本', (orig + out + ret) + ' 本', (ans + 10) + ' 本'],
        orig + ' － ' + out + ' ＋ ' + ret + ' ＝ ' + ans + ' 本。', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, '妈妈带了 300 元，买菜用了 ' + p1 + ' 元，买水果用了 ' + p2 + ' 元，还余多少元？',
        ans + ' 元', [(p1 + p2) + ' 元', (tot - p1 + p2) + ' 元', (ans + 10) + ' 元'],
        '300 － ' + p1 + ' － ' + p2 + ' ＝ ' + ans + ' 元。', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, '2A 班有 ' + c1 + ' 人、2B 班有 ' + c2 + ' 人、2C 班有 ' + c3 + ' 人，小二级这三班共有多少人？',
        ans + ' 人', [(c1 + c2) + ' 人', (ans + 10) + ' 人', (ans - 10) + ' 人'],
        c1 + ' ＋ ' + c2 + ' ＋ ' + c3 + ' ＝ ' + ans + ' 人。', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, '计算「120 － 40 ＋ 30」时，正确的计算次序是甚么？',
        '由左至右：先算 120 － 40 ＝ 80，再算 80 ＋ 30 ＝ 110',
        ['先算 40 ＋ 30 ＝ 70，再算 120 － 70 ＝ 50', '先算 120 ＋ 30 ＝ 150，再减 40 必须改作减 70', '哪个容易就先算后面'],
        '没有括号的加减混合必须「由左至右」依次计算！先算后面 40＋30 会算出错误答案 50。', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, '花店原有 400 枝玫瑰，上午卖出 ' + sold + ' 枝，中午新运到 ' + restock + ' 枝。现在花店有玫瑰多少枝？',
        ans + ' 枝', [(start - sold) + ' 枝', (start + sold - restock) + ' 枝', (ans + 10) + ' 枝'],
        '400 － ' + sold + ' ＋ ' + restock + ' ＝ ' + ans + ' 枝。', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + '有 ' + a + ' 元，' + p[1] + '有 ' + b + ' 元，两人合买一份售 ' + price + ' 元的生日礼物后，还余下多少元？',
        ans + ' 元', [(a + b) + ' 元', (a + b + price) + ' 元', (ans + 10) + ' 元'],
        a + ' ＋ ' + b + ' － ' + price + ' ＝ ' + ans + ' 元。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, '计算：' + a + ' － ' + b + ' ＋ ' + c + ' ＝（极高频陷阱：切勿先算 ' + b + ' ＋ ' + c + ' ＝ 100！）',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        '由左至右计算：' + a + ' － ' + b + ' ＝ ' + (a - b) + '，再加 ' + c + ' 得 ' + ans + '（误先加 ' + b + '＋' + c + ' 会错得 ' + (a - 100) + '！）。',
        { mode: 'fill', trap: 'a－b＋c 误先凑整 b＋c' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, '计算：' + a + ' － ' + b + ' ＋ ' + c + ' ＝（提示：可把「＋' + c + '」连同加号搬到前面先算！）',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        '带符号搬家：' + a + ' ＋ ' + c + ' － ' + b + ' ＝ ' + (a + c) + ' － ' + b + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '带符号搬家调整次序' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, '车厢内到站后有 ' + off + ' 人下车、' + on + ' 人上车，现在车厢内共有 ' + now + ' 人。请问巴士【原来】有多少位乘客？',
        orig + ' 位', [(now - off + on) + ' 位', (now + off + on) + ' 位', (orig + 2) + ' 位'],
        '倒推还原：上车的要减去、下车的要加回：' + now + ' － ' + on + ' ＋ ' + off + ' ＝ ' + orig + ' 位！',
        { mode: 'fill', trap: '倒推原来人数加减号相反' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, '巧算：' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(a - b + c), String(310), String(290)],
        '连减两数 ＝ 减去两数之和：500 － (' + b + ' ＋ ' + c + ') ＝ 500 － 200 ＝ 300！',
        { mode: 'fill', trap: '连减凑整与 a－b＋c 区别' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, '乙盒有波子 ' + b + ' 粒，甲盒比乙盒多 ' + d1 + ' 粒，丙盒比甲盒少 ' + d2 + ' 粒。丙盒有波子多少粒？',
        c + ' 粒', [(b - d2) + ' 粒', (b + d1 + d2) + ' 粒', a + ' 粒'],
        '先求甲盒 ＝ ' + b + ' ＋ ' + d1 + ' ＝ ' + a + ' 粒；再求丙盒 ＝ ' + a + ' － ' + d2 + ' ＝ ' + c + ' 粒。',
        { mode: 'fill', trap: '两步连环比较看清参照对象' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, '计算：400 － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 － ' + b + ' ＝ ' + (400 - b) + '，再减 ' + c + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '整百退位后再连减' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '（列式应用题）小一级有 ' + a + ' 人，小二级有 ' + b + ' 人，小三级有 ' + c + ' 人。小一和小二两级的总人数比小三级多多少人？',
        diff + ' 人', [(a + b) + ' 人', (a + b + c) + ' 人', (diff + 10) + ' 人'],
        '横式：' + a + ' ＋ ' + b + ' － ' + c + ' ＝ ' + (a + b) + ' － ' + c + ' ＝ ' + diff + ' 人。',
        { mode: 'word', trap: '两组总和再与第三组求差' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '（思考题）甲篮原本比乙篮多一些苹果。妈妈从甲篮拿了 ' + move + ' 个苹果放到乙篮后，两篮的苹果刚好一样多。请问甲篮【原来】比乙篮多多少个苹果？',
        diff + ' 个', [move + ' 个', (move + 10) + ' 个', (move * 4) + ' 个'],
        '甲少 ' + move + ' 个同时乙多 ' + move + ' 个，两篮差距缩短了 ' + move + ' ＋ ' + move + ' ＝ ' + diff + ' 个，故原来多 ' + diff + ' 个！',
        { mode: 'mc', trap: '移多补少原差为移动数的 2 倍' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' ＋ ').slice(0, -3);
      return H.mkQ(1, '把连加算式「' + expr + '」改写成乘法算式，并写出答案：',
        n + ' × ' + times + ' ＝ ' + (n * times),
        [n + ' ＋ ' + times + ' ＝ ' + (n + times), n + ' × ' + (times - 1) + ' ＝ ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' ＝ ' + (n * (times + 1))],
        '有 ' + times + ' 个 ' + n + ' 相加，写作 ' + n + ' × ' + times + ' ＝ ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, '计算：' + a + ' × ' + b + ' ＝',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, '填空：□ × ' + a + ' ＝ ' + prod + '，方格 □ 应填多少？',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        '背 ' + a + ' 的乘法表：' + x + ' × ' + a + ' ＝ ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, '下列哪一道算式的答案与「' + a + ' × ' + b + '」相等？',
        b + ' × ' + a, [a + ' ＋ ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        '乘法交换律：交换被乘数与乘数位置，积不变（' + a + ' × ' + b + ' ＝ ' + b + ' × ' + a + '）。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, '计算：' + a + ' × 0 ＝',
        '0', [String(a), '1', String(a * 10)],
        '0 个 ' + a + ' 相加等于 0，任何数乘 0 都是 0。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, '计算：1 × ' + a + ' ＝',
        String(a), ['1', '0', String(a + 1)],
        '1 个 ' + a + ' 就是 ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, '每盒蛋挞有 ' + per + ' 个，妈妈买了 ' + boxes + ' 盒，共有蛋挞多少个？',
        tot + ' 个', [(per + boxes) + ' 个', (tot + per) + ' 个', (tot - boxes) + ' 个'],
        per + ' × ' + boxes + ' ＝ ' + tot + ' 个。', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? '蚂蚁（每只 6 条腿）' : '小狗（每只 4 条腿）';
      return H.mkQ(1, '草地上有 ' + n + ' 只' + ani + '，牠们合共有多少条腿？',
        (legs * n) + ' 条', [(legs + n) + ' 条', (legs * (n + 1)) + ' 条', (legs * (n - 1)) + ' 条'],
        legs + ' × ' + n + ' ＝ ' + (legs * n) + ' 条。', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' 个星期合共有多少天？',
        days + ' 天', [(weeks * 5) + ' 天', (weeks + 7) + ' 天', (days + 7) + ' 天'],
        '1 星期 ＝ 7 天，' + weeks + ' × 7 ＝ ' + days + ' 天。', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, '每张贴纸簿可贴 10 张贴纸，' + n + ' 本贴纸簿合共可贴多少张贴纸？',
        (n * 10) + ' 张', [(n + 10) + ' 张', (n * 5) + ' 张', (n * 10 + 10) + ' 张'],
        '10 × ' + n + ' ＝ ' + (n * 10) + ' 张。', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, '红珠有 ' + base + ' 粒，蓝珠的数量是红珠的 ' + k + ' 倍，蓝珠有多少粒？',
        ans + ' 粒', [(base + k) + ' 粒', (ans + base) + ' 粒', (ans - k) + ' 粒'],
        base + ' × ' + k + ' ＝ ' + ans + ' 粒。', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, '早会时学生排成 ' + r + ' 行，每行有 ' + c + ' 人，共有学生多少人？',
        tot + ' 人', [(r + c) + ' 人', (tot + r) + ' 人', (tot - c) + ' 人'],
        c + ' × ' + r + ' ＝ ' + tot + ' 人。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '「' + a + ' × ' + b + ' ＋ ' + a + '」等于「' + a + ' × □」，方格 □ 应填多少？',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' 个 ' + a + ' 再加 1 个 ' + a + '，共有 ' + (b + 1) + ' 个 ' + a + '，即 ' + a + ' × ' + (b + 1) + '！',
        { mode: 'fill', trap: '乘法意义：多加 1 个即乘数加 1' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, '比较「0 × ' + n + '」与「0 ＋ ' + n + '」，哪一个结果较大？',
        '0 ＋ ' + n + ' 较大', ['0 × ' + n + ' 较大', '两者相等', '两者都是 0'],
        '0 × ' + n + ' ＝ 0，但 0 ＋ ' + n + ' ＝ ' + n + '，故 0 ＋ ' + n + ' 较大！',
        { mode: 'mc', trap: '0 乘任何数为 0，0 加任何数不变' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + '和 ' + friends + ' 位朋友每人各买了 ' + each + ' 粒鱼蛋，他们合共买了多少粒鱼蛋？',
        tot + ' 粒', [(friends * each) + ' 粒', (each + friends) + ' 粒', (tot + each) + ' 粒'],
        '总人数 ＝ ' + name + '（1 人）＋ ' + friends + ' 位朋友 ＝ ' + people + ' 人！共买 ' + each + ' × ' + people + ' ＝ ' + tot + ' 粒。',
        { mode: 'fill', trap: '主角和 N 位朋友（漏计主角）' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, '鞋柜里放了 ' + pairs + ' 对运动鞋，鞋柜里合共有多少【只】运动鞋？',
        tot + ' 只', [pairs + ' 只', (pairs + 2) + ' 只', (pairs * 4) + ' 只'],
        '1 对 ＝ 2 只，' + pairs + ' 对 ＝ 2 × ' + pairs + ' ＝ ' + tot + ' 只！',
        { mode: 'fill', trap: '隐藏数量（1 对＝2 只）' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, '每枝笔售 ' + p + ' 元，小朗买了 ' + q + ' 枝，付 60 元，应找回多少元？',
        change + ' 元', [(p * q) + ' 元', (paid - p) + ' 元', (change + p) + ' 元'],
        '总价 ＝ ' + p + ' × ' + q + ' ＝ ' + (p * q) + ' 元；找回 ＝ 60 － ' + (p * q) + ' ＝ ' + change + ' 元（勿直接答总价！）。',
        { mode: 'fill', trap: '乘法后忘减原款求找回' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, '每个菠萝包售 ' + p + ' 元，爸爸买了「半打」菠萝包，共须付多少元？',
        tot + ' 元', [(p * 12) + ' 元', (p * 5) + ' 元', (p + 6) + ' 元'],
        '半打 ＝ 6 个，共须付 ' + p + ' × 6 ＝ ' + tot + ' 元。',
        { mode: 'fill', trap: '隐藏数量（半打＝6）' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '（思考题）校门前笔直的路上种了 ' + trees + ' 棵树，每相邻两棵树之间相距 ' + gap + ' 米。第 1 棵树到最后一棵（第 ' + trees + ' 棵）树相距多少米？（小心数间隔！）',
        dist + ' 米', [(trees * gap) + ' 米', ((trees + 1) * gap) + ' 米', (trees + gap) + ' 米'],
        trees + ' 棵树之间只有 (' + trees + ' － 1) ＝ ' + (trees - 1) + ' 个间隔！距离 ＝ ' + gap + ' × ' + (trees - 1) + ' ＝ ' + dist + ' 米（切勿直接乘 ' + trees + '！）。',
        { mode: 'word', trap: '植树间隔数＝棵数减 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 和 3 × 4', '2 × 5 和 3 × 4', '2 × 6 和 3 × 5', '2 × 7 和 3 × 4'],
        [18, '2 × 9 和 3 × 6', '2 × 8 和 3 × 6', '2 × 9 和 4 × 5', '3 × 5 和 2 × 9'],
        [24, '3 × 8 和 4 × 6', '3 × 7 和 4 × 6', '3 × 8 和 4 × 5', '4 × 7 和 3 × 8']
      ]);
      return H.mkQ(3, '（思考题）下列哪一组乘法算式的积都刚好等于「' + pack[0] + '」？',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' 的积同样等于 ' + pack[0] + '。',
        { mode: 'mc', trap: '同积异乘法口诀配对' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        '想乘法口诀：' + d + ' × ' + q + ' ＝ ' + n + '，所以商是 ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, '把 ' + n + ' 粒糖平均分给 ' + d + ' 位小朋友，每人分得多少粒？',
        q + ' 粒', [(q + 1) + ' 粒', (n - d) + ' 粒', (q - 1) + ' 粒'],
        n + ' ÷ ' + d + ' ＝ ' + q + ' 粒。', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, '有 ' + tot + ' 个苹果，每 ' + per + ' 个装成一袋，刚好可装成多少袋？',
        bags + ' 袋', [per + ' 袋', (bags + 1) + ' 袋', (tot - per) + ' 袋'],
        tot + ' ÷ ' + per + ' ＝ ' + bags + ' 袋。', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, '根据乘法算式「' + a + ' × ' + b + ' ＝ ' + prod + '」，可以写出哪一道除法算式？',
        prod + ' ÷ ' + a + ' ＝ ' + b,
        [a + ' ÷ ' + b + ' ＝ ' + prod, prod + ' ÷ ' + a + ' ＝ ' + a, b + ' ÷ ' + a + ' ＝ ' + prod],
        '积除以其中一个因数等于另一个因数：' + prod + ' ÷ ' + a + ' ＝ ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, '在除法算式「' + n + ' ÷ ' + d + ' ＝ ' + q + '」中，除数和商分别是多少？',
        '除数是 ' + d + '，商是 ' + q,
        ['除数是 ' + n + '，商是 ' + d, '除数是 ' + q + '，商是 ' + d, '除数是 ' + d + '，商是 ' + n],
        n + ' 是被除数，' + d + ' 是除数，' + q + ' 是商。', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, '计算：' + a + ' ÷ ' + a + ' ＝',
        '1', ['0', String(a), String(a * a)],
        '把 ' + a + ' 件物品平均分给 ' + a + ' 人，每人分得 1 件！', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, '计算：' + a + ' ÷ 1 ＝',
        String(a), ['1', '0', String(a - 1)],
        '任何数除以 1 仍得原数 ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, '计算：0 ÷ ' + d + ' ＝',
        '0', [String(d), '1', String(d - 1)],
        '空碟子里有 0 粒糖，分给 ' + d + ' 人每人分得 0 粒。', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, '买 ' + q + ' 支相同的圆珠笔共付 ' + tot + ' 元，平均每支圆珠笔售多少元？',
        p + ' 元', [(p + 1) + ' 元', (tot - q) + ' 元', (p - 1) + ' 元'],
        tot + ' ÷ ' + q + ' ＝ ' + p + ' 元。', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, '从 ' + n + ' 里面连续减去 ' + d + '，要减多少次才刚好变成 0？',
        q + ' 次', [d + ' 次', (q + 1) + ' 次', (n - d) + ' 次'],
        '除法就是连减的简便算法：' + n + ' ÷ ' + d + ' ＝ ' + q + ' 次。', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, '篮子内有 ' + a + ' 个橙和 ' + b + ' 个苹果，橙的数量是苹果的多少倍？',
        k + ' 倍', [(a - b) + ' 倍', (k + 1) + ' 倍', b + ' 倍'],
        a + ' ÷ ' + b + ' ＝ ' + k + ' 倍。', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' 天等于多少个星期？',
        w + ' 个星期', [(w + 1) + ' 个星期', (days - 7) + ' 个星期', (w - 1) + ' 个星期'],
        days + ' ÷ 7 ＝ ' + w + ' 个星期。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, '填空：□ ÷ ' + a + ' ＝ ' + b + '，方格 □ 应填多少？（小心不要用除法！）',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        '被除数 ＝ 除数 × 商 ＝ ' + a + ' × ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '求被除数须用乘法' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, '填空：' + a + ' ÷ □ ＝ ' + b + '，方格 □ 应填多少？',
        String(x), [String(a - b), String(x + 1), String(b)],
        '除数 ＝ 被除数 ÷ 商 ＝ ' + a + ' ÷ ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '求未知除数误用减法或乘法' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + '和 ' + friends + ' 位朋友平分 ' + tot + ' 张贴纸，每人分得多少张？',
        each + ' 张', [Math.round(tot / friends) + ' 张', (each + 1) + ' 张', (tot - friends) + ' 张'],
        '共有 ' + name + '（1 人）＋ ' + friends + ' 位朋友 ＝ ' + people + ' 人！每人分得 ' + tot + ' ÷ ' + people + ' ＝ ' + each + ' 张。',
        { mode: 'fill', trap: '主角和 N 位朋友平分（除数为 N＋1）' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, '故事书有 ' + a + ' 本，故事书的数量是漫画书的 ' + k + ' 倍。漫画书有多少本？',
        b + ' 本', [(a - k) + ' 本', (a + k) + ' 本', (b + 1) + ' 本'],
        '故事书多、漫画书少，求漫画书须用除法：' + a + ' ÷ ' + k + ' ＝ ' + b + ' 本（见「倍」勿误乘！）。',
        { mode: 'fill', trap: '逆向倍数误用乘法' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, '下列哪一道算式是「有意义而且答案等于 0」的？',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 － 0'],
        '0 可以作被除数（0 ÷ 6 ＝ 0），但 0 绝对不能作除数（6 ÷ 0 无意义）！',
        { mode: 'mc', trap: '0 不可作除数' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, '把一条长 ' + len + ' 厘米的丝带对折一次，再对折一次（共对折两次），剪开后每段长多少厘米？',
        ans + ' 厘米', [(len / 2) + ' 厘米', (len - 2) + ' 厘米', (ans + 2) + ' 厘米'],
        '对折 1 次变 2 段，对折 2 次变 2 × 2 ＝ 4 段！每段长 ' + len + ' ÷ 4 ＝ ' + ans + ' 厘米（不是除以 2！）。',
        { mode: 'fill', trap: '对折两次变 4 段而非 2 段' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '（列式应用题）老师有红苹果 ' + a + ' 个和青苹果 ' + b + ' 个，把全部苹果平均分成 ' + d + ' 碟，每碟有多少个苹果？',
        each + ' 个', [tot + ' 个', (each + 1) + ' 个', (each - 1) + ' 个'],
        '总数 ＝ ' + a + ' ＋ ' + b + ' ＝ ' + tot + ' 个；每碟 ＝ ' + tot + ' ÷ ' + d + ' ＝ ' + each + ' 个。',
        { mode: 'word', trap: '两步应用：先合共再均分' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '（思考题）把一条长 ' + tot + ' 厘米的木条均匀地「锯了 ' + cuts + ' 刀」，每小段木条长多少厘米？（小心：锯 ' + cuts + ' 刀会变成几段？）',
        each + ' 厘米', [Math.round(tot / cuts) + ' 厘米', (each + 1) + ' 厘米', (tot - cuts) + ' 厘米'],
        '锯 ' + cuts + ' 刀会分成 ' + cuts + ' ＋ 1 ＝ ' + segs + ' 段！每段长 ' + tot + ' ÷ ' + segs + ' ＝ ' + each + ' 厘米（切勿直接除以 ' + cuts + '！）。',
        { mode: 'word', trap: '锯木段数＝刀数加 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝（写出商和余数）',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' ＝ ' + (d * q) + '，余下 ' + n + ' － ' + (d * q) + ' ＝ ' + r + '（' + r + ' ＜ ' + d + '）。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, '在有余数的除法算式「□ ÷ ' + d + ' ＝ 6 … ★」中，余数 ★ 最大可以是多少？',
        String(d - 1), [String(d), String(d + 1), '1'],
        '余数必须比除数小，故最大余数 ＝ ' + d + ' － 1 ＝ ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, '下列哪一道有余数除法算式是【错误】的？',
        '31 ÷ 6 ＝ 4 … 7', ['31 ÷ 6 ＝ 5 … 1', '29 ÷ 6 ＝ 4 … 5', '25 ÷ 6 ＝ 4 … 1'],
        '31 ÷ 6 ＝ 4 … 7 中，余数 7 大于除数 6，代表商不够大（应商 5 余 1）！', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '把 ' + n + ' 粒波子平均分给 ' + d + ' 位小朋友，每人分得 ' + q + ' 粒后，还余下多少粒？',
        r + ' 粒', [q + ' 粒', (d - r) + ' 粒', (r + 1) + ' 粒'],
        n + ' ÷ ' + d + ' ＝ ' + q + ' … ' + r + '，还余下 ' + r + ' 粒。', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, '有 ' + n + ' 个橙，每 ' + per + ' 个装成一袋，最多可装满多少袋？还余多少个？',
        q + ' 袋，余 ' + r + ' 个', [r + ' 袋，余 ' + q + ' 个', (q + 1) + ' 袋，余 0 个', (q - 1) + ' 袋，余 ' + (r + per) + ' 个'],
        n + ' ÷ ' + per + ' ＝ ' + q + '（袋）… ' + r + '（个）。', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '一个数除以 ' + d + '，商是 ' + q + '，余数是 ' + r + '。这个数是多少？',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        '被除数 ＝ ' + d + ' × ' + q + ' ＋ ' + r + ' ＝ ' + (d * q) + ' ＋ ' + r + ' ＝ ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' 天等于多少个星期零多少天？',
        w + ' 个星期零 ' + r + ' 天', [(w + 1) + ' 个星期零 ' + r + ' 天', r + ' 个星期零 ' + w + ' 天', w + ' 个星期零 ' + (7 - r) + ' 天'],
        days + ' ÷ 7 ＝ ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, '下列哪一个数除以 ' + d + ' 之后「没有余数」？',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' ＝ ' + (good / d) + '，刚好整除无余数。', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, '在「□ ÷ ▲ ＝ 5 … ' + r + '」中，除数 ▲ 【最少】是多少？',
        String(r + 1), [String(r), String(r - 1), '1'],
        '除数必须大于余数 ' + r + '，故除数最少是 ' + r + ' ＋ 1 ＝ ' + (r + 1) + '！', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, '把任何一个「单数」（例如 ' + odd + '）除以 2，余数一定是甚么？',
        '1', ['0', '2', '3'],
        '双数除以 2 余 0，单数除以 2 必余 1。', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, '方格 □ 内最大可填上甚么整数，使「□ × ' + d + ' ＜ ' + n + '」成立？',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' ＝ ' + (d * q) + ' ＜ ' + n + '，而 ' + (q + 1) + ' × ' + d + ' ＝ ' + (d * (q + 1)) + ' ＞ ' + n + '，故最大填 ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, '每张贴纸售 ' + p + ' 元，小晴有 ' + money + ' 元，最多可买多少张？还余多少元？',
        q + ' 张，余 ' + r + ' 元', [(q + 1) + ' 张，余 0 元', r + ' 张，余 ' + q + ' 元', q + ' 张，余 ' + (p - r) + ' 元'],
        money + ' ÷ ' + p + ' ＝ ' + q + '（张）… ' + r + '（元）。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, '有 ' + people + ' 位小朋友坐的士去公园，每辆的士最多坐 ' + cap + ' 人。最少需要多少辆的士？',
        (full + 1) + ' 辆', [full + ' 辆', (full + 2) + ' 辆', r + ' 辆'],
        people + ' ÷ ' + cap + ' ＝ ' + full + '（辆）… ' + r + '（人）；余下 ' + r + ' 人仍要多坐 1 辆（进一法），最少需 ' + (full + 1) + ' 辆！',
        { mode: 'fill', trap: '余数进一法（最少需要）' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, '每 ' + need + ' 朵花扎成一束，花店有 ' + tot + ' 朵花，最多可扎成多少束完整的花束？',
        q + ' 束', [(q + 1) + ' 束', r + ' 束', (q - 1) + ' 束'],
        tot + ' ÷ ' + need + ' ＝ ' + q + '（束）… ' + r + '（朵）；余下 ' + r + ' 朵不够扎 1 束（去尾法），最多扎 ' + q + ' 束！',
        { mode: 'fill', trap: '余数去尾法（最多可做）' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, '老师有 ' + tot + ' 粒糖，想平均分给 ' + d + ' 位同学而没有剩余。老师最少要「再买多」多少粒糖？',
        add + ' 粒', [r + ' 粒', d + ' 粒', (add + d) + ' 粒'],
        tot + ' ÷ ' + d + ' ＝ ' + q + ' … ' + r + '；已有余数 ' + r + ' 粒，再买 ' + d + ' － ' + r + ' ＝ ' + add + ' 粒就刚好凑够多派一轮！',
        { mode: 'fill', trap: '补足余数（除数减余数）' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, '盒内有 ' + tot + ' 块饼干，每 ' + d + ' 块装一包。最少要「拿走」多少块，剩下的才刚好能装满整数包？',
        r + ' 块', [(d - r) + ' 块', q + ' 块', d + ' 块'],
        tot + ' ÷ ' + d + ' ＝ ' + q + ' … ' + r + '；把多出的余数 ' + r + ' 块拿走就刚好整除！',
        { mode: 'fill', trap: '区分拿走（余数）与加多（除数减余数）' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, '在「□ ÷ ' + d + ' ＝ ' + q + ' … ★」中，被除数 □ 【最大】可以是多少？',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        '要使被除数最大，余数须取最大值 (' + d + ' － 1) ＝ ' + maxR + '：□ ＝ ' + d + ' × ' + q + ' ＋ ' + maxR + ' ＝ ' + maxN + '！',
        { mode: 'fill', trap: '最大被除数须取最大余数 d－1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['红色', '黄色', '蓝色', '绿色'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, '礼堂彩旗按「红、黄、蓝、绿、红、黄、蓝、绿…」4 色依次重复排列，第 ' + n + ' 面彩旗是甚么颜色？',
        ans, colors.filter(function (c) { return c !== ans; }),
        '每 4 面一组：' + n + ' ÷ 4 ＝ ' + Math.floor(n / 4) + ' 组余 ' + r + ' 面，余 ' + r + ' 对应每组第 ' + (r || 4) + ' 个颜色——' + ans + '！',
        { mode: 'mc', trap: '周期问题用余数对应位置' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['红珠', '黄珠', '蓝珠', '白珠', '绿珠'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '（思考题）一条手链按「红、黄、蓝、白、绿」5 粒一组重复穿成，第 ' + n + ' 粒是甚么颜色的珠子？（小心没有余数！）',
        '绿珠', ['红珠', '黄珠', '白珠'],
        n + ' ÷ 5 ＝ ' + (n / 5) + ' 组刚好没有余数，代表这粒正是第 ' + (n / 5) + ' 组的【最后一粒】——绿珠（切勿误答第 1 粒红珠！）。',
        { mode: 'mc', trap: '周期整除（余 0）对应组尾最后一项' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '（列式应用题）2A 班有男生 ' + boys + ' 人和女生 ' + girls + ' 人去划艇，每艘小艇最多载 ' + cap + ' 人。全班最少需要租多少艘小艇？',
        boats + ' 艘', [Math.floor(tot / cap) + ' 艘', (boats + 1) + ' 艘', (tot % cap) + ' 艘'],
        '总人数 ＝ ' + boys + ' ＋ ' + girls + ' ＝ ' + tot + ' 人；' + tot + ' ÷ ' + cap + ' ＝ ' + Math.floor(tot / cap) + '（艘）… ' + (tot % cap) + '（人）；进一法最少需 ' + boats + ' 艘。',
        { mode: 'word', trap: '先加总人数再用进一法租船' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, '看附图计数器上的算珠，写出它表示的四位数：',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        '千位 ' + d[0] + '、百位 ' + d[1] + '、十位 ' + d[2] + '、个位 ' + d[3] + '，写作 ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['千', '百', '十', '个']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', '三千零四十五', '三千四十五', '三千零四五', '三百四十五'],
        ['5 208', '五千二百零八', '五千二百八', '五千零二百零八', '五千二百八十'],
        ['7 060', '七千零六十', '七千六十', '七千零六', '七千六百']
      ]);
      return H.mkQ(1, '把四位数「' + pack[0] + '」写作中国数字（中文读法）：',
        pack[1], [pack[2], pack[3], pack[4]],
        '中间的 0 必须读作「零」，末尾的 0 不读，读作「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', '四千零六', '四千零零六', '四千六十', '四千六百'],
        ['6 009', '六千零九', '六千零零九', '六千九十', '六百零九'],
        ['8 003', '八千零三', '八千零零三', '八千三十', '八千三百']
      ]);
      return H.mkQ(1, '把四位数「' + pack[0] + '」写作中国数字（中文读法）：',
        pack[1], [pack[2], pack[3], pack[4]],
        '中间连续两个 0 只读一个「零」，读作「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['二千零五十', '2 050', '2 500', '2 005', '250'],
        ['五千三百零四', '5 304', '5 340', '5 034', '534'],
        ['九千零八', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, '把「' + pack[0] + '」写作阿剌伯数字：',
        pack[1], [pack[2], pack[3], pack[4]],
        '对齐千、百、十、个四个数位补齐 0，得 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, '在「' + num + '」中，数字「' + a + '」是在哪一个数位？',
        '千位', ['百位', '十位', '万位'],
        '由右起数第 4 位是千位，' + a + ' 代表 ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, '在「' + num + '」中，数字「' + b + '」所代表的数值是多少？',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' 在百位，代表 ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, '计算：' + (th * 1000) + ' ＋ ' + (t * 10) + ' ＋ ' + u + ' ＝',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        '百位没有数须补 0，合起来得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, '比较「' + a + '」和「' + b + '」，哪一个较大？',
        String(b), [String(a), '一样大', '无法比较'],
        '千位相同，百位 9 ＞ 8，故 ' + b + ' 较大。', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, '按规律顺数：' + start + '、' + (start + 500) + '、' + (start + 1000) + '、□，□ 应填多少？',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        '每次加 500：' + (start + 1000) + ' ＋ 500 ＝ ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, '多少个「' + unit + '」合起来刚好等于 1 000？',
        cnt + ' 个', [(cnt * 2) + ' 个', (cnt + 1) + ' 个', (cnt === 10 ? 100 : 10) + ' 个'],
        unit + ' × ' + cnt + ' ＝ 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, '「最小的四位数」比「最大的三位数」大多少？',
        '1', ['10', '100', '1 000'],
        '1 000 － 999 ＝ 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, '由 ' + th + ' 个千和 ' + t + ' 个十组成的数是多少？',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' ＋ ' + (t * 10) + ' ＝ ' + ans + '（百位与个位补 0）。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, '下列哪一个四位数读作中国数字时，【不需要读出任何一个「零」】？',
        '3 400', ['3 040', '3 404', '3 004'],
        '3 400 的两个 0 都在末尾不须读（读「三千四百」）；其余三数中间皆有 0 必读「零」！',
        { mode: 'mc', trap: '末尾零不读、中间零必读' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, '用数字卡「0、3、6、8」各一次，组成【最小的四位数】，答案是多少？',
        '3 068', ['0 368', '3 608', '3 680'],
        '千位不能放 0，先放最小非零数字 3，百位紧接放 0，其余从小到大排得 3 068！',
        { mode: 'fill', trap: '组最小四位数千位不可为 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, '用数字卡「1、4、7、9」各一次，组成【最大的四位双数】，答案是多少？',
        '9 714', ['9 741', '9 471', '7 914'],
        '双数个位必放双数 4，其余 9、7、1 由大至小放高位，得 9 714（9 741 是单数！）。',
        { mode: 'fill', trap: '最大双数须锁定个位为偶数' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, '由「' + start + '」开始，每次减 1 倒数 4 次，会到达哪一个数？',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: '跨千位倒数连续退位' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, '把「4 080、4 008、4 800、4 088」由【小至大】排列（全对才给分）：',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        '先比百位再比十位与个位：4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800。',
        { mode: 'mc', trap: '多零四位数大小排序' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, '数「' + num + '」里面【合共】包含多少个「100」？',
        h + ' 个', [(h % 10) + ' 个', Math.floor(h / 10) + ' 个', (h * 10) + ' 个'],
        '每 1 000 有 10 个 100，故 ' + num + ' 合共包含 ' + h + ' 个 100（勿只看百位数字！）。',
        { mode: 'fill', trap: '只看百位数忘计千位含有的百' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '（思考题）在千、百、十、个四柱计数器上，把【5 粒算珠】全部放上去，能表示出的「最大四位数」和「最小四位数」分别是多少？',
        '最大 5 000，最小 1 004', ['最大 5 000，最小 1 040', '最大 5 555，最小 1 004', '最大 4 100，最小 1 004'],
        '全放千位得最大 5 000；千位留 1 粒、余下 4 粒全放个位得最小 1 004！',
        { mode: 'mc', trap: '计数器限定珠数组最大与最小四位数' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '（思考题）用数字卡「1、5、8、9」各一次，组成一个【最接近 6 000】的四位数，答案是多少？',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 与 6 000 只相差 19，是所有排列中最接近 6 000 的！',
        { mode: 'mc', trap: '最接近 6000 须用 59XX 尽量放大' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' 米（m）等于多少厘米（cm）？',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 米 ＝ 100 厘米，故 ' + m + ' 米 ＝ ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' 厘米等于多少米？',
        m + ' 米', [(m * 10) + ' 米', (m * 100) + ' 米', (m + 1) + ' 米'],
        '每 100 厘米等于 1 米，故 ' + (m * 100) + ' 厘米 ＝ ' + m + ' 米。', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '「' + m + ' 米 ' + cm + ' 厘米」等于多少厘米？',
        tot + ' 厘米', [(m * 10 + cm) + ' 厘米', (m + cm) + ' 厘米', (tot + 10) + ' 厘米'],
        m + ' 米 ＝ ' + (m * 100) + ' 厘米，加 ' + cm + ' 厘米 ＝ ' + tot + ' 厘米。', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' 厘米等于多少米多少厘米？',
        m + ' 米 ' + cm + ' 厘米', [cm + ' 米 ' + m + ' 厘米', (m * 10) + ' 米 ' + cm + ' 厘米', (m + 1) + ' 米 ' + cm + ' 厘米'],
        tot + ' cm ＝ ' + (m * 100) + ' cm ＋ ' + cm + ' cm ＝ ' + m + ' 米 ' + cm + ' 厘米。', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['一枝铅笔的长度（约 16 单位）', '厘米（cm）', '米（m）', '克（g）', '升（L）'],
        ['课室黑板的长度（约 4 单位）', '米（m）', '厘米（cm）', '公斤（kg）', '毫升（mL）'],
        ['一辆双层巴士的高度（约 4 单位）', '米（m）', '厘米（cm）', '克（g）', '分钟'],
        ['一本故事书的阔度（约 18 单位）', '厘米（cm）', '米（m）', '公斤（kg）', '小时']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」，括号内最适合填入哪一个长度单位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '较短物件用厘米（cm）；黑板、巴士、旗杆、泳池用米（m）。', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, '「半米」等于多少厘米？',
        '50 厘米', ['5 厘米', '500 厘米', '10 厘米'],
        '1 米 ＝ 100 厘米，半米 ＝ 100 ÷ 2 ＝ 50 厘米。', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, '红绳长 ' + a + ' cm，蓝绳长 ' + b + ' cm，两条绳合共长多少米多少厘米？',
        '1 米 ' + (tot - 100) + ' 厘米', ['1 米 ' + tot + ' 厘米', '2 米 ' + (tot - 100) + ' 厘米', (tot - 100) + ' 厘米'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' cm ＝ 1 米 ' + (tot - 100) + ' 厘米。', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, '一条长 1 米的丝带，剪去 ' + cut + ' 厘米后，还余多少厘米？',
        rem + ' 厘米', [(cut - 1) + ' 厘米', (rem + 10) + ' 厘米', (100 + cut) + ' 厘米'],
        '1 米 ＝ 100 厘米；100 － ' + cut + ' ＝ ' + rem + ' 厘米。', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + '身高 1 米 35 厘米，' + p[1] + '身高 128 厘米。谁较高？高多少厘米？',
        p[0] + '较高，高 ' + diff + ' 厘米', [p[1] + '较高，高 ' + diff + ' 厘米', p[0] + '较高，高 17 厘米', '两人一样高'],
        '1 米 35 厘米 ＝ 135 厘米 ＞ 128 厘米，高 135 － 128 ＝ ' + diff + ' 厘米。', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, '要量度学校操场跑道的长度，选用哪一种量度工具最方便？',
        '滚轮（或拉尺）', ['15 厘米短直尺', '三角尺', '磅秤'],
        '较长距离适合用滚轮或长拉尺量度。', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, '甲绳长 ' + a + ' cm，乙绳长 ' + b + ' cm，再加一条长多少 cm 的丙绳，三条合共刚好是 2 米？',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 米 ＝ 200 cm；200 － ' + a + ' － ' + b + ' ＝ ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, '小明每一步长 50 厘米，他走多少步刚好是 ' + m + ' 米？',
        steps + ' 步', [m + ' 步', (steps * 2) + ' 步', (steps + 1) + ' 步'],
        m + ' 米 ＝ ' + (m * 100) + ' 厘米；' + (m * 100) + ' ÷ 50 ＝ ' + steps + ' 步。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '「' + m + ' 米 ' + cm + ' 厘米」等于多少厘米？（小心十位要补 0！）',
        tot + ' 厘米', [(m * 10 + cm) + ' 厘米', (m * 100 + cm * 10) + ' 厘米', (m + cm) + ' 厘米'],
        m + ' 米 ＝ ' + (m * 100) + ' 厘米，加 ' + cm + ' 厘米 ＝ ' + tot + ' 厘米（不是 ' + (m * 10 + cm) + ' 或 ' + (m * 100 + cm * 10) + ' 厘米！）。',
        { mode: 'fill', trap: '米化厘米漏补十位 0' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, '比较「' + m + ' 米 ' + cm + ' 厘米」和「' + v2 + ' 厘米」，哪一个较长？',
        v2 + ' 厘米较长', ['两者一样长', m + ' 米 ' + cm + ' 厘米较长', '无法比较'],
        m + ' 米 ' + cm + ' 厘米 ＝ ' + v1 + ' 厘米 ＜ ' + v2 + ' 厘米！',
        { mode: 'mc', trap: 'X 米 Y 厘米误当作 XY0 厘米' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, '把「2 米 5 厘米、250 厘米、198 厘米、3 米」由【短至长】排列（全对才给分）：',
        '198 厘米 ＜ 2 米 5 厘米 ＜ 250 厘米 ＜ 3 米',
        ['198 厘米 ＜ 250 厘米 ＜ 2 米 5 厘米 ＜ 3 米', '2 米 5 厘米 ＜ 198 厘米 ＜ 250 厘米 ＜ 3 米', '3 米 ＜ 250 厘米 ＜ 2 米 5 厘米 ＜ 198 厘米'],
        '全化厘米：198 cm ＜ 205 cm ＜ 250 cm ＜ 300 cm。',
        { mode: 'mc', trap: '米与厘米混合排序' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, '一条布长 ' + m + ' 米，剪去 ' + cut + ' 厘米做手工，还余下多少「厘米」？',
        rem + ' 厘米', [(cut - m) + ' 厘米', (rem + 100) + ' 厘米', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' 厘米'],
        m + ' 米 ＝ ' + (m * 100) + ' 厘米；' + (m * 100) + ' － ' + cut + ' ＝ ' + rem + ' 厘米。',
        { mode: 'fill', trap: '米与厘米未换算直接减' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + '高 ' + a + ' 厘米，比' + p[1] + '「矮」' + diff + ' 厘米。' + p[1] + '高多少厘米？',
        b + ' 厘米', [(a - diff) + ' 厘米', (b + 10) + ' 厘米', (a + 100) + ' 厘米'],
        p[0] + '较矮即' + p[1] + '较高，用加法：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' 厘米！',
        { mode: 'fill', trap: '逆向比较见矮反加' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, '把一条绳子对折成两等份后，量得长度是 ' + half + ' 厘米。这条绳子原本长多少米多少厘米？',
        '1 米 ' + (full - 100) + ' 厘米', [half + ' 厘米', '2 米 ' + (full - 100) + ' 厘米', '1 米 ' + half + ' 厘米'],
        '原长 ＝ ' + half + ' ＋ ' + half + ' ＝ ' + full + ' 厘米 ＝ 1 米 ' + (full - 100) + ' 厘米。',
        { mode: 'mc', trap: '对折还原原长再化米和厘米' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '（列式应用题）浩然第一跳跳了 1 米 28 厘米，第二跳跳了 1 米 35 厘米。两跳合共距离 3 米还差多少厘米？',
        rem + ' 厘米', [tot + ' 厘米', (rem + 100) + ' 厘米', (300 - j1) + ' 厘米'],
        '两跳合共 ＝ 128 ＋ 135 ＝ 263 厘米；离 300 厘米还差 300 － 263 ＝ ' + rem + ' 厘米。',
        { mode: 'word', trap: '复名数先统一为厘米再连减' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '（列式应用题）把一条长 1 米 20 厘米和一条长 1 米 10 厘米的竹竿绑在一起，中间重叠部分长 15 厘米。绑成后长竹竿总长多少厘米？',
        ans + ' 厘米', [(a + b) + ' 厘米', (a + b + ov) + ' 厘米', (a + b - 2 * ov) + ' 厘米'],
        '120 ＋ 110 － 15 ＝ ' + ans + ' 厘米（重叠处只减一次！）。',
        { mode: 'word', trap: '接驳重叠减去一次重叠长' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, '看附图钟面，现在是几时几分？',
        h + ' 时 ' + m + ' 分', [(h + 1) + ' 时 ' + m + ' 分', h + ' 时 ' + (m / 5) + ' 分', Math.round(m / 5) + ' 时 ' + (h * 5) + ' 分'],
        '短针（时针）刚过 ' + h + '，长针（分针）指著数字 ' + (m / 5) + '（' + (m / 5) + ' × 5 ＝ ' + m + ' 分），是 ' + h + ' 时 ' + m + ' 分。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, '看附图钟面，现在是甚么时间？',
        h + ' 时 30 分', [h + ' 时 6 分', (h + 1) + ' 时 30 分', '6 时 ' + (h * 5) + ' 分'],
        '时针在 ' + h + ' 和 ' + (h === 12 ? 1 : h + 1) + ' 正中间，分针指 6，是 ' + h + ' 时 30 分（' + h + ' 时半）。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' 小时等于多少分钟？',
        (hrs * 60) + ' 分钟', [(hrs * 100) + ' 分钟', (hrs * 30) + ' 分钟', (hrs + 60) + ' 分钟'],
        '1 小时 ＝ 60 分钟，' + hrs + ' × 60 ＝ ' + (hrs * 60) + ' 分钟。', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '「1 小时 ' + m + ' 分钟」等于多少分钟？',
        tot + ' 分钟', [(100 + m) + ' 分钟', (m + 1) + ' 分钟', (tot + 10) + ' 分钟'],
        '60 ＋ ' + m + ' ＝ ' + tot + ' 分钟。', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' 分钟等于多少小时多少分钟？',
        '1 小时 ' + m + ' 分钟', ['1 小时 ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' 分钟', '2 小时 ' + m + ' 分钟', '1 小时 ' + (60 - m) + ' 分钟'],
        tot + ' － 60 ＝ ' + m + '，故是 1 小时 ' + m + ' 分钟。', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, '分针从数字 12 顺时针走到数字 ' + g + '，共经过了多少分钟？',
        (g * 5) + ' 分钟', [g + ' 分钟', (g * 10) + ' 分钟', (g * 60) + ' 分钟'],
        '分针每走 1 大格是 5 分钟，走 ' + g + ' 大格 ＝ ' + g + ' × 5 ＝ ' + (g * 5) + ' 分钟。', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, '中文课在 ' + h + ' 时 ' + m1 + ' 分开始，在 ' + h + ' 时 ' + m2 + ' 分结束。这节课长多少分钟？',
        (m2 - m1) + ' 分钟', [(m2 + m1) + ' 分钟', m2 + ' 分钟', (m2 - m1 + 10) + ' 分钟'],
        m2 + ' － ' + m1 + ' ＝ ' + (m2 - m1) + ' 分钟。', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, '现在是 ' + h + ' 时 ' + m + ' 分，再过 1 小时后是几时几分？',
        (h + 1) + ' 时 ' + m + ' 分', [h + ' 时 ' + (m + 1) + ' 分', (h + 2) + ' 时 ' + m + ' 分', (h + 1) + ' 时 ' + (m + 10) + ' 分'],
        '经过 1 小时，时针多走 1 格，分钟不变：' + (h + 1) + ' 时 ' + m + ' 分。', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, '「半小时」和「一小时」分别等于多少分钟？',
        '30 分钟和 60 分钟', ['50 分钟和 100 分钟', '15 分钟和 30 分钟', '20 分钟和 60 分钟'],
        '1 小时 ＝ 60 分钟，半小时 ＝ 30 分钟。', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, '动画片在 ' + h + ' 时 ' + m1 + ' 分开始，播放 ' + dur + ' 分钟，在几时几分结束？',
        h + ' 时 ' + (m1 + dur) + ' 分', [(h + 1) + ' 时 ' + (m1 + dur) + ' 分', h + ' 时 ' + dur + ' 分', h + ' 时 ' + (m1 + dur - 10) + ' 分'],
        m1 + ' ＋ ' + dur + ' ＝ ' + (m1 + dur) + ' 分，故是 ' + h + ' 时 ' + (m1 + dur) + ' 分。', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, '钟面上的分针顺时针走完「1 整圈」，时针会走多少大格？',
        '1 大格（1 小时）', ['5 大格', '12 大格', '60 大格'],
        '分针走 1 圈 ＝ 60 分钟 ＝ 1 小时，时针刚好移动 1 大格。', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, '看附图钟面，下列哪一个时间最准确？',
        h + ' 时 ' + m + ' 分', [(h + 1) + ' 时 ' + m + ' 分', h + ' 时 ' + (m + 5) + ' 分', h + ' 时 ' + (m - 5) + ' 分'],
        '时针刚过 ' + h + '，分针超过 ' + (Math.floor(m / 5) * 5) + ' 分再多 ' + (m % 5) + ' 小格，即 ' + h + ' 时 ' + m + ' 分。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, '看附图钟面，现在是几时几分？（极高频陷阱：小心短针还没到达 ' + (h + 1) + '！）',
        h + ' 时 55 分', [(h + 1) + ' 时 55 分', (h + 1) + ' 时 11 分', h + ' 时 11 分'],
        '分针指向 11（55 分）快到整点，短针虽非常接近 ' + (h + 1) + ' 但仍未过 ' + (h + 1) + '，所以仍是 ' + h + ' 时 55 分！',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: '55 分钟面时针近下一点易误读多 1 小时' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, '故事时间由 ' + h + ' 时 40 分开始，至 ' + (h + 1) + ' 时 15 分结束，共长多少分钟？（跨整点！）',
        '35 分钟', ['25 分钟', '55 分钟', '75 分钟'],
        '分段搭桥至整点：' + h + ':40 → ' + (h + 1) + ':00 是 20 分钟；' + (h + 1) + ':00 → ' + (h + 1) + ':15 是 15 分钟；合共 20 ＋ 15 ＝ 35 分钟！',
        { mode: 'fill', trap: '跨小时经过时间不可直接大减小' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, '美术班在 ' + h + ' 时 45 分开始，上课 35 分钟，会在几时几分下课？',
        (h + 1) + ' 时 20 分', [h + ' 时 80 分', (h + 1) + ' 时 10 分', (h + 1) + ' 时 35 分'],
        '45 ＋ 35 ＝ 80 分 ＝ 1 小时 20 分，进位后得 ' + (h + 1) + ' 时 20 分！',
        { mode: 'mc', trap: '满 60 分进 1 小时（非满 100）' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, '巴士在 ' + h + ' 时 10 分到达终点，全程行驶了 30 分钟。巴士是在几时几分开出的？',
        (h - 1) + ' 时 40 分', [h + ' 时 40 分', (h - 1) + ' 时 20 分', (h - 1) + ' 时 80 分'],
        '10 分不够减 30 分，借 1 小时化 60 分：' + (h - 1) + ' 时 70 分 － 30 分 ＝ ' + (h - 1) + ' 时 40 分！',
        { mode: 'mc', trap: '倒推开始时间跨整点借 60 分' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, '附图的挂钟比正确时间【快了 10 分钟】，现在的正确时间应是几时几分？',
        h + ' 时 15 分', [h + ' 时 35 分', (h - 1) + ' 时 15 分', h + ' 时 25 分'],
        '钟面显示 ' + h + ' 时 25 分，因为钟「快了」10 分钟，正确时间要减回 10 分钟：' + h + ' 时 15 分（切勿误加！）。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: '钟快了求正确时间要减' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + '温习了 1 小时 10 分钟，' + p[1] + '温习了 75 分钟。谁温习的时间较长？长多少分钟？',
        p[1] + '较长，长 5 分钟', [p[0] + '较长，长 35 分钟', p[1] + '较长，长 65 分钟', '两人一样长'],
        '1 小时 10 分 ＝ 60 ＋ 10 ＝ 70 分钟 ＜ 75 分钟，' + p[1] + '长 75 － 70 ＝ 5 分钟。',
        { mode: 'mc', trap: '1 小时 10 分误当作 110 分钟' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '（应用题）早上 8 时 30 分开始上第一节课（35 分钟），接著有 15 分钟小息，然后上第二节课（35 分钟）。第二节课在几时几分结束？',
        '9 时 55 分', ['9 时 40 分', '10 时 05 分', '9 时 15 分'],
        '总时长 ＝ 35 ＋ 15 ＋ 35 ＝ 85 分钟 ＝ 1 小时 25 分钟；8 时 30 分加 1 小时 25 分 ＝ 9 时 55 分！',
        { mode: 'word', trap: '连加三段时间进位成小时' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '（应用题）参观科学馆由上午 8 时 45 分开始，至上午 11 时 20 分结束，参观共历时多少小时多少分钟？',
        '2 小时 35 分钟', ['3 小时 25 分钟', '2 小时 25 分钟', '3 小时 35 分钟'],
        '8:45 → 10:45 是 2 小时；10:45 → 11:20 是 35 分钟；合共 2 小时 35 分钟！',
        { mode: 'word', trap: '跨两小时兼分钟退位' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, '英文缩写「a.m.」和「p.m.」分别代表一天中的哪个时段？',
        'a.m. 代表上午，p.m. 代表下午',
        ['a.m. 代表下午，p.m. 代表上午', '两者都代表早上', 'a.m. 代表晚上，p.m. 代表中午'],
        '上午（午夜 12 时至正午 12 时前）用 a.m.；下午（正午 12 时至午夜 12 时前）用 p.m.。', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, '小明每天早上 7 时 30 分吃早餐准备上学，应记作甚么？',
        '7:30 a.m.（上午 7 时 30 分）', ['7:30 p.m.（下午 7 时 30 分）', '19:30 a.m.', '下午 7 时 30 分'],
        '早上属于上午（a.m.）。', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, '一家人在晚上 7 时正吃晚饭，用 12 小时报时制应记作甚么？',
        '7:00 p.m.（下午 7 时正）', ['7:00 a.m.（上午 7 时正）', '上午 7 时正', '7:00 noon'],
        '中午 12 时之后至午夜前均属下午（p.m.），晚上 7 时记作下午 7 时（7:00 p.m.）。', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, '一日（一天）合共有多少小时？时针在钟面上会转动多少圈？',
        '24 小时，转 2 圈', ['12 小时，转 1 圈', '24 小时，转 1 圈', '60 小时，转 2 圈'],
        '上午 12 小时 ＋ 下午 12 小时 ＝ 24 小时，时针走 2 整圈。', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' 日合共有多少小时？',
        (d * 24) + ' 小时', [(d * 12) + ' 小时', (d * 60) + ' 小时', (d + 24) + ' 小时'],
        '1 日 ＝ 24 小时，' + d + ' 日 ＝ ' + d + ' × 24 ＝ ' + (d * 24) + ' 小时。', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, '同一天内，下列哪一个时刻最「早」？',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        '上午（a.m.）早于下午（p.m.），8:15 a.m. 最早。', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, '同一天内，下列哪一个时刻最「迟」？',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        '晚上 10:20 p.m. 最接近午夜，为最迟时刻。', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, '放学后，小晴看附图挂钟准备做功课。这时应记作甚么时间？',
        '3:45 p.m.（下午 3 时 45 分）', ['3:45 a.m.（上午 3 时 45 分）', '4:45 p.m.', '3:09 p.m.'],
        '放学属下午（p.m.），钟面是 3 时 45 分，即 3:45 p.m.。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, '图书馆于上午 ' + h + ' 时开门，' + add + ' 小时后是甚么时间？',
        '上午 ' + (h + add) + ' 时', ['下午 ' + (h + add) + ' 时', '上午 ' + (h + add + 1) + ' 时', '上午 ' + (h - add) + ' 时'],
        h + ' ＋ ' + add + ' ＝ ' + (h + add) + '，仍未过中午 12 时，是上午 ' + (h + add) + ' 时。', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, '下午 ' + h + ' 时正开始练习游泳，' + add + ' 小时后是几时？',
        '下午 ' + (h + add) + ' 时正', ['上午 ' + (h + add) + ' 时正', '下午 ' + (h + add + 1) + ' 时正', '下午 ' + (h + 1) + ' 时正'],
        '下午 ' + (h + add) + ' 时正。', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, '「半日」等于多少小时？',
        '12 小时', ['6 小时', '24 小时', '30 小时'],
        '1 日 ＝ 24 小时，半日 ＝ 24 ÷ 2 ＝ 12 小时。', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, '一天开始的那一刻是甚么时间？',
        '午夜 12 时（深夜）', ['正午 12 时（中午）', '上午 6 时（日出）', '下午 6 时（日落）'],
        '每一天由午夜 12 时开始，至下一晚午夜 12 时完结（共 24 小时）。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, '中午吃午饭时，时钟指著 12 时 30 分，应写作「上午（a.m.）」还是「下午（p.m.）」？',
        '下午 12 时 30 分（12:30 p.m.）', ['上午 12 时 30 分（12:30 a.m.）', '既不是上午也不是下午', '下午 1 时 30 分'],
        '过了正午 12 时正就进入下午！中午 12 时 30 分记作 12:30 p.m.（下午）；12:30 a.m. 是半夜三更！',
        { mode: 'mc', trap: '中午 12:30 误写作 a.m.' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, '大家都已入睡的深夜，过了午夜 15 分钟（12 时 15 分），应写作「a.m.」还是「p.m.」？',
        '12:15 a.m.（上午 12 时 15 分）', ['12:15 p.m.（下午 12 时 15 分）', '1:15 p.m.', '12:15 noon'],
        '午夜 12 时是新一天的开始，故午夜后 15 分钟是 12:15 a.m.（上午 12 时 15 分）！',
        { mode: 'mc', trap: '深夜 12:15 误写作 p.m.' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, '现在是上午 ' + h + ' 时正，再过 ' + add + ' 小时后是甚么时间？（留心跨越中午！）',
        '下午 ' + end + ' 时正', ['上午 ' + end + ' 时正', '下午 ' + (h + add) + ' 时正', '上午 ' + (h + add) + ' 时正'],
        '由上午 ' + h + ' 时到中午 12 时过了 ' + (12 - h) + ' 小时，余下 ' + end + ' 小时进入下午，故为下午 ' + end + ' 时正！',
        { mode: 'mc', trap: '跨中午忘记把上午转下午' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, '商店由上午 ' + h1 + ' 时营业至下午 ' + h2 + ' 时，一共营业了多少小时？',
        diff + ' 小时', [Math.abs(h1 - h2) + ' 小时', (diff + 1) + ' 小时', (diff - 1) + ' 小时'],
        '上午 ' + h1 + ' 时到正午 12 时有 ' + (12 - h1) + ' 小时，正午 12 时到下午 ' + h2 + ' 时有 ' + h2 + ' 小时，合共 ' + diff + ' 小时（不可用 ' + h1 + ' － ' + h2 + '！）。',
        { mode: 'fill', trap: '跨中午经过小时不可直接两数相减' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, '把同一天内四个时刻「12:30 p.m.、9:00 a.m.、12:30 a.m.、3:00 p.m.」由【早至迟】排列（全对才给分）：',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. 是凌晨最早！接著是 9:00 a.m.、中午 12:30 p.m.、最后 3:00 p.m.。',
        { mode: 'mc', trap: '12:30 a.m. 是一天最早时刻' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, '从「上午 ' + h + ' 时正」起经过刚好 12 小时，会是甚么时刻？',
        '下午 ' + h + ' 时正', ['上午 ' + h + ' 时正', '翌日凌晨 ' + h + ' 时正', '下午 12 时正'],
        '经过 12 小时刚好由上午切换成同一个钟点数的下午：下午 ' + h + ' 时正！',
        { mode: 'mc', trap: '过 12 小时钟点不变但上午下午互换' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '（应用题）嘉欣在晚上 ' + bed + ' 时正（' + bed + ':00 p.m.）上床睡觉，翌日上午 ' + wake + ' 时正（' + wake + ':00 a.m.）起床，她一共睡了多少小时？',
        hrs + ' 小时', [Math.abs(bed - wake) + ' 小时', (hrs + 2) + ' 小时', (hrs - 1) + ' 小时'],
        '晚上 ' + bed + ' 时到午夜 12 时有 ' + (12 - bed) + ' 小时，午夜到早上 ' + wake + ' 时有 ' + wake + ' 小时，合共 ' + hrs + ' 小时！',
        { mode: 'word', trap: '跨午夜睡觉时数分段相加' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '（应用题）展览馆由上午 10 时 30 分开放至下午 2 时正，一共开放了多少小时多少分钟？',
        '3 小时 30 分钟', ['4 小时 30 分钟', '8 小时 30 分钟', '2 小时 30 分钟'],
        '10:30 a.m. → 12:00 noon ＝ 1 小时 30 分钟；再加 12:00 → 2:00 p.m. ＝ 2 小时；合共 3 小时 30 分钟！',
        { mode: 'word', trap: '跨中午含半小时营业总时长' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, '以下哪一种是香港流通的法定「纸币」面值？',
        '50 元', ['5 元', '2 元', '30 元'],
        '香港纸币面值有 10、20、50、100、500、1000 元；5 元和 2 元是硬币，没有 30 元纸币。', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1 张 ' + pack[0] + ' 元纸币，刚好可以换取多少张 ' + pack[1] + ' 元纸币？',
        pack[2] + ' 张', [(pack[2] * 2) + ' 张', (pack[2] + 1) + ' 张', (pack[2] - 1 || 10) + ' 张'],
        pack[0] + ' ÷ ' + pack[1] + ' ＝ ' + pack[2] + ' 张。', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, '利是封内有 ' + n100 + ' 张 100 元、' + n50 + ' 张 50 元和 ' + n20 + ' 张 20 元纸币，共有多少元？',
        tot + ' 元', [(tot + 20) + ' 元', (tot - 50) + ' 元', (n100 + n50 + n20) + ' 元'],
        (n100 * 100) + ' ＋ ' + (n50 * 50) + ' ＋ ' + (n20 * 20) + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, '玩具架的价钱牌写著「$' + d + '.' + c + '0」，表示多少元多少角？',
        d + ' 元 ' + c + ' 角', [d + ' 元 ' + (c * 10) + ' 角', c + ' 元 ' + d + ' 角', (d + c) + ' 元'],
        '小数点前是元（' + d + ' 元），小数点后第一位是角（' + c + ' 角）。', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, '一盒颜色笔售「' + d + ' 元 ' + c + ' 角」，写在价钱牌上应是甚么？',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' 元 ' + c + ' 角写成价钱牌为 $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, '买一个笔袋售 ' + price + ' 元，付 1 张 100 元纸币，应找回多少元？',
        change + ' 元', [(change + 10) + ' 元', (change - 10) + ' 元', price + ' 元'],
        '100 － ' + price + ' ＝ ' + change + ' 元。', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, '一本书售 ' + p1 + ' 元，一盒砌图售 ' + p2 + ' 元，买这两件物品共须付多少元？',
        tot + ' 元', [Math.abs(p1 - p2) + ' 元', (tot - 10) + ' 元', (tot + 10) + ' 元'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, '小晴买了一盒售 $' + price.toFixed(2) + ' 的寿司，付 1 张 50 元纸币，应找回多少元？',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        '50 元先减 ' + d + ' 元余 ' + (50 - d) + ' 元，再减 5 角得 $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, '钱包里有 1 张 50 元、' + n10 + ' 个 10 元和 ' + n5 + ' 个 5 元，共有多少元？',
        tot + ' 元', [(tot + 5) + ' 元', (tot - 10) + ' 元', (50 + n10 + n5) + ' 元'],
        '50 ＋ ' + (n10 * 10) + ' ＋ ' + (n5 * 5) + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, '香港现行流通的纸币中，面值【最大】的是哪一张？',
        '1 000 元', ['500 元', '100 元', '2 000 元'],
        '香港最大面值纸币是 1 000 元（俗称「金牛」）。', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, '面包售 $' + d1 + '.30，牛奶售 $' + d2 + '.50，合共售多少元？',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        '元加元得 ' + (d1 + d2) + ' 元，3 角加 5 角得 8 角，合共 $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, '下列哪一件货品的标价最「便宜」？',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        '先比元位（19 ＜ 20），再比角位（8 角 ＜ 9 角），故 $19.80 最便宜。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, '比较两个标价「$' + d + '.50」和「$' + d + '.05」，下列哪一句是「正确」的？',
        '$' + d + '.50 是 ' + d + ' 元 5 角，比 $' + d + '.05（' + d + ' 元 5 仙）贵',
        ['两个标价一样贵，都是 ' + d + ' 元 5 角', '$' + d + '.05 较贵', '$' + d + '.50 是 ' + d + ' 元 5 仙'],
        '小数点后第 1 位是角（50 仙＝5 角），第 2 位是仙（05 仙），两者相差 4 角 5 仙！',
        { mode: 'mc', trap: '混淆 .50（5角）与 .05（5仙）' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, '买玩具售 $' + price.toFixed(2) + '，付一张 50 元纸币，应找回多少元？（小心退 1 元变 10 角！）',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 － $' + price.toFixed(2) + ' ＝ $' + change.toFixed(2) + '（切勿误算 $' + wrong.toFixed(2) + '！）。',
        { mode: 'fill', trap: '整元减元角忘向元退 1' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, '志豪身上全部都是「20 元」纸币。他要买一件售 ' + price + ' 元的玩具，最少要付多少张 20 元纸币？',
        notes + ' 张', [(notes - 1) + ' 张', (notes + 1) + ' 张', price + ' 张'],
        (notes - 1) + ' 张只有 ' + ((notes - 1) * 20) + ' 元不够，最少要付 ' + notes + ' 张（共 ' + (notes * 20) + ' 元）！',
        { mode: 'fill', trap: '纸币付款张数进一法' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, '一个书包售 ' + p + ' 元，妈妈付了【2 张 50 元】纸币，应找回多少元？',
        change + ' 元', [(p - 50) + ' 元', (change + 10) + ' 元', (50 + change) + ' 元'],
        '2 张 50 元 ＝ 100 元；应找回 100 － ' + p + ' ＝ ' + change + ' 元。',
        { mode: 'fill', trap: '多张纸币先算总付款额' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, '果汁售 $' + d1 + '.50，蛋糕售 $' + d2 + '.50，买这两样共须付多少元？',
        tot + ' 元', [(d1 + d2) + ' 元', '$' + (d1 + d2) + '.50', (tot + 1) + ' 元'],
        '5 角 ＋ 5 角 ＝ 1 元，故 ' + d1 + ' ＋ ' + d2 + ' ＋ 1 ＝ ' + tot + ' 元！',
        { mode: 'fill', trap: '两份 5 角进位成 1 元' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, '小朗只有 1 张 50 元纸币，他想买一本 ' + p1 + ' 元的故事书和一盒 ' + p2 + ' 元的积木。他带的钱足够吗？还欠多少元？',
        '不足够，还欠 ' + need + ' 元', ['足够，余下 ' + need + ' 元', '不足够，还欠 22 元', '刚刚好'],
        '总价 ＝ ' + p1 + ' ＋ ' + p2 + ' ＝ ' + (p1 + p2) + ' 元 ＞ 50 元，还欠 ' + (p1 + p2) + ' － 50 ＝ ' + need + ' 元。',
        { mode: 'mc', trap: '判断是否够钱并求差额' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '（列式应用题）每盒彩色泥胶售 ' + p + ' 元，陈阿姨买了 3 盒，付 1 张 100 元纸币，应找回多少元？',
        change + ' 元', [tot + ' 元', (100 - p) + ' 元', (change + 10) + ' 元'],
        '3 盒总价 ＝ ' + p + ' × 3 ＝ ' + tot + ' 元；找回 ＝ 100 － ' + tot + ' ＝ ' + change + ' 元。',
        { mode: 'word', trap: '先乘总价再由 100 元找回' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '（思考题）用香港现行流通的纸币（10 元、20 元、50 元、100 元）刚好凑出「80 元」，【最少】需要多少张纸币？是哪几张？',
        '3 张（50 元、20 元、10 元各 1 张）',
        ['4 张（4 张 20 元）', '2 张（50 元和 30 元）', '8 张（8 张 10 元）'],
        '没有 30 元纸币！最少需要 1 张 50 元 ＋ 1 张 20 元 ＋ 1 张 10 元 ＝ 3 张纸币。',
        { mode: 'mc', trap: '凑最少纸币张数（无 30 元钞）' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, '看附图天平，苹果和雪梨哪一个「较重」？',
        leftHeavy ? '苹果较重' : '雪梨较重',
        [leftHeavy ? '雪梨较重' : '苹果较重', '两者一样重', '无法比较'],
        '天平「下沉」的一边较重，翘起的一边较轻，故' + (leftHeavy ? '苹果' : '雪梨') + '较重。',
        { mode: 'mc', svg: H.SVG2.balanceCompare('苹果', '雪梨', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, '看附图磅秤（每 1 大格代表 100 g），这袋饼干重多少克（g）？',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        '指针正对准 ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, '1 公斤（kg）等于多少克（g）？',
        '1 000 克', ['100 克', '10 克', '500 克'],
        '1 公斤 ＝ 1 000 克。', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' 公斤等于多少克？',
        (kg * 1000) + ' 克', [(kg * 100) + ' 克', (kg * 10) + ' 克', (kg + 1000) + ' 克'],
        kg + ' × 1 000 ＝ ' + (kg * 1000) + ' 克。', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['一包薯片（约 60 单位）', '克（g）', '公斤（kg）', '厘米（cm）', '米（m）'],
        ['一个大西瓜（约 4 单位）', '公斤（kg）', '克（g）', '厘米（cm）', '小时'],
        ['一枚硬币（约 5 单位）', '克（g）', '公斤（kg）', '米（m）', '升（L）'],
        ['一位小学生的体重（约 25 单位）', '公斤（kg）', '克（g）', '厘米（cm）', '毫升（mL）']
      ]);
      return H.mkQ(1, '「' + pack[0] + '」，括号内最适合用哪一个重量单位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '较轻物品用克（g）；较重物品或人体重用公斤（kg）。', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, '看附图，天平左右两盘保持水平平衡，左盘放著 1 个橙，右盘放著 200 g 法码。这个橙重多少克？',
        '200 克', ['100 克', '400 克', '0 克'],
        '天平保持水平代表左右一样重，故橙重 200 克。',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 个橙', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, '「半公斤」等于多少克？',
        '500 克', ['50 克', '5 克', '250 克'],
        '1 000 克的一半是 500 克。', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, '一包饼干重 ' + a + ' 克，一包花生重 ' + b + ' 克，两包合共重多少克？',
        tot + ' 克', [Math.abs(a - b) + ' 克', (tot + 100) + ' 克', (tot - 100) + ' 克'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' 克。', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, '每盒牛油重 ' + g + ' 克，多少盒牛油合共刚好重 1 公斤？',
        cnt + ' 盒', [(cnt * 2) + ' 盒', (cnt + 1) + ' 盒', '10 盒'],
        '1 公斤 ＝ 1 000 克，' + cnt + ' × ' + g + ' ＝ 1 000 克。', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, '一包 1 公斤的砂糖，做蛋糕用去 ' + use + ' 克后，还余下多少克？',
        rem + ' 克', [(use - 100) + ' 克', (rem + 100) + ' 克', (1000 + use) + ' 克'],
        '1 000 － ' + use + ' ＝ ' + rem + ' 克。', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, '书包里故事书重 ' + a + ' 克，练习簿重 ' + b + ' 克。故事书比练习簿重多少克？',
        diff + ' 克', [(a + b) + ' 克', (diff + 100) + ' 克', (diff - 10) + ' 克'],
        a + ' － ' + b + ' ＝ ' + diff + ' 克。', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, '比较「1 公斤」和「950 克」，哪一个较重？重多少克？',
        '1 公斤较重，重 50 克', ['950 克较重，重 949 克', '两者一样重', '1 公斤较重，重 150 克'],
        '1 公斤 ＝ 1 000 克 ＞ 950 克，重 1 000 － 950 ＝ 50 克。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, '看附图磅秤（每 1 大格代表 100 g，每 1 小格代表 50 g），指针停在两大格正中，这串香蕉重多少克？',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        '每 1 小格代表 50 g，指针指著 ' + g + ' g（小心不是 5 g！）。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: '磅秤半格读数（100 g 一半是 50 g）' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, '把「1 公斤棉花」和「1 000 克铁块」分别放在天平两端，天平会怎样？',
        '保持水平平衡（两者一样重）', ['铁块那一边下沉', '棉花那一边下沉', '棉花会飞起来'],
        '1 公斤 ＝ 1 000 克，两者重量完全相等，与体积大小或物料无关！',
        { mode: 'mc', trap: '误以材质或体积判断重量' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, '用天平量度水果：苹果比橙重，雪梨比苹果重。请问哪一种水果【最轻】？（留心问最轻！）',
        '橙', ['苹果', '雪梨', '无法比较'],
        '由重至轻排：雪梨 ＞ 苹果 ＞ 橙，故「橙」最轻（切勿误答最重的雪梨！）。',
        { mode: 'mc', trap: '三物传递比较反问最轻' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, '看附图天平保持平衡：1 个波萝的重量等于 3 个相同柠檬的重量。如果每个柠檬重 ' + sm + ' 克，1 个波萝重多少克？',
        big + ' 克', [sm + ' 克', (sm * 2) + ' 克', (sm + 3) + ' 克'],
        sm + ' × 3 ＝ ' + big + ' 克。',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 波萝', '3 柠檬', 0), trap: '天平等量代换' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, '一碗提子连碗放在磅秤上共重 ' + tot + ' 克，已知空碗重 ' + bowl + ' 克，这碗提子净重多少克？',
        net + ' 克', [(tot + bowl) + ' 克', tot + ' 克', (net - bowl) + ' 克'],
        '净重 ＝ ' + tot + ' － ' + bowl + ' ＝ ' + net + ' 克。',
        { mode: 'fill', trap: '连碗称重忘减空碗' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, '甲袋水果重 ' + a + ' 克，比乙袋「重」' + diff + ' 克。乙袋水果重多少克？',
        b + ' 克', [(a + diff) + ' 克', (b + 100) + ' 克', (a - 100) + ' 克'],
        '甲较重即乙较轻，用减法：' + a + ' － ' + diff + ' ＝ ' + b + ' 克。',
        { mode: 'fill', trap: '逆向比较见重反减' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '（列式应用题）把 ' + n + ' 个同样重的橙放在磅秤上，共重 ' + tot + ' 克。每个橙重多少克？',
        each + ' 克', [(tot * n) + ' 克', (tot - n) + ' 克', (each + 50) + ' 克'],
        '每个橙重 ＝ ' + tot + ' ÷ ' + n + ' ＝ ' + each + ' 克。',
        { mode: 'word', trap: '总重均分求单件重' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '（思考题）天平显示：1 个哈密瓜与 2 个雪梨一样重，而 1 个雪梨又与 3 个水蜜桃一样重。请问 1 个哈密瓜与多少个水蜜桃一样重？',
        '6 个', ['5 个', '3 个', '4 个'],
        '2 个雪梨 ＝ 2 × 3 ＝ 6 个水蜜桃，故 1 个哈密瓜与 6 个水蜜桃一样重（切勿把 2 ＋ 3 ＝ 5！）。',
        { mode: 'mc', trap: '双重天平代换须用乘法而非加法' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, '看附图，这是一个甚么角？',
        '直角', ['锐角', '钝角', '平角'],
        '两条边互相垂直（可用三角尺直角完全吻合），这是直角。',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, '看附图，这个角比直角小，它称为甚么角？',
        '锐角', ['直角', '钝角', '曲线'],
        '张口比直角小的角称为「锐角」。',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, '看附图，这个角比直角大，它称为甚么角？',
        '钝角', ['锐角', '直角', '平角'],
        '张口比直角大（但未拉成直线）的角称为「钝角」。',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, '一个「角」是由甚么组成的？',
        '1 个顶点和 2 条直边', ['2 个顶点和 1 条直边', '1 个顶点和 2 条曲线', '3 个顶点和 3 条直边'],
        '每个角都有 1 个尖尖的顶点，以及由顶点伸出的 2 条直边。', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, '把「钝角、锐角、直角」由【小至大】排列（全对才给分）：',
        '锐角 ＜ 直角 ＜ 钝角', ['直角 ＜ 锐角 ＜ 钝角', '钝角 ＜ 直角 ＜ 锐角', '锐角 ＜ 钝角 ＜ 直角'],
        '锐角比直角小，钝角比直角大，故 锐角 ＜ 直角 ＜ 钝角。', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, '看附图钟面（' + h + ' 时正），时针和分针之间形成的较小角是甚么角？',
        '直角', ['锐角', '钝角', '不是角'],
        '3 时正和 9 时正时，时针与分针刚好互相垂直成直角！',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, '看附图钟面（' + h + ' 时正），时针和分针之间的较小角是甚么角？',
        '锐角', ['直角', '钝角', '圆形'],
        '张口比 3 时正的直角小，故是锐角。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, '看附图钟面（' + h + ' 时正），时针和分针之间的较小角是甚么角？',
        '钝角', ['锐角', '直角', '没有角'],
        '张口比 3 时正的直角大，故是钝角。',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, '一本长方形数学课本的封面，共有多少个直角？',
        '4 个', ['2 个', '3 个', '1 个'],
        '长方形四个角全部都是直角。', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, '我们文具盒里的直角三角尺，它的三个角分别是甚么角？',
        '1 个直角和 2 个锐角', ['3 个都是直角', '1 个直角、1 个锐角、1 个钝角', '2 个直角和 1 个锐角'],
        '直角三角尺必有 1 个直角和 2 个锐角。', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, '如果手边没有量角器，最准确检验一个角是不是「直角」的方法是甚么？',
        '用三角尺的直角（或纸张的直方角）去比对重合',
        ['用直尺量度两条边的长度', '只靠眼睛随便猜', '量度角有多重'],
        '用三角尺的直角顶点和两边对齐比对，完全重合就是直角。', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, '把剪刀的两片刀刃越张越开，两片刀刃之间形成的角会怎样变化？',
        '越来越大', ['越来越小', '完全不变', '变成曲线'],
        '角的大小取决于两条边「张开的程度」，张开越大角越大！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, '把一个锐角的两条直边用直尺各画长 5 厘米，这个角的大小会有甚么变化？',
        '完全不变', ['变大了', '变小了', '变成直角'],
        '角的大小只与「两边张开的幅度」有关，与边画得多长多短完全无关！',
        { mode: 'mc', trap: '误以为边越长角越大' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, '小明用「放大 5 倍的放大镜」去看书本上的一个直角，在放大镜里看到的角是甚么角？',
        '仍然是直角', ['变成钝角', '变成 5 个直角', '变成锐角'],
        '放大镜只把线条看粗看长，不会改变两条边的张开角度，故仍是直角！',
        { mode: 'mc', trap: '放大镜看角误以为变大' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, '比较「课室大黑板的直角」与「手中小三角尺的直角」，哪一个角较大？',
        '两个直角一样大', ['大黑板的直角较大', '小三角尺的直角较大', '无法比较'],
        '世界上所有的直角张开程度都完全相同，一样大！',
        { mode: 'mc', trap: '所有直角都一样大' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, '一个钝角三角形的 3 个内角中，最多可以有多少个钝角？其余是什么角？',
        '只有 1 个钝角，其余 2 个都是锐角', ['可以有 2 个钝角', '有 1 个钝角、1 个直角、1 个锐角', '3 个都是钝角'],
        '三角形最多只能有 1 个钝角（或 1 个直角），其余 2 个必为锐角！',
        { mode: 'mc', trap: '三角形最多只有 1 个钝角' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, '看附图钟面「3 时 30 分」，时针和分针之间的夹角是直角、锐角还是钝角？（小心时针已走过 3！）',
        '锐角', ['直角', '钝角', '平角'],
        '3 时 30 分时，时针已经走到 3 和 4 正中间，与指著 6 的分针只相隔 2.5 大格（小于 3 大格的直角），所以是锐角！',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: '3 时半误当直角（实为锐角）' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, '以下哪一个图形中「没有」数学上所说的角？',
        '圆形', ['正方形', '三角形', '长方形'],
        '角的两条边必须是「直线」，圆形只有曲线没有直边，故没有角。',
        { mode: 'mc', trap: '角的边必须是直边' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '（思考题）从同一个顶点 O 画出 3 条不同方向的直线（像一把张开有三条骨的扇子），图中合共可以数出多少个角？（记得连并起来的大角也要数！）',
        '3 个', ['2 个', '1 个', '6 个'],
        '左边 1 个小角 ＋ 右边 1 个小角 ＋ 两者并成的 1 个大角 ＝ 2 ＋ 1 ＝ 3 个角！',
        { mode: 'mc', trap: '数角忘记数合并的大角' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '（思考题）把一张长方形手工纸沿直线剪去其中一个角（切线不经过其他顶点），余下的五边形纸片中，还剩下多少个「直角」？',
        '3 个直角（另外多了 2 个钝角）', ['4 个直角', '2 个直角', '5 个直角'],
        '原来 4 个直角被剪去 1 个，余下 3 个直角，而新切口处形成 2 个钝角！',
        { mode: 'mc', trap: '剪去长方形一角后剩 3 个直角' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, '看附图，这两条相交成直角的直线称为甚么？',
        '垂直线（互相垂直）', ['平行线', '曲线', '斜线'],
        '两条直线相交成直角，它们就是互相垂直的垂直线。',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, '看附图两条相交的直线，它们是不是互相垂直？',
        '不是，因为它们相交形成的不是直角', ['是，只要相交就一定垂直', '是，因为它们都是直线', '无法判断'],
        '相交成锐角和钝角而非直角，故不是垂直线！',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['数学课本相邻的两条直边', '黑板相邻的横边与直边', '十字架横木与直木的相交处', '正方形地砖相邻的两条边']);
      return H.mkQ(1, '下列哪一项最能代表「互相垂直的线」？',
        good, ['笔直路轨的两条平行铁轨', '英文字母「V」的两条边', '斜放的滑梯两边扶手'],
        good + ' 相交成直角，是一组垂直线。', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, '一个长方形共有多少对互相垂直的相邻边（即多少个直角角位）？',
        '4 对', ['2 对', '1 对', '8 对'],
        '长方形有 4 个直角，每个直角对应 1 对互相垂直的相邻边，共 4 对。', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, '在标准印刷大写英文字母中，下列哪一个字母包含「互相垂直的线段」？',
        good, ['V', 'W', 'Z'],
        '字母 ' + good + ' 的横画与直画互相垂直成直角；V、W、Z 全为斜交锐角。', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['十', '工', '土', '王', '田']);
      return H.mkQ(1, '下列哪一个汉字（按方正印刷体）包含互相垂直的笔画？',
        good, ['人', '八', '入'],
        '「' + good + '」的横画与竖画相交成直角，互相垂直。', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, '想过一个点向一条直线画出一条准确的垂直线，最适合使用甚么工具？',
        '直角三角尺', ['圆规', '胶擦', '绵绳'],
        '把三角尺一条直角边贴紧已知直线，沿另一条直角边画线即可画出垂直线。', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, '在数学图形中，我们通常在两条垂直线的相交处画上甚么符号，代表它们互相垂直？',
        '一个小正方形记号（直角符号）', ['一个圆圈', '一条波浪线', '一个星号'],
        '在相交角画上小正方形直角符号，即表示两线成直角互相垂直。', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, '两条直线像「十」字那样互相垂直交叉，交叉点周围合共形成多少个直角？',
        '4 个', ['1 个', '2 个', '3 个'],
        '十字形交叉的四个角全都是直角，共 4 个！', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, '英文字母「T」的横画和竖画互相垂直，相交处共有多少个直角？',
        '2 个', ['1 个', '4 个', '0 个'],
        '「T」字交点左右两边各有 1 个直角，共 2 个直角。', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, '英文字母「L」的竖画和底横互相垂直，角位共有多少个直角？',
        '1 个', ['2 个', '4 个', '0 个'],
        '「L」字只有内侧 1 个直角。', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, '一个「等边三角形」的三条边中，有没有互相垂直的边？',
        '没有（因为三个角都是锐角）', ['有 1 对', '有 2 对', '有 3 对'],
        '等边三角形没有直角，因此没有任何互相垂直的边。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, '看附图，这两条倾斜摆放的直线相交成一个直角。它们是不是「垂直线」？',
        '是，只要相交成直角就是垂直线，不限必须一横一竖',
        ['不是，垂直线必须一条水平一条垂直向上', '不是，因为线条是斜的', '只能算锐角线'],
        '「互相垂直」是指两线夹角为直角（90°），即使整组图形旋转倾斜摆放，它们依然互相垂直！',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: '斜放的垂直线误判为不垂直' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, '一个正方形被两条对角线交叉分成四份，正方形的「两条对角线」之间是甚么关是？',
        '互相垂直（相交成 4 个直角）', ['互相平行', '不会相交', '相交成钝角'],
        '正方形两条对角线在中心互相垂直！',
        { mode: 'mc', trap: '正方形对角线互相垂直' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, '小晴站在泳池边外 3 米处，要以「最短的路程」走到直直的泳池边，她应该沿哪一条路线走？',
        '沿垂直于泳池边的直线走', ['斜斜地向左走', '斜斜地向右走', '走弯曲的路'],
        '从一点到一条直线的所有连线中，「垂直线段最短」！',
        { mode: 'mc', trap: '点到直线垂线段最短' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, '在方正印刷体大写字母「H」中，中间一横分别垂直于左右两竖，合共形成多少个直角？',
        '4 个', ['2 个', '1 个', '8 个'],
        '左交点上下各有 1 个直角（2 个），右交点上下各有 1 个直角（2 个），合共 4 个直角！',
        { mode: 'fill', trap: '数字母 H 直角数易漏计上下两侧' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, '经过直线外的一个点 P，向这条直线画垂直线，最多可以画出多少条？',
        '只能画出 1 条', ['可以画出 2 条', '可以画出无限多条', '1 条也画不出'],
        '经过直线外一点，有且仅有 1 条直线与已知直线垂直！',
        { mode: 'mc', trap: '过线外一点仅有 1 条垂线' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, '直线 A 和直线 B 相交成直角，下列哪一句说法最正确？',
        '直线 A 垂直于直线 B，直线 B 也垂直于直线 A（两者互相垂直）',
        ['只有直线 A 是垂直线，直线 B 不是', '只有横的那条线叫垂直线', '两条线互相平行'],
        '垂直是两条直线之间「互相」的关是，不能单独说其中一条是垂直线。',
        { mode: 'mc', trap: '垂直关是具对称互相性' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '（思考题）用直尺画一个由 4 个小正方形组成的「田」字，4 个小正方形合共包含多少个 90° 直角？（每个小正方形有 4 个角）',
        '16 个', ['4 个', '8 个', '12 个'],
        '每个小正方形内部有 4 个直角，4 × 4 ＝ 16 个直角！',
        { mode: 'fill', trap: '田字格 4×4＝16 个内部直角' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '（思考题）在纸上先画两条互相垂直的线段 AB 和 BC（交于 B 点），再把 A 点和 C 点连成一条直线，会围出一个甚么图形？',
        '直角三角形', ['正方形', '长方形', '等边三角形'],
        '三条直边围成三角形，且角 B 是直角，故必定围成直角三角形！',
        { mode: 'mc', trap: '两垂直线段连端点必成直角三角形' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, '关于「正方形」，以下哪一项描述完全正确？',
        '四条边长度全部相等，而且四个角都是直角',
        ['只有两条对边相等，四个角都是直角', '四条边相等，但没有直角', '只有三个角是直角'],
        '正方形同时满足：4 条边全相等 ＋ 4 个角都是直角。', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, '关于「长方形」，以下哪一项描述是「正确」的？',
        '对边长度相等，而且四个角都是直角',
        ['四条边一定全部相等', '只有两个角是直角', '没有互相平行的边'],
        '长方形两组对边分别相等，且四个角全为直角。', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, '一个正方形其中一条边长 ' + s + ' cm，另外三条边各长多少 cm？',
        '都是 ' + s + ' cm', ['都是 ' + (s * 2) + ' cm', '无法知道', '分别是 ' + s + '、' + (s + 2) + '、' + (s + 2) + ' cm'],
        '正方形四条边长度全部相等，故每条都是 ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, '一个长方形上边长 ' + L + ' cm，左边长 ' + W + ' cm。它的下边和右边分别长多少 cm？',
        '下边 ' + L + ' cm，右边 ' + W + ' cm',
        ['下边 ' + W + ' cm，右边 ' + L + ' cm', '两条都是 ' + L + ' cm', '两条都是 ' + W + ' cm'],
        '长方形对边相等：下边 ＝ 上边 ＝ ' + L + ' cm，右边 ＝ 左边 ＝ ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, '正方形和长方形有甚么「共同点」？',
        '都有 4 条直边，对边相等，且 4 个角都是直角',
        ['4 条边都一定相等', '都只有 2 个直角', '都不是四边形'],
        '两者都是四边形、4 个直角、对边相等且平行。', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, '想用 4 枝饮管围成一个「长方形」，应挑选哪一组饮管？',
        '5 cm、5 cm、8 cm、8 cm', ['5 cm、6 cm、7 cm、8 cm', '4 cm、4 cm、4 cm、7 cm', '3 cm、5 cm、8 cm、8 cm'],
        '长方形对边相等，必须有两对等长饮管（5、5 与 8、8）。', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, '要用 4 枝饮管砌一个正方形，这 4 枝饮管的长度必须怎样？',
        '4 枝长度完全相等', ['2 枝长、2 枝短', '3 枝相等、1 枝不同', '4 枝长度全不同'],
        '正方形四条边必须完全等长。', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, '用铁线围成一个边长 ' + s + ' cm 的正方形，共需铁线多少 cm？',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        '四条边相等：' + s + ' × 4 ＝ ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, '一张长方形卡片长 ' + L + ' cm、阔 ' + W + ' cm，它四条边的总长度是多少 cm？',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' ＋ ' + W + ' ＋ ' + L + ' ＋ ' + W + ' ＝ ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, '在正方形点阵钉子板上围正方形，如果顶边占了 ' + g + ' 格，那么左边应该占多少格？',
        g + ' 格', [(g * 2) + ' 格', (g - 1) + ' 格', (g + 1) + ' 格'],
        '正方形四边等长，故每边都占 ' + g + ' 格。', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, '所有四边形都一定有多少条直边和多少个顶点？',
        '4 条直边、4 个顶点', ['3 条直边、3 个顶点', '4 条直边、2 个顶点', '5 条直边、5 个顶点'],
        '四边形顾名思义有 4 条直边和 4 个角（顶点）。', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, '把两个大小完全相同的正方形并排拼在一起，会拼成一个甚么图形？',
        '长方形', ['正方形', '三角形', '圆形'],
        '并排后长度变成原来的 2 倍而阔度不变，四角仍是直角，故拼成长方形！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, '按照香港小学数学四边形分类，下列哪一句说法是「正确」的？',
        '正方形是特殊的长方形（正方形属于长方形）',
        ['正方形不属于长方形', '所有长方形都是正方形', '长方形不是四边形'],
        '长方形的定义是「四个角都是直角、对边相等」，正方形完全符合这条件，故正方形是特殊的长方形！',
        { mode: 'mc', trap: '香港集合包含定义：正方形属长方形' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, '把一张正方形纸旋转 45° 变成尖角向上摆放（像钻石一样），它还是不是正方形？',
        '仍然是正方形（图形旋转后形状不变）',
        ['不是，已经变成三角形', '不是，正方形必须平放', '变成没有直角的图形'],
        '旋转不会改变边长与直角！它依然四边相等且四角皆直角，仍是正方形！',
        { mode: 'mc', trap: '旋转 45° 正方形仍属正方形' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, '从一张长 ' + L + ' cm、阔 ' + W + ' cm 的长方形纸上剪出一个「最大的正方形」，这个正方形的边长是多少 cm？',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        '正方形四边等长，最大只能取较短的「阔」作为边长：' + W + ' cm（若取 ' + L + ' cm 纸张阔度不够！）。',
        { mode: 'fill', trap: '长方形剪最大正方形边长取阔' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, '从长 ' + L + ' cm、阔 ' + W + ' cm 的长方形纸剪去一个最大的正方形（边长 ' + W + ' cm）后，余下小长方形的长和阔分别是多少 cm？',
        W + ' cm 和 ' + (L - W) + ' cm',
        [L + ' cm 和 ' + (L - W) + ' cm', (L - W) + ' cm 和 ' + (L - W) + ' cm', W + ' cm 和 ' + W + ' cm'],
        '原长 ' + L + ' cm 减去 ' + W + ' cm 余下 ' + (L - W) + ' cm，另一边仍是 ' + W + ' cm！',
        { mode: 'mc', trap: '剪最大正方形余下长方形尺寸' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, '最少需要多少张大小相同的小正方形卡纸，才可以无重叠地拼成一个「更大的正方形」？',
        '4 张（2 × 2）', ['2 张', '3 张', '6 张'],
        '2 张拼出长方形，3 张拼出 L 形或长条，最少需要 2 × 2 ＝ 4 张才拼成更大的正方形！',
        { mode: 'mc', trap: '拼大正方最少需 4 个（非 2 个）' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, '一条长 ' + tot + ' 厘米的绳子刚好围成一个正方形，这个正方形的边长是多少厘米？',
        s + ' 厘米', [(tot / 2) + ' 厘米', (tot - 4) + ' 厘米', (s + 2) + ' 厘米'],
        '正方形四边相等：' + tot + ' ÷ 4 ＝ ' + s + ' 厘米。',
        { mode: 'fill', trap: '总长反推正方形边长' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '（思考题）用 4 个同样大小的小正方形拼成一个「田」字，整个图形中合共可以数出多少个正方形？（别漏了外框大正方形！）',
        '5 个', ['4 个', '6 个', '8 个'],
        '4 个小正方形 ＋ 1 个外框大正方形 ＝ 5 个正方形！',
        { mode: 'fill', trap: '数组合图形忘计外框大正方形' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '（思考题）把 3 个小长方形横向并排连成一长条（像三节相连的火车卡），图中合共可以数出多少个大大小小的长方形？',
        '6 个', ['3 个', '4 个', '5 个'],
        '单节 3 个 ＋ 两节相连 2 个 ＋ 三节连成大长方形 1 个 ＝ 3 ＋ 2 ＋ 1 ＝ 6 个长方形！',
        { mode: 'fill', trap: '数长方形忘计两节与三节合并' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['学校', '公园', '商场', '泳池', '图书馆', '车站', '邮局', '凉亭'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '看附图，「' + m.N + '」在「' + m.C + '」的哪一个方向？',
        '北方', ['南方', '东方', '西方'],
        '方向标显示上方是北方，' + m.N + '在' + m.C + '的上方，即北方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '看附图，「' + m.S + '」在「' + m.C + '」的哪一个方向？',
        '南方', ['北方', '东方', '西方'],
        '上北下南，' + m.S + '在' + m.C + '的下方，即南方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '看附图，「' + m.E + '」在「' + m.C + '」的哪一个方向？',
        '东方', ['西方', '北方', '南方'],
        '左西右东，' + m.E + '在' + m.C + '的右方，即东方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '看附图，「' + m.W + '」在「' + m.C + '」的哪一个方向？',
        '西方', ['东方', '北方', '南方'],
        '左西右东，' + m.W + '在' + m.C + '的左方，即西方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['北方', m.N], ['南方', m.S], ['东方', m.E], ['西方', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, '看附图，位于「' + m.C + '」【' + pack[0] + '】的是甚么地方？',
        pack[1], bads,
        '从' + m.C + '向' + pack[0] + '看，正是' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, '每天早上太阳从哪一个方向升起？傍晚从哪一个方向落下？',
        '东方升起，西方落下', ['西方升起，东方落下', '北方升起，南方落下', '南方升起，北方落下'],
        '日出东方、日落西方。', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['东方', '西方'], ['西方', '东方'], ['北方', '南方'], ['南方', '北方']]);
      return H.mkQ(1, '与「' + pack[0] + '」正相反的方向是哪一个？',
        pack[1], [pack[0], pack[0] === '东方' || pack[0] === '西方' ? '北方' : '东方', pack[0] === '东方' || pack[0] === '西方' ? '南方' : '西方'],
        '东与西相反，南与北相反。', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, '当你面向「北方」站立时，你的背后、左面和右面分别是哪三个方向？',
        '背后是南、左面是西、右面是东',
        ['背后是南、左面是东、右面是西', '背后是东、左面是西、右面是南', '背后是西、左面是南、右面是东'],
        '面向北方时：前北、后南、左西、右东。', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, '早上小明面向刚升起的太阳（东方）站立，他的背后是甚么方向？',
        '西方', ['东方', '北方', '南方'],
        '面向东方，背后必是正相反的西方。', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, '在指南针上，从「北」开始按「顺时针」方向依次经过哪几个方向？',
        '北 → 东 → 南 → 西', ['北 → 西 → 南 → 东', '北 → 南 → 东 → 西', '东 → 北 → 西 → 南'],
        '顺时针顺序记口诀：「北、东、南、西」。', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, '远足迷路时，哪一种工具可以帮助我们辨别东、南、西、北方向？',
        '指南针（罗盘）', ['直尺', '磅秤', '量杯'],
        '指南针利用地磁指示南北方向。', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, '看附图，小晴从「' + m.S + '」出发，经过「' + m.C + '」走到「' + m.N + '」，她一直向哪一个方向走？',
        '北方', ['南方', '东方', '西方'],
        '由下方直直往上走，方向是北方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + '在' + pl[1] + '的东方。那么，' + pl[1] + '在' + pl[0] + '的哪一个方向？',
        '西方', ['东方', '北方', '南方'],
        '观测位置互换，方向必定相反：' + pl[1] + '在' + pl[0] + '的西方！',
        { mode: 'mc', trap: '参考点对调方向须相反' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, '嘉欣面向「南方」站立，请问她的【右面】是哪一个方向？（小心不要背成右东！）',
        '西方', ['东方', '北方', '南方'],
        '面向南方时身体转了半圈，左面是东方、右面变成西方！',
        { mode: 'mc', trap: '面向南方左右方向反转' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, '傍晚时志豪面向落日（西方）站立，请问他的【右面】是哪一个方向？',
        '北方', ['南方', '东方', '西方'],
        '面向西方时，按顺时针西→北，右面正是北方！',
        { mode: 'mc', trap: '面向西方时右面为北' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, '看附图，「' + m.C + '」在「' + m.E + '」的哪一个方向？（小心以「' + m.E + '」为中心看！）',
        '西方', ['东方', '北方', '南方'],
        '站在' + m.E + '望向' + m.C + '是在左方，即西方！',
        { mode: 'mc', svg: m.svg, trap: '中心点非图中央位置' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, '看附图，小明从「' + m.E + '」先走到「' + m.C + '」，再走到「' + m.S + '」，他依次向哪两个方向走？',
        '先向西方，再向南方', ['先向东方，再向南方', '先向西方，再向北方', '先向南方，再向西方'],
        m.E + ' → ' + m.C + ' 是向左（西方），' + m.C + ' → ' + m.S + ' 是向下（南方）。',
        { mode: 'mc', svg: m.svg, trap: '连续两步方向判断' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, '冬天吹「北风」（风从北方吹来），操场上的国旗会被吹向哪一个方向飘扬？',
        '南方', ['北方', '东方', '西方'],
        '北风是由北方吹往南方的风，所以国旗会飘向南方！',
        { mode: 'mc', trap: '风向是来向，旗飘向相反方向' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '（推理题）四间店铺排成一横排由西至东：面包店在书店的西方，玩具店在书店的东方，花店在面包店的西方。请问最【西面】是哪一间店铺？',
        '花店', ['面包店', '书店', '玩具店'],
        '由西至东排列：花店 → 面包店 → 书店 → 玩具店，最西面是花店！',
        { mode: 'mc', trap: '东西方向横排多条件推理' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '（思考题）小明原本面向「北方」，他先「向右转」，再「向后转」。他最后面向哪一个方向？',
        '西方', ['东方', '南方', '北方'],
        '面向北 → 向右转变面向「东」→ 再向后转（相反方向）变面向「西」！',
        { mode: 'mc', trap: '连续向右转再向后转' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['苹果', '橙', '香蕉', '提子', '西瓜', '士多啤梨'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, '人') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, '看附图象形图（每个 ● 代表 1 人），喜欢吃「' + p.cats[idx] + '」的有多少人？',
        p.vals[idx] + ' 人', [(p.vals[idx] + 1) + ' 人', (p.vals[idx] - 1) + ' 人', (p.vals[idx] + 2) + ' 人'],
        '点数「' + p.cats[idx] + '」一行的圆点数，共有 ' + p.vals[idx] + ' 个 ＝ ' + p.vals[idx] + ' 人。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, '看附图象形图，最受同学欢迎的是哪一种水果？',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' 共有 ' + mx + ' 个 ●，为四项最多。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, '看附图象形图，最少同学喜欢哪一种水果？',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' 只有 ' + mn + ' 个 ●，为四项最少。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, '根据附图，最多人喜欢和最少人喜欢的水果相差多少人？',
        (mx - mn) + ' 人', [(mx + mn) + ' 人', mx + ' 人', mn + ' 人'],
        mx + ' － ' + mn + ' ＝ ' + (mx - mn) + ' 人。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, '根据附图，这次统计【一共】访问了多少位同学？',
        tot + ' 位', [(tot - 2) + ' 位', (tot + 2) + ' 位', (tot - p.vals[0]) + ' 位'],
        p.vals.join(' ＋ ') + ' ＝ ' + tot + ' 位。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, '根据附图，喜欢「' + p.cats[0] + '」和「' + p.cats[1] + '」的同学合共有多少人？',
        sum + ' 人', [Math.abs(p.vals[0] - p.vals[1]) + ' 人', (sum + 1) + ' 人', (p.vals[2] + p.vals[3]) + ' 人'],
        p.vals[0] + ' ＋ ' + p.vals[1] + ' ＝ ' + sum + ' 人。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, '根据附图，喜欢「' + p.cats[1] + '」和「' + p.cats[2] + '」的人数相差多少人？',
        diff + ' 人', [(p.vals[1] + p.vals[2]) + ' 人', (diff + 1) + ' 人', Math.max(p.vals[1], p.vals[2]) + ' 人'],
        Math.max(p.vals[1], p.vals[2]) + ' － ' + Math.min(p.vals[1], p.vals[2]) + ' ＝ ' + diff + ' 人。',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, '根据附图，受欢迎程度排「第 2 位」的是哪一种水果？',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        '由多至少依次为 8、6、5、3，第 2 位是 6 人的 ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, '画「象形图」时，为甚么每个图案的大小和彼此之间的空位必须画得一样大？',
        '这样才可直接比较各排的长短，不会造成视觉误导',
        ['因为数量越多的图案应该画越大', '只是为了好看，其实不用对齐', '画不同大小会更好数'],
        '图案大小及间距统一对齐，才能用图案排出的长度正确比较多寡！', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['小狗', '小猫', '仓鼠', '金鱼'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, '附图记录了 2B 班同学饲养的宠物数目（每个 ● 代表 1 只），同学共养了多少只「' + cats[idx] + '」？',
        vals[idx] + ' 只', [(vals[idx] + 1) + ' 只', (vals[idx] - 1) + ' 只', (vals[idx] + 2) + ' 只'],
        '数「' + cats[idx] + '」一排共有 ' + vals[idx] + ' 只。',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '只') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['红色', '蓝色', '黄色', '绿色'], vals = [5, 7, 5, 3];
      return H.mkQ(1, '看附图象形图，哪两种颜色的喜爱人数「一样多」？',
        '红色和黄色', ['红色和蓝色', '蓝色和绿色', '黄色和绿色'],
        '红色和黄色同样各有 5 个 ●（5 人）。',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, '人') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['足球', '篮球', '游泳', '跑步'], vals = [8, 4, 5, 7];
      return H.mkQ(1, '看附图，喜欢「足球」的人数是喜欢「篮球」的多少倍？',
        '2 倍', ['4 倍', '3 倍', '12 倍'],
        '足球 8 人 ÷ 篮球 4 人 ＝ 2 倍。',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['苹果', '橙', '香蕉', '提子'], vals = [6, 7, 4, 5];
      return H.mkQ(2, '看附图，如果今天新来了 3 位喜欢「苹果」的插班生，现在最受欢迎的是哪一种水果？有多少人喜欢？',
        '苹果，有 9 人', ['橙，有 7 人', '苹果，有 6 人', '橙，有 10 人'],
        '苹果原本 6 人 ＋ 3 人 ＝ 9 人，超越橙（7 人）成为最多！',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '动态新增人数改变排名' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['巴士', '港铁', '校巴', '步行'], vals = [5, 9, 6, 4];
      return H.mkQ(2, '看附图，乘「巴士」的同学要再多几人，才会和最多人使用的交通工具人数一样？',
        '4 人', ['5 人', '9 人', '14 人'],
        '最多是港铁 9 人，巴士有 5 人，还差 9 － 5 ＝ 4 人。',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '补齐差额达最高组' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['绘画', '跳舞', '唱歌', '下棋'], vals = [7, 4, 6, 5];
      return H.mkQ(2, '看附图，人数【多于 5 人】（不包括刚好 5 人）的兴趣班合共有多少人？',
        '13 人', ['18 人', '22 人', '7 人'],
        '「多于 5 人」不包括刚好 5 人的下棋！只有绘画（7）和唱歌（6），合共 7 ＋ 6 ＝ 13 人！',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '「多于 5」不含 5 本身' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['晴天', '多云', '雨天', '打风'], vals = [8, 5, 3, 0];
      return H.mkQ(2, '附图记录了过去 16 天的天气，请问这 16 天里有多少天「打风」？晴天比雨天多几天？',
        '打风 0 天；晴天比雨天多 5 天',
        ['打风 1 天；晴天比雨天多 5 天', '打风 0 天；晴天比雨天多 3 天', '打风 0 天；晴天比雨天多 11 天'],
        '打风一排没有图案代表 0 天；晴天 8 － 雨天 3 ＝ 多 5 天。',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, '天'), trap: '空排代表 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['蛋挞', '面包', '蛋糕', '饼干'], vals = [6, 5, 8, 4];
      return H.mkQ(2, '看附图，买「蛋挞」和「面包」的总人数，比买「蛋糕」的多多少人？',
        '3 人', ['11 人', '19 人', '2 人'],
        '蛋挞 6 ＋ 面包 5 ＝ 11 人；比蛋糕 8 人多 11 － 8 ＝ 3 人。',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '先加两组再与第三组求差' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['春', '夏', '秋', '冬'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, '2A 班全班共有 26 位同学，附图记录了今天有上学的同学最喜欢的季节（每人只选 1 个）。请问今天有几位同学【缺席】未投票？',
        '4 位', ['22 位', '5 位', '6 位'],
        '已投票 ＝ 5 ＋ 7 ＋ 4 ＋ 6 ＝ 22 位；缺席 ＝ 26 － 22 ＝ 4 位！',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '人'), trap: '全班总数减图中总人数求缺席' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['圆珠笔', '铅笔', '直尺', '橡皮擦'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '（列式应用题）附图记录了文具店上午售出四款文具的数量（每个 ● 代表 1 件）。如果每件文具一律特价 ' + p + ' 元，上午共收得多少元？',
        tot + ' 元', ['18 元', (6 * p) + ' 元', (tot + p) + ' 元'],
        '总件数 ＝ 4 ＋ 6 ＋ 3 ＋ 5 ＝ 18 件；总收入 ＝ ' + p + ' × 18 ＝ ' + tot + ' 元。',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, '件'), trap: '点数总件数再乘单价' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['故事书', '漫画书', '科学书'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '（列式应用题）小晴共有 25 本图书，分为故事书、漫画书、科学书和百科书四类。附图已画出前三类的本数（每个 ● 代表 1 本），请问小晴有多少本「百科书」？',
        fourth + ' 本', ['18 本', (fourth + 1) + ' 本', (fourth - 1) + ' 本'],
        '前三类合共 ＝ 7 ＋ 6 ＋ 5 ＝ 18 本；百科书 ＝ 25 － 18 ＝ ' + fourth + ' 本！',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, '本'), trap: '由总数倒扣图中三组求第四组' });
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
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"用中文数字写出“608”：______","六百零八",[],"百位是 6（六百），十位是 0（读作“零”），个位是 8（八），合起来是“六百零八”。 ｜ 评分要点：错字或漏写“零”均不给分。","fill","中间补零读写",null],[1,"用阿拉伯数字写出“八百五十”：______","850",[],"八百即百位为 8，五十即十位为 5，个位没有数字补 0，写作 850。 ｜ 评分要点：全对给分。","fill","末尾补零",null],[1,"在“839”这个数里：(a) 数字“3”在 ______ 位；(b) 数字“8”表示的数值是 ______。","(a) 十；(b) 800",[],"从右起依次为个位、十位、百位。“3”在十位；“8”在百位，所以数值是 800。 ｜ 评分要点：(a)、(b) 各占一半分；若 (b) 写“百”而非“800”不给分。","fill","混淆数位与数值",null],[1,"填上适当的数：574 = 70 + ______ + ______","500，4（次序可互换）",[],"574 由 500、70 和 4 组成，已写出 70，余下为 500 和 4。 ｜ 评分要点：全对才给分，两个空格次序可互换。","fill","展开式顺序打乱",null],[1,"把以下的数从大到小排列：472，742，427，724（全对才给分）","742 > 724 > 472 > 427",[],"先比较百位（7 > 4），再比较十位（742 > 724；472 > 427）。 ｜ 评分要点：必须从大到小完整排列，错一个或排反方向全题 0 分。","fill","全对才给分",null],[1,"按规律填写数字：(a) 350，400，______，500，______；(b) 900，______，700，______，500","(a) 450，550；(b) 800，600",[],"(a) 每次顺数加 50；(b) 每次倒数减 100。 ｜ 评分要点：每空 1 分。","fill","顺数与倒数混考",null],[1,"最大的三位双数是多少？","998",["900","990","999"],"最大的三位数是 999（单数），减 1 得最大的三位双数 998。 ｜ 评分要点：选对 998 给分。","mc","单双数极值概念",null],[2,"用数字卡“0、4、7”组成一个最小的三位单数：______","407",[],"百位不能是 0，且单数的个位必须是单数（只能放 7），故百位放 4、十位放 0、个位放 7，得 407。 ｜ 评分要点：写“047”或“470”均为 0 分。","fill","0不可放百位、单双数限制",null],[1,"看算柱作答：\n(a) 算柱表示的数读作：______；(b) 十位数字是 ______，表示 ______。","(a) 六百零五；(b) 0，0",[],"百位 6 颗、十位空柱即 0、个位 5 颗，数为 605，读作六百零五。 ｜ 评分要点：(a) 读作必须写中文数字；(b) 两空全对给分。","fill","十位无算珠补零",{"kind":"abacus_3col","columns":["百","十","个"],"beads":[6,0,5]}],[3,"在算柱（现显示 524）上再加 2 颗算珠，使它成为一个最大的三位单数，这个数是 ______。","625",[],"要使数值最大，应尽量把算珠加在百位，但个位现为 4（双数），必须先加 1 颗在个位变成 5（单数），余下 1 颗加在百位变成 6，得 625。 ｜ 评分要点：答 724（忽略单数条件）得 0 分。","fill","算柱加珠求最大单数",{"kind":"abacus_3col","columns":["百","十","个"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"个位 7+6=13（进 1），十位 8+5+1=14（进 1），百位 4+3+1=8，得 843。 ｜ 评分要点：答案正确给分。","fill","连续进位",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463；463 + 347 = 810。 ｜ 评分要点：答案正确给分。","fill","三个三位数连加",null],[1,"82 - 37 = ?","45",[],"个位 2 不够减 7，向十位借 1 变 12 - 7 = 5；十位 7 - 3 = 4，得 45。 ｜ 评分要点：答案正确给分。","fill","退位减法",null],[1,"91 - 36 - 28 = ?","27",[],"从左到右计算：91 - 36 = 55；55 - 28 = 27。 ｜ 评分要点：答案正确给分；学生常误先算 36 - 28。","fill","两位数连减",null],[2,"348 + □ = 523，□ = ______","175",[],"用和减去已知加数：523 - 348 = 175。 ｜ 评分要点：答案正确给分。","fill","逆向加数求解",null],[2,"下列哪一道算式最适合用来估算 289 + 412 的结果？","300 + 400",["200 + 400","300 + 500","200 + 500"],"289 最接近 300，412 最接近 400，故最适合用 300 + 400 估算。 ｜ 评分要点：选对 300 + 400 给分。","mc","百位估算四舍五入",null],[3,"在加法竖式方格内填上适当数字，使算式成立：2□7 + △68 = 645，则 □ = ______，△ = ______。","□ = 7，△ = 3",[],"个位 7+8=15（写 5 进 1）；十位 □+6+1 尾数为 4，故 □=7（进 1）；百位 2+△+1=6，故 △=3。验算：277 + 368 = 645。 ｜ 评分要点：两格全对给满分，常见错误为忘记加上个位进位的 1。","fill","竖式进位反推空格",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"烘焙店昨天卖出蛋挞 368 个，今天卖出蛋挞 275 个，两天共卖出蛋挞多少个？","643 个",[],"两天共卖出蛋挞：\n368 + 275 = 643（个）\n答：两天共卖出蛋挞 643 个。 ｜ 评分要点：横式 1.5 分、答案 1 分、题解及单位 0.5 分；横式错全题 0 分。","word","应用题列式与单位规范",null],[1,"花店原有郁金香 94 枝，上午卖出 28 枝，下午卖出 37 枝，花店还剩郁金香多少枝？","29 枝",[],"花店还剩郁金香：\n94 - 28 - 37 = 29（枝）\n答：花店还剩郁金香 29 枝。 ｜ 评分要点：横式正确给分；亦可分两步先算总卖出再减。","word","两次卖出求剩余",null],[2,"果篮里有曲奇饼 24 块、草莓 38 粒和提子 126 粒。果篮里共有水果多少粒？","164 粒",[],"曲奇饼不是水果，属多余信息。\n共有水果：38 + 126 = 164（粒）\n答：果篮里共有水果 164 粒。 ｜ 评分要点：若把曲奇饼 24 也加进去，横式错全题 0 分！","word","多余信息干扰：分类筛选",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"从左到右：420 - 38 = 382；382 + 75 = 457。 ｜ 评分要点：答案正确给分；学生常误先算 38 + 75。","fill","加减混合从左到右",null],[2,"84 - (  ) = 39，(  ) = ______","45",[],"减数 = 被减数 - 差 = 84 - 39 = 45。 ｜ 评分要点：答案正确给分；学生常误把两数相加。","fill","逆向减数求解",null],[2,"模型店昨天售出积木 178 盒，比今天少售出 36 盒。今天售出积木多少盒？","214 盒",[],"昨天比今天少，说明今天比昨天多，要用加法。\n今天售出积木：\n178 + 36 = 214（盒）\n答：今天售出积木 214 盒。 ｜ 评分要点：横式错（误写 178 - 36）全题 0 分！","word","逆向比较",null],[2,"咏诗用了 245 元买了一双运动鞋后，还剩下 168 元。咏诗原有多少元？","413 元",[],"原有的钱 = 用去的钱 + 剩下的钱。\n咏诗原有：\n245 + 168 = 413（元）\n答：咏诗原有 413 元。 ｜ 评分要点：横式误写 245 - 168 全题 0 分。","word","原有量反推",null],[2,"表姐买了 45 个鸡蛋，制作布丁用了两打后，还剩鸡蛋多少个？","21 个",[],"一打 = 12 个，两打 = 24 个。\n还剩鸡蛋：45 - 24 = 21（个）\n答：还剩鸡蛋 21 个。 ｜ 评分要点：若误以两打为 2 个或 20 个，横式错全题 0 分。","word","隐藏数量：半打/两打",null],[3,"如果 ★ + ★ = 16，且 ★ + ▲ = 15，那么 ▲ = ？","7",["6","8","9"],"由 ★ + ★ = 16 得 ★ = 8；再代入 8 + ▲ = 15，得 ▲ = 7。 ｜ 评分要点：选对 7 给分。","mc","图形代数思维",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"根据乘法口诀：七八五十六，得 56。 ｜ 评分要点：答案正确给分。","fill","乘法口诀熟练度",null],[1,"9 × 0 = ______；若 100 × □ = 0，则 □ = ______。","0；0",[],"0 乘任何数都等于 0；100 乘 0 才等于 0。 ｜ 评分要点：每空 1 分；学生常误答 9 或 1。","fill","0乘任何数得0",null],[1,"(a) 6 × (  ) = 48；(b) (  ) × 9 = 63","(a) 8；(b) 7",[],"(a) 六八四十八，填 8；(b) 七九六十三，填 7。 ｜ 评分要点：每空 1 分。","fill","逆向乘法口诀",null],[1,"下列哪一道算式与 7 × 4 的结果相同？","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 表示 4 个 7 连加，即 7 + 7 + 7 + 7 = 28。 ｜ 评分要点：选对 7 + 7 + 7 + 7 给分。","mc","连加与乘法意义转换",null],[1,"在空格内填上适当数字：9 × 4 = 4 × □，□ = ______。","9",[],"乘法具有交换律，9 × 4 = 4 × 9 = 36，故填 9。 ｜ 评分要点：答 36（误填积而非乘数）得 0 分。","fill","乘法交换律",null],[1,"看图填写：\n(a) ______ 个 ______ 连加；(b) 乘式：______ × ______ = ______ 颗。","(a) 5 个 6 连加；(b) 6 × 5 = 30 颗（也可写作 5 × 6 = 30 颗）",[],"每盘 6 颗，共 5 盘，即 5 个 6 连加，6 × 5 = 30 颗。 ｜ 评分要点：全对才给分。","fill","每组数量×组数概念",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"在横线上填上合适的两个数字（不可填 0）：8 × ______ = 4 × ______","例如：1 与 2（或 2 与 4、3 与 6、4 与 8 等，后数为前数的 2 倍）",[],"8 是 4 的 2 倍，所以左边乘数为 k 时，右边乘数须为 2k（如 8 × 3 = 4 × 6 = 24）。 ｜ 评分要点：凡左右两边乘积相等且非 0 均给分。","fill","倍半拆分等式",null],[1,"每盒彩色蜡笔有 50 支，图书馆买了 6 盒，共有 ______ 个 50，即是 ______ 支。","6；300",[],"6 盒即 6 个 50；50 × 6 = 300 支。 ｜ 评分要点：每空 1 分。","fill","数个50/100的倍数计算",null],[2,"科学故事书有 135 页，侦探故事书比科学故事书多 48 页。两本书共有多少页？","318 页",[],"先求侦探故事书页数：135 + 48 = 183（页）\n两本书共有：135 + 183 = 318（页）\n（或横式：135 + 48 + 135 = 318）\n答：两本书共有 318 页。 ｜ 评分要点：学生最常漏加第一本书（只答 183 页），只给部分步骤分或扣横式分。","word","两步比较再求和",null],[2,"俊熙和 5 位同学各买一盒价值 8 元的果汁，他们共需付 ______ 元。","48",[],"俊熙加上 5 位同学共有 1 + 5 = 6 人；8 × 6 = 48 元。 ｜ 评分要点：答 40（漏计主角本人）得 0 分。","fill","隐藏数量：主角和N位朋友",null],[2,"乐儿每天练习弹琴 6 首乐曲，她一星期共练习了多少首乐曲？","42 首",[],"一星期有 7 天。\n一星期共练习：6 × 7 = 42（首）\n答：她一星期共练习了 42 首乐曲。 ｜ 评分要点：横式 6 × 7 = 42（首），答句与单位齐全。","word","隐藏数量：一星期",null],[2,"一盒蛋卷有 8 根，每盒售 15 元。爸爸买了 4 盒，共买了蛋卷多少根？","32 根",[],"题目问“多少根”，价钱 15 元为多余信息。\n共买蛋卷：8 × 4 = 32（根）\n答：共买了蛋卷 32 根。 ｜ 评分要点：误用 15 × 4 全题 0 分。","word","多余信息干扰：价钱vs数量",null],[3,"公园小路旁排了一行路灯，共有 9 盏，每两盏路灯之间相隔 5 米。从第 1 盏到第 9 盏路灯共有 ______ 米。","40",[],"9 盏路灯之间共有 9 - 1 = 8 个间隔；5 × 8 = 40 米。 ｜ 评分要点：最常见失分为直接算 5 × 9 = 45 米（0 分）。","fill","植树间隔问题(N-1)",null]],"MATH-P2-11-NOTES":[[2,"8 岁的子朗跟爸爸、妈妈到海洋馆参观。成人门票每位 295 元，儿童门票每位 160 元。子朗一家共需付门票多少元？","750 元",[],"“8 岁”只用来判断子朗买儿童票；爸爸和妈妈共 2 位成人。\n共需付：295 + 295 + 160 = 750（元）\n答：子朗一家共需付门票 750 元。 ｜ 评分要点：常见错误：只加 1 次成人票（295 + 160）或误加上 8 岁。","word","隐藏数量：一家人、多余信息干扰：年龄",null],[3,"一个菠萝包售 6 元，现推出“买 5 送 1”优惠。哥哥要买 6 个菠萝包，只需付 ______ 元。","30",[],"买 5 个即免费送 1 个（合共 6 个），所以只需付 5 个的价钱：6 × 5 = 30 元。 ｜ 评分要点：误答 36 元得 0 分。","fill","买N送1促销逻辑",null],[1,"$24.60 即是 ______ 元 ______ 角。","24，6",[],"小数点前为元（24 元），小数点后第一位为角（6 角）。 ｜ 评分要点：若误把 .60 写成 60 角得 0 分。","fill","小数标价转元角",null],[1,"一盒牛奶售 20 元，小琪只用 5 元硬币付款，需要付 5 元硬币 ______ 枚。","4",[],"5 × 4 = 20，所以需付 4 枚 5 元硬币。 ｜ 评分要点：答案正确给分。","fill","硬币个数换算",null],[1,"鲜奶每盒售 14 元，三明治每份售 19 元。妈妈付 50 元买鲜奶和三明治各一份，应找零多少元？","17 元",[],"应找零：\n50 - 14 - 19 = 17（元）\n答：应找零 17 元。 ｜ 评分要点：横式正确才给分。","word","付款找零两步连减",null],[2,"双肩包售 288 元、水壶售 165 元、餐盒售 215 元。子轩有 400 元，他最多可同时买哪两件物品？","水壶和餐盒",[],"逐组相加：双肩包+水壶 = 453 元（超过）；双肩包+餐盒 = 503 元（超过）；水壶+餐盒 = 165 + 215 = 380 元（≤ 400 元）。 ｜ 评分要点：全对才给分。","fill","预算组合判断",null]],"MATH-P2-08-METER":[[2,"按要求进行单位换算：(a) 4 米 7 厘米 = ______ 厘米；(b) 325 厘米 = ______ 米 ______ 厘米。","(a) 407；(b) 3，25",[],"1 米 = 100 厘米。(a) 400 + 7 = 407 厘米；(b) 325 = 300 + 25 = 3 米 25 厘米。 ｜ 评分要点：(a) 极易误写 47 厘米（漏补 0）；每题全对给分。","fill","单位混用换算：中间补零",null],[1,"填上适当的长度单位（厘米 / 米）：(a) 教室的门约高 210 ______；(b) 标准篮球场长约 28 ______。","(a) 厘米；(b) 米",[],"门高约 2 米即约 210 厘米（若写米会变 210 米过高）；篮球场长约 28 米。 ｜ 评分要点：每空 1 分；须使用规范单位“厘米 / 米”。","fill","生活长度感(厘米vs米)",null],[1,"下列哪一种工具最适合用来测量学校操场跑道的长度？","测距滚轮",["厘米尺","米尺","软尺"],"操场跑道较长且有弯道，最适合用测距滚轮测量。 ｜ 评分要点：选对“测距滚轮”给分。","mc","合适测量工具",null],[2,"仔细看直尺测量图：\n(a) 水彩笔长 ______ 厘米；(b) 回形针比水彩笔短 ______ 厘米。","(a) 9；(b) 5",[],"水彩笔起点在 2 cm 而非 0 cm，故长度 = 11 - 2 = 9 厘米；两者相差 9 - 4 = 5 厘米。 ｜ 评分要点：(a) 误读终点 11 厘米得 0 分。","fill","非零刻度起点测量",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"水彩笔","startCm":2,"endCm":11},{"name":"回形针","startCm":0,"endCm":4}]}],[1,"明轩一只脚掌长约 18 厘米，他用脚测量鞋柜的长度，刚好是 5 只脚掌的长度。鞋柜约长 ______ 厘米。","90",[],"18 × 5 = 90（或 18+18+18+18+18 = 90）厘米。 ｜ 评分要点：答案正确给分。","fill","以自订单位估计长度",null],[1,"把下列物品按实物厚度从厚到薄排列（填写英文字母，全对才给分）：\nA. 盒装纸巾  B. 公交卡  C. 数学课本","A > C > B",[],"盒装纸巾最厚，其次是数学课本，公交卡最薄。 ｜ 评分要点：全对才给分。","fill","实物厚度常识排序、全对才给分",null]],"MATH-P2-09-TIME3":[[1,"写出钟面所显示的时间：\n______ 时 ______ 分","4 时 48 分",[],"时针已过 4 但未到 5，故为 4 时；分针在 9（45 分）后 3 小格，即 48 分。 ｜ 评分要点：极易误读成“5 时 48 分”（全题 0 分）。","fill","分针近整点易误读下一小时",{"kind":"analog_clock","hour":4,"minute":48}],[1,"思颖在上午 7 时 16 分开始吃早餐，在上午 7 时 49 分吃完。她吃早餐用了 ______ 分钟。","33",[],"49 - 16 = 33 分钟。 ｜ 评分要点：答案正确给分。","fill","同小时时间差",null],[1,"1 小时 35 分钟共有 ______ 分钟。","95",[],"1 小时 = 60 分钟；60 + 35 = 95 分钟。 ｜ 评分要点：误以 100 进制写 135 分钟得 0 分。","fill","小时化分钟60进制",null]],"MATH-P2-10-AMPM":[[2,"音乐会于 `11:25 a.m.` 开始，历时 1 小时 45 分钟，音乐会于 ______ 午 ______ 时 ______ 分结束。","下午 1 时 10 分（或 1:10 p.m.）",[],"25 分 + 45 分 = 70 分 = 1 小时 10 分；11 时 + 1 小时 + 1 小时 10 分 = 下午 1 时 10 分。 ｜ 评分要点：全对才给分；漏改“上午”为“下午”扣分或 0 分。","fill","跨越正午(a.m.转p.m.)、60进制进位",null],[1,"(a) 2024 年是闰年，这年共有 ______ 天，2 月有 ______ 天；下一个闰年是 ______ 年。\n(b) 一星期的第一天是星期 ______；______ 12 时是一天的结束（填“正午”或“午夜”）。","(a) 366，29，2028；(b) 日，午夜",[],"闰年 366 天（2 月 29 天），每 4 年一闰（2024 + 4 = 2028）；一星期首日是星期日；午夜 12 时为一天结束。 ｜ 评分要点：每空 1 分。","fill","平年闰年与大月小月常识",null],[2,"学校在 5 月 14 日开始举行连续 4 天的书展，书展的结束日期是 ______ 月 ______ 日。","5 月 17 日",[],"包括 5 月 14、15、16、17 日共 4 天（14 + 4 - 1 = 17 日）。 ｜ 评分要点：学生最常误答 5 月 18 日（14 + 4），得 0 分。","fill","首尾均计天数(加日减1)",null],[3,"科学馆在 7 月 30 日至 8 月 2 日期间进行维修关闭，科学馆共关闭了 ______ 天。","4",[],"7 月是大月有 31 天，关闭日期为 7 月 30 日、31 日、8 月 1 日、2 日，共 4 天。 ｜ 评分要点：须记清 7 月有 31 天（误当 30 天会漏计 1 天）。","fill","跨月首尾均计天数",null],[2,"观察 2026 年 5 月月历（5 月 1 日为星期五，全月 31 天）：\n(a) 这个月的第二个星期六是 ______ 月 ______ 日；\n(b) 5 月共有 ______ 个星期五。","(a) 5 月 9 日；(b) 5",[],"5 月 1 日是星期五，故星期六为 2、9、16、23、30 日（第二个为 9 日）；星期五为 1、8、15、22、29 日共 5 个。 ｜ 评分要点：每题全对才给分。","fill","月历星期推算、全对才给分",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"仔细看下列英文字母：`H  O  P  T  S  B`（全对才给分）\n(a) 只由直线组成的字母：______；(b) 由直线和曲线组成的字母：______。","(a) H、T；(b) P、B",[],"H 和 T 全是直线；O 和 S 全是曲线；P 和 B 同时包含直线和曲线。 ｜ 评分要点：每小题漏写或多写任何一个字母均得 0 分。","fill","全对才给分",null],[1,"把以下含有垂直线的英文字母全部写出来（全对才给分）：`A  E  L  N  H  S`","E、L、H",[],"E、L、H 均含有相交成直角的横线与竖线（垂直线）；A、N 为斜线相交，S 为曲线。 ｜ 评分要点：全对才给分。","fill","垂直线辨识",null]],"MATH-P2-13-ANGLES":[[1,"比较以下三个角的大小，从大到小排列（写出英文字母，全对才给分）：\n______ > ______ > ______","B > C > A",[],"角的大小取决于两条边张开的幅度，与边的长短无关。钝角 B (125°) > 直角 C (90°) > 锐角 A (55°)。 ｜ 评分要点：全对才给分；故意把锐角画得边长较长以测真概念。","fill","角的大小与边长无关、全对才给分",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"观察图中的四边形：\n这个图形有直角 ______ 个、锐角 ______ 个、钝角 ______ 个。","2，1，1",[],"左边上下两角为直角（2 个），右上为钝角（1 个），右下为锐角（1 个）。 ｜ 评分要点：每空 1 分。","fill","图形内角分类计数",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"下列哪一个整点钟面的时针和分针之间形成了“锐角”？","2 时整",["3 时整","5 时整","6 时整"],"2 时整两针相隔 2 大格（60° 锐角）；3 时整为 90° 直角；5 时整为 150° 钝角；6 时整为 180° 平角。 ｜ 评分要点：选对“2 时整”给分。","mc","钟面指针形成锐角/直角/钝角",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"一个五角锥体共有 ______ 个面，它的底面是 ______ 形，所有侧面都是 ______ 形。","6，五边，三角",[],"n 角锥共有 n + 1 个面（1 个 n 边形底面 + n 个三角形侧面），故五角锥有 6 个面。 ｜ 评分要点：每空 1 分。","fill","角锥面数与底面形状",null],[1,"一个六角柱体共有 ______ 个面，它的两个底面都是 ______ 形，侧面是 ______ 形。","8，六边，长方（或四边）",[],"n 角柱共有 n + 2 个面（2 个 n 边形底面 + n 个长方形侧面），故六角柱有 8 个面。 ｜ 评分要点：每空 1 分。","fill","角柱面数与底侧面特性",null],[2,"手工课上有 1 个六边形和 6 个三角形的硬卡纸，把它们刚好拼合起来，可以拼出哪一种立体图形？______ 体。","六角锥",[],"1 个六边形作底面、6 个三角形作侧面，可拼出六角锥体。 ｜ 评分要点：须写清“六角锥体”（只写“锥体”不给全分）。","fill","由平面零件反推立体名称",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"下列哪一个立体图形“只有曲面，没有平面”，而且向任何方向都能滚动？","球体",["圆柱体","圆锥体","三角柱体"],"圆柱有 2 个平面和 1 个曲面；圆锥有 1 个平面和 1 个曲面；只有球体全是曲面。 ｜ 评分要点：选对“球体”给分。","mc","立体曲面与滚动特性",null],[1,"看图分类：（全对才给分）\n(a) 四边形：______；(b) 五边形：______；(c) 六边形：______。","(a) B、E；(b) C；(c) D",[],"正方形和长方形均有 4 条直边，均属四边形（符合集合包容定义）。 ｜ 评分要点：(a) 若漏写正方形 B 得 0 分。","fill","集合包容定义：正方形属四边形",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"心瑜正面向西方站立，她的背面朝向 ______ 方。","东",[],"东与西相对，南与北相对；面向西方时背面朝向东方。 ｜ 评分要点：答案正确给分。","fill","相反方向对应",null],[2,"朗轩面向东方，他向右转一个直角后，会面向 ______ 方。","南",[],"顺时针顺序为北 → 东 → 南 → 西。面向东向右转（顺时针）90° 会面向南方。 ｜ 评分要点：答案正确给分；学生常混淆左转与右转。","fill","左右转直角方向感",null],[2,"根据社区平面图（上方为北方）：\n[上排：图书馆、公园、泳池｜中排：邮局、中心广场、学校｜下排：面包店、地铁站、超市]\n(a) 学校在中心广场的 ______ 方；\n(b) 中心广场在地铁站的 ______ 方；\n(c) 小晴从面包店出发，先向东走一格，再向北走两格，便到达 ______。","(a) 东；(b) 北；(c) 公园",[],"(a) 以中心广场为参照，学校在右边即东方；(b) 以地铁站为参照，中心广场在上方即北方；(c) 面包店向东到地铁站，再向北两格经中心广场到达公园。 ｜ 评分要点：每小题 1 分；(b) 常见错误为把参照物颠倒答“南”。","fill","相对参照物反转陷阱",{"kind":"grid_map_4dir","northArrow":"up","grid":[["图书馆","公园","泳池"],["邮局","中心广场","学校"],["面包店","地铁站","超市"]]}]],"MATH-P2-17-PICTO":[[1,"仔细看“二（2）班同学最喜爱的课外活动”象形图（每个图案代表 1 人）：羽毛球 7 人、绘画 9 人、游泳 6 人、下棋 4 人、单车 5 人。\n(a) 最多同学喜爱的活动是 ______，有 ______ 人；\n(b) 喜爱绘画的比喜爱下棋的多 ______ 人；\n(c) 二（2）班共有同学 ______ 人。","(a) 绘画，9；(b) 5；(c) 31",[],"(a) 最多是绘画（9 人）；(b) 9 - 4 = 5 人；(c) 7 + 9 + 6 + 4 + 5 = 31 人。 ｜ 评分要点：每空 1 分。","fill","总人数求和防漏数",{"kind":"pictogram_1to1","title":"二（2）班同学最喜爱的课外活动","unitPerIcon":1,"items":[{"label":"羽毛球","count":7},{"label":"绘画","count":9},{"label":"游泳","count":6},{"label":"下棋","count":4},{"label":"单车","count":5}]}],[3,"看水果摊象形图（每个图案代表 1 个：苹果 8、橙子 6、梨 5、芒果 9）。如果下午再卖出 4 个橙子，届时哪一种水果的全日总销量最高？共有多少个？","橙子，10 个",[],"橙子原本 6 个，下午加 4 个变 10 个，超越芒果（9 个）成为最高。 ｜ 评分要点：两部分全对才给分。","fill","象形图结合条件推理",{"kind":"pictogram_1to1","title":"水果摊上午售出的水果数量","unitPerIcon":1,"items":[{"label":"苹果","count":8},{"label":"橙子","count":6},{"label":"梨","count":5},{"label":"芒果","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "zh-CN") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
