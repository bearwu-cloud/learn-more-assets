(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ko']=r.LM_MATH_BANKS_BY_LANG['ko']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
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
      return H.mkQ(1, '계산하세요: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        '나누는 수와 나누어지는 수에 똑같이 10을 곱해 자연수의 나눗셈으로 바꿉니다: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, '계산하세요: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        '소수점을 오른쪽으로 똑같이 한 자리씩 옮깁니다: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, '계산하세요: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        '나누는 수가 소수 두 자리 수이므로 나누어지는 수와 나누는 수에 똑같이 100을 곱합니다: ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, '계산하세요: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        '소수 첫째 자리에서 나눌 수 없을 때는 반드시 "0"을 써서 자리를 채워야 하며, 소수 첫째 자리를 건너뛰어 ' + noZero + ' 으로 쓰면 안 되고, 올바른 몫은 ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, '다음을 계산하세요: ' + a + ' ÷ ' + d + ' (반올림하여 소수 둘째 자리까지 구하세요):', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        '소수 셋째 자리까지 나눈 뒤(' + (a / d).toFixed(3) + '), 소수 셋째 자리에서 반올림하여 소수 둘째 자리까지 구하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, '계산하세요: ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        '곱셈과 나눗셈을 먼저, 덧셈과 뺄셈을 나중에 계산하는 순서에 따라 먼저 계산하면 ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + ' 이고, 여기에 ' + H.fmt(b) + ' 을(를) 더하면 ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, '계산하세요: (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        '먼저 괄호 안의 ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ', 다시 ' + d + ' 을(를) 더하면 ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' 수 ' + H.fmt(total) + ' L의 주스를 들이가 각각 ' + cap + ' L인 컵에 똑같이 나누어 담으면 몇 컵을 가득 채울 수 있나요?',
        cups + ' 컵', [(cups - 1) + ' 컵', (cups + 2) + ' 컵', (cups * 10) + ' 컵'],
        '가로셈 식: ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (컵)입니다.', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' 요일 중 ' + H.pick(H.SHOPS) + ' 이번에 ' + qty + ' 개의 똑같은 ' + item + ', 총 금액이 ' + H.money(total) + ' 일 때, 한 개에 평균 ' + item + ' 1개의 가격은 얼마인가요?',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        '1개의 가격 = 전체 가격 ÷ 수량 = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, '만들기 시간에 길이가 ' + H.fmt(total) + ' m인 리본이 있습니다. 리본을 ' + lenEach + ' m씩 잘라 리본 매듭을 만들려고 할 때, 모두 몇 도막으로 자를 수 있나요?',
        segs + ' 도막', [(segs + 1) + ' 도막', (segs - 2) + ' 도막', (segs * 10) + ' 도막'],
        '도막 수 = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (도막)입니다.', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, '다음 중 계산 결과가 이 수보다 큰 식은 어느 것인가요? ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        '양수를 1보다 작은 양의 소수(예: 0.8)로 나누면 몫이 원래 수보다 커지고, 1보다 큰 수로 나누거나 1보다 작은 수를 곱하면 더 작아집니다.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, '다음 중 몫이 "' + H.fmt(a) + ' ÷ ' + b + '"와(과) 같은 식은 어느 것인가요?',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        '나눗셈의 성질: 나누어지는 수와 나누는 수에 똑같은 수(예: 100)를 곱해야 몫이 같아집니다.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' 수 ' + H.fmt(total) + ' L의 두유를 ' + cap + ' L씩 한 병에 가득 담으면 최대 몇 병까지 채울 수 있고, 두유는 몇 L 남나요?',
        full + ' 병, 나머지 ' + H.fmt(rem) + ' L',
        [full + ' 병, 나머지 ' + H.fmt(rem * 10) + ' L', (full + 1) + ' 병, 나머지 0 L', (full - 1) + ' 병, 나머지 ' + H.fmt(H.rd(rem + cap, 1)) + ' L'],
        '버림으로 구하면 최대 ' + full + ' 병입니다. 자주 틀리는 점: 자연수로 바꾸어 계산한 뒤 나머지의 소수점을 원래대로 되돌리는 것을 잊어 나머지를 ' + H.fmt(rem * 10) + ' L로 잘못 쓰는 것입니다! 올바른 나머지는 ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' L입니다.',
        { mode: 'mc', trap: '소수의 나눗셈에서 나머지의 소수점 위치 되돌리기' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, '마트에서 견과류 ' + H.fmt(total) + ' kg을 봉지에 나누어 담으려고 합니다. 한 봉지에 최대 ' + cap + ' kg까지 담을 수 있다면, 모든 견과류를 담는 데 봉지는 최소 몇 개 필요한가요?',
        need + ' 개', [full + ' 개', (need + 1) + ' 개', (full - 1) + ' 개'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' 봉지, 나머지 ' + H.fmt(extra) + ' kg입니다. 남은 견과류를 담기 위해 봉지 1개가 더 필요하므로(올림), 최소 ' + need + ' 개가 있습니다.',
        { mode: 'word', trap: '나머지 처리: 올림' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' 큰 주전자에 레몬차가 ' + H.fmt(totalL) + ' L 들어 있습니다. 한 컵에 ' + cupMl + ' mL씩 따른다면 최대 몇 컵을 가득 채울 수 있나요?',
        full + ' 컵', [Math.floor(totalL / cupMl) + ' 컵', (full + 1) + ' 컵', (full * 10) + ' 컵'],
        '먼저 단위를 통일해야 합니다: ' + H.fmt(totalL) + ' L = ' + Math.round(totalL * 1000) + ' mL (또는 ' + cupMl + ' mL = ' + (cupMl / 1000) + ' L). 그런 다음 나눗셈의 몫의 정수 부분을 구하면 ' + full + ' 컵입니다.',
        { mode: 'fill', trap: 'L와 mL 단위 혼용' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' 똑같은 볼펜 한 다스를 사고 ' + pay + ' 원짜리 지폐를 냈더니 점원이 거스름돈으로 ' + H.money(change) + ' 을(를) 주었습니다. 볼펜 한 자루의 가격은 평균 얼마인가요? (반드시 괄호를 사용하여 식을 세우세요)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        '숨어 있는 수량 "한 다스 = 12자루". 식: (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: '숨어 있는 수량(한 다스 = 12) + 거스름돈' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ' 의 수하물 무게 안내표에 짐의 무게가 ' + H.fmt(a) + ' kg이며, 이는 ' + p[1] + ' 짐 무게의 ' + mult + ' 배입니다. ' + p[1] + ' 의 짐 무게는 몇 kg인가요?',
        H.fmt(b) + ' 킬로그램', [H.fmt(H.rd(a * mult, 2)) + ' 킬로그램', H.fmt(H.rd(a - mult, 2)) + ' 킬로그램', H.fmt(H.rd(b + 1, 1)) + ' 킬로그램'],
        '거꾸로 배수 비교: 큰 값(' + H.fmt(a) + ')이(가) 작은 값의 ' + mult + ' 배일 때, 작은 값을 구하려면 나눗셈을 해야 합니다: ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kg ("배"가 보인다고 무조건 곱하면 안 됩니다).',
        { mode: 'fill', trap: '거꾸로 배수 비교' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, '빵집에서 쿠키 한 봉지의 무게는 0.25 kg이고, 초콜릿 한 상자는 ' + H.money(extraPrice) + '。' + nm + ' 이번에 ' + qty + ' 봉지의 쿠키를 사고 모두 ' + H.money(total) + ' 을(를) 냈습니다. 쿠키 한 봉지는 평균 얼마인가요?',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '"0.25 kg"과 "초콜릿 가격"은 모두 불필요한 정보입니다. 바로 총 금액 ÷ 봉지 수로 계산합니다: ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: '불필요한 정보의 방해' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, '마트에서 같은 브랜드의 우유 두 종류를 팔고 있습니다. 가 묶음은 6팩에 ' + H.money(priceA) + ', 나 묶음은 8팩에 ' + H.money(priceB) + ' 입니다. 더 저렴한 쪽을 사면 1팩당 평균 얼마를 아낄 수 있나요?',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        '가 묶음 1팩 가격: ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '; 나 묶음 1팩 가격: ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '; 1팩당 절약 금액: ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: '묶음별 낱개 가격 비교' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ' 원래 ' + H.fmt(total) + ' kg의 밀가루 중 케이크를 굽는 데 ' + H.fmt(used) + ' kg을 사용한 뒤, 남은 밀가루를 0.4 kg씩 작은 봉지에 나누어 담으면 최대 몇 봉지까지 담을 수 있고, 밀가루는 몇 kg 남나요?',
        bags + ' 봉지, 나머지 ' + H.fmt(left) + ' 킬로그램',
        [(bags + 1) + ' 봉지, 나머지 0 kg', bags + ' 봉지, 나머지 ' + H.fmt(H.rd(left * 10, 1)) + ' 킬로그램', Math.floor(total / pack) + ' 봉지, 나머지 ' + H.fmt(left) + ' 킬로그램'],
        '먼저 사용한 양을 뺍니다: ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kg; 다음으로 나눕니다: ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' 봉지, 나머지 ' + H.fmt(left) + ' kg "더 무겁습니다".',
        { mode: 'word', trap: '뺄셈 후 나눗셈 + 소수 나머지 되돌리기' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, '수 ' + p + '%를 소수로 바꾸기:', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        '"%"를 없애고 소수점을 왼쪽으로 두 자리 옮깁니다: ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, '소수 ' + d + ' 을(를) 백분율로 바꾸기:', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        '소수점을 오른쪽으로 두 자리 옮기고 "%"를 붙입니다: ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, '분수 ' + pair[0] + '/' + pair[1] + ' 을(를) 백분율로 바꾸기:', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, '수 ' + p + '%를 분수로 바꾸기(반드시 기약분수로 나타내세요):', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100, 분자와 분모를 최대공약수인 ' + H.gcd(p, 100) + ', 기약분수로 약분하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, '분수 ' + n + '/8을 백분율로 바꾸기:', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        '1/8 = 12.5%임을 기억하면 ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, '대분수 ' + w + ' 과(와) ' + pair[0] + '/' + pair[1] + ' 을(를) 백분율로 바꾸기:', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        '자연수 부분 ' + w + ' = ' + (w * 100) + '%, 여기에 ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%를 더하면 모두 ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, '소수 ' + d + ' 을(를) 백분율로 바꾸기:', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '%입니다(소수점을 오른쪽으로 두 자리 옮김).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, '수 ' + p + '%를 소수로 바꾸기:', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        '소수점을 왼쪽으로 두 자리 옮깁니다: ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, '똑같은 작은 정사각형 100개로 이루어진 모눈종이에서 ' + shaded + ' 칸에 색칠했습니다. 색칠하지 않은 부분은 전체 도형의 몇 %입니까?',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        '문제에서 \'색칠하지 않은 부분\'을 묻는지 잘 확인하세요: 100 − ' + shaded + ' = ' + (100 - shaded) + ' 칸이므로 전체의 ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, '자연수 ' + k + ' 을(를) 백분율로 나타내면:', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%이므로 ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        '모두 백분율이면 수끼리 바로 더할 수 있습니다: ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, '계산하세요: 1 − ' + p + '% = ? (답을 백분율로 나타내세요)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        '먼저 1을 100%로 바꾸면, 100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, '한 자리 수 백분율 \'' + p + '%\'를 소수로 나타내면 얼마입니까?', ans,
        ['0.' + p, '0.00' + p, String(p)],
        '자주 틀리는 함정: ' + p + '% = ' + p + '/100 = 0.0' + p + ', 한 자리만 옮겨 실수로 0. ' + p + '(0.' + p + ' 은(는) ' + (p * 10) + '%)。',
        { mode: 'mc', trap: '한 자리 백분율의 소수점 이동 시 0 채우기' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, '수 ' + p + '%를 소수로 바꾸기:', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        '소수점을 왼쪽으로 두 자리 옮깁니다: ' + p + '% = ' + ans + ' (실수로 ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: '1%보다 작은 백분율을 소수로 바꿀 때 0을 두 개 연달아 채우기' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33과 1/3%'], [2, 3, '66과 2/3%'], [1, 6, '16과 2/3%'], [5, 6, '83과 1/3%'], [1, 7, '14와 2/7%']]);
      return H.mkQ(2, '분수 ' + pair[0] + '/' + pair[1] + ' 을(를) 백분율로 나타내세요(대분수로 나타내고 기약분수로 약분):', pair[2],
        ['33%', '66%', '16과 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (분수 부분은 반드시 기약분수로 약분해야 합니다).',
        { mode: 'fill', trap: '나누어떨어지지 않는 분수를 대분수 백분율로 바꾸고 기약분수로 약분하기' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: '모두 백분율로 바꾸면: 60% < 62% < 62.5%(5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: '모두 백분율로 바꾸면: 30.8% < 35%(7/20) < 38%' },
        { arr: ['1.08', '1과 1/5', '115%'], sorted: '1.08 < 115% < 1과 1/5', w1: '1.08 < 1과 1/5 < 115%', w2: '115% < 1.08 < 1과 1/5', w3: '1과 1/5 < 115% < 1.08', note: '모두 백분율로 바꾸면: 108% < 115% < 120%(1과 1/5)' }
      ]);
      return H.mkQ(2, '"' + pack.arr.join(', ') + '\'을(를) 작은 수부터 차례대로 나열하세요(모두 맞아야 정답):', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', 원래의 모양 그대로 순서대로 나열하세요.',
        { mode: 'mc', trap: '분수, 소수, 백분율 섞어 크기 비교하기(모두 맞아야 정답)' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, '수 ' + pair[0] + '%를 기약분수로 나타내면:', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000이므로 분자와 분모를 기약분수가 될 때까지 약분하면 ' + pair[1] + '。',
        { mode: 'fill', trap: '소수 백분율의 분자·분모에 같은 수를 곱한 뒤 기약분수로 약분하기' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1과 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, '다음 중 \'' + pack.q + '\'와(과) 【같지 않은】 수는 어느 것입니까?', pack.neq, pack.eq,
        '문제를 읽을 때 【같지 않은】에 주의하세요! ' + pack.eq.join(', ') + ' 은(는) 모두 ' + pack.q + ' 와(과) 같지만, 오직 ' + pack.neq + ' 만 같지 않습니다.',
        { mode: 'mc', trap: '부정 표현 \'같지 않은\' 주의 함정' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, '다음 중 값이 ' + lo[0] + ' 와(과) ' + hi + ' 사이에 있는 백분율은 어느 것입니까?', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        '양쪽의 두 수를 모두 백분율로 바꾸어 비교하면: ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ' 이므로 오직 ' + ans + ' 만 이 범위 안에 들어갑니다.',
        { mode: 'mc', trap: '두 수 사이의 값 어림하기' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, '계산하세요: ' + w + ' 과(와) ' + H.frac(p, 100) + ' + ' + addDec + ' − 50% = ? (답을 백분율로 나타내세요)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        '모두 백분율로 바꾸어 계산하면: ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: '분수, 소수, 백분율 혼합 계산' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + ' 모두 팀원이 ' + tot + ' 명 있습니다. 그중 고학년이 ' + pct + '%를 차지한다면, 고학년 팀원은 몇 명입니까?',
        H.fmt(ans) + ' 명', [H.fmt(tot - ans) + ' 명', H.fmt(ans + 10) + ' 명', H.fmt(H.rd(tot / pct, 1)) + ' 명'],
        '부분 = 전체 × 백분율 = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' 명입니다.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, '6학년 어느 반 학생은 모두 ' + tot + ' 명입니다. 오늘 ' + part + ' 명이 아침 조회 낭송에 참여했다면, 참여 학생은 반 전체의 몇 %입니까?',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        '백분율 = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' 전체가 ' + tot + ' 쪽짜리 동화책에서 전체의 ' + used + '%를 읽었습니다. 아직 읽지 않은 쪽수는 몇 쪽입니까?',
        H.fmt(ans) + ' 쪽', [H.fmt(tot - ans) + ' 쪽', (100 - used) + ' 쪽', H.fmt(ans + 20) + ' 쪽'],
        '읽지 않은 쪽수 = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' 쪽입니다.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, '도서관에서 지난달에 빌려준 책은 ' + orig + ' 권이고, 이번 달 대출 권수는 지난달보다 ' + inc + '% 늘었습니다. 이번 달에 빌려준 책은 몇 권입니까?',
        H.fmt(ans) + ' 권', [H.fmt(orig + inc) + ' 권', H.fmt(H.rd(orig * inc / 100, 1)) + ' 권', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' 권'],
        '바뀐 값 = 원래 값 × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' 권입니다.', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, '학교의 이번 달 전기 사용량은 지난달의 ' + orig + ' kWh보다 ' + dec + '% 줄었습니다. 이번 달 전기 사용량은 몇 kWh입니까?',
        H.fmt(ans) + ' kWh', [H.fmt(orig - dec) + ' kWh', H.fmt(H.rd(orig * dec / 100, 1)) + ' kWh', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' kWh'],
        '이번 달 전기 사용량 = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' kWh입니다.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, '잡지 한 권의 가격이 원래 ' + orig + ' 원에서 ' + now + ' 원으로 올랐습니다. 가격은 몇 % 올랐습니까?',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        '증가한 백분율 = (바뀐 값 − 원래 값) ÷ 원래 값 × 100% = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (분모는 반드시 원래 값이어야 합니다!).', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, '저수지의 저수량이 ' + orig + ' 만 m³에서 ' + now + ' 만 m³로 줄었습니다. 몇 % 줄었습니까?',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        '감소한 백분율 = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, '6학년 전체 학생은 모두 ' + tot + ' 명입니다. 오늘 ' + absent + ' 명이 결석했습니다. 오늘 출석률은 몇 %입니까?',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        '먼저 출석한 학생 수를 구하면: ' + tot + ' − ' + absent + ' = ' + present + ' 명, 출석률 = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, '도서전 부스에 모두 ' + tot + ' 권의 책이 있습니다. 동화책이 ' + p1 + '%, 과학책이 ' + p2 + '%를 차지한다면, 이 두 종류의 책은 모두 몇 권입니까?',
        ans + ' 권', [H.rd(tot * p1 / 100, 0) + ' 권', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' 권', (ans + 20) + ' 권'],
        '모두 합쳐 (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%이므로, 모두 ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' 권입니다.', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, '학교 식목일 행사에 화분이 모두 ' + tot + ' 개 있습니다. 장미가 ' + p1 + '%, 해바라기가 ' + p2 + '%를 차지한다면, 장미는 해바라기보다 화분이 몇 개 더 많습니까?',
        ans + ' 개', [(p1 - p2) + ' 개', H.rd(tot * (p1 + p2) / 100, 0) + ' 개', (ans + 10) + ' 개'],
        '차이는 ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' 개입니다.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' 이(가) 모은 스티커 ' + part + ' 장은 전체 스티커 세트의 ' + pct + '%입니다. 전체 스티커 세트는 모두 몇 장입니까?',
        tot + ' 장', [H.rd(part * pct / 100, 1) + ' 장', (part + pct) + ' 장', (tot + 40) + ' 장'],
        '전체 = 부분 ÷ 백분율 = ' + part + ' ÷ ' + pct + '% = ' + tot + ' 장 가지고 있습니다.', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, '합창단 단원은 모두 ' + tot + ' 명입니다. 남학생이 ' + boysPct + '%라면, 여학생은 몇 명입니까?',
        girls + ' 명', [(tot - girls) + ' 명', (100 - boysPct) + ' 명', (girls + 10) + ' 명'],
        '여학생 비율은 100% − ' + boysPct + '% = ' + (100 - boysPct) + '%이므로, 여학생은 ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' 명입니다.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' 의 용돈은 ' + a + ' 원이고, ' + p[1] + ' 만큼 더 많은 ' + pct + '%。' + p[1] + ' 의 용돈은 몇 원입니까?',
        b + ' 원', [H.fmt(a * (1 - pct / 100)) + ' 원', (a - pct) + ' 원', H.fmt(a * (1 + pct / 100)) + ' 원'],
        '자주 나오는 역비교 함정! 기준량(100%)은 ' + p[1] + ' 이므로 ' + p[0] + ' 은(는) (1 + ' + pct + '%)이므로 ' + p[1] + ' 을(를) 구할 때는 나눗셈을 해야 합니다: ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' 원 (절대 다음과 같이 계산하지 마세요: ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: '역비교: A가 B보다 X% 더 많을 때 B 구하기' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, '어떤 운동화의 현재 판매 가격은 ' + a + ' 원이며, 원래 가격보다 ' + pct + '% 저렴합니다. 이 운동화의 원래 가격은 몇 원입니까?',
        b + ' 원', [H.fmt(a * (1 + pct / 100)) + ' 원', (a + pct) + ' 원', H.fmt(a / (pct / 100)) + ' 원'],
        '현재 가격은 원래 가격의 (1 − ' + pct + '%) = ' + (100 - pct) + '%입니다. 원래 가격 = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' 원 (절대 현재 가격에 바로 1 + ' + pct + '%)。',
        { mode: 'word', trap: '역비교: 원래 가격보다 X% 적을 때 원래 가격 구하기' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ' 원래 ' + tot + ' 원이 있는데, 첫째 날에 전체의 ' + p1 + '%를 쓰고, 둘째 날에 【남은 돈의】 ' + p2 + '%를 썼습니다. 둘째 날에 쓴 돈은 몇 원입니까?',
        H.fmt(day2) + ' 원', [H.fmt(wrong) + ' 원', H.fmt(rem1 - day2) + ' 원', H.fmt(tot - rem1 + day2) + ' 원'],
        '핵심 함정 \'남은 것의 ' + p2 + '%\'! 첫째 날 이후 남은 돈은 ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' 원이고, 둘째 날에 쓴 돈은 ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' 원입니다 (절대 처음 금액 ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: '백분율 \'남은 것의 X%\'' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16과 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33과 1/3%', w1: '50%', w2: '25%', w3: '66과 2/3%' }
      ]);
      return H.mkQ(2, '가 수는 나 수보다 ' + pack.up + '% 더 큽니다. 그러면 나 수는 가 수보다 몇 % 더 작습니까?', pack.down,
        [pack.w1, pack.w2, pack.w3],
        '나 = 100이라고 하면, 가 = ' + (100 + pack.up) + ' 이므로, 나는 가보다 ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (분모가 가 수로 바뀌었으므로, 답은 절대 ' + pack.up + '%!)。',
        { mode: 'mc', trap: '기준량 바뀌는 함정' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, '파티 테이블 위에 ' + apples + ' 개의 사과, ' + oranges + ' 개의 오렌지와 ' + choc + ' 개의 초콜릿이 놓여 있습니다. 사과는 전체 【과일】의 몇 %입니까?',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        '불필요한 정보 함정: 초콜릿은 과일이 아닙니다! 과일 전체 개수 = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' 개이므로, 사과는 ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: '불필요한 정보에 속지 않기(초콜릿은 과일이 아님)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, '과일 가게에 ' + dozens + ' 타스의 달걀이 들어왔는데, 확인해 보니 ' + badPct + '%가 깨졌습니다. 성한 달걀은 몇 개입니까?',
        good + ' 개', [(total - good) + ' 개', (dozens * 3) + ' 개', (good + 6) + ' 개'],
        '먼저 숨겨진 수량을 바꿉니다: ' + dozens + ' 타 = ' + total + ' 개, 온전한 것은 1 − 25% = 75%이므로 모두 ' + total + ' × 75% = ' + good + ' 마리가 있습니다.',
        { mode: 'fill', trap: '숨겨진 수량(1타 = 12) + 깨지지 않고 온전한 개수 구하기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, '원래 가격이 ' + orig + ' 원인 운동화를 먼저 ' + pct + '% 인상한 뒤, 한 달 후에 새 가격에서 ' + pct + '% 할인했습니다. 최종 판매가는 원래 가격보다 몇 원 더 싼가요?',
        H.fmt(orig - finalP) + ' 원', ['0원(원래 가격과 같음)', H.fmt(orig * pct / 100) + ' 원', H.fmt(orig - finalP + 10) + ' 원'],
        '인상 후: ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' 원, 다시 할인: × (1 − ' + pct + '%) = ' + finalP + ' 원이므로 원래 가격보다 ' + (orig - finalP) + ' 원 더 쌉니다(실제로는 ' + diffPct + '% 하락한 것이며, 절대 그대로가 아닙니다!).',
        { mode: 'word', trap: '같은 백분율로 올렸다가 내리면 반드시 감소함' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' 용돈의 ' + p1 + '%로 책을 사고, 또 남은 돈의 ' + p2 + '%로 학용품을 샀더니 마지막에 ' + left + ' 원이 남았습니다. 원래 가지고 있던 돈은 몇 원인가요? (반드시 식을 세워 계산하세요)',
        tot + ' 원', [H.fmt(H.rd(left / 0.55, 1)) + ' 원', (left * 2) + ' 원', (tot + 50) + ' 원'],
        '남은 돈은 전체의 (1 − 20%) × (1 − 25%) = 80% × 75% = 60%입니다. 원래 금액 = ' + left + ' ÷ 60% = ' + tot + ' 원입니다(1 − 20% − 25% = 55%로 잘못 빼지 마세요).',
        { mode: 'word', trap: '\'남은 것의 X%\'에서 전체 금액 거꾸로 구하기' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '정가의 80%', 0.8], [7, '정가의 70%', 0.7], [9, '정가의 90%', 0.9], [6, '정가의 60%', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, '도형 ' + H.pick(H.ITEMS_SPORT) + ' 정가가 ' + mp + ' 원인데, 현재 ' + disc[1] + ' 로 판매하고 있습니다. 할인된 판매가는 몇 원인가요?',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' 즉 정가의 ' + (disc[2] * 100) + '%로 판매합니다: ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['정가의 85%', 0.85], ['정가의 75%', 0.75], ['정가의 95%', 0.95], ['정가의 65%', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' 대할인 행사에서 원래 가격이 ' + mp + ' 원인 상품을 모두 ' + disc[0] + ' 로 판매합니다. 현재 판매가는 몇 원인가요?',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%이므로 판매가 = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['정가의 80%', 0.8], ['정가의 70%', 0.7], ['정가의 85%', 0.85], ['정가의 75%', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, '원래 가격이 ' + mp + ' 원인 외투를 현재 ' + disc[0] + ' 로 판매하고 있습니다. 손님이 이 외투를 사면 몇 원을 아낄 수 있나요?',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        '아낀 금액 = 정가 × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '정가의 80%'], [0.7, '정가의 70%'], [0.75, '정가의 75%'], [0.85, '정가의 85%'], [0.6, '정가의 60%']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, '원래 가격이 ' + mp + ' 원인 운동화를 현재 ' + sp + ' 원으로 할인하여 판매하고 있습니다. 이 운동화는 정가의 몇 %로 판매하는 셈인가요?',
        pair[1], ['정가의 20%', '정가의 30%', pair[1] === '정가의 80%' ? '정가의 75%' : '정가의 80%'],
        '판매 비율 = 판매가 ÷ 원래 가격 × 100% = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%이므로 즉 ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['정가의 80%', 0.8], ['정가의 90%', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, '1개당 ' + item + ' 정가가 ' + mp + ' 원, ' + nm + ' 이번에 ' + qty + ' 개를 사고 ' + disc[0] + ' 혜택을 받으면 모두 몇 원을 내야 하나요?',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        '전체 가격 = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' 수 ' + p + ' 원을 은행에 예금했을 때 연이율이 ' + r + '%라면, 1년 동안 예금한 후 받을 수 있는 이자는 몇 원인가요?',
        inter + ' 원', [(p + inter) + ' 원', (inter * 10) + ' 원', (inter / 2) + ' 원'],
        '단리 이자 = 원금 × 연이율 × 기간(년) = ' + p + ' × ' + r + '% × 1 = ' + inter + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' 수 ' + p + ' 원을 은행에 2년 정기예금으로 넣었을 때 연이율이 ' + r + '%라면, 만기 시 원금과 이자를 합쳐 모두 몇 원을 찾을 수 있나요?',
        (p + inter) + ' 원', [inter + ' 원', (p + inter / 2) + ' 원', (p + inter * 2) + ' 원'],
        '2년 이자 = ' + p + ' × ' + r + '% × 2 = ' + inter + ' 원, 원리합계 = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' 원입니다.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, '장난감 가게에서 원가 ' + cost + ' 원에 모형 한 상자를 사 와서 ' + prof + '%의 이익을 붙여 팔았습니다. 판매가는 몇 원인가요?',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        '판매가 = 원가 × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, '가게 주인이 ' + cost + ' 원에 상품 하나를 사 와서 재고 정리 때 ' + loss + '% 손해를 보고 팔았습니다. 이 상품의 판매가는 몇 원인가요?',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        '판매가 = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' 한 가족이 식당에서 점심을 먹었는데 음식 원래 가격이 모두 ' + bill + ' 원이고, \'10% 봉사료\'를 추가로 내야 합니다. 계산할 때 모두 몇 원을 내야 하나요?',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        '10% 봉사료 = ' + bill + ' × 10% = ' + (bill * 0.1) + ' 원, 총 계산 금액 = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' 정가가 ' + mp + ' 원이고 현재 정가의 75%로 파는 책가방을 사면서 200원짜리 지폐를 냈습니다. 거스름돈으로 몇 원을 받아야 하나요?',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        '할인된 가격 = ' + mp + ' × 75% = ' + H.money(sp) + ', 거스름돈 = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: '3개 사면 1개 무료', ans: '정가의 75%', w: ['정가의 30%', '정가의 25%', '정가의 67%'], note: '3개 값을 내고 4개를 받음: 3 ÷ 4 = 75% = 정가의 75%' },
        { txt: '4개 사면 1개 무료', ans: '정가의 80%', w: ['정가의 20%', '정가의 75%', '정가의 85%'], note: '4개 값을 내고 5개를 받음: 4 ÷ 5 = 80% = 정가의 80%' },
        { txt: '1개 사면 1개 무료', ans: '정가의 50%', w: ['정가의 10%', '정가의 90%', '정가의 75%'], note: '1개 값을 내고 2개를 받음: 1 ÷ 2 = 50% = 정가의 50%' }
      ]);
      return H.mkQ(1, '슈퍼마켓에서 음료수를 "' + pack.txt + '"(병당 가격 동일) 행사 중입니다. 이 혜택은 정가의 몇 %로 파는 것과 같나요?',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, '백화점 포스터에 \'전 품목 ' + offPct + '% OFF\'라고 적혀 있습니다. 정가가 ' + mp + ' 원인 운동복의 할인된 판매가는 몇 원인가요?',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        '자주 헷갈리는 할인 함정! \'' + offPct + '% OFF\'는 ' + offPct + '%를 깎아 준다는 뜻(즉 ' + (100 - offPct) + '%만 내는 것)이므로 절대 ' + offPct + '%를 곱하면 안 됩니다! 판매가 = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: '\'정가의 몇 %\'와 \'% OFF\'의 구별' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['정가의 80%', 0.8], ['정가의 75%', 0.75], ['정가의 60%', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, '여행 가방 하나를 ' + disc[0] + ' 로 판매하여, 할인된 판매가는 ' + H.money(sp) + ' 입니다. 원래 가격(정가)은 몇 원인가요?',
        mp + ' 원', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' 원'],
        '원래 가격 = 할인 판매가 ÷ 판매 비율 = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' 원입니다.',
        { mode: 'fill', trap: '할인 판매가로 정가 거꾸로 구하기' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['정가의 80%', 0.8, 20], ['정가의 75%', 0.75, 25], ['정가의 70%', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, '양장본 사전 한 권을 ' + disc[0] + ' 로 판매하여 정가보다 ' + save + ' 원 더 싸졌습니다. 이 사전의 정가는 몇 원인가요?',
        mp + ' 원', [H.fmt(H.rd(save / disc[1], 1)) + ' 원', (save * 2) + ' 원', (mp - save) + ' 원'],
        '문제 읽기의 핵심: ' + save + ' 원은 \'할인된 금액\'이므로 할인 폭인 (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%에 해당합니다! 정가 = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' 원입니다.',
        { mode: 'word', trap: '아낀 금액으로 원래 가격 거꾸로 구하기' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, '정가가 ' + mp + ' 원인 패딩 점퍼를 먼저 정가의 80%로 판매하고, 회원은 추가로 정가의 90%를 적용받습니다(\'중복 할인\'). 회원은 최종적으로 몇 원을 내야 하나요?',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        '중복 할인 함정: 정가의 80%에 다시 90%를 적용하면 × 80% × 90% = 72%(정가의 72%)이며, 절대 정가의 70%가 아닙니다! 판매가 = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: '중복 할인(할인에 할인)' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' 수 ' + p + ' 원을 은행에 예금했을 때 연이율이 ' + r + '%일 때, \'반년\' 동안 예금하면 받을 수 있는 이자는 몇 원인가요?',
        inter + ' 원', [(inter * 2) + ' 원', (inter * 12) + ' 원', (p + inter) + ' 원'],
        '숨겨진 시간 함정: \'반년\' = 0.5년(6/12년)! 이자 = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' 원(0.5를 곱하는 것을 절대 빠뜨리지 마세요).',
        { mode: 'fill', trap: '숨겨진 수량: 반년 = 0.5년' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, '정가가 같은 400원짜리 책가방을 네 가게에서 서로 다른 혜택으로 판매하고 있습니다. 어느 가게의 할인 판매가가 【가장 싼가요】?',
        '다 가게: 30% OFF',
        ['가 가게: 정가의 75%', '나 가게: 20% OFF', '라 가게: 정가의 80%에서 25원 추가 할인'],
        '하나씩 계산하면: 가 가게 400×75%=300원, 나 가게 400×80%=320원, 다 가게 400×70%=280원, 라 가게 400×80%−25=295원이므로 다 가게가 가장 쌉니다!',
        { mode: 'mc', trap: '네 가게 할인 방식 비교' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, '가게 주인이 원가 ' + cost + ' 원에 이어폰을 사 와서, 먼저 원가보다 50% 높여 정가를 정한 뒤 정가의 80%로 판매했습니다. 이 이어폰을 팔아 최종적으로 몇 원을 벌었나요? (또는 이익률은 몇 %인가요?)',
        '이익 ' + profit + ' 원(20%)',
        ['이익 ' + (mp - cost) + ' 원(30%)', '손해 ' + profit + ' 원', '이익도 손해도 없음(0원)'],
        '풀이 순서: (1) 정가 = ' + cost + ' × (1 + 50%) = ' + mp + ' 원, (2) 판매가 = ' + mp + ' × 80% = ' + sp + ' 원, (3) 이익 = ' + sp + ' − ' + cost + ' = ' + profit + ' 원(20%).',
        { mode: 'word', trap: '원가→정가→할인→순이익' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, '식당 음식의 원래 가격이 ' + bill + ' 원이고, 회원은 음식 가격을 정가의 80%로 할인받지만 \'10% 봉사료\'는 【원래 가격】을 기준으로 계산합니다. 총 결제 금액은 몇 원인가요?',
        total + ' 원', [(discSp * 1.1) + ' 원', (bill * 0.9) + ' 원', (discSp + 10) + ' 원'],
        '문제 읽기의 함정: 봉사료는 원래 가격 기준으로 계산합니다! 할인된 음식 가격 = ' + bill + ' × 80% = ' + discSp + ' 원, 10% 봉사료 = ' + bill + ' × 10% = ' + svc + ' 원, 총액 = ' + total + ' 원입니다.',
        { mode: 'word', trap: '10% 봉사료는 원래 가격 기준 계산' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, '방정식을 푸세요: ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        '먼저 덧셈·뺄셈 없애기: ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + ', 그다음 곱셈·나눗셈 없애기: x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, '방정식을 푸세요: ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        '양변에 더하기 ' + b + ' 을(를) 더하면 ' + a + 'x = ' + (c + b) + ', 다시 양변 나누기 ' + a + ' 하면 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, '방정식 풀기: x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        '먼저 빼기 ' + b + ' 하면 x/' + a + ' = ' + q + ', 여기에 곱하기 ' + a + ' 하면 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, '방정식 풀기: x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        '먼저 더하기 ' + b + ' 하면 x/' + a + ' = ' + q + ', 여기에 곱하기 ' + a + ' 하면 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, '방정식을 푸세요: ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        '먼저 괄호 전체를 한 묶음으로 보고 양변을 ' + a + ' (으)로 나누면 x + ' + b + ' = ' + (x + b) + ', 따라서 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, '방정식을 푸세요: ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        '양변을 ' + a + ' (으)로 나누면 x − ' + b + ' = ' + (x - b) + ' 이고, 여기에 ' + b + ' 하면 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, '방정식을 푸세요: ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        '먼저 같은 항끼리 모으면: (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', 따라서 x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, '방정식을 푸세요: ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        '먼저 정리하면: ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, '방정식을 푸세요: ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        '양변에 역수 ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, '방정식을 푸세요: (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' 이번에 ' + qty + ' 개의 똑같은 ' + item + ' 와(과) ' + extra + ' 원짜리 필통 1개를 사서 모두 ' + tot + ' 원을 냈습니다. 한 개당 ' + item + ' 의 가격은 얼마인가요? (반드시 방정식을 세워 답하세요)',
        unit + ' 원', [Math.round((tot + extra) / qty) + ' 원', (unit + 2) + ' 원', (tot - extra) + ' 원'],
        '한 개당 ' + item + ' 의 가격을 x원이라 하면: ' + qty + 'x + ' + extra + ' = ' + tot + ', 풀면 x = ' + unit + '. 답: 개당 가격은 ' + unit + ' 원입니다.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, '직사각형 모양 꽃밭의 둘레는 ' + P + ' m이고, 가로는 ' + L + ' m입니다. 세로는 몇 m인가요? (반드시 방정식을 세워 구하세요)',
        W + ' m', [(P - L) + ' m', (P / 2 + L) + ' m', (W + 2) + ' m'],
        '세로를 y m라 하면: 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, '만약 ' + a + 'x − ' + b + ' = ' + c + ' 이라면, \'x + ' + askAdd + '\'의 값은 얼마인가요?',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        '문제 함정! 먼저 x = ' + x + ' 을(를) 구했지만, 문제에서 묻는 것은 x + ' + askAdd + ' 이므로, x만 구하고 멈추면 안 됩니다! 정답 = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'x를 구한 뒤 식에 다시 대입하여 식의 값을 구해야 합니다' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, '방정식을 푸세요: ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        '미지수가 빼기 기호 뒤에 있을 때 절대로 ' + c + ' 와(과) ' + b + ' 을(를) 더하지 마세요! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', 따라서 k = ' + x + '。',
        { mode: 'fill', trap: '미지수가 빼는 수 자리에 있는 경우' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' 모두 ' + a + ' 장의 스티커를 가지고 있는데, ' + p[1] + ' 의 ' + m + ' 배보다 ' + less + ' 장 가지고 있습니다. ' + p[1] + ' 은(는) 스티커를 몇 장 가지고 있나요? (반드시 방정식을 세워 답하세요)',
        b + ' 장', [Math.round((a - less) / m) + ' 장', (a * m - less) + ' 장', (b + 4) + ' 장'],
        '미지수 설정: ' + p[1] + ' 이(가) 가진 스티커를 x장이라 하면: ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (\'적다\'라는 말만 보고 바로 빼면 안 됩니다!).',
        { mode: 'word', trap: '거꾸로 비교하기: B의 N배보다 X만큼 적은 수가 주어졌을 때 B 구하기' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' 와(과) ' + friends + ' 명의 친구와 함께 같은 점심 세트를 주문하고, ' + disc + ' 원 할인 쿠폰을 사용한 뒤 모두 ' + paid + ' 원을 냈습니다. 세트 1개의 원래 가격은 얼마인가요? (반드시 방정식을 세워 답하세요)',
        each + ' 원', [Math.round((paid + disc) / friends) + ' 원', Math.round((paid - disc) / people) + ' 원', (each + 5) + ' 원'],
        '숨은 인원수 함정: \'' + nm + ' 와(과) ' + friends + ' 명의 친구\'이므로 모두 ' + people + ' 명입니다! 세트 1개의 원래 가격을 x원이라 하면: ' + people + 'x − ' + disc + ' = ' + paid + ', 풀면 x = ' + each + '。',
        { mode: 'word', trap: '숨은 수량: 주인공과 친구 N명을 합쳐 모두 N+1명' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, '어떤 사다리꼴의 넓이가 ' + area + ' cm²이고, 아랫변이 ' + b + ' cm이고, 높이는 ' + h + ' cm일 때, 윗변은 몇 cm인가요? (반드시 방정식을 세워 답하세요)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        '윗변을 y cm라 하면: (y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + ', 먼저 2를 곱하면 (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', 풀면 y = ' + a + ' cm。',
        { mode: 'word', trap: '사다리꼴 넓이 공식 거꾸로 풀 때 2 곱하는 것을 잊음' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' 하고 ' + p[1] + ' 이(가) 함께 가진 구슬은 모두 ' + tot + ' 개의 구슬을 가지고 있고, ' + p[0] + ' 의 구슬 수는 ' + p[1] + ' 의 ' + m + ' 배입니다. ' + p[0] + ' 은(는) 구슬을 몇 개 가지고 있나요?',
        (m * b) + ' 개', [b + ' 개', Math.round(tot / m) + ' 개', (m * b - b) + ' 개'],
        '미지수 설정: ' + p[1] + ' 이(가) x개 있다고 하면, ' + p[0] + ' 모두 ' + m + ' x개입니다; x + ' + m + 'x = ' + tot + ' 하면 x = ' + b + '. 문제에서 묻는 것은 【 ' + p[0] + ' 】이므로, 정답은 ' + m + ' × ' + b + ' = ' + (m * b) + ' 개입니다!',
        { mode: 'mc', trap: '합과 배 방정식 + x가 아닌 더 큰 수 묻기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, '방정식을 푸세요: x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        '통분하여 정리하면: 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: '분모가 다른 분수 방정식의 통분 및 정리' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, '연속하는 세 짝수의 합이 ' + tot + ' 일 때, 이 중 【가장 큰】 짝수는 얼마인가요? (반드시 방정식을 세워 답하세요)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        '가장 작은 짝수를 x라 하면, 나머지 두 수는 (x + 2)와 (x + 4)입니다: x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '; 가장 큰 수는 ' + (mid + 2) + '。',
        { mode: 'word', trap: '연속하는 짝수는 2씩 차이나며 가장 큰 수를 묻는 문제' });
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
      return H.mkQ(1, '그림과 같이 직육면체 모양 물통의 가로는 ' + L + ' cm, 세로가 ' + W + ' cm이고, 처음 물의 높이는 ' + h1 + ' cm입니다. 돌 한 개를 완전히 잠기도록 넣었더니 수면의 높이가 ' + h2 + ' cm까지 올라갔습니다. 돌의 부피는 몇 cm³인가요?',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        '돌의 부피 = 물통의 밑넓이 × 올라간 물의 높이 = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, '돌') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, '직육면체 모양 물통의 가로는 ' + L + ' cm, 세로가 ' + W + ' cm이고, ' + n + ' 개의 크기가 같은 유리구슬을 완전히 잠기도록 넣었더니, 물의 깊이가 ' + h1 + ' cm에서 ' + h2 + ' cm로 올라갔습니다. 유리구슬 1개의 평균 부피는 몇 cm³인가요?',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        '먼저 ' + n + ' 개의 전체 부피를 구하면: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³이고, 이를 ' + n + ' (으)로 나누면 1개당 ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' 개의 구슬') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, '계량컵에 원래 물이 ' + v1 + ' mL 있었는데, 쇠구슬 1개를 완전히 잠기도록 넣었더니 물의 눈금이 ' + v2 + ' mL까지 올라갔습니다. 이 쇠구슬의 부피는 몇 cm³인가요?',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³이므로, 쇠구슬의 부피 = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, '수 ' + L + ' 리터(L)를 세제곱센티미터(cm³)로 바꾸세요:', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 L = 1000 mL = 1000 cm³이므로 ' + L + ' L = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, '어항 하나의 들이는 ' + cm3 + ' cm³입니다. 이는 몇 리터(L)와 같나요?', L + ' L',
        [H.fmt(cm3 / 100, 1) + ' L', H.fmt(cm3 / 10, 1) + ' L', cm3 + ' L'],
        cm3 + ' ÷ 1000 = ' + L + ' L입니다.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, '직육면체 모양 물통의 안쪽 크기는 가로 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + Hh + ' cm입니다. 이 물통에는 물을 최대 몇 리터(L)까지 담을 수 있나요?',
        capL + ' L', [(L * W * Hh) + ' L', H.fmt((L * W * Hh) / 100, 1) + ' L', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' L'],
        '들이 = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' L입니다.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, '직육면체 모양 수조의 가로는 ' + L + ' cm, 세로가 ' + W + ' cm이고, 안에 완전히 잠긴 산호 한 덩어리가 있어 이때 물의 깊이가 ' + h2 + ' cm입니다. 산호를 꺼냈더니 물의 깊이가 ' + h1 + ' cm로 낮아졌습니다. 산호의 부피는 몇 cm³인가요?',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        '내려간 물의 부피가 곧 산호의 부피입니다: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, '가로 ' + L + ' cm, 세로가 ' + W + ' cm인 직육면체 모양 물통에 알맞은 양의 물이 들어 있습니다. 여기에 부피가 ' + vol + ' cm³인 금속 덩어리를 물이 넘치지 않고 완전히 잠기게 넣으면, 수면의 높이는 몇 cm 올라가나요?',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        '올라간 높이 = 물체의 부피 ÷ 밑넓이 = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, '【물이 가득 찬】 넘침관에 속이 꽉 찬 나무 인형을 완전히 잠기도록 넣었더니, 넘친 물이 ' + overflow + ' mL 계량컵에 딱 맞게 찼습니다. 이 나무 인형의 부피는 몇 cm³인가요?',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        '물이 가득 찬 통에서 넘친 물의 부피 = 잠긴 물체의 부피 = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, '수 ' + Ltr + ' L의 맑은 물을 가로가 ' + L + ' cm, 세로가 ' + W + ' cm인 빈 직육면체 모양 어항에 부으면, 어항 안 물의 깊이는 몇 cm인가요?',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' L = ' + (L * W * h) + ' cm³이므로, 물의 깊이 = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, '안쪽 한 모서리의 길이가 ' + s + ' cm인 정육면체 모양 플라스틱 상자에는 물을 최대 몇 리터(L)까지 담을 수 있나요?',
        capL + ' L', [(s * s * s) + ' L', (s * 3) + ' L', (capL * 10) + ' L'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' L입니다.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, '\'배수법\'을 사용하여 불규칙한 모양의 돌 부피를 정확히 잴 때, 다음 중 【반드시】 지켜야 하는 조건은 무엇인가요?',
        '돌이 물속에 완전히 잠겨야 합니다',
        ['돌이 물 위에 떠 있어야 합니다', '물통에 물을 가장자리까지 미리 가득 채워 두어야 합니다', '물통이 반드시 정육면체여야 합니다', ],
        '물체가 절반만 물에 잠기면 밀려난 물의 양은 잠긴 부분의 부피와 같아 전체 부피를 잴 수 없으므로, 반드시 완전히 잠기게 해야 합니다.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, '【뚜껑이 없는】 두꺼운 나무 상자를 두께 ' + th + ' cm인 나무판으로 만들었습니다. 바깥쪽에서 잰 가로는 ' + outL + ' cm, 세로가 ' + outW + ' cm, 세로 ' + outH + ' cm입니다. 이 상자의 들이는 몇 cm³인가요?',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        '고난도 함정 문제! \'뚜껑이 없다\'는 것은 바닥에만 나무판이 있고 위쪽은 열려 있다는 뜻입니다: 안쪽 가로 = ' + outL + ' − 2×' + th + ' = 20 cm, 안쪽 세로 = ' + outW + ' − 2×' + th + ' = 15 cm, 안쪽 높이는 두께를 1번만 빼므로 = ' + outH + ' − ' + th + ' = 10 cm! 들이 = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: '뚜껑이 없는 두꺼운 나무 상자 (높이에서 두께를 1번만 빼기)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, '직육면체 모양 종이 상자의 안쪽 크기는 가로 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + Hh + ' cm입니다. 이 상자 안에 한 모서리의 길이가 ' + s + ' cm인 정육면체 쌓기나무를 최대 몇 개까지 넣을 수 있나요?',
        ans + ' 개', [wrong + ' 개', (ans + 4) + ' 개', (ans * 2) + ' 개'],
        '단골 \'모서리별 몫 구하기\' 함정! 전체 부피끼리 바로 나누면 안 됩니다 (그렇게 하면 ' + wrong + ' 개라는 오답이 나옵니다). 각 모서리에 몇 개씩 들어가는지 따로 계산해야 합니다: 가로 11÷3=3개, 세로 7÷3=2개, 높이 8÷3=2층이므로 최대 3 × 2 × 2 = ' + ans + ' 개가 있습니다.',
        { mode: 'mc', trap: '정육면체 쌓기나무를 각 모서리별로 채워 넣기' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, '가로 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + boxH + ' cm인 직육면체 모양 물통에 원래 물의 깊이가 ' + h1 + ' cm였습니다. 큰 돌 하나를 완전히 잠기도록 넣었더니 물통이 가득 차고 ' + overflow + ' mL의 물이 넘쳤습니다. 큰 돌의 부피는 몇 cm³인가요?',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        '가득 참 + 넘침 두 구간 합산 함정: 큰 돌의 부피 = 빈 공간 채운 부피 + 넘친 물의 부피 = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: '가득 차지 않은 물통에 물체를 넣어 물이 넘치는 경우' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, '직육면체 모양 물통의 안쪽 크기가 \'가로 0.5 m\', \'세로 20 cm\'입니다. 모형을 완전히 잠기도록 넣었더니 수면의 높이가 \'' + (dhCm * 10) + ' mm\' 올라갔습니다. 모형의 부피는 몇 cm³인가요?',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        '먼저 단위를 모두 cm로 통일합니다: 0.5 m = 50 cm, ' + (dhCm * 10) + ' mm = ' + dhCm + ' cm이고, 부피 = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'm, cm, mm 세 가지 단위 혼합 사용' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, '가로 ' + L + ' cm, 세로가 ' + W + ' cm인 어항에 원래 물의 깊이가 ' + h1 + ' cm였는데, 부피가 ' + vol + ' cm³인 장식용 돌을 물이 넘치지 않고 완전히 잠기게 넣었더니, 현재 물의 깊이는 몇 cm【까지 올라갔나요】?',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        '문제 함정: \'올라간 높이\'는 ' + dh + ' cm이지만, 문제에서 묻는 것은 \'올라간 뒤\' 현재 물의 깊이이므로 = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: '\'~만큼 올라감\' vs \'~까지 올라감\' 핵심 표현 함정' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, '밑넓이가 100 cm²인 물통의 처음 물의 깊이는 ' + h0 + ' cm입니다. 먼저 큰 공을 넣었더니 물의 깊이가 ' + h1 + ' cm로 올라갔고, 다시 작은 공을 넣었더니 (두 공 모두 잠김) 물의 깊이가 ' + h2 + ' cm입니다. 작은 공의 부피는 몇 cm³인가요?',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        '작은 공을 넣어 물의 높이가 ' + h1 + ' cm에서 ' + h2 + ' cm로 올라갔으므로, 작은 공의 부피 = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (원래 물의 깊이를 빼면 안 됨: ' + h0 + ' cm)。',
        { mode: 'fill', trap: '두 물체를 차례로 넣을 때는 두 번째 물의 높이 변화만 계산하기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, '물이 가득 찬 넘침통에 큰 쇠구슬 1개와 작은 쇠구슬 2개를 넣으면 물이 ' + w1 + ' mL 넘치고, 큰 쇠구슬 1개와 작은 쇠구슬 5개를 넣으면 물이 ' + w2 + ' mL 넘칩니다. 큰 쇠구슬 1개의 부피는 몇 cm³인가요?',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        '두 경우의 차이는 작은 쇠구슬 3개: (' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³, 큰 쇠구슬 = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: '배수법으로 큰 구슬과 작은 구슬의 부피 역산하기' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, '가 수조는 가로 ' + L1 + ' cm, 세로가 ' + W1 + ' cm이고, 물의 깊이는 ' + h1 + ' cm입니다. 이제 가 수조의 물을 가로 ' + L2 + ' cm, 세로가 ' + W2 + ' cm인 빈 나 수조에 모두 부으면, 나 수조의 물의 깊이는 몇 cm인가요?',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        '물의 부피는 변하지 않으므로: ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³, 나 수조의 물의 깊이 = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: '그릇을 옮겨도 물의 부피는 변하지 않음' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, '그림과 같이 원의 지름이 ' + d + ' cm일 때, 이 원의 둘레(원주)를 구하세요. (π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        '원주 = π × 지름 = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, '그림과 같이 원의 반지름이 ' + r + ' cm일 때, 이 원의 둘레(원주)를 구하세요. (π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        '먼저 반지름으로 지름을 구하면: ' + r + ' × 2 = ' + (2 * r) + ' cm, 원주 = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, '둥근 접시의 지름이 ' + d + ' cm일 때, 이 접시의 둘레는 몇 cm인가요? (π = 22/7)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        '지름이 7의 배수이므로 π = 22/7로 약분하면 가장 정확합니다: ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, '원 모양 화단의 반지름이 ' + r + ' m입니다. 화단 가장자리를 따라 철조망을 한 바퀴 두르려면 철조망의 길이는 몇 m여야 하나요? (π = 22/7)',
        c + ' m', [(c / 2) + ' m', (r * 2) + ' m', (c + 22) + ' m'],
        '원주 = 2 × ' + r + ' × 22/7 = ' + c + ' m입니다.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, '어떤 원의 원주가 ' + H.fmt(c) + ' cm일 때, 이 원의 지름은 몇 cm인가요? (π = 3.14)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        '지름 = 원주 ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, '길이가 ' + c + ' cm의 철사로 원 하나를 딱 맞게 만들었을 때, 이 원의 반지름은 몇 cm인가요? (π = 22/7)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        '지름 = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm, 반지름 = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, '자전거 바퀴의 지름이 ' + d + ' cm입니다. 바퀴가 앞으로 ' + turns + ' 바퀴 굴렀을 때, 앞으로 나아간 거리는 모두 몇 m인가요? (π = ' + piLbl + ')',
        H.fmt(distM) + ' m', [H.fmt(H.rd(distM * 100, 1)) + ' m', H.fmt(H.rd(distM / 2, 2)) + ' m', H.fmt(H.rd(distM * 2, 2)) + ' m'],
        '1바퀴 거리 = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' 바퀴 = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' m (단위를 m로 바꾸는 것을 잊지 마세요!).',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, '원의 성질에 대한 다음 설명 중 【옳은】 것은 어느 것인가요?',
        '같은 원 안에서 지름은 반지름의 2배이며, 원에는 무수히 많은 대칭축이 있습니다',
        ['원주율 π의 정확한 값은 딱 3.14입니다', '큰 원의 원주율이 작은 원의 원주율보다 큽니다', '원에는 대칭축이 4개만 있습니다'],
        '원의 크기와 상관없이 원주율 π는 일정한 무한소수(약 3.14159…)이며, 3.14는 어림한 값일 뿐입니다. 또한 원에는 대칭축이 무수히 많습니다.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, '큰 원의 지름이 ' + d1 + ' cm이고, 작은 원의 지름이 ' + d2 + ' cm일 때, 큰 원의 둘레는 작은 원보다 몇 cm 더 긴가요? (π = 22/7)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        '원주의 차 = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, '벽시계의 분침 길이가 ' + r + ' cm입니다. 1시간이 지나는 동안 분침의 끝이 움직인 거리는 몇 cm인가요? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        '분침의 길이는 곧 반지름 ' + r + ' cm이고, 1시간이면 딱 1바퀴를 돕니다: 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, '어떤 원의 반지름을 처음의 ' + k + ' 배로 늘리면, 이 원의 둘레(원주)는 처음의 몇 배가 되나요?',
        k + ' 배', [(k * k) + ' 배', (k * 2) + ' 배', '변하지 않습니다'],
        'C = 2πr이므로 원주는 반지름에 정비례합니다. 반지름이 ' + k + ' 배가 되면 원주도 똑같이 ' + k + ' 배가 됩니다 (넓이가 ' + (k * k) + ' 배가 되는 것입니다!).', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, '길이가 ' + H.fmt(rope) + ' cm의 밧줄로 둥근 나무줄기를 딱 ' + wraps + ' 바퀴 감았습니다. 나무줄기 단면의 지름은 몇 cm인가요? (π = 3.14)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        '먼저 1바퀴 둘레를 구하면: ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm, 지름 = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' 길이가 ' + total + ' cm의 끈으로 원기둥 모양 캔을 ' + wraps + ' 바퀴 감고 나니 ' + extra + ' cm가 남았습니다. 캔 밑면의 지름은 몇 cm인가요? (π = 22/7)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        '먼저 남은 ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm를 빼면; 지름 = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: '남은 끈의 길이를 먼저 뺀 뒤 감은 바퀴 수로 나누기' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, '가로 ' + L + ' cm, 세로가 ' + W + ' cm인 직사각형 색종이에서 【가장 큰】 원을 오려 내려고 합니다. 이 원의 둘레는 몇 cm인가요? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        '가장 큰 원의 지름은 직사각형의 짧은 변(너비 ' + W + ' cm, 긴 변인 ' + L + ' cm가 아님!)에 의해 정해집니다. 원주 = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: '직사각형 안에서 가장 큰 원 오리기 (지름 = 짧은 변)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, '굴림자(거리 측정 바퀴)의 반지름이 ' + r + ' cm입니다. 직선 트랙을 따라 ' + H.fmt(distM) + ' m를 굴러갔다면, 굴림자는 모두 몇 바퀴 돌았나요? (π = 22/7)',
        turns + ' 바퀴', [(turns * 2) + ' 바퀴', H.fmt(turns / 100) + ' 바퀴', (turns + 10) + ' 바퀴'],
        '1바퀴 둘레 = 2 × 35 × 22/7 = 220 cm = 2.2 m, 회전 수 = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' 바퀴 (주의할 점 2가지: 반지름 제시 + m/cm 단위 환산).',
        { mode: 'word', trap: '반지름×2 계산 및 m와 cm 단위 혼용 주의' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, '큰 시계의 분침 길이가 ' + r + ' cm입니다. 오후 2시 00분부터 2시 ' + mins + ' 분까지 분침의 끝이 움직인 거리는 몇 cm인가요? (π = 22/7)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        '지난 시간 ' + mins + ' 분은 곧 ' + H.frac(mins, 60) + ' 바퀴이므로, 거리 = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: '시계의 분 비율을 바퀴 수로 바꾸기' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, '한 변의 길이가 ' + side + ' cm인 정사각형을 딱 맞게 만들었던 철사를 곧게 편 뒤 다시 원 모양으로 만들었습니다. 이 원의 지름은 몇 cm인가요? (π = 22/7)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        '철사의 전체 길이는 변하지 않으므로 = ' + side + ' × 4 = ' + c + ' cm, 원의 지름 = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: '정사각형을 원으로 바꾸어도 둘레는 같음' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, '그림과 같이 한 변의 길이가 ' + s + ' cm인 정사각형 안에 꼭 맞게 들어있는 원이 있습니다. 이 원의 둘레(원주)를 구하세요. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        '안에 꼭 맞는 원의 지름은 정사각형의 한 변의 길이 ' + s + ' cm와 같습니다 (반지름이 아님!). 원주 = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: '정사각형의 한 변 = 내접원의 지름' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, '끈 한 줄로 밑면의 지름이 모두 ' + d + ' cm인 원기둥 모양 음료수 캔 2개를 팽팽하게 한 바퀴 묶으려고 합니다 (매듭 길이 제외). 끈은 최소한 몇 cm 필요한가요? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        '양쪽 끝의 반원 2개를 합치면 딱 원 1개의 둘레(' + H.fmt(H.rd(d * pi, 2)) + ' cm)가 되고, 위아래 두 직선 부분은 각각 지름 1개 길이(2 × ' + d + ' = ' + (2 * d) + ' cm)이므로 모두 합하면 ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: '원기둥 2개 묶기 = 원주 1개 + 지름 2개' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, '원형 운동장에 간격이 ' + gap + ' m인 안쪽 트랙과 바깥쪽 트랙이 있습니다 (안쪽 트랙의 반지름은 20 m). 한 바퀴를 달렸을 때 바깥쪽 트랙은 안쪽 트랙보다 몇 m 더 긴가요? (π = 3.14)',
        H.fmt(diff) + ' m', [H.fmt(H.rd(3.14 * gap, 2)) + ' m', gap + ' m', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' m'],
        '바깥쪽 반지름이 안쪽 반지름보다 ' + gap + ' m 더 길므로, 둘레의 차 = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' m (안쪽 트랙의 반지름 20 m와는 관계없습니다!).',
        { mode: 'word', trap: '동심원의 둘레 차 = 2π × 간격(폭)' });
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
      return H.mkQ(1, '어떤 반원의 지름이 ' + d + ' cm일 때, 이 반원의 【호의 길이】를 구하세요. (지름 제외, π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        '문제에서 \'호의 길이\'만 묻고 있음에 주의하세요: 반원의 호의 길이 = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, '그림과 같이 지름이 ' + d + ' cm인 반원의 【둘레】를 구하세요. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        '반원의 둘레 = 반원의 호의 길이 + 지름 = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '그림과 같이 반원의 반지름이 ' + r + ' cm일 때, 이 반원의 둘레를 구하세요. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        '반원의 둘레 = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (반지름 2개, 즉 지름을 꼭 더해야 합니다!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '그림과 같이 반지름이 ' + r + ' cm인 사분원(원의 1/4)의 둘레를 구하세요. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '사분원의 둘레 = 원주의 1/4 + 반지름 2개 = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, '그림과 같이 운동장 트랙은 가운데 직사각형과 양쪽의 반원 2개로 이루어져 있습니다. 직선 구간의 길이가 ' + straight + ' m이고, 폭(반원의 지름)이 ' + d + ' m일 때, 트랙 한 바퀴의 전체 길이는 몇 m인가요? (π = 22/7)',
        ans + ' m', [(c + straight) + ' m', (c + 2 * straight + 2 * d) + ' m', (2 * (straight + d)) + ' m'],
        '양쪽 반원 2개를 합치면 완전한 원 1개의 둘레(' + d + ' × 22/7 = ' + c + ' m)가 되고, 여기에 위아래 두 직선 구간(' + straight + ' × 2 = ' + (2 * straight) + ' m)을 더하면 모두 ' + ans + ' m입니다 (안쪽 점선 지름은 더하지 마세요!).',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'm') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '원 모양 피자(반지름 ' + r + ' cm)에서 1/4을 잘라 내고 남은 3/4 조각 피자의 둘레는 몇 cm인가요? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '둘레 = 원주의 3/4 + 잘린 부분의 반지름 2개 = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, '중심각이 60°이고 반지름이 ' + r + ' cm인 부채꼴의 호의 길이는 몇 cm인가요? (π = ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 원의 1/6이므로, 호의 길이 = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, '중심각이 120°이고 반지름이 ' + r + ' cm인 부채꼴의 【둘레】는 몇 cm인가요? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 원주의 1/3 = ' + H.fmt(arc) + ' cm이고, 여기에 반지름 2개 ' + (2 * r) + ' cm이므로, 둘레 = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, '아치형 문은 아래쪽 너비가 ' + d + ' cm, 세로 ' + sideH + ' cm인 직사각형과 위쪽 지름이 ' + d + ' cm인 반원으로 이루어져 있습니다. 아치형 문 전체의 바깥쪽 둘레를 구하세요. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        '바깥쪽 둘레에는 반원의 호의 길이(' + H.fmt(arc) + ') + 양쪽 두 직선 변(' + (2 * sideH) + ') + 밑변(' + d + ')= ' + H.fmt(ans) + ' cm입니다(가운데 맞닿은 부분은 중복해서 더하지 않습니다).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, '농부가 곧은 벽에 기대어 울타리를 쳐서 지름이 ' + d + ' m인 반원 모양의 채소밭을 만들려고 합니다(벽에 닿은 쪽은 울타리가 필요 없습니다). 필요한 울타리는 몇 m인가요? (π = 22/7)',
        ans + ' m', [(ans + d) + ' m', (ans * 2) + ' m', (ans + d / 2) + ' m'],
        '지름 부분이 벽에 닿아 있으므로 반원의 호의 길이만 구하면 됩니다: ' + d + ' × 22/7 ÷ 2 = ' + ans + ' m입니다.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, '지름이 모두 ' + d + ' cm인 반원 호 두 개를 끝과 끝을 이어 \'S자 모양\' 곡선을 만들었습니다. 이 곡선의 전체 길이는 몇 cm인가요? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        '똑같은 반원 호 두 개를 합치면 딱 1개의 완전한 원주와 같습니다: ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, '지름이 ' + d + ' cm인 원 모양 종이 카드를 지름을 따라 두 개의 반원으로 잘랐습니다. 두 반원의 둘레의 합은 원래 원주보다 몇 cm 【늘어났나요】?',
        (d * 2) + ' cm', [d + ' cm', '0 cm(둘레의 합은 변하지 않음)', (d / 2) + ' cm'],
        '한 번 자르면 자른 면에 \'지름 2개\'가 새로 생기므로 둘레의 합은 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, '반원 모양 나무판의 반지름이 ' + r + ' cm일 때, 이 나무판의 둘레는 몇 cm인가요? (π = 22/7)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        '6학년 최대 감점 함정! 반원의 둘레에는 반드시 \'지름(2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm입니다(반지름 1개만 더하거나 지름을 더하지 않으면 오답이 됩니다).',
        { mode: 'mc', trap: '반원의 둘레에는 지름(2r)을 반드시 더해야 함' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, '어떤 반원의 둘레가 ' + H.fmt(p) + ' cm일 때, 이 반원의 반지름을 구하세요. (π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        '반원의 둘레 = (π + 2) × r; r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm입니다(절대 바로 π로 나누지 마세요!).',
        { mode: 'word', trap: '반원의 둘레가 주어졌을 때 반지름 거꾸로 구하기 (÷(π+2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' 직선 구간이 90 m이고 양쪽 반원의 지름이 70 m인 표준 트랙을 따라 ' + laps + ' 바퀴 달렸습니다. 모두 몇 【km】를 달렸나요? (π = 22/7)',
        totalKm + ' km', [(400 * laps) + ' km', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' km', H.fmt((400 * laps) / 100, 1) + ' km'],
        '1바퀴 = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 m; ' + laps + ' 바퀴 = ' + (400 * laps) + ' m = ' + totalKm + ' km입니다(m를 km로 바꿀 때 ÷ 1000 하는 것에 주의하세요!).',
        { mode: 'word', trap: '트랙 여러 바퀴 + m를 km로 바꾸는 단위 함정' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, '어떤 무늬는 위쪽의 지름이 ' + D + ' cm인 큰 반원 호 1개와 아래쪽의 지름이 각각 ' + (D / 2) + ' cm인 작은 반원 호 2개로 둘러싸여 있습니다(직선 변은 없습니다). 이 무늬의 둘레는 몇 cm인가요? (π = 22/7)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        '큰 반원 호 = ' + (ans / 2) + ' cm; 작은 반원 호 2개를 합치면 딱 지름이 ' + (D / 2) + ' cm인 원의 원주 = ' + (ans / 2) + ' cm; 전체 둘레 = ' + ans + ' cm!',
        { mode: 'mc', trap: '큰 반원 호 + 작은 반원 호 2개(지름 변 없음)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, '【지름】이 ' + d + ' cm인 원 모양 피자에서 중심각이 90°인 부채꼴을 잘라냈습니다. 이 부채꼴의 둘레는 몇 cm인가요? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        '문제에서 주어진 것은 지름 ' + d + ' cm(반지름 ' + r + ' cm)입니다. 호의 길이 = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm이고, 반지름 2개(모두 ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: '지름이 주어졌을 때 90° 부채꼴의 둘레 구하기' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, '직사각형과 양쪽 반원 2개로 이루어진 표준 트랙의 【바깥쪽 둘레】를 구할 때, 다음 중 옳은 식은 어느 것인가요? (직선 구간의 길이를 L, 반원의 지름을 D라 합니다)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        '트랙 안쪽의 지름 2개는 도형 내부에 있어 바깥쪽 둘레에 포함되지 않으므로 \'완전한 원주 1개(πD) + 직선 구간 2개(2L)\'만 계산하면 됩니다.',
        { mode: 'mc', trap: '바깥쪽 둘레에 안쪽 맞닿은 부분을 중복 계산하지 않기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, '큰 원의 반지름이 14 cm, 작은 원의 반지름이 7 cm인 \'사분원 고리\' 모양 종이 부채의 둘레를 구하세요. (π = 22/7)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        '바깥쪽 호의 길이 = 2×14×22/7÷4 = 22 cm; 안쪽 호의 길이 = 2×7×22/7÷4 = 11 cm; 양쪽 직선 변의 길이는 각각 (14 − 7) = 7 cm이므로 모두 합하면 22 + 11 + 7×2 = ' + ans + ' cm!',
        { mode: 'word', trap: '부채꼴 고리의 둘레 = 바깥쪽 호 + 안쪽 호 + 2×고리 너비' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, '한 변의 길이가 ' + s + ' cm인 정사각형의 네 변을 지름으로 하여 각각 바깥쪽으로 반원 4개를 그려 네 잎 꽃 무늬를 만들었습니다. 이 네 잎 꽃의 【바깥쪽 둘레】를 구하세요. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        '바깥쪽 둘레는 모두 반원 호 4개(= 완전한 원주 2개)로 이루어지며, 정사각형의 네 변은 안쪽에 있으므로 계산하지 않습니다! 둘레 = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: '네 잎 꽃의 바깥쪽 둘레 = 원주 2개(안쪽 정사각형 제외)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, '그림과 같이 원의 반지름이 ' + r + ' cm일 때, 이 원의 넓이를 구하세요. (π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        '원의 넓이 = π × 반지름 × 반지름 = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²입니다(cm로 쓰지 않도록 주의하세요).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, '그림과 같이 원의 지름이 ' + d + ' cm일 때, 이 원의 넓이를 구하세요. (π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        '먼저 반지름을 구하면: ' + d + ' ÷ 2 = ' + r + ' cm; 넓이 = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, '원 모양 연못의 반지름이 ' + r + ' m일 때, 수면의 넓이는 몇 m²인가요? (π = 22/7)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        '넓이 = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, '그림과 같이 반원의 반지름이 ' + r + ' cm일 때, 이 반원의 넓이를 구하세요. (π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        '반원의 넓이 = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm²입니다(넓이를 구할 때는 지름을 더하지 않습니다!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, '그림과 같이 반지름이 ' + r + ' cm인 사분원의 넓이를 구하세요. (π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        '사분원의 넓이 = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, '그림과 같이 동심원 고리에서 큰 원의 반지름이 ' + R + ' cm, 작은 원의 반지름이 ' + r + ' cm일 때, 색칠한 원 고리의 넓이를 구하세요. (π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        '원 고리의 넓이 = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm²입니다(π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, '반지름이 ' + r + ' cm인 원을 똑같은 작은 부채꼴 여러 개로 나누어 직사각형에 가까운 모양으로 이어 붙였습니다. 이 도형의 \'가로\'와 \'세로\'는 각각 무엇에 가까워질까요?',
        '가로 = 원주의 절반(πr), 세로 = 반지름(r)',
        ['가로 = 전체 원주(2πr), 세로 = 반지름(r)', '가로 = 지름(2r), 세로 = 반지름(r)', '가로 = 원주의 절반(πr), 세로 = 지름(2r)'],
        '직사각형 모양으로 이어 붙이면 위아래 두 변은 각각 원주의 절반으로 이루어지므로 가로 = πr, 세로 = r가 되며, 이를 통해 원의 넓이 = πr × r = πr²임을 알 수 있습니다.', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, '원 모양 화단의 원주가 ' + H.fmt(c) + ' m일 때, 이 화단의 넓이는 몇 m²인가요? (π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        '단계: (1) 반지름 = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' m; (2) 넓이 = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, '그림과 같이 정사각형의 한 변의 길이가 ' + s + ' cm이고, 그 안에 가장 큰 원이 꼭 맞게 들어가 있습니다. 회색으로 색칠된 부분의 넓이를 구하세요. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        '색칠한 부분의 넓이 = 정사각형의 넓이 − 원의 넓이 = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, '반지름이 ' + r + ' cm이고 중심각이 ' + deg + ' °인 부채꼴의 넓이를 구하세요. (π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        '부채꼴의 넓이 = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, '그림과 같이 운동장은 가운데 길이가 ' + L + ' 미터, 세로는 ' + d + ' m인 직사각형과 양쪽 반원 2개로 이루어져 있습니다. 운동장 전체의 넓이를 구하세요. (π = 22/7)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        '양쪽 반원을 합치면 반지름이 7 m인 원 1개(154 m²)가 되며 + 가운데 직사각형(' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'm') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, '양 한 마리가 길이가 ' + rope + ' m인 줄에 묶여 평평한 풀밭 한가운데의 말뚝에 매여 있습니다. 이 양이 먹을 수 있는 풀의 최대 넓이는 얼마인가요? (π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        '줄의 길이 ' + rope + ' m가 곧 원의 반지름입니다: 넓이 = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, '어떤 원의 지름이 원래의 ' + k + ' 배로 커지면, 원의 【넓이】는 원래의 몇 배가 되나요?',
        (k * k) + ' 배', [k + ' 배', (k * 2) + ' 배', (k * k * k) + ' 배'],
        '넓이는 반지름(지름)의 제곱에 비례합니다! ' + k + ' 배로 커지면 넓이는 ' + k + ' × ' + k + ' = ' + (k * k) + ' 배가 됩니다(원주와 헷갈려 ' + k + ' 배를 고르지 않도록 주의하세요).',
        { mode: 'mc', trap: '넓이는 반지름의 제곱에 따라 변함(k²배)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, '반지름이 ' + r + ' m인 원 모양 연못 둘레에 너비가 ' + road + ' m인 원 고리 모양의 작은 길을 만들었습니다. 이 길의 넓이는 몇 m²인가요? (π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        '먼저 바깥 원의 반지름 R = ' + r + ' + ' + road + ' = ' + R + ' m; 길의 넓이 = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: '원 고리의 바깥 반지름 = 안쪽 반지름 + 길의 너비' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, '반지름이 ' + r + ' cm인 원의 넓이를 구할 때, ' + H.pick(H.NAMES) + ' 학생이 잘못하여 \'3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + '\'로 계산했습니다. 올바른 답은 잘못 계산한 값보다 몇 cm² 더 큰가요? (π = 3.14)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        '올바른 원의 넓이 = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm²이므로 잘못 계산한 원주보다 ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'r²(넓이)과 2r(원주) 구별하기' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, '원을 똑같이 나누어 직사각형에 가까운 모양으로 이어 붙였더니, 이 도형의 둘레가 원래 원주보다 【 ' + (2 * r) + ' cm 더 길어졌습니다】. 원래 이 원의 넓이는 몇 cm²인가요? (π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        '직사각형 모양으로 이어 붙일 때 더 생기는 양쪽 세로 길이가 바로 \'반지름 2개\'입니다! 따라서 r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm이고, 원의 넓이 = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: '직사각형으로 이어 붙일 때 늘어난 둘레 = 2r로 넓이 역산하기' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, '지름이 ' + d + ' cm인 원 안에 【가장 큰】 정사각형(대각선이 곧 지름)을 그렸습니다. 원 안에서 정사각형을 뺀 나머지 부분의 넓이는 몇 cm²인가요? (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        '원의 넓이 = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²; 원 안의 정사각형은 밑변이 ' + d + ', 높이가 ' + r + ' 인 삼각형 2개로 나눌 수 있으므로 넓이 = ' + d + ' × ' + r + ' = ' + sqArea + ' cm², 남은 넓이 = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: '원 안의 가장 큰 정사각형의 넓이 = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, '길이가 완전히 같은 철사 세 개로 각각 원, 정사각형, 직사각형을 만들었습니다. 어느 도형의 넓이가 【가장 큰가요】?',
        '원', ['정사각형', '직사각형', '세 도형의 넓이가 모두 같습니다'],
        '등주 정리: 둘레가 같을 때 변의 수가 많은 정다각형일수록 넓이가 크며, 원의 넓이가 가장 큽니다(원 > 정사각형 > 직사각형).',
        { mode: 'mc', trap: '둘레가 같을 때 넓이 비교하기(원이 가장 큼)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, '한 변의 길이가 ' + r + ' cm인 정사각형 안에서 서로 마주 보는 두 꼭짓점을 원의 중심으로 하고 반지름을 ' + r + ' cm로 하여 사분원을 각각 하나씩 그렸더니, 두 사분원이 겹쳐서 \'나뭇잎 모양\'의 색칠된 부분이 생겼습니다. 색칠한 나뭇잎 모양의 넓이를 구하세요. (π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        '대표적인 겹친 도형 넓이 문제입니다! 겹친 나뭇잎 부분 = 사분원 2개의 넓이 − 정사각형의 넓이 = 반원의 넓이 − 정사각형의 넓이 = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: '겹친 도형 나뭇잎 넓이(반원 − 정사각형)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, '어떤 정사각형의 넓이가 ' + sq + ' cm²일 때, 이 정사각형의 한 변의 길이를 반지름으로 하여 원을 그리면 이 원의 넓이는 몇 cm²인가요? (π = 3.14)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        '핵심 치환 사고법: 정사각형의 넓이 = 한 변 × 한 변 = r² = ' + sq + ' cm²! r을 구할 필요 없이 바로 원의 넓이 = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'r²을 통째로 대입해 원의 넓이 구하기' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, '버스 한 대가 고속도로에서 ' + d + ' km를 달리는 데 ' + t + ' 시간이 걸렸습니다. 이 버스의 평균 속력은 몇 km/h인가요?',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        '속력 = 거리 ÷ 시간 = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' 속력 ' + v + ' m/s의 빠르기로 육상 트랙을 ' + t + ' 초 동안 달렸습니다. 모두 몇 m를 달렸나요?',
        d + ' m', [(d + v) + ' m', H.fmt(H.rd(t / v, 1)) + ' m', (v + t) + ' m'],
        '거리 = 속력 × 시간 = ' + v + ' × ' + t + ' = ' + d + ' m입니다.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, '여객선 한 척이 ' + v + ' km/h의 속력으로 ' + H.fmt(d) + ' km를 이동하면 몇 시간이 걸릴까요?',
        H.fmt(t) + ' 시간', [H.fmt(t + 1) + ' 시간', H.fmt(d * v) + ' 시간', H.fmt(H.rd(t / 2, 2)) + ' 시간'],
        '시간 = 거리 ÷ 속력 = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' 시간입니다.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, '그림은 ' + H.pick(H.NAMES) + ' 의 자전거 이동 그래프입니다. 도중에 【쉬었던(정지한)】 시간은 몇 분인가요?',
        restMin + ' 분', [Math.round(t1 * 60) + ' 분', Math.round(t3 * 60) + ' 분', '0분'],
        '이동 그래프에서 수평선 부분은 거리가 변하지 않음(정지 및 휴식)을 뜻합니다. ' + t1 + ' 시간부터 ' + t2 + ' 시간까지 총 ' + H.fmt(t2 - t1) + ' 시간 = ' + restMin + ' 분입니다.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, '시간', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, '아래 이동 그래프를 보고, 처음 ' + t1 + ' 시간 동안의 평균 속력은 몇 km/h인지 구하세요.',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        '처음 ' + t1 + ' 시간 동안 간 거리는 ' + d1 + ' km이므로, 속력 = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, '시간', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, '속력 ' + ms + ' m/s를 km/h로 바꾸면:', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1시간 = 3600초, 1 km = 1000 m: ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, '지하철 열차가 ' + kmh + ' km/h의 속력으로 달린다면, 1초에 몇 m(m/s)를 갈까요?',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, '승용차가 ' + v + ' km/h의 속력으로 ' + mins + ' 분 동안 달렸습니다. 모두 몇 km를 달렸을까요?',
        d + ' km', [(v * mins) + ' km', (d * 2) + ' km', (v / mins) + ' km'],
        '먼저 ' + mins + ' 분을 시간으로 바꾸면: ' + mins + '/60 = ' + H.frac(mins, 60) + ' 시간, 거리 = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' km입니다.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'A, B 두 자동차가 서로 ' + d + ' km 떨어진 두 마을에서 동시에 출발하여 마주 보고 달립니다. A 자동차의 속력이 ' + v1 + ' km/h, B 자동차의 속력이 ' + v2 + ' km/h일 때, 몇 시간 후에 두 자동차가 만날까요?',
        t + ' 시간', [(t + 1) + ' 시간', H.fmt(H.rd(d / v1, 1)) + ' 시간', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' 시간'],
        '만나는 데 걸리는 시간 = 전체 거리 ÷ 두 속력의 합 = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' 시간입니다.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, '트럭과 승용차가 같은 정류장에서 동시에 같은 방향으로 출발합니다. 승용차의 속력이 ' + v1 + ' km/h, 트럭의 속력이 ' + v2 + ' km/h，' + t + ' 시간 후 두 자동차 사이의 거리는 몇 km일까요?',
        gap + ' km', [((v1 + v2) * t) + ' km', (v1 - v2) + ' km', (gap + 10) + ' km'],
        '같은 방향으로 갈 때 거리 차 = (속력 차) × 시간 = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' km입니다.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, '네 명의 학생이 100 m 달리기 결승에 참가했습니다. 기록이 다음과 같을 때, 속력이 【가장 빠른】 학생은 누구인가요?',
        '현우: 14.8초',
        ['민수: 15.4초', '도윤: 16.1초', '서준: 15.05초'],
        '거리가 같을 때는 걸린 시간이 짧을수록 속력이 더 빠릅니다! 14.8초가 가장 짧으므로 현우가 가장 빠릅니다.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, '관광버스가 오전 9시 15분에 학교에서 출발하여 오전 10시 45분에 목적지에 도착했습니다. 전체 이동 거리가 ' + d + ' km일 때, 평균 속력은 몇 km/h인가요?',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        '이동 시간 = 10:45 − 9:15 = 1시간 30분 = 1.5시간(1.3시간으로 잘못 계산하지 마세요!); 속력 = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, '자동차 한 대가 A 지점에서 ' + pack.d + ' km 떨어진 B 지점까지 갈 때는 ' + pack.v1 + ' km/h의 속력으로 달리고, 돌아올 때는 같은 길을 따라 ' + pack.v2 + ' km/h의 속력으로 A 지점으로 돌아왔습니다. 왕복 전체 구간의 평균 속력은 몇 km/h인가요?',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        '자주 틀리는 함정 문제! 평균 속력 = 전체 거리 ÷ 전체 시간이므로, 절대로 바로 (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + ' 으로 구하면 안 됩니다! 전체 거리 = ' + (pack.d * 2) + ' km, 전체 시간 = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' 시간, 평균 속력 = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: '왕복 평균 속력 = 전체 거리 ÷ 전체 시간' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' 집에서 걸어서 ' + d + ' m 떨어진 ' + H.pick(H.PLACES) + ' 에서 책을 빌린 뒤 곧바로 같은 길로 집으로 돌아왔습니다. 【왕복】하는 데 총 ' + tMin + ' 분이 걸렸다면, 1분에 평균 몇 m를 걸은 것인가요?',
        ans + ' m/분', [(ans / 2) + ' m/분', (d * 2) + ' m/분', (ans + 20) + ' m/분'],
        '숨은 조건 \'왕복\' = 2번 이동! 전체 거리 = ' + d + ' × 2 = ' + (d * 2) + ' m, 속력 = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' m/분.',
        { mode: 'fill', trap: '숨은 조건: 왕복 거리 × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, '아래 이동 그래프(도중에 1시간 동안 쉬었음)를 보고, 【전체 이동 구간(출발부터 도착까지)】의 평균 속력은 몇 km/h인지 구하세요.',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        '전체 평균 속력의 분모에는 반드시 쉰 시간도 포함해야 합니다! 전체 거리 24 km ÷ 전체 걸린 시간 3시간 = 8 km/h(쉰 시간을 빼면 12 km/h로 잘못 계산하게 됩니다).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, '시간', 'km'), trap: '전체 평균 속력에는 쉰 시간도 포함해야 함' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, '승용차 한 대가 ' + v + ' km/h의 속력으로 1시간 15분 동안 달렸습니다. 모두 몇 km를 달렸을까요?',
        H.fmt(d) + ' km', [H.fmt(H.rd(v * 1.15, 1)) + ' km', (v + 15) + ' km', H.fmt(v * 1.5) + ' km'],
        '시간의 60진법 함정! 1시간 15분 = 1과 15/60 = 1.25시간(절대 1.15시간이 아닙니다!); 거리 = ' + v + ' × 1.25 = ' + H.fmt(d) + ' km입니다.',
        { mode: 'fill', trap: '1시간 15분 = 1.25시간 (1.15가 아님)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, '치타의 달리는 속력은 25 m/s이고, 쾌속정의 속력은 72 km/h입니다. 어느 쪽의 속력이 더 빠른가요? 또 몇 km/h 차이가 나나요?',
        '치타가 더 빠르며, 18 km/h 더 빠릅니다',
        ['쾌속정이 더 빠르며, 47 km/h 더 빠릅니다', '둘 다 빠르기가 같습니다', '치타가 더 빠르며, 10 km/h 더 빠릅니다'],
        '먼저 km/h로 단위를 통일합니다: 치타 = 25 × 3.6 = 90 km/h, 쾌속정 = 72 km/h이므로 치타가 90 − 72 = 18 km/h 더 빠릅니다.',
        { mode: 'mc', trap: 'km/h와 m/s 단위 혼용 비교' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, '트럭이 40 km/h의 속력으로 먼저 출발한 지 ' + H.fmt(leadH) + ' 시간 후에 승용차가 60 km/h의 속력으로 같은 곳에서 같은 길을 따라 뒤쫓아 갔습니다. 승용차가 트럭을 따라잡으려면 몇 시간이 걸릴까요?',
        H.fmt(catchT) + ' 시간', [H.fmt(H.rd(gap / vFast, 1)) + ' 시간', H.fmt(catchT + leadH) + ' 시간', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' 시간'],
        '트럭이 먼저 간 거리는 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km이고, 1시간마다 (60 − 40) = 20 km씩 거리가 줄어듭니다. 따라잡는 데 걸리는 시간 = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' 시간입니다.',
        { mode: 'word', trap: '따라잡기 문제 = 앞선 거리 ÷ 속력 차' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, '길이가 ' + train + ' m인 기차가 ' + v + ' m/s의 속력으로 길이가 ' + bridge + ' m인 다리를 완전히 건너는 데(기차 앞부분이 다리에 진입한 순간부터 끝부분이 다리를 벗어난 순간까지) 모두 몇 초가 걸릴까요?',
        t + ' 초', [(bridge / v) + ' 초', ((bridge - train) / v) + ' 초', (t + 5) + ' 초'],
        '기차의 다리 건너기 대표 문제: 완전히 통과하려면 \'다리 길이 + 기차 길이\'만큼 가야 하므로 = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' m, 시간 = ÷ ' + v + ' = ' + t + ' 초입니다.',
        { mode: 'word', trap: '기차가 다리를 건너는 거리 = 다리 길이 + 기차 길이' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'A, B 두 도시는 300 km 떨어져 있습니다. 두 자동차가 동시에 두 도시에서 출발하여 마주 보고 달려서 2.5시간 후에 만났습니다. A 자동차의 평균 속력이 ' + v1 + ' km/h일 때, B 자동차의 평균 속력은 몇 km/h인가요?',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        '두 자동차의 속력 합 = 300 ÷ 2.5 = 120 km/h, B 자동차의 속력 = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: '만남 문제에서 한 자동차의 속력 거꾸로 구하기' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, '다음 중 \'우각\'(180°보다 크고 360°보다 작은 각)에 해당하는 각은 어느 것인가요?',
        ref + '°', ['90°', '135°', '180°'],
        '우각은 180°보다 크고 360°보다 작은 각입니다. 180°는 평각, 135°는 둔각, 90°는 직각입니다.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, '그림과 같이 두 반직선 사이의 작은 각이 ' + deg + ' °일 때, 바깥쪽 우각 a의 크기를 구하세요:',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        '한 바퀴 = 360°, 우각 a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, '그림과 같이 직선 위의 이웃한 두 각이 각각 ' + deg + ' °와 a일 때, 각 a의 크기를 구하세요:',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        '직선 위의 이웃한 두 각의 합은 평각인 180°입니다: a = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, '그림과 같이 세 반직선이 한 점에서 만나고 있습니다. 그중 두 각이 ' + d1 + ' °와 ' + d2 + ' °일 때, 각 a의 크기를 구하세요:',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        '한 꼭짓점에 모인 각의 합 = 360°(한 바퀴): a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, '한 직각이 반직선 하나에 의해 두 각으로 나뉘었습니다. 그중 한 각이 ' + d + ' °일 때, 다른 한 각은 몇 도인가요?',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        '직각 = 90°, 다른 한 각 = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, '오후 ' + hr + ' 시 정각일 때, 시계의 시침과 분침이 이루는 【작은 쪽의 각】은 몇 도인가요?',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        '시계판의 큰 눈금 한 칸 = 360° ÷ 12 = 30°, ' + hr + ' 시 정각에는 ' + Math.min(hr, 12 - hr) + ' 칸 = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, '다음 각들을 작은 것부터 큰 것 순서대로 나열하세요(모두 맞아야 점수 인정): 평각, 우각, 둔각, 직각',
        '직각 < 둔각 < 평각 < 우각',
        ['직각 < 평각 < 둔각 < 우각', '둔각 < 직각 < 평각 < 우각', '직각 < 둔각 < 우각 < 평각'],
        '직각 = 90° < 둔각 (90°–180°) < 평각 = 180° < 우각 (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, '삼각형의 세 내각 중 두 각이 각각 ' + a + ' °와 ' + b + ' °일 때, 나머지 한 내각은 몇 도인가요?',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        '삼각형의 세 내각의 합 = 180°: 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, '이등변삼각형의 꼭지각이 ' + top + ' °일 때, 두 밑각은 각각 몇 도인가요?',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        '두 밑각의 크기가 같으므로: (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, '사각형의 네 내각 중 세 각이 각각 ' + a + '°, ' + b + ' °와 ' + c + ' °일 때, 나머지 한 내각은 몇 도인가요?',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        '사각형의 네 내각의 합 = 360°: 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? '평각(180°)' : (k === 3 ? '270°(우각)' : '한 바퀴(360°)');
      return H.mkQ(1, k + ' 개의 직각을 합하면 모두 몇 도인가요?', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        '직각 하나는 90°이므로, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: '북쪽', deg: 135, dir: '시계 방향', ans: '남동쪽', w: ['북동쪽', '남서쪽', '동쪽'] },
        { from: '동쪽', deg: 225, dir: '시계 방향', ans: '북서쪽', w: ['남서쪽', '북동쪽', '서쪽'] },
        { from: '남쪽', deg: 135, dir: '반시계 방향', ans: '북동쪽', w: ['북서쪽', '남동쪽', '동쪽'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' 원래 바라보던 방향은 ' + pack.from + '，' + pack.dir + ' 으로 회전한 각도가 ' + pack.deg + '°(' + (pack.deg / 45) + ' 개의 1/8바퀴)일 때, 지금 바라보는 방향은 어느 쪽인가요?',
        pack.ans, pack.w, '45° 돌 때마다 8방위에서 1칸씩 이동하므로, ' + pack.deg + ' °를 돌면 ' + (pack.deg / 45) + ' 칸 이동하여 ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' 각도기로 직각보다 훨씬 큰 【둔각】을 재었는데, 반대쪽 눈금을 잘못 읽어서 "' + wrong + ' °"라고 적었습니다. 이 각의 올바른 크기는 몇 도일까요?',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        '각도기의 안쪽 눈금과 바깥쪽 눈금은 합이 180°입니다! 그림이 둔각이므로 올바른 각도는 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: '각도기 안쪽·바깥쪽 눈금 혼동 오독' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, '각의 한 변을 각도기 안쪽 눈금의 ' + s + ' ° 눈금에 맞추고, 다른 한 변이 안쪽 눈금의 ' + e + ' ° 눈금을 가리키고 있을 때, 이 각은 몇 도인가요?',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        '0° 눈금에 맞추지 않았을 때는 바로 ' + e + ' °라고 읽으면 안 됩니다! 각의 크기 = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: '각도기에서 0°가 아닌 눈금부터 잴 때는 빼기' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, '오전 ' + hr + ' 시 정각일 때, 시침과 분침이 이루는 【우각(180°보다 큰 각)】은 몇 도인가요?',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        '문제를 잘 읽고 【우각】(>180°)을 구하세요! 작은 쪽의 각 = ' + hr + ' × 30° = ' + small + ' °, 우각 = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: '시계에서 작은 각이 아닌 "우각(180°보다 큰 각)" 구하기' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, '보통 반원 각도기로 우각(180°보다 큰 각)을 잴 때, 안쪽의 작은 각을 먼저 재었더니 ' + small + ' °였습니다. 이 우각은 몇 도인가요?',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        '우각을 바르게 구하는 방법: 360° − 작은 각 = 360° − ' + small + '° = ' + (360 - small) + ' ° (180°를 잘못 더하지 않도록 주의하세요!).',
        { mode: 'fill', trap: '우각 = 360° − 작은 각 (180° + 작은 각이 아님)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3시 30분', ans: '75°', w: ['90°', '60°', '105°'], note: '3:30일 때 분침은 6(180°)을 가리키고, 시침은 3과 4의 한가운데(105°)에 있으므로 사이각 = 180° − 105° = 75°입니다(절대 90°가 아닙니다!).' },
        { t: '2시 30분', ans: '105°', w: ['120°', '90°', '115°'], note: '2:30일 때 분침은 6(180°)을 가리키고, 시침은 2와 3의 한가운데(75°)에 있으므로 사이각 = 180° − 75° = 105°입니다' },
        { t: '1시 30분', ans: '135°', w: ['150°', '120°', '145°'], note: '1:30일 때 분침은 6(180°)을 가리키고, 시침은 1과 2의 한가운데(45°)에 있으므로 사이각 = 180° − 45° = 135°입니다' }
      ]);
      return H.mkQ(2, '시계가 "' + pack.t + '"을(를) 가리킬 때, 시침과 분침 사이의 작은 각은 몇 도인가요?',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: '시계에서 30분일 때 시침은 이미 15° 움직였습니다' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, '일직선 위에 이웃한 세 각이 각각 a, 2a, ' + extra + ' °일 때, 각 "2a"의 크기를 구하세요:',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180°이므로 a = ' + a + ' °입니다. 문제에서 묻는 것은 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: '평각 방정식 + a가 아닌 2a 구하기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, '두 직선이 한 점에서 만나 네 개의 각을 이룹니다. 그중 한 예각이 ' + a + ' °일 때, 이웃한 둔각과 맞꼭지각은 각각 몇 도인가요?',
        '이웃한 둔각 ' + (180 - a) + ' °, 맞꼭지각 ' + a + '°',
        ['이웃한 둔각 ' + a + ' °, 맞꼭지각 ' + (180 - a) + '°', '이웃한 둔각 ' + (90 + a) + ' °, 맞꼭지각 ' + a + '°', '둘 다 ' + (180 - a) + '°'],
        '두 직선이 만날 때: 맞꼭지각의 크기는 같고(' + a + ' °), 일직선 위에서 이웃한 두 각의 합은 180°입니다(180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: '맞꼭지각과 이웃한 두 각의 합(180°) 종합' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, '직사각형 모양 종이띠를 접는 선을 따라 위로 접었을 때, 접는 선과 밑변이 이루는 각이 ' + fold + ' °입니다. 접힌 부분의 두 겹 각의 크기가 완전히 같을 때, 덮이지 않고 남은 평각 부분의 각도는 몇 도인가요?',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        '접으면 밑변에 같은 크기의 ' + fold + ' ° 각이 2개 생기므로, 남은 각 = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: '종이접기의 숨은 같은 각(2배한 각 빼기)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, '"도형 쪽매맞춤(Tessellation)"의 뜻으로 가장 알맞은 것은 무엇인가요?',
        '도형으로 평면을 채울 때, 도형 사이에 빈틈도 없고 겹치는 부분도 없다',
        ['도형들이 가지런히 배열되기만 하면 사이에 약간의 빈틈이 있어도 된다', '도형은 모두 정사각형이어야 한다', '도형끼리 서로 겹쳐서 덮어도 된다'],
        '쪽매맞춤의 두 가지 기본 조건: 빈틈없이(빈 공간이 남지 않게) 그리고 겹치지 않게 채우는 것입니다.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['정오각형', '정칠각형', '정팔각형', '정십각형']);
      return H.mkQ(1, '다음 중 한 가지 도형만으로 평면을 【쪽매맞춤할 수 없는】 정다각형은 어느 것인가요?',
        bad, ['정삼각형', '정사각형', '정육각형'],
        '한 각의 크기로 360°를 나누어떨어지게 할 수 있는 정다각형(정삼각형 60°, 정사각형 90°, 정육각형 120°)만 한 가지 도형으로 쪽매맞춤할 수 있습니다!', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, '똑같은 다각형으로 쪽매맞춤을 할 때, 하나의 공통 꼭짓점에 모이는 모든 내각의 합은 몇 도가 되어야 하나요?',
        '360°', ['180°', '270°', '90°'],
        '공통 꼭짓점 둘레를 빈틈이나 겹침 없이 한 바퀴 꽉 채우려면, 모이는 각들의 합이 정확히 한 바퀴 각도인 360°가 되어야 합니다.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, '정삼각형의 한 각은 60°입니다. 정삼각형으로 평면을 쪽매맞춤할 때, 한 꼭짓점에 몇 개의 정삼각형이 모이나요?',
        '6개', ['3번', '4개', '5개'],
        '360° ÷ 60° = 6개입니다.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, '벌집은 정육각형으로 쪽매맞춤되어 있습니다. 정육각형의 한 각이 120°일 때, 한 꼭짓점에 몇 개의 정육각형이 모이나요?',
        '3번', ['4개', '6개', '5개'],
        '360° ÷ 120° = 3개입니다(3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, '다음 중 삼각형의 쪽매맞춤에 대한 설명으로 옳은 것은 어느 것인가요?',
        '세 변의 길이가 모두 다른 삼각형을 포함해 어떤 모양의 삼각형이든 한 가지 도형만으로 쪽매맞춤을 할 수 있다',
        ['정삼각형만 한 가지 도형으로 쪽매맞춤을 할 수 있다', '직각삼각형과 정삼각형만 쪽매맞춤을 할 수 있다', '둔각삼각형은 한 가지 도형만으로 쪽매맞춤을 할 수 없다'],
        '똑같은 임의의 삼각형 2개를 뒤집어 붙이면 평행사변형이 되고, 평행사변형은 반드시 쪽매맞춤을 할 수 있으므로 "모든 삼각형"은 쪽매맞춤이 가능합니다(세 각의 합 180°×2 = 360°)!', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, '다음 네 가지 도형 중 한 가지 도형만으로 평면을 【쪽매맞춤할 수 없는】 것은 어느 것인가요?',
        '원', ['모양이 일정하지 않은 볼록사각형', '사다리꼴', '평행사변형'],
        '모든 사각형(네 각의 합 360°)은 서로 다른 네 각을 한 점에 모아 쪽매맞춤을 할 수 있지만, 원은 가장자리가 곡선이라 서로 맞닿아도 반드시 빈틈이 생겨 쪽매맞춤을 할 수 없습니다.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, '정오각형의 한 각은 108°입니다. 정오각형 3개를 한 꼭짓점에 모으면 몇 도의 빈틈이 남나요?',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°이므로, 360°에서 360° − 324° = 36°만큼 남습니다(4번째를 놓으면 360°를 넘어 겹칩니다). 따라서 한 가지 도형으로 쪽매맞춤할 수 없습니다!', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, '정사각형(한 각 90°) 2개와 정삼각형(한 각 60°) 여러 개를 한 꼭짓점에 모아 함께 쪽매맞춤하려고 합니다. 이 꼭짓점에는 정삼각형이 몇 개 필요한가요?',
        '3번', ['2개', '4개', '1개'],
        '2 × 90° = 180°, 남은 각은 360° − 180° = 180°, 180° ÷ 60° = 정삼각형 3개입니다.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, '정팔각형의 한 각은 135°입니다. 쇼핑몰 바닥 타일의 혼합 쪽매맞춤에서 한 꼭짓점에 정팔각형 2개와 다른 정다각형 1개가 모여 있다면, 그 정다각형은 어떤 모양인가요?',
        '정사각형(한 각 90°)', ['정삼각형(한 각 60°)', '정오각형(한 각 108°)', '정육각형(한 각 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°, 90°에 해당하는 도형은 정사각형입니다!', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, '혼합 쪽매맞춤의 한 꼭짓점에 이미 정육각형(한 각 120°) 2개를 놓았습니다. 360°를 꽉 채우려면 정삼각형(한 각 60°) 몇 개를 더 놓아야 하나요?',
        '2개', ['1개', '3번', '4개'],
        '360° − 2 × 120° = 120°, 120° ÷ 60° = 정삼각형 2개입니다.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, '정사각형의 왼쪽에서 구부러진 모양 한 조각을 잘라 내어 오른쪽으로 【밀기(평행이동)】 하여 붙여서 새 도형을 만들었습니다. 이 새 도형 한 가지만으로 평면을 쪽매맞춤할 수 있을까요?',
        '할 수 있습니다. 왼쪽과 오른쪽의 들어간 부분과 나온 부분이 딱 맞물려 빈틈없이 이어지기 때문입니다',
        ['할 수 없습니다. 더 이상 정다각형이 아니기 때문입니다', '할 수 없습니다. 곡선은 절대 쪽매맞춤할 수 없기 때문입니다', '삼각형과 함께 놓아야만 혼합 쪽매맞춤을 할 수 있습니다'],
        '밀기(평행이동)로 잘라 붙여 만든 도형은 넓이와 맞물리는 모양이 그대로 유지되어 왼쪽과 오른쪽의 요철이 서로 딱 맞물리므로 한 가지 도형만으로 쪽매맞춤할 수 있습니다(에셔의 쪽매맞춤 원리).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, '선생님께서 학생들에게 네 종류의 타일을 나누어 주셨습니다: 가(마름모), 나(직각사다리꼴), 다(세 변의 길이가 모두 다른 삼각형), 라(정오각형). 이 중 한 가지 도형만으로 평면을 쪽매맞춤할 수 있는 것은 모두 【몇 종류】인가요?',
        '3종류(가, 나, 다)', ['1종류(가만 가능)', '2종류(가, 나)', '4종류(모두 가능)'],
        '모든 삼각형과 모든 사각형(마름모, 사다리꼴 포함)은 한 가지 도형만으로 쪽매맞춤할 수 있습니다! 정오각형(108°로 360°가 나누어떨어지지 않음)만 불가능하므로 모두 3종류입니다.',
        { mode: 'mc', trap: '모든 삼각형과 사각형은 쪽매맞춤 가능' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, '정십이각형의 한 각은 150°입니다. 한 꼭짓점에 정십이각형 2개를 모으고 정다각형 1개를 더 채워 딱 맞게 쪽매맞춤을 하려면, 이 정다각형은 무엇인가요?',
        '정삼각형(60°)', ['정사각형(90°)', '정육각형(120°)', '쪽매맞춤할 수 없다'],
        '360° − 2 × 150° = 60°이므로 정삼각형 1개를 딱 맞게 놓을 수 있습니다!',
        { mode: 'mc', trap: '150° × 2 + 60° = 360° 혼합 쪽매맞춤' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, '다음 중 쪽매맞춤에 대한 설명으로 【틀린】 것은 어느 것인가요?',
        '변의 길이가 모두 같은 정다각형만 한 가지 도형으로 평면을 쪽매맞춤할 수 있다',
        ['정육각형과 정삼각형은 함께 혼합 쪽매맞춤을 할 수 있다', '직사각형을 대각선으로 잘라 만든 직각삼각형은 쪽매맞춤을 할 수 있다', '원은 평면 위에서 빈틈없이 쪽매맞춤할 수 없다'],
        '문제를 잘 읽고 【틀린】 보기를 찾으세요! 직사각형, 평행사변형, 일반 사다리꼴과 일반 삼각형은 정다각형이 아니지만 모두 한 가지 도형으로 쪽매맞춤을 할 수 있습니다!',
        { mode: 'mc', trap: '부정형 질문 "틀린 것 찾기"' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, '복도의 길이가 ' + (L / 100) + ' 미터, 세로는 ' + (W / 100) + ' m이고, 한 변의 길이가 ' + s + ' cm인 정사각형 타일로 바닥 전체를 빈틈없이 채우려면 타일이 모두 몇 장 필요한가요?',
        cnt + ' 개', [((L * W) / s) + ' 개', (cnt / 10) + ' 개', (cnt * 10) + ' 개'],
        '먼저 m를 cm로 바꿉니다: 길이 ' + L + ' cm ÷ 30 = ' + (L / s) + ' 장, 세로 ' + W + ' cm ÷ 30 = ' + (W / s) + ' 장, 모두 ' + cnt + ' 장입니다(m와 cm 단위를 섞어 쓰지 않도록 주의하세요!).',
        { mode: 'word', trap: '타일 쪽매맞춤 + m와 cm 단위 변환' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, '어떤 알록달록한 타일은 한 꼭짓점에서 정육각형(120°) 1개, 정사각형(각 90°) 2개, 그리고 알 수 없는 정다각형 1개가 빈틈없이 만나 이루어집니다. 이 알 수 없는 정다각형의 한 각은 몇 도인가요?',
        '60°(정삼각형)', ['90°(정사각형)', '120°(정육각형)', '45°'],
        '360° − 120° − 90° × 2 = 60°이므로 정삼각형입니다!',
        { mode: 'fill', trap: '세 가지 도형의 혼합 쪽매맞춤에서 내각 구하기' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, '평행사변형의 안쪽 각이 각각 ' + a + ' °와 ' + b + ' °입니다. 이 평행사변형으로 쪽매맞춤을 할 때, 한 꼭짓점은 2개의 ' + a + ' ° 각과 몇 개의 ' + b + ' ° 각으로 이루어지나요?',
        '2개', ['1개', '3번', '4개'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360°이므로 2개의 ' + b + ' ° 각이 필요합니다.',
        { mode: 'fill', trap: '평행사변형의 이웃한 두 각(합 180°)으로 360° 만들기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, '다음 중 한 꼭짓점에 모았을 때 360°로 딱 맞게 쪽매맞춤을 【할 수 없는】 정다각형 조합은 어느 것인가요?',
        '정오각형(108°) 2개 + 정팔각형(135°) 1개',
        ['정육각형(120°) 1개 + 정삼각형(60°) 4개', '정팔각형(135°) 2개 + 정사각형(90°) 1개', '정십이각형(150°) 2개 + 정삼각형(60°) 1개'],
        '각 보기의 각의 합을 계산해 보세요: 2×108° + 135° = 351° ≠ 360°(9°의 빈틈이 남음). 나머지 세 보기는 모두 정확히 360°가 됩니다!',
        { mode: 'mc', trap: '여러 정다각형 조합의 내각의 합 360° 확인' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, '가로 120 cm, 세로 90 cm인 게시판에 직각을 낀 두 변의 길이가 각각 30 cm와 15 cm인 합동인 직각삼각형 색종이를 빈틈없이 붙이려고 합니다. 색종이는 모두 몇 장 필요한가요?',
        cnt + ' 장', [(cnt / 2) + ' 장', (cnt * 2) + ' 장', '24장'],
        '직각삼각형 2장을 맞붙이면 30 cm × 15 cm인 직사각형 1개(450 cm²)가 됩니다. 전체 넓이 10800 ÷ 225 = ' + cnt + ' 장 가지고 있습니다.',
        { mode: 'word', trap: '직각삼각형 두 장씩 직사각형 만들어 쪽매맞춤 수 세기' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, '원기둥을 【밑면에 평행하게】 가로로 한 번 자르면, 생기는 단면은 어떤 모양인가요?',
        '밑면과 크기가 같은 원', ['직사각형', '타원', '삼각형'],
        '기둥을 밑면에 평행하게 가로로 자를 때, 단면의 모양과 크기는 반드시 밑면과 완전히 같습니다(원).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, '원기둥을 【밑면에 수직으로】 세로로 한 번 자르면, 생기는 단면은 어떤 모양인가요?',
        '직사각형(또는 정사각형)', ['원', '삼각형', '사다리꼴'],
        '원기둥을 밑면에 수직으로 세로로 자르면, 단면은 마주 보는 변이 같고 네 각이 직각인 직사각형이 됩니다(높이와 자른 밑면의 선분 길이가 같으면 정사각형).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['삼각기둥', '삼각형'], ['오각기둥', '오각형'], ['육각기둥', '육각형']]);
      return H.mkQ(1, '하나의 ' + p[0] + ' 을(를) 밑면에 평행하게 가로로 자르면, 생기는 단면의 모양과 크기는 어떠한가요?',
        '밑면과 크기가 같은 ' + p[1], ['밑면보다 작은 ' + p[1], '직사각형', '원'],
        '각기둥은 위아래 굵기가 일정하므로, 밑면에 평행하게 가로로 자르면 반드시 밑면과 합동인 ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['원뿔', '원'], ['사각뿔', '사각형'], ['삼각뿔', '삼각형']]);
      return H.mkQ(1, '하나의 ' + p[0] + ' 을(를) 밑면에 평행하게 가로로 자르면, 생기는 단면은 어떤 모양인가요? 크기는 밑면과 비교하여 어떠한가요?',
        '밑면과 모양이 같은 ' + p[1] + ' 이지만 넓이는 밑면보다 작습니다',
        ['밑면과 크기가 완전히 같은 ' + p[1], '밑면보다 큰 ' + p[1], '직사각형'],
        '뿔 모양 입체도형은 위로 갈수록 좁아지므로, 밑면에 평행하게 가로로 자르면 모양은 같지만 꼭짓점에 가까워질수록 단면이 작아집니다!', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, '속이 꽉 찬 구를 어느 방향에서든 평평하게 똑바로 자르면, 생기는 단면은 반드시 어떤 모양인가요?',
        '원', ['타원', '반원 모양', '삼각형'],
        '구를 평평하게 자른 단면은 항상 원이며, 그중 구의 중심을 지나는 단면의 넓이가 가장 큽니다.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, '그림과 같은 원기둥의 전개도에서, 옆면을 펼친 직사각형의 "가로"는 원기둥 밑면의 무엇과 같나요?',
        '밑면의 원주', ['밑면의 지름', '밑면의 반지름', '원기둥의 높이'],
        '옆면인 직사각형을 말면 직사각형의 가로가 밑면인 원을 딱 한 바퀴 감싸므로 밑면의 둘레(원주, πd)와 같습니다.',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, '그림과 같이 원기둥 밑면의 지름이 ' + d + ' cm, 높이가 ' + h + ' cm입니다. 옆면을 높이를 따라 잘라 펼쳤을 때, 이 직사각형의 가로는 몇 cm인가요? (π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        '옆면 직사각형의 가로 = 밑면의 둘레(원주) = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, '원기둥 모양 음료수 캔의 밑면의 지름이 ' + d + ' cm, 세로 ' + h + ' cm입니다. 옆면에 상표 종이를 겹치지 않게 한 바퀴 빈틈없이 붙였을 때, 상표 종이의 넓이는 몇 cm²인가요? (π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        '옆넓이 = 밑면의 둘레 × 높이 = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, '원뿔을 꼭짓점에서 밑면의 중심까지 수직으로 자르면 생기는 단면은 어떤 도형인가요?',
        '이등변삼각형', ['원', '직사각형', '사다리꼴'],
        '꼭짓점을 지나도록 원뿔을 세로로 수직으로 자르면 왼쪽과 오른쪽 변의 길이가 같고 밑변이 지름이 되어 항상 이등변삼각형이 됩니다.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, '원기둥의 밑면의 지름이 ' + d + ' cm이고, 옆면을 펼쳤더니 딱 【정사각형】이 되었습니다. 이 원기둥의 높이는 몇 cm인가요? (π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        '옆면의 전개도가 정사각형이므로 \'높이 = 밑면의 둘레\' = ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, '원뿔을 잘라 펼쳤을 때, 전개도는 어떤 두 평면도형으로 이루어져 있나요?',
        '부채꼴 1개와 원 1개', ['삼각형 1개와 원 1개', '직사각형 1개와 원 2개', '부채꼴 2개'],
        '원뿔의 굽은 옆면을 펼치면 부채꼴이 되고, 밑면은 원입니다.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, '다음 중 어떤 입체도형을 밑면에 평행하게 서로 다른 높이로 가로로 잘라도 매번 나오는 단면의 【크기가 완전히 똑같을까요】?',
        '육각기둥', ['사각뿔', '원뿔', '구'],
        '모든 기둥(각기둥, 원기둥)은 위아래 굵기가 일정해서 밑면에 평행하게 어느 높이에서 잘라도 단면이 모두 합동이지만, 뿔과 구는 크기가 달라집니다.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, '원기둥 모양의 햄을 칼로 한 번 【비스듬히 자르면】(밑면과 평행하지 않고 위아래 밑면도 자르지 않음) 생기는 단면은 어떤 모양인가요?',
        '타원', ['원', '직사각형', '사다리꼴'],
        '자주 틀리는 함정: 원기둥을 밑면에 평행하게 잘라야 원이 나오며, 비스듬히 자르면 반드시 타원이 됩니다!',
        { mode: 'mc', trap: '원기둥을 비스듬히 자르면 타원(원 아님)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, '정육면체를 칼로 한 번 곧게 잘랐을 때, 다음 중 【절대 나올 수 없는】 단면 모양은 무엇인가요?',
        '원(또는 칠각형)', ['정삼각형', '직사각형', '육각형'],
        '정육면체는 면이 6개뿐이므로 한 번에 최대 6개의 면만 동시에 지날 수 있고(최대 육각형), 모든 변이 직선이므로 원이나 칠각형은 절대 나올 수 없습니다!',
        { mode: 'mc', trap: '정육면체 단면의 변은 최대 6개이며 모두 직선' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, '직사각형 도화지 1장과 원 모양 조각 2개를 겹치거나 빈틈없이 붙여 원기둥을 만들려고 합니다. 원의 지름이 10 cm일 때, 직사각형 도화지는 어느 것을 골라야 하나요? (π = 3.14)',
        '가로 31.4 cm × 세로 15 cm',
        ['가로 10 cm × 세로 15 cm', '가로 20 cm × 세로 10 cm', '가로 78.5 cm × 세로 10 cm'],
        '직사각형의 한 변이 원주 10 × 3.14 = 31.4 cm와 딱 같아야 합니다(78.5는 원의 넓이 함정, 10은 지름 함정!).',
        { mode: 'mc', trap: '원기둥 전개도 확인: 가로 = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, '길이가 ' + L + ' cm, 세로가 ' + w + ' cm, 세로 ' + h + ' cm인 직육면체 나무 막대를 길이 방향에 수직으로 잘라 2도막으로 나누었을 때, 겉넓이는 모두 몇 cm² 【늘어났나요】?',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        '한 번 자를 때마다 \'새로운 단면 2개\'가 더 생깁니다! 단면의 넓이 = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm²이므로, 늘어난 넓이는 2 × ' + (w * h) + ' = ' + inc + ' cm²입니다(길이 ' + L + ' cm는 함정 정보입니다).',
        { mode: 'fill', trap: '한 번 자르면 단면 넓이 2개 증가' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, '밑면의 반지름이 7 cm인 원기둥 모양 통나무를 가로로 잘라 작은 원기둥 【3도막】으로 나누었을 때, 겉넓이는 처음보다 몇 cm² 늘어났나요? (π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        '이중 함정! 3도막으로 자르려면 \'2번\' 잘라야 하고, 한 번 자를 때마다 원 모양 면이 2개씩 늘어나므로 밑면이 모두 4개 더 생깁니다: 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²!',
        { mode: 'word', trap: '3도막으로 자르기 = 2번 자르기 = 단면 4개 증가' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, '원기둥 모양 케이크의 밑면의 반지름은 10 cm, 높이는 12 cm입니다. 밑면에 수직으로 원의 중심을 지나도록 똑바로 한 번 자를 때, 단면(직사각형)의 넓이는 몇 cm²인가요?',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        '문제 읽기 함정! 원의 중심을 지나도록 똑바로 자르면 직사각형의 가로는 반지름 10 cm가 아니라 \'지름\' 20 cm이고, 높이는 12 cm이므로 단면의 넓이 = 20 × 12 = 240 cm²입니다!',
        { mode: 'fill', trap: '원의 중심을 지나 수직으로 자른 원기둥 단면의 가로 = 지름(2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, '그림과 같이 뚜껑이 있는 원기둥 모양 쇠통의 밑면의 지름은 14 cm, 높이는 ' + h + ' cm입니다. 이 쇠통을 만드는 데 필요한 철판은 모두 몇 cm²인가요? (π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        '옆넓이 = 14 × 22/7 × ' + h + ' = ' + side + ' cm², 위아래 두 밑면 = 2 × (22/7 × 7²) = 308 cm², 겉넓이 = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: '원기둥의 겉넓이 = 옆넓이 + 밑넓이 × 2' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' 도화지로 【뚜껑이 없는】 원기둥 모양 연필꽂이를 만들려고 합니다. 밑면의 지름이 10 cm, 높이가 ' + h + ' cm일 때, 도화지는 적어도 몇 cm² 필요한가요? (π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '\'뚜껑이 없으므로\' 밑면은 1개만 더합니다! 옆넓이 = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm²에 밑면 1개(78.5 cm²)를 더하면 = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: '뚜껑 없는 원기둥은 밑넓이 1개만 더함' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, '정사각형을 중심을 기준으로 한 바퀴(360°) 돌리는 동안 처음 도형과 몇 번 겹치나요(즉, 몇 차 회전대칭인가요)?',
        '4차', ['2차', '1차', '8차'],
        '정사각형은 90° 돌릴 때마다 처음 도형과 한 번씩 겹치므로 360° ÷ 90° = 4차 회전대칭입니다.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, '가로와 세로의 길이가 다른 직사각형은 대칭축이 모두 몇 개이고, 몇 차 회전대칭도형인가요?',
        '대칭축 2개, 2차 회전대칭',
        ['대칭축 4개, 4차 회전대칭', '대칭축 2개, 4차 회전대칭', '대칭축 4개, 2차 회전대칭'],
        '정사각형이 아닌 직사각형은 대각선이 대칭축이 아닙니다! 대칭축은 2개뿐이며 180° 돌릴 때마다 겹치므로 2차 회전대칭입니다.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['정삼각형', 3], ['정오각형', 5], ['정육각형', 6], ['정팔각형', 8]]);
      return H.mkQ(1, p[0] + ' 은(는) 몇 차 회전대칭도형이고, 대칭축이 몇 개인가요?',
        p[1] + ' 차 회전대칭, ' + p[1] + ' 개의 대칭축',
        [p[1] + ' 차 회전대칭, ' + (p[1] * 2) + ' 개의 대칭축', '2차 회전대칭, ' + p[1] + ' 개의 대칭축', '1차, ' + p[1] + ' 개의 대칭축'],
        '정n각형은 반드시 n개의 대칭축이 있고 n차 회전대칭입니다(최소 회전각 = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, '주어진 ' + n + ' 차 회전대칭도형을 회전의 중심을 기준으로 시계 방향으로 최소 몇 도 돌리면 처음 도형과 처음으로 겹칠까요?',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        '최소 겹침 각도 = 360° ÷ 차수 = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, '바람개비 무늬 하나를 중심을 기준으로 시계 방향으로 ' + ang + ' ° 돌릴 때마다 처음 모양과 완전히 겹칩니다. 이 도형은 몇 차 회전대칭도형인가요?',
        fold + ' 차', [(180 / ang) + ' 차', (fold * 2) + ' 차', ang + ' 차'],
        '차수 = 360° ÷ ' + ang + '° = ' + fold + ' 차.', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, '네 각이 직각이 아닌 \'마름모\'의 대칭 성질로 알맞은 것은 무엇인가요?',
        '대칭축 2개, 2차 회전대칭',
        ['대칭축 4개, 4차 회전대칭', '대칭축 0개, 2차 회전대칭', '대칭축 2개, 회전대칭 아님'],
        '마름모의 두 대각선이 곧 2개의 대칭축이며, 180° 돌리면 겹치므로 2차 회전대칭입니다.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, '다음 영어 대문자 중 선대칭도형과 회전대칭도형에 【모두】 해당하는 것은 무엇인가요?',
        good, ['A', 'M', 'S'],
        'A, M은 선대칭만 있고, S는 2차 회전대칭만 있으며, ' + good + ' 은(는) 선대칭과 2차(O는 무수히 많은 차수) 회전대칭을 모두 갖습니다.', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, '다음 영어 대문자 중 【회전대칭은 있지만 대칭축은 없는】 것은 무엇인가요?',
        good, ['H', 'T', 'B'],
        good + ' 은(는) 180° 돌리면 원래 글자와 겹치지만(2차 회전대칭), 어떻게 반으로 접어도 양쪽이 완전히 겹치지 않습니다(대칭축 0개)!', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, '\'등변사다리꼴\'의 대칭 성질에 대한 설명으로 옳은 것은 무엇인가요?',
        '대칭축이 1개 있고, 회전대칭도형이 아니다',
        ['대칭축이 2개 있고, 2차 회전대칭이다', '대칭축이 없고, 2차 회전대칭이다', '대칭축이 1개 있고, 2차 회전대칭이다'],
        '등변사다리꼴은 윗변과 아랫변의 중점을 잇는 선을 따라 접으면 겹치지만(대칭축 1개), 180° 돌리면 위아래가 뒤집히므로 회전대칭이 아닙니다.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, '원은 대칭축이 몇 개인가요?',
        '무수히 많다', ['4개', '2개', '360개'],
        '원의 중심을 지나는 모든 직선은 원의 대칭축이므로 무수히 많습니다.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['이등변삼각형(정삼각형 제외)', '반원', '등변사다리꼴', '정오각별에서 꼭짓점 하나를 자른 도형']);
      return H.mkQ(1, '다음 중 회전대칭도형이 【아닌】 평면도형은 무엇인가요?',
        bad, ['평행사변형', '정육각형', '직사각형'],
        bad + ' 은(는) 360°를 다 돌려야 비로소 처음 도형과 겹치므로(1번뿐), 정의상 회전대칭도형에 속하지 않습니다.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, '홍콩 특별행정구 휘장의 바우히니아(양자형) 무늬는 모양과 크기가 완전히 같은 꽃잎 5장이 시계 방향으로 배열되어 있습니다. 이 무늬는 몇 차 회전대칭도형이고, 대칭축이 있나요?',
        '5차 회전대칭, 대칭축 0개',
        ['5차 회전대칭, 대칭축 5개', '1차, 대칭축 5개', '10차 회전대칭, 대칭축 5개'],
        '같은 방향으로 휘어진 꽃잎 5장은 72° 돌릴 때마다 한 번씩 겹치지만(5차), 꽃잎이 한쪽 방향으로만 휘어 있어 접었을 때 겹치지 않습니다(대칭축 0개)!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, '네 변의 길이가 모두 같지는 않고 네 각이 직각이 아닌 일반적인 \'평행사변형\'의 대칭축 개수와 회전대칭 차수는 각각 얼마인가요?',
        '대칭축 0개, 2차 회전대칭',
        ['대칭축 2개, 2차 회전대칭', '대칭축 2개, 회전대칭 아님', '대칭축 0개, 회전대칭 아님'],
        '시험에서 가장 많이 틀리는 도형 함정! 일반적인 평행사변형은 \'대칭축이 전혀 없지만\'(접어서 겹치지 않음), 180° 돌리면 겹칩니다(2차 회전대칭)!',
        { mode: 'mc', trap: '평행사변형: 대칭축 0개, 2차 회전대칭' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' 이(가) "어떤 도형이든 한 바퀴(360°) 돌리면 원래 자리로 돌아오므로 모든 도형은 회전대칭도형이야."라고 말했습니다. 이 말은 옳을까요?',
        '옳지 않습니다. 회전대칭도형은 한 바퀴 돌리는 동안 【최소 2번】 겹쳐야 합니다',
        ['옳습니다. 모든 도형은 최소 1차 회전대칭입니다', '옳지 않습니다. 대칭축이 있어야만 회전대칭입니다', '옳습니다. 넓이가 변하지 않으면 회전대칭입니다'],
        '수학적 정의: 도형을 한 고정점을 중심으로 한 바퀴(360°) 돌리는 동안 처음 도형과 【2번 이상】 겹쳐야 회전대칭도형이라고 합니다.',
        { mode: 'mc', trap: '회전대칭의 정의: 한 바퀴 안에 2번 이상 겹침' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, '가로 10 cm, 세로 6 cm인 직사각형을 대각선 중 하나를 따라 접었을 때 양쪽 부분이 완전히 겹치나요? 이 대각선은 대칭축인가요?',
        '완전히 겹치지 않으며, 대각선은 직사각형의 대칭축이 【아닙니다】',
        ['두 삼각형이 합동이므로 완전히 겹칩니다', '완전히 겹치며, 직사각형에는 대칭축이 4개 있습니다', '직사각형에는 대칭축이 없으므로 겹치지 않습니다'],
        '대각선이 직사각형을 두 개의 합동인 삼각형으로 나누기는 하지만, 접었을 때 꼭짓점이 어긋나서 겹치지 않습니다! 정사각형의 대각선만 대칭축입니다.',
        { mode: 'mc', trap: '직사각형의 대각선은 대칭축이 아님' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, '다음 중 홍콩 초등수학의 사각형 분류와 대칭성에 대한 설명으로 【옳은】 것은 무엇인가요?',
        '모든 정사각형은 특별한 직사각형이자 마름모이며, 4차 회전대칭도형이기도 하다',
        ['모든 평행사변형에는 대칭축이 없다', '모든 이등변삼각형에는 대칭축이 1개뿐이다', '직사각형은 평행사변형이 아니다'],
        '홍콩 교육과정의 포함 관계 정의에 따르면, 정사각형은 평행사변형에 속하고(대칭축 4개), 정삼각형은 이등변삼각형에 속하므로(대칭축 3개) 첫 번째 보기만 완전히 옳습니다!',
        { mode: 'mc', trap: '홍콩 기하 포함 관계 정의' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, '다음 중 디지털 시계 숫자 카드를 180° 뒤집었을 때에도 처음과 똑같이 읽히는(2차 회전대칭) 것은 어느 것인가요?',
        code, ['828', '151', '639'],
        '0, 1, 8은 180° 돌려도 변하지 않고 6과 9는 180° 돌리면 서로 바뀌므로, ' + code + ' 은(는) 180° 뒤집어도 여전히 ' + code + '!',
        { mode: 'mc', trap: '180° 회전대칭 숫자 구별하기' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, '흰색 칸 4개로 이루어진 정사각형(원래 4차 회전대칭)에서 서로 마주 보는 대각선 방향의 작은 칸 2개를 검은색으로 칠하고 나머지 2칸은 흰색으로 남겼습니다. 색칠한 뒤의 무늬는 몇 차 회전대칭이 되나요?',
        '2차', ['4차', '회전대칭 아님', '3차'],
        '대각선 방향 2칸을 검은색으로 칠하면 90° 돌렸을 때 흰색과 검은색이 서로 바뀌어 겹치지 않고, 180°를 돌려야 겹치므로 4차에서 2차로 줄어듭니다!',
        { mode: 'mc', trap: '색칠하여 회전대칭 겹침 수 바꾸기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, '배지 하나에 안쪽에는 정사각형(4겹 회전대칭), 바깥쪽에는 같은 중심의 정육각형(6겹 회전대칭)이 그려져 있습니다. 배지 전체를 합하면 몇 겹 회전대칭도형일까요?',
        '2차', ['4차', '6겹', '12겹'],
        '전체 무늬가 안쪽과 바깥쪽이 동시에 겹치려면 겹침 수는 4와 6의 최대공약수(4, 6) = 2겹(180° 돌릴 때마다 동시에 겹침)입니다!',
        { mode: 'mc', trap: '동심 이중 무늬의 회전대칭 겹침 수 = 최대공약수' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, '3×3 칸 표에서 왼쪽 위(1행 1열)와 가운데 위(1행 2열)의 2칸이 이미 검게 칠해져 있습니다. 전체 표가 "2겹 회전대칭" 무늬가 되려면 최소 몇 칸을 더 검게 칠해야 할까요?',
        '2칸(오른쪽 아래와 가운데 아래)', ['1칸(가운데 칸)', '3칸', '4칸'],
        '2겹 회전대칭은 중심점 (2,2)를 기준으로 180° 돌렸을 때 대응하는 칸도 모두 검게 칠해야 합니다. (1,1)→(3,3), (1,2)→(3,2)이므로 최소 2칸을 더 칠해야 합니다!',
        { mode: 'mc', trap: '3×3 칸 점대칭 짝짓기' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' 네 번의 수학 쪽지시험 점수가 각각 ' + a + ' 점, ' + b + ' 점, ' + c + ' 점과 ' + d + ' 점일 때, 평균 점수는 몇 점일까요?',
        avg + ' 분', [(avg + 2) + ' 분', (avg - 2) + ' 분', (a + b + c + d) + ' 분'],
        '평균 = 합계 ÷ 자료의 수 = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' 분입니다.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, '어느 서점에서 월요일부터 금요일까지 어린이 잡지를 각각 ' + arr.join(', ') + ' 권 팔았습니다. 이 5일 동안 하루 평균 몇 권을 팔았을까요?',
        H.fmt(ans) + ' 권', [base + ' 권', H.fmt(ans + 1) + ' 권', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' 권'],
        '합계 ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' 권입니다.', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' 명 학생의 평균 몸무게는 ' + avg + ' kg(또는 평균 점수 ' + avg + ' 점)일 때, 이 ' + n + ' 명 학생의 총합은 얼마일까요?',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        '총합 = 평균 × 자료의 수 = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' 국어, 영어, 수학, 사회 네 과목 시험의 평균 점수는 ' + avg + ' 점이고, 국어 ' + s1 + ' 점, 영어 ' + s2 + ' 점, 사회 ' + s3 + ' 점일 때, 수학 점수는 몇 점일까요?',
        s4 + ' 분', [(s4 - 4) + ' 분', (s4 + 4) + ' 분', avg + ' 분'],
        '네 과목 총점 = ' + avg + ' × 4 = ' + (avg * 4) + ' 점, 수학 = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' 분입니다.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' 앞선 3번의 받아쓰기 평균 점수는 ' + curAvg + ' 점입니다. 4번의 받아쓰기 전체 평균 점수를 ' + targetAvg + ' 점으로 올리려면, 4번째 받아쓰기에서 몇 점을 받아야 할까요?',
        need + ' 분', [(targetAvg + 3) + ' 분', (need - 3) + ' 분', (targetAvg * 2 - curAvg) + ' 분'],
        '4번의 목표 총점 = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '; 4번째에 받아야 할 점수 = ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' 분입니다.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, '가 모둠 학생 3명은 평균 80원씩, 나 모둠 학생 2명은 평균 90원씩 기부했습니다. 이 학생 5명 전체의 1인당 평균 기부액은 얼마일까요?',
        ans + ' 원', ['85원', '82원', '86원'],
        '총 기부액 = 3 × 80 + 2 × 90 = 420원, 전체 평균 = 420 ÷ 5 = 84원입니다((80+90)÷2 = 85원으로 계산하면 안 됩니다!).', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, '다섯 명 학생의 키가 모두 138 cm에서 156 cm 사이일 때, 이들의 평균 키로 【알맞은】 것은 다음 중 어느 것일까요?',
        '147 cm', ['135 cm', '158 cm', '138 cm 이하'],
        '평균은 반드시 자료의 가장 작은 값과 가장 큰 값 사이(138 cm에서 156 cm 사이)에 있습니다.', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' 【일주일】 동안 교통비로 모두 ' + tot + ' 원을 썼다면, 하루 평균 교통비는 얼마일까요?',
        avg + ' 원', [H.fmt(H.rd(tot / 5, 1)) + ' 원', (avg + 5) + ' 원', (avg - 5) + ' 원'],
        '숨겨진 수 "일주일 = 7일": ' + tot + ' ÷ 7 = ' + avg + ' 원(5일로 잘못 나누지 않도록 주의하세요).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, '4개 수의 평균은 ' + avg + ' 이고, 여기에 수 ' + add + ' 을(를) 하나 더 추가했을 때, 이 5개 수의 새로운 평균은 얼마일까요?',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        '새로운 합계 = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '; 새로운 평균 = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, '심사위원 5명이 공연에 준 평균 점수는 82점입니다. 가장 높은 점수인 98점을 제외하면, 나머지 심사위원 4명의 평균 점수는 몇 점일까요?',
        newAvg + ' 분', ['80점', '79점', '86점'],
        '5명 총점은 410 − 98 = 312점이고, 나머지 4명의 평균 = 312 ÷ 4 = 78점입니다.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, '가 바구니에는 사과가 ' + b + ' 개, 나 바구니에는 사과가 ' + a + ' 개 들어 있습니다. 가 바구니에서 나 바구니로 사과를 몇 개 옮겨야 두 바구니의 사과 수가 똑같아질까요(평균과 같아질까요)?',
        '4개', ['8개', '2개', '6개'],
        '차이가 8개이므로 차이의 절반(8 ÷ 2 = 4개)을 옮기면 두 바구니 모두 ' + (a + 4) + ' 개!', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, '주스 세 병의 들이가 각각 1.4 L, 1.8 L, 2.2 L입니다. 한 병당 평균 들이는 몇 L일까요?',
        '1.8 L', ['1.6 L', '2.0 L', '5.4 L'],
        '(1.4 + 1.8 + 2.2) ÷ 3 = 5.4 ÷ 3 = 1.8 L입니다.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「含 0 分」必須計入分母！（全港第一平均數陷阱！）
      var n1 = H.pick([12, 16, 20]), n2 = H.pick([18, 22, 26]), n3 = H.pick([20, 24, 28]);
      var sum = n1 + n2 + n3;
      while (sum % 4 !== 0) { n3 += 1; sum = n1 + n2 + n3; }
      var ans = sum / 4;
      var wrong = H.fmt(H.rd(sum / 3, 1));
      return H.mkQ(2, H.pick(H.NAMES) + ' 월요일부터 목요일까지의 줄넘기 횟수 기록은 다음과 같습니다: ' + n1 + ' 회, 0회(휴식), ' + n2 + ' 회, ' + n3 + ' 회. 이 【4일】 동안 하루 평균 줄넘기를 몇 회 했을까요?',
        ans + ' 번', [wrong + ' 번', (ans + 4) + ' 번', sum + ' 번'],
        '시험 단골 함정! "0"도 유효한 자료이므로 3이 아니라 반드시 4(4일)로 나누어야 합니다! (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' 번입니다.',
        { mode: 'mc', trap: '평균을 구할 때 "0"도 자료의 수에 포함하기' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, '모둠 학생 4명 중 1명이 병가로 시험에 【응시하지 않았고】, 나머지 3명의 점수는 80점, 86점, 92점입니다. 시험에 응시한 학생들의 평균 점수는 몇 점일까요?',
        '86점', ['64.5점', '84점', '88점'],
        '병가로 응시하지 않은 학생은 자료의 수에 넣지 않습니다! 응시한 3명으로만 나눕니다: (80 + 86 + 92) ÷ 3 = 86점("0점"과 "결석하여 자료 없음"을 구분하세요).',
        { mode: 'mc', trap: '"결석하여 자료 없음"과 "0점" 구분하기' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, '6학년 남학생은 20명(수학 평균 75점), 여학생은 30명(수학 평균 85점)입니다. 6학년 전체 학생의 수학 평균 점수는 몇 점일까요?',
        ans + ' 분', ['80점', '82점', '79점'],
        '학생 수가 다를 때는 절대로 (75+85)÷2 = 80으로 계산하면 안 됩니다! 총점 = 20×75 + 30×85 = 4050점, 전체 평균 = 4050 ÷ 50 = 81점입니다.',
        { mode: 'word', trap: '집단 크기가 다를 때 두 평균의 중간값으로 구하지 않기' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' 와(과) 친구 3명이 돈을 모아 ' + sum + ' 원짜리 생일 선물을 샀습니다. 한 사람당 평균 얼마씩 내야 할까요?',
        avg + ' 원', [H.fmt(H.rd(sum / 3, 1)) + ' 원', (avg - 4) + ' 원', (avg + 6) + ' 원'],
        '숨겨진 인원수 함정: ' + nm + ' 와(과) 친구 3명을 합하면 모두 4명입니다! 1인당 평균 = ' + sum + ' ÷ 4 = ' + avg + ' 원(3으로 잘못 나누지 마세요).',
        { mode: 'fill', trap: '숨겨진 인원수: 주인공과 친구 N명 = N+1명' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, '선생님께서 학생 5명의 평균 점수를 78점으로 계산하셨는데, 다시 확인해 보니 한 학생의 점수 89점을 74점으로 잘못 적으셨습니다. 바르게 고친 뒤 5명의 올바른 평균 점수는 몇 점일까요?',
        '81점', ['75점', '93점', '80점'],
        '89 − 74 = 15점이 적게 계산되었으므로, 5명에게 똑같이 나누어 주면 한 사람당 15 ÷ 5 = 3점씩 올라갑니다. 올바른 평균 = 78 + 3 = 81점입니다!',
        { mode: 'word', trap: '잘못 적은 자료를 고쳐 평균 다시 구하기' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, '네 수의 평균이 24이고, 그중 두 수는 18과 22이며, 나머지 두 수는 서로 같습니다. 서로 같은 이 두 수는 각각 얼마일까요?',
        '28', ['56', '24', '26'],
        '네 수의 합 = 24 × 4 = 96, 나머지 두 수의 합 = 96 − 18 − 22 = 56, 각각의 수 = 56 ÷ 2 = 28입니다.',
        { mode: 'fill', trap: '평균을 이용해 같은 두 수 거꾸로 구하기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, '낭독 대회에서 심사위원 5명이 각각 94점, 88점, 86점, 84점, 72점을 주었습니다. 대회 규칙에 따라 가장 높은 점수 1개와 가장 낮은 점수 1개를 빼고 최종 평균 점수를 계산할 때, 참가자의 최종 점수는 몇 점일까요?',
        trimAvg + ' 분', ['84.8점', '85점', '87점'],
        '가장 높은 94점과 가장 낮은 72점을 빼면 나머지 3개 점수는 (88 + 86 + 84) ÷ 3 = 86점입니다(나누는 수가 3으로 바뀜에 주의하세요).',
        { mode: 'word', trap: '최고점과 최저점을 뺀 후 자료의 수에서 2 빼기' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, '5개 수의 평균은 ' + mid + ' 이고, 이 중 앞의 3개 수의 평균은 ' + (mid - 4) + ', 뒤의 3개 수의 평균은 ' + (mid + 4) + ' 입니다. 가장 가운데(3번째) 수는 얼마일까요?',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        '심화 사고력 문제: 앞의 3개 수의 합(' + sumF3 + ') + 뒤의 3개 수의 합(' + sumL3 + ')에는 가운데 수가 딱 한 번 더 더해져 있습니다! 가운데 수 = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: '겹치는 수 거꾸로 구하기(앞 3개 합 + 뒤 3개 합 − 5개 합)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['1월', '2월', '3월', '4월', '5월'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, '아래 꺾은선그래프를 보고 판매량이 【가장 많은】 달은 몇 월이며, 모두 몇 개가 팔렸는지 구하세요.',
        '4월, 50개', ['5월, 40개', '2월, 35개', '4월, 45개'],
        '꺾은선그래프에서 가장 높은 점은 4월에 있으며, 세로축 눈금은 50개입니다.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '판매량(개)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['월요일', '화요일', '수요일', '목요일', '금요일'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, '아래 꺾은선그래프는 어느 주 5일 동안의 기온을 나타낸 것입니다. 기온이 【가장 낮은】 요일은 언제일까요?',
        '수요일(18°C)', ['화요일(22°C)', '목요일(24°C)', '금요일(28°C)'],
        '가장 낮은 점은 수요일에 있으며, 기온은 18°C입니다.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '기온(°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['3월', '4월', '5월', '6월', '7월'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, '아래 꺾은선그래프에서 6월의 대출 권수는 3월보다 몇 권 【더 많을까요】?',
        (v2 - v1) + ' 권', [v2 + ' 권', (v2 + v1) + ' 권', (v2 - v1 - 5) + ' 권'],
        '6월 ' + v2 + ' 권 − 3월 ' + v1 + ' 권 = 더 많은 권수: ' + (v2 - v1) + ' 권입니다.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '대출 권수(권)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9시', '10시', '11시', '12시', '13시'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, '아래 쇼핑몰 방문객 수 꺾은선그래프에서 방문객 수가 【가장 빠르게 늘어난】(선분이 가장 가파른) 시간대는 언제일까요?',
        '10시부터 11시까지', ['9시부터 10시까지', '11시부터 12시까지', '12시부터 13시까지'],
        '10시부터 11시까지 15에서 45로 급격히 올라(30 증가) 선분의 기울기가 가장 가파릅니다!',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '사람 수(백 명)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['7월', '8월', '9월', '10월', '11월'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, '아래 아이스크림 판매량 꺾은선그래프를 보고, 이웃한 두 달 사이에서 판매량이 【가장 많이 줄어든】 기간은 언제인가요?',
        '8월부터 9월까지', ['7월부터 8월까지', '9월부터 10월까지', '10월부터 11월까지'],
        '8월부터 9월까지 50에서 20으로 크게 떨어져(30 감소) 감소 폭이 가장 큽니다.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '판매량(상자)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['1주', '2주', '3주', '4주', '5주'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, '아래 식물의 키 꺾은선그래프를 보고, 식물의 키가 【변하지 않은】 기간은 언제인가요?',
        '2주부터 3주까지', ['1주부터 2주까지', '3주부터 4주까지', '4주부터 5주까지'],
        '꺾은선그래프의 수평 선분은 값의 변화가 없음을 나타냅니다(2주와 3주 모두 30 cm).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '높이(cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['1월', '2월', '3월', '4월', '5월'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, '아래 꺾은선그래프를 보고, 1월부터 5월까지 모두 몇 자루의 우산이 팔렸는지 구하세요.',
        '100자루', ['90자루', '110자루', '20자루'],
        '합계 = 10 + 20 + 15 + 25 + 30 = 100자루입니다.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '판매량(자루)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['1월', '2월', '3월', '4월', '5월'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, '아래 꺾은선그래프를 보고, 이 5개월 동안의 월평균 판매량은 몇 개인지 구하세요.',
        '20개', ['100개', '22개', '18개'],
        '합계 12 + 18 + 20 + 24 + 26 = 100개; 평균 = 100 ÷ 5 = 20개입니다.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '판매량(개)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, '아래 전자책 대출량 꺾은선그래프를 보고, 2021년부터 2025년까지의 전체적인 변화 추세는 어떠한가요?',
        '계속 증가함', ['계속 감소함', '증가하다가 감소함', '변화 없음'],
        '값이 해마다 늘어나(15→25→35→42→55) 뚜렷하게 계속 증가하는 추세입니다.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '대출량(천 권)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['8시', '10시', '12시', '14시'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, '아래 기온 꺾은선그래프를 보고, 오전 \'9시\'(8시와 10시의 한가운데)의 기온은 약 몇 °C일지 예상해 보세요.',
        '25°C', ['20°C', '30°C', '22°C'],
        '8시에 20°C, 10시에 30°C이므로 선분의 한가운데(9시)는 약 (20 + 30) ÷ 2 = 25°C로 예상할 수 있습니다.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '기온(°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['월', '화', '수', '목', '금'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, '아래 꺾은선그래프를 보고, 이 5일 동안 가장 높은 기록과 가장 낮은 기록의 차이는 얼마인가요?',
        '36', ['54', '18', '24'],
        '최고 54 − 최저 18 = 차이 36입니다.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '사람 수', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, '꺾은선그래프는 어떤 종류의 자료를 나타내는 데 가장 알맞은가요?',
        '시간의 흐름에 따라 변하는 자료의 추세',
        ['전체에 대한 각 부분의 비율(백분율)', '반별 좋아하는 과일 종류 비교', '전교 남학생과 여학생 수 비교'],
        '꺾은선그래프의 핵심 장점은 연속된 시간 동안의 증가, 감소 및 변화 정도(기울기)를 한눈에 보여주는 것입니다.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['1월', '2월', '3월', '4월'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, '아래 꺾은선그래프를 보고, 2월의 판매량은 1월보다 【몇 % 증가했는지】 구하세요.',
        '25%', ['10%', '20%', '125%'],
        '증가한 백분율 = (50 − 40) ÷ 40 × 100% = 25%입니다. (10개 늘었다고 10%로 답하거나 50을 분모로 쓰지 않도록 주의하세요!)',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '판매량(개)', 60, 15), trap: '꺾은선그래프 + 증가율 구하기(처음 값을 분모로 사용)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['3월', '4월', '5월', '6월'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, '아래 전시회 입장객 수 꺾은선그래프를 보고(세로 눈금의 단위가 \'천 명\'임에 주의하세요), 5월의 입장객 수는 몇 명인가요?',
        '25000명', ['25명', '2500명', '250명'],
        '세로축에 \'(천 명)\'이라고 적혀 있으므로 눈금 25는 25 × 1000 = 25000명을 뜻합니다! 괄호 안의 단위를 놓치지 않도록 주의하세요.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '인원(천 명)', 30, 10), trap: '세로축 단위 배율 \'(천 명)\' 함정' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['3월', '4월', '5월', '6월'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, '아래 꺾은선그래프를 보고, 6월의 판매량은 3월에 비해 몇 개 늘었나요?',
        '15개', ['30개', '35개', '50개'],
        '문제에서 묻는 것은 6월(35)과 3월(20)의 비교입니다: 35 − 20 = 15개입니다. (중간 5월의 최댓값 50은 함정입니다.)',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '판매량(개)', 60, 15), trap: '중간 최댓값을 무시하고 처음과 끝 달만 비교하기' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10시', '11시', '12시', '13시'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, '아래 꺾은선그래프를 보고, 물의 온도가 11시 30°C에서 12시 50°C까지 일정하게 올라간다면 약 몇 시에 40°C가 될까요?',
        '11시 30분', ['11시 15분', '11시 45분', '12시 30분'],
        '40°C는 30°C와 50°C의 딱 한가운데이므로, 시간도 11시와 12시의 한가운데인 11시 30분입니다.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, '물의 온도(°C)', 60, 15), trap: '세로축 중간값으로 가로축 시간 거꾸로 구하기' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + '\'사과, 오렌지, 바나나, 수박\' 네 가지 과일의 판매량을 꺾은선그래프로 그렸더니 선생님이 알맞지 않다고 하셨습니다. 그 이유는 무엇인가요?',
        '과일 종류는 시간의 연속적 변화가 아닌 별개의 항목이므로 막대그래프로 그려야 합니다',
        ['과일 판매량은 수로 나타낼 수 없습니다', '꺾은선그래프는 3개 항목만 그릴 수 있습니다', '판매량은 반드시 원그래프로만 나타내야 합니다'],
        '꺾은선그래프는 연도, 월, 시각처럼 순서대로 이어지는 연속적인 자료에 알맞고, 서로 다른 항목을 비교할 때는 막대그래프를 사용해야 합니다.',
        { mode: 'mc', trap: '항목별 자료에 꺾은선그래프를 잘못 사용하지 않기' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['1월', '2월', '3월', '4월', '5월'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, '아래 꺾은선그래프를 보고, 2월의 판매량은 이 5개월 【전체 판매량】의 몇 %인가요?',
        '25%', ['20%', '30%', '15%'],
        '5개월 전체 판매량 = 15 + 25 + 20 + 10 + 30 = 100개; 2월의 비율 = 25 ÷ 100 × 100% = 25%입니다.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, '판매량(개)', 40, 10), trap: '꺾은선그래프에서 전체에 대한 백분율 구하기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['1월', '2월', '3월', '4월'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, '아래 꺾은선그래프는 어느 가게의 처음 4개월 동안 에코백 판매량을 나타낸 것입니다. 매달 같은 규칙으로 계속 늘어난다면, 6월의 판매량은 몇 개일지 예상해 보세요.',
        '56개', ['48개', '50개', '64개'],
        '매달 일정하게 8개씩 늘어납니다! 문제에서 5월(48개)이 아니라 【6월】을 묻고 있으니 주의하세요: 5월 48개 → 6월 48 + 8 = 56개입니다!',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, '판매량(개)', 48, 12), trap: '한 달 건너뛰어 예상하기(5월이 아닌 6월 묻기)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['1월', '2월', '3월', '4월'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, '아래 꺾은선그래프는 1월부터 4월까지의 저축 금액(단위: 원)을 기록한 것입니다. 1월부터 5월까지 【5개월의 평균 저축액】이 38원이라면, 5월에는 얼마를 저축해야 할까요?',
        '40원', ['38원', '45원', '35원'],
        '5개월 총 저축액 = 38 × 5 = 190원; 처음 4개월 합계 30 + 40 + 35 + 45 = 150원; 5월 = 190 − 150 = 40원입니다.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, '저축액(원)', 50, 10), trap: '꺾은선그래프와 평균을 결합해 거꾸로 구하기' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, '아래 원그래프는 6학년 학생들이 가장 좋아하는 운동의 비율을 나타낸 것입니다. \'배드민턴\'을 좋아하는 학생은 전체의 몇 %인가요?',
        x + '%', ['20%', '30%', '75%'],
        '원그래프 전체는 100%이므로 배드민턴 = 100% − 35% − 25% − 15% = 25%입니다.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: '축구공', val: a, txt: a + '%' }, { name: '농구공', val: b, txt: b + '%' }, { name: '수영', val: c, txt: c + '%' }, { name: '배드민턴', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, '아래 원그래프는 학생 ' + tot + ' 명이 등교할 때 이용하는 교통수단을 나타낸 것입니다. \'버스\'를 타고 등교하는 학생은 몇 명인가요?',
        ans + ' 명', [(tot * p1 / 100) + ' 명', p2 + ' 명', (ans + 20) + ' 명'],
        '버스가 25%를 차지하므로: ' + tot + ' × 25% = ' + ans + ' 명입니다.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: '도보', val: p1, txt: '40%' }, { name: '버스', val: p2, txt: '25%' }, { name: '지하철', val: p3, txt: '20%' }, { name: '통학버스', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, '원그래프에서 전체의 ' + pct + '%를 차지하는 부채꼴의 중심각은 몇 도인가요?',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        '중심각 = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, '원그래프에서 어떤 항목의 부채꼴 중심각이 ' + pair[0] + ' °일 때, 이 항목은 전체의 몇 %인가요?',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, '아래 원그래프는 도서관 도서 분포를 중심각으로 나타낸 것입니다. \'만화\'가 차지하는 부채꼴의 중심각은 몇 도인가요?',
        x + '°', ['60°', '120°', '100°'],
        '중심각의 합은 360°이므로 360° − 120° − 90° − 60° = 90°입니다.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: '동화', val: a, txt: '120°' }, { name: '과학', val: b, txt: '90°' }, { name: '역사', val: c, txt: '60°' }, { name: '만화', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, '학생 ' + tot + ' 명의 방과 후 활동을 나타낸 원그래프에서 \'미술반\' 부채꼴의 중심각이 딱 직각(90°)입니다. 미술반에 참여하는 학생은 몇 명인가요?',
        ans + ' 명', [(tot / 2) + ' 명', '90명', (ans + 10) + ' 명'],
        '90° ÷ 360° = 1/4 (25%)이므로 ' + tot + ' × 1/4 = ' + ans + ' 명입니다.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, '아래 원그래프는 손님 ' + tot + ' 명이 주문한 음료를 기록한 것입니다. \'밀크티\'를 고른 사람은 \'커피\'를 고른 사람보다 몇 명 더 많나요?',
        diff + ' 명', ['25명', (tot * 0.45) + ' 명', (tot * 0.65) + ' 명'],
        '두 항목의 차이는 45% − 20% = 25%이므로 사람 수의 차 = ' + tot + ' × 25% = ' + diff + ' 명입니다.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: '밀크티', val: 45, txt: '45%' }, { name: '레몬티', val: 25, txt: '25%' }, { name: '커피', val: 20, txt: '20%' }, { name: '기타', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, '하나의 원그래프가 세 부분으로 나뉘어 있습니다. 가는 1/2, 나는 1/3, 다는 나머지 부분을 차지할 때, 다는 원그래프 전체의 얼마인지 기약분수로 나타내세요.',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, '전체 ' + tot + ' 부의 설문지를 나타낸 원그래프에서 \'매우 만족\'의 중심각이 ' + deg + ' °일 때, \'매우 만족\'을 고른 설문지는 몇 부인가요?',
        ans + ' 부', [deg + ' 부', (tot - ans) + ' 부', (ans * 2) + ' 부'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' 부입니다.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, '화분 60개(장미 15개, 튤립 25개, 국화 20개)를 원그래프로 나타내려고 합니다. \'튤립\' 부채꼴의 중심각은 몇 도로 그려야 하나요?',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, '원그래프에서 동화책이 35%, 만화책이 25%를 차지한다면, 이 두 종류의 책은 전체 도서의 얼마인지 기약분수로 나타내세요.',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, '원그래프의 가장 주된 역할은 무엇을 나타내는 것인가요?',
        '전체에 대한 각 부분의 비율(백분율 또는 분수)',
        ['매일의 기온 변화 추세', '각 사람의 정확한 키 수치 나열', '서로 다른 두 학교의 전체 학생 수 비교'],
        '원그래프는 원 전체가 전체(100%)를 나타내어, 각 항목이 차지하는 비율을 한눈에 알아볼 수 있습니다.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, '아래 원그래프에서 ‘지하철’을 타고 등교하는 학생이 ' + part + ' 명일 때, 전체 학년 학생은 모두 몇 명인가요?',
        tot + ' 명', [(part * 3) + ' 명', H.fmt(part * 0.25) + ' 명', (tot + part) + ' 명'],
        '전체 학생 수 거꾸로 구하기: 지하철이 차지하는 25%가 ' + part + ' 명에 해당하므로, 전체 학생 수 = ' + part + ' ÷ 25% = ' + tot + ' 명입니다!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: '도보', val: 40, txt: '40%' }, { name: '지하철', val: 25, txt: '25%' }, { name: '버스', val: 20, txt: '20%' }, { name: '통학버스', val: 15, txt: '15%' }]), trap: '하나의 부채꼴로 전체 수 거꾸로 구하기' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, '아래 원그래프에서 ‘동화책’(45%)을 고른 학생이 ‘과학책’(25%)을 고른 학생보다 ' + diff + ' 명 더 많을 때, 설문에 참여한 학생은 모두 몇 명인가요?',
        tot + ' 명', [(diff * 4) + ' 명', (diff * 2) + ' 명', (tot / 2) + ' 명'],
        '백분율의 차 = 45% − 25% = 20%이고, 이것이 ' + diff + ' 명에 해당하므로, 전체 학생 수 = ' + diff + ' ÷ 20% = ' + tot + ' 명입니다!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: '동화책', val: 45, txt: '45%' }, { name: '과학책', val: 25, txt: '25%' }, { name: '만화', val: 20, txt: '20%' }, { name: '기타', val: 10, txt: '10%' }]), trap: '두 부채꼴의 사람 수 차이를 이용해 전체 수 구하기' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, '가 학교의 원그래프에서는 여학생이 60%를 차지하고, 나 학교의 원그래프에서는 여학생이 50%를 차지합니다. ' + H.pick(H.NAMES) + ' 은(는) “가 학교 여학생 수가 반드시 나 학교보다 많다.”라고 단정했습니다. 이 말은 옳은가요?',
        '옳지 않다. 가 학교와 나 학교 각각의 전체 학생 수를 알 수 없기 때문이다.',
        ['옳다. 60%가 50%보다 크기 때문이다.', '옳다. 두 원그래프의 넓이가 같기 때문이다.', '옳지 않다. 나 학교의 여학생이 반드시 더 많다.'],
        '대표적인 개념 함정입니다! 만약 가 학교 전체 학생이 100명(여학생 60명)이고 나 학교 전체 학생이 500명(여학생 250명)이라면, 오히려 나 학교 여학생이 더 많습니다! 전체 수를 모르면 실제 인원수를 비교할 수 없습니다.',
        { mode: 'mc', trap: '전체 수를 모르면 원그래프의 백분율만으로 실제 수를 비교할 수 없음' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, '원그래프가 지름 하나에 의해 위아래 두 반원으로 똑같이 나뉘어 있습니다. 위쪽 반원은 모두 ‘식비’(50%)이고, 아래쪽 반원은 ‘교통비(' + p + '%)’와 ‘저축’ 두 부분으로 나뉩니다. ‘저축’은 전체의 몇 %인가요?',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        '지름이 원을 똑같이 반으로 나누므로 아래쪽 반원은 50%입니다. 따라서 저축 = 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: '지름의 이등분으로 숨겨진 50% 조건' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, '한 원그래프가 네 부분으로 나뉘어 있습니다. 가는 1/4, 나는 35%, 다의 중심각은 72°이고, 라는 나머지 부분을 차지합니다. 라는 전체의 몇 %인가요?',
        '20%', ['25%', '18%', '30%'],
        '모두 백분율로 통일해 바꾸면: 가 1/4 = 25%, 다 72° ÷ 360° = 20%입니다. 따라서 라 = 100% − 25% − 35% − 20% = 20%입니다!',
        { mode: 'mc', trap: '분수, 백분율, 중심각이 섞여 있을 때 단위 통일해 환산하기' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, '원그래프에서 ‘수영’은 20%, ‘구기 종목’은 35%를 차지합니다. ‘수영’을 선택한 학생이 ' + cntA + ' 명일 때, ‘구기 종목’을 선택한 학생은 몇 명인가요?',
        cntB + ' 명', [(cntA * 5) + ' 명', (cntA + 15) + ' 명', (cntB + 10) + ' 명'],
        '먼저 전체 학생 수는 ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' 명이고, 다음으로 구기 종목은 ' + (cntA * 5) + ' × 35% = ' + cntB + ' 명입니다.',
        { mode: 'word', trap: '가 부채꼴로 나 부채꼴의 사람 수 구하기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, '아빠의 월급은 ' + salary + ' 원입니다. 지출 원그래프에서 집세는 40%, 식비는 30%, 잡비는 15%이고, 나머지는 모두 저축합니다. 아빠가 매달 저축하는 금액은 얼마이고, 저축 부채꼴의 중심각은 몇 도인가요?',
        saveAmt + ' 원, 54°', [(saveAmt * 2) + ' 원, 108°', saveAmt + ' 원, 15°', (salary * 0.25) + ' 원, 90°'],
        '저축은 100% − 40% − 30% − 15% = 15%를 차지하므로 저축액 = ' + salary + ' × 15% = ' + saveAmt + ' 원이고, 중심각 = 360° × 15% = 54°입니다.',
        { mode: 'word', trap: '금액과 중심각을 함께 묻는 문제' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, '가 학교의 전체 학생은 400명이고 원그래프에서 안경을 쓴 학생은 35%입니다. 나 학교의 전체 학생은 500명이고 안경을 쓴 학생은 30%입니다. 어느 학교의 안경 쓴 학생이 더 많고, 몇 명 더 많은가요?',
        '나 학교가 10명 더 많다', ['가 학교가 5명 더 많다', '가 학교가 20명 더 많다', '두 학교가 같다'],
        '가 학교: 400 × 35% = 140명, 나 학교: 500 × 30% = 150명입니다. 나 학교는 백분율이 더 낮지만 전체 학생 수가 많아 실제로는 오히려 10명 더 많습니다!',
        { mode: 'word', trap: '두 원그래프의 전체 수를 반영해 실제 사람 수 비교하기' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, '아래 판매량 막대그래프를 보면 가 브랜드가 나 브랜드보다 훨씬 높아 보입니다. 이 그래프에서 【오해를 부르는】 점은 무엇인가요?',
        '세로축이 0부터 시작하지 않고(90부터 시작) 두 값의 차이를 과장했다',
        ['숫자 표시를 적지 않았다', '막대의 색깔이 너무 선명하다', '가로축 항목이 너무 적다'],
        '세로축이 90부터 시작하여, 98과 92(실제 차이는 6뿐)가 눈으로 보기에 4배나 차이 나는 것처럼 보입니다!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['가 브랜드', '나 브랜드', '다 브랜드'], [98, 92, 95], 90, 100, '만족도') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, '학교에서 6학년 A반부터 E반까지 다섯 개 반의 자선 모금 총액을 비교하려고 합니다. 어떤 통계 그래프를 사용하는 것이 가장 알맞을까요?',
        '막대그래프', ['꺾은선그래프', '원그래프', '그림그래프(정확한 금액을 나타낼 수 없다)'],
        '막대그래프는 서로 다른 독립적인 항목의 구체적인 수량 크기를 분명하게 비교하는 데 가장 알맞습니다.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, '기상청에서 홍콩의 1월부터 12월까지 연중 평균 기온의 변화 추세를 나타내려고 합니다. 어떤 통계 그래프를 사용하는 것이 가장 알맞을까요?',
        '꺾은선그래프', ['원그래프', '복합 막대그래프', '그림그래프'],
        '시간의 흐름에 따른 상승/하락 추세를 나타낼 때는 꺾은선그래프가 가장 좋습니다.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, '아빠가 집세, 식비, 교통비, 저축이 각각 매달 총수입에서 차지하는 백분율을 한눈에 보려고 합니다. 어떤 통계 그래프를 사용하는 것이 가장 알맞을까요?',
        '원그래프', ['꺾은선그래프', '그림그래프', '히스토그램'],
        '원그래프는 각 부분이 전체 100%에서 차지하는 비율 분포를 나타내는 데 주로 쓰입니다.', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, '생활지도부에서 하나의 그래프 안에 1학년부터 6학년까지 각 학년의 ‘남학생’과 ‘여학생’ 방과 후 활동 참여 인원수를 비교하려고 합니다. 가장 알맞은 그래프는 무엇인가요?',
        '복합 막대그래프', ['단일 꺾은선그래프', '원그래프', '단일 그림그래프'],
        '복합 막대그래프는 각 학년마다 남학생과 여학생 두 자료를 나란히 나타내어 집단 간 비교가 편리합니다.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, '세로축이 100부터 시작하는 아래 막대그래프를 보고, 가 상점과 나 상점의 실제 판매량은 몇 개만 차이 나는지 구하세요.',
        (v1 - v2) + ' 벌의', [v1 + ' 벌의', ((v1 - v2) * 3) + ' 벌의', '100개'],
        '막대의 높이 차이에 속지 마세요! 실제 값을 직접 읽으면: ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' 개 살 수 있습니다.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['가 지점', '나 지점', '다 상점'], [v1, v2, v2 + 2], 100, 112, '판매량(개)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, '어느 광고의 그림그래프에서 ‘우리 회사 판매량’을 나타내는 자동차 그림을 ‘경쟁사’보다 2배 크게 그리고, 옆에는 ‘자동차 1대는 100대를 나타냄’이라고만 적혀 있습니다. 이 그림 표현에는 어떤 문제가 있나요?',
        '그림 크기가 일정하지 않아 시각적 넓이로 우리 회사 판매량을 과장했다',
        ['자동차 1대가 100대를 나타내는 것은 너무 크다', '가로 방향으로 배열해야 한다', '자동차 그림이 너무 복잡하다'],
        '그림그래프의 모든 그림은 크기가 완전히 같아야 합니다. 그렇지 않으면 큰 그림이 더 많은 수량을 나타낸다고 독자를 오해하게 만듭니다.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, '광고에서 원그래프를 기울여 입체(3D) 효과로 그리고, 자사 제품의 부채꼴을 가장 앞쪽에 배치했습니다. 이러한 방식은 어떤 시각적 오해를 불러일으키나요?',
        '앞쪽 부채꼴이 시각적으로 커 보여 실제보다 비율이 더 커 보이게 한다',
        ['백분율의 합이 100%보다 커지게 한다', '중심각을 잴 수 없게 만든다', '아무런 오해도 주지 않는다'],
        '입체 원근감 때문에 보는 사람과 가까운 앞쪽 부채꼴이 더 두껍고 넓게 보여, 광고에서 시장 점유율을 과장할 때 자주 쓰입니다.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, '한 꺾은선그래프의 가로축에 ‘2015년, 2020년, 2021년, 2022년’이 같은 간격으로 표시되어 있습니다. 이 표시 방법에는 어떤 문제가 있나요?',
        '가로축의 시간 간격이 고르지 않아(앞부분은 5년 간격, 뒷부분은 1년 간격) 변화의 기울기를 왜곡한다',
        ['연도가 너무 적어서 꺾은선그래프를 그릴 수 없다', '2022년부터 거꾸로 배열해야 한다', '완벽하게 옳으며 아무 문제가 없다'],
        '꺾은선그래프의 가로축은 반드시 같은 시간 눈금 간격으로 배열해야 하며, 그렇지 않으면 기울기가 증가 속도를 정확히 보여 줄 수 없습니다.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, '한 복합 막대그래프에 파란색과 빨간색 두 묶음의 막대가 그려져 있지만, 그래프 전체에 ‘범례’도 없고 세로축 단위도 없습니다. 독자는 어떤 어려움을 겪게 될까요?',
        '파란색과 빨간색 막대가 각각 무엇을 나타내는지, 그리고 자료의 실제 단위가 무엇인지 알 수 없다',
        ['어느 막대가 더 높은지 판단할 수 없다', '막대의 너비가 반드시 틀렸을 것이다', '계산기를 사용할 수 없다'],
        '완전한 통계 그래프에는 반드시 제목, 축 이름(단위 포함), 그리고 범례(복합 그래프)가 있어야 합니다.', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, '홍콩의 주요 5개 유원지 연간 입장객 수(12만 명에서 48만 명 사이)를 나타내려고 할 때 가장 알맞은 그래프는 무엇인가요?',
        '눈금 한 칸이 5만 명 또는 10만 명을 나타내는 막대그래프', ['그림 하나가 1명을 나타내는 그림그래프', '눈금 한 칸이 10명을 나타내는 막대그래프', '눈금을 표시하지 않은 원그래프'],
        '자료의 수가 클 때는 알맞은 눈금 크기(예: 한 칸이 5만 명)를 사용한 막대그래프가 적당합니다.', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, '한 막대그래프의 세로축에 아래에서 위로 같은 간격마다 ‘0, 10, 20, 50, 100’이라고 적혀 있습니다. 이 그래프는 어디가 잘못되었나요?',
        '세로축 한 칸이 나타내는 값이 일정하지 않다(눈금 간격이 고르지 않음)',
        ['세로축은 0부터 시작하면 안 된다', '가장 큰 값은 50을 넘으면 안 된다', '가로축에 0을 쓰지 않았다'],
        '통계 그래프의 세로축은 같은 간격의 한 칸마다 반드시 같은 값을 나타내야 합니다(예: 한 칸마다 모두 20). 그렇지 않으면 막대 길이의 비율이 완전히 왜곡됩니다.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, '세로축이 80부터 시작하는 아래 막대그래프를 보세요. 가 브랜드(96점)의 막대 높이는 나 브랜드(84점)의 【4배】이지만, 실제로 가 브랜드는 나 브랜드보다 몇 %만 더 높은가요?(일의 자리까지 반올림)',
        '약 14%(실제로는 12점만 높음)', ['300%(4배)', '400%', '12%'],
        '시각적 함정입니다! 막대 높이는 16칸 대 4칸(4배로 보임)이지만 실제 값은 96 대 84이므로, (96 − 84) ÷ 84 × 100% ≈ 14.3% 더 높습니다!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['가 브랜드', '나 브랜드', '다 브랜드'], [96, 84, 88], 80, 100, '점수'), trap: '세로축 중간 생략: 시각적 배수 vs 실제 증가율' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, '어느 회사의 올해 이익이 작년의 2배입니다. 포스터에 올해 이익을 나타내기 위해 한 변의 길이가 작년의 2배인 큰 정사각형 돈주머니를 그렸습니다. 이 그림은 넓이 면에서 성장을 몇 배로 과장했나요?',
        '4배', ['2배', '3배', '8배'],
        '한 변의 길이를 2배로 늘리면 평면의 넓이는 2 × 2 = 4배로 커집니다! 그림의 개수를 늘리는 대신 그림 전체를 확대하면 배수가 심하게 과장됩니다.',
        { mode: 'mc', trap: '가로와 세로를 동시에 2배로 늘리면 넓이가 4배로 커짐' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, '신문에 가 상점과 나 상점의 판매량 꺾은선그래프가 나란히 실렸습니다. 가 그래프는 세로축 한 칸이 10개, 나 그래프는 세로축 한 칸이 100개를 나타내고 두 그래프의 꺾인 선 기울기가 같아 보입니다. 어느 상점이 더 빠르게 성장했나요?',
        '나 상점이 훨씬 빠르게 성장했다(한 칸이 가 상점의 10배)',
        ['두 상점의 성장 속도는 완전히 같다', '가 상점이 더 빠르게 성장했다', '비교할 수 없습니다'],
        '두 그래프를 비교할 때는 반드시 두 그래프의 세로축 눈금을 먼저 확인해야 합니다! 기울기가 같아 보여도 한 칸이 100개인 나 상점의 실제 증가량은 한 칸이 10개인 가 상점의 10배입니다!',
        { mode: 'mc', trap: '두 그래프의 세로축 눈금이 다르면 기울기를 바로 비교할 수 없음' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, '한 새로운 탄산음료 광고에서 “시민의 80%나 우리 브랜드를 가장 좋아합니다!”라고 홍보했지만, 작은 글씨를 보니 단 5명만 조사한 것이었습니다(그중 4명은 그 회사 직원). 이 조사에는 어떤 심각한 문제가 있나요?',
        '조사 대상 수(표본)가 너무 적고 대상이 편향되어 있어 홍콩 시민 전체를 대표할 수 없다',
        ['4 ÷ 5는 80%가 아니다', '결과를 백분율로 나타내면 안 된다', '6명만 조사하면 충분하다'],
        '4/5 = 80%라는 계산 자체는 맞지만, 조사 인원이 너무 적고(단 5명) 자사 직원까지 조사해 대표성이 부족한 전형적인 오도 통계입니다!',
        { mode: 'mc', trap: '표본이 너무 적고 편향된 표본 추출로 인한 오해' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, '‘복수 선택 가능’한 취미 조사 결과가 독서 60%, 운동 55%, 음악 45%(합계 160%)로 나왔습니다. 이 자료를 원그래프로 그릴 수 【없는】 이유는 무엇인가요?',
        '복수 선택이 가능해 각 부분의 합이 100%를 넘기 때문이며, 원그래프의 각 부채꼴 합은 반드시 정확히 100%가 되어야 한다',
        ['항목이 4개를 넘지 않기 때문이다', '백분율이 50%보다 클 수 없기 때문이다', '먼저 모두 2로 나누어야 하기 때문이다'],
        '원그래프는 서로 겹치지 않고 합계가 100%인 단일 선택 자료에만 알맞습니다. 복수 선택 자료는 막대그래프로 바꾸어 나타내야 합니다!',
        { mode: 'mc', trap: '복수 선택 문항은 합계가 100%를 넘어 원그래프로 그릴 수 없음' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, '세로축이 50부터 시작해 오해를 부르기 쉬운 막대그래프를 【객관적이고 오해가 없는】 막대그래프로 고치려면, 가장 직접적인 수정 방법은 무엇인가요?',
        '세로축을 0부터 시작하게 바꾸고 눈금 간격을 일정하게 사용한다',
        ['모든 막대를 같은 색으로 칠한다', '가로축과 세로축을 서로 바꾼다', '값이 가장 작은 막대 하나를 지운다'],
        '막대그래프는 막대의 길이로 값의 비율을 정확히 나타내야 하므로, 세로축은 반드시 0부터 시작하고 눈금 한 칸의 간격이 일정해야 합니다.',
        { mode: 'mc', trap: '세로축을 자른 오해 유발 그래프를 바로잡는 방법' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, '어느 학원에서 아래 막대그래프를 인쇄해 "이 교재를 사용한 후 성적이 무려 3배나 껑충 뛰었습니다!"라고 홍보했습니다. 그래프의 실제 자료(원래 82점, 현재 88점)를 보고, 광고가 오해를 부르는 이유를 찾고 실제로 몇 점만 올랐는지 구하세요.',
        '세로축이 80부터 시작해 막대 높이를 과장했으며, 실제로는 6점(약 7.3%)만 올랐습니다',
        ['세로축 눈금이 완전히 정확하며, 실제로 3배 올랐습니다', '실제로 24점 올랐습니다', '가로축 시간 간격이 잘못되어 실제로는 6점 내려갔습니다'],
        '막대 높이가 2칸에서 8칸으로 변해 4배처럼 보이지만, 80부터 시작한 시각적 착시입니다. 실제 상승 폭은 88 − 82 = 6점(6 ÷ 82 ≈ 7.3%)뿐입니다.',
        { mode: 'word', svg: H.SVG.misleadingBar(['사용 전', '사용 후', '목표'], [82, 88, 90], 80, 92, '평균 점수'), trap: '실제 자료로 광고의 과장을 밝혀내기' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, '다음 세 가지 조사에 가장 알맞은 그래프를 순서대로 짝지으세요(모두 맞혀야 정답). (가) 지난 10년간 우리 학교의 매년 졸업생 수 변화 추이, (나) 올해 6학년 졸업생들이 진학하는 지역별 백분율, (다) 6학년 네 개 반의 남학생과 여학생 도서 대출량.',
        '(가) 꺾은선그래프, (나) 원그래프, (다) 묶은 막대그래프',
        ['(가) 막대그래프, (나) 꺾은선그래프, (다) 원그래프', '(가) 원그래프, (나) 막대그래프, (다) 꺾은선그래프', '(가) 꺾은선그래프, (나) 묶은 막대그래프, (다) 원그래프'],
        '시간에 따른 변화 추이 → 꺾은선그래프, 전체에 대한 백분율 → 원그래프, 여러 모둠의 남녀 두 항목 비교 → 묶은 막대그래프입니다.',
        { mode: 'mc', trap: '세 가지 그래프 종합 짝짓기(모두 맞혀야 정답)' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
