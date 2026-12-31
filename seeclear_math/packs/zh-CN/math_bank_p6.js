(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['zh-CN']=r.LM_MATH_BANKS_BY_LANG['zh-CN']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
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
      return H.mkQ(1, '计算：' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        '除数与被除数同时乘 10 化成整数除法：' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, '计算：' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        '同时把小数点右移一位：' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, '计算：' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        '除数有两位小数，被除数与除数同乘 100：' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, '计算：' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        '十分位不够除必须补「0」占位，不可跳过十分位写成 ' + noZero + '，正确商为 ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, '计算 ' + a + ' ÷ ' + d + '（答案取至小数点后两个位）：', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        '除至小数点后第三个位（' + (a / d).toFixed(3) + '），再以四舍五入取至百分位得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, '计算：' + H.fmt(b) + ' ＋ ' + H.fmt(a) + ' ÷ ' + d + ' ＝ ？', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        '依先乘除、后加减原则，先算 ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + '，再加 ' + H.fmt(b) + ' 得 ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, '计算：(' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' ＝ ？', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        '先计括号内 ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + '，再除以 ' + d + ' 得 ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + '把 ' + H.fmt(total) + ' 升果汁平均倒入每个容量是 ' + cap + ' 升的杯子内，刚好可以倒满多少杯？',
        cups + ' 杯', [(cups - 1) + ' 杯', (cups + 2) + ' 杯', (cups * 10) + ' 杯'],
        '横式：' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + '（杯）。', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + '在' + H.pick(H.SHOPS) + '买了 ' + qty + ' 件相同的' + item + '，共付款 ' + H.money(total) + '，平均每件' + item + '售多少元？',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        '单价 ＝ 总价 ÷ 数量 ＝ ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, '手工课有一条长 ' + H.fmt(total) + ' 米的丝带，每 ' + lenEach + ' 米剪成一段用来做蝴蝶结，共可剪成多少段？',
        segs + ' 段', [(segs + 1) + ' 段', (segs - 2) + ' 段', (segs * 10) + ' 段'],
        '段数 ＝ ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + '（段）。', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, '下列哪一道算式的结果大于 ' + H.fmt(a) + '？',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        '一个正数除以小于 1 的正小数（如 0.8），商会比原数大；除以大于 1 或乘小于 1 则变小。', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, '下列哪一道算式的商与「' + H.fmt(a) + ' ÷ ' + b + '」相等？',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        '商不变性质：被除数与除数必须同时乘相同的数（同乘 100），商才会相等。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + '把 ' + H.fmt(total) + ' 升豆浆每 ' + cap + ' 升装满一瓶，最多可装满多少瓶？还余下豆浆多少升？',
        full + ' 瓶，余下 ' + H.fmt(rem) + ' 升',
        [full + ' 瓶，余下 ' + H.fmt(rem * 10) + ' 升', (full + 1) + ' 瓶，余下 0 升', (full - 1) + ' 瓶，余下 ' + H.fmt(H.rd(rem + cap, 1)) + ' 升'],
        '去尾法得最多 ' + full + ' 瓶；常见失分：化整数计算后忘记把余数还原小数点，误写成余 ' + H.fmt(rem * 10) + ' 升！正确余数为 ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' 升。',
        { mode: 'mc', trap: '小数除法余数还原小数点' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, '超级市场把 ' + H.fmt(total) + ' 公斤果仁分装入袋，每袋最多装 ' + cap + ' 公斤，要把全部果仁装好，最少需要袋子多少个？',
        need + ' 个', [full + ' 个', (need + 1) + ' 个', (full - 1) + ' 个'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' 袋余 ' + H.fmt(extra) + ' 公斤，余下的果仁仍需多用 1 个袋（进一法），故最少需 ' + need + ' 个。',
        { mode: 'word', trap: '余数逻辑：进一法' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + '有一大壶 ' + H.fmt(totalL) + ' 升的柠檬茶，若每杯倒入 ' + cupMl + ' 毫升，最多可倒满多少杯？',
        full + ' 杯', [Math.floor(totalL / cupMl) + ' 杯', (full + 1) + ' 杯', (full * 10) + ' 杯'],
        '必须先统一单位：' + H.fmt(totalL) + ' 升 = ' + Math.round(totalL * 1000) + ' 毫升（或 ' + cupMl + ' 毫升 = ' + (cupMl / 1000) + ' 升），再相除取整得 ' + full + ' 杯。',
        { mode: 'fill', trap: '升与毫升单位混用' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + '买了一打相同的圆珠笔，付 ' + pay + ' 元纸币，店员找回 ' + H.money(change) + '，平均每枝圆珠笔售多少元？（必须用括号列式）',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        '隐藏数量「一打 = 12 枝」。横式：(' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: '隐藏数量（一打 = 12）＋ 找回' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + '的体重资料卡显示她的行李重 ' + H.fmt(a) + ' 公斤，刚好是' + p[1] + '行李重量的 ' + mult + ' 倍。' + p[1] + '的行李重多少公斤？',
        H.fmt(b) + ' 公斤', [H.fmt(H.rd(a * mult, 2)) + ' 公斤', H.fmt(H.rd(a - mult, 2)) + ' 公斤', H.fmt(H.rd(b + 1, 1)) + ' 公斤'],
        '逆向倍数比较：已知较大者（' + H.fmt(a) + '）是较小者的 ' + mult + ' 倍，求较小者要用除法：' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' 公斤（切勿见「倍」即乘）。',
        { mode: 'fill', trap: '逆向倍数比较' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, '饼店内曲奇每包重 0.25 公斤，巧克力每盒售 ' + H.money(extraPrice) + '。' + nm + '买了 ' + qty + ' 包曲奇共付款 ' + H.money(total) + '，平均每包曲奇售多少元？',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '「0.25 公斤」与「巧克力售价」均属多余资讯。直接用总价 ÷ 包数：' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: '多余资讯干扰' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, '超级市场出售两款同品牌鲜奶：甲装 6 盒售 ' + H.money(priceA) + '，乙装 8 盒售 ' + H.money(priceB) + '。买较便宜的一种，平均每盒可节省多少元？',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        '甲装每盒：' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '；乙装每盒：' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '；每盒节省 ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: '跨包装单价比较' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + '原有 ' + H.fmt(total) + ' 公斤面粉，焗蛋糕用去 ' + H.fmt(used) + ' 公斤后，把余下的每 0.4 公斤装成一小袋，最多可装成多少小袋？还余面粉多少公斤？',
        bags + ' 小袋，余 ' + H.fmt(left) + ' 公斤',
        [(bags + 1) + ' 小袋，余 0 公斤', bags + ' 小袋，余 ' + H.fmt(H.rd(left * 10, 1)) + ' 公斤', Math.floor(total / pack) + ' 小袋，余 ' + H.fmt(left) + ' 公斤'],
        '先减已用：' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' 公斤；再除：' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' 袋余 ' + H.fmt(left) + ' 公斤。',
        { mode: 'word', trap: '先减后除＋小数余数还原' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, '把 ' + p + '% 化为小数：', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        '去掉「%」并把小数点向左移两位：' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, '把小数 ' + d + ' 化为百分数：', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        '把小数点向右移两位并加上「%」：' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, '把分数 ' + pair[0] + '/' + pair[1] + ' 化为百分数：', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, '把 ' + p + '% 化为分数（答案必须约分至最简）：', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100，分子分母同除最大公因数 ' + H.gcd(p, 100) + '，约分至最简得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, '把分数 ' + n + '/8 化为百分数：', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        '紧记 1/8 = 12.5%，故 ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, '把带分数 ' + w + ' 又 ' + pair[0] + '/' + pair[1] + ' 化为百分数：', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        '整数部分 ' + w + ' = ' + (w * 100) + '%，加上 ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%，合共 ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, '把小数 ' + d + ' 化为百分数：', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '%（小数点向右移两位）。', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, '把 ' + p + '% 化为小数：', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        '把小数点向左移两位：' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, '一个由 100 个相同小方格组成的百格图中，有 ' + shaded + ' 格涂上颜色。空白部分占整个图形的百分之几？',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        '审清题目问「空白部分」：100 − ' + shaded + ' = ' + (100 - shaded) + ' 格，即占 ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, '把整数 ' + k + ' 化为百分数是：', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%，因此 ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, '计算：' + a + '% ＋ ' + b + '% ＝ ？', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        '同为百分数可直接把数字相加：' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, '计算：1 − ' + p + '% ＝ ？（答案以百分数表示）', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        '先把 1 化为 100%，100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, '把个位百分数「' + p + '%」化为小数是多少？', ans,
        ['0.' + p, '0.00' + p, String(p)],
        '高频失分陷阱：' + p + '% = ' + p + '/100 = 0.0' + p + '，切勿只移一位误写成 0.' + p + '（0.' + p + ' 是 ' + (p * 10) + '%）。',
        { mode: 'mc', trap: '个位百分数小数点移位补 0' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, '把 ' + p + '% 化为小数：', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        '小数点向左移两位：' + p + '% = ' + ans + '（切勿误作 ' + H.fmt(p / 10, 2) + '）。',
        { mode: 'fill', trap: '小于 1% 化小数连补两个 0' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 又 1/3%'], [2, 3, '66 又 2/3%'], [1, 6, '16 又 2/3%'], [5, 6, '83 又 1/3%'], [1, 7, '14 又 2/7%']]);
      return H.mkQ(2, '把分数 ' + pair[0] + '/' + pair[1] + ' 化为百分数（以带分数表示并约分至最简）：', pair[2],
        ['33%', '66%', '16 又 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + '（分数部分必须约分至最简）。',
        { mode: 'fill', trap: '除不尽分数化带分数百分数并约分至最简' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: '全部化作百分数：60% < 62% < 62.5%（5/8）' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: '全部化作百分数：30.8% < 35%（7/20）< 38%' },
        { arr: ['1.08', '1 又 1/5', '115%'], sorted: '1.08 < 115% < 1 又 1/5', w1: '1.08 < 1 又 1/5 < 115%', w2: '115% < 1.08 < 1 又 1/5', w3: '1 又 1/5 < 115% < 1.08', note: '全部化作百分数：108% < 115% < 120%（1 又 1/5）' }
      ]);
      return H.mkQ(2, '把「' + pack.arr.join('、') + '」由小至大排列（全对才给分）：', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + '，再按原本写法顺序排好。',
        { mode: 'mc', trap: '分数小数百分数混合排序（全对才给分）' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, '把 ' + pair[0] + '% 化为最简分数：', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000，分子分母约简至最简得 ' + pair[1] + '。',
        { mode: 'fill', trap: '小数百分数扩分后约分至最简' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 又 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, '下列哪一个数与「' + pack.q + '」【不相等】？', pack.neq, pack.eq,
        '审题留意【不相等】！' + pack.eq.join('、') + ' 均等于 ' + pack.q + '，唯独 ' + pack.neq + ' 不相等。',
        { mode: 'mc', trap: '否定字眼「不相等」审题陷阱' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, '下列哪一个百分数的值介乎 ' + lo[0] + ' 与 ' + hi + ' 之间？', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        '把两端同化为百分数比较：' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + '，唯有 ' + ans + ' 落在区间内。',
        { mode: 'mc', trap: '区间夹击估算' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, '计算：' + w + ' 又 ' + H.frac(p, 100) + ' ＋ ' + addDec + ' − 50% ＝ ？（答案以百分数表示）',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        '全部化作百分数计算：' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: '分数、小数、百分数三合一混合计算' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + '共有队员 ' + tot + ' 人，其中高年级占 ' + pct + '%，高年级队员有多少人？',
        H.fmt(ans) + ' 人', [H.fmt(tot - ans) + ' 人', H.fmt(ans + 10) + ' 人', H.fmt(H.rd(tot / pct, 1)) + ' 人'],
        '部分 ＝ 总数 × 百分率 ＝ ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' 人。', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, '六年级某班共有 ' + tot + ' 名学生，今天有 ' + part + ' 人参加早会朗诵，参加早会朗诵的学生占全班的百分之几？',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        '百分率 ＝ (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + '有一本 ' + tot + ' 页的故事书，已阅读了全书的 ' + used + '%，还未阅读的有多少页？',
        H.fmt(ans) + ' 页', [H.fmt(tot - ans) + ' 页', (100 - used) + ' 页', H.fmt(ans + 20) + ' 页'],
        '未阅页数 ＝ ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' 页。', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, '图书馆上月借出图书 ' + orig + ' 本，本月借出量比上月增加了 ' + inc + '%，本月借出图书多少本？',
        H.fmt(ans) + ' 本', [H.fmt(orig + inc) + ' 本', H.fmt(H.rd(orig * inc / 100, 1)) + ' 本', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' 本'],
        '新值 ＝ 原值 × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' 本。', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, '学校今月用电量比上月的 ' + orig + ' 度减少了 ' + dec + '%，今月用电量是多少度？',
        H.fmt(ans) + ' 度', [H.fmt(orig - dec) + ' 度', H.fmt(H.rd(orig * dec / 100, 1)) + ' 度', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' 度'],
        '今月用电量 ＝ ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' 度。', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, '一本杂志的售价由原来的 ' + orig + ' 元加价至 ' + now + ' 元，售价增加了百分之几？',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        '增加百分率 ＝ (新值 − 原值) ÷ 原值 × 100% ＝ (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '%（分母必定是原值！）。', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, '水库的存水量由 ' + orig + ' 万立方米下降至 ' + now + ' 万立方米，减少了百分之几？',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        '减少百分率 ＝ (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, '小六级共有 ' + tot + ' 名学生，今天有 ' + absent + ' 人请假缺席，今天的出席率是多少？',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        '先求出席人数：' + tot + ' − ' + absent + ' = ' + present + ' 人；出席率 ＝ ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, '书展摊位共有 ' + tot + ' 本书，故事书占 ' + p1 + '%，科普书占 ' + p2 + '%，这两类书合共有多少本？',
        ans + ' 本', [H.rd(tot * p1 / 100, 0) + ' 本', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' 本', (ans + 20) + ' 本'],
        '合共占 (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%，共 ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' 本。', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, '学校种植日共有 ' + tot + ' 盆植物，玫瑰占 ' + p1 + '%，太阳花占 ' + p2 + '%，玫瑰比太阳花多多少盆？',
        ans + ' 盆', [(p1 - p2) + ' 盆', H.rd(tot * (p1 + p2) / 100, 0) + ' 盆', (ans + 10) + ' 盆'],
        '相差 ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' 盆。', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + '集齐了 ' + part + ' 张贴纸，刚好是整套贴纸的 ' + pct + '%，整套贴纸共有多少张？',
        tot + ' 张', [H.rd(part * pct / 100, 1) + ' 张', (part + pct) + ' 张', (tot + 40) + ' 张'],
        '总数 ＝ 部分 ÷ 百分率 ＝ ' + part + ' ÷ ' + pct + '% = ' + tot + ' 张。', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, '合唱团共有 ' + tot + ' 人，男生占 ' + boysPct + '%，女生有多少人？',
        girls + ' 人', [(tot - girls) + ' 人', (100 - boysPct) + ' 人', (girls + 10) + ' 人'],
        '女生占 100% − ' + boysPct + '% = ' + (100 - boysPct) + '%，女生有 ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' 人。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + '有零用钱 ' + a + ' 元，比' + p[1] + '多 ' + pct + '%。' + p[1] + '有零用钱多少元？',
        b + ' 元', [H.fmt(a * (1 - pct / 100)) + ' 元', (a - pct) + ' 元', H.fmt(a * (1 + pct / 100)) + ' 元'],
        '名校必考逆向比较陷阱！基准量（100%）是' + p[1] + '，故 ' + p[0] + ' 是 (1 + ' + pct + '%)；求' + p[1] + '须用除法：' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' 元（切勿算 ' + a + ' × (1 − ' + pct + '%)！）。',
        { mode: 'mc', trap: '逆向比较：A 比 B 多 X%，求 B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, '某款运动鞋现售 ' + a + ' 元，比原价便宜了 ' + pct + '%，这款运动鞋的原价是多少元？',
        b + ' 元', [H.fmt(a * (1 + pct / 100)) + ' 元', (a + pct) + ' 元', H.fmt(a / (pct / 100)) + ' 元'],
        '现价是原价的 (1 − ' + pct + '%) = ' + (100 - pct) + '%；原价 ＝ ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' 元（切勿用现价直接乘 1 + ' + pct + '%）。',
        { mode: 'word', trap: '逆向比较：比原价少 X%，求原价' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + '原有 ' + tot + ' 元，第一天用去全部的 ' + p1 + '%，第二天用去【余下的】' + p2 + '%。第二天用去多少元？',
        H.fmt(day2) + ' 元', [H.fmt(wrong) + ' 元', H.fmt(rem1 - day2) + ' 元', H.fmt(tot - rem1 + day2) + ' 元'],
        '王牌陷阱「余下的 ' + p2 + '%」！第一天后余下 ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' 元，第二天用去 ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' 元（切勿直接用 ' + tot + ' × ' + p2 + '%）。',
        { mode: 'word', trap: '百分数「占余下的 X%」' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 又 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 又 1/3%', w1: '50%', w2: '25%', w3: '66 又 2/3%' }
      ]);
      return H.mkQ(2, '甲数比乙数多 ' + pack.up + '%，那么乙数比甲数少百分之几？', pack.down,
        [pack.w1, pack.w2, pack.w3],
        '设乙 = 100，则甲 = ' + (100 + pack.up) + '；乙比甲少 ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + '（分母已改为甲数，答案绝不是 ' + pack.up + '%！）。',
        { mode: 'mc', trap: '基准量对调陷阱' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, '派对桌上放了 ' + apples + ' 个苹果、' + oranges + ' 个橙和 ' + choc + ' 粒巧克力。苹果占全部【水果】的百分之几？',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        '多余资讯干扰：巧克力不是水果！水果总数 ＝ ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' 个，苹果占 ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: '多余资讯干扰（巧克力非水果）' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, '水果店运来 ' + dozens + ' 打鸡蛋，检查后发现有 ' + badPct + '% 破了，完好的鸡蛋有多少只？',
        good + ' 只', [(total - good) + ' 只', (dozens * 3) + ' 只', (good + 6) + ' 只'],
        '先化隐藏数量：' + dozens + ' 打 = ' + total + ' 只；完好占 1 − 25% = 75%，共 ' + total + ' × 75% = ' + good + ' 只。',
        { mode: 'fill', trap: '隐藏数量（打 = 12）＋ 问完好非破了' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, '一件原价 ' + orig + ' 元的运动鞋，先加价 ' + pct + '%，一个月后再按新价减价 ' + pct + '%。最终售价比原价便宜了多少元？',
        H.fmt(orig - finalP) + ' 元', ['0 元（与原价相同）', H.fmt(orig * pct / 100) + ' 元', H.fmt(orig - finalP + 10) + ' 元'],
        '加价后：' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' 元；再减价：× (1 − ' + pct + '%) = ' + finalP + ' 元，比原价便宜 ' + (orig - finalP) + ' 元（净跌 ' + diffPct + '%，绝非不变！）。',
        { mode: 'word', trap: '先增后减同百分率必降' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + '把一笔零用钱的 ' + p1 + '% 买书，又把余下的 ' + p2 + '% 买文具，最后还剩下 ' + left + ' 元。她原来有多少元？（必须列式计算）',
        tot + ' 元', [H.fmt(H.rd(left / 0.55, 1)) + ' 元', (left * 2) + ' 元', (tot + 50) + ' 元'],
        '剩余占全部的 (1 − 20%) × (1 − 25%) = 80% × 75% = 60%；原款 ＝ ' + left + ' ÷ 60% = ' + tot + ' 元（切勿误减成 1 − 20% − 25% = 55%）。',
        { mode: 'word', trap: '「占余下的 X%」逆推总数' });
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
      return H.mkQ(1, '一个' + H.pick(H.ITEMS_SPORT) + '标价 ' + mp + ' 元，现以' + disc[1] + '出售，折实售价是多少元？',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + '即按标价的 ' + (disc[2] * 100) + '% 出售：' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['八五折', 0.85], ['七五折', 0.75], ['九五折', 0.95], ['六五折', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + '举行大减价，原价 ' + mp + ' 元的货品一律' + disc[0] + '，现售多少元？',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%；售价 ＝ ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['八折', 0.8], ['七折', 0.7], ['八五折', 0.85], ['七五折', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, '一件原价 ' + mp + ' 元的外套现以' + disc[0] + '发售，顾客购买这件外套可节省多少元？',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        '节省金额 ＝ 标价 × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '八折'], [0.7, '七折'], [0.75, '七五折'], [0.85, '八五折'], [0.6, '六折']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, '一对原价 ' + mp + ' 元的运动鞋现减价至 ' + sp + ' 元出售，这对运动鞋是以几折出售？',
        pair[1], ['二折', '三折', pair[1] === '八折' ? '七五折' : '八折'],
        '折扣 ＝ 售价 ÷ 原价 × 100% ＝ ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%，即' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['八折', 0.8], ['九折', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, '每件' + item + '标价 ' + mp + ' 元，' + nm + '买了 ' + qty + ' 件并享' + disc[0] + '优惠，共须付多少元？',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        '总价 ＝ ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + '把 ' + p + ' 元存入银行，年利率为 ' + r + '%，存款 1 年后可获得利息多少元？',
        inter + ' 元', [(p + inter) + ' 元', (inter * 10) + ' 元', (inter / 2) + ' 元'],
        '单利息 ＝ 本金 × 年利率 × 年数 ＝ ' + p + ' × ' + r + '% × 1 = ' + inter + ' 元。', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + '把 ' + p + ' 元存入银行作 2 年定期存款，年利率 ' + r + '%，期满时可连本带利取回多少元？',
        (p + inter) + ' 元', [inter + ' 元', (p + inter / 2) + ' 元', (p + inter * 2) + ' 元'],
        '2 年利息 ＝ ' + p + ' × ' + r + '% × 2 = ' + inter + ' 元；本利和 ＝ ' + p + ' + ' + inter + ' = ' + (p + inter) + ' 元。', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, '玩具店以成本价 ' + cost + ' 元购入一盒模型，并以赚 ' + prof + '% 的价钱售出，售价是多少元？',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        '售价 ＝ 成本 × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, '店主以 ' + cost + ' 元购入一件货品，清货时蚀 ' + loss + '% 卖出，这件货品的售价是多少元？',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        '售价 ＝ ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + '一家在餐厅午膳，食物原价合共 ' + bill + ' 元，另须付「加一服务费」（10%），结账共须付多少元？',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        '加一服务费 ＝ ' + bill + ' × 10% = ' + (bill * 0.1) + ' 元；结账总额 ＝ ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + '买了一个标价 ' + mp + ' 元、现售七五折的书包，付 200 元纸币，应找回多少元？',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        '折实价 ＝ ' + mp + ' × 75% = ' + H.money(sp) + '；找回 ＝ 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: '买三送一', ans: '七五折', w: ['三折', '二五折', '六七折'], note: '付 3 件价钱得 4 件：3 ÷ 4 = 75% = 七五折' },
        { txt: '买四送一', ans: '八折', w: ['二折', '七五折', '八五折'], note: '付 4 件价钱得 5 件：4 ÷ 5 = 80% = 八折' },
        { txt: '买一送一', ans: '五折', w: ['一折', '九折', '七五折'], note: '付 1 件价钱得 2 件：1 ÷ 2 = 50% = 五折' }
      ]);
      return H.mkQ(1, '超级市场饮品「' + pack.txt + '」（每支同价），这项优惠相当于打几折？',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, '商场海报写著「全场 ' + offPct + '% OFF」。一件标价 ' + mp + ' 元的运动衫，折实售价是多少元？',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        '香港常见中英折扣陷阱！「' + offPct + '% OFF」是指减去 ' + offPct + '%（即付 ' + (100 - offPct) + '%），绝非乘 ' + offPct + '%！售价 ＝ ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: '中文「几折」与英文「% OFF」区别' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['八折', 0.8], ['七五折', 0.75], ['六折', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, '一个行李箱以' + disc[0] + '出售，折实售价是 ' + H.money(sp) + '。它的原价（标价）是多少元？',
        mp + ' 元', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' 元'],
        '原价 ＝ 折实价 ÷ 折扣 ＝ ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' 元。',
        { mode: 'fill', trap: '已知折实价逆求标价' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['八折', 0.8, 20], ['七五折', 0.75, 25], ['七折', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, '一本精装词典以' + disc[0] + '发售，比标价便宜了 ' + save + ' 元，这本词典的标价是多少元？',
        mp + ' 元', [H.fmt(H.rd(save / disc[1], 1)) + ' 元', (save * 2) + ' 元', (mp - save) + ' 元'],
        '审题关键：' + save + ' 元是「便宜的金额」，对应折扣减幅 (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%！标价 ＝ ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' 元。',
        { mode: 'word', trap: '已知节省金额反推原价' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, '一件标价 ' + mp + ' 元的羽绒外套先以八折发售，会员可再享额外九折（「折上折」）。会员最终须付多少元？',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        '叠加折扣陷阱：八折再九折是 × 80% × 90% = 72%（七二折），绝非七折（70%）！售价 ＝ ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: '叠加折扣「折上折」' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + '把 ' + p + ' 元存入银行，年利率为 ' + r + '%，存款「半年」后可得利息多少元？',
        inter + ' 元', [(inter * 2) + ' 元', (inter * 12) + ' 元', (p + inter) + ' 元'],
        '隐藏时间陷阱：「半年」= 0.5 年（6/12 年）！利息 ＝ ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' 元（切勿漏乘 0.5）。',
        { mode: 'fill', trap: '隐藏数量：半年 = 0.5 年' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, '同一款标价 400 元的书包在四间店有不同优惠，哪一间店的折实价【最便宜】？',
        '丙店：30% OFF',
        ['甲店：七五折', '乙店：20% OFF', '丁店：八折后再减 25 元'],
        '逐一计算：甲店 400×75%=300 元；乙店 400×80%=320 元；丙店 400×70%=280 元；丁店 400×80%−25=295 元；故丙店最便宜！',
        { mode: 'mc', trap: '四店折扣方式比较' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, '店主以成本 ' + cost + ' 元购入一款耳机，先按成本提高 50% 定出标价，其后再以八折出售。售出这款耳机最终赚了多少元？（或赚了百分之几？）',
        '赚了 ' + profit + ' 元（20%）',
        ['赚了 ' + (mp - cost) + ' 元（30%）', '蚀了 ' + profit + ' 元', '不赚不蚀（0 元）'],
        '步骤：(1) 标价 = ' + cost + ' × (1 + 50%) = ' + mp + ' 元；(2) 售价 = ' + mp + ' × 80% = ' + sp + ' 元；(3) 盈利 = ' + sp + ' − ' + cost + ' = ' + profit + ' 元（20%）。',
        { mode: 'word', trap: '成本→标价→折扣→净盈利' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, '餐厅食物原价 ' + bill + ' 元，会员享食物八折优惠，但「加一服务费」须按【原价】计算。结账总额是多少元？',
        total + ' 元', [(discSp * 1.1) + ' 元', (bill * 0.9) + ' 元', (discSp + 10) + ' 元'],
        '香港地道审题陷阱：服务费按原价计算！食物折实价 = ' + bill + ' × 80% = ' + discSp + ' 元，加一服务费 = ' + bill + ' × 10% = ' + svc + ' 元，总额 = ' + total + ' 元。',
        { mode: 'word', trap: '加一服务费按原价计' });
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
        '先消加减：' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '；再消乘除：x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, '解方程：' + a + 'x − ' + b + ' ＝ ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        '两边加 ' + b + ' 得 ' + a + 'x = ' + (c + b) + '，再同除 ' + a + ' 得 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, '解方程：x/' + a + ' ＋ ' + b + ' ＝ ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        '先减 ' + b + ' 得 x/' + a + ' = ' + q + '，再乘 ' + a + ' 得 x = ' + x + '。', { mode: 'fill' });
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
        '先把整个括号看成一组，两边同除 ' + a + ' 得 x + ' + b + ' = ' + (x + b) + '，故 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, '解方程：' + a + '(x − ' + b + ') ＝ ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        '两边同除 ' + a + ' 得 x − ' + b + ' = ' + (x - b) + '，再加 ' + b + ' 得 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, '解方程：' + a + 'x ＋ ' + b + 'x ＝ ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        '先合并同类项：(' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + '，故 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, '解方程：' + a + 'x − ' + b + 'x ＝ ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        '先合并：' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, '解方程：' + num + '/' + den + ' x ＝ ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        '两边同乘倒数 ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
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
      return H.mkQ(1, nm + '买了 ' + qty + ' 件相同的' + item + '和一个售 ' + extra + ' 元的笔袋，共付 ' + tot + ' 元。每件' + item + '售多少元？（必须列方程作答）',
        unit + ' 元', [Math.round((tot + extra) / qty) + ' 元', (unit + 2) + ' 元', (tot - extra) + ' 元'],
        '设每件' + item + '售 x 元：' + qty + 'x + ' + extra + ' = ' + tot + '，解得 x = ' + unit + '。答：每件售 ' + unit + ' 元。', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, '一个长方形花圃的周长是 ' + P + ' 米，长是 ' + L + ' 米，它的阔是多少米？（必须列方程作答）',
        W + ' 米', [(P - L) + ' 米', (P / 2 + L) + ' 米', (W + 2) + ' 米'],
        '设阔是 y 米：2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, '若 ' + a + 'x − ' + b + ' ＝ ' + c + '，那么「x ＋ ' + askAdd + '」的值是多少？',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        '审题陷阱！先解出 x = ' + x + '，但题目问的是 x + ' + askAdd + '，不要算出 x 就停手！答案 ＝ ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: '解出 x 后须代回求代数式的值' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, '解方程：' + c + ' − ' + a + 'k ＝ ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        '未知数在减号后切勿把 ' + c + ' 与 ' + b + ' 相加！' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + '，故 k = ' + x + '。',
        { mode: 'fill', trap: '未知数位于减数位置' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + '有 ' + a + ' 张贴纸，比' + p[1] + '的 ' + m + ' 倍少 ' + less + ' 张。' + p[1] + '有多少张贴纸？（必须列方程作答）',
        b + ' 张', [Math.round((a - less) / m) + ' 张', (a * m - less) + ' 张', (b + 4) + ' 张'],
        '设' + p[1] + '有 x 张：' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + '（切勿见「少」就减！）。',
        { mode: 'word', trap: '逆向比较：比 B 的 N 倍少 X，求 B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + '和 ' + friends + ' 位朋友一起点了相同的午市套餐，使用 ' + disc + ' 元优惠券后合共付款 ' + paid + ' 元。每份套餐原价多少元？（必须列方程作答）',
        each + ' 元', [Math.round((paid + disc) / friends) + ' 元', Math.round((paid - disc) / people) + ' 元', (each + 5) + ' 元'],
        '隐藏人数陷阱：「' + nm + '和 ' + friends + ' 位朋友」共有 ' + people + ' 人！设每份原价 x 元：' + people + 'x − ' + disc + ' = ' + paid + '，解得 x = ' + each + '。',
        { mode: 'word', trap: '隐藏数量：主角和 N 位朋友共 N+1 人' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, '一个梯形的面积是 ' + area + ' cm²，下底是 ' + b + ' cm，高是 ' + h + ' cm，它的上底是多少 cm？（必须列方程作答）',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        '设上底为 y cm：(y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + '，先乘 2 得 (y + ' + b + ') × ' + h + ' = ' + (area * 2) + '，解得 y = ' + a + ' cm。',
        { mode: 'word', trap: '梯形公式逆推忘乘 2' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + '和' + p[1] + '合共有 ' + tot + ' 粒弹珠，' + p[0] + '的数量是' + p[1] + '的 ' + m + ' 倍。' + p[0] + '有多少粒弹珠？',
        (m * b) + ' 粒', [b + ' 粒', Math.round(tot / m) + ' 粒', (m * b - b) + ' 粒'],
        '设' + p[1] + '有 x 粒，则' + p[0] + '有 ' + m + 'x 粒；x + ' + m + 'x = ' + tot + ' 得 x = ' + b + '。注意题目问【' + p[0] + '】，故为 ' + m + ' × ' + b + ' = ' + (m * b) + ' 粒！',
        { mode: 'mc', trap: '和倍方程＋问较大者非 x' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, '解方程：x/2 ＋ x/3 ＝ ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        '通分合并：3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: '异分母分数方程通分合并' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, '三个连续双数（偶数）之和是 ' + tot + '，其中【最大】的一个双数是多少？（必须列方程作答）',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        '设最小双数为 x，其余两数为 (x + 2) 及 (x + 4)：x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '；最大数为 ' + (mid + 2) + '。',
        { mode: 'word', trap: '连续双数相差 2 且问最大数' });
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
      return H.mkQ(1, '如图所示，长方体水箱长 ' + L + ' cm、阔 ' + W + ' cm，原来水深 ' + h1 + ' cm。放入一块石头完全浸没后，水位升至 ' + h2 + ' cm，石头的体积是多少 cm³？',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        '石头体积 ＝ 水箱底面积 × 水位上升高度 ＝ ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, '石头') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, '长方体水箱长 ' + L + ' cm、阔 ' + W + ' cm，放入 ' + n + ' 粒大小相同的玻璃弹珠（全部浸没）后，水深由 ' + h1 + ' cm 上升至 ' + h2 + ' cm。平均每粒弹珠的体积是多少 cm³？',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        '先求 ' + n + ' 粒总体积：' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³；再除以 ' + n + ' 得每粒 ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + '粒珠') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, '量杯内原有水 ' + v1 + ' mL，放入一个铁球完全浸没后，水面刻度升至 ' + v2 + ' mL，这个铁球的体积是多少 cm³？',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³，铁球体积 ＝ ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, '把 ' + L + ' 升（L）化为立方厘米（cm³）：', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 升 = 1000 毫升 = 1000 cm³，故 ' + L + ' 升 = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, '一个鱼缸的容量是 ' + cm3 + ' cm³，即相等于多少升（L）？', L + ' 升',
        [H.fmt(cm3 / 100, 1) + ' 升', H.fmt(cm3 / 10, 1) + ' 升', cm3 + ' 升'],
        cm3 + ' ÷ 1000 = ' + L + ' 升。', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, '一个长方体水箱的内部尺寸为长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + Hh + ' cm，它最多可装水多少升？',
        capL + ' 升', [(L * W * Hh) + ' 升', H.fmt((L * W * Hh) / 100, 1) + ' 升', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' 升'],
        '容量 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' 升。', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, '长方体水缸长 ' + L + ' cm、阔 ' + W + ' cm，内有一块完全浸没的珊瑚，此时水深 ' + h2 + ' cm。取出珊瑚后水深降至 ' + h1 + ' cm，珊瑚体积是多少 cm³？',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        '下降水的体积即珊瑚体积：' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, '长 ' + L + ' cm、阔 ' + W + ' cm 的长方体水箱内注有适量的水，放入体积为 ' + vol + ' cm³ 的金属块（完全浸没且水无溢出）后，水位上升了多少 cm？',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        '上升高度 ＝ 物体体积 ÷ 底面积 ＝ ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, '一个【注满水】的溢水杯，放入一个实心木偶（完全浸没）后，溢出的水刚好倒满 ' + overflow + ' mL 的量杯。这个木偶的体积是多少 cm³？',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        '满水箱时，溢出的水体积 ＝ 浸没物体体积 ＝ ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, '把 ' + Ltr + ' 升清水倒入一个长 ' + L + ' cm、阔 ' + W + ' cm 的空长方体鱼缸内，缸内水深是多少 cm？',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' 升 = ' + (L * W * h) + ' cm³；水深 ＝ ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, '一个内部边长是 ' + s + ' cm 的正方体胶箱，最多可盛载多少升水？',
        capL + ' 升', [(s * s * s) + ' 升', (s * 3) + ' 升', (capL * 10) + ' 升'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' 升。', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, '使用「排水法」准确量度一块不规则石头的体积时，以下哪项条件【必须】符合？',
        '石头必须完全浸没在水中',
        ['石头必须浮在水面', '水箱必须先完全注满至水箱边缘', '水箱必须是正方体', ],
        '若物体只有一半浸入水中，排开的水只等于浸入部分的体积，无法测出整体积；因此必须完全浸没。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, '一个【无盖】厚木箱用厚 ' + th + ' cm 的木板制成，从外面量度得长 ' + outL + ' cm、阔 ' + outW + ' cm、高 ' + outH + ' cm。它的容量是多少 cm³？',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        '超级名校陷阱！「无盖」代表只有箱底有木板，顶部没有木板：内长 = ' + outL + ' − 2×' + th + ' = 20 cm，内阔 = ' + outW + ' − 2×' + th + ' = 15 cm，内高只减 1 倍厚度 = ' + outH + ' − ' + th + ' = 10 cm！容量 = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: '无盖厚木箱（高只减 1 倍厚度）' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, '一个长方体纸盒内部尺寸是长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + Hh + ' cm，最多可放进多少个边长 ' + s + ' cm 的正方体积木？',
        ans + ' 个', [wrong + ' 个', (ans + 4) + ' 个', (ans * 2) + ' 个'],
        '必考「逐边取整」陷阱！不可把体积直接相除（会误得 ' + wrong + ' 个），必须逐边看能排几个：长 11÷3=3个、阔 7÷3=2个、高 8÷3=2层，最多放 3 × 2 × 2 = ' + ans + ' 个。',
        { mode: 'mc', trap: '装正方体积木逐边取整' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, '长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + boxH + ' cm 的长方体水箱内原有水深 ' + h1 + ' cm。放入一块大石完全浸没后，水箱注满并溢出 ' + overflow + ' mL 水。大石的体积是多少 cm³？',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        '满溢两段合算陷阱：大石体积 ＝ 先填满剩余空间 + 溢出水量 ＝ ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³！',
        { mode: 'word', trap: '未满水箱放入物体致溢出' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, '长方体水箱内部「长 0.5 米」、「阔 20 厘米」，放入模型完全浸没后水位上升了「' + (dhCm * 10) + ' 毫米」，模型的体积是多少 cm³？',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        '先全部统一为厘米：0.5 米 = 50 cm，' + (dhCm * 10) + ' 毫米 = ' + dhCm + ' cm；体积 ＝ 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: '米、厘米、毫米三单位混用' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, '长 ' + L + ' cm、阔 ' + W + ' cm 的鱼缸原来水深 ' + h1 + ' cm，放入体积 ' + vol + ' cm³ 的装饰石（完全浸没且无水溢出）后，现在水深【上升至】多少 cm？',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        '审题陷阱：「上升了」是 ' + dh + ' cm，但题目问「上升至」现在水深 ＝ ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm！',
        { mode: 'mc', trap: '「上升了」vs「上升至」关键字陷阱' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, '底面积 100 cm² 的水箱原水深 ' + h0 + ' cm。先放入大球后水深升至 ' + h1 + ' cm；再放入小球（两球均浸没）后水深升至 ' + h2 + ' cm。小球的体积是多少 cm³？',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        '小球只令水位由 ' + h1 + ' cm 升至 ' + h2 + ' cm，故小球体积 ＝ 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³（切勿减原水深 ' + h0 + ' cm）。',
        { mode: 'fill', trap: '先后放入两物体只计第二次水位差' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, '在注满水的溢水箱中，放入 1 个大铁球和 2 个小铁球会溢出 ' + w1 + ' mL 水；若放入 1 个大铁球和 5 个小铁球则会溢出 ' + w2 + ' mL 水。每个大铁球的体积是多少 cm³？',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        '两次相差 3 个小铁球：(' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³；大铁球 ＝ ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: '排水法消元反推大小球体积' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, '甲水箱长 ' + L1 + ' cm、阔 ' + W1 + ' cm，内有水深 ' + h1 + ' cm。现把甲箱的水全部倒入长 ' + L2 + ' cm、阔 ' + W2 + ' cm 的空乙水箱内，乙水箱的水深是多少 cm？',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        '水的体积不变：' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³；乙水箱水深 ＝ ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: '转移容器水体积不变' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, '如图所示，圆的直径是 ' + d + ' cm，求这个圆的圆周。（取 π = 3.14）',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        '圆周 ＝ π × 直径 ＝ 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, '如图所示，圆的半径是 ' + r + ' cm，求这个圆的圆周。（取 π = 3.14）',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        '先由半径求直径：' + r + ' × 2 = ' + (2 * r) + ' cm；圆周 ＝ 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, '一个圆形碟子的直径是 ' + d + ' cm，它的圆周是多少 cm？（取 π = 22/7）',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        '直径是 7 的倍数，用 π = 22/7 约分最准确：' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, '一个圆形花坛的半径是 ' + r + ' 米，围绕花坛边缘建一圈铁丝网，铁丝网长多少米？（取 π = 22/7）',
        c + ' 米', [(c / 2) + ' 米', (r * 2) + ' 米', (c + 22) + ' 米'],
        '圆周 ＝ 2 × ' + r + ' × 22/7 = ' + c + ' 米。', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, '一个圆的圆周是 ' + H.fmt(c) + ' cm，它的直径是多少 cm？（取 π = 3.14）',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        '直径 ＝ 圆周 ÷ π ＝ ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, '一条长 ' + c + ' cm 的铁线刚好围成一个圆形，这个圆形的半径是多少 cm？（取 π = 22/7）',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        '直径 ＝ ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm；半径 ＝ ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, '一辆自行车车轮的直径是 ' + d + ' cm，车轮向前滚动了 ' + turns + ' 圈，共前进了多少米？（取 π = ' + piLbl + '）',
        H.fmt(distM) + ' 米', [H.fmt(H.rd(distM * 100, 1)) + ' 米', H.fmt(H.rd(distM / 2, 2)) + ' 米', H.fmt(H.rd(distM * 2, 2)) + ' 米'],
        '1 圈距离 = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' 圈 = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' 米（切记化作米！）。',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, '关于圆的性质，下列哪一项描述是【正确】的？',
        '同一个圆内，直径是半径的 2 倍，且圆有无数条对称轴',
        ['圆周率 π 的准确值刚好等于 3.14', '大圆的圆周率比小圆的圆周率大', '圆只有 4 条对称轴'],
        '不论圆的大小，圆周率 π 均为固定无限不循环小数（约 3.14159…），3.14 只是近似值；圆有无数条对称轴。', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, '大圆直径是 ' + d1 + ' cm，小圆直径是 ' + d2 + ' cm，大圆的圆周比小圆长多少 cm？（取 π = 22/7）',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        '圆周差 ＝ (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, '挂钟的分针长 ' + r + ' cm，经过 1 小时，分针的针尖走过了多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        '分针长即半径 ' + r + ' cm，1 小时刚好转 1 整圈：2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, '把一个圆的半径扩大为原来的 ' + k + ' 倍，它的圆周会扩大为原来的多少倍？',
        k + ' 倍', [(k * k) + ' 倍', (k * 2) + ' 倍', '不变'],
        '因为 C = 2πr，圆周与半径成正比，半径放大 ' + k + ' 倍，圆周同样放大 ' + k + ' 倍（面积才是 ' + (k * k) + ' 倍！）。', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, '用一条长 ' + H.fmt(rope) + ' cm 的麻绳刚好绕圆形树干 ' + wraps + ' 圈，树干横切面的直径是多少 cm？（取 π = 3.14）',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        '先求 1 圈圆周：' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm；直径 ＝ ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + '用一条长 ' + total + ' cm 的绳子绕圆柱形罐子 ' + wraps + ' 圈后，还余下 ' + extra + ' cm。罐子底面的直径是多少 cm？（取 π = 22/7）',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        '先扣除余下的 ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm；直径 ＝ ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: '先减余绳再除以圈数' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, '从一张长 ' + L + ' cm、阔 ' + W + ' cm 的长方形手工纸剪出一个【最大】的圆，这个圆的圆周是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        '最大圆的直径受限于长方形较短的一边（阔 ' + W + ' cm，绝非长 ' + L + ' cm）！圆周 ＝ ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: '长方形内剪最大圆（直径 = 阔）' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, '滚轮（trundle wheel）的半径是 ' + r + ' cm，沿直线跑道滚过了 ' + H.fmt(distM) + ' 米，滚轮共转动了多少圈？（取 π = 22/7）',
        turns + ' 圈', [(turns * 2) + ' 圈', H.fmt(turns / 100) + ' 圈', (turns + 10) + ' 圈'],
        '1 圈圆周 ＝ 2 × 35 × 22/7 = 220 cm = 2.2 米；圈数 ＝ ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' 圈（双陷阱：给半径＋米/厘米换算）。',
        { mode: 'word', trap: '半径×2＋米与厘米单位混用' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, '大钟的分针长 ' + r + ' cm，由下午 2 时 00 分走到 2 时 ' + mins + ' 分，分针针尖移动了多少 cm？（取 π = 22/7）',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        '经过 ' + mins + ' 分钟即 ' + H.frac(mins, 60) + ' 圈；距离 ＝ 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: '钟面分钟比例转圈数' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, '一条刚好围成边长 ' + side + ' cm 正方形的铁线，拉直后重新围成一个圆形，这个圆形的直径是多少 cm？（取 π = 22/7）',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        '铁线总长不变 ＝ ' + side + ' × 4 = ' + c + ' cm；圆直径 ＝ ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: '正方形变圆形周长不变' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, '如图所示，一个圆刚好内接在边长 ' + s + ' cm 的正方形内，求这个圆的圆周。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        '内接圆直径等于正方形边长 ' + s + ' cm（不是半径！），圆周 ＝ ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: '正方形边长 = 内接圆直径' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, '用一条绳子紧紧捆绑 2 个横切面直径同为 ' + d + ' cm 的圆柱体饮品罐一圈（不计打结长度），最少需要绳子多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        '左右两端各半圆合起来刚好是 1 个圆周（' + H.fmt(H.rd(d * pi, 2)) + ' cm），上下两条直段各长 1 条直径（2 × ' + d + ' = ' + (2 * d) + ' cm），合共 ' + H.fmt(ans) + ' cm！',
        { mode: 'word', trap: '捆绑两圆罐 = 1 圆周 + 2 直径' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, '圆形运动场有内、外两条相距 ' + gap + ' 米的同心圆跑道（内圈半径 20 米）。跑完一圈后，外圈比内圈长多少米？（取 π = 3.14）',
        H.fmt(diff) + ' 米', [H.fmt(H.rd(3.14 * gap, 2)) + ' 米', gap + ' 米', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' 米'],
        '外圈半径比内圈多 ' + gap + ' 米，周长差 ＝ 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' 米（与内圈半径 20 米无关！）。',
        { mode: 'word', trap: '同心圆周长差 = 2π × 阔度' });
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
      return H.mkQ(1, '一个半圆的直径是 ' + d + ' cm，求这个半圆的【弧长】（不计直径，取 π = ' + piLbl + '）：',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        '注意题目只问「弧长」：半圆弧长 ＝ ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, '如图所示，求这个直径为 ' + d + ' cm 的半圆的【周长】。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        '半圆周长 ＝ 半圆弧长 ＋ 直径 ＝ ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '如图所示，半圆的半径是 ' + r + ' cm，求这个半圆的周长。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        '半圆周长 ＝ πr + 2r ＝ ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm（切记加回两条半径即直径！）。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '如图所示，求这个半径为 ' + r + ' cm 的四分一圆的周长。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '四分一圆周长 ＝ 1/4 圆周 ＋ 两条半径 ＝ ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, '如图所示，运动场跑道由中间长方形和左右两个半圆组成。直道长 ' + straight + ' 米，阔（半圆直径）' + d + ' 米，跑道一圈全长多少米？（取 π = 22/7）',
        ans + ' 米', [(c + straight) + ' 米', (c + 2 * straight + 2 * d) + ' 米', (2 * (straight + d)) + ' 米'],
        '左右两半圆拼成 1 个完整圆周（' + d + ' × 22/7 = ' + c + ' 米），加上上下两条直道（' + straight + ' × 2 = ' + (2 * straight) + ' 米），合共 ' + ans + ' 米（切勿加回虚线直径！）。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, '米') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '一个圆形薄饼（半径 ' + r + ' cm）被切走了 1/4，余下 3/4 块薄饼的周长是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '周长 ＝ 3/4 圆周 ＋ 切口的两条半径 ＝ ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, '一个圆心角为 60°、半径为 ' + r + ' cm 的扇形，它的弧长是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 个圆；弧长 ＝ 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '一个圆心角为 120°、半径为 ' + r + ' cm 的扇形，它的【周长】是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 圆周 ＝ ' + H.fmt(arc) + ' cm，加回两条半径 ' + (2 * r) + ' cm，周长 ＝ ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, '一扇拱门由下方宽 ' + d + ' cm、高 ' + sideH + ' cm 的长方形，加上顶部直径 ' + d + ' cm 的半圆组成。求整扇拱门的外周长。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        '外周长包含：半圆弧长（' + H.fmt(arc) + '）＋ 左右两直边（' + (2 * sideH) + '）＋ 底边（' + d + '）＝ ' + H.fmt(ans) + ' cm（中间接缝不可重复计入）。', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, '农夫靠著一面直墙用篱笆围出一个直径 ' + d + ' 米的半圆形菜园（靠墙的一边不需篱笆），需要篱笆多少米？（取 π = 22/7）',
        ans + ' 米', [(ans + d) + ' 米', (ans * 2) + ' 米', (ans + d / 2) + ' 米'],
        '直径已靠墙，只需围半圆弧长：' + d + ' × 22/7 ÷ 2 = ' + ans + ' 米。', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, '把两段直径同为 ' + d + ' cm 的半圆弧首尾相接成一条「S 形」曲线，这条曲线全长多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        '两个相同的半圆弧合起来刚好等于 1 个完整圆周：' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, '把一个直径 ' + d + ' cm 的圆形纸卡沿直径剪成两个半圆，这两个半圆的周长总和比原来圆周【增加了】多少 cm？',
        (d * 2) + ' cm', [d + ' cm', '0 cm（周长总和不变）', (d / 2) + ' cm'],
        '剪开一刀会多出「两条直径」的切口边，故周长总和增加 2 × ' + d + ' = ' + (d * 2) + ' cm！', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, '一块半圆形木板的半径是 ' + r + ' cm，它的周长是多少 cm？（取 π = 22/7）',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        '小六头号失分陷阱！半圆周长必须加回「直径（2r = ' + (2 * r) + ' cm）」：' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm（只加 1 条半径或忘加直径均全题失分）。',
        { mode: 'mc', trap: '半圆周长须加回直径（2r）' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, '一个半圆的周长是 ' + H.fmt(p) + ' cm，求这个半圆的半径。（取 π = ' + piLbl + '）',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        '半圆周长 ＝ (π + 2) × r；r ＝ ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm（切勿直接除以 π！）。',
        { mode: 'word', trap: '已知半圆周长反求半径（÷(π+2)）' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + '围绕一个直道长 90 米、两端半圆直径 70 米的标准跑道跑了 ' + laps + ' 圈，她共跑了多少【公里】？（取 π = 22/7）',
        totalKm + ' 公里', [(400 * laps) + ' 公里', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' 公里', H.fmt((400 * laps) / 100, 1) + ' 公里'],
        '1 圈 ＝ 70 × 22/7 + 90 × 2 = 220 + 180 = 400 米；' + laps + ' 圈 ＝ ' + (400 * laps) + ' 米 ＝ ' + totalKm + ' 公里（小心米化公里 ÷ 1000！）。',
        { mode: 'word', trap: '跑道多圈＋米化公里单位陷阱' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, '一个图案由上方 1 个直径 ' + D + ' cm 的大半圆弧，及下方 2 个直径各 ' + (D / 2) + ' cm 的小半圆弧围成（没有直线边）。这个图案的周长是多少 cm？（取 π = 22/7）',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        '大半圆弧 ＝ ' + (ans / 2) + ' cm；两个小半圆弧合起来刚好等于 1 个直径 ' + (D / 2) + ' cm 的圆周 ＝ ' + (ans / 2) + ' cm；总周长 ＝ ' + ans + ' cm！',
        { mode: 'mc', trap: '大半圆弧 ＋ 两小半圆弧（无直径边）' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, '从一个【直径】为 ' + d + ' cm 的圆形薄饼中切出一个圆心角 90° 的扇形，这块扇形的周长是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        '审题给的是直径 ' + d + ' cm（半径 ' + r + ' cm）：弧长 ＝ ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm，加上两条半径（共 ' + d + ' cm）＝ ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: '给直径求 90° 扇形周长' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, '计算一个由长方形和左右两个半圆组成的标准跑道【外周长】时，以下哪条算式正确？（设直道长 L，半圆直径 D）',
        'π × D ＋ 2 × L',
        ['π × D ＋ 2 × L ＋ 2 × D', 'π × D ＋ L', '2 × π × D ＋ 2 × L'],
        '跑道内部的两条直径在图形里面，不属于外周长，因此只需计「1 个完整圆周（πD）＋ 2 条直道（2L）」。',
        { mode: 'mc', trap: '外周长不可重复计入内部接缝' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, '一个「四分一圆环」形状的纸扇面，大圆半径是 14 cm，小圆半径是 7 cm，求这个纸扇面的周长。（取 π = 22/7）',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        '外弧长 ＝ 2×14×22/7÷4 = 22 cm；内弧长 ＝ 2×7×22/7÷4 = 11 cm；左右两条直边各长 (14 − 7) = 7 cm，合共 22 + 11 + 7×2 = ' + ans + ' cm！',
        { mode: 'word', trap: '扇形圆环周长 = 外弧 + 内弧 + 2×环阔' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, '以一个边长 ' + s + ' cm 的正方形的四条边为直径，分别向外画出 4 个半圆，组成一朵四叶花图案。求这朵四叶花的【外周长】。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        '外周长全由 4 个半圆弧组成（＝ 2 个完整圆周），正方形的四条边在内部不计！周长 ＝ 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: '四叶花外周长 = 2 个圆周（不计内部正方形）' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, '如图所示，圆的半径是 ' + r + ' cm，求这个圆的面积。（取 π = 3.14）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        '圆面积 ＝ π × 半径 × 半径 ＝ 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²（切勿写成 cm）。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, '如图所示，圆的直径是 ' + d + ' cm，求这个圆的面积。（取 π = 3.14）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        '先求半径：' + d + ' ÷ 2 = ' + r + ' cm；面积 ＝ 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, '一个圆形水池的半径是 ' + r + ' 米，它的水面面积是多少 m²？（取 π = 22/7）',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        '面积 ＝ 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, '如图所示，半圆的半径是 ' + r + ' cm，求这个半圆的面积。（取 π = ' + piLbl + '）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        '半圆面积 ＝ ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm²（面积不需加直径！）。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, '如图所示，求这个半径 ' + r + ' cm 的四分一圆的面积。（取 π = ' + piLbl + '）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        '四分一圆面积 ＝ ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, '如图所示，一个同心圆环的大圆半径是 ' + R + ' cm，小圆半径是 ' + r + ' cm，求涂色圆环的面积。（取 π = ' + piLbl + '）',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        '圆环面积 ＝ π × (R² − r²) ＝ ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm²（切勿误算 π × (R − r)² = ' + H.fmt(wrongDiffSq) + '！）。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, '把一个半径 ' + r + ' cm 的圆平均分成很多个相等小扇形，拼成一个近似长方形。这个近似长方形的「长」和「阔」分别接近甚么？',
        '长 ＝ 圆周的一半（πr），阔 ＝ 半径（r）',
        ['长 ＝ 整个圆周（2πr），阔 ＝ 半径（r）', '长 ＝ 直径（2r），阔 ＝ 半径（r）', '长 ＝ 圆周的一半（πr），阔 ＝ 直径（2r）'],
        '拼成长方形后，上下两边各由一半圆弧组成，故长 = πr，阔 = r，由此推导出圆面积 = πr × r = πr²。', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, '一个圆形花圃的圆周是 ' + H.fmt(c) + ' 米，它的面积是多少 m²？（取 π = ' + piLbl + '）',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        '步骤：(1) 半径 ＝ ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' 米；(2) 面积 ＝ ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, '如图所示，正方形边长是 ' + s + ' cm，内接一个最大的圆。求灰色阴影部分的面积。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        '阴影面积 ＝ 正方形面积 − 圆面积 ＝ ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, '求一个半径 ' + r + ' cm、圆心角 ' + deg + '° 的扇形面积。（取 π = 3.14）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        '扇形面积 ＝ 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, '如图所示，运动场由中间长 ' + L + ' 米、阔 ' + d + ' 米的长方形和左右两个半圆组成，求整个运动场的面积。（取 π = 22/7）',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        '两端半圆拼成 1 个半径 7 米的圆（154 m²）＋ 中间长方形（' + L + ' × 14 = ' + (L * d) + ' m²）＝ ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, '米') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, '一只羊被一条长 ' + rope + ' 米的绳子绑在平坦大草地中央的木桩上，这只羊最多能吃到多大面积的青草？（取 π = ' + piLbl + '）',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        '绳长 ' + rope + ' 米即圆的半径：面积 ＝ ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, '若一个圆的直径扩大为原来的 ' + k + ' 倍，它的【面积】会扩大为原来的多少倍？',
        (k * k) + ' 倍', [k + ' 倍', (k * 2) + ' 倍', (k * k * k) + ' 倍'],
        '面积与半径（直径）的平方成正比！扩大 ' + k + ' 倍时，面积扩大 ' + k + ' × ' + k + ' = ' + (k * k) + ' 倍（切勿与圆周混淆误选 ' + k + ' 倍）。',
        { mode: 'mc', trap: '面积随半径平方变化（k² 倍）' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, '一个半径 ' + r + ' 米的圆形水池四周铺了一条阔 ' + road + ' 米的圆环小路，这条小路的面积是多少 m²？（取 π = ' + piLbl + '）',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        '先求外圆半径 R ＝ ' + r + ' + ' + road + ' = ' + R + ' 米；小路面积 ＝ ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: '圆环外半径 = 内半径 + 路阔' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, '计算半径为 ' + r + ' cm 的圆面积时，' + H.pick(H.NAMES) + '错算成「3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + '」。正确答案比她多出多少 cm²？（取 π = 3.14）',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        '正确圆面积 ＝ 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm²，比误算的圆周多出 ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: '区分 r²（面积）与 2r（圆周）' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, '把一个圆等分并拼成近似长方形后，发现这个近似长方形的周长比原来圆周【多了 ' + (2 * r) + ' cm】。原来这个圆的面积是多少 cm²？（取 π = 3.14）',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        '拼成长方形后多出的两条阔正好是「2 条半径」！故 r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm，圆面积 ＝ 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: '拼长方形多出周长 = 2r 反推面积' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, '在一个直径 ' + d + ' cm 的圆形内，画一个【最大】的正方形（对角线即直径），圆内正方形以外的余下部分面积是多少 cm²？（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        '圆面积 ＝ ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²；内接正方形可拆成两个底 ' + d + '、高 ' + r + ' 的三角形，面积 ＝ ' + d + ' × ' + r + ' = ' + sqArea + ' cm²；余下 ＝ ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: '圆内最大正方形面积 = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, '用三条长度完全相同的铁线，分别围成一个圆形、一个正方形和一个长方形，哪一个图形的面积【最大】？',
        '圆形', ['正方形', '长方形', '三个图形面积一样大'],
        '等周长定理：周长相同时，边数越多的正多边形面积越大，圆形面积最大（圆 > 正方形 > 长方形）。',
        { mode: 'mc', trap: '等周长比面积（圆最大）' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, '在一个边长 ' + r + ' cm 的正方形内，分别以对角两个顶点为圆心、' + r + ' cm 为半径各画一个四分一圆，两者重叠成一片「榄核形（叶片）」阴影。求叶片阴影面积。（取 π = ' + piLbl + '）',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        '呈分试经典重叠面积！重叠叶片 ＝ 2 个四分一圆面积 − 正方形面积 ＝ 半圆面积 − 正方形面积 ＝ ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: '重叠图形叶片面积（半圆 − 正方形）' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, '一个正方形的面积是 ' + sq + ' cm²，若以这个正方形的边长作为半径画一个圆，这个圆的面积是多少 cm²？（取 π = 3.14）',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        '高阶整体代换思维：正方形面积 ＝ 边长 × 边长 ＝ r² ＝ ' + sq + ' cm²！无须求 r，直接代入圆面积 ＝ πr² ＝ 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²！',
        { mode: 'mc', trap: '整体代换 r² 求圆面积' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, '一辆巴士在高速公路行驶了 ' + d + ' 公里，用了 ' + t + ' 小时，巴士的平均速率是多少 km/h？',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        '速率 ＝ 距离 ÷ 时间 ＝ ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + '以 ' + v + ' m/s 的速率在田径场跑步，跑了 ' + t + ' 秒，共跑了多少米？',
        d + ' 米', [(d + v) + ' 米', H.fmt(H.rd(t / v, 1)) + ' 米', (v + t) + ' 米'],
        '距离 ＝ 速率 × 时间 ＝ ' + v + ' × ' + t + ' = ' + d + ' 米。', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, '一艘渡轮以 ' + v + ' km/h 的速率航行 ' + H.fmt(d) + ' 公里，需要多少小时？',
        H.fmt(t) + ' 小时', [H.fmt(t + 1) + ' 小时', H.fmt(d * v) + ' 小时', H.fmt(H.rd(t / 2, 2)) + ' 小时'],
        '时间 ＝ 距离 ÷ 速率 ＝ ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' 小时。', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, '如图所示为' + H.pick(H.NAMES) + '踩自行车的行程图，他在中途【休息（静止）】了多少分钟？',
        restMin + ' 分钟', [Math.round(t1 * 60) + ' 分钟', Math.round(t3 * 60) + ' 分钟', '0 分钟'],
        '行程图中水平线段代表距离不变（静止休息）：由 ' + t1 + ' 小时至 ' + t2 + ' 小时，共 ' + H.fmt(t2 - t1) + ' 小时 ＝ ' + restMin + ' 分钟。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, '小时', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, '根据下方行程图，求首 ' + t1 + ' 小时的平均速率是多少 km/h？',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        '首 ' + t1 + ' 小时走了 ' + d1 + ' km，速率 ＝ ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, '小时', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, '把速率 ' + ms + ' m/s 换算为 km/h：', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 小时 = 3600 秒、1 公里 = 1000 米：' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, '一列港铁列车以 ' + kmh + ' km/h 的速率行驶，即每秒行驶多少米（m/s）？',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, '私家车以 ' + v + ' km/h 的速率行驶了 ' + mins + ' 分钟，共行驶了多少公里？',
        d + ' 公里', [(v * mins) + ' 公里', (d * 2) + ' 公里', (v / mins) + ' 公里'],
        '先把 ' + mins + ' 分钟化为小时：' + mins + '/60 = ' + H.frac(mins, 60) + ' 小时；距离 ＝ ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' 公里。', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, '甲、乙两车分别从相距 ' + d + ' 公里的两镇同时出发相向而行，甲车速率 ' + v1 + ' km/h，乙车速率 ' + v2 + ' km/h，经过多少小时两车相遇？',
        t + ' 小时', [(t + 1) + ' 小时', H.fmt(H.rd(d / v1, 1)) + ' 小时', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' 小时'],
        '相遇时间 ＝ 总距离 ÷ 速率之和 ＝ ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' 小时。', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, '货车与私家车同时从同一车站同向出发，私家车速率 ' + v1 + ' km/h，货车速率 ' + v2 + ' km/h，' + t + ' 小时后两车相距多少公里？',
        gap + ' 公里', [((v1 + v2) * t) + ' 公里', (v1 - v2) + ' 公里', (gap + 10) + ' 公里'],
        '同向相距 ＝ (速率差) × 时间 ＝ (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' 公里。', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, '四位同学参加 100 米短跑决赛，成绩如下，哪一位同学的速率【最快】？',
        '志豪：14.8 秒',
        ['小明：15.4 秒', '家朗：16.1 秒', '乐轩：15.05 秒'],
        '距离相同时，所用时间越短代表速率越快！14.8 秒最短，故志豪最快。', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, '旅游巴于上午 9 时 15 分从学校出发，上午 10 时 45 分到达目的地，全程共行驶 ' + d + ' 公里，平均速率是多少 km/h？',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        '行车时间 ＝ 10:45 − 9:15 = 1 小时 30 分钟 = 1.5 小时（切勿误作 1.3 小时！）；速率 ＝ ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, '一辆汽车由甲地驶往相距 ' + pack.d + ' 公里的乙地，去程速率是 ' + pack.v1 + ' km/h，回程沿原路以 ' + pack.v2 + ' km/h 返回甲地。全程往返的平均速率是多少 km/h？',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        '全港小六必考陷阱！平均速率 ＝ 总距离 ÷ 总时间，绝不可直接把 (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '！总距离 = ' + (pack.d * 2) + ' km，总时间 = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' 小时，平均速率 = ' + pack.ans + ' km/h！',
        { mode: 'mc', trap: '往返平均速率 = 总距离 ÷ 总时间' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + '从家步行往相距 ' + d + ' 米的' + H.pick(H.PLACES) + '取书后随即沿原路回家，【来回】共用 ' + tMin + ' 分钟，平均每分钟步行多少米？',
        ans + ' 米/分钟', [(ans / 2) + ' 米/分钟', (d * 2) + ' 米/分钟', (ans + 20) + ' 米/分钟'],
        '隐藏数量「来回」＝ 2 程！总距离 ＝ ' + d + ' × 2 = ' + (d * 2) + ' 米；速率 ＝ ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' 米/分钟。',
        { mode: 'fill', trap: '隐藏数量：来回距离 × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, '根据下方行程图（中途曾休息 1 小时），求【整个行程（由出发至到达）】的平均速率是多少 km/h？',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        '全程平均速率的分母必须包含休息时间！总距离 24 km ÷ 总用时 3 小时 ＝ 8 km/h（若扣走休息时间会误得 12 km/h）。',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, '小时', 'km'), trap: '全程平均速率须计入休息时间' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, '一辆私家车以 ' + v + ' km/h 的速率行驶了 1 小时 15 分钟，共行驶了多少公里？',
        H.fmt(d) + ' 公里', [H.fmt(H.rd(v * 1.15, 1)) + ' 公里', (v + 15) + ' 公里', H.fmt(v * 1.5) + ' 公里'],
        '时间 60 进制陷阱！1 小时 15 分钟 ＝ 1 又 15/60 ＝ 1.25 小时（绝非 1.15 小时！）；距离 ＝ ' + v + ' × 1.25 = ' + H.fmt(d) + ' 公里。',
        { mode: 'fill', trap: '1 小时 15 分 = 1.25 小时（非 1.15）' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, '猎豹奔跑速率是 25 m/s，快艇航行速率是 72 km/h，哪一者的速率较快？相差多少 km/h？',
        '猎豹较快，快 18 km/h',
        ['快艇较快，快 47 km/h', '两者一样快', '猎豹较快，快 10 km/h'],
        '先统一为 km/h：猎豹 ＝ 25 × 3.6 = 90 km/h，快艇 ＝ 72 km/h，故猎豹较快 90 − 72 = 18 km/h。',
        { mode: 'mc', trap: 'km/h 与 m/s 单位混用比较' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, '货车以 40 km/h 先出发 ' + H.fmt(leadH) + ' 小时后，私家车以 60 km/h 从同一地点沿同路追赶，私家车需要多少小时才追上货车？',
        H.fmt(catchT) + ' 小时', [H.fmt(H.rd(gap / vFast, 1)) + ' 小时', H.fmt(catchT + leadH) + ' 小时', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' 小时'],
        '货车先走了 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km；每小时拉近 (60 − 40) = 20 km；追及时间 ＝ ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' 小时。',
        { mode: 'word', trap: '追及问题 = 领先距离 ÷ 速率差' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, '一列长 ' + train + ' 米的火车以 ' + v + ' m/s 的速率完全驶过一条长 ' + bridge + ' 米的大桥（由车头上桥至车尾离桥），共需多少秒？',
        t + ' 秒', [(bridge / v) + ' 秒', ((bridge - train) / v) + ' 秒', (t + 5) + ' 秒'],
        '火车过桥经典题：完全通过须走「桥长 ＋ 车长」＝ ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' 米；时间 ＝ ÷ ' + v + ' = ' + t + ' 秒。',
        { mode: 'word', trap: '火车过桥距离 = 桥长 + 车长' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, '甲、乙两城相距 300 公里，两车同时从两城出发相向而行，2.5 小时后相遇。已知甲车平均速率是 ' + v1 + ' km/h，乙车的平均速率是多少 km/h？',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        '两车速率之和 ＝ 300 ÷ 2.5 = 120 km/h；乙车速率 ＝ 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: '相遇问题逆求自行车速率' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, '下列哪一个角属于「反角」（reflex angle）？',
        ref + '°', ['90°', '135°', '180°'],
        '反角是大于 180° 而小于 360° 的角；180° 是平角、135° 是钝角、90° 是直角。', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, '如图所示，两条射线之间的较小角是 ' + deg + '°，求外侧反角 a 的度数：',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        '周角 ＝ 360°，反角 a ＝ 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, '如图所示，直线上两个相邻角分别是 ' + deg + '° 和 a，求角 a 的度数：',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        '直线上的邻角之和为平角 180°：a ＝ 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, '如图所示，三条射线交于一点，已知其中两个角为 ' + d1 + '° 和 ' + d2 + '°，求角 a 的度数：',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        '同顶点各角之和 ＝ 360°（周角）：a ＝ 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, '一个直角被一条射线分成两个角，其中一个是 ' + d + '°，另一个角是多少度？',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        '直角 ＝ 90°，另一个角 ＝ 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, '下午 ' + hr + ' 时正，钟面上时针与分针所夹的【较小角】是多少度？',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        '钟面每大格 ＝ 360° ÷ 12 = 30°，' + hr + ' 时正夹 ' + Math.min(hr, 12 - hr) + ' 格 ＝ ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, '把下列各角由小至大排列（全对才给分）：平角、反角、钝角、直角',
        '直角 < 钝角 < 平角 < 反角',
        ['直角 < 平角 < 钝角 < 反角', '钝角 < 直角 < 平角 < 反角', '直角 < 钝角 < 反角 < 平角'],
        '直角 = 90° < 钝角 (90°–180°) < 平角 = 180° < 反角 (180°–360°)。', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, '一个三角形的其中两个内角分别是 ' + a + '° 和 ' + b + '°，第三个内角是多少度？',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        '三角形内角和 ＝ 180°：180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, '一个等腰三角形的顶角是 ' + top + '°，它的每个底角是多少度？',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        '两个底角相等：(180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, '一个四边形的其中三个内角分别是 ' + a + '°、' + b + '° 和 ' + c + '°，第四个内角是多少度？',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        '四边形内角和 ＝ 360°：360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? '平角（180°）' : (k === 3 ? '270°（反角）' : '周角（360°）');
      return H.mkQ(1, k + ' 个直角合起来等于多少度？', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        '每个直角 90°，' + k + ' × 90° = ' + (k * 90) + '°（' + nm + '）。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: '北方', deg: 135, dir: '顺时针', ans: '东南方', w: ['东北方', '西南方', '东方'] },
        { from: '东方', deg: 225, dir: '顺时针', ans: '西北方', w: ['西南方', '东北方', '西方'] },
        { from: '南方', deg: 135, dir: '逆时针', ans: '东北方', w: ['西北方', '东南方', '东方'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + '原本面向' + pack.from + '，' + pack.dir + '转了 ' + pack.deg + '°（' + (pack.deg / 45) + ' 个八分之一周角）后，现在面向哪个方向？',
        pack.ans, pack.w, '每转 45° 移 1 个八方向格，转 ' + pack.deg + '° 即移 ' + (pack.deg / 45) + ' 格至' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + '用量角器量度一个明显大于直角的【钝角】，却错读了另一圈刻度而写下「' + wrong + '°」。这个角的正确度数应是多少？',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        '量角器内外圈互补（和为 180°）！既然图形是钝角，正确读数 ＝ 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: '量角器内外圈刻度互补误读' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, '把角的一条边对准量角器内圈的 ' + s + '° 刻度，另一条边指向内圈的 ' + e + '° 刻度，这个角是多少度？',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        '没有对准 0° 时不可直接读 ' + e + '°！角的度数 ＝ ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: '量角器非零起点须相减' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, '上午 ' + hr + ' 时正，时针与分针所夹的【反角】是多少度？',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        '审题看清【反角】（>180°）！较小角 ＝ ' + hr + ' × 30° = ' + small + '°，反角 ＝ 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: '钟面求「反角」而非较小角' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, '用普通半圆量角器量度一个反角时，先量得其内侧较小角为 ' + small + '°，那么该反角是多少度？',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        '正确量反角方法：360° − 较小角 ＝ 360° − ' + small + '° = ' + (360 - small) + '°（切勿误加 180°！）。',
        { mode: 'fill', trap: '反角 = 360° − 较小角（非 180° + 较小角）' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3 时 30 分', ans: '75°', w: ['90°', '60°', '105°'], note: '3:30 时分针指 6 (180°)，时针在 3 与 4 正中间 (105°)，夹角 = 180° − 105° = 75°（绝非 90°！）' },
        { t: '2 时 30 分', ans: '105°', w: ['120°', '90°', '115°'], note: '2:30 时分针指 6 (180°)，时针在 2 与 3 正中间 (75°)，夹角 = 180° − 75° = 105°' },
        { t: '1 时 30 分', ans: '135°', w: ['150°', '120°', '145°'], note: '1:30 时分针指 6 (180°)，时针在 1 与 2 正中间 (45°)，夹角 = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, '钟面显示「' + pack.t + '」时，时针与分针之间的较小夹角是多少度？',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: '钟面半时时针已移动 15°' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, '直线上三个相邻角分别是 a、2a 和 ' + extra + '°，求角「2a」的度数：',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + '° = 180° 得 a = ' + a + '°；注意题目问 2a ＝ ' + (2 * a) + '°！',
        { mode: 'fill', trap: '平角方程＋问 2a 非 a' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, '两条直线相交于一点，形成四个角。已知其中一个锐角是 ' + a + '°，那么其相邻钝角与对顶角分别是多少度？',
        '相邻钝角 ' + (180 - a) + '°，对顶角 ' + a + '°',
        ['相邻钝角 ' + a + '°，对顶角 ' + (180 - a) + '°', '相邻钝角 ' + (90 + a) + '°，对顶角 ' + a + '°', '两者皆为 ' + (180 - a) + '°'],
        '两直线相交：对顶角相等（' + a + '°），相邻两角在同一直线上互补（180° − ' + a + '° = ' + (180 - a) + '°）。',
        { mode: 'mc', trap: '对顶角与邻补角综合' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, '把一张长方形纸条沿折线向上对折，折线与底边形成 ' + fold + '° 角，由于折叠处两层角完全相等，求余下未覆盖的平角部分是多少度？',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        '对折使底边形成两个相同的 ' + fold + '° 角，余下角 ＝ 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: '纸张折叠隐藏等角（减 2 倍角）' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, '关于「图形密铺」（Tessellation）的定义，以下哪项最准确？',
        '用图形铺满平面时，图形之间没有空隙，也没有重叠',
        ['图形之间可以有少量空隙，只要排列整齐', '图形必须全部是正方形', '图形可以互相重叠覆盖'],
        '密铺两大基本条件：无缝隙（不留空位）且不重叠。', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['正五边形', '正七边形', '正八边形', '正十边形']);
      return H.mkQ(1, '下列哪一种正多边形【不能】单独密铺平面？',
        bad, ['等边三角形', '正方形', '正六边形'],
        '只有内角能整除 360° 的正多边形（等边三角形 60°、正方形 90°、正六边形 120°）才能单独密铺！', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, '用相同的多边形进行密铺时，在每个公共顶点处汇聚的所有内角之和必须等于多少度？',
        '360°', ['180°', '270°', '90°'],
        '公共顶点处要无缝、不重叠地围满一圈，内角总和必须刚好等于一个周角 360°。', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, '等边三角形每个内角是 60°，用它密铺平面时，每个公共顶点会汇聚多少个等边三角形？',
        '6 个', ['3 个', '4 个', '5 个'],
        '360° ÷ 60° = 6 个。', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, '蜜蜂蜂巢由正六边形密铺而成，正六边形每个内角是 120°，每个顶点由多少个正六边形拼合？',
        '3 个', ['4 个', '6 个', '5 个'],
        '360° ÷ 120° = 3 个（3 × 120° = 360°）。', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, '下列关于三角形密铺的说法，哪一项正确？',
        '任何形状的三角形（包括不等边三角形）都可以单独密铺',
        ['只有等边三角形可以单独密铺', '只有直角三角形和等边三角形可以密铺', '钝角三角形不能单独密铺'],
        '两个相同的任意三角形倒转拼合即成一个平行四边形，而平行四边形必可密铺，故「任何三角形」皆可密铺（内角和 180°×2 = 360°）！', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, '下列四种图形中，哪一种【不能】单独密铺平面？',
        '圆形', ['不规则凸四边形', '梯形', '平行四边形'],
        '任何四边形（内角和 360°）均可把四个不同角拼于一点密铺；圆形边缘是曲线，相切必留空隙，无法密铺。', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, '正五边形每个内角是 108°。把 3 个正五边形拼在同一个顶点，会留下一道多少度的空隙？',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°，与周角 360° 相差 360° − 324° = 36°（放第 4 个又会超逾 360° 重叠），故无法单独密铺！', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, '把 2 个正方形（每个角 90°）和若干个等边三角形（每个角 60°）拼在同一个顶点进行组合密铺，该顶点需要多少个等边三角形？',
        '3 个', ['2 个', '4 个', '1 个'],
        '2 × 90° = 180°，余下 360° − 180° = 180°，180° ÷ 60° = 3 个等边三角形。', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, '正八边形每个内角是 135°。在商场地砖的组合密铺中，每个顶点有 2 个正八边形和 1 个正多边形，该正多边形是甚么形状？',
        '正方形（内角 90°）', ['等边三角形（内角 60°）', '正五边形（内角 108°）', '正六边形（内角 120°）'],
        '360° − 2 × 135° = 360° − 270° = 90°，90° 对应正方形！', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, '在一个组合密铺的顶点处，已经放了 2 个正六边形（每个内角 120°），还需放入多少个等边三角形（每个内角 60°）才能填满 360°？',
        '2 个', ['1 个', '3 个', '4 个'],
        '360° − 2 × 120° = 120°，120° ÷ 60° = 2 个等边三角形。', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, '从一个正方形的左边剪下一块弯曲图案，【平移】贴到它的右边形成新图形。这个新图形能否单独密铺平面？',
        '可以，因为左右凹凸边刚好互相吻合无缝拼合',
        ['不可以，因为它不再是正多边形', '不可以，因为曲线绝对不能密铺', '只能与三角形一起组合密铺'],
        '透过平移割补法制成的图形，面积与拼合周期完全保留，左右凹凸完全互补，可以单独密铺（艾雪镶嵌艺术原理）。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, '老师派给同学四组地砖：甲（菱形）、乙（直角梯形）、丙（不等边三角形）、丁（正五边形）。以上共有【多少组】可以单独密铺平面？',
        '3 组（甲、乙、丙）', ['1 组（只有甲）', '2 组（甲、乙）', '4 组（全部皆可）'],
        '任何三角形及任何四边形（包括菱形、梯形）均可单独密铺！只有正五边形（108° 不能整除 360°）不可，故共 3 组。',
        { mode: 'mc', trap: '任意三角形与四边形皆可密铺' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, '正十二边形每个内角为 150°。若把 2 个正十二边形拼在同一顶点，再补上 1 个正多边形刚好密铺，这个正多边形是？',
        '等边三角形（60°）', ['正方形（90°）', '正六边形（120°）', '无法密铺'],
        '360° − 2 × 150° = 60°，刚好放 1 个等边三角形！',
        { mode: 'mc', trap: '150° × 2 + 60° = 360° 组合密铺' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, '以下哪一句关于密铺的判断是【错误】的？',
        '只有边长全部相等的正多边形才能单独密铺平面',
        ['正六边形与等边三角形可以组合密铺', '把长方形对角线剪开得到的直角三角形可以密铺', '圆形无法在平面上无缝密铺'],
        '审题找【错误】选项！长方形、平行四边形、任意梯形与任意三角形都不是正多边形，但全部都能单独密铺！',
        { mode: 'mc', trap: '否定审题「哪项错误」' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, '走廊长 ' + (L / 100) + ' 米、阔 ' + (W / 100) + ' 米，用边长 ' + s + ' cm 的正方形地砖密铺整个地面，共需地砖多少块？',
        cnt + ' 块', [((L * W) / s) + ' 块', (cnt / 10) + ' 块', (cnt * 10) + ' 块'],
        '先化米为厘米：长 ' + L + ' cm ÷ 30 = ' + (L / s) + ' 块，阔 ' + W + ' cm ÷ 30 = ' + (W / s) + ' 块，共 ' + cnt + ' 块（小心米/厘米单位混用！）。',
        { mode: 'word', trap: '密铺地砖＋米与厘米单位换算' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, '某款彩色地砖在每个顶点由 1 个正六边形（120°）、2 个正方形（各 90°）和 1 个未知正多边形无缝拼成，这个未知正多边形的每个内角是多少度？',
        '60°（等边三角形）', ['90°（正方形）', '120°（正六边形）', '45°'],
        '360° − 120° − 90° × 2 = 60°，是等边三角形！',
        { mode: 'fill', trap: '三形组合密铺反推内角' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, '平行四边形的内角分别为 ' + a + '° 和 ' + b + '°。用它密铺时，每个顶点刚好由 2 个 ' + a + '° 角和多少个 ' + b + '° 角组成？',
        '2 个', ['1 个', '3 个', '4 个'],
        '2 × ' + a + '° + 2 × ' + b + '° = 2 × 180° = 360°，故需 2 个 ' + b + '° 角。',
        { mode: 'fill', trap: '平行四边形邻角互补拼 360°' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, '下列哪一组正多边形在单一顶点【无法】刚好拼成 360° 密铺？',
        '2 个正五边形（108°）＋ 1 个正八边形（135°）',
        ['1 个正六边形（120°）＋ 4 个等边三角形（60°）', '2 个正八边形（135°）＋ 1 个正方形（90°）', '2 个正十二边形（150°）＋ 1 个等边三角形（60°）'],
        '逐项验算内角和：2×108° + 135° = 351° ≠ 360°（差 9° 有空隙），其余三项均刚好等于 360°！',
        { mode: 'mc', trap: '多组正多边形内角和 360° 验证' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, '一块长 120 cm、阔 90 cm 的壁报板，用直角边分别为 30 cm 和 15 cm 的全等直角三角形彩纸无缝密铺，共需多少张三角形彩纸？',
        cnt + ' 张', [(cnt / 2) + ' 张', (cnt * 2) + ' 张', '24 张'],
        '2 张直角三角形拼成 1 个 30 cm × 15 cm 的长方形（450 cm²）；总面积 10800 ÷ 225 = ' + cnt + ' 张。',
        { mode: 'word', trap: '直角三角形两两拼矩形密铺计数' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, '把一个圆柱体【平行于底面】横切一刀，切出来的截面是甚么形状？',
        '与底面大小相同的圆形', ['长方形', '椭圆形', '三角形'],
        '柱体平行底面横切时，截面形状与大小必定与底面完全相同（圆形）。', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, '把一个圆柱体【垂直于底面】直切一刀，所得的截面是甚么形状？',
        '长方形（或正方形）', ['圆形', '三角形', '梯形'],
        '垂直于圆柱底面直切，截面是一组对边相等、四角成直角的长方形（若高与弦长相等则为正方形）。', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['三角柱', '三角形'], ['五角柱', '五边形'], ['六角柱', '六边形']]);
      return H.mkQ(1, '把一个' + p[0] + '平行于底面横切，所得截面的形状与大小是？',
        '与底面大小相同的' + p[1], ['比底面小的' + p[1], '长方形', '圆形'],
        '角柱上下粗细一致，平行底面横切必得与底面全等的' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['圆锥体', '圆形'], ['四角锥', '四边形'], ['三角锥', '三角形']]);
      return H.mkQ(1, '把一个' + p[0] + '平行于底面横切，所得截面是甚么形状？大小与底面比较如何？',
        '形状与底面相同的' + p[1] + '，但面积比底面小',
        ['与底面大小完全相同的' + p[1], '比底面大的' + p[1], '长方形'],
        '锥体向上收窄，平行底面横切形状相同，但越接近顶点截面越小！', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, '无论从任何角度平直切开一个实心球体，所得截面必定是甚么形状？',
        '圆形', ['椭圆形', '半圆形', '三角形'],
        '球体任何平直截面均为圆形，其中经过球心的截面面积最大。', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, '如图所示为一个圆柱体的展开图，侧面展开后长方形的「长」等于圆柱底面的甚么？',
        '底面的圆周', ['底面的直径', '底面的半径', '圆柱的高'],
        '卷起侧面长方形时，长方形的长刚好包围底面圆形一圈，故等于底面圆周（πd）。',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, '如图所示，圆柱底面直径 ' + d + ' cm，高 ' + h + ' cm。把侧面沿高剪开摊平，这个长方形的长是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        '侧面长方形的长 ＝ 底面圆周 ＝ ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, '一个圆柱形汽水罐底面直径 ' + d + ' cm、高 ' + h + ' cm，侧面贴满一圈商标纸（不重叠），商标纸的面积是多少 cm²？（取 π = ' + piLbl + '）',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        '侧面积 ＝ 底面圆周 × 高 ＝ ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, '把一个直立圆锥体从顶点垂直向下切至底面圆心，所得的截面是甚么图形？',
        '等腰三角形', ['圆形', '长方形', '梯形'],
        '经过顶点垂直纵切圆锥，左右两斜边等长，底边为直径，必得等腰三角形。', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, '一个圆柱体底面直径是 ' + d + ' cm，它的侧面展开后刚好是一个【正方形】，这个圆柱体的高是多少 cm？（取 π = ' + piLbl + '）',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        '侧面展开为正方形即「高 ＝ 底面圆周」＝ ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, '把一个圆锥体剪开摊平后，它的展开图由哪两个平面图形组成？',
        '1 个扇形和 1 个圆形', ['1 个三角形和 1 个圆形', '1 个长方形和 2 个圆形', '2 个扇形'],
        '圆锥的曲面侧面展开是扇形，底面是圆形。', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, '把下列哪一个立体图形平行于底面横切在不同高度，每次得到的截面都【大小完全一样】？',
        '六角柱', ['四角锥', '圆锥体', '球体'],
        '所有柱体（角柱、圆柱）上下均匀，平行底面切任何高度皆全等；锥体与球体则会改变大小。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, '把一条圆柱形火腿【斜切】一刀（不平行于底面，亦未切到上下底），切出来的截面是甚么形状？',
        '椭圆形', ['圆形', '长方形', '梯形'],
        '高频辨析陷阱：平行底面切圆柱才得圆形，斜切圆柱必得椭圆形！',
        { mode: 'mc', trap: '斜切圆柱得椭圆形（非圆形）' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, '用一刀平直切开一个正方体，【不可能】切出下列哪一种截面形状？',
        '圆形（或七边形）', ['等边三角形', '长方形', '六边形'],
        '正方体只有 6 个平面，一刀最多同时切过 6 个面（最多六边形），且全为直边，绝对切不出圆形或七边形！',
        { mode: 'mc', trap: '正方体截面边数上限为 6 且必为直边' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, '要用一张长方形卡纸和两个圆片拼成一个圆柱体（无重叠无空隙），若圆片直径是 10 cm，长方形卡纸的边长应选哪一张？（取 π = 3.14）',
        '长 31.4 cm × 阔 15 cm',
        ['长 10 cm × 阔 15 cm', '长 20 cm × 阔 10 cm', '长 78.5 cm × 阔 10 cm'],
        '长方形必须有一边刚好等于圆周 10 × 3.14 = 31.4 cm（78.5 是面积陷阱，10 是直径陷阱！）。',
        { mode: 'mc', trap: '圆柱展开图验证：长 = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, '把一条长 ' + L + ' cm、阔 ' + w + ' cm、高 ' + h + ' cm 的长方体木条，垂直于长度方向横锯成 2 段，总表面积【增加了】多少 cm²？',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        '每锯一刀会多出「2 个新截面」！截面面积 = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm²，增加 2 × ' + (w * h) + ' = ' + inc + ' cm²（长 ' + L + ' cm 是多余干扰资讯）。',
        { mode: 'fill', trap: '切一刀增加 2 个截面面积' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, '把一条底面半径 7 cm 的圆柱形原木横锯成【3 段】小圆柱，总表面积比原来增加了多少 cm²？（取 π = 22/7）',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        '双陷阱！锯成 3 段需要锯「2 刀」，每刀多 2 个圆面，共多出 4 个底面：4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²！',
        { mode: 'word', trap: '锯成 3 段 = 2 刀 = 增加 4 个截面' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, '一个圆柱形蛋糕的底面半径是 10 cm、高 12 cm。如果垂直于底面经过圆心直切一刀，切面（长方形）的面积是多少 cm²？',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        '审题陷阱！经过圆心直切，长方形的阔是「直径」20 cm（不是半径 10 cm！），高 12 cm，截面面积 = 20 × 12 = 240 cm²！',
        { mode: 'fill', trap: '过圆心直切圆柱截面阔 = 直径（2r）' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, '如图所示，一个有盖圆柱形铁罐的底面直径是 14 cm、高 ' + h + ' cm，制作这个铁罐共需铁皮多少 cm²？（取 π = 22/7）',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        '侧面积 ＝ 14 × 22/7 × ' + h + ' = ' + side + ' cm²；上下两底 ＝ 2 × (22/7 × 7²) = 308 cm²；总表面积 ＝ ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: '圆柱总表面积 = 侧面积 + 2 底面积' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + '用卡纸制作一个【无盖】圆柱形笔筒，底面直径 10 cm、高 ' + h + ' cm，至少需要卡纸多少 cm²？（取 π = 3.14）',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '「无盖」只计 1 个底面！侧面积 ＝ 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm²，加 1 个底面 78.5 cm² ＝ ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: '无盖圆柱只加 1 个底面积' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, '正方形绕中心旋转一周（360°）过程中，与原图形重合多少次（即几折旋转对称）？',
        '4 折', ['2 折', '1 折', '8 折'],
        '正方形每旋转 90° 即与原图重合一次：360° ÷ 90° = 4 折旋转对称。', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, '一个长和阔不相等的长方形，共有多少条对称轴？是几折旋转对称图形？',
        '2 条对称轴，2 折旋转对称',
        ['4 条对称轴，4 折旋转对称', '2 条对称轴，4 折旋转对称', '4 条对称轴，2 折旋转对称'],
        '长方形（非正方形）对角线不是对称轴！只有 2 条对称轴，每转 180° 重合，属 2 折旋转对称。', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['等边三角形', 3], ['正五边形', 5], ['正六边形', 6], ['正八边形', 8]]);
      return H.mkQ(1, p[0] + '是几折旋转对称图形？它有多少条对称轴？',
        p[1] + ' 折旋转对称，' + p[1] + ' 条对称轴',
        [p[1] + ' 折旋转对称，' + (p[1] * 2) + ' 条对称轴', '2 折旋转对称，' + p[1] + ' 条对称轴', '1 折，' + p[1] + ' 条对称轴'],
        '正 n 边形必有 n 条对称轴，且为 n 折旋转对称（最小旋转角 = 360° ÷ n）。', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, '一个 ' + n + ' 折旋转对称图形，绕旋转中心最少顺时针旋转多少度便会首次与原图重合？',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        '最小重合角 ＝ 360° ÷ 折数 ＝ 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, '一朵风车图案绕中心每顺时针旋转 ' + ang + '° 就会与原本样子完全重合，它是几折旋转对称图形？',
        fold + ' 折', [(180 / ang) + ' 折', (fold * 2) + ' 折', ang + ' 折'],
        '折数 ＝ 360° ÷ ' + ang + '° = ' + fold + ' 折。', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, '关于一个四个角不是直角的「菱形」，它的对称性质是？',
        '2 条对称轴，2 折旋转对称',
        ['4 条对称轴，4 折旋转对称', '0 条对称轴，2 折旋转对称', '2 条对称轴，没有旋转对称'],
        '菱形的两条对角线即其 2 条对称轴，旋转 180° 后重合，故为 2 折旋转对称。', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, '下列哪一个大楷英文字母【同时】是轴对称图形和旋转对称图形？',
        good, ['A', 'M', 'S'],
        'A、M 只有轴对称；S 只有 2 折旋转对称；' + good + ' 同时具备轴对称及 2 折（O 为无数折）旋转对称。', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, '下列哪一个大楷英文字母【有旋转对称，但没有对称轴】？',
        good, ['H', 'T', 'B'],
        good + ' 旋转 180° 后与原字重合（2 折旋转对称），但无论怎样对折两边都不会完全重合（0 条对称轴）！', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, '关于「等腰梯形」的对称性质，下列哪项正确？',
        '有 1 条对称轴，不是旋转对称图形',
        ['有 2 条对称轴，2 折旋转对称', '没有对称轴，2 折旋转对称', '有 1 条对称轴，2 折旋转对称'],
        '等腰梯形沿上下底中点连线对折重合（1 条对称轴），但旋转 180° 会上下倒转，不属旋转对称。', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, '圆形有多少条对称轴？',
        '无数条', ['4 条', '2 条', '360 条'],
        '任何经过圆心的直线都是圆的对称轴，共有无数条。', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['等腰三角形（非等边）', '半圆', '等腰梯形', '正五角星切去一角']);
      return H.mkQ(1, '下列哪一个平面图形【不是】旋转对称图形？',
        bad, ['平行四边形', '正六边形', '长方形'],
        bad + ' 必须转足 360° 才首次与原图重合（只有 1 次），按定义不属于旋转对称图形。', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, '香港特别行政区区徽的洋紫荆图案由 5 片形状大小完全相同、顺时针排布的花瓣组成，它是几折旋转对称图形？有没有对称轴？',
        '5 折旋转对称，0 条对称轴',
        ['5 折旋转对称，5 条对称轴', '1 折，5 条对称轴', '10 折旋转对称，5 条对称轴'],
        '5 片同方向弯曲花瓣每转 72° 重合一次（5 折），因花瓣朝同一方向弯曲，对折无法重合（0 条对称轴）！', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, '一个四条边不等长、四角不是直角的普通「平行四边形」，它的对称轴数目和旋转对称折数分别是？',
        '0 条对称轴，2 折旋转对称',
        ['2 条对称轴，2 折旋转对称', '2 条对称轴，没有旋转对称', '0 条对称轴，没有旋转对称'],
        '全港最高失分几何陷阱！普通平行四边形「完全没有对称轴」（对折不能重合），但旋转 180° 后会重合（2 折旋转对称）！',
        { mode: 'mc', trap: '平行四边形：0 轴对称、2 折旋转对称' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + '说：「任何图形转一圈 360° 都会回到原位，所以所有图形都是旋转对称图形。」她的说法正确吗？',
        '不正确，旋转对称图形在转动一周内必须重合【至少 2 次】',
        ['正确，每个图形最少都是 1 折旋转对称', '不正确，必须有对称轴才算旋转对称', '正确，只要面积不变就是旋转对称'],
        '数学定义：图形绕固定点旋转一周（360°）内与原图重合【2 次或以上】才称为旋转对称图形。',
        { mode: 'mc', trap: '旋转对称定义：一周内重合 >= 2 次' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, '长 10 cm、阔 6 cm 的长方形沿著其中一条对角线对折，左右两部分能否完全重合？这条对角线是不是对称轴？',
        '不能完全重合，对角线【不是】长方形的对称轴',
        ['可以完全重合，因为两个三角形全等', '可以完全重合，长方形有 4 条对称轴', '不能重合，因为长方形没有对称轴'],
        '虽然对角线把长方形分成两个全等三角形，但对折时顶点会错开而不重合！只有正方形的对角线才是对称轴。',
        { mode: 'mc', trap: '长方形对角线非对称轴' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, '下列关于香港小学四边形分类与对称性的说法，哪一项是【正确】的？',
        '所有正方形都是特殊的长方形和菱形，也是 4 折旋转对称图形',
        ['所有平行四边形都没有对称轴', '所有等腰三角形都只有 1 条对称轴', '长方形不是平行四边形'],
        '依香港集合包容定义：正方形属平行四边形（有 4 条对称轴），等边三角形属等腰三角形（有 3 条对称轴），故只有首项完全正确！',
        { mode: 'mc', trap: '香港几何集合包容定义' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, '下列哪一组电子表数字卡片倒转 180° 后，读起来仍然和原来完全一样（具 2 折旋转对称）？',
        code, ['828', '151', '639'],
        '0、1、8 转 180° 不变，6 与 9 转 180° 互变，因此 ' + code + ' 倒转 180° 后依然读作 ' + code + '！',
        { mode: 'mc', trap: '180° 旋转对称数字辨析' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, '一个 4 格白底正方形（原本 4 折旋转对称），把对角的 2 个小格涂上黑色，其余 2 格留白。涂色后的图案变成几折旋转对称？',
        '2 折', ['4 折', '没有旋转对称', '3 折'],
        '对角 2 格涂黑后，转 90° 黑白会互换不重合，要转 180° 才重合，故由 4 折降为 2 折！',
        { mode: 'mc', trap: '涂色改变旋转对称折数' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, '一枚徽章的内圈是正方形（4 折旋转对称），外圈同心画著正六边形（6 折旋转对称）。整个徽章合起来是几折旋转对称图形？',
        '2 折', ['4 折', '6 折', '12 折'],
        '整个图案要同时令内外两层重合，折数为 4 和 6 的最大公因数 H.C.F.(4, 6) = 2 折（每转 180° 同时重合）！',
        { mode: 'mc', trap: '双层同心图案折数 = H.C.F.' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, '在一个 3×3 九宫格中，已涂黑左上角 (第1行第1列) 和正上方 (第1行第2列) 共 2 格。最少要再涂黑多少格，才能使整张九宫格成为「2 折旋转对称」图案？',
        '2 格（右下角及正下方）', ['1 格（中心格）', '3 格', '4 格'],
        '2 折旋转对称即每个黑格关于中心点 (2,2) 的 180° 对应格也必须涂黑：(1,1)→(3,3)、(1,2)→(3,2)，最少再涂 2 格！',
        { mode: 'mc', trap: '九宫格中心对称配对' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + '四次数学小测的成绩分别是 ' + a + ' 分、' + b + ' 分、' + c + ' 分和 ' + d + ' 分，他的平均分是多少？',
        avg + ' 分', [(avg + 2) + ' 分', (avg - 2) + ' 分', (a + b + c + d) + ' 分'],
        '平均数 ＝ 总和 ÷ 项数 ＝ (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' 分。', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, '某书店星期一至星期五分别售出儿童杂志 ' + arr.join('、') + ' 本，这五天平均每天售出多少本？',
        H.fmt(ans) + ' 本', [base + ' 本', H.fmt(ans + 1) + ' 本', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' 本'],
        '总和 ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' 本。', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' 位同学的平均体重是 ' + avg + ' 公斤（或平均分 ' + avg + ' 分），这 ' + n + ' 位同学的总和是多少？',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        '总和 ＝ 平均数 × 项数 ＝ ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + '中、英、数、常四科测验平均分是 ' + avg + ' 分，已知中文 ' + s1 + ' 分、英文 ' + s2 + ' 分、常识 ' + s3 + ' 分，数学科得多少分？',
        s4 + ' 分', [(s4 - 4) + ' 分', (s4 + 4) + ' 分', avg + ' 分'],
        '四科总分 ＝ ' + avg + ' × 4 = ' + (avg * 4) + ' 分；数学 ＝ ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' 分。', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + '前 3 次默书平均分是 ' + curAvg + ' 分，他希望 4 次默书的总平均分提高至 ' + targetAvg + ' 分，第 4 次默书必须取得多少分？',
        need + ' 分', [(targetAvg + 3) + ' 分', (need - 3) + ' 分', (targetAvg * 2 - curAvg) + ' 分'],
        '4 次目标总分 ＝ ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '；第 4 次须得 ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' 分。', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, '甲组 3 名同学平均捐款 80 元，乙组 2 名同学平均捐款 90 元，这 5 名同学合共平均每人捐款多少元？',
        ans + ' 元', ['85 元', '82 元', '86 元'],
        '总捐款 ＝ 3 × 80 + 2 × 90 = 420 元；整体平均 ＝ 420 ÷ 5 = 84 元（切勿把 (80+90)÷2 = 85 元！）。', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, '五位同学的身高分别介乎 138 cm 至 156 cm 之间，他们的平均身高【可能是】下列哪一个数值？',
        '147 cm', ['135 cm', '158 cm', '138 cm 以下'],
        '平均数必定介乎该组数据的最小值与最大值之间（138 cm 至 156 cm 之间）。', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + '在【一星期】内共花了交通费 ' + tot + ' 元，平均每天花交通费多少元？',
        avg + ' 元', [H.fmt(H.rd(tot / 5, 1)) + ' 元', (avg + 5) + ' 元', (avg - 5) + ' 元'],
        '隐藏数量「一星期 = 7 天」：' + tot + ' ÷ 7 = ' + avg + ' 元（切勿误除 5 天）。', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, '4 个数的平均数是 ' + avg + '，再加入一个数 ' + add + ' 后，这 5 个数的新平均数是多少？',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        '新总和 ＝ ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '；新平均 ＝ ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, '5 位评判给表演的平均分是 82 分。如果删去最高分 98 分，余下 4 位评判的平均分是多少？',
        newAvg + ' 分', ['80 分', '79 分', '86 分'],
        '5 位总分 410 − 98 = 312 分；余下 4 位平均 ＝ 312 ÷ 4 = 78 分。', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, '甲篮有 ' + b + ' 个苹果，乙篮有 ' + a + ' 个苹果，从甲篮移多少个苹果到乙篮，两篮的苹果数量才会刚好相等（等于平均数）？',
        '4 个', ['8 个', '2 个', '6 个'],
        '相差 8 个，把相差的一半（8 ÷ 2 = 4 个）移过去，两篮皆为 ' + (a + 4) + ' 个！', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, '三瓶果汁的容量分别是 1.4 升、1.8 升和 2.2 升，平均每瓶果汁有多少升？',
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
      return H.mkQ(2, H.pick(H.NAMES) + '在星期一至星期四的跳绳次数纪录为：' + n1 + ' 次、0 次（休息）、' + n2 + ' 次、' + n3 + ' 次。这【四天】平均每天跳绳多少次？',
        ans + ' 次', [wrong + ' 次', (ans + 4) + ' 次', sum + ' 次'],
        '香港呈分试头号陷阱！「0」是有效数据，分母必须除以 4（四天）而非 3！(' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' 次。',
        { mode: 'mc', trap: '平均数含「0」必须计入分母' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, '一组 4 名同学参加测验，其中 1 人请病假【没有参加】，其余 3 人的成绩是 80 分、86 分和 92 分。有参加测验的同学平均分是多少？',
        '86 分', ['64.5 分', '84 分', '88 分'],
        '病假没有参加不计入分母！只除以有参加的 3 人：(80 + 86 + 92) ÷ 3 = 86 分（区分「0 分」与「缺席没有数据」）。',
        { mode: 'mc', trap: '区分「缺席无数据」与「0 分」' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, '六年级有男生 20 人（数学平均 75 分）及女生 30 人（数学平均 85 分），全级学生的数学平均分是多少？',
        ans + ' 分', ['80 分', '82 分', '79 分'],
        '人数不等绝不可算 (75+85)÷2 = 80！总分 ＝ 20×75 + 30×85 = 4050 分，全级平均 ＝ 4050 ÷ 50 = 81 分。',
        { mode: 'word', trap: '加权平均数不可直接取两平均之中间值' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + '和 3 位朋友合资 ' + sum + ' 元买生日礼物，平均每人须付多少元？',
        avg + ' 元', [H.fmt(H.rd(sum / 3, 1)) + ' 元', (avg - 4) + ' 元', (avg + 6) + ' 元'],
        '隐藏人数陷阱：' + nm + '和 3 位朋友共有 4 人！平均每人 ＝ ' + sum + ' ÷ 4 = ' + avg + ' 元（切勿误除 3）。',
        { mode: 'fill', trap: '隐藏人数：主角和 N 位朋友 = N+1 人' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, '老师计算 5 位同学的平均分得 78 分，复查时发现把其中一人的 89 分误抄成 74 分。修正后这 5 人的正确平均分是多少？',
        '81 分', ['75 分', '93 分', '80 分'],
        '少计了 89 − 74 = 15 分，平分给 5 人每人加 15 ÷ 5 = 3 分；正确平均 ＝ 78 + 3 = 81 分！',
        { mode: 'word', trap: '抄错数据修正平均数' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, '四个数的平均数是 24，已知其中两个数是 18 和 22，余下两个数相等，这两个相等的数各是多少？',
        '28', ['56', '24', '26'],
        '四数总和 ＝ 24 × 4 = 96；余下两数之和 ＝ 96 − 18 − 22 = 56；每个数 ＝ 56 ÷ 2 = 28。',
        { mode: 'fill', trap: '反求两个相等未知数' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, '朗诵比赛有 5 位评判，打分分别为 94、88、86、84、72 分。按赛例须先去掉 1 个最高分和 1 个最低分再计最后平均分，选手的最后得分是多少？',
        trimAvg + ' 分', ['84.8 分', '85 分', '87 分'],
        '去掉最高 94 及最低 72，余下 3 个分数：(88 + 86 + 84) ÷ 3 = 86 分（注意分母变为 3）。',
        { mode: 'word', trap: '去头尾极值后分母减 2' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, '有 5 个数的平均数是 ' + mid + '，其中前 3 个数的平均数是 ' + (mid - 4) + '，后 3 个数的平均数是 ' + (mid + 4) + '。最中间（第 3 个）的数是多少？',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        '名校高阶思维题：前 3 数总和（' + sumF3 + '）＋ 后 3 数总和（' + sumL3 + '）刚好把中间数多算了一次！中间数 ＝ ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: '重叠项逆推（前3总 + 后3总 − 5数总）' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['1月', '2月', '3月', '4月', '5月'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, '根据下方折线图，哪一个月的销量【最高】？共售出多少件？',
        '4月，50 件', ['5月，40 件', '2月，35 件', '4月，45 件'],
        '折线图最高点位于 4 月，对应纵轴数值为 50 件。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '销量(件)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['星期一', '星期二', '星期三', '星期四', '星期五'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, '下方折线图记录了某星期五天的气温，哪一天的气温【最低】？',
        '星期三（18°C）', ['星期二（22°C）', '星期四（24°C）', '星期五（28°C）'],
        '最低节点在星期三，气温 18°C。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '气温(°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['3月', '4月', '5月', '6月', '7月'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, '根据下方折线图，6 月的借书量比 3 月【多了】多少本？',
        (v2 - v1) + ' 本', [v2 + ' 本', (v2 + v1) + ' 本', (v2 - v1 - 5) + ' 本'],
        '6 月 ' + v2 + ' 本 − 3 月 ' + v1 + ' 本 ＝ 多了 ' + (v2 - v1) + ' 本。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '借书量(本)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9时', '10时', '11时', '12时', '13时'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, '根据下方商场人流折线图，哪一个时段的人流【上升得最快】（线段最陡峭）？',
        '10时至 11时', ['9时至 10时', '11时至 12时', '12时至 13时'],
        '10时至 11时由 15 急升至 45（上升 30），线段斜率最陡峭！',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '人数(百人)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['7月', '8月', '9月', '10月', '11月'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, '根据下方雪糕销量折线图，哪两个相邻月份之间的销量【下跌最多】？',
        '8月至 9月', ['7月至 8月', '9月至 10月', '10月至 11月'],
        '8月至 9月由 50 急跌至 20（跌 30），跌幅最大。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '销量(箱)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['第1周', '第2周', '第3周', '第4周', '第5周'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, '根据下方植物高度折线图，哪段期间植物的高度【保持不变】？',
        '第2周至第3周', ['第1周至第2周', '第3周至第4周', '第4周至第5周'],
        '折线图中的水平线段表示数值没有变化（第 2 周与第 3 周均为 30 cm）。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '高度(cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['1月', '2月', '3月', '4月', '5月'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, '根据下方折线图，1 月至 5 月合共售出雨伞多少把？',
        '100 把', ['90 把', '110 把', '20 把'],
        '总和 ＝ 10 + 20 + 15 + 25 + 30 = 100 把。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '销量(把)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['1月', '2月', '3月', '4月', '5月'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, '根据下方折线图，这 5 个月平均每月的销量是多少件？',
        '20 件', ['100 件', '22 件', '18 件'],
        '总和 12 + 18 + 20 + 24 + 26 = 100 件；平均 ＝ 100 ÷ 5 = 20 件。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '销量(件)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, '观察下方电子书借阅量折线图，2021 至 2025 年的整体变化趋势是？',
        '持续上升', ['持续下降', '先升后跌', '保持不变'],
        '数值逐年递增（15→25→35→42→55），呈明显持续上升趋势。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '借阅(千本)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['8时', '10时', '12时', '14时'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, '根据下方气温折线图，估计上午「9 时」（8 时与 10 时正中间）的气温大约是多少 °C？',
        '25°C', ['20°C', '30°C', '22°C'],
        '8 时为 20°C、10 时为 30°C，线段正中间（9 时）估计约为 (20 + 30) ÷ 2 = 25°C。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '气温(°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['一', '二', '三', '四', '五'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, '根据下方折线图，这五天中最高与最低纪录相差多少？',
        '36', ['54', '18', '24'],
        '最高 54 − 最低 18 ＝ 相差 36。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '人数', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, '折线图最适合用来显示哪一类统计数据？',
        '数据随时间先后变化的趋势',
        ['各个部分占整体的百分率', '不同班级喜欢的水果种类比较', '全校男女人数对比'],
        '折线图的核心优势是清晰呈现连续时间内的上升、下跌及变化速度（斜率）。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['1月', '2月', '3月', '4月'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, '根据下方折线图，2 月的销量比 1 月【增加了百分之几】？',
        '25%', ['10%', '20%', '125%'],
        '增加百分率 ＝ (50 − 40) ÷ 40 × 100% = 25%（切勿误答多了 10 件即 10%，亦勿用 50 作分母！）。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '销量(件)', 60, 15), trap: '折线图＋求增加百分率（以旧值作分母）' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['3月', '4月', '5月', '6月'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, '观察下方展览入场人数折线图（注意纵轴单位为「千人」），5 月的入场人数是多少人？',
        '25000 人', ['25 人', '2500 人', '250 人'],
        '纵轴标题标明「(千人)」，读数 25 代表 25 × 1000 = 25000 人！漏看单位括号必失分。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '人数(千人)', 30, 10), trap: '纵轴单位倍率「(千人)」陷阱' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['3月', '4月', '5月', '6月'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, '根据下方折线图，6 月与 3 月相比，销量净增加了多少件？',
        '15 件', ['30 件', '35 件', '50 件'],
        '审题只比较 6 月（35）与 3 月（20）：35 − 20 = 15 件（中间 5 月的最高点 50 是干扰项）。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '销量(件)', 60, 15), trap: '忽略中间极值只比首尾两月' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10时', '11时', '12时', '13时'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, '根据下方折线图，水温由 11 时的 30°C 匀速升至 12 时的 50°C，大约在何时达到 40°C？',
        '11 时 30 分', ['11 时 15 分', '11 时 45 分', '12 时 30 分'],
        '40°C 正好在 30°C 与 50°C 正中间，故对应 11 时与 12 时正中间 ＝ 11 时 30 分。',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '水温(°C)', 60, 15), trap: '由纵轴中间值反推横轴时间' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + '用折线图画出「苹果、橙、香蕉、西瓜」四种水果的销量，老师说这样画不恰当，原因是？',
        '不同水果属于独立类别而非连续时间变化，应改用条形图',
        ['水果销量不能用数字表示', '折线图只能画 3 个项目', '必须改用扇形图才可显示销量'],
        '折线图只适用于具先后顺序的连续数据（如年份、月份、时间），独立类别比较应选用条形图。',
        { mode: 'mc', trap: '类别数据不可误用折线图' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['1月', '2月', '3月', '4月', '5月'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, '根据下方折线图，2 月的销量占这五个月【总销量】的百分之几？',
        '25%', ['20%', '30%', '15%'],
        '五个月总销量 ＝ 15 + 25 + 20 + 10 + 30 = 100 件；2 月占 25 ÷ 100 × 100% = 25%。',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '销量(件)', 40, 10), trap: '折线图跨题型求占总量百分率' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['1月', '2月', '3月', '4月'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, '下方折线图显示某商店首 4 个月的环保袋销量，若按相同的每月增长规律持续上升，推算 6 月的销量会是多少个？',
        '56 个', ['48 个', '50 个', '64 个'],
        '每月稳定增加 8 个！小心题目跳问【6 月】（不是 5 月的 48 个）：5 月 48 个 → 6 月 48 + 8 = 56 个！',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, '销量(个)', 48, 12), trap: '跳月预测（问 6 月非 5 月）' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['1月', '2月', '3月', '4月'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, '下方折线图记录了 1 月至 4 月的储蓄金额（单位：元）。若 1 月至 5 月【五个月的平均储蓄】是 38 元，5 月应储蓄多少元？',
        '40 元', ['38 元', '45 元', '35 元'],
        '5 个月总储蓄 ＝ 38 × 5 = 190 元；首 4 个月合共 30 + 40 + 35 + 45 = 150 元；5 月 ＝ 190 − 150 = 40 元。',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, '储蓄(元)', 50, 10), trap: '折线图与平均数跨课题逆推' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, '下方扇形图显示小六学生最喜爱运动的分布，求喜爱「羽毛球」的学生占全级的百分之几？',
        x + '%', ['20%', '30%', '75%'],
        '扇形图整体为 100%：羽毛球 ＝ 100% − 35% − 25% − 15% = 25%。',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: '足球', val: a, txt: a + '%' }, { name: '篮球', val: b, txt: b + '%' }, { name: '游泳', val: c, txt: c + '%' }, { name: '羽毛球', val: x, txt: '？%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, '下方扇形图显示 ' + tot + ' 名学生上学的交通方式，乘「巴士」上学的有多少人？',
        ans + ' 人', [(tot * p1 / 100) + ' 人', p2 + ' 人', (ans + 20) + ' 人'],
        '巴士占 25%：' + tot + ' × 25% = ' + ans + ' 人。',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: '步行', val: p1, txt: '40%' }, { name: '巴士', val: p2, txt: '25%' }, { name: '港铁', val: p3, txt: '20%' }, { name: '校巴', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, '在扇形图中，一个占整体 ' + pct + '% 的扇形，它的圆心角是多少度？',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        '圆心角 ＝ 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, '在扇形图中，某项目的扇形圆心角是 ' + pair[0] + '°，这个项目占整体的百分之几？',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, '下方扇形图以圆心角显示图书馆藏书分布，求「漫画」所占扇形的圆心角是多少度？',
        x + '°', ['60°', '120°', '100°'],
        '圆心角总和为 360°：360° − 120° − 90° − 60° = 90°。',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: '故事', val: a, txt: '120°' }, { name: '科普', val: b, txt: '90°' }, { name: '历史', val: c, txt: '60°' }, { name: '漫画', val: x, txt: '？°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, '在显示 ' + tot + ' 名学生课外活动的扇形图中，「绘画班」扇形的圆心角刚好是直角（90°），参加绘画班的有多少人？',
        ans + ' 人', [(tot / 2) + ' 人', '90 人', (ans + 10) + ' 人'],
        '90° ÷ 360° = 1/4（25%），故有 ' + tot + ' × 1/4 = ' + ans + ' 人。', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, '下方扇形图记录了 ' + tot + ' 名顾客选购的饮品，选「奶茶」的人数比选「咖啡」的多多少人？',
        diff + ' 人', ['25 人', (tot * 0.45) + ' 人', (tot * 0.65) + ' 人'],
        '两者相差 45% − 20% = 25%，人数差 ＝ ' + tot + ' × 25% = ' + diff + ' 人。',
        { mode: 'word', svg: H.SVG.pieChart([{ name: '奶茶', val: 45, txt: '45%' }, { name: '柠檬茶', val: 25, txt: '25%' }, { name: '咖啡', val: 20, txt: '20%' }, { name: '其他', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, '一个扇形图分为三块：甲占 1/2，乙占 1/3，丙占余下部分。丙占整个扇形图的几分之几？（约分至最简）',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, '在总共 ' + tot + ' 份问卷的扇形图中，「非常满意」占圆心角 ' + deg + '°，选「非常满意」的有多少份？',
        ans + ' 份', [deg + ' 份', (tot - ans) + ' 份', (ans * 2) + ' 份'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' 份。', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, '绘制扇形图表示 60 盆花：玫瑰 15 盆、郁金香 25 盆、菊花 20 盆。「郁金香」的扇形圆心角应画多少度？',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, '在扇形图中，故事书占 35%，漫画书占 25%，这两类书合共占全部藏书的几分之几？（约分至最简）',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, '扇形图最主要的功能是显示甚么？',
        '各部分占整体的比例（百分率或分数）',
        ['每天的气温变化趋势', '精确列出每个人的身高数值', '比较两个不同学校的总人数'],
        '扇形图把整个圆代表整体（100%），能一目了然看出各项目所占份额比例。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, '根据下方扇形图，已知乘「港铁」上学的学生有 ' + part + ' 人，问全级共有学生多少人？',
        tot + ' 人', [(part * 3) + ' 人', H.fmt(part * 0.25) + ' 人', (tot + part) + ' 人'],
        '逆推总人数：港铁占 25% 对应 ' + part + ' 人，总人数 ＝ ' + part + ' ÷ 25% = ' + tot + ' 人！',
        { mode: 'word', svg: H.SVG.pieChart([{ name: '步行', val: 40, txt: '40%' }, { name: '港铁', val: 25, txt: '25%' }, { name: '巴士', val: 20, txt: '20%' }, { name: '校巴', val: 15, txt: '15%' }]), trap: '由单一扇形反推总数' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, '在下方扇形图中，选「故事书」（45%）的同学比选「科普书」（25%）的多 ' + diff + ' 人，受访同学共有多少人？',
        tot + ' 人', [(diff * 4) + ' 人', (diff * 2) + ' 人', (tot / 2) + ' 人'],
        '百分率差 ＝ 45% − 25% = 20%，对应 ' + diff + ' 人；总人数 ＝ ' + diff + ' ÷ 20% = ' + tot + ' 人！',
        { mode: 'word', svg: H.SVG.pieChart([{ name: '故事书', val: 45, txt: '45%' }, { name: '科普书', val: 25, txt: '25%' }, { name: '漫画', val: 20, txt: '20%' }, { name: '其他', val: 10, txt: '10%' }]), trap: '已知两扇形人数差反求总数' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, '甲校扇形图显示女生占 60%，乙校扇形图显示女生占 50%。' + H.pick(H.NAMES) + '断言「甲校女生人数必定比乙校多」，她的说法正确吗？',
        '不正确，因为不知道甲、乙两校各自的总人数',
        ['正确，因为 60% 大于 50%', '正确，因为扇形图面积相同', '不正确，乙校女生必定较多'],
        '王牌概念陷阱！若甲校总人数 100 人（女生 60 人），乙校总人数 500 人（女生 250 人），乙校女生反而更多！不知总数无法比较实际人数。',
        { mode: 'mc', trap: '缺总数不可由扇形图百分率比较实数' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, '一个扇形图被一条直径平分为上下两半圆，上半圆全部是「食物」（50%），下半圆分为「交通（' + p + '%）」和「储蓄」两部分。「储蓄」占全部的百分之几？',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        '直径平分圆形即下半圆占 50%，故储蓄 ＝ 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: '直径平分隐藏 50% 条件' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, '一个扇形图有四个部分：甲占 1/4、乙占 35%、丙的圆心角是 72°、丁占余下部分。丁占整体的百分之几？',
        '20%', ['25%', '18%', '30%'],
        '全部统一化作百分率：甲 1/4 = 25%，丙 72°÷360° = 20%；丁 ＝ 100% − 25% − 35% − 20% = 20%！',
        { mode: 'mc', trap: '分数、百分率、圆心角混标统一换算' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, '在扇形图中，「游泳」占 20%，「球类」占 35%。已知选「游泳」的有 ' + cntA + ' 人，选「球类」的有多少人？',
        cntB + ' 人', [(cntA * 5) + ' 人', (cntA + 15) + ' 人', (cntB + 10) + ' 人'],
        '先求总数 ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' 人；再求球类 ' + (cntA * 5) + ' × 35% = ' + cntB + ' 人。',
        { mode: 'word', trap: '由 A 扇形跨求 B 扇形人数' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, '爸爸月薪 ' + salary + ' 元，在支出扇形图中：租金占 40%、膳食占 30%、杂费占 15%，其余全数储蓄。爸爸每月储蓄多少元？储蓄扇形的圆心角是多少度？',
        saveAmt + ' 元，54°', [(saveAmt * 2) + ' 元，108°', saveAmt + ' 元，15°', (salary * 0.25) + ' 元，90°'],
        '储蓄占 100% − 40% − 30% − 15% = 15%；储蓄额 ＝ ' + salary + ' × 15% = ' + saveAmt + ' 元；圆心角 ＝ 360° × 15% = 54°。',
        { mode: 'word', trap: '金额与圆心角双问' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, '甲校共有 400 人，扇形图显示戴眼镜学生占 35%；乙校共有 500 人，戴眼镜学生占 30%。哪一间学校戴眼镜的学生较多？多多少人？',
        '乙校较多，多 10 人', ['甲校较多，多 5 人', '甲校较多，多 20 人', '两校一样多'],
        '甲校：400 × 35% = 140 人；乙校：500 × 30% = 150 人；乙校虽百分率较低，但总人数多，实际反而多 10 人！',
        { mode: 'word', trap: '双扇形图跨总数比较实际人数' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, '观察下方销量条形图，甲品牌看来比乙品牌高出很多，这幅图有何【误导】之处？',
        '纵轴没有由 0 开始（由 90 开始），夸大了两者的差距',
        ['没有写出数字标签', '棒子的颜色太鲜艳', '横轴项目太少'],
        '纵轴由 90 起跳，令 98 与 92（实际只差 6）在视觉上看起来相差 4 倍！',
        { mode: 'mc', svg: H.SVG.misleadingBar(['甲牌', '乙牌', '丙牌'], [98, 92, 95], 90, 100, '满意度') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, '学校想比较 6A 至 6E 五个班级的慈善筹款总额，最适合选用哪一种统计图？',
        '条形图', ['折线图', '扇形图', '象形图（不能显示精确金额）'],
        '条形图最适合清晰比较不同独立类别的具体数值大小。', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, '天文台想展示香港全年 1 月至 12 月平均气温的变化趋势，最适合选用哪一种统计图？',
        '折线图', ['扇形图', '复式条形图', '象形图'],
        '显示随时间推移的上升／下跌趋势，首选折线图。', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, '爸爸想一眼看出租金、膳食、交通和储蓄各自占每月总收入的百分率，最适合选用哪一种统计图？',
        '扇形图', ['折线图', '象形图', '直方图'],
        '扇形图专用来呈现各部分占整体 100% 的比例分布。', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, '训导组想在同一幅统计图中比较小一至小六各级「男生」与「女生」参加课外活动的人数，最适合选用？',
        '复式条形图', ['单式折线图', '扇形图', '单式象形图'],
        '复式条形图可在每个年级并排显示男、女两组数据，方便跨组比较。', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, '观察下方纵轴由 100 开始的条形图，甲店与乙店的实际销量只相差多少件？',
        (v1 - v2) + ' 件', [v1 + ' 件', ((v1 - v2) * 3) + ' 件', '100 件'],
        '不要被棒子高度差欺骗！直接读取实际数值：' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' 件。',
        { mode: 'fill', svg: H.SVG.misleadingBar(['甲店', '乙店', '丙店'], [v1, v2, v2 + 2], 100, 112, '销量(件)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, '某广告的象形图中，代表「本公司销量」的汽车图案比「竞争对手」画得大一倍，但旁边只写「每架车代表 100 辆」。这种画法有何问题？',
        '图案大小不一致，在视觉面积上夸大了本公司销量',
        ['每架车代表 100 辆太大', '应该用横向排列', '汽车图案太复杂'],
        '象形图所有图案必须大小完全相同，否则会误导读者以为大图案代表更多数量。', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, '广告把扇形图倾斜画成立体（3D）效果，并把自家产品的扇形放在最前方。这种做法会造成甚么视觉误导？',
        '把前方的扇形在视觉上放大，看起来比例比实际更大',
        ['令百分率总和大于 100%', '令圆心角变得无法量度', '没有任何误导'],
        '立体透视会使靠近读者的前景扇形显得更厚、面积更大，常被广告用来夸大市场占有率。', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, '一幅折线图的横轴等距标示著「2015年、2020年、2021年、2022年」，这种标示方法有何问题？',
        '横轴时间间距不均匀（前段隔 5 年、后段隔 1 年），会扭曲变化斜率',
        ['年份太少不能画折线图', '应该改由 2022 年倒序排列', '完全正确没有问题'],
        '折线图横轴必须按相等时间刻度排列，否则斜率无法真实反映增长快慢。', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, '一幅复式条形图画有蓝色和红色两组棒子，但整幅图既没有「图例」也没有纵轴单位。读者会遇到甚么问题？',
        '无法分辨蓝、红棒各自代表甚么项目及数据的真实单位',
        ['无法判断哪条棒较高', '棒子宽度一定出错', '无法使用计算机'],
        '完整的统计图必须具备标题、轴标签（含单位）及图例（复合图）。', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, '要展示香港五个主要游乐景点的全年入场人次（介乎 12 万至 48 万），最适合采用？',
        '一格代表 5 万或 10 万的条形图', ['一格代表 1 人的象形图', '一格代表 10 人的条形图', '不标刻度的扇形图'],
        '数据庞大时应配合合适比例尺（如一格代表 5 万人）的条形图。', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, '一幅条形图的纵轴由下至上等距标写「0、10、20、50、100」，这幅图错在哪里？',
        '纵轴每格代表的数值不一致（刻度不均匀）',
        ['纵轴不应该由 0 开始', '最大数值不应超过 50', '横轴未有写 0'],
        '统计图纵轴每一等格必须代表相同数值（例如每格均代表 20），否则棒长比例完全失真。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, '观察下方纵轴从 80 开始的条形图：甲牌（96 分）的棒子高度是乙牌（84 分）的【4 倍】，但实际上甲牌只比乙牌高出百分之几？（取至个位）',
        '约 14%（实际只高 12 分）', ['300%（4 倍）', '400%', '12%'],
        '视觉陷阱！棒高 16 格 vs 4 格（看似 4 倍），但真实数值为 96 vs 84：高出 (96 − 84) ÷ 84 × 100% ≈ 14.3%！',
        { mode: 'mc', svg: H.SVG.misleadingBar(['甲牌', '乙牌', '丙牌'], [96, 84, 88], 80, 100, '评分'), trap: '纵轴截断：视觉倍数 vs 真实增幅' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, '某公司今年利润是去年的 2 倍，海报上画了一个边长都是去年 2 倍的大正方形钱袋代表今年利润。这幅图在面积上把增长夸大成了几倍？',
        '4 倍', ['2 倍', '3 倍', '8 倍'],
        '边长放大 2 倍，平面面积会放大 2 × 2 = 4 倍！用放大整个图示代替增加图示数量会严重夸大倍数。',
        { mode: 'mc', trap: '长阔齐倍增令面积放大 4 倍' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, '报章并排刊登甲、乙两间商店的销量折线图：甲图纵轴每格代表 10 件，乙图纵轴每格代表 100 件，两幅图的斜线倾斜度看来一样。哪间商店增长较快？',
        '乙商店增长快得多（每格是甲店的 10 倍）',
        ['两间商店增长速度完全相同', '甲商店增长较快', '无法比较'],
        '跨图比较必先检查两图的纵轴刻度！相同斜率下，每格 100 件的乙店实际增幅是每格 10 件甲店的 10 倍！',
        { mode: 'mc', trap: '两图纵轴刻度不同不可直比斜率' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, '一款新汽水广告宣称「高达 80% 市民最爱喝本品牌！」，细看小字发现只访问了 5 个人（其中 4 人是该公司职员）。这项调查有何严重问题？',
        '受访样本太少且对象具偏颇性，不能代表全港市民',
        ['4 ÷ 5 不等于 80%', '不应该用百分数表示结果', '应该访问 6 个人就足够'],
        '虽然 4/5 = 80% 算术无误，但样本数过少（仅 5 人）加上访问自家职员欠缺代表性，属典型误导统计！',
        { mode: 'mc', trap: '样本过小与偏颇抽样误导' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, '一项「可多选」兴趣调查结果：看书 60%、运动 55%、音乐 45%（总和 160%）。为何【不能】把这组数据画成扇形图？',
        '因为可复选令各部分总和超过 100%，扇形图各扇形总和必须刚好等于 100%',
        ['因为没有超过 4 个项目', '因为百分数不能大于 50%', '因为应该先全部除以 2'],
        '扇形图只适用于互斥且总和为 100% 的单选数据；可复选数据应改用条形图！',
        { mode: 'mc', trap: '复选题总和超过 100% 不可画扇形图' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, '若要把一幅纵轴由 50 开始、容易造成误导的条形图改为【客观不误导】的条形图，最直接的修正方法是？',
        '把纵轴改由 0 开始并使用均匀刻度',
        ['把全部棒子涂成同一颜色', '把横轴和纵轴对调', '删去数值最小的一条棒'],
        '条形图要以棒长忠实反映数值比例，纵轴必须由 0 开始且每格刻度均匀。',
        { mode: 'mc', trap: '修正截断纵轴误导图的方法' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, '某补习社印制下方条形图宣传「使用本教材后，成绩大幅飙升三倍！」。根据图中实际数据（原为 82 分，现为 88 分），请指出广告的误导原因并算出实际只提升了多少分？',
        '纵轴由 80 开始夸大视觉高度，实际只提升了 6 分（约 7.3%）',
        ['纵轴刻度完全正确，确实提升了 3 倍', '实际提升了 24 分', '横轴时间间隔出错，实际下降了 6 分'],
        '棒高由 2 格变 8 格看似 4 倍，其实是 80 起跳的视觉戏法；真实升幅只有 88 − 82 = 6 分（6 ÷ 82 ≈ 7.3%）。',
        { mode: 'word', svg: H.SVG.misleadingBar(['使用前', '使用后', '目标'], [82, 88, 90], 80, 92, '平均分'), trap: '用真实数据拆穿广告夸大' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, '请为以下三项调查依次配对最适合的统计图（全对才给分）：(甲) 过去 10 年本校每年毕业人数趋势；(乙) 今年小六毕业生升中各区所占百分率；(丙) 六年级四班男、女生图书借阅量。',
        '(甲) 折线图、(乙) 扇形图、(丙) 复式条形图',
        ['(甲) 条形图、(乙) 折线图、(丙) 扇形图', '(甲) 扇形图、(乙) 条形图、(丙) 折线图', '(甲) 折线图、(乙) 复式条形图、(丙) 扇形图'],
        '时间趋势→折线图；占整体百分率→扇形图；跨组男女双项比较→复式条形图。',
        { mode: 'mc', trap: '三大统计图综合配对（全对才给分）' });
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
  B["P6"] = B["P6"] || {};
  var ADDON = {"MATH-P6-01-DECDIV":[[1,"3.63 ÷ 1.1 = ?","3.3",[],"被除数与除数同乘 10 变成 36.3 ÷ 11 = 3.3。 ｜ 评分要点：答案正确给分。","fill","除数化整数小数点同移",null],[1,"0.07 ÷ 0.1 ÷ 0.1 = ?","7",[],"除以 0.1 等于乘以 10；0.07 × 10 × 10 = 7。 ｜ 评分要点：极易与乘 0.1 混淆而错答 0.0007（0 分）。","fill","除以0.1等于乘以10",null],[1,"7.2 ÷ 0.09 × 2 = ?","160",[],"7.2 ÷ 0.09 = 720 ÷ 9 = 80；80 × 2 = 160。 ｜ 评分要点：答案正确给分。","fill","小数除两位小数补零再乘",null],[1,"57 ÷ 0.13 × 5 × 0.13 = ?","285",[],"先抵消 ÷ 0.13 与 × 0.13：57 × 5 = 285。 ｜ 评分要点：直接硬算 57 ÷ 0.13 会出现无限小数，必须巧算抵消！","fill","带符号乘除搬家抵消0.13巧算",null],[1,"(2.37 + 2.73) × 7.77 = ?（答案取近似值至两位小数）","39.63",[],"2.37 + 2.73 = 5.1；5.1 × 7.77 = 39.627 ≈ 39.63。 ｜ 评分要点：须取至两位小数。","fill","括号加法凑整后再乘并取近似值至两位小数",null],[1,"下列哪一道算式最适合用来估算“15.97 ÷ 4.28”的数值？","16 ÷ 4",["16 ÷ 5","15 ÷ 5","17 ÷ 4"],"15.97 约 16，4.28 约 4，且 16 能被 4 整除，故选 B。 ｜ 评分要点：选 B 给分。","mc","小数除法估算",null],[1,"下列哪一道算式的值等于 0.78？","78 ÷ 100",["78 ÷ 0.1","78 ÷ 0.01","78 ÷ 10"],"78 ÷ 100 = 0.78；除以 0.1 和 0.01 会把数放大为 780 与 7800。 ｜ 评分要点：选 D 给分。","mc","除以100小数点左移两位",null],[1,"茶叶店 1.8 公斤茶叶售 50.4 元，平均每公斤茶叶售多少元？","28 元",[],"平均每公斤售：50.4 ÷ 1.8 = 504 ÷ 18 = 28（元）\n答：平均每公斤茶叶售 28 元。 ｜ 评分要点：算式、单位与答句齐全。","word","小数除法求单价",null],[1,"把一条长 4.14 米的丝带每 0.23 米剪成一段，最多可剪成 ______ 段。","18",[],"4.14 ÷ 0.23 = 414 ÷ 23 = 18 段。 ｜ 评分要点：答案正确给分。","fill","小数除法去尾法(剪丝带段数)",null],[1,"瓶装豆浆每瓶原价 39.8 元，现特价每瓶减 7.5 元。妈妈付 100 元买特价豆浆 2 瓶，应找回多少元？","35.4 元",[],"应找回：100 - (39.8 - 7.5) × 2 = 100 - 32.3 × 2 = 100 - 64.6 = 35.4（元）\n答：应找回 35.4 元。 ｜ 评分要点：算式须正确使用括号。","word","减价两瓶付款找回",null],[2,"前往科学馆的学生车费是每位 4.7 元，老师现有 147.7 元，最多可供 ______ 位学生乘车，还余 ______ 元。","31，2",[],"147.7 ÷ 4.7 = 1477 ÷ 47 = 31 … 20（缩小 10 倍，实余 2.0 元）；最多可供 31 位学生乘车，还余 2 元。 ｜ 评分要点：余数极易忘记缩小 10 倍而误写余 20 元（0 分）！","fill","小数除法去尾法(最多可供几位学生乘车)",null],[2,"少芳原有储蓄 155.3 元，她想买一套售 500 元的百科全书。如果她由明天起每天储蓄 8.5 元，最少要储蓄多少天？","41 天",[],"尚欠金额：500 - 155.3 = 344.7（元）\n需储蓄天数：344.7 ÷ 8.5 ≈ 40.55（天）\n40 天仍未够钱，最少要储蓄 41 天。\n答：最少要储蓄 41 天。 ｜ 评分要点：进一法必须进位至 41 天；答 40 天扣答案分。","word","小数除法进一法(最少要储蓄多少天)",null],[2,"一瓶彩珠连玻璃瓶共重 1.4 公斤，取出一半彩珠后，剩下的彩珠连玻璃瓶共重 0.8 公斤。玻璃瓶内“原有”的彩珠重 ______ 公斤，空玻璃瓶重 ______ 公斤。","1.2，0.2",[],"取出的一半彩珠重 1.4 - 0.8 = 0.6 公斤；故原有彩珠 = 0.6 × 2 = 1.2 公斤；空玻璃瓶 = 1.4 - 1.2 = 0.2 公斤。 ｜ 评分要点：每空 1 分。","fill","连瓶减半重量反推原有净重",null],[2,"把 27.536 化为最简带分数：______","27 又 67/125",[],"0.536 = 536/1000；分子分母同除以 8（最大公因数）得 67/125，故为 27 又 67/125。 ｜ 评分要点：未约至最简扣分。","fill","小数与分数互化：三位小数化最简带分数",null],[3,"快递公司邮费标准如下：首 0.5 kg 收费 16 元，以后每 0.1 kg 加收 4.50 元（重量不足 0.1 kg 亦作 0.1 kg 计算）。陈先生投寄一个重 0.86 kg 的包裹，须付邮费 ______ 元。","34",[],"超出首 0.5 kg 的重量 = 0.86 - 0.5 = 0.36 kg；因不足 0.1 kg 作 0.1 kg 计，0.36 kg 按 0.4 kg（即 4 份 0.1 kg）收费：16 + 4.5 × 4 = 16 + 18 = 34 元！ ｜ 评分要点：未进一按 3.6 份计算得 32.2 元（0 分）！高频生活数学难题。","fill","分段收费邮费进一法(不足0.1kg也作0.1kg计算)",null],[3,"A 店口罩每盒 120 元，设“买二送一”优惠；B 店同款口罩每盒 149 元，设“加 1 元多 1 盒”优惠。叔叔需要买 6 盒口罩，他选择平均售价较便宜的商店付款 500 元购买，应找回 ______ 元。","50",[],"买 6 盒对比：A 店买二送一（3 盒为一组付 240 元），6 盒需 2 组 = 240 × 2 = 480 元；B 店加 1 元多 1 盒（2 盒共 150 元），6 盒需 3 组 = 150 × 3 = 450 元（较便宜！）。付 500 元应找回 500 - 450 = 50 元。 ｜ 评分要点：误选 A 店答找回 20 元得 0 分。","fill","两店促销方案比价再求找回(买二送一 vs 加1元多1盒)",null],[1,"3 又 3/5 - 1 又 4/5 ÷ 3/5 = ?（答案约至最简）","3/5",[],"先算除法：(9/5) ÷ (3/5) = 3；再算减法：3 又 3/5 - 3 = 3/5。 ｜ 评分要点：先除后减，答案约至最简。","fill","分数乘除混合(先除后减)",null],[1,"2.3 × 51 ÷ 3 = ?","39.1",[],"先算 51 ÷ 3 = 17，再算 2.3 × 17 = 39.1。 ｜ 评分要点：答案正确给分。","fill","小数乘除巧算先除51÷3=17",null],[1,"下列哪一组数的“积”刚好等于它们的最小公倍数（L.C.M.）？","13 和 15",["2 和 4","6 和 9","14 和 21"],"只有互质两数（最大公因数 = 1）的积才等于其最小公倍数；13 与 15 互质，其余三组皆有大于 1 的公因数。 ｜ 评分要点：选 C 给分。","mc","互质两数的积即为它们的最小公倍数",null],[2,"儿童书桌的建议高度是学生身高的一半。小诚身高 135.4 cm，他现在使用的书桌高 69.5 cm，他的书桌比建议高度高了 ______ cm。","1.8",[],"建议高度 = 135.4 ÷ 2 = 67.7 cm；比建议高 69.5 - 67.7 = 1.8 cm。 ｜ 评分要点：答案正确给分。","fill","建议书桌高(身高一半)与实际高度差",null]],"MATH-P6-02-PCT1":[[1,"(a) 把 2 又 7/10 化为百分数：______；(b) 把 24% 化为最简分数：______。","(a) 270%；(b) 6/25",[],"(a) 2.7 × 100% = 270%；(b) 24/100 = 6/25。 ｜ 评分要点：每空 1 分；(b) 未约简扣分。","fill","带分数与百分数互化并约简",null],[1,"下列哪一个数的数值“最小”？","0.2%",["0.02","2%","0.2"],"全化小数：0.2% = 0.002、0.02 = 0.02、2% = 0.02、0.2 = 0.2；故 0.2% 最小。 ｜ 评分要点：选 A 给分。","mc","0.2% vs 0.02 vs 2%大小辨析",null],[1,"已知甲 = 7 又 19/25，丙 = 779%，乙的数值介于甲与丙之间，下列哪一个可能是乙的数值？","7.77",["7.73","7.79","7.8"],"甲 = 7.76，丙 = 7.79；介于 7.76 与 7.79 之间（不含端点）只有 7.77。 ｜ 评分要点：选 B 给分。","mc","介于带分数与百分数之间的小数",null],[1,"1.76 × 50% ÷ 3/5 = ?（答案以最简带分数作答）","1 又 7/15",[],"1.76 × 0.5 = 0.88 = 22/25；(22/25) × (5/3) = 22/15 = 1 又 7/15。 ｜ 评分要点：答案须约至最简。","fill","小数、百分数与分数混合乘除",null],[1,"(a) 1 + 30% = ______ %；(b) 38 的 150% 是 ______。","(a) 130；(b) 57",[],"(a) 100% + 30% = 130%；(b) 38 × 1.5 = 57。 ｜ 评分要点：每空 1 分。","fill","1加30%与百分数乘加",null]],"MATH-P6-03-PCT2":[[1,"六甲班有男生 12 人和女生 13 人，女生占全班人数的 ______ %。","52",[],"全班人数 = 12 + 13 = 25 人；女生占 (13 / 25) × 100% = 52%。 ｜ 评分要点：答案正确给分。","fill","求部分占全部百分率(先求全班总人数)",null],[1,"嘉霖把 160 毫升椰浆和 90 毫升豆奶混合成一杯椰浆豆奶，椰浆占全杯饮品的百分之几？","64%",["36%","56.25%","70%"],"全杯共有 160 + 90 = 250 毫升；椰浆占 (160 / 250) × 100% = 64%。 ｜ 评分要点：选 C 给分。","mc","混合饮品先求总量再算占百分之几",null],[1,"一包补充装洗衣液原有容量 2 升，优惠装免费加送 200 毫升。多送的洗衣液是原来容量的 ______ %。","10",[],"2 升 = 2000 毫升；多送占原来的 (200 / 2000) × 100% = 10%。 ｜ 评分要点：未统一升与毫升直接算 200 ÷ 2 得 0 分。","fill","单位统一后求加送部分占原来百分之几",null],[1,"一盒橙汁原有 1.6 升，推出增量装增加 25% 后，每盒共有橙汁 ______ 升。","2",[],"1.6 × (1 + 25%) = 1.6 × 1.25 = 2 升。 ｜ 评分要点：答案正确给分。","fill","增量装增加25%求新容量",null],[1,"一条丝带长 500 厘米，做花球用去全长的 40%，包装礼物用去全长的 35%，还余丝带多少厘米？","125 厘米",[],"还余丝带：500 × (1 - 40% - 35%) = 500 × 25% = 125（厘米）\n答：还余丝带 125 厘米。 ｜ 评分要点：算式、单位与答句齐全。","word","两次用去总百分率求余下实数",null],[1,"林小姐月薪 25 000 元，每月支出 12 000 元，并把全部余款储蓄起来。她每月的储蓄占月薪的百分之几？","52%",[],"储蓄占月薪：(25000 - 12000) ÷ 25000 × 100% = 13000 ÷ 25000 × 100% = 52%\n答：她每月的储蓄占月薪的 52%。 ｜ 评分要点：误算支出占比 48% 全题 0 分。","word","先求储蓄余款再算占月薪百分之几",null],[2,"老师买了蛋挞五打，同学吃去了 28 个，吃去的蛋挞占全部的百分之几？","46 又 2/3 %",["17 又 6/7 %","50%","53 又 1/3 %"],"五打 = 12 × 5 = 60 个；吃去占 (28 / 60) × 100% = (7 / 15) × 100% = 140/3 % = 46 又 2/3 %。 ｜ 评分要点：选 B 给分；须保留带分数百分率最简形式。","mc","隐藏数量“五打”＋带分数百分率(46又2/3%)",null],[2,"盒子里有红色积木 25 块，蓝色积木比红色积木少 5 块。红色积木的数量是“蓝色积木”的 ______ %。","125",[],"蓝色积木 = 25 - 5 = 20 块；以蓝色积木（20 块）为分母：(25 / 20) × 100% = 125%。 ｜ 评分要点：误以红色积木 25 为分母答 80%（0 分）。","fill","A比B多/少求A是B的百分之几(分母须放基准量B)",null],[2,"爸爸有 1000 元，他把其中的 33% 分给哥哥，又把其中的 7/20 分给弟弟。姐姐说“弟弟所得的钱多于哥哥”，她的说法（正确 / 错误）：______，因为弟弟比哥哥多 ______ 元。","正确，20",[],"哥哥得 1000 × 33% = 330 元；弟弟得 1000 × 7/20 = 350 元（即 35%）；350 - 330 = 20 元，故说法正确。 ｜ 评分要点：每空 1 分。","fill","百分数与分数比较并判断说法对错",null],[2,"1 升混合饮品之中，70% 是清水，15% 是浓缩橙汁，清水比浓缩橙汁多多少毫升？","550 毫升",["55 毫升","5.5 毫升","75 毫升"],"1 升 = 1000 毫升；清水比橙汁多 1000 × (70% - 15%) = 1000 × 55% = 550 毫升。 ｜ 评分要点：选 B 给分。","mc","1升单位化毫升配合两项百分率差",null],[3,"一本书共有 200 页，梓轩第一天看了全书的 25%，第二天看了“余下”的 40%。这本书还余 ______ 页未看。","90",[],"第一天余下：200 × (1 - 25%) = 150 页；第二天看余下的 40%，即再余下 150 × (1 - 40%) = 90 页！ ｜ 评分要点：极多学生直接算 200 × (1 - 25% - 40%) = 70 页（无视“余下”二字），得 0 分！","fill","高阶“占余下的X%”两次分层消耗陷阱",null],[1,"货仓内有 5000 盒苹果汁，当中有 5% 已过食用限期，未过食用限期的苹果汁占全部的 ______ %。","95",[],"100% - 5% = 95%（5000 盒为多余干扰信息）。 ｜ 评分要点：答案正确给分。","fill","未过期占总数百分率(5000盒为多余数据)",null],[2,"爸爸有 100 元，买零食用了 23 元 5 角，买文具用了 37.2 元，余下的款项占原来款项的百分之几？","39.3%",[],"23 元 5 角 = 23.5 元；余款 = 100 - 23.5 - 37.2 = 39.3 元；占原来的 39.3 ÷ 100 × 100% = 39.3%。\n答：余款占原来款项的 39.3%。 ｜ 评分要点：须写出 % 符号。","word","元角与小数减法求余款占原来百分之几",null]],"MATH-P6-04-DISCOUNT":[[1,"陈小姐以特价 520 元买了一双原价 800 元的皮鞋，这双皮鞋以多少折出售？","六五折",[],"520 ÷ 800 × 100% = 65%，即六五折。\n答：这双皮鞋以六五折出售。 ｜ 评分要点：规范写法：65% 读作“六五折”（不可写作 35 折）。","word","由原价与特价求中文折扣(六五折)",null],[1,"书店结业大减价以三折出售所有图书。购买一本原价 180 元的精装书，便宜了多少元？","126 元",[],"便宜了：180 × (1 - 30%) = 180 × 70% = 126（元）\n答：便宜了 126 元。 ｜ 评分要点：误求售价 180 × 30% = 54 元（未看清问“便宜了多少元”）全题 0 分！","word","求折扣“便宜了多少元”(非求售价)",null],[2,"下列哪一种折扣标示给予顾客的“优惠最多”（即减价最多）？","55% OFF",["五五折","五折","Less 5%"],"全数化为“实付百分率”比较：A 五五折 = 付 55%（减 45%）；B 55% OFF = 减 55%，只付 45%（相当于四五折！）；C 五折 = 付 50%；D Less 5% = 付 95%。故 B 优惠最多！ ｜ 评分要点：选 B 给分；常见折扣文字陷阱！","mc","必考折扣易错点：中文“几折”vs 英文“% OFF”",null],[2,"吹风机 A 原价 220 元以九折出售；吹风机 B 原价 240 元以八折出售。吹风机 ______（A / B）的售价较低，它的售价是 ______ 元。","B，192",[],"吹风机 A = 220 × 90% = 198 元；吹风机 B = 240 × 80% = 192 元；吹风机 B 较低，售 192 元。 ｜ 评分要点：全对才给分。","fill","两商品不同原价与不同折扣对比实付售价",null],[3,"一个手袋以七折出售，比原价便宜了 297 元，这个手袋的“售价”是 ______ 元。","693",[],"七折即减价 1 - 70% = 30%，对应便宜了 297 元；\n原价 = 297 ÷ 30% = 990 元；\n题目问的是“售价”：990 - 297 = 693 元（或 990 × 70% = 693 元）！ ｜ 评分要点：双重陷阱：(1) 误把 297 ÷ 70%；(2) 求出原价 990 元忘记再减 297 元求售价！","fill","高频难题：已知七折“便宜了297元”反推“售价”",null]],"MATH-P6-07-CIRCUM":[[1,"(a) 一个圆的直径是 4 cm，圆周是 ______ cm（取 π = 3.14）；(b) 一张圆形烘焙纸半径是 7 cm，圆周是 ______ cm（取 π = 22/7）。","(a) 12.56；(b) 44",[],"(a) 4 × 3.14 = 12.56 cm；(b) 7 × 2 × 22/7 = 44 cm。 ｜ 评分要点：必须按每小题指定的 π 值作答。","fill","按指定π值(3.14 vs 22/7)求圆周",null],[1,"芷桐把圆规两脚张开 3 cm 画出一个圆，这个圆的圆周是多少 cm？（取 π = 3.14）","18.84 cm",["6 cm","9.42 cm","28.26 cm"],"圆规脚距 = 半径 r = 3 cm；圆周 = 3 × 2 × 3.14 = 18.84 cm。 ｜ 评分要点：选 C 给分；B 项 9.42 误把脚距当直径、D 项 28.26 误算面积。","mc","圆规脚距即“半径”非直径",null],[1,"下列哪一条关于圆的公式是“正确”的？","圆周 = 半径 × 2 × π",["半径 = 直径 × 2","半径 = 圆周 ÷ π","π = 直径 ÷ 圆周"],"圆周 C = 直径 × π = 半径 × 2 × π；故 B 正确，其余皆颠倒或漏乘／除 2。 ｜ 评分要点：选 B 给分。","mc","圆周率公式概念辨析",null],[1,"一张圆形纸的圆周是 31.4 cm，它的半径是 ______ cm。（取 π = 3.14）","5",[],"直径 = 31.4 ÷ 3.14 = 10 cm；半径 = 10 ÷ 2 = 5 cm。 ｜ 评分要点：忘记除以 2 答直径 10 cm 得 0 分。","fill","已知圆周反求半径(除以π后须再除以2)",null],[1,"一个直径 58 cm 的自行车车轮在平地上滚动了 5 周，它向前移动了 ______ cm。（取 π = 3.14）","910.6",[],"移动距离 = 58 × 3.14 × 5 = 290 × 3.14 = 910.6 cm。 ｜ 评分要点：答案正确给分。","fill","车轮滚动5周求移动距离",null],[1,"一条长 62.8 cm 的铜线，刚好可制成多少个半径是 5 cm 的圆形铜圈？（取 π = 3.14）","2 个",[],"可制圆圈：62.8 ÷ (5 × 2 × 3.14) = 62.8 ÷ 31.4 = 2（个）\n答：刚好可制成 2 个圆形铜圈。 ｜ 评分要点：算式须加括号除以单圈圆周。","word","铜线总长除以单圆圆周求可制圆圈个数",null],[1,"如果一个正方形的每条边长（或一个圆的半径）扩大为原来的 2 倍，它的面积会扩大为原来的多少倍？","4 倍",["2 倍","6 倍","8 倍"],"面积与边长（或半径）的平方成正比：2 × 2 = 4 倍。 ｜ 评分要点：选 B 给分。","mc","边长/半径扩大2倍面积扩大4倍",null],[1,"一个梯形的上底是 5 cm，下底是 6 cm（图中没有标示梯形的高），这个梯形的面积是多少？","无法计算",["5.5 cm²","11 cm²","22 cm²"],"梯形面积 = (上底 + 下底) × 高 ÷ 2，缺少高度数据故无法计算面积。 ｜ 评分要点：选 D 给分；常考“条件不足／无法计算”思维。","mc","梯形欠缺高度条件“无法计算”逻辑判别",null],[2,"右图是一个正方形，内里画有一个底与正方形底边重合、顶点在对边上的三角形，已知三角形的面积是 390 cm²，高是 26 cm 。正方形的边长是多少 cm？","30 cm",[],"三角形的底即正方形的边长：390 × 2 ÷ 26 = 780 ÷ 26 = 30（cm）\n答：正方形的边长是 30 cm。 ｜ 评分要点：忘记乘 2 答 15 cm 全题 0 分。","word","由正方形内接等底／等高三角形面积反推正方形边长",{"kind":"square_with_inscribed_tri","triAreaCm2":390,"triHeightCm":26}],[1,"一个正方形的周长是 44 cm，它的面积是 ______ cm²。","121",[],"边长 = 44 ÷ 4 = 11 cm；面积 = 11 × 11 = 121 cm²。 ｜ 评分要点：答案正确给分。","fill","复习正方形周长反求面积",null],[2,"一个正方形的边长是 16 cm，把其中“一对平行边”的长度缩短至原来的 0.25 倍（另一对平行边长度不变），所得长方形的周长是 ______ cm。","40",[],"缩短后一对边长 = 16 × 0.25 = 4 cm，另一对边仍为 16 cm；新长方形周长 = (16 + 4) × 2 = 40 cm。 ｜ 评分要点：误把四条边全部乘 0.25（答 16 cm）得 0 分！","fill","正方形其中一对平行边缩短为0.25倍后的新周长",null]],"MATH-P6-09-CIRCAREA":[[1,"一个圆形花园的直径是 56 米，在整个花园铺上每平方米售 30 元的人造草皮，共需要多少元？（取 π = 22/7）","73 920 元",[],"半径 = 56 ÷ 2 = 28（米）\n圆面积 = 28 × 28 × 22/7 = 2464（平方米）\n共需费用：2464 × 30 = 73 920（元）\n答：共需要 73 920 元。 ｜ 评分要点：误把直径 56 直接平方（56 × 56 × 22/7）全题 0 分！","word","圆面积公式(须先由直径除2得半径)结合铺草皮费用",null],[2,"右图中间是一个边长 10 cm 的正方形，左右两侧各接上一个半径 10 cm 的四分之一圆 。整个着色图形的面积是 ______ cm²。（取 π = 3.14）","257",[],"两个四分之一圆刚好拼成 1 个半圆：半圆面积 = 10 × 10 × 3.14 ÷ 2 = 157 cm²；正方形面积 = 10 × 10 = 100 cm²；总面积 = 100 + 157 = 257 cm²。 ｜ 评分要点：答案正确给分。","fill","正方形左右各接一个1/4圆(合成半圆)求总面积",{"kind":"square_plus_two_quarters_area","sideCm":10,"pi":"3.14"}],[3,"一个圆形花坛半径是 6 m，花坛外围铺了一条宽 4 m 的圆环形鹅卵石路 。这条鹅卵石路的面积是 ______ m²。（取 π = 3.14）","200.96",[],"外圆半径 R = 6 + 4 = 10 m，内圆半径 r = 6 m；\n圆环面积 = (10² - 6²) × 3.14 = (100 - 36) × 3.14 = 64 × 3.14 = 200.96 m²！ ｜ 评分要点：最常见失分为误算 (10 - 6)² × 3.14 = 50.24（0 分）！","fill","圆环面积(π(R²-r²)非π(R-r)²!)",{"kind":"concentric_ring_area","outerRCm":10,"innerRCm":6,"pi":"3.14"}],[3,"在边长 20 cm 的正方形纸板上剪去一个最大的圆（内切圆）（取 π = 3.14）：\n(a) 余下四个角（阴影部分）的总面积是 ______ cm²；\n(b) 余下阴影部分的总周长是 ______ cm。","(a) 86；(b) 142.8",[],"(a) 正方形面积 20×20 = 400 cm²；圆半径 10 cm，圆面积 10×10×3.14 = 314 cm²；阴影面积 = 400 - 314 = 86 cm²。\n(b) 阴影周长由“正方形外四边”＋“中间圆周”合共组成：20×4 + 20×3.14 = 80 + 62.8 = 142.8 cm！ ｜ 评分要点：(b) 属高频超级陷阱：剪去中间圆后，阴影周长反而增加了一整个圆周！","fill","正方形内切圆剩余四角阴影面积与阴影周长双考",{"kind":"square_minus_circle_corners","squareSideCm":20,"pi":"3.14"}]],"MATH-P6-08-SEMIARC":[[2,"计算右面“半圆”的周长（直径长 28 m，取 π = 22/7）：周长是 ______ m。","72",[],"半圆周长 = 圆周的一半 + 1 条直径 = 28 × (22/7) ÷ 2 + 28 = 44 + 28 = 72 m！ ｜ 评分要点：漏加直径只写弧长 44 m，全题 0 分！（几何第一大易错点）","fill","半圆周长要点：必须加回直径！",{"kind":"semicircle_perimeter","diameterM":28,"pi":"22/7"}],[2,"计算一个半径是 10 cm 的“四分之一圆”（90° 扇形）的周长 （取 π = 3.14）：周长是 ______ cm。","35.7",[],"四分之一圆弧长 = 10 × 2 × 3.14 ÷ 4 = 15.7 cm；周长须加上两条半径：15.7 + 10 + 10 = 35.7 cm！ ｜ 评分要点：漏加两条半径（只写 15.7）或只加一条半径（写 25.7）均得 0 分。","fill","四分之一圆(扇形)周长必须加回两条半径！",{"kind":"quarter_circle_perimeter","radiusCm":10,"pi":"3.14"}],[2,"右图由 1 个边长 10 m 的正方形和 1 个接于其顶边的半圆组成 。整个组合图形的周长是 ______ m。（取 π = 3.14）","45.7",[],"接合处的 10 m 在图形内部不计！外围由“半圆弧”加“正方形的 3 条边”组成：10 × 3.14 ÷ 2 + 10 × 3 = 15.7 + 30 = 45.7 m。 ｜ 评分要点：常见错误：算了 4 条正方形边（误加内部接合线）答 55.7 m，0 分！","fill","半圆接正方形周长：接合直径在内部不可重复计算！",{"kind":"semicircle_plus_square_perim","sideM":10,"pi":"3.14"}]],"MATH-P6-06-VOLWATER":[[1,"一个长方体纸盒长 30 cm、宽 25 cm、高 10 cm，它的体积是 ______ cm³，相等于 ______ 升。","7500，7.5",[],"体积 = 30 × 25 × 10 = 7500 cm³；因 1000 cm³ = 1 升，故为 7.5 升。 ｜ 评分要点：每空 1 分。","fill","长方体体积与升换算(1000 cm³ = 1 L)",null],[1,"右面是一个阶梯形立体 ：下层长 6 cm、宽 6 cm、高 6 cm；上层长 6 cm、宽 4 cm、高 3 cm。整个立体的体积是 ______ cm³。","288",[],"下层体积 = 6×6×6 = 216 cm³；上层体积 = 6×4×3 = 72 cm³；总体积 = 216 + 72 = 288 cm³。 ｜ 评分要点：答案正确给分。","fill","分割法求阶梯形立体体积",{"kind":"stepped_3d_volume","baseL":6,"baseW":6,"lowerH":6,"upperW":4,"upperH":3}],[1,"1000 mL 量杯原有 450 mL 水，把 2 只完全相同的小熊公仔完全浸入水中后，水面升至 790 mL 刻度 。每只小熊公仔的体积是 ______ cm³。","170",[],"1 mL = 1 cm³；2 只小熊总体积 = 790 - 450 = 340 cm³；1 只小熊 = 340 ÷ 2 = 170 cm³。 ｜ 评分要点：漏除以 2 答 340 cm³ 得 0 分。","fill","量杯排水法求“1只”小熊体积(须除以2)",{"kind":"displacement_cup","maxMl":1000,"beforeMl":450,"afterMl":790,"itemCount":2,"itemName":"小熊公仔"}],[1,"把 4.5 升水倒进一个内部底长 30 cm、宽 20 cm、高 15 cm 的空长方体鱼缸中，水深是 ______ cm。","7.5",[],"4.5 升 = 4500 cm³；水深 = 4500 ÷ (30 × 20) = 4500 ÷ 600 = 7.5 cm（鱼缸高 15 cm 属干扰数据，仅作确认未溢出）。 ｜ 评分要点：答案正确给分。","fill","已知鱼缸底面积与倒水升数求水深",null],[1,"一条横截面为 2 cm × 2 cm 的长方体木条，刚好可以分割成 56 个体积各为 8 cm³ 的正方体木块 。这条木条的长度是多少 cm？","112 cm",["56 cm","98 cm","224 cm"],"每个正方体体积 8 cm³（边长 2 cm），56 个共 56 × 8 = 448 cm³；木条长 = 448 ÷ (2 × 2) = 112 cm（或直接 2 × 56 = 112 cm）。 ｜ 评分要点：选 C 给分。","mc","长方体木条切割成56个体积8cm³正方体反推长度",{"kind":"wood_bar_cut_cubes","crossSection":[2,2],"cubeCount":56,"cubeVol":8}],[1,"一个正方体木盒的体积是 64 cm³，它的边长是 ______ cm，6 个面的总表面积是 ______ cm²。","4，96",[],"因为 4 × 4 × 4 = 64，边长为 4 cm；每个面 4×4 = 16 cm²，6 个面共 16 × 6 = 96 cm²。 ｜ 评分要点：每空 1 分。","fill","由正方体体积推边长(64=4×4×4)",null],[1,"用体积各是 1 cm³ 的小正方体拼成一个两层立体：底层排成 4 行 × 3 列，上层只在底层左半边放了 2 行 × 3 列。这个立体的体积是 ______ cm³。","18",[],"底层 4 × 3 = 12 粒，上层 2 × 3 = 6 粒，合共 18 cm³。 ｜ 评分要点：答案正确给分。","fill","把1cm³小正方体拼砌成两层立体计数",null],[1,"三个水瓶的容量分别是：瓶子 P（1 又 1/10 L）、瓶子 Q（1.18 L）、瓶子 R（4/5 L）。哪一个瓶子的容量“最接近”1 升？瓶子 ______。","P",[],"分别求与 1 L 的相差：P 差 0.1 L、Q 差 0.18 L、R (0.8 L) 差 0.2 L；故 P 最接近 1 升。 ｜ 评分要点：答案正确给分。","fill","分数与小数容量接近1升比较",null],[2,"一个长方体鱼缸内部底长 15 cm、宽 12 cm，内里载有水深 10 cm。从鱼缸中取出一个完全浸没、体积为 216 cm³ 的水晶球后，鱼缸内的水位会“下降至”______ cm。","8.8",[],"水位下降高度 = 216 ÷ (15 × 12) = 216 ÷ 180 = 1.2 cm；\n题目问“下降至”：10 - 1.2 = 8.8 cm！ ｜ 评分要点：极易答了“下降了 1.2 cm”而漏用 10 减去，0 分！","fill","排水法看清问“下降了”还是“下降至”！",null],[2,"一个内部底长 20 cm、宽 15 cm、高 12 cm 的鱼缸盛有 10 cm 深的水。放进一块大铁块完全浸没后，有 250 mL 的水溢出缸外。这块铁块的体积是多少 cm³？","850 cm³",[],"鱼缸原本水面距顶部空位高度 = 12 - 10 = 2 cm，空位体积 = 20 × 15 × 2 = 600 cm³；\n铁块体积 = 填满空位 + 溢出水量 = 600 + 250 = 850（cm³）\n答：这块铁块的体积是 850 cm³。 ｜ 评分要点：只答溢出水量 250 cm³ 全题 0 分！","word","排水法满水溢出：铁块体积 = 补满空位 + 溢出水量！",null],[2,"每个正方体积木的 6 个面各有 1 个小圆点。现把 3 粒正方体积木排成一列黏合成一条长方体，新立体的外表面共有小圆点 ______ 个。","14",[],"3 粒积木原本共有 3 × 6 = 18 个面；排成一列有 2 处黏合，共遮盖 2 × 2 = 4 个面；外露圆点 = 18 - 4 = 14 个。 ｜ 评分要点：误以 18 - 2 = 16（每处黏合遮盖 2 个面而非 1 个面）得 0 分。","fill","正方体黏合表面积减少2个接合面",null],[2,"一个内部底面积为 240 cm² 的长方体水槽，放入若干个体积各为 40 cm³ 的钢球（全部浸没且水没有溢出）后，水位上升了 1.5 cm。水槽内共放入了 ______ 个钢球。","9",[],"上升水柱体积 = 240 × 1.5 = 360 cm³；钢球数目 = 360 ÷ 40 = 9 个。 ｜ 评分要点：答案正确给分。","fill","由水槽放入物体后水位上升反推物体数目",null],[3,"一个“无盖”长方体木箱用厚 2 cm 的木板制成，从外面量度，木箱长 34 cm、宽 24 cm、高 17 cm。这个无盖木箱的容量是多少毫升？","9000 毫升",[],"内部尺寸：内长 = 34 - 2×2 = 30 cm，内宽 = 24 - 2×2 = 20 cm；\n因木箱“无盖”，顶部没有木板，内高只减 1 倍木板厚度：17 - 2 = 15 cm！\n容量 = 30 × 20 × 15 = 9000 cm³ = 9000 毫升。\n答：这个无盖木箱的容量是 9000 毫升。 ｜ 评分要点：高误减 2 倍厚度（17 - 4 = 13 → 7800 mL）全题 0 分！","word","必考易错点：无盖厚木箱容量(长宽减2倍厚度，高只减1倍厚度！)",null],[3,"一个长方体纸箱内部尺寸为长 17 cm、宽 13 cm、高 10 cm。把边长 3 cm 的正方体木块放进纸箱内（木块不可切割），最多可放入 ______ 块正方体木块。","60",[],"必须逐边去尾取整计算：\n长可放：17 ÷ 3 = 5 块（余 2 cm 放不下）；\n宽可放：13 ÷ 3 = 4 块（余 1 cm）；\n高可放：10 ÷ 3 = 3 块（余 1 cm）；\n最多可放 = 5 × 4 × 3 = 60 块！ ｜ 评分要点：若误用“大体积 ÷ 小体积”算 (17×13×10) ÷ 27 ≈ 81 块，全题 0 分！","fill","必考易错点：装正方体积木必须“逐边取整”绝不可用体积相除！",null]],"MATH-P6-10-SPEED":[[1,"填写下表：(a) 时间 2 h，速度 17 km/h → 路程 = ______ km；(b) 路程 96 km，速度 32 km/h → 时间 = ______ h；(c) 路程 18 m，时间 4.5 s → 速度 = ______ m/s。","(a) 34；(b) 3；(c) 4",[],"(a) 17 × 2 = 34 km；(b) 96 ÷ 32 = 3 h；(c) 18 ÷ 4.5 = 4 m/s。 ｜ 评分要点：每空 1 分。","fill","速度三元基本公式(路程=速度×时间)",null],[1,"下列哪一个单位最适合用来表示货车在公路上行驶的速度？","km/h",["m/s","h/km","km/s"],"车辆行驶速度以“千米每小时”（km/h）表示；跑步或游泳通常用“米每秒”（m/s）。 ｜ 评分要点：选 C 给分。","mc","常用交通工具速度单位感",null],[1,"希澄在 50 米蝶泳比赛中以 40 秒完成，她的平均速度是多少 m/s？","1.25 m/s",["0.8 m/s","1.5 m/s","2 m/s"],"速度 = 路程 ÷ 时间 = 50 ÷ 40 = 1.25 m/s。 ｜ 评分要点：选 B 给分；干扰项 A = 40 ÷ 50 = 0.8（颠倒公式！）。","mc","平均速度(50m÷40s = 1.25 m/s)",null],[1,"时间单位换算：(a) 0.6 小时 = ______ 分钟；(b) 190 分钟 = ______ 小时（以最简带分数作答）；(c) 672 分钟 = ______ 小时（以小数作答）。","(a) 36；(b) 3 又 1/6；(c) 11.2",[],"(a) 0.6 × 60 = 36 分钟；(b) 190 ÷ 60 = 3 又 10/60 = 3 又 1/6 小时；(c) 672 ÷ 60 = 11.2 小时。 ｜ 评分要点：(a) 误以百进制写 60 分钟或 6 分钟均 0 分。","fill","小数与分数小时化分钟(60进制非100进制!)",null],[1,"弟弟今天用了 8/15 小时完成作业，并在 `5:15 p.m.` 完成。他在何时开始做作业？","4:43 p.m.",["5:47 p.m.","4:45 p.m.","4:37 p.m."],"8/15 小时 = (8/15) × 60 = 32 分钟；5:15 p.m. 减去 32 分钟 = 4:43 p.m.。 ｜ 评分要点：选 C 给分。","mc","分数小时化分钟再倒推开始时间",null],[1,"陈先生从家驾车到学校，全程长 13 km 200 m，他以平均速度 44 km/h 行驶，全程需时多少小时？","0.3 小时（或 3/10 小时 / 18 分钟）",[],"13 km 200 m = 13.2 km。\n全程需时：13.2 ÷ 44 = 0.3（小时）\n答：全程需时 0.3 小时。 ｜ 评分要点：未先化 13.2 km（误用 13.02 或 13200 ÷ 44）全题 0 分。","word","复名数距离(13 km 200 m)化小数公里再求时间",null],[1,"心悦骑自行车从博物馆经体育馆到达公园（博物馆至体育馆 1.4 km，体育馆至公园 2.6 km；另有一条直路连接公园与博物馆长 2.7 km），全程平均速度是 16 km/h，她骑这趟自行车共需时多少小时？","0.25 小时（或 1/4 小时）",[],"2.7 km 是没有行经的多余信息；实际路程 = 1.4 + 2.6 = 4 km。\n需时：(1.4 + 2.6) ÷ 16 = 4 ÷ 16 = 0.25（小时）\n答：共需时 0.25 小时。 ｜ 评分要点：误加上未行经的 2.7 km 全题 0 分。","word","多余路段干扰：只计实际行经路线",null],[1,"一只蜗牛沿花盆边缘以 0.1 米每秒的速度爬行了 7.1 米，它共爬行了 ______ 秒。","71",[],"时间 = 7.1 ÷ 0.1 = 71 秒。 ｜ 评分要点：答案正确给分。","fill","小数除以0.1秒速求时间",null],[1,"四位同学拼装模型车所用的时间：皓晴 1 小时、颖晞 98 分钟、傲伽 1 又 1/2 小时、妙恩 56 分钟。哪位同学用的时间最长？","颖晞",["皓晴","傲伽","妙恩"],"全化分钟：皓晴 60 分、颖晞 98 分、傲伽 90 分、妙恩 56 分；故颖晞最长。 ｜ 评分要点：选 B 给分。","mc","四人耗时混用小时与分钟比较最长",null],[2,"炫斌和智泓一起参加长跑赛，平均速度分别是 12 km/h 和 8.5 km/h。炫斌用了 2 小时率先完成赛事，这时智泓距离终点还有多少 km？","7 km",["3.5 km","17 km","24 km"],"全程距离 = 12 × 2 = 24 km；2 小时后智泓跑了 8.5 × 2 = 17 km；距终点还有 24 - 17 = 7 km（或 (12 - 8.5) × 2 = 7 km）。 ｜ 评分要点：选 B 给分；C 项 17 km 是“已跑距离”非“距终点距离”！","mc","两人同赛求领先者抵终点时落后者距离终点多远",null],[2,"细看陈先生往返公园的行程图 ：09:00 由家(0 km)出发 → 09:30 抵 6 km 处 → 09:30 至 09:45 停留于 6 km 处 → 10:15 抵达公园(12 km) → 10:45 离开公园 → 11:45 返抵家(0 km)。\n(a) 陈先生去程途中停留了 ______ 分钟；\n(b) 陈先生从家往公园全程的平均速度是 ______ km/h（含中途停留）；\n(c) 陈先生由公园返家的平均速度是 ______ km/h。","(a) 15；(b) 9.6；(c) 12",[],"(a) 09:30 至 09:45 共停留 15 分钟；\n(b) 由家到公园总路程 12 km，总耗时 09:00 至 10:15 = 1.25 小时，平均速度 = 12 ÷ 1.25 = 9.6 km/h（全程平均速度须把中途停留计入总时间！）；\n(c) 返家路程 12 km，耗时 10:45 至 11:45 = 1 小时，速度 = 12 ÷ 1 = 12 km/h。 ｜ 评分要点：(b) 若误扣除停留时间只除 1 小时答 12 km/h 得 0 分！","fill","行程图水平线段表示停留、去程平均速度“须包括中途停留时间”！",{"kind":"travel_graph","title":"陈先生往返公园行程图","points":[["09:00",0],["09:30",6],["09:45",6],["10:15",12],["10:45",12],["11:45",0]]}],[2,"猎豹奔跑的速度是 25 m/s，私家车的行驶速度是 80 km/h，哪一个行得较快？（猎豹 / 私家车）______，两者每小时行驶的路程相差 ______ km。","猎豹，10",[],"把 25 m/s 化为 km/h：每秒 25 米，1 小时（3600 秒）跑 25 × 3600 = 90 000 米 = 90 km/h；90 > 80，猎豹较快，相差 90 - 80 = 10 km。 ｜ 评分要点：每空 1 分；记住速换倍率 × 3.6（25 × 3.6 = 90 km/h）。","fill","单位混用转换：m/s 与 km/h 比较快慢",null],[2,"家到青衣的路程是 36 公里。如果陆先生驾车以平均速度 50 km/h 行驶且中途不停留，他“可以”在 40 分钟之内到达青衣吗？为什么？","不可以，因为 40 分钟（2/3 小时）内最多只可行驶 50 × 2/3 = 33 又 1/3 公里，少于 36 公里（或需时 36 ÷ 50 = 0.72 小时 = 43.2 分钟 > 40 分钟）",[],"40 分钟 = 40/60 = 2/3 小时；可走距离 50 × 2/3 = 33 又 1/3 km < 36 km，故不可以。 ｜ 评分要点：结论与算式理据一致才给满分。","fill","行程结合开放说理题：“能否在40分钟内到达？为什么？”",null],[3,"自行车手由甲镇骑往 24 公里外的乙镇，去程上坡速度是 12 km/h，回程下坡速度是 24 km/h。他这趟“来回全程”的平均速度是多少 km/h？","16 km/h",[],"去程需时 = 24 ÷ 12 = 2（小时）；回程需时 = 24 ÷ 24 = 1（小时）；\n来回总路程 = 24 × 2 = 48（公里），总时间 = 2 + 1 = 3（小时）；\n全程平均速度 = 48 ÷ 3 = 16（km/h）！\n答：来回全程的平均速度是 16 km/h。 ｜ 评分要点：经典易错陷阱：误算 (12 + 24) ÷ 2 = 18 km/h，全题 0 分！","word","高频大陷阱：往返平均速度绝非两段速度的算术平均！",null],[3,"甲、乙两地相距 150 公里。上午 9 时正，货车（速度 55 km/h）由甲地开出，私家车（速度 70 km/h）同时由乙地开出，两车相向而行。它们会在上午 ______ 时 ______ 分相遇。","10 时 12 分",[],"两车速度和 = 55 + 70 = 125 km/h；相遇时间 = 150 ÷ 125 = 1.2 小时 = 1 小时 12 分钟；上午 9 时 + 1 小时 12 分 = 上午 10 时 12 分。 ｜ 评分要点：全对才给分；须把 0.2 小时化为 12 分钟（不可写 20 分钟！）。","fill","相向而行相遇问题(总距离÷速度和)",null],[1,"伟雄在上午 7 时 55 分到达学校，下午 3 时 30 分放学，他在学校共逗留了 ______ 小时 ______ 分钟。（全对才给分）","7，35",[],"下午 3 时 30 分 = 15:30；15:30 - 07:55 = 7 小时 35 分钟。 ｜ 评分要点：全对才给分。","fill","上午至下午在校逗留时间计算",null],[2,"妈妈在下午 8 时 27 分开始为手机充电，她在同日下午 11 时 03 分查看手机时，发现手机“已经”充电完毕。下列哪一个“可能”是手机实际充电所需的时间？","2 小时 31 分钟",["2 小时 42 分钟","3 小时 06 分钟","3 小时 24 分钟"],"由 8:27 p.m. 到 11:03 p.m. 共经过 2 小时 36 分钟；因查看时已充完，实际所需充电时间必“≤ 2 小时 36 分钟”，只有 A（2 小时 31 分钟）符合！ ｜ 评分要点：选 A 给分；生活时间逻辑推理题！","mc","充电完毕时刻“不大于”查看时间差逻辑推理",null]],"MATH-P6-05-EQUATION2":[[1,"解方程：5r - 10.2 = 3.3，r = ______。","2.7",[],"5r = 3.3 + 10.2 = 13.5；r = 13.5 ÷ 5 = 2.7。 ｜ 评分要点：答案正确给分。","fill","小数两步方程",null],[1,"解方程：p / 5 - 8.1 = 1.4，p = ______。","47.5",[],"p / 5 = 1.4 + 8.1 = 9.5；p = 9.5 × 5 = 47.5。 ｜ 评分要点：答案正确给分。","fill","除法小数方程",null],[1,"解下列各方程：(a) M × 15% = 6，M = ______；(b) k × 120% + 6 = 66，k = ______。","(a) 40；(b) 50",[],"(a) M = 6 ÷ 0.15 = 40；(b) 1.2k = 60，k = 60 ÷ 1.2 = 50。 ｜ 评分要点：每空 1 分。","fill","百分数一步与两步方程",null],[1,"解方程：(B - 100) × 70% = 350，B = ______。","600",[],"B - 100 = 350 ÷ 0.7 = 500；B = 500 + 100 = 600。 ｜ 评分要点：答案正确给分。","fill","带括号百分数方程",null],[1,"解方程：(57 - T) / 3 = 9，T = ______。","30",[],"57 - T = 9 × 3 = 27；T = 57 - 27 = 30。 ｜ 评分要点：常见失分为移项变号错误算成 57 + 27 = 84（0 分）。","fill","减数为未知数的分数线方程",null],[1,"解方程：7(w + 14.5) / 5 = 28，w = ______。","5.5",[],"7(w + 14.5) = 28 × 5 = 140；w + 14.5 = 140 ÷ 7 = 20；w = 20 - 14.5 = 5.5。 ｜ 评分要点：答案正确给分。","fill","分数括号方程含小数常数",null],[1,"解方程：3w - 24/25 = 45，w = ？","15.32",["15.33","15.34","16.57"],"24/25 = 0.96；3w = 45 + 0.96 = 45.96；w = 45.96 ÷ 3 = 15.32。 ｜ 评分要点：选 A 给分。","mc","小数与分数方程求解(24/25 = 0.96)",null],[1,"一包袜子有 3 双，原价每包 30 元。减价后每包售 k 元，平均每双售 6 元。下列哪一道方程可以找出每包袜子减价后的售价 k？","k / 3 = 6",["30 - k = 6","3k = 6","6k = 30"],"原价 30 元是干扰数据；减价后每包 k 元有 3 双，平均每双 k / 3 = 6 元。 ｜ 评分要点：选 D 给分。","mc","多余原价干扰选正确方程",null],[1,"每本笔记本售 23.5 元，每支铅笔售 4.5 元。小进买了 1 本笔记本和若干支铅笔，共付 50.5 元。小进买了铅笔多少支？（必须列方程计算）","6 支",[],"设小进买了铅笔 y 支。\n23.5 + 4.5y = 50.5\n4.5y = 27\ny = 6\n答：小进买了铅笔 6 支。 ｜ 评分要点：须列方程并清楚设未知数，算术法作答 0 分。","word","必须列方程作答：买1本笔记本与若干支铅笔",null],[1,"电影院里男观众的人数是女观众的 125%，已知男观众有 120 人。电影院里有女观众多少人？（必须列方程计算）","96 人",[],"设电影院里有女观众 x 人。\n125% x = 120\n1.25x = 120\nx = 96\n答：电影院里有女观众 96 人。 ｜ 评分要点：须设未知数列方程；常见算术误算 120 × 125% = 150 人（0 分）。","word","百分数逆向方程：男观众是女观众的125%求女观众",null],[2,"如果 2(R + 8) / 5 = 8，那么“1.5R”的值是多少？","18",["12","32","48"],"先解 R：2(R + 8) = 40 → R + 8 = 20 → R = 12；\n题目问的是 1.5R = 1.5 × 12 = 18！ ｜ 评分要点：选 B 给分；极多学生求出 R = 12 就立刻错选 A！","mc","解出R后须再代入求1.5R(两步陷阱！)",null],[2,"妹妹原有糖果 Y 颗，她把其中的 2/3 送给弟弟，再从余下的糖果中吃掉 3 颗。用最简代数式表示妹妹现余糖果 ______ 颗。","Y / 3 - 3（或 1/3 Y - 3）",[],"送走 2/3 后余下 1 - 2/3 = 1/3，即 Y/3 颗；再吃掉 3 颗，现余 Y/3 - 3 颗。 ｜ 评分要点：误写 2Y/3 - 3（未减 2/3 拿了送出量）得 0 分！","fill","两步分数余下代数式(送去2/3即余下1/3!)",null],[2,"一个梯形的上底是 5 cm，下底是上底的 1.5 倍，梯形的面积是 37.5 cm²。这个梯形的高是多少 cm？（必须列方程计算）","6 cm",[],"下底 = 5 × 1.5 = 7.5 cm；设梯形的高是 h cm。\n(5 + 7.5) × h ÷ 2 = 37.5\n12.5h = 75\nh = 6\n答：这个梯形的高是 6 cm。 ｜ 评分要点：须列方程作答；漏乘 2 扣分。","word","列方程解几何：梯形下底是上底1.5倍反求高",null],[2,"小明有 P 元，他把款项平均分成三份，一份给弟弟，自己留两份并从中拿出 50 元买水果。下列哪一个代数式代表小明自己余下的款项？","2P/3 - 50",["3P/2 - 50","P/3 - 50","(2P - 50)/3"],"自己留 2/3 即 2P/3 元，再减去 50 元得 2P/3 - 50。 ｜ 评分要点：选 C 给分。","mc","代数式分份并购物余额(2P/3 - 50)",null],[3,"已知 67 = 7.7 + (★ / 11) ÷ (5 / 11)，那么 ★ = ？","296.5",["373.5","343.5","303"],"先化简 (★/11) ÷ (5/11) = ★/5；\n★/5 = 67 - 7.7 = 59.3；\n★ = 59.3 × 5 = 296.5！ ｜ 评分要点：选 D 给分；巧约分母 11 是解题关键。","mc","小数与分数除法混合逆推未知符号",null],[3,"玩具店今年的营业额比去年增加了 25%，今年营业额为 150 000 元。去年的营业额是多少元？（必须列方程计算）","120 000 元",[],"设去年的营业额是 x 元。\nx × (1 + 25%) = 150 000\n1.25x = 150 000\nx = 120 000\n答：去年的营业额是 120 000 元。 ｜ 评分要点：极易错算 150 000 × (1 - 25%) = 112 500 元（全题 0 分！）。","word","含同类项合并(x + 25%x = 1.25x)百分增加逆向列方程",null],[1,"解方程：1.8E + 1.2 = 10.2，E = ______。","5",[],"1.8E = 10.2 - 1.2 = 9；E = 9 ÷ 1.8 = 5。验算：1.8×5 + 1.2 = 9 + 1.2 = 10.2。 ｜ 评分要点：答案正确给分。","fill","解方程并验算",null]],"MATH-P6-15-AVERAGE":[[1,"(a) 求 33、34、35、36、37 的平均数：______；(b) 求 24、26、28、30 的平均数：______。","(a) 35；(b) 27",[],"连续等差数列的平均数等于首尾之和除以 2：(a) (33+37)÷2 = 35；(b) (24+30)÷2 = 27。 ｜ 评分要点：每空 1 分。","fill","等差数列速算平均数(中位即平均)",null],[2,"(a) 求 11、17、12、0、14 和 6 的平均数：______；(b) 求 86、90、0、76 的平均数：______。","(a) 10；(b) 63",[],"(a) 共有 6 个数（0 必须计入项数！）：(11+17+12+0+14+6) ÷ 6 = 60 ÷ 6 = 10；\n(b) 共有 4 个数：(86+90+0+76) ÷ 4 = 252 ÷ 4 = 63。 ｜ 评分要点：漏计 0 作项数（误除以 5 或 3）全题 0 分！","fill","必考平均数易错点：“0”必须计入分母！",null],[1,"计算以下六个数的平均数：22、0、5.5、5.5、9、9。平均数是 ______。","8.5",[],"总和 = 22 + 0 + 5.5 + 5.5 + 9 + 9 = 51；平均数 = 51 ÷ 6 = 8.5。 ｜ 评分要点：漏计 0 误除以 5 得 10.2（0 分）。","fill","小数平均数(含0计入分母)",null],[1,"小玲五次英文听写的平均分是 89 分，前四次得分分别是 82 分、95 分、92 分和 86 分，她第五次听写得了多少分？","90 分",[],"第五次得分：89 × 5 - (82 + 95 + 92 + 86) = 445 - 355 = 90（分）\n答：她第五次听写得了 90 分。 ｜ 评分要点：算式、步骤与答句齐全。","word","已知五次平均分与前四次得分反求第五次",null],[1,"某社区有 3765 位老人，他们的平均年龄是 65 岁。假设一年后这 3765 人仍在该社区，一年后他们的平均年龄会怎样变化？","增加 1 岁",["保持不变","减少 1 岁","无法计算"],"每个人都长大 1 岁，所有数据同加 1，平均数亦必定增加 1 岁（变成 66 岁），与总人数 3765 无关。 ｜ 评分要点：选 A 给分。","mc","平均数平移性质(所有人同加1岁平均即加1岁)",null],[2,"六位同学的平均身高是 170 cm，其中五人的身高分别是 150 cm、165 cm、165 cm、175 cm 和 175 cm。这六人中，最高者与最矮者的身高相差多少 cm？","40 cm",[],"第六人身高 = 170 × 6 - (150 + 165 + 165 + 175 + 175) = 1020 - 830 = 190（cm）（是最高者！）\n最高与最矮相差：190 - 150 = 40（cm）\n答：最高者与最矮者的身高相差 40 cm。 ｜ 评分要点：求出第 6 人 190 cm 后切勿忘记减去最矮 150 cm！","word","反求第6人身高后再求最高与最矮之差",null],[2,"9 个数的平均数是 1.5，其中 3 个数都是 2，另外 4 个数都是 1.2，还有 1 个数是 0。余下的最后 1 个数是 ______。","2.7",[],"9 个数总和 = 1.5 × 9 = 13.5；已知 8 个数总和 = 2×3 + 1.2×4 + 0 = 6 + 4.8 = 10.8；余下 1 个数 = 13.5 - 10.8 = 2.7。 ｜ 评分要点：答案正确给分。","fill","9个数分组总和减去已知8个数(含0)求余下1个数",null],[2,"哥哥星期一至五的平均每天开支是 85 元，已知星期一用 55 元、星期三用 79 元、星期五用 205 元，且星期四的开支比星期二多 12 元。\n(a) 星期二的开支是 ______ 元；(b) 星期四的开支是 ______ 元。","(a) 37；(b) 49",[],"五天总开支 = 85 × 5 = 425 元；星期二与星期四合共 = 425 - (55 + 79 + 205) = 86 元；\n和差计算：星期二 = (86 - 12) ÷ 2 = 37 元；星期四 = 37 + 12 = 49 元。 ｜ 评分要点：每空 1 分。","fill","由5天平均开支与周四比周二多12元解和差反推两天开支",null],[2,"六位朋友的零花钱分别是：小明 35 元、小美 50 元、小强 43 元、大强 27 元、阿伟 38 元，以及小华未知。若六人的平均零花钱“多于 43 元且少于 50 元”，小华可能有多少元？","79 元",["52 元","115 元","150 元"],"已知 5 人总和 = 35+50+43+27+38 = 193 元；\n六人总和须介于 43×6 = 258 元 与 50×6 = 300 元之间；\n小华须介于 258 - 193 = 65 元 与 300 - 193 = 107 元之间，只有 B (79 元) 符合！ ｜ 评分要点：选 B 给分。","mc","由平均零花钱区间(介于43元与50元)反推第六人金额",null],[1,"七位同学测验得分分别是：50、63、72、41、59、0 和 33。求这七位同学的平均分（如除不尽，以最简带分数作答）：______ 分。","45 又 3/7",[],"总分 = 50+63+72+41+59+0+33 = 318 分；除以 7（必须计入 0 分！）：318 ÷ 7 = 45 又 3/7 分。 ｜ 评分要点：漏计 0 分误除以 6 答 53 分（0 分）！","fill","除不尽超过三位小数按要求用最简带分数表示平均数",null],[3,"合唱团共有 42 人，全体平均年龄是 12.4 岁。已知其中有男生 30 人，男生的平均年龄是 12 岁，那么女生的平均年龄是多少岁？","13.4 岁",[],"全体年龄总和 = 12.4 × 42 = 520.8（岁）；\n男生年龄总和 = 12 × 30 = 360（岁）；\n女生人数 = 42 - 30 = 12（人）；\n女生平均年龄 = (520.8 - 360) ÷ 12 = 160.8 ÷ 12 = 13.4（岁）\n答：女生的平均年龄是 13.4 岁。 ｜ 评分要点：绝不可误算 12.4 × 2 - 12 = 12.8 岁（忽略男女生人数不相等！），0 分！","word","高阶题：男女分组加权平均反推女生平均年龄",null],[3,"爸爸上半年一至六月的收入分别为：30 050、21 670、22 690、15 730、30 000 和 42 000 元。如果要把上半年平均月入提升至 30 000 元（其余五个月不变），四月份的收入必须改为 ______ 元。","33 590",[],"目标半年总收入 = 30 000 × 6 = 180 000 元；其余五个月总和 = 30050 + 21670 + 22690 + 30000 + 42000 = 146 410 元；\n四月份须改为 180 000 - 146 410 = 33 590 元。 ｜ 评分要点：注意问“改为多少元”而非“增加多少元”（增加为 17 860 元）。","fill","由目标平均月入(30000元)反推调整单月收入",null],[2,"面包店半打蛋挞售 25.20 元，每件果挞售 12.80 元。\n(a) 平均每件蛋挞比每件果挞便宜 ______ 元；\n(b) 今日果挞“买三送一”，妈妈要 8 件果挞并付 100 元，应找回 ______ 元。","(a) 8.6；(b) 23.2",[],"(a) 半打 = 6 件，每件蛋挞 25.2 ÷ 6 = 4.2 元；便宜 12.8 - 4.2 = 8.6 元。\n(b) 买三送一（4 件为一组付 3 件钱），8 件需 2 组即付 6 件钱：12.8 × 6 = 76.8 元；应找回 100 - 76.8 = 23.2 元。 ｜ 评分要点：每空 1 分。","fill","半打蛋挞求平均单价比价＋买三送一找回",null]],"MATH-P6-17-PIECHART":[[1,"根据“全年级 120 位同学最喜爱壁报底纸颜色”扇形图 ：红色 30%、蓝色 25%、黄色 20%、绿色 20%、其他 5%。\n(a) 选择红色的有 ______ 人；\n(b) 选择蓝色的比选择其他的多 ______ 人。","(a) 36；(b) 24",[],"(a) 120 × 30% = 36 人；(b) 120 × (25% - 5%) = 120 × 20% = 24 人。 ｜ 评分要点：每空 1 分。","fill","扇形图各百分率乘总人数",{"kind":"pie_chart","title":"全年级 120 人最喜爱壁报底纸颜色","total":120,"slices":[{"label":"红色","pct":30},{"label":"蓝色","pct":25},{"label":"黄色","pct":20},{"label":"绿色","pct":20},{"label":"其他","pct":5}]}],[2,"细看“180 位学生上学方式”扇形图（标示圆心角度数）：地铁 144°、公交车 90°、校车 72°、步行 54°。\n(a) 乘搭地铁的学生占全部的 ______ %；\n(b) 乘搭校车的学生有 ______ 人。","(a) 40；(b) 36",[],"(a) (144° / 360°) × 100% = 40%；(b) 180 × (72° / 360°) = 180 × 1/5 = 36 人。 ｜ 评分要点：每空 1 分。","fill","由扇形图圆心角(360°)推算百分率及人数",{"kind":"pie_chart_angles","title":"学生上学方式扇形图","total":180,"slices":[{"label":"地铁","deg":144},{"label":"公交车","deg":90},{"label":"校车","deg":72},{"label":"步行","deg":54}]}]],"MATH-P6-16-LINEDESC":[[1,"根据“邓家过去半年每月用电量”折线图（纵轴每大格 50 度，分 5 小格）：1 月 240、2 月 210、3 月 210、4 月 260、5 月 320、6 月 380 度。\n(a) 纵轴每一小格代表 ______ 度；\n(b) ______ 月和 ______ 月的用电量相同；\n(c) 用电量增幅最大的相邻两个月是 ______ 月至 ______ 月（增加了 ______ 度）。","(a) 10；(b) 2、3；(c) 4 至 5（或 5 至 6，同为 60 度）",[],"(a) 50 ÷ 5 = 10 度；(b) 2 月与 3 月皆为 210 度（水平线段）；(c) 4→5 月与 5→6 月均增加 60 度（最大）。 ｜ 评分要点：(a) 1 分；(b) 全对 1 分；(c) 写 4 至 5 或 5 至 6 并答 60 度均给分。","fill","折线图大格小格读数与趋势判读",{"kind":"line_chart","title":"邓家过去半年每月用电量（度）","majorStep":50,"minorStep":10,"items":[{"label":"1月","value":240},{"label":"2月","value":210},{"label":"3月","value":210},{"label":"4月","value":260},{"label":"5月","value":320},{"label":"6月","value":380}]}],[1,"根据“餐厅下半年一次性筷子使用量”折线图（单位：千双）：7 月 28、8 月 32、9 月 26、10 月 38、11 月 20、12 月 16。\n(a) 餐厅下半年共用去一次性筷子 ______ 双；\n(b) 十月的使用量占下半年总使用量的 ______（以最简分数作答）。","(a) 160 000；(b) 19/80",[],"(a) (28+32+26+38+20+16) × 1000 = 160 000 双；(b) 38/160 = 19/80。 ｜ 评分要点：(a) 忘记乘单位“千双”只写 160 得 0 分！","fill","折线图大单位(千双)求和及最简分数占比",{"kind":"line_chart","title":"餐厅下半年一次性筷子使用量（千双）","majorStep":10,"minorStep":2,"items":[{"label":"7月","value":28},{"label":"8月","value":32},{"label":"9月","value":26},{"label":"10月","value":38},{"label":"11月","value":20},{"label":"12月","value":16}]}],[1,"某出版社去年出版各科图书：中文 8000 册、英文 6500 册、音乐 2000 册、电脑 4500 册。\n(a) 去年音乐书的出版量是中文书的 ______ %；\n(b) 今年上半年数学书出版量是去年英文书的 40%，即出版了 ______ 册。","(a) 25；(b) 2600",[],"(a) 2000 ÷ 8000 × 100% = 25%；(b) 6500 × 40% = 2600 册。 ｜ 评分要点：每空 1 分。","fill","统计图结合百分率计算",null],[1,"火锅店上星期售出配料：肉类 944 盘、丸类 632 盘、菜类 698 盘、饺子类 377 盘。先把各数取近似值至“百位”：菜类约 ______ 盘、饺子类约 ______ 盘。","700，400",[],"698 十位是 9 进位成 700；377 十位是 7 进位成 400。 ｜ 评分要点：每空 1 分。","fill","火锅配料数据取近似值至百位",null]],"MATH-P6-11-PROTRACTOR":[[1,"1 个周角 = ______ ° = ______ 个平角 = ______ 个直角。","360，2，4",[],"周角 360°、平角 180°、直角 90°；360 ÷ 180 = 2，360 ÷ 90 = 4。 ｜ 评分要点：每空 1 分。","fill","周角、平角与直角倍数关系",null],[1,"下列哪一个度数属于“优角”？","245°",["90°","175°","180°"],"优角大于 180° 而小于 360°（180° 是平角，175° 是钝角），故 245° 是优角。 ｜ 评分要点：选 D 给分。","mc","优角定义(大于180°且小于360°)",null],[1,"用量角器量度角 PQR 的内侧钝角为 115° ，那么“优角 PQR”的度数是 ______ °。","245",[],"优角 PQR = 360° - 115° = 245°。 ｜ 评分要点：写内角 115° 得 0 分。","fill","量度优角巧法：360°减内角",{"kind":"reflex_angle_measure","innerDeg":115,"reflexDeg":245,"label":"PQR"}],[1,"爵安现在面向东南方，他向左转 270° 后，会面向 ______ 方。","西南",[],"向左转（逆时针）270° 等于向右转（顺时针）90°；由东南顺时针转 90° 即西南方。 ｜ 评分要点：答案正确给分。","fill","向左转270°等于向右转90°",null]],"MATH-P6-14-ROTSYM":[[1,"(a) 一个正五边形共有 ______ 条对称轴；(b) 一个正六边形共有 ______ 条对称轴；(c) 一个圆形共有 ______ 条对称轴。","(a) 5；(b) 6；(c) 无数",[],"正 n 边形有 n 条对称轴；任何穿过圆心的直线皆是圆的对称轴，故有无数条。 ｜ 评分要点：每空 1 分。","fill","正多边形对称轴数量等于边数",null],[2,"在一个长方形内，由左下角画一条弯曲的曲线连接至右上角，把长方形分成左上区 X 和右下区 Y 。下列哪一项描述正确？","X 和 Y 的周长相等",["X 的周长比 Y 短","X 的周长比 Y 长","无法比较"],"X 的周长 = 1 条长 + 1 条宽 + 中间共用曲线；Y 的周长 = 1 条长 + 1 条宽 + 同一条共用曲线！故 X 和 Y 周长完全相等（面积虽不等，但周长相等）。 ｜ 评分要点：选 B 给分；学生常受视觉面积大小误导而选错！","mc","长方形内以曲线从左下角连至右上角分两区：X与Y周长完全相等！",{"kind":"rect_split_curve_perim","parts":["X","Y"]}]],"MATH-P6-13-CROSSSEC":[[1,"在一个六棱柱中，棱的数量是顶点数量的 ______ 倍（以小数或分数表示）。","1.5（或 1 又 1/2）",[],"六棱柱有 18 条棱和 12 个顶点；18 ÷ 12 = 1.5 倍（任何 n 棱柱皆为 3n ÷ 2n = 1.5 倍！）。 ｜ 评分要点：答案正确给分。","fill","六棱柱棱数是顶点数的几倍(18÷12=1.5倍)",null],[1,"哪一种立体图形恰好有 10 个面、18 条棱和 10 个顶点？______。","九棱锥",[],"顶点数 = 面数 = 10，即为 (10 - 1) = 九棱锥；验算棱数 = 2 × 9 = 18 条，吻合。 ｜ 评分要点：须写清“九棱锥”。","fill","由10面、18棱、10顶推九棱锥",null],[1,"一个圆柱体共有 ______ 个面，其中包括 ______ 个平面和 ______ 个曲面。","3，2，1",[],"圆柱体有上下 2 个圆形平面及 1 个侧面曲面，共 3 个面。 ｜ 评分要点：每空 1 分。","fill","圆柱体的面数(2平面+1曲面=3个面)",null],[2,"按照数学课程定义，正方体是长方体的一种。因此，一个长方体“最多”可以有 ______ 个正方形的面；如果该长方体不是正方体，则最多有 ______ 个正方形的面。","6，2",[],"正方体属特殊长方体，故长方体最多有 6 个正方形面；若非正方体，一对相对底面可为正方形（2 个），其余 4 个侧面必为非正方形长方形。 ｜ 评分要点：每空 1 分。","fill","集合包容定义：正方体是长方体一种→长方体最多有6个正方形面！",null],[2,"拆开一个三棱柱模型（6 粒塑料珠、9 支塑料棒）和一个四棱锥模型（5 粒塑料珠、8 支塑料棒），把材料合并后改制成一个八棱锥，最后会余下 ______ 粒塑料珠和 ______ 支塑料棒。","2，1",[],"总材料：塑料珠 6 + 5 = 11 粒、塑料棒 9 + 8 = 17 支；\n八棱锥需 8 + 1 = 9 粒塑料珠、8 × 2 = 16 支塑料棒；\n余下：塑料珠 11 - 9 = 2 粒、塑料棒 17 - 16 = 1 支。 ｜ 评分要点：每空 1 分。","fill","拆解两个旧立体支架(三棱柱+四棱锥)重组八棱锥求余料",null],[3,"用一张长 1 米、宽 60 厘米的长方形卡纸，剪出一个“1-4-1”型（横占 4 格、竖占 3 格）的正方体展开图 。这个展开图折出的正方体，每条边最长可以是 ______ 厘米。","20",[],"1 米 = 100 厘米；\n沿长边放 4 格：每格最长 100 ÷ 4 = 25 厘米；\n沿宽边放 3 格：每格最长 60 ÷ 3 = 20 厘米；\n必须同时满足长和宽两个限制，取较小值，故正方体边长最长是 20 厘米！ ｜ 评分要点：只看长边 100 ÷ 4 = 25 厘米（宽边 3 × 25 = 75 > 60 会超界！）得 0 分！","fill","高阶剪裁：长1m宽60cm纸剪1-4-1正方体展开图受双向限制",{"kind":"paper_cut_cube_net","paperLenCm":100,"paperWidCm":60,"netCols":4,"netRows":3}],[3,"从数字卡“5、6、9、1、7、3、8”中选出 6 张，组成一个“能被 6 整除”的最大六位数：______","987 516",[],"7 张卡数字总和 = 5+6+9+1+7+3+8 = 39（为 3 的倍数）。要舍弃 1 张卡后余下 6 张仍能被 3 整除，必须舍弃 3 的倍数（3、6 或 9）；为令数值最大应舍弃最小的“3”，余下 9、8、7、6、5、1（数字和 36）；再把较小偶数 6 放个位以被 2 整除，其余由大至小排，得 987 516！ ｜ 评分要点：程序全排列穷举验算得出唯一最大值 987 516。","fill","7张数卡选6张组最大能被6整除的六位数(须同时被2和3整除)",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P6"][tid] = B["P6"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P6"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "zh-CN") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
