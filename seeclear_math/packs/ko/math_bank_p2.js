(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ko']=r.LM_MATH_BANKS_BY_LANG['ko']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (최대 1kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">북</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">● 하나당 1 ' + (legendTxt || '명') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, '그림의 수판 막대에 놓인 알을 보고, 나타내는 세 자리 수를 쓰세요:',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        '백의 자리 ' + d[0] + ' 개, 십의 자리 ' + d[1] + ' 개, 일의 자리 ' + d[2] + ' 개이므로 모두 합하면 ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['백', '십', '일']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', '삼백오', '삼영오', '삼백오십', '삼십오'],
        ['608', '육백팔', '육영팔', '육백팔십', '육십팔'],
        ['409', '사백구', '사영구', '사백구십', '사십구'],
        ['702', '칠백이', '칠영이', '칠백이십', '칠십이']
      ]);
      return H.mkQ(1, '세 자리 수 "' + pack[0] + '"을(를) 한글(수 읽기)로 쓰세요:',
        pack[1], [pack[2], pack[3], pack[4]],
        '십의 자리가 0이면 0을 읽지 않으므로 "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['오백칠', '507', '570', '57', '5007'],
        ['팔백사십', '840', '804', '84', '480'],
        ['구백십이', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, '"' + pack[0] + '"을(를) 아라비아 숫자로 쓰세요:',
        pack[1], [pack[2], pack[3], pack[4]],
        '백, 십, 일의 자리를 맞추어 쓰고 빈자리에 0을 채우면 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, '"' + num + '"에서 숫자 "' + a + '"은(는) 어느 자리에 있나요?',
        '백의 자리', ['십의 자리', '일의 자리', '천의 자리'],
        '오른쪽에서부터 세 번째 자리는 백의 자리이므로, ' + a + ' 이(가) 나타내는 수는 ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, '"' + num + '"에서 숫자 "' + b + '"이(가) 나타내는 수는 얼마인가요?',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' 은(는) 십의 자리에 있으므로 10이 ' + b + ' 개, 즉 ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, '은(는) ' + h + ' 개의 100, ' + t + ' 개, 1이 ' + u + ' 개의 1로 이루어진 수는 얼마인가요?',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, '"' + a + '"와(과) "' + b + '"을(를) 비교할 때, 어느 수가 더 큰가요?',
        String(b), [String(a), '크기가 같습니다', '비교할 수 없습니다'],
        '백의 자리 숫자가 모두 ' + h + ' 로 같으므로, 십의 자리를 비교하면 5 ＞ 4이므로 ' + b + ' 이(가) 더 큽니다.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, '규칙에 따라 알맞은 수를 쓰세요: ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □에서 □ 안에 들어갈 수를 구하세요.',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        '매번 50씩 더합니다: ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, '규칙에 따라 거꾸로 세어 보세요: ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □에서 □ 안에 들어갈 수를 구하세요.',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        '매번 100씩 빼면 백의 자리 숫자가 1씩 작아져 ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, '"100"이 10개 모이면 얼마인가요?',
        '1 000', ['100', '110', '10 000'],
        '100이 10개 모이면 딱 1000(천)이 됩니다.', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, '다음 세 자리 수 중 "짝수"는 어느 것인가요?',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        '일의 자리 숫자가 0, 2, 4, 6, 8이면 짝수입니다. 이 중에서 ' + even + ' 만 해당합니다.', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, '"가장 큰 세 자리 수"와 "가장 작은 세 자리 수"는 각각 얼마인가요?',
        '999와 100', ['999와 101', '998과 100', '1000과 100'],
        '가장 작은 세 자리 수는 100이고, 가장 큰 세 자리 수는 999입니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, '수 카드 "0, 4, 7"을 한 번씩만 사용하여 【가장 작은 세 자리 수】를 만들면 얼마인가요? (백의 자리에는 0을 놓을 수 없으니 주의하세요!)',
        '407', ['047', '470', '704'],
        '백의 자리에는 0이 올 수 없으므로 0이 아닌 가장 작은 수인 4를 놓고, 십의 자리에 바로 0을 놓으면 407이 됩니다!',
        { mode: 'fill', trap: '가장 작은 세 자리 수를 만들 때 백의 자리에 0이 올 수 없음' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, '수 카드 "2, 5, 8"을 한 번씩만 사용하여 【가장 큰 세 자리 홀수】를 만들면 얼마인가요?',
        '825', ['852', '582', '285'],
        '홀수이므로 일의 자리에는 반드시 홀수인 5를 놓아야 합니다. 남은 8과 2를 높은 자리부터 큰 수 순서대로 놓으면 825가 됩니다(852는 짝수이므로 조건에 맞지 않습니다!).',
        { mode: 'fill', trap: '가장 큰 홀수를 만들 때는 일의 자리를 홀수로 고정해야 함' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, '"' + start + '"부터 시작하여 1씩 작아지게 4번 거꾸로 세면 어떤 수가 되나요?',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: '백의 자리가 바뀔 때 거꾸로 세면서 십의 자리를 잘못 세기 쉬움' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, '백, 십, 일의 자리 수판 막대에 【알 4개】를 모두 꽂아 나타낼 수 있는 "가장 작은 세 자리 수"는 얼마인가요?',
        '103', ['400', '130', '004'],
        '세 자리 수이므로 백의 자리에 적어도 알 1개가 있어야 합니다. 나머지 3개를 모두 일의 자리에 놓아야 가장 작은 수인 103이 됩니다!',
        { mode: 'fill', trap: '수판에서 가장 작은 세 자리 수를 만들 때 백의 자리에 최소 1개를 놓아야 함' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, '"508, 580, 805, 850"을 【큰 수부터 작은 수 차례로】 나열하세요(모두 맞아야 정답):',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        '문제에서 "큰 수부터 작은 수" 순서로 나열하라고 했으니 주의하세요: 850 ＞ 805 ＞ 580 ＞ 508.',
        { mode: 'mc', trap: '큰 수부터 순서인데 작은 수부터로 잘못 쓰지 않도록 주의' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, '"' + num + '" 안에는 "10"이 【모두】 몇 개 들어 있나요? (백의 자리도 10으로 묶어 세어야 하니 주의하세요!)',
        tens + ' 개', [(tens % 10) + ' 개', Math.floor(tens / 10) + ' 개', num + ' 개'],
        '100마다 10이 10개씩 있으므로 ' + num + ' 안에는 모두 ' + tens + ' 개의 10이 들어 있습니다(십의 자리 숫자만 보고 ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: '십의 자리 숫자만 보고 백의 자리에 들어 있는 10의 개수를 빠뜨림' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(문장제) 색종이가 한 묶음에 50장씩 들어 있습니다. 선생님께서 학생들에게 나누어 줄 색종이 320장이 필요하다면, 최소 몇 묶음을 사야 할까요? 그리고 사고 나면 몇 장이 남을까요?',
        '최소 7묶음을 사고, 30장이 남습니다', ['최소 6묶음을 사고, 20장이 남습니다', '최소 7묶음을 사고, 20장이 남습니다', '최소 8묶음을 사고, 80장이 남습니다'],
        '6묶음은 300장뿐이라 부족하고, 7묶음은 350장으로 충분하며 350 − 320 = 30(장)이 남습니다!',
        { mode: 'mc', trap: '묶음 단위로 살 때 부족하면 1묶음을 더 사야 함' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(생각 키우기) 다음 조건을 만족하는 세 자리 수를 맞혀 보세요. ① 짝수입니다. ② 백의 자리 숫자는 가장 큰 한 자리 수입니다. ③ 십의 자리 숫자는 일의 자리 숫자보다 2 더 큽니다. ④ 각 자리 숫자의 합은 15입니다. 이 세 자리 수는 얼마인가요?',
        '942', ['924', '951', '960'],
        '백의 자리는 9이고, 십의 자리+일의 자리 = 15 − 9 = 6입니다. 또 십의 자리가 일의 자리보다 2 더 크므로 십의 자리는 4, 일의 자리는 2(짝수)가 되어 정답은 942입니다!',
        { mode: 'mc', trap: '여러 조건을 추론하여 자릿수 조합 구하기' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        '일의 자리부터 맞추어 더하고 받아올림하세요: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        '일의 자리에서 10이 넘으면 십의 자리로 받아올림하고, 십의 자리에서 10이 넘으면 백의 자리로 받아올림하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        '자리를 맞추어 받아내림하며 빼세요: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' = (일의 자리를 일의 자리에 맞추는 것에 주의하세요!)',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        '일의 자리는 일의 자리끼리, 십의 자리는 십의 자리끼리 맞추어 계산하면: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' 개의 100 더하기 ' + (b / 100) + ' 개의 100 = ' + ((a + b) / 100) + ' 개의 100 = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, '식 ' + a + ' + ' + b + ' = ' + sum + ' 일 때, ' + sum + ' − ' + b + ' 은(는) 얼마인가요?',
        String(a), [String(b), String(sum), String(a + 10)],
        '덧셈과 뺄셈은 서로 반대되는 계산이므로, 합에서 한 수를 빼면 다른 한 수가 됩니다: ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, '장난감 자동차는 ' + p1 + ' 원이고, 블록 상자는 ' + p2 + ' 원입니다. 이 두 장난감을 모두 사려면 얼마를 내야 할까요?',
        tot + ' 원', [Math.abs(p1 - p2) + ' 원', (tot - 10) + ' 원', (tot + 100) + ' 원'],
        p1 + ' + ' + p2 + ' = ' + tot + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, '책장 위 칸에 동화책이 ' + a + ' 권, 아래 칸에 ' + b + ' 권 있습니다. 위 칸은 아래 칸보다 동화책이 몇 권 더 많나요?',
        diff + ' 권', [(a + b) + ' 권', (diff + 10) + ' 권', (diff - 10) + ' 권'],
        a + ' − ' + b + ' = ' + diff + ' 권입니다.', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, '빈칸 채우기: □ + ' + a + ' = ' + b + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        '일의 자리와 십의 자리에서 연속으로 받아올림하여 정확히 500이 됩니다.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        '백의 자리를 뺀 결과가 0이 되므로 쓰지 않으며, 정답은 두 자리 수인 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, '계산하세요: ' + h + ' − ' + b + ' = (십의 자리가 0이므로 백의 자리에서 1을 받아내려 9가 되는 것에 주의하세요!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' 의 일의 자리에서 뺄 수 없으므로 백의 자리에서 1을 받아내림하면 십의 자리는 9, 일의 자리는 10이 됩니다: ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: '몇백에서 받아내림할 때 십의 자리가 9로 바뀌는 것을 잊음' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, '계산하세요: ' + a + ' − ' + b + ' = (십의 자리 0에서 받아내림하는 것에 주의하세요!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        '일의 자리에서 뺄 수 없어 십의 자리에서 1을 받아내림합니다(십의 자리가 0이므로 백의 자리에서 다시 1을 받아내려 9가 됩니다): ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: '가운데 0을 거쳐 받아내림하기' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' 은(는) 저금한 돈이 ' + a + ' 원이고, ' + p[1] + ' 보다 "더 많이"' + diff + ' 원입니다. ' + p[1] + ' 이(가) 저금한 돈은 얼마인가요?',
        b + ' 원', [(a + diff) + ' 원', (b + 10) + ' 원', (b - 10) + ' 원'],
        p[0] + ' 이(가) 더 많으므로, 즉 ' + p[1] + ' 이(가) 더 적으므로 뺄셈을 합니다: ' + a + ' − ' + diff + ' = ' + b + ' 원("더 많다"는 말만 보고 무조건 더하면 안 됩니다!).',
        { mode: 'fill', trap: '역방향 비교: \'더 많다\'고 할 때 반대로 빼기' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, '남학생은 ' + a + ' 명이고, 여학생보다 ' + diff + ' 명 "적습니다". 여학생은 몇 명인가요?',
        b + ' 명', [(a - diff) + ' 명', (b - 10) + ' 명', (a + b) + ' 명'],
        '남학생이 더 적으므로 여학생이 더 많습니다. 덧셈을 합니다: ' + a + ' + ' + diff + ' = ' + b + ' 명("적다"는 말만 보고 무조건 빼면 안 됩니다!).',
        { mode: 'fill', trap: '역방향 비교: \'더 적다\'고 할 때 반대로 더하기' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, '빈칸 채우기: ' + a + ' − □ = ' + b + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '빼는 수 = 빼어지는 수 − 차 = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: '빼는 수를 모를 때 덧셈으로 잘못 계산함' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, '가게에 사과 ' + apples + ' 개, 오렌지 ' + oranges + ' 개와 초콜릿 ' + chocs + ' 상자가 있습니다. 가게에 있는 【과일】은 모두 몇 개인가요?',
        tot + ' 개', [(tot + chocs) + ' 개', (apples + chocs) + ' 개', (oranges + chocs) + ' 개'],
        '초콜릿은 과일이 아니므로(불필요한 정보), 과일의 총개수 = ' + apples + ' + ' + oranges + ' = ' + tot + ' 개!',
        { mode: 'fill', trap: '불필요한 정보에 속지 않기(초콜릿은 과일이 아님)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(식 세우기 문장제) 아빠가 500원을 가지고 가서 ' + p1 + ' 원짜리 운동화 한 켤레와 ' + p2 + ' 원짜리 배낭 하나를 샀습니다. 거스름돈으로 얼마를 받아야 할까요?',
        change + ' 원', [tot + ' 원', (500 - p1) + ' 원', (change + 10) + ' 원'],
        '가로식: 500 − ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' 원입니다.',
        { mode: 'word', trap: '두 단계 연속 뺄셈으로 물건 사고 거스름돈 구하기' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(생각 키우기) 민수가 "' + a + ' + ' + b + '"을(를) 계산할 때, 실수로 ' + b + ' 의 십의 자리 "5"를 "8"로 잘못 보았습니다. 잘못 계산한 결과는 바른 답보다 얼마나 더 클까요?',
        '30', ['3', '300', '80'],
        '십의 자리를 8 − 5 = 3만큼, 즉 10이 3개 더 크게 보았으므로 결과는 30 더 큽니다!',
        { mode: 'mc', trap: '십의 자리를 잘못 보았을 때 차이는 몇이 아니라 몇십임' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + ' 이고, 여기에 ' + c + ' 을(를) 더하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        '왼쪽부터 차례대로 빼면: ' + a + ' − ' + b + ' = ' + (a - b) + ', 여기서 빼기 ' + c + ' 을(를) 더하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        '왼쪽부터 차례대로: ' + a + ' + ' + b + ' = ' + (a + b) + ', 여기서 빼기 ' + c + ' 을(를) 더하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        '왼쪽부터 차례대로: ' + a + ' − ' + b + ' = ' + (a - b) + ' 이고, 여기에 ' + c + ' 을(를) 더하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, '버스에 원래 ' + start + ' 명의 승객이 타고 있었습니다. 정류장에 도착해 ' + off + ' 명이 내리고, 다시 ' + on + ' 명이 탔습니다. 지금 버스에 타고 있는 승객은 모두 몇 명인가요?',
        ans + ' 명', [(start - off - on > 0 ? start - off - on : start) + ' 명', (start + off + on) + ' 명', (ans + 2) + ' 명'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' 명입니다.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, '간편하게 계산하기: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        '먼저 몇십으로 모으면: ' + a + ' + ' + c + ' = 100, 거기에 + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, '도서관에 원래 어린이 동화책이 ' + orig + ' 권 있었는데, 오전에 ' + out + ' 권을 빌려주었고, 오후에 친구들이 ' + ret + ' 권을 돌려주었습니다. 지금 모두 몇 권일까요?',
        ans + ' 권', [(orig - out - ret) + ' 권', (orig + out + ret) + ' 권', (ans + 10) + ' 권'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' 권입니다.', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, '어머니께서 300원을 가지고 가셔서 채소를 사는 데 ' + p1 + ' 원, 과일을 사는 데 ' + p2 + ' 원을 쓰셨습니다. 얼마가 남았을까요?',
        ans + ' 원', [(p1 + p2) + ' 원', (tot - p1 + p2) + ' 원', (ans + 10) + ' 원'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, '2A반에는 ' + c1 + ' 명, 2B반에는 ' + c2 + ' 명, 2C반에는 ' + c3 + ' 명이 있습니다. 2학년 세 반에는 모두 몇 명이 있을까요?',
        ans + ' 명', [(c1 + c2) + ' 명', (ans + 10) + ' 명', (ans - 10) + ' 명'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' 명입니다.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, '"120 − 40 + 30"을 계산할 때 올바른 계산 순서는 무엇인가요?',
        '왼쪽에서 오른쪽으로: 먼저 120 − 40 = 80을 계산한 뒤, 80 + 30 = 110을 계산합니다',
        ['먼저 40 + 30 = 70을 계산한 뒤, 120 − 70 = 50을 계산합니다', '먼저 120 + 30 = 150을 계산한 뒤, 40을 빼는 대신 70을 빼야 합니다', '계산하기 쉬운 뒤쪽부터 먼저 계산합니다'],
        '괄호가 없는 덧셈과 뺄셈의 혼합 계산은 반드시 \'왼쪽에서 오른쪽으로\' 차례대로 계산해야 합니다! 뒤의 40+30을 먼저 계산하면 틀린 답 50이 나옵니다.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, '꽃집에 장미가 원래 400송이 있었는데, 오전에 ' + sold + ' 송이를 팔았고, 점심에 새로 ' + restock + ' 송이가 들어왔습니다. 지금 꽃집에는 장미가 몇 송이 있을까요?',
        ans + ' 자루', [(start - sold) + ' 자루', (start + sold - restock) + ' 자루', (ans + 10) + ' 자루'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' 자루 가지고 있습니다.', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' 모두 ' + a + ' 원, ' + p[1] + ' 모두 ' + b + ' 원을 가지고 있고, 두 사람이 함께 ' + price + ' 원짜리 생일 선물을 산 뒤에는 얼마가 남을까요?',
        ans + ' 원', [(a + b) + ' 원', (a + b + price) + ' 원', (ans + 10) + ' 원'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, '계산하세요: ' + a + ' − ' + b + ' + ' + c + ' = (자주 틀리는 함정: 먼저 계산 금지 → ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        '왼쪽에서 오른쪽으로 계산: ' + a + ' − ' + b + ' = ' + (a - b) + ' 이고, 여기에 ' + c + ' 을(를) 더하면 ' + ans + ' (실수로 먼저 ' + b + '+' + c + ' 를 더하면 틀린 답 ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'a−b+c에서 b+c를 먼저 묶어 계산하는 실수' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, '계산하세요: ' + a + ' − ' + b + ' + ' + c + ' = (힌트: "+ ' + c + '"을 덧셈 기호와 함께 앞으로 옮겨 먼저 계산할 수 있어요!)',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        '부호를 함께 옮겨 계산하기: ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: '부호와 함께 수를 옮겨 계산 순서 바꾸기' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, '정류장에 도착한 뒤 버스에서 ' + off + ' 명이 내리고 ' + on + ' 명이 타서, 지금 버스 안에는 모두 ' + now + ' 명이 있습니다. 버스에 【원래】 몇 명의 승객이 타고 있었을까요?',
        orig + ' 명', [(now - off + on) + ' 명', (now + off + on) + ' 명', (orig + 2) + ' 명'],
        '거꾸로 생각하기: 탄 사람은 빼고, 내린 사람은 다시 더합니다: ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' 명입니다!',
        { mode: 'fill', trap: '원래 인원수를 거꾸로 구할 때는 덧셈·뺄셈 기호를 반대로 하기' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, '간편하게 계산하기: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        '두 수를 연속해서 빼기 = 두 수의 합을 빼기: 500 − (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: '연속 뺄셈 묶기와 a−b+c의 구별' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, '나 상자에 구슬이 ' + b + ' 개 있고, 가 상자에는 나 상자보다 ' + d1 + ' 개 더 많으며, 다 상자에는 가 상자보다 ' + d2 + ' 개 더 적습니다. 다 상자에는 구슬이 몇 개 있을까요?',
        c + ' 개', [(b - d2) + ' 개', (b + d1 + d2) + ' 개', a + ' 개'],
        '먼저 가 상자 구하기 = ' + b + ' + ' + d1 + ' = ' + a + ' 개; 그다음 다 상자 구하기 = ' + a + ' − ' + d2 + ' = ' + c + ' 개입니다.',
        { mode: 'fill', trap: '두 단계 연속 비교에서 기준 대상 잘 확인하기' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, '계산하세요: 400 − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', 여기서 빼기 ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: '백의 자리 받아내림 후 연속해서 빼기' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(식 세우기 문장제) 1학년에 ' + a + ' 명, 2학년에 ' + b + ' 명, 3학년에 ' + c + ' 명이 있습니다. 1학년과 2학년 학생 수의 합은 3학년보다 몇 명 더 많을까요?',
        diff + ' 명', [(a + b) + ' 명', (a + b + c) + ' 명', (diff + 10) + ' 명'],
        '가로셈 식: ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' 명입니다.',
        { mode: 'word', trap: '두 모둠의 합과 세 번째 모둠의 차 구하기' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(생각하는 문제) 가 바구니에 원래 나 바구니보다 사과가 조금 더 많이 들어 있었습니다. 어머니께서 가 바구니에서 사과 ' + move + ' 개를 꺼내 나 바구니에 옮겨 담았더니 두 바구니의 사과 개수가 똑같아졌습니다. 가 바구니에는 【원래】 나 바구니보다 사과가 몇 개 더 많이 있었을까요?',
        diff + ' 개', [move + ' 개', (move + 10) + ' 개', (move * 4) + ' 개'],
        '가는 ' + move + ' 개 줄고 동시에 나는 ' + move + ' 개 늘어나, 두 바구니의 차이가 ' + move + ' + ' + move + ' = ' + diff + ' 개 줄었으므로 원래 더 많았던 수는 ' + diff + ' 개!',
        { mode: 'mc', trap: '많은 쪽에서 적은 쪽으로 옮겨 같아졌을 때 원래 차이는 옮긴 수의 2배' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, '덧셈식 "' + expr + '"을(를) 곱셈식으로 바꾸어 쓰고 답을 구하세요:',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        '모두 ' + times + ' 개의 ' + n + ' 을(를) 더하므로, 식으로 나타내면 ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, '빈칸에 알맞은 수를 넣으세요: □ × ' + a + ' = ' + prod + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        '곱셈구구 ' + a + ' 단 외우기: ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, '다음 중 계산 결과가 "' + a + ' × ' + b + '"와(과) 같은 식은 어느 것인가요?',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        '곱셈의 교환법칙: 곱하는 두 수의 순서를 바꾸어 곱해도 그 결과(곱)는 같습니다 (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, '계산하세요: ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0개의 ' + a + ' 을(를) 더하면 0이며, 어떤 수에 0을 곱해도 항상 0입니다.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, '계산하세요: 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        '1개의 ' + a + ' 은(는) 바로 ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, '에그타르트 한 상자에 ' + per + ' 개씩 들어 있습니다. 어머니께서 ' + boxes + ' 상자를 사셨다면, 에그타르트는 모두 몇 개일까요?',
        tot + ' 개', [(per + boxes) + ' 개', (tot + per) + ' 개', (tot - boxes) + ' 개'],
        per + ' × ' + boxes + ' = ' + tot + ' 개가 있습니다.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? '개미(한 마리에 다리 6개)' : '강아지(한 마리에 다리 4개)';
      return H.mkQ(1, '풀밭에 ' + n + ' 개 ' + ani + ' 이(가) 있습니다. 다리는 모두 몇 개일까요?',
        (legs * n) + ' 개', [(legs + n) + ' 개', (legs * (n + 1)) + ' 개', (legs * (n - 1)) + ' 개'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' 주는 모두 며칠일까요?',
        days + ' 일', [(weeks * 5) + ' 일', (weeks + 7) + ' 일', (days + 7) + ' 일'],
        '1주 = 7일, ' + weeks + ' × 7 = ' + days + ' 일입니다.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, '스티커북 한 권에 스티커를 10장씩 붙일 수 있을 때, ' + n + ' 권의 스티커북에는 모두 몇 장의 스티커를 붙일 수 있을까요?',
        (n * 10) + ' 장', [(n + 10) + ' 장', (n * 5) + ' 장', (n * 10 + 10) + ' 장'],
        '10 × ' + n + ' = ' + (n * 10) + ' 장 가지고 있습니다.', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, '빨간 구슬이 ' + base + ' 개 있고, 파란 구슬의 수는 빨간 구슬의 ' + k + ' 배입니다. 파란 구슬은 몇 개일까요?',
        ans + ' 개', [(base + k) + ' 개', (ans + base) + ' 개', (ans - k) + ' 개'],
        base + ' × ' + k + ' = ' + ans + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, '조회 시간에 학생들이 ' + r + ' 줄로 서 있고, 한 줄에 ' + c + ' 명씩 서 있습니다. 학생은 모두 몇 명일까요?',
        tot + ' 명', [(r + c) + ' 명', (tot + r) + ' 명', (tot - c) + ' 명'],
        c + ' × ' + r + ' = ' + tot + ' 명입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + '"은(는) "' + a + ' × □"와(과) 같습니다. □ 안에 알맞은 수는 무엇일까요?',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' 개의 ' + a + ' 에 1개의 ' + a + ' 을(를) 더하면 모두 ' + (b + 1) + ' 개의 ' + a + ', 즉 ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: '곱셈의 뜻: 1번 더 더하면 곱하는 수가 1 커짐' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, '"0 × ' + n + '"와(과) "0 + ' + n + '"을(를) 비교할 때, 어느 쪽의 계산 결과가 더 큰가요?',
        '0 + ' + n + ' 쪽이 더 큽니다', ['0 × ' + n + ' 쪽이 더 큽니다', '두 식의 답이 같습니다', '둘 다 0입니다'],
        '0 × ' + n + ' = 0이지만, 0 + ' + n + ' = ' + n + ' 이므로, 0 + ' + n + ' 쪽이 더 큽니다!',
        { mode: 'mc', trap: '어떤 수에 0을 곱하면 0이고, 어떤 수에 0을 더하면 그 수 그대로임' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' 와(과) ' + friends + ' 명의 친구가 각자 어묵을 ' + each + ' 개씩 샀습니다. 모두 몇 개의 어묵을 샀을까요?',
        tot + ' 개', [(friends * each) + ' 개', (each + friends) + ' 개', (tot + each) + ' 개'],
        '전체 인원수 = ' + name + ' (1명) + ' + friends + ' 명의 친구 = ' + people + ' 명! 모두 산 개수: ' + each + ' × ' + people + ' = ' + tot + ' 개입니다.',
        { mode: 'fill', trap: '주인공과 N명의 친구(주인공을 빼먹고 세는 실수)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, '신발장에 운동화가 ' + pairs + ' 켤레 놓여 있습니다. 신발장에는 운동화가 모두 몇 【짝】 있을까요?',
        tot + ' 개', [pairs + ' 개', (pairs + 2) + ' 개', (pairs * 4) + ' 개'],
        '1켤레 = 2짝, ' + pairs + ' 켤레 = 2 × ' + pairs + ' = ' + tot + ' 개입니다!',
        { mode: 'fill', trap: '숨어 있는 수량(1켤레=2짝)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, '연필 한 자루의 가격은 ' + p + ' 원입니다. 민수가 연필 ' + q + ' 자루를 사고 60원을 냈다면, 거스름돈은 얼마일까요?',
        change + ' 원', [(p * q) + ' 원', (paid - p) + ' 원', (change + p) + ' 원'],
        '전체 가격 = ' + p + ' × ' + q + ' = ' + (p * q) + ' 원; 거스름돈 = 60 − ' + (p * q) + ' = ' + change + ' 원(전체 가격을 바로 답으로 적지 않도록 주의하세요!).',
        { mode: 'fill', trap: '곱셈 후 낸 돈에서 빼서 거스름돈 구하는 것을 잊음' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, '소보로빵 한 개의 가격은 ' + p + ' 원입니다. 아버지께서 소보로빵 \'반 다스\'를 사셨다면 모두 얼마를 내셔야 할까요?',
        tot + ' 원', [(p * 12) + ' 원', (p * 5) + ' 원', (p + 6) + ' 원'],
        '반 다스 = 6개이므로, 모두 내야 할 금액은 ' + p + ' × 6 = ' + tot + ' 원입니다.',
        { mode: 'fill', trap: '숨어 있는 수량(반 다스=6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(생각하는 문제) 교문 앞 곧은 길에 나무가 ' + trees + ' 그루 심어져 있습니다. 이웃한 두 나무 사이의 거리는 ' + gap + ' m입니다. 첫 번째 나무부터 마지막( ' + trees + ' 번째) 나무까지의 거리는 몇 m일까요? (간격 수를 주의해서 세어 보세요!)',
        dist + ' m', [(trees * gap) + ' m', ((trees + 1) * gap) + ' m', (trees + gap) + ' m'],
        trees + ' 그루의 나무 사이에는 (' + trees + ' − 1) = ' + (trees - 1) + ' 개의 간격만 있습니다! 거리 = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' m (바로 곱하지 마세요: ' + trees + '!)。',
        { mode: 'word', trap: '나무 심기 간격 수 = 나무 수 − 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6과 3 × 4', '2 × 5와 3 × 4', '2 × 6과 3 × 5', '2 × 7과 3 × 4'],
        [18, '2 × 9와 3 × 6', '2 × 8과 3 × 6', '2 × 9와 4 × 5', '3 × 5와 2 × 9'],
        [24, '3 × 8과 4 × 6', '3 × 7과 4 × 6', '3 × 8과 4 × 5', '4 × 7과 3 × 8']
      ]);
      return H.mkQ(3, '(생각해 보기) 다음 중 두 곱셈식의 곱이 모두 "' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' 의 곱이 똑같이 ' + pack[0] + '。',
        { mode: 'mc', trap: '곱이 같은 다른 곱셈구구 짝짓기' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        '곱셈구구를 떠올려 보세요: ' + d + ' × ' + q + ' = ' + n + ' 이므로 몫은 ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, '수 ' + n + ' 개의 사탕을 ' + d + ' 명의 어린이에게 똑같이 나누어 주면 한 사람당 몇 개씩 받을까요?',
        q + ' 개', [(q + 1) + ' 개', (n - d) + ' 개', (q - 1) + ' 개'],
        n + ' ÷ ' + d + ' = ' + q + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, '모두 ' + tot + ' 개의 사과를 ' + per + ' 개씩 한 봉지에 담으면 딱 몇 봉지가 될까요?',
        bags + ' 봉지', [per + ' 봉지', (bags + 1) + ' 봉지', (tot - per) + ' 봉지'],
        tot + ' ÷ ' + per + ' = ' + bags + ' 봉지입니다.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, '곱셈식 "' + a + ' × ' + b + ' = ' + prod + '"를 보고 만들 수 있는 나눗셈식은 무엇인가요?',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        '곱을 한 수로 나누면 다른 수가 됩니다: ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, '나눗셈식 "' + n + ' ÷ ' + d + ' = ' + q + '"에서 나누는 수와 몫은 각각 얼마인가요?',
        '나누는 수는 ' + d + ', 몫은 ' + q,
        ['나누는 수는 ' + n + ', 몫은 ' + d, '나누는 수는 ' + q + ', 몫은 ' + d, '나누는 수는 ' + d + ', 몫은 ' + n],
        n + ' 은(는) 나누어지는 수, ' + d + ' 은(는) 나누는 수, ' + q + ' 은(는) 몫입니다.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, '계산하세요: ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        '수 ' + a + ' 개의 물건을 ' + a + ' 명에게 똑같이 나누어 주면 한 사람당 1개씩 받습니다!', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, '계산하세요: ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        '어떤 수를 1로 나누어도 그대로 원래의 수입니다 ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, '계산하세요: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        '빈 접시에 사탕이 0개 있는데, ' + d + ' 명에게 나누어 주면 한 사람당 0개씩 받습니다.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, '같은 볼펜 ' + q + ' 자루를 사는 데 모두 ' + tot + ' 원을 냈습니다. 볼펜 한 자루의 가격은 얼마인가요?',
        p + ' 원', [(p + 1) + ' 원', (tot - q) + ' 원', (p - 1) + ' 원'],
        tot + ' ÷ ' + q + ' = ' + p + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, '수 ' + n + ' 에서 ' + d + ' 을(를) 계속 빼면 몇 번 빼야 딱 0이 될까요?',
        q + ' 번', [d + ' 번', (q + 1) + ' 번', (n - d) + ' 번'],
        '나눗셈은 같은 수를 계속 빼는 것을 간단히 나타낸 계산입니다: ' + n + ' ÷ ' + d + ' = ' + q + ' 번입니다.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, '바구니 안에 ' + a + ' 개의 오렌지와 ' + b + ' 개의 사과가 있습니다. 오렌지의 수는 사과의 몇 배인가요?',
        k + ' 배', [(a - b) + ' 배', (k + 1) + ' 배', b + ' 배'],
        a + ' ÷ ' + b + ' = ' + k + ' 배입니다.', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' 일은 몇 주와 같나요?',
        w + ' 주', [(w + 1) + ' 주', (days - 7) + ' 주', (w - 1) + ' 주'],
        days + ' ÷ 7 = ' + w + ' 주입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, '빈칸에 알맞은 수를 넣으세요: □ ÷ ' + a + ' = ' + b + ' 에서 □ 안에 들어갈 수는 얼마인가요? (나눗셈을 쓰지 않도록 주의하세요!)',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        '나누어지는 수 = 나누는 수 × 몫 = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: '나누어지는 수를 구할 때는 곱셈을 써야 합니다' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, '빈칸 채우기: ' + a + ' ÷ □ = ' + b + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        String(x), [String(a - b), String(x + 1), String(b)],
        '나누는 수 = 나누어지는 수 ÷ 몫 = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: '모르는 나누는 수를 구할 때 뺄셈이나 곱셈을 잘못 사용함' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' 와(과) ' + friends + ' 명의 친구가 스티커 ' + tot + ' 장을 똑같이 나누어 가지면 한 명당 몇 장씩 가질 수 있나요?',
        each + ' 장', [Math.round(tot / friends) + ' 장', (each + 1) + ' 장', (tot - friends) + ' 장'],
        '모두 ' + name + ' (1명) + ' + friends + ' 명의 친구 = ' + people + ' 명입니다! 한 명당 ' + tot + ' ÷ ' + people + ' = ' + each + ' 장 가지고 있습니다.',
        { mode: 'fill', trap: '주인공과 친구 N명이 똑같이 나누기 (나누는 수는 N+1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, '동화책이 ' + a + ' 권 있습니다. 동화책의 수는 만화책의 ' + k + ' 배입니다. 만화책은 몇 권인가요?',
        b + ' 권', [(a - k) + ' 권', (a + k) + ' 권', (b + 1) + ' 권'],
        '동화책이 더 많고 만화책이 더 적으므로 만화책의 수를 구하려면 나눗셈을 해야 합니다: ' + a + ' ÷ ' + k + ' = ' + b + ' 권 (\'배\'라는 말을 보고 실수로 곱하지 마세요!).',
        { mode: 'fill', trap: '거꾸로 구하는 배수 문제에서 곱셈을 잘못 사용함' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, '다음 중 \'계산할 수 있고 답이 0인\' 식은 어느 것인가요?',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        '0은 나누어지는 수가 될 수 있지만(0 ÷ 6 = 0), 0은 절대 나누는 수가 될 수 없습니다(6 ÷ 0은 계산할 수 없음)!',
        { mode: 'mc', trap: '0으로 나눌 수 없음' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, '길이가 ' + len + ' cm인 리본을 반으로 한 번 접고, 다시 반으로 한 번 더 접은 뒤(모두 두 번 반으로 접음) 자르면 한 도막의 길이는 몇 cm가 되나요?',
        ans + ' 센티미터', [(len / 2) + ' 센티미터', (len - 2) + ' 센티미터', (ans + 2) + ' 센티미터'],
        '반으로 1번 접으면 2도막, 2번 접으면 2 × 2 = 4도막이 됩니다! 한 도막의 길이는 ' + len + ' ÷ 4 = ' + ans + ' cm입니다(2로 나누는 것이 아닙니다!).',
        { mode: 'fill', trap: '두 번 반으로 접으면 2도막이 아니라 4도막이 됨' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(식 세우기 문장제) 선생님께 빨간 사과 ' + a + ' 개와 초록 사과 ' + b + ' 개가 있습니다. 전체 사과를 ' + d + ' 접시에 똑같이 나누어 담으면 한 접시에 사과가 몇 개씩 들어가나요?',
        each + ' 개', [tot + ' 개', (each + 1) + ' 개', (each - 1) + ' 개'],
        '전체 개수 = ' + a + ' + ' + b + ' = ' + tot + ' 개, 한 접시당 = ' + tot + ' ÷ ' + d + ' = ' + each + ' 개가 있습니다.',
        { mode: 'word', trap: '두 단계 문장제: 먼저 합한 다음 똑같이 나누기' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(생각해 보기) 길이가 ' + tot + ' cm인 나무 막대를 똑같은 길이로 " ' + cuts + ' 번" 자르면, 작은 나무 막대 한 도막의 길이는 몇 cm인가요? (주의: ' + cuts + ' 번 자르면 몇 도막이 될까요?)',
        each + ' 센티미터', [Math.round(tot / cuts) + ' 센티미터', (each + 1) + ' 센티미터', (tot - cuts) + ' 센티미터'],
        '톱으로 ' + cuts + ' 번 자르면 ' + cuts + ' + 1 = ' + segs + ' 도막으로 나뉩니다! 한 도막의 길이는 ' + tot + ' ÷ ' + segs + ' = ' + each + ' cm입니다(절대 바로 나누지 마세요: ' + cuts + '!)。',
        { mode: 'word', trap: '나무 도막 수=자른 횟수+1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' = (몫과 나머지를 쓰세요)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', 나머지 ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, '나머지가 있는 나눗셈식 "□ ÷ ' + d + ' = 6 … ★"에서 나머지 ★이 될 수 있는 가장 큰 수는 얼마인가요?',
        String(d - 1), [String(d), String(d + 1), '1'],
        '나머지는 반드시 나누는 수보다 작아야 하므로 가장 큰 나머지 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, '다음 중 나머지가 있는 나눗셈식이 【틀린】 것은 어느 것인가요?',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        '31 ÷ 6 = 4 … 7에서 나머지 7이 나누는 수 6보다 크므로 몫이 너무 작습니다(몫은 5, 나머지는 1이어야 합니다)!', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '수 ' + n + ' 개의 구슬을 ' + d + ' 명의 어린이에게 똑같이 나누어 줄 때, 한 사람당 ' + q + ' 개씩 나누어 주면 몇 개가 남나요?',
        r + ' 개', [q + ' 개', (d - r) + ' 개', (r + 1) + ' 개'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', 나머지는 ' + r + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, '모두 ' + n + ' 개의 오렌지를 ' + per + ' 개씩 한 봉지에 담으면, 가득 채워 담을 수 있는 봉지는 최대 몇 봉지이고 몇 개가 남나요?',
        q + ' 봉지, 나머지 ' + r + ' 개', [r + ' 봉지, 나머지 ' + q + ' 개', (q + 1) + ' 봉지, 나머지 0개', (q - 1) + ' 봉지, 나머지 ' + (r + per) + ' 개'],
        n + ' ÷ ' + per + ' = ' + q + ' (봉지) … ' + r + ' (개).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, '어떤 수를 ' + d + ', 몫은 ' + q + ', 나머지가 ' + r + ' 입니다. 이 수는 얼마인가요?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        '나누어지는 수 = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' 일은 몇 주 며칠인가요?',
        w + ' 주 ' + r + ' 일', [(w + 1) + ' 주 ' + r + ' 일', r + ' 주 ' + w + ' 일', w + ' 주 ' + (7 - r) + ' 일'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, '다음 중 ' + d + ' (으)로 나누었을 때 "나머지가 없는" 수는 무엇인가요?',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ' 로 나머지 없이 딱 나누어떨어집니다.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, '"□ ÷ ▲ = 5 … ' + r + '"에서 나누는 수 ▲는 【가장 작을 때】 얼마인가요?',
        String(r + 1), [String(r), String(r - 1), '1'],
        '나누는 수는 나머지 ' + r + ' 보다 커야 하므로 가장 작은 나누는 수는 ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, '어떤 "홀수"(예: ' + odd + ')를 2로 나누면 나머지는 항상 얼마인가요?',
        '1', ['0', '2', '3'],
        '짝수를 2로 나누면 나머지가 0이고, 홀수를 2로 나누면 나머지가 항상 1입니다.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, '식 "□ × ' + d + ' ＜ ' + n + '"이(가) 성립하도록 □ 안에 넣을 수 있는 가장 큰 수는 얼마인가요?',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ' 이고, ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ' 이므로 넣을 수 있는 가장 큰 수는 ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, '스티커 한 장의 가격은 ' + p + ' 원입니다. 지민이는 ' + money + ' 원을 가지고 있습니다. 최대 몇 장을 살 수 있고, 몇 원이 남나요?',
        q + ' 장, 나머지 ' + r + ' 원', [(q + 1) + ' 장, 나머지 0원', r + ' 장, 나머지 ' + q + ' 원', q + ' 장, 나머지 ' + (p - r) + ' 원'],
        money + ' ÷ ' + p + ' = ' + q + ' (장) … ' + r + ' (원).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, '모두 ' + people + ' 명의 어린이가 택시를 타고 공원에 가려고 합니다. 택시 한 대에는 최대 ' + cap + ' 명이 탈 수 있습니다. 택시는 최소 몇 대가 필요한가요?',
        (full + 1) + ' 대', [full + ' 대', (full + 2) + ' 대', r + ' 대'],
        people + ' ÷ ' + cap + ' = ' + full + ' (대) … ' + r + ' (명), 남은 ' + r + ' 명도 타려면 1대가 더 필요하므로(올림), 최소 ' + (full + 1) + ' 대가 필요합니다!',
        { mode: 'fill', trap: '나머지 올림(최소 필요 개수)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, '꽃 ' + need + ' 송이로 꽃다발 하나를 만듭니다. 꽃집에 꽃이 ' + tot + ' 송이 있다면 완전한 꽃다발을 최대 몇 다발 만들 수 있나요?',
        q + ' 다발', [(q + 1) + ' 다발', r + ' 다발', (q - 1) + ' 다발'],
        tot + ' ÷ ' + need + ' = ' + q + ' (다발) … ' + r + ' (송이), 남은 ' + r + ' 송이로는 1다발을 만들 수 없으므로(버림), 최대 ' + q + ' 다발을 만들 수 있습니다!',
        { mode: 'fill', trap: '나머지 버림(최대 만들 수 있는 개수)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, '선생님께서 사탕 ' + tot + ' 개를 ' + d + ' 명의 학생에게 남김없이 나누어 주려고 합니다. 선생님은 사탕을 최소 몇 개 "더 사야" 할까요?',
        add + ' 개', [r + ' 개', d + ' 개', (add + d) + ' 개'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; 이미 나머지 ' + r + ' 개가 있으므로 ' + d + ' − ' + r + ' = ' + add + ' 개를 더 사면 딱 한 번 더 나누어 줄 수 있습니다!',
        { mode: 'fill', trap: '나머지 채우기(나누는 수 빼기 나머지)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, '상자 안에 연필이 ' + tot + ' 개의 과자를 ' + d + ' 개씩 한 봉지에 담으려고 합니다. 남는 과자 없이 봉지에 딱 맞게 담으려면 최소 몇 개를 "덜어내야" 할까요?',
        r + ' 개', [(d - r) + ' 개', q + ' 개', d + ' 개'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; 남는 나머지 ' + r + ' 개를 덜어내면 딱 나누어떨어집니다!',
        { mode: 'fill', trap: '덜어내기(나머지)와 더하기(나누는 수 빼기 나머지) 구분하기' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, '"□ ÷ ' + d + ' = ' + q + ' … ★"에서 나누어지는 수 □는 【가장 큰 수】로 얼마까지 될 수 있을까요?',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        '나누어지는 수가 가장 크려면 나머지가 가장 커야 하므로 (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: '가장 큰 나누어지는 수를 구하려면 가장 큰 나머지 d−1을 사용해야 함' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['빨간색', '노란색', '파란색', '초록색'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, '강당의 깃발이 "빨강, 노랑, 파랑, 초록, 빨강, 노랑, 파랑, 초록…" 4가지 색 순서로 반복하여 걸려 있습니다. ' + n + ' 번째 깃발은 무슨 색일까요?',
        ans, colors.filter(function (c) { return c !== ans; }),
        '4개씩 한 묶음: ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' 묶음이고 나머지 ' + r + ' 개입니다. 나머지 ' + r + ' 은(는) 각 묶음의 ' + (r || 4) + ' 번째 색이므로—— ' + ans + '!',
        { mode: 'mc', trap: '규칙 반복 문제에서 나머지로 위치 찾기' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['빨간 구슬', '노란 구슬', '파란 구슬', '하얀 구슬', '초록 구슬'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(생각 문제) 팔찌 하나가 "빨강, 노랑, 파랑, 하양, 초록" 5개씩 한 묶음으로 반복하여 꿰어져 있습니다. ' + n + ' 번째 구슬은 무슨 색일까요? (나머지가 없을 때 주의하세요!)',
        '초록 구슬', ['빨간 구슬', '노란 구슬', '하얀 구슬'],
        n + ' ÷ 5 = ' + (n / 5) + ' 묶음으로 딱 나누어떨어져 나머지가 없으므로, 이 구슬은 바로 ' + (n / 5) + ' 번째 묶음의 【마지막 구슬】인 초록 구슬입니다(첫 번째 빨간 구슬로 착각하지 마세요!).',
        { mode: 'mc', trap: '나누어떨어질 때(나머지 0)는 묶음의 마지막 항목에 해당함' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(서술형 문장제) 2학년 A반에 남학생 ' + boys + ' 명과 여학생 ' + girls + ' 명이 보트를 타러 갔습니다. 보트 한 대에 최대 ' + cap + ' 명까지 탈 수 있다면, 반 전체가 타려면 보트를 최소 몇 대 빌려야 할까요?',
        boats + ' 대', [Math.floor(tot / cap) + ' 대', (boats + 1) + ' 대', (tot % cap) + ' 대'],
        '전체 인원수 = ' + boys + ' + ' + girls + ' = ' + tot + ' 명; ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' (대)… ' + (tot % cap) + ' (명); 올림하여 최소 ' + boats + ' 대가 필요합니다.',
        { mode: 'word', trap: '전체 인원을 먼저 더한 뒤 올림하여 보트 수 구하기' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, '그림의 자릿수 판에 놓인 알을 보고, 나타내는 네 자리 수를 쓰세요:',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        '천의 자리 ' + d[0] + ', 백의 자리 ' + d[1] + ', 십의 자리 ' + d[2] + ', 일의 자리 ' + d[3] + ' 이므로, 쓰면 ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['천', '백', '십', '일']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', '삼천영사십오', '삼천사십오', '삼천영사오', '삼백사십오'],
        ['5 208', '오천이백영팔', '오천이백팔', '오천영이백영팔', '오천이백팔십'],
        ['7 060', '칠천영육십', '칠천육십', '칠천영육', '칠천육백']
      ]);
      return H.mkQ(1, '네 자리 수 "' + pack[0] + '"을(를) 한글(수 읽기)로 쓰세요:',
        pack[1], [pack[2], pack[3], pack[4]],
        '가운데의 0은 반드시 "영"으로 읽고, 끝의 0은 읽지 않으므로 "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', '사천영육', '사천영영육', '사천육십', '사천육백'],
        ['6 009', '육천영구', '육천영영구', '육천구십', '육백영구'],
        ['8 003', '팔천영삼', '팔천영영삼', '팔천삼십', '팔천삼백']
      ]);
      return H.mkQ(1, '네 자리 수 "' + pack[0] + '"을(를) 한글(수 읽기)로 쓰세요:',
        pack[1], [pack[2], pack[3], pack[4]],
        '가운데에 연속된 두 개의 0은 "영"을 한 번만 읽으므로 "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['이천영오십', '2 050', '2 500', '2 005', '250'],
        ['오천삼백영사', '5 304', '5 340', '5 034', '534'],
        ['구천영팔', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, '"' + pack[0] + '"을(를) 아라비아 숫자로 쓰세요:',
        pack[1], [pack[2], pack[3], pack[4]],
        '천, 백, 십, 일의 네 자리를 맞추어 빈자리에 0을 채우면 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, '"' + num + '"에서 숫자 "' + a + '"은(는) 어느 자리에 있나요?',
        '천의 자리', ['백의 자리', '십의 자리', '만의 자리'],
        '오른쪽에서부터 세어 4번째 자리는 천의 자리이고, ' + a + ' 이(가) 나타내는 수는 ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, '"' + num + '"에서 숫자 "' + b + '"이(가) 나타내는 수는 얼마인가요?',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' 은(는) 백의 자리에 있으며 나타내는 값은 ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, '계산하세요: ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        '백의 자리에 수가 없으므로 0을 채워 넣으면 모두 합쳐 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, '"' + a + '"와(과) "' + b + '" 중에서 어느 쪽이 더 클까요?',
        String(b), [String(a), '크기가 같습니다', '비교할 수 없습니다'],
        '천의 자리가 같고 백의 자리는 9 ＞ 8이므로 ' + b + ' 이(가) 더 큽니다.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, '규칙에 따라 차례대로 세어 보세요: ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □에서 □ 안에 들어갈 수를 구하세요.',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        '매번 500씩 더하면: ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, '"' + unit + '"을(를) 몇 개 모아야 딱 1 000이 될까요?',
        cnt + ' 개', [(cnt * 2) + ' 개', (cnt + 1) + ' 개', (cnt === 10 ? 100 : 10) + ' 개'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, '"가장 작은 네 자리 수"는 "가장 큰 세 자리 수"보다 얼마나 더 클까요?',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, '은(는) ' + th + ' 개의 "천"과 ' + t + ' 개의 "십"으로 이루어진 수는 얼마일까요?',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (백의 자리와 일의 자리에는 0을 채웁니다).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, '다음 네 자리 수 중 중국 숫자로 읽을 때 【"영"을 하나도 읽지 않아도 되는】 수는 어느 것일까요?',
        '3 400', ['3 040', '3 404', '3 004'],
        '3 400의 두 개의 0은 모두 끝에 있어 읽지 않으며("삼천사백"으로 읽음), 나머지 세 수는 모두 가운데에 0이 있어 반드시 "영"을 읽어야 합니다!',
        { mode: 'mc', trap: '끝의 0은 읽지 않고, 가운데의 0은 반드시 읽음' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, '숫자 카드 "0, 3, 6, 8"을 한 번씩만 사용하여 【가장 작은 네 자리 수】를 만들면 얼마일까요?',
        '3 068', ['0 368', '3 608', '3 680'],
        '천의 자리에는 0이 올 수 없으므로 0이 아닌 가장 작은 수 3을 먼저 놓고, 백의 자리에 0을 놓은 뒤, 나머지를 작은 수부터 순서대로 놓으면 3 068이 됩니다!',
        { mode: 'fill', trap: '가장 작은 네 자리 수를 만들 때 천의 자리에 0이 올 수 없음' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, '숫자 카드 "1, 4, 7, 9"를 한 번씩만 사용하여 【가장 큰 네 자리 짝수】를 만들면 얼마일까요?',
        '9 714', ['9 741', '9 471', '7 914'],
        '짝수가 되려면 일의 자리에 반드시 짝수인 4가 와야 하고, 나머지 9, 7, 1을 큰 수부터 높은 자리에 놓으면 9 714가 됩니다(9 741은 홀수입니다!).',
        { mode: 'fill', trap: '가장 큰 짝수를 만들 때는 일의 자리를 짝수로 고정해야 함' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, '"' + start + '"에서 시작하여 매번 1씩 4번 거꾸로 세면 어떤 수가 나올까요?',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: '천의 자리가 바뀌는 연속 받아내림 거꾸로 세기' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, '"4 080, 4 008, 4 800, 4 088"을 【작은 수부터 큰 수】 순서로 나열하세요(모두 맞혀야 점수 인정):',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        '백의 자리를 먼저 비교한 뒤 십의 자리와 일의 자리를 비교합니다: 4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800.',
        { mode: 'mc', trap: '0이 많은 네 자리 수의 크기 비교와 순서 나열' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, '"' + num + '" 안에는 "100"이 【모두】 몇 개 들어 있을까요?',
        h + ' 개', [(h % 10) + ' 개', Math.floor(h / 10) + ' 개', (h * 10) + ' 개'],
        '1 000마다 100이 10개 있으므로 ' + num + ' 안에는 모두 ' + h + ' 개의 100이 들어 있습니다(백의 자리 숫자만 보지 마세요!).',
        { mode: 'fill', trap: '백의 자리만 보고 천의 자리에 포함된 백의 개수를 빠뜨림' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(생각 문제) 천, 백, 십, 일의 네 자릿수 판에 【알 5개】를 모두 놓았을 때, 나타낼 수 있는 "가장 큰 네 자리 수"와 "가장 작은 네 자리 수"는 각각 얼마일까요?',
        '가장 큰 수 5 000, 가장 작은 수 1 004', ['가장 큰 수 5 000, 가장 작은 수 1 040', '가장 큰 수 5 555, 가장 작은 수 1 004', '가장 큰 수 4 100, 가장 작은 수 1 004'],
        '천의 자리에 모두 놓으면 가장 큰 수 5 000이 되고, 천의 자리에 1개를 두고 나머지 4개를 모두 일의 자리에 놓으면 가장 작은 수 1 004가 됩니다!',
        { mode: 'mc', trap: '정해진 개수의 알로 가장 큰 네 자리 수와 가장 작은 네 자리 수 만들기' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(생각 문제) 숫자 카드 "1, 5, 8, 9"를 한 번씩만 사용하여 【6 000에 가장 가까운】 네 자리 수를 만들면 얼마일까요?',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981은 6 000과의 차이가 19뿐이므로 모든 배열 중에서 6 000에 가장 가깝습니다!',
        { mode: 'mc', trap: '6000에 가장 가까우려면 59XX 형태로 가능한 한 크게 만들어야 함' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' 미터(m)는 몇 센티미터(cm)와 같을까요?',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 m = 100 cm이므로 ' + m + ' m = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' cm는 몇 m와 같을까요?',
        m + ' m', [(m * 10) + ' m', (m * 100) + ' m', (m + 1) + ' m'],
        '100 cm마다 1 m와 같으므로 ' + (m * 100) + ' cm = ' + m + ' m입니다.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' m ' + cm + ' cm"는 몇 cm와 같을까요?',
        tot + ' 센티미터', [(m * 10 + cm) + ' 센티미터', (m + cm) + ' 센티미터', (tot + 10) + ' 센티미터'],
        m + ' m = ' + (m * 100) + ' cm이고, 여기에 ' + cm + ' cm = ' + tot + ' 센티미터입니다.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' cm는 몇 m 몇 cm와 같을까요?',
        m + ' m ' + cm + ' 센티미터', [cm + ' m ' + m + ' 센티미터', (m * 10) + ' m ' + cm + ' 센티미터', (m + 1) + ' m ' + cm + ' 센티미터'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' m ' + cm + ' 센티미터입니다.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['연필 한 자루의 길이(약 16 단위)', '센티미터(cm)', '미터(m)', '그램(g)', '리터(L)'],
        ['교실 칠판의 길이(약 4 단위)', '미터(m)', '센티미터(cm)', '킬로그램(kg)', '밀리리터(mL)'],
        ['이층 버스 한 대의 높이(약 4 단위)', '미터(m)', '센티미터(cm)', '그램(g)', '분'],
        ['동화책 한 권의 가로 길이(약 18 단위)', '센티미터(cm)', '미터(m)', '킬로그램(kg)', '시간']
      ]);
      return H.mkQ(1, '"' + pack[0] + '"에서 괄호 안에 가장 알맞은 길이의 단위는 무엇일까요?',
        pack[1], [pack[2], pack[3], pack[4]],
        '짧은 물건은 센티미터(cm), 칠판·버스·깃대·수영장은 미터(m)를 사용합니다.', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, '\'반 미터\'는 몇 cm와 같을까요?',
        '50 cm', ['5 cm', '500 cm', '10 cm'],
        '1 m = 100 cm이므로 반 미터 = 100 ÷ 2 = 50 cm입니다.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, '빨간 끈의 길이는 ' + a + ' cm이고, 파란 줄의 길이는 ' + b + ' cm일 때, 두 줄을 합한 길이는 몇 m 몇 cm인가요?',
        '1 m ' + (tot - 100) + ' 센티미터', ['1 m ' + tot + ' 센티미터', '2 m ' + (tot - 100) + ' 센티미터', (tot - 100) + ' 센티미터'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 m ' + (tot - 100) + ' 센티미터입니다.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, '길이가 1 m인 리본에서 ' + cut + ' cm를 잘라 내면 몇 cm가 남을까요?',
        rem + ' 센티미터', [(cut - 1) + ' 센티미터', (rem + 10) + ' 센티미터', (100 + cut) + ' 센티미터'],
        '1 m = 100 cm이므로 100 - ' + cut + ' = ' + rem + ' 센티미터입니다.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' 의 키는 1 m 35 cm이고, ' + p[1] + ' 의 키는 128 cm입니다. 누가 더 클까요? 몇 cm 더 클까요?',
        p[0] + ' 쪽이 더 크고, ' + diff + ' 센티미터', [p[1] + ' 쪽이 더 크고, ' + diff + ' 센티미터', p[0] + ' 쪽이 더 크고, 17 cm 더 큽니다', '두 사람의 키가 같습니다'],
        '1 m 35 cm = 135 cm > 128 cm이므로 135 - 128 = ' + diff + ' 센티미터입니다.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, '학교 운동장 트랙의 길이를 잴 때, 어느 측정 도구를 사용하는 것이 가장 편리할까요?',
        '굴림자(또는 긴 줄자)', ['15 cm 짧은 자', '삼각자', '저울'],
        '긴 거리는 굴림자나 긴 줄자로 재는 것이 알맞습니다.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, '가 줄의 길이는 ' + a + ' cm이고, 나 줄의 길이는 ' + b + ' cm입니다. 여기에 몇 cm짜리 다 줄을 더하면 세 줄의 길이의 합이 딱 2 m가 될까요?',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 m = 200 cm이므로 200 - ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, '민수의 한 걸음 길이는 50 cm입니다. 민수가 몇 걸음을 걸으면 딱 ' + m + ' m가 될까요?',
        steps + ' 걸음', [m + ' 걸음', (steps * 2) + ' 걸음', (steps + 1) + ' 걸음'],
        m + ' m = ' + (m * 100) + ' cm이므로 ' + (m * 100) + ' ÷ 50 = ' + steps + ' 걸음입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' m ' + cm + ' cm\'는 몇 cm와 같을까요? (십의 자리에 0을 빠뜨리지 않도록 주의하세요!)',
        tot + ' 센티미터', [(m * 10 + cm) + ' 센티미터', (m * 100 + cm * 10) + ' 센티미터', (m + cm) + ' 센티미터'],
        m + ' m = ' + (m * 100) + ' cm이고, 여기에 ' + cm + ' cm = ' + tot + ' cm입니다 ( ' + (m * 10 + cm) + ' 또는 ' + (m * 100 + cm * 10) + ' cm가 아닙니다!).',
        { mode: 'fill', trap: 'm를 cm로 바꿀 때 십의 자리 0 누락' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, '"' + m + ' m ' + cm + ' cm\'와 \'' + v2 + ' cm\' 중 어느 것이 더 길까요?',
        v2 + ' cm가 더 깁니다', ['둘의 길이가 같습니다', m + ' m ' + cm + ' cm가 더 깁니다', '비교할 수 없습니다'],
        m + ' m ' + cm + ' cm = ' + v1 + ' cm < ' + v2 + ' 센티미터입니다!',
        { mode: 'mc', trap: 'X m Y cm를 XY0 cm로 잘못 생각함' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, '\'2 m 5 cm, 250 cm, 198 cm, 3 m\'를 【짧은 것부터 긴 순서로】 나열하세요 (모두 맞혀야 정답):',
        '198 cm < 2 m 5 cm < 250 cm < 3 m',
        ['198 cm < 250 cm < 2 m 5 cm < 3 m', '2 m 5 cm < 198 cm < 250 cm < 3 m', '3 m < 250 cm < 2 m 5 cm < 198 cm'],
        '모두 cm로 바꾸면 198 cm < 205 cm < 250 cm < 300 cm입니다.',
        { mode: 'mc', trap: 'm와 cm 혼합 길이 순서 비교' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, '길이가 ' + m + ' m인 천에서 ' + cut + ' cm를 잘라 공예에 썼다면, 몇 \'cm\'가 남을까요?',
        rem + ' 센티미터', [(cut - m) + ' 센티미터', (rem + 100) + ' 센티미터', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' 센티미터'],
        m + ' m = ' + (m * 100) + ' cm이므로 ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' 센티미터입니다.',
        { mode: 'fill', trap: 'm와 cm를 단위를 통일하지 않고 바로 뺌' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' 높이 ' + a + ' cm이고, ' + p[1] + ' 보다 키가 \'작은\' 차이가 ' + diff + ' 센티미터입니다. ' + p[1] + ' 의 키는 몇 cm일까요?',
        b + ' 센티미터', [(a - diff) + ' 센티미터', (b + 10) + ' 센티미터', (a + 100) + ' 센티미터'],
        p[0] + ' 의 키가 더 작다는 것은 곧 ' + p[1] + ' 쪽이 더 크다는 뜻이므로 덧셈을 합니다: ' + a + ' + ' + diff + ' = ' + b + ' 센티미터입니다!',
        { mode: 'fill', trap: '거꾸로 비교하기(\'작다\'를 보고 더하기)' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, '끈 한 개를 똑같이 반으로 접었을 때 잰 길이가 ' + half + ' cm였습니다. 이 끈의 원래 길이는 몇 m 몇 cm인가요?',
        '1 m ' + (full - 100) + ' 센티미터', [half + ' 센티미터', '2 m ' + (full - 100) + ' 센티미터', '1 m ' + half + ' 센티미터'],
        '원래 길이 = ' + half + ' + ' + half + ' = ' + full + ' cm = 1 m ' + (full - 100) + ' 센티미터입니다.',
        { mode: 'mc', trap: '반으로 접은 끈의 원래 길이를 구해 m와 cm로 바꾸기' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(서술형 문제) 도윤이는 첫 번째 멀리뛰기에서 1 m 28 cm를 뛰었고, 두 번째에는 1 m 35 cm를 뛰었습니다. 두 번 뛴 거리를 합하면 3 m까지 몇 cm가 더 필요할까요?',
        rem + ' 센티미터', [tot + ' 센티미터', (rem + 100) + ' 센티미터', (300 - j1) + ' 센티미터'],
        '두 번 뛴 거리의 합 = 128 + 135 = 263 cm이고, 300 cm까지 남은 거리는 300 - 263 = ' + rem + ' 센티미터입니다.',
        { mode: 'word', trap: 'm와 cm가 섞인 길이를 먼저 cm로 통일한 뒤 차례로 빼기' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(서술형 문제) 길이가 1 m 20 cm인 대나무 막대와 1 m 10 cm인 대나무 막대를 이어 묶었더니 가운데 겹친 부분의 길이가 15 cm였습니다. 이어 묶은 대나무 막대의 전체 길이는 몇 cm인가요?',
        ans + ' 센티미터', [(a + b) + ' 센티미터', (a + b + ov) + ' 센티미터', (a + b - 2 * ov) + ' 센티미터'],
        '120 + 110 − 15 = ' + ans + ' cm입니다 (겹친 부분은 한 번만 뺍니다!).',
        { mode: 'word', trap: '이어 붙일 때 겹친 길이를 한 번만 빼기' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, '그림의 시계를 보고, 지금 몇 시 몇 분인지 구하세요.',
        h + ' 시 ' + m + ' 분', [(h + 1) + ' 시 ' + m + ' 분', h + ' 시 ' + (m / 5) + ' 분', Math.round(m / 5) + ' 시 ' + (h * 5) + ' 분'],
        '짧은바늘(시침)이 ' + h + ' 을(를) 막 지났고, 긴바늘(분침)이 숫자 ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' 분)을 가리키므로 ' + h + ' 시 ' + m + ' 분입니다.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, '그림의 시계를 보고, 지금 몇 시 몇 분인지 고르세요.',
        h + ' 시 30분', [h + ' 시 6분', (h + 1) + ' 시 30분', '6시 ' + (h * 5) + ' 분'],
        '시침이 ' + h + ' 와(과) ' + (h === 12 ? 1 : h + 1) + ' 한가운데에 있고 분침이 6을 가리키므로 ' + h + ' 시 30분(' + h + ' 시 반)입니다.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' 시간은 몇 분과 같을까요?',
        (hrs * 60) + ' 분', [(hrs * 100) + ' 분', (hrs * 30) + ' 분', (hrs + 60) + ' 분'],
        '1시간 = 60분이므로 ' + hrs + ' × 60 = ' + (hrs * 60) + ' 분입니다.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '\'1시간 ' + m + ' 분\'은 몇 분과 같을까요?',
        tot + ' 분', [(100 + m) + ' 분', (m + 1) + ' 분', (tot + 10) + ' 분'],
        '60 + ' + m + ' = ' + tot + ' 분입니다.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' 분은 몇 시간 몇 분과 같을까요?',
        '1시간 ' + m + ' 분', ['1시간 ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' 분', '2시간 ' + m + ' 분', '1시간 ' + (60 - m) + ' 분'],
        tot + ' − 60 = ' + m + ' 이므로 1시간 ' + m + ' 분입니다.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, '분침이 숫자 12에서 시계 방향으로 숫자 ' + g + ' 까지 움직였을 때, 모두 몇 분이 지났을까요?',
        (g * 5) + ' 분', [g + ' 분', (g * 10) + ' 분', (g * 60) + ' 분'],
        '분침이 큰 눈금 1칸을 움직이면 5분이므로, 큰 눈금 ' + g + ' 칸 = ' + g + ' × 5 = ' + (g * 5) + ' 분입니다.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, '국어 수업이 ' + h + ' 시 ' + m1 + ' 분에 시작해서 ' + h + ' 시 ' + m2 + ' 분에 끝났습니다. 이 수업 시간은 몇 분인가요?',
        (m2 - m1) + ' 분', [(m2 + m1) + ' 분', m2 + ' 분', (m2 - m1 + 10) + ' 분'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' 분입니다.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, '지금은 ' + h + ' 시 ' + m + ' 분입니다. 1시간이 더 지나면 몇 시 몇 분일까요?',
        (h + 1) + ' 시 ' + m + ' 분', [h + ' 시 ' + (m + 1) + ' 분', (h + 2) + ' 시 ' + m + ' 분', (h + 1) + ' 시 ' + (m + 10) + ' 분'],
        '1시간이 지나면 시침만 1칸 더 움직이고 분은 변하지 않습니다: ' + (h + 1) + ' 시 ' + m + ' 분입니다.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, '\'반 시간\'과 \'1시간\'은 각각 몇 분과 같을까요?',
        '30분과 60분', ['50분과 100분', '15분과 30분', '20분과 60분'],
        '1시간 = 60분, 반 시간 = 30분입니다.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, '만화 영화가 ' + h + ' 시 ' + m1 + ' 분에 시작해서 ' + dur + ' 분 동안 방영됩니다. 몇 시 몇 분에 끝날까요?',
        h + ' 시 ' + (m1 + dur) + ' 분', [(h + 1) + ' 시 ' + (m1 + dur) + ' 분', h + ' 시 ' + dur + ' 분', h + ' 시 ' + (m1 + dur - 10) + ' 분'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' 분이므로 ' + h + ' 시 ' + (m1 + dur) + ' 분입니다.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, '시계의 분침이 시계 방향으로 \'1바퀴\'를 다 돌면, 시침은 큰 눈금 몇 칸을 움직일까요?',
        '큰 눈금 1칸(1시간)', ['큰 눈금 5칸', '큰 눈금 12칸', '큰 눈금 60칸'],
        '분침이 1바퀴 돌면 60분 = 1시간이므로 시침은 정확히 큰 눈금 1칸을 움직입니다.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, '그림의 시계를 보고, 가장 알맞은 시각을 고르세요.',
        h + ' 시 ' + m + ' 분', [(h + 1) + ' 시 ' + m + ' 분', h + ' 시 ' + (m + 5) + ' 분', h + ' 시 ' + (m - 5) + ' 분'],
        '시침이 ' + h + ' 을(를) 막 지났고, 분침이 ' + (Math.floor(m / 5) * 5) + ' 분에서 작은 눈금 ' + (m % 5) + ' 칸을 더 갔으므로 ' + h + ' 시 ' + m + ' 분입니다.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, '그림의 시계를 보고, 지금 몇 시 몇 분인지 구하세요. (자주 틀리는 함정: 짧은바늘이 아직 ' + (h + 1) + '!)',
        h + ' 시 55분', [(h + 1) + ' 시 55분', (h + 1) + ' 시 11분', h + ' 시 11분'],
        '분침이 11(55분)을 가리켜 정각이 다 되어 가지만, 짧은바늘이 ' + (h + 1) + ' 에 아주 가까워졌을 뿐 아직 ' + (h + 1) + ' 을(를) 지나지 않았으므로 아직 ' + h + ' 시 55분입니다!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: '55분일 때 시침이 다음 숫자에 가까워 1시간 더 많게 잘못 읽기 쉬움' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, '동화 들려주기 시간이 ' + h + ' 시 40분에 시작해서 ' + (h + 1) + ' 시 15분에 끝났습니다. 모두 몇 분 동안 진행되었을까요? (정각을 넘기는 시간 계산!)',
        '35분', ['25분', '55분', '75분'],
        '정각을 기준으로 나누어 계산하기: ' + h + ':40 → ' + (h + 1) + ':00까지는 20분이고, ' + (h + 1) + ':00 → ' + (h + 1) + ':15까지는 15분이므로 모두 20 + 15 = 35분입니다!',
        { mode: 'fill', trap: '정각을 넘기는 경과 시간은 큰 수에서 작은 수를 바로 뺄 수 없음' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, '미술 수업이 ' + h + ' 시 45분에 시작하여 35분 동안 수업을 하면, 몇 시 몇 분에 끝날까요?',
        (h + 1) + ' 시 20분', [h + ' 시 80분', (h + 1) + ' 시 10분', (h + 1) + ' 시 35분'],
        '45 + 35 = 80분 = 1시간 20분, 받아올림하면 ' + (h + 1) + ' 시 20분입니다!',
        { mode: 'mc', trap: '60분이 되면 1시간으로 받아올림 (100이 아님)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, '버스가 ' + h + ' 시 10분에 종점에 도착했고, 총 30분 동안 달렸습니다. 버스는 몇 시 몇 분에 출발했을까요?',
        (h - 1) + ' 시 40분', [h + ' 시 40분', (h - 1) + ' 시 20분', (h - 1) + ' 시 80분'],
        '10분에서 30분을 뺄 수 없으므로 1시간을 빌려 60분으로 바꿉니다: ' + (h - 1) + ' 시 70분 − 30분 = ' + (h - 1) + ' 시 40분입니다!',
        { mode: 'mc', trap: '시작 시각 거꾸로 구할 때 정각을 넘어 60분 빌리기' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, '그림의 벽시계는 정확한 시각보다 【10분 빠릅니다】. 지금의 정확한 시각은 몇 시 몇 분인가요?',
        h + ' 시 15분', [h + ' 시 35분', (h - 1) + ' 시 15분', h + ' 시 25분'],
        '시계는 ' + h + ' 시 25분입니다. 시계가 10분 "빠르므로" 정확한 시각은 10분을 빼야 합니다: ' + h + ' 시 15분입니다 (실수로 더하지 마세요!).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: '시계가 빠를 때 정확한 시각을 구하려면 빼야 함' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' 의 복습 시간은 1시간 10분이고, ' + p[1] + ' 의 복습 시간은 75분입니다. 누가 더 오래 복습했고, 몇 분 더 길까요?',
        p[1] + ' 쪽이 더 길고, 5분 더 깁니다', [p[0] + ' 쪽이 더 길고, 35분 더 깁니다', p[1] + ' 쪽이 더 길고, 65분 더 깁니다', '두 사람이 같습니다'],
        '1시간 10분 = 60 + 10 = 70분 ＜ 75분이므로, ' + p[1] + ' 쪽이 75 − 70 = 5분 더 깁니다.',
        { mode: 'mc', trap: '1시간 10분을 110분으로 잘못 계산함' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(서술형) 아침 8시 30분에 1교시 수업(35분)을 시작하고, 이어서 15분간 쉬는 시간을 가진 뒤 2교시 수업(35분)을 합니다. 2교시는 몇 시 몇 분에 끝날까요?',
        '9시 55분', ['9시 40분', '10시 05분', '9시 15분'],
        '전체 시간 = 35 + 15 + 35 = 85분 = 1시간 25분; 8시 30분 + 1시간 25분 = 9시 55분입니다!',
        { mode: 'word', trap: '세 구간 시간을 연달아 더해 시간으로 받아올림' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(서술형) 과학관 관람이 오전 8시 45분에 시작하여 오전 11시 20분에 끝났습니다. 관람은 모두 몇 시간 몇 분 동안 진행되었나요?',
        '2시간 35분', ['3시간 25분', '2시간 25분', '3시간 35분'],
        '8:45 → 10:45는 2시간; 10:45 → 11:20은 35분; 모두 2시간 35분입니다!',
        { mode: 'word', trap: '2시간을 넘기며 분의 받아내림 계산' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, '영어 약자 "a.m."과 "p.m."은 각각 하루 중 어느 시간대를 나타내나요?',
        'a.m.은 오전, p.m.은 오후를 나타냅니다',
        ['a.m.은 오후, p.m.은 오전을 나타냅니다', '둘 다 아침을 나타냅니다', 'a.m.은 저녁, p.m.은 낮을 나타냅니다'],
        '오전(자정 12시부터 정오 12시 전까지)은 a.m., 오후(정오 12시부터 자정 12시 전까지)는 p.m.을 씁니다.', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, '민수는 매일 아침 7시 30분에 아침밥을 먹고 학교 갈 준비를 합니다. 어떻게 나타내야 할까요?',
        '7:30 a.m. (오전 7시 30분)', ['7:30 p.m. (오후 7시 30분)', '19:30 a.m.', '오후 7시 30분'],
        '아침은 오전(a.m.)에 해당합니다.', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, '가족이 저녁 7시 정각에 저녁밥을 먹습니다. 12시간제로 어떻게 나타내야 할까요?',
        '7:00 p.m. (오후 7시 정각)', ['7:00 a.m. (오전 7시 정각)', '오전 7시 정각', '7:00 noon'],
        '낮 12시 이후부터 자정 전까지는 모두 오후(p.m.)이므로, 저녁 7시는 오후 7시(7:00 p.m.)로 나타냅니다.', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, '1일(하루)은 모두 몇 시간인가요? 시침은 시계 판을 몇 바퀴 도나요?',
        '24시간, 2바퀴', ['12시간, 1바퀴', '24시간, 1바퀴', '60시간, 2바퀴'],
        '오전 12시간 + 오후 12시간 = 24시간이며, 시침은 꼬박 2바퀴를 돕니다.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' 일은 모두 몇 시간인가요?',
        (d * 24) + ' 시간', [(d * 12) + ' 시간', (d * 60) + ' 시간', (d + 24) + ' 시간'],
        '1일 = 24시간이므로, ' + d + ' 일 = ' + d + ' × 24 = ' + (d * 24) + ' 시간입니다.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, '같은 날 안에서 다음 중 가장 "이른" 시각은 어느 것인가요?',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        '오전(a.m.)이 오후(p.m.)보다 이르므로 8:15 a.m.이 가장 이릅니다.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, '같은 날 안에서 다음 중 가장 "늦은" 시각은 어느 것인가요?',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        '밤 10:20 p.m.이 자정에 가장 가까우므로 가장 늦은 시각입니다.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, '방과 후 지민이가 숙제를 하려고 그림의 벽시계를 보았습니다. 이때 시각을 어떻게 나타내야 할까요?',
        '3:45 p.m. (오후 3시 45분)', ['3:45 a.m. (오전 3시 45분)', '4:45 p.m.', '3:09 p.m.'],
        '방과 후는 오후(p.m.)이고 시계 바늘이 3시 45분을 가리키므로 3:45 p.m.입니다.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, '도서관은 오전 ' + h + ' 시에 문을 엽니다. ' + add + ' 시간 후는 몇 시일까요?',
        '오전 ' + (h + add) + ' 시', ['오후 ' + (h + add) + ' 시', '오전 ' + (h + add + 1) + ' 시', '오전 ' + (h - add) + ' 시'],
        h + ' + ' + add + ' = ' + (h + add) + ' 이므로 아직 낮 12시가 지나지 않아 오전 ' + (h + add) + ' 시입니다.', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, '오후 ' + h + ' 시 정각에 수영 연습을 시작했습니다. ' + add + ' 시간 후는 몇 시일까요?',
        '오후 ' + (h + add) + ' 시 정각', ['오전 ' + (h + add) + ' 시 정각', '오후 ' + (h + add + 1) + ' 시 정각', '오후 ' + (h + 1) + ' 시 정각'],
        '오후 ' + (h + add) + ' 시 정각입니다.', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, '"반나절(반일)"은 몇 시간인가요?',
        '12시간', ['6시간', '24시간', '30시간'],
        '1일 = 24시간, 반일 = 24 ÷ 2 = 12시간입니다.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, '하루가 시작되는 순간은 몇 시인가요?',
        '자정 12시 (한밤중)', ['정오 12시 (낮)', '오전 6시 (해 뜰 때)', '오후 6시 (해 질 때)'],
        '하루는 자정 12시에 시작해서 다음 날 밤 자정 12시에 끝납니다 (총 24시간).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, '낮에 점심을 먹을 때 시계가 12시 30분을 가리키고 있다면 "오전(a.m.)"과 "오후(p.m.)" 중 무엇으로 써야 할까요?',
        '오후 12시 30분 (12:30 p.m.)', ['오전 12시 30분 (12:30 a.m.)', '오전도 아니고 오후도 아닙니다', '오후 1시 30분'],
        '정오 12시 정각을 지나면 오후가 됩니다! 낮 12시 30분은 12:30 p.m.(오후)으로 나타내고, 12:30 a.m.은 한밤중입니다!',
        { mode: 'mc', trap: '낮 12:30을 a.m.으로 잘못 표기함' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, '모두가 잠든 깊은 밤, 자정에서 15분이 지난 시각(12시 15분)은 "a.m."과 "p.m." 중 무엇으로 써야 할까요?',
        '12:15 a.m. (오전 12시 15분)', ['12:15 p.m. (오후 12시 15분)', '1:15 p.m.', '12:15 noon'],
        '자정 12시는 새로운 하루의 시작이므로, 자정 후 15분은 12:15 a.m.(오전 12시 15분)입니다!',
        { mode: 'mc', trap: '심야 12:15를 p.m.으로 잘못 표기함' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, '지금은 오전 ' + h + ' 시 정각입니다. ' + add + ' 시간 후는 몇 시일까요? (정오를 넘기는 것에 주의하세요!)',
        '오후 ' + end + ' 시 정각', ['오전 ' + end + ' 시 정각', '오후 ' + (h + add) + ' 시 정각', '오전 ' + (h + add) + ' 시 정각'],
        '오전 ' + h + ' 시부터 낮 12시까지 ' + (12 - h) + ' 시간이 지나고, 남은 ' + end + ' 시간은 오후로 넘어가므로 오후 ' + end + ' 시 정각!',
        { mode: 'mc', trap: '정오를 넘길 때 오전을 오후로 바꾸는 것을 잊음' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, '가게는 오전 ' + h1 + ' 시부터 오후 ' + h2 + ' 시까지 영업합니다. 모두 몇 시간 영업했나요?',
        diff + ' 시간', [Math.abs(h1 - h2) + ' 시간', (diff + 1) + ' 시간', (diff - 1) + ' 시간'],
        '오전 ' + h1 + ' 시부터 정오 12시까지 ' + (12 - h1) + ' 시간이고, 정오 12시부터 오후 ' + h2 + ' 시까지 ' + h2 + ' 시간이므로 모두 ' + diff + ' 시간입니다 (뺄셈 불가: ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: '정오를 넘기는 경과 시간은 두 수를 바로 빼서 구할 수 없음' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, '같은 날의 네 시각 "12:30 p.m., 9:00 a.m., 12:30 a.m., 3:00 p.m."을 【이른 시각부터 늦은 시각 순서로】 나열하세요 (모두 맞아야 정답):',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m.이 새벽이라 가장 이릅니다! 그다음은 9:00 a.m., 낮 12:30 p.m., 마지막으로 3:00 p.m.입니다.',
        { mode: 'mc', trap: '12:30 a.m.은 하루 중 가장 이른 시각임' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, '"오전 ' + h + ' 시 정각"부터 딱 12시간이 지나면 몇 시가 될까요?',
        '오후 ' + h + ' 시 정각', ['오전 ' + h + ' 시 정각', '다음 날 새벽 ' + h + ' 시 정각', '오후 12시 정각'],
        '12시간이 지나면 오전에서 같은 숫자의 오후로 바뀝니다: 오후 ' + h + ' 시 정각!',
        { mode: 'mc', trap: '12시간이 지나면 시각 숫자는 같고 오전·오후만 바뀜' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(서술형) 서연이는 밤 ' + bed + ' 시 정각(' + bed + ':00 p.m.)에 잠자리에 들어 다음 날 오전 ' + wake + ' 시 정각(' + wake + ':00 a.m.)에 일어났습니다. 모두 몇 시간 잤을까요?',
        hrs + ' 시간', [Math.abs(bed - wake) + ' 시간', (hrs + 2) + ' 시간', (hrs - 1) + ' 시간'],
        '밤 ' + bed + ' 시부터 자정 12시까지 ' + (12 - bed) + ' 시간이고, 자정부터 아침 ' + wake + ' 시까지 ' + wake + ' 시간이므로 모두 ' + hrs + ' 시간입니다!',
        { mode: 'word', trap: '자정을 넘기는 수면 시간은 구간을 나누어 더하기' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(서술형) 전시관은 오전 10시 30분부터 오후 2시 정각까지 엽니다. 모두 몇 시간 몇 분 동안 열려 있나요?',
        '3시간 30분', ['4시간 30분', '8시간 30분', '2시간 30분'],
        '오전 10:30 → 정오 12:00 = 1시간 30분, 여기에 정오 12:00 → 오후 2:00 = 2시간을 더하면 모두 3시간 30분입니다!',
        { mode: 'word', trap: '정오를 걸치는 반시간 포함 총 영업시간' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, '다음 중 홍콩에서 통용되는 법정 \'지폐\' 액면가는 어느 것입니까?',
        '50달러', ['5달러', '2달러', '30달러'],
        '홍콩 지폐의 액면가는 10, 20, 50, 100, 500, 1000달러입니다. 5달러와 2달러는 동전이며, 30달러 지폐는 없습니다.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1장의 ' + pack[0] + ' 달러 지폐는 정확히 몇 장의 ' + pack[1] + ' 달러 지폐로 바꿀 수 있습니까?',
        pack[2] + ' 장', [(pack[2] * 2) + ' 장', (pack[2] + 1) + ' 장', (pack[2] - 1 || 10) + ' 장'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' 장 가지고 있습니다.', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, '세뱃돈 봉투 안에 ' + n100 + ' 장의 100달러, ' + n50 + ' 장의 50달러와 ' + n20 + ' 장의 20달러 지폐가 있습니다. 모두 몇 달러입니까?',
        tot + ' 원', [(tot + 20) + ' 원', (tot - 50) + ' 원', (n100 + n50 + n20) + ' 원'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, '장난감 선반의 가격표에 "$' + d + '.' + c + ' 0"이라고 적혀 있습니다. 몇 달러 몇 센트입니까?',
        d + ' 달러 ' + c + ' 각', [d + ' 달러 ' + (c * 10) + ' 각', c + ' 달러 ' + d + ' 각', (d + c) + ' 원'],
        '소수점 앞은 달러(' + d + ' 달러), 소수점 아래 첫째 자리는 10센트 단위(' + c + ' 0센트)입니다.', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, '색연필 한 상자의 가격은 "' + d + ' 달러 ' + c + ' 0센트"입니다. 가격표에는 어떻게 적어야 합니까?',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' 달러 ' + c + ' 0센트를 가격표로 쓰면 $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, '필통 1개의 가격이 ' + price + ' 달러일 때, 100달러 지폐 1장을 내면 거스름돈은 몇 달러입니까?',
        change + ' 원', [(change + 10) + ' 원', (change - 10) + ' 원', price + ' 원'],
        '100 − ' + price + ' = ' + change + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, '책 한 권은 ' + p1 + ' 달러이고, 퍼즐 한 상자는 ' + p2 + ' 달러입니다. 이 두 물건을 함께 사려면 모두 몇 달러를 내야 합니까?',
        tot + ' 원', [Math.abs(p1 - p2) + ' 원', (tot - 10) + ' 원', (tot + 10) + ' 원'],
        p1 + ' + ' + p2 + ' = ' + tot + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, '지민이가 $' + price.toFixed(2) + ' 짜리 초밥 한 상자를 사고 50달러 지폐 1장을 냈습니다. 거스름돈은 몇 달러입니까?',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        '50달러에서 먼저 ' + d + ' 달러를 빼면 ' + (50 - d) + ' 달러가 남고, 여기에서 50센트를 더 빼면 $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, '지갑 안에 50달러 지폐 1장, ' + n10 + ' 개의 10달러 동전과 ' + n5 + ' 개의 5달러 동전이 있습니다. 모두 몇 달러입니까?',
        tot + ' 원', [(tot + 5) + ' 원', (tot - 10) + ' 원', (50 + n10 + n5) + ' 원'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, '현재 홍콩에서 통용되는 지폐 중 액면가가 【가장 큰】 것은 어느 것입니까?',
        '1 000달러', ['500달러', '100달러', '2 000달러'],
        '홍콩에서 액면가가 가장 큰 지폐는 1 000달러(현지 속칭 \'금소\')입니다.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, '빵은 $' + d1 + '.30, 우유는 $' + d2 + '.50입니다. 모두 몇 달러입니까?',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        '달러끼리 더하면 ' + (d1 + d2) + ' 달러이고, 30센트와 50센트를 더하면 80센트이므로 모두 $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, '다음 중 가격이 가장 \'싼\' 물건은 어느 것입니까?',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        '먼저 달러 자리(19 ＜ 20)를 비교하고, 다음으로 10센트 자리(80센트 ＜ 90센트)를 비교하므로 $19.80이 가장 쌉니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, '두 가격표 "$' + d + '.50"과 "$' + d + '.05"를 비교할 때, 다음 중 \'옳은\' 설명은 어느 것입니까?',
        '$' + d + '.50은 ' + d + ' 달러 50센트로 $' + d + '.05(' + d + ' 달러 5센트)보다 비쌉니다',
        ['두 가격표의 가격은 똑같이 ' + d + ' 달러 50센트입니다', '$' + d + '.05가 더 비쌉니다', '$' + d + '.50은 ' + d + ' 달러 5센트'],
        '소수점 아래 첫째 자리는 10센트(50센트), 둘째 자리는 1센트(05센트)이므로 두 가격의 차이는 45센트입니다!',
        { mode: 'mc', trap: '.50(50센트)과 .05(5센트) 혼동' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, '장난감 가격이 $' + price.toFixed(2) + ' 일 때, 50달러 지폐 1장을 내면 거스름돈은 몇 달러입니까? (1달러를 100센트로 받아내림하는 것에 주의하세요!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (실수로 $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: '자연수 달러에서 달러·센트를 뺄 때 달러에서 1 받아내림을 잊음' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, '현우가 가진 돈은 모두 \'20달러\' 지폐뿐입니다. 가격이 ' + price + ' 달러인 장난감을 사려면 20달러 지폐를 최소 몇 장 내야 합니까?',
        notes + ' 장', [(notes - 1) + ' 장', (notes + 1) + ' 장', price + ' 장'],
        (notes - 1) + ' 장은 ' + ((notes - 1) * 20) + ' 달러뿐이어서 부족하므로 최소 ' + notes + ' 장(모두 ' + (notes * 20) + ' 달러)을 내야 합니다!',
        { mode: 'fill', trap: '지폐 지불 장수 올림 계산' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, '책가방 한 개의 가격이 ' + p + ' 달러일 때, 어머니께서 【50달러 지폐 2장】을 내셨습니다. 거스름돈은 몇 달러입니까?',
        change + ' 원', [(p - 50) + ' 원', (change + 10) + ' 원', (50 + change) + ' 원'],
        '50달러 2장 = 100달러이므로 거스름돈은 100 − ' + p + ' = ' + change + ' 원입니다.',
        { mode: 'fill', trap: '여러 장의 지폐는 먼저 총 지불 금액 계산하기' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, '주스는 $' + d1 + '.50이고, 케이크는 $' + d2 + '.50입니다. 이 두 가지를 함께 사려면 모두 몇 달러를 내야 합니까?',
        tot + ' 원', [(d1 + d2) + ' 원', '$' + (d1 + d2) + '.50', (tot + 1) + ' 원'],
        '50센트 + 50센트 = 1달러이므로 ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' 달러입니다!',
        { mode: 'fill', trap: '50센트 두 개를 1달러로 받아올림하기' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, '도윤이는 50달러 지폐 1장만 가지고 있습니다. 도윤이가 ' + p1 + ' 달러짜리 동화책 한 권과 ' + p2 + ' 달러짜리 블록 한 상자를 사고 싶어 합니다. 가지고 있는 돈이 충분합니까? 부족하다면 몇 달러가 더 필요합니까?',
        '부족하며, 더 필요한 돈은 ' + need + ' 원', ['충분하며, 남는 돈은 ' + need + ' 원', '부족하며, 22달러가 더 필요합니다', '딱 맞습니다'],
        '전체 가격 = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' 달러 ＞ 50달러이므로, 더 필요한 돈은 ' + (p1 + p2) + ' − 50 = ' + need + ' 원입니다.',
        { mode: 'mc', trap: '가진 돈이 충분한지 판단하고 차액 구하기' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(서술형 문제) 색점토 한 상자가 ' + p + ' 달러입니다. 아주머니께서 3상자를 사고 100달러 지폐 1장을 내셨다면 거스름돈은 몇 달러입니까?',
        change + ' 원', [tot + ' 원', (100 - p) + ' 원', (change + 10) + ' 원'],
        '3상자의 총 가격 = ' + p + ' × 3 = ' + tot + ' 달러, 거스름돈 = 100 − ' + tot + ' = ' + change + ' 원입니다.',
        { mode: 'word', trap: '먼저 총 가격을 곱한 뒤 100달러에서 거스름돈 구하기' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(사고력 문제) 현재 홍콩에서 통용되는 지폐(10달러, 20달러, 50달러, 100달러)로 정확히 \'80달러\'를 만들려고 합니다. 【최소】 몇 장의 지폐가 필요하며, 각각 어떤 지폐입니까?',
        '3장(50달러, 20달러, 10달러 각 1장)',
        ['4장(20달러 4장)', '2장(50달러와 30달러)', '8장(10달러 8장)'],
        '30달러 지폐는 없습니다! 최소 50달러 1장 + 20달러 1장 + 10달러 1장 = 지폐 3장이 필요합니다.',
        { mode: 'mc', trap: '최소 지폐 장수로 금액 맞추기(30달러 지폐 없음)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, '그림의 양팔저울을 보고 사과와 배 중 어느 것이 \'더 무거운지\' 고르세요.',
        leftHeavy ? '사과가 더 무겁습니다' : '배가 더 무겁습니다',
        [leftHeavy ? '배가 더 무겁습니다' : '사과가 더 무겁습니다', '둘의 무게가 같습니다', '비교할 수 없습니다'],
        '양팔저울에서 \'아래로 내려간\' 쪽이 더 무겁고 올라간 쪽이 더 가벼우므로 ' + (leftHeavy ? '사과' : '배') + ' 가 더 무겁습니다.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('사과', '배', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, '그림의 저울(큰 눈금 한 칸은 100 g)을 보고, 이 과자 봉지의 무게는 몇 그램(g)입니까?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        '바늘이 정확히 ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, '1킬로그램(kg)은 몇 그램(g)과 같습니까?',
        '1 000그램', ['100그램', '10그램', '500그램'],
        '1킬로그램 = 1 000그램입니다.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' 킬로그램은 몇 그램입니까?',
        (kg * 1000) + ' 그램', [(kg * 100) + ' 그램', (kg * 10) + ' 그램', (kg + 1000) + ' 그램'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' 그램입니다.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['감자칩 한 봉지(약 60 단위)', '그램(g)', '킬로그램(kg)', '센티미터(cm)', '미터(m)'],
        ['큰 수박 한 통(약 4 단위)', '킬로그램(kg)', '그램(g)', '센티미터(cm)', '시간'],
        ['동전 한 개(약 5 단위)', '그램(g)', '킬로그램(kg)', '미터(m)', '리터(L)'],
        ['초등학생 한 명의 몸무게(약 25 단위)', '킬로그램(kg)', '그램(g)', '센티미터(cm)', '밀리리터(mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '"에서 괄호 안에 알맞은 무게 단위는 무엇입니까?',
        pack[1], [pack[2], pack[3], pack[4]],
        '가벼운 물건은 그램(g)을, 무거운 물건이나 몸무게는 킬로그램(kg)을 사용합니다.', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, '그림을 보세요. 양팔저울이 수평을 이루며 균형을 잡고 있습니다. 왼쪽 접시에는 오렌지 1개가, 오른쪽 접시에는 200 g 추가 놓여 있습니다. 이 오렌지의 무게는 몇 그램입니까?',
        '200그램', ['100그램', '400그램', '0그램'],
        '양팔저울이 수평을 이룬다는 것은 양쪽의 무게가 같다는 뜻이므로 오렌지의 무게는 200그램입니다.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('오렌지 1개', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, '\'반 킬로그램\'은 몇 그램과 같습니까?',
        '500그램', ['50그램', '5그램', '250그램'],
        '1 000그램의 절반은 500그램입니다.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, '과자 한 봉지의 무게는 ' + a + ' 그램이고, 땅콩 한 봉지의 무게는 ' + b + ' 그램입니다. 두 봉지의 무게는 모두 몇 그램입니까?',
        tot + ' 그램', [Math.abs(a - b) + ' 그램', (tot + 100) + ' 그램', (tot - 100) + ' 그램'],
        a + ' + ' + b + ' = ' + tot + ' 그램입니다.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, '버터 한 상자의 무게는 ' + g + ' 그램입니다. 버터 몇 상자가 모이면 정확히 1킬로그램이 됩니까?',
        cnt + ' 상자', [(cnt * 2) + ' 상자', (cnt + 1) + ' 상자', '10상자'],
        '1킬로그램 = 1 000그램이므로 ' + cnt + ' × ' + g + ' = 1 000그램입니다.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, '1킬로그램짜리 설탕 한 봉지에서 케이크를 만드는 데 ' + use + ' 그램을 사용했습니다. 남은 설탕은 몇 그램입니까?',
        rem + ' 그램', [(use - 100) + ' 그램', (rem + 100) + ' 그램', (1000 + use) + ' 그램'],
        '1 000 − ' + use + ' = ' + rem + ' 그램입니다.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, '책가방 속 동화책의 무게는 ' + a + ' 그램이고, 공책의 무게는 ' + b + ' 그램입니다. 동화책은 공책보다 몇 그램 더 무겁습니까?',
        diff + ' 그램', [(a + b) + ' 그램', (diff + 100) + ' 그램', (diff - 10) + ' 그램'],
        a + ' − ' + b + ' = ' + diff + ' 그램입니다.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, '\'1킬로그램\'과 \'950그램\'을 비교할 때, 어느 것이 더 무겁습니까? 몇 그램 더 무겁습니까?',
        '1 kg이 50 g 더 무겁습니다', ['950 g이 949 g 더 무겁습니다', '둘의 무게가 같습니다', '1 kg이 150 g 더 무겁습니다'],
        '1 kg = 1000 g > 950 g이므로 1000 - 950 = 50 g 더 무겁습니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, '그림의 저울을 보세요(큰 눈금 1칸은 100 g, 작은 눈금 1칸은 50 g을 나타냅니다). 바늘이 두 큰 눈금의 한가운데에 멈춰 있을 때, 이 바나나 한 송이의 무게는 몇 g인가요?',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        '작은 눈금 1칸은 50 g을 나타내며, 바늘이 가리키는 눈금은 ' + g + ' g입니다(5 g이 아니니 주의하세요!).',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: '저울의 반 칸 눈금 읽기(100 g의 절반은 50 g)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, '\'솜 1 kg\'과 \'쇠 1000 g\'을 양팔저울의 양쪽 접시에 각각 올려놓으면 저울은 어떻게 될까요?',
        '수평을 이룹니다(두 물체의 무게가 같습니다)', ['쇠 쪽으로 기울어집니다', '솜 쪽으로 기울어집니다', '솜이 위로 날아갑니다'],
        '1 kg = 1000 g이므로 두 물체의 무게는 완전히 같으며, 부피나 재질과는 관계가 없습니다!',
        { mode: 'mc', trap: '재질이나 부피로 무게를 잘못 판단함' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, '양팔저울로 과일의 무게를 재었습니다. 사과는 오렌지보다 무겁고, 배는 사과보다 무겁습니다. [가장 가벼운] 과일은 무엇인가요? (가장 가벼운 것을 묻고 있으니 주의하세요!)',
        '오렌지', ['사과', '배', '비교할 수 없습니다'],
        '무거운 순서대로 나열하면 배 > 사과 > 오렌지이므로 \'오렌지\'가 가장 가볍습니다(가장 무거운 배를 답하지 않도록 주의하세요!).',
        { mode: 'mc', trap: '세 물건의 무게 비교에서 가장 가벼운 것 묻기' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, '그림의 양팔저울이 수평을 이루고 있습니다. 파인애플 1개의 무게는 똑같은 레몬 3개의 무게와 같습니다. 레몬 1개의 무게가 ' + sm + ' g이라면, 파인애플 1개의 무게는 몇 g인가요?',
        big + ' 그램', [sm + ' 그램', (sm * 2) + ' 그램', (sm + 3) + ' 그램'],
        sm + ' × 3 = ' + big + ' 그램입니다.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('파인애플 1개', '레몬 3개', 0), trap: '양팔저울의 같은 무게 바꾸기' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, '포도가 담긴 그릇을 저울에 함께 올려놓았더니 전체 무게가 ' + tot + ' g이었습니다. 빈 그릇의 무게가 ' + bowl + ' g일 때, 이 그릇에 담긴 포도만의 무게는 몇 g인가요?',
        net + ' 그램', [(tot + bowl) + ' 그램', tot + ' 그램', (net - bowl) + ' 그램'],
        '포도만의 무게 = ' + tot + ' − ' + bowl + ' = ' + net + ' 그램입니다.',
        { mode: 'fill', trap: '그릇째 잰 무게에서 빈 그릇 무게를 빼지 않음' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, '가 주머니의 과일 무게는 ' + a + ' g으로, 나 주머니보다 ' + diff + ' g 더 \'무겁습니다\'. 나 주머니의 과일 무게는 몇 g인가요?',
        b + ' 그램', [(a + diff) + ' 그램', (b + 100) + ' 그램', (a - 100) + ' 그램'],
        '가가 더 무겁다는 것은 나가 더 가볍다는 뜻이므로 뺄셈을 합니다: ' + a + ' − ' + diff + ' = ' + b + ' 그램입니다.',
        { mode: 'fill', trap: '역방향 비교(\'더 무겁다\'를 보고 빼기)' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(식 세우기 문제) 무게가 똑같은 오렌지 ' + n + ' 개를 저울에 함께 올려놓았더니 전체 무게가 ' + tot + ' g이었습니다. 오렌지 1개의 무게는 몇 g인가요?',
        each + ' 그램', [(tot * n) + ' 그램', (tot - n) + ' 그램', (each + 50) + ' 그램'],
        '오렌지 1개의 무게 = ' + tot + ' ÷ ' + n + ' = ' + each + ' 그램입니다.',
        { mode: 'word', trap: '전체 무게를 똑같이 나누어 1개의 무게 구하기' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(생각 키우기) 양팔저울을 보면 멜론 1개는 배 2개와 무게가 같고, 배 1개는 복숭아 3개와 무게가 같습니다. 멜론 1개는 복숭아 몇 개와 무게가 같을까요?',
        '6개', ['5개', '3번', '4개'],
        '배 2개 = 2 × 3 = 복숭아 6개이므로, 멜론 1개는 복숭아 6개와 무게가 같습니다(2 + 3 = 5로 계산하지 않도록 주의하세요!).',
        { mode: 'mc', trap: '이중 양팔저울 문제에서는 덧셈이 아니라 곱셈을 사용해야 함' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, '그림을 보세요. 이것은 무슨 각인가요?',
        '직각', ['예각', '둔각', '평각'],
        '두 변이 서로 수직으로 만나므로(삼각자의 직각 부분과 완전히 겹침) 직각입니다.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, '그림을 보세요. 이 각은 직각보다 작습니다. 이 각을 무엇이라고 하나요?',
        '예각', ['직각', '둔각', '곡선'],
        '벌어진 정도가 직각보다 작은 각을 \'예각\'이라고 합니다.',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, '그림을 보세요. 이 각은 직각보다 큽니다. 이 각을 무엇이라고 하나요?',
        '둔각', ['예각', '직각', '평각'],
        '벌어진 정도가 직각보다 크고(일직선보다는 작은) 각을 \'둔각\'이라고 합니다.',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, '하나의 \'각\'은 무엇으로 이루어져 있나요?',
        '꼭짓점 1개와 곧은 변 2개', ['꼭짓점 2개와 곧은 변 1개', '꼭짓점 1개와 굽은 선 2개', '꼭짓점 3개와 곧은 변 3개'],
        '모든 각에는 뾰족한 꼭짓점 1개와 꼭짓점에서 뻗어 나온 곧은 변 2개가 있습니다.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, '\'둔각, 예각, 직각\'을 [작은 것부터 큰 순서]대로 나열하세요(모두 맞아야 정답입니다):',
        '예각 < 직각 < 둔각', ['직각 < 예각 < 둔각', '둔각 < 직각 < 예각', '예각 < 둔각 < 직각'],
        '예각은 직각보다 작고 둔각은 직각보다 크므로 예각 < 직각 < 둔각입니다.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, '그림의 시계를 보세요(' + h + ' 시 정각). 시침과 분침이 이루는 작은 쪽의 각은 어떤 각인가요?',
        '직각', ['예각', '둔각', '각이 아님'],
        '3시 정각과 9시 정각에는 시침과 분침이 정확히 수직을 이루어 직각이 됩니다!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, '그림의 시계를 보세요(' + h + ' 시 정각). 시침과 분침 사이의 작은 쪽 각은 어떤 각인가요?',
        '예각', ['직각', '둔각', '원'],
        '벌어진 정도가 3시 정각의 직각보다 작으므로 예각입니다.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, '그림의 시계를 보세요(' + h + ' 시 정각). 시침과 분침 사이의 작은 쪽 각은 어떤 각인가요?',
        '둔각', ['예각', '직각', '각이 없음'],
        '벌어진 정도가 3시 정각의 직각보다 크므로 둔각입니다.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, '직사각형 모양의 수학 교과서 표지에는 직각이 모두 몇 개 있나요?',
        '4개', ['2개', '3번', '1개'],
        '직사각형은 네 각이 모두 직각입니다.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, '필통 안에 들어 있는 직각삼각자의 세 각은 각각 어떤 각인가요?',
        '직각 1개와 예각 2개', ['3개 모두 직각', '직각 1개, 예각 1개, 둔각 1개', '직각 2개와 예각 1개'],
        '직각삼각자에는 반드시 직각 1개와 예각 2개가 있습니다.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, '각도기가 없을 때, 어떤 각이 \'직각\'인지 가장 정확하게 확인하는 방법은 무엇인가요?',
        '삼각자의 직각(또는 종이의 네모난 모서리)을 대어 포개어 보기',
        ['자로 두 변의 길이 재기', '눈으로만 대충 짐작하기', '각의 무게 재기'],
        '삼각자의 직각 꼭짓점과 두 변을 맞추어 대어 보았을 때 완전히 겹치면 직각입니다.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, '가위의 두 날을 점점 크게 벌릴수록 두 날 사이에 생기는 각은 어떻게 변할까요?',
        '점점 커집니다', ['점점 작아집니다', '전혀 변하지 않습니다', '굽은 선으로 변합니다'],
        '각의 크기는 두 변이 \'벌어진 정도\'에 따라 정해지므로, 많이 벌어질수록 각이 커집니다!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, '예각의 두 곧은 변을 자를 이용해 각각 5 cm씩 더 길게 그으면, 이 각의 크기는 어떻게 변할까요?',
        '전혀 변하지 않습니다', ['커졌습니다', '작아졌습니다', '직각이 되었습니다'],
        '각의 크기는 \'두 변이 벌어진 정도\'와만 관계가 있으며, 변을 얼마나 길게 또는 짧게 그렸는지와는 전혀 관계가 없습니다!',
        { mode: 'mc', trap: '변이 길수록 각이 커진다고 잘못 생각함' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, '민수가 \'5배 돋보기\'로 책에 있는 직각을 보았습니다. 돋보기로 본 각은 어떤 각인가요?',
        '여전히 직각입니다', ['둔각으로 변합니다', '직각 5개로 변합니다', '예각으로 변합니다'],
        '돋보기는 선을 더 굵고 길게 보이게 할 뿐, 두 변이 벌어진 각도는 바꾸지 않으므로 여전히 직각입니다!',
        { mode: 'mc', trap: '돋보기로 보면 각이 커진다고 잘못 생각함' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, '\'교실 큰 칠판의 직각\'과 \'손에 든 작은 삼각자의 직각\' 중 어느 각이 더 큰가요?',
        '두 직각의 크기는 같습니다', ['큰 칠판의 직각이 더 큽니다', '작은 삼각자의 직각이 더 큽니다', '비교할 수 없습니다'],
        '세상의 모든 직각은 벌어진 정도가 완전히 같아서 크기가 모두 똑같습니다!',
        { mode: 'mc', trap: '모든 직각의 크기는 같음' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, '둔각삼각형의 세 각 중에서 둔각은 최대 몇 개까지 있을 수 있고, 나머지 각은 어떤 각인가요?',
        '둔각은 1개뿐이고, 나머지 2개는 모두 예각입니다', ['둔각이 2개 있을 수 있습니다', '둔각 1개, 직각 1개, 예각 1개가 있습니다', '3개 모두 둔각입니다'],
        '삼각형에는 둔각(또는 직각)이 최대 1개만 있을 수 있으며, 나머지 2개는 반드시 예각입니다!',
        { mode: 'mc', trap: '삼각형에는 둔각이 최대 1개만 있음' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, '그림의 시계가 \'3시 30분\'을 가리킬 때, 시침과 분침이 이루는 각은 직각, 예각, 둔각 중 무엇인가요? (시침이 3을 지나갔으니 주의하세요!)',
        '예각', ['직각', '둔각', '평각'],
        '3시 30분일 때 시침은 이미 3과 4의 한가운데로 갔으므로, 6을 가리키는 분침과의 사이가 큰 눈금 2.5칸(직각인 3칸보다 작음)뿐이어서 예각입니다!',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: '3시 30분을 직각으로 착각함(실제로는 예각)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, '다음 중 수학에서 말하는 각이 \'없는\' 도형은 어느 것인가요?',
        '원', ['정사각형', '삼각형', '직사각형'],
        '각의 두 변은 반드시 \'곧은 선\'이어야 하는데, 원에는 굽은 선만 있고 곧은 변이 없으므로 각이 없습니다.',
        { mode: 'mc', trap: '각의 변은 반드시 곧은 변이어야 함' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(생각 키우기) 한 꼭짓점 O에서 서로 다른 방향으로 곧은 선 3개를 그었습니다(살이 3개인 부채 모양). 그림에서 찾을 수 있는 각은 모두 몇 개인가요? (합쳐진 큰 각도 꼭 함께 세어야 합니다!)',
        '3번', ['2개', '1개', '6개'],
        '왼쪽 작은 각 1개 + 오른쪽 작은 각 1개 + 둘이 합쳐진 큰 각 1개 = 2 + 1 = 3개입니다!',
        { mode: 'mc', trap: '각을 셀 때 합쳐진 큰 각을 빠뜨림' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(생각 키우기) 직사각형 모양의 색종이에서 한 모서리를 곧게 잘라 냈습니다(자른 선은 다른 꼭짓점을 지나지 않습니다). 남은 오각형 모양의 종이에는 \'직각\'이 몇 개 남아 있나요?',
        '직각 3개(둔각 2개가 새로 생김)', ['직각 4개', '직각 2개', '직각 5개'],
        '원래 있던 직각 4개 중 1개가 잘려 나가 3개의 직각이 남고, 새로 잘린 부분에는 둔각 2개가 생깁니다!',
        { mode: 'mc', trap: '직사각형의 한 모서리를 자르면 직각 3개가 남음' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, '그림을 보세요. 직각으로 만나는 이 두 직선을 무엇이라고 하나요?',
        '수선(서로 수직인 직선)', ['평행선', '곡선', '사선'],
        '두 직선이 만나서 직각을 이루면 두 직선은 서로 수직이며 수선이라고 합니다.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, '그림에서 만나는 두 직선은 서로 수직인가요?',
        '아닙니다. 만나서 이루는 각이 직각이 아니기 때문입니다', ['맞습니다. 만나기만 하면 항상 수직입니다', '맞습니다. 둘 다 직선이기 때문입니다', '알 수 없다'],
        '만나서 직각이 아니라 예각과 둔각을 이루므로 서로 수직이 아닙니다!',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['수학 교과서의 이웃한 두 곧은 변', '칠판의 이웃한 가로 변과 세로 변', '십자가의 가로 막대와 세로 막대가 만나는 부분', '정사각형 바닥 타일의 이웃한 두 변']);
      return H.mkQ(1, '다음 중 \'서로 수직인 선\'을 가장 잘 나타내는 것은 무엇인가요?',
        good, ['곧은 기찻길의 나란한 두 철로', '영어 알파벳 \'V\'의 두 변', '비스듬히 놓인 미끄럼틀의 양쪽 손잡이'],
        good + ' 서로 만나 직각을 이루므로 한 쌍의 수직선입니다.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, '직사각형 하나에는 서로 수직인 이웃한 변이 모두 몇 쌍(즉, 직각이 모두 몇 개) 있나요?',
        '4쌍', ['2쌍', '1쌍', '8쌍'],
        '직사각형에는 직각이 4개 있고, 직각마다 서로 수직인 이웃한 변 1쌍에 해당하므로 모두 4쌍입니다.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, '표준 인쇄체 영어 대문자 중에서 "서로 수직인 선분"을 포함하는 알파벳은 어느 것인가요?',
        good, ['V', 'W', 'Z'],
        '알파벳 ' + good + ' 의 가로획과 세로획은 서로 수직으로 만나 직각을 이룹니다. V, W, Z는 모두 비스듬히 만나 예각을 이룹니다.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['십', '工', '土', '王', '田']);
      return H.mkQ(1, '다음 한자(정자 인쇄체 기준) 중에서 서로 수직인 획을 포함하는 것은 어느 것인가요?',
        good, ['명', '八', '入'],
        '"' + good + '"의 가로획과 세로획은 만나 직각을 이루며 서로 수직입니다.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, '한 점을 지나 주어진 직선에 정확한 수선(수직선)을 그으려면 어떤 도구를 사용하는 것이 가장 알맞을까요?',
        '직각삼각자', ['컴퍼스', '지우개', '실(끈)'],
        '삼각자의 직각을 낀 두 변 중 한 변을 주어진 직선에 딱 맞춘 뒤, 다른 직각 변을 따라 선을 그으면 수직선을 그릴 수 있습니다.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, '수학 도형에서 두 수직선이 만나는 곳에 서로 수직임을 나타내기 위해 보통 어떤 기호를 그리나요?',
        '작은 정사각형 모양의 기호(직각 표시)', ['동그라미 기호', '물결선', '별표 기호'],
        '만나는 각에 작은 정사각형 모양의 직각 표시를 그리면 두 선이 직각을 이루어 서로 수직임을 나타냅니다.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, '두 직선이 "十"자 모양처럼 서로 수직으로 만나 교차할 때, 교차점 주변에는 모두 몇 개의 직각이 생기나요?',
        '4개', ['1개', '2개', '3번'],
        '십자(+) 모양으로 교차할 때 네 각이 모두 직각이므로 총 4개입니다!', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, '영어 알파벳 "T"의 가로획과 세로획은 서로 수직입니다. 만나는 곳에는 모두 몇 개의 직각이 있나요?',
        '2개', ['1개', '4개', '0개'],
        '"T" 자가 만나는 곳의 왼쪽과 오른쪽에 각각 직각이 1개씩 있으므로 모두 2개의 직각이 있습니다.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, '영어 알파벳 "L"의 세로획과 아래 가로획은 서로 수직입니다. 모서리에는 직각이 모두 몇 개 있나요?',
        '1개', ['2개', '4개', '0개'],
        '"L" 자는 안쪽에만 직각이 1개 있습니다.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, '"정삼각형"의 세 변 중에서 서로 수직인 변이 있나요?',
        '없습니다(세 각이 모두 예각이기 때문입니다)', ['1쌍 있습니다', '2쌍 있습니다', '3쌍 있습니다'],
        '정삼각형에는 직각이 없으므로 서로 수직인 변이 하나도 없습니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, '그림을 보세요. 비스듬히 놓인 이 두 직선이 만나 직각을 이루고 있습니다. 이 두 직선은 서로 "수직"인가요?',
        '네, 가로와 세로 방향이 아니더라도 만나서 직각을 이루면 수직선입니다',
        ['아니요, 수직선은 반드시 하나는 수평이고 다른 하나는 수직으로 서 있어야 합니다', '아니요, 선이 비스듬하기 때문입니다', '예각선이라고만 할 수 있습니다'],
        '"서로 수직"이란 두 선이 이루는 각이 직각(90°)임을 뜻하므로, 도형 전체가 돌아가서 비스듬히 놓여 있어도 여전히 서로 수직입니다!',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: '비스듬히 놓인 수직선을 수직이 아니라고 잘못 판단함' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, '정사각형이 두 대각선에 의해 네 부분으로 나뉘었습니다. 정사각형의 "두 대각선" 사이는 어떤 관계인가요?',
        '서로 수직입니다(만나서 4개의 직각을 이룸)', ['서로 평행합니다', '만나지 않습니다', '만나서 둔각을 이룹니다'],
        '정사각형의 두 대각선은 중심에서 서로 수직으로 만납니다!',
        { mode: 'mc', trap: '정사각형의 두 대각선은 서로 수직임' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, '지민이가 수영장 가장자리 바깥쪽 3 m 지점에 서 있습니다. 똑바른 수영장 가장자리까지 "가장 짧은 거리"로 걸어가려면 어느 길로 가야 할까요?',
        '수영장 가장자리에 수직인 직선을 따라 걸어간다', ['왼쪽으로 비스듬히 걸어간다', '오른쪽으로 비스듬히 걸어간다', '구부러진 길로 걸어간다'],
        '한 점에서 직선까지 그은 모든 선분 중에서 "수직인 선분(수선)이 가장 짧습니다"!',
        { mode: 'mc', trap: '한 점에서 직선까지의 선분 중 수직인 선분이 가장 짧음' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, '정자 인쇄체 대문자 "H"에서 가운데 가로획이 왼쪽과 오른쪽 두 세로획과 각각 수직일 때, 모두 몇 개의 직각이 생기나요?',
        '4개', ['2개', '1개', '8개'],
        '왼쪽 교차점의 위아래에 직각이 1개씩(2개), 오른쪽 교차점의 위아래에 직각이 1개씩(2개) 있으므로 모두 4개의 직각이 생깁니다!',
        { mode: 'fill', trap: '알파벳 H의 직각 개수를 셀 때 위아래 양쪽을 빠뜨리기 쉬움' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, '직선 밖에 있는 점 P를 지나 이 직선에 수직인 선(수선)을 그을 때, 최대 몇 개까지 그을 수 있나요?',
        '1개만 그을 수 있습니다', ['2개 그을 수 있습니다', '무수히 많이 그을 수 있습니다', '1개도 그을 수 없습니다'],
        '직선 밖의 한 점을 지나 주어진 직선에 수직인 직선은 오직 1개뿐입니다!',
        { mode: 'mc', trap: '직선 밖의 한 점을 지나는 수선은 오직 1개뿐임' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, '직선 A와 직선 B가 만나 직각을 이룹니다. 다음 중 가장 올바른 설명은 어느 것인가요?',
        '직선 A는 직선 B에 수직이고, 직선 B도 직선 A에 수직입니다(둘은 서로 수직입니다)',
        ['직선 A만 수직선이고 직선 B는 아닙니다', '가로로 된 선만 수직선이라고 합니다', '두 직선은 서로 평행합니다'],
        '수직은 두 직선 사이의 "서로"에 대한 관계이므로, 어느 한 직선만 따로 수직선이라고 할 수 없습니다.',
        { mode: 'mc', trap: '수직 관계는 서로 마주 대칭되는 성질을 가짐' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(생각 문제) 자를 이용해 작은 정사각형 4개로 이루어진 "田" 모양을 그렸습니다. 작은 정사각형 4개에는 모두 몇 개의 90° 직각이 들어 있을까요? (작은 정사각형 1개에는 각이 4개 있습니다)',
        '16개', ['4개', '8개', '12개'],
        '각 작은 정사각형 안쪽에 직각이 4개씩 있으므로 4 × 4 = 16개의 직각이 있습니다!',
        { mode: 'fill', trap: '"田" 모양 칸의 안쪽 직각 4 × 4 = 16개' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(생각 문제) 종이 위에 먼저 서로 수직인 두 선분 AB와 BC(점 B에서 만남)를 그린 다음, 점 A와 점 C를 직선으로 이으면 어떤 도형이 만들어질까요?',
        '직각삼각형', ['정사각형', '직사각형', '정삼각형'],
        '세 곧은 변으로 둘러싸인 삼각형이고 각 B가 직각이므로 반드시 직각삼각형이 됩니다!',
        { mode: 'mc', trap: '수직인 두 선분의 끝점을 이으면 반드시 직각삼각형이 됨' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, '"정사각형"에 대한 다음 설명 중 완전히 옳은 것은 어느 것인가요?',
        '네 변의 길이가 모두 같고, 네 각이 모두 직각입니다',
        ['마주 보는 두 쌍의 변만 각각 같고, 네 각이 모두 직각입니다', '네 변의 길이는 같지만 직각이 없습니다', '세 각만 직각입니다'],
        '정사각형은 "네 변의 길이가 모두 같다 + 네 각이 모두 직각이다"를 동시에 만족합니다.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, '"직사각형"에 대한 다음 설명 중 "옳은" 것은 어느 것인가요?',
        '마주 보는 변의 길이가 같고, 네 각이 모두 직각입니다',
        ['네 변의 길이가 반드시 모두 같습니다', '두 각만 직각입니다', '서로 평행한 변이 없습니다'],
        '직사각형은 마주 보는 두 쌍의 변의 길이가 각각 같고, 네 각이 모두 직각입니다.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, '한 정사각형의 한 변의 길이가 ' + s + ' cm일 때, 나머지 세 변의 길이는 각각 몇 cm일까요?',
        '모두 ' + s + ' cm', ['모두 ' + (s * 2) + ' cm', '알 수 없습니다', '각각 ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        '정사각형은 네 변의 길이가 모두 같으므로, 각 변은 모두 ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, '한 직사각형의 윗변의 길이가 ' + L + ' cm, 왼쪽 변의 길이가 ' + W + ' cm입니다. 아랫변과 오른쪽 변의 길이는 각각 몇 cm일까요?',
        '아랫변 ' + L + ' cm, 오른쪽 변 ' + W + ' cm',
        ['아랫변 ' + W + ' cm, 오른쪽 변 ' + L + ' cm', '두 변 모두 ' + L + ' cm', '두 변 모두 ' + W + ' cm'],
        '직사각형은 마주 보는 변의 길이가 같으므로 아랫변 = 윗변 = ' + L + ' cm, 오른쪽 변 = 왼쪽 변 = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, '정사각형과 직사각형의 "공통점"은 무엇인가요?',
        '모두 곧은 변이 4개 있고, 마주 보는 변의 길이가 같으며, 네 각이 모두 직각입니다',
        ['네 변의 길이가 모두 반드시 같습니다', '모두 직각이 2개뿐입니다', '둘 다 사각형이 아닙니다'],
        '두 도형 모두 사각형이고, 직각이 4개이며, 마주 보는 변의 길이가 같고 평행합니다.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, '빨대 4개로 "직사각형"을 만들려고 할 때, 어느 빨대 묶음을 골라야 할까요?',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        '직사각형은 마주 보는 변의 길이가 같으므로, 길이가 같은 빨대가 두 쌍(5, 5와 8, 8) 있어야 합니다.', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, '빨대 4개로 정사각형을 만들려면 이 빨대 4개의 길이는 어떠해야 할까요?',
        '4개의 길이가 모두 완전히 같아야 합니다', ['2개는 길고, 2개는 짧아야 합니다', '3개는 같고, 1개는 달라야 합니다', '4개의 길이가 모두 달라야 합니다'],
        '정사각형은 네 변의 길이가 모두 같아야 합니다.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, '철사로 한 변의 길이가 ' + s + ' cm인 정사각형을 만들려면 철사가 모두 몇 cm 필요할까요?',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        '네 변의 길이가 같으므로: ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, '직사각형 모양 카드의 가로가 ' + L + ' cm, 세로가 ' + W + ' cm일 때, 네 변의 길이의 합은 모두 몇 cm일까요?',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, '정사각형 모양 점판(도형판)에 정사각형을 만들 때, 윗변이 ' + g + ' 칸을 차지했다면 왼쪽 변은 몇 칸을 차지해야 할까요?',
        g + ' 칸', [(g * 2) + ' 칸', (g - 1) + ' 칸', (g + 1) + ' 칸'],
        '정사각형은 네 변의 길이가 같으므로, 각 변은 모두 ' + g + ' 칸을 차지합니다.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, '모든 사각형에는 반드시 곧은 변이 몇 개, 꼭짓점이 몇 개 있나요?',
        '곧은 변 4개, 꼭짓점 4개', ['곧은 변 3개, 꼭짓점 3개', '곧은 변 4개, 꼭짓점 2개', '곧은 변 5개, 꼭짓점 5개'],
        '사각형은 이름 뜻 그대로 곧은 변 4개와 각(꼭짓점) 4개를 가지고 있습니다.', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, '크기가 완전히 같은 정사각형 두 개를 나란히 이어 붙이면 어떤 도형이 될까요?',
        '직사각형', ['정사각형', '삼각형', '원'],
        '나란히 붙이면 가로는 원래의 2배가 되고 세로는 변하지 않으며 네 각은 여전히 직각이므로 직사각형이 됩니다!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, '홍콩 초등학교 수학의 사각형 분류에 따르면, 다음 중 "옳은" 설명은 어느 것인가요?',
        '정사각형은 특별한 직사각형입니다(정사각형은 직사각형에 포함됩니다)',
        ['정사각형은 직사각형에 포함되지 않습니다', '모든 직사각형은 정사각형입니다', '직사각형은 사각형이 아닙니다'],
        '직사각형의 뜻은 \'네 각이 모두 직각이고 마주 보는 변의 길이가 같은 사각형\'입니다. 정사각형도 이 조건을 모두 만족하므로 정사각형은 특별한 직사각형입니다!',
        { mode: 'mc', trap: '포함 관계 정의: 정사각형은 직사각형에 속함' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, '정사각형 모양의 종이를 45° 돌려 꼭짓점이 위를 향하게 놓으면(다이아몬드 모양처럼), 이 도형은 여전히 정사각형일까요?',
        '여전히 정사각형입니다 (도형을 돌려도 모양은 변하지 않음)',
        ['아닙니다, 삼각형으로 변했습니다', '아닙니다, 정사각형은 똑바로 놓아야 합니다', '직각이 없는 도형으로 변합니다'],
        '도형을 돌려도 변의 길이와 직각은 변하지 않습니다! 여전히 네 변의 길이가 같고 네 각이 모두 직각이므로 정사각형입니다!',
        { mode: 'mc', trap: '45° 돌린 정사각형도 여전히 정사각형임' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, '가로 ' + L + ' cm, 세로가 ' + W + ' cm인 직사각형 종이에서 \'가장 큰 정사각형\'을 잘라 내려면 이 정사각형의 한 변의 길이는 몇 cm여야 할까요?',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        '정사각형은 네 변의 길이가 같으므로 가장 크게 만들려면 더 짧은 변을 한 변의 길이로 해야 합니다: ' + W + ' cm ( ' + L + ' cm로 하면 종이의 폭이 부족합니다!).',
        { mode: 'fill', trap: '직사각형에서 가장 큰 정사각형을 자를 때 한 변은 짧은 변의 길이임' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, '가로 ' + L + ' cm, 세로가 ' + W + ' cm인 직사각형 종이에서 가장 큰 정사각형(한 변 ' + W + ' cm)을 잘라 내고 남은 작은 직사각형의 가로와 세로는 각각 몇 cm인가요?',
        W + ' cm와 ' + (L - W) + ' cm',
        [L + ' cm와 ' + (L - W) + ' cm', (L - W) + ' cm와 ' + (L - W) + ' cm', W + ' cm와 ' + W + ' cm'],
        '원래 가로 ' + L + ' cm에서 ' + W + ' cm를 빼면 ' + (L - W) + ' cm가 남고, 다른 한 변은 그대로 ' + W + ' cm!',
        { mode: 'mc', trap: '가장 큰 정사각형을 잘라 내고 남은 직사각형의 크기' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, '크기가 같은 작은 정사각형 색종이를 겹치지 않게 이어 붙여 \'더 큰 정사각형\'을 만들려면 최소 몇 장이 필요할까요?',
        '4장 (2 × 2)', ['2장', '3장', '6장'],
        '2장은 직사각형, 3장은 ㄴ자 모양이나 긴 띠 모양이 되므로, 더 큰 정사각형을 만들려면 최소 2 × 2 = 4장이 필요합니다!',
        { mode: 'mc', trap: '큰 정사각형을 만드는 데 최소 4개 필요 (2개가 아님)' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, '길이가 ' + tot + ' 센티미터인 끈으로 정사각형 하나를 빈틈없이 만들었을 때, 이 정사각형의 한 변의 길이는 몇 센티미터인가요?',
        s + ' 센티미터', [(tot / 2) + ' 센티미터', (tot - 4) + ' 센티미터', (s + 2) + ' 센티미터'],
        '정사각형은 네 변의 길이가 같으므로: ' + tot + ' ÷ 4 = ' + s + ' 센티미터입니다.',
        { mode: 'fill', trap: '전체 길이(둘레)로 정사각형의 한 변의 길이 구하기' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(사고력 문제) 크기가 같은 작은 정사각형 4개를 붙여 \'田\' 자 모양을 만들었을 때, 전체 도형에서 찾을 수 있는 정사각형은 모두 몇 개인가요? (바깥쪽 큰 정사각형도 빠뜨리지 마세요!)',
        '5개', ['4개', '6개', '8개'],
        '작은 정사각형 4개 + 바깥쪽 큰 정사각형 1개 = 정사각형 5개!',
        { mode: 'fill', trap: '합쳐진 도형에서 바깥쪽 큰 정사각형 세기 누락' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(사고력 문제) 작은 직사각형 3개를 가로로 나란히 이어 붙여 긴 띠 모양(3칸짜리 기차처럼)을 만들었을 때, 그림에서 찾을 수 있는 크고 작은 직사각형은 모두 몇 개인가요?',
        '6개', ['3번', '4개', '5개'],
        '1칸짜리 3개 + 2칸짜리 2개 + 3칸이 이어진 큰 직사각형 1개 = 3 + 2 + 1 = 직사각형 6개!',
        { mode: 'fill', trap: '직사각형 개수를 셀 때 2칸, 3칸짜리 합친 모양 누락' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['학교', '공원', '쇼핑몰', '수영장', '도서관', '역', '우체국', '정자'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '그림을 보고, \'' + m.N + '"은(는) "' + m.C + '\'의 어느 방향에 있나요?',
        '북쪽', ['남쪽', '동쪽', '서쪽'],
        '방위표에서 위쪽이 북쪽이므로, ' + m.N + ' 요일 중 ' + m.C + ' 의 위쪽, 즉 북쪽입니다.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '그림을 보고, \'' + m.S + '"은(는) "' + m.C + '\'의 어느 방향에 있나요?',
        '남쪽', ['북쪽', '동쪽', '서쪽'],
        '위쪽은 북쪽, 아래쪽은 남쪽이므로 ' + m.S + ' 요일 중 ' + m.C + ' 의 아래쪽, 즉 남쪽입니다.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '그림을 보고, \'' + m.E + '"은(는) "' + m.C + '\'의 어느 방향에 있나요?',
        '동쪽', ['서쪽', '북쪽', '남쪽'],
        '왼쪽은 서쪽, 오른쪽은 동쪽이므로 ' + m.E + ' 요일 중 ' + m.C + ' 의 오른쪽, 즉 동쪽입니다.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, '그림을 보고, \'' + m.W + '"은(는) "' + m.C + '\'의 어느 방향에 있나요?',
        '서쪽', ['동쪽', '북쪽', '남쪽'],
        '왼쪽은 서쪽, 오른쪽은 동쪽이므로 ' + m.W + ' 요일 중 ' + m.C + ' 의 왼쪽, 즉 서쪽입니다.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['북쪽', m.N], ['남쪽', m.S], ['동쪽', m.E], ['서쪽', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, '그림을 보고, \'' + m.C + '"【' + pack[0] + '] 쪽에 있는 곳은 어디인가요?',
        pack[1], bads,
        '먼저 ' + m.C + ' 에서 ' + pack[0] + ' 방향을 바라보면 바로 ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, '매일 아침 해는 어느 방향에서 뜨고, 저녁에는 어느 방향으로 질까요?',
        '동쪽에서 뜨고, 서쪽으로 집니다', ['서쪽에서 뜨고, 동쪽으로 집니다', '북쪽에서 뜨고, 남쪽으로 집니다', '남쪽에서 뜨고, 북쪽으로 집니다'],
        '해는 동쪽에서 떠서 서쪽으로 집니다.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['동쪽', '서쪽'], ['서쪽', '동쪽'], ['북쪽', '남쪽'], ['남쪽', '북쪽']]);
      return H.mkQ(1, '\'' + pack[0] + '\'과 정반대되는 방향은 어느 방향인가요?',
        pack[1], [pack[0], pack[0] === '동쪽' || pack[0] === '서쪽' ? '북쪽' : '동쪽', pack[0] === '동쪽' || pack[0] === '서쪽' ? '남쪽' : '서쪽'],
        '동쪽과 서쪽이 반대이고, 남쪽과 북쪽이 반대입니다.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, '\'북쪽\'을 바라보고 서 있을 때, 등 뒤, 왼쪽, 오른쪽은 각각 어느 방향인가요?',
        '뒤는 남쪽, 왼쪽은 서쪽, 오른쪽은 동쪽',
        ['뒤는 남쪽, 왼쪽은 동쪽, 오른쪽은 서쪽', '뒤는 동쪽, 왼쪽은 서쪽, 오른쪽은 남쪽', '뒤는 서쪽, 왼쪽은 남쪽, 오른쪽은 동쪽'],
        '북쪽을 바라볼 때: 앞은 북쪽, 뒤는 남쪽, 왼쪽은 서쪽, 오른쪽은 동쪽입니다.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, '아침에 민수가 막 떠오르는 해(동쪽)를 바라보고 서 있습니다. 민수의 등 뒤는 어느 방향인가요?',
        '서쪽', ['동쪽', '북쪽', '남쪽'],
        '동쪽을 바라보고 있으면 등 뒤는 정반대인 서쪽입니다.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, '나침반에서 \'북\'부터 시작하여 \'시계 방향\'으로 차례대로 지나가는 방향은 무엇인가요?',
        '북 → 동 → 남 → 서', ['북 → 서 → 남 → 동', '북 → 남 → 동 → 서', '동 → 북 → 서 → 남'],
        '시계 방향 순서를 기억하세요: \'북, 동, 남, 서\'.', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, '등산 중에 길을 잃었을 때 동, 남, 서, 북 방향을 찾는 데 도움을 주는 도구는 무엇인가요?',
        '나침반', ['자', '저울', '계량컵'],
        '나침반은 지구 자기장을 이용해 남쪽과 북쪽 방향을 가리킵니다.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, '그림을 보고, 지민이가 \'' + m.S + '\'에서 출발해 \'' + m.C + '\'을(를) 지나 \'' + m.N + '\'까지 걸어갔다면, 지민이는 계속 어느 방향으로 걸어갔나요?',
        '북쪽', ['남쪽', '동쪽', '서쪽'],
        '아래쪽에서 위쪽으로 곧장 올라갔으므로 북쪽 방향입니다.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' 요일 중 ' + pl[1] + ' 의 동쪽에 있습니다. 그렇다면 ' + pl[1] + ' 요일 중 ' + pl[0] + ' 의 어느 방향에 있나요?',
        '서쪽', ['동쪽', '북쪽', '남쪽'],
        '기준 위치가 서로 바뀌면 방향도 반대가 됩니다: ' + pl[1] + ' 요일 중 ' + pl[0] + ' 의 서쪽입니다!',
        { mode: 'mc', trap: '기준점을 서로 바꾸면 방향이 반대가 됨' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, '서연이가 \'남쪽\'을 바라보고 서 있습니다. 서연이의 [오른쪽]은 어느 방향인가요? (무조건 오른쪽을 동쪽이라고 외우지 않도록 주의하세요!)',
        '서쪽', ['동쪽', '북쪽', '남쪽'],
        '남쪽을 바라보면 몸을 반 바퀴 돌린 것이므로 왼쪽이 동쪽, 오른쪽이 서쪽이 됩니다!',
        { mode: 'mc', trap: '남쪽을 바라볼 때 왼쪽·오른쪽 방향이 반대가 됨' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, '저녁에 현우가 지는 해(서쪽)를 바라보고 서 있습니다. 현우의 [오른쪽]은 어느 방향인가요?',
        '북쪽', ['남쪽', '동쪽', '서쪽'],
        '서쪽을 바라볼 때 시계 방향으로 서 → 북이므로 오른쪽은 바로 북쪽입니다!',
        { mode: 'mc', trap: '서쪽을 바라볼 때 오른쪽은 북쪽임' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, '그림을 보고, \'' + m.C + '"은(는) "' + m.E + '\'의 어느 방향에 있나요? (\'' + m.E + '\'을(를) 기준으로 보세요!)',
        '서쪽', ['동쪽', '북쪽', '남쪽'],
        '먼저 ' + m.E + ' 에서 바라보면 ' + m.C + ' 은(는) 왼쪽, 즉 서쪽에 있습니다!',
        { mode: 'mc', svg: m.svg, trap: '기준점이 그림의 가운데가 아님' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, '그림을 보고, 민수가 \'' + m.E + '\'에서 먼저 \'' + m.C + '\'로 간 다음, 다시 \'' + m.S + '\'로 갔다면, 민수는 차례대로 어느 두 방향으로 걸어갔나요?',
        '먼저 서쪽, 그다음 남쪽', ['먼저 동쪽, 그다음 남쪽', '먼저 서쪽, 그다음 북쪽', '먼저 남쪽, 그다음 서쪽'],
        m.E + ' → ' + m.C + ' 은(는) 왼쪽(서쪽)이고, ' + m.C + ' → ' + m.S + ' 은(는) 아래쪽(남쪽)입니다.',
        { mode: 'mc', svg: m.svg, trap: '연속된 두 단계 방향 판단' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, '겨울에 \'북풍\'(북쪽에서 불어오는 바람)이 불면, 운동장의 국기는 어느 방향으로 날릴까요?',
        '남쪽', ['북쪽', '동쪽', '서쪽'],
        '북풍은 북쪽에서 남쪽으로 부는 바람이므로 국기는 남쪽으로 날립니다!',
        { mode: 'mc', trap: '풍향은 바람이 불어오는 방향이므로 깃발은 반대 방향으로 날림' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(추리 문제) 가게 4개가 서쪽에서 동쪽으로 한 줄로 늘어서 있습니다. 빵집은 서점의 서쪽에, 장난감 가게는 서점의 동쪽에, 꽃집은 빵집의 서쪽에 있습니다. 가장 [서쪽]에 있는 가게는 어디인가요?',
        '꽃집', ['빵집', '서점', '장난감 가게'],
        '서쪽에서 동쪽으로 나열하면: 꽃집 → 빵집 → 서점 → 장난감 가게이므로 가장 서쪽은 꽃집입니다!',
        { mode: 'mc', trap: '동서 방향 가로 배열 다조건 추리' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(사고력 문제) 민수가 처음에 \'북쪽\'을 바라보고 서 있다가 먼저 \'오른쪽으로 돈\' 다음, 다시 \'뒤로 돌았습니다\'. 민수가 마지막에 바라보는 방향은 어디인가요?',
        '서쪽', ['동쪽', '남쪽', '북쪽'],
        '북쪽을 바라봄 → 오른쪽으로 돌면 \'동쪽\'을 바라봄 → 다시 뒤로 돌면(반대 방향) \'서쪽\'을 바라보게 됩니다!',
        { mode: 'mc', trap: '연속으로 오른쪽으로 돈 뒤 뒤로 돌기' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['사과', '오렌지', '바나나', '포도', '수박', '딸기'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, '명') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, '그림그래프(● 1개는 1명을 나타냄)를 보고, \'' + p.cats[idx] + '\'을(를) 좋아하는 학생은 몇 명인가요?',
        p.vals[idx] + ' 명', [(p.vals[idx] + 1) + ' 명', (p.vals[idx] - 1) + ' 명', (p.vals[idx] + 2) + ' 명'],
        '\'' + p.cats[idx] + '\' 줄의 동그라미 수를 세어 보면 모두 ' + p.vals[idx] + ' 개 = ' + p.vals[idx] + ' 명입니다.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, '그림그래프를 보고, 학생들이 가장 좋아하는 과일은 무엇인가요?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' 은(는) 모두 ' + mx + ' 개의 ●가 있어 4가지 중 가장 많습니다.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, '그림그래프를 보고, 학생들이 가장 적게 좋아하는 과일은 무엇인가요?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' 은(는) ' + mn + ' 개의 ●만 있어 4가지 중 가장 적습니다.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, '그림을 보고, 가장 많은 학생이 좋아하는 과일과 가장 적은 학생이 좋아하는 과일의 학생 수 차이는 몇 명인가요?',
        (mx - mn) + ' 명', [(mx + mn) + ' 명', mx + ' 명', mn + ' 명'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' 명입니다.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, '그림을 보고, 이번 조사에 참여한 학생은 [모두] 몇 명인가요?',
        tot + ' 명', [(tot - 2) + ' 명', (tot + 2) + ' 명', (tot - p.vals[0]) + ' 명'],
        p.vals.join(' + ') + ' = ' + tot + ' 명입니다.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, '그림을 보고, \'' + p.cats[0] + '"와(과) "' + p.cats[1] + '\'을(를) 좋아하는 학생은 모두 몇 명인가요?',
        sum + ' 명', [Math.abs(p.vals[0] - p.vals[1]) + ' 명', (sum + 1) + ' 명', (p.vals[2] + p.vals[3]) + ' 명'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' 명입니다.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, '그림을 보고, \'' + p.cats[1] + '"와(과) "' + p.cats[2] + '\'을(를) 좋아하는 학생 수의 차이는 몇 명인가요?',
        diff + ' 명', [(p.vals[1] + p.vals[2]) + ' 명', (diff + 1) + ' 명', Math.max(p.vals[1], p.vals[2]) + ' 명'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' 명입니다.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, '그림을 보고, \'2번째\'로 인기가 많은 과일은 무엇인가요?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        '많은 순서대로 8, 6, 5, 3이므로 2번째는 6명인 ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, '그림그래프를 그릴 때, 각 그림의 크기와 그림 사이의 간격을 모두 똑같이 그려야 하는 이유는 무엇인가요?',
        '그래야 각 줄의 길이를 바로 비교할 수 있고, 시각적인 착각을 일으키지 않기 때문입니다',
        ['수량이 많을수록 그림을 더 크게 그려야 하기 때문입니다', '그저 보기 좋게 하려는 것일 뿐, 사실 줄을 맞출 필요는 없습니다', '크기를 다르게 그리면 세기가 더 쉽습니다'],
        '그림의 크기와 간격을 일정하게 맞추어 정렬해야 그림이 늘어선 길이로 많고 적음을 정확하게 비교할 수 있습니다!', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['강아지', '고양이', '햄스터', '금붕어'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, '오른쪽 그림은 2학년 B반 학생들이 기르는 반려동물의 수를 나타낸 것입니다(● 1개는 1마리를 나타냄). 학생들이 모두 몇 마리 기르고 있나요, "' + cats[idx] + '"?',
        vals[idx] + ' 개', [(vals[idx] + 1) + ' 개', (vals[idx] - 1) + ' 개', (vals[idx] + 2) + ' 개'],
        '"' + cats[idx] + '" 줄에는 모두 ' + vals[idx] + ' 마리가 있습니다.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '마리') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['빨간색', '파란색', '노란색', '초록색'], vals = [5, 7, 5, 3];
      return H.mkQ(1, '오른쪽 그림그래프를 보고, 좋아하는 사람 수가 "똑같은" 두 가지 색은 무엇입니까?',
        '빨간색과 노란색', ['빨간색과 파란색', '파란색과 초록색', '노란색과 초록색'],
        '빨간색과 노란색 모두 각각 ●이 5개(5명)씩 있습니다.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, '명') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['축구공', '농구공', '수영', '달리기'], vals = [8, 4, 5, 7];
      return H.mkQ(1, '오른쪽 그림을 보고, "축구"를 좋아하는 사람 수는 "농구"를 좋아하는 사람 수의 몇 배입니까?',
        '2배', ['4배', '3배', '12배'],
        '축구 8명 ÷ 농구 4명 = 2배입니다.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '명') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['사과', '오렌지', '바나나', '포도'], vals = [6, 7, 4, 5];
      return H.mkQ(2, '오른쪽 그림을 보고, 오늘 "사과"를 좋아하는 전학생 3명이 새로 왔다면, 지금 가장 인기 있는 과일은 무엇이고 몇 명이 좋아합니까?',
        '사과, 9명', ['오렌지, 7명', '사과, 6명', '오렌지, 10명'],
        '사과는 원래 6명 + 3명 = 9명이 되어 오렌지(7명)를 넘어 가장 많아졌습니다!',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, '명'), trap: '인원 추가에 따른 순위 변화' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['버스', '지하철', '통학버스', '도보'], vals = [5, 9, 6, 4];
      return H.mkQ(2, '오른쪽 그림을 보고, "버스"를 타는 학생이 몇 명 더 많아져야 가장 많은 학생이 이용하는 교통수단의 수와 같아집니까?',
        '4명', ['5명', '9명', '14명'],
        '가장 많은 것은 지하철 9명이고 버스는 5명이므로, 9 - 5 = 4명이 더 필요합니다.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '명'), trap: '차이를 채워 최다 항목과 같게 만들기' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['그림 그리기', '춤추기', '노래 부르기', '바둑'], vals = [7, 4, 6, 5];
      return H.mkQ(2, '오른쪽 그림을 보고, 학생 수가 【5명보다 많은】(딱 5명인 경우는 제외) 동아리의 학생은 모두 몇 명입니까?',
        '13명', ['18명', '22명', '7명'],
        '"5명보다 많은"에는 딱 5명인 바둑은 포함되지 않습니다! 그림 그리기(7명)와 노래 부르기(6명)만 해당하므로 모두 7 + 6 = 13명입니다!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '명'), trap: '"5보다 큼"에는 5가 포함되지 않음' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['맑음', '흐림', '비', '태풍'], vals = [8, 5, 3, 0];
      return H.mkQ(2, '오른쪽 그림은 지난 16일 동안의 날씨를 기록한 것입니다. 이 16일 동안 "태풍"이 온 날은 며칠입니까? 맑은 날은 비 온 날보다 며칠 더 많습니까?',
        '태풍 0일, 맑은 날이 비 온 날보다 5일 더 많음',
        ['태풍 1일, 맑은 날이 비 온 날보다 5일 더 많음', '태풍 0일, 맑은 날이 비 온 날보다 3일 더 많음', '태풍 0일, 맑은 날이 비 온 날보다 11일 더 많음'],
        '태풍 줄에 그림이 없으므로 0일이고, 맑음 8 - 비 3 = 5일 더 많습니다.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, '일'), trap: '빈 줄은 0을 나타냄' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['에그타르트', '빵', '케이크', '과자'], vals = [6, 5, 8, 4];
      return H.mkQ(2, '오른쪽 그림을 보고, "에그타르트"와 "빵"을 산 전체 사람 수는 "케이크"를 산 사람 수보다 몇 명 더 많습니까?',
        '3명', ['11명', '19명', '2명'],
        '에그타르트 6 + 빵 5 = 11명이며, 케이크 8명보다 11 - 8 = 3명 더 많습니다.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '명'), trap: '두 항목을 먼저 더한 뒤 세 번째 항목과의 차 구하기' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['봄', '여름', '가을', '겨울'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, '2학년 A반 전체 학생은 모두 26명입니다. 오른쪽 그림은 오늘 등교한 학생들이 가장 좋아하는 계절을 기록한 것입니다(1명당 1개씩만 선택). 오늘 【결석】하여 투표하지 않은 학생은 몇 명입니까?',
        '4명', ['22명', '5명', '6명'],
        '투표한 학생 = 5 + 7 + 4 + 6 = 22명이고, 결석한 학생 = 26 - 22 = 4명입니다!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, '명'), trap: '전체 학생 수에서 그래프의 총인원을 빼서 결석생 구하기' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['볼펜', '연필', '자', '지우개'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(서술형 문제) 오른쪽 그림은 문구점에서 오전에 판매한 네 종류 학용품의 수량을 나타낸 것입니다(● 1개는 1개를 나타냄). 모든 학용품이 한 개에 특가 ' + p + ' 원이라면, 오전에 판매한 금액은 모두 몇 원입니까?',
        tot + ' 원', ['18원', (6 * p) + ' 원', (tot + p) + ' 원'],
        '전체 개수 = 4 + 6 + 3 + 5 = 18개이므로, 총수입 = ' + p + ' × 18 = ' + tot + ' 원입니다.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, '개'), trap: '전체 개수를 센 뒤 단가 곱하기' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['동화책', '만화책', '과학책'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(서술형 문제) 지민이는 동화책, 만화책, 과학책, 백과사전 네 종류의 책을 모두 25권 가지고 있습니다. 오른쪽 그림에는 앞의 세 종류 책의 권수가 그려져 있습니다(● 1개는 1권을 나타냄). 지민이가 가진 "백과사전"은 몇 권입니까?',
        fourth + ' 권', ['18권', (fourth + 1) + ' 권', (fourth - 1) + ' 권'],
        '앞의 세 종류 합계 = 7 + 6 + 5 = 18권이므로, 백과사전 = 25 - 18 = ' + fourth + ' 권입니다!',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, '권'), trap: '전체 수에서 그래프의 세 항목을 빼서 네 번째 항목 구하기' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["ko"] = root.LM_MATH_BANKS_BY_LANG["ko"] || {};
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"「608」을 한글로 쓰세요: ______","육백팔",[],"백의 자리는 6(육백), 십의 자리는 0(읽지 않음), 일의 자리는 8(팔)이므로 합쳐서 '육백팔'이라고 씁니다. | 채점 기준: 오타가 있거나 십의 자리를 잘못 쓰면 0점입니다.","fill","가운데 0이 있는 세 자리 수 읽기·쓰기",null],[1,"「팔백오십」을 숫자로 쓰세요: ______","850",[],"팔백은 백의 자리에 8, 오십은 십의 자리에 5, 일의 자리는 비어 있으므로 0을 써서 850이 됩니다. | 채점 기준: 정확히 맞으면 배점합니다.","fill","일의 자리 0 채우기",null],[1,"「839」라는 수에서: (a) 숫자 「3」은 ______ 의 자리에 있습니다; (b) 숫자 「8」이 나타내는 값은 ______ 입니다.","(a) 십; (b) 800",[],"오른쪽부터 차례로 일의 자리, 십의 자리, 백의 자리입니다. '3'은 십의 자리에 있고, '8'은 백의 자리에 있으므로 나타내는 값은 800입니다. | 채점 기준: (a), (b) 각 절반 배점; (b)에 '800' 대신 '백'이라고 쓰면 0점입니다.","fill","자리 이름과 자릿값 혼동",null],[1,"알맞은 수를 쓰세요: 574 = 70 + ______ + ______","500, 4 (순서 바뀜 가능)",[],"574는 500, 70, 4로 이루어져 있으며 70이 이미 쓰여 있으므로 나머지는 500과 4입니다. | 채점 기준: 두 빈칸을 모두 맞혀야 배점하며, 순서는 바뀌어도 됩니다.","fill","순서가 섞인 자릿값 전개식",null],[1,"다음 수를 큰 수부터 차례대로 쓰세요: 472, 742, 427, 724 (모두 맞아야 배점)","742 > 724 > 472 > 427",[],"먼저 백의 자리 수를 비교하고(7 > 4), 다음으로 십의 자리 수를 비교합니다(742 > 724, 472 > 427). | 채점 기준: 큰 수부터 작은 수 순으로 완전히 맞혀야 하며, 하나라도 틀리거나 반대로 쓰면 전체 0점입니다.","fill","완전 정답 채점(크기 비교)",null],[1,"규칙에 따라 빈칸에 알맞은 수를 쓰세요: (a) 350, 400, ______, 500, ______; (b) 900, ______, 700, ______, 500","(a) 450, 550; (b) 800, 600",[],"(a) 50씩 커지며 뛰어 셉니다; (b) 100씩 작아지며 거꾸로 셉니다. | 채점 기준: 빈칸 하나당 1점입니다.","fill","뛰어 세기와 거꾸로 세기 혼합",null],[1,"가장 큰 세 자리 짝수는 얼마입니까?","998",["900","990","999"],"가장 큰 세 자리 수는 999(홀수)이므로, 여기에서 1을 빼면 가장 큰 세 자리 짝수 998이 됩니다. | 채점 기준: 998을 고르면 배점합니다.","mc","홀수·짝수 최대·최소 개념",null],[2,"숫자 카드 「0, 4, 7」을 한 번씩 사용하여 가장 작은 세 자리 홀수를 만드세요: ______","407",[],"백의 자리에는 0이 올 수 없고, 홀수는 일의 자리가 홀수여야 하므로(7만 가능) 백의 자리에 4, 십의 자리에 0, 일의 자리에 7을 놓아 407이 됩니다. | 채점 기준: '047'이나 '470'이라고 쓰면 0점입니다.","fill","백의 자리 0 불가 및 홀수 조건",null],[1,"수 막대를 보고 답하세요:\n(a) 수 막대가 나타내는 수를 한글로 쓰면 ______ 입니다; (b) 십의 자리 숫자는 ______ 이고, ______ 을(를) 나타냅니다.","(a) 육백오; (b) 0, 0",[],"백의 자리에 구슬 6개, 십의 자리는 비어 있어 0, 일의 자리에 구슬 5개이므로 수는 605이고 한글로 '육백오'라고 씁니다. | 채점 기준: (a)는 반드시 한글로 써야 하며, (b)는 두 빈칸을 모두 맞혀야 배점합니다.","fill","빈 십의 자리 0 채우기",{"kind":"abacus_3col","columns":["백","십","일"],"beads":[6,0,5]}],[3,"현재 524를 나타내는 수 막대에 구슬을 2개 더 끼워 가장 큰 세 자리 홀수를 만들려고 합니다. 이 수는 ______ 입니다.","625",[],"수가 가장 크려면 가능한 한 백의 자리에 구슬을 끼워야 하지만, 현재 일의 자리가 4(짝수)이므로 먼저 일의 자리에 1개를 끼워 5(홀수)로 만들고, 남은 1개를 백의 자리에 끼워 6으로 만들면 625가 됩니다. | 채점 기준: 홀수 조건을 놓쳐 724라고 쓰면 0점입니다.","fill","수 막대에 구슬 추가해 가장 큰 홀수 만들기",{"kind":"abacus_3col","columns":["백","십","일"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"일의 자리 7 + 6 = 13(1 받아올림), 십의 자리 8 + 5 + 1 = 14(1 받아올림), 백의 자리 4 + 3 + 1 = 8이므로 843입니다. | 채점 기준: 답이 맞으면 배점합니다.","fill","연속 받아올림",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463, 463 + 347 = 810입니다. | 채점 기준: 답이 맞으면 배점합니다.","fill","세 자리 수 세 개의 덧셈",null],[1,"82 - 37 = ?","45",[],"일의 자리에서 2에서 7을 뺄 수 없으므로 십의 자리에서 1을 받아내림하여 12 - 7 = 5, 십의 자리는 7 - 3 = 4이므로 45입니다. | 채점 기준: 답이 맞으면 배점합니다.","fill","받아내림이 있는 뺄셈",null],[1,"91 - 36 - 28 = ?","27",[],"왼쪽부터 차례대로 계산합니다: 91 - 36 = 55, 55 - 28 = 27입니다. | 채점 기준: 답이 맞으면 배점합니다; 36 - 28을 먼저 계산하는 실수에 주의하세요.","fill","두 자리 수의 연이은 뺄셈",null],[2,"348 + □ = 523일 때, □ = ______","175",[],"합에서 알고 있는 수를 뺍니다: 523 - 348 = 175입니다. | 채점 기준: 답이 맞으면 배점합니다.","fill","덧셈식에서 모르는 수 구하기",null],[2,"다음 중 289 + 412의 결과를 어림하기에 가장 알맞은 식은 어느 것입니까?","300 + 400",["200 + 400","300 + 500","200 + 500"],"289는 300에 가장 가깝고 412는 400에 가장 가까우므로 300 + 400으로 어림하는 것이 가장 알맞습니다. | 채점 기준: 300 + 400을 고르면 배점합니다.","mc","백의 자리 반올림 어림하기",null],[3,"덧셈 세로셈이 옳게 되도록 빈칸에 알맞은 숫자를 쓰세요: 2□7 + △68 = 645일 때, □ = ______, △ = ______ 입니다.","□ = 7, △ = 3",[],"일의 자리 7 + 8 = 15(5를 쓰고 1 받아올림), 십의 자리 □ + 6 + 1의 일의 자리가 4이므로 □ = 7(1 받아올림), 백의 자리 2 + △ + 1 = 6이므로 △ = 3입니다. 검산: 277 + 368 = 645. | 채점 기준: 두 빈칸을 모두 맞혀야 만점이며, 일의 자리에서 받아올림한 1을 빠뜨리는 실수가 잦습니다.","fill","받아올림이 있는 세로셈 거꾸로 추론",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"빵집에서 어제는 에그타르트를 368개 팔았고, 오늘은 275개 팔았습니다. 이틀 동안 판 에그타르트는 모두 몇 개입니까?","643개",[],"이틀 동안 판 에그타르트 수:\n368 + 275 = 643(개)\n답: 이틀 동안 판 에그타르트는 모두 643개입니다. | 채점 기준: 가로셈 식 1.5점, 답 1점, 문장 및 단위 0.5점; 식이 틀리면 전체 0점입니다.","word","서술형 식·단위 채점 기준",null],[1,"꽃집에 튤립이 94송이 있었습니다. 오전에 28송이를 팔고 오후에 37송이를 팔았다면, 꽃집에 남은 튤립은 몇 송이입니까?","29송이",[],"꽃집에 남은 튤립 수:\n94 - 28 - 37 = 29(송이)\n답: 꽃집에 남은 튤립은 29송이입니다. | 채점 기준: 가로셈 식이 맞으면 배점하며, 판 수를 먼저 더한 뒤 빼는 두 단계 풀이도 인정합니다.","word","두 번 판 뒤 남은 수 구하기",null],[2,"과일 바구니에 쿠키 24개, 딸기 38개, 포도 126알이 들어 있습니다. 바구니 안에 과일은 모두 몇 개(알)입니까?","164개",[],"쿠키는 과일이 아니므로 불필요한 정보입니다.\n전체 과일 수: 38 + 126 = 164(개)\n답: 바구니 안에 과일은 모두 164개입니다. | 채점 기준: 쿠키 24를 함께 더하면 식이 틀려 전체 0점입니다!","word","불필요한 정보 걸러내기(분류)",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"왼쪽부터 차례대로 계산합니다: 420 - 38 = 382, 382 + 75 = 457입니다. | 채점 기준: 답이 맞으면 배점합니다; 38 + 75를 먼저 계산하지 않도록 주의하세요.","fill","덧셈·뺄셈 혼합 계산(왼쪽부터)",null],[2,"84 - □ = 39일 때, □ = ______","45",[],"빼는 수 = 빼지는 수 - 차 = 84 - 39 = 45입니다. | 채점 기준: 답이 맞으면 배점합니다; 두 수를 더하는 실수에 주의하세요.","fill","뺄셈식에서 빼는 수 구하기",null],[2,"모형 가게에서 어제 블록을 178상자 팔았는데, 오늘보다 36상자 덜 팔았습니다. 오늘 판 블록은 몇 상자입니까?","214상자",[],"어제가 오늘보다 덜 팔았다는 것은 오늘이 어제보다 더 많이 팔았다는 뜻이므로 덧셈을 합니다.\n오늘 판 블록:\n178 + 36 = 214(상자)\n답: 오늘 판 블록은 214상자입니다. | 채점 기준: 식을 178 - 36으로 잘못 쓰면 전체 0점입니다!","word","역비교 문장제",null],[2,"영서는 245달러를 써서 운동화 한 켤레를 사고 168달러가 남았습니다. 영서가 처음에 가지고 있던 돈은 얼마입니까?","413달러",[],"처음에 있던 돈 = 쓴 돈 + 남은 돈입니다.\n영서가 처음에 있던 돈:\n245 + 168 = 413(달러)\n답: 영서가 처음에 가지고 있던 돈은 413달러입니다. | 채점 기준: 식을 245 - 168로 잘못 쓰면 전체 0점입니다.","word","처음 양 거꾸로 구하기",null],[2,"사촌 언니가 달걀 45개를 사서 푸딩을 만드는 데 두 다스를 사용했습니다. 남은 달걀은 몇 개입니까?","21개",[],"1다스 = 12개이므로 두 다스 = 24개입니다.\n남은 달걀: 45 - 24 = 21(개)\n답: 남은 달걀은 21개입니다. | 채점 기준: 두 다스를 2개나 20개로 잘못 계산하면 식이 틀려 전체 0점입니다.","word","숨겨진 수량(1다스/두 다스)",null],[3,"★ + ★ = 16이고 ★ + ▲ = 15일 때, ▲는 얼마입니까?","7",["6","8","9"],"★ + ★ = 16에서 ★ = 8이고, 이를 8 + ▲ = 15에 넣으면 ▲ = 7입니다. | 채점 기준: 7을 고르면 배점합니다.","mc","기호와 식 추론",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"8단 곱셈구구에 따라 8 × 7 = 56입니다. | 채점 기준: 답이 맞으면 배점합니다.","fill","곱셈구구 숙련도",null],[1,"9 × 0 = ______ 이고, 100 × □ = 0이면 □ = ______ 입니다.","0; 0",[],"어떤 수에 0을 곱하면 항상 0이 되며, 100에 0을 곱해야 0이 됩니다. | 채점 기준: 빈칸 하나당 1점; 9나 1로 잘못 답하는 실수가 많습니다.","fill","0의 곱셈 성질",null],[1,"(a) 6 × □ = 48; (b) □ × 9 = 63","(a) 8; (b) 7",[],"(a) 6 × 8 = 48이므로 8; (b) 7 × 9 = 63이므로 7입니다. | 채점 기준: 빈칸 하나당 1점입니다.","fill","곱셈구구 거꾸로 찾기",null],[1,"다음 중 7 × 4의 계산 결과와 같은 식은 어느 것입니까?","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4는 7을 4번 더한 것과 같으므로 7 + 7 + 7 + 7 = 28입니다. | 채점 기준: 7 + 7 + 7 + 7을 고르면 배점합니다.","mc","동수누가와 곱셈의 의미 변환",null],[1,"빈칸에 알맞은 수를 쓰세요: 9 × 4 = 4 × □일 때, □ = ______ 입니다.","9",[],"곱셈에서는 두 수의 순서를 바꾸어 곱해도 결과가 같으므로 9 × 4 = 4 × 9 = 36입니다. 따라서 □ = 9입니다. | 채점 기준: 곱한 결과인 36을 쓰면 0점입니다.","fill","곱셈의 교환법칙",null],[1,"그림을 보고 빈칸을 채우세요:\n(a) ______ 이(가) ______ 번 더해짐; (b) 곱셈식: ______ × ______ = ______ 개.","(a) 6이 5번 더해짐; (b) 6 × 5 = 30개 (5 × 6도 인정)",[],"한 묶음에 6개씩 모두 5묶음이므로 6이 5번 더해진 것이며, 6 × 5 = 30개입니다. | 채점 기준: 모두 맞혀야 배점합니다.","fill","묶음당 개수 × 묶음 수 개념",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"빈칸에 알맞은 두 수를 쓰세요(0은 쓸 수 없음): 8 × ______ = 4 × ______","예: 1과 2 (또는 2와 4, 3과 6, 4와 8 등 뒤의 수가 앞의 수의 2배)",[],"8은 4의 2배이므로 왼쪽에 곱하는 수가 k이면 오른쪽에 곱하는 수는 2k여야 합니다(예: 8 × 3 = 4 × 6 = 24). | 채점 기준: 0이 아니면서 양쪽의 곱이 같으면 모두 정답으로 인정합니다.","fill","두 배·절반 관계 곱셈 등식",null],[1,"크레파스 한 상자에 50자루씩 들어 있습니다. 도서관에서 6상자를 샀다면 50이 모두 ______ 개이므로 ______ 자루입니다.","6; 300",[],"6상자는 50이 6개인 것과 같으므로 50 × 6 = 300자루입니다. | 채점 기준: 빈칸 하나당 1점입니다.","fill","50/100의 배수 곱셈",null],[2,"과학 동화책은 135쪽이고, 탐정 동화책은 과학 동화책보다 48쪽 더 많습니다. 두 책은 모두 몇 쪽입니까?","318쪽",[],"먼저 탐정 동화책의 쪽수를 구합니다: 135 + 48 = 183(쪽)\n두 책의 전체 쪽수: 135 + 183 = 318(쪽)\n(또는 한 식: 135 + 48 + 135 = 318)\n답: 두 책은 모두 318쪽입니다. | 채점 기준: 첫 번째 책을 더하지 않고 183쪽만 답하는 실수가 매우 잦으며, 이 경우 부분 점수만 주거나 감점합니다.","word","비교 후 합 구하는 두 단계 문제",null],[2,"준희와 친구 5명이 각자 8달러짜리 주스를 한 팩씩 샀습니다. 모두 내야 할 돈은 ______ 달러입니다.","48",[],"준희와 친구 5명을 합하면 모두 1 + 5 = 6명입니다. 따라서 8 × 6 = 48달러입니다. | 채점 기준: 준희 본인을 빼고 40이라고 답하면 0점입니다.","fill","숨겨진 수량(본인과 친구 N명)",null],[2,"서연이는 매일 피아노를 6곡씩 연습합니다. 서연이가 일주일 동안 연습한 곡은 모두 몇 곡입니까?","42곡",[],"일주일은 7일입니다.\n일주일 동안 연습한 곡: 6 × 7 = 42(곡)\n답: 서연이가 일주일 동안 연습한 곡은 모두 42곡입니다. | 채점 기준: 식 6 × 7 = 42(곡)과 문장·단위가 모두 갖춰져야 합니다.","word","숨겨진 수량(일주일 = 7일)",null],[2,"에그롤 한 상자에는 8개가 들어 있고 한 상자 가격은 15달러입니다. 아빠가 4상자를 사셨다면 산 에그롤은 모두 몇 개입니까?","32개",[],"문제에서 묻는 것은 '몇 개'이므로 가격 15달러는 불필요한 정보입니다.\n모두 산 에그롤 수: 8 × 4 = 32(개)\n답: 산 에그롤은 모두 32개입니다. | 채점 기준: 15 × 4를 쓰면 전체 0점입니다.","word","불필요한 정보 걸러내기(가격 vs 수량)",null],[3,"공원 산책로를 따라 가로등 9개가 한 줄로 세워져 있고, 이웃한 두 가로등 사이의 간격은 5 m입니다. 첫 번째 가로등부터 아홉 번째 가로등까지의 거리는 모두 ______ m입니다.","40",[],"가로등 9개 사이의 간격은 9 - 1 = 8군데이므로 5 × 8 = 40 m입니다. | 채점 기준: 가장 흔한 오답은 5 × 9 = 45 m이며 이는 0점입니다.","fill","간격 문제(N - 1)",null]],"MATH-P2-11-NOTES":[[2,"8살 지훈이가 아빠, 엄마와 함께 아쿠아리움에 갔습니다. 어른 입장권은 1인당 295달러이고 어린이 입장권은 1인당 160달러입니다. 지훈이네 가족이 내야 할 입장료는 모두 얼마입니까?","750달러",[],"'8살'은 지훈이가 어린이 입장권을 산다는 것을 알기 위한 정보이며, 아빠와 엄마는 어른 2명입니다.\n모두 내야 할 입장료: 295 + 295 + 160 = 750(달러)\n답: 지훈이네 가족이 내야 할 입장료는 모두 750달러입니다. | 채점 기준: 어른 입장권을 1번만 더하거나(295 + 160) 나이 8을 더하는 실수에 주의하세요.","word","숨겨진 수량(가족 수) 및 불필요한 정보(나이)",null],[3,"소보로빵 한 개의 가격은 6달러이며, 지금 '5개 사면 1개 무료' 행사를 하고 있습니다. 오빠가 소보로빵 6개를 사려면 ______ 달러만 내면 됩니다.","30",[],"5개를 사면 1개를 무료로 받아 모두 6개가 되므로 5개 값만 내면 됩니다: 6 × 5 = 30달러. | 채점 기준: 36달러라고 쓰면 0점입니다.","fill","N+1 행사 계산 논리",null],[1,"$24.60은 ______ 달러와 10센트 동전 ______ 개와 같습니다.","24, 6",[],"소수점 앞은 24달러이고, 소수점 첫째 자리(.60 = 60센트)는 10센트 동전 6개에 해당합니다. | 채점 기준: .60을 60으로 잘못 쓰면 0점입니다.","fill","소수 가격표를 달러와 10센트 단위로 변환",null],[1,"우유 한 팩의 가격은 20달러입니다. 지은이가 5달러짜리 동전으로만 값을 치른다면 5달러짜리 동전은 ______ 개 필요합니다.","4",[],"5 × 4 = 20이므로 5달러짜리 동전이 4개 필요합니다. | 채점 기준: 답이 맞으면 배점합니다.","fill","동전 개수 환산",null],[1,"신선한 우유 한 팩은 14달러이고 샌드위치 한 개는 19달러입니다. 엄마가 50달러를 내고 우유와 샌드위치를 하나씩 샀다면 거스름돈은 얼마를 받아야 합니까?","17달러",[],"받아야 할 거스름돈:\n50 - 14 - 19 = 17(달러)\n답: 거스름돈은 17달러를 받아야 합니다. | 채점 기준: '거스름돈' 표현과 가로셈 식이 모두 옳아야 배점합니다.","word","거스름돈 구하기 두 단계 뺄셈",null],[2,"책가방은 288달러, 물병은 165달러, 도시락통은 215달러입니다. 민준이가 400달러를 가지고 있다면 동시에 살 수 있는 물건 두 가지는 무엇입니까?","물병과 도시락통",[],"두 가지씩 더해 보면 책가방+물병 = 453달러(초과), 책가방+도시락통 = 503달러(초과), 물병+도시락통 = 165 + 215 = 380달러(400달러 이하)입니다. | 채점 기준: 두 물건을 모두 맞혀야 배점합니다.","fill","예산 내 조합 판단",null]],"MATH-P2-08-METER":[[2,"알맞은 수를 쓰세요: (a) 4 m 7 cm = ______ cm; (b) 325 cm = ______ m ______ cm.","(a) 407; (b) 3, 25",[],"1 m = 100 cm입니다. (a) 400 + 7 = 407 cm; (b) 325 = 300 + 25 = 3 m 25 cm입니다. | 채점 기준: (a)에서 0을 빠뜨려 47 cm라고 쓰는 실수가 잦으며, 각 소문항을 완전히 맞혀야 배점합니다.","fill","길이 단위 환산(가운데 0 채우기)",null],[1,"알맞은 길이의 단위(cm / m)를 쓰세요: (a) 교실 문의 높이는 약 210 ______ 입니다; (b) 표준 농구장의 길이는 약 28 ______ 입니다.","(a) cm; (b) m",[],"문의 높이는 약 2 m, 즉 약 210 cm이며(210 m는 너무 높음), 농구장의 길이는 약 28 m입니다. | 채점 기준: 빈칸 하나당 1점; 표준 길이 단위(cm/m)를 정확히 써야 합니다.","fill","생활 속 길이 감각(cm vs m)",null],[1,"다음 중 학교 운동장 트랙의 길이를 재기에 가장 알맞은 도구는 어느 것입니까?","굴림자(거리 측정 바퀴)",["센티미터 자","미터 자","줄자"],"운동장 트랙은 길고 곡선 구간이 있으므로 굴림자(거리 측정 바퀴)로 재는 것이 가장 알맞습니다. | 채점 기준: 굴림자(거리 측정 바퀴)를 고르면 배점합니다.","mc","알맞은 측정 도구 선택",null],[2,"자로 잰 그림을 자세히 보세요:\n(a) 사인펜의 길이는 ______ cm입니다; (b) 클립은 사인펜보다 ______ cm 더 짧습니다.","(a) 9; (b) 5",[],"사인펜의 시작점이 0 cm가 아니라 2 cm이므로 길이는 11 - 2 = 9 cm이고, 두 물건의 길이 차는 9 - 4 = 5 cm입니다. | 채점 기준: (a)에서 끝 눈금 11 cm를 그대로 읽으면 0점입니다.","fill","0이 아닌 눈금에서 시작해 길이 재기",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"사인펜","startCm":2,"endCm":11},{"name":"클립","startCm":0,"endCm":4}]}],[1,"도윤이의 한 발 길이는 약 18 cm입니다. 발로 신발장의 길이를 재어 보니 딱 5발 길이가 나왔습니다. 신발장의 길이는 약 ______ cm입니다.","90",[],"18 × 5 = 90(또는 18 + 18 + 18 + 18 + 18 = 90) cm입니다. | 채점 기준: 답이 맞으면 배점합니다.","fill","임의 단위로 길이 어림하기",null],[1,"다음 물건을 실제 두께가 두꺼운 것부터 얇은 것 순으로 기호를 쓰세요(모두 맞아야 배점):\nA. 갑 티슈  B. 교통카드  C. 수학 교과서","A > C > B",[],"갑 티슈가 가장 두껍고, 그다음이 수학 교과서이며, 교통카드가 가장 얇습니다. | 채점 기준: 모두 맞혀야 배점합니다.","fill","실물 두께 감각 정렬(완전 정답)",null]],"MATH-P2-09-TIME3":[[1,"시계가 나타내는 시각을 쓰세요:\n______ 시 ______ 분","4시 48분",[],"짧은바늘(시침)이 4를 지났지만 아직 5에 도달하지 않았으므로 4시이고, 긴바늘(분침)은 9(45분)에서 작은 눈금 3칸 더 갔으므로 48분입니다. | 채점 기준: '5시 48분'으로 잘못 읽는 실수가 매우 잦으며, 이 경우 전체 0점입니다.","fill","정각 가까운 시각 시침 오독 함정",{"kind":"analog_clock","hour":4,"minute":48}],[1,"수아는 오전 7시 16분에 아침 식사를 시작하여 오전 7시 49분에 다 먹었습니다. 수아가 아침 식사를 하는 데 걸린 시간은 ______ 분입니다.","33",[],"49 - 16 = 33분입니다. | 채점 기준: 답이 맞으면 배점합니다.","fill","같은 시간대 내 걸린 시간 구하기",null],[1,"1시간 35분은 모두 ______ 분입니다.","95",[],"1시간 = 60분이므로 60 + 35 = 95분입니다. | 채점 기준: 100진법으로 착각해 135분이라고 쓰면 0점입니다.","fill","시간을 분으로 환산(60진법)",null]],"MATH-P2-10-AMPM":[[2,"음악회가 `11:25 a.m.`에 시작하여 1시간 45분 동안 진행되었습니다. 음악회는 ______ (오전/오후) ______ 시 ______ 분에 끝납니다.","오후 1시 10분 (또는 1:10 p.m.)",[],"25분 + 45분 = 70분 = 1시간 10분이고, 11시 + 1시간 + 1시간 10분 = 오후 1시 10분입니다. | 채점 기준: 모두 맞혀야 배점하며, '오전'을 '오후'로 바꾸지 않으면 감점 또는 0점입니다.","fill","정오 넘기기(오전→오후) 및 60분 받아올림",null],[1,"(a) 2024년은 윤년입니다. 이 해는 모두 ______ 일이고 2월은 ______ 일까지 있으며, 다음 윤년은 ______ 년입니다.\n(b) 일주일의 첫째 날은 ______ 요일이고, ______ 12시는 하루가 끝나는 시각입니다(「정오」 또는 「자정」 중 선택).","(a) 366, 29, 2028; (b) 일, 자정",[],"윤년은 366일(2월 29일)이고 4년마다 돌아옵니다(2024 + 4 = 2028). 일주일의 첫째 날은 일요일이며, 자정 12시가 하루의 끝입니다. | 채점 기준: 빈칸 하나당 1점입니다.","fill","평년·윤년 및 달력 기초 상식",null],[2,"학교에서 5월 14일부터 4일 동안 도서전을 엽니다. 도서전이 끝나는 날짜는 ______ 월 ______ 일입니다.","5월 17일",[],"5월 14일, 15일, 16일, 17일까지 모두 4일간입니다(14 + 4 - 1 = 17일). | 채점 기준: 14 + 4 = 18로 계산해 5월 18일이라고 답하는 실수가 가장 많으며 0점입니다.","fill","시작일·종료일 모두 포함하는 기간 계산",null],[3,"과학관이 7월 30일부터 8월 2일까지 보수 공사로 휴관합니다. 과학관이 휴관하는 기간은 모두 ______ 일입니다.","4",[],"7월은 큰달로 31일까지 있으므로 휴관일은 7월 30일, 31일, 8월 1일, 2일로 모두 4일입니다. | 채점 기준: 7월이 31일까지임을 기억해야 합니다(30일로 착각하면 1일 누락).","fill","달을 넘기는 기간(양끝 포함) 계산",null],[2,"2026년 5월 달력(5월 1일은 금요일, 전체 31일)을 보고 답하세요:\n(a) 이 달의 둘째 토요일은 ______ 월 ______ 일입니다;\n(b) 5월에는 금요일이 모두 ______ 번 있습니다.","(a) 5월 9일; (b) 5",[],"5월 1일이 금요일이므로 토요일은 2, 9, 16, 23, 30일(둘째 토요일은 9일)이고, 금요일은 1, 8, 15, 22, 29일로 모두 5번입니다. | 채점 기준: 각 소문항을 완전히 맞혀야 배점합니다.","fill","달력 요일 추론(완전 정답)",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"다음 영어 알파벳을 자세히 보세요: `H  O  P  T  S  B` (모두 맞아야 배점)\n(a) 곧은 선(직선)으로만 이루어진 알파벳: ______; (b) 곧은 선과 굽은 선(곡선)이 모두 있는 알파벳: ______.","(a) H, T; (b) P, B",[],"H와 T는 모두 곧은 선이고, O와 S는 모두 굽은 선이며, P와 B는 곧은 선과 굽은 선이 함께 있습니다. | 채점 기준: 각 소문항에서 알파벳을 하나라도 빠뜨리거나 더 쓰면 0점입니다.","fill","완전 정답 채점(직선·곡선 분류)",null],[1,"다음 영어 알파벳 중 서로 수직인 선이 있는 알파벳을 모두 쓰세요(모두 맞아야 배점): `A  E  L  N  H  S`","E, L, H",[],"E, L, H에는 만나서 직각을 이루는 가로선과 세로선(수직인 선)이 있고, A와 N은 비스듬한 선이 만나며, S는 곡선입니다. | 채점 기준: 모두 맞혀야 배점합니다.","fill","수직인 선 판별",null]],"MATH-P2-13-ANGLES":[[1,"다음 세 각의 크기를 비교하여 큰 것부터 차례대로 기호를 쓰세요(모두 맞아야 배점):\n______ > ______ > ______","B > C > A",[],"각의 크기는 두 변이 벌어진 정도에 따라 결정되며 변의 길이와는 관계없습니다. 둔각 B(125°) > 직각 C(90°) > 예각 A(55°)입니다. | 채점 기준: 모두 맞혀야 배점합니다; 예각의 변을 일부러 길게 그려 개념을 확인합니다.","fill","각의 크기는 변의 길이와 무관함(완전 정답)",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"그림의 사각형을 살펴보세요:\n이 도형에는 직각이 ______ 개, 예각이 ______ 개, 둔각이 ______ 개 있습니다.","2, 1, 1",[],"왼쪽 위·아래 두 각은 직각(2개), 오른쪽 위는 둔각(1개), 오른쪽 아래는 예각(1개)입니다. | 채점 기준: 빈칸 하나당 1점입니다.","fill","다각형 안의 직각·예각·둔각 세기",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"다음 중 시침과 분침이 이루는 각이 「예각」인 시각은 어느 것입니까?","2시 정각",["3시 정각","5시 정각","6시 정각"],"2시 정각은 두 바늘 사이가 큰 눈금 2칸(60° 예각)이고, 3시 정각은 90° 직각, 5시 정각은 150° 둔각, 6시 정각은 180° 평각입니다. | 채점 기준: 2시 정각을 고르면 배점합니다.","mc","시계 바늘이 이루는 예각·직각·둔각",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"오각뿔의 면은 모두 ______ 개이며, 밑면은 ______, 옆면은 모두 ______ 입니다.","6, 오각형, 삼각형",[],"n각뿔의 면의 수는 n + 1개(밑면 n각형 1개 + 옆면 삼각형 n개)이므로 오각뿔은 모두 6개의 면을 가집니다. | 채점 기준: 빈칸 하나당 1점입니다.","fill","각뿔의 면의 수와 밑면·옆면 모양",null],[1,"육각기둥의 면은 모두 ______ 개이며, 두 밑면은 모두 ______, 옆면은 모두 ______ 입니다.","8, 육각형, 직사각형(또는 사각형)",[],"n각기둥의 면의 수는 n + 2개(밑면 n각형 2개 + 옆면 직사각형 n개)이므로 육각기둥은 모두 8개의 면을 가집니다. | 채점 기준: 빈칸 하나당 1점입니다.","fill","각기둥의 면의 수와 밑면·옆면 성질",null],[2,"미술 시간에 육각형 모양 1개와 삼각형 모양 6개의 두꺼운 종이를 빈틈없이 이어 붙이면 어떤 입체도형을 만들 수 있습니까? ______","육각뿔",[],"육각형 1개가 밑면이 되고 삼각형 6개가 옆면이 되어 육각뿔을 만들 수 있습니다. | 채점 기준: '육각뿔'이라고 정확히 써야 하며 '각뿔'이라고만 쓰면 만점을 주지 않습니다.","fill","평면도형 조각으로 입체도형 추론",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"다음 중 「굽은 면만 있고 평평한 면은 없으며」 어느 방향으로든 잘 굴러가는 입체도형은 무엇입니까?","구",["원기둥","원뿔","삼각기둥"],"원기둥은 평평한 면 2개와 굽은 면 1개, 원뿔은 평평한 면 1개와 굽은 면 1개를 가지고 있으며, 구만 전체가 굽은 면으로 되어 있습니다. | 채점 기준: 구를 고르면 배점합니다.","mc","입체도형의 굽은 면과 구르는 성질",null],[1,"그림을 보고 도형을 분류하세요(모두 맞아야 배점):\n(a) 사각형: ______; (b) 오각형: ______; (c) 육각형: ______.","(a) B, E; (b) C; (c) D",[],"정사각형과 직사각형은 모두 4개의 곧은 선분으로 이루어져 있으므로 사각형에 속합니다(도형의 포함 관계). | 채점 기준: (a)에서 정사각형 B를 빠뜨리면 0점입니다.","fill","도형의 포함 관계(정사각형도 사각형)",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"하은이가 서쪽을 바라보고 서 있다면 등 뒤쪽은 ______ 쪽입니다.","동",[],"동쪽과 서쪽, 남쪽과 북쪽은 서로 반대 방향이므로 서쪽을 바라볼 때 등 뒤는 동쪽입니다. | 채점 기준: 답이 맞으면 배점합니다.","fill","반대 방위 대응",null],[2,"서준이가 동쪽을 바라보고 서서 오른쪽으로 직각만큼 돌면 ______ 쪽을 바라보게 됩니다.","남",[],"시계 방향 순서는 북 → 동 → 남 → 서입니다. 동쪽을 바라보고 오른쪽(시계 방향)으로 90° 돌면 남쪽을 바라보게 됩니다. | 채점 기준: 답이 맞으면 배점합니다; 왼쪽과 오른쪽 회전을 혼동하는 실수가 잦습니다.","fill","좌우 직각 회전 방향 감각",null],[2,"마을 지도(위쪽이 북쪽)를 보고 답하세요:\n[윗줄: 도서관, 공원, 수영장 | 가운데줄: 우체국, 중앙 광장, 학교 | 아랫줄: 빵집, 지하철역, 슈퍼마켓]\n(a) 학교는 중앙 광장의 ______ 쪽에 있습니다;\n(b) 중앙 광장은 지하철역의 ______ 쪽에 있습니다;\n(c) 지우가 빵집에서 출발하여 먼저 동쪽으로 한 칸 간 뒤 북쪽으로 두 칸 가면 ______ 에 도착합니다.","(a) 동; (b) 북; (c) 공원",[],"(a) 중앙 광장을 기준으로 학교는 오른쪽이므로 동쪽입니다; (b) 지하철역을 기준으로 중앙 광장은 위쪽이므로 북쪽입니다; (c) 빵집에서 동쪽으로 한 칸 가면 지하철역, 거기서 북쪽으로 두 칸 가면 중앙 광장을 지나 공원에 도착합니다. | 채점 기준: 각 소문항 1점; (b)에서 기준 위치를 반대로 보아 '남'이라고 답하는 실수가 잦습니다.","fill","상대 기준 위치 반전 함정",{"kind":"grid_map_4dir","northArrow":"up","grid":[["도서관","공원","수영장"],["우체국","중앙 광장","학교"],["빵집","지하철역","슈퍼마켓"]]}]],"MATH-P2-17-PICTO":[[1,"「2학년 2반 학생들이 가장 좋아하는 방과 후 활동」 그림그래프(그림 1개 = 1명)를 살펴보세요: 배드민턴 7명, 그림 그리기 9명, 수영 6명, 체스 4명, 자전거 5명.\n(a) 가장 많은 학생이 좋아하는 활동은 ______ 이고, ______ 명입니다;\n(b) 그림 그리기를 좋아하는 학생은 체스를 좋아하는 학생보다 ______ 명 더 많습니다;\n(c) 2학년 2반 학생은 모두 ______ 명입니다.","(a) 그림 그리기, 9; (b) 5; (c) 31",[],"(a) 가장 많은 활동은 그림 그리기(9명)입니다; (b) 9 - 4 = 5명입니다; (c) 7 + 9 + 6 + 4 + 5 = 31명입니다. | 채점 기준: 빈칸 하나당 1점입니다.","fill","전체 인원 합계 누락 방지",{"kind":"pictogram_1to1","title":"2학년 2반 학생들이 가장 좋아하는 방과 후 활동","unitPerIcon":1,"items":[{"label":"배드민턴","count":7},{"label":"그림 그리기","count":9},{"label":"수영","count":6},{"label":"체스","count":4},{"label":"자전거","count":5}]}],[3,"과일 가게 그림그래프(그림 1개 = 1개: 사과 8, 오렌지 6, 배 5, 망고 9)를 이어서 보세요. 만약 오후에 오렌지를 4개 더 판다면, 하루 동안 가장 많이 팔린 과일은 무엇이며 모두 몇 개입니까?","오렌지, 10개",[],"오렌지는 원래 6개였는데 오후에 4개가 더해져 10개가 되므로 망고(9개)를 넘어 가장 많이 팔린 과일이 됩니다. | 채점 기준: 두 부분을 모두 맞혀야 배점합니다.","fill","그림그래프 조건 추론",{"kind":"pictogram_1to1","title":"과일 가게에서 오전에 판 과일 수","unitPerIcon":1,"items":[{"label":"사과","count":8},{"label":"오렌지","count":6},{"label":"배","count":5},{"label":"망고","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "ko") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
