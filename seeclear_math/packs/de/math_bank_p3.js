(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['de']=r.LM_MATH_BANKS_BY_LANG['de']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['Leon', 'Mia', 'Lukas', 'Emma', 'Paul', 'Hannah', 'Jonas', 'Lena', 'Tim', 'Sofia', 'Felix', 'Laura', 'Ben', 'Anna', 'Max', 'Clara'];
  var ADULTS = ['Frau Weber', 'Herr Becker', 'Herr Klein', 'Mama', 'Papa', 'Frau Bauer', 'Tante Sabine', 'Herr Fischer', 'Onkel Thomas', 'Herr Wagner'];
  var SHOPS = ['Schreibwarengeschäft', 'Supermarkt', 'Sportgeschäft', 'Buchhandlung', 'Spielzeugladen', 'Kaufhaus', 'Elektronikgeschäft', 'Bäckerei', 'Obstladen', 'Bekleidungsgeschäft'];
  var PLACES = ['Schule', 'Bibliothek', 'Sporthalle', 'Park', 'U-Bahn-Station', 'Gemeindezentrum', 'Schwimmbad', 'Einkaufszentrum', 'Fahrradpark', 'Hafen'];
  var ITEMS_STATIONERY = ['Kugelschreiber', 'Übungsheft', 'Textmarker', 'Lineal', 'Federmäppchen', 'Filzstift', 'Ordner', 'Radiergummi'];
  var ITEMS_SNACK = ['Keks', 'Schokolade', 'Saft', 'Milch', 'Eiertörtchen', 'Brot', 'Apfel', 'Orange', 'Eis am Stiel', 'Sandwich'];
  var ITEMS_SPORT = ['Turnschuhe', 'Schulranzen', 'Fußball', 'Badmintonschläger', 'Sporttrikot', 'Trinkflasche', 'Fahrradhelm', 'Schwimmbrille'];
  var CLUBS = ['Chor', 'Basketballmannschaft', 'Programmierkurs', 'Mathe-Olympiade-Team', 'Malkurs', 'Leichtathletikmannschaft', 'Schwimmmannschaft', 'Schach-AG'];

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
      return r ? (w + ' und ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' Euro') : (v.toFixed(1).replace(/\.0$/, '') + ' Euro');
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
    var DIRS8 = ['Norden', 'Nordosten', 'Osten', 'Südosten', 'Süden', 'Südwesten', 'Westen', 'Nordwesten'];
    var SOLIDS8 = ['dreiseitige Pyramide', 'vierseitige Pyramide', 'fünfseitige Pyramide', 'sechsseitige Pyramide', 'dreiseitiges Prisma', 'vierseitiges Prisma', 'fünfseitiges Prisma', 'sechsseitiges Prisma'];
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
          cand = 'Zuerst nach ' + DIRS8[(i1 + guard) % 8] + ', dann nach ' + DIRS8[(i2 + guard + 1) % 8];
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Vor dem Hineinlegen</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">Länge ' + L + ' cm × Breite ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'Gegenstand') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Nach dem Hineinlegen (vollständig eingetaucht)</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Durchmesser ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('Durchmesser ' + rOrD + ' ' + u) : ('Radius ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Gerade ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Breite (Durchmesser) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">Radius des großen Kreises ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Seitenlänge des Quadrats ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Strecke(' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Zeit(' + (tUnit || 'Stunden') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">überstumpfer Winkel a</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Verkaufszahlen') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">Durchmesser ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">Höhe ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">Seitenfläche (Rechteck)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['de'] = root.LM_MATH_BANKS_BY_LANG['de'] || {};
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
      var labels = ['ZT', 'Tausender', 'Hunderter', 'Zehner', 'Einer'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'Radiergummi') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Oben A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Unten C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Norden</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Anzahl Kinder') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, 'Betrachte die Perlen auf den Stäben des Abakus und schreibe die dargestellte fünfstellige Zahl in Ziffern:',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Zähle von links nach rechts die Perlen für ZT, T, H, Z, E (leere Stäbe mit 0 auffüllen), das ergibt ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', 'dreißigtausendvierhundertfünf', 'dreitausendvierhundertfünf', 'dreißigtausendvierhundertfünfzig', 'vierunddreißigtausendfünf'],
        ['50 082', 'fünfzigtausendzweiundachtzig', 'fünfzigtausendnullzweiundachtzig', 'fünfzigtausendachthundertzwei', 'achtundfünfzigtausendzwei'],
        ['74 006', 'vierundsiebzigtausendsechs', 'vierundsiebzigtausendnullsechs', 'siebzigtausendvierhundertsechs', 'siebentausendvierhundertsechs'],
        ['80 310', 'achtzigtausenddreihundertzehn', 'achttausenddreihundertzehn', 'achtzigtausenddreihunderteins', 'dreiundachtzigtausendzehn']
      ]);
      return H.mkQ(1, 'Lies die fünfstellige Zahl „ ' + pack[0] + ' “ als Zahlwort:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Nullen an leeren Stellen oder am Ende werden nicht als „null“ mitgesprochen, daher lautet das Zahlwort „ ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['vierzigtausendsechzig', '40 060', '40 600', '4 060', '40 006'],
        ['fünfundsechzigtausenddrei', '65 003', '65 030', '60 503', '6 503'],
        ['neunzigtausendachthunderteins', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, 'Schreibe „ ' + pack[0] + ' “ in Ziffern:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Ordne die fünf Stellenwerte ZT, T, H, Z, E zu und fülle leere Stellen mit 0 auf, das ergibt ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, 'Welche der vier Zahlen „ ' + num + ' “: Welchen Wert hat die Ziffer „ ' + d1 + ' “ an welcher Stelle?',
        'Zehntausenderstelle', ['Tausenderstelle', 'Hunderterstelle', 'Hunderttausenderstelle'],
        'Die 5. Stelle von rechts ist die Zehntausenderstelle, also steht ' + d1 + ' an der Zehntausenderstelle.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, 'Welche der vier Zahlen „ ' + num + ' “: Welchen Wert hat die Ziffer „ ' + a + ' “?',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' steht an der Zehntausenderstelle und bedeutet ' + a + ' Zehntausender, also ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, 'Rechne: ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        'An der Tausender- und Zehnerstelle steht keine Ziffer, daher füllt man mit 0 auf und erhält ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, '10 000 entspricht wie vielen „ ' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100 Münzen' : '10 Zahlen', isHun ? ['10 Zahlen', '1 000', '10 000'] : ['100 Münzen', '1 000', '1 Münze'],
        isHun ? '100 × 100 = 10 000, also sind es 100-mal 100.' : '10 × 1 000 = 10 000, also sind es 10-mal 1 000.', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'Zähle nach der Regel in 1 000er-Schritten vorwärts: ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ', □. Welche Zahl gehört in das Kästchen?',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        'Addiere 1 zur Tausenderstelle, das ergibt ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, 'Vergleiche „ ' + a + ' “ und „ ' + b + ' “: Welche Zahl ist größer?',
        String(b), [String(a), 'Beide Zahlen sind gleich', 'Nicht vergleichbar'],
        'Die Zehntausenderstelle ist gleich, vergleiche die Tausenderstelle: ' + b + ' hat eine 1 an der Tausenderstelle, größer als ' + a + ' mit 0 an der Tausenderstelle, also ' + b + ' größer.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, 'Um wie viel ist die „kleinste fünfstellige Zahl“ größer als die „größte vierstellige Zahl“?',
        '1', ['10', '100', '1 000'],
        'Die kleinste fünfstellige Zahl ist 10 000, die größte vierstellige Zahl ist 9 999; der Unterschied beträgt 10 000 - 9 999 = 1.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, 'Wie lautet die größte gerade fünfstellige Zahl?',
        '99 998', ['99 999', '98 764', '10 000'],
        'Die größte fünfstellige Zahl ist 99 999 (ungerade); zieht man 1 ab, erhält man die größte gerade fünfstellige Zahl 99 998.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'Eine Zahl besteht aus ' + w + ' Zehntausendern und ' + h + ' Hundertern. Wie lautet diese Zahl?',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' Zehntausender sind ' + (w * 10000) + '，' + h + ' Hunderter sind ' + (h * 100) + ', zusammen ergibt das ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, 'Welche der folgenden fünfstelligen Zahlen wird beim Aussprechen 【ohne eine einzige „Null“】 gelesen?',
        '45 000', ['40 500', '45 005', '40 050'],
        'Nur Nullen am Ende werden nicht mitgesprochen: 45 000 liest man als „fünfundvierzigtausend“; die anderen drei Zahlen haben Nullen in der Mitte, die mitgelesen werden müssen!',
        { mode: 'mc', trap: 'Nullen in der Mitte mitlesen, Endnullen weglassen' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, 'Lege mit den Ziffernkarten „0, 2, 5, 7, 9“ (jede genau einmal) die 【kleinste fünfstellige Zahl】. Wie lautet sie? (Achtung: An erster Stelle darf keine 0 stehen!)',
        '20 579', ['02 579', '25 790', '20 759'],
        'An der Zehntausenderstelle darf keine 0 stehen, also kommt dorthin die kleinste Ziffer ungleich null (2), an die Tausenderstelle sofort die 0 und der Rest der Größe nach aufsteigend: 20 579!',
        { mode: 'fill', trap: 'Kleinste fünfstellige Zahl: keine 0 an erster Stelle' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, 'Bilde mit den Ziffernkarten „0, 3, 4, 7, 8“ (jede genau einmal) die 【größte ungerade fünfstellige Zahl】. Wie lautet sie?',
        '87 403', ['87 430', '87 340', '84 703'],
        'Ordne zuerst von groß nach klein zu 87 430 (gerade). Da aber eine „ungerade“ Zahl gesucht ist, muss die kleinste ungerade Ziffer 3 an die Einerstelle wandern: 87 403!',
        { mode: 'fill', trap: 'Größte ungerade fünfstellige Zahl: Einerstelle anpassen' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, 'Auf einem fünfstelligen Abakus (ZT, T, H, Z, E) werden alle 【5 Rechenperlen】 aufgesteckt. Welche „kleinste fünfstellige Zahl“ lässt sich damit darstellen?',
        '10 004', ['50 000', '10 040', '00 005'],
        'Bei einer fünfstelligen Zahl muss mindestens 1 Perle an der Zehntausenderstelle sein; die übrigen 4 kommen alle an die Einerstelle: 10 004!',
        { mode: 'fill', trap: 'Abakus: kleinste fünfstellige Zahl (mindestens 1 Perle bei ZT)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Ordne „60 509, 65 009, 60 590, 65 090“ 【von groß nach klein】 (nur komplett richtig gibt Punkte):',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'Vergleiche zuerst die Tausenderstelle (5 > 0), dann die Zehner- und Einerstelle: 65 090 > 65 009 > 60 590 > 60 509.',
        { mode: 'mc', trap: 'Fünfstellige Zahlen mit ähnlichen Ziffern ordnen' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, 'Welche der vier Zahlen „ ' + num + ' “: Wie groß ist der 【Unterschied】 zwischen dem Wert der „ ' + d + ' “ an der Zehntausenderstelle und der „ ' + d + ' “ an der Hunderterstelle?',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        'Zehntausenderstelle: ' + d + ' steht für ' + (d * 10000) + ', Hunderterstelle: ' + d + ' steht für ' + (d * 100) + ', der Unterschied beträgt ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: 'Wertunterschied gleicher Ziffern an verschiedenen Stellen (nicht 0!)' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(Knobelaufgabe) Zähle von „ ' + n + ' “ jeweils um 1 rückwärts für ' + back + ' Schritte (also ' + n + ' − ' + back + '). Bei welcher fünfstelligen Zahl kommst du an?',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        'Stellenübergreifendes Entbündeln über die Zehntausenderstelle: ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: 'Mehrfaches Entbündeln über die Zehntausenderstelle (mit 999)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(Knobelaufgabe) Bilde mit den Ziffernkarten „1, 4, 6, 8, 9“ (jede genau einmal) eine fünfstellige Zahl, die 【möglichst nah an 50 000】 liegt. Wie lautet sie?',
        '49 861', ['61 489', '48 961', '49 681'],
        'Die nächstkleinere Zahl unter 50 000 ist 49 861 (Unterschied nur 139); die nächstgrößere über 50 000 ist 61 489 (Unterschied 11 489). Also liegt 49 861 am nächsten!',
        { mode: 'mc', trap: 'Nächstgelegene Zahl: Kandidaten darüber und darunter vergleichen' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        'Stellengerecht von den Einern aus mit Übertrag addieren: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        'Stellengerecht von den Einern aus mit Entbündeln subtrahieren: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + ', plus ' + c + ' ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        'Von links nach rechts: ' + a + ' − ' + b + ' = ' + (a - b) + ', plus ' + c + ' ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, 'Welcher volle Tausender liegt am nächsten bei „ ' + a + ' + ' + b + ' “?',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', ungefähr ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, 'Schätze „ ' + a + ' − ' + b + ' “ ab. Welcher Zahl kommt das Ergebnis am nächsten?',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', subtrahiert ungefähr ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' = (Achte darauf: Einer unter Einer!)',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        'Die Hunderterstelle der dreistelligen Zahl unter die Hunderterstelle der vierstelligen Zahl schreiben und addieren: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'Rechentrick: ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'Rechne zuerst + 1000 statt + 998 und ziehe die zu viel addierten 2 danach wieder ab: ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'Papa kauft ein Tablet für ' + p1 + ' € und einen Drucker für ' + p2 + ' €. Wie viel muss er insgesamt bezahlen?',
        tot + ' Euro', [(tot - 100) + ' Euro', (tot + 100) + ' Euro', Math.abs(p1 - p2) + ' Euro'],
        p1 + ' + ' + p2 + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'Auf der Buchmesse gab es am Samstag ' + sat + ' Besucher und am Sonntag ' + sun + ' Besucher. Wie viele Besucher kamen am Samstag mehr als am Sonntag?',
        diff + ' Personen', [(sat + sun) + ' Personen', (diff + 100) + ' Personen', (diff - 100) + ' Personen'],
        sat + ' − ' + sun + ' = ' + diff + ' Kinder.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'Fülle die Lücke aus: □ + ' + a + ' = ' + b + '. Welche Zahl gehört in das Kästchen □?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'Mama hat 4 000 € dabei und möchte einen Schreibtisch für ' + p1 + ' € und ein Bücherregal für ' + p2 + ' € kaufen. Schätze: Reicht ihr Geld? Wie viel bleibt übrig oder fehlt?',
        'Reicht, es bleiben 60 € übrig', ['Reicht nicht, es fehlen 60 €', 'Reicht, es bleiben 160 € übrig', 'Reicht nicht, es fehlen 140 €'],
        '1 890 + 2 050 = 3 940 € < 4 000 €, es reicht und es bleiben 4 000 - 3 940 = 60 € übrig.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, 'Rechne: ' + th + ' − ' + sub + ' = (Achtung auf mehrfachen Übertrag über Nullen in der Mitte!)',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        'Von der Tausenderstelle 1 entbündeln zu 990 + 10 (H: 9, Z: 9, E: 10) und stellenweise subtrahieren: ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Übertrag bei vollen Tausendern: Vergessen, dass Nullen zu 9 werden' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Die Einerstelle reicht nicht aus, also 1 von den Tausendern entbündeln – Hunderter und Zehner werden von 0 zu 9: ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Entbündeln über zwei Nullen in der Mitte' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, 'Der Obstgarten hat dieses Jahr ' + a + ' Äpfel geerntet, das sind ' + diff + ' Äpfel „mehr“ als letztes Jahr. Wie viele Äpfel wurden letztes Jahr geerntet?',
        b + ' Stück', [(a + diff) + ' Stück', (b + 100) + ' Stück', (b - 100) + ' Stück'],
        'Dieses Jahr sind es mehr als letztes Jahr, also waren es letztes Jahr weniger – subtrahieren: ' + a + ' − ' + diff + ' = ' + b + ' Äpfel (nicht bei „mehr“ einfach addieren!).',
        { mode: 'fill', trap: 'Umkehrvergleich: „mehr“ bedeutet hier subtrahieren' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, 'Rechne: ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        'Zuerst die Klammer berechnen: ' + b + ' + ' + c + ' = ' + (b + c) + ', danach ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Minus vor der Klammer: Vorzeichen beim Auflösen nicht umgedreht' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, 'Ergänze: ' + a + ' − □ = ' + b + '. Welche Zahl gehört in das Kästchen □?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'Subtrahend = Minuend - Differenz: ' + a + ' − ' + b + ' = ' + x + ' (nicht fälschlich addieren!).',
        { mode: 'fill', trap: 'Bei gesuchtem Subtrahenden versehentlich addiert' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'Ein Spielzeugauto kostet 1 820 €, ein Modellboot 2 140 €. Wie sollte man beide Preise runden, um schnell und sicher zu wissen, dass 4 000 € „auf jeden Fall reichen“?',
        'Beide aufrunden (1 900 + 2 200 = 4 100, oder genau bis auf die Zehnerstelle rechnen: 1 820 + 2 140 = 3 960)',
        ['Beide auf 1 000 + 2 000 = 3 000 abrunden, dann reicht es sicher', 'Einfach irgendeine Zahl schätzen', 'Nur die Tausenderziffern addieren'],
        'Wenn man beim Prüfen, ob das Geld sicher reicht, blind abrundet, unterschätzt man den Gesamtpreis und hat am Ende zu wenig Geld dabei; Aufrunden (oder genaues Rechnen) ist sicher!',
        { mode: 'mc', trap: 'Schätzrichtung beim Geldüberschlag (Abrunden führt leicht zu Fehlern)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(Sachaufgabe mit Rechenausdruck) In einem Elektrogeschäft gibt es ab einem Einkaufswert von 2 500 € einen Rabatt von ' + disc + ' €. Herr Müller kauft einen Staubsauger für ' + p1 + ' € und einen Ventilator für ' + p2 + ' €. Er bezahlt mit 4 000 €. Wie viel Wechselgeld bekommt er zurück? (Rechenausdruck mit Klammern aufschreiben)',
        change + ' Euro', [net + ' Euro', (paid - p1 - p2) + ' Euro', (change - disc) + ' Euro'],
        'Rechenausdruck: 4 000 - (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' €.',
        { mode: 'word', trap: 'Mindesteinkaufsrabatt und Wechselgeld mit Klammern' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(Sachaufgabe mit Rechenausdruck) Beim Spendenlauf sammelt Schule A ' + a + ' €, Schule B sammelt ' + d1 + ' € weniger als Schule A, und Schule C sammelt ' + d2 + ' € mehr als Schule B. Wie viel sammeln alle drei Schulen zusammen?',
        tot + ' Euro', [(a + b) + ' Euro', (a + (a - d1) + (a + d2)) + ' Euro', (tot - d1) + ' Euro'],
        'Schule B = ' + a + ' − ' + d1 + ' = ' + b + ' €; Schule C = ' + b + ' + ' + d2 + ' = ' + c + ' €; alle drei Schulen zusammen = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' € (Achtung: Schule C sammelt mehr als „Schule B“, nicht mehr als Schule A!).',
        { mode: 'word', trap: 'Bei Kettenvergleichen auf die richtige Bezugsgröße achten' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        'Halbschriftlich zerlegen: ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        'Stellenweise von den Einern aus multiplizieren und Übertrag addieren: ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, 'Rechne: ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'Rechne zuerst ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', dann 2 Nullen anhängen ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + k + ' = (Achtung: Bei Zehnerstelle 0 den Übertrag von den Einern dazurechnen!)',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        'Einer: ' + u + ' × ' + k + ' = ' + (u * k) + ' (Übertrag ' + Math.floor(u * k / 10) + '), Zehnerstelle 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', Hunderterstelle ' + h + ' × ' + k + ' = ' + (h * k) + ', ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'Rechne zuerst ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', hinten eine 0 anhängen ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, 'Rechne: ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        'Jede Zahl mal 0 ergibt 0, jede Zahl mal 1 ergibt die Zahl selbst, also 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'Rechne zuerst ' + a + ' × ' + b + ' = ' + (a * b) + ', dann mal ' + c + ' ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, 'Schätze „ ' + a + ' × ' + k + ' “ ab. Welcher Zahl kommt das Ergebnis am nächsten?',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', geschätzt ungefähr ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, 'Die Sportfachschaft kauft ' + q + ' Stück ' + item + ', jedes kostet ' + p + ' Dollar. Wie viele Dollar muss man insgesamt bezahlen?',
        tot + ' Euro', [(tot + p) + ' Euro', (tot - 10) + ' Euro', (p + q) + ' Euro'],
        p + ' × ' + q + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Täglich werden ' + pages + ' Seiten in einem Geschichtenbuch gelesen. Wie viele Seiten werden in einer Woche (7 Tagen) insgesamt gelesen?',
        tot + ' Seiten', [(pages * 5) + ' Seiten', (tot + pages) + ' Seiten', (pages + 7) + ' Seiten'],
        pages + ' × 7 = ' + tot + ' Seiten.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, 'Berechne durch Zerlegen „ ' + a + ' × ' + k + ' “. In welche zwei Additionsterme lässt sich das zerlegen?',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        'Zerlege ' + a + ' wird zerlegt in ' + tens + ' + ' + ones + ', jeweils multipliziert mit ' + k + ' und dann addiert.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, 'In einer kleinen Box sind ' + a + ' Bausteine. In der großen Box sind ' + k + ' -mal so viele Bausteine wie in der kleinen Box. Wie viele Bausteine sind in der großen Box?',
        b + ' Punkte', [(a + k) + ' Punkte', (b + a) + ' Punkte', (b - a) + ' Punkte'],
        a + ' × ' + k + ' = ' + b + ' Punkte.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3', '1 000'], [125, 8, '3', '1 000'], [150, 6, '2 Münzen', '900'], [450, 2, '2 Münzen', '900']]);
      return H.mkQ(2, 'In der Rechnung „ ' + pack[0] + ' × ' + pack[1] + ' “: Wie viele „Nullen“ hat das Produkt am Ende insgesamt?',
        pack[2], ['1 Münze', pack[2] === '3' ? '2 Münzen' : '3', '4 Zahlen'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', am Ende stehen insgesamt ' + pack[2] + ' Nullen (nicht nur die ursprüngliche eine 0 der Faktoren zählen!).',
        { mode: 'mc', trap: 'Zusätzliche Endnullen durch Multiplikation der Endziffern' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, 'Vergleiche „0 × 999“ und „0 + 999“. Welches Ergebnis ist größer und um wie viel?',
        '0 + 999 ist größer, um 999', ['Beide sind gleich groß', '0 × 999 ist größer, um 999', '0 + 999 ist größer, um 1'],
        '0 × 999 = 0, aber 0 + 999 = 999, der Unterschied beträgt 999!', { mode: 'mc', trap: 'Multiplikation und Addition mit 0 verwechselt' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' und ' + friends + ' Freunde kaufen zusammen Buffet-Gutscheine. Jeder Gutschein kostet ' + price + ' €. Wie viel müssen alle zusammen bezahlen?',
        tot + ' Euro', [(friends * price) + ' Euro', (tot + price) + ' Euro', (price * 2) + ' Euro'],
        'Gesamtzahl der Personen = ' + name + ' (1 Person) + ' + friends + ' Freunde = ' + people + ' Personen; insgesamt zu zahlen: ' + price + ' × ' + people + ' = ' + tot + ' Dollar!',
        { mode: 'fill', trap: 'Hauptperson und N Freunde (Hauptperson nicht vergessen)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'In einem Korb liegen ' + a + ' Äpfel. Es gibt ' + k + ' -mal so viele Orangen wie Äpfel. Wie viele 【Äpfel und Orangen sind insgesamt】 im Korb?',
        tot + ' Stück', [(a * k) + ' Stück', (a * (k - 1)) + ' Stück', (a + k) + ' Stück'],
        'Orangen = ' + a + ' × ' + k + ' = ' + (a * k) + ' Stück; insgesamt = ' + a + ' + ' + (a * k) + ' = ' + tot + ' Stück (nicht nur die Anzahl der Orangen angeben!).',
        { mode: 'fill', trap: 'Summen-Vielfachen-Aufgabe: Ausgangszahl vergessen zu addieren' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, 'Welche Ziffer muss mindestens in das Kästchen □ eingesetzt werden, damit das Produkt der Rechnung „□35 × 3“ 【vierstellig】 ist?',
        '4', ['3', '5', '2'],
        'Wenn man 3 einsetzt: 335 × 3 = 1 005 (vierstellig! Moment! 335 × 3 = 1 005 ist schon vierstellig!). Sorgfältig nachrechnen!',
        { mode: 'fill', trap: 'Übertrag an der Hunderterstelle überschreitet knapp 1 000' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, 'Ein Standard-Schwimmbecken ist 50 m lang. Lukas schwimmt im Becken ' + roundTrips + ' -mal „hin und zurück“. Wie viele Meter ist er insgesamt geschwommen?',
        ans + ' m', [(len * roundTrips) + ' m', (ans + len) + ' m', (len * 4 * roundTrips) + ' m'],
        '1-mal hin und zurück = 50 × 2 = 100 m; ' + roundTrips + ' -mal hin und zurück = 100 × ' + roundTrips + ' = ' + ans + ' Meter.',
        { mode: 'fill', trap: 'Bei „hin und zurück“ vergessen mit 2 zu multiplizieren' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(Sachaufgabe mit Rechenausdruck) Papa hat 500 € dabei und kauft ' + q + ' Stück ' + item + ', jedes kostet ' + p + ' €. Wie viel Wechselgeld bekommt er zurück?',
        change + ' Euro', [(p * q) + ' Euro', (paid - p) + ' Euro', (change + 10) + ' Euro'],
        'Rechnung: 500 - ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' €.',
        { mode: 'word', trap: 'Sachaufgabe: Multiplikation kombiniert mit Wechselgeld' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(Knobelaufgabe) Bilde mit den Ziffernkarten „2, 5, 7, 9“ (jede genau einmal) eine Aufgabe „dreistellige Zahl × einstellige Zahl“ mit dem 【größtmöglichen】 Produkt. Wie groß ist dieses größte Produkt?',
        '6 768', ['6 813', '6 594', '6 678'],
        'Setze die größte Ziffer 9 als einstelligen Faktor und ordne die übrigen von groß nach klein: 752 × 9 = 6 768; im Vergleich dazu ist 952 × 7 = 6 664, also ist 752 × 9 = 6 768 am größten!',
        { mode: 'mc', trap: 'Die größte Ziffer muss als einstelliger Multiplikator stehen, um das größte Produkt zu erhalten' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, 'Welche Ziffer muss mindestens in das Kästchen □ eingesetzt werden, damit das Produkt der Aufgabe „□25 × 3“ eine 【vierstellige Zahl】 ist?',
      '4', ['3', '5', '2'],
      'Mit 3: 325 × 3 = 975 (noch dreistellig); mit 4: 425 × 3 = 1275 (vierstellig). Also muss mindestens 4 eingesetzt werden!',
      { mode: 'fill', trap: 'Grenzprüfung: dreistellig zu vierstellig' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (Probe: ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        'Stellenweise von den Hundertern aus dividieren: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        'Die Hunderterstelle reicht nicht zum Teilen; die ersten beiden Stellen zusammen durch ' + d + ' teilen, Quotient an der Zehnerstelle: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' = (Quotient und Rest angeben)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', Rest = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'Rechne zuerst ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ', die Einerstelle 0 durch ' + d + ' ergibt 0, also ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Berechne: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', 'Keine Lösung'],
        'Wenn man 0 gleichmäßig in ' + d + ' Teile aufteilt, ist jeder Teil 0 (Achtung: 0 darf nicht Divisor sein, wohl aber Dividend).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, 'Bestimme ohne schriftliches Rechnen, wie viele Stellen der Quotient von „ ' + n + ' ÷ ' + d + ' “ hat:',
        'Zweistellig', ['Dreistellig', 'Einstellig', 'Vierstellig'],
        'Die Hunderterziffer des Dividenden ' + Math.floor(n / 100) + ' ist kleiner als der Divisor ' + d + ', daher ist der Quotient zweistellig.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Eine Zahl geteilt durch ' + d + ', der Quotient ist ' + q + ', der Rest ist ' + r + '. Wie heißt diese Zahl?',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'Dividend = Divisor × Quotient + Rest = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, 'In „□ ÷ ' + d + ' = 48 Rest ★“: Wie groß darf der Rest ★ höchstens sein?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Der Rest muss kleiner als der Divisor sein, also ist der größte Rest = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, 'Zerlege ' + tot + ' Bleistifte werden gleichmäßig an ' + boxes + ' Klassen verteilt. Wie viele Bleistifte bekommt jede Klasse?',
        each + ' Stifte', [(each + 10) + ' Stifte', (each - 1) + ' Stifte', (tot - boxes) + ' Stifte'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' Stück.', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, 'Für ' + n + ' gleiche ' + item + ' kosten zusammen ' + tot + ' Euro. Wie viel kostet 1 ' + item + '?',
        p + ' Euro', [(p + 2) + ' Euro', (p - 2) + ' Euro', (tot + n) + ' Euro'],
        tot + ' ÷ ' + n + ' = ' + p + ' €.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' In einer Woche (7 Tagen) wurden insgesamt ' + tot + ' Buchseiten gelesen. Wie viele Seiten wurden durchschnittlich pro Tag gelesen?',
        perDay + ' Seiten', [(perDay + 2) + ' Seiten', (perDay - 2) + ' Seiten', (tot - 7) + ' Seiten'],
        tot + ' ÷ 7 = ' + perDay + ' Seiten.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, 'Rechne: ' + n + ' ÷ ' + d + ' = (Häufige Falle: Aufpassen, wenn an der Zehnerstelle eine 0 im Quotienten ergänzt werden muss!)',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        'An der Hunderterstelle ergibt sich ' + h + ' ; danach ist die Zehnerziffer kleiner als ' + d + ' und reicht nicht für 1. Man muss an der Zehnerstelle eine „0“ ergänzen und die Einerziffer herunterholen, sodass man ' + q + ' erhält (auf keinen Fall die 0 weglassen und ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: 'Vergessene 0 in der Mitte des Quotienten' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, 'Rechne: ' + n + ' ÷ ' + d + ' = (Quotient und Rest angeben – auf die Einerstelle des Quotienten achten!)',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Der Rest an der Einerstelle ' + r + ' lässt sich nicht mehr teilen; an der Einerstelle des Quotienten muss eine „0“ ergänzt werden, man erhält ' + q + ' … ' + r + ' (nicht fälschlich schreiben: ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: 'Vergessene 0 am Ende des Quotienten' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Zur Feier kommen insgesamt ' + people + ' Eltern. An jedem langen Tisch sitzen höchstens ' + cap + ' Personen. Wie viele lange Tische müssen mindestens bereitgestellt werden?',
        (full + 1) + ' Aufkleber', [full + ' Aufkleber', (full + 2) + ' Aufkleber', r + ' Aufkleber'],
        people + ' ÷ ' + cap + ' = ' + full + ' (Stück) … ' + r + ' (Personen); für die restlichen ' + r + ' Personen brauchen noch 1 zusätzlichen Tisch (Aufrunden); insgesamt nötig: ' + (full + 1) + ' Stück.',
        { mode: 'fill', trap: 'Restlogik: Aufrunden (mindestens benötigt)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Jeweils ' + need + ' cm Geschenkband reichen für 1 Schleife. Wie viele vollständige Schleifen kann man höchstens aus einem ' + tot + ' cm langen Band binden?',
        q + ' Stück', [(q + 1) + ' Stück', r + ' Stück', (q - 1) + ' Stück'],
        tot + ' ÷ ' + need + ' = ' + q + ' (Schleifen), Rest ' + r + ' cm; die übrigen ' + r + ' cm reichen nicht für 1 Schleife (Abrunden), also höchstens ' + q + ' Stück.',
        { mode: 'fill', trap: 'Restlogik: Abrunden (höchstens machbar)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, 'Welche Ziffer muss mindestens in das Kästchen □ eingesetzt werden, damit der Quotient von „□45 ÷ ' + d + ' “ eine 【dreistellige Zahl】 ist?',
        String(d), [String(d - 1), String(d + 1), '1'],
        'Damit der Quotient dreistellig ist, muss die Hunderterziffer größer oder gleich dem Divisor ' + d + ' sein; also mindestens ' + d + '。',
        { mode: 'fill', trap: 'Hunderterziffer gleich Divisor reicht bereits für 1' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, 'Auf einem Bauernhof gibt es ' + a + ' Hühner. Die Anzahl der Hühner ist ' + k + ' -mal so groß wie die der Enten. Wie viele Enten gibt es auf dem Bauernhof?',
        b + ' Eier', [(a * k) + ' Eier', (a - k) + ' Eier', (b + k) + ' Eier'],
        'Es gibt mehr Hühner als Enten; für die Enten dividieren: ' + a + ' ÷ ' + k + ' = ' + b + ' Enten (bei „-mal“ nicht einfach multiplizieren!).',
        { mode: 'fill', trap: 'Bei umgekehrter Vielfachen-Aufgabe fälschlich multipliziert' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(Sachaufgabe mit Rechenweg) Eine Bäckerei hat ' + tot + ' Eierkuchen gebacken. Jeweils ' + box + ' Stück kommen in eine Schachtel. (1) Wie viele Schachteln lassen sich höchstens füllen? (2) Wie viele weitere Eierkuchen müssen gebacken werden, um mit dem Rest eine weitere Schachtel zu füllen? (Bitte Teil (2) beantworten.)',
        need + ' Stück', [r + ' Stück', (full + 1) + ' Stück', (box + r) + ' Stück'],
        tot + ' ÷ ' + box + ' = ' + full + ' (Schachteln), Rest ' + r + ' (Stück); es bleiben ' + r + ' Stück übrig, also fehlen noch ' + box + ' − ' + r + ' = ' + need + ' Stück für eine weitere volle Schachtel.',
        { mode: 'word', trap: 'Rest ergänzen (Divisor minus Rest)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(Sachaufgabe mit Rechenweg) ' + p[0] + ' tippt in ' + t1 + ' Minuten ' + w1 + ' Wörter, ' + p[1] + ' tippt in ' + t2 + ' Minuten ' + w2 + ' Wörter. Wer tippt schneller? Wie viele Wörter mehr pro Minute im Durchschnitt?',
        p[1] + ' tippt schneller, 6 Wörter mehr pro Minute', [p[0] + ' tippt schneller, 6 Wörter mehr pro Minute', p[1] + ' tippt schneller, ' + (w2 - w1) + ' Wörter mehr pro Minute', 'Beide sind gleich schnell'],
        p[0] + ' tippt pro Minute ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' Wörter; ' + p[1] + ' tippt pro Minute ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' Wörter; ' + p[1] + ' Unterschied pro Minute: ' + r2 + ' − ' + r1 + ' = 6 Wörter.',
        { mode: 'word', trap: 'Zum Vergleichen zuerst durch die Zeit teilen (Menge pro Minute)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'Erst multiplizieren, dann addieren: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        'Zuerst multiplizieren: ' + b + ' × ' + c + ' = ' + (b * c) + ', danach ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'Erst dividieren, dann addieren: ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'Erst dividieren, dann subtrahieren: ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, 'Berechne: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Zuerst in der Klammer rechnen: ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, 'Berechne: (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        'Zuerst in der Klammer rechnen: ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, 'Berechne: (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        'Zuerst in der Klammer rechnen: ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, 'Berechne: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        'Zuerst in der Klammer rechnen: ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'Erst multiplizieren, dann addieren: ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Zuerst beide Multiplikationen rechnen: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, 'Welcher Teil muss bei der Aufgabe „80 − (12 + 8) × 3“ im ersten Schritt berechnet werden?',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        'Rechenregel: „Klammern zuerst, dann Punkt- vor Strichrechnung“. Im ersten Schritt rechnet man also 12 + 8 in der Klammer.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ' hat 150 Euro und kauft ' + q + ' Packungen Kekse zu je ' + p + ' Euro. Wie viel Euro bleiben übrig?',
        ans + ' Euro', [(p * q) + ' Euro', ((paid - p) * q) + ' Euro', (ans + p) + ' Euro'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, 'Rechne: ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (Achtung: Auch in der Klammer gilt Punkt- vor Strichrechnung!)',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        'In der Klammer erst multiplizieren, dann addieren: ' + a + ' + ' + (b * c) + ' = ' + inner + '; dann rechnen: ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Punkt- vor Strichrechnung in der Klammer vergessen' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, 'Rechne: ' + a + ' ÷ ' + b + ' × ' + c + ' = (Achtung: Punktrechnungen von links nach rechts ausführen!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', dann mal ' + c + ' ergibt ' + ans + ' (auf keinen Fall zuerst multiplizieren: ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: 'Bei gleichrangiger Multiplikation/Division fälschlich rechts begonnen' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, 'Fasse „① ' + a + ' + ' + b + ' = ' + (a + b) + ' “ und „② ' + (a + b) + ' ÷ ' + c + ' “ zu einem Gesamtausdruck zusammen. Welcher ist richtig?',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        'Um zuerst zu addieren und dann zu dividieren, muss die Addition in Klammern gesetzt werden: (' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: 'Klammern beim Zusammenfassen vergessen' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, 'Vergleiche „ ' + a + ' + ' + b + ' × ' + c + ' “ und „(' + a + ' + ' + b + ') × ' + c + ' “: Wie groß ist der Unterschied zwischen den beiden Ergebnissen?',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        'Ohne Klammern = ' + (a + b * c) + '; mit Klammern = ' + target + '; Unterschied: ' + (target - (a + b * c)) + ' (Man sieht: Klammern dürfen auf keinen Fall weggelassen werden!).',
        { mode: 'fill', trap: 'Ergebnisunterschied mit und ohne Klammern' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, 'Bei welchem der folgenden Ausdrücke ändert sich das Ergebnis „nicht“, wenn man die Klammern weglässt?',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        'Bei „8 × 6 + 25“ wird ohnehin zuerst multipliziert, daher sind die Klammern bei (8 × 6) unnötig und das Ergebnis bleibt gleich! Bei den anderen drei ändert das Weglassen die Rechenreihenfolge.',
        { mode: 'mc', trap: 'Notwendige und unnötige Klammern unterscheiden' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'Eine einzelne Packung Taschentücher kostet ' + pSingle + ' Euro, eine 4er-Vorteilspackung kostet zusammen ' + packP + ' Euro. Wie viel Euro ist eine Packung im Vorteilspack durchschnittlich günstiger als beim Einzelkauf?',
        savePerOne + ' Euro', ['12 Euro', (packP / packN) + ' Euro', (savePerOne + 2) + ' Euro'],
        'Rechenausdruck: ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' Euro (nicht 12 Euro Gesamtersparnis angeben!).',
        { mode: 'fill', trap: 'Frage nach Ersparnis pro Stück statt Gesamtersparnis' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(Sachaufgabe mit Rechenweg – Klammern sind nötig) ' + name + ' hat ' + a + ' Erdbeerbonbons und ' + b + ' Zitronenbonbons. Sie mischt alle Bonbons und verteilt sie gleichmäßig an ' + kids + ' Mitschüler. Wie viele Bonbons bekommt jedes Kind?',
        each + ' Punkte', [Math.round(a + b / kids) + ' Punkte', (a + b) + ' Punkte', (each + 2) + ' Punkte'],
        'Rechnung: (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' Punkte.',
        { mode: 'word', trap: 'Rechenausdruck muss Klammern enthalten (ohne Klammern 0 Punkte)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(Sachaufgabe mit Rechenweg) In einer Ausstellung kostet eine Erwachsenenkarte ' + pAdult + ' Euro und eine Kinderkarte ' + pKid + ' Euro. Herr und Frau Becker gehen mit ihren 3 Kindern hinein und zahlen mit 300 Euro. Wie viel Wechselgeld bekommen sie zurück?',
        change + ' Euro', [tot + ' Euro', (paid - pAdult - pKid * 3) + ' Euro', (change + pAdult) + ' Euro'],
        'Es sind 2 Erwachsene (Herr und Frau Becker!): 300 − (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' €.',
        { mode: 'word', trap: 'Versteckte Personenanzahl (Herr und Frau = 2 Erwachsene)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, 'Der abgebildete Kreis ist in gleich große Teile geteilt. Welcher Bruchteil ist eingefärbt?',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        'Der Kreis ist in ' + d + ' gleiche Teile geteilt (Nenner), davon sind ' + n + ' Teile eingefärbt (Zähler), also ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', 'drei Siebtel', 'sieben Drittel', 'drei Sieben', 'drei Teile sieben'], ['5/8', 'fünf Achtel', 'acht Fünftel', 'fünf Acht', 'fünf acht'], ['4/9', 'vier Neuntel', 'neun Viertel', 'neun vier', 'vier neun']]);
      return H.mkQ(1, 'Wie spricht man den Bruch „ ' + pack[0] + ' “ richtig aus?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Beim Lesen eines Bruchs liest man zuerst den Zähler und dann den Nenner (mit „-tel“): ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Wie heißen beim Bruch „ ' + n + '/' + d + ' “ Zähler und Nenner?',
        'Der Zähler ist ' + n + ', der Nenner ist ' + d,
        ['Der Zähler ist ' + d + ', der Nenner ist ' + n, 'Der Zähler ist ' + (d - n) + ', der Nenner ist ' + d, 'Der Zähler ist 1, der Nenner ist ' + d],
        'Über dem Bruchstrich steht der Zähler (' + n + '), darunter steht der Nenner (' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, 'Vergleiche „ ' + a + '/' + d + ' “ und „ ' + b + '/' + d + ' “, welcher Bruch ist größer?',
        b + '/' + d, [a + '/' + d, 'Beide sind gleich groß', 'Nicht vergleichbar'],
        'Bei gleichem Nenner gilt: Je größer der Zähler, desto größer der Bruch: ' + b + ' ＞ ' + a + ', daher ist ' + b + '/' + d + ' größer.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, 'Vergleiche „ ' + n + '/' + d1 + ' “ und „ ' + n + '/' + d2 + ' “, welcher Bruch ist größer?',
        n + '/' + d1, [n + '/' + d2, 'Beide sind gleich groß', 'Nicht vergleichbar'],
        'Je weniger Teile man aus einem Kuchen schneidet, desto größer ist jedes Stück! Bei gleichem Zähler gilt: Je kleiner der Nenner, desto größer der Bruch, also ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, 'Eine Schachtel Pralinen enthält insgesamt ' + tot + ' Stück. Wie viele Stück sind „1/' + d + ' “ davon?',
        each + ' Punkte', [d + ' Punkte', (tot - d) + ' Punkte', (each * 2) + ' Punkte'],
        'Zerlege ' + tot + ' Stück werden gleichmäßig in ' + d + ' Teile geteilt; jeder Teil hat ' + tot + ' ÷ ' + d + ' = ' + each + ' Punkte.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'Im Obstkorb liegen ' + tot + ' Orangen. Wie viele sind „ ' + n + '/' + d + ' “ davon?',
        ans + ' Stück', [each + ' Stück', (tot - ans) + ' Stück', (n * d) + ' Stück'],
        'Zuerst 1 Teil berechnen: ' + tot + ' ÷ ' + d + ' = ' + each + ' Stück; davon ' + n + ' Teile nehmen: ' + each + ' × ' + n + ' = ' + ans + ' Stück.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + ' “ enthält wie viele „1/' + d + '"?',
        n + ' Stück', [d + ' Stück', (d - n) + ' Stück', '1 Münze'],
        'Der Zähler ist ' + n + ', das heißt, er setzt sich aus ' + n + ' Teilen zu je 1/' + d + ' zusammen.', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, 'Welcher der folgenden Brüche hat genau den Wert „1“?',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        'Teilt man das Ganze in ' + d + ' Teile und nimmt alle ' + d + ' Teile, erhält man ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, 'Ordne „5/' + d + ', 2/' + d + ', 8/' + d + ' “ von 【klein nach groß】 (nur bei alles richtig gibt es Punkte):',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        'Bei gleichem Nenner vergleicht man direkt die Zähler: 2 < 5 < 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, 'Eine Woche hat 7 Tage. Welcher Bruchteil einer Woche sind ' + days + ' Tage?',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        'Das Ganze sind 7 Tage; nimmt man ' + days + ' Tage, sind das von 7 Teilen ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, 'In einem Dutzend (12 Stück) Eier sind ' + k + ' braune Eier. Welchen Bruchteil des Dutzends machen die braunen Eier aus?',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        'Ein Dutzend hat 12 Stück, also beträgt der Anteil ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'Leon bricht einen großen Keks einfach in zwei Stücke – ein großes und ein kleines – und isst das kleinere Stück. Kann er sagen, dass er genau „1/2“ des Kekses gegessen hat?',
        'Nein, denn er wurde nicht „gleichmäßig“ in 2 gleich große Teile geteilt',
        ['Ja, denn 1 Stück von 2 Stücken zu nehmen ist 1/2', 'Ja, Hauptsache es sind 2 Teile', 'Nein, er hat 2/1 gegessen'],
        'Die Voraussetzung für einen Bruch ist das „gleichmäßige Teilen“ (jeder Teil muss genau gleich groß sein)! Zwei ungleich große Stücke darf man nicht als 1/2 schreiben.',
        { mode: 'mc', trap: 'Voraussetzung „gleichmäßiges Teilen“ übersehen' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, 'Schreibe „ ' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4“ von 【groß nach klein】 (nur bei alles richtig gibt es Punkte):',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        'Bei gleichem Zähler gilt: Je kleiner der Nenner, desto größer der Bruch: 4 < 5 < 7 < 9, also ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: 'Bei gleichem Zähler fälschlich gedacht, ein größerer Nenner ergebe einen größeren Bruch' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, 'Schau dir das Bild an: Welchen Bruchteil der ganzen Figur macht der 【weiße (nicht ausgemalte)】 Teil aus? (Achtung: Gefragt ist nach dem weißen Teil!)',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        'Die ganze Figur ist gleichmäßig in ' + d + ' Teile geteilt, davon sind weiß ' + blank + ' Teile, also beträgt der Anteil ' + blank + '/' + d + ' (nicht versehentlich den ausgemalten Teil angeben: ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: 'Nach dem weißen, nicht ausgemalten Teil gefragt' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' trinkt 1/2 einer 500-mL-Flasche Saft, ' + p[1] + ' trinkt 1/2 einer 1-L-Flasche Saft. Wer hat mehr Saft getrunken?',
        p[1] + ' hat mehr getrunken', ['Beide haben gleich viel getrunken', p[0] + ' hat mehr getrunken', 'Nicht vergleichbar'],
        'Wenn das Ganze unterschiedlich groß ist, ist auch jeweils 1/2 unterschiedlich groß! ' + p[0] + ' hat 250 mL getrunken, ' + p[1] + ' hat 500 mL getrunken, also ' + p[1] + ' mehr!',
        { mode: 'mc', trap: '1/2 von verschieden großen Ganzen darf man nicht gleichsetzen' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Beide haben je einen gleich großen Kuchen. ' + p[0] + ' isst 1/4 davon, ' + p[1] + ' isst 1/6 davon. Bei wem bleibt mehr Kuchen 【übrig】?',
        p[1] + ' hat mehr übrig', [p[0] + ' hat mehr übrig', 'Beiden bleibt gleich viel übrig', 'Nicht vergleichbar'],
        p[0] + ' isst 1/4 > ' + p[1] + ' isst 1/6; wer weniger isst, behält mehr übrig, also ' + p[1] + ' hat mehr übrig!',
        { mode: 'mc', trap: 'Je weniger man isst, desto mehr bleibt übrig' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, 'Wenn „1/6 < 1/□ < 1/3“ gilt, welche beiden ganzen Zahlen kann man in das Kästchen □ einsetzen? (Nur bei alles richtig gibt es Punkte.)',
        '4 und 5', ['2 und 3', '7 und 8', '3 und 6'],
        'Wenn die Zähler beide 1 sind, muss der Nenner zwischen 3 und 6 liegen (je größer der Nenner, desto kleiner der Wert), also passen nur 4 und 5.',
        { mode: 'mc', trap: 'Bei Ungleichungen mit gleichem Zähler kehrt sich die Richtung für die Nenner um' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Eine Kiste Birnen hat insgesamt ' + tot + ' Stück. Mama verschenkt davon ' + eatenN + '/' + d + ' an die Nachbarn. Wie viele Birnen sind 【noch übrig】 in der Kiste?',
        left + ' Stück', [eaten + ' Stück', (tot / d) + ' Stück', (left - eatenN) + ' Stück'],
        'Verschenkt = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' Stück; noch übrig = ' + tot + ' − ' + eaten + ' = ' + left + ' Stück (nicht versehentlich die verschenkte Anzahl ' + eaten + ' Stück als Antwort angeben!).',
        { mode: 'word', trap: 'Restanzahl statt weggenommener Anzahl gesucht' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) In einer Dose sind 24 Bonbons. ' + p[0] + ' nimmt 1/3 der ganzen Dose, ' + p[1] + ' nimmt 1/4 der ganzen Dose. Wie viele Bonbons sind am Ende noch in der Dose übrig?',
        rem + ' Punkte', [(a + b) + ' Punkte', a + ' Punkte', (rem + 2) + ' Punkte'],
        p[0] + ' nimmt 24 ÷ 3 = 8 Stück, ' + p[1] + ' nimmt 24 ÷ 4 = 6 Stück; übrig bleiben 24 - 8 - 6 = ' + rem + ' Punkte.',
        { mode: 'word', trap: 'Abziehen zweier Brüche mit verschiedenen Nennern bei Sachaufgaben' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, 'Rechne: ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        'Bei der Addition gleichnamiger Brüche bleibt der Nenner gleich, die Zähler werden addiert: ' + a + ' + ' + b + ' = ' + (a + b) + ', ergibt ' + (a + b) + '/' + d + ' (die Nenner auf keinen Fall addieren!).', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, 'Rechne: ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        'Der Nenner bleibt gleich, die Zähler werden subtrahiert: (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, 'Rechne: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (in eine ganze Zahl umwandeln)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, 'Berechne: 1 - ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'Schreibe zuerst 1 als ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, 'Ergänze: ' + a + '/' + d + ' + □/' + d + ' = 1. Welche Zahl gehört in das Kästchen □?',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ', also □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, 'Rechne: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        'Der Nenner bleibt gleich, die Zähler werden addiert: 1 + 2 + 4 = 7, man erhält ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, 'Rechne: ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, 'Berechne: 1 - ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        '1 wird umgewandelt in ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, 'Rechne: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        'Berechne die Zähler von links nach rechts: ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', ergibt ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'Eine Pizza wird gleichmäßig in ' + d + ' Stücke geteilt. ' + p[0] + ' isst ' + a + '/' + d + ' davon, ' + p[1] + ' isst ' + b + '/' + d + ' davon. Wie viel Pizza haben beide zusammen gegessen?',
        (a + b) + '/' + d + ' Stück', [(a + b) + '/' + (2 * d) + ' Stück', (d - a - b) + '/' + d + ' Stück', Math.abs(a - b) + '/' + d + ' Stück'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' Stück.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, 'Ein Seil ist ' + a + '/' + d + ' m lang. Es werden ' + b + '/' + d + ' m: Wie viele m bleiben danach übrig?',
        (a - b) + '/' + d + ' m', [(a + b) + '/' + d + ' m', b + '/' + d + ' m', (d - a + b) + '/' + d + ' m'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' Meter.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, 'Welche der folgenden Rechnungen ergibt genau „1“?',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1; bei den anderen drei Rechnungen ist die Summe der Zähler nicht gleich dem Nenner.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'Lukas hat bei der Rechnung „ ' + a + '/' + d + ' + ' + b + '/' + d + ' “ als Ergebnis „ ' + (a + b) + '/' + (2 * d) + ' “ aufgeschrieben. Was ist sein Fehler und was ist die richtige Lösung?',
        'Bei der Addition gleichnamiger Brüche darf man die Nenner nicht addieren; die richtige Lösung ist ' + (a + b) + '/' + d,
        ['Er hat richtig gerechnet, die Lösung ist genau ' + (a + b) + '/' + (2 * d), 'Die Zähler dürfen nicht addiert werden; die richtige Lösung ist ' + a + '/' + (2 * d), 'Die richtige Lösung ist 1'],
        'Gleichnamige Brüche zu addieren bedeutet: „Die Anzahl der Teile (Nenner) bleibt gleich, nur die genommenen Teile (Zähler) werden addiert“, also ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: 'Bei Addition/Subtraktion gleichnamiger Brüche fälschlich die Nenner addiert' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'Ein Kuchen: ' + p[0] + ' isst ' + a + '/' + d + ' davon, ' + p[1] + ' isst ' + b + '/' + d + ' davon. Welcher Bruchteil des Kuchens 【bleibt übrig】?',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        'Beide essen zusammen ' + (a + b) + '/' + d + ', übrig bleibt 1 - ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' (nicht versehentlich angeben, wie viel zusammen gegessen wurde!).',
        { mode: 'fill', trap: 'Nach dem Essen gefragt, welcher Bruchteil übrig bleibt' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, 'Rechne: ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        'Zwei gleiche Zahlen voneinander abgezogen ergeben immer 0 (0/' + d + ' = 0)。', { mode: 'mc', trap: 'Beim Subtrahieren gleicher Brüche fälschlich 1 oder 0/0 geschrieben' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, 'Berechne: 1 - (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'Zuerst die Klammer berechnen: ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ', dann von 1 (' + d + '/' + d + ') abziehen, das ergibt ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'Minus vor der Klammer: Vorzeichen beim Auflösen nicht umgedreht' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, 'Ergänze: ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + '. Welche Zahl gehört in das Kästchen □?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        'Zähler subtrahieren: ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Unbekannten Subtrahenden bei Bruchsubtraktion bestimmen' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, 'Ein roter Papierstreifen ist ' + a + '/' + d + ' m lang und ist „länger“ als der gelbe Papierstreifen um ' + diff + '/' + d + ' m. Wie lang ist der gelbe Papierstreifen?',
        b + '/' + d + ' m', ['1 m', (a + diff) + '/' + d + ' m', (d - b) + '/' + d + ' m'],
        'Der rote Papierstreifen ist länger, also ist der gelbe kürzer; man subtrahiert: ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' Meter.',
        { mode: 'fill', trap: 'Umkehrvergleich: Bei „länger“ muss subtrahiert werden' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Von allen Kindern der Klasse gehen ' + w + '/' + d + ' zu Fuß zur Schule, ' + bus + '/' + d + ' fahren mit dem Bus und der Rest fährt mit der U-Bahn. Welcher Bruchteil der Klasse fährt mit der U-Bahn? (Mit Klammern aufschreiben)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        'Rechenweg: 1 - (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'Die ganze Klasse als 1 Ganzes betrachten und mit Klammern abziehen' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) In einer Trinkflasche waren anfangs ' + start + '/' + d + ' L Wasser. Im Sportunterricht wurden ' + drink + '/' + d + ' L getrunken und in der Pause wieder ' + add + '/' + d + ' L nachgefüllt. Wie viel Liter Wasser sind jetzt in der Flasche? Wie viel Liter fehlen noch bis 1 L?',
        'Jetzt ' + ans + '/' + d + ' L, es fehlen noch ' + (d - ans) + '/' + d + ' L',
        ['Jetzt ' + (start - drink) + '/' + d + ' L, es fehlen noch ' + (d - start + drink) + '/' + d + ' L',
         'Jetzt 1 L, es fehlen noch 0 L',
         'Jetzt ' + (ans - 1) + '/' + d + ' L, es fehlen noch ' + (d - ans + 1) + '/' + d + ' L'],
        'Jetzt = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' L; bis 1 L fehlen noch 1 - ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' L.',
        { mode: 'word', trap: 'Zweiteilige Bruch-Addition/-Subtraktion und Ergänzen auf 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, 'Sieh dir das Lineal im Bild an. Wie lang ist dieser Radiergummi in Millimetern (mm)?',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        'Von 0 cm bis ' + Math.floor(mm / 10) + ' cm und ' + (mm % 10) + ' kleine Striche weiter, also ' + mm + ' mm (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, 'Radiergummi') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' cm entsprechen wie vielen Millimetern (mm)?',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 cm = 10 mm, also ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' cm ' + mm + ' mm“ entsprechen wie vielen Millimetern?',
        tot + ' mm', [(cm * 100 + mm) + ' mm', (cm + mm) + ' mm', (tot + 10) + ' mm'],
        cm + ' Zentimeter = ' + (cm * 10) + ' mm, plus ' + mm + ' mm = ' + tot + ' mm.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' mm entsprechen wie vielen Zentimetern und Millimetern?',
        cm + ' cm ' + mm + ' mm', [mm + ' cm ' + cm + ' mm', (cm + 1) + ' cm ' + mm + ' mm', '0 cm ' + tot + ' mm'],
        tot + ' ÷ 10 = ' + cm + ' cm und ' + mm + ' mm.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' km entsprechen wie vielen Metern (m)?',
        (km * 1000) + ' m', [(km * 100) + ' m', (km * 10) + ' m', (km * 10000) + ' m'],
        '1 km = 1 000 m, also ' + km + ' km = ' + (km * 1000) + ' Meter.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' km ' + m + ' m“ entsprechen wie vielen Metern?',
        tot + ' m', [(km * 100 + m) + ' m', (km + m) + ' m', (tot + 100) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, plus ' + m + ' Meter = ' + tot + ' Meter.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' m entsprechen wie vielen Kilometern und Metern?',
        km + ' km ' + m + ' m', [(km * 10) + ' km ' + m + ' m', km + ' km ' + (m / 10) + ' m', (km + 1) + ' km ' + m + ' m'],
        'Alle 1 000 m ergeben 1 km, also ' + tot + ' Meter = ' + km + ' km ' + m + ' Meter.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['die Dicke einer 1-Euro-Münze', 'Millimeter (mm)', 'Zentimeter (cm)', 'Meter (m)', 'Kilometer (km)'],
        ['die Länge eines langen Unterwassertunnels', 'Kilometer (km)', 'Zentimeter (cm)', 'Millimeter (mm)', 'Dezimeter'],
        ['die Dicke eines Mathebuchs', 'Millimeter (mm)', 'Meter (m)', 'Kilometer (km)', 'Liter (L)'],
        ['die Gesamtstrecke eines Marathons', 'Kilometer (km)', 'Millimeter (mm)', 'Zentimeter (cm)', 'Gramm (g)']
      ]);
      return H.mkQ(1, 'Zum Messen von „ ' + pack[0] + ' “ – welche Längeneinheit eignet sich am besten?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Für sehr dünne, kleine Dinge verwendet man Millimeter (mm); für lange Strecken / Tunnel / Marathons verwendet man Kilometer (km).', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' m entsprechen wie vielen Millimetern?',
        (m * 1000) + ' mm', [(m * 100) + ' mm', (m * 10) + ' mm', (m * 10000) + ' mm'],
        '1 m = 100 cm = 1 000 mm, also ' + m + ' Meter = ' + (m * 1000) + ' mm.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'Eine Runde auf der Sportplatz-Laufbahn ist 400 m lang. Wie viele Runden muss man laufen, um ' + km + ' km zu schaffen?',
        laps + ' Runden', [(laps * 2) + ' Runden', (laps - 1) + ' Runden', (km * 4) + ' Runden'],
        km + ' km = ' + (km * 1000) + ' m; ' + (km * 1000) + ' ÷ 400 = ' + laps + ' Runden.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, 'Ein rotes Band ist ' + a + ' mm lang, ein blaues Band ist ' + b + ' mm lang. Wie lang sind beide Bänder zusammen in Millimetern?',
        (a + b) + ' mm', [(a - b) + ' mm', (a + b) * 10 + ' mm', (a + b + 10) + ' mm'],
        a + ' + ' + b + ' = ' + (a + b) + ' mm.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, 'Wie viele Meter sind ein „halber Kilometer“?',
        '500 m', ['50 m', '5 000 m', '100 m'],
        '1 km = 1 000 m, ein halber Kilometer = 1 000 ÷ 2 = 500 m.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, 'Sieh dir das Bild an: Die Büroklammer liegt nicht bei der 0-cm-Marke! Sie beginnt bei 2 cm. Wie groß ist ihre tatsächliche Länge in Millimetern (mm)?',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        'Man muss den Startwert vom Endwert abziehen: ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (nicht einfach den Endwert ablesen: ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'Büroklammer'), trap: 'Startmarke beim Messen mit abgebrochenem Lineal nicht abgezogen' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' km ' + m + ' m“ entsprechen wie vielen Metern? (Achtung: Hunderterstelle mit 0 auffüllen!)',
        tot + ' m', [(km * 100 + m) + ' m', (km * 1000 + m * 10) + ' m', (km + m) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, plus ' + m + ' Meter = ' + tot + ' m (nicht ' + (km * 100 + m) + ' m!).',
        { mode: 'fill', trap: 'Bei Umrechnung von km in m die Null an der Hunderterstelle vergessen' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, 'Ordne „800 mm, 2 m, 150 cm, 1 km“ von 【kurz nach lang】 (Punkte nur bei komplett richtiger Antwort):',
        '800 mm < 150 cm < 2 m < 1 km',
        ['150 cm < 800 mm < 2 m < 1 km', '2 m < 150 cm < 800 mm < 1 km', '1 km < 2 m < 150 cm < 800 mm'],
        'Alles in Zentimeter umrechnen zum Vergleichen: 800 mm = 80 cm < 150 cm < 2 m = 200 cm < 1 km = 100 000 cm.',
        { mode: 'mc', trap: 'Beim Ordnen gemischter Längeneinheiten nicht nur auf die Zahlen achten' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'Ein Bleistift war ursprünglich ' + cm + ' cm lang. Nachdem ' + mm + ' mm verbraucht wurden, wie viele „mm“ sind noch übrig?',
        ans + ' mm', [(cm - mm > 0 ? cm - mm : mm - cm) + ' mm', (cm * 100 - mm) + ' mm', (ans + 10) + ' mm'],
        cm + ' Zentimeter = ' + (cm * 10) + ' mm; ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' mm.',
        { mode: 'fill', trap: 'Zentimeter und Millimeter vor dem Abziehen nicht in die gleiche Einheit umgerechnet' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, 'Vergleiche „ ' + km + ' km ' + m + ' m“ und „ ' + v2 + ' m“: Welche Angabe ist länger? Wie groß ist der Unterschied in Metern?',
        v2 + ' m ist länger, Unterschied: ' + (v2 - v1) + ' m',
        ['Beide sind gleich lang', km + ' km ' + m + ' m ist länger, Unterschied: ' + (v2 - v1) + ' m', v2 + ' m ist länger, Unterschied: ' + m + ' m'],
        km + ' km ' + m + ' Meter = ' + v1 + ' m, kürzer als ' + v2 + ' m um ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' m!',
        { mode: 'mc', trap: '3 km 80 m fälschlicherweise als 3800 m gelesen' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'Jedes Comicbuch ist ' + mm + ' mm dick. Wenn man ' + n + ' gleiche Comicbücher aufeinanderstapelt, wie groß ist die Gesamtdicke in „cm“?',
        totCm + ' Zentimeter', [totMm + ' Zentimeter', (totMm * 10) + ' Zentimeter', (totCm + 1) + ' Zentimeter'],
        'Gesamtdicke = ' + mm + ' × ' + n + ' = ' + totMm + ' mm = ' + totCm + ' cm (Achtung: Gefragt sind cm!).',
        { mode: 'fill', trap: 'Ergebnis in Millimetern vergessen in Zentimeter umzurechnen' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Ein Wanderweg ist insgesamt ' + targetKm + ' km lang. Leon ist bereits ' + walked + ' m gewandert. Wie viele Meter muss er noch gehen, um das Ziel zu erreichen?',
        rem + ' m', [(walked - targetKm) + ' m', (rem + 1000) + ' m', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' m'],
        targetKm + ' km = ' + (targetKm * 1000) + ' m; es fehlen noch ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' Meter.',
        { mode: 'word', trap: 'km in m umrechnen und dann mit Übertrag subtrahieren' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Zwei Papierstreifen von je ' + len + ' mm Länge werden zu einem langen Streifen zusammengeklebt. Die Klebestelle in der Mitte überlappt um ' + ov + ' mm. Wie lang ist der zusammengeklebte Streifen insgesamt in Millimetern?',
        ans + ' mm', [(len * 2) + ' mm', (len * 2 + ov) + ' mm', (len * 2 - 2 * ov) + ' mm'],
        'Rechenausdruck: ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' mm (die Überlappung nur 1-mal abziehen!).',
        { mode: 'word', trap: 'Beim Überlappen die Überlappungslänge genau 1-mal abziehen' });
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
      return H.mkQ(1, 'Schreibe „nachmittags ' + h + ':' + pad2(m) + ' “ in das 24-Stunden-Format um (Punkte nur bei komplett richtiger Antwort):',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), 'nachmittags ' + ans],
        'Bei Nachmittagszeiten 12 zu den Stunden addieren und „nachmittags“ weglassen: ' + h + ' + 12 = ' + (h + 12) + ', ergibt ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, 'Schreibe „vormittags ' + h + ':' + pad2(m) + ' “ in das 24-Stunden-Format um (Punkte nur bei komplett richtiger Antwort):',
        ans, [pad2(h + 12) + ':' + pad2(m), 'vormittags ' + ans, h + ':' + pad2(m) + '0'],
        'Bei 1 bis 11 Uhr vormittags die Stundenzahl beibehalten (einstellige mit führender 0) und „vormittags“ weglassen, geschrieben als ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, 'Sieh dir die Digitaluhr im 24-Stunden-Format an und schreibe die Zeit im 12-Stunden-Format (mit vormittags/nachmittags, Punkte nur bei komplett richtiger Antwort):',
        'nachmittags ' + h12 + ':' + pad2(m),
        ['vormittags ' + h12 + ':' + pad2(m), 'nachmittags ' + h24 + ':' + pad2(m), 'nachmittags ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' > 12, minus 12 ergibt nachmittags ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' Minuten entsprechen wie vielen Sekunden?',
        (min * 60) + ' s', [(min * 100) + ' s', (min * 10) + ' s', (min + 60) + ' s'],
        '1 Minute = 60 Sekunden, also ' + min + ' × 60 = ' + (min * 60) + ' s.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' min ' + sec + ' s“ sind wie viele Sekunden insgesamt?',
        tot + ' s', [(min * 100 + sec) + ' s', (min + sec) + ' s', (tot + 60) + ' s'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' s.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' Sekunden entsprechen wie vielen Minuten und Sekunden?',
        min + ' min ' + sec + ' s', [(min - 1) + ' min ' + (sec + 60) + ' s', (min + 1) + ' min ' + sec + ' s', '1 min ' + (tot - 100) + ' s'],
        tot + ' ÷ 60 = ' + min + ' min und ' + sec + ' s.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, 'Der Sekundenzeiger auf dem Zifferblatt wandert im Uhrzeigersinn von der Zahl 12 zur Zahl ' + big + '. Wie viele Sekunden sind vergangen?',
        (big * 5) + ' s', [big + ' s', (big * 10) + ' s', (big * 60) + ' s'],
        'Für 1 großes Feld braucht der Sekundenzeiger 5 Sekunden; für ' + big + ' großen Schritten = ' + big + ' × 5 = ' + (big * 5) + ' s.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, 'Ein Film beginnt um ' + pad2(h1) + ':' + pad2(m1) + ' Uhr und endet um ' + pad2(h2) + ':' + pad2(m2) + ' Uhr. Wie lange dauert der Film insgesamt?',
        dh + ' Stunden ' + dm + ' Minuten', [(dh + 1) + ' Stunden ' + dm + ' Minuten', dh + ' Stunden ' + (dm + 15) + ' Minuten', (dh - 1) + ' Stunden ' + dm + ' Minuten'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' Stunden ' + dm + ' Minuten.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'Ein Konzert beginnt um ' + pad2(h1) + ':' + pad2(m1) + ' Uhr und dauert ' + dh + ' Stunden ' + dm + ' Minuten. Wann endet das Konzert? (Im 24-Stunden-Format antworten)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        'Stunden zu Stunden, Minuten zu Minuten addieren: ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['einen 100-m-Sprint laufen', 'Sekunden', 'Minuten', 'Stunden', 'Tage'],
        ['einmal in die Hände klatschen', 'Sekunden', 'Minuten', 'Stunden', 'Wochen'],
        ['eine Mathestunde haben', 'Minuten', 'Sekunden', 'Stunden', 'Tage']
      ]);
      return H.mkQ(1, 'Zum Messen von „ ' + pack[0] + ' “ – welche Zeiteinheit passt hier am besten?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Für sehr kurze Bewegungen oder einen Sprint nimmt man „Sekunden“; eine Schulstunde dauert etwa 35 Minuten, also „Minuten“.', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, 'Welche der folgenden Uhrzeiten ist am selben Tag am „frühesten“?',
        '08:45', ['13:10', '09:05', '18:00'],
        'Im 24-Stunden-Format direkt die Zahlen vergleichen: 08:45 ist am kleinsten, also am frühesten.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, 'Der Stundenzeiger dreht sich auf der Uhr genau „2 Runden“. Wie viel Zeit ist vergangen?',
        '1 Tag (24 Stunden)', ['12 Stunden', '2 Stunden', '60 Minuten'],
        '1 Runde des Stundenzeigers sind 12 Stunden, 2 Runden = 24 Stunden = 1 Tag.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, 'Schreibe die Nachtzeit „vormittags 12: ' + pad2(m) + ' “ in das 24-Stunden-Format um (nur bei vollständiger Richtigkeit gibt es Punkte – Achtung, Mitternacht!):',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        '12 Uhr mitternachts ist der Beginn des Tages und wird im 24-Stunden-Format als „00“ Uhr geschrieben! Daher ist vormittags 12: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' ist Mittag!).',
        { mode: 'mc', trap: '12 Uhr vormittags (Mitternacht) ist im 24-Stunden-Format 00 Uhr' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, 'Schreibe die Mittagszeit „nachmittags 12: ' + pad2(m) + ' “ in das 24-Stunden-Format um (Punkte nur bei komplett richtiger Antwort):',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), 'nachmittags 12: ' + pad2(m)],
        'Von 12:00 Uhr mittags bis 12:59 Uhr bleibt im 24-Stunden-Format die „12“ (ohne +12), also 12: ' + pad2(m) + ' (es gibt kein 24: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: 'Fehler: bei 12 Uhr mittags fälschlich +12 auf 24 Uhr gerechnet' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, 'Lies die Digitaluhr im Bild ab und gib diese Uhrzeit im 12-Stunden-Format an (nur bei vollständiger Richtigkeit gibt es Punkte):',
        'vormittags 12: ' + pad2(m), ['nachmittags 12: ' + pad2(m), 'vormittags 00: ' + pad2(m), 'nachts 00: ' + pad2(m)],
        '00:' + pad2(m) + ' ist kurz nach Mitternacht und wird im 12-Stunden-Format als „vormittags 12: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX im 12-Stunden-Format ist vormittags 12:XX' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, 'Die Ausstellung ist von „vormittags ' + h1 + ':30“ bis „nachmittags ' + h2 + ':30“ geöffnet. Wie viele Stunden ist sie insgesamt geöffnet?',
        diffH + ' Stunden', [Math.abs(h1 - h2) + ' Stunden', (diffH - 1) + ' Stunden', (diffH + 1) + ' Stunden'],
        'Zuerst ins 24-Stunden-Format umrechnen: vormittags ' + h1 + ':30 = ' + pad2(h1) + ':30, nachmittags ' + h2 + ':30 = ' + (h2 + 12) + ':30; durch Subtraktion erhält man ' + diffH + ' Stunden (auf keinen Fall rechnen mit ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Zeitspanne über Mittag: vorheriges Umrechnen ins 24-Stunden-Format vergessen' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, 'Ein Mathematikwettbewerb beginnt um 14:45 Uhr und endet um 16:20 Uhr. Wie lange dauert der Wettbewerb insgesamt? (Achtung: 1 Stunde = 60 Minuten!)',
        '1 Stunde 35 Minuten', ['2 Stunden 25 Minuten', '1 Stunde 75 Minuten', '1 Stunde 25 Minuten'],
        '20 Minuten sind kleiner als 45 Minuten, also 1 Stunde (= 60 Minuten) von den Stunden entlehnen: 15:80 − 14:45 = 1 Stunde 35 Minuten (nicht 100 entlehnen!).',
        { mode: 'mc', trap: 'Fehler: beim Entlehnen von Zeit fälschlich im Zehnersystem (100 statt 60) gerechnet' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Beim 400-m-Lauf braucht ' + p[0] + ' 1 Minute 15 Sekunden, ' + p[1] + ' braucht 80 Sekunden. Wer läuft schneller und um wie viele Sekunden?',
        p[0] + ' ist schneller, um 5 Sekunden', [p[1] + ' ist schneller, um 5 Sekunden', p[0] + ' ist schneller, um 35 Sekunden', 'Beide sind gleich schnell'],
        '1 Minute 15 Sekunden = 60 + 15 = 75 Sekunden < 80 Sekunden; wer weniger Zeit braucht, ist schneller, also ist ' + p[0] + ' um 80 − 75 = 5 Sekunden schneller!',
        { mode: 'mc', trap: 'Minuten in Sekunden umrechnen; beim Lauf gilt: kürzere Zeit = schneller' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(Textaufgabe) Eine Theateraufführung dauert 1 Stunde 45 Minuten und endet um 20:15 Uhr. Wann hat das Theaterstück begonnen? (Antwort im 24-Stunden-Format)',
        '18:30', ['19:30', '18:70', '22:00'],
        'Bei 20:15 1 Stunde entlehnen ergibt 19:75; minus 1 Stunde 45 Minuten = Beginn um 18:30 Uhr.',
        { mode: 'word', trap: 'Startzeit rückwärts berechnen mit Entlehnen im 60er-System' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(Textaufgabe) Lukas geht abends um 22:30 Uhr schlafen und steht am nächsten Morgen um 06:15 Uhr auf. Wie lange hat er insgesamt geschlafen?',
        '7 Stunden 45 Minuten', ['8 Stunden 15 Minuten', '16 Stunden 15 Minuten', '8 Stunden 45 Minuten'],
        'Schrittweise rechnen: 22:30 bis 24:00 (Mitternacht) = 1 Stunde 30 Minuten; plus 00:00 bis 06:15 = 6 Stunden 15 Minuten; zusammen 7 Stunden 45 Minuten!',
        { mode: 'word', trap: 'Zeitspanne über Mitternacht schrittweise berechnen' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, 'Sieh dir den Messbecher im Bild an: Wie viele Milliliter (mL) Wasser sind im Becher?',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        'Der Flüssigkeitsspiegel steht genau auf der Marke ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' Liter (L) entsprechen wie vielen Millilitern (mL)?',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 Liter = 1000 Milliliter, also ' + L + ' Liter = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' Liter ' + ml + ' Milliliter“ entsprechen wie vielen Millilitern?',
        tot + ' Milliliter', [(L * 100 + ml) + ' Milliliter', (L + ml) + ' Milliliter', (tot + 100) + ' Milliliter'],
        L + ' Liter = ' + (L * 1000) + ' Milliliter, plus ' + ml + ' Milliliter = ' + tot + ' Milliliter.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL entsprechen wie vielen Litern und Millilitern?',
        L + ' Liter ' + ml + ' Milliliter', [(L * 10) + ' Liter ' + ml + ' Milliliter', L + ' Liter ' + (ml / 10) + ' Milliliter', (L + 1) + ' Liter ' + ml + ' Milliliter'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' Liter ' + ml + ' Milliliter.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['eine Packung Zitroneneistee (250 Einheiten)', 'Milliliter (mL)', 'Liter (L)', 'Gramm (g)', 'Millimeter (mm)'],
        ['die Wassermenge in einem Aquarium (40 Einheiten)', 'Liter (L)', 'Milliliter (mL)', 'Kilogramm (kg)', 'Meter (m)'],
        ['eine Flasche Augentropfen (15 Einheiten)', 'Milliliter (mL)', 'Liter (L)', 'Zentimeter (cm)', 'Kilogramm (kg)'],
        ['das Fassungsvermögen einer Badewanne (180 Einheiten)', 'Liter (L)', 'Milliliter (mL)', 'Kilometer (km)', 'Millimeter (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' “ – welche Maßeinheit für das Fassungsvermögen passt am besten in die Klammer?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Kleine Getränkepackungen und Medizin misst man in Millilitern (mL); Aquarien, Eimer und Badewannen in Litern (L).', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, 'Sieh dir den 500-mL-Messbecher im Bild an: Wie viele Milliliter Flüssigkeit sind darin?',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        'Der Flüssigkeitsspiegel zeigt genau auf die ' + val + ' -mL-Markierung.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, 'Wie viele Becher mit einem Fassungsvermögen von ' + cup + ' Millilitern lassen sich mit 1 Liter frischer Milch genau füllen?',
        cnt + ' Stück', [(cnt * 2) + ' Stück', (cnt + 1) + ' Stück', '10 Zahlen'],
        '1 Liter = 1000 Milliliter; 1000 ÷ ' + cup + ' = ' + cnt + ' Stück.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'Jede Dose Limonade enthält ' + each + ' mL. Wenn man ' + n + ' Dosen kauft, wie viele mL Limonade hat man insgesamt?',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, 'Im Messbecher sind zuerst ' + a + ' Milliliter Wasser. Wie viele Milliliter Wasser muss man noch hineingießen, bis es genau 1 Liter sind?',
        need + ' Milliliter', [(100 - a > 0 ? 100 - a : need + 100) + ' Milliliter', (need - 100) + ' Milliliter', (1000 + a) + ' Milliliter'],
        '1 Liter = 1000 Milliliter; 1000 − ' + a + ' = ' + need + ' Milliliter.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'Kanne A hat ein Fassungsvermögen von 2500 Millilitern, Kanne B hat 3 Liter. Welche Kanne fasst mehr und um wie viele Milliliter mehr?',
        'Kanne B fasst mehr, um 500 Milliliter', ['Kanne A fasst mehr, um 500 Milliliter', 'Beide fassen gleich viel', 'Kanne B fasst mehr, um 1500 Milliliter'],
        '3 Liter = 3000 Milliliter > 2500 Milliliter, also um 3000 − 2500 = 500 Milliliter mehr.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, 'Wie vielen Millilitern entspricht ein „halber Liter“ Saft?',
        '500 Milliliter', ['50 Milliliter', '5 Milliliter', '250 Milliliter'],
        '1 Liter = 1000 Milliliter, ein halber Liter = 1000 ÷ 2 = 500 Milliliter.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, 'Wenn man 500 mL Wasser vollständig in eine leere Kanne gießt, ist die Kanne genau voll. Gießt man das ganze Wasser aus der Kanne in eine große Schüssel, ist diese nur halb voll. Wie groß ist das Fassungsvermögen dieser großen Schüssel?',
        '1 Liter (1000 mL)', ['500 mL', '250 mL', '2 Liter'],
        '500 mL sind nur die Hälfte der großen Schüssel, also fasst sie voll 500 × 2 = 1000 mL = 1 Liter!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, 'Sieh dir den Messbecher im Bild an (1 großer Teilstrich = 200 mL). Die Wasseroberfläche liegt genau in der Mitte zwischen zwei Teilstrichen. Wie viele mL Wasser sind im Becher?',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        'Ein großer Teilstrich entspricht 200 mL, ein halber Teilstrich 100 mL; also zeigt die Oberfläche auf ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: 'Ablesen eines halben Teilstrichs am Messbecher (die Hälfte von 200 ist 100)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' Liter ' + ml + ' Milliliter“ entsprechen wie vielen Millilitern? (Achtung: Hunderterstelle mit 0 auffüllen!)',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' Liter = ' + (L * 1000) + ' mL, plus ' + ml + ' mL = ' + tot + ' mL (nicht ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'Beim Umrechnen von Litern in Milliliter die 0 an der Hunderterstelle vergessen' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'In einem Kanister Mineralwasser waren zuerst ' + L + ' Liter. Nachdem ' + drink + ' Milliliter ausgegossen wurden, wie viele Milliliter bleiben im Kanister?',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' Liter = ' + (L * 1000) + ' Milliliter; ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'Beim Subtrahieren von Millilitern von Litern zuerst in Tausender umwandeln' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, 'Sieh dir den 500-mL-Messbecher im Bild an (jeder große Teilstrich = 100 mL). Im Becher sind jetzt ' + val + ' mL Wasser. Wie viele mL muss man noch dazugießen, damit er genau bis 500 mL gefüllt ist?',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL (Achtung: Die höchste Markierung des Messbechers ist 500 mL, nicht 1 L!).',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: 'Fehler: 500-mL-Messbecher fälschlich als 1 L gerechnet' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'Mama möchte 1 Liter Suppe vollständig in Suppenschalen mit je 300 Millilitern Fassungsvermögen füllen. Wie viele Suppenschalen braucht sie mindestens, damit die ganze Suppe hineinpasst?',
        '4 Zahlen', ['3', '5 Zahlen', '10 Zahlen'],
        '1000 ÷ 300 = 3 (Schalen) Rest 100 (mL); für die restlichen 100 mL braucht man noch 1 weitere Schale (aufrunden), also insgesamt 4!',
        { mode: 'fill', trap: 'Aufteilen von Mengen: bei Rest aufrunden' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, 'Ordne „1 Liter 80 Milliliter, 1800 Milliliter, 2 Liter, 950 Milliliter“ vom Größten zum Kleinsten (nur bei vollständiger Richtigkeit gibt es Punkte):',
        '2 Liter > 1800 Milliliter > 1 Liter 80 Milliliter > 950 Milliliter',
        ['2 Liter > 1 Liter 80 Milliliter > 1800 Milliliter > 950 Milliliter', '1800 Milliliter > 950 Milliliter > 2 Liter > 1 Liter 80 Milliliter', '950 Milliliter > 1 Liter 80 Milliliter > 1800 Milliliter > 2 Liter'],
        'Alles in Milliliter umrechnen: 2000 mL > 1800 mL > 1080 mL > 950 mL.',
        { mode: 'mc', trap: '1 Liter 80 Milliliter (1080 mL) ist kleiner als 1800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Mama mischt 1 Liter Orangensaft und ' + apple + ' Milliliter Apfelsaft zu Fruchtpunsch und verteilt ihn an ' + n + ' Kinder. Jedes Kind trinkt ' + cup + ' Milliliter. Wie viele Milliliter Fruchtpunsch bleiben übrig?',
        rem + ' Milliliter', [(cup * n) + ' Milliliter', tot + ' Milliliter', (rem + 250) + ' Milliliter'],
        'Gesamtmenge = 1000 + ' + apple + ' = ' + tot + ' mL; getrunken wurden ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL; es bleiben ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' Milliliter.',
        { mode: 'word', trap: 'Liter in Milliliter umrechnen, dann addieren, multiplizieren und subtrahieren' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(Knobelaufgabe) In Eimer A sind 2 Liter 400 Milliliter Wasser, in Eimer B sind 1 Liter 200 Milliliter Wasser. Wie viele Milliliter Wasser muss man von Eimer A in Eimer B gießen, damit in beiden Eimern gleich viel Wasser ist?',
        move + ' Milliliter', ['1200 Milliliter', '1800 Milliliter', '400 Milliliter'],
        'Eimer A hat 2400 − 1200 = 1200 mL mehr als Eimer B; gießt man die Hälfte des Unterschieds in Eimer B, sind beide gleich voll: 1200 ÷ 2 = 600 Milliliter (nicht 1200 mL umgießen!).',
        { mode: 'word', trap: 'Ausgleichen durch Umfüllen: nur die Hälfte des Unterschieds umgießen' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, 'Sieh dir die Waage im Bild an (1 großer Teilstrich = 1 kg, 1 kleiner Teilstrich = 100 g). Wie viele Gramm (g) wiegt der Gegenstand?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'Der Zeiger steht auf ' + Math.floor(g / 1000) + ' kg plus ' + ((g % 1000) / 100) + ' kleine Teilstriche = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' Kilogramm (kg) entsprechen wie vielen Gramm (g)?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 Kilogramm = 1000 Gramm, also ' + kg + ' Kilogramm = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' Kilogramm ' + g + ' Gramm“ entsprechen wie vielen Gramm?',
        tot + ' Gramm', [(kg * 100 + g) + ' Gramm', (kg + g) + ' Gramm', (tot + 100) + ' Gramm'],
        kg + ' Kilogramm = ' + (kg * 1000) + ' Gramm, plus ' + g + ' Gramm = ' + tot + ' Gramm.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' Gramm entsprechen wie vielen Kilogramm und Gramm?',
        kg + ' Kilogramm ' + g + ' Gramm', [(kg * 10) + ' Kilogramm ' + g + ' Gramm', kg + ' Kilogramm ' + (g / 10) + ' Gramm', (kg + 1) + ' Kilogramm ' + g + ' Gramm'],
        tot + ' Gramm = ' + (kg * 1000) + ' Gramm + ' + g + ' Gramm = ' + kg + ' Kilogramm ' + g + ' Gramm.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['das Gewicht eines Drittklässlers (etwa 30 Einheiten)', 'Kilogramm (kg)', 'Gramm (g)', 'Millimeter (mm)', 'Milliliter (mL)'],
        ['das Gewicht einer Erdbeere (etwa 20 Einheiten)', 'Gramm (g)', 'Kilogramm (kg)', 'Liter (L)', 'Meter (m)'],
        ['eine Familienpackung Reis (5 Einheiten)', 'Kilogramm (kg)', 'Gramm (g)', 'Zentimeter (cm)', 'Milliliter (mL)'],
        ['Das Gewicht eines Bleistifts (ca. 8 Einheiten)', 'Gramm (g)', 'Kilogramm (kg)', 'Liter (L)', 'Kilometer (km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' “ – welche Gewichtseinheit passt am besten in die Klammer?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Für leichtere Gegenstände (Erdbeere, Bleistift, Keks) verwendet man Gramm (g); für schwerere Gegenstände (Körpergewicht, Reissack, Wassermelone) verwendet man Kilogramm (kg).', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' Kilogramm') : (Math.floor(g / 1000) + ' Kilogramm ' + (g % 1000) + ' Gramm');
      return H.mkQ(1, 'Sieh dir die 5-kg-Waage im Bild an (jeder kleine Teilstrich steht für 100 g). Wie schwer ist dieser Beutel Obst?',
        lbl, [(g / 100) + ' Kilogramm', (Math.floor(g / 1000) + 1) + ' Kilogramm', g + ' Kilogramm'],
        'Der Zeiger steht auf ' + lbl + ' (also ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, 'Jede Packung Mehl wiegt ' + packG + ' Gramm. Wie viele solcher Packungen Mehl wiegen zusammen genau 1 Kilogramm?',
        cnt + ' Packungen', [(cnt * 2) + ' Packungen', (cnt + 1) + ' Packungen', '10 Packungen'],
        '1 Kilogramm = 1 000 Gramm; 1 000 ÷ ' + packG + ' = ' + cnt + ' Packungen.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'Jeder Apfel wiegt ' + g + ' Gramm, ' + n + ' gleich schwere Äpfel wiegen zusammen wie viel Gramm?',
        tot + ' Gramm', [(tot + g) + ' Gramm', (g + n) + ' Gramm', (tot - g) + ' Gramm'],
        g + ' × ' + n + ' = ' + tot + ' Gramm.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'Eine Packung Zucker wiegt ' + a + ' Gramm, eine Packung Salz wiegt ' + b + ' Gramm. Wie viel Kilogramm und wie viel Gramm wiegen beide Packungen zusammen?',
        '1 Kilogramm ' + (tot - 1000) + ' Gramm', ['1 Kilogramm ' + tot + ' Gramm', '2 Kilogramm ' + (tot - 1000) + ' Gramm', (tot - 1000) + ' Gramm'],
        a + ' + ' + b + ' = ' + tot + ' Gramm = 1 Kilogramm ' + (tot - 1000) + ' Gramm.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, 'Von einer 1-Kilogramm-Packung rote Bohnen werden ' + sub + ' Gramm zum Kochen einer süßen Bohnensuppe verbraucht. Wie viel Gramm bleiben übrig?',
        rem + ' Gramm', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' Gramm', (rem - 100) + ' Gramm', (1000 + sub) + ' Gramm'],
        '1 000 − ' + sub + ' = ' + rem + ' Gramm.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, 'Vergleiche „1 Kilogramm Eisen“ und „1 000 Gramm Watte“: Was ist schwerer?',
        'Beide sind gleich schwer', ['1 Kilogramm Eisen ist schwerer', '1 000 Gramm Watte sind schwerer', 'Nicht vergleichbar'],
        '1 Kilogramm = 1 000 Gramm – egal ob Eisen oder Watte, das Gewicht ist genau gleich!', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, 'Wie viel Gramm sind ein „halbes Kilogramm“ Schweinefleisch?',
        '500 Gramm', ['50 Gramm', '5 Gramm', '250 Gramm'],
        '1 Kilogramm = 1 000 Gramm, ein halbes Kilogramm = 500 Gramm.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' Kilogramm ' + g + ' Gramm“ sind wie viel Gramm? (Achte auf die 0 an der Hunderterstelle!)',
        tot + ' Gramm', [(kg * 100 + g) + ' Gramm', (kg * 1000 + g * 10) + ' Gramm', (kg + g) + ' Gramm'],
        kg + ' Kilogramm = ' + (kg * 1000) + ' Gramm, plus ' + g + ' Gramm = ' + tot + ' Gramm (vergiss nicht die 0 an der Hunderterstelle, sonst wird es ' + (kg * 100 + g) + ' Gramm!).',
        { mode: 'fill', trap: 'Fehlende 0 an der Hunderterstelle beim Umrechnen von kg in g' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'Ein Korb Orangen wiegt zusammen mit dem Korb ' + tot + ' Gramm. Der leere Obstkorb wiegt ' + basket + ' Gramm. Wie viel Gramm wiegen die Orangen allein (Nettogewicht)?',
        net + ' Gramm', [(tot + basket) + ' Gramm', tot + ' Gramm', (net - basket) + ' Gramm'],
        'Nettogewicht = Gesamtgewicht mit Korb - Gewicht des leeren Korbs = ' + tot + ' − ' + basket + ' = ' + net + ' Gramm.',
        { mode: 'fill', trap: 'Nettogewicht beim Wiegen mit Behälter bestimmen' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, 'Eine ' + known + ' g schwere Wassermelone und eine Weintraube werden zusammen auf die abgebildete Waage gelegt (jeder kleine Teilstrich = 100 g). Die Waage zeigt das Gesamtgewicht an. Wie viel Gramm wiegt die Weintraube?',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'Abgelesenes Gesamtgewicht auf der Waage = ' + totG + ' g; Gewicht der Weintraube = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'Waage ablesen und bekanntes Gewicht abziehen' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, 'Ordne „2 Kilogramm 40 Gramm, 2 400 Gramm, 3 Kilogramm, 980 Gramm“ von [leicht nach schwer] (nur komplett richtig gibt Punkte):',
        '980 Gramm < 2 Kilogramm 40 Gramm < 2 400 Gramm < 3 Kilogramm',
        ['980 Gramm < 2 400 Gramm < 2 Kilogramm 40 Gramm < 3 Kilogramm', '3 Kilogramm < 2 Kilogramm 40 Gramm < 980 Gramm < 2 400 Gramm', '2 Kilogramm 40 Gramm < 980 Gramm < 2 400 Gramm < 3 Kilogramm'],
        'Alles in Gramm umrechnen und vergleichen: 980 g < 2 040 g < 2 400 g < 3 000 g.',
        { mode: 'mc', trap: '2 kg 40 g (2040 g) ist kleiner als 2400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'Eine Stofftragetasche hält höchstens ' + limitKg + ' Kilogramm aus. Es werden ' + n + ' Packungen Kekse zu je ' + boxG + ' Gramm hineingelegt. Ist die Tasche überladen? Um wie viel Gramm ist sie überladen oder wie viel Gramm passen noch hinein?',
        'Ja, überladen um ' + (totG - limitKg * 1000) + ' Gramm',
        ['Nicht überladen, es passen noch 250 Gramm hinein', 'Genau gleich 2 Kilogramm', 'Ja, überladen um 450 Gramm'],
        '5 × 450 = 2 250 Gramm > 2 000 Gramm (2 Kilogramm), überladen um 2 250 - 2 000 = 250 Gramm!',
        { mode: 'mc', trap: 'Für den Gewichtsvergleich einheitlich in Gramm umrechnen' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, 'Paket A wiegt 1 Kilogramm 250 Gramm und ist damit um ' + diff + ' Gramm „leichter“ als Paket B. Wie viel Gramm wiegt Paket B?',
        b + ' Gramm', [(a - diff) + ' Gramm', (b + 100) + ' Gramm', (a + 1000) + ' Gramm'],
        'A ist leichter, also ist B schwerer; addiere: 1 250 + ' + diff + ' = ' + b + ' Gramm (bei „leichter“ nicht versehentlich subtrahieren!).',
        { mode: 'fill', trap: 'Umkehrvergleich: bei „leichter“ addieren' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(Sachaufgabe mit Rechenausdruck) Eine Geschenkbox Äpfel enthält ' + n + ' gleich große Äpfel und wiegt zusammen mit der Box ' + tot + ' Gramm. Die leere Geschenkbox wiegt ' + box + ' Gramm. Wie viel Gramm wiegt ein Apfel im Durchschnitt? (Rechenausdruck mit Klammern angeben)',
        each + ' Gramm', [Math.round(tot / n) + ' Gramm', (tot - box) + ' Gramm', (each + 20) + ' Gramm'],
        'Rechnung: (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' Gramm (nicht direkt teilen, ohne vorher das Leergewicht der Box abzuziehen!).',
        { mode: 'word', trap: 'Erst die leere Box abziehen, dann gleichmäßig teilen (Klammern setzen)' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(Knobelaufgabe) Eine Balkenwaage zeigt, dass 1 Wassermelone genau so viel wiegt wie 4 gleiche Äpfel. Wenn jeder Apfel ' + apple + ' Gramm wiegt, wie viel Gramm wiegen dann 1 Wassermelone und 2 Äpfel zusammen?',
        tot + ' Gramm', [melon + ' Gramm', (apple * 5) + ' Gramm', (apple * 8) + ' Gramm'],
        '1 Wassermelone + 2 Äpfel = Gewicht von 4 + 2 = 6 Äpfeln: ' + apple + ' × 6 = ' + tot + ' Gramm!',
        { mode: 'word', trap: 'Ersetzen durch gleiche Gewichte zur Berechnung des Gesamtgewichts' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, 'Schreibe „ ' + d + ' Dollar ' + c + ' × 10 Cent“ in der in Hongkonger Geschäften üblichen Preisangabe (zwei Nachkommastellen):',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 × 10 Cent = 10 Cent = $0.10, also wird ' + d + ' Dollar ' + c + ' × 10 Cent geschrieben als ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, 'Auf dem Preisschild der Schreibwaren steht „$' + d + '.' + c + ' 0“. Wie viel Dollar und wie viele 10-Cent-Einheiten sind das?',
        d + ' Dollar ' + c + ' Jiao', [d + ' Dollar ' + (c * 10) + ' Jiao', c + ' Dollar ' + d + ' Jiao', d + ' Dollar ' + c + ' Cent'],
        'Die erste Nachkommastelle steht für „10 Cent“ (Jiao), also sind es ' + d + ' Dollar ' + c + ' × 10 Cent.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Ein Kugelschreiber kostet ' + d1 + ' Dollar ' + c1 + ' × 10 Cent, ein Heft kostet ' + d2 + ' Dollar ' + c2 + ' × 10 Cent. Wie viel Dollar muss man insgesamt bezahlen?',
        tot.toFixed(1) + ' Euro', [H.rd(tot + 1, 1).toFixed(1) + ' Euro', H.rd(tot - 1, 1).toFixed(1) + ' Euro', H.rd(tot + 0.2, 1).toFixed(1) + ' Euro'],
        'Dollar zu Dollar und 10-Cent zu 10-Cent addieren: ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' €.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Rechnung: $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' × 10 Cent + ' + c2 + ' Jiao = ' + (c1 + c2) + ' × 10 Cent (1 Dollar Übertrag, Rest ' + (c1 + c2 - 10) + ' × 10 Cent), insgesamt $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, 'Rechnung: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' × 10 Cent reichen nicht zum Subtrahieren von ' + c2 + ' × 10 Cent; 1 Dollar als 10 × 10 Cent entbündeln: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, 'Wie viele „50-Cent-Münzen ($0.50)“ ergeben zusammen genau ' + dollars + ' Dollar?',
        (dollars * 2) + ' Stück', [dollars + ' Stück', (dollars * 5) + ' Stück', (dollars * 10) + ' Stück'],
        '2 Stück zu 50 Cent = 1 Dollar, also braucht man für ' + dollars + ' Dollar ' + dollars + ' × 2 = ' + (dollars * 2) + ' 50-Cent-Münzen.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, 'Ein ' + note + ' -Dollar-Schein (HKD) lässt sich genau umtauschen in wie viele ' + small + ' -Dollar-Scheine tauschen?',
        cnt + ' Aufkleber', [(cnt * 2) + ' Aufkleber', (cnt + 1) + ' Aufkleber', (cnt - 1) + ' Aufkleber'],
        note + ' ÷ ' + small + ' = ' + cnt + ' Stück.', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'Im Portemonnaie sind ' + n5 + ' 5-Dollar-Münzen, ' + n2 + ' 2-Dollar-Münzen und ' + n50c + ' 50-Cent-Münzen. Wie viel Dollar sind das insgesamt?',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, 'Für ein Geschichtenbuch zum Preis von $' + price.toFixed(2) + ' bezahlt man mit einem 50-Dollar-Schein. Wie viel Dollar Wechselgeld bekommt man zurück?',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, 'Die gleiche Trinkflasche kostet in Geschäft A $' + p1.toFixed(2) + ' und in Geschäft B $' + p2.toFixed(2) + '. Wie viel Dollar ist Geschäft B günstiger als Geschäft A?',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, 'Welche der folgenden Münzwerte gibt es bei den aktuell in Hongkong umlaufenden gesetzlichen Münzen [NICHT]?',
        '3 Dollar', ['2 Dollar', '5-Jiao', '10 €'],
        'In Hongkong umlaufende Münzen sind 10 Cent, 20 Cent, 50 Cent, 1 Dollar, 2 Dollar, 5 Dollar und 10 Dollar; eine 3-Dollar-Münze gibt es nicht.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'Mia kaufte ein Eier-Törtchen für $' + a.toFixed(2) + ', Saft für $' + b.toFixed(2) + ' und Brot für $' + c.toFixed(2) + '. Wie viel Dollar muss sie insgesamt bezahlen?',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, 'Für einen Schulranzen zum Preis von $' + price.toFixed(2) + ' bezahlt man mit einem 100-Dollar-Schein. Wie viel Dollar Wechselgeld bekommt man zurück? (Achte auf das Entbündeln von Dollar in Cent!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        'Schreibe $100 als $100.00 und entbündle 1 Dollar: $100.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (nicht versehentlich $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Vergessenes Entbündeln von 1 Dollar beim Subtrahieren von Kommazahlen von ganzen Dollarbeträgen' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, 'Ein Bilderbuch kostet ' + a + ' Dollar, eine Packung Buntstifte kostet $' + b.toFixed(2) + '. Wie viel Dollar kosten beide zusammen?',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' Dollar sind $' + a + '.00; Komma unter Komma stellen und addieren: $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: 'Komma bei ganzen Beträgen und Beträgen mit Nachkommastellen nicht ausgerichtet' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'Eine Spielzeugfigur kostet $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' hat jetzt nur $' + have.toFixed(2) + '. Wie viel Dollar fehlen ihm noch?',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        'Es fehlen = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'Fehlbetrag durch Entbündeln berechnen' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, 'Preisliste am Kiosk: Sandwich $12.80, heiße Schokolade $9.50, Salat $25.00. Lukas kauft nur ein Sandwich und eine Tasse heiße Schokolade. Wie viel Dollar muss er insgesamt bezahlen?',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'Der Preis für den Salat ist eine überflüssige Angabe; Gesamtpreis = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'Ablenkung durch überflüssige Angaben in der Preisliste' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, 'Schreibe „ ' + d + ' Dollar ' + c + ' × 10 Cent“ als Preis schreiben sollte, schrieb Leon „$' + d + '.0' + c + ' “. Ist das richtig? Wie muss es richtig geschrieben werden?',
        'Falsch, richtig ist $' + d + '.' + c + '0',
        ['Richtig, es ist $' + d + '.0' + c, 'Falsch, richtig ist $' + d + '.00' + c, 'Falsch, richtig ist $0. ' + d + c],
        c + ' Jiao = ' + (c * 10) + ' Cent; es gehört auf die Zehntelstelle als $' + d + '.' + c + '0($' + d + '.0' + c + ' ist ' + c + ' Cent!).',
        { mode: 'mc', trap: 'Verwechslung von Zehntel- und Hundertstelstelle ($X.0Y vs. $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, 'Die Schreibwaren kosten zusammen $' + price.toFixed(2) + '. Hannah bezahlt mit [zwei 20-Dollar-Scheinen]. Wie viel Dollar Wechselgeld bekommt sie zurück?',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'Mit zwei 20-Dollar-Scheinen zahlt sie insgesamt $40.00; Wechselgeld = $40.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: 'Gesamtzahlbetrag aus mehreren Geldscheinen berechnen' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Sachaufgabe mit Rechenausdruck) Supermarkt-Angebot: „Ab $50 Einkaufswert sofort $5 Rabatt.“ Mama kauft Obst für $28.50 und frische Milch für $26.80 und bezahlt mit einem 100-Dollar-Schein. Wie viel Dollar Wechselgeld bekommt sie zurück? (Rechenausdruck mit Klammern angeben)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        'Rechenausdruck: 100 - (28.50 + 26.80 - 5) = 100 - 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Mindesteinkaufswert-Rabatt und Wechselgeld mit Kommazahlen von 100 Dollar' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Sachaufgabe mit Rechenausdruck) Eine Schachtel Pralinen kostet $' + p.toFixed(2) + ', Papa kauft 2 Packungen und bezahlt mit einem 50-Dollar-Schein. Wie viel Wechselgeld bekommt er zurück?',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 Packungen kosten zusammen $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + '; Wechselgeld: $50.00 - $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Gesamtpreis zweier gleich teurer Artikel und anschließendes Wechselgeld' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, 'Sieh dir die beiden Geraden A und B in der Abbildung an. In welcher Beziehung stehen sie zueinander?',
        'Sie sind parallel zueinander (ein Paar paralleler Geraden)', ['Sie stehen senkrecht zueinander', 'Sie schneiden sich in einem spitzen Winkel', 'Gekrümmte Linien'],
        'Die Geraden A und B schneiden sich niemals, egal wie weit man sie zu beiden Seiten verlängert, und ihr senkrechter Abstand ist überall gleich. Sie sind also ein Paar paralleler Geraden.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, 'In der Abbildung schneiden sich zwei Geraden in einem rechten Winkel (90°). Wie nennt man diese beiden Geraden?',
        'Senkrechte Geraden (zueinander senkrecht)', ['Parallele Geraden (parallel zueinander)', 'gekrümmte Linie', 'Bogenlinie'],
        'Zwei Geraden, die sich im rechten Winkel schneiden, heißen „senkrechte Geraden“; nur solche, die sich nie schneiden, heißen „parallele Geraden“.',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, 'Welche der folgenden Aussagen beschreibt ein „Paar paralleler Geraden“ in derselben Ebene am genauesten?',
        'Zwei Geraden, die sich niemals schneiden und deren senkrechter Abstand überall gleich ist',
        ['Zwei Strecken sind schon dann parallel, wenn sie sich gerade nicht berühren', 'Zwei Strecken, die genau gleich lang sein müssen', 'Zwei Geraden, die waagerecht liegen müssen'],
        'Entscheidend für parallele Geraden ist, dass sie „bei unbegrenzter Verlängerung sich nie schneiden“ und „ihr senkrechter Abstand überall gleich ist“ – unabhängig von der Länge oder einer waagerechten Lage.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['Die beiden Schienen eines geraden Bahngleises', 'Die obere und untere gerade Kante eines Lineals', 'Die weißen Streifen auf einem Zebrastreifen', 'Der obere und untere Rand einer rechteckigen Tafel']);
      return H.mkQ(1, 'Welches Alltagsbeispiel stellt am besten „parallele Geraden“ dar?',
        good, ['Die beiden geöffneten Klingen einer Schere', 'Stunden- und Minutenzeiger einer Uhr um genau 3 Uhr', 'Die beiden Striche des Buchstabens „V“'],
        good + ' haben überall den gleichen Abstand und schneiden sich nicht – sie sind ein Beispiel für parallele Geraden.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, 'Wie viele Paare gegenüberliegender paralleler Seiten hat ein Rechteck insgesamt?',
        '2 Paare', ['1 Paar', '4 Paare', '0 Paare'],
        'Ein Rechteck hat 1 Paar „oben und unten“ sowie 1 Paar „links und rechts“, also insgesamt 2 Paare paralleler Gegenseiten.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, 'Sieh dir das Trapez in der Abbildung an. Wie viele Paare paralleler Seiten hat es und welche beiden Seiten sind es?',
        'Nur 1 Paar (obere Seite A und untere Seite C)', ['2 Paare (A und C sowie B und D)', '4 Paare', 'Keine parallelen Seiten'],
        'Ein Trapez hat nur ein Paar paralleler Gegenseiten (A // C); verlängert man die beiden Schenkel B und D nach oben, schneiden sie sich schließlich.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, 'Wie viele Paare paralleler Seiten kann ein Dreieck höchstens haben?',
        '0 Paare (keine parallelen Seiten)', ['1 Paar', '2 Paare', '3 Paare'],
        'In einem Dreieck schneiden sich je zwei Seiten an einer Ecke, daher kann es niemals parallele Seiten haben!', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, 'Wie viele Paare gegenüberliegender paralleler Seiten hat ein „regelmäßiges Sechseck“ insgesamt?',
        '3 Paare', ['2 Paare', '6 Paare', '1 Paar'],
        'Bei einem regelmäßigen Sechseck liegen die 6 Seiten paarweise parallel gegenüber, also insgesamt 6 ÷ 2 = 3 Paare paralleler Seiten.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Die Geraden A und B sind parallel zueinander. Wenn man am linken Ende einen senkrechten Abstand von ' + d + ' cm zwischen beiden Geraden misst, wie groß ist dann der senkrechte Abstand in cm, wenn man 20 cm nach rechts geht?',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        'Parallele Geraden haben überall den gleichen Abstand; egal wie weit man nach rechts geht, der senkrechte Abstand bleibt ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, 'Welche Kombination von Zeichengeräten verwendet man normalerweise durch Verschieben, um eine Parallele zu einer gegebenen Gerade genau zu zeichnen?',
        'Ein Lineal und ein Geodreieck', ['Nur ein Zirkel', 'Nur ein Radiergummi', 'Nur ein Winkelmesser'],
        'Wenn man das Geodreieck mit einer rechtwinkligen Kante fest an das Lineal legt und verschiebt, kann man genau eine parallele Gerade zeichnen.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'Welcher der folgenden großen Druckbuchstaben enthält ein Paar „paralleler Linien“?',
        good, ['L', 'T', 'V'],
        'Der Buchstabe ' + good + ' enthält zueinander parallele Striche; L und T haben nur senkrechte Linien, und bei V schneiden sich die beiden Striche.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, 'Zwei Geraden verlaufen schräg um 45° nach rechts oben und haben überall den gleichen Abstand zueinander. Sind sie parallel?',
        'Ja, parallele Geraden können waagerecht, senkrecht oder in jeder schrägen Richtung verlaufen',
        ['Nein, parallele Geraden müssen waagerecht sein', 'Nein, schräge Linien können niemals parallel sein', 'Nur senkrechte Linien gelten als parallel'],
        'Solange sie sich in derselben Ebene niemals schneiden, können Geraden in jeder Richtung (waagerecht, senkrecht oder schräg) parallel sein!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, 'Sieh dir die beiden grünen Strecken in der Abbildung an. Sie schneiden sich im Moment nicht. Sind sie parallel? Warum?',
        'Nein, weil der Abstand zwischen ihnen immer kleiner wird und sie sich bei Verlängerung nach rechts sicher schneiden',
        ['Ja, weil sich die beiden Linien im Bild nicht berühren', 'Ja, weil beides gerade Linien sind', 'Kann man nicht bestimmen'],
        'Um zu prüfen, ob Linien parallel sind, muss man schauen, ob sie sich bei „unbegrenzter Verlängerung“ schneiden! In der Abbildung ist der Abstand links breiter und rechts schmaler – verlängert man sie, schneiden sie sich, also sind sie nicht parallel!',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: 'Kurze Strecken, die sich noch nicht schneiden, fälschlich für parallel halten' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, 'Strecke A ist 3 cm lang, Strecke B ist 10 cm lang. Beide Strecken liegen waagerecht und haben überall einen Abstand von 4 cm. Sind sie parallel zueinander?',
        'Sie sind parallel zueinander (Parallelität hängt nicht von der Länge der Strecken ab)', ['Nicht parallel, weil sie unterschiedlich lang sind', 'Nicht parallel, weil eine zu kurz ist', 'Sie gelten nur als senkrecht'],
        'Für Parallelität zählt nur, ob die Richtung gleich ist und sie sich bei Verlängerung nie schneiden – mit der eigenen Länge der beiden Strecken hat das überhaupt nichts zu tun!',
        { mode: 'mc', trap: 'Irrtümlich annehmen, dass parallele Strecken gleich lang sein müssen' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, 'In derselben Ebene steht die Gerade A senkrecht auf der Geraden C, und die Gerade B steht ebenfalls senkrecht auf der Geraden C (A und B sind verschiedene Geraden). In welcher Beziehung stehen A und B zueinander?',
        'Parallel zueinander', ['Sie stehen senkrecht zueinander', 'Sie schneiden sich in einem spitzen Winkel', 'Sie stehen in keiner Beziehung zueinander'],
        'Zwei Geraden in derselben Ebene, die beide senkrecht auf derselben dritten Geraden stehen, sind immer „parallel zueinander“ (wie die beiden Holme einer Leiter, die beide senkrecht zu einer Sprosse stehen).',
        { mode: 'mc', trap: 'Zwei Geraden senkrecht zu einer dritten Geraden sind immer parallel zueinander' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, 'Der senkrechte Abstand zwischen zwei parallelen Geraden beträgt ' + d + ' cm. Zeichnet man zwischen den beiden parallelen Geraden eine „schräge Verbindungsstrecke“, wie lang muss diese schräge Strecke sein?',
        'Größer als ' + d + ' cm', ['Gleich ' + d + ' cm', 'Kleiner als ' + d + ' cm', 'Immer genau ' + (d * 2) + ' cm'],
        'Zwischen zwei parallelen Geraden ist „die senkrechte Strecke am kürzesten“; jede schräge Verbindungsstrecke ist sicher länger als der senkrechte Abstand von ' + d + ' cm!',
        { mode: 'mc', trap: 'Zwischen parallelen Geraden ist die senkrechte Strecke am kürzesten' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'Im Großbuchstaben „E“ sind die obere, mittlere und untere waagerechte Strecke alle parallel zueinander. Wie viele Paare paralleler Linien lassen sich daraus insgesamt bilden?',
        '3 Paare (oben mit Mitte, Mitte mit unten, oben mit unten)', ['1 Paar', '2 Paare', '6 Paare'],
        '3 zueinander parallele Linien lassen sich paarweise kombinieren: die 1. mit der 2., die 2. mit der 3. und die 1. mit der 3. – das ergibt zusammen 3 Paare!',
        { mode: 'mc', trap: '3 parallele Linien ergeben 3 Paare statt 2 Paare' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, 'Zwischen zwei waagerechten parallelen Geraden werden 3 senkrechte Verbindungsstrecken gezeichnet. Wie verhalten sich Länge und Lage dieser 3 senkrechten Strecken zueinander?',
        'Sie sind genau gleich lang und parallel zueinander',
        ['Sie sind unterschiedlich lang, aber parallel zueinander', 'Sie sind gleich lang, schneiden sich aber', 'Nur die mittlere Strecke ist am längsten'],
        'Parallele Geraden haben überall den gleichen Abstand, und Strecken, die senkrecht auf derselben Grundlinie stehen, sind zueinander parallel. Daher sind alle 3 senkrechten Strecken gleich lang und parallel zueinander!',
        { mode: 'mc', trap: 'Alle senkrechten Strecken zwischen parallelen Geraden sind gleich lang und parallel' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(Knobelaufgabe) Legt man in derselben Ebene „zwei Paare paralleler Geraden aus unterschiedlichen Richtungen“ gekreuzt übereinander, welche Vierecksform entsteht in der Mitte immer?',
        'Parallelogramm', ['Trapez', 'Quadrat', 'Dreieck'],
        'Das eingeschlossene Viereck hat genau „zwei Paare paralleler Gegenseiten“ und ist daher immer ein Parallelogramm (stehen die beiden Paare senkrecht aufeinander, ist es ein Rechteck oder Quadrat, was ebenfalls zu den Parallelogrammen gehört)!',
        { mode: 'mc', trap: 'Sich schneidende zwei Paare paralleler Geraden bilden immer ein Parallelogramm' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(Knobelaufgabe) Wie viele Paare paralleler Seiten hat ein regelmäßiges Fünfeck insgesamt? (Vorsicht bei regelmäßigen Vielecken mit ungerader Seitenzahl!)',
        '0 Paare (keine parallelen Seiten)', ['1 Paar', '2 Paare', '5 Paare'],
        'Nur regelmäßige Vielecke mit „gerader“ Seitenzahl (Quadrat, regelmäßiges Sechseck, regelmäßiges Achteck …) haben parallele Gegenseiten; beim regelmäßigen Fünfeck sind keine zwei Seiten parallel!',
        { mode: 'mc', trap: 'Regelmäßige Vielecke mit ungerader Seitenzahl haben keine parallelen Gegenseiten' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, 'Welche der folgenden Eigenschaften hat ein „Parallelogramm“ immer?',
        'Es hat zwei Paare paralleler Gegenseiten, und gegenüberliegende Seiten sind gleich lang',
        ['Es hat nur ein Paar paralleler Gegenseiten', 'Alle vier Seiten müssen gleich lang sein', 'Alle vier Winkel müssen rechte Winkel sein'],
        'Ein Parallelogramm hat zwei Paare paralleler und gleich langer Gegenseiten sowie gleich große Gegenwinkel; es muss aber weder rechte Winkel noch vier gleich lange Seiten haben.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, 'Wie heißt ein Viereck, das „nur ein Paar paralleler Gegenseiten“ hat?',
        'Trapez', ['Parallelogramm', 'Rechteck', 'Quadrat'],
        'Ein Viereck mit nur einem Paar paralleler Gegenseiten ist ein Trapez.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'Bei einem Parallelogramm sind zwei benachbarte Seiten ' + a + ' cm und ' + b + ' cm lang. Wie lang sind jeweils die beiden anderen Seiten in cm?',
        a + ' cm und ' + b + ' cm', [a + ' cm und ' + a + ' cm', b + ' cm und ' + b + ' cm', (a + b) + ' cm und ' + b + ' cm'],
        'Beim Parallelogramm sind gegenüberliegende Seiten gleich lang, daher bleiben die beiden gegenüberliegenden Seiten ' + a + ' cm und ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'Die beiden benachbarten Seiten eines Parallelogramms sind ' + a + ' Zentimeter und ' + b + ' Zentimeter lang. Wie groß ist die Gesamtlänge der vier Seiten (der Umfang) in Zentimetern?',
        p + ' Zentimeter', [(a + b) + ' Zentimeter', (a * b) + ' Zentimeter', (2 * a + b) + ' Zentimeter'],
        'Gegenüberliegende Seiten sind gleich lang, Gesamtlänge = (' + a + ' + ' + b + ') × 2 = ' + p + ' Zentimeter.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, 'Wie viele rechte Winkel hat ein „rechtwinkliges Trapez“ insgesamt?',
        '2 Münzen', ['1 Münze', '3', '4 Zahlen'],
        'Bei einem Trapez sind die obere und untere Grundseite parallel. Steht ein Schenkel senkrecht auf einer Grundseite, bildet er sowohl mit der oberen als auch mit der unteren Grundseite je einen rechten Winkel – insgesamt also 2 rechte Winkel!', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, 'Welche besondere Eigenschaft hat ein „gleichschenkliges Trapez“ neben dem einen Paar paralleler Gegenseiten noch?',
        'Die beiden nicht parallelen Schenkel sind gleich lang', ['Obere und untere Grundseite sind gleich lang', 'Alle vier Seiten sind gleich lang', 'Alle vier Winkel sind rechte Winkel'],
        'Bei einem gleichschenkligen Trapez sind die beiden schrägen Schenkel gleich lang (aber obere und untere Grundseite dürfen nicht gleich lang sein, sonst wird es ein Parallelogramm!).', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, 'Welche der folgenden Vierecksarten gehört nach der Einteilung der Hongkonger Grundschulmathematik zu den Parallelogrammen?',
        'Sowohl das Rechteck als auch das Quadrat gehören zu den Parallelogrammen',
        ['Nur schräge Vierecke zählen als Parallelogramme, Rechtecke nicht', 'Das Trapez gehört zu den Parallelogrammen', 'Nur das Quadrat zählt dazu, das Rechteck nicht'],
        'Sowohl Rechteck als auch Quadrat haben zwei Paare paralleler Gegenseiten und erfüllen damit genau die Definition eines Parallelogramms!', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'Leon möchte mit 4 Trinkhalmen ein Parallelogramm legen. Mit welchem Satz von Halmlängen lässt sich ein Parallelogramm legen?',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        'Bei einem Parallelogramm müssen gegenüberliegende Seiten gleich lang sein; die 4 Trinkhalme müssen also zwei Paare gleicher Länge bilden (6, 6, 9, 9).', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, 'Welche Seitenlängen eignen sich am besten, um ein „gleichschenkliges Trapez“ zu legen?',
        'Obere Grundseite 5 cm, untere Grundseite 9 cm, beide Schenkel je 6 cm',
        ['Obere Grundseite 7 cm, untere Grundseite 7 cm, beide Schenkel je 6 cm', 'Alle vier Seiten sind 6 cm lang', 'Obere Grundseite 5 cm, untere Grundseite 9 cm, die beiden Schenkel 4 cm und 7 cm'],
        'Ein gleichschenkliges Trapez muss „zwei gleich lange Schenkel“ und „unterschiedlich lange Grundseiten“ haben (wären obere und untere Grundseite beide 7 cm lang, entstünde ein Parallelogramm!).', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, 'Wie nennt man bei einem Trapez das Paar gegenüberliegender Seiten, die zueinander parallel sind?',
        'Obere und untere Grundseite', ['Die beiden Schenkel', 'Diagonalen', 'Höhe und Schrägseite'],
        'Die zueinander parallelen Seiten eines Trapezes heißen „obere Grundseite“ und „untere Grundseite“ (auch wenn das Trapez quer liegt, bleiben die parallelen Seiten die Grundseiten!).', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, 'Scherengitter und zusammenklappbare Kleiderbügel sind oft als „Parallelogramm“-Gitter gebaut. Welche Eigenschaft des Parallelogramms wird dabei genutzt?',
        'Leicht beweglich und verformbar (nicht formstabil)', ['Absolut unverformbar (formstabil)', 'Es hat nur ein Paar paralleler Seiten', 'Alle vier Winkel sind fest rechtwinklig'],
        'Ein Dreieck ist formstabil und verformt sich nicht leicht; ein Parallelogramm lässt sich leicht bewegen und zusammenschieben und eignet sich daher für Scherengitter.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, 'Wie viele Seiten und wie viele Winkel haben sowohl ein Parallelogramm als auch ein Trapez?',
        '4 Seiten, 4 Winkel', ['3 Seiten, 3 Winkel', '4 Seiten, 2 Winkel', '5 Seiten, 5 Winkel'],
        'Beide gehören zu den Vierecken und haben jeweils 4 gerade Seiten und 4 Winkel.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'Auf einem Geobrett wurde ein Rechteck gespannt (obere Grundseite 5 Felder, untere Grundseite 5 Felder). Wenn man nur das Gummiband an der oberen rechten Ecke um 2 Felder nach rechts zieht (obere Grundseite 7 Felder, untere Grundseite 5 Felder), welches Viereck entsteht?',
        'Rechtwinkliges Trapez', ['Parallelogramm', 'Quadrat', 'Raute'],
        'Die obere und untere Grundseite sind noch parallel, aber nicht mehr gleich lang (7 ≠ 5), und links bleiben zwei rechte Winkel erhalten – es entsteht also ein „rechtwinkliges Trapez“!',
        { mode: 'mc', trap: 'Durch Ziehen eines einzelnen Eckpunkts auf dem Geobrett wird ein Parallelogramm zum Trapez' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, 'Wie viele rechte Winkel kann ein Trapez „höchstens“ haben?',
        '2 Münzen', ['1 Münze', '3', '4 Zahlen'],
        'Hätte ein Viereck 3 rechte Winkel, wäre der 4. Winkel automatisch auch ein rechter Winkel und es entstünde ein Rechteck (zwei Paar paralleler Seiten, also kein Trapez mehr!). Ein Trapez hat daher höchstens 2 rechte Winkel!',
        { mode: 'mc', trap: 'Ein Trapez kann keine 3 oder 4 rechten Winkel haben' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, 'Wie viele gleich lange Seiten kann ein Trapez „höchstens“ haben?',
        '3 Seiten', ['2', '4', '0 Seiten'],
        'Sind alle 4 Seiten gleich lang, ist es eine Raute oder ein Quadrat (zwei Paar paralleler Seiten, kein Trapez); bei einem gleichschenkligen Trapez mit „oberer Grundseite = linker Schenkel = rechter Schenkel“ können aber 3 Seiten gleich lang sein!',
        { mode: 'mc', trap: 'Ein Trapez hat höchstens 3 gleich lange Seiten (bei 4 wird es eine Raute)' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, 'Man dreht ein Trapez um 90° auf die Seite, sodass die zueinander parallelen Seiten nun links und rechts liegen. Ist es immer noch ein Trapez?',
        'Ja, die Form einer Figur ändert sich durch Drehen nicht', ['Nein, die parallelen Seiten eines Trapezes müssen oben und unten liegen', 'Es wird zu einem Parallelogramm', 'Es wird zu einem Rechteck'],
        'Solange es „nur ein Paar paralleler Seiten“ hat, bleibt es ein Trapez, egal in welchem Winkel es gedreht wird!',
        { mode: 'mc', trap: 'Die Form einer Figur bleibt beim Drehen unverändert' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, 'Wenn man einen rechteckigen Rahmen schräg zu einem allgemeinen Parallelogramm drückt, wie verändern sich die Längen der vier Seiten und die vier Winkel?',
        'Die Längen der vier Seiten bleiben gleich; aus vier rechten Winkeln werden zwei spitze und zwei stumpfe Winkel',
        ['Die vier Seiten werden kürzer; alle vier Winkel bleiben rechte Winkel', 'Gegenüberliegende Seiten sind nicht mehr gleich lang; es entsteht ein Trapez', 'Die vier Seiten werden länger; es entstehen zwei rechte Winkel'],
        'Die Seitenlängen des Rahmens bleiben gleich, sodass gegenüberliegende Seiten weiterhin gleich lang und parallel sind; aus den 4 Winkeln von 90° werden jedoch 2 spitze und 2 stumpfe Winkel.',
        { mode: 'mc', trap: 'Beim Schrägdrücken eines Rahmens bleiben die Seitenlängen gleich, während sich die Winkel ändern' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, 'Wie viele der Figuren „Quadrat, Rechteck, allgemeines Parallelogramm, rechtwinkliges Trapez, gleichschenkliges Trapez“ besitzen „zwei Paar paralleler Seiten“? (Nur bei komplett richtiger Antwort gibt es Punkte)',
        '3 Arten (Quadrat, Rechteck, allgemeines Parallelogramm)', ['1 Art (nur das allgemeine Parallelogramm)', '2 Arten (Rechteck und Quadrat)', 'Alle 5 Arten'],
        'Beide Trapezarten haben nur ein Paar paralleler Seiten; Quadrat, Rechteck und allgemeines Parallelogramm sind zusammen 3 Figuren mit zwei Paar paralleler Seiten.',
        { mode: 'mc', trap: 'Bei der Einteilung der Vierecksfamilie werden Quadrat und Rechteck leicht vergessen' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(Textaufgabe) Ein gleichschenkliges Trapez hat eine obere Grundseite von ' + top + ' cm, eine untere Grundseite von ' + bot + ' cm und einen Schenkel von ' + leg + ' cm. Ein 30 cm langes Band wird einmal außen um dieses gleichschenklige Trapez gelegt. Reicht das Band? Wie viele cm bleiben übrig oder fehlen?',
        'Es reicht, übrig bleiben ' + (30 - p) + ' cm', ['Nicht genug, es fehlen ' + (30 - p) + ' cm', 'Es reicht, übrig bleiben ' + (30 - top - bot - leg) + ' cm', 'Es reicht genau'],
        'Bei einem gleichschenkligen Trapez sind beide Schenkel ' + leg + ' cm lang, Umfang = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm, Rest: 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: 'Für den Umfang eines gleichschenkligen Trapezes müssen beide Schenkel addiert werden' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(Knobelaufgabe) Aus einem Trapez mit oberer Grundseite ' + top + ' cm, unterer Grundseite ' + bot + ' cm und linkem Schenkel ' + leg + ' cm wird parallel zum linken Schenkel ein Schnitt gemacht, sodass ein Parallelogramm und ein Dreieck entstehen. Wie lang ist die Grundseite dieses Dreiecks in cm?',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        'Die obere und untere Seite des entstandenen Parallelogramms sind jeweils ' + top + ' cm lang, also ist der verbleibende Teil der ursprünglichen unteren Grundseite (die Grundseite des Dreiecks) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: 'Zusammenhang zwischen den Grundseiten von Parallelogramm und Dreieck bei der Zerlegung eines Trapezes' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, 'Schau dir die drei Seitenlängen des Dreiecks in der Abbildung an. Was für ein Dreieck ist das?',
        'Gleichseitiges Dreieck', ['Ungleichseitiges Dreieck', 'Rechtwinkliges Dreieck', 'Stumpfwinkliges Dreieck'],
        'Alle drei Seiten sind ' + s + ' cm lang (alle drei Seiten gleich lang), also ist es ein gleichseitiges Dreieck.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, 'Schau dir die Seitenlängen des Dreiecks in der Abbildung an. Was für ein Dreieck ist das?',
        'Gleichschenkliges Dreieck', ['Gleichseitiges Dreieck', 'Ungleichseitiges Dreieck', 'Rechtwinkliges Dreieck'],
        'Zwei Seiten sind gleich lang (jeweils ' + leg + ' cm) und die dritte ist unterschiedlich lang, also ist es ein gleichschenkliges Dreieck.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, 'Schau dir die Abbildung an: Dieses Dreieck hat einen rechten Winkel und drei unterschiedlich lange Seiten (6 cm, 8 cm, 10 cm). Wie nennt man so ein Dreieck?',
        'Rechtwinkliges Dreieck', ['Gleichseitiges Dreieck', 'Gleichschenkliges Dreieck', 'Gleichschenklig-rechtwinkliges Dreieck'],
        'Es hat einen rechten Winkel und drei ungleiche Seiten, gehört also zu den rechtwinkligen Dreiecken (nicht gleichschenklig).',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, 'Schau dir die Abbildung an: Dieses Dreieck hat einen rechten Winkel, und die beiden Seiten am rechten Winkel sind jeweils ' + s + ' cm lang. Welche zwei Dreiecksarten treffen gleichzeitig zu?',
        'Gleichschenklig-rechtwinkliges Dreieck (sowohl gleichschenklig als auch rechtwinklig)',
        ['Gleichseitig-rechtwinkliges Dreieck', 'Ungleichseitig-rechtwinkliges Dreieck', 'Nur ein gleichschenkliges Dreieck, kein rechtwinkliges Dreieck'],
        'Wenn zwei Seiten gleich lang sind und ein rechter Winkel vorliegt, heißt es „gleichschenklig-rechtwinkliges Dreieck“.',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, 'Eine Seite eines gleichseitigen Dreiecks ist ' + s + ' Zentimeter lang. Wie groß ist sein Umfang in Zentimetern?',
        p + ' Zentimeter', [(s * 4) + ' Zentimeter', (s * 2) + ' Zentimeter', (s + 3) + ' Zentimeter'],
        'Beim gleichseitigen Dreieck sind alle drei Seiten gleich lang: ' + s + ' × 3 = ' + p + ' Zentimeter.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, 'Aus einem ' + p + ' cm langen Draht wird genau ein gleichseitiges Dreieck geformt. Wie lang ist eine Seite in cm?',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        'Seitenlänge = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, 'Die Grundseite eines gleichschenkligen Dreiecks ist ' + base + ' cm und einen Schenkel von ' + leg + ' cm lang. Wie groß ist sein Umfang in cm?',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        'Beide Schenkel sind jeweils ' + leg + ' cm lang, Umfang = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, 'Der Umfang eines gleichschenkligen Dreiecks beträgt ' + p + ' cm und die Grundseite ist ' + base + ' cm lang. Wie lang ist jeder Schenkel in cm?',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        'Schenkellänge = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, 'Fahrradrahmen und Stahlbrücken werden oft als „Dreiecks“-Konstruktion gebaut. Welche Eigenschaft des Dreiecks wird dabei genutzt?',
        'Stabil und kaum verformbar (formstabil)', ['Lässt sich leicht verlängern und verkürzen', 'Alle drei Seiten sind immer gleich lang', 'Es hat immer einen rechten Winkel'],
        'Sind die Längen der drei Seiten eines Dreiecks festgelegt, kann sich die Form nicht mehr verändern – es besitzt eine sehr hohe Stabilität.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, 'Welche Eigenschaft haben die drei Innenwinkel eines gleichseitigen Dreiecks?',
        'Alle drei Winkel sind gleich groß (alle sind spitz)', ['Ein rechter Winkel und zwei spitze Winkel', 'Ein stumpfer Winkel und zwei spitze Winkel', 'Die drei Winkel sind unterschiedlich groß'],
        'Bei einem gleichseitigen Dreieck sind alle drei Seiten gleich lang und auch alle drei Winkel genau gleich groß (alle sind spitze Winkel mit 60°).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, 'Welche der folgenden Seitenlängen bilden ein „ungleichseitiges Dreieck“?',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        'Die drei Seiten 5, 7 und 9 sind alle unterschiedlich lang, daher ist es ein ungleichseitiges Dreieck.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, 'Auf dem Tisch liegen vier Strohhalme mit den Längen 4 cm, 7 cm, 7 cm und 10 cm. Welche 3 kann man auswählen, um ein gleichschenkliges Dreieck zu legen?',
        '7 cm, 7 cm und 4 cm wählen (oder 7 cm, 7 cm und 10 cm)',
        ['4 cm, 7 cm und 10 cm wählen', 'Man darf nur alle 4 Strohhalme zusammen verwenden', 'Man kann kein gleichschenkliges Dreieck legen'],
        'Es müssen die beiden gleich langen 7-cm-Strohhalme als Schenkel gewählt werden; als Grundseite passt sowohl 4 cm als auch 10 cm (7 + 7 > 10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, 'Welche Aussage ist nach der Einteilung der Hongkonger Grundschulmathematik „richtig“?',
        'Alle gleichseitigen Dreiecke gehören zu den gleichschenkligen Dreiecken',
        ['Gleichseitige Dreiecke gehören nicht zu den gleichschenkligen Dreiecken', 'Alle gleichschenkligen Dreiecke sind gleichseitige Dreiecke', 'Ein gleichseitiges Dreieck kann ein rechtwinkliges Dreieck sein'],
        'Ein gleichschenkliges Dreieck ist definiert als ein Dreieck mit „mindestens zwei gleich langen Seiten“. Da beim gleichseitigen Dreieck alle drei Seiten gleich lang sind, erfüllt es natürlich „mindestens zwei gleich lange Seiten“ und gehört somit immer zu den gleichschenkligen Dreiecken!',
        { mode: 'mc', trap: 'Einschlussdefinition in Hongkong: Gleichseitiges Dreieck gehört zum gleichschenkligen Dreieck' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, 'Wie viele rechte Winkel kann ein Dreieck „höchstens“ haben?',
        '1 Münze', ['2 Münzen', '3', '0'],
        'Hätte es 2 rechte Winkel, wären zwei Seiten parallel zueinander und könnten sich nicht zu einer dritten Ecke schneiden (außerdem wäre die Winkelsumme größer als 180°). Daher kann es höchstens 1 rechten Winkel haben!',
        { mode: 'mc', trap: 'Ein Dreieck hat höchstens 1 rechten Winkel' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'Mia sagt: „Ich kann ein ‚gleichseitig-rechtwinkliges Dreieck‘ zeichnen.“ Stimmst du zu? Warum?',
        'Nein, die drei Winkel eines gleichseitigen Dreiecks sind gleich groß (alle sind spitz), es kann keinen rechten Winkel haben',
        ['Ja, wenn man ein gleichseitiges Dreieck gerade zieht, entsteht ein rechter Winkel', 'Ja, ein halbiertes Quadrat ist ein gleichseitig-rechtwinkliges Dreieck', 'Nein, ein gleichseitiges Dreieck hat einen stumpfen Winkel'],
        'Ein halbiertes Quadrat ist ein „gleichschenklig“-rechtwinkliges Dreieck (die längste Seite gegenüber dem rechten Winkel ist länger als die beiden anderen Seiten) und keinesfalls ein gleichseitig-rechtwinkliges Dreieck! Ein gleichseitiges Dreieck hat immer drei spitze Winkel von 60°!',
        { mode: 'mc', trap: 'Gleichschenklig-rechtwinklig fälschlich für gleichseitig-rechtwinklig gehalten' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, 'Welche der folgenden Strohhalmlängen können „kein“ Dreieck bilden? (Achte auf die Summe der beiden kürzeren Seiten!)',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8: Die beiden kürzeren Seiten sind zusammen kürzer als die längste Seite und können sich nicht zu einem Dreieck schließen!',
        { mode: 'mc', trap: 'Die Summe der beiden kürzeren Seiten muss größer als die dritte Seite sein' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, 'Kann man aus drei Strohhalmen der Längen 4 cm, 5 cm und 9 cm durch Aneinanderlegen ein Dreieck bilden?',
        'Nein, weil 4 + 5 = 9 ist und sie nur eine gerade Linie bilden',
        ['Ja, es entsteht ein ungleichseitiges Dreieck', 'Ja, es entsteht ein rechtwinkliges Dreieck', 'Ja, es entsteht ein gleichschenkliges Dreieck'],
        'Die Summe der beiden kürzeren Seiten muss „echt größer“ als die dritte Seite sein (bei 4 + 5 = 9 liegen sie flach auf einer geraden Linie, es entsteht kein Dreieck!).',
        { mode: 'mc', trap: 'Auch wenn die Summe der beiden kürzeren Seiten gleich der dritten Seite ist, entsteht kein Dreieck' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, 'Zwei Seiten eines gleichschenkligen Dreiecks sind 3 cm und 7 cm lang. Wie groß ist der Umfang dieses gleichschenkligen Dreiecks in cm? (Prüfe sorgfältig, ob sich daraus ein Dreieck legen lässt!)',
        '17 cm', ['13 cm', 'Sowohl 13 cm als auch 17 cm sind möglich', '10 cm'],
        'Wären die Schenkel 3 cm: 3 + 3 = 6 < 7, damit lässt sich kein Dreieck legen! Die Schenkel müssen also 7 cm lang sein, die drei Seiten sind 7, 7 und 3, Umfang = 7 + 7 + 3 = 17 cm!',
        { mode: 'fill', trap: 'Gleichschenkliges Dreieck: Bei gegebenem Seitenpaar mit der Dreiecksungleichung unmögliche Lösungen ausschließen' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Ein Draht, der genau ein Quadrat mit der Seitenlänge ' + sqS + ' cm umspannt, wird aufgebogen und zu einem gleichseitigen Dreieck neu geformt. Wie lang ist eine Seite dieses gleichseitigen Dreiecks in cm?',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        'Gesamtlänge des Drahts = ' + sqS + ' × 4 = ' + p + ' cm; Seitenlänge des gleichseitigen Dreiecks = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: 'Gleichbleibender Umfang beim Umformen zwischen Figuren' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(Knobelaufgabe) In einem Umschlag steckt ein Dreieck, von dem nur „ein spitzer Winkel“ zu sehen ist. Welche Art von Dreieck kann das sein?',
        'Spitzwinkliges, rechtwinkliges oder stumpfwinkliges Dreieck sind alle möglich',
        ['Es ist sicher ein spitzwinkliges Dreieck', 'Es ist sicher ein gleichseitiges Dreieck', 'Es ist sicher kein stumpfwinkliges Dreieck'],
        'Jedes Dreieck hat mindestens 2 spitze Winkel! Nur an einem sichtbaren spitzen Winkel kann man die anderen beiden Winkel nicht erkennen – alle drei Dreiecksarten sind möglich!',
        { mode: 'mc', trap: 'Jedes Dreieck hat mindestens zwei spitze Winkel' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['Schultor', 'Schulhof', 'Bibliothek', 'Musikraum', 'Pavillon', 'Mensa', 'Kunstraum', 'Aula', 'Garten'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'Norden'], [7, 'Süden'], [5, 'Osten'], [3, 'Westen']]);
      return H.mkQ(1, 'Schau dir den Schulplan an: „ ' + m.items[pack[0]] + ' “ steht bei „ ' + m.items[4] + ' “ aus in welcher Himmelsrichtung?',
        pack[1], ['Norden', 'Süden', 'Osten', 'Westen'].filter(function (x) { return x !== pack[1]; }),
        'Mit ' + m.items[4] + ' als Mittelpunkt liegt ' + m.items[pack[0]] + ' im ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'Norden'], [7, 'Süden'], [5, 'Osten'], [3, 'Westen']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, 'Sieh dir das Bild an: Welcher Ort liegt von „ ' + m.items[4] + ' “ – welcher Ort ist [' + pack[1] + ']?',
        m.items[pack[0]], bads,
        'Ab ' + m.items[4] + ' steht und zu ' + pack[1] + ' Das ist genau ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, 'Welche Himmelsrichtungen sind auf einer normalen Karte genau links und genau rechts, wenn genau oben „Norden“ ist?',
        'Links ist Westen, rechts ist Osten', ['Links ist Osten, rechts ist Westen', 'Links ist Süden, rechts ist Norden', 'Links ist Norden, rechts ist Süden'],
        'Merkregel für Standardkarten: „Oben Norden, unten Süden, links Westen, rechts Osten.“', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['Osten', 'Westen'], ['Westen', 'Osten'], ['Norden', 'Süden'], ['Süden', 'Norden']]);
      return H.mkQ(1, 'Welche Himmelsrichtung liegt genau gegenüber von „ ' + pack[0] + ' “ genau entgegengesetzt?',
        pack[1], [pack[0], pack[0] === 'Osten' || pack[0] === 'Westen' ? 'Norden' : 'Osten', pack[0] === 'Osten' || pack[0] === 'Westen' ? 'Süden' : 'Westen'],
        'Osten liegt gegenüber von Westen, Süden gegenüber von Norden – die entgegengesetzte Richtung ist also ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, 'Sieh dir das Bild an: Leon geht zuerst von „ ' + m.items[0] + ' “ los und geht zuerst 1 Feld nach Osten und dann 1 Feld nach Süden. Welchen Ort erreicht er?',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' → (nach Osten) ' + m.items[1] + ' → (nach Süden) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, 'Sieh dir das Bild an: Mia startet bei „ ' + m.items[6] + ' “ los und geht zuerst 2 Felder nach Norden und dann 1 Feld nach Osten. Welchen Ort erreicht man?',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' 2 Felder nach Norden zu ' + m.items[0] + ', dann 1 Feld nach Osten zu ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Schau dir das Bild an: Man startet bei „ ' + m.items[6] + ' “ und geht entlang der Gitterlinien (nicht diagonal), um „ ' + m.items[2] + ' “ zu erreichen. Welcher der folgenden Wege ist richtig?',
        '2 Felder nach Osten, dann 2 Felder nach Norden',
        ['2 Felder nach Westen, dann 2 Felder nach Norden', '2 Felder nach Osten, dann 2 Felder nach Süden', '1 Feld nach Osten, dann 2 Felder nach Norden'],
        m.items[6] + ' liegt unten links, ' + m.items[2] + ' liegt oben rechts; man muss 2 Felder nach Osten und 2 Felder nach Norden gehen.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, 'Wenn man draußen einen Kompass zur Orientierung benutzt, in welche Himmelsrichtung zeigt das mit „N“ markierte Ende der Kompassnadel immer?',
        'Norden', ['Süden', 'Osten', 'Westen'],
        'Im Englischen steht N für North (Norden), S für South (Süden), E für East (Osten) und W für West (Westen).', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, 'Auf der Gitterkarte entspricht 1 Feld in Wirklichkeit einer Strecke von ' + stepM + ' Metern. Mia geht zuerst 2 Felder nach Norden und dann ' + (steps - 2) + ' Felder nach Osten. Wie viele Meter ist sie insgesamt gegangen?',
        dist + ' m', [(stepM * 2) + ' m', steps + ' m', (dist + stepM) + ' m'],
        'Insgesamt gegangen: ' + steps + ' Felder: ' + stepM + ' × ' + steps + ' = ' + dist + ' Meter.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['Norden', 'Osten'], ['Osten', 'Süden'], ['Süden', 'Westen'], ['Westen', 'Norden']]);
      return H.mkQ(1, 'Du schaust zuerst in Richtung „ ' + pack[0] + ' “. Wenn du dich um einen rechten Winkel nach rechts drehst, in welche Richtung schaust du jetzt?',
        pack[1] + ' Quadrat', [pack[0] + ' Quadrat', pack[1] === 'Osten' || pack[1] === 'Westen' ? 'Süden' : 'Westen', pack[1] === 'Osten' ? 'Westen' : 'Osten'],
        'Rechtsdrehung = 90° im Uhrzeigersinn (Norden → Osten → Süden → Westen → Norden), von ' + pack[0] + ' nach ' + pack[1] + '.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Sieh dir das Bild an: „ ' + m.items[8] + ' “ steht bei „ ' + m.items[2] + ' “ aus in welcher Himmelsrichtung?',
        'Süden', ['Norden', 'Osten', 'Westen'],
        m.items[8] + ' Zwischen ' + m.items[2] + ' – direkt darunter, also im Süden.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Sieh dir das Bild an: „ ' + m.items[3] + ' “ steht bei „ ' + m.items[5] + ' “ aus in welcher Himmelsrichtung?',
        'Westen', ['Osten', 'Norden', 'Süden'],
        m.items[3] + ' Zwischen ' + m.items[5] + ' – direkt links davon, also im Westen.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, 'Schau dir das Bild an: Lukas startet bei „ ' + m.items[0] + ' “, geht zuerst 2 Felder nach Osten, dann 2 Felder nach Süden und schließlich 1 Feld nach Westen. Wo bleibt er stehen?',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' → (2 nach Osten) ' + m.items[2] + ' → (2 nach Süden) ' + m.items[8] + ' → (1 nach Westen) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: 'Position nach drei Richtungswechseln bestimmen' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, 'Schau dir das Bild an: Paul startet an einem bestimmten Ort, geht zuerst 1 Feld nach Osten, dann 1 Feld nach Süden und kommt schließlich bei „ ' + m.items[5] + ' “ an. Von welchem Ort ist er [ursprünglich] gestartet?',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        'Zum Rückwärtsrechnen geht man in umgekehrter Reihenfolge und Gegenrichtung: von ' + m.items[5] + ' 1 Feld nach Norden zu ' + m.items[2] + ', dann 1 Feld nach Westen zurück zum Startpunkt ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: 'Rückwärts zum Startpunkt: Gegenrichtung und umgekehrte Reihenfolge' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'Auf dem Schulweg geht Leon von zu Hause aus zuerst 300 Meter nach [Norden] und dann 200 Meter nach [Osten] bis zur Schule. Nach der Schule geht er denselben Weg zurück nach Hause. Wie muss er gehen?',
        'Zuerst 200 Meter nach Westen, dann 300 Meter nach Süden',
        ['Zuerst 300 Meter nach Süden, dann 200 Meter nach Westen', 'Zuerst 200 Meter nach Osten, dann 300 Meter nach Norden', 'Zuerst 300 Meter nach Westen, dann 200 Meter nach Süden'],
        'Auf dem Rückweg muss man „zuerst den letzten Abschnitt, dann den ersten Abschnitt“ gehen und dabei „jede Richtung umkehren“: zuerst 200 Meter nach Westen, dann 300 Meter nach Süden!',
        { mode: 'mc', trap: 'Reihenfolge auf dem Rückweg nicht umgekehrt' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Zwischen ' + pl[1] + ' – 400 Meter genau südlich davon. Frage: ' + pl[1] + ' Zwischen ' + pl[0] + ' aus in welcher Himmelsrichtung?',
        'Genau im Norden', ['Genau im Süden', 'Genau im Osten', 'Genau im Westen'],
        'Bezugspunkt und Ziel vertauschen – Richtung wird umgekehrt: ' + pl[1] + ' Zwischen ' + pl[0] + ' – genau nördlich davon.',
        { mode: 'mc', trap: 'Beim Tausch des Bezugspunkts kehrt sich die Richtung um' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, 'Wenn du in Richtung „Süden“ stehst, welche Himmelsrichtung liegt dann [links] von dir? (Achtung: Nicht einfach „links Westen, rechts Osten“ auswendig lernen!)',
        'Osten', ['Westen', 'Norden', 'Süden'],
        '„Links Westen, rechts Osten“ gilt nur, wenn man nach Norden schaut! Wenn man nach Süden schaut, hat man sich um 180° gedreht: Links wird zu Osten und rechts zu Westen!',
        { mode: 'mc', trap: 'Bei Blickrichtung Süden fälschlich „links Westen, rechts Osten“ angewendet' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'Ein Roboter startet am Startpunkt, geht zuerst 4 Felder nach Norden, dann 3 Felder nach Osten und danach 4 Felder nach Süden. Wie muss er zuletzt gehen, um direkt zum Startpunkt zurückzukehren?',
        '3 Felder nach Westen', ['3 Felder nach Osten', '4 Felder nach Süden', '4 Felder nach Norden'],
        '4 Felder nach Norden und 4 Felder nach Süden heben sich gegenseitig auf. Er befindet sich jetzt 3 Felder genau östlich vom Startpunkt und muss also 3 Felder nach Westen gehen, um zurückzukehren!',
        { mode: 'mc', trap: 'Nach Aufhebung von Nord und Süd den Rückweg zum Startpunkt bestimmen' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(Textaufgabe) Auf einer geraden, von Westen nach Osten verlaufenden Strandpromenade startet Noah am Pier und joggt zuerst ' + e + ' Meter nach Osten, dreht dann um und läuft ' + w + ' Meter nach Westen. Wie viele Meter ist er jetzt vom Pier entfernt und auf welcher Seite des Piers befindet er sich?',
        'Er ist ' + net + ' Meter vom Pier entfernt, östlich vom Pier',
        ['Er ist ' + (e + w) + ' Meter vom Pier entfernt, östlich vom Pier', 'Er ist ' + net + ' Meter vom Pier entfernt, westlich vom Pier', 'Er ist 200 Meter vom Pier entfernt, westlich vom Pier'],
        'Zuerst ' + e + ' Meter nach Osten, dann zurück ' + w + ' Meter nach Westen, Abstand = ' + e + ' − ' + w + ' = ' + net + ' Meter, immer noch östlich vom Pier (Achtung: Gefragt ist „wie weit vom Pier entfernt“, nicht die insgesamt gelaufenen 700 Meter!).',
        { mode: 'mc', trap: 'Zwischen „Entfernung zum Startpunkt“ und „insgesamt zurückgelegtem Weg“ unterscheiden' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(Textaufgabe) Schau dir das Bild an: 1 Feld entspricht 40 Metern (nicht diagonal gehen). Emma möchte von „ ' + m.items[0] + ' “ bis „ ' + m.items[8] + ' “, muss aber unterwegs zuerst bei „ ' + m.items[4] + ' “ etwas abholen. Wie viele Felder muss sie mindestens gehen? Wie viele Meter sind das insgesamt?',
        'Mindestens 4 Felder, insgesamt 160 Meter', ['Mindestens 2 Felder, insgesamt 80 Meter', 'Mindestens 3 Felder, insgesamt 120 Meter', 'Mindestens 5 Felder, insgesamt 200 Meter'],
        'Von oben links zur Mitte sind es mindestens 2 Felder (1 nach Osten, 1 nach Süden), von der Mitte nach unten rechts mindestens 2 Felder (1 nach Osten, 1 nach Süden), insgesamt 4 Felder = 4 × 40 = 160 Meter.',
        { mode: 'word', svg: m.svg, trap: 'Kürzesten Weg im Gitter in Meter umrechnen' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['Apfel', 'Orange', 'Banane', 'Traube', 'Wassermelone', 'Mango'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, 'Anzahl Kinder', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Schau dir das Säulendiagramm an (1 Kästchen steht für 1 Kind): Wie viele Kinder essen am liebsten „ ' + b.cats[idx] + ' “?',
        b.vals[idx] + ' Personen', [(b.vals[idx] + 1) + ' Personen', (b.vals[idx] - 1) + ' Personen', (b.vals[idx] * 2) + ' Personen'],
        b.cats[idx] + ': Die Säule reicht bis ' + b.vals[idx] + ' Kinder.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Schau dir das Säulendiagramm an (1 Kästchen steht für 2 Kinder): Wie viele Kinder mögen „ ' + b.cats[idx] + ' “?',
        b.vals[idx] + ' Personen', [(b.vals[idx] / 2) + ' Personen', (b.vals[idx] + 2) + ' Personen', (b.vals[idx] - 2) + ' Personen'],
        'Auf der senkrechten Achse steht 1 Kästchen für 2 Kinder, ' + b.cats[idx] + ' hat ' + (b.vals[idx] / 2) + ' Kästchen = ' + b.vals[idx] + ' Kinder.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Schau dir das Säulendiagramm an (1 Kästchen steht für 5 Kinder): Wie viele Kinder mögen „ ' + b.cats[idx] + ' “?',
        b.vals[idx] + ' Personen', [(b.vals[idx] / 5) + ' Personen', (b.vals[idx] + 5) + ' Personen', (b.vals[idx] - 5) + ' Personen'],
        '1 Kästchen steht für 5 Kinder, also sind es bei ' + b.cats[idx] + ' genau ' + b.vals[idx] + ' Kinder.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, 'Schau dir das Säulendiagramm an: Für wie viele Kinder steht „1 Kästchen“ auf der senkrechten Achse?',
        step + ' Personen', [step === 1 ? '2 Personen' : '1 Kind', step === 5 ? '10 Kinder' : '5 Kinder', (step * 4) + ' Personen'],
        'Auf der senkrechten Achse geht es von 0 zur ersten Gitterlinie auf ' + step + ', also steht jedes Kästchen für ' + step + ' Kinder.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, 'Welche Obstsorte ist laut Diagramm bei den Kindern am beliebtesten?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' hat die höchste Säule (' + mx + ' Kinder) und ist deshalb am beliebtesten.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, 'Welche Obstsorte wählen laut Diagramm die wenigsten Kinder?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' hat die niedrigste Säule (' + mn + ' Kinder).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Wie viele Kinder wurden bei dieser Umfrage insgesamt befragt?',
        tot + ' Kinder', [(tot - b.vals[0]) + ' Kinder', (tot + step) + ' Kinder', (tot / step) + ' Kinder'],
        'Die vier Zahlen zusammenzählen: ' + b.vals.join(' + ') + ' = ' + tot + ' Kinder.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, 'Wie groß ist laut Bild der Unterschied zwischen der beliebtesten und der unbeliebtesten Obstsorte?',
        (mx - mn) + ' Personen', [(mx + mn) + ' Personen', mx + ' Personen', ((mx - mn) / step) + ' Personen'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' Kinder.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, 'In einem Säulendiagramm steht 1 Kästchen für 5 Bücher. Wie viele Kästchen hoch muss die Säule für ' + val + ' Geschichtenbücher gezeichnet werden?',
        grids + ' Felder', [val + ' Felder', (grids + 1) + ' Felder', (grids * 2) + ' Felder'],
        val + ' ÷ 5 = ' + grids + ' Felder lang.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, 'Laut Bild: Bei „ ' + b.cats[0] + ' “ und „ ' + b.cats[1] + ' “ – wie viele Kinder mögen sie insgesamt?',
        sum + ' Personen', [Math.abs(b.vals[0] - b.vals[1]) + ' Personen', (sum + 5) + ' Personen', (b.vals[2] + b.vals[3]) + ' Personen'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' Kinder.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, 'Ein vollständiges Säulendiagramm braucht eine Überschrift, Kategorienamen und eine beschriftete Hochachse. Wie muss die „Breite“ der einzelnen Säulen sein?',
        'Alle Säulen sind gleich breit und der Abstand zwischen den Säulen ist ebenfalls gleich',
        ['Je mehr Personen es sind, desto breiter muss die Säule gezeichnet werden', 'Man kann beliebig unterschiedliche Breiten zeichnen', 'Ein Säulendiagramm braucht keine Überschrift'],
        'Ein Säulendiagramm darf Werte nur durch die „Länge (Höhe)“ darstellen. Breite und Abstand aller Säulen müssen einheitlich sein, damit die Leser nicht irregeführt werden.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['Basketball', 'Fußball', 'Schwimmteam', 'Leichtathletik'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, 'Schau dir das Diagramm an: Wie vielmal so viele Personen nehmen an „Fußball“ teil wie an „Basketball“?',
        '2-mal', ['10-mal', '3-mal', '4-mal'],
        'Fußball 20 Personen ÷ Basketball 10 Personen = 2-mal.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Anzahl Kinder', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, 'Betrachte das Säulendiagramm (auf der Hochachse steht 1 Kästchen für 2 Bücher, über den Säulen stehen keine Zahlen). Die Säule für „ ' + cats[idx] + ' “ endet genau in der Mitte zwischen zwei Linien (halbes Kästchen). Wie viele ausgeliehene Bücher stellt das dar?',
        vals[idx] + ' Bücher', [(vals[idx] - 1) + ' Bücher', (vals[idx] + 1) + ' Bücher', ((vals[idx] - 1) / 2) + ' Bücher'],
        '1 Kästchen steht für 2 Bücher, also steht ein „halbes Kästchen“ für 1 Buch! ' + cats[idx] + ' Höhe ' + ((vals[idx] - 1) / 2) + ' ½ Kästchen = ' + vals[idx] + ' Bücher.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Anzahl Bücher', true), trap: 'Ablesen halber Kästchen bei 1 Kästchen = 2' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, 'In einem Säulendiagramm steht 1 Kästchen für 2 Personen. Um ' + val + ' Personen darzustellen, wie viele Kästchen hoch muss die Säule gezeichnet werden?',
        whole + ' ½ Kästchen', [val + ' Felder', (whole + 1) + ' Felder', whole + ' Felder'],
        val + ' ÷ 2 = ' + whole + ' Kästchen und 1 Person Rest. 1 Person entspricht einem halben Kästchen, also zeichnet man ' + whole + ' ½ Kästchen!',
        { mode: 'mc', trap: 'Ungerade Zahlen erfordern bei 1 Kästchen = 2 ein halbes Kästchen' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['Malen', 'Kalligrafie', 'Go-Spiel', 'Singen'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, 'Wie viele Personen müssen laut Diagramm noch zum Kurs „Malen“ dazukommen, damit er genauso viele Teilnehmer hat wie der beliebteste Kurs?',
        '15 Personen', ['10 Kinder', '25 Personen', '35 Personen'],
        'Am meisten hat Kalligrafie mit 25 Personen, Malen hat aktuell 10 Personen, es müssen also 25 − 10 = 15 Personen dazukommen.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Anzahl Kinder', false), trap: 'Unterschied bis zur größten Gruppe auffüllen' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['Rot', 'Blau', 'Gelb', 'Grün'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, 'Wie viele Personen mehr mögen laut Diagramm insgesamt „Rot und Blau“ als „Gelb“?',
        '5 Kinder', ['25 Personen', '10 Kinder', '15 Personen'],
        'Rot + Blau = 15 + 10 = 25 Personen; das sind 25 − 20 = 5 Personen mehr als bei Gelb (20 Personen).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Anzahl Kinder', false), trap: 'Zweischrittiges Ablesen: erst addieren, dann subtrahieren' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['Bus', 'U-Bahn', 'Kleinbus', 'Zu Fuß'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, 'Schau dir das Säulendiagramm an (1 Kästchen auf der Hochachse steht für 2 Personen). Wie viele Schülerinnen und Schüler wurden bei den vier Verkehrsmitteln 【insgesamt】 erfasst? (Achtung: 1 Kästchen steht für 2 Personen!)',
        '28 Schüler', ['14 Schüler', '24 Schüler', '30 Schüler'],
        'Die Gruppen ergeben 6 + 10 + 4 + 8 = 28 Schüler (zähle nicht einfach die Kästchen 3 + 5 + 2 + 4 = 14!).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Anzahl Kinder', true), trap: 'Vergessen, dass 1 Kästchen für 2 steht, und direkt Kästchen gezählt' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, 'Wie viele Bücher haben die Klassen mit 【mehr als 12 Büchern】 laut Diagramm insgesamt ausgeliehen?',
        '35 Bücher', ['55 Bücher', '20 Bücher', '25 Bücher'],
        'Mehr als 12 Bücher haben 3B (15) und 3C (20), insgesamt 15 + 20 = 35 Bücher.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Anzahl Bücher', false), trap: 'Nach Bedingung filtern und dann summieren' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['Eiertörtchen', 'Ananasbrötchen', 'Kokosbrötchen', 'Würstchenbrötchen'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Das Diagramm zeigt die Anzahl von vier Brötchensorten, die eine Bäckerei in einer Stunde verkauft hat. Jedes Brötchen kostet einheitlich ' + p + ' €. Wie viel Euro hat die Bäckerei in dieser Stunde insgesamt eingenommen?',
        tot + ' Euro', [(20 * p) + ' Euro', (60 + p) + ' Euro', ((60 - 10) * p) + ' Euro'],
        'Gesamtanzahl = 20 + 15 + 10 + 15 = 60 Stück; Gesamteinnahmen = 60 × ' + p + ' = ' + tot + ' €.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Anzahl', false), trap: 'Diagramm ablesen, Summe bilden und mit dem Stückpreis multiplizieren' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['Frühling', 'Sommer', 'Herbst'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Die Klasse 3A hat insgesamt ' + totalClass + ' Kinder, und jedes wählt genau eine Lieblingsjahreszeit. Im Diagramm sind bereits die Zahlen für Frühling, Sommer und Herbst eingezeichnet (1 Kästchen steht für 2 Kinder). Wie viele Kinder wählen „Winter“? Wie viele Kästchen hoch muss diese Säule gezeichnet werden?',
        winter + ' Kinder, ' + (winter / 2) + ' Felder',
        [winter + ' Kinder, ' + winter + ' Felder', '8 Kinder, 4 Kästchen', '12 Kinder, 6 Kästchen'],
        'Frühling + Sommer + Herbst = 6 + 10 + 8 = 24 Kinder; Winter = ' + totalClass + ' − 24 = ' + winter + ' Kinder; 1 Kästchen steht für 2 Kinder, man zeichnet also ' + winter + ' ÷ 2 = ' + (winter / 2) + ' Kästchen!',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Anzahl Kinder', false), trap: 'Fehlende Gruppenanzahl zurückrechnen und in Kästchen umrechnen' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["de"] = root.LM_MATH_BANKS_BY_LANG["de"] || {};
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"Schreibe „60028“ in Worten: ______","sechzigtausendachtundzwanzig",[],"Die Zehntausenderziffer ist 6 (sechzigtausend), die Tausender- und die Hunderterziffer sind jeweils 0, und die Zehner- und Einerziffer bilden achtundzwanzig, also liest man die Zahl als „sechzigtausendachtundzwanzig“. | Bewertungshinweis: Rechtschreibfehler oder fehlende bzw. falsch gesetzte Wortteile ergeben 0 Punkte.","fill","Lesen und Schreiben von Zahlen mit aufeinanderfolgenden inneren Nullen",null],[1,"Schreibe „dreiundneunzigtausendvierzig“ in Ziffern: ______","93040",[],"9 an der Zehntausenderstelle, 3 an der Tausenderstelle, 0 an der Hunderterstelle, 4 an der Zehnerstelle und 0 an der Einerstelle ergibt 93040. | Bewertungshinweis: 0 Punkte, wenn eine Ziffer falsch ist.","fill","Innere und angehängte Nullen beim Schreiben von Ziffern",null],[1,"In der Zahl „74815“: (a) steht die Ziffer „4“ an der ______; (b) steht die Ziffer „7“ für ______.","(a) Tausenderstelle; (b) 70000",[],"Von rechts nach links lauten die Stellenwerte: Einerstelle, Zehnerstelle, Hunderterstelle, Tausenderstelle und Zehntausenderstelle. „4“ steht an der Tausenderstelle; „7“ steht an der Zehntausenderstelle und hat den Wert 70000. | Bewertungshinweis: Bei (b) gibt „Zehntausenderstelle“ statt „70000“ 0 Punkte.","fill","Unterscheidung zwischen Stellenname und Stellenwert",null],[1,"Welche der folgenden Zahlen hat eine „8“ an der Zehntausenderstelle und eine „0“ an der Hunderterstelle?","83045",["80345","38045","83405"],"83045 hat eine 8 an der Zehntausenderstelle und eine 0 an der Hunderterstelle; 80345 hat eine 0 an der Tausenderstelle; 38045 hat eine 3 an der Zehntausenderstelle; 83405 hat eine 0 an der Zehnerstelle. | Bewertungshinweis: Punkte für 83045 vergeben.","mc","Zahlen anhand zweier Stellenwertbedingungen filtern",null],[1,"Ordne die folgenden Zahlen der Größe nach, beginnend mit der kleinsten (alles muss korrekt sein): 76420, 9986, 76240, 78015","9986 < 76240 < 76420 < 78015",[],"Vergleiche zuerst die Anzahl der Stellen: Die vierstellige Zahl 9986 ist die kleinste. Vergleiche dann die Tausender- und Hunderterziffern der drei fünfstelligen Zahlen: 76240 < 76420 < 78015. | Bewertungshinweis: Alles muss korrekt sein; ein häufiger Fehler ist, nur auf die erste Ziffer „9“ zu achten und 9986 als größte Zahl einzuordnen.","fill","Vierstellige Ablenkungszahl beim Ordnen fünfstelliger Zahlen; Alles-oder-nichts-Bewertung",null],[1,"Lies die Zahl am Abakus ab und schreibe sie auf:\n(a) In Ziffern: ______; (b) In Worten: ______.","(a) 40520; (b) vierzigtausendfünfhundertzwanzig",[],"Zehntausender: 4, Tausender: 0, Hunderter: 5, Zehner: 2, Einer: 0, das ergibt 40520, gelesen als „vierzigtausendfünfhundertzwanzig“. | Bewertungshinweis: (a) und (b) geben jeweils die halbe Punktzahl.","fill","Null-Platzhalter auf einem 5-stelligen Abakus",{"kind":"abacus_5col","columns":["ZT","T","H","Z","E"],"beads":[4,0,5,2,0]}],[2,"Zähle nach dem Muster rückwärts und fülle die Lücken aus: 50002, 50001, 50000, ______, ______, ______","49999, 49998, 49997",[],"Ziehe jedes Mal 1 ab; 50000 minus 1 überschreitet die Zehntausenderstelle zu 49999, gefolgt von 49998 und 49997. | Bewertungshinweis: Alles muss korrekt sein; häufige Fehler sind 59999 oder 4999.","fill","Rückwärtszählen über Zehntausender- bzw. Tausendergrenzen mit Entbündeln",null],[2,"Verwende die Zahlenkarten „0, 3, 5, 7, 8“ jeweils genau einmal, um die kleinste fünfstellige gerade Zahl zu bilden: ______","30578",[],"Die Zehntausenderziffer darf nicht 0 sein, wähle also die kleinste Ziffer ungleich null, 3. Die Einerziffer muss gerade sein: Setzt man 0 an die Einerstelle, erhält man 35780, was größer ist, als wenn man 8 an die Einerstelle und 0 an die Tausenderstelle setzt, um 30578 zu erhalten. | Bewertungshinweis: 35780 oder 03578 ergibt 0 Punkte.","fill","0 darf nicht an der Zehntausenderstelle stehen; Bedingung für gerade Einerziffer",null],[2,"Verwende die Zahlenkarten „0, 2, 4, 6, 9“, um eine fünfstellige ungerade Zahl zu bilden, die größer als 60000 und kleiner als 62000 ist: ______","60249 (oder 60429)",[],"Damit die Zahl größer als 60000 und kleiner als 62000 ist, muss die Zehntausenderziffer 6 und die Tausenderziffer 0 sein. Für eine fünfstellige ungerade Zahl muss die Einerziffer die einzige ungerade Ziffer 9 sein. Die restlichen Ziffern 2 und 4 kommen an die Hunderter- und Zehnerstelle, was 60249 oder 60429 ergibt. | Bewertungshinweis: Punkte für 60249 oder 60429 vergeben.","fill","Bereichsbedingung kombiniert mit Bedingung für ungerade Zahlen",null],[3,"Aus Streichhölzern werden zusammenhängende gleichseitige Dreiecke gelegt: Figur 1 benötigt 3 Hölzer, Figur 2 benötigt 5 Hölzer, Figur 3 benötigt 7 Hölzer und Figur 4 benötigt 9 Hölzer. Nach diesem Muster braucht Figur 8 insgesamt ______ Streichhölzer.","17",[],"Jedes weitere Dreieck braucht nur 2 zusätzliche Streichhölzer (eine Seite wird geteilt). Figur n braucht 2 × n + 1 Hölzer, also braucht Figur 8 insgesamt 2 × 8 + 1 = 17 Hölzer. | Bewertungshinweis: Die Antwort 3 × 8 = 24 ergibt 0 Punkte.","fill","Zahlenmuster-Logik mit gemeinsamen Seiten",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"Fülle die Lücken mit den passenden Zahlen aus: 42059 = 40000 + ______ + 50 + ______","2000, 9",[],"42059 besteht aus 4 Zehntausendern, 2 Tausendern, 5 Zehnern und 9 Einern, daher fehlen die Zahlen 2000 und 9. | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Stellenwertzerlegung einer fünfstelligen Zahl",null],[2,"Verwende die Zahlenkarten „0, 2, 4, 7, 9“ jeweils genau einmal, um die größte fünfstellige ungerade Zahl zu bilden: ______","94207",[],"Um die Zahl so groß wie möglich zu machen, setze die größte Ziffer 9 an die Zehntausenderstelle. Da die Einerziffer ungerade sein muss, behalte die kleinere ungerade Ziffer 7 für die Einerstelle zurück und ordne 4, 2, 0 von groß nach klein an der Tausender-, Hunderter- und Zehnerstelle an, um 94207 zu erhalten. | Bewertungshinweis: 74209 oder das Ignorieren der Ungerade-Bedingung (97420) ergibt 0 Punkte.","fill","Bildung der größten fünfstelligen ungeraden Zahl aus fünf Karten",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"Addiere stellenweise von der Einerstelle aus mit Übertrag: 3867 + 2594 = 6461. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Vierstellige Addition mit aufeinanderfolgenden Überträgen",null],[1,"5003 - 1768 = ?","3235",[],"Subtrahiere mit aufeinanderfolgendem Entbündeln über Nullen hinweg: 5003 - 1768 = 3235. | Bewertungshinweis: Punkte für die richtige Antwort vergeben; Schülerinnen und Schüler vergessen oft, die Hunderter und Zehner nach dem Entbündeln zu verringern.","fill","Subtraktion über aufeinanderfolgende innere Nullen",null],[1,"1425 - 678 - 349 = ?","398",[],"Rechne von links nach rechts: 1425 - 678 = 747; 747 - 349 = 398. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Wiederholte Subtraktion mit Entbündeln",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"Einer: 8 × 7 = 56 (Übertrag 5); Zehner: 0 × 7 + 5 = 5; Hunderter: 4 × 7 = 28, ergibt 2856. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Multiplikation einer dreistelligen Zahl mit innerer Null mit einer einstelligen Zahl",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42, dann 3 Nullen anhängen, um 42000 zu erhalten. | Bewertungshinweis: Fehlende oder überzählige Nullen ergeben 0 Punkte.","fill","Multiplikation eines Vielfachen von 1000 mit einer einstelligen Zahl",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"Hunderter: 8 ÷ 8 = 1; Zehner: 5 lässt sich nicht durch 8 teilen, schreibe 0; 56 ÷ 8 = 7. Der Quotient ist 107. | Bewertungshinweis: Der häufige Fehler 17 (Weglassen der 0 an der Zehnerstelle) ergibt 0 Punkte.","fill","Vergessen der inneren Null im Quotienten",null],[1,"619 ÷ 6 = ? (Gib den Quotienten und den Rest an)","103 … 1",[],"600 ÷ 6 = 100; 19 ÷ 6 = 3 Rest 1, also 619 ÷ 6 = 103 … 1. | Bewertungshinweis: Sowohl Quotient als auch Rest müssen stimmen; das Weglassen der 0 im Quotienten (13 … 1) ergibt 0 Punkte.","fill","Schreibweise der Division mit Rest",null],[2,"Welche der folgenden Divisionen hat „keinen Rest“?","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64 (geht genau auf); 314 ÷ 5 hat Rest 4; 429 ÷ 4 hat Rest 1; 265 ÷ 3 hat Rest 1. | Bewertungshinweis: Punkte für 512 ÷ 8 vergeben.","mc","Prüfen von Teilbarkeit und Rest null",null],[3,"Wenn in der Division „★ ÷ 7 = 28 … ▲“ der Rest ▲ die größtmögliche ganze Zahl ist, dann ist der Dividend ★ = ______.","202",[],"Der Rest muss kleiner als der Divisor 7 sein, daher ist der größte Rest ▲ = 6. Der Dividend ist ★ = 28 × 7 + 6 = 196 + 6 = 202. | Bewertungshinweis: Die Verwendung von 7 als Rest (203) ergibt 0 Punkte.","fill","Bestimmen des größten Dividenden mithilfe von Rest < Divisor",null],[2,"Auf jede Seite eines Briefmarkenalbums passen höchstens 8 Briefmarken. Anson möchte alle 139 Briefmarken in das Album einsortieren. Wie viele Seiten braucht er mindestens? (Schreibe die Gleichung, das Ergebnis und den Antwortsatz auf)","18 Seiten",[],"139 ÷ 8 = 17 (Seiten) … 3 (Briefmarken)\nFür die übrigen 3 Briefmarken wird noch 1 weitere Seite benötigt: 17 + 1 = 18 (Seiten)\nEr braucht mindestens 18 Seiten. | Bewertungshinweis: Gleichung 139 ÷ 8 = 17 … 3 (1 Punkt), Addieren von 1 Seite und Antwortsatz für 18 Seiten (2 Punkte); nur 17 Seiten anzugeben verliert die Ergebnispunkte.","word","Restlogik: Aufrunden (mindestens benötigt)",null],[2,"Eine Werklehrerin schneidet ein 1 m langes Band in kurze Stücke von je 8 cm. Es können höchstens ______ Stücke abgeschnitten werden, und ______ cm Band bleiben übrig.","12, 4",[],"Rechne zuerst in dieselbe Einheit um: 1 m = 100 cm; 100 ÷ 8 = 12 (Stücke) … 4 (cm). Die verbleibenden 4 cm reichen nicht für ein weiteres Stück. | Bewertungshinweis: Alles muss korrekt sein; das Vergessen der Umrechnung von 1 m in 100 cm ist ein häufiger Fehler.","fill","Restlogik: Abrunden mit Einheitenumrechnung (m in cm)",null],[3,"Die Kunstlehrerin hat 189 Buntstifte. Nachdem sie diese gleichmäßig auf 8 Gruppen verteilt hat, gibt sie alle übrig gebliebenen Buntstifte an Gruppe 1. Wie viele Buntstifte hat Gruppe 1 insgesamt? ______","28",[],"189 ÷ 8 = 23 (Stifte) … 5 (Stifte). Gruppe 1 erhält 23 Stifte plus die übrig gebliebenen 5 Stifte: 23 + 5 = 28 Stifte. | Bewertungshinweis: Nur den Quotienten 23 oder nur den Rest 5 anzugeben ergibt 0 Punkte.","fill","Restlogik: Alle übrigen Gegenstände an eine Gruppe geben",null],[1,"Ein Obstbauer verpackt 144 Birnen in Beutel zu je 6 Birnen und legt dann jeweils 4 Beutel in einen Karton. Wie viele Kartons braucht der Bauer insgesamt? (Schreibe die Gleichung, das Ergebnis und den Antwortsatz auf)","6 Kartons",[],"Anzahl der benötigten Kartons: 144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6 (Kartons)\nDer Bauer braucht insgesamt 6 Kartons. | Bewertungshinweis: Sowohl 144 ÷ 6 ÷ 4 als auch 144 ÷ (6 × 4) wird akzeptiert; eine falsche Gleichung ergibt 0 Punkte.","word","Zweistufiges Verpacken mit wiederholter Division",null],[2,"Ein Jahrmarktstand bietet ein „4er-Gruppenangebot für $76“ an. Jayden und 3 Mitschüler spielen das Spiel zusammen. Im Durchschnitt muss jede Person $______ bezahlen.","19",[],"Jayden und 3 Mitschüler sind zusammen 1 + 3 = 4 Personen, was zum 4er-Gruppenangebot passt: 76 ÷ 4 = $19. | Bewertungshinweis: Durch 3 zu teilen ergibt 0 Punkte.","fill","Versteckte Angabe: Hauptperson plus 3 Freunde",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"Punkt vor Strich: 48 × 9 = 432; 620 - 432 = 188. | Bewertungshinweis: Von links nach rechts als (620 - 48) × 9 zu rechnen ergibt 0 Punkte.","fill","Rechenregeln: Multiplikation vor Subtraktion",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"Rechne zuerst die Klammer aus: 134 - 58 = 76; dann multiplizieren: 7 × 76 = 532; schließlich subtrahieren: 850 - 532 = 318. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Zuerst Klammern, dann Multiplikation",null],[2,"2348 - 3000 + 852 = ?","200",[],"Ordne die Terme samt ihren Rechenzeichen um, um vor dem Subtrahieren zu addieren: (2348 + 852) - 3000 = 3200 - 3000 = 200. | Bewertungshinweis: Negative Zahlen werden in der 3. Klasse nicht unterrichtet; fasse die beiden Summanden zusammen, bevor 3000 subtrahiert wird.","fill","Umstellen von Termen mit Vorzeichen zur Vermeidung negativer Zwischenwerte",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"Klammere den gemeinsamen Faktor 7 aus: (36 + 64) × 7 = 100 × 7 = 700. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Anwendung des Distributivgesetzes zur Bildung einer runden Zahl",null],[1,"Ein Tablet kostet $4280. Kelvin hat $1895 gespart und seine jüngere Schwester hat $1460 gespart. Wenn sie ihr Erspartes zusammenlegen, um dieses Tablet zu kaufen, wie viel Geld fehlt ihnen dann noch? (Schreibe einen Gesamtausdruck mit Klammern)","$925",[],"Noch fehlender Betrag: 4280 - (1895 + 1460) = 4280 - 3355 = 925 (Dollar)\nIhnen fehlen noch $925. | Bewertungshinweis: Die Aufgabe verlangt Klammern; wiederholte Subtraktion ohne Klammern verliert gemäß HK-Bewertungsstandard die Methodenpunkte.","word","Klammern zwingend erforderlich; Berechnen des Fehlbetrags nach Zusammenlegen der Ersparnisse",null],[2,"Sportschuhe kosteten ursprünglich $385 pro Paar und sind jetzt im Angebot für $298 pro Paar. Das Basketballteam kauft 6 Paar Sportschuhe. Wie viel ist es insgesamt billiger? (Schreibe einen Ausdruck mit Klammern)","$522",[],"Insgesamt gesparter Betrag: (385 - 298) × 6 = 87 × 6 = 522 (Dollar)\nEs ist insgesamt um $522 billiger. | Bewertungshinweis: Ausdruck (385 - 298) × 6 (1 Punkt), Rechnung und Antwortsatz (2 Punkte); den Gesamtangebotspreis 298 × 6 zu berechnen ergibt 0 Punkte.","word","Preisunterschied mal Menge (wie viel billiger); Klammern erforderlich",null],[1,"Ein Keramikbecher kostet $58. Ein Wasserkocher kostet $45 weniger als 4 Keramikbecher. Wie viel kostet der Wasserkocher?","$187",[],"Preis des Wasserkochers: 58 × 4 - 45 = 232 - 45 = 187 (Dollar)\nDer Wasserkocher kostet $187. | Bewertungshinweis: Punkte für den richtigen Ausdruck und das richtige Ergebnis vergeben.","word","Gemischte Multiplikation und Subtraktion (Vielfaches minus Differenz)",null],[2,"In einer Kiste Orangen sind 54 Orangen, das sind 38 mehr als in einer Kiste Honigmelonen. Ein Obstgeschäft kauft 7 Kisten Honigmelonen. Wie viele Honigmelonen sind es insgesamt?","112",["266","378","644"],"In einer Kiste Orangen sind 38 mehr als in einer Kiste Honigmelonen, also hat eine Kiste Honigmelonen weniger: 54 - 38 = 16 Melonen. 7 Kisten haben 16 × 7 = 112 Melonen. | Bewertungshinweis: Punkte für 112 vergeben; die Ablenkungsantwort 644 = (54 + 38) × 7 prüft die Falle „„mehr“ sehen und sofort addieren“.","mc","Umgekehrter Vergleich kombiniert mit Multiplikation",null],[1,"Eine Schulaula ist in 5 Bereiche unterteilt, mit je 125 Sitzplätzen in jedem Bereich. Am Elternabend bleiben 48 Sitzplätze in der Aula leer. Wie viele Eltern sind in der Aula?","577 Eltern",[],"Anzahl der Eltern: 125 × 5 - 48 = 625 - 48 = 577 (Eltern)\nEs sind 577 Eltern in der Aula. | Bewertungshinweis: Punkte für richtigen Ausdruck, richtige Zahl und richtige Einheit vergeben.","word","Erst multiplizieren, dann subtrahieren, um besetzte Plätze zu finden",null],[2,"Ein Modellauto kostet $95 und ist damit $25 billiger als ein Plüschtier. Ein Geschenkeladen verkauft im Durchschnitt 5 Plüschtiere pro Tag. Wie viel nimmt der Laden in einer Woche durch den Verkauf von Plüschtieren ein? $______","4200",[],"Ein Modellauto ist $25 billiger als ein Plüschtier, also kostet ein Plüschtier mehr: 95 + 25 = $120. Eine Woche hat 7 Tage, daher beträgt der Gesamtumsatz 120 × 5 × 7 = $4200. | Bewertungshinweis: Häufige Fehler sind 95 - 25 zu rechnen oder zu vergessen, dass eine Woche 7 Tage hat.","fill","Umgekehrter Vergleich plus versteckte Angabe (7 Tage in einer Woche)",null],[3,"Wenn ♥ - 18 + 35 = 82, was ist ♥?","65",["47","99","135"],"Rechne rückwärts: 82 - 35 = 47; 47 + 18 = 65. Probe: 65 - 18 + 35 = 47 + 35 = 82. | Bewertungshinweis: Punkte für 65 vergeben.","mc","Rückwärtsrechnen zum Lösen einer Symbolgleichung",null],[3,"Softdrinks kosten in einem Supermarkt $9 pro Dose, mit der Aktion „3 kaufen, 1 gratis“. Papa möchte 12 Dosen Softdrink bekommen. Wie viel muss er mindestens bezahlen? $______","81",[],"Jedes „3 kaufen, 1 gratis“-Paket liefert 4 Dosen. 12 ÷ 4 = 3 Pakete, und Papa bezahlt nur für 3 Dosen pro Paket, also bezahlt er für 3 × 3 = 9 Dosen: 9 × 9 = $81. | Bewertungshinweis: 9 × 12 = 108 oder das Abziehen von nur 1 Dose (99) ergibt 0 Punkte.","fill","Gruppierungslogik bei „N kaufen, 1 gratis“-Aktionen",null],[1,"(145 + 55) × 6 = ?","1200",[],"Rechne zuerst die Klammer aus: 145 + 55 = 200; dann mit 6 multiplizieren: 200 × 6 = 1200. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Addition in Klammern gefolgt von einstelliger Multiplikation",null],[1,"1800 - (1120 + 295) = ?","385",[],"Rechne zuerst die Klammer aus: 1120 + 295 = 1415; dann subtrahieren: 1800 - 1415 = 385. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Subtraktion mit zuerst auszuwertender Klammer",null],[1,"Jeder Karton Kekse enthält 8 Schachteln und jede Schachtel enthält 15 Kekse. Ein Supermarkt kauft 5 Kartons Kekse. Wie viele Kekse sind es insgesamt?","600 Kekse",[],"Gesamtzahl der Kekse: 15 × 8 × 5 = 15 × 40 = 600 (Kekse)\nEs sind insgesamt 600 Kekse. | Bewertungshinweis: Punkte für den richtigen Ausdruck vergeben; das Zusammenfassen von 8 × 5 = 40 erleichtert das Kopfrechnen.","word","Wiederholte Multiplikation zur Bestimmung der Gesamtanzahl",null],[2,"In einem Supermarkt kosten 6 Dosen Frühstücksfleisch zusammen $138. Mama kauft 4 Dosen desselben Frühstücksfleischs. Wie viel muss sie insgesamt bezahlen?","$92",[],"Zu zahlender Gesamtbetrag: 138 ÷ 6 × 4 = 23 × 4 = 92 (Dollar)\nSie muss insgesamt $92 bezahlen. | Bewertungshinweis: Ausdruck 138 ÷ 6 × 4 (1 Punkt), Rechnung und Antwortsatz (2 Punkte).","word","Dreisatz: Zuerst Einzelpreis berechnen, dann multiplizieren",null]],"MATH-P3-12-MONEY3":[[2,"Ein Nachmittagsmenü in einem Schnellrestaurant kostet $42. Es gibt ein Sonderangebot: „Ein Menü kaufen und das zweite zum halben Preis bekommen“. Sonia und ihre Cousine kaufen zusammen 2 Nachmittagsmenüs. Wie viel müssen sie insgesamt bezahlen? $______","63",[],"Das erste Menü kostet $42 und das zweite zum halben Preis kostet 42 ÷ 2 = $21. Gesamtkosten = 42 + 21 = $63. | Bewertungshinweis: Nur den halben Preis ($21) oder 42 × 2 = $84 anzugeben ergibt 0 Punkte.","fill","Aktionslogik „Zweiter Artikel zum halben Preis“",null],[1,"(a) 2 $50-Scheine können gegen ______ $5-Münzen eingetauscht werden; (b) 1 $1000-Schein kann gegen ______ $20-Scheine eingetauscht werden.","(a) 20; (b) 50",[],"(a) 50 × 2 = $100 und 100 ÷ 5 = 20 Münzen; (b) 1000 ÷ 20 = 50 Scheine. | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Wechseln von Banknoten mit hohem Wert",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 sind ______ mal 1/12; (b) 9 mal 1/9 ergeben die ganze Zahl ______.","(a) 7; (b) 1",[],"7/12 besteht aus 7 Teilen zu je 1/12; ein Bruch, dessen Zähler gleich seinem Nenner ist, 9/9, ergibt 1. | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Konzept von Stammbrüchen",null],[2,"Das Rechteck rechts ist in 10 gleiche Teile unterteilt, von denen 3 Teile schattiert sind. Welcher Bruchteil der ganzen Figur ist „nicht schattiert (weiß)“? ______ (Gib deine Antwort als Bruch an)","7/10",[],"Es gibt insgesamt 10 gleiche Teile und 3 Teile sind schattiert. Gefragt ist der weiße (nicht schattierte) Teil: 10 - 3 = 7 Teile, also 7/10 der ganzen Figur. | Bewertungshinweis: Die Frage falsch zu lesen und den schattierten Bruch 3/10 anzugeben ergibt 0 Punkte.","fill","Nach dem nicht schattierten Teil statt nach dem schattierten Teil fragen",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"In welcher der folgenden Abbildungen stellt der schattierte Teil 1/3 der ganzen Figur dar?","Abbildung B",["Abbildung A","Abbildung C","Abbildung D"],"Ein Bruch setzt voraus, dass das Ganze in gleich große Teile geteilt ist. Nur Abbildung B ist in 3 gleiche Teile geteilt, von denen 1 Teil schattiert ist. | Bewertungshinweis: Punkte für Abbildung B vergeben.","mc","Bedingung gleicher Teile für einen gültigen Bruch",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"In einer Schublade liegen 5 Sternaufkleber und 8 Mondaufkleber. Welcher Bruchteil aller Aufkleber sind Sternaufkleber? ______ (Gib deine Antwort als Bruch an)","5/13",[],"Insgesamt sind es 5 + 8 = 13 Aufkleber, also machen Sternaufkleber 5/13 aller Aufkleber aus. | Bewertungshinweis: 8 als Nenner zu verwenden (5/8) ergibt 0 Punkte.","fill","Teil einer Gesamtmenge (Summe bilden, um den Nenner zu finden)",null],[1,"Welcher der folgenden Bruchvergleiche ist richtig?","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"Bei Brüchen mit gleichem Zähler gilt: Je kleiner der Nenner, desto größer der Bruch, also ist 3/5 > 3/11 richtig. Die Ungleichheitszeichen in den anderen drei Optionen sind alle umgekehrt. | Bewertungshinweis: Punkte für 3/5 > 3/11 vergeben.","mc","Gleicher Zähler: Größerer Nenner bedeutet kleinerer Bruch",null],[1,"Ordne die folgenden Brüche der Größe nach, beginnend mit dem kleinsten (alles muss korrekt sein): 4/7, 4/11, 4/5","4/11 < 4/7 < 4/5",[],"Die Zähler sind alle gleich (4). Je größer der Nenner, desto kleiner der Bruch, also 4/11 < 4/7 < 4/5. | Bewertungshinweis: Alles muss korrekt sein.","fill","Ordnen von Brüchen mit gleichem Zähler; Alles-oder-nichts-Bewertung",null],[2,"Setze eine passende ganze Zahl in die Klammer ein, sodass „5 / ( ___ ) > 5 / 9“ stimmt (es muss ein echter Bruch sein): ______","6, 7 oder 8 (eine davon)",[],"Bei gleichem Zähler 5 muss der Nenner kleiner als 9 sein, damit der Bruch größer als 5/9 ist. Damit es ein echter Bruch bleibt, muss der Nenner größer als 5 sein, also sind 6, 7 oder 8 alle gültig. | Bewertungshinweis: Punkte für 6, 7 oder 8 vergeben; Zahlen >= 9 ergeben 0 Punkte.","fill","Bestimmen eines gültigen Nenners für Brüche mit gleichem Zähler",null],[1,"Die beiden gleich langen Papierstreifen unten stellen dasselbe Ganze dar. Schreibe den gleichwertigen Bruch anhand der schattierten Teile: 4/6 = ( ___ ) / 3.","2",[],"Die schattierten Längen der beiden Streifen sind gleich groß: Der obere Streifen zeigt 4/6 und der untere Streifen zeigt 2/3, also 4/6 = 2/3. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Erkennen gleichwertiger Brüche anhand von Streifendiagrammen",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"Ein Blumenladen hat 24 Tulpen, von denen 5/8 rot sind. Wie viele rote Tulpen sind es? ______","15",[],"Teile 24 Tulpen in 8 gleiche Gruppen: 24 ÷ 8 = 3 Tulpen pro Gruppe. Rote Tulpen bilden 5 Gruppen: 3 × 5 = 15 Tulpen. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Bestimmen eines Bruchteils einer Menge",null],[3,"Eine Schachtel Pralinen enthält 20 Stück. Dunkle Pralinen machen 2/5 der ganzen Schachtel aus und weiße Pralinen machen 3/4 „vom Rest“ aus. Wie viele weiße Pralinen sind es? ______","9",[],"Dunkle Pralinen: 20 ÷ 5 × 2 = 8 Stück. Übrige Pralinen: 20 - 8 = 12 Stück. Weiße Pralinen sind 3/4 vom Rest: 12 ÷ 4 × 3 = 9 Stück. | Bewertungshinweis: 3/4 von 20 zu berechnen (15 Stück), indem „vom Rest“ übersehen wird, ergibt 0 Punkte.","fill","Zweistufige Falle „Bruchteil vom Rest“",null],[3,"Marcus hat 1/2 seiner Pizza gegessen und Chloe hat ebenfalls 1/2 ihrer Pizza gegessen. Müssen die Mengen an Pizza, die sie gegessen haben, gleich groß sein?","Nicht unbedingt; es hängt davon ab, ob die beiden ursprünglichen Pizzen gleich groß waren",["Ja, sie müssen gleich groß sein, weil 1/2 = 1/2","Marcus hat mehr gegessen","Chloe hat mehr gegessen"],"Ein Bruch stellt einen Teil eines Ganzen dar. Wenn die beiden ursprünglichen Pizzen (die Ganzen) unterschiedlich groß sind, unterscheidet sich auch 1/2 jeder Pizza in der tatsächlichen Größe. | Bewertungshinweis: Zentrale Verständnisfrage aus dem HK-Grundschullehrplan zu Brüchen verschiedener Ganzer.","mc","Gleiche Bruchteile verschiedener Ganzer können nicht direkt in ihrer Größe verglichen werden",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"Beim Addieren gleichnamiger Brüche bleibt der Nenner 11 unverändert und die Zähler werden addiert: 3 + 2 + 4 = 9, ergibt 9/11. | Bewertungshinweis: Die Nenner zu addieren (9/33) ergibt 0 Punkte.","fill","Addieren gleichnamiger Brüche (Nenner niemals addieren)",null],[2,"Ein älterer Bruder hat eine Pizza gekauft, um sie mit seiner jüngeren Schwester zu teilen. Sie aßen „jeder“ 2/7 der Pizza. Welcher Bruchteil der Pizza ist übrig?","3/7 einer Pizza",[],"„Jeder aß 2/7“ bedeutet, 2/7 zweimal zu subtrahieren.\nÜbrige Pizza: 1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7 (einer Pizza)\nEs sind 3/7 der Pizza übrig. | Bewertungshinweis: 2/7 nur einmal zu subtrahieren („jeder“ übersehen) ergibt 0 Punkte.","word","Subtraktion gleichnamiger Brüche von 1 Ganzem; verstecktes „jeder“ (zwei Portionen)",null],[1,"13/15 - 6/15 = ?","7/15",[],"Lasse den gemeinsamen Nenner 15 unverändert und subtrahiere die Zähler: 13 - 6 = 7, ergibt 7/15. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Subtraktion gleichnamiger Brüche",null],[1,"Hayden ist 5/12 Stunde gejoggt und ist danach 7/12 Stunde Seil gesprungen. Wie viele Stunden hat er insgesamt Sport gemacht?","1 Stunde",[],"Gesamte Sportzeit: 5/12 + 7/12 = 12/12 = 1 (Stunde)\nEr hat insgesamt 1 Stunde Sport gemacht. | Bewertungshinweis: 12/12 muss für volle Punktzahl zu 1 Stunde vereinfacht werden.","word","Summe von Brüchen gleich 1 ganzer Stunde",null]],"MATH-P3-08-MMKM":[[2,"Einheitenumrechnung: (a) 6 km 35 m = ______ m; (b) 4 kg 8 g = ______ g; (c) 70 mm = ______ cm.","(a) 6035; (b) 4008; (c) 7",[],"1 km = 1000 m, also 6000 + 35 = 6035 m; 1 kg = 1000 g, also 4000 + 8 = 4008 g; 1 cm = 10 mm, also 70 ÷ 10 = 7 cm. | Bewertungshinweis: 1 Punkt pro Lücke; 635 bei (a) oder 408 bzw. 48 bei (b) ergibt 0 Punkte.","fill","Falle mit inneren Nullen als Platzhalter bei Umrechnungen zur Basis 1000",null],[1,"Fülle die Lücken mit den passenden Maßeinheiten (mm / cm / m / km / g / kg) aus:\n(a) Die Dicke einer $10-Münze beträgt etwa 3 ______;\n(b) Die Gesamtlänge der Hongkong-Zhuhai-Macao-Brücke beträgt etwa 55 ______;\n(c) Das Gewicht eines Schülers der 3. Klasse beträgt etwa 28 ______.","(a) mm; (b) km; (c) kg",[],"Die Dicke einer Münze ist sehr klein und wird in Millimetern (mm) gemessen; die Länge einer Meeresbrücke wird in Kilometern (km) gemessen; das Gewicht eines Schülers wird in Kilogramm (kg) gemessen. | Bewertungshinweis: 1 Punkt pro Lücke; es müssen Standard-Metrikeinheiten verwendet werden.","fill","Alltagsverständnis für Maßeinheiten",null],[2,"Welche der folgenden Längen ist die längste?","3 km 450 m",["3 km 45 m","3405 m","345 m"],"Rechne alle zum Vergleichen in Meter um: 3 km 45 m = 3045 m; 3405 m = 3405 m; 3 km 450 m = 3450 m; 345 m = 345 m. Somit ist 3 km 450 m die längste Strecke. | Bewertungshinweis: Punkte für 3 km 450 m vergeben.","mc","Vergleich von Längen in gemischten Einheiten",null],[2,"Betrachte das Lineal-Diagramm (jeder große Teilstrich entspricht 1 cm; jeder kleine Teilstrich entspricht 1 mm):\n(a) Der Textmarker ist ______ mm lang; (b) Die Büroklammer ist ______ mm kürzer als der Textmarker.","(a) 72; (b) 45",[],"Länge des Textmarkers = 82 - 10 = 72 mm; Länge der Büroklammer = 82 - 55 = 27 mm; Unterschied = 72 - 27 = 45 mm. | Bewertungshinweis: 1 Punkt pro Lücke; wer vergisst, den Startpunkt abzuziehen, oder in cm antwortet, erhält 0 Punkte.","fill","Startpunkt ungleich null auf dem Lineal; Umrechnen von cm-Skala in mm",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"Textmarker","startMm":10,"endMm":82},{"name":"Büroklammer","startMm":55,"endMm":82}]}],[1,"Welches Messwerkzeug eignet sich am besten, um die Dicke eines Radiergummis genau zu messen?","Zentimeterlineal",["Messrad","Maßband","Meterstab"],"Ein Radiergummi ist nur wenige bis etwas über zehn Millimeter dick. Ein Zentimeterlineal hat feine Millimetereinteilungen und eignet sich am besten. | Bewertungshinweis: Punkte für Zentimeterlineal vergeben.","mc","Auswahl des richtigen Messwerkzeugs für geringe Dicke",null],[1,"Betrachte die Streckenkarte (in km): Es gibt zwei Wege von der Wohnsiedlung zum Schwimmbad — über die Bushaltestelle (4 km + 5 km) oder über den Park (6 km + 4 km). Papa fährt von der Wohnsiedlung zum Schwimmbad. Die kürzeste Strecke beträgt ______ km.","9",[],"Über Bushaltestelle: 4 + 5 = 9 km; über Park: 6 + 4 = 10 km; die kürzeste Strecke beträgt 9 km. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Vergleich mehrerer Streckenrouten zum Finden des kürzesten Wegs",{"kind":"route_distance_map","nodes":["Wohnsiedlung","Bushaltestelle","Park","Schwimmbad"],"edges":[["Wohnsiedlung","Bushaltestelle",4],["Bushaltestelle","Schwimmbad",5],["Wohnsiedlung","Park",6],["Park","Schwimmbad",4]]}],[1,"(a) 8 m 60 cm = ______ cm; (b) 35 km = ______ m.","(a) 860; (b) 35000",[],"1 m = 100 cm, also 800 + 60 = 860 cm; 1 km = 1000 m, also 35 × 1000 = 35000 m. | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Umrechnung zusammengesetzter Einheiten (m und cm) und km in einzelne Einheiten",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g (alles muss korrekt sein)","5, 84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g. | Bewertungshinweis: Alles muss korrekt sein.","fill","Umrechnung einer einzelnen Gewichtseinheit in zusammengesetzte Einheiten",null],[1,"Eine Papaya wiegt 1680 g. Sie ist 1450 g leichter als eine Wassermelone. Wie viel Gramm wiegt die Wassermelone?","3130 g",[],"Die Papaya ist leichter als die Wassermelone, also ist die Wassermelone schwerer.\nGewicht der Wassermelone: 1680 + 1450 = 3130 (g)\nDie Wassermelone wiegt 3130 g. | Bewertungshinweis: Beim Wort „leichter“ sofort zu subtrahieren ergibt 0 Punkte.","word","Umgekehrter Gewichtsvergleich (leichter als)",null],[3,"Betrachte das Diagramm der Waage im Gleichgewicht. Jede Birne wiegt ______ g.","120",[],"Gesamtmasse der Gewichte = 200 + 100 + 50 + 10 = 360 g; jede Birne wiegt 360 ÷ 3 = 120 g. | Bewertungshinweis: Das Gesamtgewicht 360 g ohne Division durch 3 anzugeben ergibt 0 Punkte.","fill","Addieren von Gewichten auf einer Waage und anschließendes Teilen für das Einzelgewicht",{"kind":"balance_scale","left":[{"item":"Birne","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"Laut dem Diagramm der Waage im Gleichgewicht entspricht das Gewicht von 1 ▲ dem Gewicht von ______ ■.","4",[],"2 ▲ = 8 ■, also 1 ▲ = 8 ÷ 2 = 4 ■. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Gleichgewichtsersetzung mit Symbolen auf einer Waage",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"Eine Blechdose mit Mondkuchen wiegt (einschließlich der Dose) 1 kg 250 g auf einer Waage. Wenn die leere Dose 380 g wiegt, beträgt das Nettogewicht der Mondkuchen darin ______ g.","870",[],"1 kg 250 g = 1250 g; Nettogewicht der Mondkuchen = 1250 - 380 = 870 g. | Bewertungshinweis: Zusammengesetzte Einheiten vor dem Subtrahieren zuerst in Gramm umrechnen.","fill","Bruttogewicht minus Leergewicht des Behälters",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL; (b) 3 L 40 mL = ______ mL; (c) 2007 mL = ______ L ______ mL.","(a) 8005; (b) 3040; (c) 2, 7",[],"1 L = 1000 mL. (a) 8000 + 5 = 8005; (b) 3000 + 40 = 3040; (c) 2007 = 2000 + 7 = 2 L 7 mL. | Bewertungshinweis: Jeder Teil muss vollständig richtig sein; 805 oder 85 bei (a) ergibt 0 Punkte.","fill","Doppelte innere Nullen bei der Umrechnung von L in mL",null],[1,"Fülle die Lücken mit den passenden Hohlmaßen (L / mL) aus:\n(a) Eine Packung Zitronentee enthält etwa 250 ______;\n(b) Das Fassungsvermögen eines Haushaltssuppentopfs beträgt etwa 4 ______;\n(c) Das Fassungsvermögen eines Wasserkochers beträgt etwa 2000 ______.","(a) mL; (b) L; (c) mL",[],"Ein Getränkekarton wird in mL gemessen; ein Suppentopf fasst etwa 4 L; 2000 mL entsprechen 2 L, was zu einem Wasserkocher passt (2000 L wäre viel zu groß). | Bewertungshinweis: 1 Punkt pro Lücke; bei (c) wird absichtlich 2000 verwendet, um das Zusammenspiel von Zahl und Einheit zu prüfen.","fill","Standard-Hohlmaße (L / mL) mit Zahlen-Einheiten-Verständnis",null],[1,"Welcher der folgenden Alltagsbehälter hat ein Fassungsvermögen von mehr als 1 L?","Badezimmereimer",["Kaffeetasse","Getränkedose","Reisschüssel"],"Eine Kaffeetasse, eine Getränkedose (etwa 330 mL) und eine Reisschüssel fassen alle weniger als 1 L; ein Badezimmereimer fasst etwa 8–10 L, also mehr als 1 L. | Bewertungshinweis: Punkte für Badezimmereimer vergeben.","mc","Alltagsverständnis für den Vergleich mit 1 L Fassungsvermögen",null],[1,"Betrachte das Diagramm des 500 mL-Messbechers (jeder große Teilstrich entspricht 100 mL, unterteilt in 2 kleine Teilstriche zu je 50 mL). Im Messbecher befinden sich ______ mL Wasser.","350",[],"300 mL plus 1 kleiner Teilstrich (50 mL) = 350 mL. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Ablesen kleiner Skalenteilungen auf einem Messbecher",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"Ein Krug und eine Thermoskanne werden jeweils bis zum Rand mit Wasser gefüllt und das gesamte Wasser wird in Messbecher gegossen. Der Unterschied im Fassungsvermögen zwischen dem Krug und der Thermoskanne beträgt ______ mL.","750",[],"Fassungsvermögen des Krugs = 1400 mL; Fassungsvermögen der Thermoskanne = 650 mL; Unterschied = 1400 - 650 = 750 mL. | Bewertungshinweis: Auf die unterschiedlichen Höchstwerte und Skalenabstände der beiden Messbecher achten.","fill","Subtrahieren von Messwerten zweier Messbecher mit unterschiedlichen Skalen",{"kind":"measuring_cup_compare","cupA":{"name":"Krug","maxMl":2000,"waterMl":1400},"cupB":{"name":"Thermoskanne","maxMl":1000,"waterMl":650}}],[1,"Ein großer Eimer wird bis zum Rand mit Wasser gefüllt und das gesamte Wasser wird in zwei 2 L-Messbecher gegossen. Der erste Messbecher ist vollständig gefüllt und der Wasserstand im zweiten Becher erreicht die Marke 800 mL. Das Fassungsvermögen des großen Eimers beträgt ______ mL.","2800",[],"2 L = 2000 mL; 2000 + 800 = 2800 mL. | Bewertungshinweis: „2 L 800 mL“ zu antworten, statt wie verlangt in die einzelne Einheit „mL“ umzurechnen, führt zu Punktabzug.","fill","Gesamtfassungsvermögen über mehr als einen Messbecher",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 L Fruchtsaft kann 4 identische Gläser vollständig füllen. Das Fassungsvermögen jedes Glases beträgt ______ mL.","250",[],"1 L = 1000 mL; 1000 ÷ 4 = 250 mL. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Gleichmäßiges Aufteilen eines Fassungsvermögens von 1 L",null],[3,"Becher P, der ein Fassungsvermögen von „weniger als 1 L“ hat, wird mit Wasser gefüllt und das gesamte Wasser wird in einen leeren Krug Q gegossen. Krug Q ist danach immer noch nicht voll. Welche der folgenden Schlussfolgerungen „muss richtig sein“?","Das Fassungsvermögen von Becher P ist kleiner als das von Krug Q",["Das Fassungsvermögen von Krug Q ist größer als 1 L","Das Fassungsvermögen von Krug Q ist kleiner als 1 L","Becher P und Krug Q haben das gleiche Fassungsvermögen"],"Da das gesamte Wasser aus P den Krug Q nicht füllen kann, muss das Fassungsvermögen von Q größer sein als das von P (P ist also kleiner). Q könnte jedoch 800 mL (weniger als 1 L) oder 1500 mL (mehr als 1 L) fassen, daher ist kein Vergleich mit 1 L sicher. | Bewertungshinweis: Klassische anspruchsvolle Logik-Falle.","mc","Logische Schlussfolgerung, wenn ein Behälter nicht gefüllt wird",null],[1,"Eine Flasche Orangensaft enthält 2 L. Ethan hat 450 mL davon getrunken. Wie viele Milliliter Orangensaft sind noch in der Flasche?","1550 mL",[],"2 L = 2000 mL.\nÜbriger Orangensaft: 2000 - 450 = 1550 (mL)\nEs sind noch 1550 mL Orangensaft in der Flasche. | Bewertungshinweis: 2 L nicht in 2000 mL umzurechnen und 450 - 2 zu rechnen ergibt 0 Punkte.","word","Vereinheitlichen von L und mL vor dem Subtrahieren",null]],"MATH-P3-09-TIME24":[[1,"Wenn der Sekundenzeiger auf einem Zifferblatt 60 kleine Teilstriche (1 volle Umdrehung) weiterwandert, wie viel Zeit ist dann vergangen?","1 Minute",["1 Sekunde","1 Stunde","60 Minuten"],"1 kleiner Teilstrich beim Sekundenzeiger entspricht 1 Sekunde, also sind 60 kleine Teilstriche gleich 60 Sekunden = 1 Minute. | Bewertungshinweis: Punkte für 1 Minute vergeben.","mc","1 volle Umdrehung des Sekundenzeigers entspricht 1 Minute",null],[1,"Cyrus begann seine Schnürsenkel zu binden, als die Stoppuhr `00:14` anzeigte, und war fertig, als sie `00:41` anzeigte. Er brauchte ______ Sekunden, um seine Schnürsenkel zu binden.","27",[],"41 - 14 = 27 Sekunden. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Vergangene Sekunden auf einer Stoppuhr",null],[1,"Welche der folgenden Uhrzeiten entspricht `21:08` im 24-Stunden-Format?","9:08 Uhr abends",["9:08 Uhr morgens","1:08 Uhr nachmittags","11:08 Uhr abends"],"21 - 12 = 9, und da es abends ist, entspricht es 9:08 Uhr abends. | Bewertungshinweis: Punkte für 9:08 Uhr abends vergeben.","mc","Umrechnung vom 24-Stunden-Format in das 12-Stunden-Format",null],[2,"Schreibe die folgenden Uhrzeiten im „24-Stunden-Format“ (alles muss korrekt sein):\n(a) 4:05 Uhr nachmittags = ______;\n(b) 12:25 Uhr nachts (nach Mitternacht) = ______;\n(c) 12:30 Uhr mittags = ______.","(a) 16:05; (b) 00:25; (c) 12:30",[],"Addiere 12 zu 4 Uhr nachmittags, um 16:05 zu erhalten; 12:25 Uhr nachts nach Mitternacht wird im 24-Stunden-Format als 00:25 geschrieben; 12:30 Uhr mittags bleibt 12:30, ohne 12 zu addieren. | Bewertungshinweis: Alles muss korrekt sein; 12:25 bei (b) oder 24:30 bzw. 00:30 bei (c) ergibt 0 Punkte.","fill","Umrechnung von Mitternacht 00:xx und Mittag 12:xx; Alles-oder-nichts-Bewertung",null],[1,"Eine Gemeindebibliothek ist von `09:30` bis `20:30` Uhr geöffnet. Wie viele Stunden ist die Bibliothek an einem Tag geöffnet? ______ Stunden","11",[],"20:30 minus 09:30 = 11 Stunden. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Gesamtöffnungszeit über den Mittag hinweg",null],[1,"Die Abfahrtszeiten der Fähre von Central nach Lamma Island sind: `07:15, 07:45, 08:15, 08:45`. Eine Fähre fährt alle ______ Minuten ab. Die nächste Fähre fährt um ______ Uhr ab (gib deine Antwort im 24-Stunden-Format an).","30, 09:15",[],"Aufeinanderfolgende Fähren liegen 30 Minuten auseinander; 08:45 plus 30 Minuten ergibt 09:15. | Bewertungshinweis: 1 Punkt pro Lücke; die 24-Stunden-Zeit muss 4-stellig angegeben werden (09:15).","fill","Fährfahrplan mit festem Takt",null],[2,"Der Fahrplan des Flughafenbusses lautet: `19:46, 20:20, 21:18, 22:05, 23:02`.\n(a) Der Abstand zwischen den Bussen um `21:18` und `22:05` beträgt ______ Minuten;\n(b) Papa kommt um 9:25 Uhr abends an der Bushaltestelle an. Er muss mindestens ______ Minuten auf den nächsten Bus warten.","(a) 47; (b) 40",[],"(a) Von 21:18 bis 22:00 sind es 42 Minuten, plus 5 Minuten ergibt 47 Minuten; (b) 9:25 Uhr abends ist 21:25, also hat Papa den Bus um 21:18 verpasst und muss auf den Bus um 22:05 warten: 35 + 5 = 40 Minuten. | Bewertungshinweis: 1 Punkt pro Lücke; für (b) ins 24-Stunden-Format umrechnen und erkennen, dass der Bus um 21:18 bereits abgefahren ist.","fill","Busfahrplan-Intervall über die volle Stunde und Wartezeitberechnung",null],[2,"Ein Film dauert 1 Stunde und 50 Minuten und endet um `15:20` Uhr. Um wie viel Uhr begann der Film im 12-Stunden-Format (Tageszeit angeben)? ______ (Alles muss korrekt sein)","1:30 Uhr nachmittags",[],"15:20 minus 1 Stunde 50 Minuten = 13:30, das entspricht 1:30 Uhr nachmittags im 12-Stunden-Format. | Bewertungshinweis: Alles muss korrekt sein; das Weglassen von „nachmittags“ oder das Nicht-Umrechnen ins 12-Stunden-Format ergibt 0 Punkte.","fill","Rückwärtsrechnen zum Finden der Startzeit im 12-Stunden-Format",null],[3,"Ein Nachtbus fährt um `23:35` Uhr aus der Stadt ab und die Fahrt dauert 50 Minuten. Um wie viel Uhr kommt der Bus an der Endhaltestelle an? ______ (Gib deine Antwort im 24-Stunden-Format an)","00:25",[],"23:35 plus 25 Minuten erreicht Mitternacht 00:00, plus die verbleibenden 25 Minuten ergibt 00:25. | Bewertungshinweis: 24:25 zu schreiben ergibt nach der 24-Stunden-Konvention (00:00–23:59) 0 Punkte.","fill","Zeitberechnung im 24-Stunden-Format über Mitternacht hinweg",null],[1,"(a) 2026 ist ein Gemeinjahr. Der Februar dieses Jahres hat ______ Tage; (b) Der erste Tag jeder Woche ist ______.","(a) 28; (b) Sonntag",[],"Der Februar hat in einem Gemeinjahr 28 Tage; im Lehrplan von Hongkong ist der erste Tag der Woche der Sonntag. | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Gemeinjahr vs. Schaltjahr und erster Tag der Woche",null]],"MATH-P3-13-PARALLEL":[[1,"Welche der Großbuchstaben `E  H  K  M  V  Z` enthalten „parallele Linien“? ______ (Alles muss korrekt sein)","E, H, M, Z",[],"E hat drei parallele waagerechte Linien; H hat zwei parallele senkrechte Linien; M hat zwei parallele äußere Seiten; Z hat eine parallele obere und untere Linie; K und V haben keine parallelen Linien. | Bewertungshinweis: Alles muss korrekt sein.","fill","Erkennen paralleler Linien in Buchstaben; Alles-oder-nichts-Bewertung",null]],"MATH-P3-15-TRIS":[[1,"Ein 24 cm langer Wollfaden wird in drei gleich lange Stücke geschnitten. Wenn man diese drei Stücke an den Enden zusammenlegt, welche Art von Dreieck entsteht?","Gleichseitiges Dreieck",["Rechtwinkliges Dreieck","Unregelmäßiges Dreieck","Gleichschenklig-rechtwinkliges Dreieck"],"Durch das Teilen in 3 gleiche Stücke entstehen drei Seiten von je 8 cm. Ein Dreieck mit drei gleich langen Seiten ist ein gleichseitiges Dreieck. | Bewertungshinweis: Punkte für Gleichseitiges Dreieck vergeben.","mc","Schneiden einer Schnur in drei gleiche Stücke zur Bildung eines Dreiecks",null],[1,"Betrachte die vier Dreiecke.\n(a) Gleichschenklig-rechtwinkliges Dreieck: ______; (b) Unregelmäßiges Dreieck: ______; (c) Gleichseitiges Dreieck: ______.","(a) B; (b) C; (c) A",[],"B hat zwei gleich lange Seiten und einen rechten Winkel; C hat drei Seiten mit lauter verschiedenen Längen; A hat drei gleich lange Seiten. | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Klassifizieren von Dreiecken einschließlich gleichschenklig-rechtwinkliger Dreiecke",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"Welche der folgenden Gruppen von Strohhalmen „kann kein“ Dreieck bilden?","3 cm, 4 cm, 8 cm",["5 cm, 5 cm, 5 cm","4 cm, 6 cm, 7 cm","6 cm, 6 cm, 9 cm"],"Die Summe der beiden kürzeren Seiten eines Dreiecks muss größer sein als die längste Seite. Bei 3 cm, 4 cm, 8 cm gilt 3 + 4 = 7 < 8, also können sie kein Dreieck bilden. | Bewertungshinweis: Punkte für 3 cm, 4 cm, 8 cm vergeben.","mc","Dreiecksungleichung: Summe zweier Seiten > dritte Seite",null],[3,"Wenn man ein Quadrat entlang einer seiner Diagonalen zerschneidet, entstehen zwei Dreiecke welcher Art?","Gleichschenklig-rechtwinklige Dreiecke",["Gleichseitige Dreiecke","Unregelmäßige rechtwinklige Dreiecke","Stumpfwinklige Dreiecke"],"Ein Quadrat hat vier gleich lange Seiten und vier rechte Winkel. Durch das Zerschneiden entlang einer Diagonalen entstehen zwei Dreiecke mit jeweils zwei gleich langen Seiten, die einen rechten Winkel einschließen, also gleichschenklig-rechtwinklige Dreiecke. | Bewertungshinweis: Punkte für Gleichschenklig-rechtwinklige Dreiecke vergeben; das Zerschneiden eines Rechtecks entlang einer Diagonalen ergibt unregelmäßige rechtwinklige Dreiecke.","mc","Zerschneiden eines Vierecks entlang seiner Diagonalen in zwei kongruente Dreiecke",null]],"MATH-P3-14-QUADS2":[[1,"Die Figur rechts ist ein Parallelogramm ABCD mit AB = 7 cm und BC = 5 cm (nicht maßstabsgetreu). Ohne ein Lineal zu benutzen, beträgt die Länge von AD ______ cm und die Länge von CD ______ cm.","5, 7",[],"Gegenüberliegende Seiten eines Parallelogramms sind gleich lang, also ist AD = BC = 5 cm und CD = AB = 7 cm. | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Gegenüberliegende Seiten eines Parallelogramms sind gleich lang",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"Betrachte die folgenden Vierecke (alles muss korrekt sein):\n(a) Alle Parallelogramme: ______;\n(b) Parallelogramme ohne rechte Winkel: ______;\n(c) Viereck mit nur einem Paar paralleler gegenüberliegender Seiten (Trapez): ______.","(a) A, B, C, E; (b) C, E; (c) D",[],"Nach dem inklusiven HK-EDB-System haben Quadrate, Rechtecke und Rauten alle zwei Paare paralleler gegenüberliegender Seiten und sind daher Parallelogramme. Davon haben C und E keine rechten Winkel; Trapez D hat nur ein Paar paralleler gegenüberliegender Seiten. | Bewertungshinweis: Jeder Teil muss vollständig korrekt sein; das Weglassen von Quadrat A, Rechteck B oder Raute E in (a) ergibt 0 Punkte.","fill","Inklusive Hierarchie: Quadrate, Rechtecke und Rauten sind Parallelogramme",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"Ein gleichschenkliges Trapez hat eine obere Grundseite von 4 cm, einen Schenkel von 5 cm und eine untere Grundseite, die 3-mal so lang ist wie die obere Grundseite. Sein anderer Schenkel ist ______ cm lang und seine untere Grundseite ist ______ cm lang.","5, 12",[],"Die beiden Schenkel eines gleichschenkligen Trapezes sind gleich lang, also ist der andere Schenkel 5 cm lang; untere Grundseite = 4 × 3 = 12 cm. | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Gleiche Schenkel eines gleichschenkligen Trapezes plus Vielfaches für die untere Grundseite",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"Die Lehrerin gibt Kylie zwei 8 cm lange Geostreifen und zwei 5 cm lange Geostreifen. Welches Viereck „kann“ sie nicht bilden, indem sie diese vier Geostreifen an den Enden zusammensteckt?","Raute",["Rechteck","Parallelogramm","Drachenviereck"],"Alle vier Seiten einer Raute müssen gleich lang sein, während diese Streifen zwei verschiedene Längen haben (8 cm und 5 cm), sodass keine Raute gebildet werden kann. | Bewertungshinweis: Punkte für Raute vergeben.","mc","Bilden von Vierecken aus 4 Geostreifen",null],[2,"Auf einem 5×5-Geobrett sind die drei Eckpunkte A(1,3), B(3,3) und C(2,1) verbunden, sodass zwei Seiten AB und AC entstehen. Um zwei gerade Linien zu ergänzen und ein Parallelogramm ABDC zu vervollständigen, an welchem Gitterpunkt muss der vierte Eckpunkt D platziert werden? (Waagerecht um dieselbe Anzahl Einheiten verschieben)","(4, 1) (2 Einheiten rechts von C)",[],"Seite AB verläuft 2 Einheiten nach rechts von (1,3) nach (3,3). Die gegenüberliegende Seite CD muss parallel und gleich lang wie AB sein, also ergibt das Verschieben um 2 Einheiten nach rechts von C(2,1) den Punkt D(4,1). | Bewertungshinweis: Punkte für das Einzeichnen von D(4,1) und das Verbinden der Linien mit einem Lineal auf dem Geobrett/Arbeitsblatt vergeben.","fill","Vervollständigen eines Parallelogramm-Eckpunkts auf einem Geobrett / Gitter",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"Ein dreidimensionaler Körper hat insgesamt 7 Flächen. Welcher der folgenden Namen „könnte“ zu ihm passen?","Fünfseitiges Prisma",["Vierseitige Pyramide","Fünfseitige Pyramide","Sechsseitiges Prisma"],"Ein fünfseitiges Prisma hat 5 + 2 = 7 Flächen (eine sechsseitige Pyramide hat ebenfalls 6 + 1 = 7 Flächen). Eine vierseitige Pyramide hat 5 Flächen, eine fünfseitige Pyramide hat 6 Flächen und ein sechsseitiges Prisma hat 8 Flächen. | Bewertungshinweis: Punkte für Fünfseitiges Prisma vergeben.","mc","Erkennen eines Prismas oder einer Pyramide anhand der Gesamtanzahl der Flächen",null],[1,"Ein dreidimensionaler Körper hat insgesamt 8 Flächen: (a) Wenn es eine Pyramide ist, dann ist es eine ______ Pyramide; (b) Wenn es ein Prisma ist, dann ist es ein ______ Prisma.","(a) siebenseitige; (b) sechsseitiges",[],"Anzahl der Grundflächenseiten einer Pyramide = Flächen - 1 = 7 (siebenseitige Pyramide); Anzahl der Grundflächenseiten eines Prismas = Flächen - 2 = 6 (sechsseitiges Prisma). | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Unterscheiden der Flächenzahl-Regeln für Prismen und Pyramiden",null],[1,"Welcher der folgenden dreidimensionalen Körper hat „überhaupt keine gekrümmten Flächen“?","Dreiseitiges Prisma",["Zylinder","Kegel","Kugel"],"Zylinder, Kegel und Kugel haben alle gekrümmte Flächen; ein dreiseitiges Prisma besteht aus 2 Dreiecken und 3 Rechtecken, die alle ebene Flächen sind. | Bewertungshinweis: Punkte für Dreiseitiges Prisma vergeben.","mc","Unterscheiden zwischen gekrümmten Flächen und ebenen Flächen bei 3D-Körpern",null],[1,"Die Grundfläche einer siebenseitigen Pyramide ist ein ______, und sie hat ______ dreieckige Seitenflächen.","Siebeneck, 7",[],"Eine n-seitige Pyramide hat ein n-Eck als Grundfläche und n dreieckige Seitenflächen, also hat eine siebenseitige Pyramide ein Siebeneck als Grundfläche und 7 dreieckige Seitenflächen. | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Bestimmen der Grundflächenform und Seitenflächen einer Pyramide",null],[1,"Ein Quadrat hat ______ Paare paralleler gegenüberliegender Seiten, ______ gleich lange Seiten und ______ rechte Winkel.","2, 4, 4",[],"Ein Quadrat hat 2 Paare paralleler gegenüberliegender Seiten, 4 gleich lange Seiten und 4 rechte Winkel. | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Eigenschaften von Quadraten und Rechtecken",null],[2,"Eine „zylindrische“ Getränkedose wird aufrecht auf ein weißes Blatt Papier gestellt und entlang ihrer Grundfläche umfahren. Welche 2D-Figur wird gezeichnet?","Kreis",["Quadrat","Rechteck","Oval"],"Beide Grundflächen eines Zylinders sind identische Kreise, sodass beim Umfahren des unteren Rands ein Kreis entsteht. | Bewertungshinweis: Punkte für Kreis vergeben.","mc","Herleiten einer 2D-Form durch Umfahren der Grundfläche eines 3D-Körpers",null]],"MATH-P3-16-GRIDMAP":[[2,"Winnie blickte ursprünglich nach Osten. Nachdem sie sich um zwei rechte Winkel nach links gedreht hat, welche Himmelsrichtung liegt dann „hinter ihr“?","Osten",["Süden","Westen","Norden"],"Mit Blick nach Osten führt eine Linksdrehung um 1 rechten Winkel nach Norden; eine Linksdrehung um 2 rechte Winkel (180°) führt nach Westen. Gefragt ist die Richtung hinter ihr: Wenn sie nach Westen blickt, liegt Osten hinter ihr! | Bewertungshinweis: Punkte für Osten vergeben; viele Schülerinnen und Schüler übersehen „hinter ihr“ und wählen fälschlicherweise Westen.","mc","Doppelfalle: Um zwei rechte Winkel nach links drehen und dann nach der Richtung dahinter fragen",null],[2,"Betrachte die Umgebungskarte (Hinweis: Der Nordpfeil zeigt nach „links“!):\n[Obere Reihe: Steg, Brunnen, Minibus-Haltestelle | Mittlere Reihe: Minimarkt, Park, Toilette | Untere Reihe: Taxistand, Schule, Postamt]\n(a) Der Brunnen liegt ______ vom Park;\n(b) Der Minimarkt liegt ______ vom Park;\n(c) Die Toilette liegt ______ vom Park.","(a) östlich; (b) nördlich; (c) südlich",[],"Da der Nordpfeil nach links zeigt (Links = Norden, Rechts = Süden, Oben = Osten, Unten = Westen): Der Brunnen liegt oberhalb des Parks (östlich); der Minimarkt liegt links vom Park (nördlich); die Toilette liegt rechts vom Park (südlich). | Bewertungshinweis: 1 Punkt pro Lücke; anzunehmen, dass „oben Norden ist“, macht jede Antwort falsch!","fill","Neuorientierung der Himmelsrichtungen, wenn Norden nach links zeigt",{"kind":"grid_map_4dir","northArrow":"left","grid":[["Steg","Brunnen","Minibus-Haltestelle"],["Minimarkt","Park","Toilette"],["Taxistand","Schule","Postamt"]]}],[1,"Hillary steht mit Blick nach Süden und ihre jüngere Cousine steht links von ihr. Ihre Cousine steht ______ von Hillary.","östlich",[],"Wenn man nach Süden blickt, liegt Osten links, Westen rechts und Norden hinten. | Bewertungshinweis: Punkte für die richtige Antwort vergeben.","fill","Bestimmen von Himmelsrichtungen links/rechts beim Blick nach Süden",null]],"MATH-P3-17-BARCHART":[[1,"Betrachte das waagerechte Balkendiagramm „Lieblingsprogramme der Schülerinnen und Schüler der 3. Klasse am Tag der offenen Tür“ (jeder Abschnitt steht für 2 Schülerinnen und Schüler): Gesang 12, Theater 24, Zauberei 18, Tanzen 16.\n(a) Die Anzahl der Schülerinnen und Schüler, die Theater mögen, ist ______-mal so groß wie die Anzahl derer, die Gesang mögen;\n(b) ______ mehr Schülerinnen und Schüler mögen Zauberei als Tanzen;\n(c) Insgesamt haben ______ Schülerinnen und Schüler der 3. Klasse abgestimmt.","(a) 2; (b) 2; (c) 70",[],"(a) 24 ÷ 12 = 2-mal; (b) 18 - 16 = 2 Schülerinnen und Schüler; (c) 12 + 24 + 18 + 16 = 70 Schülerinnen und Schüler. | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Waagerechtes Balkendiagramm mit 1 Abschnitt = 2 Personen und Vielfachvergleich",{"kind":"bar_chart","orientation":"horizontal","title":"Lieblingsprogramme der Schülerinnen und Schüler der 3. Klasse am Tag der offenen Tür","unitPerGrid":2,"items":[{"label":"Gesang","value":12},{"label":"Theater","value":24},{"label":"Zauberei","value":18},{"label":"Tanzen","value":16}]}],[2,"Laut dem Säulendiagramm „Beliebteste Reiseziele der Klasse 3C“ (1 Stimme pro Schülerin/Schüler: Japan 10, Südkorea 5, Taiwan 6, Singapur 5):\n(a) Welche beiden Reiseziele haben gleich viele Stimmen? (Alles muss korrekt sein) ______ und ______;\n(b) Wenn die Klasse 3C insgesamt 30 Schülerinnen und Schüler hat, haben an diesem Tag ______ Schülerinnen und Schüler nicht abgestimmt.","(a) Südkorea, Singapur; (b) 4",[],"(a) Südkorea und Singapur haben jeweils 5 Stimmen; (b) Gesamtzahl der Stimmen = 10 + 5 + 6 + 5 = 26 Schülerinnen und Schüler, also haben 30 - 26 = 4 Schülerinnen und Schüler nicht abgestimmt. | Bewertungshinweis: (a) Alles muss korrekt sein; (b) alle 4 Säulen addieren und dann von 30 subtrahieren.","fill","Bestimmen von Abwesenden aus Gesamtzahl minus Stimmen; gleiche Werte (Alles-oder-nichts-Bewertung)",{"kind":"bar_chart","orientation":"vertical","title":"Beliebteste Reiseziele der Klasse 3C","unitPerGrid":1,"items":[{"label":"Japan","value":10},{"label":"Südkorea","value":5},{"label":"Taiwan","value":6},{"label":"Singapur","value":5}]}],[1,"Betrachte das Säulendiagramm „Gestern am Schulkiosk verkaufte Getränke“ (jeder Abschnitt steht für 5 Packungen): Frischmilch 25, Sojamilch 35, Orangensaft 15, Wasser 40.\n(a) Die verkauften Packungen von ______ und ______ ergeben zusammen die Verkaufszahl von Wasser (alles muss korrekt sein);\n(b) Der Unterschied zwischen dem meistverkauften und dem am wenigsten verkauften Getränk beträgt ______ Packungen.","(a) Frischmilch, Orangensaft; (b) 25",[],"(a) Frischmilch (25) + Orangensaft (15) = 40 Packungen, was Wasser (40 Packungen) entspricht; (b) 40 - 15 = 25 Packungen. | Bewertungshinweis: (a) Alles muss korrekt sein.","fill","Säulendiagramm mit 1 Abschnitt = 5 Einheiten und Summe zweier Säulen gleich einer anderen",{"kind":"bar_chart","orientation":"vertical","title":"Gestern am Schulkiosk verkaufte Getränke","unitPerGrid":5,"items":[{"label":"Frischmilch","value":25},{"label":"Sojamilch","value":35},{"label":"Orangensaft","value":15},{"label":"Wasser","value":40}]}],[2,"Die Schulregeln besagen, dass für eine Arbeitsgemeinschaft nur dann eine zusätzliche Gruppe eröffnet wird, wenn die Anmeldezahl „mehr als 15 Schülerinnen und Schüler“ beträgt. Laut Säulendiagramm (jeder Abschnitt steht für 2 Personen): Chor 14, Mathe-Olympiade 18, Schwimmen 15 (7 und ein halber Abschnitt), Tanzen 22. In welchen Arbeitsgemeinschaften wird eine zusätzliche Gruppe eröffnet? (Alles muss korrekt sein)","Mathe-Olympiade, Tanzen",[],"„Mehr als 15 Schülerinnen und Schüler“ schließt Schwimmen mit genau 15 Schülerinnen und Schülern nicht ein. Daher erfüllen nur Mathe-Olympiade (18) und Tanzen (22) die Bedingung. | Bewertungshinweis: Alles muss korrekt sein; Schwimmen (15 Personen) einzubeziehen ergibt 0 Punkte.","fill","„Mehr als 15“ schließt 15 aus; Ablesen halber Abschnitte (1 Abschnitt = 2)",{"kind":"bar_chart","orientation":"vertical","title":"Anmeldungen für Arbeitsgemeinschaften","unitPerGrid":2,"items":[{"label":"Chor","value":14},{"label":"Mathe-Olympiade","value":18},{"label":"Schwimmen","value":15},{"label":"Tanzen","value":22}]}],[1,"Umfrage zum Schulweg der Klasse 3B: Schulbus 9, U-Bahn 7, Bus 6, Zu Fuß 5.\n(a) Wenn 1 Symbol für 1 Schülerin/Schüler steht, müssen ______ Symbole für den Schulbus gezeichnet werden;\n(b) Insgesamt nutzen ______ Schülerinnen und Schüler öffentliche Verkehrsmittel (U-Bahn und Bus);\n(c) Ein passender Titel für dieses Piktogramm lautet: „______“.","(a) 9; (b) 13; (c) Schulweg der Schülerinnen und Schüler der Klasse 3B (jeder gleichwertige Titel)",[],"(a) 9 Personen für den Schulbus bedeuten 9 Symbole; (b) 7 + 6 = 13 Personen; (c) Der Titel muss die Zielgruppe (Schülerinnen und Schüler der Klasse 3B) und das Umfragethema (Schulweg) nennen. | Bewertungshinweis: Genaue Bewertung für (a) und (b); Punktabzug bei (c), wenn Zielgruppe oder Thema fehlt.","fill","Erstellen eines 1-zu-1-Piktogramms und Formulieren eines passenden Diagrammtitels",{"kind":"pictogram_1to1","title":"Schulweg der Schülerinnen und Schüler der Klasse 3B","unitPerIcon":1,"items":[{"label":"Schulbus","count":9},{"label":"U-Bahn","count":7},{"label":"Bus","count":6},{"label":"Zu Fuß","count":5}]}],[1,"Betrachte das Säulendiagramm „In einer Woche in der Bibliothek ausgeliehene Bücher“ (jeder Abschnitt steht für 10 Bücher): Geschichtenbücher 60, Sachbücher 40, Comics 80, Nachschlagewerke 20.\n(a) Die am häufigsten ausgeliehene Art sind ______, mit ______ Büchern;\n(b) Die Anzahl der ausgeliehenen Comics ist ______-mal so groß wie die der Nachschlagewerke.","(a) Comics, 80; (b) 4",[],"(a) Comics hat die höchste Säule mit 80 Büchern; (b) 80 ÷ 20 = 4-mal. | Bewertungshinweis: 1 Punkt pro Lücke.","fill","Säulendiagramm mit 1 Abschnitt = 10 Büchern und Vielfachvergleich",{"kind":"bar_chart","orientation":"vertical","title":"In einer Woche in der Bibliothek ausgeliehene Bücher","unitPerGrid":10,"items":[{"label":"Geschichtenbücher","value":60},{"label":"Sachbücher","value":40},{"label":"Comics","value":80},{"label":"Nachschlagewerke","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "de") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
