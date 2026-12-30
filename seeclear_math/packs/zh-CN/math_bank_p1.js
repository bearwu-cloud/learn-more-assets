(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['zh-CN']=r.LM_MATH_BANKS_BY_LANG['zh-CN']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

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
   P1 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG1 = {
    // 1. 雙層十格盒（1–20 粒圓點，零文字答案劇透）
    tenFrame: function (n) {
      var boxes = '', dots = '';
      var frames = n > 10 ? 2 : 1;
      for (var f = 0; f < frames; f++) {
        var ox = 16 + f * 124, oy = 18;
        for (var r = 0; r < 2; r++) {
          for (var c = 0; c < 5; c++) {
            var x = ox + c * 22, y = oy + r * 22;
            boxes += '<rect x="' + x + '" y="' + y + '" width="22" height="22" fill="#FFFFFF" stroke="#334155" stroke-width="1.4"/>';
            var idx = f * 10 + r * 5 + c;
            if (idx < n) {
              dots += '<circle cx="' + (x + 11) + '" cy="' + (y + 11) + '" r="7" fill="' + (f === 0 ? '#0284C7' : '#E11D48') + '"/>';
            }
          }
        }
      }
      var w = frames === 2 ? 258 : 142;
      return '<svg viewBox="0 0 ' + w + ' 78" width="' + (w - 6) + '" height="74" xmlns="http://www.w3.org/2000/svg">' + boxes + dots + '</svg>';
    },

    // 2. 兩柱算柱（十位、個位）
    abacus2: function (tens, ones) {
      var rods = '';
      var vals = [tens, ones], lbls = ['十', '个'];
      for (var i = 0; i < 2; i++) {
        var x = 48 + i * 64;
        rods += '<line x1="' + x + '" y1="16" x2="' + x + '" y2="90" stroke="#475569" stroke-width="2.4"/>' +
          '<text x="' + x + '" y="112" text-anchor="middle" font-size="12" font-weight="800" fill="#0F172A">' + lbls[i] + '</text>';
        for (var b = 0; b < vals[i]; b++) {
          var by = 84 - b * 7.6;
          rods += '<ellipse cx="' + x + '" cy="' + by.toFixed(1) + '" rx="11" ry="3.5" fill="#0284C7" stroke="#0F172A" stroke-width="1"/>';
        }
      }
      return '<svg viewBox="0 0 160 122" width="152" height="116" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="18" y="90" width="124" height="8" rx="3" fill="#92400E" stroke="#1E293B" stroke-width="1.4"/>' +
        rods +
      '</svg>';
    },

    // 3. 厘米直尺量度圖（支援 0 cm 或斷尺 startCm）
    rulerCm: function (startCm, lenCm, objName) {
      var endCm = startCm + lenCm;
      var maxCm = Math.max(9, endCm + 1);
      var x0 = 24, pxPerCm = 216 / maxCm;
      var ticks = '';
      for (var cm = 0; cm <= maxCm; cm++) {
        var x = x0 + cm * pxPerCm;
        ticks += '<line x1="' + x.toFixed(1) + '" y1="52" x2="' + x.toFixed(1) + '" y2="68" stroke="#1E293B" stroke-width="1.6"/>' +
          '<text x="' + x.toFixed(1) + '" y="83" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F172A">' + cm + '</text>';
      }
      var bx = x0 + startCm * pxPerCm, bw = lenCm * pxPerCm;
      return '<svg viewBox="0 0 266 96" width="254" height="92" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="' + bx.toFixed(1) + '" y="22" width="' + bw.toFixed(1) + '" height="22" rx="4" fill="#FDE68A" stroke="#B45309" stroke-width="1.8"/>' +
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || '蜡笔') + '</text>' +
        '<line x1="' + bx.toFixed(1) + '" y1="44" x2="' + bx.toFixed(1) + '" y2="52" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="2,2"/>' +
        '<line x1="' + (bx + bw).toFixed(1) + '" y1="44" x2="' + (bx + bw).toFixed(1) + '" y2="52" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="2,2"/>' +
        '<rect x="16" y="52" width="236" height="38" rx="3" fill="#F8FAFC" stroke="#1E293B" stroke-width="1.6"/>' +
        ticks +
        '<text x="248" y="83" text-anchor="end" font-size="9.5" font-weight="800" fill="#475569">cm</text>' +
      '</svg>';
    },

    // 4. 幾時正／幾時半鐘面
    clockHalf: function (h, isHalf) {
      var m = isHalf ? 30 : 0;
      var cx = 64, cy = 62, r = 48;
      var marks = '';
      for (var i = 1; i <= 12; i++) {
        var ang = ((i * 30 - 90) * Math.PI) / 180;
        var lx = cx + (r - 13) * Math.cos(ang), ly = cy + (r - 13) * Math.sin(ang) + 3.5;
        marks += '<text x="' + lx.toFixed(1) + '" y="' + ly.toFixed(1) + '" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F172A">' + i + '</text>';
      }
      var mAng = ((m * 6 - 90) * Math.PI) / 180;
      var hAng = ((((h % 12) + m / 60) * 30 - 90) * Math.PI) / 180;
      var mx = cx + (r - 12) * Math.cos(mAng), my = cy + (r - 12) * Math.sin(mAng);
      var hx = cx + (r - 24) * Math.cos(hAng), hy = cy + (r - 24) * Math.sin(hAng);
      return '<svg viewBox="0 0 128 124" width="122" height="118" xmlns="http://www.w3.org/2000/svg">' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFFFFF" stroke="#1E293B" stroke-width="2.2"/>' +
        marks +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + hx.toFixed(1) + '" y2="' + hy.toFixed(1) + '" stroke="#0F172A" stroke-width="3.6" stroke-linecap="round"/>' +
        '<line x1="' + cx + '" y1="' + cy + '" x2="' + mx.toFixed(1) + '" y2="' + my.toFixed(1) + '" stroke="#DC2626" stroke-width="2.2" stroke-linecap="round"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3.2" fill="#1E293B"/>' +
      '</svg>';
    },

    // 5. 立體圖形示意圖（prism / cylinder / pyramid / cone / sphere）
    solidFig: function (kind) {
      var s = '';
      if (kind === 'prism') {
        s = '<polygon points="48,38 118,38 118,92 48,92" fill="#BAE6FD" stroke="#1E293B" stroke-width="1.8"/>' +
            '<polygon points="48,38 72,20 142,20 118,38" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
            '<polygon points="118,38 142,20 142,74 118,92" fill="#7DD3FC" stroke="#1E293B" stroke-width="1.8"/>';
      } else if (kind === 'cylinder') {
        s = '<path d="M 56 30 L 56 86 A 38 12 0 0 0 132 86 L 132 30 Z" fill="#FDE68A" stroke="#1E293B" stroke-width="1.8"/>' +
            '<ellipse cx="94" cy="30" rx="38" ry="12" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.8"/>';
      } else if (kind === 'pyramid') {
        s = '<polygon points="94,16 46,88 112,96" fill="#DDD6FE" stroke="#1E293B" stroke-width="1.8"/>' +
            '<polygon points="94,16 112,96 144,74" fill="#C4B5FD" stroke="#1E293B" stroke-width="1.8"/>';
      } else if (kind === 'cone') {
        s = '<path d="M 94 16 L 52 84 A 42 12 0 0 0 136 84 Z" fill="#FECDD3" stroke="#1E293B" stroke-width="1.8"/>' +
            '<ellipse cx="94" cy="84" rx="42" ry="12" fill="none" stroke="#1E293B" stroke-width="1.4" stroke-dasharray="3,2"/>';
      } else {
        s = '<circle cx="94" cy="58" r="38" fill="#BBF7D0" stroke="#1E293B" stroke-width="2"/>' +
            '<ellipse cx="94" cy="58" rx="38" ry="12" fill="none" stroke="#15803D" stroke-width="1.3" stroke-dasharray="3,2"/>';
      }
      return '<svg viewBox="0 0 188 112" width="178" height="106" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 6. 平面圖形（circle / tri / quad / pent / hex）
    shape2D: function (kind) {
      var s = '';
      if (kind === 'circle') s = '<circle cx="94" cy="54" r="38" fill="#DBEAFE" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'tri') s = '<polygon points="94,16 140,92 48,92" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'quad') s = '<polygon points="56,24 138,24 128,88 46,88" fill="#FEF3C7" stroke="#1E293B" stroke-width="2"/>';
      else if (kind === 'pent') s = '<polygon points="94,14 140,46 122,94 66,94 48,46" fill="#EDE9FE" stroke="#1E293B" stroke-width="2"/>';
      else s = '<polygon points="70,18 118,18 142,54 118,90 70,90 46,54" fill="#FCE7F3" stroke="#1E293B" stroke-width="2"/>';
      return '<svg viewBox="0 0 188 108" width="176" height="102" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 7. 直線與曲線示意圖
    lineFig: function (kind) {
      var s = '';
      if (kind === 'straight') s = '<line x1="28" y1="54" x2="176" y2="30" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>';
      else if (kind === 'curve') s = '<path d="M 28 60 Q 70 12 106 54 T 178 44" fill="none" stroke="#E11D48" stroke-width="3" stroke-linecap="round"/>';
      else s = '<path d="M 52 72 A 48 48 0 0 1 148 72 Z" fill="#FEF3C7" stroke="#1E293B" stroke-width="2.2"/>';
      return '<svg viewBox="0 0 204 92" width="194" height="88" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
    },

    // 8. 5 格橫排位置圖（由左至右）
    posRow: function (items) {
      var cells = '';
      for (var i = 0; i < items.length; i++) {
        var x = 14 + i * 52;
        cells += '<rect x="' + x + '" y="20" width="48" height="44" rx="8" fill="#F8FAFC" stroke="#475569" stroke-width="1.6"/>' +
          '<text x="' + (x + 24) + '" y="47" text-anchor="middle" font-size="13" font-weight="800" fill="#0F172A">' + items[i] + '</text>';
      }
      return '<svg viewBox="0 0 284 82" width="272" height="78" xmlns="http://www.w3.org/2000/svg">' +
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← 左</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">右 →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['日', '一', '二', '三', '四', '五', '六'];
      var html = '<rect x="10" y="6" width="252" height="114" rx="6" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.6"/>' +
        '<rect x="10" y="6" width="252" height="22" rx="5" fill="#0284C7"/>' +
        '<text x="136" y="21" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">' + title + '</text>';
      for (var c = 0; c < 7; c++) {
        html += '<text x="' + (28 + c * 36) + '" y="43" text-anchor="middle" font-size="10.5" font-weight="800" fill="' + (c === 0 ? '#DC2626' : '#334155') + '">' + dows[c] + '</text>';
      }
      var day = 1;
      for (var r = 0; r < 3; r++) {
        for (var c2 = 0; c2 < 7; c2++) {
          if (r === 0 && c2 < startDow) continue;
          if (day > 15) break;
          html += '<text x="' + (28 + c2 * 36) + '" y="' + (65 + r * 22) + '" text-anchor="middle" font-size="11" font-weight="800" fill="' + (c2 === 0 ? '#DC2626' : '#0F172A') + '">' + day + '</text>';
          day++;
        }
      }
      return '<svg viewBox="0 0 272 126" width="262" height="122" xmlns="http://www.w3.org/2000/svg">' + html + '</svg>';
    }
  };

  H.SVG1 = SVG1;
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P1 Topics 01–05（每課 20 種獨立參數化題型 ＝ 100 種題型）
   - 01: MATH-P1-01-NUM20   1 至 20 的認識（順倒數與單雙數）
   - 02: MATH-P1-02-BONDS   數的組合與分解（2 至 18 基本拆數）
   - 03: MATH-P1-03-ADD20   18 以內的加法與減法（湊十法與破十法）
   - 04: MATH-P1-04-ZERO    0 的認識（沒有與直尺起點）
   - 05: MATH-P1-05-NUM100  100 以內的數（十位與個位位值）
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, '看附图十格盒，一共有多少粒圆点？',
        n + ' 粒', [(n + 1) + ' 粒', (n - 1) + ' 粒', (n - 10) + ' 粒'],
        '左盒满 10 粒，右盒有 ' + (n - 10) + ' 粒，合共 ' + n + ' 粒。',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, '按顺数规律填空：' + start + '、' + (start + 1) + '、□、' + (start + 3) + '，□ 应填多少？',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        '每次加 1 顺数：' + (start + 1) + ' 后面是 ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, '按倒数规律填空：' + start + '、' + (start - 1) + '、' + (start - 2) + '、□，□ 应填多少？',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        '每次减 1 倒数，得 ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, '下列哪一个数是「单数」？',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        '两个两个配对后会落单多出 1 个的是单数（个位是 1、3、5、7、9），故 ' + odd + ' 是单数。', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, '下列哪一个数是「双数」？',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        '两个两个配对刚好没有剩下的是双数（个位是 0、2、4、6、8），故 ' + even + ' 是双数。', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, '两个两个地顺数：' + start + '、' + (start + 2) + '、' + (start + 4) + '、□，□ 应填多少？',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        '每次加 2：' + (start + 4) + ' ＋ 2 ＝ ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, '按单数规律填空：' + start + '、' + (start + 2) + '、' + (start + 4) + '、□，□ 应填多少？',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        '相邻单数每次加 2：' + (start + 4) + ' ＋ 2 ＝ ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, '在「' + a + '、' + b + '、9、' + (a - 2) + '」四个数中，哪一个数【最大】？',
        String(b), [String(a), '9', String(a - 2)],
        '顺数越排在后面的数越大，' + b + ' 最大。', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, '紧排在「' + n + '」前面和后面的两个相邻数分别是多少？',
        (n - 1) + ' 和 ' + (n + 1), [(n - 2) + ' 和 ' + (n + 2), n + ' 和 ' + (n + 1), (n - 1) + ' 和 ' + (n + 2)],
        '前面一个数是 ' + n + ' － 1 ＝ ' + (n - 1) + '，后面一个数是 ' + n + ' ＋ 1 ＝ ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, '1 个十和 ' + u + ' 个一合起来是多少？',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 ＋ ' + u + ' ＝ ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, '数「20」是由多少个「十」组成的？',
        '2 个十', ['20 个十', '1 个十', '10 个十'],
        '10 ＋ 10 ＝ 20，故 20 由 2 个十组成。', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', '十四', '四十', '一十四', '十一'], ['17', '十七', '七十', '一七', '十一'], ['19', '十九', '九十', '一九', '十二']]);
      return H.mkQ(1, '把「' + pack[0] + '」写作中国数字（中文读法）：',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' 读作「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, '在 1 至 10 之间（包括 1 和 10），共有多少个「双数」？',
        '5 个', ['4 个', '6 个', '10 个'],
        '双数有 2、4、6、8、10，刚好 5 个！',
        { mode: 'fill', trap: '区间内双数漏数尾数 10' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, '有一个数比 15 大，但比 19 小，而且它是一个「单数」。这个数是多少？',
        '17', ['16', '18', '15'],
        '介乎 15 和 19 之间有 16、17、18，其中只有 17 是单数！',
        { mode: 'fill', trap: '多条件筛选单双数与区间' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 个小朋友排成一队买雪糕，小明排在「第 5 个」。小明【前面】有多少位小朋友？',
        '4 位', ['5 位', '3 位', '8 位'],
        '排第 5 个代表前面有 5 － 1 ＝ 4 位小朋友（第 1、2、3、4 个）！',
        { mode: 'fill', trap: '排第 N 个前面有 N－1 人' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' 个小朋友排成一队，小晴由前面数起排第 ' + pos + ' 个。小晴【后面】有多少位小朋友？',
        behind + ' 位', [(behind + 1) + ' 位', (pos - 1) + ' 位', pos + ' 位'],
        '把小晴和她前面的 ' + pos + ' 人减去：' + tot + ' － ' + pos + ' ＝ ' + behind + ' 位！',
        { mode: 'fill', trap: '排队后面人数＝总数减名次' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, '两个两个地【倒数】：' + start + '、' + (start - 2) + '、' + (start - 4) + '、□，□ 应填多少？',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        '倒数每次减 2：' + (start - 4) + ' － 2 ＝ ' + (start - 6) + '（小心勿当顺数加 2！）。',
        { mode: 'fill', trap: '跳数倒数误当顺数' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, '把「13、9、20、16」由【大至小】排列（全对才给分）：',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        '由大至小排：20 ＞ 16 ＞ 13 ＞ 9（小心题目要求大至小！）。',
        { mode: 'mc', trap: '未看清由大至小方向' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '（思考题）小朋友排队领奖，小朗的前面有 ' + front + ' 位同学，后面有 ' + back + ' 位同学。这条队伍【一共有】多少位同学？（别忘了算小朗自己！）',
        tot + ' 位', [(front + back) + ' 位', (front + back - 1) + ' 位', (tot + 1) + ' 位'],
        front + ' ＋ ' + back + ' ＋ 1（小朗自己）＝ ' + tot + ' 位！',
        { mode: 'word', trap: '排队总人数忘记加上主角自己' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '（思考题）同学们排成一横排拍照，从左边数起嘉欣排第 ' + L + ' 个，从右边数起嘉欣排第 ' + R + ' 个。这排一共有多少位同学？（小心嘉欣被数了两次！）',
        tot + ' 位', [(L + R) + ' 位', (L + R + 1) + ' 位', (tot - 1) + ' 位'],
        L + ' ＋ ' + R + ' － 1 ＝ ' + tot + ' 位（嘉欣数重了一次须减 1！）。',
        { mode: 'word', trap: '左右序数相加须减去重复的主角' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, '把 10 分成两份：10 可以分成 ' + a + ' 和 □，□ 是多少？',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' 和 ' + b + ' 合成 10。', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' 和 ' + b + ' 合成多少？',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' ＋ ' + b + ' ＝ ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' 可以分成 ' + a + ' 和多少？',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' － ' + a + ' ＝ ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' 可以分成 ' + a + ' 和多少？',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' ＋ ' + b + ' ＝ ' + tot + '，故分成 ' + a + ' 和 ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' 可以平均分成两个相同的数：' + tot + ' ＝ □ ＋ □，□ 是多少？',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' ＋ ' + half + ' ＝ ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 和 ' + u + ' 合成多少？',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 ＋ ' + u + ' ＝ ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, '有 ' + tot + ' 个苹果分放在红、黄两个篮子里，红篮放了 ' + a + ' 个，黄篮放了多少个？',
        b + ' 个', [(b + 1) + ' 个', (b - 1) + ' 个', (tot + a) + ' 个'],
        tot + ' 分成 ' + a + ' 和 ' + b + '，黄篮有 ' + b + ' 个。', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, '下列哪一组数合起来刚好等于「' + tot + '」？',
        a + ' 和 ' + b, [a + ' 和 ' + (b + 1), (a - 1) + ' 和 ' + b, (a + 1) + ' 和 ' + (b + 1)],
        a + ' ＋ ' + b + ' ＝ ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, '看附图十格盒，已有 ' + n + ' 粒圆点，还要再加多少粒才刚好放满 10 粒？',
        need + ' 粒', [n + ' 粒', (need + 1) + ' 粒', (need - 1) + ' 粒'],
        '数空白格（或算 10 － ' + n + '）＝ ' + need + ' 粒。',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' 和 ' + b + ' 合起来是多少？',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' ＋ ' + b + ' ＝ ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, '把 15 粒糖分给两兄妹，哥哥得 ' + a + ' 粒，妹妹得多少粒？',
        b + ' 粒', [(b + 1) + ' 粒', (b - 1) + ' 粒', (tot + a) + ' 粒'],
        '15 分成 ' + a + ' 和 ' + b + '，妹妹得 ' + b + ' 粒。', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, '下列哪一组数【不能】合成 10？',
        '4 和 7', ['3 和 7', '2 和 8', '4 和 6'],
        '4 ＋ 7 ＝ 11 ≠ 10，其余三组都合成 10。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, '把 ' + tot + ' 分成三份：' + a + '、' + b + ' 和 □，方格 □ 应填多少？',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        '先加已知两份：' + a + ' ＋ ' + b + ' ＝ ' + (a + b) + '；第三份 ＝ ' + tot + ' － ' + (a + b) + ' ＝ ' + c + '。',
        { mode: 'fill', trap: '三数分解忘减第二份' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, '把 6 粒糖分给哥哥和弟弟两个人（每人最少分到 1 粒），一共有多少种不同的分法？',
        '5 种（1和5、2和4、3和3、4和2、5和1）', ['3 种', '6 种', '4 种'],
        '哥哥可拿 1、2、3、4 或 5 粒，共 5 种分法！',
        { mode: 'mc', trap: '区分给两人（有序）的所有组合' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, '可以把 ' + odd + ' 粒波子平均分给两个人（不切开波子），令两人粒数完全相同吗？',
        '不可以，因为 ' + odd + ' 是单数，平分后一定会多出 1 粒',
        ['可以，每人分得 ' + Math.floor(odd / 2) + ' 粒没有余下', '可以，因为大于 10 都可以平分', '可以，每人分得 5 粒'],
        '只有双数才能平分成两个相同的整数；单数必定余 1 粒！',
        { mode: 'mc', trap: '单数不可整数平分成两等份' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, '一个数可以分成 ' + a + ' 和 ' + b + '，如果把它改分成 10 和 □，方格 □ 是多少？',
        String(tot - 10), [String(tot), String(a), String(b)],
        '这个数原本是 ' + a + ' ＋ ' + b + ' ＝ ' + tot + '，改分成 10 和 ' + (tot - 10) + '！',
        { mode: 'fill', trap: '先合成原数再重新分解' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, '盒内有 ' + n + ' 枝笔，全部放在红袋和蓝袋内。如果红袋放了 ' + n + ' 枝，那么蓝袋有多少枝？',
        '0 枝', ['1 枝', n + ' 枝', (n - 1) + ' 枝'],
        n + ' 可以分成 ' + n + ' 和 0，蓝袋是空的（0 枝）。',
        { mode: 'fill', trap: '含 0 的分解组合' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, '把 10 粒糖分给小明和小晴，要求小明比小晴「多 2 粒」。他们两人各分得多少粒？',
        '小明 6 粒，小晴 4 粒', ['小明 7 粒，小晴 3 粒', '小明 5 粒，小晴 5 粒', '小明 8 粒，小晴 2 粒'],
        '6 ＋ 4 ＝ 10，且 6 － 4 ＝ 2，完全符合条件！',
        { mode: 'mc', trap: '条件分解（两数和 10 且差 2）' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2、3、4', '1、3、5', '2、2、5', '3、3、3'], [12, '3、4、5', '2、4、6', '4、4、4', '2、5、5'], [15, '4、5、6', '3、5、7', '5、5、5', '3、4、8']]);
      return H.mkQ(3, '（思考题）把「' + pack[0] + '」分成三个「连续整数」（一个接一个相差 1）相加，这三个数是哪三个？',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' 连续相差 1，而且加起来刚好等于 ' + pack[0] + '！',
        { mode: 'mc', trap: '分解为三个连续整数' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '（思考题）已知 ☆ ＋ ● ＝ ' + (a + b) + '，● ＋ ▲ ＝ ' + (b + c) + '，而且 ● ＝ ' + b + '。请问 ☆ ＋ ▲ 等于多少？',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ ＝ ' + (a + b) + ' － ' + b + ' ＝ ' + a + '；▲ ＝ ' + (b + c) + ' － ' + b + ' ＝ ' + c + '；☆ ＋ ▲ ＝ ' + a + ' ＋ ' + c + ' ＝ ' + (a + c) + '！',
        { mode: 'word', trap: '双步符号分解代入' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, '计算：9 ＋ ' + b + ' ＝',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        '凑十法：把 ' + b + ' 分成 1 和 ' + (b - 1) + '，9 ＋ 1 ＝ 10，10 ＋ ' + (b - 1) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        '凑十法：' + a + ' ＋ ' + (10 - a) + ' ＝ 10，再加 ' + (b - (10 - a)) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, '计算：' + a + ' － 9 ＝',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        '破十法：把 ' + a + ' 分成 10 和 ' + (a - 10) + '，10 － 9 ＝ 1，1 ＋ ' + (a - 10) + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        '破十法：10 － ' + b + ' ＝ ' + (10 - b) + '，再加个位 ' + (a - 10) + ' 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        '个位相加：' + (a - 10) + ' ＋ ' + b + ' ＝ ' + (ans - 10) + '，加 10 得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        '个位相减，十位 1 保留：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        '先算 ' + a + ' ＋ ' + c + ' ＝ 10，再加 ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        '先算 ' + a + ' － ' + b + ' ＝ 10，再算 10 － ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, '用「凑十法」计算 8 ＋ ' + b + ' 时，应先把 ' + b + ' 分成哪两个数，好让 8 凑成 10？',
        '2 和 ' + (b - 2), ['1 和 ' + (b - 1), '3 和 ' + (b - 3), '8 和 ' + b],
        '8 要加 2 才凑成 10，故把 ' + b + ' 拆成 2 和 ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + '原有 ' + a + ' 粒糖，妈妈再给她 ' + b + ' 粒，她现在共有多少粒糖？',
        tot + ' 粒', [(tot - 1) + ' 粒', (tot + 1) + ' 粒', Math.abs(a - b) + ' 粒'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' 粒。', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, '碟上有 ' + a + ' 块饼干，小狗偷吃了 ' + b + ' 块，碟上还余多少块？',
        rem + ' 块', [(rem + 1) + ' 块', (rem - 1) + ' 块', (a + b) + ' 块'],
        a + ' － ' + b + ' ＝ ' + rem + ' 块。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, '填空：' + a + ' ＋ □ ＝ ' + tot + '，方格 □ 应填多少？',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ ＝ ' + tot + ' － ' + a + ' ＝ ' + x + '。', { mode: 'fill', trap: '求未知加数用减法' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, '填空：' + a + ' － □ ＝ ' + b + '，方格 □ 应填多少？（小心不要误用加法！）',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        '减数 ＝ ' + a + ' － ' + b + ' ＝ ' + x + '。', { mode: 'fill', trap: '求未知减数误用加法' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + '有 ' + a + ' 张贴纸，比' + p[1] + '「多」' + diff + ' 张。' + p[1] + '有多少张贴纸？',
        b + ' 张', [(a + diff) + ' 张', (b + 1) + ' 张', (b - 1) + ' 张'],
        p[0] + '较多即' + p[1] + '较少：' + a + ' － ' + diff + ' ＝ ' + b + ' 张（见「多」切勿相加！）。',
        { mode: 'fill', trap: '逆向比较见多反减' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + '有 ' + a + ' 枝颜色笔，比' + p[1] + '「少」' + diff + ' 枝。' + p[1] + '有多少枝颜色笔？',
        b + ' 枝', [Math.abs(a - diff) + ' 枝', (b - 1) + ' 枝', (b + 1) + ' 枝'],
        p[0] + '较少即' + p[1] + '较多：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' 枝（见「少」切勿相减！）。',
        { mode: 'fill', trap: '逆向比较见少反加' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, '桌上有 ' + a + ' 个苹果、' + b + ' 个橙和 ' + c + ' 架玩具车。桌上共有【水果】多少个？',
        tot + ' 个', [(tot + c) + ' 个', (a + c) + ' 个', (b + c) + ' 个'],
        '玩具车不是水果！水果共有 ' + a + ' ＋ ' + b + ' ＝ ' + tot + ' 个。',
        { mode: 'fill', trap: '多余资讯干扰' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, '使左右两边相等：' + a + ' ＋ ' + b + ' ＝ ' + c + ' ＋ □，方格 □ 应填多少？',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        '左边 ＝ ' + sum + '，右边 ' + c + ' ＋ □ ＝ ' + sum + ' → □ ＝ ' + x + '（切勿把总和 ' + sum + ' 直接填进 □！）。',
        { mode: 'fill', trap: '等式平衡误把左边总和直接填右边' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '（应用题）校巴上原有 ' + start + ' 位学生，到站后有 ' + off + ' 位下车，又有 ' + on + ' 位上车。现在校巴上有多少位学生？',
        ans + ' 位', [(start - off) + ' 位', (start + off + on) + ' 位', (ans + 1) + ' 位'],
        start + ' － ' + off + ' ＋ ' + on + ' ＝ ' + (start - off) + ' ＋ ' + on + ' ＝ ' + ans + ' 位。',
        { mode: 'word', trap: '先减后加两步应用题' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '（思考题）小明吃了 ' + eaten + ' 粒士多啤梨后，碟上还剩下 ' + left + ' 粒。碟上【原来】有多少粒士多啤梨？',
        orig + ' 粒', [Math.abs(eaten - left) + ' 粒', (orig - 1) + ' 粒', (orig + 1) + ' 粒'],
        '把吃了的和剩下的合起来：' + eaten + ' ＋ ' + left + ' ＝ ' + orig + ' 粒（见「吃了」切勿盲目用减法！）。',
        { mode: 'word', trap: '倒推原有数量（见吃了反用加法）' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, '碟子上原本有 5 块曲奇，全部吃光了，现在碟子上有多少块曲奇？',
        '0 块', ['1 块', '5 块', '10 块'],
        '全部吃完即「没有」，用数字 0 表示。', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, '计算：' + a + ' ＋ 0 ＝',
        String(a), ['0', String(a + 1), String(a * 10)],
        '任何数加上 0 仍然等于原来的数 ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, '计算：0 ＋ ' + a + ' ＝',
        String(a), ['0', '1', String(a - 1)],
        '0 ＋ ' + a + ' ＝ ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, '计算：' + a + ' － 0 ＝',
        String(a), ['0', String(a - 1), String(a + 1)],
        '减去 0 等于没有拿走任何东西，答案仍是 ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, '计算：' + a + ' － ' + a + ' ＝',
        '0', ['1', String(a), String(a + a)],
        '两个相同的数相减，答案必为 0。', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, '在直尺最左边的刻度「0」代表甚么意思？',
        '量度长度的「起点」', ['这把尺坏了', '长度是 10 厘米', '不用对齐的地方'],
        '0 除了表示「没有」，在直尺上还表示量度的「起点」。', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, '在「0、3、1、5」四个数中，哪一个数【最小】？',
        '0', ['1', '3', '5'],
        '0 比 1 还要小，故 0 最小。', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, '计算：0 ＋ 0 － 0 ＝',
        '0', ['1', '2', '3'],
        '0 加 0 减 0 仍是 0。', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, '按顺数顺序填空：0、□、2、3、4，方格 □ 应填多少？',
        '1', ['0', '5', '10'],
        '0 的下一个数是 1。', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, '在数字「20」中，个位的「0」有甚么作用？',
        '表示个位没有余数，用来占住个位（如果删去就变成 2！）',
        ['没有作用，可以随便删去', '表示有 20 个一', '表示少了 1 个'],
        '个位的 0 起到「占位」作用，使 2 留在十位代表 20。', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, '在数学上，数字「0」属於单数还是双数？',
        '双数', ['单数', '既是单数又是双数', '大于 1 的数'],
        '0 能被 2 整除且和 2、4、6 一样相隔 2，故 0 是双数！', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, '一枝笔售 ' + p + ' 元，小明刚好付了 ' + p + ' 元，店员应找回多少元？',
        '0 元', ['1 元', p + ' 元', '10 元'],
        p + ' － ' + p + ' ＝ 0 元。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, '填空：' + a + ' － □ ＝ 0，方格 □ 应填多少？',
        String(a), ['0', '1', String(a - 1)],
        '减去自己才得 0：' + a + ' － ' + a + ' ＝ 0（切勿误填 0！）。',
        { mode: 'fill', trap: 'a－□＝0 误填 0' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, '填空：' + a + ' － □ ＝ ' + a + '，方格 □ 应填多少？',
        '0', [String(a), '1', String(a - 1)],
        '减去 0 数值才不变：' + a + ' － 0 ＝ ' + a + '。',
        { mode: 'fill', trap: 'a－□＝a 误填 a' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, '冬天雪山的气温显示「0°C」，这代表甚么意思？',
        '气温刚好达到水结冰的零度（非常寒冷）',
        ['完全没有温度', '天气非常炎热', '温度计坏了'],
        '温度计上的 0°C 是结冰点（基准刻度），不是「没有温度」！',
        { mode: 'mc', trap: '0 在温度计为基准刻度而非没有' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, '比较「9 － 9」与「0 ＋ 1」，哪一道算式的答案较大？',
        '0 ＋ 1 较大', ['9 － 9 较大', '两者相等', '两者都是 0'],
        '9 － 9 ＝ 0，0 ＋ 1 ＝ 1，故 0 ＋ 1 较大。',
        { mode: 'mc', trap: '比较含 0 算式结果' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, '填空：' + a + ' － ' + b + ' － □ ＝ 0，方格 □ 应填多少？',
        String(c), ['0', String(b), String(a)],
        a + ' － ' + b + ' ＝ ' + c + '，再减去 ' + c + ' 才刚好变成 0！',
        { mode: 'fill', trap: '连减至 0 易误填 0' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, '由「0」数到「10」（包括 0 和 10），一共数了多少个整数？',
        '11 个', ['10 个', '9 个', '12 个'],
        '0、1、2、3、4、5、6、7、8、9、10，多了个 0，所以共有 11 个数！',
        { mode: 'fill', trap: '从 0 数到 10 漏数 0 本身' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '（思考题）用数字卡「0」和「6」组成一个两位数，只能组成哪一个两位数？为甚么不能写成「06」？',
        '只能组成 60，因为两位数的十位（首位）不能是 0',
        ['可以组成 60 和 06 两个两位数', '只能组成 06', '不能组成任何两位数'],
        '首位是 0 的「06」其实只是个位数 6，不是两位数，所以只能组成 60！',
        { mode: 'mc', trap: '两位数十位不可放 0' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '（应用题）箱内原有 ' + a + ' 个红球和 ' + b + ' 个黄球，体育老师把全部球都拿去上课了，再放回 0 个球。箱内最后剩下多少个球？老师共拿走了多少个球？',
        '剩下 0 个，拿走了 ' + tot + ' 个', ['剩下 ' + tot + ' 个，拿走了 0 个', '剩下 0 个，拿走了 ' + a + ' 个', '剩下 1 个，拿走了 ' + (tot - 1) + ' 个'],
        '总球数 ＝ ' + a + ' ＋ ' + b + ' ＝ ' + tot + ' 个全部拿走，剩下 0 个。',
        { mode: 'mc', trap: '双问余下与拿走总数' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, '看附图计数器上的珠子，写出它表示的两位数：',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        '十位有 ' + t + ' 粒、个位有 ' + u + ' 粒，表示 ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' 个十和 ' + u + ' 个一合起来是多少？',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' ＋ ' + u + ' ＝ ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, '在两位数「' + num + '」中，十位数字和个位数字分别是多少？',
        '十位是 ' + t + '，个位是 ' + u, ['十位是 ' + u + '，个位是 ' + t, '十位是 ' + (t * 10) + '，个位是 ' + u, '十位是 1，个位是 ' + u],
        '左边是十位（' + t + '），右边是个位（' + u + '）。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, '在「' + num + '」中，数字「' + t + '」代表的数值是多少？',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' 在十位，代表 ' + t + ' 个十，即 ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, '十个十个地数：' + start + '、' + (start + 10) + '、' + (start + 20) + '、□，□ 应填多少？',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        '每次加 10：' + (start + 20) + ' ＋ 10 ＝ ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, '五个五个地数：' + start + '、' + (start + 5) + '、' + (start + 10) + '、□，□ 应填多少？',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        '每次加 5：' + (start + 10) + ' ＋ 5 ＝ ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, '10 个「十」合起来是多少？',
        '100', ['10', '20', '1 000'],
        '10 个十 ＝ 100。', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, '比较「' + a + '」和「' + b + '」，哪一个数较大？',
        String(b), [String(a), '一样大', '无法比较'],
        '先比十位：' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + '，故 ' + b + ' 较大（勿只看个位 9！）。', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, '紧排在「99」后面的下一个数是多少？',
        '100', ['98', '90', '101'],
        '99 ＋ 1 ＝ 100（最小的三位数）。', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, '下列哪一个数是「单数」？',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        '个位是 1、3、5、7、9 的数是单数，故 ' + odd + ' 是单数。', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', '四十七', '七十四', '四七', '四百零七'], ['80', '八十', '零八', '八零', '八百'], ['93', '九十三', '三十九', '九三', '九百零三']]);
      return H.mkQ(1, '把「' + pack[0] + '」写作中国数字：',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' 读作「' + pack[1] + '」。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, '「最大的两位数」和「最小的两位数」分别是多少？',
        '99 和 10', ['100 和 10', '99 和 11', '98 和 10'],
        '最小两位数是 10，最大两位数是 99。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, '紧排在「' + tens + '」【前面】的那一个整数是多少？（小心跨十位！）',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' － 1 ＝ ' + (tens - 1) + '（切勿误答 ' + (tens - 10) + '！）。',
        { mode: 'fill', trap: '整十数前一个数误减 10' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, '把数字卡「' + a + '」和「' + b + '」组成两位数，组成的「最大两位数」比「最小两位数」大多少？',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        '最大是 ' + (b * 10 + a) + '，最小是 ' + (a * 10 + b) + '，相差 ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: '组最大最小两位数再求差' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, '在两位数「' + d + '' + d + '」中，左边的「' + d + '」比右边的「' + d + '」所代表的数值大多少？',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        '左边的 ' + d + ' 在十位代表 ' + (d * 10) + '，右边的 ' + d + ' 在个位代表 ' + d + '，大 ' + (d * 10) + ' － ' + d + ' ＝ ' + (d * 10 - d) + '！',
        { mode: 'fill', trap: '相同数字在十位与个位值不同' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, '在十位和个位两条计数器上，把【5 粒算珠】全部放上去，能表示出的「最小两位数」是多少？',
        '14', ['50', '05', '23'],
        '两位数十位最少要有 1 粒珠，余下 4 粒放个位，得最小两位数 14（05 不是两位数！）。',
        { mode: 'fill', trap: '计数器组最小两位数十位须留 1 粒' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, '下列哪一个数【最接近 70】？',
        '68', ['62', '75', '80'],
        '68 与 70 只差 2（比 75 差 5、62 差 8 更接近！）。',
        { mode: 'mc', trap: '最接近目标数须算绝对差距' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, '把「58、85、50、80」由【小至大】排列（全对才给分）：',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        '先比十位再比个位：50 ＜ 58 ＜ 80 ＜ 85。',
        { mode: 'mc', trap: '颠倒数位两位数排序' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '（思考题）在每行有 10 个数的「1 至 100 百数表」上，数字 ' + n + ' 正下方那一格是 ' + (n + 10) + '。请问数字 ' + n + ' 的「右下方斜对角」那一格是甚么数？',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        '向下移 1 格加 10（' + (n + 10) + '），再向右移 1 格加 1，得 ' + (n + 11) + '！',
        { mode: 'fill', trap: '百数表下移加 10 右移加 1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '（思考题）一个两位数的「个位数字比十位数字大 3」，符合这个条件的【最大】两位数是多少？',
        '69', ['96', '58', '79'],
        '个位最大只能是 9，那么十位 ＝ 9 － 3 ＝ 6，故最大是 69（96 是十位比个位大 3，相反了！）。',
        { mode: 'mc', trap: '个位比十位大 3 勿倒转写成 96' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P1 Topics 06–10（每課 20 種獨立參數化題型 ＝ 100 種題型）
   - 06: MATH-P1-06-ADD2D   兩位數加法（不進位與滿十進一直式）
   - 07: MATH-P1-07-SUB2D   兩位數減法（不退位與拆十借位直式）
   - 08: MATH-P1-08-LENGTH  長度與距離（厘米 cm 與斷尺量度）
   - 09: MATH-P1-09-COINS   香港貨幣（硬幣辨識、兌換與付款）
   - 10: MATH-P1-10-CLOCK   時間（一）：幾時正與幾時半
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        '个位加个位、十位加十位：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        '个位对齐个位相加：' + a + ' ＋ ' + b + ' ＝ ' + ans + '（勿加到十位上！）。', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        '只把十位相加，个位不变：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        '个位 ' + u + ' ＋ ' + b + ' ＝ ' + (u + b) + '（满十进一到十位），得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '个位满 10 向十位进 1：' + a + ' ＋ ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '个位 ' + u1 + ' ＋ ' + u2 + ' ＝ 10，个位写 0 并进 1 到十位，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, '不用计算，「' + a + ' ＋ ' + b + '」与下列哪一道算式的结果相等？',
        b + ' ＋ ' + a, [a + ' － ' + b, (a + 1) + ' ＋ ' + (b + 1), b + ' － ' + a],
        '加法交换律：交换两个加数的位置，和不变。', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＋ ' + c + ' ＝',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '先凑整：' + a + ' ＋ ' + c + ' ＝ 40，再加 ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, '一本图书售 ' + p1 + ' 元，一个笔袋售 ' + p2 + ' 元，合共售多少元？',
        tot + ' 元', [(tot - 10) + ' 元', Math.abs(p1 - p2) + ' 元', (tot + 10) + ' 元'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, '1A 班有 ' + c1 + ' 位同学，1B 班有 ' + c2 + ' 位同学，两班共有多少位同学？',
        tot + ' 位', [(tot - 10) + ' 位', (tot + 10) + ' 位', (tot - 1) + ' 位'],
        c1 + ' ＋ ' + c2 + ' ＝ ' + tot + ' 位。', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, '一盒饼干有 ' + a + ' 块，买 2 盒共有饼干多少块？',
        ans + ' 块', [(a + 2) + ' 块', (ans - 10) + ' 块', (ans + 2) + ' 块'],
        a + ' ＋ ' + a + ' ＝ ' + ans + ' 块。', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, '计算：' + a + ' ＋ ' + b + ' ＝',
        '100', ['90', '99', '110'],
        '个位和十位连续进位，刚好等于 100。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, '小明计算「' + a + ' ＋ ' + b + '」时错算成「' + wrong + '」，因为他把 ' + b + ' 误加到十位上去了！正确答案是多少？',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' 是一对齐个位的个位数，' + a + ' ＋ ' + b + ' ＝ ' + ans + '！',
        { mode: 'fill', trap: '一位数误对齐十位相加' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, '计算：' + a + ' ＋ ' + b + ' ＝（小心十位要加上个位进上来的 1！）',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '个位 ' + u1 + ' ＋ ' + u2 + ' ＝ ' + (u1 + u2) + ' 进 1；十位 ' + t1 + ' ＋ ' + t2 + ' ＋ 1 ＝ ' + (t1 + t2 + 1) + '，得 ' + ans + '。',
        { mode: 'fill', trap: '十位漏加进位 1' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + '有 ' + a + ' 粒星形贴纸，比' + p[1] + '「少」' + diff + ' 粒。' + p[1] + '有多少粒？',
        b + ' 粒', [(a - diff) + ' 粒', (b - 10) + ' 粒', (b + 10) + ' 粒'],
        p[0] + '较少即' + p[1] + '较多，用加法：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' 粒（见「少」切勿相减！）。',
        { mode: 'fill', trap: '逆向比较见少反加' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, '花店卖出了 ' + out + ' 朵向日葵后，还余下 ' + left + ' 朵。花店【原来】有向日葵多少朵？',
        orig + ' 朵', [Math.abs(left - out) + ' 朵', (orig - 10) + ' 朵', (orig + 10) + ' 朵'],
        '把卖出和余下的合起来：' + out + ' ＋ ' + left + ' ＝ ' + orig + ' 朵！',
        { mode: 'fill', trap: '见卖出误减（求原数应用加）' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, '填空：□ － ' + a + ' ＝ ' + b + '，方格 □ 应填多少？',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        '被减数 ＝ 差 ＋ 减数 ＝ ' + b + ' ＋ ' + a + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '求被减数须用加法' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, '妈妈原有 ' + a + ' 只鸡蛋，今天再买了「一打」鸡蛋，现在共有鸡蛋多少只？',
        tot + ' 只', [(a + 6) + ' 只', (a + 10) + ' 只', (tot - 10) + ' 只'],
        '一打 ＝ 12 只；' + a + ' ＋ 12 ＝ ' + tot + ' 只！',
        { mode: 'fill', trap: '隐藏数量（一打＝12）' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '（应用题）小轩买了一盒 ' + a + ' 元的蜡笔、一本 ' + b + ' 元的画簿和一个 ' + c + ' 元的胶擦，共须付多少元？',
        tot + ' 元', [(a + b) + ' 元', (tot - 10) + ' 元', (tot + 10) + ' 元'],
        a + ' ＋ ' + b + ' ＋ ' + c + ' ＝ ' + (a + b) + ' ＋ ' + c + ' ＝ ' + tot + ' 元。',
        { mode: 'word', trap: '三个两位数连加多次进位' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '（思考题）在加法算式「3★ ＋ ▲7 ＝ 85」中（★ 和 ▲ 各代表一个数字），请问 ★ 和 ▲ 分别是多少？',
        '★ ＝ 8，▲ ＝ 4', ['★ ＝ 8，▲ ＝ 5', '★ ＝ 2，▲ ＝ 5', '★ ＝ 8，▲ ＝ 3'],
        '看个位：★ ＋ 7 尾数是 5，故 ★ ＝ 8（8 ＋ 7 ＝ 15 进 1）；看十位：3 ＋ ▲ ＋ 1 ＝ 8 → ▲ ＝ 4（验算 38 ＋ 47 ＝ 85）！',
        { mode: 'mc', trap: '直式字谜十位漏计进位 1' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '个位减个位、十位减十位：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        '个位对齐个位相减，十位不变：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        '只把十位相减，个位保留：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        '个位不够减向十位借 1 作 10：' + a + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        '个位借 1 变 ' + (u1 + 10) + ' － ' + u2 + ' ＝ ' + (u1 + 10 - u2) + '，十位退 1 后变 ' + (t1 - 1) + ' － ' + t2 + ' ＝ ' + (t1 - 1 - t2) + '，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, '计算：' + t + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        '借 1 个十变 10 － ' + b + ' ＝ ' + (10 - b) + '，十位退 1，得 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, '计算：' + t + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' － ' + b + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, '红气球有 ' + a + ' 个，蓝气球有 ' + b + ' 个，红气球比蓝气球多多少个？',
        diff + ' 个', [(a + b) + ' 个', (diff + 10) + ' 个', (diff - 10) + ' 个'],
        a + ' － ' + b + ' ＝ ' + diff + ' 个。', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, '一本图画书售 ' + p + ' 元，付 50 元，应找回多少元？',
        change + ' 元', [(change + 10) + ' 元', p + ' 元', (change - 1) + ' 元'],
        '50 － ' + p + ' ＝ ' + change + ' 元。', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' ＝',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        '十位退 1 后相减为 0 不必写出，答案是一位数 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, '计算：' + a + ' － ' + b + ' － ' + c + ' ＝',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' － ' + b + ' ＝ ' + (a - b) + '，再减 ' + c + ' ＝ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, '一本故事书共有 ' + tot + ' 页，小明已看了 ' + read + ' 页，还余多少页未看？',
        rem + ' 页', [(rem + 10) + ' 页', (tot + read) + ' 页', (rem - 1) + ' 页'],
        tot + ' － ' + read + ' ＝ ' + rem + ' 页。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, '计算：' + a + ' － ' + b + ' ＝（极高频陷阱：个位不够减要借十，切勿倒转用 ' + u2 + ' － ' + u1 + '！）',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        '个位 ' + u1 + ' 不够减 ' + u2 + '，须向十位借 1：' + a + ' － ' + b + ' ＝ ' + ans + '（倒转减会错算出 ' + wrong + '！）。',
        { mode: 'fill', trap: '退位减法倒转大减小' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, '计算：100 － ' + b + ' ＝（小心十位退位后变成 9！）',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '100 借位拆成 90 ＋ 10，个位 10 － ' + (b % 10) + '，十位 9 － ' + Math.floor(b / 10) + '，得 ' + ans + '。',
        { mode: 'fill', trap: '100 减两位数十位忘变 9' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + '有 ' + a + ' 元，比' + p[1] + '「多」' + diff + ' 元。' + p[1] + '有多少元？',
        b + ' 元', [(a + diff) + ' 元', (b + 10) + ' 元', (b - 10) + ' 元'],
        p[0] + '较多即' + p[1] + '较少：' + a + ' － ' + diff + ' ＝ ' + b + ' 元（切勿见「多」就加！）。',
        { mode: 'fill', trap: '逆向比较见多反减' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, '填空：' + a + ' － □ ＝ ' + b + '，方格 □ 应填多少？',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ ＝ ' + a + ' － ' + b + ' ＝ ' + x + '。',
        { mode: 'fill', trap: '未知减数误用加法' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, '妈妈今年 ' + mom + ' 岁，小晴今年 ' + kid + ' 岁。请问【5 年后】，妈妈比小晴大多少岁？',
        diff + ' 岁', [(diff + 5) + ' 岁', (diff - 5) + ' 岁', (diff + 10) + ' 岁'],
        '两人同时长大 5 岁，年龄差永远不变！' + mom + ' － ' + kid + ' ＝ ' + diff + ' 岁（切勿再加 5！）。',
        { mode: 'fill', trap: '年龄差不随年份改变' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, '爸爸付 50 元买了一杯 ' + p1 + ' 元的咖啡和一件 ' + p2 + ' 元的三明治，应找回多少元？',
        rem + ' 元', [(p1 + p2) + ' 元', (50 - p1) + ' 元', (rem + 10) + ' 元'],
        '50 － ' + p1 + ' － ' + p2 + ' ＝ ' + rem + ' 元。',
        { mode: 'fill', trap: '连减两物求找回' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '（应用题）文具店书包售 ' + p1 + ' 元，水壶售 ' + p2 + ' 元。妈妈带了 100 元买这两样物品，应找回多少元？',
        rem + ' 元', [(p1 + p2) + ' 元', (100 - p1) + ' 元', (rem + 10) + ' 元'],
        '100 － ' + p1 + ' － ' + p2 + ' ＝ ' + (100 - p1) + ' － ' + p2 + ' ＝ ' + rem + ' 元。',
        { mode: 'word', trap: '整百元连减两件物品' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '（思考题）在减法算式「7★ － 28 ＝ ▲5」中，★ 和 ▲ 各代表甚么数字？',
        '★ ＝ 3，▲ ＝ 4', ['★ ＝ 3，▲ ＝ 5', '★ ＝ 2，▲ ＝ 4', '★ ＝ 3，▲ ＝ 6'],
        '看个位：★ － 8 得 5，必向十位借 1 变 13 － 8 ＝ 5，故 ★ ＝ 3；十位 7 退 1 变 6，6 － 2 ＝ 4，故 ▲ ＝ 4（验算 73 － 28 ＝ 45）！',
        { mode: 'mc', trap: '减法字谜十位忘减退位 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, '看附图直尺，这枝蜡笔长多少厘米（cm）？',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        '左端对准 0 cm，右端对准 ' + len + ' cm，长度是 ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, '蜡笔') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, '香港常用的长度单位「厘米」，它的英文简写是甚么？',
        'cm', ['kg', 'mL', 'km'],
        '厘米的简写是 cm（centimetre）。', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, '下列哪一件物件的长度最接近「1 厘米（1 cm）」？',
        '小学生手指甲的阔度', ['一辆巴士的长度', '课室黑板的长度', '一张书桌的高度'],
        '手指甲阔度约 1 厘米，是认识 1 cm 的好帮手！', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, '看附图直尺，这枝铅笔的长度是多少厘米？',
        len + ' 厘米', [(len + 1) + ' 厘米', (len - 1) + ' 厘米', '9 厘米'],
        '由 0 cm 量至 ' + len + ' cm，即 ' + len + ' 厘米。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, '铅笔') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, '红纸条长 ' + a + ' cm，黄纸条长 ' + b + ' cm，两条接连起来（不重叠）共长多少 cm？',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' ＋ ' + b + ' ＝ ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, '甲丝带长 ' + a + ' 厘米，乙丝带长 ' + b + ' 厘米，甲丝带比乙丝带长多少厘米？',
        diff + ' 厘米', [(a + b) + ' 厘米', (diff + 1) + ' 厘米', (diff - 1) + ' 厘米'],
        a + ' － ' + b + ' ＝ ' + diff + ' 厘米。', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, '一条彩带原长 ' + a + ' cm，剪去 ' + cut + ' cm 后，还余下多少 cm？',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' － ' + cut + ' ＝ ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, '用直尺量度一支铅笔的长度时，铅笔的一端应该对准哪里最方便直接读数？',
        '对准「0」刻度线（且直尺要放平紧贴铅笔）',
        ['对准「1」刻度线直接读右端数字', '把直尺斜斜地放', '对准直尺最边缘没有刻度的胶边'],
        '一般量度应把物件一端对齐「0」刻度线并放平直尺！', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, '红笔长 12 cm，蓝笔长 9 cm，绿笔长 15 cm。哪一枝笔最长？哪一枝最短？',
        '绿笔最长，蓝笔最短', ['绿笔最长，红笔最短', '红笔最长，蓝笔最短', '蓝笔最长，绿笔最短'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, '小明用「手拃」量书桌是 5 拃，爸爸用手拃量同一张书桌是 3 拃。为甚么结果不同？',
        '因为每个人的手掌大小不同，需要用统一的标准单位（如厘米）量度',
        ['因为书桌缩水了', '因为爸爸数错了', '因为小明量错了'],
        '自订单位每人长短不一，所以必须用「厘米（cm）」等标准单位！', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, '每个万字夹长 3 cm，排成一行的 ' + n + ' 个万字夹刚好和一枝牙刷一样长。这枝牙刷长多少 cm？',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' 个 3 cm 相加 ＝ ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, '一块普通小橡皮擦的长度大约是多少厘米？',
        '4 厘米', ['40 厘米', '100 厘米', '0 厘米'],
        '普通橡皮擦长约 3 至 5 厘米。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, '看附图，这把尺左边断了！橡皮擦从「' + start + ' cm」对起，右端对准「' + end + ' cm」。橡皮擦实际长多少 cm？',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        '断尺量度必用「终点减起点」：' + end + ' － ' + start + ' ＝ ' + len + ' cm（切勿直接读右端数字 ' + end + ' cm！）。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, '橡皮擦'), trap: '断尺量度误读终点刻度' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, '看附图，小朗把直尺的「1 cm」对准铅笔左端，右端停在「' + end + ' cm」。这枝铅笔实际长多少 cm？',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        '从 1 cm 起量不是从 0 起量！实际长度 ＝ ' + end + ' － 1 ＝ ' + len + ' cm！',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, '铅笔'), trap: '从 1 cm 起量忘减 1' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, '两条棉绳左右两端都对齐在 0 cm 和 8 cm 之间，但甲绳是「拉直的」，乙绳是「弯弯曲曲的」。哪一条绳子实际较长？',
        '乙绳（弯曲的）较长', ['两条一样长', '甲绳（拉直的）较长', '无法判断'],
        '弯曲的乙绳如果拉直一定会超过 8 cm，故乙绳实际较长！',
        { mode: 'mc', trap: '两端对齐但弯曲的绳较长' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, '从学校走到公园有 3 条路：路 A 是笔直的，路 B 和路 C 都是弯弯曲曲的。哪一条路的距离最短？',
        '路 A（笔直的路）', ['路 B', '路 C', '三条一样短'],
        '两点之间以「直线」距离最短！',
        { mode: 'mc', trap: '两点间直线最短' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, '红绳长 ' + a + ' cm，比蓝绳「短」' + diff + ' cm。蓝绳长多少 cm？',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        '红绳较短即蓝绳较长：' + a + ' ＋ ' + diff + ' ＝ ' + b + ' cm（见「短」切勿相减！）。',
        { mode: 'fill', trap: '逆向比较见短反加' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, '铅笔比橡皮擦长，直尺比铅笔长。这三件文具中哪一件【最短】？',
        '橡皮擦', ['铅笔', '直尺', '一样长'],
        '直尺 ＞ 铅笔 ＞ 橡皮擦，故橡皮擦最短。',
        { mode: 'mc', trap: '三物传递比较反问最短' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '（应用题）万字夹从 2 cm 量到 6 cm，蜡笔从 3 cm 量到 9 cm。蜡笔比万字夹长多少 cm？',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        '万字夹长 6 － 2 ＝ 4 cm；蜡笔长 9 － 3 ＝ 6 cm；蜡笔长 6 － 4 ＝ 2 cm！',
        { mode: 'word', trap: '双断尺分别相减再比较' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '（思考题）把一条丝带对折成一样长的两半后，用直尺量得长度是 ' + half + ' 厘米。这条丝带拉开原来长多少厘米？',
        full + ' 厘米', [half + ' 厘米', (half + 2) + ' 厘米', (half - 2) + ' 厘米'],
        '对折成两半各长 ' + half + ' 厘米，拉开原长 ＝ ' + half + ' ＋ ' + half + ' ＝ ' + full + ' 厘米！',
        { mode: 'word', trap: '对折丝带还原双倍原长' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, '1 个「1 元」硬币可以换成多少个「1 角」硬币？',
        '10 个', ['2 个', '5 个', '100 个'],
        '1 元 ＝ 10 角，故可换 10 个 1 角硬币。', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 个「1 元」硬币刚好可以换成多少个「' + (is5 ? '5 角' : '2 角') + '」硬币？',
        is5 ? '2 个' : '5 个', is5 ? ['5 个', '10 个', '1 个'] : ['2 个', '10 个', '4 个'],
        is5 ? '5 角 ＋ 5 角 ＝ 10 角 ＝ 1 元（2 个）。' : '5 个 2 角 ＝ 10 角 ＝ 1 元。', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, '在香港流通的硬币中，哪一种面值的硬币边缘是特别的「波浪形（十二边波浪边）」？',
        '2 元', ['1 元', '5 元', '10 元'],
        '香港的 2 元硬币（以及 2 角硬币）采用波浪形边缘，方便分辨！', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, '香港哪一种硬币是外圈银色、内圈金色的「双色硬币」，而且面值最大？',
        '10 元', ['5 元', '2 元', '1 元'],
        '10 元硬币是香港最大面值的金银双色硬币。', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 个「10 元」硬币可以换成多少个「' + (is5 ? '5 元' : '2 元') + '」硬币？',
        is5 ? '2 个' : '5 个', is5 ? ['5 个', '10 个', '4 个'] : ['2 个', '10 个', '4 个'],
        is5 ? '5 ＋ 5 ＝ 10 元，换 2 个。' : '5 个 2 元 ＝ 10 元，换 5 个。', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, '钱罂内有 ' + n5 + ' 个 5 元、' + n2 + ' 个 2 元和 ' + n1 + ' 个 1 元硬币，共有多少元？',
        tot + ' 元', [(n5 + n2 + n1) + ' 元', (tot + 2) + ' 元', (tot - 1) + ' 元'],
        (n5 * 5) + ' ＋ ' + (n2 * 2) + ' ＋ ' + n1 + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, '桌上有 1 个 5 角、1 个 2 角和 1 个 1 角硬币，合共有多少角？',
        totC + ' 角', ['3 角', '10 角', '7 角'],
        '5 ＋ 2 ＋ 1 ＝ 8 角。', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, '一块橡皮擦售 ' + p + ' 元，小明付 1 个 10 元硬币，应找回多少元？',
        change + ' 元', [p + ' 元', (change + 1) + ' 元', (10 + p) + ' 元'],
        '10 － ' + p + ' ＝ ' + change + ' 元。', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, '一个面包售 ' + p1 + ' 元，一盒牛奶售 ' + p2 + ' 元，共须付多少元？',
        tot + ' 元', [Math.abs(p1 - p2) + ' 元', (tot + 1) + ' 元', (tot - 1) + ' 元'],
        p1 + ' ＋ ' + p2 + ' ＝ ' + tot + ' 元。', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, '以下哪一个是香港【没有】的硬币面值？',
        '3 元', ['2 元', '5 角', '2 角'],
        '香港硬币有 1 角、2 角、5 角、1 元、2 元、5 元、10 元，没有 3 元硬币。', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '1 个 ' + d + ' 元硬币和 1 个 ' + c + ' 角硬币合起来是多少？',
        d + ' 元 ' + c + ' 角', [(d + c) + ' 元', (d + c) + ' 角', c + ' 元 ' + d + ' 角'],
        '元和角分开读写，合共 ' + d + ' 元 ' + c + ' 角（切勿把 ' + d + ' ＋ ' + c + ' 直接相加！）。', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' 个「5 元」硬币合共等于多少元？',
        (n * 5) + ' 元', [(n + 5) + ' 元', (n * 2) + ' 元', (n * 10) + ' 元'],
        n + ' 个 5 相加 ＝ ' + (n * 5) + ' 元。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, '小明有「5 个 1 角」硬币，小晴有「1 个 1 元」硬币。谁的钱较多？多多少角？',
        '小晴较多，多 5 角', ['小明较多，因为他有 5 个硬币', '两人一样多', '小晴较多，多 1 角'],
        '小明有 5 角，小晴有 1 元 ＝ 10 角，小晴比小明多 10 － 5 ＝ 5 角（不可只数硬币个数！）。',
        { mode: 'mc', trap: '以硬币个数误判金额大小' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, '3 个「5 角」硬币合起来共有多少元多少角？',
        '1 元 5 角', ['15 元', '3 元 5 角', '8 角'],
        '5 角 ＋ 5 角 ＋ 5 角 ＝ 15 角 ＝ 1 元 5 角！',
        { mode: 'mc', trap: '15 角须进位写成 1 元 5 角' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, '一粒糖售 ' + c + ' 角，嘉欣付了 1 个「1 元」硬币，应找回多少角？',
        ch + ' 角', [(c - 1) + ' 角', '1 元 ' + c + ' 角', (10 + c) + ' 角'],
        '把 1 元换作 10 角：10 角 － ' + c + ' 角 ＝ ' + ch + ' 角！',
        { mode: 'fill', trap: '元减角须先化 10 角' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, '一本练习簿售 ' + p + ' 元，志豪付了【2 个 5 元】硬币，应找回多少元？',
        ch + ' 元', [(p - 5) + ' 元', (ch + 5) + ' 元', p + ' 元'],
        '2 个 5 元 ＝ 10 元；找回 10 － ' + p + ' ＝ ' + ch + ' 元。',
        { mode: 'fill', trap: '多枚硬币先合算总付款' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, '用香港硬币刚好凑出「8 元」，【最少】需要多少个硬币？',
        '3 个（5 元、2 元、1 元各 1 个）', ['4 个（4 个 2 元）', '8 个（8 个 1 元）', '2 个（5 元和 3 元）'],
        '香港没有 3 元硬币，故最少用 5 元 ＋ 2 元 ＋ 1 元 ＝ 3 个硬币！',
        { mode: 'mc', trap: '凑最少硬币个数（无 3 元币）' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, '小朗有 15 元，想买一枝 ' + p1 + ' 元的笔和一盒 ' + p2 + ' 元的橡皮擦。他带的钱够吗？还差多少元？',
        '不够，还差 ' + need + ' 元', ['够，余下 ' + need + ' 元', '不够，还差 3 元', '刚刚好'],
        '9 ＋ 8 ＝ 17 元 ＞ 15 元，还差 17 － 15 ＝ ' + need + ' 元。',
        { mode: 'mc', trap: '两物合计与现款比较' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '（思考题）钱包里有 1 个 5 元、3 个 2 元和 4 个 1 元，要刚好付「7 元」而且不找赎，下列哪一种付法【不正确】？',
        '1 个 5 元 ＋ 2 个 2 元',
        ['1 个 5 元 ＋ 1 个 2 元', '3 个 2 元 ＋ 1 个 1 元', '1 个 5 元 ＋ 2 个 1 元'],
        '1 个 5 元 ＋ 2 个 2 元 ＝ 9 元（不是 7 元！），其余三种刚好等于 7 元！',
        { mode: 'mc', trap: '多种硬币组合凑定额' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '（应用题）每粒鱼蛋串售 ' + p + ' 元，小晴买了 2 串，付 1 个 10 元硬币，应找回多少元？',
        change + ' 元', ['6 元', '8 元', '4 元'],
        '2 串共 4 ＋ 4 ＝ 8 元；找回 10 － 8 ＝ ' + change + ' 元。',
        { mode: 'word', trap: '买两件相同物品再找回' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, '看附图钟面，现在是几时？',
        h + ' 时正', [h + ' 时半', '12 时正', (h === 11 ? 10 : h + 1) + ' 时正'],
        '长针（分针）指著 12，短针（时针）指著 ' + h + '，是 ' + h + ' 时正。',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, '看附图钟面，现在是几时？',
        h + ' 时半', [h + ' 时正', (h + 1) + ' 时半', '6 时正'],
        '长针指著 6，短针刚好在 ' + h + ' 和 ' + (h + 1) + ' 正中间，是 ' + h + ' 时半！',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, '在传统指针时钟上，较「短」的针和较「长」的针分别称为甚么？',
        '短的是时针，长的是分针', ['短的是分针，长的是时针', '两条都叫时针', '短的是秒针，长的是时针'],
        '记口诀：「短胖是时针，长瘦是分针」。', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, '每当钟面显示「几时整」（整点）时，分针一定指著哪一个数字？',
        '12', ['6', '3', '9'],
        '整点时分针必定指向正上方的 12。', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, '每当钟面显示「几时半」时，分针一定指著哪一个数字？',
        '6', ['12', '3', '9'],
        '半点时分针刚好走完半圈指向正下方的 6。', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, '看附图，时针和分针完全重叠并一起指著「12」，现在是几时？',
        '12 时正', ['12 时半', '6 时正', '1 时正'],
        '时针与分针同指 12，是 12 时正！',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, '看附图，分针指 12、时针指 6，两针成一条垂直线，现在是几时？',
        '6 时正', ['12 时半', '6 时半', '12 时正'],
        '分针指 12 是整点，时针指 6，故是 6 时正。',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, '现在是 ' + h + ' 时正，1 小时后是几时？',
        (h + 1) + ' 时正', [h + ' 时半', (h + 2) + ' 时正', (h - 1) + ' 时正'],
        h + ' ＋ 1 ＝ ' + (h + 1) + ' 时正。', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, '故事时间在 ' + h + ' 时半开始，2 小时后结束，结束时间是几时？',
        (h + 2) + ' 时半', [(h + 2) + ' 时正', (h + 1) + ' 时半', (h + 3) + ' 时半'],
        '经过 2 小时，分针不变、时针加 2：' + (h + 2) + ' 时半。', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, '图书馆由 ' + h1 + ' 时正开放至 ' + h2 + ' 时正，一共开放了多少小时？',
        dur + ' 小时', [(dur + 1) + ' 小时', (dur - 1) + ' 小时', h2 + ' 小时'],
        h2 + ' － ' + h1 + ' ＝ ' + dur + ' 小时。', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, '现在是 ' + h + ' 时正，再过「半小时」后是几时？',
        h + ' 时半', [(h + 1) + ' 时正', (h + 1) + ' 时半', (h - 1) + ' 时半'],
        h + ' 时正过半小时就是 ' + h + ' 时半。', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, '附图显示小明早上准时回到学校上课的时间，是几时？',
        '8 时正', ['8 时半', '12 时正', '9 时正'],
        '分针指 12，时针指 8，是 8 时正。',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, '看附图，短针停在「' + h + '」和「' + (h + 1) + '」正中间，长针指著 6。现在是几时？（小心勿读成 ' + (h + 1) + ' 时半！）',
        h + ' 时半', [(h + 1) + ' 时半', h + ' 时正', (h + 1) + ' 时正'],
        '时针刚走过 ' + h + ' 还未到 ' + (h + 1) + '，故必须读刚走过的数——' + h + ' 时半！',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: '半点误读成后面较大数字' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, '看附图，短针在「12」和「1」之间，长针指著 6。现在是几时？（极高频陷阱！）',
        '12 时半', ['1 时半', '6 时正', '12 时正'],
        '时针刚走过 12、未到 1，所以是「12 时半」（切勿见 1 较小就读 1 时半！）。',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: '12 时半误读成 1 时半' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, '现在是 ' + h + ' 时半，再过「半小时」后会是几时？',
        (h + 1) + ' 时正', [h + ' 时正', (h + 1) + ' 时半', (h + 2) + ' 时正'],
        '半小时 ＋ 半小时 ＝ 1 小时，分针由 6 走到 12 变成整点：' + (h + 1) + ' 时正！',
        { mode: 'mc', trap: '半点加半小时进位成下一个整点' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, '看附图钟面，长针指著 6，短针指在 6 和 7 之间，现在是几时？',
        '6 时半', ['7 时半', '6 时正', '12 时半'],
        '时针刚过 6、分针指 6，是 6 时半。',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: '6 时半与 6 时正混淆' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, '现在是「1 时正」，请问【1 小时前】是几时？',
        '12 时正', ['0 时正', '2 时正', '11 时正'],
        '钟面上 1 的前一格是 12，故 1 小时前是 12 时正！',
        { mode: 'mc', trap: '1 时前 1 小时跨 12 循环' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + '和' + p[1] + '在 2 时正同时出发去公园，' + p[0] + '在 2 时半到达，' + p[1] + '在 3 时正到达。谁行得较快？',
        p[0] + '较快', [p[1] + '较快', '两人一样快', '无法比较'],
        p[0] + '只用了半小时便到达，' + p[1] + '用了 1 小时，早到／用时少代表较快！',
        { mode: 'mc', trap: '较早到达代表速度较快' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '（应用题）午间派对在「11 时半」开始，历时 2 小时，派对会在几时结束？',
        '1 时半', ['13 时正', '12 时半', '2 时半'],
        '11 时半 → 12 时半（过 1 小时）→ 1 时半（过 2 小时）！',
        { mode: 'mc', trap: '跨 12 时钟面循环' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '（思考题）附图的时钟【慢了半小时】，现在的正确时间应该是几时？',
        (h + 1) + ' 时正', [h + ' 时正', (h + 1) + ' 时半', (h - 1) + ' 时半'],
        '钟面显示 ' + h + ' 时半，因为慢了半小时，要把正确时间拨快半小时 → ' + (h + 1) + ' 时正！',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: '钟慢了求正确时间须拨快' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);


/* ============================================================================
   P1 Topics 11–15（每課 20 種獨立參數化題型 ＝ 100 種題型）
   - 11: MATH-P1-11-CALENDAR  時間（二）：星期與月曆閱讀
   - 12: MATH-P1-12-SOLIDS    立體圖形（角柱、圓柱、角錐、圓錐、球體）
   - 13: MATH-P1-13-SHAPES2D  平面圖形（圓、三角、四邊、五邊、六邊形）
   - 14: MATH-P1-14-LINES     直線與曲線
   - 15: MATH-P1-15-POSITION  基本方向與相對位置（上、下、左、右、之間）
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var B = root.LM_MATH_BANKS_BY_LANG['zh-CN'];
  B.P1 = B.P1 || {};

  var DOWS = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
  function pickOtherDows(idx, count) {
    var pool = [];
    for (var i = 0; i < 7; i++) if (i !== idx) pool.push(DOWS[i]);
    for (var j = pool.length - 1; j > 0; j--) {
      var k = H.ri(0, j), tmp = pool[j]; pool[j] = pool[k]; pool[k] = tmp;
    }
    return pool.slice(0, count);
  }

  // =========================================================================
  // 11. MATH-P1-11-CALENDAR：時間（二）：星期與月曆閱讀（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-11-CALENDAR'] = [
    function () { // T01 一星期有多少天
      return H.mkQ(1, '一星期共有多少天？',
        '7 天', ['5 天', '6 天', '10 天'],
        '一星期由星期日至星期六，共有 7 天。', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, '一年共有多少个月？',
        '12 个月', ['10 个月', '7 个月', '14 个月'],
        '一年由一月至十二月，共有 12 个月。', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, '今天是' + DOWS[d] + '，明天是星期几？',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + '的下一天是' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, '今天是' + DOWS[d] + '，昨天是星期几？',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + '的前一天是' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, '在' + DOWS[before] + '和' + DOWS[after] + '之间的是哪一天？',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        '顺序是' + DOWS[before] + '、' + DOWS[d] + '、' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' 月的' + (askNext ? '下一个月' : '上一个月') + '是几月？',
        ans + ' 月', [w1 + ' 月', w2 + ' 月', m + ' 月'],
        m + ' 月' + (askNext ? '之后是 ' : '之前是 ') + ans + ' 月。', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' 月是大月，这个月共有多少天？',
        '31 天', ['30 天', '28 天', '29 天'],
        '一、三、五、七、八、十、十二月都是大月，每月有 31 天。', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' 月是小月，这个月共有多少天？',
        '30 天', ['31 天', '28 天', '29 天'],
        '四、六、九、十一月都是小月，每月有 30 天。', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, '观察下方 ' + m + ' 月月历，' + m + ' 月 1 日是星期几？',
        DOWS[sd], wr,
        '在月历找出数字「1」所属的一栏，对上便是' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, '观察下方 ' + m + ' 月月历，' + m + ' 月 ' + day + ' 日是星期几？',
        DOWS[ansDow], wr,
        '找出 ' + day + ' 日所属的直栏，对应上方为' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, '观察下方 ' + m + ' 月月历，这个月第一个' + DOWS[targetDow] + '是几日？',
        firstDay + ' 日', [(firstDay + 7) + ' 日', (firstDay + 1) + ' 日', (firstDay === 1 ? 2 : firstDay - 1) + ' 日'],
        '看' + DOWS[targetDow] + '一栏最上面的日期，是 ' + firstDay + ' 日。',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, '小息展览举行 1 星期又多 ' + extra + ' 天，合共举行了多少天？',
        tot + ' 天', [(extra + 5) + ' 天', (tot + 1) + ' 天', (tot - 1) + ' 天'],
        '1 星期 ＝ 7 天，7 ＋ ' + extra + ' ＝ ' + tot + ' 天。', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, '观察下方月历，' + m + ' 月 ' + d1 + ' 日是' + DOWS[dow] + '，下一个' + DOWS[dow] + '是 ' + m + ' 月几日？',
        d2 + ' 日', [(d1 + 6) + ' 日', (d1 + 8) + ' 日', (d1 + 10) + ' 日'],
        '每过一星期加 7 天：' + d1 + ' ＋ 7 ＝ ' + d2 + ' 日（切勿误加 6 或 10！）。',
        { mode: 'fill', trap: '下星期误加 6 天或 10 天', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '【昨天】是' + DOWS[yest] + '，请问【明天】是星期几？',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        '昨天是' + DOWS[yest] + ' → 今天是' + DOWS[today] + ' → 明天是' + DOWS[tom] + '（勿只加 1 天答今天！）。',
        { mode: 'mc', trap: '昨天问明天漏加今天' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '【明天】是' + DOWS[tom] + '，请问【昨天】是星期几？',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        '明天是' + DOWS[tom] + ' → 今天是' + DOWS[today] + ' → 昨天是' + DOWS[yest] + '（要倒数 2 天！）。',
        { mode: 'mc', trap: '明天问昨天只倒数 1 天' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? '闰年' : '平年') + '的 2 月有多少天？',
        (isLeap ? '29 天' : '28 天'), [(isLeap ? '28 天' : '29 天'), '30 天', '31 天'],
        '2 月是最短的月份，平年有 28 天，闰年有 29 天（绝不是 30 天！）。',
        { mode: 'mc', trap: '误以为二月有 30 天或混淆平闰年' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + '由' + DOWS[sd] + '开始（包括' + DOWS[sd] + '），连续去游泳 ' + dur + ' 天，最后一天是星期几？',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        '由' + DOWS[sd] + '当第 1 天逐日数 ' + dur + ' 天，最后一天是' + DOWS[endDow] + '（小心不可直接加 ' + dur + '！）。',
        { mode: 'mc', trap: '连续天数未把第一天算在内' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, '12 月的下一个月是哪一个月？',
          '1 月', ['13 月', '11 月', '2 月'],
          '一年只有 12 个月，12 月之后就踏入新一年的 1 月（没有 13 月！）。',
          { mode: 'mc', trap: '12 月之后误答 13 月' });
      }
      return H.mkQ(2, '1 月的上一个月是哪一个月？',
        '12 月', ['0 月', '2 月', '11 月'],
        '1 月之前是上一年的 12 月（没有 0 月！）。',
        { mode: 'mc', trap: '1 月之前误答 0 月' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5 个' : '4 个';
      return H.mkQ(3, m + ' 月共有 31 天，且 1 日是' + DOWS[sd] + '（见下图）。这整个 ' + m + ' 月共有多少个' + DOWS[target] + '？',
        ans, [askFive ? '4 个' : '5 个', '3 个', '6 个'],
        '由 1 日起每加 7 天推算：1、8、15、22、29 日都是' + DOWS[sd] + '（共 5 个），而' + DOWS[(sd + 4) % 7] + '落在 5、12、19、26 日（共 4 个）。',
        { mode: 'mc', trap: '高阶月历全月推算（29/30/31 日多出第 5 个）', svg: H.SVG1.miniCal(m + ' 月', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '【后天】是' + DOWS[d] + '。由【今天】起再过 ' + k + ' 天是星期几？',
        DOWS[ans], wr,
        '后天是' + DOWS[d] + ' → 先倒推 2 天得今天是' + DOWS[today] + '，再加 ' + k + ' 天是' + DOWS[ans] + '！',
        { mode: 'mc', trap: '未先求出「今天」就直接由后天起算' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, '下图是什么立体图形？',
        '角柱', ['圆柱', '角锥', '球体'],
        '上下两个底面大小形状相同，侧面是平平的四边形，这是角柱。',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, '下图是什么立体图形？',
        '圆柱', ['角柱', '圆锥', '球体'],
        '上下两个底面是相同大小的圆形，中间是曲面，这是圆柱。',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, '下图是什么立体图形？',
        '角锥', ['角柱', '圆锥', '圆柱'],
        '有一个尖顶，全部面都是平面（侧面是三角形），这是角锥。',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, '下图是什么立体图形？',
        '圆锥', ['角锥', '圆柱', '球体'],
        '有一个尖顶、一个圆形底面和弯曲侧面，这是圆锥。',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, '下图是什么立体图形？',
        '球体', ['圆柱', '圆锥', '角柱'],
        '整个表面都是圆滑的曲面，没有平面也没有尖顶，这是球体。',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['篮球', '乒乓球', '足球', '玻璃弹珠']);
      return H.mkQ(1, '「' + obj + '」的形状最接近哪一种立体图形？',
        '球体', ['圆柱', '圆锥', '角柱'],
        obj + '圆滚滚的，属于球体。', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['汽水罐', '卷筒厕纸', '圆筒形薯片罐', '圆形电池']);
      return H.mkQ(1, '「' + obj + '」的形状最接近哪一种立体图形？',
        '圆柱', ['角柱', '圆锥', '球体'],
        obj + '上下都是圆形平面，中间是曲面，属于圆柱。', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['盒装纸巾', '鞋盒', '魔术方块', '长方体砖头']);
      return H.mkQ(1, '「' + obj + '」的形状最接近哪一种立体图形？',
        '角柱', ['圆柱', '角锥', '圆锥'],
        obj + '全是平面且上下底面相同，属于角柱。', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['雪糕筒', '生日尖顶帽', '马路旁的交通雪糕筒', '圣诞树尖帽']);
      return H.mkQ(1, '「' + obj + '」的形状最接近哪一种立体图形？',
        '圆锥', ['角锥', '圆柱', '球体'],
        obj + '底部是圆形、顶部尖尖的，属于圆锥。', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, '在平桌上轻轻一推，哪一种立体图形最容易向【任何方向】滚动？',
        '球体', ['角柱', '角锥', '正方体'],
        '球体全身都是曲面，没有平面，最容易向四面八方滚动。', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? '角柱' : '角锥';
      return H.mkQ(1, '以下哪一种立体图形【全部都是平面】，完全没有曲面？',
        ans, ['圆柱', '圆锥', '球体'],
        ans + '所有面都是平平的平面；圆柱、圆锥、球体都有曲面。', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, '一个圆柱有多少个【平面】？',
        '2 个', ['1 个', '0 个', '3 个'],
        '圆柱只有顶部和底部共 2 个圆形平面，中间则是 1 个曲面。', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, '关于下图的「圆柱」，以下哪一句说法是【正确】的？',
        '把平面放下面可以稳稳叠起，把曲面横放可以滚动',
        ['完全不能滚动，只能叠起', '只能滚动，绝对不能稳稳站立', '有一个尖尖的顶'],
        '圆柱有 2 个平面和 1 个曲面：立着可叠高、横放可滚动！',
        { mode: 'mc', trap: '以为圆柱只能滚动或只能叠起', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, '角锥和圆锥都有一个尖顶，但哪一种立体【完全没有曲面】？',
        '角锥', ['圆锥', '两者都没有曲面', '两者都有曲面'],
        '角锥的侧面和底面全都是平面；圆锥的侧面是曲面！',
        { mode: 'mc', trap: '混淆角锥与圆锥有没有曲面', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['圆锥', 'cone', '把雪糕筒（圆锥）尖顶向下倒转拿着'],
        ['圆柱', 'cylinder', '把汽水罐（圆柱）横着平放在桌上'],
        ['角柱', 'prism', '把盒装纸巾（角柱）直立竖起来放']
      ]);
      var others = ['角柱', '圆柱', '圆锥', '球体'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + '，它现在属于哪一种立体图形？',
        pair[0], others,
        '改变摆放方向不会改变立体的形状，它仍然是' + pair[0] + '！',
        { mode: 'mc', trap: '摆放方向改变误以为换了立体类别', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, '一个球体有多少个【平面】？',
        '0 个', ['1 个', '2 个', '4 个'],
        '球体整个表面都是曲面，没有任何平面，所以平面数量是 0 个！',
        { mode: 'mc', trap: '误把球体的 1 个曲面当成 1 个平面' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, '小朋友想用积木叠高塔，以下哪一种立体【最不适合】放在最底层来放其他积木在上面？',
        '球体', ['正方体（角柱）', '长方体（角柱）', '直立的圆柱'],
        '球体没有平面，放在最底层会滚走，无法稳稳承托上面的积木！',
        { mode: 'mc', trap: '未考虑承托面必须是平面' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, '「圆柱」和「圆锥」有什么共同点？',
        '两者都有圆形底面和曲面',
        ['两者都有尖顶', '两者都有 2 个平面', '两者全都由平面组成'],
        '圆柱和圆锥都有曲面及圆形平面底（圆柱有 2 个圆底无尖顶，圆锥有 1 个圆底和 1 个尖顶）。',
        { mode: 'mc', trap: '混淆柱体与锥体的共同特征' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + '用了 ' + nPrism + ' 个角柱、' + nPyr + ' 个角锥、' + nCyl + ' 个圆柱、' + nCone + ' 个圆锥和 ' + nSph + ' 个球体砌城堡。其中【有曲面】的立体共有多少个？',
        curved + ' 个', [tot + ' 个', (nCyl + nSph) + ' 个', (nPrism + nPyr) + ' 个'],
        '有曲面的是圆柱、圆锥和球体：' + nCyl + ' ＋ ' + nCone + ' ＋ ' + nSph + ' ＝ ' + curved + ' 个（角柱和角锥全都是平面，不计在内！）。',
        { mode: 'fill', trap: '高阶分类筛选：漏算圆锥或误加角柱角锥' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: '它有 1 个尖顶，底面是平的圆形，侧面弯弯的', ans: '圆锥', wr: ['角锥', '圆柱', '球体'] },
        { clue: '它没有尖顶，有 2 个大小相同的圆形平面，横放会滚动', ans: '圆柱', wr: ['圆锥', '角柱', '球体'] },
        { clue: '它有 1 个尖顶，摸起来全都是平面，完全没有曲面', ans: '角锥', wr: ['圆锥', '角柱', '圆柱'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, '神秘箱内有一个立体。小明伸手进去摸后说：「' + r.clue + '。」这个立体是什么？',
        r.ans, r.wr,
        '根据线索「' + r.clue + '」，可推理出这一定是' + r.ans + '！',
        { mode: 'mc', trap: '高阶综合特征推理' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, '下图是什么平面图形？',
        '三角形', ['四边形', '五边形', '圆形'],
        '图形由 3 条直线围成，有 3 只角，是三角形。',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, '下图是什么平面图形？',
        '四边形', ['三角形', '五边形', '六边形'],
        '图形由 4 条直线围成，是四边形。',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, '数一数直边的数量，下图是什么平面图形？',
        '五边形', ['四边形', '六边形', '三角形'],
        '数出有 5 条直边，所以是五边形。',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, '数一数直边的数量，下图是什么平面图形？',
        '六边形', ['五边形', '四边形', '三角形'],
        '数出有 6 条直边，所以是六边形。',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, '下图是什么平面图形？',
        '圆形', ['球体', '三角形', '四边形'],
        '这是平面的圆形（注意：球体是立体，平面才叫圆形）。',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['三角形', 3], ['四边形', 4], ['五边形', 5], ['六边形', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' 条'; });
      return H.mkQ(1, '一个' + p[0] + '有多少条直边？',
        p[1] + ' 条', wr,
        p[0] + '由 ' + p[1] + ' 条直边围成。', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['三角形', 3], ['四边形', 4], ['五边形', 5], ['六边形', 6]]);
      var wr = ['三角形', '四边形', '五边形', '六边形'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, '一个封闭的平面图形刚好由 ' + p[1] + ' 条直线围成，它是什么图形？',
        p[0], wr,
        '由 ' + p[1] + ' 条直线围成的封闭图形是' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, '一个圆形有多少条【直边】？',
        '0 条', ['1 条', '2 条', '4 条'],
        '圆形只由 1 条闭合曲线围成，没有直边（0 条）。', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['八达通卡表面', '四边形', ['三角形', '圆形', '五边形']],
        ['一元硬币表面', '圆形', ['四边形', '三角形', '六边形']],
        ['文具三角尺表面', '三角形', ['四边形', '圆形', '五边形']],
        ['蜂巢的每一小格', '六边形', ['四边形', '三角形', '圆形']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '「' + it[0] + '」的形状是什么？',
        it[1], it[2],
        it[0] + '的形状是' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: '三角形', 4: '四边形', 5: '五边形', 6: '六边形' };
      var wr = ['三角形', '四边形', '五边形', '六边形'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, '用 ' + n + ' 支直饮管首尾相接围成一个封闭图形，会围成什么形？',
        map[n], wr,
        n + ' 支直饮管即 ' + n + ' 条直边，可围成' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['三角形', 3], ['五边形', 5], ['六边形', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' 只'; });
      return H.mkQ(1, '在钉子板上用橡筋围出一个' + p[0] + '，它共有多少只角？',
        p[1] + ' 只', wr,
        p[0] + '有 ' + p[1] + ' 条边和 ' + p[1] + ' 只角。', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['五边形', '六边形', '三角形', '圆形']);
      return H.mkQ(1, '以下哪一个是【平面图形】（不是立体）？',
        ans, ['球体', '圆柱', '角锥'],
        ans + '是平面图形；球体、圆柱和角锥都是立体图形。', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['圆柱', 'cylinder', '圆形', ['三角形', '四边形', '五边形']],
        ['圆锥', 'cone', '圆形', ['三角形', '四边形', '六边形']],
        ['长方体（四角柱）', 'prism', '四边形', ['圆形', '三角形', '五边形']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, '把一个「' + c[0] + '」的平面底沾上印泥，印在白纸上，会印出什么平面图形？',
        c[2], c[3],
        c[0] + '的底面是' + c[2] + '，所以印出来的图形是' + c[2] + '！',
        { mode: 'mc', trap: '混淆立体名称与底面平面形状', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, '把一个正方形斜斜地旋转摆放（尖角朝上），它现在还是四边形吗？',
        '是，它仍然是正方形（也是四边形）',
        ['不是，它变成了三角形', '不是，它变成了五边形', '不是，它变成了圆形'],
        '旋转图形不会改变边的数量与形状，它依然是正方形／四边形！',
        { mode: 'mc', trap: '误以为正方形斜放后不是正方形／四边形' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, '小敏画了 4 条直线，但其中两条线没有连接起来（留下了一个缺口）。这个图形是四边形吗？',
        '不是，因为它没有封闭',
        ['是，因为有 4 条直线', '是，因为有直边', '是，它是五边形'],
        '多边形必须由直线【首尾相接、完全封闭】围成，有缺口就不算四边形！',
        { mode: 'mc', trap: '忽略多边形必须封闭的条件' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, '一块薄饼的图形由「2 条直线和 1 条曲线」围成（扇形）。它是三角形吗？',
        '不是，因为三角形必须全部由直线围成',
        ['是，因为刚好有 3 条边', '是，它是四边形', '是，因为它有尖角'],
        '三角形的 3 条边【必须全都是直线】，只要有曲线就不是三角形！',
        { mode: 'mc', trap: '忽略多边形所有边必须是直线' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, '把 2 个一样大小的正方形紧贴并排拼在一起，外框会拼成一个什么图形？',
        '长方形（四边形）', ['八边形', '六边形', '三角形'],
        '两个正方形拼在一起，外围仍只有 4 条直边，是一个长方形（四边形），绝不是八边形！',
        { mode: 'mc', trap: '误将边数相加答成八边形' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, '按照香港小学数学分类，以下哪一种说法是【正确】的？',
        '正方形和长方形都属于四边形',
        ['只有长方形属于四边形，正方形不是', '只有正方形属于四边形，长方形不是', '正方形、长方形和圆形都属于四边形'],
        '凡是由 4 条直线围成的封闭平面图形都是四边形，所以正方形和长方形都属于四边形！',
        { mode: 'mc', trap: '忽略正方形与长方形均属四边形' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, '一张长方形手工纸原本有 4 只角。如果沿直线【剪去其中 1 只小角】，剩下的大纸变成了什么图形？',
        '五边形', ['三角形', '四边形', '六边形'],
        '剪去 1 只小角会多出 1 条新的斜边，由原本 4 条边变成 5 条边，所以是五边形！',
        { mode: 'mc', trap: '高阶空间想像：误以为剪去 1 角就剩 3 角变三角形' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, '把 2 个相同的小正方形并排紧贴画成「日」字（左右各 1 格）。图中【总共】可以数出多少个四边形？',
          '3 个', ['2 个', '4 个', '1 个'],
          '左边小正方形 1 个 ＋ 右边小正方形 1 个 ＋ 整个合起来的大长方形 1 个 ＝ 共 3 个四边形！',
          { mode: 'fill', trap: '高阶组合数图：漏数外围合起来的大四边形' });
      }
      return H.mkQ(3, '在一个大三角形中间由顶点画一条直线落到底边，把它分成左右 2 个小三角形。图中【总共】可以数出多少个三角形？',
        '3 个', ['2 个', '4 个', '1 个'],
        '左边小三角形 1 个 ＋ 右边小三角形 1 个 ＋ 整个大三角形 1 个 ＝ 共 3 个三角形！',
        { mode: 'fill', trap: '高阶组合数图：漏数外围大三角形' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, '下图画出的是什么线？',
        '直线', ['曲线', '圆形', '角锥'],
        '这条线笔直不弯曲，是直线。',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, '下图画出的是什么线？',
        '曲线', ['直线', '正方形', '三角形'],
        '这条线弯弯曲曲的，是曲线。',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, '观察下方的半圆形外框，它是由什么线组成的？',
        '同时有直线和曲线', ['只有直线', '只有曲线', '没有线'],
        '半圆的底部是直线，上方拱起的是曲线，所以同时有直线和曲线。',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, '在作业簿上画一条笔直的直线，应该使用以下哪一件文具帮忙？',
        '直尺', ['圆形硬币', '胶擦', '铅笔刨'],
        '用直尺的直边可以画出笔直的直线。', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['书本的直边', '黑板的直边', '拉直的鞋带', '门框的边缘']);
      return H.mkQ(1, '以下哪一个生活例子最像【直线】？',
        straightObj, ['天上的彩虹', '圆形呼拉圈', '弯弯的香蕉轮廓'],
        straightObj + '笔直不弯曲，是直线的例子。', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['天上的彩虹', '圆形呼拉圈', '波浪形丝带', '香蕉的边缘']);
      return H.mkQ(1, '以下哪一个生活例子最像【曲线】？',
        curveObj, ['直尺的边缘', '数学课本的边', '拉紧的橡筋'],
        curveObj + '是弯曲的，属于曲线。', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, '「圆形」的外框是由什么线组成的？',
        '只有曲线', ['只有直线', '同时有直线和曲线', '只有 4 条直线'],
        '圆形由 1 条平滑的曲线围成，没有直线。', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['三角形', '正方形', '长方形', '五边形']);
      return H.mkQ(1, '「' + shape + '」的外框是由什么线组成的？',
        '只有直线', ['只有曲线', '同时有直线和曲线', '没有直线'],
        shape + '的边全都是直线。', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, '标准印刷大楷英文字母「' + ch + '」是由什么线组成的？',
        '只有直线', ['只有曲线', '同时有直线和曲线', '只有圆形'],
        '字母 ' + ch + ' 的笔画全是笔直的直线。', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, '标准印刷大楷英文字母「' + ch + '」是由什么线组成的？',
        '只有曲线', ['只有直线', '同时有直线和曲线', '只有 2 条直线'],
        '字母 ' + ch + ' 整个字都是弯曲的，只有曲线。', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, '标准数字「' + num + '」是由什么线组成的？',
        isCur ? '只有曲线' : '只有直线',
        [isCur ? '只有直线' : '只有曲线', '同时有直线和曲线', '什么线都没有'],
        '数字 ' + num + (isCur ? ' 全是弯曲的曲线。' : ' 全是笔直的直线。'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + '从家走到学校，有两条路：甲路是一条【直线】，乙路是一条弯弯的【曲线】。哪一条路比较短？',
        '甲路（直线较短）', ['乙路（曲线较短）', '两条路一样长', '无法比较'],
        '两点之间，直线的距离最短！', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, '下图这条线是斜斜放着的（既不是横平也不是直竖）。它属于哪一种线？',
        '直线', ['曲线', '半直线半曲线', '圆弧线'],
        '只要线条本身笔直不弯曲，不论横放、直放还是斜放，都是【直线】！',
        { mode: 'mc', trap: '误以为斜线不算直线', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, '标准印刷大楷英文字母「' + ch + '」是由什么线组成的？',
        '同时有直线和曲线', ['只有曲线', '只有直线', '只有 1 条直线'],
        '字母 ' + ch + ' 左边有笔直的直线，右边有弯曲的曲线，两者皆有！',
        { mode: 'mc', trap: '漏看直线部分误答只有曲线' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, '小晴用直尺画出一个像闪电一样的「Z」字形折线。这个图形包含曲线吗？',
        '不包含，全部都是直线', ['包含，因为它有转弯位', '全部都是曲线', '有 2 条曲线和 1 条直线'],
        '有尖尖转角的折线是由几条笔直的直线连接而成，【完全没有曲线】！',
        { mode: 'mc', trap: '误将有转角的折线当成曲线' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, '一条原本弯成波浪形的毛线放在桌上（曲线）。把毛线两端用力拉紧后，它现在变成了什么线？',
        '直线', ['仍然是曲线', '圆形', '同时有直线和曲线'],
        '把软线拉紧成笔直状态，就由曲线变成了直线！',
        { mode: 'mc', trap: '未注意物体拉直后线条性质改变' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, '观察下方的半圆形，它的外框共有多少条直线和多少条曲线？',
        '1 条直线和 1 条曲线', ['0 条直线和 1 条曲线', '2 条直线和 1 条曲线', '1 条直线和 2 条曲线'],
        '半圆底部是 1 条直线，顶部拱形是 1 条曲线！',
        { mode: 'mc', trap: '漏数半圆底部的 1 条直线', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, '学校运动场的跑道有两条长长的直道和两端弯弯的弯道。跑道外框由什么线组成？',
        '2 条直线和 2 条曲线', ['只有 1 条曲线', '4 条直线', '1 条直线和 1 条曲线'],
        '跑道左右两边是 2 条直线，前后两端是 2 条曲线，合起来既有直线也有曲线！',
        { mode: 'mc', trap: '误将跑道整个当成只有曲线的圆形' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['十', '工', '王', '土']);
      return H.mkQ(3, '以下哪一个中文字的印刷字形【全部只由直线组成】，完全没有弯曲的笔画？',
        '「' + straightChar + '」', ['「九」', '「心」', '「乙」'],
        '「' + straightChar + '」只由笔直的横画与竖画组成；而「九、心、乙」都带有弯曲的曲线笔画！',
        { mode: 'mc', trap: '高阶文字几何观察' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, '一个窗户的【外框】由「下方 1 个长方形」和「顶部 1 个半圆」无缝拼成拱门形（中间连接处没有画线）。这个拱门【外框】共有多少条直线和多少条曲线？',
        '3 条直线和 1 条曲线', ['4 条直线和 1 条曲线', '2 条直线和 2 条曲线', '3 条直线和 2 条曲线'],
        '拱门外框只有左、右、底共 3 条直线（长方形顶边在内部不属外框），加上顶部 1 条半圆曲线！',
        { mode: 'mc', trap: '高阶组合外框：误把内部隐藏边算成 4 条直线' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['苹果', '香蕉', '橙', '雪梨', '提子'],
    ['小猫', '小狗', '小兔', '小熊', '小鸭'],
    ['铅笔', '胶擦', '直尺', '剪刀', '书包'],
    ['巴士', '的士', '电车', '小巴', '自行车']
  ];
  function pickRow() {
    var base = H.pick(ROW_SETS).slice();
    for (var i = base.length - 1; i > 0; i--) {
      var j = H.ri(0, i), t = base[i]; base[i] = base[j]; base[j] = t;
    }
    return base;
  }
  function otherItems(arr, ansIdx) {
    var out = [];
    for (var i = 0; i < arr.length; i++) if (i !== ansIdx) out.push(arr[i]);
    return out.slice(0, 3);
  }

  B.P1['MATH-P1-15-POSITION'] = [
    function () { // T01 [SVG] 最左邊是哪一個
      var items = pickRow();
      return H.mkQ(1, '观察下图，排在【最左边】的是哪一个？',
        items[0], [items[4], items[1], items[2]],
        '最靠近「← 左」箭头的一格是「' + items[0] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, '观察下图，排在【最右边】的是哪一个？',
        items[4], [items[0], items[3], items[2]],
        '最靠近「右 →」箭头的一格是「' + items[4] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, '观察下图，紧贴在「' + items[k] + '」【左边】的是哪一个？',
        items[k - 1], wr,
        '在「' + items[k] + '」向左移一格是「' + items[k - 1] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, '观察下图，紧贴在「' + items[k] + '」【右边】的是哪一个？',
        items[k + 1], wr,
        '在「' + items[k] + '」向右移一格是「' + items[k + 1] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, '观察下图，排在「' + items[k - 1] + '」和「' + items[k + 1] + '」【之间】的是哪一个？',
        items[k], wr,
        '夹在「' + items[k - 1] + '」和「' + items[k + 1] + '」中间的是「' + items[k] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, '观察下图，排在 5 个物品【正中间】的是哪一个？',
        items[2], [items[1], items[3], items[0]],
        '5 个物品的正中间是第 3 个，即「' + items[2] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, '观察下图，由【左】数起，第 ' + n + ' 个是哪一个？',
        items[n - 1], wr,
        '由左至右顺序数到第 ' + n + ' 格，是「' + items[n - 1] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, '观察下图，由【右】数起，第 ' + n + ' 个是哪一个？',
        items[idx], wr,
        '由右边开始向左数第 ' + n + ' 格，是「' + items[idx] + '」。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['故事书', '数学书', '图画书'], ['公仔', '积木', '足球']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, '玩具架共有三层：「' + books[0] + '」放在「' + books[1] + '」的上面，「' + books[2] + '」放在「' + books[1] + '」的下面。放在【' + (askTop ? '最上面' : '最下面') + '】的是什么？',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], '一样高'],
        '由上至下顺序为：' + books[0] + '、' + books[1] + '、' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, '排队买车票时，' + ps[0] + '排在' + ps[1] + '的前面，' + ps[2] + '排在' + ps[1] + '的后面。谁排在【' + (askFront ? '最前面' : '最后面') + '】？',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], '不能确定'],
        '由前至后次序为：' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' 个'; });
      return H.mkQ(1, '观察下图，「' + items[k] + '」的【左边】共有多少个物品？',
        k + ' 个', wr,
        '数「' + items[k] + '」左面的全部格子（不包括自己），共有 ' + k + ' 个。',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' 个'; });
      return H.mkQ(1, '观察下图，「' + items[k] + '」的【右边】共有多少个物品？',
        ans + ' 个', wr,
        '数「' + items[k] + '」右面的全部格子（不包括自己），共有 ' + ans + ' 个。',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, '细心看清方向：观察下图，从【右边】数起第 ' + n + ' 个是哪一个？',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        '必须从右端「' + items[4] + '」当第 1 个向左数，第 ' + n + ' 个是「' + items[rightIdx] + '」（勿误从左边数成「' + items[leftTrap] + '」！）。',
        { mode: 'mc', trap: '看漏「由右数起」而习惯从左数', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, '细心审题！观察下图，「' + items[k] + '」紧贴在哪一个物品的【左边】？',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '「' + items[k] + '」在「' + items[ansIdx] + '」的左边（小心不是问「' + items[k] + '」的左边是谁！）。',
        { mode: 'mc', trap: '逆向句「A 在谁的左边」误当成「A 的左边是谁」', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, '细心审题！观察下图，「' + items[k] + '」紧贴在哪一个物品的【右边】？',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '「' + items[k] + '」在「' + items[ansIdx] + '」的右边（小心不是问「' + items[k] + '」的右边是谁！）。',
        { mode: 'mc', trap: '逆向句「A 在谁的右边」误当成「A 的右边是谁」', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, '同学排队上校巴，' + name + '前面有 ' + a + ' 人，后面有 ' + b + ' 人。这条队【共有】多少人？',
        tot + ' 人', [(a + b) + ' 人', (tot + 1) + ' 人', (a + b - 1) + ' 人'],
        '前面 ' + a + ' 人 ＋ ' + name + '自己 1 人 ＋ 后面 ' + b + ' 人 ＝ ' + tot + ' 人（切勿漏算自己！）。',
        { mode: 'fill', trap: '排队计总数漏算主角自己' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, '同学排队领奖，从前面数起，' + name + '排第 ' + n + ' 个。' + name + '的【前面】有多少位同学？',
        ans + ' 位', [n + ' 位', (n + 1) + ' 位', (ans - 1) + ' 位'],
        '排第 ' + n + ' 个表示连自己在内有 ' + n + ' 人，所以前面有 ' + n + ' － 1 ＝ ' + ans + ' 位同学！',
        { mode: 'fill', trap: '混淆「第几个」与「前面有几人」' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + '原本在 ' + startF + ' 楼，乘升降机向上走了 ' + up + ' 层，现在到达几楼？',
        endF + ' 楼', [(endF - 1) + ' 楼', (endF + 1) + ' 楼', Math.abs(startF - up) + ' 楼'],
        '由 ' + startF + ' 楼向上走 ' + up + ' 层：' + startF + ' ＋ ' + up + ' ＝ ' + endF + ' 楼。',
        { mode: 'fill', trap: '楼层加减混淆或漏算层数' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, '一排小朋友拍大合照，由左数起' + name + '排第 ' + a + ' 个，由右数起' + name + '排第 ' + b + ' 个。这排【共有】多少位小朋友？',
        tot + ' 位', [(a + b) + ' 位', (a + b + 1) + ' 位', (tot - 1) + ' 位'],
        name + '被左右两次都数了一遍，要减去重复的 1 次：' + a + ' ＋ ' + b + ' － 1 ＝ ' + tot + ' 位！',
        { mode: 'fill', trap: '高阶排队问题：重复计算主角两次未减 1' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? '右手' : '左手';
      var opp = hand === '右手' ? '左边' : '右边';
      var same = hand === '右手' ? '右边' : '左边';
      return H.mkQ(3, '陈老师【面向】全班同学站着做早操。老师举起自己的【' + hand + '】，从坐着的同学望过去，老师举起的手在同学的哪一边？',
        opp, [same, '前面', '后面'],
        '当两个人【面对面】时，左右方向会完全相反：老师的' + hand + '会在同学的' + opp + '！',
        { mode: 'mc', trap: '高阶空间相对性：忘记面对面时左右相反' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
