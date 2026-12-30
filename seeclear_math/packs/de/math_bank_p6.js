(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['de']=r.LM_MATH_BANKS_BY_LANG['de']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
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
      return H.mkQ(1, 'Rechne: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'Divisor und Dividend gleichzeitig mit 10 multiplizieren, um ganzzahlig zu dividieren: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Rechne: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        'Das Komma bei beiden um eine Stelle nach rechts verschieben: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Rechne: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'Der Divisor hat zwei Nachkommastellen; Dividend und Divisor mit 100 multiplizieren: ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, 'Rechne: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        'Reicht die Zehntelstelle nicht zum Teilen, muss eine „0“ als Platzhalter gesetzt werden; man darf sie nicht überspringen und ' + noZero + ' schreiben, der richtige Quotient ist ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, 'Berechne ' + a + ' ÷ ' + d + ' (Ergebnis auf zwei Nachkommastellen runden):', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        'Bis zur dritten Nachkommastelle dividieren (' + (a / d).toFixed(3) + '), dann auf die Hundertstelstelle runden ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, 'Rechne: ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'Nach Punkt-vor-Strich-Regel zuerst berechnen: ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + ', plus ' + H.fmt(b) + ' ergibt ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, 'Berechne: (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        'Zuerst die Klammer berechnen: ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ', dann geteilt durch ' + d + ' ergibt ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' Zerlege ' + H.fmt(total) + ' L Saft werden gleichmäßig in Becher mit je ' + cap + ' L Fassungsvermögen gefüllt. Wie viele Becher werden genau voll?',
        cups + ' Becher', [(cups - 1) + ' Becher', (cups + 2) + ' Becher', (cups * 10) + ' Becher'],
        'Rechenausdruck: ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (Becher).', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' Zwischen ' + H.pick(H.SHOPS) + ' kaufte ' + qty + ' gleiche ' + item + ', und bezahlt insgesamt ' + H.money(total) + ', durchschnittlich pro Stück ' + item + '?',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        'Einzelpreis = Gesamtpreis ÷ Anzahl = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, 'Im Bastelunterricht gibt es ein ' + H.fmt(total) + ' m langes Band. Es wird alle ' + lenEach + ' m für eine Schleife abgeschnitten. Wie viele Stücke erhält man insgesamt?',
        segs + ' Stücke', [(segs + 1) + ' Stücke', (segs - 2) + ' Stücke', (segs * 10) + ' Stücke'],
        'Anzahl der Stücke = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (Stücke).', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, 'Welche der folgenden Rechnungen hat ein Ergebnis größer als ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        'Teilt man eine positive Zahl durch eine positive Dezimalzahl kleiner als 1 (z. B. 0.8), wird der Quotient größer als die Ausgangszahl; teilt man durch mehr als 1 oder multipliziert mit weniger als 1, wird er kleiner.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, 'Welche der folgenden Rechnungen hat denselben Quotienten wie „ ' + H.fmt(a) + ' ÷ ' + b + ' “?',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'Konstanz des Quotienten: Dividend und Divisor müssen mit derselben Zahl (beide mit 100) multipliziert werden, damit der Quotient gleich bleibt.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' Zerlege ' + H.fmt(total) + ' L Sojamilch werden in Flaschen zu je ' + cap + ' L abgefüllt. Wie viele Flaschen können höchstens voll gefüllt werden, und wie viel Liter Sojamilch bleiben als Rest?',
        full + ' Flaschen, Rest ' + H.fmt(rem) + ' L',
        [full + ' Flaschen, Rest ' + H.fmt(rem * 10) + ' L', (full + 1) + ' Flaschen, Rest 0 L', (full - 1) + ' Flaschen, Rest ' + H.fmt(H.rd(rem + cap, 1)) + ' L'],
        'Abrunden ergibt höchstens ' + full + ' Flaschen; häufiger Fehler: Nach der Umwandlung in ganze Zahlen wird vergessen, den Dezimalpunkt beim Rest zurückzusetzen, sodass fälschlich ein Rest von ' + H.fmt(rem * 10) + ' L angegeben wird! Der richtige Rest ist ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' L.',
        { mode: 'mc', trap: 'Rest bei Dezimaldivision: Dezimalpunkt zurücksetzen' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'Ein Supermarkt packt ' + H.fmt(total) + ' kg Nüsse in Beutel. In jeden Beutel passen höchstens ' + cap + ' kg. Wie viele Beutel werden mindestens benötigt, um alle Nüsse zu verpacken?',
        need + ' Stück', [full + ' Stück', (need + 1) + ' Stück', (full - 1) + ' Stück'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' Beutel, Rest ' + H.fmt(extra) + ' kg. Für die restlichen Nüsse braucht man noch 1 Beutel (Aufrunden), also mindestens ' + need + ' Stück.',
        { mode: 'word', trap: 'Rest-Logik: Aufrunden' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' In einem großen Krug sind ' + H.fmt(totalL) + ' L Eistee (Zitronentee). Wenn in jeden Becher ' + cupMl + ' mL gegossen werden, wie viele Becher können höchstens voll gefüllt werden?',
        full + ' Becher', [Math.floor(totalL / cupMl) + ' Becher', (full + 1) + ' Becher', (full * 10) + ' Becher'],
        'Zuerst die Einheiten angleichen: ' + H.fmt(totalL) + ' L = ' + Math.round(totalL * 1000) + ' mL (oder ' + cupMl + ' mL = ' + (cupMl / 1000) + ' L), dann dividieren und abrunden ergibt ' + full + ' Becher.',
        { mode: 'fill', trap: 'Einheiten L und mL vermischt' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' kauft ein Dutzend gleiche Kugelschreiber und bezahlt mit einem ' + pay + ' €-Schein und erhält ' + H.money(change) + ' zurück. Wie viel € kostet ein Kugelschreiber im Durchschnitt? (Mit Klammern rechnen)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'Versteckte Angabe: „1 Dutzend = 12 Stück“. Gleichung: (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'Versteckte Anzahl (1 Dutzend = 12) + Wechselgeld' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ': Laut Karte wiegt ihr Gepäck ' + H.fmt(a) + ' kg – genau so viel wie das Gepäck von ' + p[1] + ' mal ' + mult + ' -mal. ' + p[1] + ': Wie viel kg wiegt das Gepäck?',
        H.fmt(b) + ' Kilogramm', [H.fmt(H.rd(a * mult, 2)) + ' Kilogramm', H.fmt(H.rd(a - mult, 2)) + ' Kilogramm', H.fmt(H.rd(b + 1, 1)) + ' Kilogramm'],
        'Umgekehrter Vielfachenvergleich: Bekannt ist der größere Wert (' + H.fmt(a) + ') als das ' + mult + ' -Fache des kleineren Wertes; um den kleineren zu berechnen, dividiert man: ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kg (nicht bei „mal/-fach“ sofort multiplizieren!).',
        { mode: 'fill', trap: 'Umgekehrter Vielfachenvergleich' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'In einer Bäckerei wiegt jede Packung Kekse 0.25 kg, und eine Schachtel Schokolade kostet ' + H.money(extraPrice) + '。' + nm + ' kaufte ' + qty + ' Packungen Kekse kosten zusammen ' + H.money(total) + '. Wie viel € kostet eine Packung Kekse im Durchschnitt?',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '„0.25 kg“ und der „Schokoladenpreis“ sind überflüssige Angaben. Direkt Gesamtpreis ÷ Anzahl Packungen rechnen: ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: 'Ablenkung durch überflüssige Angaben' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'Ein Supermarkt verkauft zwei Packungen Frischmilch derselben Marke: Packung A mit 6 Kartons kostet ' + H.money(priceA) + ', Packung B mit 8 Kartons kostet ' + H.money(priceB) + '. Wie viel € spart man pro Karton im Durchschnitt, wenn man die günstigere Packung kauft?',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'Packung A pro Karton: ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '; Packung B pro Karton: ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '; Ersparnis pro Karton: ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: 'Stückpreisvergleich verschiedener Packungsgrößen' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ' hatte zuerst ' + H.fmt(total) + ' kg Mehl; für einen Kuchen werden ' + H.fmt(used) + ' kg verbraucht. Der Rest wird in kleine Beutel zu je 0.4 kg abgefüllt. Wie viele kleine Beutel können höchstens gefüllt werden, und wie viel kg Mehl bleiben übrig?',
        bags + ' kleine Beutel, Rest ' + H.fmt(left) + ' Kilogramm',
        [(bags + 1) + ' kleine Beutel, Rest 0 kg', bags + ' kleine Beutel, Rest ' + H.fmt(H.rd(left * 10, 1)) + ' Kilogramm', Math.floor(total / pack) + ' kleine Beutel, Rest ' + H.fmt(left) + ' Kilogramm'],
        'Zuerst Verbrauchtes subtrahieren: ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kg; dann dividieren: ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' Beutel, Rest ' + H.fmt(left) + ' Kilogramm.',
        { mode: 'word', trap: 'Erst subtrahieren, dann dividieren + Dezimalpunkt beim Rest zurücksetzen' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, 'Zerlege ' + p + '% in eine Dezimalzahl umwandeln:', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        '„%“ weglassen und den Dezimalpunkt um zwei Stellen nach links verschieben: ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, 'Wandle die Dezimalzahl ' + d + ' in Prozent umwandeln:', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        'Den Dezimalpunkt um zwei Stellen nach rechts verschieben und „%“ anhängen: ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, 'Wandle den Bruch ' + pair[0] + '/' + pair[1] + ' in Prozent umwandeln:', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, 'Zerlege ' + p + '% in einen Bruch umwandeln (Ergebnis vollständig kürzen):', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100, Zähler und Nenner durch den ggT teilen: ' + H.gcd(p, 100) + ', vollständig gekürzt ergibt das ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, 'Wandle den Bruch ' + n + '/8 in Prozent umwandeln:', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        'Merke: 1/8 = 12.5%, also ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, 'Wandle die gemischte Zahl ' + w + ' und ' + pair[0] + '/' + pair[1] + ' in Prozent umwandeln:', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        'Ganzzahliger Teil ' + w + ' = ' + (w * 100) + '%, plus ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%, zusammen ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, 'Wandle die Dezimalzahl ' + d + ' in Prozent umwandeln:', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '% (Dezimalpunkt um zwei Stellen nach rechts verschieben).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, 'Zerlege ' + p + '% in eine Dezimalzahl umwandeln:', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        'Dezimalpunkt um zwei Stellen nach links verschieben: ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, 'In einem Hunderterfeld aus 100 gleichen Kästchen sind ' + shaded + ' Kästchen angemalt. Wie viel Prozent der gesamten Figur sind nicht angemalt?',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        'Achte genau auf „nicht angemalt“: 100 − ' + shaded + ' = ' + (100 - shaded) + ' Kästchen, das sind ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Wandle die ganze Zahl ' + k + ' als Prozentzahl ist:', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%, daher ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'Da beide Prozentzahlen sind, lassen sich die Zahlen direkt addieren: ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, 'Berechne: 1 − ' + p + '% = ? (Antwort in Prozent)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'Wandle zuerst 1 in 100% um, 100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, 'Wie lautet die einstellige Prozentzahl „ ' + p + '%“ als Dezimalzahl?', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'Häufige Fehlerfalle: ' + p + '% = ' + p + '/100 = 0.0' + p + ', verschiebe nicht nur um eine Stelle zu 0. ' + p + '(0.' + p + ' ist ' + (p * 10) + '%)。',
        { mode: 'mc', trap: 'Einstellige Prozentzahl: Dezimalpunkt verschieben und 0 ergänzen' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, 'Zerlege ' + p + '% in eine Dezimalzahl umwandeln:', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        'Dezimalpunkt um zwei Stellen nach links verschieben: ' + p + '% = ' + ans + ' (nicht verwechseln mit ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: 'Unter 1% in Dezimalzahl umwandeln: zwei Nullen ergänzen' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 1/3%'], [2, 3, '66 2/3%'], [1, 6, '16 2/3%'], [5, 6, '83 1/3%'], [1, 7, '14 2/7%']]);
      return H.mkQ(2, 'Wandle den Bruch ' + pair[0] + '/' + pair[1] + ' als Prozentzahl (als gemischte Zahl und vollständig gekürzt):', pair[2],
        ['33%', '66%', '16 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (Der Bruchteil muss vollständig gekürzt werden).',
        { mode: 'fill', trap: 'Nicht aufgehenden Bruch in gemischte Prozentzahl umwandeln und vollständig kürzen' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'Alles in Prozent umwandeln: 60% < 62% < 62.5% (5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'Alles in Prozent umwandeln: 30.8% < 35% (7/20) < 38%' },
        { arr: ['1.08', '1 1/5', '115%'], sorted: '1.08 < 115% < 1 1/5', w1: '1.08 < 1 1/5 < 115%', w2: '115% < 1.08 < 1 1/5', w3: '1 1/5 < 115% < 1.08', note: 'Alles in Prozent umwandeln: 108% < 115% < 120% (1 1/5)' }
      ]);
      return H.mkQ(2, 'Schreibe „ ' + pack.arr.join(', ') + ' “ von klein nach groß ordnen (nur komplett richtig gibt Punkte):', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', danach in der ursprünglichen Schreibweise der Reihe nach ordnen.',
        { mode: 'mc', trap: 'Brüche, Dezimalzahlen und Prozente gemischt ordnen (nur komplett richtig gibt Punkte)' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, 'Zerlege ' + pair[0] + '% als vollständig gekürzter Bruch:', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000, Zähler und Nenner vollständig kürzen ergibt ' + pair[1] + '。',
        { mode: 'fill', trap: 'Dezimal-Prozentzahl erweitern und vollständig kürzen' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, 'Welche der folgenden Zahlen ist zu „ ' + pack.q + ' “ 【ungleich】?', pack.neq, pack.eq,
        'Achte beim Lesen auf 【ungleich】! ' + pack.eq.join(', ') + ' sind alle gleich ' + pack.q + ', nur ' + pack.neq + ' ist ungleich.',
        { mode: 'mc', trap: 'Aufgabenfalle mit Verneinung „ungleich“' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, 'Welche der folgenden Prozentzahlen liegt zwischen ' + lo[0] + ' und ' + hi + ' ?', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        'Beide Grenzen zum Vergleichen in Prozent umwandeln: ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ', nur ' + ans + ' liegt in diesem Bereich.',
        { mode: 'mc', trap: 'Abschätzen innerhalb eines Bereichs' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, 'Rechne: ' + w + ' und ' + H.frac(p, 100) + ' + ' + addDec + ' − 50% = ? (Antwort in Prozent)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'Alles in Prozent umwandeln und berechnen: ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: 'Gemischte Rechnung mit Brüchen, Dezimalzahlen und Prozenten' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + ' Es gibt insgesamt ' + tot + ' Mitglieder, davon sind ' + pct + '% aus den höheren Klassen. Wie viele Mitglieder aus den höheren Klassen sind es?',
        H.fmt(ans) + ' Personen', [H.fmt(tot - ans) + ' Personen', H.fmt(ans + 10) + ' Personen', H.fmt(H.rd(tot / pct, 1)) + ' Personen'],
        'Teil = Gesamtzahl × Prozentsatz = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' Kinder.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, 'In einer 6. Klasse sind insgesamt ' + tot + ' Schülerinnen und Schüler, heute nehmen ' + part + ' am Vortragen bei der Morgenversammlung teil. Wie viel Prozent der Klasse nehmen teil?',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        'Prozentsatz = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Ein Comicbuch hat ' + tot + ' Seiten langes Geschichtenbuch, davon wurden ' + used + '% gelesen. Wie viele Seiten sind noch ungelesen?',
        H.fmt(ans) + ' Seiten', [H.fmt(tot - ans) + ' Seiten', (100 - used) + ' Seiten', H.fmt(ans + 20) + ' Seiten'],
        'Ungelesene Seiten = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' Seiten.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, 'Die Bibliothek hat letzten Monat ' + orig + ' Bücher ausgeliehen. Diesen Monat wurden ' + inc + '% mehr ausgeliehen als letzten Monat. Wie viele Bücher wurden diesen Monat ausgeliehen?',
        H.fmt(ans) + ' Bücher', [H.fmt(orig + inc) + ' Bücher', H.fmt(H.rd(orig * inc / 100, 1)) + ' Bücher', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' Bücher'],
        'Neuer Wert = Alter Wert × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' Bücher.', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, 'Der Stromverbrauch der Schule ist diesen Monat im Vergleich zu den ' + orig + ' kWh vom letzten Monat um ' + dec + '% gesunken. Wie viele kWh wurden diesen Monat verbraucht?',
        H.fmt(ans) + ' kWh', [H.fmt(orig - dec) + ' kWh', H.fmt(H.rd(orig * dec / 100, 1)) + ' kWh', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' kWh'],
        'Stromverbrauch diesen Monat = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' kWh.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'Der Preis einer Zeitschrift steigt von ursprünglich ' + orig + ' Euro auf ' + now + ' Euro. Um wie viel Prozent ist der Preis gestiegen?',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        'Prozentuale Zunahme = (Neuer Wert − Alter Wert) ÷ Alter Wert × 100% = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (Der Nenner muss immer der alte Wert sein!).', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'Die Wassermenge im Stausee sank von ' + orig + ' Zehntausend m³ auf ' + now + ' Zehntausend m³. Um wie viel Prozent hat sie abgenommen?',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        'Prozentuale Abnahme = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, 'Die 6. Jahrgangsstufe hat insgesamt ' + tot + ' Schülerinnen und Schüler, heute nehmen ' + absent + ' Personen fehlen entschuldigt. Wie hoch ist die heutige Anwesenheitsquote?',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        'Zuerst die Anzahl der Anwesenden berechnen: ' + tot + ' − ' + absent + ' = ' + present + ' Personen; Anwesenheitsquote = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'Am Buchmessestand gibt es insgesamt ' + tot + ' Bücher. Geschichtenbücher machen ' + p1 + '% aus, Sachbücher machen ' + p2 + '% aus. Wie viele Bücher sind das von beiden Arten zusammen?',
        ans + ' Bücher', [H.rd(tot * p1 / 100, 0) + ' Bücher', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' Bücher', (ans + 20) + ' Bücher'],
        'Zusammen machen sie (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '% aus, insgesamt ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' Bücher.', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, 'Am Pflanztag der Schule gibt es insgesamt ' + tot + ' Topfpflanzen. Rosen machen ' + p1 + '% aus, Sonnenblumen machen ' + p2 + '% aus. Wie viele Töpfe Rosen gibt es mehr als Sonnenblumen?',
        ans + ' Töpfe', [(p1 - p2) + ' Töpfe', H.rd(tot * (p1 + p2) / 100, 0) + ' Töpfe', (ans + 10) + ' Töpfe'],
        'Unterschied: ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' Töpfe.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' hat ' + part + ' Sticker gesammelt, das sind genau ' + pct + '% des gesamten Sets. Wie viele Sticker hat das gesamte Set?',
        tot + ' Aufkleber', [H.rd(part * pct / 100, 1) + ' Aufkleber', (part + pct) + ' Aufkleber', (tot + 40) + ' Aufkleber'],
        'Gesamtzahl = Teil ÷ Prozentsatz = ' + part + ' ÷ ' + pct + '% = ' + tot + ' Stück.', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, 'Der Chor hat insgesamt ' + tot + ' Mitglieder, Jungen machen ' + boysPct + '% aus. Wie viele Mädchen sind es?',
        girls + ' Personen', [(tot - girls) + ' Personen', (100 - boysPct) + ' Personen', (girls + 10) + ' Personen'],
        'Mädchen machen 100% − ' + boysPct + '% = ' + (100 - boysPct) + '% aus, es sind ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' Kinder.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' hat an Taschengeld ' + a + ' Euro, im Vergleich zu ' + p[1] + ' mehr ' + pct + '%。' + p[1] + ' hat wie viel Euro Taschengeld?',
        b + ' Euro', [H.fmt(a * (1 - pct / 100)) + ' Euro', (a - pct) + ' Euro', H.fmt(a * (1 + pct / 100)) + ' Euro'],
        'Typische Prüfungsfalle (Rückwärtsvergleich)! Der Grundwert (100%) ist ' + p[1] + ', daher ist ' + p[0] + ' ist (1 + ' + pct + '%); für ' + p[1] + ' muss man dividieren: ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' Euro (nicht berechnen als ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: 'Rückwärtsvergleich: A ist X% mehr als B, gesucht B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'Ein Paar Sportschuhe kostet jetzt ' + a + ' Euro und ist damit um ' + pct + '% günstiger als der Originalpreis. Wie hoch war der Originalpreis in Euro?',
        b + ' Euro', [H.fmt(a * (1 + pct / 100)) + ' Euro', (a + pct) + ' Euro', H.fmt(a / (pct / 100)) + ' Euro'],
        'Der aktuelle Preis beträgt (1 − ' + pct + '%) = ' + (100 - pct) + '% des Originalpreises; Originalpreis = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' Euro (den aktuellen Preis nicht direkt mit 1 + ' + pct + '%)。',
        { mode: 'word', trap: 'Rückwärtsvergleich: X% günstiger als der Originalpreis, gesucht Originalpreis' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ' hatte zuerst ' + tot + ' Euro. Am ersten Tag wurden ' + p1 + '% des gesamten Betrags ausgegeben, am zweiten Tag 【vom Rest】 ' + p2 + '%. Wie viel Euro wurden am zweiten Tag ausgegeben?',
        H.fmt(day2) + ' Euro', [H.fmt(wrong) + ' Euro', H.fmt(rem1 - day2) + ' Euro', H.fmt(tot - rem1 + day2) + ' Euro'],
        'Klassische Falle „ ' + p2 + '% vom Rest“! Nach dem ersten Tag bleiben ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' Euro übrig, am zweiten Tag werden ausgegeben: ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' Euro (nicht direkt rechnen mit ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: 'Prozentrechnung „X% vom Rest“' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 1/3%', w1: '50%', w2: '25%', w3: '66 2/3%' }
      ]);
      return H.mkQ(2, 'Zahl A ist um ' + pack.up + '% größer als Zahl B. Um wie viel Prozent ist Zahl B kleiner als Zahl A?', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'Sei B = 100, dann ist A = ' + (100 + pack.up) + '; B ist kleiner als A um ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (Der Nenner ist jetzt Zahl A, die Antwort ist keinesfalls ' + pack.up + '%!)。',
        { mode: 'mc', trap: 'Falle: Vertauschen des Grundwerts' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'Auf dem Partytisch liegen ' + apples + ' Äpfel, ' + oranges + ' Orangen und ' + choc + ' Pralinen. Wie viel Prozent aller 【Früchte】 machen die Äpfel aus?',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        'Überflüssige Angabe: Pralinen sind kein Obst! Gesamtzahl der Früchte = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' Stück, der Anteil der Äpfel beträgt ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'Ablenkung durch überflüssige Angabe (Schokolade ist kein Obst)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'Ein Obstladen erhält ' + dozens + ' Dutzend Eier. Bei der Kontrolle stellt sich heraus, dass ' + badPct + '% zerbrochen sind. Wie viele Eier sind noch ganz?',
        good + ' Eier', [(total - good) + ' Eier', (dozens * 3) + ' Eier', (good + 6) + ' Eier'],
        'Versteckte Menge zuerst umrechnen: ' + dozens + ' Dutzend = ' + total + ' Stück; unbeschädigt sind 1 − 25% = 75%, insgesamt ' + total + ' × 75% = ' + good + ' Tiere.',
        { mode: 'fill', trap: 'Versteckte Zahl (1 Dutzend = 12) + gefragt ist unbeschädigt, nicht zerbrochen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, 'Ein Paar Turnschuhe zum Originalpreis von ' + orig + ' € wird zuerst um ' + pct + '% teurer und einen Monat später vom neuen Preis um ' + pct + '% reduziert. Um wie viel Euro ist der Endpreis günstiger als der Originalpreis?',
        H.fmt(orig - finalP) + ' Euro', ['0 € (wie der Originalpreis)', H.fmt(orig * pct / 100) + ' Euro', H.fmt(orig - finalP + 10) + ' Euro'],
        'Nach Preiserhöhung: ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' €; nach Rabatt: × (1 − ' + pct + '%) = ' + finalP + ' €, günstiger als der Originalpreis um ' + (orig - finalP) + ' € (Rückgang um ' + diffPct + '%, keinesfalls unverändert!).',
        { mode: 'word', trap: 'Erst Erhöhung, dann gleiche Senkung ergibt immer weniger' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' Sie gibt von ihrem Taschengeld ' + p1 + '% für Bücher aus, vom Rest noch ' + p2 + '% für Schreibwaren und behält am Ende ' + left + ' € übrig. Wie viel Euro hatte sie ursprünglich? (Mit Rechenweg!)',
        tot + ' Euro', [H.fmt(H.rd(left / 0.55, 1)) + ' Euro', (left * 2) + ' Euro', (tot + 50) + ' Euro'],
        'Der Rest beträgt (1 − 20%) × (1 − 25%) = 80% × 75% = 60% des Ganzen; Ausgangsbetrag = ' + left + ' ÷ 60% = ' + tot + ' € (nicht falsch rechnen: 1 − 20% − 25% = 55%).',
        { mode: 'word', trap: 'Rückrechnung auf das Ganze bei „X% vom Rest“' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '20% Rabatt', 0.8], [7, '30% Rabatt', 0.7], [9, '10% Rabatt', 0.9], [6, '40% Rabatt', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, 'Wie viele gerade Seiten hat ein ' + H.pick(H.ITEMS_SPORT) + ' Originalpreis ' + mp + ' €, jetzt mit ' + disc[1] + ' verkauft. Wie hoch ist der reduzierte Preis in Euro?',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' Das heißt, Verkauf zu ' + (disc[2] * 100) + '% des Originalpreises: ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['15% Rabatt', 0.85], ['25% Rabatt', 0.75], ['5% Rabatt', 0.95], ['35% Rabatt', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' Großer Ausverkauf: Auf Artikel zum Originalpreis von ' + mp + ' € gibt es ' + disc[0] + '. Wie viel Euro kostet der Artikel jetzt?',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%; Verkaufspreis = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['20% Rabatt', 0.8], ['30% Rabatt', 0.7], ['15% Rabatt', 0.85], ['25% Rabatt', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, 'Ein Paar Turnschuhe zum Originalpreis von ' + mp + ' € wird jetzt mit ' + disc[0] + ' verkauft. Wie viel Euro spart ein Kunde beim Kauf dieser Jacke?',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        'Ersparnis = Originalpreis × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '20% Rabatt'], [0.7, '30% Rabatt'], [0.75, '25% Rabatt'], [0.85, '15% Rabatt'], [0.6, '40% Rabatt']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, 'Ein Paar Turnschuhe zum Originalpreis von ' + mp + ' € ist jetzt reduziert auf ' + sp + ' €. Welcher Rabatt gilt für diese Turnschuhe?',
        pair[1], ['80% Rabatt', '70% Rabatt', pair[1] === '20% Rabatt' ? '25% Rabatt' : '20% Rabatt'],
        'Zahlanteil = Verkaufspreis ÷ Originalpreis × 100% = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%, also ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['20% Rabatt', 0.8], ['10% Rabatt', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, 'Preis pro ' + item + ' Originalpreis ' + mp + ' Euro, ' + nm + ' kaufte ' + qty + ' Stück mit ' + disc[0] + '. Wie viel Euro muss man insgesamt bezahlen?',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        'Gesamtpreis = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Zerlege ' + p + ' € werden auf ein Bankkonto eingezahlt, der jährliche Zinssatz beträgt ' + r + '%. Wie viel Euro Zinsen erhält man nach 1 Jahr?',
        inter + ' Euro', [(p + inter) + ' Euro', (inter * 10) + ' Euro', (inter / 2) + ' Euro'],
        'Einfache Zinsen = Kapital × Zinssatz × Jahre = ' + p + ' × ' + r + '% × 1 = ' + inter + ' €.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Zerlege ' + p + ' € werden als Festgeld für 2 Jahre zu einem jährlichen Zinssatz von ' + r + '% angelegt. Wie viel Euro erhält man am Ende insgesamt (Kapital + Zinsen) zurück?',
        (p + inter) + ' Euro', [inter + ' Euro', (p + inter / 2) + ' Euro', (p + inter * 2) + ' Euro'],
        'Zinsen für 2 Jahre = ' + p + ' × ' + r + '% × 2 = ' + inter + ' €; Gesamtbetrag = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' €.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'Ein Spielzeugladen kauft ein Modellset zum Einkaufspreis von ' + cost + ' € ein und verkauft es mit ' + prof + '% Gewinn. Wie hoch ist der Verkaufspreis in Euro?',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        'Verkaufspreis = Einkaufspreis × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, 'Ein Ladenbesitzer kauft einen Artikel für ' + cost + ' € ein und verkauft ihn im Ausverkauf mit ' + loss + '% Verlust. Wie hoch ist der Verkaufspreis dieses Artikels in Euro?',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        'Verkaufspreis = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Eine Familie isst im Restaurant zu Mittag. Die Speisen kosten zusammen ' + bill + ' €, dazu kommt ein Servicezuschlag von 10%. Wie viel Euro muss man insgesamt bezahlen?',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        'Servicezuschlag (10%) = ' + bill + ' × 10% = ' + (bill * 0.1) + ' €; Gesamtbetrag = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' kauft eine Schultasche zum Originalpreis von ' + mp + ' € mit 25% Rabatt und bezahlt mit einem 200-€-Schein. Wie viel Euro Rückgeld bekommt man?',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        'Reduzierter Preis = ' + mp + ' × 75% = ' + H.money(sp) + '; Rückgeld = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: '3 kaufen, 1 gratis', ans: '25% Rabatt', w: ['70% Rabatt', '75% Rabatt', '33% Rabatt'], note: '3 bezahlen, 4 erhalten: 3 ÷ 4 = 75% Zahlanteil = 25% Rabatt' },
        { txt: '4 kaufen, 1 gratis', ans: '20% Rabatt', w: ['80% Rabatt', '25% Rabatt', '15% Rabatt'], note: '4 bezahlen, 5 erhalten: 4 ÷ 5 = 80% Zahlanteil = 20% Rabatt' },
        { txt: '1 kaufen, 1 gratis', ans: '50% Rabatt', w: ['90% Rabatt', '10% Rabatt', '25% Rabatt'], note: '1 bezahlen, 2 erhalten: 1 ÷ 2 = 50% Zahlanteil = 50% Rabatt' }
      ]);
      return H.mkQ(1, 'Im Supermarkt gibt es Getränke mit der Aktion „ ' + pack.txt + ' “ (alle Flaschen zum gleichen Preis). Welchem Rabatt entspricht dieses Angebot?',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'Auf einem Werbeplakat steht: „Alles ' + offPct + '% OFF“. Ein Sweatshirt zum Originalpreis von ' + mp + ' € – wie hoch ist der reduzierte Preis in Euro?',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        'Häufige Rabatt-Falle! „ ' + offPct + '% OFF“ bedeutet minus ' + offPct + '% (man zahlt also ' + (100 - offPct) + '%), keinesfalls mal ' + offPct + '%! Verkaufspreis = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Unterschied: Chinesisch „Zhe“ vs. „% OFF“' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['20% Rabatt', 0.8], ['25% Rabatt', 0.75], ['40% Rabatt', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'Ein Koffer wird mit ' + disc[0] + ' verkauft, der reduzierte Preis beträgt ' + H.money(sp) + '. Wie hoch ist der Originalpreis in Euro?',
        mp + ' Euro', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' Euro'],
        'Originalpreis = reduzierter Preis ÷ Zahlanteil = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' €.',
        { mode: 'fill', trap: 'Vom reduzierten Preis auf den Originalpreis zurückrechnen' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['20% Rabatt', 0.8, 20], ['25% Rabatt', 0.75, 25], ['30% Rabatt', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'Ein gebundenes Wörterbuch wird mit ' + disc[0] + ' verkauft und ist dadurch ' + save + ' € günstiger als der Originalpreis. Wie hoch ist der Originalpreis dieses Wörterbuchs in Euro?',
        mp + ' Euro', [H.fmt(H.rd(save / disc[1], 1)) + ' Euro', (save * 2) + ' Euro', (mp - save) + ' Euro'],
        'Wichtiger Hinweis: ' + save + ' € ist der „gesparte Betrag“, er entspricht dem Rabattanteil (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%! Originalpreis = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' €.',
        { mode: 'word', trap: 'Vom gesparten Betrag auf den Originalpreis zurückrechnen' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, 'Eine Daunenjacke zum Originalpreis von ' + mp + ' € hat zuerst 20% Rabatt, Mitglieder erhalten zusätzlich 10% Rabatt („Doppelrabatt“). Wie viel Euro muss ein Mitglied am Ende bezahlen?',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        'Doppelrabatt-Falle: Erst 20% Rabatt, dann 10% Rabatt bedeutet × 80% × 90% = 72% (28% Gesamtrabatt), keinesfalls 30% Rabatt (70%)! Verkaufspreis = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Doppelrabatt („Rabatt auf Rabatt“)' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' Zerlege ' + p + ' € werden auf ein Bankkonto eingezahlt, der jährliche Zinssatz beträgt ' + r + '%, wie viel Euro Zinsen erhält man nach einem „halben Jahr“?',
        inter + ' Euro', [(inter * 2) + ' Euro', (inter * 12) + ' Euro', (p + inter) + ' Euro'],
        'Versteckte Zeit-Falle: „ein halbes Jahr“ = 0.5 Jahre (6/12 Jahr)! Zinsen = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' € (nicht vergessen, mit 0.5 zu multiplizieren).',
        { mode: 'fill', trap: 'Versteckte Größe: halbes Jahr = 0.5 Jahre' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, 'Die gleiche Schultasche zum Originalpreis von 400 € hat in vier Geschäften verschiedene Angebote. In welchem Geschäft ist der reduzierte Preis am 【günstigsten】?',
        'Geschäft C: 30% OFF',
        ['Geschäft A: 25% Rabatt', 'Geschäft B: 20% OFF', 'Geschäft D: 20% Rabatt und danach noch 25 € Abzug'],
        'Einzeln berechnen: Geschäft A 400×75%=300 €; Geschäft B 400×80%=320 €; Geschäft C 400×70%=280 €; Geschäft D 400×80%−25=295 €; also ist Geschäft C am günstigsten!',
        { mode: 'mc', trap: 'Vergleich von Rabatten in vier Geschäften' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, 'Ein Ladenbesitzer kauft Kopfhörer zum Einkaufspreis von ' + cost + ' € ein, setzt den Listenpreis um 50% höher als den Einkaufspreis an und verkauft sie dann mit 20% Rabatt. Wie viel Euro (oder wie viel Prozent) Gewinn macht er am Ende?',
        'Gewinn von ' + profit + ' € (20%)',
        ['Gewinn von ' + (mp - cost) + ' € (30%)', 'Verlust von ' + profit + ' Euro', 'Weder Gewinn noch Verlust (0 €)'],
        'Schritte: (1) Listenpreis = ' + cost + ' × (1 + 50%) = ' + mp + ' €; (2) Verkaufspreis = ' + mp + ' × 80% = ' + sp + ' €; (3) Gewinn = ' + sp + ' − ' + cost + ' = ' + profit + ' € (20%).',
        { mode: 'word', trap: 'Einkaufspreis → Listenpreis → Rabatt → Reingewinn' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'Im Restaurant beträgt der Originalpreis der Speisen ' + bill + ' €. Mitglieder erhalten 20% Rabatt auf die Speisen, aber der Servicezuschlag (10%) wird auf den 【Originalpreis】 berechnet. Wie hoch ist der Gesamtbetrag in Euro?',
        total + ' Euro', [(discSp * 1.1) + ' Euro', (bill * 0.9) + ' Euro', (discSp + 10) + ' Euro'],
        'Aufpassen beim Lesen: Der Servicezuschlag wird auf den Originalpreis berechnet! Reduzierter Preis der Speisen = ' + bill + ' × 80% = ' + discSp + ' €, Servicezuschlag (10%) = ' + bill + ' × 10% = ' + svc + ' €, Gesamtbetrag = ' + total + ' €.',
        { mode: 'word', trap: '10% Servicezuschlag auf den Originalpreis' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, 'Löse die Gleichung: ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        'Zuerst Strichrechnung aufheben: ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '; dann Punktrechnung aufheben: x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, 'Löse die Gleichung: ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        'Auf beiden Seiten ' + b + ' ergibt ' + a + 'x = ' + (c + b) + ' addieren, dann beide Seiten durch ' + a + ' teilen ergibt x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, 'Gleichung lösen: x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'Zuerst minus ' + b + ' ergibt x/' + a + ' = ' + q + ', dann mal ' + a + ' teilen ergibt x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, 'Gleichung lösen: x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'Zuerst plus ' + b + ' ergibt x/' + a + ' = ' + q + ', dann mal ' + a + ' teilen ergibt x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, 'Löse die Gleichung: ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'Die ganze Klammer zuerst als eine Gruppe betrachten, beide Seiten durch ' + a + ' teilen ergibt x + ' + b + ' = ' + (x + b) + ', also ist x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, 'Löse die Gleichung: ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        'Beide Seiten durch ' + a + ' teilen ergibt x − ' + b + ' = ' + (x - b) + ', plus ' + b + ' teilen ergibt x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, 'Löse die Gleichung: ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'Zuerst gleichartige Terme zusammenfassen: (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', also ist x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, 'Löse die Gleichung: ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'Zuerst zusammenfassen: ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, 'Löse die Gleichung: ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        'Beide Seiten mit dem Kehrwert ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, 'Löse die Gleichung: (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' kaufte ' + qty + ' gleiche ' + item + ' sowie für ' + extra + ' Euro ein Mäppchen und bezahlt insgesamt ' + tot + ' Euro. Wie viel kostet 1 ' + item + '? (Mit Gleichung lösen)',
        unit + ' Euro', [Math.round((tot + extra) / qty) + ' Euro', (unit + 2) + ' Euro', (tot - extra) + ' Euro'],
        'Sei der Preis für 1 ' + item + ' gleich x Euro: ' + qty + 'x + ' + extra + ' = ' + tot + ', daraus folgt x = ' + unit + '. Antwort: Ein Stück kostet ' + unit + ' €.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'Der Umfang eines rechteckigen Blumenbeets beträgt ' + P + ' m, die Länge beträgt ' + L + ' m. Wie viele Meter beträgt die Breite? (Mit Gleichung lösen)',
        W + ' m', [(P - L) + ' m', (P / 2 + L) + ' m', (W + 2) + ' m'],
        'Sei die Breite y m: 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'Wenn ' + a + 'x − ' + b + ' = ' + c + ', welchen Wert hat dann „x + ' + askAdd + ' “?',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        'Aufgepasst! Zuerst löst man nach x = ' + x + ', aber gefragt ist x + ' + askAdd + ', also nach x nicht aufhören! Lösung = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'Nach dem Lösen von x in den Term einsetzen' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, 'Löse die Gleichung: ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        'Steht die Unbekannte hinter dem Minuszeichen, darf man ' + c + ' und ' + b + ' nicht addieren! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', also ist k = ' + x + '。',
        { mode: 'fill', trap: 'Unbekannte steht als Subtrahend' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' Es gibt ' + a + ' Aufkleber – gegenüber ' + p[1] + ', davon das ' + m + ' -Fache minus ' + less + ' Stück. ' + p[1] + ' hat wie viele Aufkleber? (Mit Gleichung lösen)',
        b + ' Aufkleber', [Math.round((a - less) / m) + ' Aufkleber', (a * m - less) + ' Aufkleber', (b + 4) + ' Aufkleber'],
        'Angenommen, ' + p[1] + ' hat x Aufkleber: ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (Nicht bei „weniger“ sofort subtrahieren!).',
        { mode: 'word', trap: 'Umkehrvergleich: X weniger als das N-Fache von B, gesucht ist B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' und ' + friends + ' Freunde bestellen gemeinsam dasselbe Mittagsmenü und bezahlen nach Abzug eines Gutscheins über ' + disc + ' Euro insgesamt ' + paid + ' Euro. Wie hoch war der ursprüngliche Preis pro Menü in Euro? (Mit Gleichung lösen)',
        each + ' Euro', [Math.round((paid + disc) / friends) + ' Euro', Math.round((paid - disc) / people) + ' Euro', (each + 5) + ' Euro'],
        'Versteckte Personenanzahl! „ ' + nm + ' und ' + friends + ' Freunde“ bedeutet zusammen ' + people + ' Personen! Sei der Originalpreis pro Menü x Euro: ' + people + 'x − ' + disc + ' = ' + paid + ', daraus folgt x = ' + each + '。',
        { mode: 'word', trap: 'Versteckte Anzahl: Hauptperson und N Freunde sind N+1 Personen' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'Der Flächeninhalt eines Trapezes beträgt ' + area + ' cm², die untere Grundseite ist ' + b + ' cm, die Höhe ist ' + h + ' cm. Wie viele cm beträgt die obere Grundseite? (Mit Gleichung lösen)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        'Sei die obere Grundseite y cm: (y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + ', zuerst mit 2 multiplizieren ergibt (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', daraus folgt y = ' + a + ' cm。',
        { mode: 'word', trap: 'Beim Rückwärtsrechnen der Trapezformel vergessen, mit 2 zu multiplizieren' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' und ' + p[1] + ' haben zusammen ' + tot + ' Murmeln, ' + p[0] + ' hat die Anzahl von ' + p[1] + ', davon das ' + m + ' -mal. ' + p[0] + ' hat wie viele Murmeln?',
        (m * b) + ' Punkte', [b + ' Punkte', Math.round(tot / m) + ' Punkte', (m * b - b) + ' Punkte'],
        'Angenommen, ' + p[1] + ' hat x Murmeln, dann hat ' + p[0] + ' Es gibt ' + m + ' x Murmeln; x + ' + m + 'x = ' + tot + ' teilen ergibt x = ' + b + '. Achtung, gefragt ist [' + p[0] + '], also ' + m + ' × ' + b + ' = ' + (m * b) + ' Murmeln!',
        { mode: 'mc', trap: 'Summen-Vielfachen-Gleichung + gefragt ist der größere Wert (nicht x)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, 'Löse die Gleichung: x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        'Gleichnamig machen und zusammenfassen: 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: 'Bruchgleichung mit ungleichnamigen Nennern gleichnamig machen und zusammenfassen' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, 'Die Summe dreier aufeinanderfolgender gerader Zahlen beträgt ' + tot + '. Wie groß ist die [größte] dieser geraden Zahlen? (Mit Gleichung lösen)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        'Sei die kleinste gerade Zahl x, die anderen beiden (x + 2) und (x + 4): x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '; die größte Zahl ist ' + (mid + 2) + '。',
        { mode: 'word', trap: 'Aufeinanderfolgende gerade Zahlen unterscheiden sich um 2, gefragt ist die größte Zahl' });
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
      return H.mkQ(1, 'Wie abgebildet ist ein quaderförmiger Wasserbehälter mit einer Länge von ' + L + ' cm lang und ' + W + ' cm; die ursprüngliche Wassertiefe beträgt ' + h1 + ' cm. Nachdem ein Stein vollständig untergetaucht wurde, steigt der Wasserstand auf ' + h2 + ' cm. Wie groß ist das Volumen des Steins in cm³?',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        'Volumen des Steins = Grundfläche des Behälters × Anstieg des Wasserstands = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, 'Stein') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, 'Ein quaderförmiger Wasserbehälter hat eine Länge von ' + L + ' cm lang und ' + W + ' cm. Man legt ' + n + ' gleich große Glasmurmeln hinein (alle vollständig untergetaucht), wodurch die Wassertiefe von ' + h1 + ' cm auf ' + h2 + ' cm steigt. Wie groß ist das durchschnittliche Volumen einer Murmel in cm³?',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'Zuerst für ' + n + ' Stück das Gesamtvolumen: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³; dann durch ' + n + ' teilen ergibt pro Murmel ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' Murmeln') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'In einem Messbecher befinden sich zunächst ' + v1 + ' mL Wasser. Nachdem eine Eisenkugel vollständig eingetaucht wurde, steigt die Markierung auf ' + v2 + ' mL. Wie groß ist das Volumen dieser Eisenkugel in cm³?',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³, Volumen der Eisenkugel = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, 'Zerlege ' + L + ' Liter (L) in Kubikzentimeter (cm³) umrechnen:', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 L = 1000 mL = 1000 cm³, also ' + L + ' L = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'Das Fassungsvermögen eines Aquariums beträgt ' + cm3 + ' cm³. Wie vielen Litern (L) entspricht das?', L + ' L',
        [H.fmt(cm3 / 100, 1) + ' L', H.fmt(cm3 / 10, 1) + ' L', cm3 + ' L'],
        cm3 + ' ÷ 1000 = ' + L + ' L.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'Ein quaderförmiger Wasserbehälter hat die Innenmaße Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + Hh + ' cm. Wie viele Liter Wasser passen höchstens hinein?',
        capL + ' L', [(L * W * Hh) + ' L', H.fmt((L * W * Hh) / 100, 1) + ' L', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' L'],
        'Fassungsvermögen = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Ein quaderförmiges Aquarium hat eine Länge von ' + L + ' cm lang und ' + W + ' cm. Darin liegt eine vollständig untergetauchte Koralle, die Wassertiefe beträgt ' + h2 + ' cm. Nach dem Herausnehmen der Koralle sinkt die Wassertiefe auf ' + h1 + ' cm. Wie groß ist das Volumen der Koralle in cm³?',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        'Das Volumen des gesunkenen Wassers entspricht dem Korallenvolumen: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, 'Länge ' + L + ' cm lang und ' + W + ' cm befindet sich Wasser in einem quaderförmigen Behälter. Legt man einen Metallblock mit dem Volumen ' + vol + ' cm³ hinein (vollständig untergetaucht, ohne Überlaufen), um wie viele cm steigt der Wasserstand?',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        'Anstiegshöhe = Volumen des Körpers ÷ Grundfläche = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, 'In ein [randvoll mit Wasser gefülltes] Überlaufgefäß wird eine massive Holzfigur vollständig eingetaucht. Das übergelaufene Wasser füllt genau einen Messbecher mit ' + overflow + ' mL. Wie groß ist das Volumen dieser Holzfigur in cm³?',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        'Bei einem vollen Behälter gilt: Volumen des übergelaufenen Wassers = Volumen des eingetauchten Körpers = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, 'Zerlege ' + Ltr + ' Liter klares Wasser werden in ein leeres quaderförmiges Aquarium mit einer Länge von ' + L + ' cm lang und ' + W + ' cm gegossen. Wie hoch steht das Wasser im Aquarium (in cm)?',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' L = ' + (L * W * h) + ' cm³; Wassertiefe = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, 'Eine würfelförmige Kunststoffbox hat eine innere Kantenlänge von ' + s + ' cm. Wie viele Liter Wasser fasst sie höchstens?',
        capL + ' L', [(s * s * s) + ' L', (s * 3) + ' L', (capL * 10) + ' L'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, 'Welche der folgenden Bedingungen [muss] erfüllt sein, um das Volumen eines unregelmäßigen Steins mithilfe der „Wasserverdrängungsmethode“ genau zu messen?',
        'Der Stein muss vollständig im Wasser untergetaucht sein',
        ['Der Stein muss an der Wasseroberfläche schwimmen', 'Der Behälter muss vorher bis zum Rand vollgefüllt sein', 'Der Behälter muss ein Würfel sein', ],
        'Taucht der Körper nur zur Hälfte ein, entspricht das verdrängte Wasser nur dem eingetauchten Teilvolumen und nicht dem Gesamtvolumen; daher muss er vollständig untergetaucht sein.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, 'Eine [oben offene] dicke Holzkiste besteht aus ' + th + ' cm dicken Holzbrettern. Außen gemessen beträgt die Länge ' + outL + ' cm lang und ' + outW + ' cm und der Höhe ' + outH + ' cm. Wie groß ist ihr Fassungsvermögen in cm³?',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        'Schwierige Prüfungsfalle! „Oben offen“ bedeutet, dass nur der Boden eine Holzplatte hat, oben aber keine: Innenlänge = ' + outL + ' − 2×' + th + ' = 20 cm, Innenbreite = ' + outW + ' − 2×' + th + ' = 15 cm, bei der Innenhöhe wird die Wandstärke nur 1-mal abgezogen = ' + outH + ' − ' + th + ' = 10 cm! Fassungsvermögen = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'Oben offene dicke Holzkiste (bei der Höhe nur 1-mal Wandstärke abziehen)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'Ein quaderförmiger Karton hat die Innenmaße Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + Hh + ' cm. Wie viele Würfelbausteine mit der Kantenlänge ' + s + ' cm passen höchstens hinein?',
        ans + ' Stück', [wrong + ' Stück', (ans + 4) + ' Stück', (ans * 2) + ' Stück'],
        'Wichtige Falle „seitenweise abrunden“! Man darf nicht einfach die Volumina dividieren (das ergäbe fälschlich ' + wrong + ' Stück), sondern muss für jede Seite einzeln prüfen, wie viele passen: Länge 11÷3=3 Stück, Breite 7÷3=2 Stück, Höhe 8÷3=2 Schichten, also höchstens 3 × 2 × 2 = ' + ans + ' Stück.',
        { mode: 'mc', trap: 'Würfelklötze einfüllen: jede Kante einzeln abrunden' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, 'Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + boxH + ' cm befindet sich Wasser mit einer ursprünglichen Tiefe von ' + h1 + ' cm. Nachdem ein großer Stein vollständig untergetaucht wurde, ist der Behälter randvoll und es laufen ' + overflow + ' mL Wasser über. Wie groß ist das Volumen des großen Steins in cm³?',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        'Falle mit zwei Teilvolumina: Volumen des Steins = zuerst verbleibenden Raum füllen + übergelaufenes Wasser = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: 'Körper in nicht vollen Behälter legen führt zum Überlaufen' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, 'Ein quaderförmiger Wasserbehälter hat innen „Länge 0.5 m“ und „Breite 20 cm“. Nachdem ein Modell vollständig eingetaucht wurde, steigt der Wasserstand um „ ' + (dhCm * 10) + ' mm“. Wie groß ist das Volumen des Modells in cm³?',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'Zuerst alles in Zentimeter umrechnen: 0.5 m = 50 cm, ' + (dhCm * 10) + ' mm = ' + dhCm + ' cm; Volumen = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'Gemischte Einheiten: Meter, Zentimeter und Millimeter' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, 'Länge ' + L + ' cm lang und ' + W + ' cm hat eine ursprüngliche Wassertiefe von ' + h1 + ' cm. Nachdem ein Dekorationsstein mit dem Volumen ' + vol + ' cm³ hineingelegt wurde (vollständig untergetaucht, kein Überlaufen), [auf] wie viele cm steigt die Wassertiefe jetzt?',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        'Lesefalle! „Gestiegen um“ ist ' + dh + ' cm, aber gefragt ist „gestiegen auf“, also beträgt die neue Wassertiefe = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: 'Schlüsselwort-Falle: „gestiegen um“ vs. „gestiegen auf“' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, 'Ein Wasserbehälter mit einer Grundfläche von 100 cm² hat eine ursprüngliche Wassertiefe von ' + h0 + ' cm. Nach dem Hineinlegen einer großen Kugel steigt die Wassertiefe auf ' + h1 + ' cm; nach dem Hineinlegen einer kleinen Kugel (beide Kugeln untergetaucht) steigt die Wassertiefe auf ' + h2 + ' cm. Wie groß ist das Volumen der kleinen Kugel in cm³?',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        'Die kleine Kugel lässt den Wasserstand nur von ' + h1 + ' cm auf ' + h2 + ' cm steigen, also Volumen der kleinen Kugel = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (nicht minus ursprüngliche Wassertiefe ' + h0 + ' cm)。',
        { mode: 'fill', trap: 'Nacheinander zwei Gegenstände eintauchen: nur den zweiten Wasserstandsunterschied zählen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, 'In einem randvoll mit Wasser gefüllten Überlaufgefäß laufen beim Hineinlegen von 1 großen und 2 kleinen Eisenkugeln ' + w1 + ' mL Wasser über; legt man 1 große und 5 kleine Eisenkugeln hinein, laufen ' + w2 + ' mL Wasser über. Wie groß ist das Volumen jeder großen Eisenkugel in cm³?',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        'Der Unterschied entspricht 3 kleinen Eisenkugeln: (' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³; große Eisenkugel = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'Verdrängungsmethode: Volumen großer und kleiner Kugeln durch Weglassen bestimmen' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, 'Länge von Wasserbecken A: ' + L1 + ' cm lang und ' + W1 + ' cm, Wassertiefe: ' + h1 + ' cm. Nun wird das gesamte Wasser aus Becken A in das leere Becken B der Länge ' + L2 + ' cm lang und ' + W2 + ' cm gegossen. Wie tief ist das Wasser in Becken B in cm?',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Das Wasservolumen bleibt gleich: ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³; Wassertiefe in Becken B = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: 'Beim Umfüllen bleibt das Wasservolumen gleich' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Wie in der Abbildung gezeigt, beträgt der Durchmesser des Kreises ' + d + ' cm. Berechne den Umfang dieses Kreises. (Nimm π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        'Umfang = π × Durchmesser = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, 'Wie in der Abbildung gezeigt, beträgt der Radius des Kreises ' + r + ' cm. Berechne den Umfang dieses Kreises. (Nimm π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'Berechne zuerst den Durchmesser aus dem Radius: ' + r + ' × 2 = ' + (2 * r) + ' cm; Umfang = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, 'Ein runder Teller hat einen Durchmesser von ' + d + ' cm. Wie groß ist sein Umfang in cm? (Nimm π = 22/7)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        'Der Durchmesser ist ein Vielfaches von 7, daher ist das Kürzen mit π = 22/7 am genauesten: ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Ein rundes Blumenbeet hat einen Radius von ' + r + ' m. Um den Rand des Blumenbeets wird ein Drahtzaun gezogen. Wie viele Meter lang ist der Drahtzaun? (Nimm π = 22/7)',
        c + ' m', [(c / 2) + ' m', (r * 2) + ' m', (c + 22) + ' m'],
        'Umfang = 2 × ' + r + ' × 22/7 = ' + c + ' Meter.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Der Umfang eines Kreises beträgt ' + H.fmt(c) + ' cm. Wie groß ist sein Durchmesser in cm? (Nimm π = 3.14)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        'Durchmesser = Umfang ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Ein ' + c + ' cm langer Draht wird genau zu einem Kreis gebogen. Wie groß ist der Radius dieses Kreises in cm? (Nimm π = 22/7)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        'Durchmesser = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm; Radius = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, 'Der Durchmesser eines Fahrradreifens beträgt ' + d + ' cm. Das Rad rollt ' + turns + ' Umdrehungen vorwärts. Wie viele Meter ist es insgesamt vorangekommen? (Nimm π = ' + piLbl + ')',
        H.fmt(distM) + ' m', [H.fmt(H.rd(distM * 100, 1)) + ' m', H.fmt(H.rd(distM / 2, 2)) + ' m', H.fmt(H.rd(distM * 2, 2)) + ' m'],
        'Strecke für 1 Umdrehung = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' Umdrehungen = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' m (unbedingt in Meter umrechnen!).',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, 'Welche der folgenden Aussagen über die Eigenschaften eines Kreises ist [RICHTIG]?',
        'In demselben Kreis ist der Durchmesser doppelt so groß wie der Radius, und der Kreis hat unendlich viele Symmetrieachsen',
        ['Der genaue Wert der Kreiszahl π ist genau gleich 3.14', 'Die Kreiszahl π eines großen Kreises ist größer als die eines kleinen Kreises', 'Ein Kreis hat nur 4 Symmetrieachsen'],
        'Unabhängig von der Größe des Kreises ist die Kreiszahl π immer eine feste, unendliche nichtperiodische Dezimalzahl (ca. 3.14159…); 3.14 ist nur ein Näherungswert. Ein Kreis hat unendlich viele Symmetrieachsen.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, 'Der Durchmesser des großen Kreises ist ' + d1 + ' cm, der Durchmesser des kleinen Kreises ist ' + d2 + ' cm. Um wie viele cm ist der Umfang des großen Kreises länger als der des kleinen Kreises? (Nimm π = 22/7)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        'Umfangsunterschied = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'Der Minutenzeiger einer Wanduhr ist ' + r + ' cm lang. Wie viele cm legt die Spitze des Minutenzeigers in 1 Stunde zurück? (Nimm π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        'Die Zeigerlänge entspricht dem Radius ' + r + ' cm, in 1 Stunde dreht er sich genau 1 volle Umdrehung: 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'Vergrößert man den Radius eines Kreises auf das ' + k + ' -Fache, auf das Wievielfache vergrößert sich sein Umfang?',
        k + ' -mal', [(k * k) + ' -mal', (k * 2) + ' -mal', 'Bleibt gleich'],
        'Da U = 2πr gilt (Umfang proportional zum Radius), wird bei Vergrößerung des Radius auf das ' + k + ' -Fache auch der Umfang auf das ' + k + ' -Fache vergrößert (der Flächeninhalt vergrößert sich auf das ' + (k * k) + ' -Fache!).', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, 'Aus einem ' + H.fmt(rope) + ' cm langes Hanfseil reicht genau für ' + wraps + ' Umwicklungen um einen runden Baumstamm. Wie groß ist der Durchmesser des Baumstammquerschnitts in cm? (Nimm π = 3.14)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'Berechne zuerst den Umfang für 1 Umwicklung: ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm; Durchmesser = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' Aus einem ' + total + ' cm lange Schnur wird ' + wraps + ' Mal um eine zylindrische Dose gewickelt, danach bleiben noch ' + extra + ' cm übrig. Wie groß ist der Durchmesser der Dosen-Grundfläche in cm? (Nimm π = 22/7)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'Ziehe zuerst die restlichen ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm ab; Durchmesser = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: 'Zuerst den Schnurrest abziehen, dann durch die Anzahl der Wicklungen teilen' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'Aus einem rechteckigen Blatt (Länge ' + L + ' cm lang und ' + W + ' cm großen rechteckigen Bastelpapier wird der [größte] mögliche Kreis ausgeschnitten. Wie groß ist der Umfang dieses Kreises in cm? (Nimm π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        'Der Durchmesser des größten Kreises wird durch die kürzere Seite des Rechtecks begrenzt (Breite ' + W + ' cm, keinesfalls Länge ' + L + ' cm)! Umfang = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: 'Größter Kreis im Rechteck (Durchmesser = Breite)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'Der Radius eines Messrads beträgt ' + r + ' cm. Es rollt entlang einer geraden Laufbahn ' + H.fmt(distM) + ' m weit. Wie viele Umdrehungen hat das Messrad insgesamt gemacht? (Nimm π = 22/7)',
        turns + ' Runden', [(turns * 2) + ' Runden', H.fmt(turns / 100) + ' Runden', (turns + 10) + ' Runden'],
        'Umfang für 1 Umdrehung = 2 × 35 × 22/7 = 220 cm = 2.2 m; Anzahl der Umdrehungen = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' Umdrehungen (Doppelfalle: Radius gegeben + Umrechnung m/cm).',
        { mode: 'word', trap: 'Radius × 2 + gemischte Einheiten m und cm' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, 'Der Minutenzeiger einer großen Uhr ist ' + r + ' cm lang. Er wandert von 14:00 Uhr bis 14: ' + mins + ' Uhr: Wie viele cm hat sich die Spitze des Minutenzeigers bewegt? (Nimm π = 22/7)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        'Es vergehen ' + mins + ' Minuten, das sind ' + H.frac(mins, 60) + ' Umdrehung; Strecke = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: 'Minutenanteil auf dem Zifferblatt in Umdrehungen umrechnen' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, 'Ein Draht, der genau zu einem Quadrat mit Seitenlänge ' + side + ' cm gebogen wurde, wird geradegezogen und neu zu einem Kreis geformt. Wie groß ist der Durchmesser dieses Kreises in cm? (Nimm π = 22/7)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        'Gesamtlänge des Drahtes bleibt gleich = ' + side + ' × 4 = ' + c + ' cm; Kreisdurchmesser = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: 'Quadrat zu Kreis: Der Umfang bleibt gleich' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, 'Wie in der Abbildung gezeigt, ist ein Kreis genau in ein Quadrat mit Seitenlänge ' + s + ' cm einbeschrieben. Berechne den Umfang dieses Kreises. (Nimm π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        'Der Durchmesser des Inkreises entspricht der Quadratseitenlänge ' + s + ' cm (nicht dem Radius!), Umfang = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: 'Quadratseitenlänge = Durchmesser des Inkreises' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, 'Mit einer Schnur werden 2 Getränkedosen mit rundem Querschnitt und jeweils gleichem Durchmesser von ' + d + ' cm einmal straff zusammengebunden (Knotenlänge nicht mitgerechnet). Wie viel cm Schnur werden mindestens benötigt? (Nimm π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        'Die beiden Halbkreise links und rechts ergeben zusammen genau 1 Kreisumfang (' + H.fmt(H.rd(d * pi, 2)) + ' cm), die beiden geraden Strecken oben und unten sind je 1 Durchmesser lang (2 × ' + d + ' = ' + (2 * d) + ' cm), zusammen ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: 'Zwei runde Dosen zusammenbinden = 1 Umfang + 2 Durchmesser' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, 'Ein runder Sportplatz hat eine innere und eine äußere konzentrische Laufbahn im Abstand von ' + gap + ' m (Radius der Innenbahn: 20 m). Wie viele Meter ist die Außenbahn nach einer Runde länger als die Innenbahn? (Nimm π = 3.14)',
        H.fmt(diff) + ' m', [H.fmt(H.rd(3.14 * gap, 2)) + ' m', gap + ' m', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' m'],
        'Der Radius der Außenbahn ist um ' + gap + ' m größer als der der Innenbahn, Umfangsunterschied = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' m (unabhängig vom Innenradius 20 m!).',
        { mode: 'word', trap: 'Umfangsunterschied konzentrischer Kreise = 2π × Breite' });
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
      return H.mkQ(1, 'Der Durchmesser eines Halbkreises beträgt ' + d + ' cm. Berechne die [Bogenlänge] dieses Halbkreises (ohne Durchmesser, nimm π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        'Achtung, gefragt ist nur die „Bogenlänge“: Halbkreis-Bogenlänge = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, 'Wie in der Abbildung gezeigt: Berechne den [Umfang] dieses Halbkreises mit dem Durchmesser ' + d + ' cm. (Nimm π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        'Umfang des Halbkreises = Halbkreis-Bogenlänge + Durchmesser = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Wie in der Abbildung gezeigt, beträgt der Radius des Halbkreises ' + r + ' cm. Berechne den Umfang dieses Halbkreises. (Nimm π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        'Umfang des Halbkreises = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (unbedingt die zwei Radien bzw. den Durchmesser dazurechnen!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Wie in der Abbildung gezeigt: Berechne den Umfang dieses Viertelkreises mit dem Radius ' + r + ' cm. (Nimm π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Umfang des Viertelkreises = 1/4 Kreisumfang + zwei Radien = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, 'Wie in der Abbildung gezeigt, besteht eine Sportplatz-Laufbahn aus einem Rechteck in der Mitte und zwei Halbkreisen links und rechts. Die geraden Bahnen sind ' + straight + ' m lang, die Breite (Durchmesser der Halbkreise) beträgt ' + d + ' m. Wie viele Meter beträgt die Gesamtlänge einer Runde auf der Laufbahn? (Nimm π = 22/7)',
        ans + ' m', [(c + straight) + ' m', (c + 2 * straight + 2 * d) + ' m', (2 * (straight + d)) + ' m'],
        'Der linke und rechte Halbkreis ergeben zusammen 1 ganzen Kreisumfang (' + d + ' × 22/7 = ' + c + ' m), dazu kommen die beiden geraden Bahnen oben und unten (' + straight + ' × 2 = ' + (2 * straight) + ' m), insgesamt ' + ans + ' m (auf keinen Fall die gestrichelten Durchmesser dazuzählen!).',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'm') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Von einer runden Pizza (Radius ' + r + ' cm) wurde 1/4 abgeschnitten. Wie groß ist der Umfang der restlichen 3/4 Pizza in cm? (Nimm π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Umfang = 3/4 Kreisumfang + die zwei Radien der Schnittkanten = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, 'Ein Kreissektor hat einen Mittelpunktswinkel von 60° und einen Radius von ' + r + ' cm. Wie groß ist seine Bogenlänge in cm? (Nimm π = ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 eines Kreises; Bogenlänge = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Ein Kreissektor hat einen Mittelpunktswinkel von 120° und einen Radius von ' + r + ' cm. Wie groß ist sein [Umfang] in cm? (Nimm π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 Kreisumfang = ' + H.fmt(arc) + ' cm, dazu kommen die zwei Radien ' + (2 * r) + ' cm lang, Umfang = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'Ein Torbogen besteht unten aus einem Rechteck mit Breite ' + d + ' cm und der Höhe ' + sideH + ' cm und oben aus einem Halbkreis mit Durchmesser ' + d + ' cm. Berechne den äußeren Umfang des gesamten Torbogens. (Nimm π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        'Der äußere Umfang umfasst: Halbkreis-Bogenlänge (' + H.fmt(arc) + ') + linke und rechte gerade Seite (' + (2 * sideH) + ') + Grundseite (' + d + ')= ' + H.fmt(ans) + ' cm (innere Naht nicht doppelt zählen).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, 'Ein Bauer umzäunt an einer geraden Mauer einen halbkreisförmigen Gemüsegarten mit einem Durchmesser von ' + d + ' m (die Mauerseite braucht keinen Zaun). Wie viele Meter Zaun werden benötigt? (mit π = 22/7)',
        ans + ' m', [(ans + d) + ' m', (ans * 2) + ' m', (ans + d / 2) + ' m'],
        'Der Durchmesser liegt an der Mauer, es muss nur der Halbkreisbogen eingezäunt werden: ' + d + ' × 22/7 ÷ 2 = ' + ans + ' Meter.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, 'Zwei Halbkreisbögen mit demselben Durchmesser von ' + d + ' cm werden Ende an Ende zu einer „S-förmigen“ Kurve zusammengesetzt. Wie lang ist diese Kurve insgesamt in cm? (mit π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Zwei gleiche Halbkreisbögen ergeben zusammen genau 1 ganzen Kreisumfang: ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, 'Eine kreisförmige Papierkarte mit einem Durchmesser von ' + d + ' cm wird entlang des Durchmessers in zwei Halbkreise geschnitten. Um wie viele cm 【vergrößert】 sich die Summe der Umfänge beider Halbkreise im Vergleich zum ursprünglichen Kreisumfang?',
        (d * 2) + ' cm', [d + ' cm', '0 cm (Summe der Umfänge bleibt gleich)', (d / 2) + ' cm'],
        'Durch einen Schnitt entstehen zwei neue Schnittkanten in Länge des Durchmessers, daher wächst die Umfangssumme um 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, 'Eine halbkreisförmige Holzplatte hat einen Radius von ' + r + ' cm. Wie groß ist ihr Umfang in cm? (mit π = 22/7)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        'Häufigste Fehlerfalle in Klasse 6! Zum Halbkreisumfang muss der „Durchmesser (2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm (wer nur 1 Radius addiert oder den Durchmesser vergisst, verliert alle Punkte).',
        { mode: 'mc', trap: 'Beim Halbkreisumfang den Durchmesser (2r) addieren' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'Der Umfang eines Halbkreises beträgt ' + H.fmt(p) + ' cm. Berechne den Radius dieses Halbkreises. (mit π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        'Halbkreisumfang = (π + 2) × r; r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm (nicht direkt durch π teilen!).',
        { mode: 'word', trap: 'Aus dem Halbkreisumfang den Radius berechnen (÷ (π + 2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' Sie läuft auf einer Standard-Laufbahn mit 90 m langen Geraden und Halbkreisen mit 70 m Durchmesser an beiden Enden ' + laps + ' Runden. Wie viele 【km】 ist sie insgesamt gelaufen? (mit π = 22/7)',
        totalKm + ' km', [(400 * laps) + ' km', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' km', H.fmt((400 * laps) / 100, 1) + ' km'],
        '1 Runde = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 m; ' + laps + ' Runden = ' + (400 * laps) + ' Meter = ' + totalKm + ' km (Achtung beim Umrechnen von m in km: ÷ 1000!).',
        { mode: 'word', trap: 'Mehrere Runden auf der Laufbahn + Einheitenfalle m in km' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'Eine Figur wird oben von 1 großen Halbkreisbogen mit Durchmesser ' + D + ' cm und unten von 2 kleinen Halbkreisbögen mit je ' + (D / 2) + ' cm Durchmesser begrenzt (ohne gerade Seiten). Wie groß ist der Umfang dieser Figur in cm? (mit π = 22/7)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        'Großer Halbkreisbogen = ' + (ans / 2) + ' cm; die zwei kleinen Halbkreisbögen ergeben zusammen genau 1 Kreisumfang mit Durchmesser ' + (D / 2) + ' cm = ' + (ans / 2) + ' cm; Gesamtumfang = ' + ans + ' cm!',
        { mode: 'mc', trap: 'Großer Halbkreisbogen + zwei kleine Halbkreisbögen (ohne gerade Durchmesser)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, 'Aus einer runden Pizza mit einem 【Durchmesser】 von ' + d + ' cm wird ein Kreisausschnitt mit dem Mittelpunktswinkel 90° herausgeschnitten. Wie groß ist der Umfang dieses Stücks in cm? (mit π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        'Gegeben ist der Durchmesser ' + d + ' cm (Radius ' + r + ' cm): Bogenlänge = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm, plus zwei Radien (zusammen ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: 'Umfang eines 90°-Kreisausschnitts aus dem Durchmesser' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, 'Welche der folgenden Rechnungen für den 【äußeren Umfang】 einer Standard-Laufbahn aus einem Rechteck und zwei Halbkreisen links und rechts ist richtig? (Gerade L, Halbkreisdurchmesser D)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        'Die beiden inneren Durchmesser liegen innerhalb der Figur und gehören nicht zum äußeren Umfang; daher rechnet man nur „1 ganzen Kreisumfang (πD) + 2 Geraden (2L)“.',
        { mode: 'mc', trap: 'Beim äußeren Umfang innere Nahtlinien nicht mitzählen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, 'Ein Papierfächer hat die Form eines „Viertel-Kreisrings“. Der große Radius beträgt 14 cm, der kleine Radius 7 cm. Berechne den Umfang dieses Fächers. (mit π = 22/7)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        'Äußerer Bogen = 2×14×22/7÷4 = 22 cm; innerer Bogen = 2×7×22/7÷4 = 11 cm; die beiden geraden Seiten sind je (14 − 7) = 7 cm lang, zusammen 22 + 11 + 7×2 = ' + ans + ' cm!',
        { mode: 'word', trap: 'Umfang eines Kreisring-Ausschnitts = Außenbogen + Innenbogen + 2 × Ringbreite' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, 'Über den vier Seiten eines Quadrats mit Seitenlänge ' + s + ' cm werden jeweils als Durchmesser 4 Halbkreise nach außen gezeichnet, sodass ein vierblättriges Kleeblatt entsteht. Berechne den 【äußeren Umfang】 dieser Figur. (mit π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Der äußere Umfang besteht aus 4 Halbkreisbögen (= 2 ganze Kreisumfänge); die 4 Quadratseiten liegen innen und zählen nicht mit! Umfang = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: 'Äußerer Kleeblatt-Umfang = 2 Kreisumfänge (ohne inneres Quadrat)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Wie in der Abbildung gezeigt, beträgt der Radius des Kreises ' + r + ' cm. Berechne den Flächeninhalt dieses Kreises. (mit π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Kreisfläche = π × Radius × Radius = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm² (nicht cm schreiben!).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Wie in der Abbildung gezeigt, beträgt der Durchmesser des Kreises ' + d + ' cm. Berechne den Flächeninhalt dieses Kreises. (mit π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Zuerst den Radius berechnen: ' + d + ' ÷ 2 = ' + r + ' cm; Flächeninhalt = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, 'Ein kreisförmiger Teich hat einen Radius von ' + r + ' m. Wie groß ist seine Wasseroberfläche in m²? (mit π = 22/7)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        'Flächeninhalt = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, 'Wie in der Abbildung gezeigt, beträgt der Radius des Halbkreises ' + r + ' cm. Berechne den Flächeninhalt dieses Halbkreises. (mit π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Flächeninhalt des Halbkreises = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm² (beim Flächeninhalt wird kein Durchmesser addiert!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, 'Berechne wie abgebildet den Flächeninhalt dieses Viertelkreises mit Radius ' + r + ' cm. (mit π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        'Flächeninhalt des Viertelkreises = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, 'Wie abgebildet hat ein konzentrischer Kreisring einen großen Radius von ' + R + ' cm und einen kleinen Radius von ' + r + ' cm. Berechne den Flächeninhalt des gefärbten Kreisrings. (mit π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        'Kreisringfläche = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm² (nicht fälschlich π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, 'Ein Kreis mit Radius ' + r + ' cm wird in viele gleiche kleine Kreisausschnitte geteilt und zu einem angenäherten Rechteck zusammengelegt. Woran nähern sich „Länge“ und „Breite“ dieses Rechtecks jeweils an?',
        'Länge = halber Kreisumfang (πr), Breite = Radius (r)',
        ['Länge = ganzer Kreisumfang (2πr), Breite = Radius (r)', 'Länge = Durchmesser (2r), Breite = Radius (r)', 'Länge = halber Kreisumfang (πr), Breite = Durchmesser (2r)'],
        'Beim Zusammenlegen zum Rechteck bilden oben und unten jeweils die Hälfte des Kreisbogens die Seiten, also Länge = πr und Breite = r; daraus folgt Kreisfläche = πr × r = πr².', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, 'Der Umfang eines kreisförmigen Blumenbeets beträgt ' + H.fmt(c) + ' m. Wie groß ist sein Flächeninhalt in m²? (mit π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Schritte: (1) Radius = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' m; (2) Flächeninhalt = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, 'Wie abgebildet ist die Seitenlänge des Quadrats ' + s + ' cm, darin liegt der größtmögliche Kreis. Berechne den Flächeninhalt der grau schattierten Fläche. (mit π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        'Schattierte Fläche = Quadratfläche − Kreisfläche = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, 'Berechne den Flächeninhalt eines Kreisausschnitts mit Radius ' + r + ' cm und Mittelpunktswinkel ' + deg + ' °. (mit π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Flächeninhalt des Kreisausschnitts = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, 'Wie abgebildet besteht ein Sportplatz in der Mitte aus einem ' + L + ' Meter lang und ' + d + ' m langen Rechteck und zwei Halbkreisen links und rechts. Berechne den Flächeninhalt des gesamten Sportplatzes. (mit π = 22/7)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        'Die beiden Halbkreise bilden 1 Kreis mit Radius 7 m (154 m²) + Rechteck in der Mitte (' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'm') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, 'Ein Schaf ist mit einem ' + rope + ' m langen Seil an einem Pflock mitten auf einer flachen Wiese angebunden. Wie groß ist die Grasfläche, die das Schaf höchstens fressen kann? (mit π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Die Seillänge ' + rope + ' m ist der Radius des Kreises: Flächeninhalt = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'Wenn der Durchmesser eines Kreises auf das ' + k + ' -Fache vergrößert wird, auf das Wievielfache vergrößert sich sein 【Flächeninhalt】?',
        (k * k) + ' -mal', [k + ' -mal', (k * 2) + ' -mal', (k * k * k) + ' -mal'],
        'Der Flächeninhalt ist proportional zum Quadrat des Radius (Durchmessers)! Bei Vergrößerung auf das ' + k + ' -Fache vergrößert sich der Flächeninhalt auf das ' + k + ' × ' + k + ' = ' + (k * k) + ' -Fache (nicht mit dem Umfang verwechseln und ' + k + ' -Fache wählen).',
        { mode: 'mc', trap: 'Flächeninhalt ändert sich mit dem Quadrat des Radius (k²-fach)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, 'Rund um einen kreisförmigen Teich mit Radius ' + r + ' m wird ein ' + road + ' m breiter ringförmiger Weg angelegt. Wie groß ist der Flächeninhalt dieses Weges in m²? (mit π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'Zuerst den Außenradius R berechnen = ' + r + ' + ' + road + ' = ' + R + ' m; Wegfläche = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: 'Außenradius des Kreisrings = Innenradius + Wegbreite' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, 'Beim Berechnen der Kreisfläche mit Radius ' + r + ' cm rechnet ' + H.pick(H.NAMES) + ' fälschlicherweise „3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + ' “. Um wie viele cm² ist das richtige Ergebnis größer als ihres? (mit π = 3.14)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        'Richtige Kreisfläche = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm², das ist mehr als der fälschlich berechnete Umfang um ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'r² (Flächeninhalt) und 2r (Kreisumfang) unterscheiden' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, 'Nachdem ein Kreis gleichmäßig geteilt und zu einem angenäherten Rechteck zusammengelegt wurde, ist der Umfang dieses Rechtecks 【um ' + (2 * r) + ' cm größer】 als der ursprüngliche Kreisumfang. Wie groß war der Flächeninhalt des Kreises in cm²? (mit π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Die beiden zusätzlichen Breiten des Rechtecks sind genau „2 Radien“! Also r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm, Kreisfläche = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: 'Zusätzlicher Umfang beim Rechteck = 2r, daraus Fläche berechnen' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, 'In einen Kreis mit Durchmesser ' + d + ' cm wird ein 【größtes】 Quadrat gezeichnet (Diagonale = Durchmesser). Wie groß ist der Flächeninhalt des Rests im Kreis außerhalb des Quadrats in cm²? (mit π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        'Kreisfläche = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²; das einbeschriebene Quadrat lässt sich in zwei Dreiecke mit Grundseite ' + d + ' und Höhe ' + r + ' zerlegen, Flächeninhalt = ' + d + ' × ' + r + ' = ' + sqArea + ' cm²; Rest = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Größtes Quadrat im Kreis: Fläche = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, 'Aus drei genau gleich langen Drähten werden ein Kreis, ein Quadrat und ein Rechteck geformt. Welche Figur hat den 【größten】 Flächeninhalt?',
        'Kreis', ['Quadrat', 'Rechteck', 'Alle drei Figuren haben denselben Flächeninhalt'],
        'Isoperimetrischer Satz: Bei gleichem Umfang hat das regelmäßige Vieleck mit mehr Seiten die größere Fläche; der Kreis hat den größten Flächeninhalt (Kreis > Quadrat > Rechteck).',
        { mode: 'mc', trap: 'Flächenvergleich bei gleichem Umfang (Kreis am größten)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, 'In einem Quadrat mit Seitenlänge ' + r + ' cm werden von zwei gegenüberliegenden Ecken als Mittelpunkte jeweils mit Radius ' + r + ' cm zwei Viertelkreise gezeichnet, deren Überlappung ein schattiertes „Blatt“ bildet. Berechne den Flächeninhalt dieses Blatts. (mit π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        'Klassische Überlappungsaufgabe! Überlappungsblatt = 2 Viertelkreisflächen − Quadratfläche = Halbkreisfläche − Quadratfläche = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Überlappungsblatt-Fläche (Halbkreis − Quadrat)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, 'Der Flächeninhalt eines Quadrats beträgt ' + sq + ' cm². Zeichnet man einen Kreis mit der Seitenlänge dieses Quadrats als Radius, wie groß ist der Flächeninhalt dieses Kreises in cm²? (mit π = 3.14)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'Eleganter Substitutionstrick: Quadratfläche = Seite × Seite = r² = ' + sq + ' cm²! Man muss r nicht berechnen, sondern setzt direkt ein: Kreisfläche = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'Kreisfläche durch direktes Einsetzen von r²' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'Ein Bus fährt auf der Autobahn ' + d + ' km und braucht dafür ' + t + ' Stunden. Wie hoch ist die Durchschnittsgeschwindigkeit des Busses in km/h?',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        'Geschwindigkeit = Weg ÷ Zeit = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' Mit einer Geschwindigkeit von ' + v + ' m/s wird auf dem Sportplatz ' + t + ' Sekunden lang gelaufen. Wie viele Meter werden insgesamt gelaufen?',
        d + ' m', [(d + v) + ' m', H.fmt(H.rd(t / v, 1)) + ' m', (v + t) + ' m'],
        'Weg = Geschwindigkeit × Zeit = ' + v + ' × ' + t + ' = ' + d + ' Meter.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'Eine Fähre fährt mit ' + v + ' km/h eine Strecke von ' + H.fmt(d) + ' km. Wie viele Stunden dauert die Fahrt?',
        H.fmt(t) + ' Stunden', [H.fmt(t + 1) + ' Stunden', H.fmt(d * v) + ' Stunden', H.fmt(H.rd(t / 2, 2)) + ' Stunden'],
        'Zeit = Strecke ÷ Geschwindigkeit = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' Stunden.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, 'Die Abbildung zeigt, wie ' + H.pick(H.NAMES) + ' Fahrrad fährt (Weg-Zeit-Diagramm). Wie viele Minuten hat er unterwegs 【Pause gemacht (stillgestanden)】?',
        restMin + ' Minuten', [Math.round(t1 * 60) + ' Minuten', Math.round(t3 * 60) + ' Minuten', '0 Minuten'],
        'Im Weg-Zeit-Diagramm zeigt ein waagerechter Abschnitt keine Veränderung der Strecke (Pause): von ' + t1 + ' Std. bis ' + t2 + ' Std., insgesamt ' + H.fmt(t2 - t1) + ' Std. = ' + restMin + ' Minuten.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, 'Stunden', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, 'Berechne anhand des Weg-Zeit-Diagramms unten die Durchschnittsgeschwindigkeit in den ersten ' + t1 + ' Stunden in km/h.',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        'In den ersten ' + t1 + ' Stunden wurden ' + d1 + ' km zurückgelegt, Geschwindigkeit = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, 'Stunden', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, 'Rechne die Geschwindigkeit ' + ms + ' m/s in km/h um:', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 Stunde = 3600 Sekunden, 1 Kilometer = 1000 Meter: ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, 'Ein Zug fährt mit einer Geschwindigkeit von ' + kmh + ' km/h. Wie viele Meter legt er pro Sekunde zurück (m/s)?',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, 'Ein Auto fährt ' + v + ' km/h schnell für ' + mins + ' Minuten. Wie viele Kilometer legt es insgesamt zurück?',
        d + ' km', [(v * mins) + ' km', (d * 2) + ' km', (v / mins) + ' km'],
        'Zuerst ' + mins + ' Minuten in Stunden umrechnen: ' + mins + '/60 = ' + H.frac(mins, 60) + ' Stunden; Strecke = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' km.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'Auto A und Auto B starten gleichzeitig aus zwei Städten, die ' + d + ' km voneinander entfernt sind, und fahren aufeinander zu. Auto A fährt mit ' + v1 + ' km/h, Auto B mit ' + v2 + ' km/h. Nach wie vielen Stunden begegnen sich beide Autos?',
        t + ' Stunden', [(t + 1) + ' Stunden', H.fmt(H.rd(d / v1, 1)) + ' Stunden', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' Stunden'],
        'Zeit bis zur Begegnung = Gesamtstrecke ÷ Summe der Geschwindigkeiten = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' Stunden.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'Ein Lkw und ein Pkw fahren gleichzeitig vom selben Bahnhof in die gleiche Richtung ab. Der Pkw fährt ' + v1 + ' km/h, der Lkw mit ' + v2 + ' km/h，' + t + ' Stunden. Wie weit sind die beiden Fahrzeuge dann voneinander entfernt (in km)?',
        gap + ' km', [((v1 + v2) * t) + ' km', (v1 - v2) + ' km', (gap + 10) + ' km'],
        'Abstand in gleicher Richtung = (Geschwindigkeitsunterschied) × Zeit = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' km.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, 'Vier Kinder nehmen am 100-m-Sprintfinale teil. Ihre Zeiten sind unten angegeben. Welches Kind war 【am schnellsten】?',
        'Lukas: 14.8 Sekunden',
        ['Leon: 15.4 Sekunden', 'Paul: 16.1 Sekunden', 'Tim: 15.05 Sekunden'],
        'Bei gleicher Strecke gilt: Je kürzer die Zeit, desto höher die Geschwindigkeit! 14.8 Sekunden ist die kürzeste Zeit, also ist Lukas am schnellsten.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, 'Ein Reisebus fährt um 9:15 Uhr von der Schule ab und kommt um 10:45 Uhr am Ziel an. Die Gesamtstrecke beträgt ' + d + ' km. Wie hoch ist die Durchschnittsgeschwindigkeit in km/h?',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        'Fahrzeit = 10:45 − 9:15 = 1 Stunde 30 Minuten = 1.5 Stunden (nicht 1.3 Stunden!); Geschwindigkeit = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, 'Ein Auto fährt von Ort A nach Ort B, der ' + pack.d + ' km entfernt ist. Die Geschwindigkeit auf dem Hinweg beträgt ' + pack.v1 + ' km/h, auf dem Rückweg auf derselben Strecke fährt es mit ' + pack.v2 + ' km/h zurück nach Ort A. Wie hoch ist die Durchschnittsgeschwindigkeit für Hin- und Rückweg zusammen in km/h?',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        'Klassische Prüfungsfalle! Durchschnittsgeschwindigkeit = Gesamtstrecke ÷ Gesamtzeit, auf keinen Fall einfach (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '! Gesamtstrecke = ' + (pack.d * 2) + ' km, Gesamtzeit = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' Stunden, Durchschnittsgeschwindigkeit = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: 'Durchschnittsgeschwindigkeit (Hin- und Rückweg) = Gesamtstrecke ÷ Gesamtzeit' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' Man geht von zu Hause eine Strecke von ' + d + ' m zu: ' + H.pick(H.PLACES) + ', holt ein Buch und geht sofort denselben Weg zurück nach Hause. 【Hin- und Rückweg】 dauern zusammen ' + tMin + ' Minuten. Wie viele Meter geht man durchschnittlich pro Minute?',
        ans + ' m/Minute', [(ans / 2) + ' m/Minute', (d * 2) + ' m/Minute', (ans + 20) + ' m/Minute'],
        'Versteckte Angabe „Hin und zurück“ = 2 Strecken! Gesamtstrecke = ' + d + ' × 2 = ' + (d * 2) + ' m; Geschwindigkeit = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' m/Minute.',
        { mode: 'fill', trap: 'Versteckte Angabe: Hin- und Rückweg = Strecke × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, 'Berechne anhand des Weg-Zeit-Diagramms unten (mit 1 Stunde Pause unterwegs) die Durchschnittsgeschwindigkeit für 【die gesamte Fahrt (vom Start bis zur Ankunft)】 in km/h.',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        'Bei der Gesamtdurchschnittsgeschwindigkeit muss der Nenner die Pausenzeit enthalten! Gesamtstrecke 24 km ÷ Gesamtzeit 3 Stunden = 8 km/h (zieht man die Pause ab, erhält man fälschlicherweise 12 km/h).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, 'Stunden', 'km'), trap: 'Pausenzeit in der Gesamtdurchschnittsgeschwindigkeit einberechnen' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, 'Ein Pkw fährt mit einer Geschwindigkeit von ' + v + ' km/h genau 1 Stunde 15 Minuten lang. Wie viele Kilometer legt er insgesamt zurück?',
        H.fmt(d) + ' km', [H.fmt(H.rd(v * 1.15, 1)) + ' km', (v + 15) + ' km', H.fmt(v * 1.5) + ' km'],
        '60er-System-Falle bei der Zeit! 1 Stunde 15 Minuten = 1 15/60 = 1.25 Stunden (keinesfalls 1.15 Stunden!); Strecke = ' + v + ' × 1.25 = ' + H.fmt(d) + ' km.',
        { mode: 'fill', trap: '1 Std. 15 Min. = 1.25 Std. (nicht 1.15)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'Ein Gepard läuft mit 25 m/s, ein Schnellboot fährt mit 72 km/h. Wer ist schneller und um wie viele km/h?',
        'Der Gepard ist schneller, um 18 km/h',
        ['Das Schnellboot ist schneller, um 47 km/h', 'Beide sind gleich schnell', 'Der Gepard ist schneller, um 10 km/h'],
        'Zuerst in km/h umrechnen: Gepard = 25 × 3.6 = 90 km/h, Schnellboot = 72 km/h. Also ist der Gepard um 90 − 72 = 18 km/h schneller.',
        { mode: 'mc', trap: 'Vergleich gemischter Einheiten (km/h und m/s)' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'Ein Lkw fährt mit 40 km/h voraus. Nach ' + H.fmt(leadH) + ' Stunden folgt ein Pkw mit 60 km/h vom selben Ort auf derselben Strecke. Nach wie vielen Stunden holt der Pkw den Lkw ein?',
        H.fmt(catchT) + ' Stunden', [H.fmt(H.rd(gap / vFast, 1)) + ' Stunden', H.fmt(catchT + leadH) + ' Stunden', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' Stunden'],
        'Vorsprung des Lkws: 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km; jede Stunde verringert sich der Abstand um (60 − 40) = 20 km; Aufholzeit = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' Stunden.',
        { mode: 'word', trap: 'Aufholaufgabe = Vorsprung ÷ Geschwindigkeitsunterschied' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, 'Ein ' + train + ' m langer Zug fährt mit ' + v + ' m/s vollständig über eine ' + bridge + ' m lange Brücke (von der Zugspitze auf der Brücke bis zum Zugende von der Brücke). Wie viele Sekunden dauert das?',
        t + ' s', [(bridge / v) + ' s', ((bridge - train) / v) + ' s', (t + 5) + ' s'],
        'Klassische Zug-Brücken-Aufgabe: Für die vollständige Überfahrt gilt „Brückenlänge + Zuglänge“ = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' m; Zeit = ÷ ' + v + ' = ' + t + ' s.',
        { mode: 'word', trap: 'Strecke Zug über Brücke = Brückenlänge + Zuglänge' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'Stadt A und Stadt B sind 300 km voneinander entfernt. Zwei Autos fahren gleichzeitig von beiden Städten aufeinander zu und begegnen sich nach 2.5 Stunden. Die Durchschnittsgeschwindigkeit von Auto A beträgt ' + v1 + ' km/h. Wie hoch ist die Durchschnittsgeschwindigkeit von Auto B in km/h?',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        'Summe beider Geschwindigkeiten = 300 ÷ 2.5 = 120 km/h; Geschwindigkeit von Auto B = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: 'Begegnungsaufgabe: Einzelgeschwindigkeit rückwärts berechnen' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, 'Welcher der folgenden Winkel ist ein „überstumpfer Winkel“?',
        ref + '°', ['90°', '135°', '180°'],
        'Ein überstumpfer Winkel ist größer als 180° und kleiner als 360°; 180° ist ein gestreckter Winkel, 135° ein stumpfer Winkel, 90° ein rechter Winkel.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, 'Wie abgebildet beträgt der kleinere Winkel zwischen den beiden Strahlen ' + deg + ' °. Berechne das Maß des äußeren überstumpfen Winkels a:',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        'Vollwinkel = 360°, überstumpfer Winkel a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, 'Wie abgebildet sind zwei benachbarte Winkel auf einer Geraden ' + deg + ' ° und a. Berechne das Maß des Winkels a:',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        'Nebenwinkel auf einer Geraden ergeben zusammen einen gestreckten Winkel von 180°: a = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, 'Wie abgebildet treffen sich drei Strahlen in einem Punkt. Zwei der Winkel betragen ' + d1 + ' ° und ' + d2 + ' °. Berechne das Maß des Winkels a:',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        'Alle Winkel um einen Punkt ergeben zusammen 360° (Vollwinkel): a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, 'Ein rechter Winkel wird durch einen Strahl in zwei Winkel geteilt. Einer davon beträgt ' + d + ' °. Wie groß ist der andere Winkel?',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        'Rechter Winkel = 90°, der andere Winkel = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, 'nachmittags ' + hr + ' Uhr genau: Wie groß ist der 【kleinere Winkel】 zwischen Stunden- und Minutenzeiger auf dem Zifferblatt?',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        'Jeder große Abschnitt auf dem Zifferblatt = 360° ÷ 12 = 30°, um ' + hr + ' Uhr beträgt der Winkel ' + Math.min(hr, 12 - hr) + ' Kästchen = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, 'Ordne die folgenden Winkel der Größe nach vom kleinsten zum größten (nur bei vollständig richtiger Reihenfolge gibt es Punkte): gestreckter Winkel, überstumpfer Winkel, stumpfer Winkel, rechter Winkel',
        'rechter Winkel < stumpfer Winkel < gestreckter Winkel < überstumpfer Winkel',
        ['rechter Winkel < gestreckter Winkel < stumpfer Winkel < überstumpfer Winkel', 'stumpfer Winkel < rechter Winkel < gestreckter Winkel < überstumpfer Winkel', 'rechter Winkel < stumpfer Winkel < überstumpfer Winkel < gestreckter Winkel'],
        'rechter Winkel = 90° < stumpfer Winkel (90°–180°) < gestreckter Winkel = 180° < überstumpfer Winkel (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'Zwei Innenwinkel eines Dreiecks betragen ' + a + ' ° und ' + b + ' °. Wie groß ist der dritte Innenwinkel?',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        'Innenwinkelsumme im Dreieck = 180°: 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'Der Winkel an der Spitze eines gleichschenkligen Dreiecks beträgt ' + top + ' °. Wie groß ist jeder Basiswinkel?',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        'Beide Basiswinkel sind gleich groß: (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'Drei Innenwinkel eines Vierecks betragen ' + a + '°, ' + b + ' ° und ' + c + ' °. Wie groß ist der vierte Innenwinkel?',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        'Innenwinkelsumme im Viereck = 360°: 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? 'gestreckter Winkel (180°)' : (k === 3 ? '270° (überstumpfer Winkel)' : 'Vollwinkel (360°)');
      return H.mkQ(1, k + ' rechte Winkel ergeben zusammen wie viel Grad?', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        'Jeder rechte Winkel hat 90°, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: 'Norden', deg: 135, dir: 'im Uhrzeigersinn', ans: 'Südosten', w: ['Nordosten', 'Südwesten', 'Osten'] },
        { from: 'Osten', deg: 225, dir: 'im Uhrzeigersinn', ans: 'Nordwesten', w: ['Südwesten', 'Nordosten', 'Westen'] },
        { from: 'Süden', deg: 135, dir: 'gegen den Uhrzeigersinn', ans: 'Nordosten', w: ['Nordwesten', 'Südosten', 'Osten'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' Ursprünglich blickt man nach ' + pack.from + '，' + pack.dir + ' Dreht man sich um ' + pack.deg + '°(' + (pack.deg / 45) + ' Achtel eines Vollwinkels), in welche Richtung blickt man jetzt?',
        pack.ans, pack.w, 'Jede Drehung um 45° entspricht 1 Schritt (von 8 Himmelsrichtungen); dreht man sich um ' + pack.deg + ' °, geht man ' + (pack.deg / 45) + ' Schritte nach ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' Beim Messen eines deutlich über 90° großen 【stumpfen Winkels】 mit dem Geodreieck wurde versehentlich die falsche Skala abgelesen und „ ' + wrong + ' °“ aufgeschrieben. Wie groß ist dieser Winkel wirklich?',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        'Die beiden Skalen des Geodreiecks ergänzen sich zu 180°! Da der Winkel stumpf ist, beträgt das richtige Maß = 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: 'Verwechslung der beiden Geodreieck-Skalen (180°-Ergänzung)' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, 'Ein Schenkel des Winkels liegt an der inneren Skala bei ' + s + ' °, der andere Schenkel zeigt auf der inneren Skala auf ' + e + ' °. Wie groß ist dieser Winkel?',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        'Wenn nicht bei 0° angelegt wurde, darf man nicht einfach ' + e + ' ° ablesen! Das Winkelmaß = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: 'Geodreieck nicht bei 0° angelegt: Differenz bilden' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, 'vormittags ' + hr + ' Uhr genau: Wie groß ist der 【überstumpfe Winkel】 zwischen Stunden- und Minutenzeiger?',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        'Aufgabe genau lesen: 【überstumpfer Winkel】 (>180°)! Kleinerer Winkel = ' + hr + ' × 30° = ' + small + ' °, überstumpfer Winkel = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: '„Überstumpfen Winkel“ statt kleinerem Winkel auf der Uhr bestimmen' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'Beim Messen eines überstumpfen Winkels mit einem normalen Halbkreis-Geodreieck misst man zuerst den kleineren Innenwinkel mit ' + small + ' °. Wie viel Grad hat dann der überstumpfe Winkel?',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        'Richtige Methode für den überstumpfen Winkel: 360° − kleinerer Winkel = 360° − ' + small + '° = ' + (360 - small) + ' ° (auf keinen Fall fälschlich 180° addieren!).',
        { mode: 'fill', trap: 'Überstumpfer Winkel = 360° − kleinerer Winkel (nicht 180° + kleinerer Winkel)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3:30 Uhr', ans: '75°', w: ['90°', '60°', '105°'], note: 'Um 3:30 Uhr zeigt der Minutenzeiger auf 6 (180°) und der Stundenzeiger genau zwischen 3 und 4 (105°). Winkel = 180° − 105° = 75° (auf keinen Fall 90°!)' },
        { t: '2:30 Uhr', ans: '105°', w: ['120°', '90°', '115°'], note: 'Um 2:30 Uhr zeigt der Minutenzeiger auf 6 (180°) und der Stundenzeiger genau zwischen 2 und 3 (75°). Winkel = 180° − 75° = 105°' },
        { t: '1:30 Uhr', ans: '135°', w: ['150°', '120°', '145°'], note: 'Um 1:30 Uhr zeigt der Minutenzeiger auf 6 (180°) und der Stundenzeiger genau zwischen 1 und 2 (45°). Winkel = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, 'Wenn die Uhr „ ' + pack.t + ' “ zeigt, wie viel Grad beträgt der kleinere Winkel zwischen Stunden- und Minutenzeiger?',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: 'Zur halben Stunde hat sich der Stundenzeiger um 15° weiterbewegt' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, 'Auf einer Geraden liegen drei benachbarte Winkel mit a, 2a und ' + extra + ' °. Berechne das Maß des Winkels „2a“:',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180° ergibt a = ' + a + ' °; Achtung, gefragt ist nach 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: 'Gleichung am gestreckten Winkel + 2a statt a gefragt' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, 'Zwei Geraden schneiden sich in einem Punkt und bilden vier Winkel. Einer der spitzen Winkel beträgt ' + a + ' °. Wie viel Grad haben jeweils der benachbarte stumpfe Winkel und der Scheitelwinkel?',
        'Benachbarter stumpfer Winkel ' + (180 - a) + ' °, Scheitelwinkel ' + a + '°',
        ['Benachbarter stumpfer Winkel ' + a + ' °, Scheitelwinkel ' + (180 - a) + '°', 'Benachbarter stumpfer Winkel ' + (90 + a) + ' °, Scheitelwinkel ' + a + '°', 'Beide sind ' + (180 - a) + '°'],
        'Zwei Geraden schneiden sich: Scheitelwinkel sind gleich groß (' + a + ' °), benachbarte Winkel auf einer Geraden ergänzen sich zu 180° (180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: 'Scheitelwinkel und Nebenwinkel kombiniert' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, 'Ein rechteckiger Papierstreifen wird entlang einer Faltlinie nach oben gefaltet. Die Faltlinie bildet mit der unteren Kante einen Winkel von ' + fold + ' °. Da beide Lagen an der Faltstelle gleich große Winkel bilden, wie viel Grad beträgt der verbleibende unbedeckte Teil des gestreckten Winkels?',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        'Durch das Falten entstehen an der unteren Kante zwei gleiche Winkel von ' + fold + ' °. Der verbleibende Winkel = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: 'Versteckte gleiche Winkel beim Papierfalten (2-fachen Winkel abziehen)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, 'Welche Aussage beschreibt den Begriff „Parkettierung“ (Tessellation) am genauesten?',
        'Eine Fläche wird mit Figuren lückenlos und ohne Überlappung ausgelegt',
        ['Zwischen den Figuren dürfen kleine Lücken sein, solange sie ordentlich liegen', 'Alle Figuren müssen Quadrate sein', 'Die Figuren dürfen einander überlappen'],
        'Die zwei Grundbedingungen der Parkettierung: lückenlos (keine freien Stellen) und ohne Überlappung.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['Regelmäßiges Fünfeck', 'Regelmäßiges Siebeneck', 'Regelmäßiges Achteck', 'Regelmäßiges Zehneck']);
      return H.mkQ(1, 'Welches der folgenden regelmäßigen Vielecke kann eine Ebene NICHT alleine parkettieren?',
        bad, ['Gleichseitiges Dreieck', 'Quadrat', 'Regelmäßiges Sechseck'],
        'Nur regelmäßige Vielecke, deren Innenwinkel 360° ohne Rest teilen (gleichseitiges Dreieck 60°, Quadrat 90°, regelmäßiges Sechseck 120°), können alleine parkettieren!', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, 'Wie viel Grad muss die Summe aller Innenwinkel betragen, die beim Parkettieren mit gleichen Vielecken an einer gemeinsamen Ecke zusammentreffen?',
        '360°', ['180°', '270°', '90°'],
        'Damit an einer gemeinsamen Ecke ein voller Kreis lückenlos und ohne Überlappung entsteht, muss die Winkelsumme genau 360° betragen.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, 'Jeder Innenwinkel eines gleichseitigen Dreiecks beträgt 60°. Wie viele gleichseitige Dreiecke treffen beim Parkettieren an jeder gemeinsamen Ecke zusammen?',
        '6 Zahlen', ['3', '4 Zahlen', '5 Zahlen'],
        '360° ÷ 60° = 6 Stück.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'Eine Bienenwabe besteht aus einer Parkettierung regelmäßiger Sechsecke mit je 120° Innenwinkel. Wie viele regelmäßige Sechsecke treffen an jeder Ecke zusammen?',
        '3', ['4 Zahlen', '6 Zahlen', '5 Zahlen'],
        '360° ÷ 120° = 3 Stück (3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, 'Welche Aussage über das Parkettieren mit Dreiecken ist richtig?',
        'Jedes beliebige Dreieck (auch ein ungleichseitiges Dreieck) kann alleine parkettieren',
        ['Nur gleichseitige Dreiecke können alleine parkettieren', 'Nur rechtwinklige und gleichseitige Dreiecke können parkettieren', 'Stumpfwinklige Dreiecke können nicht alleine parkettieren'],
        'Zwei gleiche beliebige Dreiecke ergeben umgedreht aneinandergelegt ein Parallelogramm, und Parallelogramme können immer parkettieren. Daher kann „jedes Dreieck“ parkettieren (Winkelsumme 180° × 2 = 360°)!', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, 'Welche der vier Figuren kann eine Ebene NICHT alleine parkettieren?',
        'Kreis', ['Unregelmäßiges konvexes Viereck', 'Trapez', 'Parallelogramm'],
        'Jedes Viereck (Winkelsumme 360°) lässt sich mit seinen vier Winkeln an einem Punkt parkettieren; Kreise haben gekrümmte Ränder und lassen beim Berühren Lücken, sodass sie nicht parkettieren können.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, 'Jeder Innenwinkel eines regelmäßigen Fünfecks misst 108°. Wenn 3 regelmäßige Fünfecke an einer Ecke aneinandergelegt werden, wie viel Grad misst die verbleibende Lücke?',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°, bis zum Vollwinkel 360° fehlen 360° − 324° = 36° (ein 4. würde 360° überschreiten und überlappen). Daher kann es nicht alleine parkettieren!', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, 'Für eine kombinierte Parkettierung werden an einer Ecke 2 Quadrate (je 90°) und mehrere gleichseitige Dreiecke (je 60°) zusammengefügt. Wie viele gleichseitige Dreiecke braucht man an dieser Ecke?',
        '3', ['2 Münzen', '4 Zahlen', '1 Münze'],
        '2 × 90° = 180°, Rest: 360° − 180° = 180°, 180° ÷ 60° = 3 gleichseitige Dreiecke.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, 'Jeder Innenwinkel eines regelmäßigen Achtecks beträgt 135°. Bei einer kombinierten Parkettierung von Bodenfliesen treffen an jeder Ecke 2 regelmäßige Achtecke und 1 weiteres regelmäßiges Vieleck zusammen. Welche Form hat dieses Vieleck?',
        'Quadrat (Innenwinkel 90°)', ['Gleichseitiges Dreieck (Innenwinkel 60°)', 'Regelmäßiges Fünfeck (Innenwinkel 108°)', 'Regelmäßiges Sechseck (Innenwinkel 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°, 90° entspricht einem Quadrat!', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, 'An einer Ecke einer kombinierten Parkettierung liegen bereits 2 regelmäßige Sechsecke (je 120° Innenwinkel). Wie viele gleichseitige Dreiecke (je 60° Innenwinkel) fehlen noch bis 360°?',
        '2 Münzen', ['1 Münze', '3', '4 Zahlen'],
        '360° − 2 × 120° = 120°, 120° ÷ 60° = 2 gleichseitige Dreiecke.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, 'Von der linken Seite eines Quadrats wird ein geschwungenes Stück ausgeschnitten und durch Verschieben an die rechte Seite geklebt. Kann diese neue Figur die Ebene alleine parkettieren?',
        'Ja, weil der linke und rechte geschwungene Rand genau lückenlos ineinanderpassen',
        ['Nein, weil es kein regelmäßiges Vieleck mehr ist', 'Nein, weil Kurven niemals parkettieren können', 'Nur in Kombination mit Dreiecken'],
        'Bei dieser Verschiebungsmethode bleiben Flächeninhalt und Passform vollständig erhalten; linke und rechte Form greifen perfekt ineinander und können alleine parkettieren (Prinzip der Escher-Parkettierung).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, 'Die Lehrkraft verteilt vier Fliesenarten: A (Raute), B (rechtwinkliges Trapez), C (ungleichseitiges Dreieck), D (regelmäßiges Fünfeck). Wie viele dieser Arten können die Ebene alleine parkettieren?',
        '3 Arten (A, B, C)', ['1 Art (nur A)', '2 Arten (A, B)', '4 Arten (alle)'],
        'Jedes Dreieck und jedes Viereck (auch Rauten und Trapeze) kann alleine parkettieren! Nur das regelmäßige Fünfeck (108° teilt 360° nicht ohne Rest) geht nicht, also 3 Arten.',
        { mode: 'mc', trap: 'Jedes Dreieck und jedes Viereck kann parkettieren' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, 'Jeder Innenwinkel eines regelmäßigen Zwölfecks misst 150°. Wenn 2 regelmäßige Zwölfecke an einer Ecke anliegen und 1 weiteres regelmäßiges Vieleck die Parkettierung genau schließt, welches Vieleck ist das?',
        'Gleichseitiges Dreieck (60°)', ['Quadrat (90°)', 'Regelmäßiges Sechseck (120°)', 'Keine Parkettierung möglich'],
        '360° − 2 × 150° = 60°, es passt genau 1 gleichseitiges Dreieck!',
        { mode: 'mc', trap: '150° × 2 + 60° = 360° kombinierte Parkettierung' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, 'Welche der folgenden Aussagen zur Parkettierung ist FALSCH?',
        'Nur regelmäßige Vielecke mit lauter gleich langen Seiten können alleine parkettieren',
        ['Regelmäßige Sechsecke und gleichseitige Dreiecke können gemeinsam parkettieren', 'Die rechtwinkligen Dreiecke, die man durch Zerschneiden eines Rechtecks entlang der Diagonale erhält, können parkettieren', 'Kreise können eine Ebene nicht lückenlos parkettieren'],
        'Genau lesen: Gesucht ist die FALSCHE Aussage! Rechtecke, Parallelogramme, beliebige Trapeze und beliebige Dreiecke sind keine regelmäßigen Vielecke, können aber alle alleine parkettieren!',
        { mode: 'mc', trap: 'Aufgabentyp: falsche Aussage erkennen' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, 'Ein Flur ist ' + (L / 100) + ' Meter lang und ' + (W / 100) + ' m lang. Der gesamte Boden wird mit quadratischen Fliesen der Seitenlänge ' + s + ' cm lückenlos ausgelegt. Wie viele Fliesen werden insgesamt benötigt?',
        cnt + ' Stück', [((L * W) / s) + ' Stück', (cnt / 10) + ' Stück', (cnt * 10) + ' Stück'],
        'Zuerst Meter in Zentimeter umrechnen: Länge ' + L + ' cm ÷ 30 = ' + (L / s) + ' Fliesen, Breite ' + W + ' cm ÷ 30 = ' + (W / s) + ' Fliesen, insgesamt ' + cnt + ' Fliesen (Achtung: Einheiten m und cm nicht vermischen!).',
        { mode: 'word', trap: 'Bodenfliesen parkettieren + Umrechnung m und cm' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'Bei einem bunten Fliesenmuster treffen an jeder Ecke 1 regelmäßiges Sechseck (120°), 2 Quadrate (je 90°) und 1 unbekanntes regelmäßiges Vieleck lückenlos zusammen. Wie viel Grad misst jeder Innenwinkel dieses unbekannten regelmäßigen Vielecks?',
        '60° (gleichseitiges Dreieck)', ['90° (Quadrat)', '120° (regelmäßiges Sechseck)', '45°'],
        '360° − 120° − 90° × 2 = 60°, also ein gleichseitiges Dreieck!',
        { mode: 'fill', trap: 'Fehlenden Innenwinkel bei Dreier-Parkettierung berechnen' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, 'Die Innenwinkel eines Parallelogramms betragen ' + a + ' ° und ' + b + ' °. Beim Parkettieren treffen an jeder Ecke genau 2 Winkel von ' + a + ' ° und wie viele Winkel von ' + b + ' ° zusammen?',
        '2 Münzen', ['1 Münze', '3', '4 Zahlen'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360°, daher braucht man 2 Winkel von ' + b + ' °.',
        { mode: 'fill', trap: 'Nachbarwinkel im Parallelogramm ergänzen sich zu 180° (zusammen 360°)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, 'Welche Gruppe regelmäßiger Vielecke lässt sich an einer einzelnen Ecke NICHT genau zu 360° parkettieren?',
        '2 regelmäßige Fünfecke (108°) + 1 regelmäßiges Achteck (135°)',
        ['1 regelmäßiges Sechseck (120°) + 4 gleichseitige Dreiecke (60°)', '2 regelmäßige Achtecke (135°) + 1 Quadrat (90°)', '2 regelmäßige Zwölfecke (150°) + 1 gleichseitiges Dreieck (60°)'],
        'Winkelsumme einzeln prüfen: 2 × 108° + 135° = 351° ≠ 360° (es fehlen 9°, also entsteht eine Lücke). Die anderen drei ergeben genau 360°!',
        { mode: 'mc', trap: 'Winkelsumme 360° für mehrere Gruppen regelmäßiger Vielecke prüfen' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'Eine Pinnwand ist 120 cm lang und 90 cm breit. Sie wird mit deckungsgleichen rechtwinkligen Dreiecken aus Tonpapier (mit den beiden Seiten am rechten Winkel 30 cm und 15 cm) lückenlos parkettiert. Wie viele Dreiecke werden insgesamt benötigt?',
        cnt + ' Aufkleber', [(cnt / 2) + ' Aufkleber', (cnt * 2) + ' Aufkleber', '24 Stück'],
        '2 rechtwinklige Dreiecke ergeben 1 Rechteck mit 30 cm × 15 cm (450 cm²); Gesamtfläche 10800 ÷ 225 = ' + cnt + ' Stück.',
        { mode: 'word', trap: 'Rechtwinklige Dreiecke paarweise zu Rechtecken zusammenlegen und zählen' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, 'Ein Zylinder wird parallel zur Grundfläche waagerecht durchgeschnitten. Welche Form hat die Schnittfläche?',
        'Ein Kreis von gleicher Größe wie die Grundfläche', ['Rechteck', 'Ellipse', 'Dreieck'],
        'Wird ein Zylinder parallel zur Grundfläche durchgeschnitten, hat die Schnittfläche immer genau die gleiche Form und Größe wie die Grundfläche (Kreis).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, 'Ein Zylinder wird senkrecht zur Grundfläche gerade durchgeschnitten. Welche Form hat die Schnittfläche?',
        'Rechteck (oder Quadrat)', ['Kreis', 'Dreieck', 'Trapez'],
        'Beim senkrechten Schnitt durch einen Zylinder entsteht ein Rechteck mit paarweise gleichen gegenüberliegenden Seiten und vier rechten Winkeln (sind Höhe und Sehnenlänge gleich, ein Quadrat).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['dreiseitiges Prisma', 'Dreieck'], ['fünfseitiges Prisma', 'Fünfeck'], ['sechsseitiges Prisma', 'Sechseck']]);
      return H.mkQ(1, 'Ein ' + p[0] + ' wird parallel zur Grundfläche waagerecht durchgeschnitten. Welche Form und Größe hat die Schnittfläche?',
        'Die gleiche Größe wie die Grundfläche: ' + p[1], ['Kleiner als die Grundfläche: ' + p[1], 'Rechteck', 'Kreis'],
        'Ein Prisma ist oben und unten gleich dick; ein Schnitt parallel zur Grundfläche ergibt immer eine zur Grundfläche deckungsgleiche Form: ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['Kegel', 'Kreis'], ['vierseitige Pyramide', 'Viereck'], ['dreiseitige Pyramide', 'Dreieck']]);
      return H.mkQ(1, 'Ein ' + p[0] + ' wird parallel zur Grundfläche waagerecht durchgeschnitten. Welche Form hat die Schnittfläche und wie ist ihre Größe im Vergleich zur Grundfläche?',
        'Gleiche Form wie die Grundfläche: ' + p[1] + ', aber mit kleinerer Fläche als die Grundfläche',
        ['Genau gleich groß wie die Grundfläche: ' + p[1], 'Größer als die Grundfläche: ' + p[1], 'Rechteck'],
        'Ein Kegel (bzw. eine Pyramide) läuft nach oben spitz zu; ein Schnitt parallel zur Grundfläche hat dieselbe Form, wird aber zur Spitze hin immer kleiner!', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, 'Welche Form hat die Schnittfläche immer, wenn man eine massive Kugel aus einem beliebigen Winkel gerade durchschneidet?',
        'Kreis', ['Ellipse', 'Halbkreis', 'Dreieck'],
        'Jeder gerade Schnitt durch eine Kugel ergibt einen Kreis; der Schnitt durch den Kugelmittelpunkt hat die größte Fläche.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, 'Die Abbildung zeigt das Körpernetz eines Zylinders. Welchem Maß der Grundfläche des Zylinders entspricht die „Länge“ des ausgebreiteten Rechtecks der Mantelfläche?',
        'Dem Umfang der Grundfläche', ['Durchmesser der Grundfläche', 'Radius der Grundfläche', 'Höhe des Zylinders'],
        'Wenn man das Mantelrechteck aufrollt, umschließt seine Länge genau einmal die kreisförmige Grundfläche und entspricht daher dem Kreisumfang (πd).',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, 'Wie abgebildet beträgt der Durchmesser der Grundfläche des Zylinders ' + d + ' cm und die Höhe ' + h + ' cm. Wenn man die Mantelfläche entlang der Höhe aufschneidet und flach ausbreitet, wie viele cm beträgt die Länge dieses Rechtecks? (Nimm π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        'Länge des Mantelrechtecks = Umfang der Grundfläche = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, 'Eine zylinderförmige Getränkedose hat einen Grundflächendurchmesser von ' + d + ' cm und der Höhe ' + h + ' cm. Die Mantelfläche wird rundherum ohne Überlappung mit einem Etikett beklebt. Wie groß ist der Flächeninhalt des Etiketts in cm²? (Nimm π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        'Mantelfläche = Umfang der Grundfläche × Höhe = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'Wenn man einen geraden Kegel von der Spitze senkrecht nach unten bis zum Mittelpunkt der Grundfläche durchschneidet, welche Form hat die entstehende Schnittfläche?',
        'Gleichschenkliges Dreieck', ['Kreis', 'Rechteck', 'Trapez'],
        'Bei einem senkrechten Längsschnitt durch die Spitze des Kegels sind die beiden schrägen Seiten links und rechts gleich lang und die Grundseite entspricht dem Durchmesser – es entsteht immer ein gleichschenkliges Dreieck.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'Der Durchmesser der Grundfläche eines Zylinders beträgt ' + d + ' cm. Wenn man seine Mantelfläche abrollt, entsteht genau ein Quadrat. Wie hoch ist dieser Zylinder in cm? (Nimm π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        'Wenn die abgerollte Mantelfläche ein Quadrat ist, gilt „Höhe = Umfang der Grundfläche“ = ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, 'Wenn man einen Kegel aufschneidet und flach ausbreitet, aus welchen zwei ebenen Figuren besteht sein Körpernetz?',
        '1 Kreissektor und 1 Kreis', ['1 Dreieck und 1 Kreis', '1 Rechteck und 2 Kreise', '2 Kreissektoren'],
        'Die gekrümmte Mantelfläche eines Kegels ergibt ausgebreitet einen Kreissektor, die Grundfläche ist ein Kreis.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, 'Welchen der folgenden Körper kann man auf verschiedenen Höhen parallel zur Grundfläche waagerecht durchschneiden, sodass jede Schnittfläche genau gleich groß ist?',
        'sechsseitiges Prisma', ['vierseitige Pyramide', 'Kegel', 'Kugel'],
        'Alle Prismen und Zylinder sind von unten bis oben gleichmäßig; parallele Schnitte zur Grundfläche auf jeder Höhe sind kongruent. Bei Kegeln und Kugeln ändert sich dagegen die Größe.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, 'Eine zylinderförmige Wurst wird mit einem Schnitt schräg durchgeschnitten (nicht parallel zur Grundfläche und ohne Deck- oder Grundfläche zu treffen). Welche Form hat die Schnittfläche?',
        'Ellipse', ['Kreis', 'Rechteck', 'Trapez'],
        'Häufige Stolperfalle: Nur ein Schnitt parallel zur Grundfläche ergibt beim Zylinder einen Kreis; ein schräger Schnitt ergibt immer eine Ellipse!',
        { mode: 'mc', trap: 'Schrägschnitt durch einen Zylinder ergibt eine Ellipse (keinen Kreis)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, 'Welche der folgenden Schnittflächen kann man mit einem einzigen geraden Schnitt durch einen Würfel NICHT erhalten?',
        'Kreis (oder Siebeneck)', ['Gleichseitiges Dreieck', 'Rechteck', 'Sechseck'],
        'Ein Würfel hat nur 6 ebene Seitenflächen; ein gerader Schnitt kann höchstens 6 Flächen gleichzeitig treffen (maximal ein Sechseck) und hat nur gerade Kanten – ein Kreis oder ein Siebeneck ist unmöglich!',
        { mode: 'mc', trap: 'Schnittfläche am Würfel: höchstens 6 Ecken und immer gerade Kanten' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, 'Man möchte aus einem rechteckigen Karton und zwei Kreisscheiben einen Zylinder basteln (ohne Überlappung und ohne Lücken). Wenn der Durchmesser einer Kreisscheibe 10 cm beträgt, welche Maße muss der rechteckige Karton haben? (Nimm π = 3.14)',
        'Länge 31.4 cm × Breite 15 cm',
        ['Länge 10 cm × Breite 15 cm', 'Länge 20 cm × Breite 10 cm', 'Länge 78.5 cm × Breite 10 cm'],
        'Eine Seite des Rechtecks muss genau dem Kreisumfang 10 × 3.14 = 31.4 cm entsprechen (78.5 ist die Flächeninhalts-Falle, 10 ist die Durchmesser-Falle!).',
        { mode: 'mc', trap: 'Prüfung des Zylindernetzes: Länge = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, 'Ein ' + L + ' cm lang und ' + w + ' cm und der Höhe ' + h + ' cm wird quer zur Längsrichtung in 2 Stücke zersägt. Um wie viele cm² vergrößert sich der gesamte Oberflächeninhalt?',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        'Jeder Sägeschnitt erzeugt „2 neue Schnittflächen“! Flächeninhalt einer Schnittfläche = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm², Zuwachs 2 × ' + (w * h) + ' = ' + inc + ' cm² (die Länge ' + L + ' cm ist eine unnötige Ablenkungsangabe).',
        { mode: 'fill', trap: 'Ein Schnitt fügt 2 Schnittflächen hinzu' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, 'Ein zylinderförmiger Holzstamm mit einem Grundflächenradius von 7 cm wird quer in 3 kleinere Zylinderstücke zersägt. Um wie viele cm² nimmt der gesamte Oberflächeninhalt im Vergleich zu vorher zu? (Nimm π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        'Doppelte Falle! Für 3 Stücke braucht man „2 Schnitte“. Jeder Schnitt bringt 2 Kreisflächen, insgesamt also 4 neue Grundflächen: 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²!',
        { mode: 'word', trap: 'In 3 Stücke sägen = 2 Schnitte = 4 zusätzliche Schnittflächen' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, 'Ein zylinderförmiger Kuchen hat einen Grundflächenradius von 10 cm und eine Höhe von 12 cm. Wenn man ihn senkrecht zur Grundfläche genau durch den Kreismittelpunkt durchschneidet, wie groß ist der Flächeninhalt der rechteckigen Schnittfläche in cm²?',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        'Aufgaben-Falle! Beim geraden Schnitt durch den Mittelpunkt ist die Breite des Rechtecks der „Durchmesser“ von 20 cm (nicht der Radius 10 cm!), die Höhe beträgt 12 cm, Flächeninhalt der Schnittfläche = 20 × 12 = 240 cm²!',
        { mode: 'fill', trap: 'Gerader Schnitt durch den Kreismittelpunkt: Schnittbreite = Durchmesser (2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, 'Wie abgebildet hat eine zylinderförmige Blechdose mit Deckel einen Grundflächendurchmesser von 14 cm und eine Höhe von ' + h + ' cm. Wie viele cm² Blech werden insgesamt für diese Dose benötigt? (Nimm π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        'Mantelfläche = 14 × 22/7 × ' + h + ' = ' + side + ' cm²; Boden und Deckel = 2 × (22/7 × 7²) = 308 cm²; gesamter Oberflächeninhalt = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: 'Oberflächeninhalt des Zylinders = Mantelfläche + 2 × Grundfläche' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' Aus Karton wird ein zylinderförmiger Stiftehalter ohne Deckel gebastelt, mit Grundflächendurchmesser 10 cm und Höhe ' + h + ' cm. Wie viele cm² Karton werden mindestens benötigt? (Nimm π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '„Ohne Deckel“ zählt nur 1 Grundfläche! Mantelfläche = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm², plus 1 Grundfläche mit 78.5 cm² = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'Zylinder ohne Deckel: nur 1 Grundfläche addieren' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, 'Wie oft deckt sich ein Quadrat bei einer vollen Drehung um seinen Mittelpunkt (360°) mit der Ausgangsfigur (Drehsymmetrie-Ordnung)?',
        '4-fach', ['2-fach', '1-fach', '8-fach'],
        'Ein Quadrat deckt sich alle 90° mit sich selbst: 360° ÷ 90° = 4-fach drehsymmetrisch.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'Wie viele Symmetrieachsen hat ein Rechteck mit ungleicher Länge und Breite, und wie-fach drehsymmetrisch ist es?',
        '2 Symmetrieachsen, 2-fach drehsymmetrisch',
        ['4 Symmetrieachsen, 4-fach drehsymmetrisch', '2 Symmetrieachsen, 4-fach drehsymmetrisch', '4 Symmetrieachsen, 2-fach drehsymmetrisch'],
        'Bei einem Rechteck (das kein Quadrat ist) sind die Diagonalen keine Symmetrieachsen! Es hat nur 2 Symmetrieachsen und deckt sich alle 180°, ist also 2-fach drehsymmetrisch.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['Gleichseitiges Dreieck', 3], ['Regelmäßiges Fünfeck', 5], ['Regelmäßiges Sechseck', 6], ['Regelmäßiges Achteck', 8]]);
      return H.mkQ(1, p[0] + ' ist wie-fach drehsymmetrisch und wie viele Symmetrieachsen hat es?',
        p[1] + ' -fach drehsymmetrisch, ' + p[1] + ' Symmetrieachsen',
        [p[1] + ' -fach drehsymmetrisch, ' + (p[1] * 2) + ' Symmetrieachsen', '2-fach drehsymmetrisch, ' + p[1] + ' Symmetrieachsen', '1-fach, ' + p[1] + ' Symmetrieachsen'],
        'Ein regelmäßiges n-Eck hat immer n Symmetrieachsen und ist n-fach drehsymmetrisch (kleinster Drehwinkel = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, 'Eine ' + n + ' -fach drehsymmetrische Figur: Um wie viele Grad muss man sie mindestens im Uhrzeigersinn um das Drehzentrum drehen, bis sie sich erstmals mit sich selbst deckt?',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        'Kleinster Drehwinkel = 360° ÷ Ordnung = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'Ein Windrad-Muster deckt sich bei einer Drehung um seinen Mittelpunkt alle ' + ang + ' ° im Uhrzeigersinn wieder genau mit dem Ausgangsbild. Wie-fach drehsymmetrisch ist es?',
        fold + ' -fach', [(180 / ang) + ' -fach', (fold * 2) + ' -fach', ang + ' -fach'],
        'Ordnung = 360° ÷ ' + ang + '° = ' + fold + ' -fach.', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, 'Welche Symmetrieeigenschaften hat eine „Raute“, deren vier Winkel keine rechten Winkel sind?',
        '2 Symmetrieachsen, 2-fach drehsymmetrisch',
        ['4 Symmetrieachsen, 4-fach drehsymmetrisch', '0 Symmetrieachsen, 2-fach drehsymmetrisch', '2 Symmetrieachsen, nicht drehsymmetrisch'],
        'Die beiden Diagonalen einer Raute sind ihre 2 Symmetrieachsen; nach einer Drehung um 180° deckt sie sich mit sich selbst, sie ist also 2-fach drehsymmetrisch.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, 'Welcher der folgenden Großbuchstaben ist gleichzeitig achsensymmetrisch und drehsymmetrisch?',
        good, ['A', 'M', 'S'],
        'A und M sind nur achsensymmetrisch; S ist nur 2-fach drehsymmetrisch; ' + good + ' ist sowohl achsensymmetrisch als auch 2-fach (O sogar unendlich-fach) drehsymmetrisch.', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, 'Welcher der folgenden Großbuchstaben ist drehsymmetrisch, hat aber keine Symmetrieachse?',
        good, ['H', 'T', 'B'],
        good + ' deckt sich nach einer Drehung um 180° mit dem ursprünglichen Buchstaben (2-fach drehsymmetrisch), lässt sich aber auf keine Weise deckungsgleich falten (0 Symmetrieachsen)!', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, 'Welche Aussage über die Symmetrie eines „gleichschenkligen Trapezes“ ist richtig?',
        'Es hat 1 Symmetrieachse und ist nicht drehsymmetrisch',
        ['Es hat 2 Symmetrieachsen und ist 2-fach drehsymmetrisch', 'Es hat keine Symmetrieachse und ist 2-fach drehsymmetrisch', 'Es hat 1 Symmetrieachse und ist 2-fach drehsymmetrisch'],
        'Ein gleichschenkliges Trapez lässt sich entlang der Verbindungslinie der Mittelpunkte von Grund- und Deckseite deckungsgleich falten (1 Symmetrieachse), steht bei einer Drehung um 180° aber auf dem Kopf und ist daher nicht drehsymmetrisch.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, 'Wie viele Symmetrieachsen hat ein Kreis?',
        'Unendlich viele', ['4', '2', '360'],
        'Jede Gerade durch den Kreismittelpunkt ist eine Symmetrieachse des Kreises – es gibt also unendlich viele.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['Gleichschenkliges Dreieck (nicht gleichseitig)', 'Halbkreis', 'Gleichschenkliges Trapez', 'Regelmäßiger fünfzackiger Stern mit einer abgeschnittenen Zacke']);
      return H.mkQ(1, 'Welche der folgenden ebenen Figuren ist NICHT drehsymmetrisch?',
        bad, ['Parallelogramm', 'Regelmäßiges Sechseck', 'Rechteck'],
        bad + ' muss um volle 360° gedreht werden, bis sie sich erstmals wieder mit sich selbst deckt (nur 1-mal), und zählt daher nach Definition nicht als drehsymmetrisch.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, 'Das Bauhinia-Wappen von Hongkong besteht aus 5 genau gleichen, im Uhrzeigersinn angeordneten Blütenblättern. Wie-fach drehsymmetrisch ist es und hat es Symmetrieachsen?',
        '5-fach drehsymmetrisch, 0 Symmetrieachsen',
        ['5-fach drehsymmetrisch, 5 Symmetrieachsen', '1-fach, 5 Symmetrieachsen', '10-fach drehsymmetrisch, 5 Symmetrieachsen'],
        'Die 5 gleichsinnig gebogenen Blütenblätter decken sich alle 72° (5-fach drehsymmetrisch); da sie alle in dieselbe Richtung gebogen sind, lassen sie sich nicht deckungsgleich falten (0 Symmetrieachsen)!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, 'Wie viele Symmetrieachsen hat ein allgemeines „Parallelogramm“ (mit ungleich langen Seiten und ohne rechte Winkel) und welche Drehsymmetrie besitzt es?',
        '0 Symmetrieachsen, 2-fach drehsymmetrisch',
        ['2 Symmetrieachsen, 2-fach drehsymmetrisch', '2 Symmetrieachsen, nicht drehsymmetrisch', '0 Symmetrieachsen, nicht drehsymmetrisch'],
        'Häufige Geometrie-Falle! Ein allgemeines Parallelogramm hat „gar keine Symmetrieachse“ (es lässt sich nicht deckungsgleich falten), deckt sich aber nach einer Drehung um 180° mit sich selbst (2-fach drehsymmetrisch)!',
        { mode: 'mc', trap: 'Parallelogramm: 0 Symmetrieachsen, 2-fach drehsymmetrisch' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' sagt: „Jede Figur kehrt nach einer vollen Drehung um 360° in ihre Ausgangslage zurück, also sind alle Figuren drehsymmetrisch.“ Hat sie recht?',
        'Falsch, eine drehsymmetrische Figur muss sich innerhalb einer vollen Drehung mindestens 2-mal mit sich selbst decken',
        ['Richtig, jede Figur ist mindestens 1-fach drehsymmetrisch', 'Falsch, eine Figur muss eine Symmetrieachse haben, um drehsymmetrisch zu sein', 'Richtig, solange der Flächeninhalt gleich bleibt, ist sie drehsymmetrisch'],
        'Mathematische Definition: Eine Figur heißt nur dann drehsymmetrisch, wenn sie sich bei einer vollen Drehung (360°) um einen festen Punkt mindestens 2-mal mit sich selbst deckt.',
        { mode: 'mc', trap: 'Definition Drehsymmetrie: bei voller Drehung >= 2 Deckungen' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'Ein Rechteck mit Länge 10 cm und Breite 6 cm wird entlang einer Diagonale gefaltet. Decken sich die beiden Hälften genau? Ist diese Diagonale eine Symmetrieachse?',
        'Sie decken sich nicht genau; die Diagonale ist KEINE Symmetrieachse des Rechtecks',
        ['Sie decken sich genau, weil die beiden Dreiecke kongruent sind', 'Sie decken sich genau; ein Rechteck hat 4 Symmetrieachsen', 'Sie decken sich nicht, weil ein Rechteck keine Symmetrieachsen hat'],
        'Obwohl die Diagonale das Rechteck in zwei kongruente Dreiecke teilt, treffen die Ecken beim Falten nicht aufeinander! Nur beim Quadrat sind die Diagonalen Symmetrieachsen.',
        { mode: 'mc', trap: 'Rechteck-Diagonale ist keine Symmetrieachse' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, 'Welche der folgenden Aussagen über die Klassifizierung und Symmetrie von Vierecken ist richtig?',
        'Alle Quadrate sind besondere Rechtecke und Rauten und sind außerdem 4-fach drehsymmetrisch',
        ['Kein Parallelogramm hat eine Symmetrieachse', 'Alle gleichschenkligen Dreiecke haben nur 1 Symmetrieachse', 'Ein Rechteck ist kein Parallelogramm'],
        'Nach der einschließenden Mengendefinition gehört das Quadrat zu den Parallelogrammen (mit 4 Symmetrieachsen) und das gleichseitige Dreieck zu den gleichschenkligen Dreiecken (mit 3 Symmetrieachsen) – daher ist nur die erste Aussage vollständig richtig!',
        { mode: 'mc', trap: 'Einschließende Definition in der Geometrie' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, 'Welche der folgenden Digitaluhr-Zahlenkarten lässt sich nach einer Drehung um 180° noch genau gleich lesen (2-fach drehsymmetrisch)?',
        code, ['828', '151', '639'],
        '0, 1 und 8 bleiben bei einer Drehung um 180° gleich, 6 und 9 gehen ineinander über – deshalb liest sich ' + code + ' nach einer Drehung um 180° immer noch als ' + code + '!',
        { mode: 'mc', trap: 'Zahlen mit 180°-Drehsymmetrie erkennen' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, 'Ein weißes Quadrat mit 4 Feldern (ursprünglich 4-fach drehsymmetrisch) wird so bemalt, dass 2 diagonal gegenüberliegende Felder schwarz gefärbt werden und die übrigen 2 weiß bleiben. Wie-fach drehsymmetrisch ist das Muster nach dem Färben?',
        '2-fach', ['4-fach', 'Nicht drehsymmetrisch', '3-fach'],
        'Nachdem 2 diagonal gegenüberliegende Felder schwarz gefärbt wurden, tauschen Schwarz und Weiß bei 90° die Plätze und decken sich nicht. Erst bei 180° deckt sich das Muster wieder – die Drehsymmetrie sinkt also von 4-fach auf 2-fach!',
        { mode: 'mc', trap: 'Drehsymmetrie-Ordnung durch Ausmalen ändern' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'Der innere Kreis eines Abzeichens ist ein Quadrat (4-zählige Drehsymmetrie), der äußere konzentrische Teil zeigt ein regelmäßiges Sechseck (6-zählige Drehsymmetrie). Welche Drehsymmetrie-Ordnung hat das gesamte Abzeichen zusammen?',
        '2-fach', ['4-fach', '6-zählig', '12-zählig'],
        'Damit innere und äußere Figur gleichzeitig zur Deckung kommen, ist die Ordnung der größte gemeinsame Teiler ggT(4, 6) = 2-zählig (bei jeder Drehung um 180° deckungsgleich)!',
        { mode: 'mc', trap: 'Ordnung bei konzentrischer Doppelfigur = ggT' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, 'In einem 3×3-Feld sind oben links (Zeile 1, Spalte 1) und oben in der Mitte (Zeile 1, Spalte 2) bereits 2 Felder schwarz ausgemalt. Wie viele Felder müssen mindestens noch schwarz ausgemalt werden, damit das ganze 3×3-Feld ein „2-zählig drehsymmetrisches“ Muster ergibt?',
        '2 Felder (unten rechts und unten in der Mitte)', ['1 Feld (Mittelfeld)', '3 Felder', '4 Felder'],
        'Bei 2-zähliger Drehsymmetrie muss zu jedem schwarzen Feld auch das um 180° am Mittelpunkt (2,2) gespiegelte Feld schwarz sein: (1,1)→(3,3), (1,2)→(3,2) – also mindestens 2 weitere Felder!',
        { mode: 'mc', trap: 'Punktsymmetrische Paare im 3×3-Feld' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' Die Punktzahlen von vier kleinen Mathetests sind ' + a + ' Punkte, ' + b + ' Punkte, ' + c + ' Punkte und ' + d + ' Punkte. Wie hoch ist sein Durchschnitt?',
        avg + ' Min.', [(avg + 2) + ' Min.', (avg - 2) + ' Min.', (a + b + c + d) + ' Min.'],
        'Durchschnitt = Summe ÷ Anzahl = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' Min.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'Eine Buchhandlung verkaufte von Montag bis Freitag folgende Stückzahlen an Kinderzeitschriften: ' + arr.join(', ') + ' Hefte. Wie viele wurden in diesen fünf Tagen im Durchschnitt pro Tag verkauft?',
        H.fmt(ans) + ' Bücher', [base + ' Bücher', H.fmt(ans + 1) + ' Bücher', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' Bücher'],
        'Summe ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' Bücher.', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' Kinder haben ein Durchschnittsgewicht von ' + avg + ' kg (oder durchschnittlich ' + avg + ' Punkte). Wie groß ist die Summe dieser ' + n + ' Kinder?',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        'Summe = Durchschnitt × Anzahl = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Der Durchschnitt in den vier Fächern Chinesisch, Englisch, Mathematik und Sachkunde beträgt ' + avg + ' Punkte. Bekannt sind: Chinesisch ' + s1 + ' Punkte, Englisch ' + s2 + ' Punkte, Sachkunde ' + s3 + ' Punkte. Wie viele Punkte wurden in Mathematik erzielt?',
        s4 + ' Min.', [(s4 - 4) + ' Min.', (s4 + 4) + ' Min.', avg + ' Min.'],
        'Gesamtpunktzahl der vier Fächer = ' + avg + ' × 4 = ' + (avg * 4) + ' Punkte; Mathematik = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' Min.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Bei den ersten 3 Diktaten beträgt der Durchschnitt ' + curAvg + ' Punkte. Er möchte den Gesamtdurchschnitt aller 4 Diktate auf ' + targetAvg + ' Punkte verbessern. Wie viele Punkte muss er beim 4. Diktat erreichen?',
        need + ' Min.', [(targetAvg + 3) + ' Min.', (need - 3) + ' Min.', (targetAvg * 2 - curAvg) + ' Min.'],
        'Ziel-Gesamtpunktzahl für 4 Diktate = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '; beim 4. Diktat nötig: ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' Min.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, 'In Gruppe A spendeten 3 Kinder durchschnittlich 80 €, in Gruppe B spendeten 2 Kinder durchschnittlich 90 €. Wie viel spendete jedes der 5 Kinder im Durchschnitt?',
        ans + ' Euro', ['85 €', '82 €', '86 €'],
        'Gesamtspende = 3 × 80 + 2 × 90 = 420 €; Gesamtdurchschnitt = 420 ÷ 5 = 84 € (auf keinen Fall (80 + 90) ÷ 2 = 85 € rechnen!).', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, 'Die Körpergrößen von fünf Kindern liegen zwischen 138 cm und 156 cm. Welcher der folgenden Werte 【kann】 ihre durchschnittliche Körpergröße sein?',
        '147 cm', ['135 cm', '158 cm', 'unter 138 cm'],
        'Der Durchschnitt liegt immer zwischen dem kleinsten und dem größten Wert der Datenreihe (zwischen 138 cm und 156 cm).', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' In 【einer Woche】 wurden insgesamt Fahrtkosten von ' + tot + ' € ausgegeben. Wie hoch sind die durchschnittlichen Fahrtkosten pro Tag?',
        avg + ' Euro', [H.fmt(H.rd(tot / 5, 1)) + ' Euro', (avg + 5) + ' Euro', (avg - 5) + ' Euro'],
        'Versteckte Angabe „1 Woche = 7 Tage“: ' + tot + ' ÷ 7 = ' + avg + ' € (nicht versehentlich durch 5 Tage teilen!).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, 'Der Durchschnitt von 4 Zahlen ist ' + avg + '. Wenn eine weitere Zahl ' + add + ' hinzukommt, wie groß ist der neue Durchschnitt dieser 5 Zahlen?',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        'Neue Summe = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '; neuer Durchschnitt = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, '5 Preisrichter geben einer Vorstellung durchschnittlich 82 Punkte. Wenn die höchste Punktzahl von 98 Punkten gestrichen wird, wie hoch ist der Durchschnitt der übrigen 4 Preisrichter?',
        newAvg + ' Min.', ['80 Punkte', '79 Punkte', '86 Punkte'],
        'Gesamtpunktzahl der 5: 410 − 98 = 312 Punkte; Durchschnitt der übrigen 4 = 312 ÷ 4 = 78 Punkte.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'In Korb A sind ' + b + ' Äpfel, in Korb B sind ' + a + ' Äpfel. Wie viele Äpfel müssen von Korb A nach Korb B gelegt werden, damit in beiden Körben genau gleich viele Äpfel sind (gleich dem Durchschnitt)?',
        '4 Zahlen', ['8', '2 Münzen', '6 Zahlen'],
        'Der Unterschied beträgt 8 Äpfel. Legt man die Hälfte davon (8 ÷ 2 = 4 Äpfel) hinüber, haben beide Körbe ' + (a + 4) + ' Stück!', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, 'Drei Flaschen Saft fassen jeweils 1.4 Liter, 1.8 Liter und 2.2 Liter. Wie viel Liter sind durchschnittlich in jeder Flasche?',
        '1.8 Liter', ['1.6 Liter', '2.0 Liter', '5.4 Liter'],
        '(1.4 + 1.8 + 2.2) ÷ 3 = 5.4 ÷ 3 = 1.8 Liter.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「含 0 分」必須計入分母！（全港第一平均數陷阱！）
      var n1 = H.pick([12, 16, 20]), n2 = H.pick([18, 22, 26]), n3 = H.pick([20, 24, 28]);
      var sum = n1 + n2 + n3;
      while (sum % 4 !== 0) { n3 += 1; sum = n1 + n2 + n3; }
      var ans = sum / 4;
      var wrong = H.fmt(H.rd(sum / 3, 1));
      return H.mkQ(2, H.pick(H.NAMES) + ' Die Seilsprung-Zahlen von Montag bis Donnerstag sind: ' + n1 + ' Sprünge, 0 Sprünge (Pause), ' + n2 + ' Sprünge, ' + n3 + ' Sprünge. Wie viele Sprünge waren es an diesen 【vier Tagen】 durchschnittlich pro Tag?',
        ans + ' Mal', [wrong + ' Mal', (ans + 4) + ' Mal', sum + ' Mal'],
        'Häufige Prüfungsfalle! „0“ ist ein gültiger Wert, daher muss durch 4 (vier Tage) geteilt werden, nicht durch 3! (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' Mal.',
        { mode: 'mc', trap: 'Beim Durchschnitt zählt auch „0“ in der Anzahl mit' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, 'In einer Gruppe von 4 Kindern ist 1 Kind krank und hat 【nicht teilgenommen】. Die übrigen 3 Kinder erreichten 80 Punkte, 86 Punkte und 92 Punkte. Wie hoch ist der Durchschnitt der teilnehmenden Kinder?',
        '86 Punkte', ['64.5 Punkte', '84 Punkte', '88 Punkte'],
        'Krankheitsbedingte Abwesenheit wird nicht mitgezählt! Man teilt nur durch die 3 teilnehmenden Kinder: (80 + 86 + 92) ÷ 3 = 86 Punkte (Unterscheidung zwischen „0 Punkten“ und „abwesend / kein Wert“).',
        { mode: 'mc', trap: 'Unterschied: „abwesend (kein Wert)“ vs. „0 Punkte“' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, 'In der 6. Klasse sind 20 Jungen (Mathe-Durchschnitt 75 Punkte) und 30 Mädchen (Mathe-Durchschnitt 85 Punkte). Wie hoch ist der Mathe-Durchschnitt der gesamten Stufe?',
        ans + ' Min.', ['80 Punkte', '82 Punkte', '79 Punkte'],
        'Bei ungleicher Anzahl darf man nie (75 + 85) ÷ 2 = 80 rechnen! Gesamtpunktzahl = 20 × 75 + 30 × 85 = 4050 Punkte; Gesamtdurchschnitt = 4050 ÷ 50 = 81 Punkte.',
        { mode: 'word', trap: 'Gewichteter Durchschnitt: nicht einfach zwei Durchschnitte mitteln' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' und 3 Freunde legen zusammen ' + sum + ' € für ein Geburtstagsgeschenk zusammen. Wie viel € muss jede Person im Durchschnitt bezahlen?',
        avg + ' Euro', [H.fmt(H.rd(sum / 3, 1)) + ' Euro', (avg - 4) + ' Euro', (avg + 6) + ' Euro'],
        'Falle bei der Personenzahl: ' + nm + ' und 3 Freunde sind insgesamt 4 Personen! Pro Person = ' + sum + ' ÷ 4 = ' + avg + ' € (nicht versehentlich durch 3 teilen!).',
        { mode: 'fill', trap: 'Versteckte Personenanzahl: Hauptperson + N Freunde = N + 1 Personen' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, 'Die Lehrerin berechnete für 5 Kinder einen Durchschnitt von 78 Punkten. Beim Nachprüfen merkte sie, dass sie bei einem Kind statt 89 Punkten versehentlich 74 Punkte aufgeschrieben hatte. Wie hoch ist der richtige Durchschnitt der 5 Kinder?',
        '81 Punkte', ['75 Punkte', '93 Punkte', '80 Punkte'],
        'Es wurden 89 − 74 = 15 Punkte zu wenig gezählt. Auf 5 Kinder verteilt sind das 15 ÷ 5 = 3 Punkte pro Kind; richtiger Durchschnitt = 78 + 3 = 81 Punkte!',
        { mode: 'word', trap: 'Durchschnitt bei falsch abgeschriebenem Wert korrigieren' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, 'Der Durchschnitt von vier Zahlen ist 24. Zwei der Zahlen sind 18 und 22, die beiden anderen Zahlen sind gleich groß. Wie groß ist jede der beiden gleichen Zahlen?',
        '28', ['56', '24', '26'],
        'Summe der vier Zahlen = 24 × 4 = 96; Summe der beiden übrigen Zahlen = 96 − 18 − 22 = 56; jede Zahl = 56 ÷ 2 = 28.',
        { mode: 'fill', trap: 'Zwei gleiche unbekannte Zahlen rückwärts berechnen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, 'Bei einem Vorlesewettbewerb vergeben 5 Preisrichter 94, 88, 86, 84 und 72 Punkte. Laut Regeln werden die höchste und die niedrigste Punktzahl gestrichen, bevor der Durchschnitt berechnet wird. Wie hoch ist die Endpunktzahl?',
        trimAvg + ' Min.', ['84.8 Punkte', '85 Punkte', '87 Punkte'],
        'Streicht man die höchste (94) und die niedrigste (72), bleiben 3 Werte: (88 + 86 + 84) ÷ 3 = 86 Punkte (Achtung: Anzahl ist jetzt 3).',
        { mode: 'word', trap: 'Nach Streichen von Höchst- und Tiefstwert 2 weniger teilen' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, 'Der Durchschnitt von 5 Zahlen beträgt ' + mid + '. Der Durchschnitt der ersten 3 Zahlen ist ' + (mid - 4) + ', der Durchschnitt der letzten 3 Zahlen ist ' + (mid + 4) + '. Wie groß ist die mittlere (3.) Zahl?',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        'Knobelaufgabe: Summe der ersten 3 Zahlen (' + sumF3 + ') + Summe der letzten 3 Zahlen (' + sumL3 + ') zählt die mittlere Zahl genau einmal doppelt! Mittlere Zahl = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: 'Überlappende Gruppen (Summe erste 3 + letzte 3 − alle 5)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['Januar', 'Februar', 'März', 'April', 'Mai'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, 'Welcher Monat hat laut dem Liniendiagramm unten die 【höchste】 Verkaufszahl? Wie viele Stück wurden insgesamt verkauft?',
        'April, 50 Stück', ['Mai, 40 Stück', 'Februar, 35 Stück', 'April, 45 Stück'],
        'Der höchste Punkt im Liniendiagramm liegt im April und entspricht auf der senkrechten Achse 50 Stück.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Verkäufe (Stück)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, 'Das Liniendiagramm unten zeigt die Temperaturen an fünf Wochentagen. An welchem Tag war die Temperatur 【am niedrigsten】?',
        'Mittwoch (18°C)', ['Dienstag (22°C)', 'Donnerstag (24°C)', 'Freitag (28°C)'],
        'Der tiefste Punkt liegt am Mittwoch bei 18°C.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Temperatur (°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['März', 'April', 'Mai', 'Juni', 'Juli'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, 'Wie viele Bücher wurden laut dem Liniendiagramm unten im Juni 【mehr】 ausgeliehen als im März?',
        (v2 - v1) + ' Bücher', [v2 + ' Bücher', (v2 + v1) + ' Bücher', (v2 - v1 - 5) + ' Bücher'],
        'Juni ' + v2 + ' Bücher − März ' + v1 + ' Bücher = mehr: ' + (v2 - v1) + ' Bücher.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Ausleihen (Bücher)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9 Uhr', '10 Uhr', '11 Uhr', '12 Uhr', '13 Uhr'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, 'In welchem Zeitraum ist die Besucherzahl im Einkaufszentrum laut dem Liniendiagramm unten 【am schnellsten gestiegen】 (steilster Abschnitt)?',
        '10 Uhr bis 11 Uhr', ['9 Uhr bis 10 Uhr', '11 Uhr bis 12 Uhr', '12 Uhr bis 13 Uhr'],
        'Von 10 Uhr bis 11 Uhr steigt der Wert stark von 15 auf 45 (+30) – die Strecke ist am steilsten!',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Personen (in Hundert)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['Juli', 'August', 'September', 'Oktober', 'November'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, 'Zwischen welchen zwei aufeinanderfolgenden Monaten ist der Eisverkauf laut dem Liniendiagramm unten 【am stärksten gesunken】?',
        'August bis September', ['Juli bis August', 'September bis Oktober', 'Oktober bis November'],
        'Von August bis September fällt der Wert stark von 50 auf 20 (−30) – der größte Rückgang.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Verkauf (Kisten)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['1. Woche', '2. Woche', '3. Woche', '4. Woche', '5. Woche'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, 'In welchem Zeitraum bleibt die Höhe der Pflanze laut dem Liniendiagramm unten 【unverändert】?',
        '2. Woche bis 3. Woche', ['1. Woche bis 2. Woche', '3. Woche bis 4. Woche', '4. Woche bis 5. Woche'],
        'Eine waagerechte Strecke im Liniendiagramm zeigt, dass sich der Wert nicht verändert (2. und 3. Woche jeweils 30 cm).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Höhe (cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['Januar', 'Februar', 'März', 'April', 'Mai'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, 'Wie viele Regenschirme wurden laut dem Liniendiagramm unten von Januar bis Mai insgesamt verkauft?',
        '100 Stück', ['90 Stück', '110 Stück', '20 Stück'],
        'Summe = 10 + 20 + 15 + 25 + 30 = 100 Stück.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Verkauf (Stück)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['Januar', 'Februar', 'März', 'April', 'Mai'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, 'Wie hoch ist der durchschnittliche monatliche Verkauf in diesen 5 Monaten laut dem Liniendiagramm unten?',
        '20 Stück', ['100 Stück', '22 Stück', '18 Stück'],
        'Summe: 12 + 18 + 20 + 24 + 26 = 100 Stück; Durchschnitt = 100 ÷ 5 = 20 Stück.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Verkäufe (Stück)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, 'Wie ist der allgemeine Trend der E-Book-Ausleihen von 2021 bis 2025 im Liniendiagramm unten?',
        'Stetig steigend', ['Stetig fallend', 'Erst steigend, dann fallend', 'Unverändert'],
        'Die Werte steigen von Jahr zu Jahr (15→25→35→42→55) und zeigen einen klar stetig steigenden Trend.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Ausleihen (in Tausend)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['8 Uhr', '10 Uhr', '12 Uhr', '14 Uhr'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, 'Wie hoch ist laut dem Temperatur-Liniendiagramm unten die geschätzte Temperatur um „9 Uhr“ (genau zwischen 8 Uhr und 10 Uhr) in °C?',
        '25°C', ['20°C', '30°C', '22°C'],
        'Um 8 Uhr sind es 20°C, um 10 Uhr 30°C. In der Mitte (9 Uhr) beträgt die geschätzte Temperatur (20 + 30) ÷ 2 = 25°C.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Temperatur (°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['Mo', 'Di', 'Mi', 'Do', 'Fr'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, 'Wie groß ist der Unterschied zwischen dem höchsten und dem niedrigsten Wert in diesen fünf Tagen laut dem Liniendiagramm unten?',
        '36', ['54', '18', '24'],
        'Höchstwert 54 − Tiefstwert 18 = Unterschied 36.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Anzahl Kinder', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, 'Für welche Art von Daten eignet sich ein Liniendiagramm am besten?',
        'Veränderungen und Trends von Daten im zeitlichen Verlauf',
        ['Anteile einzelner Teile am Ganzen in Prozent', 'Vergleich der Lieblingsobstsorten verschiedener Klassen', 'Vergleich der Anzahl von Jungen und Mädchen an der ganzen Schule'],
        'Der Hauptvorteil eines Liniendiagramms ist die klare Darstellung von Anstieg, Rückgang und Veränderungsgeschwindigkeit (Steigung) über einen fortlaufenden Zeitraum.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['Januar', 'Februar', 'März', 'April'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, 'Um 【wie viel Prozent ist der Verkauf】 im Februar im Vergleich zum Januar laut dem Liniendiagramm unten 【gestiegen】?',
        '25%', ['10%', '20%', '125%'],
        'Prozentuale Zunahme = (50 − 40) ÷ 40 × 100% = 25% (nicht fälschlich 10 Stück als 10% angeben und nicht 50 als Nenner verwenden!).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Verkäufe (Stück)', 60, 15), trap: 'Liniendiagramm + prozentuale Zunahme (alten Wert als Nenner)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['März', 'April', 'Mai', 'Juni'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, 'Schau dir das Liniendiagramm der Ausstellungsbesucher unten an (achte auf die Einheit der Hochachse: „in Tausend“). Wie viele Besucher kamen im Mai?',
        '25000 Personen', ['25 Personen', '2500 Personen', '250 Personen'],
        'Die Hochachse ist mit „(in Tausend)“ beschriftet, der Wert 25 steht also für 25 × 1000 = 25000 Personen! Übersieht man die Einheit in Klammern, verliert man Punkte.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Personen (in Tausend)', 30, 10), trap: 'Falle: Einheitenfaktor „(in Tausend)“ auf der Hochachse' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['März', 'April', 'Mai', 'Juni'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, 'Um wie viele Stück ist der Verkauf im Juni im Vergleich zum März laut dem Liniendiagramm unten insgesamt gestiegen?',
        '15 Stück', ['30 Stück', '35 Stück', '50 Stück'],
        'Vergleiche nur Juni (35) und März (20): 35 − 20 = 15 Stück (der Höchstwert 50 im Mai dazwischen ist eine Ablenkung).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Verkäufe (Stück)', 60, 15), trap: 'Extremwert dazwischen ignorieren und nur Start- und Endmonat vergleichen' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10 Uhr', '11 Uhr', '12 Uhr', '13 Uhr'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, 'Die Wassertemperatur steigt laut dem Liniendiagramm unten gleichmäßig von 30°C um 11 Uhr auf 50°C um 12 Uhr. Wann erreicht sie ungefähr 40°C?',
        '11:30 Uhr', ['11:15 Uhr', '11:45 Uhr', '12:30 Uhr'],
        '40°C liegt genau in der Mitte zwischen 30°C und 50°C, also entspricht das der Mitte zwischen 11 Uhr und 12 Uhr = 11:30 Uhr.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Wassertemperatur (°C)', 60, 15), trap: 'Vom Zwischenwert der Hochachse auf die Zeit auf der Rechtsachse schließen' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Für den Verkauf der vier Obstsorten „Apfel, Orange, Banane, Wassermelone“ wurde ein Liniendiagramm gezeichnet. Die Lehrkraft sagt, das sei unpassend. Warum?',
        'Verschiedene Obstsorten sind getrennte Kategorien und kein zeitlicher Verlauf; stattdessen sollte man ein Säulendiagramm verwenden.',
        ['Obstverkäufe können nicht mit Zahlen dargestellt werden', 'Ein Liniendiagramm darf nur 3 Werte darstellen', 'Für Verkaufszahlen muss man zwingend ein Kreisdiagramm verwenden'],
        'Ein Liniendiagramm eignet sich nur für fortlaufende zeitliche Daten (wie Jahre, Monate, Uhrzeiten); für getrennte Kategorien wählt man ein Säulendiagramm.',
        { mode: 'mc', trap: 'Kategoriale Daten nicht fälschlich im Liniendiagramm darstellen' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['Januar', 'Februar', 'März', 'April', 'Mai'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, 'Wie viel Prozent des 【Gesamtverkaufs】 dieser fünf Monate macht der Verkauf im Februar laut dem Liniendiagramm unten aus?',
        '25%', ['20%', '30%', '15%'],
        'Gesamtverkauf der fünf Monate = 15 + 25 + 20 + 10 + 30 = 100 Stück; Anteil im Februar: 25 ÷ 100 × 100% = 25%.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Verkäufe (Stück)', 40, 10), trap: 'Liniendiagramm: Anteil am Gesamtwert in Prozent berechnen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['Januar', 'Februar', 'März', 'April'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, 'Das Liniendiagramm unten zeigt den Verkauf von Stofftaschen in den ersten 4 Monaten. Wenn der monatliche Zuwachs gleich bleibt, wie viele Taschen werden im Juni verkauft?',
        '56 Stück', ['48 Stück', '50 Stück', '64 Stück'],
        'Jeden Monat kommen 8 Stück dazu! Achtung: Gefragt ist 【Juni】 (nicht Mai mit 48 Stück): Mai 48 Stück → Juni 48 + 8 = 56 Stück!',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Verkauf (Stück)', 48, 12), trap: 'Monat überspringen (Juni statt Mai gefragt)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['Januar', 'Februar', 'März', 'April'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, 'Das Liniendiagramm unten zeigt die Ersparnisse von Januar bis April (in €). Wenn die 【durchschnittliche Ersparnis der 5 Monate】 von Januar bis Mai 38 € beträgt, wie viel € müssen im Mai gespart werden?',
        '40 €', ['38 €', '45 €', '35 €'],
        'Gesamtersparnis in 5 Monaten = 38 × 5 = 190 €; erste 4 Monate zusammen: 30 + 40 + 35 + 45 = 150 €; Mai = 190 − 150 = 40 €.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Ersparnis (€)', 50, 10), trap: 'Liniendiagramm und Durchschnitt rückwärts berechnen' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, 'Das Kreisdiagramm unten zeigt die Lieblingssportarten der Sechstklässler. Wie viel Prozent der Stufe mögen „Badminton“ am liebsten?',
        x + '%', ['20%', '30%', '75%'],
        'Das ganze Kreisdiagramm entspricht 100%: Badminton = 100% − 35% − 25% − 15% = 25%.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Fußball', val: a, txt: a + '%' }, { name: 'Basketball', val: b, txt: b + '%' }, { name: 'Schwimmen', val: c, txt: c + '%' }, { name: 'Badminton', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, 'Das Kreisdiagramm unten zeigt den Schulweg von ' + tot + ' Schülern. Wie viele fahren mit dem „Bus“ zur Schule?',
        ans + ' Personen', [(tot * p1 / 100) + ' Personen', p2 + ' Personen', (ans + 20) + ' Personen'],
        'Der Bus macht 25% aus: ' + tot + ' × 25% = ' + ans + ' Kinder.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Zu Fuß', val: p1, txt: '40%' }, { name: 'Bus', val: p2, txt: '25%' }, { name: 'U-Bahn', val: p3, txt: '20%' }, { name: 'Schulbus', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, 'Wie groß ist der Mittelpunktswinkel eines Kreisausschnitts im Kreisdiagramm, der ' + pct + '% des Ganzen ausmacht?',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        'Mittelpunktswinkel = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, 'Ein Kreisausschnitt im Kreisdiagramm hat einen Mittelpunktswinkel von ' + pair[0] + ' °. Wie viel Prozent des Ganzen macht dieser Teil aus?',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, 'Das Kreisdiagramm unten zeigt den Buchbestand einer Bücherei mit Mittelpunktswinkeln. Wie groß ist der Mittelpunktswinkel für „Comics“?',
        x + '°', ['60°', '120°', '100°'],
        'Die Summe der Mittelpunktswinkel beträgt 360°: 360° − 120° − 90° − 60° = 90°.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Geschichten', val: a, txt: '120°' }, { name: 'Sachbücher', val: b, txt: '90°' }, { name: 'Geschichte', val: c, txt: '60°' }, { name: 'Comics', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, 'Im Kreisdiagramm über die Freizeitaktivitäten von ' + tot + ' Schülern ist der Mittelpunktswinkel für den „Malkurs“ genau ein rechter Winkel (90°). Wie viele Schüler besuchen den Malkurs?',
        ans + ' Personen', [(tot / 2) + ' Personen', '90 Schüler', (ans + 10) + ' Personen'],
        '90° ÷ 360° = 1/4 (25%), also sind es ' + tot + ' × 1/4 = ' + ans + ' Kinder.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, 'Das Kreisdiagramm unten zeigt die Getränkeauswahl von ' + tot + ' Kunden. Wie viele Kunden mehr haben „Milchtee“ als „Kaffee“ gewählt?',
        diff + ' Personen', ['25 Personen', (tot * 0.45) + ' Personen', (tot * 0.65) + ' Personen'],
        'Der Unterschied beträgt 45% − 20% = 25%, also Unterschied = ' + tot + ' × 25% = ' + diff + ' Kinder.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Milchtee', val: 45, txt: '45%' }, { name: 'Zitronentee', val: 25, txt: '25%' }, { name: 'Kaffee', val: 20, txt: '20%' }, { name: 'Sonstiges', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, 'Ein Kreisdiagramm besteht aus drei Teilen: A macht 1/2 aus, B macht 1/3 aus und C den Rest. Welchen Bruchteil des ganzen Kreisdiagramms macht C aus? (vollständig kürzen)',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, 'In einem Kreisdiagramm zu insgesamt ' + tot + ' Fragebögen hat „Sehr zufrieden“ einen Mittelpunktswinkel von ' + deg + ' °. Wie viele Fragebögen wählten „Sehr zufrieden“?',
        ans + ' Fragebögen', [deg + ' Fragebögen', (tot - ans) + ' Fragebögen', (ans * 2) + ' Fragebögen'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' Fragebögen.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, 'Ein Kreisdiagramm stellt 60 Blumentöpfe dar: 15 Rosen, 25 Tulpen und 20 Chrysanthemen. Wie groß muss der Mittelpunktswinkel für „Tulpen“ sein?',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, 'In einem Kreisdiagramm machen Geschichtenbücher 35% und Comics 25% aus. Welchen Bruchteil aller Bücher machen beide zusammen aus? (vollständig kürzen)',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, 'Was zeigt ein Kreisdiagramm hauptsächlich?',
        'Die Anteile der einzelnen Teile am Ganzen (in Prozent oder als Bruch)',
        ['Den täglichen Temperaturverlauf', 'Die genaue Körpergröße jeder einzelnen Person', 'Den Vergleich der Gesamtschülerzahl zweier Schulen'],
        'In einem Kreisdiagramm stellt der ganze Kreis das Ganze (100%) dar, sodass man auf einen Blick die Anteile der einzelnen Kategorien erkennt.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, 'Laut dem Kreisdiagramm unten fahren ' + part + ' Schüler mit der U-Bahn zur Schule. Wie viele Schüler hat die gesamte Klassenstufe?',
        tot + ' Personen', [(part * 3) + ' Personen', H.fmt(part * 0.25) + ' Personen', (tot + part) + ' Personen'],
        'Gesamtzahl rückwärts berechnen: Die U-Bahn macht 25% aus, das entspricht ' + part + ' Schülern, Gesamtzahl = ' + part + ' ÷ 25% = ' + tot + ' Schüler!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Zu Fuß', val: 40, txt: '40%' }, { name: 'U-Bahn', val: 25, txt: '25%' }, { name: 'Bus', val: 20, txt: '20%' }, { name: 'Schulbus', val: 15, txt: '15%' }]), trap: 'Gesamtzahl aus einem einzelnen Kreissektor berechnen' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, 'Im Kreisdiagramm unten sind es bei „Geschichtenbücher“ (45%) ' + diff + ' Schüler mehr als bei „Sachbücher“ (25%). Wie viele Schüler wurden insgesamt befragt?',
        tot + ' Personen', [(diff * 4) + ' Personen', (diff * 2) + ' Personen', (tot / 2) + ' Personen'],
        'Prozentunterschied = 45% − 25% = 20%, das entspricht ' + diff + ' Schülern; Gesamtzahl = ' + diff + ' ÷ 20% = ' + tot + ' Schüler!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Geschichtenbuch', val: 45, txt: '45%' }, { name: 'Sachbücher', val: 25, txt: '25%' }, { name: 'Comics', val: 20, txt: '20%' }, { name: 'Sonstiges', val: 10, txt: '10%' }]), trap: 'Gesamtzahl aus dem Unterschied zweier Sektoren berechnen' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'Das Kreisdiagramm von Schule A zeigt 60% Mädchen, das Kreisdiagramm von Schule B zeigt 50% Mädchen. ' + H.pick(H.NAMES) + ' behauptet: „Schule A hat auf jeden Fall mehr Mädchen als Schule B.“ Stimmt ihre Aussage?',
        'Nein, weil die jeweilige Gesamtschülerzahl von Schule A und Schule B unbekannt ist',
        ['Ja, weil 60% größer als 50% ist', 'Ja, weil beide Kreisdiagramme gleich groß sind', 'Nein, Schule B hat auf jeden Fall mehr Mädchen'],
        'Klassische Denkfalle! Hat Schule A insgesamt 100 Schüler (60 Mädchen) und Schule B 500 Schüler (250 Mädchen), hat Schule B sogar mehr Mädchen! Ohne die Gesamtzahl kann man die tatsächlichen Anzahlen nicht vergleichen.',
        { mode: 'mc', trap: 'Ohne Gesamtzahl keine absoluten Zahlen aus Prozenten vergleichen' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, 'Ein Kreisdiagramm wird durch einen Durchmesser in einen oberen und einen unteren Halbkreis halbiert. Der obere Halbkreis ist komplett „Essen“ (50%), der untere Halbkreis ist in „Verkehr (' + p + '%)“ und „Sparen“ unterteilt. Wie viel Prozent des Ganzen macht „Sparen“ aus?',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        'Der Durchmesser halbiert den Kreis, also macht der untere Halbkreis 50% aus. Daher ist Sparen = 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: 'Durchmesser halbiert den Kreis (versteckte 50%-Bedingung)' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, 'Ein Kreisdiagramm hat vier Teile: A macht 1/4 aus, B macht 35% aus, C hat einen Mittelpunktswinkel von 72° und D ist der Rest. Wie viel Prozent des Ganzen macht D aus?',
        '20%', ['25%', '18%', '30%'],
        'Alles einheitlich in Prozent umrechnen: A 1/4 = 25%, C 72° ÷ 360° = 20%; D = 100% − 25% − 35% − 20% = 20%!',
        { mode: 'mc', trap: 'Brüche, Prozente und Mittelpunktswinkel einheitlich umrechnen' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, 'In einem Kreisdiagramm macht „Schwimmen“ 20% aus und „Ballsport“ 35%. „Schwimmen“ haben ' + cntA + ' Schüler gewählt. Wie viele Schüler haben „Ballsport“ gewählt?',
        cntB + ' Personen', [(cntA * 5) + ' Personen', (cntA + 15) + ' Personen', (cntB + 10) + ' Personen'],
        'Zuerst Gesamtzahl berechnen: ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' Schüler; dann Ballsport: ' + (cntA * 5) + ' × 35% = ' + cntB + ' Kinder.',
        { mode: 'word', trap: 'Von Sektor A auf Sektor B schließen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'Papas Monatsgehalt beträgt ' + salary + ' €. Im Ausgaben-Kreisdiagramm entfallen 40% auf Miete, 30% auf Essen und 15% auf Sonstiges; der Rest wird gespart. Wie viel € spart Papa monatlich und wie groß ist der Mittelpunktswinkel des Spar-Sektors?',
        saveAmt + ' €, 54°', [(saveAmt * 2) + ' €, 108°', saveAmt + ' €, 15°', (salary * 0.25) + ' €, 90°'],
        'Sparen macht 100% − 40% − 30% − 15% = 15% aus; Sparbetrag = ' + salary + ' × 15% = ' + saveAmt + ' €; Mittelpunktswinkel = 360° × 15% = 54°.',
        { mode: 'word', trap: 'Doppelfrage zu Betrag und Mittelpunktswinkel' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'Schule A hat 400 Schüler, davon tragen laut Kreisdiagramm 35% eine Brille. Schule B hat 500 Schüler, davon tragen 30% eine Brille. Welche Schule hat mehr Brillenträger und um wie viele mehr?',
        'Schule B hat mehr, um 10 Schüler mehr', ['Schule A hat mehr, um 5 Schüler mehr', 'Schule A hat mehr, um 20 Schüler mehr', 'Beide Schulen haben gleich viele'],
        'Schule A: 400 × 35% = 140 Schüler; Schule B: 500 × 30% = 150 Schüler. Obwohl Schule B einen kleineren Prozentsatz hat, gibt es wegen der größeren Gesamtzahl tatsächlich 10 Brillenträger mehr!',
        { mode: 'word', trap: 'Zwei Kreisdiagramme über die Gesamtzahl vergleichen' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, 'Schau dir das Säulendiagramm zu den Verkaufszahlen unten an: Marke A wirkt viel höher als Marke B. Was ist an diesem Diagramm „irreführend“?',
        'Die Hochachse beginnt nicht bei 0 (sondern bei 90) und übertreibt so den Unterschied',
        ['Es fehlen die Zahlenbeschriftungen', 'Die Farben der Säulen sind zu grell', 'Es gibt zu wenige Kategorien auf der Rechtsachse'],
        'Die Hochachse beginnt bei 90, wodurch 98 und 92 (tatsächlicher Unterschied nur 6) optisch wie das 4-Fache wirken!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Marke A', 'Marke B', 'Marke C'], [98, 92, 95], 90, 100, 'Zufriedenheit') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, 'Die Schule möchte die gesamten Spendenbeträge der fünf Klassen 6A bis 6E vergleichen. Welches Diagramm eignet sich am besten?',
        'Säulendiagramm', ['Liniendiagramm', 'Kreisdiagramm', 'Bilddiagramm (kann keine genauen Beträge zeigen)'],
        'Ein Säulendiagramm eignet sich am besten, um die konkreten Werte verschiedener einzelner Kategorien klar zu vergleichen.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, 'Der Wetterdienst möchte den Verlauf der Durchschnittstemperaturen in Hongkong von Januar bis Dezember darstellen. Welches Diagramm eignet sich am besten?',
        'Liniendiagramm', ['Kreisdiagramm', 'Gruppiertes Säulendiagramm', 'Bilddiagramm'],
        'Um steigende oder fallende Verläufe über die Zeit zu zeigen, wählt man am besten ein Liniendiagramm.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'Papa möchte auf einen Blick sehen, wie viel Prozent seines monatlichen Gesamteinkommens auf Miete, Essen, Verkehr und Sparen entfallen. Welches Diagramm eignet sich am besten?',
        'Kreisdiagramm', ['Liniendiagramm', 'Bilddiagramm', 'Histogramm'],
        'Ein Kreisdiagramm dient speziell dazu, die prozentuale Verteilung der Teile am Ganzen (100%) darzustellen.', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, 'Die Schule möchte im selben Diagramm die Teilnehmerzahlen von „Jungen“ und „Mädchen“ der Klassen 1 bis 6 an Arbeitsgemeinschaften vergleichen. Was eignet sich am besten?',
        'Gruppiertes Säulendiagramm', ['Einfaches Liniendiagramm', 'Kreisdiagramm', 'Einfaches Bilddiagramm'],
        'Ein gruppiertes Säulendiagramm kann für jede Klassenstufe die Werte von Jungen und Mädchen nebeneinander darstellen und erleichtert so den Vergleich.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, 'Schau dir das Säulendiagramm unten an, dessen Hochachse bei 100 beginnt: Um wie viele Stück unterscheiden sich die tatsächlichen Verkäufe von Laden A und Laden B nur?',
        (v1 - v2) + ' Stück', [v1 + ' Stück', ((v1 - v2) * 3) + ' Stück', '100 Stück'],
        'Lass dich nicht vom Höhenunterschied der Säulen täuschen! Lies direkt die tatsächlichen Werte ab: ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' Stück.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['Filiale A', 'Filiale B', 'Laden C'], [v1, v2, v2 + 2], 100, 112, 'Verkäufe (Stück)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'In einem Werbe-Bilddiagramm ist das Autosymbol für „unsere Verkäufe“ doppelt so groß gezeichnet wie für „Konkurrenz“, daneben steht aber nur „Jedes Auto steht für 100 Fahrzeuge“. Was ist das Problem an dieser Darstellung?',
        'Die Symbole sind unterschiedlich groß und blähen die eigenen Verkäufe optisch in der Fläche auf',
        ['100 Fahrzeuge pro Auto sind zu viel', 'Sie sollten waagerecht angeordnet werden', 'Das Autosymbol ist zu kompliziert'],
        'In einem Bilddiagramm müssen alle Symbole exakt gleich groß sein, sonst entsteht der falsche Eindruck, ein größeres Symbol stehe für eine größere Anzahl.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, 'Eine Werbung stellt ein Kreisdiagramm gekippt im 3D-Effekt dar und setzt den Sektor des eigenen Produkts ganz nach vorne. Welche optische Täuschung entsteht dadurch?',
        'Der vordere Sektor wirkt optisch größer und erscheint anteilig größer, als er tatsächlich ist',
        ['Die Summe der Prozente wird größer als 100%', 'Der Mittelpunktswinkel lässt sich nicht mehr messen', 'Es gibt keinerlei Täuschung'],
        'Die 3D-Perspektive lässt den vorderen Sektor dicker und flächenmäßig größer erscheinen; dies wird in der Werbung oft genutzt, um Marktanteile zu übertreiben.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'Auf der Rechtsachse eines Liniendiagramms stehen in gleichen Abständen „2015, 2020, 2021, 2022“. Was ist das Problem an dieser Beschriftung?',
        'Die Zeitabstände auf der Rechtsachse sind ungleichmäßig (erst 5 Jahre, dann 1 Jahr), was die Steigung verzerrt',
        ['Es sind zu wenige Jahre für ein Liniendiagramm', 'Die Jahre sollten rückwärts ab 2022 geordnet sein', 'Alles ist völlig richtig und problemlos'],
        'Die Rechtsachse eines Liniendiagramms muss gleichmäßige Zeitabstände haben, sonst zeigt die Steigung das Wachstumstempo nicht wahrheitsgetreu.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'Ein gruppiertes Säulendiagramm zeigt blaue und rote Säulen, aber es fehlen sowohl die „Legende“ als auch die Einheit an der Hochachse. Welches Problem hat der Leser?',
        'Man erkennt weder, wofür die blauen und roten Säulen stehen, noch die tatsächliche Einheit der Daten',
        ['Man kann nicht erkennen, welche Säule höher ist', 'Die Breite der Säulen ist sicher falsch', 'Man kann keinen Taschenrechner benutzen'],
        'Ein vollständiges Diagramm braucht einen Titel, Achsenbeschriftungen (mit Einheit) und bei mehreren Datengruppen eine Legende.', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, 'Um die jährlichen Besucherzahlen von fünf großen Freizeitattraktionen in Hongkong (zwischen 120 000 und 480 000) darzustellen, eignet sich am besten:',
        'Ein Säulendiagramm, bei dem ein Kästchen für 50 000 oder 100 000 steht', ['Ein Bilddiagramm, bei dem ein Symbol für 1 Person steht', 'Ein Säulendiagramm, bei dem ein Kästchen für 10 Personen steht', 'Ein Kreisdiagramm ohne Skala'],
        'Bei großen Zahlen sollte ein Säulendiagramm mit passendem Maßstab (z. B. ein Kästchen = 50 000 Personen) verwendet werden.', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'Auf der Hochachse eines Säulendiagramms stehen von unten nach oben in gleichen Abständen „0, 10, 20, 50, 100“. Was ist an diesem Diagramm falsch?',
        'Die Abstände auf der Hochachse stehen für unterschiedliche Werte (ungleichmäßige Skala)',
        ['Die Hochachse sollte nicht bei 0 beginnen', 'Der größte Wert darf nicht über 50 liegen', 'Auf der Rechtsachse steht keine 0'],
        'Jeder gleiche Abschnitt auf der Hochachse muss denselben Wert darstellen (z. B. immer 20), sonst wird das Längenverhältnis der Säulen völlig verzerrt.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, 'Schau dir das Säulendiagramm unten an, dessen Hochachse bei 80 beginnt: Die Säule von Marke A (96 Punkte) ist „4-mal“ so hoch wie die von Marke B (84 Punkte). Um wie viel Prozent liegt Marke A tatsächlich über Marke B? (auf ganze Prozent runden)',
        'Etwa 14% (tatsächlich nur 12 Punkte mehr)', ['300% (das 4-Fache)', '400%', '12%'],
        'Optische Falle! Säulenhöhe 16 vs. 4 Kästchen (wirkt wie 4-mal so groß), aber die wahren Werte sind 96 vs. 84: höher um (96 − 84) ÷ 84 × 100% ≈ 14.3%!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Marke A', 'Marke B', 'Marke C'], [96, 84, 88], 80, 100, 'Bewertung'), trap: 'Abgeschnittene Hochachse: optisches Vielfaches vs. tatsächlicher Zuwachs' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'Der Gewinn einer Firma ist in diesem Jahr doppelt so hoch wie im Vorjahr. Auf einem Plakat ist als Gewinn ein Quadrat gezeichnet, dessen Seitenlänge doppelt so lang ist wie im Vorjahr. Auf das Wievielfache wird der Gewinn dadurch in der Fläche übertrieben?',
        '4-mal', ['2-mal', '3-mal', 'Das 8-Fache'],
        'Verdoppelt man die Seitenlänge, vergrößert sich der Flächeninhalt um 2 × 2 = 4-mal! Vergrößert man ein Symbol, statt mehr Symbole zu zeichnen, übertreibt man das Vielfache stark.',
        { mode: 'mc', trap: 'Verdopplung von Länge und Breite vervierfacht die Fläche' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, 'Eine Zeitung druckt die Verkaufs-Liniendiagramme von Laden A und Laden B nebeneinander: Bei A steht ein Kästchen auf der Hochachse für 10 Stück, bei B für 100 Stück. Beide Linien steigen optisch gleich steil. Welcher Laden wächst schneller?',
        'Laden B wächst viel schneller (pro Kästchen 10-mal so viel wie Laden A)',
        ['Beide Läden wachsen genau gleich schnell', 'Laden A wächst schneller', 'Nicht vergleichbar'],
        'Beim Vergleich zweier Diagramme immer zuerst die Skalen der Hochachsen prüfen! Bei gleicher Steigung ist der tatsächliche Zuwachs bei Laden B (100 Stück pro Kästchen) 10-mal so groß wie bei Laden A (10 Stück pro Kästchen)!',
        { mode: 'mc', trap: 'Unterschiedliche Hochachsen-Skalen: Steigungen nicht direkt vergleichbar' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, 'Die Werbung für eine neue Limonade behauptet: „Bis zu 80% der Bürger trinken am liebsten unsere Marke!“ Im Kleingedruckten steht, dass nur 5 Personen befragt wurden (davon 4 Mitarbeiter der Firma). Welches große Problem hat diese Umfrage?',
        'Die Stichprobe ist viel zu klein und einseitig ausgewählt; sie ist nicht repräsentativ für alle Bürger',
        ['4 ÷ 5 ergibt nicht 80%', 'Man sollte das Ergebnis nicht in Prozent angeben', 'Es würde reichen, 6 Personen zu befragen'],
        'Rechnerisch stimmt 4/5 = 80%, aber nur 5 Befragte und eigene Mitarbeiter als Stichprobe sind nicht repräsentativ – eine typische irreführende Statistik!',
        { mode: 'mc', trap: 'Irreführung durch zu kleine und einseitige Stichprobe' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, 'Bei einer Hobby-Umfrage mit „Mehrfachauswahl“ gaben 60% Lesen, 55% Sport und 45% Musik an (Summe 160%). Warum „darf“ man diese Daten nicht als Kreisdiagramm darstellen?',
        'Weil die Summe bei Mehrfachauswahl über 100% liegt; in einem Kreisdiagramm müssen die Sektoren zusammen genau 100% ergeben',
        ['Weil es nicht mehr als 4 Kategorien sind', 'Weil Prozentsätze nicht größer als 50% sein dürfen', 'Weil man zuerst alles durch 2 teilen müsste'],
        'Ein Kreisdiagramm passt nur zu Einzelauswahl-Daten, die sich ausschließen und zusammen 100% ergeben; für Mehrfachauswahl nutzt man ein Säulendiagramm!',
        { mode: 'mc', trap: 'Bei Mehrfachauswahl (Summe über 100%) kein Kreisdiagramm zeichnen' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, 'Wie korrigiert man ein irreführendes Säulendiagramm, dessen Hochachse bei 50 beginnt, am direktesten zu einem „sachlichen, nicht irreführenden“ Diagramm?',
        'Die Hochachse bei 0 beginnen lassen und eine gleichmäßige Skala verwenden',
        ['Alle Säulen in derselben Farbe anmalen', 'Rechtsachse und Hochachse vertauschen', 'Die Säule mit dem kleinsten Wert weglassen'],
        'Ein Säulendiagramm muss die Zahlenverhältnisse genau durch die Säulenlänge darstellen; die Hochachse muss bei 0 beginnen und gleichmäßige Abstände haben.',
        { mode: 'mc', trap: 'Irreführendes Diagramm mit abgeschnittener Hochachse korrigieren' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'Eine Nachhilfeschule wirbt mit dem Säulendiagramm unten: „Mit diesem Lehrmaterial haben sich die Ergebnisse verdreifacht!“. Erkläre anhand der tatsächlichen Daten (vorher 82 Punkte, jetzt 88 Punkte), warum die Werbung irreführend ist, und berechne die tatsächliche Verbesserung in Punkten.',
        'Die Hochachse beginnt bei 80 und übertreibt die Höhe; tatsächlich stieg der Wert nur um 6 Punkte (ca. 7.3%).',
        ['Die Skala der Hochachse ist völlig korrekt, es hat sich wirklich verdreifacht.', 'Tatsächlich stieg der Wert um 24 Punkte.', 'Die Zeitabstände auf der Querachse sind falsch, tatsächlich sank der Wert um 6 Punkte.'],
        'Die Säule wächst von 2 auf 8 Kästchen und wirkt 4-mal so groß, doch das liegt nur am Start bei 80; der echte Anstieg beträgt nur 88 − 82 = 6 Punkte (6 ÷ 82 ≈ 7.3%).',
        { mode: 'word', svg: H.SVG.misleadingBar(['Vorher', 'Nachher', 'Ziel'], [82, 88, 90], 80, 92, 'Durchschnitt'), trap: 'Werbeübertreibung mit echten Daten entlarven' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, 'Ordne den drei Erhebungen der Reihe nach das passendste Diagramm zu (nur alles richtig gibt Punkte): (A) Entwicklung der jährlichen Absolventenzahl unserer Schule in den letzten 10 Jahren; (B) Prozentualer Anteil der diesjährigen Sechstklässler nach weiterführenden Schulbezirken; (C) Ausgeliehene Bücher von Jungen und Mädchen in vier Klassen der 6. Stufe.',
        '(A) Liniendiagramm, (B) Kreisdiagramm, (C) Gruppiertes Säulendiagramm',
        ['(A) Säulendiagramm, (B) Liniendiagramm, (C) Kreisdiagramm', '(A) Kreisdiagramm, (B) Säulendiagramm, (C) Liniendiagramm', '(A) Liniendiagramm, (B) Gruppiertes Säulendiagramm, (C) Kreisdiagramm'],
        'Zeitlicher Verlauf → Liniendiagramm; Anteil am Ganzen in Prozent → Kreisdiagramm; Doppelvergleich Jungen/Mädchen über Gruppen → Gruppiertes Säulendiagramm.',
        { mode: 'mc', trap: 'Zuordnung der drei Diagrammtypen (nur alles richtig gibt Punkte)' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
