(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['de']=r.LM_MATH_BANKS_BY_LANG['de']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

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
      var vals = [tens, ones], lbls = ['Zehner', 'Einer'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'Wachsmalstift') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← links</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">rechts →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Schau dir das Zehnerfeld im Bild an. Wie viele Punkte sind es insgesamt?',
        n + ' Punkte', [(n + 1) + ' Punkte', (n - 1) + ' Punkte', (n - 10) + ' Punkte'],
        'Das linke Feld ist mit 10 Punkten voll, das rechte Feld hat ' + (n - 10) + ' Punkte, zusammen sind es ' + n + ' Punkte.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'Setze die Zahlenreihe vorwärts fort: ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + ', welche Zahl gehört in □?',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        'Immer um 1 vorwärts zählen: ' + (start + 1) + ' , danach folgt ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'Setze die Zahlenreihe rückwärts fort: ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □. Welche Zahl gehört in □?',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        'Immer um 1 rückwärts zählen ergibt ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, 'Welche der folgenden Zahlen ist eine „ungerade Zahl“?',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        'Wenn beim Paarbilden 1 übrig bleibt, ist es eine ungerade Zahl (Einerstelle 1, 3, 5, 7, 9), also ist ' + odd + ' eine ungerade Zahl.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, 'Welche der folgenden Zahlen ist eine „gerade Zahl“?',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        'Wenn beim Paarbilden nichts übrig bleibt, ist es eine gerade Zahl (Einerstelle 0, 2, 4, 6, 8), also ist ' + even + ' eine gerade Zahl.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, 'In Zweierschritten vorwärts zählen: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. Welche Zahl gehört in □?',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        'Immer plus 2: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, 'Ergänze die ungeraden Zahlen nach der Regel: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. Welche Zahl gehört in □?',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        'Benachbarte ungerade Zahlen erhöhen sich jeweils um 2: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, 'Welche der vier Zahlen „ ' + a + ', ' + b + ', 9, ' + (a - 2) + ' “ ist am 【größten】?',
        String(b), [String(a), '9', String(a - 2)],
        'Beim Vorwärtszählen ist eine Zahl umso größer, je weiter hinten sie steht, daher ist ' + b + ' am größten.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Welche sind die beiden Nachbarzahlen direkt vor und nach „ ' + n + ' “?',
        (n - 1) + ' und ' + (n + 1), [(n - 2) + ' und ' + (n + 2), n + ' und ' + (n + 1), (n - 1) + ' und ' + (n + 2)],
        'Die vorherige Zahl ist ' + n + ' − 1 = ' + (n - 1) + ', die nächste Zahl ist ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, 'Wie viel ergeben 1 Zehner und ' + u + ' Einer zusammen?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, 'Aus wie vielen „Zehnern“ besteht die Zahl „20“?',
        '2 Zehner', ['20 Zehner', '1 Zehner', '10 Zehner'],
        '10 + 10 = 20, daher besteht 20 aus 2 Zehnern.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', 'vierzehn', 'vierzig', 'einsvierzehn', 'elf'], ['17', 'siebzehn', 'siebzig', 'einssieben', 'elf'], ['19', 'neunzehn', 'neunzig', 'einsneun', 'zwölf']]);
      return H.mkQ(1, 'Schreibe „ ' + pack[0] + ' “ als Zahlwort:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' wird gelesen als „ ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, 'Wie viele „gerade Zahlen“ gibt es zwischen 1 und 10 (einschließlich 1 und 10)?',
        '5 Zahlen', ['4 Zahlen', '6 Zahlen', '10 Zahlen'],
        'Die geraden Zahlen sind 2, 4, 6, 8, 10 – genau 5 Stück!',
        { mode: 'fill', trap: 'Gerade Endzahl 10 im Bereich vergessen mitzuzählen' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, 'Eine Zahl ist größer als 15, aber kleiner als 19, und sie ist eine „ungerade Zahl“. Wie lautet diese Zahl?',
        '17', ['16', '18', '15'],
        'Zwischen 15 und 19 liegen 16, 17 und 18; davon ist nur 17 ungerade!',
        { mode: 'fill', trap: 'Mehrfachbedingung: ungerade/gerade Zahl und Zahlenbereich prüfen' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 Kinder stehen in einer Schlange, um Eis zu kaufen. Leon steht an „5. Stelle“. Wie viele Kinder stehen 【vor】 Leon?',
        '4 Kinder', ['5 Kinder', '3 Kinder', '8 Kinder'],
        'An 5. Stelle zu stehen bedeutet, dass 5 - 1 = 4 Kinder davor stehen (1., 2., 3. und 4. Platz)!',
        { mode: 'fill', trap: 'Vor der N-ten Position stehen N - 1 Personen' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' Kinder stehen in einer Schlange. Von vorne gezählt steht Mia an ' + pos + ' . Stelle. Wie viele Kinder stehen 【hinter】 Mia?',
        behind + ' Kinder', [(behind + 1) + ' Kinder', (pos - 1) + ' Kinder', pos + ' Kinder'],
        'Mia und die ' + pos + ' Kinder vor ihr abziehen: ' + tot + ' − ' + pos + ' = ' + behind + ' Kinder!',
        { mode: 'fill', trap: 'Anzahl hinter einer Person = Gesamtzahl minus Platzierung' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, 'In Zweierschritten 【rückwärts zählen】: ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □. Welche Zahl gehört in □?',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'Beim Rückwärtszählen jeweils 2 abziehen: ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (Achtung: nicht versehentlich wie beim Vorwärtszählen 2 addieren!).',
        { mode: 'fill', trap: 'Beim Rückwärtszählen in Schritten versehentlich vorwärts gezählt' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, 'Ordne „13, 9, 20, 16“ 【von groß nach klein】 (nur komplett richtig gibt Punkte):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        'Von groß nach klein geordnet: 20 > 16 > 13 > 9 (Achtung: gefragt ist von groß nach klein!).',
        { mode: 'mc', trap: 'Richtung „von groß nach klein“ nicht genau gelesen' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(Knobelaufgabe) Kinder stehen für einen Preis Schlange. Vor Lukas stehen ' + front + ' Kinder, hinter ihm stehen ' + back + ' Kinder. Wie viele Kinder sind 【insgesamt】 in dieser Schlange? (Vergiss nicht, Lukas selbst mitzuzählen!)',
        tot + ' Kinder', [(front + back) + ' Kinder', (front + back - 1) + ' Kinder', (tot + 1) + ' Kinder'],
        front + ' + ' + back + ' + 1 (Lukas selbst) = ' + tot + ' Kinder!',
        { mode: 'word', trap: 'Bei der Gesamtzahl in der Schlange die Person selbst vergessen' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(Knobelaufgabe) Kinder stehen für ein Foto in einer Reihe. Von links gezählt steht Hannah an ' + L + ' . Stelle, von rechts gezählt an ' + R + ' . Stelle. Wie viele Kinder sind insgesamt in dieser Reihe? (Achtung: Hannah wurde zweimal gezählt!)',
        tot + ' Kinder', [(L + R) + ' Kinder', (L + R + 1) + ' Kinder', (tot - 1) + ' Kinder'],
        L + ' + ' + R + ' − 1 = ' + tot + ' Kinder (Hannah wurde doppelt gezählt, also minus 1!).',
        { mode: 'word', trap: 'Bei Addition von Links- und Rechtsposition die doppelt gezählte Person abziehen' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, 'Zerlege 10 in zwei Teile: 10 lässt sich zerlegen in ' + a + ' und □. Welche Zahl ist □?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' und ' + b + ' ergeben zusammen 10.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' und ' + b + ' ergeben zusammen wie viel?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' lässt sich zerlegen in ' + a + ' und wie viel?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' lässt sich zerlegen in ' + a + ' und wie viel?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ', daher zerlegt in ' + a + ' und ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' lässt sich gleichmäßig in zwei gleiche Zahlen zerlegen: ' + tot + ' = □ + □. Welche Zahl ist □?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 und ' + u + ' ergeben zusammen wie viel?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'Es gibt ' + tot + ' Äpfel, die auf einen roten und einen gelben Korb verteilt werden. Im roten Korb sind ' + a + ' Äpfel. Wie viele sind im gelben Korb?',
        b + ' Stück', [(b + 1) + ' Stück', (b - 1) + ' Stück', (tot + a) + ' Stück'],
        tot + ' wird zerlegt in ' + a + ' und ' + b + ', im gelben Korb sind ' + b + ' Stück.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, 'Welches der folgenden Zahlenpaare ergibt zusammen genau „ ' + tot + '"?',
        a + ' und ' + b, [a + ' und ' + (b + 1), (a - 1) + ' und ' + b, (a + 1) + ' und ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, 'Schau dir das Zehnerfeld auf dem Bild an: Es hat bereits ' + n + ' Punkte. Wie viele Punkte muss man noch hinzufügen, damit es genau 10 sind?',
        need + ' Punkte', [n + ' Punkte', (need + 1) + ' Punkte', (need - 1) + ' Punkte'],
        'Zähle die leeren Felder (oder rechne 10 - ' + n + ')= ' + need + ' Punkte.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' und ' + b + ' ergeben zusammen wie viel?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, '15 Bonbons werden zwischen Bruder und Schwester aufgeteilt. Der Bruder bekommt ' + a + ' Bonbons. Wie viele bekommt die Schwester?',
        b + ' Punkte', [(b + 1) + ' Punkte', (b - 1) + ' Punkte', (tot + a) + ' Punkte'],
        '15 wird zerlegt in ' + a + ' und ' + b + ', die Schwester bekommt ' + b + ' Punkte.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, 'Welches der folgenden Zahlenpaare ergibt zusammen 【nicht】 10?',
        '4 und 7', ['3 und 7', '2 und 8', '4 und 6'],
        '4 + 7 = 11 ≠ 10, die anderen drei Paare ergeben jeweils 10.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, 'Zerlege ' + tot + ' in drei Teile: ' + a + ', ' + b + ' und □. Welche Zahl gehört in das Kästchen □?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'Zuerst die beiden bekannten Teile addieren: ' + a + ' + ' + b + ' = ' + (a + b) + '; der dritte Teil = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: 'Bei der Zerlegung in drei Zahlen den zweiten Teil abzuziehen vergessen' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, '6 Bonbons werden an zwei Brüder verteilt (jeder bekommt mindestens 1 Bonbon). Wie viele verschiedene Möglichkeiten gibt es insgesamt?',
        '5 Möglichkeiten (1 und 5, 2 und 4, 3 und 3, 4 und 2, 5 und 1)', ['3 Möglichkeiten', '6 Möglichkeiten', '4 Möglichkeiten'],
        'Der ältere Bruder kann 1, 2, 3, 4 oder 5 Bonbons bekommen, also insgesamt 5 Möglichkeiten!',
        { mode: 'mc', trap: 'Alle geordneten Verteilungen auf zwei Personen unterscheiden' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, 'Kann man ' + odd + ' Murmeln gerecht auf zwei Personen aufteilen (ohne eine Murmel zu teilen), sodass beide genau gleich viele bekommen?',
        'Nein, denn ' + odd + ' ist eine ungerade Zahl; beim Halbieren bleibt immer 1 Murmel übrig',
        ['Ja, jeder bekommt ' + Math.floor(odd / 2) + ' Murmeln ohne Rest', 'Ja, denn jede Zahl über 10 lässt sich halbieren', 'Ja, jeder bekommt 5 Murmeln'],
        'Nur gerade Zahlen lassen sich in zwei gleiche ganze Zahlen teilen; bei ungeraden Zahlen bleibt immer 1 Rest!',
        { mode: 'mc', trap: 'Ungerade Zahlen lassen sich nicht ganzzahlig in zwei gleiche Teile teilen' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, 'Eine Zahl lässt sich zerlegen in ' + a + ' und ' + b + '. Wenn man sie stattdessen in 10 und □ zerlegt, welche Zahl ist □?',
        String(tot - 10), [String(tot), String(a), String(b)],
        'Diese Zahl ist ursprünglich ' + a + ' + ' + b + ' = ' + tot + ', neu zerlegt in 10 und ' + (tot - 10) + '!',
        { mode: 'fill', trap: 'Zuerst die ursprüngliche Zahl zusammensetzen und dann neu zerlegen' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, 'In einer Schachtel sind ' + n + ' Stifte, die alle auf eine rote und eine blaue Tasche verteilt werden. Wenn in der roten Tasche ' + n + ' Stifte sind, wie viele Stifte sind dann in der blauen Tasche?',
        '0 Stifte', ['1 Stift', n + ' Stifte', (n - 1) + ' Stifte'],
        n + ' lässt sich zerlegen in ' + n + ' und 0, die blaue Tasche ist leer (0 Stifte).',
        { mode: 'fill', trap: 'Zahlenzerlegung mit 0' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, '10 Bonbons werden an Leon und Mia verteilt. Leon soll „2 Bonbons mehr“ als Mia bekommen. Wie viele Bonbons bekommt jeder von ihnen?',
        'Leon 6 Bonbons, Mia 4 Bonbons', ['Leon 7 Bonbons, Mia 3 Bonbons', 'Leon 5 Bonbons, Mia 5 Bonbons', 'Leon 8 Bonbons, Mia 2 Bonbons'],
        '6 + 4 = 10 und 6 - 4 = 2 – alle Bedingungen sind erfüllt!',
        { mode: 'mc', trap: 'Zerlegung mit Bedingung (Summe 10 und Differenz 2)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(Knobelaufgabe) „ ' + pack[0] + ' “ in drei „aufeinanderfolgende ganze Zahlen“ (Unterschied jeweils 1) als Summe zerlegen – welche drei Zahlen sind das?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' folgen direkt aufeinander (Unterschied 1) und ergeben zusammen genau ' + pack[0] + '!',
        { mode: 'mc', trap: 'In drei aufeinanderfolgende ganze Zahlen zerlegen' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(Knobelaufgabe) Bekannt ist: ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ', und ● = ' + b + '. Wie viel ist ☆ + ▲?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: 'Zweistufiges Einsetzen mit Symbolen' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, 'Rechne: 9 + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Zehnerübergang: Zerlege ' + b + ' in 1 und ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Bis zur 10 rechnen: ' + a + ' + ' + (10 - a) + ' = 10, dann plus ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, 'Rechne: ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Zehnerunterschreitung: Zerlege ' + a + ' in 10 und ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Unter den Zehner: 10 - ' + b + ' = ' + (10 - b) + ', dann plus den Einer ' + (a - 10) + ' ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        'Einer addieren: ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', plus 10 ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        'Einer subtrahieren, Zehner 1 bleibt: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Rechne zuerst ' + a + ' + ' + c + ' = 10, dann plus ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'Rechne zuerst ' + a + ' − ' + b + ' = 10, dann 10 - ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, 'Wenn du mit dem „Zehnerübergang“ 8 + ' + b + ' rechnest, in welche zwei Zahlen solltest du ' + b + ' zerlegen, damit 8 auf 10 ergänzt wird?',
        '2 und ' + (b - 2), ['1 und ' + (b - 1), '3 und ' + (b - 3), '8 und ' + b],
        '8 braucht + 2 bis zur 10, also zerlegt man ' + b + ' in 2 und ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ' hatte zuerst ' + a + ' Bonbons, und Mama gibt ihr noch ' + b + ' dazu. Wie viele Bonbons hat sie jetzt insgesamt?',
        tot + ' Punkte', [(tot - 1) + ' Punkte', (tot + 1) + ' Punkte', Math.abs(a - b) + ' Punkte'],
        a + ' + ' + b + ' = ' + tot + ' Punkte.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, 'Auf dem Teller liegen ' + a + ' Kekse. Ein kleiner Hund nascht heimlich ' + b + ' davon. Wie viele Kekse bleiben auf dem Teller übrig?',
        rem + ' Stück', [(rem + 1) + ' Stück', (rem - 1) + ' Stück', (a + b) + ' Stück'],
        a + ' − ' + b + ' = ' + rem + ' Stück.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, 'Ergänze: ' + a + ' + □ = ' + tot + '. Welche Zahl gehört in das Kästchen □?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: 'Fehlenden Summanden durch Subtraktion finden' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, 'Ergänze: ' + a + ' − □ = ' + b + '. Welche Zahl gehört in das Kästchen □? (Achtung: Nicht versehentlich addieren!)',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Subtrahend = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: 'Bei gesuchtem Subtrahenden versehentlich addiert' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' Es gibt ' + a + ' Aufkleber – gegenüber ' + p[1] + ' „mehr“ um ' + diff + ' Stück. ' + p[1] + ' hat wie viele Aufkleber?',
        b + ' Aufkleber', [(a + diff) + ' Aufkleber', (b + 1) + ' Aufkleber', (b - 1) + ' Aufkleber'],
        p[0] + ' hat mehr, also hat ' + p[1] + ' weniger: ' + a + ' − ' + diff + ' = ' + b + ' Aufkleber (bei „mehr“ nicht einfach addieren!).',
        { mode: 'fill', trap: 'Umkehrvergleich: „mehr“ bedeutet hier subtrahieren' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' Es gibt ' + a + ' Buntstifte – gegenüber ' + p[1] + ' „weniger“ um ' + diff + ' Stück. ' + p[1] + ' hat wie viele Buntstifte?',
        b + ' Stifte', [Math.abs(a - diff) + ' Stifte', (b - 1) + ' Stifte', (b + 1) + ' Stifte'],
        p[0] + ' hat weniger, also hat ' + p[1] + ' mehr: ' + a + ' + ' + diff + ' = ' + b + ' Buntstifte (bei „weniger“ nicht einfach subtrahieren!).',
        { mode: 'fill', trap: 'Umkehrvergleich: „weniger“ bedeutet hier addieren' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'Auf dem Tisch liegen ' + a + ' Äpfel, ' + b + ' Orangen und ' + c + ' Spielzeugautos. Wie viele [Früchte] sind insgesamt auf dem Tisch?',
        tot + ' Stück', [(tot + c) + ' Stück', (a + c) + ' Stück', (b + c) + ' Stück'],
        'Spielzeugautos sind kein Obst! Zusammen sind es ' + a + ' + ' + b + ' = ' + tot + ' Stück.',
        { mode: 'fill', trap: 'Ablenkung durch überflüssige Angaben' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, 'Mache beide Seiten gleich: ' + a + ' + ' + b + ' = ' + c + ' + □. Welche Zahl gehört in das Kästchen □?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        'Linke Seite = ' + sum + ', rechte Seite ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (schreibe nicht einfach die Summe ' + sum + ' direkt in das Kästchen □!).',
        { mode: 'fill', trap: 'Gleichheitszeichen missverstanden (linke Summe direkt rechts eingetragen)' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(Sachaufgabe) Im Schulbus sind am Anfang ' + start + ' Kinder. An der Haltestelle steigen ' + off + ' aus und ' + on + ' ein. Wie viele Kinder sind jetzt im Schulbus?',
        ans + ' Kinder', [(start - off) + ' Kinder', (start + off + on) + ' Kinder', (ans + 1) + ' Kinder'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' Kinder.',
        { mode: 'word', trap: 'Zweischritt-Sachaufgabe: erst minus, dann plus' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(Knobelaufgabe) Leon isst ' + eaten + ' Erdbeeren. Danach liegen noch ' + left + ' auf dem Teller. Wie viele Erdbeeren lagen [ursprünglich] auf dem Teller?',
        orig + ' Punkte', [Math.abs(eaten - left) + ' Punkte', (orig - 1) + ' Punkte', (orig + 1) + ' Punkte'],
        'Gegessene und übrige zusammenzählen: ' + eaten + ' + ' + left + ' = ' + orig + ' Erdbeeren (bei „isst“ nicht blind subtrahieren!).',
        { mode: 'word', trap: 'Rückwärtsrechnen zur Anfangsmenge (bei „gegessen“ addieren)' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'Auf dem Teller lagen 5 Kekse. Alle wurden aufgegessen. Wie viele Kekse sind jetzt auf dem Teller?',
        '0 Kekse', ['1 Keks', '5 Kekse', '10 Kekse'],
        'Alles aufgegessen bedeutet „nichts mehr da“, dafür steht die Zahl 0.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Rechne: ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        'Jede Zahl plus 0 bleibt dieselbe Zahl: ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, 'Rechne: 0 + ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Rechne: ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        'Minus 0 bedeutet, dass nichts weggenommen wird; das Ergebnis bleibt ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        'Zieht man eine Zahl von sich selbst ab, ist das Ergebnis immer 0.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, 'Was bedeutet der Strich „0“ ganz links auf dem Lineal?',
        'Der „Startpunkt“ beim Messen einer Länge', ['Dieses Lineal ist kaputt', 'Die Länge beträgt 10 cm', 'Eine Stelle, die man nicht anlegen muss'],
        'Die 0 bedeutet nicht nur „nichts“, sondern auf dem Lineal auch den „Startpunkt“ beim Messen.', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, 'Welche der vier Zahlen „0, 3, 1, 5“ ist die [kleinste]?',
        '0', ['1', '3', '5'],
        '0 ist noch kleiner als 1, also ist 0 am kleinsten.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, 'Rechne: 0 + 0 - 0 =',
        '0', ['1', '2', '3'],
        '0 plus 0 minus 0 ergibt immer noch 0.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'Ergänze die Zahlenreihe vorwärts: 0, □, 2, 3, 4. Welche Zahl gehört in das Kästchen □?',
        '1', ['0', '5', '10'],
        'Nach der 0 kommt die 1.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, 'Welche Aufgabe hat die „0“ an der Einerstelle der Zahl „20“?',
        'Sie zeigt 0 Einer an und hält die Einerstelle frei (sonst stünde dort nur 2!).',
        ['Sie hat keine Aufgabe und kann einfach weggelassen werden', 'Sie bedeutet 20 Einer', 'Sie bedeutet 1 weniger'],
        'Die 0 an der Einerstelle ist ein „Platzhalter“, damit die 2 an der Zehnerstelle bleibt und für 20 steht.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, 'Ist die Zahl „0“ in der Mathematik eine ungerade oder eine gerade Zahl?',
        'Gerade Zahl', ['Ungerade Zahl', 'Sowohl ungerade als auch gerade', 'Eine Zahl größer als 1'],
        '0 lässt sich ohne Rest durch 2 teilen und hat wie 2, 4, 6 den Abstand 2 – also ist 0 eine gerade Zahl!', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'Ein Stift kostet ' + p + ' €, und Leon bezahlt genau ' + p + ' €. Wie viel Rückgeld bekommt er zurück?',
        '0 €', ['1 €', p + ' Euro', '10 €'],
        p + ' − ' + p + ' = 0 €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, 'Ergänze: ' + a + ' - □ = 0. Welche Zahl gehört in das Kästchen □?',
        String(a), ['0', '1', String(a - 1)],
        'Nur wenn man die Zahl von sich selbst abzieht, erhält man 0: ' + a + ' − ' + a + ' = 0 (nicht versehentlich 0 eintragen!).',
        { mode: 'fill', trap: 'Bei a - □ = 0 versehentlich 0 eingetragen' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, 'Ergänze: ' + a + ' − □ = ' + a + '. Welche Zahl gehört in das Kästchen □?',
        '0', [String(a), '1', String(a - 1)],
        'Nur minus 0 lässt die Zahl unverändert: ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'Bei a - □ = a versehentlich a eingetragen' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, 'Im Winter zeigt das Thermometer auf dem Schneeberg „0°C“ an. Was bedeutet das?',
        'Die Temperatur hat genau den Gefrierpunkt von Wasser erreicht (sehr kalt)',
        ['Es gibt überhaupt keine Temperatur', 'Das Wetter ist sehr heiß', 'Das Thermometer ist kaputt'],
        '0°C auf dem Thermometer ist der Gefrierpunkt (Bezugspunkt), nicht „keine Temperatur“!',
        { mode: 'mc', trap: '0 auf dem Thermometer ist ein Bezugspunkt, nicht „nichts“' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, 'Vergleiche „9 - 9“ und „0 + 1“. Welche Aufgabe hat das größere Ergebnis?',
        '0 + 1 ist größer', ['9 - 9 ist größer', 'Beide sind gleich groß', 'Beide ergeben 0'],
        '9 - 9 = 0 und 0 + 1 = 1, also ist 0 + 1 größer.',
        { mode: 'mc', trap: 'Ergebnisse von Aufgaben mit 0 vergleichen' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, 'Ergänze: ' + a + ' − ' + b + ' - □ = 0. Welche Zahl gehört in das Kästchen □?',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', dann minus ' + c + ' damit genau 0 herauskommt!',
        { mode: 'fill', trap: 'Fortgesetzte Subtraktion bis 0: fälschlich 0 eingetragen' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, 'Wie viele ganze Zahlen zählt man insgesamt von „0“ bis „10“ (einschließlich 0 und 10)?',
        '11 Zahlen', ['10 Zahlen', '9 Zahlen', '12 Zahlen'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 – die 0 kommt dazu, also sind es insgesamt 11 Zahlen!',
        { mode: 'fill', trap: 'Beim Zählen von 0 bis 10 die 0 selbst vergessen' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(Knobelaufgabe) Welche zweistellige Zahl lässt sich mit den Ziffernkarten „0“ und „6“ bilden? Warum darf man nicht „06“ schreiben?',
        'Man kann nur 60 bilden, weil die Zehnerstelle (erste Stelle) einer zweistelligen Zahl nicht 0 sein darf',
        ['Man kann die zwei zweistelligen Zahlen 60 und 06 bilden', 'Man kann nur 06 bilden', 'Man kann gar keine zweistellige Zahl bilden'],
        '„06“ mit einer 0 an erster Stelle ist eigentlich nur die einstellige Zahl 6 und keine zweistellige Zahl, also lässt sich nur 60 bilden!',
        { mode: 'mc', trap: 'Zehnerstelle einer zweistelligen Zahl darf nicht 0 sein' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(Sachaufgabe) In einer Kiste waren ursprünglich ' + a + ' rote Bälle und ' + b + ' gelbe Bälle. Der Sportlehrer nimmt alle Bälle für den Unterricht mit und legt 0 Bälle zurück. Wie viele Bälle bleiben am Ende in der Kiste? Wie viele Bälle hat er insgesamt mitgenommen?',
        'Es bleiben 0 Bälle, mitgenommen: ' + tot + ' Stück', ['Es bleiben ' + tot + ' Bälle, mitgenommen: 0 Bälle', 'Es bleiben 0 Bälle, mitgenommen: ' + a + ' Stück', 'Es bleibt 1 Ball, mitgenommen: ' + (tot - 1) + ' Stück'],
        'Gesamtzahl der Bälle = ' + a + ' + ' + b + ' = ' + tot + ' Bälle werden alle mitgenommen, es bleiben 0 Bälle.',
        { mode: 'mc', trap: 'Doppelfrage nach Rest und mitgenommener Gesamtanzahl' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, 'Sieh dir die Perlen auf dem Abakus in der Abbildung an und schreibe die dargestellte zweistellige Zahl auf:',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        'Auf der Zehnerstange sind ' + t + ' Perlen, auf der Einerstange sind ' + u + ' Perlen, das bedeutet ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' Zehner und ' + u + ' Einer zusammen?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Bei der zweistelligen Zahl „ ' + num + ' “: Wie lauten die Zehnerziffer und die Einerziffer?',
        'Zehnerstelle ist ' + t + ', Einerstelle ist ' + u, ['Zehnerstelle ist ' + u + ', Einerstelle ist ' + t, 'Zehnerstelle ist ' + (t * 10) + ', Einerstelle ist ' + u, 'Zehnerstelle ist 1, Einerstelle ist ' + u],
        'Links ist die Zehnerstelle (' + t + '), rechts ist die Einerstelle (' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Welche der vier Zahlen „ ' + num + ' “: Welchen Wert hat die Ziffer „ ' + t + ' “?',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' steht an der Zehnerstelle und bedeutet ' + t + ' Zehner, also ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, 'In Zehnerschritten zählen: ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □. Welche Zahl gehört in □?',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        'Immer plus 10: ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, 'In Fünferschritten zählen: ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □. Welche Zahl gehört in □?',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        'Immer plus 5: ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, 'Wie viel ergeben 10 „Zehner“ zusammen?',
        '100', ['10', '20', '1 000'],
        '10 Zehner = 100.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, 'Vergleiche „ ' + a + ' “ und „ ' + b + ' “: Welche Zahl ist größer?',
        String(b), [String(a), 'Gleich groß', 'Nicht vergleichbar'],
        'Zuerst die Zehnerstelle vergleichen: ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ', daher ist ' + b + ' größer (nicht nur auf die Einerstelle 9 schauen!).', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, 'Welche Zahl kommt direkt nach „99“?',
        '100', ['98', '90', '101'],
        '99 + 1 = 100 (die kleinste dreistellige Zahl).', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, 'Welche der folgenden Zahlen ist eine „ungerade Zahl“?',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        'Zahlen mit den Einerziffern 1, 3, 5, 7, 9 sind ungerade Zahlen, daher ist ' + odd + ' eine ungerade Zahl.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', 'siebenundvierzig', 'vierundsiebzig', 'vier-sieben', 'vierhundertsieben'], ['80', 'achtzig', 'null-acht', 'acht-null', 'achthundert'], ['93', 'dreiundneunzig', 'neununddreißig', 'neun-drei', 'neunhundertdrei']]);
      return H.mkQ(1, 'Schreibe „ ' + pack[0] + ' “ als Zahlwort:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' wird gelesen als „ ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, 'Wie lauten die „größte zweistellige Zahl“ und die „kleinste zweistellige Zahl“?',
        '99 und 10', ['100 und 10', '99 und 11', '98 und 10'],
        'Die kleinste zweistellige Zahl ist 10, die größte zweistellige Zahl ist 99.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, 'Welche sind die beiden Nachbarzahlen direkt vor und nach „ ' + tens + ' “ – welche ganze Zahl steht [davor]? (Vorsicht beim Zehnerübergang!)',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (Auf keinen Fall fälschlich ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: 'Bei der Vorgängerzahl eines vollen Zehners fälschlich 10 abgezogen' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, 'Bilde aus den Ziffernkarten „ ' + a + ' “ und „ ' + b + ' “ zweistellige Zahlen. Um wie viel ist die „größte zweistellige Zahl“ größer als die „kleinste zweistellige Zahl“?',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'Die größte ist ' + (b * 10 + a) + ', die kleinste ist ' + (a * 10 + b) + ', der Unterschied beträgt ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'Größte und kleinste zweistellige Zahl bilden und Differenz berechnen' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, 'Bei der zweistelligen Zahl „ ' + d + '' + d + ' “: Um wie viel ist der Wert der linken „ ' + d + ' “ größer als der Wert der rechten „ ' + d + ' “?',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        'Die linke ' + d + ' steht an der Zehnerstelle und bedeutet ' + (d * 10) + ', die rechte ' + d + ' steht an der Einerstelle und bedeutet ' + d + ', Unterschied: ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: 'Gleiche Ziffer hat an Zehner- und Einerstelle unterschiedlichen Wert' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, 'Lege alle [5 Perlen] auf die Zehner- und die Einerstange des Abakus. Welche „kleinste zweistellige Zahl“ lässt sich damit darstellen?',
        '14', ['50', '05', '23'],
        'An der Zehnerstelle einer zweistelligen Zahl muss mindestens 1 Perle sein, die übrigen 4 Perlen kommen auf die Einerstelle – das ergibt die kleinste zweistellige Zahl 14 (05 ist keine zweistellige Zahl!).',
        { mode: 'fill', trap: 'Kleinste zweistellige Zahl auf dem Abakus: Mindestens 1 Perle für Zehner lassen' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, 'Welche der folgenden Zahlen liegt [am nächsten bei 70]?',
        '68', ['62', '75', '80'],
        '68 ist nur 2 von 70 entfernt (näher als 75 mit Abstand 5 oder 62 mit Abstand 8!).',
        { mode: 'mc', trap: 'Für die nächstgelegene Zahl den genauen Abstand berechnen' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, 'Ordne „58, 85, 50, 80“ [von klein nach groß] (nur bei vollständiger Richtigkeit gibt es Punkte):',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'Zuerst die Zehnerstelle, dann die Einerstelle vergleichen: 50 < 58 < 80 < 85.',
        { mode: 'mc', trap: 'Zweistellige Zahlen mit vertauschten Ziffern ordnen' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(Knobelaufgabe) Auf der „Hundertertafel von 1 bis 100“ mit 10 Zahlen pro Zeile steht genau unter der Zahl ' + n + ' die Zahl ' + (n + 10) + '. Welche Zahl steht im Feld „diagonal rechts unterhalb“ der Zahl ' + n + ' ?',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        '1 Feld nach unten bedeutet plus 10 (' + (n + 10) + '), und 1 Feld nach rechts bedeutet plus 1, das ergibt ' + (n + 11) + '!',
        { mode: 'fill', trap: 'Hundertertafel: nach unten +10, nach rechts +1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(Knobelaufgabe) Bei einer zweistelligen Zahl ist „die Einerziffer um 3 größer als die Zehnerziffer“. Wie lautet die [größte] zweistellige Zahl, die diese Bedingung erfüllt?',
        '69', ['96', '58', '79'],
        'Die Einerziffer kann höchstens 9 sein, dann ist die Zehnerziffer = 9 - 3 = 6, also ist die größte Zahl 69 (bei 96 ist die Zehnerziffer um 3 größer als die Einerziffer – genau umgekehrt!).',
        { mode: 'mc', trap: 'Einerziffer um 3 größer als Zehnerziffer: nicht zu 96 vertauschen' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        'Einer plus Einer, Zehner plus Zehner: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        'Einer unter Einer addieren: ' + a + ' + ' + b + ' = ' + ans + ' (nicht zur Zehnerstelle addieren!).', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        'Nur die Zehner addieren, die Einer bleiben gleich: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        'Einer: ' + u + ' + ' + b + ' = ' + (u + b) + ' (Übertrag von 1 in die Zehnerstelle), ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Bei 10 Einern erfolgt ein Übertrag von 1 in die Zehnerstelle: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Einer: ' + u1 + ' + ' + u2 + ' = 10, an der Einerstelle 0 schreiben und 1 in die Zehnerstelle übertragen, ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, 'Ohne zu rechnen: Welche der folgenden Rechenaufgaben hat dasselbe Ergebnis wie „ ' + a + ' + ' + b + ' “?',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        'Kommutativgesetz (Tauschgesetz) der Addition: Vertauscht man die beiden Summanden, bleibt die Summe gleich.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Zuerst auf den vollen Zehner ergänzen: ' + a + ' + ' + c + ' = 40, dann plus ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, 'Ein Buch kostet ' + p1 + ' €, ein Federmäppchen kostet ' + p2 + ' €. Wie viel kosten beide zusammen?',
        tot + ' Euro', [(tot - 10) + ' Euro', Math.abs(p1 - p2) + ' Euro', (tot + 10) + ' Euro'],
        p1 + ' + ' + p2 + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, 'In der Klasse 1A sind ' + c1 + ' Kinder, in der Klasse 1B sind ' + c2 + ' Kinder. Wie viele Kinder sind in beiden Klassen zusammen?',
        tot + ' Kinder', [(tot - 10) + ' Kinder', (tot + 10) + ' Kinder', (tot - 1) + ' Kinder'],
        c1 + ' + ' + c2 + ' = ' + tot + ' Kinder.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, 'In einer Schachtel Kekse sind ' + a + ' Stück. Wie viele Kekse sind in 2 Schachteln insgesamt?',
        ans + ' Stück', [(a + 2) + ' Stück', (ans - 10) + ' Stück', (ans + 2) + ' Stück'],
        a + ' + ' + a + ' = ' + ans + ' Stück.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, 'Rechne: ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        'Übertrag sowohl bei den Einern als auch bei den Zehnern ergibt genau 100.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'Leon hat bei „ ' + a + ' + ' + b + ' “ fälschlich „ ' + wrong + ' “ gerechnet, weil er die ' + b + ' fälschlich zur Zehnerstelle addiert hat! Wie lautet das richtige Ergebnis?',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' ist eine Einerzahl und gehört an die Einerstelle, ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Einstellige Zahl fälschlich zur Zehnerstelle addiert' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, 'Rechne: ' + a + ' + ' + b + ' = (Vorsicht: Bei den Zehnern muss der Übertrag 1 von den Einern dazugezählt werden!)',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Einer: ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' , Übertrag 1; Zehner: ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', ergibt ' + ans + '。',
        { mode: 'fill', trap: 'Übertrag 1 an der Zehnerstelle vergessen' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' Es gibt ' + a + ' Sternchen-Aufkleber, im Vergleich zu ' + p[1] + ' „weniger“ um ' + diff + ' Punkte. ' + p[1] + ' hat wie viele?',
        b + ' Punkte', [(a - diff) + ' Punkte', (b - 10) + ' Punkte', (b + 10) + ' Punkte'],
        p[0] + ' hat weniger, also hat ' + p[1] + ' hat mehr, also addieren: ' + a + ' + ' + diff + ' = ' + b + ' Stück (Bei „weniger“ nicht sofort subtrahieren!).',
        { mode: 'fill', trap: 'Umkehrvergleich: „weniger“ bedeutet hier addieren' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, 'Der Blumenladen hat ' + out + ' Sonnenblumen verkauft und hat noch ' + left + ' übrig. Wie viele Sonnenblumen hatte der Blumenladen ursprünglich?',
        orig + ' Sonnenblumen', [Math.abs(left - out) + ' Sonnenblumen', (orig - 10) + ' Sonnenblumen', (orig + 10) + ' Sonnenblumen'],
        'Verkaufte und übrige zusammenzählen: ' + out + ' + ' + left + ' = ' + orig + ' Sonnenblumen!',
        { mode: 'fill', trap: 'Bei „verkauft“ fälschlich subtrahiert (Ausgangszahl erfordert Addition)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'Ergänze: □ - ' + a + ' = ' + b + '. Welche Zahl gehört in das Kästchen □?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'Minuend = Differenz + Subtrahend = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: 'Zum Berechnen des Minuenden ist Addition nötig' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'Mama hatte ursprünglich ' + a + ' Eier. Heute kauft sie „ein Dutzend“ Eier dazu. Wie viele Eier hat sie jetzt insgesamt?',
        tot + ' Eier', [(a + 6) + ' Eier', (a + 10) + ' Eier', (tot - 10) + ' Eier'],
        'Ein Dutzend = 12 Eier; ' + a + ' + 12 = ' + tot + ' Eier!',
        { mode: 'fill', trap: 'Versteckte Anzahl (ein Dutzend = 12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(Textaufgabe) Leon kauft eine Schachtel Buntstifte für ' + a + ' Euro, ein Malbuch für ' + b + ' Euro und einen Radiergummi für ' + c + ' Euro. Wie viel Euro muss er insgesamt bezahlen?',
        tot + ' Euro', [(a + b) + ' Euro', (tot - 10) + ' Euro', (tot + 10) + ' Euro'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' €.',
        { mode: 'word', trap: 'Fortlaufende Addition dreier zweistelliger Zahlen mit mehrfachem Übertrag' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(Knobelaufgabe) In der Additionsaufgabe „3★ + ▲7 = 85“ stehen ★ und ▲ jeweils für eine Ziffer. Welche Ziffern sind ★ und ▲?',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        'Einerstelle: ★ + 7 endet auf 5, also ★ = 8 (8 + 7 = 15, Übertrag 1); Zehnerstelle: 3 + ▲ + 1 = 8 → ▲ = 4 (Probe: 38 + 47 = 85)!',
        { mode: 'mc', trap: 'Schriftliches Rechenrätsel: Übertrag 1 bei der Zehnerstelle vergessen' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Einer minus Einer, Zehner minus Zehner: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        'Einer von Einern subtrahieren, Zehner bleiben gleich: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        'Nur die Zehner subtrahieren, Einer bleiben gleich: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        'Einer reichen nicht aus, 1 Zehner (= 10) entbündeln: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        'Einer nach Entbündeln wird zu ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ', Zehner minus 1 wird zu ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, 'Rechne: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        '1 Zehner entbündeln ergibt 10 - ' + b + ' = ' + (10 - b) + ', Zehner minus 1, ergibt ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, 'Rechne: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, 'Es gibt ' + a + ' rote Luftballons und ' + b + ' blaue Luftballons. Wie viele rote Luftballons sind es mehr als blaue?',
        diff + ' Stück', [(a + b) + ' Stück', (diff + 10) + ' Stück', (diff - 10) + ' Stück'],
        a + ' − ' + b + ' = ' + diff + ' Stück.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, 'Ein Bilderbuch kostet ' + p + ' Euro. Wenn man mit 50 Euro bezahlt, wie viel Wechselgeld bekommt man zurück?',
        change + ' Euro', [(change + 10) + ' Euro', p + ' Euro', (change - 1) + ' Euro'],
        '50 − ' + p + ' = ' + change + ' €.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        'Nach Entbündeln ergibt die Zehnerstelle 0 und wird nicht geschrieben; das Ergebnis ist einstellig: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, 'Rechne: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', dann minus ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, 'Ein Geschichtenbuch hat insgesamt ' + tot + ' Seiten. Lukas hat schon ' + read + ' Seiten gelesen. Wie viele Seiten sind noch übrig?',
        rem + ' Seiten', [(rem + 10) + ' Seiten', (tot + read) + ' Seiten', (rem - 1) + ' Seiten'],
        tot + ' − ' + read + ' = ' + rem + ' Seiten.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, 'Rechne: ' + a + ' − ' + b + ' = (Häufige Falle: Wenn die Einer nicht reichen, Zehner entbündeln – nicht umkehren zu ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        'Einer: ' + u1 + ' minus ' + u2 + ' geht nicht; 1 Zehner entbündeln: ' + a + ' − ' + b + ' = ' + ans + ' (umgekehrt subtrahiert ergibt fälschlicherweise ' + wrong + '!)。',
        { mode: 'fill', trap: 'Subtraktion mit Zehnerübergang: Ziffern umgekehrt (groß minus klein)' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, 'Berechne: 100 - ' + b + ' = (Achtung: Die Zehnerstelle wird nach dem Entbündeln zu 9!)',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        '100 wird aufgeteilt in 90 + 10; Einer: 10 - ' + (b % 10) + ', Zehner: 9 - ' + Math.floor(b / 10) + ', ergibt ' + ans + '。',
        { mode: 'fill', trap: 'Bei 100 minus zweistellige Zahl vergessen, dass der Zehner zu 9 wird' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' Es gibt ' + a + ' Euro, im Vergleich zu ' + p[1] + ' „mehr“ um ' + diff + ' €. ' + p[1] + ' hat wie viel Euro?',
        b + ' Euro', [(a + diff) + ' Euro', (b + 10) + ' Euro', (b - 10) + ' Euro'],
        p[0] + ' hat mehr, also hat ' + p[1] + ' weniger: ' + a + ' − ' + diff + ' = ' + b + ' Euro (Bei „mehr“ nicht sofort addieren!).',
        { mode: 'fill', trap: 'Umkehrvergleich: „mehr“ bedeutet hier subtrahieren' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, 'Ergänze: ' + a + ' − □ = ' + b + '. Welche Zahl gehört in das Kästchen □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Unbekannten Subtrahenden fälschlich addiert' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'Mama ist dieses Jahr ' + mom + ' Jahre alt, Mia ist dieses Jahr ' + kid + ' Jahre alt. Wie viele Jahre ist Mama in 5 Jahren älter als Mia?',
        diff + ' Jahre', [(diff + 5) + ' Jahre', (diff - 5) + ' Jahre', (diff + 10) + ' Jahre'],
        'Beide werden gleichzeitig 5 Jahre älter – der Altersunterschied bleibt immer gleich! ' + mom + ' − ' + kid + ' = ' + diff + ' Jahre (Auf keinen Fall 5 addieren!).',
        { mode: 'fill', trap: 'Altersunterschied ändert sich mit den Jahren nicht' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'Papa bezahlt mit 50 Euro für eine Tasse Kaffee zu ' + p1 + ' Euro und ein Sandwich zu ' + p2 + ' Euro. Wie viel Wechselgeld bekommt er zurück?',
        rem + ' Euro', [(p1 + p2) + ' Euro', (50 - p1) + ' Euro', (rem + 10) + ' Euro'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' €.',
        { mode: 'fill', trap: 'Wechselgeld nach zwei Einkäufen durch fortlaufende Subtraktion' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(Textaufgabe) Im Schreibwarenladen kostet ein Schulranzen ' + p1 + ' Euro und eine Trinkflasche ' + p2 + ' Euro. Mama hat 100 Euro dabei und kauft beide Sachen. Wie viel Wechselgeld bekommt sie zurück?',
        rem + ' Euro', [(p1 + p2) + ' Euro', (100 - p1) + ' Euro', (rem + 10) + ' Euro'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' €.',
        { mode: 'word', trap: 'Zwei Einkäufe von 100 Euro fortlaufend subtrahieren' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(Knobelaufgabe) In der Subtraktionsaufgabe „7★ - 28 = ▲5“: Für welche Ziffern stehen ★ und ▲?',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        'Einerstelle: ★ - 8 = 5, also 1 Zehner entbündeln zu 13 - 8 = 5, daher ★ = 3; Zehnerstelle: 7 minus 1 wird zu 6, 6 - 2 = 4, daher ▲ = 4 (Probe: 73 - 28 = 45)!',
        { mode: 'mc', trap: 'Subtraktionsrätsel: Entbündelte 1 bei der Zehnerstelle vergessen' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, 'Schau dir das Lineal auf dem Bild an: Wie viele Zentimeter (cm) lang ist dieser Wachsmalstift?',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        'Das linke Ende liegt bei 0 cm, das rechte Ende bei ' + len + ' cm. Die Länge beträgt ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Wachsmalstift') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, 'Wie lautet die internationale Abkürzung für die in Hongkong gebräuchliche Längeneinheit „Zentimeter“?',
        'cm', ['kg', 'mL', 'km'],
        'Die Abkürzung für Zentimeter ist cm (centimetre).', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, 'Welcher der folgenden Gegenstände ist ungefähr „1 Zentimeter (1 cm)“ lang?',
        'Die Breite des Fingernagels eines Grundschulkindes', ['Die Länge eines Busses', 'Die Länge einer Klassenzimmertafel', 'Die Höhe eines Schreibtisches'],
        'Ein Fingernagel ist etwa 1 Zentimeter breit – eine tolle Orientierungshilfe für 1 cm!', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, 'Schau dir das Lineal auf dem Bild an: Wie viele Zentimeter lang ist dieser Bleistift?',
        len + ' Zentimeter', [(len + 1) + ' Zentimeter', (len - 1) + ' Zentimeter', '9 Zentimeter'],
        'Von 0 cm bis ' + len + ' cm gemessen, das sind ' + len + ' Zentimeter.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Bleistift') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, 'Ein roter Papierstreifen ist ' + a + ' cm lang, ein gelber Papierstreifen ist ' + b + ' cm lang. Wie viele cm lang sind beide zusammen (ohne Überlappung)?',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'Band A ist ' + a + ' Zentimeter lang, Band B ist ' + b + ' Zentimeter lang. Wie viele Zentimeter länger als Band B ist Band A?',
        diff + ' Zentimeter', [(a + b) + ' Zentimeter', (diff + 1) + ' Zentimeter', (diff - 1) + ' Zentimeter'],
        a + ' − ' + b + ' = ' + diff + ' Zentimeter.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'Ein Geschenkband war ursprünglich ' + a + ' cm lang. Nachdem ' + cut + ' cm abgeschnitten wurden, wie viele cm bleiben übrig?',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'Woran sollte man beim Messen eines Bleistifts mit dem Lineal ein Ende anlegen, um die Länge am einfachsten direkt abzulesen?',
        'An den „0“-Strich (und das Lineal gerade an den Bleistift anlegen)',
        ['An den „1“-Strich und einfach die Zahl am rechten Ende ablesen', 'Das Lineal schräg anlegen', 'An die äußerste Kunststoffkante ohne Skala anlegen'],
        'Beim Messen legt man ein Ende des Gegenstands an den „0“-Strich und hält das Lineal gerade!', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, 'Der rote Stift ist 12 cm lang, der blaue Stift 9 cm und der grüne Stift 15 cm. Welcher Stift ist am längsten und welcher am kürzesten?',
        'Grüner Stift am längsten, blauer Stift am kürzesten', ['Grüner Stift am längsten, roter Stift am kürzesten', 'Roter Stift am längsten, blauer Stift am kürzesten', 'Blauer Stift am längsten, grüner Stift am kürzesten'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'Lukas misst den Schreibtisch mit seiner „Handspanne“ und erhält 5 Handspannen. Papa misst denselben Schreibtisch mit seiner Handspanne und erhält 3 Handspannen. Warum sind die Ergebnisse unterschiedlich?',
        'Weil die Hände verschieden groß sind; man braucht eine einheitliche Maßeinheit (z. B. Zentimeter)',
        ['Weil der Schreibtisch geschrumpft ist', 'Weil Papa sich verzählt hat', 'Weil Lukas falsch gemessen hat'],
        'Eigene Körpermaße sind bei jedem verschieden groß, deshalb braucht man Standardeinheiten wie „Zentimeter (cm)“!', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, 'Jede Büroklammer ist 3 cm lang. ' + n + ' Büroklammern in einer Reihe sind genau so lang wie eine Zahnbürste. Wie viele cm lang ist die Zahnbürste?',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' -mal 3 cm zusammenzählen = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, 'Wie viele Zentimeter lang ist ungefähr ein normaler kleiner Radiergummi?',
        '4 Zentimeter', ['40 Zentimeter', '100 Zentimeter', '0 Zentimeter'],
        'Ein normaler Radiergummi ist etwa 3 bis 5 Zentimeter lang.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, 'Schau dir das Lineal auf dem Bild an: Dieses Lineal ist links abgebrochen! Der Radiergummi beginnt bei „ ' + start + ' cm“ und das rechte Ende liegt bei „ ' + end + ' cm“. Wie viele cm lang ist der Radiergummi wirklich?',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        'Bei einem abgebrochenen Lineal gilt immer „Endwert minus Startwert“: ' + end + ' − ' + start + ' = ' + len + ' cm (Nicht einfach die Zahl am rechten Ende ablesen: ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, 'Radiergummi'), trap: 'Bei abgebrochenem Lineal fälschlich den Endwert direkt abgelesen' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, 'Schau dir das Lineal auf dem Bild an: Paul legt die Marke „1 cm“ des Lineals an das linke Ende des Bleistifts, das rechte Ende liegt bei „ ' + end + ' cm“. Wie viele cm lang ist der Bleistift wirklich?',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        'Es wurde ab 1 cm gemessen, nicht ab 0! Wirkliche Länge = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'Bleistift'), trap: 'Ab 1 cm gemessen und vergessen, 1 abzuziehen' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, 'Die beiden Enden von zwei Baumwollschnüren liegen genau zwischen 0 cm und 8 cm, aber Schnur A ist „straff gespannt“ und Schnur B ist „geschlängelt“. Welche Schnur ist in Wirklichkeit länger?',
        'Schnur B (die geschlängelte) ist länger', ['Beide sind gleich lang', 'Schnur A (die gespannte) ist länger', 'Kann man nicht bestimmen'],
        'Wenn man die geschlängelte Schnur B straff zieht, ist sie länger als 8 cm – also ist Schnur B in Wirklichkeit länger!',
        { mode: 'mc', trap: 'Bei gleichen Endpunkten ist die geschlängelte Schnur länger' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, 'Von der Schule zum Park gibt es 3 Wege: Weg A ist ganz gerade, Weg B und Weg C sind kurvig. Welcher Weg hat die kürzeste Strecke?',
        'Weg A (der gerade Weg)', ['Weg B', 'Weg C', 'Alle drei sind gleich kurz'],
        'Die kürzeste Entfernung zwischen zwei Punkten ist eine „gerade Linie“!',
        { mode: 'mc', trap: 'Gerade zwischen zwei Punkten am kürzesten' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, 'Das rote Seil ist ' + a + ' cm lang und um ' + diff + ' cm „kürzer“ als das blaue Seil. Wie lang ist das blaue Seil in cm?',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        'Das rote Seil ist kürzer, also ist das blaue Seil länger: ' + a + ' + ' + diff + ' = ' + b + ' cm (bei „kürzer“ nicht subtrahieren!).',
        { mode: 'fill', trap: 'Umkehrvergleich: Bei „kürzer“ addieren' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'Der Bleistift ist länger als der Radiergummi, das Lineal ist länger als der Bleistift. Welcher dieser drei Gegenstände ist 【am kürzesten】?',
        'Radiergummi', ['Bleistift', 'Lineal', 'Gleich lang'],
        'Lineal > Bleistift > Radiergummi, also ist der Radiergummi am kürzesten.',
        { mode: 'mc', trap: 'Kettenvergleich von drei Objekten (Kürzestes gesucht)' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(Textaufgabe) Eine Büroklammer misst von 2 cm bis 6 cm, ein Wachsmalstift von 3 cm bis 9 cm. Wie viele cm ist der Wachsmalstift länger als die Büroklammer?',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'Büroklammer: 6 - 2 = 4 cm; Wachsmalstift: 9 - 3 = 6 cm; der Wachsmalstift ist 6 - 4 = 2 cm länger!',
        { mode: 'word', trap: 'Zwei abgebrochene Lineale getrennt subtrahieren und vergleichen' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(Denkaufgabe) Ein Band wird genau in der Mitte in zwei gleich lange Hälften gefaltet und mit dem Lineal gemessen. Die Länge beträgt ' + half + ' Zentimeter. Wie viele Zentimeter war das Band ursprünglich lang?',
        full + ' Zentimeter', [half + ' Zentimeter', (half + 2) + ' Zentimeter', (half - 2) + ' Zentimeter'],
        'In zwei Hälften gefaltet ist jede ' + half + ' Zentimeter lang, aufgefaltet ist die ursprüngliche Länge = ' + half + ' + ' + half + ' = ' + full + ' Zentimeter!',
        { mode: 'word', trap: 'Gefaltetes Band auf doppelte Originallänge zurückrechnen' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, 'Wie viele „1-Jiao“-Münzen bekommt man für eine „1-Dollar“-Münze?',
        '10 Zahlen', ['2 Münzen', '5 Zahlen', '100 Münzen'],
        '1 Dollar = 10 Jiao, also bekommt man 10 „1-Jiao“-Münzen.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Für eine „1-Dollar“-Münze bekommt man genau wie viele „ ' + (is5 ? '5-Jiao' : '2-Jiao') + ' “-Münzen?',
        is5 ? '2 Münzen' : '5 Zahlen', is5 ? ['5 Zahlen', '10 Zahlen', '1 Münze'] : ['2 Münzen', '10 Zahlen', '4 Zahlen'],
        is5 ? '5 Jiao + 5 Jiao = 10 Jiao = 1 Dollar (2 Münzen).' : '5 × 2 Jiao = 10 Jiao = 1 Dollar.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, 'Welche der in Hongkong umlaufenden Münzen hat einen besonderen „wellenförmigen (zwölfeckigen Wellen-)Rand“?',
        '2 Dollar', ['1 €', '5 Dollar', '10 €'],
        'Die 2-Dollar-Münze (und die 2-Jiao-Münze) in Hongkong haben einen wellenförmigen Rand, damit man sie leicht unterscheiden kann!', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, 'Welche Münze in Hongkong ist eine „zweifarbige Münze“ mit silbernem Außenring und goldenem Kern und hat den größten Nennwert?',
        '10 €', ['5 Dollar', '2 Dollar', '1 €'],
        'Die 10-Dollar-Münze ist die zweifarbige (gold-silberne) Münze mit dem größten Nennwert in Hongkong.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Für eine „10-Dollar“-Münze bekommt man wie viele „ ' + (is5 ? '5 Dollar' : '2 Dollar') + ' “-Münzen?',
        is5 ? '2 Münzen' : '5 Zahlen', is5 ? ['5 Zahlen', '10 Zahlen', '4 Zahlen'] : ['2 Münzen', '10 Zahlen', '4 Zahlen'],
        is5 ? '5 + 5 = 10 Dollar, also 2 Münzen.' : '5 × 2 Dollar = 10 Dollar, also 5 Münzen.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, 'In der Spardose sind ' + n5 + ' 5-Dollar-Münzen, ' + n2 + ' 2-Dollar-Münzen und ' + n1 + ' 1-Dollar-Münzen. Wie viele Dollar sind das insgesamt?',
        tot + ' Euro', [(n5 + n2 + n1) + ' Euro', (tot + 2) + ' Euro', (tot - 1) + ' Euro'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'Auf dem Tisch liegen eine 5-Jiao-, eine 2-Jiao- und eine 1-Jiao-Münze. Wie viele Jiao sind das zusammen?',
        totC + ' Jiao', ['3 Jiao', '10 Jiao', '7 Jiao'],
        '5 + 2 + 1 = 8 Jiao.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, 'Ein Radiergummi kostet ' + p + ' Dollar. Leon bezahlt mit einer 10-Dollar-Münze. Wie viele Dollar bekommt er zurück?',
        change + ' Euro', [p + ' Euro', (change + 1) + ' Euro', (10 + p) + ' Euro'],
        '10 − ' + p + ' = ' + change + ' €.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'Ein Brötchen kostet ' + p1 + ' Dollar, eine Packung Milch kostet ' + p2 + ' Dollar. Wie viele Dollar muss man insgesamt bezahlen?',
        tot + ' Euro', [Math.abs(p1 - p2) + ' Euro', (tot + 1) + ' Euro', (tot - 1) + ' Euro'],
        p1 + ' + ' + p2 + ' = ' + tot + ' €.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, 'Welchen Münzwert gibt es in Hongkong 【nicht】?',
        '3 Dollar', ['2 Dollar', '5-Jiao', '2-Jiao'],
        'In Hongkong gibt es Münzen zu 1 Jiao, 2 Jiao, 5 Jiao, 1 Dollar, 2 Dollar, 5 Dollar und 10 Dollar, aber keine 3-Dollar-Münze.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, 'Wie viel sind eine ' + d + ' -Dollar-Münze und eine ' + c + ' -Jiao-Münze zusammen?',
        d + ' Dollar ' + c + ' Jiao', [(d + c) + ' Euro', (d + c) + ' Jiao', c + ' Dollar ' + d + ' Jiao'],
        'Dollar und Jiao werden getrennt geschrieben, zusammen sind es ' + d + ' Dollar ' + c + ' Jiao (nicht einfach ' + d + ' + ' + c + ' direkt addieren!).', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' „5-Dollar“-Münzen sind zusammen wie viele Dollar?',
        (n * 5) + ' Euro', [(n + 5) + ' Euro', (n * 2) + ' Euro', (n * 10) + ' Euro'],
        n + ' Fünfer addiert = ' + (n * 5) + ' €.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'Leon hat 5 „1-Jiao“-Münzen, Mia hat 1 „1-Dollar“-Münze. Wer hat mehr Geld? Wie viele Jiao mehr?',
        'Mia hat mehr, 5 Jiao mehr', ['Leon hat mehr, weil er 5 Münzen hat', 'Beide haben gleich viel', 'Mia hat mehr, 1 Jiao mehr'],
        'Leon hat 5 Jiao, Mia hat 1 Dollar = 10 Jiao. Mia hat 10 - 5 = 5 Jiao mehr als Leon (nicht nur die Anzahl der Münzen zählen!).',
        { mode: 'mc', trap: 'Geldbetrag fälschlich nach der Münzanzahl beurteilen' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, 'Wie viele Dollar und wie viele Jiao sind 3 „5-Jiao“-Münzen zusammen?',
        '1 Dollar 5 Jiao', ['15 Dollar', '3 Dollar 5 Jiao', '8 Jiao'],
        '5 Jiao + 5 Jiao + 5 Jiao = 15 Jiao = 1 Dollar 5 Jiao!',
        { mode: 'mc', trap: '15 Jiao mit Übertrag als 1 Dollar 5 Jiao schreiben' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'Ein Bonbon kostet ' + c + ' Jiao. Hannah bezahlt mit einer „1-Dollar“-Münze. Wie viele Jiao bekommt sie zurück?',
        ch + ' Jiao', [(c - 1) + ' Jiao', '1 Dollar ' + c + ' Jiao', (10 + c) + ' Jiao'],
        '1 Dollar in 10 Jiao umwandeln: 10 Jiao - ' + c + ' Jiao = ' + ch + ' Jiao!',
        { mode: 'fill', trap: 'Bei Dollar minus Jiao zuerst in 10 Jiao umwandeln' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'Ein Übungsheft kostet ' + p + ' Dollar. Lukas bezahlt mit 【2 „5-Dollar“-Münzen】. Wie viele Dollar bekommt er zurück?',
        ch + ' Euro', [(p - 5) + ' Euro', (ch + 5) + ' Euro', p + ' Euro'],
        '2 × 5 Dollar = 10 Dollar; Rückgeld: 10 - ' + p + ' = ' + ch + ' €.',
        { mode: 'fill', trap: 'Mehrere Münzen zuerst zum Gesamtbetrag zusammenzählen' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, 'Wie viele Hongkong-Münzen braucht man 【mindestens】, um genau „8 Dollar“ zu legen?',
        '3 Münzen (je eine 5-, 2- und 1-Dollar-Münze)', ['4 Münzen (vier 2-Dollar-Münzen)', '8 Münzen (acht 1-Dollar-Münzen)', '2 Münzen (5 Dollar und 3 Dollar)'],
        'In Hongkong gibt es keine 3-Dollar-Münze, also braucht man mindestens 5 Dollar + 2 Dollar + 1 Dollar = 3 Münzen!',
        { mode: 'mc', trap: 'Mindestanzahl Münzen legen (keine 3-Dollar-Münze)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'Paul hat 15 Dollar und möchte einen Stift für ' + p1 + ' Dollar und eine Schachtel Radiergummis für ' + p2 + ' Dollar kaufen. Reicht sein Geld? Wie viele Dollar fehlen noch?',
        'Reicht nicht, es fehlen noch ' + need + ' Euro', ['Reicht, es bleiben noch ' + need + ' Euro', 'Reicht nicht, es fehlen noch 3 Dollar', 'Genau passend'],
        '9 + 8 = 17 Dollar > 15 Dollar, es fehlen noch 17 - 15 = ' + need + ' €.',
        { mode: 'mc', trap: 'Summe zweier Artikel mit vorhandenem Geld vergleichen' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(Denkaufgabe) Im Geldbeutel sind eine 5-Dollar-, drei 2-Dollar- und vier 1-Dollar-Münzen. Um genau „7 Dollar“ ohne Rückgeld zu bezahlen, welche Zahlweise ist 【falsch】?',
        '1 × 5 Dollar + 2 × 2 Dollar',
        ['1 × 5 Dollar + 1 × 2 Dollar', '3 × 2 Dollar + 1 × 1 Dollar', '1 × 5 Dollar + 2 × 1 Dollar'],
        '1 × 5 Dollar + 2 × 2 Dollar = 9 Dollar (nicht 7 Dollar!), die anderen drei ergeben genau 7 Dollar!',
        { mode: 'mc', trap: 'Verschiedene Münzkombinationen für einen Zielbetrag' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(Textaufgabe) Jeder Fischbällchen-Spieß kostet ' + p + ' Dollar. Mia kauft 2 Spieße und bezahlt mit einer 10-Dollar-Münze. Wie viele Dollar bekommt sie zurück?',
        change + ' Euro', ['6 Dollar', '8 Dollar', '4 Dollar'],
        '2 Spieße kosten 4 + 4 = 8 Dollar; Rückgeld: 10 - 8 = ' + change + ' €.',
        { mode: 'word', trap: 'Zwei gleiche Artikel kaufen und Rückgeld berechnen' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Schau auf die Uhr im Bild: Wie spät ist es?',
        h + ' Uhr', [h + ' Uhr 30', '12 Uhr', (h === 11 ? 10 : h + 1) + ' Uhr'],
        'Der lange Zeiger (Minutenzeiger) zeigt auf die 12, der kurze Zeiger (Stundenzeiger) zeigt auf die ' + h + ', es ist ' + h + ' Uhr.',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Schau auf die Uhr im Bild: Wie spät ist es?',
        h + ' Uhr 30', [h + ' Uhr', (h + 1) + ' Uhr 30', '6 Uhr'],
        'Der lange Zeiger zeigt auf die 6, der kurze Zeiger steht genau zwischen ' + h + ' und ' + (h + 1) + ' in der Mitte, es ist ' + h + ' Uhr 30!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'Wie heißen der „kürzere“ und der „längere“ Zeiger auf einer herkömmlichen Zeigeruhr?',
        'Der kurze ist der Stundenzeiger, der lange ist der Minutenzeiger', ['Der kurze ist der Minutenzeiger, der lange ist der Stundenzeiger', 'Beide heißen Stundenzeiger', 'Der kurze ist der Sekundenzeiger, der lange ist der Stundenzeiger'],
        'Merkspruch: „Kurz und dick ist der Stundenzeiger, lang und dünn ist der Minutenzeiger.“', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'Auf welche Zahl zeigt der Minutenzeiger immer bei einer „vollen Stunde“?',
        '12', ['6', '3', '9'],
        'Zur vollen Stunde zeigt der Minutenzeiger immer genau nach oben auf die 12.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'Auf welche Zahl zeigt der Minutenzeiger immer bei einer „halben Stunde“?',
        '6', ['12', '3', '9'],
        'Zur halben Stunde hat der Minutenzeiger genau eine halbe Drehung gemacht und zeigt genau nach unten auf die 6.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, 'Schau auf das Bild: Stunden- und Minutenzeiger liegen genau übereinander und zeigen zusammen auf die „12“. Wie spät ist es?',
        '12 Uhr', ['12 Uhr 30', '6 Uhr', '1 Uhr'],
        'Stunden- und Minutenzeiger zeigen zusammen auf die 12, es ist 12 Uhr!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, 'Schau dir das Bild an: Der Minutenzeiger zeigt auf 12, der Stundenzeiger auf 6. Beide Zeiger bilden eine senkrechte Linie. Wie spät ist es jetzt?',
        '6 Uhr', ['12 Uhr 30', '6:30 Uhr', '12 Uhr'],
        'Der Minutenzeiger auf 12 bedeutet volle Stunde, der Stundenzeiger zeigt auf 6, also ist es 6:00 Uhr.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Es ist jetzt ' + h + ' :00 Uhr. Wie spät ist es in 1 Stunde?',
        (h + 1) + ' Uhr', [h + ' Uhr 30', (h + 2) + ' Uhr', (h - 1) + ' Uhr'],
        h + ' + 1 = ' + (h + 1) + ' Uhr.', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'Die Vorlesezeit beginnt um ' + h + ' :30 Uhr und endet 2 Stunden später. Wann ist sie zu Ende?',
        (h + 2) + ' Uhr 30', [(h + 2) + ' Uhr', (h + 1) + ' Uhr 30', (h + 3) + ' Uhr 30'],
        'Nach 2 Stunden bleibt der Minutenzeiger gleich, der Stundenzeiger geht um 2 weiter: ' + (h + 2) + ' :30 Uhr.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, 'Die Bibliothek ist von ' + h1 + ' :00 Uhr bis ' + h2 + ' :00 Uhr geöffnet. Wie viele Stunden ist sie insgesamt geöffnet?',
        dur + ' Stunden', [(dur + 1) + ' Stunden', (dur - 1) + ' Stunden', h2 + ' Stunden'],
        h2 + ' − ' + h1 + ' = ' + dur + ' Stunden.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Es ist jetzt ' + h + ' :00 Uhr. Wie spät ist es nach einer „halben Stunde“?',
        h + ' Uhr 30', [(h + 1) + ' Uhr', (h + 1) + ' Uhr 30', (h - 1) + ' Uhr 30'],
        h + ' :00 Uhr plus eine halbe Stunde ist ' + h + ' :30 Uhr.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, 'Das Bild zeigt, wann Leon morgens pünktlich zum Unterricht in der Schule ankommt. Wie spät ist es?',
        '8:00 Uhr', ['8:30 Uhr', '12 Uhr', '9:00 Uhr'],
        'Der Minutenzeiger zeigt auf 12, der Stundenzeiger auf 8. Es ist 8:00 Uhr.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, 'Schau dir das Bild an: Der kurze Zeiger steht genau zwischen „ ' + h + ' “ und „ ' + (h + 1) + ' “, der lange Zeiger zeigt auf 6. Wie spät ist es jetzt? (Achtung: Nicht als ' + (h + 1) + ' :30 Uhr ablesen!)',
        h + ' Uhr 30', [(h + 1) + ' Uhr 30', h + ' Uhr', (h + 1) + ' Uhr'],
        'Der Stundenzeiger ist gerade an ' + h + ' vorbei und hat ' + (h + 1) + ' noch nicht erreicht. Daher muss man die Zahl ablesen, an der er gerade vorbei ist: ' + h + ' Uhr 30!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Halbe Stunde fälschlich als größere nachfolgende Zahl abgelesen' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, 'Schau dir das Bild an: Der kurze Zeiger steht zwischen „12“ und „1“, der lange Zeiger zeigt auf 6. Wie spät ist es jetzt? (Sehr häufige Falle!)',
        '12 Uhr 30', ['1:30 Uhr', '6 Uhr', '12 Uhr'],
        'Der Stundenzeiger ist gerade an 12 vorbei und noch nicht bei 1, also ist es „12:30 Uhr“ (nicht einfach 1:30 Uhr ablesen, weil 1 kleiner ist!).',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: '12:30 Uhr fälschlich als 1:30 Uhr abgelesen' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'Es ist jetzt ' + h + ' :30 Uhr. Wie spät ist es nach einer „halben Stunde“?',
        (h + 1) + ' Uhr', [h + ' Uhr', (h + 1) + ' Uhr 30', (h + 2) + ' Uhr'],
        'Halbe Stunde + halbe Stunde = 1 Stunde. Der Minutenzeiger wandert von 6 auf 12 zur vollen Stunde: ' + (h + 1) + ' :00 Uhr!',
        { mode: 'mc', trap: 'Halbe Stunde plus halbe Stunde ergibt die nächste volle Stunde' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, 'Schau dir das Zifferblatt an: Der lange Zeiger zeigt auf 6, der kurze steht zwischen 6 und 7. Wie spät ist es jetzt?',
        '6:30 Uhr', ['7:30 Uhr', '6 Uhr', '12 Uhr 30'],
        'Der Stundenzeiger ist gerade über 6, der Minutenzeiger zeigt auf 6: Es ist 6:30 Uhr.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: '6:30 Uhr und 6:00 Uhr verwechselt' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'Es ist jetzt „1:00 Uhr“. Wie spät war es [vor 1 Stunde]?',
        '12 Uhr', ['0:00 Uhr', '2:00 Uhr', '11:00 Uhr'],
        'Auf dem Zifferblatt steht vor der 1 die 12, also war es vor 1 Stunde 12:00 Uhr!',
        { mode: 'mc', trap: '1 Stunde vor 1:00 Uhr über die 12 zurück' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' und ' + p[1] + ' brechen gleichzeitig um 2:00 Uhr zum Park auf. ' + p[0] + ' kommt um 2:30 Uhr an, ' + p[1] + ' kommt um 3:00 Uhr an. Wer geht schneller?',
        p[0] + ' ist schneller', [p[1] + ' ist schneller', 'Beide sind gleich schnell', 'Nicht vergleichbar'],
        p[0] + ' brauchte nur eine halbe Stunde bis zur Ankunft, ' + p[1] + ' brauchte 1 Stunde. Früher ankommen / weniger Zeit brauchen bedeutet schneller sein!',
        { mode: 'mc', trap: 'Früher ankommen bedeutet höhere Geschwindigkeit' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(Textaufgabe) Eine Mittagsparty beginnt um „11:30 Uhr“ und dauert 2 Stunden. Wann endet die Party?',
        '1:30 Uhr', ['13:00 Uhr', '12 Uhr 30', '2:30 Uhr'],
        '11:30 Uhr → 12:30 Uhr (+ 1 Stunde) → 1:30 Uhr (+ 2 Stunden)!',
        { mode: 'mc', trap: 'Übergang über 12 Uhr auf dem Zifferblatt' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(Knobelaufgabe) Die Uhr auf dem Bild [geht eine halbe Stunde nach]. Wie spät müsste es jetzt eigentlich sein?',
        (h + 1) + ' Uhr', [h + ' Uhr', (h + 1) + ' Uhr 30', (h - 1) + ' Uhr 30'],
        'Das Zifferblatt zeigt ' + h + ' :30 Uhr. Da die Uhr eine halbe Stunde nachgeht, stellt man sie eine halbe Stunde vor → ' + (h + 1) + ' :00 Uhr!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Geht die Uhr nach, muss man sie vorstellen' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['de'];
  B.P1 = B.P1 || {};

  var DOWS = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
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
      return H.mkQ(1, 'Wie viele Tage hat eine Woche insgesamt?',
        '7 Tage', ['5 Tage', '6 Tage', '10 Tage'],
        'Eine Woche geht von Sonntag bis Samstag und hat insgesamt 7 Tage.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, 'Wie viele Monate hat ein Jahr insgesamt?',
        '12 Monate', ['10 Monate', '7 Monate', '14 Monate'],
        'Ein Jahr geht von Januar bis Dezember und hat insgesamt 12 Monate.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, 'Heute ist ' + DOWS[d] + '. Welcher Wochentag ist morgen?',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ': Der nächste Tag ist ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, 'Heute ist ' + DOWS[d] + '. Welcher Wochentag war gestern?',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ': Der Tag davor ist ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, 'Zwischen ' + DOWS[before] + ' und ' + DOWS[after] + ' liegt welcher Tag?',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        'Die Reihenfolge ist ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' . Monat: Welcher ist der ' + (askNext ? 'nächste Monat' : 'vorherige Monat') + '?',
        ans + ' . Monat', [w1 + ' . Monat', w2 + ' . Monat', m + ' . Monat'],
        m + ' . Monat ' + (askNext ? '– danach kommt der ' : '– davor kommt der ') + ans + ' . Monat.', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' . Monat ist ein langer Monat. Wie viele Tage hat dieser Monat insgesamt?',
        '31 Tage', ['30 Tage', '28 Tage', '29 Tage'],
        'Der 1., 3., 5., 7., 8., 10. und 12. Monat sind lange Monate mit je 31 Tagen.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' . Monat ist ein kurzer Monat. Wie viele Tage hat dieser Monat insgesamt?',
        '30 Tage', ['31 Tage', '28 Tage', '29 Tage'],
        'Der 4., 6., 9. und 11. Monat sind kurze Monate mit je 30 Tagen.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, 'Schau dir den Kalender unten für den ' + m + ' . Monat an. Im ' + m + ' . Monat: Welcher Wochentag ist der 1.?',
        DOWS[sd], wr,
        'Suche im Kalender die Spalte mit der Zahl „1“; darüber steht ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' . Monat', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, 'Schau dir den Kalender unten für den ' + m + ' . Monat an. Im ' + m + ' . Monat: Welcher Wochentag ist der ' + day + ' .?',
        DOWS[ansDow], wr,
        'Suche den ' + day + ' . Tag in seiner Spalte; ganz oben steht ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' . Monat', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, 'Schau dir den Kalender unten für den ' + m + ' . Monat an: Auf welches Datum fällt in diesem Monat der erste ' + DOWS[targetDow] + '?',
        firstDay + ' . Tag', [(firstDay + 7) + ' . Tag', (firstDay + 1) + ' . Tag', (firstDay === 1 ? 2 : firstDay - 1) + ' . Tag'],
        'Schau in der Spalte ' + DOWS[targetDow] + ' ganz oben nach dem Datum: Es ist der ' + firstDay + ' . Tag.',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' . Monat', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, 'Die Pausen-Ausstellung dauert 1 Woche und noch ' + extra + ' Tage. Wie viele Tage dauert sie insgesamt?',
        tot + ' Tage', [(extra + 5) + ' Tage', (tot + 1) + ' Tage', (tot - 1) + ' Tage'],
        '1 Woche = 7 Tage, 7 + ' + extra + ' = ' + tot + ' Tage.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, 'Schau dir den Kalender unten an: Der ' + m + ' . Monat: Welcher Wochentag ist der ' + d1 + ' . Tag ist ein ' + DOWS[dow] + '. Welches Datum ist der nächste ' + DOWS[dow] + ' im ' + m + ' . Monat?',
        d2 + ' . Tag', [(d1 + 6) + ' . Tag', (d1 + 8) + ' . Tag', (d1 + 10) + ' . Tag'],
        'Pro Woche kommen 7 Tage dazu: ' + d1 + ' + 7 = ' + d2 + ' . Tag (nicht fälschlich 6 oder 10 addieren!).',
        { mode: 'fill', trap: 'Für nächste Woche fälschlich 6 oder 10 Tage addiert', svg: H.SVG1.miniCal(m + ' . Monat', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '[Gestern] war ' + DOWS[yest] + '. Welcher Wochentag ist [morgen]?',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        'Gestern war ' + DOWS[yest] + ' → heute ist ' + DOWS[today] + ' → morgen ist ' + DOWS[tom] + ' (nicht nur 1 Tag dazuzählen und heute nennen!).',
        { mode: 'mc', trap: 'Bei Frage von gestern nach morgen den heutigen Tag vergessen' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '[Morgen] ist ' + DOWS[tom] + '. Welcher Wochentag war [gestern]?',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        'Morgen ist ' + DOWS[tom] + ' → heute ist ' + DOWS[today] + ' → gestern war ' + DOWS[yest] + ' (man muss 2 Tage zurückzählen!).',
        { mode: 'mc', trap: 'Bei Frage von morgen nach gestern nur 1 Tag zurückgezählt' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'Schaltjahr' : 'Gemeinjahr') + ': Wie viele Tage hat der 2. Monat?',
        (isLeap ? '29 Tage' : '28 Tage'), [(isLeap ? '28 Tage' : '29 Tage'), '30 Tage', '31 Tage'],
        'Der Februar ist der kürzeste Monat: Ein Gemeinjahr hat 28 Tage, ein Schaltjahr hat 29 Tage (niemals 30 Tage!).',
        { mode: 'mc', trap: 'Irrtum: Februar habe 30 Tage oder Verwechslung von Gemein- und Schaltjahr' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Ab ' + DOWS[sd] + ' (einschließlich ' + DOWS[sd] + ') geht man ' + dur + ' Tage hintereinander schwimmen. Welcher Wochentag ist der letzte Tag?',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        'Ab ' + DOWS[sd] + ' als 1. Tag nehmen und ' + dur + ' Tage abzählen – der letzte Tag ist ' + DOWS[endDow] + ' (Achtung: nicht einfach ' + dur + '!)。',
        { mode: 'mc', trap: 'Bei aufeinanderfolgenden Tagen den ersten Tag nicht mitgezählt' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, 'Welcher Monat kommt nach dem Dezember?',
          'Januar', ['13. Monat', 'November', 'Februar'],
          'Ein Jahr hat nur 12 Monate. Nach dem Dezember beginnt der Januar des neuen Jahres (es gibt keinen 13. Monat!).',
          { mode: 'mc', trap: 'Nach Dezember fälschlicherweise 13. Monat geantwortet' });
      }
      return H.mkQ(2, 'Welcher Monat kommt vor dem Januar?',
        'Dezember', ['0. Monat', 'Februar', 'November'],
        'Vor dem Januar liegt der Dezember des Vorjahres (es gibt keinen 0. Monat!).',
        { mode: 'mc', trap: 'Vor Januar fälschlicherweise 0. Monat geantwortet' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5 Zahlen' : '4 Zahlen';
      return H.mkQ(3, m + ' . Monat hat insgesamt 31 Tage und der 1. ist ein ' + DOWS[sd] + ' (siehe Abbildung unten). In diesem gesamten ' + m + ' . Monat: Wie viele ' + DOWS[target] + '?',
        ans, [askFive ? '4 Zahlen' : '5 Zahlen', '3', '6 Zahlen'],
        'Vom 1. ausgehend immer +7 Tage zählen: Der 1., 8., 15., 22. und 29. sind jeweils ein ' + DOWS[sd] + ' (insgesamt 5), während der ' + DOWS[(sd + 4) % 7] + ' auf den 5., 12., 19. und 26. fällt (insgesamt 4).',
        { mode: 'mc', trap: 'Fortgeschrittene Kalenderberechnung für den ganzen Monat (5. Wochentag am 29./30./31.)', svg: H.SVG1.miniCal(m + ' . Monat', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '[Übermorgen] ist ' + DOWS[d] + '. Welcher Wochentag ist von [heute] an in ' + k + ' Tagen?',
        DOWS[ans], wr,
        'Übermorgen ist ' + DOWS[d] + ' → 2 Tage zurückrechnen ergibt: Heute ist ' + DOWS[today] + ', plus ' + k + ' Tage ergibt ' + DOWS[ans] + '!',
        { mode: 'mc', trap: 'Direkt ab übermorgen gezählt, ohne zuerst „heute“ zu bestimmen' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, 'Welcher Körper ist unten abgebildet?',
        'Prisma', ['Zylinder', 'Pyramide', 'Kugel'],
        'Oben und unten zwei gleich große, gleich geformte Grundflächen und flache viereckige Seitenflächen – das ist ein Prisma.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, 'Welcher Körper ist unten abgebildet?',
        'Zylinder', ['Prisma', 'Kegel', 'Kugel'],
        'Oben und unten zwei gleich große Kreise als Grundflächen und dazwischen eine gekrümmte Fläche – das ist ein Zylinder.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, 'Welcher Körper ist unten abgebildet?',
        'Pyramide', ['Prisma', 'Kegel', 'Zylinder'],
        'Eine Spitze und nur ebene Flächen (die Seitenflächen sind Dreiecke) – das ist eine Pyramide.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, 'Welcher Körper ist unten abgebildet?',
        'Kegel', ['Pyramide', 'Zylinder', 'Kugel'],
        'Eine Spitze, eine kreisförmige Grundfläche und eine gekrümmte Seitenfläche – das ist ein Kegel.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, 'Welcher Körper ist unten abgebildet?',
        'Kugel', ['Zylinder', 'Kegel', 'Prisma'],
        'Die gesamte Oberfläche ist rund und gekrümmt, ohne ebene Flächen und ohne Spitze – das ist eine Kugel.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['Basketball', 'Tischtennisball', 'Fußball', 'Glasmurmel']);
      return H.mkQ(1, '"' + obj + ' “ ähnelt in seiner Form welchem Körper am meisten?',
        'Kugel', ['Zylinder', 'Kegel', 'Prisma'],
        obj + ' ist kugelrund und gehört zur Kugel.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['Getränkedose', 'Toilettenpapierrolle', 'runde Chipsdose', 'runde Batterie']);
      return H.mkQ(1, '"' + obj + ' “ ähnelt in seiner Form welchem Körper am meisten?',
        'Zylinder', ['Prisma', 'Kegel', 'Kugel'],
        obj + ' hat oben und unten eine runde ebene Fläche und dazwischen eine gekrümmte Fläche und gehört zum Zylinder.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['Taschentuchbox', 'Schuhkarton', 'Zauberwürfel', 'quaderförmiger Ziegelstein']);
      return H.mkQ(1, '"' + obj + ' “ ähnelt in seiner Form welchem Körper am meisten?',
        'Prisma', ['Zylinder', 'Pyramide', 'Kegel'],
        obj + ' hat nur ebene Flächen mit gleicher Grund- und Deckfläche und gehört zum Prisma.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['Eiswaffel', 'spitzer Partyhut', 'Leitkegel am Straßenrand', 'spitze Weihnachtsmütze']);
      return H.mkQ(1, '"' + obj + ' “ ähnelt in seiner Form welchem Körper am meisten?',
        'Kegel', ['Pyramide', 'Zylinder', 'Kugel'],
        obj + ' hat einen runden Boden und läuft oben spitz zu und gehört zum Kegel.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, 'Wenn man ihn auf einem flachen Tisch leicht anstößt, welcher Körper rollt am leichtesten in [jede Richtung]?',
        'Kugel', ['Prisma', 'Pyramide', 'Würfel'],
        'Die Kugel hat überall eine gekrümmte Oberfläche und keine ebenen Flächen, deshalb rollt sie am leichtesten in alle Richtungen.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? 'Prisma' : 'Pyramide';
      return H.mkQ(1, 'Welcher der folgenden Körper hat [nur ebene Flächen] und überhaupt keine gekrümmte Fläche?',
        ans, ['Zylinder', 'Kegel', 'Kugel'],
        ans + ' Alle Flächen sind flach und eben; Zylinder, Kegel und Kugel haben alle gekrümmte Flächen.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, 'Wie viele [ebene Flächen] hat ein Zylinder?',
        '2 Münzen', ['1 Münze', '0', '3'],
        'Ein Zylinder hat nur oben und unten insgesamt 2 runde ebene Flächen und dazwischen 1 gekrümmte Fläche.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, 'Welche Aussage über den abgebildeten „Zylinder“ ist [richtig]?',
        'Stellt man ihn auf die ebene Fläche, lässt er sich stabil stapeln; legt man ihn auf die gekrümmte Fläche, kann er rollen',
        ['Er kann überhaupt nicht rollen, sondern nur gestapelt werden', 'Er kann nur rollen und auf keinen Fall stabil stehen', 'Er hat eine Spitze'],
        'Ein Zylinder hat 2 ebene Flächen und 1 gekrümmte Fläche: Aufrecht stehend lässt er sich hoch stapeln, liegend kann er rollen!',
        { mode: 'mc', trap: 'Annahme, ein Zylinder könne nur rollen oder nur gestapelt werden', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, 'Sowohl eine Pyramide als auch ein Kegel haben eine Spitze, aber welcher Körper hat [überhaupt keine gekrümmte Fläche]?',
        'Pyramide', ['Kegel', 'Beide haben keine gekrümmte Fläche', 'Beide haben gekrümmte Flächen'],
        'Bei der Pyramide sind alle Seitenflächen und die Grundfläche eben; beim Kegel ist die Seitenfläche gekrümmt!',
        { mode: 'mc', trap: 'Verwechslung, ob Pyramide oder Kegel gekrümmte Flächen hat', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['Kegel', 'cone', 'Wenn man eine Eiswaffel (Kegel) mit der Spitze nach unten hält'],
        ['Zylinder', 'cylinder', 'Wenn man eine Getränkedose (Zylinder) waagerecht auf den Tisch legt'],
        ['Prisma', 'prism', 'Wenn man eine Taschentuchbox (Prisma) hochkant aufstellt']
      ]);
      var others = ['Prisma', 'Zylinder', 'Kegel', 'Kugel'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + ', zu welchem Körper gehört sie dann jetzt?',
        pair[0], others,
        'Eine andere Lage verändert die Form des Körpers nicht, er bleibt ein ' + pair[0] + '!',
        { mode: 'mc', trap: 'Irrtum, durch eine andere Lage ändere sich die Art des Körpers', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, 'Wie viele [ebene Flächen] hat eine Kugel?',
        '0', ['1 Münze', '2 Münzen', '4 Zahlen'],
        'Die gesamte Oberfläche einer Kugel ist gekrümmt und hat keine einzige ebene Fläche – die Anzahl der ebenen Flächen ist also 0!',
        { mode: 'mc', trap: 'Die 1 gekrümmte Fläche der Kugel fälschlicherweise als 1 ebene Fläche gezählt' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, 'Ein Kind möchte mit Bauklötzen einen hohen Turm bauen. Welcher Körper ist [am wenigsten geeignet] als unterster Baustein, um weitere Klötze daraufzusetzen?',
        'Kugel', ['Würfel (Prisma)', 'Quader (Prisma)', 'Aufrecht stehender Zylinder'],
        'Eine Kugel hat keine ebenen Flächen. Ganz unten gelegt rollt sie weg und kann die Bauklötze darüber nicht stabil tragen!',
        { mode: 'mc', trap: 'Nicht bedacht, dass die Auflagefläche eben sein muss' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, 'Was haben „Zylinder“ und „Kegel“ gemeinsam?',
        'Beide haben eine kreisförmige Grundfläche und eine gekrümmte Fläche',
        ['Beide haben eine Spitze', 'Beide haben 2 ebene Flächen', 'Beide bestehen nur aus ebenen Flächen'],
        'Sowohl Zylinder als auch Kegel haben eine gekrümmte Fläche und eine runde ebene Grundfläche (der Zylinder hat 2 runde Flächen ohne Spitze, der Kegel hat 1 runde Grundfläche und 1 Spitze).',
        { mode: 'mc', trap: 'Gemeinsame Merkmale von Zylindern und Kegeln verwechselt' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' hat ' + nPrism + ' Prismen, ' + nPyr + ' Pyramiden, ' + nCyl + ' Zylinder, ' + nCone + ' Kegel und ' + nSph + ' Kugeln zum Bau einer Burg verwendet. Wie viele Körper [mit gekrümmter Fläche] sind es insgesamt?',
        curved + ' Stück', [tot + ' Stück', (nCyl + nSph) + ' Stück', (nPrism + nPyr) + ' Stück'],
        'Körper mit gekrümmter Fläche sind Zylinder, Kegel und Kugel: ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' Körper (Prismen und Pyramiden haben nur ebene Flächen und zählen nicht mit!).',
        { mode: 'fill', trap: 'Fortgeschrittene Klassifizierung: Kegel vergessen oder Prisma/Pyramide fälschlicherweise mitgezählt' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: 'Er hat 1 Spitze, eine flache kreisförmige Grundfläche und eine gebogene Seitenfläche', ans: 'Kegel', wr: ['Pyramide', 'Zylinder', 'Kugel'] },
        { clue: 'Er hat keine Spitze, 2 gleich große runde ebene Flächen und rollt, wenn man ihn hinlegt', ans: 'Zylinder', wr: ['Kegel', 'Prisma', 'Kugel'] },
        { clue: 'Er hat 1 Spitze, fühlt sich überall flach an und hat überhaupt keine gekrümmte Fläche', ans: 'Pyramide', wr: ['Kegel', 'Prisma', 'Zylinder'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'In einer Geheimnisbox liegt ein Körper. Leon fasst hinein und sagt: „ ' + r.clue + '.“ Welcher Körper ist das?',
        r.ans, r.wr,
        'Anhand des Hinweises „ ' + r.clue + ' “ lässt sich schließen, dass es sich um folgenden Körper handelt: ' + r.ans + '!',
        { mode: 'mc', trap: 'Fortgeschrittenes kombiniertes Schlussfolgern nach Merkmalen' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, 'Welche ebene Figur ist unten abgebildet?',
        'Dreieck', ['Viereck', 'Fünfeck', 'Kreis'],
        'Die Figur wird von 3 geraden Linien begrenzt und hat 3 Ecken – sie ist ein Dreieck.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, 'Welche ebene Figur ist unten abgebildet?',
        'Viereck', ['Dreieck', 'Fünfeck', 'Sechseck'],
        'Die Figur wird von 4 geraden Linien begrenzt – sie ist ein Viereck.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'Zähle die geraden Seiten: Welche ebene Figur ist unten abgebildet?',
        'Fünfeck', ['Viereck', 'Sechseck', 'Dreieck'],
        'Es sind 5 gerade Seiten, also ist es ein Fünfeck.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'Zähle die geraden Seiten: Welche ebene Figur ist unten abgebildet?',
        'Sechseck', ['Fünfeck', 'Viereck', 'Dreieck'],
        'Es sind 6 gerade Seiten, also ist es ein Sechseck.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, 'Welche ebene Figur ist unten abgebildet?',
        'Kreis', ['Kugel', 'Dreieck', 'Viereck'],
        'Das ist ein flacher Kreis (Achtung: Eine Kugel ist ein Körper, die flache Figur heißt Kreis).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['Dreieck', 3], ['Viereck', 4], ['Fünfeck', 5], ['Sechseck', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' Seiten'; });
      return H.mkQ(1, 'Wie viele gerade Seiten hat ein ' + p[0] + '?',
        p[1] + ' Seiten', wr,
        p[0] + ' wird von ' + p[1] + ' geraden Seiten begrenzt.', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['Dreieck', 3], ['Viereck', 4], ['Fünfeck', 5], ['Sechseck', 6]]);
      var wr = ['Dreieck', 'Viereck', 'Fünfeck', 'Sechseck'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, 'Eine geschlossene ebene Figur wird genau von ' + p[1] + ' geraden Linien begrenzt. Welche Figur ist das?',
        p[0], wr,
        'wird von ' + p[1] + ' gerade Linien bilden eine geschlossene Figur: ein ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, 'Wie viele [gerade Seiten] hat ein Kreis?',
        '0 Seiten', ['1', '2', '4'],
        'Ein Kreis wird nur von 1 geschlossenen gekrümmten Linie begrenzt und hat keine geraden Seiten (0).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['die Oberfläche einer Chipkarte', 'Viereck', ['Dreieck', 'Kreis', 'Fünfeck']],
        ['die Oberfläche einer 1-Euro-Münze', 'Kreis', ['Viereck', 'Dreieck', 'Sechseck']],
        ['die Oberfläche eines Geodreiecks', 'Dreieck', ['Viereck', 'Kreis', 'Fünfeck']],
        ['eine einzelne Zelle einer Bienenwabe', 'Sechseck', ['Viereck', 'Dreieck', 'Kreis']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + ' “ – welche Form hat das?',
        it[1], it[2],
        it[0] + ' hat die Form: ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: 'Dreieck', 4: 'Viereck', 5: 'Fünfeck', 6: 'Sechseck' };
      var wr = ['Dreieck', 'Viereck', 'Fünfeck', 'Sechseck'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, 'Aus ' + n + ' geraden Strohhalmen wird Ende an Ende eine geschlossene Figur gelegt. Welche Form entsteht?',
        map[n], wr,
        n + ' gerade Strohhalme entsprechen ' + n + ' geraden Seiten; daraus lässt sich folgende Form legen: ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['Dreieck', 3], ['Fünfeck', 5], ['Sechseck', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' Eier'; });
      return H.mkQ(1, 'Du spannst auf dem Geobrett mit einem Gummiband die Form ' + p[0] + '. Wie viele Ecken hat sie insgesamt?',
        p[1] + ' Eier', wr,
        p[0] + ' Es gibt ' + p[1] + ' Seiten und ' + p[1] + ' Ecken.', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['Fünfeck', 'Sechseck', 'Dreieck', 'Kreis']);
      return H.mkQ(1, 'Welches der folgenden ist eine „ebene Figur“ (kein Körper)?',
        ans, ['Kugel', 'Zylinder', 'Pyramide'],
        ans + ' ist eine ebene Figur; Kugel, Zylinder und Pyramide sind alles Körper.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['Zylinder', 'cylinder', 'Kreis', ['Dreieck', 'Viereck', 'Fünfeck']],
        ['Kegel', 'cone', 'Kreis', ['Dreieck', 'Viereck', 'Sechseck']],
        ['Quader (vierseitiges Prisma)', 'prism', 'Viereck', ['Kreis', 'Dreieck', 'Fünfeck']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, 'Wenn man die flache Grundfläche von „ ' + c[0] + ' “ auf ein Stempelkissen drückt und auf weißes Papier stempelt, welche ebene Figur wird abgedruckt?',
        c[2], c[3],
        c[0] + ' hat als Grundfläche: ' + c[2] + ', daher ist die abgedruckte Figur: ' + c[2] + '!',
        { mode: 'mc', trap: 'Verwechslung von Körpernamen und der ebenen Form der Grundfläche', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, 'Wenn man ein Quadrat schräg dreht (sodass eine Spitze nach oben zeigt), ist es dann immer noch ein Viereck?',
        'Ja, es ist immer noch ein Quadrat (und auch ein Viereck)',
        ['Nein, es ist zu einem Dreieck geworden', 'Nein, es ist zu einem Fünfeck geworden', 'Nein, es ist zu einem Kreis geworden'],
        'Durch das Drehen einer Figur ändern sich weder die Anzahl der Seiten noch die Form – es bleibt ein Quadrat / Viereck!',
        { mode: 'mc', trap: 'Irrtum: gedacht, dass ein schräg gestelltes Quadrat kein Quadrat / Viereck mehr ist' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'Mia hat 4 gerade Linien gezeichnet, aber zwei davon berühren sich nicht (es bleibt eine Lücke). Ist diese Figur ein Viereck?',
        'Nein, weil sie nicht geschlossen ist',
        ['Ja, weil es 4 gerade Linien sind', 'Ja, weil sie gerade Seiten hat', 'Ja, es ist ein Fünfeck'],
        'Ein Vieleck muss aus geraden Linien bestehen, die „lückenlos aneinander anschließen und vollständig geschlossen“ sind – mit einer Lücke ist es kein Viereck!',
        { mode: 'mc', trap: 'Übersehen, dass ein Vieleck geschlossen sein muss' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'Ein Pizzastück wird von „2 geraden Linien und 1 gekrümmten Linie“ begrenzt (Kreisausschnitt). Ist das ein Dreieck?',
        'Nein, weil ein Dreieck nur aus geraden Linien bestehen muss',
        ['Ja, weil es genau 3 Seiten hat', 'Ja, es ist ein Viereck', 'Ja, weil es eine Spitze hat'],
        'Die 3 Seiten eines Dreiecks „müssen alle gerade Linien sein“ – sobald eine gekrümmte Linie dabei ist, ist es kein Dreieck!',
        { mode: 'mc', trap: 'Übersehen, dass alle Seiten eines Vielecks gerade Linien sein müssen' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, 'Wenn man 2 gleich große Quadrate direkt nebeneinanderlegt, welche Figur bildet dann der äußere Umriss?',
        'Rechteck (Viereck)', ['Achteck', 'Sechseck', 'Dreieck'],
        'Wenn man zwei Quadrate aneinanderlegt, hat der äußere Rand immer noch nur 4 gerade Seiten – es ist ein Rechteck (Viereck), auf keinen Fall ein Achteck!',
        { mode: 'mc', trap: 'Fälschlicherweise die Seitenzahlen addiert und Achteck geantwortet' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, 'Welche der folgenden Aussagen ist nach der Einteilung in der Grundschulmathematik „richtig“?',
        'Sowohl Quadrate als auch Rechtecke gehören zu den Vierecken',
        ['Nur Rechtecke gehören zu den Vierecken, Quadrate nicht', 'Nur Quadrate gehören zu den Vierecken, Rechtecke nicht', 'Quadrate, Rechtecke und Kreise gehören alle zu den Vierecken'],
        'Jede geschlossene ebene Figur aus 4 geraden Linien ist ein Viereck – daher gehören sowohl Quadrate als auch Rechtecke zu den Vierecken!',
        { mode: 'mc', trap: 'Übersehen, dass sowohl Quadrate als auch Rechtecke Vierecke sind' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, 'Ein rechteckiges Bastelpapier hat ursprünglich 4 Ecken. Wenn man entlang einer geraden Linie „eine kleine Ecke abschneidet“, welche Figur entsteht aus dem restlichen großen Stück Papier?',
        'Fünfeck', ['Dreieck', 'Viereck', 'Sechseck'],
        'Durch das Abschneiden einer kleinen Ecke entsteht 1 neue schräge Seite – aus 4 Seiten werden 5 Seiten, also ist es ein Fünfeck!',
        { mode: 'mc', trap: 'Räumliches Vorstellungsvermögen: irrtümlich gedacht, nach dem Abschneiden von 1 Ecke bleiben 3 Ecken (Dreieck) übrig' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, 'Zwei gleiche kleine Quadrate werden direkt nebeneinander gezeichnet (links und rechts je 1 Feld). Wie viele Vierecke kann man in der Figur „insgesamt“ zählen?',
          '3', ['2 Münzen', '4 Zahlen', '1 Münze'],
          '1 kleines Quadrat links + 1 kleines Quadrat rechts + 1 großes Rechteck zusammen = insgesamt 3 Vierecke!',
          { mode: 'fill', trap: 'Kombinatorisches Zählen: das äußere große zusammengesetzte Viereck nicht mitgezählt' });
      }
      return H.mkQ(3, 'In einem großen Dreieck wird von der oberen Ecke eine gerade Linie zur Grundseite gezeichnet, sodass es in 2 kleine Dreiecke (links und rechts) geteilt wird. Wie viele Dreiecke kann man in der Figur „insgesamt“ zählen?',
        '3', ['2 Münzen', '4 Zahlen', '1 Münze'],
        '1 kleines Dreieck links + 1 kleines Dreieck rechts + 1 großes Dreieck zusammen = insgesamt 3 Dreiecke!',
        { mode: 'fill', trap: 'Kombinatorisches Zählen: das äußere große Dreieck nicht mitgezählt' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, 'Was für eine Linie ist unten gezeichnet?',
        'gerade Linie', ['gekrümmte Linie', 'Kreis', 'Pyramide'],
        'Diese Linie ist ganz gerade und nicht gebogen, also eine gerade Linie.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, 'Was für eine Linie ist unten gezeichnet?',
        'gekrümmte Linie', ['gerade Linie', 'Quadrat', 'Dreieck'],
        'Diese Linie ist gebogen und geschwungen, also eine gekrümmte Linie.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, 'Schau dir den Umriss des Halbkreises unten an. Aus welchen Linien besteht er?',
        'sowohl gerade als auch gekrümmte Linien', ['nur gerade Linien', 'nur gekrümmte Linien', 'keine Linien'],
        'Die untere Seite des Halbkreises ist eine gerade Linie, der obere Bogen ist eine gekrümmte Linie – es hat also sowohl gerade als auch gekrümmte Linien.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'Welches dieser Schreibwaren solltest du benutzen, um im Heft eine ganz gerade Linie zu zeichnen?',
        'Lineal', ['runde Münze', 'Radiergummi', 'Spitzer'],
        'Mit der geraden Kante eines Lineals kann man eine ganz gerade Linie zeichnen.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['die gerade Kante eines Buches', 'die gerade Kante einer Tafel', 'ein straff gespannter Schnürsenkel', 'der Rand eines Türrahmens']);
      return H.mkQ(1, 'Welches Alltagsbeispiel sieht am ehesten aus wie eine „gerade Linie“?',
        straightObj, ['ein Regenbogen am Himmel', 'ein runder Hula-Hoop-Reifen', 'der gebogene Umriss einer Banane'],
        straightObj + ' ist ganz gerade und nicht gebogen – ein Beispiel für eine gerade Linie.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['ein Regenbogen am Himmel', 'ein runder Hula-Hoop-Reifen', 'ein wellenförmiges Band', 'der Rand einer Banane']);
      return H.mkQ(1, 'Welches Alltagsbeispiel sieht am ehesten aus wie eine „gekrümmte Linie“?',
        curveObj, ['der Rand eines Lineals', 'die Kante eines Mathebuchs', 'ein straff gespanntes Gummiband'],
        curveObj + ' ist gebogen und gehört zu den gekrümmten Linien.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, 'Aus welchen Linien besteht der Umriss eines „Kreises“?',
        'nur gekrümmte Linien', ['nur gerade Linien', 'sowohl gerade als auch gekrümmte Linien', 'nur aus 4 geraden Linien'],
        'Ein Kreis wird von 1 glatten gekrümmten Linie begrenzt und hat keine geraden Linien.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['Dreieck', 'Quadrat', 'Rechteck', 'Fünfeck']);
      return H.mkQ(1, '"' + shape + ' “ – aus welchen Linien besteht der Umriss?',
        'nur gerade Linien', ['nur gekrümmte Linien', 'sowohl gerade als auch gekrümmte Linien', 'keine geraden Linien'],
        shape + ' – alle Seiten sind gerade Linien.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, 'Der gedruckte Großbuchstabe „ ' + ch + ' “ – aus welchen Linien besteht er?',
        'nur gerade Linien', ['nur gekrümmte Linien', 'sowohl gerade als auch gekrümmte Linien', 'nur Kreise'],
        'Der Buchstabe ' + ch + ' besteht nur aus ganz geraden Linien.', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, 'Der gedruckte Großbuchstabe „ ' + ch + ' “ – aus welchen Linien besteht er?',
        'nur gekrümmte Linien', ['nur gerade Linien', 'sowohl gerade als auch gekrümmte Linien', 'nur 2 gerade Linien'],
        'Der Buchstabe ' + ch + ' ist rundherum gebogen und besteht nur aus gekrümmten Linien.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, 'Die gedruckte Ziffer „ ' + num + ' “ – aus welchen Linien besteht er?',
        isCur ? 'nur gekrümmte Linien' : 'nur gerade Linien',
        [isCur ? 'nur gerade Linien' : 'nur gekrümmte Linien', 'sowohl gerade als auch gekrümmte Linien', 'gar keine Linien'],
        'Die Ziffer ' + num + (isCur ? ' besteht nur aus gekrümmten Linien.' : ' besteht nur aus ganz geraden Linien.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' Auf dem Weg von zu Hause zur Schule gibt es zwei Wege: Weg A ist eine „gerade Linie“, Weg B ist eine gebogene „gekrümmte Linie“. Welcher Weg ist kürzer?',
        'Weg A (die gerade Linie ist kürzer)', ['Weg B (die gekrümmte Linie ist kürzer)', 'Beide Wege sind gleich lang', 'Nicht vergleichbar'],
        'Zwischen zwei Punkten ist die gerade Linie immer der kürzeste Weg!', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, 'Die Linie unten liegt schräg (weder waagerecht noch senkrecht). Zu welcher Art Linie gehört sie?',
        'gerade Linie', ['gekrümmte Linie', 'halb gerade, halb gekrümmt', 'Kreisbogen'],
        'Solange eine Linie selbst ganz gerade und nicht gebogen ist – egal ob waagerecht, senkrecht oder schräg –, ist sie eine „gerade Linie“!',
        { mode: 'mc', trap: 'Irrtum: gedacht, eine schräge Linie sei keine gerade Linie', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, 'Der gedruckte Großbuchstabe „ ' + ch + ' “ – aus welchen Linien besteht er?',
        'sowohl gerade als auch gekrümmte Linien', ['nur gekrümmte Linien', 'nur gerade Linien', 'nur 1 gerade Linie'],
        'Der Buchstabe ' + ch + ' hat links eine ganz gerade Linie und rechts eine gekrümmte Linie – also beides!',
        { mode: 'mc', trap: 'Den geraden Teil übersehen und fälschlicherweise „nur gekrümmte Linien“ geantwortet' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'Hannah zeichnet mit einem Lineal eine Zickzack-Linie in Form eines „Z“ (wie ein Blitz). Enthält diese Figur gekrümmte Linien?',
        'Nein, alles sind gerade Linien', ['Ja, weil sie Ecken und Knicke hat', 'Alles sind gekrümmte Linien', 'Sie hat 2 gekrümmte Linien und 1 gerade Linie'],
        'Eine Zickzack-Linie mit spitzen Ecken besteht aus mehreren geraden Linien, die aneinanderstoßen – sie hat „überhaupt keine gekrümmten Linien“!',
        { mode: 'mc', trap: 'Eine geknickte Linie mit Ecken fälschlicherweise für eine gekrümmte Linie gehalten' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, 'Ein Wollfaden liegt wellenförmig auf dem Tisch (gekrümmte Linie). Wenn man beide Enden fest straff zieht, zu was für einer Linie wird er dann?',
        'gerade Linie', ['Immer noch eine gekrümmte Linie', 'Kreis', 'sowohl gerade als auch gekrümmte Linien'],
        'Wenn man einen weichen Faden ganz straff zieht, wird aus der gekrümmten Linie eine gerade Linie!',
        { mode: 'mc', trap: 'Nicht beachtet, dass sich die Linienart beim Straffziehen ändert' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, 'Schau dir den Halbkreis unten an. Wie viele gerade Linien und wie viele gekrümmte Linien hat sein Umriss insgesamt?',
        '1 gerade Linie und 1 gekrümmte Linie', ['0 gerade Linien und 1 gekrümmte Linie', '2 gerade Linien und 1 gekrümmte Linie', '1 gerade Linie und 2 gekrümmte Linien'],
        'Die Unterseite des Halbkreises ist 1 gerade Linie, der obere Bogen ist 1 gekrümmte Linie!',
        { mode: 'mc', trap: 'Die 1 gerade Linie unten am Halbkreis wurde vergessen zu zählen', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, 'Die Laufbahn auf dem Schulsportplatz hat zwei lange gerade Bahnen und an beiden Enden gebogene Kurven. Aus welchen Linien besteht der äußere Rand der Laufbahn?',
        '2 gerade Linien und 2 gekrümmte Linien', ['Nur 1 gekrümmte Linie', '4 gerade Linien', '1 gerade Linie und 1 gekrümmte Linie'],
        'Links und rechts sind 2 gerade Linien, vorne und hinten sind 2 gekrümmte Linien – zusammen gibt es also sowohl gerade als auch gekrümmte Linien!',
        { mode: 'mc', trap: 'Die Laufbahn fälschlicherweise für einen Kreis gehalten, der nur aus einer gekrümmten Linie besteht' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['Zehner', '工', '王', '土']);
      return H.mkQ(3, 'Welches der folgenden chinesischen Schriftzeichen besteht in der Druckschrift 【nur aus geraden Linien】, ganz ohne gebogene Striche?',
        '"' + straightChar + '"', ['„九“', '„心“', '„乙“'],
        '"' + straightChar + ' “ besteht nur aus geraden waagerechten und senkrechten Strichen; „九“, „心“ und „乙“ haben dagegen gebogene Striche!',
        { mode: 'mc', trap: 'Anspruchsvolle geometrische Schriftzeichen-Betrachtung' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, 'Der 【äußere Rahmen】 eines Fensters setzt sich nahtlos aus „1 Rechteck unten“ und „1 Halbkreis oben“ zu einer Bogenform zusammen (an der Nahtstelle dazwischen ist keine Linie gezeichnet). Wie viele gerade Linien und wie viele gekrümmte Linien hat dieser 【äußere Rahmen】 insgesamt?',
        '3 gerade Linien und 1 gekrümmte Linie', ['4 gerade Linien und 1 gekrümmte Linie', '2 gerade Linien und 2 gekrümmte Linien', '3 gerade Linien und 2 gekrümmte Linien'],
        'Der äußere Rahmen des Bogens hat links, rechts und unten insgesamt nur 3 gerade Linien (die obere Seite des Rechtecks liegt innen und gehört nicht zum Außenrahmen), dazu kommt oben 1 gekrümmte Halbkreislinie!',
        { mode: 'mc', trap: 'Anspruchsvoller zusammengesetzter Außenrahmen: innere verdeckte Kante fälschlich als 4. gerade Linie mitgezählt' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['Apfel', 'Banane', 'Orange', 'Birne', 'Traube'],
    ['Kätzchen', 'Hündchen', 'Häschen', 'Bärchen', 'Entchen'],
    ['Bleistift', 'Radiergummi', 'Lineal', 'Schere', 'Schulranzen'],
    ['Bus', 'Taxi', 'Straßenbahn', 'Kleinbus', 'Fahrrad']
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
      return H.mkQ(1, 'Schau dir das Bild unten an: Welches steht 【ganz links】?',
        items[0], [items[4], items[1], items[2]],
        'Das Feld ganz nah am Pfeil „← Links“ ist „ ' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Schau dir das Bild unten an: Welches steht 【ganz rechts】?',
        items[4], [items[0], items[3], items[2]],
        'Das Feld ganz nah am Pfeil „Rechts →“ ist „ ' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, 'Schau dir das Bild unten an: Welches steht direkt neben „ ' + items[k] + ' “ auf der 【linken Seite】?',
        items[k - 1], wr,
        'Welche der vier Zahlen „ ' + items[k] + ' “ ein Feld nach links ist „ ' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, 'Schau dir das Bild unten an: Welches steht direkt neben „ ' + items[k] + ' “ auf der 【rechten Seite】?',
        items[k + 1], wr,
        'Welche der vier Zahlen „ ' + items[k] + ' “ ein Feld nach rechts ist „ ' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, 'Schau dir das Bild unten an: Welches steht bei „ ' + items[k - 1] + ' “ und „ ' + items[k + 1] + ' “ 【dazwischen】?',
        items[k], wr,
        'Zwischen „ ' + items[k - 1] + ' “ und „ ' + items[k + 1] + ' “ in der Mitte steht „ ' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Schau dir das Bild unten an: Welches der 5 Dinge steht 【genau in der Mitte】?',
        items[2], [items[1], items[3], items[0]],
        'Genau in der Mitte von 5 Dingen ist das 3., also „ ' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, 'Schau dir das Bild unten an: Von 【links】 gezählt, welches ist das ' + n + ' .?',
        items[n - 1], wr,
        'Zähle von links nach rechts bis zum ' + n + ' . Feld: Das ist „ ' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, 'Schau dir das Bild unten an: Von 【rechts】 gezählt, welches ist das ' + n + ' .?',
        items[idx], wr,
        'Zähle von rechts nach links bis zum ' + n + ' . Feld: Das ist „ ' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['Geschichtenbuch', 'Mathebuch', 'Bilderbuch'], ['Kuscheltier', 'Bauklötze', 'Fußball']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Das Spielzeugregal hat drei Fächer: „ ' + books[0] + ' “ steht über „ ' + books[1] + ' “ und unter „ ' + books[2] + ' “ steht über „ ' + books[1] + ' “. Was steht 【 ' + (askTop ? 'ganz oben' : 'ganz unten') + ' 】?',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], 'Gleich hoch'],
        'Die Reihenfolge von oben nach unten ist: ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Beim Anstehen für Fahrkarten steht ' + ps[0] + ' vor ' + ps[1] + ' und hinter ' + ps[2] + ' vor ' + ps[1] + '. Wer steht 【 ' + (askFront ? 'ganz vorne' : 'ganz hinten') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], 'Kann nicht bestimmt werden'],
        'Die Reihenfolge von vorne nach hinten ist: ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' Stück'; });
      return H.mkQ(1, 'Schau dir das Bild unten an: Wie viele Dinge stehen von „ ' + items[k] + ' “ aus gesehen 【links】 insgesamt?',
        k + ' Stück', wr,
        'Zähle alle Felder von „ ' + items[k] + ' “ auf der linken Seite (ohne es selbst), es sind insgesamt ' + k + ' Stück.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' Stück'; });
      return H.mkQ(1, 'Schau dir das Bild unten an: Wie viele Dinge stehen von „ ' + items[k] + ' “ aus gesehen 【rechts】 insgesamt?',
        ans + ' Stück', wr,
        'Zähle alle Felder von „ ' + items[k] + ' “ auf der rechten Seite (ohne es selbst), es sind insgesamt ' + ans + ' Stück.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, 'Achte genau auf die Richtung: Schau dir das Bild unten an, von 【rechts】 gezählt, welches ist das ' + n + ' .?',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        'Man muss vom rechten Ende bei „ ' + items[4] + ' “ als 1. nach links zählen; das ' + n + ' . ist „ ' + items[rightIdx] + ' “ (nicht fälschlicherweise von links als „ ' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: '„Von rechts gezählt“ übersehen und gewohnheitsmäßig von links gezählt', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Genau lesen! Schau dir das Bild unten an: „ ' + items[k] + ' “ steht direkt 【links】 von welchem Ding?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + ' “ steht bei „ ' + items[ansIdx] + ' “ auf der linken Seite (Vorsicht: Es ist nicht gefragt, was links von „ ' + items[k] + ' “ steht!).',
        { mode: 'mc', trap: 'Umkehrsatz „Links von wem steht A?“ fälschlich als „Wer steht links von A?“ verstanden', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Genau lesen! Schau dir das Bild unten an: „ ' + items[k] + ' “ steht direkt 【rechts】 von welchem Ding?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + ' “ steht bei „ ' + items[ansIdx] + ' “ auf der rechten Seite (Vorsicht: Es ist nicht gefragt, was rechts von „ ' + items[k] + ' “ steht!).',
        { mode: 'mc', trap: 'Umkehrsatz „Rechts von wem steht A?“ fälschlich als „Wer steht rechts von A?“ verstanden', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'Beim Anstehen für den Schulbus: Vor ' + name + ' stehen ' + a + ' Personen, dahinter ' + b + ' Personen. Wie viele Personen sind 【insgesamt】 in dieser Schlange?',
        tot + ' Personen', [(a + b) + ' Personen', (tot + 1) + ' Personen', (a + b - 1) + ' Personen'],
        'Vorne ' + a + ' Personen + ' + name + ' selbst 1 Person + hinten ' + b + ' Personen = ' + tot + ' Personen (sich selbst nicht vergessen!).',
        { mode: 'fill', trap: 'Beim Zählen der gesamten Schlange die Person selbst vergessen' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'Schülerinnen und Schüler stehen für eine Preisverleihung an. Von vorne gezählt ist ' + name + ' auf Platz ' + n + ' Stück. ' + name + ': Wie viele Mitschülerinnen und Mitschüler stehen 【vor】 dieser Person?',
        ans + ' Kinder', [n + ' Kinder', (n + 1) + ' Kinder', (ans - 1) + ' Kinder'],
        'auf Platz ' + n + ' . Platz bedeutet, dass es einschließlich der Person selbst ' + n + ' Personen sind, also stehen davor ' + n + ' − 1 = ' + ans + ' Mitschülerinnen und Mitschüler!',
        { mode: 'fill', trap: '„Der wievielte Platz“ mit „Wie viele Personen stehen davor“ verwechselt' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Ursprünglich im ' + startF + ' . Stock, mit dem Aufzug um ' + up + ' Stockwerke nach oben gefahren. In welchem Stock kommt man jetzt an?',
        endF + ' . Stock', [(endF - 1) + ' . Stock', (endF + 1) + ' . Stock', Math.abs(startF - up) + ' . Stock'],
        'wird von ' + startF + ' . Stock um ' + up + ' Stockwerke nach oben: ' + startF + ' + ' + up + ' = ' + endF + ' . Stock.',
        { mode: 'fill', trap: 'Stockwerke falsch addiert/subtrahiert oder Stockwerke vergessen mitzuzählen' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, 'Eine Reihe Kinder macht ein Gruppenfoto. Von links gezählt ist ' + name + ' auf Platz ' + a + ' , von rechts gezählt ' + name + ' auf Platz ' + b + ' . Wie viele Kinder sind 【insgesamt】 in dieser Reihe?',
        tot + ' Kinder', [(a + b) + ' Kinder', (a + b + 1) + ' Kinder', (tot - 1) + ' Kinder'],
        name + ' wurde von links und von rechts zweimal gezählt, daher muss das doppelte 1 Mal abgezogen werden: ' + a + ' + ' + b + ' − 1 = ' + tot + ' Kinder!',
        { mode: 'fill', trap: 'Anspruchsvolle Reihenfolge-Aufgabe: Person zweimal gezählt, ohne 1 abzuziehen' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? 'rechte Hand' : 'linke Hand';
      var opp = hand === 'rechte Hand' ? 'linke Seite' : 'rechte Seite';
      var same = hand === 'rechte Hand' ? 'rechte Seite' : 'linke Seite';
      return H.mkQ(3, 'Frau Chen steht der Klasse 【zugewandt】 und macht Morgengymnastik. Sie hebt ihre 【 ' + hand + ' 】. Auf welcher Seite der sitzenden Kinder befindet sich die gehobene Hand?',
        opp, [same, 'vorne', 'hinten'],
        'Wenn zwei Personen 【einander gegenüber】 stehen, sind links und rechts genau vertauscht: Die ' + hand + ' der Lehrkraft ist für die Kinder die ' + opp + '!',
        { mode: 'mc', trap: 'Anspruchsvolle räumliche Perspektive: Vergessen, dass links und rechts beim Gegenüberstehen vertauscht sind' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
