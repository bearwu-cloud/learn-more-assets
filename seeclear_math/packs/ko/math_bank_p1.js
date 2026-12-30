(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['ko']=r.LM_MATH_BANKS_BY_LANG['ko']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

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
      var vals = [tens, ones], lbls = ['십', '일'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || '크레파스') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← 왼쪽</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">오른쪽 →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['일', '월', '화', '수', '목', '금', '토'];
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, '그림의 10칸 상자를 보고, 동그라미가 모두 몇 개인지 구하세요.',
        n + ' 개', [(n + 1) + ' 개', (n - 1) + ' 개', (n - 10) + ' 개'],
        '왼쪽 상자에 10개가 가득 있고, 오른쪽 상자에 ' + (n - 10) + ' 개가 있으므로 모두 ' + n + ' 개입니다.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, '차례대로 세는 규칙에 맞게 빈칸을 채우세요: ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + ', □ 안에 들어갈 수는 얼마인지 구하세요.',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        '1씩 더하며 차례대로 세기: ' + (start + 1) + ' 다음은 ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, '거꾸로 세는 규칙에 맞게 빈칸을 채우세요: ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □에서 □ 안에 들어갈 수를 구하세요.',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        '1씩 빼며 거꾸로 세면 ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, '다음 중 \'홀수\'인 것은 어느 것인지 고르세요.',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        '둘씩 짝지었을 때 1개가 남는 수가 홀수이므로(일의 자리 숫자가 1, 3, 5, 7, 9), ' + odd + ' 은(는) 홀수입니다.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, '다음 중 \'짝수\'인 것은 어느 것인지 고르세요.',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        '둘씩 짝지었을 때 남는 것 없이 딱 떨어지는 수가 짝수이므로(일의 자리 숫자가 0, 2, 4, 6, 8), ' + even + ' 은(는) 짝수입니다.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, '2씩 뛰어 세기: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □에서 □ 안에 들어갈 수를 구하세요.',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        '2씩 더하기: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, '홀수 규칙에 따라 빈칸에 알맞은 수를 넣으세요: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □에서 □ 안에 들어갈 수를 구하세요.',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        '이웃한 홀수는 2씩 커집니다: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, '"' + a + ', ' + b + ', 9, ' + (a - 2) + '" 네 수 중에서 【가장 큰】 수는 어느 것인가요?',
        String(b), [String(a), '9', String(a - 2)],
        '차례대로 셀 때 뒤에 있는 수일수록 크므로 ' + b + ' 이(가) 가장 큽니다.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, '"' + n + '"의 바로 앞과 바로 뒤에 있는 두 수는 각각 무엇인가요?',
        (n - 1) + ' 와(과) ' + (n + 1), [(n - 2) + ' 와(과) ' + (n + 2), n + ' 와(과) ' + (n + 1), (n - 1) + ' 와(과) ' + (n + 2)],
        '바로 앞의 수는 ' + n + ' − 1 = ' + (n - 1) + ', 바로 뒤의 수는 ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, '10이 1개와 1이 ' + u + ' 개인 수는 얼마인가요?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, '수 "20"은 "10"이 몇 개 모인 수인가요?',
        '10이 2개', ['10이 20개', '10이 1개', '10이 10개'],
        '10 + 10 = 20이므로 20은 10이 2개 모인 수입니다.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', '십사', '사십', '일십사', '십일'], ['17', '십칠', '칠십', '일칠', '십일'], ['19', '십구', '구십', '일구', '십이']]);
      return H.mkQ(1, '"' + pack[0] + '"을(를) 한글(수 읽기)로 쓰세요:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' 은(는) "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, '1부터 10까지(1과 10 포함)의 수 중에서 "짝수"는 모두 몇 개인가요?',
        '5개', ['4개', '6개', '10개'],
        '짝수는 2, 4, 6, 8, 10으로 모두 5개입니다!',
        { mode: 'fill', trap: '범위 안의 짝수 중 마지막 수 10을 빠뜨림' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, '15보다 크고 19보다 작은 수 중에서 "홀수"인 수는 무엇인가요?',
        '17', ['16', '18', '15'],
        '15와 19 사이에는 16, 17, 18이 있고, 그중 홀수는 17뿐입니다!',
        { mode: 'fill', trap: '홀수·짝수와 수의 범위 조건 함께 고르기' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '어린이 8명이 아이스크림을 사려고 한 줄로 서 있습니다. 민수는 "다섯째"에 서 있습니다. 민수 【앞】에는 어린이가 몇 명 있나요?',
        '4명', ['5명', '3명', '8명'],
        '다섯째에 서 있다는 것은 앞에 5 − 1 = 4명(첫째, 둘째, 셋째, 넷째)의 어린이가 있다는 뜻입니다!',
        { mode: 'fill', trap: 'N째 앞에 있는 사람 수는 N−1명' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' 명의 어린이가 한 줄로 서 있습니다. 지민이는 앞에서부터 ' + pos + ' 째에 서 있습니다. 지민이 【뒤】에는 어린이가 몇 명 있나요?',
        behind + ' 명', [(behind + 1) + ' 명', (pos - 1) + ' 명', pos + ' 명'],
        '지민이와 지민이 앞의 ' + pos + ' 명을 빼면: ' + tot + ' − ' + pos + ' = ' + behind + ' 명입니다!',
        { mode: 'fill', trap: '줄 뒤의 사람 수 = 전체 수 − 차례' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, '2씩 【거꾸로 세기】: ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □에서 □ 안에 들어갈 수를 구하세요.',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        '거꾸로 셀 때는 매번 2씩 뺍니다: ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (차례로 세며 2씩 더하지 않도록 주의하세요!).',
        { mode: 'fill', trap: '거꾸로 뛰어 세기를 차례로 세기로 착각함' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, '"13, 9, 20, 16"을 【큰 수부터】 차례대로 나열하세요(모두 맞아야 정답입니다):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        '큰 수부터 나열하면 20 ＞ 16 ＞ 13 ＞ 9입니다(큰 수부터 쓰는 문제이니 주의하세요!).',
        { mode: 'mc', trap: '큰 수부터 나열하는 방향을 잘못 봄' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(생각 문제) 어린이들이 상을 받으려고 줄을 서 있습니다. 도윤이 앞에 ' + front + ' 명의 친구가 있고, 뒤에 ' + back + ' 명의 친구가 있습니다. 이 줄에는 【모두】 몇 명의 친구가 서 있나요? (도윤이 자신도 잊지 말고 세세요!)',
        tot + ' 명', [(front + back) + ' 명', (front + back - 1) + ' 명', (tot + 1) + ' 명'],
        front + ' + ' + back + ' + 1(도윤이 자신) = ' + tot + ' 명입니다!',
        { mode: 'word', trap: '줄 선 전체 인원에서 자기 자신을 더하지 않음' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(생각 문제) 친구들이 사진을 찍으려고 가로로 한 줄로 서 있습니다. 왼쪽에서부터 세면 서연이는 ' + L + ' 째이고, 오른쪽에서부터 세면 서연이는 ' + R + ' 째입니다. 이 줄에는 모두 몇 명의 친구가 있나요? (서연이를 두 번 세지 않도록 주의하세요!)',
        tot + ' 명', [(L + R) + ' 명', (L + R + 1) + ' 명', (tot - 1) + ' 명'],
        L + ' + ' + R + ' − 1 = ' + tot + ' 명입니다(서연이를 한 번 겹쳐 셌으므로 1을 빼야 합니다!).',
        { mode: 'word', trap: '양쪽 차례를 더한 뒤 겹친 1명을 빼야 함' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, '10을 두 수로 가르기: 10은 ' + a + ' 와(과) □로 가를 수 있습니다. □에 알맞은 수는 얼마인가요?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' 와(과) ' + b + ' 은(는) 모으면 10이 됩니다.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' 와(과) ' + b + ' 을(를) 모으면 얼마가 되나요?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' 은(는) ' + a + ' 와(과) 얼마로 가를 수 있나요?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' 은(는) ' + a + ' 와(과) 얼마로 가를 수 있나요?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ' 이므로 가르면 ' + a + ' 와(과) ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' 을(를) 똑같은 두 수로 나누어 가르면: ' + tot + ' = □ + □에서 □는 얼마인가요?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10과 ' + u + ' 을(를) 모으면 얼마가 되나요?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, '모두 ' + tot + ' 개의 사과를 빨간 바구니와 노란 바구니에 나누어 담았습니다. 빨간 바구니에 ' + a + ' 개를 담았다면, 노란 바구니에는 몇 개를 담았나요?',
        b + ' 개', [(b + 1) + ' 개', (b - 1) + ' 개', (tot + a) + ' 개'],
        tot + ' 을(를) 가르면 ' + a + ' 와(과) ' + b + ' 이므로 노란 바구니에는 ' + b + ' 개가 있습니다.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, '다음 중 모으면 "' + tot + '"?',
        a + ' 와(과) ' + b, [a + ' 와(과) ' + (b + 1), (a - 1) + ' 와(과) ' + b, (a + 1) + ' 와(과) ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, '그림의 10칸 상자를 보세요. 이미 점이 ' + n + ' 개 있습니다. 10개를 딱 채우려면 몇 개를 더 그려야 하나요?',
        need + ' 개', [n + ' 개', (need + 1) + ' 개', (need - 1) + ' 개'],
        '빈칸을 세거나 (10 − ' + n + ')= ' + need + ' 개입니다.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' 와(과) ' + b + ' 을(를) 모으면 얼마인가요?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, '사탕 15개를 오빠와 여동생에게 나누어 주었습니다. 오빠가 ' + a + ' 개를 가졌다면 여동생은 몇 개를 가지나요?',
        b + ' 개', [(b + 1) + ' 개', (b - 1) + ' 개', (tot + a) + ' 개'],
        '15를 가르면 ' + a + ' 와(과) ' + b + ' 이므로 여동생은 ' + b + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, '다음 중 모아서 10이 【될 수 없는】 짝은 어느 것인가요?',
        '4와 7', ['3과 7', '2와 8', '4와 6'],
        '4 + 7 = 11 ≠ 10이고, 나머지 세 짝은 모두 모으면 10이 됩니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, '수 ' + tot + ' 을(를) 세 수로 가르기: ' + a + ', ' + b + ' 와(과) □입니다. 빈칸 □에 알맞은 수는 얼마인가요?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        '먼저 알고 있는 두 수를 더하면: ' + a + ' + ' + b + ' = ' + (a + b) + '; 세 번째 수 = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: '세 수로 가르기에서 두 번째 수를 빼지 않음' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, '사탕 6개를 형과 동생 두 사람에게 나누어 주려고 합니다(한 사람당 적어도 1개씩 받음). 모두 몇 가지 방법으로 나눌 수 있나요?',
        '5가지(1과 5, 2와 4, 3과 3, 4와 2, 5와 1)', ['3가지', '6가지', '4가지'],
        '형은 1, 2, 3, 4 또는 5개를 가질 수 있으므로 모두 5가지 방법입니다!',
        { mode: 'mc', trap: '두 사람에게 나누어 주는 모든 경우의 수(순서 구분)' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, '구슬 ' + odd + ' 개를 두 사람에게(자르지 않고) 똑같은 개수로 나누어 줄 수 있나요?',
        '안 됩니다. 왜냐하면 ' + odd + ' 은(는) 홀수이므로 똑같이 나누면 반드시 1개가 남기 때문입니다',
        ['됩니다. 한 사람당 남김없이 ' + Math.floor(odd / 2) + ' 개씩 가질 수 있습니다', '됩니다. 10보다 큰 수는 모두 똑같이 나눌 수 있기 때문입니다', '됩니다. 한 사람당 5개씩 가질 수 있습니다'],
        '짝수만 똑같은 두 자연수로 나눌 수 있고, 홀수는 반드시 1개가 남습니다!',
        { mode: 'mc', trap: '홀수는 자연수로 똑같이 둘로 나눌 수 없음' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, '어떤 수를 ' + a + ' 와(과) ' + b + ' (으)로 가를 수 있습니다. 이 수를 10과 □로 다시 가른다면 □에 알맞은 수는 얼마인가요?',
        String(tot - 10), [String(tot), String(a), String(b)],
        '이 수는 원래 ' + a + ' + ' + b + ' = ' + tot + ' 이므로 10과 ' + (tot - 10) + '!',
        { mode: 'fill', trap: '먼저 원래 수를 구한 뒤 다시 가르기' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, '상자 안에 연필이 ' + n + ' 자루 있습니다. 이 연필을 모두 빨간 주머니와 파란 주머니에 나누어 담았습니다. 빨간 주머니에 ' + n + ' 자루를 넣었다면 파란 주머니에는 몇 자루가 있나요?',
        '0자루', ['1자루', n + ' 자루', (n - 1) + ' 자루'],
        n + ' 은(는) ' + n + ' 와(과) 0이므로 파란 주머니는 비어 있습니다(0자루).',
        { mode: 'fill', trap: '0이 포함된 가르기' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, '사탕 10개를 민수와 지민이에게 나누어 주려고 합니다. 민수가 지민이보다 "2개 더 많이" 받으려면 두 사람은 각각 몇 개씩 받게 되나요?',
        '민수 6개, 지민 4개', ['민수 7개, 지민 3개', '민수 5개, 지민 5개', '민수 8개, 지민 2개'],
        '6 + 4 = 10이고 6 − 4 = 2이므로 조건에 딱 맞습니다!',
        { mode: 'mc', trap: '조건에 맞게 가르기(두 수의 합이 10이고 차가 2)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(생각 문제) "' + pack[0] + '"을 세 개의 "연속한 정수"(1씩 차이 나는 수)의 합으로 나눌 때, 이 세 수는 무엇인가요?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' 은(는) 1씩 차이 나는 연속한 수이고, 모두 더하면 ' + pack[0] + '!',
        { mode: 'mc', trap: '세 연속한 정수로 분해하기' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(생각 키우기) ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ' 이고, ● = ' + b + ' 입니다. ☆ + ▲는 얼마인가요?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: '두 단계 기호 분해 대입' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, '계산하세요: 9 + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        '10 만들기: ' + b + ' 을(를) 1과 ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        '10 만들기: ' + a + ' + ' + (10 - a) + ' = 10, 여기에 더하기 ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, '계산하세요: ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        '10에서 빼기: ' + a + ' 을(를) 10과 ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        '10에서 빼기: 10 − ' + b + ' = ' + (10 - b) + ', 여기에 일의 자리 ' + (a - 10) + ' 을(를) 더하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        '일의 자리끼리 더하기: ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', 10을 더하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        '일의 자리끼리 빼고, 십의 자리 1은 그대로 두기: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        '먼저 ' + a + ' + ' + c + ' = 10, 여기에 더하기 ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        '먼저 ' + a + ' − ' + b + ' = 10, 그다음 10 − ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, '\'10 만들기\'로 8 + ' + b + ' 을(를) 계산할 때, 먼저 ' + b + ' 을(를) 어떤 두 수로 가르면 8로 10을 만들 수 있을까요?',
        '2와 ' + (b - 2), ['1과 ' + (b - 1), '3과 ' + (b - 3), '8과 ' + b],
        '8에 2를 더해야 10이 되므로 ' + b + ' 을(를) 2와 ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ' 원래 ' + a + ' 개의 사탕이 있었는데, 엄마가 ' + b + ' 개를 더 주셨습니다. 지금 사탕은 모두 몇 개인가요?',
        tot + ' 개', [(tot - 1) + ' 개', (tot + 1) + ' 개', Math.abs(a - b) + ' 개'],
        a + ' + ' + b + ' = ' + tot + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, '접시 위에 ' + a + ' 개의 과자가 있었는데, 강아지가 ' + b + ' 개를 몰래 먹었습니다. 접시 위에 몇 개가 남았나요?',
        rem + ' 개', [(rem + 1) + ' 개', (rem - 1) + ' 개', (a + b) + ' 개'],
        a + ' − ' + b + ' = ' + rem + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, '빈칸 채우기: ' + a + ' + □ = ' + tot + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: '모르는 더하는 수를 구할 때 뺄셈 사용' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, '빈칸 채우기: ' + a + ' − □ = ' + b + ', 빈칸 □에 알맞은 수는 무엇인가요? (덧셈으로 잘못 계산하지 않도록 주의하세요!)',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        '빼는 수 = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: '모르는 빼는 수를 구할 때 덧셈으로 잘못 계산' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' 모두 ' + a + ' 장의 스티커를 가지고 있는데, ' + p[1] + ' 보다 "더 많이"' + diff + ' 장 가지고 있습니다. ' + p[1] + ' 의 스티커는 몇 장인가요?',
        b + ' 장', [(a + diff) + ' 장', (b + 1) + ' 장', (b - 1) + ' 장'],
        p[0] + ' 더 많다는 것은 곧 ' + p[1] + ' 쪽이 더 적다는 뜻입니다: ' + a + ' − ' + diff + ' = ' + b + ' 장입니다(\'더 많다\'고 해서 무조건 더하면 안 됩니다!).',
        { mode: 'fill', trap: '역방향 비교: \'더 많다\'고 할 때 반대로 빼기' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' 모두 ' + a + ' 자루의 색연필을 가지고 있는데, ' + p[1] + ' 보다 "더 적게"' + diff + ' 자루 가지고 있습니다. ' + p[1] + ' 의 색연필은 몇 자루인가요?',
        b + ' 자루', [Math.abs(a - diff) + ' 자루', (b - 1) + ' 자루', (b + 1) + ' 자루'],
        p[0] + ' 더 적다는 것은 곧 ' + p[1] + ' 쪽이 더 많다는 뜻입니다: ' + a + ' + ' + diff + ' = ' + b + ' 자루입니다(\'더 적다\'고 해서 무조건 빼면 안 됩니다!).',
        { mode: 'fill', trap: '역방향 비교: \'더 적다\'고 할 때 반대로 더하기' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, '책상 위에 ' + a + ' 개의 사과, ' + b + ' 개의 오렌지와 ' + c + ' 대의 장난감 자동차가 있습니다. 책상 위에 【과일】은 모두 몇 개 있나요?',
        tot + ' 개', [(tot + c) + ' 개', (a + c) + ' 개', (b + c) + ' 개'],
        '장난감 자동차는 과일이 아닙니다! 과일은 모두 ' + a + ' + ' + b + ' = ' + tot + ' 개가 있습니다.',
        { mode: 'fill', trap: '불필요한 정보의 방해' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, '양쪽이 같아지도록 하세요: ' + a + ' + ' + b + ' = ' + c + ' + □일 때, 빈칸 □에 알맞은 수는 무엇인가요?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        '왼쪽 = ' + sum + ', 오른쪽 ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (합계 ' + sum + ' 을(를) 바로 □에 쓰지 마세요!).',
        { mode: 'fill', trap: '등식의 균형: 왼쪽 합계를 오른쪽 빈칸에 그대로 넣는 오류' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(서술형) 통학 버스에 원래 학생이 ' + start + ' 명 타고 있었는데, 정류장에서 ' + off + ' 명이 내리고 다시 ' + on + ' 명이 탔습니다. 지금 통학 버스에는 학생이 몇 명 있나요?',
        ans + ' 명', [(start - off) + ' 명', (start + off + on) + ' 명', (ans + 1) + ' 명'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' 명입니다.',
        { mode: 'word', trap: '먼저 빼고 나중에 더하는 두 단계 서술형 문제' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(생각 키우기) 민수가 딸기를 ' + eaten + ' 개 먹은 후, 접시에 ' + left + ' 개가 남았습니다. 접시에 【원래】 딸기가 몇 개 있었나요?',
        orig + ' 개', [Math.abs(eaten - left) + ' 개', (orig - 1) + ' 개', (orig + 1) + ' 개'],
        '먹은 것과 남은 것을 모두 합하면: ' + eaten + ' + ' + left + ' = ' + orig + ' 개입니다(\'먹었다\'는 말만 보고 무조건 뺄셈을 하면 안 됩니다!).',
        { mode: 'word', trap: '원래 수량 거꾸로 구하기(\'먹었다\'에서 덧셈 사용)' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, '접시에 원래 쿠키가 5개 있었는데 모두 다 먹었습니다. 지금 접시 위에는 쿠키가 몇 개 남아 있나요?',
        '0개', ['1개', '5개', '10개'],
        '모두 다 먹어서 \'아무것도 없음\'을 뜻하므로 숫자 0으로 나타냅니다.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, '계산하세요: ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        '어떤 수에 0을 더해도 여전히 원래 수와 같습니다 ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, '계산하세요: 0 + ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, '계산하세요: ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        '0을 빼는 것은 아무것도 덜어 내지 않는 것과 같으므로 답은 그대로 ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        '같은 두 수를 빼면 답은 항상 0입니다.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, '자의 가장 왼쪽에 있는 눈금 \'0\'은 무엇을 뜻하나요?',
        '길이를 재는 \'시작점\'', ['이 자가 고장 났다', '길이가 10 cm이다', '맞추지 않아도 되는 곳'],
        '0은 \'없음\'을 나타낼 뿐만 아니라, 자에서는 길이를 재는 \'시작점\'도 나타냅니다.', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, '\'0, 3, 1, 5\' 네 수 중에서 【가장 작은】 수는 무엇인가요?',
        '0', ['1', '3', '5'],
        '0은 1보다도 작으므로 0이 가장 작습니다.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, '계산하세요: 0 + 0 − 0 =',
        '0', ['1', '2', '3'],
        '0에 0을 더하고 0을 빼도 여전히 0입니다.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, '수를 순서대로 세어 빈칸을 채우세요: 0, □, 2, 3, 4에서 □에 알맞은 수는 무엇인가요?',
        '1', ['0', '5', '10'],
        '0 다음의 수는 1입니다.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, '수 \'20\'에서 일의 자리 \'0\'은 어떤 역할을 하나요?',
        '일의 자리에 낱개가 없음을 나타내며 일의 자리를 채워 줍니다(지우면 2가 됩니다!).',
        ['아무 역할이 없어서 마음대로 지워도 된다', '1이 20개 있음을 나타낸다', '1개가 적음을 나타낸다'],
        '일의 자리 0은 \'자리 채움\' 역할을 하여 2가 십의 자리에 머물며 20을 나타내게 합니다.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, '수학에서 숫자 \'0\'은 홀수인가요, 짝수인가요?',
        '짝수', ['홀수', '홀수이면서 동시에 짝수', '1보다 큰 수'],
        '0은 2로 나누어떨어지고 2, 4, 6과 마찬가지로 2씩 차이 나므로 짝수입니다!', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, '펜 한 자루가 ' + p + ' 원인데, 민수가 딱 ' + p + ' 원을 냈습니다. 거스름돈은 얼마를 받아야 할까요?',
        '0원', ['1원', p + ' 원', '10원'],
        p + ' − ' + p + ' = 0원입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, '빈칸 채우기: ' + a + ' − □ = 0일 때, 빈칸 □에 알맞은 수는 무엇인가요?',
        String(a), ['0', '1', String(a - 1)],
        '자기 자신을 빼야 0이 됩니다: ' + a + ' − ' + a + ' = 0입니다(0을 잘못 쓰지 마세요!).',
        { mode: 'fill', trap: 'a−□=0에 0을 잘못 넣음' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, '빈칸 채우기: ' + a + ' − □ = ' + a + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        '0', [String(a), '1', String(a - 1)],
        '0을 빼야 값이 변하지 않습니다: ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'a−□=a에 a를 잘못 넣음' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, '겨울철 설산의 기온이 \'0°C\'로 표시되었다면 무슨 뜻인가요?',
        '기온이 딱 물이 어는 0도이다(매우 춥다)',
        ['온도가 아예 없다', '날씨가 매우 덥다', '온도계가 고장 났다'],
        '온도계의 0°C는 물이 어는 점(기준 눈금)이지, \'온도가 없다\'는 뜻이 아닙니다!',
        { mode: 'mc', trap: '온도계의 0은 \'없음\'이 아니라 기준 눈금' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, '\'9 − 9\'와 \'0 + 1\'을 비교할 때, 어느 식의 답이 더 큰가요?',
        '0 + 1이 더 큽니다', ['9 − 9가 더 큽니다', '두 식의 답이 같습니다', '둘 다 0입니다'],
        '9 − 9 = 0, 0 + 1 = 1이므로 0 + 1이 더 큽니다.',
        { mode: 'mc', trap: '0이 포함된 식의 결과 비교' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, '빈칸 채우기: ' + a + ' − ' + b + ' − □ = 0일 때, 빈칸 □에 알맞은 수는 무엇인가요?',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', 그다음 빼기 ' + c + ' 해야 딱 0이 됩니다!',
        { mode: 'fill', trap: '0이 되는 뺄셈에서 0을 잘못 쓰기 쉬움' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, '"0"부터 "10"까지(0과 10 포함) 세면 정수는 모두 몇 개일까요?',
        '11개', ['10개', '9개', '12개'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10으로 0이 하나 더 있으므로 모두 11개입니다!',
        { mode: 'fill', trap: '0부터 10까지 셀 때 0을 빠뜨림' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(생각 문제) 숫자 카드 "0"과 "6"으로 두 자리 수를 만들 때, 어떤 두 자리 수만 만들 수 있을까요? 왜 "06"이라고 쓸 수 없을까요?',
        '60만 만들 수 있습니다. 두 자리 수의 십의 자리(맨 앞자리)에는 0이 올 수 없기 때문입니다.',
        ['60과 06 두 개의 두 자리 수를 만들 수 있습니다.', '06만 만들 수 있습니다.', '어떤 두 자리 수도 만들 수 없습니다.'],
        '맨 앞자리가 0인 "06"은 사실 한 자리 수 6일 뿐 두 자리 수가 아니므로, 60만 만들 수 있습니다!',
        { mode: 'mc', trap: '두 자리 수의 십의 자리에 0을 놓을 수 없음' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(문장제) 상자 안에 원래 ' + a + ' 개의 빨간 공과 ' + b + ' 개의 노란 공이 있었습니다. 체육 선생님께서 수업 시간에 공을 모두 가져가신 뒤, 0개를 다시 넣으셨습니다. 상자 안에 마지막으로 남은 공은 몇 개이고, 선생님께서 가져가신 공은 모두 몇 개인가요?',
        '남은 공 0개, 가져간 공 ' + tot + ' 개', ['남은 공 ' + tot + ' 개, 가져간 공 0개', '남은 공 0개, 가져간 공 ' + a + ' 개', '남은 공 1개, 가져간 공 ' + (tot - 1) + ' 개'],
        '전체 공의 수 = ' + a + ' + ' + b + ' = ' + tot + ' 개를 모두 가져갔으므로 0개가 남습니다.',
        { mode: 'mc', trap: '남은 개수와 가져간 전체 개수를 함께 묻는 문제' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, '그림의 자릿값 막대에 있는 구슬을 보고, 이 수가 나타내는 두 자리 수를 쓰세요:',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        '십의 자리에 ' + t + ' 개, 일의 자리에 ' + u + ' 개가 있으므로 10이 ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' 개, 1이 ' + u + ' 개인 수는 얼마인가요?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, '두 자리 수 "' + num + '"에서 십의 자리 숫자와 일의 자리 숫자는 각각 얼마인가요?',
        '십의 자리는 ' + t + ', 일의 자리는 ' + u, ['십의 자리는 ' + u + ', 일의 자리는 ' + t, '십의 자리는 ' + (t * 10) + ', 일의 자리는 ' + u, '십의 자리는 1, 일의 자리는 ' + u],
        '왼쪽은 십의 자리(' + t + '), 오른쪽은 일의 자리(' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, '"' + num + '"에서 숫자 "' + t + '"이(가) 나타내는 값은 얼마인가요?',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' 은(는) 십의 자리에 있으므로 10이 ' + t + ' 개, 즉 ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, '10씩 뛰어 세기: ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □에서 □ 안에 들어갈 수를 구하세요.',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        '10씩 더하기: ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, '5씩 뛰어 세기: ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □에서 □ 안에 들어갈 수를 구하세요.',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        '5씩 더하기: ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, '10이 10개 모이면 얼마인가요?',
        '100', ['10', '20', '1 000'],
        '10이 10개 = 100입니다.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, '"' + a + '"와(과) "' + b + '"을(를) 비교할 때, 어느 수가 더 큰가요?',
        String(b), [String(a), '크기가 같습니다', '비교할 수 없습니다'],
        '먼저 십의 자리를 비교하면: ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ' 이므로 ' + b + ' 이(가) 더 큽니다(일의 자리 9만 보지 마세요!).', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, '"99" 바로 다음에 오는 수는 얼마인가요?',
        '100', ['98', '90', '101'],
        '99 + 1 = 100(가장 작은 세 자리 수)입니다.', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, '다음 중 \'홀수\'인 것은 어느 것인지 고르세요.',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        '일의 자리가 1, 3, 5, 7, 9인 수는 홀수이므로 ' + odd + ' 은(는) 홀수입니다.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', '사십칠', '칠십사', '사칠', '사백칠'], ['80', '팔십', '영팔', '팔영', '팔백'], ['93', '구십삼', '삼십구', '구삼', '구백삼']]);
      return H.mkQ(1, '"' + pack[0] + '"을(를) 한글로 쓰면:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' 은(는) "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, '"가장 큰 두 자리 수"와 "가장 작은 두 자리 수"는 각각 얼마인가요?',
        '99와 10', ['100과 10', '99와 11', '98와 10'],
        '가장 작은 두 자리 수는 10이고, 가장 큰 두 자리 수는 99입니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, '"' + tens + '" 【바로 앞】에 있는 정수는 얼마인가요? (십의 자리가 바뀌는 것에 주의하세요!)',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (오답 주의: ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: '몇십 앞의 수에서 잘못하여 10을 뺌' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, '숫자 카드 "' + a + '"와(과) "' + b + '"로 두 자리 수를 만들 때, 만들 수 있는 "가장 큰 두 자리 수"는 "가장 작은 두 자리 수"보다 얼마 더 큰가요?',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        '가장 큰 수는 ' + (b * 10 + a) + ', 가장 작은 수는 ' + (a * 10 + b) + ' 이고, 차는 ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: '가장 큰 두 자리 수와 가장 작은 두 자리 수를 만들어 차 구하기' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, '두 자리 수 "' + d + '' + d + '"에서 왼쪽의 "' + d + '"은(는) 오른쪽의 "' + d + '"이(가) 나타내는 값보다 얼마 더 큰가요?',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        '왼쪽의 ' + d + ' 은(는) 십의 자리에서 ' + (d * 10) + ' 을(를) 나타내고, 오른쪽의 ' + d + ' 은(는) 일의 자리에서 ' + d + ' 을(를) 나타내므로, 차이는 ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: '같은 숫자라도 십의 자리와 일의 자리에 따라 값이 다름' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, '십의 자리와 일의 자리 두 막대에 【구슬 5개】를 모두 꽂아 나타낼 수 있는 "가장 작은 두 자리 수"는 얼마인가요?',
        '14', ['50', '05', '23'],
        '두 자리 수의 십의 자리에는 최소한 구슬 1개가 있어야 하므로, 나머지 4개를 일의 자리에 놓아 가장 작은 두 자리 수 14를 얻습니다(05는 두 자리 수가 아닙니다!).',
        { mode: 'fill', trap: '자릿값 막대로 가장 작은 두 자리 수를 만들 때 십의 자리에 1개 이상 놓기' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, '다음 중 【70에 가장 가까운 수】는 어느 것인가요?',
        '68', ['62', '75', '80'],
        '68은 70과 2밖에 차이가 나지 않습니다(차이가 5인 75나 차이가 8인 62보다 더 가깝습니다!).',
        { mode: 'mc', trap: '가장 가까운 수를 찾을 때는 두 수의 차를 비교해야 함' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, '"58, 85, 50, 80"을 【작은 수부터 큰 수】 순서대로 나열하세요(모두 맞혀야 점수 인정):',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        '먼저 십의 자리를 비교하고 그다음 일의 자리를 비교하면: 50 ＜ 58 ＜ 80 ＜ 85입니다.',
        { mode: 'mc', trap: '십의 자리와 일의 자리가 바뀐 두 자리 수 크기 비교' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(생각 문제) 한 줄에 10개씩 숫자가 적힌 "1부터 100까지의 수 배열표"에서 숫자 ' + n + ' 바로 아래 칸은 ' + (n + 10) + ' 입니다. 그렇다면 숫자 ' + n + ' 의 "오른쪽 아래 대각선" 칸에 있는 수는 무엇인가요?',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        '아래로 1칸 이동하면 10을 더하고(' + (n + 10) + '), 다시 오른쪽으로 1칸 이동하면 1을 더하므로 ' + (n + 11) + '!',
        { mode: 'fill', trap: '수 배열표에서 아래로 1칸(+10), 오른쪽으로 1칸(+1)' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(생각 문제) 어떤 두 자리 수의 "일의 자리 숫자가 십의 자리 숫자보다 3 더 큽니다". 이 조건에 맞는 【가장 큰】 두 자리 수는 얼마인가요?',
        '69', ['96', '58', '79'],
        '일의 자리 숫자는 최대 9까지만 가능하므로, 십의 자리 = 9 − 3 = 6이 되어 가장 큰 수는 69입니다(96은 십의 자리가 일의 자리보다 3 큰 수로 반대입니다!).',
        { mode: 'mc', trap: '일의 자리가 십의 자리보다 3 큰 수를 96으로 거꾸로 쓰지 않기' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        '일의 자리는 일의 자리끼리, 십의 자리는 십의 자리끼리 더하면: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        '일의 자리를 맞추어 더하면: ' + a + ' + ' + b + ' = ' + ans + ' (십의 자리에 더하지 마세요!).', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        '십의 자리끼리만 더하고 일의 자리는 그대로 두면: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        '일의 자리 ' + u + ' + ' + b + ' = ' + (u + b) + ' (10을 채워 십의 자리로 1 받아올림), 답은 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '일의 자리가 10이 되어 십의 자리로 1 받아올림: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '일의 자리 ' + u1 + ' + ' + u2 + ' = 10이므로 일의 자리에 0을 쓰고 십의 자리로 1 받아올림하면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, '계산하지 않고 "' + a + ' + ' + b + '"와(과) 계산 결과가 같은 식은 다음 중 어느 것인가요?',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        '덧셈의 교환법칙: 더하는 두 수의 순서를 바꾸어도 합은 같습니다.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '먼저 몇십으로 모으면: ' + a + ' + ' + c + ' = 40이고, 여기에 ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, '책 한 권은 ' + p1 + ' 원이고, 필통 하나는 ' + p2 + ' 원입니다. 모두 얼마인가요?',
        tot + ' 원', [(tot - 10) + ' 원', Math.abs(p1 - p2) + ' 원', (tot + 10) + ' 원'],
        p1 + ' + ' + p2 + ' = ' + tot + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, '1학년 1반에는 ' + c1 + ' 명의 학생이 있고, 1학년 2반에는 ' + c2 + ' 명의 학생이 있습니다. 두 반의 학생은 모두 몇 명인가요?',
        tot + ' 명', [(tot - 10) + ' 명', (tot + 10) + ' 명', (tot - 1) + ' 명'],
        c1 + ' + ' + c2 + ' = ' + tot + ' 명입니다.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, '과자 한 상자에 ' + a + ' 개가 들어 있습니다. 2상자를 사면 과자는 모두 몇 개일까요?',
        ans + ' 개', [(a + 2) + ' 개', (ans - 10) + ' 개', (ans + 2) + ' 개'],
        a + ' + ' + a + ' = ' + ans + ' 개입니다.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, '계산하세요: ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        '일의 자리와 십의 자리에서 연속으로 받아올림하여 딱 100이 됩니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, '민수가 "' + a + ' + ' + b + '"을(를) 계산할 때 잘못하여 "' + wrong + '"(으)로 계산했는데, 이는 ' + b + ' 을(를) 잘못하여 십의 자리에 더했기 때문입니다! 바른 답은 얼마인가요?',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' 은(는) 일의 자리에 맞추어 더해야 하는 한 자리 수이므로, ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: '한 자리 수를 잘못하여 십의 자리에 맞추어 더함' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, '계산하세요: ' + a + ' + ' + b + ' = (일의 자리에서 받아올림한 1을 십의 자리에 더하는 것을 잊지 마세요!)',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        '일의 자리 ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' 에서 1 받아올림, 십의 자리 ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', 따라서 ' + ans + '。',
        { mode: 'fill', trap: '십의 자리에서 받아올림한 1을 빼먹음' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' 모두 ' + a + ' 개의 별 모양 스티커가 있으며, 비교해 보면 ' + p[1] + ' 보다 "더 적게"' + diff + ' 개입니다. ' + p[1] + ' 몇 개를 가지고 있나요?',
        b + ' 개', [(a - diff) + ' 개', (b - 10) + ' 개', (b + 10) + ' 개'],
        p[0] + ' 더 적다는 것은 곧 ' + p[1] + ' 더 많으므로 덧셈을 합니다: ' + a + ' + ' + diff + ' = ' + b + ' 개(\'적다\'라는 표현이 나와도 무조건 빼지 마세요!).',
        { mode: 'fill', trap: '역방향 비교: \'더 적다\'고 할 때 반대로 더하기' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, '꽃집에서 해바라기를 ' + out + ' 송이 판 뒤 ' + left + ' 송이가 남았습니다. 꽃집에 【원래】 있던 해바라기는 몇 송이일까요?',
        orig + ' 송이', [Math.abs(left - out) + ' 송이', (orig - 10) + ' 송이', (orig + 10) + ' 송이'],
        '판 것과 남은 것을 모두 합하면: ' + out + ' + ' + left + ' = ' + orig + ' 송이입니다!',
        { mode: 'fill', trap: '\'팔았다\'는 말만 보고 뺄셈으로 착각(원래의 수를 구할 때는 덧셈)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, '빈칸에 알맞은 수를 넣으세요: □ − ' + a + ' = ' + b + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        '빼지는 수 = 차 + 빼는 수 = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: '빼지는 수를 구할 때는 덧셈을 해야 합니다' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, '어머니께서 원래 달걀을 ' + a + ' 개 가지고 계셨는데, 오늘 달걀 \'한 다스\'를 더 사셨습니다. 지금 달걀은 모두 몇 개일까요?',
        tot + ' 개', [(a + 6) + ' 개', (a + 10) + ' 개', (tot - 10) + ' 개'],
        '한 다스 = 12 개이므로 ' + a + ' + 12 = ' + tot + ' 개입니다!',
        { mode: 'fill', trap: '숨겨진 수(한 다스=12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(문장제) 현우가 ' + a + ' 원짜리 크레파스 한 상자, ' + b + ' 원짜리 스케치북 한 권, 그리고 ' + c + ' 원짜리 지우개 한 개를 샀습니다. 모두 얼마를 내야 할까요?',
        tot + ' 원', [(a + b) + ' 원', (tot - 10) + ' 원', (tot + 10) + ' 원'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' 원입니다.',
        { mode: 'word', trap: '세 개의 두 자리 수 연이은 덧셈에서 여러 번 받아올림' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(사고력 문제) 덧셈식 "3★ + ▲7 = 85"에서(★와 ▲는 각각 한 자리 숫자를 나타냅니다) ★와 ▲는 각각 얼마일까요?',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        '일의 자리 보기: ★ + 7의 끝자리가 5이므로 ★ = 8(8 + 7 = 15, 받아올림 1)입니다. 십의 자리 보기: 3 + ▲ + 1 = 8 → ▲ = 4(검산: 38 + 47 = 85)입니다!',
        { mode: 'mc', trap: '세로셈 복면산에서 십의 자리 받아올림 1을 빠뜨림' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '일의 자리는 일의 자리끼리, 십의 자리는 십의 자리끼리 빼면: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        '일의 자리에 맞추어 일의 자리끼리 빼고 십의 자리는 그대로 두면: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        '십의 자리끼리만 빼고 일의 자리는 그대로 두면: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        '일의 자리에서 뺄 수 없으므로 십의 자리에서 1을 10으로 받아내림하면: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        '일의 자리는 받아내림하여 ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ' 이(가) 되고, 십의 자리는 1을 내어주어 ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', 따라서 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, '계산하세요: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        '십 모형 1개를 받아내림하면 10 − ' + b + ' = ' + (10 - b) + ', 십의 자리에서 1을 빼면 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, '계산하세요: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, '빨간 풍선이 ' + a + ' 개 있고, 파란 풍선이 ' + b + ' 개 있습니다. 빨간 풍선은 파란 풍선보다 몇 개 더 많을까요?',
        diff + ' 개', [(a + b) + ' 개', (diff + 10) + ' 개', (diff - 10) + ' 개'],
        a + ' − ' + b + ' = ' + diff + ' 개가 있습니다.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, '그림책 한 권의 가격은 ' + p + ' 원입니다. 50원을 내면 거스름돈은 얼마일까요?',
        change + ' 원', [(change + 10) + ' 원', p + ' 원', (change - 1) + ' 원'],
        '50 − ' + p + ' = ' + change + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        '십의 자리에서 1을 받아내림한 뒤 빼면 0이 되므로 쓰지 않으며, 답은 한 자리 수 ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, '계산하세요: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', 여기서 빼기 ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, '동화책은 모두 ' + tot + ' 쪽입니다. 민수가 이미 ' + read + ' 쪽을 읽었다면, 아직 읽지 않은 쪽수는 몇 쪽일까요?',
        rem + ' 쪽', [(rem + 10) + ' 쪽', (tot + read) + ' 쪽', (rem - 1) + ' 쪽'],
        tot + ' − ' + read + ' = ' + rem + ' 쪽입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, '계산하세요: ' + a + ' − ' + b + ' = (단골 함정: 일의 자리에서 뺄 수 없으면 십의 자리에서 받아내림해야 하며, 거꾸로 ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        '일의 자리 ' + u1 + ' 에서 뺄 수 없는 ' + u2 + ' 이므로, 십의 자리에서 1을 받아내림해야 합니다: ' + a + ' − ' + b + ' = ' + ans + ' (거꾸로 빼면 잘못 계산하여 ' + wrong + '!)。',
        { mode: 'fill', trap: '받아내림 뺄셈에서 큰 수에서 작은 수를 거꾸로 뺌' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, '계산하세요: 100 − ' + b + ' = (십의 자리는 받아내림 후 9가 되니 조심하세요!)',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '100을 받아내림하여 90 + 10으로 가르면, 일의 자리는 10 − ' + (b % 10) + ', 십의 자리는 9 − ' + Math.floor(b / 10) + ', 따라서 ' + ans + '。',
        { mode: 'fill', trap: '100에서 두 자리 수를 뺄 때 십의 자리가 9로 바뀌는 것을 잊음' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' 모두 ' + a + ' 원이고, ' + p[1] + ' 보다 "더 많이"' + diff + ' 원입니다. ' + p[1] + ' 은(는) 얼마를 가지고 있을까요?',
        b + ' 원', [(a + diff) + ' 원', (b + 10) + ' 원', (b - 10) + ' 원'],
        p[0] + ' 더 많다는 것은 곧 ' + p[1] + ' 쪽이 더 적다는 뜻입니다: ' + a + ' − ' + diff + ' = ' + b + ' 원입니다(\'많다\'는 말만 보고 더하지 마세요!).',
        { mode: 'fill', trap: '역방향 비교: \'더 많다\'고 할 때 반대로 빼기' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, '빈칸 채우기: ' + a + ' − □ = ' + b + ', 빈칸 □에 알맞은 수는 무엇인가요?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: '빼는 수를 모를 때 덧셈으로 잘못 계산함' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, '어머니의 올해 나이는 ' + mom + ' 살이고, 서연이의 올해 나이는 ' + kid + ' 살입니다. 【5년 후】 어머니는 서연이보다 몇 살 더 많을까요?',
        diff + ' 살', [(diff + 5) + ' 살', (diff - 5) + ' 살', (diff + 10) + ' 살'],
        '두 사람 모두 똑같이 5살씩 더 먹으므로 나이 차이는 변하지 않습니다! ' + mom + ' − ' + kid + ' = ' + diff + ' 살입니다(5를 또 더하지 마세요!).',
        { mode: 'fill', trap: '시간이 지나도 나이 차이는 변하지 않음' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, '아버지께서 50원을 내고 ' + p1 + ' 원짜리 커피 한 잔과 ' + p2 + ' 원짜리 샌드위치 한 개를 사셨습니다. 거스름돈은 얼마일까요?',
        rem + ' 원', [(p1 + p2) + ' 원', (50 - p1) + ' 원', (rem + 10) + ' 원'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' 원입니다.',
        { mode: 'fill', trap: '두 물건 값을 연이어 빼서 거스름돈 구하기' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(문장제) 문구점에서 책가방은 ' + p1 + ' 원, 물통은 ' + p2 + ' 원에 팝니다. 어머니께서 100원을 가지고 이 두 물건을 사시면 거스름돈은 얼마일까요?',
        rem + ' 원', [(p1 + p2) + ' 원', (100 - p1) + ' 원', (rem + 10) + ' 원'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' 원입니다.',
        { mode: 'word', trap: '100원에서 두 물건 값을 연이어 빼기' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(사고력 문제) 뺄셈식 "7★ − 28 = ▲5"에서 ★와 ▲는 각각 어떤 숫자를 나타낼까요?',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        '일의 자리 보기: ★ − 8의 결과가 5이므로 십의 자리에서 1을 받아내림하여 13 − 8 = 5가 되어 ★ = 3입니다. 십의 자리 7은 1을 내어주어 6이 되므로 6 − 2 = 4, 즉 ▲ = 4입니다(검산: 73 − 28 = 45)!',
        { mode: 'mc', trap: '뺄셈 복면산에서 십의 자리 받아내림 1을 빼는 것을 잊음' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, '그림의 자를 보고, 이 크레파스의 길이는 몇 센티미터(cm)인지 구하세요.',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        '왼쪽 끝은 0 cm에, 오른쪽 끝은 ' + len + ' cm에 맞닿아 있으므로 길이는 ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, '크레파스') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, '홍콩에서 자주 쓰는 길이의 단위 \'센티미터\'의 영어 약자는 무엇인가요?',
        'cm', ['kg', 'mL', 'km'],
        '센티미터의 약자는 cm(centimetre)입니다.', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, '다음 중 길이가 \'1센티미터(1 cm)\'에 가장 가까운 물건은 무엇인가요?',
        '초등학생 손톱의 너비', ['버스 한 대의 길이', '교실 칠판의 길이', '책상 한 개의 높이'],
        '손톱 너비가 약 1센티미터이므로 1 cm의 길이를 익히는 데 좋은 기준이 됩니다!', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, '그림의 자를 보고, 이 연필의 길이는 몇 센티미터인지 구하세요.',
        len + ' 센티미터', [(len + 1) + ' 센티미터', (len - 1) + ' 센티미터', '9 센티미터'],
        '0 cm부터 ' + len + ' cm까지 재었으므로 ' + len + ' 센티미터입니다.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, '연필') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, '빨간 종이 띠의 길이는 ' + a + ' cm이고, 노란 종이 띠의 길이는 ' + b + ' cm입니다. 두 종이 띠를 겹치지 않게 이어 붙이면 전체 길이는 몇 cm인가요?',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, '리본 가의 길이는 ' + a + ' 센티미터이고, 리본 나의 길이는 ' + b + ' 센티미터입니다. 리본 가는 리본 나보다 몇 센티미터 더 긴가요?',
        diff + ' 센티미터', [(a + b) + ' 센티미터', (diff + 1) + ' 센티미터', (diff - 1) + ' 센티미터'],
        a + ' − ' + b + ' = ' + diff + ' 센티미터입니다.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, '색 테이프의 원래 길이는 ' + a + ' cm인데, ' + cut + ' cm를 잘라 내고 남은 길이는 몇 cm인가요?',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, '자로 연필의 길이를 잴 때, 눈금을 바로 읽기 가장 편리하려면 연필의 한쪽 끝을 어디에 맞추어야 할까요?',
        '\'0\' 눈금선에 맞춘다(자는 연필에 평평하게 딱 대어야 함)',
        ['\'1\' 눈금선에 맞추고 오른쪽 끝 숫자를 바로 읽는다', '자를 비스듬히 놓는다', '자의 맨 끝 눈금이 없는 플라스틱 부분에 맞춘다'],
        '보통 길이를 잴 때는 물건의 한쪽 끝을 \'0\' 눈금선에 맞추고 자를 반듯하게 대어야 합니다!', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, '빨간 펜은 12 cm, 파란 펜은 9 cm, 초록 펜은 15 cm입니다. 어느 펜이 가장 길고 어느 펜이 가장 짧은가요?',
        '초록 펜이 가장 길고, 파란 펜이 가장 짧습니다', ['초록 펜이 가장 길고, 빨간 펜이 가장 짧습니다', '빨간 펜이 가장 길고, 파란 펜이 가장 짧습니다', '파란 펜이 가장 길고, 초록 펜이 가장 짧습니다'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, '민수가 \'한 뼘\'으로 책상을 재었더니 5뼘이었고, 아빠가 같은 책상을 뼘으로 재었더니 3뼘이었습니다. 왜 결과가 다를까요?',
        '사람마다 손의 크기가 다르기 때문에 센티미터처럼 통일된 표준 단위로 재어야 합니다',
        ['책상이 줄어들었기 때문입니다', '아빠가 잘못 세셨기 때문입니다', '민수가 잘못 재었기 때문입니다'],
        '임의로 정한 단위는 사람마다 길이가 다르므로 \'센티미터(cm)\' 같은 표준 단위를 사용해야 합니다!', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, '클립 한 개의 길이가 3 cm일 때, 한 줄로 나란히 놓은 클립 ' + n + ' 개의 길이가 칫솔 한 개의 길이와 똑같습니다. 이 칫솔의 길이는 몇 cm인가요?',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' 개의 3 cm를 더하면 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, '보통 작은 지우개 한 개의 길이는 약 몇 센티미터일까요?',
        '4 센티미터', ['40 센티미터', '100 센티미터', '0 센티미터'],
        '보통 지우개의 길이는 약 3~5센티미터입니다.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, '그림을 보세요. 자의 왼쪽이 부러졌습니다! 지우개가 "' + start + ' cm"에서 시작해 오른쪽 끝이 "' + end + ' cm"에 닿아 있습니다. 지우개의 실제 길이는 몇 cm인가요?',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        '부러진 자로 잴 때는 반드시 \'끝 눈금에서 시작 눈금을 빼야\' 합니다: ' + end + ' − ' + start + ' = ' + len + ' cm(오른쪽 끝 숫자만 그대로 읽지 마세요: ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, '지우개'), trap: '부러진 자로 잴 때 끝 눈금만 잘못 읽음' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, '그림을 보세요. 도윤이가 자의 \'1 cm\' 눈금을 연필의 왼쪽 끝에 맞추었더니 오른쪽 끝이 "' + end + ' cm"에 놓였습니다. 이 연필의 실제 길이는 몇 cm인가요?',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        '0 cm가 아니라 1 cm부터 재었습니다! 실제 길이 = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, '연필'), trap: '1 cm부터 잴 때 1을 빼는 것을 잊음' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, '두 면실의 양쪽 끝이 모두 0 cm와 8 cm에 맞추어져 있습니다. 실 가는 \'팽팽하게 당겨져 있고\', 실 나는 \'구불구불합니다\'. 실제로 어느 실이 더 길까요?',
        '실 나(구불구불한 실)가 더 길다', ['두 실의 길이가 같다', '실 가(팽팽한 실)가 더 길다', '알 수 없다'],
        '구불구불한 실 나를 팽팽하게 펴면 분명히 8 cm를 넘기 때문에 실제로는 실 나가 더 깁니다!',
        { mode: 'mc', trap: '양 끝이 같아도 구불구불한 실이 더 김' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, '학교에서 공원까지 가는 길은 3가지가 있습니다. 길 A는 곧고, 길 B와 길 C는 구불구불합니다. 어느 길의 거리가 가장 짧을까요?',
        '길 A(곧은 길)', ['길 B', '길 C', '세 길의 길이가 모두 같습니다'],
        '두 점 사이는 \'직선\' 거리가 가장 짧습니다!',
        { mode: 'mc', trap: '두 점 사이는 직선이 가장 짧음' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, '빨간 끈의 길이는 ' + a + ' cm이고, 파란 끈보다 ' + diff + ' cm 더 \'짧습니다\'. 파란 끈의 길이는 몇 cm인가요?',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        '빨간 끈이 더 짧다는 것은 파란 끈이 더 길다는 뜻이므로: ' + a + ' + ' + diff + ' = ' + b + ' cm입니다(\'짧다\'고 해서 무조건 빼면 안 됩니다!).',
        { mode: 'fill', trap: '거꾸로 비교하기 (\'짧다\'고 할 때 더하기)' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, '연필은 지우개보다 길고, 자는 연필보다 깁니다. 이 세 가지 학용품 중 【가장 짧은】 것은 무엇인가요?',
        '지우개', ['연필', '자', '길이가 모두 같습니다'],
        '자 > 연필 > 지우개이므로 지우개가 가장 짧습니다.',
        { mode: 'mc', trap: '세 물건의 길이를 비교해 가장 짧은 것 찾기' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(문장제) 클립은 2 cm부터 6 cm까지 재어지고, 크레파스는 3 cm부터 9 cm까지 재어집니다. 크레파스는 클립보다 몇 cm 더 긴가요?',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        '클립의 길이는 6 - 2 = 4 cm, 크레파스의 길이는 9 - 3 = 6 cm이므로 크레파스가 6 - 4 = 2 cm 더 깁니다!',
        { mode: 'word', trap: '두 눈금의 차이를 각각 빼서 비교하기' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(생각 키우기) 리본 한 줄을 똑같은 길이로 반 접은 뒤 자로 재었더니 길이가 ' + half + ' 센티미터였습니다. 이 리본을 펼쳤을 때 원래 길이는 몇 센티미터인가요?',
        full + ' 센티미터', [half + ' 센티미터', (half + 2) + ' 센티미터', (half - 2) + ' 센티미터'],
        '반으로 접은 두 부분의 길이가 각각 ' + half + ' 센티미터이므로, 펼친 원래 길이 = ' + half + ' + ' + half + ' = ' + full + ' 센티미터입니다!',
        { mode: 'word', trap: '반으로 접은 리본의 원래 길이(2배) 구하기' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, '\'1달러\' 동전 1개는 \'1각\' 동전 몇 개로 바꿀 수 있나요?',
        '10개', ['2개', '5개', '100개'],
        '1달러 = 10각이므로 1각 동전 10개로 바꿀 수 있습니다.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '\'1달러\' 동전 1개는 \'' + (is5 ? '5각' : '2각') + '\' 동전 몇 개로 딱 맞게 바꿀 수 있나요?',
        is5 ? '2개' : '5개', is5 ? ['5개', '10개', '1개'] : ['2개', '10개', '4개'],
        is5 ? '5각 + 5각 = 10각 = 1달러 (2개).' : '2각 5개 = 10각 = 1달러.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, '홍콩에서 통용되는 동전 중 테두리가 특이한 \'물결 모양(12각 물결 테두리)\'인 동전은 얼마짜리인가요?',
        '2달러', ['1원', '5달러', '10원'],
        '홍콩의 2달러 동전(및 2각 동전)은 구별하기 쉽도록 물결 모양 테두리로 만들어졌습니다!', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, '홍콩에서 바깥쪽은 은색, 안쪽은 금색인 \'이중 색 동전\'이면서 액면가가 가장 큰 동전은 무엇인가요?',
        '10원', ['5달러', '2달러', '1원'],
        '10달러 동전은 홍콩에서 액면가가 가장 큰 금색·은색 이중 색 동전입니다.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '\'10달러\' 동전 1개는 \'' + (is5 ? '5달러' : '2달러') + '\' 동전 몇 개로 딱 맞게 바꿀 수 있나요?',
        is5 ? '2개' : '5개', is5 ? ['5개', '10개', '4개'] : ['2개', '10개', '4개'],
        is5 ? '5 + 5 = 10달러이므로 2개로 바꿉니다.' : '2달러 5개 = 10달러이므로 5개로 바꿉니다.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, '저금통 안에 ' + n5 + ' 개의 5달러, ' + n2 + ' 개의 2달러와 ' + n1 + ' 개의 1달러 동전이 있습니다. 모두 몇 달러인가요?',
        tot + ' 원', [(n5 + n2 + n1) + ' 원', (tot + 2) + ' 원', (tot - 1) + ' 원'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, '책상 위에 5각 동전 1개, 2각 동전 1개, 1각 동전 1개가 있습니다. 모두 합하면 몇 각인가요?',
        totC + ' 각', ['3각', '10각', '7각'],
        '5 + 2 + 1 = 8각입니다.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, '지우개 1개의 가격은 ' + p + ' 달러입니다. 민수가 10달러 동전 1개를 냈다면 거스름돈은 몇 달러를 받아야 하나요?',
        change + ' 원', [p + ' 원', (change + 1) + ' 원', (10 + p) + ' 원'],
        '10 − ' + p + ' = ' + change + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, '빵 1개는 ' + p1 + ' 달러이고, 우유 1팩은 ' + p2 + ' 달러입니다. 모두 몇 달러를 내야 하나요?',
        tot + ' 원', [Math.abs(p1 - p2) + ' 원', (tot + 1) + ' 원', (tot - 1) + ' 원'],
        p1 + ' + ' + p2 + ' = ' + tot + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, '다음 중 홍콩에 【없는】 동전은 무엇인가요?',
        '3달러', ['2달러', '5각', '2각'],
        '홍콩 동전에는 1각, 2각, 5각, 1달러, 2달러, 5달러, 10달러가 있으며, 3달러 동전은 없습니다.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, '1개의 ' + d + ' 달러 동전과 1개의 ' + c + ' 각 동전을 합하면 얼마인가요?',
        d + ' 달러 ' + c + ' 각', [(d + c) + ' 원', (d + c) + ' 각', c + ' 달러 ' + d + ' 각'],
        '달러와 각은 따로 읽고 쓰므로, 모두 합하면 ' + d + ' 달러 ' + c + ' 각입니다(단순히 ' + d + ' + ' + c + ' 처럼 바로 더하면 안 됩니다!).', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' 개의 \'5달러\' 동전을 모두 합하면 몇 달러인가요?',
        (n * 5) + ' 원', [(n + 5) + ' 원', (n * 2) + ' 원', (n * 10) + ' 원'],
        n + ' 개의 5를 더하면 = ' + (n * 5) + ' 원입니다.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, '민수는 \'1각 동전 5개\'를 가지고 있고, 지민이는 \'1달러 동전 1개\'를 가지고 있습니다. 누구의 돈이 더 많고, 몇 각 더 많은가요?',
        '지민이가 5각 더 많습니다', ['동전이 5개이므로 민수가 더 많습니다', '두 사람의 돈이 같습니다', '지민이가 1각 더 많습니다'],
        '민수는 5각, 지민이는 1달러 = 10각을 가지고 있으므로 지민이가 민수보다 10 - 5 = 5각 더 많습니다(동전 개수만 세면 안 됩니다!).',
        { mode: 'mc', trap: '동전 개수로 금액의 크기를 잘못 판단하기' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, '\'5각\' 동전 3개를 모두 합하면 몇 달러 몇 각인가요?',
        '1달러 5각', ['15달러', '3달러 5각', '8각'],
        '5각 + 5각 + 5각 = 15각 = 1달러 5각입니다!',
        { mode: 'mc', trap: '15각은 받아올림하여 1달러 5각으로 쓰기' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, '사탕 1개의 가격은 ' + c + ' 각입니다. 서연이가 \'1달러\' 동전 1개를 냈다면 거스름돈은 몇 각을 받아야 하나요?',
        ch + ' 각', [(c - 1) + ' 각', '1달러 ' + c + ' 각', (10 + c) + ' 각'],
        '1달러를 10각으로 바꾸면: 10각 - ' + c + ' 각 = ' + ch + ' 각입니다!',
        { mode: 'fill', trap: '달러에서 각을 뺄 때는 먼저 10각으로 바꾸기' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, '공책 1권의 가격은 ' + p + ' 달러입니다. 현우가 【5달러 동전 2개】를 냈다면 거스름돈은 몇 달러를 받아야 하나요?',
        ch + ' 원', [(p - 5) + ' 원', (ch + 5) + ' 원', p + ' 원'],
        '5달러 2개 = 10달러이므로, 거스름돈은 10 - ' + p + ' = ' + ch + ' 원입니다.',
        { mode: 'fill', trap: '여러 개의 동전은 먼저 낸 총금액부터 합산하기' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, '홍콩 동전으로 \'8달러\'를 딱 맞게 만들려면 【가장 적게】 몇 개의 동전이 필요한가요?',
        '3개 (5달러, 2달러, 1달러 각 1개)', ['4개 (2달러 4개)', '8개 (1달러 8개)', '2개 (5달러와 3달러)'],
        '홍콩에는 3달러 동전이 없으므로 가장 적게는 5달러 + 2달러 + 1달러 = 동전 3개가 필요합니다!',
        { mode: 'mc', trap: '가장 적은 동전 개수로 금액 맞추기 (3달러 동전 없음)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, '도윤이는 15달러를 가지고 있고, ' + p1 + ' 달러짜리 연필 1자루와 ' + p2 + ' 달러짜리 지우개 1상자를 사려고 합니다. 도윤이가 가진 돈으로 충분한가요? 부족하다면 몇 달러가 더 필요한가요?',
        '부족하며, 모자라는 돈은 ' + need + ' 원', ['충분하며, 남는 돈은 ' + need + ' 원', '부족하며, 3달러가 더 필요합니다', '딱 맞습니다'],
        '9 + 8 = 17달러 > 15달러이므로 부족한 금액은 17 - 15 = ' + need + ' 원입니다.',
        { mode: 'mc', trap: '두 물건 값의 합계와 가진 돈 비교하기' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(생각 키우기) 지갑 안에 5달러 1개, 2달러 3개, 1달러 4개가 있습니다. 거스름돈 없이 \'7달러\'를 딱 맞게 내려 할 때, 다음 중 【올바르지 않은】 방법은 어느 것인가요?',
        '5달러 1개 + 2달러 2개',
        ['5달러 1개 + 2달러 1개', '2달러 3개 + 1달러 1개', '5달러 1개 + 1달러 2개'],
        '5달러 1개 + 2달러 2개 = 9달러이므로(7달러가 아님!) 틀렸으며, 나머지 세 가지는 딱 7달러가 됩니다!',
        { mode: 'mc', trap: '여러 동전 조합으로 정해진 금액 맞추기' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(문장제) 어묵 꼬치 1개는 ' + p + ' 달러입니다. 지민이가 2꼬치를 사고 10달러 동전 1개를 냈다면 거스름돈은 몇 달러를 받아야 하나요?',
        change + ' 원', ['6달러', '8달러', '4달러'],
        '2꼬치는 모두 4 + 4 = 8달러이므로 거스름돈은 10 - 8 = ' + change + ' 원입니다.',
        { mode: 'word', trap: '같은 물건 2개를 사고 거스름돈 구하기' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, '그림의 시계는 지금 몇 시인가요?',
        h + ' 시 정각', [h + ' 시 반', '12시 정각', (h === 11 ? 10 : h + 1) + ' 시 정각'],
        '긴바늘(분침)이 12를 가리키고, 짧은바늘(시침)이 ' + h + ' 쪽을 가리키므로 ' + h + ' 시 정각입니다.',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, '그림의 시계는 지금 몇 시인가요?',
        h + ' 시 반', [h + ' 시 정각', (h + 1) + ' 시 반', '6시 정각'],
        '긴바늘이 6을 가리키고, 짧은바늘이 딱 ' + h + ' 와(과) ' + (h + 1) + ' 한가운데에 있으므로 ' + h + ' 시 반입니다!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, '아날로그 시계(바늘시계)에서 더 \'짧은\' 바늘과 더 \'긴\' 바늘을 각각 무엇이라고 부르나요?',
        '짧은 바늘은 시침, 긴 바늘은 분침', ['짧은 바늘은 분침, 긴 바늘은 시침', '두 바늘 모두 시침이라고 부른다', '짧은 바늘은 초침, 긴 바늘은 시침'],
        '기억하기: \'짧고 통통한 바늘은 시침, 길고 가느다란 바늘은 분침\'입니다.', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, '시계가 \'몇 시 정각\'(정시)을 나타낼 때, 분침은 항상 어떤 숫자를 가리키나요?',
        '12', ['6', '3', '9'],
        '정각일 때 분침은 반드시 맨 위의 12를 가리킵니다.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, '시계가 \'몇 시 반\'을 나타낼 때, 분침은 항상 어떤 숫자를 가리키나요?',
        '6', ['12', '3', '9'],
        '몇 시 반일 때 분침은 딱 반 바퀴를 돌아 맨 아래의 6을 가리킵니다.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, '그림을 보세요. 시침과 분침이 완전히 겹쳐서 함께 \'12\'를 가리키고 있습니다. 지금 몇 시인가요?',
        '12시 정각', ['12시 반', '6시 정각', '1시 정각'],
        '시침과 분침이 모두 12를 가리키므로 12시 정각입니다!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, '그림을 보세요. 분침이 12를, 시침이 6을 가리켜 두 바늘이 일직선을 이루고 있습니다. 지금은 몇 시일까요?',
        '6시 정각', ['12시 반', '6시 반', '12시 정각'],
        '분침이 12를 가리키면 정각이고 시침이 6을 가리키므로 6시 정각입니다.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, '지금은 ' + h + ' 시 정각입니다. 1시간 후는 몇 시일까요?',
        (h + 1) + ' 시 정각', [h + ' 시 반', (h + 2) + ' 시 정각', (h - 1) + ' 시 정각'],
        h + ' + 1 = ' + (h + 1) + ' 시 정각입니다.', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, '이야기 시간은 ' + h + ' 시 반에 시작해서 2시간 후에 끝납니다. 끝나는 시각은 몇 시일까요?',
        (h + 2) + ' 시 반', [(h + 2) + ' 시 정각', (h + 1) + ' 시 반', (h + 3) + ' 시 반'],
        '2시간이 지나면 분침은 그대로이고 시침에 2를 더합니다: ' + (h + 2) + ' 시 반.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, '도서관은 ' + h1 + ' 시 정각부터 ' + h2 + ' 시 정각까지 열립니다. 모두 몇 시간 동안 열리나요?',
        dur + ' 시간', [(dur + 1) + ' 시간', (dur - 1) + ' 시간', h2 + ' 시간'],
        h2 + ' − ' + h1 + ' = ' + dur + ' 시간입니다.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, '지금은 ' + h + ' 시 정각에서 \'반 시간\'이 더 지나면 몇 시일까요?',
        h + ' 시 반', [(h + 1) + ' 시 정각', (h + 1) + ' 시 반', (h - 1) + ' 시 반'],
        h + ' 시 정각에서 반 시간이 지나면 ' + h + ' 시 반.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, '그림은 민수가 아침에 제시간에 학교에 등교한 시각을 나타낸 것입니다. 몇 시일까요?',
        '8시 정각', ['8시 반', '12시 정각', '9시 정각'],
        '분침이 12를 가리키고 시침이 8을 가리키므로 8시 정각입니다.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, '그림을 보세요. 짧은바늘이 \'' + h + '"와(과) "' + (h + 1) + '\' 한가운데에 있고 긴바늘이 6을 가리키고 있습니다. 지금은 몇 시일까요? (실수로 ' + (h + 1) + ' 시 반으로 읽지 않도록 주의하세요!)',
        h + ' 시 반', [(h + 1) + ' 시 반', h + ' 시 정각', (h + 1) + ' 시 정각'],
        '시침이 막 ' + h + ' 을(를) 지나 아직 ' + (h + 1) + ' 에 닿지 않았으므로 막 지나온 수로 읽어야 합니다— ' + h + ' 시 반입니다!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: '몇 시 반을 뒤의 더 큰 숫자로 잘못 읽기' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, '그림을 보세요. 짧은바늘이 \'12\'와 \'1\' 사이에 있고 긴바늘이 6을 가리키고 있습니다. 지금은 몇 시일까요? (매우 자주 틀리는 함정!)',
        '12시 반', ['1시 반', '6시 정각', '12시 정각'],
        '시침이 12를 막 지나고 아직 1에 닿지 않았으므로 \'12시 반\'입니다(1이 더 작다고 해서 1시 반으로 읽지 마세요!).',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: '12시 반을 1시 반으로 잘못 읽기' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, '지금은 ' + h + ' 시 반에서 \'반 시간\'이 더 지나면 몇 시가 될까요?',
        (h + 1) + ' 시 정각', [h + ' 시 정각', (h + 1) + ' 시 반', (h + 2) + ' 시 정각'],
        '반 시간 + 반 시간 = 1시간이므로 분침이 6에서 12로 이동해 정각이 됩니다: ' + (h + 1) + ' 시 정각!',
        { mode: 'mc', trap: '반 시에 반 시간을 더해 다음 정각으로 올림하기' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, '그림의 시계를 보세요. 긴바늘이 6을 가리키고 짧은바늘이 6과 7 사이에 있습니다. 지금은 몇 시일까요?',
        '6시 반', ['7시 반', '6시 정각', '12시 반'],
        '시침이 6을 막 지났고 분침이 6을 가리키므로 6시 반입니다.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: '6시 반과 6시 정각 혼동' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, '지금은 \'1시 정각\'입니다. 【1시간 전】은 몇 시였을까요?',
        '12시 정각', ['0시 정각', '2시 정각', '11시 정각'],
        '시계 판에서 1 바로 앞 칸은 12이므로 1시간 전은 12시 정각입니다!',
        { mode: 'mc', trap: '1시에서 1시간 전 계산 시 12를 거치는 순환' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' 하고 ' + p[1] + ' 은(는) 2시 정각에 공원으로 동시에 출발했습니다. ' + p[0] + ' 은(는) 2시 반에 도착했고, ' + p[1] + ' 은(는) 3시 정각에 도착했습니다. 누가 더 빠르게 걸었나요?',
        p[0] + ' 이(가) 더 빠르다', [p[1] + ' 이(가) 더 빠르다', '두 사람 모두 똑같이 빠르다', '비교할 수 없습니다'],
        p[0] + ' 은(는) 반 시간밖에 걸리지 않았고, ' + p[1] + ' 은(는) 1시간이 걸렸습니다. 일찍 도착하거나 시간이 적게 걸리면 더 빠릅니다!',
        { mode: 'mc', trap: '더 일찍 도착하면 속력이 더 빠름을 의미' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(응용문제) 낮 파티가 \'11시 반\'에 시작해서 2시간 동안 열립니다. 파티는 몇 시에 끝날까요?',
        '1시 반', ['13시 정각', '12시 반', '2시 반'],
        '11시 반 → 12시 반(1시간 후) → 1시 반(2시간 후)!',
        { mode: 'mc', trap: '12시를 넘는 시계 순환' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(생각하는 문제) 그림의 시계가 【반 시간 느리게】 가고 있습니다. 지금 정확한 시각은 몇 시일까요?',
        (h + 1) + ' 시 정각', [h + ' 시 정각', (h + 1) + ' 시 반', (h - 1) + ' 시 반'],
        '시계는 ' + h + ' 시 반을 가리키고 있으며, 반 시간이 느리므로 정확한 시각을 구하려면 반 시간 앞으로 돌려야 합니다 → ' + (h + 1) + ' 시 정각!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: '시계가 느릴 때 정확한 시각을 구하려면 앞으로 돌려야 함' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['ko'];
  B.P1 = B.P1 || {};

  var DOWS = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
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
      return H.mkQ(1, '일주일은 모두 며칠인가요?',
        '7일', ['5일', '6일', '10일'],
        '일주일은 일요일부터 토요일까지 모두 7일입니다.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, '1년은 모두 몇 개월인가요?',
        '12개월', ['10개월', '7개월', '14개월'],
        '1년은 1월부터 12월까지 모두 12개월입니다.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, '오늘은 ' + DOWS[d] + ' 입니다. 내일은 무슨 요일일까요?',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' 의 다음 날은 ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, '오늘은 ' + DOWS[d] + ' 입니다. 어제는 무슨 요일일까요?',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' 의 전날은 ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, '요일 중 ' + DOWS[before] + ' 하고 ' + DOWS[after] + ' 사이에 있는 날은 무슨 요일일까요?',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        '순서는 ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' 월의 ' + (askNext ? '다음 달' : '이전 달') + ' 은 몇 월일까요?',
        ans + ' 월', [w1 + ' 월', w2 + ' 월', m + ' 월'],
        m + ' 월 ' + (askNext ? '다음은 ' : '앞은 ') + ans + ' 월입니다.', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' 월은 큰 달입니다. 이 달은 모두 며칠인가요?',
        '31일', ['30일', '28일', '29일'],
        '1, 3, 5, 7, 8, 10, 12월은 모두 큰 달이며, 매달 31일까지 있습니다.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' 월은 작은 달입니다. 이 달은 모두 며칠인가요?',
        '30일', ['31일', '28일', '29일'],
        '4, 6, 9, 11월은 모두 작은 달이며, 매달 30일까지 있습니다.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, '아래 ' + m + ' 월 달력을 보고 ' + m + ' 월 1일은 무슨 요일일까요?',
        DOWS[sd], wr,
        '달력에서 숫자 \'1\'이 있는 세로줄을 찾아 위로 올라가면 ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' 월', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, '아래 ' + m + ' 월 달력을 보고 ' + m + ' 월 ' + day + ' 일은 무슨 요일일까요?',
        DOWS[ansDow], wr,
        '날짜 ' + day + ' 일이 있는 세로줄을 찾으면 위쪽 요일이 ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' 월', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, '아래 ' + m + ' 월 달력에서 이번 달의 첫 번째 ' + DOWS[targetDow] + ' 은 며칠인가요?',
        firstDay + ' 일', [(firstDay + 7) + ' 일', (firstDay + 1) + ' 일', (firstDay === 1 ? 2 : firstDay - 1) + ' 일'],
        '달력의 ' + DOWS[targetDow] + ' 세로줄 맨 위에 있는 날짜를 보면 ' + firstDay + ' 일입니다.',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' 월', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, '쉬는 시간 전시회가 1주일과 ' + extra + ' 일 더 열립니다. 모두 며칠 동안 열리나요?',
        tot + ' 일', [(extra + 5) + ' 일', (tot + 1) + ' 일', (tot - 1) + ' 일'],
        '1주일 = 7일이므로, 7 + ' + extra + ' = ' + tot + ' 일입니다.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, '아래 달력을 보세요. ' + m + ' 월 ' + d1 + ' 일이 ' + DOWS[dow] + ' 이라면 다음 ' + DOWS[dow] + ' 은 ' + m + ' 월 며칠일까요?',
        d2 + ' 일', [(d1 + 6) + ' 일', (d1 + 8) + ' 일', (d1 + 10) + ' 일'],
        '1주일이 지날 때마다 7일을 더합니다: ' + d1 + ' + 7 = ' + d2 + ' 일(실수로 6이나 10을 더하지 마세요!).',
        { mode: 'fill', trap: '다음 주를 계산할 때 6일이나 10일을 잘못 더함', svg: H.SVG1.miniCal(m + ' 월', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '【어제】가 ' + DOWS[yest] + ' 이었다면, 【내일】은 무슨 요일일까요?',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        '어제는 ' + DOWS[yest] + ' → 오늘은 ' + DOWS[today] + ' → 내일은 ' + DOWS[tom] + ' (1일만 더해 오늘 요일로 답하지 마세요!).',
        { mode: 'mc', trap: '어제를 주고 내일을 물을 때 오늘을 건너뛰고 계산함' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '【내일】이 ' + DOWS[tom] + ' 이라면, 【어제】는 무슨 요일이었을까요?',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        '내일은 ' + DOWS[tom] + ' → 오늘은 ' + DOWS[today] + ' → 어제는 ' + DOWS[yest] + ' (2일을 거꾸로 세어야 합니다!).',
        { mode: 'mc', trap: '내일을 주고 어제를 물을 때 1일만 거꾸로 셈' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? '윤년' : '평년') + ' 의 2월은 며칠까지 있나요?',
        (isLeap ? '29일' : '28일'), [(isLeap ? '28일' : '29일'), '30일', '31일'],
        '2월은 가장 짧은 달로, 평년에는 28일, 윤년에는 29일이 있습니다(절대 30일이 아닙니다!).',
        { mode: 'mc', trap: '2월을 30일로 잘못 알거나 평년과 윤년을 혼동함' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' 첫날인 ' + DOWS[sd] + ' 부터(' + DOWS[sd] + ' 포함) 연속으로 ' + dur + ' 일 동안 수영하러 가면 마지막 날은 무슨 요일인가요?',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        '첫날인 ' + DOWS[sd] + ' 을(를) 첫째 날로 하여 하루씩 ' + dur + ' 일 세면 마지막 날은 ' + DOWS[endDow] + ' 입니다(바로 더하지 않도록 주의: ' + dur + '!)。',
        { mode: 'mc', trap: '연속된 날수를 셀 때 첫째 날을 포함하지 않음' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, '12월의 다음 달은 몇 월인가요?',
          '1월', ['13월', '11월', '2월'],
          '일 년은 12달뿐이므로, 12월 다음에는 새해의 1월이 됩니다(13월은 없습니다!).',
          { mode: 'mc', trap: '12월 다음을 13월로 잘못 답함' });
      }
      return H.mkQ(2, '1월의 바로 전 달은 몇 월인가요?',
        '12월', ['0월', '2월', '11월'],
        '1월 바로 전 달은 지난해의 12월입니다(0월은 없습니다!).',
        { mode: 'mc', trap: '1월 이전 달을 0월로 잘못 답함' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5개' : '4개';
      return H.mkQ(3, m + ' 월은 모두 31일까지 있고, 1일은 ' + DOWS[sd] + ' 입니다(아래 그림 참고). 이 ' + m + ' 월 한 달 동안 다음 요일은 모두 몇 번 있나요? ' + DOWS[target] + '?',
        ans, [askFive ? '4개' : '5개', '3번', '6개'],
        '1일부터 7일씩 더하며 찾아보면 1일, 8일, 15일, 22일, 29일은 모두 ' + DOWS[sd] + ' (총 5번)이고, ' + DOWS[(sd + 4) % 7] + ' 은(는) 5일, 12일, 19일, 26일(총 4번)입니다.',
        { mode: 'mc', trap: '심화 달력 한 달 전체 추론(29/30/31일에 5번째 요일이 생김)', svg: H.SVG1.miniCal(m + ' 월', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '【모레】는 ' + DOWS[d] + ' 입니다. 【오늘】부터 ' + k + ' 일 뒤는 무슨 요일인가요?',
        DOWS[ans], wr,
        '모레가 ' + DOWS[d] + ' 이므로 → 먼저 2일을 거꾸로 세면 오늘은 ' + DOWS[today] + ' 이고, 여기에 ' + k + ' 일을 더하면 ' + DOWS[ans] + '!',
        { mode: 'mc', trap: '"오늘"을 먼저 구하지 않고 모레부터 바로 셈' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, '아래 그림은 어떤 입체도형인가요?',
        '각기둥', ['원기둥', '각뿔', '구'],
        '위아래 두 밑면의 크기와 모양이 같고, 옆면이 평평한 사각형인 입체도형은 각기둥입니다.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, '아래 그림은 어떤 입체도형인가요?',
        '원기둥', ['각기둥', '원뿔', '구'],
        '위아래 두 밑면이 같은 크기의 원이고, 가운데가 굽은 면인 입체도형은 원기둥입니다.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, '아래 그림은 어떤 입체도형인가요?',
        '각뿔', ['각기둥', '원뿔', '원기둥'],
        '뾰족한 꼭짓점이 하나 있고, 모든 면이 평평한 면(옆면은 삼각형)인 입체도형은 각뿔입니다.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, '아래 그림은 어떤 입체도형인가요?',
        '원뿔', ['각뿔', '원기둥', '구'],
        '뾰족한 꼭짓점이 하나 있고, 원 모양의 밑면 하나와 굽은 옆면을 가진 입체도형은 원뿔입니다.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, '아래 그림은 어떤 입체도형인가요?',
        '구', ['원기둥', '원뿔', '각기둥'],
        '겉면 전체가 둥글고 매끄러운 굽은 면으로 되어 있고, 평평한 면이나 뾰족한 꼭짓점이 없는 입체도형은 구입니다.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['농구공', '탁구공', '축구공', '유리구슬']);
      return H.mkQ(1, '"' + obj + '"의 모양은 어떤 입체도형과 가장 비슷한가요?',
        '구', ['원기둥', '원뿔', '각기둥'],
        obj + ' 둥글둥글하므로 구에 속합니다.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['음료수 캔', '두루마리 휴지', '원통형 감자칩 통', '둥근 건전지']);
      return H.mkQ(1, '"' + obj + '"의 모양은 어떤 입체도형과 가장 비슷한가요?',
        '원기둥', ['각기둥', '원뿔', '구'],
        obj + ' 위아래가 모두 원 모양의 평평한 면이고, 가운데가 굽은 면이므로 원기둥에 속합니다.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['각티슈 상자', '신발 상자', '루빅스 큐브', '직육면체 벽돌']);
      return H.mkQ(1, '"' + obj + '"의 모양은 어떤 입체도형과 가장 비슷한가요?',
        '각기둥', ['원기둥', '각뿔', '원뿔'],
        obj + ' 모두 평평한 면이고 위아래 두 밑면이 같으므로 각기둥에 속합니다.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['아이스크림 콘', '생일 고깔모자', '도로 옆 안전 고깔(라바콘)', '크리스마스 고깔모자']);
      return H.mkQ(1, '"' + obj + '"의 모양은 어떤 입체도형과 가장 비슷한가요?',
        '원뿔', ['각뿔', '원기둥', '구'],
        obj + ' 밑면이 원 모양이고 위쪽이 뾰족하므로 원뿔에 속합니다.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, '평평한 책상 위에서 살짝 밀었을 때, 어떤 입체도형이 【어느 방향으로든】 가장 잘 굴러갈까요?',
        '구', ['각기둥', '각뿔', '정육면체'],
        '구는 전체가 굽은 면으로 되어 있고 평평한 면이 없어서 사방 어느 쪽으로든 가장 잘 굴러갑니다.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? '각기둥' : '각뿔';
      return H.mkQ(1, '다음 입체도형 중 【모든 면이 평평한 면】이고 굽은 면이 전혀 없는 것은 무엇인가요?',
        ans, ['원기둥', '원뿔', '구'],
        ans + ' 모든 면이 평평한 면입니다. 원기둥, 원뿔, 구에는 모두 굽은 면이 있습니다.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, '원기둥 한 개에는 【평평한 면】이 몇 개 있나요?',
        '2개', ['1개', '0개', '3번'],
        '원기둥에는 위쪽과 아래쪽에 원 모양의 평평한 면 2개만 있고, 가운데에는 굽은 면 1개가 있습니다.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, '아래 그림의 "원기둥"에 대한 설명 중 【옳은】 것은 어느 것인가요?',
        '평평한 면을 아래로 놓으면 안정적으로 쌓을 수 있고, 굽은 면을 옆으로 뉘어 놓으면 굴릴 수 있습니다',
        ['전혀 굴릴 수 없고, 쌓기만 할 수 있습니다', '굴릴 수만 있고, 절대 안정적으로 세울 수 없습니다', '뾰족한 꼭짓점이 하나 있습니다'],
        '원기둥은 평평한 면 2개와 굽은 면 1개가 있어서 세우면 높이 쌓을 수 있고, 옆으로 뉘면 굴릴 수 있습니다!',
        { mode: 'mc', trap: '원기둥이 굴리기만 하거나 쌓기만 할 수 있다고 잘못 생각함', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, '각뿔과 원뿔에는 모두 뾰족한 꼭짓점이 하나 있는데, 이 중 【굽은 면이 전혀 없는】 입체도형은 무엇인가요?',
        '각뿔', ['원뿔', '둘 다 굽은 면이 없습니다', '둘 다 굽은 면이 있습니다'],
        '각뿔의 옆면과 밑면은 모두 평평한 면이지만, 원뿔의 옆면은 굽은 면입니다!',
        { mode: 'mc', trap: '각뿔과 원뿔의 굽은 면 유무를 혼동함', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['원뿔', 'cone', '아이스크림 콘(원뿔)을 뾰족한 꼭짓점이 아래로 향하게 거꾸로 들었을 때'],
        ['원기둥', 'cylinder', '음료수 캔(원기둥)을 책상 위에 옆으로 뉘어 놓았을 때'],
        ['각기둥', 'prism', '각티슈 상자(각기둥)를 세로로 똑바로 세워 놓았을 때']
      ]);
      var others = ['각기둥', '원기둥', '원뿔', '구'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + ', 이것은 지금 어떤 입체도형에 속하나요?',
        pair[0], others,
        '놓는 방향을 바꾸어도 입체도형의 모양은 변하지 않으므로 여전히 ' + pair[0] + '!',
        { mode: 'mc', trap: '놓는 방향이 바뀌면 입체도형의 종류도 바뀐다고 잘못 생각함', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, '구 한 개에는 【평평한 면】이 몇 개 있나요?',
        '0개', ['1개', '2개', '4개'],
        '구는 겉면 전체가 굽은 면이고 평평한 면이 하나도 없으므로 평평한 면의 수는 0개입니다!',
        { mode: 'mc', trap: '구의 굽은 면 1개를 평평한 면 1개로 착각함' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, '어린이가 쌓기나무로 높은 탑을 쌓으려고 합니다. 다음 입체도형 중 다른 도형을 위에 올리기 위해 맨 아래층에 놓기에 【가장 알맞지 않은】 것은 무엇인가요?',
        '구', ['정육면체(각기둥)', '직육면체(각기둥)', '똑바로 세운 원기둥'],
        '구는 평평한 면이 없어서 맨 아래층에 놓으면 굴러가 버리므로 위의 쌓기나무를 안정적으로 받칠 수 없습니다!',
        { mode: 'mc', trap: '받치는 면이 평평한 면이어야 함을 고려하지 않음' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, '"원기둥"과 "원뿔"의 공통점은 무엇인가요?',
        '둘 다 원 모양의 밑면과 굽은 면이 있습니다',
        ['둘 다 뾰족한 꼭짓점이 있습니다', '둘 다 평평한 면이 2개 있습니다', '둘 다 모두 평평한 면으로 이루어져 있습니다'],
        '원기둥과 원뿔에는 모두 굽은 면과 원 모양의 평평한 밑면이 있습니다(원기둥은 원 모양 밑면이 2개이고 뾰족한 꼭짓점이 없으며, 원뿔은 원 모양 밑면 1개와 뾰족한 꼭짓점 1개가 있습니다).',
        { mode: 'mc', trap: '기둥 모양과 뿔 모양 입체도형의 공통 특징을 혼동함' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' 다음과 같이 ' + nPrism + ' 개의 각기둥, ' + nPyr + ' 개의 각뿔, ' + nCyl + ' 개의 원기둥, ' + nCone + ' 개의 원뿔과 ' + nSph + ' 개의 구를 사용하여 성을 쌓았습니다. 이 중에서 【굽은 면이 있는】 입체도형은 모두 몇 개인가요?',
        curved + ' 개', [tot + ' 개', (nCyl + nSph) + ' 개', (nPrism + nPyr) + ' 개'],
        '굽은 면이 있는 입체도형은 원기둥, 원뿔, 구입니다: ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' 개입니다(각기둥과 각뿔은 모두 평평한 면뿐이므로 세지 않습니다!).',
        { mode: 'fill', trap: '심화 분류 선별: 원뿔을 빠뜨리거나 각기둥·각뿔을 잘못 더함' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: '뾰족한 꼭짓점이 1개 있고, 밑면은 평평한 원 모양이며, 옆면은 굽어 있어요', ans: '원뿔', wr: ['각뿔', '원기둥', '구'] },
        { clue: '뾰족한 꼭짓점은 없고, 크기가 같은 원 모양의 평평한 면이 2개 있으며, 옆으로 뉘면 굴러가요', ans: '원기둥', wr: ['원뿔', '각기둥', '구'] },
        { clue: '뾰족한 꼭짓점이 1개 있고, 만져 보면 모두 평평한 면이라 굽은 면이 전혀 없어요', ans: '각뿔', wr: ['원뿔', '각기둥', '원기둥'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, '수수께끼 상자 안에 입체도형이 하나 들어 있습니다. 민수가 손을 넣어 만져 보고 말했습니다. "' + r.clue + '." 이 입체도형은 무엇인가요?',
        r.ans, r.wr,
        '단서 "' + r.clue + '"에 따르면, 이 도형은 분명히 ' + r.ans + '!',
        { mode: 'mc', trap: '심화 종합 특징 추론' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, '아래 그림은 어떤 평면도형인가요?',
        '삼각형', ['사각형', '오각형', '원'],
        '도형이 3개의 직선으로 둘러싸여 있고 각이 3개 있으므로 삼각형입니다.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, '아래 그림은 어떤 평면도형인가요?',
        '사각형', ['삼각형', '오각형', '육각형'],
        '도형이 4개의 직선으로 둘러싸여 있으므로 사각형입니다.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, '곧은 변의 수를 세어 보세요. 아래 그림은 어떤 평면도형인가요?',
        '오각형', ['사각형', '육각형', '삼각형'],
        '세어 보니 곧은 변이 5개이므로 오각형입니다.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, '곧은 변의 수를 세어 보세요. 아래 그림은 어떤 평면도형인가요?',
        '육각형', ['오각형', '사각형', '삼각형'],
        '세어 보니 곧은 변이 6개이므로 육각형입니다.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, '아래 그림은 어떤 평면도형인가요?',
        '원', ['구', '삼각형', '사각형'],
        '이것은 평면도형인 원입니다(주의: 구는 입체도형이고, 평면도형일 때만 원이라고 합니다).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['삼각형', 3], ['사각형', 4], ['오각형', 5], ['육각형', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' 개'; });
      return H.mkQ(1, '도형 ' + p[0] + ' 에는 곧은 변이 몇 개 있나요?',
        p[1] + ' 개', wr,
        p[0] + ' 은(는) ' + p[1] + ' 개의 곧은 변으로 둘러싸여 있습니다.', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['삼각형', 3], ['사각형', 4], ['오각형', 5], ['육각형', 6]]);
      var wr = ['삼각형', '사각형', '오각형', '육각형'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, '닫힌 평면도형이 꼭 ' + p[1] + ' 개의 직선으로 둘러싸여 있다면, 이것은 어떤 도형인가요?',
        p[0], wr,
        '은(는) ' + p[1] + ' 개의 직선으로 둘러싸인 닫힌 도형은 ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, '원에는 【곧은 변】이 몇 개 있나요?',
        '0개', ['1개', '2개', '4개'],
        '원은 닫힌 곡선 1개로만 둘러싸여 있어 곧은 변이 없습니다(0개).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['교통카드 표면', '사각형', ['삼각형', '원', '오각형']],
        ['100원 동전 표면', '원', ['사각형', '삼각형', '육각형']],
        ['삼각자 표면', '삼각형', ['사각형', '원', '오각형']],
        ['벌집의 작은 칸', '육각형', ['사각형', '삼각형', '원']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + '"의 모양은 무엇인가요?',
        it[1], it[2],
        it[0] + ' 의 모양은 ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: '삼각형', 4: '사각형', 5: '오각형', 6: '육각형' };
      var wr = ['삼각형', '사각형', '오각형', '육각형'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, '곧은 빨대 ' + n + ' 개를 끝과 끝이 만나게 이어 닫힌 도형을 만들면 어떤 모양이 될까요?',
        map[n], wr,
        n + ' 개의 빨대는 곧은 변 ' + n + ' 개이므로 만들 수 있는 도형은 ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['삼각형', 3], ['오각형', 5], ['육각형', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' 개'; });
      return H.mkQ(1, '도형판에 고무줄로 ' + p[0] + ' 모양을 만들면 각이 모두 몇 개일까요?',
        p[1] + ' 개', wr,
        p[0] + ' 모두 ' + p[1] + ' 개의 변과 ' + p[1] + ' 개의 각이 있습니다.', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['오각형', '육각형', '삼각형', '원']);
      return H.mkQ(1, '다음 중 【평면도형】(입체도형이 아닌 것)은 무엇인가요?',
        ans, ['구', '원기둥', '각뿔'],
        ans + ' 은(는) 평면도형이고, 구, 원기둥, 각뿔은 모두 입체도형입니다.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['원기둥', 'cylinder', '원', ['삼각형', '사각형', '오각형']],
        ['원뿔', 'cone', '원', ['삼각형', '사각형', '육각형']],
        ['직육면체(사각기둥)', 'prism', '사각형', ['원', '삼각형', '오각형']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, '"' + c[0] + '"의 평평한 밑면에 인주를 묻혀 흰 종이에 찍으면 어떤 평면도형이 찍힐까요?',
        c[2], c[3],
        c[0] + ' 의 밑면 모양은 ' + c[2] + ' (이)므로, 찍혀 나오는 도형은 ' + c[2] + '!',
        { mode: 'mc', trap: '입체도형의 이름과 밑면의 평면도형 모양을 혼동함', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, '정사각형을 비스듬히 돌려 놓았을 때(뾰족한 꼭짓점이 위를 향하게), 이 도형은 여전히 사각형일까요?',
        '예, 여전히 정사각형(이자 사각형)입니다',
        ['아니요, 삼각형으로 변했습니다', '아니요, 오각형으로 변했습니다', '아니요, 원으로 변했습니다'],
        '도형을 돌려도 변의 수와 모양은 바뀌지 않으므로, 여전히 정사각형이자 사각형입니다!',
        { mode: 'mc', trap: '정사각형을 비스듬히 놓으면 정사각형/사각형이 아니라고 잘못 생각함' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, '지민이가 곧은 선 4개를 그렸는데, 그중 두 선이 이어지지 않고 틈이 벌어져 있습니다. 이 도형은 사각형일까요?',
        '아니요, 닫혀 있지 않기 때문입니다',
        ['예, 곧은 선이 4개 있기 때문입니다', '예, 곧은 변이 있기 때문입니다', '예, 오각형입니다'],
        '다각형은 곧은 선이 【서로 끝이 맞닿아 완전히 닫혀】 있어야 하므로, 틈이 있으면 사각형이 아닙니다!',
        { mode: 'mc', trap: '다각형은 반드시 닫혀 있어야 한다는 조건을 놓침' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, '피자 한 조각 모양은 "곧은 선 2개와 굽은 선 1개"로 둘러싸여 있습니다(부채꼴). 이 도형은 삼각형일까요?',
        '아니요, 삼각형은 모두 곧은 선으로만 둘러싸여야 하기 때문입니다',
        ['예, 변이 딱 3개 있기 때문입니다', '예, 사각형입니다', '예, 뾰족한 각이 있기 때문입니다'],
        '삼각형의 변 3개는 【반드시 모두 곧은 선】이어야 하며, 굽은 선이 하나라도 있으면 삼각형이 아닙니다!',
        { mode: 'mc', trap: '다각형의 모든 변은 반드시 곧은 선이어야 한다는 점을 놓침' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, '크기가 같은 정사각형 2개를 빈틈없이 나란히 붙이면, 바깥쪽 테두리는 어떤 도형이 될까요?',
        '직사각형(사각형)', ['팔각형', '육각형', '삼각형'],
        '정사각형 2개를 붙여도 바깥쪽 테두리는 여전히 곧은 변 4개뿐인 직사각형(사각형)이며, 절대로 팔각형이 아닙니다!',
        { mode: 'mc', trap: '변의 수를 그대로 더해서 팔각형이라고 잘못 답함' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, '초등학교 수학 분류에 따르면, 다음 중 【옳은】 설명은 무엇인가요?',
        '정사각형과 직사각형은 모두 사각형에 속합니다',
        ['직사각형만 사각형에 속하고, 정사각형은 아닙니다', '정사각형만 사각형에 속하고, 직사각형은 아닙니다', '정사각형, 직사각형, 원은 모두 사각형에 속합니다'],
        '곧은 선 4개로 둘러싸인 닫힌 평면도형은 모두 사각형이므로, 정사각형과 직사각형은 모두 사각형에 속합니다!',
        { mode: 'mc', trap: '정사각형과 직사각형이 모두 사각형에 속한다는 점을 놓침' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, '직사각형 색종이에는 원래 각이 4개 있습니다. 곧은 선을 따라 【작은 모서리 1개를 잘라 내면】, 남은 큰 종이는 어떤 도형이 될까요?',
        '오각형', ['삼각형', '사각형', '육각형'],
        '작은 모서리 1개를 잘라 내면 비스듬한 새 변이 1개 더 생겨 원래 4개였던 변이 5개가 되므로 오각형입니다!',
        { mode: 'mc', trap: '고급 공간 지각: 모서리 1개를 자르면 3개가 남아 삼각형이 된다고 잘못 생각함' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, '똑같은 작은 정사각형 2개를 빈틈없이 나란히 붙여 "日"자 모양(왼쪽과 오른쪽 각 1칸)으로 그렸습니다. 그림에서 【모두】 몇 개의 사각형을 찾을 수 있을까요?',
          '3번', ['2개', '4개', '1개'],
          '왼쪽 작은 정사각형 1개 + 오른쪽 작은 정사각형 1개 + 전체를 합친 큰 직사각형 1개 = 모두 3개의 사각형입니다!',
          { mode: 'fill', trap: '고급 도형 세기: 바깥쪽을 합친 큰 사각형을 빼먹고 셈' });
      }
      return H.mkQ(3, '큰 삼각형의 한 꼭짓점에서 밑변까지 곧은 선을 그어 왼쪽과 오른쪽의 작은 삼각형 2개로 나누었습니다. 그림에서 【모두】 몇 개의 삼각형을 찾을 수 있을까요?',
        '3번', ['2개', '4개', '1개'],
        '왼쪽 작은 삼각형 1개 + 오른쪽 작은 삼각형 1개 + 전체 큰 삼각형 1개 = 모두 3개의 삼각형입니다!',
        { mode: 'fill', trap: '고급 도형 세기: 바깥쪽의 큰 삼각형을 빼먹고 셈' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, '아래 그림에 그려진 선은 어떤 선인가요?',
        '직선', ['곡선', '원', '각뿔'],
        '이 선은 구부러지지 않고 반듯하므로 직선입니다.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, '아래 그림에 그려진 선은 어떤 선인가요?',
        '곡선', ['직선', '정사각형', '삼각형'],
        '이 선은 구불구불하게 휘어져 있으므로 곡선입니다.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, '아래 반원 모양의 테두리를 살펴보세요. 이 테두리는 어떤 선으로 이루어져 있나요?',
        '직선과 곡선이 모두 있습니다', ['직선만 있습니다', '곡선만 있습니다', '선이 없습니다'],
        '반원의 아래쪽은 직선이고, 위쪽 둥글게 솟은 부분은 곡선이므로 직선과 곡선이 모두 있습니다.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, '공책에 반듯한 직선을 그릴 때, 다음 중 어떤 학용품을 사용하면 좋을까요?',
        '자', ['둥근 동전', '지우개', '연필깎이'],
        '자의 곧은 모서리를 대고 그리면 반듯한 직선을 그릴 수 있습니다.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['책의 곧은 모서리', '칠판의 곧은 모서리', '팽팽하게 당긴 신발 끈', '문틀의 가장자리']);
      return H.mkQ(1, '다음 생활 속 모습 중 【직선】과 가장 비슷한 것은 무엇인가요?',
        straightObj, ['하늘의 무지개', '둥근 훌라후프', '구부러진 바나나 모양'],
        straightObj + ' 은(는) 휘어지지 않고 반듯하므로 직선의 예입니다.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['하늘의 무지개', '둥근 훌라후프', '물결 모양 리본', '바나나의 가장자리']);
      return H.mkQ(1, '다음 생활 속 모습 중 【곡선】과 가장 비슷한 것은 무엇인가요?',
        curveObj, ['자의 가장자리', '수학 교과서의 모서리', '팽팽하게 당긴 고무줄'],
        curveObj + ' 은(는) 휘어져 있으므로 곡선에 속합니다.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, '"원"의 테두리는 어떤 선으로 이루어져 있나요?',
        '곡선만 있습니다', ['직선만 있습니다', '직선과 곡선이 모두 있습니다', '직선 4개만 있습니다'],
        '원은 매끄러운 곡선 1개로 둘러싸여 있으며, 직선은 없습니다.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['삼각형', '정사각형', '직사각형', '오각형']);
      return H.mkQ(1, '"' + shape + '"의 테두리는 어떤 선으로 이루어져 있나요?',
        '직선만 있습니다', ['곡선만 있습니다', '직선과 곡선이 모두 있습니다', '직선이 없습니다'],
        shape + ' 의 변은 모두 직선입니다.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, '인쇄체 영어 대문자 "' + ch + '"은(는) 어떤 선으로 이루어져 있나요?',
        '직선만 있습니다', ['곡선만 있습니다', '직선과 곡선이 모두 있습니다', '원만 있습니다'],
        '알파벳 ' + ch + ' 의 획은 모두 반듯한 직선입니다.', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, '인쇄체 영어 대문자 "' + ch + '"은(는) 어떤 선으로 이루어져 있나요?',
        '곡선만 있습니다', ['직선만 있습니다', '직선과 곡선이 모두 있습니다', '직선 2개만 있습니다'],
        '알파벳 ' + ch + ' 전체가 휘어져 있어 곡선만 있습니다.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, '인쇄체 숫자 "' + num + '"은(는) 어떤 선으로 이루어져 있나요?',
        isCur ? '곡선만 있습니다' : '직선만 있습니다',
        [isCur ? '직선만 있습니다' : '곡선만 있습니다', '직선과 곡선이 모두 있습니다', '아무 선도 없습니다'],
        '숫자 ' + num + (isCur ? ' 전체가 휘어진 곡선입니다.' : ' 전체가 반듯한 직선입니다.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' 집에서 학교까지 가는 길이 두 개 있습니다. 가 길은 【직선】이고, 나 길은 구불구불한 【곡선】입니다. 어느 길이 더 짧을까요?',
        '가 길(직선이 더 짧음)', ['나 길(곡선이 더 짧음)', '두 길의 길이가 같습니다', '비교할 수 없습니다'],
        '두 점 사이에서는 직선 거리가 가장 짧습니다!', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, '아래 그림의 선은 비스듬히 놓여 있습니다(가로도 아니고 세로도 아닙니다). 이 선은 어떤 선에 속하나요?',
        '직선', ['곡선', '반직선 반곡선', '원호(둥근 호)'],
        '선 자체가 휘어지지 않고 반듯하다면 가로로 놓이든, 세로로 놓이든, 비스듬히 놓이든 모두 【직선】입니다!',
        { mode: 'mc', trap: '비스듬한 선은 직선이 아니라고 잘못 생각함', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, '인쇄체 영어 대문자 "' + ch + '"은(는) 어떤 선으로 이루어져 있나요?',
        '직선과 곡선이 모두 있습니다', ['곡선만 있습니다', '직선만 있습니다', '직선 1개만 있습니다'],
        '알파벳 ' + ch + ' 왼쪽에는 반듯한 직선이 있고, 오른쪽에는 휘어진 곡선이 있어 두 가지가 모두 있습니다!',
        { mode: 'mc', trap: '직선 부분을 보지 못하고 곡선만 있다고 잘못 답함' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, '서연이가 자를 대고 번개 모양 같은 "Z"자 모양의 꺾은선을 그렸습니다. 이 도형에는 곡선이 포함되어 있나요?',
        '포함되어 있지 않으며, 모두 직선입니다', ['포함되어 있습니다, 꺾이는 부분이 있기 때문입니다', '모두 곡선입니다', '곡선 2개와 직선 1개가 있습니다'],
        '뾰족하게 꺾인 모서리가 있는 꺾은선은 여러 개의 반듯한 직선이 이어져 만들어진 것으로, 【곡선이 전혀 없습니다】!',
        { mode: 'mc', trap: '꺾인 모서리가 있는 꺾은선을 곡선으로 잘못 생각함' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, '책상 위에 물결 모양으로 구부러진 털실(곡선)이 놓여 있습니다. 털실의 양 끝을 힘껏 팽팽하게 잡아당기면 이제 어떤 선이 될까요?',
        '직선', ['여전히 곡선입니다', '원', '직선과 곡선이 모두 있습니다'],
        '부드러운 실을 반듯하게 팽팽히 잡아당기면 곡선에서 직선으로 바뀝니다!',
        { mode: 'mc', trap: '물체를 곧게 편 뒤 선의 성질이 바뀐다는 점을 놓침' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, '아래 반원 모양을 살펴보세요. 테두리에는 직선이 몇 개, 곡선이 몇 개 있나요?',
        '직선 1개와 곡선 1개', ['직선 0개와 곡선 1개', '직선 2개와 곡선 1개', '직선 1개와 곡선 2개'],
        '반원의 아랫부분은 직선 1개이고, 윗부분의 둥근 모양은 곡선 1개입니다!',
        { mode: 'mc', trap: '반원 아랫부분의 직선 1개를 빠뜨리고 셈', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, '학교 운동장의 트랙에는 긴 직선 구간 2개와 양끝의 둥근 곡선 구간이 있습니다. 트랙의 바깥 테두리는 어떤 선으로 이루어져 있나요?',
        '직선 2개와 곡선 2개', ['곡선 1개만 있음', '직선 4개', '직선 1개와 곡선 1개'],
        '트랙의 양쪽 옆은 직선 2개, 양끝은 곡선 2개이므로 직선과 곡선이 모두 있습니다!',
        { mode: 'mc', trap: '트랙 전체를 곡선만 있는 원으로 잘못 생각함' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['십', '工', '王', '土']);
      return H.mkQ(3, '다음 중 인쇄체 글자 모양이 【모두 직선으로만 이루어져 있고】 구부러진 획이 전혀 없는 한자는 어느 것인가요?',
        '"' + straightChar + '"', ['"九"', '"心"', '"乙"'],
        '"' + straightChar + '" 모양은 곧은 가로획과 세로획으로만 이루어져 있고, "九, 心, 乙"에는 모두 구부러진 곡선 획이 있어요!',
        { mode: 'mc', trap: '심화 문자 도형 관찰' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, '창문의 【바깥 테두리】가 \'아래쪽 직사각형 1개\'와 \'위쪽 반원 1개\'를 빈틈없이 이어 아치형으로 만들어졌습니다(가운데 연결 부분에는 선이 그려져 있지 않습니다). 이 아치형 【바깥 테두리】에는 직선과 곡선이 각각 몇 개 있나요?',
        '직선 3개와 곡선 1개', ['직선 4개와 곡선 1개', '직선 2개와 곡선 2개', '직선 3개와 곡선 2개'],
        '아치형 바깥 테두리에는 왼쪽, 오른쪽, 아래쪽 모두 3개의 직선(직사각형의 윗변은 안쪽에 있어 바깥 테두리가 아님)과 위쪽의 반원 곡선 1개가 있습니다!',
        { mode: 'mc', trap: '심화 합성 도형 테두리: 안쪽의 숨은 변을 잘못 세어 직선 4개로 착각함' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['사과', '바나나', '오렌지', '배', '포도'],
    ['고양이', '강아지', '토끼', '곰돌이', '오리'],
    ['연필', '지우개', '자', '가위', '책가방'],
    ['버스', '택시', '전차', '마을버스', '자전거']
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
      return H.mkQ(1, '아래 그림을 보고 【가장 왼쪽】에 있는 것은 무엇인가요?',
        items[0], [items[4], items[1], items[2]],
        '"← 왼쪽" 화살표에 가장 가까운 칸은 "' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, '아래 그림을 보고 【가장 오른쪽】에 있는 것은 무엇인가요?',
        items[4], [items[0], items[3], items[2]],
        '"오른쪽 →" 화살표에 가장 가까운 칸은 "' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, '아래 그림을 보고, "' + items[k] + '" 바로 【왼쪽】에 있는 것은 무엇인가요?',
        items[k - 1], wr,
        '"' + items[k] + '"에서 왼쪽으로 한 칸 이동하면 "' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, '아래 그림을 보고, "' + items[k] + '" 바로 【오른쪽】에 있는 것은 무엇인가요?',
        items[k + 1], wr,
        '"' + items[k] + '"에서 오른쪽으로 한 칸 이동하면 "' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, '아래 그림을 보고, "' + items[k - 1] + '"와(과) "' + items[k + 1] + '" 【사이】에 있는 것은 무엇인가요?',
        items[k], wr,
        '"' + items[k - 1] + '"와(과) "' + items[k + 1] + '" 사이에 끼어 있는 것은 "' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, '아래 그림을 보고 5개의 물건 중 【한가운데】에 있는 것은 무엇인가요?',
        items[2], [items[1], items[3], items[0]],
        '5개 물건의 한가운데는 3번째인 "' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, '아래 그림을 보고 【왼쪽】에서부터 세어 ' + n + ' 번째는 무엇인가요?',
        items[n - 1], wr,
        '왼쪽에서 오른쪽으로 순서대로 세어 ' + n + ' 번째 칸은 "' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, '아래 그림을 보고 【오른쪽】에서부터 세어 ' + n + ' 번째는 무엇인가요?',
        items[idx], wr,
        '오른쪽에서 시작해 왼쪽으로 세어 ' + n + ' 번째 칸은 "' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['동화책', '수학책', '그림책'], ['인형', '블록', '축구공']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, '장난감 선반은 모두 3층입니다. "' + books[0] + '"은(는) "' + books[1] + '"의 위쪽, "' + books[2] + '"은(는) "' + books[1] + '"의 아래쪽에 놓여 있습니다. 【 ' + (askTop ? '가장 위' : '가장 아래') + ' 】에 놓인 것은 무엇인가요?',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], '높이가 같아요'],
        '위에서 아래 순서대로: ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, '표를 사려고 줄을 설 때, ' + ps[0] + ' 은(는) ' + ps[1] + ' 의 앞쪽, ' + ps[2] + ' 은(는) ' + ps[1] + ' 의 뒤쪽에 서 있습니다. 【 ' + (askFront ? '가장 앞' : '가장 뒤') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], '알 수 없어요'],
        '앞에서 뒤 순서대로: ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' 개'; });
      return H.mkQ(1, '아래 그림을 보고, "' + items[k] + '"의 【왼쪽】에는 물건이 모두 몇 개 있나요?',
        k + ' 개', wr,
        '"' + items[k] + '" 왼쪽의 모든 칸(자기 자신 제외)을 세면 모두 ' + k + ' 개가 있습니다.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' 개'; });
      return H.mkQ(1, '아래 그림을 보고, "' + items[k] + '"의 【오른쪽】에는 물건이 모두 몇 개 있나요?',
        ans + ' 개', wr,
        '"' + items[k] + '" 오른쪽의 모든 칸(자기 자신 제외)을 세면 모두 ' + ans + ' 개가 있습니다.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, '방향을 잘 살피세요: 아래 그림을 보고 【오른쪽】에서부터 세어 ' + n + ' 번째는 무엇인가요?',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        '오른쪽 끝 "' + items[4] + '"부터 1번째로 하여 왼쪽으로 세면, ' + n + ' 번째는 "' + items[rightIdx] + '"입니다(실수로 왼쪽에서 세어 "' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: '"오른쪽에서부터"를 놓치고 습관적으로 왼쪽에서 셈', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, '문제를 꼼꼼히 읽으세요! 아래 그림을 보고, "' + items[k] + '"은(는) 어느 물건의 바로 【왼쪽】에 있나요?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '"은(는) "' + items[ansIdx] + '"의 왼쪽에 있어요("' + items[k] + '"의 왼쪽에 무엇이 있는지 묻는 것이 아니니 주의하세요!).',
        { mode: 'mc', trap: '거꾸로 된 문장 \'A가 누구의 왼쪽에 있는가\'를 \'A의 왼쪽에 누가 있는가\'로 잘못 이해함', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, '문제를 꼼꼼히 읽으세요! 아래 그림을 보고, "' + items[k] + '"은(는) 어느 물건의 바로 【오른쪽】에 있나요?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '"은(는) "' + items[ansIdx] + '"의 오른쪽에 있어요("' + items[k] + '"의 오른쪽에 무엇이 있는지 묻는 것이 아니니 주의하세요!).',
        { mode: 'mc', trap: '거꾸로 된 문장 \'A가 누구의 오른쪽에 있는가\'를 \'A의 오른쪽에 누가 있는가\'로 잘못 이해함', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, '학생들이 통학버스를 타려고 줄을 섰습니다. ' + name + ' 앞에는 ' + a + ' 명, 뒤에는 ' + b + ' 명이 있습니다. 이 줄에는 【모두】 몇 명이 있나요?',
        tot + ' 명', [(a + b) + ' 명', (tot + 1) + ' 명', (a + b - 1) + ' 명'],
        '앞에 ' + a + ' 명 + ' + name + ' 자기 자신 1명 + 뒤에 ' + b + ' 명 = ' + tot + ' 명(자기 자신을 꼭 포함해 세세요!).',
        { mode: 'fill', trap: '줄 선 전체 인원을 구할 때 자기 자신을 빠뜨림' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, '학생들이 상을 받으려고 줄을 섰습니다. 앞에서부터 세었을 때, ' + name + ' 은(는) ' + n + ' 개가 있습니다. ' + name + ' 의 【앞】에는 학생이 몇 명 있나요?',
        ans + ' 명', [n + ' 명', (n + 1) + ' 명', (ans - 1) + ' 명'],
        '은(는) ' + n + ' 번째라는 뜻은 자기 자신을 포함해 ' + n + ' 명이라는 것이므로, 앞에는 ' + n + ' − 1 = ' + ans + ' 명의 학생이 있어요!',
        { mode: 'fill', trap: '\'몇 번째\'와 \'앞에 몇 명\'을 혼동함' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' 원래 ' + startF + ' 층에 있었는데, 엘리베이터를 타고 위로 ' + up + ' 개 층을 올라갔습니다. 지금 몇 층에 도착했나요?',
        endF + ' 층', [(endF - 1) + ' 층', (endF + 1) + ' 층', Math.abs(startF - up) + ' 층'],
        '은(는) ' + startF + ' 층에서 위로 ' + up + ' 개 층 올라가면: ' + startF + ' + ' + up + ' = ' + endF + ' 층.',
        { mode: 'fill', trap: '층수 덧셈·뺄셈 혼동 또는 층수 빠뜨림' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, '어린이들이 한 줄로 서서 단체 사진을 찍습니다. 왼쪽에서부터 세면 ' + name + ' 은(는) ' + a + ' 번째, 오른쪽에서부터 세면 ' + name + ' 은(는) ' + b + ' 번째입니다. 이 줄에는 어린이가 【모두】 몇 명 있나요?',
        tot + ' 명', [(a + b) + ' 명', (a + b + 1) + ' 명', (tot - 1) + ' 명'],
        name + ' 은(는) 왼쪽과 오른쪽에서 두 번 세어졌으므로 겹친 1번을 빼야 합니다: ' + a + ' + ' + b + ' − 1 = ' + tot + ' 명입니다!',
        { mode: 'fill', trap: '심화 줄서기 문제: 주인공을 두 번 세고 1을 빼지 않음' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? '오른손' : '왼손';
      var opp = hand === '오른손' ? '왼쪽' : '오른쪽';
      var same = hand === '오른손' ? '오른쪽' : '왼쪽';
      return H.mkQ(3, '김 선생님께서 반 학생들을 【마주 보고】 서서 아침 체조를 하고 있습니다. 선생님께서 자신의 【 ' + hand + ' 】을(를) 들었을 때, 앉아 있는 학생이 바라보면 선생님이 든 손은 학생의 어느 쪽에 있나요?',
        opp, [same, '앞쪽', '뒤쪽'],
        '두 사람이 【마주 보고】 있을 때는 왼쪽과 오른쪽 방향이 반대가 됩니다. 선생님의 ' + hand + ' 은(는) 학생의 ' + opp + '!',
        { mode: 'mc', trap: '심화 공간 상대성: 마주 볼 때 좌우가 반대임을 잊음' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
