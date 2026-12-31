(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['de']=r.LM_MATH_BANKS_BY_LANG['de']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (max. 1kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">Norden</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Jedes ● steht für 1 ' + (legendTxt || 'Person') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, 'Schau dir die Perlen auf dem Abakus im Bild an und schreibe die dargestellte dreistellige Zahl:',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        'Hunderterstelle ' + d[0] + ' Perlen, Zehnerstelle ' + d[1] + ' Perlen, Einerstelle ' + d[2] + ' Perlen – zusammen ist das ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['Hunderter', 'Zehner', 'Einer']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', 'dreihundertfünf', 'dreihundert-fünf', 'dreihundertfünfzig', 'fünfunddreißig'],
        ['608', 'sechshundertacht', 'sechshundert-acht', 'sechshundertachtzig', 'achtundsechzig'],
        ['409', 'vierhundertneun', 'vierhundert-neun', 'vierhundertneunzig', 'neunundvierzig'],
        ['702', 'siebenhundertzwei', 'siebenhundert-zwei', 'siebenhundertzwanzig', 'zweiundsiebzig']
      ]);
      return H.mkQ(1, 'Schreibe die dreistellige Zahl „ ' + pack[0] + ' “ als Zahlwort:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Da an der Zehnerstelle eine 0 steht, wird sie nicht gesprochen – man liest: „ ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['fünfhundertsieben', '507', '570', '57', '5007'],
        ['achthundertvierzig', '840', '804', '84', '480'],
        ['neunhundertzwölf', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, 'Schreibe „ ' + pack[0] + ' “ in Ziffern:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Trage Hunderter, Zehner und Einer stellenweise ein (leere Stellen mit 0 auffüllen), das ergibt ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Welche der vier Zahlen „ ' + num + ' “: Welchen Wert hat die Ziffer „ ' + a + ' “ an welcher Stelle?',
        'Hunderterstelle', ['Zehnerstelle', 'Einerstelle', 'Tausenderstelle'],
        'Von rechts gezählt ist die 3. Stelle die Hunderterstelle, ' + a + ' steht für ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Welche der vier Zahlen „ ' + num + ' “: Welchen Wert hat die Ziffer „ ' + b + ' “ hat welchen Stellenwert?',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' steht an der Zehnerstelle und bedeutet ' + b + ' Zehner, also ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, 'wird von ' + h + ' Hundertern, ' + t + ' Zehner und ' + u + ' Einern – wie lautet diese Zahl?',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, 'Vergleiche „ ' + a + ' “ und „ ' + b + ' “: Welche Zahl ist größer?',
        String(b), [String(a), 'Gleich groß', 'Nicht vergleichbar'],
        'Die Hunderterstelle ist bei beiden ' + h + ', vergleiche die Zehnerstelle: 5 > 4, also ist ' + b + ' größer.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'Setze die Zahlenfolge fort: ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □. Welche Zahl gehört in □?',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        'Immer + 50: ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'Zähle nach dem Muster rückwärts: ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □. Welche Zahl gehört in □?',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        'Immer - 100, die Hunderterstelle wird um 1 kleiner, das ergibt ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, 'Wie viel ergeben 10-mal „100“ zusammen?',
        '1 000', ['100', '110', '10 000'],
        '10 Hunderter ergeben genau eintausend (1 000).', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, 'Welche der folgenden dreistelligen Zahlen ist eine „gerade Zahl“?',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        'Schau auf die Einerziffer: Endet eine Zahl auf 0, 2, 4, 6 oder 8, ist sie gerade. Nur ' + even + ' trifft zu.', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, 'Wie heißen die „größte dreistellige Zahl“ und die „kleinste dreistellige Zahl“?',
        '999 und 100', ['999 und 101', '998 und 100', '1000 und 100'],
        'Die kleinste dreistellige Zahl ist 100, die größte dreistellige Zahl ist 999.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, 'Lege aus den Zahlenkarten „0, 4, 7“ (jede genau einmal) die [kleinste dreistellige Zahl]. Wie lautet die Antwort? (Achtung: An der Hunderterstelle darf keine 0 stehen!)',
        '407', ['047', '470', '704'],
        'Die Hunderterstelle darf nicht 0 sein, also kommt die kleinste Ziffer außer 0 dorthin (4), und an die Zehnerstelle sofort die 0 – das ergibt 407!',
        { mode: 'fill', trap: 'Bei der kleinsten dreistelligen Zahl darf die Hunderterstelle nicht 0 sein' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, 'Lege aus den Zahlenkarten „2, 5, 8“ (jede genau einmal) die [größte ungerade dreistellige Zahl]. Wie lautet die Antwort?',
        '825', ['852', '582', '285'],
        'Für eine ungerade Zahl muss die ungerade Ziffer 5 an die Einerstelle; die übrigen Ziffern 8 und 2 ordnet man von groß nach klein an den höheren Stellen an: 825 (852 ist gerade und passt nicht!).',
        { mode: 'fill', trap: 'Für die größte ungerade Zahl muss die Einerstelle ungerade sein' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, 'Starte bei „ ' + start + ' “ und zähle 4-mal jeweils um 1 rückwärts. Bei welcher Zahl kommst du an?',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Beim Rückwärtszählen über den Hunderter leicht bei den Zehnern verzählt' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, 'Auf einem Abakus mit Hunderter-, Zehner- und Einerstange werden alle [4 Perlen] aufgesteckt. Welche „kleinste dreistellige Zahl“ lässt sich so darstellen?',
        '103', ['400', '130', '004'],
        'Bei einer dreistelligen Zahl muss mindestens 1 Perle auf die Hunderterstange; die übrigen 3 kommen alle auf die Einerstange, damit die Zahl am kleinsten wird: 103!',
        { mode: 'fill', trap: 'Kleinste dreistellige Zahl am Abakus: mindestens 1 Perle auf der Hunderterstange' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Ordne „508, 580, 805, 850“ von [groß nach klein] (nur wenn alles stimmt, gibt es Punkte):',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        'Achte auf die Reihenfolge von „groß nach klein“: 850 > 805 > 580 > 508.',
        { mode: 'mc', trap: 'Reihenfolge von groß nach klein nicht mit klein nach groß verwechseln' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, 'Zähle alle Felder von „ ' + num + ' “ stecken [insgesamt] wie viele „10er“? (Achtung: Auch die Hunderter in Zehner zerlegen!)',
        tens + ' Stück', [(tens % 10) + ' Stück', Math.floor(tens / 10) + ' Stück', num + ' Stück'],
        'Jede 100 hat 10 Zehner, also enthält ' + num + ' insgesamt ' + tens + ' Zehner (nicht nur auf die Zehnerziffer ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: 'Nur auf die Zehnerziffer geschaut und die Zehner in den Hundertern vergessen' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(Textaufgabe) Bastelpapier gibt es in Packungen zu je 50 Blatt. Die Lehrerin braucht 320 Blatt für ihre Klasse. Wie viele Packungen muss sie mindestens kaufen? Wie viele Blatt bleiben übrig?',
        'Mindestens 7 Packungen kaufen, 30 Blatt übrig', ['Mindestens 6 Packungen kaufen, 20 Blatt übrig', 'Mindestens 7 Packungen kaufen, 20 Blatt übrig', 'Mindestens 8 Packungen kaufen, 80 Blatt übrig'],
        '6 Packungen sind nur 300 Blatt (zu wenig); 7 Packungen sind 350 Blatt (reicht), es bleiben 350 - 320 = 30 Blatt übrig!',
        { mode: 'mc', trap: 'Bei ganzen Packungen muss bei Restbedarf 1 Packung mehr gekauft werden' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(Knobelaufgabe) Errate eine dreistellige Zahl: ① Sie ist gerade; ② Die Hunderterziffer ist die größte einstellige Ziffer; ③ Die Zehnerziffer ist um 2 größer als die Einerziffer; ④ Die Quersumme beträgt 15. Wie lautet diese dreistellige Zahl?',
        '942', ['924', '951', '960'],
        'Hunderterstelle ist 9, Zehner + Einer = 15 - 9 = 6; da die Zehnerziffer um 2 größer ist als die Einerziffer, sind Zehner = 4 und Einer = 2 (gerade). Die Antwort ist 942!',
        { mode: 'mc', trap: 'Ziffernkombination aus mehreren Bedingungen erschließen' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        'Stellenweise von den Einern beginnend addieren (mit Übertrag): ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        'Ab 10 Einern 1 Zehner übertragen, ab 10 Zehnern 1 Hunderter übertragen, das ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        'Stellenweise mit Entbündeln subtrahieren: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' = (Achte darauf: Einer unter Einer!)',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        'Einer unter Einer, Zehner unter Zehner: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' Hunderter plus ' + (b / 100) + ' Hunderter = ' + ((a + b) / 100) + ' Hunderter = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'Gegeben ist ' + a + ' + ' + b + ' = ' + sum + ', wie viel ist dann ' + sum + ' − ' + b + ' ?',
        String(a), [String(b), String(sum), String(a + 10)],
        'Addition und Subtraktion sind Umkehroperationen: Summe minus einen Summanden ergibt immer den anderen Summanden ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'Ein Spielzeugauto kostet ' + p1 + ' Euro, eine Bausteine-Box kostet ' + p2 + ' Euro. Wie viel Euro kosten beide Spielzeuge zusammen?',
        tot + ' Euro', [Math.abs(p1 - p2) + ' Euro', (tot - 10) + ' Euro', (tot + 100) + ' Euro'],
        p1 + ' + ' + p2 + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, 'Im oberen Regal stehen ' + a + ' Geschichtenbücher, im unteren Regal stehen ' + b + ' Bücher. Wie viele Bücher stehen oben mehr als unten?',
        diff + ' Bücher', [(a + b) + ' Bücher', (diff + 10) + ' Bücher', (diff - 10) + ' Bücher'],
        a + ' − ' + b + ' = ' + diff + ' Bücher.', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'Fülle die Lücke aus: □ + ' + a + ' = ' + b + '. Welche Zahl gehört in das Kästchen □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        'Einer und Zehner ergeben zweimal hintereinander einen Zehnerübertrag, genau bis 500.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Da an der Hunderterstelle nach dem Subtrahieren 0 steht, schreibt man sie nicht mit; das Ergebnis ist die zweistellige Zahl ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, 'Rechne: ' + h + ' − ' + b + ' = (Achtung: An der Zehnerstelle steht 0, also 1 Hunderter entbündeln, Zehner wird zu 9!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' : Die Einer reichen nicht aus; nach dem Entbündeln vom Hunderter werden die Zehner zu 9 und die Einer zu 10: ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Beim Entbündeln vom glatten Hunderter vergessen, dass die Zehnerstelle zu 9 wird' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, 'Rechne: ' + a + ' − ' + b + ' = (Achtung: Null an der Zehnerstelle beim Entbündeln!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        'Reichen die Einer nicht, 1 Zehner entbündeln (ist der Zehner 0, erst 1 Hunderter entbündeln, sodass der Zehner zu 9 wird): ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Entbündeln über eine Null in der Mitte' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' hat ' + a + ' Euro, im Vergleich zu ' + p[1] + ' „mehr“ um ' + diff + ' €. ' + p[1] + ' hat wie viel Euro gespart?',
        b + ' Euro', [(a + diff) + ' Euro', (b + 10) + ' Euro', (b - 10) + ' Euro'],
        p[0] + ' hat mehr, also hat ' + p[1] + ' weniger – wir subtrahieren: ' + a + ' − ' + diff + ' = ' + b + ' Euro (nicht einfach wegen „mehr“ addieren!).',
        { mode: 'fill', trap: 'Umkehrvergleich: „mehr“ bedeutet hier subtrahieren' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, 'Es gibt ' + a + ' Jungen – „weniger“ als Mädchen, und zwar um ' + diff + ' Kinder. Wie viele Mädchen sind es?',
        b + ' Personen', [(a - diff) + ' Personen', (b - 10) + ' Personen', (a + b) + ' Personen'],
        'Es gibt weniger Jungen, also mehr Mädchen – wir addieren: ' + a + ' + ' + diff + ' = ' + b + ' Kinder (nicht einfach wegen „weniger“ subtrahieren!).',
        { mode: 'fill', trap: 'Umkehrvergleich: „weniger“ bedeutet hier addieren' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, 'Ergänze: ' + a + ' − □ = ' + b + '. Welche Zahl gehört in das Kästchen □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'Subtrahend = Minuend - Differenz = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Unbekannten Subtrahenden fälschlich addiert' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'Im Laden gibt es ' + apples + ' Äpfel, ' + oranges + ' Orangen und ' + chocs + ' Schachteln Schokolade. Wie viele [Früchte] gibt es insgesamt im Laden?',
        tot + ' Stück', [(tot + chocs) + ' Stück', (apples + chocs) + ' Stück', (oranges + chocs) + ' Stück'],
        'Schokolade ist kein Obst (überflüssige Angabe), Gesamtzahl der Früchte = ' + apples + ' + ' + oranges + ' = ' + tot + ' Stück!',
        { mode: 'fill', trap: 'Ablenkung durch überflüssige Angabe (Schokolade ist kein Obst)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Papa hat 500 Euro dabei. Er kauft ein Paar Turnschuhe für ' + p1 + ' Euro und einen Rucksack für ' + p2 + ' Euro. Wie viel Wechselgeld bekommt er zurück?',
        change + ' Euro', [tot + ' Euro', (500 - p1) + ' Euro', (change + 10) + ' Euro'],
        'Rechnung: 500 - ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' €.',
        { mode: 'word', trap: 'Zweistufiges Einkaufen mit fortlaufender Subtraktion (Wechselgeld)' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(Knobelaufgabe) Leon rechnet „ ' + a + ' + ' + b + ' “ aus und liest bei ' + b + ' versehentlich die Zehnerziffer „5“ als „8“. Um wie viel ist sein falsches Ergebnis größer als die richtige Lösung?',
        '30', ['3', '300', '80'],
        'An der Zehnerstelle wurden 8 - 5 = 3 Zehner zu viel gerechnet, also ist das Ergebnis um 30 größer!',
        { mode: 'mc', trap: 'Bei verlesener Zehnerziffer beträgt der Unterschied ein Vielfaches von 10, nicht von 1' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + ', plus ' + c + ' ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Von links nach rechts subtrahieren: ' + a + ' − ' + b + ' = ' + (a - b) + ', dann minus ' + c + ' ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        'Von links nach rechts: ' + a + ' + ' + b + ' = ' + (a + b) + ', dann minus ' + c + ' ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        'Von links nach rechts: ' + a + ' − ' + b + ' = ' + (a - b) + ', plus ' + c + ' ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'Im Bus sitzen anfangs ' + start + ' Fahrgäste. An der Haltestelle steigen ' + off + ' aus, und danach steigen ' + on + ' ein. Wie viele Fahrgäste sind jetzt im Bus?',
        ans + ' Kinder', [(start - off - on > 0 ? start - off - on : start) + ' Kinder', (start + off + on) + ' Kinder', (ans + 2) + ' Kinder'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' Kinder.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'Rechentrick: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'Zuerst auf den vollen Zehner ergänzen: ' + a + ' + ' + c + ' = 100, dazu noch ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, 'In der Bibliothek gab es anfangs ' + orig + ' Bücher, am Vormittag werden ' + out + ' Bücher ausgeliehen und am Nachmittag werden ' + ret + ' Bücher zurückgebracht. Wie viele Bücher sind es jetzt insgesamt?',
        ans + ' Bücher', [(orig - out - ret) + ' Bücher', (orig + out + ret) + ' Bücher', (ans + 10) + ' Bücher'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' Bücher.', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'Mama hat 300 Euro dabei. Für Gemüse gibt sie ' + p1 + ' Euro aus und für Obst ' + p2 + ' Euro. Wie viel Euro bleiben übrig?',
        ans + ' Euro', [(p1 + p2) + ' Euro', (tot - p1 + p2) + ' Euro', (ans + 10) + ' Euro'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' €.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, 'In der Klasse 2A sind ' + c1 + ' Kinder, in der Klasse 2B sind ' + c2 + ' Kinder und in der Klasse 2C sind ' + c3 + ' Kinder. Wie viele Kinder sind insgesamt in diesen drei Klassen der 2. Jahrgangsstufe?',
        ans + ' Personen', [(c1 + c2) + ' Personen', (ans + 10) + ' Personen', (ans - 10) + ' Personen'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' Kinder.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, 'In welcher Reihenfolge rechnet man „120 - 40 + 30“ richtig?',
        'Von links nach rechts: Zuerst 120 - 40 = 80, dann 80 + 30 = 110',
        ['Zuerst 40 + 30 = 70, dann 120 - 70 = 50', 'Zuerst 120 + 30 = 150, dann statt minus 40 minus 70 rechnen', 'Was einfacher ist, rechnet man zuerst hinten'],
        'Bei gemischter Addition und Subtraktion ohne Klammern muss man immer „von links nach rechts“ rechnen! Wenn man hinten 40 + 30 zuerst rechnet, erhält man das falsche Ergebnis 50.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, 'Im Blumenladen gab es ursprünglich 400 Rosen. Am Vormittag werden ' + sold + ' Rosen verkauft, am Mittag kommen ' + restock + ' neue Rosen an. Wie viele Rosen hat der Blumenladen jetzt?',
        ans + ' Stifte', [(start - sold) + ' Stifte', (start + sold - restock) + ' Stifte', (ans + 10) + ' Stifte'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' Stück.', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Es gibt ' + a + ' Euro, ' + p[1] + ' Es gibt ' + b + ' Euro. Nachdem beide zusammen ein Geburtstagsgeschenk für ' + price + ' Euro gekauft haben, wie viel Euro bleiben übrig?',
        ans + ' Euro', [(a + b) + ' Euro', (a + b + price) + ' Euro', (ans + 10) + ' Euro'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, 'Rechne: ' + a + ' − ' + b + ' + ' + c + ' = (Sehr häufige Falle: Auf keinen Fall zuerst ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        'Von links nach rechts rechnen: ' + a + ' − ' + b + ' = ' + (a - b) + ', plus ' + c + ' ergibt ' + ans + ' (wer fälschlicherweise zuerst ' + b + '+' + c + ' addiert, erhält falsch ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'Bei a - b + c fälschlicherweise zuerst b + c zusammenfassen' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, 'Rechne: ' + a + ' − ' + b + ' + ' + c + ' = (Tipp: Man kann „+ ' + c + ' “ samt Pluszeichen nach vorne ziehen und zuerst rechnen!)',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        'Mit Rechenzeichen umstellen: ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Reihenfolge durch Umstellen mit Rechenzeichen anpassen' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'Nach der Ankunft an der Haltestelle steigen im Bus ' + off + ' Personen aus und ' + on + ' Personen ein. Jetzt sind insgesamt ' + now + ' Personen im Bus. Wie viele Fahrgäste waren [ursprünglich] im Bus?',
        orig + ' Kinder', [(now - off + on) + ' Kinder', (now + off + on) + ' Kinder', (orig + 2) + ' Kinder'],
        'Rückwärts rechnen: Zugestiegene abziehen, Ausgestiegene wieder dazurechnen: ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' Kinder!',
        { mode: 'fill', trap: 'Beim Rückwärtsrechnen zur ursprünglichen Anzahl Plus und Minus umkehren' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'Rechentrick: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        'Zwei Zahlen nacheinander abziehen = ihre Summe abziehen: 500 - (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: 'Unterschied zwischen wiederholter Subtraktion und a - b + c' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'In Schachtel B sind ' + b + ' Murmeln. Schachtel A hat ' + d1 + ' Murmeln mehr als Schachtel B, und Schachtel C hat ' + d2 + ' Murmeln weniger als Schachtel A. Wie viele Murmeln sind in Schachtel C?',
        c + ' Punkte', [(b - d2) + ' Punkte', (b + d1 + d2) + ' Punkte', a + ' Punkte'],
        'Zuerst Schachtel A berechnen = ' + b + ' + ' + d1 + ' = ' + a + ' Murmeln; dann Schachtel C = ' + a + ' − ' + d2 + ' = ' + c + ' Punkte.',
        { mode: 'fill', trap: 'Zweistufiger Vergleich: Bezugsgröße genau beachten' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, 'Berechne: 400 - ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', dann minus ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Wiederholte Subtraktion mit Hunderterunterschreitung' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) In der 1. Klasse sind ' + a + ' Kinder, in der 2. Klasse sind ' + b + ' Kinder und in der 3. Klasse sind ' + c + ' Kinder. Wie viele Kinder sind in der 1. und 2. Klasse zusammen mehr als in der 3. Klasse?',
        diff + ' Personen', [(a + b) + ' Personen', (a + b + c) + ' Personen', (diff + 10) + ' Personen'],
        'Rechenausdruck: ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' Kinder.',
        { mode: 'word', trap: 'Summe zweier Gruppen bilden und Unterschied zur dritten Gruppe berechnen' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(Knobelaufgabe) In Korb A waren ursprünglich etwas mehr Äpfel als in Korb B. Nachdem Mama ' + move + ' Äpfel aus Korb A in Korb B gelegt hat, sind in beiden Körben genau gleich viele Äpfel. Wie viele Äpfel hatte Korb A [ursprünglich] mehr als Korb B?',
        diff + ' Stück', [move + ' Stück', (move + 10) + ' Stück', (move * 4) + ' Stück'],
        'Korb A wird um ' + move + ' Äpfel weniger und Korb B gleichzeitig um ' + move + ' Äpfel mehr; der Unterschied verringert sich um ' + move + ' + ' + move + ' = ' + diff + ' Äpfel, also waren es ursprünglich mehr: ' + diff + ' Stück!',
        { mode: 'mc', trap: 'Ausgleichen: Ursprünglicher Unterschied ist doppelt so groß wie die verschobene Menge' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, 'Schreibe die Plusaufgabe „ ' + expr + ' “ als Malaufgabe und gib das Ergebnis an:',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        'Es gibt ' + times + ' mal ' + n + ' addiert schreibt man als ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, 'Ergänze: □ × ' + a + ' = ' + prod + '. Welche Zahl gehört in das Kästchen □?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        'Einmaleins mit ' + a + ' aufsagen: ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, 'Welche der folgenden Aufgaben hat dasselbe Ergebnis wie „ ' + a + ' × ' + b + ' “?',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'Vertauschungsgesetz der Multiplikation: Wenn man die Faktoren vertauscht, bleibt das Produkt gleich (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Rechne: ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0 mal ' + a + ' ergibt 0; jede Zahl mal 0 ist 0.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Berechne: 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        'Wie viel sind eine ' + a + ' ist ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'In jeder Schachtel sind ' + per + ' Eiertörtchen. Mama kauft ' + boxes + ' Schachteln. Wie viele Eiertörtchen sind es insgesamt?',
        tot + ' Stück', [(per + boxes) + ' Stück', (tot + per) + ' Stück', (tot - boxes) + ' Stück'],
        per + ' × ' + boxes + ' = ' + tot + ' Stück.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'Ameisen (je 6 Beine)' : 'Hunde (je 4 Beine)';
      return H.mkQ(1, 'Auf der Wiese sind ' + n + ' Eier ' + ani + '. Wie viele Beine haben sie zusammen?',
        (legs * n) + ' Seiten', [(legs + n) + ' Seiten', (legs * (n + 1)) + ' Seiten', (legs * (n - 1)) + ' Seiten'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' Beine.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' Wochen sind insgesamt wie viele Tage?',
        days + ' Tage', [(weeks * 5) + ' Tage', (weeks + 7) + ' Tage', (days + 7) + ' Tage'],
        '1 Woche = 7 Tage, ' + weeks + ' × 7 = ' + days + ' Tage.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'In jedes Stickerheft passen 10 Sticker. ' + n + ' Stickerhefte bieten Platz für wie viele Sticker insgesamt?',
        (n * 10) + ' Aufkleber', [(n + 10) + ' Aufkleber', (n * 5) + ' Aufkleber', (n * 10 + 10) + ' Aufkleber'],
        '10 × ' + n + ' = ' + (n * 10) + ' Stück.', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, 'Es gibt ' + base + ' rote Perlen. Es gibt ' + k + ' -mal so viele blaue Perlen wie rote. Wie viele blaue Perlen sind es?',
        ans + ' Punkte', [(base + k) + ' Punkte', (ans + base) + ' Punkte', (ans - k) + ' Punkte'],
        base + ' × ' + k + ' = ' + ans + ' Punkte.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, 'Bei der Schulversammlung stellen sich die Kinder in ' + r + ' Reihen auf. In jeder Reihe stehen ' + c + ' Kinder. Wie viele Kinder sind es insgesamt?',
        tot + ' Personen', [(r + c) + ' Personen', (tot + r) + ' Personen', (tot - c) + ' Personen'],
        c + ' × ' + r + ' = ' + tot + ' Kinder.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + ' “ ist gleich „ ' + a + ' × □“. Welche Zahl gehört in das Kästchen □?',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' mal ' + a + ' plus 1 weiteres Mal ' + a + ', insgesamt ' + (b + 1) + ' mal ' + a + ', also ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: 'Bedeutung der Multiplikation: 1-mal mehr heißt Faktor + 1' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, 'Vergleiche „0 × ' + n + ' “ und „0 + ' + n + ' “. Welches Ergebnis ist größer?',
        '0 + ' + n + ' ist größer', ['0 × ' + n + ' ist größer', 'Beide sind gleich groß', 'Beide ergeben 0'],
        '0 × ' + n + ' = 0, aber 0 + ' + n + ' = ' + n + ', also ist 0 + ' + n + ' größer!',
        { mode: 'mc', trap: '0 mal eine Zahl ist 0; 0 plus eine Zahl bleibt gleich' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' und ' + friends + ' Freunde kaufen jeweils ' + each + ' Fischbällchen. Wie viele Fischbällchen kaufen sie insgesamt?',
        tot + ' Punkte', [(friends * each) + ' Punkte', (each + friends) + ' Punkte', (tot + each) + ' Punkte'],
        'Gesamtzahl der Personen = ' + name + ' (1 Person) + ' + friends + ' Freunde = ' + people + ' Personen! Insgesamt gekauft: ' + each + ' × ' + people + ' = ' + tot + ' Punkte.',
        { mode: 'fill', trap: 'Hauptperson und N Freunde (Hauptperson nicht vergessen)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'Im Schuhschrank stehen ' + pairs + ' Paar Turnschuhe. Wie viele [einzelne] Turnschuhe sind insgesamt im Schuhschrank?',
        tot + ' Eier', [pairs + ' Eier', (pairs + 2) + ' Eier', (pairs * 4) + ' Eier'],
        '1 Paar = 2 Schuhe, ' + pairs + ' Paare = 2 × ' + pairs + ' = ' + tot + ' Eier!',
        { mode: 'fill', trap: 'Versteckte Anzahl (1 Paar = 2 Stück)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'Jeder Stift kostet ' + p + ' Euro. Lukas kauft ' + q + ' Stifte und bezahlt mit 60 Euro. Wie viel Rückgeld bekommt er?',
        change + ' Euro', [(p * q) + ' Euro', (paid - p) + ' Euro', (change + p) + ' Euro'],
        'Gesamtpreis = ' + p + ' × ' + q + ' = ' + (p * q) + ' Euro; Rückgeld = 60 - ' + (p * q) + ' = ' + change + ' Euro (nicht direkt den Gesamtpreis angeben!).',
        { mode: 'fill', trap: 'Nach dem Multiplizieren vergessen, vom bezahlten Betrag abzuziehen' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'Jedes Milchbrötchen kostet ' + p + ' Euro. Papa kauft „ein halbes Dutzend“ Milchbrötchen. Wie viel Euro muss er insgesamt bezahlen?',
        tot + ' Euro', [(p * 12) + ' Euro', (p * 5) + ' Euro', (p + 6) + ' Euro'],
        'Ein halbes Dutzend = 6 Stück, zu bezahlen sind ' + p + ' × 6 = ' + tot + ' €.',
        { mode: 'fill', trap: 'Versteckte Anzahl (halbes Dutzend = 6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(Knobelaufgabe) Entlang einer geraden Straße vor dem Schultor stehen ' + trees + ' Bäume. Der Abstand zwischen zwei benachbarten Bäumen beträgt jeweils ' + gap + ' m. Wie groß ist der Abstand vom 1. Baum bis zum letzten (dem ' + trees + ' . Baum) in Metern? (Zwischenräume genau zählen!)',
        dist + ' m', [(trees * gap) + ' m', ((trees + 1) * gap) + ' m', (trees + gap) + ' m'],
        trees + ' Bäume haben dazwischen nur (' + trees + ' − 1) = ' + (trees - 1) + ' Zwischenräume! Abstand = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' m (auf keinen Fall direkt mal ' + trees + '!)。',
        { mode: 'word', trap: 'Baumpflanz-Aufgabe: Anzahl der Zwischenräume = Anzahl der Bäume minus 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 und 3 × 4', '2 × 5 und 3 × 4', '2 × 6 und 3 × 5', '2 × 7 und 3 × 4'],
        [18, '2 × 9 und 3 × 6', '2 × 8 und 3 × 6', '2 × 9 und 4 × 5', '3 × 5 und 2 × 9'],
        [24, '3 × 8 und 4 × 6', '3 × 7 und 4 × 6', '3 × 8 und 4 × 5', '4 × 7 und 3 × 8']
      ]);
      return H.mkQ(3, '(Knobelaufgabe) Bei welchem Aufgabenpaar haben beide Malaufgaben genau das Produkt „ ' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' haben ebenfalls das Produkt ' + pack[0] + '。',
        { mode: 'mc', trap: 'Malaufgaben mit gleichem Produkt zuordnen' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        'Denke an das Einmaleins: ' + d + ' × ' + q + ' = ' + n + ', also ist der Quotient ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Zerlege ' + n + ' Bonbons werden gleichmäßig auf ' + d + ' Kinder verteilt. Wie viele bekommt jedes Kind?',
        q + ' Punkte', [(q + 1) + ' Punkte', (n - d) + ' Punkte', (q - 1) + ' Punkte'],
        n + ' ÷ ' + d + ' = ' + q + ' Punkte.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'Es gibt ' + tot + ' Äpfel. Jeweils ' + per + ' kommen in eine Tüte. Wie viele Tüten werden genau voll?',
        bags + ' Tüten', [per + ' Tüten', (bags + 1) + ' Tüten', (tot - per) + ' Tüten'],
        tot + ' ÷ ' + per + ' = ' + bags + ' Tüten.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'Zur Malaufgabe „ ' + a + ' × ' + b + ' = ' + prod + ' “: Welche Divisionsaufgabe lässt sich daraus schreiben?',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        'Produkt geteilt durch einen Faktor ergibt den anderen Faktor: ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'In der Divisionsaufgabe „ ' + n + ' ÷ ' + d + ' = ' + q + ' “, wie groß sind Divisor und Quotient?',
        'Der Divisor ist ' + d + ', der Quotient ist ' + q,
        ['Der Divisor ist ' + n + ', der Quotient ist ' + d, 'Der Divisor ist ' + q + ', der Quotient ist ' + d, 'Der Divisor ist ' + d + ', der Quotient ist ' + n],
        n + ' ist der Dividend, ' + d + ' ist der Divisor, ' + q + ' ist der Quotient.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Rechne: ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        'Zerlege ' + a + ' Gegenstände werden gleichmäßig an ' + a + ' Personen verteilt, jede Person erhält 1 Gegenstand!', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Rechne: ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        'Jede Zahl geteilt durch 1 ergibt wieder sich selbst ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Berechne: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        'Auf dem leeren Teller liegen 0 Bonbons. Verteilt man sie an ' + d + ' Personen, bekommt jede Person 0 Bonbons.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, 'Für ' + q + ' gleiche Kugelschreiber zahlt man insgesamt ' + tot + ' Euro. Wie viel Euro kostet ein Kugelschreiber im Durchschnitt?',
        p + ' Euro', [(p + 1) + ' Euro', (tot - q) + ' Euro', (p - 1) + ' Euro'],
        tot + ' ÷ ' + q + ' = ' + p + ' €.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'Von ' + n + ' wird fortlaufend ' + d + ' subtrahiert. Wie oft muss man subtrahieren, bis genau 0 entsteht?',
        q + ' Mal', [d + ' Mal', (q + 1) + ' Mal', (n - d) + ' Mal'],
        'Division ist die Kurzform des fortlaufenden Subtrahierens: ' + n + ' ÷ ' + d + ' = ' + q + ' Mal.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'Im Korb liegen ' + a + ' Orangen und ' + b + ' Äpfel. Wie vielmal so viele Orangen wie Äpfel sind es?',
        k + ' -mal', [(a - b) + ' -mal', (k + 1) + ' -mal', b + ' -mal'],
        a + ' ÷ ' + b + ' = ' + k + ' -mal.', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' Tage sind wie viele Wochen?',
        w + ' Wochen', [(w + 1) + ' Wochen', (days - 7) + ' Wochen', (w - 1) + ' Wochen'],
        days + ' ÷ 7 = ' + w + ' Wochen.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'Fülle die Lücke: □ ÷ ' + a + ' = ' + b + '. Was gehört in das Kästchen □? (Achtung: Nicht dividieren!)',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'Dividend = Divisor × Quotient = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Um den Dividenden zu finden, muss man multiplizieren' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, 'Ergänze: ' + a + ' ÷ □ = ' + b + '. Welche Zahl gehört in das Kästchen □?',
        String(x), [String(a - b), String(x + 1), String(b)],
        'Divisor = Dividend ÷ Quotient = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Fälschlich subtrahiert oder multipliziert, um den unbekannten Divisor zu finden' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' und ' + friends + ' Freunde teilen sich gleichmäßig ' + tot + ' Aufkleber. Wie viele bekommt jeder?',
        each + ' Aufkleber', [Math.round(tot / friends) + ' Aufkleber', (each + 1) + ' Aufkleber', (tot - friends) + ' Aufkleber'],
        'Insgesamt sind es ' + name + ' (1 Person) + ' + friends + ' Freunde = ' + people + ' Personen! Jede Person bekommt ' + tot + ' ÷ ' + people + ' = ' + each + ' Stück.',
        { mode: 'fill', trap: 'Hauptperson und N Freunde teilen gleichmäßig (Divisor ist N + 1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, 'Es gibt ' + a + ' Geschichtenbücher. Es sind ' + k + ' -mal so viele Geschichtenbücher wie Comics. Wie viele Comics gibt es?',
        b + ' Bücher', [(a - k) + ' Bücher', (a + k) + ' Bücher', (b + 1) + ' Bücher'],
        'Es gibt mehr Geschichtenbücher als Comics; um die Anzahl der Comics zu finden, muss man dividieren: ' + a + ' ÷ ' + k + ' = ' + b + ' Comics (bei „-mal“ nicht fälschlich multiplizieren!).',
        { mode: 'fill', trap: 'Bei umgekehrter Vielfachen-Aufgabe fälschlich multipliziert' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, 'Welche der folgenden Aufgaben ist „sinnvoll und ergibt 0“?',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        '0 darf der Dividend sein (0 ÷ 6 = 0), aber 0 darf niemals der Divisor sein (6 ÷ 0 ist nicht definiert)!',
        { mode: 'mc', trap: 'Durch 0 darf nicht geteilt werden' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, 'Ein ' + len + ' Zentimeter langes Band wird einmal in der Mitte gefaltet und noch einmal gefaltet (insgesamt zweimal). Wie lang ist jedes Stück nach dem Aufschneiden?',
        ans + ' Zentimeter', [(len / 2) + ' Zentimeter', (len - 2) + ' Zentimeter', (ans + 2) + ' Zentimeter'],
        '1-mal Falten ergibt 2 Stücke, 2-mal Falten ergibt 2 × 2 = 4 Stücke! Jedes Stück ist ' + len + ' ÷ 4 = ' + ans + ' Zentimeter lang (nicht durch 2 teilen!).',
        { mode: 'fill', trap: 'Zweimal falten ergibt 4 Stücke, nicht 2' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Die Lehrerin hat ' + a + ' rote Äpfel und ' + b + ' grüne Äpfel. Alle Äpfel werden gleichmäßig auf ' + d + ' Teller verteilt. Wie viele Äpfel liegen auf jedem Teller?',
        each + ' Stück', [tot + ' Stück', (each + 1) + ' Stück', (each - 1) + ' Stück'],
        'Gesamtanzahl = ' + a + ' + ' + b + ' = ' + tot + ' Stück; pro Teller = ' + tot + ' ÷ ' + d + ' = ' + each + ' Stück.',
        { mode: 'word', trap: 'Zweischritt-Textaufgabe: erst zusammenzählen, dann gleichmäßig teilen' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(Knobelaufgabe) Eine ' + tot + ' Zentimeter lange Holzleiste wird in gleichmäßigen Abständen „ ' + cuts + ' -mal durchgesägt“. Wie lang ist jedes kleine Stück in Zentimetern? (Achtung: Wie viele Stücke entstehen bei ' + cuts + ' Sägeschnitten?)',
        each + ' Zentimeter', [Math.round(tot / cuts) + ' Zentimeter', (each + 1) + ' Zentimeter', (tot - cuts) + ' Zentimeter'],
        'Bei ' + cuts + ' Sägeschnitten entstehen ' + cuts + ' + 1 = ' + segs + ' Stücke! Jedes Stück ist ' + tot + ' ÷ ' + segs + ' = ' + each + ' Zentimeter lang (auf keinen Fall direkt durch ' + cuts + '!)。',
        { mode: 'word', trap: 'Anzahl der Holzstücke = Anzahl der Schnitte plus 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' = (Quotient und Rest angeben)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', Rest ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'In der Divisionsaufgabe mit Rest „□ ÷ ' + d + ' = 6 … ★“, wie groß darf der Rest ★ höchstens sein?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Der Rest muss kleiner als der Divisor sein, also ist der größte Rest = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, 'Welche der folgenden Divisionsaufgaben mit Rest ist [FALSCH]?',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        'Bei 31 ÷ 6 = 4 … 7 ist der Rest 7 größer als der Divisor 6, der Quotient ist also zu klein (richtig ist 5 Rest 1)!', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Zerlege ' + n + ' Murmeln werden gleichmäßig auf ' + d + ' Kinder verteilt. Nachdem jedes Kind ' + q + ' Murmeln bekommen hat, wie viele bleiben übrig?',
        r + ' Punkte', [q + ' Punkte', (d - r) + ' Punkte', (r + 1) + ' Punkte'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', Rest ' + r + ' Punkte.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'Es gibt ' + n + ' Orangen. Jeweils ' + per + ' kommen in eine Tüte. Wie viele Tüten werden höchstens voll? Wie viele bleiben übrig?',
        q + ' Tüten, Rest ' + r + ' Stück', [r + ' Tüten, Rest ' + q + ' Stück', (q + 1) + ' Tüten, Rest 0', (q - 1) + ' Tüten, Rest ' + (r + per) + ' Stück'],
        n + ' ÷ ' + per + ' = ' + q + ' (Tüten) … ' + r + ' (Stück).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Eine Zahl geteilt durch ' + d + ', der Quotient ist ' + q + ', der Rest ist ' + r + '. Wie heißt diese Zahl?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'Dividend = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' Tage sind wie viele Wochen und wie viele Tage?',
        w + ' Wochen und ' + r + ' Tage', [(w + 1) + ' Wochen und ' + r + ' Tage', r + ' Wochen und ' + w + ' Tage', w + ' Wochen und ' + (7 - r) + ' Tage'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, 'Welche der folgenden Zahlen hat beim Teilen durch ' + d + ' „keinen Rest“?',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ', geht also genau ohne Rest auf.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, 'In „□ ÷ ▲ = 5 … ' + r + ' “, wie groß ist der Divisor ▲ [mindestens]?',
        String(r + 1), [String(r), String(r - 1), '1'],
        'Der Divisor muss größer als der Rest ' + r + ' sein, daher ist der Divisor mindestens ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'Wenn man eine beliebige „ungerade Zahl“ (zum Beispiel ' + odd + ') durch 2 teilt, welcher Rest bleibt immer?',
        '1', ['0', '2', '3'],
        'Gerade Zahlen geteilt durch 2 haben Rest 0, ungerade Zahlen geteilt durch 2 haben immer Rest 1.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, 'Welche größte ganze Zahl darf in das Kästchen □, damit „□ × ' + d + ' ＜ ' + n + ' “ stimmt?',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ', während ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ', daher ist die größte Zahl ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, 'Jeder Aufkleber kostet ' + p + ' Euro. Mia hat ' + money + ' Euro. Wie viele kann sie höchstens kaufen? Wie viel Euro bleiben übrig?',
        q + ' Stück, Rest ' + r + ' Euro', [(q + 1) + ' Stück, Rest 0 Euro', r + ' Stück, Rest ' + q + ' Euro', q + ' Stück, Rest ' + (p - r) + ' Euro'],
        money + ' ÷ ' + p + ' = ' + q + ' (Stück) … ' + r + ' (Euro).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Es gibt ' + people + ' Kinder fahren mit dem Taxi in den Park. In jedes Taxi passen höchstens ' + cap + ' Personen. Wie viele Taxis braucht man mindestens?',
        (full + 1) + ' Taxis', [full + ' Taxis', (full + 2) + ' Taxis', r + ' Taxis'],
        people + ' ÷ ' + cap + ' = ' + full + ' (Taxis) … ' + r + ' (Personen); für die restlichen ' + r + ' Personen braucht man noch 1 weiteres Taxi (aufrunden), mindestens also ' + (full + 1) + ' Taxis!',
        { mode: 'fill', trap: 'Bei Rest aufrunden (mindestens benötigt)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Jeweils ' + need + ' Blumen werden zu einem Strauß gebunden. Der Blumenladen hat ' + tot + ' Blumen. Wie viele vollständige Sträuße lassen sich höchstens binden?',
        q + ' Sträuße', [(q + 1) + ' Sträuße', r + ' Sträuße', (q - 1) + ' Sträuße'],
        tot + ' ÷ ' + need + ' = ' + q + ' (Sträuße) … ' + r + ' (Blumen); die restlichen ' + r + ' Blumen reichen nicht für 1 Strauß (abrunden), höchstens also ' + q + ' Sträuße!',
        { mode: 'fill', trap: 'Bei Rest abrunden (höchstens möglich)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, 'Die Lehrerin hat ' + tot + ' Bonbons und möchte sie gleichmäßig verteilen an ' + d + ' Kinder ohne Rest. Wie viele Bonbons muss die Lehrkraft mindestens „dazukaufen“?',
        add + ' Punkte', [r + ' Punkte', d + ' Punkte', (add + d) + ' Punkte'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; es gibt bereits einen Rest von ' + r + ' Bonbons; mit weiteren ' + d + ' − ' + r + ' = ' + add + ' Bonbons reicht es genau für eine weitere Runde!',
        { mode: 'fill', trap: 'Rest ergänzen (Divisor minus Rest)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, 'In einer Schachtel sind ' + tot + ' Kekse, jeweils ' + d + ' Kekse kommen in eine Packung. Wie viele Kekse muss man mindestens „wegnehmen“, damit der Rest genau volle Packungen ergibt?',
        r + ' Stück', [(d - r) + ' Stück', q + ' Stück', d + ' Stück'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; nimmt man den Rest von ' + r + ' Keksen weg, geht die Division genau auf!',
        { mode: 'fill', trap: 'Zwischen Wegnehmen (Rest) und Dazugeben (Divisor minus Rest) unterscheiden' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, 'In „□ ÷ ' + d + ' = ' + q + ' … ★“: Wie groß darf der Dividend □ 【höchstens】 sein?',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'Damit der Dividend am größten wird, muss der Rest maximal sein (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: 'Größter Dividend erfordert größten Rest d - 1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['Rot', 'Gelb', 'Blau', 'Grün'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, 'In der Aula hängen Wimpel immer wieder in den 4 Farben „Rot, Gelb, Blau, Grün, Rot, Gelb, Blau, Grün …“. Welche Farbe hat der ' + n + ' . Wimpel?',
        ans, colors.filter(function (c) { return c !== ans; }),
        'Je 4 Wimpel bilden eine Gruppe: ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' Gruppen, Rest ' + r + ' Wimpel; Rest ' + r + ' entspricht der ' + (r || 4) + ' . Farbe in jeder Gruppe – ' + ans + '!',
        { mode: 'mc', trap: 'Bei periodischen Mustern den Rest der Position zuordnen' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['Rote Perle', 'Gelbe Perle', 'Blaue Perle', 'Weiße Perle', 'Grüne Perle'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(Knobelaufgabe) Ein Armband wird immer wieder mit 5er-Gruppen „Rot, Gelb, Blau, Weiß, Grün“ aufgefädelt. Welche Farbe hat die ' + n + ' . Perle? (Achtung: Kein Rest!)',
        'Grüne Perle', ['Rote Perle', 'Gelbe Perle', 'Weiße Perle'],
        n + ' ÷ 5 = ' + (n / 5) + ' Gruppen genau ohne Rest; diese Perle ist in der ' + (n / 5) + ' . Gruppe die 【letzte Perle】 – eine grüne Perle (nicht versehentlich die 1. rote Perle wählen!).',
        { mode: 'mc', trap: 'Geht die Periode auf (Rest 0), entspricht das dem letzten Element der Gruppe' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) In der Klasse 2A machen ' + boys + ' Jungen und ' + girls + ' Mädchen einen Bootsausflug. Jedes Boot fasst höchstens ' + cap + ' Personen. Wie viele Boote muss die Klasse mindestens mieten?',
        boats + ' Boote', [Math.floor(tot / cap) + ' Boote', (boats + 1) + ' Boote', (tot % cap) + ' Boote'],
        'Gesamtzahl der Personen = ' + boys + ' + ' + girls + ' = ' + tot + ' Kinder; ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' Boote … ' + (tot % cap) + ' Kinder (Rest); aufgerundet braucht man mindestens ' + boats + ' Boote.',
        { mode: 'word', trap: 'Zuerst Gesamtzahl addieren, dann für die Boote aufrunden' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, 'Sieh dir die Perlen auf dem abgebildeten Abakus an und schreibe die vierstellige Zahl auf:',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Tausender ' + d[0] + ', Hunderter ' + d[1] + ', Zehner ' + d[2] + ', Einer ' + d[3] + ', geschrieben als ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['Tausender', 'Hunderter', 'Zehner', 'Einer']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', 'dreitausend null fünfundvierzig', 'dreitausend fünfundvierzig', 'dreitausend null vier-fünf', 'dreihundertfünfundvierzig'],
        ['5 208', 'fünftausendzweihundert null acht', 'fünftausendzweihundertacht', 'fünftausend null zweihundert null acht', 'fünftausendzweihundertachtzig'],
        ['7 060', 'siebentausend null sechzig', 'siebentausendsechzig', 'siebentausend null sechs', 'siebentausendsechshundert']
      ]);
      return H.mkQ(1, 'Die vierstellige Zahl „ ' + pack[0] + ' “ als Zahlwort:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Nullen in der Mitte müssen als „Null“ gelesen werden, Nullen am Ende nicht; man liest „ ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', 'viertausend null sechs', 'viertausend null null sechs', 'viertausendsechzig', 'viertausendsechshundert'],
        ['6 009', 'sechstausend null neun', 'sechstausend null null neun', 'sechstausendneunzig', 'sechshundert null neun'],
        ['8 003', 'achttausend null drei', 'achttausend null null drei', 'achttausenddreißig', 'achttausenddreihundert']
      ]);
      return H.mkQ(1, 'Die vierstellige Zahl „ ' + pack[0] + ' “ als Zahlwort:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Zwei aufeinanderfolgende Nullen in der Mitte werden nur einmal als „Null“ gelesen; man liest „ ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['zweitausend null fünfzig', '2 050', '2 500', '2 005', '250'],
        ['fünftausenddreihundert null vier', '5 304', '5 340', '5 034', '534'],
        ['neuntausend null acht', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, 'Schreibe „ ' + pack[0] + ' “ in Ziffern:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Richte die vier Stellen Tausender, Hunderter, Zehner, Einer aus und fülle fehlende Stellen mit 0 auf: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, 'Welche der vier Zahlen „ ' + num + ' “: Welchen Wert hat die Ziffer „ ' + a + ' “ an welcher Stelle?',
        'Tausenderstelle', ['Hunderterstelle', 'Zehnerstelle', 'Zehntausenderstelle'],
        'Die 4. Stelle von rechts ist die Tausenderstelle; ' + a + ' steht für ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, 'Welche der vier Zahlen „ ' + num + ' “: Welchen Wert hat die Ziffer „ ' + b + ' “ hat welchen Stellenwert?',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' steht an der Hunderterstelle und bedeutet ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, 'Rechne: ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        'An der Hunderterstelle steht keine Ziffer, daher wird eine 0 ergänzt; zusammen ergibt das ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, 'Vergleiche „ ' + a + ' “ und „ ' + b + ' “, welche Zahl ist größer?',
        String(b), [String(a), 'Gleich groß', 'Nicht vergleichbar'],
        'Die Tausenderstelle ist gleich, bei den Hundertern gilt 9 > 8, also ' + b + ' größer.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'Zähle der Regel nach vorwärts: ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □. Welche Zahl gehört in □?',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        'Immer 500 dazurechnen: ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, 'Wie viele „ ' + unit + ' “ ergeben zusammen genau 1 000?',
        cnt + ' Stück', [(cnt * 2) + ' Stück', (cnt + 1) + ' Stück', (cnt === 10 ? 100 : 10) + ' Stück'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, 'Um wie viel ist die „kleinste vierstellige Zahl“ größer als die „größte dreistellige Zahl“?',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, 'wird von ' + th + ' Tausender und ' + t + ' Zehner ergeben welche Zahl?',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (Hunderter- und Einerstelle mit 0 auffüllen).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, 'Bei welcher der folgenden vierstelligen Zahlen muss man beim Lesen als chinesisches Zahlwort 【keine einzige „Null“】 aussprechen?',
        '3 400', ['3 040', '3 404', '3 004'],
        'Bei 3 400 stehen beide Nullen am Ende und werden nicht gelesen (man liest „dreitausendvierhundert“); die anderen drei Zahlen haben alle eine 0 in der Mitte, die als „Null“ gelesen werden muss!',
        { mode: 'mc', trap: 'Nullen am Ende nicht lesen, Nullen in der Mitte lesen' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, 'Lege mit den Ziffernkarten „0, 3, 6, 8“ (jede genau einmal) die 【kleinste vierstellige Zahl】. Wie lautet sie?',
        '3 068', ['0 368', '3 608', '3 680'],
        'An der Tausenderstelle darf keine 0 stehen. Zuerst kommt die kleinste Ziffer außer Null (3), dann die 0 an die Hunderterstelle und der Rest der Größe nach: 3 068!',
        { mode: 'fill', trap: 'Bei der kleinsten vierstelligen Zahl darf an der Tausenderstelle keine 0 stehen' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, 'Lege mit den Ziffernkarten „1, 4, 7, 9“ (jede genau einmal) die 【größte vierstellige gerade Zahl】. Wie lautet sie?',
        '9 714', ['9 741', '9 471', '7 914'],
        'Für eine gerade Zahl muss die gerade Ziffer 4 an die Einerstelle; die übrigen Ziffern 9, 7, 1 kommen absteigend nach vorn: 9 714 (9 741 ist ungerade!).',
        { mode: 'fill', trap: 'Für die größte gerade Zahl muss an der Einerstelle eine gerade Ziffer stehen' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, 'Starte bei „ ' + start + ' “ an und zähle 4-mal in 1er-Schritten rückwärts. Bei welcher Zahl kommst du an?',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Rückwärtszählen über den Tausender mit mehrfachem Zehnerübergang' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, 'Ordne „4 080, 4 008, 4 800, 4 088“ 【von klein nach groß】 (nur komplett richtig gibt Punkte):',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'Vergleiche zuerst die Hunderter, dann Zehner und Einer: 4 008 < 4 080 < 4 088 < 4 800.',
        { mode: 'mc', trap: 'Vierstellige Zahlen mit mehreren Nullen der Größe nach ordnen' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, 'Zähle alle Felder von „ ' + num + ' “ stecken 【insgesamt】 wie viele „100“?',
        h + ' Stück', [(h % 10) + ' Stück', Math.floor(h / 10) + ' Stück', (h * 10) + ' Stück'],
        'Jede 1 000 enthält 10-mal die 100, also enthält ' + num + ' insgesamt ' + h + ' -mal die 100 (nicht nur auf die Hunderterziffer schauen!).',
        { mode: 'fill', trap: 'Nur auf die Hunderterziffer geschaut und die Hunderter in den Tausendern vergessen' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(Knobelaufgabe) Auf einem Abakus mit Tausender-, Hunderter-, Zehner- und Einerstange werden alle 【5 Perlen】 aufgesteckt. Wie lauten die „größte vierstellige Zahl“ und die „kleinste vierstellige Zahl“, die man damit darstellen kann?',
        'Größte: 5 000, kleinste: 1 004', ['Größte: 5 000, kleinste: 1 040', 'Größte: 5 555, kleinste: 1 004', 'Größte: 4 100, kleinste: 1 004'],
        'Alle auf den Tausender ergibt die größte Zahl 5 000; 1 Perle am Tausender und die restlichen 4 am Einer ergibt die kleinste Zahl 1 004!',
        { mode: 'mc', trap: 'Mit fester Perlenzahl auf dem Abakus größte und kleinste vierstellige Zahl bilden' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(Knobelaufgabe) Bilde mit den Ziffernkarten „1, 5, 8, 9“ (jede genau einmal) eine vierstellige Zahl, die 【am nächsten an 6 000】 liegt. Wie lautet sie?',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 unterscheidet sich von 6 000 nur um 19 und liegt von allen Möglichkeiten am nächsten an 6 000!',
        { mode: 'mc', trap: 'Am nächsten an 6 000 liegt 59XX möglichst groß' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' Meter (m) sind wie viele Zentimeter (cm)?',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 Meter = 100 Zentimeter, also ' + m + ' Meter = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' Zentimeter sind wie viele Meter?',
        m + ' m', [(m * 10) + ' m', (m * 100) + ' m', (m + 1) + ' m'],
        'Je 100 Zentimeter sind 1 Meter, also ' + (m * 100) + ' Zentimeter = ' + m + ' Meter.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' Meter ' + cm + ' Zentimeter“ sind wie viele Zentimeter?',
        tot + ' Zentimeter', [(m * 10 + cm) + ' Zentimeter', (m + cm) + ' Zentimeter', (tot + 10) + ' Zentimeter'],
        m + ' Meter = ' + (m * 100) + ' Zentimeter, plus ' + cm + ' Zentimeter = ' + tot + ' Zentimeter.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' Zentimeter sind wie viele Meter und wie viele Zentimeter?',
        m + ' Meter ' + cm + ' Zentimeter', [cm + ' Meter ' + m + ' Zentimeter', (m * 10) + ' Meter ' + cm + ' Zentimeter', (m + 1) + ' Meter ' + cm + ' Zentimeter'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' Meter ' + cm + ' Zentimeter.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['Länge eines Bleistifts (ca. 16 Einheiten)', 'Zentimeter (cm)', 'Meter (m)', 'Gramm (g)', 'Liter (L)'],
        ['Länge einer Klassentafel (ca. 4 Einheiten)', 'Meter (m)', 'Zentimeter (cm)', 'Kilogramm (kg)', 'Milliliter (mL)'],
        ['Höhe eines Doppeldeckerbusses (ca. 4 Einheiten)', 'Meter (m)', 'Zentimeter (cm)', 'Gramm (g)', 'Minuten'],
        ['Breite eines Geschichtenbuchs (ca. 18 Einheiten)', 'Zentimeter (cm)', 'Meter (m)', 'Kilogramm (kg)', 'Stunden']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' “: Welche Längeneinheit passt am besten in die Klammer?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Für kürzere Gegenstände verwendet man Zentimeter (cm); für Tafel, Bus, Fahnenmast und Schwimmbecken verwendet man Meter (m).', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, 'Wie viele Zentimeter sind ein „halber Meter“?',
        '50 Zentimeter', ['5 Zentimeter', '500 Zentimeter', '10 Zentimeter'],
        '1 Meter = 100 Zentimeter, ein halber Meter = 100 ÷ 2 = 50 Zentimeter.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, 'Das rote Seil ist ' + a + ' cm lang, das blaue Seil ist ' + b + ' cm lang. Wie viele Meter und Zentimeter sind beide Seile zusammen lang?',
        '1 m ' + (tot - 100) + ' Zentimeter', ['1 m ' + tot + ' Zentimeter', '2 m ' + (tot - 100) + ' Zentimeter', (tot - 100) + ' Zentimeter'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 m ' + (tot - 100) + ' Zentimeter.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, 'Von einem 1 Meter langen Band werden ' + cut + ' Zentimeter abgeschnitten. Wie viele Zentimeter bleiben übrig?',
        rem + ' Zentimeter', [(cut - 1) + ' Zentimeter', (rem + 10) + ' Zentimeter', (100 + cut) + ' Zentimeter'],
        '1 Meter = 100 Zentimeter; 100 - ' + cut + ' = ' + rem + ' Zentimeter.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' ist 1 m 35 cm groß, ' + p[1] + ' ist 128 cm groß. Wer ist größer? Um wie viele Zentimeter?',
        p[0] + ' ist größer, um ' + diff + ' Zentimeter', [p[1] + ' ist größer, um ' + diff + ' Zentimeter', p[0] + ' ist größer, um 17 Zentimeter', 'Beide sind gleich groß'],
        '1 m 35 cm = 135 cm > 128 cm, größer um 135 - 128 = ' + diff + ' Zentimeter.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, 'Welches Messgerät eignet sich am besten, um die Länge der Laufbahn auf dem Schulhof zu messen?',
        'Messrad (oder langes Maßband)', ['15-cm-Lineal', 'Geodreieck', 'Waage'],
        'Für längere Strecken eignen sich ein Messrad oder ein langes Maßband.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'Seil A ist ' + a + ' cm lang, Seil B ist ' + b + ' cm lang. Wie viele cm muss Seil C lang sein, damit alle drei zusammen genau 2 Meter ergeben?',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 Meter = 200 cm; 200 - ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'Lukas macht Schritte von je 50 Zentimetern Länge. Wie viele Schritte geht er für genau ' + m + ' Meter?',
        steps + ' Schritte', [m + ' Schritte', (steps * 2) + ' Schritte', (steps + 1) + ' Schritte'],
        m + ' Meter = ' + (m * 100) + ' Zentimeter; ' + (m * 100) + ' ÷ 50 = ' + steps + ' Schritte.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' Meter ' + cm + ' Zentimeter“ sind wie viele Zentimeter? (Achtung: Bei der Zehnerstelle eine 0 ergänzen!)',
        tot + ' Zentimeter', [(m * 10 + cm) + ' Zentimeter', (m * 100 + cm * 10) + ' Zentimeter', (m + cm) + ' Zentimeter'],
        m + ' Meter = ' + (m * 100) + ' Zentimeter, plus ' + cm + ' Zentimeter = ' + tot + ' Zentimeter (nicht ' + (m * 10 + cm) + ' oder ' + (m * 100 + cm * 10) + ' Zentimeter!).',
        { mode: 'fill', trap: 'Umrechnung m in cm: Zehner-Null vergessen' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, 'Vergleiche „ ' + m + ' Meter ' + cm + ' Zentimeter“ und „ ' + v2 + ' Zentimeter“ – was ist länger?',
        v2 + ' Zentimeter ist länger', ['Beide sind gleich lang', m + ' Meter ' + cm + ' Zentimeter ist länger', 'Nicht vergleichbar'],
        m + ' Meter ' + cm + ' Zentimeter = ' + v1 + ' Zentimeter < ' + v2 + ' Zentimeter!',
        { mode: 'mc', trap: 'X m Y cm fälschlich als XY0 cm gelesen' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, 'Ordne „2 m 5 cm, 250 cm, 198 cm, 3 m“ von [kurz nach lang] (nur bei komplett richtiger Reihenfolge gibt es Punkte):',
        '198 cm < 2 m 5 cm < 250 cm < 3 m',
        ['198 cm < 250 cm < 2 m 5 cm < 3 m', '2 m 5 cm < 198 cm < 250 cm < 3 m', '3 m < 250 cm < 2 m 5 cm < 198 cm'],
        'Alles in cm umrechnen: 198 cm < 205 cm < 250 cm < 300 cm.',
        { mode: 'mc', trap: 'Gemischtes Ordnen von Metern und Zentimetern' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, 'Ein Stück Stoff ist ' + m + ' m lang. Es werden ' + cut + ' cm zum Basteln abgeschnitten. Wie viele „Zentimeter“ bleiben übrig?',
        rem + ' Zentimeter', [(cut - m) + ' Zentimeter', (rem + 100) + ' Zentimeter', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' Zentimeter'],
        m + ' Meter = ' + (m * 100) + ' Zentimeter; ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' Zentimeter.',
        { mode: 'fill', trap: 'Meter und Zentimeter ohne Umrechnung direkt subtrahiert' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' Höhe ' + a + ' cm groß und damit im Vergleich zu ' + p[1] + ' „kleiner“ um ' + diff + ' Zentimeter. ' + p[1] + ' ist wie viele Zentimeter groß?',
        b + ' Zentimeter', [(a - diff) + ' Zentimeter', (b + 10) + ' Zentimeter', (a + 100) + ' Zentimeter'],
        p[0] + ' ist kleiner, also ist ' + p[1] + ' größer, wir addieren: ' + a + ' + ' + diff + ' = ' + b + ' Zentimeter!',
        { mode: 'fill', trap: 'Umgekehrter Vergleich: bei ‚kleiner‘ addieren' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, 'Nachdem ein Seil in zwei gleich lange Teile gefaltet wurde, beträgt die gemessene Länge ' + half + ' Zentimeter. Wie viele Meter und Zentimeter war das Seil ursprünglich lang?',
        '1 m ' + (full - 100) + ' Zentimeter', [half + ' Zentimeter', '2 m ' + (full - 100) + ' Zentimeter', '1 m ' + half + ' Zentimeter'],
        'Ursprüngliche Länge = ' + half + ' + ' + half + ' = ' + full + ' Zentimeter = 1 m ' + (full - 100) + ' Zentimeter.',
        { mode: 'mc', trap: 'Nach Halbierung ursprüngliche Länge berechnen und in m und cm umrechnen' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Jonas sprang beim ersten Sprung 1 m 28 cm und beim zweiten Sprung 1 m 35 cm weit. Wie viele Zentimeter fehlen beiden Sprüngen zusammen noch bis 3 Meter?',
        rem + ' Zentimeter', [tot + ' Zentimeter', (rem + 100) + ' Zentimeter', (300 - j1) + ' Zentimeter'],
        'Beide Sprünge zusammen = 128 + 135 = 263 cm; bis 300 cm fehlen noch 300 - 263 = ' + rem + ' Zentimeter.',
        { mode: 'word', trap: 'Gemischte Einheiten erst in cm umrechnen, dann subtrahieren' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Ein 1 m 20 cm langer und ein 1 m 10 cm langer Bambusstab werden zusammengebunden. Die Überlappung in der Mitte ist 15 cm lang. Wie viele Zentimeter ist der zusammengebundene Stab insgesamt lang?',
        ans + ' Zentimeter', [(a + b) + ' Zentimeter', (a + b + ov) + ' Zentimeter', (a + b - 2 * ov) + ' Zentimeter'],
        '120 + 110 − 15 = ' + ans + ' Zentimeter (die Überlappung nur einmal abziehen!).',
        { mode: 'word', trap: 'Beim Zusammenfügen die Überlappungslänge einmal abziehen' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, 'Schau dir die abgebildete Uhr an. Wie spät ist es jetzt?',
        h + ' Uhr ' + m + ' Min.', [(h + 1) + ' Uhr ' + m + ' Min.', h + ' Uhr ' + (m / 5) + ' Min.', Math.round(m / 5) + ' Uhr ' + (h * 5) + ' Min.'],
        'Der kurze Zeiger (Stundenzeiger) steht kurz nach der ' + h + ', der lange Zeiger (Minutenzeiger) zeigt auf die Zahl ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' Min.), also ist es ' + h + ' Uhr ' + m + ' Min.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Schau dir die abgebildete Uhr an. Wie spät ist es jetzt?',
        h + ' Uhr 30 Min.', [h + ' Uhr 6 Min.', (h + 1) + ' Uhr 30 Min.', '6 Uhr ' + (h * 5) + ' Min.'],
        'Der Stundenzeiger steht zwischen ' + h + ' und ' + (h === 12 ? 1 : h + 1) + ' genau in der Mitte, der Minutenzeiger zeigt auf die 6, das ist ' + h + ' Uhr 30 (' + h + ' :30 Uhr).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' Stunden sind wie viele Minuten?',
        (hrs * 60) + ' Minuten', [(hrs * 100) + ' Minuten', (hrs * 30) + ' Minuten', (hrs + 60) + ' Minuten'],
        '1 Stunde = 60 Minuten, ' + hrs + ' × 60 = ' + (hrs * 60) + ' Minuten.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '„1 Stunde ' + m + ' Minuten“ sind wie viele Minuten?',
        tot + ' Minuten', [(100 + m) + ' Minuten', (m + 1) + ' Minuten', (tot + 10) + ' Minuten'],
        '60 + ' + m + ' = ' + tot + ' Minuten.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' Minuten sind wie viele Stunden und Minuten?',
        '1 Stunde ' + m + ' Minuten', ['1 Stunde ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' Minuten', '2 Stunden ' + m + ' Minuten', '1 Stunde ' + (60 - m) + ' Minuten'],
        tot + ' − 60 = ' + m + ', also 1 Stunde ' + m + ' Minuten.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, 'Der Minutenzeiger wandert im Uhrzeigersinn von der Zahl 12 bis zur Zahl ' + g + '. Wie viele Minuten sind vergangen?',
        (g * 5) + ' Minuten', [g + ' Minuten', (g * 10) + ' Minuten', (g * 60) + ' Minuten'],
        'Für jeden großen Schritt braucht der Minutenzeiger 5 Minuten; bei ' + g + ' großen Schritten = ' + g + ' × 5 = ' + (g * 5) + ' Minuten.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, 'Der Deutschunterricht beginnt um ' + h + ' Uhr ' + m1 + ' Min. und endet um ' + h + ' Uhr ' + m2 + ' Min. Wie viele Minuten dauert die Stunde?',
        (m2 - m1) + ' Minuten', [(m2 + m1) + ' Minuten', m2 + ' Minuten', (m2 - m1 + 10) + ' Minuten'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' Minuten.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'Es ist jetzt ' + h + ' Uhr ' + m + ' Min. Wie spät ist es in 1 Stunde?',
        (h + 1) + ' Uhr ' + m + ' Min.', [h + ' Uhr ' + (m + 1) + ' Min.', (h + 2) + ' Uhr ' + m + ' Min.', (h + 1) + ' Uhr ' + (m + 10) + ' Min.'],
        'Nach 1 Stunde rückt der Stundenzeiger um 1 Zahl weiter, die Minuten bleiben gleich: ' + (h + 1) + ' Uhr ' + m + ' Min.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, 'Wie viele Minuten sind jeweils eine „halbe Stunde“ und „eine Stunde“?',
        '30 Minuten und 60 Minuten', ['50 Minuten und 100 Minuten', '15 Minuten und 30 Minuten', '20 Minuten und 60 Minuten'],
        '1 Stunde = 60 Minuten, eine halbe Stunde = 30 Minuten.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'Ein Zeichentrickfilm beginnt um ' + h + ' Uhr ' + m1 + ' Min. und dauert ' + dur + ' Minuten. Um wie viel Uhr endet er?',
        h + ' Uhr ' + (m1 + dur) + ' Min.', [(h + 1) + ' Uhr ' + (m1 + dur) + ' Min.', h + ' Uhr ' + dur + ' Min.', h + ' Uhr ' + (m1 + dur - 10) + ' Min.'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' Min., also ist es ' + h + ' Uhr ' + (m1 + dur) + ' Min.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, 'Wenn der Minutenzeiger auf der Uhr im Uhrzeigersinn „1 ganze Runde“ dreht, um wie viele große Striche bewegt sich der Stundenzeiger?',
        '1 großer Strich (1 Stunde)', ['5 große Striche', '12 große Striche', '60 große Striche'],
        '1 Runde des Minutenzeigers = 60 Minuten = 1 Stunde; der Stundenzeiger bewegt sich genau um 1 großen Strich.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, 'Schau dir die abgebildete Uhr an. Welche der folgenden Uhrzeiten stimmt am genauesten?',
        h + ' Uhr ' + m + ' Min.', [(h + 1) + ' Uhr ' + m + ' Min.', h + ' Uhr ' + (m + 5) + ' Min.', h + ' Uhr ' + (m - 5) + ' Min.'],
        'Der Stundenzeiger steht kurz nach der ' + h + ', der Minutenzeiger steht hinter ' + (Math.floor(m / 5) * 5) + ' Min. und ' + (m % 5) + ' kleine Striche weiter, also ' + h + ' Uhr ' + m + ' Min.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, 'Schau dir die abgebildete Uhr an. Wie spät ist es jetzt? (Häufige Falle: Achtung, der kurze Zeiger steht noch vor der ' + (h + 1) + '!)',
        h + ' Uhr 55 Min.', [(h + 1) + ' Uhr 55 Min.', (h + 1) + ' Uhr 11 Min.', h + ' Uhr 11 Min.'],
        'Der Minutenzeiger zeigt auf die 11 (55 Min.), also kurz vor der vollen Stunde. Obwohl der kurze Zeiger sehr nah an der ' + (h + 1) + ' steht, überschreitet er noch nicht die ' + (h + 1) + ', also ist es noch ' + h + ' Uhr 55 Min.!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Bei 55 Min. steht der Stundenzeiger nah an der nächsten Stunde – Gefahr, 1 Stunde zu viel abzulesen' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'Die Vorlesezeit beginnt um ' + h + ' Uhr 40 Min. und dauert bis ' + (h + 1) + ' Uhr 15 Min. Wie viele Minuten dauert sie insgesamt? (Über die volle Stunde hinweg!)',
        '35 Minuten', ['25 Minuten', '55 Minuten', '75 Minuten'],
        'Schrittweise bis zur vollen Stunde rechnen: ' + h + ':40 → ' + (h + 1) + ':00 Uhr sind 20 Minuten; ' + (h + 1) + ':00 → ' + (h + 1) + ':15 Uhr sind 15 Minuten; zusammen 20 + 15 = 35 Minuten!',
        { mode: 'fill', trap: 'Bei Stundenübergang Minuten nicht einfach groß minus klein rechnen' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, 'Der Kunstkurs beginnt um ' + h + ' Uhr 45 beginnt der Unterricht und dauert 35 Minuten. Um wie viel Uhr ist er zu Ende?',
        (h + 1) + ' Uhr 20', [h + ' Uhr 80', (h + 1) + ' Uhr 10', (h + 1) + ' Uhr 35'],
        '45 + 35 = 80 Min. = 1 Std. 20 Min., mit Übertrag ergibt das ' + (h + 1) + ' Uhr 20!',
        { mode: 'mc', trap: '60 Minuten ergeben 1 Stunde (nicht 100)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'Der Bus kommt um ' + h + ' Uhr 10 an der Endhaltestelle an. Die Fahrt dauerte 30 Minuten. Um wie viel Uhr ist der Bus abgefahren?',
        (h - 1) + ' Uhr 40', [h + ' Uhr 40', (h - 1) + ' Uhr 20', (h - 1) + ' Uhr 80'],
        'Von 10 Min. kann man 30 Min. nicht abziehen; 1 Std. in 60 Min. umwandeln: ' + (h - 1) + ' Uhr 70 − 30 Min. = ' + (h - 1) + ' Uhr 40!',
        { mode: 'mc', trap: 'Beim Rückwärtsrechnen über die volle Stunde 60 Min. entlehnen' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, 'Die Wanduhr im Bild geht „10 Minuten vor“. Wie spät ist es in Wirklichkeit?',
        h + ' Uhr 15', [h + ' Uhr 35', (h - 1) + ' Uhr 15', h + ' Uhr 25'],
        'Das Zifferblatt zeigt ' + h + ' Uhr 25. Da die Uhr 10 Minuten „vorgeht“, muss man für die richtige Zeit 10 Minuten abziehen: ' + h + ' Uhr 15 (auf keinen Fall addieren!).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Geht die Uhr vor, für die richtige Zeit subtrahieren' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' hat 1 Stunde 10 Minuten gelernt, ' + p[1] + ' hat 75 Minuten gelernt. Wer hat länger gelernt und um wie viele Minuten länger?',
        p[1] + ' hat länger gelernt, um 5 Minuten', [p[0] + ' hat länger gelernt, um 35 Minuten', p[1] + ' hat länger gelernt, um 65 Minuten', 'Beide gleich lang'],
        '1 Std. 10 Min. = 60 + 10 = 70 Min. < 75 Min., ' + p[1] + ' hat 75 − 70 = 5 Minuten länger gelernt.',
        { mode: 'mc', trap: '1 Std. 10 Min. fälschlich als 110 Min. gerechnet' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(Sachaufgabe) Die erste Stunde beginnt morgens um 8 Uhr 30 (35 Minuten), danach gibt es 15 Minuten Pause, und dann folgt die zweite Stunde (35 Minuten). Um wie viel Uhr endet die zweite Stunde?',
        '9 Uhr 55', ['9 Uhr 40', '10 Uhr 05', '9 Uhr 15'],
        'Gesamtdauer = 35 + 15 + 35 = 85 Minuten = 1 Stunde 25 Minuten; 8 Uhr 30 plus 1 Stunde 25 Minuten = 9 Uhr 55!',
        { mode: 'word', trap: 'Drei Zeitspannen addieren und in Stunden umrechnen' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(Sachaufgabe) Der Besuch im Wissenschaftsmuseum beginnt um 8 Uhr 45 vormittags und endet um 11 Uhr 20 vormittags. Wie viele Stunden und Minuten dauert der Besuch insgesamt?',
        '2 Stunden 35 Minuten', ['3 Stunden 25 Minuten', '2 Stunden 25 Minuten', '3 Stunden 35 Minuten'],
        '8:45 → 10:45 sind 2 Stunden; 10:45 → 11:20 sind 35 Minuten; zusammen 2 Stunden 35 Minuten!',
        { mode: 'word', trap: 'Über zwei Stunden mit Minuten-Entlehnung rechnen' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, 'Für welche Tageszeiten stehen die englischen Abkürzungen „a.m.“ und „p.m.“ jeweils?',
        'a.m. steht für vormittags, p.m. für nachmittags',
        ['a.m. steht für nachmittags, p.m. für vormittags', 'Beide stehen für den Morgen', 'a.m. steht für abends, p.m. für mittags'],
        'Für den Vormittag (12 Uhr Mitternacht bis vor 12 Uhr mittags) verwendet man a.m.; für den Nachmittag/Abend (12 Uhr mittags bis vor Mitternacht) verwendet man p.m.', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'Leon frühstückt jeden Morgen um 7 Uhr 30 vor der Schule. Wie schreibt man diese Uhrzeit?',
        '7:30 a.m. (7 Uhr 30 vormittags)', ['7:30 p.m. (7 Uhr 30 nachmittags)', '19:30 a.m.', '7 Uhr 30 nachmittags'],
        'Der Morgen gehört zum Vormittag (a.m.).', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, 'Die Familie isst abends um Punkt 7 Uhr zu Abend. Wie schreibt man das im 12-Stunden-Format?',
        '7:00 p.m. (7 Uhr nachmittags/abends)', ['7:00 a.m. (7 Uhr vormittags/morgens)', '7 Uhr morgens', '7:00 noon'],
        'Alles nach 12 Uhr mittags bis vor Mitternacht gehört zur zweiten Tageshälfte (p.m.), 7 Uhr abends schreibt man als 7:00 p.m.', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, 'Wie viele Stunden hat ein Tag insgesamt? Wie viele volle Umdrehungen macht der Stundenzeiger dabei auf dem Zifferblatt?',
        '24 Stunden, 2 Umdrehungen', ['12 Stunden, 1 Umdrehung', '24 Stunden, 1 Umdrehung', '60 Stunden, 2 Umdrehungen'],
        '12 Stunden vormittags + 12 Stunden nachmittags = 24 Stunden; der Stundenzeiger dreht sich 2 volle Runden.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' Tage haben insgesamt wie viele Stunden?',
        (d * 24) + ' Stunden', [(d * 12) + ' Stunden', (d * 60) + ' Stunden', (d + 24) + ' Stunden'],
        '1 Tag = 24 Stunden, ' + d + ' Tage = ' + d + ' × 24 = ' + (d * 24) + ' Stunden.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, 'Welche der folgenden Uhrzeiten ist am selben Tag am „frühesten“?',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        'Vormittags (a.m.) ist früher als nachmittags (p.m.), also ist 8:15 a.m. am frühesten.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, 'Welche der folgenden Uhrzeiten ist am selben Tag am „spätesten“?',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        '10:20 p.m. abends liegt am nächsten an Mitternacht und ist die späteste Uhrzeit.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, 'Nach der Schule schaut Mia auf die Wanduhr im Bild, bevor sie Hausaufgaben macht. Wie schreibt man diese Uhrzeit?',
        '3:45 p.m. (3 Uhr 45 nachmittags)', ['3:45 a.m. (3 Uhr 45 morgens)', '4:45 p.m.', '3:09 p.m.'],
        'Nach der Schule ist nachmittags (p.m.). Die Uhr zeigt 3 Uhr 45, also 3:45 p.m.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, 'Die Bibliothek öffnet morgens um ' + h + ' Uhr. Wie viel Uhr ist es ' + add + ' Stunden später?',
        'vormittags ' + (h + add) + ' Uhr', ['nachmittags ' + (h + add) + ' Uhr', 'vormittags ' + (h + add + 1) + ' Uhr', 'vormittags ' + (h - add) + ' Uhr'],
        h + ' + ' + add + ' = ' + (h + add) + ', es ist noch vor 12 Uhr mittags, also vormittags ' + (h + add) + ' Uhr.', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, 'nachmittags ' + h + ' Uhr Punkt beginnt das Schwimmtraining. Wie spät ist es ' + add + ' Stunden später?',
        'nachmittags ' + (h + add) + ' Uhr', ['vormittags ' + (h + add) + ' Uhr', 'nachmittags ' + (h + add + 1) + ' Uhr', 'nachmittags ' + (h + 1) + ' Uhr'],
        'nachmittags ' + (h + add) + ' Uhr.', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, 'Wie viele Stunden sind ein „halber Tag“?',
        '12 Stunden', ['6 Stunden', '24 Stunden', '30 Stunden'],
        '1 Tag = 24 Stunden, ein halber Tag = 24 ÷ 2 = 12 Stunden.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, 'Welche Uhrzeit ist der genaue Beginn eines neuen Tages?',
        '12 Uhr Mitternacht (nachts)', ['12 Uhr mittags', '6 Uhr morgens (Sonnenaufgang)', '6 Uhr abends (Sonnenuntergang)'],
        'Jeder Tag beginnt um 12 Uhr Mitternacht und endet in der nächsten Nacht um 12 Uhr Mitternacht (insgesamt 24 Stunden).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, 'Beim Mittagessen zeigt die Uhr 12 Uhr 30. Schreibt man das als „vormittags (a.m.)“ oder „nachmittags (p.m.)“?',
        '12 Uhr 30 nachmittags (12:30 p.m.)', ['12 Uhr 30 nachts/vormittags (12:30 a.m.)', 'Weder vormittags noch nachmittags', '1 Uhr 30 nachmittags'],
        'Nach 12 Uhr mittags beginnt der Nachmittag (p.m.)! 12 Uhr 30 mittags schreibt man 12:30 p.m.; 12:30 a.m. ist mitten in der Nacht!',
        { mode: 'mc', trap: '12:30 mittags fälschlich als a.m. geschrieben' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'Mitten in der Nacht, wenn alle schon schlafen, 15 Minuten nach Mitternacht (12 Uhr 15) — schreibt man „a.m.“ oder „p.m.“?',
        '12:15 a.m. (0 Uhr 15 nachts)', ['12:15 p.m. (12 Uhr 15 mittags)', '1:15 p.m.', '12:15 noon'],
        '12 Uhr Mitternacht ist der Beginn eines neuen Tages, daher ist 15 Minuten nach Mitternacht 12:15 a.m. (0 Uhr 15 nachts)!',
        { mode: 'mc', trap: '12:15 nachts fälschlich als p.m. geschrieben' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, 'Jetzt ist es vormittags ' + h + ' Uhr Punkt. Wie spät ist es ' + add + ' Stunden später? (Achte auf den Übergang über 12 Uhr mittags!)',
        'nachmittags ' + end + ' Uhr', ['vormittags ' + end + ' Uhr', 'nachmittags ' + (h + add) + ' Uhr', 'vormittags ' + (h + add) + ' Uhr'],
        'Von vormittags ' + h + ' Uhr bis 12 Uhr mittags vergehen ' + (12 - h) + ' Std., die übrigen ' + end + ' Std. fallen in den Nachmittag, also nachmittags ' + end + ' :00 Uhr!',
        { mode: 'mc', trap: 'Beim Überschreiten des Mittags vormittags/nachmittags vergessen umzustellen' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'Ein Geschäft hat von vormittags ' + h1 + ' Uhr bis nachmittags ' + h2 + ' Uhr geöffnet. Wie viele Stunden hat es insgesamt geöffnet?',
        diff + ' Stunden', [Math.abs(h1 - h2) + ' Stunden', (diff + 1) + ' Stunden', (diff - 1) + ' Stunden'],
        'vormittags ' + h1 + ' Uhr bis 12 Uhr mittags sind es ' + (12 - h1) + ' Std., von 12 Uhr mittags bis nachmittags ' + h2 + ' Uhr sind es ' + h2 + ' Std., insgesamt ' + diff + ' Std. (nicht ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Bei Zeitspannen über Mittag die Stunden nicht einfach direkt subtrahieren' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, 'Ordne die vier Uhrzeiten desselben Tages „12:30 p.m., 9:00 a.m., 12:30 a.m., 3:00 p.m.“ von früh nach spät (Punkte nur bei komplett richtiger Reihenfolge):',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. ist früh am Morgen (nachts) am frühesten! Danach folgt 9:00 a.m., mittags 12:30 p.m. und zuletzt 3:00 p.m.',
        { mode: 'mc', trap: '12:30 a.m. ist die früheste Uhrzeit des Tages' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, 'Ab „vormittags ' + h + ' Uhr Punkt“ vergehen genau 12 Stunden. Welche Uhrzeit ist es dann?',
        'nachmittags ' + h + ' Uhr', ['vormittags ' + h + ' Uhr', 'am nächsten Tag früh um ' + h + ' Uhr', '12 Uhr nachmittags/mittags'],
        'Nach 12 Stunden wechselt es genau von vormittags zur gleichen Stundenzahl am Nachmittag: nachmittags ' + h + ' :00 Uhr!',
        { mode: 'mc', trap: 'Nach 12 Stunden bleibt die Stundenzahl gleich, aber vormittags/nachmittags wechselt' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(Sachaufgabe) Hannah geht abends um ' + bed + ' Uhr Punkt (' + bed + ':00 p.m.) schlafen und steht am nächsten Morgen um ' + wake + ' Uhr Punkt (' + wake + ':00 a.m.) wieder auf. Wie viele Stunden hat sie insgesamt geschlafen?',
        hrs + ' Stunden', [Math.abs(bed - wake) + ' Stunden', (hrs + 2) + ' Stunden', (hrs - 1) + ' Stunden'],
        'Abends ' + bed + ' Uhr bis 12 Uhr Mitternacht sind es ' + (12 - bed) + ' Std., von Mitternacht bis morgens ' + wake + ' Uhr sind es ' + wake + ' Std., insgesamt ' + hrs + ' Std.!',
        { mode: 'word', trap: 'Schlafdauer über Mitternacht in zwei Abschnitten addieren' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(Sachaufgabe) Die Ausstellung ist von 10 Uhr 30 vormittags bis 2 Uhr nachmittags geöffnet. Wie viele Stunden und Minuten ist sie insgesamt geöffnet?',
        '3 Stunden 30 Minuten', ['4 Stunden 30 Minuten', '8 Stunden 30 Minuten', '2 Stunden 30 Minuten'],
        '10:30 Uhr → 12:00 Uhr mittags = 1 Stunde 30 Minuten; plus 12:00 Uhr → 14:00 Uhr = 2 Stunden; zusammen 3 Stunden 30 Minuten!',
        { mode: 'word', trap: 'Gesamtöffnungszeit über den Mittag mit halber Stunde' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, 'Welcher der folgenden Beträge ist ein gesetzlicher „Geldschein“ in Hongkong?',
        '50 Dollar', ['5 Dollar', '2 Dollar', '30 Dollar'],
        'In Hongkong gibt es Geldscheine im Wert von 10, 20, 50, 100, 500 und 1000 Dollar; 5 Dollar und 2 Dollar sind Münzen, einen 30-Dollar-Schein gibt es nicht.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, 'Einen ' + pack[0] + ' -Dollar-Schein kann man genau gegen wie viele ' + pack[1] + ' -Dollar-Scheine tauschen?',
        pack[2] + ' Aufkleber', [(pack[2] * 2) + ' Aufkleber', (pack[2] + 1) + ' Aufkleber', (pack[2] - 1 || 10) + ' Aufkleber'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' Stück.', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'In einem Glücksumschlag sind ' + n100 + ' × 100-Dollar-Schein, ' + n50 + ' × 50-Dollar-Schein und ' + n20 + ' × 20-Dollar-Schein. Wie viele Dollar sind das insgesamt?',
        tot + ' Euro', [(tot + 20) + ' Euro', (tot - 50) + ' Euro', (n100 + n50 + n20) + ' Euro'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'Auf dem Preisschild im Spielzeugregal steht „$' + d + '.' + c + ' 0“. Wie viele Dollar und wie viele 10-Cent-Einheiten sind das?',
        d + ' Dollar ' + c + ' Jiao', [d + ' Dollar ' + (c * 10) + ' Jiao', c + ' Dollar ' + d + ' Jiao', (d + c) + ' Euro'],
        'Vor dem Punkt stehen die Dollar (' + d + ' Dollar), an der ersten Stelle nach dem Punkt stehen die 10-Cent-Einheiten (' + c + ' × 10 Cent).', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, 'Eine Schachtel Buntstifte kostet „ ' + d + ' Dollar ' + c + ' × 10 Cent“. Wie steht der Preis auf dem Preisschild?',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' Dollar ' + c + ' × 10 Cent schreibt man auf dem Preisschild als $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, 'Ein Federmäppchen kostet ' + price + ' Dollar. Man bezahlt mit einem 100-Dollar-Schein. Wie viele Dollar Wechselgeld bekommt man zurück?',
        change + ' Euro', [(change + 10) + ' Euro', (change - 10) + ' Euro', price + ' Euro'],
        '100 − ' + price + ' = ' + change + ' €.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, 'Ein Buch kostet ' + p1 + ' Dollar, ein Puzzle kostet ' + p2 + ' Dollar. Wie viele Dollar muss man für beide zusammen bezahlen?',
        tot + ' Euro', [Math.abs(p1 - p2) + ' Euro', (tot - 10) + ' Euro', (tot + 10) + ' Euro'],
        p1 + ' + ' + p2 + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'Mia kauft eine Schachtel Sushi für $' + price.toFixed(2) + ' und bezahlt mit einem 50-Dollar-Schein. Wie viele Dollar Wechselgeld bekommt sie zurück?',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        '50 Dollar minus ' + d + ' Dollar ergibt ' + (50 - d) + ' Dollar, minus 50 Cent ergibt $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'Im Portemonnaie sind 1 × 50-Dollar-Schein, ' + n10 + ' × 10-Dollar-Münze und ' + n5 + ' × 5-Dollar-Münze. Wie viele Dollar sind das insgesamt?',
        tot + ' Euro', [(tot + 5) + ' Euro', (tot - 10) + ' Euro', (50 + n10 + n5) + ' Euro'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, 'Welcher ist der Geldschein mit dem 【größten】 Wert, der derzeit in Hongkong im Umlauf ist?',
        '1 000 Dollar', ['500 Dollar', '100 Dollar', '2 000 Dollar'],
        'Der größte Geldschein in Hongkong ist der 1 000-Dollar-Schein (umgangssprachlich „Goldener Ochse“ genannt).', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'Ein Brot kostet $' + d1 + '.30, eine Milch kostet $' + d2 + '.50. Wie viele Dollar kosten beide zusammen?',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'Dollar plus Dollar ergibt ' + (d1 + d2) + ' Dollar, 30 Cent plus 50 Cent sind 80 Cent, zusammen $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, 'Welcher der folgenden Artikel ist am „günstigsten“?',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'Vergleiche zuerst die Dollar (19 < 20), dann die Cent (80 Cent < 90 Cent), also ist $19.80 am günstigsten.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, 'Vergleiche die beiden Preise „$' + d + '.50“ und „$' + d + '.05“. Welche der folgenden Aussagen ist „richtig“?',
        '$' + d + '.50 sind ' + d + ' Dollar und 50 Cent, also teurer als $' + d + '.05(' + d + ' Dollar und 5 Cent)',
        ['Beide Preise sind gleich teuer, beide sind ' + d + ' Dollar und 50 Cent', '$' + d + '.05 ist teurer', '$' + d + '.50 sind ' + d + ' Dollar und 5 Cent'],
        'Die 1. Stelle nach dem Punkt sind die Zehner-Cent (50 Cent = 5 × 10 Cent), die 2. Stelle sind die Cent (05 Cent) – der Unterschied beträgt 45 Cent!',
        { mode: 'mc', trap: 'Verwechslung von .50 (50 Cent) und .05 (5 Cent)' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'Ein Spielzeug kostet $' + price.toFixed(2) + ' und wird mit einem 50-Dollar-Schein bezahlt. Wie viele Dollar Wechselgeld gibt es? (Achtung: 1 Dollar in 100 Cent wechseln!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (nicht versehentlich $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Beim Abziehen von Dollar und Cent von vollen Dollar vergessen, 1 Dollar zu wechseln' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'Lukas hat nur „20-Dollar“-Scheine bei sich. Er möchte ein Spielzeug für ' + price + ' Dollar kaufen. Wie viele 20-Dollar-Scheine muss er mindestens bezahlen?',
        notes + ' Aufkleber', [(notes - 1) + ' Aufkleber', (notes + 1) + ' Aufkleber', price + ' Aufkleber'],
        (notes - 1) + ' Scheine sind nur ' + ((notes - 1) * 20) + ' Dollar und reichen nicht; man braucht mindestens ' + notes + ' Scheine (zusammen ' + (notes * 20) + ' Dollar)!',
        { mode: 'fill', trap: 'Anzahl der Geldscheine aufrunden' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'Ein Schulranzen kostet ' + p + ' Dollar. Mama bezahlt mit 【2 Scheinen zu 50 Dollar】. Wie viele Dollar Wechselgeld bekommt sie zurück?',
        change + ' Euro', [(p - 50) + ' Euro', (change + 10) + ' Euro', (50 + change) + ' Euro'],
        '2 × 50 Dollar = 100 Dollar; Wechselgeld: 100 - ' + p + ' = ' + change + ' €.',
        { mode: 'fill', trap: 'Bei mehreren Scheinen zuerst den Gesamtbetrag berechnen' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'Ein Saft kostet $' + d1 + '.50, ein Kuchen kostet $' + d2 + '.50. Wie viele Dollar muss man für beides zusammen bezahlen?',
        tot + ' Euro', [(d1 + d2) + ' Euro', '$' + (d1 + d2) + '.50', (tot + 1) + ' Euro'],
        '50 Cent + 50 Cent = 1 Dollar, also ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' Dollar!',
        { mode: 'fill', trap: 'Zwei Mal 50 Cent ergeben zusammen 1 Dollar' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'Leon hat nur einen 50-Dollar-Schein. Er möchte ein Geschichtenbuch für ' + p1 + ' Dollar und eine Kiste Bauklötze für ' + p2 + ' Dollar kaufen. Reicht sein Geld? Wie viele Dollar fehlen noch?',
        'Es reicht nicht, es fehlen noch ' + need + ' Euro', ['Es reicht, übrig bleiben ' + need + ' Euro', 'Es reicht nicht, es fehlen noch 22 Dollar', 'Genau passend'],
        'Gesamtpreis = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' Dollar > 50 Dollar, es fehlen noch ' + (p1 + p2) + ' − 50 = ' + need + ' €.',
        { mode: 'mc', trap: 'Prüfen, ob das Geld reicht, und den Fehlbetrag berechnen' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Eine Packung Knete kostet ' + p + ' Dollar. Tante Anna kauft 3 Packungen und bezahlt mit einem 100-Dollar-Schein. Wie viele Dollar Wechselgeld bekommt sie zurück?',
        change + ' Euro', [tot + ' Euro', (100 - p) + ' Euro', (change + 10) + ' Euro'],
        'Gesamtpreis für 3 Packungen = ' + p + ' × 3 = ' + tot + ' Dollar; Wechselgeld = 100 - ' + tot + ' = ' + change + ' €.',
        { mode: 'word', trap: 'Zuerst den Gesamtpreis multiplizieren, dann von 100 Dollar abziehen' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(Knobelaufgabe) Wie viele Geldscheine braucht man 【mindestens】, um mit den aktuellen Hongkonger Geldscheinen (10, 20, 50, 100 Dollar) genau „80 Dollar“ zu bilden, und welche sind es?',
        '3 Scheine (je 1 × 50 Dollar, 20 Dollar und 10 Dollar)',
        ['4 Scheine (4 × 20 Dollar)', '2 Scheine (50 Dollar und 30 Dollar)', '8 Scheine (8 × 10 Dollar)'],
        'Es gibt keinen 30-Dollar-Schein! Man braucht mindestens 1 × 50 Dollar + 1 × 20 Dollar + 1 × 10 Dollar = 3 Geldscheine.',
        { mode: 'mc', trap: 'Geldscheine geschickt zusammensetzen (kein 30-Dollar-Schein)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Schau dir die Balkenwaage auf dem Bild an. Was ist „schwerer“, der Apfel oder die Birne?',
        leftHeavy ? 'Der Apfel ist schwerer' : 'Die Birne ist schwerer',
        [leftHeavy ? 'Die Birne ist schwerer' : 'Der Apfel ist schwerer', 'Beide sind gleich schwer', 'Nicht vergleichbar'],
        'Die Seite der Waage, die „nach unten sinkt“, ist schwerer, die obere Seite ist leichter, also ist ' + (leftHeavy ? 'Apfel' : 'Birne') + ' schwerer.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('Apfel', 'Birne', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, 'Schau dir die Waage auf dem Bild an (1 großer Teilstrich entspricht 100 g). Wie viel Gramm (g) wiegt diese Packung Kekse?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'Der Zeiger zeigt genau auf ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, 'Wie viel Gramm (g) sind 1 Kilogramm (kg)?',
        '1 000 Gramm', ['100 Gramm', '10 Gramm', '500 Gramm'],
        '1 Kilogramm = 1 000 Gramm.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' Kilogramm sind wie viel Gramm?',
        (kg * 1000) + ' Gramm', [(kg * 100) + ' Gramm', (kg * 10) + ' Gramm', (kg + 1000) + ' Gramm'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' Gramm.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['Eine Tüte Chips (ca. 60 Einheiten)', 'Gramm (g)', 'Kilogramm (kg)', 'Zentimeter (cm)', 'Meter (m)'],
        ['Eine große Wassermelone (ca. 4 Einheiten)', 'Kilogramm (kg)', 'Gramm (g)', 'Zentimeter (cm)', 'Stunden'],
        ['Eine Münze (ca. 5 Einheiten)', 'Gramm (g)', 'Kilogramm (kg)', 'Meter (m)', 'Liter (L)'],
        ['Das Gewicht eines Grundschulkindes (ca. 25 Einheiten)', 'Kilogramm (kg)', 'Gramm (g)', 'Zentimeter (cm)', 'Milliliter (mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' “ – welche Gewichtseinheit passt am besten in die Klammer?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Für leichtere Dinge verwendet man Gramm (g); für schwerere Dinge oder das Körpergewicht verwendet man Kilogramm (kg).', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, 'Schau dir das Bild an: Die beiden Waagschalen der Balkenwaage sind im Gleichgewicht. Auf der linken Schale liegt 1 Orange, auf der rechten Schale liegt ein 200-g-Gewichtsstück. Wie viel Gramm wiegt die Orange?',
        '200 Gramm', ['100 Gramm', '400 Gramm', '0 Gramm'],
        'Eine waagerechte Balkenwaage bedeutet, dass beide Seiten gleich schwer sind. Die Orange wiegt also 200 Gramm.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 Orange', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, 'Wie viel Gramm sind „ein halbes Kilogramm“?',
        '500 Gramm', ['50 Gramm', '5 Gramm', '250 Gramm'],
        'Die Hälfte von 1 000 Gramm sind 500 Gramm.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'Eine Packung Kekse wiegt ' + a + ' Gramm, eine Packung Erdnüsse wiegt ' + b + ' Gramm. Wie viel Gramm wiegen beide zusammen?',
        tot + ' Gramm', [Math.abs(a - b) + ' Gramm', (tot + 100) + ' Gramm', (tot - 100) + ' Gramm'],
        a + ' + ' + b + ' = ' + tot + ' Gramm.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'Jedes Päckchen Butter wiegt ' + g + ' Gramm. Wie viele Päckchen Butter wiegen zusammen genau 1 Kilogramm?',
        cnt + ' Päckchen', [(cnt * 2) + ' Päckchen', (cnt + 1) + ' Päckchen', '10 Päckchen'],
        '1 Kilogramm = 1 000 Gramm, ' + cnt + ' × ' + g + ' = 1 000 Gramm.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, 'Von einer 1-Kilogramm-Packung Zucker werden für einen Kuchen ' + use + ' Gramm verbraucht. Wie viel Gramm bleiben übrig?',
        rem + ' Gramm', [(use - 100) + ' Gramm', (rem + 100) + ' Gramm', (1000 + use) + ' Gramm'],
        '1 000 − ' + use + ' = ' + rem + ' Gramm.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'Im Schulranzen wiegt das Geschichtenbuch ' + a + ' Gramm und das Übungsheft ' + b + ' Gramm. Wie viel Gramm ist das Geschichtenbuch schwerer als das Übungsheft?',
        diff + ' Gramm', [(a + b) + ' Gramm', (diff + 100) + ' Gramm', (diff - 10) + ' Gramm'],
        a + ' − ' + b + ' = ' + diff + ' Gramm.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, 'Vergleiche „1 Kilogramm“ und „950 Gramm“. Was ist schwerer und um wie viel Gramm?',
        '1 kg ist um 50 g schwerer', ['950 g sind um 949 g schwerer', 'Beide sind gleich schwer', '1 kg ist um 150 g schwerer'],
        '1 kg = 1 000 g > 950 g, es ist um 1 000 - 950 = 50 g schwerer.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, 'Schau dir die Waage auf dem Bild an (jeder große Strich steht für 100 g, jeder kleine Strich für 50 g). Der Zeiger steht genau in der Mitte zwischen zwei großen Strichen. Wie viel Gramm wiegen die Bananen?',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        'Jeder kleine Strich steht für 50 g, der Zeiger zeigt auf ' + g + ' g (Achtung, nicht 5 g!).',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'Ablesen halber Teilstriche auf der Waage (die Hälfte von 100 g sind 50 g)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, 'Man legt „1 kg Watte“ und „1 000 g Eisen“ auf je eine Seite einer Balkenwaage. Was passiert?',
        'Sie bleibt im Gleichgewicht (beide sind gleich schwer)', ['Die Seite mit dem Eisen sinkt nach unten', 'Die Seite mit der Watte sinkt nach unten', 'Die Watte fliegt hoch'],
        '1 kg = 1 000 g. Beide Gewichte sind genau gleich groß, unabhängig vom Volumen oder Material!',
        { mode: 'mc', trap: 'Gewicht fälschlicherweise nach Material oder Volumen beurteilt' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'Früchte werden mit einer Waage verglichen: Ein Apfel ist schwerer als eine Orange, eine Birne ist schwerer als ein Apfel. Welche Frucht ist 【am leichtesten】? (Achtung: gefragt ist am leichtesten!)',
        'Orange', ['Apfel', 'Birne', 'Nicht vergleichbar'],
        'Von schwer nach leicht: Birne > Apfel > Orange. Daher ist die „Orange“ am leichtesten (nicht die schwerste Birne wählen!).',
        { mode: 'mc', trap: 'Vergleich von drei Gegenständen – Frage nach dem leichtesten' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, 'Schau dir die Waage im Gleichgewicht an: 1 Ananas wiegt genauso viel wie 3 gleiche Zitronen. Wenn jede Zitrone ' + sm + ' g wiegt, wie viel Gramm wiegt 1 Ananas?',
        big + ' Gramm', [sm + ' Gramm', (sm * 2) + ' Gramm', (sm + 3) + ' Gramm'],
        sm + ' × 3 = ' + big + ' Gramm.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 Ananas', '3 Zitronen', 0), trap: 'Ersetzen gleicher Gewichte auf der Waage' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'Eine Schüssel Weintrauben wiegt zusammen mit der Schüssel auf der Waage insgesamt ' + tot + ' g. Die leere Schüssel wiegt ' + bowl + ' g. Wie viel Gramm wiegen die Weintrauben allein (Nettogewicht)?',
        net + ' Gramm', [(tot + bowl) + ' Gramm', tot + ' Gramm', (net - bowl) + ' Gramm'],
        'Nettogewicht = ' + tot + ' − ' + bowl + ' = ' + net + ' Gramm.',
        { mode: 'fill', trap: 'Beim Wiegen mit Schüssel vergessen, die leere Schüssel abzuziehen' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'Beutel A mit Obst wiegt ' + a + ' g und ist um ' + diff + ' g „schwerer“ als Beutel B. Wie viel Gramm wiegt Beutel B?',
        b + ' Gramm', [(a + diff) + ' Gramm', (b + 100) + ' Gramm', (a - 100) + ' Gramm'],
        'Beutel A ist schwerer, also ist Beutel B leichter – man subtrahiert: ' + a + ' − ' + diff + ' = ' + b + ' Gramm.',
        { mode: 'fill', trap: 'Umkehraufgabe: bei „schwerer“ subtrahieren' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Man legt ' + n + ' gleich schwere Orangen auf eine Waage, sie wiegen zusammen ' + tot + ' g. Wie viel Gramm wiegt eine Orange?',
        each + ' Gramm', [(tot * n) + ' Gramm', (tot - n) + ' Gramm', (each + 50) + ' Gramm'],
        'Gewicht einer Orange = ' + tot + ' ÷ ' + n + ' = ' + each + ' Gramm.',
        { mode: 'word', trap: 'Gesamtgewicht gleichmäßig teilen, um das Einzelgewicht zu bestimmen' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(Knobelaufgabe) Die Waage zeigt: 1 Honigmelone wiegt genauso viel wie 2 Birnen, und 1 Birne wiegt genauso viel wie 3 Pfirsiche. Wie viele Pfirsiche wiegen genauso viel wie 1 Honigmelone?',
        '6 Zahlen', ['5 Zahlen', '3', '4 Zahlen'],
        '2 Birnen = 2 × 3 = 6 Pfirsiche, also wiegt 1 Honigmelone genauso viel wie 6 Pfirsiche (nicht 2 + 3 = 5 rechnen!).',
        { mode: 'mc', trap: 'Doppeltes Ersetzen auf der Waage erfordert Multiplikation statt Addition' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, 'Schau dir das Bild an. Was für ein Winkel ist das?',
        'Rechter Winkel', ['Spitzer Winkel', 'Stumpfer Winkel', 'Gestreckter Winkel'],
        'Die beiden Schenkel stehen senkrecht aufeinander (passen genau zum rechten Winkel des Geodreiecks). Das ist ein rechter Winkel.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, 'Schau dir das Bild an. Dieser Winkel ist kleiner als ein rechter Winkel. Wie heißt er?',
        'Spitzer Winkel', ['Rechter Winkel', 'Stumpfer Winkel', 'gekrümmte Linie'],
        'Ein Winkel, der kleiner als ein rechter Winkel ist, heißt „spitzer Winkel“.',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, 'Schau dir das Bild an. Dieser Winkel ist größer als ein rechter Winkel. Wie heißt er?',
        'Stumpfer Winkel', ['Spitzer Winkel', 'Rechter Winkel', 'Gestreckter Winkel'],
        'Ein Winkel, der größer als ein rechter Winkel ist (aber noch keine gerade Linie bildet), heißt „stumpfer Winkel“.',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, 'Woraus besteht ein „Winkel“?',
        '1 Scheitelpunkt und 2 geraden Schenkeln', ['2 Scheitelpunkten und 1 geraden Schenkel', '1 Scheitelpunkt und 2 gebogenen Linien', '3 Scheitelpunkten und 3 geraden Schenkeln'],
        'Jeder Winkel hat 1 Scheitelpunkt und 2 gerade Schenkel, die von diesem Punkt ausgehen.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, 'Ordne „stumpfer Winkel, spitzer Winkel, rechter Winkel“ von 【klein nach groß】 (nur komplett richtig zählt):',
        'spitzer Winkel < rechter Winkel < stumpfer Winkel', ['rechter Winkel < spitzer Winkel < stumpfer Winkel', 'stumpfer Winkel < rechter Winkel < spitzer Winkel', 'spitzer Winkel < stumpfer Winkel < rechter Winkel'],
        'Ein spitzer Winkel ist kleiner als ein rechter Winkel, ein stumpfer Winkel ist größer als ein rechter Winkel. Also: spitzer Winkel < rechter Winkel < stumpfer Winkel.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, 'Schau dir das Zifferblatt an (' + h + ' Uhr genau): Was für ein Winkel ist der kleinere Winkel zwischen Stunden- und Minutenzeiger?',
        'Rechter Winkel', ['Spitzer Winkel', 'Stumpfer Winkel', 'Kein Winkel'],
        'Um 3 Uhr und um 9 Uhr stehen Stunden- und Minutenzeiger genau senkrecht aufeinander und bilden einen rechten Winkel!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, 'Schau dir das Zifferblatt an (' + h + ' Uhr genau): Was für ein Winkel ist der kleinere Winkel zwischen Stunden- und Minutenzeiger?',
        'Spitzer Winkel', ['Rechter Winkel', 'Stumpfer Winkel', 'Kreis'],
        'Die Öffnung ist kleiner als der rechte Winkel um 3 Uhr, also ist es ein spitzer Winkel.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, 'Schau dir das Zifferblatt an (' + h + ' Uhr genau): Was für ein Winkel ist der kleinere Winkel zwischen Stunden- und Minutenzeiger?',
        'Stumpfer Winkel', ['Spitzer Winkel', 'Rechter Winkel', 'Kein Winkel'],
        'Die Öffnung ist größer als der rechte Winkel um 3 Uhr, also ist es ein stumpfer Winkel.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, 'Wie viele rechte Winkel hat der Einband eines rechteckigen Mathematikbuchs insgesamt?',
        '4 Zahlen', ['2 Münzen', '3', '1 Münze'],
        'Alle vier Winkel eines Rechtecks sind rechte Winkel.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, 'Welche drei Winkel hat ein Zeichendreieck (Geodreieck) aus unserem Federmäppchen?',
        '1 rechter Winkel und 2 spitze Winkel', ['Alle 3 sind rechte Winkel', '1 rechter Winkel, 1 spitzer Winkel, 1 stumpfer Winkel', '2 rechte Winkel und 1 spitzer Winkel'],
        'Ein rechtwinkliges Zeichendreieck hat immer 1 rechten Winkel und 2 spitze Winkel.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, 'Wenn man keinen Winkelmesser zur Hand hat, wie überprüft man am genauesten, ob ein Winkel ein „rechter Winkel“ ist?',
        'Mit dem rechten Winkel eines Geodreiecks (oder einer rechteckigen Blattecke) vergleichen und anlegen',
        ['Die Länge der beiden Schenkel mit einem Lineal messen', 'Einfach nach Augenmaß raten', 'Messen, wie schwer der Winkel ist'],
        'Den Scheitelpunkt und beide Schenkel mit dem rechten Winkel des Geodreiecks anlegen: Deckt es sich genau, ist es ein rechter Winkel.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'Wenn man die beiden Klingen einer Schere immer weiter öffnet, wie verändert sich der Winkel zwischen den beiden Klingen?',
        'Er wird immer größer', ['Er wird immer kleiner', 'Er bleibt völlig unverändert', 'Er wird zu einer Kurve'],
        'Die Größe eines Winkels hängt davon ab, wie weit die beiden Schenkel „geöffnet“ sind: Je weiter geöffnet, desto größer der Winkel!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, 'Man verlängert beide geraden Schenkel eines spitzen Winkels mit dem Lineal jeweils um 5 cm. Wie verändert sich die Größe dieses Winkels?',
        'Er bleibt völlig unverändert', ['Er wird größer', 'Er wird kleiner', 'Er wird zu einem rechten Winkel'],
        'Die Größe eines Winkels hängt nur von der „Öffnung der Schenkel“ ab und überhaupt nicht davon, wie lang oder kurz die Schenkel gezeichnet sind!',
        { mode: 'mc', trap: 'Fälschlicherweise geglaubt, längere Schenkel machen den Winkel größer' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'Leon betrachtet einen rechten Winkel in einem Buch mit einer „Lupe mit 5-facher Vergrößerung“. Was für ein Winkel ist durch die Lupe zu sehen?',
        'Es bleibt ein rechter Winkel', ['Er wird zu einem stumpfen Winkel', 'Es werden 5 rechte Winkel', 'Er wird zu einem spitzen Winkel'],
        'Die Lupe lässt die Linien nur dicker und länger erscheinen, verändert aber die Öffnung zwischen den beiden Schenkeln nicht. Es bleibt also ein rechter Winkel!',
        { mode: 'mc', trap: 'Bei Betrachtung durch eine Lupe fälschlicherweise gedacht, der Winkel werde größer' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, 'Vergleiche den „rechten Winkel der großen Klassentafel“ mit dem „rechten Winkel des kleinen Geodreiecks in der Hand“. Welcher Winkel ist größer?',
        'Beide rechten Winkel sind gleich groß', ['Der rechte Winkel der großen Tafel ist größer', 'Der rechte Winkel des kleinen Geodreiecks ist größer', 'Nicht vergleichbar'],
        'Alle rechten Winkel auf der Welt sind genau gleich weit geöffnet und daher gleich groß!',
        { mode: 'mc', trap: 'Alle rechten Winkel sind gleich groß' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, 'Wie viele stumpfe Winkel kann ein stumpfwinkliges Dreieck unter seinen 3 Innenwinkeln höchstens haben? Und was für Winkel sind die übrigen?',
        'Nur 1 stumpfen Winkel, die übrigen 2 sind beide spitze Winkel', ['Es kann 2 stumpfe Winkel haben', 'Es hat 1 stumpfen Winkel, 1 rechten Winkel und 1 spitzen Winkel', 'Alle 3 sind stumpfe Winkel'],
        'Ein Dreieck kann höchstens 1 stumpfen Winkel (oder 1 rechten Winkel) haben; die übrigen 2 müssen spitze Winkel sein!',
        { mode: 'mc', trap: 'Ein Dreieck hat höchstens 1 stumpfen Winkel' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, 'Schau dir das Zifferblatt mit „3:30 Uhr“ an. Ist der Winkel zwischen Stunden- und Minutenzeiger ein rechter, spitzer oder stumpfer Winkel? (Achtung: Der Stundenzeiger ist schon über die 3 hinaus!)',
        'Spitzer Winkel', ['Rechter Winkel', 'Stumpfer Winkel', 'Gestreckter Winkel'],
        'Um 3:30 Uhr steht der Stundenzeiger genau in der Mitte zwischen 3 und 4. Bis zum Minutenzeiger auf der 6 sind es nur 2.5 große Abschnitte (weniger als 3 große Abschnitte für einen rechten Winkel), also ist es ein spitzer Winkel!',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: 'Halb 4 (3:30 Uhr) fälschlicherweise für einen rechten Winkel gehalten (eigentlich ein spitzer Winkel)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, 'Welche der folgenden Figuren hat „keinen“ mathematischen Winkel?',
        'Kreis', ['Quadrat', 'Dreieck', 'Rechteck'],
        'Die beiden Schenkel eines Winkels müssen „gerade Linien“ sein. Ein Kreis hat nur eine gebogene Linie und keine geraden Schenkel, also hat er keinen Winkel.',
        { mode: 'mc', trap: 'Die Schenkel eines Winkels müssen gerade sein' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(Knobelaufgabe) Von demselben Scheitelpunkt O gehen 3 gerade Linien in verschiedene Richtungen aus (wie ein Fächer mit drei Stäben). Wie viele Winkel lassen sich insgesamt zählen? (Denke daran, auch den zusammengesetzten großen Winkel mitzuzählen!)',
        '3', ['2 Münzen', '1 Münze', '6 Zahlen'],
        '1 kleiner Winkel links + 1 kleiner Winkel rechts + 1 großer Winkel aus beiden zusammen = 2 + 1 = 3 Winkel!',
        { mode: 'mc', trap: 'Beim Winkelzählen den zusammengesetzten großen Winkel vergessen' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(Knobelaufgabe) Man schneidet bei einem rechteckigen Bastelpapier eine Ecke entlang einer geraden Linie ab (der Schnitt geht nicht durch andere Ecken). Wie viele „rechte Winkel“ bleiben im entstandenen Fünfeck übrig?',
        '3 rechte Winkel (außerdem entstehen 2 stumpfe Winkel)', ['4 rechte Winkel', '2 rechte Winkel', '5 rechte Winkel'],
        'Von den ursprünglichen 4 rechten Winkeln wird 1 abgeschnitten, es bleiben 3 rechte Winkel übrig, und an der Schnittkante entstehen 2 stumpfe Winkel!',
        { mode: 'mc', trap: 'Nach dem Abschneiden einer Rechteckecke bleiben 3 rechte Winkel übrig' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, 'Schau dir das Bild an. Wie nennt man diese beiden Geraden, die sich im rechten Winkel schneiden?',
        'Senkrechte Geraden (zueinander senkrecht)', ['Parallele Geraden', 'gekrümmte Linie', 'Schräge Geraden'],
        'Zwei Geraden, die sich im rechten Winkel schneiden, sind zueinander senkrechte Geraden.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, 'Schau dir die beiden sich schneidenden Geraden auf dem Bild an. Stehen sie senkrecht aufeinander?',
        'Nein, weil sie beim Schneiden keinen rechten Winkel bilden', ['Ja, sobald sich Geraden schneiden, sind sie immer senkrecht', 'Ja, weil beides gerade Linien sind', 'Kann man nicht bestimmen'],
        'Sie schneiden sich in spitzen und stumpfen Winkeln statt im rechten Winkel, also sind sie nicht senkrecht zueinander!',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['Zwei benachbarte gerade Kanten eines Mathematikbuchs', 'Eine waagerechte und die benachbarte senkrechte Kante der Tafel', 'Die Kreuzungsstelle von Quer- und Längsbalken eines Kreuzes', 'Zwei benachbarte Seiten einer quadratischen Bodenfliese']);
      return H.mkQ(1, 'Was stellt „zueinander senkrechte Linien“ am besten dar?',
        good, ['Die beiden parallelen Schienen eines geraden Bahngleises', 'Die beiden Linien des Buchstabens „V“', 'Die beiden schrägen Geländer einer Rutsche'],
        good + ' schneiden sich im rechten Winkel und bilden ein Paar senkrechter Linien.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, 'Wie viele Paare zueinander senkrechter benachbarter Seiten (also wie viele rechte Winkel) hat ein Rechteck insgesamt?',
        '4 Paare', ['2 Paare', '1 Paar', '8 Paare'],
        'Ein Rechteck hat 4 rechte Winkel; jeder rechte Winkel gehört zu 1 Paar senkrechter benachbarter Seiten, also insgesamt 4 Paare.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, 'Welcher der folgenden großen Druckbuchstaben im Standarddruck enthält „zueinander senkrechte Strecken“?',
        good, ['V', 'W', 'Z'],
        'Der Buchstabe ' + good + ' hat eine waagerechte und eine senkrechte Linie, die einen rechten Winkel bilden; V, W und Z bilden nur spitze Winkel.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['Zehner', '工', '土', '王', '田']);
      return H.mkQ(1, 'Welches der folgenden chinesischen Schriftzeichen (in Blockschrift) enthält zueinander senkrechte Striche?',
        good, ['Person', '八', '入'],
        '"' + good + ' “ schneiden sich waagerechte und senkrechte Striche im rechten Winkel und stehen senkrecht aufeinander.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, 'Welches Werkzeug eignet sich am besten, um durch einen Punkt eine genaue Senkrechte zu einer Geraden zu zeichnen?',
        'Geodreieck', ['Zirkel', 'Radiergummi', 'Schnur'],
        'Man legt eine rechtwinklige Kante des Geodreiecks an die gegebene Gerade an und zeichnet entlang der anderen rechtwinkligen Kante eine Linie, um eine Senkrechte zu erhalten.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, 'Welches Zeichen zeichnen wir in der Mathematik meist am Schnittpunkt zweier senkrechter Geraden ein, um zu zeigen, dass sie senkrecht aufeinander stehen?',
        'Ein kleines Quadrat-Symbol (Rechtwinkelzeichen)', ['Einen Kreis', 'Eine Wellenlinie', 'Einen Stern'],
        'Zeichnet man am Schnittpunkt ein kleines Quadrat als Rechtwinkelzeichen ein, bedeutet das, dass die beiden Linien im rechten Winkel senkrecht aufeinander stehen.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, 'Zwei Geraden kreuzen sich wie ein „+“ senkrecht aufeinander. Wie viele rechte Winkel entstehen insgesamt um den Schnittpunkt?',
        '4 Zahlen', ['1 Münze', '2 Münzen', '3'],
        'Alle vier Winkel einer Kreuzform sind rechte Winkel, insgesamt also 4!', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, 'Beim Buchstaben „T“ stehen der waagerechte und der senkrechte Strich senkrecht aufeinander. Wie viele rechte Winkel gibt es am Schnittpunkt?',
        '2 Münzen', ['1 Münze', '4 Zahlen', '0'],
        'Am Schnittpunkt des „T“ gibt es links und rechts jeweils 1 rechten Winkel, insgesamt also 2 rechte Winkel.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, 'Beim Buchstaben „L“ stehen der senkrechte und der untere waagerechte Strich senkrecht aufeinander. Wie viele rechte Winkel gibt es an der Ecke?',
        '1 Münze', ['2 Münzen', '4 Zahlen', '0'],
        'Das „L“ hat nur innen 1 rechten Winkel.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, 'Gibt es bei den drei Seiten eines „gleichseitigen Dreiecks“ zueinander senkrechte Seiten?',
        'Nein (denn alle drei Winkel sind spitz)', ['Ja, 1 Paar', 'Ja, 2 Paare', 'Ja, 3 Paare'],
        'Ein gleichseitiges Dreieck hat keinen rechten Winkel und daher keine zueinander senkrechten Seiten.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, 'Sieh dir das Bild an: Diese beiden schräg liegenden Geraden schneiden sich im rechten Winkel. Sind sie „senkrechte Geraden“?',
        'Ja, solange sie sich im rechten Winkel schneiden, sind sie senkrecht zueinander – eine muss nicht waagerecht und die andere senkrecht sein',
        ['Nein, von zwei senkrechten Geraden muss eine waagerecht und eine senkrecht nach oben zeigen', 'Nein, weil die Linien schräg liegen', 'Sie zählen nur als spitzwinklige Linien'],
        '„Zueinander senkrecht“ bedeutet, dass der Winkel zwischen zwei Linien ein rechter Winkel (90°) ist. Selbst wenn die ganze Figur gedreht oder schräg liegt, stehen sie weiterhin senkrecht aufeinander!',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: 'Schräg liegende senkrechte Linien fälschlicherweise als nicht senkrecht einstufen' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, 'Ein Quadrat wird durch zwei Diagonalen kreuzweise in vier Teile geteilt. In welcher Beziehung stehen die „beiden Diagonalen“ des Quadrats zueinander?',
        'Senkrecht zueinander (schneiden sich in 4 rechten Winkeln)', ['Parallel zueinander', 'Sie schneiden sich nicht', 'Sie schneiden sich in einem stumpfen Winkel'],
        'Die beiden Diagonalen eines Quadrats stehen in der Mitte senkrecht aufeinander!',
        { mode: 'mc', trap: 'Die Diagonalen eines Quadrats stehen senkrecht aufeinander' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'Mia steht 3 m außerhalb des geraden Beckenrands eines Schwimmbads und möchte auf dem „kürzesten Weg“ zum Beckenrand gehen. Welchen Weg sollte sie nehmen?',
        'Geradeaus entlang der Senkrechten zum Beckenrand gehen', ['Schräg nach links gehen', 'Schräg nach rechts gehen', 'Einen gebogenen Weg gehen'],
        'Unter allen Verbindungen von einem Punkt zu einer Geraden ist die „senkrechte Strecke die kürzeste“!',
        { mode: 'mc', trap: 'Die Senkrechte von einem Punkt auf eine Gerade ist die kürzeste Strecke' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, 'Beim großen Druckbuchstaben „H“ steht der mittlere waagerechte Strich jeweils senkrecht auf dem linken und dem rechten senkrechten Strich. Wie viele rechte Winkel entstehen insgesamt?',
        '4 Zahlen', ['2 Münzen', '1 Münze', '8'],
        'Am linken Schnittpunkt gibt es oben und unten je 1 rechten Winkel (2) und am rechten Schnittpunkt oben und unten je 1 rechten Winkel (2), zusammen also 4 rechte Winkel!',
        { mode: 'fill', trap: 'Beim Zählen der rechten Winkel im Buchstaben H leicht die obere und untere Seite übersehen' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, 'Wie viele senkrechte Geraden lassen sich höchstens durch einen Punkt P außerhalb einer Geraden zu dieser Geraden zeichnen?',
        'Man kann nur 1 zeichnen', ['Man kann 2 zeichnen', 'Man kann unendlich viele zeichnen', 'Man kann keine einzige zeichnen'],
        'Durch einen Punkt außerhalb einer Geraden gibt es genau 1 Gerade, die senkrecht auf der gegebenen Geraden steht!',
        { mode: 'mc', trap: 'Durch einen Punkt außerhalb einer Geraden gibt es nur 1 Senkrechte' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, 'Die Gerade A und die Gerade B schneiden sich im rechten Winkel. Welche der folgenden Aussagen ist am genauesten?',
        'Gerade A steht senkrecht auf Gerade B, und Gerade B steht auch senkrecht auf Gerade A (beide stehen senkrecht aufeinander)',
        ['Nur Gerade A ist eine Senkrechte, Gerade B nicht', 'Nur die waagerechte Linie heißt Senkrechte', 'Die beiden Geraden sind parallel zueinander'],
        'Senkrechtsein ist eine „gegenseitige“ Beziehung zwischen zwei Geraden; man kann nicht von einer allein sagen, sie sei senkrecht.',
        { mode: 'mc', trap: 'Die Senkrecht-Beziehung ist gegenseitig (symmetrisch)' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(Knobelaufgabe) Zeichne mit dem Lineal ein „田“-Gitter aus 4 kleinen Quadraten. Wie viele 90°-rechte Winkel enthalten die 4 kleinen Quadrate insgesamt? (Jedes kleine Quadrat hat 4 Winkel)',
        '16', ['4 Zahlen', '8', '12 Zahlen'],
        'Jedes kleine Quadrat hat innen 4 rechte Winkel, 4 × 4 = 16 rechte Winkel!',
        { mode: 'fill', trap: '4×4=16 innere rechte Winkel im „田“-Gitter' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(Knobelaufgabe) Zeichne auf Papier zuerst zwei zueinander senkrechte Strecken AB und BC (sie schneiden sich im Punkt B) und verbinde dann die Punkte A und C mit einer Geraden. Welche Figur entsteht?',
        'Rechtwinkliges Dreieck', ['Quadrat', 'Rechteck', 'Gleichseitiges Dreieck'],
        'Drei gerade Seiten bilden ein Dreieck, und der Winkel bei B ist ein rechter Winkel – also entsteht sicher ein rechtwinkliges Dreieck!',
        { mode: 'mc', trap: 'Verbindet man die Endpunkte zweier senkrechter Strecken, entsteht immer ein rechtwinkliges Dreieck' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, 'Welche der folgenden Beschreibungen trifft auf ein „Quadrat“ vollständig zu?',
        'Alle vier Seiten sind gleich lang und alle vier Winkel sind rechte Winkel',
        ['Nur zwei gegenüberliegende Seiten sind gleich lang, alle vier Winkel sind rechte Winkel', 'Alle vier Seiten sind gleich lang, aber es gibt keine rechten Winkel', 'Nur drei Winkel sind rechte Winkel'],
        'Ein Quadrat erfüllt beides: 4 gleich lange Seiten + 4 rechte Winkel.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, 'Welche der folgenden Beschreibungen eines „Rechtecks“ ist „richtig“?',
        'Gegenüberliegende Seiten sind gleich lang und alle vier Winkel sind rechte Winkel',
        ['Alle vier Seiten müssen immer gleich lang sein', 'Nur zwei Winkel sind rechte Winkel', 'Es hat keine parallelen Seiten'],
        'Bei einem Rechteck sind jeweils zwei gegenüberliegende Seiten gleich lang und alle vier Winkel sind rechte Winkel.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'Bei einem Quadrat ist eine Seite ' + s + ' cm lang. Wie viele cm sind jeweils die anderen drei Seiten lang?',
        'Alle sind ' + s + ' cm', ['Alle sind ' + (s * 2) + ' cm', 'Kann man nicht wissen', 'Sie sind jeweils ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        'Alle vier Seiten eines Quadrats sind gleich lang, daher ist jede Seite ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, 'Bei einem Rechteck ist die obere Seite ' + L + ' cm und die linke Seite ' + W + ' cm lang. Wie lang sind die untere und die rechte Seite jeweils in cm?',
        'Unten ' + L + ' cm, rechts ' + W + ' cm',
        ['Unten ' + W + ' cm, rechts ' + L + ' cm', 'Beide sind ' + L + ' cm', 'Beide sind ' + W + ' cm'],
        'Gegenüberliegende Seiten eines Rechtecks sind gleich lang: unten = oben = ' + L + ' cm, rechts = links = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, 'Was haben Quadrat und Rechteck „gemeinsam“?',
        'Beide haben 4 gerade Seiten, gegenüberliegende Seiten sind gleich lang und alle 4 Winkel sind rechte Winkel',
        ['Alle 4 Seiten sind immer gleich lang', 'Beide haben nur 2 rechte Winkel', 'Beide sind keine Vierecke'],
        'Beide sind Vierecke mit 4 rechten Winkeln sowie gleich langen und parallelen gegenüberliegenden Seiten.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, 'Man möchte mit 4 Trinkhalmen ein „Rechteck“ legen. Welches Set Trinkhalme sollte man wählen?',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        'Bei einem Rechteck sind gegenüberliegende Seiten gleich lang; es braucht zwei Paare gleich langer Trinkhalme (5, 5 und 8, 8).', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, 'Um mit 4 Trinkhalmen ein Quadrat zu legen, wie müssen die Längen dieser 4 Trinkhalme sein?',
        'Alle 4 genau gleich lang', ['2 lange und 2 kurze', '3 gleich lang und 1 anders', 'Alle 4 unterschiedlich lang'],
        'Alle vier Seiten eines Quadrats müssen genau gleich lang sein.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, 'Aus einem Draht wird ein Quadrat mit einer Seitenlänge von ' + s + ' cm geformt. Wie viele cm Draht werden insgesamt benötigt?',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        'Alle vier Seiten sind gleich lang: ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, 'Eine rechteckige Karte ist ' + L + ' cm lang und ' + W + ' cm breit. Wie viele cm beträgt die Gesamtlänge aller vier Seiten?',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, 'Auf einem quadratischen Geobrett wird ein Quadrat gespannt. Wenn die obere Seite ' + g + ' Felder lang ist, wie viele Felder sollte dann die linke Seite lang sein?',
        g + ' Felder', [(g * 2) + ' Felder', (g - 1) + ' Felder', (g + 1) + ' Felder'],
        'Bei einem Quadrat sind alle vier Seiten gleich lang, also ist jede Seite ' + g + ' Felder lang.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, 'Wie viele gerade Seiten und wie viele Ecken hat jedes Viereck?',
        '4 gerade Seiten, 4 Ecken', ['3 gerade Seiten, 3 Ecken', '4 gerade Seiten, 2 Ecken', '5 gerade Seiten, 5 Ecken'],
        'Ein Viereck hat schon dem Namen nach 4 gerade Seiten und 4 Ecken.', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'Wenn man zwei genau gleich große Quadrate nebeneinanderlegt, welche Figur entsteht?',
        'Rechteck', ['Quadrat', 'Dreieck', 'Kreis'],
        'Durch das Nebeneinanderlegen wird die Länge doppelt so groß, während die Breite gleich bleibt, und alle vier Winkel bleiben rechte Winkel – es entsteht also ein Rechteck!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, 'Welche der folgenden Aussagen zur Einteilung der Vierecke in der Grundschulmathematik (Hongkong) ist „richtig“?',
        'Ein Quadrat ist ein besonderes Rechteck (das Quadrat gehört zu den Rechtecken)',
        ['Ein Quadrat gehört nicht zu den Rechtecken', 'Alle Rechtecke sind Quadrate', 'Ein Rechteck ist kein Viereck'],
        'Ein Rechteck ist definiert als Viereck mit vier rechten Winkeln und gleich langen gegenüberliegenden Seiten. Das Quadrat erfüllt genau diese Bedingung, daher ist jedes Quadrat ein besonderes Rechteck!',
        { mode: 'mc', trap: 'Mengendefinition (HK-Lehrplan): Ein Quadrat ist auch ein Rechteck' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, 'Wenn man ein quadratisches Blatt um 45° dreht, sodass eine Spitze nach oben zeigt (wie ein Diamant), ist es dann immer noch ein Quadrat?',
        'Immer noch ein Quadrat (eine Drehung ändert die Form nicht)',
        ['Nein, es ist zu einem Dreieck geworden', 'Nein, ein Quadrat muss waagerecht liegen', 'Es wird zu einer Figur ohne rechte Winkel'],
        'Eine Drehung verändert weder die Seitenlängen noch die rechten Winkel! Es hat weiterhin vier gleich lange Seiten und vier rechte Winkel – also bleibt es ein Quadrat!',
        { mode: 'mc', trap: 'Ein um 45° gedrehtes Quadrat bleibt ein Quadrat' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'Aus einem rechteckigen Blatt (Länge ' + L + ' cm lang und ' + W + ' cm) wird das „größte Quadrat“ ausgeschnitten. Wie lang ist eine Seite dieses Quadrats in cm?',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        'Alle vier Seiten eines Quadrats sind gleich lang. Höchstens die kürzere „Breite“ kann als Seitenlänge genommen werden: ' + W + ' cm (bei ' + L + ' cm wäre das Blatt nicht breit genug!).',
        { mode: 'fill', trap: 'Größtes Quadrat aus Rechteck: Seitenlänge = Breite' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'Aus einem rechteckigen Blatt (Länge ' + L + ' cm lang und ' + W + ' cm) wird das größte Quadrat (Seitenlänge ' + W + ' cm) abgeschnitten. Wie groß sind Länge und Breite des übrigen kleinen Rechtecks in cm?',
        W + ' cm und ' + (L - W) + ' cm',
        [L + ' cm und ' + (L - W) + ' cm', (L - W) + ' cm und ' + (L - W) + ' cm', W + ' cm und ' + W + ' cm'],
        'Ursprüngliche Länge ' + L + ' cm minus ' + W + ' cm ergibt ' + (L - W) + ' cm, die andere Seite bleibt ' + W + ' cm!',
        { mode: 'mc', trap: 'Maße des Rest-Rechtecks nach Abschneiden des größten Quadrats' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, 'Wie viele gleich große kleine quadratische Kärtchen braucht man mindestens, um ohne Überlappung ein „größeres Quadrat“ zu legen?',
        '4 Stück (2 × 2)', ['2 Stück', '3 Stück', '6 Stück'],
        '2 Stück ergeben ein Rechteck, 3 Stück eine L-Form oder einen Streifen. Man braucht mindestens 2 × 2 = 4 Stück für ein größeres Quadrat!',
        { mode: 'mc', trap: 'Für ein größeres Quadrat mindestens 4 kleine Quadrate (nicht 2)' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, 'Ein ' + tot + ' Zentimeter langes Seil wird genau zu einem Quadrat gelegt. Wie lang ist eine Seite dieses Quadrats in Zentimetern?',
        s + ' Zentimeter', [(tot / 2) + ' Zentimeter', (tot - 4) + ' Zentimeter', (s + 2) + ' Zentimeter'],
        'Ein Quadrat hat vier gleich lange Seiten: ' + tot + ' ÷ 4 = ' + s + ' Zentimeter.',
        { mode: 'fill', trap: 'Seitenlänge eines Quadrats aus dem Umfang berechnen' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(Knobelaufgabe) Aus 4 gleich großen kleinen Quadraten wird ein 2×2-Gitter gelegt. Wie viele Quadrate lassen sich insgesamt in der Figur zählen? (Vergiss das große äußere Quadrat nicht!)',
        '5 Zahlen', ['4 Zahlen', '6 Zahlen', '8'],
        '4 kleine Quadrate + 1 großes äußeres Quadrat = 5 Quadrate!',
        { mode: 'fill', trap: 'Beim Zählen von Quadraten das große äußere Quadrat vergessen' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(Knobelaufgabe) 3 kleine Rechtecke werden waagerecht zu einem langen Streifen aneinandergelegt (wie drei Zugwaggons). Wie viele große und kleine Rechtecke lassen sich insgesamt zählen?',
        '6 Zahlen', ['3', '4 Zahlen', '5 Zahlen'],
        '3 einzelne + 2 aus zwei Teilen + 1 großes aus allen drei Teilen = 3 + 2 + 1 = 6 Rechtecke!',
        { mode: 'fill', trap: 'Beim Zählen von Rechtecken die zusammengesetzten Teilfiguren vergessen' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['Schule', 'Park', 'Einkaufszentrum', 'Schwimmbad', 'Bibliothek', 'Bahnhof', 'Postamt', 'Pavillon'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Sieh dir das Bild an: „ ' + m.N + ' “ steht bei „ ' + m.C + ' “ aus in welcher Himmelsrichtung?',
        'Norden', ['Süden', 'Osten', 'Westen'],
        'Der Kompasspfeil zeigt Norden oben an: ' + m.N + ' Zwischen ' + m.C + ' aus gesehen oben, also im Norden.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Sieh dir das Bild an: „ ' + m.S + ' “ steht bei „ ' + m.C + ' “ aus in welcher Himmelsrichtung?',
        'Süden', ['Norden', 'Osten', 'Westen'],
        'Norden ist oben, Süden unten: ' + m.S + ' Zwischen ' + m.C + ' aus gesehen unten, also im Süden.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Sieh dir das Bild an: „ ' + m.E + ' “ steht bei „ ' + m.C + ' “ aus in welcher Himmelsrichtung?',
        'Osten', ['Westen', 'Norden', 'Süden'],
        'Westen ist links, Osten rechts: ' + m.E + ' Zwischen ' + m.C + ' aus gesehen rechts, also im Osten.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Sieh dir das Bild an: „ ' + m.W + ' “ steht bei „ ' + m.C + ' “ aus in welcher Himmelsrichtung?',
        'Westen', ['Osten', 'Norden', 'Süden'],
        'Westen ist links, Osten rechts: ' + m.W + ' Zwischen ' + m.C + ' aus gesehen links, also im Westen.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['Norden', m.N], ['Süden', m.S], ['Osten', m.E], ['Westen', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, 'Sieh dir das Bild an: Welcher Ort liegt von „ ' + m.C + '"【' + pack[0] + ' 】?',
        pack[1], bads,
        'Wenn man von ' + m.C + ' in Richtung ' + pack[0] + ' schaut, ist das genau ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, 'In welcher Himmelsrichtung geht die Sonne jeden Morgen auf und in welcher geht sie abends unter?',
        'Sie geht im Osten auf und im Westen unter', ['Sie geht im Westen auf und im Osten unter', 'Sie geht im Norden auf und im Süden unter', 'Sie geht im Süden auf und im Norden unter'],
        'Die Sonne geht im Osten auf und im Westen unter.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['Osten', 'Westen'], ['Westen', 'Osten'], ['Norden', 'Süden'], ['Süden', 'Norden']]);
      return H.mkQ(1, 'Welche Himmelsrichtung liegt genau gegenüber von „ ' + pack[0] + ' “?',
        pack[1], [pack[0], pack[0] === 'Osten' || pack[0] === 'Westen' ? 'Norden' : 'Osten', pack[0] === 'Osten' || pack[0] === 'Westen' ? 'Süden' : 'Westen'],
        'Osten und Westen liegen gegenüber, Süden und Norden liegen gegenüber.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, 'Wenn du nach „Norden“ schaust, welche Himmelsrichtungen sind dann hinter dir, links von dir und rechts von dir?',
        'Hinten ist Süden, links ist Westen, rechts ist Osten',
        ['Hinten ist Süden, links ist Osten, rechts ist Westen', 'Hinten ist Osten, links ist Westen, rechts ist Süden', 'Hinten ist Westen, links ist Süden, rechts ist Osten'],
        'Mit Blick nach Norden: vorn Norden, hinten Süden, links Westen, rechts Osten.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, 'Morgens steht Leon mit Blick zur aufgehenden Sonne (Osten). Welche Himmelsrichtung ist hinter ihm?',
        'Westen', ['Osten', 'Norden', 'Süden'],
        'Wenn man nach Osten schaut, ist genau gegenüber im Rücken der Westen.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, 'Welche Himmelsrichtungen durchläuft man auf einem Kompass im „Uhrzeigersinn“, beginnend bei „Norden“?',
        'Norden → Osten → Süden → Westen', ['Norden → Westen → Süden → Osten', 'Norden → Süden → Osten → Westen', 'Osten → Norden → Westen → Süden'],
        'Merkspruch im Uhrzeigersinn: „Norden, Osten, Süden, Westen“.', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, 'Welches Hilfsmittel hilft uns beim Wandern, wenn wir uns verlaufen haben, die Himmelsrichtungen Norden, Osten, Süden und Westen zu bestimmen?',
        'Kompass', ['Lineal', 'Waage', 'Messbecher'],
        'Ein Kompass nutzt das Erdmagnetfeld, um Nord und Süd anzuzeigen.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Sieh dir das Bild an: Mia startet bei „ ' + m.S + ' “, geht über „ ' + m.C + ' “ bis „ ' + m.N + ' “. In welche Himmelsrichtung geht sie die ganze Zeit?',
        'Norden', ['Süden', 'Osten', 'Westen'],
        'Geradeaus von unten nach oben bedeutet Richtung Norden.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Zwischen ' + pl[1] + ' aus im Osten. Und ' + pl[1] + ' Zwischen ' + pl[0] + ' aus in welcher Himmelsrichtung?',
        'Westen', ['Osten', 'Norden', 'Süden'],
        'Wenn man den Standpunkt tauscht, kehrt sich die Richtung um: ' + pl[1] + ' Zwischen ' + pl[0] + ' aus im Westen!',
        { mode: 'mc', trap: 'Standpunkt tauschen kehrt die Himmelsrichtung um' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'Hannah schaut nach „Süden“. Welche Himmelsrichtung ist 【rechts】 von ihr? (Achtung: Nicht einfach „rechts = Osten“ auswendig lernen!)',
        'Westen', ['Osten', 'Norden', 'Süden'],
        'Mit Blick nach Süden hat man sich um eine halbe Drehung gewendet: Links ist Osten, rechts wird Westen!',
        { mode: 'mc', trap: 'Mit Blick nach Süden tauschen links und rechts' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, 'Am Abend schaut Lukas zur untergehenden Sonne (Westen). Welche Himmelsrichtung ist 【rechts】 von ihm?',
        'Norden', ['Süden', 'Osten', 'Westen'],
        'Mit Blick nach Westen geht es im Uhrzeigersinn von Westen → Norden, rechts ist also Norden!',
        { mode: 'mc', trap: 'Mit Blick nach Westen ist rechts Norden' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Sieh dir das Bild an: „ ' + m.C + ' “ steht bei „ ' + m.E + ' “ aus in welcher Himmelsrichtung? (Achtung: Betrachte es von „ ' + m.E + ' “ aus!)',
        'Westen', ['Osten', 'Norden', 'Süden'],
        'Wenn man bei ' + m.E + ' steht und zu ' + m.C + ' schaut, liegt es links, also im Westen!',
        { mode: 'mc', svg: m.svg, trap: 'Bezugspunkt liegt nicht in der Bildmitte' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Sieh dir das Bild an: Leon geht zuerst von „ ' + m.E + ' “ zu „ ' + m.C + ' “ und dann zu „ ' + m.S + ' “. In welche zwei Himmelsrichtungen geht er nacheinander?',
        'Zuerst nach Westen, dann nach Süden', ['Zuerst nach Osten, dann nach Süden', 'Zuerst nach Westen, dann nach Norden', 'Zuerst nach Süden, dann nach Westen'],
        m.E + ' → ' + m.C + ' geht nach links (Westen), ' + m.C + ' → ' + m.S + ' geht nach unten (Süden).',
        { mode: 'mc', svg: m.svg, trap: 'Zwei aufeinanderfolgende Richtungswechsel bestimmen' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, 'Im Winter weht ein „Nordwind“ (der Wind kommt aus Norden). In welche Himmelsrichtung weht die Fahne auf dem Schulhof?',
        'Süden', ['Norden', 'Osten', 'Westen'],
        'Ein Nordwind weht von Norden nach Süden, daher weht die Fahne nach Süden!',
        { mode: 'mc', trap: 'Windrichtung ist die Herkunftsrichtung; die Fahne weht in die Gegenrichtung' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(Knobelaufgabe) Vier Läden stehen in einer Reihe von West nach Ost: Die Bäckerei liegt westlich der Buchhandlung, der Spielzeugladen liegt östlich der Buchhandlung, der Blumenladen liegt westlich der Bäckerei. Welcher Laden liegt ganz im 【Westen】?',
        'Blumenladen', ['Bäckerei', 'Buchhandlung', 'Spielzeugladen'],
        'Reihenfolge von West nach Ost: Blumenladen → Bäckerei → Buchhandlung → Spielzeugladen. Ganz im Westen liegt der Blumenladen!',
        { mode: 'mc', trap: 'Reihenfolge von West nach Ost logisch erschließen' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(Knobelaufgabe) Leon schaut zuerst nach „Norden“. Er dreht sich zuerst „nach rechts“ und dann „um 180° nach hinten“. In welche Himmelsrichtung schaut er am Ende?',
        'Westen', ['Osten', 'Süden', 'Norden'],
        'Blick nach Norden → rechts drehen ergibt „Osten“ → nach hinten drehen (Gegenrichtung) ergibt „Westen“!',
        { mode: 'mc', trap: 'Erst rechts drehen, dann nach hinten drehen' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['Apfel', 'Orange', 'Banane', 'Traube', 'Wassermelone', 'Erdbeere'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, 'Person') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, 'Sieh dir das Piktogramm an (jeder ● steht für 1 Person): Wie viele Personen essen gern „ ' + p.cats[idx] + ' “?',
        p.vals[idx] + ' Personen', [(p.vals[idx] + 1) + ' Personen', (p.vals[idx] - 1) + ' Personen', (p.vals[idx] + 2) + ' Personen'],
        'Zähle die Punkte in der Zeile „ ' + p.cats[idx] + ' “: Es sind ' + p.vals[idx] + ' Punkte = ' + p.vals[idx] + ' Kinder.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, 'Sieh dir das Piktogramm an: Welche Obstsorte ist bei den Kindern am beliebtesten?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' hat ' + mx + ' ● – das sind die meisten der vier Sorten.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, 'Sieh dir das Piktogramm an: Welche Obstsorte mögen die wenigsten Kinder?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' hat nur ' + mn + ' ● – das sind die wenigsten der vier Sorten.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, 'Wie groß ist laut Bild der Unterschied zwischen der beliebtesten und der unbeliebtesten Obstsorte?',
        (mx - mn) + ' Personen', [(mx + mn) + ' Personen', mx + ' Personen', mn + ' Personen'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' Kinder.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, 'Wie viele Kinder wurden laut Bild 【insgesamt】 befragt?',
        tot + ' Kinder', [(tot - 2) + ' Kinder', (tot + 2) + ' Kinder', (tot - p.vals[0]) + ' Kinder'],
        p.vals.join(' + ') + ' = ' + tot + ' Kinder.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, 'Laut Bild: Bei „ ' + p.cats[0] + ' “ und „ ' + p.cats[1] + ' “ – wie viele Kinder mögen sie insgesamt?',
        sum + ' Personen', [Math.abs(p.vals[0] - p.vals[1]) + ' Personen', (sum + 1) + ' Personen', (p.vals[2] + p.vals[3]) + ' Personen'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' Kinder.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, 'Laut Bild: Bei „ ' + p.cats[1] + ' “ und „ ' + p.cats[2] + ' “ – wie groß ist der Unterschied?',
        diff + ' Personen', [(p.vals[1] + p.vals[2]) + ' Personen', (diff + 1) + ' Personen', Math.max(p.vals[1], p.vals[2]) + ' Personen'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' Kinder.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, 'Welche Obstsorte liegt laut Bild auf „Platz 2“ der Beliebtheit?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        'Von den meisten zu den wenigsten sind es 8, 6, 5, 3. Auf Platz 2 mit 6 Stimmen liegt ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, 'Warum müssen beim Zeichnen eines „Piktogramms“ alle Symbole gleich groß sein und den gleichen Abstand zueinander haben?',
        'Damit man die Länge der Reihen direkt vergleichen kann und kein falscher optischer Eindruck entsteht',
        ['Weil das Symbol bei einer größeren Anzahl größer gezeichnet werden sollte', 'Nur damit es schön aussieht; eigentlich muss man sie nicht ausrichten', 'Unterschiedliche Größen lassen sich leichter zählen'],
        'Nur wenn Symbolgröße und Abstände einheitlich ausgerichtet sind, kann man über die Reihenlänge richtig vergleichen!', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['Hündchen', 'Kätzchen', 'Hamster', 'Goldfisch'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, 'Das Bilddiagramm zeigt die Haustiere der Klasse 2B (jeder ● steht für 1 Tier). Wie viele „ ' + cats[idx] + '"?',
        vals[idx] + ' Eier', [(vals[idx] + 1) + ' Eier', (vals[idx] - 1) + ' Eier', (vals[idx] + 2) + ' Eier'],
        'Zähle alle Felder von „ ' + cats[idx] + ' “ zählt in einer Reihe insgesamt ' + vals[idx] + ' Tiere.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'Tiere') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['Rot', 'Blau', 'Gelb', 'Grün'], vals = [5, 7, 5, 3];
      return H.mkQ(1, 'Schau dir das Bilddiagramm an: Welche zwei Farben mögen „gleich viele“ Kinder?',
        'Rot und Gelb', ['Rot und Blau', 'Blau und Grün', 'Gelb und Grün'],
        'Rot und Gelb haben beide jeweils 5 ● (5 Kinder).',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'Person') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['Fußball', 'Basketball', 'Schwimmen', 'Laufen'], vals = [8, 4, 5, 7];
      return H.mkQ(1, 'Schau dir das Diagramm an: Wie viel mal so viele Kinder mögen „Fußball“ wie „Basketball“?',
        '2-mal', ['4-mal', '3-mal', '12-mal'],
        'Fußball 8 Kinder ÷ Basketball 4 Kinder = 2-mal.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'Person') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['Apfel', 'Orange', 'Banane', 'Traube'], vals = [6, 7, 4, 5];
      return H.mkQ(2, 'Schau dir das Diagramm an: Wenn heute 3 neue Kinder dazukommen, die „Äpfel“ mögen, welche Obstsorte ist dann am beliebtesten und wie viele mögen sie?',
        'Apfel, 9 Kinder', ['Orange, 7 Kinder', 'Apfel, 6 Kinder', 'Orange, 10 Kinder'],
        'Apfel hatte 6 Kinder + 3 Kinder = 9 Kinder und überholt damit Orange (7 Kinder)!',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'Person'), trap: 'Rangfolge ändert sich durch zusätzliche Personen' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['Bus', 'U-Bahn', 'Schulbus', 'Zu Fuß'], vals = [5, 9, 6, 4];
      return H.mkQ(2, 'Schau dir das Diagramm an: Wie viele Kinder müssten noch mit dem „Bus“ fahren, damit es genauso viele sind wie beim beliebtesten Verkehrsmittel?',
        '4 Kinder', ['5 Kinder', '9 Kinder', '14 Kinder'],
        'Am meisten fahren U-Bahn (9 Kinder), Bus fahren 5 Kinder, es fehlen 9 - 5 = 4 Kinder.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'Person'), trap: 'Unterschied bis zur größten Gruppe auffüllen' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['Malen', 'Tanzen', 'Singen', 'Schach'], vals = [7, 4, 6, 5];
      return H.mkQ(2, 'Schau dir das Diagramm an: Wie viele Kinder sind insgesamt in den Arbeitsgemeinschaften mit [mehr als 5 Kindern] (genau 5 nicht mitgezählt)?',
        '13 Kinder', ['18 Kinder', '22 Kinder', '7 Kinder'],
        '„Mehr als 5 Kinder“ schließt Schach (genau 5) aus! Nur Malen (7) und Singen (6), zusammen 7 + 6 = 13 Kinder!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'Person'), trap: '„Mehr als 5“ ohne die 5 selbst' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['Sonnig', 'Bewölkt', 'Regnerisch', 'Sturm'], vals = [8, 5, 3, 0];
      return H.mkQ(2, 'Das Diagramm zeigt das Wetter der letzten 16 Tage. An wie vielen Tagen gab es „Sturm“? Wie viele Tage mehr waren sonnig als regnerisch?',
        'Sturm: 0 Tage; sonnig 5 Tage mehr als regnerisch',
        ['Sturm: 1 Tag; sonnig 5 Tage mehr als regnerisch', 'Sturm: 0 Tage; sonnig 3 Tage mehr als regnerisch', 'Sturm: 0 Tage; sonnig 11 Tage mehr als regnerisch'],
        'Keine Symbole bei Sturm bedeutet 0 Tage; sonnig 8 - regnerisch 3 = 5 Tage mehr.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'Tage'), trap: 'Leere Reihe bedeutet 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['Eiertörtchen', 'Brot', 'Kuchen', 'Keks'], vals = [6, 5, 8, 4];
      return H.mkQ(2, 'Schau dir das Diagramm an: Wie viele Personen mehr haben zusammen „Eiertörtchen“ und „Brot“ gekauft als „Kuchen“?',
        '3 Personen', ['11 Personen', '19 Personen', '2 Personen'],
        'Eiertörtchen 6 + Brot 5 = 11 Personen; das sind 11 - 8 = 3 Personen mehr als bei Kuchen (8).',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'Person'), trap: 'Erst zwei Gruppen addieren, dann den Unterschied zur dritten berechnen' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['Frühling', 'Sommer', 'Herbst', 'Winter'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, 'In der Klasse 2A sind insgesamt 26 Kinder. Das Diagramm zeigt die Lieblingsjahreszeit der heute anwesenden Kinder (jedes Kind wählt 1). Wie viele Kinder haben heute [gefehlt] und nicht abgestimmt?',
        '4 Kinder', ['22 Kinder', '5 Kinder', '6 Kinder'],
        'Abgestimmt = 5 + 7 + 4 + 6 = 22 Kinder; gefehlt = 26 - 22 = 4 Kinder!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'Person'), trap: 'Abwesende durch Gesamtzahl minus gezählte Kinder berechnen' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['Kugelschreiber', 'Bleistift', 'Lineal', 'Radiergummi'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(Textaufgabe) Das Diagramm zeigt, wie viele Schreibwaren ein Geschäft am Vormittag verkauft hat (jeder ● steht für 1 Stück). Wenn jedes Teil einheitlich ' + p + ' € kostet, wie viel € wurden am Vormittag insgesamt eingenommen?',
        tot + ' Euro', ['18 €', (6 * p) + ' Euro', (tot + p) + ' Euro'],
        'Gesamtanzahl = 4 + 6 + 3 + 5 = 18 Stück; Gesamteinnahmen = ' + p + ' × 18 = ' + tot + ' €.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'Stück'), trap: 'Gesamtstückzahl zählen und mit dem Stückpreis multiplizieren' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['Geschichtenbuch', 'Comics', 'Sachbücher'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(Textaufgabe) Mia hat insgesamt 25 Bücher in vier Kategorien: Märchenbücher, Comics, Sachbücher und Lexika. Das Diagramm zeigt die ersten drei Kategorien (jeder ● steht für 1 Buch). Wie viele „Lexika“ hat Mia?',
        fourth + ' Bücher', ['18 Bücher', (fourth + 1) + ' Bücher', (fourth - 1) + ' Bücher'],
        'Erste drei Kategorien zusammen = 7 + 6 + 5 = 18 Bücher; Lexika = 25 - 18 = ' + fourth + ' Bücher!',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'Bücher'), trap: 'Von der Gesamtzahl die drei Gruppen abziehen, um die vierte zu finden' });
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
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"Schreibe 608 in Worten: ______","sechshundertacht",[],"Die Hunderterziffer ist 6 (sechshundert), die Zehnerziffer ist 0 und die Einerziffer ist 8 (acht), das ergibt ‚sechshundertacht‘. | Bewertungsregel: Rechtschreibfehler oder falsch gebildete Zahlwörter erhalten 0 Punkte.","fill","Lesen und Schreiben von Zahlen mit einer Null an der Zehnerstelle",null],[1,"Schreibe ‚achthundertfünfzig‘ in Ziffern: ______","850",[],"Achthundert bedeutet 8 an der Hunderterstelle, fünfzig bedeutet 5 an der Zehnerstelle, und an der Einerstelle steht eine 0, was 850 ergibt. | Bewertungsregel: Für die genau richtige Antwort gibt es die volle Punktzahl.","fill","Null als Platzhalter am Ende",null],[1,"In der Zahl 839: (a) Die Ziffer ‚3‘ steht an der ______stelle; (b) die Ziffer ‚8‘ steht für ______.","(a) Zehner; (b) 800",[],"Von rechts nach links sind die Stellen Einer, Zehner und Hunderter. ‚3‘ steht an der Zehnerstelle; ‚8‘ steht an der Hunderterstelle, ihr Wert ist also 800. | Bewertungsregel: (a) und (b) geben gleich viele Punkte; bei (b) ‚Hunderter‘ statt ‚800‘ zu schreiben gibt 0 Punkte.","fill","Verwechslung von Stellenname und Stellenwert",null],[1,"Fülle die Lücken mit passenden Zahlen: 574 = 70 + ______ + ______","500, 4 (in beliebiger Reihenfolge)",[],"574 besteht aus 500, 70 und 4. Da 70 schon vorgegeben ist, sind die fehlenden Teile 500 und 4. | Bewertungsregel: Beide Lücken müssen richtig sein; die beiden Antworten dürfen in beliebiger Reihenfolge stehen.","fill","Stellenwertzerlegung in vertauschter Reihenfolge",null],[1,"Ordne die folgenden Zahlen von der größten zur kleinsten: 472, 742, 427, 724 (alles muss richtig sein, um Punkte zu erhalten)","742 > 724 > 472 > 427",[],"Vergleiche zuerst die Hunderterziffern (7 > 4) und dann die Zehnerziffern (742 > 724; 472 > 427). | Bewertungsregel: Muss vollständig von groß nach klein geordnet sein; jede falsche Zahl oder umgekehrte Reihenfolge ergibt 0 Punkte.","fill","Alles-oder-nichts-Sortierung",null],[1,"Fülle die Lücken nach dem Muster: (a) 350, 400, ______, 500, ______; (b) 900, ______, 700, ______, 500","(a) 450, 550; (b) 800, 600",[],"(a) Zähle vorwärts, indem du jeweils 50 addierst; (b) Zähle rückwärts, indem du jeweils 100 subtrahierst. | Bewertungsregel: 1 Punkt pro Lücke.","fill","Verwechslung von Vorwärts- und Rückwärtszählen",null],[1,"Was ist die größte dreistellige gerade Zahl?","998",["900","990","999"],"Die größte dreistellige Zahl ist 999 (ungerade). Zieht man 1 ab, erhält man die größte dreistellige gerade Zahl, 998. | Bewertungsregel: Volle Punktzahl für die Wahl von 998.","mc","Begriff der größten/kleinsten geraden und ungeraden Zahl",null],[2,"Bilde mit den Zahlenkarten ‚0, 4, 7‘ die kleinste dreistellige ungerade Zahl: ______","407",[],"0 darf nicht an der Hunderterstelle stehen, und eine ungerade Zahl braucht eine ungerade Ziffer an der Einerstelle (nur 7 ist ungerade). Setze also 4 an die Hunderterstelle, 0 an die Zehnerstelle und 7 an die Einerstelle, um 407 zu erhalten. | Bewertungsregel: ‚047‘ oder ‚470‘ zu schreiben gibt 0 Punkte.","fill","Null darf nicht an der Hunderterstelle stehen; Bedingung gerade/ungerade",null],[1,"Schau dir den Abakus an:\n(a) Schreibe die auf dem Abakus dargestellte Zahl in Worten: ______; (b) Die Ziffer an der Zehnerstelle ist ______ und steht für ______.","(a) sechshundertfünf; (b) 0, 0",[],"Auf der Hunderterstange sind 6 Kugeln, auf der Zehnerstange 0 Kugeln und auf der Einerstange 5 Kugeln. Das ergibt 605, gelesen ‚sechshundertfünf‘. | Bewertungsregel: (a) Muss in Worten geschrieben werden; (b) beide Lücken müssen richtig sein.","fill","Null als Platzhalter bei leerer Zehnerstange",{"kind":"abacus_3col","columns":["H","Z","E"],"beads":[6,0,5]}],[3,"Füge dem Abakus (zeigt aktuell 524) genau 2 weitere Kugeln hinzu, um die größtmögliche dreistellige ungerade Zahl zu bilden. Diese Zahl ist ______.","625",[],"Damit die Zahl möglichst groß wird, legt man Kugeln zuerst auf die Hunderterstange. Die Einerziffer ist jedoch 4 (gerade), also muss 1 Kugel auf die Einerstange gelegt werden, um 5 (ungerade) zu erhalten, und die verbleibende 1 Kugel auf die Hunderterstange, um 6 zu erhalten. Das ergibt 625. | Bewertungsregel: Die Antwort 724 (Ignorieren der Bedingung ‚ungerade‘) ergibt 0 Punkte.","fill","Kugeln auf dem Abakus für die größte ungerade Zahl hinzufügen",{"kind":"abacus_3col","columns":["H","Z","E"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"Einer: 7 + 6 = 13 (Übertrag 1); Zehner: 8 + 5 + 1 = 14 (Übertrag 1); Hunderter: 4 + 3 + 1 = 8, also 843. | Bewertungsregel: Volle Punktzahl für das richtige Ergebnis.","fill","Aufeinanderfolgende Überträge",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463; 463 + 347 = 810. | Bewertungsregel: Volle Punktzahl für das richtige Ergebnis.","fill","Fortgesetzte Addition von drei dreistelligen Zahlen",null],[1,"82 - 37 = ?","45",[],"An der Einerstelle ist 2 kleiner als 7, also entbündle 1 Zehner von der Zehnerstelle: 12 - 7 = 5; an der Zehnerstelle: 7 - 3 = 4, also 45. | Bewertungsregel: Volle Punktzahl für das richtige Ergebnis.","fill","Subtraktion mit Übertrag (Entbündeln)",null],[1,"91 - 36 - 28 = ?","27",[],"Rechne von links nach rechts: 91 - 36 = 55; 55 - 28 = 27. | Bewertungsregel: Volle Punktzahl für das richtige Ergebnis; Schülerinnen und Schüler rechnen oft fälschlicherweise zuerst 36 - 28.","fill","Fortgesetzte Subtraktion zweistelliger Zahlen",null],[2,"348 + □ = 523, □ = ______","175",[],"Subtrahiere den bekannten Summanden von der Summe: 523 - 348 = 175. | Bewertungsregel: Volle Punktzahl für das richtige Ergebnis.","fill","Fehlenden Summanden bestimmen",null],[2,"Welcher der folgenden Ausdrücke eignet sich am besten, um das Ergebnis von 289 + 412 zu überschlagen?","300 + 400",["200 + 400","300 + 500","200 + 500"],"289 liegt am nächsten bei 300 und 412 liegt am nächsten bei 400, daher ist 300 + 400 die beste Überschlagsrechnung. | Bewertungsregel: Volle Punktzahl für die Wahl von 300 + 400.","mc","Auf den nächsten Hunderter runden beim Überschlagen",null],[3,"Setze die fehlenden Ziffern in der schriftlichen Addition so ein, dass die Rechnung stimmt: 2□7 + △68 = 645. Dann ist □ = ______, △ = ______.","□ = 7, △ = 3",[],"Einer: 7 + 8 = 15 (schreibe 5, Übertrag 1); Zehner: □ + 6 + 1 endet auf 4, also □ = 7 (Übertrag 1); Hunderter: 2 + △ + 1 = 6, also △ = 3. Probe: 277 + 368 = 645. | Bewertungsregel: Beide Lücken müssen für die volle Punktzahl richtig sein; ein häufiger Fehler ist das Vergessen des Übertrags 1 aus der Einerstelle.","fill","Rückwärtsrechnen bei schriftlicher Addition mit Übertrag",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"Eine Bäckerei verkaufte gestern 368 Eiertörtchen und heute 275 Eiertörtchen. Wie viele Eiertörtchen wurden an den beiden Tagen zusammen verkauft?","643 Eiertörtchen",[],"Gesamtzahl der in den zwei Tagen verkauften Eiertörtchen:\n368 + 275 = 643 (Eiertörtchen)\nAntwort: In den zwei Tagen wurden insgesamt 643 Eiertörtchen verkauft. | Bewertungsregel: Gleichung 1,5 Punkte, Ergebnis 1 Punkt, Antwortsatz und Einheit 0,5 Punkte; eine falsche Gleichung ergibt 0 Punkte für die gesamte Aufgabe.","word","Bewertungsregel für Textaufgaben",null],[1,"Ein Blumenladen hatte ursprünglich 94 Tulpen. Am Vormittag wurden 28 Tulpen und am Nachmittag 37 Tulpen verkauft. Wie viele Tulpen sind noch im Blumenladen übrig?","29 Tulpen",[],"Anzahl der übrigen Tulpen:\n94 - 28 - 37 = 29 (Tulpen)\nAntwort: Im Blumenladen sind noch 29 Tulpen übrig. | Bewertungsregel: Punkte für eine korrekte Gleichung; zuerst die verkauften Tulpen zusammenzuzählen und dann zu subtrahieren wird ebenfalls akzeptiert.","word","Restmenge nach zwei Verkäufen bestimmen",null],[2,"In einem Obstkorb liegen 24 Kekse, 38 Erdbeeren und 126 Weintrauben. Wie viele Obststücke liegen insgesamt im Korb?","164 Obststücke",[],"Kekse sind kein Obst, daher ist 24 eine überflüssige Angabe.\nGesamtzahl der Obststücke: 38 + 126 = 164 (Obststücke)\nAntwort: Insgesamt liegen 164 Obststücke im Korb. | Bewertungsregel: Werden die 24 Kekse mitgezählt, ist die Gleichung falsch und es gibt 0 Punkte für die gesamte Aufgabe!","word","Überflüssige Angabe als Ablenker: Kategorien filtern",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"Rechne von links nach rechts: 420 - 38 = 382; 382 + 75 = 457. | Bewertungsregel: Volle Punktzahl für das richtige Ergebnis; Schülerinnen und Schüler rechnen oft fälschlicherweise zuerst 38 + 75.","fill","Gemischte Addition und Subtraktion von links nach rechts",null],[2,"84 - □ = 39, □ = ______","45",[],"Subtrahend = Minuend - Differenz = 84 - 39 = 45. | Bewertungsregel: Volle Punktzahl für das richtige Ergebnis; Schülerinnen und Schüler addieren oft fälschlicherweise beide Zahlen.","fill","Fehlenden Subtrahenden bestimmen",null],[2,"Ein Modellbaugeschäft verkaufte gestern 178 Schachteln Bausteine; das waren 36 Schachteln weniger als heute. Wie viele Schachteln Bausteine wurden heute verkauft?","214 Schachteln",[],"Gestern war weniger als heute, das heißt, heute wurde mehr als gestern verkauft, also addieren wir.\nAnzahl der heute verkauften Schachteln:\n178 + 36 = 214 (Schachteln)\nAntwort: Heute wurden 214 Schachteln Bausteine verkauft. | Bewertungsregel: Eine falsche Gleichung (178 - 36) ergibt 0 Punkte für die gesamte Aufgabe!","word","Umgekehrter Vergleich",null],[2,"Nachdem Wing Sze $245 für ein Paar Sportschuhe ausgegeben hatte, hatte sie noch $168 übrig. Wie viel Geld hatte Wing Sze ursprünglich?","$413",[],"Ursprünglicher Betrag = Ausgegebener Betrag + Restbetrag.\nBetrag, den Wing Sze ursprünglich hatte:\n245 + 168 = 413 (Dollar)\nAntwort: Wing Sze hatte ursprünglich $413. | Bewertungsregel: 245 - 168 in der Gleichung zu schreiben gibt 0 Punkte für die gesamte Aufgabe.","word","Rückwärtsrechnen zum ursprünglichen Betrag",null],[2,"Die Cousine kaufte 45 Eier. Nachdem sie zwei Dutzend Eier für Pudding verbraucht hat, wie viele Eier sind noch übrig?","21 Eier",[],"Ein Dutzend = 12 Eier, also sind zwei Dutzend = 24 Eier.\nAnzahl der übrigen Eier: 45 - 24 = 21 (Eier)\nAntwort: Es sind noch 21 Eier übrig. | Bewertungsregel: Zwei Dutzend als 2 oder 20 zu rechnen macht die Gleichung falsch und gibt 0 Punkte.","word","Versteckte Angabe: halbes Dutzend / zwei Dutzend",null],[3,"Wenn ★ + ★ = 16 und ★ + ▲ = 15, dann ist ▲ = ?","7",["6","8","9"],"Aus ★ + ★ = 16 folgt ★ = 8. Einsetzen in 8 + ▲ = 15 ergibt ▲ = 7. | Bewertungsregel: Volle Punktzahl für die Wahl von 7.","mc","Bildliches algebraisches Denken",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"Aus der 8er-Reihe des Einmaleins: 8 × 7 = 56. | Bewertungsregel: Volle Punktzahl für das richtige Ergebnis.","fill","Sicherheit beim kleinen Einmaleins",null],[1,"9 × 0 = ______; wenn 100 × □ = 0, dann ist □ = ______.","0; 0",[],"Jede Zahl mal 0 ergibt 0; 100 mal 0 ergibt 0. | Bewertungsregel: 1 Punkt pro Lücke; Schülerinnen und Schüler antworten oft fälschlicherweise 9 oder 1.","fill","Multiplikation einer beliebigen Zahl mit 0 ergibt 0",null],[1,"(a) 6 × □ = 48; (b) □ × 9 = 63","(a) 8; (b) 7",[],"(a) 6 × 8 = 48, also trage 8 ein; (b) 7 × 9 = 63, also trage 7 ein. | Bewertungsregel: 1 Punkt pro Lücke.","fill","Umkehraufgaben zum Einmaleins",null],[1,"Welcher der folgenden Ausdrücke hat dasselbe Ergebnis wie 7 × 4?","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 bedeutet, 7 viermal zu addieren, also 7 + 7 + 7 + 7 = 28. | Bewertungsregel: Volle Punktzahl für die Wahl von 7 + 7 + 7 + 7.","mc","Umwandeln zwischen fortgesetzter Addition und Multiplikation",null],[1,"Trage eine passende Zahl in die Lücke ein: 9 × 4 = 4 × □, □ = ______.","9",[],"Nach dem Vertauschungsgesetz (Kommutativgesetz) der Multiplikation gilt 9 × 4 = 4 × 9 = 36, also trage 9 ein. | Bewertungsregel: 36 einzutragen (das Produkt statt des Faktors) gibt 0 Punkte.","fill","Kommutativgesetz der Multiplikation",null],[1,"Schau dir das Bild an und fülle die Lücken aus:\n(a) ______ Gruppen mit je ______; (b) Multiplikation: ______ × ______ = ______ Sterne.","(a) 5 Gruppen mit je 6; (b) 6 × 5 = 30 Sterne (5 × 6 wird ebenfalls akzeptiert)",[],"Auf jedem Teller liegen 6 Sterne und es gibt insgesamt 5 Teller, also 5 Gruppen mit je 6: 6 × 5 = 30 Sterne. | Bewertungsregel: Alle Lücken müssen richtig sein.","fill","Begriff: Elemente pro Gruppe × Anzahl der Gruppen",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"Fülle die Lücken mit zwei passenden Zahlen (sie dürfen nicht 0 sein): 8 × ______ = 4 × ______","z. B. 1 und 2 (oder 2 und 4, 3 und 6, 4 und 8 usw., wobei die zweite Zahl doppelt so groß ist wie die erste)",[],"Da 8 doppelt so groß ist wie 4, muss der rechte Faktor 2k sein, wenn der linke Faktor k ist (z. B. 8 × 3 = 4 × 6 = 24). | Bewertungsregel: Punkte für jedes Paar ungleich null, bei dem beide Seiten gleich sind.","fill","Verdoppeln und Halbieren als Gleichwertigkeit",null],[1,"Jede Schachtel Buntstifte enthält 50 Buntstifte. Die Bibliothek hat 6 Schachteln gekauft. Das sind ______ Gruppen zu je 50, also insgesamt ______ Buntstifte.","6; 300",[],"6 Schachteln bedeuten 6 Gruppen zu je 50; 50 × 6 = 300 Buntstifte. | Bewertungsregel: 1 Punkt pro Lücke.","fill","Vielfache von 50 und 100",null],[2,"Ein Sachbuch hat 135 Seiten. Ein Detektivbuch hat 48 Seiten mehr als das Sachbuch. Wie viele Seiten haben beide Bücher zusammen?","318 Seiten",[],"Bestimme zuerst die Seitenzahl des Detektivbuchs: 135 + 48 = 183 (Seiten)\nGesamtseitenzahl beider Bücher: 135 + 183 = 318 (Seiten)\n(Oder als Gleichung: 135 + 48 + 135 = 318)\nAntwort: Beide Bücher haben zusammen 318 Seiten. | Bewertungsregel: Schülerinnen und Schüler vergessen sehr oft, das erste Buch dazuzuzählen (und antworten nur 183 Seiten), wodurch Punkte für die Gleichung verloren gehen oder nur Teilpunkte vergeben werden.","word","Zweischrittaufgabe: erst Vergleich, dann Summe",null],[2,"Chun Hei und 5 Mitschüler kaufen jeweils eine Packung Saft für $8. Sie müssen insgesamt $______ bezahlen.","48",[],"Chun Hei plus 5 Mitschüler ergibt 1 + 5 = 6 Personen insgesamt; $8 × 6 = $48. | Bewertungsregel: Die Antwort 40 (Chun Hei selbst zu vergessen) ergibt 0 Punkte.","fill","Versteckte Angabe: Hauptperson und N Freunde",null],[2,"Lok Yi übt jeden Tag 6 Klavierstücke. Wie viele Stücke übt sie in einer Woche?","42 Stücke",[],"Eine Woche hat 7 Tage.\nAnzahl der in einer Woche geübten Stücke: 6 × 7 = 42 (Stücke)\nAntwort: Sie übt in einer Woche 42 Stücke. | Bewertungsregel: Gleichung 6 × 7 = 42 (Stücke) mit vollständigem Antwortsatz und Einheit.","word","Versteckte Angabe: eine Woche",null],[2,"Eine Schachtel Eierrollen enthält 8 Eierrollen und kostet $15. Papa hat 4 Schachteln gekauft. Wie viele Eierrollen hat er insgesamt gekauft?","32 Eierrollen",[],"Die Frage lautet ‚wie viele Eierrollen‘, daher ist der Preis $15 eine überflüssige Angabe.\nInsgesamt gekaufte Eierrollen: 8 × 4 = 32 (Eierrollen)\nAntwort: Er hat insgesamt 32 Eierrollen gekauft. | Bewertungsregel: Fälschlicherweise 15 × 4 zu rechnen ergibt 0 Punkte für die gesamte Aufgabe.","word","Überflüssige Angabe als Ablenker: Preis vs. Menge",null],[3,"Entlang eines Parkwegs stehen in einer Reihe 9 Straßenlaternen, mit jeweils 5 Metern Abstand zwischen zwei benachbarten Laternen. Der Abstand von der 1. bis zur 9. Straßenlaterne beträgt ______ Meter.","40",[],"Zwischen 9 Straßenlaternen gibt es 9 - 1 = 8 Zwischenräume; 5 × 8 = 40 Meter. | Bewertungsregel: Der häufigste Fehler ist 5 × 9 = 45 Meter (0 Punkte).","fill","Zwischenraumproblem (N - 1)",null]],"MATH-P2-11-NOTES":[[2,"Der 8-jährige Tsz Long besucht mit seinem Papa und seiner Mama ein Aquarium. Eine Erwachsenenkarte kostet $295 und eine Kinderkarte kostet $160. Wie viel muss die Familie von Tsz Long insgesamt für die Eintrittskarten bezahlen?","$750",[],"‚8-jährig‘ zeigt nur, dass Tsz Long eine Kinderkarte braucht; Papa und Mama sind 2 Erwachsene.\nGesamtbetrag: 295 + 295 + 160 = 750 (Dollar)\nAntwort: Die Familie von Tsz Long muss insgesamt $750 für die Eintrittskarten bezahlen. | Bewertungsregel: Häufige Fehler sind das Addieren von nur 1 Erwachsenenkarte (295 + 160) oder das fälschliche Addieren der 8.","word","Versteckte Angabe: Familienmitglieder; überflüssige Angabe: Alter",null],[3,"Ein Ananasbrötchen kostet $6. Es gibt jetzt eine Aktion ‚Kaufe 5, bekomme 1 gratis‘. Der ältere Bruder möchte 6 Ananasbrötchen kaufen. Er muss nur $______ bezahlen.","30",[],"Beim Kauf von 5 Brötchen gibt es 1 Brötchen gratis (insgesamt 6 Brötchen), also muss er nur für 5 Brötchen bezahlen: $6 × 5 = $30. | Bewertungsregel: Die Antwort 36 ergibt 0 Punkte.","fill","Logik der Aktion ‚Kaufe N, bekomme 1 gratis‘",null],[1,"$24.60 entsprechen ______ Dollar und ______ 10-Cent-Münzen.","24, 6",[],"Die Zahl vor dem Punkt steht für 24 Dollar, und die erste Ziffer nach dem Punkt (.60 = 60 Cent) entspricht 6 10-Cent-Münzen. | Bewertungsregel: 60 statt 6 für die 10-Cent-Münzen zu schreiben gibt 0 Punkte.","fill","Umwandeln von Dezimalpreisen in Dollar und 10-Cent-Einheiten",null],[1,"Eine Packung Milch kostet $20. Siu Ki bezahlt ausschließlich mit $5-Münzen. Sie muss ______ $5-Münzen bezahlen.","4",[],"5 × 4 = 20, also muss sie 4 $5-Münzen bezahlen. | Bewertungsregel: Volle Punktzahl für die richtige Antwort.","fill","Benötigte Münzen zählen",null],[1,"Frische Milch kostet $14 pro Packung und ein Sandwich kostet $19 pro Stück. Mama bezahlt mit $50 eine Packung frische Milch und ein Sandwich. Wie viel Wechselgeld muss sie zurückbekommen?","$17",[],"Wechselgeld, das sie zurückbekommen muss:\n50 - 14 - 19 = 17 (Dollar)\nAntwort: Sie muss $17 Wechselgeld zurückbekommen. | Bewertungsregel: ‚Wechselgeld‘ muss angegeben sein; die Gleichung muss korrekt sein, um Punkte zu erhalten.","word","Zweischrittige fortgesetzte Subtraktion für Wechselgeld",null],[2,"Ein Rucksack kostet $288, eine Wasserflasche kostet $165 und eine Brotdose kostet $215. Tsz Hin hat $400. Welche beiden Artikel kann er gleichzeitig kaufen?","Wasserflasche und Brotdose",[],"Prüfe jedes Paar: Rucksack + Wasserflasche = $453 (übersteigt $400); Rucksack + Brotdose = $503 (übersteigt $400); Wasserflasche + Brotdose = $165 + $215 = $380 (≤ $400). | Bewertungsregel: Beide Artikel müssen richtig sein.","fill","Budget-Kombination prüfen",null]],"MATH-P2-08-METER":[[2,"Fülle die Lücken mit einfachen oder gemischten Einheiten aus: (a) 4 m 7 cm = ______ cm; (b) 325 cm = ______ m ______ cm.","(a) 407; (b) 3, 25",[],"1 m = 100 cm. (a) 400 + 7 = 407 cm; (b) 325 = 300 + 25 = 3 m 25 cm. | Bewertungsregel: Bei (a) schreiben Kinder sehr leicht 47 cm (vergessen die Null als Platzhalter); alle Teile jeder Teilaufgabe müssen richtig sein.","fill","Gemischte Einheitenumrechnung mit Null als Platzhalter",null],[1,"Fülle die Lücken mit passenden Längeneinheiten (cm / m): (a) Die Klassenzimmertür ist ungefähr 210 ______ hoch; (b) ein Standard-Basketballfeld ist ungefähr 28 ______ lang.","(a) cm; (b) m",[],"Eine Tür ist ungefähr 2 m hoch, also etwa 210 cm (210 m wären viel zu hoch); ein Basketballfeld ist ungefähr 28 m lang. | Bewertungsregel: 1 Punkt pro Lücke; es müssen Standard-Längeneinheiten (Zentimeter / Meter) verwendet werden.","fill","Alltagsgefühl für Längen (Zentimeter vs. Meter)",null],[1,"Welches der folgenden Messwerkzeuge eignet sich am besten, um die Länge einer Laufbahn auf dem Schulhof zu messen?","Messrad",["Zentimeterlineal","Meterstab","Maßband"],"Eine Laufbahn auf dem Schulhof ist lang und hat Kurven, daher ist ein Messrad dafür das am besten geeignete Werkzeug. | Bewertungsregel: Volle Punktzahl für die Wahl von Messrad.","mc","Geeignetes Messwerkzeug auswählen",null],[2,"Schau dir die Linealzeichnung genau an:\n(a) Der Filzstift ist ______ cm lang; (b) die Büroklammer ist ______ cm kürzer als der Filzstift.","(a) 9; (b) 5",[],"Der Filzstift beginnt bei 2 cm statt bei 0 cm, daher beträgt seine Länge 11 - 2 = 9 cm; der Unterschied beträgt 9 - 4 = 5 cm. | Bewertungsregel: Bei (a) direkt den Endstrich 11 cm abzulesen gibt 0 Punkte.","fill","Messen ab einer Markierung ungleich null auf dem Lineal",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"Filzstift","startCm":2,"endCm":11},{"name":"Büroklammer","startCm":0,"endCm":4}]}],[1,"Ein Fuß von Ming Hin ist ungefähr 18 cm lang. Er misst die Länge eines Schuhschranks mit seinen Füßen und erhält genau 5 Fußlängen. Der Schuhschrank ist ungefähr ______ cm lang.","90",[],"18 × 5 = 90 (oder 18 + 18 + 18 + 18 + 18 = 90) cm. | Bewertungsregel: Volle Punktzahl für die richtige Antwort.","fill","Längen schätzen mit einem Körpermaß",null],[1,"Ordne die folgenden Gegenstände nach ihrer tatsächlichen Dicke vom dicksten zum dünnsten (schreibe die Buchstaben; alles muss richtig sein, um Punkte zu erhalten):\nA. Taschentuchbox  B. Octopus-Karte  C. Mathematikbuch","A > C > B",[],"Eine Taschentuchbox ist am dicksten, gefolgt von einem Mathematikbuch, und eine Octopus-Karte ist am dünnsten. | Bewertungsregel: Alles muss richtig sein, um Punkte zu erhalten.","fill","Alltagsvergleich der Dicke; Alles-oder-nichts",null]],"MATH-P2-09-TIME3":[[1,"Schreibe die auf dem Zifferblatt gezeigte Uhrzeit auf:\n______ : ______ (in Stunden und Minuten)","4:48 (4 Stunden 48 Minuten)",[],"Der Stundenzeiger hat die 4 überschritten, aber die 5 noch nicht erreicht, die Stunde ist also 4; der Minutenzeiger steht 3 kleine Teilstriche nach der 9 (45 Minuten), also bei 48 Minuten. | Bewertungsregel: Schülerinnen und Schüler lesen sehr leicht fälschlicherweise 5:48 ab (0 Punkte für die gesamte Aufgabe).","fill","Ablesen der nächsten Stunde, wenn der Minutenzeiger nahe bei 12 steht",{"kind":"analog_clock","hour":4,"minute":48}],[1,"Sze Wing begann um 7:16 a.m. zu frühstücken und war um 7:49 a.m. fertig. Sie brauchte ______ Minuten für das Frühstück.","33",[],"49 - 16 = 33 Minuten. | Bewertungsregel: Volle Punktzahl für die richtige Antwort.","fill","Zeitspanne innerhalb derselben Stunde",null],[1,"1 Stunde und 35 Minuten sind insgesamt ______ Minuten.","95",[],"1 Stunde = 60 Minuten; 60 + 35 = 95 Minuten. | Bewertungsregel: Fälschlicherweise das Zehnersystem (100) zu verwenden und 135 Minuten zu schreiben gibt 0 Punkte.","fill","Umrechnung von Stunden in Minuten (60er-System)",null]],"MATH-P2-10-AMPM":[[2,"Ein Konzert beginnt um `11:25 a.m.` und dauert 1 Stunde und 45 Minuten. Das Konzert endet um ______ (gib a.m. oder p.m. an).","1:10 p.m.",[],"25 min + 45 min = 70 min = 1 Stunde 10 Minuten; 11:00 a.m. + 1 Stunde + 1 Stunde 10 Minuten = 1:10 p.m. | Bewertungsregel: Alle Angaben müssen richtig sein; das Vergessen des Wechsels von a.m. zu p.m. führt zu Punktabzug oder 0 Punkten.","fill","Überschreiten von Mittag (a.m. zu p.m.) und Übertrag im 60er-System",null],[1,"(a) 2024 ist ein Schaltjahr. Dieses Jahr hat ______ Tage, der Februar hat ______ Tage und das nächste Schaltjahr ist ______.\n(b) Der erste Tag der Woche ist ______; 12 Uhr ______ markiert das Ende eines Tages (trage ‚Mittag‘ oder ‚Mitternacht‘ ein).","(a) 366, 29, 2028; (b) Sonntag, Mitternacht",[],"Ein Schaltjahr hat 366 Tage (29 Tage im Februar) und wiederholt sich alle 4 Jahre (2024 + 4 = 2028); der erste Tag der Woche ist Sonntag; 12 Uhr Mitternacht ist das Ende eines Tages. | Bewertungsregel: 1 Punkt pro Lücke.","fill","Gemeinjahr, Schaltjahr und Kalenderwissen",null],[2,"Die Schule veranstaltet ab dem 14. Mai eine 4-tägige Buchmesse. Der letzte Tag der Buchmesse ist der ______.","17. Mai",[],"Einschließlich gezählt: 14., 15., 16. und 17. Mai ergeben 4 Tage (14 + 4 - 1 = 17). | Bewertungsregel: Schülerinnen und Schüler antworten am häufigsten 18. Mai (14 + 4), was 0 Punkte ergibt.","fill","Inklusives Tageszählen (Tage addieren minus 1)",null],[3,"Das Wissenschaftsmuseum ist wegen Wartungsarbeiten vom 30. Juli bis 2. August geschlossen. Das Wissenschaftsmuseum ist insgesamt ______ Tage geschlossen.","4",[],"Der Juli hat 31 Tage, also sind die Schließtage der 30. Juli, 31. Juli, 1. August und 2. August, insgesamt 4 Tage. | Bewertungsregel: Denke daran, dass der Juli 31 Tage hat (ihn als 30-Tage-Monat zu behandeln vergisst 1 Tag).","fill","Inklusives Tageszählen über Monatsgrenzen hinweg",null],[2,"Schau dir den Kalender für Mai 2026 an (der 1. Mai ist ein Freitag, der Monat hat 31 Tage):\n(a) Der zweite Samstag dieses Monats ist der ______;\n(b) Im Mai gibt es ______ Freitage.","(a) 9. Mai; (b) 5",[],"Der 1. Mai ist ein Freitag, daher sind die Samstage der 2., 9., 16., 23. und 30. Mai (der zweite ist der 9. Mai); die Freitage sind der 1., 8., 15., 22. und 29. Mai, also insgesamt 5 Freitage. | Bewertungsregel: Jede Teilaufgabe muss vollständig richtig sein.","fill","Wochentagslogik im Kalender; Alles-oder-nichts",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"Schau dir die folgenden Buchstaben genau an: `H  O  P  T  S  B` (alles muss richtig sein, um Punkte zu erhalten)\n(a) Buchstaben, die nur aus geraden Linien bestehen: ______; (b) Buchstaben, die sowohl aus geraden Linien als auch aus Kurven bestehen: ______.","(a) H, T; (b) P, B",[],"H und T bestehen nur aus geraden Linien; O und S bestehen nur aus Kurven; P und B enthalten sowohl gerade Linien als auch Kurven. | Bewertungsregel: Fehlt ein Buchstabe oder wird ein zusätzlicher Buchstabe genannt, gibt es in der Teilaufgabe 0 Punkte.","fill","Alles-oder-nichts-Klassifizierung",null],[1,"Schreibe alle Buchstaben unten auf, die zueinander senkrechte Linien enthalten (alles muss richtig sein, um Punkte zu erhalten): `A  E  L  N  H  S`","E, L, H",[],"E, L und H enthalten jeweils waagerechte und senkrechte Linien, die sich im rechten Winkel treffen (zueinander senkrechte Linien); bei A und N treffen sich schräge Linien, und S ist gekrümmt. | Bewertungsregel: Alles muss richtig sein, um Punkte zu erhalten.","fill","Erkennen zueinander senkrechter Linien",null]],"MATH-P2-13-ANGLES":[[1,"Vergleiche die Größen der drei Winkel unten und ordne sie vom größten zum kleinsten (schreibe die Buchstaben; alles muss richtig sein, um Punkte zu erhalten):\n______ > ______ > ______","B > C > A",[],"Die Größe eines Winkels hängt davon ab, wie weit sich die beiden Schenkel öffnen, und nicht von der Länge der Schenkel. Stumpfer Winkel B (125°) > rechter Winkel C (90°) > spitzer Winkel A (55°). | Bewertungsregel: Alles muss richtig sein, um Punkte zu erhalten; der spitze Winkel ist absichtlich mit längeren Schenkeln gezeichnet, um echtes Begriffsverständnis zu prüfen.","fill","Winkelgröße ist unabhängig von der Schenkellänge; Alles-oder-nichts",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"Schau dir das Viereck in der Zeichnung an:\nDiese Figur hat ______ rechte(n) Winkel, ______ spitze(n) Winkel und ______ stumpfe(n) Winkel.","2, 1, 1",[],"Die Winkel oben links und unten links sind rechte Winkel (2), der Winkel oben rechts ist ein stumpfer Winkel (1) und der Winkel unten rechts ist ein spitzer Winkel (1). | Bewertungsregel: 1 Punkt pro Lücke.","fill","Innenwinkel nach Winkelart in einem Vieleck zählen",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"Zu welcher der folgenden vollen Stunden bilden der Stundenzeiger und der Minutenzeiger einer Uhr einen spitzen Winkel?","2 Uhr",["3 Uhr","5 Uhr","6 Uhr"],"Um 2 Uhr liegen die Zeiger 2 große Teilabschnitte auseinander (60°, spitzer Winkel); um 3 Uhr bilden sie einen 90° rechten Winkel; um 5 Uhr bilden sie einen 150° stumpfen Winkel; um 6 Uhr bilden sie einen 180° gestreckten Winkel. | Bewertungsregel: Volle Punktzahl für die Wahl von 2 Uhr.","mc","Spitze, rechte und stumpfe Winkel zwischen Uhrzeigern",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"Eine fünfseitige Pyramide hat insgesamt ______ Flächen. Ihre Grundfläche ist ein ______ und alle ihre Seitenflächen sind ______.","6, Fünfeck, Dreiecke",[],"Eine n-seitige Pyramide hat n + 1 Flächen (1 n-eckige Grundfläche + n dreieckige Seitenflächen), also hat eine fünfseitige Pyramide 6 Flächen. | Bewertungsregel: 1 Punkt pro Lücke.","fill","Anzahl der Flächen und Grundflächenform einer Pyramide",null],[1,"Ein sechsseitiges Prisma hat insgesamt ______ Flächen. Seine beiden Grundflächen sind ______ und seine Seitenflächen sind ______.","8, Sechsecke, Rechtecke (oder Vierecke)",[],"Ein n-seitiges Prisma hat n + 2 Flächen (2 n-eckige Grundflächen + n rechteckige Seitenflächen), also hat ein sechsseitiges Prisma 8 Flächen. | Bewertungsregel: 1 Punkt pro Lücke.","fill","Anzahl der Flächen sowie Eigenschaften von Grund- und Seitenflächen eines Prismas",null],[2,"Im Bastelunterricht gibt es 1 sechseckige Karte und 6 dreieckige Karten. Fügt man sie genau zusammen, entsteht welcher Körper? Eine ______.","sechsseitige Pyramide",[],"1 Sechseck als Grundfläche und 6 Dreiecke als Seitenflächen bilden eine sechsseitige Pyramide. | Bewertungsregel: ‚sechsseitige Pyramide‘ muss eindeutig geschrieben werden (nur ‚Pyramide‘ gibt keine volle Punktzahl).","fill","Einen 3D-Körper anhand seiner 2D-Einzelflächen erkennen",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"Welcher der folgenden Körper hat ‚nur eine gekrümmte Fläche und keine ebenen Flächen‘ und kann in jede Richtung rollen?","Kugel",["Zylinder","Kegel","Dreiseitiges Prisma"],"Ein Zylinder hat 2 ebene Flächen und 1 gekrümmte Fläche; ein Kegel hat 1 ebene Fläche und 1 gekrümmte Fläche; nur eine Kugel hat ausschließlich eine gekrümmte Fläche. | Bewertungsregel: Volle Punktzahl für die Wahl von Kugel.","mc","Gekrümmte Flächen und Rolleigenschaften von Körpern",null],[1,"Schau dir die Figuren an und ordne sie ein (alles muss richtig sein, um Punkte zu erhalten):\n(a) Vierecke: ______; (b) Fünfecke: ______; (c) Sechsecke: ______.","(a) B, E; (b) C; (c) D",[],"Sowohl ein Quadrat als auch ein Rechteck haben 4 gerade Seiten, also sind beide Vierecke (nach der inklusiven Definition). | Bewertungsregel: Das Auslassen von Quadrat B bei (a) ergibt 0 Punkte.","fill","Inklusive Mengendefinition: Ein Quadrat ist ein Viereck",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"Sum Yu steht mit dem Gesicht nach Westen. Ihr Rücken zeigt nach ______.","Osten",[],"Osten liegt gegenüber von Westen, und Süden liegt gegenüber von Norden; wenn sie nach Westen blickt, zeigt ihr Rücken nach Osten. | Bewertungsregel: Volle Punktzahl für die richtige Antwort.","fill","Gegenüberliegende Himmelsrichtungen",null],[2,"Long Hin blickt nach Osten. Nachdem er sich um einen rechten Winkel nach rechts gedreht hat, blickt er nach ______.","Süden",[],"Die Reihenfolge im Uhrzeigersinn ist Norden → Osten → Süden → Westen. Wer nach Osten blickt und sich um 90° nach rechts (im Uhrzeigersinn) dreht, blickt nach Süden. | Bewertungsregel: Volle Punktzahl für die richtige Antwort; Schülerinnen und Schüler verwechseln oft Rechts- und Linksdrehung.","fill","Himmelsrichtung nach einer Vierteldrehung nach links/rechts",null],[2,"Schau dir den Stadtplan an (Norden ist oben):\n[Obere Reihe: Bibliothek, Park, Schwimmbad | Mittlere Reihe: Postamt, Zentralplatz, Schule | Untere Reihe: Bäckerei, MTR-Station, Supermarkt]\n(a) Die Schule liegt im ______ des Zentralplatzes;\n(b) Der Zentralplatz liegt im ______ der MTR-Station;\n(c) Siu Ching startet an der Bäckerei, geht 1 Planquadrat nach Osten und dann 2 Planquadrate nach Norden. Sie erreicht den ______.","(a) Osten; (b) Norden; (c) Park",[],"(a) Vom Zentralplatz aus liegt die Schule rechts, also im Osten; (b) von der MTR-Station aus liegt der Zentralplatz darüber, also im Norden; (c) von der Bäckerei nach Osten gelangt man zur MTR-Station, und 2 Planquadrate nach Norden führt über den Zentralplatz zum Park. | Bewertungsregel: 1 Punkt pro Teilaufgabe; bei (b) ist ein häufiger Fehler, den Bezugspunkt zu vertauschen und ‚Süden‘ zu antworten.","fill","Falle durch umgekehrten Bezugspunkt",{"kind":"grid_map_4dir","northArrow":"up","grid":[["Bibliothek","Park","Schwimmbad"],["Postamt","Zentralplatz","Schule"],["Bäckerei","MTR-Station","Supermarkt"]]}]],"MATH-P2-17-PICTO":[[1,"Schau dir das Piktogramm ‚Beliebteste Freizeitaktivitäten der Klasse 2B‘ genau an (jedes Symbol steht für 1 Kind): Badminton 7, Zeichnen 9, Schwimmen 6, Schach 4, Radfahren 5.\n(a) Die beliebteste Aktivität ist ______ mit ______ Kindern;\n(b) ______ Kinder mehr mögen Zeichnen als Schach;\n(c) In der Klasse 2B sind insgesamt ______ Kinder.","(a) Zeichnen, 9; (b) 5; (c) 31",[],"(a) Die beliebteste Aktivität ist Zeichnen (9 Kinder); (b) 9 - 4 = 5 Kinder; (c) 7 + 9 + 6 + 4 + 5 = 31 Kinder. | Bewertungsregel: 1 Punkt pro Lücke.","fill","Gesamtzahl zusammenrechnen, ohne eine Kategorie auszulassen",{"kind":"pictogram_1to1","title":"Beliebteste Freizeitaktivitäten der Klasse 2B","unitPerIcon":1,"items":[{"label":"Badminton","count":7},{"label":"Zeichnen","count":9},{"label":"Schwimmen","count":6},{"label":"Schach","count":4},{"label":"Radfahren","count":5}]}],[3,"Schau dir das Piktogramm des Obststands an (jedes Symbol steht für 1 Frucht: Äpfel 8, Orangen 6, Birnen 5, Mangos 9). Wenn am Nachmittag 4 weitere Orangen verkauft werden, welche Obstsorte hat dann die höchste Gesamtverkaufszahl für den ganzen Tag? Wie viele werden insgesamt verkauft?","Orangen, 10",[],"Ursprünglich wurden 6 Orangen verkauft; mit 4 weiteren am Nachmittag sind es 10 Orangen, womit sie Mangos (9) überholen und die höchste Zahl erreichen. | Bewertungsregel: Beide Teile müssen richtig sein, um Punkte zu erhalten.","fill","Piktogramm kombiniert mit bedingtem Schlussfolgern",{"kind":"pictogram_1to1","title":"Am Vormittag am Obststand verkaufte Früchte","unitPerIcon":1,"items":[{"label":"Äpfel","count":8},{"label":"Orangen","count":6},{"label":"Birnen","count":5},{"label":"Mangos","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "de") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
