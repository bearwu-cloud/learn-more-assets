(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ko']=r.LM_MATH_BANKS_BY_LANG['ko']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">가로 ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">파인 부분의 가로 ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">깊이 ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || '중심', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">북</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '수량') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        '먼저 ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ' 을(를) 계산한 뒤 곱의 끝에 0을 1개 붙여 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        '세로셈으로 나누어 풀면: ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ' 이고, 모두 더하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', 여기에 ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ' 을(를) 더하면 모두 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        '십의 자리 0에 어떤 수를 곱해도 0이 되므로, 일의 자리에서 받아올림한 수를 꼭 더해야 합니다: ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        '먼저 ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ' 을(를) 계산한 뒤 0을 2개 붙여 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, '다음 중 ‘' + a + ' × ' + b + '’을(를) 어림하여 계산한 결과에 가장 가까운 수는 무엇인가요?',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', 어림하면 약 ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, '세로셈으로 ‘' + a + ' × ' + b + '’을(를) 계산할 때, 곱하는 수의 십의 자리 숫자 ‘' + tens + '’(으)로 ' + a + ' 을(를) 곱하는 것은 실제로 어떤 식을 계산하는 것과 같나요?',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        '곱하는 수의 십의 자리 숫자 ' + tens + ' 이(가) 나타내는 수는 ' + (tens * 10) + ' 이므로, 두 번째 줄의 부분곱은 ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, '간편하게 계산하기: ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        '먼저 ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', 여기에 곱하기 ' + pack[2] + ' 을(를) 더하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, '학교에서 ' + q + ' 세트의 ' + item + ', 한 세트에 ' + p + ' 달러입니다. 모두 몇 달러를 내야 하나요?',
        tot + ' 원', [(tot + p) + ' 원', (tot - q) + ' 원', (p + q) + ' 원'],
        '전체 가격 = ' + p + ' × ' + q + ' = ' + tot + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, '강당에 의자가 ' + rows + ' 줄 놓여 있고, 한 줄에 ' + seats + ' 개씩 있습니다. 강당에 있는 의자는 모두 몇 개인가요?',
        tot + ' 장', [(rows + seats) + ' 장', (tot + seats) + ' 장', (tot - rows) + ' 장'],
        '전체 개수 = ' + seats + ' × ' + rows + ' = ' + tot + ' 장 가지고 있습니다.', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, '어떤 ‘두 자리 수’에 다른 ‘두 자리 수’를 곱했을 때, 그 곱은 몇 자리 수가 될 수 있나요?',
        '세 자리 수 또는 네 자리 수', ['반드시 세 자리 수', '반드시 네 자리 수', '두 자리 수 또는 세 자리 수'],
        '가장 작은 경우: 10 × 10 = 100(세 자리 수), 가장 큰 경우: 99 × 99 = 9801(네 자리 수)이므로, 세 자리 수 또는 네 자리 수만 될 수 있습니다.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, '네 칸으로 수를 나누어 ' + a + ' × ' + b + ' 을(를) 계산할 때, ' + a + ' 을(를) (' + a1 + ' + ' + a2 + ')(으)로, ' + b + ' 을(를) (' + b1 + ' + ' + b2 + ')(으)로 나누면, 네 칸의 값을 모두 더한 전체 곱은 얼마인가요?',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        '네 칸은 각각 ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' 입니다(엇갈린 두 칸도 빠뜨리지 마세요!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3번', '1000'],
        [50, 60, '3번', '3000'],
        [125, 80, '4개', '10000'],
        [250, 40, '4개', '10000']
      ]);
      return H.mkQ(2, '식 \'' + pack[0] + ' × ' + pack[1] + '’을(를) 곱한 결과의 끝에는 ‘0’이 모두 몇 개 있나요? (곱한 뒤에 0이 더 생길 수 있으니 조심하세요!)',
        pack[2], ['1개', '2개', '5개'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', 끝에는 모두 ' + pack[2] + ' 0(두 수에 원래 있던 0만 세면 안 됩니다!).',
        { mode: 'mc', trap: '두 수를 곱할 때 끝에 0이 추가로 생기는 경우' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' 매일 한자를 ' + perDay + ' 자씩, ' + weeks + ' 주일 동안 쉬지 않고 연습했다면 모두 몇 자를 썼을까요?',
        tot + ' 개', [(perDay * weeks) + ' 개', (perDay * weeks * 5) + ' 개', (tot + perDay) + ' 개'],
        '1주 = 7일, ' + weeks + ' 주일 = ' + days + ' 일이고, 모두 ' + perDay + ' × ' + days + ' = ' + tot + ' 자를 썼습니다.',
        { mode: 'fill', trap: '숨겨진 수(1주일=7일)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['에그타르트', '빵', '사과', '오렌지']);
      return H.mkQ(2, '도형 ' + snack + ' 은(는) 한 개에 ' + price + ' 원입니다. 아주머니께서 ‘한 다스 반’을 사셨다면 모두 몇 원을 내야 할까요?',
        ans + ' 원', [(price * 12) + ' 원', (price * 6) + ' 원', (price * 15) + ' 원'],
        '‘한 다스 반’ = 12 + 6 = 18개이므로, 전체 금액 = ' + price + ' × 18 = ' + ans + ' 원입니다.',
        { mode: 'fill', trap: '숨겨진 수(한 다스 반=18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, '현우네 집에서 학교까지의 거리는 ' + dist + ' m이고, 현우는 매일 걸어서 등하교를 ‘한 번 왕복’합니다. ' + days + ' 일 동안 등교하며 걸은 거리는 모두 몇 m인가요?',
        ans + ' m', [(dist * days) + ' m', (ans + dist) + ' m', (dist * 4 * days) + ' m'],
        '하루 왕복 거리 = ' + dist + ' × 2 = ' + (dist * 2) + ' m이고, ' + days + ' 일 동안 걸은 거리는 모두 ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' m입니다(2를 곱하는 것을 빠뜨리지 마세요!).',
        { mode: 'fill', trap: '왕복할 때 2를 곱하는 것을 잊음' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, '서점에서 백과사전 한 권은 ' + pBook + ' 원, 책가방 하나는 ' + pBag + ' 원입니다. 도서관에서 백과사전만 ' + books + ' 권 샀다면 모두 몇 원을 내야 할까요?',
        ans + ' 원', [(ans + pBag) + ' 원', (books * pBag) + ' 원', (books * (pBook + pBag)) + ' 원'],
        '책가방 가격은 필요 없는 정보이므로, 전체 금액 = ' + pBook + ' × ' + books + ' = ' + ans + ' 원입니다.',
        { mode: 'fill', trap: '불필요한 정보의 방해' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, '서연이가 ‘' + a + ' × 12’를 계산할 때 실수로 12를 21로 잘못 보고 계산했습니다. 잘못 계산한 결과는 바른 답보다 얼마 더 큰가요?',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        '(21 − 12) = 9만큼 더 곱했으므로, ' + a + ' 이(가) 9개 더 많아져 차이는 ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: '곱하는 수를 잘못 보고 차 구하기' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(서술형 문제) 놀이공원 입장권은 어른 한 명에 ' + pAdult + ' 원, 어린이 한 명에 ' + pKid + ' 원입니다. 선생님 2명이 학생 ' + name + ' 와(과) ' + friends + ' 명을 데리고 놀이공원에 견학을 갔다면, 모든 사람이 내야 할 입장료는 모두 몇 원인지 식을 세워 구하세요.',
        tot + ' 원', [(friends * pKid + adults * pAdult) + ' 원', (kids * pKid) + ' 원', ((kids + adults) * pKid) + ' 원'],
        '전체 어린이 수 = ' + name + ' (1명) + ' + friends + ' 명 = ' + kids + ' 명입니다! 식: ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' 원입니다.',
        { mode: 'word', trap: '주인공과 N명의 친구들(주인공 +1을 빠뜨림)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(생각 키우기) 숫자 카드 ‘' + pack[0] + '’을(를) 한 번씩만 사용해 두 자리 수 두 개를 만들어 곱할 때, ‘가장 큰 곱’은 얼마인가요?',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        '큰 자리에 가장 큰 두 숫자를 놓고 두 수의 차가 작을수록 곱이 커집니다: ' + bestExpr + ' = ' + best + ' (일의 자리를 바꾼 두 식을 비교하면: ' + pack[2] + ' 와(과) ' + pack[3] + ', 더 큰 쪽을 고르면 ' + best + ')。',
        { mode: 'word', trap: '가장 큰 곱을 만들려면 두 수의 차가 가장 작아야 함' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        '나누어지는 수와 나누는 수의 끝자리에서 0을 하나씩 지우면: ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ' 이므로 몫은 ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        '수 ' + d + ' 을(를) 몇십으로 어림하여 몫을 구하고 검산하면 ' + d + ' × ' + q + ' = ' + n + ', 몫은 ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        '먼저 앞의 두 자리를 ' + d + ' (으)로 나누어 십의 자리 몫을 구하고, 일의 자리를 내려 계속 나눕니다: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' = (몫과 나머지를 쓰세요)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', 나머지 = ' + n + ' − ' + (d * q) + ' = ' + r + ' (나머지는 나누는 수보다 작아야 함: ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, '계산하세요: ' + n + ' ÷ ' + d + ' = (몫의 일의 자리가 나누어지지 않을 때는 0을 꼭 써야 합니다!)',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        '십의 자리 몫이 ' + (q / 10) + ' 일 때, 일의 자리 나머지 ' + r + ' 이(가) 나누는 수 ' + d + ' 보다 작으므로 일의 자리에 반드시 0을 써서 ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, '세로셈으로 계산하지 말고, "' + n + ' ÷ ' + d + '"의 몫이 몇 자리 수인지 고르세요.',
        '한 자리 수', ['두 자리 수', '세 자리 수', '네 자리 수'],
        '나누어지는 수의 앞 두 자리 ' + Math.floor(n / 10) + ' 이(가) 나누는 수 ' + d + ' 은(는) 십의 자리에 몫 1을 쓸 수 없으므로 몫은 한 자리 수입니다.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, '나누는 수가 "' + d + '"인 나눗셈을 할 때, 버림하여 ' + d + ' 을(를) ' + (Math.floor(d / 10) * 10) + ' (으)로 보고 몫을 어림합니다. 어림한 몫과 나누는 수의 곱이 나누어지는 수보다 크다면 몫을 어떻게 고쳐야 할까요?',
        '처음 어림한 몫을 1 작게 고칩니다', ['처음 어림한 몫을 1 크게 고칩니다', '나머지를 몫에 더합니다', '올림으로 바꾸어 다시 계산합니다'],
        '나누는 수를 버림하여 작게 보았기 때문에 처음 몫이 커지기 쉽습니다. 따라서 곱이 너무 크면 몫을 1 작게 고쳐야 합니다.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, '어떤 수를 ' + d + ', 몫은 ' + q + ', 나머지가 ' + r + ' 입니다. 이때 나누어지는 수는 얼마인가요?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        '나누어지는 수 = 나누는 수 × 몫 + 나머지 = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, '나눗셈 식 "□ ÷ ' + d + ' = 15 … ★"에서 나머지 ★가 될 수 있는 가장 큰 수는 얼마인가요?',
        String(d - 1), [String(d), String(d + 1), '14'],
        '나머지는 나누는 수보다 작아야 하므로 가장 큰 나머지 = 나누는 수 − 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, '공장에서 월병을 ' + tot + ' 개 만들었습니다. 한 상자에 ' + perBox + ' 개씩 담으면 모두 몇 상자가 되나요?',
        boxes + ' 상자', [(boxes + 1) + ' 상자', (boxes - 1) + ' 상자', (boxes + 10) + ' 상자'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' 상자입니다.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, '김 선생님께서 ' + qty + ' 벌의 ' + item + ' 을(를) 사고 모두 ' + tot + ' 원을 내셨습니다. 1개당 ' + item + ' 1개의 가격은 얼마인가요?',
        price + ' 원', [(price + 2) + ' 원', (price - 2) + ' 원', (qty) + ' 원'],
        '한 개 값 = ' + tot + ' ÷ ' + qty + ' = ' + price + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, '학교 현장체험학습에 선생님과 학생 모두 ' + people + ' 명이 출발합니다. 관광버스 한 대에 최대 ' + cap + ' 명까지 탈 수 있다면 버스는 최소 몇 대 빌려야 할까요?',
        need + ' 대', [full + ' 대', (need + 1) + ' 대', rem + ' 대'],
        people + ' ÷ ' + cap + ' = ' + full + ' (대) … ' + rem + ' (명), 남은 ' + rem + ' 명을 위해 버스 1대를 더 빌려야 하므로(올림) 모두 ' + full + ' + 1 = ' + need + ' 대가 필요합니다.',
        { mode: 'fill', trap: '나머지 개념: 올림(최소 필요 개수)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, '1개당 ' + item + ' 은(는) 한 개에 ' + price + ' 원일 때, 운동회 예산 ' + budget + ' 원으로 최대 몇 개 살 수 있을까요? ' + item + '?',
        q + ' 벌의', [(q + 1) + ' 벌의', rem + ' 벌의', (q - 1) + ' 벌의'],
        budget + ' ÷ ' + price + ' = ' + q + ' (개) … ' + rem + ' (원); 남은 돈으로는 한 개를 더 살 수 없으므로(버림) 최대 ' + q + ' 개 살 수 있습니다.',
        { mode: 'fill', trap: '나머지 판단: 버림(최대 구매 가능 개수)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, '간편한 방법으로 "' + n + ' ÷ ' + d + '"을(를) 계산하면 몫과 나머지는 각각 얼마인가요? (나머지에 주의하세요!)',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        '나누어지는 수와 나누는 수에서 0을 각각 1개씩 지워도 몫은 변하지 않지만(그대로 ' + q + '), 나머지는 10배 작아졌으므로 0을 1개 다시 붙여야 합니다. 따라서 나머지는 ' + r + ' (다음 값이 아님: ' + (r / 10) + '!)。',
        { mode: 'mc', trap: '몫의 불변 성질에서 0을 지운 후 나머지에 0 보충 누락' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, '빵집에서 쿠키를 ' + tot + ' 개 구웠습니다. 한 통에 ' + box + ' 개씩 가득 담을 때, 남는 쿠키 없이 모든 통을 빈틈없이 채우려면 최소 몇 개를 더 구워야 할까요?',
        need + ' 개', [rem + ' 개', (full + 1) + ' 개', (box + rem) + ' 개'],
        tot + ' ÷ ' + box + ' = ' + full + ' (통) … ' + rem + ' (개); 마지막 통에 부족한 개수는 ' + box + ' − ' + rem + ' = ' + need + ' 개입니다.',
        { mode: 'fill', trap: '나머지 채우기(나누는 수 빼기 나머지)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, '세 자리 수 "□ ' + mid + '8 ÷ ' + d + '"의 나눗셈 몫이 【두 자리 수】가 되려면 □ 안에 들어갈 수 있는 가장 작은 숫자는 무엇인가요?',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        '몫이 두 자리 수가 되려면 앞의 두 자리 "□ ' + mid + '"이(가) 다음 수보다 크거나 같아야 합니다: ' + d + '. 만약 ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' 을(를) 넣으면 나눌 수 없으므로 가장 작은 수는 ' + minDigit + '!',
        { mode: 'fill', trap: '몫의 자릿수 경계값 판단 시 일의 자리 비교 누락' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, '학교 도서관 책 중에서 동화책은 ' + a + ' 권이고, 이는 참고서의 정확히 ' + k + ' 배입니다. 참고서는 몇 권인가요?',
        b + ' 권', [(a * k) + ' 권', (a - k) + ' 권', (b + 2) + ' 권'],
        '동화책이 참고서의 ' + k + ' 배이므로, 더 적은 참고서 권수를 구하려면 나눗셈을 해야 합니다: ' + a + ' ÷ ' + k + ' = ' + b + ' 권입니다.',
        { mode: 'fill', trap: '거꾸로 구하는 배수 문제에서 곱셈을 잘못 사용함' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(서술형 문제) 농장에서 오렌지를 수확하여 ' + tot + ' 개의 오렌지를 ' + perBox + ' 개씩 한 상자에 담아 팔고(한 상자에 ' + pBox + ' 원), 상자에 담고 남은 오렌지는 낱개로 팝니다(한 개에 ' + pOne + ' 원). 모두 팔면 총 얼마를 벌 수 있을까요?',
        rev + ' 원', [(boxes * pBox) + ' 원', ((boxes + 1) * pBox) + ' 원', (tot * pOne) + ' 원'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (상자) … ' + rem + ' (개); 총수입 = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' 원입니다.',
        { mode: 'word', trap: '나머지 재분배를 통한 총수입 계산' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(서술형 문제) 가 마트에서는 우유 ' + n1 + ' 갑을 모두 ' + tot1 + ' 원에 팔고, 나 마트에서는 같은 우유 ' + n2 + ' 갑을 모두 ' + tot2 + ' 원에 팝니다. 어느 마트가 한 갑당 평균 가격이 더 저렴한가요? 한 갑당 얼마가 더 싼가요?',
        '나 마트, 한 갑당 2원 더 저렴함', ['가 마트, 한 갑당 2원 더 저렴함', '나 마트, 한 갑당 4원 더 저렴함', '두 마트의 가격이 같음'],
        '가 마트 한 갑 가격 = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' 원; 나 마트 한 갑 가격 = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' 원; 나 마트가 한 갑당 더 저렴한 금액은 ' + p1 + ' − ' + p2 + ' = 2원입니다.',
        { mode: 'word', trap: '단가 비교 시 총액만 바로 비교하지 않기' });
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
      return H.mkQ(1, n + ' 의 ' + k + ' 번째 배수는 얼마인가요?',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        '작은 수부터 ' + k + ' 번째 배수 = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, '수 ' + pack[0] + ' 의 "모든 약수"를 쓰세요(모두 맞아야 점수 인정):',
        pack[1], [pack[2], pack[3], pack[4]],
        '무지개 다리 짝짓기로 ' + pack[0] + ' 을(를) 나누어떨어지게 하는 모든 수를 찾으세요. 1과 자기 자신을 빠뜨리지 마세요: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, '숫자 ' + n + ' 의 서로 다른 약수는 모두 몇 개인가요?',
        fs.length + ' 개', [(fs.length - 1) + ' 개', (fs.length + 1) + ' 개', (fs.length - 2) + ' 개'],
        n + ' 의 모든 약수는 다음과 같습니다: ' + fs.join(', ') + ' 을(를) 더하면 모두 ' + fs.length + ' 개가 있습니다.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, '다음 중 ' + n + ' 의 배수는 어느 것인가요?',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ' 이고 나머지가 없으므로 ' + good + ' 은(는) ' + n + ' 의 배수입니다.', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, '다음 중 ' + n + ' 의 약수는 어느 것인가요?',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (나누어떨어짐)이므로 ' + good + ' 은(는) ' + n + ' 의 약수입니다.', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, '수 ' + n + ' 의 "가장 큰 약수"와 "가장 작은 배수"는 각각 얼마인가요?',
        '모두 ' + n, ['1과 ' + n, n + ' 와(과) ' + (2 * n), '1과 ' + (2 * n)],
        '모든 자연수의 가장 작은 약수는 1이고, 가장 큰 약수는 자기 자신(' + n + ')입니다. 가장 작은 배수 역시 자기 자신(' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, '식 ' + a + ' × ' + b + ' = ' + prod + ' 에서, 다음 설명 중 "옳은" 것은 어느 것인가요?',
        prod + ' 은(는) ' + a + ' 의 배수이고, ' + a + ' 은(는) ' + prod + ' 의 약수입니다',
        [a + ' 은(는) ' + prod + ' 의 배수이고, ' + prod + ' 은(는) ' + a + ' 의 약수입니다',
         prod + ' 은(는) ' + a + ' 와(과) ' + b + ' 의 약수입니다',
         a + ' 은(는) ' + b + ' 의 배수입니다'],
        '기억하세요: "큰 수는 작은 수의 배수이고, 작은 수는 큰 수의 약수입니다".', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, '다음 중 2의 배수(짝수)는 어느 것인가요?',
        String(even), [String(odd1), String(odd2), String(odd3)],
        '일의 자리 숫자가 0, 2, 4, 6, 8인 수는 모두 2의 배수이므로, 정답은 오직 ' + even + ' 만 해당합니다.', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, '다음 중 "5로 나누어떨어지는" 수는 어느 것인가요?',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        '일의 자리가 0 또는 5인 수는 모두 5의 배수이므로, ' + good + ' 만 해당합니다.', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, '나눗셈을 하지 않고 각 자리 숫자의 합을 이용하여 다음 중 "3의 배수"인 수를 찾으세요.',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        '각 자리 숫자의 합이 3으로 나누어떨어지면 그 수는 3의 배수입니다: ' + good + ' 의 각 자리 숫자의 합이 3으로 나누어떨어집니다.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, '1부터 ' + limit + ' 사이에 모두 몇 개의 ' + n + ' 의 배수는 어느 것인가요?',
        cnt + ' 개', [(cnt - 1) + ' 개', (cnt + 1) + ' 개', (cnt + 2) + ' 개'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ' 이므로 모두 ' + cnt + ' 개가 있습니다.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, '수 ' + n + ' 장의 똑같은 정사각형 색종이를 빈틈없이 이어 붙여 직사각형을 만들려고 합니다(돌려서 겹치는 2×6과 6×2는 같은 모양으로 봅니다). 만들 수 있는 서로 다른 모양은 모두 몇 가지인가요?',
        pairs + ' 가지', [(pairs * 2) + ' 가지', (pairs + 1) + ' 가지', (pairs - 1) + ' 가지'],
        '만들 수 있는 모양의 가짓수는 ' + n + ' 의 약수 짝의 수(총 ' + getFactors(n).length + ' 개의 약수로 이루어진 ' + pairs + ' 쌍)와 같으므로, 즉 ' + pairs + ' 가지입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, '어떤 비밀의 수는 ' + k + ' 의 약수이면서 동시에 ' + k + ' 의 배수입니다. 이 비밀의 수는 얼마인가요?',
        String(k), ['1', String(2 * k), String(k * k)],
        '어떤 수의 가장 큰 약수와 가장 작은 배수는 모두 자기 자신이므로, 두 조건을 동시에 만족하는 수는 오직 ' + k + '!',
        { mode: 'fill', trap: '가장 큰 약수는 가장 작은 배수와 같음' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, '수 ' + n + ' 의 서로 다른 약수는 모두 몇 개인가요? (중복되는 짝에 주의하세요: ' + s + ' × ' + s + '!)',
        fs.length + ' 개', [(fs.length + 1) + ' 개', (fs.length - 1) + ' 개', (fs.length + 2) + ' 개'],
        n + ' 의 약수: ' + fs.join(', ') + '. ' + s + ' × ' + s + ' = ' + n + '，' + s + ' 은(는) 한 번만 세므로 약수의 개수는 홀수 개(' + fs.length + ' 개)입니다!',
        { mode: 'fill', trap: '완전제곱수의 중복 약수는 한 번만 계산' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, '2, 3, 5의 공배수 중 "가장 작은 ' + (ask3 ? '수' : '두') + ' 자리 수"는 얼마인가요?',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        '2와 5의 배수이므로 일의 자리는 반드시 0이어야 하고, 3으로도 나누어떨어져야 하므로 30의 배수입니다. 따라서 가장 작은 ' + (ask3 ? '세 자리 수는 120' : '두 자리 수는 30') + '。',
        { mode: 'fill', trap: '2/3/5의 공배수는 일의 자리 숫자가 반드시 0입니다' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, '은(는) ' + lo + ' ~ ' + hi + ' 사이의 모든 ' + n + ' 의 배수의 합은 얼마인가요?',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        '조건에 맞는 배수는 ' + list.join(', ') + ', 합계 = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: '구간 내 배수의 처음과 끝을 빠뜨리거나 개수로 잘못 답함' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, '숫자 \'1\'의 약수 개수에 대한 설명으로 \'옳은\' 것은 어느 것인가요?',
        '1의 약수는 1개뿐입니다(1 자기 자신)', ['1의 약수는 2개입니다', '1은 약수가 하나도 없습니다', '1은 다른 자연수의 약수가 아닙니다'],
        '1의 약수는 1개뿐이며, 1은 모든 자연수의 가장 작은 약수입니다.', { mode: 'mc', trap: '모든 수의 약수가 적어도 2개 이상이라고 잘못 생각함' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, '\' ' + pack[0] + ' 의 약수이면서 동시에 ' + pack[1] + ' 의 배수\'인 수를 모두 쓰세요(모두 맞아야 정답):',
        pack[2], [pack[3], pack[4], pack[5]],
        '먼저 ' + pack[0] + ' 의 약수를 찾은 다음, ' + pack[1] + ' (으)로 나누어떨어지는 수: ' + pack[2] + ' ( ' + pack[1] + ' 와(과) ' + pack[0] + ' 자기 자신도 빠뜨리지 마세요!).',
        { mode: 'mc', trap: '두 가지 조건으로 수 거르기(처음과 끝, 자기 자신 포함)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(생각 키우기) 세 자리 수 \'' + d1 + '□' + d2 + '\'은(는) 3의 배수입니다. □ 안에 들어갈 수 있는 \'가장 큰\' 숫자는 무엇이고, 들어갈 수 있는 숫자는 모두 몇 개인가요?',
        '가장 큰 수는 ' + maxX + ' 을(를) 더하면 모두 ' + cands.length + ' 개',
        ['가장 큰 수는 ' + (maxX - 3) + ' 을(를) 더하면 모두 ' + (cands.length - 1) + ' 개', '가장 큰 수는 9, 모두 3개', '가장 큰 수는 ' + maxX + ' 을(를) 더하면 모두 ' + (cands.length - 1) + ' 개'],
        '각 자리 숫자의 합 = ' + d1 + ' + ' + d2 + ' + □가 3의 배수가 되어야 하므로 들어갈 수 있는 숫자는 ' + cands.join(', ') + ' 이고, 가장 큰 숫자는 ' + maxX + ' 을(를) 더하면 모두 ' + cands.length + ' 개입니다(십의 자리에는 0도 들어갈 수 있어요!).',
        { mode: 'mc', trap: '십의 자리 빈칸에 들어갈 0을 빠뜨림' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(서술형 문장제) 체육 시간에 학생이 ' + tot + ' 명 있습니다. 선생님께서 학생들을 한 모둠에 4명 이상 10명 이하가 되도록(4명, 10명 포함) 남는 학생 없이 똑같이 나누려고 합니다. 모둠을 나누는 방법은 모두 몇 가지인가요?',
        valid.length + ' 가지', [(valid.length + 1) + ' 가지', (valid.length - 1) + ' 가지', getFactors(tot).length + ' 가지'],
        '한 모둠의 학생 수는 반드시 ' + tot + ' 의 약수여야 하므로, 4부터 10까지의 약수는 다음과 같습니다: ' + valid.join(', ') + ' 이므로 모두 ' + valid.length + ' 가지 방법입니다.',
        { mode: 'word', trap: '범위 제한이 있는 약수 모둠 나누기 문제' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, '다음 수 ' + pack[0] + ' 와(과) ' + pack[1] + ' 의 최대공약수를 구하세요:',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' 와(과) ' + pack[1] + ' 의 공약수 중 가장 큰 수는 ' + h + ' 입니다(최소공배수와 헷갈리지 마세요!).', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, '다음 수 ' + pack[0] + ' 와(과) ' + pack[1] + ' 의 최소공배수를 구하세요:',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' 와(과) ' + pack[1] + ' 에서 처음으로 겹치는 배수는 ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, '수 ' + pack[0] + ' 와(과) ' + pack[1] + ' 의 \'모든 공약수\'를 구하세요(모두 맞아야 정답):',
        pack[2], [pack[3], pack[4], pack[5]],
        '먼저 최대공약수를 구한 뒤, 그 최대공약수의 약수를 모두 나열하면 모든 공약수가 됩니다: ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, '수 ' + pack[0] + ' 와(과) ' + pack[1] + ' 의 \'가장 작은 공배수 3개\'를 구하세요(모두 맞아야 정답):',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        '모든 공배수는 최소공배수(' + l + ')의 배수입니다: ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, '식 ' + bg + ' 은(는) ' + sm + ' 의 배수일 때, ' + sm + ' 와(과) ' + bg + ' 의 최대공약수와 최소공배수는 각각 얼마인가요?',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        '큰 수가 작은 수의 배수일 때: 작은 수가 최대공약수(' + sm + ')이고, 큰 수가 최소공배수(' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' 와(과) ' + pack[1] + ' 의 최대공약수와 최소공배수는 각각 얼마인가요?',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' 와(과) ' + pack[1] + ' 은(는) 1보다 큰 공약수가 없으므로(서로소), 최대공약수 = 1, 최소공배수 = 두 수의 곱 = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, '1부터 100까지의 수 중에서 ' + pack[0] + ' 와(과) ' + pack[1] + ' 의 가장 큰 공배수는 얼마인가요?',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', 가장 큰 공배수 = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, '두 수의 최소공배수는 ' + l + ' 입니다. 이 두 수의 ' + k + ' 번째로 작은 공배수는 얼마인가요?',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        '작은 수부터 ' + k + ' 번째 공배수 = 최소공배수 × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, '가, 나 두 수의 최대공약수는 ' + h + ' 입니다. 가, 나 두 수의 공약수는 모두 몇 개인가요?',
        fs.length + ' 개', [(fs.length - 1) + ' 개', (fs.length + 1) + ' 개', '1개'],
        '두 수의 모든 공약수는 최대공약수(' + h + ')의 모든 약수와 같습니다: ' + fs.join(', ') + ', 모두 ' + fs.length + ' 개가 있습니다.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'A번 버스는 ' + pack[0] + ' 분마다 출발하고, B번 버스는 ' + pack[1] + ' 분마다 출발합니다. 두 버스가 오전 8:00에 동시에 출발했다면, 가장 빠르게 다시 동시에 출발하는 것은 몇 분 후인가요?',
        pack[2] + ' 분', [H.gcd(pack[0], pack[1]) + ' 분', (pack[0] + pack[1]) + ' 분', (pack[2] * 2) + ' 분'],
        '다시 동시에 출발하는 시간을 구하려면 최소공배수(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' 분입니다.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, '빨간색 리본과 파란색 리본의 길이가 각각 ' + pack[0] + ' cm와 ' + pack[1] + ' cm입니다. 두 리본을 남는 부분 없이 똑같은 길이의 작은 도막으로 자르려고 할 때, 한 도막의 길이는 최대 몇 cm인가요?',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        '한 도막의 가장 긴 길이를 구하려면 최대공약수(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, '임의의 두 자연수에 대해 항상 옳은 것은 어느 것인가요?',
        '최소공약수는 항상 1이고, 최대공배수는 없습니다',
        ['최대공배수는 항상 두 수의 곱입니다', '최소공배수는 항상 최대공약수보다 작습니다', '두 수의 공약수에는 1이 반드시 없습니다'],
        '1은 모든 수의 약수이므로 최소공약수는 반드시 1이며, 배수는 끝없이 이어지므로 최대공배수는 없습니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, '길이가 각각 ' + pack[0] + ' cm와 ' + pack[1] + ' cm인 두 나무 막대를 남는 부분 없이 가장 길고 똑같은 길이의 도막으로 자를 때, \'모두 몇 도막\'으로 자를 수 있나요?(도막의 수를 묻고 있음에 주의하세요!)',
        seg + ' 도막', [pack[2] + ' 도막', (pack[0] / pack[2]) + ' 도막', (pack[1] / pack[2]) + ' 도막'],
        '한 도막의 최대 길이 = 최대공약수(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm; 전체 도막 수 = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' 도막(최대공약수만 답하지 않도록 주의하세요!).',
        { mode: 'fill', trap: '최대공약수 응용 문제에서 전체 도막 수가 아니라 한 도막의 길이로 잘못 답함' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, '가 시계는 ' + pack[0] + ' 분마다 한 번씩 울리고, 나 시계는 ' + pack[1] + ' 분마다 한 번씩 울립니다. 두 시계가 오전 8:00에 동시에 울렸다면, 다음번에 다시 동시에 울리는 시각은 오전 몇 시 몇 분인가요?',
        '오전 ' + pack[3], ['오전 8: ' + (pack[0] + pack[1]), '오전 8: ' + pack[1], '오전 10:00'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' 분; 오전 8:00에서 ' + pack[2] + ' 분 후 = 오전 ' + pack[3] + '。',
        { mode: 'mc', trap: '최소공배수를 시각 올림으로 변환하기' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, '가로 ' + pack[1] + ' cm, 세로가 ' + pack[0] + ' cm인 직사각형 스티커를 겹치지 않게 이어 붙여 가장 작은 정사각형을 만들 때, 이 스티커는 적어도 몇 장 필요한가요?',
        blocks + ' 장', [side + ' 장', ((side / pack[0]) + (side / pack[1])) + ' 장', (blocks * 2) + ' 장'],
        '정사각형의 가장 작은 한 변의 길이 = 최소공배수(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; 가로에 ' + (side / pack[1]) + ' 장, 세로에 ' + (side / pack[0]) + ' 장이 필요하므로 모두 ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' 장(한 변의 길이 ' + side + '!)。',
        { mode: 'fill', trap: '최소공배수로 정사각형을 만들 때 가로·세로 장수를 곱하는 것을 빠뜨림' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, '선생님께서 사탕 ' + pack[0] + ' 개와 과자 ' + pack[1] + ' 개를 최대한 많은 어린이에게 남김없이 똑같이 나누어 주려고 합니다. 한 사람이 받게 되는 사탕과 과자는 모두 몇 개인가요?',
        each + ' 벌의', [kids + ' 벌의', (pack[0] / kids) + ' 벌의', (pack[1] / kids) + ' 벌의'],
        '최대 인원수 = 최대공약수(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' 명; 한 사람이 받는 양은 사탕 ' + (pack[0] / kids) + ' 개 + 과자 ' + (pack[1] / kids) + ' 개 = ' + each + ' 개 살 수 있습니다.',
        { mode: 'fill', trap: '사람 수가 아니라 한 사람이 받는 총 개수를 묻는 문제' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, '구슬이 10개보다 많이 들어 있는 주머니가 있습니다. 이 구슬을 ' + pack[0] + ' 명에게 똑같이 나누어 주어도, ' + pack[1] + ' 명에게 똑같이 나누어 주어도 항상 \'1개가 남습니다\'. 이 주머니에 들어 있는 구슬은 적어도 몇 개인가요?',
        ans + ' 개', [pack[2] + ' 개', (pack[2] - 1) + ' 개', (pack[0] * pack[1] + 1) + ' 개'],
        '먼저 최소공배수(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ', 여기에 남는 1개를 더하면 ' + ans + ' 개입니다.',
        { mode: 'fill', trap: '나머지가 같은 수 문제는 최소공배수 + 나머지로 구함' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, '가 수는 ' + pack[0] + ' 이고, 가와 나의 최대공약수는 ' + pack[2] + ', 최소공배수는 ' + pack[3] + ' 입니다. 나 수는 얼마인가요?',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        '\'가 × 나 = 최대공약수 × 최소공배수\' 성질을 이용하면 나 = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: '미지수 역산(두 수의 곱 = 최대공약수 × 최소공배수)' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(서술형 문장제) 민수는 ' + pack[0] + ' 일마다 한 번씩 도서관에 가고, 지민이는 ' + pack[1] + ' 일마다 한 번씩 도서관에 갑니다. 두 사람이 5월 ' + startDay + ' 일에 함께 도서관에 갔다면, 5월 며칠에 도서관에서 다시 만나게 되나요?',
        '5월 ' + nextDay + ' 일', ['5월 ' + pack[2] + ' 일', '5월 ' + (startDay + pack[0] + pack[1]) + ' 일', '5월 ' + (nextDay - 1) + ' 일'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' 일; 5월 ' + startDay + ' 일부터 ' + pack[2] + ' 일 후 = 5월 ' + nextDay + ' 일(바로 ' + pack[2] + ' 일이라고 답하고 시작 날짜 ' + startDay + '!)。',
        { mode: 'word', trap: '날짜 계산 시 시작 날짜를 더하는 것을 빠뜨림' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(서술형 문장제) 가로가 ' + pack[0] + ' cm, 세로가 ' + pack[1] + ' cm인 직사각형 색종이를 남는 부분 없이 크기가 같고 넓이가 가장 큰 정사각형 여러 장으로 자르려고 합니다. 정사각형은 모두 몇 장 자를 수 있나요?',
        cnt + ' 장', [side + ' 장', ((pack[0] / side) + (pack[1] / side)) + ' 장', (cnt * 2) + ' 장'],
        '정사각형의 가장 큰 한 변의 길이 = 최대공약수(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; 가로는 ' + (pack[0] / side) + ' 장, 세로는 ' + (pack[1] / side) + ' 장 자를 수 있으므로 모두 ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' 장 가지고 있습니다.',
        { mode: 'word', trap: '직사각형에서 가장 큰 정사각형 자르기(최대공약수 후 장수 구하기)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        '곱셈·나눗셈을 먼저 하고 덧셈·뺄셈을 나중에 계산합니다: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        '나눗셈을 먼저 계산하면 ' + b + ' ÷ ' + d + ' = ' + q + ' 을(를) 계산한 뒤, 다음으로 ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, '계산하세요: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        '괄호 안을 먼저 계산하면: ' + a + ' + ' + b + ' = ' + (a + b) + ', 여기에 곱하기 ' + c + ' 을(를) 더하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, '계산하세요: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        '괄호 안을 먼저 계산하면: ' + a + ' − ' + b + ' = ' + (a - b) + ', 다시 ' + d + ' 을(를) 더하면 ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, '계산하세요: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        '양쪽의 곱셈을 먼저 계산합니다: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, '곱셈의 분배법칙에 따라 (' + a + ' + ' + b + ') × ' + c + ' 와(과) 같은 식은 다음 중 어느 것인가요?',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        '분배법칙: 괄호 안의 각 항에 각각 곱하기 ' + c + ', 즉 ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, '곱셈의 분배법칙을 이용하여 간단히 계산하기: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        '공통인수 ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, '곱셈의 분배법칙을 이용하여 간단히 계산하기: ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        '공통인수 ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, '곱셈의 분배법칙을 이용하여 간단히 계산하세요: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        '수 ' + k + ' 을(를) (100 + ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, '곱셈의 분배법칙을 이용하여 간단히 계산하세요: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        '수 ' + k + ' 을(를) (100 − ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, '간편하게 계산하기: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        '두 수를 연달아 빼는 것은 두 수의 합을 빼는 것과 같습니다: ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' 이번에 ' + qty + ' 세트의 문구를 샀습니다. 한 세트에는 ' + p1 + ' 원짜리 공책 1권과 ' + p2 + ' 원짜리 펜 1자루가 들어 있습니다. 모두 얼마를 내야 하나요? (괄호를 사용하여 식을 세우세요)',
        tot + ' 원', [(p1 + p2 * qty) + ' 원', (p1 * qty + p2) + ' 원', (tot + p2) + ' 원'],
        '식: (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, '간편하게 계산하기: ' + a + ' × 99 + ' + a + ' = (뒤에 있는 ' + a + ' 은(는) 곧 ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: '분배법칙에서 숨겨진 ×1 항' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, '계산하세요: ' + a + ' ÷ ' + b + ' × ' + c + ' = (곱셈과 나눗셈은 같은 순서이므로 왼쪽부터 차례대로 계산해야 해요!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        '곱셈과 나눗셈은 왼쪽부터 차례대로 계산해야 합니다: ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', 여기에 곱하기 ' + c + ' 을(를) 더하면 ' + ans + ' (곱셈을 먼저 하고 나눗셈을 나중에 하면 안 됩니다!).',
        { mode: 'fill', trap: '같은 순위의 곱셈과 나눗셈에서 오른쪽 곱셈을 먼저 계산하는 실수' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, '계산하세요: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        '덧셈과 뺄셈은 왼쪽부터 차례대로 계산해야 합니다: ' + a + ' − ' + b + ' = ' + (a - b) + ' 이고, 여기에 ' + c + ' 을(를) 더하면 ' + ans + ' (+ ' + c + ' 을(를) 뺄셈 괄호 안에 넣어 빼기로 바꾸지 않도록 주의하세요!).',
        { mode: 'fill', trap: 'a−b+c를 a−(b+c)로 잘못 생각함' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, '다음 중 왼쪽과 오른쪽 식의 값이 \'서로 같지 않은\' 것은 무엇인가요? (나눗셈에서는 나누는 수를 쪼개면 안 됩니다!)',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12이지만, 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50이므로 두 식은 전혀 같지 않습니다!',
        { mode: 'mc', trap: '나누는 수에 분배법칙을 잘못 적용함' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, '연달아 나누는 성질을 이용하여 간단히 계산하세요: ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        '두 수로 연달아 나누는 것은 두 수의 곱으로 나누는 것과 같습니다: ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: '연속 나눗셈에서 나누는 수를 빼거나 뒤쪽부터 먼저 나눔' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, '민수는 원래 ' + tot + ' 원을 가지고 있었는데, 책을 사는 데 ' + spent + ' 원을 쓰고 남은 돈을 ' + days + ' 일 동안 똑같이 나누어 용돈으로 쓰려고 합니다. 하루 용돈을 바르게 구한 식은 어느 것인가요?',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        '먼저 남은 돈을 구한 뒤(뺄셈을 괄호로 묶기), 다음 수로 나누어야 합니다: ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: '혼합 계산 식에서 괄호를 빠뜨림 (식이 틀리면 0점)' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(서술형 문제, 반드시 괄호를 사용하여 식을 세우세요) ' + name + ' 200원을 가지고 가서 ' + q + ' 상자(한 상자에 ' + p + ' 원짜리 색연필을 사고, 남은 돈을 2명의 여동생에게 똑같이 나누어 주었습니다. 여동생 한 명당 얼마씩 받나요?',
        each + ' 원', [rem + ' 원', (paid - p * q / 2) + ' 원', (each + 5) + ' 원'],
        '식: (200 − ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' 원입니다.',
        { mode: 'word', trap: '괄호를 넣어 식을 세워야 합니다 (그렇지 않으면 나눗셈을 먼저 하고 뺄셈을 해서 틀리게 됩니다)' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(심화 간편 계산) 직접 계산하지 말고, 곱셈의 분배법칙을 이용해 간단히 계산하세요: ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        '수 ' + (2 * c) + ' × ' + halfB + ' 을(를) 다음 식처럼 바꾸어 쓰고: ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + ', 그다음 공통으로 묶어 냅니다: ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: '배수 형태로 바꾼 뒤 곱셈의 분배법칙 적용하기' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, '다음 중 \'진분수\'인 것은 어느 것인가요?',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1과 1/' + d],
        '진분수는 분자가 분모보다 작아야 하므로(값이 1보다 작음), 오직 ' + n + '/' + d + ' 만 해당합니다.', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, '다음 중 \'가분수\'인 것은 어느 것인가요?',
        n + '/' + d, [(d - 1) + '/' + d, '2와 1/' + d, '1/' + d],
        '가분수는 분자가 분모보다 크거나 같으므로(값 ≥ 1), ' + n + '/' + d + ' 은(는) 가분수입니다.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, '대분수 "' + w + ' 과(와) ' + r + '/' + d + '"을(를) 가분수로 나타내세요:',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        '분자 = 자연수 × 분모 + 원래 분자 = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + ' 이고, 분모는 그대로이므로 다음을 얻습니다: ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, '가분수 "' + num + '/' + d + '"을(를) 대분수로 나타내세요:',
        w + ' 과(와) ' + r + '/' + d, [(w - 1) + ' 과(와) ' + (r + d) + '/' + d, r + ' 과(와) ' + w + '/' + d, (w + 1) + ' 과(와) ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + ' 이므로, 몫을 자연수 부분, 나머지를 분자로 하면 다음을 얻습니다: ' + w + ' 과(와) ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, '가분수 "' + num + '/' + d + '"을(를) 자연수로 나타내세요:',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (나머지가 없음), 딱 자연수 ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, '자연수 "' + w + '"을(를) 분모가 ' + d + ' 인 가분수로 나타내세요:',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ' 이므로, ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' 과(와) ' + r + '/' + d + '" 안에는 모두 몇 개의 1/' + d + '?',
        cnt + ' 개', [(w + r) + ' 개', (w * d) + ' 개', r + ' 개'],
        '먼저 가분수로 고치면 ' + cnt + '/' + d + ', 즉 모두 ' + cnt + ' 개의 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' 과(와) ' + r + '/' + d + '"은(는) 다음 중 어느 식과 같나요?',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        '대분수는 자연수 부분에 진분수 부분을 \'더한\' 것이므로, 즉 ' + w + ' + ' + r + '/' + d + ' (곱하는 것이 아닙니다!).', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, '가분수 "' + num + '/' + d + '"은(는) 이웃한 어느 두 수 사이에 있나요?',
        w + ' 와(과) ' + (w + 1), [(w - 1) + ' 와(과) ' + w, (w + 1) + ' 와(과) ' + (w + 2), '0과 1'],
        num + '/' + d + ' = ' + w + ' 과(와) ' + r + '/' + d + ' 이므로, 다음 두 수 사이에 있습니다: ' + w + ' 과(와) ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, '크기를 비교하세요: "' + w + ' 과(와) ' + r + '/' + d + '"와(과) "' + rightNum + '/' + d + '" 중에서 어느 쪽이 더 클까요?',
        rightNum + '/' + d + ' 쪽이 더 큽니다', [w + ' 과(와) ' + r + '/' + d + ' 쪽이 더 큽니다', '두 식의 답이 같습니다', '비교할 수 없습니다'],
        w + ' 과(와) ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, '가분수 "' + num + '/' + d + '"을(를) 대분수로 나타내고, 기약분수로 약분하세요:',
        w + ' 과(와) 1/2', [w + ' 과(와) ' + half + '/' + d, (w + 1) + ' 과(와) 1/2', w + ' 과(와) 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' 과(와) ' + half + '/' + d + ', 기약분수로 약분하면 ' + w + ' 과(와) 1/2입니다.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, '수 ' + a + ' 판의 피자를 ' + d + ' 명의 친구에게 똑같이 나누어 주면, 한 사람이 몇 판씩 받나요? (대분수로 답하세요)',
        w + ' 과(와) ' + r + '/' + d + ' 개', [d + '/' + a + ' 개', (w + 1) + ' 개', w + ' 과(와) ' + d + '/' + r + ' 개'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' 과(와) ' + r + '/' + d + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, '분수 "' + d + '/' + d + '"은(는) 어떤 분수인가요?',
        '가분수', ['진분수', '대분수', '진분수도 가분수도 아님'],
        '가분수의 정의는 \'분자가 분모보다 크거나 【같은】 분수\'(값 ≥ 1)이므로, ' + d + '/' + d + ' (= 1)은(는) 가분수에 속합니다!',
        { mode: 'mc', trap: '분자와 분모가 같은 분수를 진분수로 잘못 생각함' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, '만약 "a/' + d + '"이(가) 가장 큰 진분수이고, "b/' + d + '"이(가) 가장 작은 가분수일 때(a, b는 모두 자연수), a + b의 값을 구하세요:',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        '가장 큰 진분수의 분자 a = ' + (d - 1) + ', 가장 작은 가분수의 분자 b = ' + d + ' (잘못하여 다음과 같이 생각하지 마세요: ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: '가장 작은 가분수의 분자를 d+1로 잘못 생각함' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, '자연수 ' + w + ' 에서 1을 받아내림하여 분수 모양으로 고쳐 쓰세요: ' + w + ' = ' + (w - 1) + ' 과(와) □/' + d + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        String(d), [String(w), '1', String(d - 1)],
        '받아내림한 1 = ' + d + '/' + d + ' 이므로 ' + w + ' = ' + (w - 1) + ' 과(와) ' + d + '/' + d + '。',
        { mode: 'fill', trap: '1을 받아내림하여 분자와 분모가 같은 분수로 바꾸기' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, '받아내림하여 고쳐 쓰기: "' + w + ' 과(와) ' + r + '/' + d + ' = ' + (w - 1) + ' 과(와) □/' + d + '"에서 □ 안에 알맞은 수는 얼마인가요?',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        '자연수에서 1을 받아내림하여 ' + d + '/' + d + ' (으)로 바꾼 뒤, 원래의 분자에 더합니다: ' + r + '/' + d + ' 을(를) 더하면 ' + newR + '/' + d + ' (10을 더하는 것이 아닙니다!).',
        { mode: 'fill', trap: '대분수에서 1을 받아내림할 때 10을 더하는 것으로 잘못 생각함' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, '다음 네 수를 【작은 것부터 큰 순서】대로 나열하세요: 2, 9/5, 1과 3/5, 11/5 (모두 맞혀야 점수 인정):',
        '1과 3/5 ＜ 9/5 ＜ 2 ＜ 11/5',
        ['9/5 ＜ 1과 3/5 ＜ 2 ＜ 11/5', '1과 3/5 ＜ 2 ＜ 9/5 ＜ 11/5', '11/5 ＜ 2 ＜ 9/5 ＜ 1과 3/5'],
        '모두 분모가 같은 가분수로 고치면 1과 3/5 = 8/5, 9/5, 2 = 10/5, 11/5이므로, 작은 것부터 차례대로 쓰면 1과 3/5 ＜ 9/5 ＜ 2 ＜ 11/5입니다.',
        { mode: 'mc', trap: '서로 다른 형태의 분수 크기 비교 및 순서 배열' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, '형식에 맞지 않는 분수 "' + w + ' 과(와) ' + extra + '/' + d + '"을(를) 바른 대분수로 고쳐 쓰세요 (분수 부분은 기약분수인 진분수여야 합니다):',
        trueW + ' 과(와) ' + trueR + '/' + d,
        [w + ' 과(와) ' + trueR + '/' + d, (trueW + 1) + ' 과(와) ' + trueR + '/' + d, trueW + ' 과(와) ' + extra + '/' + d],
        extra + '/' + d + ' = 1과 ' + trueR + '/' + d + ', 자연수 부분과 더하면: ' + w + ' 을(를) 더하면 ' + trueW + ' 과(와) ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: '가분수 부분을 자연수로 받아올림하기' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(사고력 문제) 가분수 "' + num + '/' + d + '"에 "1/' + d + '"을(를) 가장 적게 몇 개 더해야 가장 작은 자연수가 되나요? 또 그 자연수는 얼마인가요?',
        '더 필요한 개수: ' + need + ' 개, 만들어지는 자연수는 ' + nextW,
        ['더 필요한 개수: ' + r + ' 개, 만들어지는 자연수는 ' + nextW, '더 필요한 개수: ' + need + ' 개, 만들어지는 자연수는 ' + w, '더 필요한 개수: ' + (need + d) + ' 개, 만들어지는 자연수는 ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' 과(와) ' + r + '/' + d + ', 다음 자연수인 ' + nextW + ' 까지 필요한 양은 ' + need + '/' + d + ', 즉 ' + need + ' 개의 1/' + d + '。',
        { mode: 'mc', trap: '다음 자연수까지 채우기' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(식 세우기 문제) 무게가 똑같은 오렌지 ' + kg + ' kg의 쌀을 ' + bags + ' 봉지에 똑같이 나누어 담으면, 한 봉지의 무게는 몇 kg인가요? (기약분수인 대분수로 답하세요)',
        ans + ' 킬로그램', [H.frac(bags, kg) + ' 킬로그램', Math.floor(kg / bags) + ' 킬로그램', (Math.floor(kg / bags) + 1) + ' 킬로그램'],
        '가로셈 식: ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' kg (기약분수로 약분하는 것에 주의하세요!).',
        { mode: 'word', trap: '나눗셈을 대분수로 나타내고 기약분수로 약분하기' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, '아래 직사각형은 똑같이 나누어져 있습니다. 색칠한 부분은 전체의 몇 분의 몇인가요? (기약분수로 나타내세요)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        '전체를 ' + pack[0] + ' 부분으로 똑같이 나눈 것 중 색칠한 부분은 ' + pack[1] + ' 부분을 취하면, 즉 ' + pack[1] + '/' + pack[0] + ' 이므로, 기약분수로 약분하면 다음과 같습니다: ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, '크기가 같은 분수 만들기 (빈칸 채우기): ' + n + '/' + d + ' = □/' + (d * k) + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        '분모가 ' + d + ' 에 ' + k + ' 을(를) 곱하여 ' + (d * k) + ' (으)로 변했으므로, 분자에도 똑같이 곱합니다: ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, '크기가 같은 분수 만들기 (빈칸 채우기): ' + n + '/' + d + ' = ' + (n * k) + '/□일 때, □ 안에 알맞은 수는 얼마인가요?',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        '분자에 곱한 수는 ' + k + ' 이므로, 분모에도 똑같이 곱합니다: ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, '분수 "' + nn + '/' + dd + '"을(를) 기약분수로 약분하세요:',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        '분자와 분모를 최대공약수로 똑같이 나눕니다: ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, '다음 중 \'이미 기약분수\'인 것은 어느 것인가요?',
        base, ['6/9', '8/12', '10/15'],
        base + ' 은(는) 분자와 분모의 공약수가 1뿐이므로 더 이상 약분할 수 없지만, 나머지 세 분수는 모두 더 약분할 수 있습니다.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, '다음 중 "' + base[0] + '/' + base[1] + '"와(과) 같은 식은 어느 것인가요?',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        '분자와 분모에 같은 수를 곱합니다: ' + k + ' 을(를) 더하면 ' + eq + ' (분자와 분모에 똑같은 수를 \'더하면\' 안 됩니다!).', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, '크기가 같은 분수를 완성하세요: ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + ', □ 안에 들어갈 수는 얼마인지 구하세요.',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        '은(는) ' + n + '/' + d + ' 의 분자와 분모에 곱할 수: ' + k2 + ' 배: ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4이 더 큽니다', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', '7/10이 더 큽니다', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8이 더 큽니다', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', '4/5가 더 큽니다', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, '크기가 같은 분수로 만들어 비교해 보면 "' + pack[0] + '"와(과) "' + pack[1] + '" 중에서 어느 쪽이 더 클까요?',
        pack[2], [pack[2] === pack[0] + ' 쪽이 더 큽니다' ? pack[1] + ' 쪽이 더 큽니다' : pack[0] + ' 쪽이 더 큽니다', '두 식의 답이 같습니다', '비교할 수 없습니다'],
        '통분하여 비교하기: ' + pack[3] + ' 이므로 ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, '대분수 "' + w + ' 과(와) ' + (base[0] * k) + '/' + (base[1] * k) + '"을(를) 기약분수로 약분하세요:',
        w + ' 과(와) ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' 과(와) ' + base[0] + '/' + base[1], w + ' 과(와) ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' 과(와) ' + base[0] + '/' + base[1]],
        '약분할 때는 분수 부분의 분자와 분모를 똑같이 ' + k + ' (으)로 나누고, 자연수 부분 ' + w + ' 은(는) 그대로 두면 ' + w + ' 과(와) ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, '"' + (base[0] * k) + '/' + (base[1] * k) + '"을(를) 기약분수로 약분하기:',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        '분자와 분모의 최대공약수는 ' + k + ', 똑같이 ÷ ' + k + ' 을(를) 더하면 ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, '4학년 1반에는 모두 ' + tot + ' 명의 학생이 있고, 그중 ' + part + ' 명이 안경을 썼습니다. 안경을 쓴 학생은 반 전체의 몇 분의 몇인가요? (기약분수로 나타내세요)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' 을(를) 기약분수로 약분하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, '진분수 "2/3"의 분자와 분모에 【똑같이 2를 더해】 "4/5"로 만들면 분수의 크기는 어떻게 변하나요?',
        '커졌습니다', ['변하지 않습니다', '작아졌습니다', '처음의 2배가 됩니다'],
        '크기가 같은 분수를 만들 때는 분자와 분모에 같은 수를 "곱해야" 하지 "더하면" 안 됩니다! 2/3 = 10/15, 4/5 = 12/15이므로, 같은 양수를 더하면 진분수의 크기가 커집니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, '분수 "' + n + '/' + d + '"의 분자에 ' + addN + ' 을(를) 더할 때, 분수의 크기가 변하지 않으려면 분모에는 얼마를 【더해야】 하나요?',
        String(addD), [String(addN), String(d * k), String(k)],
        '분자가 ' + n + ' 을(를) 곱하여 ' + (n + addN) + ' ( ' + k + ' 배), 따라서 분모에도 ' + k + ' 을(를) 곱하여 ' + (d * k) + ' 을(를) 곱해야 하므로 더할 수는 ' + (d * k) + ' − ' + d + ' = ' + addD + ' (똑같이 더하지 않도록 주의: ' + addN + '!)。',
        { mode: 'fill', trap: '분자에 수를 더할 때 분모에 더해야 할 수 구하기 (먼저 배수 구하기)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45분', '1시간', '3/4', '45/60', '9/20', '4/5'],
        ['40분', '1시간', '2/3', '4/10', '2/5', '3/5'],
        ['25 cm', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 mL', '1 L', '3/5', '3/50', '6/10', '2/3'],
        ['750 g', '1 kg', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + '"은(는) "' + pack[1] + '"의 몇 분의 몇인가요? (반드시 기약분수로 나타내세요)',
        pack[2], [pack[3], pack[4], pack[5]],
        '먼저 같은 단위로 바꾼 다음 약분하세요: ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: '단위 변환 후 기약분수로 약분하기' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, '다음 중 "' + pack[0] + '"와(과) "' + pack[1] + '" 사이에 있는 분수는 어느 것인가요?',
        pack[2], [pack[3], pack[4], pack[5]],
        '양쪽 분수를 같은 분모로 통분하면 두 수 사이에 있는 분수가 다음과 같음을 쉽게 찾을 수 있습니다: ' + pack[2] + '。',
        { mode: 'mc', trap: '두 분수 사이의 분수 찾기 (통분 활용)' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, '"2/3, 5/8, 7/12"을(를) 【큰 수부터 차례대로】 쓰세요 (모두 맞아야 정답입니다):',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        '분모를 24로 통분하면 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24이므로 2/3 > 5/8 > 7/12입니다.',
        { mode: 'mc', trap: '분모가 다른 세 분수의 크기 비교 (통분)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, '그림을 보고 【색칠하지 않은(빈)】 부분은 전체의 몇 분의 몇인지 구하세요. (기약분수로 나타내고, 색칠하지 않은 부분임을 주의하세요!)',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        '색칠하지 않은 부분은 ' + (pack[0] - pack[1]) + ' 칸이므로 전체의 ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' (색칠한 부분인 다음 답과 헷갈리지 마세요: ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: '색칠하지 않은(빈) 부분 구하기' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1과 2/3'], [7, 4, '1과 3/4'], [9, 4, '2와 1/4'], [11, 5, '2와 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, '가분수 "' + (base[0] * k) + '/' + (base[1] * k) + '"을(를) 기약분수로 약분하고 대분수로 나타내세요:',
        base[2], [base[0] + '/' + base[1], '1과 1/' + base[1], '3과 1/' + base[1]],
        '먼저 분자와 분모를 똑같이 ' + k + ' 을(를) 더하면 ' + base[0] + '/' + base[1] + ' (으)로 나눈 다음 대분수로 바꾸면 ' + base[2] + '。',
        { mode: 'fill', trap: '가분수를 대분수로 바꾸거나 약분하는 것을 잊지 않기' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(사고력 문제) 어떤 분수를 기약분수로 약분하면 "' + base[0] + '/' + base[1] + '"이(가) 되고, 처음 분수의 분자와 분모의 합은 ' + sum + ' 입니다. 처음 분수는 얼마인가요?',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        '기약분수의 분자와 분모의 합은 ' + (base[0] + base[1]) + ' 이고, 분모와 분자에 곱할 수 = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + ' 이므로, 처음 분수 = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: '분자와 분모의 합으로 약분하기 전의 원래 분수 구하기' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(서술형 문장제) 크기가 같은 피자가 각자 한 판씩 있습니다. ' + p[0] + ' 은(는) 3/4판을 먹었고, ' + p[1] + ' 은(는) 9/12판을 먹었으며, 민수는 5/6판을 먹었습니다. 누가 가장 많이 먹었나요? 그리고 먹은 양이 같은 두 사람은 누구인가요?',
        '민수가 가장 많이 먹었고, ' + p[0] + ' 하고 ' + p[1] + ' 이(가) 먹은 양이 같습니다',
        [p[1] + ' 이(가) 가장 많이 먹었고, ' + p[0] + ' 와(과) 민수가 먹은 양이 같습니다', p[0] + ' 이(가) 가장 많이 먹었고, 세 사람 모두 다릅니다', '세 사람이 먹은 양이 모두 같습니다'],
        '분모를 12로 통분하면 3/4 = 9/12이므로 ( ' + p[0] + ' 와(과) ' + p[1] + ' 이(가) 먹은 양이 같고), 5/6 = 10/12가 가장 크므로 민수가 가장 많이 먹었습니다!',
        { mode: 'mc', trap: '크기가 같은 분수 찾기 및 세 분수의 크기 비교' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, '계산하세요: ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (기약분수로 나타내세요)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        '분모가 같은 분수의 덧셈은 분모는 그대로 두고 분자끼리 더합니다: (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, '계산하세요: ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (기약분수로 나타내세요)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, '계산하세요: 1 − ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1과 ' + n + '/' + d, H.frac(d - n + 1, d)],
        '1을 ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, '계산하세요: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (약분하여 대분수로 나타내세요)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        '분자끼리 더하면 ' + (a + b) + '/' + d + ' 이므로, 약분하여 대분수로 나타내면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, '계산하세요: ' + w1 + ' 과(와) ' + a + '/' + d + ' + ' + w2 + ' 과(와) ' + b + '/' + d + ' = (기약분수로 나타내세요)',
        ans, [(w1 + w2) + ' 과(와) ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        '자연수는 자연수끼리, 분수는 분수끼리 더합니다: (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, '계산하세요: ' + w1 + ' 과(와) ' + a + '/' + d + ' + ' + w2 + ' 과(와) ' + b + '/' + d + ' = (약분하여 대분수로 나타내세요)',
        ans, [(w1 + w2) + ' 과(와) ' + (a + b) + '/' + d, (w1 + w2) + ' 과(와) ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        '자연수 부분은 ' + (w1 + w2) + ' 이고, 분수 부분은 ' + (a + b) + '/' + d + ' (1 이상이면 받아올림해야 합니다!)이며, 정리해서 약분하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, '계산하세요: ' + w1 + ' 과(와) ' + a + '/' + d + ' − ' + w2 + ' 과(와) ' + b + '/' + d + ' = (기약분수로 나타내세요)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        '자연수끼리 빼면 ' + (w1 - w2) + ' 이고, 분자끼리 빼면 ' + (a - b) + '/' + d + ' 이므로, 약분하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' 과(와) ' + (d - r) + '/' + d;
      return H.mkQ(1, '계산하세요: ' + w1 + ' − ' + w2 + ' 과(와) ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' 과(와) ' + r + '/' + d, (w1 - w2) + ' 과(와) ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' 과(와) ' + r + '/' + d],
        '수 ' + w1 + ' 을(를) ' + (w1 - 1) + ' 과(와) ' + d + '/' + d + ', 여기서 빼기 ' + w2 + ' 과(와) ' + r + '/' + d + ' = ' + ans + ' (받아내림 1을 빼먹지 않도록 주의하세요!).', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, '계산하세요: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (약분하여 대분수로 나타내세요)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, '계산하세요: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (기약분수로 나타내세요)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        '왼쪽부터 차례대로 계산합니다: (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, '빨간 끈의 길이는 ' + w1 + ' 과(와) ' + a + '/' + d + ' m이고, 파란색 줄의 길이는 ' + w2 + ' 과(와) ' + b + '/' + d + ' m입니다. 두 줄의 길이를 합하면 모두 몇 m인가요? (기약분수로 나타내세요)',
        ans + ' m', [(w1 + w2) + ' 과(와) 6/8 m', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' m', (w1 + w2 + 1) + ' m'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' 과(와) 6/8 = ' + ans + ' m입니다.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, '병에 오렌지 주스가 ' + w + ' 과(와) ' + r + '/' + d + ' L 들어 있었습니다. 그중에서 ' + drink + '/' + d + ' L를 마셨다면 남은 오렌지 주스는 몇 L인가요?',
        w + ' 과(와) ' + (r - drink) + '/' + d + ' L', [(w - 1) + ' 과(와) ' + (r - drink) + '/' + d + ' L', w + ' 과(와) ' + (r + drink) + '/' + d + ' L', (r - drink) + '/' + d + ' L'],
        w + ' 과(와) ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' 과(와) ' + (r - drink) + '/' + d + ' L입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, '계산하세요: ' + w1 + ' 과(와) ' + a + '/' + d + ' − ' + w2 + ' 과(와) ' + b + '/' + d + ' = (분자끼리 뺄 수 없을 때는 자연수에서 1을 받아내림해야 함에 주의하세요!)',
        ans, [(w1 - w2) + ' 과(와) ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        '분자 ' + a + ' ＜ ' + b + ' 이므로 자연수에서 1을 받아내림해야 합니다: ' + w1 + ' 과(와) ' + a + '/' + d + ' = ' + (w1 - 1) + ' 과(와) ' + (a + d) + '/' + d + ', 빼기 ' + w2 + ' 과(와) ' + b + '/' + d + ' 을(를) 더하면 ' + ans + ' (분자를 거꾸로 빼지 않도록 주의하세요: ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: '받아내림이 있는 대분수의 뺄셈에서 분자를 거꾸로 빼는 실수 주의' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, '계산하세요: ' + wTot + ' − (' + wSub + ' 과(와) ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        '괄호 안을 먼저 계산하면 = ' + wSub + ' 과(와) ' + (b + c) + '/' + d + ' 이고, 이것을 ' + wTot + ' 에서 받아내림하여 빼면 ' + ans + '。',
        { mode: 'fill', trap: '괄호 앞의 뺄셈 기호를 풀 때 부호를 바꾸지 않음' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, '계산하세요: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (다음 계산을 먼저 하면 안 됨에 주의하세요: ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        '덧셈과 뺄셈은 왼쪽부터 차례대로 계산해야 합니다: ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' 이고, 여기에 ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: '덧셈과 뺄셈이 섞여 있을 때 오른쪽 덧셈을 먼저 계산하는 실수 주의' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ' 의 책가방 무게는 ' + w1 + ' 과(와) ' + a + '/' + d + ' kg으로, ' + p[1] + ' 의 책가방보다 1과 ' + b + '/' + d + ' kg "더 무겁습니다". ' + p[1] + ' 의 책가방 무게는 몇 kg인가요? (기약분수로 나타내세요)',
        ans + ' 킬로그램', [H.mixedFrac(w1 * d + a + d + b, d) + ' 킬로그램', H.mixedFrac(diffN + d, d) + ' 킬로그램', (w1 - 1) + ' 과(와) 1/4 kg'],
        p[0] + ' 의 책가방이 더 무거우므로, ' + p[1] + ' 의 책가방이 더 가볍습니다. 따라서 뺄셈으로 구합니다: ' + w1 + ' 과(와) ' + a + '/' + d + ' - 1과 ' + b + '/' + d + ' = ' + ans + ' kg ("무겁다"는 말만 보고 덧셈을 쓰지 않도록 주의하세요!).',
        { mode: 'fill', trap: '역방향 비교 문제에서 뺄셈과 받아내림 활용하기' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, '길이가 ' + orig + ' m의 리본에서 먼저 ' + u1 + '/' + d + ' m를 잘라 내고, 다시 ' + u2 + '/' + d + ' m를 잘라 내면 남은 리본은 몇 m인가요? (기약분수로 나타내세요)',
        ans + ' m', [H.mixedFrac(orig * d - u1, d) + ' m', H.mixedFrac(remN + d, d) + ' m', (orig - 1) + ' 과(와) 2/3 m'],
        '모두 잘라 낸 길이는 10/6 = 1과 2/3 m이므로, 남은 길이는 ' + orig + ' - 1과 2/3 = ' + ans + ' m입니다.',
        { mode: 'fill', trap: '두 분수를 연달아 뺀 후 받아내림 및 약분하기' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, '간편하게 계산하기: ' + w1 + ' 과(와) ' + a + '/' + d + ' − ' + w2 + ' 과(와) ' + b + '/' + d + ' + ' + w3 + ' 과(와) ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        '기호를 함께 옮겨 자연수를 먼저 만듭니다: (' + w1 + ' 과(와) 2/7 + ' + w3 + ' 과(와) 5/7) - ' + w2 + ' 과(와) 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' 과(와) 4/7 = ' + ans + '。',
        { mode: 'fill', trap: '계산 순서를 바꾸어 자연수를 만든 뒤 받아내림 뺄셈하기' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(서술형 문장제) 빈 물통의 들이는 ' + cap + ' L입니다. 어머니께서 먼저 물 ' + w1 + ' 과(와) ' + a + '/' + d + ' L를 붓고, 다시 ' + w2 + ' 과(와) ' + b + '/' + d + ' L를 부었습니다. 물통을 가득 채우려면 물을 몇 L 더 부어야 하나요? (반드시 괄호를 사용한 식을 세우고 기약분수로 나타내세요)',
        ans + ' L', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' L', H.mixedFrac(remN + d, d) + ' L', H.mixedFrac(remN + 2, d) + ' L'],
        '가로셈 식: ' + cap + ' − (' + w1 + ' 과(와) ' + a + '/' + d + ' + ' + w2 + ' 과(와) ' + b + '/' + d + ') = ' + cap + ' - 4와 3/5 = ' + ans + ' L입니다.',
        { mode: 'word', trap: '괄호로 묶어 더한 뒤 받아내림 뺄셈 및 약분하기' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(서술형 문장제) 길이가 ' + w1 + ' 과(와) ' + a + '/' + d + ' m인 밧줄과 길이가 ' + w2 + ' 과(와) ' + b + '/' + d + ' m인 밧줄을 묶어 이었을 때, 매듭에 모두 ' + knot + '/' + d + ' m가 사용되었습니다. 묶은 후 긴 밧줄의 전체 길이는 몇 m인가요? (기약분수로 나타내세요)',
        ans + ' m', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' m', H.mixedFrac(totN - knot, d) + ' m', H.mixedFrac(totN + d, d) + ' m'],
        '가로셈 식: ' + w1 + ' 과(와) ' + a + '/' + d + ' + ' + w2 + ' 과(와) ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' m (매듭에 사용된 길이를 빼는 것을 잊지 마세요!).',
        { mode: 'word', trap: '밧줄을 이어 묶을 때 매듭으로 줄어든 길이 빼기' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['영', '월', '화', '수', '목', '금', '토', '칠', '八', '구'];
      var wRead = w >= 10 ? ('십 ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' 점 ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' 점 ' + ch[d1] + ' 십 ' + ch[d2];
      return H.mkQ(1, '소수 "' + w + '.' + d1 + d2 + '"의 올바른 읽기는 무엇인가요?',
        ans, [bad1, wRead + ' 점 영 ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' 점 ' + wRead],
        '소수점 아래의 숫자는 하나씩 차례대로 읽어야 합니다("몇십몇"으로 읽으면 안 됩니다): "' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, '소수 "' + a + '.' + b + c + '"에서 "소수 첫째 자리"에 있는 숫자는 무엇일까요?',
        String(b), [String(c), String(a), '0'],
        '소수점 오른쪽 첫 번째 자리가 소수 첫째 자리이므로 숫자 ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, '소수 "' + a + '.' + b + c + '"에서 숫자 "' + c + '"이(가) 나타내는 수는 얼마인가요?',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' 은(는) 소수 둘째 자리(소수점 아래 둘째 자리)에 있으므로 ' + c + ' 개의 0.01, 즉 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, '은(는) ' + t + ' 개의 10, ' + u + ' 개의 1, ' + d1 + ' 개의 0.1과 ' + d2 + ' 개의 0.01로 이루어진 수는 얼마일까요?',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        '자릿값에 맞추어 쓰면: ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, '다음 중 "' + w + '.' + d1 + '"와(과) 값이 같은 소수는 어느 것일까요?',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        '소수의 맨 끝에 "0"을 붙이거나 지워도 소수의 크기는 변하지 않습니다(' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0); 하지만 중간에 0을 넣으면 크기가 달라집니다!', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, '소수 "' + w + '.' + d1 + ' 00"을 가장 간단한 소수로 나타내세요:',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        '소수 맨 끝의 필요 없는 0을 지우면 ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, '소수 "' + pack[0] + '"을(를) 기약분수로 나타내세요:',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' 을(를) 분수로 나타낸 뒤 약분하여 기약분수로 만들면 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, '"' + dollars + ' 달러 ' + cents + ' 센트"를 "달러" 단위의 소수로 나타내세요(소수 둘째 자리까지):',
        ans + ' 원', [dollars + '.' + cents + ' 원', (dollars + cents / 10).toFixed(2) + ' 원', (dollars * 10 + cents / 10).toFixed(2) + ' 원'],
        '1달러 = 100센트, ' + cents + ' 센트 = ' + (cents / 100).toFixed(2) + ' 달러이므로 모두 ' + ans + ' 원입니다.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, '"' + m + ' m ' + cm + ' cm"를 "m" 단위의 소수로 나타내세요:',
        ans + ' m', [H.fmt(m + cm / 10, 2) + ' m', (m * 100 + cm) + ' m', H.fmt(m + cm / 1000, 3) + ' m'],
        '1 m = 100 cm, ' + cm + ' cm = ' + (cm / 100) + ' m이므로 모두 ' + ans + ' m입니다.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, '"' + x + '"와(과) "' + y + '" 중 어느 소수가 더 클까요?',
        x + ' 쪽이 더 큽니다', [y + ' 쪽이 더 큽니다', '두 수의 크기가 같습니다', '비교할 수 없습니다'],
        '먼저 소수 첫째 자리를 비교하면: ' + x + ' = ' + x + ' 0이고, 소수 첫째 자리는 ' + a + ' ＞ ' + b + ' 이므로 ' + x + ' 이(가) 더 큽니다(자릿수가 많다고 더 크다고 생각하지 마세요!).', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, '소수 "' + w + '.' + d1 + d2 + '"에는 0.01이 모두 몇 개 들어 있을까요?',
        cnt + ' 개', [d2 + ' 개', (d1 * 10 + d2) + ' 개', (cnt * 10) + ' 개'],
        '1 = 0.01이 100개, 0.1 = 0.01이 10개이므로 모두 ' + cnt + ' 개의 0.01이 있습니다.', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, '어떤 수는 ' + w + ' 개의 1과 ' + c + ' 개의 0.01로 이루어진 수를 소수로 쓰면 얼마일까요?',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        '소수 첫째 자리에 숫자가 없으면 반드시 0을 채워 자리를 지켜야 합니다: ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, '다음 중 소수에서 모든 "0"을 지웠을 때 수의 크기가 "변하는" 것은 어느 것일까요?',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' 의 0은 소수 첫째 자리(중간 자릿값)에 있으므로 지우면 ' + w + '.' + d + ' 이(가) 되어 값이 커집니다! 나머지 세 보기의 0은 모두 맨 끝에 있습니다.',
        { mode: 'mc', trap: '중간의 0은 지울 수 없고, 끝의 0만 지울 수 있습니다' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, '"' + c + ', ' + a + ', ' + d + ', ' + b + '"을(를) 【작은 것부터 큰 것】 순서로 나열하세요(모두 맞혀야 정답):',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        '수 ' + c + ' 에 0을 채워 ' + c + ' 0으로 보고, 자리별로 차례대로 비교하면 ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: '소수 한 자리 수를 소수 두 자리 수보다 작다고 잘못 생각함' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, '100 m 달리기 결승에서 ' + p[0] + ' 은(는) ' + t2 + ' 초, ' + p[1] + ' 은(는) ' + t1 + ' 초, ' + p[2] + ' 은(는) ' + t3 + ' 초를 기록했습니다. 우승자는 누구일까요?',
        p[1], [p[0], p[2], p[0] + ' 하고 ' + p[1] + ' 공동 우승'],
        '달리기 기록은 시간이 짧을수록 빠릅니다! 13.85 ＜ 13.90 ＜ 14.02이므로 ' + p[1] + ' 이(가) 우승자입니다(가장 큰 숫자를 고르지 않도록 주의하세요!).',
        { mode: 'mc', trap: '달리기 시간은 작을수록 빠름' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, '"0.5"와 "0.6" 사이(0.5와 0.6은 제외)에 있는 "소수 두 자리 수"는 모두 몇 개일까요?',
        '9개', ['0개', '10개', '무한히 많음'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59로 딱 9개의 소수 두 자리 수가 있습니다(소수 자릿수 제한이 없다면 무한히 많습니다).',
        { mode: 'mc', trap: '소수 두 자리 수의 개수(9개, 0이나 10으로 잘못 답하지 마세요)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, '"' + m + ' m ' + cm + ' cm"를 "m" 단위의 소수로 바르게 나타낸 것은 무엇일까요?',
        m + '.0' + cm + ' m', [m + '.' + cm + ' m', m + '.' + cm + ' 0 m', '0.' + m + cm + ' m'],
        cm + ' cm = ' + cm + '/100 m = 0.0 ' + cm + ' m이며, 소수 첫째 자리에 0을 채워야 하므로 ' + m + '.0' + cm + ' m입니다(' + m + '.' + cm + ' m는 ' + m + ' m ' + (cm * 10) + ' cm가 아닙니다!).',
        { mode: 'mc', trap: '한 자리 수 cm를 m로 바꿀 때 소수 첫째 자리 0을 빠뜨림' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, '소수 "' + d + '.0' + d + '"에서 일의 자리 "' + d + '"은(는) 소수 둘째 자리 "' + d + '"의 몇 배일까요?',
        '100배', ['10배', '1000배', '1배'],
        '일의 자리는 ' + d + ' 을(를), 소수 둘째 자리는 0.0 ' + d + ' 을(를) 나타내며 두 자리 차이(10 × 10)가 나므로 100배입니다!',
        { mode: 'mc', trap: '두 자리 차이는 10배가 아니라 100배임' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(사고력 문제) 숫자 카드 "0, 3, 5, 8"과 소수점을 각각 한 번씩 사용하여 "3보다 큰 가장 작은 소수 두 자리 수"를 만들면 얼마일까요?',
        '30.58', ['3.058', '35.08', '3.58'],
        '반드시 "소수 두 자리 수"(소수점 아래가 딱 두 자리)여야 하고 카드 4장을 모두 써야 하므로 자연수 부분은 두 자리여야 합니다. 3보다 크면서 가장 작으려면 자연수 부분은 가장 작은 두 자리 수인 30, 소수 부분은 58로 하여 30.58이 됩니다(3.058은 소수 세 자리 수이므로 조건에 맞지 않습니다!).',
        { mode: 'mc', trap: '소수 두 자리 수로 제한하고 카드 4장을 모두 사용' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(문장제) 제자리멀리뛰기 대회에서 ' + p[0] + ' 은(는) 1.65 m, ' + p[1] + ' 은(는) 1.7 m, ' + p[2] + ' 은(는) 1 m 68 cm를 뛰었습니다. 1등, 2등, 3등을 순서대로 나열하세요(모두 맞아야 점수 인정):',
        p[1] + ' (1등), ' + p[2] + ' (2등), ' + p[0] + ' (3등)',
        [p[2] + ' (1등), ' + p[0] + ' (2등), ' + p[1] + ' (3등)', p[0] + ' (1등), ' + p[2] + ' (2등), ' + p[1] + ' (3등)', p[1] + ' (1등), ' + p[0] + ' (2등), ' + p[2] + ' (3등)'],
        '모두 m로 바꾸면: ' + p[1] + ' 1.70 m ＞ ' + p[2] + ' 1.68 m ＞ ' + p[0] + ' 1.65 m(멀리뛰기는 거리가 멀수록 순위가 높습니다!).',
        { mode: 'mc', trap: '단위 통일 및 소수 한 자리 수에 0을 채워 비교' });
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
      return H.mkQ(1, '계산하세요: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        '소수점을 맞추어 더하면: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '계산하세요: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        '소수점을 맞추어 자리별로 더하고, 끝에 0이 있으면 생략하여 간단히 나타내면 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, '계산하세요: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        '소수점을 맞추어 계산할 때, 소수 첫째 자리에서 뺄 수 없으면 일의 자리에서 1을 받아내림합니다: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, '계산하세요: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        '소수점을 맞추어 받아내림하여 빼면 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' = (끝자리가 아니라 소수점을 맞추는 것에 주의하세요!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        '수 ' + a + ' 을(를) ' + a.toFixed(2) + ' 으로 쓰고 소수점을 맞추어 더하면: ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        '자연수의 소수점은 일의 자리 오른쪽에 있으므로(' + a + '.00), 소수점을 맞추어 더하면 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' 은(는) ' + p1.toFixed(1) + ' 달러짜리 ' + i1 + ' 한 벌과 ' + p2.toFixed(1) + ' 달러짜리 ' + i2 + ' 어치를 샀습니다. 모두 몇 달러를 내야 하나요?',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' 높이 ' + h1.toFixed(2) + ' m이고, ' + p[1] + ' 높이 ' + h2.toFixed(2) + ' m입니다. ' + p[0] + ' 은(는) ' + p[1] + ' 보다 몇 m 더 높을까요?',
        H.fmt(diff, 2) + ' m', [H.fmt(H.rd(h1 + h2, 2), 2) + ' m', H.fmt(H.rd(diff + 0.1, 2), 2) + ' m', H.fmt(H.rd(diff + 0.02, 2), 2) + ' m'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' m입니다.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, '간편하게 계산하기: ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        '먼저 ' + a + ' + ' + c + ' 을(를) 10으로 만든 뒤 더하기 ' + b + ' 을(를) 더하면 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, '계산하세요: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = (끝자리의 필요 없는 0을 지우세요)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + ', 끝의 0을 지우면 ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, '간편하게 계산하기: ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        '연속으로 두 수를 빼는 것 = 두 수의 합을 빼는 것: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, '다음 중 어떤 자연수가 "' + a + ' + ' + b + '\'의 계산 결과에 가장 가까운 몇천은 어느 것인가요?',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + ', 합계는 약 ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, '계산하세요: ' + a + ' − ' + b.toFixed(2) + ' = (.00을 채우고 연속 받아내림하는 것에 주의하세요!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        '반드시 ' + a + ' 에 0을 채워 ' + a + '.00으로 쓴 뒤 뺄셈해야 합니다: ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (가장 흔한 실수: 받아내림하지 않고 소수 부분을 그대로 내려 적는 것!).',
        { mode: 'fill', trap: '자연수에서 소수를 뺄 때 .00을 채워 받아내림하는 것을 빠뜨림' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, '계산하세요: ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' = (먼저 빼지는 수의 소수 둘째 자리에 0을 채우는 것을 잊지 마세요!)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        '수 ' + a.toFixed(1) + ' 을(를) ' + a.toFixed(2) + ' 으로 고친 뒤 받아내림하여 빼면: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: '소수 한 자리 수에서 두 자리 수를 뺄 때 소수 둘째 자리 0을 빠뜨림' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' 모두 ' + a.toFixed(1) + ' 원이고, ' + p[1] + ' 보다 "더 적게"' + diff.toFixed(2) + ' 원입니다. ' + p[1] + ' 은(는) 얼마를 가지고 있을까요?',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ' 은(는) ' + p[1] + ' 적으므로, 즉 ' + p[1] + ' 더 많으므로 덧셈을 합니다: ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' 달러입니다("적다"를 보고 잘못 빼지 마세요!).',
        { mode: 'fill', trap: '역방향 비교: \'더 적다\'고 할 때 반대로 더하기' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, '주스 한 병에 원래 ' + L + ' L가 들어 있었는데, 어머니께서 ' + ml + ' mL를 더 부으셨습니다. 지금 병 안에 들어 있는 주스는 모두 몇 "L"일까요?',
        H.fmt(ans, 2) + ' L', [H.fmt(H.rd(L + ml, 2), 2) + ' L', H.fmt(H.rd(L + ml / 100, 2), 2) + ' L', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' L'],
        '먼저 단위를 통일하면: ' + ml + ' mL를 더하면 = ' + (ml / 1000) + ' L이므로, 모두 ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' L입니다.',
        { mode: 'fill', trap: 'L와 mL를 단위 변환하지 않고 바로 더함' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, '계산하세요: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        '먼저 괄호 안을 계산하면: ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + '. 그다음 계산하면 ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: '괄호를 풀 때 부호를 바꾸지 않음 및 자연수 받아내림 실수' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, '서연이가 ‘' + a + ' + ' + b + '"을(를) 계산할 때, 실수로 ' + b + ' 의 소수점을 잘못 보아 오른쪽으로 한 자리 옮겨서 ' + (b * 10).toFixed(1) + ' 로(으로) 잘못 더했습니다. 잘못 계산한 답은 바른 답보다 얼마나 더 클까요?',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        '잘못 계산한 답 = ' + wrong + ', 바른 답 = ' + right + '; 더 큰 값 = ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: '소수점을 잘못 보고 계산했을 때의 차이 구하기' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(서술형 문제) ' + name + ' 은(는) 서점에서 ' + p1.toFixed(1) + ' 달러짜리 동화책 한 권과 ' + p2.toFixed(1) + ' 달러짜리 필통 하나를 사고, 계산할 때 10달러 할인 쿠폰을 사용했습니다(총금액에서 10달러 할인). 100달러 지폐를 냈다면 거스름돈은 얼마일까요?(괄호를 사용하여 식을 세우세요)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        '식: 100 − (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' 원입니다.',
        { mode: 'word', trap: '할인 쿠폰 적용 및 괄호를 이용한 거스름돈 계산' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(서술형 문제) 통을 포함한 땅콩기름 한 통의 무게는 ' + full.toFixed(2) + ' kg입니다. 땅콩기름의 "절반"을 쓰고 난 뒤, 통을 포함한 전체 무게는 ' + half.toFixed(2) + ' kg입니다. 처음 통 안에 있던 땅콩기름은 몇 kg이고, 빈 통의 무게는 몇 kg인가요?',
        '땅콩기름 ' + H.fmt(oil, 1) + ' kg, 빈 통 ' + empty.toFixed(2) + ' 킬로그램',
        ['땅콩기름 ' + H.fmt(oil / 2, 1) + ' kg, 빈 통 ' + empty.toFixed(2) + ' 킬로그램',
         '땅콩기름 ' + H.fmt(oil, 1) + ' kg, 빈 통 ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' 킬로그램',
         '땅콩기름 ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' kg, 빈 통 ' + empty.toFixed(2) + ' 킬로그램'],
        '기름 절반의 무게 = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' kg; 통 전체 기름의 무게 = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' kg; 빈 통 = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' kg "더 무겁습니다".',
        { mode: 'word', trap: '통 무게를 빼지 않고 기름 절반 무게만 뺌' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, '그림을 보고 이 직사각형의 둘레를 구하세요:',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        '직사각형의 둘레 = (가로 + 세로) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, '그림을 보고 이 정사각형의 둘레를 구하세요:',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        '정사각형의 둘레 = 한 변의 길이 × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, '정사각형 손수건의 둘레가 ' + p + ' 센티미터일 때, 한 변의 길이는 몇 센티미터인가요?',
        s + ' 센티미터', [(p / 2) + ' 센티미터', (p - 4) + ' 센티미터', (s * s) + ' 센티미터'],
        '정사각형 한 변의 길이 = 둘레 ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' 센티미터입니다.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, '직사각형 액자의 둘레가 ' + p + ' cm이고, 가로가 ' + L + ' cm일 때, 세로는 몇 cm인가요?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        '가로 + 세로 = ' + p + ' ÷ 2 = ' + (L + W) + ' cm; 세로 = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (2로 나누는 것을 잊지 마세요!).', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, '그림의 L자 모양 다각형(모든 각이 직각)에서 변의 길이 평행이동을 이용해 둘레를 구하세요:',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        '안쪽으로 들어간 모서리의 가로와 세로 짧은 변을 바깥쪽으로 평행이동하면, 딱 맞게 가로가 ' + L + ' cm, 세로가 ' + W + ' cm인 온전한 직사각형이 됩니다! 둘레 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, '직사각형 농구장의 가로는 ' + L + ' 미터, 세로는 ' + W + ' 미터입니다. 현우가 농구장 바깥 둘레를 따라 ' + laps + ' 바퀴를 달렸다면, 모두 몇 미터를 달렸나요?',
        tot + ' m', [p + ' m', ((L + W) * laps) + ' m', (L * W * laps) + ' m'],
        '1바퀴 둘레 = (' + L + ' + ' + W + ') × 2 = ' + p + ' m이고, ' + laps + ' 바퀴 = ' + p + ' × ' + laps + ' = ' + tot + ' m입니다.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, '어떤 직사각형의 세로가 ' + W + ' 센티미터이고, 가로는 세로의 2배일 때, 이 직사각형의 둘레는 몇 센티미터인가요?',
        p + ' 센티미터', [(L + W) + ' 센티미터', (W * 4) + ' 센티미터', (L * W) + ' 센티미터'],
        '가로 = ' + W + ' × 2 = ' + L + ' 센티미터; 둘레 = (' + L + ' + ' + W + ') × 2 = ' + p + ' 센티미터입니다.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, '불규칙한 사각형의 네 변의 길이가 각각 ' + a + ' cm, ' + b + ' cm, ' + c + ' cm와 ' + d + ' cm일 때, 둘레는 몇 cm인가요?',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        '바깥쪽 네 변의 길이를 모두 더합니다: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? '정오각형' : (sides === 6 ? '정육각형' : '정팔각형');
      return H.mkQ(1, '도형 ' + sName + ' 의 각 변의 길이는 모두 ' + len + ' cm일 때, 둘레는 몇 cm인가요?',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' 모두 ' + sides + ' 개의 길이가 같은 변이 있으므로, 둘레 = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, '\'둘레\'의 개념에 대한 다음 설명 중 \'옳은\' 것은 무엇인가요?',
        '둘레는 닫힌 평면도형의 바깥쪽 테두리 선의 전체 길이이며, 길이 단위(예: cm, m)로 잽니다',
        ['둘레는 도형 내부가 차지하는 크기이며, cm²로 잽니다', '둘레가 더 큰 직사각형은 넓이도 반드시 더 큽니다', '도형 내부의 구분선도 둘레에 포함해야 합니다'],
        '둘레는 도형의 \'가장 바깥쪽\' 테두리 한 바퀴의 전체 길이만 계산하며, 단위는 cm 또는 m이고(cm²가 아님), 내부 선은 포함하지 않습니다.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, '직사각형 책상의 세로가 ' + W + ' cm이고, 가로는 세로보다 ' + d + ' cm 더 길 때, 책상 윗면의 둘레는 몇 cm인가요?',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        '가로 = ' + W + ' + ' + d + ' = ' + L + ' cm; 둘레 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, '한 변의 길이가 각각 ' + s + ' cm인 정사각형 두 개를 나란히 붙여 큰 직사각형을 만들었을 때, 이 큰 직사각형의 둘레는 몇 cm인가요?',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        '새 직사각형의 가로는 ' + (2 * s) + ' cm, 세로가 ' + s + ' cm, 둘레 = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (맞붙은 2개의 변은 안쪽에 숨겨져 둘레에 포함되지 않습니다!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, '그림의 \'움푹 들어간 모양\' 다각형(모든 각이 직각)의 둘레를 구하세요: (위쪽의 움푹 들어간 두 세로 변에 주의하세요!)',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        '바깥쪽 직사각형의 둘레 = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm; 위쪽 가로 밑변을 위로 올려 메운 뒤에도 좌우로 깊이 ' + nd + ' cm인 들어간 변 2개가 더 있으므로, 전체 둘레 = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: '움푹 들어간 모양 둘레에서 안쪽 두 변을 빠뜨림' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, '꽃밭 주인이 긴 담벼락을 따라 가로 ' + L + ' 미터, 세로는 ' + W + ' 미터인 직사각형 화단을 울타리로 두르려고 합니다(담벼락 쪽 한 면은 울타리가 필요 없습니다). 최소 몇 미터의 울타리가 필요한가요?',
        minFence + ' m', [(2 * (L + W)) + ' m', (2 * L + W) + ' m', (L + W) + ' m'],
        '더 긴 변(' + L + ' 미터)을 담벼락에 대는 것이 가장 절약됩니다: 최소 가로 1개 + 세로 2개 = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' m 더 짧습니다!',
        { mode: 'fill', trap: '담벼락에 붙인 울타리는 3변만 두르기(긴 변을 담에 대면 최소)' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, '가로가 ' + L + ' cm, 세로가 ' + W + ' cm인 직사각형 모양으로 딱 맞게 구부린 철사를 풀어서 다시 정사각형을 만들었습니다. 이 정사각형의 한 변의 길이는 몇 cm인가요?',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        '철사의 전체 길이(둘레)는 변하지 않음 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm; 정사각형 한 변의 길이 = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: '모양을 다시 만들어도 둘레는 변하지 않음' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, '한 변의 길이가 ' + big + ' cm인 정사각형 종이의 한 모퉁이에서 한 변의 길이가 ' + cut + ' cm인 작은 정사각형을 잘라냈습니다. 남은 L자 모양 종이의 \'둘레\'는 몇 cm인가요?',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        '모퉁이에서 작은 정사각형을 잘라낸 후 생긴 두 개의 새 변은 잘려 나간 바깥쪽 두 변과 길이가 딱 같으므로, 평행이동하면 둘레는 전혀 변하지 않고 그대로 ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: '모퉁이를 자르면 둘레가 짧아진다고 잘못 생각함' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, '직사각형 게시판의 가로는 ' + L_m + ' 미터, 세로는 ' + W_cm + ' 센티미터입니다. 테두리에 레이스 장식을 한 바퀴 붙이려면 모두 몇 \'센티미터\'가 필요한가요?',
        p + ' 센티미터', [Math.round(2 * (L_m + W_cm)) + ' 센티미터', (L_cm + W_cm) + ' 센티미터', (p / 100) + ' 센티미터'],
        L_m + ' m = ' + L_cm + ' 센티미터; 둘레 = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' 센티미터입니다.',
        { mode: 'fill', trap: '미터와 센티미터 단위를 변환하지 않고 둘레를 구함' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, '가로가 ' + L + ' cm, 세로가 ' + W + ' cm인 직사각형 종이를 \'세로\'와 나란한 가운데 선을 따라 반으로 잘라 작은 직사각형 2개로 만들었습니다. 이 작은 직사각형 2개의 둘레의 합은 처음보다 몇 cm 더 늘어났나요?',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        '한 번 자르면 길이가 ' + W + ' cm인 새 잘린 변이 2개 생기므로, 전체 둘레가 늘어나는 양 = ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: '자르면 잘린 변 2개의 길이만큼 늘어남' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(서술형 문제) 가로가 ' + L + ' cm, 세로가 ' + W + ' cm인 직사각형 도화지에서 가장 큰 정사각형을 잘라냈습니다. 남은 작은 직사각형의 둘레는 몇 cm인지 구하세요.',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        '가장 큰 정사각형의 한 변의 길이 = ' + W + ' cm; 남은 작은 직사각형의 두 변은 ' + W + ' cm와 (' + L + ' − ' + W + ') = ' + remW + ' cm; 둘레 = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: '남은 직사각형의 둘레는 큰 둘레에서 작은 둘레를 빼서 구하면 안 됨' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(심화 문제) 모양과 크기가 완전히 같은 작은 직사각형 3개(가로 ' + L + ' cm, 세로가 ' + w + ' cm)를 나란히 붙여 큰 정사각형 하나를 만들었습니다. 작은 직사각형 한 개의 둘레와 만들어진 큰 정사각형의 둘레의 차는 몇 cm인가요?',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        '큰 정사각형 한 변의 길이 = ' + L + ' cm이므로, 둘레 = ' + L + ' × 4 = ' + bigP + ' cm; 작은 직사각형의 둘레 = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm; 차 = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: '도형 붙이기의 가로·세로 관계와 둘레 비교' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, '그림을 보고 이 직사각형의 넓이를 구하세요:',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        '직사각형의 넓이 = 가로 × 세로 = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, '그림을 보고 이 정사각형의 넓이를 구하세요:',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        '정사각형의 넓이 = 한 변의 길이 × 한 변의 길이 = ' + s + ' × ' + s + ' = ' + area + ' cm² (4를 곱하지 마세요!).',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['교실 한 칸의 바닥 넓이', '제곱미터(m²)', '제곱센티미터(cm²)', '미터(m)', '센티미터(cm)'],
        ['교통카드 한 장의 넓이', '제곱센티미터(cm²)', '제곱미터(m²)', '센티미터(cm)', '미터(m)'],
        ['농구장 한 곳의 넓이', '제곱미터(m²)', '제곱센티미터(cm²)', '미터(m)', '킬로미터(km)'],
        ['수학 공책 한 권의 표지 넓이', '제곱센티미터(cm²)', '제곱미터(m²)', '센티미터(cm)', '밀리미터(mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '\'을(를) 잴 때 가장 알맞은 단위는 무엇인가요?',
        pack[1], [pack[2], pack[3], pack[4]],
        '방/경기장 등 큰 넓이는 제곱미터(m²)를 사용하고, 카드/책 표지는 제곱센티미터(cm²)를 사용합니다.', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, '직사각형 포스터의 넓이가 ' + area + ' cm²이고, 가로가 ' + L + ' cm일 때, 세로는 몇 cm인가요?',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        '세로 = 넓이 ÷ 가로 = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, '정사각형 바닥 타일의 넓이가 ' + area + ' 제곱센티미터일 때, 한 변의 길이는 몇 센티미터인가요?',
        s + ' 센티미터', [(area / 4) + ' 센티미터', (area / 2) + ' 센티미터', (s + 1) + ' 센티미터'],
        '식 ' + s + ' × ' + s + ' = ' + area + ' 이므로, 한 변의 길이는 ' + s + ' 센티미터입니다 (넓이를 4로 나누지 마세요!).', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, '직사각형 컴퓨터실의 가로는 ' + L + ' 미터, 세로는 ' + W + ' 미터일 때, 바닥 넓이는 몇 제곱미터인가요?',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        '넓이 = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, '한 칸의 넓이가 1 cm²인 모눈종이 위에서, 어떤 모양이 온전한 칸 ' + cnt + ' 개와 반 칸 4개를 차지할 때, 이 모양의 넓이는 몇 cm²인가요?',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '반 칸 4개를 합치면 온전한 칸 2개가 되므로, 전체 넓이 = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, '어떤 직사각형의 세로가 ' + W + ' cm이고, 가로는 세로의 3배인 직사각형의 넓이는 몇 cm²인가요?',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        '가로 = ' + W + ' × 3 = ' + L + ' cm; 넓이 = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, '가로가 ' + L + ' cm, 세로가 ' + W + ' cm인 직사각형 스티커 2장을 겹치지 않게 붙였을 때, 전체 넓이는 몇 cm²인가요?',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        '겹치는 부분이 없으므로 넓이를 그대로 더합니다: ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, '거실의 가로는 ' + L + ' 미터, 세로는 ' + W + ' 미터입니다. 마루를 까는 데 1제곱미터당 비용이 ' + rate + ' 달러입니다. 모두 몇 달러를 내야 하나요?',
        cost + ' 원', [(2 * (L + W) * rate) + ' 원', (area + rate) + ' 원', (cost + rate) + ' 원'],
        '넓이 = ' + L + ' × ' + W + ' = ' + area + ' m²; 비용 = ' + area + ' × ' + rate + ' = ' + cost + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, '한 변이 8 cm인 정사각형과 가로 10 cm, 세로 6 cm인 직사각형은 둘레가 같습니다(모두 32 cm). 어느 쪽의 넓이가 더 넓고, 몇 cm² 더 넓은가요?',
        '정사각형이 4 cm² 더 넓습니다', ['직사각형이 4 cm² 더 넓습니다', '두 도형의 넓이가 같습니다', '정사각형이 8 cm² 더 넓습니다'],
        '정사각형 넓이 = 8 × 8 = 64 cm²; 직사각형 넓이 = 10 × 6 = 60 cm²; 둘레가 같을 때 정사각형의 넓이가 가장 큽니다(4 cm² 더 넓음).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, '정사각형의 한 변의 길이를 처음의 ' + k + ' 배로 늘리면, 넓이는 처음의 몇 배가 되나요?',
        (k * k) + ' 배', [k + ' 배', (k * 4) + ' 배', (k * 2) + ' 배'],
        '새 넓이 = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a²이므로, 처음의 ' + (k * k) + ' 배입니다!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' 제곱미터(' + m2 + ' m²)는 몇 제곱센티미터(cm²)와 같나요? (단위 변환 배수가 100이 아님에 주의하세요!)',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm이므로 1 m² = 100 × 100 = 10,000 cm²; ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: '제곱미터를 제곱센티미터로 바꿀 때 100배로 잘못 계산함' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, '정사각형 화단의 \'둘레\'가 ' + p + ' 미터일 때, \'넓이\'는 몇 제곱미터인가요?',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        '먼저 둘레로 한 변의 길이 구하기 = ' + p + ' ÷ 4 = ' + s + ' 미터; 그다음 넓이 구하기 = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: '둘레로부터 정사각형 넓이 역산하기' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, '직사각형의 둘레가 ' + p + ' cm이고, 가로가 ' + L + ' cm일 때, 넓이는 몇 cm²인가요?',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        '세로 = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm; 넓이 = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: '직사각형 둘레로 세로를 구할 때 2로 나누는 것을 빠뜨리고 넓이를 구함' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, '정사각형 색종이 한 장의 넓이가 ' + area + ' 제곱센티미터일 때, 이 색종이의 \'둘레\'는 몇 센티미터인가요?',
        p + ' 센티미터', [s + ' 센티미터', (area / 2) + ' 센티미터', (area) + ' 센티미터'],
        '먼저 ' + s + ' × ' + s + ' = ' + area + ' 에서 한 변의 길이 ' + s + ' cm를 구하면, 둘레 = ' + s + ' × 4 = ' + p + ' 센티미터입니다.',
        { mode: 'fill', trap: '넓이로부터 둘레 거꾸로 구하기' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, '직사각형 긴 탁자의 가로가 ' + L_m + ' 미터, 세로는 ' + W_cm + ' 센티미터일 때, 탁자 윗면의 넓이는 몇 제곱센티미터인가요?',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' 센티미터이므로, 넓이 = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'm와 cm 단위를 통일하지 않고 넓이를 구함' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, '가로 ' + L + ' cm, 세로가 ' + W + ' cm인 직사각형 종이에서 가장 큰 정사각형을 잘라 냈을 때, 남은 종이의 넓이는 몇 cm²인가요?',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        '가장 큰 정사각형의 한 변의 길이 = 세로 ' + W + ' cm이므로, 남은 넓이 = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: '가장 큰 정사각형을 잘라 내고 남은 넓이 구하기' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(풀이 과정 서술 문제) 직사각형 모양 부엌의 가로가 ' + L_m + ' 미터, 세로는 ' + W_m + ' m입니다. 한 변의 길이가 ' + tileCm + ' 센티미터인 정사각형 타일로 바닥을 빈틈없이 깔려고 합니다. 타일은 모두 몇 장 필요한가요?',
        tiles + ' 개', [(L_m * W_m) + ' 개', (tiles / 100) + ' 개', Math.round((L_m * W_m * 100) / tileCm) + ' 개'],
        '먼저 단위를 통일합니다: 가로 ' + (L_m * 100) + ' cm에 ' + ((L_m * 100) / tileCm) + ' 장, 세로 ' + (W_m * 100) + ' cm에 ' + ((W_m * 100) / tileCm) + ' 장을 깔 수 있으므로 모두 ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' 개입니다.',
        { mode: 'word', trap: '타일 깔기 단위 변환 (m²를 cm²로 바꿀 때는 10,000배)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(사고력 문제) 꽃밭 주인이 길이 ' + len + ' m인 울타리를 가지고 네 변의 길이가 모두 자연수(m 단위)인 직사각형(정사각형 포함) 화단을 만들려고 합니다. 이 화단의 넓이는 최대 몇 제곱미터인가요?',
        maxA + ' 제곱미터', [(len * len) + ' 제곱미터', ((s + 1) * (s - 1)) + ' 제곱미터', ((s + 2) * (s - 2)) + ' 제곱미터'],
        '둘레가 ' + len + ' m로 고정되어 있으므로, 가로 + 세로 = ' + (len / 2) + ' m입니다. 두 수의 차가 작을수록 곱이 커지므로, 가로 = 세로 = ' + s + ' m(정사각형)일 때 넓이가 최대가 됩니다: ' + s + ' × ' + s + ' = ' + maxA + ' 제곱미터!',
        { mode: 'word', trap: '둘레가 같을 때는 정사각형의 넓이가 가장 큼' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, '그림의 L자 모양 다각형(모든 각이 직각)을 보고 넓이를 구하세요:',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        '채우기 방법: 큰 직사각형 ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²에서 오른쪽 위 빈 부분 (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm²를 빼면 ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, '그림의 오목한 모양 도형(모든 각이 직각)을 보고 넓이를 구하세요:',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        '채우기 방법: 바깥 직사각형 ' + L + ' × ' + W + ' - 오목하게 파인 부분 ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, '직사각형 나무 액자의 바깥쪽 가로가 ' + L + ' cm, 바깥쪽 세로가 ' + W + ' cm이고, 가운데에 사진을 넣기 위해 가로 ' + inL + ' cm, 세로가 ' + inW + ' cm인 직사각형 모양으로 구멍을 뚫었습니다. 나무 액자 부분의 넓이는 몇 cm²인가요?',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        '나무 액자 넓이 = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, '\'T자 모양\' 안내판은 위쪽 가로 ' + topL + ' cm, 세로 ' + topW + ' cm인 가로 판자와 아래쪽 가로 ' + stemW + ' cm, 세로 ' + stemH + ' cm인 세로 기둥이 겹치지 않게 이어져 만들어졌습니다. 전체 넓이는 몇 cm²인가요?',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        '나누기 방법: 가로 판자 ' + (topL * topW) + ' + 세로 기둥 ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, '\'ㅗ자 모양\' 받침대는 아래쪽 가로 ' + botL + ' 미터, 세로는 ' + botH + ' m인 직사각형과 위쪽에 튀어나온 한 변의 길이가 ' + topS + ' m인 정사각형으로 이루어져 있습니다. 전체 넓이는 몇 제곱미터인가요?',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        '나누기 방법: ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, '한 변의 길이가 ' + s1 + ' cm인 정사각형과 한 변의 길이가 ' + s2 + ' cm인 정사각형 두 개를 겹치지 않게 나란히 붙였을 때, 전체 넓이는 몇 cm²인가요?',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        '전체 넓이 = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, '3단 계단 모양의 옆면 그림에서 각 계단의 너비가 모두 ' + w + ' cm이고, 세 계단의 높이는 차례대로 ' + h1 + ' cm, ' + (2 * h1) + ' cm와 ' + (3 * h1) + ' cm입니다. 이 도형의 전체 넓이는 몇 cm²인가요?',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        '세로로 직사각형 3개로 나누어 더하기: ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, '한 변의 길이가 ' + big + ' cm인 정사각형 도화지의 네 귀퉁이에서 한 변의 길이가 ' + cut + ' cm인 작은 정사각형을 하나씩 잘라 냈습니다. 남은 십자 모양 도화지의 넓이는 몇 cm²인가요?',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        '채우기 방법: ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, '가로가 ' + L + ' 미터, 세로는 ' + W + ' m인 직사각형 공원 한가운데에 한 변의 길이가 ' + pool + ' m인 정사각형 연못이 있고, 나머지 부분에는 모두 잔디를 심었습니다. 잔디밭의 넓이는 몇 제곱미터인가요?',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        '잔디밭 넓이 = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, '대칭인 \'H자 모양\' 간판의 바깥 테두리 가로가 ' + L + ' cm, 세로 ' + W + ' cm이고, 위쪽과 아래쪽 가운데에 각각 너비 ' + nw + ' cm, 깊이 ' + nd + ' cm인 직사각형 모양의 패인 부분이 있습니다. 간판의 넓이는 몇 cm²인가요?',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        '채우기 방법: ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, '\'나누기 방법\'과 \'채우기 방법\'으로 같은 L자 모양 다각형의 넓이를 구할 때, 어느 방법으로 구한 결과가 더 큰가요?',
        '두 방법으로 구한 넓이는 완전히 같습니다', ['나누기 방법으로 구한 넓이가 더 큽니다', '채우기 방법으로 구한 넓이가 더 큽니다', '도형의 크기에 따라 다릅니다'],
        '나누어 더하든 먼저 채워서 빼든 같은 다각형의 넓이를 구하는 것이므로, 최종 넓이는 반드시 같습니다!', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, '대칭인 십자 표지판이 한 변의 길이가 각각 ' + s + ' cm인 정사각형 5개가 겹치지 않게 이어져 만들어졌습니다. 전체 넓이는 몇 cm²인가요?',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        '전체 넓이 = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, '가로가 ' + L + ' 미터, 세로는 ' + W + ' m인 직사각형 잔디밭 한가운데에 가로와 세로로 각각 너비 ' + rw + ' m인 십자 모양 길을 냈습니다. 남은 잔디밭의 전체 넓이는 몇 제곱미터인가요? (길들이 겹치는 교차 부분을 두 번 빼지 않도록 주의하세요!)',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        '길을 가장자리로 밀어 옮기면 잔디밭은 딱 가로 (' + L + '−' + rw + ') m, 세로 (' + W + '−' + rw + ') m인 직사각형이 됩니다: ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (두 길의 넓이를 그대로 빼면 겹치는 부분을 한 번 더 빼게 됩니다!).',
        { mode: 'fill', trap: '십자 길의 겹치는 교차 부분을 두 번 빼면 안 됨' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, '가로가 ' + inL + ' 미터, 세로는 ' + inW + ' m인 직사각형 화단 둘레의 바깥쪽에 일정한 너비 ' + d + ' m인 자갈길을 깔았습니다. 이 자갈길의 넓이는 몇 제곱미터인가요?',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        '바깥쪽 양옆과 위아래에 각각 ' + d + ' m를 더하면: 바깥쪽 가로 = ' + inL + '+2×' + d + ' = ' + outL + ' m, 바깥쪽 세로 = ' + inW + '+2×' + d + ' = ' + outW + ' m이므로, 자갈길 = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (한 번만 더하지 않도록 주의하세요: ' + d + '!)。',
        { mode: 'fill', trap: '바깥쪽 길의 가로와 세로에는 각각 너비의 2배를 더해야 함' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, '넓이가 각각 ' + (L1 * W1) + ' cm²와 ' + (L2 * W2) + ' cm²인 직사각형 종이 두 장을 일부분이 겹치도록 책상 위에 평평하게 놓았습니다. 겹친 부분의 넓이가 ' + ov + ' cm²일 때, 책상이 덮인 전체 넓이는 몇 cm²인가요?',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        '덮인 넓이 = 두 장의 넓이의 합 - 겹친 부분의 넓이 = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: '덮인 넓이는 겹친 부분을 1번만 뺌' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, '겹침 개념 이어서 풀기: 가, 나 두 장의 종이 넓이가 각각 ' + a1 + ' cm²와 ' + a2 + ' cm²이고, 겹친 부분의 넓이는 ' + ov + ' cm²입니다. 두 종이에서 \'겹치지 않은\' 한 겹 부분의 넓이의 합은 몇 cm²인가요?',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        '가 한 겹 부분 = ' + a1 + '−' + ov + ', 나 한 겹 부분 = ' + a2 + '−' + ov + ', 합계 = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (겹치지 않은 한 겹 부분을 구할 때는 2번 빼야 합니다!).',
        { mode: 'fill', trap: '겹치지 않은 한 겹 부분의 넓이를 구할 때는 겹친 부분을 2번 빼야 함' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'L자 모양 방은 왼쪽 직사각형(가로 ' + topW + ' m, 높이 ' + W + ' m)과 오른쪽으로 튀어나온 부분(가로 ' + (L - topW) + ' m, 높이 y m)으로 이루어져 있습니다. 방 전체 넓이가 ' + area + ' 제곱미터일 때, 오른쪽 높이 y를 구하세요:',
        rightH + ' m', [(W - rightH) + ' m', (rightH + 2) + ' m', Math.round(area / L) + ' m'],
        '왼쪽 넓이 = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m²이므로, 오른쪽 넓이 = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' m입니다.',
        { mode: 'fill', trap: '합쳐진 도형의 넓이로 빠진 변의 길이 거꾸로 구하기' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, '직사각형 모양 벽의 가로가 ' + wallL + ' m, 높이 ' + wallH + ' m입니다. 벽에는 넓이가 ' + doorA + ' m²인 문과 넓이가 ' + winA + ' m²인 창문이 있습니다(문과 창문은 페인트를 칠하지 않습니다). 페인트를 칠해야 하는 벽면의 넓이는 몇 제곱미터인가요?',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        '페인트 칠할 넓이 = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: '실제 페인트를 칠하는 넓이에서는 문과 창문을 빼야 함' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(풀이 과정 서술 문제) 그림은 L자 모양 주민 활동실의 평면도입니다(단위는 m로 바꿉니다). 활동실 전체에 미끄럼 방지 매트를 깔려고 하는데, 1제곱미터당 비용이 ' + rate + ' 달러입니다. 모두 몇 달러를 내야 하나요?',
        cost + ' 원', [(L * W * rate) + ' 원', (2 * (L + W) * rate) + ' 원', ((area + 10) * rate) + ' 원'],
        '활동실 넓이 = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 제곱미터이므로, 총 비용 = 122 × ' + rate + ' = ' + cost + ' 원입니다.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: '먼저 채우기 방법으로 넓이를 구한 뒤 단가를 곱함' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(풀이 과정 서술 문제) 가로 22 m, 세로 16 m인 직사각형 밭에 \'세로 길 2개\'와 \'가로 길 1개\'를 냈습니다. 각 길의 너비는 모두 2 m입니다(밭이 작은 직사각형 6개로 나뉩니다). 남은 밭의 전체 넓이는 몇 제곱미터인가요?',
        ans + ' 제곱미터', [((L - rw) * (W - rw)) + ' 제곱미터', (L * W - 2 * rw * W - rw * L) + ' 제곱미터', (L * W) + ' 제곱미터'],
        '밀어서 합치기 방법: 가로에서 세로 길 2개 빼기 = 22 - 2 × 2 = 18 m, 세로에서 가로 길 1개 빼기 = 16 - 2 = 14 m이므로, 남은 밭 = 18 × 14 = ' + ans + ' 제곱미터!',
        { mode: 'word', trap: '여러 개의 가로·세로 길을 밀어서 합치는 방법' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: '북쪽', opp: '남쪽' },
    { key: 'NE', name: '북동쪽', opp: '남서쪽' },
    { key: 'E', name: '동쪽', opp: '서쪽' },
    { key: 'SE', name: '남동쪽', opp: '북서쪽' },
    { key: 'S', name: '남쪽', opp: '북쪽' },
    { key: 'SW', name: '남서쪽', opp: '북동쪽' },
    { key: 'W', name: '서쪽', opp: '동쪽' },
    { key: 'NW', name: '북서쪽', opp: '남동쪽' }
  ];
  function genGridMap() {
    var ps = H.pickN(['학교', '도서관', '체육관', '공원', '지하철역', '쇼핑몰', '수영장', '우체국', '정자'], 9);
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
      return H.mkQ(1, '그림의 마을 지도를 보고, \'' + place + '"은(는) "' + m.items.C + '\'의 어느 방향에 있나요?',
        d.name, [d.opp, '북쪽', '동쪽'],
        '중심인 ' + m.items.C + ' 을(를) 중심으로 하여 ' + place + ', 위치는 ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, '그림을 보고, \'' + m.items.C + '"에 있는 【 ' + d.name + ' 】은(는) 어디인가요?',
        m.items[d.key], bads,
        '첫날인 ' + m.items.C + ' 에서 ' + d.name + ' 방향을 바라보면 바로 ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, '\'동\'과 \'남\'의 정가운데 방향은 중국어(한자 방위)로 무엇이라고 부르나요?',
        '남동쪽', ['남동방(南東方)', '남서쪽', '북동쪽'],
        '중국어 네 간방위는 \'동서 먼저, 남북 나중\' 순서를 따릅니다: 동북(東北), 동남(東南), 서북(西北), 서남(西南) (반면 영어는 반대입니다: NE, SE, NW, SW).', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, '\'' + d.name + '\'과 정반대인 방향은 무엇인가요?',
        d.opp, [d.name, '북쪽', '서쪽'],
        '동쪽과 서쪽, 남쪽과 북쪽이 서로 반대이므로 ' + d.name + ' 의 반대 방향은 ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, '8방위 중에서 \'' + DIR_MAP[idx].name + '\'에서 시계 방향으로 바로 다음 방향은 무엇인가요?',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        '시계 방향 순서대로 보면: 북→동북→동→동남→남→서남→서→서북이므로, 다음은 ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, '그림을 보고, "' + m.items.C + '\'에서 출발해 \'' + m.items[d.key] + '\'로 가려면 어느 방향으로 가야 하나요?',
        d.name, [d.opp, '북동쪽', '남서쪽'],
        '첫날인 ' + m.items.C + ' 에서 ' + d.name + ' 곧장 가면 도착합니다 ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, '아침에 해는 동쪽에서 뜹니다. 만약 ' + H.pick(H.NAMES) + ' 아침에 해를 등지고 서 있을 때, 어느 방향을 바라보고 있을까요?',
        isRise ? '서쪽' : '서쪽', ['동쪽', '남쪽', '북쪽'],
        '해는 동쪽에 있으므로, 동쪽을 등지면 정반대인 서쪽을 바라보게 됩니다.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['북쪽', '오른쪽', '동쪽', '서쪽', '남쪽', '북동쪽'],
        ['북쪽', '왼쪽', '서쪽', '동쪽', '남쪽', '북서쪽'],
        ['동쪽', '오른쪽', '남쪽', '북쪽', '서쪽', '남동쪽'],
        ['남쪽', '오른쪽', '서쪽', '동쪽', '북쪽', '남서쪽']
      ]);
      return H.mkQ(1, '"' + pack[0] + '" 방향을 바라볼 때, 【 ' + pack[1] + ' 】은(는) 어느 방향일까요?',
        pack[2], [pack[3], pack[4], pack[5]],
        '\'위 북, 아래 남, 왼 서, 오 동\'을 기준으로 방향을 돌려 생각해 보면, ' + pack[0] + ' 방향을 바라볼 때, ' + pack[1] + ' 은(는) ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, '‘서’와 ‘북’의 정가운데에 있는 방향은 어느 방향일까요?',
        '북서쪽', ['서북쪽', '북동쪽', '남서쪽'],
        '서쪽과 북쪽 사이의 방향은 북서쪽이라고 합니다.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, '그림을 보고, \'' + m.items.NW + '"은(는) "' + m.items.SW + '\'의 어느 방향에 있나요?',
        '북쪽', ['남쪽', '북서쪽', '남서쪽'],
        m.items.NW + ' 하고 ' + m.items.SW + ' 은(는) 같은 세로줄에 있고, ' + m.items.NW + ' 이(가) 바로 위쪽에 있으므로 북쪽입니다!',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, '그림을 보고, \'' + m.items.NE + '"은(는) "' + m.items.NW + '\'의 어느 방향에 있나요?',
        '동쪽', ['서쪽', '북동쪽', '북서쪽'],
        m.items.NE + ' 와(과) ' + m.items.NW + ' 은(는) 같은 가로줄에 있고, ' + m.items.NE + ' 이(가) 바로 오른쪽에 있으므로 동쪽입니다.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, '그림을 보고, "' + m.items.NW + '"에서 대각선으로 "' + m.items.SE + '"(으)로 걸어간다면, 어느 방향으로 가는 것일까요?',
        '남동쪽', ['북서쪽', '북동쪽', '남서쪽'],
        '왼쪽 위(북서)에서 오른쪽 아래(남동)로 대각선 방향으로 이동하므로, 방향은 남동쪽입니다.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, '그림을 보고, \'' + m.items.N + '"은(는) "' + m.items.W + '"의 어느 방향에 있나요? (주의: 기준점은 "' + m.items.W + '"!)',
        '북동쪽', ['북서쪽', '북쪽', '남서쪽'],
        '관찰 지점을 "' + m.items.W + '"에 두고, 오른쪽 위를 바라보면 "' + m.items.N + '"이(가) 보이므로 북동쪽에 있습니다(절대 ' + m.items.C + ' 을(를) 중심으로 착각하지 마세요!).',
        { mode: 'mc', svg: m.svg, trap: '중앙이 아닌 기준점(기준이 되는 장소 파악)' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' 요일 중 ' + pl[1] + ' 의 "' + d.name + '"쪽에 있습니다. 그렇다면 ' + pl[1] + ' 요일 중 ' + pl[0] + ' 의 어느 방향에 있나요?',
        d.opp, [d.name, '북쪽', '동쪽'],
        '서로 반대 방향 법칙: 기준과 대상이 바뀌면 방향도 정반대가 됩니다. ' + d.name + ' 의 반대 방향은 ' + d.opp + '。',
        { mode: 'mc', trap: '반대 방향을 구할 때 방향을 거꾸로 바꾸지 않음' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, '그림을 보고, "' + m.items.E + '"의 【남서쪽】에 있는 장소는 어디인가요?',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        '"' + m.items.E + '"을(를) 중심으로 왼쪽 아래(남서쪽)를 바라보면 바로 "' + m.items.S + '"입니다(그림 전체의 왼쪽 아래인 ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: '그림 전체의 모퉁이를 특정 지점의 남서쪽으로 착각함' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, '그림을 보고, 도윤이가 "' + m.items.SW + '"에서 출발해 먼저 "' + m.items.C + '\'로 간 다음, 다시 \'' + m.items.N + '"(으)로 갔습니다. 이 두 구간을 차례대로 어느 방향으로 이동했을까요?',
        '먼저 북동쪽, 그다음 북쪽', ['먼저 남서쪽, 그다음 북쪽', '먼저 동쪽, 그다음 북쪽', '먼저 북동쪽, 그다음 남쪽'],
        '첫날인 ' + m.items.SW + ' 오른쪽 위 대각선으로 ' + m.items.C + ' 까지 가는 것은 북동쪽이고, 다시 위로 올라가 ' + m.items.N + ' 까지 가는 것은 북쪽입니다.',
        { mode: 'mc', svg: m.svg, trap: '여러 구간의 이동 방향 조합' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, '어떤 특별한 지도에서 방위표의 ‘북쪽’이 종이의 【왼쪽】을 가리키고 있습니다. 그렇다면 종이의 【위쪽】은 어느 방향일까요?',
        '동쪽', ['서쪽', '남쪽', '북쪽'],
        '종이를 돌려 북쪽이 위로 오게 하거나, 시계 방향 ‘북→동→남→서’ 순서로 생각해 보세요. 북이 왼쪽이면 → 동은 반드시 위쪽 → 남은 오른쪽 → 서는 아래쪽입니다!',
        { mode: 'mc', trap: '위쪽이 북쪽이 아닌 지도에서 시계 방향 추론' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, '해 질 녘에 해가 서쪽으로 지고 있을 때, 운동장에 있는 국기 게양대의 그림자는 어느 방향을 가리킬까요?',
        '동쪽', ['서쪽', '북쪽', '남쪽'],
        '햇빛이 서쪽에서 비치므로, 물체의 그림자는 반드시 반대 방향인 동쪽을 향하게 됩니다!',
        { mode: 'mc', trap: '그림자 방향은 빛이 오는 방향의 반대' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(추리 문제) ' + pl[0] + ' 요일 중 ' + pl[1] + ' 에서 정북쪽으로 100 m 떨어진 곳에 있고, ' + pl[2] + ' 요일 중 ' + pl[1] + ' 에서 정동쪽으로 100 m 떨어진 곳에 있습니다. 그렇다면 ' + pl[2] + ' 요일 중 ' + pl[0] + ' 의 어느 방향에 있나요?',
        '남동쪽', ['북동쪽', '북서쪽', '남서쪽'],
        '간단한 그림을 그려 보세요. ' + pl[1] + ' 이(가) 왼쪽 아래 직각 위치에 있고, ' + pl[0] + ' 은(는) 위쪽(북쪽), ' + pl[2] + ' 은(는) 오른쪽(동쪽)에 있습니다. ' + pl[0] + ' 에서 바라보면 ' + pl[2] + ' 을(를) 보면 오른쪽 아래, 즉 남동쪽입니다!',
        { mode: 'mc', trap: '세 지점의 직각 위치 관계 방위 추론' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(응용 문제) 그림을 보고, 민수가 "' + m.items.SE + '"에서 출발하여 먼저 북쪽으로 1칸, 다시 북서쪽으로 1칸, 마지막으로 남쪽으로 1칸 이동했습니다. 민수가 마지막으로 도착한 곳은 어디일까요?',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        '한 칸씩 따라가 보세요: ' + m.items.SE + ' →(북쪽으로) ' + m.items.E + ' →(북서쪽으로) ' + m.items.N + ' →(남쪽으로) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: '세 단계 연속 이동 위치 찾기' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, '그림의 마름모를 보고, 다음 중 마름모가 ‘반드시’ 가지는 성질은 어느 것인가요?',
        '네 변의 길이가 모두 같고, 마주 보는 두 쌍의 변이 서로 평행합니다',
        ['네 각이 반드시 모두 직각이다', '마주 보는 한 쌍의 변만 평행하다', '네 변의 길이가 모두 다릅니다'],
        '마름모는 네 변의 길이가 모두 같고, 마주 보는 두 쌍의 변이 서로 평행하며, 마주 보는 각의 크기가 같습니다. 하지만 네 각이 모두 직각일 필요는 없습니다(정사각형만 네 변의 길이가 같고 네 각이 모두 직각입니다).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, '그림을 보세요. 마름모의 한 변의 길이가 ' + s + ' cm일 때, 둘레는 몇 cm인가요?',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        '마름모는 네 변의 길이가 모두 같으므로, 둘레 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, '마름모 모양 연의 둘레가 ' + p + ' cm일 때, 이 연의 한 변의 길이는 몇 cm인가요?',
        s + ' 센티미터', [(p / 2) + ' 센티미터', (p - 4) + ' 센티미터', (s + 2) + ' 센티미터'],
        '마름모는 네 변의 길이가 같으므로, 한 변의 길이 = ' + p + ' ÷ 4 = ' + s + ' 센티미터입니다.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', '마름모', '사다리꼴', '직사각형', '정사각형'],
        ['trap', '사다리꼴', '평행사변형', '마름모', '정사각형'],
        ['para', '평행사변형', '사다리꼴', '정사각형', '직사각형']
      ]);
      return H.mkQ(1, '그림에 나타난 도형의 특징을 살펴볼 때, 이 도형은 어떤 사각형일까요?',
        pack[1], [pack[2], pack[3], pack[4]],
        '평행한 변의 쌍 수와 네 변의 길이가 같은지로 판단하면, 그림의 도형은 ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, '정사각형과 일반적인 마름모의 ‘같은’ 점은 무엇인가요?',
        '네 변의 길이가 모두 같고, 마주 보는 두 쌍의 변이 평행합니다',
        ['네 각이 모두 반드시 직각입니다', '대칭축이 모두 1개뿐입니다', '마주 보는 한 쌍의 변만 평행합니다'],
        '두 도형 모두 네 변의 길이가 같고 마주 보는 두 쌍의 변이 평행합니다. 다른 점은 정사각형은 네 각이 모두 직각이지만, 일반적인 마름모는 둔각 2개와 예각 2개를 가진다는 것입니다.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, '홍콩 초등학교 수학의 사각형 분류 정의에 따르면, 다음 중 ‘옳은’ 문장은 어느 것인가요?',
        '모든 정사각형은 마름모에 포함됩니다',
        ['정사각형은 마름모에 포함되지 않습니다', '모든 마름모는 정사각형입니다', '모든 평행사변형은 마름모입니다'],
        '마름모의 정의는 ‘네 변의 길이가 같은 사각형’이고, 정사각형도 네 변의 길이가 같으므로 모든 정사각형은 특별한 마름모입니다!', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, '홍콩 초등학교 수학 정의에 따르면, 마름모는 다음 중 어느 사각형에 포함되나요?',
        '평행사변형', ['직사각형', '사다리꼴', '정사각형'],
        '마름모는 ‘마주 보는 두 쌍의 변이 평행하다’는 성질을 가지고 있으므로, 모든 마름모는 평행사변형에 포함됩니다!', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, '평행사변형은 왜 사다리꼴에 ‘포함되지 않을까요’?',
        '사다리꼴은 마주 보는 변이 한 쌍만 평행하고, 평행사변형은 두 쌍이 평행하기 때문입니다',
        ['평행사변형에는 직각이 없기 때문입니다', '사다리꼴의 네 변의 길이가 모두 다르기 때문입니다', '평행사변형의 마주 보는 변의 길이가 같지 않기 때문입니다'],
        '홍콩 초등학교 수학에서는 엄격한 정의를 사용합니다. 사다리꼴은 마주 보는 변이 ‘한 쌍만’ 평행하고, 평행사변형은 두 쌍이 평행하므로 서로 포함하지 않습니다.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, '네 각이 모두 직각이 아닌 마름모에서, 네 개의 각은 어떤 종류의 각으로 이루어져 있나요?',
        '예각 2개와 둔각 2개(마주 보는 각의 크기가 같음)',
        ['예각 3개와 둔각 1개', '직각 2개와 예각 2개', '네 각이 모두 둔각'],
        '일반적인 마름모는 마주 보는 각의 크기가 같고 이웃한 두 각의 합이 180°이므로, 크기가 같은 예각 한 쌍과 크기가 같은 둔각 한 쌍을 반드시 가집니다.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, '연꼴(연 모양 사각형)은 길이가 같은 두 쌍의 ‘이웃한 변’이 있습니다. 마름모와 가장 큰 차이점은 무엇인가요?',
        '마름모는 네 변이 모두 같고 마주 보는 변이 평행하지만, 일반적인 연꼴은 네 변이 모두 같지 않고 마주 보는 변도 평행하지 않습니다',
        ['연꼴은 마주 보는 두 쌍의 변이 평행합니다', '마름모에는 길이가 같은 변이 하나도 없습니다', '연꼴은 반드시 직사각형입니다'],
        '연꼴은 두 쌍의 이웃한 변의 길이만 각각 같고 일반적으로 평행한 변이 없지만, 마름모는 네 변의 길이가 모두 같고 마주 보는 두 쌍의 변이 평행합니다.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, '마름모의 두 대각선을 그었을 때, 두 대각선이 만나면서 생기는 특별한 성질은 무엇인가요?',
        '서로 수직으로 만나고 서로를 이등분합니다', ['길이가 반드시 완전히 같습니다', '서로 평행해서 만나지 않습니다', '절대 가운데에서 만나지 않습니다'],
        '마름모의 두 대각선은 반드시 ‘서로 수직(90°)’으로 만나고 서로를 이등분합니다(단, 길이는 일반적으로 같지 않고 정사각형일 때만 같습니다).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, '길이가 똑같은 빨대 4개를 끝과 끝이 이어지도록 연결하면, 다음 중 어떤 두 가지 사각형을 만들 수 있나요?',
        '정사각형 또는 마름모', ['직사각형 또는 사다리꼴', '일반적인 평행사변형 또는 사다리꼴', '사다리꼴 또는 연꼴'],
        '네 변의 길이가 모두 같으면 반드시 마름모가 되고, 네 각을 직각으로 맞추면 정사각형이 됩니다!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, '어떤 사각형이 ‘직사각형’이면서 동시에 ‘마름모’이기도 하다면, 이 도형은 반드시 무슨 도형일까요?',
        '정사각형', ['일반적인 평행사변형', '사다리꼴', '연꼴'],
        '직사각형(네 각이 모두 직각) ∩ 마름모(네 변이 모두 같음) = 정사각형입니다! 홍콩 초등학교 시험의 벤 다이어그램 필수 출제 문제입니다.',
        { mode: 'mc', trap: '직사각형과 마름모의 공통부분은 정사각형' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, '‘정사각형, 직사각형, 마름모, 사다리꼴, 연꼴’ 다섯 가지 도형 중에서 ‘반드시’ 평행사변형에 포함되는 도형은 무엇인가요? (모두 맞혀야 정답)',
        '정사각형, 직사각형, 마름모',
        ['정사각형과 직사각형만', '정사각형, 직사각형, 마름모, 사다리꼴', '직사각형, 마름모, 연꼴'],
        '정사각형, 직사각형, 마름모는 모두 ‘마주 보는 두 쌍의 변이 평행하다’는 조건을 만족하므로 모두 평행사변형에 포함됩니다. 사다리꼴은 한 쌍만 평행하고, 연꼴은 일반적으로 평행한 변이 없습니다.',
        { mode: 'mc', trap: '사각형 집합에 포함된 여러 도형 분류' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, '다음 설명이 맞는지 판단하세요. ‘네 변의 길이가 모두 같은 사각형은 반드시 정사각형이다.’',
        '틀렸습니다. 직각이 없는 일반적인 마름모일 수도 있습니다',
        ['맞습니다. 정사각형만 네 변의 길이가 같습니다', '틀렸습니다. 반드시 사다리꼴입니다', '맞습니다. 네 변이 같으면 네 각도 반드시 직각입니다'],
        '네 변의 길이가 같은 것만으로는 ‘마름모’라는 것만 보장되며, ‘네 각이 모두 직각’이어야만 반드시 정사각형이 됩니다!',
        { mode: 'mc', trap: '직각 조건을 빠뜨려 정사각형으로 잘못 판단함' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, '빨대로 만든 움직이는 ‘정사각형’ 틀을 살짝 옆으로 밀어 기울이면(안각이 더 이상 90°가 아닐 때), 어떤 사각형으로 변할까요?',
        '마름모', ['직사각형', '사다리꼴', '연꼴'],
        '밀어서 기울여도 네 변의 길이는 여전히 같고 마주 보는 두 쌍의 변도 평행하지만 직각이 없어지므로 ‘마름모’가 됩니다(주의: 직사각형을 밀어 기울여야 일반적인 평행사변형이 됩니다!).',
        { mode: 'mc', trap: '정사각형을 기울이면 마름모가 됨(직사각형이 아님)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, '크기와 모양이 완전히 같은 ‘정삼각형’ 두 개를 한 변을 맞대어 붙이면, 만들어진 큰 사각형은 반드시 어떤 도형일까요?',
        '마름모', ['정사각형', '사다리꼴', '직사각형'],
        '바깥쪽 네 변의 길이가 모두 정삼각형의 한 변의 길이와 같고(네 변이 같음), 각의 크기가 60°와 120°이므로 반드시 마름모가 됩니다!',
        { mode: 'mc', trap: '정삼각형 2개를 이어 붙여 마름모 만들기' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, '평행사변형에서 "한 각이 직각"이라면, 나머지 세 각은 어떻게 될까요?',
        '나머지 세 각도 반드시 모두 직각이 됩니다(직사각형 또는 정사각형이 됨)',
        ['직각 1개와 둔각 3개만 있습니다', '직각 2개와 예각 2개가 있습니다', '알 수 없습니다'],
        '평행사변형은 마주 보는 각의 크기가 같고 이웃한 두 각의 합이 180°이므로, 한 각이 90°이면 나머지 세 각도 모두 90°가 됩니다!',
        { mode: 'mc', trap: '평행사변형에 90° 각이 하나 있으면 모두 직각이 됨' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(식 세우기 응용문제) 한 변의 길이가 ' + s + ' cm인 마름모 모양의 철사를 풀어서 가로가 ' + L + ' cm인 직사각형으로 다시 만들면, 이 직사각형의 세로는 몇 cm인가요?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        '철사의 전체 길이 = 마름모의 둘레 = ' + s + ' × 4 = ' + p + ' cm, 직사각형의 세로 = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: '마름모의 네 변이 같음을 이용해 둘레로 직사각형의 세로 구하기' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(심화 추론) 다음 사각형이 무엇인지 맞혀 보세요. ① 마주 보는 두 쌍의 변이 평행합니다. ② 네 변의 길이가 모두 같습니다. ③ 대칭축이 딱 2개뿐입니다. 이것은 어떤 사각형인가요?',
        '(정사각형이 아닌) 마름모', ['정사각형', '직사각형', '사다리꼴'],
        '정사각형은 대칭축이 4개라 조건 ③에 맞지 않고, 직사각형은 네 변의 길이가 같지 않아 조건 ②에 맞지 않습니다. 일반 마름모만 세 조건을 모두 만족합니다!',
        { mode: 'mc', trap: '대칭축의 개수로 정사각형 제외하기' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, '정사각형 모양의 종이를 한 대각선을 따라 자르면 어떤 도형 2개가 나올까요?',
        '직각이등변삼각형 2개', ['정삼각형 2개', '직사각형 2개', '평행사변형 2개'],
        '정사각형은 이웃한 두 변의 길이가 같고 끼인각이 직각이므로, 대각선을 따라 자르면 모양과 크기가 완전히 같은 직각이등변삼각형 2개가 됩니다.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, '직사각형 모양의 종이(가로와 세로가 다름)를 대각선을 따라 한 번 자르면 어떤 도형 2개가 나올까요?',
        '모양과 크기가 같은 직각삼각형 2개', ['직각이등변삼각형 2개', '정삼각형 2개', '사다리꼴 2개'],
        '직사각형은 네 각이 직각이지만 가로와 세로가 다르므로, 대각선을 따라 자르면 모양과 크기가 같지만 이등변이 아닌 직각삼각형 2개가 됩니다.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, '모양과 크기가 완전히 같은 "직각이등변삼각형" 2개를 이어 붙일 때, 【만들 수 없는】 도형은 다음 중 어느 것인가요?',
        '사다리꼴', ['정사각형', '큰 직각이등변삼각형', '평행사변형'],
        '빗변끼리 붙이면 정사각형이 되고, 직각을 낀 변끼리 붙이면 큰 직각이등변삼각형이나 평행사변형을 만들 수 있지만, 2개로는 한 쌍의 변만 평행한 사다리꼴은 만들 수 없습니다.', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, '평행사변형을 "높이"를 따라 한 번 자르면 삼각형 1개와 어떤 도형 1개가 나올까요?',
        '직각사다리꼴', ['정사각형', '마름모', '정삼각형'],
        '높이를 따라(마주 보는 두 꼭짓점을 지나지 않게) 자르면, 왼쪽에는 직각삼각형이, 오른쪽에는 직각사다리꼴이 남습니다(마주 보는 두 꼭짓점을 지나면 직각삼각형 2개가 됩니다).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, '정사각형 모양의 종이를 마주 보는 변의 중점을 이은 선을 따라 한 번 자르면 어떤 도형 2개로 나뉠까요?',
        '모양과 크기가 완전히 같은 직사각형 2개', ['정사각형 2개', '삼각형 2개', '마름모 2개'],
        '세로는 반으로 줄고 가로는 그대로이므로, 가로가 세로의 2배인 완전히 같은 직사각형 2개가 됩니다.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, '모양과 크기가 완전히 같은 "사다리꼴" 2개를 거꾸로 돌려 맞붙이면 반드시 어떤 사각형을 만들 수 있을까요?',
        '평행사변형', ['정사각형', '마름모', '오각형'],
        '모양과 크기가 같은 사다리꼴 2개를 거꾸로 돌려 맞붙이면 반드시 평행사변형이 됩니다(직각사다리꼴이면 직사각형도 만들 수 있습니다).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, '"정육각형"을 중심에서 6개의 꼭짓점으로 선을 그어 나누면, 모양과 크기가 완전히 같은 정삼각형 몇 개로 나뉠까요?',
        '6개', ['3번', '4개', '8개'],
        '정육각형은 중심에서 6개의 합동인 정삼각형으로 나뉩니다(각 중심각은 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, '큰 정사각형 1개를 "크기가 완전히 같은" 작은 정사각형 여러 개로 자르려면 최소 몇 개로 잘라야 할까요?',
        '4개', ['2개', '3번', '6개'],
        '2 × 2 = 4개의 같은 작은 정사각형이 됩니다(2개나 3개로는 정사각형을 만들 수 없습니다!).', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, '모양과 크기가 완전히 같은 "직각사다리꼴" 2개를 빗변을 따라 거꾸로 맞붙이면 반드시 어떤 도형이 될까요?',
        '직사각형(또는 정사각형)', ['마름모', '삼각형', '오각형'],
        '직각사다리꼴에는 원래 직각이 2개 있으므로, 빗변끼리 맞붙이면 네 각이 모두 직각이 되어 반드시 직사각형(특별한 경우 정사각형)이 됩니다.', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, '마름모를 "두 대각선"을 따라 자르면 어떤 종류의 삼각형이 몇 개 나올까요?',
        '모양과 크기가 완전히 같은 직각삼각형 4개', ['정삼각형 4개', '이등변삼각형 2개', '둔각삼각형 4개'],
        '마름모의 두 대각선은 서로 수직으로 만나며 서로를 이등분하므로, 자르면 반드시 모양과 크기가 같은 직각삼각형 4개가 됩니다!', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, '삼각형을 밑변에 평행한 직선을 따라 한 번 자르면 작은 삼각형 1개와 어떤 도형 1개로 나뉠까요?',
        '사다리꼴', ['평행사변형', '직사각형', '마름모'],
        '자른 선이 밑변과 평행하므로, 아래쪽 사각형은 마주 보는 한 쌍의 변만 평행한 사다리꼴이 됩니다!', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, '전통 중국 "칠교판" 한 세트에는 어떤 평면도형들이 들어 있나요?',
        '직각이등변삼각형 5개, 정사각형 1개, 평행사변형 1개',
        ['삼각형 4개, 정사각형 2개, 사다리꼴 1개', '정삼각형 5개, 직사각형 1개, 마름모 1개', '삼각형 6개와 정사각형 1개'],
        '칠교판은 총 7조각입니다: 큰 직각이등변삼각형 2개, 중간 1개, 작은 것 2개 + 정사각형 1개 + 평행사변형 1개.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, '삼각형 모양의 종이를 직선으로 "한 모퉁이를 잘라 내면", 남은 종이는 최대 몇 개의 변을 가지게 될까요(어떤 다각형일까요)?',
        '사각형(변 4개)', ['삼각형(변 3개)', '오각형(변 5개)', '육각형(변 6개)'],
        '한 모퉁이를 잘라 내면 원래 꼭짓점 1개가 새 꼭짓점 2개로 바뀌므로 변이 3개에서 4개(사각형)가 됩니다. 자른 선이 맞은편 꼭짓점을 지나면 여전히 삼각형입니다.',
        { mode: 'mc', trap: '한 모퉁이를 잘라 내면 오히려 변이 하나 늘어납니다' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, '직사각형 모양의 종이를 직선으로 "한 번 잘라" 한 모퉁이를 잘라 내면, 남은 부분은 최대 몇 각형이 될 수 있을까요?',
        '오각형', ['삼각형', '사각형', '육각형'],
        '이웃한 두 변의 중간을 지나게 한 모퉁이를 자르면, 꼭짓점 4개에서 1개를 빼고 2개가 더해져 = 5개(오각형)가 됩니다! 자르는 방법에 따라 삼각형, 사각형 또는 오각형이 됩니다.',
        { mode: 'mc', trap: '직사각형을 한 번 자르면 최대 오각형이 됩니다' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, '모양과 크기가 완전히 같은 "정삼각형"을 겹치지 않게 이어 붙여 【사다리꼴】을 만들려면 최소 몇 개가 필요할까요?',
        '3번', ['2개', '4개', '6개'],
        '정삼각형 2개를 붙이면 "마름모"(평행한 변이 두 쌍)가 됩니다. 3개(바로, 거꾸로, 바로 나란히)를 붙여야만 한 쌍의 변만 평행한 등변사다리꼴을 만들 수 있습니다!',
        { mode: 'mc', trap: '2개는 사다리꼴이 아니라 마름모가 되므로 3개가 필요합니다' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, '모양과 크기가 완전히 같은 직사각형 2개를 이어 붙여 정사각형을 만들려고 합니다. 각 직사각형의 세로가 ' + w + ' cm라면, 각 직사각형의 가로는 몇 cm여야 할까요?',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        '세로 2개를 나란히 붙이면 새 정사각형의 한 변의 길이가 되므로(2 × ' + w + ' = ' + (2 * w) + ' cm), 원래 가로는 반드시 세로의 2배여야 합니다!',
        { mode: 'fill', trap: '두 직사각형으로 정사각형을 만들려면 가로 = 2 × 세로여야 합니다' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, '가로 18 cm, 세로 12 cm인 직사각형 모양의 종이에서 매번 남은 종이로부터 "가장 큰 정사각형"을 잘라 내어 종이가 완전히 없어질 때까지 계속 자릅니다. 모두 몇 개의 정사각형을 잘라 낼 수 있을까요?',
        '3번', ['2개', '4개', '6개'],
        '첫 번째로 12×12 정사각형 1개를 자르고(12×6 남음), 두 번째와 세 번째로 12×6을 6×6 정사각형 2개로 딱 맞게 자르면 총 1 + 2 = 3개의 정사각형이 됩니다!',
        { mode: 'fill', trap: '가장 큰 정사각형을 연속해서 잘라 내기 단계별 추적' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, '"아무 모양의" 사다리꼴을 한 대각선을 따라 자르면 반드시 어떤 도형 2개로 나뉠까요?',
        '삼각형 2개(보통 넓이가 다름)', ['모양과 크기가 완전히 같은 삼각형 2개', '삼각형 1개와 평행사변형 1개', '작은 사다리꼴 2개'],
        '사다리꼴은 윗변과 아랫변의 길이가 다르므로, 대각선으로 나뉜 두 삼각형은 높이는 같지만 밑변이 달라 넓이가 서로 다른 삼각형 2개가 됩니다!',
        { mode: 'mc', trap: '사다리꼴의 대각선이 합동인 두 삼각형으로 나눈다고 오해하기 쉬움' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(생각 키우기) 모양과 크기가 완전히 같은 직사각형 4개(각각 가로 ' + L + ' cm, 세로가 ' + W + ' cm)를 바람개비 모양으로 꼬리에 꼬리를 물게 이어 붙여 한 변의 길이가 (' + L + ' + ' + W + ') cm인 큰 정사각형을 만들었더니, 가운데에 비어 있는 작은 정사각형이 딱 맞게 생겼습니다. 이 작은 정사각형의 넓이는 몇 cm²인가요?',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        '가운데 빈 작은 정사각형의 한 변의 길이 = 가로 - 세로 = ' + L + ' − ' + W + ' = ' + holeS + ' cm, 넓이 = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm²(또는 ' + bigS + '² − 4×' + L + '×' + W + ' (으)로 검산할 수도 있습니다).',
        { mode: 'word', trap: '바람개비 퍼즐의 가운데 빈 변의 길이는 가로 빼기 세로' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(생각 키우기) 한 변의 길이가 1 cm인 작은 정사각형 12개를 모두 사용하여 빈틈없이 큰 직사각형 1개를 만들 때, 어떤 모양으로 만들면 "둘레가 가장 짧을까요"? 그 가장 짧은 둘레는 몇 cm인가요?',
        '3 cm × 4 cm, 둘레 14 cm', ['2 cm × 6 cm, 둘레 16 cm', '1 cm × 12 cm, 둘레 26 cm', '3 cm × 4 cm, 둘레 12 cm'],
        '12 = 1×12(둘레 26) = 2×6(둘레 16) = 3×4(둘레 14)이므로, 모양이 정사각형에 가까울수록 둘레가 짧아집니다!',
        { mode: 'mc', trap: '넓이가 같을 때 가로와 세로의 차가 작을수록 둘레가 짧음' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, '그림의 정사각형을 보세요. 대칭축이 모두 몇 개 있나요?',
        '4개', ['2개', '1개', '8개'],
        '정사각형은 가로, 세로 및 두 대각선을 포함해 모두 4개의 대칭축이 있습니다.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, '그림의 직사각형(가로와 세로가 다름)을 보세요. 대칭축이 모두 몇 개 있나요?',
        '2개', ['4개', '1개', '0개'],
        '직사각형은 가로와 세로의 중심선 2개만 대칭축입니다(대각선으로 접으면 겹쳐지지 않습니다!).',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, '그림의 정삼각형을 보세요. 대칭축이 모두 몇 개 있나요?',
        '3개', ['1개', '2개', '6개'],
        '정삼각형은 세 높이가 모두 대칭축이므로 총 3개입니다.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, '그림의 일반 이등변삼각형(정삼각형 아님)을 보세요. 대칭축이 모두 몇 개 있나요?',
        '1개', ['2개', '3개', '0개'],
        '꼭짓각을 지나 밑변의 중점에 수직으로 내린 직선 1개만 대칭축입니다.',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, '그림의 일반 마름모(정사각형 아님)를 보세요. 대칭축이 모두 몇 개 있나요?',
        '2개', ['4개', '1개', '0개'],
        '마름모의 두 대각선이 바로 2개의 대칭축입니다.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, '그림의 정오각형을 보세요. 대칭축이 모두 몇 개 있나요?',
        '5개', ['1개', '2개', '10개'],
        '정n각형은 반드시 n개의 대칭축을 가지므로, 정오각형은 5개입니다.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, '그림의 정육각형을 보세요. 대칭축이 모두 몇 개 있나요?',
        '6개', ['3개', '2개', '12개'],
        '정육각형은 마주 보는 꼭짓점을 잇는 선 3개 + 마주 보는 변의 중점을 잇는 선 3개 = 6개의 대칭축이 있습니다.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, '원에는 대칭축이 모두 몇 개 있나요?',
        '무수히 많음', ['1개', '2개', '4개'],
        '원의 중심을 지나는 모든 직선(지름을 포함하는 직선)이 원의 대칭축이므로 무수히 많습니다!', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, '다음 알파벳 대문자 중 "선대칭도형"인 것은 어느 것인가요?(표준 인쇄체 기준)',
        good, ['F', 'N', 'Z'],
        '알파벳 ' + good + ' 은(는) 세로 중심선을 따라 접으면 완전히 겹쳐집니다. F, N, Z는 모두 대칭축이 없습니다(N, Z는 점대칭만 있음).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', '일', '大', '일']);
      return H.mkQ(1, '다음 한자(대칭 정자 인쇄 기준) 중 선대칭도형인 것은 어느 것인가요?',
        good, ['水', '心', '少'],
        '"' + good + '"은(는) 세로 중심선을 따라 접으면 좌우가 완전히 겹쳐지므로 선대칭 글자입니다.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, '"반원"에는 대칭축이 모두 몇 개 있나요?',
        '1개', ['2개', '0개', '무수히 많음'],
        '지름을 수직이등분하는 중심선 1개만 반원의 대칭축입니다(원처럼 무수히 많다고 착각하지 마세요!).', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, '"등변사다리꼴"에는 대칭축이 모두 몇 개 있나요?',
        '1개', ['2개', '0개', '4개'],
        '등변사다리꼴은 윗변의 중점과 아랫변의 중점을 잇는 세로 대칭축 1개만 있습니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, '그림의 일반 평행사변형(네 변의 길이가 모두 같지 않고 직각이 없음)을 보세요. 대칭축이 모두 몇 개 있나요?(고빈출 함정!)',
        '0개(선대칭도형이 아님)', ['2개', '1개', '4개'],
        '일반 평행사변형은 어떤 직선을 따라 접어도 완전히 겹쳐지지 않습니다! 대칭축이 0개입니다(점대칭이나 직사각형과 헷갈리지 마세요!).',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: '평행사변형에 대칭축이 2개 있다고 잘못 생각하기 쉬움' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, '민수가 말했습니다. "직사각형의 대각선은 직사각형을 똑같은 삼각형 2개로 똑같이 나누니까, 대각선도 직사각형의 대칭축이야." 민수의 말이 맞을까요?',
        '틀림, 대각선을 따라 접으면 두 삼각형이 완전히 겹쳐지지 않습니다',
        ['맞음, 양쪽의 넓이가 같기 때문입니다', '맞음, 직사각형에는 대칭축이 총 4개 있습니다', '틀림, 직사각형에는 대칭축이 1개만 있습니다'],
        '넓이가 같다고 해서 접었을 때 겹쳐지는 것은 아닙니다! 직사각형을 대각선으로 접으면 꼭짓점이 어긋나므로 대각선은 대칭축이 "아닙니다"(정사각형만 해당).',
        { mode: 'mc', trap: '직사각형의 대각선을 대칭축으로 잘못 아는 오류' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, '표준 인쇄체 영어 대문자 중 가로와 세로 방향의 대칭축이 모두 있어 대칭축이 "2개"인 글자는 어느 것입니까?',
        good, ['A', 'E', 'S'],
        '알파벳 ' + good + ' 위아래로 접어도, 좌우로 접어도 완전히 포개어집니다(대칭축 2개). A와 E는 1개뿐이고, S는 0개입니다!',
        { mode: 'mc', trap: 'S/N/Z를 선대칭도형으로 잘못 판단하기 쉬움' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, '정사각형 종이를 "1번 반으로 접은" 다음 접힌 선 쪽을 반원 모양으로 오려 내고, 종이를 완전히 펼치면 가운데에 어떤 모양의 구멍이 생깁니까?',
        '원', ['반원 모양', '정사각형', '삼각형'],
        '1번 반으로 접었다가 펼치면 두 반원이 접힌 선을 따라 대칭으로 맞붙어 반드시 하나의 완전한 원이 됩니다!',
        { mode: 'mc', trap: '반으로 접어 오린 뒤 펼쳤을 때의 선대칭 복원' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, '"일반 평행사변형, 정사각형, 이등변사다리꼴, 직사각형"을 대칭축의 수가 【많은 것부터 적은 순서대로】 나열하세요(모두 맞아야 정답):',
        '정사각형 ＞ 직사각형 ＞ 이등변사다리꼴 ＞ 일반 평행사변형',
        ['정사각형 ＞ 직사각형 ＞ 일반 평행사변형 ＞ 이등변사다리꼴',
         '정사각형 ＞ 이등변사다리꼴 ＞ 직사각형 ＞ 일반 평행사변형',
         '직사각형 ＞ 정사각형 ＞ 이등변사다리꼴 ＞ 일반 평행사변형'],
        '대칭축의 수는 차례대로 정사각형(4개) ＞ 직사각형(2개) ＞ 이등변사다리꼴(1개) ＞ 일반 평행사변형(0개)입니다.',
        { mode: 'mc', trap: '사각형의 대칭축 수 순서 정하기(평행사변형은 0개)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, '선대칭도형에서 점 A와 점 B는 서로 대응점입니다. 점 A에서 대칭축까지의 수직 거리가 ' + d + ' cm라면, 점 A와 점 B 사이의 거리는 몇 cm입니까?',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        '두 대응점은 대칭축의 양쪽에 있고 대칭축까지의 거리가 같으므로, AB 사이의 거리 = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: '대응점 사이의 거리는 대칭축까지의 거리의 2배' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(생각해 보기) 정사각형 종이를 먼저 좌우로 반 접고, 다시 위아래로 반 접은 다음(모두 2번 접기), "접힌 선이 없는 꼭짓점" 부분에서 작은 삼각형 하나를 잘라 내었습니다. 종이를 완전히 펼치면 종이에는 어떤 변화가 생깁니까?',
        '바깥쪽 네 모서리가 각각 작은 삼각형 모양으로 잘려 나갑니다(팔각형이 됩니다).',
        ['정가운데에 마름모 모양의 구멍이 하나 생깁니다.', '두 모서리만 삼각형 모양으로 잘려 나갑니다.', '정가운데에 작은 구멍이 네 개 생깁니다.'],
        '접힌 선이 없는 꼭짓점은 펼쳤을 때 큰 정사각형의 "바깥쪽 네 모서리"에 해당하므로 네 모서리가 동시에 잘려 나갑니다. "두 접힌 선이 만나는 꼭짓점(가운데 모서리)"을 잘라야 정가운데에 마름모 모양 구멍이 생깁니다!',
        { mode: 'mc', trap: '두 번 반으로 접어 바깥 모서리 자르기 vs 가운데 모서리 자르기' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(서술형 문제) 선대칭 육각형이 세로 대칭축에 의해 좌우 반으로 똑같이 나뉘어 있습니다. 왼쪽 반의 바깥쪽(대칭축 제외) 세 변의 길이가 각각 ' + top + ' cm, ' + side + ' cm와 ' + bot + ' cm입니다. 전체 선대칭도형의 둘레는 몇 cm입니까?',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        '좌우가 완전히 대칭이므로 오른쪽 바깥쪽 길이의 합도 왼쪽과 같습니다: (' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: '대칭축 자체는 도형 안쪽에 있으므로 전체 둘레에 포함하지 않음' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['동화책', '만화책', '과학책', '백과사전', '역사책'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, '권 수') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, '그림의 막대그래프를 보고, 도서관에 "' + b.cats[idx] + '"은(는) 몇 권 있습니까?',
        b.vals[idx] + ' 권', [(b.vals[idx] / 10) + ' 권', (b.vals[idx] + 10) + ' 권', (b.vals[idx] - 10) + ' 권'],
        '세로축 한 칸은 10권을 나타내므로, ' + b.cats[idx] + ' 은(는) ' + (b.vals[idx] / 10) + ' 칸 = ' + b.vals[idx] + ' 권입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, '그림의 막대그래프에서 세로축 한 칸이 50권을 나타낼 때, "' + b.cats[idx] + '"은(는) 몇 권입니까?',
        b.vals[idx] + ' 권', [(b.vals[idx] / 50) + ' 권', (b.vals[idx] + 50) + ' 권', (b.vals[idx] / 5) + ' 권'],
        b.cats[idx] + ' 세로축 눈금 ' + b.vals[idx] + ' 권입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, '그림의 막대그래프를 보고, "' + b.cats[idx] + '"은(는) 몇 권입니까?',
        b.vals[idx] + ' 권', [(b.vals[idx] / 100) + ' 권', (b.vals[idx] / 10) + ' 권', (b.vals[idx] + 100) + ' 권'],
        '세로축 한 칸이 100권을 나타내므로 ' + b.vals[idx] + ' 권입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, '그림의 막대그래프에서 세로축의 "큰 눈금 1칸"은 몇 권을 나타냅니까?',
        step + ' 권', [(step * 2) + ' 권', (step / 2) + ' 권', (step * 5) + ' 권'],
        '세로축에서 0부터 첫 번째 눈금선까지의 값이 ' + step + ' 이므로, 1칸이 나타내는 학생 수는 ' + step + ' 권입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, '그림을 보고, 수가 【가장 많은】 책과 【가장 적은】 책의 권수 차이는 몇 권입니까?',
        diff + ' 권', [(mx + mn) + ' 권', mx + ' 권', (diff / step) + ' 권'],
        '가장 많은 책 ' + mx + ' 권 - 가장 적은 책 ' + mn + ' 권 = ' + diff + ' 권입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, '그림을 보고, 이 네 종류의 책은 【모두 합하여】 몇 권입니까?',
        sum + ' 권', [(sum - b.vals[0]) + ' 권', (sum + step) + ' 권', (sum / step) + ' 권'],
        '전체 개수 = ' + b.vals.join(' + ') + ' = ' + sum + ' 권입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, '"한 칸이 10을 나타내는" 막대그래프를 그리기 전에, 자료 "' + n + '"을(를) 반올림하여 【십의 자리】까지 나타내면 얼마입니까?',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        '일의 자리 숫자를 보고 반올림하여 십의 자리까지 나타냅니다: ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, '"한 칸이 100을 나타내는" 막대그래프를 그리기 전에, 자료 "' + n + '"을(를) 반올림하여 【백의 자리】까지 나타내면 얼마입니까?',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        '십의 자리 숫자를 봅니다(5 이상이면 올리고, 5 미만이면 버립니다): ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, '"한 칸이 ' + step + ' 명을 나타내는" 막대그래프에서 ' + val + ' 명을 나타내려면 막대를 몇 칸 높이로 그려야 할까요?',
        grids + ' 칸', [(grids * 2) + ' 칸', (grids + 1) + ' 칸', (val / 10) + ' 칸'],
        val + ' ÷ ' + step + ' = ' + grids + ' 칸을 차지합니다.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, '그림을 보고, "' + b.cats[0] + '"와(과) "' + b.cats[2] + '"은(는) 모두 합하여 몇 권입니까?',
        sum + ' 권', [Math.abs(b.vals[0] - b.vals[2]) + ' 권', (sum + 50) + ' 권', (b.vals[1] + b.vals[3]) + ' 권'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' 권입니다.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, '네 항목의 통계 자료가 각각 280, 420, 590, 710이고 막대그래프의 세로축이 8칸밖에 없다면, 눈금 한 칸의 크기로 어느 것이 가장 알맞습니까?',
        '한 칸에 100', ['한 칸에 10', '한 칸에 20', '한 칸에 50'],
        '가장 큰 값이 710이므로 8칸으로 적어도 800까지는 나타낼 수 있어야 합니다: 8 × 100 = 800(한 칸에 50으로 하면 최대 400까지만 나타낼 수 있어 부족합니다!).', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['월요일', '화요일', '수요일', '목요일'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, '그림의 관람객 수 막대그래프를 보고, 목요일의 관람객 수는 월요일의 몇 배인지 구하세요.',
        '4배', ['3배', '2배', '300배'],
        '목요일 400명 ÷ 월요일 100명 = 4배입니다.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, '사람 수') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['사과', '오렌지', '배', '포도'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, '그림에서(세로축 큰 눈금 1칸은 100개를 나타냄) "' + cats[idx] + '"의 막대가 두 가로선 한가운데(반 칸)에 있다면 몇 개를 나타냅니까?',
        vals[idx] + ' 개', [(vals[idx] - 45) + ' 개', (vals[idx] + 50) + ' 개', (vals[idx] - 50) + ' 개'],
        '한 칸이 100개를 나타내므로 "반 칸"은 50개를 나타냅니다(5개가 아닙니다!). ' + cats[idx] + ' 은 ' + vals[idx] + ' 개가 있습니다.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, '개수'), trap: '큰 눈금의 반 칸을 5나 0.5로 잘못 읽는 실수' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, '"한 칸이 50을 나타내는" 막대그래프를 그릴 때, 자료 "' + pack[0] + '"을(를) 가장 가까운 【50의 배수】로 어림하면 얼마로 그려야 합니까?',
        pack[1], [pack[2], pack[3], pack[4]],
        '값 ' + pack[0] + ' 와(과) 앞뒤의 두 50의 배수 사이의 거리를 비교하면, 가장 가까운 수는 ' + pack[1] + '。',
        { mode: 'mc', trap: '50의 배수로 어림하기(십의 자리/백의 자리가 아님)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, '자료 "' + n + '"을(를) 반올림하여 【십의 자리】까지 나타내면 얼마입니까? (연속 받아올림에 주의하세요!)',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        '일의 자리가 5 이상이므로 십의 자리로 1 올려 주고, 십의 자리가 9 + 1 = 10이 되어 백의 자리로 다시 1을 올려 주므로 ' + ans + '!',
        { mode: 'fill', trap: '반올림할 때 9가 있어 연속으로 받아올림하기' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['마을버스', '버스', '지하철', '도보'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, '그림은 학생들의 등교 교통수단을 나타낸 막대그래프입니다. "지하철"을 이용하는 학생은 조사한 전체 학생 수의 몇 분의 몇입니까? (기약분수로 나타내세요.)',
        '2/5', ['1/2', '3/10', '2/3'],
        '전체 학생 수 = 50 + 150 + 200 + 100 = 500명; 지하철은 200명이므로 200/500 = 2/5입니다.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, '사람 수'), trap: '그래프를 읽은 뒤 전체 학생 수를 구하고 약분하는 것을 잊음' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['A반', 'B반', 'C반'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, '그림은 4학년 A, B, C 세 반의 모금액을 나타낸 것입니다. 4학년 A, B, C, D 네 반이 모두 합하여 모은 금액이 ' + tot + ' 원일 때, 그래프에 빠져 있는 D반의 모금액은 얼마입니까?',
        dVal + ' 원', [(tot - v[0] - v[1]) + ' 원', (dVal + 50) + ' 원', (v[0] + v[1] + v[2]) + ' 원'],
        'A, B, C 세 반의 합 = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' 원, D반 = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' 원입니다.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, '금액(원)'), trap: '빠진 막대의 값 거꾸로 구하기' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['1월', '2월', '3월', '4월'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, '그림을 보고, 판매량이 【250개 미만】인 달에 팔린 개수는 모두 몇 개입니까?',
        '350개', ['650개', '1000개', '200개'],
        '250개 미만인 달은 1월(150개)과 3월(200개)이므로 모두 150 + 200 = 350개입니다.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, '개수'), trap: '조건에 맞는 달만 골라 더하기' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['초콜릿', '딸기', '녹차', '바닐라'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(식 세우기 문제) 그림은 디저트 가게에서 일주일 동안 판매한 네 가지 아이스크림의 컵 수를 나타낸 것입니다. 아이스크림은 한 컵에 모두 ' + price + ' 원입니다. 디저트 가게가 이번 주에 아이스크림을 팔아 받은 돈은 모두 얼마입니까?',
        tot.toLocaleString('en-US') + ' 원',
        [(250 * price).toLocaleString('en-US') + ' 원', (700 + price) + ' 원', ((700 - 100) * price).toLocaleString('en-US') + ' 원'],
        '전체 컵 수 = 200 + 150 + 100 + 250 = 700컵, 전체 판매 금액 = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' 원입니다.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, '컵 수'), trap: '큰 수의 막대그래프를 읽은 뒤 한 개 가격 곱하기' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(생각해 보기) 어느 학교의 관람객 수를 반올림하여 【백의 자리】까지 나타낸 뒤 막대그래프에 ' + r + ' 명으로 그렸습니다. 실제 관람객 수는 "가장 많을 때"와 "가장 적을 때" 각각 몇 명일 수 있습니까?',
        '가장 많은 책 ' + maxOrig + ' 명, 가장 적을 때 ' + minOrig + ' 명',
        ['가장 많은 책 ' + (r + 50) + ' 명, 가장 적을 때 ' + (r - 50) + ' 명',
         '가장 많은 책 ' + (r + 40) + ' 명, 가장 적을 때 ' + (r - 40) + ' 명',
         '가장 많은 책 ' + (r + 49) + ' 명, 가장 적을 때 ' + (r - 49) + ' 명'],
        '반올림하여 백의 자리까지 나타낼 때는 십의 자리를 봅니다: 가장 작은 수는 ' + minOrig + ' (십의 자리 5를 올려 ' + r + ' 이 됨), 가장 큰 수는 ' + maxOrig + ' (십의 자리 4를 버려 ' + r + ' 이 됨, ' + (r + 50) + '!)。',
        { mode: 'mc', trap: '반올림의 최댓값과 최솟값 거꾸로 구하기(+49 / -50)' });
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
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512, 64 × 40 = 2560, 512 + 2560 = 3072입니다. | 채점 기준: 정답이면 득점.","fill","두 자리 수 × 두 자리 수 받아올림",null],[1,"70 × 136 = ?","9520",[],"먼저 7 × 136 = 952를 계산한 뒤 끝에 0을 1개 붙여 9520을 얻습니다. | 채점 기준: 끝자리 0을 빠뜨리면 0점.","fill","몇십 × 세 자리 수 끝자리 0 붙이기",null],[2,"곱셈의 편리한 계산법을 이용해 빈칸을 채우시오: 32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4, 4000",[],"32를 4 × 8로 나눈 뒤 8 × 125 = 1000을 먼저 계산하고, 여기에 4를 곱하면 4000입니다. | 채점 기준: 빈칸당 1점.","fill","곱셈의 결합법칙을 이용해 수를 나누어 1000 만들기",null],[1,"민수는 매달 45달러씩 저축합니다. 1년 동안 모은 저축을 모두 사용해 무선 조종 자동차 1대를 딱 맞게 샀다면, 이 무선 조종 자동차의 가격은 얼마인가요?","540달러",[],"1년은 12개월입니다.\n무선 조종 자동차의 가격: 45 × 12 = 540(달러)\n답: 이 무선 조종 자동차의 가격은 540달러입니다. | 채점 기준: 가로식, 답, 문장형 답이 모두 갖추어져야 함.","word","숨겨진 조건: 1년 = 12개월",null],[1,"24시간 영업하는 편의점의 시간당 평균 매출액은 265달러입니다. 이 편의점의 '반나절' 총매출액은 얼마인가요?","3180달러",[],"하루는 24시간이므로 반나절은 12시간입니다.\n반나절 매출액: 265 × 12 = 3180(달러)\n답: 반나절의 총매출액은 3180달러입니다. | 채점 기준: '반나절'을 놓치고 24를 곱하면 전체 0점.","word","숨겨진 조건: 반나절 = 12시간",null],[1,"카페 직원의 시급은 55달러이고 하루에 8시간씩 일합니다. 지난달에 22일 동안 일했다면 총임금은 얼마인가요?","9680달러",[],"총임금: 55 × 8 × 22 = 440 × 22 = 9680(달러)\n답: 총임금은 9680달러입니다. | 채점 기준: 가로식이 올바르면 득점.","word","세 수의 연곱셈 임금 계산",null],[1,"우유 한 상자에는 25팩이 들어 있고, 우유 한 팩의 양은 236 mL입니다. 우유 4상자는 모두 몇 mL인가요?","23600 mL",[],"전체 우유의 양: 236 × 25 × 4 = 236 × 100 = 23600(mL)\n답: 우유 4상자는 모두 23600 mL입니다. | 채점 기준: 가로식이 맞으면 득점. 25 × 4 = 100을 먼저 계산하면 실수를 줄일 수 있음.","word","세 수의 연곱셈(25 × 4 = 100으로 묶어 계산)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560, 756 - 560 = 196, 196 ÷ 28 = 7이므로 몫은 27입니다. | 채점 기준: 정답이면 득점.","fill","두 자리 수로 나누어떨어지는 나눗셈",null],[1,"943 ÷ 26 = ? (몫과 나머지를 구하시오)","36 … 7",[],"26 × 36 = 936, 943 - 936 = 7이므로 36 … 7입니다. | 채점 기준: 몫과 나머지가 모두 정확해야 함.","fill","나누는 수가 두 자리 수이고 나머지가 있는 나눗셈",null],[1,"689 ÷ 34 = ? (몫과 나머지를 구하시오)","20 … 9",[],"34 × 20 = 680이고 나머지는 9입니다. 십의 자리에 몫 2를 쓴 뒤, 일의 자리 9는 34로 나눌 수 없으므로 일의 자리에 반드시 0을 써서 20 … 9가 됩니다. | 채점 기준: 몫의 일의 자리 0을 빠뜨려 2 … 9로 쓰면 0점.","fill","세 자리 수 ÷ 두 자리 수에서 몫의 끝자리 0 채우기",null],[2,"어머니께서 50달러 지폐 4장으로 한 장에 18달러 하는 수건을 사려고 합니다. 수건을 '최대' 몇 장까지 살 수 있나요? (가로식, 풀이 과정, 답, 문장형 답을 모두 쓰시오)","11장",[],"최대 살 수 있는 수건 수: 50 × 4 ÷ 18 = 200 ÷ 18 = 11(장) … 2(달러)\n남은 2달러로는 수건을 한 장 더 살 수 없습니다.\n답: 수건을 최대 11장 살 수 있습니다. | 채점 기준: 버림을 적용해 11장이 정답이며, 올림해 12장이라고 쓰면 답 점수 감점.","word","나머지 처리: 버림(최대 구매 가능 수량), 숨겨진 총금액(50달러 4장)",null],[3,"490을 '가장 큰 두 자리 짝수'로 나눈 몫은 ______입니다.","5",[],"가장 큰 두 자리 수는 99(홀수)이므로 가장 큰 두 자리 짝수는 98입니다. 490 ÷ 98 = 5입니다. | 채점 기준: 99나 90으로 잘못 나누면 0점.","fill","숨겨진 개념: 가장 큰 두 자리 짝수 = 98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"나눗셈을 먼저 계산하면 864 ÷ 18 = 48이고, 이어서 뺄셈을 계산하면 520 - 48 = 472입니다. | 채점 기준: 정답이면 득점.","fill","나눗셈을 먼저 계산하고 뺄셈하는 혼합 계산 순서",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"괄호 안을 먼저 계산하면 12 × 3 = 36, 다음으로 나눗셈 216 ÷ 36 = 6, 마지막으로 315 - 6 = 309입니다. | 채점 기준: 괄호를 무시하고 216 ÷ 12 × 3 = 54로 계산하면 0점.","fill","괄호 안의 곱셈·나눗셈 후 덧셈·뺄셈 혼합 계산",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"괄호 안: 14 × 9 = 126, 126 ÷ 21 = 6입니다. 이어서 175 + 6 - 46 = 135입니다. | 채점 기준: 정답이면 득점.","fill","괄호 안 연속 곱셈·나눗셈 후 덧셈·뺄셈",null],[2,"망고 한 상자에는 16개, 키위 한 상자에는 28개가 들어 있습니다. 이모께서 망고 1상자와 키위 2상자를 4가정에 똑같이 나누어 주셨습니다. 한 가정당 과일을 몇 개씩 받았나요? (반드시 괄호를 사용한 하나의 식으로 나타내시오)","18개",[],"한 가정당 받는 과일 수: (16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18(개)\n답: 한 가정당 과일을 18개씩 받았습니다. | 채점 기준: 괄호를 빠뜨려 16 + 28 × 2 ÷ 4로 쓰면 식이 틀려 전체 0점.","word","괄호 필수 하나의 식 세우기, 합산 후 똑같이 나누기",null],[2,"점심 도시락의 원래 가격은 한 개에 38달러이고, 지혜가 가진 돈으로는 딱 3개를 살 수 있었습니다. 오늘 도시락을 한 개에 29달러로 할인 판매해 지혜가 2개를 샀다면, 남은 돈은 ______달러입니다.","56",[],"지혜가 원래 가진 돈: 38 × 3 = 114달러. 할인 도시락 2개를 사는 데 쓴 돈: 29 × 2 = 58달러. 남은 돈: 114 - 58 = 56달러입니다. | 채점 기준: 정답이면 득점.","fill","정가로 가진 돈 구한 뒤 할인가로 남은 돈 계산하기",null],[2,"동생에게 과일 맛 사탕이 320알 든 통이 있습니다. 264알을 먹은 뒤 남은 사탕을 정확히 2주 동안 모두 먹었습니다. 이 2주 동안 동생은 하루에 평균 사탕을 ______알씩 먹었습니다.","4",[],"2주는 14일입니다. 남은 사탕은 320 - 264 = 56알이므로 하루 평균 56 ÷ 14 = 4알씩 먹었습니다. | 채점 기준: 2나 7로 잘못 나누면 0점.","fill","남은 양을 먼저 뺀 뒤 2주(14일)로 나누기",null],[3,"2008년이 윤년일 때, '2008년, 2012년, 2016년, 2020년, 2024년' 이 5년의 날짜를 모두 합하면 ______일입니다.","1830",[],"이 다섯 해는 모두 4의 배수(전부 윤년)이므로 매년 366일씩입니다. 따라서 모두 합하면 366 × 5 = 1830일입니다. | 채점 기준: 평년 365일로 계산해 365 × 5 = 1825일이라고 쓰면 0점.","fill","연속된 다섯 윤년의 총일수 함정",null],[1,"백과사전 한 세트의 정가는 420달러이고, 도서전 할인가격은 355달러입니다. 형과 동생이 할인가격으로 돈을 똑같이 나누어 한 세트를 샀다면, 한 사람당 평균 ______달러 ______각을 내야 합니다.","177, 5",[],"정가 420달러는 불필요한 정보입니다. 355 ÷ 2 = 177.5달러, 즉 177달러 5각(1달러 = 10각)입니다. | 채점 기준: 두 빈칸을 모두 맞혀야 득점. 0.5달러를 50각으로 잘못 쓰면 0점.","fill","할인 세트 공동 구매 시 1인당 달러와 각 단위 계산",null],[2,"청경채는 1 kg에 16달러이고, 배추는 1 kg 가격이 청경채의 절반입니다. 어머니께서 청경채와 배추를 '각각 2 kg씩' 사셨다면, 모두 얼마를 내야 하나요?","48달러",[],"배추 1 kg 가격: 16 ÷ 2 = 8달러\n총지불 금액: (16 + 16 ÷ 2) × 2 = 24 × 2 = 48(달러)\n답: 모두 48달러를 내야 합니다. | 채점 기준: '각각 2 kg씩'을 놓치고 1 kg씩만 계산해 24달러라고 답하면 전체 0점.","word","각각 2 kg 구매 + 절반 단가의 2단계 계산",null]],"MATH-P4-03-FACTORS":[[1,"다음 중 3으로 나누어떨어지는 수는 어느 것인가요? (해당하는 알파벳을 모두 쓰시오. 모두 맞아야 득점)\nA. 1245   B. 2468   C. 5070   D. 6214","A, C",[],"각 자리 숫자의 합을 구하면 A: 1+2+4+5=12(가능), B: 2+4+6+8=20(불가능), C: 5+0+7+0=12(가능), D: 6+2+1+4=13(불가능)입니다. | 채점 기준: 모두 맞혀야 득점.","fill","3의 배수 판정법(각 자리 숫자의 합이 3의 배수), 모두 맞아야 득점",null],[1,"(a) 782에 최소한 ______을 더해야 5로 나누어떨어집니다. (b) 3067에서 최소한 ______을 빼야 10으로 나누어떨어집니다.","(a) 3; (b) 7",[],"(a) 일의 자리 2에 3을 더하면 5가 되어(785) 5로 나누어떨어집니다. (b) 일의 자리에서 7을 빼면 0이 되어(3060) 10으로 나누어떨어집니다. | 채점 기준: 빈칸당 1점.","fill","5와 10으로 나누어떨어지기 위해 최소로 더하거나 빼야 할 수",null],[2,"'5로 나누어떨어지는' 가장 작은 네 자리 홀수를 쓰시오: ______","1005",[],"5로 나누어떨어지는 수의 일의 자리는 0 또는 5입니다. 홀수여야 하므로 일의 자리는 5이고, 가장 작은 네 자리 수이므로 천의 자리에 1, 백과 십의 자리에 0을 넣어 1005가 됩니다. | 채점 기준: 1000(짝수)이나 1025를 쓰면 0점.","fill","5로 나누어떨어지는 가장 작은 네 자리 홀수",null],[2,"세 자리 수 '★52'가 3으로 나누어떨어질 때, ★에 들어갈 수 있는 가장 큰 숫자는 ______입니다.","8",[],"각 자리 숫자의 합 ★ + 5 + 2 = ★ + 7이 3의 배수여야 합니다. ★은 2, 5, 8이 가능하므로 가장 큰 숫자는 8입니다(852 ÷ 3 = 284). | 채점 기준: 가장 큰 수가 아닌 2나 5를 쓰면 0점.","fill","3으로 나누어떨어지는 세 자리 수의 빈자리 최댓값 구하기",null],[3,"네 자리 수 '2 □ 4 △'가 2와 3으로 동시에 나누어떨어집니다. 이 네 자리 수가 가장 커지도록 알맞은 숫자를 채우시오: 2 ______ 4 ______","2946",[],"수가 가장 커지려면 백의 자리 □에 가장 큰 숫자 9를 넣어야 합니다. 이때 각 자리 숫자의 합은 2 + 9 + 4 + △ = 15 + △입니다. 2(짝수)와 3으로 동시에 나누어떨어지려면 △는 짝수이면서 15 + △가 3의 배수여야 하므로 △는 0 또는 6이고, 가장 큰 6을 선택하면 2946입니다. | 채점 기준: 2848(3으로 나누어떨어지지 않음)이나 2940(최댓값이 아님)을 쓰면 0점.","fill","2와 3으로 동시에 나누어떨어지는 가장 큰 네 자리 수 구하기",null],[2,"3으로 나누어떨어지는 가장 큰 두 자리 수와 가장 작은 두 자리 수의 차는 ______입니다.","87",[],"3으로 나누어떨어지는 가장 큰 두 자리 수는 99, 가장 작은 두 자리 수는 12입니다. 두 수의 차는 99 - 12 = 87입니다. | 채점 기준: 가장 작은 두 자리 수를 3으로 착각해 99 - 3 = 96이라고 쓰면 0점.","fill","3의 배수인 가장 큰 두 자리 수와 가장 작은 두 자리 수의 차",null],[1,"24의 약수를 모두 쓰시오 (모두 맞아야 득점): ______","1, 2, 3, 4, 6, 8, 12, 24",[],"곱해서 24가 되는 짝을 찾으면 1×24, 2×12, 3×8, 4×6으로 약수는 모두 8개입니다. | 채점 기준: 약수를 하나라도 빠뜨리면(특히 1이나 24 누락 주의) 전체 0점.","fill","모든 약수 구하기(1과 자기 자신 누락 주의), 모두 맞아야 득점",null],[1,"어떤 수의 7번째 배수가 63입니다. 이 수의 모든 약수 중에서 가장 작은 약수는 ______이고, 가장 큰 약수는 ______입니다.","1, 9",[],"이 수는 63 ÷ 7 = 9입니다. 모든 자연수의 가장 작은 약수는 1이고, 가장 큰 약수는 자기 자신(9)입니다. | 채점 기준: 빈칸당 1점.","fill","k번째 배수로 원래 수를 구하고 최소·최대 약수 찾기",null],[1,"10부터 25까지의 수 중에서 소수(약수가 1과 자기 자신뿐인 수)를 모두 쓰시오 (모두 맞아야 득점): ______","11, 13, 17, 19, 23",[],"하나씩 확인하면 11, 13, 17, 19, 23은 모두 약수가 1과 자기 자신뿐입니다. 15 = 3 × 5, 21 = 3 × 7은 합성수입니다. | 채점 기준: 모두 맞혀야 득점. 21을 소수로 착각하는 실수가 잦음.","fill","범위 내 소수 나열(15, 21, 27을 소수로 착각하지 않기), 모두 맞아야 득점",null],[2,"P가 소수(약수가 1과 자기 자신뿐인 수)일 때, 다음 중 '옳지 않은' 설명은 어느 것인가요?","P는 반드시 홀수이다",["P의 약수는 2개뿐이다","1은 P의 약수이다","P의 2배는 합성수이다"],"2는 소수이지만 짝수이므로 '소수는 반드시 홀수이다'라는 설명은 옳지 않습니다. 나머지 세 설명은 모두 옳습니다. | 채점 기준: 'P는 반드시 홀수이다'를 고르면 득점.","mc","2는 유일한 짝수 소수('소수는 모두 홀수'라는 오개념 깨기)",null],[1,"임의의 두 소수(약수가 1과 자기 자신뿐인 수)를 곱했을 때, 그 곱은 항상 어떤 수인가요?","합성수",["소수","짝수","홀수"],"두 소수를 p와 q라 하면 곱 p × q는 적어도 1, p, q, p × q를 약수로 가지므로(p = q인 경우에도 1, p, p²의 3개 약수를 가짐) 반드시 합성수입니다. | 채점 기준: '합성수'를 고르면 득점.","mc","두 소수의 곱은 항상 합성수",null]],"MATH-P4-04-HCFLCM":[[1,"약수를 모두 나열하여 18과 24의 최대공약수(H.C.F.)를 구하시오:\n(a) 18의 모든 약수: ______; (b) 24의 모든 약수: ______; (c) 18과 24의 최대공약수는 ______입니다.","(a) 1, 2, 3, 6, 9, 18; (b) 1, 2, 3, 4, 6, 8, 12, 24; (c) 6",[],"두 수의 공약수는 1, 2, 3, 6이며, 그중 가장 큰 수인 최대공약수(H.C.F.)는 6입니다. | 채점 기준: (a), (b)는 각각 모두 맞아야 해당 소문항 득점.","fill","약수 나열법으로 최대공약수 구하기",null],[1,"나눗셈을 이용하여 24와 36의 최대공약수(H.C.F.)를 구하시오: ______","12",[],"24와 36을 2로 나누면 12, 18이고, 다시 2로 나누면 6, 9이며, 다시 3으로 나누면 2, 3(서로소)이 됩니다. 최대공약수 = 2 × 2 × 3 = 12입니다. | 채점 기준: 정답이면 득점. 마지막 공약수 3으로 나누는 것을 빠뜨려 4로 오답하는 경우가 많음.","fill","공약수로 계속 나누어 최대공약수 구하기",null],[1,"12와 18의 최소공배수(L.C.M.)를 구하시오: ______","36",[],"12와 18의 최대공약수는 6이고 남은 몫은 2와 3이므로, 최소공배수 = 6 × 2 × 3 = 36입니다. | 채점 기준: 정답이면 득점.","fill","공약수로 나누어 최소공배수 구하기",null],[1,"45가 9의 배수일 때, (a) 9와 45의 최대공약수는 ______이고, (b) 9와 45의 최소공배수는 ______입니다.","(a) 9; (b) 45",[],"큰 수가 작은 수의 배수이면 최대공약수는 작은 수(9), 최소공배수는 큰 수(45)입니다. | 채점 기준: 빈칸당 1점.","fill","배수 관계인 두 수의 최대공약수와 최소공배수 빠르게 구하기",null],[1,"(a) 8과 9의 최대공약수는 ______이고, (b) 8과 9의 최소공배수는 ______입니다.","(a) 1; (b) 72",[],"연속하는 두 자연수(8과 9)는 서로소이므로 최대공약수는 1이고, 최소공배수는 두 수의 곱인 8 × 9 = 72입니다. | 채점 기준: 빈칸당 1점. 서로소의 최대공약수를 0으로 잘못 쓰는 경우가 많음.","fill","서로소인 두 수의 최대공약수(= 1)와 최소공배수(= 두 수의 곱)",null],[1,"14와 9의 첫 번째 공배수(최소공배수)가 126일 때, 두 수의 세 번째 공배수는 ______입니다.","378",[],"모든 공배수는 최소공배수의 배수이므로 세 번째 공배수 = 126 × 3 = 378입니다. | 채점 기준: 정답이면 득점.","fill","첫 번째 공배수(최소공배수)로 k번째 공배수 구하기",null],[2,"A번 버스는 12분마다 출발하고, B번 버스는 15분마다 출발합니다. 두 버스가 오전 8시 정각에 동시에 출발했다면, 다음에 다시 동시에 출발하는 시각은 오전 ______시 ______분입니다.","9시 정각(9시 0분)",[],"12와 15의 최소공배수는 60분(즉 1시간)입니다. 오전 8시에서 1시간 뒤는 오전 9시 정각입니다. | 채점 기준: 정답이면 득점.","fill","최소공배수 실생활 활용: 버스 동시 출발 시각",null],[2,"선생님께서 연필 30자루와 지우개 45개를 남김없이 똑같은 선물 꾸러미 여러 개로 나누어 담으려고 합니다. 선물 꾸러미는 최대 ______개까지 만들 수 있습니다.","15",[],"만들 수 있는 최대 꾸러미 수는 30과 45의 최대공약수인 15개입니다(한 꾸러미당 연필 2자루와 지우개 3개). | 채점 기준: 최대공약수와 최소공배수를 혼동해 90이라고 쓰면 0점.","fill","최대공약수 실생활 활용: 최대 개수의 똑같은 선물 꾸러미 만들기",null],[3,"두 수의 최대공약수는 6이고 최소공배수는 36입니다. 두 수 중 하나가 12일 때, 다른 한 수는 ______입니다.","18",[],"'두 수의 곱 = 최대공약수 × 최소공배수' 성질을 이용하면 6 × 36 = 216이고, 다른 한 수는 216 ÷ 12 = 18입니다. 검산: 12와 18의 최대공약수는 6, 최소공배수는 36입니다. | 채점 기준: 정답이면 득점.","fill","최대공약수와 최소공배수 성질로 나머지 한 수 역추론하기",null]],"MATH-P4-06-IMPROPER":[[1,"다음 중 가분수가 '아닌' 분수는 어느 것인가요?","7/8",["8/8","19/7","15/6"],"가분수는 분자가 분모보다 크거나 같은 분수이므로 8/8도 가분수입니다. 분자가 분모보다 작은 7/8만 진분수입니다. | 채점 기준: '7/8'을 고르면 득점. 8/8을 가분수가 아닌 것으로 착각하는 경우가 많음.","mc","분자와 분모가 같은 분수(8/8)도 가분수임",null],[1,"12와 5/8를 가분수로 나타내시오: ______","101/8",[],"분자 = 12 × 8 + 5 = 96 + 5 = 101이고 분모는 그대로 8이므로 101/8입니다. | 채점 기준: 정답이면 득점.","fill","대분수를 가분수로 고치기",null],[1,"42/8를 기약분수로 나타낸 대분수로 고치시오: ______","5와 1/4",[],"42 ÷ 8 = 5 … 2이므로 5와 2/8가 되고, 분자와 분모를 2로 약분하면 기약분수 형태인 5와 1/4이 됩니다. | 채점 기준: 기약분수로 약분하지 않고 5와 2/8로만 쓰면 감점 또는 0점(4학년 이상 필수 기준).","fill","가분수를 대분수로 고치고 기약분수로 약분하기",null],[1,"크기를 비교하여 '>', '<', '=' 중 알맞은 것을 쓰시오: (a) 6 ___ 48/8; (b) 13/13 ___ 5/6.","(a) =; (b) >",[],"(a) 48 ÷ 8 = 6이므로 같습니다. (b) 13/13 = 1이므로 진분수 5/6보다 큽니다. | 채점 기준: 빈칸당 1점.","fill","자연수와 크기가 같은 가분수 구별하기",null],[3,"7/8, 9/10, 5/6을 큰 수부터 차례대로 나열하시오 (모두 맞아야 득점): ______ > ______ > ______","9/10 > 7/8 > 5/6",[],"세 분수 모두 1에서 한 조각씩 모자랍니다. 9/10은 1과의 차가 1/10(가장 작음), 7/8은 1/8, 5/6은 1/6(가장 큼)입니다. 1에 가까울수록 큰 수이므로 9/10 > 7/8 > 5/6입니다. | 채점 기준: 모두 맞혀야 득점. 수 감각을 묻는 심화 크기 비교 문항.","fill","분모가 다른 분수를 1과의 차이로 크기 비교해 나열하기",null]],"MATH-P4-07-EQUIV":[[1,"괄호 안에 알맞은 수를 쓰시오: (a) 5/9 = ( ___ )/18 = ( ___ )/54; (b) 7 = ( ___ )/4.","(a) 10, 30; (b) 28",[],"(a) 분모와 분자에 각각 2를 곱하면 10/18, 6을 곱하면 30/54입니다. (b) 7 × 4 = 28이므로 28/4입니다. | 채점 기준: 빈칸당 1점.","fill","크기가 같은 분수 연속 만들기, 자연수를 가분수로 나타내기",null],[1,"36/48을 기약분수로 약분하시오: ______","3/4",[],"36과 48의 최대공약수는 12입니다. 분모와 분자를 12로 나누면 3/4입니다. | 채점 기준: 기약분수로 약분하지 않으면(예: 6/8 또는 9/12) 0점.","fill","기약분수로 약분하기",null],[2,"0.28, 1.105, 1과 2/10를 큰 수부터 차례대로 나열하시오 (모두 맞아야 득점): ______ > ______ > ______","1과 2/10 > 1.105 > 0.28",[],"1과 2/10를 소수로 바꾸면 1.2(즉 1.200)입니다. 소수 첫째 자리를 비교하면 1.200 > 1.105 > 0.28입니다. | 채점 기준: 모두 맞혀야 득점. 소수 자릿수가 많은 1.105가 더 크다고 착각하는 실수가 잦음.","fill","분수와 소수가 섞인 크기 비교, 모두 맞아야 득점",null],[2,"올해 2월은 28일까지 있으며, 그중 1/4은 공휴일과 학교 휴일이고 나머지 날은 모두 등교합니다. 올해 2월에 등교하는 날은 모두 ______일입니다.","21",[],"휴일 수: 28 ÷ 4 = 7일. 등교 일수: 28 - 7 = 21일(또는 등교일이 전체의 3/4이므로 28 ÷ 4 × 3 = 21일)입니다. | 채점 기준: '등교하는 날'을 놓치고 휴일 수 7일만 쓰면 0점.","fill","휴일이 1/4일 때 나머지 등교 일수 구하기",null],[3,"오른쪽 그림은 3×3 정사각형 모눈(똑같은 작은 정사각형 9개)이며, 그중 온전한 작은 칸 3개와 대각선으로 나뉜 반 칸 2개에 색칠되어 있습니다. 색칠한 부분은 전체의 얼마인가요?","4/9",[],"반 칸 2개를 합치면 온전한 작은 칸 1개가 됩니다. 색칠한 부분의 총넓이는 3 + 1 = 4칸이므로 전체의 4/9입니다. | 채점 기준: 반 칸을 온전한 한 칸으로 잘못 세어 5/9라고 쓰면 0점.","fill","모눈과 대각선 반 칸을 합쳐 기약분수로 나타내기",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"4/7 = 8/14 = y/21일 때, y = ______입니다.","12",[],"분모가 7에서 3배 되어 21이 되었으므로 분자 4에도 3을 곱하면 y = 12입니다. | 채점 기준: 정답이면 득점.","fill","크기가 같은 분수 성질로 미지수 y 구하기",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ? (답은 반드시 기약분수로 나타내시오)","1과 1/4",[],"7/16 + 13/16 = 20/16 = 1과 4/16 = 1과 1/4입니다. | 채점 기준: 20/16이나 1과 4/16처럼 기약분수로 약분하지 않으면 감점.","fill","분모가 같은 분수의 덧셈 후 대분수 변환 및 약분",null],[1,"5와 5/9 + 4와 7/9 = ? (답은 반드시 기약분수로 나타내시오)","10과 1/3",[],"자연수 부분 5 + 4 = 9, 분수 부분 5/9 + 7/9 = 12/9 = 1과 3/9 = 1과 1/3이므로 합은 9 + 1과 1/3 = 10과 1/3입니다. | 채점 기준: 9와 12/9 또는 10과 3/9는 기약분수가 아니므로 감점.","fill","받아올림이 있는 대분수의 덧셈과 약분",null],[1,"8 - 2와 3/10 = ?","5와 7/10",[],"8을 7과 10/10로 고친 뒤 계산하면 7 - 2 = 5, 10/10 - 3/10 = 7/10이므로 5와 7/10입니다. | 채점 기준: 받아내림을 빠뜨리고 8 - 2 = 6으로 계산해 6과 3/10이라고 쓰는 오답이 많음(0점).","fill","자연수에서 1을 받아내림하여 대분수 빼기",null],[1,"3과 5/14 + 9/14 - 6/14 = ? (답은 반드시 기약분수로 나타내시오)","3과 4/7",[],"분수 부분: 5/14 + 9/14 - 6/14 = 8/14 = 4/7입니다. 자연수 3과 합치면 3과 4/7입니다. | 채점 기준: 약분하지 않고 3과 8/14로 쓰면 감점.","fill","분모가 같은 분수의 연속 덧셈·뺄셈 및 약분",null],[2,"6과 1/12 - 2와 7/12 = ? (답은 반드시 기약분수로 나타내시오)","3과 1/2",[],"1/12에서 7/12를 뺄 수 없으므로 6에서 1을 받아내림해 5와 13/12로 고칩니다. 5 - 2 = 3, 13/12 - 7/12 = 6/12 = 1/2이므로 3과 1/2입니다. | 채점 기준: 약분하지 않고 3과 6/12로 쓰면 감점.","fill","받아내림이 있는 대분수의 뺄셈과 약분",null],[1,"여동생의 몸무게는 34와 3/8 kg이고, 언니의 몸무게는 41과 3/8 kg입니다. 두 사람의 몸무게는 모두 몇 kg인가요? (답은 기약분수로 나타내시오)","75와 3/4 kg",[],"몸무게의 합: 34와 3/8 + 41과 3/8 = 75와 6/8 = 75와 3/4(kg)\n답: 두 사람의 몸무게는 모두 75와 3/4 kg입니다. | 채점 기준: 기약분수로 약분하지 않으면(75와 6/8) 답 점수 감점.","word","분모가 같은 대분수의 덧셈 문장제",null],[2,"초록색 리본의 길이는 5와 3/10 m이고, 주황색 리본은 초록색 리본보다 3과 7/10 m 더 짧습니다. 두 리본의 길이는 모두 몇 m인가요? (식을 세워 계산하고, 답은 기약분수로 나타내시오)","6과 9/10 m",[],"주황색 리본의 길이: 5와 3/10 - 3과 7/10 = 1과 6/10(m)\n두 리본의 전체 길이: 5와 3/10 + 1과 6/10 = 6과 9/10(m)\n답: 두 리본의 길이는 모두 6과 9/10 m입니다. | 채점 기준: 주황색 리본의 길이만 구하고 초록색 리본을 더하지 않는 실수가 잦음.","word","2단계 대분수 뺄셈·덧셈으로 전체 길이 구하기, 기약분수 필수",null],[2,"공사팀이 전체 길이가 40 m인 도로를 보수하고 있습니다. 오전에 18과 5/8 m, 오후에 19와 7/8 m를 보수했다면, 아직 보수하지 못한 도로는 몇 m 남았나요? (답은 기약분수로 나타내시오)","1과 1/2 m",[],"남은 도로 길이: 40 - (18과 5/8 + 19와 7/8) = 40 - 38과 4/8 = 1과 4/8 = 1과 1/2(m)\n답: 아직 보수하지 못한 도로는 1과 1/2 m 남았습니다. | 채점 기준: 약분하지 않으면(1과 4/8) 감점.","word","자연수에서 두 대분수의 합 빼기, 기약분수 필수",null]],"MATH-P4-09-DEC1":[[1,"큰 정사각형 모눈판 1개가 1을 나타냅니다.\n(a) 색칠한 부분을 소수로 나타내시오: ______; (b) 이 소수를 읽어 보시오: ______.","(a) 2.06; (b) 이 점 영육",[],"온전한 큰 정사각형 2개는 2이고, 100칸 중 6칸이 색칠되어 있으므로 0.06입니다. 합하면 2.06이며 '이 점 영육'이라고 읽습니다. | 채점 기준: 2.6으로 잘못 쓰면 0점. 소수점 아래 숫자는 한 자리씩 차례로 읽어야 함.","fill","100칸 모눈으로 소수 두 자리 수 표현하기 및 0 자리 채움 읽기",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"'364.287'에서 (a) 숫자 '8'은 ______에 있고, (b) 숫자 '2'가 나타내는 값은 ______입니다.","(a) 소수 둘째 자리; (b) 0.2 (또는 2/10)",[],"소수점 아래는 차례로 소수 첫째 자리, 소수 둘째 자리, 소수 셋째 자리입니다. '8'은 소수 둘째 자리에 있고, '2'는 소수 첫째 자리에 있으므로 나타내는 값은 0.2입니다. | 채점 기준: 빈칸당 1점. (a)에 '백의 자리'라고 쓰면 0점.","fill","소수의 자릿값과 숫자가 나타내는 값",null],[1,"다음 분수를 소수로 나타내시오: (a) 9/10 = ______; (b) 7과 5/100 = ______; (c) 3과 24/1000 = ______.","(a) 0.9; (b) 7.05; (c) 3.024",[],"분모가 100이면 소수 두 자리(5/100 = 0.05), 분모가 1000이면 소수 세 자리(24/1000 = 0.024)입니다. | 채점 기준: 빈칸당 1점. (b)를 7.5로, (c)를 3.24로 쓰면 0점.","fill","분모가 10, 100, 1000인 분수를 소수로 고치기(0 자리 채움)",null],[2,"소수나 자연수로 단위를 바꾸시오: (a) 3 m 8 cm = ______ m; (b) 6.07 L = ______ mL; (c) 7 km 5 m = ______ km.","(a) 3.08; (b) 6070; (c) 7.005",[],"(a) 8 cm = 0.08 m이므로 3.08 m입니다. (b) 6.07 × 1000 = 6070 mL입니다. (c) 5 m = 0.005 km이므로 7.005 km입니다. | 채점 기준: 빈칸당 1점. (b)를 6007이나 670으로, (c)를 7.05로 쓰기 쉬우므로 주의.","fill","복명수를 소수 단명수로 단위 변환하기(0 자리 채움)",null],[1,"숫자 카드 '5, 0, 3'과 소수점 카드 '.'을 각각 한 번씩만 사용해 만들 수 있는 가장 작은 소수 두 자리 수는 ______입니다.","0.35",[],"자연수 부분이 가장 작아지도록 일의 자리에 0을 놓고, 소수 첫째 자리에 작은 수 3, 소수 둘째 자리에 5를 놓으면 0.35가 됩니다. | 채점 기준: 3.05라고 쓰면 0점(소수의 일의 자리에는 0이 올 수 있음).","fill","숫자 카드로 가장 작은 소수 두 자리 수 만들기",null],[1,"반올림하여 근삿값을 구하시오: (a) 96을 반올림하여 십의 자리까지 나타내기: ______; (b) 581을 반올림하여 백의 자리까지 나타내기: ______.","(a) 100; (b) 600",[],"(a) 일의 자리 6 ≥ 5이므로 올림하면 90 + 10 = 100이 됩니다. (b) 십의 자리 8 ≥ 5이므로 올림하면 600이 됩니다. | 채점 기준: 빈칸당 1점.","fill","반올림하여 십의 자리·백의 자리까지 나타내기",null],[2,"다음 중 반올림하여 '백의 자리'까지 나타내었을 때 35000이 되는 수는 어느 것인가요?","34991",["35711","34063","35528"],"백의 자리까지 반올림하려면 십의 자리를 봅니다. 35711 → 35700, 34063 → 34100, 35528 → 35500이고, 34991은 십의 자리가 9여서 올림하면 백의 자리 9 + 1 = 10이 되어 천의 자리까지 연속 올림되어 35000이 됩니다. | 채점 기준: '34991'을 고르면 득점.","mc","반올림 연속 받아올림 함정(34991 → 35000)",null],[3,"상점 기록에 어떤 상품이 약 60개 팔렸다고 적혀 있습니다(반올림하여 십의 자리까지 나타낸 값). 실제 판매량의 '최댓값'과 '최솟값'의 차는 몇 개인가요?","9개",["5개","10개","11개"],"반올림하여 십의 자리까지 나타내었을 때 60이 되는 자연수의 범위는 55부터 64까지입니다. 최댓값 64와 최솟값 55의 차는 64 - 55 = 9개입니다. | 채점 기준: '9개'를 고르면 득점. 65까지 포함해 10개로 오답하는 경우가 매우 많음.","mc","반올림한 값으로 원래 자연수의 최댓값과 최솟값 범위 역추론하기",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"8을 8.00으로 보고 소수점의 자리를 맞추어 더하면 8.00 + 7.65 = 15.65입니다. | 채점 기준: 8을 소수 둘째 자리에 잘못 맞추어 7.73이라고 쓰면 0점.","fill","자연수와 소수의 덧셈에서 소수점 자리 맞추기",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20이며, 소수 끝자리의 불필요한 0을 생략해 14.2로 나타냅니다. | 채점 기준: 특정 소수 자릿수 지정이 없는 한 소수 끝자리의 의미 없는 0은 생략해야 함.","fill","소수 두 자리 수의 덧셈 후 끝자리 0 생략하기",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22입니다. | 채점 기준: 소수 부분을 그대로 내려 8.78로 쓰는 실수가 잦음(0점).","fill","자연수에서 소수 두 자리 수 빼기(0 채워 받아내림)",null],[2,"'15.56'에서 두 개의 '5'가 나타내는 값의 차는 ______입니다.","4.5",[],"일의 자리 '5'는 5를, 소수 첫째 자리 '5'는 0.5를 나타냅니다. 두 값의 차는 5 - 0.5 = 4.5입니다. | 채점 기준: 정답이면 득점.","fill","서로 다른 자리에 있는 같은 숫자의 자릿값 차",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"덧셈을 먼저 계산하면 음수가 나오지 않습니다: (18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06입니다. | 채점 기준: 정답이면 득점.","fill","기호를 포함해 순서를 바꾸어 소수 가감 혼합 계산하기",null],[3,"20.54 - 15.7 + ▲ = 24.1일 때, ▲ = ______입니다.","19.26",[],"먼저 왼쪽의 알려진 부분을 계산하면 20.54 - 15.7 = 4.84입니다. 따라서 4.84 + ▲ = 24.1이므로 ▲ = 24.1 - 4.84 = 19.26입니다. | 채점 기준: 정답이면 득점.","fill","소수 혼합 계산식에서 미지수 역산하기",null],[2,"김 씨는 자전거를 타고 가 지점에서 나 지점까지 2400 m를 이동한 뒤, 다시 다 지점까지 2 km 850 m를 이동했습니다. 김 씨가 이동한 전체 거리는 ______ km입니다(소수로 쓰시오).","5.25",[],"2400 m = 2.4 km이고 2 km 850 m = 2.85 km이므로 2.4 + 2.85 = 5.25 km입니다. | 채점 기준: 문제 요구대로 km 단위의 소수로 답해야 함(끝자리 0 생략).","fill","길이 단위 변환 후 소수 덧셈(2400 m + 2 km 850 m)",null]],"MATH-P4-12-AREA1":[[1,"홍콩 20달러 지폐 한 장의 넓이는 약 98 ______입니다.","제곱센티미터",["센티미터","미터","제곱미터"],"넓이에는 '제곱' 단위를 써야 합니다. 지폐 크기가 약 14 cm × 7 cm ≈ 98 제곱센티미터입니다. | 채점 기준: '제곱센티미터'를 고르면 득점.","mc","길이 단위와 넓이 단위 구별하기",null],[1,"한 변의 길이가 8 m인 정사각형 나무판의 넓이는 몇 m²인가요?","64 m²",["16 m²","32 m²","80 m²"],"정사각형의 넓이 = 한 변 × 한 변 = 8 × 8 = 64 m²입니다(32 m는 둘레이지 넓이가 아닙니다). | 채점 기준: '64 m²'를 고르면 득점.","mc","정사각형의 넓이와 둘레 혼동 주의(8 × 8 vs 8 × 4)",null],[1,"넓이가 96 cm²인 직사각형 도화지의 세로가 8 cm일 때, 가로는 ______ cm입니다.","12",[],"가로 = 넓이 ÷ 세로 = 96 ÷ 8 = 12 cm입니다. | 채점 기준: 정답이면 득점.","fill","직사각형의 넓이와 세로로 가로 구하기",null],[1,"직사각형 잔디밭의 가로는 36 m이고, 세로는 가로의 절반입니다. 이 잔디밭의 넓이는 몇 제곱미터인가요?","648 제곱미터",[],"세로 = 36 ÷ 2 = 18(m)\n잔디밭 넓이: 36 × (36 ÷ 2) = 36 × 18 = 648(제곱미터)\n답: 이 잔디밭의 넓이는 648 제곱미터입니다. | 채점 기준: 가로식, 단위, 문장형 답이 모두 갖추어져야 함.","word","세로가 가로의 절반인 직사각형 넓이 구하기",null],[1,"모눈종이 위의 색칠한 도형을 보시오(작은 모눈 한 칸의 변의 길이는 1 cm, 넓이는 1 cm²). 그림에는 온전한 모눈 11칸과 반 칸 삼각형 4개가 있습니다. 색칠한 부분의 넓이는 ______ cm²입니다.","13",[],"반 칸 4개를 합치면 온전한 모눈 2칸이 되므로 전체 넓이 = 11 + 2 = 13 cm²입니다. | 채점 기준: 정답이면 득점.","fill","모눈종이 칸 세기(반 칸 2개 = 1칸)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"선생님께서 큰 도화지 한 장을 똑같이 4조각으로 잘랐더니, 각 조각이 한 변의 길이가 9 cm인 정사각형이 되었습니다. 원래 큰 도화지의 넓이는 몇 cm²인가요?","324 cm²",[],"원래 도화지의 넓이: 9 × 9 × 4 = 81 × 4 = 324(cm²)\n답: 원래 큰 도화지의 넓이는 324 cm²입니다. | 채점 기준: 9 × 4 = 36(둘레로 착각)만 계산하는 실수가 잦음.","word","정사각형 4조각으로 원래 도화지 넓이 구하기",null],[2,"직사각형 매트의 가로는 4 m이고 세로는 200 cm입니다. 이 매트의 넓이는 ______ 제곱미터입니다.","8",[],"먼저 단위를 m로 통일하면 200 cm = 2 m입니다. 넓이 = 4 × 2 = 8 제곱미터입니다. | 채점 기준: 단위를 통일하지 않고 4 × 200 = 800으로 계산하면 0점.","fill","넓이 계산 전 단위 통일(m와 cm 혼용 함정)",null],[2,"길이 1 m인 철사로 정사각형 1개를 딱 맞게 만들었습니다. 이 정사각형의 넓이는 ______ 제곱센티미터입니다.","625",[],"1 m = 100 cm입니다. 정사각형의 한 변의 길이 = 100 ÷ 4 = 25 cm이고, 넓이 = 25 × 25 = 625 제곱센티미터입니다. | 채점 기준: 정답이면 득점. 이중 함정(100 cm로 변환 → 4로 나누어 한 변 구하기 → 제곱).","fill","1 m 철사로 만든 정사각형의 넓이를 제곱센티미터로 구하기(단위 변환 + 둘레에서 넓이 추론)",null],[2,"직사각형 풀밭의 둘레는 256 m이고 세로는 58 m입니다. 이 풀밭의 넓이는 몇 제곱미터인가요? (가로식, 풀이 과정, 답, 문장형 답을 모두 쓰시오)","4060 제곱미터",[],"직사각형의 가로 = 256 ÷ 2 - 58 = 128 - 58 = 70(m)\n풀밭의 넓이: 70 × 58 = 4060(제곱미터)\n답: 이 풀밭의 넓이는 4060 제곱미터입니다. | 채점 기준: 가로 구하기(2점), 넓이 구하기(2점), 단위와 문장형 답(2점).","word","둘레에서 넓이 역추론하기(대표 빈출 문제)",null],[2,"가로 18 cm, 세로 11 cm인 직사각형 색종이에서 '가장 큰' 정사각형을 잘라냈습니다. 남은 부분의 넓이는 ______ cm²입니다.","77",[],"가장 큰 정사각형의 한 변의 길이는 원래 직사각형의 세로(11 cm)와 같습니다. 남은 부분은 가로 11 cm, 세로 18 - 11 = 7 cm이므로 넓이 = 11 × 7 = 77 cm²입니다(또는 18 × 11 - 11 × 11 = 77). | 채점 기준: 정답이면 득점.","fill","직사각형에서 가장 큰 정사각형을 잘라낸 뒤 남은 넓이 구하기",null],[1,"(a) 9 L 34 mL = ______ mL; (b) 50 cm 1 mm = ______ mm.","(a) 9034; (b) 501",[],"(a) 9000 + 34 = 9034 mL, (b) 50 × 10 + 1 = 501 mm입니다. | 채점 기준: 빈칸당 1점.","fill","들이와 길이 단위 변환 복습",null],[1,"항공편 HX101은 `10:20`에 출발하고, 항공편 HX102는 `16:55`에 출발합니다. 두 항공편의 출발 시각 차이는 ______시간 ______분입니다.","6, 35",[],"16시 55분에서 10시 20분을 빼면 6시간 35분입니다. | 채점 기준: 모두 맞혀야 득점.","fill","항공편 출발 시각 차이 계산",null],[2,"학교의 크리스마스 및 새해 방학은 12월 23일부터 다음 해 1월 3일까지입니다(첫날과 마지막 날 포함). 전체 방학 기간은 모두 ______일입니다.","12",[],"12월은 31일까지 있으므로 12월 방학은 31 - 23 + 1 = 9일, 1월 방학은 3일입니다. 따라서 모두 9 + 3 = 12일입니다. | 채점 기준: +1을 빠뜨려 31 - 23 = 8일로 계산하거나 12월이 31일임을 잊으면 0점.","fill","해를 넘기는 기간의 첫날·마지막 날 포함 총일수(12월은 31일)",null]],"MATH-P4-11-PERIM":[[1,"다음 도형의 둘레를 구하시오:\n(a) 한 변의 길이가 7 cm인 정사각형의 둘레는 ______ cm입니다.\n(b) 가로 23 m, 세로 11 m인 직사각형의 둘레는 ______ m입니다.","(a) 28; (b) 68",[],"(a) 7 × 4 = 28 cm, (b) (23 + 11) × 2 = 34 × 2 = 68 m입니다. | 채점 기준: 빈칸당 1점. (b)에서 × 2를 빠뜨려 34 m만 쓰는 실수가 잦음.","fill","정사각형과 직사각형의 둘레 공식",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"직사각형 화단의 둘레가 72 m이고 가로가 22 m일 때, 세로는 몇 m인가요?","14 m",["28 m","36 m","50 m"],"가로 + 세로 = 72 ÷ 2 = 36 m이므로 세로 = 36 - 22 = 14 m입니다. | 채점 기준: '14 m'를 고르면 득점. 오답 보기 50 m = 72 - 22(÷ 2 누락).","mc","직사각형의 둘레와 가로로 세로 구하기",null],[2,"오른쪽 계단 모양 도형(모든 모서리가 직각)의 둘레를 구하시오. 이 도형의 둘레는 ______ cm입니다.","84",[],"평행이동으로 오른쪽 위 계단의 가로 선분들을 위로, 세로 선분들을 오른쪽으로 밀면 세로 24 cm, 가로 18 cm인 온전한 직사각형과 둘레가 정확히 같습니다. 둘레 = (24 + 18) × 2 = 84 cm입니다. | 채점 기준: 정답이면 득점. 부분 변의 길이를 모른다고 포기하지 말고 평행이동을 활용.","fill","선분 평행이동으로 계단 모양 도형의 둘레 구하기",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"가로 20 cm, 세로 14 cm인 직사각형 종이의 윗변 가운데에서 가로 6 cm, 깊이 5 cm인 직사각형 모양을 잘라내어 오목한 U자 모양을 만들었습니다. 남은 도형의 둘레는 ______ cm입니다.","78",[],"잘라낸 부분의 바닥 선분(6 cm)을 위로 평행이동하면 원래 윗변이 복원되지만, 안쪽 좌우의 세로 선분 2개(각 5 cm)는 상쇄되지 않으므로 반드시 더해야 합니다. 둘레 = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm입니다. | 채점 기준: 계단 평행이동만 적용해 안쪽 세로 변 2개를 빼먹고 68 cm로 답하면 0점.","fill","오목한 U자 모양 둘레에서 안쪽 깊이 변 2개 누락 주의",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"한 변의 길이가 모두 6 cm인 똑같은 정사각형 3개를 한 줄로 이어 붙여 큰 직사각형을 만들었습니다. 이 큰 직사각형의 둘레는 ______ cm입니다.","48",[],"큰 직사각형의 가로 = 6 × 3 = 18 cm, 세로 = 6 cm이므로 둘레 = (18 + 6) × 2 = 48 cm입니다(맞닿은 안쪽 변 4개는 둘레에 포함되지 않으므로 24 × 3 = 72 cm가 아님). | 채점 기준: 정사각형 3개의 둘레를 그대로 더해 72 cm라고 쓰면 0점.","fill","도형을 이어 붙였을 때 안쪽 맞닿은 변만큼 둘레가 줄어듦",null]],"MATH-P4-13-AREA2":[[1,"오른쪽 그림은 가로 7 cm, 세로 5 cm인 직사각형과 한 변이 4 cm인 정사각형을 겹치지 않게 나란히 붙인 도형입니다. 전체 도형의 넓이는 ______ cm²입니다.","51",[],"직사각형 넓이 = 7 × 5 = 35 cm², 정사각형 넓이 = 4 × 4 = 16 cm²이므로 전체 넓이 = 35 + 16 = 51 cm²입니다. | 채점 기준: 정답이면 득점.","fill","나누어 계산하기 방법으로 L자형 복합 도형 넓이 구하기",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"크기가 똑같은 직사각형 카드 2장(각각 가로 8 cm, 세로 2 cm)을 직각으로 일부 겹쳐서 십자(+) 모양을 만들었습니다. 전체 도형이 차지하는 넓이는 몇 cm²인가요?","28 cm²",["16 cm²","24 cm²","32 cm²"],"두 카드 넓이의 합 = 8 × 2 × 2 = 32 cm²이고, 가운데 겹친 부분은 한 변이 2 cm인 정사각형(넓이 2 × 2 = 4 cm²)입니다. 따라서 전체 넓이 = 32 - 4 = 28 cm²입니다. | 채점 기준: '28 cm²'를 고르면 득점. 오답 보기 32 cm²는 겹친 부분을 빼지 않았을 때 나오는 값.","mc","겹친 도형의 넓이에서 겹친 정사각형 넓이 빼기",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"가로 14 cm, 세로 10 cm인 직사각형 액자의 가운데에 가로 8 cm, 세로 6 cm 크기의 사진이 들어가는 빈 공간이 있습니다. 액자 나무 테두리(색칠한 부분)의 넓이는 ______ cm²입니다.","92",[],"큰 직사각형 넓이 = 14 × 10 = 140 cm², 가운데 빈 부분 넓이 = 8 × 6 = 48 cm²이므로 색칠한 부분의 넓이 = 140 - 48 = 92 cm²입니다. | 채점 기준: 정답이면 득점.","fill","큰 도형에서 작은 도형을 빼서 액자 테두리 넓이 구하기",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"사각형의 포함 관계에 따라, 다음 중 '직사각형의 한 종류'에 해당하는 사각형은 어느 것인가요?","정사각형",["마름모","사다리꼴","일반 평행사변형"],"정사각형은 네 각이 모두 직각이고 마주 보는 변이 평행하며 길이가 같아 직사각형의 조건을 모두 만족합니다. 따라서 정사각형은 직사각형(이자 마름모, 평행사변형)의 한 종류입니다. | 채점 기준: '정사각형'을 고르면 득점.","mc","사각형의 포함 관계: 정사각형은 직사각형의 한 종류",null],[1,"일반 평행사변형과 마름모가 '공통으로' 가지는 성질은 무엇인가요?\nI. 마주 보는 두 쌍의 변의 길이가 각각 같다  II. 마주 보는 두 쌍의 변이 각각 평행하다  III. 네 변의 길이가 모두 같다","I과 II만",["I과 III만","II와 III만","I, II, III 모두"],"두 도형 모두 마주 보는 두 쌍의 변이 평행하고 길이가 같습니다(I, II). 하지만 네 변의 길이가 모두 같은 성질(III)은 마름모에만 해당하며 일반 평행사변형에는 해당하지 않습니다. | 채점 기준: 'I과 II만'을 고르면 득점.","mc","평행사변형과 마름모의 공통 성질(I/II/III 선택형)",null],[1,"도윤이에게 길이가 각각 5 cm, 5 cm, 8 cm인 대나무 막대 3개가 있습니다. 평행사변형을 만들려면 길이가 ______ cm인 막대가 하나 더 필요합니다.","8",[],"평행사변형은 마주 보는 두 쌍의 변의 길이가 각각 같아야 합니다. 이미 5 cm 두 개와 8 cm 한 개가 있으므로 8 cm 막대 하나가 더 필요합니다. | 채점 기준: 정답이면 득점.","fill","막대로 평행사변형을 만들 때 필요한 나머지 한 변의 길이",null],[1,"5×5 모눈종이에서 네 꼭짓점이 (2, 4), (4, 2), (2, 0), (0, 2)일 때 차례로 이으면 정사각형이 됩니다. 좌우 꼭짓점을 안쪽으로 좁혀 (3, 2)와 (1, 2)로 옮기면, 네 변의 길이가 같고 직각이 없는 ______가 됩니다.","마름모",[],"두 대각선이 서로 수직이등분하지만 길이가 다르므로(세로 4칸, 가로 2칸), 네 변의 길이가 모두 같고 직각이 없는 마름모가 됩니다. | 채점 기준: 정답이면 득점.","fill","도형판/모눈종이 위에서 마름모(네 변이 같고 직각이 없음) 그리기",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"서준이에게 길이가 각각 5 cm와 8 cm인 나무 막대 2개가 있습니다. 삼각형을 만들려면 다음 중 어느 막대를 하나 더 추가해야 하나요?","8 cm",["3 cm","13 cm","15 cm"],"나머지 한 변의 길이는 두 변의 차(8 - 5 = 3 cm)보다 크고 두 변의 합(8 + 5 = 13 cm)보다 작아야 하므로 4 cm ~ 12 cm 사이여야 합니다. 따라서 8 cm가 정답입니다. | 채점 기준: '8 cm'를 고르면 득점. 3 cm(3 + 5 = 8)와 13 cm(5 + 8 = 13)는 경계값이라 삼각형을 만들 수 없음.","mc","삼각형의 나머지 한 변의 길이 조건",null]],"MATH-P4-16-DISSECT":[[2,"모양과 크기가 완전히 똑같은 '직각이등변삼각형' 2개를 길이가 같은 변끼리 맞대어 붙일 때, 다음 중 만들 수 '없는' 도형은 어느 것인가요?","사다리꼴",["정사각형","평행사변형","더 큰 직각이등변삼각형"],"빗변끼리 붙이면 정사각형이 되고, 직각을 낀 변끼리 붙이면 더 큰 직각이등변삼각형이나 평행사변형이 됩니다. 어떻게 붙여도 평행한 변이 한 쌍뿐인 사다리꼴은 만들 수 없습니다. | 채점 기준: '사다리꼴'을 고르면 득점.","mc","합동인 직각이등변삼각형 2개로 도형 만들기(사다리꼴 불가)",null],[1,"모양과 크기가 완전히 똑같은 마름모(정사각형이 아님) 2개를 한 변끼리 맞대어 붙이면 반드시 ______을 만들 수 있습니다.","평행사변형",["정사각형","직사각형","사다리꼴"],"마름모는 마주 보는 변이 평행하고 네 변의 길이가 같으므로, 똑같은 마름모 2개를 나란히 붙이면 위아래 변과 좌우 변이 모두 평행한 평행사변형이 됩니다. | 채점 기준: '평행사변형'을 고르면 득점.","mc","합동인 마름모 2개 이어 붙이기",null],[1,"(a) 합동인 정삼각형 4개로 만들 수 있는 입체도형은 ______이고, (b) 삼각형 2개와 직사각형 3개로 만들 수 있는 입체도형은 ______입니다.","(a) 삼각뿔; (b) 삼각기둥",[],"(a) 삼각형 밑면 1개 + 삼각형 옆면 3개 = 삼각뿔, (b) 삼각형 밑면 2개 + 직사각형 옆면 3개 = 삼각기둥입니다. | 채점 기준: 빈칸당 1점.","fill","평면도형 조각으로 입체도형 이름 추론하기",null],[3,"오른쪽 그림은 크기가 같은 정삼각형 4개(위쪽 1개, 아래줄 3개: 왼쪽 정방향, 가운데 역방향, 오른쪽 정방향)를 붙여 만든 큰 정삼각형입니다. 이 그림에서 찾을 수 있는 '마름모'는 모두 몇 개인가요?","3",[],"가운데 뒤집힌 정삼각형은 '위쪽 삼각형', '왼쪽 아래 삼각형', '오른쪽 아래 삼각형'과 각각 하나씩 짝을 이루어 방향이 다른 마름모 3개를 만듭니다. | 채점 기준: 기울어진 마름모를 빠뜨려 1개나 2개로 답하면 0점.","fill","조합 도형에서 마름모 개수 빠짐없이 세기",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"다음 중 선대칭도형이 '아닌'(대칭축이 0개인) 평면도형은 어느 것인가요?","일반 평행사변형(직사각형이나 마름모가 아님)",["직사각형","마름모","등변사다리꼴"],"직사각형은 대칭축이 2개, 마름모는 2개, 등변사다리꼴은 1개입니다. 일반 평행사변형은 어느 직선을 따라 접어도 완전히 겹치지 않으므로 대칭축이 0개입니다. | 채점 기준: '일반 평행사변형(직사각형이나 마름모가 아님)'을 고르면 득점. 대칭 단원의 대표 빈출 함정.","mc","일반 평행사변형은 대칭축이 없음(0개)",null],[1,"다음 평면도형의 대칭축 개수를 쓰시오: (a) 정사각형은 ______개; (b) 정삼각형은 ______개; (c) 정사각형이 아닌 직사각형은 ______개.","(a) 4; (b) 3; (c) 2",[],"정사각형은 마주 보는 변의 중점을 잇는 선 2개와 대각선 2개로 총 4개, 정삼각형은 3개, 직사각형은 2개입니다(직사각형은 대각선으로 접으면 완전히 겹치지 않음). | 채점 기준: 빈칸당 1점. (c)를 4개로 오답하는 경우가 많음.","fill","주요 다각형의 대칭축 개수",null],[1,"다음 알파벳 중 선대칭도형인 것을 모두 쓰시오 (모두 맞아야 득점): `A  F  H  M  N  S  T`","A, H, M, T",[],"A, M, T는 세로 대칭축 1개, H는 대칭축 2개를 가집니다. F, N, S는 대칭축이 없습니다(참고: N과 S는 점대칭/회전대칭일 뿐 선대칭도형이 아님). | 채점 기준: 모두 맞혀야 득점. 회전대칭인 N, S를 선대칭으로 착각하기 쉬움.","fill","알파벳 선대칭도형 판별, 모두 맞아야 득점",null]],"MATH-P4-14-COMPASS8":[[1,"수빈이가 지금 '남동쪽'을 바라보고 서 있다면, 수빈이의 등 뒤는 어느 방향인가요?","북서쪽",["남서쪽","북동쪽","서쪽"],"동쪽의 반대는 서쪽, 남쪽의 반대는 북쪽이므로 남동쪽의 반대 방향은 북서쪽입니다. | 채점 기준: '북서쪽'을 고르면 득점.","mc","8방위에서 정반대 방향 찾기",null],[1,"도윤이가 북동쪽을 바라보고 서 있습니다. (a) 오른쪽으로 직각만큼 돌면 ______쪽을 바라보게 되고, (b) 대신 왼쪽으로 직각 2개만큼 돌면 ______쪽을 바라보게 됩니다.","(a) 남동; (b) 남서",[],"시계 방향 8방위는 북 → 북동 → 동 → 남동 → 남 → 남서 → 서 → 북서입니다. 직각 1번 회전마다 2칸 이동하므로 북동쪽에서 오른쪽으로 90° 돌면 남동쪽, 180° 돌면 정반대인 남서쪽입니다. | 채점 기준: 빈칸당 1점.","fill","8방위 직각 회전(시계·반시계 90°/180°)",null],[1,"동물공원 배치도를 보고 답하시오(위쪽이 북쪽, 3×3 격자: 윗줄 '학교, 상어관, 극장' | 가운데 줄 '판다관, 버스 터미널, 화장실' | 아랫줄 '매점, 펭귄관, 우체국'):\n(a) 우체국은 버스 터미널의 ______쪽에 있습니다.\n(b) 학교는 버스 터미널의 ______쪽에 있습니다.\n(c) ______은(는) 버스 터미널의 남서쪽에 있습니다.","(a) 남동; (b) 북서; (c) 매점",[],"버스 터미널을 기준으로 오른쪽 아래 우체국은 남동쪽, 왼쪽 위 학교는 북서쪽, 왼쪽 아래 매점은 남서쪽입니다. | 채점 기준: 빈칸당 1점.","fill","8방위 격자 지도에서 기준점에 대한 상대 위치 찾기",{"kind":"grid_map_8dir","northArrow":"up","grid":[["학교","상어관","극장"],["판다관","버스 터미널","화장실"],["매점","펭귄관","우체국"]]}],[2,"운동장 3×3 격자 지도입니다(위쪽이 북쪽: 윗줄 '매점, 화단, 온실' | 가운데 줄 '점 A, 점 B, 점 C' | 아랫줄 '입구, 점 D, 강당'). 하윤이는 '매점의 남동쪽'에 서 있고, 동시에 '온실의 남서쪽'에 서 있습니다. 하윤이가 서 있는 곳은 어느 점인가요? ______","점 B",[],"매점(왼쪽 위)의 남동쪽 대각선은 '점 B, 강당'을 지나고, 온실(오른쪽 위)의 남서쪽 대각선은 '점 B, 입구'를 지납니다. 두 선이 만나는 곳은 '점 B'입니다. | 채점 기준: 정답이면 득점.","fill","두 방위 조건의 교점 위치 찾기",{"kind":"grid_map_8dir","northArrow":"up","grid":[["매점","화단","온실"],["점 A","점 B","점 C"],["입구","점 D","강당"]]}],[2,"쇼핑몰 평면도를 잘 보시오(주의: 방위표의 북쪽 N 화살표가 '왼쪽 위 45°'를 가리킴! 3×3 격자: 윗줄 '보석점, 식당, 소품점' | 가운데 줄 '안내소, 중앙 홀, 옷가게' | 아랫줄 '서점, 화장실, 카페'):\n(a) 보석점은 중앙 홀의 ______쪽에 있습니다.\n(b) 식당은 중앙 홀의 ______쪽에 있습니다.\n(c) 옷가게는 중앙 홀의 ______쪽에 있습니다.","(a) 북; (b) 북동; (c) 남동",[],"방위표 N이 왼쪽 위를 가리키므로 왼쪽 위 = 북, 위 = 북동, 오른쪽 위 = 동, 오른쪽 = 남동, 오른쪽 아래 = 남, 아래 = 남서, 왼쪽 아래 = 서, 왼쪽 = 북서입니다. 따라서 보석점(왼쪽 위)은 북쪽, 식당(정면 위)은 북동쪽, 옷가게(정면 오른쪽)는 남동쪽입니다. | 채점 기준: 빈칸당 1점. 기울어진 방위표 대표 함정 문항.","fill","기울어진 방위표(N이 왼쪽 위 45° 방향) 8방위 재설정",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["보석점","식당","소품점"],["안내소","중앙 홀","옷가게"],["서점","화장실","카페"]]}],[2,"3×3 동네 지도입니다(위쪽이 북쪽: 윗줄 '우체국, 공원, 학교' | 가운데 줄 '서점, 광장, 시장' | 아랫줄 '병원, 역, 은행'):\n(a) 서점은 ______의 남서쪽에 있습니다.\n(b) 병원은 ______의 남쪽에 있습니다.","(a) 공원; (b) 서점(또는 우체국)",[],"(a) '서점이 X의 남서쪽'이라는 것은 X가 서점의 북동쪽에 있다는 뜻입니다. 서점(가운데 왼쪽)의 북동쪽은 공원(위쪽 가운데)입니다.\n(b) 병원(아래쪽 왼쪽)은 서점(가운데 왼쪽)과 우체국(위쪽 왼쪽)의 남쪽에 있습니다. | 채점 기준: 빈칸당 1점. (a)에서 반대로 서점의 남서쪽을 찾는 실수가 잦음.","fill","역방향 질문: 'A는 ___의 남서쪽에 있다'",null],[1,"45A번 버스는 버스 터미널(0, 2)에서 출발해 먼저 북동쪽의 공원(1, 1)으로 간 뒤, 동쪽으로 쇼핑몰(2, 1)에 갔다가, 마지막으로 북쪽의 수영장(2, 0)에 도착합니다. 이 버스가 왔던 길을 따라 수영장에서 버스 터미널로 '돌아올 때', 이동하는 방향은 차례대로 먼저 ______쪽, 다음으로 ______쪽, 마지막으로 ______쪽입니다.","남, 서, 남서",[],"돌아오는 길은 각 구간의 정반대 방향이 됩니다: 북 → 남, 동 → 서, 북동 → 남서. | 채점 기준: 모두 맞혀야 득점.","fill","버스 노선 여러 구간의 돌아오는 방향 서술",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"버스 터미널","pos":[0,2]},{"name":"공원","pos":[1,1]},{"name":"쇼핑몰","pos":[2,1]},{"name":"수영장","pos":[2,0]}]}],[3,"평면도에 방위표가 그려져 있지 않지만, 점 A는 점 B의 바로 위쪽에 있고 'A는 B의 남동쪽'이라고 알려 주었습니다. 점 C가 점 B의 바로 오른쪽에 있다면, C는 B의 ______쪽에 있습니다.","남서",[],"바로 위쪽이 남동쪽이라면, 시계 방향으로 90° 회전한 바로 오른쪽은 남동쪽에서 시계 방향으로 90° 돌린 방향인 남동 → 남 → 남서쪽입니다. 따라서 점 C는 점 B의 남서쪽에 있습니다. | 채점 기준: 정답이면 득점. 심화 공간 회전 추론 문항.","fill","방위표 없이 두 점의 방위로 세 번째 점의 방위 역추론하기",null]],"MATH-P4-18-BAR2":[[1,"'오늘 매점에서 팔린 간식 수량' 가로 막대그래프를 보시오(눈금 한 칸은 10개): 샌드위치 30, 소시지 20, 닭날개 60, 샤오마이 70, 어묵볼 100.\n(a) 팔린 닭날개 수량은 샌드위치의 ______배입니다.\n(b) 팔린 샤오마이 수량은 전체 간식의 ______(기약분수로 나타내시오)입니다.","(a) 2; (b) 1/4",[],"(a) 60 ÷ 30 = 2배입니다. (b) 전체 수량은 30 + 20 + 60 + 70 + 100 = 280개이므로 샤오마이는 70/280 = 1/4입니다. | 채점 기준: (b)를 기약분수로 약분하지 않고 70/280으로만 쓰면 감점.","fill","가로 막대그래프 읽기 + 분수 약분",{"kind":"bar_chart","orientation":"horizontal","title":"오늘 매점에서 팔린 간식 수량","unitPerGrid":10,"items":[{"label":"샌드위치","value":30},{"label":"소시지","value":20},{"label":"닭날개","value":60},{"label":"샤오마이","value":70},{"label":"어묵볼","value":100}]}],[1,"'전교생이 가장 좋아하는 과목' 막대그래프를 보시오(눈금 1칸은 50명): 국어 100명, 영어 50명, 수학 150명, 상식 150명, 컴퓨터 250명.\n(a) 투표에 참여한 전교생은 모두 ______명입니다.\n(b) 컴퓨터 과목을 좋아하는 학생 수는 영어 과목을 좋아하는 학생 수의 ______배입니다.","(a) 700; (b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700명입니다. (b) 250 ÷ 50 = 5배입니다. | 채점 기준: 빈칸당 1점.","fill","눈금 1칸이 50명인 큰 단위 막대그래프 통계",{"kind":"bar_chart","orientation":"vertical","title":"전교생이 가장 좋아하는 과목","unitPerGrid":50,"items":[{"label":"국어","value":100},{"label":"영어","value":50},{"label":"수학","value":150},{"label":"상식","value":150},{"label":"컴퓨터","value":250}]}],[2,"학교에서 방과 후 활동 신청 학생 수를 조사했습니다: 라틴댄스 118명, 관악부 104명, 탁구 135명, 축구 109명. 이 자료를 모두 '반올림하여 십의 자리까지' 나타낸 뒤 눈금 1칸이 10명인 막대그래프를 그린다면:\n(a) 탁구는 ______칸 그려야 하고, (b) 관악부는 ______칸 그려야 합니다.","(a) 14; (b) 10",[],"135를 반올림하여 십의 자리까지 나타내면 140(140 ÷ 10 = 14칸)이고, 104를 반올림하면 100(100 ÷ 10 = 10칸)입니다. | 채점 기준: 빈칸당 1점. 135의 일의 자리가 5이므로 반드시 올림해 140이 되어야 함.","fill","막대그래프 작성 전 자료를 반올림하여 십의 자리까지 나타내기",null],[2,"옷가게에서 종류별 상의 판매량을 '반올림하여 십의 자리까지' 나타낸 뒤 막대그래프로 그렸더니 여성 상의가 약 60벌 팔린 것으로 나타났습니다. 다음 중 여성 상의의 '실제' 판매량이 될 수 있는 것은 어느 것인가요?","64벌",["54벌","65벌","49벌"],"반올림하여 십의 자리까지 나타내었을 때 60이 되는 범위는 55부터 64까지입니다. 54 → 50, 65 → 70, 49 → 50이므로 64벌만 반올림했을 때 60이 됩니다. | 채점 기준: '64벌'을 고르면 득점.","mc","반올림 막대그래프 눈금(60벌)으로 가능한 실제 값 역추론하기",null],[1,"지난 1시간 동안 자판기 음료 판매량은 사과 주스 5팩, 오렌지 주스 6팩, 국화차 3팩, 포도 주스 4팩, 녹차 2팩입니다.\n(a) 지난 1시간 동안 팔린 '과일 주스'는 모두 ______팩입니다.\n(b) 팔린 과일 주스 수량은 전체 음료의 ______(기약분수로 나타내시오)입니다.","(a) 15; (b) 3/4",[],"(a) 과일 주스는 사과 주스, 오렌지 주스, 포도 주스이므로 5 + 6 + 4 = 15팩입니다(차 종류는 제외). (b) 전체는 20팩이므로 15/20 = 3/4입니다. | 채점 기준: 국화차나 녹차를 주스에 포함하면 오답. (b)를 약분하지 않으면 감점.","fill","조건별 분류 합산(차 종류 제외하고 과일 주스만 합산)",{"kind":"bar_chart","orientation":"vertical","title":"지난 1시간 동안 자판기 음료 판매량","unitPerGrid":1,"items":[{"label":"사과 주스","value":5},{"label":"오렌지 주스","value":6},{"label":"국화차","value":3},{"label":"포도 주스","value":4},{"label":"녹차","value":2}]}],[1,"'네 학생의 이번 달 저축 금액' 막대그래프를 보시오(눈금 1칸은 20달러): 민준 120달러, 서연 160달러, 도윤 90달러(4칸 반), 지우 140달러.\n(a) 민준이와 서연이가 저축한 금액은 모두 ______달러입니다.\n(b) 도윤이의 저축 금액은 지우보다 ______달러 적습니다.","(a) 280; (b) 50",[],"(a) 120 + 160 = 280달러, (b) 140 - 90 = 50달러입니다. | 채점 기준: 빈칸당 1점.","fill","눈금 1칸 20달러 + 반 칸 읽기(90달러)",{"kind":"bar_chart","orientation":"vertical","title":"네 학생의 이번 달 저축 금액","unitPerGrid":20,"items":[{"label":"민준","value":120},{"label":"서연","value":160},{"label":"도윤","value":90},{"label":"지우","value":140}]}],[3,"옷가게 막대그래프 자료에 이어서: 남성 상의의 실제 판매량은 68벌, 여성 상의의 실제 판매량은 54벌입니다. 종이 상자 하나에 옷을 최대 8벌까지 넣을 수 있다면, 남성 상의를 모두 상자에 담아 옮기는 데 필요한 종이 상자는 최소 ______개입니다.","9",[],"남성 상의만 담으므로 여성 상의 54벌은 불필요한 정보입니다. 68 ÷ 8 = 8(상자) … 4(벌)이고, 남은 4벌을 담기 위해 상자 1개가 더 필요하므로 최소 8 + 1 = 9개입니다. | 채점 기준: 여성 상의를 더하거나 올림을 잊고 8개라고 쓰면 0점.","fill","막대그래프 자료 + 올림을 이용한 상자 포장 계산",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "ko") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
