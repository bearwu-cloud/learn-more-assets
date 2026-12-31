(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['zh-CN']=r.LM_MATH_BANKS_BY_LANG['zh-CN']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">长 ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">阔 ' + W + ' ' + u + '</text>' +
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
        [0, '北'], [45, '东北'], [90, '东'], [135, '东南'],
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '人数') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', '三百四十万五千二百', '三百四十五万二百', '三千四百零五万二百', '三百四十万零五千二百'],
        ['6 080 500', '六百零八万零五百', '六百八十万零五百', '六千零八十万五百', '六百零八万五千'],
        ['8 500 040', '八百五十万零四十', '八百零五万零四十', '八百五十万四百', '八千五百万零四十']
      ]);
      return H.mkQ(1, '把多位数「' + pack[0] + '」写作中国数字（大写读法）：',
        pack[1], [pack[2], pack[3], pack[4]], '按香港四位一级分节（万级、个级）读出，每级中间连续的 0 只读一个「零」，级尾的 0 不读。', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['二千零五十万零三百', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['四千三百万零七十', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['七千零八万四千', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, '把「' + pack[0] + '」写作阿剌伯数字：',
        pack[1], [pack[2], pack[3], pack[4]], '先写万级，再补齐个级 4 个数位（不足补 0），得 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, '在「' + num + '」这个多位数中，数字「' + d + '」是在甚么数位？',
        '百万位', ['十万位', '千万位', '万位'],
        '由右起数第 7 位是百万位，故 ' + d + ' 代表 ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, '在「' + num + '」中，数字「' + d + '」代表多少？',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' 位于百万位，代表 ' + d + ' 000 000（' + d + ' 百万）。', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, '把 ' + num.toLocaleString('en-US') + ' 以四舍五入法取近似值至【万位】：',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        '取至万位要看千位数字「' + th + '」（≥ 5 进一），万位加 1 后余下补 0，得 ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, '把 ' + num.toLocaleString('en-US') + ' 以四舍五入法取近似值至【十万位】：',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        '看万位数字「' + tm + '」（< 5 舍去），十万位不变、后五位补 0，得 ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, '香港某年总旅客量为 ' + num.toLocaleString('en-US') + ' 人次，取近似值至【百万位】约是多少人次？',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        '看十万位数字 ' + hm + ' ≥ 5，向百万位进 1 得 ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, '把 ' + (w * 10000).toLocaleString('en-US') + ' 改写成以「万」为单位的数：',
        w + ' 万', [(w * 10) + ' 万', H.fmt(w / 10, 1) + ' 万', (w * 100) + ' 万'],
        '去掉末尾 4 个 0 即化作以「万」为单位：' + w + ' 万。', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, '一亿等于多少个万？「' + yi + ' 亿」写作阿剌伯数字时，' + yi + ' 后面共有多少个 0？',
        '10000 个万，后面有 8 个 0', ['1000 个万，后面有 7 个 0', '100 个万，后面有 6 个 0', '100000 个万，后面有 9 个 0'],
        '1 亿 = 100 000 000 = 10000 个万，后面共有 8 个 0。', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, '把下列四个多位数由小至大排列（全对才给分）：989 999、1 002 000、1 020 000、998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        '先比位数（六位数 < 七位数），同位数再由最高位逐位比较。', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, '图书馆把一面书墙划分成 ' + boxes + ' 个大小相若的书格，其中一格约有 ' + perBox + ' 本书，估计整面书墙约有多少本书？',
        '约 ' + est + ' 本', ['约 ' + (perBox + boxes) + ' 本', '约 ' + (est * 10) + ' 本', '约 ' + Math.round(est / 2) + ' 本'],
        '分区抽样估算法：' + perBox + ' × ' + boxes + ' = ' + est + ' 本。', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, '用数字卡「0、2、5、7、8、9」排出【最大】的六位数（每张卡只用一次）：',
        '987 520', ['987 502', '987 250', '897 520'],
        '把数字由大至小排在左至右高位：987 520。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, '用数字卡「0、0、3、5、7、9」排出【最小】的六位数（每张卡只用一次）：',
        '300 579', ['003 579', '305 079', '357 900'],
        '最高位不可放 0！须先放最小的非零数字 3，再把全部 0 紧接放在次高位，得 300 579。',
        { mode: 'mc', trap: '最小多位数最高位不可为 0' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, '把 ' + num.toLocaleString('en-US') + ' 四舍五入取近似值至【万位】：',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        '连锁进位陷阱！千位是 6（进一），令万位 9→10 再进到十万位 9→10，一路进位至百万位得 ' + ans.toLocaleString('en-US') + '！',
        { mode: 'fill', trap: '四舍五入遇 9 连锁进位' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, '某个整数四舍五入至【万位】后是 ' + (k * 10000).toLocaleString('en-US') + '，这个数原本【最大】可能是多少？',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        '要使「舍去」后为 ' + k + ' 万，千位最大只能是 4，其余各位全填 9，故最大为 ' + maxOrig.toLocaleString('en-US') + '（最小则为 ' + minOrig.toLocaleString('en-US') + '）！',
        { mode: 'mc', trap: '近似值反推最大／最小可能原数' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, '下列哪一个多位数读出来时【一个「零」也不用读】？',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        '逐一分节读：5400 万 3000（五千四百万三千，全部 0 都在万级尾与个级尾，一个零都不读！）。',
        { mode: 'mc', trap: '万级／个级末尾 0 不读规则' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, '数字「12,340,000」中的「12」代表多少？',
        '一千二百万（1200 万）', ['十二万', '一亿二千万', '一千二百'],
        '英文逗号每 3 位分节，12,340,000 有 8 位数，换成中文四位分节是「1234 万」，故 12 代表 1200 万（切勿误看逗号读成十二万！）。',
        { mode: 'mc', trap: '英文 3 位逗号 vs 中文 4 位分节陷阱' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, '在「4 840 000」这个数中，左边的「4」所代表的数值是右边的「4」的多少倍？',
        '100 倍', ['10 倍', '1000 倍', '2 倍'],
        '左边的 4 在百万位（4 000 000），右边的 4 在万位（40 000），相差 2 个数位即 100 倍！',
        { mode: 'fill', trap: '同数字跨数位倍数关是' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, '一个整数四舍五入至【万位】后约为 ' + base.toLocaleString('en-US') + '，它的最大可能值与最小可能值相差多少？',
        '9 999', ['10 000', '5 000', '9 000'],
        '最大为 ' + (base + 4999).toLocaleString('en-US') + '，最小为 ' + (base - 5000).toLocaleString('en-US') + '，相差 4999 + 5000 = 9 999！',
        { mode: 'word', trap: '近似值最大与最小原数差 = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, '用「0、2、4、6、7、9」排出一个最接近 700 000 的六位【单数】（每张卡用一次）：',
        '702 469', ['697 420', '702 496', '697 240'],
        '比较接近 700 000 的两个单数：702 469（差 2 469）vs 697 420（双数不合！最大 6 字头单数为 694 207，差 5 793）；故最接近且为单数是 702 469！',
        { mode: 'mc', trap: '兼顾最近值与单双数条件' });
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
      return H.mkQ(1, '计算：' + n1 + '/' + d1 + ' ＋ ' + n2 + '/' + d2 + ' ＝ ？（约分至最简）',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        '通分母为 ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, '计算：' + pair[0] + '/' + pair[1] + ' ＋ ' + pair[2] + '/' + pair[3] + ' ＝ ？（约分至最简）',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        '用 L.C.M. = ' + den + ' 通分：' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, '计算：' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' ＝ ？（约分至最简）',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        '通分母相减并约分至最简，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' 又 5/6';
      return H.mkQ(1, '计算：' + w1 + ' 又 1/2 ＋ ' + w2 + ' 又 1/3 ＝ ？',
        ans, [(w1 + w2) + ' 又 2/5', (w1 + w2 + 1) + ' 又 1/6', (w1 + w2) + ' 又 1/6'],
        '整数加整数得 ' + (w1 + w2) + '，分数通分 3/6 + 2/6 = 5/6，合共 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' 又 5/12';
      return H.mkQ(1, '计算：' + w1 + ' 又 3/4 ＋ ' + w2 + ' 又 2/3 ＝ ？（约分至最简）',
        ans, [(w1 + w2) + ' 又 5/12', (w1 + w2) + ' 又 5/7', (w1 + w2 + 1) + ' 又 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 又 5/12，连同整数 (' + w1 + '+' + w2 + ') 进位得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' 又 7/12';
      return H.mkQ(1, '计算：' + w1 + ' 又 5/6 − ' + w2 + ' 又 1/4 ＝ ？',
        ans, [(w1 - w2) + ' 又 4/2', (w1 - w2) + ' 又 1/3', (w1 - w2 - 1) + ' 又 7/12'],
        '通分母 12：10/12 − 3/12 = 7/12，整数 ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + '，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 ＋ 1/4 ＋ 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 ＋ 1/4 ＋ 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 ＋ 1/3 ＋ 1/4', '1 又 1/12', '3/9', '11/12', '1 又 1/6']
      ]);
      return H.mkQ(1, '计算：' + pack[0] + ' ＝ ？（约分至最简）', pack[1], [pack[2], pack[3], pack[4]],
        '先找三个分母的 L.C.M. 一次过通分相加，约分至最简得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' 又 ' + H.frac(d - n, d);
      return H.mkQ(1, '计算：' + w + ' − ' + H.frac(n, d) + ' ＝ ？（约分至最简）',
        ans, [w + ' 又 ' + H.frac(d - n, d), (w - 1) + ' 又 ' + H.frac(n, d), (w - 1) + ''],
        '把 ' + w + ' 借 1 写成 ' + (w - 1) + ' 又 ' + d + '/' + d + '，再减得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, '计算「1/' + pair[0] + ' ＋ 1/' + pair[1] + '」时，使用哪一个【最小公分母】通分最方便？',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' 和 ' + pair[1] + ' 的最小公倍数（L.C.M.）是 ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' 又 11/12 米';
      return H.mkQ(1, nm + '有红丝带 ' + w1 + ' 又 1/4 米和蓝丝带 ' + w2 + ' 又 2/3 米，两条丝带合共长多少米？',
        ans, [(w1 + w2) + ' 又 3/7 米', (w1 + w2 + 1) + ' 又 1/12 米', (w1 + w2) + ' 又 5/12 米'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12；合共 ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' 又 7/20 升';
      return H.mkQ(1, '雪柜原有鲜奶 ' + w + ' 又 3/4 升，' + H.pick(H.NAMES) + '早餐喝去 2/5 升后，还余鲜奶多少升？',
        ans, [w + ' 又 1/1 升', (w - 1) + ' 又 7/20 升', w + ' 又 11/20 升'],
        '通分母 20：15/20 − 8/20 = 7/20，余下 ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, '「5/6」比「3/4」大多少？（答案约分至最简）',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' 又 7/12';
      var wrong = (w1 - w2) + ' 又 5/12';
      return H.mkQ(2, '计算：' + w1 + ' 又 1/4 − ' + w2 + ' 又 2/3 ＝ ？（约分至最简）',
        ans, [wrong, (w1 - w2) + ' 又 7/12', (w1 - w2 - 1) + ' 又 5/12'],
        '退位减法陷阱！3/12 不够减 8/12，必须向整数借 1 化成 15/12 再减（15/12 − 8/12 = 7/12），切勿倒转用大减小误算成 ' + wrong + '！',
        { mode: 'mc', trap: '异分母带分数退位借 1' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, '计算：4 − (1 又 1/2 ＋ 3/4) ＝ ？（约分至最简）',
        '1 又 3/4', ['3 又 1/4', '2 又 1/4', '1 又 1/4'],
        '先计括号内：1 又 2/4 + 3/4 = 2 又 1/4；再算 4 − 2 又 1/4 = 1 又 3/4（切勿漏看括号误算成 4 − 1 又 1/2 + 3/4 = 3 又 1/4！）。',
        { mode: 'fill', trap: '括号优先与减号后连加' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + '的书包重 2 又 3/5 公斤，比' + p[1] + '的书包【轻】3/4 公斤。' + p[1] + '的书包重多少公斤？',
        '3 又 7/20 公斤', ['1 又 17/20 公斤', '2 又 17/20 公斤', '3 又 3/20 公斤'],
        '逆向比较陷阱！' + p[0] + '较轻，所以' + p[1] + '较重，必须用加法：2 又 12/20 + 15/20 = 3 又 7/20 公斤（切勿见「轻」即减！）。',
        { mode: 'word', trap: '逆向比较：A 比 B 轻 X，求 B' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + '计算「2/5 ＋ 1/3」时直接把分子加分子、分母加分母得出「3/8」。正确答案应比「3/8」大还是小？大／小多少？',
        '大，大 43/120', ['一样大', '小，小 1/15', '大，大 11/15'],
        '正确：2/5 + 1/3 = 6/15 + 5/15 = 11/15；11/15 − 3/8 = 88/120 − 45/120 = 43/120！分母不可直接相加。',
        { mode: 'mc', trap: '拆解分子分母分开相加谬误' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + '温习中文用了 1 又 1/4 小时，温习数学用了 40 分钟，合共温习了多少【小时】？（以最简带分数表示）',
        '1 又 11/12 小时', ['1 又 41/60 小时', '2 又 1/12 小时', '1 又 3/4 小时'],
        '先把 40 分钟化为小时：40/60 = 2/3 小时；1 又 1/4 + 2/3 = 1 又 3/12 + 8/12 = 1 又 11/12 小时。',
        { mode: 'word', trap: '分数小时与分钟单位混用' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, '计算：5/12 ＋ 1/4 ＝ ？（分数答案必须约分至最简）',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12，但香港小学小四及以上必考红线：必须约分至最简得 2/3（写 8/12 会被扣分或 0 分）。',
        { mode: 'mc', trap: '分数结果必须约分至最简' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, '一条长 5 米的彩带，第一次剪去 1 又 5/6 米，第二次比第一次多剪去 1/4 米，这条彩带还余下多少米？（必须用括号列式）',
        '1 又 1/12 米', ['2 又 11/12 米', '1 又 11/12 米', '3 又 1/12 米'],
        '第二次剪去 1 又 5/6 + 1/4 = 2 又 1/12 米；余下 ＝ 5 − (1 又 5/6 + 2 又 1/12) = 5 − 3 又 11/12 = 1 又 1/12 米。',
        { mode: 'word', trap: '多步连环比较＋括号列式' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, '巧算：' + w1 + ' 又 5/8 ＋ ' + w2 + ' 又 4/9 ＋ ' + w3 + ' 又 3/8 − 4/9 ＝ ？',
        String(ans), [String(ans - 1), ans + ' 又 1/8', String(ans + 1)],
        '运用加法交换律配同分母：(' + w1 + ' 又 5/8 + ' + w3 + ' 又 3/8) + (' + w2 + ' 又 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '！',
        { mode: 'fill', trap: '同分母凑整巧算' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, '计算：' + H.frac(n, d) + ' × ' + k + ' ＝ ？',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        '整数与分母先约分：' + k + ' ÷ ' + d + ' = ' + (k / d) + '，再乘分子得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, '计算：' + pack[0] + ' ＝ ？（先交叉约分，答案约分至最简）',
        pack[1], [pack[2], pack[3], pack[4]],
        '分子与分母先交叉约分再相乘，最简答案为 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, '计算：' + w + ' 又 ' + n + '/' + d + ' × ' + k + ' ＝ ？',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        '先把带分数化为假分数 ' + (w * d + n) + '/' + d + '，再与 ' + k + ' 约分得 ' + ans + '（切勿只把整数部分相乘！）。', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 又 2/5 × 5/8', '1 又 1/2', '2 又 1/4', '3/4', '1 又 1/4'],
        ['1 又 3/7 × 7/15', '2/3', '1 又 1/5', '1/3', '1 又 2/3'],
        ['3 又 1/3 × 3/5', '2', '3 又 1/5', '1 又 2/3', '3']
      ]);
      return H.mkQ(1, '计算：' + pack[0] + ' ＝ ？（约分至最简）', pack[1], [pack[2], pack[3], pack[4]],
        '先化带分数为假分数，再交叉约分计算得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 又 1/2 × 1 又 1/3', '2', '1 又 1/6', '2 又 1/6', '1 又 2/3'],
        ['2 又 1/4 × 1 又 1/3', '3', '2 又 1/12', '2 又 1/3', '3 又 1/4'],
        ['1 又 3/5 × 1 又 1/4', '2', '1 又 3/20', '2 又 3/20', '1 又 4/5']
      ]);
      return H.mkQ(1, '计算：' + pack[0] + ' ＝ ？（约分至最简）', pack[1], [pack[2], pack[3], pack[4]],
        '必须把两个带分数都化为假分数后再交叉约分相乘（不可整数乘整数、分数乘分数！），得 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, '计算：' + pack[0] + ' ＝ ？（约分至最简）', pack[1], [pack[2], pack[3], pack[4]],
        '三个分数连乘可一次过交叉约去相同因数，得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, '图书角共有 ' + tot + ' 本故事书，其中 ' + H.frac(num, den) + ' 是中文书，中文书有多少本？',
        ans + ' 本', [(tot - ans) + ' 本', (ans + 4) + ' 本', Math.round(tot / den) + ' 本'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' 本。', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' 小时等于多少分钟？',
        f[2] + ' 分钟', [(f[2] + 10) + ' 分钟', (60 - f[2]) + ' 分钟', (f[0] * 10) + ' 分钟'],
        '1 小时 = 60 分钟：' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' 分钟。', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 又 3/4 m²';
      return H.mkQ(1, '一块长方形画布长 2 又 1/2 米、阔 1 又 1/2 米，它的面积是多少 m²？',
        ans, ['2 又 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 又 3/4 m²（切勿误算 2×1 与 1/2×1/2 得 2 又 1/4！）。', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, '不经计算，判断下列哪一道算式的积【小于】3/5？',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 又 1/3', '3/5 × 5/5'],
        '乘以小于 1 的真分数（4/7），积比原数小；乘以大于 1 的数则变大。', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + '有 ' + tot + ' 元零用钱，用去全部的 3/8 买文具后，还余下多少元？',
        ans + ' 元', [(tot - ans) + ' 元', (ans - 5) + ' 元', (tot / 8) + ' 元'],
        '余下占 1 − 3/8 = 5/8；余下 ' + tot + ' × 5/8 = ' + ans + ' 元。', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, '每包白米重 3/4 公斤，' + H.pick(H.ADULTS) + '买了 ' + bags + ' 包，共重多少公斤？',
        H.mixedFrac(bags * 3, 4) + ' 公斤', [H.mixedFrac(bags, 4) + ' 公斤', (bags + 3) + ' 公斤', (ans + 1) + ' 公斤'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' 公斤。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' 又 3/4 公斤';
      var wrong = H.mixedFrac(tot * 3, 4) + ' 公斤';
      return H.mkQ(2, '一盒士多啤梨重 ' + tot + ' 公斤，家人吃去了【1/4 公斤】（注意有单位！），还余下多少公斤？',
        ans, [wrong, '1/4 公斤', (tot - 1) + ' 又 1/4 公斤'],
        '全港必考字眼陷阱！「1/4 公斤」带单位代表具体重量，须用减法：' + tot + ' − 1/4 = ' + ans + '（若没有「公斤」才用乘法算 ' + wrong + '！）。',
        { mode: 'mc', trap: '分数「有单位(减法)」vs「无单位(乘法)」' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + '计算「2 又 1/2 × 2 又 1/2」时，写成「2×2 ＋ 1/2×1/2 = 4 又 1/4」。正确答案比她的错答大多少？',
        '2', ['0（她算对了）', '1 又 3/4', '1'],
        '正确：5/2 × 5/2 = 25/4 = 6 又 1/4；比 4 又 1/4 大 2（带分数相乘必须先化为假分数！）。',
        { mode: 'mc', trap: '带分数乘法不可分开乘整数与分数' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + '有一本 ' + tot + ' 页的漫画，第一天看了全书的 1/3，第二天看了【余下的】1/4，第二天看了多少页？',
        day2 + ' 页', [(tot / 4) + ' 页', (tot / 3) + ' 页', (tot / 2) + ' 页'],
        '第一天后余下 ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' 页；第二天看 ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' 页（切勿直接用 ' + tot + ' × 1/4！）。',
        { mode: 'word', trap: '分数「占余下的几分之几」' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 又 1/2 公斤'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, '每个罐头重 3/8 公斤，买【一打】相同的罐头共重多少公斤？',
        ans, ['2 又 1/4 公斤', '3 又 3/8 公斤', '9 公斤'],
        '隐藏数量「一打 = 12 个」：3/8 × 12 = 9/2 = 4 又 1/2 公斤。',
        { mode: 'fill', trap: '隐藏数量：一打 = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, '计算：(3/4 ＋ 2/5) × 20 ＝ ？',
        String(ans), ['17', '20', '25'],
        '运用乘法分配律分别约分：3/4 × 20 + 2/5 × 20 = 15 + 8 = 23。',
        { mode: 'fill', trap: '分数乘法分配律' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, '计算：5/6 − 1/6 × 3 ＝ ？（约分至最简）',
        '1/3', ['2', '2/3', '1/2'],
        '先乘除后加减陷阱！先算 1/6 × 3 = 1/2，再算 5/6 − 3/6 = 2/6 = 1/3（切勿先减成 4/6 × 3 = 2！）。',
        { mode: 'mc', trap: '先乘后减防由左至右错算' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, '水箱原有 ' + tot + ' 升水，上午用去全部的 1/4，下午用去【余下的】1/3，最后还剩下多少升水？（必须用括号列式）',
        left + ' 升', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' 升', (tot / 4) + ' 升', (tot * 3 / 4) + ' 升'],
        '横式：' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' 升。',
        { mode: 'word', trap: '双层余下分数连乘' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, '巧算：' + num + '/7 × ' + a + ' ＋ ' + num + '/7 × ' + b + ' ＝ ？',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        '提取公因数 ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '！',
        { mode: 'fill', trap: '分数提取公因数巧算' });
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
      return H.mkQ(1, '计算：' + a + ' ÷ ' + n + '/' + d + ' ＝ ？',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        '除以分数等于乘以它的倒数：' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, '计算：' + n + '/' + d + ' ÷ ' + k + ' ＝ ？（约分至最简）',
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
      return H.mkQ(1, '计算：' + pack[0] + ' ＝ ？（约分至最简）', pack[1], [pack[2], pack[3], pack[4]],
        '保持被除数不变，把「÷」转成「×」并把除数上下倒转，约分得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 又 2/5 ÷ 4', '3/5', '2 又 1/10', '9 又 3/5', '2/5'],
        ['3 又 1/3 ÷ 5', '2/3', '16 又 2/3', '3/5', '1 又 2/3'],
        ['4 又 1/2 ÷ 3', '1 又 1/2', '13 又 1/2', '1 又 1/6', '2 又 1/2']
      ]);
      return H.mkQ(1, '计算：' + pack[0] + ' ＝ ？（约分至最简）', pack[1], [pack[2], pack[3], pack[4]],
        '先化带分数为假分数，再乘以整数的倒数约分得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 又 1/4 ÷ 1 又 1/2', '1 又 1/2', '2 又 1/2', '3 又 3/8', '2/3'],
        ['3 又 1/3 ÷ 1 又 2/3', '2', '3', '1/2', '5 又 5/9'],
        ['2 又 2/5 ÷ 1 又 1/5', '2', '2 又 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, '计算：' + pack[0] + ' ＝ ？（约分至最简）', pack[1], [pack[2], pack[3], pack[4]],
        '两个带分数均先化作假分数，再转乘倒数相约得 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 又 1/3', '3/7'], ['1 又 2/5', '5/7'], ['1 又 3/4', '4/7']]);
      return H.mkQ(1, '带分数「' + pair[0] + '」的倒数是甚么？',
        pair[1], ['2 又 3/1', '7/3', '1/2'],
        '先把带分数化为假分数，再将分子分母上下对调，得倒数 ' + pair[1] + '（两数相乘必等于 1）。', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, '米店有 ' + tot + ' 公斤白米，每 ' + cap[0] + '/' + cap[1] + ' 公斤装成一袋，刚好可装成多少袋？',
        bags + ' 袋', [(bags + 2) + ' 袋', (bags - 1) + ' 袋', Math.round(bags / 2) + ' 袋'],
        '袋数 ＝ ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' 袋。', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, '计算：3/4 × 2/5 ÷ 3/10 ＝ ？（约分至最简）',
        '1', ['9/100', '2', '1/2'],
        '全部化作乘法：3/4 × 2/5 × 10/3 = 1。', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, '计算：1/2 ＋ 3/4 ÷ 3/2 ＝ ？（约分至最简）',
        '1', ['5/6', '1 又 1/4', '3/4'],
        '先计除法 3/4 × 2/3 = 1/2，再算 1/2 + 1/2 = 1。', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, '计算：(2/3 ＋ 1/6) ÷ 5/6 ＝ ？',
        '1', ['13/15', '25/36', '2'],
        '先算括号内 4/6 + 1/6 = 5/6，再除以 5/6 等于 1。', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, '一个长方形花坛的面积是 3 又 3/4 m²，长是 2 又 1/2 米，它的阔是多少米？',
        '1 又 1/2 米', ['1 又 1/4 米', '9 又 3/8 米', '2 米'],
        '阔 ＝ 面积 ÷ 长 ＝ 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 又 1/2 米。', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, '下列哪一道算式的结果【大于】4/5？',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 又 1/4'],
        '除以小于 1 的真分数（2/3）等同乘以大于 1 的倒数（3/2），商必大于原数！', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + '把 2 升果汁每 3/5 升倒满一瓶，最多可倒满多少瓶？还余下果汁多少升？',
        '3 瓶，余下 1/5 升', ['3 瓶，余下 1/3 升', '4 瓶，余下 0 升', '3 瓶，余下 2/5 升'],
        '王牌陷阱！2 ÷ 3/5 = 3 又 1/3 瓶，当中的「1/3」是指 1/3 瓶而非 1/3 升！实际余下 2 − 3 × 3/5 = 1/5 升（或 1/3 × 3/5 = 1/5 升）！',
        { mode: 'mc', trap: '分数除法余数陷阱（1/3 瓶 ≠ 1/3 升）' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, '计算：3/4 ÷ 1/2 ÷ 3/2 ＝ ？（约分至最简）',
        '1', ['2 又 1/4', '9/16', '1/2'],
        '由左至右依次把两个除数都转乘倒数：3/4 × 2/1 × 2/3 = 1（除法没有结合律，切勿先算 1/2 ÷ 3/2！）。',
        { mode: 'mc', trap: '分数连除不可结合后两项' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + '看了一本故事书的 3/5，刚好看了 ' + part + ' 页。这本故事书共有多少页？',
        tot + ' 页', [H.fmt(H.rd(part * 3 / 5, 1)) + ' 页', (tot - part) + ' 页', (part + 20) + ' 页'],
        '逆向求整体用除法：' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' 页（切勿直接乘 3/5！）。',
        { mode: 'fill', trap: '已知部分分数逆求整体' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, '关于「倒数」的说法，下列哪一项是【错误】的？',
        '0 的倒数是 0',
        ['1 的倒数是 1', '真分数的倒数必定大于 1', '两个互为倒数的数相乘，积必为 1'],
        '任何数乘 0 都不会等于 1（且分母不可为 0），因此 0 没有倒数！',
        { mode: 'mc', trap: '0 没有倒数概念' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + '步行 3 公里用了 3/4 小时，平均【每走 1 公里】需要多少小时？',
        '1/4 小时', ['4 小时', '2 又 1/4 小时', '3/4 小时'],
        '审题看清所求单位是「小时」！求小时就把「小时」放被除数：3/4 ÷ 3 = 1/4 小时（3 ÷ 3/4 = 4 是每小时走 4 公里！）。',
        { mode: 'mc', trap: '分数归一问题：分清被除数与除数' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, '计算「2/3 ÷ 4/5」时，下列哪一条转化算式是【正确】的？',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        '分数除法口诀：「前不变、除变乘、后颠倒」，只有除数 4/5 要翻转成 5/4。',
        { mode: 'mc', trap: '切勿把被除数颠倒' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, '工程队修筑一条自行车径，已修了全长的 3/8，还余下 ' + left + ' 公里未修。这条自行车径全长多少公里？（必须用括号列式）',
        tot + ' 公里', [H.fmt(H.rd(left * 8 / 3, 1)) + ' 公里', (left + 15) + ' 公里', (tot - left) + ' 公里'],
        '余下 ' + left + ' 公里对应全长的 (1 − 3/8) = 5/8；全长 ＝ ' + left + ' ÷ (1 − 3/8) = ' + tot + ' 公里。',
        { mode: 'word', trap: '已知余下量逆推全长' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, '计算：(3 又 1/2 − 1 又 3/4) ÷ 7/8 ＋ 1/2 ＝ ？（约分至最简）',
        '2 又 1/2', ['2', '1 又 1/2', '3 又 1/2'],
        '括号内：3 又 2/4 − 1 又 3/4 = 1 又 3/4 = 7/4；再除：7/4 × 8/7 = 2；最后加 1/2 得 2 又 1/2。',
        { mode: 'word', trap: '带分数退位＋倒数除＋加法三步综合' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, '在小数「4.18' + d + '」中，数字「' + d + '」是在甚么数位？',
        '千分位', ['百分位', '十分位', '万分位'],
        '小数点后第 1 位是十分位、第 2 位是百分位、第 3 位是千分位。', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, '在「7.05' + d + '」中，数字「' + d + '」代表多少？',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' 在千分位，代表 ' + d + '/1000 ＝ 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, '小数「12.045」的正确中文读法是？',
        '十二点零四五', ['十二点零四十五', '十二点四五', '一二点零四五'],
        '整数部分按正常读法读作「十二」，小数部分必须逐个数字读作「零四五」，不可读「四十五」。', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, '把分数 ' + n + '/8 化为小数：', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + '（必背：1/8 = 0.125）。', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, '把带分数 ' + w + ' 又 ' + pair[0] + '/' + pair[1] + ' 化为小数：',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        '整数部分不变，把分数部分化小数合拼得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, '把小数 ' + pair[0] + ' 化为最简分数：', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100，约分至最简得 ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, '把小数 ' + pair[0] + ' 化为最简分数：', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        '把分子分母同除最大公因数约分至最简，得 ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, '把小数 ' + (w + pair[0]) + ' 化为最简带分数：',
        w + ' 又 ' + pair[1], [w + ' 又 1/2', (w + 1) + ' 又 ' + pair[1], pair[1]],
        '整数部分写作 ' + w + '，小数部分 ' + pair[0] + ' 化为 ' + pair[1] + '，合写作 ' + w + ' 又 ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, '计算：4.325 ＋ 1.875 ＝ ？（末尾多余的 0 须省去）',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200，化简末尾的 0 写作 6.2。', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, '把 ' + ml + ' 毫升化为升（以小数表示）：',
        ans + ' 升', [H.fmt(ml / 100, 2) + ' 升', H.fmt(ml / 10, 1) + ' 升', ml + ' 升'],
        '1 升 = 1000 毫升：' + ml + ' ÷ 1000 = ' + ans + ' 升。', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, '一袋苹果重 ' + g + ' 克，即重多少公斤？（以小数表示）',
        ans + ' 公斤', [H.fmt(g / 100, 2) + ' 公斤', (g * 1000) + ' 公斤', H.fmt(g / 10, 1) + ' 公斤'],
        g + ' ÷ 1000 = ' + ans + ' 公斤。', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, '把分数 ' + pair[0] + ' 化为小数（答案取至小数点后两个位）：',
        pair[1], [pair[2], pair[3], pair[4]], '除至小数点后第三位再四舍五入，得 ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, '把下列四个小数由大至小排列（全对才给分）：0.4、0.399、0.405、0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        '补齐三位小数比较：0.405 > 0.400 > 0.399 > 0.049（切勿以为位数多就较大！）。',
        { mode: 'mc', trap: '小数位数多不等于数值大' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, '把「3/8、0.38、2/5、0.308」由小至大排列（全对才给分）：',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        '统一化为三位小数：0.308 < 0.375（3/8）< 0.380 < 0.400（2/5）。',
        { mode: 'mc', trap: '分数与三位小数混合排序' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, '把小数「3.996」以四舍五入法取近似值至【百分位】（小数点后两个位），正确写法是？',
        '4.00', ['4', '3.99', '3.90'],
        '千分位 6 进一触发连锁进位得 4.00；取至百分位时末尾两个 0 代表精确度，必须保留写作 4.00！',
        { mode: 'mc', trap: '取近似值须保留有效末尾 0' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, '计算：10 − 2.045 ＝ ？',
        ans, ['8.045', '7.055', '8.955'],
        '把 10 补齐小数点写成 10.000 再连环退位相减：10.000 − 2.045 = 7.955。',
        { mode: 'fill', trap: '整数减三位小数补 0 退位' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, '把「' + kg + ' 公斤 ' + g + ' 克」以小数表示为公斤：',
        ans + ' 公斤', [kg + '.' + g + ' 公斤', (kg * 1000 + g) + ' 公斤', kg + '.00' + g + ' 公斤'],
        g + ' 克 = ' + g + '/1000 公斤 = 0.0' + g + ' 公斤，故合为 ' + ans + ' 公斤（切勿漏十分位的 0 写成 ' + kg + '.' + g + '！）。',
        { mode: 'mc', trap: '复名数化三位小数漏补十分位 0' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, '小数「' + d + '」里面共有多少个 0.001（千分之一）？',
        cnt + ' 个', [Math.round(d * 100) + ' 个', Math.round(d * 10) + ' 个', '5 个'],
        d + ' ÷ 0.001 = ' + cnt + ' 个（切勿只看千分位数字答 0 或 5！）。',
        { mode: 'fill', trap: '总含多少个千分之一（整体计数）' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, '下列哪一个数介乎「3/8」与「2/5」之间？',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375，2/5 = 0.400，唯有 0.385 介乎 0.375 与 0.400 之间。',
        { mode: 'mc', trap: '分数化小数区间夹击' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, '一个三位小数四舍五入至百分位后是 2.50，这个三位小数最大与最小可能值相差多少？',
        '0.009', ['0.01', '0.005', '0.004'],
        '最大为 2.504，最小为 2.495，相差 2.504 − 2.495 = 0.009。',
        { mode: 'word', trap: '三位小数近似值上下界差' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, '计算：' + a + ' × 10 ＝ ？', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        '乘 10 把小数点向右移 1 位，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, '计算：' + a + ' × 100 ＝ ？', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        '乘 100 把小数点向右移 2 位（位数不足补 0），得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, '计算：' + a + ' × 1000 ＝ ？', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        '乘 1000 把小数点向右移 3 位（不足补 0），得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, '计算：' + a + ' ÷ 10 ＝ ？', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        '除以 10 把小数点向左移 1 位，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, '计算：' + a + ' ÷ 100 ＝ ？', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        '除以 100 把小数点向左移 2 位（前方不足补 0），得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, '计算：' + a + ' ÷ 1000 ＝ ？', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        '除以 1000 把小数点向左移 3 位，得 ' + ans + '。', { mode: 'fill' });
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
      return H.mkQ(1, '一段远足径长 ' + km + ' 公里，即长多少米？', ans + ' 米',
        [H.fmt(km * 100, 1) + ' 米', H.fmt(km * 10, 2) + ' 米', H.fmt(km / 1000, 5) + ' 米'],
        '1 公里 = 1000 米：' + km + ' × 1000 = ' + ans + ' 米。', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, '100 张相同的影印纸叠起来共厚 ' + thick + ' cm，平均 1 张影印纸厚多少 cm？',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, '填上合适的数：0.72 × □ ＝ 720，□ 代表多少？',
        '1000', ['100', '10', '10000'],
        '0.72 的小数点向右移 3 位才变成 720，故乘以 1000。', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, '每个文件夹售 ' + H.money(p) + '，学校订购 100 个共须付多少元？',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, '计算：' + a + ' × 0.01 ＝ ？', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        '陷阱：乘以 0.01（即 1/100）会令数值缩小，小数点向【左】移 2 位得 ' + ans + '（切勿见乘号便右移！）。',
        { mode: 'mc', trap: '乘 0.01 小数点左移 2 位' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, '计算：' + a + ' ÷ 0.01 ＝ ？', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        '陷阱：除以 0.01 等同乘 100，小数点向【右】移 2 位得 ' + ans + '！',
        { mode: 'mc', trap: '除 0.01 小数点右移 2 位' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, '把 ' + a + ' 先乘以 100，再除以 1000，最后得到的数是多少？',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '右移 2 位再左移 3 位 ＝ 净左移 1 位，得 ' + ans + '。',
        { mode: 'fill', trap: '连续小数点移位净位移' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, '把 ' + m + ' 米换算为【毫米（mm）】：', ans + ' 毫米',
        [H.fmt(m * 100, 1) + ' 毫米', H.fmt(m * 10, 2) + ' 毫米', H.fmt(m / 1000, 5) + ' 毫米'],
        '1 米 = 100 厘米 = 1000 毫米！' + m + ' × 1000 = ' + ans + ' 毫米（切勿只乘 100！）。',
        { mode: 'fill', trap: '米直接化毫米须乘 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, '把面积 ' + m2 + ' 平方米（m²）化为平方厘米（cm²）：',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        '面积进率是 100 × 100 = 10000！' + m2 + ' × 10000 = ' + ans + ' cm²（切勿误乘 100！）。',
        { mode: 'mc', trap: '1 m² = 10000 cm²（非 100）' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, '计算：' + a + ' ÷ 500 ＝ ？', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        '分子分母同乘 2：(' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: '除以 500 转化除以 1000 移位' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, '把一个小数的小数点向右移一位后，新数比原数大了 ' + H.fmt(diff) + '。原来的数是多少？',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        '小数点右移 1 位即变成原数的 10 倍，比原数多 (10 − 1) = 9 倍！原数 ＝ ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: '小数点右移 1 位差倍问题（÷ 9）' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, '把一个数的小数点向左移一位后，新数与原数的和是 ' + H.fmt(sum) + '。原来的数是多少？',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        '设新数为 1 份，原数是 10 份，合共 11 份！新数 ＝ ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + '，原数 ＝ ' + orig + '。',
        { mode: 'word', trap: '小数点左移 1 位和倍问题（÷ 11）' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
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
      return H.mkQ(1, '计算：' + H.fmt(a / 10, 1) + ' × ' + k + ' ＝',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        '先算整数 ' + a + ' × ' + k + ' ＝ ' + (a * k) + '，积有 1 位小数，得 ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, '计算：' + (a / 100).toFixed(2) + ' × ' + k + ' ＝',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        '先算 ' + a + ' × ' + k + ' ＝ ' + (a * k) + '，再由右起点回 2 位小数，得 ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, '计算：' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' ＝',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        '两个因数各有 1 位小数，积共有 1 ＋ 1 ＝ 2 位小数：' + a + ' × ' + b + ' ＝ ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, '不计算精确答案，判断「' + a + ' × ' + b + '」的积应有多少位小数？',
        '3 位小数', ['2 位小数', '4 位小数', '1 位小数'],
        a + ' 有 2 位小数，' + b + ' 有 1 位小数，且末位数字相乘不为 0，故积有 2 ＋ 1 ＝ 3 位小数。', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, '已知 ' + a + ' × ' + b + ' ＝ ' + prod + '，不用直式，直接写出 ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' 的答案：',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        '两因数共有 1 ＋ 2 ＝ 3 位小数，把 ' + prod + ' 的小数点向左移 3 位得 ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + '买了 ' + qty + ' 件' + item + '，每件售 ' + price.toFixed(1) + ' 元，共须付多少元？',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' ＝ ' + H.fmt(tot, 1) + ' 元。', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, '计算：0.' + a + ' × 0.0' + b + ' ＝',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' ＝ ' + (a * b) + '，积应有 1 ＋ 2 ＝ 3 位小数，位数不足要在前面补 0，得 ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, '一张长方形卡纸长 ' + L + ' 厘米、阔 ' + W + ' 厘米，它的面积是多少平方厘米？',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        '长方形面积 ＝ 长 × 阔 ＝ ' + L + ' × ' + W + ' ＝ ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, '不用计算，判断下列哪个算式的积「小于 ' + a + '」？',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        '一个正数乘以小于 1 的纯小数（' + b + '），积会比原数小。', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, '计算 ' + a + ' × ' + b + '，把答案取近似值至「十分位」：',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        '精确积为 ' + exact + '，看百分位四舍五入至十分位得 ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, '下列哪个数最接近「' + a + ' × ' + b + '」的估算结果？',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        '把 ' + a + ' ≈ ' + Math.round(a) + '、' + b + ' ≈ ' + Math.round(b) + '，估算积约为 ' + Math.round(a) + ' × ' + Math.round(b) + ' ＝ ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, '运用乘法交换律巧算：' + pack[0] + ' ＝',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        '先凑整（0.25 × 4 ＝ 1 或 0.125 × 8 ＝ 1），再乘以 ' + mid + '，即得 ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 位小数'],
        [2.5, 0.4, '1', '0 位小数（整数）'],
        [0.16, 0.25, '0.04', '2 位小数']
      ]);
      return H.mkQ(2, '计算「' + pack[0] + ' × ' + pack[1] + '」，把末尾多余的 0 删去后，最简答案是多少？',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' 末尾会产生 0，删去多余尾 0 后为 ' + pack[2] + '（' + pack[3] + '）。', { mode: 'fill', trap: '末尾消零小数位数' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + '买了 ' + q + ' 包' + s + '，每包售 ' + p.toFixed(1) + ' 元。她付了一张 50 元纸币，应找回多少元？',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        '总价 ＝ ' + p.toFixed(1) + ' × ' + q + ' ＝ ' + H.fmt(p * q, 1) + ' 元；应找回 ＝ 50 － ' + H.fmt(p * q, 1) + ' ＝ ' + H.fmt(change, 1) + ' 元（勿直接答总价）。',
        { mode: 'fill', trap: '忘减总价求找回' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['蛋挞', '面包', '果汁', '苹果']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? '一打' : '半打';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + '在店内买了「' + lbl + '」' + snack + '，每个售 ' + unitP.toFixed(1) + ' 元，共须付多少元？',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + '即是 ' + cnt + ' 个，须付 ' + unitP.toFixed(1) + ' × ' + cnt + ' ＝ ' + H.fmt(ans, 1) + ' 元。',
        { mode: 'fill', trap: '隐藏数量（打/半打）' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, '一条丝带长 ' + lenM + ' 米，做 1 个蝴蝶结需用一条，做 ' + n + ' 个蝴蝶结共需丝带多少「厘米」？',
        cmAns + ' 厘米', [H.fmt(H.rd(lenM * n, 2), 2) + ' 厘米', (cmAns / 10) + ' 厘米', (cmAns * 10) + ' 厘米'],
        '先求总长：' + lenM + ' × ' + n + ' ＝ ' + H.fmt(H.rd(lenM * n, 2), 2) + ' 米 ＝ ' + cmAns + ' 厘米（留意题目问厘米！）。',
        { mode: 'fill', trap: '米与厘米单位换算' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, '巧算：' + c + ' × ' + a + ' ＋ ' + c + ' × ' + b + ' ＝',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        '抽出公因数 ' + c + '：' + c + ' × (' + a + ' ＋ ' + b + ') ＝ ' + c + ' × 10 ＝ ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: '乘法分配律凑整' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, '水果店苹果每公斤售 ' + pApple.toFixed(1) + ' 元，旁边小食店巧克力每盒售 ' + pChoc.toFixed(1) + ' 元。' + name + '只买了 ' + kg + ' 公斤苹果，须付多少元？',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        '巧克力售价为多余资讯，苹果总价 ＝ ' + pApple.toFixed(1) + ' × ' + kg + ' ＝ ' + H.fmt(ans, 2) + ' 元。',
        { mode: 'fill', trap: '多余资讯干扰' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '（列式应用题）' + name + '在书店买了 ' + n1 + ' 本故事书（每本 ' + p1.toFixed(1) + ' 元）和 ' + n2 + ' 本练习簿（每本 ' + p2.toFixed(1) + ' 元）。付 100 元，应找回多少元？（必须用括号列式）',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        '横式：100 － (' + p1.toFixed(1) + ' × ' + n1 + ' ＋ ' + p2.toFixed(1) + ' × ' + n2 + ') ＝ 100 － (' + H.fmt(p1 * n1, 1) + ' ＋ ' + H.fmt(p2 * n2, 1) + ') ＝ 100 － ' + H.fmt(tot, 1) + ' ＝ ' + H.fmt(change, 1) + ' 元。',
        { mode: 'word', trap: '混合小数乘法与括号找回' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '（列式应用题）的士首 2 公里收费 29 元，其后每 0.2 公里（不足 0.2 公里亦作 0.2 公里计）加收 1.9 元。陈先生乘搭了刚好 ' + totalKm + ' 公里，共须付车资多少元？',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        '超出的路程 ＝ ' + totalKm + ' － 2 ＝ ' + extraKm + ' 公里，共有 ' + extraKm + ' ÷ 0.2 ＝ ' + extraHalf + ' 个收费段；车资 ＝ 29 ＋ ' + extraHalf + ' × 1.9 ＝ 29 ＋ ' + H.fmt(extraHalf * extraRate, 1) + ' ＝ ' + H.fmt(fare, 1) + ' 元。',
        { mode: 'word', trap: '分段收费须减首段公里数' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, '用最简洁的代数式表示「' + v + ' × ' + k + '」：',
        k + v, [v + k, k + '＋' + v, v + '×' + k],
        '代数式中数字写在英文字母前面，并省略乘号「×」，写作 ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, '用代数式表示「把 ' + v + ' 粒糖平均分给 ' + k + ' 位同学，每人分得多少粒」：',
        v + '/' + k, [k + '/' + v, k + v, v + '－' + k],
        '除法在代数式中通常写成分数形式：' + v + ' ÷ ' + k + ' ＝ ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + '有 ' + v + ' 元，' + p[1] + '比' + p[0] + '多 ' + d + ' 元。' + p[1] + '有多少元？',
        v + ' ＋ ' + d, [v + ' － ' + d, d + v, d + ' － ' + v],
        '比 ' + v + ' 多 ' + d + '，列式为 ' + v + ' ＋ ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + '原有 ' + tot + ' 件' + item + '，吃了 ' + v + ' 件后，还余多少件？',
        tot + ' － ' + v, [v + ' － ' + tot, tot + ' ＋ ' + v, tot + v],
        '还余数量 ＝ 原有 － 吃了 ＝ ' + tot + ' － ' + v + '（切勿倒转写成 ' + v + ' － ' + tot + '）。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, '每支' + item + '售 ' + p + ' 元，买 ' + v + ' 支共须付多少元？',
        p + v, [p + ' ＋ ' + v, v + '/' + p, p + ' － ' + v],
        '总价 ＝ 单价 × 数量 ＝ ' + p + ' × ' + v + ' ＝ ' + p + v + ' 元。', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '「' + v + ' 的 ' + k + ' 倍再加 ' + b + '」可写成甚么代数式？',
        k + v + ' ＋ ' + b, [k + '(' + v + ' ＋ ' + b + ')', b + v + ' ＋ ' + k, v + ' ＋ ' + (k + b)],
        '先乘后加：' + v + ' × ' + k + ' ＋ ' + b + ' ＝ ' + k + v + ' ＋ ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, '如果 a ＝ ' + x + '，求代数式 ' + k + 'a 的值：',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + 'a 表示 ' + k + ' × a ＝ ' + k + ' × ' + x + ' ＝ ' + ans + '（不是把数字拼成两位数！）。', { mode: 'fill' });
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
      return H.mkQ(1, '化简代数式：' + a + v + ' ＋ ' + b + v + ' ＝',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' ＋ ' + v],
        a + ' 个 ' + v + ' 加 ' + b + ' 个 ' + v + ' 等于 ' + (a + b) + ' 个 ' + v + '，即 ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, '化简代数式：' + v + ' ＋ ' + b + v + ' ＝',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' ＋ ' + v],
        '单独的 ' + v + ' 等于 1' + v + '，故 1' + v + ' ＋ ' + b + v + ' ＝ ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, '一个正方形的边长是 ' + v + ' 厘米，它的周长是多少厘米？',
        '4' + v, [v + ' ＋ 4', '2' + v, v + '²'],
        '正方形有 4 条相等的边，周长 ＝ ' + v + ' × 4 ＝ 4' + v + ' 厘米。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + '原有 ' + v + ' 粒糖，再买多 ' + d + ' 粒后，把全部糖平均分成 ' + n + ' 份，每份有多少粒？',
        '(' + v + ' ＋ ' + d + ') ÷ ' + n, [v + ' ＋ ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' ＋ ' + d, n + '(' + v + ' ＋ ' + d + ')'],
        '必须先加总再用括号包起才除以 ' + n + '：(' + v + ' ＋ ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: '漏写括号导致运算次序错' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + '买了 ' + cnt + ' 件' + item + '，每件售 ' + v + ' 元，付 ' + paid + ' 元，应找回多少元？',
        paid + ' － ' + cnt + v, [cnt + v + ' － ' + paid, paid + ' － ' + v + ' × ' + cnt + ' ＋ 1', '(' + paid + ' － ' + v + ') × ' + cnt],
        '总花费为 ' + cnt + v + ' 元，应找回 ＝ 付款 － 总花费 ＝ ' + paid + ' － ' + cnt + v + ' 元。',
        { mode: 'mc', trap: '找回次序倒转' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, '三个连续整数中，排在「中间」的数是 ' + v + '，这三个连续整数的总和是多少？',
        '3' + v, ['3' + v + ' ＋ 3', '3' + v + ' － 3', v + ' ＋ 3'],
        '三个数分别是 (' + v + ' － 1)、' + v + '、(' + v + ' ＋ 1)，相加后 －1 与 ＋1 抵消，总和 ＝ 3' + v + '。',
        { mode: 'mc', trap: '连续数设中间数化简' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + '今年 ' + v + ' 岁，' + p[1] + '比' + p[0] + '大 ' + diff + ' 岁。' + yrs + ' 年后，' + p[1] + '是多少岁？',
        v + ' ＋ ' + (diff + yrs), [v + ' ＋ ' + diff, v + ' ＋ ' + yrs, v + ' ＋ ' + (diff * yrs)],
        p[1] + '今年是 (' + v + ' ＋ ' + diff + ') 岁，' + yrs + ' 年后再加 ' + yrs + '，得 ' + v + ' ＋ ' + (diff + yrs) + ' 岁。',
        { mode: 'mc', trap: '两重时间/年龄差叠加' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, '一个长方形长 ' + v + ' 厘米，阔 ' + w + ' 厘米。它的周长是多少厘米？',
        '2' + v + ' ＋ ' + (2 * w), ['2' + v + ' ＋ ' + w, v + ' ＋ ' + w, w + v],
        '长方形周长 ＝ (' + v + ' ＋ ' + w + ') × 2 ＝ 2' + v + ' ＋ ' + (2 * w) + ' 厘米（切勿只把长乘 2 而忘把阔乘 2！）。',
        { mode: 'mc', trap: '长方形周长漏乘阔的 2 倍' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, '如果 a ＝ ' + x + '、b ＝ ' + y + '，求 ' + k + '(a － b) 的值：',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        '先计括号内：a － b ＝ ' + x + ' － ' + y + ' ＝ ' + (x - y) + '，再乘 ' + k + ' 得 ' + ans + '。',
        { mode: 'fill', trap: '分配括号漏乘第二项' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '（列式应用题）盒内有蓝珠 y 粒，红珠的数量是蓝珠的 ' + k + ' 倍多 ' + b + ' 粒。(1) 用代数式表示盒内共有珠子多少粒（写作最简形式）；(2) 当 y ＝ ' + x + ' 时，共有珠子多少粒？（请答第 (2) 题的数值）',
        tot + ' 粒', [(k * x + b) + ' 粒', ((k + 1) * x - b) + ' 粒', (k * (x + b) + x) + ' 粒'],
        '(1) 共有 y ＋ (' + k + 'y ＋ ' + b + ') ＝ ' + (k + 1) + 'y ＋ ' + b + ' 粒；(2) 代入 y ＝ ' + x + '：' + (k + 1) + ' × ' + x + ' ＋ ' + b + ' ＝ ' + tot + ' 粒。',
        { mode: 'word', trap: '合并同类项后漏加蓝珠本身' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '（列式应用题）用火柴棒拼连在一起的正方形：拼 1 个用 4 枝，拼 2 个用 7 枝，拼 3 个用 10 枝，以此类推，拼 n 个正方形需用 (3n ＋ 1) 枝火柴棒。现要拼 ' + n + ' 个相连正方形，共需火柴棒多少枝？',
        ans + ' 枝', [(4 * n) + ' 枝', (3 * n) + ' 枝', (3 * n + 4) + ' 枝'],
        '代入 n ＝ ' + n + '：3 × ' + n + ' ＋ 1 ＝ ' + (3 * n) + ' ＋ 1 ＝ ' + ans + ' 枝（相邻正方形共用 1 条边，不可直接用 4n）。',
        { mode: 'word', trap: '图形规律误当 4n 计算' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, '看天平平衡图，解方程：x ＋ ' + a + ' ＝ ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        '天平两边同时减去 ' + a + '：x ＝ ' + rhs + ' － ' + a + ' ＝ ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x ＋ ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, '解方程：y － ' + a + ' ＝ ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        '方程两边同时加上 ' + a + '：y ＝ ' + b + ' ＋ ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, '看天平平衡图，解方程：' + k + 'a ＝ ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        '天平两边同时除以 ' + k + '：a ＝ ' + rhs + ' ÷ ' + k + ' ＝ ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, '解方程：m ÷ ' + k + ' ＝ ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        '方程两边同时乘以 ' + k + '：m ＝ ' + q + ' × ' + k + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, '下列哪一项是「方程」？',
        a + 'x ＝ ' + b, [a + 'x ＋ ' + b, a + ' ＋ ' + b + ' ＝ ' + (a + b), 'x ＋ ' + a + ' ＞ ' + b],
        '方程必须同时具备「未知数」和「等号（＝）」，只有 ' + a + 'x ＝ ' + b + ' 符合。', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, '下列哪一个数值是方程「' + k + 'n ＝ ' + rhs + '」的解？',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        '代入验算：左边 ＝ ' + k + ' × ' + x + ' ＝ ' + rhs + ' ＝ 右边，故 n ＝ ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, '解方程：' + a + ' ＋ p ＝ ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        '两边同减 ' + a + '：p ＝ ' + rhs + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, '解方程：x ＋ ' + a + ' ＝ ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        '两边同减 ' + a + '：x ＝ ' + rhs + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, '解方程：k － ' + H.frac(a, d) + ' ＝ ' + H.frac(b, d) + '（约分至最简）',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        '两边同加 ' + H.frac(a, d) + '：k ＝ ' + H.frac(b, d) + ' ＋ ' + H.frac(a, d) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, '右图天平保持平衡，每个正方体重 w 克。下列哪道方程能正确表示天平的关是？',
        k + 'w ＝ ' + tot, ['w ＋ ' + k + ' ＝ ' + tot, 'w ÷ ' + k + ' ＝ ' + tot, tot + 'w ＝ ' + k],
        '左盘有 ' + k + ' 个 w（即 ' + k + 'w），右盘重 ' + tot + ' 克，故方程为 ' + k + 'w ＝ ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' 个 w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + '原有 y 元，妈妈再给他 ' + a + ' 元后，现在共有 ' + tot + ' 元。求 y 的值（列方程作答）：',
        x + ' 元', [(tot + a) + ' 元', (x + 4) + ' 元', (x - 4) + ' 元'],
        '方程：y ＋ ' + a + ' ＝ ' + tot + ' → y ＝ ' + tot + ' － ' + a + ' ＝ ' + x + ' 元。', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, '把 n 粒波子平均分给 ' + k + ' 位小朋友，每人分得 ' + each + ' 粒。原来共有波子多少粒？（列方程作答）',
        tot + ' 粒', [(each + k) + ' 粒', (each - k) + ' 粒', (tot + k) + ' 粒'],
        '方程：n ÷ ' + k + ' ＝ ' + each + ' → n ＝ ' + each + ' × ' + k + ' ＝ ' + tot + ' 粒。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, '解方程：' + a + ' － x ＝ ' + b + '（留心未知数在减数位置！）',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        '减数 ＝ 被减数 － 差：x ＝ ' + a + ' － ' + b + ' ＝ ' + x + '（切勿误加 ' + a + ' ＋ ' + b + '！）。',
        { mode: 'fill', trap: '未知数在减数位置误用加法' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, '解方程：' + a + ' ÷ y ＝ ' + b + '（留心未知数在除数位置！）',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        '除数 ＝ 被除数 ÷ 商：y ＝ ' + a + ' ÷ ' + b + ' ＝ ' + x + '（切勿误算 ' + a + ' × ' + b + '！）。',
        { mode: 'fill', trap: '未知数在除数位置误用乘法' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + '有贴纸 ' + a + ' 张，比' + p[1] + '「多」' + d + ' 张。设' + p[1] + '有 k 张，下列哪道方程可求出 k，并得出正确答案？',
        'k ＋ ' + d + ' ＝ ' + a + '；k ＝ ' + b,
        ['k － ' + d + ' ＝ ' + a + '；k ＝ ' + (a + d), 'k ＋ ' + a + ' ＝ ' + d + '；k ＝ ' + b, d + 'k ＝ ' + a + '；k ＝ ' + b],
        p[0] + '比' + p[1] + '多，即' + p[1] + '较少：k ＋ ' + d + ' ＝ ' + a + ' → k ＝ ' + b + '（切勿见「多」就用 ' + a + ' ＋ ' + d + '）。',
        { mode: 'mc', trap: '逆向比较（见多反减）' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + '有高年级生 ' + a + ' 人，是低年级生人数的 ' + k + ' 倍。设低年级生有 m 人，求 m 的值（必须列方程作答）：',
        b + ' 人', [(a * k) + ' 人', (a - k) + ' 人', (b + k) + ' 人'],
        '方程：' + k + 'm ＝ ' + a + ' → m ＝ ' + a + ' ÷ ' + k + ' ＝ ' + b + ' 人。',
        { mode: 'fill', trap: '逆向倍数误用乘法' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, '先合并同类项，再解方程：' + a + 'x ＋ ' + b + 'x ＝ ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        '合并同类项得 ' + (a + b) + 'x ＝ ' + c + ' → x ＝ ' + c + ' ÷ ' + (a + b) + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '合并同类项是数漏相加' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, '一条绳子原长 y 厘米，剪去 ' + cutCm + ' 厘米后，余下 ' + leftM + ' 米。列方程求 y 的值：',
        origCm + ' 厘米', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' 厘米', (leftCm - cutCm) + ' 厘米', (origCm + 10) + ' 厘米'],
        '先统一单位：' + leftM + ' 米 ＝ ' + leftCm + ' 厘米；方程：y － ' + cutCm + ' ＝ ' + leftCm + ' → y ＝ ' + origCm + ' 厘米。',
        { mode: 'fill', trap: '方程左右两边单位未统一' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '（必须列方程作答）一个长方形花圃的面积是 ' + area + ' 平方米，阔是 ' + W + ' 米。设花圃的长是 y 米，列方程求花圃的长，并写出答句：',
        L + ' 米', [(area - W) + ' 米', Math.round(area / 2 - W) + ' 米', (L + 2) + ' 米'],
        '设花圃的长是 y 米。方程：' + W + 'y ＝ ' + area + ' → y ＝ ' + area + ' ÷ ' + W + ' ＝ ' + L + '。答：花圃的长是 ' + L + ' 米。',
        { mode: 'word', trap: '面积公式与周长公式混淆' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '（必须列方程作答）' + name + '在运动用品店买了一件' + item + '，付了 200 元，店员找回 ' + change + ' 元。设这件' + item + '原价是 p 元，列方程求 p 的值：',
        price + ' 元', [(paid + change) + ' 元', (price + 10) + ' 元', (price - 10) + ' 元'],
        '设原价是 p 元。方程：200 － p ＝ ' + change + '（或 p ＋ ' + change + ' ＝ 200）→ p ＝ 200 － ' + change + ' ＝ ' + price + '。答：这件' + item + '原价是 ' + price + ' 元。',
        { mode: 'word', trap: '列方程未知数在减数位置' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, '看右图，计算这个平行四边形的面积：',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        '平行四边形面积 ＝ 底 × 高 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, '看附图，求平行四边形的面积（留心辨别高与斜边）：',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        '高必须垂直于底，故高是 ' + h + ' cm（' + slant + ' cm 是斜边），面积 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, '一块平行四边形草地，底是 ' + b + ' 米，对应的高是 ' + h + ' 米，草地面积是多少平方米？',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        '面积 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, '沿平行四边形的高剪开一个三角形，平移到另一边拼成一个长方形。这个长方形的「阔」等于原来平行四边形的甚么？',
        '高', ['斜边', '底', '周长的一半'],
        '割补后长方形的长 ＝ 平行四边形的底，长方形的阔 ＝ 平行四边形的高，面积不变。', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, '一个平行四边形的面积是 ' + area + ' 平方厘米，底是 ' + b + ' 厘米，对应的高是多少厘米？',
        h + ' 厘米', [(h * 2) + ' 厘米', (area - b) + ' 厘米', (h + 2) + ' 厘米'],
        '高 ＝ 面积 ÷ 底 ＝ ' + area + ' ÷ ' + b + ' ＝ ' + h + ' 厘米。', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, '一个平行四边形的面积是 ' + area + ' cm²，高是 ' + h + ' cm，它的底是多少 cm？',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        '底 ＝ 面积 ÷ 高 ＝ ' + area + ' ÷ ' + h + ' ＝ ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, '一个平行四边形的底是 ' + b + ' cm，高是 ' + h + ' cm，它的面积是多少 cm²？',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        '面积 ＝ ' + b + ' × ' + h + ' ＝ ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, '在一个平行四边形内，以同一组对边为底，可以画出多少条垂直的高？',
        '无限多条', ['只能画 1 条', '只能画 2 条', '只能画 4 条'],
        '两条平行对边之间的垂直距离处处相等，因此可以画出无限多条等长的高。', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, '按照香港小学数学图形分类定义，下列哪一句叙述是「正确」的？',
        '所有长方形和正方形都属于平行四边形',
        ['正方形不属于平行四边形', '所有平行四边形都是长方形', '梯形属于平行四边形'],
        '只要有两组对边平行即为平行四边形，故正方形、长方形、菱形全属平行四边形。', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, '平行四边形甲与平行四边形乙的底都是 ' + b + ' cm，高都是 ' + h + ' cm，但甲比乙更倾斜。哪一个的面积较大？',
        '两者面积相等', ['甲的面积较大', '乙的面积较大', '无法比较'],
        '平行四边形面积只取决于底与高（等底等高必等积），与倾斜度无关。', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, '把 2 块大小相同、底 ' + b + ' cm、高 ' + h + ' cm 的平行四边形地砖无重叠地拼合，总面积是多少 cm²？',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        '单块面积 ＝ ' + b + ' × ' + h + ' ＝ ' + (b * h) + ' cm²；两块总面积 ＝ ' + (b * h) + ' × 2 ＝ ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, '一个平行四边形面积是 ' + area + ' cm²。如果把它的底和高都各自扩大至原来的 2 倍，新面积是多少 cm²？',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        '新面积 ＝ (底 × 2) × (高 × 2) ＝ 原面积 × 4 ＝ ' + area + ' × 4 ＝ ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, '一个平行四边形的一组底是 ' + b1 + ' cm，对应高是 ' + h1 + ' cm；另一组斜边（作底）长 ' + b2 + ' cm，则这条 ' + b2 + ' cm 底边上的对应高是多少 cm？',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        '同一平行四边形面积相等：面积 ＝ ' + b1 + ' × ' + h1 + ' ＝ ' + (b1 * h1) + ' cm²；另一高 ＝ ' + (b1 * h1) + ' ÷ ' + b2 + ' ＝ ' + h2 + ' cm。',
        { mode: 'fill', trap: '双底双高对应混淆' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, '把一个用饮管砌成的长方形活动框架轻轻拉斜，变成一个平行四边形。它的「周长」和「面积」有甚么变化？',
        '周长不变，面积变小', ['周长不变，面积不变', '周长变大，面积变小', '周长变小，面积变小'],
        '4 条饮管长度没变，故周长不变；但拉斜后垂直高度变矮，故面积变小！',
        { mode: 'mc', trap: '框架拉斜误以为面积不变' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, '一块平行四边形木板底长 ' + bM + ' 米，高 ' + hCm + ' 厘米，它的面积是多少平方厘米？',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        '先化单位：' + bM + ' 米 ＝ ' + Math.round(bM * 100) + ' 厘米；面积 ＝ ' + Math.round(bM * 100) + ' × ' + hCm + ' ＝ ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: '米与厘米未换算直接相乘' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, '一个平行四边形的周长是 ' + perim + ' cm，其中一条斜边长 ' + slant + ' cm，底边上的高是 ' + h + ' cm。求它的面积：',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        '先由周长求底：底 ＝ ' + perim + ' ÷ 2 － ' + slant + ' ＝ ' + b + ' cm；面积 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' cm²。',
        { mode: 'fill', trap: '周长反推底边长' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, '看附图，求这个平行四边形的「周长」（小心不要错用高来计算！）：',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        '周长是四条外边之和：(' + b + ' ＋ ' + slant + ') × 2 ＝ ' + perim + ' cm（虚线 ' + h + ' cm 是内部高，不算入周长）。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: '求周长误用内部高度' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, '公园有一块平行四边形花坛，底 ' + b + ' 米、高 ' + h + ' 米。每平方米可种郁金香 ' + rate + ' 朵，这块花坛共可种多少朵？',
        cost + ' 朵', [(area + rate) + ' 朵', Math.round(cost / 2) + ' 朵', ((b + h) * 2 * rate) + ' 朵'],
        '花坛面积 ＝ ' + b + ' × ' + h + ' ＝ ' + area + ' m²；总数 ＝ ' + area + ' × ' + rate + ' ＝ ' + cost + ' 朵。',
        { mode: 'fill', trap: '面积应用与周长混淆' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '（列式应用题）一块长方形草地长 ' + L + ' 米、阔 ' + W + ' 米，中间开了一条阔 ' + roadW + ' 米的平行四边形小路（贯穿上下两边）。余下草地的总面积是多少平方米？',
        grass + ' 平方米', [(L * W) + ' 平方米', ((L - roadW) * (W - roadW)) + ' 平方米', (L * W - roadW) + ' 平方米'],
        '小路底 ＝ ' + roadW + ' 米、高 ＝ ' + W + ' 米，面积 ＝ ' + roadW + ' × ' + W + ' ＝ ' + (roadW * W) + ' m²；余下草地 ＝ ' + L + ' × ' + W + ' － ' + roadW + ' × ' + W + ' ＝ (' + L + ' － ' + roadW + ') × ' + W + ' ＝ ' + grass + ' 平方米。',
        { mode: 'word', trap: '小路贯穿问题（平移法）' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '（列式应用题）从一张底 ' + b1 + ' 厘米、高 ' + h + ' 厘米的平行四边形色纸中，剪去一个与它等高、底为 ' + b2 + ' 厘米的小平行四边形，余下部分的面积是多少平方厘米？（必须用括号列式）',
        diff + ' 平方厘米', [(b1 * h) + ' 平方厘米', ((b1 + b2) * h) + ' 平方厘米', Math.round(diff / 2) + ' 平方厘米'],
        '横式：(' + b1 + ' － ' + b2 + ') × ' + h + ' ＝ ' + (b1 - b2) + ' × ' + h + ' ＝ ' + diff + ' 平方厘米。',
        { mode: 'word', trap: '须用括号列式简化计算' });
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
      return H.mkQ(1, '看附图，计算这个锐角三角形的面积：',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        '三角形面积 ＝ 底 × 高 ÷ 2 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + area + ' cm²（切记要除以 2！）。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, '看附图，求这个直角三角形的面积：',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        '直角三角形两条直角边互为底和高（' + t[2] + ' cm 是斜边），面积 ＝ ' + t[1] + ' × ' + t[0] + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, '看附图，这个钝角三角形的高画在图形外部，求它的面积：',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        '无论高在三角形内部还是外部延长线上，公式仍是 底 × 高 ÷ 2 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, '两个「完全相同」的三角形拼在一起，必定可以拼成一个甚么图形，从而推导出三角形面积公式？',
        '平行四边形', ['正方形', '梯形', '圆形'],
        '任意两个全等三角形旋转拼合必得等底等高的平行四边形，故三角形面积 ＝ 平行四边形面积 ÷ 2。', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, '看附图，计算三角形的面积（留意选出垂直的高）：',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        '垂直于底 ' + b + ' cm 的高是 ' + h + ' cm，面积 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, '一个三角形底长 ' + b + ' 厘米，高 ' + h + ' 厘米，它的面积是多少平方厘米？',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        '面积 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + (b * h) + ' ÷ 2 ＝ ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, '一块等腰直角三角形红领巾，两条直角边均长 ' + s + ' 厘米，它的面积是多少平方厘米？',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        '面积 ＝ ' + s + ' × ' + s + ' ÷ 2 ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, '一个平行四边形的面积是 ' + pa + ' cm²，一个与它「等底等高」的三角形面积是多少 cm²？',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        '等底等高的三角形面积是平行四边形的一半：' + pa + ' ÷ 2 ＝ ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, '一个三角形的面积是 ' + ta + ' m²，一个与它等底等高的平行四边形面积是多少 m²？',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        '等底等高的平行四边形面积是三角形的 2 倍：' + ta + ' × 2 ＝ ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, '每一个三角形共有多少条不同的高（对应三条不同的底边）？',
        '3 条', ['1 条', '2 条', '无限多条'],
        '三角形有 3 条边，每条边作底各对应 1 条高，故共有 3 条高。', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, '根据香港小学数学几何分类，以下哪一句描述是「正确」的？',
        '所有等边三角形都属于等腰三角形',
        ['等边三角形不属于等腰三角形', '直角三角形一定有两条高在外部', '钝角三角形没有高'],
        '等腰三角形定义为「至少有两条边相等」，等边三角形三边相等，故必定属于等腰三角形。', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, '校庆要制作 ' + n + ' 面相同的三角形彩旗，每面底 ' + b + ' cm、高 ' + h + ' cm，共需布料多少 cm²？',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        '每面面积 ＝ ' + b + ' × ' + h + ' ÷ 2 ＝ ' + ((b * h) / 2) + ' cm²；' + n + ' 面共需 ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, '一个三角形的面积是 ' + area + ' cm²，底是 ' + b + ' cm，它的高是多少 cm？（小心漏乘 2！）',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        '高 ＝ 面积 × 2 ÷ 底 ＝ ' + area + ' × 2 ÷ ' + b + ' ＝ ' + h + ' cm（最常失分：忘记先乘 2！）。',
        { mode: 'fill', trap: '反推三角形高忘记先乘 2' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, '一个三角形花圃面积是 ' + area + ' m²，高是 ' + h + ' m，它的底是多少 m？',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        '底 ＝ 面积 × 2 ÷ 高 ＝ ' + area + ' × 2 ÷ ' + h + ' ＝ ' + b + ' m。',
        { mode: 'fill', trap: '反推三角形底忘记先乘 2' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, '在两条相距 ' + h + ' cm 的平行线之间，画了两个底都是 ' + b + ' cm 的三角形（一个是锐角，一个是钝角）。这两个三角形面积相差多少 cm²？',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        '两平行线间距离处处相等，两个三角形「同底等高」，面积均为 ' + area + ' cm²，故相差 0 cm²！',
        { mode: 'mc', trap: '平行线间等底等高面积相等' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, '在一张长 ' + L + ' cm、阔 ' + W + ' cm 的长方形画纸上，剪出一个面积最大的三角形，这个三角形的面积是多少 cm²？',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        '最大三角形以长方形的长作底、阔作高，面积刚好是长方形的一半：' + L + ' × ' + W + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', trap: '长方形内最大三角形面积为一半' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, '一个直角三角形两条直角边分别是 ' + t[0] + ' cm 和 ' + t[1] + ' cm，斜边长 ' + t[2] + ' cm。求这条斜边上的垂直高是多少 cm？',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        '先由两直角边求面积 ＝ ' + t[0] + ' × ' + t[1] + ' ÷ 2 ＝ ' + area + ' cm²；斜边上的高 ＝ ' + area + ' × 2 ÷ ' + t[2] + ' ＝ ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: '等积法求斜边高' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, '一块三角形指示牌的底是 ' + bM + ' 米，高是 ' + hCm + ' 厘米，它的面积是多少平方厘米？',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' 米 ＝ ' + Math.round(bM * 100) + ' 厘米；面积 ＝ ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 ＝ ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: '单位换算与除 2 双陷阱' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '（列式应用题）一张长 ' + L + ' cm、阔 ' + W + ' cm 的长方形布料，要剪出直角边均为 ' + side + ' cm 的等腰直角三角形小旗（不可拼补余料）。最多可剪出多少面小旗？',
        maxFlags + ' 面', [(nx * ny) + ' 面', Math.floor((L * W) / ((side * side) / 2)) + ' 面', (maxFlags + 2) + ' 面'],
        '每 2 面小旗可拼成 1 个边长 ' + side + ' cm 的正方形！长可剪 ' + L + ' ÷ ' + side + ' ＝ ' + nx + ' 个（余 10 cm 不够），阔可剪 ' + W + ' ÷ ' + side + ' ＝ ' + ny + ' 个（余 8 cm 不够），共 ' + nx + ' × ' + ny + ' ＝ ' + (nx * ny) + ' 个正方形，即 ' + (nx * ny) + ' × 2 ＝ ' + maxFlags + ' 面小旗（切勿用总面积相除！）。',
        { mode: 'word', trap: '裁剪不可拼料（先配正方形再逐边取整）' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '（列式应用题）一张边长 ' + S + ' 厘米的正方形手作纸，从其中一角沿两条相邻边的中点剪去一个直角三角形。余下纸张的面积是多少平方厘米？',
        rem + ' 平方厘米', [(S * S - cut * cut) + ' 平方厘米', triArea + ' 平方厘米', (S * S - S) + ' 平方厘米'],
        '正方形面积 ＝ ' + S + ' × ' + S + ' ＝ ' + (S * S) + ' cm²；剪去三角形两直角边均为 ' + S + ' ÷ 2 ＝ ' + cut + ' cm，面积 ＝ ' + cut + ' × ' + cut + ' ÷ 2 ＝ ' + triArea + ' cm²；余下 ＝ ' + (S * S) + ' － ' + triArea + ' ＝ ' + rem + ' 平方厘米。',
        { mode: 'word', trap: '剪角三角形边长为中点一半' });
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
      return H.mkQ(1, '看附图，计算这个梯形的面积：',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        '梯形面积 ＝ (上底 ＋ 下底) × 高 ÷ 2 ＝ (' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, '看附图，计算梯形的面积（留心分辨高与斜边）：',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        '高是垂直于上下底的 ' + h + ' cm（不是斜边 ' + slant + ' cm），面积 ＝ (' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, '一个直角梯形的上底是 ' + top + ' 米，下底是 ' + bot + ' 米，垂直的一条腰长 ' + h + ' 米。它的面积是多少平方米？',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        '直角梯形垂直于底的腰就是高：(' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, '把两个完全相同的梯形倒转拼合，可拼成一个平行四边形。这个平行四边形的「底」等于原来梯形的甚么？',
        '上底加下底的和', ['下底减上底的差', '上底乘下底的积', '只有下底'],
        '倒转拼合后，平行四边形的底 ＝ 梯形的上底 ＋ 下底，高不变，故单个梯形面积 ＝ (上底 ＋ 下底) × 高 ÷ 2。', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, '一个梯形的上底和下底之和是 ' + sum + ' 厘米，高是 ' + h + ' 厘米，它的面积是多少平方厘米？',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        '直接把「上底＋下底」整体代入：' + sum + ' × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, '一个梯形上底 ' + top + ' cm、下底 ' + bot + ' cm、高 ' + h + ' cm，面积是多少 cm²？',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 ＝ ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, '一个小屋形标志由下方的长方形（长 ' + w + ' cm、高 ' + hRect + ' cm）和上方的三角形屋顶（底 ' + w + ' cm、高 ' + hRoof + ' cm）组成。总面积是多少 cm²？',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        '分割法：长方形 ' + (w * hRect) + ' ＋ 三角形 ' + ((w * hRoof) / 2) + ' ＝ ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, '从一张长 ' + bigL + ' cm、阔 ' + bigW + ' cm 的长方形卡纸一角，剪去一个长 ' + cutL + ' cm、阔 ' + cutW + ' cm 的小长方形，余下 L 形卡纸的面积是多少 cm²？',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        '填补法：大长方形 － 缺角小长方形 ＝ ' + (bigL * bigW) + ' － ' + (cutL * cutW) + ' ＝ ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, '一个大正方形边长 ' + big + ' cm，正中央挖去一个边长 ' + sm + ' cm 的小正方形，余下外框的面积是多少 cm²？',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        '外框面积 ＝ ' + big + ' × ' + big + ' － ' + sm + ' × ' + sm + ' ＝ ' + (big * big) + ' － ' + (sm * sm) + ' ＝ ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, '一个梯形横放著，互相平行的左右两条底分别长 ' + top + ' cm 和 ' + bot + ' cm，两条平行边之间的水平距离是 ' + h + ' cm。它的面积是多少 cm²？',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        '互相平行的那一对边才是上底与下底，它们之间的垂直距离就是高：(' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 ＝ ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, '一个六边形由两个相同的梯形沿下底拼成，每个梯形上底 ' + top + ' cm、下底 ' + bot + ' cm、高 ' + h + ' cm。六边形总面积是多少 cm²？',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        '两个相同梯形面积之和 ＝ (' + top + ' ＋ ' + bot + ') × ' + h + ' ÷ 2 × 2 ＝ (' + top + ' ＋ ' + bot + ') × ' + h + ' ＝ ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, '根据香港小学数学课程定义，梯形具有以下哪一项特征？',
        '只有一组对边平行', ['有两组对边平行', '四条边必定相等', '必定有两个直角'],
        '在香港课程中，梯形是指「只有一组对边平行」的四边形（平行四边形不属于梯形）。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, '一个梯形的面积是 ' + area + ' cm²，上底是 ' + top + ' cm，下底是 ' + bot + ' cm，它的高是多少 cm？',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        '高 ＝ 面积 × 2 ÷ (上底 ＋ 下底) ＝ ' + area + ' × 2 ÷ (' + top + ' ＋ ' + bot + ') ＝ ' + (area * 2) + ' ÷ ' + (top + bot) + ' ＝ ' + h + ' cm。',
        { mode: 'fill', trap: '反推梯形高忘记先乘 2' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, '一个梯形面积是 ' + area + ' cm²，高是 ' + h + ' cm，下底是 ' + bot + ' cm，求它的上底是多少 cm？',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        '上底 ＋ 下底 ＝ ' + area + ' × 2 ÷ ' + h + ' ＝ ' + (top + bot) + ' cm；上底 ＝ ' + (top + bot) + ' － ' + bot + ' ＝ ' + top + ' cm。',
        { mode: 'fill', trap: '反推上底漏减下底或漏乘 2' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, '陈伯伯用长 ' + fence + ' 米的篱笆靠墙围成一个直角梯形菜园（靠墙的一面不需篱笆，垂直于墙的一边即高长 ' + h + ' 米）。菜园面积是多少平方米？',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        '上底 ＋ 下底 ＝ 篱笆总长 － 高 ＝ ' + fence + ' － ' + h + ' ＝ ' + sumBases + ' 米；面积 ＝ ' + sumBases + ' × ' + h + ' ÷ 2 ＝ ' + area + ' m²。',
        { mode: 'fill', trap: '靠墙围梯形无需知道个别上下底' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, '从一个上底 ' + top + ' cm、下底 ' + bot + ' cm、高 ' + h + ' cm 的梯形中，剪去一个最大的平行四边形，余下部分的面积是多少 cm²？',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        '最大平行四边形底 ＝ 上底 ' + top + ' cm，余下为三角形（底 ' + (bot - top) + ' cm、高 ' + h + ' cm），面积 ＝ (' + bot + ' － ' + top + ') × ' + h + ' ÷ 2 ＝ ' + triArea + ' cm²。',
        { mode: 'fill', trap: '梯形剪最大平行四边形余下三角形' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, '木厂把圆木堆成梯形：最顶层有 ' + top + ' 条，以下每层比上一层多 1 条，最底层有 ' + bot + ' 条，共堆了 ' + layers + ' 层。这堆圆木共有多少条？',
        tot + ' 条', [((top + bot) * layers) + ' 条', (((top + bot) * (layers - 1)) / 2) + ' 条', (tot + layers) + ' 条'],
        '总条数 ＝ (顶层 ＋ 底层) × 层数 ÷ 2 ＝ (' + top + ' ＋ ' + bot + ') × ' + layers + ' ÷ 2 ＝ ' + tot + ' 条。',
        { mode: 'fill', trap: '圆木堆叠层数易错算成底减顶' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, '把边长 ' + s1 + ' cm 和边长 ' + s2 + ' cm 的两张正方形纸部分重叠平放，重叠部分的面积是 ' + ov + ' cm²。它们共覆盖了桌面的面积是多少 cm²？',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        '覆盖面积 ＝ 两正方形面积之和 － 重叠面积（只减 1 次）＝ ' + (s1 * s1) + ' ＋ ' + (s2 * s2) + ' － ' + ov + ' ＝ ' + ans + ' cm²。',
        { mode: 'fill', trap: '重叠图形覆盖面积多减或漏减' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '（列式应用题）一个指示箭咀由长方形箭身（长 ' + bodyL + ' cm、阔 ' + bodyW + ' cm）和等腰三角形箭头（底 ' + headBase + ' cm、高 ' + headH + ' cm）无重叠地拼成。求整个指示箭咀的面积：',
        ans + ' 平方厘米', [(bodyL * bodyW + headBase * headH) + ' 平方厘米', (bodyL * headBase) + ' 平方厘米', (ans - bodyW) + ' 平方厘米'],
        '长方形箭身 ＝ ' + bodyL + ' × ' + bodyW + ' ＝ ' + (bodyL * bodyW) + ' cm²；三角形箭头 ＝ ' + headBase + ' × ' + headH + ' ÷ 2 ＝ ' + ((headBase * headH) / 2) + ' cm²；总面积 ＝ ' + (bodyL * bodyW) + ' ＋ ' + ((headBase * headH) / 2) + ' ＝ ' + ans + ' 平方厘米。',
        { mode: 'word', trap: '组合多边形分割后三角形忘除 2' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '（列式应用题）从一张长 ' + L + ' cm、阔 ' + W + ' cm 的长方形海报中，剪出一个上底 ' + top + ' cm、下底 ' + bot + ' cm、高 ' + W + ' cm 的梯形图案。剪去后余下废纸的总面积是多少平方厘米？',
        leftA + ' 平方厘米', [trapA + ' 平方厘米', (L * W - (top + bot) * W) + ' 平方厘米', (leftA + 10) + ' 平方厘米'],
        '长方形面积 ＝ ' + L + ' × ' + W + ' ＝ ' + (L * W) + ' cm²；梯形面积 ＝ (' + top + ' ＋ ' + bot + ') × ' + W + ' ÷ 2 ＝ ' + trapA + ' cm²；余下 ＝ ' + (L * W) + ' － ' + trapA + ' ＝ ' + leftA + ' 平方厘米。',
        { mode: 'word', trap: '题目问余下废纸而非剪出梯形' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, '边长是多少的正方体积木，它的体积刚好是 1 立方厘米（1 cm³）？',
        '1 厘米', ['1 米', '10 厘米', '1 毫米'],
        '1 cm × 1 cm × 1 cm ＝ 1 cm³，故边长是 1 厘米。', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, '一个边长是 1 米的大正方体货柜箱，它的体积是多少？',
        '1 立方米（1 m³）', ['1 平方米（1 m²）', '100 立方厘米（100 cm³）', '1000 立方厘米（1000 cm³）'],
        '1 m × 1 m × 1 m ＝ 1 m³（体积单位是立方，而非平方）。', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['一间课室的空间', '立方米（m³）', '立方厘米（cm³）', '平方米（m²）', '厘米（cm）'],
        ['一块橡皮擦的体积', '立方厘米（cm³）', '立方米（m³）', '平方厘米（cm²）', '毫米（mm）'],
        ['一辆双层巴士的体积', '立方米（m³）', '立方厘米（cm³）', '平方米（m²）', '公里（km）'],
        ['一个纸包饮品盒的体积', '立方厘米（cm³）', '立方米（m³）', '平方厘米（cm²）', '米（m）']
      ]);
      return H.mkQ(1, '量度「' + pack[0] + '」，最适合使用下列哪一个单位？',
        pack[1], [pack[2], pack[3], pack[4]],
        '大型空间（课室、巴士、货柜）用立方米（m³）；小型物品（橡皮擦、铅笔盒、饮品盒）用立方厘米（cm³）。', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, '用体积 1 cm³ 的小正方体砌成立体：底层有 ' + l1 + ' 粒，上层有 ' + l2 + ' 粒，这个立体的体积是多少 cm³？',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        '分层相加：' + l1 + ' ＋ ' + l2 + ' ＝ ' + tot + ' 粒 ＝ ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, '一个由 1 cm³ 积木砌成的三层立体，由底至顶每层分别有 ' + l1 + ' 粒、' + l2 + ' 粒和 ' + l3 + ' 粒，总体积是多少 cm³？',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        '总体积 ＝ ' + l1 + ' ＋ ' + l2 + ' ＋ ' + l3 + ' ＝ ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + '和' + p[1] + '各自用了 ' + n + ' 粒 1 cm³ 的积木，' + p[0] + '砌成长方体，' + p[1] + '砌成楼梯形。谁的立体体积较大？',
        '一样大，都是 ' + n + ' cm³', [p[0] + '的较大', p[1] + '的较大', '无法比较'],
        '只要所用 1 cm³ 积木粒数相同且无重叠，无论怎样排列，体积都是 ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, '用 1 cm³ 积木砌长方体：每行放 ' + r + ' 粒，排成 ' + c + ' 行作一层，共叠了 ' + h + ' 层。体积是多少 cm³？',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        '每层有 ' + r + ' × ' + c + ' ＝ ' + (r * c) + ' 粒，共 ' + h + ' 层 ＝ ' + (r * c) + ' × ' + h + ' ＝ ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, '每粒小正方体积木的体积是 8 cm³，用 ' + n + ' 粒这样的积木拼成的立体，总体积是多少 cm³？',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        '总体积 ＝ ' + n + ' × 8 ＝ ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, '现有 ' + cur + ' 粒 1 cm³ 小正方体，最少要再加多少粒，才可砌成一个边长 ' + side + ' cm 的实心大正方体？',
        need + ' 粒', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' 粒', full + ' 粒', (need + 2) + ' 粒'],
        '边长 ' + side + ' cm 的正方体共需 ' + side + ' × ' + side + ' × ' + side + ' ＝ ' + full + ' 粒，还差 ' + full + ' － ' + cur + ' ＝ ' + need + ' 粒。', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, '立体甲由 ' + v1 + ' 粒 1 cm³ 积木砌成，立体乙由 ' + v2 + ' 粒 1 cm³ 积木砌成。乙比甲的体积大多少 cm³？',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        '相差 ＝ ' + v2 + ' － ' + v1 + ' ＝ ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, '一个实心柱体每层由 ' + layer + ' 粒 1 cm³ 积木砌成，共有 ' + h + ' 层，总体积是多少 cm³？',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        '总体积 ＝ ' + layer + ' × ' + h + ' ＝ ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, '下列哪一项描述的是物体的「体积」？',
        '书本占据空间的大小', ['书本封面的大小', '书本封面四条边的总长度', '书本的重量'],
        '物体所占空间的大小称为「体积」；表面大小是面积，外围长度是周长。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' 立方米（' + m3 + ' m³）等于多少立方厘米（cm³）？（小心进率不是 100！）',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m ＝ 100 cm，故 1 m³ ＝ 100 × 100 × 100 ＝ 1,000,000 cm³；' + m3 + ' m³ ＝ ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: '立方米化立方厘米误当 100 或 1000 倍' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, '一个两层实心立体由 1 cm³ 积木砌成（没有悬空积木）：顶层有 ' + top + ' 粒，从上方看，底层「没有被顶层遮盖」而露出的有 ' + visibleBase + ' 粒。这个立体总体积是多少 cm³？',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        '顶层 ' + top + ' 粒正下方必藏有 ' + top + ' 粒底层积木！故底层共有 ' + visibleBase + ' ＋ ' + top + ' ＝ ' + base + ' 粒，总体积 ＝ ' + base + ' ＋ ' + top + ' ＝ ' + tot + ' cm³。',
        { mode: 'fill', trap: '漏数被上层遮挡的隐藏底层积木' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, '一个 4×4×' + Hh + '（单位：cm）的长方体积木组，从中间由顶至底贯穿挖去一个 2×2×' + Hh + ' 的方洞。余下积木的体积是多少 cm³？',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        '整体 ＝ 4 × 4 × ' + Hh + ' ＝ ' + full + ' cm³；挖空 ＝ 2 × 2 × ' + Hh + ' ＝ ' + hole + ' cm³；余下 ＝ ' + full + ' － ' + hole + ' ＝ ' + ans + ' cm³。',
        { mode: 'fill', trap: '空心贯穿忘乘高度层数' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, '用 1 cm³ 积木砌成 3 级实心楼梯：每级均阔 ' + w + ' 粒，第 1 级高 1 粒、第 2 级高 2 粒、第 3 级高 3 粒。总体积是多少 cm³？',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        '侧面每片有 1 ＋ 2 ＋ 3 ＝ 6 粒，共阔 ' + w + ' 片，总体积 ＝ 6 × ' + w + ' ＝ ' + tot + ' cm³。',
        { mode: 'fill', trap: '漏数台阶内部支撑积木' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, '比较「0.5 立方米」与「50,000 立方厘米」，哪一个体积较大？',
        '0.5 立方米较大', ['50,000 立方厘米较大', '两者一样大', '无法比较'],
        '0.5 m³ ＝ 0.5 × 1,000,000 ＝ 500,000 cm³，是 50,000 cm³ 的 10 倍！',
        { mode: 'mc', trap: '误以为 1 m³ ＝ 100,000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, '用 ' + cnt + ' 粒「边长是 2 cm」的小正方体拼成一个立体，这个立体的总体积是多少 cm³？（小心每粒的体积！）',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        '每粒边长 2 cm 的正方体体积 ＝ 2 × 2 × 2 ＝ 8 cm³；总体积 ＝ ' + cnt + ' × 8 ＝ ' + ans + ' cm³。',
        { mode: 'fill', trap: '边长 2 cm 正方体体积误算作 2 或 4 cm³' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '（列式应用题）用边长 ' + side + ' cm 的正方体积木在 2×2 方格底板上向上叠高，四格叠放的粒数分别是 ' + a + ' 粒、' + b + ' 粒、' + c + ' 粒和 ' + d + ' 粒。整个立体的总体积是多少立方厘米？',
        ans + ' 立方厘米', [sum + ' 立方厘米', (sum * side) + ' 立方厘米', (ans + unitVol) + ' 立方厘米'],
        '总粒数 ＝ ' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＋ ' + d + ' ＝ ' + sum + ' 粒；每粒体积 ＝ ' + side + ' × ' + side + ' × ' + side + ' ＝ ' + unitVol + ' cm³；总体积 ＝ ' + sum + ' × ' + unitVol + ' ＝ ' + ans + ' 立方厘米。',
        { mode: 'word', trap: '多格堆叠兼乘单粒体积' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '（列式应用题）小明现有 ' + have + ' 粒 1 cm³ 的木粒，想补买木粒砌成一个实心的 3 cm × 3 cm × 3 cm 大正方体。若每粒木粒售 ' + price.toFixed(1) + ' 元，他最少须付多少元？',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        '大正方体共需 3 × 3 × 3 ＝ 27 粒；须补买 27 － ' + have + ' ＝ ' + need + ' 粒；费用 ＝ ' + need + ' × ' + price.toFixed(1) + ' ＝ ' + H.fmt(cost, 1) + ' 元。',
        { mode: 'word', trap: '补齐正方体计算差额再乘单价' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, '看附图，计算这个长方体的体积：',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        '长方体体积 ＝ 长 × 阔 × 高 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' ＝ ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, '一个正方体礼盒的边长是 ' + s + ' cm，它的体积是多少 cm³？',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        '正方体体积 ＝ 边长 × 边长 × 边长 ＝ ' + s + ' × ' + s + ' × ' + s + ' ＝ ' + vol + ' cm³（切勿误算表面积 6×边长² 或边长×3！）。',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, '一个长方体水箱的底面积是 ' + baseA + ' cm²，高是 ' + Hh + ' cm，它的体积是多少 cm³？',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        '体积 ＝ 底面积 × 高 ＝ ' + baseA + ' × ' + Hh + ' ＝ ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, '一个长方体木箱的体积是 ' + vol + ' cm³，长是 ' + L + ' cm，阔是 ' + W + ' cm，它的高是多少 cm？',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        '高 ＝ 体积 ÷ 长 ÷ 阔 ＝ ' + vol + ' ÷ (' + L + ' × ' + W + ') ＝ ' + vol + ' ÷ ' + (L * W) + ' ＝ ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, '一个长方体积木的体积是 ' + vol + ' cm³，底面积是 ' + baseA + ' cm²，它的高是多少 cm？',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        '高 ＝ 体积 ÷ 底面积 ＝ ' + vol + ' ÷ ' + baseA + ' ＝ ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, '一个正方体的体积是 ' + vol + ' cm³，它的边长是多少 cm？',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        '因为 ' + s + ' × ' + s + ' × ' + s + ' ＝ ' + vol + '，所以正方体的边长是 ' + s + ' cm（切勿把体积除以 3！）。', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, '一个长方体货柜长 ' + L + ' 米、阔 ' + W + ' 米、高 ' + Hh + ' 米，它的体积是多少立方米？',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        '体积 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' ＝ ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, '一个长方体长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + Hh + ' cm，求它的体积：',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        '体积 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' ＝ ' + H.fmt(L * W, 1) + ' × ' + Hh + ' ＝ ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, '一个正方体其中一个面的面积是 ' + faceA + ' cm²，它的体积是多少 cm³？',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        '因为 ' + s + ' × ' + s + ' ＝ ' + faceA + '，故边长为 ' + s + ' cm；体积 ＝ ' + faceA + ' × ' + s + ' ＝ ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, '正方体甲边长 ' + s + ' cm，长方体乙长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + Hh + ' cm。两者体积相差多少 cm³？',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        '甲 ＝ 6×6×6 ＝ 216 cm³；乙 ＝ 8×5×5 ＝ 200 cm³；相差 ＝ 216 － 200 ＝ ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, '把 2 块长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + Hh + ' cm 的相同砖头拼在一起，总体积是多少 cm³？',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        '单块体积 ＝ ' + L + ' × ' + W + ' × ' + Hh + ' ＝ ' + (L * W * Hh) + ' cm³；两块共 ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, '一个正方体的底面周长是 ' + perim + ' cm，它的体积是多少 cm³？',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        '边长 ＝ ' + perim + ' ÷ 4 ＝ ' + s + ' cm；体积 ＝ ' + s + ' × ' + s + ' × ' + s + ' ＝ ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, '一个长方体盒内部长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + Hh + ' cm，最多可放进多少粒边长 ' + s + ' cm 的正方体积木？（积木不可切割）',
        exact + ' 粒', [wrong + ' 粒', (nx * ny) + ' 粒', (exact + nx) + ' 粒'],
        '必须逐边取整：长可放 ' + nx + ' 粒（余 1 cm）、阔可放 ' + ny + ' 粒、高可放 ' + nz + ' 粒，最多放 ' + nx + ' × ' + ny + ' × ' + nz + ' ＝ ' + exact + ' 粒（不可用总体积相除！）。',
        { mode: 'fill', trap: '装正方体积木逐边取整' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, '如果把一个正方体的边长扩大至原来的 ' + k + ' 倍，它的体积会变成原来的多少倍？',
        mult + ' 倍', [k + ' 倍', (k * k) + ' 倍', (k * 6) + ' 倍'],
        '新体积 ＝ (' + k + 'a) × (' + k + 'a) × (' + k + 'a) ＝ ' + mult + 'a³，即原来的 ' + mult + ' 倍！',
        { mode: 'mc', trap: '边长倍增体积误以为只乘 k 倍' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, '从一块长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + s + ' cm 的长方体木块中，切出一个最大的正方体，余下木块的体积是多少 cm³？',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        '最大正方体边长受限于最短边 ' + s + ' cm，体积 ＝ ' + s + '³ ＝ ' + cube + ' cm³；余下 ＝ ' + total + ' － ' + cube + ' ＝ ' + rem + ' cm³。',
        { mode: 'fill', trap: '最大正方体边长取最短边' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, '一条长方体木柱长 ' + L_m + ' 米、阔 ' + W_cm + ' 厘米、高 ' + H_cm + ' 厘米，它的体积是多少立方厘米？',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' 米 ＝ ' + Math.round(L_m * 100) + ' 厘米；体积 ＝ ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' ＝ ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: '长方体三边单位未统一' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, '把一块长 ' + (L1 * scale) + ' cm、阔 ' + W1 + ' cm、高 ' + H1 + ' cm 的长方体泥胶，重新搓成一个长 ' + (L2 * scale) + ' cm、阔 ' + W2 + ' cm 的长方体，新长方体的高是多少 cm？',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        '体积不变 ＝ ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' ＝ ' + vol + ' cm³；新高 ＝ ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') ＝ ' + h2 + ' cm。',
        { mode: 'fill', trap: '体积守恒反推高' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, '一个「无盖」长方体厚木箱，从外面量度长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + Hh + ' cm，木板厚 ' + t + ' cm。这个木箱内部的容量是多少 cm³？',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        '内长 ＝ ' + L + ' － 2 ＝ ' + inL + ' cm，内阔 ＝ ' + W + ' － 2 ＝ ' + inW + ' cm；因「无盖」，内高只减底部 1 层厚度：' + Hh + ' － 1 ＝ ' + inH + ' cm；容量 ＝ ' + inL + ' × ' + inW + ' × ' + inH + ' ＝ ' + cap + ' cm³。',
        { mode: 'fill', trap: '无盖厚木箱高只减 1 倍厚度' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '（列式应用题）一个 L 形实心石雕，可视为从长 ' + bigL + ' cm、阔 ' + bigW + ' cm、高 ' + bigH + ' cm 的大长方体顶部一侧，切去一个长 ' + cutL + ' cm、阔 ' + bigW + ' cm、高 ' + cutH + ' cm 的小长方体。求石雕的体积：',
        ans + ' 立方厘米', [(bigL * bigW * bigH) + ' 立方厘米', (bigL * bigW * bigH + cutL * bigW * cutH) + ' 立方厘米', (ans - cutL * cutH) + ' 立方厘米'],
        '填补法：大长方体 － 切去小长方体 ＝ ' + bigL + ' × ' + bigW + ' × ' + bigH + ' － ' + cutL + ' × ' + bigW + ' × ' + cutH + ' ＝ ' + (bigL * bigW * bigH) + ' － ' + (cutL * bigW * cutH) + ' ＝ ' + ans + ' 立方厘米。',
        { mode: 'word', trap: '立体组合图形填补扣减' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '（列式应用题）一个底面为正方形的长方体，把它的高截去 ' + dh + ' cm 后，刚好变成一个边长 ' + s + ' cm 的正方体。原来这个长方体的体积是多少立方厘米？',
        origVol + ' 立方厘米', [(s * s * s) + ' 立方厘米', dVol + ' 立方厘米', (origVol + s * s) + ' 立方厘米'],
        '原来长方体的底面边长都是 ' + s + ' cm，原来的高 ＝ ' + s + ' ＋ ' + dh + ' ＝ ' + origH + ' cm；原体积 ＝ ' + s + ' × ' + s + ' × ' + origH + ' ＝ ' + origVol + ' 立方厘米。',
        { mode: 'word', trap: '先还原原来高度再算原体积' });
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
      return H.mkQ(1, '观察附图的正方体展开图（展开图），把它折成正方体后，与「' + letters[2] + '」相对的面是哪一个？',
        letters[4], [letters[0], letters[1], letters[3]],
        '同一直排相隔一格为对面：「' + letters[2] + '」与「' + letters[4] + '」隔著「' + letters[3] + '」，故互为对面。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, '观察附图的正方体展开图，折成正方体后，与「' + nums[0] + '」相对的面是哪一个？',
        nums[5], [nums[1], nums[2], nums[4]],
        '在 1-4-1 型展开图中，位于顶行与底行的两个面（' + nums[0] + ' 和 ' + nums[5] + '）折合后必定互为上下对面。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, '一个正方体共有多少个面、多少条棱和多少个顶点？',
        '6 个面、12 条棱、8 个顶点',
        ['6 个面、8 条棱、12 个顶点', '8 个面、12 条棱、6 个顶点', '6 个面、12 条棱、6 个顶点'],
        '正方体与长方体同样有 6 个面、12 条棱、8 个顶点。', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, '关于长方体的 6 个面，下列哪一项描述是「正确」的？',
        '最多可以有 2 个相对的面是正方形，其余 4 个面是长方形',
        ['6 个面一定全是不同的长方形', '最多只能有 1 个面是正方形', '可以刚好有 4 个面是正方形、2 个面是长方形'],
        '长方体可以 6 个面全是长方形，或 2 个相对面是正方形、4 个侧面是相同长方形；若有 4 个面是正方形则必成正方体（6 面全正方）。', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, '用铁线屈折一个边长是 ' + s + ' 厘米的正方体支架，最少需用铁线多少厘米？',
        (s * 12) + ' 厘米', [(s * 6) + ' 厘米', (s * 8) + ' 厘米', (s * 4) + ' 厘米'],
        '正方体有 12 条等长的棱，总长 ＝ ' + s + ' × 12 ＝ ' + (s * 12) + ' 厘米。', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, '用饮管和泥胶砌一个长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + Hh + ' cm 的长方体框架，所有棱的总长度是多少 cm？',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        '长方体长、阔、高各有 4 条棱：总长 ＝ (' + L + ' ＋ ' + W + ' ＋ ' + Hh + ') × 4 ＝ ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['甲', '乙', '丙', '丁', '戊', '己']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, '观察附图的 2-3-1 型正方体展开图，折成正方体后，与「' + ch[2] + '」相对的面是哪一个？',
        ch[4], [ch[0], ch[1], ch[3]],
        '中排横向「' + ch[2] + '、' + ch[3] + '、' + ch[4] + '」中，隔一格的「' + ch[2] + '」与「' + ch[4] + '」互为对面。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['东', '南', '西', '北', '上', '下']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, '附图是 2-2-2 阶梯形正方体展开图，折成正方体后，与「' + ch[0] + '」相对的面是哪一个？',
        ch[3], [ch[1], ch[2], ch[5]],
        '阶梯形按 Z 字两端对应法：「' + ch[0] + '」对「' + ch[3] + '」、「' + ch[1] + '」对「' + ch[4] + '」、「' + ch[2] + '」对「' + ch[5] + '」。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, '不计旋转与翻转重复，一个正方体合共有多少种不同的展开图（展开图）？',
        '11 种', ['6 种', '8 种', '12 种'],
        '正方体共有 11 种展开图：1-4-1 型（6 种）、2-3-1 型（3 种）、2-2-2 型（1 种）、3-3 型（1 种）。', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, '一条长 ' + tot + ' cm 的铁线刚好屈折成一个正方体框架，这个正方体的边长是多少 cm？',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        '正方体有 12 条棱，边长 ＝ ' + tot + ' ÷ 12 ＝ ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, '关于正方体与长方体的关是，下列哪一句是「正确」的？',
        '正方体是特殊的长方体', ['长方体是特殊的正方体', '正方体的棱数比长方体多', '正方体的顶点比长方体少'],
        '正方体满足长方体的所有条件（6 个直角四边形面、对面相等），且长＝阔＝高，故正方体是特殊的长方体。', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, '要用竹签砌成一个长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + Hh + ' cm 的长方体，三种长度的竹签各需要多少枝？',
        '各 4 枝，共 12 枝', ['各 2 枝，共 6 枝', '各 3 枝，共 9 枝', '各 6 枝，共 18 枝'],
        '长方体有 3 组互相平行的棱（长、阔、高），每组各 4 条，共 12 条棱。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, '附图由 6 个相等正方形组成，它能否折成一个完整的正方体？为甚么？',
        '不能，因为图中出现了 2×2「田字格」会重叠',
        ['可以，因为刚好有 6 个正方形', '不能，因为少了一个面', '可以，折合后 1 与 6 相对'],
        '凡出现「田字格（2×2）」、「凹字格」或「一排 5 个」的图样，折叠时必定有面重叠，无法折成正方体！',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: '田字格假展开图判别' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '？' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, '标准骰子相对两面的点数之和必为 7。观察附图展开图，标有「？」的一面应填上甚么数字？',
        '6', ['1', '4', '2'],
        '「？」与「1」在横排隔一格，互为对面，故「？」＝ 7 － 1 ＝ 6。',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: '对面点数和为 7 推理' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, '附图是一个「无盖」正方体纸盒的展开图（十字形 5 格），折起来后，哪一个面是「底面」（没有对面）？',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' 对 ' + ch[4] + '，' + ch[1] + ' 对 ' + ch[3] + '，位于正中央的「' + ch[2] + '」没有对面，是无盖纸盒的底面！',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: '无盖正方体找唯一底面' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, '用长 ' + tot + ' cm 的铁线刚好围成一个长方体框架，已知长 ' + L + ' cm、阔 ' + W + ' cm，它的高是多少 cm？',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        '一组（长＋阔＋高）＝ ' + tot + ' ÷ 4 ＝ ' + (L + W + Hh) + ' cm；高 ＝ ' + (L + W + Hh) + ' － ' + L + ' － ' + W + ' ＝ ' + Hh + ' cm（最常错：忘先除 4！）。',
        { mode: 'fill', trap: '长方体总棱长反推高忘先除以 4' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, '把一个长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + Hh + ' cm 的长方体礼盒作十字形绑丝带（底面与顶面各呈十字），打蝴蝶结另用 ' + bow + ' cm，共需丝带多少 cm？',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        '十字绑法经过 2 条长、2 条阔和 4 条高！总长 ＝ 2×' + L + ' ＋ 2×' + W + ' ＋ 4×' + Hh + ' ＋ ' + bow + ' ＝ ' + tot + ' cm。',
        { mode: 'fill', trap: '礼盒十字绑丝带高经过 4 次' });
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
      return H.mkQ(2, '观察附图的正方体展开图，折成正方体后，与「' + ch[0] + '」相对的面是哪一个？',
        ch[3], [ch[1], ch[2], ch[5]],
        '先配直排对面：' + ch[2] + ' 对 ' + ch[4] + '；上下翼：' + ch[1] + ' 对 ' + ch[5] + '；余下 ' + ch[0] + ' 必对 ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Z 字转折找相对面' });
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
      return H.mkQ(3, '（列式应用题）把一个长 ' + pack[0] + ' cm、阔 ' + pack[1] + ' cm、高 ' + pack[2] + ' cm 的长方体铁线框架拆开，用全部铁线重新屈折成一个正方体框架。这个正方体框架的体积是多少立方厘米？',
        vol + ' 立方厘米', [(pack[0] * pack[1] * pack[2]) + ' 立方厘米', (tot) + ' 立方厘米', (s * s * 6) + ' 立方厘米'],
        '铁线总长 ＝ (' + pack[0] + ' ＋ ' + pack[1] + ' ＋ ' + pack[2] + ') × 4 ＝ ' + tot + ' cm；正方体边长 ＝ ' + tot + ' ÷ 12 ＝ ' + s + ' cm；正方体体积 ＝ ' + s + ' × ' + s + ' × ' + s + ' ＝ ' + vol + ' 立方厘米。',
        { mode: 'word', trap: '棱长守恒（非体积守恒）转求新体积' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '（列式应用题）美劳课要制作一个长 ' + L + ' cm、阔 ' + W + ' cm、高 ' + Hh + ' cm 的有盖长方体纸盒（不计驳口），裁剪展开图最少需要多少平方厘米卡纸？',
        surf + ' 平方厘米', [(L * W + W * Hh + L * Hh) + ' 平方厘米', (L * W * Hh) + ' 平方厘米', (surf - L * W) + ' 平方厘米'],
        '6 个面两两相等：面积 ＝ (' + L + ' × ' + W + ' ＋ ' + W + ' × ' + Hh + ' ＋ ' + L + ' × ' + Hh + ') × 2 ＝ (' + (L * W) + ' ＋ ' + (W * Hh) + ' ＋ ' + (L * Hh) + ') × 2 ＝ ' + surf + ' 平方厘米。',
        { mode: 'word', trap: '长方体展开图总面积漏乘 2' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: '三角', 4: '四角', 5: '五角', 6: '六角', 7: '七角', 8: '八角', 9: '九角', 10: '十角' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, '一个「' + PRISM_NAMES[n] + '柱」共有多少个顶点？',
        (2 * n) + ' 个', [(n + 1) + ' 个', (3 * n) + ' 个', (n + 2) + ' 个'],
        'n 角柱上下底面各有 n 个顶点，共 2n ＝ 2 × ' + n + ' ＝ ' + (2 * n) + ' 个顶点。', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, '一个「' + PRISM_NAMES[n] + '柱」共有多少条棱？',
        (3 * n) + ' 条', [(2 * n) + ' 条', (n + 2) + ' 条', (3 * n + 1) + ' 条'],
        'n 角柱有上底 n 条、下底 n 条、侧棱 n 条，共 3n ＝ 3 × ' + n + ' ＝ ' + (3 * n) + ' 条棱。', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, '一个「' + PRISM_NAMES[n] + '柱」共有多少个面？',
        (n + 2) + ' 个', [(n + 1) + ' 个', (2 * n) + ' 个', n + ' 个'],
        'n 角柱有 2 个底面 ＋ n 个侧面 ＝ ' + n + ' ＋ 2 ＝ ' + (n + 2) + ' 个面。', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, '一个「' + PRISM_NAMES[n] + '锥」共有多少个顶点？',
        (n + 1) + ' 个', [(2 * n) + ' 个', n + ' 个', (n + 2) + ' 个'],
        'n 角锥有底面 n 个顶点 ＋ 顶端 1 个尖顶 ＝ ' + n + ' ＋ 1 ＝ ' + (n + 1) + ' 个顶点。', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, '一个「' + PRISM_NAMES[n] + '锥」共有多少条棱？',
        (2 * n) + ' 条', [(3 * n) + ' 条', (n + 1) + ' 条', (2 * n + 1) + ' 条'],
        'n 角锥有底边 n 条 ＋ 侧棱 n 条 ＝ 2 × ' + n + ' ＝ ' + (2 * n) + ' 条棱。', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, '一个「' + PRISM_NAMES[n] + '锥」共有多少个面？',
        (n + 1) + ' 个', [(n + 2) + ' 个', (2 * n) + ' 个', n + ' 个'],
        'n 角锥有 1 个底面 ＋ n 个三角形侧面 ＝ ' + n + ' ＋ 1 ＝ ' + (n + 1) + ' 个面。', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, '所有直立角柱的「侧面」都是甚么形状？',
        '长方形（或正方形）', ['三角形', '梯形', '圆形'],
        '直立角柱的所有侧面都是长方形（特殊情况为正方形），而所有角锥的侧面都是三角形。', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, '所有角锥的「侧面」都是甚么形状？',
        '三角形', ['长方形', '平行四边形', '五边形'],
        '角锥的侧面全部汇聚于一个尖顶，故每个侧面必为三角形。', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, '一个角柱共有 ' + (n + 2) + ' 个面，它是一个甚么角柱？',
        PRISM_NAMES[n] + '柱', [PRISM_NAMES[Math.min(10, n + 1)] + '柱', PRISM_NAMES[n - 1] + '柱', PRISM_NAMES[n] + '锥'],
        '角柱面数 ＝ n ＋ 2，故底面边数 n ＝ ' + (n + 2) + ' － 2 ＝ ' + n + '，是' + PRISM_NAMES[n] + '柱。', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, '一个角锥共有 ' + (2 * n) + ' 条棱，它是一个甚么角锥？',
        PRISM_NAMES[n] + '锥', [PRISM_NAMES[Math.min(10, n + 1)] + '锥', PRISM_NAMES[Math.max(3, n - 1)] + '锥', PRISM_NAMES[n] + '柱'],
        '角锥棱数 ＝ 2n，故底面边数 n ＝ ' + (2 * n) + ' ÷ 2 ＝ ' + n + '，是' + PRISM_NAMES[n] + '锥。', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, '一个角柱共有 ' + (3 * n) + ' 条棱，这个角柱的底面是甚么多边形？',
        n + ' 边形', [(n + 2) + ' 边形', (n - 1) + ' 边形', (2 * n) + ' 边形'],
        '角柱棱数 ＝ 3n，底面边数 ＝ ' + (3 * n) + ' ÷ 3 ＝ ' + n + '，即 ' + n + ' 边形。', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, '一个角柱共有 ' + (2 * n) + ' 个顶点，它共有多少个面？',
        (n + 2) + ' 个', [(n + 1) + ' 个', (2 * n) + ' 个', (3 * n) + ' 个'],
        '顶点 ＝ 2n → n ＝ ' + n + '；面数 ＝ n ＋ 2 ＝ ' + (n + 2) + ' 个。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, '下列哪一种立体图形的「所有面（连底面）」都是三角形？',
        '三角锥', ['三角柱', '四角锥', '四角柱'],
        '三角锥的底面和 3 个侧面全是三角形（共 4 个三角形面）；四角锥的底面是四边形，三角柱的侧面是长方形。',
        { mode: 'mc', trap: '混淆三角柱与三角锥的面形状' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, '下列哪一个数目「不可能」是任何角柱的总棱数？',
        bad + ' 条', ['12 条', '15 条', '18 条'],
        '任何 n 角柱的总棱数都是 3n，必定是 3 的倍数，而 ' + bad + ' 不能被 3 整除！',
        { mode: 'mc', trap: '角柱棱数必为 3 的倍数' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, '一个立体图形有 ' + v + ' 个面和 ' + v + ' 个顶点（面数与顶点数相等）。这是一个甚么立体？',
        PRISM_NAMES[v - 1] + '锥', [PRISM_NAMES[v] + '锥', PRISM_NAMES[v - 2] + '柱', PRISM_NAMES[v - 1] + '柱'],
        '只有角锥的面数（n＋1）与顶点数（n＋1）相等！n ＝ ' + v + ' － 1 ＝ ' + (v - 1) + '，故为' + PRISM_NAMES[v - 1] + '锥。',
        { mode: 'mc', trap: '角锥面数等于顶点数（减 1 得底边）' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? '柱' : '锥');
      return H.mkQ(2, '手工课用胶泥球作顶点、竹签作棱，制作一个「' + name + '」框架，共需胶泥球和竹签合共多少件？',
        (balls + sticks) + ' 件', [sticks + ' 件', balls + ' 件', (balls + sticks + n) + ' 件'],
        name + '需胶泥球（顶点）' + balls + ' 粒 ＋ 竹签（棱）' + sticks + ' 枝 ＝ ' + (balls + sticks) + ' 件。',
        { mode: 'fill', trap: '问胶泥球与竹签合共总数' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, '一个角柱的棱数比它的顶点数多 ' + n + '，这个角柱共有多少个面？',
        (n + 2) + ' 个', [(n + 1) + ' 个', (2 * n) + ' 个', n + ' 个'],
        '角柱棱数 － 顶点数 ＝ 3n － 2n ＝ n，故 n ＝ ' + n + '（' + PRISM_NAMES[n] + '柱），面数 ＝ ' + n + ' ＋ 2 ＝ ' + (n + 2) + ' 个！',
        { mode: 'fill', trap: '由棱顶差反推底面边数再求面数' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, '一个' + PRISM_NAMES[n] + '柱与一个' + PRISM_NAMES[n] + '锥的「总棱数」相差多少条？',
        n + ' 条', [(n + 1) + ' 条', (2 * n) + ' 条', (n - 1) + ' 条'],
        PRISM_NAMES[n] + '柱有 ' + (3 * n) + ' 条棱，' + PRISM_NAMES[n] + '锥有 ' + (2 * n) + ' 条棱，相差 ' + (3 * n) + ' － ' + (2 * n) + ' ＝ ' + n + ' 条。',
        { mode: 'fill', trap: '混淆柱锥棱数公式' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '（列式应用题）一个角柱的顶点数、棱数和面数加起来共有 ' + tot + '。这个立体是几角柱？它共有多少条棱？',
        PRISM_NAMES[n] + '柱，' + (3 * n) + ' 条棱',
        [PRISM_NAMES[n + 1] + '柱，' + (3 * (n + 1)) + ' 条棱', PRISM_NAMES[n - 1] + '柱，' + (3 * (n - 1)) + ' 条棱', PRISM_NAMES[n] + '锥，' + (2 * n) + ' 条棱'],
        '角柱顶＋棱＋面 ＝ 2n ＋ 3n ＋ (n ＋ 2) ＝ 6n ＋ 2 ＝ ' + tot + ' → 6n ＝ ' + (tot - 2) + ' → n ＝ ' + n + '（' + PRISM_NAMES[n] + '柱），棱数 ＝ 3 × ' + n + ' ＝ ' + (3 * n) + ' 条。',
        { mode: 'word', trap: '利用 6n＋2 反推柱体' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '（列式应用题）把一个' + PRISM_NAMES[n] + '锥的底面，完全贴合在一个等底的' + PRISM_NAMES[n] + '柱的顶面上，组成一座小塔。这座小塔外露的表面共有多少个面？共有多少条棱？',
        faces + ' 个面，' + edges + ' 条棱',
        [(2 * n + 3) + ' 个面，' + (5 * n) + ' 条棱', (2 * n + 1) + ' 个面，' + (5 * n) + ' 条棱', (2 * n + 2) + ' 个面，' + edges + ' 条棱'],
        '贴合后 2 个重合面隐藏：面数 ＝ (' + (n + 2) + ' ＋ ' + (n + 1) + ') － 2 ＝ ' + faces + ' 个；重合的 ' + n + ' 条底棱只计一次：棱数 ＝ ' + (3 * n) + ' ＋ ' + (2 * n) + ' － ' + n + ' ＝ ' + edges + ' 条。',
        { mode: 'word', trap: '立体贴合须减去隐藏面与重合棱' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['北方', '东北方', '东方', '东南方', '南方', '西南方', '西方', '西北方'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + '原本面向「' + DIRS8[start] + '」，顺时针转了 90° 后，现在面向哪一个方向？',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        '八方向相邻每格为 45°，顺时针转 90° 即转 2 格：' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + '原本面向「' + DIRS8[start] + '」，逆时针转了 90° 后，现在面向哪一个方向？',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        '逆时针转 90° 即逆转 2 格：' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + '原本面向「' + DIRS8[start] + '」，顺时针转了 45° 后，现在面向哪一个方向？',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        '每转 45° 等于转 1 格，由' + DIRS8[start] + '顺时针转 1 格是' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + '原本面向「' + DIRS8[start] + '」，逆时针转了 45° 后，现在面向哪一个方向？',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '逆时针转 45° 即逆转 1 格：' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + '原本面向「' + DIRS8[start] + '」，顺时针转了 135° 后，现在面向哪一个方向？',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° ＝ 3 格，由' + DIRS8[start] + '顺时针数 3 格到达' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + '原本面向「' + DIRS8[start] + '」，逆时针转了 135° 后，现在面向哪一个方向？',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° 等于 3 格，由' + DIRS8[start] + '逆时针数 3 格到达' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, '指南针指针原本指向「' + DIRS8[start] + '」，旋转 180°（半圈）后会指向哪一个方向？',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        '转 180° 即转 4 格，刚好指向正相反的' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, '与「' + DIRS8[start] + '」完全相反的方向是哪一个？',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        '东对西、南对北，故' + DIRS8[start] + '的相反方向是' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + '面向「' + DIRS8[start] + '」，顺时针转了 3 个直角（270°）后，现在面向哪一个方向？',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        '顺时针转 270°（6 格）等同逆时针转 90°（2 格），结果面向' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, '由「' + DIRS8[start] + '」顺时针转到「' + DIRS8[end] + '」，一共转了多少度？',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        '由' + DIRS8[start] + '顺时针数到' + DIRS8[end] + '共经过 ' + steps + ' 格：' + steps + ' × 45° ＝ ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + '面向「' + DIRS8[start] + '」站立，听到「向' + (right ? '右' : '左') + '转」口令（转 90°）后，现在面向哪一方？',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        '向右转 ＝ 顺时针转 90°；向左转 ＝ 逆时针转 90°，故转向' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, '机械人原本面向「' + DIRS8[start] + '」，顺时针旋转 225° 后，现在面向哪一个方向？',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° ＝ 5 格，由' + DIRS8[start] + '顺时针数 5 格到达' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, '地图上，' + pl[0] + '在' + pl[1] + '的「' + DIRS8[d] + '」。那么，' + pl[1] + '在' + pl[0] + '的哪一个方向？',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        '观测中心由「' + pl[1] + '」换成「' + pl[0] + '」，方向必定完全相反：' + DIRS8[d] + '的相反是' + DIRS8[opp] + '！',
        { mode: 'mc', trap: '参考点对调方向须取相反' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + '顺时针转了 ' + deg + '° 后，现在面向「' + DIRS8[end] + '」。请问他「原来」面向哪一个方向？',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        '求原来方向须「反方向倒转」：由' + DIRS8[end] + '逆时针转 ' + deg + '°（' + steps + ' 格），回到' + DIRS8[orig] + '。',
        { mode: 'mc', trap: '倒推原方向误顺向再转' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + '原本面向「' + DIRS8[start] + '」，先顺时针转 ' + (s1 * 45) + '°，再逆时针转 ' + (s2 * 45) + '°。最后他面向哪一个方向？',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        '净转向 ＝ 顺时针 ' + (s1 * 45) + '° － ' + (s2 * 45) + '° ＝ 顺时针 ' + ((s1 - s2) * 45) + '°（' + (s1 - s2) + ' 格），到达' + DIRS8[end] + '。',
        { mode: 'mc', trap: '顺逆抵消误作相加' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['右方', '南方', '北方', '西方', '东方'],
        ['下方', '西方', '东方', '南方', '北方']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === '右方'
        ? '在一张特别方向标地图上，「北方」指向纸面的【右方】。那么纸面的【下方】代表哪一个方向？'
        : '在一张特别方向标地图上，「北方」指向纸面的【下方】。那么纸面的【右方】代表哪一个方向？';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        '按「北→东→南→西」顺时针排列推算：若北方在右，则东方在下、南方在左…等等！小心核对！',
        { mode: 'mc', trap: '非标准上北地图方向推算' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, '风向标原本指向「' + DIRS8[start] + '」，逆时针转了 ' + deg + '° 后，指向哪一个方向？',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '逆时针转 ' + deg + '°（' + steps + ' 格）＝ 顺时针转 ' + (360 - deg) + '°（' + (8 - steps) + ' 格），指向' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: '大角度逆时针转向' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, '要由「' + DIRS8[start] + '」转至「' + DIRS8[end] + '」，转动「最少」度数的方法是怎样？',
        '逆时针转 ' + deg + '°', ['顺时针转 ' + deg + '°', '顺时针转 ' + (360 - deg) + '°', '逆时针转 ' + (360 - deg) + '°'],
        '由' + DIRS8[start] + '逆时针只需 ' + Math.abs(steps) + ' 格（' + deg + '°），比顺时针 ' + (360 - deg) + '° 更少！',
        { mode: 'mc', trap: '须选最小角而非顺时针大角' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '（应用题）小明由' + pl[0] + '出发，先向「' + DIRS8[d1] + '」走到' + pl[1] + '，再向「' + DIRS8[d2] + '」走到' + pl[2] + '。若他沿原路从' + pl[2] + '返回' + pl[0] + '，应先向哪一方走到' + pl[1] + '，再向哪一方回到' + pl[0] + '？',
        '先向' + DIRS8[r2] + '，再向' + DIRS8[r1],
        ['先向' + DIRS8[r1] + '，再向' + DIRS8[r2], '先向' + DIRS8[d2] + '，再向' + DIRS8[d1], '先向' + DIRS8[d1] + '，再向' + DIRS8[d2]],
        '原路折返不但「每段方向要取相反」，而且「先后次序也要倒转」：' + pl[2] + '→' + pl[1] + '（' + DIRS8[r2] + '），再 ' + pl[1] + '→' + pl[0] + '（' + DIRS8[r1] + '）。',
        { mode: 'mc', trap: '回程路线方向相反且次序倒转' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['向北走 2 格，再向东走 2 格', '东北方', '西北方', '东南方', '西南方'],
        ['向南走 3 格，再向西走 3 格', '西南方', '东南方', '西北方', '东北方'],
        ['向北走 2 格，再向西走 2 格', '西北方', '东北方', '西南方', '东南方'],
        ['向南走 2 格，再向东走 2 格', '东南方', '西南方', '东北方', '西北方']
      ]);
      return H.mkQ(3, '（应用题）在方格纸上，' + name + '从起点 O 出发，先' + pack[0] + '到达终点 P。请问终点 P 在起点 O 的哪一个方向？（请写出起点 O 望向终点 P 的方向）',
        pack[1], [pack[2], pack[3], pack[4]],
        '向北/南与向东/西走的格数相等，故合成 45° 对角方向：终点 P 在起点 O 的' + pack[1] + '。',
        { mode: 'mc', trap: '区分「P 在 O 的方向」与「O 在 P 的方向」' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['右方', '下方', '东方', '南方', '西方', '北方'],
      ['右方', '左方', '南方', '东方', '西方', '北方'],
      ['下方', '右方', '西方', '东方', '南方', '北方'],
      ['左方', '上方', '东方', '西方', '南方', '北方']
    ]);
    return H.mkQ(2, '在一张旋转过的地图上，方向标显示「北方」指向纸面的【' + pack[0] + '】。按照「北→东→南→西」顺时针排列，纸面的【' + pack[1] + '】代表哪一个方向？',
      pack[2], [pack[3], pack[4], pack[5]],
      '把指南针顺时针配对（北→东→南→西）：当北方指向' + pack[0] + '时，' + pack[1] + '必为' + pack[2] + '！',
      { mode: 'mc', trap: '非标准上北地图顺时针配对' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['合唱团', '篮球队', '编程班', '绘画班', '田径队', '游泳队'], 3);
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
    var svg = H.SVG5.compBar(cats, '男生', v1, '女生', v2, 50, 10, '人数');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, '根据附图的复式条形图，参加「' + d.cats[idx] + '」的男生有多少人？',
        d.v1[idx] + ' 人', [d.v2[idx] + ' 人', (d.v1[idx] + d.v2[idx]) + ' 人', (d.v1[idx] + 5) + ' 人'],
        '看图例蓝色棒代表男生，' + d.cats[idx] + '蓝色棒高度对准 ' + d.v1[idx] + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, '根据附图的复式条形图，参加「' + d.cats[idx] + '」的女生有多少人？',
        d.v2[idx] + ' 人', [d.v1[idx] + ' 人', (d.v1[idx] + d.v2[idx]) + ' 人', (d.v2[idx] + 5) + ' 人'],
        '看图例红色棒代表女生，' + d.cats[idx] + '红色棒高度对准 ' + d.v2[idx] + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, '根据附图的复式条形图，参加「' + d.cats[idx] + '」的男女生合共有多少人？',
        sum + ' 人', [Math.abs(d.v1[idx] - d.v2[idx]) + ' 人', d.v1[idx] + ' 人', (sum + 10) + ' 人'],
        d.cats[idx] + '合共 ＝ ' + d.v1[idx] + ' ＋ ' + d.v2[idx] + ' ＝ ' + sum + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, '根据附图的复式条形图，「' + d.cats[idx] + '」的男生和女生人数相差多少人？',
        diff + ' 人', [(d.v1[idx] + d.v2[idx]) + ' 人', (diff + 5) + ' 人', Math.max(d.v1[idx], d.v2[idx]) + ' 人'],
        '相差 ＝ ' + Math.max(d.v1[idx], d.v2[idx]) + ' － ' + Math.min(d.v1[idx], d.v2[idx]) + ' ＝ ' + diff + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, '根据附图，三个兴趣班的【男生】合共有多少人？',
        s1 + ' 人', [s2 + ' 人', (s1 + s2) + ' 人', (s1 + 10) + ' 人'],
        '三个班男生总和 ＝ ' + d.v1[0] + ' ＋ ' + d.v1[1] + ' ＋ ' + d.v1[2] + ' ＝ ' + s1 + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, '根据附图，三个兴趣班的【女生】合共有多少人？',
        s2 + ' 人', [s1 + ' 人', (s1 + s2) + ' 人', (s2 + 10) + ' 人'],
        '三个班女生总和 ＝ ' + d.v2[0] + ' ＋ ' + d.v2[1] + ' ＋ ' + d.v2[2] + ' ＝ ' + s2 + ' 人。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['星期一', '星期二', '星期三'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, '观察附图的复式条形图，纵轴每「1 大格」代表多少本借阅量？',
        step + ' 本', [(step * 2) + ' 本', (step / 2) + ' 本', (step * 5) + ' 本'],
        '看纵轴相邻刻度由 0 跳到 ' + step + '，故每大格代表 ' + step + ' 本。',
        { mode: 'fill', svg: H.SVG5.compBar(cats, '中文书', v1, '英文书', v2, step * 5, step, '本数') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, '根据附图，哪一个兴趣班的【男生】人数最多？',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], '三个一样多'],
        '比较三支蓝色棒，最高的是 ' + cats[bestIdx] + '（45 人）。',
        { mode: 'mc', svg: H.SVG5.compBar(cats, '男生', vals, '女生', v2, 50, 10, '人数') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, '根据附图，哪一个兴趣班的【总人数】最多？',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], '三个一样多'],
        c2[bestIdx] + '共有 ' + a2[bestIdx] + ' ＋ ' + b2[bestIdx] + ' ＝ 75 人，为三组最多。',
        { mode: 'mc', svg: H.SVG5.compBar(c2, '男生', a2, '女生', b2, 50, 10, '人数') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, '根据附图，' + cats[0] + '的男生比' + cats[1] + '的男生多多少人？',
        '20 人', ['15 人', '10 人', '70 人'],
        cats[0] + '男生 45 人 － ' + cats[1] + '男生 25 人 ＝ 20 人。',
        { mode: 'fill', svg: H.SVG5.compBar(cats, '男生', v1, '女生', v2, 50, 10, '人数') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, '根据附图，三个兴趣班的男生和女生【合共】有多少人次参加？',
        tot + ' 人次', [s1 + ' 人次', (tot - s1) + ' 人次', (tot + 10) + ' 人次'],
        '男生共 ' + s1 + ' ＋ 女生共 ' + (tot - s1) + ' ＝ ' + tot + ' 人次。',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, '在统计学中，使用「复式条形图」（并排双棒）比单一条形图有甚么主要好处？',
        '能同时并排比较同一类别内两组相关数据的差异',
        ['能显示一天内气温的连续变化趋势', '能精确显示各部分占总数的圆心角', '可以不需要画出纵轴刻度'],
        '复式条形图适合并排比较两组数据（例如男与女、上学期与下学期）；连续变化用折线图，占比用扇形图。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, '根据附图，哪一个兴趣班的【男女生人数相差最多】？',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], '三组差距相同'],
        c2[bestIdx] + '男生 45 人、女生 20 人，相差 25 人，为三组最大差距（不可只看最高棒！）。',
        { mode: 'mc', svg: H.SVG5.compBar(c2, '男生', a2, '女生', b2, 50, 10, '人数'), trap: '相差最多易误选总数最多' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, '根据附图，哪一个兴趣班的男女生人数【最接近】？',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], '没有分别'],
        c2[bestIdx] + '男女只差 35 － 30 ＝ 5 人，两棒高度最接近。',
        { mode: 'mc', svg: H.SVG5.compBar(c2, '男生', a2, '女生', b2, 50, 10, '人数'), trap: '最接近即高度差最小' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['4A 班', '4B 班', '4C 班'], ['5A 班', '5B 班', '5C 班'], ['甲组', '乙组', '丙组']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, '根据附图，三组的【男生总人数】比【女生总人数】多多少人？',
        diff + ' 人', [(diff - 5) + ' 人', (diff + 10) + ' 人', (s1 + s2) + ' 人'],
        '男生共 ' + v1.join('＋') + ' ＝ ' + s1 + ' 人；女生共 ' + v2.join('＋') + ' ＝ ' + s2 + ' 人；多 ' + s1 + ' － ' + s2 + ' ＝ ' + diff + ' 人。',
        { mode: 'fill', svg: H.SVG5.compBar(grp, '男生', v1, '女生', v2, 50, 10, '人数'), trap: '全图总和对比易只减一组' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['苹果', '橙', '雪梨'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['苹果', '香芒', '西瓜'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['提子', '橙', '士多啤梨'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, '附图是水果店上下午销量复式条形图。全日「' + set[0][idx] + '」的总销量占三种水果全日总销量的几分之几？（约分至最简）',
        set[4], set[5],
        '全日' + set[0][idx] + ' ＝ ' + set[1][idx] + '＋' + set[2][idx] + ' ＝ ' + sumItem + ' 个；总数 ＝ ' + tot + ' 个；占 ' + sumItem + '/' + tot + ' ＝ ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], '上午', set[1], '下午', set[2], 40, 10, '个数'), trap: '忘记加总上下午两段再约简' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['1 月', '2 月', '3 月'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, '附图是文具店 1 至 3 月笔记簿（每本 ' + p1 + ' 元）和文件夹（每个 ' + p2 + ' 元）销量。' + cats[mIdx] + '份两款文具共收得多少元？',
        rev + ' 元', [((v1[mIdx] + v2[mIdx]) * p1) + ' 元', ((v1[mIdx] + v2[mIdx]) * p2) + ' 元', (rev + 50) + ' 元'],
        cats[mIdx] + '笔记簿 ' + v1[mIdx] + ' 本 × ' + p1 + ' 元 ＝ ' + (v1[mIdx] * p1) + ' 元；文件夹 ' + v2[mIdx] + ' 个 × ' + p2 + ' 元 ＝ ' + (v2[mIdx] * p2) + ' 元；共 ' + rev + ' 元（留心单价不同！）。',
        { mode: 'fill', svg: H.SVG5.compBar(cats, '笔记簿', v1, '文件夹', v2, 40, 10, '数量'), trap: '两棒单价不同不可先相加再乘' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['数学组', '科学组', '艺术组', '音乐组', '戏剧组'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, '根据附图，有几多个组别的【女生人数比男生多】？这些组别的女生合共有多少人？',
        '2 个组别，共 ' + sumF + ' 人', ['1 个组别，共 ' + c + ' 人', '2 个组别，共 ' + (a + b + c) + ' 人', '3 个组别，共 ' + (a + b + c) + ' 人'],
        '女生多于男生的是' + cats[1] + '（' + b + '＞' + v1[1] + '）和' + cats[2] + '（' + c + '＞' + v1[2] + '），共 2 组；女生合共 ' + b + ' ＋ ' + c + ' ＝ ' + sumF + ' 人。',
        { mode: 'mc', svg: H.SVG5.compBar(cats, '男生', v1, '女生', v2, 50, 10, '人数'), trap: '条件筛选后只加符合组别' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['第一季', '第二季', '第三季'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '（列式应用题）附图是甲、乙两间分店首三季的自行车销量。乙店平均每季的销量比甲店平均每季多多少辆？',
        dAvg + ' 辆', [(dAvg * 3) + ' 辆', (dAvg * 2) + ' 辆', (baseA + dAvg) + ' 辆'],
        '甲店总销量 ＝ ' + v1.join('＋') + ' ＝ ' + s1 + ' 辆，平均 ' + baseA + ' 辆；乙店总销量 ＝ ' + v2.join('＋') + ' ＝ ' + s2 + ' 辆，平均 ' + (baseA + dAvg) + ' 辆；相差 ＝ ' + dAvg + ' 辆。',
        { mode: 'word', svg: H.SVG5.compBar(cats, '甲店', v1, '乙店', v2, 50, 10, '销量(辆)'), trap: '忘记除以季数 3 而误答总差 ' + (dAvg * 3) + ' 辆' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '（列式应用题）附图显示高年级三级参加运动日的男女生人数。学校预计连同小三级在内，全部男生共有 ' + target + ' 人参加，请问小三级有多少名男生参加？（留心不要错加女生人数！）',
        need + ' 名', [Math.abs(target - s2) + ' 名', (need + 10) + ' 名', (need + 5) + ' 名'],
        '高年级男生合共 ＝ ' + v1.join(' ＋ ') + ' ＝ ' + s1 + ' 名；小三男生 ＝ ' + target + ' － ' + s1 + ' ＝ ' + need + ' 名。',
        { mode: 'word', svg: H.SVG5.compBar(cats, '男生', v1, '女生', v2, 50, 10, '人数'), trap: '图表含干扰女生数据' });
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
  B["P5"] = B["P5"] || {};
  var ADDON = {"MATH-P5-01-LARGENUM":[[1,"用中文数字写出“600 741 000”：______","六亿零七十四万一千",[],"按四位分级：6｜0074｜1000 → 六亿、零七十四万、一千（末尾三个零不读）。 ｜ 评分要点：漏写“零”或多写末尾“零”均得 0 分。","fill","亿级与万级中间多零读法",null],[1,"用阿拉伯数字写出“四亿零二万八千三百”：______","400 028 300（或 400028300）",[],"亿级 4、万级 0002、个级 8300，合写为 400 028 300。 ｜ 评分要点：漏补任何一个 0 得 0 分。","fill","中文数字转阿拉伯数字万级补三零",null],[1,"用阿拉伯数字写出“二千零六万七千零四”：______","20 067 004（或 20067004）",[],"万级 2006（二千零六万）、个级 7004（七千零四），写作 20 067 004。 ｜ 评分要点：答案正确给分。","fill","万级与个级同时中间有零",null],[1,"以下哪一个数的千万位数字是 4，而万位数字是 3？","45 039 000",["4 930 000","38 740 000","4 238 000"],"45 039 000 是八位数，千万位是 4、百万位 5、十万位 0、万位 3；A 与 D 只有七位数（最高百万位）。 ｜ 评分要点：选 C 给分。","mc","千万位与万位双重数位筛选",null],[1,"(a) 把 84 783 324 取近似值至百万位：______；(b) 把 217 763 取近似值至万位：______。","(a) 85 000 000；(b) 220 000",[],"(a) 看十万位 7 ≥ 5 进位，得 85 000 000；(b) 看千位 7 ≥ 5 进位，得 220 000。 ｜ 评分要点：每空 1 分；不可漏写后面的 0（或写作“8500 万”/“22 万”亦可）。","fill","多位数取近似值至万位与百万位",null],[1,"依规律填空（全对才给分）：388 000 → 389 000 → ______ → ______ → 392 000","390 000，391 000",[],"每次顺数加 1000，由 389 000 跨万进位至 390 000、391 000。 ｜ 评分要点：全对才给分。","fill","大数规律顺数每加1000",null],[1,"用中文数字写出“最小的七位奇数”：______","一百万零一",[],"最小的七位数是 1 000 000（偶数），加 1 得最小的七位奇数 1 000 001，读作“一百万零一”。 ｜ 评分要点：答一百万（偶数）得 0 分。","fill","写出最小七位奇数并读写",null],[2,"从以下 8 张数字卡“5、8、4、7、1、3、2、9”中选出 7 张，组成一个最大的七位奇数：______","9 875 431",[],"要使七位数最大，前六位尽可能取最大数字 9、8、7、5、4、3（舍弃偶数 2），把最小奇数 1 放个位，得 9 875 431（比舍弃 1 得到的 9 875 423 更大！）。 ｜ 评分要点：常见失分：习惯性弃掉最小数字 1 而写成 9 875 423（未发现弃掉偶数 2、把 1 放个位能让十位多 1 变成 3！），0 分。","fill","八张数卡只选七张组最大七位奇数",null],[2,"“9 999 997”最少要加上 ______，才能成为一个八位奇数。","4",[],"最小八位数是 10 000 000（偶数），最小八位奇数是 10 000 001；10 000 001 - 9 999 997 = 4。 ｜ 评分要点：极易漏看“奇数”而答 3（得 10 000 000 偶数），0 分！","fill","跨位进位成为八位“奇数”双重陷阱",null],[2,"细看六柱计数器（表示 235 904）：。这个数中，万位所表示的数值是千位所表示数值的 ______ 倍。","6",[],"万位的“3”表示 30 000，千位的“5”表示 5000；30 000 ÷ 5000 = 6 倍！ ｜ 评分要点：大量学生死背“相邻数位相差 10 倍”而误答 10，得 0 分！","fill","万位数值是千位数值的几倍(30000÷5000=6倍，非10倍!)",{"kind":"abacus_6col","columns":["十万","万","千","百","十","个"],"beads":[2,3,5,9,0,4]}],[2,"甲公司去年的支出是 635 694 元。当取近似值至“千位”时，甲公司和乙公司的支出完全一样。下列哪一个可能是乙公司的实际支出？","636 423 元",["635 204 元","636 647 元","634 780 元"],"甲公司 635 694 取近似值至千位是 636 000；逐项验算：A→635 000、B→637 000、C(636 423)→636 000、D→635 000。 ｜ 评分要点：选 C 给分。","mc","两公司取近似值至千位相同反推实际支出",null],[3,"把下列四个数由大至小排列（写出英文字母，全对才给分）：\nA. 二亿四千万零九   B. 最小的九位奇数   C. 231 500 000   D. 九千八百万","A > C > B > D",[],"化为阿拉伯数字比较：A = 240 000 009、B = 100 000 001、C = 231 500 000、D = 98 000 000；故 A > C > B > D。 ｜ 评分要点：全对才给分；常误把九千八百万（八位数）排在最小九位奇数之前。","fill","中文数字、阿拉伯数字与文字定义(最小九位奇数)混排、全对才给分",null],[2,"已知正整数 K 恰好只有 3 个因数，分别是 1、5 和 K，那么 K = ______。","25",[],"除了 1 和本身之外只有一个因数 5，表示 K = 5 × 5 = 25（其因数为 1、5、25 共 3 个）。 ｜ 评分要点：答案正确给分。","fill","重温因数推断：恰好只有3个因数必为质数的平方",null]],"MATH-P5-02-FRACADD":[[1,"3 又 7/9 + 5 又 1/4 + 1/2 = ?（答案须约至最简分数）","9 又 19/36",[],"通分至分母 36：3 又 28/36 + 5 又 9/36 + 18/36 = 8 又 55/36 = 9 又 19/36。 ｜ 评分要点：答案须化为最简带分数。","fill","异分母带分数连加通分与约简",null],[1,"7 - 2 又 5/7 - 1/6 = ?","4 又 5/42",[],"先合并两个减数：2 又 30/42 + 7/42 = 2 又 37/42；7 - 2 又 37/42 = 6 又 42/42 - 2 又 37/42 = 4 又 5/42。 ｜ 评分要点：答案正确给分。","fill","整数连减两个异分母分数",null],[1,"11 又 1/4 - 8 又 3/8 + 5 又 1/2 = ?","8 又 3/8",[],"通分至分母 8：11 又 2/8 - 8 又 3/8 + 5 又 4/8 = (11 - 8 + 5) + (2 - 3 + 4)/8 = 8 又 3/8。 ｜ 评分要点：答案正确给分。","fill","异分母带分数加减混合(进借位)",null],[1,"在 3 又 9/11、2 又 1/2 和 2 又 3/8 中，最小的分数是 ______。","2 又 3/8",[],"先比较整数部分，3 又 9/11 最大；再比较 1/2 (= 4/8) 与 3/8，3/8 较小，故 2 又 3/8 最小。 ｜ 评分要点：答案正确给分。","fill","比较三个带分数大小",null],[1,"哥哥参加全长 42 公里的马拉松，先跑了 15 又 5/6 公里到第一休息站，再跑了 7 又 3/4 公里到第二休息站，余下路程还有多少公里？","18 又 5/12 公里",[],"余下路程：42 - 15 又 5/6 - 7 又 3/4 = 42 - (15 又 10/12 + 7 又 9/12) = 42 - 23 又 7/12 = 18 又 5/12（公里）\n答：余下路程还有 18 又 5/12 公里。 ｜ 评分要点：算式、步骤、最简答案与答句齐全。","word","三段路程减法求余下公里",null]],"MATH-P5-03-FRACMUL":[[1,"6 又 2/9 × 1 又 3/8 = ?（答案须约至最简）","8 又 5/9",[],"化假分数：(56/9) × (11/8) = (7/9) × (11/1) = 77/9 = 8 又 5/9。 ｜ 评分要点：常见错误：误把整数乘整数、分数乘分数（写成 6×1 + 2/9×3/8），全题 0 分！","fill","带分数乘法化假分数交叉约简",null],[1,"5/12 × (3 - 1 又 1/5) = ?（答案须约至最简）","3/4",[],"括号内 3 - 1 又 1/5 = 1 又 4/5 = 9/5；5/12 × 9/5 = 9/12 = 3/4。 ｜ 评分要点：未约简（写 9/12）扣分。","fill","先算括号再算分数乘法",null],[2,"一套小说分为上、下两册。上册有 240 页，下册的页数是上册的 1 又 1/15 倍。这套小说两册“共有”多少页？","496 页",[],"两册共有：240 + 240 × 1 又 1/15 = 240 + 256 = 496（页）（或 240 × (1 + 1 又 1/15) = 496 页）\n答：两册共有 496 页。 ｜ 评分要点：只求出下册 256 页而忘记加上册 240 页，算式错全题 0 分。","word","下册是上册1又1/15倍求“两册共有”",null],[2,"纸包柠檬茶每包有 250 mL，瓶装柠檬茶的容量比纸包柠檬茶“多 9/10”（即多纸包容量的 9/10）。瓶装柠檬茶有 ______ mL。","475",[],"250 × (1 + 9/10) = 250 × (19/10) = 475 mL（或 250 + 250 × 9/10 = 250 + 225 = 475 mL）。 ｜ 评分要点：不可误作 250 + 9/10 = 250 又 9/10 mL（漏乘基准量 250 mL）。","fill","分数“多9/10”是比例而非实数毫升",null],[3,"制作一个蝴蝶结需要丝带 1 又 1/6 米，妈妈有丝带 12 又 1/2 米，她想制作 10 个蝴蝶结。\n(a) 她有的丝带足够吗？（足够 / 不足够）：______；\n(b) 为什么？（用算式说明）：______。","(a) 足够；(b) 制作 10 个只需 1 又 1/6 × 10 = 11 又 2/3 米，小于 12 又 1/2 米（还余 5/6 米）",[],"所需丝带 = (7/6) × 10 = 70/6 = 11 又 2/3 米；因为 11 又 2/3 < 12 又 1/2，所以足够。 ｜ 评分要点：结论与算式理据必须完全一致才给满分。","fill","开放说理题：“足够吗？为什么？”",null],[1,"小狗每天吃狗粮 1/6 公斤，它一星期共吃狗粮多少公斤？（答案化为带分数）","1 又 1/6 公斤",[],"一星期有 7 天。\n共吃狗粮：1/6 × 7 = 7/6 = 1 又 1/6（公斤）\n答：它一星期共吃狗粮 1 又 1/6 公斤。 ｜ 评分要点：须化带分数 1 又 1/6（不留假分数 7/6）。","word","分数乘法连一星期(7天)",null],[1,"一袋红米重 2 公斤，一袋白米的重量是红米的 4 又 1/2 倍。陈先生一家上星期吃了 1/6 袋白米，即吃了白米 ______ 公斤。","1 又 1/2（或 1.5）",[],"一袋白米重 2 × 4 又 1/2 = 9 公斤；吃了 9 × 1/6 = 9/6 = 1 又 1/2 公斤。 ｜ 评分要点：未约简扣分。","fill","两步分数乘法(先求白米重量再乘吃去份数)",null]],"MATH-P5-04-FRACDIV":[[1,"9/10 ÷ 6 = ?（答案须约至最简）","3/20",[],"9/10 × 1/6 = (3/10) × (1/2) = 3/20。 ｜ 评分要点：未约至最简（写 9/60）扣分。","fill","分数除以整数化乘倒数约简",null],[1,"24 ÷ 3 又 3/13 = ?（答案须约至最简）","7 又 3/7",[],"3 又 3/13 = 42/13；24 × (13/42) = (4 × 13) / 7 = 52/7 = 7 又 3/7。 ｜ 评分要点：答案须化带分数约至最简。","fill","整数除以带分数化假分数倒数",null],[1,"3/4 × 2 又 2/5 ÷ 6/7 = ?（答案须约至最简）","2 又 1/10",[],"(3/4) × (12/5) × (7/6) = (3 × 12 × 7) / (4 × 5 × 6) = 21/10 = 2 又 1/10。 ｜ 评分要点：答案正确且最简给分。","fill","分数乘除混合(只颠倒除数)",null],[1,"12 ÷ 1 又 1/5 ÷ 2 又 2/3 = ?（答案须约至最简）","3 又 3/4",[],"12 × (5/6) × (3/8) = 10 × (3/8) = 30/8 = 15/4 = 3 又 3/4。 ｜ 评分要点：学生常忘记将第二个除数也取倒数。","fill","分数连除全部除数倒数相乘",null],[1,"2 又 1/12 × 4/5 + 3 又 2/3 ÷ 2 又 4/9 = ?（答案须约至最简）","3 又 1/6",[],"左半：(25/12) × (4/5) = 5/3 = 1 又 2/3；右半：(11/3) × (9/22) = 3/2 = 1 又 1/2；合计 1 又 4/6 + 1 又 3/6 = 3 又 1/6。 ｜ 评分要点：答案须约至最简带分数。","fill","分数乘除并存先乘除后加",null],[1,"以下哪一道算式最适合用来估计“5 又 7/10 ÷ 2 又 3/4”的值？","6 ÷ 3",["5 ÷ 2","5 ÷ 3","6 ÷ 2"],"5 又 7/10 接近 6（7/10 > 1/2）；2 又 3/4 接近 3（3/4 > 1/2）；故最适合用 6 ÷ 3 估计。 ｜ 评分要点：选 D 给分。","mc","分数除法四舍五入至整数估算",null],[1,"多少个“5/7”相加后的总和是 8 又 4/7？","12",["4","8","10"],"8 又 4/7 = 60/7；(60/7) ÷ (5/7) = 60 ÷ 5 = 12 个。 ｜ 评分要点：选 D 给分。","mc","连加转除法：多少个5/7相加得8又4/7",null],[1,"一箱草莓重 10 又 1/2 公斤，店员把其中的 1/2 箱平均分成 3 份，每份重多少公斤？（答案须约至最简）","1 又 3/4 公斤",[],"每份重：10 又 1/2 × 1/2 ÷ 3 = (21/2) × (1/2) × (1/3) = 7/4 = 1 又 3/4（公斤）\n答：每份重 1 又 3/4 公斤。 ｜ 评分要点：算式、步骤、最简答案及答句齐全。","word","平均分配分数除法",null],[2,"如果 6/11 ÷ □ = 1/33，那么 □ = ______。","18",[],"除数 = 被除数 ÷ 商 = (6/11) ÷ (1/33) = (6/11) × 33 = 6 × 3 = 18。 ｜ 评分要点：常见错误误算 (6/11) × (1/33) 得 0 分。","fill","求分数除式中的未知除数",null],[2,"杂货店内有 3 箱同样重的米粉，共重 14 又 2/5 公斤。如果每包米粉重 2/5 公斤，“一箱”米粉共有多少包？","12 包",[],"一箱米粉共有：14 又 2/5 ÷ 3 ÷ 2/5 = (72/5) × (1/3) × (5/2) = 12（包）\n答：一箱米粉共有 12 包。 ｜ 评分要点：常见失分为漏除以 3，直接求了 3 箱总包数 36 包（算式错全题 0 分！）。","word","3箱总重求“1箱”有多少包双步除法",null],[2,"服务员把 3 又 4/5 升酱油倒进容量各是 3/8 升的瓶子里，“最多”可注满瓶子多少个？","10 个",["9 个","11 个","12 个"],"(3 又 4/5) ÷ (3/8) = (19/5) × (8/3) = 152/15 = 10 又 2/15（个）；余下不足一瓶，故最多可注满 10 个。 ｜ 评分要点：选 B 给分。","mc","分数除法去尾法(最多可注满几瓶)",null],[2,"一个水族箱的容量是 30 升，每个水桶最多盛水 8 又 1/2 升。现用水桶盛水去注满空的水族箱，“最少”需要盛水多少桶？","4 桶",[],"30 ÷ 8 又 1/2 = 30 × (2/17) = 60/17 = 3 又 9/17（桶）\n3 桶未能注满，最少需要盛水 4 桶。\n答：最少需要盛水 4 桶。 ｜ 评分要点：只写 3 又 9/17 桶或 3 桶扣答案分。","word","分数除法进一法(最少要装水桶多少个)",null],[3,"妈妈把 2 又 1/2 升豆浆倒入容量各是 4/5 升的瓶子中：\n(a) 最多可倒满 ______ 瓶；\n(b) 倒满后还余豆浆 ______ 升；\n(c) 如果妈妈想“多倒满一瓶”，最少要再添加豆浆 ______ 升。","(a) 3；(b) 1/10；(c) 7/10",[],"(a) (5/2) ÷ (4/5) = 25/8 = 3 又 1/8 瓶，最多倒满 3 瓶；\n(b) 余下豆浆 = 2 又 1/2 - 3 × (4/5) = 5/2 - 12/5 = 1/10 升（注：不是 1/8 升！1/8 是“1/8 瓶”）；\n(c) 还欠 4/5 - 1/10 = 8/10 - 1/10 = 7/10 升。 ｜ 评分要点：(b) 学生最常错答 1/8 升（混淆“余下几分之几瓶”与“余下几分之几升”），0 分！","fill","高频压轴题：分数除法余数实量与“再添加多少满一瓶”",null],[3,"明轩用了 1 又 3/4 小时做家庭作业，若他在 `4:00 p.m.` 开始做家庭作业，他会在 ______ 完成。（用“24 小时计时法”作答）","17:45",[],"1 又 3/4 小时 = 1 小时 45 分钟；4:00 p.m. = 16:00；16:00 + 1 小时 45 分 = 17:45。 ｜ 评分要点：未转 24 小时制（写 5:45 p.m.）得 0 分；误当 3/4 小时为 34 分钟或 75 分钟均 0 分。","fill","分数小时化分钟＋12小时制转24小时计时法",null],[1,"用最简分数表示商：(a) 4 ÷ 12 = ______；(b) 16 ÷ 14 = ______（化最简带分数）。","(a) 1/3；(b) 1 又 1/7",[],"(a) 4/12 = 1/3；(b) 16/14 = 8/7 = 1 又 1/7。 ｜ 评分要点：未约至最简扣分。","fill","两整数相除用最简分数表示",null],[1,"五甲班有男生 14 人，女生 16 人。\n(a) 女生人数是男生人数的 ______ 倍（最简带分数）；\n(b) 男生占全班人数的 ______（最简分数）。","(a) 1 又 1/7；(b) 7/15",[],"(a) 16 ÷ 14 = 1 又 1/7 倍；(b) 全班 14 + 16 = 30 人，男生占 14/30 = 7/15。 ｜ 评分要点：每空 1 分；未约至最简扣分。","fill","求男生占全班几分之几(先求全班总人数并约简)",null],[2,"妈妈把 2 又 5/8 公斤的橡皮糖平均分成 7 份，弟弟拿了其中一份后吃去了“半份”。弟弟吃去橡皮糖 ______ 公斤。（约至最简）","3/16",[],"每份重：2 又 5/8 ÷ 7 = (21/8) × (1/7) = 3/8 公斤；半份 = (3/8) × (1/2) = 3/16 公斤。 ｜ 评分要点：漏计“半份”（只写 3/8）得 0 分。","fill","分数除法两步：平均分7份再吃“半份”",null],[2,"爸爸汽车的油箱有汽油 33 又 1/2 升，每天驾车来回公司需用汽油 3 又 3/10 升。油箱里的汽油最多可供爸爸来回公司 ______ 次。","10",[],"(33 又 1/2) ÷ (3 又 3/10) = (67/2) × (10/33) = 335/33 = 10 又 5/33（次）；余下汽油不够再来回一次，故最多 10 次。 ｜ 评分要点：答案正确给分。","fill","来回用油量除法去尾法(可供来回多少次)",null]],"MATH-P5-07-DECMUL":[[1,"1.06 × 3.2 = ?","3.392",[],"106 × 32 = 3392；两数共有 2 + 1 = 3 位小数，点出小数点得 3.392。 ｜ 评分要点：答案正确给分。","fill","两位小数乘一位小数小数点定位",null],[1,"0.02 × 0.05 = ?","0.001",[],"2 × 5 = 10；两数共有 2 + 2 = 4 位小数，先写成 0.0010，再去掉末尾的 0 得 0.001。 ｜ 评分要点：最易写成 0.01 或 0.0001（0 分）。","fill","小数乘法前端补零兼末尾去零",null],[1,"24.8 × 25 = ?","620",[],"把 24.8 拆成 6.2 × 4；6.2 × (4 × 25) = 6.2 × 100 = 620。 ｜ 评分要点：答案须去掉末尾 .0 写成整数 620。","fill","小数乘25拆4凑百巧算",null],[1,"8.3 × 0.14 = ?（答案取近似值至十分位）","1.2",[],"8.3 × 0.14 = 1.162；取至十分位看百分位 6 ≥ 5 进位，得 1.2。 ｜ 评分要点：漏取近似值写 1.162 扣分。","fill","小数乘法取近似值至十分位",null],[1,"估计“21.49 × 9.9”的数值，下列哪一个算式最适合？","21 × 10",["21 × 9","22 × 9","22 × 10"],"21.49 十分位是 4 舍去约 21；9.9 十分位是 9 进位约 10；故最适合用 21 × 10 估算。 ｜ 评分要点：选 B 给分。","mc","小数乘法估算",null],[1,"手工室原有 5 卷丝带，每卷长 4.83 米，用去 13.45 米后，还余丝带多少米？","10.7 米",["1.7 米","17.7 米","24.15 米"],"4.83 × 5 - 13.45 = 24.15 - 13.45 = 10.7 米。 ｜ 评分要点：选 B 给分。","mc","小数乘减应用",null],[2,"海味店把鱿鱼丝每 0.6 公斤装成一包出售，每公斤鱿鱼丝售 32.4 元。妈妈买了 7 包鱿鱼丝，共须付多少元？（答案取近似值至十分位）","136.1 元",[],"共须付：32.4 × 0.6 × 7 = 19.44 × 7 = 136.08（元）≈ 136.1（元）\n答：共须付约 136.1 元。 ｜ 评分要点：算式正确，最后结果须取至十分位（136.1 元）。","word","小数连乘求总价再取至十分位",null],[1,"1.25 × 9 = ?","11.25",[],"125 × 9 = 1125，点出两位小数得 11.25（或 1.25 × 8 + 1.25 = 10 + 1.25 = 11.25）。 ｜ 评分要点：答案正确给分。","fill","三位小数乘一位整数",null]],"MATH-P5-06-DECSHIFT":[[1,"下列哪一道算式的值与“0.54 × 5.3”相同？","5.4 × 0.53",["5.4 × 5.3","54 × 5.3","54 × 0.0053"],"0.54 × 5.3 共有 2 + 1 = 3 位小数；C 项 5.4 × 0.53 亦有 1 + 2 = 3 位小数且有效数字相同，积不变。 ｜ 评分要点：选 C 给分。","mc","积的小数位数移动不变规律",null]],"MATH-P5-05-DEC3":[[1,"以下哪一个数最小？","8.523",["8.53","9","8.8"],"依次比较个位、十分位、百分位：8.523 < 8.53 < 8.8 < 9。 ｜ 评分要点：选 A 给分。","mc","小数大小比较(非位数越多越大)",null],[2,"哥哥的体重是 59.5997 kg，把他的体重取近似值至“百分位”，结果是多少？","59.60 kg",["59 kg","59.59 kg","59.6 kg"],"取至百分位看千分位 9 进位，百分位 9+1=10 再进十分位变 6，且须“保留百分位的 0”以标示精确度，写作 59.60 kg！ ｜ 评分要点：选 D 给分；选 C (59.6 kg) 属于经典失分陷阱（取近似值时不可省去指定数位上的 0）！","mc","小数取近似值至百分位“必须保留末尾0”要点！",null],[2,"在“42.573”这个数中，数字“5”和数字“3”所表示的数值相差 ______。","0.497",[],"“5”在十分位表示 0.5，“3”在千分位表示 0.003；相差 0.500 - 0.003 = 0.497。 ｜ 评分要点：答案正确给分；学生常错算 0.5 - 0.3 = 0.2 或 5 - 3 = 2。","fill","小数中两不同数位数值相差(补零减法)",null],[2,"一个水桶的容量是 2.3 升，里面已有 1.25 升水。把一瓶 1.8 升的水倒进水桶直至注满为止，这瓶水还余多少升？","0.75 升",[],"水桶尚欠水量：2.3 - 1.25 = 1.05（升）\n水瓶还余：1.8 - (2.3 - 1.25) = 1.8 - 1.05 = 0.75（升）\n答：这瓶水还余 0.75 升。 ｜ 评分要点：算式须用括号 1.8 - (2.3 - 1.25) 或分两步清楚交代。","word","注满水桶后求水瓶余水量(多余条件逻辑)",null],[3,"姐姐用数卡“6、8、4、2”和小数点拼出一个“最大的两位小数”，弟弟用同样四张数卡拼出一个“最小的两位小数”。两人拼出的数相差 ______。","61.56",[],"最大两位小数是 86.42，最小两位小数是 24.86；相差 86.42 - 24.86 = 61.56。 ｜ 评分要点：连续退位小数减法须核对百分位与十分位借位。","fill","4张数卡组最大与最小两位小数求差(最小十位不能为0!)",null],[1,"50 - 1.49 = ?","48.51",[],"50.00 - 1.49 = 48.51。 ｜ 评分要点：答案正确给分。","fill","整数减两位小数退位",null]],"MATH-P5-10-PARAAREA":[[2,"计算平行四边形的面积：。它的面积是 ______ cm²。","126",[],"平行四边形面积 = 底 × 对应高 = 14 × 9 = 126 cm²（斜边 11 cm 不是高，属干扰数据！）。 ｜ 评分要点：误乘斜边 14 × 11 = 154 得 0 分。","fill","平行四边形斜边多余信息干扰",{"kind":"parallelogram_area","baseCm":14,"heightCm":9,"slantCm":11}],[1,"平行四边形的面积是 702 平方米，高 26 米，斜边长 30 米 。它对应的底长 ______ 米。","27",[],"底 = 面积 ÷ 高 = 702 ÷ 26 = 27 米（斜边 30 米为干扰项）。 ｜ 评分要点：漏写或错写单位扣分。","fill","已知平行四边形面积与高反求底(含斜边干扰)",{"kind":"parallelogram_find_base","areaM2":702,"heightM":26,"slantM":30}],[1,"平行四边形的底长 20 cm，斜边长 25 cm，面积是 440 cm² 。它的高是多少 cm？","22 cm",["20 cm","25 cm","44 cm"],"高 = 面积 ÷ 底 = 440 ÷ 20 = 22 cm。 ｜ 评分要点：选 B 给分。","mc","已知平行四边形面积与底反求高",{"kind":"parallelogram_find_h","areaCm2":440,"baseCm":20,"slantCm":25}],[2,"一个平行四边形的相邻两条边分别长 15 cm 和 10 cm，已知 15 cm 边上的对应高是 8 cm，那么 10 cm 边上的对应高是 ______ cm。","12",[],"先求平行四边形面积 = 15 × 8 = 120 cm²；再用同一面积除以另一底边 10 cm：对应高 = 120 ÷ 10 = 12 cm。 ｜ 评分要点：答案正确给分；经典双底双高转换题！","fill","平行四边形“底与高分别对应”：利用同一面积求另一组高",null],[3,"一块长 25 m、宽 16 m 的长方形草地中间，修建了一条宽 3 m 的斜直平行四边形鹅卵石小路（贯穿上下两边，底长 3 m、垂直高 16 m）。余下草地的总面积是 ______ m²。","352",[],"小路面积 = 3 × 16 = 48 m²；把左右两块草地向左并拢，刚好拼成长 (25 - 3) = 22 m、宽 16 m 的长方形，面积 = 22 × 16 = 352 m²。 ｜ 评分要点：答案正确给分。","fill","高阶面积：长方形内剪平行四边形小路(等底等高不看斜宽)",null]],"MATH-P5-11-TRIAREA":[[1,"一个三角形的底是 16 cm，对应的高是 11 cm 。它的面积是 ______ cm²。","88",[],"三角形面积 = 底 × 高 ÷ 2 = 16 × 11 ÷ 2 = 88 cm²。 ｜ 评分要点：忘记除以 2 写 176 得 0 分。","fill","三角形面积忘记除以2",{"kind":"triangle_area_basic","baseCm":16,"heightCm":11}],[2,"细看钝角三角形：。这个三角形的面积是 ______ cm²。","300",[],"钝角三角形的底只计实线部分 25 cm（不可加上虚线延长的 20 cm！）。面积 = 25 × 24 ÷ 2 = 300 cm²。 ｜ 评分要点：若误把底当成 25 + 20 = 45 cm（得 540 cm²）全题 0 分！属于超级经典陷阱。","fill","钝角三角形外高虚线延伸长度不可计入底边！",{"kind":"obtuse_triangle_ext_height","baseCm":25,"extCm":20,"heightCm":24}],[1,"一个直角三角形的三条边分别长 6 cm、8 cm 和 10 cm。它的面积是 ______ cm²。","24",[],"直角三角形两条较短的直角边（6 cm 和 8 cm）互相垂直，即互为底和高；斜边 10 cm 不参与面积计算。面积 = 6 × 8 ÷ 2 = 24 cm²。 ｜ 评分要点：误用斜边 10 cm 计算得 0 分。","fill","直角三角形两直角边互为底和高(斜边干扰)",null],[1,"一个三角形的面积是 108 cm²，底长 18 cm，它的高是 ______ cm。","12",[],"高 = 面积 × 2 ÷ 底 = 108 × 2 ÷ 18 = 12 cm。 ｜ 评分要点：最常见失分为忘记乘 2（直接算 108 ÷ 18 = 6 cm），得 0 分！","fill","已知三角形面积与底反求高(须先乘2)",null],[1,"在两条平行线之间有两个三角形，它们的底都在同一条平行线上且长度同为 12 cm，两条平行线相距 7 cm。这两个三角形的面积相差 ______ cm²。","0",[],"平行线间处处等距，两三角形同底（12 cm）且等高（7 cm），面积皆为 42 cm²，故相差 0 cm²。 ｜ 评分要点：答案正确给分。","fill","同底等高三角形面积相等概念",null]],"MATH-P5-12-TRAPAREA":[[1,"一个梯形的上底是 12 米，下底是 18 米，高是 10 米 。这个梯形的面积是 ______ 平方米。","150",[],"梯形面积 = (12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 平方米。 ｜ 评分要点：答案正确给分。","fill","梯形面积公式(上底+下底)×高÷2",{"kind":"trapezium_area","topM":12,"bottomM":18,"heightM":10}],[1,"右图由上、下两个梯形沿中间 10 cm 的共用边拼合而成 ：上梯形上底 15 cm、下底 10 cm、高 6 cm；下梯形上底 10 cm、下底 20 cm、高 8 cm。整个图形的面积是 ______ cm²。","195",[],"上梯形 = (15+10)×6÷2 = 75 cm²；下梯形 = (10+20)×8÷2 = 120 cm²；总面积 = 75 + 120 = 195 cm²。 ｜ 评分要点：答案正确给分。","fill","双梯形上下拼合复合面积",{"kind":"double_trapezium_area","top1":15,"mid":10,"h1":6,"bot2":20,"h2":8}],[2,"右图是由两个大小完全相同的正方形并排拼成 。整个图形的周长是 48 cm，那么“一个”正方形的面积是多少 cm²？","64 cm²",["36 cm²","128 cm²","144 cm²"],"两个正方形并排外围共有 6 条边（不是 8 条！）；每条边长 = 48 ÷ 6 = 8 cm；一个正方形的面积 = 8 × 8 = 64 cm²。 ｜ 评分要点：选 B 给分；若误除以 8 得边长 6 cm 就会错选 A (36 cm²)。","mc","两个相同正方形并排周长只计6条边(非8条!)反推面积",{"kind":"two_squares_perim","totalPerimCm":48}],[2,"右图是一个梯形，上底长 14 cm，下底长 38 cm。图中以 38 cm 为底、顶点在上底的阴影三角形面积是 380 cm² 。\n(a) 这个梯形的高是 ______ cm；\n(b) 整个梯形的面积是 ______ cm²。","(a) 20；(b) 520",[],"(a) 三角形与梯形“同高”：高 = 380 × 2 ÷ 38 = 20 cm；\n(b) 梯形面积 = (14 + 38) × 20 ÷ 2 = 52 × 10 = 520 cm²。 ｜ 评分要点：每空 1 分；高频王牌几何题！","fill","由梯形内三角形阴影面积反推梯形的高与整个梯形面积",{"kind":"trapezium_shaded_tri_height","topCm":14,"bottomCm":38,"triAreaCm2":380}],[1,"在一张长 16 cm、宽 10 cm 的长方形卡纸底边剪去一个底 16 cm、高 6 cm 的三角形缺口 。余下阴影部分的面积是 ______ cm²。","112",[],"长方形面积 = 16 × 10 = 160 cm²；三角形缺口 = 16 × 6 ÷ 2 = 48 cm²；余下 = 160 - 48 = 112 cm²。 ｜ 评分要点：答案正确给分。","fill","填补减法求多边形阴影面积",{"kind":"rect_minus_tri","rectL":16,"rectW":10,"triBase":16,"triH":6}],[1,"一个梯形的面积是 120 cm²，高是 10 cm，上底是 9 cm，它的下底长 ______ cm。","15",[],"上底 + 下底 = 面积 × 2 ÷ 高 = 120 × 2 ÷ 10 = 24 cm；下底 = 24 - 9 = 15 cm。 ｜ 评分要点：答案正确给分。","fill","已知梯形面积、高与上底反求下底",null],[2,"方格纸上画有一个箭头图案（由一个长 8 cm、宽 4 cm 的长方形箭身，接上一个底 8 cm、高 5 cm 的三角形箭头组成）。整个箭头图案的面积是 ______ cm²。","52",[],"箭身面积 = 8 × 4 = 32 cm²；箭头面积 = 8 × 5 ÷ 2 = 20 cm²；总面积 = 32 + 20 = 52 cm²。 ｜ 评分要点：答案正确给分。","fill","箭头复合图形分割为长方形加三角形",{"kind":"arrow_polygon_area","rectL":8,"rectW":4,"triBase":8,"triH":5}],[3,"农夫用长 46 米的铁丝网靠着一面笔直的石墙围出一个直角梯形菜园（斜腰靠着石墙，铁丝网围住上底、下底及垂直于上下两底的高，已知垂直高为 14 米）。这个菜园的面积是 ______ 平方米。","224",[],"上底 + 下底 = 46 - 14 = 32 米（无须知道上底与下底各自长度！）；梯形面积 = 32 × 14 ÷ 2 = 224 平方米。 ｜ 评分要点：整体代入“上底 + 下底 = 32”即可秒解。","fill","靠墙围梯形菜园(总篱笆减高得上下底之和)",null],[1,"右图中，O 点是圆心，OE 是半径长 8 cm，线段 CF 穿过圆心 O 且两端在圆周上 。CF 的长度是 ______ cm。","16",[],"穿过圆心且两端在圆周上的线段 CF 是直径，直径 = 半径 × 2 = 8 × 2 = 16 cm。 ｜ 评分要点：答案正确给分。","fill","直径等于半径的2倍",{"kind":"circle_parts","center":"O","radiusCm":8,"diameterSeg":"CF","radiusSeg":"OE"}],[1,"关于圆的特性，下列哪一项叙述是“不正确”的？","连接圆周上两点的线段可以比直径长",["直径是圆内最长的线段","一个圆内可以画出无数条直径","两条半径的长度之和等于一条直径"],"圆内任意两点连线（弦）都不可能比直径更长，故 C 不正确。 ｜ 评分要点：选 C 给分。","mc","直径是圆内最长线段概念辨析",null],[1,"一个长方形 ABCD 内刚好并排装有两个完全相同且相切的圆，长方形的宽 BC 长 12 cm 。长方形的长 AB 是 ______ cm，每个圆的半径是 ______ cm。","24，6",[],"长方形的宽等于圆的直径（12 cm），故半径 = 12 ÷ 2 = 6 cm；长等于两条直径 = 12 × 2 = 24 cm。 ｜ 评分要点：每空 1 分。","fill","长方形内接两个相同并排圆(长=2倍宽)",{"kind":"rect_two_circles","rectWidthBC":12}],[1,"从一张上底 30 cm、下底 60 cm、高 30 cm 的梯形纸板中，剪出一个“最大”的圆，该圆的直径是多少 cm？","30 cm",["15 cm","45 cm","60 cm"],"圆的直径不能超过梯形的高（30 cm），且上底亦够宽容纳，故最大圆的直径为 30 cm。 ｜ 评分要点：选 B 给分。","mc","从梯形或长方形剪最大圆的直径受限于最短高/宽",{"kind":"trapezium_max_circle","topCm":30,"bottomCm":60,"heightCm":30}],[2,"右图的正方形内刚好排满 4 个大小相同的圆（2 行 × 2 列），每个圆的半径是 5 cm 。这个正方形的面积是多少 cm²？","400 cm²",["100 cm²","200 cm²","80 cm²"],"每个圆直径 = 5 × 2 = 10 cm；每边排 2 个圆，故正方形边长 = 10 × 2 = 20 cm；面积 = 20 × 20 = 400 cm²。 ｜ 评分要点：选 C 给分；极易忘乘 2 把直径当半径而错选 A (100 cm²)。","mc","正方形内切4个相同圆(边长=4条半径!)",{"kind":"square_four_circles","radiusCm":5}],[2,"一个半径 4 cm 的圆刚好内切于一个倾斜摆放的正方形 ABCD 之内（圆周触及四条边）。正方形 ABCD 的面积是 ______ cm²。","64",[],"无论正方形是否倾斜摆放，其边长皆等于圆的直径 = 4 × 2 = 8 cm；面积 = 8 × 8 = 64 cm²。 ｜ 评分要点：答案正确给分。","fill","圆外切正方形(不论是否斜摆)边长皆等于直径",{"kind":"circle_inscribed_square_outer","radiusCm":4}],[2,"大、中、小三个圆形两两外切，半径分别是 15 cm、10 cm 和 5 cm。X、Y 和 Z 分别是三个圆的圆心，连成三角形 XYZ 。三角形 XYZ 的周长是多少 cm？","60 cm",[],"三边长分别是 (15+10)、(10+5)、(15+5)，即每条半径各用两次：\n周长：(15 + 10 + 5) × 2 = 30 × 2 = 60（cm）\n答：三角形 XYZ 的周长是 60 cm。 ｜ 评分要点：算式、单位与答句齐全；误忘乘 2 答 30 cm 扣分。","word","三个两两外切圆的圆心三角形周长 = 2(r1+r2+r3)",{"kind":"three_tangent_circles_triangle","r1":15,"r2":10,"r3":5}],[2,"小晴要用圆规在画纸上画一个直径是 9 cm 的圆，圆规两脚之间应张开 ______ cm。","4.5（或 4 又 1/2）",[],"圆规两脚距离等于圆的半径：9 ÷ 2 = 4.5 cm。 ｜ 评分要点：写 9 cm（混淆直径与半径）得 0 分。","fill","圆规张开距离等于“半径”而非直径",null],[3,"右图由 4 个大小完全相同的圆排成一列，每个相邻圆的圆周都刚好穿过邻近圆的圆心 。已知最左端 A 到最右端 B 的总长 AB 是 80 cm，每个圆的半径是多少 cm？","16 cm",["10 cm","20 cm","12 cm"],"4 个圆共有 3 段“圆心距”（每段长 1r），加上最左圆的左半径（1r）和最右圆的右半径（1r），AB 总长合共 = 3r + 2r = 5r！因此 r = 80 ÷ 5 = 16 cm。 ｜ 评分要点：选 B 给分；极多学生误以为是 4 个直径（8r）或 4 个半径（4r）！","mc","高阶挑战题：4个相同圆相邻互过圆心排成一列总长 = 5r！",{"kind":"four_overlapping_circles_line","count":4,"totalLenCm":80}],[3,"一个正方形内切一个大圆（圆心 M），大圆内切一个穿过圆心 M 的中圆（圆心 N），中圆内再切一个穿过圆心 N 的小圆（圆心 O）。已知小圆半径是 3 cm，这个正方形的周长是 ______ cm。","96",[],"小圆半径 3 cm → 直径 6 cm = 中圆半径；中圆直径 12 cm = 大圆半径；大圆直径 24 cm = 正方形边长！正方形周长 = 24 × 4 = 96 cm。 ｜ 评分要点：层层倍增（3→6→12→24→×4=96），超经典挑战题！","fill","大中小三圆逐级倍增(小圆直径=中圆半径、中圆直径=大圆半径)",{"kind":"nested_3_circles_in_square","smallRadiusCm":3}],[1,"把两个形状和大小完全相同的“梯形”拼合在一起，一定可以拼出一个 ______。","平行四边形",["正方形","长方形","菱形"],"将其中一个梯形旋转 180° 与另一个沿腰拼合，上下两底长度同为 (上底+下底) 且互相平行，必拼成平行四边形（这正是梯形面积公式的推导来源）。 ｜ 评分要点：选 C 给分。","mc","两个相同梯形可拼成平行四边形",null]],"MATH-P5-16-PRISMPYR":[[1,"一个球体的球心是 O 点，A、B、C、D 和 E 都是球面上的点 。以下哪两点之间的距离与其他选项“不一定”相同？","D 和 E",["A 和 O","B 和 O","C 和 O"],"球心 O 到球面上任意一点的距离皆等于球的半径（OA = OB = OC）；但球面上两点 D、E 之间的距离视位置而定，不一定等于半径。 ｜ 评分要点：选 D 给分。","mc","球心到球面各点距离相等(球面两点距离未必相等)",{"kind":"sphere_points","center":"O","surfacePoints":["A","B","C","D","E"]}],[1,"沿水平方向把一个球体切开，得出三个圆形截面 X、Y 和 Z，其中只有截面 Y 穿过球心 O 。(a) 哪一个截面的面积最大？截面 ______；(b) 所有截面都是 ______ 形。","(a) Y；(b) 圆",[],"球体的任意截面都是圆形，穿过球心的截面半径最大，故面积最大。 ｜ 评分要点：每空 1 分。","fill","球体切过球心的截面面积最大",{"kind":"sphere_cross_sections","sections":["X(近顶)","Y(穿过球心)","Z(近底)"]}],[1,"一个正方体共有 ______ 个顶点、______ 个面和 ______ 条棱。（全对才给分）","8，6，12",[],"正方体（四棱柱）有 8 个顶点、6 个正方形面、12 条等长的棱。 ｜ 评分要点：全对才给分。","fill","正方体基本要素全对才给分",null],[1,"一个六棱柱共有 ______ 条棱、______ 个面和 ______ 个顶点。","18，8，12",[],"n 棱柱：棱 = 3n = 18，面 = n + 2 = 8，顶点 = 2n = 12。 ｜ 评分要点：每空 1 分。","fill","六棱柱棱数与面数公式(3n, n+2)",null],[1,"一个立体图形有 12 条棱和 7 个顶点，这个立体图形的名称是 ______。","六棱锥",[],"检验公式：四棱柱虽有 12 条棱但有 8 个顶点；六棱锥有 2×6 = 12 条棱和 6 + 1 = 7 个顶点，故为六棱锥！ ｜ 评分要点：误答长方体／正方体（虽有 12 条棱但顶点是 8 个）得 0 分。","fill","由12条棱与7个顶点反推棱锥名称",null],[1,"把一个直立的圆柱体“平行于底面”横切一刀，所得的截面是什么平面图形？","圆形",["长方形","正方形","三角形"],"圆柱体平行于底面横切，截面大小及形状皆与底面相同，为圆形。 ｜ 评分要点：选 C 给分。","mc","圆柱体横切(平行于底)截面形状",null],[1,"把一个圆锥体平行于底面横切开，所得的截面与原本的底面比较，下列哪项描述正确？","同是圆形，但截面面积较小",["同是圆形，面积相同","是三角形","是椭圆形"],"锥体向顶尖收窄，平行于底面的截面形状与底面相同（圆形），但越近顶点面积越小。 ｜ 评分要点：选 B 给分。","mc","圆锥体横切与底面形状相同但面积较小",null],[1,"手工盒内有 5 个长方形和 2 个五边形，恰好是某一个立体图形的所有面，这个立体图形是 ______。","五棱柱",[],"2 个五边形作底面 + 5 个长方形作侧面 = 五棱柱。 ｜ 评分要点：须写清“五棱柱”。","fill","由7个平面零件(5长方+2五边)反推立体",null],[1,"在一个长方形上只画“一条直线”把它剪开，以下哪一组图形“不可能”剪出来？","两个圆形",["两个三角形","两个长方形","一个三角形和一个梯形"],"直线分割多边形只会产生直边多边形，不可能产生有曲线的圆形；A（沿对角线）、B（平行于边）、C（由一顶点斜切对边）皆可剪出。 ｜ 评分要点：选 D 给分。","mc","用一条直线分割多边形",null],[2,"桌上有 10 根相同的塑料棒（当棱）和 6 粒塑料珠（当顶点）。利用这些材料（不需全数用完），可以搭出以下哪些立体支架？\nI. 六棱锥  II. 四棱锥  III. 三棱柱","只有 II 和 III",["只有 I","只有 II","I、II 和 III"],"核对各立体需求：I. 六棱锥需 12 棒 7 珠（不足！）；II. 四棱锥需 8 棒 5 珠（足够）；III. 三棱柱需 9 棒 6 珠（足够）。故选 C。 ｜ 评分要点：选 C 给分；必先逐项列出棱数与顶点数对比！","mc","塑料棒(棱)与塑料珠(顶点)资源足够性判断(I/II/III)",null],[2,"一个正四棱锥：(a) 平行于底面横切所得的截面是 ______ 形；(b) 从顶点垂直于底面切下去所得的截面是 ______ 形。","(a) 正方（或四边）；(b) 三角",[],"四棱锥底面是正方形，平行底面横切得较小的正方形；过顶点直切得等腰三角形。 ｜ 评分要点：每空 1 分。","fill","四棱锥横切与纵切(过顶点)所得截面不同",null]],"MATH-P5-15-CUBENET":[[1,"下列哪一个由 6 个正方形组成的展开图“可以”折成一个正方体？","图 A",["图 B","图 C","图 D"],"1-4-1 型可折成正方体；凡含“田”字格、同侧重叠或 5 个连成一行均无法折成封闭正方体。 ｜ 评分要点：选 A 给分。","mc","正方体展开图(1-4-1合法；田字/同侧4-2/五连不合法)",{"kind":"cube_nets_mc","options":[{"label":"A","pattern":"1-4-1","valid":true},{"label":"B","pattern":"2x2_block","valid":false},{"label":"C","pattern":"same_side_4_2","valid":false},{"label":"D","pattern":"five_in_row","valid":false}]}],[1,"制作一个完整的“圆柱体”展开图，必须包含以下哪一组平面图形？","1 个长方形和 2 个大小相同的圆形",["1 个长方形和 1 个圆形","1 个扇形和 1 个圆形","2 个长方形和 2 个圆形"],"圆柱侧面展开为 1 个长方形，上下两个底面为 2 个完全相同的圆形。 ｜ 评分要点：选 B 给分。","mc","圆柱体展开图零件(1长方形+2相等圆形)",null],[2,"要搭出一个长 8 cm、宽 5 cm、高 3 cm 的长方体支架，总共需要多长的铁丝？","64 cm",["16 cm","32 cm","120 cm"],"长方体的长、宽、高各有 4 条棱：总长度 = (8 + 5 + 3) × 4 = 16 × 4 = 64 cm。 ｜ 评分要点：选 C 给分；干扰项 D = 120（误算体积！）。","mc","长方体12条棱总长度与三组不同长度塑料棒搭配",null],[2,"一个无盖长方体纸盒（长 10 cm、宽 6 cm、高 4 cm）共有 ______ 个面；制作它需要 1 个 10×6 的底面、2 个 10×4 的侧面和 ______ 个 6×4 的侧面。","5，2",[],"无盖长方体没有顶面，共 5 个面：1 个底面（10×6）＋ 前后 2 个（10×4）＋ 左右 2 个（6×4）。 ｜ 评分要点：每空 1 分。","fill","长方体展开图中三对对面尺寸必须分别配对",null],[3,"把一个“1-4-1”正方体展开图（上格 A、中排左至右 B、C、D、E、下格 F） 折成正方体后：\n(a) 与“A”面相对的是 ______ 面；\n(b) 与“B”面相对的是 ______ 面；\n(c) 与“C”面相对的是 ______ 面。","(a) F；(b) D；(c) E",[],"在 1-4-1 型展开图中，同一行相隔一格必为相对面（B 对 D、C 对 E），上下突出的 A 与 F 互为顶底相对面。 ｜ 评分要点：全对才给分。","fill","正方体展开图找相对面(隔一格为对面)",{"kind":"cube_net_opposite_face","pattern":"1-4-1","labels":{"top":"A","row":["B","C","D","E"],"bottom":"F"}}]],"MATH-P5-08-ALGEXPR":[[1,"下列哪一道代数式可以简写表示“y + y + y”？","3y",["y + 3","y/3","3 - y"],"3 个相同的 y 相加等于 3 × y，代数中省略乘号写作 3y。 ｜ 评分要点：选 B 给分。","mc","代数式简写：y+y+y = 3y(非y+3)",null],[1,"用代数式作答：(a) 冰箱原有汽水 12 瓶，爸爸和妈妈共喝了 F 瓶，还余汽水 ______ 瓶；(b) 明明的存钱罐是空的，他每天放入 m 元，5 天后共有 ______ 元。","(a) 12 - F；(b) 5m",[],"(a) 原有减去喝掉 = 12 - F；(b) 每天 m 元乘 5 天 = 5m。 ｜ 评分要点：每空 1 分；(a) 写 F - 12 得 0 分；(b) 须省略乘号写 5m。","fill","以代数式表示日常减法与乘法",null],[1,"下列哪一项代数式表示“6 除以 y 后再减 2”？","6/y - 2",["6/(y - 2)","(y - 2)/6","y/6 - 2"],"“6 除以 y”写作 6/y，“后再减 2”即在分数外减 2，得 6/y - 2；B 项表示 6 除以 (y-2)。 ｜ 评分要点：选 A 给分。","mc","先除后减 vs 减后再除(分数线括号效力)",null],[1,"根据 m 所代表的数，计算“m / 5”的值：(a) 当 m = 45 时，m / 5 = ______；(b) 当 m = 70 时，m / 5 = ______。","(a) 9；(b) 14",[],"45 ÷ 5 = 9；70 ÷ 5 = 14。 ｜ 评分要点：每空 1 分。","fill","代数式代入求值",null],[2,"以下哪些是“方程”？（写出所有代表答案的英文字母，全对才给分）\nA. 4W < 10   B. 12 ÷ 4 = 3   C. 6B = 2   D. 7 ≠ y/6   E. 5/k - 9   F. 8 = (Q - 3)/2","C、F",[],"方程必须同时具备未知数和等号“=”。A、D 是不等式；B 没有未知数；E 没有等号（只是代数式）；只有 C 和 F 是方程！ ｜ 评分要点：全对才给分；学生常漏选未知数在右边的 F。","fill","方程定义：必须同时含“未知数”与“等号”、全对才给分",null],[1,"一个等腰梯形的上底长 8 cm，下底长 12 cm，每条腰长 B cm 。用最简代数式表示它的周长：______ cm。","20 + 2B（或 2B + 20）",[],"周长 = 8 + 12 + B + B = 20 + 2B cm。 ｜ 评分要点：若未化简（写 8+12+B+B）或漏计一条腰写 20 + B 均扣分／0 分。","fill","等腰梯形周长代数式(两条腰共2B)",{"kind":"isosceles_trapezium_alg","topCm":8,"bottomCm":12,"legExpr":"B"}],[2,"一个平行四边形的底长 9 米，高 Y 米，斜边长 6 米 。用代数式表示它的面积：______ 平方米。","9Y",[],"平行四边形面积 = 底 × 高 = 9 × Y = 9Y 平方米（斜边 6 米为多余干扰）。 ｜ 评分要点：误用 6Y 或 54 得 0 分。","fill","代数式求平行四边形面积＋斜边干扰",{"kind":"parallelogram_alg_area","baseM":9,"heightExpr":"Y","slantM":6}],[2,"老师把一瓶共有 K 粒的幸运星，平均分给芷晴和 3 位同学。用代数式表示每人分得幸运星 ______ 粒。","K / 4",[],"芷晴加上 3 位同学共有 1 + 3 = 4 人，故每人分得 K / 4 粒。 ｜ 评分要点：误写 K / 3（漏计芷晴本人）得 0 分！","fill","代数式隐藏人数：主角和三个同学(除以4，非除以3!)",null],[3,"今天的紫外线指数是 P 度，刚好是昨天的 2 倍；而明天的预测指数比昨天多 3 度。用代数式表示明天的预测紫外线指数是 ______ 度。","P / 2 + 3",[],"今天是昨天的 2 倍，即昨天是 P / 2 度；明天比昨天多 3 度，故为 P / 2 + 3 度。 ｜ 评分要点：逆向倍数常见错误写成 2P + 3（0 分）。","fill","由今天量逆向写昨天代数式(P÷2，非2P)",null],[1,"一盒铅笔有 Y 支，李老师买了 8 盒后把其中的 5 支送给学生，李老师现有铅笔 ______ 支。","8Y - 5",[],"8 盒共有 8Y 支，送出 5 支余下 8Y - 5 支。 ｜ 评分要点：答案正确给分。","fill","两步代数式：买8盒每盒Y支再送出5支",null]],"MATH-P5-09-EQUATION1":[[1,"解下列各方程：(a) 4w = 72，w = ______；(b) y / 12 = 24，y = ______。","(a) 18；(b) 288",[],"(a) w = 72 ÷ 4 = 18；(b) y = 24 × 12 = 288。 ｜ 评分要点：(b) 常见错误：误把 24 ÷ 12 答 2（0 分）。","fill","解一步乘法与除法方程",null],[1,"解方程：y / 24 = 1 / 4，y = ______。","6",[],"两边同乘 24：y = (1/4) × 24 = 6。 ｜ 评分要点：答案正确给分。","fill","解分数一步方程",null],[1,"解下列各方程：(a) 4H - 22 = 22，H = ______；(b) 2w - 60 = 34，w = ______。","(a) 11；(b) 47",[],"(a) 4H = 22 + 22 = 44，H = 11；(b) 2w = 34 + 60 = 94，w = 47。 ｜ 评分要点：每空 1 分；(a) 常见错误：见两个 22 误抵消成 0！","fill","解两步方程先移常数项再除系数",null],[1,"哥哥有贴纸 k 张，妹妹有的贴纸数量是哥哥的 2 倍多 5 张。已知妹妹有贴纸 31 张，以下哪一道方程可以找出哥哥的贴纸数量？","2k + 5 = 31",["2k - 5 = 31","k/2 - 5 = 31","k/2 + 5 = 31"],"哥哥的 2 倍多 5 张即 2k + 5，等于妹妹的 31 张，故方程为 2k + 5 = 31。 ｜ 评分要点：选 C 给分。","mc","由文字题意选择正确方程",null],[1,"黄老师买了 2 个相同的文件夹和一盒 30 元的圆珠笔，共付 100 元。每个文件夹售多少元？（必须列方程计算）","35 元",[],"设每个文件夹售 y 元。\n2y + 30 = 100\n2y = 70\ny = 35\n答：每个文件夹售 35 元。 ｜ 评分要点：须设未知数且列方程；若用算术式 (100-30)÷2 作答全题 0 分！","word","必须列方程作答(设未知数、列方程、解方程、答句)",null],[2,"妈妈买了一盒糖果，平均分进两个玻璃瓶内；姐姐再在每个玻璃瓶内各放入 10 粒糖果后，每个玻璃瓶内便有 38 粒糖果。这盒糖果原有多少粒？（必须列方程计算）","56 粒",[],"设这盒糖果原有 x 粒。\nx / 2 + 10 = 38\nx / 2 = 28\nx = 56\n答：这盒糖果原有 56 粒。 ｜ 评分要点：须列方程作答；解方程时须先减 10 再乘 2（误先乘 2 未乘 10 写 x+10=76 得 0 分）。","word","除法两步方程应用题(x/2 + 10 = 38)",null],[3,"一个长方形的长是 y cm，宽是 7 cm，周长是 38 cm。列方程求长方形的长 y = ______ cm。","12",[],"列方程：2(y + 7) = 38 → y + 7 = 19 → y = 12（cm）。 ｜ 评分要点：方程形式正确并解对 y = 12 给分。","fill","括号两步方程(2(x + 6) = 38)结合长方形周长",null],[1,"解方程：5m + 18 = 63，m = ______。","9",[],"5m = 63 - 18 = 45；m = 45 ÷ 5 = 9。 ｜ 评分要点：答案正确给分。","fill","解两步加法方程",null]],"MATH-P5-18-COMPBAR":[[1,"细看“甜品店一至四月糖水销量”并列复式条形图（红豆沙 vs 绿豆沙，单位：碗）：一月(120,100)、二月(90,140)、三月(160,200)、四月(150,110)。\n(a) 三月卖出绿豆沙的数量是 ______ 月的 2 倍；\n(b) 绿豆沙销量比红豆沙少的月份是 ______ 月和 ______ 月（全对才给分）；\n(c) 一至四月共卖出红豆沙 ______ 碗。","(a) 一；(b) 一、四；(c) 520",[],"(a) 三月绿豆沙 200 碗是一月 100 碗的 2 倍；(b) 一月(100<120)与四月(110<150)；(c) 120+90+160+150 = 520 碗。 ｜ 评分要点：(b) 全对才给分。","fill","并列复式条形图双系列对比",{"kind":"compound_bar_chart","style":"side_by_side","title":"甜品店一至四月糖水销量","series":["红豆沙","绿豆沙"],"items":[{"label":"一月","v1":120,"v2":100},{"label":"二月","v1":90,"v2":140},{"label":"三月","v1":160,"v2":200},{"label":"四月","v1":150,"v2":110}]}],[1,"细看“智能手机每年上、下半年产量”堆叠复式条形图（单位：万部）：2021(上40,下35)、2022(上50,下0)、2023(上45,下55)、2024(上60,下60)。\n(a) 在 ______ 年的下半年，该公司没有生产智能手机；\n(b) 2023 年上半年产量占该年全年总产量的 ______（约至最简分数）。","(a) 2022；(b) 9/20",[],"(a) 2022 年下半年为 0；(b) 2023 年全年 45 + 55 = 100 万部，上半年占 45/100 = 9/20。 ｜ 评分要点：(b) 未约简（45/100）扣分。","fill","堆叠复式条形图判读总量与0产量年份",{"kind":"compound_bar_chart","style":"stacked","title":"智能手机每年上、下半年产量（万部）","series":["上半年","下半年"],"items":[{"label":"2021","v1":40,"v2":35},{"label":"2022","v1":50,"v2":0},{"label":"2023","v1":45,"v2":55},{"label":"2024","v1":60,"v2":60}]}],[1,"根据“上月学校设施使用人次”并列复式条形图：图书馆(男60,女90)、电脑室(男80,女70)、音乐室(男40,女50)、礼堂(男75,女45)。\n(a) 哪两项设施的“总使用人次”相同？（全对才给分）______ 和 ______；\n(b) 女同学使用图书馆的人次比音乐室多 ______ 人次。","(a) 图书馆、电脑室；(b) 40",[],"(a) 图书馆 60+90=150，电脑室 80+70=150，两者相同；(b) 90 - 50 = 40 人次。 ｜ 评分要点：(a) 全对才给分。","fill","复式条形图把男女合并求总使用人次相同设施",{"kind":"compound_bar_chart","style":"side_by_side","title":"上月学校设施使用人次","series":["男同学","女同学"],"items":[{"label":"图书馆","v1":60,"v2":90},{"label":"电脑室","v1":80,"v2":70},{"label":"音乐室","v1":40,"v2":50},{"label":"礼堂","v1":75,"v2":45}]}],[1,"酒楼上月售出点心：小点 8588 碟、中点 2262 碟、大点 4896 碟、特点 6933 碟。先将数据全部“凑整至千位”，再用 1 个 ● 代表 1000 碟绘制象形图，小点与大点合共应画 ______ 个 ●。","14",[],"小点 8588 → 9000（9 个 ●）；大点 4896 → 5000（5 个 ●）；合共 9 + 5 = 14 个 ●。 ｜ 评分要点：先各自凑整再计格数（而非先相加再凑整）。","fill","数据凑整至千位制作1图案代表1000碟象形图",null],[1,"店员星期一工作 8 又 1/5 小时，星期二工作 7 小时，星期三工作 9 又 1/10 小时，他这三天平均每天工作多少小时？（答案约至最简）","8 又 1/10 小时",[],"平均每天：(8 又 1/5 + 7 + 9 又 1/10) ÷ 3 = 24 又 3/10 ÷ 3 = (243/10) × (1/3) = 81/10 = 8 又 1/10（小时）\n答：他平均每天工作 8 又 1/10 小时。 ｜ 评分要点：算式、最简分数及答句齐全。","word","带分数平均数(三日工时除以3)",null],[2,"雪糕店分店 A 十月份售出 4 款雪糕：香草 240 杯、巧克力 310 杯、草莓 190 杯、芒果 260 杯；分店 B 售出同 4 款共 920 杯。\n(a) 分店 A 平均每款雪糕售出 ______ 杯；\n(b) 两间分店十月份总销量相差 ______ 杯。","(a) 250；(b) 80",[],"(a) 分店 A 总销量 = 240+310+190+260 = 1000 杯，平均每款 1000 ÷ 4 = 250 杯；(b) 1000 - 920 = 80 杯。 ｜ 评分要点：每空 1 分。","fill","复式条形图计算分店A平均每款销量",null],[2,"小美期末考试四科成绩（每科满分 100 分）：中文 82 分、英文 74 分、数学 91 分、常识 78 分。若 75–84 分为 B 级：\n(a) 小美有 ______ 科获得 B 级成绩；\n(b) 四科合计小美共失去了 ______ 分。","(a) 2；(b) 75",[],"(a) 75–84 分为中文 (82) 与常识 (78) 共 2 科（英文 74 分未达 75）；(b) 四科满分 400 分，总得分 82+74+91+78 = 325 分，共失去 400 - 325 = 75 分。 ｜ 评分要点：每空 1 分。","fill","由统计图成绩配合分数区间等级(75-84分)与失分计算",null],[3,"蛋糕店两间分店上星期各售出芝士蛋糕（每件 45 元）与芒果蛋糕（每件 38 元）：中环店售芝士 60 件、芒果 50 件；铜锣湾店售芝士 48 件、芒果 65 件。两间分店售出这两款蛋糕的总金额相差 ______ 元。","30",[],"中环店 = 60×45 + 50×38 = 2700 + 1900 = 4600 元；铜锣湾店 = 48×45 + 65×38 = 2160 + 2470 = 4630 元；相差 4630 - 4600 = 30 元。 ｜ 评分要点：须准确分别加权求和再相减。","fill","复式条形图结合单价求两分店总营业额之差",null]],"MATH-P5-17-BEARING":[[2,"小美面向东南方站立，她向左转一个直角后，现在她的“背向”是哪一方？","西南",["东南","东北","西北"],"面向东南向左转 90°（逆时针）改为面向东北；面向东北时的“背向”是西南方！ ｜ 评分要点：选 B 给分；漏看“背向”会错选 C（东北）。","mc","重温八方向转直角再问背向",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P5"][tid] = B["P5"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P5"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "zh-CN") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
