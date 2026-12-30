(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ko']=r.LM_MATH_BANKS_BY_LANG['ko']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['민수', '지민', '현우', '서연', '도윤', '수진', '준호', '하은', '민준', '지우', '시우', '채원', '예준', '서현', '건우', '유진'];
  var ADULTS = ['김 선생님', '장 선생님', '이 주임 선생님', '엄마', '아빠', '장 여사님', '황 아주머니', '진 할아버지', '임 삼촌', '왕 아저씨'];
  var SHOPS = ['문구점', '슈퍼마켓', '스포츠용품점', '서점', '장난감 가게', '백화점', '전자제품 매장', '빵집', '과일 가게', '옷 가게'];
  var PLACES = ['학교', '도서관', '체육관', '공원', '지하철역', '주민센터', '수영장', '쇼핑몰', '자전거 공원', '부두'];
  var ITEMS_STATIONERY = ['볼펜', '공책', '형광펜', '자', '필통', '사인펜', '파일', '지우개'];
  var ITEMS_SNACK = ['과자', '초콜릿', '주스', '우유', '에그타르트', '빵', '사과', '오렌지', '아이스바', '샌드위치'];
  var ITEMS_SPORT = ['운동화', '책가방', '축구공', '배드민턴 라켓', '운동복', '물통', '자전거 헬멧', '물안경'];
  var CLUBS = ['합창부', '농구부', '코딩반', '수학 영재반', '미술반', '육상부', '수영부', '바둑부'];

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
      return r ? (w + ' 과(와) ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' 원') : (v.toFixed(1).replace(/\.0$/, '') + ' 원');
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
    var DIRS8 = ['북쪽', '북동쪽', '동쪽', '남동쪽', '남쪽', '남서쪽', '서쪽', '북서쪽'];
    var SOLIDS8 = ['삼각뿔', '사각뿔', '오각뿔', '육각뿔', '삼각기둥', '사각기둥', '오각기둥', '육각기둥'];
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
          cand = '먼저 ' + DIRS8[(i1 + guard) % 8] + ' 으로, 다시 ' + DIRS8[(i2 + guard + 1) % 8];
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
        cand = ansStr + '(' + guard + ')';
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">넣기 전</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">가로 ' + L + ' cm × 세로 ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || '물체') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">넣은 후 (완전히 잠김)</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">지름 ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('지름 ' + rOrD + ' ' + u) : ('반지름 ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">직선 구간 ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">세로(지름) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">큰 원의 반지름 ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">정사각형 한 변의 길이 ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">거리(' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">시간(' + (tUnit || '시간') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">우각 a</text>' +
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
          '<text x="168" y="' + (30 + i * 22) + '" font-size="11" font-weight="700" fill="#1E293B">' + sl.name + '(' + sl.txt + ')</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '판매량') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">지름 ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">높이 ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">옆면 (직사각형)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['ko'] = root.LM_MATH_BANKS_BY_LANG['ko'] || {};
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
      var labels = ['만', '천', '백', '십', '일'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || '지우개') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">위쪽 A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">아래쪽 C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">북</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '사람 수') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, '오른쪽 주판 막대에 꽂힌 구슬을 보고, 나타내는 다섯 자리 수를 아라비아 숫자로 쓰세요:',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        '왼쪽부터 차례대로 만, 천, 백, 십, 일의 자리에 있는 구슬의 수를 세면(빈 막대는 0으로 씀), 답은 ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', '삼만 사백오', '삼만 사백영오', '삼만 사백오십', '삼만 사천오'],
        ['50 082', '오만 팔십이', '오만 영영팔십이', '오만 팔백이', '오만 팔천이'],
        ['74 006', '칠만 사천육', '칠만 사천영영육', '칠만 사백육', '칠만 사백영육'],
        ['80 310', '팔만 삼백십', '팔만 영삼백십', '팔만 삼백일', '팔만 삼천십']
      ]);
      return H.mkQ(1, '다섯 자리 수 "' + pack[0] + '"을(를) 한글(수 읽기)로 쓰세요:',
        pack[1], [pack[2], pack[3], pack[4]],
        '중간에 연속된 0은 "영"을 한 번만 읽고, 끝자리의 0은 읽지 않으므로 "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['사만 육십', '40 060', '40 600', '4 060', '40 006'],
        ['육만 오천삼', '65 003', '65 030', '60 503', '6 503'],
        ['구만 팔백일', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, '"' + pack[0] + '"을(를) 아라비아 숫자로 쓰세요:',
        pack[1], [pack[2], pack[3], pack[4]],
        '만, 천, 백, 십, 일의 다섯 자릿수를 맞추고 빈자리에는 0을 써넣으면 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, '"' + num + '"에서 숫자 "' + d1 + '"은(는) 어느 자리에 있나요?',
        '만의 자리', ['천의 자리', '백의 자리', '십만의 자리'],
        '오른쪽에서부터 5번째 자리가 만의 자리이므로 ' + d1 + ' 이(가) 만의 자리에 있습니다.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, '"' + num + '"에서 숫자 "' + a + '"이(가) 나타내는 값은 얼마인가요?',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' 은(는) 만의 자리에 있으므로 ' + a + ' 개의 만, 즉 ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, '계산하세요: ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        '천의 자리와 십의 자리에 수가 없으므로 0을 채워 합하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, '10 000은 몇 개의 "' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100개' : '10개', isHun ? ['10개', '1 000개', '10 000개'] : ['100개', '1 000개', '1개'],
        isHun ? '100 × 100 = 10 000이므로 100이 100개 있습니다.' : '10 × 1 000 = 10 000이므로 1 000이 10개 있습니다.', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, '규칙에 따라 1 000씩 뛰어 세기: ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ', □에서 □ 안에 알맞은 수는 무엇입니까?',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        '천의 자리에 1을 더하면 ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, '"' + a + '"와(과) "' + b + '"을(를) 비교할 때, 어느 수가 더 큰가요?',
        String(b), [String(a), '두 수가 같습니다', '비교할 수 없습니다'],
        '만의 자리가 같으므로 천의 자리를 비교합니다: ' + b + ' 의 천의 자리는 1이고, ' + a + ' 의 천의 자리 0보다 크므로 ' + b + ' 이(가) 더 큽니다.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, '"가장 작은 다섯 자리 수"는 "가장 큰 네 자리 수"보다 얼마나 더 큽니까?',
        '1', ['10', '100', '1 000'],
        '가장 작은 다섯 자리 수는 10 000이고 가장 큰 네 자리 수는 9 999이므로, 차는 10 000 - 9 999 = 1입니다.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, '가장 큰 다섯 자리 짝수는 무엇입니까?',
        '99 998', ['99 999', '98 764', '10 000'],
        '가장 큰 다섯 자리 수는 99 999(홀수)이므로, 1을 빼면 가장 큰 다섯 자리 짝수인 99 998이 됩니다.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, '어떤 수는 ' + w + ' 개의 만과 ' + h + ' 개의 백으로 이루어져 있습니다. 이 수는 무엇입니까?',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' 개의 만은 ' + (w * 10000) + '，' + h + ' 개의 백은 ' + (h * 100) + ', 합하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, '다음 다섯 자리 수 중 읽을 때 【\'영\'을 하나도 읽지 않는】 것은 어느 것인가요?',
        '45 000', ['40 500', '45 005', '40 050'],
        '끝자리 0만 읽지 않습니다. 45 000은 \'사만 오천\'으로 읽고, 나머지 세 수는 가운데에 0이 있어 \'영\'을 읽어야 합니다!',
        { mode: 'mc', trap: '가운데 0은 읽고, 끝자리 0은 읽지 않음' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, '수 카드 \'0, 2, 5, 7, 9\'를 각각 한 번씩 사용하여 【가장 작은 다섯 자리 수】를 만들면 얼마인가요? (첫 자리에 0이 올 수 없음을 주의하세요!)',
        '20 579', ['02 579', '25 790', '20 759'],
        '만의 자리에는 0을 놓을 수 없으므로 0이 아닌 가장 작은 수 2를 놓고, 천의 자리에 바로 0을 놓은 뒤, 나머지를 작은 수부터 차례대로 놓으면 20 579입니다!',
        { mode: 'fill', trap: '가장 작은 다섯 자리 수의 첫 자리에는 0을 놓을 수 없음' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, '수 카드 \'0, 3, 4, 7, 8\'을 각각 한 번씩 사용하여 【가장 큰 다섯 자리 홀수】를 만들면 얼마인가요?',
        '87 403', ['87 430', '87 340', '84 703'],
        '먼저 큰 수부터 차례로 놓으면 87 430(짝수)이지만, 문제에서 \'홀수\'를 구하라고 했으므로 가장 작은 홀수 3을 일의 자리로 옮겨 87 403이 됩니다!',
        { mode: 'fill', trap: '가장 큰 다섯 자리 홀수를 만들 때 일의 자리 조정 필요' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, '다섯 자리 수판(만, 천, 백, 십, 일)에 【구슬 5개】를 모두 끼워 나타낼 수 있는 \'가장 작은 다섯 자리 수\'는 얼마인가요?',
        '10 004', ['50 000', '10 040', '00 005'],
        '다섯 자리 수이므로 만의 자리에는 적어도 구슬 1개가 있어야 하고, 나머지 4개를 모두 일의 자리에 놓아야 가장 작은 수 10 004가 됩니다!',
        { mode: 'fill', trap: '수판으로 가장 작은 다섯 자리 수 만들기(만의 자리에 1개 필수)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, '\'60 509, 65 009, 60 590, 65 090\'을 【큰 수부터】 차례대로 나열하세요(모두 맞아야 정답):',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        '먼저 천의 자리(5 ＞ 0)를 비교하고, 다음으로 십의 자리와 일의 자리를 비교하면 65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509입니다.',
        { mode: 'mc', trap: '비슷한 자릿수의 다섯 자리 수 크기 비교하기' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, '"' + num + '\'에서 만의 자리의 \'' + d + '\'과(와) 백의 자리의 \'' + d + '\'이(가) 나타내는 수의 【차】는 얼마인가요?',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        '만의 자리의 ' + d + ' 이(가) 나타내는 수는 ' + (d * 10000) + ', 백의 자리의 ' + d + ' 이(가) 나타내는 수는 ' + (d * 100) + ' 이고, 차는 ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: '같은 숫자, 다른 자릿값의 차 구하기(0이 아님!)' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(생각 문제) \'' + n + '\'부터 시작하여 1씩 작아지며 거꾸로 ' + back + ' 번 세면(즉, ' + n + ' − ' + back + '), 어떤 다섯 자리 수에 도달하나요?',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        '만의 자리를 넘는 연속 받아내림: ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: '만의 자리를 넘는 연속 받아내림(999 채우기)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(생각 문제) 수 카드 \'1, 4, 6, 8, 9\'를 각각 한 번씩 사용하여 【50 000에 가장 가까운】 다섯 자리 수를 만들면 얼마인가요?',
        '49 861', ['61 489', '48 961', '49 681'],
        '50 000보다 작으면서 가장 가까운 수는 49 861(차이 139)이고, 50 000보다 크면서 가장 가까운 수는 61 489(차이 11 489)이므로 49 861이 가장 가깝습니다!',
        { mode: 'mc', trap: '목표 수에 가장 가까운 수를 찾을 때는 큰 쪽과 작은 쪽을 모두 비교해야 함' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        '일의 자리부터 자리를 맞추어 더하고 받아올림하기: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        '자리를 맞추어 일의 자리부터 받아내림하여 빼기: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + ' 이고, 여기에 ' + c + ' 을(를) 더하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        '왼쪽부터 차례대로: ' + a + ' − ' + b + ' = ' + (a - b) + ' 이고, 여기에 ' + c + ' 을(를) 더하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, '다음 중 \'' + a + ' + ' + b + '\'의 계산 결과에 가장 가까운 몇천은 어느 것인가요?',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', 약 ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, '\'' + a + ' − ' + b + '\'을(를) 어림하면 결과는 어느 수에 가장 가깝나요?',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', 빼면 약 ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' = (일의 자리를 일의 자리에 맞추는 것에 주의하세요!)',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        '세 자리 수의 백의 자리를 네 자리 수의 백의 자리에 맞추어 더하기: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, '간편하게 계산하기: ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        '먼저 998을 1000으로 생각하여 더한 뒤, 더 많이 더한 2를 다시 빼기: ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, '아빠가 ' + p1 + ' 원짜리 태블릿 PC 1대와 ' + p2 + ' 원짜리 프린터 1대를 샀습니다. 모두 얼마를 내야 하나요?',
        tot + ' 원', [(tot - 100) + ' 원', (tot + 100) + ' 원', Math.abs(p1 - p2) + ' 원'],
        p1 + ' + ' + p2 + ' = ' + tot + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, '도서 전시회에 토요일에는 ' + sat + ' 명이 입장했고, 일요일에는 ' + sun + ' 명이 입장했습니다. 토요일에 입장한 사람은 일요일보다 몇 명 더 많나요?',
        diff + ' 명', [(sat + sun) + ' 명', (diff + 100) + ' 명', (diff - 100) + ' 명'],
        sat + ' − ' + sun + ' = ' + diff + ' 명입니다.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, '빈칸 채우기: □ + ' + a + ' = ' + b + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, '엄마가 4 000원을 가지고 ' + p1 + ' 원짜리 책상 하나와 ' + p2 + ' 원짜리 책장 하나를 사려고 합니다. 어림해 보면 가지고 간 돈이 충분할까요? 얼마가 남거나 모자라나요?',
        '충분함, 60원 남음', ['부족함, 60원 모자람', '충분함, 160원 남음', '부족함, 140원 모자람'],
        '1 890 + 2 050 = 3 940원 ＜ 4 000원이므로 충분하고 4 000 − 3 940 = 60원이 남습니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, '계산하세요: ' + th + ' − ' + sub + ' = (가운데 0이 여러 개 있는 연속 받아내림에 주의하세요!)',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        '천의 자리에서 1을 빌려와 990+10(백의 자리 9, 십의 자리 9, 일의 자리 10)으로 바꾼 뒤 각 자리별로 빼기: ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: '몇천의 연속 받아내림에서 가운데 자리가 9가 되는 것을 잊음' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        '일의 자리에서 뺄 수 없어 천의 자리에서 1을 받아내리면 백의 자리와 십의 자리가 0에서 9로 바뀝니다: ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: '가운데 00을 건너뛰어 받아내림' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, '과수원에서 올해 사과를 ' + a + ' 개 수확했는데, 이는 작년보다 ' + diff + ' 개 \'더 많이\' 수확한 것입니다. 작년에 수확한 사과는 몇 개인가요?',
        b + ' 개', [(a + diff) + ' 개', (b + 100) + ' 개', (b - 100) + ' 개'],
        '올해가 작년보다 많으므로 작년이 더 적습니다. 뺄셈을 하면: ' + a + ' − ' + diff + ' = ' + b + ' 개 (\'더 많이\'라는 말만 보고 더하지 마세요!).',
        { mode: 'fill', trap: '역방향 비교: \'더 많다\'고 할 때 반대로 빼기' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, '계산하세요: ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        '먼저 괄호 안의 ' + b + ' + ' + c + ' = ' + (b + c) + ' 을(를) 계산한 뒤, 다음으로 ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: '괄호 앞의 뺄셈 기호를 풀 때 부호를 바꾸지 않음' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, '빈칸 채우기: ' + a + ' − □ = ' + b + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        '빼는 수 = 빼지는 수 − 차: ' + a + ' − ' + b + ' = ' + x + ' (잘못해서 덧셈을 사용하지 마세요!).',
        { mode: 'fill', trap: '모르는 빼는 수를 구할 때 덧셈으로 잘못 계산' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, '장난감 자동차는 1 820원, 모형 배는 2 140원에 팝니다. 4 000원을 가져가면 \'반드시 충분한지\' 빠르게 확인하려면 두 가격을 모두 어떻게 어림하는 것이 안전할까요?',
        '모두 올림하여 어림한다(1 900 + 2 200 = 4 100, 또는 십의 자리까지 정확히 더해 1 820 + 2 140 = 3 960)',
        ['모두 버림하여 1 000 + 2 000 = 3 000으로 어림하면 충분하다고 확신할 수 있다', '아무 수나 대충 어림하면 된다', '천의 자리 숫자만 보고 더한다'],
        '\'돈이 반드시 충분한지\' 판단할 때 무조건 버림하여 어림하면 전체 금액을 적게 계산해 돈이 모자랄 수 있으므로, 올림하여 어림(또는 정확한 계산)하는 것이 안전합니다!',
        { mode: 'mc', trap: '예산 어림하기 방향(버림하면 잘못 판단하기 쉬움)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(서술형 문제) 가전제품 가게에서 2 500원 이상 구매 시 ' + disc + ' 원을 즉시 할인해 줍니다. 김 아저씨가 ' + p1 + ' 원짜리 청소기 한 대와 ' + p2 + ' 원짜리 선풍기 한 대를 사고 4 000원을 냈다면 거스름돈은 얼마인가요? (반드시 괄호를 사용하여 식을 세우세요)',
        change + ' 원', [net + ' 원', (paid - p1 - p2) + ' 원', (change - disc) + ' 원'],
        '식: 4 000 − (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' 원입니다.',
        { mode: 'word', trap: '기준 금액 할인과 괄호를 이용한 거스름돈 구하기' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(서술형 문제) 자선 걷기 대회에서 가 학교는 ' + a + ' 원을 모았고, 나 학교는 가 학교보다 ' + d1 + ' 원 적게 모았으며, 다 학교는 나 학교보다 ' + d2 + ' 원 더 많이 모았습니다. 세 학교가 모은 금액은 모두 얼마인가요?',
        tot + ' 원', [(a + b) + ' 원', (a + (a - d1) + (a + d2)) + ' 원', (tot - d1) + ' 원'],
        '나 학교 = ' + a + ' − ' + d1 + ' = ' + b + ' 원; 다 학교 = ' + b + ' + ' + d2 + ' = ' + c + ' 원; 세 학교 합계 = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' 원 (다 학교는 가 학교가 아니라 \'나 학교\'보다 더 많다는 점에 유의하세요!).',
        { mode: 'word', trap: '연속 비교에서 비교 대상 정확히 파악하기' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        '자릿수별 세로셈: ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        '일의 자리부터 차례대로 곱하고 받아올림 더하기: ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, '계산하세요: ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        '먼저 ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', 0을 2개 더 붙여 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + k + ' = (십의 자리가 0일 때 일의 자리에서 받아올린 수를 더하는 것에 주의하세요!)',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        '일의 자리 ' + u + ' × ' + k + ' = ' + (u * k) + ' (받아올림 ' + Math.floor(u * k / 10) + '), 십의 자리 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', 백의 자리 ' + h + ' × ' + k + ' = ' + (h * k) + ', 따라서 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        '먼저 ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', 끝에 0을 붙여 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, '계산하세요: ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        '어떤 수에 0을 곱하면 0이고, 1을 곱하면 원래 수와 같으므로 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        '먼저 ' + a + ' × ' + b + ' = ' + (a * b) + ', 여기에 곱하기 ' + c + ' 을(를) 더하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, '\'' + a + ' × ' + k + '\'을(를) 어림하면 결과는 어느 수에 가장 가깝나요?',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', 어림하면 약 ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, '체육부에서 ' + q + ' 벌의 ' + item + ', 한 벌 가격은 ' + p + ' 달러입니다. 모두 몇 달러를 내야 하나요?',
        tot + ' 원', [(tot + p) + ' 원', (tot - 10) + ' 원', (p + q) + ' 원'],
        p + ' × ' + q + ' = ' + tot + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' 매일 이야기책을 ' + pages + ' 쪽씩 읽는다면, 일주일(7일) 동안 모두 몇 쪽을 읽게 되나요?',
        tot + ' 쪽', [(pages * 5) + ' 쪽', (tot + pages) + ' 쪽', (pages + 7) + ' 쪽'],
        pages + ' × 7 = ' + tot + ' 쪽입니다.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, '나누어 계산하는 방법으로 \'' + a + ' × ' + k + '\'을(를) 계산할 때, 어떤 두 식의 덧셈으로 나눌 수 있나요?',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        '수 ' + a + ' 을(를) ' + tens + ' + ' + ones + ' (으)로 나누어 각각 ' + k + ' 을(를) 곱한 다음 더합니다.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, '작은 상자에 블록이 ' + a + ' 개 들어 있고, 큰 상자의 블록 수는 작은 상자의 ' + k + ' 배입니다. 큰 상자에는 블록이 몇 개 들어 있나요?',
        b + ' 개', [(a + k) + ' 개', (b + a) + ' 개', (b - a) + ' 개'],
        a + ' × ' + k + ' = ' + b + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3번', '1 000'], [125, 8, '3번', '1 000'], [150, 6, '2개', '900'], [450, 2, '2개', '900']]);
      return H.mkQ(2, '식 \'' + pack[0] + ' × ' + pack[1] + '\'의 곱의 끝에는 \'0\'이 모두 몇 개 있나요?',
        pack[2], ['1개', pack[2] === '3번' ? '2개' : '3번', '4개'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', 끝에는 모두 ' + pack[2] + ' 개의 0이 있습니다(곱하는 수에 원래 있던 0 한 개만 보지 마세요!).',
        { mode: 'mc', trap: '끝자리 곱셈으로 추가되는 0' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, '\'0 × 999\'와 \'0 + 999\' 중 어느 쪽의 결과가 더 큰가요? 얼마나 더 큰가요?',
        '0 + 999가 더 크며, 999만큼 더 큼', ['두 식의 답이 같습니다', '0 × 999가 더 크며, 999만큼 더 큼', '0 + 999가 더 크며, 1만큼 더 큼'],
        '0 × 999 = 0이지만 0 + 999 = 999이므로 차이는 999입니다!', { mode: 'mc', trap: '0의 곱셈과 덧셈 혼동' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' 와(과) ' + friends + ' 명의 친구가 함께 뷔페 식사권을 삽니다. 1장 가격은 ' + price + ' 원입니다. 모두 얼마를 내야 하나요?',
        tot + ' 원', [(friends * price) + ' 원', (tot + price) + ' 원', (price * 2) + ' 원'],
        '전체 인원수 = ' + name + ' (1명) + ' + friends + ' 명의 친구 = ' + people + ' 명; 총 금액 ' + price + ' × ' + people + ' = ' + tot + ' 달러입니다!',
        { mode: 'fill', trap: '주인공과 N명의 친구(주인공을 빼먹고 세는 실수)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, '바구니 안에 사과가 ' + a + ' 개 있고, 오렌지의 개수는 사과의 ' + k + ' 배입니다. 바구니 안에 【사과와 오렌지는 모두】 몇 개 있나요?',
        tot + ' 개', [(a * k) + ' 개', (a * (k - 1)) + ' 개', (a + k) + ' 개'],
        '오렌지 = ' + a + ' × ' + k + ' = ' + (a * k) + ' 개; 합계 = ' + a + ' + ' + (a * k) + ' = ' + tot + ' 개 (오렌지 개수만 답하지 않도록 주의하세요!).',
        { mode: 'fill', trap: '합과 배 문제에서 원래 수 더하기 누락' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, '식 \'□35 × 3\'의 곱이 【네 자리 수】가 되게 하려면 □ 안에 들어갈 수 있는 가장 작은 숫자는 무엇인가요?',
        '4', ['3', '5', '2'],
        '3을 넣으면 335 × 3 = 1 005(네 자리 수! 잠깐만요! 335 × 3 = 1005는 이미 네 자리 수입니다!). 꼼꼼히 검산하세요!',
        { mode: 'fill', trap: '백의 자리 받아올림으로 천을 넘김' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, '규격 수영장의 길이는 50 m입니다. 민수가 수영장을 ' + roundTrips + ' 번 \'왕복\'하여 수영했다면, 민수가 수영한 거리는 모두 몇 m인가요?',
        ans + ' m', [(len * roundTrips) + ' m', (ans + len) + ' m', (len * 4 * roundTrips) + ' m'],
        '왕복 1번 = 50 × 2 = 100 m; ' + roundTrips + ' 번 왕복 = 100 × ' + roundTrips + ' = ' + ans + ' m입니다.',
        { mode: 'fill', trap: '왕복에서 × 2 누락' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(서술형 문제) 아빠가 500원을 가지고 ' + q + ' 벌의 ' + item + ', 한 벌 가격은 ' + p + ' 원일 때, 거스름돈은 얼마인가요?',
        change + ' 원', [(p * q) + ' 원', (paid - p) + ' 원', (change + 10) + ' 원'],
        '가로식: 500 − ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' 원입니다.',
        { mode: 'word', trap: '곱셈과 거스름돈 구하기의 결합 응용' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(생각 문제) 수 카드 \'2, 5, 7, 9\'를 각각 한 번씩 사용하여 곱이 【가장 크게】 되는 \'세 자리 수 × 한 자리 수\' 식을 만들 때, 그 가장 큰 곱은 얼마인가요?',
        '6 768', ['6 813', '6 594', '6 678'],
        '가장 큰 수 9를 한 자리 곱하는 수에 놓고, 나머지를 큰 수부터 차례로 놓으면 752 × 9 = 6 768입니다. 952 × 7 = 6 664와 비교하면 752 × 9 = 6 768이 가장 큽니다!',
        { mode: 'mc', trap: '가장 큰 숫자를 한 자리 곱하는 수에 놓아야 가장 큰 곱을 얻습니다' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, '계산식 "□25 × 3"의 곱이 【네 자리 수】가 되려면, 네모 □ 안에 들어갈 수 있는 가장 작은 숫자는 무엇인가요?',
      '4', ['3', '5', '2'],
      '3을 넣으면 325 × 3 = 975(아직 세 자리 수)이고, 4를 넣으면 425 × 3 = 1275(네 자리 수)이므로, 가장 작은 숫자는 4입니다!',
      { mode: 'fill', trap: '세 자리에서 네 자리로 넘어가는 경계 확인' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (검산: ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        '백의 자리부터 차례대로 몫을 구하면: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        '백의 자리에서 나눌 수 없으므로 앞의 두 자리를 ' + d + ' (으)로 나누면 십의 자리 몫은 ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' = (몫과 나머지를 쓰세요)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', 나머지 = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        '먼저 ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ' 이고, 일의 자리 0을 ' + d + ' (으)로 나누면 몫이 0이 되어 답은 ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, '계산하세요: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', '해 없음'],
        '0을 똑같이 ' + d + ' 부분으로 나누면 각 부분은 모두 0입니다(주의: 0은 나누는 수가 될 수 없지만, 나누어지는 수는 될 수 있습니다).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, '세로셈으로 계산하지 말고, "' + n + ' ÷ ' + d + '"의 몫이 몇 자리 수인지 고르세요.',
        '두 자리 수', ['세 자리 수', '한 자리 수', '네 자리 수'],
        '나누어지는 수의 백의 자리 숫자 ' + Math.floor(n / 100) + ' 이(가) 나누는 수 ' + d + ' 보다 작으므로, 몫은 두 자리 수입니다.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '어떤 수를 ' + d + ', 몫은 ' + q + ', 나머지가 ' + r + ' 입니다. 이 수는 얼마인가요?',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        '나누어지는 수 = 나누는 수 × 몫 + 나머지 = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, '"□ ÷ ' + d + ' = 48 … ★"에서 나머지 ★로 가능한 가장 큰 수는 얼마인가요?',
        String(d - 1), [String(d), String(d + 1), '1'],
        '나머지는 반드시 나누는 수보다 작아야 하므로 가장 큰 나머지 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, '수 ' + tot + ' 자루의 연필을 ' + boxes + ' 개 학급에 똑같이 나누어 주면, 한 학급당 몇 자루씩 받게 되나요?',
        each + ' 자루', [(each + 10) + ' 자루', (each - 1) + ' 자루', (tot - boxes) + ' 자루'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' 자루 가지고 있습니다.', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, '같은 볼펜 ' + n + ' 개의 똑같은 ' + item + ' 의 값이 모두 ' + tot + ' 원이라면, ' + item + ' 1개의 가격은 얼마인가요?',
        p + ' 원', [(p + 2) + ' 원', (p - 2) + ' 원', (tot + n) + ' 원'],
        tot + ' ÷ ' + n + ' = ' + p + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' 일주일(7일) 동안 책을 모두 ' + tot + ' 쪽 읽었다면, 하루에 평균 몇 쪽씩 읽었나요?',
        perDay + ' 쪽', [(perDay + 2) + ' 쪽', (perDay - 2) + ' 쪽', (tot - 7) + ' 쪽'],
        tot + ' ÷ 7 = ' + perDay + ' 쪽입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, '계산하세요: ' + n + ' ÷ ' + d + ' = (자주 출제되는 함정: 몫의 십의 자리가 나누어지지 않을 때 0을 쓰는 것을 잊지 마세요!)',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        '백의 자리 몫을 ' + h + ' (으)로 구한 뒤, 십의 자리 숫자가 ' + d + ' 보다 작아 1도 들어가지 않으므로 십의 자리에 "0"을 쓰고, 일의 자리 수를 내려 함께 나누면 답은 ' + q + ' 입니다(0을 빠뜨려 잘못 쓴 수: ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: '몫의 중간 자리가 나누어지지 않을 때 0 쓰기 누락' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, '계산하세요: ' + n + ' ÷ ' + d + ' = (몫과 나머지를 쓰세요. 몫의 일의 자리에 주의하세요!)',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        '일의 자리 나머지 ' + r + ' 은(는) 나눌 수 없으므로, 몫의 일의 자리에 반드시 "0"을 써서 답은 ' + q + ' … ' + r + ' 입니다(잘못 쓴 오답: ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: '몫의 끝자리가 나누어지지 않을 때 0 쓰기 누락' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, '학예회에 학부모가 모두 ' + people + ' 명 참석했습니다. 긴 탁자 하나에 최대 ' + cap + ' 명까지 앉을 수 있다면, 긴 탁자는 최소 몇 개 준비해야 하나요?',
        (full + 1) + ' 장', [full + ' 장', (full + 2) + ' 장', r + ' 장'],
        people + ' ÷ ' + cap + ' = ' + full + ' (장) … ' + r + ' (명), 남은 ' + r + ' 명에게도 탁자 1개가 더 필요하므로(올림), 모두 ' + (full + 1) + ' 장 가지고 있습니다.',
        { mode: 'fill', trap: '나머지 개념: 올림(최소 필요 개수)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, '꽃 ' + need + ' cm의 리본으로 리본 매듭 1개를 묶을 수 있습니다. 지금 길이가 ' + tot + ' cm인 리본이 있을 때, 온전한 리본 매듭을 최대 몇 개까지 묶을 수 있나요?',
        q + ' 개', [(q + 1) + ' 개', r + ' 개', (q - 1) + ' 개'],
        tot + ' ÷ ' + need + ' = ' + q + ' (개) … ' + r + ' (cm). 남은 ' + r + ' cm로는 1개를 더 묶을 수 없으므로(버림), 최대 ' + q + ' 개가 있습니다.',
        { mode: 'fill', trap: '나머지 개념: 버림(최대 가능 개수)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, '계산식 "□45 ÷ ' + d + '"의 몫이 【세 자리 수】가 되려면, 네모 □ 안에 들어갈 수 있는 가장 작은 숫자는 무엇인가요?',
        String(d), [String(d - 1), String(d + 1), '1'],
        '몫이 세 자리 수가 되려면 백의 자리 숫자가 나누는 수 ' + d + ' 보다 크거나 같아야 하므로 최소 ' + d + '。',
        { mode: 'fill', trap: '백의 자리 숫자가 나누는 수와 같아도 몫이 1이 됨' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, '농장에서 닭을 ' + a + ' 마리 기르고 있습니다. 닭의 수는 오리 수의 ' + k + ' 배입니다. 농장에서 기르는 오리는 몇 마리인가요?',
        b + ' 개', [(a * k) + ' 개', (a - k) + ' 개', (b + k) + ' 개'],
        '닭이 더 많고 오리가 더 적으므로, 오리 수를 구할 때는 나눗셈을 합니다: ' + a + ' ÷ ' + k + ' = ' + b + ' 마리(\'배\'라는 말만 보고 곱셈을 하면 안 됩니다!).',
        { mode: 'fill', trap: '거꾸로 구하는 배수 문제에서 곱셈을 잘못 사용함' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(서술형 문제) 빵집에서 에그타르트를 ' + tot + ' 개 구웠습니다. 한 상자에 ' + box + ' 개씩 담으려고 합니다. (1) 최대 몇 상자까지 가득 채울 수 있나요? (2) 남은 에그타르트로 한 상자를 더 가득 채우려면 몇 개를 더 구워야 하나요? ((2)번 문제의 답을 구하세요)',
        need + ' 개', [r + ' 개', (full + 1) + ' 개', (box + r) + ' 개'],
        tot + ' ÷ ' + box + ' = ' + full + ' (상자) … ' + r + ' (개). 남은 것이 ' + r + ' 개이므로, 한 상자를 더 채우려면 ' + box + ' − ' + r + ' = ' + need + ' 개가 더 필요합니다.',
        { mode: 'word', trap: '나머지 채우기(나누는 수 - 나머지)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(서술형 문제) ' + p[0] + ' 은(는) ' + t1 + ' 분 동안 ' + w1 + ' 글자를 쳤고, ' + p[1] + ' 은(는) ' + t2 + ' 분 동안 ' + w2 + ' 글자를 쳤습니다. 누가 타자가 더 빠를까요? 1분에 평균 몇 글자를 더 많이 치나요?',
        p[1] + ' 이(가) 더 빠르며, 1분에 6글자를 더 많이 칩니다', [p[0] + ' 이(가) 더 빠르며, 1분에 6글자를 더 많이 칩니다', p[1] + ' 이(가) 더 빠르며, 1분에 ' + (w2 - w1) + ' 글자를 더 많이 칩니다', '두 사람 모두 똑같이 빠르다'],
        p[0] + ' 은(는) 1분에 ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' 글자이고, ' + p[1] + ' 은(는) 1분에 ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' 글자이고, ' + p[1] + ' 1분에 더 많이 치는 글자 수는 ' + r2 + ' − ' + r1 + ' = 6글자입니다.',
        { mode: 'word', trap: '빠르기를 비교하려면 먼저 시간으로 나누어 1분당 개수를 구해야 합니다' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        '곱셈 먼저 계산 후 덧셈: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        '곱셈을 먼저 계산하면 ' + b + ' × ' + c + ' = ' + (b * c) + ' 을(를) 계산한 뒤, 다음으로 ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        '나눗셈 먼저 계산 후 덧셈: ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        '나눗셈 먼저 계산 후 뺄셈: ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, '계산하세요: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        '소괄호 안을 먼저 계산하면: ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, '계산하세요: (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        '괄호 안을 먼저 계산하면: ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, '계산하세요: (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        '괄호 안을 먼저 계산하면: ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, '계산하세요: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        '괄호 안을 먼저 계산하면: ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        '곱셈 먼저 계산 후 덧셈: ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        '두 곱셈을 먼저 계산하면: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, '혼합 계산식 "80 - (12 + 8) × 3"을 계산할 때, 가장 먼저 계산해야 할 부분은 어디인가요?',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        '혼합 계산 규칙: "괄호 먼저, 곱셈과 나눗셈을 덧셈과 뺄셈보다 먼저" 계산하므로, 가장 먼저 소괄호 안의 12 + 8을 계산해야 합니다.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ' 150원으로 과자 ' + q + ' 상자(한 상자에 ' + p + ' 원)를 샀다면, 얼마가 남나요?',
        ans + ' 원', [(p * q) + ' 원', ((paid - p) * q) + ' 원', (ans + p) + ' 원'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, '계산하세요: ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (괄호 안에서도 곱셈을 덧셈보다 먼저 계산해야 합니다!)',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        '괄호 안에서 곱셈을 먼저 하고 덧셈을 합니다: ' + a + ' + ' + (b * c) + ' = ' + inner + '. 그다음 계산하면 ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: '괄호 안에서 곱셈·나눗셈을 덧셈·뺄셈보다 먼저 하는 것을 잊음' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, '계산하세요: ' + a + ' ÷ ' + b + ' × ' + c + ' = (주의: 곱셈과 나눗셈은 같은 순서이므로 왼쪽에서 오른쪽으로 차례대로 계산해야 합니다!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', 여기에 곱하기 ' + c + ' 을(를) 더하면 ' + ans + ' (먼저 곱하면 안 됩니다: ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: '같은 순위의 곱셈과 나눗셈에서 오른쪽 곱셈을 먼저 계산하는 실수' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, '"① ' + a + ' + ' + b + ' = ' + (a + b) + '"과(와) "② ' + (a + b) + ' ÷ ' + c + '"을(를) 하나의 혼합 계산식으로 합칠 때, 다음 중 옳은 것은 어느 것인가요?',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        '덧셈을 먼저 계산한 뒤 나눗셈을 하려면, 덧셈 부분에 반드시 소괄호를 쳐야 합니다: (' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: '하나의 식으로 합칠 때 소괄호 빠뜨림' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, '"' + a + ' + ' + b + ' × ' + c + '"과(와) "(' + a + ' + ' + b + ') × ' + c + '"의 계산 결과는 얼마만큼 차이가 나나요?',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        '괄호가 없을 때 = ' + (a + b * c) + ', 괄호가 있을 때 = ' + target + ', 차이 = ' + (target - (a + b * c)) + ' (따라서 괄호를 절대 빠뜨리면 안 됩니다!).',
        { mode: 'fill', trap: '괄호 유무에 따른 결과 차이' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, '다음 중 소괄호를 없애도 계산 결과가 "변하지 않는" 식은 어느 것인가요?',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        '"8 × 6 + 25"는 원래 곱셈을 덧셈보다 먼저 계산하므로 (8 × 6)의 괄호는 불필요합니다. 괄호를 없애도 답이 같습니다! 나머지 세 보기는 괄호를 없애면 계산 순서가 바뀝니다.',
        { mode: 'mc', trap: '필요한 괄호와 불필요한 괄호 구별하기' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, '휴지 1팩을 낱개로 사면 ' + pSingle + ' 원이고, 4팩 묶음 할인 상품은 모두 ' + packP + ' 원입니다. 할인 상품을 사면 1팩당 평균 얼마씩 더 싼가요?',
        savePerOne + ' 원', ['12원', (packP / packN) + ' 원', (savePerOne + 2) + ' 원'],
        '가로셈 식: ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' 원입니다(전체 할인 금액인 12원이라고 답하지 않도록 주의하세요!).',
        { mode: 'fill', trap: '전체 할인 금액이 아니라 1개당 평균 할인 금액 구하기' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(서술형 문제, 반드시 괄호를 사용하여 식을 세우세요) ' + name + ' 딸기맛 사탕이 ' + a + ' 개, 레몬맛 사탕이 ' + b + ' 개 있습니다. 이 사탕을 모두 섞어서 ' + kids + ' 명의 친구에게 똑같이 나누어 주면, 한 명당 몇 개씩 받게 되나요?',
        each + ' 개', [Math.round(a + b / kids) + ' 개', (a + b) + ' 개', (each + 2) + ' 개'],
        '식: (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' 개입니다.',
        { mode: 'word', trap: '반드시 괄호를 넣어 식을 세워야 함(식이 틀리면 0점 처리)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(서술형 문제) 전시관 입장료는 어른 한 명당 ' + pAdult + ' 원, 어린이 한 명당 ' + pKid + ' 원입니다. 김 씨 부부가 자녀 3명을 데리고 입장하면서 300원을 냈다면, 거스름돈은 얼마를 받아야 하나요?',
        change + ' 원', [tot + ' 원', (paid - pAdult - pKid * 3) + ' 원', (change + pAdult) + ' 원'],
        '어른은 2명입니다(김 씨 부부!): 300 - (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' 원입니다.',
        { mode: 'word', trap: '숨은 인원수(부부 = 어른 2명)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, '아래 그림의 원은 똑같이 나누어져 있습니다. 색칠한 부분은 전체의 몇 분의 몇인가요?',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        '원을 똑같이 ' + d + ' 부분으로 나누었고(분모), 색칠한 부분은 ' + n + ' 부분이므로(분자), 즉 ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', '7분의 3', '3분의 7', '7분 3', '3부분 7'], ['5/8', '8분의 5', '5분의 8', '8분 5', '5등분 8'], ['4/9', '9분의 4', '4분의 9', '9분 4', '4등분 9']]);
      return H.mkQ(1, '분수 "' + pack[0] + '"의 올바른 읽기는 무엇인가요?',
        pack[1], [pack[2], pack[3], pack[4]],
        '분수를 읽을 때는 분모를 먼저 읽고 "분의"를 붙인 다음 분자를 읽습니다: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, '분수 "' + n + '/' + d + '"에서 분자와 분모는 각각 얼마인가요?',
        '분자는 ' + n + ', 분모는 ' + d,
        ['분자는 ' + d + ', 분모는 ' + n, '분자는 ' + (d - n) + ', 분모는 ' + d, '분자는 1, 분모는 ' + d],
        '분수 가로선 위쪽이 분자(' + n + '), 아래쪽이 분모(' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, '"' + a + '/' + d + '"와(과) "' + b + '/' + d + '" 중 어느 분수가 더 큰가요?',
        b + '/' + d, [a + '/' + d, '두 식의 답이 같습니다', '비교할 수 없습니다'],
        '분모가 같을 때는 분자가 클수록 큰 분수입니다: ' + b + ' ＞ ' + a + ' 이므로 ' + b + '/' + d + ' 이(가) 더 큽니다.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, '"' + n + '/' + d1 + '"와(과) "' + n + '/' + d2 + '" 중 어느 분수가 더 큰가요?',
        n + '/' + d1, [n + '/' + d2, '두 식의 답이 같습니다', '비교할 수 없습니다'],
        '똑같은 빵 한 개도 적게 나눌수록 한 조각이 더 큽니다! 분자가 같을 때는 분모가 작을수록 큰 분수이므로 ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, '초콜릿 한 상자에 모두 ' + tot + ' 개가 들어 있습니다. 그중 "1/' + d + '"은 몇 개인가요?',
        each + ' 개', [d + ' 개', (tot - d) + ' 개', (each * 2) + ' 개'],
        '수 ' + tot + ' 개를 똑같이 ' + d + ' 묶음으로 나누면 한 묶음에 ' + tot + ' ÷ ' + d + ' = ' + each + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, '과일 바구니에 오렌지가 ' + tot + ' 개 있습니다. 그중 "' + n + '/' + d + '"은(는) 몇 개인가요?',
        ans + ' 개', [each + ' 개', (tot - ans) + ' 개', (n * d) + ' 개'],
        '먼저 1묶음을 구하면: ' + tot + ' ÷ ' + d + ' = ' + each + ' 개이고, ' + n + ' 묶음은: ' + each + ' × ' + n + ' = ' + ans + ' 개가 있습니다.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + '" 안에는 "1/' + d + '"?',
        n + ' 개', [d + ' 개', (d - n) + ' 개', '1개'],
        '분자는 ' + n + ' 은(는) ' + n + ' 개의 1/' + d + ' 로 이루어져 있습니다.', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, '다음 중 크기가 "1"과 같은 분수는 어느 것인가요?',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        '전체를 똑같이 ' + d + ' 부분으로 나누어 모두 ' + d + ' 부분을 취하면, 즉 ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, '"5/' + d + ', 2/' + d + ', 8/' + d + '"을(를) 【작은 것부터 큰 것】 순서로 나열하세요(모두 맞혀야 정답):',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        '분모가 같으면 분자만 비교합니다: 2 ＜ 5 ＜ 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, '일주일은 7일입니다. 그중 ' + days + ' 일은 일주일의 몇 분의 몇인가요?',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        '전체가 7일이므로, 그중 ' + days + ' 일은 7분의 ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, '달걀 1다스(12개) 중에 ' + k + ' 개가 갈색 달걀입니다. 갈색 달걀은 전체 1다스 달걀의 몇 분의 몇인가요?',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        '1다스는 12개이므로 전체의 ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, '민수가 큰 쿠키 한 개를 손으로 큰 조각과 작은 조각 두 개로 나눈 뒤 작은 조각을 먹었습니다. 민수가 쿠키의 "1/2"을 먹었다고 말할 수 있을까요?',
        '아니요, 크기가 같게 "똑같이" 2조각으로 나누지 않았기 때문입니다',
        ['네, 2조각으로 나누어 1조각을 먹었으므로 1/2입니다', '네, 2조각이기만 하면 됩니다', '아니요, 2/1을 먹었기 때문입니다'],
        '분수는 반드시 "똑같이 나누기"(모든 조각의 크기가 완전히 같아야 함)가 전제되어야 합니다! 크기가 다른 두 조각으로 나눈 것은 1/2이라고 할 수 없습니다.',
        { mode: 'mc', trap: '"똑같이 나누기" 조건을 놓침' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, '"' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4"를 【큰 것부터 작은 것】 순서로 나열하세요(모두 맞혀야 정답):',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        '분자가 같을 때는 분모가 작을수록 큰 분수입니다: 4 ＜ 5 ＜ 7 ＜ 9이므로 ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: '분자가 같은 분수에서 분모가 클수록 크다고 착각함' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, '그림을 보고, 【색칠하지 않은(빈)】 부분은 전체의 몇 분의 몇인가요? (빈 부분을 묻는 문제입니다!)',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        '전체를 똑같이 ' + d + ' 부분으로 나눈 것 중 색칠하지 않은 부분이 ' + blank + ' 부분이므로, 전체의 ' + blank + '/' + d + ' (색칠한 부분인 ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: '색칠하지 않은 빈 부분을 묻는 문제' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' 은(는) 500 mL 주스 한 병의 1/2을 마셨고, ' + p[1] + ' 은(는) 1 L 주스 한 병의 1/2을 마셨습니다. 누가 주스를 더 많이 마셨나요?',
        p[1] + ' 이(가) 더 많이 마셨습니다', ['두 사람이 마신 양이 같습니다', p[0] + ' 이(가) 더 많이 마셨습니다', '비교할 수 없습니다'],
        '전체의 크기가 다르면 각각의 1/2도 다릅니다! ' + p[0] + ' 은(는) 250 mL를 마셨고, ' + p[1] + ' 은(는) 500 mL를 마셨으므로 ' + p[1] + ' 이(가) 더 많습니다!',
        { mode: 'mc', trap: '서로 다른 전체의 1/2을 같다고 생각함' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, '크기가 똑같은 케이크가 각각 한 개씩 있습니다. ' + p[0] + ' 은(는) 1/4개를 먹었고, ' + p[1] + ' 은(는) 1/6개를 먹었습니다. 누가 【남은】 케이크가 더 많나요?',
        p[1] + ' 의 남은 케이크가 더 많습니다', [p[0] + ' 의 남은 케이크가 더 많습니다', '두 사람의 남은 양이 같습니다', '비교할 수 없습니다'],
        p[0] + ' 이(가) 먹은 1/4 ＞ ' + p[1] + ' 이(가) 먹은 1/6이므로, 적게 먹을수록 더 많이 남습니다. 따라서 ' + p[1] + ' 의 남은 케이크가 더 많습니다!',
        { mode: 'mc', trap: '적게 먹을수록 더 많이 남음' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, '"1/6 ＜ 1/□ ＜ 1/3"일 때, □ 안에 들어갈 수 있는 두 자연수는 무엇인가요? (모두 맞혀야 정답)',
        '4와 5', ['2와 3', '7과 8', '3과 6'],
        '분자가 모두 1일 때 분모는 3과 6 사이여야 하므로(분모가 클수록 값이 작음), 4와 5만 들어갈 수 있습니다.',
        { mode: 'mc', trap: '분자가 같은 분수의 크기 비교에서 분모의 크기를 반대로 생각함' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(서술형 문제) 배 한 상자에 모두 ' + tot + ' 개가 들어 있습니다. 어머니께서 그중 ' + eatenN + '/' + d + ' 을(를) 이웃에게 나누어 주셨다면, 상자 안에 【남아 있는】 배는 몇 개인가요?',
        left + ' 개', [eaten + ' 개', (tot / d) + ' 개', (left - eatenN) + ' 개'],
        '나누어 준 배 = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' 개, 남은 배 = ' + tot + ' − ' + eaten + ' = ' + left + ' 개(나누어 준 개수인 ' + eaten + ' 개를 답으로 쓰지 않도록 주의하세요!).',
        { mode: 'word', trap: '가져간 개수가 아니라 남은 개수를 구해야 함' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(서술형 문제) 상자 안에 사탕이 24개 있습니다. ' + p[0] + ' 이(가) 전체의 1/3을 가져가고, ' + p[1] + ' 이(가) 전체의 1/4을 가져갔습니다. 상자 안에 마지막으로 남은 사탕은 몇 개인가요?',
        rem + ' 개', [(a + b) + ' 개', a + ' 개', (rem + 2) + ' 개'],
        p[0] + ' 은(는) 24 ÷ 3 = 8개를 가져가고, ' + p[1] + ' 은(는) 24 ÷ 4 = 6개를 가져갔으므로 남은 사탕은 24 − 8 − 6 = ' + rem + ' 개입니다.',
        { mode: 'word', trap: '분모가 다른 두 분수의 뺄셈 응용' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, '계산하세요: ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        '분모가 같은 분수의 덧셈은 분모는 그대로 두고 분자끼리 더합니다: ' + a + ' + ' + b + ' = ' + (a + b) + ', 따라서 ' + (a + b) + '/' + d + ' (분모끼리 더하지 마세요!).', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, '계산하세요: ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        '분모는 그대로 두고 분자끼리 뺍니다: (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, '계산하세요: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (자연수로 고치면)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, '계산하세요: 1 − ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        '먼저 1을 ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, '빈칸 채우기: ' + a + '/' + d + ' + □/' + d + ' = 1일 때, □ 안에 알맞은 수는 얼마인가요?',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ' 이므로 □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, '계산하세요: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        '분모는 그대로 두고 분자끼리 차례로 더합니다: 1 + 2 + 4 = 7이므로 ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, '계산하세요: ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, '계산하세요: 1 − ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        '1을 ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, '계산하세요: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        '왼쪽부터 차례로 분자를 계산합니다: ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', 따라서 ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, '피자 한 판을 똑같이 ' + d + ' 조각으로 나누었습니다. ' + p[0] + ' 은(는) ' + a + '/' + d + ' 판을 먹었고, ' + p[1] + ' 은(는) ' + b + '/' + d + ' 판을 먹었습니다. 두 사람이 함께 먹은 피자는 모두 몇 판인가요?',
        (a + b) + '/' + d + ' 개', [(a + b) + '/' + (2 * d) + ' 개', (d - a - b) + '/' + d + ' 개', Math.abs(a - b) + '/' + d + ' 개'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' 개가 있습니다.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, '끈의 길이가 ' + a + '/' + d + ' m인 천에서 ' + b + '/' + d + ' m를 사용한 뒤, 남은 길이는 몇 m인가요?',
        (a - b) + '/' + d + ' m', [(a + b) + '/' + d + ' m', b + '/' + d + ' m', (d - a + b) + '/' + d + ' m'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' m입니다.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, '다음 중 계산 결과가 정확히 "1"이 되는 식은 어느 것인가요?',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1입니다. 나머지 세 식은 분자의 합이 분모와 같지 않습니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, '현우가 "' + a + '/' + d + ' + ' + b + '/' + d + '"을(를) 계산하여 답을 "' + (a + b) + '/' + (2 * d) + '"(으)로 적었습니다. 어디가 잘못되었고, 올바른 답은 무엇인가요?',
        '분모가 같은 분수의 덧셈에서는 분모를 더하면 안 됩니다. 올바른 답은 ' + (a + b) + '/' + d,
        ['바르게 계산했습니다. 답은 ' + (a + b) + '/' + (2 * d), '분자를 더하면 안 됩니다. 올바른 답은 ' + a + '/' + (2 * d), '올바른 답은 1입니다'],
        '분모가 같은 분수의 덧셈은 "전체를 나눈 수(분모)는 그대로 두고, 취한 수(분자)만 더하는 것"이므로 ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: '분모가 같은 분수의 덧셈·뺄셈에서 분모를 더하는 오류' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, '케이크 한 개가 있습니다. ' + p[0] + ' 은(는) ' + a + '/' + d + ' 판을 먹었고, ' + p[1] + ' 은(는) ' + b + '/' + d + ' 개를 먹었습니다. 이 케이크는 전체의 몇 분의 몇이 【남아 있나요】?',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        '두 사람이 모두 먹은 양은 ' + (a + b) + '/' + d + ' 이므로 남은 양은 1 − ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' (함께 먹은 양을 답으로 쓰지 않도록 주의하세요!).',
        { mode: 'fill', trap: '먹은 양을 알려주고 남은 양을 묻는 문제' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, '계산하세요: ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        '같은 두 수를 빼면 항상 0이 됩니다 (0/' + d + ' = 0)。', { mode: 'mc', trap: '같은 분수끼리 뺄 때 1 또는 0/0으로 잘못 씀' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, '계산하세요: 1 − (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        '먼저 괄호 안을 계산하면 ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' 이고, 1(' + d + '/' + d + ')에서 빼면 ' + rem + '/' + d + '。',
        { mode: 'fill', trap: '괄호 앞의 뺄셈 기호를 풀 때 부호를 바꾸지 않음' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, '빈칸 채우기: ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        '분자끼리 뺍니다: ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: '분수의 뺄셈에서 모르는 빼는 수 구하기' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, '빨간 종이 띠의 길이는 ' + a + '/' + d + ' m이고, 노란색 종이띠보다 ' + diff + '/' + d + ' m "더 깁니다". 노란색 종이띠의 길이는 몇 m인가요?',
        b + '/' + d + ' m', ['1 m', (a + diff) + '/' + d + ' m', (d - b) + '/' + d + ' m'],
        '빨간색 종이띠가 더 길다는 것은 노란색 종이띠가 더 짧다는 뜻이므로 뺄셈을 합니다: ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' m입니다.',
        { mode: 'fill', trap: '‘더 길다’는 표현을 보고 거꾸로 빼기' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(서술형 문제) 반 전체 학생 중 걸어서 등교하는 학생은 ' + w + '/' + d + ', 버스를 타고 등교하는 학생은 ' + bus + '/' + d + ' 이고, 나머지는 모두 지하철을 타고 등교합니다. 지하철을 타고 등교하는 학생은 반 전체의 몇 분의 몇인가요? (반드시 괄호를 사용하여 식을 세우세요)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        '가로식: 1 − (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: '반 전체를 1로 보고 괄호를 사용하여 빼기' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(서술형 문제) 물통에 원래 물이 ' + start + '/' + d + ' L 들어 있었는데, 체육 시간에 ' + drink + '/' + d + ' L를 마셨고, 쉬는 시간에 ' + add + '/' + d + ' L를 더 넣었습니다. 지금 물통에 들어 있는 물은 몇 L인가요? 1 L를 가득 채우려면 몇 L가 더 필요한가요?',
        '현재 ' + ans + '/' + d + ' L, 더 필요한 양은 ' + (d - ans) + '/' + d + ' L',
        ['현재 ' + (start - drink) + '/' + d + ' L, 더 필요한 양은 ' + (d - start + drink) + '/' + d + ' L',
         '현재 1 L, 더 필요한 양은 0 L',
         '현재 ' + (ans - 1) + '/' + d + ' L, 더 필요한 양은 ' + (d - ans + 1) + '/' + d + ' L'],
        '현재 있는 양 = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' L, 1 L까지 남은 양은 1 − ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' L입니다.',
        { mode: 'word', trap: '두 가지를 묻는 분수 덧셈·뺄셈과 1 채우기' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, '그림의 자를 보세요. 이 지우개의 길이는 몇 밀리미터(mm)인가요?',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        '눈금 0 cm에 맞추면 ' + Math.floor(mm / 10) + ' cm보다 ' + (mm % 10) + ' 칸을 더 갔으므로 ' + mm + ' mm 더 깁니다 (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, '지우개') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' 센티미터(cm)는 몇 밀리미터(mm)인가요?',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 cm = 10 mm이므로 ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' cm ' + mm + ' mm"는 몇 mm인가요?',
        tot + ' mm', [(cm * 100 + mm) + ' mm', (cm + mm) + ' mm', (tot + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm에 ' + mm + ' mm를 더하면 = ' + tot + ' mm입니다.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' mm는 몇 cm 몇 mm인가요?',
        cm + ' cm ' + mm + ' mm', [mm + ' cm ' + cm + ' mm', (cm + 1) + ' cm ' + mm + ' mm', '0 cm ' + tot + ' mm'],
        tot + ' ÷ 10 = ' + cm + ' cm 나머지 ' + mm + ' mm입니다.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' 킬로미터(km)는 몇 미터(m)인가요?',
        (km * 1000) + ' m', [(km * 100) + ' m', (km * 10) + ' m', (km * 10000) + ' m'],
        '1 km = 1000 m이므로 ' + km + ' km = ' + (km * 1000) + ' m입니다.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' km ' + m + ' m"는 몇 m인가요?',
        tot + ' m', [(km * 100 + m) + ' m', (km + m) + ' m', (tot + 100) + ' m'],
        km + ' km = ' + (km * 1000) + ' m에 ' + m + ' m = ' + tot + ' m입니다.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' m는 몇 km 몇 m인가요?',
        km + ' km ' + m + ' m', [(km * 10) + ' km ' + m + ' m', km + ' km ' + (m / 10) + ' m', (km + 1) + ' km ' + m + ' m'],
        '1000 m가 1 km이므로 ' + tot + ' m = ' + km + ' km ' + m + ' m입니다.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['100원짜리 동전 한 개의 두께', '밀리미터(mm)', '센티미터(cm)', '미터(m)', '킬로미터(km)'],
        ['홍함 해저 터널의 길이', '킬로미터(km)', '센티미터(cm)', '밀리미터(mm)', '데시미터'],
        ['수학 교과서 한 권의 두께', '밀리미터(mm)', '미터(m)', '킬로미터(km)', '리터(L)'],
        ['마라톤 경기의 총 거리', '킬로미터(km)', '밀리미터(mm)', '센티미터(cm)', '그램(g)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '"를 잴 때 가장 알맞은 길이의 단위는 무엇인가요?',
        pack[1], [pack[2], pack[3], pack[4]],
        '매우 얇거나 작은 물건은 밀리미터(mm)를 쓰고, 먼 거리/터널/마라톤은 킬로미터(km)를 씁니다.', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' m는 몇 mm인가요?',
        (m * 1000) + ' mm', [(m * 100) + ' mm', (m * 10) + ' mm', (m * 10000) + ' mm'],
        '1 m = 100 cm = 1000 mm이므로 ' + m + ' m = ' + (m * 1000) + ' mm입니다.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, '운동장 트랙 한 바퀴의 길이는 400 m입니다. ' + km + ' km를 모두 달리려면 몇 바퀴를 돌아야 하나요?',
        laps + ' 바퀴', [(laps * 2) + ' 바퀴', (laps - 1) + ' 바퀴', (km * 4) + ' 바퀴'],
        km + ' km = ' + (km * 1000) + ' m이고, ' + (km * 1000) + ' ÷ 400 = ' + laps + ' 바퀴입니다.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, '빨간 리본의 길이는 ' + a + ' mm이고, 파란 리본의 길이는 ' + b + ' mm입니다. 두 리본의 길이를 모두 합하면 몇 mm인가요?',
        (a + b) + ' mm', [(a - b) + ' mm', (a + b) * 10 + ' mm', (a + b + 10) + ' mm'],
        a + ' + ' + b + ' = ' + (a + b) + ' mm입니다.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, '"반 킬로미터"는 몇 m인가요?',
        '500 m', ['50 m', '5000 m', '100 m'],
        '1 km = 1000 m이므로, 반 킬로미터 = 1000 ÷ 2 = 500 m입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, '그림을 보세요. 클립이 0 cm 눈금에 맞춰져 있지 않습니다! 2 cm 눈금부터 재었을 때, 클립의 실제 길이는 몇 mm인가요?',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        '끝 눈금에서 시작 눈금을 빼야 합니다: ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (끝 눈금인 ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, '클립'), trap: '부러진 자로 잴 때 시작 눈금 빼기 잊음' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' km ' + m + ' m"는 몇 m인가요? (백의 자리에 0을 채우는 것을 조심하세요!)',
        tot + ' m', [(km * 100 + m) + ' m', (km * 1000 + m * 10) + ' m', (km + m) + ' m'],
        km + ' km = ' + (km * 1000) + ' m에 ' + m + ' m = ' + tot + ' m (주의: ' + (km * 100 + m) + ' m가 아닙니다!).',
        { mode: 'fill', trap: 'km를 m로 바꿀 때 백의 자리 0 누락' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, '"800 mm, 2 m, 150 cm, 1 km"를 【짧은 것부터 긴 순서대로】 나열하세요 (모두 맞혀야 점수 인정):',
        '800 mm ＜ 150 cm ＜ 2 m ＜ 1 km',
        ['150 cm ＜ 800 mm ＜ 2 m ＜ 1 km', '2 m ＜ 150 cm ＜ 800 mm ＜ 1 km', '1 km ＜ 2 m ＜ 150 cm ＜ 800 mm'],
        '모두 cm로 바꾸어 비교하면: 800 mm=80 cm ＜ 150 cm ＜ 2 m=200 cm ＜ 1 km=100000 cm입니다.',
        { mode: 'mc', trap: '섞인 길이 단위 크기 비교 시 숫자만 보고 판단 금지' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, '연필 한 자루의 원래 길이는 ' + cm + ' cm였는데, ' + mm + ' mm를 사용한 후 남은 길이는 몇 "mm"인가요?',
        ans + ' mm', [(cm - mm > 0 ? cm - mm : mm - cm) + ' mm', (cm * 100 - mm) + ' mm', (ans + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm이고, ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' mm입니다.',
        { mode: 'fill', trap: 'cm와 mm 단위를 통일하지 않고 바로 뺌' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, '"' + km + ' km ' + m + ' m"와 "' + v2 + ' m" 중 어느 것이 더 긴가요? 몇 m 차이가 나나요?',
        v2 + ' m가 더 길고, 차이는 ' + (v2 - v1) + ' m',
        ['둘의 길이가 같습니다', km + ' km ' + m + ' m가 더 길고, 차이는 ' + (v2 - v1) + ' m', v2 + ' m가 더 길고, 차이는 ' + m + ' m'],
        km + ' km ' + m + ' m = ' + v1 + ' m이고, ' + v2 + ' m보다 ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' m 더 짧습니다!',
        { mode: 'mc', trap: '3 km 80 m를 3800 m로 잘못 생각함' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, '만화책 한 권의 두께가 ' + mm + ' mm일 때, 같은 만화책 ' + n + ' 권을 쌓으면 전체 두께는 몇 "cm"인가요?',
        totCm + ' 센티미터', [totMm + ' 센티미터', (totMm * 10) + ' 센티미터', (totCm + 1) + ' 센티미터'],
        '전체 두께 = ' + mm + ' × ' + n + ' = ' + totMm + ' mm를 더하면 = ' + totCm + ' cm입니다 (문제가 cm를 묻고 있음에 주의하세요!).',
        { mode: 'fill', trap: 'mm 결과를 cm로 바꾸는 것을 잊음' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(서술형 문제) 등산로의 전체 길이는 ' + targetKm + ' km입니다. 민수가 이미 ' + walked + ' m를 걸었다면, 도착점까지 몇 m를 더 걸어야 하나요?',
        rem + ' m', [(walked - targetKm) + ' m', (rem + 1000) + ' m', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' m'],
        targetKm + ' km = ' + (targetKm * 1000) + ' m이고, 남은 거리는 ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' m입니다.',
        { mode: 'word', trap: 'km를 m로 바꾼 뒤 받아내림이 있는 뺄셈 하기' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(서술형 문제) 길이가 각각 ' + len + ' mm인 색종이 띠 두 장을 겹쳐 붙여서 한 줄로 길게 이었습니다. 겹쳐진 부분의 길이가 ' + ov + ' mm일 때, 이어 붙인 긴 색종이 띠의 전체 길이는 몇 mm인가요?',
        ans + ' mm', [(len * 2) + ' mm', (len * 2 + ov) + ' mm', (len * 2 - 2 * ov) + ' mm'],
        '가로셈 식: ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' mm입니다 (겹쳐진 부분은 1번만 빼야 합니다!).',
        { mode: 'word', trap: '겹쳐 붙일 때는 겹쳐진 길이를 1번만 빼야 함' });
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
      return H.mkQ(1, '"오후 ' + h + ':' + pad2(m) + '"을(를) 24시간제로 고쳐 쓰세요 (모두 맞혀야 점수 인정):',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), '오후 ' + ans],
        '오후 시각의 "시"에 12를 더하고 "오후"를 없앱니다: ' + h + ' + 12 = ' + (h + 12) + ', 따라서 ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, '"오전 ' + h + ':' + pad2(m) + '"을(를) 24시간제로 고쳐 쓰세요 (모두 맞혀야 점수 인정):',
        ans, [pad2(h + 12) + ':' + pad2(m), '오전 ' + ans, h + ':' + pad2(m) + '0'],
        '오전 1시부터 11시까지는 시간 숫자를 그대로 쓰고(한 자리 수면 앞에 0을 채움) "오전"을 없애서 다음과 같이 씁니다: ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, '그림의 24시간제 디지털시계를 보고 12시간제로 고쳐 쓰세요 (오전/오후를 반드시 쓰세요, 모두 맞혀야 점수 인정):',
        '오후 ' + h12 + ':' + pad2(m),
        ['오전 ' + h12 + ':' + pad2(m), '오후 ' + h24 + ':' + pad2(m), '오후 ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' ＞ 12이므로, 12를 빼면 오후 ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' 분은 몇 초인가요?',
        (min * 60) + ' 초', [(min * 100) + ' 초', (min * 10) + ' 초', (min + 60) + ' 초'],
        '1분 = 60초이므로 ' + min + ' × 60 = ' + (min * 60) + ' 초입니다.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' 분 ' + sec + ' 초"는 모두 몇 초인가요?',
        tot + ' 초', [(min * 100 + sec) + ' 초', (min + sec) + ' 초', (tot + 60) + ' 초'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' 초입니다.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' 초는 몇 분 몇 초인가요?',
        min + ' 분 ' + sec + ' 초', [(min - 1) + ' 분 ' + (sec + 60) + ' 초', (min + 1) + ' 분 ' + sec + ' 초', '1 분 ' + (tot - 100) + ' 초'],
        tot + ' ÷ 60 = ' + min + ' 분 나머지 ' + sec + ' 초입니다.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, '시계의 초침이 숫자 12에서 시계 방향으로 숫자 ' + big + ' 까지 움직였을 때, 모두 몇 초가 지났나요?',
        (big * 5) + ' 초', [big + ' 초', (big * 10) + ' 초', (big * 60) + ' 초'],
        '초침이 큰 눈금 1칸을 가는 데 5초가 걸리므로, ' + big + ' 칸 = ' + big + ' × 5 = ' + (big * 5) + ' 초입니다.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, '영화가 ' + pad2(h1) + ':' + pad2(m1) + ' 에 시작하여 ' + pad2(h2) + ':' + pad2(m2) + ' 에 끝났습니다. 영화 상영 시간은 모두 얼마인가요?',
        dh + ' 시간 ' + dm + ' 분', [(dh + 1) + ' 시간 ' + dm + ' 분', dh + ' 시간 ' + (dm + 15) + ' 분', (dh - 1) + ' 시간 ' + dm + ' 분'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' 시간 ' + dm + ' 분입니다.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, '음악회가 ' + pad2(h1) + ':' + pad2(m1) + ' 에 시작하여 ' + dh + ' 시간 ' + dm + ' 분 동안 열립니다. 음악회는 몇 시에 끝나나요? (24시간제로 답하세요)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        '시는 시끼리, 분은 분끼리 더합니다: ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['100 m 달리기 완주', '초', '분', '시간', '일'],
        ['손뼉 한 번 치기', '초', '분', '시간', '주'],
        ['수학 수업 한 시간 듣기', '분', '초', '시간', '일']
      ]);
      return H.mkQ(1, '"' + pack[0] + '"에 걸리는 시간을 나타낼 때 가장 알맞은 시간의 단위는 무엇인가요?',
        pack[1], [pack[2], pack[3], pack[4]],
        '아주 짧은 동작이나 단거리 달리기는 "초"를 쓰고, 약 35분인 한 시간 수업은 "분"을 씁니다.', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, '같은 날 안에서 다음 중 가장 "이른" 시각은 어느 것인가요?',
        '08:45', ['13:10', '09:05', '18:00'],
        '24시간제에서는 숫자의 크기를 바로 비교하면 됩니다. 08:45가 가장 작으므로 가장 이른 시각입니다.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, '시계에서 시침이 정확히 "2바퀴" 돌았을 때, 지난 시간은 얼마인가요?',
        '1일 (24시간)', ['12시간', '2시간', '60분'],
        '시침이 1바퀴 돌면 12시간이므로, 2바퀴 = 24시간 = 1일입니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, '한밤중 \'오전 12: ' + pad2(m) + '\'을 24시간제로 고쳐 쓰세요(모두 맞아야 점수를 받습니다. 자정에 주의하세요!):',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        '자정 12시는 하루의 시작이므로 24시간제에서는 \'00\'시로 나타냅니다! 따라서 오전 12: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' 는 낮 12시입니다!).',
        { mode: 'mc', trap: '자정 오전 12시를 24시간제 00시로 변환' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, '낮 \'오후 12: ' + pad2(m) + '"을(를) 24시간제로 고쳐 쓰세요 (모두 맞혀야 점수 인정):',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), '오후 12: ' + pad2(m)],
        '낮 12시부터 12시 59분까지는 24시간제에서 12를 더하지 않고 \'12\'를 그대로 유지하여 12: ' + pad2(m) + ' (존재하지 않는 시각 24: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: '낮 오후 12시에 12를 잘못 더해 24시로 변환' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, '그림의 디지털시계를 보고 이 시각을 12시간제로 쓰세요(모두 맞아야 점수를 받습니다):',
        '오전 12: ' + pad2(m), ['오후 12: ' + pad2(m), '오전 00: ' + pad2(m), '밤 00: ' + pad2(m)],
        '00:' + pad2(m) + ' 은(는) 자정이 막 지난 시각이므로 12시간제로 \'오전 12: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX를 12시간제 오전 12:XX로 변환' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, '전시회는 \'오전 ' + h1 + ':30\'부터 \'오후 ' + h2 + ':30\'까지 엽니다. 모두 몇 시간 동안 여나요?',
        diffH + ' 시간', [Math.abs(h1 - h2) + ' 시간', (diffH - 1) + ' 시간', (diffH + 1) + ' 시간'],
        '먼저 24시간제로 바꾸면 오전 ' + h1 + ':30 = ' + pad2(h1) + ':30, 오후 ' + h2 + ':30 = ' + (h2 + 12) + ':30입니다. 빼면 ' + diffH + ' 시간입니다(절대 ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: '낮을 지나는 경과 시간에서 24시간제 변환 누락' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, '수학 경시대회가 14:45에 시작하여 16:20에 끝났습니다. 대회는 모두 몇 시간 몇 분 동안 진행되었나요? (1시간 = 60분임에 주의하세요!)',
        '1시간 35분', ['2시간 25분', '1시간 75분', '1시간 25분'],
        '20분에서 45분을 뺄 수 없으므로 시에서 1시간(60분)을 받아내림합니다: 15:80 − 14:45 = 1시간 35분(100을 받아내림하면 안 됩니다!).',
        { mode: 'mc', trap: '시간 받아내림을 백진법으로 잘못 계산' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, '400 m 달리기에서 ' + p[0] + ' 은(는) 1분 15초가 걸렸고, ' + p[1] + ' 은(는) 80초가 걸렸습니다. 누가 더 빨리 달렸나요? 몇 초 더 빠른가요?',
        p[0] + ' 이(가) 5초 더 빠릅니다', [p[1] + ' 이(가) 5초 더 빠릅니다', p[0] + ' 이(가) 35초 더 빠릅니다', '두 사람 모두 똑같이 빠르다'],
        '1분 15초 = 60 + 15 = 75초 ＜ 80초입니다. 걸린 시간이 적을수록 빠르므로 ' + p[0] + ' 이(가) 80 − 75 = 5초 더 빠릅니다!',
        { mode: 'mc', trap: '분·초를 초로 환산 및 달리기에서 시간이 짧을수록 빠름' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(문장제) 연극 공연 시간은 1시간 45분이고 20:15에 성공적으로 끝났습니다. 연극은 몇 시 몇 분에 시작했나요? (24시간제로 답하세요)',
        '18:30', ['19:30', '18:70', '22:00'],
        '20:15에서 1시간을 받아내림하면 19:75가 되고, 1시간 45분을 빼면 = 18:30에 시작했습니다.',
        { mode: 'word', trap: '시작 시각 거꾸로 구하기 및 60진법 받아내림' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(문장제) 민수는 밤 22:30에 잠자리에 들어 다음 날 오전 06:15에 일어났습니다. 민수는 모두 몇 시간 몇 분 동안 잤나요?',
        '7시간 45분', ['8시간 15분', '16시간 15분', '8시간 45분'],
        '구간별 계산: 22:30부터 24:00(자정)까지 = 1시간 30분, 여기에 00:00부터 06:15까지 = 6시간 15분을 더하면 모두 7시간 45분입니다!',
        { mode: 'word', trap: '자정을 지나는 시간 구간별 계산' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, '그림의 눈금컵을 보고 컵 안에 있는 물은 모두 몇 밀리리터(mL)인가요?',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        '액체의 높이가 눈금 ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' 리터(L)는 몇 밀리리터(mL)인가요?',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 L = 1 000 mL이므로 ' + L + ' L = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' L ' + ml + ' mL\'는 몇 mL인가요?',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L + ml) + ' mL', (tot + 100) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL에 ' + ml + ' mL를 더하면 = ' + tot + ' mL입니다.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL는 몇 L 몇 mL인가요?',
        L + ' L ' + ml + ' mL', [(L * 10) + ' L ' + ml + ' mL', L + ' L ' + (ml / 10) + ' mL', (L + 1) + ' L ' + ml + ' mL'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' L ' + ml + ' mL입니다.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['종이팩 레몬티 1개(250 단위)', '밀리리터(mL)', '리터(L)', '그램(g)', '밀리미터(mm)'],
        ['어항 1개의 물의 양(40 단위)', '리터(L)', '밀리리터(mL)', '킬로그램(kg)', '미터(m)'],
        ['안약 1병(15 단위)', '밀리리터(mL)', '리터(L)', '센티미터(cm)', '킬로그램(kg)'],
        ['욕조 1개의 들이(180 단위)', '리터(L)', '밀리리터(mL)', '킬로미터(km)', '밀리미터(mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '\', 괄호 안에 가장 알맞은 들이 단위는 무엇인가요?',
        pack[1], [pack[2], pack[3], pack[4]],
        '작은 음료수 팩, 약물에는 밀리리터(mL)를 쓰고, 어항, 물통, 욕조에는 리터(L)를 씁니다.', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, '그림의 500 mL 눈금컵을 보고 안에 들어 있는 액체는 몇 mL인지 구하세요.',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        '액체의 높이가 ' + val + ' mL 눈금선을 가리킵니다.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, '우유 1 L를 들이가 ' + cup + ' mL인 컵에 남김없이 부으면 컵 몇 개를 가득 채울 수 있나요?',
        cnt + ' 개', [(cnt * 2) + ' 개', (cnt + 1) + ' 개', '10개'],
        '1 L = 1 000 mL이므로 1 000 ÷ ' + cup + ' = ' + cnt + ' 개가 있습니다.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, '탄산음료 1캔에는 ' + each + ' mL가 들어 있습니다. ' + n + ' 캔을 사면 탄산음료는 모두 몇 mL인가요?',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, '눈금컵에 원래 물이 ' + a + ' mL 들어 있습니다. 꼭 1 L가 되려면 물을 몇 mL 더 부어야 하나요?',
        need + ' mL', [(100 - a > 0 ? 100 - a : need + 100) + ' mL', (need - 100) + ' mL', (1000 + a) + ' mL'],
        '1 L = 1 000 mL이므로 1 000 − ' + a + ' = ' + need + ' mL입니다.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, '가 물병의 들이는 2 500 mL이고, 나 물병의 들이는 3 L입니다. 어느 물병의 들이가 더 큰가요? 몇 mL 더 큰가요?',
        '나 물병이 500 mL 더 큽니다', ['가 물병이 500 mL 더 큽니다', '두 물병의 들이가 같습니다', '나 물병이 1 500 mL 더 큽니다'],
        '3 L = 3 000 mL ＞ 2 500 mL이므로, 3 000 − 2 500 = 500 mL 더 큽니다.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, '\'반 리터\' 주스는 몇 mL인가요?',
        '500 mL', ['50 mL', '5 mL', '250 mL'],
        '1 L = 1 000 mL이고, 반 리터 = 1 000 ÷ 2 = 500 mL입니다.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, '500 mL의 물을 빈 주전자에 모두 부었더니 주전자가 꼭 찼습니다. 이 주전자의 물을 모두 큰 대야에 부었더니 대야의 반만 찼습니다. 이 큰 대야의 [들이]는 얼마인가요?',
        '1 L(1 000 mL)', ['500 mL', '250 mL', '2 L'],
        '500 mL는 큰 대야의 절반에 해당하므로, 큰 대야를 가득 채우면 500 × 2 = 1 000 mL = 1 L입니다!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, '그림의 눈금컵(큰 눈금 1칸이 200 mL)을 보고, 수면이 두 눈금선의 정가운데에 있을 때 컵 안에 있는 물은 몇 mL인지 구하세요.',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        '큰 눈금 1칸이 200 mL이고 반 칸은 100 mL이므로, 수면이 가리키는 곳은 ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: '눈금컵 반 칸 읽기(큰 눈금 200의 절반은 100)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' L ' + ml + ' mL\'는 몇 mL인가요? (백의 자리에 0을 쓰는 것에 주의하세요!)',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL에 ' + ml + ' mL = ' + tot + ' mL입니다(오답: ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'L를 mL로 바꿀 때 백의 자리 0 빠뜨림' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, '생수통에 원래 물이 ' + L + ' L 들어 있었는데, ' + drink + ' mL를 따라 내면 통에 남은 물은 몇 mL인가요?',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL이고, ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'L에서 mL를 뺄 때 먼저 변환하여 천의 자리에서 받아내림해야 함' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, '그림의 500 mL 눈금컵(큰 눈금 1칸이 100 mL)을 보고, 현재 컵 안에 물이 ' + val + ' mL 들어 있을 때 500 mL까지 가득 채우려면 몇 mL를 [더 부어야] 하나요?',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL입니다(눈금컵의 최대 눈금이 1 L가 아니라 500 mL임에 주의하세요!).',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: '500 mL 눈금컵을 1 L로 착각하여 계산' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, '어머니께서 국 1 L를 들이가 300 mL인 국그릇에 모두 나누어 담으려고 합니다. 국을 남김없이 모두 담으려면 국그릇은 최소 몇 개 필요한가요?',
        '4개', ['3번', '5개', '10개'],
        '1 000 ÷ 300 = 3(개)… 100(mL)입니다. 남은 100 mL를 담으려면 그릇이 1개 더 필요하므로(올림) 모두 4개가 필요합니다!',
        { mode: 'fill', trap: '들이 나누어 담기에서 나머지가 있을 때 올림하기' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, '\'1 L 80 mL, 1 800 mL, 2 L, 950 mL\'를 [큰 것부터 작은 것 순서]로 나열하세요(모두 맞아야 점수를 받습니다):',
        '2 L ＞ 1 800 mL ＞ 1 L 80 mL ＞ 950 mL',
        ['2 L ＞ 1 L 80 mL ＞ 1 800 mL ＞ 950 mL', '1 800 mL ＞ 950 mL ＞ 2 L ＞ 1 L 80 mL', '950 mL ＞ 1 L 80 mL ＞ 1 800 mL ＞ 2 L'],
        '모두 mL로 바꾸면 2 000 mL ＞ 1 800 mL ＞ 1 080 mL ＞ 950 mL입니다.',
        { mode: 'mc', trap: '1 L 80 mL(1080 mL)는 1800 mL보다 작음' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(서술형 문장제) 어머니께서 오렌지 주스 1 L와 사과 주스 ' + apple + ' mL를 섞어 과일 펀치를 만들어 어린이 ' + n + ' 명에게 나누어 주었습니다. 한 사람당 ' + cup + ' mL씩 마셨다면 남은 과일 펀치는 몇 mL인가요?',
        rem + ' mL', [(cup * n) + ' mL', tot + ' mL', (rem + 250) + ' mL'],
        '전체 양 = 1 000 + ' + apple + ' = ' + tot + ' mL, 마신 양 = ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL, 남은 양 = ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' mL입니다.',
        { mode: 'word', trap: 'L를 mL로 바꾼 뒤 더하고 곱한 다음 빼기' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(사고력 문제) 가 물통에는 물이 2 L 400 mL, 나 물통에는 물이 1 L 200 mL 들어 있습니다. 가 물통에서 나 물통으로 물을 몇 mL 부어야 두 물통의 물의 양이 같아지나요?',
        move + ' mL', ['1 200 mL', '1 800 mL', '400 mL'],
        '가는 나보다 2 400 − 1 200 = 1 200 mL 더 많으므로, 더 많은 양의 절반을 나에게 부어야 두 통이 같아집니다: 1 200 ÷ 2 = 600 mL(1 200 mL를 부으면 안 됩니다!).',
        { mode: 'word', trap: '많은 쪽에서 적은 쪽으로 옮길 때는 차이의 절반만 옮김' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, '그림의 저울(큰 눈금 1칸이 1 kg, 작은 눈금 1칸이 100 g)을 보고 물건의 무게는 몇 그램(g)인가요?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        '바늘이 ' + Math.floor(g / 1000) + ' kg에서 작은 눈금 ' + ((g % 1000) / 100) + ' 칸 더 간 곳을 가리키므로 = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' 킬로그램(kg)은 몇 그램(g)인가요?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 kg = 1 000 g이므로 ' + kg + ' kg = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' kg ' + g + ' g\'은 몇 g인가요?',
        tot + ' 그램', [(kg * 100 + g) + ' 그램', (kg + g) + ' 그램', (tot + 100) + ' 그램'],
        kg + ' kg = ' + (kg * 1000) + ' g에 ' + g + ' g을 더하면 = ' + tot + ' 그램입니다.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' g은 몇 kg 몇 g인가요?',
        kg + ' kg ' + g + ' 그램', [(kg * 10) + ' kg ' + g + ' 그램', kg + ' kg ' + (g / 10) + ' 그램', (kg + 1) + ' kg ' + g + ' 그램'],
        tot + ' g을 더하면 = ' + (kg * 1000) + ' g + ' + g + ' g을 더하면 = ' + kg + ' kg ' + g + ' 그램입니다.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['초등학교 3학년 학생 1명의 몸무게(약 30 단위)', '킬로그램(kg)', '그램(g)', '밀리미터(mm)', '밀리리터(mL)'],
        ['딸기 1개의 무게(약 20 단위)', '그램(g)', '킬로그램(kg)', '리터(L)', '미터(m)'],
        ['대용량 쌀 1포대(5 단위)', '킬로그램(kg)', '그램(g)', '센티미터(cm)', '밀리리터(mL)'],
        ['연필 한 자루의 무게(약 8 단위)', '그램(g)', '킬로그램(kg)', '리터(L)', '킬로미터(km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '"에서 괄호 안에 알맞은 무게 단위는 무엇입니까?',
        pack[1], [pack[2], pack[3], pack[4]],
        '가벼운 물건(딸기, 연필, 과자)은 그램(g)을 쓰고, 무거운 물건(몸무게, 쌀 포대, 수박)은 킬로그램(kg)을 씁니다.', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' 킬로그램') : (Math.floor(g / 1000) + ' kg ' + (g % 1000) + ' 그램');
      return H.mkQ(1, '그림의 5 kg 저울(작은 눈금 1칸은 100 g)을 보고, 이 과일 봉지의 무게는 얼마인지 구하세요.',
        lbl, [(g / 100) + ' 킬로그램', (Math.floor(g / 1000) + 1) + ' 킬로그램', g + ' 킬로그램'],
        '바늘이 ' + lbl + ' (즉, ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, '밀가루 한 봉지의 무게는 ' + packG + ' 그램입니다. 이 밀가루 몇 봉지를 합치면 딱 1 킬로그램이 되나요?',
        cnt + ' 봉지', [(cnt * 2) + ' 봉지', (cnt + 1) + ' 봉지', '10 봉지'],
        '1 킬로그램 = 1 000 그램; 1 000 ÷ ' + packG + ' = ' + cnt + ' 봉지입니다.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, '사과 한 개의 무게는 ' + g + ' 그램이고, ' + n + ' 개의 똑같은 무게의 사과는 모두 몇 그램인가요?',
        tot + ' 그램', [(tot + g) + ' 그램', (g + n) + ' 그램', (tot - g) + ' 그램'],
        g + ' × ' + n + ' = ' + tot + ' 그램입니다.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, '설탕 한 봉지의 무게는 ' + a + ' 그램이고, 소금 한 봉지의 무게는 ' + b + ' 그램입니다. 두 봉지의 무게는 합쳐서 몇 킬로그램 몇 그램인가요?',
        '1 킬로그램 ' + (tot - 1000) + ' 그램', ['1 킬로그램 ' + tot + ' 그램', '2 킬로그램 ' + (tot - 1000) + ' 그램', (tot - 1000) + ' 그램'],
        a + ' + ' + b + ' = ' + tot + ' 그램 = 1 킬로그램 ' + (tot - 1000) + ' 그램입니다.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, '1 킬로그램짜리 팥 한 봉지에서 ' + sub + ' 그램을 써서 팥죽을 끓이고 나면, 몇 그램이 남나요?',
        rem + ' 그램', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' 그램', (rem - 100) + ' 그램', (1000 + sub) + ' 그램'],
        '1 000 − ' + sub + ' = ' + rem + ' 그램입니다.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, '"1 킬로그램의 철"과 "1 000 그램의 솜" 중 어느 쪽이 더 무겁나요?',
        '둘의 무게가 같습니다', ['1 킬로그램의 철이 더 무겁다', '1 000 그램의 솜이 더 무겁다', '비교할 수 없습니다'],
        '1 킬로그램 = 1 000 그램이므로, 재료가 철이든 솜이든 무게는 완전히 같습니다!', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, '돼지고기 "반 킬로그램"은 몇 그램인가요?',
        '500그램', ['50그램', '5그램', '250그램'],
        '1 킬로그램 = 1 000 그램이므로, 반 킬로그램 = 500 그램입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' kg ' + g + ' 그램"은 몇 그램인가요? (백의 자리에 0을 빠뜨리지 않도록 주의하세요!)',
        tot + ' 그램', [(kg * 100 + g) + ' 그램', (kg * 1000 + g * 10) + ' 그램', (kg + g) + ' 그램'],
        kg + ' kg = ' + (kg * 1000) + ' 그램에 ' + g + ' g을 더하면 = ' + tot + ' 그램입니다. (백의 자리 0을 빼먹고 ' + (kg * 100 + g) + ' 그램으로 쓰지 마세요!)',
        { mode: 'fill', trap: '킬로그램을 그램으로 바꿀 때 백의 자리 0 누락' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, '바구니에 담긴 오렌지가 바구니 무게를 포함해 모두 ' + tot + ' 그램이고, 빈 과일 바구니의 무게가 ' + basket + ' 그램일 때, 바구니 속 오렌지만의 무게는 몇 그램인가요?',
        net + ' 그램', [(tot + basket) + ' 그램', tot + ' 그램', (net - basket) + ' 그램'],
        '알맹이 무게 = 바구니 포함 전체 무게 − 빈 바구니 무게 = ' + tot + ' − ' + basket + ' = ' + net + ' 그램입니다.',
        { mode: 'fill', trap: '용기를 포함해 잰 무게에서 알맹이 무게 구하기' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, '무게가 ' + known + ' g인 수박 한 통과 포도 한 송이를 그림의 저울(작은 눈금 1칸 100 g) 위에 함께 올려놓았을 때 저울이 전체 무게를 가리킵니다. 이 포도 한 송이의 무게는 몇 그램인가요?',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        '저울에서 읽은 전체 무게 = ' + totG + ' g; 포도 무게 = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: '저울 눈금을 읽은 뒤 알고 있는 물건의 무게 빼기' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, '"2 킬로그램 40 그램, 2 400 그램, 3 킬로그램, 980 그램"을 【가벼운 것부터 무거운 것 순서】로 나열하세요 (모두 맞아야 정답):',
        '980 그램 ＜ 2 킬로그램 40 그램 ＜ 2 400 그램 ＜ 3 킬로그램',
        ['980 그램 ＜ 2 400 그램 ＜ 2 킬로그램 40 그램 ＜ 3 킬로그램', '3 킬로그램 ＜ 2 킬로그램 40 그램 ＜ 980 그램 ＜ 2 400 그램', '2 킬로그램 40 그램 ＜ 980 그램 ＜ 2 400 그램 ＜ 3 킬로그램'],
        '모두 g으로 바꾸어 비교하면: 980 g ＜ 2 040 g ＜ 2 400 g ＜ 3 000 g.',
        { mode: 'mc', trap: '2 kg 40 g(2040 g)은 2400 g보다 작습니다' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, '장바구니 하나가 견딜 수 있는 최대 무게는 ' + limitKg + ' 킬로그램입니다. ' + n + ' 상자(각각 ' + boxG + ' 그램)의 과자를 넣으면 장바구니의 허용 무게를 초과할까요? 초과한다면 몇 그램 초과하고, 아니라면 몇 그램을 더 넣을 수 있나요?',
        '무게를 초과하며, 초과 무게는 ' + (totG - limitKg * 1000) + ' 그램',
        ['무게를 초과하지 않으며, 250 그램을 더 넣을 수 있다', '딱 2 킬로그램과 같다', '무게를 초과하며, 450 그램 초과한다'],
        '5 × 450 = 2 250 그램 ＞ 2 000 그램(2 킬로그램)이므로 2 250 − 2 000 = 250 그램 초과합니다!',
        { mode: 'mc', trap: '제한 무게 비교 시 그램으로 단위 통일 필요' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, '가 소포의 무게는 1 킬로그램 250 그램으로 나 소포보다 더 "가벼운" 차이가 ' + diff + ' 그램입니다. 나 소포는 몇 그램인가요?',
        b + ' 그램', [(a - diff) + ' 그램', (b + 100) + ' 그램', (a + 1000) + ' 그램'],
        '가가 더 가볍다는 것은 나가 더 무겁다는 뜻이므로 덧셈을 합니다: 1 250 + ' + diff + ' = ' + b + ' 그램입니다. ("가볍다"만 보고 잘못 빼지 마세요!)',
        { mode: 'fill', trap: '역방향 비교에서 \'가볍다\'를 보고 반대로 더하기' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(풀이 식 쓰기 문장제) 사과 선물 상자 한 상자에 크기가 같은 사과가 모두 ' + n + ' 개 들어 있고, 상자를 포함한 전체 무게는 ' + tot + ' 그램입니다. 빈 선물 상자의 무게가 ' + box + ' 그램일 때, 사과 한 개의 평균 무게는 몇 그램인가요? (반드시 괄호를 사용해 식을 세우세요)',
        each + ' 그램', [Math.round(tot / n) + ' 그램', (tot - box) + ' 그램', (each + 20) + ' 그램'],
        '식: (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' 그램입니다. (빈 상자 무게를 빼지 않고 바로 나누지 마세요!)',
        { mode: 'word', trap: '먼저 빈 상자 무게를 뺀 뒤 똑같이 나누기 (반드시 괄호 사용)' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(사고력 문제) 양팔저울에서 수박 1개의 무게가 똑같은 사과 4개의 무게와 딱 같습니다. 사과 1개의 무게가 ' + apple + ' 그램이라면, 수박 1개와 사과 2개의 무게는 모두 몇 그램인가요?',
        tot + ' 그램', [melon + ' 그램', (apple * 5) + ' 그램', (apple * 8) + ' 그램'],
        '수박 1개 + 사과 2개 = 4 + 2 = 사과 6개의 무게: ' + apple + ' × 6 = ' + tot + ' 그램입니다!',
        { mode: 'word', trap: '같은 무게로 바꾸어 전체 무게 구하기' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, '"' + d + ' 달러 ' + c + ' 각"을 홍콩 상점에서 흔히 쓰는 가격 표기 형식(소수 둘째 자리)으로 쓰세요:',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 각 = 10 센트 = $0.10이므로 ' + d + ' 달러 ' + c + ' 각은 다음과 같이 씁니다: ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, '학용품 가격표에 "$' + d + '.' + c + ' 0"이라고 적혀 있습니다. 이는 몇 달러 몇 각인가요?',
        d + ' 달러 ' + c + ' 각', [d + ' 달러 ' + (c * 10) + ' 각', c + ' 달러 ' + d + ' 각', d + ' 달러 ' + c + ' 센트'],
        '소수점 아래 첫째 자리는 "각"을 나타내므로 ' + d + ' 달러 ' + c + ' 각입니다.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, '볼펜 한 자루가 ' + d1 + ' 달러 ' + c1 + ' 각이고, 공책 한 권이 ' + d2 + ' 달러 ' + c2 + ' 각일 때, 모두 몇 달러를 내야 하나요?',
        tot.toFixed(1) + ' 원', [H.rd(tot + 1, 1).toFixed(1) + ' 원', H.rd(tot - 1, 1).toFixed(1) + ' 원', H.rd(tot + 0.2, 1).toFixed(1) + ' 원'],
        '달러는 달러끼리, 각은 각끼리 더합니다: ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, '계산: $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' 각 + ' + c2 + ' 각 = ' + (c1 + c2) + ' 각 (1 달러 받아올림, 나머지 ' + (c1 + c2 - 10) + ' 각), 합계 $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, '계산: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' 각에서 ' + c2 + ' 각을 뺄 수 없으므로, 달러 자리에서 1 달러를 10 각으로 받아내림합니다: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, '"5 각($0.50)" 동전 몇 개를 모으면 딱 ' + dollars + ' 달러가 되나요?',
        (dollars * 2) + ' 개', [dollars + ' 개', (dollars * 5) + ' 개', (dollars * 10) + ' 개'],
        '5 각 2개 = 1 달러이므로 ' + dollars + ' 달러에는 ' + dollars + ' × 2 = ' + (dollars * 2) + ' 개의 5 각 동전이 필요합니다.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, '액면가 ' + note + ' 달러 홍콩 지폐 1장은 딱 몇 장의 ' + small + ' 달러 지폐로 바꿀 수 있습니까?',
        cnt + ' 장', [(cnt * 2) + ' 장', (cnt + 1) + ' 장', (cnt - 1) + ' 장'],
        note + ' ÷ ' + small + ' = ' + cnt + ' 장 가지고 있습니다.', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, '지갑 안에 ' + n5 + ' 개의 5달러, ' + n2 + ' 개의 2달러와 ' + n50c + ' 개의 5 각 동전이 있다면, 모두 몇 달러인가요?',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, '가격이 $' + price.toFixed(2) + ' 인 동화책 한 권을 사고 50 달러 지폐 1장을 냈을 때, 거스름돈은 몇 달러를 받아야 하나요?',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, '같은 물통을 가 가게에서는 $' + p1.toFixed(2) + ' 에 팔고, 나 가게에서는 $' + p2.toFixed(2) + ' 에 팝니다. 나 가게가 가 가게보다 몇 달러 더 싼가요?',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, '현재 홍콩에서 유통되는 법정 동전 중 다음 중 【없는】 액면가는 무엇인가요?',
        '3달러', ['2달러', '5각', '10원'],
        '홍콩 유통 동전에는 1 각, 2 각, 5 각, 1 달러, 2 달러, 5 달러, 10 달러가 있으며 3 달러 동전은 없습니다.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, '서연이는 에그타르트 $' + a.toFixed(2) + ', 주스 $' + b.toFixed(2) + ' , 빵 $' + c.toFixed(2) + ' 어치를 샀습니다. 모두 몇 달러를 내야 하나요?',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, '가격이 $' + price.toFixed(2) + ' 인 책가방 하나를 사고 100 달러 지폐 1장을 냈을 때, 거스름돈은 몇 달러를 받아야 하나요? (달러에서 각으로 받아내림할 때 주의하세요!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$100을 $100.00으로 쓰고 달러 자리에서 1을 받아내림합니다: $100.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (실수로 $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: '자연수 달러에서 달러·각을 뺄 때 1 달러 받아내림 누락' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, '화보집 한 권이 ' + a + ' 달러이고, 색연필 한 상자가 $' + b.toFixed(2) + ' 일 때, 두 물건의 값은 합쳐서 몇 달러인가요?',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' 달러는 곧 $' + a + '.00이므로 소수점을 맞추어 더합니다: $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: '자연수 달러와 소수 금액의 소수점 자리 맞춤 누락' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, '장난감 모형 한 개는 $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' 에게 지금 있는 돈은 $' + have.toFixed(2) + ' 일 때, 사려면 몇 달러가 더 필요한가요?',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        '부족한 금액 = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: '달러·각 받아내림으로 부족한 금액 구하기' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, '매점 가격표: 샌드위치 $12.80, 핫초코 $9.50, 샐러드 $25.00. 도윤이는 샌드위치 1개와 핫초코 1잔만 샀습니다. 모두 몇 달러를 내야 하나요?',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        '샐러드 가격은 필요 없는 정보이므로, 전체 금액 = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: '가격표 속 불필요한 정보에 의한 혼동' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, '"' + d + ' 달러 ' + c + ' 각"을 가격표에 적을 때 민수는 "$' + d + '.0' + c + '"라고 적었습니다. 이렇게 적은 것이 맞나요? 바르게 고치면 어떻게 써야 하나요?',
        '틀렸습니다. 바르게 쓰면 $' + d + '.' + c + '0',
        ['맞습니다. 바로 $' + d + '.0' + c, '틀렸습니다. 바르게 쓰면 $' + d + '.00' + c, '틀렸습니다. 바르게 쓰면 $0. ' + d + c],
        c + ' 각 = ' + (c * 10) + ' 센트이므로, 소수 첫째 자리에 써서 $' + d + '.' + c + '0($' + d + '.0' + c + ' 은(는) ' + c + ' 센트입니다!).',
        { mode: 'mc', trap: '달러·각을 달러·센트로 잘못 표기 ($X.0Y 대 $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, '학용품을 사는 데 모두 $' + price.toFixed(2) + ' 가 필요합니다. 수진이가 【20 달러 지폐 두 장】을 냈다면 거스름돈은 몇 달러를 받아야 하나요?',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '20 달러 지폐 두 장은 모두 $40.00이므로, 거스름돈 = $40.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: '여러 장의 지폐 총 지불 금액 계산' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(풀이 식 쓰기 문장제) 마트 할인 행사로 "$50 이상 구매 시 $5 즉시 할인"을 합니다. 어머니께서 $28.50짜리 과일과 $26.80짜리 우유를 사고 100 달러 지폐를 내셨다면, 거스름돈은 몇 달러를 받아야 하나요? (반드시 괄호를 사용해 식을 세우세요)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        '가로셈 식: 100 − (28.50 + 26.80 − 5) = 100 − 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: '기준 금액 이상 할인과 100 달러에서 소수 금액 거스름돈 계산' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(풀이 식 쓰기 문장제) 초콜릿 한 상자의 가격은 $' + p.toFixed(2) + ', 아빠가 2상자를 사고 50원 지폐 1장을 냈다면, 거스름돈은 얼마인가요?',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2상자는 모두 $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + '; 거스름돈은 $50.00 − $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: '같은 가격의 물건 두 개의 합계와 거스름돈' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, '그림의 두 직선 A와 B를 살펴보세요. 두 직선은 서로 어떤 관계인가요?',
        '서로 평행합니다(한 쌍의 평행선)', ['서로 수직입니다', '만나서 예각을 이룹니다', '굽은 선입니다'],
        '직선 A와 B는 양쪽으로 아무리 길게 늘려도 영원히 만나지 않으며, 수직 거리가 어디서나 같으므로 한 쌍의 평행선입니다.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, '그림에서 두 직선이 만나 직각(90°)을 이루고 있습니다. 이 두 직선을 무엇이라고 부르나요?',
        '수선(서로 수직인 직선)', ['평행선(서로 평행)', '곡선', '곡선'],
        '만나서 직각을 이루는 두 직선을 \'수선\'이라고 하고, 영원히 만나지 않는 두 직선을 \'평행선\'이라고 합니다.',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, '한 평면 위에서 \'한 쌍의 평행선\'에 대한 설명으로 가장 알맞은 것은 무엇인가요?',
        '두 직선이 영원히 만나지 않고, 두 직선 사이의 수직 거리가 어디서나 같다',
        ['두 선분이 지금 당장 닿아 있지 않기만 하면 평행선이다', '길이가 반드시 똑같아야 하는 두 선분이다', '반드시 가로로 놓여야 하는 두 직선이다'],
        '평행선의 핵심은 \'끝없이 늘려도 영원히 만나지 않는다\'는 것과 \'수직 거리가 어디서나 같다\'는 점이며, 길이가 같거나 반드시 가로여야 하는 것은 아닙니다.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['곧게 뻗은 지하철의 두 철길', '자의 위아래 두 반듯한 모서리', '횡단보도의 하얀색 직선 줄무늬', '직사각형 칠판의 위아래 두 테두리']);
      return H.mkQ(1, '다음 중 생활 속에서 \'평행선\'을 가장 잘 나타내는 예는 무엇인가요?',
        good, ['벌어진 가위의 두 날', '시계가 3시 정각일 때의 시침과 분침', '영어 알파벳 \'V\'의 두 획'],
        good + ' 사이의 거리는 어디서나 같고 만나지 않으므로 평행선의 예입니다.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, '직사각형에는 서로 평행한 마주 보는 변이 모두 몇 쌍 있나요?',
        '2쌍', ['1쌍', '4쌍', '0쌍'],
        '직사각형에는 \'위아래\' 1쌍과 \'양옆\' 1쌍이 있어, 모두 2쌍의 평행한 마주 보는 변이 있습니다.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, '그림의 사다리꼴을 보세요. 서로 평행한 변은 모두 몇 쌍이며, 어느 두 변인가요?',
        '1쌍뿐입니다(윗변 A와 아랫변 C)', ['2쌍입니다(A와 C, 그리고 B와 D)', '4쌍입니다', '평행한 변이 없습니다'],
        '사다리꼴은 마주 보는 변 중 한 쌍만 평행합니다(A // C). 나머지 두 변 B와 D를 위로 늘리면 결국 만나게 됩니다.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, '삼각형에는 서로 평행한 변이 최대 몇 쌍까지 있을 수 있나요?',
        '0쌍(평행한 변이 없음)', ['1쌍', '2쌍', '3쌍'],
        '삼각형은 어느 두 변을 골라도 꼭짓점에서 만나므로, 평행한 변이 절대로 있을 수 없습니다!', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, '\'정육각형\'에는 서로 평행한 마주 보는 변이 모두 몇 쌍 있나요?',
        '3쌍', ['2쌍', '6쌍', '1쌍'],
        '정육각형의 6개 변은 두 개씩 서로 마주 보며 평행하므로, 모두 6 ÷ 2 = 3쌍의 평행선이 있습니다.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, '직선 A와 직선 B는 서로 평행합니다. 왼쪽 끝에서 잰 두 직선 사이의 수직 거리가 ' + d + ' cm라면, 오른쪽으로 20 cm 이동한 뒤 두 직선 사이의 수직 거리는 몇 cm인가요?',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        '평행선 사이의 거리는 어디서나 같으므로 오른쪽으로 아무리 멀리 이동해도 수직 거리는 여전히 ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, '주어진 직선과 평행한 직선을 정확하게 그릴 때, 보통 어떤 도구를 맞대어 밀면서 그리나요?',
        '자 1개와 직각삼각자 1개', ['컴퍼스 1개만 있으면 됨', '지우개 1개만 있으면 됨', '각도기만 있으면 됨'],
        '삼각자의 직각을 낀 한 변을 자에 꼭 대고 미끄러지듯 이동하면 평행선을 정확하게 그릴 수 있습니다.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, '인쇄체 영어 대문자 중에서 한 쌍의 \'평행선\'이 들어 있는 글자는 어느 것인가요?',
        good, ['L', 'T', 'V'],
        '알파벳 ' + good + ' 에는 서로 평행한 획이 들어 있습니다. L과 T에는 수직인 선만 있고, V는 두 변이 서로 만납니다.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, '오른쪽 위로 45° 기울어진 두 직선 사이의 거리가 어디서나 같습니다. 이 두 직선은 평행선인가요?',
        '네, 평행선은 가로, 세로 또는 어떤 기울어진 방향이든 될 수 있습니다',
        ['아니요, 평행선은 반드시 가로선이어야 합니다', '아니요, 비스듬한 선은 절대로 평행선이 될 수 없습니다', '세로선만 평행선으로 인정됩니다'],
        '한 평면 위에서 영원히 만나지 않기만 하면, 어떤 방향(가로, 세로, 비스듬한 방향)이든 모두 평행선이 될 수 있습니다!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, '그림의 두 초록색 선분을 보세요. 지금은 만나지 않는데, 평행선인가요? 그 이유는 무엇인가요?',
        '아니요, 두 선분 사이의 거리가 점점 좁아져서 오른쪽으로 늘리면 반드시 만나기 때문입니다',
        ['네, 그림에서 두 선이 서로 닿지 않았기 때문입니다', '맞습니다. 둘 다 직선이기 때문입니다', '알 수 없다'],
        '평행인지 아닌지는 \'끝없이 늘렸을 때\' 만나는지를 보아야 합니다! 그림은 왼쪽이 넓고 오른쪽이 좁아 늘리면 반드시 만나므로 평행선이 아닙니다!',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: '짧은 선분이 당장 만나지 않는다고 평행선으로 착각함' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, '선분 가는 길이가 3 cm이고 선분 나는 길이가 10 cm입니다. 두 선분이 가로로 놓여 있고 사이의 거리가 어디서나 4 cm일 때, 두 선분은 서로 평행한가요?',
        '서로 평행합니다(평행은 선분의 길이와 관계없음)', ['평행하지 않습니다. 길이가 같지 않기 때문입니다', '평행하지 않습니다. 너무 짧기 때문입니다', '수직이라고만 할 수 있습니다'],
        '평행 여부는 방향이 같은지와 늘렸을 때 영원히 만나지 않는지만 보며, 두 선분 자체의 길이와는 전혀 관계가 없습니다!',
        { mode: 'mc', trap: '평행한 두 선분은 길이가 반드시 같아야 한다고 착각함' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, '한 평면 위에서 직선 A가 직선 C와 수직이고, 직선 B도 직선 C와 수직입니다(A와 B는 서로 다른 직선입니다). 직선 A와 직선 B는 서로 어떤 관계인가요?',
        '서로 평행합니다', ['서로 수직입니다', '만나서 예각을 이룹니다', '아무런 관계가 없습니다'],
        '한 평면 위에서 같은 직선에 동시에 수직인 두 직선은 반드시 \'서로 평행\'합니다(예: 사다리의 두 세로 기둥이 가로대에 모두 수직임).',
        { mode: 'mc', trap: '같은 직선에 수직인 두 직선은 반드시 서로 평행함' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, '두 평행선 사이의 수직 거리는 ' + d + ' cm입니다. 두 평행선 사이에 두 직선을 잇는 \'비스듬한 선분\'을 하나 그으면, 이 선분의 길이는 반드시 어떠한가요?',
        '다음보다 길다: ' + d + ' cm', ['다음과 같다: ' + d + ' cm', '다음보다 짧다: ' + d + ' cm', '반드시 ' + (d * 2) + ' cm'],
        '두 평행선 사이에서는 \'수직 선분이 가장 짧다\'이므로, 비스듬히 이은 선분은 어떤 것이든 수직 거리인 ' + d + ' cm보다 더 깁니다!',
        { mode: 'mc', trap: '평행선 사이에서는 수직 선분이 가장 짧음' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, '영어 대문자 \'E\'에서 위, 가운데, 아래에 있는 세 개의 가로 선분은 서로 평행합니다. 이 선분들로 모두 몇 쌍의 평행선을 만들 수 있나요?',
        '3쌍(위-가운데, 가운데-아래, 위-아래)', ['1쌍', '2쌍', '6쌍'],
        '서로 평행한 3개의 직선을 두 개씩 짝지으면 1번과 2번, 2번과 3번, 1번과 3번으로 모두 3쌍이 됩니다!',
        { mode: 'mc', trap: '평행선 3개는 2쌍이 아니라 3쌍으로 짝지을 수 있음' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, '가로로 놓인 두 평행선 사이에 위아래 두 직선을 잇는 수직 선분을 3개 그었습니다. 이 3개 수직 선분의 길이와 위치 관계는 어떠한가요?',
        '길이가 모두 같고, 서로 평행합니다',
        ['길이는 서로 다르지만, 서로 평행합니다', '길이는 같지만, 서로 만납니다', '가운데에 있는 선분만 가장 깁니다'],
        '평행선 사이의 거리는 어디서나 같고, 같은 직선에 수직인 선분들은 서로 평행하므로, 3개의 수직 선분은 길이도 같고 서로 평행합니다!',
        { mode: 'mc', trap: '평행선 사이의 모든 수직 선분은 길이도 같고 서로 평행함' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(생각 문제) 한 평면 위에서 \'서로 다른 방향의 두 쌍의 평행선\'을 겹쳐 교차시켰을 때, 가운데에 둘러싸여 만들어지는 사각형은 \'반드시\' 어떤 도형이 되나요?',
        '평행사변형', ['사다리꼴', '정사각형', '삼각형'],
        '둘러싸여 만들어진 사각형은 마주 보는 두 쌍의 변이 모두 평행하므로 반드시 평행사변형이 됩니다(두 쌍이 서로 수직이면 직사각형이나 정사각형이 되지만, 이 역시 평행사변형에 속합니다)!',
        { mode: 'mc', trap: '두 쌍의 평행선이 만나면 반드시 평행사변형이 만들어짐' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(생각 문제) 정오각형에는 서로 평행한 변이 모두 몇 쌍 있나요?(변의 수가 홀수인 정다각형에 주의하세요!)',
        '0쌍(서로 평행한 변이 없음)', ['1쌍', '2쌍', '5쌍'],
        '변의 수가 \'짝수\'인 정다각형(정사각형, 정육각형, 정팔각형…)만 마주 보는 변이 평행하며, 정오각형에는 평행한 변이 하나도 없습니다!',
        { mode: 'mc', trap: '변의 수가 홀수인 정다각형에는 평행한 마주 보는 변이 없음' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, '\'평행사변형\'이 반드시 가지고 있는 성질로 알맞은 것은 무엇인가요?',
        '마주 보는 두 쌍의 변이 각각 평행하고, 마주 보는 변의 길이가 같다',
        ['마주 보는 한 쌍의 변만 평행하다', '네 변의 길이가 반드시 모두 같다', '네 각이 반드시 모두 직각이다'],
        '평행사변형은 마주 보는 두 쌍의 변이 평행하고 길이가 같으며, 마주 보는 각의 크기가 같습니다. 하지만 반드시 직각이 있거나 네 변의 길이가 모두 같은 것은 아닙니다.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, '\'마주 보는 한 쌍의 변만 평행한\' 사각형을 무엇이라고 부르나요?',
        '사다리꼴', ['평행사변형', '직사각형', '정사각형'],
        '마주 보는 한 쌍의 변만 평행한 사각형은 사다리꼴입니다.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, '평행사변형에서 이웃하는 두 변의 길이가 각각 ' + a + ' cm와 ' + b + ' cm일 때, 나머지 두 변의 길이는 각각 몇 cm인가요?',
        a + ' cm와 ' + b + ' cm', [a + ' cm와 ' + a + ' cm', b + ' cm와 ' + b + ' cm', (a + b) + ' cm와 ' + b + ' cm'],
        '평행사변형은 마주 보는 변의 길이가 같으므로, 마주 보는 나머지 두 변의 길이도 각각 ' + a + ' cm와 ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, '평행사변형의 이웃하는 두 변의 길이가 각각 ' + a + ' 센티미터와 ' + b + ' 센티미터일 때, 네 변의 길이의 합(둘레)은 몇 센티미터인가요?',
        p + ' 센티미터', [(a + b) + ' 센티미터', (a * b) + ' 센티미터', (2 * a + b) + ' 센티미터'],
        '마주 보는 변의 길이가 같으므로, 전체 길이 = (' + a + ' + ' + b + ') × 2 = ' + p + ' 센티미터입니다.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, '\'직각사다리꼴\' 안에는 직각이 모두 몇 개 있나요?',
        '2개', ['1개', '3번', '4개'],
        '사다리꼴은 윗변과 아랫변이 평행하므로, 한 옆변이 밑변에 수직이면 윗변과 아랫변에 각각 직각을 하나씩 이루어 모두 2개의 직각이 생깁니다!', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, '\'등변사다리꼴\'은 한 쌍의 마주 보는 변만 평행한 것 외에 또 어떤 특별한 성질이 있나요?',
        '평행하지 않은 두 옆변의 길이가 같다', ['윗변과 아랫변의 길이가 같다', '네 변의 길이가 모두 같다', '네 각이 모두 직각이다'],
        '등변사다리꼴은 비스듬한 두 옆변의 길이가 같습니다(하지만 윗변과 아랫변의 길이는 같으면 안 되며, 같으면 평행사변형이 됩니다!).', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, '홍콩 초등학교 수학 분류 기준으로, 다음 중 평행사변형에 【속하는】 사각형은 어느 것인가요?',
        '직사각형과 정사각형은 모두 평행사변형에 속합니다',
        ['기울어진 모양만 평행사변형이고, 직사각형은 아닙니다', '사다리꼴은 평행사변형에 속합니다', '정사각형만 해당하고, 직사각형은 아닙니다'],
        '직사각형과 정사각형 모두 마주 보는 두 쌍의 변이 평행하므로 평행사변형의 정의에 완전히 맞습니다!', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, '민수가 빨대 4개로 평행사변형을 만들려고 합니다. 다음 중 평행사변형을 【만들 수 있는】 빨대 길이의 묶음은 어느 것인가요?',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        '평행사변형은 마주 보는 변의 길이가 같아야 하므로, 빨대 4개는 길이가 같은 두 쌍(6, 6, 9, 9)이어야 합니다.', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, '\'등변사다리꼴\'을 만들려고 할 때, 다음 중 변의 길이로 가장 알맞은 것은 어느 것인가요?',
        '윗변 5 cm, 아랫변 9 cm, 두 옆변 각각 6 cm',
        ['윗변 7 cm, 아랫변 7 cm, 두 옆변 각각 6 cm', '네 변이 모두 6 cm', '윗변 5 cm, 아랫변 9 cm, 두 옆변 4 cm와 7 cm'],
        '등변사다리꼴은 반드시 \'두 옆변의 길이가 같고\' \'윗변과 아랫변의 길이가 달라야\' 합니다(윗변과 아랫변이 모두 7 cm이면 평행사변형이 됩니다!).', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, '사다리꼴에서 서로 평행한 한 쌍의 마주 보는 변을 무엇이라고 하나요?',
        '윗변과 아랫변', ['두 옆변', '대각선', '높이와 빗변'],
        '사다리꼴에서 서로 평행한 한 쌍의 변은 \'윗변\'과 \'아랫변\'입니다(사다리꼴을 옆으로 눕혀 놓아도 평행한 두 변은 여전히 윗변과 아랫변입니다!).', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, '접이식 철문이나 옷걸이 격자를 \'평행사변형\' 모양으로 만드는 것은 평행사변형의 어떤 성질을 이용한 것인가요?',
        '당기면 모양이 쉽게 변함(안정성이 없음)', ['절대 모양이 변하지 않음(안정성이 있음)', '한 쌍의 변만 서로 평행함', '네 각이 모두 직각으로 고정되어 있음'],
        '삼각형은 모양이 잘 변하지 않아 튼튼하지만, 평행사변형은 움직여 모양이 쉽게 변하므로 접이식 대문에 알맞습니다.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, '평행사변형과 사다리꼴은 각각 변이 몇 개, 각이 몇 개 있나요?',
        '변 4개, 각 4개', ['변 3개, 각 3개', '변 4개, 각 2개', '변 5개, 각 5개'],
        '두 도형 모두 사각형이므로 각각 곧은 변 4개와 각 4개가 있습니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, '기하판에 고무줄로 직사각형(윗변 5칸, 아랫변 5칸)을 만들었습니다. 오른쪽 위 꼭짓점의 고무줄만 오른쪽으로 2칸 늘려(윗변 7칸, 아랫변 5칸) 놓으면 어떤 사각형이 되나요?',
        '직각사다리꼴', ['평행사변형', '정사각형', '마름모'],
        '윗변과 아랫변은 여전히 평행하지만 길이가 서로 같지 않고(7 ≠ 5), 왼쪽에 직각이 2개 남아 있으므로 \'직각사다리꼴\'이 됩니다!',
        { mode: 'mc', trap: '기하판에서 꼭짓점 하나를 움직여 평행사변형을 사다리꼴로 바꾸기' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, '사다리꼴에는 직각이 \'최대\' 몇 개까지 있을 수 있나요?',
        '2개', ['1개', '3번', '4개'],
        '사각형에 직각이 3개 있으면 나머지 4번째 각도 반드시 직각이 되어 직사각형이 됩니다(두 쌍의 마주 보는 변이 평행하므로 더 이상 사다리꼴이 아닙니다!). 따라서 사다리꼴에는 직각이 최대 2개까지만 있을 수 있습니다!',
        { mode: 'mc', trap: '사다리꼴은 직각을 3개나 4개 가질 수 없음' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, '사다리꼴에는 길이가 같은 변이 \'최대\' 몇 개까지 있을 수 있나요?',
        '3개', ['2개', '4개', '0개'],
        '네 변의 길이가 모두 같으면 마름모나 정사각형이 됩니다(두 쌍의 평행한 변이 있어 사다리꼴이 아님). 하지만 \'윗변 = 왼쪽 옆변 = 오른쪽 옆변\'인 등변사다리꼴은 세 변의 길이가 같을 수 있습니다!',
        { mode: 'mc', trap: '사다리꼴은 최대 3변까지만 길이가 같을 수 있음(4변이 같으면 마름모가 됨)' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, '사다리꼴을 90° 회전하여 옆으로 눕혀서 서로 평행한 두 변이 왼쪽과 오른쪽에 오도록 놓았습니다. 이 도형은 여전히 사다리꼴인가요?',
        '예, 도형의 모양은 회전 방향에 따라 바뀌지 않습니다', ['아니요, 사다리꼴의 평행한 변은 반드시 위아래에 있어야 합니다', '평행사변형으로 바뀝니다', '직사각형으로 바뀝니다'],
        '\'한 쌍의 마주 보는 변만 서로 평행하다\'는 조건을 만족하면 어느 방향으로 회전해도 여전히 사다리꼴입니다!',
        { mode: 'mc', trap: '도형을 회전해도 모양은 변하지 않음' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, '직사각형 틀을 옆으로 밀어 기울여서 일반적인 평행사변형으로 만들면, 네 변의 길이와 네 각은 어떻게 변하나요?',
        '네 변의 길이는 변하지 않고, 네 직각은 예각 2개와 둔각 2개로 변합니다',
        ['네 변의 길이가 짧아지고, 네 각은 그대로 직각입니다', '마주 보는 변의 길이가 달라지고, 사다리꼴이 됩니다', '네 변의 길이가 길어지고, 직각이 2개 생깁니다'],
        '틀의 변 길이는 변하지 않았으므로 마주 보는 변의 길이는 여전히 같고 평행하지만, 90° 각 4개는 예각 2개와 둔각 2개로 바뀝니다.',
        { mode: 'mc', trap: '틀을 기울이면 변의 길이는 같지만 각의 크기가 변함' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, '\'정사각형, 직사각형, 일반적인 평행사변형, 직각사다리꼴, 등변사다리꼴\' 중에서 \'두 쌍의 마주 보는 변이 평행한\' 도형은 모두 몇 가지인가요? (모두 맞혀야 점수 인정)',
        '3가지(정사각형, 직사각형, 일반적인 평행사변형)', ['1가지(일반적인 평행사변형만 해당)', '2가지(직사각형과 정사각형)', '5가지 모두 해당함'],
        '두 종류의 사다리꼴은 모두 평행한 변이 한 쌍뿐입니다. 정사각형, 직사각형, 일반적인 평행사변형 총 3가지가 두 쌍의 평행한 변을 가집니다.',
        { mode: 'mc', trap: '사각형 분류 시 정사각형과 직사각형을 빠뜨리기 쉬움' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(문장제) 등변사다리꼴의 윗변 길이가 ' + top + ' cm, 아랫변 길이가 ' + bot + ' cm이고, 한 옆변의 길이가 ' + leg + ' cm입니다. 길이가 30 cm인 리본으로 이 등변사다리꼴의 바깥쪽 둘레를 한 바퀴 두를 때, 리본이 충분한가요? 몇 cm가 남거나 모자라나요?',
        '충분하며, 남는 돈은 ' + (30 - p) + ' cm', ['충분하지 않음, 부족한 길이: ' + (30 - p) + ' cm', '충분하며, 남는 돈은 ' + (30 - top - bot - leg) + ' cm', '딱 맞게 모두 씀'],
        '등변사다리꼴의 두 옆변은 모두 길이가 ' + leg + ' cm이므로, 둘레 = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm이므로, 남는 길이는 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: '등변사다리꼴의 둘레를 구할 때는 두 옆변을 모두 더해야 함' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(사고력 문제) 윗변이 ' + top + ' cm, 아랫변이 ' + bot + ' cm, 왼쪽 옆변이 ' + leg + ' cm인 사다리꼴에서 왼쪽 옆변과 평행한 방향으로 한 번 잘라 평행사변형 1개와 삼각형 1개로 나누었습니다. 이 삼각형의 밑변의 길이는 몇 cm인가요?',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        '나누어진 평행사변형의 윗변과 아랫변은 모두 ' + top + ' cm이므로, 원래 아랫변에서 남은 부분(삼각형의 밑변) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: '사다리꼴을 평행사변형과 삼각형으로 나누었을 때의 밑변 관계' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, '그림에 있는 삼각형의 세 변의 길이를 보고, 어떤 삼각형인지 고르세요.',
        '정삼각형', ['세 변의 길이가 모두 다른 삼각형', '직각삼각형', '둔각삼각형'],
        '세 변의 길이가 모두 ' + s + ' cm로 같으므로 정삼각형입니다.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, '그림에 있는 삼각형의 변의 길이를 보고, 어떤 삼각형인지 고르세요.',
        '이등변삼각형', ['정삼각형', '세 변의 길이가 모두 다른 삼각형', '직각삼각형'],
        '두 변의 길이가 같고(각각 ' + leg + ' cm), 나머지 한 변의 길이는 다르므로 이등변삼각형입니다.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, '그림을 보세요. 이 삼각형은 직각이 하나 있고 세 변의 길이가 모두 다릅니다(6 cm, 8 cm, 10 cm). 이 삼각형의 이름은 무엇인가요?',
        '직각삼각형', ['정삼각형', '이등변삼각형', '직각이등변삼각형'],
        '직각이 하나 있고 세 변의 길이가 모두 다르므로 (이등변삼각형이 아닌) 직각삼각형입니다.',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, '그림을 보세요. 이 삼각형은 직각이 하나 있고, 직각을 낀 두 변의 길이가 모두 ' + s + ' cm입니다. 이 삼각형은 어떤 두 가지 삼각형의 성질을 동시에 가지고 있나요?',
        '직각이등변삼각형(이등변삼각형이면서 직각삼각형)',
        ['세 변의 길이가 같은 직각삼각형', '세 변의 길이가 모두 다른 직각삼각형', '이등변삼각형일 뿐, 직각삼각형은 아님'],
        '두 변의 길이가 같고 직각이 하나 있으므로 \'직각이등변삼각형\'이라고 합니다.',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, '정삼각형의 한 변의 길이가 ' + s + ' cm일 때, 둘레는 몇 cm인가요?',
        p + ' 센티미터', [(s * 4) + ' 센티미터', (s * 2) + ' 센티미터', (s + 3) + ' 센티미터'],
        '정삼각형은 세 변의 길이가 같으므로: ' + s + ' × 3 = ' + p + ' 센티미터입니다.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, '길이가 ' + p + ' cm인 철사로 정삼각형을 남김없이 딱 맞게 만들었을 때, 한 변의 길이는 몇 cm인가요?',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        '한 변의 길이 = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, '이등변삼각형의 밑변의 길이가 ' + base + ' cm이고, 한 옆변의 길이가 ' + leg + ' cm일 때, 둘레는 몇 cm인가요?',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        '길이가 같은 두 변이 모두 ' + leg + ' cm이므로, 둘레 = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, '이등변삼각형의 둘레가 ' + p + ' cm이고, 밑변의 길이가 ' + base + ' cm일 때, 길이가 같은 두 변 중 한 변의 길이는 몇 cm인가요?',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        '한 변의 길이 = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, '자전거 프레임이나 다리의 철골 구조를 \'삼각형\' 모양으로 만드는 것은 삼각형의 어떤 성질을 이용한 것인가요?',
        '튼튼하고 모양이 쉽게 변하지 않음(안정성이 있음)', ['쉽게 늘어나고 줄어듦', '세 변의 길이가 반드시 같음', '반드시 직각이 있음'],
        '삼각형은 세 변의 길이가 정해지면 모양이 변하지 않아 매우 안정적입니다.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, '정삼각형의 세 안쪽 각에는 어떤 성질이 있나요?',
        '세 각의 크기가 모두 같습니다(모두 예각)', ['직각 1개와 예각 2개가 있습니다', '둔각 1개와 예각 2개가 있습니다', '세 각의 크기가 서로 다릅니다'],
        '정삼각형은 세 변의 길이가 같고, 세 각의 크기도 모두 같습니다(모두 60°인 예각).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, '다음 중 \'세 변의 길이가 모두 다른 삼각형\'을 만드는 변의 길이 모음은 어느 것인가요?',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        '5, 7, 9는 세 변의 길이가 모두 다르므로 세 변의 길이가 모두 다른 삼각형입니다.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, '책상 위에 4 cm, 7 cm, 7 cm, 10 cm짜리 빨대 4개가 있습니다. 이 중 3개를 골라 이등변삼각형을 만들려면 어떻게 골라야 할까요?',
        '7 cm, 7 cm와 4 cm(또는 7 cm, 7 cm와 10 cm)를 고른다',
        ['4 cm, 7 cm와 10 cm를 고른다', '4개를 모두 함께 써야만 만들 수 있다', '이등변삼각형을 만들 수 없다'],
        '길이가 같은 7 cm 빨대 2개를 반드시 포함해야 하며, 밑변으로는 4 cm나 10 cm 모두 가능합니다(7 + 7 > 10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, '홍콩 초등학교 수학 분류 정의에 따를 때, 다음 중 \'옳은\' 설명은 어느 것인가요?',
        '모든 정삼각형은 이등변삼각형에 속한다',
        ['정삼각형은 이등변삼각형에 속하지 않는다', '모든 이등변삼각형은 정삼각형이다', '정삼각형은 직각삼각형이 될 수 있다'],
        '이등변삼각형의 정의는 \'적어도 두 변의 길이가 같은 삼각형\'입니다. 정삼각형은 세 변의 길이가 모두 같으므로 당연히 \'적어도 두 변이 같다\'는 조건을 만족하여 반드시 이등변삼각형에 속합니다!',
        { mode: 'mc', trap: '홍콩 수학 포함 관계 정의: 정삼각형은 이등변삼각형에 속함' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, '삼각형에는 직각이 \'최대\' 몇 개까지 있을 수 있나요?',
        '1개', ['2개', '3번', '0개'],
        '직각이 2개 있으면 두 변이 서로 평행하게 되어 세 번째 꼭짓점에서 만날 수 없으며(세 각의 합도 180°를 넘음), 따라서 직각은 최대 1개까지만 있을 수 있습니다!',
        { mode: 'mc', trap: '삼각형에는 직각이 최대 1개만 있을 수 있음' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, '서연이가 말했습니다. \'나는 【세 변의 길이가 같은 직각삼각형】을 그릴 수 있어.\' 여러분은 동의하나요? 그 이유는 무엇인가요?',
        '동의하지 않습니다. 정삼각형은 세 각의 크기가 모두 같아서(모두 예각) 직각이 있을 수 없습니다',
        ['동의합니다. 정삼각형을 바르게 펴면 직각이 생깁니다', '동의합니다. 정사각형을 반으로 자르면 세 변의 길이가 같은 직각삼각형이 됩니다', '동의하지 않습니다. 정삼각형에는 둔각이 있습니다'],
        '정사각형을 반으로 자른 것은 \'직각이등변삼각형\'(빗변이 직각을 낀 변보다 김)이지, 세 변의 길이가 같은 직각삼각형이 절대 아닙니다! 정삼각형의 세 각은 반드시 모두 60°인 예각입니다!',
        { mode: 'mc', trap: '직각이등변삼각형을 세 변의 길이가 같은 직각삼각형으로 착각함' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, '다음 중 어느 길이의 빨대 모음으로는 삼각형을 만들 수 \'없나요\'? (짧은 두 변의 합에 주의하세요!)',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8이므로, 짧은 두 변을 더해도 가장 긴 변보다 짧아 삼각형을 이어 만들 수 없습니다!',
        { mode: 'mc', trap: '짧은 두 변의 합은 나머지 한 변보다 커야 함' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, '길이가 4 cm, 5 cm, 9 cm인 빨대 3개의 끝을 서로 이어서 삼각형을 만들 수 있나요?',
        '만들 수 없습니다. 4 + 5 = 9이므로 일직선으로 겹쳐질 뿐입니다',
        ['만들 수 있으며, 세 변의 길이가 모두 다른 삼각형이 됩니다', '만들 수 있으며, 직각삼각형이 됩니다', '만들 수 있으며, 이등변삼각형이 됩니다'],
        '짧은 두 변의 합은 반드시 나머지 한 변보다 \'더 커야\' 합니다(4 + 5 = 9이면 평평한 일직선이 될 뿐 삼각형을 만들 수 없습니다!).',
        { mode: 'mc', trap: '짧은 두 변의 합이 나머지 한 변과 같아도 삼각형을 만들 수 없음' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, '어떤 이등변삼각형의 두 변의 길이가 각각 3 cm와 7 cm일 때, 이 이등변삼각형의 둘레는 몇 cm인가요? (삼각형을 만들 수 있는지 꼭 확인하세요!)',
        '17 cm', ['13 cm', '13 cm 또는 17 cm 모두 가능하다', '10 cm'],
        '길이가 같은 변이 3 cm라면 3 + 3 = 6 < 7이므로 삼각형을 만들 수 없습니다! 따라서 길이가 같은 두 변은 반드시 7 cm여야 하며, 세 변은 7, 7, 3이고 둘레 = 7 + 7 + 3 = 17 cm입니다!',
        { mode: 'fill', trap: '이등변삼각형의 두 변으로 둘레를 구할 때 삼각형 세 변의 길이 조건으로 맞지 않는 답 걸러내기' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(식 세우기 응용문제) 한 변의 길이가 ' + sqS + ' cm인 정사각형을 딱 맞게 둘러싼 철사를 풀어 정삼각형을 만들었습니다. 이 정삼각형의 한 변의 길이는 몇 cm인가요?',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        '철사의 전체 길이 = ' + sqS + ' × 4 = ' + p + ' cm, 정삼각형의 한 변의 길이 = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: '둘레가 같음을 이용한 도형 변환' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(사고력 문제) 봉투 안에 삼각형이 들어 있는데 \'예각 1개\'만 보입니다. 이 삼각형은 어떤 삼각형일 수 있나요?',
        '예각삼각형, 직각삼각형, 둔각삼각형 모두 가능합니다',
        ['반드시 예각삼각형입니다', '반드시 정삼각형입니다', '절대 둔각삼각형이 아닙니다'],
        '모든 삼각형에는 예각이 적어도 2개 있습니다! 따라서 예각 1개만 보고는 나머지 두 각을 알 수 없으므로 세 종류의 삼각형이 모두 가능합니다!',
        { mode: 'mc', trap: '모든 삼각형은 예각을 적어도 두 개 가집니다' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['교문', '운동장', '도서관', '음악실', '정자', '급식실', '미술실', '강당', '정원'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, '북쪽'], [7, '남쪽'], [5, '동쪽'], [3, '서쪽']]);
      return H.mkQ(1, '그림의 학교 지도를 보고, "' + m.items[pack[0]] + '"은(는) "' + m.items[4] + '\'의 어느 방향에 있나요?',
        pack[1], ['북쪽', '남쪽', '동쪽', '서쪽'].filter(function (x) { return x !== pack[1]; }),
        '중심인 ' + m.items[4] + ' 을(를) 기준으로, ' + m.items[pack[0]] + ' 그곳의 ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, '북쪽'], [7, '남쪽'], [5, '동쪽'], [3, '서쪽']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, '그림을 보고, \'' + m.items[4] + '"에 있는 【 ' + pack[1] + ' 】은(는) 어디인가요?',
        m.items[pack[0]], bads,
        '첫날인 ' + m.items[4] + ' 에서 바라보면 ' + pack[1] + ' 바로 ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, '일반적인 표준 지도에서 위쪽이 \'북쪽\'이라면, 왼쪽과 오른쪽은 각각 어느 방향인가요?',
        '왼쪽은 서쪽, 오른쪽은 동쪽입니다', ['왼쪽은 동쪽, 오른쪽은 서쪽입니다', '왼쪽은 남쪽, 오른쪽은 북쪽입니다', '왼쪽은 북쪽, 오른쪽은 남쪽입니다'],
        '표준 지도 방위 암기법: \'위 북, 아래 남, 왼쪽 서, 오른쪽 동\'.', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['동쪽', '서쪽'], ['서쪽', '동쪽'], ['북쪽', '남쪽'], ['남쪽', '북쪽']]);
      return H.mkQ(1, '\'' + pack[0] + '"과(와) 정반대 방향은 어느 쪽인가요?',
        pack[1], [pack[0], pack[0] === '동쪽' || pack[0] === '서쪽' ? '북쪽' : '동쪽', pack[0] === '동쪽' || pack[0] === '서쪽' ? '남쪽' : '서쪽'],
        '동쪽의 반대는 서쪽, 남쪽의 반대는 북쪽이므로 반대 방향은 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, '그림을 보고, 민수가 \'' + m.items[0] + '"에서 출발하여 먼저 동쪽으로 1칸 간 다음, 남쪽으로 1칸 가면 어느 곳에 도착하나요?',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' →(동쪽으로) ' + m.items[1] + ' →(남쪽으로) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, '그림을 보고, 지민이가 \'' + m.items[6] + '"에서 출발하여 먼저 북쪽으로 2칸 간 다음, 동쪽으로 1칸 가면 어느 곳에 도착하나요?',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' 에서 북쪽으로 2칸 가면 ' + m.items[0] + ', 다시 동쪽으로 1칸 가면 ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, '그림을 보고, "' + m.items[6] + '"에서 출발하여 모눈 선을 따라 걸어서(대각선 이동 불가) "' + m.items[2] + '"에 도착하려면 다음 중 어느 경로가 맞나요?',
        '동쪽으로 2칸 간 다음, 북쪽으로 2칸 이동하기',
        ['서쪽으로 2칸 간 다음, 북쪽으로 2칸 이동하기', '동쪽으로 2칸 간 다음, 남쪽으로 2칸 이동하기', '동쪽으로 1칸 간 다음, 북쪽으로 2칸 이동하기'],
        m.items[6] + ' 은(는) 왼쪽 아래에 있고, ' + m.items[2] + ' 은(는) 오른쪽 위에 있으므로 동쪽으로 2칸, 북쪽으로 2칸 가야 합니다.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, '야외에서 나침반으로 방향을 찾을 때, \'N\'이 표시된 바늘 끝은 항상 어느 방향을 가리키나요?',
        '북쪽', ['남쪽', '동쪽', '서쪽'],
        '영어 N은 North(북쪽), S는 South(남쪽), E는 East(동쪽), W는 West(서쪽)를 나타냅니다.', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, '모눈 지도에서 1칸 이동은 실제 거리 ' + stepM + ' m를 나타냅니다. 지민이가 먼저 북쪽으로 2칸 간 다음, 동쪽으로 ' + (steps - 2) + ' 칸 걸었다면 모두 몇 m를 걸었나요?',
        dist + ' m', [(stepM * 2) + ' m', steps + ' m', (dist + stepM) + ' m'],
        '모두 ' + steps + ' 칸 걸었습니다: ' + stepM + ' × ' + steps + ' = ' + dist + ' m입니다.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['북', '동'], ['동', '남'], ['남', '서'], ['서', '북']]);
      return H.mkQ(1, '원래 "' + pack[0] + ' 쪽"을 바라보고 있다가 오른쪽으로 직각만큼 돌면, 이제 어느 방향을 바라보게 되나요?',
        pack[1] + ' 쪽', [pack[0] + ' 쪽', pack[1] === '동' || pack[1] === '서' ? '남쪽' : '서쪽', pack[1] === '동' ? '서쪽' : '동쪽'],
        '오른쪽으로 돌기 = 시계 방향으로 90° 회전(북→동→남→서→북)이므로 ' + pack[0] + ' 쪽에서 ' + pack[1] + ' 쪽으로 바뀝니다.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, '그림을 보고, \'' + m.items[8] + '"은(는) "' + m.items[2] + '\'의 어느 방향에 있나요?',
        '남쪽', ['북쪽', '동쪽', '서쪽'],
        m.items[8] + ' 요일 중 ' + m.items[2] + ' 의 바로 아래쪽에 있으므로 남쪽입니다.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, '그림을 보고, \'' + m.items[3] + '"은(는) "' + m.items[5] + '\'의 어느 방향에 있나요?',
        '서쪽', ['동쪽', '북쪽', '남쪽'],
        m.items[3] + ' 요일 중 ' + m.items[5] + ' 의 바로 왼쪽에 있으므로 서쪽입니다.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, '그림을 보고, 현우가 "' + m.items[0] + '"에서 출발하여 먼저 동쪽으로 2칸, 다음으로 남쪽으로 2칸, 마지막으로 서쪽으로 1칸 걸었습니다. 현우는 어디에 멈췄나요?',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' →(동 2) ' + m.items[2] + ' →(남 2) ' + m.items[8] + ' →(서 1) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: '세 단계 방향 전환 위치 추적' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, '그림을 보고, 도윤이가 어떤 곳에서 출발하여 먼저 동쪽으로 1칸, 다음으로 남쪽으로 1칸 걸어서 마지막에 "' + m.items[5] + '"에 도착했습니다. 도윤이는 【원래】 어느 곳에서 출발했나요?',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        '거꾸로 추론하려면 반대 방향으로 역순 이동해야 합니다: ' + m.items[5] + ' 에서 북쪽으로 1칸 가면 ' + m.items[2] + ', 다시 서쪽으로 1칸 가면 출발점으로 돌아옵니다: ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: '출발점 역추적 시 반대 방향 및 역순 적용' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, '민수가 등교할 때 집에서 출발하여 먼저 【북쪽】으로 300 m 간 다음, 【동쪽】으로 200 m 걸어서 학교에 도착했습니다. 하교할 때 왔던 길을 따라 그대로 집으로 돌아가려면 어떻게 걸어야 할까요?',
        '먼저 서쪽으로 200 m 간 다음, 남쪽으로 300 m 갑니다',
        ['먼저 남쪽으로 300 m 간 다음, 서쪽으로 200 m 갑니다', '먼저 동쪽으로 200 m 간 다음, 북쪽으로 300 m 갑니다', '먼저 서쪽으로 300 m 간 다음, 남쪽으로 200 m 갑니다'],
        '왔던 길로 되돌아갈 때는 \'나중 구간부터 먼저 걷고 앞 구간을 나중에 걸으며\', \'각 구간의 방향을 반대로\' 해야 합니다: 먼저 서쪽으로 200 m, 다음으로 남쪽으로 300 m입니다!',
        { mode: 'mc', trap: '돌아오는 길의 순서 반전 누락' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' 요일 중 ' + pl[1] + ' 의 정남쪽 400 m 지점에 있습니다. 그렇다면 ' + pl[1] + ' 요일 중 ' + pl[0] + ' 의 어느 방향에 있나요?',
        '정북쪽', ['정남쪽', '정동쪽', '정서쪽'],
        '기준점과 대상이 바뀌면 방향은 반대가 됩니다: ' + pl[1] + ' 요일 중 ' + pl[0] + ' 의 정북쪽입니다.',
        { mode: 'mc', trap: '기준점 교환에 따른 방향 반전' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, '\'남쪽\'을 바라보고 서 있을 때, 여러분의 【왼쪽】은 어느 방향인가요?(무조건 왼쪽은 서쪽, 오른쪽은 동쪽이라고 외우지 않도록 주의하세요!)',
        '동쪽', ['서쪽', '북쪽', '남쪽'],
        '\'왼쪽 서, 오른쪽 동\'은 북쪽을 바라볼 때만 적용됩니다! 남쪽을 바라보면 몸이 180° 돌아가므로 왼쪽은 동쪽, 오른쪽은 서쪽이 됩니다!',
        { mode: 'mc', trap: '남쪽을 바라볼 때 \'왼쪽 서, 오른쪽 동\'을 잘못 적용함' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, '로봇이 출발점에서 출발하여 먼저 북쪽으로 4칸, 다음으로 동쪽으로 3칸, 그런 다음 남쪽으로 4칸 이동했습니다. 출발점으로 곧장 돌아가려면 마지막에 어떻게 이동해야 할까요?',
        '서쪽으로 3칸 이동', ['동쪽으로 3칸 이동', '남쪽으로 4칸 이동', '북쪽으로 4칸 이동'],
        '북쪽으로 4칸과 남쪽으로 4칸이 서로 상쇄되어 현재 출발점의 정동쪽 3칸 위치에 있으므로, 서쪽으로 3칸 이동하면 출발점으로 돌아옵니다!',
        { mode: 'mc', trap: '남북 이동 상쇄 후 출발점으로 돌아가는 방향과 칸 수 구하기' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(서술형 문제) 동서로 곧게 뻗은 해변 산책로에서 준호가 부두에서 출발하여 먼저 동쪽으로 ' + e + ' m 달린 다음, 뒤돌아 서쪽으로 ' + w + ' m 달렸습니다. 지금 부두에서 몇 m 떨어져 있으며, 부두의 어느 쪽에 있나요?',
        '부두에서 ' + net + ' m 떨어져 있고, 부두의 동쪽에 있습니다',
        ['부두에서 ' + (e + w) + ' m 떨어져 있고, 부두의 동쪽에 있습니다', '부두에서 ' + net + ' m 떨어져 있고, 부두의 서쪽에 있습니다', '부두에서 200 m 떨어져 있고, 부두의 서쪽에 있습니다'],
        '먼저 동쪽으로 ' + e + ' m 간 다음 뒤돌아 서쪽으로 ' + w + ' m 갔으므로, 실제 떨어진 거리 = ' + e + ' − ' + w + ' = ' + net + ' m이며, 여전히 부두의 동쪽에 있습니다(문제에서 묻는 것은 \'총 달린 거리 700 m\'가 아니라 \'부두에서 얼마나 떨어져 있는지\'라는 점에 주의하세요!).',
        { mode: 'mc', trap: '\'출발점으로부터의 거리\'와 \'총 이동 거리\' 구분하기' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(서술형 문제) 그림을 보고, 인접한 1칸 이동이 40 m를 나타낼 때(대각선 이동 불가), 지민이가 "' + m.items[0] + '\'을(를) 지나 \'' + m.items[8] + '"에서 가면서 도중에 반드시 "' + m.items[4] + '"에 들러 물건을 챙겨야 합니다. 최소 몇 칸을 걸어야 하며, 모두 몇 m인가요?',
        '최소 4칸, 모두 160 m', ['최소 2칸, 모두 80 m', '최소 3칸, 모두 120 m', '최소 5칸, 모두 200 m'],
        '왼쪽 위에서 가운데까지 최소 2칸(동 1, 남 1), 가운데에서 오른쪽 아래까지 최소 2칸(동 1, 남 1)이므로 모두 4칸 = 4 × 40 = 160 m입니다.',
        { mode: 'word', svg: m.svg, trap: '격자판 최단 이동 칸 수를 거리(m)로 환산하기' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['사과', '오렌지', '바나나', '포도', '수박', '망고'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, '사람 수', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, '그림의 막대그래프(1칸이 1명을 나타냄)를 보고, "' + b.cats[idx] + '"을(를) 가장 좋아하는 학생은 몇 명인가요?',
        b.vals[idx] + ' 명', [(b.vals[idx] + 1) + ' 명', (b.vals[idx] - 1) + ' 명', (b.vals[idx] * 2) + ' 명'],
        b.cats[idx] + ' 의 막대 높이가 가리키는 눈금은 ' + b.vals[idx] + ' 명입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, '그림의 막대그래프(1칸이 2명을 나타냄)를 보고, "' + b.cats[idx] + '\'을(를) 좋아하는 학생은 몇 명인가요?',
        b.vals[idx] + ' 명', [(b.vals[idx] / 2) + ' 명', (b.vals[idx] + 2) + ' 명', (b.vals[idx] - 2) + ' 명'],
        '세로축 1칸이 2명을 나타내므로, ' + b.cats[idx] + ' 은(는) ' + (b.vals[idx] / 2) + ' 칸 = ' + b.vals[idx] + ' 명입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, '그림의 막대그래프(1칸이 5명을 나타냄)를 보고, "' + b.cats[idx] + '\'을(를) 좋아하는 학생은 몇 명인가요?',
        b.vals[idx] + ' 명', [(b.vals[idx] / 5) + ' 명', (b.vals[idx] + 5) + ' 명', (b.vals[idx] - 5) + ' 명'],
        '1칸이 5명을 나타내므로 ' + b.cats[idx] + ' 은(는) ' + b.vals[idx] + ' 명입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, '그림의 막대그래프를 살펴보고, 세로축 \'1칸\'은 몇 명을 나타내나요?',
        step + ' 명', [step === 1 ? '2명' : '1명', step === 5 ? '10명' : '5명', (step * 4) + ' 명'],
        '세로축에서 0부터 첫 번째 눈금선까지의 값이 ' + step + ' 이므로, 1칸이 나타내는 학생 수는 ' + step + ' 명입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, '그림을 보고, 학생들에게 가장 인기 있는 과일은 무엇인가요?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' 의 막대가 가장 높으므로(' + mx + ' 명), 가장 인기가 많습니다.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, '그림을 보고, 학생들이 가장 적게 선택한 과일은 무엇인가요?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' 의 막대가 가장 낮습니다(' + mn + ' 명).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, '그림을 보고, 이번 조사에 참여한 학생은 모두 몇 명인가요?',
        tot + ' 명', [(tot - b.vals[0]) + ' 명', (tot + step) + ' 명', (tot / step) + ' 명'],
        '네 모둠의 학생 수를 모두 더하면: ' + b.vals.join(' + ') + ' = ' + tot + ' 명입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, '그림을 보고, 가장 많은 학생이 좋아하는 과일과 가장 적은 학생이 좋아하는 과일의 학생 수 차이는 몇 명인가요?',
        (mx - mn) + ' 명', [(mx + mn) + ' 명', mx + ' 명', ((mx - mn) / step) + ' 명'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' 명입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, '눈금 한 칸이 5권을 나타내는 막대그래프에 ' + val + ' 권의 동화책을 나타내려면 막대를 몇 칸으로 그려야 할까요?',
        grids + ' 칸', [val + ' 칸', (grids + 1) + ' 칸', (grids * 2) + ' 칸'],
        val + ' ÷ 5 = ' + grids + ' 칸을 차지합니다.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, '그림을 보고, \'' + b.cats[0] + '"와(과) "' + b.cats[1] + '\'을(를) 좋아하는 학생은 모두 몇 명인가요?',
        sum + ' 명', [Math.abs(b.vals[0] - b.vals[1]) + ' 명', (sum + 5) + ' 명', (b.vals[2] + b.vals[3]) + ' 명'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' 명입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, '완전한 막대그래프를 그릴 때는 제목, 항목 이름, 세로축 눈금을 꼭 적어야 합니다. 이때 각 막대의 ‘너비’는 어떻게 해야 할까요?',
        '모든 막대의 너비가 같고, 막대 사이의 간격도 같아야 합니다',
        ['사람 수가 많을수록 막대를 더 넓게 그려야 합니다', '마음대로 서로 다른 너비로 그려도 됩니다', '막대그래프에는 제목을 쓰지 않아도 됩니다'],
        '막대그래프는 막대의 ‘길이(높이)’로만 값을 나타내므로, 보는 사람이 헷갈리지 않도록 각 막대의 너비와 간격을 일정하게 해야 합니다.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['농구공', '축구공', '수영부', '육상부'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, '그림을 보고, ‘축구’에 참가한 학생 수는 ‘농구’에 참가한 학생 수의 몇 배인지 구하세요.',
        '2배', ['10배', '3배', '4배'],
        '축구 20명 ÷ 농구 10명 = 2배입니다.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, '사람 수', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['월요일', '화요일', '수요일', '목요일'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, '주어진 막대그래프(세로축 1칸은 2권, 막대 위 숫자 없음)를 보고, ‘' + cats[idx] + '’의 막대가 두 눈금선의 한가운데(반 칸)에 멈춰 있을 때, 빌려 간 책은 몇 권인가요?',
        vals[idx] + ' 권', [(vals[idx] - 1) + ' 권', (vals[idx] + 1) + ' 권', ((vals[idx] - 1) / 2) + ' 권'],
        '한 칸이 2권을 나타내므로 ‘반 칸’은 1권을 나타냅니다! ' + cats[idx] + ' 높이 ' + ((vals[idx] - 1) / 2) + ' 칸 반 = ' + vals[idx] + ' 권입니다.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, '권 수', true), trap: '한 칸이 2일 때 반 칸 읽기' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, '‘눈금 한 칸이 2명’을 나타내는 막대그래프에서 ' + val + ' 명을 나타내려면 막대를 몇 칸 높이로 그려야 할까요?',
        whole + ' 칸 반', [val + ' 칸', (whole + 1) + ' 칸', whole + ' 칸'],
        val + ' ÷ 2 = ' + whole + ' 칸 하고 1명이 남습니다. 1명은 반 칸이므로 ' + whole + ' 칸 반을 그려야 합니다!',
        { mode: 'mc', trap: '한 칸이 2일 때 홀수는 반 칸으로 그리기' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['그림 그리기', '서예', '바둑', '노래 부르기'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, '그림을 보고, ‘미술’ 반에 몇 명이 더 들어와야 가장 인원이 많은 동아리와 같아질지 구하세요.',
        '15명', ['10명', '25명', '35명'],
        '가장 많은 것은 서예 25명이고 미술은 현재 10명이므로, 25 − 10 = 15명이 더 필요합니다.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, '사람 수', false), trap: '차이를 채워 최다 항목과 같게 만들기' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['빨간색', '파란색', '노란색', '초록색'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, '그림을 보고, ‘빨간색과 파란색’을 좋아하는 학생 수의 합은 ‘노란색’을 좋아하는 학생 수보다 몇 명 더 많은지 구하세요.',
        '5명', ['25명', '10명', '15명'],
        '빨강+파랑 = 15 + 10 = 25명이고, 노랑 20명보다 25 − 20 = 5명 더 많습니다.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, '사람 수', false), trap: '그래프 읽고 두 단계로 풀기(더한 뒤 빼기)' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['버스', '지하철', '마을버스', '도보'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, '막대그래프(세로축 1칸은 2명)를 보고, 네 가지 교통수단을 이용한 학생은 【모두】 몇 명인지 구하세요. (한 칸이 2명을 나타낸다는 점에 주의하세요!)',
        '28명', ['14명', '24명', '30명'],
        '각 모둠의 학생 수는 6 + 10 + 4 + 8 = 28명입니다. (칸 수만 3+5+2+4 = 14로 세면 안 됩니다!)',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, '사람 수', true), trap: '한 칸이 2임을 잊고 칸 수만 바로 셈' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, '그림을 보고, 책을 【12권보다 많이】 빌린 반들이 빌린 책은 모두 몇 권인지 구하세요.',
        '35권', ['55권', '20권', '25권'],
        '12권보다 많이 빌린 반은 3B(15권)와 3C(20권)이므로, 모두 15 + 20 = 35권입니다.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, '권 수', false), trap: '조건에 맞는 값만 골라 더하기' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['에그타르트', '소보로빵', '크림빵', '소시지빵'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(서술형 문제) 그림은 빵집에서 1시간 동안 판 네 종류의 빵 개수를 나타낸 것입니다. 빵은 종류에 상관없이 모두 한 개에 ' + p + ' 원입니다. 빵집이 이 1시간 동안 벌어들인 금액은 모두 몇 원인지 식을 세워 구하세요.',
        tot + ' 원', [(20 * p) + ' 원', (60 + p) + ' 원', ((60 - 10) * p) + ' 원'],
        '전체 개수 = 20 + 15 + 10 + 15 = 60개이고, 전체 판매 금액 = 60 × ' + p + ' = ' + tot + ' 원입니다.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, '개수', false), trap: '그래프를 읽어 합계를 구한 뒤 한 개 가격 곱하기' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['봄', '여름', '가을'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(서술형 문제) 3A반 전체 학생은 ' + totalClass + ' 명이고, 각자 가장 좋아하는 계절을 하나만 골랐습니다. 그림에는 봄, 여름, 가을을 고른 학생 수만 나와 있습니다(한 칸은 2명). ‘겨울’을 고른 학생은 몇 명이고, 막대그래프에 몇 칸 높이로 그려야 할까요?',
        winter + ' 명, ' + (winter / 2) + ' 칸',
        [winter + ' 명, ' + winter + ' 칸', '8명, 4칸', '12명, 6칸'],
        '봄+여름+가을 = 6 + 10 + 8 = 24명이므로 겨울 = ' + totalClass + ' − 24 = ' + winter + ' 명입니다. 한 칸이 2명을 나타내므로 ' + winter + ' ÷ 2 = ' + (winter / 2) + ' 칸을 그려야 합니다!',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, '사람 수', false), trap: '빠진 항목의 학생 수를 거꾸로 구한 뒤 칸 수로 바꾸기' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
