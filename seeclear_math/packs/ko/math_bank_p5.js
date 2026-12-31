(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ko']=r.LM_MATH_BANKS_BY_LANG['ko']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">밑변 ' + base + ' ' + u + '</text>' +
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
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">밑변 ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">밑변 ' + base + ' ' + u + '</text>' +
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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">윗변 ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">아랫변 ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">가로 ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">너비 ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">높이 ' + Hh + ' ' + u + '</text>' +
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
        [0, '북'], [45, '북동쪽'], [90, '동'], [135, '남동쪽'],
        [180, '남'], [225, '남서쪽'], [270, '서'], [315, '북서쪽']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || '사람 수') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', '삼백사십만 오천이백', '삼백사십오만 이백', '삼천사백오만 이백', '삼백사십만 영오천이백'],
        ['6 080 500', '육백팔만 오백', '육백팔십만 오백', '육천팔십만 오백', '육백팔만 오천'],
        ['8 500 040', '팔백오십만 사십', '팔백오만 사십', '팔백오십만 사백', '팔천오백만 사십']
      ]);
      return H.mkQ(1, '큰 수 "' + pack[0] + '"을(를) 읽기로 쓰세요:',
        pack[1], [pack[2], pack[3], pack[4]], '네 자리씩(만 단위, 일 단위) 나누어 읽습니다. 중간에 연속된 0은 "영"을 한 번만 읽고, 각 단위의 끝에 오는 0은 읽지 않습니다.', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['이천오십만 삼백', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['사천삼백만 칠십', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['칠천팔만 사천', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, '"' + pack[0] + '"을(를) 아라비아 숫자로 쓰세요:',
        pack[1], [pack[2], pack[3], pack[4]], '먼저 만 단위 네 자리를 쓰고, 일 단위 네 자리를 채워(빈자리는 0으로 채움) 쓰면 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, '"' + num + '"이라는 큰 수에서 숫자 "' + d + '"은(는) 어느 자리의 숫자입니까?',
        '백만의 자리', ['십만의 자리', '천만의 자리', '만의 자리'],
        '오른쪽에서부터 7번째 자리가 백만의 자리이므로 ' + d + ' 이(가) 나타내는 수는 ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, '"' + num + '"에서 숫자 "' + d + '"은(는) 얼마를 나타냅니까?',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' 은(는) 백만의 자리에 있으므로 ' + d + ' 000 000(' + d + ' 백만).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, '수 ' + num.toLocaleString('en-US') + ' 을(를) 반올림하여 【만의 자리】까지 나타내면:',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        '만의 자리까지 나타내려면 천의 자리 숫자 \'' + th + '\'(≥ 5이면 올림)을(를) 보고, 만의 자리에 1을 더한 뒤 나머지는 0으로 채워 ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, '수 ' + num.toLocaleString('en-US') + ' 을(를) 반올림하여 【십만의 자리】까지 나타내면:',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        '만의 자리 숫자 \'' + tm + '\'(< 5이면 버림)을(를) 보고, 십만의 자리는 그대로 두고 뒤의 다섯 자리는 0으로 채워 ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, '어느 해 홍콩의 총 방문객 수는 ' + num.toLocaleString('en-US') + ' 명입니다. 반올림하여 【백만의 자리】까지 나타내면 약 몇 명인가요?',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        '십만의 자리 숫자 ' + hm + ' ≥ 5이므로 백만의 자리로 1 올려 ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, '수 ' + (w * 10000).toLocaleString('en-US') + ' 을(를) \'만\' 단위의 수로 고쳐 쓰면:',
        w + ' 만', [(w * 10) + ' 만', H.fmt(w / 10, 1) + ' 만', (w * 100) + ' 만'],
        '끝의 0을 4개 지우면 \'만\' 단위가 됩니다: ' + w + ' 만.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, '1억은 몇 만과 같을까요? \'' + yi + ' 억\'을 아라비아 숫자로 쓸 때, ' + yi + ' 뒤에는 0이 모두 몇 개 있나요?',
        '10000만, 뒤에 0이 8개', ['1000만, 뒤에 0이 7개', '100만, 뒤에 0이 6개', '100000만, 뒤에 0이 9개'],
        '1억 = 100 000 000 = 10000만이며, 뒤에 0이 모두 8개 있습니다.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, '다음 네 큰 수를 작은 수부터 차례대로 나열하세요(모두 맞혀야 점수 인정): 989 999, 1 002 000, 1 020 000, 998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        '먼저 자릿수를 비교하고(여섯 자리 수 < 일곱 자리 수), 자릿수가 같으면 가장 높은 자리부터 차례대로 비교합니다.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, '도서관에서 책장 한 면을 크기가 비슷한 칸 ' + boxes + ' 개로 나누었습니다. 한 칸에 책이 약 ' + perBox + ' 권씩 꽂혀 있다면, 책장 전체에는 책이 약 몇 권 있을지 어림해 보세요.',
        '약 ' + est + ' 권', ['약 ' + (perBox + boxes) + ' 권', '약 ' + (est * 10) + ' 권', '약 ' + Math.round(est / 2) + ' 권'],
        '구간별 표본 어림하기: ' + perBox + ' × ' + boxes + ' = ' + est + ' 권입니다.', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, '숫자 카드 \'0, 2, 5, 7, 8, 9\'를 한 번씩만 사용하여 【가장 큰】 여섯 자리 수를 만드세요:',
        '987 520', ['987 502', '987 250', '897 520'],
        '큰 숫자부터 왼쪽의 높은 자리에 차례대로 놓으면 987 520입니다.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, '숫자 카드 \'0, 0, 3, 5, 7, 9\'를 한 번씩만 사용하여 【가장 작은】 여섯 자리 수를 만드세요:',
        '300 579', ['003 579', '305 079', '357 900'],
        '가장 높은 자리에는 0을 놓을 수 없습니다! 0이 아닌 가장 작은 숫자 3을 먼저 놓고, 그다음 높은 자리들에 0을 모두 붙여서 300 579를 만듭니다.',
        { mode: 'mc', trap: '가장 작은 큰 수의 맨 앞자리는 0이 될 수 없음' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, '수 ' + num.toLocaleString('en-US') + ' 을(를) 반올림하여 【만의 자리】까지 나타내세요:',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        '연쇄 받아올림 함정! 천의 자리가 6(올림)이므로 만의 자리 9→10, 십만의 자리 9→10으로 이어져 백만의 자리까지 올라가 ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: '반올림할 때 9를 만나 연쇄 받아올림' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, '어떤 자연수를 반올림하여 【만의 자리】까지 나타냈더니 ' + (k * 10000).toLocaleString('en-US') + ' 이(가) 되었습니다. 원래 수로 가능한 【가장 큰】 수는 얼마인가요?',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        '버림하여 ' + k + ' 만이 되려면 천의 자리 숫자는 최대 4까지만 가능하고 나머지 자리는 모두 9로 채워야 하므로, 가장 큰 수는 ' + maxOrig.toLocaleString('en-US') + ' (가장 작은 수는 ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: '어림수로 원래 가능한 가장 큰 수/가장 작은 수 거꾸로 구하기' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, '다음 큰 수 중 읽을 때 【\'영\'을 한 번도 읽지 않는】 것은 어느 것인가요?',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        '네 자리씩 끊어 읽어 보면: 5400만 3000(오천사백만 삼천, 모든 0이 만 단위 끝과 일 단위 끝에 있어서 \'영\'을 하나도 읽지 않습니다!).',
        { mode: 'mc', trap: '만 단위/일 단위 끝자리 0을 읽지 않는 규칙' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, '수 \'12,340,000\'에서 \'12\'는 얼마를 나타내나요?',
        '천이백만(1200만)', ['십이만', '일억 이천만', '천이백'],
        '영어식 쉼표는 세 자리마다 끊지만, 12,340,000은 여덟 자리 수이므로 네 자리씩 끊어 읽으면 \'1234만\'이 됩니다. 따라서 12는 1200만을 나타냅니다(쉼표만 보고 십이만으로 잘못 읽지 마세요!).',
        { mode: 'mc', trap: '세 자리 쉼표 표기 vs 네 자리 끊어 읽기 함정' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, '\'4 840 000\'에서 왼쪽의 \'4\'가 나타내는 값은 오른쪽의 \'4\'가 나타내는 값의 몇 배인가요?',
        '100배', ['10배', '1000배', '2배'],
        '왼쪽의 4는 백만의 자리(4 000 000)이고 오른쪽의 4는 만의 자리(40 000)이므로, 두 자리 차이인 100배입니다!',
        { mode: 'fill', trap: '같은 숫자의 자릿값에 따른 배수 관계' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, '어떤 자연수를 반올림하여 【만의 자리】까지 나타내면 약 ' + base.toLocaleString('en-US') + ' 입니다. 이 수로 가능한 가장 큰 값과 가장 작은 값의 차는 얼마인가요?',
        '9 999', ['10 000', '5 000', '9 000'],
        '가장 큰 수는 ' + (base + 4999).toLocaleString('en-US') + ' 이고, 가장 작은 수는 ' + (base - 5000).toLocaleString('en-US') + ' 이므로, 두 수의 차는 4999 + 5000 = 9 999입니다!',
        { mode: 'word', trap: '어림수에서 가능한 가장 큰 수와 가장 작은 수의 차 = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, '\'0, 2, 4, 6, 7, 9\' 카드를 한 번씩만 사용하여 700 000에 가장 가까운 여섯 자리 【홀수】를 만드세요:',
        '702 469', ['697 420', '702 496', '697 240'],
        '700 000에 가까운 두 수를 비교해 보면 702 469(차이 2 469) vs 697 420(짝수이므로 조건에 맞지 않음! 6으로 시작하는 가장 큰 홀수는 694 207로 차이 5 793)입니다. 따라서 700 000에 가장 가까운 홀수는 702 469입니다!',
        { mode: 'mc', trap: '가장 가까운 값과 홀수/짝수 조건 함께 고려하기' });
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
      return H.mkQ(1, '계산하세요: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ? (기약분수로 나타내세요)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        '공통분모: ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, '계산하세요: ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ? (기약분수로 나타내세요)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        '최소공배수(L.C.M.) = ' + den + ' 을(를) 이용하여 통분하면: ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, '계산하세요: ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ? (기약분수로 나타내세요)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        '분모를 통분하여 뺀 뒤 약분하여 기약분수로 나타내면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' 과(와) 5/6';
      return H.mkQ(1, '계산하세요: ' + w1 + ' 과(와) 1/2 + ' + w2 + ' 과(와) 1/3 = ?',
        ans, [(w1 + w2) + ' 과(와) 2/5', (w1 + w2 + 1) + ' 과(와) 1/6', (w1 + w2) + ' 과(와) 1/6'],
        '자연수끼리 더하면 ' + (w1 + w2) + ' 이고, 분수를 통분하면 3/6 + 2/6 = 5/6이므로 모두 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' 과(와) 5/12';
      return H.mkQ(1, '계산하세요: ' + w1 + ' 과(와) 3/4 + ' + w2 + ' 과(와) 2/3 = ? (기약분수로 나타내세요)',
        ans, [(w1 + w2) + ' 과(와) 5/12', (w1 + w2) + ' 과(와) 5/7', (w1 + w2 + 1) + ' 과(와) 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1과 5/12이므로, 자연수 (' + w1 + '+' + w2 + ')에 1을 받아올림하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' 과(와) 7/12';
      return H.mkQ(1, '계산하세요: ' + w1 + ' 과(와) 5/6 − ' + w2 + ' 과(와) 1/4 = ?',
        ans, [(w1 - w2) + ' 과(와) 4/2', (w1 - w2) + ' 과(와) 1/3', (w1 - w2 - 1) + ' 과(와) 7/12'],
        '분모를 12로 통분하면 10/12 − 3/12 = 7/12이고, 자연수 ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', 따라서 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1과 1/12', '3/9', '11/12', '1과 1/6']
      ]);
      return H.mkQ(1, '계산하세요: ' + pack[0] + ' = ? (기약분수로 나타내세요)', pack[1], [pack[2], pack[3], pack[4]],
        '먼저 세 분모의 최소공배수(L.C.M.)를 찾아 한꺼번에 통분해 더한 뒤, 약분하여 기약분수로 나타내면 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' 과(와) ' + H.frac(d - n, d);
      return H.mkQ(1, '계산하세요: ' + w + ' − ' + H.frac(n, d) + ' = ? (기약분수로 나타내세요)',
        ans, [w + ' 과(와) ' + H.frac(d - n, d), (w - 1) + ' 과(와) ' + H.frac(n, d), (w - 1) + ''],
        '수 ' + w + ' 에서 1을 빌려 ' + (w - 1) + ' 과(와) ' + d + '/' + d + ' (으)로 고친 뒤 빼면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, '\'1/' + pair[0] + ' + 1/' + pair[1] + '\'을(를) 계산할 때, 어느 【최소공분모】로 통분하는 것이 가장 편리한가요?',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' 와(과) ' + pair[1] + ' 의 최소공배수(L.C.M.)는 ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' 과(와) 11/12 m';
      return H.mkQ(1, nm + ' 빨간 리본 ' + w1 + ' 과(와) 1/4 m와 파란 리본 ' + w2 + ' 과(와) 2/3 m가 있습니다. 두 리본의 길이는 모두 몇 m인가요?',
        ans, [(w1 + w2) + ' 과(와) 3/7 m', (w1 + w2 + 1) + ' 과(와) 1/12 m', (w1 + w2) + ' 과(와) 5/12 m'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12이므로 모두 ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' 과(와) 7/20 L';
      return H.mkQ(1, '냉장고에 원래 우유가 ' + w + ' 과(와) 3/4 L 있었는데, ' + H.pick(H.NAMES) + ' 아침에 2/5 L를 마셨다면 남은 우유는 몇 L인가요?',
        ans, [w + ' 과(와) 1/1 L', (w - 1) + ' 과(와) 7/20 L', w + ' 과(와) 11/20 L'],
        '분모를 20으로 통분하면 15/20 − 8/20 = 7/20이므로 남은 양은 ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, '\'5/6\'은(는) \'3/4\'보다 얼마나 더 큰가요? (기약분수로 나타내세요)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' 과(와) 7/12';
      var wrong = (w1 - w2) + ' 과(와) 5/12';
      return H.mkQ(2, '계산하세요: ' + w1 + ' 과(와) 1/4 − ' + w2 + ' 과(와) 2/3 = ? (기약분수로 나타내세요)',
        ans, [wrong, (w1 - w2) + ' 과(와) 7/12', (w1 - w2 - 1) + ' 과(와) 5/12'],
        '받아내림 함정! 3/12에서 8/12를 뺄 수 없으므로 자연수에서 1을 빌려 15/12로 만든 뒤 빼야 합니다(15/12 − 8/12 = 7/12). 거꾸로 큰 수에서 작은 수를 빼면 안 됩니다. 오답 예: ' + wrong + '!',
        { mode: 'mc', trap: '분모가 다른 대분수의 받아내림' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, '계산하세요: 4 − (1과 1/2 + 3/4) = ? (기약분수로 나타내세요)',
        '1과 3/4', ['3과 1/4', '2와 1/4', '1과 1/4'],
        '먼저 괄호 안을 계산하면 1과 2/4 + 3/4 = 2와 1/4이고, 이어서 4 − 2와 1/4 = 1과 3/4입니다(괄호를 놓쳐서 4 − 1과 1/2 + 3/4 = 3과 1/4로 잘못 계산하지 마세요!).',
        { mode: 'fill', trap: '괄호 우선 계산과 뺄셈 뒤 덧셈 주의' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ' 의 책가방 무게는 2와 3/5 kg이고, ' + p[1] + ' 의 책가방보다 3/4 kg 【더 가볍습니다】. ' + p[1] + ' 의 책가방 무게는 몇 kg인가요?',
        '3과 7/20 kg', ['1과 17/20 kg', '2와 17/20 kg', '3과 3/20 kg'],
        '역방향 비교 함정! ' + p[0] + ' 쪽이 더 가벼우므로 ' + p[1] + ' 쪽이 더 무겁습니다. 따라서 덧셈을 해야 합니다: 2와 12/20 + 15/20 = 3과 7/20 kg(\'가볍다\'를 보고 바로 빼면 안 됩니다!).',
        { mode: 'word', trap: '역방향 비교: A가 B보다 X만큼 가벼울 때 B 구하기' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + '\' 2/5 + 1/3\'을(를) 계산할 때 분자는 분자끼리, 분모는 분모끼리 바로 더해서 \'3/8\'을 얻었습니다. 실제 정답은 \'3/8\'보다 클까요, 작을까요? 또 얼마나 더 크거나 작은가요?',
        '크며, 43/120만큼 더 큽니다', ['크기가 같습니다', '작으며, 1/15만큼 더 작습니다', '크며, 11/15만큼 더 큽니다'],
        '올바른 계산: 2/5 + 1/3 = 6/15 + 5/15 = 11/15이고, 11/15 − 3/8 = 88/120 − 45/120 = 43/120입니다! 분모끼리는 바로 더할 수 없습니다.',
        { mode: 'mc', trap: '분자와 분모를 따로 더하는 오류 바로잡기' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' 국어 복습에 1과 1/4시간, 수학 복습에 40분이 걸렸습니다. 모두 몇 【시간】 동안 복습했나요? (기약분수로 된 대분수로 나타내세요)',
        '1과 11/12시간', ['1과 41/60시간', '2와 1/12시간', '1과 3/4시간'],
        '먼저 40분을 시간으로 고치면 40/60 = 2/3시간입니다. 따라서 1과 1/4 + 2/3 = 1과 3/12 + 8/12 = 1과 11/12시간입니다.',
        { mode: 'word', trap: '분수로 나타낸 시간과 분 단위 함께 사용하기' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, '계산하세요: 5/12 + 1/4 = ? (분수 답은 반드시 기약분수로 나타내세요)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12이지만, 초등학교 4학년 이상 시험의 필수 규칙에 따라 반드시 기약분수로 약분하여 2/3로 써야 합니다(8/12로 쓰면 감점되거나 0점 처리됩니다).',
        { mode: 'mc', trap: '분수 계산 결과는 반드시 기약분수로 나타내기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, '길이가 5 m인 색 테이프에서 처음에 1과 5/6 m를 잘라 내고, 두 번째에는 처음보다 1/4 m 더 잘라 냈습니다. 남은 색 테이프는 몇 m인가요? (반드시 괄호를 사용하여 식을 세우세요)',
        '1과 1/12 m', ['2과 11/12 m', '1과 11/12 m', '3과 1/12 m'],
        '두 번째에 잘라 낸 길이: 1과 5/6 + 1/4 = 2과 1/12 m, 남은 길이 = 5 − (1과 5/6 + 2과 1/12) = 5 − 3과 11/12 = 1과 1/12 m입니다.',
        { mode: 'word', trap: '여러 단계의 비교와 괄호가 있는 식' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, '간편하게 계산하기: ' + w1 + ' 과 5/8 + ' + w2 + ' 과 4/9 + ' + w3 + ' 과 3/8 − 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' 과 1/8', String(ans + 1)],
        '덧셈의 교환법칙을 이용해 분모가 같은 분수끼리 묶으면: (' + w1 + ' 과 5/8 + ' + w3 + ' 과 3/8) + (' + w2 + ' 과 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: '분모가 같은 수끼리 모아 간편하게 계산하기' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, '계산하세요: ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        '자연수와 분모를 먼저 약분하면: ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', 여기에 분자를 곱하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, '계산하세요: ' + pack[0] + ' = ? (대각선으로 먼저 약분하고 기약분수로 나타내세요)',
        pack[1], [pack[2], pack[3], pack[4]],
        '분자와 분모를 대각선으로 먼저 약분한 뒤 곱하면, 기약분수 답은 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, '계산하세요: ' + w + ' 과(와) ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        '먼저 대분수를 가분수로 바꾸면 ' + (w * d + n) + '/' + d + ' 이고, ' + k + ' 와(과) 약분하면 ' + ans + ' (자연수 부분만 곱하면 안 됩니다!).', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2와 2/5 × 5/8', '1과 1/2', '2와 1/4', '3/4', '1과 1/4'],
        ['1과 3/7 × 7/15', '2/3', '1과 1/5', '1/3', '1과 2/3'],
        ['3과 1/3 × 3/5', '2', '3과 1/5', '1과 2/3', '3']
      ]);
      return H.mkQ(1, '계산하세요: ' + pack[0] + ' = ? (기약분수로 나타내세요)', pack[1], [pack[2], pack[3], pack[4]],
        '먼저 대분수를 가분수로 바꾼 뒤 대각선으로 약분하여 계산하면 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1과 1/2 × 1과 1/3', '2', '1과 1/6', '2와 1/6', '1과 2/3'],
        ['2와 1/4 × 1과 1/3', '3', '2와 1/12', '2와 1/3', '3과 1/4'],
        ['1과 3/5 × 1과 1/4', '2', '1과 3/20', '2와 3/20', '1과 4/5']
      ]);
      return H.mkQ(1, '계산하세요: ' + pack[0] + ' = ? (기약분수로 나타내세요)', pack[1], [pack[2], pack[3], pack[4]],
        '두 대분수를 모두 가분수로 바꾼 뒤 대각선으로 약분하여 곱해야 합니다(자연수끼리, 분수끼리 따로 곱하면 안 됩니다!). 따라서 답은 ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, '계산하세요: ' + pack[0] + ' = ? (기약분수로 나타내세요)', pack[1], [pack[2], pack[3], pack[4]],
        '세 분수의 곱셈은 같은 공약수를 한꺼번에 대각선으로 약분할 수 있으며, 계산 결과는 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, '학급 문고에 동화책이 모두 ' + tot + ' 권 있습니다. 그중 ' + H.frac(num, den) + ' 이(가) 국어 책이라면, 국어 책은 몇 권인가요?',
        ans + ' 권', [(tot - ans) + ' 권', (ans + 4) + ' 권', Math.round(tot / den) + ' 권'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' 권입니다.', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' 시간은 몇 분과 같을까요?',
        f[2] + ' 분', [(f[2] + 10) + ' 분', (60 - f[2]) + ' 분', (f[0] * 10) + ' 분'],
        '1시간 = 60분: ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' 분입니다.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3과 3/4 m²';
      return H.mkQ(1, '가로가 2와 1/2 m, 세로가 1과 1/2 m인 직사각형 캔버스의 넓이는 몇 m²인가요?',
        ans, ['2와 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3과 3/4 m²입니다(2 × 1과 1/2 × 1/2을 따로 계산해 2와 1/4로 잘못 구하지 마세요!).', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, '계산하지 않고, 다음 중 곱이 3/5보다 [작은] 식은 어느 것인가요?',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1과 1/3', '3/5 × 5/5'],
        '1보다 작은 진분수(4/7)를 곱하면 곱은 처음 수보다 작아지고, 1보다 큰 수를 곱하면 더 커집니다.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' 모두 ' + tot + ' 원의 용돈 중 전체의 3/8으로 학용품을 샀다면, 남은 돈은 얼마인가요?',
        ans + ' 원', [(tot - ans) + ' 원', (ans - 5) + ' 원', (tot / 8) + ' 원'],
        '남은 비율은 1 − 3/8 = 5/8이므로, 남은 돈은 ' + tot + ' × 5/8 = ' + ans + ' 원입니다.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, '쌀 한 봉지의 무게가 3/4 kg일 때, ' + H.pick(H.ADULTS) + ' 이번에 ' + bags + ' 봉지의 전체 무게는 몇 kg인가요?',
        H.mixedFrac(bags * 3, 4) + ' 킬로그램', [H.mixedFrac(bags, 4) + ' 킬로그램', (bags + 3) + ' 킬로그램', (ans + 1) + ' 킬로그램'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' kg "더 무겁습니다".', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' 과 3/4 kg';
      var wrong = H.mixedFrac(tot * 3, 4) + ' 킬로그램';
      return H.mkQ(2, '딸기 한 상자의 무게가 ' + tot + ' kg인데, 가족들이 [1/4 kg]을 먹었습니다(단위가 있음에 주의하세요!). 남은 딸기는 몇 kg인가요?',
        ans, [wrong, '1/4 kg', (tot - 1) + ' 과(와) 1/4 kg'],
        '단골 함정 문제입니다! \'1/4 kg\'처럼 단위가 있으면 실제 무게를 뜻하므로 뺄셈을 해야 합니다: ' + tot + ' − 1/4 = ' + ans + ' (만약 \'kg\' 단위가 없을 때만 곱셈으로 계산합니다: ' + wrong + '!)。',
        { mode: 'mc', trap: '분수 \'단위 있음(뺄셈)\' vs \'단위 없음(곱셈)\'' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + '\' 2와 1/2 × 2와 1/2\'을 계산할 때 \'2 × 2 + 1/2 × 1/2 = 4와 1/4\'로 잘못 계산했습니다. 바른 답은 잘못 계산한 답보다 얼마나 더 큰가요?',
        '2', ['0 (바르게 계산함)', '1과 3/4', '1'],
        '바른 계산: 5/2 × 5/2 = 25/4 = 6과 1/4이며, 4와 1/4보다 2만큼 더 큽니다(대분수의 곱셈은 반드시 먼저 가분수로 바꾸어야 합니다!).',
        { mode: 'mc', trap: '대분수의 곱셈에서 자연수와 분수를 따로 곱하면 안 됨' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' 전체가 ' + tot + ' 쪽인 만화책을 첫째 날에는 전체의 1/3을 읽고, 둘째 날에는 [남은 쪽수의] 1/4을 읽었습니다. 둘째 날에 읽은 것은 몇 쪽인가요?',
        day2 + ' 쪽', [(tot / 4) + ' 쪽', (tot / 3) + ' 쪽', (tot / 2) + ' 쪽'],
        '첫째 날에 읽고 남은 쪽수는 ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' 쪽이고, 둘째 날에 읽은 쪽수는 ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' 쪽입니다(전체 쪽수에 바로 곱하면 안 됩니다: ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: '분수 \'남은 것의 몇 분의 몇\'' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4와 1/2 kg'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, '통조림 1개의 무게가 3/8 kg일 때, 같은 통조림 [한 다스]를 사면 전체 무게는 몇 kg인가요?',
        ans, ['2와 1/4 kg', '3과 3/8 kg', '9 kg'],
        '숨겨진 수량 \'한 다스 = 12개\': 3/8 × 12 = 9/2 = 4와 1/2 kg입니다.',
        { mode: 'fill', trap: '숨겨진 수량: 한 다스 = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, '계산하세요: (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        '곱셈의 분배법칙을 이용해 각각 약분하면: 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23입니다.',
        { mode: 'fill', trap: '분수 곱셈의 분배법칙' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, '계산하세요: 5/6 − 1/6 × 3 = ? (기약분수로 나타내세요)',
        '1/3', ['2', '2/3', '1/2'],
        '곱셈과 나눗셈을 먼저 계산해야 하는 함정 문제입니다! 먼저 1/6 × 3 = 1/2을 계산한 뒤, 5/6 − 3/6 = 2/6 = 1/3을 구합니다(먼저 뺄셈을 하여 4/6 × 3 = 2로 잘못 계산하지 마세요!).',
        { mode: 'mc', trap: '왼쪽부터 차례대로 잘못 계산하지 않고 곱셈 먼저 하기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, '물통에 원래 물이 ' + tot + ' L 들어 있었습니다. 오전에 전체의 1/4을 쓰고, 오후에 [남은 물의] 1/3을 썼다면 마지막에 남은 물은 몇 L인가요? (반드시 괄호를 사용하여 식을 세우세요)',
        left + ' L', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' L', (tot / 4) + ' L', (tot * 3 / 4) + ' L'],
        '가로셈 식: ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' L입니다.',
        { mode: 'word', trap: '남은 양의 분수를 연속으로 곱하는 문제' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, '간편하게 계산하기: ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        '공통인수 묶어 내기: ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: '공통인수를 묶어 분수 간편하게 계산하기' });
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
      return H.mkQ(1, '계산하세요: ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        '분수로 나누는 것은 그 수의 역수를 곱하는 것과 같습니다: ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, '계산하세요: ' + n + '/' + d + ' ÷ ' + k + ' = ? (기약분수로 나타내세요)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        '나누기 ' + k + ' (은)는 곱하기 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, '계산하세요: ' + pack[0] + ' = ? (기약분수로 나타내세요)', pack[1], [pack[2], pack[3], pack[4]],
        '나누어지는 수는 그대로 두고, \'÷\'를 \'×\'로 바꾼 뒤 나누는 수의 분자와 분모를 뒤집어 약분하면 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2와 2/5 ÷ 4', '3/5', '2와 1/10', '9와 3/5', '2/5'],
        ['3과 1/3 ÷ 5', '2/3', '16과 2/3', '3/5', '1과 2/3'],
        ['4와 1/2 ÷ 3', '1과 1/2', '13과 1/2', '1과 1/6', '2와 1/2']
      ]);
      return H.mkQ(1, '계산하세요: ' + pack[0] + ' = ? (기약분수로 나타내세요)', pack[1], [pack[2], pack[3], pack[4]],
        '먼저 대분수를 가분수로 바꾼 뒤, 자연수의 역수를 곱하여 약분하면 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2와 1/4 ÷ 1과 1/2', '1과 1/2', '2와 1/2', '3과 3/8', '2/3'],
        ['3과 1/3 ÷ 1과 2/3', '2', '3', '1/2', '5와 5/9'],
        ['2와 2/5 ÷ 1과 1/5', '2', '2와 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, '계산하세요: ' + pack[0] + ' = ? (기약분수로 나타내세요)', pack[1], [pack[2], pack[3], pack[4]],
        '두 대분수를 모두 가분수로 바꾼 뒤, 역수의 곱셈으로 고쳐 약분하면 ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2와 1/3', '3/7'], ['1과 2/5', '5/7'], ['1과 3/4', '4/7']]);
      return H.mkQ(1, '대분수 \'' + pair[0] + '\'의 역수는 무엇인가요?',
        pair[1], ['2와 3/1', '7/3', '1/2'],
        '먼저 대분수를 가분수로 바꾼 뒤, 분자와 분모를 서로 바꾸면 역수는 ' + pair[1] + ' (두 수를 곱하면 항상 1이 됩니다).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, '쌀가게에 쌀이 ' + tot + ' kg 있습니다. 한 봉지에 ' + cap[0] + '/' + cap[1] + ' kg씩 나누어 담으면 모두 몇 봉지가 되나요?',
        bags + ' 봉지', [(bags + 2) + ' 봉지', (bags - 1) + ' 봉지', Math.round(bags / 2) + ' 봉지'],
        '봉지 수 = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' 봉지입니다.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, '계산하세요: 3/4 × 2/5 ÷ 3/10 = ? (기약분수로 나타내세요)',
        '1', ['9/100', '2', '1/2'],
        '모두 곱셈으로 바꾸면: 3/4 × 2/5 × 10/3 = 1입니다.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, '계산하세요: 1/2 + 3/4 ÷ 3/2 = ? (기약분수로 나타내세요)',
        '1', ['5/6', '1과 1/4', '3/4'],
        '먼저 나눗셈 3/4 × 2/3 = 1/2을 계산한 뒤, 1/2 + 1/2 = 1을 구합니다.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, '계산하세요: (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        '먼저 괄호 안의 4/6 + 1/6 = 5/6을 계산한 뒤, 5/6으로 나누면 1입니다.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, '넓이가 3과 3/4 m²이고 가로가 2와 1/2 m인 직사각형 화단의 세로는 몇 m인가요?',
        '1과 1/2 m', ['1과 1/4 m', '9와 3/8 m', '2 m'],
        '세로 = 넓이 ÷ 가로 = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1과 1/2 m입니다.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, '다음 중 계산 결과가 4/5보다 [큰] 식은 어느 것인가요?',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1과 1/4'],
        '1보다 작은 진분수(2/3)로 나누는 것은 1보다 큰 역수(3/2)를 곱하는 것과 같으므로, 몫은 반드시 처음 수보다 커집니다!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' 주스 2 L를 한 병에 3/5 L씩 가득 채울 때, 최대 몇 병까지 채울 수 있고 남는 주스는 몇 L인가요?',
        '3병, 남는 양 1/5 L', ['3병, 남는 양 1/3 L', '4병, 남는 양 0 L', '3병, 남는 양 2/5 L'],
        '최고의 함정 문제입니다! 2 ÷ 3/5 = 3과 1/3병에서 \'1/3\'은 1/3 L가 아니라 1/3병을 뜻합니다! 실제로 남는 양은 2 − 3 × 3/5 = 1/5 L(또는 1/3 × 3/5 = 1/5 L)입니다!',
        { mode: 'mc', trap: '분수의 나눗셈 나머지 함정 (1/3병 ≠ 1/3 L)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, '계산하세요: 3/4 ÷ 1/2 ÷ 3/2 = ? (기약분수로 나타내세요)',
        '1', ['2와 1/4', '9/16', '1/2'],
        '왼쪽에서 오른쪽으로 차례대로 두 나누는 수를 모두 역수로 바꾸어 곱합니다: 3/4 × 2/1 × 2/3 = 1(나눗셈은 결합법칙이 성립하지 않으므로 1/2 ÷ 3/2을 먼저 계산하면 안 됩니다!).',
        { mode: 'mc', trap: '분수의 연이은 나눗셈에서 뒤의 두 항을 먼저 묶어 계산하면 안 됨' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' 동화책 전체의 3/5을 읽었더니, 딱 ' + part + ' 쪽을 읽었습니다. 이 동화책은 모두 몇 쪽인가요?',
        tot + ' 쪽', [H.fmt(H.rd(part * 3 / 5, 1)) + ' 쪽', (tot - part) + ' 쪽', (part + 20) + ' 쪽'],
        '거꾸로 전체를 구할 때는 나눗셈을 사용합니다: ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' 쪽입니다 (3/5을 바로 곱하지 마세요!).',
        { mode: 'fill', trap: '부분의 분수를 보고 전체 구하기' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, '‘역수’에 대한 설명으로 【옳지 않은】 것은 어느 것인가요?',
        '0의 역수는 0이다',
        ['1의 역수는 1이다', '진분수의 역수는 항상 1보다 크다', '서로 역수인 두 수를 곱하면 곱은 항상 1이다'],
        '어떤 수에 0을 곱해도 1이 되지 않으므로(또한 분모는 0이 될 수 없으므로) 0은 역수가 없습니다!',
        { mode: 'mc', trap: '0은 역수가 없다는 개념' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' 3 km를 걷는 데 3/4시간이 걸렸습니다. 【1 km를 걷는 데】 평균 몇 시간이 걸리나요?',
        '1/4시간', ['4시간', '2와 1/4시간', '3/4시간'],
        '문제에서 구하는 단위가 ‘시간’인지 잘 확인하세요! 시간을 구할 때는 ‘시간’을 나누어지는 수에 놓습니다: 3/4 ÷ 3 = 1/4시간 (3 ÷ 3/4 = 4는 1시간에 4 km를 걷는다는 뜻입니다!).',
        { mode: 'mc', trap: '분수 단위량 구하기: 나누어지는 수와 나누는 수 구별하기' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, '‘2/3 ÷ 4/5’를 계산할 때, 바르게 고친 식은 어느 것인가요?',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        '분수의 나눗셈 요령: ‘앞의 수는 그대로, ÷는 ×로, 뒤의 수는 분자와 분모를 바꾸기’. 나누는 수인 4/5만 5/4로 바꿉니다.',
        { mode: 'mc', trap: '나누어지는 수의 분자와 분모를 바꾸지 마세요' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, '공사팀이 자전거 도로를 만들고 있습니다. 전체 길이의 3/8을 완성했고, 아직 ' + left + ' km가 남아 있습니다. 이 자전거 도로의 전체 길이는 몇 km인가요? (괄호를 사용하여 식을 세우세요)',
        tot + ' km', [H.fmt(H.rd(left * 8 / 3, 1)) + ' km', (left + 15) + ' km', (tot - left) + ' km'],
        '남은 ' + left + ' km는 전체 길이의 (1 − 3/8) = 5/8에 해당하므로 전체 길이 = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' km입니다.',
        { mode: 'word', trap: '남은 양을 이용해 전체 길이 구하기' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, '계산하세요: (3과 1/2 − 1과 3/4) ÷ 7/8 + 1/2 = ? (기약분수로 나타내세요)',
        '2와 1/2', ['2', '1과 1/2', '3과 1/2'],
        '괄호 안: 3과 2/4 − 1과 3/4 = 1과 3/4 = 7/4; 다음 나눗셈: 7/4 × 8/7 = 2; 마지막으로 1/2을 더하면 2와 1/2입니다.',
        { mode: 'word', trap: '대분수의 받아내림 + 분수의 나눗셈 + 덧셈 3단계 혼합 계산' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, '소수 ‘4.18 ' + d + '"에서 숫자 "' + d + '"은(는) 어느 자리의 숫자입니까?',
        '소수 셋째 자리', ['소수 둘째 자리', '소수 첫째 자리', '소수 넷째 자리'],
        '소수점 아래 첫째 자리는 소수 첫째 자리, 둘째 자리는 소수 둘째 자리, 셋째 자리는 소수 셋째 자리입니다.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, '‘7.05 ' + d + '"에서 숫자 "' + d + '"은(는) 얼마를 나타냅니까?',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' 은(는) 소수 셋째 자리에 있으며, ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, '소수 ‘12.045’를 바르게 읽은 것은 어느 것인가요?',
        '십이 점 영사오', ['십이 점 영사십오', '십이 점 사오', '일이 점 영사오'],
        '자연수 부분은 보통 수처럼 ‘십이’로 읽고, 소수점 아래 부분은 숫자를 하나씩 ‘영사오’로 읽어야 하며 ‘사십오’라고 읽지 않습니다.', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, '분수 ' + n + '/8을 소수로 나타내세요:', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (꼭 외우기: 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, '대분수 ' + w + ' 과(와) ' + pair[0] + '/' + pair[1] + ' 을(를) 소수로 나타내세요:',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        '자연수 부분은 그대로 두고 분수 부분만 소수로 바꾸어 합치면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, '소수 ' + pair[0] + ' 을(를) 기약분수로 나타내세요:', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100이며, 약분하여 기약분수로 나타내면 ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, '소수 ' + pair[0] + ' 을(를) 기약분수로 나타내세요:', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        '분자와 분모를 최대공약수로 나누어 약분하면 ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, '소수 ' + (w + pair[0]) + ' 을(를) 기약분수인 대분수로 나타내세요:',
        w + ' 과(와) ' + pair[1], [w + ' 과(와) 1/2', (w + 1) + ' 과(와) ' + pair[1], pair[1]],
        '자연수 부분은 ' + w + ', 소수 부분 ' + pair[0] + ' 을(를) 바꾸면 ' + pair[1] + ' 이므로 합쳐 쓰면 ' + w + ' 과(와) ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, '계산하세요: 4.325 + 1.875 = ? (소수점 아래 끝의 0은 생략하세요)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200이므로 소수점 아래 끝의 0을 생략하여 6.2로 씁니다.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, '수 ' + ml + ' mL를 L로 바꾸어 소수로 나타내세요:',
        ans + ' L', [H.fmt(ml / 100, 2) + ' L', H.fmt(ml / 10, 1) + ' L', ml + ' L'],
        '1 L = 1000 mL: ' + ml + ' ÷ 1000 = ' + ans + ' L입니다.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, '사과 한 봉지의 무게는 ' + g + ' g입니다. 몇 kg인가요? (소수로 나타내세요)',
        ans + ' 킬로그램', [H.fmt(g / 100, 2) + ' 킬로그램', (g * 1000) + ' 킬로그램', H.fmt(g / 10, 1) + ' 킬로그램'],
        g + ' ÷ 1000 = ' + ans + ' kg "더 무겁습니다".', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, '분수 ' + pair[0] + ' 을(를) 소수로 나타내세요 (반올림하여 소수 둘째 자리까지 구하세요):',
        pair[1], [pair[2], pair[3], pair[4]], '소수 셋째 자리까지 나눈 뒤 반올림하면 ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, '다음 네 소수를 큰 수부터 차례대로 쓰세요 (모두 맞아야 정답입니다): 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        '소수 셋째 자리까지 자릿수를 맞추어 비교하면 0.405 > 0.400 > 0.399 > 0.049입니다 (자릿수가 많다고 더 큰 수가 아닙니다!).',
        { mode: 'mc', trap: '소수 자릿수가 많다고 수가 큰 것은 아님' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, '‘3/8, 0.38, 2/5, 0.308’을 작은 수부터 차례대로 쓰세요 (모두 맞아야 정답입니다):',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        '모두 소수 셋째 자리까지 통일하면 0.308 < 0.375(3/8) < 0.380 < 0.400(2/5)입니다.',
        { mode: 'mc', trap: '분수와 소수 셋째 자리 수 크기 비교' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, '소수 ‘3.996’을 반올림하여 【소수 둘째 자리】까지 나타낼 때, 바르게 쓴 것은 무엇인가요?',
        '4.00', ['4', '3.99', '3.90'],
        '소수 셋째 자리의 6을 반올림하면 연달아 받아올림이 일어나 4.00이 됩니다. 소수 둘째 자리까지 나타낼 때는 끝의 0 두 개가 정확도를 뜻하므로 반드시 4.00으로 써야 합니다!',
        { mode: 'mc', trap: '반올림할 때 끝자리 0을 지우지 않기' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, '계산하세요: 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        '10을 소수 셋째 자리까지 맞추어 10.000으로 쓴 뒤 연속해서 받아내림하여 빼면 10.000 − 2.045 = 7.955입니다.',
        { mode: 'fill', trap: '자연수에서 소수 셋째 자리 수 빼기 (0 채우고 받아내림)' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, '"' + kg + ' kg ' + g + ' g’을 소수로 kg 단위로 나타내세요:',
        ans + ' 킬로그램', [kg + '.' + g + ' 킬로그램', (kg * 1000 + g) + ' 킬로그램', kg + '.00' + g + ' 킬로그램'],
        g + ' g = ' + g + '/1000 kg = 0.0 ' + g + ' kg이므로 합치면 ' + ans + ' kg입니다 (소수 첫째 자리의 0을 빼먹고 ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: '복합 단위를 소수로 바꿀 때 소수 첫째 자리 0 누락 주의' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, '소수 "' + d + '’ 안에는 0.001(1/1000)이 모두 몇 개 있나요?',
        cnt + ' 개', [Math.round(d * 100) + ' 개', Math.round(d * 10) + ' 개', '5개'],
        d + ' ÷ 0.001 = ' + cnt + ' 개입니다 (소수 셋째 자리 숫자만 보고 0이나 5라고 답하지 마세요!).',
        { mode: 'fill', trap: '0.001이 모두 몇 개인지 구하기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, '다음 중 ‘3/8’과 ‘2/5’ 사이에 있는 수는 어느 것인가요?',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375, 2/5 = 0.400이므로 0.375와 0.400 사이에 있는 수는 0.385뿐입니다.',
        { mode: 'mc', trap: '분수를 소수로 바꾸어 사이의 수 찾기' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, '어떤 소수 셋째 자리 수를 반올림하여 소수 둘째 자리까지 나타냈더니 2.50이 되었습니다. 이 수가 될 수 있는 가장 큰 수와 가장 작은 수의 차는 얼마인가요?',
        '0.009', ['0.01', '0.005', '0.004'],
        '가장 큰 수는 2.504, 가장 작은 수는 2.495이므로 차는 2.504 − 2.495 = 0.009입니다.',
        { mode: 'word', trap: '반올림한 수의 최댓값과 최솟값의 차' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, '계산하세요: ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        '10을 곱하면 소수점이 오른쪽으로 1칸 이동하여 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, '계산하세요: ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        '100을 곱하면 소수점이 오른쪽으로 2칸 이동하여(자리가 부족하면 0을 채움) ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, '계산하세요: ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        '1000을 곱하면 소수점이 오른쪽으로 3칸 이동하여(자리가 부족하면 0을 채움) ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, '계산하세요: ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        '10으로 나누면 소수점이 왼쪽으로 1칸 이동하여 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, '계산하세요: ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        '100으로 나누면 소수점이 왼쪽으로 2칸 이동하여(앞자리가 부족하면 0을 채움) ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, '계산하세요: ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        '1000으로 나누면 소수점이 왼쪽으로 3칸 이동하여 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' m = 몇 cm인가요?', ans + ' 센티미터',
        [H.fmt(m * 10, 2) + ' 센티미터', H.fmt(m * 1000, 1) + ' 센티미터', H.fmt(m / 100, 4) + ' 센티미터'],
        '1 m = 100 cm이므로 큰 단위를 작은 단위로 바꿀 때는 100을 곱합니다: ' + m + ' × 100 = ' + ans + ' 센티미터입니다.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' cm = 몇 m인가요?', ans + ' m',
        [H.fmt(cm / 10, 1) + ' m', H.fmt(cm / 1000, 3) + ' m', (cm * 100) + ' m'],
        '작은 단위를 큰 단위로 바꿀 때는 100으로 나눕니다: ' + cm + ' ÷ 100 = ' + ans + ' m입니다.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, '등산로 한 구간의 길이는 ' + km + ' km입니다. 몇 m인가요?', ans + ' m',
        [H.fmt(km * 100, 1) + ' m', H.fmt(km * 10, 2) + ' m', H.fmt(km / 1000, 5) + ' m'],
        '1 km = 1000 m: ' + km + ' × 1000 = ' + ans + ' m입니다.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, '똑같은 복사 용지 100장을 겹쳤더니 전체 두께가 ' + thick + ' cm가 되었습니다. 복사 용지 1장의 두께는 평균 몇 cm인가요?',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, '□ 안에 알맞은 수를 구하세요: 0.72 × □ = 720',
        '1000', ['100', '10', '10000'],
        '0.72의 소수점이 오른쪽으로 3칸 이동해야 720이 되므로 1000을 곱해야 합니다.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, '파일 1개의 가격은 ' + H.money(p) + ' 입니다. 학교에서 100개를 주문하면 모두 얼마를 내야 하나요?',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, '계산하세요: ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        '함정 주의: 0.01(즉 1/100)을 곱하면 값이 작아지므로 소수점이 【왼쪽】으로 2칸 이동하여 ' + ans + ' 이(가) 됩니다 (곱셈 기호만 보고 오른쪽으로 옮기지 마세요!).',
        { mode: 'mc', trap: '0.01 곱하기: 소수점 왼쪽 2칸 이동' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, '계산하세요: ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        '함정 주의: 0.01로 나누는 것은 100을 곱하는 것과 같으므로 소수점이 【오른쪽】으로 2칸 이동하여 ' + ans + '!',
        { mode: 'mc', trap: '0.01 나누기: 소수점 오른쪽 2칸 이동' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, '수 ' + a + ' 에 먼저 100을 곱하고, 다시 1000으로 나누면 마지막에 나오는 수는 얼마인가요?',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '오른쪽으로 2칸, 다시 왼쪽으로 3칸 이동 = 결국 왼쪽으로 1칸 이동하여 ' + ans + '。',
        { mode: 'fill', trap: '연속 소수점 이동의 최종 위치' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, '수 ' + m + ' m를 【밀리미터(mm)】로 바꾸세요:', ans + ' mm',
        [H.fmt(m * 100, 1) + ' mm', H.fmt(m * 10, 2) + ' mm', H.fmt(m / 1000, 5) + ' mm'],
        '1 m = 100 cm = 1000 mm입니다! ' + m + ' × 1000 = ' + ans + ' mm입니다 (100만 곱하지 마세요!).',
        { mode: 'fill', trap: 'm를 바로 mm로 바꿀 때는 1000 곱하기' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, '넓이 ' + m2 + ' 제곱미터(m²)를 제곱센티미터(cm²)로 바꾸세요:',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        '넓이 단위의 변환은 100 × 100 = 10000입니다! ' + m2 + ' × 10000 = ' + ans + ' cm²입니다 (100을 곱하지 않도록 주의하세요!).',
        { mode: 'mc', trap: '1 m² = 10000 cm² (100이 아님)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, '계산하세요: ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        '분자와 분모에 2를 곱하면: (' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: '500으로 나누기를 1000으로 나누기로 바꾸어 소수점 이동하기' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, '어떤 소수의 소수점을 오른쪽으로 한 칸 옮겼더니 새로 생긴 수가 원래 수보다 커진 값은 ' + H.fmt(diff) + ' 입니다. 원래의 수는 얼마인가요?',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        '소수점을 오른쪽으로 1칸 옮기면 원래 수의 10배가 되므로 원래 수보다 (10 − 1) = 9배 더 큽니다! 원래 수 = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: '소수점 오른쪽 1칸 이동 차배 문제 (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, '어떤 수의 소수점을 왼쪽으로 한 칸 옮겼더니 새로 생긴 수와 원래 수의 합은 ' + H.fmt(sum) + ' 입니다. 원래의 수는 얼마인가요?',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        '새로 생긴 수를 1로 보면 원래 수는 10이므로 합은 11입니다! 새로 생긴 수 = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', 원래 수 = ' + orig + '。',
        { mode: 'word', trap: '소수점 왼쪽 1칸 이동 합배 문제 (÷ 11)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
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
      return H.mkQ(1, '계산하세요: ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        '먼저 자연수 곱셈 ' + a + ' × ' + k + ' = ' + (a * k) + ' 을(를) 계산하면 곱이 소수 한 자리 수이므로 ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, '계산하세요: ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        '먼저 ' + a + ' × ' + k + ' = ' + (a * k) + ' 이(가) 되고, 오른쪽에서부터 소수 두 자리 앞에 점을 찍으면 ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, '계산하세요: ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        '곱하는 두 수에 각각 소수 한 자리씩 있으므로 곱의 소수 자리는 1 + 1 = 2자리입니다: ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, '정확한 값을 계산하지 않고 ‘' + a + ' × ' + b + '’의 곱은 소수 몇 자리 수인지 고르세요.',
        '소수 세 자리 수', ['소수 두 자리 수', '소수 네 자리 수', '소수 한 자리 수'],
        a + ' 은(는) 소수점 아래 2자리이고, ' + b + ' 은(는) 소수점 아래 1자리이며 끝자리 숫자의 곱이 0이 아니므로 곱은 소수점 아래 2 + 1 = 3자리가 됩니다.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, '식 ' + a + ' × ' + b + ' = ' + prod + ', 세로셈을 쓰지 말고 바로 ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' 의 답을 구하세요:',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        '두 수의 소수점 아래 자리수는 모두 1 + 2 = 3자리이므로 ' + prod + ' 의 소수점을 왼쪽으로 3칸 옮기면 ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' 이번에 ' + qty + ' 벌의 ' + item + ', 한 벌 가격은 ' + price.toFixed(1) + ' 달러입니다. 모두 몇 달러를 내야 하나요?',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, '계산하세요: 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ', 곱은 소수점 아래 1 + 2 = 3자리여야 하므로 자리수가 모자라면 앞에 0을 채워 ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, '직사각형 도화지의 가로가 ' + L + ' cm, 세로가 ' + W + ' cm일 때, 넓이는 몇 cm²인가요?',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        '직사각형의 넓이 = 가로 × 세로 = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, '계산하지 않고 다음 식 중 곱이 다음 수보다 작은 것을 찾으세요: " ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        '양수에 1보다 작은 소수(' + b + ')를 곱하면 곱은 원래 수보다 작아집니다.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, '다음을 계산하세요: ' + a + ' × ' + b + ', 답을 반올림하여 "소수 첫째 자리"까지 나타내세요:',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        '정확한 곱은 ' + exact + ' 이고, 소수 둘째 자리를 보고 반올림하여 소수 첫째 자리까지 나타내면 ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, '다음 중 ‘' + a + ' × ' + b + '’을(를) 어림하여 계산한 결과에 가장 가까운 수는 무엇인가요?',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        '수 ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ', 어림한 곱은 약 ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, '곱셈의 교환법칙을 이용해 간단히 계산하세요: ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        '먼저 자연수로 묶은 뒤(0.25 × 4 = 1 또는 0.125 × 8 = 1) ' + mid + ' 을(를) 곱하면 바로 ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '소수 한 자리 수'],
        [2.5, 0.4, '1', '소수 0자리(자연수)'],
        [0.16, 0.25, '0.04', '소수 두 자리 수']
      ]);
      return H.mkQ(2, '"' + pack[0] + ' × ' + pack[1] + '"을(를) 계산하고 끝자리의 불필요한 0을 지웠을 때, 가장 간단한 답은 무엇인가요?',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' 의 끝자리에 0이 생기므로 불필요한 끝자리 0을 지우면 ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: '끝자리 0 생략 소수 자리수' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' 이번에 ' + q + ' 봉지 ' + s + ', 한 봉지에 ' + p.toFixed(1) + ' 원입니다. 50원짜리 지폐 한 장을 냈을 때 거스름돈으로 얼마를 받아야 하나요?',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        '전체 가격 = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' 원이고, 거스름돈 = 50 − ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' 원입니다(총 금액을 바로 답하지 않도록 주의하세요).',
        { mode: 'fill', trap: '거스름돈 계산 시 총 금액 빼기 누락' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['에그타르트', '빵', '주스', '사과']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? '한 다스' : '반 다스';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' 이(가) 가게에서 "' + lbl + '"' + snack + ', 한 개 가격은 ' + unitP.toFixed(1) + ' 달러입니다. 모두 몇 달러를 내야 하나요?',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' 즉 ' + cnt + ' 개이므로 내야 할 금액은 ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' 원입니다.',
        { mode: 'fill', trap: '숨은 수량(한 다스/반 다스)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, '리본 한 줄의 길이가 ' + lenM + ' m이고 리본 매듭 1개를 만드는 데 한 줄이 필요합니다. 리본 매듭 ' + n + ' 개를 만드는 데 필요한 리본은 모두 몇 "cm"인가요?',
        cmAns + ' 센티미터', [H.fmt(H.rd(lenM * n, 2), 2) + ' 센티미터', (cmAns / 10) + ' 센티미터', (cmAns * 10) + ' 센티미터'],
        '먼저 전체 길이를 구하면: ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' m = ' + cmAns + ' cm입니다(문제가 cm를 묻고 있음에 주의하세요!).',
        { mode: 'fill', trap: 'm와 cm 단위 변환' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, '간편하게 계산하기: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        '공통인수 ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: '곱셈의 분배법칙으로 간단히 계산하기' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, '과일 가게에서 사과 1 kg은 ' + pApple.toFixed(1) + ' 원이고, 옆 간식 가게에서 초콜릿 한 상자는 ' + pChoc.toFixed(1) + ' 원입니다. ' + name + ' 사과만 ' + kg + ' kg을 샀다면 얼마를 내야 하나요?',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        '초콜릿 가격은 필요 없는 정보이므로, 사과 총 금액 = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' 원입니다.',
        { mode: 'fill', trap: '불필요한 정보의 방해' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(서술형 문제) ' + name + ' 이(가) 서점에서 ' + n1 + ' 권의 동화책(한 권에 ' + p1.toFixed(1) + ' 원)과 ' + n2 + ' 권의 공책(한 권에 ' + p2.toFixed(1) + ' 원)을 샀습니다. 100원을 냈을 때 거스름돈은 얼마인가요?(반드시 괄호를 사용하여 식을 세우세요)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        '식: 100 − (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' 원입니다.',
        { mode: 'word', trap: '소수 곱셈 혼합 계산과 괄호를 이용한 거스름돈 구하기' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(서술형 문제) 택시 기본 요금은 처음 2 km까지 29원이고, 그 이후 0.2 km마다(0.2 km 미만도 0.2 km로 계산) 1.9원이 추가됩니다. 김 선생님이 딱 ' + totalKm + ' km를 탔다면 내야 할 택시 요금은 모두 얼마인가요?',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        '초과한 거리 = ' + totalKm + ' − 2 = ' + extraKm + ' km이므로 모두 ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' 개의 추가 요금 구간이 있습니다. 택시 요금 = 29 + ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' 원입니다.',
        { mode: 'word', trap: '구간별 요금 계산 시 기본 거리 빼기' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, '다음 문장을 가장 간단한 문자를 사용한 식으로 나타내세요: "' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        '문자를 사용한 식에서는 수를 문자 앞에 쓰고 곱셈 기호 "×"를 생략하여 다음과 같이 씁니다: ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, '문자를 사용한 식으로 나타내세요: " ' + v + ' 개의 사탕을 ' + k + ' 명의 학생에게 똑같이 나누어 주면 한 사람당 몇 개씩 받나요?":',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        '문자를 사용한 식에서 나눗셈은 보통 분수 모양으로 씁니다: ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' 모두 ' + v + ' 원, ' + p[1] + ' 은(는) ' + p[0] + ' 만큼 더 많은 ' + d + ' 원입니다. ' + p[1] + ' 은(는) 얼마를 가지고 있을까요?',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        '주어진 ' + v + ' 보다 더 큰 수, 그 차이는 ' + d + ', 식으로 나타내면 ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ' 원래 ' + tot + ' 벌의 ' + item + ', 그중 ' + v + ' 개를 먹었다면 몇 개가 남나요?',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        '남은 개수 = 처음 개수 − 먹은 개수 = ' + tot + ' − ' + v + ' (거꾸로 다음과 같이 쓰지 않도록 주의하세요: ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, '한 자루에 ' + item + ' 은(는) 한 개에 ' + p + ' 원일 때, ' + v + ' 자루를 사면 모두 얼마를 내야 하나요?',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        '총 금액 = 1개 가격 × 개수 = ' + p + ' × ' + v + ' = ' + p + v + ' 원입니다.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' 의 ' + k + ' 배에 ' + b + ' 을(를) 더한 것"은 어떤 문자를 사용한 식으로 나타낼 수 있나요?',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        '곱셈 먼저 계산 후 덧셈: ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'a = ' + x + ' 일 때, 식 ' + k + ' a의 값을 구하세요:',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a는 ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' 을(를) 뜻합니다(숫자를 붙여 두 자리 수로 만드는 것이 아닙니다!).', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'y = ' + x + ' 일 때, ' + k + 'y − ' + b + ' 의 값을 구하세요:',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        '식에 y = ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'm = ' + x + ' 일 때, m/' + d + ' + ' + b + ' 의 값을 구하세요:',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        '먼저 나눗셈을 계산하면: ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, '다음 문자를 사용한 식을 간단히 하세요: ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' 개의 ' + v + ' 더하기 ' + b + ' 개의 ' + v + ' 은(는) 곧 ' + (a + b) + ' 개의 ' + v + ', 즉 ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, '다음 문자를 사용한 식을 간단히 하세요: ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        '혼자 있는 ' + v + ' 은(는) 1 ' + v + ' 과(와) 같으므로 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, '정사각형 한 변의 길이가 ' + v + ' cm일 때, 둘레는 몇 cm인가요?',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        '정사각형은 길이가 같은 변이 4개 있으므로 둘레 = ' + v + ' × 4 = 4' + v + ' 센티미터입니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ' 원래 ' + v + ' 개의 사탕이 있고, ' + d + ' 개를 더 산 다음 전체 사탕을 똑같이 ' + n + ' 묶음으로 나누면 한 묶음에 몇 개씩 들어가나요?',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        '먼저 전체를 더한 뒤 괄호로 묶고 나서 다음 수로 나누어야 합니다: ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: '괄호를 빠뜨려 계산 순서가 틀림' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' 이번에 ' + cnt + ' 벌의 ' + item + ', 한 벌 가격은 ' + v + ' 원이고, ' + paid + ' 원일 때, 거스름돈은 얼마인가요?',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        '총 쓴 금액은 ' + cnt + v + ' 원이므로 거스름돈 = 낸 금액 − 총 쓴 금액 = ' + paid + ' − ' + cnt + v + ' 원입니다.',
        { mode: 'mc', trap: '거스름돈 계산 순서가 바뀜' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, '세 연속하는 정수 중 "가운데" 있는 수가 ' + v + ' 일 때, 이 세 연속하는 정수의 합은 얼마인가요?',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        '세 수는 각각 (' + v + ' − 1), ' + v + ', (' + v + ' + 1)이므로 모두 더하면 −1과 +1이 서로 없어져 합 = 3 ' + v + '。',
        { mode: 'mc', trap: '연속하는 수에서 가운데 수를 문자로 두고 간단히 하기' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' 은(는) 올해 ' + v + ' 살이고, ' + p[1] + ' 은(는) ' + p[0] + ' 보다 나이가 더 많은데 그 차이는 ' + diff + ' 살입니다. ' + yrs + ' 년 후, ' + p[1] + ' 은(는) 몇 살인가요?',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' 은(는) 올해 (' + v + ' + ' + diff + ')살이고, ' + yrs + ' 년 후에는 여기에 다음 값을 더합니다: ' + yrs + ', 따라서 ' + v + ' + ' + (diff + yrs) + ' 살입니다.',
        { mode: 'mc', trap: '시간 경과와 나이 차이 이중 계산' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, '직사각형의 가로가 ' + v + ' cm이고, 세로가 ' + w + ' cm입니다. 이 직사각형의 둘레는 몇 cm인가요?',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        '직사각형의 둘레 = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' cm입니다(가로에만 2를 곱하고 세로에 2를 곱하는 것을 잊지 않도록 주의하세요!).',
        { mode: 'mc', trap: '직사각형 둘레 계산 시 세로의 2배 누락' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'a = ' + x + ', b = ' + y + ' 일 때, ' + k + ' (a − b)의 값을 구하세요:',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        '먼저 괄호 안을 계산하면: a − b = ' + x + ' − ' + y + ' = ' + (x - y) + ', 여기에 곱하기 ' + k + ' 을(를) 더하면 ' + ans + '。',
        { mode: 'fill', trap: '괄호 분배 시 두 번째 항 곱하기 누락' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(서술형 문제) 상자 안에 파란 구슬이 y개 있고, 빨간 구슬의 개수는 파란 구슬의 ' + k + ' 배보다 ' + b + ' 개 더 많습니다. (1) 상자 안에 있는 구슬은 모두 몇 개인지 문자를 사용한 식으로 가장 간단하게 나타내세요. (2) y = ' + x + ' 일 때, 구슬은 모두 몇 개인가요? ((2)번의 값만 답하세요)',
        tot + ' 개', [(k * x + b) + ' 개', ((k + 1) * x - b) + ' 개', (k * (x + b) + x) + ' 개'],
        '(1) 전체 구슬은 y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' 개입니다. (2) y = ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' 개입니다.',
        { mode: 'word', trap: '동류항을 정리할 때 파란 구슬 자체를 더하기 누락' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(서술형 문제) 성냥개비로 이어진 정사각형을 만들 때, 1개 만들면 4개, 2개 만들면 7개, 3개 만들면 10개가 필요하며, 이와 같이 정사각형 n개를 만들려면 (3n + 1)개의 성냥개비가 필요합니다. 이제 이어진 정사각형 ' + n + ' 개를 만들려면 성냥개비가 모두 몇 개 필요한가요?',
        ans + ' 자루', [(4 * n) + ' 자루', (3 * n) + ' 자루', (3 * n + 4) + ' 자루'],
        '식에 n = ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' 개입니다(이웃한 정사각형이 변 1개를 공유하므로 바로 4n을 쓸 수 없습니다).',
        { mode: 'word', trap: '도형 규칙을 잘못 보고 4n으로 계산함' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, '양팔저울의 수평 그림을 보고 방정식을 푸세요: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        '양팔저울 양쪽에서 똑같이 다음 수를 뺍니다: ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, '방정식을 푸세요: y − ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        '방정식의 양변에 똑같이 더하기 ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, '평형을 이룬 양팔저울 그림을 보고 방정식을 푸세요: ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        '양팔저울의 양쪽을 똑같이 나누기 ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, '방정식을 푸세요: m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        '방정식의 양변에 똑같이 곱하기 ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, '다음 중 \'방정식\'은 어느 것인가요?',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        '방정식은 \'미지수\'와 \'등호(=)\'를 모두 갖추어야 하므로, 오직 ' + a + 'x = ' + b + ' 만 해당합니다.', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, '다음 중 방정식 \'' + k + 'n = ' + rhs + '\'의 해는 어느 것인가요?',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        '대입하여 검산: 좌변 = ' + k + ' × ' + x + ' = ' + rhs + ' = 우변이므로 n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, '방정식을 푸세요: ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        '양변에서 똑같이 빼기 ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, '방정식을 푸세요: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        '양변에서 똑같이 빼기 ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, '방정식을 푸세요: k − ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (기약분수로 약분하세요)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        '양변에 똑같이 더하기 ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, '오른쪽 그림의 양팔저울은 평형을 이루고 있으며, 정육면체 1개의 무게는 w g입니다. 저울의 관계를 바르게 나타낸 방정식은 어느 것인가요?',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        '왼쪽 접시에는 ' + k + ' 개의 w(즉, ' + k + ' w)가 있고, 오른쪽 접시의 무게는 ' + tot + ' g이므로 방정식은 ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' 개의 w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' 은(는) 원래 y원을 가지고 있었는데, 어머니께서 ' + a + ' 원을 더 주셔서 지금 모두 ' + tot + ' 원이 되었습니다. 방정식을 세워 y의 값을 구하세요:',
        x + ' 원', [(tot + a) + ' 원', (x + 4) + ' 원', (x - 4) + ' 원'],
        '방정식: y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, '구슬 n개를 ' + k + ' 명의 어린이에게 똑같이 나누어 줄 때, 한 사람당 ' + each + ' 개씩 받았습니다. 원래 구슬은 모두 몇 개였나요? (방정식을 세워 답하세요)',
        tot + ' 개', [(each + k) + ' 개', (each - k) + ' 개', (tot + k) + ' 개'],
        '방정식: n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, '방정식을 푸세요: ' + a + ' − x = ' + b + ' (미지수가 빼는 수 자리에 있는 것에 주의하세요!)',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        '빼는 수 = 빼어지는 수 − 차: x = ' + a + ' − ' + b + ' = ' + x + ' (실수로 더하지 마세요: ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: '미지수가 빼는 수 자리에 있을 때 덧셈을 잘못 사용함' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, '방정식을 푸세요: ' + a + ' ÷ y = ' + b + ' (미지수가 나누는 수 자리에 있는 것에 주의하세요!)',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        '나누는 수 = 나누어지는 수 ÷ 몫: y = ' + a + ' ÷ ' + b + ' = ' + x + ' (실수로 잘못 계산하지 마세요: ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: '미지수가 나누는 수 자리에 있을 때 곱셈을 잘못 사용함' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' 은(는) 스티커를 ' + a + ' 장 가지고 있는데, ' + p[1] + ' 보다 "더 많이"' + d + ' 장입니다. 만약 ' + p[1] + ' 이(가) 가진 스티커를 k장이라고 할 때, 다음 중 k를 구하여 바른 답을 얻을 수 있는 방정식은 어느 것인가요?',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ' 은(는) ' + p[1] + ' 더 많다는 것은 곧 ' + p[1] + ' 이(가) 더 적다는 뜻입니다: k + ' + d + ' = ' + a + ' → k = ' + b + ' (\'많다\'라는 말만 보고 바로 사용하지 마세요: ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: '거꾸로 비교하기(\'더 많다\'를 보고 반대로 뺌)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' 고학년 학생이 ' + a + ' 명 있으며, 이는 저학년 학생 수의 ' + k + ' 배입니다. 저학년 학생 수를 m명이라고 할 때, m의 값을 구하세요 (반드시 방정식을 세워 답하세요):',
        b + ' 명', [(a * k) + ' 명', (a - k) + ' 명', (b + k) + ' 명'],
        '방정식: ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' 명입니다.',
        { mode: 'fill', trap: '거꾸로 구하는 배수 문제에서 곱셈을 잘못 사용함' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, '먼저 동류항끼리 모은 다음 방정식을 푸세요: ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        '동류항을 정리하면 ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: '동류항을 정리할 때 계수를 더하지 않고 빠뜨림' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, '원래 길이가 y cm인 끈에서 ' + cutCm + ' cm를 잘라 내고 남은 길이는 ' + leftM + ' m입니다. 방정식을 세워 y의 값을 구하세요:',
        origCm + ' 센티미터', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' 센티미터', (leftCm - cutCm) + ' 센티미터', (origCm + 10) + ' 센티미터'],
        '먼저 단위를 통일하면: ' + leftM + ' m = ' + leftCm + ' cm, 방정식: y − ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' 센티미터입니다.',
        { mode: 'fill', trap: '방정식의 양변 단위를 통일하지 않음' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(반드시 방정식을 세워 답하세요) 직사각형 화단의 넓이는 ' + area + ' m²이고, 세로는 ' + W + ' m입니다. 화단의 가로를 y m라고 할 때, 방정식을 세워 화단의 가로를 구하고 답을 문장으로 쓰세요:',
        L + ' m', [(area - W) + ' m', Math.round(area / 2 - W) + ' m', (L + 2) + ' m'],
        '화단의 가로를 y m라고 하면 방정식: ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + '. 답: 화단의 가로는 ' + L + ' m입니다.',
        { mode: 'word', trap: '넓이 공식과 둘레 공식을 혼동함' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(반드시 방정식을 세워 답하세요) ' + name + ' 은(는) 스포츠용품점에서 ' + item + ' 을(를) 사고 200원을 냈더니, 직원이 거스름돈으로 ' + change + ' 원을 돌려주었습니다. 이 ' + item + ' 의 원래 가격을 p원이라고 할 때, 방정식을 세워 p의 값을 구하세요:',
        price + ' 원', [(paid + change) + ' 원', (price + 10) + ' 원', (price - 10) + ' 원'],
        '원래 가격을 p원이라고 하면 방정식: 200 − p = ' + change + ' (또는 p + ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + '. 답: 이 ' + item + ' 의 원래 가격은 ' + price + ' 원입니다.',
        { mode: 'word', trap: '방정식을 세울 때 미지수가 빼는 수 자리에 있음' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, '오른쪽 그림을 보고 이 평행사변형의 넓이를 구하세요:',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        '평행사변형의 넓이 = 밑변 × 높이 = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, '주어진 그림을 보고 평행사변형의 넓이를 구하세요 (높이와 옆변을 구별하는 데 주의하세요):',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        '높이는 반드시 밑변에 수직이어야 하므로, 높이는 ' + h + ' cm(' + slant + ' cm는 옆변입니다), 넓이 = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, '평행사변형 모양의 잔디밭이 있습니다. 밑변이 ' + b + ' m이고, 이에 대한 높이가 ' + h + ' m일 때, 잔디밭의 넓이는 몇 m²인가요?',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        '넓이 = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, '평행사변형을 높이를 따라 잘라 삼각형을 만든 뒤, 반대쪽으로 옮겨 붙여 직사각형을 만들었습니다. 이 직사각형의 \'세로\'는 원래 평행사변형의 무엇과 같나요?',
        '높이', ['옆변', '밑변', '둘레의 절반'],
        '잘라 옮겨 붙인 직사각형의 가로 = 평행사변형의 밑변, 직사각형의 세로 = 평행사변형의 높이이며, 넓이는 변하지 않습니다.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, '어느 평행사변형의 넓이는 ' + area + ' cm²이고, 밑변은 ' + b + ' cm입니다. 이에 대한 높이는 몇 cm인가요?',
        h + ' 센티미터', [(h * 2) + ' 센티미터', (area - b) + ' 센티미터', (h + 2) + ' 센티미터'],
        '높이 = 넓이 ÷ 밑변 = ' + area + ' ÷ ' + b + ' = ' + h + ' 센티미터입니다.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, '어느 평행사변형의 넓이는 ' + area + ' cm²이고, 높이는 ' + h + ' cm일 때, 밑변은 몇 cm인가요?',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        '밑변 = 넓이 ÷ 높이 = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, '어느 평행사변형의 밑변은 ' + b + ' cm이고, 높이는 ' + h + ' cm일 때, 넓이는 몇 cm²인가요?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        '넓이 = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, '한 평행사변형 안에서 같은 한 쌍의 마주 보는 변을 밑변으로 할 때, 수직인 높이를 몇 개 그을 수 있나요?',
        '무수히 많음', ['1개만 그을 수 있다', '2개만 그을 수 있다', '4개만 그을 수 있다'],
        '평행한 두 변 사이의 수직 거리는 어디서나 같으므로, 길이가 같은 높이를 무수히 많이 그을 수 있습니다.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, '홍콩 초등학교 수학 도형 분류 정의에 따라, 다음 중 \'옳은\' 설명은 어느 것인가요?',
        '모든 직사각형과 정사각형은 평행사변형에 속한다',
        ['정사각형은 평행사변형에 속하지 않는다', '모든 평행사변형은 직사각형이다', '사다리꼴은 평행사변형에 속합니다'],
        '마주 보는 두 쌍의 변이 서로 평행하기만 하면 평행사변형이므로, 정사각형, 직사각형, 마름모는 모두 평행사변형에 속합니다.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, '평행사변형 가와 평행사변형 나의 밑변은 모두 ' + b + ' cm이고, 높이도 모두 ' + h + ' cm이지만, 가가 나보다 더 기울어져 있습니다. 어느 것의 넓이가 더 큰가요?',
        '두 도형의 넓이가 같습니다', ['가의 넓이가 더 크다', '나의 넓이가 더 크다', '비교할 수 없습니다'],
        '평행사변형의 넓이는 밑변과 높이에 의해서만 결정되므로(밑변과 높이가 같으면 넓이도 같습니다), 기울어진 정도와는 관계가 없습니다.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, '크기가 같고 밑변이 ' + b + ' cm, 세로 ' + h + ' cm인 평행사변형 모양 타일 2장을 겹치지 않게 이어 붙였을 때, 전체 넓이는 몇 cm²인가요?',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        '타일 1장의 넓이 = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm², 두 장의 전체 넓이 = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, '어느 평행사변형의 넓이는 ' + area + ' cm²입니다. 만약 밑변과 높이를 각각 처음의 2배로 늘리면, 새로운 넓이는 몇 cm²가 되나요?',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        '새로운 넓이 = (밑변 × 2) × (높이 × 2) = 원래 넓이 × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, '어느 평행사변형의 한 밑변은 ' + b1 + ' cm이고, 이에 대한 높이는 ' + h1 + ' cm입니다. 다른 한 쌍의 옆변(밑변으로 사용)의 길이가 ' + b2 + ' cm일 때, 이 ' + b2 + ' cm 밑변에 대한 높이는 몇 cm인가요?',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        '같은 평행사변형의 넓이는 같으므로 넓이 = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm², 다른 높이 = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: '두 쌍의 밑변과 높이의 짝을 혼동함' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, '빨대로 만든 움직이는 직사각형 틀을 살짝 밀어 기울여서 평행사변형으로 만들었습니다. 이 도형의 \'둘레\'와 \'넓이\'는 어떻게 변하나요?',
        '둘레는 변하지 않고, 넓이는 작아진다', ['둘레는 변하지 않고, 넓이도 변하지 않는다', '둘레는 커지고, 넓이는 작아진다', '둘레는 작아지고, 넓이도 작아진다'],
        '빨대 4개의 길이는 변하지 않았으므로 둘레는 그대로이지만, 기울이면서 수직 높이가 낮아졌으므로 넓이는 작아집니다!',
        { mode: 'mc', trap: '틀을 기울여도 넓이가 변하지 않는다고 잘못 생각함' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, '평행사변형 모양의 나무판자 밑변의 길이는 ' + bM + ' m이고, 높이는 ' + hCm + ' cm일 때, 넓이는 몇 cm²인가요?',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        '먼저 단위를 맞추면: ' + bM + ' m = ' + Math.round(bM * 100) + ' 센티미터이므로, 넓이 = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'm와 cm의 단위를 바꾸지 않고 바로 곱함' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, '어느 평행사변형의 둘레는 ' + perim + ' cm이고, 한 옆변의 길이는 ' + slant + ' cm이며, 밑변에 대한 높이는 ' + h + ' cm입니다. 이 평행사변형의 넓이를 구하세요:',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        '먼저 둘레에서 밑변을 구하면: 밑변 = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm; 넓이 = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: '둘레로 밑변의 길이 거꾸로 구하기' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, '주어진 그림을 보고 이 평행사변형의 \'둘레\'를 구하세요 (높이를 잘못 사용하여 계산하지 않도록 주의하세요!):',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        '둘레는 바깥쪽 네 변의 길이의 합입니다: (' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (점선 ' + h + ' cm는 안쪽 높이이므로 둘레에 포함하지 않습니다).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: '둘레를 구할 때 안쪽 높이를 잘못 사용함' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, '공원에 평행사변형 모양의 화단이 있습니다. 밑변이 ' + b + ' m, 높이 ' + h + ' m입니다. 1 m²마다 튤립을 ' + rate + ' 송이 심을 수 있다면, 이 화단에는 모두 몇 송이를 심을 수 있나요?',
        cost + ' 송이', [(area + rate) + ' 송이', Math.round(cost / 2) + ' 송이', ((b + h) * 2 * rate) + ' 송이'],
        '화단의 넓이 = ' + b + ' × ' + h + ' = ' + area + ' m², 전체 수 = ' + area + ' × ' + rate + ' = ' + cost + ' 송이입니다.',
        { mode: 'fill', trap: '넓이 응용과 둘레 혼동' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(식 세우기 문장제) 직사각형 모양 잔디밭의 가로는 ' + L + ' 미터, 세로는 ' + W + ' m이고, 가운데에 폭이 ' + roadW + ' m인 평행사변형 모양의 오솔길(위아래 양변을 관통)을 냈습니다. 남은 잔디밭의 전체 넓이는 몇 제곱미터인가요?',
        grass + ' 제곱미터', [(L * W) + ' 제곱미터', ((L - roadW) * (W - roadW)) + ' 제곱미터', (L * W - roadW) + ' 제곱미터'],
        '오솔길의 밑변 = ' + roadW + ' m, 높이 = ' + W + ' m, 넓이 = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m², 남은 잔디밭 = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' 제곱미터입니다.',
        { mode: 'word', trap: '오솔길 관통 문제(평행이동 방법)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(식 세우기 문장제) 밑변이 ' + b1 + ' 센티미터, 높이가 ' + h + ' 센티미터인 평행사변형 색종이에서 높이가 같고 밑변이 ' + b2 + ' 센티미터인 작은 평행사변형을 잘라 내면, 남은 부분의 넓이는 몇 제곱센티미터인가요? (반드시 괄호를 사용하여 식을 세우세요)',
        diff + ' 제곱센티미터', [(b1 * h) + ' 제곱센티미터', ((b1 + b2) * h) + ' 제곱센티미터', Math.round(diff / 2) + ' 제곱센티미터'],
        '식: (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' 제곱센티미터입니다.',
        { mode: 'word', trap: '괄호를 사용하여 식을 세워 계산을 간단히 해야 함' });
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
      return H.mkQ(1, '그림을 보고, 이 예각삼각형의 넓이를 구하세요:',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        '삼각형의 넓이 = 밑변 × 높이 ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²(2로 나누는 것을 꼭 기억하세요!).',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, '그림을 보고, 이 직각삼각형의 넓이를 구하세요:',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        '직각삼각형의 두 직각변은 서로 밑변과 높이가 됩니다(' + t[2] + ' cm는 옆변입니다), 넓이 = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, '그림을 보고, 높이가 도형 바깥에 그려진 이 둔각삼각형의 넓이를 구하세요:',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        '높이가 삼각형의 안쪽에 있든 바깥쪽 연장선 위에 있든, 공식은 여전히 밑변 × 높이 ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, '\'완전히 똑같은\' 삼각형 2개를 이어 붙이면 반드시 어떤 도형을 만들 수 있으며, 이를 통해 삼각형의 넓이 공식을 이끌어 낼 수 있나요?',
        '평행사변형', ['정사각형', '사다리꼴', '원'],
        '합동인 두 삼각형을 돌려 이어 붙이면 반드시 밑변과 높이가 같은 평행사변형이 되므로, 삼각형의 넓이 = 평행사변형의 넓이 ÷ 2입니다.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, '그림을 보고, 삼각형의 넓이를 구하세요(수직인 높이를 고르는 것에 주의하세요):',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        '밑변 ' + b + ' cm에 수직인 높이는 ' + h + ' cm, 넓이 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, '어떤 삼각형의 밑변이 ' + b + ' 센티미터이고, 높이가 ' + h + ' cm일 때, 넓이는 몇 cm²인가요?',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        '넓이 = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, '직각이등변삼각형 모양의 스카프에서 두 직각변의 길이가 모두 ' + s + ' cm일 때, 넓이는 몇 cm²인가요?',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        '넓이 = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, '어느 평행사변형의 넓이는 ' + pa + ' cm²일 때, 이 도형과 \'밑변과 높이가 같은\' 삼각형의 넓이는 몇 cm²인가요?',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        '밑변과 높이가 같은 삼각형의 넓이는 평행사변형 넓이의 절반입니다: ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, '어떤 삼각형의 넓이가 ' + ta + ' m²일 때, 이 삼각형과 밑변과 높이가 같은 평행사변형의 넓이는 몇 m²인가요?',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        '밑변과 높이가 같은 평행사변형의 넓이는 삼각형 넓이의 2배입니다: ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, '삼각형 하나에는(세 개의 서로 다른 밑변에 따라) 서로 다른 높이가 모두 몇 개 있나요?',
        '3개', ['1개', '2개', '무수히 많음'],
        '삼각형에는 3개의 변이 있고, 각 변을 밑변으로 할 때마다 높이가 1개씩 있으므로 높이는 모두 3개입니다.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, '홍콩 초등학교 수학의 도형 분류에 따르면, 다음 중 \'옳은\' 설명은 어느 것인가요?',
        '모든 정삼각형은 이등변삼각형에 속한다',
        ['정삼각형은 이등변삼각형에 속하지 않는다', '직각삼각형은 반드시 두 개의 높이가 도형 바깥에 있다', '둔각삼각형은 높이가 없다'],
        '이등변삼각형은 \'두 변 이상의 길이가 같은 삼각형\'으로 정의되므로, 세 변의 길이가 모두 같은 정삼각형은 반드시 이등변삼각형에 포함됩니다.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, '개교기념일을 맞아 ' + n + ' 개의 똑같은 삼각형 깃발을 만들려고 합니다. 깃발 하나의 밑변이 ' + b + ' cm, 세로 ' + h + ' cm일 때, 천은 모두 몇 cm²가 필요한가요?',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        '깃발 하나의 넓이 = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' 개에 필요한 넓이는 모두 ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, '어떤 삼각형의 넓이가 ' + area + ' cm²이고, 밑변은 ' + b + ' cm일 때, 높이는 몇 cm인가요? (2를 곱하는 것을 빠뜨리지 않도록 주의하세요!)',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        '높이 = 넓이 × 2 ÷ 밑변 = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm(가장 많이 틀리는 부분: 먼저 2를 곱하는 것을 잊음!).',
        { mode: 'fill', trap: '삼각형의 높이를 거꾸로 구할 때 먼저 2를 곱하는 것을 잊음' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, '삼각형 모양 화단의 넓이가 ' + area + ' m²이고, 높이가 ' + h + ' m일 때, 밑변의 길이는 몇 m인가요?',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        '밑변 = 넓이 × 2 ÷ 높이 = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: '삼각형의 밑변을 거꾸로 구할 때 먼저 2를 곱하는 것을 잊음' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, '서로 떨어진 거리가 ' + h + ' cm인 두 평행선 사이에 밑변이 모두 ' + b + ' cm인 삼각형 두 개(하나는 예각삼각형, 하나는 둔각삼각형)를 그렸습니다. 두 삼각형의 넓이 차는 몇 cm²인가요?',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        '두 평행선 사이의 거리는 어디서나 같으므로 두 삼각형은 \'밑변과 높이가 같고\', 넓이도 모두 ' + area + ' cm²여서 넓이 차는 0 cm²입니다!',
        { mode: 'mc', trap: '평행선 사이의 밑변과 높이가 같은 도형은 넓이가 같음' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, '가로가 ' + L + ' cm, 세로가 ' + W + ' cm인 직사각형 도화지에서 넓이가 가장 큰 삼각형을 오려 내면, 이 삼각형의 넓이는 몇 cm²인가요?',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        '가장 큰 삼각형은 직사각형의 가로를 밑변, 세로를 높이로 하며 넓이는 딱 직사각형의 절반입니다: ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: '직사각형 안의 가장 큰 삼각형의 넓이는 절반임' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, '어떤 직각삼각형의 두 직각변이 각각 ' + t[0] + ' cm와 ' + t[1] + ' cm이고, 빗변의 길이가 ' + t[2] + ' cm일 때, 이 빗변에 대한 수직 높이는 몇 cm인가요?',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        '먼저 두 직각변으로 넓이를 구하면 = ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm², 빗변에 대한 높이 = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: '같은 넓이 방법으로 빗변의 높이 구하기' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, '삼각형 모양 안내판의 밑변은 ' + bM + ' m이고, 높이는 ' + hCm + ' cm일 때, 넓이는 몇 cm²인가요?',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' m = ' + Math.round(bM * 100) + ' 센티미터이므로, 넓이 = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: '단위 환산과 2로 나누기 이중 함정' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(식 세우기 문장제) 가로가 ' + L + ' cm, 세로가 ' + W + ' cm인 직사각형 천에서 두 직각변이 모두 ' + side + ' cm인 직각이등변삼각형 모양의 작은 깃발을 오려 내려고 합니다(남은 자투리 천은 이어 붙일 수 없음). 최대 몇 개까지 오려 낼 수 있나요?',
        maxFlags + ' 개', [(nx * ny) + ' 개', Math.floor((L * W) / ((side * side) / 2)) + ' 개', (maxFlags + 2) + ' 개'],
        '작은 깃발 2개를 모으면 한 변의 길이가 ' + side + ' cm인 정사각형 1개를 만들 수 있습니다! 가로로는 ' + L + ' ÷ ' + side + ' = ' + nx + ' 개(남는 10 cm는 부족함), 세로로는 ' + W + ' ÷ ' + side + ' = ' + ny + ' 개(남는 8 cm는 부족함) 자를 수 있으므로 모두 ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' 개의 정사각형, 즉 ' + (nx * ny) + ' × 2 = ' + maxFlags + ' 개의 작은 깃발이 됩니다(절대 전체 넓이로 나누지 마세요!).',
        { mode: 'word', trap: '자투리 이어 붙이기 불가 재단(먼저 정사각형으로 맞춘 뒤 각 변마다 정수로 나누기)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(식 세우기 문장제) 한 변의 길이가 ' + S + ' 센티미터인 정사각형 색종이에서 한 모서리의 이웃한 두 변의 중점을 따라 직각삼각형을 잘라 냈습니다. 남은 종이의 넓이는 몇 제곱센티미터인가요?',
        rem + ' 제곱센티미터', [(S * S - cut * cut) + ' 제곱센티미터', triArea + ' 제곱센티미터', (S * S - S) + ' 제곱센티미터'],
        '정사각형의 넓이 = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm², 잘라 낸 삼각형의 두 직각변은 모두 ' + S + ' ÷ 2 = ' + cut + ' cm, 넓이 = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm², 남은 넓이 = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' 제곱센티미터입니다.',
        { mode: 'word', trap: '모서리를 잘라 낸 삼각형의 변의 길이는 중점이므로 절반임' });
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
      return H.mkQ(1, '그림을 보고, 이 사다리꼴의 넓이를 구하세요:',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        '사다리꼴의 넓이 = (윗변 + 아랫변) × 높이 ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, '그림을 보고, 사다리꼴의 넓이를 구하세요(높이와 빗변을 잘 구별하세요):',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        '높이는 윗변과 아랫변에 수직인 ' + h + ' cm이며(빗변인 ' + slant + ' cm가 아님), 넓이 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, '어떤 직각사다리꼴의 윗변은 ' + top + ' m, 아랫변은 ' + bot + ' m, 수직인 옆변의 길이는 ' + h + ' m입니다. 이 사다리꼴의 넓이는 몇 제곱미터인가요?',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        '직각사다리꼴에서 밑변에 수직인 옆변이 바로 높이입니다:(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, '완전히 똑같은 사다리꼴 두 개 중 하나를 거꾸로 돌려 이어 붙이면 평행사변형 하나를 만들 수 있습니다. 이 평행사변형의 \'밑변\'은 원래 사다리꼴의 무엇과 같나요?',
        '윗변과 아랫변의 합', ['아랫변과 윗변의 차', '윗변과 아랫변의 곱', '아랫변만'],
        '거꾸로 돌려 붙이면 평행사변형의 밑변 = 사다리꼴의 윗변 + 아랫변이 되고 높이는 변하지 않으므로, 사다리꼴 1개의 넓이 = (윗변 + 아랫변) × 높이 ÷ 2입니다.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, '어떤 사다리꼴의 윗변과 아랫변의 합이 ' + sum + ' 센티미터이고, 높이가 ' + h + ' cm일 때, 넓이는 몇 cm²인가요?',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        '\'윗변 + 아랫변\'을 한꺼번에 그대로 대입하면: ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, '어떤 사다리꼴의 윗변이 ' + top + ' cm, 아랫변이 ' + bot + ' cm, 세로 ' + h + ' cm일 때, 넓이는 몇 cm²인가요?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, '집 모양의 표지판은 아래쪽의 직사각형(가로 ' + w + ' cm, 세로 ' + hRect + ' cm)과 위쪽의 삼각형 지붕(밑변 ' + w + ' cm, 세로 ' + hRoof + ' cm)으로 이루어져 있습니다. 전체 넓이는 몇 cm²인가요?',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        '나누어 구하기: 직사각형 ' + (w * hRect) + ' + 삼각형 ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, '가로 ' + bigL + ' cm, 세로가 ' + bigW + ' cm인 직사각형 두꺼운 종이의 한 모서리에서 가로가 ' + cutL + ' cm, 세로가 ' + cutW + ' cm인 작은 직사각형을 잘라 냈을 때, 남은 L자 모양 종이의 넓이는 몇 cm²인가요?',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        '채워서 빼기: 큰 직사각형 - 잘라 낸 작은 직사각형 = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, '큰 정사각형 한 변의 길이가 ' + big + ' cm이고, 한가운데에서 한 변의 길이가 ' + sm + ' cm인 작은 정사각형을 파냈을 때, 남은 테두리 부분의 넓이는 몇 cm²인가요?',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        '테두리 부분의 넓이 = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, '사다리꼴이 옆으로 놓여 있고, 서로 평행한 왼쪽과 오른쪽 두 밑변의 길이가 각각 ' + top + ' cm와 ' + bot + ' cm이며, 두 평행한 변 사이의 가로 거리가 ' + h + ' cm입니다. 이 사다리꼴의 넓이는 몇 cm²인가요?',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        '서로 평행한 한 쌍의 변이 바로 윗변과 아랫변이고, 그 사이의 수직 거리가 바로 높이입니다:(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, '육각형 하나가 똑같은 사다리꼴 두 개를 아랫변끼리 맞대어 이어 붙여 만들어졌으며, 각 사다리꼴의 윗변은 ' + top + ' cm, 아랫변이 ' + bot + ' cm, 세로 ' + h + ' cm입니다. 육각형의 전체 넓이는 몇 cm²인가요?',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        '똑같은 사다리꼴 두 개의 넓이의 합 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, '홍콩 초등학교 수학 교육과정의 정의에 따르면, 사다리꼴은 다음 중 어떤 특징을 가지고 있나요?',
        '마주 보는 한 쌍의 변만 평행하다', ['마주 보는 두 쌍의 변이 평행하다', '네 변의 길이가 반드시 같다', '반드시 직각이 두 개 있다'],
        '홍콩 교육과정에서 사다리꼴은 \'마주 보는 변이 한 쌍만 평행한\' 사각형을 말합니다(평행사변형은 사다리꼴에 포함되지 않습니다).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, '어떤 사다리꼴의 넓이가 ' + area + ' cm²이고, 윗변이 ' + top + ' cm, 아랫변이 ' + bot + ' cm일 때, 높이는 몇 cm인가요?',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        '높이 = 넓이 × 2 ÷ (윗변 + 아랫변) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: '사다리꼴의 높이를 거꾸로 구할 때 먼저 2를 곱하는 것을 잊음' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, '어떤 사다리꼴의 넓이는 ' + area + ' cm²이고, 높이는 ' + h + ' cm, 아랫변이 ' + bot + ' cm일 때, 윗변은 몇 cm인가요?',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        '윗변 + 아랫변 = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm; 윗변 = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: '윗변을 거꾸로 구할 때 아랫변을 빼거나 2를 곱하는 것을 빠뜨림' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, '김 할아버지께서 길이가 ' + fence + ' m인 울타리를 벽에 대고 직각사다리꼴 모양의 텃밭을 만드셨습니다(벽에 닿은 쪽은 울타리가 필요 없고, 벽에 수직인 변인 높이는 ' + h + ' m입니다). 텃밭의 넓이는 몇 제곱미터인가요?',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        '윗변 + 아랫변 = 울타리 전체 길이 - 높이 = ' + fence + ' − ' + h + ' = ' + sumBases + ' m; 넓이 = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: '벽에 대고 사다리꼴을 만들 때는 윗변과 아랫변 각각의 길이를 알 필요가 없음' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, '윗변이 ' + top + ' cm, 아랫변이 ' + bot + ' cm, 세로 ' + h + ' cm인 사다리꼴에서 가장 큰 평행사변형을 잘라 내었을 때, 남은 부분의 넓이는 몇 cm²인가요?',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        '가장 큰 평행사변형의 밑변 = 윗변 ' + top + ' cm, 남은 도형은 삼각형(밑변 ' + (bot - top) + ' cm, 세로 ' + h + ' cm가 아님), 넓이 = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: '사다리꼴에서 가장 큰 평행사변형을 잘라 내면 삼각형이 남음' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, '목재소에서 통나무를 사다리꼴 모양으로 쌓았습니다. 맨 위층에는 ' + top + ' 개, 아래층으로 갈수록 바로 위층보다 1개씩 더 많고, 맨 아래층에는 ' + bot + ' 개가 있으며, 모두 ' + layers + ' 층으로 쌓았습니다. 이 통나무는 모두 몇 개인가요?',
        tot + ' 개', [((top + bot) * layers) + ' 개', (((top + bot) * (layers - 1)) / 2) + ' 개', (tot + layers) + ' 개'],
        '전체 개수 = (맨 위층 + 맨 아래층) × 층수 ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' 개입니다.',
        { mode: 'fill', trap: '통나무를 쌓은 층수를 아래층에서 위층을 뺀 값으로 잘못 계산하기 쉬움' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, '한 변의 길이가 ' + s1 + ' cm인 정사각형과 한 변의 길이가 ' + s2 + ' cm인 정사각형 모양의 종이 두 장을 일부분이 겹치도록 포개어 놓았더니, 겹친 부분의 넓이가 ' + ov + ' cm²였습니다. 두 종이가 덮고 있는 책상의 전체 넓이는 몇 cm²인가요?',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        '덮인 넓이 = 두 정사각형 넓이의 합 - 겹친 넓이(1번만 뺌) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: '겹친 도형이 덮은 넓이에서 겹친 부분을 여러 번 빼거나 빼지 않음' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(풀이 과정 쓰기) 화살표 모양 표지판은 직사각형 몸통(길이 ' + bodyL + ' cm, 세로가 ' + bodyW + ' cm)과 이등변삼각형 머리(밑변 ' + headBase + ' cm, 세로 ' + headH + ' cm)을 겹치지 않게 이어 붙여 만들었습니다. 화살표 전체의 넓이를 구하세요:',
        ans + ' 제곱센티미터', [(bodyL * bodyW + headBase * headH) + ' 제곱센티미터', (bodyL * headBase) + ' 제곱센티미터', (ans - bodyW) + ' 제곱센티미터'],
        '직사각형 몸통 = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm²; 삼각형 머리 = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm²; 전체 넓이 = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' 제곱센티미터입니다.',
        { mode: 'word', trap: '복합 다각형을 나눈 뒤 삼각형 넓이에서 2로 나누는 것을 잊음' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(서술형 문제) 가로가 ' + L + ' cm, 세로가 ' + W + ' cm인 직사각형 포스터에서 윗변이 ' + top + ' cm, 아랫변이 ' + bot + ' cm, 세로 ' + W + ' cm인 사다리꼴 무늬를 잘라 내었습니다. 잘라 내고 남은 종이의 전체 넓이는 몇 제곱센티미터인가요?',
        leftA + ' 제곱센티미터', [trapA + ' 제곱센티미터', (L * W - (top + bot) * W) + ' 제곱센티미터', (leftA + 10) + ' 제곱센티미터'],
        '직사각형의 넓이 = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²; 사다리꼴의 넓이 = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm², 남은 넓이 = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' 제곱센티미터입니다.',
        { mode: 'word', trap: '문제에서 묻는 것은 잘라 낸 사다리꼴이 아니라 남은 종이의 넓이임' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, '한 모서리의 길이가 얼마인 정육면체 쌓기나무의 부피가 정확히 1 세제곱센티미터(1 cm³)인가요?',
        '1 센티미터', ['1 m', '10 cm', '1 밀리미터'],
        '1 cm × 1 cm × 1 cm = 1 cm³이므로 한 모서리의 길이는 1 센티미터입니다.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, '한 모서리의 길이가 1 m인 큰 정육면체 컨테이너의 부피는 얼마인가요?',
        '1 세제곱미터(1 m³)', ['1 제곱미터(1 m²)', '100 세제곱센티미터(100 cm³)', '1000 세제곱센티미터(1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³입니다(부피의 단위는 제곱이 아니라 세제곱입니다).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['교실 안의 공간', '세제곱미터(m³)', '세제곱센티미터(cm³)', '제곱미터(m²)', '센티미터(cm)'],
        ['지우개 한 개의 부피', '세제곱센티미터(cm³)', '세제곱미터(m³)', '제곱센티미터(cm²)', '밀리미터(mm)'],
        ['2층 버스 한 대의 부피', '세제곱미터(m³)', '세제곱센티미터(cm³)', '제곱미터(m²)', '킬로미터(km)'],
        ['종이팩 음료수 한 개의 부피', '세제곱센티미터(cm³)', '세제곱미터(m³)', '제곱센티미터(cm²)', '미터(m)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '\'에 가장 알맞은 단위는 다음 중 어느 것인가요?',
        pack[1], [pack[2], pack[3], pack[4]],
        '큰 공간이나 물건(교실, 버스, 컨테이너)은 세제곱미터(m³)를 사용하고, 작은 물건(지우개, 필통, 음료수 팩)은 세제곱센티미터(cm³)를 사용합니다.', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, '부피가 1 cm³인 작은 정육면체 쌓기나무로 입체도형을 쌓았습니다. 아래층에 ' + l1 + ' 개, 위층에 ' + l2 + ' 개가 있다면, 이 입체도형의 부피는 몇 cm³인가요?',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        '층별로 더하기: ' + l1 + ' + ' + l2 + ' = ' + tot + ' 개 = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, '1 cm³ 쌓기나무로 쌓은 3층 입체도형에서 아래층부터 위층까지 각 층에 각각 ' + l1 + ' 개, ' + l2 + ' 개와 ' + l3 + ' 개가 있다면, 전체 부피는 몇 cm³인가요?',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        '전체 부피 = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' 하고 ' + p[1] + ' 각각 ' + n + ' 개의 1 cm³ 쌓기나무를 사용하여 ' + p[0] + ' 직육면체를 쌓았고, ' + p[1] + ' 계단 모양을 쌓았습니다. 누구의 입체도형 부피가 더 큰가요?',
        '똑같으며, 모두 ' + n + ' cm³', [p[0] + ' 의 것이 더 큽니다', p[1] + ' 의 것이 더 큽니다', '비교할 수 없습니다'],
        '사용한 1 cm³ 쌓기나무의 개수가 같고 겹치지 않는다면 어떻게 쌓더라도 부피는 모두 ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, '1 cm³ 쌓기나무로 직육면체를 쌓습니다. 한 줄에 ' + r + ' 개씩 놓고, ' + c + ' 줄을 배열하여 한 층을 만든 뒤 모두 ' + h + ' 층을 쌓았습니다. 부피는 몇 cm³인가요?',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        '한 층에 ' + r + ' × ' + c + ' = ' + (r * c) + ' 개씩, 모두 ' + h + ' 층 = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, '작은 정육면체 쌓기나무 한 개의 부피가 8 cm³일 때, 이 쌓기나무 ' + n + ' 개를 붙여 만든 입체도형의 전체 부피는 몇 cm³인가요?',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        '전체 부피 = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, '현재 ' + cur + ' 개의 1 cm³ 작은 정육면체 쌓기나무가 있을 때, 한 모서리가 ' + side + ' cm인 속이 꽉 찬 큰 정육면체를 만들려면 최소 몇 개를 더 추가해야 하나요?',
        need + ' 개', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' 개', full + ' 개', (need + 2) + ' 개'],
        '한 모서리가 ' + side + ' cm인 정육면체에는 모두 ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' 개가 필요하므로, 부족한 개수는 ' + full + ' − ' + cur + ' = ' + need + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, '입체도형 가는 ' + v1 + ' 개의 1 cm³ 쌓기나무로 만들어졌고, 입체도형 나는 ' + v2 + ' 개의 1 cm³ 쌓기나무로 만들어졌습니다. 나 입체도형의 부피는 가보다 몇 cm³ 더 큰가요?',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        '차이 = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, '속이 꽉 찬 기둥 모양의 입체도형은 한 층이 ' + layer + ' 개의 1 cm³ 쌓기나무로 이루어져 있으며 모두 ' + h + ' 층입니다. 전체 부피는 몇 cm³인가요?',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        '전체 부피 = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, '다음 중 물체의 \'부피\'를 바르게 설명한 것은 어느 것인가요?',
        '책이 차지하는 공간의 크기', ['책 표지의 크기', '책 표지 네 변의 길이의 합', '책의 무게'],
        '물체가 차지하는 공간의 크기를 \'부피\'라고 합니다. 겉면의 크기는 넓이이고, 바깥 테두리의 길이는 둘레입니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' 세제곱미터(' + m3 + ' m³)는 몇 세제곱센티미터(cm³)와 같나요? (단위 변환의 배율이 100이 아니니 주의하세요!)',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm이므로 1 m³ = 100 × 100 × 100 = 1,000,000 cm³입니다. ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: '세제곱미터를 세제곱센티미터로 바꿀 때 100배 또는 1000배로 잘못 계산함' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, '1 cm³ 쌓기나무로 쌓은 속이 꽉 찬 2층 입체도형(공중에 뜬 쌓기나무 없음)의 위층에는 ' + top + ' 개가 있고, 위에서 내려다보았을 때 아래층에서 \'위층에 가려지지 않고\' 보이는 쌓기나무는 ' + visibleBase + ' 개입니다. 이 입체도형의 전체 부피는 몇 cm³인가요?',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        '위층 ' + top + ' 개 바로 아래에는 반드시 ' + top + ' 개의 아래층 쌓기나무가 숨어 있습니다! 따라서 아래층에는 모두 ' + visibleBase + ' + ' + top + ' = ' + base + ' 개가 있고, 전체 부피 = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: '위층에 가려져 보이지 않는 아래층 쌓기나무를 세지 못함' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, '4×4× ' + Hh + ' (단위: cm) 크기의 직육면체 쌓기나무 묶음에서 가운데를 위부터 아래까지 관통하여 2×2× ' + Hh + ' 크기의 사각 구멍을 파내었습니다. 남은 쌓기나무의 부피는 몇 cm³인가요?',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        '전체 = 4 × 4 × ' + Hh + ' = ' + full + ' cm³; 파낸 부분 = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³; 남은 부피 = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: '위아래로 뚫린 구멍의 부피를 구할 때 높이(층수)를 곱하는 것을 잊음' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, '1 cm³ 쌓기나무로 속이 꽉 찬 3단 계단을 쌓았습니다. 각 단의 너비는 모두 ' + w + ' 개이고, 1단은 높이 1개, 2단은 높이 2개, 3단은 높이 3개입니다. 전체 부피는 몇 cm³인가요?',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        '옆에서 본 한 면은 1 + 2 + 3 = 6개이고, 너비가 모두 ' + w + ' 겹이므로 전체 부피 = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: '계단 안쪽에서 받치고 있는 보이지 않는 쌓기나무를 세지 못함' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, '\'0.5 세제곱미터\'와 \'50,000 세제곱센티미터\'를 비교할 때, 어느 부피가 더 큰가요?',
        '0.5 세제곱미터가 더 큽니다', ['50,000 세제곱센티미터가 더 큽니다', '두 수의 크기가 같습니다', '비교할 수 없습니다'],
        '0.5 m³ = 0.5 × 1,000,000 = 500,000 cm³이므로, 50,000 cm³의 10배입니다!',
        { mode: 'mc', trap: '1 m³ = 100,000 cm³라고 잘못 생각함' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, '곧은 빨대 ' + cnt + ' 개의 \'한 모서리가 2 cm\'인 작은 정육면체를 붙여 입체도형을 만들었습니다. 이 입체도형의 전체 부피는 몇 cm³인가요? (한 개의 부피에 주의하세요!)',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        '한 모서리가 2 cm인 정육면체 1개의 부피 = 2 × 2 × 2 = 8 cm³; 전체 부피 = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: '한 모서리가 2 cm인 정육면체의 부피를 2 또는 4 cm³로 잘못 계산함' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(풀이 과정 쓰기) 한 모서리가 ' + side + ' cm인 정육면체 쌓기나무를 2×2 격자 판 위에 위로 쌓아 올렸습니다. 네 칸에 쌓은 쌓기나무의 개수는 각각 ' + a + ' 개, ' + b + ' 개, ' + c + ' 개와 ' + d + ' 개입니다. 전체 입체도형의 부피는 몇 세제곱센티미터인가요?',
        ans + ' 세제곱센티미터', [sum + ' 세제곱센티미터', (sum * side) + ' 세제곱센티미터', (ans + unitVol) + ' 세제곱센티미터'],
        '전체 개수 = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' 개; 1개의 부피 = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³; 전체 부피 = ' + sum + ' × ' + unitVol + ' = ' + ans + ' 세제곱센티미터.',
        { mode: 'word', trap: '여러 칸에 쌓은 개수를 구한 뒤 1개의 부피를 곱해야 함' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(풀이 과정 쓰기) 민수는 현재 ' + have + ' 개의 1 cm³ 나무 블록을 가지고 있으며, 부족한 블록을 더 사서 속이 꽉 찬 3 cm × 3 cm × 3 cm 크기의 큰 정육면체를 만들려고 합니다. 블록 한 개의 가격이 ' + price.toFixed(1) + ' 원이라면, 최소 얼마를 내야 하나요?',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        '큰 정육면체를 만들려면 모두 3 × 3 × 3 = 27개가 필요하므로, 더 사야 할 블록은 27 - ' + have + ' = ' + need + ' 개; 비용 = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' 원입니다.',
        { mode: 'word', trap: '정육면체를 채우는 데 부족한 개수를 먼저 구한 뒤 한 개 가격을 곱해야 함' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, '그림을 보고 이 직육면체의 부피를 구하세요:',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        '직육면체의 부피 = 가로 × 세로 × 높이 = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, '정육면체 선물 상자의 한 모서리의 길이가 ' + s + ' cm일 때, 이 상자의 부피는 몇 cm³인가요?',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        '정육면체의 부피 = 한 모서리의 길이 × 한 모서리의 길이 × 한 모서리의 길이 = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³(겉넓이 6×(한 모서리의 길이)² 또는 한 모서리의 길이×3으로 잘못 계산하지 마세요!).',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, '직육면체 물통의 밑넓이가 ' + baseA + ' cm²이고, 높이는 ' + Hh + ' cm일 때, 이 상자의 부피는 몇 cm³인가요?',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        '부피 = 밑넓이 × 높이 = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, '직육면체 나무 상자의 부피가 ' + vol + ' cm³이고, 가로는 ' + L + ' cm, 세로는 ' + W + ' cm일 때, 높이는 몇 cm인가요?',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        '높이 = 부피 ÷ 가로 ÷ 세로 = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, '직육면체 쌓기나무의 부피가 ' + vol + ' cm³이고, 밑넓이는 ' + baseA + ' cm²일 때, 높이는 몇 cm인가요?',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        '높이 = 부피 ÷ 밑넓이 = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, '정육면체의 부피가 ' + vol + ' cm³일 때, 한 모서리의 길이는 몇 cm인가요?',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        '식 ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' 이므로 정육면체의 한 모서리의 길이는 ' + s + ' cm입니다(부피를 3으로 나누지 않도록 주의하세요!).', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, '직육면체 컨테이너의 가로가 ' + L + ' 미터, 세로는 ' + W + ' m, 높이 ' + Hh + ' 미터일 때, 부피는 몇 세제곱미터인가요?',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        '부피 = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, '직육면체의 가로가 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + Hh + ' cm일 때, 부피를 구하세요:',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        '부피 = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, '정육면체의 한 면의 넓이가 ' + faceA + ' cm²일 때, 부피는 몇 cm³인가요?',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        '식 ' + s + ' × ' + s + ' = ' + faceA + ' 이므로 한 모서리의 길이는 ' + s + ' cm이고, 부피 = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, '정육면체 가는 한 모서리의 길이가 ' + s + ' cm이고, 직육면체 나의 가로는 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + Hh + ' cm입니다. 두 입체도형의 부피의 차는 몇 cm³인가요?',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        '가 = 6×6×6 = 216 cm³, 나 = 8×5×5 = 200 cm³, 차 = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, '가로가 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + Hh + ' cm인 똑같은 벽돌 2개를 붙였을 때, 전체 부피는 몇 cm³인가요?',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        '벽돌 1개의 부피 = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³, 2개는 모두 ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, '정육면체의 밑면의 둘레가 ' + perim + ' cm일 때, 이 상자의 부피는 몇 cm³인가요?',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        '한 변의 길이 = ' + perim + ' ÷ 4 = ' + s + ' cm이고, 부피 = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, '직육면체 상자 안쪽의 가로가 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + Hh + ' cm일 때, 한 모서리의 길이가 ' + s + ' cm인 정육면체 쌓기나무를 최대 몇 개까지 넣을 수 있나요? (쌓기나무는 자를 수 없습니다.)',
        exact + ' 개', [wrong + ' 개', (nx * ny) + ' 개', (exact + nx) + ' 개'],
        '각 모서리별로 들어가는 개수를 구해야 합니다. 가로에 ' + nx + ' 개(1 cm 남음), 세로에 ' + ny + ' 개, 높이에 ' + nz + ' 개를 넣을 수 있으므로 최대 ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' 개 넣을 수 있습니다(전체 부피로 나누면 안 됩니다!).',
        { mode: 'fill', trap: '정육면체 쌓기나무를 각 모서리별로 채워 넣기' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, '정육면체의 한 모서리의 길이를 처음의 ' + k + ' 배로 늘리면, 부피는 처음의 몇 배가 되나요?',
        mult + ' 배', [k + ' 배', (k * k) + ' 배', (k * 6) + ' 배'],
        '새 부피 = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³이므로 처음의 ' + mult + ' 배입니다!',
        { mode: 'mc', trap: '모서리 길이가 k배가 될 때 부피도 k배만 된다고 잘못 생각함' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, '가로가 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + s + ' cm인 직육면체 나무토막에서 가장 큰 정육면체를 잘라내었을 때, 남은 나무토막의 부피는 몇 cm³인가요?',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        '가장 큰 정육면체의 한 모서리의 길이는 가장 짧은 변인 ' + s + ' cm로 제한되므로 부피 = ' + s + '³ = ' + cube + ' cm³; 남은 부피 = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: '가장 큰 정육면체의 모서리는 가장 짧은 변의 길이로 정함' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, '직육면체 나무 기둥의 가로가 ' + L_m + ' 미터, 세로는 ' + W_cm + ' 센티미터, 높이가 ' + H_cm + ' 센티미터일 때, 부피는 몇 세제곱센티미터인가요?',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' 센티미터이고, 부피 = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: '직육면체 세 모서리의 단위가 통일되지 않음' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, '가로가 ' + (L1 * scale) + ' cm, 세로가 ' + W1 + ' cm, 세로 ' + H1 + ' cm인 직육면체 찰흙을 다시 빚어 가로가 ' + (L2 * scale) + ' cm, 세로가 ' + W2 + ' cm인 직육면체로 만들었을 때, 새 직육면체의 높이는 몇 cm인가요?',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        '부피는 변하지 않으므로 = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³, 새 높이 = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: '부피 보존을 이용해 높이 거꾸로 구하기' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, '뚜껑이 없는 두꺼운 직육면체 나무 상자를 바깥쪽에서 쟀을 때 가로가 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + Hh + ' cm이고, 나무판의 두께는 ' + t + ' cm입니다. 이 나무 상자 안쪽의 들이는 몇 cm³인가요?',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        '안쪽 가로 = ' + L + ' − 2 = ' + inL + ' cm, 안쪽 세로 = ' + W + ' − 2 = ' + inW + ' cm이고, \'뚜껑이 없으므로\' 안쪽 높이는 바닥 두께 1겹만 뺍니다: ' + Hh + ' − 1 = ' + inH + ' cm, 들이 = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: '뚜껑 없는 두꺼운 상자는 높이에서 두께를 1번만 뺌' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(서술형 문제) L자 모양의 속이 찬 돌 조각은 가로가 ' + bigL + ' cm, 세로가 ' + bigW + ' cm, 세로 ' + bigH + ' cm인 큰 직육면체의 윗부분 한쪽에서 가로가 ' + cutL + ' cm, 세로가 ' + bigW + ' cm, 세로 ' + cutH + ' cm인 작은 직육면체를 잘라낸 것으로 볼 수 있습니다. 돌 조각의 부피를 구하세요:',
        ans + ' 세제곱센티미터', [(bigL * bigW * bigH) + ' 세제곱센티미터', (bigL * bigW * bigH + cutL * bigW * cutH) + ' 세제곱센티미터', (ans - cutL * cutH) + ' 세제곱센티미터'],
        '전체에서 빼기: 큰 직육면체 - 잘라낸 작은 직육면체 = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' 세제곱센티미터.',
        { mode: 'word', trap: '복합 입체도형의 채워 빼기 계산' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(서술형 문제) 밑면이 정사각형인 직육면체의 높이를 ' + dh + ' cm만큼 잘라내었더니 한 모서리의 길이가 ' + s + ' cm인 정육면체가 되었습니다. 처음 직육면체의 부피는 몇 세제곱센티미터인가요?',
        origVol + ' 세제곱센티미터', [(s * s * s) + ' 세제곱센티미터', dVol + ' 세제곱센티미터', (origVol + s * s) + ' 세제곱센티미터'],
        '처음 직육면체의 밑면의 한 변의 길이는 모두 ' + s + ' cm이고, 처음 높이 = ' + s + ' + ' + dh + ' = ' + origH + ' cm, 처음 부피 = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' 세제곱센티미터.',
        { mode: 'word', trap: '처음 높이를 먼저 구한 뒤 처음 부피 계산하기' });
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
      return H.mkQ(1, '그림의 정육면체 전개도를 보고, 정육면체로 접었을 때 \'' + letters[2] + '\' 면과 마주 보는 면은 어느 것인가요?',
        letters[4], [letters[0], letters[1], letters[3]],
        '같은 줄에서 한 칸 건너뛴 면이 마주 보는 면입니다. \'' + letters[2] + '"와(과) "' + letters[4] + '\'와(과) \'' + letters[3] + '\'은(는) 한 칸 떨어져 있어 서로 마주 보는 면입니다.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, '그림의 정육면체 전개도를 보고, 정육면체로 접었을 때 \'' + nums[0] + '\' 면과 마주 보는 면은 어느 것인가요?',
        nums[5], [nums[1], nums[2], nums[4]],
        '1-4-1 모양의 전개도에서는 맨 윗줄과 맨 아랫줄에 있는 두 면(' + nums[0] + ' 와(과) ' + nums[5] + ')이 접었을 때 반드시 위아래로 마주 보는 면이 됩니다.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, '정육면체는 모두 몇 개의 면, 몇 개의 모서리, 몇 개의 꼭짓점이 있나요?',
        '면 6개, 모서리 12개, 꼭짓점 8개',
        ['면 6개, 모서리 8개, 꼭짓점 12개', '면 8개, 모서리 12개, 꼭짓점 6개', '면 6개, 모서리 12개, 꼭짓점 6개'],
        '정육면체와 직육면체는 모두 면 6개, 모서리 12개, 꼭짓점 8개가 있습니다.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, '직육면체의 6개의 면에 대한 설명으로 \'옳은\' 것은 어느 것인가요?',
        '마주 보는 2개의 면까지 정사각형일 수 있고, 나머지 4개의 면은 직사각형입니다',
        ['6개의 면이 반드시 모두 서로 다른 직사각형입니다', '정사각형인 면은 최대 1개만 있을 수 있습니다', '딱 4개의 면이 정사각형이고, 2개의 면이 직사각형일 수 있습니다'],
        '직육면체는 6개의 면이 모두 직사각형이거나, 마주 보는 2개의 면이 정사각형이고 4개의 옆면이 합동인 직사각형일 수 있습니다. 만약 4개의 면이 정사각형이라면 반드시 정육면체(6개의 면 모두 정사각형)가 됩니다.', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, '철사를 구부려 한 모서리의 길이가 ' + s + ' 센티미터인 정육면체 틀을 만들려면 철사가 최소 몇 센티미터 필요한가요?',
        (s * 12) + ' 센티미터', [(s * 6) + ' 센티미터', (s * 8) + ' 센티미터', (s * 4) + ' 센티미터'],
        '정육면체에는 길이가 같은 모서리가 12개 있으므로 전체 길이 = ' + s + ' × 12 = ' + (s * 12) + ' 센티미터입니다.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, '빨대와 찰흙으로 가로가 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + Hh + ' cm인 직육면체 모양을 만들 때, 모든 모서리의 길이의 합은 몇 cm인가요?',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        '직육면체는 가로, 세로, 높이 모서리가 각각 4개씩 있으므로 전체 길이 = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['가', '나', '다', '라', '마', '바']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, '그림의 2-3-1 모양 정육면체 전개도를 보고, 정육면체로 접었을 때 \'' + ch[2] + '\' 면과 마주 보는 면은 어느 것인가요?',
        ch[4], [ch[0], ch[1], ch[3]],
        '가운데 가로줄 \'' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + '\'에서 한 칸 건너뛴 \'' + ch[2] + '"와(과) "' + ch[4] + '\'이(가) 서로 마주 보는 면입니다.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['동', '남', '서', '북', '위', '아래']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, '그림은 2-2-2 계단 모양의 정육면체 전개도입니다. 정육면체로 접었을 때 \'' + ch[0] + '\' 면과 마주 보는 면은 어느 것인가요?',
        ch[3], [ch[1], ch[2], ch[5]],
        '계단 모양은 Z자 양끝 짝짓기 방법을 씁니다. \'' + ch[0] + '\'와(과) \'' + ch[3] + '", "' + ch[1] + '\'와(과) \'' + ch[4] + '", "' + ch[2] + '\'와(과) \'' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, '돌리거나 뒤집어서 겹치는 것을 제외하면, 정육면체의 서로 다른 전개도는 모두 몇 가지인가요?',
        '11가지', ['6가지', '8가지', '12가지'],
        '정육면체의 전개도는 모두 11가지입니다: 1-4-1형(6가지), 2-3-1형(3가지), 2-2-2형(1가지), 3-3형(1가지).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, '길이가 ' + tot + ' cm 길이의 철사를 남김없이 구부려 정육면체 틀을 만들었습니다. 이 정육면체의 한 모서리의 길이는 몇 cm인가요?',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        '정육면체는 모서리가 12개이므로 한 모서리의 길이 = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, '정육면체와 직육면체의 관계에 대한 설명으로 \'옳은\' 것은 어느 것인가요?',
        '정육면체는 특별한 직육면체입니다', ['직육면체는 특별한 정육면체입니다', '정육면체의 모서리 수가 직육면체보다 많습니다', '정육면체의 꼭짓점 수가 직육면체보다 적습니다'],
        '정육면체는 직육면체의 모든 조건(직사각형 면 6개, 마주 보는 면의 합동)을 만족하면서 가로 = 세로 = 높이이므로, 정육면체는 특별한 직육면체입니다.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, '대나무 막대로 가로가 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + Hh + ' cm인 직육면체 모양을 만들려면, 세 가지 길이의 대나무 막대가 각각 몇 개씩 필요한가요?',
        '각각 4개씩, 모두 12개', ['각각 2개씩, 모두 6개', '각각 3개씩, 모두 9개', '각각 6개씩, 모두 18개'],
        '직육면체에는 서로 평행한 모서리가 3묶음(가로, 세로, 높이) 있으며, 각 묶음마다 4개씩 있어 모두 12개입니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, '그림은 합동인 정사각형 6개로 이루어져 있습니다. 이 그림을 접어 완전한 정육면체를 만들 수 있나요? 그 이유는 무엇인가요?',
        '만들 수 없습니다. 그림에 2×2 \'밭 전(田) 자 모양\'이 있어 접을 때 면이 겹치기 때문입니다',
        ['만들 수 있습니다. 정사각형이 딱 6개이기 때문입니다', '만들 수 없습니다. 면이 하나 부족합니다.', '만들 수 있습니다. 접으면 1과 6이 서로 마주 봅니다.'],
        '2×2 모양(田자), 오목한 모양(凹자) 또는 한 줄에 5개가 이어진 모양이 있으면 접을 때 반드시 면이 겹쳐서 정육면체로 접을 수 없습니다!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: '2×2(田자) 잘못된 전개도 판별' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, '일반적인 주사위는 마주 보는 두 면의 눈의 수의 합이 항상 7입니다. 주어진 전개도를 보고 ‘?’가 표시된 면에 알맞은 수를 구하세요.',
        '6', ['1', '4', '2'],
        '‘?’와 ‘1’은 가로줄에서 한 칸 떨어져 있어 서로 마주 보는 면이므로 ‘?’ = 7 − 1 = 6입니다.',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: '마주 보는 눈의 합이 7인 주사위 추론' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, '주어진 그림은 ‘뚜껑이 없는’ 정육면체 종이 상자의 전개도(십자 모양 5칸)입니다. 이것을 접었을 때 ‘밑면’(마주 보는 면이 없는 면)은 어느 면일까요?',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' 의 맞은편은 ' + ch[4] + '，' + ch[1] + ' 의 맞은편은 ' + ch[3] + ', 정가운데에 있는 "' + ch[2] + '"은(는) 마주 보는 면이 없으므로 뚜껑이 없는 종이 상자의 밑면입니다!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: '뚜껑 없는 정육면체의 유일한 밑면 찾기' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, '가로 ' + tot + ' cm의 철사로 직육면체 뼈대를 남김없이 만들었습니다. 가로는 ' + L + ' cm, 세로가 ' + W + ' cm일 때, 높이는 몇 cm인가요?',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        '한 묶음(가로+세로+높이) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm, 높이 = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm입니다(가장 흔한 실수: 먼저 4로 나누는 것을 잊어버림!).',
        { mode: 'fill', trap: '직육면체 모서리 총길이로 높이를 구할 때 4로 나누기 누락' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, '가로가 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + Hh + ' cm인 직육면체 선물 상자를 십자 모양으로 끈으로 묶고(밑면과 윗면이 각각 십자 모양), 리본 매듭을 짓는 데 ' + bow + ' cm를 더 사용했습니다. 끈은 모두 몇 cm 필요할까요?',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        '십자 모양으로 묶으면 가로 2개, 세로 2개, 높이 4개를 지납니다! 전체 길이 = 2× ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: '선물 상자 십자 끈 묶기에서 높이를 4번 지남' });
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
      return H.mkQ(2, '주어진 정육면체 전개도를 접어 정육면체를 만들었을 때, "' + ch[0] + '\' 면과 마주 보는 면은 어느 것인가요?',
        ch[3], [ch[1], ch[2], ch[5]],
        '먼저 세로줄의 마주 보는 면을 짝지으면: ' + ch[2] + ' 의 맞은편은 ' + ch[4] + ', 위아래 날개: ' + ch[1] + ' 의 맞은편은 ' + ch[5] + ', 남은 ' + ch[0] + ' 의 맞은편은 반드시 ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Z자 모양으로 꺾어 마주 보는 면 찾기' });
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
      return H.mkQ(3, '(서술형) 가로가 ' + pack[0] + ' cm, 세로가 ' + pack[1] + ' cm, 세로 ' + pack[2] + ' cm인 직육면체 철사 뼈대를 풀어서, 철사를 모두 사용하여 정육면체 뼈대를 다시 만들었습니다. 이 정육면체 뼈대의 부피는 몇 세제곱센티미터일까요?',
        vol + ' 세제곱센티미터', [(pack[0] * pack[1] * pack[2]) + ' 세제곱센티미터', (tot) + ' 세제곱센티미터', (s * s * 6) + ' 세제곱센티미터'],
        '철사의 전체 길이 = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm, 정육면체 한 모서리의 길이 = ' + tot + ' ÷ 12 = ' + s + ' cm, 정육면체의 부피 = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' 세제곱센티미터.',
        { mode: 'word', trap: '모서리 길이의 합 일정(부피 아님)을 이용해 새 부피 구하기' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(서술형) 미술 시간에 가로가 ' + L + ' cm, 세로가 ' + W + ' cm, 세로 ' + Hh + ' cm인 뚜껑이 있는 직육면체 종이 상자를 만들려고 합니다(접착 부분은 제외). 전개도를 자르려면 도화지가 최소 몇 제곱센티미터 필요할까요?',
        surf + ' 제곱센티미터', [(L * W + W * Hh + L * Hh) + ' 제곱센티미터', (L * W * Hh) + ' 제곱센티미터', (surf - L * W) + ' 제곱센티미터'],
        '6개의 면이 둘씩 짝을 이루어 넓이가 같습니다: 겉넓이 = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' 제곱센티미터입니다.',
        { mode: 'word', trap: '직육면체 전개도 겉넓이에서 ×2 누락' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: '삼각', 4: '사각', 5: '오각', 6: '육각', 7: '칠각', 8: '팔각', 9: '구각', 10: '십각' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, '"' + PRISM_NAMES[n] + ' 기둥"에는 꼭짓점이 모두 몇 개 있나요?',
        (2 * n) + ' 개', [(n + 1) + ' 개', (3 * n) + ' 개', (n + 2) + ' 개'],
        'n각기둥은 위아래 밑면에 각각 n개의 꼭짓점이 있으므로 모두 2n = 2 × ' + n + ' = ' + (2 * n) + ' 개의 꼭짓점이 있습니다.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, '"' + PRISM_NAMES[n] + ' 기둥"에는 모서리가 모두 몇 개 있나요?',
        (3 * n) + ' 개', [(2 * n) + ' 개', (n + 2) + ' 개', (3 * n + 1) + ' 개'],
        'n각기둥은 윗면 n개, 아랫면 n개, 옆모서리 n개가 있으므로 모두 3n = 3 × ' + n + ' = ' + (3 * n) + ' 개의 모서리가 있습니다.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, '"' + PRISM_NAMES[n] + ' 기둥"에는 면이 모두 몇 개 있나요?',
        (n + 2) + ' 개', [(n + 1) + ' 개', (2 * n) + ' 개', n + ' 개'],
        'n각기둥은 밑면 2개 + 옆면 n개 = ' + n + ' + 2 = ' + (n + 2) + ' 개의 면이 있습니다.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, '"' + PRISM_NAMES[n] + ' 뿔"에는 꼭짓점이 모두 몇 개 있나요?',
        (n + 1) + ' 개', [(2 * n) + ' 개', n + ' 개', (n + 2) + ' 개'],
        'n각뿔은 밑면의 꼭짓점 n개 + 맨 위의 각뿔의 꼭짓점 1개 = ' + n + ' + 1 = ' + (n + 1) + ' 개의 꼭짓점이 있습니다.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, '"' + PRISM_NAMES[n] + ' 뿔"에는 모서리가 모두 몇 개 있나요?',
        (2 * n) + ' 개', [(3 * n) + ' 개', (n + 1) + ' 개', (2 * n + 1) + ' 개'],
        'n각뿔은 밑면의 변 n개 + 옆모서리 n개 = 2 × ' + n + ' = ' + (2 * n) + ' 개의 모서리가 있습니다.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, '"' + PRISM_NAMES[n] + ' 뿔"에는 면이 모두 몇 개 있나요?',
        (n + 1) + ' 개', [(n + 2) + ' 개', (2 * n) + ' 개', n + ' 개'],
        'n각뿔은 밑면 1개 + 삼각형 모양의 옆면 n개 = ' + n + ' + 1 = ' + (n + 1) + ' 개의 면이 있습니다.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, '직각기둥의 ‘옆면’은 모두 어떤 모양인가요?',
        '직사각형(또는 정사각형)', ['삼각형', '사다리꼴', '원'],
        '직각기둥의 옆면은 모두 직사각형(특별한 경우 정사각형)이고, 모든 각뿔의 옆면은 삼각형입니다.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, '모든 각뿔의 ‘옆면’은 어떤 모양인가요?',
        '삼각형', ['직사각형', '평행사변형', '오각형'],
        '각뿔의 옆면은 모두 한 꼭짓점(각뿔의 꼭짓점)에 모이므로, 모든 옆면은 반드시 삼각형입니다.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, '어떤 각기둥은 면이 모두 ' + (n + 2) + ' 개입니다. 이 도형은 어떤 각기둥일까요?',
        PRISM_NAMES[n] + ' 기둥', [PRISM_NAMES[Math.min(10, n + 1)] + ' 기둥', PRISM_NAMES[n - 1] + ' 기둥', PRISM_NAMES[n] + ' 뿔'],
        '각기둥의 면의 수 = n + 2이므로 밑면의 변의 수 n = ' + (n + 2) + ' − 2 = ' + n + ', 즉 ' + PRISM_NAMES[n] + ' 기둥입니다.', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, '어떤 각뿔은 모서리가 모두 ' + (2 * n) + ' 개입니다. 이 도형은 어떤 각뿔일까요?',
        PRISM_NAMES[n] + ' 뿔', [PRISM_NAMES[Math.min(10, n + 1)] + ' 뿔', PRISM_NAMES[Math.max(3, n - 1)] + ' 뿔', PRISM_NAMES[n] + ' 기둥'],
        '각뿔의 모서리의 수 = 2n이므로 밑면의 변의 수 n = ' + (2 * n) + ' ÷ 2 = ' + n + ', 즉 ' + PRISM_NAMES[n] + ' 뿔입니다.', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, '어떤 각기둥은 면이 모두 ' + (3 * n) + ' 개입니다. 이 각기둥의 밑면은 어떤 다각형일까요?',
        n + ' 각형', [(n + 2) + ' 각형', (n - 1) + ' 각형', (2 * n) + ' 각형'],
        '각기둥의 모서리의 수 = 3n이므로 밑면의 변의 수 = ' + (3 * n) + ' ÷ 3 = ' + n + ', 즉 ' + n + ' 각형입니다.', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, '어떤 각기둥은 면이 모두 ' + (2 * n) + ' 개입니다. 이 도형은 면이 모두 몇 개일까요?',
        (n + 2) + ' 개', [(n + 1) + ' 개', (2 * n) + ' 개', (3 * n) + ' 개'],
        '꼭짓점 = 2n → n = ' + n + ', 면의 수 = n + 2 = ' + (n + 2) + ' 개가 있습니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, '다음 입체도형 중 ‘밑면을 포함한 모든 면’이 삼각형인 것은 무엇인가요?',
        '삼각뿔', ['삼각기둥', '사각뿔', '사각기둥'],
        '삼각뿔은 밑면과 3개의 옆면이 모두 삼각형입니다(삼각형 면이 모두 4개). 사각뿔의 밑면은 사각형이고, 삼각기둥의 옆면은 직사각형입니다.',
        { mode: 'mc', trap: '삼각기둥과 삼각뿔의 면 모양 혼동' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, '다음 중 어떤 각기둥의 전체 모서리 수로도 ‘될 수 없는’ 수는 무엇인가요?',
        bad + ' 개', ['12개', '15개', '18개'],
        '모든 n각기둥의 전체 모서리 수는 3n이므로 반드시 3의 배수여야 합니다. 그런데 ' + bad + ' 은(는) 3으로 나누어떨어지지 않습니다!',
        { mode: 'mc', trap: '각기둥의 모서리 수는 반드시 3의 배수' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, '어떤 입체도형은 면이 ' + v + ' 개이고 꼭짓점이 ' + v + ' 개입니다(면의 수와 꼭짓점의 수가 같습니다). 이 입체도형은 무엇일까요?',
        PRISM_NAMES[v - 1] + ' 뿔', [PRISM_NAMES[v] + ' 뿔', PRISM_NAMES[v - 2] + ' 기둥', PRISM_NAMES[v - 1] + ' 기둥'],
        '면의 수(n+1)와 꼭짓점의 수(n+1)가 같은 것은 각뿔뿐입니다! n = ' + v + ' − 1 = ' + (v - 1) + ' 이므로 ' + PRISM_NAMES[v - 1] + ' 뿔입니다.',
        { mode: 'mc', trap: '각뿔의 면의 수는 꼭짓점의 수와 같음(1을 빼면 밑면의 변의 수)' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? '기둥' : '뿔');
      return H.mkQ(2, '만들기 시간에 고무찰흙 공을 꼭짓점으로, 대나무 막대를 모서리로 사용하여 "' + name + '" 뼈대를 만들려고 합니다. 고무찰흙 공과 대나무 막대는 모두 몇 개 필요할까요?',
        (balls + sticks) + ' 벌의', [sticks + ' 벌의', balls + ' 벌의', (balls + sticks + n) + ' 벌의'],
        name + ' 필요한 고무찰흙 공(꼭짓점) ' + balls + ' 개 + 대나무 막대(모서리) ' + sticks + ' 개 = ' + (balls + sticks) + ' 개 살 수 있습니다.',
        { mode: 'fill', trap: '고무찰흙 공과 대나무 막대의 총개수 묻기' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, '어떤 각기둥의 모서리 수는 꼭짓점의 수보다 ' + n + ' 개 더 많습니다. 이 각기둥은 면이 모두 몇 개일까요?',
        (n + 2) + ' 개', [(n + 1) + ' 개', (2 * n) + ' 개', n + ' 개'],
        '각기둥의 모서리 수 − 꼭짓점의 수 = 3n − 2n = n이므로 n = ' + n + '(' + PRISM_NAMES[n] + ' 기둥), 면의 수 = ' + n + ' + 2 = ' + (n + 2) + ' 개!',
        { mode: 'fill', trap: '모서리와 꼭짓점 수의 차로 밑면 변의 수를 구한 뒤 면의 수 구하기' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, '도형 ' + PRISM_NAMES[n] + ' 기둥과 ' + PRISM_NAMES[n] + ' 뿔의 ‘전체 모서리 수’는 몇 개 차이 나나요?',
        n + ' 개', [(n + 1) + ' 개', (2 * n) + ' 개', (n - 1) + ' 개'],
        PRISM_NAMES[n] + ' 기둥에는 ' + (3 * n) + ' 개의 모서리가 있고, ' + PRISM_NAMES[n] + ' 뿔에는 ' + (2 * n) + ' 개의 모서리가 있으므로 차이는 ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' 개입니다.',
        { mode: 'fill', trap: '각기둥과 각뿔의 모서리 수 공식 혼동' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(서술형) 어떤 각기둥의 꼭짓점의 수, 모서리의 수, 면의 수를 모두 더하면 ' + tot + ' 입니다. 이 입체도형은 몇각기둥이고, 모서리는 모두 몇 개일까요?',
        PRISM_NAMES[n] + ' 기둥, ' + (3 * n) + ' 개의 모서리',
        [PRISM_NAMES[n + 1] + ' 기둥, ' + (3 * (n + 1)) + ' 개의 모서리', PRISM_NAMES[n - 1] + ' 기둥, ' + (3 * (n - 1)) + ' 개의 모서리', PRISM_NAMES[n] + ' 뿔, ' + (2 * n) + ' 개의 모서리'],
        '각기둥의 꼭짓점+모서리+면 = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' 기둥), 모서리의 수 = 3 × ' + n + ' = ' + (3 * n) + ' 개입니다.',
        { mode: 'word', trap: '6n+2를 이용해 각기둥 역추론하기' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(서술형) ' + PRISM_NAMES[n] + ' 뿔의 밑면을 밑면의 크기가 같은 ' + PRISM_NAMES[n] + ' 기둥의 윗면에 빈틈없이 맞붙여 작은 탑을 만들었습니다. 이 작은 탑에서 겉으로 드러난 면은 모두 몇 개이고, 모서리는 모두 몇 개일까요?',
        faces + ' 개의 면, ' + edges + ' 개의 모서리',
        [(2 * n + 3) + ' 개의 면, ' + (5 * n) + ' 개의 모서리', (2 * n + 1) + ' 개의 면, ' + (5 * n) + ' 개의 모서리', (2 * n + 2) + ' 개의 면, ' + edges + ' 개의 모서리'],
        '맞붙인 뒤 겹치는 면 2개가 보이지 않게 되므로: 면의 수 = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' 개, 겹치는 ' + n + ' 개의 밑면 모서리는 한 번만 세므로: 모서리의 수 = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' 개입니다.',
        { mode: 'word', trap: '입체도형 맞붙이기에서 숨겨진 면 빼기와 겹친 모서리 처리' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['북쪽', '북동쪽', '동쪽', '남동쪽', '남쪽', '남서쪽', '서쪽', '북서쪽'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' 원래 "' + DIRS8[start] + '" 쪽을 향하고 있었습니다. 시계 방향으로 90° 돌면 이제 어느 방향을 향하게 될까요?',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        '8방위에서 인접한 한 칸은 45°이므로 시계 방향으로 90° 도는 것은 2칸 도는 것입니다: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' 원래 "' + DIRS8[start] + '" 쪽을 향하고 있었습니다. 시계 반대 방향으로 90° 돌면 이제 어느 방향을 향하게 될까요?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        '시계 반대 방향으로 90° 도는 것은 반대 방향으로 2칸 도는 것입니다: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' 원래 "' + DIRS8[start] + '" 쪽을 향하고 있었습니다. 시계 방향으로 45° 돌면 이제 어느 방향을 향하게 될까요?',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        '45° 돌 때마다 1칸 도는 것이므로, ' + DIRS8[start] + ' 에서 시계 방향으로 1칸 돌면 ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' 원래 "' + DIRS8[start] + '" 쪽을 향하고 있었습니다. 시계 반대 방향으로 45° 돌면 이제 어느 방향을 향하게 될까요?',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '시계 반대 방향으로 45° 도는 것은 반대 방향으로 1칸 도는 것입니다: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' 원래 "' + DIRS8[start] + '" 쪽을 향하고 있었습니다. 시계 방향으로 135° 돌면 이제 어느 방향을 향하게 될까요?',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3칸이므로, ' + DIRS8[start] + ' 에서 시계 방향으로 3칸 가면 ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' 원래 "' + DIRS8[start] + '" 쪽을 향하고 있었습니다. 시계 반대 방향으로 135° 돌면 이제 어느 방향을 향하게 될까요?',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135°는 3칸이므로, ' + DIRS8[start] + ' 에서 시계 반대 방향으로 3칸 가면 ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, '나침반 바늘이 원래 "' + DIRS8[start] + '" 방향을 보고 있다가, 180°(반 바퀴) 회전하면 어느 방향을 가리킬까요?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        '180° 회전은 4칸 도는 것과 같으므로, 정반대인 ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, '\'' + DIRS8[start] + '\'과 정반대인 방향은 무엇인가요?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        '동쪽과 서쪽, 남쪽과 북쪽이 서로 반대이므로 ' + DIRS8[start] + ' 의 반대 방향은 ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + '"' + DIRS8[start] + '" 방향을 보고 있다가, 시계 방향으로 직각 3번(270°) 돌면 지금 어느 방향을 보고 있을까요?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        '시계 방향으로 270°(6칸) 회전하는 것은 시계 반대 방향으로 90°(2칸) 회전하는 것과 같으므로, 결과적으로 바라보는 방향은 ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, '"' + DIRS8[start] + '"에서 시계 방향으로 "' + DIRS8[end] + '"까지 돌면, 모두 몇 도를 회전한 것인가요?',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        '첫날인 ' + DIRS8[start] + ' 에서 시계 방향으로 ' + DIRS8[end] + ' 까지 모두 ' + steps + ' 칸 걸었습니다: ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + '"' + DIRS8[start] + '" 방향을 보고 서 있다가, "' + (right ? '오른쪽' : '왼쪽') + ' 으로 돌기" 구령(90° 회전)을 듣고 돌면 지금 어느 방향을 보게 될까요?',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        '오른쪽으로 돌기 = 시계 방향으로 90° 회전, 왼쪽으로 돌기 = 시계 반대 방향으로 90° 회전이므로, 돌고 난 방향은 ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, '로봇이 원래 "' + DIRS8[start] + '" 방향을 보고 있다가, 시계 방향으로 225° 회전하면 지금 어느 방향을 보고 있을까요?',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5칸이므로, ' + DIRS8[start] + ' 에서 시계 방향으로 5칸 가면 ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, '지도에서 ' + pl[0] + ' 요일 중 ' + pl[1] + ' 의 "' + DIRS8[d] + '"쪽에 있습니다. 그렇다면 ' + pl[1] + ' 요일 중 ' + pl[0] + ' 의 어느 방향에 있나요?',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        '관측 중심을 "' + pl[1] + '"에서 "' + pl[0] + '"(으)로 바꾸면, 방향은 반드시 정반대가 됩니다: ' + DIRS8[d] + ' 의 반대 방향은 ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: '기준점이 서로 바뀌면 방향은 반대가 되어야 함' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' 시계 방향으로 ' + deg + ' ° 회전한 뒤, 지금 "' + DIRS8[end] + '" 방향을 보고 있습니다. 원래 어느 방향을 보고 있었을까요?',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        '원래 방향을 구하려면 \'반대 방향으로 되돌려야\' 합니다: ' + DIRS8[end] + ' 에서 시계 반대 방향으로 ' + deg + '°(' + steps + ' 칸) 되돌아가면 ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: '원래 방향을 거꾸로 추론할 때 반대 방향이 아니라 같은 방향으로 다시 돌림' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' 원래 "' + DIRS8[start] + '" 방향을 보고 있다가, 먼저 시계 방향으로 ' + (s1 * 45) + ' ° 돌고, 다시 시계 반대 방향으로 ' + (s2 * 45) + ' ° 돌았습니다. 마지막으로 어느 방향을 보고 있을까요?',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        '실제 회전 = 시계 방향으로 ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = 시계 방향으로 ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' 칸)이므로, 도착하는 방향은 ' + DIRS8[end] + '。',
        { mode: 'mc', trap: '시계 방향과 시계 반대 방향을 상쇄하지 않고 잘못 더함' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['오른쪽', '남쪽', '북쪽', '서쪽', '동쪽'],
        ['아래쪽', '서쪽', '동쪽', '남쪽', '북쪽']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === '오른쪽'
        ? '특별한 방위표가 있는 지도에서 "북쪽"이 종이의 【오른쪽】을 가리킵니다. 그렇다면 종이의 【아래쪽】은 어느 방향을 나타낼까요?'
        : '특별한 방위표가 있는 지도에서 "북쪽"이 종이의 【아래쪽】을 가리킵니다. 그렇다면 종이의 【오른쪽】은 어느 방향을 나타낼까요?';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        '시계 방향 순서인 "북→동→남→서"에 따라 추론해 봅시다. 북쪽이 오른쪽에 있으면 동쪽은 아래쪽, 남쪽은 왼쪽… 잠깐! 차근차근 다시 확인해 보세요!',
        { mode: 'mc', trap: '위쪽이 북쪽이 아닌 지도에서 방향 추론하기' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, '풍향계가 원래 "' + DIRS8[start] + '" 방향을 가리키고 있다가, 시계 반대 방향으로 ' + deg + ' ° 회전하면 어느 방향을 가리킬까요?',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '에서 시계 반대 방향으로 ' + deg + '°(' + steps + ' 칸) = 시계 방향으로 ' + (360 - deg) + '°(' + (8 - steps) + ' 칸) 회전한 것과 같으므로, 가리키는 방향은 ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: '큰 각도로 시계 반대 방향 회전하기' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, '"' + DIRS8[start] + '"에서 "' + DIRS8[end] + '"(으)로 돌 때, "가장 적은" 각도로 회전하는 방법은 무엇인가요?',
        '에서 시계 반대 방향으로 ' + deg + '°', ['시계 방향으로 ' + deg + '°', '시계 방향으로 ' + (360 - deg) + '°', '에서 시계 반대 방향으로 ' + (360 - deg) + '°'],
        '첫날인 ' + DIRS8[start] + ' 시계 반대 방향으로는 ' + Math.abs(steps) + ' 칸(' + deg + ' °)만 돌면 되므로, 시계 방향 ' + (360 - deg) + ' °보다 더 적습니다!',
        { mode: 'mc', trap: '시계 방향의 큰 각도가 아니라 가장 작은 각도를 선택해야 함' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(문장제) 민수가 ' + pl[0] + ' 에서 출발하여, 먼저 "' + DIRS8[d1] + '" 쪽으로 걸어가 ' + pl[1] + ' 에 도착한 뒤, 다시 "' + DIRS8[d2] + '" 쪽으로 걸어가 ' + pl[2] + ' 에 도착했습니다. 만약 같은 길을 따라 ' + pl[2] + ' 에서 ' + pl[0] + ' (으)로 돌아온다면, 먼저 어느 방향으로 걸어가 ' + pl[1] + ' 에 가고, 다시 어느 방향으로 걸어가 ' + pl[0] + '?',
        '먼저 ' + DIRS8[r2] + ' 으로, 다시 ' + DIRS8[r1],
        ['먼저 ' + DIRS8[r1] + ' 으로, 다시 ' + DIRS8[r2], '먼저 ' + DIRS8[d2] + ' 으로, 다시 ' + DIRS8[d1], '먼저 ' + DIRS8[d1] + ' 으로, 다시 ' + DIRS8[d2]],
        '같은 길을 되돌아올 때는 \'각 구간의 방향을 반대로\' 바꾸어야 할 뿐만 아니라, \'앞뒤 순서도 거꾸로\' 바꾸어야 합니다: ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), 그다음 ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: '돌아오는 길은 방향이 반대이고 순서도 거꾸로 바뀜' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['북쪽으로 2칸 가고, 다시 동쪽으로 2칸 걸어가', '북동쪽', '북서쪽', '남동쪽', '남서쪽'],
        ['남쪽으로 3칸 가고, 다시 서쪽으로 3칸 걸어가', '남서쪽', '남동쪽', '북서쪽', '북동쪽'],
        ['북쪽으로 2칸 가고, 다시 서쪽으로 2칸 걸어가', '북서쪽', '북동쪽', '남서쪽', '남동쪽'],
        ['남쪽으로 2칸 가고, 다시 동쪽으로 2칸 걸어가', '남동쪽', '남서쪽', '북동쪽', '북서쪽']
      ]);
      return H.mkQ(3, '(문장제) 모눈종이 위에서 ' + name + ' 은(는) 출발점 O에서 출발하여, 먼저 ' + pack[0] + ' 도착점 P에 도착했습니다. 도착점 P는 출발점 O의 어느 방향에 있나요? (출발점 O에서 도착점 P를 바라보는 방향을 쓰세요.)',
        pack[1], [pack[2], pack[3], pack[4]],
        '북/남쪽으로 간 칸 수와 동/서쪽으로 간 칸 수가 같으므로 45° 대각선 방향이 됩니다. 따라서 도착점 P는 출발점 O의 ' + pack[1] + '。',
        { mode: 'mc', trap: '"P가 O의 어느 방향인지"와 "O가 P의 어느 방향인지" 구분하기' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['오른쪽', '아래쪽', '동쪽', '남쪽', '서쪽', '북쪽'],
      ['오른쪽', '왼쪽', '남쪽', '동쪽', '서쪽', '북쪽'],
      ['아래쪽', '오른쪽', '서쪽', '동쪽', '남쪽', '북쪽'],
      ['왼쪽', '위쪽', '동쪽', '서쪽', '남쪽', '북쪽']
    ]);
    return H.mkQ(2, '회전한 지도에서 방위표의 "북쪽"이 종이의 【 ' + pack[0] + ' 】을(를) 가리키고 있습니다. 시계 방향 순서인 "북→동→남→서"에 따라 배열할 때, 종이의 【 ' + pack[1] + ' 】은(는) 어느 방향을 나타낼까요?',
      pack[2], [pack[3], pack[4], pack[5]],
      '나침반을 시계 방향으로 짝지어 봅시다(북→동→남→서). 북쪽이 ' + pack[0] + ' 방향을 바라볼 때, ' + pack[1] + ' 은 반드시 ' + pack[2] + '!',
      { mode: 'mc', trap: '위쪽이 북쪽이 아닌 지도에서 시계 방향 짝짓기' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['합창부', '농구부', '코딩반', '미술반', '육상부', '수영부'], 3);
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
    var svg = H.SVG5.compBar(cats, '남학생', v1, '여학생', v2, 50, 10, '사람 수');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, '그림의 겹막대그래프를 보고, "' + d.cats[idx] + '"에 참가한 남학생은 몇 명인가요?',
        d.v1[idx] + ' 명', [d.v2[idx] + ' 명', (d.v1[idx] + d.v2[idx]) + ' 명', (d.v1[idx] + 5) + ' 명'],
        '범례에서 파란색 막대는 남학생을 나타내므로, ' + d.cats[idx] + ' 의 파란색 막대 높이는 ' + d.v1[idx] + ' 명입니다.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, '그림의 겹막대그래프를 보고, "' + d.cats[idx] + '"에 참가한 여학생은 몇 명인가요?',
        d.v2[idx] + ' 명', [d.v1[idx] + ' 명', (d.v1[idx] + d.v2[idx]) + ' 명', (d.v2[idx] + 5) + ' 명'],
        '범례에서 빨간색 막대는 여학생을 나타내므로, ' + d.cats[idx] + ' 의 빨간색 막대 높이는 ' + d.v2[idx] + ' 명입니다.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, '그림의 겹막대그래프를 보고, "' + d.cats[idx] + '"의 남학생과 여학생은 모두 몇 명인가요?',
        sum + ' 명', [Math.abs(d.v1[idx] - d.v2[idx]) + ' 명', d.v1[idx] + ' 명', (sum + 10) + ' 명'],
        d.cats[idx] + ' 합계 = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' 명입니다.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, '그림의 겹막대그래프를 보고, "' + d.cats[idx] + '"의 남학생 수와 여학생 수의 차이는 몇 명인가요?',
        diff + ' 명', [(d.v1[idx] + d.v2[idx]) + ' 명', (diff + 5) + ' 명', Math.max(d.v1[idx], d.v2[idx]) + ' 명'],
        '차이 = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' 명입니다.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, '그림을 보고, 세 동아리의 【남학생】은 모두 몇 명인지 구하세요.',
        s1 + ' 명', [s2 + ' 명', (s1 + s2) + ' 명', (s1 + 10) + ' 명'],
        '세 동아리 남학생 수의 합 = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' 명입니다.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, '그림을 보고, 세 동아리의 【여학생】은 모두 몇 명인지 구하세요.',
        s2 + ' 명', [s1 + ' 명', (s1 + s2) + ' 명', (s2 + 10) + ' 명'],
        '세 동아리 여학생 수의 합 = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' 명입니다.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['월요일', '화요일', '수요일'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, '그림의 겹막대그래프에서 세로 눈금 "큰 눈금 1칸"은 대출 권수 몇 권을 나타내나요?',
        step + ' 권', [(step * 2) + ' 권', (step / 2) + ' 권', (step * 5) + ' 권'],
        '세로 눈금에서 0 다음 눈금이 ' + step + ' 이므로, 큰 눈금 1칸은 ' + step + ' 권입니다.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, '한국어 책', v1, '영어 책', v2, step * 5, step, '권 수') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, '그림을 보고, 【남학생】 수가 가장 많은 동아리는 어느 것인가요?',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], '세 동아리 모두 같습니다'],
        '세 개의 파란색 막대를 비교하면, 가장 높은 막대는 ' + cats[bestIdx] + ' (45명)입니다.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, '남학생', vals, '여학생', v2, 50, 10, '사람 수') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, '그림을 보고, 【전체 학생 수】가 가장 많은 동아리는 어느 것인가요?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], '세 동아리 모두 같습니다'],
        c2[bestIdx] + ' 모두 ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75명으로, 세 개 중 가장 많습니다.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, '남학생', a2, '여학생', b2, 50, 10, '사람 수') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, '그림을 보고, ' + cats[0] + ' 의 남학생은 ' + cats[1] + ' 의 남학생보다 몇 명 더 많은가요?',
        '20명', ['15명', '10명', '70명'],
        cats[0] + ' 남학생 45명 - ' + cats[1] + ' 남학생 25명 = 20명입니다.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, '남학생', v1, '여학생', v2, 50, 10, '사람 수') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, '그림을 보고, 세 동아리에 참가한 남학생과 여학생은 【모두】 몇 명인가요?',
        tot + ' 명', [s1 + ' 명', (tot - s1) + ' 명', (tot + 10) + ' 명'],
        '남학생 총 ' + s1 + ' + 여학생 총 ' + (tot - s1) + ' = ' + tot + ' 명입니다.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, '통계에서 "겹막대그래프"(막대를 나란히 두 개씩 그린 그래프)를 사용하면 일반 막대그래프보다 어떤 점이 가장 좋을까요?',
        '같은 항목 안에서 관련된 두 자료의 차이를 나란히 한눈에 비교할 수 있습니다',
        ['하루 동안 기온이 연속적으로 변하는 모습을 나타낼 수 있습니다', '전체에 대한 각 부분의 중심각 크기를 정확하게 나타낼 수 있습니다', '세로 눈금을 그리지 않아도 됩니다'],
        '겹막대그래프는 두 자료(예: 남학생과 여학생, 1학기와 2학기)를 나란히 비교할 때 알맞습니다. 연속적인 변화는 꺾은선그래프로, 전체에 대한 비율은 원그래프로 나타냅니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, '그림을 보고, 【남학생과 여학생 수의 차이가 가장 큰】 동아리는 어느 것인가요?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], '세 동아리의 차이가 모두 같습니다'],
        c2[bestIdx] + ' 남학생 45명, 여학생 20명으로 차이가 25명이며, 세 동아리 중 차이가 가장 큽니다(가장 높은 막대만 보면 안 됩니다!).',
        { mode: 'mc', svg: H.SVG5.compBar(c2, '남학생', a2, '여학생', b2, 50, 10, '사람 수'), trap: '차이가 가장 큰 것을 고를 때 전체 합계가 가장 큰 것을 잘못 고르기 쉬움' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, '그림을 보고, 남학생과 여학생 수가 【가장 비슷한】 동아리는 어느 것인가요?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], '차이가 없습니다'],
        c2[bestIdx] + ' 남학생과 여학생 수의 차이가 35 - 30 = 5명뿐이므로, 두 막대의 높이가 가장 비슷합니다.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, '남학생', a2, '여학생', b2, 50, 10, '사람 수'), trap: '가장 비슷하다는 것은 두 막대의 높이 차이가 가장 작다는 뜻임' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['4학년 1반', '4학년 2반', '4학년 3반'], ['5학년 1반', '5학년 2반', '5학년 3반'], ['가 모둠', '나 모둠', '다 모둠']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, '그림을 보고, 세 모둠의 【전체 남학생 수】는 【전체 여학생 수】보다 몇 명 더 많은가요?',
        diff + ' 명', [(diff - 5) + ' 명', (diff + 10) + ' 명', (s1 + s2) + ' 명'],
        '남학생 총 ' + v1.join('+') + ' = ' + s1 + ' 명; 여학생은 모두 ' + v2.join('+') + ' = ' + s2 + ' 명; 더 많은 수: ' + s1 + ' − ' + s2 + ' = ' + diff + ' 명입니다.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, '남학생', v1, '여학생', v2, 50, 10, '사람 수'), trap: '전체 합계 비교 시 한 모둠만 빼는 실수' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['사과', '오렌지', '배'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['사과', '망고', '수박'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['포도', '오렌지', '딸기'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, '다음 그림은 과일 가게의 오전과 오후 판매량을 나타낸 겹막대그래프입니다. 하루 전체 "' + set[0][idx] + '"의 총 판매량은 세 가지 과일 하루 총 판매량의 몇 분의 몇인가요? (기약분수로 나타내세요)',
        set[4], set[5],
        '하루 전체 ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' 개; 전체 = ' + tot + ' 개; 차지하는 비율: ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], '오전', set[1], '오후', set[2], 40, 10, '개수'), trap: '오전과 오후 두 구간을 합한 뒤 약분하는 것을 잊음' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['1월', '2월', '3월'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, '그림은 문구점의 1월부터 3월까지 공책(한 권에 ' + p1 + ' 원)과 파일 폴더(한 개에 ' + p2 + ' 원)의 판매량입니다. ' + cats[mIdx] + ' 동안 두 종류의 문구류를 팔아 모두 얼마를 받았나요?',
        rev + ' 원', [((v1[mIdx] + v2[mIdx]) * p1) + ' 원', ((v1[mIdx] + v2[mIdx]) * p2) + ' 원', (rev + 50) + ' 원'],
        cats[mIdx] + ' 공책 ' + v1[mIdx] + ' 권 × ' + p1 + ' 원 = ' + (v1[mIdx] * p1) + ' 원; 파일 폴더 ' + v2[mIdx] + ' 개 × ' + p2 + ' 원 = ' + (v2[mIdx] * p2) + ' 원; 모두 ' + rev + ' 원(단가가 다름에 주의하세요!).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, '공책', v1, '파일', v2, 40, 10, '수량'), trap: '두 막대의 단가가 다르므로 먼저 더한 뒤 곱하면 안 됨' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['수학반', '과학반', '미술반', '음악반', '연극반'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, '그림을 보고 【여학생 수가 남학생 수보다 많은】 반은 모두 몇 개인지 구하고, 이 반들의 여학생은 모두 몇 명인지 구하세요.',
        '2개 반, 모두 ' + sumF + ' 명', ['1개 반, 모두 ' + c + ' 명', '2개 반, 모두 ' + (a + b + c) + ' 명', '3개 반, 모두 ' + (a + b + c) + ' 명'],
        '여학생이 남학생보다 많은 반은 ' + cats[1] + '(' + b + '＞' + v1[1] + '), ' + cats[2] + '(' + c + '＞' + v1[2] + ')로 모두 2개 반이며, 여학생은 모두 ' + b + ' + ' + c + ' = ' + sumF + ' 명입니다.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, '남학생', v1, '여학생', v2, 50, 10, '사람 수'), trap: '조건에 맞는 반만 골라서 더하기' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['1분기', '2분기', '3분기'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(풀이 과정 서술형) 그림은 가, 나 두 지점의 1~3분기 자전거 판매량을 나타낸 것입니다. 나 지점의 분기별 평균 판매량은 가 지점의 분기별 평균 판매량보다 몇 대 더 많나요?',
        dAvg + ' 대', [(dAvg * 3) + ' 대', (dAvg * 2) + ' 대', (baseA + dAvg) + ' 대'],
        '가 지점 총 판매량 = ' + v1.join('+') + ' = ' + s1 + ' 대, 평균 ' + baseA + ' 대; 나 지점 총 판매량 = ' + v2.join('+') + ' = ' + s2 + ' 대, 평균 ' + (baseA + dAvg) + ' 대; 차이 = ' + dAvg + ' 대가 필요합니다.',
        { mode: 'word', svg: H.SVG5.compBar(cats, '가 지점', v1, '나 지점', v2, 50, 10, '판매량(대)'), trap: '분기 수인 3으로 나누지 않고 전체 차이로 잘못 답함: ' + (dAvg * 3) + ' 대' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(풀이 과정 서술형) 그림은 고학년 세 학년의 운동회 참가 남녀 학생 수를 나타낸 것입니다. 학교에서는 3학년을 포함하여 전체 남학생이 모두 ' + target + ' 명 참가할 것으로 예상합니다. 3학년 남학생은 몇 명 참가하나요? (여학생 수를 잘못 더하지 않도록 주의하세요!)',
        need + ' 명', [Math.abs(target - s2) + ' 명', (need + 10) + ' 명', (need + 5) + ' 명'],
        '고학년 남학생 합계 = ' + v1.join(' + ') + ' = ' + s1 + ' 명; 3학년 남학생 = ' + target + ' − ' + s1 + ' = ' + need + ' 명입니다.',
        { mode: 'word', svg: H.SVG5.compBar(cats, '남학생', v1, '여학생', v2, 50, 10, '사람 수'), trap: '그래프에 함정 데이터(여학생 수)가 포함됨' });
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
  B["P5"] = B["P5"] || {};
  var ADDON = {"MATH-P5-01-LARGENUM":[[1,"「600 741 000」을 한글로 읽어서 쓰시오: ______","육억 칠십사만 천",[],"네 자리씩 나누어 읽습니다: 6｜0074｜1000 → 육억 칠십사만 천(한국어 수 읽기에서는 중간이나 끝에 있는 0을 읽지 않으며, 천의 자리의 1은 생략하여 '천'으로 읽습니다). ｜ 채점 기준: 자리 이름(억, 만, 천)을 빠뜨리거나 0을 불필요하게 읽으면 0점.","fill","억의 자리와 만의 자리 사이에 0이 여러 개 있는 큰 수 읽기",null],[1,"「사억 이만 팔천삼백」을 숫자로 쓰시오: ______","400 028 300 (또는 400028300)",[],"억의 단위 4, 만의 단위 0002, 일의 단위 8300을 합쳐 400 028 300으로 씁니다. ｜ 채점 기준: 빈 자리에 0을 하나라도 빠뜨리면 0점.","fill","한글로 읽은 수를 숫자로 쓸 때 만의 단위에 0 세 개 채우기",null],[1,"「이천육만 칠천사」를 숫자로 쓰시오: ______","20 067 004 (또는 20067004)",[],"만의 단위 2006(이천육만), 일의 단위 7004(칠천사)이므로 20 067 004로 씁니다. ｜ 채점 기준: 정답이면 배점.","fill","만의 단위와 일의 단위 모두 중간에 0이 있는 큰 수 쓰기",null],[1,"다음 중 천만의 자리 숫자가 4이고, 만의 자리 숫자가 3인 수는 어느 것입니까?","45 039 000",["4 930 000","38 740 000","4 238 000"],"45 039 000은 여덟 자리 수로 천만의 자리가 4, 백만의 자리가 5, 십만의 자리가 0, 만의 자리가 3입니다. 4 930 000과 4 238 000은 일곱 자리 수(가장 큰 자리가 백만의 자리)입니다. ｜ 채점 기준: 45 039 000을 고르면 정답.","mc","천만의 자리와 만의 자리 이중 자릿값 확인",null],[1,"(a) 84 783 324를 반올림하여 백만의 자리까지 나타내시오: ______; (b) 217 763을 반올림하여 만의 자리까지 나타내시오: ______.","(a) 85 000 000; (b) 220 000",[],"(a) 십만의 자리 숫자 7 ≥ 5이므로 올려서 85 000 000; (b) 천의 자리 숫자 7 ≥ 5이므로 올려서 220 000. ｜ 채점 기준: 각 빈칸 1점; 뒤의 0을 빠뜨리면 안 됩니다(또는 '8500만' / '22만'도 인정).","fill","큰 수를 반올림하여 만의 자리와 백만의 자리까지 나타내기",null],[1,"규칙에 따라 빈칸에 알맞은 수를 쓰시오(모두 맞혀야 배점): 388 000 → 389 000 → ______ → ______ → 392 000","390 000, 391 000",[],"매번 1000씩 커지는 규칙이므로 389 000에서 만의 자리로 받아올림하여 390 000, 391 000이 됩니다. ｜ 채점 기준: 모두 맞혀야 배점.","fill","1000씩 뛰어 세는 큰 수의 규칙",null],[1,"「가장 작은 일곱 자리 홀수」를 한글로 읽어서 쓰시오: ______","백만 일",[],"가장 작은 일곱 자리 수는 1 000 000(짝수)이고, 여기에 1을 더하면 가장 작은 일곱 자리 홀수 1 000 001이 되며 「백만 일」이라고 읽습니다. ｜ 채점 기준: '백만'(짝수)이라고 쓰면 0점.","fill","가장 작은 일곱 자리 홀수 구하여 읽기",null],[2,"다음 8장의 수 카드 「5, 8, 4, 7, 1, 3, 2, 9」 중 7장을 골라 만들 수 있는 가장 큰 일곱 자리 홀수를 쓰시오: ______","9 875 431",[],"일곱 자리 수를 가장 크게 만들려면 앞의 여섯 자리에 가장 큰 숫자 9, 8, 7, 5, 4, 3을 놓고(짝수 2를 버림) 일의 자리에 가장 작은 홀수 1을 놓아야 하므로 9 875 431이 됩니다(1을 버려 만든 9 875 423보다 더 큽니다!). ｜ 채점 기준: 흔한 실수: 습관적으로 가장 작은 숫자 1을 버려 9 875 423으로 쓰는 경우(짝수 2를 버리고 1을 일의 자리에 두면 십의 자리가 3이 되어 더 커진다는 점을 놓침), 0점.","fill","수 카드 8장 중 7장만 골라 가장 큰 일곱 자리 홀수 만들기",null],[2,"「9 999 997」에 적어도 ______을(를) 더해야 여덟 자리 홀수가 됩니다.","4",[],"가장 작은 여덟 자리 수는 10 000 000(짝수)이고, 가장 작은 여덟 자리 홀수는 10 000 001입니다. 10 000 001 - 9 999 997 = 4. ｜ 채점 기준: '홀수' 조건을 놓치고 3이라고 답하면(10 000 000은 짝수) 0점!","fill","자리수가 바뀌면서 여덟 자리 '홀수'가 되는 이중 함정",null],[2,"6자리 주판(235 904를 나타냄)을 자세히 보시오. 이 수에서 만의 자리 숫자가 나타내는 값은 천의 자리 숫자가 나타내는 값의 ______배입니다.","6",[],"만의 자리의 '3'은 30 000을 나타내고, 천의 자리의 '5'는 5000을 나타냅니다. 30 000 ÷ 5000 = 6배입니다! ｜ 채점 기준: '이웃한 자리는 10배 차이'라고 기계적으로 외워 10이라고 답하면 0점!","fill","만의 자리 자릿값이 천의 자리 자릿값의 몇 배인지 구하기(30000÷5000=6배, 10배가 아님!)",{"kind":"abacus_6col","columns":["십만","만","천","백","십","일"],"beads":[2,3,5,9,0,4]}],[2,"갑 회사의 지난해 지출은 635 694원입니다. 반올림하여 「천의 자리」까지 나타냈을 때 갑 회사와 을 회사의 지출이 완전히 같았습니다. 다음 중 을 회사의 실제 지출이 될 수 있는 금액은 어느 것입니까?","636 423원",["635 204원","636 647원","634 780원"],"갑 회사의 635 694를 반올림하여 천의 자리까지 나타내면 636 000입니다. 각 보기를 확인하면 635 204→635 000, 636 647→637 000, 636 423→636 000, 634 780→635 000입니다. ｜ 채점 기준: 636 423원을 고르면 정답.","mc","천의 자리까지 반올림한 어림수가 같은 실제 수 역추론",null],[3,"다음 네 수를 큰 수부터 차례대로 나열하시오(알파벳으로 쓰기, 모두 맞혀야 배점):\nA. 이억 사천만 구   B. 가장 작은 아홉 자리 홀수   C. 231 500 000   D. 구천팔백만","A > C > B > D",[],"숫자로 바꾸어 비교하면 A = 240 000 009, B = 100 000 001, C = 231 500 000, D = 98 000 000이므로 A > C > B > D입니다. ｜ 채점 기준: 모두 맞혀야 배점; 구천팔백만(여덟 자리 수)을 가장 작은 아홉 자리 홀수보다 앞에 두는 실수가 잦습니다.","fill","한글 표기, 숫자 표기, 조건 서술(가장 작은 아홉 자리 홀수) 혼합 크기 비교(모두 맞혀야 배점)",null],[2,"자연수 K의 약수가 1, 5, K로 정확히 3개뿐일 때, K = ______입니다.","25",[],"1과 자기 자신 외에 약수가 5 하나뿐이므로 K = 5 × 5 = 25입니다(약수는 1, 5, 25로 총 3개). ｜ 채점 기준: 정답이면 배점.","fill","약수 복습 추론: 약수가 정확히 3개인 수는 반드시 소수의 제곱",null]],"MATH-P5-02-FRACADD":[[1,"3과 7/9 + 5와 1/4 + 1/2 = ? (답은 기약분수로 나타내시오)","9와 19/36",[],"분모를 36으로 통분하면 3과 28/36 + 5와 9/36 + 18/36 = 8과 55/36 = 9와 19/36입니다. ｜ 채점 기준: 답은 기약대분수로 나타내야 합니다.","fill","이분모 대분수 세 개의 덧셈 통분과 약분",null],[1,"7 - 2와 5/7 - 1/6 = ?","4와 5/42",[],"빼는 두 분수를 먼저 더하면 2와 30/42 + 7/42 = 2와 37/42입니다. 7 - 2와 37/42 = 6과 42/42 - 2와 37/42 = 4와 5/42입니다. ｜ 채점 기준: 정답이면 배점.","fill","자연수에서 두 이분모 분수를 연속으로 빼기",null],[1,"11과 1/4 - 8과 3/8 + 5와 1/2 = ?","8과 3/8",[],"분모를 8로 통분하면 11과 2/8 - 8과 3/8 + 5와 4/8 = (11 - 8 + 5) + (2 - 3 + 4)/8 = 8과 3/8입니다. ｜ 채점 기준: 정답이면 배점.","fill","이분모 대분수의 덧셈과 뺄셈 혼합 계산(받아올림·받아내림)",null],[1,"3과 9/11, 2와 1/2, 2와 3/8 중에서 가장 작은 분수는 ______입니다.","2와 3/8",[],"자연수 부분을 먼저 비교하면 3과 9/11이 가장 큽니다. 다음으로 1/2 (= 4/8)과 3/8을 비교하면 3/8이 더 작으므로 2와 3/8이 가장 작습니다. ｜ 채점 기준: 정답이면 배점.","fill","세 대분수의 크기 비교",null],[1,"형이 총 길이 42 km인 마라톤에 참가했습니다. 첫 번째 급수대까지 15와 5/6 km를 달리고, 두 번째 급수대까지 7과 3/4 km를 더 달렸습니다. 남은 거리는 몇 km입니까?","18과 5/12 km",[],"남은 거리: 42 - 15와 5/6 - 7과 3/4 = 42 - (15와 10/12 + 7과 9/12) = 42 - 23과 7/12 = 18과 5/12 (km)\n답: 남은 거리는 18과 5/12 km입니다. ｜ 채점 기준: 식, 풀이 과정, 기약분수 답과 문장 답이 모두 갖추어져야 합니다.","word","세 구간 거리 뺄셈으로 남은 km 구하기",null]],"MATH-P5-03-FRACMUL":[[1,"6과 2/9 × 1과 3/8 = ? (답은 기약분수로 나타내시오)","8과 5/9",[],"가분수로 고치면 (56/9) × (11/8) = (7/9) × (11/1) = 77/9 = 8과 5/9입니다. ｜ 채점 기준: 흔한 오류: 자연수는 자연수끼리, 분수는 분수끼리 곱하는 경우(6×1 + 2/9×3/8), 0점!","fill","대분수의 곱셈에서 가분수로 변환 후 대각선 약분",null],[1,"5/12 × (3 - 1과 1/5) = ? (답은 기약분수로 나타내시오)","3/4",[],"괄호 안을 먼저 계산하면 3 - 1과 1/5 = 1과 4/5 = 9/5입니다. 5/12 × 9/5 = 9/12 = 3/4입니다. ｜ 채점 기준: 약분하지 않으면(9/12) 감점.","fill","괄호를 먼저 계산한 뒤 분수의 곱셈 하기",null],[2,"소설 한 세트는 상권과 하권 두 권으로 이루어져 있습니다. 상권은 240쪽이고, 하권의 쪽수는 상권의 1과 1/15배입니다. 이 소설 두 권은 「모두」 몇 쪽입니까?","496쪽",[],"두 권 전체: 240 + 240 × 1과 1/15 = 240 + 256 = 496 (쪽) (또는 240 × (1 + 1과 1/15) = 496쪽)\n답: 두 권은 모두 496쪽입니다. ｜ 채점 기준: 하권의 256쪽만 구하고 상권 240쪽을 더하지 않으면 식 오류로 0점.","word","하권이 상권의 1과 1/15배일 때 '두 권 모두'의 쪽수 구하기",null],[2,"종이팩 레몬티 한 팩은 250 mL이고, 페트병 레몬티의 용량은 종이팩 레몬티보다 「9/10만큼 더 많습니다」(즉, 종이팩 용량의 9/10만큼 더 많음). 페트병 레몬티는 ______ mL입니다.","475",[],"250 × (1 + 9/10) = 250 × (19/10) = 475 mL (또는 250 + 250 × 9/10 = 250 + 225 = 475 mL). ｜ 채점 기준: 250 + 9/10 = 250과 9/10 mL로 잘못 계산하면 안 됩니다(기준량 250 mL를 곱하는 것을 누락).","fill","분수 '9/10만큼 더 많다'는 실제 mL가 아니라 비율임",null],[3,"리본 매듭 1개를 만드는 데 리본 1과 1/6 m가 필요합니다. 어머니께는 리본이 12와 1/2 m 있고, 매듭 10개를 만들려고 합니다.\n(a) 가지고 있는 리본이 충분합니까? (충분하다 / 부족하다): ______;\n(b) 그 이유는 무엇입니까? (식을 써서 설명하시오): ______.","(a) 충분하다; (b) 10개를 만드는 데 필요한 리본은 1과 1/6 × 10 = 11과 2/3 m로 12와 1/2 m보다 적기 때문이다(5/6 m가 남는다)",[],"필요한 리본 = (7/6) × 10 = 70/6 = 11과 2/3 m; 11과 2/3 < 12와 1/2이므로 충분합니다. ｜ 채점 기준: 결론과 식의 근거가 완전히 일치해야 만점.","fill","서술형 이유 설명 문제: '충분한가? 그 이유는?'",null],[1,"강아지가 하루에 사료를 1/6 kg씩 먹습니다. 일주일 동안 먹는 사료는 모두 몇 kg입니까? (답은 대분수로 나타내시오)","1과 1/6 kg",[],"일주일은 7일입니다.\n먹은 사료: 1/6 × 7 = 7/6 = 1과 1/6 (kg)\n답: 일주일 동안 먹는 사료는 모두 1과 1/6 kg입니다. ｜ 채점 기준: 가분수 7/6이 아니라 대분수 1과 1/6로 고쳐야 합니다.","word","분수의 곱셈과 일주일(7일) 연계",null],[1,"현미 한 포대의 무게는 2 kg이고, 백미 한 포대의 무게는 현미의 4와 1/2배입니다. 민수네 가족이 지난주에 백미 1/6포대를 먹었다면, 먹은 백미는 ______ kg입니다.","1과 1/2 (또는 1.5)",[],"백미 한 포대의 무게는 2 × 4와 1/2 = 9 kg이고, 먹은 양은 9 × 1/6 = 9/6 = 1과 1/2 kg입니다. ｜ 채점 기준: 약분하지 않으면 감점.","fill","두 단계 분수의 곱셈(백미 무게를 먼저 구한 뒤 먹은 비율 곱하기)",null]],"MATH-P5-04-FRACDIV":[[1,"9/10 ÷ 6 = ? (답은 기약분수로 나타내시오)","3/20",[],"9/10 × 1/6 = (3/10) × (1/2) = 3/20. ｜ 채점 기준: 기약분수로 약분하지 않으면(9/60) 감점.","fill","분수 ÷ 자연수를 역수의 곱으로 바꾸어 약분하기",null],[1,"24 ÷ 3과 3/13 = ? (답은 기약분수로 나타내시오)","7과 3/7",[],"3과 3/13 = 42/13; 24 × (13/42) = (4 × 13) / 7 = 52/7 = 7과 3/7. ｜ 채점 기준: 기약대분수로 나타내야 합니다.","fill","자연수 ÷ 대분수를 가분수의 역수로 바꾸기",null],[1,"3/4 × 2와 2/5 ÷ 6/7 = ? (답은 기약분수로 나타내시오)","2와 1/10",[],"(3/4) × (12/5) × (7/6) = (3 × 12 × 7) / (4 × 5 × 6) = 21/10 = 2와 1/10. ｜ 채점 기준: 기약분수 정답이면 배점.","fill","분수의 곱셈과 나눗셈 혼합(나누는 수만 역수로)",null],[1,"12 ÷ 1과 1/5 ÷ 2와 2/3 = ? (답은 기약분수로 나타내시오)","3과 3/4",[],"12 × (5/6) × (3/8) = 10 × (3/8) = 30/8 = 15/4 = 3과 3/4. ｜ 채점 기준: 두 번째 나누는 수도 역수로 바꾸는 것을 자주 잊습니다.","fill","분수 연속 나눗셈에서 모든 나누는 수를 역수로 바꾸어 곱하기",null],[1,"2와 1/12 × 4/5 + 3과 2/3 ÷ 2와 4/9 = ? (답은 기약분수로 나타내시오)","3과 1/6",[],"왼쪽: (25/12) × (4/5) = 5/3 = 1과 2/3; 오른쪽: (11/3) × (9/22) = 3/2 = 1과 1/2; 합계: 1과 4/6 + 1과 3/6 = 3과 1/6. ｜ 채점 기준: 기약대분수로 나타내야 합니다.","fill","분수의 곱셈·나눗셈과 덧셈 혼합(곱셈·나눗셈 먼저)",null],[1,"「5와 7/10 ÷ 2와 3/4」의 값을 어림하는 데 가장 알맞은 식은 어느 것입니까?","6 ÷ 3",["5 ÷ 2","5 ÷ 3","6 ÷ 2"],"5와 7/10은 6에 가깝고(7/10 > 1/2), 2와 3/4은 3에 가까우므로(3/4 > 1/2) 6 ÷ 3으로 어림하는 것이 가장 알맞습니다. ｜ 채점 기준: 6 ÷ 3을 고르면 정답.","mc","분수의 나눗셈을 자연수로 반올림하여 어림하기",null],[1,"「5/7」을 몇 번 더하면 그 합이 8과 4/7이 됩니까?","12",["4","8","10"],"8과 4/7 = 60/7; (60/7) ÷ (5/7) = 60 ÷ 5 = 12번. ｜ 채점 기준: 12를 고르면 정답.","mc","같은 분수의 덧셈을 나눗셈으로 바꾸기: 5/7이 몇 개 모여 8과 4/7",null],[1,"딸기 한 상자의 무게는 10과 1/2 kg입니다. 점원이 그중 1/2상자를 3묶음으로 똑같이 나누어 담았습니다. 한 묶음의 무게는 몇 kg입니까? (답은 기약분수로 나타내시오)","1과 3/4 kg",[],"한 묶음의 무게: 10과 1/2 × 1/2 ÷ 3 = (21/2) × (1/2) × (1/3) = 7/4 = 1과 3/4 (kg)\n답: 한 묶음의 무게는 1과 3/4 kg입니다. ｜ 채점 기준: 식, 풀이 과정, 기약분수 답과 문장 답이 모두 갖추어져야 합니다.","word","똑같이 나누어 담는 분수의 나눗셈",null],[2,"6/11 ÷ □ = 1/33일 때, □ = ______입니다.","18",[],"나누는 수 = 나누어지는 수 ÷ 몫 = (6/11) ÷ (1/33) = (6/11) × 33 = 6 × 3 = 18. ｜ 채점 기준: (6/11) × (1/33)으로 잘못 계산하면 0점.","fill","분수 나눗셈식에서 모르는 나누는 수 구하기",null],[2,"식료품점에 무게가 같은 쌀국수 3상자가 있으며, 총 무게는 14와 2/5 kg입니다. 쌀국수 한 봉지의 무게가 2/5 kg이라면, 「한 상자」에는 쌀국수가 모두 몇 봉지 들어 있습니까?","12봉지",[],"한 상자의 봉지 수: 14와 2/5 ÷ 3 ÷ 2/5 = (72/5) × (1/3) × (5/2) = 12 (봉지)\n답: 한 상자에는 쌀국수가 모두 12봉지 들어 있습니다. ｜ 채점 기준: 3으로 나누는 것을 빠뜨려 3상자 전체인 36봉지를 구하는 실수가 잦습니다(식 오류로 0점!).","word","3상자 총 무게에서 '1상자'의 봉지 수 구하는 두 단계 나눗셈",null],[2,"직원이 간장 3과 4/5 L를 용량이 각각 3/8 L인 병에 나누어 담으려고 합니다. 「최대」 몇 병까지 가득 채울 수 있습니까?","10병",["9병","11병","12병"],"(3과 4/5) ÷ (3/8) = (19/5) × (8/3) = 152/15 = 10과 2/15 (병); 남는 양은 한 병을 채우지 못하므로 최대 10병까지 가득 채울 수 있습니다. ｜ 채점 기준: 10병을 고르면 정답.","mc","분수 나눗셈의 버림(최대 몇 병까지 가득 채울 수 있는가)",null],[2,"수조의 용량은 30 L이고, 양동이 하나에는 물을 최대 8과 1/2 L까지 담을 수 있습니다. 빈 수조를 양동이로 물을 길어 가득 채우려면 「적어도」 몇 번 길어 와야 합니까?","4번",[],"30 ÷ 8과 1/2 = 30 × (2/17) = 60/17 = 3과 9/17 (번)\n3번으로는 가득 채울 수 없으므로 적어도 4번 길어 와야 합니다.\n답: 적어도 4번 길어 와야 합니다. ｜ 채점 기준: 3과 9/17번 또는 3번이라고 쓰면 답 감점.","word","분수 나눗셈의 올림(적어도 몇 통/몇 번 필요한가)",null],[3,"어머니께서 두유 2와 1/2 L를 용량이 각각 4/5 L인 병에 나누어 담으셨습니다:\n(a) 최대 ______병까지 가득 채울 수 있습니다;\n(b) 가득 채우고 남은 두유는 ______ L입니다;\n(c) 어머니께서 「한 병을 더 가득 채우려면」 두유를 적어도 ______ L 더 부어야 합니다.","(a) 3; (b) 1/10; (c) 7/10",[],"(a) (5/2) ÷ (4/5) = 25/8 = 3과 1/8병이므로 최대 3병 가득 채울 수 있음;\n(b) 남은 두유 = 2와 1/2 - 3 × (4/5) = 5/2 - 12/5 = 1/10 L(주의: 1/8 L가 아닙니다! 1/8은 '1/8병'을 뜻함);\n(c) 부족한 양 = 4/5 - 1/10 = 8/10 - 1/10 = 7/10 L. ｜ 채점 기준: (b)에서 '남은 몇 분의 몇 병'과 '남은 몇 분의 몇 L'를 혼동하여 1/8 L라고 답하는 최다 오답 주의(0점!).","fill","최고난도 함정: 분수 나눗셈의 실제 남은 양과 '한 병 더 채우기 위해 필요한 양'",null],[3,"민준이는 숙제를 하는 데 1과 3/4시간이 걸렸습니다. 오후 4:00(`4:00 p.m.`)에 숙제를 시작했다면, 끝낸 시각은 ______입니다. (「24시간제」로 쓰시오)","17:45",[],"1과 3/4시간 = 1시간 45분; 4:00 p.m. = 16:00; 16:00 + 1시간 45분 = 17:45. ｜ 채점 기준: 24시간제로 바꾸지 않거나(5:45 p.m.) 3/4시간을 34분 또는 75분으로 잘못 계산하면 0점.","fill","분수 시간을 분으로 환산 + 12시간제를 24시간제로 변환",null],[1,"나눗셈의 몫을 기약분수로 나타내시오: (a) 4 ÷ 12 = ______; (b) 16 ÷ 14 = ______ (기약대분수로 나타내기).","(a) 1/3; (b) 1과 1/7",[],"(a) 4/12 = 1/3; (b) 16/14 = 8/7 = 1과 1/7. ｜ 채점 기준: 기약분수로 약분하지 않으면 감점.","fill","두 자연수의 나눗셈의 몫을 기약분수로 나타내기",null],[1,"5학년 1반에는 남학생이 14명, 여학생이 16명 있습니다.\n(a) 여학생 수는 남학생 수의 ______배입니다(기약대분수);\n(b) 남학생은 전체 학생 수의 ______을(를) 차지합니다(기약분수).","(a) 1과 1/7; (b) 7/15",[],"(a) 16 ÷ 14 = 1과 1/7배; (b) 전체 학생 수는 14 + 16 = 30명이므로 남학생은 14/30 = 7/15입니다. ｜ 채점 기준: 각 빈칸 1점; 기약분수로 약분하지 않으면 감점.","fill","남학생이 전체 학생의 몇 분의 몇인지 구하기(전체 인원을 먼저 구하고 약분)",null],[2,"어머니께서 젤리 2와 5/8 kg을 7봉지로 똑같이 나누셨습니다. 동생이 그중 한 봉지를 가져가서 「절반」을 먹었습니다. 동생이 먹은 젤리는 ______ kg입니다. (기약분수로 나타내시오)","3/16",[],"한 봉지의 무게: 2와 5/8 ÷ 7 = (21/8) × (1/7) = 3/8 kg; 절반 = (3/8) × (1/2) = 3/16 kg. ｜ 채점 기준: '절반' 계산을 빠뜨려 3/8만 쓰면 0점.","fill","분수 나눗셈 두 단계: 7등분한 뒤 그중 '절반' 먹기",null],[2,"아버지 자동차의 연료 탱크에 휘발유가 33과 1/2 L 들어 있습니다. 매일 회사를 왕복하는 데 휘발유 3과 3/10 L가 필요합니다. 연료 탱크의 휘발유로 회사를 최대 ______번 왕복할 수 있습니다.","10",[],"(33과 1/2) ÷ (3과 3/10) = (67/2) × (10/33) = 335/33 = 10과 5/33 (번); 남는 휘발유로는 한 번 더 왕복할 수 없으므로 최대 10번입니다. ｜ 채점 기준: 정답이면 배점.","fill","왕복 연료량 나눗셈 버림(최대 몇 번 왕복 가능한가)",null]],"MATH-P5-07-DECMUL":[[1,"1.06 × 3.2 = ?","3.392",[],"106 × 32 = 3392; 두 수의 소수 자릿수가 2 + 1 = 3자리이므로 소수점을 찍으면 3.392입니다. ｜ 채점 기준: 정답이면 배점.","fill","소수 두 자리 수 × 소수 한 자리 수의 소수점 위치 잡기",null],[1,"0.02 × 0.05 = ?","0.001",[],"2 × 5 = 10; 두 수의 소수 자릿수가 2 + 2 = 4자리이므로 먼저 0.0010으로 쓴 뒤 끝자리 0을 생략하여 0.001이 됩니다. ｜ 채점 기준: 0.01 또는 0.0001로 잘못 쓰기 쉬움(0점).","fill","소수의 곱셈에서 앞쪽에 0 채우기 및 끝자리 0 생략하기",null],[1,"24.8 × 25 = ?","620",[],"24.8을 6.2 × 4로 가르면 6.2 × (4 × 25) = 6.2 × 100 = 620입니다. ｜ 채점 기준: 끝자리 .0을 생략하여 자연수 620으로 써야 합니다.","fill","소수 × 25에서 4를 갈라 100을 만드는 간편 계산",null],[1,"8.3 × 0.14 = ? (답은 반올림하여 소수 첫째 자리까지 나타내시오)","1.2",[],"8.3 × 0.14 = 1.162; 소수 첫째 자리까지 반올림하려면 소수 둘째 자리 숫자 6 ≥ 5이므로 올려서 1.2가 됩니다. ｜ 채점 기준: 반올림하지 않고 1.162로 쓰면 감점.","fill","소수의 곱셈 결과를 반올림하여 소수 첫째 자리까지 나타내기",null],[1,"「21.49 × 9.9」의 값을 어림할 때, 다음 중 가장 알맞은 식은 어느 것입니까?","21 × 10",["21 × 9","22 × 9","22 × 10"],"21.49는 소수 첫째 자리가 4이므로 버려서 약 21이고, 9.9는 소수 첫째 자리가 9이므로 올려서 약 10입니다. 따라서 21 × 10으로 어림하는 것이 가장 알맞습니다. ｜ 채점 기준: 21 × 10을 고르면 정답.","mc","소수의 곱셈 어림하기",null],[1,"공예실에 원래 리본이 5롤 있었고, 한 롤의 길이는 4.83 m입니다. 그중 13.45 m를 사용했다면 남은 리본은 몇 m입니까?","10.7 m",["1.7 m","17.7 m","24.15 m"],"4.83 × 5 - 13.45 = 24.15 - 13.45 = 10.7 m. ｜ 채점 기준: 10.7 m를 고르면 정답.","mc","소수의 곱셈과 뺄셈 응용 문제",null],[2,"건어물 가게에서 진미채를 0.6 kg씩 한 봉지에 담아 판매하며, 1 kg당 가격은 32.4원입니다. 어머니께서 진미채 7봉지를 사셨다면 모두 얼마를 내야 합니까? (답은 반올림하여 소수 첫째 자리까지 나타내시오)","136.1원",[],"내야 할 금액: 32.4 × 0.6 × 7 = 19.44 × 7 = 136.08 (원) ≈ 136.1 (원)\n답: 모두 약 136.1원을 내야 합니다. ｜ 채점 기준: 식이 정확하고 최종 결과를 소수 첫째 자리까지 반올림(136.1원)해야 합니다.","word","소수 연속 곱셈으로 총액 구한 뒤 소수 첫째 자리까지 반올림",null],[1,"1.25 × 9 = ?","11.25",[],"125 × 9 = 1125에서 소수 두 자리를 찍으면 11.25입니다(또는 1.25 × 8 + 1.25 = 10 + 1.25 = 11.25). ｜ 채점 기준: 정답이면 배점.","fill","소수와 한 자리 자연수의 곱셈",null]],"MATH-P5-06-DECSHIFT":[[1,"다음 중 계산 결과가 「0.54 × 5.3」과 같은 식은 어느 것입니까?","5.4 × 0.53",["5.4 × 5.3","54 × 5.3","54 × 0.0053"],"0.54 × 5.3은 소수 자릿수가 2 + 1 = 3자리입니다. 5.4 × 0.53 역시 소수 자릿수가 1 + 2 = 3자리이고 유효숫자가 같으므로 곱이 변하지 않습니다. ｜ 채점 기준: 5.4 × 0.53을 고르면 정답.","mc","소수점 이동에 따른 곱의 불변 규칙",null]],"MATH-P5-05-DEC3":[[1,"다음 중 가장 작은 수는 어느 것입니까?","8.523",["8.53","9","8.8"],"일의 자리, 소수 첫째 자리, 소수 둘째 자리를 차례대로 비교하면 8.523 < 8.53 < 8.8 < 9입니다. ｜ 채점 기준: 8.523을 고르면 정답.","mc","소수의 크기 비교(자릿수가 많다고 큰 것이 아님)",null],[2,"형의 몸무게는 59.5997 kg입니다. 형의 몸무게를 반올림하여 「소수 둘째 자리」까지 나타내면 얼마입니까?","59.60 kg",["59 kg","59.59 kg","59.6 kg"],"소수 둘째 자리까지 반올림하려면 소수 셋째 자리 9에서 올림하여 소수 둘째 자리가 9+1=10이 되고, 소수 첫째 자리로 받아올려 6이 됩니다. 이때 정밀도를 나타내기 위해 「소수 둘째 자리의 0을 남겨」 59.60 kg으로 써야 합니다! ｜ 채점 기준: 59.60 kg을 고르면 정답; 59.6 kg을 고르는 것은 대표적인 함정(반올림하여 나타낼 때는 지정된 자리의 0을 생략할 수 없음)!","mc","소수 둘째 자리까지 반올림 시 '끝자리 0을 반드시 유지'하는 필수 규칙!",null],[2,"「42.573」에서 숫자 「5」가 나타내는 값과 숫자 「3」이 나타내는 값의 차는 ______입니다.","0.497",[],"'5'는 소수 첫째 자리이므로 0.5를 나타내고, '3'은 소수 셋째 자리이므로 0.003을 나타냅니다. 차는 0.500 - 0.003 = 0.497입니다. ｜ 채점 기준: 정답이면 배점; 0.5 - 0.3 = 0.2 또는 5 - 3 = 2로 잘못 계산하는 실수가 잦습니다.","fill","소수에서 서로 다른 두 자리의 자릿값의 차(0을 채워 빼기)",null],[2,"양동이의 용량은 2.3 L이고, 안에 이미 물이 1.25 L 들어 있습니다. 1.8 L짜리 생수병의 물을 양동이가 가득 찰 때까지 부었을 때, 생수병에 남은 물은 몇 L입니까?","0.75 L",[],"양동이에 더 필요한 물의 양: 2.3 - 1.25 = 1.05 (L)\n생수병에 남은 물: 1.8 - (2.3 - 1.25) = 1.8 - 1.05 = 0.75 (L)\n답: 생수병에 남은 물은 0.75 L입니다. ｜ 채점 기준: 괄호를 사용한 식 1.8 - (2.3 - 1.25) 또는 두 단계 식을 명확히 써야 합니다.","word","양동이를 가득 채운 뒤 물병에 남은 물의 양 구하기(조건 정리 논리)",null],[3,"누나가 수 카드 「6, 8, 4, 2」와 소수점을 사용하여 「가장 큰 소수 두 자리 수」를 만들고, 남동생이 같은 4장의 수 카드로 「가장 작은 소수 두 자리 수」를 만들었습니다. 두 사람이 만든 수의 차는 ______입니다.","61.56",[],"가장 큰 소수 두 자리 수는 86.42, 가장 작은 소수 두 자리 수는 24.86입니다. 차는 86.42 - 24.86 = 61.56입니다. ｜ 채점 기준: 연속 받아내림이 있는 소수의 뺄셈에서 소수 둘째 자리와 소수 첫째 자리 받아내림을 정확히 확인해야 합니다.","fill","수 카드 4장으로 가장 큰 소수 두 자리 수와 가장 작은 소수 두 자리 수를 만들어 차 구하기",null],[1,"50 - 1.49 = ?","48.51",[],"50.00 - 1.49 = 48.51. ｜ 채점 기준: 정답이면 배점.","fill","자연수에서 소수 두 자리 수 받아내림하여 빼기",null]],"MATH-P5-10-PARAAREA":[[2,"평행사변형의 넓이를 구하시오. 이 평행사변형의 넓이는 ______ cm²입니다.","126",[],"평행사변형의 넓이 = 밑변 × 높이 = 14 × 9 = 126 cm²(빗변 11 cm는 높이가 아니므로 불필요한 정보입니다!). ｜ 채점 기준: 빗변을 곱해 14 × 11 = 154로 답하면 0점.","fill","평행사변형 넓이에서 빗변(옆변) 불필요한 정보 함정",{"kind":"parallelogram_area","baseCm":14,"heightCm":9,"slantCm":11}],[1,"평행사변형의 넓이는 702 m², 높이는 26 m, 빗변의 길이는 30 m입니다. 이에 대응하는 밑변의 길이는 ______ m입니다.","27",[],"밑변 = 넓이 ÷ 높이 = 702 ÷ 26 = 27 m(빗변 30 m는 방해 조건). ｜ 채점 기준: 단위를 빠뜨리거나 잘못 쓰면 감점.","fill","평행사변형의 넓이와 높이로 밑변 역산하기(빗변 함정 포함)",{"kind":"parallelogram_find_base","areaM2":702,"heightM":26,"slantM":30}],[1,"평행사변형의 밑변의 길이는 20 cm, 빗변의 길이는 25 cm, 넓이는 440 cm²입니다. 이 평행사변형의 높이는 몇 cm입니까?","22 cm",["20 cm","25 cm","44 cm"],"높이 = 넓이 ÷ 밑변 = 440 ÷ 20 = 22 cm. ｜ 채점 기준: 22 cm를 고르면 정답.","mc","평행사변형의 넓이와 밑변으로 높이 역산하기",{"kind":"parallelogram_find_h","areaCm2":440,"baseCm":20,"slantCm":25}],[2,"평행사변형의 이웃한 두 변의 길이가 각각 15 cm와 10 cm입니다. 15 cm인 변을 밑변으로 할 때의 높이가 8 cm라면, 10 cm인 변을 밑변으로 할 때의 높이는 ______ cm입니다.","12",[],"먼저 평행사변형의 넓이 = 15 × 8 = 120 cm²; 같은 넓이를 다른 밑변 10 cm로 나누면 대응하는 높이 = 120 ÷ 10 = 12 cm입니다. ｜ 채점 기준: 정답이면 배점; 두 쌍의 밑변과 높이를 이용하는 대표적인 심화 문제!","fill","평행사변형에서 밑변과 높이의 대응 관계: 같은 넓이로 다른 높이 구하기",null],[3,"가로 25 m, 세로 16 m인 직사각형 모양의 잔디밭 한가운데에 위아래 변을 관통하는 폭 3 m의 비스듬한 평행사변형 돌길(밑변 3 m, 수직 높이 16 m)을 만들었습니다. 남은 잔디밭의 전체 넓이는 ______ m²입니다.","352",[],"돌길의 넓이 = 3 × 16 = 48 m²; 왼쪽과 오른쪽의 두 잔디밭을 한쪽으로 붙이면 가로 (25 - 3) = 22 m, 세로 16 m인 직사각형이 되므로 넓이 = 22 × 16 = 352 m²입니다. ｜ 채점 기준: 정답이면 배점.","fill","심화 넓이: 직사각형 안에 평행사변형 길을 낸 나머지 넓이(기울어진 폭이 아니라 밑변과 높이 이용)",null]],"MATH-P5-11-TRIAREA":[[1,"삼각형의 밑변은 16 cm이고 대응하는 높이는 11 cm입니다. 이 삼각형의 넓이는 ______ cm²입니다.","88",[],"삼각형의 넓이 = 밑변 × 높이 ÷ 2 = 16 × 11 ÷ 2 = 88 cm². ｜ 채점 기준: 2로 나누는 것을 잊어 176으로 쓰면 0점.","fill","삼각형의 넓이에서 2로 나누기 누락 주의",{"kind":"triangle_area_basic","baseCm":16,"heightCm":11}],[2,"둔각삼각형을 자세히 보시오. 이 삼각형의 넓이는 ______ cm²입니다.","300",[],"둔각삼각형의 밑변은 실선 부분인 25 cm만 계산합니다(점선 연장선 20 cm를 더하면 안 됩니다!). 넓이 = 25 × 24 ÷ 2 = 300 cm². ｜ 채점 기준: 밑변을 25 + 20 = 45 cm로 잘못 계산하여 540 cm²를 쓰면 0점! 초등 도형에서 가장 유명한 함정입니다.","fill","둔각삼각형의 바깥 높이를 긋기 위한 점선 연장 길이는 밑변에 포함되지 않음!",{"kind":"obtuse_triangle_ext_height","baseCm":25,"extCm":20,"heightCm":24}],[1,"직각삼각형의 세 변의 길이가 각각 6 cm, 8 cm, 10 cm입니다. 이 삼각형의 넓이는 ______ cm²입니다.","24",[],"직각삼각형에서 직각을 낀 두 변(6 cm와 8 cm)이 서로 수직이므로 각각 밑변과 높이가 되며, 빗변 10 cm는 넓이 계산에 쓰이지 않습니다. 넓이 = 6 × 8 ÷ 2 = 24 cm². ｜ 채점 기준: 빗변 10 cm를 사용해 계산하면 0점.","fill","직각삼각형의 직각을 낀 두 변이 밑변과 높이(빗변 함정)",null],[1,"넓이가 108 cm²이고 밑변이 18 cm인 삼각형의 높이는 ______ cm입니다.","12",[],"높이 = 넓이 × 2 ÷ 밑변 = 108 × 2 ÷ 18 = 12 cm. ｜ 채점 기준: 2를 곱하는 것을 잊고 108 ÷ 18 = 6 cm로 계산하는 실수가 가장 많습니다(0점!).","fill","삼각형의 넓이와 밑변으로 높이 역산하기(반드시 먼저 × 2)",null],[1,"두 평행선 사이에 두 삼각형이 있습니다. 두 삼각형의 밑변은 모두 같은 평행선 위에 있고 길이가 12 cm로 같으며, 두 평행선 사이의 거리는 7 cm입니다. 이 두 삼각형의 넓이의 차는 ______ cm²입니다.","0",[],"평행선 사이의 거리는 어디서나 같으므로 두 삼각형은 밑변(12 cm)과 높이(7 cm)가 모두 같아 넓이가 각각 42 cm²로 같습니다. 따라서 차는 0 cm²입니다. ｜ 채점 기준: 정답이면 배점.","fill","밑변과 높이가 같은 두 삼각형의 넓이는 같다는 개념",null]],"MATH-P5-12-TRAPAREA":[[1,"사다리꼴의 윗변이 12 m, 아랫변이 18 m, 높이가 10 m입니다. 이 사다리꼴의 넓이는 ______ m²입니다.","150",[],"사다리꼴의 넓이 = (12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 m². ｜ 채점 기준: 정답이면 배점.","fill","사다리꼴의 넓이 공식 (윗변 + 아랫변) × 높이 ÷ 2",{"kind":"trapezium_area","topM":12,"bottomM":18,"heightM":10}],[1,"오른쪽 도형은 위아래 두 사다리꼴이 가운데 10 cm인 공통 변을 따라 맞붙어 만들어진 것입니다. 위쪽 사다리꼴은 윗변 15 cm, 아랫변 10 cm, 높이 6 cm이고, 아래쪽 사다리꼴은 윗변 10 cm, 아랫변 20 cm, 높이 8 cm입니다. 전체 도형의 넓이는 ______ cm²입니다.","195",[],"위쪽 사다리꼴 = (15+10)×6÷2 = 75 cm²; 아래쪽 사다리꼴 = (10+20)×8÷2 = 120 cm²; 전체 넓이 = 75 + 120 = 195 cm². ｜ 채점 기준: 정답이면 배점.","fill","두 사다리꼴이 위아래로 합쳐진 복합 도형의 넓이",{"kind":"double_trapezium_area","top1":15,"mid":10,"h1":6,"bot2":20,"h2":8}],[2,"오른쪽 도형은 모양과 크기가 완전히 같은 정사각형 두 개를 나란히 붙여 만든 것입니다. 전체 도형의 둘레가 48 cm일 때, 정사각형 「한 개」의 넓이는 몇 cm²입니까?","64 cm²",["36 cm²","128 cm²","144 cm²"],"정사각형 두 개를 나란히 붙이면 바깥 둘레를 이루는 변은 6개입니다(8개가 아님!). 한 변의 길이 = 48 ÷ 6 = 8 cm; 정사각형 한 개의 넓이 = 8 × 8 = 64 cm². ｜ 채점 기준: 64 cm²를 고르면 정답; 8로 잘못 나누어 한 변을 6 cm로 구하면 36 cm²를 고르는 실수를 합니다.","mc","같은 정사각형 두 개를 나란히 붙인 둘레는 변 6개(8개가 아님!)로 넓이 역산",{"kind":"two_squares_perim","totalPerimCm":48}],[2,"오른쪽 도형은 윗변이 14 cm, 아랫변이 38 cm인 사다리꼴입니다. 그림에서 38 cm를 밑변으로 하고 꼭짓점이 윗변 위에 있는 색칠된 삼각형의 넓이는 380 cm²입니다.\n(a) 이 사다리꼴의 높이는 ______ cm입니다;\n(b) 사다리꼴 전체의 넓이는 ______ cm²입니다.","(a) 20; (b) 520",[],"(a) 삼각형과 사다리꼴의 높이가 같습니다: 높이 = 380 × 2 ÷ 38 = 20 cm;\n(b) 사다리꼴의 넓이 = (14 + 38) × 20 ÷ 2 = 52 × 10 = 520 cm². ｜ 채점 기준: 각 빈칸 1점; 단골 출제되는 핵심 도형 문제입니다!","fill","사다리꼴 안의 색칠된 삼각형 넓이로 사다리꼴의 높이와 전체 넓이 역산하기",{"kind":"trapezium_shaded_tri_height","topCm":14,"bottomCm":38,"triAreaCm2":380}],[1,"가로 16 cm, 세로 10 cm인 직사각형 도화지의 아래쪽 변에서 밑변 16 cm, 높이 6 cm인 삼각형 모양을 잘라 내었습니다. 남은 색칠된 부분의 넓이는 ______ cm²입니다.","112",[],"직사각형의 넓이 = 16 × 10 = 160 cm²; 잘라 낸 삼각형 = 16 × 6 ÷ 2 = 48 cm²; 남은 넓이 = 160 - 48 = 112 cm². ｜ 채점 기준: 정답이면 배점.","fill","전체에서 잘라 낸 부분을 빼서 다각형 색칠 부분의 넓이 구하기",{"kind":"rect_minus_tri","rectL":16,"rectW":10,"triBase":16,"triH":6}],[1,"넓이가 120 cm², 높이가 10 cm, 윗변이 9 cm인 사다리꼴의 아랫변의 길이는 ______ cm입니다.","15",[],"윗변 + 아랫변 = 넓이 × 2 ÷ 높이 = 120 × 2 ÷ 10 = 24 cm; 아랫변 = 24 - 9 = 15 cm. ｜ 채점 기준: 정답이면 배점.","fill","사다리꼴의 넓이, 높이, 윗변으로 아랫변 역산하기",null],[2,"모눈종이 위에 화살표 모양(가로 8 cm, 세로 4 cm인 직사각형 몸통에 밑변 8 cm, 높이 5 cm인 삼각형 화살촉이 이어진 도형)이 그려져 있습니다. 전체 화살표 모양의 넓이는 ______ cm²입니다.","52",[],"직사각형 몸통 넓이 = 8 × 4 = 32 cm²; 삼각형 화살촉 넓이 = 8 × 5 ÷ 2 = 20 cm²; 전체 넓이 = 32 + 20 = 52 cm². ｜ 채점 기준: 정답이면 배점.","fill","화살표 복합 도형을 직사각형과 삼각형으로 나누어 넓이 구하기",{"kind":"arrow_polygon_area","rectL":8,"rectW":4,"triBase":8,"triH":5}],[3,"농부가 길이 46 m의 철망을 사용하여 곧은 돌담에 기대어 직각사다리꼴 모양의 텃밭을 만들었습니다(기울어진 옆변이 돌담에 닿고, 철망은 윗변, 아랫변 및 두 변에 수직인 높이를 둘러싸며, 수직 높이는 14 m입니다). 이 텃밭의 넓이는 ______ m²입니다.","224",[],"윗변 + 아랫변 = 46 - 14 = 32 m(윗변과 아랫변 각각의 길이를 알 필요가 없습니다!); 사다리꼴의 넓이 = 32 × 14 ÷ 2 = 224 m². ｜ 채점 기준: '윗변 + 아랫변 = 32'를 통째로 대입하여 바로 구하면 됩니다.","fill","벽에 기대어 만든 사다리꼴 텃밭(전체 울타리 길이에서 높이를 빼서 윗변+아랫변 구하기)",null],[1,"오른쪽 그림에서 점 O는 원의 중심이고, 선분 OE는 길이가 8 cm인 반지름이며, 선분 CF는 원의 중심 O를 지나고 양 끝점이 원 위에 있습니다. 선분 CF의 길이는 ______ cm입니다.","16",[],"원의 중심을 지나고 양 끝점이 원 위에 있는 선분 CF는 지름이므로, 지름 = 반지름 × 2 = 8 × 2 = 16 cm입니다. ｜ 채점 기준: 정답이면 배점.","fill","원의 지름은 반지름의 2배",{"kind":"circle_parts","center":"O","radiusCm":8,"diameterSeg":"CF","radiusSeg":"OE"}],[1,"원의 성질에 대한 설명으로 「옳지 않은」 것은 어느 것입니까?","원 위의 두 점을 이은 선분은 지름보다 길 수 있다",["지름은 원 안에 그을 수 있는 가장 긴 선분이다","한 원 안에는 지름을 무수히 많이 그을 수 있다","반지름 2개의 길이의 합은 지름 1개의 길이와 같다"],"원 위의 임의의 두 점을 이은 선분은 지름보다 길 수 없으므로 '원 위의 두 점을 이은 선분은 지름보다 길 수 있다'가 옳지 않습니다. ｜ 채점 기준: 옳지 않은 설명을 고르면 정답.","mc","지름이 원 안의 가장 긴 선분이라는 개념 판별",null],[1,"직사각형 ABCD 안에 크기가 같은 두 원이 서로 맞닿아 꼭 맞게 나란히 들어 있습니다. 직사각형의 세로 BC의 길이가 12 cm일 때, 직사각형의 가로 AB의 길이는 ______ cm이고, 각 원의 반지름은 ______ cm입니다.","24, 6",[],"직사각형의 세로는 원의 지름(12 cm)과 같으므로 반지름 = 12 ÷ 2 = 6 cm이고, 가로는 지름 2개와 같으므로 12 × 2 = 24 cm입니다. ｜ 채점 기준: 각 빈칸 1점.","fill","직사각형 안에 꼭 맞게 나란히 들어 있는 두 원(가로 = 세로의 2배)",{"kind":"rect_two_circles","rectWidthBC":12}],[1,"윗변이 30 cm, 아랫변이 60 cm, 높이가 30 cm인 사다리꼴 종이에서 오려 낼 수 있는 「가장 큰」 원의 지름은 몇 cm입니까?","30 cm",["15 cm","45 cm","60 cm"],"원의 지름은 사다리꼴의 높이(30 cm)를 넘을 수 없으며 윗변도 30 cm로 충분하므로 가장 큰 원의 지름은 30 cm입니다. ｜ 채점 기준: 30 cm를 고르면 정답.","mc","사다리꼴이나 직사각형에서 오려 낼 수 있는 가장 큰 원의 지름은 가장 짧은 높이/폭에 의해 결정",{"kind":"trapezium_max_circle","topCm":30,"bottomCm":60,"heightCm":30}],[2,"오른쪽 정사각형 안에 크기가 같은 원 4개(2행 × 2열)가 꼭 맞게 들어 있습니다. 각 원의 반지름이 5 cm일 때, 이 정사각형의 넓이는 몇 cm²입니까?","400 cm²",["100 cm²","200 cm²","80 cm²"],"원 하나의 지름 = 5 × 2 = 10 cm; 한 변에 원 2개가 놓이므로 정사각형의 한 변의 길이 = 10 × 2 = 20 cm; 넓이 = 20 × 20 = 400 cm². ｜ 채점 기준: 400 cm²를 고르면 정답; 2를 곱하는 것을 잊고 반지름을 지름으로 착각하면 100 cm²를 고르게 됩니다.","mc","정사각형 안에 꼭 맞게 들어 있는 같은 원 4개(한 변의 길이 = 반지름 4개!)",{"kind":"square_four_circles","radiusCm":5}],[2,"반지름이 4 cm인 원이 비스듬히 놓인 정사각형 ABCD 안에 꼭 맞게 내접해 있습니다(원이 네 변에 모두 닿음). 정사각형 ABCD의 넓이는 ______ cm²입니다.","64",[],"정사각형이 기울어져 있더라도 한 변의 길이는 원의 지름과 같으므로 4 × 2 = 8 cm입니다. 넓이 = 8 × 8 = 64 cm². ｜ 채점 기준: 정답이면 배점.","fill","원에 외접하는 정사각형(기울어진 방향과 무관)의 한 변은 원의 지름과 같음",{"kind":"circle_inscribed_square_outer","radiusCm":4}],[2,"반지름이 각각 15 cm, 10 cm, 5 cm인 크고, 중간이고, 작은 세 원이 서로 바깥쪽에서 맞닿아 있습니다. 세 원의 중심 X, Y, Z를 이어 삼각형 XYZ를 만들었을 때, 삼각형 XYZ의 둘레는 몇 cm입니까?","60 cm",[],"세 변의 길이는 각각 (15+10), (10+5), (15+5)이므로 각 반지름이 두 번씩 더해집니다:\n둘레: (15 + 10 + 5) × 2 = 30 × 2 = 60 (cm)\n답: 삼각형 XYZ의 둘레는 60 cm입니다. ｜ 채점 기준: 식, 단위, 문장 답이 모두 갖추어져야 함; 2를 곱하는 것을 잊어 30 cm로 답하면 감점.","word","서로 외접하는 세 원의 중심을 이은 삼각형의 둘레 = 2(r1+r2+r3)",{"kind":"three_tangent_circles_triangle","r1":15,"r2":10,"r3":5}],[2,"서연이가 컴퍼스를 사용하여 도화지에 지름이 9 cm인 원을 그리려고 합니다. 컴퍼스를 ______ cm만큼 벌려야 합니다.","4.5 (또는 4와 1/2)",[],"컴퍼스를 벌린 길이는 원의 반지름과 같으므로 9 ÷ 2 = 4.5 cm입니다. ｜ 채점 기준: 지름과 반지름을 혼동하여 9 cm라고 쓰면 0점.","fill","컴퍼스를 벌린 길이는 지름이 아니라 '반지름'",null],[3,"오른쪽 그림은 크기가 완전히 같은 원 4개를 한 줄로 나열한 것으로, 이웃한 각 원의 둘레가 바로 옆 원의 중심을 정확히 지납니다. 맨 왼쪽 끝 A부터 맨 오른쪽 끝 B까지의 전체 길이 AB가 80 cm일 때, 각 원의 반지름은 몇 cm입니까?","16 cm",["10 cm","20 cm","12 cm"],"원 4개 사이에는 '중심 사이의 거리'가 3구간(각 1r) 있고, 맨 왼쪽 원의 왼쪽 반지름(1r)과 맨 오른쪽 원의 오른쪽 반지름(1r)을 더하면 AB 전체 길이는 3r + 2r = 5r입니다! 따라서 r = 80 ÷ 5 = 16 cm입니다. ｜ 채점 기준: 16 cm를 고르면 정답; 지름 4개(8r)나 반지름 4개(4r)로 착각하기 쉽습니다!","mc","심화 문제: 이웃한 원이 서로의 중심을 지나며 한 줄로 놓인 같은 원 4개의 전체 길이 = 5r!",{"kind":"four_overlapping_circles_line","count":4,"totalLenCm":80}],[3,"정사각형 안에 큰 원(중심 M)이 꼭 맞게 내접해 있고, 큰 원 안에는 중심 M을 지나는 중간 원(중심 N)이 내접해 있으며, 중간 원 안에는 중심 N을 지나는 작은 원(중심 O)이 내접해 있습니다. 작은 원의 반지름이 3 cm일 때, 이 정사각형의 둘레는 ______ cm입니다.","96",[],"작은 원의 반지름 3 cm → 지름 6 cm = 중간 원의 반지름; 중간 원의 지름 12 cm = 큰 원의 반지름; 큰 원의 지름 24 cm = 정사각형의 한 변의 길이! 정사각형의 둘레 = 24 × 4 = 96 cm입니다. ｜ 채점 기준: 단계별 2배 증가(3→6→12→24→×4=96), 대표적인 심화 도전 문제!","fill","대·중·소 세 원이 단계적으로 2배씩 커지는 관계(작은 원의 지름 = 중간 원의 반지름, 중간 원의 지름 = 큰 원의 반지름)",{"kind":"nested_3_circles_in_square","smallRadiusCm":3}],[1,"모양과 크기가 완전히 같은 「사다리꼴」 두 개를 이어 붙이면 항상 ______을(를) 만들 수 있습니다.","평행사변형",["정사각형","직사각형","마름모"],"사다리꼴 하나를 180° 돌려서 다른 하나의 옆변에 맞추어 붙이면 윗변과 아랫변의 길이가 모두 (윗변+아랫변)으로 같고 서로 평행하므로 반드시 평행사변형이 됩니다(이것이 사다리꼴 넓이 공식의 유도 원리입니다). ｜ 채점 기준: 평행사변형을 고르면 정답.","mc","합동인 사다리꼴 두 개를 붙이면 평행사변형이 됨",null]],"MATH-P5-16-PRISMPYR":[[1,"구의 중심이 점 O이고, A, B, C, D, E는 모두 구의 표면 위의 점입니다. 다음 중 두 점 사이의 거리가 나머지 보기와 「같지 않을 수도 있는」 것은 어느 것입니까?","D와 E",["A와 O","B와 O","C와 O"],"구의 중심 O에서 구의 표면 위의 어느 점까지의 거리든 모두 구의 반지름과 같습니다(OA = OB = OC). 그러나 구의 표면 위의 두 점 D, E 사이의 거리는 위치에 따라 달라지므로 반지름과 같지 않을 수 있습니다. ｜ 채점 기준: D와 E를 고르면 정답.","mc","구의 중심에서 구면의 각 점까지의 거리는 모두 같음(구면 위 두 점 사이의 거리는 다를 수 있음)",{"kind":"sphere_points","center":"O","surfacePoints":["A","B","C","D","E"]}],[1,"구를 가로 방향으로 잘라 세 개의 원 모양 단면 X, Y, Z를 얻었으며, 그중 단면 Y만 구의 중심 O를 지납니다. (a) 넓이가 가장 큰 단면은 어느 것입니까? 단면 ______; (b) 모든 단면의 모양은 ______입니다.","(a) Y; (b) 원",[],"구를 어느 방향으로 잘라도 단면은 항상 원이며, 구의 중심을 지나는 단면의 반지름이 가장 크므로 넓이도 가장 큽니다. ｜ 채점 기준: 각 빈칸 1점.","fill","구의 중심을 지나는 단면의 넓이가 가장 큼",{"kind":"sphere_cross_sections","sections":["X(위쪽)","Y(구의 중심 통과)","Z(아래쪽)"]}],[1,"정육면체는 꼭짓점이 ______개, 면이 ______개, 모서리가 ______개입니다. (모두 맞혀야 배점)","8, 6, 12",[],"정육면체(사각기둥)는 꼭짓점 8개, 정사각형 면 6개, 길이가 같은 모서리 12개를 가집니다. ｜ 채점 기준: 모두 맞혀야 배점.","fill","정육면체의 구성 요소(모두 맞혀야 배점)",null],[1,"육각기둥은 모서리가 ______개, 면이 ______개, 꼭짓점이 ______개입니다.","18, 8, 12",[],"n각기둥: 모서리 = 3n = 18, 면 = n + 2 = 8, 꼭짓점 = 2n = 12. ｜ 채점 기준: 각 빈칸 1점.","fill","육각기둥의 모서리·면·꼭짓점 수 공식(3n, n+2, 2n)",null],[1,"모서리가 12개이고 꼭짓점이 7개인 입체도형의 이름은 ______입니다.","육각뿔",[],"공식으로 확인하면 사각기둥은 모서리가 12개이지만 꼭짓점이 8개이고, 육각뿔은 모서리가 2×6 = 12개, 꼭짓점이 6 + 1 = 7개이므로 육각뿔입니다! ｜ 채점 기준: 직육면체나 정육면체(모서리는 12개지만 꼭짓점이 8개)로 답하면 0점.","fill","모서리 12개와 꼭짓점 7개로 각뿔 이름 역추론하기",null],[1,"똑바로 세워 놓은 원기둥을 「밑면에 평행하게」 가로로 자를 때 생기는 단면은 어떤 평면도형입니까?","원",["직사각형","정사각형","삼각형"],"원기둥을 밑면에 평행하게 가로로 자르면 단면의 크기와 모양이 밑면과 같으므로 원이 됩니다. ｜ 채점 기준: 원을 고르면 정답.","mc","원기둥을 밑면에 평행하게 가로로 자른 단면 모양",null],[1,"원뿔을 밑면에 평행하게 가로로 잘랐을 때 생기는 단면을 원래의 밑면과 비교한 설명으로 옳은 것은 어느 것입니까?","같은 원 모양이지만 단면의 넓이가 더 작다",["같은 원 모양이고 넓이도 같다","삼각형이다","타원이다"],"뿔 모양은 꼭짓점으로 갈수록 좁아지므로 밑면에 평행하게 자른 단면은 밑면과 같은 원 모양이지만 꼭짓점에 가까울수록 넓이가 더 작아집니다. ｜ 채점 기준: '같은 원 모양이지만 단면의 넓이가 더 작다'를 고르면 정답.","mc","원뿔을 가로로 자른 단면은 밑면과 모양은 같지만 넓이가 더 작음",null],[1,"만들기 상자 안에 직사각형 5개와 오각형 2개가 들어 있으며, 이것들은 어떤 입체도형의 모든 면과 정확히 일치합니다. 이 입체도형은 ______입니다.","오각기둥",[],"오각형 2개(밑면) + 직사각형 5개(옆면) = 오각기둥. ｜ 채점 기준: '오각기둥'이라고 정확히 써야 합니다.","fill","평면 조각 7개(직사각형 5개 + 오각형 2개)로 입체도형 역추론하기",null],[1,"직사각형 위에 「직선 한 개」만 그어 자를 때, 다음 중 나올 수 「없는」 도형의 조합은 어느 것입니까?","원 두 개",["삼각형 두 개","직사각형 두 개","삼각형 한 개와 사다리꼴 한 개"],"다각형을 직선으로 자르면 곧은 변으로 이루어진 다각형만 생기며, 곡선이 있는 원은 나올 수 없습니다. 삼각형 두 개(대각선), 직사각형 두 개(변에 평행), 삼각형과 사다리꼴(한 꼭짓점에서 마주 보는 변으로 비스듬히 자르기)은 모두 가능합니다. ｜ 채점 기준: 원 두 개를 고르면 정답.","mc","직선 한 개로 다각형 분할하기",null],[2,"책상 위에 길이가 같은 막대(모서리) 10개와 고무찰흙 공(꼭짓점) 6개가 있습니다. 이 재료들을 사용하여(모두 다 쓰지 않아도 됨) 만들 수 있는 입체도형 뼈대를 모두 고른 것은 어느 것입니까?\nI. 육각뿔  II. 사각뿔  III. 삼각기둥","II와 III만",["I만","II만","I, II, III 모두"],"각 도형에 필요한 재료를 확인하면 I. 육각뿔은 막대 12개, 공 7개 필요(부족!); II. 사각뿔은 막대 8개, 공 5개 필요(충분); III. 삼각기둥은 막대 9개, 공 6개 필요(충분). 따라서 II와 III만 만들 수 있습니다. ｜ 채점 기준: II와 III만을 고르면 정답; 각 도형의 모서리 수와 꼭짓점 수를 먼저 나열해 비교해야 합니다!","mc","막대(모서리)와 공(꼭짓점) 재료 충분성 판단(I/II/III)",null],[2,"정사각뿔을 (a) 밑면에 평행하게 가로로 자르면 단면은 ______ 모양이고; (b) 꼭짓점에서 밑면에 수직으로 내려 자르면 단면은 ______ 모양입니다.","(a) 정사각형 (또는 사각형); (b) 삼각형",[],"정사각뿔의 밑면은 정사각형이므로 밑면에 평행하게 자르면 더 작은 정사각형이 되고, 꼭짓점을 지나 수직으로 자르면 이등변삼각형이 됩니다. ｜ 채점 기준: 각 빈칸 1점.","fill","정사각뿔의 가로 단면과 세로(꼭짓점 통과) 단면의 차이",null]],"MATH-P5-15-CUBENET":[[1,"정사각형 6개로 이루어진 다음 전개도 중 접었을 때 정육면체를 「만들 수 있는」 것은 어느 것입니까?","그림 A",["그림 B","그림 C","그림 D"],"1-4-1 모양은 정육면체로 접을 수 있습니다. 2×2로 4개가 뭉친 모양, 같은 쪽에 면이 몰린 모양, 5개가 한 줄로 이어진 모양은 모두 닫힌 정육면체로 접을 수 없습니다. ｜ 채점 기준: 그림 A를 고르면 정답.","mc","정육면체 전개도 판별(1-4-1 가능; 2×2/같은 쪽 4-2/5연속 불가)",{"kind":"cube_nets_mc","options":[{"label":"A","pattern":"1-4-1","valid":true},{"label":"B","pattern":"2x2_block","valid":false},{"label":"C","pattern":"same_side_4_2","valid":false},{"label":"D","pattern":"five_in_row","valid":false}]}],[1,"완전한 「원기둥」의 전개도를 만들려면 다음 중 어떤 평면도형 조합이 반드시 필요합니까?","직사각형 1개와 크기가 같은 원 2개",["직사각형 1개와 원 1개","부채꼴 1개와 원 1개","직사각형 2개와 원 2개"],"원기둥의 옆면을 펼치면 직사각형 1개가 되고, 위아래 두 밑면은 크기가 완전히 같은 원 2개입니다. ｜ 채점 기준: '직사각형 1개와 크기가 같은 원 2개'를 고르면 정답.","mc","원기둥 전개도의 구성 요소(직사각형 1개 + 합동인 원 2개)",null],[2,"가로 8 cm, 세로 5 cm, 높이 3 cm인 직육면체 모양의 뼈대를 만들려면 철사가 모두 몇 cm 필요합니까?","64 cm",["16 cm","32 cm","120 cm"],"직육면체는 가로, 세로, 높이 모서리가 각각 4개씩 있으므로 전체 길이 = (8 + 5 + 3) × 4 = 16 × 4 = 64 cm입니다. ｜ 채점 기준: 64 cm를 고르면 정답; 오답 보기 120 cm는 부피를 잘못 계산한 값입니다!","mc","직육면체 12개 모서리의 길이의 합 구하기",null],[2,"뚜껑이 없는 직육면체 종이 상자(가로 10 cm, 세로 6 cm, 높이 4 cm)는 면이 모두 ______개이며, 이를 만들려면 10×6 크기의 밑면 1개, 10×4 크기의 옆면 2개와 6×4 크기의 옆면 ______개가 필요합니다.","5, 2",[],"뚜껑이 없는 직육면체는 윗면이 없으므로 면이 총 5개입니다: 밑면 1개(10×6) + 앞뒤 2개(10×4) + 좌우 2개(6×4). ｜ 채점 기준: 각 빈칸 1점.","fill","직육면체 전개도에서 마주 보는 세 쌍의 면 크기 짝짓기",null],[3,"「1-4-1」 모양의 정육면체 전개도(위칸 A, 가운데 줄 왼쪽부터 B, C, D, E, 아래칸 F)를 접어 정육면체를 만들었을 때:\n(a) 면 「A」와 마주 보는 면은 면 ______입니다;\n(b) 면 「B」와 마주 보는 면은 면 ______입니다;\n(c) 면 「C」와 마주 보는 면은 면 ______입니다.","(a) F; (b) D; (c) E",[],"1-4-1 전개도에서는 같은 줄에서 한 칸 건너뛴 면이 서로 마주 봅니다(B와 D, C와 E). 위아래로 튀어나온 A와 F가 서로 윗면과 아랫면으로 마주 봅니다. ｜ 채점 기준: 모두 맞혀야 배점.","fill","정육면체 전개도에서 마주 보는 면 찾기(한 칸 건너뛴 면)",{"kind":"cube_net_opposite_face","pattern":"1-4-1","labels":{"top":"A","row":["B","C","D","E"],"bottom":"F"}}]],"MATH-P5-08-ALGEXPR":[[1,"「y + y + y」를 간단히 나타낸 문자식은 어느 것입니까?","3y",["y + 3","y/3","3 - y"],"같은 문자 y를 3번 더하면 3 × y와 같으며, 문자식에서는 곱셈 기호를 생략하여 3y로 씁니다. ｜ 채점 기준: 3y를 고르면 정답.","mc","문자식 생략: y+y+y = 3y (y+3이 아님)",null],[1,"문자식으로 나타내시오: (a) 냉장고에 탄산음료가 원래 12병 있었는데 아버지와 어머니께서 모두 F병을 마셨습니다. 남은 탄산음료는 ______병입니다; (b) 민수의 저금통은 비어 있으며 매일 m원씩 넣습니다. 5일 뒤에 저금통에 있는 돈은 모두 ______원입니다.","(a) 12 - F; (b) 5m",[],"(a) 원래 양에서 마신 양을 빼면 12 - F; (b) 매일 m원씩 5일이므로 5m. ｜ 채점 기준: 각 빈칸 1점; (a)에 F - 12라고 쓰면 0점; (b)는 곱셈 기호를 생략하여 5m으로 써야 합니다.","fill","일상생활의 뺄셈과 곱셈을 문자식으로 나타내기",null],[1,"다음 중 「6을 y로 나눈 뒤 2를 뺀 값」을 나타낸 문자식은 어느 것입니까?","6/y - 2",["6/(y - 2)","(y - 2)/6","y/6 - 2"],"'6을 y로 나눈 값'은 6/y이고, '그 뒤 2를 뺀 값'은 분수 바깥에서 2를 빼므로 6/y - 2입니다. 6/(y - 2)는 6을 (y - 2)로 나눈 값입니다. ｜ 채점 기준: 6/y - 2를 고르면 정답.","mc","먼저 나누고 빼기 vs 먼저 빼고 나누기(분수 가로선의 괄호 역할)",null],[1,"m이 나타내는 수에 따라 「m / 5」의 식의 값을 구하시오: (a) m = 45일 때, m / 5 = ______; (b) m = 70일 때, m / 5 = ______.","(a) 9; (b) 14",[],"45 ÷ 5 = 9; 70 ÷ 5 = 14. ｜ 채점 기준: 각 빈칸 1점.","fill","문자식에 수를 대입하여 식의 값 구하기",null],[2,"다음 중 「방정식」인 것을 모두 고르시오(해당하는 알파벳을 모두 쓰기, 모두 맞혀야 배점):\nA. 4W < 10   B. 12 ÷ 4 = 3   C. 6B = 2   D. 7 ≠ y/6   E. 5/k - 9   F. 8 = (Q - 3)/2","C, F",[],"방정식은 미지수와 등호('=')를 모두 포함해야 합니다. A와 D는 부등식, B는 미지수가 없고, E는 등호가 없는 문자식입니다. 따라서 C와 F만 방정식입니다! ｜ 채점 기준: 모두 맞혀야 배점; 미지수가 오른쪽에 있는 F를 자주 놓칩니다.","fill","방정식의 정의: '미지수'와 '등호'가 모두 있어야 함(모두 맞혀야 배점)",null],[1,"윗변이 8 cm, 아랫변이 12 cm이고, 두 옆변의 길이가 각각 B cm인 등변사다리꼴이 있습니다. 이 도형의 둘레를 가장 간단한 문자식으로 나타내시오: ______ cm.","20 + 2B (또는 2B + 20)",[],"둘레 = 8 + 12 + B + B = 20 + 2B cm. ｜ 채점 기준: 간단히 정리하지 않거나(8+12+B+B) 옆변 하나를 빠뜨려 20 + B로 쓰면 감점 또는 0점.","fill","등변사다리꼴의 둘레를 문자식으로 나타내기(두 옆변의 합은 2B)",{"kind":"isosceles_trapezium_alg","topCm":8,"bottomCm":12,"legExpr":"B"}],[2,"밑변이 9 m, 높이가 Y m, 빗변이 6 m인 평행사변형이 있습니다. 이 평행사변형의 넓이를 문자식으로 나타내시오: ______ m².","9Y",[],"평행사변형의 넓이 = 밑변 × 높이 = 9 × Y = 9Y m²(빗변 6 m는 불필요한 함정 정보). ｜ 채점 기준: 6Y 또는 54로 쓰면 0점.","fill","문자식으로 평행사변형 넓이 나타내기 + 빗변 함정",{"kind":"parallelogram_alg_area","baseM":9,"heightExpr":"Y","slantM":6}],[2,"선생님께서 병에 들어 있는 종이별 K개를 지수와 친구 3명에게 똑같이 나누어 주셨습니다. 한 사람이 받는 종이별의 수를 문자식으로 나타내면 ______개입니다.","K / 4",[],"지수와 친구 3명을 합하면 모두 1 + 3 = 4명이므로 한 사람이 받는 종이별은 K / 4개입니다. ｜ 채점 기준: 지수 본인을 빠뜨려 K / 3으로 쓰면 0점!","fill","문자식 숨은 인원수: 주인공과 친구 3명(3이 아니라 4로 나누기!)",null],[3,"오늘의 자외선 지수는 P이며, 이는 어제의 정확히 2배입니다. 내일의 예상 지수는 어제보다 3 더 높을 예정입니다. 내일의 예상 자외선 지수를 문자식으로 나타내면 ______입니다.","P / 2 + 3",[],"오늘이 어제의 2배이므로 어제는 P / 2이고, 내일은 어제보다 3 더 높으므로 P / 2 + 3입니다. ｜ 채점 기준: 역방향 배수를 잘못 생각해 2P + 3으로 쓰는 실수가 잦습니다(0점).","fill","오늘의 양으로부터 어제의 양을 역으로 문자식 세우기(2P가 아니라 P÷2)",null],[1,"연필 한 다스에 Y자루가 들어 있습니다. 이 선생님께서 연필 8다스를 사신 뒤 그중 5자루를 학생들에게 나누어 주셨다면, 선생님께 남은 연필은 ______자루입니다.","8Y - 5",[],"8다스는 모두 8Y자루이고, 5자루를 나누어 주었으므로 8Y - 5자루가 남습니다. ｜ 채점 기준: 정답이면 배점.","fill","두 단계 문자식: 한 다스에 Y자루인 연필 8다스를 사서 5자루 나누어 주기",null]],"MATH-P5-09-EQUATION1":[[1,"다음 방정식을 푸시오: (a) 4w = 72, w = ______; (b) y / 12 = 24, y = ______.","(a) 18; (b) 288",[],"(a) w = 72 ÷ 4 = 18; (b) y = 24 × 12 = 288. ｜ 채점 기준: (b)에서 24 ÷ 12 = 2로 잘못 계산하는 실수가 잦습니다(0점).","fill","한 단계 곱셈·나눗셈 방정식 풀기",null],[1,"방정식을 푸시오: y / 24 = 1 / 4, y = ______.","6",[],"양변에 24를 곱하면 y = (1/4) × 24 = 6입니다. ｜ 채점 기준: 정답이면 배점.","fill","분수가 포함된 한 단계 방정식 풀기",null],[1,"다음 방정식을 푸시오: (a) 4H - 22 = 22, H = ______; (b) 2w - 60 = 34, w = ______.","(a) 11; (b) 47",[],"(a) 4H = 22 + 22 = 44, H = 11; (b) 2w = 34 + 60 = 94, w = 47. ｜ 채점 기준: 각 빈칸 1점; (a)에서 22가 두 개 보인다고 서로 지워 0으로 착각하는 실수 주의!","fill","두 단계 방정식 풀기: 상수항을 먼저 옮긴 뒤 계수로 나누기",null],[1,"오빠는 스티커를 k장 가지고 있고, 여동생이 가진 스티커 수는 오빠의 2배보다 5장 더 많습니다. 여동생이 스티커를 31장 가지고 있을 때, 오빠의 스티커 수를 구할 수 있는 방정식은 어느 것입니까?","2k + 5 = 31",["2k - 5 = 31","k/2 - 5 = 31","k/2 + 5 = 31"],"오빠의 2배보다 5장 많으므로 2k + 5이고, 이것이 여동생의 31장과 같으므로 방정식은 2k + 5 = 31입니다. ｜ 채점 기준: 2k + 5 = 31을 고르면 정답.","mc","문장제의 조건에 맞는 방정식 고르기",null],[1,"김 선생님께서 가격이 같은 파일 2개와 30원짜리 볼펜 한 상자를 사고 모두 100원을 냈습니다. 파일 한 개의 가격은 얼마입니까? (반드시 방정식을 세워 푸시오)","35원",[],"파일 한 개의 가격을 y원이라고 하자.\n2y + 30 = 100\n2y = 70\ny = 35\n답: 파일 한 개의 가격은 35원입니다. ｜ 채점 기준: 반드시 미지수를 정하고 방정식을 세워야 하며, 산술식 (100-30)÷2만 쓰면 0점!","word","반드시 방정식으로 풀기(미지수 설정, 식 세우기, 풀기, 답 쓰기)",null],[2,"어머니께서 사탕 한 상자를 사서 유리병 두 개에 똑같이 나누어 담으셨습니다. 그 뒤 누나가 각 유리병에 사탕을 10알씩 더 넣었더니, 각 유리병 안에 사탕이 38알씩 있게 되었습니다. 이 상자에는 원래 사탕이 몇 알 들어 있었습니까? (반드시 방정식을 세워 푸시오)","56알",[],"원래 상자에 들어 있던 사탕을 x알이라고 하자.\nx / 2 + 10 = 38\nx / 2 = 28\nx = 56\n답: 이 상자에는 원래 사탕이 56알 들어 있었습니다. ｜ 채점 기준: 반드시 방정식을 세워야 하며, 풀 때 먼저 10을 뺀 뒤 2를 곱해야 합니다(10에는 2를 곱하지 않고 x+10=76으로 잘못 쓰면 0점).","word","나눗셈이 포함된 두 단계 방정식 문장제(x/2 + 10 = 38)",null],[3,"가로가 y cm, 세로가 7 cm인 직사각형의 둘레가 38 cm입니다. 방정식을 세워 직사각형의 가로 y = ______ cm를 구하시오.","12",[],"방정식: 2(y + 7) = 38 → y + 7 = 19 → y = 12 (cm). ｜ 채점 기준: 방정식 형태가 올바르고 y = 12를 정확히 구하면 배점.","fill","괄호가 있는 두 단계 방정식(2(y + 7) = 38)과 직사각형 둘레 연계",null],[1,"방정식을 푸시오: 5m + 18 = 63, m = ______.","9",[],"5m = 63 - 18 = 45; m = 45 ÷ 5 = 9. ｜ 채점 기준: 정답이면 배점.","fill","두 단계 덧셈 방정식 풀기",null]],"MATH-P5-18-COMPBAR":[[1,"「디저트 가게 1~4월 단팥죽·녹두죽 판매량」 나란히 그린 복식 막대그래프(단팥죽 vs 녹두죽, 단위: 그릇)를 자세히 보시오: 1월(120, 100), 2월(90, 140), 3월(160, 200), 4월(150, 110).\n(a) 3월에 팔린 녹두죽의 양은 ______월의 2배입니다;\n(b) 녹두죽 판매량이 단팥죽보다 적은 달은 ______월과 ______월입니다(모두 맞혀야 배점);\n(c) 1월부터 4월까지 팔린 단팥죽은 모두 ______그릇입니다.","(a) 1; (b) 1, 4; (c) 520",[],"(a) 3월 녹두죽 200그릇은 1월 100그릇의 2배; (b) 1월(100<120)과 4월(110<150); (c) 120+90+160+150 = 520그릇. ｜ 채점 기준: (b)는 모두 맞혀야 배점.","fill","나란히 그린 복식 막대그래프 두 항목 비교",{"kind":"compound_bar_chart","style":"side_by_side","title":"디저트 가게 1~4월 단팥죽·녹두죽 판매량","series":["단팥죽","녹두죽"],"items":[{"label":"1월","v1":120,"v2":100},{"label":"2월","v1":90,"v2":140},{"label":"3월","v1":160,"v2":200},{"label":"4월","v1":150,"v2":110}]}],[1,"「스마트폰 연도별 상·하반기 생산량」 누적 막대그래프(단위: 만 대)를 자세히 보시오: 2021(상40, 하35), 2022(상50, 하0), 2023(상45, 하55), 2024(상60, 하60).\n(a) ______년 하반기에는 이 회사에서 스마트폰을 생산하지 않았습니다;\n(b) 2023년 상반기 생산량은 그해 연간 총생산량의 ______을(를) 차지합니다(기약분수로 나타내기).","(a) 2022; (b) 9/20",[],"(a) 2022년 하반기가 0; (b) 2023년 연간 45 + 55 = 100만 대이므로 상반기는 45/100 = 9/20을 차지합니다. ｜ 채점 기준: (b)를 약분하지 않으면(45/100) 감점.","fill","누적 복식 막대그래프에서 총량과 생산량 0인 연도 읽기",{"kind":"compound_bar_chart","style":"stacked","title":"스마트폰 연도별 상·하반기 생산량(만 대)","series":["상반기","하반기"],"items":[{"label":"2021","v1":40,"v2":35},{"label":"2022","v1":50,"v2":0},{"label":"2023","v1":45,"v2":55},{"label":"2024","v1":60,"v2":60}]}],[1,"「지난달 학교 시설 이용자 수」 나란히 그린 복식 막대그래프를 보고 답하시오: 도서관(남60, 여90), 컴퓨터실(남80, 여70), 음악실(남40, 여50), 강당(남75, 여45).\n(a) 「전체 이용자 수」가 같은 두 시설은 어디와 어디입니까? (모두 맞혀야 배점) ______와(과) ______;\n(b) 도서관을 이용한 여학생 수는 음악실보다 ______명 더 많습니다.","(a) 도서관, 컴퓨터실; (b) 40",[],"(a) 도서관 60+90=150명, 컴퓨터실 80+70=150명으로 두 시설이 같습니다; (b) 90 - 50 = 40명. ｜ 채점 기준: (a)는 모두 맞혀야 배점.","fill","복식 막대그래프에서 남녀를 합하여 총 이용자 수가 같은 시설 찾기",{"kind":"compound_bar_chart","style":"side_by_side","title":"지난달 학교 시설 이용자 수","series":["남학생","여학생"],"items":[{"label":"도서관","v1":60,"v2":90},{"label":"컴퓨터실","v1":80,"v2":70},{"label":"음악실","v1":40,"v2":50},{"label":"강당","v1":75,"v2":45}]}],[1,"식당에서 지난달에 판매한 딤섬은 소형 8588접시, 중형 2262접시, 대형 4896접시, 특대형 6933접시입니다. 각 자료를 모두 「반올림하여 천의 자리까지」 나타낸 뒤, ● 1개가 1000접시를 나타내는 그림그래프를 그릴 때, 소형과 대형을 합쳐 ●를 모두 ______개 그려야 합니다.","14",[],"소형 8588 → 9000(● 9개); 대형 4896 → 5000(● 5개); 합계 9 + 5 = ● 14개. ｜ 채점 기준: 먼저 더한 뒤 반올림하는 것이 아니라 각각 반올림한 후 그림 개수를 세어야 합니다.","fill","자료를 천의 자리까지 반올림하여 그림 1개 = 1000접시인 그림그래프 만들기",null],[1,"점원이 월요일에 8과 1/5시간, 화요일에 7시간, 수요일에 9와 1/10시간 일했습니다. 이 점원은 사흘 동안 하루 평균 몇 시간 일했습니까? (답은 기약분수로 나타내시오)","8과 1/10시간",[],"하루 평균: (8과 1/5 + 7 + 9와 1/10) ÷ 3 = 24와 3/10 ÷ 3 = (243/10) × (1/3) = 81/10 = 8과 1/10 (시간)\n답: 하루 평균 8과 1/10시간 일했습니다. ｜ 채점 기준: 식, 기약분수 답과 문장 답이 모두 갖추어져야 합니다.","word","대분수의 평균(사흘간 근무 시간을 3으로 나누기)",null],[2,"아이스크림 가게 A지점은 10월에 4가지 맛을 판매했습니다: 바닐라 240컵, 초콜릿 310컵, 딸기 190컵, 망고 260컵. B지점은 같은 4가지 맛을 합쳐 총 920컵 판매했습니다.\n(a) A지점은 한 가지 맛당 평균 ______컵을 판매했습니다;\n(b) 두 지점의 10월 총판매량의 차는 ______컵입니다.","(a) 250; (b) 80",[],"(a) A지점 총판매량 = 240+310+190+260 = 1000컵, 한 가지 맛당 평균 1000 ÷ 4 = 250컵; (b) 1000 - 920 = 80컵. ｜ 채점 기준: 각 빈칸 1점.","fill","복식 막대그래프 자료로 A지점 평균 판매량과 두 지점 총판매량 차 구하기",null],[2,"수진이의 기말고사 4과목 성적(각 과목 100점 만점)은 국어 82점, 영어 74점, 수학 91점, 사회·과학 78점입니다. 75~84점이 B등급일 때:\n(a) 수진이가 B등급을 받은 과목은 ______과목입니다;\n(b) 4과목 전체에서 수진이가 깎인 점수는 모두 ______점입니다.","(a) 2; (b) 75",[],"(a) 75~84점 구간에 속하는 과목은 국어(82)와 사회·과학(78)으로 2과목입니다(영어 74점은 75점 미만); (b) 4과목 만점은 400점이고 총점은 82+74+91+78 = 325점이므로 깎인 점수는 400 - 325 = 75점입니다. ｜ 채점 기준: 각 빈칸 1점.","fill","성적 자료와 점수 구간 등급(75~84점) 및 감점 합계 계산",null],[3,"제과점 두 지점에서 지난주에 치즈케이크(조각당 45원)와 망고케이크(조각당 38원)를 판매했습니다. 중앙점은 치즈케이크 60조각, 망고케이크 50조각을 팔았고, 동부점은 치즈케이크 48조각, 망고케이크 65조각을 팔았습니다. 두 지점의 이 두 케이크 총매출의 차는 ______원입니다.","30",[],"중앙점 = 60×45 + 50×38 = 2700 + 1900 = 4600원; 동부점 = 48×45 + 65×38 = 2160 + 2470 = 4630원; 차는 4630 - 4600 = 30원입니다. ｜ 채점 기준: 각각 단가를 곱해 정확히 합한 뒤 빼야 합니다.","fill","복식 막대그래프와 단가를 결합해 두 지점 총매출의 차 구하기",null]],"MATH-P5-17-BEARING":[[2,"수진이가 남동쪽을 바라보고 서 있습니다. 왼쪽으로 직각만큼 돌았을 때, 지금 수진이의 「등 뒤」 방향은 어느 쪽입니까?","남서",["남동","북동","북서"],"남동쪽을 바라보고 왼쪽(반시계 방향)으로 90° 돌면 북동쪽을 바라보게 됩니다. 북동쪽을 바라볼 때 「등 뒤」 방향은 남서쪽입니다! ｜ 채점 기준: 남서를 고르면 정답; '등 뒤'를 놓치면 북동을 고르는 실수를 합니다.","mc","8방위 복습: 직각 회전 후 '등 뒤' 방향 묻기",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P5"][tid] = B["P5"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P5"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "ko") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
