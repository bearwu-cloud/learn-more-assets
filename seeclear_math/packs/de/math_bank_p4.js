(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['de']=r.LM_MATH_BANKS_BY_LANG['de']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Länge ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">Ausschnittbreite ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">Tiefe ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || 'Mitte', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Norden</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Anzahl') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'Rechne zuerst ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ', dann hängt man 1 Null an das Produkt an und erhält ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        'Schriftliche Zerlegung: ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + '; addiert ergibt das ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', plus ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ', ergibt zusammen ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        'Die Zehnerstelle ist 0; 0 mal jede Zahl ist 0, vergiss den Übertrag von den Einern nicht: ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'Rechne zuerst ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ', dann hängt man 2 Nullen an und erhält ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, 'Welche der folgenden Zahlen liegt am nächsten am Schätzwert von „ ' + a + ' × ' + b + ' “?',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', geschätzt ungefähr ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, 'Wenn man „ ' + a + ' × ' + b + ' “ schriftlich berechnet und die Zehnerziffer „ ' + tens + ' “ des zweiten Faktors mit ' + a + ' multipliziert, welche Aufgabe rechnet man dabei eigentlich?',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        'Auf der Zehnerstelle des zweiten Faktors steht ' + tens + ' steht für ' + (tens * 10) + ', daher ist das zweite Teilprodukt ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'Rechentrick: ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'Rechne zuerst ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', dann mal ' + pack[2] + ' ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, 'Die Schule hat ' + q + ' Sets ' + item + ', jedes Set kostet ' + p + ' Dollar. Wie viele Dollar muss man insgesamt bezahlen?',
        tot + ' Euro', [(tot + p) + ' Euro', (tot - q) + ' Euro', (p + q) + ' Euro'],
        'Gesamtpreis = ' + p + ' × ' + q + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, 'In der Aula stehen ' + rows + ' Reihen Stühle, in jeder Reihe stehen ' + seats + ' Stühle. Wie viele Stühle stehen insgesamt in der Aula?',
        tot + ' Aufkleber', [(rows + seats) + ' Aufkleber', (tot + seats) + ' Aufkleber', (tot - rows) + ' Aufkleber'],
        'Gesamtanzahl = ' + seats + ' × ' + rows + ' = ' + tot + ' Stück.', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'Wie viele Stellen kann das Produkt haben, wenn man eine beliebige „zweistellige Zahl“ mit einer anderen „zweistelligen Zahl“ multipliziert?',
        'dreistellig oder vierstellig', ['immer dreistellig', 'immer vierstellig', 'zweistellig oder dreistellig'],
        'Kleinstes Produkt: 10 × 10 = 100 (dreistellig); größtes Produkt: 99 × 99 = 9801 (vierstellig). Das Produkt kann also nur dreistellig oder vierstellig sein.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, 'Berechne mit dem Malkreuz (4-Felder-Zerlegung) ' + a + ' × ' + b + ', indem du ' + a + ' zerlegst in (' + a1 + ' + ' + a2 + ') und ' + b + ' zerlegst in (' + b1 + ' + ' + b2 + '). Wie groß ist die Summe der vier Felder (das Gesamtprodukt)?',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        'Die vier Felder sind ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' (vergiss die beiden gemischten Felder nicht!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3', '1000'],
        [50, 60, '3', '3000'],
        [125, 80, '4 Zahlen', '10000'],
        [250, 40, '4 Zahlen', '10000']
      ]);
      return H.mkQ(2, 'In der Rechnung „ ' + pack[0] + ' × ' + pack[1] + ' “: Wie viele „0“ stehen am Ende des Produkts insgesamt? (Achtung: Beim Multiplizieren können zusätzliche Nullen entstehen!)',
        pack[2], ['1 Münze', '2 Münzen', '5 Zahlen'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', am Ende stehen insgesamt ' + pack[2] + ' Nullen (zähle nicht nur die ursprünglichen Nullen der beiden Faktoren!).',
        { mode: 'mc', trap: 'Zusätzliche Endnullen durch Multiplikation der Faktoren' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' Jeden Tag werden ' + perDay + ' chinesische Schriftzeichen geübt, ' + weeks + ' Wochen lang ohne Pause. Wie viele Zeichen werden insgesamt geschrieben?',
        tot + ' Stück', [(perDay * weeks) + ' Stück', (perDay * weeks * 5) + ' Stück', (tot + perDay) + ' Stück'],
        '1 Woche = 7 Tage, ' + weeks + ' Wochen = ' + days + ' Tage; insgesamt ' + perDay + ' × ' + days + ' = ' + tot + ' Zeichen.',
        { mode: 'fill', trap: 'Versteckte Angabe (1 Woche = 7 Tage)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['Eiertörtchen', 'Brot', 'Apfel', 'Orange']);
      return H.mkQ(2, 'Wie viele gerade Seiten hat ein ' + snack + ' kostet ' + price + ' €. Tante Lisa kauft „eineinhalb Dutzend“. Wie viel Euro muss sie insgesamt bezahlen?',
        ans + ' Euro', [(price * 12) + ' Euro', (price * 6) + ' Euro', (price * 15) + ' Euro'],
        '„Eineinhalb Dutzend“ = 12 + 6 = 18 Stück; Gesamtpreis = ' + price + ' × 18 = ' + ans + ' €.',
        { mode: 'fill', trap: 'Versteckte Angabe (eineinhalb Dutzend = 18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'Lukas\' Zuhause ist ' + dist + ' m von der Schule entfernt. Er geht jeden Tag zu Fuß zur Schule und wieder heim („Hin- und Rückweg“). Wie viele Meter geht er an ' + days + ' Schultagen insgesamt?',
        ans + ' m', [(dist * days) + ' m', (ans + dist) + ' m', (dist * 4 * days) + ' m'],
        'Tägliche Strecke (hin und zurück) = ' + dist + ' × 2 = ' + (dist * 2) + ' m; ' + days + ' Tage insgesamt = ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' m (vergiss nicht, mit 2 zu multiplizieren!).',
        { mode: 'fill', trap: 'Bei Hin- und Rückweg vergessen, mit 2 zu multiplizieren' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, 'In einer Buchhandlung kostet ein Lexikon ' + pBook + ' € und ein Schulranzen ' + pBag + ' €. Die Bibliothek kauft nur ' + books + ' Lexika. Wie viel Euro muss sie insgesamt bezahlen?',
        ans + ' Euro', [(ans + pBag) + ' Euro', (books * pBag) + ' Euro', (books * (pBook + pBag)) + ' Euro'],
        'Der Preis des Schulranzens ist eine überflüssige Angabe, Gesamtpreis = ' + pBook + ' × ' + books + ' = ' + ans + ' €.',
        { mode: 'fill', trap: 'Ablenkung durch überflüssige Angaben' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'Mia rechnet „ ' + a + ' × 12“, liest aber versehentlich 21 statt 12. Um wie viel ist ihr Ergebnis größer als die richtige Antwort?',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        'Es wurden (21 − 12) = 9-mal ' + a + ' zu viel gerechnet, das Ergebnis ist also um ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: 'Faktor falsch abgelesen und Unterschied berechnen' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Im Freizeitpark kostet eine Eintrittskarte für Erwachsene ' + pAdult + ' € und für Kinder ' + pKid + ' €. 2 Lehrkräfte begleiten ' + name + ' und ' + friends + ' Kinder in den Freizeitpark. Wie viel Euro kosten die Eintrittskarten für alle zusammen?',
        tot + ' Euro', [(friends * pKid + adults * pAdult) + ' Euro', (kids * pKid) + ' Euro', ((kids + adults) * pKid) + ' Euro'],
        'Gesamtanzahl der Kinder = ' + name + ' (1 Person) + ' + friends + ' Mitschüler = ' + kids + ' Kinder! Rechenweg: ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' €.',
        { mode: 'word', trap: 'Hauptperson und N Mitschüler (Hauptperson +1 vergessen)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(Knobelaufgabe) Bilde aus den Zahlenkarten „ ' + pack[0] + ' “ (jede genau einmal verwenden) zwei zweistellige Zahlen zum Multiplizieren. Wie groß ist das „größtmögliche Produkt“?',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        'Die beiden größten Ziffern kommen an die Zehnerstelle, und je näher die beiden Zahlen beieinander liegen, desto größer ist das Produkt: ' + bestExpr + ' = ' + best + ' (vergleiche beide Paare mit vertauschten Einern: ' + pack[2] + ' und ' + pack[3] + ', nimm das größere Produkt ' + best + ')。',
        { mode: 'word', trap: 'Für das größte Produkt muss der Unterschied der beiden Zahlen möglichst klein sein' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'Bei Dividend und Divisor jeweils eine 0 am Ende streichen: ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ', also ist der Quotient ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        'Zerlege ' + d + ' auf den nächsten Zehner runden, um das Ergebnis zu schätzen, Probe: ' + d + ' × ' + q + ' = ' + n + ', der Quotient ist ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'Zuerst die ersten beiden Ziffern durch ' + d + ' teilen für die Zehnerstelle, dann die Einerstelle herunterholen und weiterrechnen: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' = (Quotient und Rest angeben)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', Rest = ' + n + ' − ' + (d * q) + ' = ' + r + ' (der Rest muss kleiner sein als der Divisor ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, 'Rechne: ' + n + ' ÷ ' + d + ' = (Achtung: Wenn die Einerstelle im Ergebnis nicht reicht, 0 ergänzen!)',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Nach der Zehnerstelle ' + (q / 10) + ' ist der Rest bei den Einern ' + r + ' kleiner als der Divisor ' + d + ' , daher muss an der Einerstelle eine 0 ergänzt werden: ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, 'Bestimme ohne schriftliches Rechnen, wie viele Stellen der Quotient von „ ' + n + ' ÷ ' + d + ' “ hat:',
        'Einstellig', ['Zweistellig', 'Dreistellig', 'Vierstellig'],
        'Die ersten beiden Ziffern des Dividenden ' + Math.floor(n / 10) + ' ist kleiner als der Divisor ' + d + ' sind für die Zehnerstelle zu klein, daher ist das Ergebnis einstellig.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'Beim Teilen durch „ ' + d + ' “ rundet man ' + d + ' oft auf ' + (Math.floor(d / 10) * 10) + ' ab, um zu schätzen. Was tun, wenn Schätzzahl × Divisor größer als der Dividend ist?',
        'Die geschätzte Zahl um 1 verkleinern', ['Die geschätzte Zahl um 1 vergrößern', 'Den Rest zum Ergebnis addieren', 'Aufrunden und neu rechnen'],
        'Durch das Abrunden wurde der Divisor kleiner geschätzt, sodass die Schätzzahl zu groß sein kann; ist das Produkt zu groß, verringert man sie um 1.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'Eine Zahl geteilt durch ' + d + ', der Quotient ist ' + q + ', der Rest ist ' + r + '. Wie groß ist der Dividend?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'Dividend = Divisor × Quotient + Rest = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, 'In der Aufgabe „□ ÷ ' + d + ' = 15 Rest ★“: Wie groß darf der Rest ★ höchstens sein?',
        String(d - 1), [String(d), String(d + 1), '14'],
        'Der Rest muss kleiner als der Divisor sein, also größter Rest = Divisor - 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, 'Eine Bäckerei hat ' + tot + ' Mondkuchen gebacken. Jeweils ' + perBox + ' Stück werden in eine Schachtel gepackt. Wie viele volle Schachteln ergeben sich genau?',
        boxes + ' Päckchen', [(boxes + 1) + ' Päckchen', (boxes - 1) + ' Päckchen', (boxes + 10) + ' Päckchen'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' Schachteln.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'Herr Weber kaufte ' + qty + ' Stück ' + item + ' und bezahlte insgesamt ' + tot + ' Euro. Durchschnittspreis pro ' + item + '?',
        price + ' Euro', [(price + 2) + ' Euro', (price - 2) + ' Euro', (qty) + ' Euro'],
        'Stückpreis = ' + tot + ' ÷ ' + qty + ' = ' + price + ' €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, 'Am Schulausflug nehmen insgesamt ' + people + ' Personen (Lehrkräfte und Kinder) teil. Ein Reisebus fasst höchstens ' + cap + ' Personen. Wie viele Reisebusse müssen mindestens gemietet werden?',
        need + ' Taxis', [full + ' Taxis', (need + 1) + ' Taxis', rem + ' Taxis'],
        people + ' ÷ ' + cap + ' = ' + full + ' (Taxis) … ' + rem + ' (Personen); für die restlichen ' + rem + ' Restpersonen wird 1 weiterer Bus benötigt (Aufrunden), insgesamt ' + full + ' + 1 = ' + need + ' Busse.',
        { mode: 'fill', trap: 'Restlogik: Aufrunden (mindestens benötigt)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, 'Preis pro ' + item + ' kostet ' + price + ' Euro. Für das Sportfest beträgt das Budget ' + budget + ' Euro. Höchstmögliche Anzahl an ' + item + '?',
        q + ' Stück', [(q + 1) + ' Stück', rem + ' Stück', (q - 1) + ' Stück'],
        budget + ' ÷ ' + price + ' = ' + q + ' (Stück) Rest ' + rem + ' (Euro); das Restgeld reicht nicht für ein weiteres Stück (Abrunden), also höchstens ' + q + ' Stück.',
        { mode: 'fill', trap: 'Rest-Logik: Abrunden (höchstens kaufbar)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'Berechne vorteilhaft „ ' + n + ' ÷ ' + d + ' “. Wie lauten Quotient und Rest? (Vorsicht beim Rest!)',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'Streicht man bei Dividend und Divisor jeweils eine 0, bleibt der Quotient gleich (weiterhin ' + q + '), aber der Rest wurde um das 10-Fache verkleinert und braucht eine 0 zurück, also ist der Rest ' + r + ' (nicht ' + (r / 10) + '!)。',
        { mode: 'mc', trap: 'Nach Nullstreichen beim konstanten Quotienten vergessen, beim Rest eine Null anzuhängen' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'Eine Bäckerei hat ' + tot + ' Kekse gebacken. Jeweils ' + box + ' Stück füllen eine Dose. Wie viele Kekse müssen mindestens noch gebacken werden, damit alle Dosen ohne Rest genau voll sind?',
        need + ' Stück', [rem + ' Stück', (full + 1) + ' Stück', (box + rem) + ' Stück'],
        tot + ' ÷ ' + box + ' = ' + full + ' (Dosen) Rest ' + rem + ' (Stück); in der letzten Dose fehlen noch ' + box + ' − ' + rem + ' = ' + need + ' Stück.',
        { mode: 'fill', trap: 'Rest ergänzen (Divisor minus Rest)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, 'Damit das Ergebnis bei der dreistelligen Zahl „□ ' + mid + '8 ÷ ' + d + ' “【zweistellig】ist, welche Ziffer muss mindestens in das Kästchen □?',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        'Für ein zweistelliges Ergebnis müssen die ersten beiden Ziffern „□ ' + mid + ' “ größer oder gleich ' + d + ' sein. Mit ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' reicht es nicht zum Teilen, daher mindestens ' + minDigit + '!',
        { mode: 'fill', trap: 'Beim Grenzwert der Stellenzahl den Einervergleich vergessen' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, 'In der Schulbibliothek gibt es ' + a + ' Geschichtenbücher, das sind genau ' + k + ' -mal so viele wie Nachschlagewerke. Wie viele Nachschlagewerke gibt es?',
        b + ' Bücher', [(a * k) + ' Bücher', (a - k) + ' Bücher', (b + 2) + ' Bücher'],
        'Es gibt ' + k + ' -mal so viele Geschichtenbücher wie Nachschlagewerke; für die kleinere Anzahl teilt man: ' + a + ' ÷ ' + k + ' = ' + b + ' Bücher.',
        { mode: 'fill', trap: 'Bei umgekehrter Vielfachen-Aufgabe fälschlich multipliziert' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Ein Bauernhof hat geerntet: ' + tot + ' Orangen. Jeweils ' + perBox + ' Stück pro Kiste (Preis pro Kiste: ' + pBox + ' Euro). Die restlichen Orangen werden einzeln verkauft (Preis pro Stück: ' + pOne + ' Euro). Wie viele Euro werden insgesamt eingenommen?',
        rev + ' Euro', [(boxes * pBox) + ' Euro', ((boxes + 1) * pBox) + ' Euro', (tot * pOne) + ' Euro'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (Kisten) Rest ' + rem + ' (Stück); Gesamteinnahmen = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' €.',
        { mode: 'word', trap: 'Rest neu aufteilen und Gesamteinnahmen berechnen' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Supermarkt A verkauft ' + n1 + ' Packungen Milch für insgesamt ' + tot1 + ' Euro, Supermarkt B verkauft ' + n2 + ' Packungen derselben Milch für insgesamt ' + tot2 + ' Euro. In welchem Supermarkt ist eine Packung im Durchschnitt günstiger und um wie viele Euro pro Packung?',
        'Supermarkt B, 2 Euro günstiger pro Packung', ['Supermarkt A, 2 Euro günstiger pro Packung', 'Supermarkt B, 4 Euro günstiger pro Packung', 'Beide kosten gleich viel'],
        'Supermarkt A pro Packung = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' Euro; Supermarkt B pro Packung = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' Euro; Supermarkt B ist pro Packung günstiger um ' + p1 + ' − ' + p2 + ' = 2 Euro.',
        { mode: 'word', trap: 'Beim Stückpreisvergleich nicht direkt die Gesamtpreise vergleichen' });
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
      return H.mkQ(1, n + ' : Wie lautet das ' + k + ' . Vielfache?',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        'Das ' + k + ' . Vielfache = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, 'Nenne alle Teiler von ' + pack[0] + ' (nur vollständig richtig zählt):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Finde paarweise (wie ein Regenbogen) alle Zahlen, die ' + pack[0] + ' ohne Rest teilen, und vergiss 1 und die Zahl selbst nicht: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, 'Die Ziffer ' + n + ' : Wie viele verschiedene Teiler gibt es?',
        fs.length + ' Stück', [(fs.length - 1) + ' Stück', (fs.length + 1) + ' Stück', (fs.length - 2) + ' Stück'],
        n + ' hat die Teiler ' + fs.join(', ') + ', insgesamt ' + fs.length + ' Stück.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, 'Welche der folgenden Zahlen ist von ' + n + ' ein Vielfaches?',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ', ohne Rest, also ' + good + ' ist ' + n + ' gegenüber ein Vielfaches.', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, 'Welche der folgenden Zahlen ist von ' + n + ' ein Teiler?',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (ohne Rest), also ' + good + ' ist ' + n + ' gegenüber ein Teiler.', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, 'Die Zahl ' + n + ' : Was sind ihr „größter Teiler“ und ihr „kleinstes Vielfaches“?',
        'Alle sind ' + n, ['1 und ' + n, n + ' und ' + (2 * n), '1 und ' + (2 * n)],
        'Bei jeder natürlichen Zahl ist der kleinste Teiler 1 und der größte Teiler sie selbst (' + n + '); das kleinste Vielfache ist ebenfalls sie selbst (' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, 'Weil ' + a + ' × ' + b + ' = ' + prod + ', welche der folgenden Aussagen ist „richtig“?',
        prod + ' ist ' + a + ' gegenüber ein Vielfaches, ' + a + ' ist ' + prod + ' gegenüber ein Teiler',
        [a + ' ist ' + prod + ' gegenüber ein Vielfaches, ' + prod + ' ist ' + a + ' gegenüber ein Teiler',
         prod + ' ist ' + a + ' und ' + b + ' gegenüber ein Teiler',
         a + ' ist ' + b + ' gegenüber ein Vielfaches'],
        'Merksatz: „Die größere Zahl ist das Vielfache der kleineren Zahl, die kleinere Zahl ist der Teiler der größeren Zahl.“', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, 'Welche der folgenden Zahlen ist ein Vielfaches von 2 (gerade Zahl)?',
        String(even), [String(odd1), String(odd2), String(odd3)],
        'Zahlen mit der Einerziffer 0, 2, 4, 6 oder 8 sind Vielfache von 2; nur ' + even + ' trifft zu.', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, 'Welche der folgenden Zahlen ist „durch 5 teilbar“?',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        'Zahlen mit der Einerziffer 0 oder 5 sind Vielfache von 5, ' + good + ' trifft zu.', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'Bestimme ohne Teilen mithilfe der Quersumme, welche der folgenden Zahlen ein „Vielfaches von 3“ ist.',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        'Ist die Quersumme (Summe aller Ziffern) durch 3 teilbar, so ist die Zahl ein Vielfaches von 3: ' + good + ' : Die Quersumme ist durch 3 teilbar.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, 'Zwischen 1 und ' + limit + ' gibt es insgesamt wie viele ' + n + ' ein Vielfaches?',
        cnt + ' Stück', [(cnt - 1) + ' Stück', (cnt + 1) + ' Stück', (cnt + 2) + ' Stück'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ', also insgesamt ' + cnt + ' Stück.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, 'Zerlege ' + n + ' gleiche quadratische Kärtchen werden lückenlos zu einem Rechteck zusammengelegt (Drehungen wie 2×6 und 6×2 zählen als gleich). Wie viele verschiedene Möglichkeiten gibt es?',
        pairs + ' Möglichkeiten', [(pairs * 2) + ' Möglichkeiten', (pairs + 1) + ' Möglichkeiten', (pairs - 1) + ' Möglichkeiten'],
        'Die Anzahl der Möglichkeiten entspricht der Anzahl der Teilerpaare von ' + n + ' (insgesamt ' + getFactors(n).length + ' Teiler, bilden ' + pairs + ' Paare), also ' + pairs + ' Möglichkeiten.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'Eine Geheimzahl ist gleichzeitig ein Teiler von ' + k + ' und ein Vielfaches von ' + k + ' . Wie lautet diese Geheimzahl?',
        String(k), ['1', String(2 * k), String(k * k)],
        'Der größte Teiler und das kleinste Vielfache einer Zahl sind jeweils die Zahl selbst; beides erfüllt also nur ' + k + '!',
        { mode: 'fill', trap: 'Größter Teiler gleich kleinstes Vielfaches' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, 'Die Zahl ' + n + ' : Wie viele verschiedene Teiler hat diese Zahl? (Achtung bei der doppelt vorkommenden ' + s + ' × ' + s + '!)',
        fs.length + ' Stück', [(fs.length + 1) + ' Stück', (fs.length - 1) + ' Stück', (fs.length + 2) + ' Stück'],
        n + ' : Teiler: ' + fs.join(', ') + '. Da ' + s + ' × ' + s + ' = ' + n + '，' + s + ' nur einmal gezählt wird, gibt es eine ungerade Anzahl (' + fs.length + ' ) an Teilern!',
        { mode: 'fill', trap: 'Bei Quadratzahlen wird der doppelte Teiler nur einmal gezählt' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, 'Was ist die „kleinste ' + (ask3 ? 'Mi' : 'zwei') + ' stellige Zahl“, die gleichzeitig ein Vielfaches von 2, 3 und 5 ist?',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        'Als Vielfaches von 2 und 5 ist die Einerziffer 0; zusätzlich durch 3 teilbar heißt Vielfaches von 30, das kleinste ' + (ask3 ? 'Die dreistellige Zahl ist 120' : 'Die zweistellige Zahl ist 30') + '。',
        { mode: 'fill', trap: 'Gemeinsame Vielfache von 2, 3 und 5 enden immer auf 0' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'tippt in ' + lo + ' bis ' + hi + ' : Wie groß ist die Summe aller Vielfachen von ' + n + ' ?',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'Die passenden Vielfachen sind ' + list.join(', ') + ', Summe = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: 'Vielfache am Bereichsrand vergessen oder Anzahl angegeben' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, 'Welche Aussage über die Anzahl der Teiler der Zahl „1“ ist „richtig“?',
        '1 hat nur 1 Teiler (nämlich 1 selbst)', ['1 hat 2 Teiler', '1 hat gar keinen Teiler', '1 ist kein Teiler anderer ganzer Zahlen'],
        '1 hat nur 1 Teiler; außerdem ist 1 der kleinste Teiler jeder positiven ganzen Zahl.', { mode: 'mc', trap: 'Irrtümlich angenommen, dass jede Zahl mindestens 2 Teiler hat' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, 'Nenne alle Zahlen, die „sowohl ' + pack[0] + ' und ein Vielfaches von ' + pack[1] + ' -Vielfache“ sind (nur bei vollständig richtiger Antwort):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Suche zuerst die Teiler von ' + pack[0] + ' und filtere dann die durch ' + pack[1] + ' teilbaren Zahlen: ' + pack[2] + ' (vergiss ' + pack[1] + ' und ' + pack[0] + ' selbst nicht!).',
        { mode: 'mc', trap: 'Filterung nach zwei Bedingungen (inkl. der Zahl selbst)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(Knobelaufgabe) Die dreistellige Zahl „ ' + d1 + '□' + d2 + ' “ ist ein Vielfaches von 3. Welche Ziffer darf „maximal“ im Kästchen □ stehen? Wie viele mögliche Ziffern gibt es insgesamt?',
        'Maximal ' + maxX + ', insgesamt ' + cands.length + ' Stück',
        ['Maximal ' + (maxX - 3) + ', insgesamt ' + (cands.length - 1) + ' Stück', 'Maximal 9, insgesamt 3', 'Maximal ' + maxX + ', insgesamt ' + (cands.length - 1) + ' Stück'],
        'Quersumme = ' + d1 + ' + ' + d2 + ' + □ muss ein Vielfaches von 3 sein; möglich sind ' + cands.join(', ') + ', maximal ' + maxX + ', insgesamt ' + cands.length + ' Möglichkeiten (beachte: 0 darf an der Zehnerstelle stehen!).',
        { mode: 'mc', trap: '0 an der Zehnerstelle im Kästchen vergessen' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(Textaufgabe) Im Sportunterricht gibt es ' + tot + ' Kinder. Die Lehrkraft möchte sie in gleich große Gruppen aufteilen. Jede Gruppe soll zwischen 4 und 10 Kinder haben (einschließlich 4 und 10), und kein Kind darf übrig bleiben. Wie viele verschiedene Aufteilungen gibt es?',
        valid.length + ' Möglichkeiten', [(valid.length + 1) + ' Möglichkeiten', (valid.length - 1) + ' Möglichkeiten', getFactors(tot).length + ' Möglichkeiten'],
        'Die Gruppengröße muss ein Teiler von ' + tot + ' sein; die Teiler zwischen 4 und 10 sind: ' + valid.join(', ') + ', also insgesamt ' + valid.length + ' verschiedene Aufteilungen.',
        { mode: 'word', trap: 'Gruppenaufteilung mit Teilern in einem Bereich' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, 'Bestimme für ' + pack[0] + ' und ' + pack[1] + ' den größten gemeinsamen Teiler (ggT):',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' und ' + pack[1] + ' : Der größte gemeinsame Teiler ist ' + h + ' (nicht mit dem kgV verwechseln!).', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, 'Bestimme für ' + pack[0] + ' und ' + pack[1] + ' das kleinste gemeinsame Vielfache (kgV):',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' und ' + pack[1] + ' : Das erste gemeinsame Vielfache ist ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, 'Nenne alle Teiler von ' + pack[0] + ' und ' + pack[1] + ' „alle gemeinsamen Teiler“ (nur bei vollständig richtiger Antwort):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Bestimme zuerst den ggT; alle Teiler des ggT sind alle gemeinsamen Teiler: ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, 'Nenne alle Teiler von ' + pack[0] + ' und ' + pack[1] + ' die „ersten drei gemeinsamen Vielfachen“ (nur bei vollständig richtiger Antwort):',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'Alle gemeinsamen Vielfachen sind Vielfache des kgV (' + l + '): ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'Gegeben ist ' + bg + ' ist ' + sm + ' (als Vielfaches); wie groß sind dann für ' + sm + ' und ' + bg + ' jeweils der ggT und das kgV?',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        'Wenn die größere Zahl ein Vielfaches der kleineren Zahl ist: Die kleinere Zahl ist der ggT (' + sm + '), die größere Zahl ist das kgV (' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' und ' + pack[1] + ' jeweils der ggT und das kgV?',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' und ' + pack[1] + ' haben keinen gemeinsamen Teiler größer als 1 (teilerfremd), daher gilt ggT = 1, kgV = Produkt der beiden Zahlen = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, 'Zwischen 1 und 100: ' + pack[0] + ' und ' + pack[1] + ' — was ist das größte gemeinsame Vielfache?',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', größtes gemeinsames Vielfaches = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, 'Das kleinste gemeinsame Vielfache (kgV) zweier Zahlen ist ' + l + '. Wie groß ist das ' + k + ' . gemeinsame Vielfache dieser beiden Zahlen?',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        'Das ' + k + ' . gemeinsames Vielfaches = kgV × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'Der größte gemeinsame Teiler (ggT) der Zahlen A und B ist ' + h + '. Wie viele gemeinsame Teiler haben A und B insgesamt?',
        fs.length + ' Stück', [(fs.length - 1) + ' Stück', (fs.length + 1) + ' Stück', '1 Münze'],
        'Alle gemeinsamen Teiler beider Zahlen sind genau die Teiler des ggT (' + h + '): ' + fs.join(', ') + ', insgesamt ' + fs.length + ' Stück.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'Bus A fährt alle ' + pack[0] + ' Minuten, Bus B alle ' + pack[1] + ' Minuten. Beide Busse fahren um 8:00 Uhr morgens gleichzeitig ab. Nach wie vielen Minuten fahren sie frühestens wieder gleichzeitig ab?',
        pack[2] + ' Minuten', [H.gcd(pack[0], pack[1]) + ' Minuten', (pack[0] + pack[1]) + ' Minuten', (pack[2] * 2) + ' Minuten'],
        'Wann sie wieder gleichzeitig abfahren, findet man mit kgV(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' Minuten.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, 'Ein rotes und ein blaues Band sind ' + pack[0] + ' cm und ' + pack[1] + ' cm lang. Beide sollen ohne Rest in gleich lange Stücke geschnitten werden. Wie lang darf jedes Stück höchstens in cm sein?',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        'Die größte mögliche Stücklänge findet man mit ggT(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'Welche Aussage gilt für beliebige zwei positive ganze Zahlen immer?',
        'Der kleinste gemeinsame Teiler ist immer 1, und es gibt kein größtes gemeinsames Vielfaches',
        ['Das größte gemeinsame Vielfache ist immer das Produkt der beiden Zahlen', 'Das kleinste gemeinsame Vielfache ist immer kleiner als der größte gemeinsame Teiler', 'Zwei Zahlen haben sicher nicht den gemeinsamen Teiler 1'],
        '1 ist Teiler jeder Zahl, daher ist der kleinste gemeinsame Teiler immer 1; Vielfache gehen unendlich weiter, daher gibt es kein größtes gemeinsames Vielfaches.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, 'Zwei Holzleisten sind ' + pack[0] + ' cm und ' + pack[1] + ' cm lang. Sie werden ohne Rest in möglichst lange, gleich lange Stücke zersägt. „Wie viele Stücke entstehen insgesamt?“ (Achtung: Gefragt ist die Anzahl der Stücke!)',
        seg + ' Stücke', [pack[2] + ' Stücke', (pack[0] / pack[2]) + ' Stücke', (pack[1] / pack[2]) + ' Stücke'],
        'Maximale Stücklänge = ggT(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm; Gesamtanzahl der Stücke = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' Stücke (nicht nur den ggT angeben!).',
        { mode: 'fill', trap: 'Bei ggT-Sachaufgaben Stücklänge statt Stückanzahl angegeben' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, 'Uhr A läutet alle ' + pack[0] + ' Minuten, Uhr B alle ' + pack[1] + ' Minuten. Beide Uhren läuten um 8:00 Uhr morgens gleichzeitig. Um wie viel Uhr vormittags läuten sie das nächste Mal wieder gleichzeitig?',
        'vormittags ' + pack[3], ['8: ' + (pack[0] + pack[1]), '8: ' + pack[1], '10:00'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' Minuten; 8:00 Uhr plus ' + pack[2] + ' Minuten = ' + pack[3] + '。',
        { mode: 'mc', trap: 'kgV in Uhrzeit mit Stundenübertrag umrechnen' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, 'Aus rechteckigen Aufklebern mit der Länge ' + pack[1] + ' cm lang und ' + pack[0] + ' cm wird ohne Überlappung das kleinstmögliche Quadrat gelegt. Wie viele solcher Aufkleber braucht man mindestens?',
        blocks + ' Aufkleber', [side + ' Aufkleber', ((side / pack[0]) + (side / pack[1])) + ' Aufkleber', (blocks * 2) + ' Aufkleber'],
        'Kleinste Seitenlänge des Quadrats = kgV(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; entlang der Länge braucht man ' + (side / pack[1]) + ' Stück, entlang der Breite ' + (side / pack[0]) + ' Stück, insgesamt ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' Stück (nicht die Seitenlänge ' + side + '!)。',
        { mode: 'fill', trap: 'Beim Quadratlegen mit kgV Multiplikation von Länge und Breite vergessen' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, 'Die Lehrkraft verteilt ' + pack[0] + ' Bonbons und ' + pack[1] + ' Kekse gleichmäßig an die größtmögliche Anzahl Kinder, sodass nichts übrig bleibt. Wie viele Bonbons und Kekse bekommt jedes Kind zusammen?',
        each + ' Stück', [kids + ' Stück', (pack[0] / kids) + ' Stück', (pack[1] / kids) + ' Stück'],
        'Größte Anzahl Kinder = ggT(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' Kinder; jedes Kind bekommt ' + (pack[0] / kids) + ' Bonbons + ' + (pack[1] / kids) + ' Kekse = ' + each + ' Stück.',
        { mode: 'fill', trap: 'Gefragt ist die Gesamtanzahl pro Kind, nicht die Kinderzahl' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'In einem Beutel sind mehr als 10 Murmeln. Egal ob man sie gleichmäßig an ' + pack[0] + ' Kinder oder ' + pack[1] + ' Kinder verteilt, bleibt immer „1 Murmel übrig“. Wie viele Murmeln sind mindestens in diesem Beutel?',
        ans + ' Punkte', [pack[2] + ' Punkte', (pack[2] - 1) + ' Punkte', (pack[0] * pack[1] + 1) + ' Punkte'],
        'Bestimme zuerst kgV(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ', dazu die 1 übrig gebliebene Murmel ergibt ' + ans + ' Punkte.',
        { mode: 'fill', trap: 'Restaufgabe erfordert kgV + Rest' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'Zahl A ist ' + pack[0] + ', der größte gemeinsame Teiler (ggT) von A und B ist ' + pack[2] + ', das kleinste gemeinsame Vielfache (kgV) ist ' + pack[3] + '. Wie groß ist Zahl B?',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        'Nutze die Regel „A × B = ggT × kgV“: B = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: 'Unbekannte Zahl rückwärts berechnen (Produkt = ggT × kgV)' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(Textaufgabe) Leon geht alle ' + pack[0] + ' Tage in die Bibliothek, Mia geht alle ' + pack[1] + ' Tage in die Bibliothek. Am ' + startDay + ' . Mai waren sie zusammen in der Bibliothek. An welchem Tag im Mai treffen sie sich dort das nächste Mal wieder?',
        'Im Mai der ' + nextDay + ' . Tag', ['Im Mai der ' + pack[2] + ' . Tag', 'Im Mai der ' + (startDay + pack[0] + pack[1]) + ' . Tag', 'Im Mai der ' + (nextDay - 1) + ' . Tag'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' Tage; ab dem ' + startDay + ' . Mai plus ' + pack[2] + ' Tage = der ' + nextDay + ' . Mai (nicht einfach den ' + pack[2] + ' . angeben und das Startdatum ' + startDay + '!)。',
        { mode: 'word', trap: 'Bei Datumsberechnung Startdatum vergessen zu addieren' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(Textaufgabe) Ein rechteckiges Blatt Buntpapier mit der Länge ' + pack[0] + ' cm lang und ' + pack[1] + ' cm wird ohne Rest in möglichst große, gleich große Quadrate zerschnitten. Wie viele Quadrate lassen sich insgesamt ausschneiden?',
        cnt + ' Aufkleber', [side + ' Aufkleber', ((pack[0] / side) + (pack[1] / side)) + ' Aufkleber', (cnt * 2) + ' Aufkleber'],
        'Größte Seitenlänge des Quadrats = ggT(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; entlang der Länge ' + (pack[0] / side) + ' Stück, entlang der Breite ' + (pack[1] / side) + ' Stück, insgesamt ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' Stück.',
        { mode: 'word', trap: 'Größte Quadrate aus Rechteck ausschneiden (erst ggT, dann Anzahl)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'Punkt- vor Strichrechnung: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'Zuerst die Division ' + b + ' ÷ ' + d + ' = ' + q + ', danach ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, 'Berechne: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Zuerst in der Klammer rechnen: ' + a + ' + ' + b + ' = ' + (a + b) + ', dann mal ' + c + ' ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, 'Berechne: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        'Zuerst in der Klammer rechnen: ' + a + ' − ' + b + ' = ' + (a - b) + ', dann geteilt durch ' + d + ' ergibt ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, 'Rechne: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Zuerst beide Multiplikationen berechnen: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'Welcher der folgenden Ausdrücke entspricht nach dem Distributivgesetz (' + a + ' + ' + b + ') × ' + c + ' ?',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        'Distributivgesetz: Jede Zahl in der Klammer wird einzeln multipliziert mit ' + c + ', also ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'Geschicktes Rechnen mit dem Distributivgesetz: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        'Gemeinsamen Faktor ausklammern: ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'Geschicktes Rechnen mit dem Distributivgesetz: ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        'Gemeinsamen Faktor ausklammern: ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'Geschickt rechnen mit dem Distributivgesetz der Multiplikation: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        'Zerlege ' + k + ' wird zerlegt in (100 + ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'Geschickt rechnen mit dem Distributivgesetz der Multiplikation: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        'Zerlege ' + k + ' wird geschrieben als (100 - ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'Rechentrick: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Zwei Zahlen nacheinander subtrahieren heißt, ihre Summe subtrahieren: ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' kaufte ' + qty + ' Schreibwaren-Sets. Jedes Set enthält ein Heft für ' + p1 + ' Euro und einen Stift für ' + p2 + ' Euro. Wie viel Euro muss man insgesamt bezahlen? (Schreibe die Aufgabe mit Klammern)',
        tot + ' Euro', [(p1 + p2 * qty) + ' Euro', (p1 * qty + p2) + ' Euro', (tot + p2) + ' Euro'],
        'Rechnung: (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'Rechentrick: ' + a + ' × 99 + ' + a + ' = (Achte darauf, dass das hintere ' + a + ' gleich ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: 'Versteckter Faktor ×1 beim Distributivgesetz' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, 'Rechne: ' + a + ' ÷ ' + b + ' × ' + c + ' = (Achtung: Punktrechnungen von links nach rechts rechnen!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'Multiplikation und Division sind gleichrangig und werden von links nach rechts gerechnet: ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', dann mal ' + c + ' ergibt ' + ans + ' (nicht zuerst multiplizieren und dann dividieren!).',
        { mode: 'fill', trap: 'Bei gleichrangiger Multiplikation/Division fälschlich rechts begonnen' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, 'Rechne: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'Addition und Subtraktion werden von links nach rechts gerechnet: ' + a + ' − ' + b + ' = ' + (a - b) + ', plus ' + c + ' ergibt ' + ans + ' (nicht versehentlich + ' + c + ' in eine Minusklammer setzen und subtrahieren!).',
        { mode: 'fill', trap: 'a - b + c fälschlich als a - (b + c) behandelt' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, 'Bei welcher Gleichung sind die linke und die rechte Seite NICHT gleich? (Achtung: Bei der Division darf der Divisor nicht zerlegt werden!)',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12, aber 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50. Beide sind völlig ungleich!',
        { mode: 'mc', trap: 'Distributivgesetz fälschlich auf den Divisor angewendet' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'Geschickt rechnen mit fortlaufender Division: ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        'Durch zwei Zahlen nacheinander teilen heißt, durch ihr Produkt teilen: ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: 'Bei fortlaufender Division Divisoren subtrahiert oder hinten zuerst geteilt' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'Leon hatte ' + tot + ' Euro und gab für Bücher ' + spent + ' Euro aus. Das restliche Geld teilt er gleichmäßig auf ' + days + ' Tage als Taschengeld auf. Welcher Rechenausdruck berechnet das tägliche Taschengeld richtig?',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        'Man muss zuerst den Restbetrag berechnen (Subtraktion in Klammern), dann teilen durch ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: 'Klammern im Gesamtausdruck vergessen (falscher Rechenausdruck gibt 0 Punkte)' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(Sachaufgabe mit Rechenweg – Klammern sind nötig) ' + name + ' Mit 200 Euro werden Buntstifte für ' + q + ' Packungen Kekse zu je ' + p + ' Euro gekauft, und der Rest wird gleichmäßig an 2 Schwestern verteilt. Wie viel Euro bekommt jede Schwester?',
        each + ' Euro', [rem + ' Euro', (paid - p * q / 2) + ' Euro', (each + 5) + ' Euro'],
        'Rechenausdruck: (200 - ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' €.',
        { mode: 'word', trap: 'Klammern müssen gesetzt werden (sonst wird zuerst geteilt und falsch gerechnet)' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(Profi-Rechentrick) Ohne schriftliches Rechnen geschickt mit dem Distributivgesetz lösen: ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        'Zerlege ' + (2 * c) + ' × ' + halfB + ' umschreiben als ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + '; dann ausklammern: ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: 'Vielfache umformen und dann das Distributivgesetz anwenden' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Welcher der folgenden Brüche ist ein „echter Bruch“?',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 1/' + d],
        'Bei einem echten Bruch ist der Zähler kleiner als der Nenner (Wert < 1); nur ' + n + '/' + d + ' trifft zu.', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, 'Welcher der folgenden Brüche ist ein „unechter Bruch“?',
        n + '/' + d, [(d - 1) + '/' + d, '2 1/' + d, '1/' + d],
        'Bei einem unechten Bruch ist der Zähler größer als oder gleich dem Nenner (Wert ≥ 1), also ist ' + n + '/' + d + ' ein unechter Bruch.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, 'Wandle die gemischte Zahl „ ' + w + ' und ' + r + '/' + d + ' “ in einen unechten Bruch um:',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        'Zähler = ganze Zahl × Nenner + alter Zähler = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + ', der Nenner bleibt gleich, also ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, 'Wandle den unechten Bruch „ ' + num + '/' + d + ' “ in eine gemischte Zahl um:',
        w + ' und ' + r + '/' + d, [(w - 1) + ' und ' + (r + d) + '/' + d, r + ' und ' + w + '/' + d, (w + 1) + ' und ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + ', der Quotient ist die ganze Zahl und der Rest ist der Zähler, also ' + w + ' und ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, 'Wandle den unechten Bruch „ ' + num + '/' + d + ' “ in eine ganze Zahl um:',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (ohne Rest), genau gleich der ganzen Zahl ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, 'Schreibe die ganze Zahl „ ' + w + ' “ als unechten Bruch mit dem Nenner ' + d + ' :',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ', also ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' und ' + r + '/' + d + ' “ sind insgesamt wie viele 1/' + d + '?',
        cnt + ' Stück', [(w + r) + ' Stück', (w * d) + ' Stück', r + ' Stück'],
        'Zuerst in einen unechten Bruch umwandeln: ' + cnt + '/' + d + ', also insgesamt ' + cnt + ' Teilen zu je 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' und ' + r + '/' + d + ' “ entspricht welchem der folgenden Ausdrücke?',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        'Eine gemischte Zahl bedeutet ganze Zahl „plus“ echter Bruch, also ' + w + ' + ' + r + '/' + d + ' (nicht multipliziert!).', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, 'Der unechte Bruch „ ' + num + '/' + d + ' “ liegt zwischen welchen zwei benachbarten ganzen Zahlen?',
        w + ' und ' + (w + 1), [(w - 1) + ' und ' + w, (w + 1) + ' und ' + (w + 2), '0 und 1'],
        num + '/' + d + ' = ' + w + ' und ' + r + '/' + d + ', größer als ' + w + ' und kleiner als ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, 'Vergleiche die Größe: „ ' + w + ' und ' + r + '/' + d + ' “ und „ ' + rightNum + '/' + d + ' “, welche Zahl ist größer?',
        rightNum + '/' + d + ' ist größer', [w + ' und ' + r + '/' + d + ' ist größer', 'Beide sind gleich groß', 'Nicht vergleichbar'],
        w + ' und ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, 'Wandle den unechten Bruch „ ' + num + '/' + d + ' “ in eine gemischte Zahl um und kürze vollständig:',
        w + ' 1/2', [w + ' und ' + half + '/' + d, (w + 1) + ' 1/2', w + ' 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' und ' + half + '/' + d + ', vollständig gekürzt ergibt das ' + w + ' 1/2.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, 'Zerlege ' + a + ' Pizzen werden gleichmäßig an ' + d + ' Mitschüler verteilt. Wie viele Pizzen bekommt jeder? (Als gemischte Zahl angeben)',
        w + ' und ' + r + '/' + d + ' Stück', [d + '/' + a + ' Stück', (w + 1) + ' Stück', w + ' und ' + d + '/' + r + ' Stück'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' und ' + r + '/' + d + ' Stück.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, 'Wie spricht man den Bruch „ ' + d + '/' + d + ' “ ist welche Art von Bruch?',
        'Unechter Bruch', ['Echter Bruch', 'Gemischte Zahl', 'Weder ein echter noch ein unechter Bruch'],
        'Ein unechter Bruch hat einen „Zähler größer als oder GLEICH dem Nenner“ (Wert ≥ 1), also gehört ' + d + '/' + d + ' (= 1) zu den unechten Brüchen!',
        { mode: 'mc', trap: 'Zähler = Nenner fälschlich für einen echten Bruch gehalten' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'Wenn „a/' + d + ' “ der größte echte Bruch und „b/' + d + ' “ der kleinste unechte Bruch ist (a und b sind positive ganze Zahlen), bestimme den Wert von a + b:',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        'Zähler des größten echten Bruchs a = ' + (d - 1) + '; Zähler des kleinsten unechten Bruchs b = ' + d + ' (nicht verwechseln mit ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: 'Beim kleinsten unechten Bruch fälschlich Zähler d + 1 angenommen' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, 'Wandle die ganze Zahl ' + w + ' um, indem du 1 als Bruch schreibst: ' + w + ' = ' + (w - 1) + ' □/' + d + '. Welche Zahl gehört in das Kästchen □?',
        String(d), [String(w), '1', String(d - 1)],
        'Die geliehene 1 = ' + d + '/' + d + ', daher ist ' + w + ' = ' + (w - 1) + ' und ' + d + '/' + d + '。',
        { mode: 'fill', trap: '1 als Bruch mit gleichem Zähler und Nenner umschreiben' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'Umwandlung durch Entbündeln: „ ' + w + ' und ' + r + '/' + d + ' = ' + (w - 1) + ' □/' + d + ' “, welche Zahl gehört in das Kästchen □?',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        'Leihe 1 von der ganzen Zahl als ' + d + '/' + d + ' und addiere den ursprünglichen Bruch ' + r + '/' + d + ' ergibt ' + newR + '/' + d + ' (nicht + 10!).',
        { mode: 'fill', trap: 'Beim Entbündeln einer gemischten Zahl fälschlich + 10 gerechnet' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, 'Ordne die vier Zahlen von KLEIN NACH GROSS: 2, 9/5, 1 3/5, 11/5 (nur komplett richtig gibt Punkte):',
        '1 3/5 < 9/5 < 2 < 11/5',
        ['9/5 < 1 3/5 < 2 < 11/5', '1 3/5 < 2 < 9/5 < 11/5', '11/5 < 2 < 9/5 < 1 3/5'],
        'Alle in gleichnamige unechte Brüche umwandeln: 1 3/5 = 8/5, 9/5, 2 = 10/5, 11/5; von klein nach groß also 1 3/5 < 9/5 < 2 < 11/5.',
        { mode: 'mc', trap: 'Gemischte Schreibweisen von Brüchen vergleichen und ordnen' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, 'Schreibe den uneigentlichen gemischten Ausdruck „ ' + w + ' und ' + extra + '/' + d + ' “ als korrekte gemischte Zahl (der Bruchteil muss ein vollständig gekürzter echter Bruch sein):',
        trueW + ' und ' + trueR + '/' + d,
        [w + ' und ' + trueR + '/' + d, (trueW + 1) + ' und ' + trueR + '/' + d, trueW + ' und ' + extra + '/' + d],
        extra + '/' + d + ' = 1 ' + trueR + '/' + d + ', plus die ganze Zahl ' + w + ' ergibt ' + trueW + ' und ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: 'Unechten Bruchteil in die ganze Zahl übertragen' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(Knobelaufgabe) Zu dem unechten Bruch „ ' + num + '/' + d + ' “ müssen mindestens wie viele „1/' + d + ' “ addiert werden, um die kleinste mögliche ganze Zahl zu erhalten? Wie lautet diese ganze Zahl?',
        'Addiere ' + need + ' Stück, das ergibt die ganze Zahl ' + nextW,
        ['Addiere ' + r + ' Stück, das ergibt die ganze Zahl ' + nextW, 'Addiere ' + need + ' Stück, das ergibt die ganze Zahl ' + w, 'Addiere ' + (need + d) + ' Stück, das ergibt die ganze Zahl ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' und ' + r + '/' + d + ', bis zur nächsten ganzen Zahl ' + nextW + ' fehlen noch ' + need + '/' + d + ', also ' + need + ' Teilen zu je 1/' + d + '。',
        { mode: 'mc', trap: 'Bis zur nächsten ganzen Zahl ergänzen' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Man legt ' + kg + ' kg Reis werden gleichmäßig auf ' + bags + ' Säcke verteilt. Wie viele kg wiegt jeder Sack? (Als vollständig gekürzte gemischte Zahl angeben)',
        ans + ' Kilogramm', [H.frac(bags, kg) + ' Kilogramm', Math.floor(kg / bags) + ' Kilogramm', (Math.floor(kg / bags) + 1) + ' Kilogramm'],
        'Rechenausdruck: ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' kg (auf vollständiges Kürzen achten!).',
        { mode: 'word', trap: 'Division als gemischte Zahl schreiben und vollständig kürzen' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, 'Das abgebildete Rechteck ist gleichmäßig unterteilt. Welcher Bruchteil ist gefärbt? (Vollständig kürzen)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        'Insgesamt ' + pack[0] + ' Teile, gefärbt: ' + pack[1] + ' Teile, erhält man ' + pack[1] + '/' + pack[0] + ', vollständig gekürzt ergibt das ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Erweitern – fülle die Lücke aus: ' + n + '/' + d + ' = □/' + (d * k) + '. Welche Zahl gehört in das Kästchen □?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        'Der Nenner wird von ' + d + ' durch Multiplikation mit ' + k + ' zu ' + (d * k) + ', also wird der Zähler ebenfalls multipliziert mit ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, 'Erweitern – fülle die Lücke aus: ' + n + '/' + d + ' = ' + (n * k) + '/□. Welche Zahl gehört in das Kästchen □?',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        'Der Zähler wurde multipliziert mit ' + k + ', also wird der Nenner ebenfalls multipliziert mit ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, 'Kürze den Bruch „ ' + nn + '/' + dd + ' “ vollständig:',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        'Zähler und Nenner durch den ggT teilen: ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, 'Welcher der folgenden Brüche ist bereits „vollständig gekürzt“?',
        base, ['6/9', '8/12', '10/15'],
        base + ' hat nur 1 als gemeinsamen Teiler von Zähler und Nenner und lässt sich nicht weiter kürzen; die anderen drei lassen sich noch kürzen.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, 'Welcher der folgenden Brüche ist gleichwertig zu „ ' + base[0] + '/' + base[1] + ' “?',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        'Zähler und Nenner mit derselben Zahl multiplizieren: ' + k + ' ergibt ' + eq + ' (niemals zu Zähler und Nenner dieselbe Zahl „addieren“!).', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, 'Vervollständige die gleichwertigen Brüche: ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + ', welche Zahl gehört in □?',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        'wird von ' + n + '/' + d + ' erweitert mit ' + k2 + ' mal: ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 ist größer', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', '7/10 ist größer', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 ist größer', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', '4/5 ist größer', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, 'Vergleich durch Erweitern von „ ' + pack[0] + ' “ und „ ' + pack[1] + ' “, welche Zahl ist größer?',
        pack[2], [pack[2] === pack[0] + ' ist größer' ? pack[1] + ' ist größer' : pack[0] + ' ist größer', 'Beide sind gleich groß', 'Nicht vergleichbar'],
        'Vergleich durch Gleichnamigmachen: ' + pack[3] + ', daher ist ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, 'Wandle die gemischte Zahl „ ' + w + ' und ' + (base[0] * k) + '/' + (base[1] * k) + ' “ vollständig:',
        w + ' und ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' und ' + base[0] + '/' + base[1], w + ' und ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' und ' + base[0] + '/' + base[1]],
        'Beim Kürzen nur Zähler und Nenner des Bruchteils durch ' + k + ' teilen, die ganze Zahl ' + w + ' bleibt unverändert, ergibt ' + w + ' und ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, 'Schreibe „ ' + (base[0] * k) + '/' + (base[1] * k) + ' “ vollständig kürzen:',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        'Der ggT von Zähler und Nenner ist ' + k + ', beide teilen durch ' + k + ' ergibt ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, 'In Klasse 4A gibt es insgesamt ' + tot + ' Schülerinnen und Schüler, davon tragen ' + part + ' eine Brille. Welchen Bruchteil der Klasse machen die Brillenträger aus? (Vollständig kürzen)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' vollständig gekürzt ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, 'Wenn man bei dem echten Bruch „2/3“ zu Zähler und Nenner [jeweils 2 addiert], erhält man „4/5“. Wie verändert sich der Wert des Bruchs?',
        'Er wird größer', ['Bleibt gleich', 'Er wird kleiner', 'Wird doppelt so groß'],
        'Beim Erweitern darf man nur „multiplizieren“, nicht „addieren“! 2/3 = 10/15, 4/5 = 12/15 – addiert man dieselbe positive Zahl, wird ein echter Bruch größer.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, 'Um beim Bruch „ ' + n + '/' + d + ' “ zum Zähler ' + addN + ' zu addieren, ohne den Wert zu verändern: Wie viel muss man zum Nenner [addieren]?',
        String(addD), [String(addN), String(d * k), String(k)],
        'Der Zähler wird von ' + n + ' zu ' + (n + addN) + ' (mal ' + k + ' ), also muss der Nenner ebenfalls mit ' + k + ' zu ' + (d * k) + ' multipliziert werden, das heißt man addiert ' + (d * k) + ' − ' + d + ' = ' + addD + ' (auf keinen Fall beides plus ' + addN + '!)。',
        { mode: 'fill', trap: 'Zähler-Addition in Nenner-Addition umrechnen (erst Faktor bestimmen)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 Minuten', '1 Stunde', '3/4', '45/60', '9/20', '4/5'],
        ['40 Minuten', '1 Stunde', '2/3', '4/10', '2/5', '3/5'],
        ['25 Zentimeter', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 Milliliter', '1 Liter', '3/5', '3/50', '6/10', '2/3'],
        ['750 Gramm', '1 Kilogramm', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + ' “ macht welchen Bruchteil von „ ' + pack[1] + ' “ aus? (Unbedingt vollständig kürzen)',
        pack[2], [pack[3], pack[4], pack[5]],
        'Erst in dieselbe Einheit umrechnen, dann kürzen: ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: 'Einheiten umrechnen und Bruch vollständig kürzen' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, 'Welcher der folgenden Brüche liegt zwischen „ ' + pack[0] + ' “ und „ ' + pack[1] + ' “?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Erweitert man beide Randbrüche auf denselben Nenner, erkennt man sofort den Bruch dazwischen: ' + pack[2] + '。',
        { mode: 'mc', trap: 'Zwischenbruch zwischen zwei Brüchen durch Erweitern finden' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, 'Ordne „2/3, 5/8, 7/12“ von [groß nach klein] (nur bei vollständiger Richtigkeit gibt es Punkte):',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        'Gleichnamig machen auf Nenner 24: 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24, also 2/3 > 5/8 > 7/12.',
        { mode: 'mc', trap: 'Drei ungleichnamige Brüche ordnen (gleichnamig machen)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, 'Sieh dir die Abbildung an: Welchen Bruchteil der Gesamtfigur macht der [weiße (nicht gefärbte)] Teil aus? (Vollständig kürzen – Achtung, gefragt ist der weiße Teil!)',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        'Weiß sind ' + (pack[0] - pack[1]) + ' Teile, das entspricht ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' (nicht versehentlich den gefärbten Teil angeben: ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: 'Umgekehrte Frage nach dem weißen, nicht gefärbten Teil' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 2/3'], [7, 4, '1 3/4'], [9, 4, '2 1/4'], [11, 5, '2 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, 'Wandle den unechten Bruch „ ' + (base[0] * k) + '/' + (base[1] * k) + ' “ vollständig kürzen und in eine gemischte Zahl umwandeln:',
        base[2], [base[0] + '/' + base[1], '1 1/' + base[1], '3 1/' + base[1]],
        'Zuerst beide durch ' + k + ' ergibt ' + base[0] + '/' + base[1] + ' teilen, dann in eine gemischte Zahl umwandeln ergibt ' + base[2] + '。',
        { mode: 'fill', trap: 'Unechten Bruch vergessen in gemischte Zahl umzuwandeln oder zu kürzen' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(Knobelaufgabe) Ein Bruch lautet vollständig gekürzt „ ' + base[0] + '/' + base[1] + ' “, und die Summe seines ursprünglichen Zählers und Nenners beträgt ' + sum + '. Wie lautete der Bruch ursprünglich?',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        'Summe aus Zähler und Nenner des gekürzten Bruchs: ' + (base[0] + base[1]) + '; Erweiterungsfaktor = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + '; ursprünglicher Bruch = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: 'Ungekürzten Bruch über Summenverhältnis zurückrechnen' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Von jeweils einer gleich großen Pizza hat ' + p[0] + ' 3/4 gegessen, ' + p[1] + ' 9/12 gegessen und Ben 5/6 gegessen. Wer hat am meisten gegessen? Welche beiden haben gleich viel gegessen?',
        'Ben am meisten; ' + p[0] + ' und ' + p[1] + ' gleich viel',
        [p[1] + ' am meisten; ' + p[0] + ' und Ben gleich viel', p[0] + ' am meisten; alle drei unterschiedlich viel', 'Alle drei haben gleich viel gegessen'],
        'Auf Nenner 12 erweitern: 3/4 = 9/12 (also ' + p[0] + ' und ' + p[1] + ' gleich viel), und 5/6 = 10/12 ist am größten, also hat Ben am meisten gegessen!',
        { mode: 'mc', trap: 'Gleichwertige Brüche erkennen und drei Brüche vergleichen' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, 'Rechne: ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (vollständig kürzen)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        'Bei gleichnamigen Brüchen bleibt der Nenner gleich, Zähler addieren: (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, 'Rechne: ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (vollständig kürzen)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, 'Berechne: 1 - ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1 ' + n + '/' + d, H.frac(d - n + 1, d)],
        '1 wird umgewandelt in ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, 'Rechne: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (als vollständig gekürzte gemischte Zahl angeben)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        'Zähler addieren ergibt ' + (a + b) + '/' + d + ', als vollständig gekürzte gemischte Zahl ergibt das ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Rechne: ' + w1 + ' und ' + a + '/' + d + ' + ' + w2 + ' und ' + b + '/' + d + ' = (vollständig kürzen)',
        ans, [(w1 + w2) + ' und ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        'Ganze plus Ganze, Brüche plus Brüche: (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Rechne: ' + w1 + ' und ' + a + '/' + d + ' + ' + w2 + ' und ' + b + '/' + d + ' = (als vollständig gekürzte gemischte Zahl angeben)',
        ans, [(w1 + w2) + ' und ' + (a + b) + '/' + d, (w1 + w2) + ' und ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        'Die ganzen Zahlen ergeben ' + (w1 + w2) + ', die Brüche ergeben ' + (a + b) + '/' + d + ' (ab 1 Übertrag bilden!), geordnet und gekürzt ergibt das ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, 'Rechne: ' + w1 + ' und ' + a + '/' + d + ' − ' + w2 + ' und ' + b + '/' + d + ' = (vollständig kürzen)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        'Die ganzen Zahlen subtrahiert ergeben ' + (w1 - w2) + ', die Zähler subtrahiert ergeben ' + (a - b) + '/' + d + ', nach dem Kürzen ergibt das ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' und ' + (d - r) + '/' + d;
      return H.mkQ(1, 'Rechne: ' + w1 + ' − ' + w2 + ' und ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' und ' + r + '/' + d, (w1 - w2) + ' und ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' und ' + r + '/' + d],
        'Zerlege ' + w1 + ' wird zerlegt in ' + (w1 - 1) + ' und ' + d + '/' + d + ', dann minus ' + w2 + ' und ' + r + '/' + d + ' = ' + ans + ' (auf keinen Fall das Entbündeln von 1 vergessen!).', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, 'Rechne: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (als vollständig gekürzte gemischte Zahl angeben)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, 'Rechne: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (vollständig kürzen)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        'Von links nach rechts rechnen: (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Das rote Seil ist ' + w1 + ' und ' + a + '/' + d + ' Meter, ein blaues Seil ist ' + w2 + ' und ' + b + '/' + d + ' Meter lang. Wie lang sind beide Seile zusammen in Metern? (Vollständig kürzen)',
        ans + ' m', [(w1 + w2) + ' 6/8 Meter', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' m', (w1 + w2 + 1) + ' m'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' 6/8 = ' + ans + ' Meter.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'In einer Flasche sind ' + w + ' und ' + r + '/' + d + ' Liter Orangensaft. Wenn ' + drink + '/' + d + ' Liter getrunken werden, wie viel Liter Orangensaft bleiben übrig?',
        w + ' und ' + (r - drink) + '/' + d + ' L', [(w - 1) + ' und ' + (r - drink) + '/' + d + ' L', w + ' und ' + (r + drink) + '/' + d + ' L', (r - drink) + '/' + d + ' L'],
        w + ' und ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' und ' + (r - drink) + '/' + d + ' L.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, 'Rechne: ' + w1 + ' und ' + a + '/' + d + ' − ' + w2 + ' und ' + b + '/' + d + ' = (Achtung: Wenn der Zähler zu klein ist, 1 Ganzes entbündeln!)',
        ans, [(w1 - w2) + ' und ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        'Zähler ' + a + ' ＜ ' + b + ', man muss 1 Ganzes entbündeln: ' + w1 + ' und ' + a + '/' + d + ' = ' + (w1 - 1) + ' und ' + (a + d) + '/' + d + ', minus ' + w2 + ' und ' + b + '/' + d + ' ergibt ' + ans + ' (auf keinen Fall umgekehrt rechnen mit ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: 'Bei Subtraktion gemischter Zahlen mit Entbündeln Zähler fälschlich umgedreht subtrahiert' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Rechne: ' + wTot + ' − (' + wSub + ' und ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'Zuerst in der Klammer rechnen = ' + wSub + ' und ' + (b + c) + '/' + d + ', dann von ' + wTot + ' mit Entbündeln subtrahieren, ergibt ' + ans + '。',
        { mode: 'fill', trap: 'Minus vor der Klammer: Vorzeichen beim Auflösen nicht umgedreht' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, 'Rechne: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (Achtung: Nicht zuerst rechnen ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'Addition und Subtraktion werden von links nach rechts gerechnet: ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ', plus ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Bei gleichrangiger Addition/Subtraktion fälschlich zuerst die rechte Addition gerechnet' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ' hat einen Schulranzen mit ' + w1 + ' und ' + a + '/' + d + ' Kilogramm Gewicht. Er ist im Vergleich zu ' + p[1] + ' [schwerer] um 1 ' + b + '/' + d + ' Kilogramm. ' + p[1] + ' besitzt auch einen Schulranzen. Wie viel Kilogramm wiegt er? (Vollständig kürzen)',
        ans + ' Kilogramm', [H.mixedFrac(w1 * d + a + d + b, d) + ' Kilogramm', H.mixedFrac(diffN + d, d) + ' Kilogramm', (w1 - 1) + ' 1/4 Kilogramm'],
        p[0] + ' ist schwerer, also ist ' + p[1] + ' leichter; wir subtrahieren: ' + w1 + ' und ' + a + '/' + d + ' - 1 ' + b + '/' + d + ' = ' + ans + ' Kilogramm (bei „schwerer“ auf keinen Fall addieren!).',
        { mode: 'fill', trap: 'Umkehrvergleich: bei „schwerer“ subtrahieren und entbündeln' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, 'Ein ' + orig + ' Meter langes Band; zuerst werden ' + u1 + '/' + d + ' Meter abgeschnitten, dann noch ' + u2 + '/' + d + ' Meter. Wie viel Meter bleiben übrig? (Vollständig kürzen)',
        ans + ' m', [H.mixedFrac(orig * d - u1, d) + ' m', H.mixedFrac(remN + d, d) + ' m', (orig - 1) + ' 2/3 Meter'],
        'Insgesamt abgeschnitten: 10/6 = 1 2/3 Meter; es bleiben ' + orig + ' - 1 2/3 = ' + ans + ' Meter.',
        { mode: 'fill', trap: 'Zwei Brüche nacheinander subtrahieren mit Entbündeln und Kürzen' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Rechentrick: ' + w1 + ' und ' + a + '/' + d + ' − ' + w2 + ' und ' + b + '/' + d + ' + ' + w3 + ' und ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        'Mit Rechenzeichen umstellen und auf Ganze ergänzen: (' + w1 + ' 2/7 + ' + w3 + ' 5/7) - ' + w2 + ' 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' 4/7 = ' + ans + '。',
        { mode: 'fill', trap: 'Mit Rechenzeichen tauschen, auf Ganze ergänzen und mit Entbündeln subtrahieren' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Ein leerer Wassereimer fasst ' + cap + ' Liter. Mutter gießt zuerst ' + w1 + ' und ' + a + '/' + d + ' Liter Wasser hinein und danach noch ' + w2 + ' und ' + b + '/' + d + ' Liter Wasser. Wie viel Liter Wasser muss man noch dazugießen, um den Eimer genau vollzufüllen? (Rechenweg mit Klammern angeben und vollständig kürzen)',
        ans + ' L', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' L', H.mixedFrac(remN + d, d) + ' L', H.mixedFrac(remN + 2, d) + ' L'],
        'Rechenausdruck: ' + cap + ' − (' + w1 + ' und ' + a + '/' + d + ' + ' + w2 + ' und ' + b + '/' + d + ') = ' + cap + ' - 4 3/5 = ' + ans + ' L.',
        { mode: 'word', trap: 'Fortlaufende Addition in Klammern, Subtraktion mit Entbündeln und vollständigem Kürzen' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Eine ' + w1 + ' und ' + a + '/' + d + ' Meter lange Schnur und eine ' + w2 + ' und ' + b + '/' + d + ' Meter lange Schnur werden zusammengeknotet; für den Knoten werden insgesamt ' + knot + '/' + d + ' Meter verbraucht. Wie lang ist die zusammengeknotete Schnur insgesamt in Metern? (Vollständig kürzen)',
        ans + ' m', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' m', H.mixedFrac(totN - knot, d) + ' m', H.mixedFrac(totN + d, d) + ' m'],
        'Rechenausdruck: ' + w1 + ' und ' + a + '/' + d + ' + ' + w2 + ' und ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' Meter (darauf achten, die für den Knoten verbrauchte Länge abzuziehen!).',
        { mode: 'word', trap: 'Beim Zusammenknoten die verbrauchte Länge abziehen' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['null', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'sieben', '八', 'neun'];
      var wRead = w >= 10 ? ('Zehner ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' Komma ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' Komma ' + ch[d1] + ' Zehner ' + ch[d2];
      return H.mkQ(1, 'Die Dezimalzahl „ ' + w + '.' + d1 + d2 + ' “ richtig aus?',
        ans, [bad1, wRead + ' Komma null ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' Komma ' + wRead],
        'Die Ziffern nach dem Komma müssen einzeln gelesen werden (nicht als zweistellige Zahl): Man liest „ ' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, 'In der Dezimalzahl „ ' + a + '.' + b + c + ' “, welche Ziffer steht an der Zehntelstelle?',
        String(b), [String(c), String(a), '0'],
        'Die 1. Stelle rechts vom Komma ist die Zehntelstelle, also ist es die Ziffer ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, 'In der Dezimalzahl „ ' + a + '.' + b + c + ' “: Welchen Wert hat die Ziffer „ ' + c + ' “ hat welchen Stellenwert?',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' steht an der Hundertstelstelle (2. Stelle nach dem Komma) und bedeutet ' + c + ' × 0.01, also 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, 'wird von ' + t + ' Zehner, ' + u + ' Einer, ' + d1 + ' × 0.1 und ' + d2 + ' × 0.01 — wie lautet die Zahl?',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        'Stellengerecht untereinander schreiben: ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Welche der folgenden Dezimalzahlen hat denselben Wert wie „ ' + w + '.' + d1 + ' “?',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        'Hängt man am Ende einer Dezimalzahl „0“ an oder streicht sie, bleibt der Wert gleich (' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0); fügt man aber in der Mitte eine 0 ein, ändert sich der Wert!', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Schreibe die Dezimalzahl „ ' + w + '.' + d1 + ' 00“ in der einfachsten Schreibweise:',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        'Streicht man die überflüssigen Endnullen, erhält man ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, 'Schreibe die Dezimalzahl „ ' + pack[0] + ' “ als vollständig gekürzter Bruch:',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' als Bruch schreiben und vollständig kürzen ergibt ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, 'Schreibe „ ' + dollars + ' Dollar ' + cents + ' Cent“ als Dezimalzahl in „Euro“ (auf zwei Nachkommastellen):',
        ans + ' Euro', [dollars + '.' + cents + ' Euro', (dollars + cents / 10).toFixed(2) + ' Euro', (dollars * 10 + cents / 10).toFixed(2) + ' Euro'],
        '1 Euro = 100 Cent, ' + cents + ' Cent = ' + (cents / 100).toFixed(2) + ' Euro, zusammen also ' + ans + ' €.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, 'Schreibe „ ' + m + ' Meter ' + cm + ' cm“ als Dezimalzahl in „m“:',
        ans + ' m', [H.fmt(m + cm / 10, 2) + ' m', (m * 100 + cm) + ' m', H.fmt(m + cm / 1000, 3) + ' m'],
        '1 m = 100 cm, ' + cm + ' Zentimeter = ' + (cm / 100) + ' m, zusammen also ' + ans + ' Meter.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, 'Vergleiche „ ' + x + ' “ und „ ' + y + ' “, welche Dezimalzahl ist größer?',
        x + ' ist größer', [y + ' ist größer', 'Beide sind gleich groß', 'Nicht vergleichbar'],
        'Zuerst die Zehntelstelle vergleichen: ' + x + ' = ' + x + ' 0, an der Zehntelstelle ist ' + a + ' ＞ ' + b + ', daher ist ' + x + ' größer (nicht denken, dass mehr Stellen automatisch größer bedeutet!).', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, 'Die Dezimalzahl „ ' + w + '.' + d1 + d2 + ' “ enthält insgesamt wie viele 0.01?',
        cnt + ' Stück', [d2 + ' Stück', (d1 * 10 + d2) + ' Stück', (cnt * 10) + ' Stück'],
        '1 = 100 × 0.01, 0.1 = 10 × 0.01, insgesamt also ' + cnt + ' × 0.01.', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'Eine Zahl besteht aus ' + w + ' Einer und ' + c + ' × 0.01 — wie lautet das als Dezimalzahl?',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        'Steht an der Zehntelstelle keine Ziffer, muss 0 als Platzhalter ergänzt werden: ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, 'Bei welcher der folgenden Dezimalzahlen „ändert sich“ der Wert, wenn man alle „0“ streicht?',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' hat die 0 an der Zehntelstelle (als Platzhalter in der Mitte); streicht man sie, wird daraus ' + w + '.' + d + ', der Wert wird größer! Bei den anderen drei stehen die 0 nur am Ende.',
        { mode: 'mc', trap: 'Nullen in der Mitte darf man nicht streichen, nur Endnullen' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, 'Schreibe „ ' + c + ', ' + a + ', ' + d + ', ' + b + ' “ von 【klein nach groß】 (nur bei alles richtig gibt es Punkte):',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        'Zerlege ' + c + ' mit ergänzter Null als ' + c + ' 0 betrachten, stellenweise vergleichen ergibt ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: 'Dezimalzahl mit 1 Nachkommastelle fälschlich für kleiner halten' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, 'Im 100-m-Sprint-Finale: ' + p[0] + ' lief ' + t2 + ' s, ' + p[1] + ' lief ' + t1 + ' s, ' + p[2] + ' lief ' + t3 + ' s. Wer hat gewonnen?',
        p[1], [p[0], p[2], p[0] + ' und ' + p[1] + ' Gleichstand auf Platz 1'],
        'Beim Laufen ist weniger Zeit schneller! 13.85 < 13.90 < 14.02, also ' + p[1] + ' hat gewonnen (nicht die größte Zahl wählen!).',
        { mode: 'mc', trap: 'Beim Laufen ist die kürzere Zeit schneller' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, 'Wie viele Dezimalzahlen mit „zwei Nachkommastellen“ liegen zwischen „0.5“ und „0.6“ (ohne 0.5 und 0.6)?',
        '9 Zahlen', ['0', '10 Zahlen', 'Unendlich viele'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59 — genau 9 Zahlen mit zwei Nachkommastellen (ohne Begrenzung der Stellen wären es unendlich viele).',
        { mode: 'mc', trap: 'Anzahl der Dezimalzahlen mit 2 Nachkommastellen (9, nicht 0 oder 10)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, 'Schreibe „ ' + m + ' Meter ' + cm + ' cm“ als Dezimalzahl in „m“ geschrieben — was ist die richtige Antwort?',
        m + '.0' + cm + ' m', [m + '.' + cm + ' m', m + '.' + cm + ' 0 m', '0.' + m + cm + ' m'],
        cm + ' Zentimeter = ' + cm + '/100 m = 0.0 ' + cm + ' m; an der Zehntelstelle muss eine 0 ergänzt werden, also ' + m + '.0' + cm + ' m (' + m + '.' + cm + ' m sind ' + m + ' Meter ' + (cm * 10) + ' Zentimeter!).',
        { mode: 'mc', trap: 'Bei einstelligen cm in m die 0 an der Zehntelstelle vergessen' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, 'In der Dezimalzahl „ ' + d + '.0' + d + ' “: Wie vielmal so groß ist die „ ' + d + ' “ an der Einerstelle wie die „ ' + d + ' “ an der Hundertstelstelle?',
        '100-mal so groß', ['10-mal', '1000-mal so groß', '1-mal so groß'],
        'Die Einerstelle steht für ' + d + ', die Hundertstelstelle steht für 0.0 ' + d + ', zwei Stellen Abstand (10 × 10), also 100-mal so groß!',
        { mode: 'mc', trap: 'Zwei Stellen Abstand bedeutet 100-fach statt 10-fach' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(Knobelaufgabe) Bilde aus den Ziffernkarten „0, 3, 5, 8“ und dem Dezimalpunkt (jeweils einmal verwendet) die „kleinste Dezimalzahl mit zwei Nachkommastellen, die größer als 3 ist“. Wie lautet diese Zahl?',
        '30.58', ['3.058', '35.08', '3.58'],
        'Es muss eine Zahl mit „zwei Nachkommastellen“ sein und alle vier Karten müssen verwendet werden, daher hat der Vorkommateil zwei Stellen. Damit die Zahl größer als 3 und möglichst klein ist, wählt man 30 vor dem Punkt und 58 danach, also 30.58 (3.058 hat drei Nachkommastellen und passt nicht!).',
        { mode: 'mc', trap: 'Genau 2 Nachkommastellen und alle 4 Karten verwenden' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(Sachaufgabe) Beim Standweitsprung-Wettbewerb: ' + p[0] + ' sprang 1.65 m, ' + p[1] + ' sprang 1.7 m, ' + p[2] + ' sprang 1 m 68 cm. Ordne vom 1. bis zum 3. Platz (nur bei komplett richtiger Reihenfolge gibt es Punkte):',
        p[1] + ' (1. Platz), ' + p[2] + ' (2. Platz), ' + p[0] + ' (3. Platz)',
        [p[2] + ' (1. Platz), ' + p[0] + ' (2. Platz), ' + p[1] + ' (3. Platz)', p[0] + ' (1. Platz), ' + p[2] + ' (2. Platz), ' + p[1] + ' (3. Platz)', p[1] + ' (1. Platz), ' + p[0] + ' (2. Platz), ' + p[2] + ' (3. Platz)'],
        'Alles in m umrechnen: ' + p[1] + ' 1.70 m > ' + p[2] + ' 1.68 m > ' + p[0] + ' 1.65 m (je weiter der Sprung, desto besser der Platz!).',
        { mode: 'mc', trap: 'Einheiten angleichen und Nullen bei einer Nachkommastelle zum Vergleichen ergänzen' });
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
      return H.mkQ(1, 'Rechne: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        'Dezimalpunkte untereinander schreiben und addieren: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Rechne: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Mit ausgerichteten Dezimalpunkten stellenweise addieren, Endnullen weglassen ergibt ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, 'Rechne: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        'Dezimalpunkte ausrichten; reicht die Zehntelstelle nicht, 1 von der Einerstelle entbündeln: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, 'Rechne: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        'Mit ausgerichteten Dezimalpunkten und Entbündeln subtrahieren ergibt ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' = (Achte darauf, die Dezimalpunkte auszurichten, nicht die Endziffern!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Zerlege ' + a + ' als ' + a.toFixed(2) + ' schreiben und mit ausgerichteten Dezimalpunkten addieren: ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Bei ganzen Zahlen steht der Dezimalpunkt rechts von der Einerstelle (' + a + '.00), ausgerichtet addiert ergibt das ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' kaufte für ' + p1.toFixed(1) + ' Euro ein(e) ' + i1 + ' und für ' + p2.toFixed(1) + ' Euro ein(e) ' + i2 + '. Wie viel Dollar muss sie insgesamt bezahlen?',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' €.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' Höhe ' + h1.toFixed(2) + ' m, ' + p[1] + ' Höhe ' + h2.toFixed(2) + ' Meter. ' + p[0] + ' ist größer als ' + p[1] + ' — um wie viel m?',
        H.fmt(diff, 2) + ' m', [H.fmt(H.rd(h1 + h2, 2), 2) + ' m', H.fmt(H.rd(diff + 0.1, 2), 2) + ' m', H.fmt(H.rd(diff + 0.02, 2), 2) + ' m'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' Meter.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'Rechentrick: ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Zuerst ' + a + ' + ' + c + ' zu 10 ergänzen, dann addieren: ' + b + ' ergibt ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Rechne: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = (überflüssige Endnullen streichen)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + ', nach Streichen der Endnullen ergibt das ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'Rechentrick: ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        'Zwei Zahlen nacheinander subtrahieren = ihre Summe subtrahieren: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, 'Welche der folgenden ganzen Zahlen liegt am nächsten an „ ' + a + ' + ' + b + ' “?',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + ', die Summe beträgt ungefähr ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Rechne: ' + a + ' − ' + b.toFixed(2) + ' = (Achte auf das Ergänzen von .00 und mehrfaches Entbündeln!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Man muss ' + a + ' mit ergänzten Nullen schreiben als ' + a + '.00 und dann subtrahieren: ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (Häufigster Fehler: den Nachkommateil einfach abschreiben, ohne zu entbündeln!).',
        { mode: 'fill', trap: 'Ganze Zahl minus Dezimalzahl: .00 und Entbündeln vergessen' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Rechne: ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' = (Nicht vergessen, beim Minuenden an der Hundertstelstelle eine 0 zu ergänzen!)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Zerlege ' + a.toFixed(1) + ' schreiben als ' + a.toFixed(2) + ' und dann mit Entbündeln subtrahieren: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: '1 Nachkommastelle minus 2: Hundertstel-Null vergessen' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' Es gibt ' + a.toFixed(1) + ' Euro, im Vergleich zu ' + p[1] + ' „weniger“ um ' + diff.toFixed(2) + ' €. ' + p[1] + ' hat wie viel Euro?',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ' ist größer als ' + p[1] + ' weniger, also ' + p[1] + ' hat mehr, also addieren: ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' Euro (bei „weniger“ nicht vorschnell subtrahieren!).',
        { mode: 'fill', trap: 'Umkehrvergleich: „weniger“ bedeutet hier addieren' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, 'In einer Saftflasche waren ursprünglich ' + L + ' L Saft, Mama gießt noch ' + ml + ' mL dazu. Wie viel „L“ Saft sind jetzt insgesamt in der Flasche?',
        H.fmt(ans, 2) + ' L', [H.fmt(H.rd(L + ml, 2), 2) + ' L', H.fmt(H.rd(L + ml / 100, 2), 2) + ' L', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' L'],
        'Zuerst Einheiten angleichen: ' + ml + ' Milliliter = ' + (ml / 1000) + ' L; zusammen ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' L.',
        { mode: 'fill', trap: 'L und mL ohne Umrechnung direkt addiert' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, 'Rechne: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Zuerst die Klammer berechnen: ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + '; dann rechnen: ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Beim Auflösen der Klammer Vorzeichen nicht geändert und Entbündeln vergessen' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'Mia rechnet „ ' + a + ' + ' + b + ' “ aus und liest bei ' + b + ' — hier wurde der Dezimalpunkt übersehen (eine Stelle nach rechts verschoben), sodass mit ' + (b * 10).toFixed(1) + ' addiert wurde. Um wie viel ist ihr falsches Ergebnis größer als das richtige?',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'Falsches Ergebnis = ' + wrong + ', richtiges Ergebnis = ' + right + '; größer um ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: 'Dezimalpunkt falsch gelesen, Unterschied berechnen' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Sachaufgabe mit Rechenweg) ' + name + ' kaufte in der Buchhandlung ein Geschichtenbuch für ' + p1.toFixed(1) + ' Euro und ein Federmäppchen für ' + p2.toFixed(1) + ' Euro. An der Kasse löste sie einen 10-Euro-Gutschein ein (10 Euro Abzug vom Gesamtpreis). Sie bezahlt mit einem 100-Euro-Schein. Wie viel Euro Wechselgeld bekommt sie zurück? (Rechenausdruck mit Klammern angeben)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        'Rechenausdruck: 100 - (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' €.',
        { mode: 'word', trap: 'Gutscheinabzug und Wechselgeld mit Klammern' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(Sachaufgabe mit Rechenausdruck) Ein Kanister Erdnussöl wiegt mit Kanister zusammen ' + full.toFixed(2) + ' kg; nachdem die „Hälfte“ des Erdnussöls verbraucht wurde, wiegt er mit Kanister zusammen ' + half.toFixed(2) + ' Kilogramm. Wie viel Kilogramm Erdnussöl waren ursprünglich im Eimer? Wie viel Kilogramm wiegt der leere Eimer?',
        'Erdnussöl ' + H.fmt(oil, 1) + ' Kilogramm, leerer Eimer ' + empty.toFixed(2) + ' Kilogramm',
        ['Erdnussöl ' + H.fmt(oil / 2, 1) + ' Kilogramm, leerer Eimer ' + empty.toFixed(2) + ' Kilogramm',
         'Erdnussöl ' + H.fmt(oil, 1) + ' Kilogramm, leerer Eimer ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' Kilogramm',
         'Erdnussöl ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' Kilogramm, leerer Eimer ' + empty.toFixed(2) + ' Kilogramm'],
        'Gewicht des halben Öls = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' Kilogramm; gesamtes Öl = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' Kilogramm; leerer Eimer = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' Kilogramm.',
        { mode: 'word', trap: 'Gesamtgewicht mit Eimer minus Gewicht mit halbem Öl (ohne Eimergewicht)' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, 'Sieh dir die Abbildung an und berechne den Umfang dieses Rechtecks:',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        'Umfang des Rechtecks = (Länge + Breite) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, 'Sieh dir die Abbildung an und berechne den Umfang dieses Quadrats:',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        'Umfang des Quadrats = Seitenlänge × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Der Umfang eines quadratischen Taschentuchs beträgt ' + p + ' Zentimeter. Wie lang ist eine Seite in Zentimetern?',
        s + ' Zentimeter', [(p / 2) + ' Zentimeter', (p - 4) + ' Zentimeter', (s * s) + ' Zentimeter'],
        'Seitenlänge des Quadrats = Umfang ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' Zentimeter.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, 'Der Umfang eines rechteckigen Bilderrahmens beträgt ' + p + ' cm, die Länge ist ' + L + ' cm. Wie groß ist seine Breite in cm?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'Länge + Breite = ' + p + ' ÷ 2 = ' + (L + W) + ' cm; Breite = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (nicht vergessen, durch 2 zu teilen!).', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, 'Sieh dir das L-förmige Vieleck in der Abbildung an (alle Winkel sind rechte Winkel). Bestimme seinen Umfang durch Verschieben der Seiten:',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'Verschiebt man die waagerechte und senkrechte innere Kante nach außen, entsteht genau ein vollständiges Rechteck mit der Länge ' + L + ' cm lang und ' + W + ' cm! Umfang = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, 'Ein rechteckiges Basketballfeld ist ' + L + ' Meter lang und ' + W + ' Meter breit. Lukas läuft ' + laps + ' Runden am Spielfeldrand entlang. Wie viele Meter ist er insgesamt gelaufen?',
        tot + ' m', [p + ' m', ((L + W) * laps) + ' m', (L * W * laps) + ' m'],
        'Umfang für 1 Runde = (' + L + ' + ' + W + ') × 2 = ' + p + ' m; ' + laps + ' Runden = ' + p + ' × ' + laps + ' = ' + tot + ' Meter.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, 'Ein Rechteck ist ' + W + ' Zentimeter breit. Die Länge ist doppelt so groß wie die Breite. Wie groß ist sein Umfang in Zentimetern?',
        p + ' Zentimeter', [(L + W) + ' Zentimeter', (W * 4) + ' Zentimeter', (L * W) + ' Zentimeter'],
        'Länge = ' + W + ' × 2 = ' + L + ' Zentimeter; Umfang = (' + L + ' + ' + W + ') × 2 = ' + p + ' Zentimeter.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, 'Die vier Seiten eines unregelmäßigen Vierecks sind ' + a + ' cm, ' + b + ' cm, ' + c + ' cm und ' + d + ' cm lang. Wie groß ist sein Umfang in cm?',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        'Die vier äußeren Seitenlängen addieren: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? 'Regelmäßiges Fünfeck' : (sides === 6 ? 'Regelmäßiges Sechseck' : 'Regelmäßiges Achteck');
      return H.mkQ(1, 'Wie viele gerade Seiten hat ein ' + sName + ': Jede Seite ist ' + len + ' cm lang. Wie groß ist sein Umfang in cm?',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' Es gibt ' + sides + ' gleich lange Seiten, Umfang = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, 'Welche Aussage über den Begriff „Umfang“ ist richtig?',
        'Der Umfang ist die Gesamtlänge der äußeren Begrenzungslinie einer geschlossenen ebenen Figur und wird in Längeneinheiten (z. B. cm, m) gemessen.',
        ['Der Umfang ist die Größe der Innenfläche einer Figur und wird in cm² gemessen.', 'Ein Rechteck mit größerem Umfang hat immer auch einen größeren Flächeninhalt.', 'Trennlinien im Inneren einer Figur müssen ebenfalls zum Umfang gezählt werden.'],
        'Beim Umfang zählt nur die Gesamtlänge der äußersten Umrandung, die Einheit ist cm oder m (nicht cm²), und innere Linien werden nicht mitgerechnet.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, 'Ein rechteckiger Schreibtisch ist ' + W + ' cm breit, die Länge ist um ' + d + ' cm größer als die Breite. Wie groß ist der Umfang der Tischplatte in cm?',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'Länge = ' + W + ' + ' + d + ' = ' + L + ' cm; Umfang = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, 'Zwei Quadrate mit jeweils einer Seitenlänge von ' + s + ' cm werden nebeneinander zu einem großen Rechteck zusammengelegt. Wie groß ist der Umfang dieses großen Rechtecks in cm?',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        'Neues Rechteck: Länge ' + (2 * s) + ' cm lang und ' + s + ' cm, Umfang = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (die 2 aneinanderliegenden Seiten liegen innen und zählen nicht zum Umfang!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, 'Sieh dir das U-förmige Vieleck in der Abbildung an (alle Winkel sind rechte Winkel) und berechne seinen Umfang: (Vorsicht bei den zwei nach innen gehenden senkrechten Kanten oben!)',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        'Umfang des äußeren Rechtecks = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm; wenn man die untere Kante der Einbuchtung nach oben verschiebt, bleiben links und rechts noch 2 nach innen gehende Seiten der Tiefe ' + nd + ' cm übrig, also ist der Gesamtumfang = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: 'Bei der U-Form die zwei nach innen gehenden Seiten beim Umfang vergessen' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, 'Ein Gärtner zäunt entlang einer langen Mauer ein rechteckiges Blumenbeet ein, das ' + L + ' Meter lang und ' + W + ' Meter breit ist (an der Mauerseite wird kein Zaun benötigt). Wie viele Meter Zaun braucht er mindestens?',
        minFence + ' m', [(2 * (L + W)) + ' m', (2 * L + W) + ' m', (L + W) + ' m'],
        'Die längere Seite (' + L + ' Meter) an die Wand zu legen spart am meisten Zaun: mindestens 1 Länge + 2 Breiten = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' m!',
        { mode: 'fill', trap: 'Zaun an einer Wand: nur 3 Seiten einzäunen (längste Seite an der Wand spart am meisten)' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'Ein Draht, der genau zu einem Rechteck ( ' + L + ' cm lang und ' + W + ' cm) geformt ist, wird aufgebogen und neu zu einem Quadrat gebogen. Wie lang ist eine Seite dieses Quadrats in cm?',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        'Gesamtlänge des Drahtes (Umfang) bleibt gleich = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm; Seitenlänge des Quadrats = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: 'Beim Umformen bleibt der Umfang gleich' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, 'Von einem quadratischen Blatt Papier mit Seitenlänge ' + big + ' cm wird an einer Ecke ein kleines Quadrat mit Seitenlänge ' + cut + ' cm abgeschnitten. Wie groß ist der „Umfang“ des übrig bleibenden L-förmigen Papiers in cm?',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'Wenn an der Ecke ein kleines Quadrat abgeschnitten wird, entsprechen die zwei neuen Kanten der Lücke genau den zwei abgeschnittenen Außenkanten. Nach dem Verschieben bleibt der Umfang völlig gleich, nämlich ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: 'Ecke abschneiden: fälschlich gedacht, der Umfang werde kürzer' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, 'Eine rechteckige Pinnwand ist ' + L_m + ' Meter lang und ' + W_cm + ' Zentimeter breit. Um den äußeren Rahmen soll rundherum eine Borte geklebt werden. Wie viele „Zentimeter“ Borte werden insgesamt benötigt?',
        p + ' Zentimeter', [Math.round(2 * (L_m + W_cm)) + ' Zentimeter', (L_cm + W_cm) + ' Zentimeter', (p / 100) + ' Zentimeter'],
        L_m + ' Meter = ' + L_cm + ' Zentimeter; Umfang = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' Zentimeter.',
        { mode: 'fill', trap: 'Meter und Zentimeter vor der Umfangsberechnung nicht umgerechnet' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'Ein rechteckiges Blatt Papier ist ' + L + ' cm lang und ' + W + ' cm breit. Es wird entlang der Mittellinie parallel zur „Breite“ in zwei Teile geschnitten, sodass zwei kleine Rechtecke entstehen. Um wie viele cm ist die Summe der Umfänge der beiden kleinen Rechtecke größer als vorher?',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        'Durch einen Schnitt entstehen 2 neue Schnittkanten der Länge ' + W + ' cm, daher vergrößert sich der Gesamtumfang um ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: 'Beim Durchschneiden kommen zwei Schnittkanten zur Länge hinzu' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Aus einem rechteckigen Karton ( ' + L + ' cm lang und ' + W + ' cm) wird das größtmögliche Quadrat ausgeschnitten. Wie groß ist der Umfang des übrig bleibenden kleinen Rechtecks in cm?',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        'Seitenlänge des größten Quadrats = ' + W + ' cm; die beiden Seiten des restlichen kleinen Rechtecks sind ' + W + ' cm und (' + L + ' − ' + W + ') = ' + remW + ' cm; Umfang = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: 'Umfang des Restrechtecks nicht als großen minus kleinen Umfang berechnen' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(Knobelaufgabe) 3 genau gleiche kleine Rechtecke ( ' + L + ' cm lang und ' + w + ' cm) werden nebeneinander zu einem großen Quadrat zusammengelegt. Wie groß ist der Unterschied zwischen dem Umfang jedes kleinen Rechtecks und dem Umfang des großen Quadrats in cm?',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        'Seitenlänge des großen Quadrats = ' + L + ' cm lang, Umfang = ' + L + ' × 4 = ' + bigP + ' cm; Umfang des kleinen Rechtecks = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm; Unterschied = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: 'Seitenverhältnis zusammengesetzter Figuren und Umfangsvergleich' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, 'Sieh dir die Abbildung an und berechne den Flächeninhalt dieses Rechtecks:',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        'Flächeninhalt des Rechtecks = Länge × Breite = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, 'Sieh dir die Abbildung an und berechne den Flächeninhalt dieses Quadrats:',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        'Flächeninhalt des Quadrats = Seitenlänge × Seitenlänge = ' + s + ' × ' + s + ' = ' + area + ' cm² (auf keinen Fall mit 4 multiplizieren!).',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['Flächeninhalt eines Klassenzimmerbodens', 'Quadratmeter (m²)', 'Quadratzentimeter (cm²)', 'Meter (m)', 'Zentimeter (cm)'],
        ['Flächeninhalt einer Chipkarte', 'Quadratzentimeter (cm²)', 'Quadratmeter (m²)', 'Zentimeter (cm)', 'Meter (m)'],
        ['Flächeninhalt eines Basketballfeldes', 'Quadratmeter (m²)', 'Quadratzentimeter (cm²)', 'Meter (m)', 'Kilometer (km)'],
        ['Flächeninhalt des Einbands eines Mathematikhefts', 'Quadratzentimeter (cm²)', 'Quadratmeter (m²)', 'Zentimeter (cm)', 'Millimeter (mm)']
      ]);
      return H.mkQ(1, 'Zum Messen von „ ' + pack[0] + ' “ – welche Einheit eignet sich am besten?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Für große Flächen wie Räume oder Sportplätze verwendet man Quadratmeter (m²); für Karten oder Bucheinbände verwendet man Quadratzentimeter (cm²).', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, 'Der Flächeninhalt eines rechteckigen Posters beträgt ' + area + ' cm², die Länge ist ' + L + ' cm. Wie groß ist seine Breite in cm?',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        'Breite = Flächeninhalt ÷ Länge = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, 'Der Flächeninhalt einer quadratischen Bodenfliese beträgt ' + area + ' Quadratzentimeter. Wie lang ist eine Seite in Zentimetern?',
        s + ' Zentimeter', [(area / 4) + ' Zentimeter', (area / 2) + ' Zentimeter', (s + 1) + ' Zentimeter'],
        'Weil ' + s + ' × ' + s + ' = ' + area + ', also beträgt die Seitenlänge ' + s + ' Zentimeter (den Flächeninhalt nicht durch 4 teilen!).', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, 'Ein rechteckiger Computerraum ist ' + L + ' Meter lang und ' + W + ' Meter breit. Wie groß ist die Fläche seines Bodens in Quadratmetern?',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        'Flächeninhalt = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, 'Auf Karopapier, bei dem jedes Kästchen 1 cm² groß ist, bedeckt eine Figur ' + cnt + ' ganze Kästchen und 4 halbe Kästchen. Wie groß ist der Flächeninhalt dieser Figur in cm²?',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '4 halbe Kästchen ergeben 2 ganze Kästchen, Gesamtfläche = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, 'Ein Rechteck ist ' + W + ' cm, die Länge ist dreimal so groß wie die Breite. Wie groß ist sein Flächeninhalt in cm²?',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'Länge = ' + W + ' × 3 = ' + L + ' cm; Flächeninhalt = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, '2 rechteckige Aufkleber ( ' + L + ' cm lang und ' + W + ' cm) werden ohne Überlappung zusammengeklebt. Wie groß ist der gesamte Flächeninhalt in cm²?',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Ohne Überlappung werden die Flächeninhalte einfach addiert: ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'Ein Wohnzimmer ist ' + L + ' Meter lang und ' + W + ' Meter breit. Das Verlegen von Holzboden kostet pro Quadratmeter ' + rate + ' Dollar. Wie viele Dollar muss man insgesamt bezahlen?',
        cost + ' Euro', [(2 * (L + W) * rate) + ' Euro', (area + rate) + ' Euro', (cost + rate) + ' Euro'],
        'Flächeninhalt = ' + L + ' × ' + W + ' = ' + area + ' m²; Kosten = ' + area + ' × ' + rate + ' = ' + cost + ' €.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, 'Ein Quadrat mit 8 cm Seitenlänge und ein Rechteck mit 10 cm Länge und 6 cm Breite haben den gleichen Umfang (beide 32 cm). Welches hat den größeren Flächeninhalt und um wie viele cm² ist er größer?',
        'Das Quadrat ist größer, um 4 cm²', ['Das Rechteck ist größer, um 4 cm²', 'Beide haben den gleichen Flächeninhalt', 'Das Quadrat ist größer, um 8 cm²'],
        'Flächeninhalt des Quadrats = 8 × 8 = 64 cm²; Flächeninhalt des Rechtecks = 10 × 6 = 60 cm²; bei gleichem Umfang hat das Quadrat den größten Flächeninhalt (4 cm² größer).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, 'Wenn man die Seitenlänge eines Quadrats auf das ' + k + ' -Fache vergrößert, auf das Wievielfache vergrößert sich sein Flächeninhalt?',
        (k * k) + ' -mal', [k + ' -mal', (k * 4) + ' -mal', (k * 2) + ' -mal'],
        'Neuer Flächeninhalt = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a², also das ' + (k * k) + ' -Fache!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' Quadratmeter (' + m2 + ' m²) entsprechen wie vielen Quadratzentimetern (cm²)? (Achtung: Der Umrechnungsfaktor ist nicht 100!)',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm, daher 1 m² = 100 × 100 = 10 000 cm²; ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Quadratmeter in Quadratzentimeter fälschlich mit Faktor 100 statt 10 000 umgerechnet' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, 'Der „Umfang“ eines quadratischen Blumenbeets beträgt ' + p + ' Meter. Wie groß ist sein „Flächeninhalt“ in Quadratmetern?',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'Zuerst aus dem Umfang die Seitenlänge berechnen = ' + p + ' ÷ 4 = ' + s + ' Meter; dann den Flächeninhalt berechnen = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: 'Aus dem Umfang den Flächeninhalt eines Quadrats berechnen' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'Der Umfang eines Rechtecks beträgt ' + p + ' cm, die Länge ist ' + L + ' cm. Wie groß ist der Flächeninhalt in cm²?',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        'Breite = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm; Flächeninhalt = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Rechteck-Umfang: Bei der Rückrechnung der Breite ÷ 2 vergessen vor dem Flächeninhalt' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, 'Ein quadratisches Bastelpapier hat einen Flächeninhalt von ' + area + ' Quadratzentimetern. Wie viele Zentimeter beträgt sein „Umfang“?',
        p + ' Zentimeter', [s + ' Zentimeter', (area / 2) + ' Zentimeter', (area) + ' Zentimeter'],
        'Zuerst aus ' + s + ' × ' + s + ' = ' + area + ' die Seitenlänge ' + s + ' cm bestimmen; Umfang = ' + s + ' × 4 = ' + p + ' Zentimeter.',
        { mode: 'fill', trap: 'Aus dem Flächeninhalt auf den Umfang schließen' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, 'Ein rechteckiger langer Tisch ist ' + L_m + ' Meter lang und ' + W_cm + ' cm breit. Wie groß ist der Flächeninhalt der Tischplatte in Quadratzentimetern?',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' Meter = ' + Math.round(L_m * 100) + ' cm; Flächeninhalt = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Meter und Zentimeter vor Berechnung des Flächeninhalts nicht angeglichen' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'Aus einem rechteckigen Blatt (Länge ' + L + ' cm lang und ' + W + ' cm wird das größtmögliche Quadrat ausgeschnitten. Wie groß ist der Flächeninhalt des restlichen Papiers in cm²?',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        'Seitenlänge des größten Quadrats = Breite ' + W + ' cm; restlicher Flächeninhalt = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: 'Größtes Quadrat ausschneiden und Restfläche berechnen' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Eine rechteckige Küche ist ' + L_m + ' Meter lang und ' + W_m + ' m breit. Der Boden wird vollständig mit quadratischen Bodenfliesen (Seitenlänge ' + tileCm + ' cm) ausgelegt. Wie viele Fliesen werden insgesamt benötigt?',
        tiles + ' Stück', [(L_m * W_m) + ' Stück', (tiles / 100) + ' Stück', Math.round((L_m * W_m * 100) / tileCm) + ' Stück'],
        'Zuerst die Einheiten angleichen: Länge ' + (L_m * 100) + ' cm ergibt ' + ((L_m * 100) / tileCm) + ' Fliesen, Breite ' + (W_m * 100) + ' cm ergibt ' + ((W_m * 100) / tileCm) + ' Fliesen; insgesamt werden benötigt: ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' Stück.',
        { mode: 'word', trap: 'Einheitenumrechnung beim Fliesenlegen (1 m² = 10 000 cm²)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(Knobelaufgabe) Ein Gärtner hat einen Zaun mit der Länge ' + len + ' m und möchte damit ein rechteckiges Blumenbeet (einschließlich Quadrat) einzäunen, dessen vier Seiten ganze Meter messen. Wie groß kann der Flächeninhalt dieses Beetes höchstens in Quadratmetern sein?',
        maxA + ' Quadratmeter', [(len * len) + ' Quadratmeter', ((s + 1) * (s - 1)) + ' Quadratmeter', ((s + 2) * (s - 2)) + ' Quadratmeter'],
        'Der Umfang beträgt fest ' + len + ' m, Länge + Breite = ' + (len / 2) + ' m; je näher beide Zahlen beieinanderliegen, desto größer ist das Produkt. Bei Länge = Breite = ' + s + ' m (Quadrat) ist der Flächeninhalt am größten: ' + s + ' × ' + s + ' = ' + maxA + ' Quadratmeter!',
        { mode: 'word', trap: 'Bei gleichem Umfang hat das Quadrat den größten Flächeninhalt' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, 'Sieh dir das abgebildete L-förmige Vieleck an (alle Winkel sind rechte Winkel) und berechne seinen Flächeninhalt:',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Ergänzungsmethode: großes Rechteck ' + L + ' × ' + W + ' = ' + (L * W) + ' cm², minus Lücke oben rechts (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm², ergibt ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, 'Sieh dir die abgebildete U-förmige Figur an (alle Winkel sind rechte Winkel) und berechne ihren Flächeninhalt:',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        'Ergänzungsmethode: äußeres Rechteck ' + L + ' × ' + W + ' - Einbuchtung ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, 'Ein rechteckiger Holzbilderrahmen hat außen eine Länge von ' + L + ' cm und außen eine Breite von ' + W + ' cm. In der Mitte ist ein Rechteck mit der Länge ' + inL + ' cm lang und ' + inW + ' cm für ein Foto ausgeschnitten. Wie groß ist der Flächeninhalt des Holzrahmens in cm²?',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        'Flächeninhalt des Holzrahmens = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, 'Ein „T-förmiges“ Schild wird ohne Überlappung aus einem oberen Querbalken mit der Länge ' + topL + ' cm und der Höhe ' + topW + ' cm sowie einem unteren senkrechten Balken mit der Breite ' + stemW + ' cm und der Höhe ' + stemH + ' cm zusammengesetzt. Wie groß ist der gesamte Flächeninhalt in cm²?',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        'Zerlegungsmethode: Querbalken ' + (topL * topW) + ' + senkrechter Balken ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, 'Eine abgestufte Plattform (umgekehrtes T) besteht unten aus einem Rechteck mit der Länge ' + botL + ' Meter lang und ' + botH + ' m und einem oben angesetzten Quadrat mit der Seitenlänge ' + topS + ' m. Wie groß ist der gesamte Flächeninhalt in Quadratmetern?',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        'Zerlegungsmethode: ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, 'Zwei Quadrate mit den Seitenlängen ' + s1 + ' cm und ' + s2 + ' cm werden nebeneinander zusammengesetzt (ohne Überlappung). Wie groß ist der gesamte Flächeninhalt in cm²?',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        'Gesamter Flächeninhalt = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, 'Seitenansicht einer dreistufigen Treppe: Jede Stufe ist ' + w + ' cm breit, die Höhen der drei Stufen betragen der Reihe nach ' + h1 + ' cm, ' + (2 * h1) + ' cm und ' + (3 * h1) + ' cm. Wie groß ist ihr gesamter Flächeninhalt in cm²?',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        'Senkrecht in drei Rechtecke zerschneiden und addieren: ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, 'Von einem quadratischen Blatt Papier mit Seitenlänge ' + big + ' cm wird an jeder der vier Ecken ein kleines Quadrat mit der Seitenlänge ' + cut + ' cm abgeschnitten. Wie groß ist der Flächeninhalt des übrig bleibenden kreuzförmigen Kartons in cm²?',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        'Ergänzungsmethode: ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, 'Ein rechteckiger Park mit der Länge ' + L + ' Meter lang und ' + W + ' m hat in der Mitte einen quadratischen Fischteich mit der Seitenlänge ' + pool + ' m; die übrige Fläche wird vollständig mit Rasen belegt. Wie groß ist die Rasenfläche in Quadratmetern?',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        'Rasenfläche = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, 'Ein symmetrisches „H-förmiges“ Schild hat eine äußere Länge von ' + L + ' cm und der Höhe ' + W + ' cm. Oben und unten in der Mitte befindet sich jeweils eine rechteckige Aussparung mit der Breite ' + nw + ' cm und der Tiefe ' + nd + ' cm. Wie groß ist der Flächeninhalt des Schildes in cm²?',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        'Ergänzungsmethode: ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, 'Wenn man den Flächeninhalt desselben L-förmigen Vielecks mit der „Zerlegungsmethode“ und der „Ergänzungsmethode“ berechnet, welche Methode liefert das größere Ergebnis?',
        'Beide Methoden liefern genau denselben Flächeninhalt', ['Die Zerlegungsmethode liefert einen größeren Flächeninhalt', 'Die Ergänzungsmethode liefert einen größeren Flächeninhalt', 'Das hängt von der Größe der Figur ab'],
        'Ob man zerlegt und addiert oder zuerst ergänzt und dann abzieht – gemessen wird dasselbe Vieleck, der Flächeninhalt ist am Ende immer gleich!', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, 'Ein symmetrisches Kreuzzeichen besteht ohne Überlappung aus 5 Quadraten mit je einer Seitenlänge von ' + s + ' cm. Wie groß ist sein gesamter Flächeninhalt in cm²?',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        'Gesamter Flächeninhalt = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, 'Eine rechteckige Wiese ist ' + L + ' Meter lang und ' + W + ' m breit. In der Mitte wurden ein waagerechter und ein senkrechter Weg mit jeweils der Breite ' + rw + ' m als Kreuz angelegt. Wie groß ist der gesamte Flächeninhalt der übrigen Wiese in Quadratmetern? (Achtung: Die Kreuzung nicht doppelt abziehen!)',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        'Verschiebt man die Wege an den Rand, bildet die Wiese genau ein Rechteck mit der Länge (' + L + '−' + rw + ') m und der Breite (' + W + '−' + rw + ') m: ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (Wenn man beide Wege direkt abzieht, wird die Kreuzung einmal zu viel abgezogen!).',
        { mode: 'fill', trap: 'Überlappende Kreuzung von Wegen nicht doppelt abziehen' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, 'Ein rechteckiger Park mit der Länge ' + inL + ' Meter lang und ' + inW + ' m hat außen rundherum einen gleichmäßig ' + d + ' m breiten Kiesweg. Wie groß ist der Flächeninhalt dieses Kieswegs in Quadratmetern?',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        'Außen wird links, rechts, oben und unten jeweils ' + d + ' m addiert: äußere Länge = ' + inL + '+2×' + d + ' = ' + outL + ' m, äußere Breite = ' + inW + '+2×' + d + ' = ' + outW + ' m; Kiesweg = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (Auf keinen Fall nur 1-mal addieren: ' + d + '!)。',
        { mode: 'fill', trap: 'Bei einem äußeren Weg zu Länge und Breite jeweils die doppelte Breite addieren' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, 'Zwei rechteckige Kartons mit den Flächeninhalten ' + (L1 * W1) + ' cm² und ' + (L2 * W2) + ' cm² werden teilweise überlappend flach auf den Tisch gelegt. Der Flächeninhalt der Überlappung beträgt ' + ov + ' cm². Wie groß ist die insgesamt bedeckte Tischfläche in cm²?',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'Bedeckte Fläche = Summe beider Flächen - Überlappungsfläche = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: 'Bei der bedeckten Fläche die Überlappung nur 1-mal abziehen' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, 'Zur Überlappung: Die Kartons A und B haben die Flächeninhalte ' + a1 + ' cm² und ' + a2 + ' cm², und der Flächeninhalt der Überlappung beträgt ' + ov + ' cm². Wie groß ist der gesamte Flächeninhalt der „nicht überlappenden“ einlagigen Teile beider Kartons in cm²?',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'A einlagig = ' + a1 + '−' + ov + ', B einlagig = ' + a2 + '−' + ov + ', zusammen = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (Bei nicht überlappenden einlagigen Teilen muss 2-mal abgezogen werden!).',
        { mode: 'fill', trap: 'Bei nicht überlappender einlagiger Fläche die Überlappung 2-mal abziehen' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'Ein L-förmiger Raum besteht aus einem linken Rechteck (Breite ' + topW + ' m, Höhe ' + W + ' m) und einem rechts herausragenden Teil (Länge ' + (L - topW) + ' m, Höhe y m). Der gesamte Flächeninhalt des Raums beträgt ' + area + ' Quadratmeter. Berechne die Höhe y rechts:',
        rightH + ' m', [(W - rightH) + ' m', (rightH + 2) + ' m', Math.round(area / L) + ' m'],
        'Flächeninhalt links = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m²; Flächeninhalt rechts = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' Meter.',
        { mode: 'fill', trap: 'Aus dem zusammengesetzten Flächeninhalt die fehlende Seitenlänge berechnen' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, 'Eine rechteckige Wand ist ' + wallL + ' m, Höhe ' + wallH + ' m breit. In der Wand befinden sich eine Tür mit dem Flächeninhalt ' + doorA + ' m² und ein Fenster mit dem Flächeninhalt ' + winA + ' m² (Tür und Fenster werden nicht gestrichen). Wie groß ist der zu streichende Flächeninhalt der Wand in Quadratmetern?',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'Zu streichende Fläche = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: 'Bei der tatsächlich zu streichenden Fläche Tür und Fenster abziehen' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Die Abbildung zeigt den Grundriss eines L-förmigen Gemeinschaftsraums (Einheit: Meter). Der gesamte Raum soll mit rutschfestem Bodenbelag ausgelegt werden; der Preis pro Quadratmeter beträgt ' + rate + ' Dollar. Wie viele Dollar muss man insgesamt bezahlen?',
        cost + ' Euro', [(L * W * rate) + ' Euro', (2 * (L + W) * rate) + ' Euro', ((area + 10) * rate) + ' Euro'],
        'Flächeninhalt des Raums = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 Quadratmeter; Gesamtkosten = 122 × ' + rate + ' = ' + cost + ' €.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: 'Zuerst den Flächeninhalt mit der Ergänzungsmethode berechnen, dann mit dem Einzelpreis multiplizieren' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Ein rechteckiges Feld ist 22 m lang und 16 m breit. Es werden „2 senkrechte Wege“ und „1 waagerechter Weg“ angelegt, jeder Weg ist 2 m breit (dadurch wird das Feld in 6 kleine Rechtecke geteilt). Wie groß ist der gesamte Flächeninhalt der übrigen Ackerfläche in Quadratmetern?',
        ans + ' Quadratmeter', [((L - rw) * (W - rw)) + ' Quadratmeter', (L * W - 2 * rw * W - rw * L) + ' Quadratmeter', (L * W) + ' Quadratmeter'],
        'Verschiebungs- und Zusammenlegungsmethode: Länge minus 2 senkrechte Wege = 22 - 2 × 2 = 18 m; Breite minus 1 waagerechter Weg = 16 - 2 = 14 m; übrige Ackerfläche = 18 × 14 = ' + ans + ' Quadratmeter!',
        { mode: 'word', trap: 'Verschiebungs- und Zusammenlegungsmethode bei mehreren Längs- und Querwegen' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: 'Norden', opp: 'Süden' },
    { key: 'NE', name: 'Nordosten', opp: 'Südwesten' },
    { key: 'E', name: 'Osten', opp: 'Westen' },
    { key: 'SE', name: 'Südosten', opp: 'Nordwesten' },
    { key: 'S', name: 'Süden', opp: 'Norden' },
    { key: 'SW', name: 'Südwesten', opp: 'Nordosten' },
    { key: 'W', name: 'Westen', opp: 'Osten' },
    { key: 'NW', name: 'Nordwesten', opp: 'Südosten' }
  ];
  function genGridMap() {
    var ps = H.pickN(['Schule', 'Bibliothek', 'Sporthalle', 'Park', 'U-Bahn-Station', 'Einkaufszentrum', 'Schwimmbad', 'Postamt', 'Pavillon'], 9);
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
      return H.mkQ(1, 'Sieh dir die abgebildete Umgebungskarte an: „ ' + place + ' “ steht bei „ ' + m.items.C + ' “ aus in welcher Himmelsrichtung?',
        d.name, [d.opp, 'Norden', 'Osten'],
        'Mit ' + m.items.C + ' als Mittelpunkt in Richtung ' + place + ', befindet sich ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, 'Sieh dir das Bild an: Welcher Ort liegt von „ ' + m.items.C + ' “ – welcher Ort ist [' + d.name + ']?',
        m.items[d.key], bads,
        'Ab ' + m.items.C + ' in Richtung ' + d.name + ' schaut, ist das genau ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, 'Wie heißt die Richtung genau zwischen „Osten“ und „Süden“ im Chinesischen?',
        'Südosten', ['Süd-Ost-Richtung (南東方)', 'Südwesten', 'Nordosten'],
        'Im Chinesischen gilt bei den vier Nebenhimmelsrichtungen die Reihenfolge „zuerst Ost/West, dann Nord/Süd“: 東北 (Nordost), 東南 (Südost), 西北 (Nordwest), 西南 (Südwest) – umgekehrt wie im Englischen (NE, SE, NW, SW).', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, 'Welche Himmelsrichtung liegt genau gegenüber von „ ' + d.name + ' “ genau entgegengesetzt?',
        d.opp, [d.name, 'Norden', 'Westen'],
        'Osten steht Westen gegenüber, Süden Norden – die entgegengesetzte Richtung von ' + d.name + ' ist ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, 'Unter den acht Hauptrichtungen: Welche benachbarte Richtung kommt im Uhrzeigersinn als Nächstes nach „ ' + DIR_MAP[idx].name + ' “?',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        'Im Uhrzeigersinn gilt die Reihenfolge: Norden → Nordosten → Osten → Südosten → Süden → Südwesten → Westen → Nordwesten; die nächste Richtung ist ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, 'Schau dir das Bild an: Man startet bei „ ' + m.items.C + ' “ aufbrechen und zu „ ' + m.items[d.key] + ' “ gehen, in welche Richtung muss man gehen?',
        d.name, [d.opp, 'Nordosten', 'Südwesten'],
        'Ab ' + m.items.C + ' in Richtung ' + d.name + ' Direkt geradeaus ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Morgens geht die Sonne im Osten auf. Wenn ' + H.pick(H.NAMES) + ' Wenn du morgens mit dem Rücken zur Sonne stehst, in welche Richtung schaust du dann?',
        isRise ? 'Westen' : 'Westen', ['Osten', 'Süden', 'Norden'],
        'Die Sonne steht im Osten; mit dem Rücken zum Osten schaut man genau in die entgegengesetzte Richtung, nach Westen.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['Norden', 'rechts', 'Osten', 'Westen', 'Süden', 'Nordosten'],
        ['Norden', 'links', 'Westen', 'Osten', 'Süden', 'Nordwesten'],
        ['Osten', 'rechts', 'Süden', 'Norden', 'Westen', 'Südosten'],
        ['Süden', 'rechts', 'Westen', 'Osten', 'Norden', 'Südwesten']
      ]);
      return H.mkQ(1, 'Wenn du nach „ ' + pack[0] + ' “ schaust, welche Richtung liegt dann 【 ' + pack[1] + ' 】 von dir?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Stell dir beim Drehen „oben Norden, unten Süden, links Westen, rechts Osten“ vor: Wenn du nach ' + pack[0] + ' schaust, ist ' + pack[1] + ' im ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, 'Welche Himmelsrichtung liegt genau zwischen „Westen“ und „Norden“?',
        'Nordwesten', ['Westnorden', 'Nordosten', 'Südwesten'],
        'Die Richtung zwischen Westen und Norden heißt Nordwesten.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Sieh dir das Bild an: „ ' + m.items.NW + ' “ steht bei „ ' + m.items.SW + ' “ aus in welcher Himmelsrichtung?',
        'Norden', ['Süden', 'Nordwesten', 'Südwesten'],
        m.items.NW + ' und ' + m.items.SW + ' liegen in derselben Spalte, und ' + m.items.NW + ' liegt genau darüber, also im Norden!',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Sieh dir das Bild an: „ ' + m.items.NE + ' “ steht bei „ ' + m.items.NW + ' “ aus in welcher Himmelsrichtung?',
        'Osten', ['Westen', 'Nordosten', 'Nordwesten'],
        m.items.NE + ' und ' + m.items.NW + ' liegen in derselben Zeile, und ' + m.items.NE + ' liegt genau rechts daneben, also im Osten.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Schau dir das Bild an: Man startet bei „ ' + m.items.NW + ' “ diagonal nach „ ' + m.items.SE + ' “ gehst, in welche Richtung gehst du?',
        'Südosten', ['Nordwesten', 'Nordosten', 'Südwesten'],
        'Wenn man von oben links (Nordwesten) diagonal nach unten rechts (Südosten) geht, ist die Richtung Südosten.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, 'Sieh dir das Bild an: „ ' + m.items.N + ' “ steht bei „ ' + m.items.W + ' “? (Achtung: Der Bezugspunkt ist „ ' + m.items.W + '"!)',
        'Nordosten', ['Nordwesten', 'Norden', 'Südwesten'],
        'Setze den Beobachtungspunkt auf „ ' + m.items.W + ' “ und schaue nach oben rechts zu „ ' + m.items.N + ' “, also liegt es im Nordosten (verwechsle den Mittelpunkt nicht mit ' + m.items.C + '!).',
        { mode: 'mc', svg: m.svg, trap: 'Bezugspunkt nicht in der Mitte (Orientierung am Ort nach „von“)' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' Zwischen ' + pl[1] + ' im „ ' + d.name + ' “. In welcher Richtung liegt dann ' + pl[1] + ' Zwischen ' + pl[0] + ' aus in welcher Himmelsrichtung?',
        d.opp, [d.name, 'Norden', 'Osten'],
        'Regel der entgegengesetzten Richtungen: Werden Start- und Zielort vertauscht, kehrt sich die Richtung genau um; das Gegenteil von ' + d.name + ' ist ' + d.opp + '。',
        { mode: 'mc', trap: 'Bei Umkehrrichtung vergessen, das Gegenteil zu nehmen' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, 'Schau dir das Bild an: Welcher Ort liegt 【südwestlich】 von „ ' + m.items.E + ' “?',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        'Wenn du von „ ' + m.items.E + ' “ als Mittelpunkt nach unten links (Südwesten) schaust, liegt dort genau „ ' + m.items.S + ' “ (nicht die linke untere Ecke des gesamten Bildes ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: 'Ecke des Gesamtbildes fälschlich als Südwesten eines Ortes gedeutet' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, 'Schau dir das Bild an: Lukas startet bei „ ' + m.items.SW + ' “ und geht zuerst zu „ ' + m.items.C + ' “ und dann zu „ ' + m.items.N + ' “. In welche Richtungen geht er nacheinander auf diesen beiden Wegstücken?',
        'Zuerst nach Nordosten, dann nach Norden', ['Zuerst nach Südwesten, dann nach Norden', 'Zuerst nach Osten, dann nach Norden', 'Zuerst nach Nordosten, dann nach Süden'],
        'Ab ' + m.items.SW + ' Diagonal nach oben rechts zu ' + m.items.C + ' ist Nordosten, dann nach oben zu ' + m.items.N + ' ist Norden.',
        { mode: 'mc', svg: m.svg, trap: 'Richtungskombination bei mehrteiligen Wegen' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, 'Auf einer besonderen Karte zeigt der Richtungspfeil „Norden“ auf dem Blatt nach 【links】. Welche Richtung ist dann auf dem Blatt 【oben】?',
        'Osten', ['Westen', 'Süden', 'Norden'],
        'Drehe das Blatt so, dass Norden oben liegt, oder zähle im Uhrzeigersinn „Nord → Ost → Süd → West“: Norden links → Osten muss oben sein → Süden rechts → Westen unten!',
        { mode: 'mc', trap: 'Bestimmung im Uhrzeigersinn bei Karten ohne Norden oben' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, 'Am späten Nachmittag steht die Sonne kurz vor dem Untergang im Westen. In welche Richtung zeigt der Schatten des Fahnenmasts auf dem Schulhof?',
        'Osten', ['Westen', 'Norden', 'Süden'],
        'Das Sonnenlicht kommt aus Westen, daher fällt der Schatten des Gegenstands genau in die entgegengesetzte Richtung – nach Osten!',
        { mode: 'mc', trap: 'Schattenrichtung entgegengesetzt zur Lichtquelle' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(Knobelaufgabe) Gegeben: ' + pl[0] + ' Zwischen ' + pl[1] + ' 100 m genau nördlich, ' + pl[2] + ' Zwischen ' + pl[1] + ' 100 m genau östlich. Frage: ' + pl[2] + ' Zwischen ' + pl[0] + ' aus in welcher Himmelsrichtung?',
        'Südosten', ['Nordosten', 'Nordwesten', 'Südwesten'],
        'Skizze: ' + pl[1] + ' liegt unten links am rechten Winkel, ' + pl[0] + ' oben (Norden), ' + pl[2] + ' rechts (Osten). Von ' + pl[0] + ' steht und zu ' + pl[2] + ' nach unten rechts, also Südosten!',
        { mode: 'mc', trap: 'Richtungsbestimmung mit drei Punkten im rechten Winkel' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(Textaufgabe) Schau dir das Bild an: Leon startet bei „ ' + m.items.SE + ' “, geht zuerst 1 Feld nach Norden, dann 1 Feld nach Nordwesten und schließlich 1 Feld nach Süden. Wo kommt er am Ende an?',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        'Feld für Feld verfolgen: ' + m.items.SE + ' → (nach Norden) ' + m.items.E + ' → (nach Nordwesten) ' + m.items.N + ' → (nach Süden) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: 'Positionsbestimmung nach drei Bewegungsschritten' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, 'Schau dir die Raute im Bild an. Welche der folgenden Eigenschaften besitzt eine Raute „immer“?',
        'Alle vier Seiten sind gleich lang, und beide Paare gegenüberliegender Seiten sind parallel zueinander',
        ['Alle vier Winkel müssen rechte Winkel sein', 'Es hat nur ein Paar paralleler Gegenseiten', 'Je zwei Seiten sind unterschiedlich lang'],
        'Bei einer Raute sind alle vier Seiten gleich lang, beide Paare gegenüberliegender Seiten parallel und gegenüberliegende Winkel gleich groß; die vier Winkel müssen aber keine rechten Winkel sein (nur beim Quadrat sind alle vier Seiten gleich lang und alle vier Winkel rechte Winkel).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, 'Schau dir das Bild an: Eine Seite einer Raute ist ' + s + ' cm lang. Wie groß ist sein Umfang in cm?',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'Bei einer Raute sind alle vier Seiten gleich lang, Umfang = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Der Umfang eines rautenförmigen Drachens beträgt ' + p + ' cm. Wie lang ist jede seiner Seiten in cm?',
        s + ' Zentimeter', [(p / 2) + ' Zentimeter', (p - 4) + ' Zentimeter', (s + 2) + ' Zentimeter'],
        'Bei einer Raute sind alle vier Seiten gleich lang, Seitenlänge = ' + p + ' ÷ 4 = ' + s + ' Zentimeter.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'Raute', 'Trapez', 'Rechteck', 'Quadrat'],
        ['trap', 'Trapez', 'Parallelogramm', 'Raute', 'Quadrat'],
        ['para', 'Parallelogramm', 'Trapez', 'Quadrat', 'Rechteck']
      ]);
      return H.mkQ(1, 'Betrachte die geometrischen Merkmale im Bild. Welches Viereck ist dies am ehesten?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Anhand der Paare paralleler Seiten und gleich langer Seiten ist das Bild ein(e) ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, 'Was haben ein Quadrat und eine allgemeine Raute „gemeinsam“?',
        'Alle vier Seiten sind gleich lang, und es hat zwei Paare paralleler gegenüberliegender Seiten',
        ['Alle vier Winkel sind immer rechte Winkel', 'Beide haben nur 1 Symmetrieachse', 'Beide haben nur ein Paar paralleler gegenüberliegender Seiten'],
        'Beide haben vier gleich lange Seiten und zwei Paare paralleler gegenüberliegender Seiten; der Unterschied ist, dass ein Quadrat immer vier rechte Winkel hat, eine allgemeine Raute hingegen zwei stumpfe und zwei spitze Winkel.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, 'Welche der folgenden Aussagen ist nach der Vierecks-Einteilung der Grundschulmathematik „richtig“?',
        'Alle Quadrate gehören zu den Rauten',
        ['Quadrate gehören nicht zu den Rauten', 'Alle Rauten sind Quadrate', 'Alle Parallelogramme sind Rauten'],
        'Eine Raute ist definiert als „Viereck mit vier gleich langen Seiten“. Ein Quadrat hat vier gleich lange Seiten, daher sind alle Quadrate besondere Rauten!', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, 'Zu welcher großen Vierecksfamilie gehört die Raute nach der Grundschul-Definition?',
        'Parallelogramm', ['Rechteck', 'Trapez', 'Quadrat'],
        'Eine Raute besitzt das Merkmal „zwei Paare paralleler gegenüberliegender Seiten“, daher gehören alle Rauten zu den Parallelogrammen!', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, 'Warum gehört ein Parallelogramm „nicht“ zu den Trapezen?',
        'Weil ein Trapez nur ein Paar paralleler Seiten hat, ein Parallelogramm aber zwei Paare paralleler Seiten',
        ['Weil ein Parallelogramm keine rechten Winkel hat', 'Weil die vier Seiten eines Trapezes nicht gleich lang sind', 'Weil die gegenüberliegenden Seiten eines Parallelogramms nicht gleich lang sind'],
        'In der Grundschulmathematik gilt die strenge Definition: Ein Trapez hat „genau ein“ Paar paralleler Seiten; ein Parallelogramm hat zwei Paare paralleler Seiten, daher schließen sich beide aus.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, 'Welche Winkelarten kommen bei den vier Innenwinkeln einer Raute vor, bei der keiner der vier Winkel ein rechter Winkel ist?',
        'Zwei spitze Winkel und zwei stumpfe Winkel (und gegenüberliegende Winkel sind gleich groß)',
        ['Drei spitze Winkel und ein stumpfer Winkel', 'Zwei rechte Winkel und zwei spitze Winkel', 'Alle vier sind stumpfe Winkel'],
        'Bei einer allgemeinen Raute sind gegenüberliegende Winkel gleich groß und benachbarte Winkel ergänzen sich zu 180°; sie hat immer ein Paar gleich großer spitzer Winkel und ein Paar gleich großer stumpfer Winkel.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'Ein Drachenviereck hat zwei Paare gleich langer „benachbarter Seiten“. Was ist der größte Unterschied zur Raute?',
        'Bei einer Raute sind alle vier Seiten gleich lang und gegenüberliegende Seiten parallel; bei einem allgemeinen Drachenviereck sind nicht alle vier Seiten gleich lang und gegenüberliegende Seiten nicht parallel',
        ['Ein Drachenviereck hat zwei Paare paralleler gegenüberliegender Seiten', 'Eine Raute hat überhaupt keine gleich langen Seiten', 'Ein Drachenviereck ist immer ein Rechteck'],
        'Ein Drachenviereck hat nur zwei Paare jeweils gleich langer benachbarter Seiten und im Allgemeinen keine parallelen gegenüberliegenden Seiten; bei der Raute hingegen sind alle vier Seiten gleich lang und beide Paare gegenüberliegender Seiten parallel.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'Zeichne die beiden Diagonalen einer Raute. Welche besondere Eigenschaft haben diese beiden Diagonalen dort, wo sie sich schneiden?',
        'Sie stehen senkrecht aufeinander und halbieren sich gegenseitig', ['Sie sind immer genau gleich lang', 'Sie sind parallel zueinander und schneiden sich nicht', 'Sie schneiden sich niemals in der Mitte'],
        'Die Diagonalen einer Raute stehen immer „senkrecht aufeinander (90°)“ und halbieren sich gegenseitig (ihre Längen sind jedoch im Allgemeinen nicht gleich, nur beim Quadrat sind sie gleich lang).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, 'Mit 4 genau gleich langen Trinkhalmen, die an den Enden verbunden werden, lassen sich welche beiden Vierecke legen?',
        'Quadrat oder Raute', ['Rechteck oder Trapez', 'Allgemeines Parallelogramm oder Trapez', 'Trapez oder Drachenviereck'],
        'Vier gleich lange Seiten ergeben immer eine Raute; stellt man die vier Winkel auf rechte Winkel ein, entsteht ein Quadrat!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, 'Ein Viereck gehört gleichzeitig zu den „Rechtecken“ und zu den „Rauten“. Welche Figur ist es auf jeden Fall?',
        'Quadrat', ['Allgemeines Parallelogramm', 'Trapez', 'Drachenviereck'],
        'Rechteck (vier rechte Winkel) ∩ Raute (vier gleich lange Seiten) = Quadrat! Das ist eine typische Aufgabe zum Venn-Diagramm.',
        { mode: 'mc', trap: 'Schnittmenge von Rechteck und Raute ist das Quadrat' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, 'Welche der fünf Figuren „Quadrat, Rechteck, Raute, Trapez, Drachenviereck“ gehören „auf jeden Fall“ zu den Parallelogrammen? (Nur vollständig richtig gibt Punkte)',
        'Quadrat, Rechteck, Raute',
        ['Nur Quadrat und Rechteck', 'Quadrat, Rechteck, Raute, Trapez', 'Rechteck, Raute, Drachenviereck'],
        'Quadrat, Rechteck und Raute haben alle „zwei Paare paralleler gegenüberliegender Seiten“, daher gehören alle zu den Parallelogrammen; das Trapez hat nur ein Paar, das Drachenviereck im Allgemeinen keines.',
        { mode: 'mc', trap: 'Mehrfachzuordnung in der Vierecksmenge' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, 'Beurteile, ob folgende Aussage richtig ist: „Ein Viereck mit vier gleich langen Seiten ist immer ein Quadrat.“',
        'Falsch, es kann auch eine allgemeine Raute sein (ohne rechte Winkel)',
        ['Richtig, nur beim Quadrat sind alle vier Seiten gleich lang', 'Falsch, es ist immer ein Trapez', 'Richtig, bei vier gleich langen Seiten müssen alle vier Winkel rechte Winkel sein'],
        'Vier gleich lange Seiten garantieren nur eine „Raute“; erst wenn gleichzeitig „vier rechte Winkel“ vorhanden sind, ist es sicher ein Quadrat!',
        { mode: 'mc', trap: 'Bedingung des rechten Winkels übersehen – Quadrat fälschlich erkannt' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'Ein beweglicher Rahmen aus Trinkhalmen in Form eines „Quadrats“ wird leicht schief gedrückt (die Innenwinkel sind keine 90° mehr). Zu welchem Viereck wird er?',
        'Raute', ['Rechteck', 'Trapez', 'Drachenviereck'],
        'Nach dem Schiefdrücken bleiben alle vier Seiten gleich lang und beide Paare gegenüberliegender Seiten parallel, aber es gibt keine rechten Winkel mehr – also entsteht eine „Raute“ (Merke: Drückt man ein Rechteck schief, entsteht ein allgemeines Parallelogramm!).',
        { mode: 'mc', trap: 'Schiefgedrücktes Quadrat wird zur Raute (nicht Rechteck)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'Legt man zwei genau gleiche „gleichseitige Dreiecke“ an einer Seite aneinander, welches große Viereck entsteht dabei immer?',
        'Raute', ['Quadrat', 'Trapez', 'Rechteck'],
        'Alle 4 äußeren Seiten entsprechen der Seitenlänge des gleichseitigen Dreiecks (alle vier Seiten gleich lang), und die Innenwinkel betragen 60° und 120° – es ist also auf jeden Fall eine Raute!',
        { mode: 'mc', trap: 'Zwei gleichseitige Dreiecke bilden eine Raute' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'Wenn in einem Parallelogramm „ein Winkel ein rechter Winkel ist“, wie sind dann die anderen drei Winkel?',
        'Die anderen drei Winkel müssen ebenfalls alle rechte Winkel sein (es wird ein Rechteck oder Quadrat)',
        ['Es gibt nur einen rechten Winkel und drei stumpfe Winkel', 'Es gibt zwei rechte Winkel und zwei spitze Winkel', 'Nicht bestimmbar'],
        'Bei einem Parallelogramm sind gegenüberliegende Winkel gleich groß und benachbarte Winkel ergeben zusammen 180°. Ist ein Winkel 90°, müssen alle übrigen drei Winkel ebenfalls 90° sein!',
        { mode: 'mc', trap: 'Parallelogramm mit einem 90°-Winkel hat nur rechte Winkel' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Ein Draht, der genau ein Quadrat mit der Seitenlänge ' + s + ' cm Raute aus Draht wird aufgebogen und zu einem Rechteck mit der Länge ' + L + ' cm umgeformt. Wie groß ist die Breite dieses Rechtecks in cm?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        'Gesamtlänge des Drahts = Umfang der Raute = ' + s + ' × 4 = ' + p + ' cm; Breite des Rechtecks = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: 'Aus vier gleichen Seiten der Raute den Umfang berechnen und auf die Rechteckbreite schließen' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(Kniffliges Rätsel) Rate ein Viereck: ① Es hat zwei Paare paralleler Gegenseiten; ② Alle vier Seiten sind gleich lang; ③ Es hat genau 2 Symmetrieachsen. Welches Viereck ist das?',
        'Raute (kein Quadrat)', ['Quadrat', 'Rechteck', 'Trapez'],
        'Ein Quadrat hat 4 Symmetrieachsen (erfüllt ③ nicht); ein Rechteck hat nicht vier gleich lange Seiten (erfüllt ② nicht); nur eine allgemeine Raute erfüllt alle drei Bedingungen!',
        { mode: 'mc', trap: 'Quadrat durch die Anzahl der Symmetrieachsen ausschließen' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, 'Wenn man ein quadratisches Blatt Papier entlang einer Diagonale durchschneidet, welche zwei Figuren entstehen dann?',
        'Zwei gleichschenklige rechtwinklige Dreiecke', ['Zwei gleichseitige Dreiecke', 'Zwei Rechtecke', 'Zwei Parallelogramme'],
        'Beim Quadrat sind benachbarte Seiten gleich lang und bilden einen rechten Winkel. Schneidet man es entlang der Diagonale durch, entstehen immer zwei deckungsgleiche gleichschenklige rechtwinklige Dreiecke.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, 'Wenn man ein rechteckiges Blatt Papier (Länge ungleich Breite) mit einem Schnitt entlang der Diagonale teilt, welche zwei Figuren entstehen dann?',
        'Zwei gleiche rechtwinklige Dreiecke', ['Zwei gleichschenklige rechtwinklige Dreiecke', 'Zwei gleichseitige Dreiecke', 'Zwei Trapeze'],
        'Ein Rechteck hat rechte Winkel, aber ungleiche Länge und Breite; daher entstehen beim Schnitt entlang der Diagonale zwei deckungsgleiche, nicht gleichschenklige rechtwinklige Dreiecke.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'Welche der folgenden Figuren kann man aus zwei völlig gleichen „gleichschenkligen rechtwinkligen Dreiecken“ 【NICHT】 zusammenlegen?',
        'Trapez', ['Quadrat', 'Großes gleichschenkliges rechtwinkliges Dreieck', 'Parallelogramm'],
        'Legt man die längsten Seiten (Hypotenusen) aneinander, entsteht ein Quadrat; legt man die kürzeren Seiten aneinander, entsteht ein großes gleichschenkliges rechtwinkliges Dreieck oder ein Parallelogramm. Ein Trapez mit nur einem Paar paralleler Seiten lässt sich aus zweien aber nicht legen.', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, 'Wenn man ein Parallelogramm mit einem Schnitt entlang der „Höhe“ durchschneidet, erhält man ein Dreieck und welche andere Figur?',
        'Rechtwinkliges Trapez', ['Quadrat', 'Raute', 'Gleichseitiges Dreieck'],
        'Schneidet man entlang der Höhe (nicht durch gegenüberliegende Ecken), erhält man links ein rechtwinkliges Dreieck und rechts bleibt ein rechtwinkliges Trapez übrig (verläuft der Schnitt genau durch eine Ecke, entstehen zwei rechtwinklige Dreiecke).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, 'Wenn man ein quadratisches Blatt Papier entlang der Verbindungslinie der Mittelpunkte zweier gegenüberliegender Seiten durchschneidet, in welche zwei Figuren wird es geteilt?',
        'Zwei völlig gleiche Rechtecke', ['Zwei Quadrate', 'Zwei Dreiecke', 'Zwei Rauten'],
        'Die Breite wird halbiert und die Länge bleibt gleich; man erhält immer zwei deckungsgleiche Rechtecke, bei denen die Länge doppelt so groß ist wie die Breite.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'Wenn man zwei völlig gleiche „Trapeze“ umgedreht aneinanderlegt, welches Viereck entsteht dabei immer?',
        'Parallelogramm', ['Quadrat', 'Raute', 'Fünfeck'],
        'Zwei deckungsgleiche Trapeze, umgedreht aneinandergelegt, ergeben immer ein Parallelogramm (bei rechtwinkligen Trapezen sogar ein Rechteck).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, 'Wenn man ein „regelmäßiges Sechseck“ vom Mittelpunkt aus zu den 6 Ecken hin zerschneidet, in wie viele völlig gleiche gleichseitige Dreiecke wird es geteilt?',
        '6 Zahlen', ['3', '4 Zahlen', '8'],
        'Ein regelmäßiges Sechseck lässt sich vom Mittelpunkt aus in 6 deckungsgleiche gleichseitige Dreiecke teilen (jeder Mittelpunktswinkel beträgt 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, 'Wenn man ein großes Quadrat in mehrere „genau gleich große“ kleine Quadrate zerschneidet, wie viele kleine Quadrate sind es mindestens?',
        '4 Zahlen', ['2 Münzen', '3', '6 Zahlen'],
        '2 × 2 = 4 gleiche kleine Quadrate (aus 2 oder 3 Stück lässt sich kein Quadrat zusammensetzen!).', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'Wenn man zwei völlig gleiche „rechtwinklige Trapeze“ entlang der schrägen Seite umgedreht aneinanderlegt, welche Figur entsteht dabei immer?',
        'Rechteck (oder Quadrat)', ['Raute', 'Dreieck', 'Fünfeck'],
        'Ein rechtwinkliges Trapez hat bereits zwei rechte Winkel. Werden die schrägen Seiten aneinandergelegt, sind alle vier Winkel rechte Winkel, sodass immer ein Rechteck entsteht (im Sonderfall ein Quadrat).', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'Wenn man eine Raute entlang ihrer „beiden Diagonalen“ aufschneidet, wie viele Dreiecke welcher Art entstehen dann?',
        '4 völlig gleiche rechtwinklige Dreiecke', ['4 gleichseitige Dreiecke', '2 gleichschenklige Dreiecke', '4 stumpfwinklige Dreiecke'],
        'Die Diagonalen einer Raute stehen senkrecht aufeinander und halbieren sich gegenseitig, daher entstehen beim Aufschneiden immer 4 deckungsgleiche rechtwinklige Dreiecke!', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, 'Wenn man ein Dreieck entlang einer zur Grundseite parallelen Linie durchschneidet, wird es in ein kleines Dreieck und welche andere Figur geteilt?',
        'Trapez', ['Parallelogramm', 'Rechteck', 'Raute'],
        'Da die Schnittlinie parallel zur Grundseite verläuft, hat das untere Viereck genau ein Paar paralleler Gegenseiten — es ist also ein Trapez!', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, 'Welche ebenen Figuren enthält ein traditionelles chinesisches „Tangram“?',
        '5 gleichschenklige rechtwinklige Dreiecke, 1 Quadrat und 1 Parallelogramm',
        ['4 Dreiecke, 2 Quadrate und 1 Trapez', '5 gleichseitige Dreiecke, 1 Rechteck und 1 Raute', '6 Dreiecke und 1 Quadrat'],
        'Ein Tangram besteht aus 7 Teilen: 2 großen, 1 mittleren und 2 kleinen gleichschenkligen rechtwinkligen Dreiecken + 1 Quadrat + 1 Parallelogramm.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, 'Wenn man von einem dreieckigen Blatt Papier entlang einer geraden Linie „eine Ecke abschneidet“, wie viele Seiten hat das restliche Blatt höchstens (welches Vieleck ist es)?',
        'Viereck (4 Seiten)', ['Dreieck (3 Seiten)', 'Fünfeck (5 Seiten)', 'Sechseck (6 Seiten)'],
        'Durch das Abschneiden einer Ecke entstehen aus 1 alten Ecke 2 neue Ecken, sodass aus 3 Seiten 4 Seiten werden (ein Viereck); geht der Schnitt durch eine gegenüberliegende Ecke, bleibt es ein Dreieck.',
        { mode: 'mc', trap: 'Schneidet man eine Ecke ab, kommt sogar eine Seite dazu' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, 'Wenn man von einem rechteckigen Blatt Papier mit einem geraden „Schnitt“ eine Ecke abschneidet, zu welchem Vieleck mit den meisten Ecken kann der Rest werden?',
        'Fünfeck', ['Dreieck', 'Viereck', 'Sechseck'],
        'Schneidet man eine Ecke zwischen zwei benachbarten Seiten ab, ergibt das 4 - 1 + 2 = 5 Ecken (ein Fünfeck)! Je nach Schnitt können ein Dreieck, Viereck oder Fünfeck entstehen.',
        { mode: 'mc', trap: 'Ein Schnitt durch ein Rechteck ergibt höchstens ein Fünfeck' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, 'Wie viele völlig gleiche „gleichseitige Dreiecke“ braucht man mindestens, um ohne Überlappung ein 【Trapez】 zu legen?',
        '3', ['2 Münzen', '4 Zahlen', '6 Zahlen'],
        'Aus 2 gleichseitigen Dreiecken entsteht eine „Raute“ (zwei Paare paralleler Seiten); man braucht 3 Stück (aufrecht, umgedreht, aufrecht nebeneinander), um ein gleichschenkliges Trapez mit nur einem Paar paralleler Seiten zu erhalten!',
        { mode: 'mc', trap: '2 ergeben eine Raute statt eines Trapezes, man braucht 3' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'Um zwei völlig gleiche Rechtecke zu einem Quadrat zusammenzulegen: Wenn die Breite jedes Rechtecks ' + w + ' cm beträgt, wie viele cm muss dann die Länge jedes Rechtecks betragen?',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        'Zwei Breiten nebeneinander bilden die Seitenlänge des neuen Quadrats (2 × ' + w + ' = ' + (2 * w) + ' cm), daher muss die ursprüngliche Länge genau doppelt so groß wie die Breite sein!',
        { mode: 'fill', trap: 'Zwei Rechtecke ergeben ein Quadrat, wenn Länge = 2 × Breite gilt' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'Ein rechteckiges Blatt Papier ist 18 cm lang und 12 cm breit. Man schneidet immer wieder das „größtmögliche Quadrat“ vom restlichen Papier ab, bis nichts mehr übrig ist. Wie viele Quadrate lassen sich insgesamt ausschneiden?',
        '3', ['2 Münzen', '4 Zahlen', '6 Zahlen'],
        'Beim 1. Mal schneidet man 1 Quadrat mit 12 × 12 ab (Rest 12 × 6); beim 2. und 3. Mal teilt man 12 × 6 genau in 2 Quadrate mit 6 × 6. Zusammen sind das 1 + 2 = 3 Quadrate!',
        { mode: 'fill', trap: 'Wiederholtes Abschneiden des größten Quadrats Schritt für Schritt verfolgen' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, 'Wenn man ein „beliebig geformtes“ Trapez entlang einer Diagonale durchschneidet, wird es immer in welche zwei Figuren geteilt?',
        'Zwei Dreiecke (mit im Allgemeinen unterschiedlichem Flächeninhalt)', ['Zwei völlig gleiche Dreiecke', 'Ein Dreieck und ein Parallelogramm', 'Zwei kleine Trapeze'],
        'Da die beiden parallelen Grundseiten eines Trapezes ungleich lang sind, haben die durch die Diagonale entstandenen Dreiecke zwar dieselbe Höhe, aber unterschiedliche Grundseiten — ihr Flächeninhalt ist also verschieden!',
        { mode: 'mc', trap: 'Irrtümlich annehmen, die Diagonale eines Trapezes teile es in zwei deckungsgleiche Dreiecke' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(Knobelaufgabe) Legt man 4 völlig gleiche Rechtecke (jeweils Länge ' + L + ' cm lang und ' + W + ' cm) wie ein Windrad aneinander, sodass ein großes Quadrat mit der Seitenlänge (' + L + ' + ' + W + ') cm entsteht, bildet sich in der Mitte genau ein kleines leeres Quadrat. Wie groß ist der Flächeninhalt dieses kleinen Quadrats in cm²?',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        'Seitenlänge des kleinen Quadrats in der Mitte = Länge − Breite = ' + L + ' − ' + W + ' = ' + holeS + ' cm, Flächeninhalt = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm² (man kann es auch mit ' + bigS + '² − 4×' + L + '×' + W + ' überprüfen).',
        { mode: 'word', trap: 'Beim Windrad-Muster ist die Seitenlänge des inneren Quadrats gleich Länge minus Breite' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(Knobelaufgabe) Aus 12 kleinen Quadraten mit 1 cm Seitenlänge wird ein vollständiges großes Rechteck gelegt (alle werden verwendet). Welche Anordnung ergibt den „kleinsten Umfang“? Wie groß ist dieser kleinste Umfang in cm?',
        '3 cm × 4 cm, Umfang 14 cm', ['2 cm × 6 cm, Umfang 16 cm', '1 cm × 12 cm, Umfang 26 cm', '3 cm × 4 cm, Umfang 12 cm'],
        '12 = 1×12 (Umfang 26) = 2×6 (Umfang 16) = 3×4 (Umfang 14); je näher die Form an einem Quadrat liegt, desto kürzer ist der Umfang!',
        { mode: 'mc', trap: 'Bei gleichem Flächeninhalt gilt: Je näher Länge und Breite beieinanderliegen, desto kleiner der Umfang' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Schau dir das Quadrat in der Abbildung an. Wie viele Symmetrieachsen hat es insgesamt?',
        '4', ['2', '1', '8 Symmetrieachsen'],
        'Ein Quadrat hat eine waagerechte, eine senkrechte und zwei diagonale Symmetrieachsen, also insgesamt 4 Symmetrieachsen.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Schau dir das Rechteck in der Abbildung an (Länge ungleich Breite). Wie viele Symmetrieachsen hat es insgesamt?',
        '2', ['4', '1', '0 Seiten'],
        'Ein Rechteck hat nur die 2 Mittellinien (waagerecht und senkrecht) als Symmetrieachsen (faltet man entlang der Diagonale, decken sich die Hälften nicht!).',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Schau dir das gleichseitige Dreieck in der Abbildung an. Wie viele Symmetrieachsen hat es insgesamt?',
        '3 Seiten', ['1', '2', '6 Symmetrieachsen'],
        'Beim gleichseitigen Dreieck sind alle drei Höhen Symmetrieachsen, also insgesamt 3.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Schau dir das allgemeine gleichschenklige Dreieck (nicht gleichseitig) in der Abbildung an. Wie viele Symmetrieachsen hat es insgesamt?',
        '1', ['2', '3 Seiten', '0 Seiten'],
        'Nur die 1 Gerade, die von der Spitze senkrecht zum Mittelpunkt der Grundseite verläuft, ist eine Symmetrieachse.',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Schau dir die allgemeine Raute (kein Quadrat) in der Abbildung an. Wie viele Symmetrieachsen hat sie insgesamt?',
        '2', ['4', '1', '0 Seiten'],
        'Die 2 Diagonalen der Raute sind ihre 2 Symmetrieachsen.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Schau dir das regelmäßige Fünfeck in der Abbildung an. Wie viele Symmetrieachsen hat es insgesamt?',
        '5 Symmetrieachsen', ['1', '2', '10 Symmetrieachsen'],
        'Ein regelmäßiges n-Eck hat immer n Symmetrieachsen, daher hat ein regelmäßiges Fünfeck 5 Symmetrieachsen.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Schau dir das regelmäßige Sechseck in der Abbildung an. Wie viele Symmetrieachsen hat es insgesamt?',
        '6 Symmetrieachsen', ['3 Seiten', '2', '12 Symmetrieachsen'],
        'Ein regelmäßiges Sechseck hat 3 Verbindungslinien gegenüberliegender Ecken + 3 Verbindungslinien gegenüberliegender Seitenmitten = 6 Symmetrieachsen.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, 'Wie viele Symmetrieachsen hat ein Kreis insgesamt?',
        'Unendlich viele', ['1', '2', '4'],
        'Jede Gerade durch den Kreismittelpunkt (auf der ein Durchmesser liegt) ist eine Symmetrieachse des Kreises — daher gibt es unendlich viele!', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, 'Welcher der folgenden großen Buchstaben ist eine „achsensymmetrische Figur“? (Beurteilt nach der Standardschriftart)',
        good, ['F', 'N', 'Z'],
        'Der Buchstabe ' + good + ' lässt sich entlang der senkrechten Mittellinie vollständig deckungsgleich falten; F, N und Z haben keine Symmetrieachse (N und Z sind nur drehsymmetrisch).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', 'Tage', '大', 'So']);
      return H.mkQ(1, 'Welches der folgenden chinesischen Schriftzeichen (in symmetrischer Blockschrift gedruckt) ist eine achsensymmetrische Figur?',
        good, ['水', '心', '少'],
        '"' + good + ' “ deckt sich beim Falten entlang der senkrechten Mittellinie links und rechts vollständig und ist daher achsensymmetrisch.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, 'Wie viele Symmetrieachsen hat ein „Halbkreis“ insgesamt?',
        '1', ['2', '0 Seiten', 'Unendlich viele'],
        'Nur die 1 Mittellinie, die den Durchmesser senkrecht halbiert, ist die Symmetrieachse des Halbkreises (nicht mit dem Vollkreis verwechseln und unendlich viele antworten!).', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, 'Wie viele Symmetrieachsen hat ein „gleichschenkliges Trapez“ insgesamt?',
        '1', ['2', '0 Seiten', '4'],
        'Ein gleichschenkliges Trapez hat nur die 1 senkrechte Symmetrieachse, die den Mittelpunkt der oberen mit dem Mittelpunkt der unteren Grundseite verbindet.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, 'Schau dir das allgemeine Parallelogramm in der Abbildung an (nicht alle Seiten gleich lang, keine rechten Winkel). Wie viele Symmetrieachsen hat es insgesamt? (Sehr häufige Falle!)',
        '0 Symmetrieachsen (es ist nicht achsensymmetrisch)', ['2', '1', '4'],
        'Ein allgemeines Parallelogramm lässt sich entlang keiner geraden Linie deckungsgleich falten! Es hat 0 Symmetrieachsen (nicht mit Drehsymmetrie oder einem Rechteck verwechseln!).',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: 'Irrtümlich annehmen, ein Parallelogramm habe 2 Symmetrieachsen' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'Leon sagt: „Die Diagonale eines Rechtecks teilt das Rechteck in zwei gleiche Dreiecke, also ist die Diagonale auch eine Symmetrieachse des Rechtecks.“ Stimmt seine Aussage?',
        'Falsch, beim Falten entlang der Diagonale decken sich die beiden Dreiecke nicht vollständig',
        ['Richtig, weil beide Seiten denselben Flächeninhalt haben', 'Richtig, ein Rechteck hat insgesamt 4 Symmetrieachsen', 'Falsch, ein Rechteck hat nur 1 Symmetrieachse'],
        'Gleicher Flächeninhalt bedeutet nicht, dass sie beim Falten aufeinanderpassen! Faltet man ein Rechteck entlang der Diagonale, treffen die Ecken nicht aufeinander. Daher ist die Diagonale „keine“ Symmetrieachse (nur beim Quadrat).',
        { mode: 'mc', trap: 'Die Diagonale eines Rechtecks irrtümlich für eine Symmetrieachse halten' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, 'Welcher der folgenden großen Druckbuchstaben hat sowohl eine waagerechte als auch eine senkrechte Symmetrieachse (also 2 Symmetrieachsen)?',
        good, ['A', 'E', 'S'],
        'Der Buchstabe ' + good + ' Beim Falten nach oben/unten und nach links/rechts deckt er sich genau (2 Symmetrieachsen); A und E haben nur 1, S hat 0!',
        { mode: 'mc', trap: 'S/N/Z werden leicht fälschlich als achsensymmetrisch eingeschätzt' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, 'Man faltet ein quadratisches Blatt Papier genau 1-mal in der Mitte, schneidet an der Faltkante einen Halbkreis aus und faltet das Papier wieder ganz auf. Welche Form hat das Loch in der Mitte?',
        'Kreis', ['Halbkreis', 'Quadrat', 'Dreieck'],
        'Nach dem Auffalten fügen sich die zwei Halbkreise entlang der Faltlinie symmetrisch zu einem ganzen Kreis zusammen!',
        { mode: 'mc', trap: 'Papier falten, ausschneiden und symmetrisch auffalten' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, 'Ordne „allgemeines Parallelogramm, Quadrat, gleichschenkliges Trapez, Rechteck“ nach der Anzahl ihrer Symmetrieachsen von den meisten zu den wenigsten (nur bei komplett richtiger Reihenfolge gibt es Punkte):',
        'Quadrat > Rechteck > gleichschenkliges Trapez > allgemeines Parallelogramm',
        ['Quadrat > Rechteck > allgemeines Parallelogramm > gleichschenkliges Trapez',
         'Quadrat > gleichschenkliges Trapez > Rechteck > allgemeines Parallelogramm',
         'Rechteck > Quadrat > gleichschenkliges Trapez > allgemeines Parallelogramm'],
        'Anzahl der Symmetrieachsen: Quadrat (4) > Rechteck (2) > gleichschenkliges Trapez (1) > allgemeines Parallelogramm (0).',
        { mode: 'mc', trap: 'Vierecke nach Anzahl der Symmetrieachsen ordnen (Parallelogramm hat 0)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, 'In einer achsensymmetrischen Figur sind Punkt A und Punkt B zwei symmetrische Punkte. Wenn der senkrechte Abstand von Punkt A zur Symmetrieachse ' + d + ' cm beträgt, wie groß ist dann der Abstand zwischen Punkt A und Punkt B in cm?',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        'Beide symmetrischen Punkte liegen auf gegenüberliegenden Seiten der Symmetrieachse und haben denselben Abstand zur Achse, also Abstand AB = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: 'Abstand zwischen symmetrischen Punkten ist doppelt so groß wie der Abstand zur Achse' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(Knobelaufgabe) Ein quadratisches Blatt Papier wird zuerst links-rechts und dann oben-unten gefaltet (insgesamt zweimal). Danach wird an der „Ecke ohne Faltkante“ ein kleines Dreieck abgeschnitten. Was sieht man, wenn das Papier ganz aufgefaltet wird?',
        'An allen vier äußeren Ecken fehlt je ein kleines Dreieck (es entsteht ein Achteck)',
        ['Genau in der Mitte entsteht ein rautenförmiges Loch', 'Nur an zwei Ecken fehlt ein Dreieck', 'In der Mitte entstehen vier kleine Löcher'],
        'Die Ecke ohne Faltkante entspricht nach dem Auffalten den „vier äußeren Ecken“ des großen Quadrats, sodass alle vier Ecken gleichzeitig abgeschnitten werden. Nur wenn man am Schnittpunkt der zwei Faltlinien (Mitte) schneidet, entsteht in der Mitte ein rautenförmiges Loch!',
        { mode: 'mc', trap: 'Zweimal falten: äußere Ecke vs. Mitte abschneiden' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(Textaufgabe) Ein achsensymmetrisches Sechseck wird durch eine senkrechte Symmetrieachse in eine linke und eine rechte Hälfte geteilt. Die drei äußeren Seitenlängen der linken Hälfte (ohne die Symmetrieachse selbst) betragen ' + top + ' cm, ' + side + ' cm und ' + bot + ' cm. Wie groß ist der Umfang der gesamten achsensymmetrischen Figur in cm?',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        'Links und rechts sind genau symmetrisch, die äußere Gesamtlänge rechts ist gleich der links: (' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: 'Die innere Symmetrieachse zählt nicht zum Gesamtumfang' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['Geschichtenbuch', 'Comics', 'Sachbücher', 'Sachbücher', 'Geschichtsbücher'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, 'Anzahl Bücher') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, 'Wie viele „ ' + b.cats[idx] + ' “ hat die Bibliothek laut dem Säulendiagramm?',
        b.vals[idx] + ' Bücher', [(b.vals[idx] / 10) + ' Bücher', (b.vals[idx] + 10) + ' Bücher', (b.vals[idx] - 10) + ' Bücher'],
        'Jedes Kästchen auf der Hochachse steht für 10 Bücher, ' + b.cats[idx] + ' hat ' + (b.vals[idx] / 10) + ' Kästchen = ' + b.vals[idx] + ' Bücher.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, 'Laut Säulendiagramm steht 1 Kästchen auf der Hochachse für 50 Bücher: Wie viele „ ' + b.cats[idx] + ' “ gibt es?',
        b.vals[idx] + ' Bücher', [(b.vals[idx] / 50) + ' Bücher', (b.vals[idx] + 50) + ' Bücher', (b.vals[idx] / 5) + ' Bücher'],
        b.cats[idx] + ' Auf der Hochachse ablesen: ' + b.vals[idx] + ' Bücher.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, 'Laut Säulendiagramm: Wie viele „ ' + b.cats[idx] + ' “ gibt es?',
        b.vals[idx] + ' Bücher', [(b.vals[idx] / 100) + ' Bücher', (b.vals[idx] / 10) + ' Bücher', (b.vals[idx] + 100) + ' Bücher'],
        '1 Kästchen auf der Hochachse steht für 100 Bücher, also sind es ' + b.vals[idx] + ' Bücher.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, 'Schau dir das Säulendiagramm an: Für wie viele Bücher steht „1 großes Kästchen“ auf der Hochachse?',
        step + ' Bücher', [(step * 2) + ' Bücher', (step / 2) + ' Bücher', (step * 5) + ' Bücher'],
        'Auf der Hochachse von 0 bis zur ersten Markierung sind es ' + step + ', also steht jedes Kästchen für ' + step + ' Bücher.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, 'Wie groß ist laut Abbildung der Unterschied zwischen den Büchern mit der größten und der kleinsten Anzahl?',
        diff + ' Bücher', [(mx + mn) + ' Bücher', mx + ' Bücher', (diff / step) + ' Bücher'],
        'Am meisten: ' + mx + ' Bücher - am wenigsten: ' + mn + ' Bücher = ' + diff + ' Bücher.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Wie viele Bücher gibt es laut Abbildung von diesen vier Arten insgesamt?',
        sum + ' Bücher', [(sum - b.vals[0]) + ' Bücher', (sum + step) + ' Bücher', (sum / step) + ' Bücher'],
        'Gesamtanzahl = ' + b.vals.join(' + ') + ' = ' + sum + ' Bücher.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, 'Vor dem Zeichnen eines Säulendiagramms (1 Kästchen = 10) wird der Wert „ ' + n + ' “ auf den Zehner gerundet. Was ist das Ergebnis?',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        'Auf die Einerstelle schauen und auf den Zehner runden: ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, 'Vor dem Zeichnen eines Säulendiagramms (1 Kästchen = 100) wird der Wert „ ' + n + ' “ auf den Hunderter gerundet. Was ist das Ergebnis?',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        'Auf die Zehnerstelle schauen (ab 5 aufrunden, unter 5 abrunden): ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, 'In einem Säulendiagramm mit „1 Kästchen = ' + step + ' Personen“ möchte man ' + val + ' Personen darzustellen, wie viele Kästchen hoch muss die Säule gezeichnet werden?',
        grids + ' Felder', [(grids * 2) + ' Felder', (grids + 1) + ' Felder', (val / 10) + ' Felder'],
        val + ' ÷ ' + step + ' = ' + grids + ' Felder lang.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, 'Laut Abbildung: Wie viele „ ' + b.cats[0] + ' “ und „ ' + b.cats[2] + ' “ gibt es insgesamt?',
        sum + ' Bücher', [Math.abs(b.vals[0] - b.vals[2]) + ' Bücher', (sum + 50) + ' Bücher', (b.vals[1] + b.vals[3]) + ' Bücher'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' Bücher.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, 'Wenn vier statistische Werte 280, 420, 590 und 710 betragen und die Hochachse des Säulendiagramms nur 8 Kästchen hoch ist, welche Einteilung passt am besten?',
        '1 Kästchen = 100', ['1 Kästchen = 10', '1 Kästchen = 20', '1 Kästchen = 50'],
        'Der größte Wert ist 710, also müssen 8 Kästchen mindestens 800 fassen: 8 × 100 = 800 (bei 1 Kästchen = 50 reicht es nur bis 400!).', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, 'Wie vielmal so viele Besucher wie am Montag gab es laut dem Säulendiagramm am Donnerstag?',
        '4-mal', ['3-mal', '2-mal', '300-mal so viele'],
        'Donnerstag 400 Besucher ÷ Montag 100 Besucher = 4-mal so viele.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, 'Anzahl Kinder') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['Apfel', 'Orange', 'Birne', 'Traube'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, 'Laut Abbildung (1 großes Kästchen auf der Hochachse = 100 Stück) liegt die Säule für „ ' + cats[idx] + ' “ genau in der Mitte zwischen zwei Querlinien (halbes Kästchen). Wie viele Stück sind das?',
        vals[idx] + ' Stück', [(vals[idx] - 45) + ' Stück', (vals[idx] + 50) + ' Stück', (vals[idx] - 50) + ' Stück'],
        '1 Kästchen steht für 100 Stück, also steht „ein halbes Kästchen“ für 50 Stück (nicht 5 Stück!), ' + cats[idx] + ' im ' + vals[idx] + ' Stück.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Anzahl'), trap: 'Halbes Kästchen bei großer Skala fälschlich als 5 oder 0.5 ablesen' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, 'Beim Erstellen eines Säulendiagramms (1 Kästchen = 50) wird der Wert „ ' + pack[0] + ' “ auf das nächste Vielfache von 50 gerundet. Welchen Wert zeichnet man?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Vergleiche die Abstände von ' + pack[0] + ' zu den beiden nächsten Vielfachen von 50; am nächsten liegt ' + pack[1] + '。',
        { mode: 'mc', trap: 'Auf Vielfache von 50 runden (nicht auf Zehner/Hunderter)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, 'Runde die Zahl „ ' + n + ' “ auf den Zehner. Was ist das Ergebnis? (Achtung auf den Übertrag zur nächsten Stelle!)',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        'Die Einerstelle ist mindestens 5, also +1 auf den Zehner; bei der Zehnerstelle ergibt 9 + 1 = 10 einen weiteren Übertrag auf den Hunderter, also ' + ans + '!',
        { mode: 'fill', trap: 'Mehrfacher Übertrag beim Runden einer 9' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['Kleinbus', 'Bus', 'U-Bahn', 'Zu Fuß'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, 'Die Abbildung zeigt ein Säulendiagramm zu den Schulwegen der Schüler. Welcher Bruchteil der befragten Schüler fährt mit der „U-Bahn“? (Vollständig kürzen)',
        '2/5', ['1/2', '3/10', '2/3'],
        'Gesamtzahl = 50 + 150 + 200 + 100 = 500 Schüler; U-Bahn 200 Schüler, Anteil 200/500 = 2/5.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, 'Anzahl Kinder'), trap: 'Nach dem Ablesen vergessen, zuerst die Gesamtzahl zu berechnen und zu kürzen' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['Klasse A', 'Klasse B', 'Klasse C'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, 'Die Abbildung zeigt die Spendenbeträge der Klassen 4A, 4B und 4C. Bekannt ist, dass alle vier Klassen 4A, 4B, 4C und 4D zusammen ' + tot + ' € gesammelt haben. Wie viel € hat die im Diagramm fehlende Klasse 4D gesammelt?',
        dVal + ' Euro', [(tot - v[0] - v[1]) + ' Euro', (dVal + 50) + ' Euro', (v[0] + v[1] + v[2]) + ' Euro'],
        'Klassen A, B, C zusammen = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' €; Klasse D = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' €.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, 'Betrag (€)'), trap: 'Fehlenden Säulenwert rückwärts berechnen' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['Januar', 'Februar', 'März', 'April'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, 'Wie viele Stück wurden laut Abbildung in den Monaten mit weniger als 250 verkauften Stück insgesamt verkauft?',
        '350 Stück', ['650 Stück', '1000 Stück', '200 Stück'],
        'Weniger als 250 Stück hatten Januar (150) und März (200), zusammen 150 + 200 = 350 Stück.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Stückzahl'), trap: 'Nach Bedingung filtern und nur passende Monate addieren' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['Schokolade', 'Erdbeere', 'Matcha', 'Vanille'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(Rechenaufgabe) Die Abbildung zeigt, wie viele Becher von vier Eissorten eine Eisdiele in einer Woche verkauft hat. Jeder Becher Eis kostet ' + price + ' €. Wie viel € hat die Eisdiele in dieser Woche mit dem Eisverkauf insgesamt eingenommen?',
        tot.toLocaleString('en-US') + ' Euro',
        [(250 * price).toLocaleString('en-US') + ' Euro', (700 + price) + ' Euro', ((700 - 100) * price).toLocaleString('en-US') + ' Euro'],
        'Gesamtzahl der Becher = 200 + 150 + 100 + 250 = 700 Becher; Gesamteinnahmen = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' €.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'Anzahl Becher'), trap: 'Große Zahlen aus dem Säulendiagramm ablesen und mit dem Einzelpreis multiplizieren' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(Knobelaufgabe) Die Besucherzahl einer Schule wurde auf den Hunderter gerundet und im Säulendiagramm als ' + r + ' Besucher eingezeichnet. Wie hoch konnte die tatsächliche Besucherzahl „höchstens“ und „mindestens“ sein?',
        'Am meisten: ' + maxOrig + ' Besucher, mindestens ' + minOrig + ' Personen',
        ['Am meisten: ' + (r + 50) + ' Besucher, mindestens ' + (r - 50) + ' Personen',
         'Am meisten: ' + (r + 40) + ' Besucher, mindestens ' + (r - 40) + ' Personen',
         'Am meisten: ' + (r + 49) + ' Besucher, mindestens ' + (r - 49) + ' Personen'],
        'Beim Runden auf den Hunderter schaut man auf die Zehnerstelle: mindestens ' + minOrig + ' (Zehnerstelle 5 rundet auf zu ' + r + '); höchstens ' + maxOrig + ' (Zehnerstelle 4 rundet ab auf ' + r + ', nicht ' + (r + 50) + '!)。',
        { mode: 'mc', trap: 'Unter- und Obergrenze beim Runden rückwärts bestimmen (+49 / -50)' });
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
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512; 64 × 40 = 2560; 512 + 2560 = 3072. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Zweistellige mal zweistellige Multiplikation mit Übertrag",null],[1,"70 × 136 = ?","9520",[],"Zuerst 7 × 136 = 952 berechnen, dann eine 0 anhängen, um 9520 zu erhalten. | Bewertungshinweis: Das Weglassen der angehängten 0 ergibt 0 Punkte.","fill","Multiplikation einer dreistelligen Zahl mit einem Vielfachen von 10 (Endnull)",null],[2,"Nutze einen geschickten Rechenweg, um die Lücken auszufüllen: 32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4, 4000",[],"Zerlege 32 in 4 × 8, berechne zuerst 8 × 125 = 1000 und multipliziere dann mit 4, um 4000 zu erhalten. | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Assoziativgesetz der Multiplikation (Bildung von 1000)",null],[1,"Chi Chung spart jeden Monat $45. Er verwendet seine gesamten Ersparnisse aus einem Jahr, um ein ferngesteuertes Auto zu kaufen. Wie viel kostet das ferngesteuerte Auto?","$540",[],"Ein Jahr hat 12 Monate.\nPreis des ferngesteuerten Autos: 45 × 12 = 540 (Dollar)\nAntwort: Das ferngesteuerte Auto kostet $540. | Bewertungshinweis: Rechengleichung, Ergebnis und Antwortsatz erforderlich.","word","Versteckte Angabe: 1 Jahr = 12 Monate",null],[1,"Ein 24-Stunden-Supermarkt erzielt einen durchschnittlichen Umsatz von $265 pro Stunde. Wie hoch ist der Gesamtumsatz dieses Supermarkts an einem „halben Tag“?","$3180",[],"Ein Tag hat 24 Stunden, also entspricht ein halber Tag 12 Stunden.\nUmsatz für einen halben Tag: 265 × 12 = 3180 (Dollar)\nAntwort: Der Gesamtumsatz für einen halben Tag beträgt $3180. | Bewertungshinweis: Das Multiplizieren mit 24 (Überlesen von „halber Tag“) ergibt 0 Punkte für die gesamte Aufgabe.","word","Versteckte Angabe: halber Tag = 12 Stunden",null],[1,"Eine Aushilfe in einem Café verdient $55 pro Stunde und arbeitet 8 Stunden am Tag. Im letzten Monat arbeitete sie an 22 Tagen. Wie viel hat die Aushilfe insgesamt verdient?","$9680",[],"Gesamtlohn: 55 × 8 × 22 = 440 × 22 = 9680 (Dollar)\nAntwort: Die Aushilfe hat insgesamt $9680 verdient. | Bewertungshinweis: Punkte für die richtige Rechengleichung vergeben.","word","Dreifache Multiplikation zur Lohnberechnung",null],[1,"Jede Kiste Frischmilch enthält 25 Packungen, und jede Packung fasst 236 mL Milch. Wie viele mL Frischmilch sind insgesamt in 4 Kisten?","23600 mL",[],"Gesamtmenge an Milch: 236 × 25 × 4 = 236 × 100 = 23600 (mL)\nAntwort: In 4 Kisten sind insgesamt 23600 mL Frischmilch. | Bewertungshinweis: Punkte für die richtige Rechengleichung vergeben; zuerst 25 × 4 = 100 zu berechnen minimiert Fehler.","word","Multiplikation dreier Zahlen (Zusammenfassen von 25 × 4 = 100)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560; 756 - 560 = 196; 196 ÷ 28 = 7; der Quotient ist also 27. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Division ohne Rest durch einen zweistelligen Divisor",null],[1,"943 ÷ 26 = ? (Schreibe Quotient und Rest auf)","36 … 7",[],"26 × 36 = 936; 943 - 936 = 7, also lautet das Ergebnis 36 … 7. | Bewertungshinweis: Sowohl der Quotient als auch der Rest müssen richtig sein.","fill","Division durch einen zweistelligen Divisor mit Rest",null],[1,"689 ÷ 34 = ? (Schreibe Quotient und Rest auf)","20 … 9",[],"34 × 20 = 680 mit Rest 9. Nachdem man an der Zehnerstelle 2 erhalten hat, lässt sich 9 nicht durch 34 teilen, daher muss eine 0 an die Einerstelle gesetzt werden, was 20 … 9 ergibt. | Bewertungshinweis: Das Weglassen der 0 an der Einerstelle (z. B. 2 … 9) ergibt 0 Punkte.","fill","Dreistellige Zahl geteilt durch zweistellige Zahl mit 0 an der Einerstelle des Quotienten",null],[2,"Mutter bezahlt mit 4 $50-Banknoten Handtücher, die jeweils $18 kosten. Wie viele Handtücher kann sie höchstens kaufen? (Gib Rechengleichung, Rechenschritte, Ergebnis und Antwortsatz an)","11 Handtücher",[],"Maximale Anzahl an Handtüchern: 50 × 4 ÷ 18 = 200 ÷ 18 = 11 (Handtücher) … 2 (Dollar)\nDie restlichen $2 reichen nicht für ein weiteres Handtuch.\nAntwort: Sie kann höchstens 11 Handtücher kaufen. | Bewertungshinweis: Abrunden ergibt 11 Handtücher; fälschliches Aufrunden auf 12 führt zum Abzug des Ergebnispunkts.","word","Restlogik: abrunden („höchstens“), versteckte Gesamtsumme (4 × $50)",null],[3,"Teile 490 durch die „größte zweistellige gerade Zahl“. Der Quotient ist ______.","5",[],"Die größte zweistellige Zahl ist 99 (ungerade), also ist die größte zweistellige gerade Zahl 98; 490 ÷ 98 = 5. | Bewertungshinweis: Teilen durch 99 oder 90 ergibt 0 Punkte.","fill","Verstecktes Wissen: größte zweistellige gerade Zahl = 98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"Zuerst dividieren (Punkt- vor Strichrechnung): 864 ÷ 18 = 48; dann subtrahieren: 520 - 48 = 472. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Rechenreihenfolge: Division vor Subtraktion",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"Zuerst in der Klammer rechnen: 12 × 3 = 36; dann dividieren: 216 ÷ 36 = 6; schließlich 315 - 6 = 309. | Bewertungshinweis: Das Ignorieren der Klammern (216 ÷ 12 × 3 = 54) ergibt 0 Punkte.","fill","Gemischte mehrstufige Aufgaben mit Klammern",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"In der Klammer: 14 × 9 = 126, 126 ÷ 21 = 6; dann 175 + 6 - 46 = 135. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Multiplikation und Division in Klammern, gefolgt von Addition und Subtraktion",null],[2,"Jede Kiste Mangos enthält 16 Mangos und jede Kiste Kiwis enthält 28 Kiwis. Die Tante verteilt 1 Kiste Mangos und 2 Kisten Kiwis gleichmäßig auf 4 Familien. Wie viele Früchte erhält jede Familie? (Schreibe eine einzige Rechengleichung mit Klammern)","18 Früchte",[],"Früchte pro Familie: (16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18 (Früchte)\nAntwort: Jede Familie erhält 18 Früchte. | Bewertungshinweis: Das Weglassen der Klammern (16 + 28 × 2 ÷ 4) macht die Rechengleichung falsch und ergibt 0 Punkte für die gesamte Aufgabe!","word","Zwingende Klammern in einer Gesamtgleichung (zuerst addieren, dann gleichmäßig teilen)",null],[2,"Der ursprüngliche Preis einer Lunchbox beträgt $38, und Yan Yee hat genau genug Geld, um 3 Lunchboxen zu kaufen. Heute sind die Lunchboxen für je $29 im Angebot. Nachdem Yan Yee 2 Lunchboxen zum Angebotspreis gekauft hat, bleiben ihr noch $______ übrig.","56",[],"Geld, das Yan Yee anfangs hatte: 38 × 3 = $114; ausgegeben für 2 Angebots-Lunchboxen: 29 × 2 = $58; Restbetrag: 114 - 58 = $56. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Gesamtbudget aus dem Originalpreis berechnen, dann Restgeld nach dem Angebotspreis bestimmen",null],[2,"Der jüngere Bruder hat ein Glas mit 320 Fruchtbonbons. Nachdem er 264 Bonbons gegessen hat, isst er den Rest in genau zwei Wochen auf. Während dieser zwei Wochen isst er durchschnittlich ______ Bonbons pro Tag.","4",[],"Zwei Wochen = 14 Tage; verbleibende Bonbons = 320 - 264 = 56; Durchschnitt pro Tag = 56 ÷ 14 = 4 Bonbons. | Bewertungshinweis: Teilen durch 2 oder 7 ergibt 0 Punkte.","fill","Zuerst subtrahieren, dann durch zwei Wochen (14 Tage) teilen",null],[3,"Wenn bekannt ist, dass 2008 ein Schaltjahr war, wie viele Tage gibt es insgesamt in den fünf Jahren „2008, 2012, 2016, 2020, 2024“? ______","1830",[],"Alle fünf Jahre sind Vielfache von 4 (alle sind Schaltjahre) mit jeweils 366 Tagen; Gesamtzahl der Tage = 366 × 5 = 1830 Tage. | Bewertungshinweis: Die Berechnung 365 × 5 = 1825 ergibt 0 Punkte.","fill","Falle: Gesamtzahl der Tage in fünf aufeinanderfolgenden Schaltjahren",null],[1,"Der reguläre Preis eines Lexikon-Sets beträgt $420, und der Sonderpreis auf der Buchmesse liegt bei $355. Der ältere Bruder und der jüngere Bruder teilen sich die Kosten gleichmäßig, um ein Set zum Sonderpreis zu kaufen. Im Durchschnitt zahlt jeder ______ Dollar ______ Cent.","177, 50",[],"Der reguläre Preis von $420 ist eine Zusatzinformation. 355 ÷ 2 = $177.5, das sind 177 Dollar und 50 Cent. | Bewertungshinweis: Volle Punktzahl nur, wenn beide Lücken richtig sind; $0.5 als 5 Cent zu schreiben ergibt 0 Punkte.","fill","Gleichmäßiges Teilen eines Aktionspreises in Dollar und Cent (Ablenker Originalpreis)",null],[2,"Choy Sum kostet $16 pro kg, und Pak Choi kostet pro kg halb so viel wie Choy Sum. Mutter kauft „jeweils 2 kg“ Choy Sum und Pak Choi. Wie viel muss sie insgesamt bezahlen?","$48",[],"Preis für Pak Choi pro kg: 16 ÷ 2 = $8; Gesamtbetrag: (16 + 16 ÷ 2) × 2 = 24 × 2 = 48 (Dollar)\nAntwort: Sie muss insgesamt $48 bezahlen. | Bewertungshinweis: Das Übersehen von „jeweils 2 kg“ und die Antwort $24 ergeben 0 Punkte für die gesamte Aufgabe.","word","Kauf von jeweils 2 kg + halber Kilopreis (zweistufige Berechnung)",null]],"MATH-P4-03-FACTORS":[[1,"Welche der folgenden Zahlen sind durch 3 teilbar? (Schreibe alle richtigen Buchstaben auf; nur wenn alle richtig sind, gibt es Punkte)\nA. 1245   B. 2468   C. 5070   D. 6214","A, C",[],"A: 1+2+4+5=12 (ja); B: 2+4+6+8=20 (nein); C: 5+0+7+0=12 (ja); D: 6+2+1+4=13 (nein). | Bewertungshinweis: Nur wenn alle Angaben richtig sind, gibt es Punkte.","fill","Teilbarkeit durch 3 (Quersumme ist ein Vielfaches von 3); Alles-oder-Nichts",null],[1,"(a) Was ist die kleinste Zahl, die zu 782 addiert werden muss, damit sie durch 5 teilbar ist? ______; (b) Was ist die kleinste Zahl, die von 3067 subtrahiert werden muss, damit sie durch 10 teilbar ist? ______.","(a) 3; (b) 7",[],"(a) Addiert man 3 zur Einerziffer 2, erhält man 5 (785), was durch 5 teilbar ist; (b) Subtrahiert man 7 von der Einerziffer, erhält man 0 (3060), was durch 10 teilbar ist. | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Kleinste Zahl zum Addieren/Subtrahieren für Teilbarkeit durch 5 und 10",null],[2,"Schreibe die kleinste vierstellige ungerade Zahl auf, die „durch 5 teilbar“ ist: ______","1005",[],"Eine durch 5 teilbare Zahl endet auf 0 oder 5. Da sie ungerade sein muss, ist die Einerziffer 5. Für die kleinste vierstellige Zahl setzt man 1 an die Tausenderstelle sowie 0 an die Hunderter- und Zehnerstelle, was 1005 ergibt. | Bewertungshinweis: 1000 (gerade) oder 1025 ergibt 0 Punkte.","fill","Kleinste vierstellige ungerade Zahl, die durch 5 teilbar ist",null],[2,"Die dreistellige Zahl „★52“ ist durch 3 teilbar. Der größtmögliche Wert für ★ ist ______.","8",[],"Die Quersumme ★ + 5 + 2 = ★ + 7 muss ein Vielfaches von 3 sein. ★ kann 2, 5 oder 8 sein, der größte Wert ist also 8 (852 ÷ 3 = 284). | Bewertungshinweis: 2 oder 5 (nicht der größte Wert) ergibt 0 Punkte.","fill","Fehlende Ziffer in dreistelliger durch 3 teilbarer Zahl (Maximum bestimmen)",null],[3,"Die vierstellige Zahl „2 □ 4 △“ ist sowohl durch 2 als auch durch 3 teilbar. Setze passende Ziffern ein, damit diese vierstellige Zahl so groß wie möglich wird: 2 ______ 4 ______","2946",[],"Um den Wert zu maximieren, setzt man zuerst für die Hunderterstelle □ die größte Ziffer 9 ein. Die Quersumme beträgt 2 + 9 + 4 + △ = 15 + △. Damit die Zahl sowohl durch 2 (gerade) als auch durch 3 teilbar ist, muss △ gerade sein und 15 + △ ein Vielfaches von 3 ergeben, also kann △ gleich 0 oder 6 sein. Der größte Wert ist 6, also 2946. | Bewertungshinweis: 2848 (nicht durch 3 teilbar) oder 2940 (nicht die größte) ergibt 0 Punkte.","fill","Größte vierstellige Zahl, die sowohl durch 2 als auch durch 3 teilbar ist",null],[2,"Wie groß ist der Unterschied zwischen der größten zweistelligen Zahl und der kleinsten zweistelligen Zahl, die durch 3 teilbar sind? ______","87",[],"Die größte zweistellige durch 3 teilbare Zahl ist 99, und die kleinste zweistellige durch 3 teilbare Zahl ist 12; der Unterschied beträgt 99 - 12 = 87. | Bewertungshinweis: 3 irrtümlich als kleinste zweistellige Zahl anzunehmen (99 - 3 = 96) ergibt 0 Punkte.","fill","Differenz zwischen größtem und kleinstem zweistelligem Vielfachen von 3",null],[1,"Liste alle Teiler von 24 auf (alle müssen richtig sein, um Punkte zu erhalten): ______","1, 2, 3, 4, 6, 8, 12, 24",[],"Teilerpaare: 1×24, 2×12, 3×8, 4×6 — insgesamt 8 Teiler. | Bewertungshinweis: Das Weglassen eines beliebigen Teilers (besonders 1 oder 24) ergibt 0 Punkte für die gesamte Aufgabe.","fill","Alle Teiler auflisten, ohne 1 oder die Zahl selbst zu vergessen; Alles-oder-Nichts",null],[1,"Das 7. Vielfache einer bestimmten Zahl ist 63. Unter allen Teilern dieser Zahl ist der kleinste ______ und der größte ______.","1, 9",[],"Diese Zahl ist 63 ÷ 7 = 9. Für jede positive ganze Zahl ist der kleinste Teiler immer 1 und der größte Teiler immer die Zahl selbst (9). | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Zahl aus ihrem k-ten Vielfachen bestimmen, dann kleinsten und größten Teiler angeben",null],[1,"Liste alle Primzahlen zwischen 10 und 25 auf (alle müssen richtig sein, um Punkte zu erhalten): ______","11, 13, 17, 19, 23",[],"Einzeln prüfen: 11, 13, 17, 19 und 23 haben jeweils nur zwei Teiler (1 und sich selbst); 15 = 3×5 und 21 = 3×7 sind zusammengesetzte Zahlen. | Bewertungshinweis: Nur wenn alle richtig sind, gibt es Punkte; Lernende halten 21 oft fälschlich für eine Primzahl.","fill","Primzahlen in einem Bereich auflisten (Falle 15/21/27 vermeiden); Alles-oder-Nichts",null],[2,"Wenn P eine Primzahl ist, welche der folgenden Aussagen ist „FALSCH“?","P muss eine ungerade Zahl sein",["P hat genau zwei Teiler","1 ist ein Teiler von P","Das Zweifache von P ist eine zusammengesetzte Zahl"],"2 ist eine Primzahl, aber 2 ist eine gerade Zahl, daher ist „P muss eine ungerade Zahl sein“ falsch! Alle anderen Aussagen sind richtig. | Bewertungshinweis: Punkt für die Wahl von „P muss eine ungerade Zahl sein“ vergeben.","mc","2 ist die einzige gerade Primzahl (Widerlegung des Irrtums „alle Primzahlen sind ungerade“)",null],[1,"Wenn zwei beliebige Primzahlen miteinander multipliziert werden, was für eine Zahl muss das Produkt dann sein?","Zusammengesetzte Zahl",["Primzahl","Gerade Zahl","Ungerade Zahl"],"Seien die beiden Primzahlen p und q. Ihr Produkt p×q hat mindestens die Teiler 1, p, q und p×q (oder wenn p = q, hat es immer noch 3 Teiler: 1, p, p²), also muss es eine zusammengesetzte Zahl sein. | Bewertungshinweis: Punkt für die Wahl von „Zusammengesetzte Zahl“ vergeben.","mc","Das Produkt zweier Primzahlen ist immer eine zusammengesetzte Zahl",null]],"MATH-P4-04-HCFLCM":[[1,"Bestimme durch Auflisten den größten gemeinsamen Teiler (ggT) von 18 und 24:\n(a) Alle Teiler von 18: ______; (b) Alle Teiler von 24: ______; (c) Der ggT von 18 und 24 ist ______.","(a) 1, 2, 3, 6, 9, 18; (b) 1, 2, 3, 4, 6, 8, 12, 24; (c) 6",[],"Ihre gemeinsamen Teiler sind 1, 2, 3 und 6, also ist der größte gemeinsame Teiler (ggT) 6. | Bewertungshinweis: In (a) und (b) müssen alle Teiler richtig sein, um Punkte für diese Teilaufgaben zu erhalten.","fill","ggT durch Auflisten bestimmen",null],[1,"Bestimme mithilfe der Kurzdivision (gemeinsames Teilen) den ggT von 24 und 36: ______","12",[],"Teile 24 und 36 durch 2, um 12 und 18 zu erhalten; teile erneut durch 2, um 6 und 9 zu erhalten; teile durch 3, um 2 und 3 (teilerfremd) zu erhalten. ggT = 2 × 2 × 3 = 12. | Bewertungshinweis: Punkt für die richtige Antwort; Lernende vergessen oft, durch den letzten gemeinsamen Teiler 3 zu teilen, und antworten 4.","fill","ggT durch Kurzdivision bestimmen",null],[1,"Bestimme das kleinste gemeinsame Vielfache (kgV) von 12 und 18: ______","36",[],"Der ggT von 12 und 18 ist 6, mit den verbleibenden Quotienten 2 und 3, also ist kgV = 6 × 2 × 3 = 36. | Bewertungshinweis: Punkt für die richtige Antwort vergeben.","fill","kgV durch Kurzdivision bestimmen",null],[1,"Gegeben sei, dass 45 ein Vielfaches von 9 ist: (a) Der ggT von 9 und 45 ist ______; (b) Das kgV von 9 und 45 ist ______.","(a) 9; (b) 45",[],"Wenn die größere Zahl ein Vielfaches der kleineren Zahl ist, gilt: ggT = kleinere Zahl (9) und kgV = größere Zahl (45). | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Abkürzung für ggT und kgV, wenn eine Zahl ein Vielfaches der anderen ist",null],[1,"(a) Der ggT von 8 und 9 ist ______; (b) Das kgV von 8 und 9 ist ______.","(a) 1; (b) 72",[],"Zwei aufeinanderfolgende positive ganze Zahlen (8 und 9) sind teilerfremd: ihr ggT ist 1 und ihr kgV ist ihr Produkt 8 × 9 = 72. | Bewertungshinweis: 1 Punkt für jede Lücke; Lernende schreiben bei teilerfremden Zahlen oft fälschlich 0 für den ggT.","fill","Teilerfremde Zahlen: ggT = 1 und kgV = Produkt",null],[1,"Das erste gemeinsame Vielfache (kgV) von 14 und 9 ist 126. Ihr drittes gemeinsames Vielfache ist ______.","378",[],"Alle gemeinsamen Vielfachen sind Vielfache des kgV, also ist das dritte gemeinsame Vielfache = 126 × 3 = 378. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Bestimmen des k-ten gemeinsamen Vielfachen aus dem kgV",null],[2,"Die Buslinie A fährt alle 12 Minuten ab, und die Buslinie B fährt alle 15 Minuten ab. Beide Buslinien fahren gemeinsam um 8:00 Uhr morgens ab. Sie fahren das nächste Mal gemeinsam um ______ : ______ Uhr ab.","9:00 Uhr (9 Std. 0 Min.)",[],"Das kgV von 12 und 15 beträgt 60 Minuten (d. h. 1 Stunde); 8:00 Uhr + 1 Stunde = 9:00 Uhr. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Alltagsanwendung des kgV: gleichzeitig abfahrende Busse",null],[2,"Eine Lehrerin hat 30 Bleistifte und 45 Radiergummis. Sie möchte das gesamte Schreibmaterial gleichmäßig auf mehrere identische Geschenkpakete aufteilen, sodass nichts übrig bleibt. Wie viele Geschenkpakete können höchstens gepackt werden? ______","15",[],"Die maximale Anzahl an Geschenkpaketen ist der ggT von 30 und 45 = 15 Pakete (mit jeweils 2 Bleistiften und 3 Radiergummis). | Bewertungshinweis: Das Verwechseln von ggT und kgV (Antwort 90) ergibt 0 Punkte.","fill","Alltagsanwendung des ggT: maximale Anzahl identischer Geschenkpakete",null],[3,"Der ggT zweier Zahlen ist 6 und ihr kgV ist 36. Wenn eine der beiden Zahlen 12 ist, dann ist die andere Zahl ______.","18",[],"Mit der Eigenschaft „Erste Zahl × Zweite Zahl = ggT × kgV“: 6 × 36 = 216, also ist die andere Zahl = 216 ÷ 12 = 18. Probe: ggT(12, 18) = 6, kgV(12, 18) = 36. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Unbekannte Zahl aus ggT und kgV berechnen",null]],"MATH-P4-06-IMPROPER":[[1,"Welcher der folgenden Brüche ist „KEIN“ unechter Bruch?","7/8",["8/8","19/7","15/6"],"Bei einem unechten Bruch ist der Zähler größer als oder gleich dem Nenner (daher ist auch 8/8 ein unechter Bruch). Nur bei 7/8 ist der Zähler kleiner als der Nenner, es handelt sich also um einen echten Bruch. | Bewertungshinweis: Punkt für 7/8 vergeben; Lernende halten 8/8 oft fälschlich für einen echten Bruch.","mc","Ein Bruch mit gleichem Zähler und Nenner (8/8) ist ein unechter Bruch",null],[1,"Wandle 12 5/8 in einen unechten Bruch um: ______","101/8",[],"Zähler = 12 × 8 + 5 = 96 + 5 = 101; der Nenner bleibt 8, das ergibt 101/8. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Gemischte Zahl in einen unechten Bruch umwandeln",null],[1,"Wandle 42/8 in eine gemischte Zahl in vollständig gekürzter Form um: ______","5 1/4",[],"42 ÷ 8 = 5 … 2, also 5 2/8. Zähler und Nenner durch 2 kürzen ergibt die vollständig gekürzte Form: 5 1/4. | Bewertungshinweis: Wird nicht vollständig gekürzt (z. B. 5 2/8), gibt es Punktabzug oder 0 Punkte (strenge Regel ab Klasse 4!).","fill","Unechten Bruch in eine vollständig gekürzte gemischte Zahl umwandeln",null],[1,"Vergleiche und setze „>“, „<“ oder „=“ ein: (a) 6 ___ 48/8; (b) 13/13 ___ 5/6.","(a) =; (b) >",[],"(a) 48 ÷ 8 = 6, also sind sie gleich; (b) 13/13 = 1, was größer ist als der echte Bruch 5/6. | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Gleichwertigkeit zwischen ganzen Zahlen und unechten Brüchen erkennen",null],[3,"Ordne 7/8, 9/10 und 5/6 der Größe nach absteigend (alle müssen richtig sein für Punkte): ______ > ______ > ______","9/10 > 7/8 > 5/6",[],"Jeder Bruch ist 1 Teil von 1 entfernt: 9/10 fehlt 1/10 bis 1 (kleinster Abstand), 7/8 fehlt 1/8 bis 1 und 5/6 fehlt 1/6 bis 1 (größter Abstand). Je näher an 1, desto größer ist der Bruch, also 9/10 > 7/8 > 5/6. | Bewertungshinweis: Alle müssen richtig sein für Punkte; klassische anspruchsvolle Aufgabe zum Zahlenverständnis.","fill","Brüche mit verschiedenen Nennern über ihren Abstand zu 1 vergleichen",null]],"MATH-P4-07-EQUIV":[[1,"Fülle die Lücken mit passenden Zahlen aus: (a) 5/9 = ( ___ )/18 = ( ___ )/54; (b) 7 = ( ___ )/4.","(a) 10, 30; (b) 28",[],"(a) Zähler und Nenner mit 2 erweitern ergibt 10/18, und mit 6 erweitern ergibt 30/54; (b) 7 × 4 = 28, also 28/4. | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Gleichwertige Brüche durch Erweitern; ganze Zahl als unechter Bruch",null],[1,"Kürze 36/48 vollständig: ______","3/4",[],"Der ggT von 36 und 48 ist 12; Zähler und Nenner durch 12 teilen ergibt 3/4. | Bewertungshinweis: Nicht vollständig gekürzte Brüche (z. B. 6/8 oder 9/12) ergeben 0 Punkte.","fill","Einen Bruch vollständig kürzen",null],[2,"Ordne 0.28, 1.105 und 1 2/10 der Größe nach absteigend (alle müssen richtig sein für Punkte): ______ > ______ > ______","1 2/10 > 1.105 > 0.28",[],"Wandle 1 2/10 in die Dezimalzahl 1.2 (d. h. 1.200) um. Vergleich der Zehntelstelle: 1.200 > 1.105 > 0.28. | Bewertungshinweis: Alle müssen richtig sein für Punkte; ein häufiger Fehler ist die Annahme, 1.105 sei größer, weil es mehr Nachkommastellen hat.","fill","Brüche, gemischte Zahlen und Dezimalzahlen ordnen; Alles-oder-Nichts",null],[2,"Der Februar hat in diesem Jahr 28 Tage, davon sind 1/4 gesetzliche Feiertage und Schulferien, und die übrigen Tage sind Schultage. Wie viele Schultage gibt es in diesem Februar? ______","21",[],"Anzahl der freien Tage: 28 ÷ 4 = 7 Tage; Schultage: 28 - 7 = 21 Tage (oder die Schultage machen 3/4 aus: 28 ÷ 4 × 3 = 21 Tage). | Bewertungshinweis: Die Antwort 7 Tage (Überlesen von „Schultage“) ergibt 0 Punkte.","fill","Ergänzungsbruchteil bestimmen (Schultage, wenn Ferien 1/4 ausmachen)",null],[3,"Die Abbildung rechts ist ein 3×3-Quadratgitter (insgesamt 9 gleich große kleine Quadrate), bei dem 3 ganze kleine Quadrate und 2 diagonal geteilte Halbquadrate schattiert sind. Welcher Bruchteil der gesamten Figur ist schattiert?","4/9",[],"2 Halbquadrate ergeben zusammen 1 ganzes kleines Quadrat; insgesamt schattierte Fläche = 3 + 1 = 4 Quadrate, das sind 4/9 der gesamten Figur. | Bewertungshinweis: Das Zählen von Halbquadraten als ganze Quadrate (Antwort 5/9) ergibt 0 Punkte.","fill","Diagonale Halbquadrate im Gitter kombinieren, um den vollständig gekürzten Bruch zu finden",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"Wenn 4/7 = 8/14 = y/21 gilt, dann ist y = ______.","12",[],"Der Nenner vergrößert sich von 7 auf 21 (× 3), also multipliziert man den Zähler 4 mit 3 und erhält y = 12. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Unbekannten Zähler mithilfe gleichwertiger Brüche bestimmen",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ? (Gib das Ergebnis als vollständig gekürzte gemischte Zahl an)","1 1/4",[],"7/16 + 13/16 = 20/16 = 1 4/16 = 1 1/4. | Bewertungshinweis: 20/16 oder 1 4/16 (nicht vollständig gekürzt) führt zu Punktabzug.","fill","Addition gleichnamiger Brüche, Umwandlung in gemischte Zahl und Kürzen",null],[1,"5 5/9 + 4 7/9 = ? (Gib das Ergebnis in vollständig gekürzter Form an)","10 1/3",[],"Ganze Zahlen: 5 + 4 = 9; Brüche: 5/9 + 7/9 = 12/9 = 1 3/9 = 1 1/3; Summe = 9 + 1 1/3 = 10 1/3. | Bewertungshinweis: 9 12/9 oder 10 3/9 (nicht gekürzt) führt zu Punktabzug.","fill","Addition gemischter Zahlen mit Übertrag und Kürzen",null],[1,"8 - 2 3/10 = ?","5 7/10",[],"Schreibe 8 als 7 10/10; 7 - 2 = 5 und 10/10 - 3/10 = 7/10, was 5 7/10 ergibt. | Bewertungshinweis: Häufiger Fehler: 8 - 2 = 6 rechnen, ohne 1 auszuleihen, und 6 3/10 schreiben (ergibt 0 Punkte).","fill","Subtraktion einer gemischten Zahl von einer ganzen Zahl mit Entbündeln",null],[1,"3 5/14 + 9/14 - 6/14 = ? (Gib das Ergebnis in vollständig gekürzter Form an)","3 4/7",[],"Bruchanteil: 5/14 + 9/14 - 6/14 = 8/14 = 4/7; zusammen mit der ganzen Zahl 3 ergibt sich 3 4/7. | Bewertungshinweis: 3 8/14 ohne Kürzen führt zu Punktabzug.","fill","Gemischte Addition und Subtraktion gleichnamiger Brüche mit Kürzen",null],[2,"6 1/12 - 2 7/12 = ? (Gib das Ergebnis in vollständig gekürzter Form an)","3 1/2",[],"1/12 ist kleiner als 7/12, also leihe 1 von 6 aus, um 5 13/12 zu erhalten; 5 - 2 = 3 und 13/12 - 7/12 = 6/12 = 1/2, was 3 1/2 ergibt. | Bewertungshinweis: 3 6/12 (nicht gekürzt) führt zu Punktabzug.","fill","Subtraktion gemischter Zahlen mit Entbündeln und Kürzen",null],[1,"Die jüngere Schwester wiegt 34 3/8 kg und die ältere Schwester wiegt 41 3/8 kg. Wie viel wiegen sie zusammen in kg? (Gib das Ergebnis in vollständig gekürzter Form an)","75 3/4 kg",[],"Gesamtgewicht: 34 3/8 + 41 3/8 = 75 6/8 = 75 3/4 (kg)\nAntwort: Ihr Gesamtgewicht beträgt 75 3/4 kg. | Bewertungshinweis: Fehlendes Kürzen (75 6/8) führt zum Abzug des Ergebnispunkts.","word","Textaufgabe zur Addition gemischter Zahlen mit gleichem Nenner",null],[2,"Ein grünes Band ist 5 3/10 m lang. Ein oranges Band ist 3 7/10 m kürzer als das grüne Band. Wie lang sind die beiden Bänder zusammen in m? (Rechenweg angeben; Ergebnis in vollständig gekürzter Form)","6 9/10 m",[],"Länge des orangen Bandes: 5 3/10 - 3 7/10 = 1 6/10 (m)\nGesamtlänge: 5 3/10 + 1 6/10 = 6 9/10 (m)\nAntwort: Die Gesamtlänge der beiden Bänder beträgt 6 9/10 m. | Bewertungshinweis: Häufiger Fehler: nach dem Berechnen des orangen Bandes aufhören und vergessen, das grüne Band zu addieren!","word","Zweistufige Textaufgabe mit gemischten Zahlen (subtrahieren, dann addieren); vollständig gekürzt",null],[2,"Ein Bautrupp repariert eine 40 m lange Straße. Am Vormittag wurden 18 5/8 m und am Nachmittag 19 7/8 m repariert. Wie viele Meter der Straße sind noch unrepariert? (Gib das Ergebnis in vollständig gekürzter Form an)","1 1/2 m",[],"Unreparierte Länge: 40 - (18 5/8 + 19 7/8) = 40 - 38 4/8 = 1 4/8 = 1 1/2 (m)\nAntwort: 1 1/2 m der Straße sind noch unrepariert. | Bewertungshinweis: Fehlendes Kürzen (1 4/8) führt zu Punktabzug.","word","Ganze Zahl minus Summe zweier gemischter Zahlen; muss gekürzt werden",null]],"MATH-P4-09-DEC1":[[1,"Jedes große Quadratgitter steht für 1.\n(a) Gib den schattierten Teil als Dezimalzahl an: ______; (b) Schreibe diese Dezimalzahl in Worten: ______.","(a) 2.06; (b) zwei Komma null sechs",[],"2 ganze Quadrate stehen für 2, und 6 von 100 kleinen Quadraten stehen für 0.06, was 2.06 ergibt, gelesen als „zwei Komma null sechs“. | Bewertungshinweis: 2.6 ergibt 0 Punkte; die Ziffern nach dem Dezimaltrennzeichen müssen einzeln gelesen werden.","fill","Hunderterfeld-Darstellung einer Dezimalzahl mit zwei Nachkommastellen und Platzhalter-Null",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"In der Zahl „364.287“: (a) steht die Ziffer „8“ an der ______stelle; (b) hat die Ziffer „2“ den Wert ______.","(a) Hundertstel; (b) 0.2 (oder 2/10)",[],"Die Stellen nach dem Komma bzw. Dezimalpunkt sind Zehntel, Hundertstel und Tausendstel. „8“ steht an der Hundertstelstelle; „2“ steht an der Zehntelstelle und hat den Wert 0.2. | Bewertungshinweis: 1 Punkt für jede Lücke; „Hunderter“ bei (a) ergibt 0 Punkte.","fill","Stellenwert bei Dezimalzahlen und Wert einer Ziffer",null],[1,"Wandle die folgenden Brüche in Dezimalzahlen um: (a) 9/10 = ______; (b) 7 5/100 = ______; (c) 3 24/1000 = ______.","(a) 0.9; (b) 7.05; (c) 3.024",[],"Nenner 100 hat 2 Nachkommastellen (5/100 = 0.05); Nenner 1000 hat 3 Nachkommastellen (24/1000 = 0.024). | Bewertungshinweis: 1 Punkt für jede Lücke; 7.5 für (b) oder 3.24 für (c) ergibt 0 Punkte.","fill","Umwandlung von Zehnerbrüchen in Dezimalzahlen mit Platzhalter-Nullen",null],[2,"Rechne die Einheiten mithilfe von Dezimalzahlen oder ganzen Zahlen um: (a) 3 m 8 cm = ______ m; (b) 6.07 L = ______ mL; (c) 7 km 5 m = ______ km.","(a) 3.08; (b) 6070; (c) 7.005",[],"(a) 8 cm = 0.08 m, also 3.08 m; (b) 6.07 × 1000 = 6070 mL; (c) 5 m = 0.005 km, also 7.005 km. | Bewertungshinweis: 1 Punkt für jede Lücke; häufige Fallen: 6007 oder 670 bei (b), oder 7.05 bei (c).","fill","Umrechnung gemischter Einheiten in einzelne Dezimaleinheiten mit Nullen",null],[1,"Verwende die Zahlenkarten „5, 0, 3“ und die Dezimalpunktkarte „.“ jeweils genau einmal, um die kleinstmögliche Zahl mit zwei Nachkommastellen zu bilden: ______","0.35",[],"Setze 0 an die Einerstelle, um den ganzzahligen Teil zu minimieren, lege die kleinere Ziffer 3 an die Zehntelstelle und 5 an die Hundertstelstelle, was 0.35 ergibt. | Bewertungshinweis: 3.05 ergibt 0 Punkte (bei einer Dezimalzahl darf 0 an der Einerstelle stehen!).","fill","Bildung der kleinsten Dezimalzahl mit zwei Nachkommastellen aus Ziffernkarten",null],[1,"Runde die folgenden Zahlen: (a) Runde 96 auf den nächsten Zehner: ______; (b) Runde 581 auf den nächsten Hunderter: ______.","(a) 100; (b) 600",[],"(a) Die Einerziffer 6 ≥ 5 wird aufgerundet, also 90 + 10 = 100; (b) Die Zehnerziffer 8 ≥ 5 wird auf 600 aufgerundet. | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Runden auf den nächsten Zehner und den nächsten Hunderter",null],[2,"Welche der folgenden Zahlen ergibt 35000, wenn man sie auf den „nächsten Hunderter“ rundet?","34991",["35711","34063","35528"],"Betrachte beim Runden auf den nächsten Hunderter die Zehnerziffer: 35711 → 35700; 34063 → 34100; 35528 → 35500; bei 34991 wird die Zehnerziffer 9 aufgerundet, wodurch ein Übertrag in der Hunderterstelle (9 + 1 = 10) auf die Tausenderstelle entsteht und 35000 ergibt! | Bewertungshinweis: Punkt für 34991 vergeben.","mc","Falle: Runden mit aufeinanderfolgendem Übertrag (34991 → 35000)",null],[3,"Ein Ladenbericht zeigt, dass etwa 60 Stück eines Artikels verkauft wurden (gerundet auf den nächsten Zehner). Wie groß ist der Unterschied zwischen der „größten“ und der „kleinsten“ möglichen tatsächlichen Verkaufszahl?","9 Stück",["5 Stück","10 Stück","11 Stück"],"Ganze Zahlen, die auf den nächsten Zehner gerundet 60 ergeben, liegen zwischen 55 und 64. Der Unterschied zwischen der größten (64) und kleinsten (55) beträgt 64 - 55 = 9 Stück. | Bewertungshinweis: Punkt für 9 Stück vergeben; viele Lernende schließen fälschlich 65 mit ein und antworten 10 Stück.","mc","Obere und untere Grenze aus einer auf den nächsten Zehner gerundeten Zahl bestimmen",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"Schreibe 8 als 8.00 und richte die Dezimalpunkte genau untereinander aus: 8.00 + 7.65 = 15.65. | Bewertungshinweis: Falsches Ausrichten der 8 an der Hundertstelstelle (7.73) ergibt 0 Punkte.","fill","Addition einer ganzen Zahl und einer Dezimalzahl (stellengerecht ausrichten)",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20; streiche die unnötige Endnull und schreibe 14.2. | Bewertungshinweis: Bei der Bewertung in der Grundschule müssen bedeutungslose Endnullen bei Dezimalzahlen gestrichen werden (sofern keine bestimmte Anzahl von Nachkommastellen verlangt wird).","fill","Addition zweistelliger Dezimalzahlen und Streichen der Endnull",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22. | Bewertungshinweis: Häufiger Fehler: .78 direkt herunterziehen und 8.78 antworten (ergibt 0 Punkte).","fill","Subtraktion einer Dezimalzahl mit zwei Nachkommastellen von einer ganzen Zahl mit Entbündeln",null],[2,"Wie groß ist in der Zahl „15.56“ der Unterschied zwischen den Werten der beiden „5“en? ______","4.5",[],"Die „5“ an der Einerstelle steht für 5, und die „5“ an der Zehntelstelle steht für 0.5; ihr Unterschied ist 5 - 0.5 = 4.5. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Unterschied zwischen den Werten derselben Ziffer an verschiedenen Dezimalstellen",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"Addiere zuerst vor dem Subtrahieren, um negative Zahlen zu vermeiden: (18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Umstellen von Summanden und Subtrahend bei Dezimalzahlen, um negative Zahlen zu vermeiden",null],[3,"Wenn 20.54 - 15.7 + ▲ = 24.1, dann ist ▲ = ______.","19.26",[],"Berechne zuerst den bekannten Teil auf der linken Seite: 20.54 - 15.7 = 4.84; somit ist 4.84 + ▲ = 24.1, also ▲ = 24.1 - 4.84 = 19.26. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Umkehrrechnung zur Bestimmung einer Unbekannten in gemischten Dezimalaufgaben",null],[2,"Herr Chan radelte 2400 m von Stadt A nach Stadt B und fuhr dann noch 2 km 850 m bis nach Stadt C. Er radelte insgesamt ______ km (gib dein Ergebnis als Dezimalzahl an).","5.25",[],"2400 m = 2.4 km; 2 km 850 m = 2.85 km; 2.4 + 2.85 = 5.25 km. | Bewertungshinweis: Gib das Ergebnis als Dezimalzahl in km an (ohne unnötige Endnull).","fill","Einheitenumrechnung bei Dezimalzahlen und Addition (m und km)",null]],"MATH-P4-12-AREA1":[[1,"Der Flächeninhalt eines $20-Hongkong-Dollar-Scheins beträgt ungefähr 98 ______.","Quadratzentimeter",["Zentimeter","Meter","Quadratmeter"],"Der Flächeninhalt muss in „Quadrat“-Einheiten gemessen werden; ein Geldschein misst ungefähr 14 cm × 7 cm ≈ 98 Quadratzentimeter. | Bewertungshinweis: Punkt für die Wahl von Quadratzentimeter vergeben.","mc","Unterscheidung zwischen Längeneinheiten und Flächeneinheiten",null],[1,"Eine quadratische Holzplatte hat eine Seitenlänge von 8 m. Wie groß ist ihr Flächeninhalt in m²?","64 m²",["16 m²","32 m²","80 m²"],"Flächeninhalt eines Quadrats = Seite × Seite = 8 × 8 = 64 m² (32 m ist der Umfang, nicht der Flächeninhalt). | Bewertungshinweis: Punkt für 64 m² vergeben.","mc","Verwechslung von Flächeninhalt und Umfang eines Quadrats (8×8 vs. 8×4)",null],[1,"Ein rechteckiger Karton hat einen Flächeninhalt von 96 cm² und eine Breite von 8 cm. Seine Länge beträgt ______ cm.","12",[],"Länge = Flächeninhalt ÷ Breite = 96 ÷ 8 = 12 cm. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Länge eines Rechtecks aus Flächeninhalt und Breite bestimmen",null],[1,"Eine rechteckige Rasenfläche ist 36 m lang, und ihre Breite ist halb so groß wie ihre Länge. Wie groß ist der Flächeninhalt dieser Rasenfläche in m²?","648 m²",[],"Breite = 36 ÷ 2 = 18 (m)\nFlächeninhalt der Rasenfläche: 36 × (36 ÷ 2) = 36 × 18 = 648 (m²)\nAntwort: Der Flächeninhalt dieser Rasenfläche beträgt 648 m². | Bewertungshinweis: Rechengleichung, Einheiten und Antwortsatz erforderlich.","word","Breite ist halb so groß wie die Länge, dann Flächeninhalt berechnen",null],[1,"Betrachte die schattierte Figur auf dem Karopapier (jedes kleine Quadrat hat eine Seitenlänge von 1 cm und einen Flächeninhalt von 1 cm²): Es gibt 11 ganze Quadrate und 4 Halbquadrat-Dreiecke. Der Flächeninhalt des schattierten Teils beträgt ______ cm².","13",[],"4 Halbquadrate ergeben 2 ganze Quadrate; Gesamtflächeninhalt = 11 + 2 = 13 cm². | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Kästchen zählen auf Karopapier (2 Halbquadrate = 1 ganzes Quadrat)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"Eine Lehrerin schneidet ein großes Blatt Zeichenpapier gleichmäßig in 4 Teile, und jeder Teil ist ein Quadrat mit einer Seitenlänge von 9 cm. Wie groß war der ursprüngliche Flächeninhalt des großen Zeichenpapiers in cm²?","324 cm²",[],"Ursprünglicher Flächeninhalt des Zeichenpapiers: 9 × 9 × 4 = 81 × 4 = 324 (cm²)\nAntwort: Der ursprüngliche Flächeninhalt des großen Zeichenpapiers betrug 324 cm². | Bewertungshinweis: Häufiger Fehler: 9 × 4 = 36 berechnen (fälschlich den Umfang bestimmen).","word","Ursprünglichen Flächeninhalt eines in 4 gleiche Quadrate geschnittenen Papiers bestimmen",null],[2,"Eine rechteckige Bodenmatte ist 4 m lang und 200 cm breit. Der Flächeninhalt dieser Bodenmatte beträgt ______ m².","8",[],"Zuerst die Einheiten auf Meter angleichen: 200 cm = 2 m; Flächeninhalt = 4 × 2 = 8 m². | Bewertungshinweis: Direkt 4 × 200 = 800 zu rechnen ergibt 0 Punkte!","fill","Gemischte Längeneinheiten bei der Flächenberechnung (zuerst cm in m umrechnen)",null],[2,"Ein 1 m langer Draht wird genau zu einem Quadrat gebogen. Der Flächeninhalt dieses Quadrats beträgt ______ cm².","625",[],"1 m = 100 cm; Seitenlänge des Quadrats = 100 ÷ 4 = 25 cm; Flächeninhalt = 25 × 25 = 625 cm². | Bewertungshinweis: Punkt für das richtige Ergebnis; doppelte Falle (in 100 cm umrechnen, durch 4 teilen für die Seitenlänge, dann quadrieren).","fill","1 m Draht zu einem Quadrat gebogen: Einheitenumrechnung + vom Umfang zum Flächeninhalt",null],[2,"Eine rechteckige Rasenfläche hat einen Umfang von 256 m und eine Breite von 58 m. Wie groß ist der Flächeninhalt dieser Rasenfläche in m²? (Gib Rechengleichung, Rechenschritte, Ergebnis und Antwortsatz an)","4060 m²",[],"Länge des Rechtecks = 256 ÷ 2 - 58 = 128 - 58 = 70 (m)\nFlächeninhalt der Rasenfläche: 70 × 58 = 4060 (m²)\nAntwort: Der Flächeninhalt dieser Rasenfläche beträgt 4060 m². | Bewertungshinweis: Länge bestimmen (2 Punkte), Flächeninhalt berechnen (2 Punkte), Einheiten und Antwortsatz (2 Punkte).","word","Flächeninhalt aus dem Umfang bestimmen (klassische Prüfungsaufgabe)",null],[2,"Aus einem rechteckigen Bastelpapier mit einer Länge von 18 cm und einer Breite von 11 cm wird das „größtmögliche“ Quadrat ausgeschnitten. Der Flächeninhalt des verbleibenden Teils beträgt ______ cm².","77",[],"Die Seitenlänge des größten Quadrats entspricht der Breite des Rechtecks (11 cm). Der verbleibende Teil ist 11 cm lang und 18 - 11 = 7 cm breit, sein Flächeninhalt beträgt also 11 × 7 = 77 cm² (oder 18×11 - 11×11 = 77). | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Größtes Quadrat aus einem Rechteck ausschneiden und Restfläche bestimmen",null],[1,"(a) 9 L 34 mL = ______ mL; (b) 50 cm 1 mm = ______ mm.","(a) 9034; (b) 501",[],"(a) 9000 + 34 = 9034 mL; (b) 50 × 10 + 1 = 501 mm. | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Wiederholung der Umrechnung von Hohlmaß- und Längeneinheiten",null],[1,"Flug HX101 startet in Hongkong um `10:20` Uhr, und Flug HX102 startet um `16:55` Uhr. Der Zeitunterschied zwischen den Abflugzeiten der beiden Flüge beträgt ______ Stunden ______ Minuten.","6, 35",[],"16:55 minus 10:20 = 6 Stunden 35 Minuten. | Bewertungshinweis: Beide Lücken müssen richtig sein für Punkte.","fill","Zeitspanne zwischen zwei Abflugzeiten berechnen",null],[2,"Die Weihnachts- und Neujahrsferien der Schule beginnen am 23. Dezember und enden am 3. Januar des folgenden Jahres (beide Tage einschließlich). Wie viele Tage dauern die gesamten Ferien? ______","12",[],"Der Dezember hat 31 Tage: Tage im Dezember = 31 - 23 + 1 = 9 Tage; Tage im Januar = 3 Tage; insgesamt = 9 + 3 = 12 Tage. | Bewertungshinweis: Das Vergessen der + 1 (31 - 23 = 8) oder zu vergessen, dass der Dezember 31 Tage hat, ergibt 0 Punkte.","fill","Jahresübergreifendes Zählen von Tagen inklusive Start- und Endtag (Dezember hat 31 Tage)",null]],"MATH-P4-11-PERIM":[[1,"Berechne den Umfang der folgenden Formen:\n(a) Ein Quadrat mit einer Seitenlänge von 7 cm hat einen Umfang von ______ cm;\n(b) Ein Rechteck mit einer Länge von 23 m und einer Breite von 11 m hat einen Umfang von ______ m.","(a) 28; (b) 68",[],"(a) 7 × 4 = 28 cm; (b) (23 + 11) × 2 = 34 × 2 = 68 m. | Bewertungshinweis: 1 Punkt für jede Lücke; häufiger Fehler bei (b) ist das Vergessen der Multiplikation mit 2 (34 m).","fill","Umfang von Quadrat und Rechteck",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"Ein rechteckiges Blumenbeet hat einen Umfang von 72 m und eine Länge von 22 m. Wie groß ist seine Breite in m?","14 m",["28 m","36 m","50 m"],"Länge + Breite = 72 ÷ 2 = 36 m; Breite = 36 - 22 = 14 m. | Bewertungshinweis: Punkt für 14 m vergeben; Ablenker 50 m = 72 - 22 (Teilen durch 2 vergessen).","mc","Breite eines Rechtecks aus Umfang und Länge bestimmen",null],[2,"Berechne den Umfang der Treppenform rechts (alle Ecken sind rechte Winkel). Der Umfang dieser Figur beträgt ______ cm.","84",[],"Mithilfe der Verschiebungsmethode verschiebt man die waagerechten Stufen oben rechts nach oben und die senkrechten Stufen nach rechts, sodass ein vollständiges Rechteck mit 24 cm mal 18 cm entsteht! Umfang = (24 + 18) × 2 = 84 cm. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben; Lernende geben oft auf, weil nicht alle einzelnen Stufenlängen angegeben sind.","fill","Verschiebungsmethode beim Umfang einer Treppenfigur",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"In der Mitte der oberen Kante eines 20 cm langen und 14 cm breiten rechteckigen Papiers wird ein 6 cm breiter und 5 cm tiefer rechteckiger Einschnitt herausgeschnitten (sodass eine U-Form entsteht). Der Umfang der verbleibenden Figur beträgt ______ cm.","78",[],"Durch das Hochschieben der unteren Kante des Einschnitts (6 cm) wird die ursprüngliche Oberkante wiederhergestellt, aber die beiden senkrechten Innenkanten von jeweils 5 cm heben sich nicht auf und müssen addiert werden! Umfang = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm. | Bewertungshinweis: Blindes Anwenden der Treppen-Abkürzung mit der Antwort 68 cm (Vergessen der beiden 5 cm langen Innenkanten) ergibt 0 Punkte!","fill","Umfang einer konkaven U-Form (beide senkrechten Innenkanten müssen mitgezählt werden)",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"3 gleich große Quadrate mit jeweils einer Seitenlänge von 6 cm werden nebeneinander in einer Reihe zu einem großen Rechteck zusammengelegt. Der Umfang dieses großen Rechtecks beträgt ______ cm.","48",[],"Länge des großen Rechtecks = 6 × 3 = 18 cm, Breite = 6 cm; Umfang = (18 + 6) × 2 = 48 cm (man darf nicht 24 × 3 = 72 cm rechnen, da 4 aneinanderstoßende Seiten im Inneren verschwinden). | Bewertungshinweis: Das Addieren der Umfänge von 3 Quadraten (72 cm) ergibt 0 Punkte.","fill","Umfangsänderung beim Aneinanderlegen von Quadraten (verborgene Innenkanten)",null]],"MATH-P4-13-AREA2":[[1,"Die Figur rechts entsteht, indem ein 7 cm mal 5 cm großes Rechteck und ein Quadrat mit Seitenlänge 4 cm (ohne Überlappung) nebeneinander gelegt werden. Der Gesamtflächeninhalt der Figur beträgt ______ cm².","51",[],"Flächeninhalt des Rechtecks = 7 × 5 = 35 cm²; Flächeninhalt des Quadrats = 4 × 4 = 16 cm²; Gesamtflächeninhalt = 35 + 16 = 51 cm². | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Zerlegungsmethode für L-förmige zusammengesetzte Flächen",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"Zwei identische rechteckige Karten (jeweils 8 cm lang und 2 cm breit) überlappen einander teilweise im rechten Winkel, sodass eine Kreuzform entsteht. Wie groß ist der gesamte abgedeckte Flächeninhalt der ganzen Figur in cm²?","28 cm²",["16 cm²","24 cm²","32 cm²"],"Summe der Flächeninhalte beider Karten = 8 × 2 × 2 = 32 cm²; der Überlappungsbereich in der Mitte ist ein Quadrat mit Seitenlänge 2 cm (Flächeninhalt = 2 × 2 = 4 cm²); abgedeckter Flächeninhalt = 32 - 4 = 28 cm². | Bewertungshinweis: Punkt für 28 cm² vergeben; Ablenker 32 cm² prüft, ob das Subtrahieren der Überlappungsfläche vergessen wurde!","mc","Flächeninhalt sich überlappender Figuren (überlappendes Quadrat muss subtrahiert werden)",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"Ein rechteckiger Bilderrahmen misst außen 14 cm in der Länge und 10 cm in der Breite und hat innen eine rechteckige Öffnung von 8 cm Länge und 6 cm Breite für das Foto. Der Flächeninhalt des Holzrahmens (schattierter Teil) beträgt ______ cm².","92",[],"Flächeninhalt des großen Rechtecks = 14 × 10 = 140 cm²; Flächeninhalt der inneren Öffnung = 8 × 6 = 48 cm²; schattierter Flächeninhalt = 140 - 48 = 92 cm². | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Subtraktionsmethode (außen minus innen) beim Flächeninhalt eines Bilderrahmens",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"Welches der folgenden Vierecke ist nach der einschließenden Klassifikation von Vierecken eine „Art von Rechteck“?","Quadrat",["Raute","Trapez","Allgemeines Parallelogramm"],"Ein Quadrat hat vier rechte Winkel sowie gleich lange und parallele gegenüberliegende Seiten und erfüllt damit vollständig die Definition eines Rechtecks. Daher ist ein Quadrat eine Art von Rechteck (wie auch eine Raute und ein Parallelogramm). | Bewertungshinweis: Punkt für Quadrat vergeben.","mc","Einschließende Vierecks-Hierarchie: Ein Quadrat ist eine Art von Rechteck",null],[1,"Welche der folgenden sind „gemeinsame“ Eigenschaften eines allgemeinen Parallelogramms und einer Raute?\nI. Zwei Paare gegenüberliegender Seiten sind gleich lang  II. Zwei Paare gegenüberliegender Seiten sind parallel  III. Alle vier Seiten sind gleich lang","Nur I und II",["Nur I und III","Nur II und III","I, II und III"],"Beide haben zwei Paare gegenüberliegender Seiten, die parallel und gleich lang sind (I und II); jedoch hat nur eine Raute zwingend vier gleich lange Seiten (III gilt nicht für ein allgemeines Parallelogramm). | Bewertungshinweis: Punkt für „Nur I und II“ vergeben.","mc","Gemeinsame Eigenschaften von Parallelogramm und Raute (I/II/III-Auswahl)",null],[1,"Tsz Lok hat 3 Bambusstäbe mit den Längen 5 cm, 5 cm und 8 cm. Um ein Parallelogramm zu legen, braucht er noch einen weiteren Bambusstab mit der Länge ______ cm.","8",[],"Gegenüberliegende Seiten eines Parallelogramms sind gleich lang. Er hat bereits zwei 5-cm-Stäbe und einen 8-cm-Stab, also braucht er noch einen 8-cm-Stab. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Fehlende Seitenlänge zum Bilden eines Parallelogramms bestimmen",null],[1,"Auf einem 5×5-Karopapier bildet das Verbinden der vier Eckpunkte (2, 4), (4, 2), (2, 0) und (0, 2) der Reihe nach ein Quadrat. Werden stattdessen der linke und rechte Eckpunkt nach innen auf (3, 2) und (1, 2) verschoben, hat die entstehende Figur vier gleich lange Seiten und keine rechten Winkel. Es ist eine ______.","Raute",[],"Die Diagonalen halbieren sich im rechten Winkel, sind aber unterschiedlich lang (4 Einheiten senkrecht, 2 Einheiten waagerecht). Alle vier schrägen Seiten sind gleich lang und es gibt keine rechten Winkel, daher muss es eine Raute sein. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Zeichnen einer Raute auf Geobrett/Karopapier (4 gleiche Seiten, keine rechten Winkel)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"Ho Hin hat zwei Holzstäbe mit den Längen 5 cm und 8 cm. Welchen der folgenden Stäbe muss er hinzufügen, damit er ein Dreieck legen kann?","8 cm",["3 cm","13 cm","15 cm"],"Die dritte Seite muss größer sein als die Differenz der beiden Seiten (8 - 5 = 3 cm) und kleiner als ihre Summe (8 + 5 = 13 cm), also zwischen 4 cm und 12 cm liegen; daher ist 8 cm richtig. | Bewertungshinweis: Punkt für 8 cm vergeben; 3 cm (3+5=8) und 13 cm (5+8=13) liegen genau auf der Grenze und können kein Dreieck bilden.","mc","Dreiecksungleichung: gültiger Längenbereich der dritten Seite",null]],"MATH-P4-16-DISSECT":[[2,"Wenn man zwei identische „gleichschenklige rechtwinklige Dreiecke“ entlang gleich langer Kanten aneinanderlegt, welche der folgenden Formen kann dann „NICHT“ gebildet werden?","Trapez",["Quadrat","Parallelogramm","Größeres gleichschenkliges rechtwinkliges Dreieck"],"Das Aneinanderlegen entlang der Hypotenusen ergibt ein Quadrat; das Aneinanderlegen entlang der Katheten ergibt ein größeres gleichschenkliges rechtwinkliges Dreieck oder ein Parallelogramm; keine Anordnung kann ein Trapez mit nur einem Paar paralleler Seiten bilden. | Bewertungshinweis: Punkt für Trapez vergeben.","mc","Aneinanderlegen zweier identischer gleichschenkliger rechtwinkliger Dreiecke (kein Trapez möglich)",null],[1,"Wenn zwei identische Rauten (die keine Quadrate sind) entlang einer Seite aneinandergelegt werden, bilden sie auf jeden Fall ein(e) ______.","Parallelogramm",["Quadrat","Rechteck","Trapez"],"Eine Raute hat parallele gegenüberliegende Seiten und vier gleich lange Seiten; legt man zwei identische Rauten nebeneinander, bleiben die oberen/unteren Kanten parallel und die linken/rechten Kanten parallel, sodass ein Parallelogramm entsteht. | Bewertungshinweis: Punkt für Parallelogramm vergeben.","mc","Aneinanderlegen zweier identischer Rauten",null],[1,"(a) 4 identische gleichseitige Dreiecke lassen sich zu einer ______ zusammensetzen; (b) 2 Dreiecke und 3 Rechtecke lassen sich zu einem ______ zusammensetzen.","(a) dreiseitigen Pyramide; (b) dreiseitigen Prisma",[],"(a) 1 dreieckige Grundfläche + 3 dreieckige Seitenflächen = dreiseitige Pyramide; (b) 2 dreieckige Grundflächen + 3 rechteckige Seitenflächen = dreiseitiges Prisma. | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Erkennen von 3-D-Körpern anhand ihrer 2-D-Flächen",null],[3,"Die Figur rechts besteht aus 4 identischen kleinen gleichseitigen Dreiecken, die zusammen ein großes gleichseitiges Dreieck bilden (1 oben, 3 in der unteren Reihe: aufrecht-links, umgedreht-Mitte, aufrecht-rechts). Wie viele „Rauten“ lassen sich in dieser Figur insgesamt zählen?","3",[],"Das umgedrehte gleichseitige Dreieck in der Mitte kann jeweils mit dem „oberen Dreieck“, dem „unteren linken Dreieck“ und dem „unteren rechten Dreieck“ ein Paar bilden, sodass 3 Rauten in verschiedenen Ausrichtungen entstehen! | Bewertungshinweis: Das Übersehen der schrägen Rauten (Antwort 1 oder 2) ergibt 0 Punkte.","fill","Alle Rauten in einer zusammengesetzten Dreiecksfigur lückenlos zählen",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"Welche der folgenden 2-D-Formen ist „KEINE“ achsensymmetrische Figur (d. h. hat 0 Symmetrieachsen)?","Allgemeines Parallelogramm (weder Rechteck noch Raute)",["Rechteck","Raute","Gleichschenkliges Trapez"],"Ein Rechteck hat 2 Symmetrieachsen, eine Raute hat 2 und ein gleichschenkliges Trapez hat 1. Ein allgemeines Parallelogramm lässt sich entlang keiner geraden Linie so falten, dass die beiden Hälften genau aufeinanderliegen, es hat also 0 Symmetrieachsen! | Bewertungshinweis: Punkt für Allgemeines Parallelogramm vergeben; die wichtigste Symmetrie-Falle in Grundschulprüfungen!","mc","Allgemeines Parallelogramm hat 0 Symmetrieachsen",null],[1,"Schreibe die Anzahl der Symmetrieachsen für jede 2-D-Form auf: (a) Ein Quadrat hat ______; (b) Ein gleichseitiges Dreieck hat ______; (c) Ein Rechteck (kein Quadrat) hat ______.","(a) 4; (b) 3; (c) 2",[],"Ein Quadrat hat 4 (2 Mittellinien und 2 Diagonalen); ein gleichseitiges Dreieck hat 3; ein Rechteck hat nur 2 (beim Falten entlang einer Diagonalen decken sich die Hälften nicht!). | Bewertungshinweis: 1 Punkt für jede Lücke; bei (c) wird oft fälschlich 4 geantwortet.","fill","Anzahl der Symmetrieachsen gängiger Vielecke",null],[1,"Welche der folgenden Buchstaben sind achsensymmetrische Figuren? (Alle müssen richtig sein für Punkte) `A  F  H  M  N  S  T`","A, H, M, T",[],"A, M und T haben jeweils 1 senkrechte Symmetrieachse; H hat 2 Symmetrieachsen; F, N und S haben keine Symmetrieachsen (Hinweis: N und S haben nur Drehsymmetrie, keine Achsensymmetrie). | Bewertungshinweis: Alle müssen richtig sein für Punkte; Lernende verwechseln oft Drehsymmetrie (N, S) mit Achsensymmetrie.","fill","Erkennen achsensymmetrischer Buchstaben; Alles-oder-Nichts",null]],"MATH-P4-14-COMPASS8":[[1,"Wenn Sze Ki gerade nach „Südosten (SO)“ blickt, welche Himmelsrichtung liegt dann hinter ihr?","Nordwesten (NW)",["Südwesten (SW)","Nordosten (NO)","Westen (W)"],"Osten liegt gegenüber von Westen und Süden liegt gegenüber von Norden, also ist die entgegengesetzte Richtung von Südosten (SO) Nordwesten (NW). | Bewertungshinweis: Punkt für Nordwesten (NW) vergeben.","mc","Entgegengesetzte Himmelsrichtungen bei der 8-Punkt-Windrose",null],[1,"Tsz Lok blickt nach Nordosten (NO). (a) Nach einer Rechtsdrehung um einen rechten Winkel blickt er nach ______; (b) Wenn er sich stattdessen um zwei rechte Winkel nach links dreht, blickt er nach ______.","(a) Südosten (SO); (b) Südwesten (SW)",[],"8 Himmelsrichtungen im Uhrzeigersinn: N → NO → O → SO → S → SW → W → NW. Jeder rechte Winkel (90°) entspricht 2 Schritten: Eine Rechtsdrehung um 90° von NO führt nach SO; eine Drehung um 180° führt in die entgegengesetzte Richtung SW. | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Drehen um rechte Winkel (90°/180° im/gegen den Uhrzeigersinn) auf der 8-Punkt-Windrose",null],[1,"Beziehe dich auf den Tierpark-Plan (Norden ist oben; 3×3-Raster: obere Reihe „Schule, Haifischhalle, Theater“ | mittlere Reihe „Pandahalle, Busbahnhof, Toilette“ | untere Reihe „Kiosk, Pinguinhalle, Postamt“):\n(a) Das Postamt liegt ______ vom Busbahnhof;\n(b) Die Schule liegt ______ vom Busbahnhof;\n(c) Der/Die ______ liegt südwestlich (SW) vom Busbahnhof.","(a) Südosten (SO); (b) Nordwesten (NW); (c) Kiosk",[],"Mit dem Busbahnhof als Bezugspunkt in der Mitte: Postamt (unten rechts) liegt im SO; Schule (oben links) liegt im NW; Kiosk (unten links) liegt im SW. | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Relative Lagebestimmung auf einer 8-Richtungs-Rasterkarte",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Schule","Haifischhalle","Theater"],["Pandahalle","Busbahnhof","Toilette"],["Kiosk","Pinguinhalle","Postamt"]]}],[2,"Auf der 3×3-Pausenhofkarte (Norden ist oben: obere Reihe „Kiosk, Blumenbeet, Gewächshaus“ | mittlere Reihe „Punkt A, Punkt B, Punkt C“ | untere Reihe „Eingang, Punkt D, Halle“) steht Summer „südöstlich (SO) vom Kiosk“ und zugleich „südwestlich (SW) vom Gewächshaus“. An welchem Punkt steht Summer? ______","Punkt B",[],"Die SO-Diagonale vom Kiosk (oben links) verläuft über „Punkt B, Halle“; die SW-Diagonale vom Gewächshaus (oben rechts) verläuft über „Punkt B, Eingang“; ihr Schnittpunkt ist „Punkt B“. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben.","fill","Schnittpunkt aus zwei Himmelsrichtungs-Hinweisen bestimmen",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Kiosk","Blumenbeet","Gewächshaus"],["Punkt A","Punkt B","Punkt C"],["Eingang","Punkt D","Halle"]]}],[2,"Betrachte den Lageplan des Einkaufszentrums (Achtung: Der Nordpfeil N zeigt „45° nach oben links“! 3×3-Raster: obere Reihe „Juwelier, Restaurant, Boutique“ | mittlere Reihe „Infoschalter, Atrium, Bekleidung“ | untere Reihe „Buchhandlung, Toilette, Café“):\n(a) Der Juwelier liegt im ______ des Atriums;\n(b) Das Restaurant liegt im ______ des Atriums;\n(c) Die Bekleidung liegt im ______ des Atriums.","(a) Norden (N); (b) Nordosten (NO); (c) Südosten (SO)",[],"Da N nach oben links zeigt: oben links = N, oben = NO, oben rechts = O, rechts = SO, unten rechts = S, unten = SW, unten links = W, links = NW. Daher liegt Juwelier (oben links) im N, Restaurant (oben) im NO und Bekleidung (rechts) im SO. | Bewertungshinweis: 1 Punkt für jede Lücke; klassische Falle mit schrägem Nordpfeil!","fill","Neuorientierung der 8 Himmelsrichtungen bei einem schrägen Nordpfeil (45° nach oben links)",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["Juwelier","Restaurant","Boutique"],["Infoschalter","Atrium","Bekleidung"],["Buchhandlung","Toilette","Café"]]}],[2,"Auf einer 3×3-Stadtteilkarte (Norden ist oben: obere Reihe „Postamt, Park, Schule“ | mittlere Reihe „Buchhandlung, Platz, Markt“ | untere Reihe „Klinik, Bahnhof, Bank“):\n(a) Die Buchhandlung liegt südwestlich (SW) von ______;\n(b) Die Klinik liegt südlich (S) von ______.","(a) Park; (b) Buchhandlung (oder Postamt)",[],"(a) „Buchhandlung liegt SW von X“ bedeutet, dass X NO von der Buchhandlung liegt — NO von der Buchhandlung (Mitte links) liegt der Park (oben Mitte)!\n(b) Die Klinik (unten links) liegt südlich der Buchhandlung (Mitte links) und des Postamts (oben links). | Bewertungshinweis: 1 Punkt für jede Lücke; häufiger Fehler bei (a) ist das Schauen nach SW von der Buchhandlung aus (umgekehrte Richtung)!","fill","Umgekehrte Richtungsformulierung: „A liegt SW von ___“",null],[1,"Bus 45A fährt am Busbahnhof (0, 2) los, fährt zuerst nach Nordosten (NO) zum Park (1, 1), dann nach Osten (O) zum Einkaufszentrum (2, 1) und schließlich nach Norden (N) zum Schwimmbad (2, 0). Auf seiner „Rückfahrt“ auf derselben Strecke vom Schwimmbad zurück zum Busbahnhof fährt er zuerst nach ______, dann nach ______ und schließlich nach ______.","Süden (S), Westen (W), Südwesten (SW)",[],"Jeder Abschnitt der Rückfahrt hat genau die entgegengesetzte Richtung: N → S, O → W, NO → SW. | Bewertungshinweis: Alle drei Richtungen müssen richtig sein für Punkte.","fill","Rückfahrtrichtungen einer mehrteiligen Buslinie",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"Busbahnhof","pos":[0,2]},{"name":"Park","pos":[1,1]},{"name":"Einkaufszentrum","pos":[2,1]},{"name":"Schwimmbad","pos":[2,0]}]}],[3,"Auf einer Karte gibt es keinen Nordpfeil, aber Punkt A liegt genau über Punkt B, und wir wissen, dass „Punkt A südöstlich (SO) von Punkt B“ liegt. Wenn Punkt C genau rechts von Punkt B liegt, dann liegt Punkt C ______ von Punkt B.","Südwesten (SW)",[],"Wenn genau nach oben SO ist, entspricht eine Drehung um 90° im Uhrzeigersinn (genau nach rechts) einer Drehung um 90° im Uhrzeigersinn von SO aus: SO → S → SW! Also liegt Punkt C südwestlich (SW) von Punkt B. | Bewertungshinweis: Punkt für das richtige Ergebnis vergeben; anspruchsvolles räumliches Drehungsverständnis.","fill","Richtung eines dritten Punktes ohne Nordpfeil ableiten",null]],"MATH-P4-18-BAR2":[[1,"Betrachte das waagerechte Balkendiagramm „Heute am Kiosk verkaufte Snacks“ (jeder Teilstrich steht für 10 Portionen): Sandwich 30, Würstchen 20, Hähnchenflügel 60, Siu Mai 70, Fischbällchen 100.\n(a) Die Anzahl verkaufter Hähnchenflügel ist ______-mal so groß wie die der Sandwiches;\n(b) Siu Mai macht ______ aller verkauften Snacks aus (vollständig gekürzt angeben).","(a) 2; (b) 1/4",[],"(a) 60 ÷ 30 = 2-mal; (b) Gesamt = 30 + 20 + 60 + 70 + 100 = 280 Portionen; Siu Mai = 70/280 = 1/4. | Bewertungshinweis: Fehlendes Kürzen bei (b) (70/280) führt zu Punktabzug.","fill","Waagerechtes Balkendiagramm ablesen + Bruch kürzen",{"kind":"bar_chart","orientation":"horizontal","title":"Heute am Kiosk verkaufte Snacks","unitPerGrid":10,"items":[{"label":"Sandwich","value":30},{"label":"Würstchen","value":20},{"label":"Hähnchenflügel","value":60},{"label":"Siu Mai","value":70},{"label":"Fischbällchen","value":100}]}],[1,"Beziehe dich auf das Säulendiagramm „Lieblingsfächer der Schülerinnen und Schüler“ (1 Teilstrich steht für 50 Lernende): Chinesisch 100, Englisch 50, Mathematik 150, Sachkunde 150, Informatik 250.\n(a) Wie viele Lernende haben insgesamt abgestimmt? ______;\n(b) Die Anzahl der Lernenden, die Informatik mögen, ist ______-mal so groß wie die bei Englisch.","(a) 700; (b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 Lernende; (b) 250 ÷ 50 = 5-mal. | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Säulendiagramm mit großem Maßstab (1 Teilstrich = 50)",{"kind":"bar_chart","orientation":"vertical","title":"Lieblingsfächer der Schülerinnen und Schüler","unitPerGrid":50,"items":[{"label":"Chinesisch","value":100},{"label":"Englisch","value":50},{"label":"Mathematik","value":150},{"label":"Sachkunde","value":150},{"label":"Informatik","value":250}]}],[2,"Eine Schule erfasst die Teilnehmerzahlen für Arbeitsgemeinschaften: Lateintanz 118, Blasorchester 104, Tischtennis 135, Fußball 109. Wenn alle Zahlen vor dem Zeichnen eines Säulendiagramms, bei dem 1 Teilstrich für 10 Lernende steht, „auf den nächsten Zehner gerundet“ werden:\n(a) Tischtennis muss mit ______ Teilstrichen gezeichnet werden; (b) Blasorchester muss mit ______ Teilstrichen gezeichnet werden.","(a) 14; (b) 10",[],"135 wird auf 140 gerundet (140 ÷ 10 = 14 Teilstriche); 104 wird auf 100 gerundet (100 ÷ 10 = 10 Teilstriche). | Bewertungshinweis: 1 Punkt für jede Lücke; 135 hat die Einerziffer 5 und muss auf 140 aufgerundet werden!","fill","Daten vor dem Zeichnen eines Säulendiagramms auf den nächsten Zehner runden",null],[2,"Ein Bekleidungsgeschäft rundet die Verkaufszahlen verschiedener Oberteile „auf den nächsten Zehner“, um ein Säulendiagramm zu erstellen, das etwa 60 verkaufte Damenoberteile zeigt. Welche der folgenden Zahlen könnte der „tatsächliche“ Verkauf von Damenoberteilen sein?","64 Stück",["54 Stück","65 Stück","49 Stück"],"Zahlen, die auf den nächsten Zehner gerundet 60 ergeben, liegen zwischen 55 und 64: 54 → 50, 65 → 70, 49 → 50; nur 64 Stück ergibt gerundet 60. | Bewertungshinweis: Punkt für 64 Stück vergeben.","mc","Mögliche tatsächliche Werte aus einem gerundeten Wert im Säulendiagramm (60) ableiten",null],[1,"In der letzten Stunde von einem Getränkeautomaten verkaufte Getränke: Apfelsaft 5 Packungen, Orangensaft 6 Packungen, Chrysanthementee (Chrys.-Tee) 3 Packungen, Traubensaft 4 Packungen, Grüner Tee 2 Packungen.\n(a) Wie viele Packungen „Saft“ wurden in der letzten Stunde verkauft? ______;\n(b) Saft machte ______ aller verkauften Getränke aus (vollständig gekürzt angeben).","(a) 15; (b) 3/4",[],"(a) Zu den Säften zählen Apfelsaft, Orangensaft und Traubensaft: 5 + 6 + 4 = 15 Packungen (Tees ausschließen); (b) Gesamte Getränke = 20 Packungen, also 15/20 = 3/4. | Bewertungshinweis: Chrysanthementee oder Grünen Tee als Saft mitzuzählen ist falsch; fehlendes Kürzen bei (b) führt zu Punktabzug.","fill","Kategorien vor dem Summieren filtern (nur Säfte zählen, Tees ausschließen)",{"kind":"bar_chart","orientation":"vertical","title":"Vom Getränkeautomaten verkaufte Getränke (letzte Stunde)","unitPerGrid":1,"items":[{"label":"Apfelsaft","value":5},{"label":"Orangensaft","value":6},{"label":"Chrys.-Tee","value":3},{"label":"Traubensaft","value":4},{"label":"Grüner Tee","value":2}]}],[1,"Betrachte das Säulendiagramm „Monatliche Ersparnisse von vier Schülerinnen und Schülern“ (1 Teilstrich steht für $20): Alex $120, Chloe $160, Ryan $90 (4.5 Teilstriche), Sonia $140.\n(a) Alex und Chloe sparten zusammen $______;\n(b) Ryan sparte $______ weniger als Sonia.","(a) 280; (b) 50",[],"(a) 120 + 160 = $280; (b) 140 - 90 = $50. | Bewertungshinweis: 1 Punkt für jede Lücke.","fill","Säulendiagramm mit 1 Teilstrich = $20 und Ablesen eines halben Teilstrichs ($90)",{"kind":"bar_chart","orientation":"vertical","title":"Monatliche Ersparnisse von vier Schülerinnen und Schülern","unitPerGrid":20,"items":[{"label":"Alex","value":120},{"label":"Chloe","value":160},{"label":"Ryan","value":90},{"label":"Sonia","value":140}]}],[3,"Fortsetzung der Daten aus dem Säulendiagramm des Bekleidungsgeschäfts: Die tatsächlichen Verkäufe betrugen 68 Herrenoberteile und 54 Damenoberteile. Jeder Karton fasst höchstens 8 Kleidungsstücke. Um alle Herrenoberteile für die Lieferung zu verpacken, werden mindestens ______ Kartons benötigt.","9",[],"Nur Herrenoberteile verpacken (54 Damenoberteile ist eine Zusatzinformation): 68 ÷ 8 = 8 (Kartons) … 4 (Kleidungsstücke). Für die verbleibenden 4 Kleidungsstücke wird 1 weiterer Karton benötigt, also werden mindestens 8 + 1 = 9 Kartons gebraucht. | Bewertungshinweis: Das Hinzuzählen der Damenoberteile oder das Vergessen des Aufrundens (Antwort 8) ergibt 0 Punkte.","fill","Säulendiagramm-Daten mit Zusatzinformation + Aufrunden bei Rest",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "de") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
