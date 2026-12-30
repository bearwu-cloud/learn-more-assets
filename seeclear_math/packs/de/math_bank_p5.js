(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['de']=r.LM_MATH_BANKS_BY_LANG['de']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Grundseite ' + base + ' ' + u + '</text>' +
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
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Grundseite ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Grundseite ' + base + ' ' + u + '</text>' +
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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Obere Grundseite ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Untere Grundseite ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Länge ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">Breite ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">Höhe ' + Hh + ' ' + u + '</text>' +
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
        [0, 'Norden'], [45, 'Nordost'], [90, 'Osten'], [135, 'Südost'],
        [180, 'Süden'], [225, 'Südwest'], [270, 'Westen'], [315, 'Nordwest']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Anzahl Kinder') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', 'drei Millionen vierhundertfünftausendzweihundert', 'drei Millionen vierhundertfünfzigtausendzweihundert', 'vierunddreißig Millionen fünfzigtausendzweihundert', 'drei Millionen vierhundert-null-fünftausendzweihundert'],
        ['6 080 500', 'sechs Millionen achtzigtausendfünfhundert', 'sechs Millionen achthunderttausendfünfhundert', 'sechzig Millionen achthunderttausendfünfhundert', 'sechs Millionen fünfundachtzigtausend'],
        ['8 500 040', 'acht Millionen fünfhunderttausendvierzig', 'acht Millionen fünfzigtausendvierzig', 'acht Millionen fünfhunderttausendvierhundert', 'fünfundachtzig Millionen vierzig']
      ]);
      return H.mkQ(1, 'Schreibe die mehrstellige Zahl „ ' + pack[0] + ' “ in Zahlwörtern:',
        pack[1], [pack[2], pack[3], pack[4]], 'Man gliedert die große Zahl in Dreiergruppen (Millionen, Tausender, Einer) und liest sie stellenweise vor.', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['zwanzig Millionen fünfhunderttausenddreihundert', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['dreiundvierzig Millionen siebzig', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['siebzig Millionen vierundachtzigtausend', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, 'Schreibe „ ' + pack[0] + ' “ in Ziffern:',
        pack[1], [pack[2], pack[3], pack[4]], 'Zuerst die Millionenstelle schreiben, dann Tausender- und Einergruppe mit je 3 Stellen auffüllen (fehlende Stellen mit 0 ergänzen), das ergibt ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, 'Welche der vier Zahlen „ ' + num + ' “ steht die Ziffer „ ' + d + ' “ an welcher Stelle?',
        'Millionenstelle', ['Hunderttausenderstelle', 'Zehnmillionenstelle', 'Zehntausenderstelle'],
        'Von rechts gezählt ist die 7. Stelle die Millionenstelle, also steht ' + d + ' steht für ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, 'Welche der vier Zahlen „ ' + num + ' “: Welchen Wert hat die Ziffer „ ' + d + ' “ für welchen Wert?',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' an der Millionenstelle und steht für ' + d + ' 000 000(' + d + ' Millionen).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, 'Zerlege ' + num.toLocaleString('en-US') + ' Auf die [Zehntausenderstelle] runden:',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        'Um auf die Zehntausenderstelle zu runden, schaut man auf die Tausenderziffer „ ' + th + ' “ (≥ 5 aufrunden): Die Zehntausenderziffer wird um 1 erhöht und der Rest mit 0 aufgefüllt, das ergibt ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, 'Zerlege ' + num.toLocaleString('en-US') + ' Auf die [Hunderttausenderstelle] runden:',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        'Man schaut auf die Zehntausenderziffer „ ' + tm + ' “ (< 5 abrunden): Die Hunderttausenderstelle bleibt gleich, die letzten fünf Stellen werden mit 0 aufgefüllt, das ergibt ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'In einem Jahr betrug die Gesamtzahl der Besucher in Hongkong ' + num.toLocaleString('en-US') + ' Besucher. Wie hoch ist diese Zahl auf die [Millionenstelle] gerundet ungefähr?',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        'Die Hunderttausenderziffer ist ' + hm + ' ≥ 5, also wird auf die Millionenstelle aufgerundet (+1): ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, 'Zerlege ' + (w * 10000).toLocaleString('en-US') + ' in Einheiten von „Zehntausend“ (10 000) umschreiben:',
        w + ' Zehntausender', [(w * 10) + ' Zehntausender', H.fmt(w / 10, 1) + ' Zehntausender', (w * 100) + ' Zehntausender'],
        'Die letzten 4 Nullen streichen, um die Zahl in „Zehntausendern“ anzugeben: ' + w + ' Zehntausender.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, 'Wie viele Zehntausender sind 100 Millionen? Wenn man „ ' + yi + ' × 100 Millionen“ in Ziffern schreibt, wie viele Nullen stehen hinter der ' + yi + ' ?',
        '10 000 Zehntausender, 8 Nullen dahinter', ['1 000 Zehntausender, 7 Nullen dahinter', '100 Zehntausender, 6 Nullen dahinter', '100 000 Zehntausender, 9 Nullen dahinter'],
        '100 Millionen = 100 000 000 = 10 000 Zehntausender, insgesamt 8 Nullen dahinter.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, 'Ordne die folgenden vier großen Zahlen der Größe nach vom kleinsten zum größten Wert (nur komplett richtig gibt Punkte): 989 999, 1 002 000, 1 020 000, 998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'Vergleiche zuerst die Stellenanzahl (6-stellig < 7-stellig), bei gleicher Stellenanzahl von der höchsten Stelle her Ziffer für Ziffer.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, 'Eine Bibliothek teilt eine Bücherwand in ' + boxes + ' etwa gleich große Fächer ein. In einem Fach stehen ungefähr ' + perBox + ' Bücher. Schätze, wie viele Bücher ungefähr an der ganzen Bücherwand stehen?',
        'ca. ' + est + ' Bücher', ['ca. ' + (perBox + boxes) + ' Bücher', 'ca. ' + (est * 10) + ' Bücher', 'ca. ' + Math.round(est / 2) + ' Bücher'],
        'Schätzen durch Stichproben (Teilbereichsmethode): ' + perBox + ' × ' + boxes + ' = ' + est + ' Bücher.', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, 'Lege mit den Ziffernkarten „0, 2, 5, 7, 8, 9“ die [größte] sechsstellige Zahl (jede Karte nur einmal):',
        '987 520', ['987 502', '987 250', '897 520'],
        'Ordne die Ziffern von groß nach klein von links nach rechts: 987 520.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, 'Lege mit den Ziffernkarten „0, 0, 3, 5, 7, 9“ die [kleinste] sechsstellige Zahl (jede Karte nur einmal):',
        '300 579', ['003 579', '305 079', '357 900'],
        'An der höchsten Stelle darf keine 0 stehen! Zuerst die kleinste Ziffer ungleich null (3) setzen, dann alle Nullen direkt danach einfügen: 300 579.',
        { mode: 'mc', trap: 'Bei der kleinsten mehrstelligen Zahl darf die erste Ziffer keine 0 sein' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, 'Zerlege ' + num.toLocaleString('en-US') + ' auf die [Zehntausenderstelle] runden:',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        'Falle mit Kettenübertrag! Die Tausenderziffer ist 6 (aufrunden), dadurch wird die Zehntausenderstelle 9→10, überträgt zur Hunderttausenderstelle 9→10 und weiter bis zur Millionenstelle: ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: 'Kettenübertrag bei 9 beim Runden' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'Eine ganze Zahl ergibt auf die [Zehntausenderstelle] gerundet ' + (k * 10000).toLocaleString('en-US') + '. Was ist die [größtmögliche] ursprüngliche Zahl?',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        'Damit beim Abrunden ' + k + ' Zehntausender entsteht, darf die Tausenderziffer höchstens 4 sein und alle übrigen Stellen werden 9; die größte Zahl ist also ' + maxOrig.toLocaleString('en-US') + ' (die kleinste ist ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: 'Größte/kleinste Ausgangszahl aus gerundetem Wert bestimmen' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, 'Bei welcher der folgenden großen Zahlen wird beim Vorlesen [keine einzige „Null“] ausgesprochen?',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        'Abschnittsweise lesen: 5400 Zehntausender 3000 (auf Chinesisch: 五千四百萬三千 – alle Nullen stehen am Ende der Zehntausender- bzw. Einergruppe, keine Null wird mitgelesen!).',
        { mode: 'mc', trap: 'Regel: Endnullen in Zehntausender-/Einergruppe stumm' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, 'Wofür steht die „12“ in der Zahl „12,340,000“?',
        'Zwölf Millionen (1 200 Zehntausender)', ['Zwölf Zehntausender (120 000)', 'Einhundertzwanzig Millionen', 'Eintausendzweihundert'],
        'Im Englischen trennen Kommas alle 3 Stellen; 12,340,000 hat 8 Stellen (12 Millionen 340 Tausend, also 1 234 Zehntausender), daher steht die 12 für 12 Millionen (nicht mit 12 Zehntausendern verwechseln!).',
        { mode: 'mc', trap: 'Falle: 3er-Gruppierung vs. 4er-Gruppierung' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, 'Wie viel Mal so groß ist der Stellenwert der linken „4“ in der Zahl „4 840 000“ im Vergleich zur rechten „4“?',
        '100-mal so groß', ['10-mal', '1000-mal so groß', '2-mal'],
        'Die linke 4 steht an der Millionenstelle (4 000 000), die rechte 4 an der Zehntausenderstelle (40 000) – der Unterschied beträgt 2 Stellen, also das 100-Fache!',
        { mode: 'fill', trap: 'Stellenwertverhältnis gleicher Ziffern' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'Eine ganze Zahl ergibt auf die [Zehntausenderstelle] gerundet ungefähr ' + base.toLocaleString('en-US') + '. Wie groß ist der Unterschied zwischen ihrem größtmöglichen und kleinstmöglichen Wert?',
        '9 999', ['10 000', '5 000', '9 000'],
        'Das Maximum ist ' + (base + 4999).toLocaleString('en-US') + ', das Minimum ist ' + (base - 5000).toLocaleString('en-US') + ', der Unterschied beträgt 4999 + 5000 = 9 999!',
        { mode: 'word', trap: 'Differenz zwischen größter und kleinster Ausgangszahl = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, 'Bilde mit „0, 2, 4, 6, 7, 9“ eine sechsstellige [ungerade Zahl], die am nächsten bei 700 000 liegt (jede Karte einmal):',
        '702 469', ['697 420', '702 496', '697 240'],
        'Vergleich nahe 700 000: 702 469 (Abstand 2 469) vs. 697 420 (gerade, ungültig! Größte ungerade Zahl mit 6 am Anfang ist 694 207, Abstand 5 793); die nächste ungerade Zahl ist also 702 469!',
        { mode: 'mc', trap: 'Nächster Wert und gerade/ungerade Bedingung beachten' });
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
      return H.mkQ(1, 'Rechne: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ? (vollständig kürzen)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        'Auf den gemeinsamen Nenner bringen: ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Rechne: ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ? (vollständig kürzen)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        'Mit dem kgV = ' + den + ' gleichnamig machen: ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Rechne: ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ? (vollständig kürzen)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        'Auf gemeinsamen Nenner bringen, subtrahieren und vollständig kürzen: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' 5/6';
      return H.mkQ(1, 'Rechne: ' + w1 + ' 1/2 + ' + w2 + ' 1/3 = ?',
        ans, [(w1 + w2) + ' 2/5', (w1 + w2 + 1) + ' 1/6', (w1 + w2) + ' 1/6'],
        'Ganze plus Ganze ergibt ' + (w1 + w2) + ', die Brüche gleichnamig machen: 3/6 + 2/6 = 5/6, zusammen ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' 5/12';
      return H.mkQ(1, 'Rechne: ' + w1 + ' 3/4 + ' + w2 + ' 2/3 = ? (vollständig kürzen)',
        ans, [(w1 + w2) + ' 5/12', (w1 + w2) + ' 5/7', (w1 + w2 + 1) + ' 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 5/12, zusammen mit den Ganzen (' + w1 + '+' + w2 + ') ergibt das ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' 7/12';
      return H.mkQ(1, 'Rechne: ' + w1 + ' 5/6 − ' + w2 + ' 1/4 = ?',
        ans, [(w1 - w2) + ' 4/2', (w1 - w2) + ' 1/3', (w1 - w2 - 1) + ' 7/12'],
        'Gemeinsamer Nenner 12: 10/12 − 3/12 = 7/12, Ganze: ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1 1/12', '3/9', '11/12', '1 1/6']
      ]);
      return H.mkQ(1, 'Rechne: ' + pack[0] + ' = ? (vollständig kürzen)', pack[1], [pack[2], pack[3], pack[4]],
        'Zuerst das kgV der drei Nenner bestimmen, alle auf einmal gleichnamig machen, addieren und vollständig kürzen: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' und ' + H.frac(d - n, d);
      return H.mkQ(1, 'Rechne: ' + w + ' − ' + H.frac(n, d) + ' = ? (vollständig kürzen)',
        ans, [w + ' und ' + H.frac(d - n, d), (w - 1) + ' und ' + H.frac(n, d), (w - 1) + ''],
        'Zerlege ' + w + ' : 1 entlehnen → ' + (w - 1) + ' und ' + d + '/' + d + ', dann subtrahieren ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, 'Welcher [kleinste gemeinsame Nenner] ist beim Berechnen von „1/' + pair[0] + ' + 1/' + pair[1] + ' “ am praktischsten?',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' und ' + pair[1] + ' — das kleinste gemeinsame Vielfache (kgV) ist ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' 11/12 m';
      return H.mkQ(1, nm + ' Ein rotes Band ist ' + w1 + ' 1/4 m lang und ein blaues Band ' + w2 + ' 2/3 m lang. Wie viele Meter lang sind beide Bänder zusammen?',
        ans, [(w1 + w2) + ' 3/7 m', (w1 + w2 + 1) + ' 1/12 m', (w1 + w2) + ' 5/12 m'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12; zusammen ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' 7/20 L';
      return H.mkQ(1, 'Im Kühlschrank waren zunächst ' + w + ' 3/4 L Milch. ' + H.pick(H.NAMES) + ' Nachdem zum Frühstück 2/5 L getrunken wurden, wie viel Liter Milch sind noch übrig?',
        ans, [w + ' 1/1 L', (w - 1) + ' 7/20 L', w + ' 11/20 L'],
        'Gemeinsamer Nenner 20: 15/20 − 8/20 = 7/20, übrig bleiben ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, 'Um wie viel ist „5/6“ größer als „3/4“? (Antwort vollständig kürzen)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' 7/12';
      var wrong = (w1 - w2) + ' 5/12';
      return H.mkQ(2, 'Rechne: ' + w1 + ' 1/4 − ' + w2 + ' 2/3 = ? (vollständig kürzen)',
        ans, [wrong, (w1 - w2) + ' 7/12', (w1 - w2 - 1) + ' 5/12'],
        'Falle bei der Subtraktion mit Entlehnen! Von 3/12 kann man nicht 8/12 abziehen; man muss 1 Ganzes entlehnen und in 15/12 umwandeln (15/12 − 8/12 = 7/12), nicht umgekehrt rechnen und fälschlich erhalten: ' + wrong + '!',
        { mode: 'mc', trap: 'Ungleichnamige gemischte Zahlen mit Entlehnen von 1' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, 'Berechne: 4 − (1 1/2 + 3/4) = ? (vollständig kürzen)',
        '1 3/4', ['3 1/4', '2 1/4', '1 1/4'],
        'Zuerst in der Klammer rechnen: 1 2/4 + 3/4 = 2 1/4; dann 4 − 2 1/4 = 1 3/4 (Klammer nicht vergessen und fälschlich 4 − 1 1/2 + 3/4 = 3 1/4 rechnen!).',
        { mode: 'fill', trap: 'Klammer-zuerst-Regel und Addition nach Minuszeichen' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ' s Schulranzen wiegt 2 3/5 kg und ist im Vergleich zu ' + p[1] + ' s Schulranzen um 3/4 kg [leichter]. ' + p[1] + ' s Schulranzen – wie viel kg wiegt er?',
        '3 7/20 kg', ['1 17/20 kg', '2 17/20 kg', '3 3/20 kg'],
        'Falle bei umgekehrtem Vergleich! ' + p[0] + ' ist leichter, also ist ' + p[1] + ' schwerer; man muss addieren: 2 12/20 + 15/20 = 3 7/20 kg (nicht bei „leichter“ sofort subtrahieren!).',
        { mode: 'word', trap: 'Umgekehrter Vergleich: A ist um X leichter als B, gesucht B' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Beim Rechnen von „2/5 + 1/3“ werden fälschlich Zähler plus Zähler und Nenner plus Nenner zu „3/8“ addiert. Ist das richtige Ergebnis größer oder kleiner als „3/8“? Um wie viel größer/kleiner?',
        'Größer, um 43/120', ['Gleich groß', 'Kleiner, um 1/15', 'Größer, um 11/15'],
        'Richtig: 2/5 + 1/3 = 6/15 + 5/15 = 11/15; 11/15 − 3/8 = 88/120 − 45/120 = 43/120! Nenner dürfen nicht direkt addiert werden.',
        { mode: 'mc', trap: 'Fehlvorstellung: Zähler und Nenner getrennt addieren' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' Für das Lernen von Chinesisch wurden 1 1/4 Stunden und für Mathematik 40 Minuten aufgewendet. Wie viele [Stunden] wurde insgesamt gelernt? (Als vollständig gekürzte gemischte Zahl angeben)',
        '1 11/12 Stunden', ['1 41/60 Stunden', '2 1/12 Stunden', '1 3/4 Stunden'],
        'Zuerst 40 Minuten in Stunden umrechnen: 40/60 = 2/3 Stunden; 1 1/4 + 2/3 = 1 3/12 + 8/12 = 1 11/12 Stunden.',
        { mode: 'word', trap: 'Gemischte Einheiten: Bruchstunden und Minuten' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, 'Berechne: 5/12 + 1/4 = ? (Bruch im Ergebnis vollständig kürzen)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12, aber ab der 4. Klasse Pflichtregel: Das Ergebnis muss vollständig zu 2/3 gekürzt werden (8/12 gibt Punktabzug oder 0 Punkte).',
        { mode: 'mc', trap: 'Bruchergebnisse müssen vollständig gekürzt werden' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, 'Ein 5 m langes Band wird zuerst um 1 5/6 m gekürzt. Beim zweiten Mal wird 1/4 m mehr abgeschnitten als beim ersten Mal. Wie viele Meter bleiben übrig? (Rechnung mit Klammern aufschreiben)',
        '1 1/12 m', ['2 11/12 m', '1 11/12 m', '3 1/12 m'],
        'Zweiter Schnitt: 1 5/6 + 1/4 = 2 1/12 m; Rest = 5 − (1 5/6 + 2 1/12) = 5 − 3 11/12 = 1 1/12 m.',
        { mode: 'word', trap: 'Mehrschrittiger Vergleich + Rechnung mit Klammern' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'Rechentrick: ' + w1 + ' 5/8 + ' + w2 + ' 4/9 + ' + w3 + ' 3/8 − 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' 1/8', String(ans + 1)],
        'Vertauschungsgesetz für gleiche Nenner nutzen: (' + w1 + ' 5/8 + ' + w3 + ' 3/8) + (' + w2 + ' 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Geschicktes Rechnen mit gleichen Nennern' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, 'Rechne: ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        'Zuerst ganze Zahl und Nenner kürzen: ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', dann mit dem Zähler multiplizieren, ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, 'Rechne: ' + pack[0] + ' = ? (Zuerst über Kreuz kürzen, Ergebnis vollständig kürzen)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Zähler und Nenner zuerst über Kreuz kürzen, dann multiplizieren. Vollständig gekürztes Ergebnis: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, 'Rechne: ' + w + ' und ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'Zuerst die gemischte Zahl in einen unechten Bruch umwandeln: ' + (w * d + n) + '/' + d + ', dann mit ' + k + ' kürzen, ergibt ' + ans + ' (Niemals nur die ganzen Zahlen multiplizieren!).', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 2/5 × 5/8', '1 1/2', '2 1/4', '3/4', '1 1/4'],
        ['1 3/7 × 7/15', '2/3', '1 1/5', '1/3', '1 2/3'],
        ['3 1/3 × 3/5', '2', '3 1/5', '1 2/3', '3']
      ]);
      return H.mkQ(1, 'Rechne: ' + pack[0] + ' = ? (vollständig kürzen)', pack[1], [pack[2], pack[3], pack[4]],
        'Zuerst die gemischte Zahl in einen unechten Bruch umwandeln, dann über Kreuz kürzen und rechnen, ergibt ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 1/2 × 1 1/3', '2', '1 1/6', '2 1/6', '1 2/3'],
        ['2 1/4 × 1 1/3', '3', '2 1/12', '2 1/3', '3 1/4'],
        ['1 3/5 × 1 1/4', '2', '1 3/20', '2 3/20', '1 4/5']
      ]);
      return H.mkQ(1, 'Rechne: ' + pack[0] + ' = ? (vollständig kürzen)', pack[1], [pack[2], pack[3], pack[4]],
        'Beide gemischten Zahlen in unechte Brüche umwandeln, dann über Kreuz kürzen und multiplizieren (nicht Ganzes × Ganzes und Bruch × Bruch!), ergibt ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, 'Rechne: ' + pack[0] + ' = ? (vollständig kürzen)', pack[1], [pack[2], pack[3], pack[4]],
        'Bei drei Brüchen lassen sich gleiche Faktoren auf einmal über Kreuz kürzen, ergibt ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, 'In der Leseecke gibt es insgesamt ' + tot + ' Geschichtenbücher, davon sind ' + H.frac(num, den) + ' chinesische Bücher. Wie viele chinesische Bücher gibt es?',
        ans + ' Bücher', [(tot - ans) + ' Bücher', (ans + 4) + ' Bücher', Math.round(tot / den) + ' Bücher'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' Bücher.', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' Stunden sind wie viele Minuten?',
        f[2] + ' Minuten', [(f[2] + 10) + ' Minuten', (60 - f[2]) + ' Minuten', (f[0] * 10) + ' Minuten'],
        '1 Stunde = 60 Minuten: ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' Minuten.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 3/4 m²';
      return H.mkQ(1, 'Eine rechteckige Leinwand ist 2 1/2 m lang und 1 1/2 m breit. Wie groß ist ihr Flächeninhalt in m²?',
        ans, ['2 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 3/4 m² (Nicht fälschlich 2 × 1 und 1/2 × 1/2 = 2 1/4 rechnen!).', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, 'Entscheide ohne zu rechnen: Bei welcher Aufgabe ist das Produkt „kleiner als“ 3/5?',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 1/3', '3/5 × 5/5'],
        'Multipliziert man mit einem echten Bruch kleiner als 1 (4/7), wird das Produkt kleiner; multipliziert man mit einer Zahl größer als 1, wird es größer.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' Es gibt ' + tot + ' € Taschengeld. Wenn 3/8 davon für Schreibwaren ausgegeben werden, wie viel € bleiben übrig?',
        ans + ' Euro', [(tot - ans) + ' Euro', (ans - 5) + ' Euro', (tot / 8) + ' Euro'],
        'Der Rest beträgt 1 − 3/8 = 5/8; übrig bleiben ' + tot + ' × 5/8 = ' + ans + ' €.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, 'Ein Beutel Reis wiegt 3/4 kg. ' + H.pick(H.ADULTS) + ' kaufte ' + bags + ' Beutel wiegen zusammen wie viel kg?',
        H.mixedFrac(bags * 3, 4) + ' Kilogramm', [H.mixedFrac(bags, 4) + ' Kilogramm', (bags + 3) + ' Kilogramm', (ans + 1) + ' Kilogramm'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' Kilogramm.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' 3/4 kg';
      var wrong = H.mixedFrac(tot * 3, 4) + ' Kilogramm';
      return H.mkQ(2, 'Eine Schale Erdbeeren wiegt ' + tot + ' kg. Die Familie isst „1/4 kg“ (Achtung, Einheit!). Wie viel kg bleiben übrig?',
        ans, [wrong, '1/4 kg', (tot - 1) + ' 1/4 Kilogramm'],
        'Typische Wortfalle! „1/4 kg“ mit Einheit gibt ein konkretes Gewicht an, also subtrahieren: ' + tot + ' − 1/4 = ' + ans + ' (Ohne „kg“ würde man multiplizieren: ' + wrong + '!)。',
        { mode: 'mc', trap: 'Brüche: „mit Einheit (Subtraktion)“ vs. „ohne Einheit (Multiplikation)“' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + ' Bei der Aufgabe „2 1/2 × 2 1/2“ schreibt sie „2 × 2 + 1/2 × 1/2 = 4 1/4“. Um wie viel ist das richtige Ergebnis größer als ihre falsche Antwort?',
        '2', ['0 (sie hat richtig gerechnet)', '1 3/4', '1'],
        'Richtig: 5/2 × 5/2 = 25/4 = 6 1/4; das ist um 2 größer als 4 1/4 (gemischte Zahlen vor dem Multiplizieren immer in unechte Brüche umwandeln!).',
        { mode: 'mc', trap: 'Gemischte Zahlen nicht getrennt (Ganzes × Ganzes und Bruch × Bruch) multiplizieren' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' Ein Comicbuch hat ' + tot + ' Seiten. Am ersten Tag wird 1/3 des Buches gelesen, am zweiten Tag 1/4 „vom Rest“. Wie viele Seiten werden am zweiten Tag gelesen?',
        day2 + ' Seiten', [(tot / 4) + ' Seiten', (tot / 3) + ' Seiten', (tot / 2) + ' Seiten'],
        'Nach dem ersten Tag bleiben ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' Seiten übrig; am zweiten Tag werden ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' Seiten gelesen (nicht direkt ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: 'Bruchteil „vom Rest“' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 1/2 kg'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, 'Jede Dose wiegt 3/8 kg. Wie viel kg wiegt „ein Dutzend“ solcher Dosen zusammen?',
        ans, ['2 1/4 kg', '3 3/8 kg', '9 kg'],
        'Versteckte Zahl „ein Dutzend = 12 Stück“: 3/8 × 12 = 9/2 = 4 1/2 kg.',
        { mode: 'fill', trap: 'Versteckte Zahl: ein Dutzend = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, 'Berechne: (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        'Verteilungsgesetz anwenden und einzeln kürzen: 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23.',
        { mode: 'fill', trap: 'Verteilungsgesetz bei der Bruchmultiplikation' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, 'Berechne: 5/6 − 1/6 × 3 = ? (vollständig kürzen)',
        '1/3', ['2', '2/3', '1/2'],
        'Punkt-vor-Strich-Falle! Zuerst 1/6 × 3 = 1/2, dann 5/6 − 3/6 = 2/6 = 1/3 (nicht zuerst 4/6 × 3 = 2 rechnen!).',
        { mode: 'mc', trap: 'Punkt vor Strich statt einfach von links nach rechts' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, 'In einem Wassertank sind anfangs ' + tot + ' L Wasser. Vormittags wird 1/4 davon verbraucht, nachmittags 1/3 „vom Rest“. Wie viel L Wasser bleiben übrig? (Rechnung mit Klammern aufschreiben)',
        left + ' L', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' L', (tot / 4) + ' L', (tot * 3 / 4) + ' L'],
        'Rechenausdruck: ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' L.',
        { mode: 'word', trap: 'Mehrfacher Bruchteil vom Rest' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'Rechentrick: ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        'Gemeinsamen Faktor ausklammern: ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: 'Geschicktes Rechnen durch Ausklammern bei Brüchen' });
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
      return H.mkQ(1, 'Rechne: ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        'Durch einen Bruch teilen heißt mit dem Kehrwert multiplizieren: ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, 'Rechne: ' + n + '/' + d + ' ÷ ' + k + ' = ? (vollständig kürzen)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        'Geteilt durch ' + k + ' bedeutet mal 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, 'Rechne: ' + pack[0] + ' = ? (vollständig kürzen)', pack[1], [pack[2], pack[3], pack[4]],
        'Den Dividenden beibehalten, „÷“ in „×“ umwandeln, den Divisor umdrehen (Kehrwert) und kürzen, ergibt ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 2/5 ÷ 4', '3/5', '2 1/10', '9 3/5', '2/5'],
        ['3 1/3 ÷ 5', '2/3', '16 2/3', '3/5', '1 2/3'],
        ['4 1/2 ÷ 3', '1 1/2', '13 1/2', '1 1/6', '2 1/2']
      ]);
      return H.mkQ(1, 'Rechne: ' + pack[0] + ' = ? (vollständig kürzen)', pack[1], [pack[2], pack[3], pack[4]],
        'Zuerst die gemischte Zahl in einen unechten Bruch umwandeln, dann mit dem Kehrwert der ganzen Zahl multiplizieren und kürzen, ergibt ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 1/4 ÷ 1 1/2', '1 1/2', '2 1/2', '3 3/8', '2/3'],
        ['3 1/3 ÷ 1 2/3', '2', '3', '1/2', '5 5/9'],
        ['2 2/5 ÷ 1 1/5', '2', '2 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, 'Rechne: ' + pack[0] + ' = ? (vollständig kürzen)', pack[1], [pack[2], pack[3], pack[4]],
        'Beide gemischten Zahlen zuerst in unechte Brüche umwandeln, dann mit dem Kehrwert multiplizieren und kürzen, ergibt ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 1/3', '3/7'], ['1 2/5', '5/7'], ['1 3/4', '4/7']]);
      return H.mkQ(1, 'Wie lautet der Kehrwert der gemischten Zahl „ ' + pair[0] + ' “?',
        pair[1], ['2 3/1', '7/3', '1/2'],
        'Zuerst die gemischte Zahl in einen unechten Bruch umwandeln, dann Zähler und Nenner vertauschen; der Kehrwert ist ' + pair[1] + ' (Das Produkt beider Zahlen ist immer 1).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'Ein Reisgeschäft hat ' + tot + ' kg Reis. Jeweils ' + cap[0] + '/' + cap[1] + ' kg werden in einen Sack gefüllt. Wie viele Säcke lassen sich genau füllen?',
        bags + ' Tüten', [(bags + 2) + ' Tüten', (bags - 1) + ' Tüten', Math.round(bags / 2) + ' Tüten'],
        'Anzahl Säcke = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' Tüten.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, 'Berechne: 3/4 × 2/5 ÷ 3/10 = ? (vollständig kürzen)',
        '1', ['9/100', '2', '1/2'],
        'Alles in Multiplikation umwandeln: 3/4 × 2/5 × 10/3 = 1.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, 'Berechne: 1/2 + 3/4 ÷ 3/2 = ? (vollständig kürzen)',
        '1', ['5/6', '1 1/4', '3/4'],
        'Zuerst die Division: 3/4 × 2/3 = 1/2, dann 1/2 + 1/2 = 1.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, 'Berechne: (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        'Zuerst in der Klammer: 4/6 + 1/6 = 5/6, dann ÷ 5/6 ergibt 1.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, 'Ein rechteckiges Blumenbeet hat einen Flächeninhalt von 3 3/4 m² und ist 2 1/2 m lang. Wie breit ist es in m?',
        '1 1/2 m', ['1 1/4 m', '9 3/8 m', '2 m'],
        'Breite = Flächeninhalt ÷ Länge = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 1/2 m.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, 'Bei welcher Aufgabe ist das Ergebnis „größer als“ 4/5?',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 1/4'],
        'Durch einen echten Bruch kleiner als 1 (2/3) zu teilen entspricht dem Multiplizieren mit dem Kehrwert größer als 1 (3/2) – der Quotient ist größer als die Ausgangszahl!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' 2 L Saft werden in Flaschen zu je 3/5 L abgefüllt. Wie viele volle Flaschen erhält man höchstens, und wie viel L Saft bleiben übrig?',
        '3 Flaschen, Rest 1/5 L', ['3 Flaschen, Rest 1/3 L', '4 Flaschen, Rest 0 L', '3 Flaschen, Rest 2/5 L'],
        'Klassische Falle! 2 ÷ 3/5 = 3 1/3 Flaschen – dabei bedeutet „1/3“ eine 1/3 Flasche und nicht 1/3 L! Tatsächlich bleiben 2 − 3 × 3/5 = 1/5 L (oder 1/3 × 3/5 = 1/5 L) übrig!',
        { mode: 'mc', trap: 'Rest-Falle bei der Bruchdivision (1/3 Flasche ≠ 1/3 L)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, 'Berechne: 3/4 ÷ 1/2 ÷ 3/2 = ? (vollständig kürzen)',
        '1', ['2 1/4', '9/16', '1/2'],
        'Von links nach rechts beide Divisoren in Kehrwerte umwandeln: 3/4 × 2/1 × 2/3 = 1 (bei der Division gilt kein Verbindungsgesetz – niemals zuerst 1/2 ÷ 3/2 rechnen!).',
        { mode: 'mc', trap: 'Bei fortlaufender Bruchdivision nicht von hinten zusammenfassen' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' Es wurden 3/5 eines Geschichtenbuchs gelesen, das sind genau ' + part + ' Seiten. Wie viele Seiten hat das Buch insgesamt?',
        tot + ' Seiten', [H.fmt(H.rd(part * 3 / 5, 1)) + ' Seiten', (tot - part) + ' Seiten', (part + 20) + ' Seiten'],
        'Umgekehrt auf das Ganze schließen mit Division: ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' Seiten (nicht direkt mit 3/5 multiplizieren!).',
        { mode: 'fill', trap: 'Aus einem Bruchteil auf das Ganze schließen' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, 'Welche Aussage über den „Kehrwert“ ist 【FALSCH】?',
        'Der Kehrwert von 0 ist 0',
        ['Der Kehrwert von 1 ist 1', 'Der Kehrwert eines echten Bruchs ist immer größer als 1', 'Multipliziert man zwei Zahlen, die Kehrwerte voneinander sind, ist das Produkt immer 1'],
        'Keine Zahl mal 0 ergibt 1 (und der Nenner darf nicht 0 sein), daher hat 0 keinen Kehrwert!',
        { mode: 'mc', trap: '0 hat keinen Kehrwert' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' Für 3 km zu Fuß braucht man 3/4 Stunde. Wie viele Stunden braucht man im Durchschnitt 【pro 1 km】?',
        '1/4 Stunde', ['4 Stunden', '2 1/4 Stunden', '3/4 Stunde'],
        'Achte auf die gesuchte Einheit „Stunden“! Wenn Stunden gesucht sind, stehen die Stunden als Dividend vorn: 3/4 ÷ 3 = 1/4 Stunde (3 ÷ 3/4 = 4 wären 4 km pro Stunde!).',
        { mode: 'mc', trap: 'Dreisatz mit Brüchen: Dividend und Divisor unterscheiden' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, 'Welche Umformung zur Berechnung von „2/3 ÷ 4/5“ ist 【RICHTIG】?',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        'Regel für die Bruchdivision: Der erste Bruch bleibt gleich, ÷ wird zu ×, der zweite Bruch wird umgedreht – nur der Divisor 4/5 wird zu 5/4.',
        { mode: 'mc', trap: 'Den Dividenden nicht umdrehen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, 'Ein Bautrupp baut einen Radweg. 3/8 der Gesamtlänge sind bereits fertig, es bleiben noch ' + left + ' km ungebaut. Wie viele km ist der gesamte Radweg lang? (Rechnung mit Klammern aufstellen)',
        tot + ' km', [H.fmt(H.rd(left * 8 / 3, 1)) + ' km', (left + 15) + ' km', (tot - left) + ' km'],
        'Die restlichen ' + left + ' km entsprechen (1 − 3/8) = 5/8 der Gesamtlänge; Gesamtlänge = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' km.',
        { mode: 'word', trap: 'Vom Rest auf die Gesamtlänge schließen' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, 'Berechne: (3 1/2 − 1 3/4) ÷ 7/8 + 1/2 = ? (vollständig kürzen)',
        '2 1/2', ['2', '1 1/2', '3 1/2'],
        'In der Klammer: 3 2/4 − 1 3/4 = 1 3/4 = 7/4; dann dividieren: 7/4 × 8/7 = 2; zum Schluss + 1/2 ergibt 2 1/2.',
        { mode: 'word', trap: 'Dreischritt-Aufgabe: Gemischte Zahl subtrahieren + Kehrwert-Division + Addition' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, 'In der Dezimalzahl „4.18 ' + d + ' “: Welchen Wert hat die Ziffer „ ' + d + ' “ an welcher Stelle?',
        'Tausendstelstelle', ['Hundertstelstelle', 'Zehntelstelle', 'Zehntausendstelstelle'],
        'Die 1. Nachkommastelle ist die Zehntelstelle, die 2. die Hundertstelstelle, die 3. die Tausendstelstelle.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, 'In „7.05 ' + d + ' “: Welchen Wert hat die Ziffer „ ' + d + ' “ für welchen Wert?',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' steht an der Tausendstelstelle und bedeutet ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, 'Wie liest man die Dezimalzahl „12.045“ richtig?',
        'zwölf Komma null vier fünf', ['zwölf Komma null fünfundvierzig', 'zwölf Komma fünfundvierzig', 'eins zwei Komma null vier fünf'],
        'Der Vorkommateil wird normal als „zwölf“ gelesen, die Nachkommastellen müssen Ziffer für Ziffer als „null vier fünf“ gelesen werden, nicht als „fünfundvierzig“.', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, 'Wandle den Bruch ' + n + '/8 in eine Dezimalzahl um:', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (Merksatz: 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, 'Wandle die gemischte Zahl ' + w + ' und ' + pair[0] + '/' + pair[1] + ' in eine Dezimalzahl um:',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        'Die ganze Zahl bleibt gleich, der Bruchteil wird in eine Dezimalzahl umgewandelt und angefügt: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, 'Wandle die Dezimalzahl ' + pair[0] + ' in einen vollständig gekürzten Bruch um:', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100, vollständig gekürzt ergibt das ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, 'Wandle die Dezimalzahl ' + pair[0] + ' in einen vollständig gekürzten Bruch um:', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        'Zähler und Nenner durch den ggT teilen und vollständig kürzen ergibt ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, 'Wandle die Dezimalzahl ' + (w + pair[0]) + ' in eine vollständig gekürzte gemischte Zahl um:',
        w + ' und ' + pair[1], [w + ' 1/2', (w + 1) + ' und ' + pair[1], pair[1]],
        'Der ganze Teil lautet ' + w + ', der Dezimalteil ' + pair[0] + ' wird zu ' + pair[1] + ', zusammengesetzt ' + w + ' und ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, 'Berechne: 4.325 + 1.875 = ? (unnötige Endnullen weglassen)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200, ohne unnötige Endnullen schreibt man 6.2.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, 'Zerlege ' + ml + ' mL in L umwandeln (als Dezimalzahl):',
        ans + ' L', [H.fmt(ml / 100, 2) + ' L', H.fmt(ml / 10, 1) + ' L', ml + ' L'],
        '1 L = 1000 mL: ' + ml + ' ÷ 1000 = ' + ans + ' L.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'Ein Beutel Äpfel wiegt ' + g + ' g. Wie viel kg sind das? (als Dezimalzahl)',
        ans + ' Kilogramm', [H.fmt(g / 100, 2) + ' Kilogramm', (g * 1000) + ' Kilogramm', H.fmt(g / 10, 1) + ' Kilogramm'],
        g + ' ÷ 1000 = ' + ans + ' Kilogramm.', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, 'Wandle den Bruch ' + pair[0] + ' in eine Dezimalzahl um (auf zwei Nachkommastellen runden):',
        pair[1], [pair[2], pair[3], pair[4]], 'Bis zur dritten Nachkommastelle dividieren und runden ergibt ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, 'Ordne die vier Dezimalzahlen von groß nach klein (nur komplett richtig gibt Punkte): 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        'Auf drei Nachkommastellen auffüllen und vergleichen: 0.405 > 0.400 > 0.399 > 0.049 (mehr Stellen bedeutet nicht größer!).',
        { mode: 'mc', trap: 'Mehr Nachkommastellen bedeuten nicht größere Zahl' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, 'Ordne „3/8, 0.38, 2/5, 0.308“ von klein nach groß (nur komplett richtig gibt Punkte):',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'Alle auf drei Nachkommastellen bringen: 0.308 < 0.375 (3/8) < 0.380 < 0.400 (2/5).',
        { mode: 'mc', trap: 'Brüche und dreistellige Dezimalzahlen gemischt ordnen' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, 'Runde die Dezimalzahl „3.996“ auf die 【Hundertstelstelle】 (zwei Nachkommastellen). Wie schreibt man das Ergebnis richtig?',
        '4.00', ['4', '3.99', '3.90'],
        'Die 6 an der Tausendstelstelle wird aufgerundet und löst einen Übertrag bis zu 4.00 aus; beim Runden auf Hundertstel zeigen die beiden Endnullen die Genauigkeit und müssen als 4.00 stehen bleiben!',
        { mode: 'mc', trap: 'Beim Runden nötige Endnullen behalten' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, 'Berechne: 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        'Schreibe 10 als 10.000 und subtrahiere mit Entbündeln: 10.000 − 2.045 = 7.955.',
        { mode: 'fill', trap: 'Ganze Zahl minus dreistellige Dezimalzahl (Nullen ergänzen)' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, 'Schreibe „ ' + kg + ' Kilogramm ' + g + ' g“ als Dezimalzahl in kg:',
        ans + ' Kilogramm', [kg + '.' + g + ' Kilogramm', (kg * 1000 + g) + ' Kilogramm', kg + '.00' + g + ' Kilogramm'],
        g + ' g = ' + g + '/1000 kg = 0.0 ' + g + ' kg, zusammen also ' + ans + ' kg (nicht die 0 an der Zehntelstelle vergessen und ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: 'Fehlende Null an der Zehntelstelle bei der Umwandlung' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, 'Die Dezimalzahl „ ' + d + ' “ stecken insgesamt wie viele 0.001 (Tausendstel)?',
        cnt + ' Stück', [Math.round(d * 100) + ' Stück', Math.round(d * 10) + ' Stück', '5 Zahlen'],
        d + ' ÷ 0.001 = ' + cnt + ' Stück (nicht nur auf die Tausendstelziffer schauen und 0 oder 5 antworten!).',
        { mode: 'fill', trap: 'Gesamtzahl der Tausendstel bestimmen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, 'Welche Zahl liegt zwischen „3/8“ und „2/5“?',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375, 2/5 = 0.400; nur 0.385 liegt zwischen 0.375 und 0.400.',
        { mode: 'mc', trap: 'Brüche als Dezimalzahlen im Bereich einordnen' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, 'Eine Dezimalzahl mit drei Nachkommastellen ergibt auf Hundertstel gerundet 2.50. Wie groß ist der Unterschied zwischen dem größten und dem kleinsten möglichen Wert?',
        '0.009', ['0.01', '0.005', '0.004'],
        'Der größte Wert ist 2.504, der kleinste 2.495; der Unterschied beträgt 2.504 − 2.495 = 0.009.',
        { mode: 'word', trap: 'Abstand zwischen größtem und kleinstem gerundeten Wert' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, 'Rechne: ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        'Bei × 10 rückt der Dezimalpunkt 1 Stelle nach rechts: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, 'Rechne: ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        'Bei × 100 rückt der Dezimalpunkt 2 Stellen nach rechts (fehlende Stellen mit 0 auffüllen): ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, 'Rechne: ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        'Bei × 1000 rückt der Dezimalpunkt 3 Stellen nach rechts (fehlende Stellen mit 0 auffüllen): ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, 'Rechne: ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        'Bei ÷ 10 rückt der Dezimalpunkt 1 Stelle nach links: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, 'Rechne: ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        'Bei ÷ 100 rückt der Dezimalpunkt 2 Stellen nach links (vorne mit 0 auffüllen): ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, 'Rechne: ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        'Bei ÷ 1000 rückt der Dezimalpunkt 3 Stellen nach links: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' m = wie viele cm?', ans + ' Zentimeter',
        [H.fmt(m * 10, 2) + ' Zentimeter', H.fmt(m * 1000, 1) + ' Zentimeter', H.fmt(m / 100, 4) + ' Zentimeter'],
        '1 m = 100 cm, von groß nach klein mal 100: ' + m + ' × 100 = ' + ans + ' Zentimeter.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' cm = wie viele m?', ans + ' m',
        [H.fmt(cm / 10, 1) + ' m', H.fmt(cm / 1000, 3) + ' m', (cm * 100) + ' m'],
        'Von klein nach groß durch 100 teilen: ' + cm + ' ÷ 100 = ' + ans + ' Meter.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'Ein Wanderweg ist ' + km + ' km lang. Wie viele m sind das?', ans + ' m',
        [H.fmt(km * 100, 1) + ' m', H.fmt(km * 10, 2) + ' m', H.fmt(km / 1000, 5) + ' m'],
        '1 km = 1000 m: ' + km + ' × 1000 = ' + ans + ' Meter.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, 'Ein Stapel aus 100 gleichen Kopierblättern ist insgesamt ' + thick + ' cm dick. Wie viele cm dick ist 1 Blatt im Durchschnitt?',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, 'Setze die passende Zahl ein: 0.72 × □ = 720. Wofür steht □?',
        '1000', ['100', '10', '10000'],
        'Der Dezimalpunkt von 0.72 muss 3 Stellen nach rechts rücken, um 720 zu erhalten, also × 1000.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'Ein Ordner kostet ' + H.money(p) + '. Wie viel muss die Schule für 100 Stück insgesamt bezahlen?',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, 'Rechne: ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'Falle: Mal 0.01 (also 1/100) macht die Zahl kleiner; der Dezimalpunkt rückt 2 Stellen nach 【links】: ' + ans + ' (nicht bei × automatisch nach rechts schieben!).',
        { mode: 'mc', trap: 'Mal 0.01: Dezimalpunkt 2 Stellen nach links' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, 'Rechne: ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'Falle: Durch 0.01 teilen entspricht mal 100; der Dezimalpunkt rückt 2 Stellen nach 【rechts】: ' + ans + '!',
        { mode: 'mc', trap: 'Durch 0.01: Dezimalpunkt 2 Stellen nach rechts' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, 'Zerlege ' + a + ' wird zuerst mit 100 multipliziert und dann durch 1000 dividiert. Welche Zahl erhält man?',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '2 Stellen nach rechts und 3 nach links = insgesamt 1 Stelle nach links: ' + ans + '。',
        { mode: 'fill', trap: 'Mehrfaches Verschieben des Dezimalpunkts' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, 'Zerlege ' + m + ' m in 【Millimeter (mm)】 umwandeln:', ans + ' mm',
        [H.fmt(m * 100, 1) + ' mm', H.fmt(m * 10, 2) + ' mm', H.fmt(m / 1000, 5) + ' mm'],
        '1 m = 100 cm = 1000 mm! ' + m + ' × 1000 = ' + ans + ' mm (nicht nur mal 100 rechnen!).',
        { mode: 'fill', trap: 'Meter in Millimeter immer mal 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, 'Wandle die Fläche ' + m2 + ' Quadratmeter (m²) in Quadratzentimeter (cm²) um:',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        'Bei Flächen gilt die Umrechnungszahl 100 × 100 = 10000! ' + m2 + ' × 10000 = ' + ans + ' cm² (nicht fälschlich mal 100 rechnen!).',
        { mode: 'mc', trap: '1 m² = 10000 cm² (nicht 100)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, 'Rechne: ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        'Zähler und Nenner mit 2 multiplizieren: (' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: 'Division durch 500 auf Division durch 1000 umformen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'Verschiebt man den Dezimalpunkt einer Zahl um eine Stelle nach rechts, ist die neue Zahl um ' + H.fmt(diff) + ' größer als die ursprüngliche Zahl. Wie lautet die ursprüngliche Zahl?',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        '1 Stelle nach rechts ergibt das 10-Fache, also (10 − 1) = 9-mal mehr als die ursprüngliche Zahl! Ursprüngliche Zahl = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: 'Dezimalpunkt 1 Stelle rechts: Differenzaufgabe (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'Verschiebt man den Dezimalpunkt einer Zahl um eine Stelle nach links, beträgt die Summe der neuen und der ursprünglichen Zahl ' + H.fmt(sum) + ' größer als die ursprüngliche Zahl. Wie lautet die ursprüngliche Zahl?',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        'Die neue Zahl ist 1 Teil, die ursprüngliche Zahl 10 Teile, zusammen 11 Teile! Neue Zahl = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', ursprüngliche Zahl = ' + orig + '。',
        { mode: 'word', trap: 'Dezimalpunkt 1 Stelle links: Summenaufgabe (÷ 11)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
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
      return H.mkQ(1, 'Rechne: ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'Rechne zuerst die ganzen Zahlen ' + a + ' × ' + k + ' = ' + (a * k) + '; das Produkt hat 1 Nachkommastelle und ergibt ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, 'Rechne: ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'Rechne zuerst ' + a + ' × ' + k + ' = ' + (a * k) + ', dann von rechts 2 Nachkommastellen abzählen ergibt ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, 'Rechne: ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'Beide Faktoren haben je 1 Nachkommastelle, das Produkt hat 1 + 1 = 2 Nachkommastellen: ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, 'Bestimme ohne genaues Ausrechnen, wie viele Nachkommastellen das Produkt von „ ' + a + ' × ' + b + ' “ hat:',
        '3 Nachkommastellen', ['2 Nachkommastellen', '4 Nachkommastellen', '1 Nachkommastelle'],
        a + ' hat 2 Nachkommastellen, ' + b + ' hat 1 Nachkommastelle, und das Produkt der Endziffern ist nicht 0, also hat das Produkt 2 + 1 = 3 Nachkommastellen.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Gegeben ist ' + a + ' × ' + b + ' = ' + prod + ', schreibe ohne schriftliche Rechnung direkt das Ergebnis von ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' auf:',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        'Beide Faktoren haben zusammen 1 + 2 = 3 Nachkommastellen; verschiebe bei ' + prod + ' den Dezimalpunkt um 3 Stellen nach links und du erhältst ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' kaufte ' + qty + ' Stück ' + item + ', jedes kostet ' + price.toFixed(1) + ' Dollar. Wie viele Dollar muss man insgesamt bezahlen?',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' €.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Berechne: 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ', das Produkt muss 1 + 2 = 3 Nachkommastellen haben; fehlen Stellen, fülle vorne mit 0 auf und du erhältst ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, 'Ein rechteckiger Karton ist ' + L + ' cm lang und ' + W + ' cm breit. Wie groß ist sein Flächeninhalt in cm²?',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        'Flächeninhalt des Rechtecks = Länge × Breite = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, 'Entscheide ohne zu rechnen, bei welcher der folgenden Aufgaben das Produkt „kleiner als ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        'Multipliziert man eine positive Zahl mit einer Dezimalzahl kleiner als 1 (' + b + '), wird das Produkt kleiner als die ursprüngliche Zahl.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, 'Berechne ' + a + ' × ' + b + ' und runde das Ergebnis auf die „Zehntelstelle“:',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        'Das genaue Produkt ist ' + exact + ', gerundet auf die Zehntelstelle (mit Blick auf die Hundertstelstelle) ergibt das ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, 'Welche der folgenden Zahlen liegt am nächsten am Schätzwert von „ ' + a + ' × ' + b + ' “?',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        'Zerlege ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ', das geschätzte Produkt ist ungefähr ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'Rechne geschickt mit dem Vertauschungsgesetz der Multiplikation: ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        'Fasse zuerst zu einer ganzen Zahl zusammen (0.25 × 4 = 1 oder 0.125 × 8 = 1) und multipliziere dann mit ' + mid + ', so erhältst du ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 Nachkommastelle'],
        [2.5, 0.4, '1', '0 Nachkommastellen (ganze Zahl)'],
        [0.16, 0.25, '0.04', '2 Nachkommastellen']
      ]);
      return H.mkQ(2, 'Berechne „ ' + pack[0] + ' × ' + pack[1] + ' “ und streiche überflüssige Endnullen. Wie lautet das einfachste Ergebnis?',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' ergibt am Ende eine 0; nach dem Streichen überflüssiger Endnullen erhält man ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: 'Nachkommastellen nach Wegfallen der Endnull' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' kaufte ' + q + ' Packungen ' + s + ', jede Packung kostet ' + p.toFixed(1) + ' Euro. Sie bezahlt mit einem 50-Euro-Schein. Wie viel Euro bekommt sie zurück?',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        'Gesamtpreis = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' Euro; Wechselgeld = 50 - ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' Euro (nicht einfach den Gesamtpreis angeben).',
        { mode: 'fill', trap: 'Gesamtpreis nicht vom gezahlten Betrag abgezogen' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['Eiertörtchen', 'Brot', 'Saft', 'Apfel']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? 'ein Dutzend' : 'ein halbes Dutzend';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' hat im Laden „ ' + lbl + '"' + snack + ' gekauft, jedes Stück kostet ' + unitP.toFixed(1) + ' Dollar. Wie viele Dollar muss man insgesamt bezahlen?',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' Das sind ' + cnt + ' Stück, zu zahlen sind ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' €.',
        { mode: 'fill', trap: 'Versteckte Anzahl (Dutzend / halbes Dutzend)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'Ein Band ist ' + lenM + ' m lang. Für 1 Schleife braucht man ein Band. Wie viel Band braucht man insgesamt für ' + n + ' Schleifen (in „cm“)?',
        cmAns + ' Zentimeter', [H.fmt(H.rd(lenM * n, 2), 2) + ' Zentimeter', (cmAns / 10) + ' Zentimeter', (cmAns * 10) + ' Zentimeter'],
        'Berechne zuerst die Gesamtlänge: ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' Meter = ' + cmAns + ' cm (achte darauf, dass nach cm gefragt wird!).',
        { mode: 'fill', trap: 'Umrechnung zwischen m und cm' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'Rechentrick: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        'Gemeinsamen Faktor ausklammern: ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'Geschicktes Rechnen mit dem Verteilungsgesetz' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, 'Im Obstladen kosten Äpfel pro kg ' + pApple.toFixed(1) + ' Euro und im Kiosk nebenan kostet eine Schachtel Schokolade ' + pChoc.toFixed(1) + ' €. ' + name + ' kauft nur ' + kg + ' kg Äpfel. Wie viel Euro kostet das?',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'Der Schokoladenpreis ist eine überflüssige Angabe, Gesamtpreis der Äpfel = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' €.',
        { mode: 'fill', trap: 'Ablenkung durch überflüssige Angaben' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Sachaufgabe mit Rechenweg) ' + name + ' kauft in der Buchhandlung ' + n1 + ' Geschichtenbücher (je ' + p1.toFixed(1) + ' Euro) und ' + n2 + ' Übungshefte (je ' + p2.toFixed(1) + ' Euro). Gezahlt werden 100 Euro. Wie viel Euro Wechselgeld gibt es zurück? (Schreibe die Rechnung unbedingt mit Klammern)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        'Rechenausdruck: 100 - (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' €.',
        { mode: 'word', trap: 'Gemischte Dezimalmultiplikation und Wechselgeld mit Klammern' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(Textaufgabe mit Rechenausdruck) Ein Taxi kostet für die ersten 2 km 29 Euro, danach werden für je 0.2 km (angefangene 0.2 km zählen als volle 0.2 km) 1.9 Euro zusätzlich berechnet. Herr Chen fährt genau ' + totalKm + ' km. Wie viel Euro Fahrpreis muss er insgesamt bezahlen?',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        'Zusätzliche Strecke = ' + totalKm + ' − 2 = ' + extraKm + ' km, das sind ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' Tarifabschnitte; Fahrpreis = 29 + ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' €.',
        { mode: 'word', trap: 'Bei gestaffelten Preisen die ersten km abziehen' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, 'Stelle als möglichst einfachen Term dar: „ ' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        'In Termen steht die Zahl vor dem Buchstaben und das Malzeichen „×“ wird weggelassen: ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, 'Stelle als Term dar: „Wenn man ' + v + ' Bonbons werden gleichmäßig auf ' + k + ' Mitschüler gleichmäßig verteilt, wie viele bekommt jeder?“:',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        'Eine Division wird in Termen meist als Bruch geschrieben: ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' Es gibt ' + v + ' Euro, ' + p[1] + ' ist größer als ' + p[0] + ' mehr ' + d + ' €. ' + p[1] + ' hat wie viel Euro?',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        'Mehr als ' + v + ' um ' + d + ', der Term lautet ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ' hatte zuerst ' + tot + ' Stück ' + item + ', davon werden ' + v + ' Stück gegessen. Wie viele Stück bleiben übrig?',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        'Restmenge = Anfangsmenge - gegessen = ' + tot + ' − ' + v + ' (auf keinen Fall umgekehrt schreiben als ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, 'Je ' + item + ' kostet ' + p + ' Euro; wie viel kosten ' + v + ' Stück insgesamt?',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        'Gesamtpreis = Stückpreis × Anzahl = ' + p + ' × ' + v + ' = ' + p + v + ' €.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' mit ' + k + ' multipliziert und plus ' + b + ' “ lässt sich als welcher Term schreiben?',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        'Erst multiplizieren, dann addieren: ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'Wenn a = ' + x + ', berechne den Wert des Terms ' + k + ' a:',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a bedeutet ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' (nicht die Ziffern zu einer zweistelligen Zahl zusammensetzen!).', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'Wenn y = ' + x + ', berechne den Wert von ' + k + 'y − ' + b + ' :',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        'Setze y = ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'Wenn m = ' + x + ', berechne den Wert von m/' + d + ' + ' + b + ' :',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        'Rechne zuerst die Division: ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, 'Vereinfache den Term: ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' mal ' + v + ' plus ' + b + ' mal ' + v + ' gleich ' + (a + b) + ' mal ' + v + ', also ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, 'Vereinfache den Term: ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        'Ein alleinstehendes ' + v + ' ist gleich 1 ' + v + ', also 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, 'Die Seitenlänge eines Quadrats beträgt ' + v + ' Zentimeter lang. Wie groß ist sein Umfang in Zentimetern?',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        'Ein Quadrat hat 4 gleich lange Seiten, Umfang = ' + v + ' × 4 = 4' + v + ' Zentimeter.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ' hatte zuerst ' + v + ' Bonbons und kauft dann noch ' + d + ' Bonbons dazu. Danach werden alle Bonbons gleichmäßig in ' + n + ' Portionen aufgeteilt. Wie viele Bonbons sind in jeder Portion?',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        'Man muss zuerst addieren und Klammern setzen, bevor man teilt durch ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'Fehlende Klammern führen zu falscher Rechenreihenfolge' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' kaufte ' + cnt + ' Stück ' + item + ', jedes kostet ' + v + ' Euro und bezahlt ' + paid + ' €. Wie viel Wechselgeld bekommt er zurück?',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        'Die Gesamtausgaben betragen ' + cnt + v + ' Euro, Wechselgeld = bezahlter Betrag - Gesamtausgaben = ' + paid + ' − ' + cnt + v + ' €.',
        { mode: 'mc', trap: 'Reihenfolge beim Wechselgeld vertauscht' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, 'Von drei aufeinanderfolgenden ganzen Zahlen ist die „mittlere“ Zahl ' + v + '. Wie groß ist die Summe dieser drei aufeinanderfolgenden ganzen Zahlen?',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        'Die drei Zahlen sind (' + v + ' − 1), ' + v + ', (' + v + ' + 1); beim Addieren heben sich -1 und +1 auf, Summe = 3 ' + v + '。',
        { mode: 'mc', trap: 'Bei aufeinanderfolgenden Zahlen die mittlere Zahl zur Vereinfachung wählen' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' ist in diesem Jahr ' + v + ' Jahre alt, ' + p[1] + ' ist größer als ' + p[0] + ' ist älter um ' + diff + ' Jahre. ' + yrs + ' Jahren — wie alt ist ' + p[1] + ' dann?',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' ist in diesem Jahr (' + v + ' + ' + diff + ') Jahre alt, ' + yrs + ' Jahren kommen noch ' + yrs + ', ergibt ' + v + ' + ' + (diff + yrs) + ' Jahre.',
        { mode: 'mc', trap: 'Doppelte Verschiebung von Zeit und Altersunterschied' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, 'Ein Rechteck ist ' + v + ' cm lang und ' + w + ' cm breit. Wie groß ist sein Umfang in cm?',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        'Umfang des Rechtecks = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' cm (auf keinen Fall nur die Länge mit 2 multiplizieren und die Breite vergessen!).',
        { mode: 'mc', trap: 'Beim Rechteckumfang vergessen, die Breite mit 2 zu multiplizieren' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'Wenn a = ' + x + ', b = ' + y + ', berechne den Wert von ' + k + ' (a - b):',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        'Rechne zuerst in der Klammer: a - b = ' + x + ' − ' + y + ' = ' + (x - y) + ', dann mal ' + k + ' ergibt ' + ans + '。',
        { mode: 'fill', trap: 'Beim Ausmultiplizieren vergessen, den zweiten Term zu multiplizieren' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(Textaufgabe mit Rechenausdruck) In einer Schachtel sind y blaue Perlen. Die Anzahl der roten Perlen ist ' + k + ' -mal so groß wie die der blauen plus ' + b + ' Perlen. (1) Gib einen möglichst einfachen Term für die Gesamtzahl der Perlen in der Schachtel an; (2) Wie viele Perlen sind es insgesamt, wenn y = ' + x + ' ist? (Bitte gib den Zahlenwert für Frage (2) an)',
        tot + ' Punkte', [(k * x + b) + ' Punkte', ((k + 1) * x - b) + ' Punkte', (k * (x + b) + x) + ' Punkte'],
        '(1) Insgesamt y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' Perlen; (2) Setze y = ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' Punkte.',
        { mode: 'word', trap: 'Nach dem Zusammenfassen vergessen, die blauen Perlen selbst zu addieren' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(Textaufgabe mit Rechenausdruck) Mit Streichhölzern werden zusammenhängende Quadrate gelegt: Für 1 Quadrat braucht man 4, für 2 Quadrate 7, für 3 Quadrate 10 Streichhölzer und so weiter. Für n Quadrate braucht man (3n + 1) Streichhölzer. Wie viele Streichhölzer braucht man insgesamt für ' + n + ' zusammenhängende Quadrate?',
        ans + ' Stifte', [(4 * n) + ' Stifte', (3 * n) + ' Stifte', (3 * n + 4) + ' Stifte'],
        'Setze n = ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' Streichhölzer (benachbarte Quadrate teilen sich 1 Seite, man darf nicht einfach 4n verwenden).',
        { mode: 'word', trap: 'Muster fälschlicherweise mit 4n berechnet' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'Schau dir die Waage im Gleichgewicht an und löse die Gleichung: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        'Auf beiden Seiten der Waage gleichzeitig subtrahieren: ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, 'Löse die Gleichung: y - ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        'Auf beiden Seiten der Gleichung addieren wir ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'Schau dir die ausgeglichene Waage an und löse die Gleichung: ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        'Auf beiden Seiten der Waage teilen wir durch ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, 'Löse die Gleichung: m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        'Auf beiden Seiten der Gleichung multiplizieren wir mit ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, 'Welche der folgenden Aussagen ist eine „Gleichung“?',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        'Eine Gleichung muss sowohl eine „Unbekannte“ als auch ein „Gleichheitszeichen (=)“ enthalten, nur ' + a + 'x = ' + b + ' trifft zu.', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, 'Welcher Wert ist die Lösung der Gleichung „ ' + k + 'n = ' + rhs + ' “?',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'Probe durch Einsetzen: Linke Seite = ' + k + ' × ' + x + ' = ' + rhs + ' = rechte Seite, also n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, 'Löse die Gleichung: ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        'Auf beiden Seiten subtrahieren wir ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, 'Löse die Gleichung: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        'Auf beiden Seiten subtrahieren wir ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, 'Löse die Gleichung: k - ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (vollständig gekürzt)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        'Auf beiden Seiten addieren wir ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, 'Die Waage rechts ist im Gleichgewicht. Jeder Würfel wiegt w g. Welche Gleichung stellt das Gleichgewicht der Waage richtig dar?',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        'Auf der linken Waagschale liegen ' + k + ' Würfel w (also ' + k + ' w), die rechte Waagschale wiegt ' + tot + ' g, daher lautet die Gleichung ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' Würfel w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' hatte anfangs y €. Nach weiteren ' + a + ' € von Mama sind es jetzt insgesamt ' + tot + ' €. Berechne den Wert von y (mit einer Gleichung):',
        x + ' Euro', [(tot + a) + ' Euro', (x + 4) + ' Euro', (x - 4) + ' Euro'],
        'Gleichung: y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' €.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'n Murmeln werden gleichmäßig auf ' + k + ' Kinder verteilt. Nachdem jedes Kind ' + each + ' Murmeln. Wie viele Murmeln waren es ursprünglich? (Mit einer Gleichung lösen)',
        tot + ' Punkte', [(each + k) + ' Punkte', (each - k) + ' Punkte', (tot + k) + ' Punkte'],
        'Gleichung: n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' Punkte.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, 'Löse die Gleichung: ' + a + ' − x = ' + b + ' (Achtung: Die Unbekannte steht an der Stelle des Subtrahenden!)',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'Subtrahend = Minuend - Differenz: x = ' + a + ' − ' + b + ' = ' + x + ' (Nicht fälschlicherweise addieren: ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: 'Unbekannte als Subtrahend fälschlich addiert' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, 'Löse die Gleichung: ' + a + ' ÷ y = ' + b + ' (Achtung: Die Unbekannte steht an der Stelle des Divisors!)',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'Divisor = Dividend ÷ Quotient: y = ' + a + ' ÷ ' + b + ' = ' + x + ' (Nicht fälschlicherweise rechnen: ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: 'Unbekannte als Divisor fälschlich multipliziert' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' hat ' + a + ' Sticker, im Vergleich zu ' + p[1] + ' „mehr“ um ' + d + ' Stück. Angenommen, ' + p[1] + ' hat k Sticker. Welche Gleichung berechnet k und liefert die richtige Antwort?',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ' ist größer als ' + p[1] + ' mehr, das heißt ' + p[1] + ' weniger: k + ' + d + ' = ' + a + ' → k = ' + b + ' (Nicht wegen „mehr“ einfach ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: 'Umgekehrter Vergleich (bei „mehr“ subtrahieren)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' Es gibt ' + a + ' ältere Schüler, das ist das ' + k + ' -Fache der jüngeren Schüler. Angenommen, es gibt m jüngere Schüler. Berechne den Wert von m (mit einer Gleichung):',
        b + ' Personen', [(a * k) + ' Personen', (a - k) + ' Personen', (b + k) + ' Personen'],
        'Gleichung: ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' Kinder.',
        { mode: 'fill', trap: 'Bei umgekehrter Vielfachen-Aufgabe fälschlich multipliziert' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, 'Fasse zuerst gleichartige Glieder zusammen und löse dann die Gleichung: ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        'Zusammenfassen gleichartiger Glieder ergibt ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: 'Koeffizienten beim Zusammenfassen gleichartiger Glieder nicht addiert' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, 'Ein Seil ist ursprünglich y cm lang. Nachdem ' + cutCm + ' cm abgeschnitten wurden, bleiben ' + leftM + ' m übrig. Stelle eine Gleichung auf und berechne y:',
        origCm + ' Zentimeter', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' Zentimeter', (leftCm - cutCm) + ' Zentimeter', (origCm + 10) + ' Zentimeter'],
        'Zuerst Einheiten angleichen: ' + leftM + ' Meter = ' + leftCm + ' cm; Gleichung: y - ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' Zentimeter.',
        { mode: 'fill', trap: 'Einheiten auf beiden Seiten der Gleichung nicht angeglichen' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(Mit einer Gleichung lösen) Der Flächeninhalt eines rechteckigen Blumenbeets beträgt ' + area + ' m², die Breite ist ' + W + ' m. Die Länge des Blumenbeets sei y m. Stelle eine Gleichung auf, berechne die Länge und schreibe einen Antwortsatz:',
        L + ' m', [(area - W) + ' m', Math.round(area / 2 - W) + ' m', (L + 2) + ' m'],
        'Sei die Länge des Blumenbeets y m. Gleichung: ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + '. Antwort: Die Länge des Blumenbeets beträgt ' + L + ' Meter.',
        { mode: 'word', trap: 'Flächeninhaltsformel und Umfangsformel verwechselt' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(Mit einer Gleichung lösen) ' + name + ' kauft im Sportgeschäft ' + item + ', bezahlt mit 200 € und bekommt ' + change + ' € zurück. Der ursprüngliche Preis für ' + item + ' beträgt p €. Stelle eine Gleichung auf und berechne p:',
        price + ' Euro', [(paid + change) + ' Euro', (price + 10) + ' Euro', (price - 10) + ' Euro'],
        'Sei der ursprüngliche Preis p €. Gleichung: 200 - p = ' + change + ' (oder p + ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + '. Antwort: Der ursprüngliche Preis für ' + item + ' beträgt ' + price + ' €.',
        { mode: 'word', trap: 'Unbekannte in der Gleichung an der Stelle des Subtrahenden' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, 'Schau dir die Abbildung rechts an und berechne den Flächeninhalt dieses Parallelogramms:',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        'Flächeninhalt des Parallelogramms = Grundseite × Höhe = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, 'Schau dir die Abbildung an und berechne den Flächeninhalt des Parallelogramms (unterscheide genau zwischen Höhe und schräger Seite):',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        'Die Höhe muss senkrecht auf der Grundseite stehen, also ist die Höhe ' + h + ' cm(' + slant + ' cm ist die schräge Seite), Flächeninhalt = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Eine parallelogrammförmige Wiese hat eine Grundseite von ' + b + ' m und eine zugehörige Höhe von ' + h + ' m. Wie groß ist der Flächeninhalt der Wiese in m²?',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        'Flächeninhalt = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, 'Schneidet man entlang der Höhe eines Parallelogramms ein Dreieck ab und verschiebt es auf die andere Seite, entsteht ein Rechteck. Wofür steht die „Breite“ dieses Rechtecks beim ursprünglichen Parallelogramm?',
        'Höhe', ['Schräge Seite', 'Grundseite', 'Halber Umfang'],
        'Nach dem Zerlegen und Zusammensetzen gilt: Länge des Rechtecks = Grundseite des Parallelogramms, Breite des Rechtecks = Höhe des Parallelogramms; der Flächeninhalt bleibt gleich.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Der Flächeninhalt eines Parallelogramms beträgt ' + area + ' cm², die Grundseite ist ' + b + ' cm lang. Wie lang ist die zugehörige Höhe in cm?',
        h + ' Zentimeter', [(h * 2) + ' Zentimeter', (area - b) + ' Zentimeter', (h + 2) + ' Zentimeter'],
        'Höhe = Flächeninhalt ÷ Grundseite = ' + area + ' ÷ ' + b + ' = ' + h + ' Zentimeter.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'Der Flächeninhalt eines Parallelogramms beträgt ' + area + ' cm², die Höhe beträgt ' + h + ' cm. Wie lang ist seine Grundseite in cm?',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        'Grundseite = Flächeninhalt ÷ Höhe = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, 'Die Grundseite eines Parallelogramms ist ' + b + ' cm, die Höhe ist ' + h + ' cm. Wie groß ist der Flächeninhalt in cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        'Flächeninhalt = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, 'Wie viele senkrechte Höhen kann man in einem Parallelogramm zu demselben Paar paralleler Seiten einzeichnen?',
        'Unendlich viele', ['Nur 1', 'Nur 2', 'Nur 4'],
        'Der senkrechte Abstand zwischen zwei parallelen Gegenseiten ist überall gleich, daher lassen sich unendlich viele gleich lange Höhen einzeichnen.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, 'Welche der folgenden Aussagen ist nach der Definition der Figurenklassifikation in der Grundschulmathematik „richtig“?',
        'Alle Rechtecke und Quadrate gehören zu den Parallelogrammen',
        ['Quadrate gehören nicht zu den Parallelogrammen', 'Alle Parallelogramme sind Rechtecke', 'Das Trapez gehört zu den Parallelogrammen'],
        'Sobald zwei Paare gegenüberliegender Seiten parallel sind, handelt es sich um ein Parallelogramm. Daher gehören Quadrat, Rechteck und Raute alle zu den Parallelogrammen.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, 'Parallelogramm A und Parallelogramm B haben beide eine Grundseite von ' + b + ' cm und beide eine Höhe von ' + h + ' cm, aber A ist stärker geneigt als B. Welches hat den größeren Flächeninhalt?',
        'Beide haben den gleichen Flächeninhalt', ['A hat den größeren Flächeninhalt', 'B hat den größeren Flächeninhalt', 'Nicht vergleichbar'],
        'Der Flächeninhalt eines Parallelogramms hängt nur von der Grundseite und der Höhe ab (gleiche Grundseite und gleiche Höhe ergeben immer den gleichen Flächeninhalt), unabhängig von der Neigung.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, '2 gleich große parallelogrammförmige Bodenfliesen mit Grundseite ' + b + ' cm und der Höhe ' + h + ' cm werden ohne Überlappung aneinandergelegt. Wie groß ist der gesamte Flächeninhalt in cm²?',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        'Flächeninhalt einer Fliese = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm²; Gesamtflächeninhalt von zwei Fliesen = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, 'Der Flächeninhalt eines Parallelogramms beträgt ' + area + ' cm². Wenn man sowohl seine Grundseite als auch seine Höhe verdoppelt, wie groß ist der neue Flächeninhalt in cm²?',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        'Neuer Flächeninhalt = (Grundseite × 2) × (Höhe × 2) = alter Flächeninhalt × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, 'Eine Grundseite eines Parallelogramms ist ' + b1 + ' cm lang, die zugehörige Höhe beträgt ' + h1 + ' cm; die andere Seite (als Grundseite) ist ' + b2 + ' cm lang. Wie lang ist dann die zugehörige Höhe auf diese ' + b2 + ' cm lange Grundseite in cm?',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        'Derselbe Flächeninhalt beim Parallelogramm: Flächeninhalt = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm²; andere Höhe = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Zuordnung der beiden Grundseiten und Höhen verwechselt' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'Ein beweglicher rechteckiger Rahmen aus Trinkhalmen wird leicht schräg verschoben, sodass ein Parallelogramm entsteht. Wie verändern sich sein „Umfang“ und sein „Flächeninhalt“?',
        'Umfang bleibt gleich, Flächeninhalt wird kleiner', ['Umfang bleibt gleich, Flächeninhalt bleibt gleich', 'Umfang wird größer, Flächeninhalt wird kleiner', 'Umfang wird kleiner, Flächeninhalt wird kleiner'],
        'Die Länge der 4 Trinkhalme ändert sich nicht, daher bleibt der Umfang gleich; durch das Verschieben wird jedoch die senkrechte Höhe kleiner, also wird auch der Flächeninhalt kleiner!',
        { mode: 'mc', trap: 'Beim Verschieben des Rahmens fälschlicherweise angenommen, der Flächeninhalt bleibe gleich' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, 'Ein parallelogrammförmiges Holzbrett hat eine Grundseite von ' + bM + ' m und eine Höhe von ' + hCm + ' cm breit. Wie groß ist sein Flächeninhalt in cm²?',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        'Zuerst Einheiten umrechnen: ' + bM + ' Meter = ' + Math.round(bM * 100) + ' cm; Flächeninhalt = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Meter und Zentimeter ohne Umrechnung direkt multipliziert' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, 'Der Umfang eines Parallelogramms beträgt ' + perim + ' cm, eine der schrägen Seiten ist ' + slant + ' cm lang und die Höhe auf die Grundseite beträgt ' + h + ' cm. Berechne seinen Flächeninhalt:',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        'Zuerst die Grundseite aus dem Umfang berechnen: Grundseite = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm; Flächeninhalt = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Grundseite aus dem Umfang zurückrechnen' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, 'Schau dir die Abbildung an und berechne den „Umfang“ dieses Parallelogramms (achte darauf, nicht versehentlich die Höhe zu verwenden!):',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        'Der Umfang ist die Summe der vier äußeren Seiten: (' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (die gestrichelte Linie von ' + h + ' cm ist die innere Höhe und zählt nicht zum Umfang).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: 'Bei der Umfangsberechnung fälschlicherweise die innere Höhe verwendet' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, 'Im Park gibt es ein parallelogrammförmiges Blumenbeet mit der Grundseite ' + b + ' m, Höhe ' + h + ' m. Pro Quadratmeter können ' + rate + ' Tulpen gepflanzt werden. Wie viele Tulpen können insgesamt auf diesem Beet gepflanzt werden?',
        cost + ' Sonnenblumen', [(area + rate) + ' Sonnenblumen', Math.round(cost / 2) + ' Sonnenblumen', ((b + h) * 2 * rate) + ' Sonnenblumen'],
        'Flächeninhalt des Beets = ' + b + ' × ' + h + ' = ' + area + ' m²; Gesamtzahl = ' + area + ' × ' + rate + ' = ' + cost + ' Tulpen.',
        { mode: 'fill', trap: 'Verwechslung von Flächeninhalt und Umfang bei Textaufgaben' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Eine rechteckige Rasenfläche hat die Länge ' + L + ' Meter lang und ' + W + ' m; durch die Mitte verläuft ein ' + roadW + ' m breiter parallelogrammförmiger Weg (von oben nach unten durchgehend). Wie groß ist der Flächeninhalt der verbleibenden Rasenfläche in Quadratmetern?',
        grass + ' Quadratmeter', [(L * W) + ' Quadratmeter', ((L - roadW) * (W - roadW)) + ' Quadratmeter', (L * W - roadW) + ' Quadratmeter'],
        'Grundseite des Weges = ' + roadW + ' m, Höhe = ' + W + ' m, Flächeninhalt = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m²; verbleibende Rasenfläche = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' Quadratmeter.',
        { mode: 'word', trap: 'Durchgehendes Weg-Problem (Verschiebungsmethode)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Aus einem parallelogrammförmigen Tonpapier mit Grundseite ' + b1 + ' cm und Höhe ' + h + ' cm wird ein kleines Parallelogramm mit gleicher Höhe und Grundseite ' + b2 + ' cm ausgeschnitten. Wie groß ist der Flächeninhalt des verbleibenden Teils in Quadratzentimetern? (Rechenweg mit Klammern erforderlich)',
        diff + ' Quadratzentimeter', [(b1 * h) + ' Quadratzentimeter', ((b1 + b2) * h) + ' Quadratzentimeter', Math.round(diff / 2) + ' Quadratzentimeter'],
        'Rechnung: (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' Quadratzentimeter.',
        { mode: 'word', trap: 'Klammern zur Vereinfachung der Rechnung verwenden' });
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
      return H.mkQ(1, 'Betrachte die Abbildung und berechne den Flächeninhalt dieses spitzwinkligen Dreiecks:',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        'Flächeninhalt des Dreiecks = Grundseite × Höhe ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm² (Denke daran, durch 2 zu teilen!).',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, 'Betrachte die Abbildung und berechne den Flächeninhalt dieses rechtwinkligen Dreiecks:',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        'Bei einem rechtwinkligen Dreieck sind die beiden Katheten gegenseitig Grundseite und Höhe (' + t[2] + ' cm ist die schräge Seite), Flächeninhalt = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Betrachte die Abbildung: Die Höhe dieses stumpfwinkligen Dreiecks ist außerhalb gezeichnet. Berechne seinen Flächeninhalt:',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        'Ob die Höhe innerhalb des Dreiecks oder auf der äußeren Verlängerung liegt, die Formel bleibt Grundseite × Höhe ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, 'Welche Figur entsteht immer, wenn man zwei „deckungsgleiche“ Dreiecke zusammensetzt, um daraus die Flächenformel des Dreiecks herzuleiten?',
        'Parallelogramm', ['Quadrat', 'Trapez', 'Kreis'],
        'Zwei beliebige kongruente Dreiecke ergeben gedreht und zusammengesetzt ein Parallelogramm mit gleicher Grundseite und Höhe; daher gilt: Dreiecksfläche = Parallelogrammfläche ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Betrachte die Abbildung und berechne den Flächeninhalt des Dreiecks (achte darauf, die senkrechte Höhe zu wählen):',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        'Die zur Grundseite ' + b + ' cm senkrechte Höhe beträgt ' + h + ' cm, Flächeninhalt = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, 'Ein Dreieck hat eine Grundseite von ' + b + ' cm und eine Höhe von ' + h + ' cm breit. Wie groß ist sein Flächeninhalt in cm²?',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        'Flächeninhalt = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, 'Ein gleichschenklig-rechtwinkliges Halstuch hat zwei Katheten von jeweils ' + s + ' cm breit. Wie groß ist sein Flächeninhalt in cm²?',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        'Flächeninhalt = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'Der Flächeninhalt eines Parallelogramms beträgt ' + pa + ' cm². Wie groß ist der Flächeninhalt eines Dreiecks mit „gleicher Grundseite und gleicher Höhe“ in cm²?',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        'Ein Dreieck mit gleicher Grundseite und gleicher Höhe hat den halben Flächeninhalt des Parallelogramms: ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, 'Der Flächeninhalt eines Dreiecks beträgt ' + ta + ' m². Wie groß ist der Flächeninhalt eines Parallelogramms mit gleicher Grundseite und gleicher Höhe in m²?',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        'Ein Parallelogramm mit gleicher Grundseite und gleicher Höhe hat den doppelten Flächeninhalt des Dreiecks: ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, 'Wie viele verschiedene Höhen hat jedes Dreieck insgesamt (passend zu den drei Grundseiten)?',
        '3 Seiten', ['1', '2', 'Unendlich viele'],
        'Ein Dreieck hat 3 Seiten; zu jeder Seite als Grundseite gehört genau 1 Höhe, also gibt es insgesamt 3 Höhen.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, 'Welche Aussage ist gemäß der Geometrie-Klassifikation der Hongkonger Grundschulmathematik „richtig“?',
        'Alle gleichseitigen Dreiecke gehören zu den gleichschenkligen Dreiecken',
        ['Gleichseitige Dreiecke gehören nicht zu den gleichschenkligen Dreiecken', 'Ein rechtwinkliges Dreieck hat immer zwei Höhen außerhalb.', 'Ein stumpfwinkliges Dreieck hat keine Höhe.'],
        'Ein gleichschenkliges Dreieck ist definiert als „mindestens zwei gleich lange Seiten“. Da ein gleichseitiges Dreieck drei gleich lange Seiten hat, gehört es immer zu den gleichschenkligen Dreiecken.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, 'Für das Schulfest sollen ' + n + ' gleiche dreieckige Wimpel gebastelt werden. Jeder Wimpel hat eine Grundseite von ' + b + ' cm und der Höhe ' + h + ' cm. Wie viel Stoff wird insgesamt benötigt (in cm²)?',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        'Flächeninhalt pro Wimpel = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' Wimpel benötigen insgesamt ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Der Flächeninhalt eines Dreiecks beträgt ' + area + ' cm², die Grundseite beträgt ' + b + ' cm. Wie groß ist die Höhe in cm? (Achtung: Nicht vergessen, mit 2 zu multiplizieren!)',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        'Höhe = Flächeninhalt × 2 ÷ Grundseite = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm (Häufigster Fehler: vergessen, zuerst mit 2 zu multiplizieren!).',
        { mode: 'fill', trap: 'Beim Rückrechnen der Dreieckshöhe vergessen, zuerst mit 2 zu multiplizieren' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Der Flächeninhalt eines dreieckigen Blumenbeets beträgt ' + area + ' m², die Höhe beträgt ' + h + ' m. Wie lang ist seine Grundseite in m?',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        'Grundseite = Flächeninhalt × 2 ÷ Höhe = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: 'Beim Rückrechnen der Dreiecksgrundseite vergessen, zuerst mit 2 zu multiplizieren' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, 'Zwischen zwei parallelen Linien im Abstand von ' + h + ' cm werden zwei Dreiecke mit jeweils einer Grundseite von ' + b + ' cm gezeichnet (eines spitzwinklig, eines stumpfwinklig). Wie groß ist der Unterschied zwischen den Flächeninhalten dieser beiden Dreiecke in cm²?',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        'Der Abstand zwischen zwei Parallelen ist überall gleich. Beide Dreiecke haben „gleiche Grundseite und gleiche Höhe“, ihr Flächeninhalt beträgt jeweils ' + area + ' cm², der Unterschied beträgt also 0 cm²!',
        { mode: 'mc', trap: 'Gleicher Flächeninhalt bei gleicher Grundseite und Höhe zwischen Parallelen' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, 'Aus einem rechteckigen Zeichenblatt mit einer Länge von ' + L + ' cm lang und ' + W + ' cm wird ein möglichst großes Dreieck ausgeschnitten. Wie groß ist der Flächeninhalt dieses Dreiecks in cm²?',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'Das größte Dreieck hat die Länge des Rechtecks als Grundseite und die Breite als Höhe; sein Flächeninhalt ist genau die Hälfte des Rechtecks: ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Größtes Dreieck im Rechteck hat den halben Flächeninhalt' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, 'Die beiden Katheten eines rechtwinkligen Dreiecks betragen ' + t[0] + ' cm und ' + t[1] + ' cm, die Hypotenuse ist ' + t[2] + ' cm lang. Wie groß ist die senkrechte Höhe auf diese Hypotenuse in cm?',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'Zuerst den Flächeninhalt aus den beiden Katheten berechnen = ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm²; Höhe auf die Hypotenuse = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: 'Höhe auf die Hypotenuse mithilfe der Flächengleichheit bestimmen' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, 'Die Grundseite eines dreieckigen Hinweisschilds beträgt ' + bM + ' m, die Höhe beträgt ' + hCm + ' cm breit. Wie groß ist sein Flächeninhalt in cm²?',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' Meter = ' + Math.round(bM * 100) + ' cm; Flächeninhalt = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Doppelfalle: Einheitenumrechnung und Teilen durch 2' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Aus einem rechteckigen Stück Stoff mit einer Länge von ' + L + ' cm lang und ' + W + ' cm sollen gleichschenklig-rechtwinklige Fähnchen mit Katheten von jeweils ' + side + ' cm ausgeschnitten werden (Reste dürfen nicht zusammengeklebt werden). Wie viele Fähnchen können höchstens ausgeschnitten werden?',
        maxFlags + ' Stück', [(nx * ny) + ' Stück', Math.floor((L * W) / ((side * side) / 2)) + ' Stück', (maxFlags + 2) + ' Stück'],
        'Jeweils 2 Fähnchen ergeben zusammen 1 Quadrat mit der Seitenlänge ' + side + ' cm! Entlang der Länge passen ' + L + ' ÷ ' + side + ' = ' + nx + ' Quadrate (10 cm Rest reichen nicht), entlang der Breite passen ' + W + ' ÷ ' + side + ' = ' + ny + ' Quadrate (8 cm Rest reichen nicht), also insgesamt ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' Quadrate, das entspricht ' + (nx * ny) + ' × 2 = ' + maxFlags + ' Fähnchen (nicht durch die Gesamtfläche teilen!).',
        { mode: 'word', trap: 'Zuschneiden ohne Reststück-Zusammenfügen (erst zu Quadraten paaren, dann pro Seite abrunden)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Von einem quadratischen Bastelpapier mit der Seitenlänge ' + S + ' cm wird an einer Ecke entlang der Mittelpunkte zweier benachbarter Seiten ein rechtwinkliges Dreieck abgeschnitten. Wie groß ist der Flächeninhalt des restlichen Papiers in Quadratzentimetern?',
        rem + ' Quadratzentimeter', [(S * S - cut * cut) + ' Quadratzentimeter', triArea + ' Quadratzentimeter', (S * S - S) + ' Quadratzentimeter'],
        'Flächeninhalt des Quadrats = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm²; die beiden Katheten des abgeschnittenen Dreiecks betragen jeweils ' + S + ' ÷ 2 = ' + cut + ' cm, Flächeninhalt = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm²; Rest = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' Quadratzentimeter.',
        { mode: 'word', trap: 'Katheten des abgeschnittenen Eckdreiecks sind jeweils die Hälfte (Mittelpunkt)' });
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
      return H.mkQ(1, 'Betrachte die Abbildung und berechne den Flächeninhalt dieses Trapezes:',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        'Flächeninhalt des Trapezes = (obere Grundseite + untere Grundseite) × Höhe ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Betrachte die Abbildung und berechne den Flächeninhalt des Trapezes (unterscheide sorgfältig zwischen Höhe und schräger Seite):',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        'Die Höhe steht senkrecht auf den Grundseiten und beträgt ' + h + ' cm (nicht die schräge Seite von ' + slant + ' cm), Flächeninhalt = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Bei einem rechtwinkligen Trapez beträgt die obere Grundseite ' + top + ' m, die untere Grundseite ' + bot + ' m und der senkrechte Schenkel ' + h + ' m. Wie groß ist sein Flächeninhalt in Quadratmetern?',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        'Bei einem rechtwinkligen Trapez ist der zu den Grundseiten senkrechte Schenkel die Höhe: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, 'Legt man zwei deckungsgleiche Trapeze umgedreht aneinander, entsteht ein Parallelogramm. Welcher Größe des ursprünglichen Trapezes entspricht die „Grundseite“ dieses Parallelogramms?',
        'Summe aus oberer und unterer Grundseite', ['Differenz aus unterer und oberer Grundseite', 'Produkt aus oberer und unterer Grundseite', 'Nur die untere Grundseite'],
        'Nach dem umgedrehten Zusammenlegen gilt: Grundseite des Parallelogramms = obere Grundseite + untere Grundseite des Trapezes, die Höhe bleibt gleich. Daher gilt für ein Trapez: Flächeninhalt = (obere Grundseite + untere Grundseite) × Höhe ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'Bei einem Trapez beträgt die Summe aus oberer und unterer Grundseite ' + sum + ' cm und die Höhe beträgt ' + h + ' cm breit. Wie groß ist sein Flächeninhalt in cm²?',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        'Setze „obere Grundseite + untere Grundseite“ direkt als Ganzes ein: ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, 'Ein Trapez hat eine obere Grundseite von ' + top + ' cm, unterer Grundseite ' + bot + ' cm und der Höhe ' + h + ' cm. Wie groß ist der Flächeninhalt in cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, 'Ein hausförmiges Schild besteht unten aus einem Rechteck (Länge ' + w + ' cm und der Höhe ' + hRect + ' cm) und oben aus einem dreieckigen Dach (Grundseite ' + w + ' cm und der Höhe ' + hRoof + ' cm). Wie groß ist der Gesamtflächeninhalt in cm²?',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        'Zerlegungsmethode: Rechteck ' + (w * hRect) + ' + Dreieck ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'Aus einem rechteckigen Blatt (Länge ' + bigL + ' cm lang und ' + bigW + ' cm großen rechteckigen Tonkarton wird an einer Ecke ein kleines Rechteck mit Länge ' + cutL + ' cm lang und ' + cutW + ' cm ausgeschnitten. Wie groß ist der Flächeninhalt des verbleibenden L-förmigen Kartons in cm²?',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        'Ergänzungsmethode: großes Rechteck - ausgeschnittenes kleines Rechteck = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, 'Ein großes Quadrat hat die Seitenlänge ' + big + ' cm. Genau in der Mitte wird ein kleines Quadrat mit der Seitenlänge ' + sm + ' cm herausgeschnitten. Wie groß ist der Flächeninhalt des verbleibenden Rahmens in cm²?',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'Flächeninhalt des Rahmens = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Ein Trapez liegt seitlich; die beiden zueinander parallelen linken und rechten Grundseiten sind ' + top + ' cm und ' + bot + ' cm lang, und der waagerechte Abstand zwischen den beiden parallelen Seiten beträgt ' + h + ' cm. Wie groß ist sein Flächeninhalt in cm²?',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        'Nur das Paar paralleler Seiten bildet die beiden Grundseiten, und der senkrechte Abstand zwischen ihnen ist die Höhe: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'Ein Sechseck wird aus zwei gleichen Trapezen entlang ihrer unteren Grundseite zusammengesetzt; bei jedem Trapez beträgt die obere Grundseite ' + top + ' cm, unterer Grundseite ' + bot + ' cm und der Höhe ' + h + ' cm. Wie groß ist der Gesamtflächeninhalt des Sechsecks in cm²?',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        'Summe der Flächeninhalte der beiden gleichen Trapeze = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, 'Welche Eigenschaft hat ein Trapez nach der Definition des Hongkonger Grundschul-Mathematiklehrplans?',
        'Es hat nur ein Paar paralleler Gegenseiten', ['Es hat zwei Paare paralleler Gegenseiten', 'Alle vier Seiten müssen gleich lang sein', 'Es muss zwei rechte Winkel haben'],
        'Im Hongkonger Lehrplan ist ein Trapez ein Viereck mit „genau einem Paar paralleler Gegenseiten“ (Parallelogramme zählen nicht als Trapeze).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Der Flächeninhalt eines Trapezes beträgt ' + area + ' cm², die obere Grundseite beträgt ' + top + ' cm und die untere Grundseite beträgt ' + bot + ' cm. Wie groß ist seine Höhe in cm?',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        'Höhe = Flächeninhalt × 2 ÷ (obere Grundseite + untere Grundseite) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: 'Beim Rückwärtsrechnen der Trapezhöhe vergessen, zuerst mit 2 zu multiplizieren' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Der Flächeninhalt eines Trapezes beträgt ' + area + ' cm², die Höhe beträgt ' + h + ' cm und die untere Grundseite beträgt ' + bot + ' cm. Wie lang ist die obere Grundseite in cm?',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        'Obere Grundseite + untere Grundseite = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm; obere Grundseite = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: 'Beim Rückwärtsrechnen der oberen Grundseite vergessen, die untere abzuziehen oder mit 2 zu multiplizieren' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'Herr Weber verwendet einen ' + fence + ' m langen Zaun, um an einer Mauer einen rechtwinklig-trapezförmigen Gemüsegarten einzuzäunen (an der Mauerseite wird kein Zaun benötigt; die zur Mauer senkrechte Seite ist die Höhe mit ' + h + ' m). Wie groß ist der Flächeninhalt des Gemüsegartens in Quadratmetern?',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        'Obere + untere Grundseite = Gesamtlänge des Zauns - Höhe = ' + fence + ' − ' + h + ' = ' + sumBases + ' m; Flächeninhalt = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: 'Beim Zaun an der Mauer muss man die obere und untere Grundseite nicht einzeln kennen' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, 'Aus einem Trapez mit der oberen Grundseite ' + top + ' cm, unterer Grundseite ' + bot + ' cm und der Höhe ' + h + ' cm wird das größtmögliche Parallelogramm ausgeschnitten. Wie groß ist der Flächeninhalt des restlichen Teils in cm²?',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        'Grundseite des größten Parallelogramms = obere Grundseite ' + top + ' cm, der Rest ist ein Dreieck (Grundseite ' + (bot - top) + ' cm und der Höhe ' + h + ' cm), Flächeninhalt = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: 'Beim Ausschneiden des größten Parallelogramms aus einem Trapez bleibt ein Dreieck übrig' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, 'Ein Holzwerk stapelt Baumstämme trapezförmig: In der obersten Reihe liegen ' + top + ' Stämme, in jeder darunterliegenden Reihe 1 Stamm mehr als in der darüber, in der untersten Reihe ' + bot + ' Stämme und insgesamt sind es ' + layers + ' Reihen. Wie viele Baumstämme sind es insgesamt?',
        tot + ' Seiten', [((top + bot) * layers) + ' Seiten', (((top + bot) * (layers - 1)) / 2) + ' Seiten', (tot + layers) + ' Seiten'],
        'Gesamtanzahl = (oberste Reihe + unterste Reihe) × Reihenanzahl ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' Beine.',
        { mode: 'fill', trap: 'Bei gestapelten Baumstämmen wird die Reihenanzahl leicht fälschlich als unterste minus oberste berechnet' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, 'Zwei Quadrate mit den Seitenlängen ' + s1 + ' cm und ' + s2 + ' cm: Zwei quadratische Blätter liegen flach und überlappen sich teilweise. Der Flächeninhalt der Überlappung beträgt ' + ov + ' cm². Welchen Flächeninhalt des Tisches bedecken sie zusammen in cm²?',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'Bedeckte Fläche = Summe beider Quadrate - Überlappungsfläche (nur 1-mal abziehen) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: 'Bei überlappenden Figuren die Überlappungsfläche zu oft oder gar nicht abgezogen' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Ein Hinweispfeil besteht aus einem rechteckigen Pfeilschaft (Länge ' + bodyL + ' cm lang und ' + bodyW + ' cm) und einer gleichschenklig-dreieckigen Pfeilspitze (Grundseite ' + headBase + ' cm und der Höhe ' + headH + ' cm), die ohne Überlappung zusammengesetzt sind. Berechne den Flächeninhalt des gesamten Pfeils:',
        ans + ' Quadratzentimeter', [(bodyL * bodyW + headBase * headH) + ' Quadratzentimeter', (bodyL * headBase) + ' Quadratzentimeter', (ans - bodyW) + ' Quadratzentimeter'],
        'Rechteckiger Pfeilschaft = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm²; dreieckige Pfeilspitze = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm²; Gesamtflächeninhalt = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' Quadratzentimeter.',
        { mode: 'word', trap: 'Nach dem Zerlegen einer zusammengesetzten Figur beim Dreieck vergessen, durch 2 zu teilen' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Aus einem rechteckigen Karton ( ' + L + ' cm lang und ' + W + ' cm großen rechteckigen Plakat wird ein Trapez mit der oberen Grundseite ' + top + ' cm, unterer Grundseite ' + bot + ' cm und der Höhe ' + W + ' cm ausgeschnitten. Wie groß ist der Gesamtflächeninhalt des übrig gebliebenen Restpapiers in Quadratzentimetern?',
        leftA + ' Quadratzentimeter', [trapA + ' Quadratzentimeter', (L * W - (top + bot) * W) + ' Quadratzentimeter', (leftA + 10) + ' Quadratzentimeter'],
        'Flächeninhalt des Rechtecks = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²; Flächeninhalt des Trapezes = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm²; Rest = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' Quadratzentimeter.',
        { mode: 'word', trap: 'Gefragt ist das übrig gebliebene Restpapier, nicht das ausgeschnittene Trapez' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, 'Welche Kantenlänge hat ein Würfelbaustein, dessen Volumen genau 1 Kubikzentimeter (1 cm³) beträgt?',
        '1 Zentimeter', ['1 m', '10 Zentimeter', '1 Millimeter'],
        '1 cm × 1 cm × 1 cm = 1 cm³, also beträgt die Kantenlänge 1 Zentimeter.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, 'Wie groß ist das Volumen eines großen würfelförmigen Containers mit 1 Meter Kantenlänge?',
        '1 Kubikmeter (1 m³)', ['1 Quadratmeter (1 m²)', '100 Kubikzentimeter (100 cm³)', '1000 Kubikzentimeter (1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³ (Volumeneinheiten sind Kubikeinheiten, keine Quadrateinheiten).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['der Rauminhalt eines Klassenzimmers', 'Kubikmeter (m³)', 'Kubikzentimeter (cm³)', 'Quadratmeter (m²)', 'Zentimeter (cm)'],
        ['das Volumen eines Radiergummis', 'Kubikzentimeter (cm³)', 'Kubikmeter (m³)', 'Quadratzentimeter (cm²)', 'Millimeter (mm)'],
        ['das Volumen eines Doppeldeckerbusses', 'Kubikmeter (m³)', 'Kubikzentimeter (cm³)', 'Quadratmeter (m²)', 'Kilometer (km)'],
        ['das Volumen eines Getränkekartons', 'Kubikzentimeter (cm³)', 'Kubikmeter (m³)', 'Quadratzentimeter (cm²)', 'Meter (m)']
      ]);
      return H.mkQ(1, 'Zum Messen von „ ' + pack[0] + ' “, welche der folgenden Einheiten passt am besten?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Für große Räume/Objekte (Klassenzimmer, Bus, Container) verwendet man Kubikmeter (m³); für kleine Gegenstände (Radiergummi, Federmäppchen, Getränkekarton) Kubikzentimeter (cm³).', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, 'Aus kleinen Würfeln mit je 1 cm³ Volumen wird ein Körper gebaut: Die untere Schicht hat ' + l1 + ' Würfel, die obere Schicht hat ' + l2 + ' Würfel. Wie groß ist das Volumen dieses Körpers in cm³?',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        'Schichtweise addieren: ' + l1 + ' + ' + l2 + ' = ' + tot + ' Würfel = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, 'Ein dreischichtiger Körper aus 1-cm³-Würfeln hat von unten nach oben in den einzelnen Schichten ' + l1 + ' Würfel, ' + l2 + ' Würfel und ' + l3 + ' Würfel. Wie groß ist das Gesamtvolumen in cm³?',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        'Gesamtvolumen = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' und ' + p[1] + ' haben jeweils ' + n + ' Würfel zu je 1 cm³ verwendet. ' + p[0] + ' baut einen Quader, ' + p[1] + ' baut eine Treppenform. Wessen Körper hat das größere Volumen?',
        'Gleich groß, beide haben ' + n + ' cm³', [p[0] + ' hat das größere Volumen', p[1] + ' hat das größere Volumen', 'Nicht vergleichbar'],
        'Solange gleich viele 1-cm³-Würfel ohne Überlappung verwendet werden, ist das Volumen unabhängig von der Anordnung immer ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, 'Einen Quader aus 1-cm³-Würfeln bauen: In jeder Reihe liegen ' + r + ' Würfel, angeordnet in ' + c + ' Reihen pro Schicht, insgesamt übereinander ' + h + ' Schichten. Wie groß ist das Volumen in cm³?',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        'Pro Schicht sind es ' + r + ' × ' + c + ' = ' + (r * c) + ' Würfel, bei insgesamt ' + h + ' Schichten = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, 'Jeder kleine Würfelbaustein hat ein Volumen von 8 cm³. Wie groß ist das Gesamtvolumen eines Körpers aus ' + n + ' solchen Würfeln in cm³?',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        'Gesamtvolumen = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, 'Jetzt ' + cur + ' kleine 1-cm³-Würfel. Wie viele Würfel müssen mindestens noch dazukommen, um einen massiven großen Würfel mit der Kantenlänge ' + side + ' cm zu bauen?',
        need + ' Punkte', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' Punkte', full + ' Punkte', (need + 2) + ' Punkte'],
        'Ein Würfel mit Kantenlänge ' + side + ' cm benötigt insgesamt ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' Würfel, es fehlen noch ' + full + ' − ' + cur + ' = ' + need + ' Punkte.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, 'Körper A besteht aus ' + v1 + ' 1-cm³-Würfeln, Körper B besteht aus ' + v2 + ' 1-cm³-Würfeln. Um wie viele cm³ ist das Volumen von B größer als das von A?',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'Unterschied = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, 'Ein massives Prisma besteht in jeder Schicht aus ' + layer + ' 1-cm³-Würfeln und hat insgesamt ' + h + ' Schichten. Wie groß ist das Gesamtvolumen in cm³?',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        'Gesamtvolumen = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, 'Welche der folgenden Aussagen beschreibt das „Volumen“ eines Gegenstands?',
        'die Größe des Raums, den das Buch einnimmt', ['die Größe des Buchdeckels', 'die Gesamtlänge der vier Seiten des Buchdeckels', 'das Gewicht des Buches'],
        'Die Größe des Raums, den ein Körper einnimmt, nennt man „Volumen“; die Oberflächengröße ist der Flächeninhalt, die äußere Gesamtlänge ist der Umfang.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' Kubikmeter (' + m3 + ' m³) entsprechen wie vielen Kubikzentimetern (cm³)? (Achtung: Die Umrechnungszahl ist nicht 100!)',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm, daher 1 m³ = 100 × 100 × 100 = 1,000,000 cm³; ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Bei der Umrechnung von m³ in cm³ fälschlich Faktor 100 oder 1000 verwendet' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, 'Ein zweischichtiger massiver Körper besteht aus 1-cm³-Würfeln (keine schwebenden Würfel): In der oberen Schicht liegen ' + top + ' Würfel; von oben betrachtet sind in der unteren Schicht noch ' + visibleBase + ' nicht von der oberen Schicht verdeckte Würfel sichtbar. Wie groß ist das Gesamtvolumen in cm³?',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        'Direkt unter den ' + top + ' Würfeln der oberen Schicht müssen ' + top + ' Würfel der unteren Schicht liegen! Die untere Schicht hat also insgesamt ' + visibleBase + ' + ' + top + ' = ' + base + ' Würfel, Gesamtvolumen = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Die von der oberen Schicht verdeckten Würfel in der unteren Schicht vergessen zu zählen' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, 'Ein 4×4× ' + Hh + ' (Einheit: cm) großer Quaderblock, aus dessen Mitte von oben bis unten ein durchgehendes 2×2× ' + Hh + ' großes quadratisches Loch herausgeschnitten wird. Wie groß ist das Restvolumen in cm³?',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        'Gesamtkörper = 4 × 4 × ' + Hh + ' = ' + full + ' cm³; ausgeschnitten = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³; Rest = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Beim durchgehenden Hohlraum vergessen, mit der Höhe/Schichtanzahl zu multiplizieren' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, 'Aus 1-cm³-Würfeln wird eine massive 3-stufige Treppe gebaut: Jede Stufe ist ' + w + ' Würfel breit; die 1. Stufe ist 1 Würfel hoch, die 2. Stufe 2 Würfel und die 3. Stufe 3 Würfel. Wie groß ist das Gesamtvolumen in cm³?',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        'Jede seitliche Scheibe hat 1 + 2 + 3 = 6 Würfel, insgesamt ist sie ' + w + ' Scheiben breit, Gesamtvolumen = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Die stützenden Würfel im Inneren der Treppenstufen vergessen zu zählen' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, 'Vergleiche „0.5 Kubikmeter“ und „50,000 Kubikzentimeter“. Welches Volumen ist größer?',
        '0.5 Kubikmeter ist größer', ['50,000 Kubikzentimeter ist größer', 'Beide sind gleich groß', 'Nicht vergleichbar'],
        '0.5 m³ = 0.5 × 1,000,000 = 500,000 cm³, das ist das 10-Fache von 50,000 cm³!',
        { mode: 'mc', trap: 'Fälschlich angenommen, 1 m³ = 100,000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, 'Aus ' + cnt + ' kleine Würfel mit „Kantenlänge 2 cm“ werden zu einem Körper zusammengesetzt. Wie groß ist das Gesamtvolumen dieses Körpers in cm³? (Achtung auf das Volumen jedes einzelnen Würfels!)',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        'Volumen eines Würfels mit Kantenlänge 2 cm = 2 × 2 × 2 = 8 cm³; Gesamtvolumen = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Volumen eines Würfels mit Kantenlänge 2 cm fälschlich als 2 oder 4 cm³ berechnet' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Mit Würfeln der Kantenlänge ' + side + ' cm wird auf einem 2×2-Raster in die Höhe gestapelt; die Anzahl der Würfel auf den vier Feldern beträgt jeweils ' + a + ' Würfel, ' + b + ' Würfel, ' + c + ' Würfel und ' + d + ' Würfel. Wie groß ist das Gesamtvolumen des gesamten Körpers in Kubikzentimetern?',
        ans + ' Kubikzentimeter', [sum + ' Kubikzentimeter', (sum * side) + ' Kubikzentimeter', (ans + unitVol) + ' Kubikzentimeter'],
        'Gesamtanzahl der Würfel = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' Würfel; Volumen pro Würfel = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³; Gesamtvolumen = ' + sum + ' × ' + unitVol + ' = ' + ans + ' Kubikzentimeter.',
        { mode: 'word', trap: 'Auf mehreren Feldern stapeln und mit dem Volumen eines Würfels multiplizieren' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Leon hat derzeit ' + have + ' Holzwürfel zu je 1 cm³ und möchte weitere Würfel dazukaufen, um einen massiven großen Würfel von 3 cm × 3 cm × 3 cm zu bauen. Wenn jeder Holzwürfel ' + price.toFixed(1) + ' Euro kostet, wie viele Euro muss er mindestens bezahlen?',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        'Der große Würfel benötigt 3 × 3 × 3 = 27 Würfel; dazukaufen muss er 27 - ' + have + ' = ' + need + ' Würfel; Kosten = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' €.',
        { mode: 'word', trap: 'Fehlende Würfel zum vollen Würfel berechnen und mit dem Stückpreis multiplizieren' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, 'Sieh dir die Abbildung an und berechne das Volumen dieses Quaders:',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        'Quadervolumen = Länge × Breite × Höhe = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, 'Eine würfelförmige Geschenkbox hat eine Kantenlänge von ' + s + ' cm. Wie groß ist ihr Volumen in cm³?',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        'Würfelvolumen = Kante × Kante × Kante = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³ (nicht mit der Oberfläche 6 × Kante² oder Kante × 3 verwechseln!).',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, 'Die Grundfläche eines quaderförmigen Wassertanks beträgt ' + baseA + ' cm², die Höhe beträgt ' + Hh + ' cm. Wie groß ist ihr Volumen in cm³?',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        'Volumen = Grundfläche × Höhe = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, 'Das Volumen einer quaderförmigen Holzkiste beträgt ' + vol + ' cm³, die Länge ist ' + L + ' cm und die Breite ist ' + W + ' cm. Wie groß ist seine Höhe in cm?',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        'Höhe = Volumen ÷ Länge ÷ Breite = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, 'Das Volumen eines quaderförmigen Bauklotzes beträgt ' + vol + ' cm³ und die Grundfläche ist ' + baseA + ' cm². Wie hoch ist er in cm?',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        'Höhe = Volumen ÷ Grundfläche = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, 'Das Volumen eines Würfels beträgt ' + vol + ' cm³. Wie lang ist seine Kante in cm?',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        'Weil ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ', also beträgt die Kantenlänge des Würfels ' + s + ' cm (Volumen nicht durch 3 teilen!).', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, 'Ein quaderförmiger Container hat die Länge ' + L + ' Meter lang und ' + W + ' m, Höhe ' + Hh + ' Meter. Wie groß ist sein Volumen in Kubikmetern?',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        'Volumen = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, 'Ein Quader hat die Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + Hh + ' cm. Berechne sein Volumen:',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        'Volumen = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, 'Der Flächeninhalt einer Fläche eines Würfels beträgt ' + faceA + ' cm². Wie groß ist sein Volumen in cm³?',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        'Weil ' + s + ' × ' + s + ' = ' + faceA + ', daher beträgt die Kantenlänge ' + s + ' cm; Volumen = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, 'Würfel A hat die Kantenlänge ' + s + ' cm, Quader B hat die Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + Hh + ' cm. Wie groß ist der Unterschied zwischen ihren Volumen in cm³?',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'A = 6 × 6 × 6 = 216 cm³; B = 8 × 5 × 5 = 200 cm³; Unterschied = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'Es werden 2 gleiche Ziegelsteine mit der Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + Hh + ' cm zusammengesetzt. Wie groß ist das Gesamtvolumen in cm³?',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        'Einzelvolumen = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³; zusammen für zwei Steine ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, 'Der Umfang der Grundfläche eines Würfels beträgt ' + perim + ' cm. Wie groß ist ihr Volumen in cm³?',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        'Seitenlänge = ' + perim + ' ÷ 4 = ' + s + ' cm; Volumen = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, 'Eine quaderförmige Schachtel hat innen die Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + Hh + ' cm. Wie viele Würfelklötze mit der Kantenlänge ' + s + ' cm passen höchstens hinein? (Die Klötze dürfen nicht zerschnitten werden.)',
        exact + ' Punkte', [wrong + ' Punkte', (nx * ny) + ' Punkte', (exact + nx) + ' Punkte'],
        'Man muss für jede Kante abrunden: entlang der Länge passen ' + nx + ' Stück (1 cm Rest), entlang der Breite passen ' + ny + ' Stück, entlang der Höhe passen ' + nz + ' Stück, höchstens also ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' Stück (nicht die Gesamtvolumen durcheinander teilen!).',
        { mode: 'fill', trap: 'Würfelklötze einfüllen: jede Kante einzeln abrunden' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, 'Wenn man die Kantenlänge eines Würfels auf das ' + k + ' -Fache vergrößert, auf das Wievielfache wächst dann sein Volumen?',
        mult + ' -mal', [k + ' -mal', (k * k) + ' -mal', (k * 6) + ' -mal'],
        'Neues Volumen = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³, also das ' + mult + ' -Fache!',
        { mode: 'mc', trap: 'Fehlschluss: Kantenlänge vervielfachen vergrößert das Volumen nur um Faktor k' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'Aus einem quaderförmigen Holzblock mit der Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + s + ' cm wird ein größtmöglicher Würfel herausgeschnitten. Wie groß ist das Volumen des restlichen Holzblocks in cm³?',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        'Die größte Würfelkante wird durch die kürzeste Kante begrenzt: ' + s + ' cm, Volumen = ' + s + '³ = ' + cube + ' cm³; Rest = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: 'Größte Würfelkante entspricht der kürzesten Kante' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, 'Ein quaderförmiger Holzpfosten hat die Länge ' + L_m + ' Meter lang und ' + W_cm + ' cm und Höhe ' + H_cm + ' Zentimeter. Wie groß ist sein Volumen in Kubikzentimetern?',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' Meter = ' + Math.round(L_m * 100) + ' Zentimeter; Volumen = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Unterschiedliche Einheiten der drei Quaderkanten nicht vereinheitlicht' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'Ein quaderförmiges Stück Knete mit der Länge ' + (L1 * scale) + ' cm lang und ' + W1 + ' cm und der Höhe ' + H1 + ' cm wird zu einem neuen Quader mit der Länge ' + (L2 * scale) + ' cm lang und ' + W2 + ' cm umgeformt. Wie groß ist die Höhe des neuen Quaders in cm?',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Volumen bleibt gleich = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³; neue Höhe = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Höhe aus gleichbleibendem Volumen zurückrechnen' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, 'Eine oben offene, dickwandige quaderförmige Holzkiste hat die Außenmaße Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + Hh + ' cm, und die Holzbretter sind ' + t + ' cm dick. Wie groß ist das innere Fassungsvermögen dieser Holzkiste in cm³?',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        'Innenlänge = ' + L + ' − 2 = ' + inL + ' cm, Innenbreite = ' + W + ' − 2 = ' + inW + ' cm; da sie oben offen ist, wird bei der Innenhöhe nur die Bodendicke 1-mal abgezogen: ' + Hh + ' − 1 = ' + inH + ' cm; Fassungsvermögen = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: 'Oben offene Kiste: bei der Höhe nur 1-fache Wandstärke abziehen' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Eine L-förmige massive Steinskulptur entsteht, indem man von einem großen Quader der Länge ' + bigL + ' cm lang und ' + bigW + ' cm und der Höhe ' + bigH + ' cm oben seitlich einen kleinen Quader der Länge ' + cutL + ' cm lang und ' + bigW + ' cm und der Höhe ' + cutH + ' cm wegschneidet. Berechne das Volumen der Steinskulptur:',
        ans + ' Kubikzentimeter', [(bigL * bigW * bigH) + ' Kubikzentimeter', (bigL * bigW * bigH + cutL * bigW * cutH) + ' Kubikzentimeter', (ans - cutL * cutH) + ' Kubikzentimeter'],
        'Ergänzungsmethode: großer Quader - weggeschnittener kleiner Quader = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' Kubikzentimeter.',
        { mode: 'word', trap: 'Zusammengesetzte Körper durch Ergänzen und Abziehen berechnen' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Ein Quader mit quadratischer Grundfläche wird in der Höhe um ' + dh + ' cm gekürzt und wird dadurch genau zu einem Würfel mit der Kantenlänge ' + s + ' cm. Wie groß war das Volumen des ursprünglichen Quaders in Kubikzentimetern?',
        origVol + ' Kubikzentimeter', [(s * s * s) + ' Kubikzentimeter', dVol + ' Kubikzentimeter', (origVol + s * s) + ' Kubikzentimeter'],
        'Die Kantenlängen der Grundfläche des ursprünglichen Quaders betragen beide ' + s + ' cm, ursprüngliche Höhe = ' + s + ' + ' + dh + ' = ' + origH + ' cm; ursprüngliches Volumen = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' Kubikzentimeter.',
        { mode: 'word', trap: 'Zuerst ursprüngliche Höhe bestimmen, dann ursprüngliches Volumen berechnen' });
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
      return H.mkQ(1, 'Betrachte das abgebildete Körpernetz des Würfels. Welche Fläche liegt nach dem Zusammenfalten der Fläche „ ' + letters[2] + ' “ gegenüber?',
        letters[4], [letters[0], letters[1], letters[3]],
        'In derselben geraden Reihe sind Flächen mit einem Feld Abstand gegenüber: „ ' + letters[2] + ' “ und „ ' + letters[4] + ' “ ist durch „ ' + letters[3] + ' “ getrennt und liegt daher gegenüber.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, 'Betrachte das abgebildete Würfelnetz. Welche Fläche liegt nach dem Zusammenfalten der Fläche „ ' + nums[0] + ' “ gegenüber?',
        nums[5], [nums[1], nums[2], nums[4]],
        'Beim 1-4-1-Würfelnetz liegen die beiden Flächen in der obersten und untersten Reihe (' + nums[0] + ' und ' + nums[5] + ') nach dem Zusammenfalten immer oben und unten einander gegenüber.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, 'Wie viele Flächen, Kanten und Ecken hat ein Würfel insgesamt?',
        '6 Flächen, 12 Kanten, 8 Ecken',
        ['6 Flächen, 8 Kanten, 12 Ecken', '8 Flächen, 12 Kanten, 6 Ecken', '6 Flächen, 12 Kanten, 6 Ecken'],
        'Sowohl Würfel als auch Quader haben 6 Flächen, 12 Kanten und 8 Ecken.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, 'Welche Aussage über die 6 Flächen eines Quaders ist „richtig“?',
        'Höchstens 2 gegenüberliegende Flächen können Quadrate sein, die anderen 4 Flächen sind Rechtecke',
        ['Alle 6 Flächen müssen verschieden große Rechtecke sein', 'Höchstens 1 Fläche darf ein Quadrat sein', 'Es kann genau 4 Quadrate und 2 Rechtecke geben'],
        'Ein Quader kann aus 6 Rechtecken bestehen oder aus 2 gegenüberliegenden Quadraten und 4 gleichen Rechtecken; bei 4 quadratischen Flächen entsteht zwingend ein Würfel (alle 6 Flächen sind Quadrate).', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, 'Um aus Draht ein Würfelgestell mit einer Kantenlänge von ' + s + ' Zentimetern zu biegen, wie viele Zentimeter Draht braucht man mindestens?',
        (s * 12) + ' Zentimeter', [(s * 6) + ' Zentimeter', (s * 8) + ' Zentimeter', (s * 4) + ' Zentimeter'],
        'Ein Würfel hat 12 gleich lange Kanten, Gesamtlänge = ' + s + ' × 12 = ' + (s * 12) + ' Zentimeter.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'Aus Strohhalmen und Knete wird ein Quadergestell mit der Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + Hh + ' cm gebaut. Wie groß ist die Gesamtlänge aller Kanten in cm?',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        'Ein Quader hat je 4 Kanten für Länge, Breite und Höhe: Gesamtlänge = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E', 'F']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, 'Betrachte das abgebildete 2-3-1-Würfelnetz. Welche Fläche liegt nach dem Zusammenfalten der Fläche „ ' + ch[2] + ' “ gegenüber?',
        ch[4], [ch[0], ch[1], ch[3]],
        'In der mittleren waagerechten Reihe „ ' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + ' “ liegen die durch ein Feld getrennten „ ' + ch[2] + ' “ und „ ' + ch[4] + ' “ einander gegenüber.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['Osten', 'Süden', 'Westen', 'Norden', 'Oben', 'Unten']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, 'Die Abbildung zeigt ein treppenförmiges 2-2-2-Würfelnetz. Welche Fläche liegt nach dem Zusammenfalten der Fläche „ ' + ch[0] + ' “ gegenüber?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Bei der Treppenform liegen die Z-Enden einander gegenüber: „ ' + ch[0] + ' “ gegenüber „ ' + ch[3] + '", "' + ch[1] + ' “ gegenüber „ ' + ch[4] + '", "' + ch[2] + ' “ gegenüber „ ' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, 'Wie viele verschiedene Körpernetze (ohne Drehungen und Spiegelungen) gibt es für einen Würfel insgesamt?',
        '11 verschiedene', ['6 Möglichkeiten', '8 verschiedene', '12 verschiedene'],
        'Ein Würfel hat insgesamt 11 verschiedene Körpernetze: 1-4-1-Form (6), 2-3-1-Form (3), 2-2-2-Form (1), 3-3-Form (1).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, 'Ein ' + tot + ' cm Draht werden genau zu einem Würfelgestell gebogen. Wie lang ist eine Kante dieses Würfels in cm?',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        'Ein Würfel hat 12 Kanten, Kantenlänge = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, 'Welche Aussage über den Zusammenhang zwischen Würfel und Quader ist „richtig“?',
        'Ein Würfel ist ein besonderer Quader', ['Ein Quader ist ein besonderer Würfel', 'Ein Würfel hat mehr Kanten als ein Quader', 'Ein Würfel hat weniger Ecken als ein Quader'],
        'Ein Würfel erfüllt alle Eigenschaften eines Quaders (6 rechteckige Flächen, gegenüberliegende Flächen sind gleich groß) und zusätzlich gilt Länge = Breite = Höhe; daher ist der Würfel ein besonderer Quader.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, 'Um aus Holzstäbchen einen Quader mit der Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + Hh + ' cm zu bauen, wie viele Stäbchen braucht man von jeder der drei Längen?',
        'Je 4 Stück, insgesamt 12 Stück', ['Je 2 Stück, insgesamt 6 Stück', 'Je 3 Stück, insgesamt 9 Stück', 'Je 6 Stück, insgesamt 18 Stück'],
        'Ein Quader hat 3 Gruppen paralleler Kanten (Länge, Breite, Höhe), je 4 Stück pro Gruppe, insgesamt 12 Kanten.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, 'Die Abbildung besteht aus 6 gleich großen Quadraten. Lässt sie sich zu einem vollständigen Würfel falten? Warum?',
        'Nein, weil ein 2×2-Quadratblock enthalten ist und sich Flächen überlappen würden',
        ['Ja, weil es genau 6 Quadrate sind', 'Nein, weil eine Fläche fehlt', 'Ja, nach dem Zusammenfalten liegen 1 und 6 einander gegenüber'],
        'Bei Figuren mit einem „2×2-Quadrat“, einer „U-Form“ oder „5 Feldern in einer Reihe“ überlappen sich beim Falten immer Flächen – daraus lässt sich kein Würfel falten!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Falsche Würfelnetze erkennen (2×2-Quadrat)' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'Bei einem normalen Spielwürfel ergibt die Augenzahl gegenüberliegender Seiten immer 7. Welche Zahl muss auf die mit „?“ markierte Fläche des abgebildeten Würfelnetzes?',
        '6', ['1', '4', '2'],
        '„?“ und „1“ liegen in derselben Reihe mit einem Feld Abstand und sind daher Gegenflächen: „?“ = 7 - 1 = 6.',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: 'Schlussfolgern mit Augensumme 7 auf Gegenflächen' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, 'Die Abbildung zeigt das Körpernetz einer „oben offenen“ Würfelschachtel (Kreuzform mit 5 Feldern). Welche Fläche ist nach dem Falten der „Boden“ (ohne Gegenfläche)?',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' gegenüber von ' + ch[4] + '，' + ch[1] + ' gegenüber von ' + ch[3] + '; das mittlere Feld „ ' + ch[2] + ' “ hat keine Gegenfläche und ist der Boden der offenen Schachtel!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Eindeutigen Boden beim offenen Würfelnetz finden' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, 'Aus rechteckigen Aufklebern mit der Länge ' + tot + ' cm Draht werden genau zu einem Quadergerüst geformt. Gegeben sind Länge ' + L + ' cm lang und ' + W + ' cm. Wie groß ist seine Höhe in cm?',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        'Eine Gruppe (Länge + Breite + Höhe) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm; Höhe = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm (häufigster Fehler: vorheriges Teilen durch 4 vergessen!).',
        { mode: 'fill', trap: 'Quader-Höhe aus Gesamtkantenlänge berechnen (Teilen durch 4 nicht vergessen)' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'Um einen Geschenkkarton (Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + Hh + ' cm) wird ein Band kreuzweise gebunden (Kreuz auf Boden und Deckel). Für die Schleife braucht man zusätzlich ' + bow + ' cm. Wie viele cm Band werden insgesamt benötigt?',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        'Die Kreuzbindung verläuft über 2 Längen, 2 Breiten und 4 Höhen! Gesamtlänge = 2× ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: 'Kreuzbindung am Geschenkkarton: Höhe zählt 4-mal' });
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
      return H.mkQ(2, 'Betrachte das abgebildete Körpernetz des Würfels. Welche Fläche liegt nach dem Falten zu einem Würfel der Fläche „ ' + ch[0] + ' “ gegenüber?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Zuerst die Gegenflächen in der senkrechten Reihe bestimmen: ' + ch[2] + ' gegenüber von ' + ch[4] + '; oberer und unterer Flügel: ' + ch[1] + ' gegenüber von ' + ch[5] + '; übrig bleibt: ' + ch[0] + ' liegt immer gegenüber von ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Gegenflächen über Z-Schritt im Würfelnetz finden' });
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
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Ein Quadergerüst aus Draht mit der Länge ' + pack[0] + ' cm lang und ' + pack[1] + ' cm und der Höhe ' + pack[2] + ' cm wird aufgebogen und der gesamte Draht zu einem Würfelgerüst neu geformt. Wie groß ist das Volumen dieses Würfelgerüsts in Kubikzentimetern (cm³)?',
        vol + ' Kubikzentimeter', [(pack[0] * pack[1] * pack[2]) + ' Kubikzentimeter', (tot) + ' Kubikzentimeter', (s * s * 6) + ' Kubikzentimeter'],
        'Gesamtlänge des Drahts = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm; Seitenlänge des Würfels = ' + tot + ' ÷ 12 = ' + s + ' cm; Volumen des Würfels = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' Kubikzentimeter.',
        { mode: 'word', trap: 'Kantenlängenerhaltung (nicht Volumenerhaltung) zur Volumenberechnung' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Im Werkunterricht soll eine geschlossene Quaderschachtel mit Länge ' + L + ' cm lang und ' + W + ' cm und der Höhe ' + Hh + ' cm (ohne Klebelaschen) gebastelt werden. Wie viele cm² Karton werden für das Körpernetz mindestens benötigt?',
        surf + ' Quadratzentimeter', [(L * W + W * Hh + L * Hh) + ' Quadratzentimeter', (L * W * Hh) + ' Quadratzentimeter', (surf - L * W) + ' Quadratzentimeter'],
        'Die 6 Flächen sind paarweise gleich: Flächeninhalt = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' Quadratzentimeter.',
        { mode: 'word', trap: 'Gesamtfläche des Quadernetzes (Faktor 2 nicht vergessen)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: 'Dreiecks', 4: 'Vierecks', 5: 'Fünfecks', 6: 'Sechsecks', 7: 'Siebenecks', 8: 'Achtecks', 9: 'Neunecks', 10: 'Zehnecks' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Beim Körper „ ' + PRISM_NAMES[n] + ' prisma“: Wie viele Ecken hat er insgesamt?',
        (2 * n) + ' Stück', [(n + 1) + ' Stück', (3 * n) + ' Stück', (n + 2) + ' Stück'],
        'Ein n-seitiges Prisma hat oben und unten je n Ecken, insgesamt 2n = 2 × ' + n + ' = ' + (2 * n) + ' Ecken.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Beim Körper „ ' + PRISM_NAMES[n] + ' prisma“: Wie viele Kanten hat er insgesamt?',
        (3 * n) + ' Seiten', [(2 * n) + ' Seiten', (n + 2) + ' Seiten', (3 * n + 1) + ' Seiten'],
        'Ein n-seitiges Prisma hat n Oberkanten, n Unterkanten und n Seitenkanten, insgesamt 3n = 3 × ' + n + ' = ' + (3 * n) + ' Kanten.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Beim Körper „ ' + PRISM_NAMES[n] + ' prisma“: Wie viele Flächen hat er insgesamt?',
        (n + 2) + ' Stück', [(n + 1) + ' Stück', (2 * n) + ' Stück', n + ' Stück'],
        'Ein n-seitiges Prisma hat 2 Grund-/Deckflächen + n Seitenflächen = ' + n + ' + 2 = ' + (n + 2) + ' Flächen.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Beim Körper „ ' + PRISM_NAMES[n] + ' pyramide“: Wie viele Ecken hat sie insgesamt?',
        (n + 1) + ' Stück', [(2 * n) + ' Stück', n + ' Stück', (n + 2) + ' Stück'],
        'Eine n-seitige Pyramide hat n Ecken an der Grundfläche + 1 Spitze oben = ' + n + ' + 1 = ' + (n + 1) + ' Ecken.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Beim Körper „ ' + PRISM_NAMES[n] + ' pyramide“: Wie viele Kanten hat sie insgesamt?',
        (2 * n) + ' Seiten', [(3 * n) + ' Seiten', (n + 1) + ' Seiten', (2 * n + 1) + ' Seiten'],
        'Eine n-seitige Pyramide hat n Grundkanten + n Seitenkanten = 2 × ' + n + ' = ' + (2 * n) + ' Kanten.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Beim Körper „ ' + PRISM_NAMES[n] + ' pyramide“: Wie viele Flächen hat sie insgesamt?',
        (n + 1) + ' Stück', [(n + 2) + ' Stück', (2 * n) + ' Stück', n + ' Stück'],
        'Eine n-seitige Pyramide hat 1 Grundfläche + n dreieckige Seitenflächen = ' + n + ' + 1 = ' + (n + 1) + ' Flächen.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, 'Welche Form haben die „Seitenflächen“ aller geraden Prismen?',
        'Rechteck (oder Quadrat)', ['Dreieck', 'Trapez', 'Kreis'],
        'Alle Seitenflächen eines geraden Prismas sind Rechtecke (im Sonderfall Quadrate), während alle Seitenflächen einer Pyramide Dreiecke sind.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, 'Welche Form haben die „Seitenflächen“ aller Pyramiden?',
        'Dreieck', ['Rechteck', 'Parallelogramm', 'Fünfeck'],
        'Alle Seitenflächen einer Pyramide laufen in einer Spitze zusammen, daher ist jede Seitenfläche ein Dreieck.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'Ein Prisma hat insgesamt ' + (n + 2) + ' Flächen. Was für ein Prisma ist es?',
        PRISM_NAMES[n] + ' prisma', [PRISM_NAMES[Math.min(10, n + 1)] + ' prisma', PRISM_NAMES[n - 1] + ' prisma', PRISM_NAMES[n] + ' pyramide'],
        'Flächenzahl eines Prismas = n + 2, also Seitenzahl der Grundfläche n = ' + (n + 2) + ' − 2 = ' + n + ', also ist es: ' + PRISM_NAMES[n] + ' prisma.', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Eine Pyramide hat insgesamt ' + (2 * n) + ' Kanten. Was für eine Pyramide ist es?',
        PRISM_NAMES[n] + ' pyramide', [PRISM_NAMES[Math.min(10, n + 1)] + ' pyramide', PRISM_NAMES[Math.max(3, n - 1)] + ' pyramide', PRISM_NAMES[n] + ' prisma'],
        'Kantenzahl einer Pyramide = 2n, also Seitenzahl der Grundfläche n = ' + (2 * n) + ' ÷ 2 = ' + n + ', also ist es: ' + PRISM_NAMES[n] + ' pyramide.', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Ein Prisma hat insgesamt ' + (3 * n) + ' Kanten. Welches Vieleck ist die Grundfläche dieses Prismas?',
        n + ' -Eck', [(n + 2) + ' -Eck', (n - 1) + ' -Eck', (2 * n) + ' -Eck'],
        'Kantenzahl eines Prismas = 3n, Seitenzahl der Grundfläche = ' + (3 * n) + ' ÷ 3 = ' + n + ', also ' + n + ' -Eck.', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Ein Prisma hat insgesamt ' + (2 * n) + ' Ecken. Wie viele Flächen hat es insgesamt?',
        (n + 2) + ' Stück', [(n + 1) + ' Stück', (2 * n) + ' Stück', (3 * n) + ' Stück'],
        'Ecken = 2n → n = ' + n + '; Flächenzahl = n + 2 = ' + (n + 2) + ' Stück.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, 'Bei welchem der folgenden Körper sind „alle Flächen (einschließlich der Grundfläche)“ Dreiecke?',
        'dreiseitige Pyramide', ['dreiseitiges Prisma', 'vierseitige Pyramide', 'vierseitiges Prisma'],
        'Bei einer Dreieckspyramide sind die Grundfläche und alle 3 Seitenflächen Dreiecke (insgesamt 4 Dreiecksflächen); bei der Viereckspyramide ist die Grundfläche ein Viereck, und beim Dreiecksprisma sind die Seitenflächen Rechtecke.',
        { mode: 'mc', trap: 'Verwechslung der Flächenformen von Dreiecksprisma und Dreieckspyramide' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, 'Welche der folgenden Zahlen kann „unmöglich“ die Gesamtkantenzahl eines Prismas sein?',
        bad + ' Seiten', ['12 Symmetrieachsen', '15 Kanten', '18 Kanten'],
        'Die Gesamtkantenzahl jedes n-seitigen Prismas beträgt 3n und ist daher immer ein Vielfaches von 3, doch ' + bad + ' ist nicht durch 3 teilbar!',
        { mode: 'mc', trap: 'Kantenzahl eines Prismas ist immer ein Vielfaches von 3' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'Ein Körper hat ' + v + ' Flächen und ' + v + ' Ecken (Flächenzahl und Eckenzahl sind gleich). Was für ein Körper ist das?',
        PRISM_NAMES[v - 1] + ' pyramide', [PRISM_NAMES[v] + ' pyramide', PRISM_NAMES[v - 2] + ' prisma', PRISM_NAMES[v - 1] + ' prisma'],
        'Nur bei einer Pyramide sind Flächenzahl (n + 1) und Eckenzahl (n + 1) gleich! n = ' + v + ' − 1 = ' + (v - 1) + ', also handelt es sich um eine ' + PRISM_NAMES[v - 1] + ' pyramide.',
        { mode: 'mc', trap: 'Bei Pyramiden ist Flächenzahl = Eckenzahl (minus 1 ergibt Grundkanten)' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? 'prisma' : 'pyramide');
      return H.mkQ(2, 'Im Bastelunterricht werden Knetkugeln als Ecken und Holzstäbchen als Kanten verwendet, um ein Gerüst für den Körper „ ' + name + ' “ zu bauen. Wie viele Knetkugeln und Holzstäbchen werden insgesamt benötigt?',
        (balls + sticks) + ' Stück', [sticks + ' Stück', balls + ' Stück', (balls + sticks + n) + ' Stück'],
        name + ' Benötigte Knetkugeln (Ecken): ' + balls + ' Stück + Holzstäbchen (Kanten): ' + sticks + ' Stück = ' + (balls + sticks) + ' Stück.',
        { mode: 'fill', trap: 'Gesamtanzahl von Knetkugeln und Holzstäbchen berechnen' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'Ein Prisma hat ' + n + ' Kanten mehr als Ecken. Wie viele Flächen hat dieses Prisma insgesamt?',
        (n + 2) + ' Stück', [(n + 1) + ' Stück', (2 * n) + ' Stück', n + ' Stück'],
        'Beim Prisma: Kantenzahl - Eckenzahl = 3n - 2n = n, also n = ' + n + '(' + PRISM_NAMES[n] + ' prisma), Flächenzahl = ' + n + ' + 2 = ' + (n + 2) + ' Stück!',
        { mode: 'fill', trap: 'Aus Kanten-Ecken-Differenz auf Grundkanten und Flächenzahl schließen' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, 'Wie viele gerade Seiten hat ein ' + PRISM_NAMES[n] + ' prisma und eine ' + PRISM_NAMES[n] + ' pyramide: Wie viele Kanten beträgt der Unterschied ihrer „Gesamtkantenzahl“?',
        n + ' Seiten', [(n + 1) + ' Seiten', (2 * n) + ' Seiten', (n - 1) + ' Seiten'],
        PRISM_NAMES[n] + ' prisma hat ' + (3 * n) + ' Kanten, ' + PRISM_NAMES[n] + ' pyramide hat ' + (2 * n) + ' Kanten, der Unterschied beträgt ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' Beine.',
        { mode: 'fill', trap: 'Verwechslung der Kantenformeln von Prisma und Pyramide' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Die Summe aus Ecken, Kanten und Flächen eines Prismas beträgt insgesamt ' + tot + '. Um welches Prisma handelt es sich, und wie viele Kanten hat es insgesamt?',
        PRISM_NAMES[n] + ' prisma, ' + (3 * n) + ' Kanten',
        [PRISM_NAMES[n + 1] + ' prisma, ' + (3 * (n + 1)) + ' Kanten', PRISM_NAMES[n - 1] + ' prisma, ' + (3 * (n - 1)) + ' Kanten', PRISM_NAMES[n] + ' pyramide, ' + (2 * n) + ' Kanten'],
        'Prisma: Ecken + Kanten + Flächen = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' prisma), Kantenzahl = 3 × ' + n + ' = ' + (3 * n) + ' Beine.',
        { mode: 'word', trap: 'Prisma mithilfe von 6n + 2 bestimmen' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Die Grundfläche einer ' + PRISM_NAMES[n] + ' pyramide wird passgenau auf die gleich große Deckfläche eines ' + PRISM_NAMES[n] + ' prismas gesetzt, sodass ein kleiner Turm entsteht. Wie viele sichtbare Außenflächen hat dieser Turm insgesamt? Und wie viele Kanten hat er?',
        faces + ' Flächen, ' + edges + ' Kanten',
        [(2 * n + 3) + ' Flächen, ' + (5 * n) + ' Kanten', (2 * n + 1) + ' Flächen, ' + (5 * n) + ' Kanten', (2 * n + 2) + ' Flächen, ' + edges + ' Kanten'],
        'Nach dem Aufsetzen sind 2 aneinanderliegende Flächen verdeckt: Flächenzahl = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' Flächen; die ' + n + ' zusammenfallenden Grundkanten werden nur einmal gezählt: Kantenzahl = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' Beine.',
        { mode: 'word', trap: 'Beim Zusammensetzen von Körpern verdeckte Flächen und gemeinsame Kanten abziehen' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['Norden', 'Nordosten', 'Osten', 'Südosten', 'Süden', 'Südwesten', 'Westen', 'Nordwesten'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' Die Blickrichtung ist ursprünglich „ ' + DIRS8[start] + ' “. In welche Richtung weist sie nach einer Drehung um 90° im Uhrzeigersinn?',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        'Bei 8 Himmelsrichtungen beträgt jeder Schritt 45°; 90° im Uhrzeigersinn sind 2 Schritte: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' Die Blickrichtung ist ursprünglich „ ' + DIRS8[start] + ' “. In welche Richtung weist sie nach einer Drehung um 90° gegen den Uhrzeigersinn?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        '90° gegen den Uhrzeigersinn sind 2 Schritte rückwärts: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' Die Blickrichtung ist ursprünglich „ ' + DIRS8[start] + ' “. In welche Richtung weist sie nach einer Drehung um 45° im Uhrzeigersinn?',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        'Jede Drehung um 45° entspricht 1 Schritt; von ' + DIRS8[start] + ' 1 Schritt im Uhrzeigersinn ergibt ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' Die Blickrichtung ist ursprünglich „ ' + DIRS8[start] + ' “. In welche Richtung weist sie nach einer Drehung um 45° gegen den Uhrzeigersinn?',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '45° gegen den Uhrzeigersinn ist 1 Schritt rückwärts: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' Die Blickrichtung ist ursprünglich „ ' + DIRS8[start] + ' “. In welche Richtung weist sie nach einer Drehung um 135° im Uhrzeigersinn?',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3 Schritte; von ' + DIRS8[start] + ' 3 Schritte im Uhrzeigersinn gezählt führt zu ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' Die Blickrichtung ist ursprünglich „ ' + DIRS8[start] + ' “. In welche Richtung weist sie nach einer Drehung um 135° gegen den Uhrzeigersinn?',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° entspricht 3 Schritten; von ' + DIRS8[start] + ' 3 Schritte gegen den Uhrzeigersinn gezählt führt zu ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, 'Die Kompassnadel zeigt ursprünglich nach „ ' + DIRS8[start] + ' “, in welche Richtung zeigt es nach einer Drehung um 180° (halbe Drehung)?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        'Eine Drehung um 180° entspricht 4 Schritten und zeigt genau in die entgegengesetzte Richtung: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, 'Welche Himmelsrichtung liegt genau gegenüber von „ ' + DIRS8[start] + ' “ genau entgegengesetzt?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        'Osten steht Westen gegenüber, Süden Norden – die entgegengesetzte Richtung von ' + DIRS8[start] + ' ist ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + ' Man schaut nach „ ' + DIRS8[start] + ' “ und dreht sich um 3 rechte Winkel (270°) im Uhrzeigersinn. In welche Richtung schaut man jetzt?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        'Eine Drehung um 270° (6 Schritte) im Uhrzeigersinn entspricht einer Drehung um 90° (2 Schritte) gegen den Uhrzeigersinn. Man schaut also nach ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, 'Starte bei „ ' + DIRS8[start] + ' “ und dreht sich im Uhrzeigersinn bis „ ' + DIRS8[end] + ' “. Um wie viel Grad hat man sich insgesamt gedreht?',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        'Ab ' + DIRS8[start] + ' im Uhrzeigersinn bis ' + DIRS8[end] + ', das sind insgesamt ' + steps + ' Felder: ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + ' Man schaut nach „ ' + DIRS8[start] + ' “ und hört das Kommando „nach ' + (right ? 'rechts' : 'links') + ' drehen“ (Drehung um 90°). In welche Richtung schaut man jetzt?',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        'Nach rechts drehen = 90° im Uhrzeigersinn; nach links drehen = 90° gegen den Uhrzeigersinn. Man schaut also nach ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'Der Roboter schaut ursprünglich nach „ ' + DIRS8[start] + ' “ und dreht sich um 225° im Uhrzeigersinn. In welche Richtung schaut er jetzt?',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5 Schritte. Von ' + DIRS8[start] + ' aus 5 Schritte im Uhrzeigersinn weiter gezählt, gelangt man nach ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, 'Auf der Karte ' + pl[0] + ' Zwischen ' + pl[1] + ' im „ ' + DIRS8[d] + ' “. In welcher Richtung liegt dann ' + pl[1] + ' Zwischen ' + pl[0] + ' aus in welcher Himmelsrichtung?',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        'Wenn der Bezugspunkt von „ ' + pl[1] + ' “ zu „ ' + pl[0] + ' “ wechselt, ist die Richtung genau entgegengesetzt: ' + DIRS8[d] + ' ist ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: 'Bei Vertauschen des Bezugspunkts muss die entgegengesetzte Richtung gewählt werden' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' Nach einer Drehung im Uhrzeigersinn um ' + deg + ' ° schaut man jetzt nach „ ' + DIRS8[end] + ' “. In welche Richtung schaute man „ursprünglich“?',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'Um die ursprüngliche Richtung zu finden, muss man „rückwärts“ drehen: Von ' + DIRS8[end] + ' aus gegen den Uhrzeigersinn um ' + deg + '°(' + steps + ' Schritte) gelangt man zurück nach ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: 'Beim Rückwärtsrechnen fälschlicherweise erneut vorwärts gedreht' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' Die Blickrichtung ist ursprünglich „ ' + DIRS8[start] + ' “, dreht sich zuerst um ' + (s1 * 45) + ' ° im Uhrzeigersinn und dann um ' + (s2 * 45) + ' ° gegen den Uhrzeigersinn. In welche Richtung schaut man am Ende?',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        'Gesamtdrehung = im Uhrzeigersinn ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = im Uhrzeigersinn ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' Schritte), man gelangt nach ' + DIRS8[end] + '。',
        { mode: 'mc', trap: 'Gegenläufige Drehungen fälschlicherweise addiert statt verrechnet' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['rechts', 'Süden', 'Norden', 'Westen', 'Osten'],
        ['unten', 'Westen', 'Osten', 'Süden', 'Norden']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === 'rechts'
        ? 'Auf einer besonderen Karte mit gedrehter Windrose zeigt „Norden“ auf dem Blatt nach【rechts】. Welche Himmelsrichtung liegt dann auf dem Blatt【unten】?'
        : 'Auf einer besonderen Karte mit gedrehter Windrose zeigt „Norden“ auf dem Blatt nach【unten】. Welche Himmelsrichtung liegt dann auf dem Blatt【rechts】?';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        'Im Uhrzeigersinn gilt „Norden → Osten → Süden → Westen“: Wenn Norden rechts ist, liegt Osten unten, Süden links … Moment! Bitte genau prüfen!',
        { mode: 'mc', trap: 'Richtungsbestimmung auf einer Karte, bei der Norden nicht oben ist' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, 'Die Windfahne zeigte ursprünglich nach „ ' + DIRS8[start] + ' “ und drehte sich gegen den Uhrzeigersinn um ' + deg + ' °. In welche Richtung zeigt sie danach?',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'aus gegen den Uhrzeigersinn um ' + deg + '°(' + steps + ' Schritte) = im Uhrzeigersinn ' + (360 - deg) + '°(' + (8 - steps) + ' Schritte), sie zeigt nach ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: 'Große Drehung gegen den Uhrzeigersinn' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, 'Um von „ ' + DIRS8[start] + ' “ nach „ ' + DIRS8[end] + ' “ zu drehen, wie dreht man sich um den „kleinsten“ Winkel?',
        'aus gegen den Uhrzeigersinn um ' + deg + '°', ['Im Uhrzeigersinn um ' + deg + '°', 'Im Uhrzeigersinn um ' + (360 - deg) + '°', 'aus gegen den Uhrzeigersinn um ' + (360 - deg) + '°'],
        'Ab ' + DIRS8[start] + ' Gegen den Uhrzeigersinn sind es nur ' + Math.abs(steps) + ' Schritte (' + deg + ' °), weniger als im Uhrzeigersinn ' + (360 - deg) + ' °!',
        { mode: 'mc', trap: 'Es muss der kleinste Winkel gewählt werden, nicht der große Winkel im Uhrzeigersinn' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(Textaufgabe) Leon startet bei ' + pl[0] + ' und geht zuerst nach „ ' + DIRS8[d1] + ' “ bis ' + pl[1] + ', dann nach „ ' + DIRS8[d2] + ' “ bis ' + pl[2] + '. Wenn er auf demselben Weg von ' + pl[2] + ' nach ' + pl[0] + ' zurückkehrt, in welche Richtung muss er zuerst bis ' + pl[1] + ' gehen und dann in welche Richtung zurück nach ' + pl[0] + '?',
        'Zuerst nach ' + DIRS8[r2] + ', dann nach ' + DIRS8[r1],
        ['Zuerst nach ' + DIRS8[r1] + ', dann nach ' + DIRS8[r2], 'Zuerst nach ' + DIRS8[d2] + ', dann nach ' + DIRS8[d1], 'Zuerst nach ' + DIRS8[d1] + ', dann nach ' + DIRS8[d2]],
        'Auf dem Rückweg muss nicht nur „jede Teilstrecke in die entgegengesetzte Richtung“ gehen, sondern auch „die Reihenfolge umgekehrt“ werden: ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), dann ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: 'Auf dem Rückweg sind die Richtungen entgegengesetzt und die Reihenfolge umgekehrt' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['2 Kästchen nach Norden, dann 2 Kästchen nach Osten', 'Nordosten', 'Nordwesten', 'Südosten', 'Südwesten'],
        ['3 Kästchen nach Süden, dann 3 Kästchen nach Westen', 'Südwesten', 'Südosten', 'Nordwesten', 'Nordosten'],
        ['2 Kästchen nach Norden, dann 2 Kästchen nach Westen', 'Nordwesten', 'Nordosten', 'Südwesten', 'Südosten'],
        ['2 Kästchen nach Süden, dann 2 Kästchen nach Osten', 'Südosten', 'Südwesten', 'Nordosten', 'Nordwesten']
      ]);
      return H.mkQ(3, '(Textaufgabe) Auf dem Karopapier ' + name + ' geht vom Startpunkt O aus zuerst ' + pack[0] + ' und erreicht den Zielpunkt P. In welcher Himmelsrichtung liegt der Zielpunkt P vom Startpunkt O aus? (Gib die Richtung von O nach P an.)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Die Anzahl der Kästchen nach Norden/Süden und Osten/Westen ist gleich groß, daher ergibt sich eine 45°-Diagonalrichtung: Der Zielpunkt P liegt von O aus im ' + pack[1] + '。',
        { mode: 'mc', trap: 'Unterscheidung zwischen „Richtung von O nach P“ und „Richtung von P nach O“' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['rechts', 'unten', 'Osten', 'Süden', 'Westen', 'Norden'],
      ['rechts', 'links', 'Süden', 'Osten', 'Westen', 'Norden'],
      ['unten', 'rechts', 'Westen', 'Osten', 'Süden', 'Norden'],
      ['links', 'oben', 'Osten', 'Westen', 'Süden', 'Norden']
    ]);
    return H.mkQ(2, 'Auf einer gedrehten Karte zeigt die Windrose „Norden“ auf dem Blatt nach【 ' + pack[0] + ' 】. Gemäß der Reihenfolge „Norden → Osten → Süden → Westen“ im Uhrzeigersinn: Welche Himmelsrichtung liegt auf dem Blatt【 ' + pack[1] + ' 】?',
      pack[2], [pack[3], pack[4], pack[5]],
      'Ordne die Himmelsrichtungen im Uhrzeigersinn zu (Norden → Osten → Süden → Westen): Wenn Norden nach ' + pack[0] + ' schaust, ist ' + pack[1] + ' ist immer ' + pack[2] + '!',
      { mode: 'mc', trap: 'Zuordnung im Uhrzeigersinn auf einer Karte, bei der Norden nicht oben ist' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['Chor', 'Basketballmannschaft', 'Programmierkurs', 'Malkurs', 'Leichtathletikmannschaft', 'Schwimmmannschaft'], 3);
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
    var svg = H.SVG5.compBar(cats, 'Jungen', v1, 'Mädchen', v2, 50, 10, 'Anzahl Kinder');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Laut dem abgebildeten Doppelsäulendiagramm: Bei „ ' + d.cats[idx] + ' “ – wie viele Jungen nehmen teil?',
        d.v1[idx] + ' Personen', [d.v2[idx] + ' Personen', (d.v1[idx] + d.v2[idx]) + ' Personen', (d.v1[idx] + 5) + ' Personen'],
        'Laut der Legende steht die blaue Säule für die Jungen; ' + d.cats[idx] + ' die Höhe der blauen Säule zeigt auf ' + d.v1[idx] + ' Kinder.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Laut dem abgebildeten Doppelsäulendiagramm: Bei „ ' + d.cats[idx] + ' “ – wie viele Mädchen nehmen teil?',
        d.v2[idx] + ' Personen', [d.v1[idx] + ' Personen', (d.v1[idx] + d.v2[idx]) + ' Personen', (d.v2[idx] + 5) + ' Personen'],
        'Laut der Legende steht die rote Säule für die Mädchen; ' + d.cats[idx] + ' die Höhe der roten Säule zeigt auf ' + d.v2[idx] + ' Kinder.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, 'Laut dem abgebildeten Doppelsäulendiagramm: Bei „ ' + d.cats[idx] + ' “ – wie viele Jungen und Mädchen nehmen insgesamt teil?',
        sum + ' Personen', [Math.abs(d.v1[idx] - d.v2[idx]) + ' Personen', d.v1[idx] + ' Personen', (sum + 10) + ' Personen'],
        d.cats[idx] + ' Insgesamt = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' Kinder.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, 'Laut dem abgebildeten Doppelsäulendiagramm: Bei „ ' + d.cats[idx] + ' “ – wie groß ist der Unterschied zwischen der Anzahl der Jungen und Mädchen?',
        diff + ' Personen', [(d.v1[idx] + d.v2[idx]) + ' Personen', (diff + 5) + ' Personen', Math.max(d.v1[idx], d.v2[idx]) + ' Personen'],
        'Unterschied = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' Kinder.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Wie viele【Jungen】nehmen laut der Abbildung insgesamt an den drei Kursen teil?',
        s1 + ' Personen', [s2 + ' Personen', (s1 + s2) + ' Personen', (s1 + 10) + ' Personen'],
        'Gesamtzahl der Jungen in den drei Kursen = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' Kinder.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Wie viele【Mädchen】nehmen laut der Abbildung insgesamt an den drei Kursen teil?',
        s2 + ' Personen', [s1 + ' Personen', (s1 + s2) + ' Personen', (s2 + 10) + ' Personen'],
        'Gesamtzahl der Mädchen in den drei Kursen = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' Kinder.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['Montag', 'Dienstag', 'Mittwoch'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, 'Schau dir das abgebildete Doppelsäulendiagramm an: Für wie viele ausgeliehene Bücher steht jeder „1 große Abschnitt“ auf der Hochachse (y-Achse)?',
        step + ' Bücher', [(step * 2) + ' Bücher', (step / 2) + ' Bücher', (step * 5) + ' Bücher'],
        'Auf der Hochachse springt die Markierung von 0 auf ' + step + ', also steht jeder große Abschnitt für ' + step + ' Bücher.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Chinesische Bücher', v1, 'Englische Bücher', v2, step * 5, step, 'Anzahl Bücher') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, 'Welcher Kurs hat laut der Abbildung die meisten【Jungen】?',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], 'Bei allen dreien gleich viele'],
        'Vergleicht man die drei blauen Säulen, ist die höchste ' + cats[bestIdx] + ' (45 Personen).',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Jungen', vals, 'Mädchen', v2, 50, 10, 'Anzahl Kinder') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, 'Welcher Kurs hat laut der Abbildung die höchste【Gesamtzahl】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Bei allen dreien gleich viele'],
        c2[bestIdx] + ' Insgesamt sind es ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75 Personen, das ist am meisten von den drei Gruppen.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Jungen', a2, 'Mädchen', b2, 50, 10, 'Anzahl Kinder') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, 'Laut der Abbildung: Vergleicht man die Jungen von ' + cats[0] + ' mit den Jungen von ' + cats[1] + ' – wie viele Jungen sind es mehr?',
        '20 Personen', ['15 Personen', '10 Kinder', '70 Personen'],
        cats[0] + ' Jungen: 45 Personen - ' + cats[1] + ' Jungen: 25 Personen = 20 Personen.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Jungen', v1, 'Mädchen', v2, 50, 10, 'Anzahl Kinder') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, 'Wie viele Teilnahmen von Jungen und Mädchen gibt es laut der Abbildung in den drei Kursen【insgesamt】?',
        tot + ' Teilnahmen', [s1 + ' Teilnahmen', (tot - s1) + ' Teilnahmen', (tot + 10) + ' Teilnahmen'],
        'Jungen insgesamt ' + s1 + ' + Mädchen insgesamt ' + (tot - s1) + ' = ' + tot + ' Teilnahmen.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'Welchen Hauptvorteil hat in der Statistik ein „Doppelsäulendiagramm“ (nebeneinanderstehende Doppelsäulen) gegenüber einem einfachen Säulendiagramm?',
        'Man kann zwei zusammengehörige Datengruppen innerhalb derselben Kategorie direkt nebeneinander vergleichen',
        ['Es kann den fortlaufenden Temperaturverlauf an einem Tag zeigen', 'Es kann die Mittelpunktswinkel der einzelnen Anteile am Ganzen genau zeigen', 'Man muss keine Skala auf der Hochachse zeichnen'],
        'Ein Doppelsäulendiagramm eignet sich zum direkten Vergleich zweier Datengruppen nebeneinander (z. B. Jungen und Mädchen, 1. und 2. Halbjahr); für fortlaufende Veränderungen nutzt man ein Liniendiagramm, für Anteile ein Kreisdiagramm.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, 'Bei welchem Kurs ist laut der Abbildung der【Unterschied zwischen der Anzahl der Jungen und Mädchen am größten】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Der Unterschied ist bei allen drei Gruppen gleich'],
        c2[bestIdx] + ' 45 Jungen und 20 Mädchen ergeben einen Unterschied von 25 Personen – das ist der größte Unterschied der drei Gruppen (man darf nicht nur auf die höchste Säule schauen!).',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Jungen', a2, 'Mädchen', b2, 50, 10, 'Anzahl Kinder'), trap: 'Bei „größter Unterschied“ wird leicht fälschlich die Gruppe mit der höchsten Gesamtzahl gewählt' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, 'Bei welchem Kurs liegen die Zahlen der Jungen und Mädchen laut der Abbildung【am nächsten beieinander】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Kein Unterschied'],
        c2[bestIdx] + ' Der Unterschied zwischen Jungen und Mädchen beträgt nur 35 - 30 = 5 Personen; die beiden Säulen sind fast gleich hoch.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Jungen', a2, 'Mädchen', b2, 50, 10, 'Anzahl Kinder'), trap: 'Am nächsten beieinander bedeutet den kleinsten Höhenunterschied' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['Klasse 4A', 'Klasse 4B', 'Klasse 4C'], ['Klasse 5A', 'Klasse 5B', 'Klasse 5C'], ['Gruppe A', 'Gruppe B', 'Gruppe C']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, 'Um wie viele Personen ist laut der Abbildung die【Gesamtzahl der Jungen】in den drei Gruppen größer als die【Gesamtzahl der Mädchen】?',
        diff + ' Personen', [(diff - 5) + ' Personen', (diff + 10) + ' Personen', (s1 + s2) + ' Personen'],
        'Jungen insgesamt ' + v1.join('+') + ' = ' + s1 + ' Personen; Mädchen insgesamt ' + v2.join('+') + ' = ' + s2 + ' Personen; mehr: ' + s1 + ' − ' + s2 + ' = ' + diff + ' Kinder.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, 'Jungen', v1, 'Mädchen', v2, 50, 10, 'Anzahl Kinder'), trap: 'Gesamtvergleich: leicht nur eine Gruppe subtrahiert' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['Apfel', 'Orange', 'Birne'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['Apfel', 'Mango', 'Wassermelone'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['Traube', 'Orange', 'Erdbeere'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, 'Das Diagramm zeigt die Verkäufe eines Obstladens vormittags und nachmittags (gestapeltes Säulendiagramm). Welchen Bruchteil der gesamten Tagesverkäufe aller drei Obstsorten machen die gesamten Verkäufe von „ ' + set[0][idx] + ' “ am ganzen Tag aus? (Vollständig kürzen)',
        set[4], set[5],
        'Ganzer Tag ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' Stück; Gesamt = ' + tot + ' Stück; Anteil: ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], 'Vormittag', set[1], 'Nachmittag', set[2], 40, 10, 'Anzahl'), trap: 'Vergessen, Vormittag und Nachmittag zu addieren und dann zu kürzen' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['Januar', 'Februar', 'März'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, 'Das Diagramm zeigt die Verkäufe eines Schreibwarengeschäfts von Januar bis März für Hefte (je ' + p1 + ' €) und Schnellhefter (je ' + p2 + ' €). Wie viel € wurden im ' + cats[mIdx] + ' für beide Schreibwaren insgesamt eingenommen?',
        rev + ' Euro', [((v1[mIdx] + v2[mIdx]) * p1) + ' Euro', ((v1[mIdx] + v2[mIdx]) * p2) + ' Euro', (rev + 50) + ' Euro'],
        cats[mIdx] + ' Hefte: ' + v1[mIdx] + ' Stück × ' + p1 + ' € = ' + (v1[mIdx] * p1) + ' €; Schnellhefter: ' + v2[mIdx] + ' Stück × ' + p2 + ' € = ' + (v2[mIdx] * p2) + ' €; insgesamt ' + rev + ' € (Achtung: unterschiedliche Einzelpreise!).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Hefte', v1, 'Ordner', v2, 40, 10, 'Anzahl'), trap: 'Beide Balken haben unterschiedliche Einzelpreise – nicht erst addieren und dann multiplizieren' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['Mathe-AG', 'Naturwissenschafts-AG', 'Kunst-AG', 'Musik-AG', 'Theater-AG'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, 'Wie viele AGs haben laut Diagramm [mehr Mädchen als Jungen]? Wie viele Mädchen sind es in diesen AGs insgesamt?',
        '2 AGs, insgesamt ' + sumF + ' Personen', ['1 AG, insgesamt ' + c + ' Personen', '2 AGs, insgesamt ' + (a + b + c) + ' Personen', '3 AGs, insgesamt ' + (a + b + c) + ' Personen'],
        'Mehr Mädchen als Jungen gibt es in: ' + cats[1] + '(' + b + '＞' + v1[1] + ') und ' + cats[2] + '(' + c + '＞' + v1[2] + '), insgesamt 2 AGs; Mädchen zusammen ' + b + ' + ' + c + ' = ' + sumF + ' Kinder.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Jungen', v1, 'Mädchen', v2, 50, 10, 'Anzahl Kinder'), trap: 'Nach der Bedingung filtern und nur passende Gruppen addieren' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['1. Quartal', '2. Quartal', '3. Quartal'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Das Diagramm zeigt die Fahrradverkäufe der Filialen A und B in den ersten drei Quartalen. Wie viele Fahrräder verkauft Filiale B durchschnittlich pro Quartal mehr als Filiale A?',
        dAvg + ' Taxis', [(dAvg * 3) + ' Taxis', (dAvg * 2) + ' Taxis', (baseA + dAvg) + ' Taxis'],
        'Gesamtverkäufe Filiale A = ' + v1.join('+') + ' = ' + s1 + ' Fahrräder, Durchschnitt ' + baseA + ' Fahrräder; Gesamtverkäufe Filiale B = ' + v2.join('+') + ' = ' + s2 + ' Fahrräder, Durchschnitt ' + (baseA + dAvg) + ' Fahrräder; Unterschied = ' + dAvg + ' Busse.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Filiale A', v1, 'Filiale B', v2, 50, 10, 'Verkäufe (Fahrräder)'), trap: 'Vergessen durch 3 Quartale zu teilen und stattdessen die Gesamtdifferenz angegeben: ' + (dAvg * 3) + ' Taxis' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(Textaufgabe mit Rechenweg) Das Diagramm zeigt die Anzahl der Jungen und Mädchen der oberen drei Klassenstufen beim Sporttag. Die Schule erwartet inklusive der 3. Klasse insgesamt ' + target + ' Jungen. Wie viele Jungen aus der 3. Klasse nehmen teil? (Achtung: Nicht versehentlich die Mädchen mitzählen!)',
        need + ' Jungen', [Math.abs(target - s2) + ' Jungen', (need + 10) + ' Jungen', (need + 5) + ' Jungen'],
        'Jungen der oberen Klassen insgesamt = ' + v1.join(' + ') + ' = ' + s1 + ' Jungen; Jungen in der 3. Klasse = ' + target + ' − ' + s1 + ' = ' + need + ' Jungen.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Jungen', v1, 'Mädchen', v2, 50, 10, 'Anzahl Kinder'), trap: 'Diagramm enthält ablenkende Daten zu Mädchen' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
