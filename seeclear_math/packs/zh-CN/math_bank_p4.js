(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['zh-CN']=r.LM_MATH_BANKS_BY_LANG['zh-CN']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">长 ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">凹口阔 ' + notchW + ' ' + u + '</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '数量') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, '计算：' + a + ' × ' + b + ' ＝',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        '先算 ' + a + ' × ' + (b / 10) + ' ＝ ' + (a * b / 10) + '，再在积的末尾补回 1 个 0，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, '计算：' + a + ' × ' + b + ' ＝',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        '按直式拆解：' + a + ' × ' + (b % 10) + ' ＝ ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' ＝ ' + (a * Math.floor(b / 10) * 10) + '；相加得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, '计算：' + a + ' × ' + b + ' ＝',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' ＝ ' + (a * (b % 10)) + '，加上 ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' ＝ ' + (a * Math.floor(b / 10) * 10) + '，共得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, '计算：' + a + ' × ' + b + ' ＝',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        '十位是 0 乘任何数得 0，记得加上个位进位：' + a + ' × ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, '计算：' + a + ' × ' + b + ' ＝',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        '先算 ' + (a / 10) + ' × ' + (b / 10) + ' ＝ ' + ((a / 10) * (b / 10)) + '，再补回 2 个 0，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, '下列哪个数最接近「' + a + ' × ' + b + '」的估算结果？',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + '，估算约为 ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, '用直式计算「' + a + ' × ' + b + '」时，用乘数的十位数字「' + tens + '」去乘 ' + a + '，实际上是在计算哪一道算式？',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' ＋ ' + (tens * 10)],
        '乘数十位上的 ' + tens + ' 代表 ' + (tens * 10) + '，故第二行部分积是 ' + a + ' × ' + (tens * 10) + ' ＝ ' + (a * tens * 10) + '。', { mode: 'mc' });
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
      return H.mkQ(1, '学校订购了 ' + q + ' 套' + item + '，每套售 ' + p + ' 元，共须付多少元？',
        tot + ' 元', [(tot + p) + ' 元', (tot - q) + ' 元', (p + q) + ' 元'],
        '总价 ＝ ' + p + ' × ' + q + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, '礼堂排了 ' + rows + ' 行椅子，每行有 ' + seats + ' 张，礼堂共有椅子多少张？',
        tot + ' 张', [(rows + seats) + ' 张', (tot + seats) + ' 张', (tot - rows) + ' 张'],
        '总数 ＝ ' + seats + ' × ' + rows + ' ＝ ' + tot + ' 张。', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, '任意一个「两位数」乘以另一个「两位数」，所得的积可能是几位数？',
        '三位数或四位数', ['一定是三位数', '一定是四位数', '两位数或三位数'],
        '最小：10 × 10 ＝ 100（三位数）；最大：99 × 99 ＝ 9801（四位数），故只可能是三位数或四位数。', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, '用四格拆数法计算 ' + a + ' × ' + b + '，把 ' + a + ' 拆成 (' + a1 + ' ＋ ' + a2 + ')，把 ' + b + ' 拆成 (' + b1 + ' ＋ ' + b2 + ')，四格加起来的总积是多少？',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        '四格分别是 ' + (a1 * b1) + ' ＋ ' + (a1 * b2) + ' ＋ ' + (a2 * b1) + ' ＋ ' + (a2 * b2) + ' ＝ ' + ans + '（勿漏算交叉两格！）。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3 个', '1000'],
        [50, 60, '3 个', '3000'],
        [125, 80, '4 个', '10000'],
        [250, 40, '4 个', '10000']
      ]);
      return H.mkQ(2, '算式「' + pack[0] + ' × ' + pack[1] + '」的积的末尾共有多少个「0」？（小心相乘后会产生额外的 0！）',
        pack[2], ['1 个', '2 个', '5 个'],
        pack[0] + ' × ' + pack[1] + ' ＝ ' + pack[3] + '，末尾共有 ' + pack[2] + ' 0（不只数两个因数原本的 0！）。',
        { mode: 'mc', trap: '因数相乘产生额外尾零' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + '每天练习写 ' + perDay + ' 个中文字，连续练习了 ' + weeks + ' 个星期，共写了多少个字？',
        tot + ' 个', [(perDay * weeks) + ' 个', (perDay * weeks * 5) + ' 个', (tot + perDay) + ' 个'],
        '1 星期 ＝ 7 天，' + weeks + ' 星期 ＝ ' + days + ' 天；共写 ' + perDay + ' × ' + days + ' ＝ ' + tot + ' 个字。',
        { mode: 'fill', trap: '隐藏数量（1 星期＝7 天）' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['蛋挞', '面包', '苹果', '橙']);
      return H.mkQ(2, '一个' + snack + '售 ' + price + ' 元，黄阿姨买了「一打半」，共须付多少元？',
        ans + ' 元', [(price * 12) + ' 元', (price * 6) + ' 元', (price * 15) + ' 元'],
        '「一打半」＝ 12 ＋ 6 ＝ 18 个；总价 ＝ ' + price + ' × 18 ＝ ' + ans + ' 元。',
        { mode: 'fill', trap: '隐藏数量（一打半＝18）' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, '志豪家距离学校 ' + dist + ' 米，他每天步行上学及放学「来回一次」。' + days + ' 个上课天共步行了多少米？',
        ans + ' 米', [(dist * days) + ' 米', (ans + dist) + ' 米', (dist * 4 * days) + ' 米'],
        '每天来回距离 ＝ ' + dist + ' × 2 ＝ ' + (dist * 2) + ' 米；' + days + ' 天共步行 ' + (dist * 2) + ' × ' + days + ' ＝ ' + ans + ' 米（切勿漏乘 2！）。',
        { mode: 'fill', trap: '来回忘记乘 2' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, '书店每本百科全书售 ' + pBook + ' 元，每个书包售 ' + pBag + ' 元。图书馆只买了 ' + books + ' 本百科全书，共须付多少元？',
        ans + ' 元', [(ans + pBag) + ' 元', (books * pBag) + ' 元', (books * (pBook + pBag)) + ' 元'],
        '书包售价属多余资讯，总价 ＝ ' + pBook + ' × ' + books + ' ＝ ' + ans + ' 元。',
        { mode: 'fill', trap: '多余资讯干扰' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, '小晴计算「' + a + ' × 12」时，不小心把 12 看成 21，算出的结果比正确答案多了多少？',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        '多算了 (21 － 12) ＝ 9 个 ' + a + '，故多了 ' + a + ' × 9 ＝ ' + diff + '。',
        { mode: 'fill', trap: '看错乘数求差额' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '（列式应用题）乐园门票成人每位 ' + pAdult + ' 元，小童每位 ' + pKid + ' 元。2 位老师带领 ' + name + ' 和 ' + friends + ' 位同学去乐园参观，全部人共须付门票费用多少元？',
        tot + ' 元', [(friends * pKid + adults * pAdult) + ' 元', (kids * pKid) + ' 元', ((kids + adults) * pKid) + ' 元'],
        '小童总人数 ＝ ' + name + '（1 人）＋ ' + friends + ' 位同学 ＝ ' + kids + ' 人！横式：' + pAdult + ' × ' + adults + ' ＋ ' + pKid + ' × (' + friends + ' ＋ 1) ＝ ' + (adults * pAdult) + ' ＋ ' + (kids * pKid) + ' ＝ ' + tot + ' 元。',
        { mode: 'word', trap: '主角和 N 位同学（漏计主角＋1）' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2、4、6、8', '82 × 64', 82 * 64, 84 * 62],
        ['3、5、7、9', '93 × 75', 93 * 75, 95 * 73],
        ['1、4、6、9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '（思考题）用数字卡「' + pack[0] + '」各一次，组成两个两位数相乘，要使「积最大」，这个最大的积是多少？',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        '高位放最大两数、两数越接近积越大：' + bestExpr + ' ＝ ' + best + '（比较两组对调个位：' + pack[2] + ' 与 ' + pack[3] + '，取较大者 ' + best + '）。',
        { mode: 'word', trap: '组最大积须两数差最小' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        '被除数和除数末尾同时划去一个 0：' + (n / 10) + ' ÷ ' + (d / 10) + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' ＝ ' + n + '，所以商是 ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        '把 ' + d + ' 约成整十数试商，验算 ' + d + ' × ' + q + ' ＝ ' + n + '，商为 ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        '先看前两位除以 ' + d + ' 得十位商，再移下个位续除：' + n + ' ÷ ' + d + ' ＝ ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝（写出商和余数）',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' ＝ ' + (d * q) + '，余数 ＝ ' + n + ' － ' + (d * q) + ' ＝ ' + r + '（余数必小于除数 ' + d + '）。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, '计算：' + n + ' ÷ ' + d + ' ＝（留心商的个位不足除须补 0！）',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        '十位商 ' + (q / 10) + ' 后，个位余数 ' + r + ' 比除数 ' + d + ' 小，个位必须补 0，得 ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, '不用直式计算，判断「' + n + ' ÷ ' + d + '」的商是几位数？',
        '一位数', ['两位数', '三位数', '四位数'],
        '被除数前两位 ' + Math.floor(n / 10) + ' 小于除数 ' + d + '，十位不够商 1，故商是一位数。', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, '计算除数是「' + d + '」的除法时，我们常用四舍法把 ' + d + ' 看作 ' + (Math.floor(d / 10) * 10) + ' 来试商。如果发现试商乘除数大于被除数，应怎样调商？',
        '把初商调小 1', ['把初商调大 1', '把余数加到商上', '改用五入法重算'],
        '四舍把除数看小了，初商容易偏大，故若乘积过大应把商调小 1。', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, '一个数除以 ' + d + '，商是 ' + q + '，余数是 ' + r + '。这个被除数是多少？',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        '被除数 ＝ 除数 × 商 ＋ 余数 ＝ ' + d + ' × ' + q + ' ＋ ' + r + ' ＝ ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, '在算式「□ ÷ ' + d + ' ＝ 15 … ★」中，余数 ★ 最大可以是多少？',
        String(d - 1), [String(d), String(d + 1), '14'],
        '余数必须比除数小，故最大余数 ＝ 除数 － 1 ＝ ' + d + ' － 1 ＝ ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, '工厂生产了 ' + tot + ' 块月饼，每 ' + perBox + ' 块装成一盒，刚好可装成多少盒？',
        boxes + ' 盒', [(boxes + 1) + ' 盒', (boxes - 1) + ' 盒', (boxes + 10) + ' 盒'],
        tot + ' ÷ ' + perBox + ' ＝ ' + boxes + ' 盒。', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, '陈老师买了 ' + qty + ' 件' + item + '，共付了 ' + tot + ' 元，平均每件' + item + '售多少元？',
        price + ' 元', [(price + 2) + ' 元', (price - 2) + ' 元', (qty) + ' 元'],
        '单价 ＝ ' + tot + ' ÷ ' + qty + ' ＝ ' + price + ' 元。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, '学校旅行共有 ' + people + ' 名师生出发，每辆旅游巴最多可载 ' + cap + ' 人。最少需要租用多少辆旅游巴？',
        need + ' 辆', [full + ' 辆', (need + 1) + ' 辆', rem + ' 辆'],
        people + ' ÷ ' + cap + ' ＝ ' + full + '（辆）… ' + rem + '（人）；余下 ' + rem + ' 人仍需多租 1 辆（进一法），共需 ' + full + ' ＋ 1 ＝ ' + need + ' 辆。',
        { mode: 'fill', trap: '余数逻辑：进一法（最少需要）' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, '每件' + item + '售 ' + price + ' 元，运动会预算有 ' + budget + ' 元，最多可买多少件' + item + '？',
        q + ' 件', [(q + 1) + ' 件', rem + ' 件', (q - 1) + ' 件'],
        budget + ' ÷ ' + price + ' ＝ ' + q + '（件）… ' + rem + '（元）；余款不够多买一件（去尾法），最多买 ' + q + ' 件。',
        { mode: 'fill', trap: '余数逻辑：去尾法（最多可买）' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, '用简便方法计算「' + n + ' ÷ ' + d + '」，所得的商和余数分别是多少？（小心余数！）',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        '把被除数和除数各划去 1 个 0 后商不变（仍是 ' + q + '），但余数缩小了 10 倍，必须补回 1 个 0，故余数是 ' + r + '（非 ' + (r / 10) + '！）。',
        { mode: 'mc', trap: '商不变性质划零后余数忘补零' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, '饼房焗了 ' + tot + ' 块曲奇，每 ' + box + ' 块装满一罐。最少要再焗多少块，才可把所有曲奇刚好装成整数罐而没有剩余？',
        need + ' 块', [rem + ' 块', (full + 1) + ' 块', (box + rem) + ' 块'],
        tot + ' ÷ ' + box + ' ＝ ' + full + '（罐）… ' + rem + '（块）；最后一罐还欠 ' + box + ' － ' + rem + ' ＝ ' + need + ' 块。',
        { mode: 'fill', trap: '余数再补足（除数减余数）' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, '要使三位数「□' + mid + '8 ÷ ' + d + '」的商是【两位数】，方格 □ 内最少应填上甚么数字？',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        '商为两位数，前两位「□' + mid + '」必须大于或等于 ' + d + '。若填 ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' 不够除，故最少填 ' + minDigit + '！',
        { mode: 'fill', trap: '商位数临界值忘比较个位' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, '学校图书馆藏书中，故事书有 ' + a + ' 本，刚好是工具书的 ' + k + ' 倍。工具书有多少本？',
        b + ' 本', [(a * k) + ' 本', (a - k) + ' 本', (b + 2) + ' 本'],
        '故事书是工具书的 ' + k + ' 倍，求较少的工具书须用除法：' + a + ' ÷ ' + k + ' ＝ ' + b + ' 本。',
        { mode: 'fill', trap: '逆向倍数误用乘法' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '（列式应用题）农场收成了 ' + tot + ' 个橙，每 ' + perBox + ' 个装成一箱（每箱售 ' + pBox + ' 元），装箱后余下的橙则散卖（每个售 ' + pOne + ' 元）。全部售出共收得多少元？',
        rev + ' 元', [(boxes * pBox) + ' 元', ((boxes + 1) * pBox) + ' 元', (tot * pOne) + ' 元'],
        tot + ' ÷ ' + perBox + ' ＝ ' + boxes + '（箱）… ' + rem + '（个）；总收入 ＝ ' + pBox + ' × ' + boxes + ' ＋ ' + pOne + ' × ' + rem + ' ＝ ' + (boxes * pBox) + ' ＋ ' + (rem * pOne) + ' ＝ ' + rev + ' 元。',
        { mode: 'word', trap: '余数再分配计算总收入' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '（列式应用题）甲超市卖 ' + n1 + ' 盒牛奶共 ' + tot1 + ' 元，乙超市卖 ' + n2 + ' 盒同款牛奶共 ' + tot2 + ' 元。哪一间超市平均每盒较便宜？每盒便宜多少元？',
        '乙超市，每盒便宜 2 元', ['甲超市，每盒便宜 2 元', '乙超市，每盒便宜 4 元', '两间价钱相同'],
        '甲超市每盒 ＝ ' + tot1 + ' ÷ ' + n1 + ' ＝ ' + p1 + ' 元；乙超市每盒 ＝ ' + tot2 + ' ÷ ' + n2 + ' ＝ ' + p2 + ' 元；乙超市每盒便宜 ' + p1 + ' － ' + p2 + ' ＝ 2 元。',
        { mode: 'word', trap: '比较单价切勿直接比总价' });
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
      return H.mkQ(1, n + ' 的第 ' + k + ' 个倍数是多少？',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        '第 ' + k + ' 个倍数 ＝ ' + n + ' × ' + k + ' ＝ ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, '列出 ' + pack[0] + ' 的「所有因数」（全对才给分）：',
        pack[1], [pack[2], pack[3], pack[4]],
        '用彩虹桥成对配对找出所有能整除 ' + pack[0] + ' 的数，切勿漏掉 1 和它自己：' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, '数字 ' + n + ' 共有多少个不同的因数？',
        fs.length + ' 个', [(fs.length - 1) + ' 个', (fs.length + 1) + ' 个', (fs.length - 2) + ' 个'],
        n + ' 的所有因数为 ' + fs.join('、') + '，共有 ' + fs.length + ' 个。', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, '下列哪一个数是 ' + n + ' 的倍数？',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' ＝ ' + (good / n) + '，没有余数，故 ' + good + ' 是 ' + n + ' 的倍数。', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, '下列哪一个数是 ' + n + ' 的因数？',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' ＝ ' + (n / good) + '（整除），故 ' + good + ' 是 ' + n + ' 的因数。', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, '数 ' + n + ' 的「最大因数」和「最小倍数」分别是多少？',
        '都是 ' + n, ['1 和 ' + n, n + ' 和 ' + (2 * n), '1 和 ' + (2 * n)],
        '任何正整数的最小因数是 1，最大因数是它自己（' + n + '）；最小倍数亦是它自己（' + n + '）。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, '因为 ' + a + ' × ' + b + ' ＝ ' + prod + '，下列哪一句描述是「正确」的？',
        prod + ' 是 ' + a + ' 的倍数，' + a + ' 是 ' + prod + ' 的因数',
        [a + ' 是 ' + prod + ' 的倍数，' + prod + ' 是 ' + a + ' 的因数',
         prod + ' 是 ' + a + ' 和 ' + b + ' 的因数',
         a + ' 是 ' + b + ' 的倍数'],
        '记住口诀：「大数是小数的倍数，小数是大数的因数」。', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, '下列哪一个数是 2 的倍数（双数）？',
        String(even), [String(odd1), String(odd2), String(odd3)],
        '个位数字是 0、2、4、6、8 的数都是 2 的倍数，只有 ' + even + ' 符合。', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, '下列哪一个数「能被 5 整除」？',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        '个位是 0 或 5 的数都是 5 的倍数，' + good + ' 符合。', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, '不用除法，利用数码和判断下列哪一个数是「3 的倍数」？',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        '把各位数字加起来能被 3 整除，该数便是 3 的倍数：' + good + ' 的各位数字和能被 3 整除。', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, '在 1 至 ' + limit + ' 之间，共有多少个 ' + n + ' 的倍数？',
        cnt + ' 个', [(cnt - 1) + ' 个', (cnt + 1) + ' 个', (cnt + 2) + ' 个'],
        limit + ' ÷ ' + n + ' ＝ ' + cnt + ' … ' + (limit % n) + '，故共有 ' + cnt + ' 个。', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, '把 ' + n + ' 张相同的正方形小卡纸无空隙拼成一个长方形（不计旋转重复，如 2×6 与 6×2 算同一种），共有多少种不同的拼法？',
        pairs + ' 种', [(pairs * 2) + ' 种', (pairs + 1) + ' 种', (pairs - 1) + ' 种'],
        '拼法数等于 ' + n + ' 的因数成对组数（共 ' + getFactors(n).length + ' 个因数，配成 ' + pairs + ' 对），即 ' + pairs + ' 种。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, '一个神秘数同时是 ' + k + ' 的因数，又是 ' + k + ' 的倍数。这个神秘数是多少？',
        String(k), ['1', String(2 * k), String(k * k)],
        '一个数最大的因数和最小的倍数都是它自己，所以同时满足两者只能是 ' + k + '！',
        { mode: 'fill', trap: '最大因数等于最小倍数' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, '数 ' + n + ' 共有多少个不同的因数？（小心重复配对的 ' + s + ' × ' + s + '！）',
        fs.length + ' 个', [(fs.length + 1) + ' 个', (fs.length - 1) + ' 个', (fs.length + 2) + ' 个'],
        n + ' 的因数：' + fs.join('、') + '。由于 ' + s + ' × ' + s + ' ＝ ' + n + '，' + s + ' 只计一次，故共有单数个（' + fs.length + ' 个）因数！',
        { mode: 'fill', trap: '完全平方数重复因数只计一次' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, '同时是 2、3 和 5 的倍数的「最小' + (ask3 ? '三' : '两') + '位数」是多少？',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        '同时是 2 和 5 的倍数，个位必是 0；又要被 3 整除，即 30 的倍数，最小' + (ask3 ? '三位数是 120' : '两位数是 30') + '。',
        { mode: 'fill', trap: '2/3/5 共同倍数个位必为 0' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, '在 ' + lo + ' 至 ' + hi + ' 之间，所有 ' + n + ' 的倍数之和是多少？',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        '符合的倍数有 ' + list.join('、') + '，总和 ＝ ' + list.join(' ＋ ') + ' ＝ ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: '区间内倍数漏头尾或误答个数' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, '关于数字「1」的因数个数，下列哪一句是「正确」的？',
        '1 只有 1 个因数（就是 1 本身）', ['1 有 2 个因数', '1 没有任何因数', '1 不是其他整数的因数'],
        '1 只有 1 个因数；而且 1 是所有正整数的最小因数。', { mode: 'mc', trap: '误以为所有数至少有 2 个因数' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, '列出所有「既是 ' + pack[0] + ' 的因数，又是 ' + pack[1] + ' 的倍数」的数（全对才给分）：',
        pack[2], [pack[3], pack[4], pack[5]],
        '先找 ' + pack[0] + ' 的因数，再筛出能被 ' + pack[1] + ' 整除的数：' + pack[2] + '（切勿漏掉 ' + pack[1] + ' 和 ' + pack[0] + ' 本身！）。',
        { mode: 'mc', trap: '双重条件筛选（含头尾自身）' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '（思考题）三位数「' + d1 + '□' + d2 + '」是 3 的倍数。方格 □ 内「最大」可填上甚么数字？所有可填数字共有多少个？',
        '最大填 ' + maxX + '，共有 ' + cands.length + ' 个',
        ['最大填 ' + (maxX - 3) + '，共有 ' + (cands.length - 1) + ' 个', '最大填 9，共有 3 个', '最大填 ' + maxX + '，共有 ' + (cands.length - 1) + ' 个'],
        '各位数字之和 ＝ ' + d1 + ' ＋ ' + d2 + ' ＋ □ 须为 3 的倍数，可填 ' + cands.join('、') + '，最大填 ' + maxX + '，共有 ' + cands.length + ' 个（留意 0 可填在十位！）。',
        { mode: 'mc', trap: '十位方格漏数 0' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '（列式应用题）体育课有 ' + tot + ' 名学生，老师要把他们平均分组，要求每组人数在 4 人至 10 人之间（包括 4 人和 10 人），且不能有学生落单。共有多少种不同的分法？',
        valid.length + ' 种', [(valid.length + 1) + ' 种', (valid.length - 1) + ' 种', getFactors(tot).length + ' 种'],
        '每组人数必为 ' + tot + ' 的因数，介乎 4 至 10 的因数有：' + valid.join('、') + '，故共有 ' + valid.length + ' 种分法。',
        { mode: 'word', trap: '区间限制的因数分组题' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, '求 ' + pack[0] + ' 和 ' + pack[1] + ' 的最大公因数（H.C.F.）：',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' 和 ' + pack[1] + ' 的公因数中最大的是 ' + h + '（切勿误算 L.C.M.！）。', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, '求 ' + pack[0] + ' 和 ' + pack[1] + ' 的最小公倍数（L.C.M.）：',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' 和 ' + pack[1] + ' 第一个相同的倍数是 ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, '列出 ' + pack[0] + ' 和 ' + pack[1] + ' 的「所有公因数」（全对才给分）：',
        pack[2], [pack[3], pack[4], pack[5]],
        '先找 H.C.F.，再列出 H.C.F. 的所有因数即为全部公因数：' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, '列出 ' + pack[0] + ' 和 ' + pack[1] + ' 的「最初三个公倍数」（全对才给分）：',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        '所有公倍数都是 L.C.M.（' + l + '）的倍数：' + l + '、' + (l * 2) + '、' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, '已知 ' + bg + ' 是 ' + sm + ' 的倍数，则 ' + sm + ' 和 ' + bg + ' 的 H.C.F. 和 L.C.M. 分别是多少？',
        'H.C.F. ＝ ' + sm + '，L.C.M. ＝ ' + bg,
        ['H.C.F. ＝ ' + bg + '，L.C.M. ＝ ' + sm, 'H.C.F. ＝ 1，L.C.M. ＝ ' + (sm * bg), 'H.C.F. ＝ ' + (sm / 2) + '，L.C.M. ＝ ' + bg],
        '大数是小数的倍数时：小数就是 H.C.F.（' + sm + '），大数就是 L.C.M.（' + bg + '）！', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' 和 ' + pack[1] + ' 的 H.C.F. 和 L.C.M. 分别是多少？',
        'H.C.F. ＝ 1，L.C.M. ＝ ' + (pack[0] * pack[1]),
        ['H.C.F. ＝ 0，L.C.M. ＝ ' + (pack[0] * pack[1]), 'H.C.F. ＝ ' + pack[0] + '，L.C.M. ＝ ' + pack[1], 'H.C.F. ＝ 1，L.C.M. ＝ ' + (pack[0] + pack[1])],
        pack[0] + ' 与 ' + pack[1] + ' 没有大于 1 的公因数（互质），故 H.C.F. ＝ 1，L.C.M. ＝ 两数相乘 ＝ ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, '在 1 至 100 之间，' + pack[0] + ' 和 ' + pack[1] + ' 最大的公倍数是多少？',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. ＝ ' + l + '；100 ÷ ' + l + ' ＝ ' + Math.floor(100 / l) + ' … ' + (100 % l) + '，最大公倍数 ＝ ' + l + ' × ' + Math.floor(100 / l) + ' ＝ ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, '两个数的最小公倍数（L.C.M.）是 ' + l + '，这两个数的第 ' + k + ' 个公倍数是多少？',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        '第 ' + k + ' 个公倍数 ＝ L.C.M. × ' + k + ' ＝ ' + l + ' × ' + k + ' ＝ ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, '甲、乙两数的最大公因数（H.C.F.）是 ' + h + '，甲、乙两数共有多少个公因数？',
        fs.length + ' 个', [(fs.length - 1) + ' 个', (fs.length + 1) + ' 个', '1 个'],
        '两数的所有公因数即 H.C.F.（' + h + '）的所有因数：' + fs.join('、') + '，共 ' + fs.length + ' 个。', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'A 号巴士每 ' + pack[0] + ' 分钟开出一班，B 号巴士每 ' + pack[1] + ' 分钟开出一班。两车于上午 8:00 同时开出，最快多少分钟后会再次同时开出？',
        pack[2] + ' 分钟', [H.gcd(pack[0], pack[1]) + ' 分钟', (pack[0] + pack[1]) + ' 分钟', (pack[2] * 2) + ' 分钟'],
        '求再次同时开出即求 L.C.M.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' 分钟。', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, '有红、蓝两条丝带分别长 ' + pack[0] + ' cm 和 ' + pack[1] + ' cm，要把两条都剪成相等长度的小段且没有剩余，每小段最长可以是多少 cm？',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        '求每小段最长长度即求 H.C.F.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, '对于任意两个正整数，以下哪一项必定成立？',
        '最小公因数一定是 1，没有最大公倍数',
        ['最大公倍数一定是两数相乘', '最小公倍数一定小于最大公因数', '两个数一定没有公因数 1'],
        '1 是任何数的因数，所以最小公因数必为 1；倍数可无限延伸，故没有最大公倍数。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, '把两条分别长 ' + pack[0] + ' cm 和 ' + pack[1] + ' cm 的木条，截成最长且长度相等的小段（无剩余），「一共可截成多少小段」？（小心问的是段数！）',
        seg + ' 段', [pack[2] + ' 段', (pack[0] / pack[2]) + ' 段', (pack[1] / pack[2]) + ' 段'],
        '每段最长 ＝ H.C.F.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' cm；总段数 ＝ ' + pack[0] + ' ÷ ' + pack[2] + ' ＋ ' + pack[1] + ' ÷ ' + pack[2] + ' ＝ ' + (pack[0] / pack[2]) + ' ＋ ' + (pack[1] / pack[2]) + ' ＝ ' + seg + ' 段（勿只答 H.C.F.！）。',
        { mode: 'fill', trap: 'H.C.F. 应用易错答每段长而非总段数' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, '甲钟每 ' + pack[0] + ' 分钟响一次，乙钟每 ' + pack[1] + ' 分钟响一次。两钟于上午 8:00 同时响，下一次再次同时响是上午几时几分？',
        '上午 ' + pack[3], ['上午 8:' + (pack[0] + pack[1]), '上午 8:' + pack[1], '上午 10:00'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' 分钟；上午 8:00 加 ' + pack[2] + ' 分钟 ＝ 上午 ' + pack[3] + '。',
        { mode: 'mc', trap: 'L.C.M. 转钟面进位时间' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, '用长 ' + pack[1] + ' cm、阔 ' + pack[0] + ' cm 的长方形贴纸无重叠地拼成一个最小的正方形，最少需要多少张这样的贴纸？',
        blocks + ' 张', [side + ' 张', ((side / pack[0]) + (side / pack[1])) + ' 张', (blocks * 2) + ' 张'],
        '正方形最小边长 ＝ L.C.M.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + side + ' cm；长边需 ' + (side / pack[1]) + ' 张，阔边需 ' + (side / pack[0]) + ' 张，共需 ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' ＝ ' + blocks + ' 张（非直接答边长 ' + side + '！）。',
        { mode: 'fill', trap: 'L.C.M. 拼正方形忘乘长阔张数' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, '老师把 ' + pack[0] + ' 粒糖和 ' + pack[1] + ' 块饼干平均分给最多的小朋友，刚好分完没有剩余。每人共分得糖和饼干合共多少件？',
        each + ' 件', [kids + ' 件', (pack[0] / kids) + ' 件', (pack[1] / kids) + ' 件'],
        '最多人数 ＝ H.C.F.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + kids + ' 人；每人分得 ' + (pack[0] / kids) + ' 粒糖 ＋ ' + (pack[1] / kids) + ' 块饼干 ＝ ' + each + ' 件。',
        { mode: 'fill', trap: '问每人合共件数而非人数' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, '一袋波子超过 10 粒，无论平均分给 ' + pack[0] + ' 人还是 ' + pack[1] + ' 人，都会「余下 1 粒」。这袋波子最少有多少粒？',
        ans + ' 粒', [pack[2] + ' 粒', (pack[2] - 1) + ' 粒', (pack[0] * pack[1] + 1) + ' 粒'],
        '先求 L.C.M.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + '，再加上余下的 1 粒得 ' + ans + ' 粒。',
        { mode: 'fill', trap: '同余数问题须 L.C.M.＋余数' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, '甲数是 ' + pack[0] + '，甲、乙两数的最大公因数是 ' + pack[2] + '，最小公倍数是 ' + pack[3] + '。乙数是多少？',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        '利用性质「甲 × 乙 ＝ H.C.F. × L.C.M.」：乙 ＝ ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' ＝ ' + pack[1] + '。',
        { mode: 'fill', trap: '反推未知数（两数积＝HCF×LCM）' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '（列式应用题）小明每 ' + pack[0] + ' 天去一次图书馆，小晴每 ' + pack[1] + ' 天去一次图书馆。他们在 5 月 ' + startDay + ' 日一起去图书馆，请问他们在 5 月哪一日会再次在图书馆相遇？',
        '5 月 ' + nextDay + ' 日', ['5 月 ' + pack[2] + ' 日', '5 月 ' + (startDay + pack[0] + pack[1]) + ' 日', '5 月 ' + (nextDay - 1) + ' 日'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + pack[2] + ' 天；由 5 月 ' + startDay + ' 日起加 ' + pack[2] + ' 天 ＝ 5 月 ' + nextDay + ' 日（切勿直接答 ' + pack[2] + ' 日而忘加起始日期 ' + startDay + '！）。',
        { mode: 'word', trap: '日期推算忘记加起始日' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '（列式应用题）把一张长 ' + pack[0] + ' cm、阔 ' + pack[1] + ' cm 的长方形色纸，剪成若干张大小相同且面积最大的正方形，而且没有纸张剩余。共可剪出多少张正方形？',
        cnt + ' 张', [side + ' 张', ((pack[0] / side) + (pack[1] / side)) + ' 张', (cnt * 2) + ' 张'],
        '正方形最大边长 ＝ H.C.F.(' + pack[0] + ', ' + pack[1] + ') ＝ ' + side + ' cm；长可剪 ' + (pack[0] / side) + ' 张，阔可剪 ' + (pack[1] / side) + ' 张，共 ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' ＝ ' + cnt + ' 张。',
        { mode: 'word', trap: '长方形剪最大正方形（HCF 再求张数）' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' × ' + c + ' ＝',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        '先乘除、后加减：' + a + ' ＋ ' + (b * c) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ÷ ' + d + ' ＝',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        '先算除法 ' + b + ' ÷ ' + d + ' ＝ ' + q + '，再算 ' + a + ' － ' + q + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, '计算：(' + a + ' ＋ ' + b + ') × ' + c + ' ＝',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        '先算括号内：' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '，再乘 ' + c + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, '计算：(' + a + ' － ' + b + ') ÷ ' + d + ' ＝',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        '先算括号内：' + a + ' － ' + b + ' ＝ ' + (a - b) + '，再除以 ' + d + ' 得 ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, '计算：' + a + ' × ' + b + ' ＋ ' + c + ' × ' + d + ' ＝',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        '先算两边乘法：' + (a * b) + ' ＋ ' + (c * d) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, '根据乘法分配性质，(' + a + ' ＋ ' + b + ') × ' + c + ' 等于下列哪一道算式？',
        a + ' × ' + c + ' ＋ ' + b + ' × ' + c,
        [a + ' × ' + c + ' ＋ ' + b, a + ' ＋ ' + b + ' × ' + c, a + ' × ' + b + ' ＋ ' + c],
        '乘法分配律：括号内每一项都要分别乘以 ' + c + '，即 ' + a + ' × ' + c + ' ＋ ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, '运用乘法分配性质巧算：' + c + ' × ' + a + ' ＋ ' + c + ' × ' + b + ' ＝',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        '抽出公因数 ' + c + '：' + c + ' × (' + a + ' ＋ ' + b + ') ＝ ' + c + ' × 100 ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, '运用乘法分配性质巧算：' + c + ' × ' + a + ' － ' + c + ' × ' + b + ' ＝',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        '抽出公因数 ' + c + '：' + c + ' × (' + a + ' － ' + b + ') ＝ ' + c + ' × 100 ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, '利用乘法分配性质巧算：' + a + ' × ' + k + ' ＝',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        '把 ' + k + ' 拆成 (100 ＋ ' + (k - 100) + ')：' + a + ' × 100 ＋ ' + a + ' × ' + (k - 100) + ' ＝ ' + (a * 100) + ' ＋ ' + (a * (k - 100)) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, '利用乘法分配性质巧算：' + a + ' × ' + k + ' ＝',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        '把 ' + k + ' 写成 (100 － ' + (100 - k) + ')：' + a + ' × 100 － ' + a + ' × ' + (100 - k) + ' ＝ ' + (a * 100) + ' － ' + (a * (100 - k)) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, '巧算：' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        '连减两数等于减去两数之和：' + a + ' － (' + b + ' ＋ ' + c + ') ＝ ' + a + ' － 100 ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + '买了 ' + qty + ' 套文具，每套包括一本 ' + p1 + ' 元的笔记簿和一支 ' + p2 + ' 元的笔，共须付多少元？（用括号列式）',
        tot + ' 元', [(p1 + p2 * qty) + ' 元', (p1 * qty + p2) + ' 元', (tot + p2) + ' 元'],
        '横式：(' + p1 + ' ＋ ' + p2 + ') × ' + qty + ' ＝ ' + (p1 + p2) + ' × ' + qty + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, '巧算：' + a + ' × 99 ＋ ' + a + ' ＝（留意后面的 ' + a + ' 等于 ' + a + ' × 1！）',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 ＋ ' + a + ' × 1 ＝ ' + a + ' × (99 ＋ 1) ＝ ' + a + ' × 100 ＝ ' + ans + '。',
        { mode: 'fill', trap: '分配律隐藏 ×1 项' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, '计算：' + a + ' ÷ ' + b + ' × ' + c + ' ＝（留心乘除同级须由左至右！）',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        '乘除同级必须由左至右计算：' + a + ' ÷ ' + b + ' ＝ ' + (a / b) + '，再乘 ' + c + ' 得 ' + ans + '（不可先乘后除！）。',
        { mode: 'fill', trap: '同级乘除误先算右边乘法' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, '计算：' + a + ' － ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        '加减同级须由左至右：' + a + ' － ' + b + ' ＝ ' + (a - b) + '，再加 ' + c + ' 得 ' + ans + '（切勿误把 ＋' + c + ' 放进减号括号内变成减！）。',
        { mode: 'fill', trap: '误将 a－b＋c 当成 a－(b＋c)' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, '下列哪一道算式的左右两边「不相等」？（留心除法对除数不可拆开！）',
        '120 ÷ (4 ＋ 6) ＝ 120 ÷ 4 ＋ 120 ÷ 6',
        ['(40 ＋ 60) ÷ 5 ＝ 40 ÷ 5 ＋ 60 ÷ 5', '25 × (4 ＋ 8) ＝ 25 × 4 ＋ 25 × 8', '180 ÷ 6 ÷ 3 ＝ 180 ÷ (6 × 3)'],
        '120 ÷ (4 ＋ 6) ＝ 120 ÷ 10 ＝ 12，但 120 ÷ 4 ＋ 120 ÷ 6 ＝ 30 ＋ 20 ＝ 50，两者完全不相等！',
        { mode: 'mc', trap: '误对除数使用分配律' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, '利用连除性质巧算：' + a + ' ÷ 4 ÷ 5 ＝',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        '连除两数等于除以两数之积：' + a + ' ÷ (4 × 5) ＝ ' + a + ' ÷ 20 ＝ ' + k + '。',
        { mode: 'fill', trap: '连除误把除数相减或先除后面' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, '小朗原有 ' + tot + ' 元，买书用去 ' + spent + ' 元后，把余下的钱平均分成 ' + days + ' 天作零用钱。哪道横式能正确求每天的零用钱？',
        '(' + tot + ' － ' + spent + ') ÷ ' + days,
        [tot + ' － ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' － ' + spent, '(' + tot + ' ＋ ' + spent + ') ÷ ' + days],
        '必须先求余款（用括号包起减法），再除以 ' + days + '：(' + tot + ' － ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: '综合列式漏加括号（横式错全题 0 分）' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '（列式应用题，必须用括号列式）' + name + '带了 200 元买了 ' + q + ' 盒每盒 ' + p + ' 元的颜色笔，再把余款平分给 2 位妹妹。每位妹妹分得多少元？',
        each + ' 元', [rem + ' 元', (paid - p * q / 2) + ' 元', (each + 5) + ' 元'],
        '横式：(200 － ' + p + ' × ' + q + ') ÷ 2 ＝ (200 － ' + (p * q) + ') ÷ 2 ＝ ' + rem + ' ÷ 2 ＝ ' + each + ' 元。',
        { mode: 'word', trap: '必须加括号列式（否则先除后减出错）' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '（高阶巧算）不靠硬计，用乘法分配性质巧算：' + c + ' × ' + a + ' ＋ ' + (2 * c) + ' × ' + halfB + ' ＝',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        '把 ' + (2 * c) + ' × ' + halfB + ' 转写成 ' + c + ' × (2 × ' + halfB + ') ＝ ' + c + ' × ' + (2 * halfB) + '；再抽出 ' + c + '：' + c + ' × (' + a + ' ＋ ' + (2 * halfB) + ') ＝ ' + c + ' × 100 ＝ ' + ans + '！',
        { mode: 'word', trap: '倍数转化后再用乘法分配律' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, '下列哪一个分数是「真分数」？',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 又 1/' + d],
        '真分数的分子必小于分母（值小于 1），只有 ' + n + '/' + d + ' 符合。', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, '下列哪一个分数是「假分数」？',
        n + '/' + d, [(d - 1) + '/' + d, '2 又 1/' + d, '1/' + d],
        '假分数的分子大于或等于分母（值 ≥ 1），故 ' + n + '/' + d + ' 是假分数。', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, '把带分数「' + w + ' 又 ' + r + '/' + d + '」化为假分数：',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        '分子 ＝ 整数 × 分母 ＋ 原分子 ＝ ' + w + ' × ' + d + ' ＋ ' + r + ' ＝ ' + num + '，分母不变，得 ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, '把假分数「' + num + '/' + d + '」化为带分数：',
        w + ' 又 ' + r + '/' + d, [(w - 1) + ' 又 ' + (r + d) + '/' + d, r + ' 又 ' + w + '/' + d, (w + 1) + ' 又 ' + r + '/' + d],
        num + ' ÷ ' + d + ' ＝ ' + w + ' … ' + r + '，商作整数部分、余数作分子，得 ' + w + ' 又 ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, '把假分数「' + num + '/' + d + '」化为整数：',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' ＝ ' + w + '（无余数），刚好等于整数 ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, '把整数「' + w + '」写成分母是 ' + d + ' 的假分数：',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 ＝ ' + d + '/' + d + '，所以 ' + w + ' ＝ ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '「' + w + ' 又 ' + r + '/' + d + '」里面共有多少个 1/' + d + '？',
        cnt + ' 个', [(w + r) + ' 个', (w * d) + ' 个', r + ' 个'],
        '先化作假分数 ' + cnt + '/' + d + '，即共有 ' + cnt + ' 个 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '「' + w + ' 又 ' + r + '/' + d + '」等于下列哪一个算式？',
        w + ' ＋ ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' － ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        '带分数表示整数部分「加上」真分数部分，即 ' + w + ' ＋ ' + r + '/' + d + '（不是相乘！）。', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, '假分数「' + num + '/' + d + '」位于哪两个相邻整数之间？',
        w + ' 和 ' + (w + 1), [(w - 1) + ' 和 ' + w, (w + 1) + ' 和 ' + (w + 2), '0 和 1'],
        num + '/' + d + ' ＝ ' + w + ' 又 ' + r + '/' + d + '，大于 ' + w + ' 且小于 ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, '比较大小：「' + w + ' 又 ' + r + '/' + d + '」与「' + rightNum + '/' + d + '」，哪一个较大？',
        rightNum + '/' + d + ' 较大', [w + ' 又 ' + r + '/' + d + ' 较大', '两者相等', '无法比较'],
        w + ' 又 ' + r + '/' + d + ' ＝ ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, '把假分数「' + num + '/' + d + '」化为带分数，并约分至最简：',
        w + ' 又 1/2', [w + ' 又 ' + half + '/' + d, (w + 1) + ' 又 1/2', w + ' 又 1/' + d],
        num + ' ÷ ' + d + ' ＝ ' + w + ' … ' + half + ' → ' + w + ' 又 ' + half + '/' + d + '，约分至最简得 ' + w + ' 又 1/2。', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, '把 ' + a + ' 块薄饼平均分给 ' + d + ' 位同学，每人分得多少块？（用带分数作答）',
        w + ' 又 ' + r + '/' + d + ' 块', [d + '/' + a + ' 块', (w + 1) + ' 块', w + ' 又 ' + d + '/' + r + ' 块'],
        a + ' ÷ ' + d + ' ＝ ' + a + '/' + d + ' ＝ ' + w + ' 又 ' + r + '/' + d + ' 块。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, '分数「' + d + '/' + d + '」属于哪一种分数？',
        '假分数', ['真分数', '带分数', '既不是真分数也不是假分数'],
        '假分数的定义是「分子大于或【等于】分母」（值 ≥ 1），故 ' + d + '/' + d + '（＝ 1）属于假分数！',
        { mode: 'mc', trap: '分子等于分母误以为真分数' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, '若「a/' + d + '」是最大真分数，「b/' + d + '」是最小假分数（a、b 均为正整数），求 a ＋ b 的值：',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        '最大真分数分子 a ＝ ' + (d - 1) + '；最小假分数分子 b ＝ ' + d + '（切勿误以为是 ' + (d + 1) + '！）；a ＋ b ＝ ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: '最小假分数误以为分子为 d＋1' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, '把整数 ' + w + ' 借走 1 改写成分数形式：' + w + ' ＝ ' + (w - 1) + ' 又 □/' + d + '，方格 □ 应填多少？',
        String(d), [String(w), '1', String(d - 1)],
        '借出的 1 ＝ ' + d + '/' + d + '，故 ' + w + ' ＝ ' + (w - 1) + ' 又 ' + d + '/' + d + '。',
        { mode: 'fill', trap: '借 1 拆饼改写分母分子相同' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, '退位拆饼改写：「' + w + ' 又 ' + r + '/' + d + ' ＝ ' + (w - 1) + ' 又 □/' + d + '」，方格 □ 应填多少？',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        '从整数借 1 化作 ' + d + '/' + d + '，加上原本的 ' + r + '/' + d + ' 得 ' + newR + '/' + d + '（不是加 10！）。',
        { mode: 'fill', trap: '带分数借 1 误以为加 10' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, '把下列四个数由【小至大】排列：2、9/5、1 又 3/5、11/5（全对才给分）：',
        '1 又 3/5 ＜ 9/5 ＜ 2 ＜ 11/5',
        ['9/5 ＜ 1 又 3/5 ＜ 2 ＜ 11/5', '1 又 3/5 ＜ 2 ＜ 9/5 ＜ 11/5', '11/5 ＜ 2 ＜ 9/5 ＜ 1 又 3/5'],
        '全化作同分母假分数：1 又 3/5 ＝ 8/5、9/5、2 ＝ 10/5、11/5，由小至大即 1 又 3/5 ＜ 9/5 ＜ 2 ＜ 11/5。',
        { mode: 'mc', trap: '混合形态分数比较排序' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, '把不合规格的分数「' + w + ' 又 ' + extra + '/' + d + '」整理成标准带分数（分数部分必为最简真分数）：',
        trueW + ' 又 ' + trueR + '/' + d,
        [w + ' 又 ' + trueR + '/' + d, (trueW + 1) + ' 又 ' + trueR + '/' + d, trueW + ' 又 ' + extra + '/' + d],
        extra + '/' + d + ' ＝ 1 又 ' + trueR + '/' + d + '，加上整数 ' + w + ' 得 ' + trueW + ' 又 ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: '假分数部分进位至整数' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '（思考题）假分数「' + num + '/' + d + '」最少要加上多少个「1/' + d + '」，才可以变成最小的整数？那个整数是多少？',
        '加 ' + need + ' 个，变成整数 ' + nextW,
        ['加 ' + r + ' 个，变成整数 ' + nextW, '加 ' + need + ' 个，变成整数 ' + w, '加 ' + (need + d) + ' 个，变成整数 ' + (nextW + 1)],
        num + '/' + d + ' ＝ ' + w + ' 又 ' + r + '/' + d + '，距离下一个整数 ' + nextW + ' 还差 ' + need + '/' + d + '，即 ' + need + ' 个 1/' + d + '。',
        { mode: 'mc', trap: '补齐至下一个整数' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '（列式应用题）把 ' + kg + ' 公斤米平均分成 ' + bags + ' 袋，每袋重多少公斤？（以最简带分数作答）',
        ans + ' 公斤', [H.frac(bags, kg) + ' 公斤', Math.floor(kg / bags) + ' 公斤', (Math.floor(kg / bags) + 1) + ' 公斤'],
        '横式：' + kg + ' ÷ ' + bags + ' ＝ ' + kg + '/' + bags + ' ＝ ' + ans + ' 公斤（留意约分至最简！）。',
        { mode: 'word', trap: '除法化带分数并约分至最简' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, '附图长方形被等分了，涂色部分占全图的几分之几？（必须约分至最简）',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        '全图分 ' + pack[0] + ' 份，涂色 ' + pack[1] + ' 份，即 ' + pack[1] + '/' + pack[0] + '，约分至最简为 ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, '扩分填空：' + n + '/' + d + ' ＝ □/' + (d * k) + '，方格 □ 应填多少？',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        '分母由 ' + d + ' 乘 ' + k + ' 变 ' + (d * k) + '，分子亦乘 ' + k + '：' + n + ' × ' + k + ' ＝ ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, '扩分填空：' + n + '/' + d + ' ＝ ' + (n * k) + '/□，方格 □ 应填多少？',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        '分子乘了 ' + k + '，分母亦乘 ' + k + '：' + d + ' × ' + k + ' ＝ ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, '把分数「' + nn + '/' + dd + '」约分至最简：',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        '分子与分母同除以最大公因数 ' + k + '：' + nn + '/' + dd + ' ＝ ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, '下列哪一个分数「已经是最简分数」？',
        base, ['6/9', '8/12', '10/15'],
        base + ' 的分子与分母只有公因数 1，不能再约分；其余三项均可继续约简。', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, '下列哪一个分数与「' + base[0] + '/' + base[1] + '」相等？',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        '分子与分母同乘 ' + k + ' 得 ' + eq + '（切勿把分子分母同时「加上」同一个数！）。', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, '完成等值分数：' + n + '/' + d + ' ＝ ' + (n * k1) + '/' + (d * k1) + ' ＝ □/' + (d * k2) + '，□ 应填多少？',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        '由 ' + n + '/' + d + ' 扩分 ' + k2 + ' 倍：' + n + ' × ' + k2 + ' ＝ ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 较大', '2/3 ＝ 8/12，3/4 ＝ 9/12'],
        ['3/5', '7/10', '7/10 较大', '3/5 ＝ 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 较大', '5/6 ＝ 20/24，7/8 ＝ 21/24'],
        ['4/5', '7/10', '4/5 较大', '4/5 ＝ 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, '利用扩分比较「' + pack[0] + '」和「' + pack[1] + '」，哪一个较大？',
        pack[2], [pack[2] === pack[0] + ' 较大' ? pack[1] + ' 较大' : pack[0] + ' 较大', '两者相等', '无法比较'],
        '通分比较：' + pack[3] + '，故 ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, '把带分数「' + w + ' 又 ' + (base[0] * k) + '/' + (base[1] * k) + '」约分至最简：',
        w + ' 又 ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' 又 ' + base[0] + '/' + base[1], w + ' 又 ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' 又 ' + base[0] + '/' + base[1]],
        '约分只把分数部分的分子与分母同除以 ' + k + '，整数部分 ' + w + ' 不变，得 ' + w + ' 又 ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, '把「' + (base[0] * k) + '/' + (base[1] * k) + '」约分至最简分数：',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        '分子与分母最大公因数为 ' + k + '，同除以 ' + k + ' 得 ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, '4A 班共有 ' + tot + ' 名学生，其中 ' + part + ' 名有戴眼镜。戴眼镜的学生占全班的几分之几？（约分至最简）',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' 约分至最简得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, '把真分数「2/3」的分子和分母【同时加上 2】，变成「4/5」，分数的值有甚么变化？',
        '变大了', ['不变', '变小了', '变成原来的 2 倍'],
        '扩分只能同「乘」不能同「加」！2/3 ＝ 10/15，4/5 ＝ 12/15，同加正数令真分数变大了。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, '要把分数「' + n + '/' + d + '」的分子加上 ' + addN + '，为使分数大小不变，分母应该【加上】多少？',
        String(addD), [String(addN), String(d * k), String(k)],
        '分子由 ' + n + ' 变 ' + (n + addN) + '（乘了 ' + k + ' 倍），故分母亦须乘 ' + k + ' 变 ' + (d * k) + '，即加上 ' + (d * k) + ' － ' + d + ' ＝ ' + addD + '（切勿同加 ' + addN + '！）。',
        { mode: 'fill', trap: '分子加数求分母应加数（先转倍数）' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 分钟', '1 小时', '3/4', '45/60', '9/20', '4/5'],
        ['40 分钟', '1 小时', '2/3', '4/10', '2/5', '3/5'],
        ['25 厘米', '1 米', '1/4', '1/40', '25/100', '1/5'],
        ['600 毫升', '1 升', '3/5', '3/50', '6/10', '2/3'],
        ['750 克', '1 公斤', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '「' + pack[0] + '」是「' + pack[1] + '」的几分之几？（必须约分至最简）',
        pack[2], [pack[3], pack[4], pack[5]],
        '先化为同一单位再约分：' + pack[0] + ' ÷ ' + pack[1] + ' ＝ ' + pack[2] + '。',
        { mode: 'fill', trap: '单位换算分数约分至最简' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, '下列哪一个分数介乎「' + pack[0] + '」和「' + pack[1] + '」之间？',
        pack[2], [pack[3], pack[4], pack[5]],
        '把两端扩分至同一分母即可一眼找出介乎中间的分数是 ' + pack[2] + '。',
        { mode: 'mc', trap: '两分数之间找中间分数需扩分' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, '把「2/3、5/8、7/12」由【大至小】排列（全对才给分）：',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        '通分至分母 24：2/3 ＝ 16/24、5/8 ＝ 15/24、7/12 ＝ 14/24，故 2/3 ＞ 5/8 ＞ 7/12。',
        { mode: 'mc', trap: '异分母三数排序（通分）' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, '看附图，【空白（未涂色）】部分占全图的几分之几？（约分至最简，留心题目问空白！）',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        '空白有 ' + (pack[0] - pack[1]) + ' 份，占全图 ' + (pack[0] - pack[1]) + '/' + pack[0] + ' ＝ ' + pack[2] + '（切勿误答涂色部分 ' + pack[3] + '！）。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: '反向问空白未涂色部分' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 又 2/3'], [7, 4, '1 又 3/4'], [9, 4, '2 又 1/4'], [11, 5, '2 又 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, '把假分数「' + (base[0] * k) + '/' + (base[1] * k) + '」约分至最简，并化为带分数：',
        base[2], [base[0] + '/' + base[1], '1 又 1/' + base[1], '3 又 1/' + base[1]],
        '先同除以 ' + k + ' 得 ' + base[0] + '/' + base[1] + '，再化带分数得 ' + base[2] + '。',
        { mode: 'fill', trap: '假分数忘记化带分数或忘约简' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '（思考题）一个分数约分至最简后是「' + base[0] + '/' + base[1] + '」，而它原来分子与分母的和是 ' + sum + '。这个分数原来是多少？',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        '最简分数分子与分母和为 ' + (base[0] + base[1]) + '；扩分倍数 ＝ ' + sum + ' ÷ ' + (base[0] + base[1]) + ' ＝ ' + k + '；原分数 ＝ (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') ＝ ' + n + '/' + d + '。',
        { mode: 'word', trap: '按比例和倍还原约分前分数' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '（列式应用题）同样大小的薄饼各一个，' + p[0] + '吃了 3/4 个，' + p[1] + '吃了 9/12 个，小轩吃了 5/6 个。谁吃得最多？哪两人吃得一样多？',
        '小轩最多；' + p[0] + '和' + p[1] + '一样多',
        [p[1] + '最多；' + p[0] + '和小轩一样多', p[0] + '最多；三人都不一样', '三人吃得一样多'],
        '通分至 12：3/4 ＝ 9/12（故 ' + p[0] + ' 与 ' + p[1] + ' 一样多），而 5/6 ＝ 10/12 最大，故小轩最多！',
        { mode: 'mc', trap: '等值分数辨识兼三方比较' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, '计算：' + pack[1] + '/' + pack[0] + ' ＋ ' + pack[2] + '/' + pack[0] + ' ＝（约分至最简）',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        '同分母加法分母不变、分子相加：(' + pack[1] + '＋' + pack[2] + ')/' + pack[0] + ' ＝ ' + (pack[1] + pack[2]) + '/' + pack[0] + ' ＝ ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, '计算：' + pack[1] + '/' + pack[0] + ' － ' + pack[2] + '/' + pack[0] + ' ＝（约分至最简）',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' － ' + pack[2] + ')/' + pack[0] + ' ＝ ' + (pack[1] - pack[2]) + '/' + pack[0] + ' ＝ ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, '计算：1 － ' + n + '/' + d + ' ＝',
        ans, [n + '/' + d, '1 又 ' + n + '/' + d, H.frac(d - n + 1, d)],
        '把 1 化为 ' + d + '/' + d + '：' + d + '/' + d + ' － ' + n + '/' + d + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, '计算：' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＝（以最简带分数作答）',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        '分子相加得 ' + (a + b) + '/' + d + '，化为最简带分数得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, '计算：' + w1 + ' 又 ' + a + '/' + d + ' ＋ ' + w2 + ' 又 ' + b + '/' + d + ' ＝（约分至最简）',
        ans, [(w1 + w2) + ' 又 ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        '整数加整数，分数加分数：(' + w1 + '＋' + w2 + ') ＋ (' + a + '＋' + b + ')/' + d + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, '计算：' + w1 + ' 又 ' + a + '/' + d + ' ＋ ' + w2 + ' 又 ' + b + '/' + d + ' ＝（以最简带分数作答）',
        ans, [(w1 + w2) + ' 又 ' + (a + b) + '/' + d, (w1 + w2) + ' 又 ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        '整数得 ' + (w1 + w2) + '，分数得 ' + (a + b) + '/' + d + '（满 1 要进位！），整理并约简得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, '计算：' + w1 + ' 又 ' + a + '/' + d + ' － ' + w2 + ' 又 ' + b + '/' + d + ' ＝（约分至最简）',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        '整数相减得 ' + (w1 - w2) + '，分子相减得 ' + (a - b) + '/' + d + '，约简后得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' 又 ' + (d - r) + '/' + d;
      return H.mkQ(1, '计算：' + w1 + ' － ' + w2 + ' 又 ' + r + '/' + d + ' ＝',
        ans, [(w1 - w2) + ' 又 ' + r + '/' + d, (w1 - w2) + ' 又 ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' 又 ' + r + '/' + d],
        '把 ' + w1 + ' 拆成 ' + (w1 - 1) + ' 又 ' + d + '/' + d + '，再减 ' + w2 + ' 又 ' + r + '/' + d + ' ＝ ' + ans + '（切勿漏退 1！）。', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, '计算：' + a + '/' + d + ' ＋ ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝（以最简带分数作答）',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' ＋ ' + b + ' ＋ ' + c + ')/' + d + ' ＝ ' + (a + b + c) + '/' + d + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, '计算：' + a + '/' + d + ' － ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝（约分至最简）',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        '由左至右计算：(' + a + ' － ' + b + ' ＋ ' + c + ')/' + d + ' ＝ ' + totN + '/' + d + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, '红绳长 ' + w1 + ' 又 ' + a + '/' + d + ' 米，蓝绳长 ' + w2 + ' 又 ' + b + '/' + d + ' 米，两条绳合共长多少米？（约分至最简）',
        ans + ' 米', [(w1 + w2) + ' 又 6/8 米', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' 米', (w1 + w2 + 1) + ' 米'],
        '(' + w1 + '＋' + w2 + ') ＋ (3＋3)/8 ＝ ' + (w1 + w2) + ' 又 6/8 ＝ ' + ans + ' 米。', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, '瓶内有 ' + w + ' 又 ' + r + '/' + d + ' 升橙汁，喝去 ' + drink + '/' + d + ' 升后，还余橙汁多少升？',
        w + ' 又 ' + (r - drink) + '/' + d + ' 升', [(w - 1) + ' 又 ' + (r - drink) + '/' + d + ' 升', w + ' 又 ' + (r + drink) + '/' + d + ' 升', (r - drink) + '/' + d + ' 升'],
        w + ' 又 ' + r + '/' + d + ' － ' + drink + '/' + d + ' ＝ ' + w + ' 又 ' + (r - drink) + '/' + d + ' 升。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, '计算：' + w1 + ' 又 ' + a + '/' + d + ' － ' + w2 + ' 又 ' + b + '/' + d + ' ＝（小心分子不够减须退位拆饼！）',
        ans, [(w1 - w2) + ' 又 ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        '分子 ' + a + ' ＜ ' + b + '，须借 1 拆饼：' + w1 + ' 又 ' + a + '/' + d + ' ＝ ' + (w1 - 1) + ' 又 ' + (a + d) + '/' + d + '，减去 ' + w2 + ' 又 ' + b + '/' + d + ' 得 ' + ans + '（切勿倒转用 ' + b + ' － ' + a + '！）。',
        { mode: 'fill', trap: '带分数退位减法误倒转减分子' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, '计算：' + wTot + ' － (' + wSub + ' 又 ' + b + '/' + d + ' ＋ ' + c + '/' + d + ') ＝',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        '先算括号内 ＝ ' + wSub + ' 又 ' + (b + c) + '/' + d + '，再由 ' + wTot + ' 退位减去，得 ' + ans + '。',
        { mode: 'fill', trap: '括号外减号展开未变号' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, '计算：' + a + '/' + d + ' － ' + b + '/' + d + ' ＋ ' + c + '/' + d + ' ＝（留心不可先算 ' + b + '/' + d + ' ＋ ' + c + '/' + d + '！）',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        '加减同级须由左至右：' + a + '/' + d + ' － ' + b + '/' + d + ' ＝ ' + (a - b) + '/' + d + '，再加 ' + c + '/' + d + ' ＝ ' + ans + '。',
        { mode: 'fill', trap: '同级加减误先算右边加法' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + '的书包重 ' + w1 + ' 又 ' + a + '/' + d + ' 公斤，比' + p[1] + '的书包「重」1 又 ' + b + '/' + d + ' 公斤。' + p[1] + '的书包重多少公斤？（约分至最简）',
        ans + ' 公斤', [H.mixedFrac(w1 * d + a + d + b, d) + ' 公斤', H.mixedFrac(diffN + d, d) + ' 公斤', (w1 - 1) + ' 又 1/4 公斤'],
        p[0] + '较重，故' + p[1] + '较轻，用减法：' + w1 + ' 又 ' + a + '/' + d + ' － 1 又 ' + b + '/' + d + ' ＝ ' + ans + ' 公斤（见「重」切勿误用加法！）。',
        { mode: 'fill', trap: '逆向比较见重反减兼退位' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, '一条长 ' + orig + ' 米的丝带，先剪去 ' + u1 + '/' + d + ' 米，再剪去 ' + u2 + '/' + d + ' 米，还余多少米？（约分至最简）',
        ans + ' 米', [H.mixedFrac(orig * d - u1, d) + ' 米', H.mixedFrac(remN + d, d) + ' 米', (orig - 1) + ' 又 2/3 米'],
        '共剪去 10/6 ＝ 1 又 2/3 米；还余 ' + orig + ' － 1 又 2/3 ＝ ' + ans + ' 米。',
        { mode: 'fill', trap: '连减两分数后退位兼约简' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, '巧算：' + w1 + ' 又 ' + a + '/' + d + ' － ' + w2 + ' 又 ' + b + '/' + d + ' ＋ ' + w3 + ' 又 ' + c + '/' + d + ' ＝',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        '带符号搬家先凑整：(' + w1 + ' 又 2/7 ＋ ' + w3 + ' 又 5/7) － ' + w2 + ' 又 4/7 ＝ ' + (w1 + w3 + 1) + ' － ' + w2 + ' 又 4/7 ＝ ' + ans + '。',
        { mode: 'fill', trap: '带符号交换凑整再退位减' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '（列式应用题）一个空水桶的容量是 ' + cap + ' 升。妈妈先倒入 ' + w1 + ' 又 ' + a + '/' + d + ' 升水，再倒入 ' + w2 + ' 又 ' + b + '/' + d + ' 升水。要把水桶刚好注满，还须再倒入多少升水？（必须用括号列式，并约分至最简）',
        ans + ' 升', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' 升', H.mixedFrac(remN + d, d) + ' 升', H.mixedFrac(remN + 2, d) + ' 升'],
        '横式：' + cap + ' － (' + w1 + ' 又 ' + a + '/' + d + ' ＋ ' + w2 + ' 又 ' + b + '/' + d + ') ＝ ' + cap + ' － 4 又 3/5 ＝ ' + ans + ' 升。',
        { mode: 'word', trap: '括号连加退位减兼约分至最简' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '（列式应用题）把一条长 ' + w1 + ' 又 ' + a + '/' + d + ' 米的麻绳和一条长 ' + w2 + ' 又 ' + b + '/' + d + ' 米的麻绳绑在一起，打结处共用了 ' + knot + '/' + d + ' 米。绑成后长绳的总长度是多少米？（约分至最简）',
        ans + ' 米', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' 米', H.mixedFrac(totN - knot, d) + ' 米', H.mixedFrac(totN + d, d) + ' 米'],
        '横式：' + w1 + ' 又 ' + a + '/' + d + ' ＋ ' + w2 + ' 又 ' + b + '/' + d + ' － ' + knot + '/' + d + ' ＝ ' + ans + ' 米（留意不要忘减打结用去的长度！）。',
        { mode: 'word', trap: '接驳打结须扣减消耗长度' });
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
      var ans = wRead + '点' + ch[d1] + ch[d2];
      var bad1 = wRead + '点' + ch[d1] + '十' + ch[d2];
      return H.mkQ(1, '小数「' + w + '.' + d1 + d2 + '」的正确中文读法是甚么？',
        ans, [bad1, wRead + '点零' + ch[d1] + ch[d2], ch[d1] + ch[d2] + '点' + wRead],
        '小数点后的数字必须逐个读出（不可读作「几十几」）：读作「' + ans + '」。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, '在小数「' + a + '.' + b + c + '」中，哪一个数字在「十分位」？',
        String(b), [String(c), String(a), '0'],
        '小数点右面第 1 位是十分位，故是数字 ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, '在小数「' + a + '.' + b + c + '」中，数字「' + c + '」所代表的数值是多少？',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' 在百分位（小数点后第 2 位），代表 ' + c + ' 个 0.01，即 0.0' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, '由 ' + t + ' 个十、' + u + ' 个一、' + d1 + ' 个 0.1 和 ' + d2 + ' 个 0.01 组成的数是多少？',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        '按位值对齐写出：' + (t * 10) + ' ＋ ' + u + ' ＋ 0.' + d1 + ' ＋ 0.0' + d2 + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, '下列哪一个小数与「' + w + '.' + d1 + '」的值相等？',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        '小数末尾添上或删去「0」，小数大小不变（' + w + '.' + d1 + ' ＝ ' + w + '.' + d1 + '0）；但中间插 0 会改变大小！', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, '把小数「' + w + '.' + d1 + '00」化为最简小数写法：',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        '删去小数末尾多余的 0，得 ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, '把小数「' + pack[0] + '」化为最简分数：',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' 写成分数再约分至最简得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, '把「' + dollars + ' 元 ' + cents + ' 仙」用「元」作单位的小数表示（保留两位小数）：',
        ans + ' 元', [dollars + '.' + cents + ' 元', (dollars + cents / 10).toFixed(2) + ' 元', (dollars * 10 + cents / 10).toFixed(2) + ' 元'],
        '1 元 ＝ 100 仙，' + cents + ' 仙 ＝ ' + (cents / 100).toFixed(2) + ' 元，故合共 ' + ans + ' 元。', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, '把「' + m + ' 米 ' + cm + ' 厘米」用「米」作单位的小数表示：',
        ans + ' 米', [H.fmt(m + cm / 10, 2) + ' 米', (m * 100 + cm) + ' 米', H.fmt(m + cm / 1000, 3) + ' 米'],
        '1 米 ＝ 100 厘米，' + cm + ' 厘米 ＝ ' + (cm / 100) + ' 米，合共 ' + ans + ' 米。', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, '比较「' + x + '」与「' + y + '」，哪一个小数较大？',
        x + ' 较大', [y + ' 较大', '两者一样大', '无法比较'],
        '先比十分位：' + x + ' ＝ ' + x + '0，十分位 ' + a + ' ＞ ' + b + '，故 ' + x + ' 较大（切勿以为位数多就较大！）。', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, '小数「' + w + '.' + d1 + d2 + '」合共包含多少个 0.01？',
        cnt + ' 个', [d2 + ' 个', (d1 * 10 + d2) + ' 个', (cnt * 10) + ' 个'],
        '1 ＝ 100 个 0.01，0.1 ＝ 10 个 0.01，故共有 ' + cnt + ' 个 0.01。', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, '一个数由 ' + w + ' 个一和 ' + c + ' 个 0.01 组成，写作小数是多少？',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        '十分位没有数字必须补 0 占位：' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, '把下列哪一个小数中的所有「0」删去后，它的数值「会改变」？',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' 中的 0 在十分位（中间占位），删去会变成 ' + w + '.' + d + '，数值变大了！其余三项的 0 都在末尾。',
        { mode: 'mc', trap: '中间零不可删去，末尾零才可删' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, '把「' + c + '、' + a + '、' + d + '、' + b + '」由【小至大】排列（全对才给分）：',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        '把 ' + c + ' 补零看作 ' + c + '0，逐位比较得 ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: '一位小数误当小于两位小数' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, '100 米短跑决赛中，' + p[0] + '跑了 ' + t2 + ' 秒，' + p[1] + '跑了 ' + t1 + ' 秒，' + p[2] + '跑了 ' + t3 + ' 秒。谁是冠军？',
        p[1], [p[0], p[2], p[0] + '和' + p[1] + '并列冠军'],
        '赛跑时间越少越快！13.85 ＜ 13.90 ＜ 14.02，故 ' + p[1] + ' 是冠军（切勿误选数字最大的！）。',
        { mode: 'mc', trap: '赛跑时间越小越快' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, '介乎「0.5」和「0.6」之间（不包括 0.5 和 0.6），共有多少个「两位小数」？',
        '9 个', ['0 个', '10 个', '无限多个'],
        '0.51、0.52、0.53、0.54、0.55、0.56、0.57、0.58、0.59，刚好 9 个两位小数（若不限小数位数则有无限多个）。',
        { mode: 'mc', trap: '两位小数个数（9 个，勿误答 0 或 10）' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, '把「' + m + ' 米 ' + cm + ' 厘米」写成以「米」为单位的小数，正确答案是甚么？',
        m + '.0' + cm + ' 米', [m + '.' + cm + ' 米', m + '.' + cm + '0 米', '0.' + m + cm + ' 米'],
        cm + ' 厘米 ＝ ' + cm + '/100 米 ＝ 0.0' + cm + ' 米，十分位须补 0，得 ' + m + '.0' + cm + ' 米（' + m + '.' + cm + ' 米是 ' + m + ' 米 ' + (cm * 10) + ' 厘米！）。',
        { mode: 'mc', trap: '个位厘米化米漏补十分位 0' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, '在小数「' + d + '.0' + d + '」中，个位的「' + d + '」是百分位的「' + d + '」的多少倍？',
        '100 倍', ['10 倍', '1000 倍', '1 倍'],
        '个位代表 ' + d + '，百分位代表 0.0' + d + '，相隔两位（10 × 10），故是 100 倍！',
        { mode: 'mc', trap: '跨两位值为 100 倍而非 10 倍' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '（思考题）用数字卡「0、3、5、8」和小数点各一次，组成一个「大于 3 的最小两位小数」，这个小数是多少？',
        '30.58', ['3.058', '35.08', '3.58'],
        '必须是「两位小数」（小数点后刚好两位）且用齐四张卡，故整数部分有两位；要大于 3 且最小，整数取最小两位数 30，小数取 58，得 30.58（3.058 是三位小数不合要求！）。',
        { mode: 'mc', trap: '限定两位小数且用尽 4 张卡' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '（应用题）立定跳远比赛中，' + p[0] + '跳了 1.65 米，' + p[1] + '跳了 1.7 米，' + p[2] + '跳了 1 米 68 厘米。请由高至低排出冠、亚、季军（全对才给分）：',
        p[1] + '（冠）、' + p[2] + '（亚）、' + p[0] + '（季）',
        [p[2] + '（冠）、' + p[0] + '（亚）、' + p[1] + '（季）', p[0] + '（冠）、' + p[2] + '（亚）、' + p[1] + '（季）', p[1] + '（冠）、' + p[0] + '（亚）、' + p[2] + '（季）'],
        '全化成米：' + p[1] + ' 1.70 米 ＞ ' + p[2] + ' 1.68 米 ＞ ' + p[0] + ' 1.65 米（跳远距离越远名次越高！）。',
        { mode: 'mc', trap: '单位统一与一位小数补零比较' });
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
      return H.mkQ(1, '计算：' + a.toFixed(1) + ' ＋ ' + b.toFixed(1) + ' ＝',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        '小数点对齐相加：' + a.toFixed(1) + ' ＋ ' + b.toFixed(1) + ' ＝ ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '计算：' + a.toFixed(2) + ' ＋ ' + b.toFixed(2) + ' ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        '小数点对齐逐位相加，末尾如有 0 可化简，得 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, '计算：' + a.toFixed(1) + ' － ' + b.toFixed(1) + ' ＝',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        '小数点对齐，十分位不够减须向个位退 1：' + a.toFixed(1) + ' － ' + b.toFixed(1) + ' ＝ ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, '计算：' + a.toFixed(2) + ' － ' + b.toFixed(2) + ' ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        '小数点对齐退位相减，得 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝（小心小数点对齐，不是末尾对齐！）',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        '把 ' + a + ' 写作 ' + a.toFixed(2) + ' 对齐小数点相加：' + a.toFixed(2) + ' ＋ ' + b + ' ＝ ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        '整数小数点在个位右边（' + a + '.00），对齐相加得 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + '买了一件 ' + p1.toFixed(1) + ' 元的' + i1 + '和一件 ' + p2.toFixed(1) + ' 元的' + i2 + '，共须付多少元？',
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
        '先把 ' + a + ' ＋ ' + c + ' 凑成 10，再加 ' + b + ' 得 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '计算：' + a.toFixed(2) + ' ＋ ' + b.toFixed(2) + ' ＝（删去末尾多余的 0）',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' ＋ ' + b.toFixed(2) + ' ＝ ' + ans.toFixed(2) + '，删去末尾 0 后得 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, '巧算：' + a + ' － ' + b.toFixed(2) + ' － ' + c.toFixed(2) + ' ＝',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        '连减两数 ＝ 减去两数之和：' + a + ' － (' + b.toFixed(2) + ' ＋ ' + c.toFixed(2) + ') ＝ ' + a + ' － 5 ＝ ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, '下列哪个整数最接近「' + a + ' ＋ ' + b + '」的结果？',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + '，总和约为 ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, '计算：' + a + ' － ' + b.toFixed(2) + ' ＝（小心补 .00 连续退位！）',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        '必须把 ' + a + ' 补写作 ' + a + '.00 再相减：' + a + '.00 － ' + b.toFixed(2) + ' ＝ ' + H.fmt(ans, 2) + '（最常错：直接抄落小数部分而不退位！）。',
        { mode: 'fill', trap: '整数减小数漏补 .00 退位' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, '计算：' + a.toFixed(1) + ' － ' + b.toFixed(2) + ' ＝（记得先在被减数百分位补 0！）',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        '把 ' + a.toFixed(1) + ' 写成 ' + a.toFixed(2) + ' 再退位相减：' + a.toFixed(2) + ' － ' + b.toFixed(2) + ' ＝ ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: '一位减两位漏补百分位 0' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + '有 ' + a.toFixed(1) + ' 元，比' + p[1] + '「少」' + diff.toFixed(2) + ' 元。' + p[1] + '有多少元？',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + '比' + p[1] + '少，即' + p[1] + '较多，用加法：' + a.toFixed(1) + ' ＋ ' + diff.toFixed(2) + ' ＝ ' + H.fmt(b, 2) + ' 元（见「少」勿误减！）。',
        { mode: 'fill', trap: '逆向比较见少反加' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, '一瓶果汁原有 ' + L + ' 升，妈妈再倒入 ' + ml + ' 毫升。现在瓶内共有果汁多少「升」？',
        H.fmt(ans, 2) + ' 升', [H.fmt(H.rd(L + ml, 2), 2) + ' 升', H.fmt(H.rd(L + ml / 100, 2), 2) + ' 升', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' 升'],
        '先统一单位：' + ml + ' 毫升 ＝ ' + (ml / 1000) + ' 升；合共 ' + L + ' ＋ ' + (ml / 1000) + ' ＝ ' + H.fmt(ans, 2) + ' 升。',
        { mode: 'fill', trap: '升与毫升未换算直接相加' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, '计算：' + a + ' － (' + b.toFixed(2) + ' ＋ ' + c.toFixed(1) + ') ＝',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        '先计括号：' + b.toFixed(2) + ' ＋ ' + c.toFixed(2) + ' ＝ ' + H.fmt(b + c, 2) + '；再算 ' + a + '.00 － ' + H.fmt(b + c, 2) + ' ＝ ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: '拆括号未变号兼整数退位' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, '小晴计算「' + a + ' ＋ ' + b + '」时，不小心把 ' + b + ' 的小数点漏看了向右移一位，当成 ' + (b * 10).toFixed(1) + ' 来加。她算出的错误答案比正确答案大了多少？',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        '错误答案 ＝ ' + wrong + '，正确答案 ＝ ' + right + '；大了 ' + wrong + ' － ' + right + ' ＝ ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: '看错小数点求差额' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '（列式应用题）' + name + '在书店买了一本 ' + p1.toFixed(1) + ' 元的故事书和一个 ' + p2.toFixed(1) + ' 元的笔袋，结帐时使用一张 10 元现金券（总价减 10 元）。她付 100 元纸币，应找回多少元？（必须用括号列式）',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        '横式：100 － (' + p1.toFixed(1) + ' ＋ ' + p2.toFixed(1) + ' － 10) ＝ 100 － ' + H.fmt(net, 1) + ' ＝ ' + H.fmt(change, 1) + ' 元。',
        { mode: 'word', trap: '现金券折减与括号找回' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '（列式应用题）一桶花生油连桶共重 ' + full.toFixed(2) + ' 公斤，用去「一半」花生油后，连桶共重 ' + half.toFixed(2) + ' 公斤。原来桶内有花生油多少公斤？空桶重多少公斤？',
        '花生油 ' + H.fmt(oil, 1) + ' 公斤，空桶 ' + empty.toFixed(2) + ' 公斤',
        ['花生油 ' + H.fmt(oil / 2, 1) + ' 公斤，空桶 ' + empty.toFixed(2) + ' 公斤',
         '花生油 ' + H.fmt(oil, 1) + ' 公斤，空桶 ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' 公斤',
         '花生油 ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' 公斤，空桶 ' + empty.toFixed(2) + ' 公斤'],
        '一半油重 ＝ ' + full.toFixed(2) + ' － ' + half.toFixed(2) + ' ＝ ' + H.fmt(oil / 2, 1) + ' 公斤；全桶油重 ＝ ' + H.fmt(oil / 2, 1) + ' ＋ ' + H.fmt(oil / 2, 1) + ' ＝ ' + H.fmt(oil, 1) + ' 公斤；空桶 ＝ ' + full.toFixed(2) + ' － ' + H.fmt(oil, 1) + ' ＝ ' + empty.toFixed(2) + ' 公斤。',
        { mode: 'word', trap: '连桶重减半油重不减桶重' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, '看附图，计算这个长方形的周长：',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        '长方形周长 ＝ (长 ＋ 阔) × 2 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, '看附图，计算这个正方形的周长：',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        '正方形周长 ＝ 边长 × 4 ＝ ' + s + ' × 4 ＝ ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, '一个正方形手帕的周长是 ' + p + ' 厘米，它的边长是多少厘米？',
        s + ' 厘米', [(p / 2) + ' 厘米', (p - 4) + ' 厘米', (s * s) + ' 厘米'],
        '正方形边长 ＝ 周长 ÷ 4 ＝ ' + p + ' ÷ 4 ＝ ' + s + ' 厘米。', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, '一个长方形画框的周长是 ' + p + ' cm，长是 ' + L + ' cm，它的阔是多少 cm？',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        '长 ＋ 阔 ＝ ' + p + ' ÷ 2 ＝ ' + (L + W) + ' cm；阔 ＝ ' + (L + W) + ' － ' + L + ' ＝ ' + W + ' cm（切勿忘除 2！）。', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, '看附图的 L 形多边形（所有角均为直角），运用边长平移法求它的周长：',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        '把凹角的水平与垂直短边向外平移，刚好补成一个长 ' + L + ' cm、阔 ' + W + ' cm 的完整长方形！周长 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, '长方形篮球场长 ' + L + ' 米、阔 ' + W + ' 米，浩然沿球场外围跑了 ' + laps + ' 圈，共跑了多少米？',
        tot + ' 米', [p + ' 米', ((L + W) * laps) + ' 米', (L * W * laps) + ' 米'],
        '1 圈周长 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' 米；' + laps + ' 圈 ＝ ' + p + ' × ' + laps + ' ＝ ' + tot + ' 米。', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, '一个长方形阔 ' + W + ' 厘米，长是阔的 2 倍，它的周长是多少厘米？',
        p + ' 厘米', [(L + W) + ' 厘米', (W * 4) + ' 厘米', (L * W) + ' 厘米'],
        '长 ＝ ' + W + ' × 2 ＝ ' + L + ' 厘米；周长 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' 厘米。', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, '一个不规则四边形的四条边分别长 ' + a + ' cm、' + b + ' cm、' + c + ' cm 和 ' + d + ' cm，它的周长是多少 cm？',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        '把四条外围边长相加：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＋ ' + d + ' ＝ ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? '正五边形' : (sides === 6 ? '正六边形' : '正八边形');
      return H.mkQ(1, '一个' + sName + '的每条边都长 ' + len + ' cm，它的周长是多少 cm？',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + '有 ' + sides + ' 条等长的边，周长 ＝ ' + len + ' × ' + sides + ' ＝ ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, '关于「周长」的概念，下列哪一句描述是「正确」的？',
        '周长是封闭平面图形外围边线的总长度，用长度单位（如 cm、m）量度',
        ['周长是图形内部占据的大小，用 cm² 量度', '周长较大的长方形，面积一定也较大', '图形内部的分隔线也要计入周长'],
        '周长只计算图形「最外围」一圈的总长度，单位为 cm 或 m（不是 cm²），亦不可加入内部线条。', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, '一张长方形书桌阔 ' + W + ' cm，长比阔多 ' + d + ' cm，书桌面的周长是多少 cm？',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        '长 ＝ ' + W + ' ＋ ' + d + ' ＝ ' + L + ' cm；周长 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, '把两个边长各为 ' + s + ' cm 的正方形并排拼成一个大长方形，这个大长方形的周长是多少 cm？',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        '新长方形长 ' + (2 * s) + ' cm、阔 ' + s + ' cm，周长 ＝ (' + (2 * s) + ' ＋ ' + s + ') × 2 ＝ ' + p + ' cm（贴合处 2 条边藏在内部不算周长！）。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, '看附图的「凹字形」多边形（所有角皆直角），求它的周长：（小心顶部两条凹入的垂直边！）',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        '外框长方形周长 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + (2 * (L + W)) + ' cm；顶部横底上移补平后，还多出左右 2 条深 ' + nd + ' cm 的凹边，故总周长 ＝ ' + (2 * (L + W)) + ' ＋ 2 × ' + nd + ' ＝ ' + p + ' cm！',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: '凹字形周长漏加两条凹入边' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, '花农靠著一道长墙围出一个长 ' + L + ' 米、阔 ' + W + ' 米的长方形花圃（靠墙一面不需围网）。最少需用多少米围网？',
        minFence + ' 米', [(2 * (L + W)) + ' 米', (2 * L + W) + ' 米', (L + W) + ' 米'],
        '把较长的一边（' + L + ' 米）靠墙最省网：最少需围 1 条长 ＋ 2 条阔 ＝ ' + L + ' ＋ ' + W + ' × 2 ＝ ' + minFence + ' 米！',
        { mode: 'fill', trap: '靠墙围栏只围 3 边（长边靠墙最省）' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, '把一条刚好围成长 ' + L + ' cm、阔 ' + W + ' cm 长方形的铁线拆开，重新围成一个正方形。这个正方形的边长是多少 cm？',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        '铁线总长（周长）不变 ＝ (' + L + ' ＋ ' + W + ') × 2 ＝ ' + p + ' cm；正方形边长 ＝ ' + p + ' ÷ 4 ＝ ' + s + ' cm。',
        { mode: 'fill', trap: '重折图形周长不变' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, '从一张边长 ' + big + ' cm 的正方形纸一角，剪去一个边长 ' + cut + ' cm 的小正方形。余下 L 形纸张的「周长」是多少 cm？',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        '角上剪去小正方形后，缺口两条新边刚好等于剪去的两条外边，平移后周长完全不变，仍是 ' + big + ' × 4 ＝ ' + p + ' cm！',
        { mode: 'fill', trap: '剪角误以为周长变短' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, '一块长方形告示板长 ' + L_m + ' 米、阔 ' + W_cm + ' 厘米，要在外框贴一圈花边，共需花边多少「厘米」？',
        p + ' 厘米', [Math.round(2 * (L_m + W_cm)) + ' 厘米', (L_cm + W_cm) + ' 厘米', (p / 100) + ' 厘米'],
        L_m + ' 米 ＝ ' + L_cm + ' 厘米；周长 ＝ (' + L_cm + ' ＋ ' + W_cm + ') × 2 ＝ ' + p + ' 厘米。',
        { mode: 'fill', trap: '米与厘米未换算求周长' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, '把一张长 ' + L + ' cm、阔 ' + W + ' cm 的长方形纸，沿平行于「阔」的中线一剪为二，变成两个小长方形。这两个小长方形的周长总和比原来多了多少 cm？',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        '剪一刀多出 2 条长 ' + W + ' cm 的新切边，故总周长增加 ' + W + ' × 2 ＝ ' + (2 * W) + ' cm！',
        { mode: 'fill', trap: '剪开增加两条切边长度' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '（列式应用题）从一张长 ' + L + ' cm、阔 ' + W + ' cm 的长方形卡纸中，剪去一个最大的正方形。求余下小长方形的周长是多少 cm？',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        '最大正方形边长 ＝ ' + W + ' cm；余下小长方形两边为 ' + W + ' cm 和 (' + L + ' － ' + W + ') ＝ ' + remW + ' cm；周长 ＝ (' + W + ' ＋ ' + remW + ') × 2 ＝ ' + remP + ' cm。',
        { mode: 'word', trap: '余下长方形周长不可用大周长减小周长' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '（思考题）用 3 个完全相同的小长方形（长 ' + L + ' cm、阔 ' + w + ' cm）并排拼成一个大正方形。每个小长方形的周长与拼成的大正方形周长相差多少 cm？',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        '大正方形边长 ＝ ' + L + ' cm，周长 ＝ ' + L + ' × 4 ＝ ' + bigP + ' cm；小长方形周长 ＝ (' + L + ' ＋ ' + w + ') × 2 ＝ ' + smallP + ' cm；相差 ＝ ' + bigP + ' － ' + smallP + ' ＝ ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: '拼图长阔关是与周长比较' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, '看附图，计算这个长方形的面积：',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        '长方形面积 ＝ 长 × 阔 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, '看附图，计算这个正方形的面积：',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        '正方形面积 ＝ 边长 × 边长 ＝ ' + s + ' × ' + s + ' ＝ ' + area + ' cm²（切勿乘 4！）。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['一间课室的地面面积', '平方米（m²）', '平方厘米（cm²）', '米（m）', '厘米（cm）'],
        ['一张八达通卡的面积', '平方厘米（cm²）', '平方米（m²）', '厘米（cm）', '米（m）'],
        ['一个篮球场的面积', '平方米（m²）', '平方厘米（cm²）', '米（m）', '公里（km）'],
        ['一本数学作业簿封面的面积', '平方厘米（cm²）', '平方米（m²）', '厘米（cm）', '毫米（mm）']
      ]);
      return H.mkQ(1, '量度「' + pack[0] + '」，最适合使用哪一个单位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '房间／球场等大面积用平方米（m²）；卡片／书本封面用平方厘米（cm²）。', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, '一个长方形海报的面积是 ' + area + ' cm²，长是 ' + L + ' cm，它的阔是多少 cm？',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        '阔 ＝ 面积 ÷ 长 ＝ ' + area + ' ÷ ' + L + ' ＝ ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, '一个正方形地砖的面积是 ' + area + ' 平方厘米，它的边长是多少厘米？',
        s + ' 厘米', [(area / 4) + ' 厘米', (area / 2) + ' 厘米', (s + 1) + ' 厘米'],
        '因为 ' + s + ' × ' + s + ' ＝ ' + area + '，故边长是 ' + s + ' 厘米（切勿把面积除以 4！）。', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, '一间长方形电脑室长 ' + L + ' 米、阔 ' + W + ' 米，它的地面面积是多少平方米？',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        '面积 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, '在每格面积为 1 cm² 的方格纸上，一个图案占了 ' + cnt + ' 个完整方格和 4 个半格，这个图案的面积是多少 cm²？',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '4 个半格合成 2 个整格，总面积 ＝ ' + cnt + ' ＋ 2 ＝ ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, '一个长方形阔 ' + W + ' cm，长是阔的 3 倍，它的面积是多少 cm²？',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        '长 ＝ ' + W + ' × 3 ＝ ' + L + ' cm；面积 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, '把 2 张长 ' + L + ' cm、阔 ' + W + ' cm 的长方形贴纸无重叠拼合，总面积是多少 cm²？',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        '面积无重叠直接相加：' + (L * W) + ' × 2 ＝ ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, '客厅长 ' + L + ' 米、阔 ' + W + ' 米，铺木地板每平方米收费 ' + rate + ' 元，共须付多少元？',
        cost + ' 元', [(2 * (L + W) * rate) + ' 元', (area + rate) + ' 元', (cost + rate) + ' 元'],
        '面积 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' m²；费用 ＝ ' + area + ' × ' + rate + ' ＝ ' + cost + ' 元。', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, '一个边长 8 cm 的正方形和一个长 10 cm、阔 6 cm 的长方形，它们周长相同（都是 32 cm）。哪一个的面积较大？大多少 cm²？',
        '正方形较大，大 4 cm²', ['长方形较大，大 4 cm²', '两者面积相等', '正方形较大，大 8 cm²'],
        '正方形面积 ＝ 8 × 8 ＝ 64 cm²；长方形面积 ＝ 10 × 6 ＝ 60 cm²；周长相等时，正方形面积最大（大 4 cm²）。', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, '把一个正方形的边长扩大至原来的 ' + k + ' 倍，它的面积会变成原来的多少倍？',
        (k * k) + ' 倍', [k + ' 倍', (k * 4) + ' 倍', (k * 2) + ' 倍'],
        '新面积 ＝ (' + k + 'a) × (' + k + 'a) ＝ ' + (k * k) + 'a²，即原来的 ' + (k * k) + ' 倍！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' 平方米（' + m2 + ' m²）等于多少平方厘米（cm²）？（小心进率不是 100！）',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m ＝ 100 cm，故 1 m² ＝ 100 × 100 ＝ 10,000 cm²；' + m2 + ' m² ＝ ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: '平方米化平方厘米误当 100 倍' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, '一个正方形花圃的「周长」是 ' + p + ' 米，它的「面积」是多少平方米？',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        '先由周长求边长 ＝ ' + p + ' ÷ 4 ＝ ' + s + ' 米；再求面积 ＝ ' + s + ' × ' + s + ' ＝ ' + area + ' m²。',
        { mode: 'fill', trap: '周长反推正方形面积' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, '一个长方形的周长是 ' + p + ' cm，长是 ' + L + ' cm，它的面积是多少 cm²？',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        '阔 ＝ ' + p + ' ÷ 2 － ' + L + ' ＝ ' + W + ' cm；面积 ＝ ' + L + ' × ' + W + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', trap: '长方形周长反推阔漏除 2 再求面积' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, '一张正方形手工纸的面积是 ' + area + ' 平方厘米，它的「周长」是多少厘米？',
        p + ' 厘米', [s + ' 厘米', (area / 2) + ' 厘米', (area) + ' 厘米'],
        '先由 ' + s + ' × ' + s + ' ＝ ' + area + ' 找出边长 ' + s + ' cm；周长 ＝ ' + s + ' × 4 ＝ ' + p + ' 厘米。',
        { mode: 'fill', trap: '面积反推周长' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, '一张长方形长台长 ' + L_m + ' 米、阔 ' + W_cm + ' 厘米，台面面积是多少平方厘米？',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' 米 ＝ ' + Math.round(L_m * 100) + ' 厘米；面积 ＝ ' + Math.round(L_m * 100) + ' × ' + W_cm + ' ＝ ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: '米与厘米未统一求面积' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, '从一张长 ' + L + ' cm、阔 ' + W + ' cm 的长方形纸中剪去一个最大的正方形，余下纸张的面积是多少 cm²？',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        '最大正方形边长 ＝ 阔 ' + W + ' cm；余下面积 ＝ ' + L + ' × ' + W + ' － ' + W + ' × ' + W + ' ＝ (' + L + ' － ' + W + ') × ' + W + ' ＝ ' + rem + ' cm²。',
        { mode: 'fill', trap: '剪最大正方形问余下面积' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '（列式应用题）一间长方形厨房长 ' + L_m + ' 米、阔 ' + W_m + ' 米，要用边长 ' + tileCm + ' 厘米的正方形地砖铺满地面。一共需要多少块地砖？',
        tiles + ' 块', [(L_m * W_m) + ' 块', (tiles / 100) + ' 块', Math.round((L_m * W_m * 100) / tileCm) + ' 块'],
        '先统一单位：长 ' + (L_m * 100) + ' cm 可铺 ' + ((L_m * 100) / tileCm) + ' 块，阔 ' + (W_m * 100) + ' cm 可铺 ' + ((W_m * 100) / tileCm) + ' 块；共需 ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' ＝ ' + tiles + ' 块。',
        { mode: 'word', trap: '铺地砖单位换算（m² 化 cm² 为 10,000 倍）' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '（思考题）花农有一条长 ' + len + ' 米的篱笆，想围成一个四边都是整数米的长方形（包括正方形）花坛。这块花坛的面积最大可以是多少平方米？',
        maxA + ' 平方米', [(len * len) + ' 平方米', ((s + 1) * (s - 1)) + ' 平方米', ((s + 2) * (s - 2)) + ' 平方米'],
        '周长固定为 ' + len + ' 米，长＋阔 ＝ ' + (len / 2) + ' 米；两数越接近乘积越大，当长＝阔＝ ' + s + ' 米（正方形）时面积最大：' + s + ' × ' + s + ' ＝ ' + maxA + ' 平方米！',
        { mode: 'word', trap: '等周长以正方形面积最大' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, '看附图的 L 形多边形（所有角皆直角），求它的面积：',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        '填补法：大长方形 ' + L + ' × ' + W + ' ＝ ' + (L * W) + ' cm²，减去右上缺口 (' + L + '－' + topW + ') × (' + W + '－' + rightH + ') ＝ ' + ((L - topW) * (W - rightH)) + ' cm²，得 ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, '看附图的凹字形图形（所有角皆直角），求它的面积：',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        '填补法：外框长方形 ' + L + ' × ' + W + ' － 凹口 ' + nw + ' × ' + nd + ' ＝ ' + (L * W) + ' － ' + (nw * nd) + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, '一个长方形木相框外长 ' + L + ' cm、外阔 ' + W + ' cm，中央挖空一个长 ' + inL + ' cm、阔 ' + inW + ' cm 的长方形放相片。木框部分的面积是多少 cm²？',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        '木框面积 ＝ ' + L + ' × ' + W + ' － ' + inL + ' × ' + inW + ' ＝ ' + (L * W) + ' － ' + (inL * inW) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, '一个「T 字形」指示牌由上方长 ' + topL + ' cm、高 ' + topW + ' cm 的横板，和下方阔 ' + stemW + ' cm、高 ' + stemH + ' cm 的直柱无重叠拼成。总面积是多少 cm²？',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        '分割法：横板 ' + (topL * topW) + ' ＋ 直柱 ' + (stemW * stemH) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, '一个「凸字形」地台由下方长 ' + botL + ' 米、阔 ' + botH + ' 米的长方形，加上上方凸出一个边长 ' + topS + ' 米的正方形组成。总面积是多少平方米？',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        '分割法：' + botL + ' × ' + botH + ' ＋ ' + topS + ' × ' + topS + ' ＝ ' + (botL * botH) + ' ＋ ' + (topS * topS) + ' ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, '把边长 ' + s1 + ' cm 和边长 ' + s2 + ' cm 的两个正方形并排拼合（无重叠），总面积是多少 cm²？',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        '总面积 ＝ ' + s1 + ' × ' + s1 + ' ＋ ' + s2 + ' × ' + s2 + ' ＝ ' + (s1 * s1) + ' ＋ ' + (s2 * s2) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, '一个三级楼梯形侧视图，每级均阔 ' + w + ' cm，三级的高度依次是 ' + h1 + ' cm、' + (2 * h1) + ' cm 和 ' + (3 * h1) + ' cm。它的总面积是多少 cm²？',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        '竖切三条长方形相加：' + (w * h1) + ' ＋ ' + (w * 2 * h1) + ' ＋ ' + (w * 3 * h1) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, '从一张边长 ' + big + ' cm 的正方形卡纸四个角，各剪去一个边长 ' + cut + ' cm 的小正方形，余下十字形卡纸的面积是多少 cm²？',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        '填补法：' + big + ' × ' + big + ' － 4 × (' + cut + ' × ' + cut + ') ＝ ' + (big * big) + ' － ' + (4 * cut * cut) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, '一个长 ' + L + ' 米、阔 ' + W + ' 米的长方形公园，中间建有一个边长 ' + pool + ' 米的正方形鱼池，其余全部铺草皮。草皮面积是多少平方米？',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        '草皮面积 ＝ ' + L + ' × ' + W + ' － ' + pool + ' × ' + pool + ' ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, '一个对称的「H 字形」字牌外框长 ' + L + ' cm、高 ' + W + ' cm，上方和下方中央各有一个阔 ' + nw + ' cm、深 ' + nd + ' cm 的长方形缺口。字牌面积是多少 cm²？',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        '填补法：' + L + ' × ' + W + ' － 2 × (' + nw + ' × ' + nd + ') ＝ ' + (L * W) + ' － ' + (2 * nw * nd) + ' ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, '用「分割法」和「填补法」计算同一个 L 形多边形的面积，哪一种方法得出的结果较大？',
        '两种方法得出的面积完全相同', ['分割法得出的面积较大', '填补法得出的面积较大', '视乎图形大小而定'],
        '无论用分割相加还是先补后减，量度的是同一个多边形，最终面积必定相等！', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, '一个对称十字标志由 5 个边长各为 ' + s + ' cm 的正方形无重叠拼成，它的总面积是多少 cm²？',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        '总面积 ＝ 5 × (' + s + ' × ' + s + ') ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, '一块长 ' + L + ' 米、阔 ' + W + ' 米的长方形草地，中间开了横直各一条阔 ' + rw + ' 米的十字形小路。余下草地的总面积是多少平方米？（小心十字交叉口勿重减！）',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        '把小路平移到边缘，草地刚好拼成一个长 (' + L + '－' + rw + ') 米、阔 (' + W + '－' + rw + ') 米的长方形：' + (L - rw) + ' × ' + (W - rw) + ' ＝ ' + grass + ' m²（若直接扣两条路会把交叉口多减一次！）。',
        { mode: 'fill', trap: '十字路重叠交叉口不可减两次' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, '一个长 ' + inL + ' 米、阔 ' + inW + ' 米的长方形花圃，四周外围铺设一条均匀阔 ' + d + ' 米的石仔路。这条石仔路的面积是多少平方米？',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        '外围左右上下各加 ' + d + ' 米：外长 ＝ ' + inL + '＋2×' + d + ' ＝ ' + outL + ' 米，外阔 ＝ ' + inW + '＋2×' + d + ' ＝ ' + outW + ' 米；石仔路 ＝ ' + outL + '×' + outW + ' － ' + inL + '×' + inW + ' ＝ ' + border + ' m²（切勿只加 1 次 ' + d + '！）。',
        { mode: 'fill', trap: '外围走道长阔须各加 2 倍阔度' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, '把两张面积分别是 ' + (L1 * W1) + ' cm² 和 ' + (L2 * W2) + ' cm² 的长方形卡纸部分重叠平放在桌上，重叠部分面积是 ' + ov + ' cm²。桌面被覆盖的总面积是多少 cm²？',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        '覆盖面积 ＝ 两张面积之和 － 重叠面积 ＝ ' + (L1 * W1) + ' ＋ ' + (L2 * W2) + ' － ' + ov + ' ＝ ' + cov + ' cm²。',
        { mode: 'fill', trap: '覆盖面积只减 1 次重叠' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, '承重叠概念：甲、乙两张卡纸面积分别是 ' + a1 + ' cm² 和 ' + a2 + ' cm²，重叠部分面积是 ' + ov + ' cm²。两张卡纸「没有重叠」的单层部分合共面积是多少 cm²？',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        '甲单层 ＝ ' + a1 + '－' + ov + '，乙单层 ＝ ' + a2 + '－' + ov + '，合共 ＝ ' + a1 + ' ＋ ' + a2 + ' － 2 × ' + ov + ' ＝ ' + nonOv + ' cm²（问单层非重叠须减 2 次！）。',
        { mode: 'fill', trap: '问非重叠单层面积须减 2 次重叠' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, '一个 L 形房间由左方长方形（阔 ' + topW + ' 米、高 ' + W + ' 米）和右方伸出部分（长 ' + (L - topW) + ' 米、高 y 米）组成。已知整个房间总面积是 ' + area + ' 平方米，求右方高度 y：',
        rightH + ' 米', [(W - rightH) + ' 米', (rightH + 2) + ' 米', Math.round(area / L) + ' 米'],
        '左方面积 ＝ ' + topW + ' × ' + W + ' ＝ ' + (topW * W) + ' m²；右方面积 ＝ ' + area + ' － ' + (topW * W) + ' ＝ ' + (area - topW * W) + ' m²；y ＝ ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' ＝ ' + rightH + ' 米。',
        { mode: 'fill', trap: '由组合面积反推缺失边长' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, '一面长方形墙壁长 ' + wallL + ' 米、高 ' + wallH + ' 米，墙上有一道面积 ' + doorA + ' m² 的门和一扇面积 ' + winA + ' m² 的窗（门窗不需油漆）。需要油漆的墙面面积是多少平方米？',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        '油漆面积 ＝ ' + wallL + ' × ' + wallH + ' － ' + doorA + ' － ' + winA + ' ＝ ' + paintA + ' m²。',
        { mode: 'fill', trap: '实际油漆面积须扣减门窗' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '（列式应用题）看附图是一个 L 形社区活动室的平面图（单位改作米）。现要在全室铺设防滑地胶，每平方米收费 ' + rate + ' 元，共须付多少元？',
        cost + ' 元', [(L * W * rate) + ' 元', (2 * (L + W) * rate) + ' 元', ((area + 10) * rate) + ' 元'],
        '活动室面积 ＝ 16 × 12 － (16 － 6) × (12 － 5) ＝ 192 － 70 ＝ 122 平方米；总费用 ＝ 122 × ' + rate + ' ＝ ' + cost + ' 元。',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: '先填补法求面积再乘单价' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '（列式应用题）一块长 22 米、阔 16 米的长方形农地，开了「2 条直路」和「1 条横路」，每条路都阔 2 米（把农地分成 6 块小长方形）。余下农地的总面积是多少平方米？',
        ans + ' 平方米', [((L - rw) * (W - rw)) + ' 平方米', (L * W - 2 * rw * W - rw * L) + ' 平方米', (L * W) + ' 平方米'],
        '平移合并法：长减去 2 条直路 ＝ 22 － 2 × 2 ＝ 18 米；阔减去 1 条横路 ＝ 16 － 2 ＝ 14 米；余下农地 ＝ 18 × 14 ＝ ' + ans + ' 平方米！',
        { mode: 'word', trap: '多条纵横道路平移合并法' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: '北方', opp: '南方' },
    { key: 'NE', name: '东北方', opp: '西南方' },
    { key: 'E', name: '东方', opp: '西方' },
    { key: 'SE', name: '东南方', opp: '西北方' },
    { key: 'S', name: '南方', opp: '北方' },
    { key: 'SW', name: '西南方', opp: '东北方' },
    { key: 'W', name: '西方', opp: '东方' },
    { key: 'NW', name: '西北方', opp: '东南方' }
  ];
  function genGridMap() {
    var ps = H.pickN(['学校', '图书馆', '体育馆', '公园', '地铁站', '商场', '泳池', '邮局', '凉亭'], 9);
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
      return H.mkQ(1, '看附图社区地图，「' + place + '」在「' + m.items.C + '」的哪一个方向？',
        d.name, [d.opp, '北方', '东方'],
        '以' + m.items.C + '为中心点望向' + place + '，位于' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, '看附图，位于「' + m.items.C + '」的【' + d.name + '】是甚么地方？',
        m.items[d.key], bads,
        '由' + m.items.C + '向' + d.name + '看，正是' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, '介乎「东」和「南」正中间的方向，在中文里应称为甚么？',
        '东南方', ['南东方', '西南方', '东北方'],
        '中文四偶方向习惯「先东西、后南北」：东北、东南、西北、西南（英文则相反：NE, SE, NW, SW）。', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, '与「' + d.name + '」完全相反的方向是哪一个？',
        d.opp, [d.name, '北方', '西方'],
        '东对西、南对北，故' + d.name + '的相反方向是' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, '在八个主要方向中，由「' + DIR_MAP[idx].name + '」顺时针数下一个相邻方向是甚么？',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        '按顺时针顺序：北→东北→东→东南→南→西南→西→西北，下一个是' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, '看附图，从「' + m.items.C + '」出发前往「' + m.items[d.key] + '」，应向哪一个方向走？',
        d.name, [d.opp, '东北方', '西南方'],
        '由' + m.items.C + '向' + d.name + '直走即达' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, '早上太阳从东方升起，如果' + H.pick(H.NAMES) + '早上背向太阳站立，他正面向哪一个方向？',
        isRise ? '西方' : '西方', ['东方', '南方', '北方'],
        '太阳在东方，背向东方即是面向正相反的西方。', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['北方', '右面', '东方', '西方', '南方', '东北方'],
        ['北方', '左面', '西方', '东方', '南方', '西北方'],
        ['东方', '右面', '南方', '北方', '西方', '东南方'],
        ['南方', '右面', '西方', '东方', '北方', '西南方']
      ]);
      return H.mkQ(1, '当你面向「' + pack[0] + '」时，你的【' + pack[1] + '】是哪一个方向？',
        pack[2], [pack[3], pack[4], pack[5]],
        '按「上北、下南、左西、右东」转身想像：面向' + pack[0] + '时，' + pack[1] + '是' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, '介乎「西」和「北」正中间的方向是哪一个？',
        '西北方', ['北西方', '东北方', '西南方'],
        '介乎西与北之间的方向称为西北方。', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, '看附图，「' + m.items.NW + '」在「' + m.items.SW + '」的哪一个方向？',
        '北方', ['南方', '西北方', '西南方'],
        m.items.NW + '和' + m.items.SW + '在同一竖列，' + m.items.NW + '在正上方，故在北方！',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, '看附图，「' + m.items.NE + '」在「' + m.items.NW + '」的哪一个方向？',
        '东方', ['西方', '东北方', '西北方'],
        m.items.NE + '与' + m.items.NW + '在同一横排，' + m.items.NE + '在正右方，故在东方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, '看附图，从「' + m.items.NW + '」斜向走到「' + m.items.SE + '」，是向哪一个方向行走？',
        '东南方', ['西北方', '东北方', '西南方'],
        '由左上角（西北）斜向右下角（东南）行走，方向是东南方。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, '看附图，「' + m.items.N + '」在「' + m.items.W + '」的哪一个方向？（小心：中心点是「' + m.items.W + '」！）',
        '东北方', ['西北方', '北方', '西南方'],
        '把观测点放在「' + m.items.W + '」，向右上角望见「' + m.items.N + '」，故在东北方（切勿误以为以' + m.items.C + '作中心！）。',
        { mode: 'mc', svg: m.svg, trap: '非中央参考点（以「在」字后地点为中心）' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + '在' + pl[1] + '的「' + d.name + '」。那么，' + pl[1] + '在' + pl[0] + '的哪一个方向？',
        d.opp, [d.name, '北方', '东方'],
        '互逆方位定律：主客对调后方向必完全相反，' + d.name + '的相反是' + d.opp + '。',
        { mode: 'mc', trap: '互逆方位忘记取相反方向' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, '看附图，哪一个地方在「' + m.items.E + '」的【西南方】？',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        '以「' + m.items.E + '」为中心向左下角（西南方）望去，刚好是「' + m.items.S + '」（不是整张图的左下角 ' + m.items.SW + '！）。',
        { mode: 'mc', svg: m.svg, trap: '误将整图角落当作某点的西南方' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, '看附图，小朗由「' + m.items.SW + '」出发，先走到「' + m.items.C + '」，再走到「' + m.items.N + '」。他这两段路依次向甚么方向走？',
        '先向东北方，再向北方', ['先向西南方，再向北方', '先向东方，再向北方', '先向东北方，再向南方'],
        '由' + m.items.SW + '斜右上到' + m.items.C + '是东北方，再向上到' + m.items.N + '是北方。',
        { mode: 'mc', svg: m.svg, trap: '多段路线方向组合' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, '在一张特殊地图上，方向标显示「北方」指向纸面的【左方】。那么纸面的【上方】是哪一个方向？',
        '东方', ['西方', '南方', '北方'],
        '把纸面转至北方朝上，或按顺时针「北→东→南→西」推算：北在左 → 东必在上 → 南在右 → 西在下！',
        { mode: 'mc', trap: '非上北地图顺时针推算' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, '傍晚时太阳在西方快要下山，操场上旗杆的影子会指向哪一个方向？',
        '东方', ['西方', '北方', '南方'],
        '阳光由西方照来，物体的影子必定投射在相反方向——东方！',
        { mode: 'mc', trap: '影子方向与光源相反' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '（推理题）已知：' + pl[0] + '在' + pl[1] + '的正北方 100 米处，' + pl[2] + '在' + pl[1] + '的正东方 100 米处。请问' + pl[2] + '在' + pl[0] + '的哪一个方向？',
        '东南方', ['东北方', '西北方', '西南方'],
        '画草图：' + pl[1] + '在左下直角位，' + pl[0] + '在上（北），' + pl[2] + '在右（东）。从' + pl[0] + '望向' + pl[2] + '是右下方，即东南方！',
        { mode: 'mc', trap: '三点直角座标方位推理' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '（应用题）看附图，小明从「' + m.items.SE + '」出发，先向北方走 1 格，再向西北方走 1 格，最后向南方走 1 格。他最后到达甚么地方？',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        '逐格追踪：' + m.items.SE + ' →（向北）' + m.items.E + ' →（向西北）' + m.items.N + ' →（向南）' + m.items.C + '！',
        { mode: 'mc', svg: m.svg, trap: '三步连续移动定位' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, '看附图的菱形，以下哪一项是菱形「必定」具备的特性？',
        '四条边的长度全部相等，且两组对边互相平行',
        ['四个角必定都是直角', '只有一组对边平行', '四条边长度两两不同'],
        '菱形四条边全部相等、两组对边平行、对角相等；但四个角不一定是直角（只有正方形四边相等且四角皆直角）。',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, '看附图，一个菱形的其中一条边长 ' + s + ' cm，它的周长是多少 cm？',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        '菱形四条边长度相等，周长 ＝ ' + s + ' × 4 ＝ ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, '一个菱形风筝的周长是 ' + p + ' 厘米，它的每条边长是多少厘米？',
        s + ' 厘米', [(p / 2) + ' 厘米', (p - 4) + ' 厘米', (s + 2) + ' 厘米'],
        '菱形四边相等，边长 ＝ ' + p + ' ÷ 4 ＝ ' + s + ' 厘米。', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', '菱形', '梯形', '长方形', '正方形'],
        ['trap', '梯形', '平行四边形', '菱形', '正方形'],
        ['para', '平行四边形', '梯形', '正方形', '长方形']
      ]);
      return H.mkQ(1, '观察附图的几何特征，这最可能是哪一种四边形？',
        pack[1], [pack[2], pack[3], pack[4]],
        '按平行对边组数与四边是否相等判断，附图为' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, '正方形和一般菱形有甚么「相同」的地方？',
        '四条边都相等，且有两组对边平行',
        ['四个角都一定是直角', '都只有 1 条对称轴', '都只有一组对边平行'],
        '两者同样四边相等且两组对边平行；不同在于正方形四角必为直角，一般菱形则有两钝角和两锐角。', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, '按照香港小学数学四边形分类定义，下列哪一句是「正确」的？',
        '所有正方形都属于菱形',
        ['正方形不属于菱形', '所有菱形都是正方形', '所有平行四边形都是菱形'],
        '菱形定义为「四条边相等的四边形」，正方形四边相等，故所有正方形都是特殊的菱形！', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, '按照香港小学数学定义，菱形属于下列哪一个四边形大家族？',
        '平行四边形', ['长方形', '梯形', '正方形'],
        '菱形具有「两组对边平行」的特征，因此所有菱形都属于平行四边形！', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, '为甚么平行四边形「不属于」梯形？',
        '因为梯形只有一组对边平行，而平行四边形有两组对边平行',
        ['因为平行四边形没有直角', '因为梯形的四条边都不相等', '因为平行四边形的对边不相等'],
        '香港小学数学采用严格定义：梯形「只有」一组对边平行；平行四边形有两组对边平行，两者互不包含。', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, '在一个四个角都不是直角的菱形中，它的四个内角包含甚么类型的角？',
        '两个锐角和两个钝角（且对角相等）',
        ['三个锐角和一个钝角', '两个直角和两个锐角', '四个都是钝角'],
        '一般菱形对角相等、邻角互补，必包含一对相等的锐角和一对相等的钝角。', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, '鹞形（筝形）有两组「邻边」相等，它与菱形最大的分别是甚么？',
        '菱形四条边全相等且对边平行，一般鹞形四条边不全相等且对边不平行',
        ['鹞形有两组对边平行', '菱形没有任何相等的边', '鹞形一定是长方形'],
        '鹞形只有两组邻边分别相等，一般没有平行对边；菱形则四边皆相等且两组对边平行。', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, '画出菱形的两条对角线，这两条对角线相交时有甚么特别性质？',
        '互相垂直且互相平分', ['长度必定完全相等', '互相平行不会相交', '永远不会相交于中心'],
        '菱形对角线必定「互相垂直（90°）」并互相平分（但长度一般不相等，只有正方形才相等）。', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, '用 4 枝长度完全相同的饮管首尾相连，可围成下列哪两种四边形？',
        '正方形或菱形', ['长方形或梯形', '一般平行四边形或梯形', '梯形或鹞形'],
        '四条边相等必为菱形；若四角调成直角则成正方形！', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, '一个四边形同时属于「长方形」又属于「菱形」，它一定是甚么图形？',
        '正方形', ['一般平行四边形', '梯形', '鹞形'],
        '长方形（四角皆直角）∩ 菱形（四边皆相等）＝ 正方形！这是香港名校温氏图必考题。',
        { mode: 'mc', trap: '长方形与菱形交集为正方形' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, '在「正方形、长方形、菱形、梯形、鹞形」五种图形中，哪些「必定属于」平行四边形？（全对才给分）',
        '正方形、长方形、菱形',
        ['只有正方形和长方形', '正方形、长方形、菱形、梯形', '长方形、菱形、鹞形'],
        '正方形、长方形、菱形都具备「两组对边平行」，故全部属于平行四边形；梯形只有一组，鹞形一般没有。',
        { mode: 'mc', trap: '四边形集合包含多项分类' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, '判断以下说法是否正确：「四条边长度都相等的四边形，一定是正方形。」',
        '错误，它也可以是一般菱形（没有直角）',
        ['正确，只有正方形四边相等', '错误，它一定是梯形', '正确，四边相等四角必为直角'],
        '四边相等只保证它是「菱形」，必须同时有「四个直角」才一定是正方形！',
        { mode: 'mc', trap: '漏掉直角条件误判正方形' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, '把一个用饮管砌成的「正方形」活动框架轻轻推斜（内角不再是 90°），它会变成哪一种四边形？',
        '菱形', ['长方形', '梯形', '鹞形'],
        '推斜后四条边长度仍然相等且两组对边平行，但不再有直角，故变成「菱形」（留意：长方形推斜才变一般平行四边形！）。',
        { mode: 'mc', trap: '正方形推斜变菱形（非长方形）' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, '把两个完全相同的「等边三角形」沿一条边拼在一起，拼成的大四边形一定是甚么图形？',
        '菱形', ['正方形', '梯形', '长方形'],
        '外围 4 条边都等于等边三角形的边长（四边相等），且内角为 60° 与 120°，故必定是菱形！',
        { mode: 'mc', trap: '双等边三角形拼成菱形' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, '如果一个平行四边形其中「有一个角是直角」，那么它的另外三个角会是怎样？',
        '另外三个角也必定全是直角（成为长方形或正方形）',
        ['只会有一个直角和三个钝角', '会有两个直角和两个锐角', '无法确定'],
        '平行四边形对角相等、邻角相加等于 180°，只要有一个 90°，其余三角必然全为 90°！',
        { mode: 'mc', trap: '平行四边形有一角 90° 必全为直角' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '（列式应用题）把一条刚好围成边长 ' + s + ' cm 菱形的铁线拆开，改围成一个长 ' + L + ' cm 的长方形，这个长方形的阔是多少 cm？',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        '铁线总长 ＝ 菱形周长 ＝ ' + s + ' × 4 ＝ ' + p + ' cm；长方形阔 ＝ ' + p + ' ÷ 2 － ' + L + ' ＝ ' + W + ' cm。',
        { mode: 'word', trap: '菱形四边相等转化周长反推长方形阔' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '（高阶推理）猜一个四边形：① 它有两组对边平行；② 它的四条边长度相等；③ 它刚好只有 2 条对称轴。这是哪一种四边形？',
        '（非正方形的）菱形', ['正方形', '长方形', '梯形'],
        '正方形有 4 条对称轴不合条件③；长方形四边不相等不合条件②；只有一般菱形同时满足三项！',
        { mode: 'mc', trap: '用对称轴数量排除正方形' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, '把一张正方形纸沿其中一条对角线剪开，会得到两个甚么图形？',
        '两个等腰直角三角形', ['两个等边三角形', '两个长方形', '两个平行四边形'],
        '正方形邻边相等且夹直角，沿对角线剪开必得两个完全相同的等腰直角三角形。', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, '把一张长方形纸（长不等于阔）沿对角线剪一刀，会得到两个甚么图形？',
        '两个相同的直角三角形', ['两个等腰直角三角形', '两个等边三角形', '两个梯形'],
        '长方形有直角但长阔不等，故沿对角线剪开得到两个全等的非等腰直角三角形。', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, '用两个完全相同的「等腰直角三角形」拼砌，【不可能】拼出下列哪一个图形？',
        '梯形', ['正方形', '大等腰直角三角形', '平行四边形'],
        '斜边相拼得正方形；直角边相拼可得大等腰直角三角形或平行四边形，但两个无法拼出只有一组平行边的梯形。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, '把一个平行四边形沿「高」剪开一刀，得到一个三角形和一个甚么图形？',
        '直角梯形', ['正方形', '菱形', '等边三角形'],
        '沿高（非过两对角顶点）剪开，左边切下一个直角三角形，右边余下一个直角梯形（若刚好过对角顶点则得两个直角三角形）。', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, '把一张正方形纸沿对边中点连线剪一刀，会分成两个甚么图形？',
        '两个完全相同的长方形', ['两个正方形', '两个三角形', '两个菱形'],
        '宽度减半而长度不变，必得到两个完全相同、长是阔 2 倍的长方形。', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, '把两个完全相同的「梯形」倒转拼合，必定可以拼成一个甚么四边形？',
        '平行四边形', ['正方形', '菱形', '五边形'],
        '两个全等梯形颠倒拼合必得一个平行四边形（若为直角梯形更可拼成长方形）。', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, '把一个「正六边形」从中心点连向 6 个顶点分割，会分成多少个完全相同的等边三角形？',
        '6 个', ['3 个', '4 个', '8 个'],
        '正六边形由中心分出 6 个全等的等边三角形（每个圆心角 360° ÷ 6 ＝ 60°）。', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, '把一个大正方形剪成若干个「大小完全相同」的小正方形，最少要剪成多少个？',
        '4 个', ['2 个', '3 个', '6 个'],
        '2 × 2 ＝ 4 个相同小正方形（2 个或 3 个无法拼成正方形！）。', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, '把两个完全相同的「直角梯形」沿斜腰倒转拼合，必定可以拼成一个甚么图形？',
        '长方形（或正方形）', ['菱形', '三角形', '五边形'],
        '直角梯形原本已有两个直角，斜腰对接后四角全为直角，必拼成长方形（特殊时为正方形）。', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, '把一个菱形沿著「两条对角线」剪开，会得到多少个、甚么类型的三角形？',
        '4 个完全相同的直角三角形', ['4 个等边三角形', '2 个等腰三角形', '4 个钝角三角形'],
        '菱形对角线互相垂直且平分，因此剪开必得 4 个全等的直角三角形！', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, '把一个三角形沿平行于底边的直线剪一刀，会分成一个小三角形和一个甚么图形？',
        '梯形', ['平行四边形', '长方形', '菱形'],
        '切线平行于底边，下方四边形只有一组对边平行，故为梯形！', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, '一套传统中国「七巧板」内包含哪几种平面图形？',
        '5 个等腰直角三角形、1 个正方形和 1 个平行四边形',
        ['4 个三角形、2 个正方形和 1 个梯形', '5 个等边三角形、1 个长方形和 1 个菱形', '6 个三角形和 1 个正方形'],
        '七巧板共 7 块：2 大、1 中、2 小等腰直角三角形 ＋ 1 正方形 ＋ 1 平行四边形。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, '把一张三角形纸沿直线「剪去一个角」，余下的纸片最多会有多少条边（是甚么多边形）？',
        '四边形（4 条边）', ['三角形（3 条边）', '五边形（5 条边）', '六边形（6 条边）'],
        '剪去一角会令原本 1 个顶点变成 2 个新顶点，所以 3 边变 4 边（四边形）；若切线过对面顶点则仍是三角形。',
        { mode: 'mc', trap: '剪去一角反而多出一条边' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, '把一张长方形纸沿直线「剪一刀」切去其中一个角，余下部分最多可变成多少边形？',
        '五边形', ['三角形', '四边形', '六边形'],
        '在邻边中间剪去一角，4 个角减 1 个再加 2 个 ＝ 5 个角（五边形）！依切法不同可得三、四或五边形。',
        { mode: 'mc', trap: '长方形剪一刀最多成五边形' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, '最少需要多少个完全相同的「等边三角形」，才可以无重叠地拼成一个【梯形】？',
        '3 个', ['2 个', '4 个', '6 个'],
        '2 个等边三角形拼出的是「菱形」（两组平行边）；必须用 3 个（正、倒、正并排）才拼出只有一组平行边的等腰梯形！',
        { mode: 'mc', trap: '2 个拼成菱形而非梯形，需 3 个' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, '要把两个完全相同的长方形拼成一个正方形，如果每个长方形的阔是 ' + w + ' cm，那么每个长方形的长必须是多少 cm？',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        '两条阔并排后成为新正方形的边长（2 × ' + w + ' ＝ ' + (2 * w) + ' cm），故原本的长必须刚好是阔的 2 倍！',
        { mode: 'fill', trap: '两长方形拼正方形必满足长＝2×阔' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, '有一张长 18 cm、阔 12 cm 的长方形纸，每次都在余下的纸张上剪出一个「最大的正方形」，直至整张纸完全剪完为止。一共可剪出多少个正方形？',
        '3 个', ['2 个', '4 个', '6 个'],
        '第 1 次剪出 1 个 12×12（余 12×6）；第 2、3 次把 12×6 刚好剪成 2 个 6×6，合共 1 ＋ 2 ＝ 3 个正方形！',
        { mode: 'fill', trap: '连续剪最大正方形逐步追踪' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, '把一个「任意形状」的梯形沿一条对角线剪一刀，一定会分成两个甚么图形？',
        '两个三角形（面积一般不相等）', ['两个完全相同的三角形', '一个三角形和一个平行四边形', '两个小梯形'],
        '梯形上下底不等长，沿对角线分出的两个三角形虽等高但底不等，故是两个面积不相等的三角形！',
        { mode: 'mc', trap: '误以为梯形对角线平分两全等三角形' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '（思考题）用 4 个完全相同的长方形（各长 ' + L + ' cm、阔 ' + W + ' cm）以风车形首尾相接，围成一个边长为 (' + L + ' ＋ ' + W + ') cm 的大正方形，中间刚好围出一个空心小正方形。这个小正方形的面积是多少 cm²？',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        '中间空心小正方形边长 ＝ 长 － 阔 ＝ ' + L + ' － ' + W + ' ＝ ' + holeS + ' cm，面积 ＝ ' + holeS + ' × ' + holeS + ' ＝ ' + holeA + ' cm²（亦可用 ' + bigS + '² － 4×' + L + '×' + W + ' 验算）。',
        { mode: 'word', trap: '风车拼图中间空心边长为长减阔' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '（思考题）用 12 块边长 1 cm 的小正方形拼成一个完整的大长方形（全部用完），哪一种拼法得出的「周长最短」？该最短周长是多少 cm？',
        '3 cm × 4 cm，周长 14 cm', ['2 cm × 6 cm，周长 16 cm', '1 cm × 12 cm，周长 26 cm', '3 cm × 4 cm，周长 12 cm'],
        '12 ＝ 1×12（周长 26）＝ 2×6（周长 16）＝ 3×4（周长 14）；形状越接近正方形，周长越短！',
        { mode: 'mc', trap: '等面积拼图长阔越接近周长越短' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附图的正方形，它共有多少条对称轴？',
        '4 条', ['2 条', '1 条', '8 条'],
        '正方形有水平、垂直及两条对角线，共 4 条对称轴。',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附图的长方形（长不等于阔），它共有多少条对称轴？',
        '2 条', ['4 条', '1 条', '0 条'],
        '长方形只有水平与垂直 2 条中线对称轴（对角线折起来并不重合！）。',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附图的等边三角形，它共有多少条对称轴？',
        '3 条', ['1 条', '2 条', '6 条'],
        '等边三角形三条高皆为对称轴，共 3 条。',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附图的一般等腰三角形（非等边），它共有多少条对称轴？',
        '1 条', ['2 条', '3 条', '0 条'],
        '只有经过顶角垂到底边中点的那 1 条直线是对称轴。',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附图的一般菱形（非正方形），它共有多少条对称轴？',
        '2 条', ['4 条', '1 条', '0 条'],
        '菱形的 2 条对角线就是它的 2 条对称轴。',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附图的正五边形，它共有多少条对称轴？',
        '5 条', ['1 条', '2 条', '10 条'],
        '正 n 边形必有 n 条对称轴，故正五边形有 5 条。',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, '看附图的正六边形，它共有多少条对称轴？',
        '6 条', ['3 条', '2 条', '12 条'],
        '正六边形有 3 条对顶点连线 ＋ 3 条对边中点连线 ＝ 6 条对称轴。',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, '一个圆形共有多少条对称轴？',
        '无限多条', ['1 条', '2 条', '4 条'],
        '任何经过圆心的直线（直径所在直线）都是圆形的对称轴，故有无限多条！', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, '下列哪一个大写英文字母是「轴对称图形」？（按标准印刷体判断）',
        good, ['F', 'N', 'Z'],
        '字母 ' + good + ' 沿垂直中线对折可完全重合；F、N、Z 都没有对称轴（N、Z 只有旋转对称）。', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', '天', '大', '日']);
      return H.mkQ(1, '下列哪一个中文字（按对称方体印刷）是轴对称图形？',
        good, ['水', '心', '少'],
        '「' + good + '」沿垂直中线对折左右完全重合，属轴对称字体。', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, '一个「半圆形」共有多少条对称轴？',
        '1 条', ['2 条', '0 条', '无限多条'],
        '只有垂直平分直径的那 1 条中线是半圆形的对称轴（切勿误当圆形答无限多条！）。', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, '一个「等腰梯形」共有多少条对称轴？',
        '1 条', ['2 条', '0 条', '4 条'],
        '等腰梯形只有连接上底中点与下底中点的那 1 条垂直对称轴。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, '看附图的一般平行四边形（四边不全相等、无直角），它共有多少条对称轴？（极高频陷阱！）',
        '0 条（它不是轴对称图形）', ['2 条', '1 条', '4 条'],
        '把一般平行四边形沿任何直线对折都不能完全重合！它有 0 条对称轴（切勿与旋转对称或长方形混淆！）。',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: '平行四边形误以为有 2 条对称轴' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, '小明说：「长方形的对角线把长方形平分成两个一样的三角形，所以对角线也是长方形的对称轴。」他的说法正确吗？',
        '错误，沿对角线对折后两个三角形不会完全重合',
        ['正确，因为两哪面积相等', '正确，长方形共有 4 条对称轴', '错误，长方形只有 1 条对称轴'],
        '面积相等不代表对折重合！长方形沿对角线对折后顶点会错开，故对角线「不是」对称轴（正方形才是）。',
        { mode: 'mc', trap: '误将长方形对角线当作对称轴' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, '在标准印刷大写英文字母中，下列哪一个字母同时具有水平和垂直「2 条」对称轴？',
        good, ['A', 'E', 'S'],
        '字母 ' + good + ' 上下对折、左右对折都能完全重合（2 条对称轴）；A、E 只有 1 条，S 有 0 条！',
        { mode: 'mc', trap: 'S/N/Z 容易误判为轴对称' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, '把一张正方形纸「对折 1 次」后，在折痕边上剪去一个半圆形，再把纸张完全展开，中间会出现一个甚么形状的洞？',
        '圆形', ['半圆形', '正方形', '三角形'],
        '对折 1 次展开后，两个半圆沿折痕对称拼合，必成一个完整的圆形！',
        { mode: 'mc', trap: '对折剪纸展开对称还原' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, '把「一般平行四边形、正方形、等腰梯形、长方形」按对称轴数量由【多至小】排列（全对才给分）：',
        '正方形 ＞ 长方形 ＞ 等腰梯形 ＞ 一般平行四边形',
        ['正方形 ＞ 长方形 ＞ 一般平行四边形 ＞ 等腰梯形',
         '正方形 ＞ 等腰梯形 ＞ 长方形 ＞ 一般平行四边形',
         '长方形 ＞ 正方形 ＞ 等腰梯形 ＞ 一般平行四边形'],
        '对称轴数依次为：正方形（4）＞ 长方形（2）＞ 等腰梯形（1）＞ 一般平行四边形（0）。',
        { mode: 'mc', trap: '四边形对称轴数排序（平行四边形为 0）' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, '在轴对称图形中，点 A 与点 B 是一对对称点。如果点 A 到对称轴的垂直距离是 ' + d + ' cm，那么点 A 和点 B 之间的距离是多少 cm？',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        '两对称点在对称轴两侧且到轴距离相等，故 AB 距离 ＝ ' + d + ' ＋ ' + d + ' ＝ ' + (2 * d) + ' cm！',
        { mode: 'fill', trap: '对称点间距为到轴距离的 2 倍' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '（思考题）把一张正方形纸先左右对折，再上下对折（共对折两次），然后在「没有折痕的角」剪去一个小三角形。把纸完全展开后，纸上会有甚么变化？',
        '四个外角各缺了一个小三角形（变成八边形）',
        ['正中央出现一个菱形空洞', '只有两个角缺了三角形', '正中央出现四个小洞'],
        '没有折痕的角对应展开后大正方形的「四个外角」，故四个角同时被剪去；若剪在「两条折痕交点（中心角）」才会在正中央形成一个菱形洞！',
        { mode: 'mc', trap: '二次对折剪外角 vs 剪中心角' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '（应用题）一个轴对称六边形被垂直对称轴平分成左右两半。已知左半边外围（不包括对称轴本身）的三条边长分别是 ' + top + ' cm、' + side + ' cm 和 ' + bot + ' cm。整个完整轴对称图形的周长是多少 cm？',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        '左右完全对称，右半边外围总长与左半边相等：(' + top + ' ＋ ' + side + ' ＋ ' + bot + ') × 2 ＝ ' + halfPerimEdge + ' × 2 ＝ ' + fullP + ' cm。',
        { mode: 'word', trap: '对称轴本身在内部不算入完整周长' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['故事书', '漫画书', '科学书', '百科书', '历史书'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, '本数') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, '根据附图的条形图，图书馆有「' + b.cats[idx] + '」多少本？',
        b.vals[idx] + ' 本', [(b.vals[idx] / 10) + ' 本', (b.vals[idx] + 10) + ' 本', (b.vals[idx] - 10) + ' 本'],
        '纵轴每格代表 10 本，' + b.cats[idx] + '占 ' + (b.vals[idx] / 10) + ' 格 ＝ ' + b.vals[idx] + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, '根据附图的条形图，纵轴每 1 格代表 50 本，「' + b.cats[idx] + '」有多少本？',
        b.vals[idx] + ' 本', [(b.vals[idx] / 50) + ' 本', (b.vals[idx] + 50) + ' 本', (b.vals[idx] / 5) + ' 本'],
        b.cats[idx] + '对准纵轴 ' + b.vals[idx] + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, '根据附图的条形图，「' + b.cats[idx] + '」有多少本？',
        b.vals[idx] + ' 本', [(b.vals[idx] / 100) + ' 本', (b.vals[idx] / 10) + ' 本', (b.vals[idx] + 100) + ' 本'],
        '纵轴每 1 格代表 100 本，故为 ' + b.vals[idx] + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, '观察附图的条形图，纵轴每「1 大格」代表多少本？',
        step + ' 本', [(step * 2) + ' 本', (step / 2) + ' 本', (step * 5) + ' 本'],
        '看纵轴由 0 至第一条格线刻度是 ' + step + '，故每格代表 ' + step + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, '根据附图，数量【最多】和【最少】的图书相差多少本？',
        diff + ' 本', [(mx + mn) + ' 本', mx + ' 本', (diff / step) + ' 本'],
        '最多 ' + mx + ' 本 － 最少 ' + mn + ' 本 ＝ ' + diff + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, '根据附图，这四种图书【合共】有多少本？',
        sum + ' 本', [(sum - b.vals[0]) + ' 本', (sum + step) + ' 本', (sum / step) + ' 本'],
        '总数 ＝ ' + b.vals.join(' ＋ ') + ' ＝ ' + sum + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, '制作「一格代表 10」的条形图前，把数据「' + n + '」以四舍五入法取近似值至【十位】，结果是多少？',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        '看个位数字四舍五入至十位：' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, '制作「一格代表 100」的条形图前，把数据「' + n + '」四舍五入至【百位】，结果是多少？',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        '看十位数字（满 5 进 1，不足 5 舍去）：' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, '在一幅「一格代表 ' + step + ' 人」的条形图中，要表示 ' + val + ' 人，柱条应该画多少格高？',
        grids + ' 格', [(grids * 2) + ' 格', (grids + 1) + ' 格', (val / 10) + ' 格'],
        val + ' ÷ ' + step + ' ＝ ' + grids + ' 格。', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, '根据附图，「' + b.cats[0] + '」和「' + b.cats[2] + '」合共有多少本？',
        sum + ' 本', [Math.abs(b.vals[0] - b.vals[2]) + ' 本', (sum + 50) + ' 本', (b.vals[1] + b.vals[3]) + ' 本'],
        b.vals[0] + ' ＋ ' + b.vals[2] + ' ＝ ' + sum + ' 本。',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, '如果四项统计数据分别是 280、420、590 和 710，而条形图纵轴只有 8 格高，选用哪一个刻度最合适？',
        '一格代表 100', ['一格代表 10', '一格代表 20', '一格代表 50'],
        '最大数据 710，8 格最高须容纳至少 800：8 × 100 ＝ 800（一格代表 50 最多只到 400 不够画！）。', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['星期一', '星期二', '星期三', '星期四'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, '根据附图的参观人数条形图，星期四的参观人数是星期一的多少倍？',
        '4 倍', ['3 倍', '2 倍', '300 倍'],
        '星期四 400 人 ÷ 星期一 100 人 ＝ 4 倍。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, '人数') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['苹果', '橙', '雪梨', '提子'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, '根据附图（纵轴每 1 大格代表 100 个），售出「' + cats[idx] + '」的柱条位于两条横线正中央（半格），代表多少个？',
        vals[idx] + ' 个', [(vals[idx] - 45) + ' 个', (vals[idx] + 50) + ' 个', (vals[idx] - 50) + ' 个'],
        '每 1 格代表 100 个，故「半格」代表 50 个（不是 5 个！），' + cats[idx] + '是 ' + vals[idx] + ' 个。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, '个数'), trap: '大刻度半格误读作 5 或 0.5' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, '制作「一格代表 50」的条形图时，把数据「' + pack[0] + '」凑整至最接近的【五十】，应画作多少？',
        pack[1], [pack[2], pack[3], pack[4]],
        '比较 ' + pack[0] + ' 与前后两个 50 的倍数之距离，最接近的是 ' + pack[1] + '。',
        { mode: 'mc', trap: '凑整至五十倍数（非十位／百位）' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, '把数据「' + n + '」以四舍五入法取近似值至【十位】，结果是多少？（小心连续进位！）',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        '个位满 5 向十位进 1，十位 9 ＋ 1 ＝ 10 须再向百位进 1，得 ' + ans + '！',
        { mode: 'fill', trap: '四舍五入遇 9 连续进位' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['小巴', '巴士', '港铁', '步行'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, '附图是学生上学交通工具条形图。乘搭「港铁」的学生占受访总人数的几分之几？（约分至最简）',
        '2/5', ['1/2', '3/10', '2/3'],
        '总人数 ＝ 50 ＋ 150 ＋ 200 ＋ 100 ＝ 500 人；港铁 200 人，占 200/500 ＝ 2/5。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, '人数'), trap: '读图后忘记先求总人数再约简' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['A 班', 'B 班', 'C 班'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, '附图显示小四 A、B、C 三班筹款金额，已知小四级 A、B、C、D 四班合共筹得 ' + tot + ' 元。请问图中漏画的 D 班筹得多少元？',
        dVal + ' 元', [(tot - v[0] - v[1]) + ' 元', (dVal + 50) + ' 元', (v[0] + v[1] + v[2]) + ' 元'],
        'A、B、C 三班合共 ＝ ' + v.join(' ＋ ') + ' ＝ ' + (v[0] + v[1] + v[2]) + ' 元；D 班 ＝ ' + tot + ' － ' + (v[0] + v[1] + v[2]) + ' ＝ ' + dVal + ' 元。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, '金额(元)'), trap: '反推漏画棒的数值' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['1 月', '2 月', '3 月', '4 月'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, '根据附图，销量【少于 250 件】的月份合共售出多少件？',
        '350 件', ['650 件', '1000 件', '200 件'],
        '少于 250 件的是 1 月（150）和 3 月（200），合共 150 ＋ 200 ＝ 350 件。',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, '件数'), trap: '条件筛选后只加符合月份' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['巧克力', '士多啤梨', '抹茶', '云呢拿'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '（列式应用题）附图是甜品店一星期售出四款雪糕的杯数，每杯雪糕一律售 ' + price + ' 元。甜品店这星期售出雪糕共收得多少元？',
        tot.toLocaleString('en-US') + ' 元',
        [(250 * price).toLocaleString('en-US') + ' 元', (700 + price) + ' 元', ((700 - 100) * price).toLocaleString('en-US') + ' 元'],
        '总杯数 ＝ 200 ＋ 150 ＋ 100 ＋ 250 ＝ 700 杯；总收入 ＝ 700 × ' + price + ' ＝ ' + tot.toLocaleString('en-US') + ' 元。',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, '杯数'), trap: '大数条形图读数后乘单价' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '（思考题）某校参观人数以四舍五入法取近似值至【百位】后，在条形图上画成 ' + r + ' 人。原来实际参观人数「最多」和「最少」分别可能是多少人？',
        '最多 ' + maxOrig + ' 人，最少 ' + minOrig + ' 人',
        ['最多 ' + (r + 50) + ' 人，最少 ' + (r - 50) + ' 人',
         '最多 ' + (r + 40) + ' 人，最少 ' + (r - 40) + ' 人',
         '最多 ' + (r + 49) + ' 人，最少 ' + (r - 49) + ' 人'],
        '四舍五入至百位看十位：最小是 ' + minOrig + '（十位 5 进位成 ' + r + '）；最大是 ' + maxOrig + '（十位 4 舍去成 ' + r + '，不是 ' + (r + 50) + '！）。',
        { mode: 'mc', trap: '四舍五入反推上下限（+49 / -50）' });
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
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512；64 × 40 = 2560；512 + 2560 = 3072。 ｜ 评分要点：答案正确给分。","fill","两位数乘两位数进位",null],[1,"70 × 136 = ?","9520",[],"先算 7 × 136 = 952，末尾补 1 个 0，得 9520。 ｜ 评分要点：漏补 0 得 0 分。","fill","整十数乘三位数末尾补零",null],[2,"运用乘法巧算填空：32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4，4000",[],"把 32 拆成 4 × 8，先算 8 × 125 = 1000，再乘 4 得 4000。 ｜ 评分要点：每空 1 分。","fill","乘法结合律拆数凑千巧算",null],[1,"子聪每月储蓄 45 元，他用了一年的全部储蓄刚好买了一部遥控车，这部遥控车售多少元？","540 元",[],"一年有 12 个月。\n遥控车售价：45 × 12 = 540（元）\n答：这部遥控车售 540 元。 ｜ 评分要点：算式、答案与答句齐全。","word","隐藏数量：一年12个月",null],[1,"24 小时营业的便利店平均每小时营业额是 265 元，这家便利店“半日”的营业额共是多少元？","3180 元",[],"一日有 24 小时，半日即 12 小时。\n半日营业额：265 × 12 = 3180（元）\n答：半日的营业额共是 3180 元。 ｜ 评分要点：误乘 24（未看清“半日”）全题 0 分。","word","隐藏数量：半日12小时",null],[1,"咖啡店店员每小时工资是 55 元，每天工作 8 小时。店员上月工作了 22 天，共得工资多少元？","9680 元",[],"共得工资：55 × 8 × 22 = 440 × 22 = 9680（元）\n答：共得工资 9680 元。 ｜ 评分要点：算式正确给分。","word","三数连乘工资计算",null],[1,"每箱鲜奶有 25 盒，每盒鲜奶有 236 毫升，4 箱鲜奶共有多少毫升？","23600 毫升",[],"共有鲜奶：236 × 25 × 4 = 236 × 100 = 23600（毫升）\n答：4 箱鲜奶共有 23600 毫升。 ｜ 评分要点：算式正确给分；先算 25 × 4 = 100 最不易出错。","word","三数连乘(25×4凑百巧算)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560；756 - 560 = 196；196 ÷ 28 = 7；故商为 27。 ｜ 评分要点：答案正确给分。","fill","除数为两位数整除",null],[1,"943 ÷ 26 = ?（写出商及余数）","36 … 7",[],"26 × 36 = 936；943 - 936 = 7，故为 36 … 7。 ｜ 评分要点：商与余数必须全对。","fill","两位数除数有余数",null],[1,"689 ÷ 34 = ?（写出商及余数）","20 … 9",[],"34 × 20 = 680，余 9；十位商 2 后，个位 9 不够 34 除必须补 0，得 20 … 9。 ｜ 评分要点：漏写商的个位 0（写成 2…9）得 0 分。","fill","三位数除以两位数商末尾补0",null],[2,"妈妈用 4 张 50 元纸币买每条售 18 元的毛巾，她“最多”可买毛巾多少条？（列式计算，须写横式、步骤、答案及答句）","11 条",[],"最多可买：50 × 4 ÷ 18 = 200 ÷ 18 = 11（条）… 2（元）\n余下的 2 元不足以再买一条。\n答：她最多可买毛巾 11 条。 ｜ 评分要点：去尾法答案为 11 条；若误用进一法答 12 条扣答案分。","word","余数逻辑：去尾法(最多可买)、隐藏总金额(4张50元)",null],[3,"把 490 除以“最大的两位偶数”，商是 ______。","5",[],"最大的两位数是 99（奇数），故最大的两位偶数是 98；490 ÷ 98 = 5。 ｜ 评分要点：误除以 99 或 90 得 0 分。","fill","隐藏常识：最大两位偶数=98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"先算除法：864 ÷ 18 = 48；再算减法：520 - 48 = 472。 ｜ 评分要点：答案正确给分。","fill","先除后减四则顺序",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"先算括号：12 × 3 = 36；再算除法：216 ÷ 36 = 6；最后 315 - 6 = 309。 ｜ 评分要点：若忽略括号写成 216 ÷ 12 × 3 = 54 得 0 分。","fill","多步括号内乘除再加减",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"括号内：14 × 9 = 126，126 ÷ 21 = 6；175 + 6 - 46 = 135。 ｜ 评分要点：答案正确给分。","fill","括号连乘除再加减",null],[2,"每盒芒果有 16 个，每盒奇异果有 28 个。阿姨把 1 盒芒果和 2 盒奇异果平均分给 4 个家庭，每个家庭分得水果多少个？（必须用括号列综合算式）","18 个",[],"每个家庭分得：(16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18（个）\n答：每个家庭分得水果 18 个。 ｜ 评分要点：漏写括号写成 16 + 28 × 2 ÷ 4 算式错全题 0 分！","word","必须用括号列式、合购再平分",null],[2,"午餐盒饭原价每盒售 38 元，欣怡带的钱刚好可买 3 盒。今天盒饭特价每盒 29 元，欣怡买了 2 盒后，还余 ______ 元。","56",[],"欣怡原有钱数：38 × 3 = 114 元；买 2 盒特价盒饭用去 29 × 2 = 58 元；还余 114 - 58 = 56 元。 ｜ 评分要点：答案正确给分。","fill","原价推本金再特价求余额",null],[2,"弟弟有一罐 320 粒装的果汁糖，吃掉了 264 粒后，余下的糖刚好在两星期内吃完。这两星期内，他平均每天吃糖 ______ 粒。","4",[],"两星期有 14 天；余下 320 - 264 = 56 粒；平均每天吃 56 ÷ 14 = 4 粒。 ｜ 评分要点：误除以 2 或 7 得 0 分。","fill","先减余下再除以两星期(14天)",null],[3,"已知 2008 年是闰年，那么“2008、2012、2016、2020、2024”这五年合共有 ______ 天。","1830",[],"这五个年份全都是 4 的倍数（皆为闰年），每年各有 366 天；合共有 366 × 5 = 1830 天。 ｜ 评分要点：误以平年 365 乘 5（1825 天）得 0 分。","fill","连续五个闰年总天数陷阱",null],[1,"一套百科全书原价 420 元，书展优惠价售 355 元。哥哥和弟弟以优惠价合买一套，平均每人应付 ______ 元 ______ 角。","177，5",[],"原价 420 元为多余信息；355 ÷ 2 = 177.5 元，即 177 元 5 角。 ｜ 评分要点：全对才给分；误把 0.5 元写成 50 角得 0 分。","fill","合买优惠套装每人付几元几角",null],[2,"菜心每公斤售 16 元，白菜每公斤售价是菜心的一半。妈妈买菜心和白菜“各 2 公斤”，她共需付款多少元？","48 元",[],"白菜每公斤 16 ÷ 2 = 8 元；共需付：(16 + 16 ÷ 2) × 2 = 24 × 2 = 48（元）\n答：她共需付款 48 元。 ｜ 评分要点：漏看“各 2 公斤”只算 1 公斤和答 24 元全题 0 分。","word","各买两公斤＋单价一半两步计算",null]],"MATH-P4-03-FACTORS":[[1,"下列哪些数可以被 3 整除？（填写所有英文字母，全对才给分）\nA. 1245   B. 2468   C. 5070   D. 6214","A、C",[],"A: 1+2+4+5=12（可）；B: 2+4+6+8=20（否）；C: 5+0+7+0=12（可）；D: 6+2+1+4=13（否）。 ｜ 评分要点：全对才给分。","fill","3的整除性(数字和为3的倍数)、全对才给分",null],[1,"(a) 782 最少要加上 ______，才可被 5 整除；(b) 3067 最少要减去 ______，才可被 10 整除。","(a) 3；(b) 7",[],"(a) 个位 2 加 3 变 5（785）可被 5 整除；(b) 个位减 7 变 0（3060）可被 10 整除。 ｜ 评分要点：每空 1 分。","fill","最少加上或减去多少可被5/10整除",null],[2,"写出一个最小而又“能被 5 整除”的四位奇数：______","1005",[],"能被 5 整除的个位是 0 或 5；因须为奇数，个位必为 5；最小四位数千位为 1、百十位补 0，得 1005。 ｜ 评分要点：写 1000（偶数）或 1025 均得 0 分。","fill","最小四位奇数且能被5整除",null],[2,"三位数“★52”可以被 3 整除，★ 最大可能是 ______。","8",[],"数字和 ★ + 5 + 2 = ★ + 7 须为 3 的倍数；★ 可为 2、5 或 8，最大是 8（852 ÷ 3 = 284）。 ｜ 评分要点：只答 2 或 5（非最大）得 0 分。","fill","三位数缺位能被3整除求最大值",null],[3,"四位数“2 □ 4 △”能同时被 2 和 3 整除，填入适当的数字使这个四位数的数值最大：2 ______ 4 ______","2946",[],"要令数值最大，先令百位 □ 取最大数字 9；此时数字和为 2 + 9 + 4 + △ = 15 + △；要同时被 2（偶数）和 3 整除，△ 须为偶数且令 15 + △ 为 3 的倍数，故 △ 可为 0 或 6，取最大 6 得 2946。 ｜ 评分要点：写 2848（不能被 3 整除）或 2940（非最大）得 0 分。","fill","同时被2和3整除求最大四位数",null],[2,"可以被 3 整除的最大两位数和最小两位数相差 ______。","87",[],"最大能被 3 整除的两位数是 99，最小两位数是 12；相差 99 - 12 = 87。 ｜ 评分要点：误以 3 为最小两位数（99 - 3 = 96）得 0 分。","fill","被3整除最大与最小两位数之差",null],[1,"列举 24 的所有因数（全对才给分）：______","1，2，3，4，6，8，12，24",[],"配对相乘法：1×24、2×12、3×8、4×6，共 8 个因数。 ｜ 评分要点：漏写任何一个因数（尤易漏 1 或 24）全题 0 分。","fill","列举所有因数防漏写1与自己、全对才给分",null],[1,"某数的第 7 个倍数是 63，那么在这个数的所有因数中，最小的是 ______，最大的是 ______。","1，9",[],"这个数是 63 ÷ 7 = 9；任何正整数最小的因数必为 1，最大的因数必为该数本身（即 9）。 ｜ 评分要点：每空 1 分。","fill","由第k个倍数反推原数及其最小最大因数",null],[1,"列举 10 至 25 以内的所有质数（全对才给分）：______","11，13，17，19，23",[],"逐一检验：11、13、17、19、23 皆只有 1 和自己两个因数；15=3×5、21=3×7 均为合数。 ｜ 评分要点：全对才给分；常误把 21 当质数。","fill","列举区间质数防误把15/21/27当质数、全对才给分",null],[2,"如果 P 是一个质数，下列哪一项描述是“不正确”的？","P 必定是奇数",["P 只有两个因数","1 是 P 的因数","P 的 2 倍是合数"],"2 是质数，但 2 是偶数，所以“质数必定是奇数”不正确！其余三项均正确。 ｜ 评分要点：选“P 必定是奇数”给分。","mc","2是唯一偶数质数(打破“质数必为奇数”迷思)",null],[1,"把任意两个质数相乘，所得的积一定是什么数？","合数",["质数","偶数","奇数"],"设两个质数为 p 和 q，其积 p×q 至少有 1、p、q、p×q（若 p=q 仍有 1、p、p² 共 3 个因数），故必为合数。 ｜ 评分要点：选“合数”给分。","mc","两个质数相乘的积必为合数",null]],"MATH-P4-04-HCFLCM":[[1,"用列举法找出 18 和 24 的最大公因数（H.C.F.）：\n(a) 18 的所有因数：______；(b) 24 的所有因数：______；(c) 18 和 24 的 H.C.F. 是 ______。","(a) 1, 2, 3, 6, 9, 18；(b) 1, 2, 3, 4, 6, 8, 12, 24；(c) 6",[],"两者的公因数是 1、2、3、6，其中最大公因数（H.C.F.）是 6。 ｜ 评分要点：(a)、(b) 全对才给该小题分。","fill","列举法求HCF",null],[1,"利用短除法，求 24 和 36 的 H.C.F.：______","12",[],"24 和 36 同除以 2 得 12、18；再除以 2 得 6、9；再除以 3 得 2、3（互质）。H.C.F. = 2 × 2 × 3 = 12。 ｜ 评分要点：答案正确给分；学生常漏除最后公因数 3 而误答 4。","fill","短除法求HCF",null],[1,"求 12 和 18 的最小公倍数（L.C.M.）：______","36",[],"12 和 18 的 H.C.F. 是 6，余商为 2 和 3，故 L.C.M. = 6 × 2 × 3 = 36。 ｜ 评分要点：答案正确给分。","fill","短除法求LCM",null],[1,"已知 45 是 9 的倍数，那么：(a) 9 和 45 的 H.C.F. 是 ______；(b) 9 和 45 的 L.C.M. 是 ______。","(a) 9；(b) 45",[],"若大数是小数的倍数，则 H.C.F. = 小数 (9)，L.C.M. = 大数 (45)。 ｜ 评分要点：每空 1 分。","fill","倍数关系两数的HCF与LCM速算",null],[1,"(a) 8 和 9 的最大公因数是 ______；(b) 8 和 9 的最小公倍数是 ______。","(a) 1；(b) 72",[],"相邻两正整数（8 和 9）互质，最大公因数为 1，最小公倍数为两数之积 8 × 9 = 72。 ｜ 评分要点：每空 1 分；学生常把互质 HCF 误填 0。","fill","互质两数的HCF=1与LCM=积",null],[1,"14 和 9 的第一个公倍数（L.C.M.）是 126，它们的第三个公倍数是 ______。","378",[],"所有公倍数皆是 L.C.M. 的倍数，故第三个公倍数 = 126 × 3 = 378。 ｜ 评分要点：答案正确给分。","fill","由第1个公倍数求第k个公倍数",null],[2,"A 线公交车每 12 分钟发出一班，B 线公交车每 15 分钟发出一班。两线公交车于上午 8 时整同时发出，它们下一次同时发出是上午 ______ 时 ______ 分。","9 时整（9 时 0 分）",[],"12 和 15 的 L.C.M. 是 60 分钟（即 1 小时）；上午 8 时加 1 小时 = 上午 9 时整。 ｜ 评分要点：答案正确给分。","fill","LCM生活应用：公交车同时发车",null],[2,"老师有 30 支铅笔和 45 块橡皮，要把全部文具平均分装成若干份完全相同的礼物包（没有剩余），最多可分装成 ______ 份礼物包。","15",[],"最多可分份数即 30 和 45 的最大公因数（H.C.F.）= 15 份（每份有 2 支铅笔和 3 块橡皮）。 ｜ 评分要点：混淆 HCF 与 LCM 误答 90 得 0 分。","fill","HCF生活应用：剪最大等长绳或最多礼包",null],[3,"两个数的最大公因数是 6，最小公倍数是 36。已知其中一个数是 12，另一个数是 ______。","18",[],"利用性质“甲数 × 乙数 = H.C.F. × L.C.M.”：6 × 36 = 216，另一个数 = 216 ÷ 12 = 18。验算：H.C.F.(12,18)=6，L.C.M.(12,18)=36。 ｜ 评分要点：答案正确给分。","fill","由HCF与LCM及区间反推两数",null]],"MATH-P4-06-IMPROPER":[[1,"下列哪一个分数“不是”假分数？","7/8",["8/8","19/7","15/6"],"假分数的分子大于或等于分母（故 8/8 也属假分数）；只有 7/8 的分子小于分母，是真分数。 ｜ 评分要点：选 7/8 给分；学生常误把 8/8 当非假分数而错选。","mc","分子等于分母(7/7)属假分数",null],[1,"把 12 又 5/8 化为假分数：______","101/8",[],"分子 = 12 × 8 + 5 = 96 + 5 = 101，分母保持 8，得 101/8。 ｜ 评分要点：答案正确给分。","fill","带分数化假分数",null],[1,"把 42/8 化为最简带分数：______","5 又 1/4",[],"42 ÷ 8 = 5 … 2，即 5 又 2/8，再分子分母同除以 2 约至最简得 5 又 1/4。 ｜ 评分要点：未约至最简（只写 5 又 2/8）扣分或 0 分（四年级起必守要点！）。","fill","假分数化带分数并约至最简",null],[1,"比较大小，填上“>”、“<”或“=”：(a) 6 ___ 48/8；(b) 13/13 ___ 5/6。","(a) =；(b) >",[],"(a) 48 ÷ 8 = 6，故相等；(b) 13/13 = 1，大于真分数 5/6。 ｜ 评分要点：每空 1 分。","fill","整数与假分数相等辨识",null],[3,"把 7/8、9/10 和 5/6 由大到小排列（全对才给分）：______ > ______ > ______","9/10 > 7/8 > 5/6",[],"三个分数都只差 1 份便等于 1：9/10 距 1 差 1/10（最小）、7/8 差 1/8、5/6 差 1/6（最大）；距离 1 越近数值越大，故 9/10 > 7/8 > 5/6。 ｜ 评分要点：全对才给分；属高阶数感比较题。","fill","异分母巧化同分子或与1比较排序",null]],"MATH-P4-07-EQUIV":[[1,"在括号内填上适当的数：(a) 5/9 = ( ___ )/18 = ( ___ )/54；(b) 7 = ( ___ )/4。","(a) 10，30；(b) 28",[],"(a) 分子分母同乘 2 得 10/18，同乘 6 得 30/54；(b) 7 × 4 = 28，即 28/4。 ｜ 评分要点：每空 1 分。","fill","连续扩分等值分数、整数化假分数",null],[1,"把 36/48 约至最简分数：______","3/4",[],"36 和 48 的 H.C.F. 是 12；分子分母同除以 12 得 3/4。 ｜ 评分要点：未约至最简（如 6/8 或 9/12）不给分。","fill","约分至最简分数",null],[2,"把 0.28、1.105 和 1 又 2/10 由大到小排列（全对才给分）：______ > ______ > ______","1 又 2/10 > 1.105 > 0.28",[],"把 1 又 2/10 化为小数 1.2（即 1.200）；比较十分位：1.200 > 1.105 > 0.28。 ｜ 评分要点：全对才给分；常见失分为误以为小数位较多的 1.105 较大。","fill","分数与小数混排比较、全对才给分",null],[2,"今年 2 月份有 28 天，其中 1/4 是公众及学校假期，其余的日子都要上学。今年 2 月份要上学的日子有 ______ 天。","21",[],"假期天数：28 ÷ 4 = 7 天；上学天数：28 - 7 = 21 天（或上学占 3/4，28 ÷ 4 × 3 = 21 天）。 ｜ 评分要点：只答假期 7 天（未看清问“上学日子”）得 0 分。","fill","已知假期占1/4反求上学天数",null],[3,"右图是一个 3×3 正方形方格图（共 9 个相同小方格），其中 3 个完整小方格和 2 个沿对角线分开的半格涂了阴影。阴影部分占全图的几分之几？","4/9",[],"2 个半格可拼成 1 个完整小方格；阴影总面积 = 3 + 1 = 4 格，占全图的 4/9。 ｜ 评分要点：若误把半格当完整格数成 5/9 得 0 分。","fill","方格与对角线半格合并求最简分数",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"如果 4/7 = 8/14 = y/21，那么 y = ______。","12",[],"分母由 7 乘 3 变为 21，分子 4 亦乘 3 得 y = 12。 ｜ 评分要点：答案正确给分。","fill","扩分求代数未知数y",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ?（答案必须约至最简分数）","1 又 1/4",[],"7/16 + 13/16 = 20/16 = 1 又 4/16 = 1 又 1/4。 ｜ 评分要点：答 20/16 或 1 又 4/16（未约至最简）扣分。","fill","同分母分数加法化带分数并约简",null],[1,"5 又 5/9 + 4 又 7/9 = ?（答案必须约至最简分数）","10 又 1/3",[],"整数 5+4=9，分数 5/9 + 7/9 = 12/9 = 1 又 3/9 = 1 又 1/3；合计 9 + 1 又 1/3 = 10 又 1/3。 ｜ 评分要点：答 9 又 12/9 或 10 又 3/9 均未化最简，扣分。","fill","带分数相加进位并约简",null],[1,"8 - 2 又 3/10 = ?","5 又 7/10",[],"把 8 写成 7 又 10/10；7 - 2 = 5，10/10 - 3/10 = 7/10，得 5 又 7/10。 ｜ 评分要点：常见错误：直接算 8 - 2 = 6 漏借 1 而误写 6 又 3/10（0 分）。","fill","整数减带分数借1",null],[1,"3 又 5/14 + 9/14 - 6/14 = ?（答案必须约至最简分数）","3 又 4/7",[],"分数部分：5/14 + 9/14 - 6/14 = 8/14 = 4/7；加上整数 3 得 3 又 4/7。 ｜ 评分要点：未约简写 3 又 8/14 扣分。","fill","同分母分数连加减并约至最简",null],[2,"6 又 1/12 - 2 又 7/12 = ?（答案必须约至最简分数）","3 又 1/2",[],"1/12 不够减 7/12，向 6 借 1 化为 5 又 13/12；5 - 2 = 3，13/12 - 7/12 = 6/12 = 1/2，得 3 又 1/2。 ｜ 评分要点：未约至最简（写 3 又 6/12）扣分。","fill","带分数退位减法借1并约简",null],[1,"妹妹体重是 34 又 3/8 公斤，姐姐体重是 41 又 3/8 公斤，二人的体重合共多少公斤？（答案约至最简）","75 又 3/4 公斤",[],"合共重：34 又 3/8 + 41 又 3/8 = 75 又 6/8 = 75 又 3/4（公斤）\n答：二人的体重合共 75 又 3/4 公斤。 ｜ 评分要点：未约至最简（75 又 6/8）扣答案分。","word","同分母带分数加法应用",null],[2,"绿色丝带长 5 又 3/10 米，橙色丝带比绿色丝带短 3 又 7/10 米。这两条丝带合共长多少米？（列式计算，答案须约至最简）","6 又 9/10 米",[],"橙色丝带长：5 又 3/10 - 3 又 7/10 = 1 又 6/10（米）\n两条共长：5 又 3/10 + 1 又 6/10 = 6 又 9/10（米）\n答：这两条丝带合共长 6 又 9/10 米。 ｜ 评分要点：常见错误：只求出橙色丝带长度便作结，漏加绿色丝带！","word","两步带分数减加求总长、须约至最简",null],[2,"工程队维修一段全长 40 米的道路，上午维修了 18 又 5/8 米，下午维修了 19 又 7/8 米，未完成的部分还余多少米？（答案须约至最简）","1 又 1/2 米",[],"未完成部分：40 - (18 又 5/8 + 19 又 7/8) = 40 - 38 又 4/8 = 1 又 4/8 = 1 又 1/2（米）\n答：未完成的部分还余 1 又 1/2 米。 ｜ 评分要点：答案未约简（1 又 4/8）扣分。","word","整数减两段带分数和、必须约至最简",null]],"MATH-P4-09-DEC1":[[1,"每个大正方格代表 1：。\n(a) 用小数表示涂色部分：______；(b) 这个小数读作：______。","(a) 2.06；(b) 二点零六",[],"2 个完整正方形为 2，100 格涂 6 格为 0.06，合起来是 2.06，读作“二点零六”。 ｜ 评分要点：误写 2.6 得 0 分；小数部分逐位读出不可读“零点零六个”。","fill","百格图表示两位小数补零读法",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"在“364.287”这个数中：(a) 数字“8”在 ______ 位；(b) 数字“2”表示的数值是 ______。","(a) 百分；(b) 0.2（或 2/10）",[],"小数点后依次为十分位、百分位、千分位。“8”在百分位；“2”在十分位，数值为 0.2。 ｜ 评分要点：每空 1 分；(a) 误写“百位”得 0 分。","fill","小数数位与数值",null],[1,"用小数表示下列分数：(a) 9/10 = ______；(b) 7 又 5/100 = ______；(c) 3 又 24/1000 = ______。","(a) 0.9；(b) 7.05；(c) 3.024",[],"分母 100 占两位小数（5/100 = 0.05）；分母 1000 占三位小数（24/1000 = 0.024）。 ｜ 评分要点：每空 1 分；(b) 误写 7.5、(c) 误写 3.24 均 0 分。","fill","十进分数化小数补零",null],[2,"用小数或整数进行单位换算：(a) 3 米 8 厘米 = ______ 米；(b) 6.07 升 = ______ 毫升；(c) 7 公里 5 米 = ______ 公里。","(a) 3.08；(b) 6070；(c) 7.005",[],"(a) 8 厘米 = 0.08 米，共 3.08 米；(b) 6.07 × 1000 = 6070 毫升；(c) 5 米 = 0.005 公里，共 7.005 公里。 ｜ 评分要点：每空 1 分；(b) 极易误写 6007 或 670、(c) 误写 7.05。","fill","复名数转小数单名数补零",null],[1,"用数字卡“5、0、3”和小数点卡“.”，每张只用一次，组成一个最小的两位小数：______","0.35",[],"个位可放 0 使整数部分最小，十分位放较小的 3，百分位放 5，得 0.35。 ｜ 评分要点：写 3.05 得 0 分（小数个位可放 0！）。","fill","数字卡组最小两位小数",null],[1,"用四舍五入法取近似值：(a) 把 96 取近似值到十位：______；(b) 把 581 取近似值到百位：______。","(a) 100；(b) 600",[],"(a) 个位 6 ≥ 5 须进位，90 加 10 进位变 100；(b) 十位 8 ≥ 5 进位变 600。 ｜ 评分要点：每空 1 分。","fill","四舍五入取近似值到十位/百位",null],[2,"下列哪一个数取近似值到“百位”是 35000？","34991",["35711","34063","35528"],"取到百位看十位：35711 → 35700；34063 → 34100；35528 → 35500；34991 十位是 9 进位，百位 9+1=10 再进千位得 35000！ ｜ 评分要点：选 34991 给分。","mc","四舍五入连续进位陷阱(34991→35000)",null],[3,"商店记录显示某货品售出约 60 件（已用四舍五入法凑整到十位）。实际销量“最大”和“最小”可能相差多少件？","9 件",["5 件","10 件","11 件"],"凑整到十位得 60 的整数范围是 55 至 64；最大 64 与最小 55 相差 64 - 55 = 9 件。 ｜ 评分要点：选 9 件给分；极多学生误把 65 列入范围而错答 10 件。","mc","由凑整到十位近似值反推原数上下界",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"把 8 视为 8.00，小数点对齐相加：8.00 + 7.65 = 15.65。 ｜ 评分要点：误把 8 对齐百分位写成 7.73 得 0 分。","fill","整数与小数加法对齐小数点",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20，去掉小数末尾多余的 0，写作 14.2。 ｜ 评分要点：小学评分要求去掉小数末尾无意义的 0（除非题目要求保留至指定小数位）。","fill","两位小数相加末尾去零",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22。 ｜ 评分要点：常见失分为直接落 78 误答 8.78（0 分）。","fill","整数减两位小数补零退位",null],[2,"在“15.56”这个数中，两个“5”所表示的数值相差 ______。","4.5",[],"个位的“5”表示 5，十分位的“5”表示 0.5；两者相差 5 - 0.5 = 4.5。 ｜ 评分要点：答案正确给分。","fill","同一数字在不同小数数位之差",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"先加后减避免不够减：(18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06。 ｜ 评分要点：答案正确给分。","fill","小数带符号搬家避负数巧算",null],[3,"如果 20.54 - 15.7 + ▲ = 24.1，那么 ▲ = ______。","19.26",[],"先算左边已知部分：20.54 - 15.7 = 4.84；因此 4.84 + ▲ = 24.1，▲ = 24.1 - 4.84 = 19.26。 ｜ 评分要点：答案正确给分。","fill","小数混合逆推未知数",null],[2,"陈先生骑自行车由甲地前往乙地走了 2400 米，再前往丙地走了 2 公里 850 米，他全程共走了 ______ 公里（用小数作答）。","5.25",[],"2400 米 = 2.4 公里；2 公里 850 米 = 2.85 公里；2.4 + 2.85 = 5.25 公里。 ｜ 评分要点：须按题目要求用小数公里作答（不可漏去末尾 0）。","fill","小数单位连加(2000米+2公里800米)",null]],"MATH-P4-12-AREA1":[[1,"一张 20 元纸币的面积约是 98 ______。","平方厘米",["厘米","米","平方米"],"面积必须用“平方”单位；纸币尺寸约 14 cm × 7 cm ≈ 98 平方厘米。 ｜ 评分要点：选“平方厘米”给分。","mc","区分长度单位与面积单位",null],[1,"一块正方形木板的边长是 8 m，它的面积是多少 m²？","64 m²",["16 m²","32 m²","80 m²"],"正方形面积 = 边长 × 边长 = 8 × 8 = 64 m²（32 m 是周长，不是面积）。 ｜ 评分要点：选 64 m² 给分。","mc","混淆正方形面积与周长(8×8 vs 8×4)",null],[1,"一张面积是 96 cm² 的长方形卡纸，宽是 8 cm，它的长是 ______ cm。","12",[],"长 = 面积 ÷ 宽 = 96 ÷ 8 = 12 cm。 ｜ 评分要点：答案正确给分。","fill","已知长方形面积与宽反求长",null],[1,"一个长方形草坪长 36 米，宽是长的一半，这个草坪的面积是多少平方米？","648 平方米",[],"宽 = 36 ÷ 2 = 18（米）\n草坪面积：36 × (36 ÷ 2) = 36 × 18 = 648（平方米）\n答：这个草坪的面积是 648 平方米。 ｜ 评分要点：算式、单位与答句齐全。","word","宽是长的一半再求面积",null],[1,"细看方格纸上的涂色图形（每小格边长 1 cm，面积 1 cm²）：图中共有 11 个完整方格及 4 个半格三角形。涂色部分的面积是 ______ cm²。","13",[],"4 个半格拼成 2 个完整方格；总面积 = 11 + 2 = 13 cm²。 ｜ 评分要点：答案正确给分。","fill","方格纸数格子(2个半格=1格)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"老师把一张大画纸平均剪成 4 份，每份都是一个边长 9 cm 的正方形。原来这张大画纸的面积是多少 cm²？","324 cm²",[],"原来画纸面积：9 × 9 × 4 = 81 × 4 = 324（cm²）\n答：原来这张大画纸的面积是 324 cm²。 ｜ 评分要点：常见失分为只算 9 × 4 = 36（错算周长）。","word","画纸平分4个正方形求原画纸面积",null],[2,"一张长方形地垫长 4 米，宽 200 厘米，这张地垫的面积是 ______ 平方米。","8",[],"先把单位统一成米：200 厘米 = 2 米；面积 = 4 × 2 = 8 平方米。 ｜ 评分要点：直接算 4 × 200 = 800 得 0 分！","fill","面积单位混用(米与厘米先统一)",null],[2,"用一条长 1 米的铁丝刚好围成一个正方形，这个正方形的面积是 ______ 平方厘米。","625",[],"1 米 = 100 厘米；正方形边长 = 100 ÷ 4 = 25 厘米；面积 = 25 × 25 = 625 平方厘米。 ｜ 评分要点：答案正确给分；双重陷阱（先化 100 cm、再除以 4 得边长、最后平方）。","fill","1米绳围正方形求平方厘米(单位换算＋周长反推面积)",null],[2,"一块长方形草地的周长是 256 米，宽是 58 米，这块草地的面积是多少平方米？（列写横式、步骤、答案及答句）","4060 平方米",[],"长方形的长 = 256 ÷ 2 - 58 = 128 - 58 = 70（米）\n草地面积：70 × 58 = 4060（平方米）\n答：这块草地的面积是 4060 平方米。 ｜ 评分要点：先求长（2分）、再求面积（2分）、单位与答句（2分）。","word","周长反推面积(必考经典题)",null],[2,"从一张长 18 cm、宽 11 cm 的长方形手工纸上，剪出一个“最大”的正方形，余下部分的面积是 ______ cm²。","77",[],"最大正方形的边长等于原长方形的宽（11 cm）；余下部分长 11 cm、宽 18 - 11 = 7 cm，面积 = 11 × 7 = 77 cm²（或 18×11 - 11×11 = 77）。 ｜ 评分要点：答案正确给分。","fill","从长方形剪出最大正方形求余下面积",null],[1,"(a) 9 升 34 毫升 = ______ 毫升；(b) 50 厘米 1 毫米 = ______ 毫米。","(a) 9034；(b) 501",[],"(a) 9000 + 34 = 9034 毫升；(b) 50 × 10 + 1 = 501 毫米。 ｜ 评分要点：每空 1 分。","fill","复习容量与长度单位换算",null],[1,"航班 HX101 于 `10:20` 起飞，航班 HX102 于 `16:55` 起飞。两班航班的起飞时间相差 ______ 小时 ______ 分钟。","6，35",[],"16 时 55 分减去 10 时 20 分 = 6 小时 35 分钟。 ｜ 评分要点：全对才给分。","fill","航班起飞时间差计算",null],[2,"学校的圣诞及新年假期由 12 月 23 日开始至次年 1 月 3 日结束（包括首尾两天），整个假期共有 ______ 天。","12",[],"12 月有 31 天：12 月占 31 - 23 + 1 = 9 天；1 月占 3 天；合共 9 + 3 = 12 天。 ｜ 评分要点：漏加 1（误算 31 - 23 = 8）或忘记 12 月有 31 天均得 0 分。","fill","跨年假期首尾均计总天数(12月31天)",null]],"MATH-P4-11-PERIM":[[1,"计算下列图形的周长：\n(a) 边长 7 cm 的正方形周长是 ______ cm；\n(b) 长 23 m、宽 11 m 的长方形周长是 ______ m。","(a) 28；(b) 68",[],"(a) 7 × 4 = 28 cm；(b) (23 + 11) × 2 = 34 × 2 = 68 m。 ｜ 评分要点：每空 1 分；(b) 常见错误漏乘 2 只写 34 m。","fill","正方形与长方形周长计算",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"一个长方形花圃的周长是 72 米，花圃的长是 22 米，宽是多少米？","14 米",["28 米","36 米","50 米"],"长 + 宽 = 72 ÷ 2 = 36 米；宽 = 36 - 22 = 14 米。 ｜ 评分要点：选 14 米给分；干扰项 50 米 = 72 - 22（忘记除以 2）。","mc","已知长方形周长与长反求宽",null],[2,"计算右面阶梯形（所有转角皆为直角）的周长：。这个图形的周长是 ______ cm。","84",[],"利用平移法把右上阶梯的横边向上推、竖边向右推，刚好补成一个长 24 cm、宽 18 cm 的完整长方形！周长 = (24 + 18) × 2 = 84 cm。 ｜ 评分要点：答案正确给分；学生常因不知局部短边长而放弃。","fill","平移法求阶梯形周长",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"在一张长 20 cm、宽 14 cm 的长方形纸的顶边中间，剪去一个宽 6 cm、深 5 cm 的长方形缺口（成凹字形）。余下图形的周长是 ______ cm。","78",[],"把缺口底边（6 cm）向上平移可补回原顶边，但缺口左右两条各长 5 cm 的垂直边无法抵消，必须额外加上！周长 = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm。 ｜ 评分要点：极易套用阶梯平移法而误答 68 cm（漏加两条 5 cm 内边），得 0 分！","fill","凹槽“U字形”周长不可漏算两条内深边",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"把 3 个边长都是 6 cm 的相同正方形排成一行拼成一个大长方形，这个大长方形的周长是 ______ cm。","48",[],"大长方形长 = 6 × 3 = 18 cm，宽 = 6 cm；周长 = (18 + 6) × 2 = 48 cm（不能用 24 × 3 = 72 cm，因中间 4 条接合边已藏在内部）。 ｜ 评分要点：误用 3 个正方形周长相加答 72 cm 得 0 分。","fill","拼图周长变化：并排拼成长方形周长减少内边",null]],"MATH-P4-13-AREA2":[[1,"右图由一个长 7 cm、宽 5 cm 的长方形和一个边长 4 cm 的正方形并排拼成（不重叠）。整个图形的面积是 ______ cm²。","51",[],"长方形面积 = 7 × 5 = 35 cm²；正方形面积 = 4 × 4 = 16 cm²；总面积 = 35 + 16 = 51 cm²。 ｜ 评分要点：答案正确给分。","fill","分割法求L形组合图形面积",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"把两张大小相同的长方形卡纸（每张长 8 cm、宽 2 cm）成直角部分重叠成十字形。整个图形所占的面积是多少 cm²？","28 cm²",["16 cm²","24 cm²","32 cm²"],"两张卡纸面积和 = 8 × 2 × 2 = 32 cm²；中间重叠部分是一个边长 2 cm 的正方形（面积 2 × 2 = 4 cm²）；净占面积 = 32 - 4 = 28 cm²。 ｜ 评分要点：选 28 cm² 给分；干扰项 32 cm² 专测忘记减去重叠区！","mc","重叠图形面积须减去重叠正方形",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"一张长 14 cm、宽 10 cm 的长方形相框，中间露出长 8 cm、宽 6 cm 的相片位置。相框木边（阴影部分）的面积是 ______ cm²。","92",[],"大长方形面积 = 14 × 10 = 140 cm²；中间空白面积 = 8 × 6 = 48 cm²；阴影面积 = 140 - 48 = 92 cm²。 ｜ 评分要点：答案正确给分。","fill","大减小求画框阴影面积",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"按四边形的包含关系，以下哪一种四边形是“长方形的一种”？","正方形",["菱形","梯形","一般平行四边形"],"正方形具备四个直角及对边相等平行，完全符合长方形的定义，因此正方形是长方形（亦是菱形与平行四边形）的一种。 ｜ 评分要点：选“正方形”给分。","mc","集合包含关系：正方形是长方形的一种",null],[1,"一般平行四边形和菱形有哪些“相同”的特性？\nI. 两组对边长度分别相等  II. 两组对边分别平行  III. 四条边长度全部相等","只有 I 和 II",["只有 I 和 III","只有 II 和 III","I、II 和 III"],"两者都有两组对边平行且相等（I 和 II）；但只有菱形一定四边全相等（III 不适用于一般平行四边形）。 ｜ 评分要点：选“只有 I 和 II”给分。","mc","平行四边形与菱形共同特性(I/II/III选择)",null],[1,"子乐有 3 根竹签，分别长 5 cm、5 cm 和 8 cm。要拼出一个平行四边形，他还需要一根长 ______ cm 的竹签。","8",[],"平行四边形两组对边分别相等，已有两根 5 cm 和一根 8 cm，故还缺一根 8 cm。 ｜ 评分要点：答案正确给分。","fill","竹签拼搭平行四边形缺哪条边",null],[1,"在 5×5 方格纸上，若四个顶点分别在 (2,4)、(4,2)、(2,0) 和 (0,2)，顺次连线组成的图形是正方形；若改把左右顶点收窄为 (3,2) 和 (1,2)，则会组成一个四边相等但没有直角的 ______ 形。","菱",[],"对角线互相垂直平分但长度不相等（纵 4 格、横 2 格），四条斜边全部相等且没有直角，必为菱形。 ｜ 评分要点：答案正确给分。","fill","钉子板／方格纸绘制菱形(四边相等无直角)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"浩轩有两条分别长 5 cm 和 8 cm 的木棒，他必须加上以下哪一条木棒，才可以围成一个三角形？","8 cm",["3 cm","13 cm","15 cm"],"第三边必须大于两边之差（8 - 5 = 3 cm）且小于两边之和（8 + 5 = 13 cm），即介于 4 cm 至 12 cm 之间，故选 8 cm。 ｜ 评分要点：选 8 cm 给分；3 cm（3+5=8）及 13 cm（5+8=13）刚好压线，不能围成三角形。","mc","三角形第三边长度范围",null]],"MATH-P4-16-DISSECT":[[2,"把两个大小完全相同的“等腰直角三角形”沿等长边拼合，以下哪一种图形是“不能”拼出来的？","梯形",["正方形","平行四边形","较大的等腰直角三角形"],"沿斜边拼可得正方形；沿直角边拼可得较大等腰直角三角形或平行四边形；但任何拼法都无法只形成一组平行边的梯形。 ｜ 评分要点：选“梯形”给分。","mc","两个相同等腰直角三角形拼图(不能拼梯形)",null],[1,"把两个大小和形状完全相同的菱形（非正方形）沿其中一条边贴合，一定可以拼成一个 ______。","平行四边形",["正方形","长方形","梯形"],"菱形对边平行且四边相等，两个相同菱形并排拼合后上下两边仍平行且左右两边平行，成平行四边形。 ｜ 评分要点：选“平行四边形”给分。","mc","两相同菱形拼合",null],[1,"(a) 用 4 个完全相同的等边三角形可以拼出一个 ______；(b) 用 2 个三角形和 3 个长方形可以拼出一个 ______。","(a) 三棱锥；(b) 三棱柱",[],"(a) 1 个三角形底面 + 3 个三角形侧面 = 三棱锥（三角锥体）；(b) 2 个三角形底面 + 3 个长方形侧面 = 三棱柱（三角柱体）。 ｜ 评分要点：每空 1 分。","fill","由平面组件反推立体图形名称",null],[3,"右图由 4 个大小相同的等边三角形拼成一个大等边三角形（上 1 个、下排 3 个：左正、中倒、右正）。在这个图中，合共可以数出多少个“菱形”？","3",[],"中间倒立的等边三角形可分别与“上方三角形”、“左下三角形”和“右下三角形”两两拼合，共构成 3 个不同朝向的菱形！ ｜ 评分要点：常漏数斜向菱形而误答 1 或 2 个（0 分）。","fill","组合图形防漏数菱形个数",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"下列哪一个平面图形“不是”轴对称图形（即有 0 条对称轴）？","一般平行四边形（非长方形亦非菱形）",["长方形","菱形","等腰梯形"],"长方形有 2 条、菱形有 2 条、等腰梯形有 1 条对称轴；一般平行四边形无论沿哪条线对折两边都不能完全重合，有 0 条对称轴！ ｜ 评分要点：选“一般平行四边形”给分；属小学对称单元头号必考陷阱！","mc","一般平行四边形没有对称轴(0条)",null],[1,"填写以下平面图形的对称轴数目：(a) 正方形有 ______ 条；(b) 等边三角形有 ______ 条；(c) 长方形（非正方形）有 ______ 条。","(a) 4；(b) 3；(c) 2",[],"正方形沿两对中线及两条对角线共 4 条；等边三角形 3 条；长方形只有 2 条（沿对角线对折不会重合！）。 ｜ 评分要点：每空 1 分；(c) 常被误答 4 条。","fill","常见多边形对称轴数目",null],[1,"以下哪些英文字母是轴对称图形？（全对才给分）`A  F  H  M  N  S  T`","A、H、M、T",[],"A、M、T 有 1 条垂直对称轴；H 有 2 条对称轴；F、N、S 没有对称轴（注：N 和 S 只有旋转对称，非轴对称）。 ｜ 评分要点：全对才给分；学生常把旋转对称的 N、S 误作轴对称。","fill","英文字母轴对称辨识、全对才给分",null]],"MATH-P4-14-COMPASS8":[[1,"如果思琪现在面向“东南方”，那么她的背向是哪一方？","西北方",["西南方","东北方","西方"],"东对西、南对北，故东南方的相反方向是西北方。 ｜ 评分要点：选“西北方”给分。","mc","八方向相反方向对应",null],[1,"子乐原本面向东北方，(a) 他向右转一个直角后会面向 ______ 方；(b) 若改为向左转两个直角，则会面向 ______ 方。","(a) 东南；(b) 西南",[],"顺时针八方向：北→东北→东→东南→南→西南→西→西北。每转 1 个直角跨越 2 格：东北向右转 90° 到东南；转 180° 到相反方向西南。 ｜ 评分要点：每空 1 分。","fill","八方向转直角(顺逆时针90°/180°)",null],[1,"根据动物公园位置图（上方为北方，3×3 网格：上排“学校、鲨鱼馆、剧场”｜中排“熊猫馆、公交总站、洗手间”｜下排“小吃亭、企鹅馆、邮局”）：\n(a) 邮局在公交总站的 ______ 方；\n(b) 学校在公交总站的 ______ 方；\n(c) ______ 在公交总站的西南方。","(a) 东南；(b) 西北；(c) 小吃亭",[],"以公交总站为中心：右下方邮局为东南方；左上方学校为西北方；左下方小吃亭为西南方。 ｜ 评分要点：每空 1 分。","fill","八方向网格相对参照定位",{"kind":"grid_map_8dir","northArrow":"up","grid":[["学校","鲨鱼馆","剧场"],["熊猫馆","公交总站","洗手间"],["小吃亭","企鹅馆","邮局"]]}],[2,"在操场 3×3 网格图中（上方为北方：上排“小卖部、花圃、温室”｜中排“点 A、点 B、点 C”｜下排“入口、点 D、礼堂”）。已知小夏站在“小卖部的东南方”，同时也站在“温室的西南方”。小夏站在哪一点？______","点 B",[],"小卖部（左上）的东南方对角线经过“点 B、礼堂”；温室（右上）的西南方对角线经过“点 B、入口”；两条线交点为“点 B”。 ｜ 评分要点：答案正确给分。","fill","双方向条件求交点位置",{"kind":"grid_map_8dir","northArrow":"up","grid":[["小卖部","花圃","温室"],["点A","点B","点C"],["入口","点D","礼堂"]]}],[2,"细看购物中心平面图（注意：指北针 N 指向“左上方 45°”！3×3 网格：上排“珠宝店、餐厅、精品店”｜中排“服务台、中庭、服装店”｜下排“书店、洗手间、咖啡厅”）：\n(a) 珠宝店在中庭的 ______ 方；\n(b) 餐厅在中庭的 ______ 方；\n(c) 服装店在中庭的 ______ 方。","(a) 北；(b) 东北；(c) 东南",[],"因指北针 N 指左上方：左上=北、上=东北、右上=东、右=东南、右下=南、下=西南、左下=西、左=西北。故珠宝店(左上)在北方、餐厅(正上)在东北方、服装店(正右)在东南方。 ｜ 评分要点：每空 1 分；四年级经典斜向指北针陷阱！","fill","斜向指北针(N指左上方45°!)八方向重定",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["珠宝店","餐厅","精品店"],["服务台","中庭","服装店"],["书店","洗手间","咖啡厅"]]}],[2,"在 3×3 社区地图（上方为北方：上排“邮局、公园、学校”｜中排“书店、广场、菜市场”｜下排“诊所、车站、银行”）中：\n(a) 书店在 ______ 的西南方；\n(b) 诊所在 ______ 的南方。","(a) 公园；(b) 书店（或邮局）",[],"(a) “书店在 X 的西南方”即 X 在书店的东北方——书店（中左）的东北方是公园（上中）！\n(b) 诊所（下左）在书店（中左）和邮局（上左）的南方。 ｜ 评分要点：每空 1 分；(a) 常见失分是找了书店的西南方（反方向）！","fill","反向问法：“A 在 ___ 的西南方”",null],[1,"45A 路公交车从公交总站 (0,2) 开出，先驶往东北方的公园 (1,1)，再向东方驶往商场 (2,1)，最后向北方到达泳池 (2,0)。若公交车沿原路“回程”从泳池驶回公交总站，行驶方向依次是先向 ______ 方，再向 ______ 方，最后向 ______ 方。","南，西，西南",[],"回程每段方向完全相反：北→南、东→西、东北→西南。 ｜ 评分要点：全对才给分。","fill","公交车行车多段方向描述",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"公交总站","pos":[0,2]},{"name":"公园","pos":[1,1]},{"name":"商场","pos":[2,1]},{"name":"泳池","pos":[2,0]}]}],[3,"平面图上没有印上指北针，但已知点 A 在点 B 的正上方，且题目告知“A 在 B 的东南方”。若点 C 在点 B 的正右方，那么 C 在 B 的 ______ 方。","西南",[],"若正上方为东南方，顺时针转 90°（正右方）应为东南方的顺时针 90°：东南 → 南 → 西南！故点 C 在点 B 的西南方。 ｜ 评分要点：答案正确给分；高阶空间旋转推理题。","fill","无北针由已知两点方位反推第三点方位",null]],"MATH-P4-18-BAR2":[[1,"细看“小卖部今天售出的小吃数量”横向条形图（每格代表 10 份）：三明治 30、香肠 20、鸡翅 60、烧卖 70、鱼丸 100。\n(a) 售出鸡翅的数量是三明治的 ______ 倍；\n(b) 售出烧卖的数量占全部小吃的 ______（约至最简分数）。","(a) 2；(b) 1/4",[],"(a) 60 ÷ 30 = 2 倍；(b) 全部共 30+20+60+70+100 = 280 份，烧卖占 70/280 = 1/4。 ｜ 评分要点：(b) 未约至最简（只写 70/280）扣分。","fill","横向条形图读数＋分数约简",{"kind":"bar_chart","orientation":"horizontal","title":"小卖部今天售出的小吃数量","unitPerGrid":10,"items":[{"label":"三明治","value":30},{"label":"香肠","value":20},{"label":"鸡翅","value":60},{"label":"烧卖","value":70},{"label":"鱼丸","value":100}]}],[1,"根据“全校同学最喜爱的学科”条形图（每 1 格代表 50 人）：语文 100 人、英语 50 人、数学 150 人、常识 150 人、电脑 250 人。\n(a) 全校参与投票的学生共有 ______ 人；\n(b) 喜爱电脑科的人数是喜爱英语科的 ______ 倍。","(a) 700；(b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 人；(b) 250 ÷ 50 = 5 倍。 ｜ 评分要点：每空 1 分。","fill","1格代表50人大单位统计",{"kind":"bar_chart","orientation":"vertical","title":"全校同学最喜爱的学科","unitPerGrid":50,"items":[{"label":"语文","value":100},{"label":"英语","value":50},{"label":"数学","value":150},{"label":"常识","value":150},{"label":"电脑","value":250}]}],[2,"学校统计同学报名的课外活动人数：拉丁舞 118 人、管乐团 104 人、乒乓球 135 人、足球 109 人。若把数据全部“四舍五入凑整到十位”再制作 1 格代表 10 人的条形图：\n(a) 乒乓球应画 ______ 格；(b) 管乐团应画 ______ 格。","(a) 14；(b) 10",[],"135 凑整到十位为 140（140 ÷ 10 = 14 格）；104 凑整到十位为 100（100 ÷ 10 = 10 格）。 ｜ 评分要点：每空 1 分；135 个位为 5 必须“五入”成 140！","fill","制条形图前先把数据四舍五入凑整到十位",null],[2,"服装店把各款上衣销量“凑整到十位”后制成条形图，图中显示女装上衣约售出 60 件。下列哪一个可能是女装上衣的“实际”销量？","64 件",["54 件","65 件","49 件"],"凑整到十位得 60 的范围为 55 至 64；54→50、65→70、49→50，只有 64 件四舍五入后是 60。 ｜ 评分要点：选 64 件给分。","mc","由凑整条形图读数(60件)反推可能实际数值",null],[1,"自动售货机过去一小时饮品销量：苹果汁 5 盒、橙汁 6 盒、菊花茶 3 盒、葡萄汁 4 盒、绿茶 2 盒。\n(a) 过去一小时售出的“果汁”共有 ______ 盒；\n(b) 售出果汁的数量占全部饮品的 ______（约至最简分数）。","(a) 15；(b) 3/4",[],"(a) 果汁包括苹果汁、橙汁、葡萄汁：5 + 6 + 4 = 15 盒（茶类不计）；(b) 总数 20 盒，15/20 = 3/4。 ｜ 评分要点：误把菊花茶或绿茶当果汁即错；(b) 未约简扣分。","fill","分类筛选求和(只算果汁不算茶类)",{"kind":"bar_chart","orientation":"vertical","title":"自动售货机过去一小时饮品销量","unitPerGrid":1,"items":[{"label":"苹果汁","value":5},{"label":"橙汁","value":6},{"label":"菊花茶","value":3},{"label":"葡萄汁","value":4},{"label":"绿茶","value":2}]}],[1,"细看“四位同学本月的储蓄金额”条形图（每 1 格代表 20 元）：梓轩 120 元、乐儿 160 元、尚林 90 元（4 格半）、家希 140 元。\n(a) 梓轩和乐儿共储蓄了 ______ 元；\n(b) 尚林的储蓄比家希少 ______ 元。","(a) 280；(b) 50",[],"(a) 120 + 160 = 280 元；(b) 140 - 90 = 50 元。 ｜ 评分要点：每空 1 分。","fill","1格代表20元＋半格读数(90元)",{"kind":"bar_chart","orientation":"vertical","title":"四位同学本月的储蓄金额","unitPerGrid":20,"items":[{"label":"梓轩","value":120},{"label":"乐儿","value":160},{"label":"尚林","value":90},{"label":"家希","value":140}]}],[3,"承接服装店条形图数据：男装上衣实销 68 件、女装上衣实销 54 件。每个纸箱最多可放 8 件衣物，要把所有男装上衣全部装箱运走，最少需要纸箱 ______ 个。","9",[],"只装男装上衣（女装 54 件属多余信息）：68 ÷ 8 = 8（箱）… 4（件），余下 4 件需多用 1 个纸箱，最少需 8 + 1 = 9 个。 ｜ 评分要点：误加女装或忘记进一（答 8 个）均得 0 分。","fill","条形图数据结合进一法纸箱包装",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "zh-CN") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
