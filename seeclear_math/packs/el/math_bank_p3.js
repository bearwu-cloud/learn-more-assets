(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['el']=r.LM_MATH_BANKS_BY_LANG['el']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['Γιώργος', 'Μαρία', 'Νίκος', 'Ελένη', 'Κώστας', 'Σοφία', 'Δημήτρης', 'Άννα', 'Γιάννης', 'Κατερίνα', 'Αλέξανδρος', 'Χριστίνα', 'Θανάσης', 'Ιωάννα', 'Πέτρος', 'Δήμητρα'];
  var ADULTS = ['κ. Παπαδόπουλος', 'κα Οικονόμου', 'κ. Νικολάου', 'Μαμά', 'Μπαμπάς', 'κα Γεωργίου', 'θεία Βάσω', 'θείος Χρήστος', 'θείος Λάμπρος', 'κ. Δημητρίου'];
  var SHOPS = ['βιβλιοχαρτοπωλείο', 'σούπερ μάρκετ', 'κατάστημα αθλητικών ειδών', 'βιβλιοπωλείο', 'κατάστημα παιχνιδιών', 'πολυκατάστημα', 'κατάστημα ηλεκτρονικών ειδών', 'φούρνος', 'οπωροπωλείο', 'κατάστημα ρούχων'];
  var PLACES = ['σχολείο', 'βιβλιοθήκη', 'γυμναστήριο', 'πάρκο', 'σταθμός μετρό', 'κοινοτικό κέντρο', 'κολυμβητήριο', 'εμπορικό κέντρο', 'ποδηλατικό πάρκο', 'λιμάνι'];
  var ITEMS_STATIONERY = ['στυλό', 'τετράδιο', 'μαρκαδόρος υπογράμμισης', 'χάρακας', 'κασετίνα', 'μαρκαδόρος ζωγραφικής', 'ντοσιέ', 'γόμα'];
  var ITEMS_SNACK = ['μπισκότα', 'σοκολάτα', 'χυμός', 'γάλα', 'τάρτα', 'ψωμί', 'μήλο', 'πορτοκάλι', 'παγωτό ξυλάκι', 'σάντουιτς'];
  var ITEMS_SPORT = ['αθλητικά παπούτσια', 'σχολική τσάντα', 'μπάλα ποδοσφαίρου', 'ρακέτα μπάντμιντον', 'αθλητική μπλούζα', 'παγούρι', 'κράνος ποδηλάτου', 'γυαλάκια κολύμβησης'];
  var CLUBS = ['χορωδία', 'ομάδα μπάσκετ', 'τμήμα προγραμματισμού', 'ομάδα μαθηματικής ολυμπιάδας', 'τμήμα ζωγραφικής', 'ομάδα στίβου', 'ομάδα κολύμβησης', 'όμιλος σκακιού'];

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
      return r ? (w + ' και ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' ευρώ') : (v.toFixed(1).replace(/\.0$/, '') + ' ευρώ');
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
    var DIRS8 = ['βόρεια', 'βορειοανατολικά', 'ανατολικά', 'νοτιοανατολικά', 'νότια', 'νοτιοδυτικά', 'δυτικά', 'βορειοδυτικά'];
    var SOLIDS8 = ['τριγωνική πυραμίδα', 'τετραγωνική πυραμίδα', 'πενταγωνική πυραμίδα', 'εξαγωνική πυραμίδα', 'τριγωνικό πρίσμα', 'τετραγωνικό πρίσμα', 'πενταγωνικό πρίσμα', 'εξαγωνικό πρίσμα'];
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
          cand = 'Πρώτα ' + DIRS8[(i1 + guard) % 8] + ', και μετά ' + DIRS8[(i2 + guard + 1) % 8];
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Πριν την τοποθέτηση</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">Μήκος ' + L + ' cm × Πλάτος ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'Αντικείμενο') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Μετά την τοποθέτηση (πλήρης βύθιση)</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Διάμετρος ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('Διάμετρος ' + rOrD + ' ' + u) : ('Ακτίνα ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Ευθεία ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Πλάτος (διάμετρος) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">Ακτίνα μεγάλου κύκλου ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Πλευρά τετραγώνου ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Απόσταση(' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Χρόνος(' + (tUnit || 'ώρες') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">μη κυρτή γωνία a</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Πωλήσεις') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">Διάμετρος ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">Ύψος ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">Πλευρική έδρα (ορθογώνιο)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['el'] = root.LM_MATH_BANKS_BY_LANG['el'] || {};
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
      var labels = ['ΔΧ', 'Χ', 'εκατό', 'Δ', 'Μ'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'γόμα') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Πάνω πλευρά A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Κάτω πλευρά C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Β</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Αριθμός ατόμων') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, 'Παρατήρησε τις χάντρες στον διπλανό άβακα και γράψε τον πενταψήφιο αριθμό που παριστάνει (με ψηφία):',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Μετρώντας από αριστερά προς τα δεξιά τις χάντρες στις δεκάδες χιλιάδες, χιλιάδες, εκατοντάδες, δεκάδες και μονάδες (0 αν η στήλη είναι κενή), παίρνουμε ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', 'τριάντα χιλιάδες τετρακόσια πέντε', 'τρεις χιλιάδες τετρακόσια πέντε', 'τριάντα χιλιάδες τετρακόσια πενήντα', 'τριάντα τέσσερις χιλιάδες πέντε'],
        ['50 082', 'πενήντα χιλιάδες ογδόντα δύο', 'πέντε χιλιάδες ογδόντα δύο', 'πενήντα χιλιάδες οκτακόσια δύο', 'πενήντα οκτώ χιλιάδες δύο'],
        ['74 006', 'εβδομήντα τέσσερις χιλιάδες έξι', 'επτά χιλιάδες τετρακόσια έξι', 'εβδομήντα χιλιάδες τετρακόσια έξι', 'εβδομήντα τέσσερις χιλιάδες εξήντα'],
        ['80 310', 'ογδόντα χιλιάδες τριακόσια δέκα', 'οκτώ χιλιάδες τριακόσια δέκα', 'ογδόντα χιλιάδες τριακόσια ένα', 'ογδόντα τρεις χιλιάδες δέκα']
      ]);
      return H.mkQ(1, 'Γράψε τον πενταψήφιο αριθμό « ' + pack[0] + ' » ολογράφως (με λέξεις):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Τα ενδιάμεσα και τελικά 0 δεν διαβάζονται χωριστά, οπότε διαβάζεται « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['σαράντα χιλιάδες εξήντα', '40 060', '40 600', '4 060', '40 006'],
        ['εξήντα πέντε χιλιάδες τρία', '65 003', '65 030', '60 503', '6 503'],
        ['ενενήντα χιλιάδες οκτακόσια ένα', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, 'Γράψε τον αριθμό « ' + pack[0] + ' » γράφεται με ψηφία:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Ευθυγραμμίζουμε τις πέντε θέσεις (ΔΧ, Χ, Ε, Δ, Μ), συμπληρώνουμε 0 στα κενά και παίρνουμε ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, 'Ανάμεσα στους τέσσερις αριθμούς « ' + num + ' », ποια είναι η αξία του ψηφίου « ' + d1 + ' » σε ποια θέση βρίσκεται;',
        'Δεκάδες χιλιάδες', ['Χιλιάδες', 'Εκατοντάδες', 'Εκατοντάδες χιλιάδες'],
        'Η 5η θέση από τα δεξιά είναι οι δεκάδες χιλιάδες, οπότε το ' + d1 + ' βρίσκεται στις δεκάδες χιλιάδες.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, 'Ανάμεσα στους τέσσερις αριθμούς « ' + num + ' », ποια είναι η αξία του ψηφίου « ' + a + ' »;',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' βρίσκεται στις δεκάδες χιλιάδες και αντιπροσωπεύει ' + a + ' δεκάδες χιλιάδες, δηλαδή ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, 'Υπολόγισε: ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        'Στις χιλιάδες και τις δεκάδες δεν υπάρχουν ψηφία, οπότε βάζουμε 0 και παίρνουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Το 10 000 ισούται με πόσα « ' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100 νομίσματα' : '10 αριθμοί', isHun ? ['10 αριθμοί', '1 000', '10 000'] : ['100 νομίσματα', '1 000', '1 νόμισμα'],
        isHun ? '100 × 100 = 10 000, άρα είναι 100 φορές το 100.' : '10 × 1 000 = 10 000, άρα είναι 10 φορές το 1 000.', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'Συνέχισε το μοτίβο προσθέτοντας 1 000 κάθε φορά: ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ', □. Ποιος αριθμός πρέπει να μπει στο τετράγωνο;',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        'Προσθέτουμε 1 στις χιλιάδες και παίρνουμε ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, 'Σύγκρινε το « ' + a + ' » και το « ' + b + ' ». Ποιος αριθμός είναι μεγαλύτερος;',
        String(b), [String(a), 'Οι δύο αριθμοί είναι ίσοι', 'Δεν μπορούν να συγκριθούν'],
        'Οι δεκάδες χιλιάδες είναι ίδιες, συγκρίνουμε τις χιλιάδες: το ' + b + ' έχει 1 στις χιλιάδες, μεγαλύτερο από το ' + a + ' που έχει 0 στις χιλιάδες, οπότε ' + b + ' είναι μεγαλύτερο.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, 'Πόσο μεγαλύτερος είναι ο «μικρότερος πενταψήφιος αριθμός» από τον «μεγαλύτερο τετραψήφιο αριθμό»;',
        '1', ['10', '100', '1 000'],
        'Ο μικρότερος πενταψήφιος είναι το 10 000, ο μεγαλύτερος τετραψήφιος είναι το 9 999, άρα η διαφορά τους είναι 10 000 - 9 999 = 1.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, 'Ποιος είναι ο μεγαλύτερος πενταψήφιος άρτιος αριθμός;',
        '99 998', ['99 999', '98 764', '10 000'],
        'Ο μεγαλύτερος πενταψήφιος αριθμός είναι το 99 999 (περιττός), αφαιρούμε 1 και παίρνουμε τον μεγαλύτερο πενταψήφιο άρτιο, το 99 998.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'Ένας αριθμός αποτελείται από ' + w + ' δεκάδες χιλιάδες και ' + h + ' εκατοντάδες. Ποιος είναι αυτός ο αριθμός;',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' δεκάδες χιλιάδες είναι ' + (w * 10000) + '，' + h + ' εκατοντάδες είναι ' + (h * 100) + ', συνολικά είναι ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, 'Ποιος από τους παρακάτω πενταψήφιους αριθμούς, όταν διαβάζεται, ΔΕΝ χρειάζεται να προφερθεί κανένα «μηδέν»;',
        '45 000', ['40 500', '45 005', '40 050'],
        'Μόνο τα μηδενικά (0) στο τέλος δεν διαβάζονται: το 45 000 διαβάζεται «σαράντα πέντε χιλιάδες», ενώ οι άλλοι τρεις αριθμοί έχουν 0 στη μέση και πρέπει να διαβαστεί το «μηδέν»!',
        { mode: 'mc', trap: 'Τα 0 στη μέση διαβάζονται, τα 0 στο τέλος δεν διαβάζονται' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, 'Χρησιμοποιώντας τις κάρτες ψηφίων «0, 2, 5, 7, 9» από μία φορά, σχημάτισε τον ΜΙΚΡΟΤΕΡΟ πενταψήφιο αριθμό. Ποια είναι η απάντηση; (Προσοχή: το πρώτο ψηφίο δεν μπορεί να είναι 0!)',
        '20 579', ['02 579', '25 790', '20 759'],
        'Στις δεκάδες χιλιάδων δεν μπορεί να μπει το 0, οπότε βάζουμε πρώτα το μικρότερο μη μηδενικό ψηφίο 2, αμέσως μετά στις χιλιάδες βάζουμε το 0, και τα υπόλοιπα από το μικρότερο στο μεγαλύτερο, άρα 20 579!',
        { mode: 'fill', trap: 'Στον μικρότερο πενταψήφιο αριθμό το πρώτο ψηφίο δεν μπορεί να είναι 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, 'Χρησιμοποιώντας τις κάρτες ψηφίων «0, 3, 4, 7, 8» από μία φορά, σχημάτισε τον ΜΕΓΑΛΥΤΕΡΟ πενταψήφιο περιττό αριθμό. Ποια είναι η απάντηση;',
        '87 403', ['87 430', '87 340', '84 703'],
        'Πρώτα τα βάζουμε από το μεγαλύτερο στο μικρότερο: 87 430 (άρτιος), αλλά η άσκηση ζητά «περιττό», οπότε μετακινούμε το μικρότερο περιττό ψηφίο 3 στις μονάδες και παίρνουμε 87 403!',
        { mode: 'fill', trap: 'Για τον μεγαλύτερο πενταψήφιο περιττό αριθμό πρέπει να προσαρμόσουμε τις μονάδες' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, 'Σε έναν άβακα με πέντε ράβδους (δεκάδες χιλιάδων, χιλιάδες, εκατοντάδες, δεκάδες, μονάδες), αν βάλουμε και τις 5 χάντρες, ποιος είναι ο «μικρότερος πενταψήφιος αριθμός» που μπορεί να παρασταθεί;',
        '10 004', ['50 000', '10 040', '00 005'],
        'Ένας πενταψήφιος αριθμός πρέπει να έχει τουλάχιστον 1 χάντρα στις δεκάδες χιλιάδων· οι υπόλοιπες 4 μπαίνουν όλες στις μονάδες για να γίνει ο μικρότερος δυνατός: 10 004!',
        { mode: 'fill', trap: 'Μικρότερος πενταψήφιος στον άβακα (υποχρεωτικά 1 χάντρα στις δεκάδες χιλιάδων)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Διάταξε τους αριθμούς «60 509, 65 009, 60 590, 65 090» από τον ΜΕΓΑΛΥΤΕΡΟ στον ΜΙΚΡΟΤΕΡΟ (βαθμολογείται μόνο αν είναι όλοι σωστοί):',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'Συγκρίνουμε πρώτα τις χιλιάδες (5 > 0) και μετά τις δεκάδες και τις μονάδες, οπότε 65 090 > 65 009 > 60 590 > 60 509.',
        { mode: 'mc', trap: 'Διάταξη πενταψήφιων αριθμών με παρόμοια ψηφία' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, 'Ανάμεσα στους τέσσερις αριθμούς « ' + num + ' », πόσο ΔΙΑΦΕΡΕΙ η αξία του « ' + d + ' » στις δεκάδες χιλιάδων από την αξία του « ' + d + ' » στις εκατοντάδες;',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        'Στις δεκάδες χιλιάδων είναι ' + d + ' αντιπροσωπεύει ' + (d * 10000) + ', στις εκατοντάδες είναι ' + d + ' αντιπροσωπεύει ' + (d * 100) + ', η διαφορά είναι ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: 'Διαφορά αξίας ίδιου ψηφίου σε διαφορετικές θέσεις (όχι 0!)' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(Γρίφος) Ξεκινώντας από το « ' + n + ' » και μετρώντας αντίστροφα κατά 1 για ' + back + ' φορές (δηλαδή ' + n + ' − ' + back + '), σε ποιον πενταψήφιο αριθμό θα φτάσουμε;',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        'Συνεχόμενος δανεισμός πέρα από τις δεκάδες χιλιάδων: ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: 'Συνεχόμενος δανεισμός πέρα από τις δεκάδες χιλιάδων (συμπλήρωση 999)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(Γρίφος) Χρησιμοποιώντας τις κάρτες ψηφίων «1, 4, 6, 8, 9» από μία φορά, σχημάτισε έναν πενταψήφιο αριθμό ΠΙΟ ΚΟΝΤΑ στο 50 000. Ποια είναι η απάντηση;',
        '49 861', ['61 489', '48 961', '49 681'],
        'Ο μικρότερος από το 50 000 που είναι πιο κοντά είναι το 49 861 (διαφορά μόλις 139)· ο μεγαλύτερος από το 50 000 που είναι πιο κοντά είναι το 61 489 (διαφορά 11 489), άρα το 49 861 είναι πιο κοντά!',
        { mode: 'mc', trap: 'Για τον πλησιέστερο αριθμό πρέπει να συγκρίνουμε υποψηφίους πάνω και κάτω από τον στόχο' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        'Στοίχιση από τις μονάδες και πρόσθεση με κρατούμενο: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        'Στοίχιση ψηφίων και αφαίρεση με δανεισμό από τις μονάδες: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + ', και προσθέτουμε ' + c + ' για να πάρεις ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        'Από αριστερά προς τα δεξιά: ' + a + ' − ' + b + ' = ' + (a - b) + ', και προσθέτουμε ' + c + ' για να πάρεις ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, 'Ποια ακέραια χιλιάδα είναι πιο κοντά στο αποτέλεσμα του « ' + a + ' + ' + b + ' »;',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', περίπου ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, 'Υπολόγισε κατά προσέγγιση το « ' + a + ' − ' + b + ' ». Σε ποιον αριθμό είναι πιο κοντά το αποτέλεσμα;',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', η διαφορά είναι περίπου ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' = (πρόσεξε να ευθυγραμμίσεις μονάδες με μονάδες!)',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        'Στοίχιση των εκατοντάδων του τριψήφιου με τις εκατοντάδες του τετραψήφιου για πρόσθεση: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'Έξυπνος υπολογισμός: ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'Πρώτα θεωρούμε το 998 ως 1000 στην πρόσθεση, και μετά αφαιρούμε το 2 που προσθέσαμε επιπλέον: ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'Ο μπαμπάς αγόρασε ένα τάμπλετ αξίας ' + p1 + ' ευρώ και έναν εκτυπωτή αξίας ' + p2 + ' ευρώ. Πόσα ευρώ πρέπει να πληρώσει συνολικά;',
        tot + ' ευρώ', [(tot - 100) + ' ευρώ', (tot + 100) + ' ευρώ', Math.abs(p1 - p2) + ' ευρώ'],
        p1 + ' + ' + p2 + ' = ' + tot + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'Στην έκθεση βιβλίου το Σάββατο μπήκαν ' + sat + ' επισκέπτες και την Κυριακή ' + sun + ' επισκέπτες. Πόσοι περισσότεροι επισκέπτες μπήκαν το Σάββατο απ\' ό,τι την Κυριακή;',
        diff + ' άτομα', [(sat + sun) + ' άτομα', (diff + 100) + ' άτομα', (diff - 100) + ' άτομα'],
        sat + ' − ' + sun + ' = ' + diff + ' άτομα.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'Συμπλήρωσε: □ + ' + a + ' = ' + b + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'Η μαμά έχει μαζί της 4 000 ευρώ και θέλει να αγοράσει ένα γραφείο αξίας ' + p1 + ' ευρώ και μια βιβλιοθήκη αξίας ' + p2 + ' ευρώ. Υπολόγισε κατά προσέγγιση: της φτάνουν τα χρήματα; Πόσα ευρώ περισσεύουν ή λείπουν;',
        'Φτάνουν, περισσεύουν 60 ευρώ', ['Δεν φτάνουν, λείπουν 60 ευρώ', 'Φτάνουν, περισσεύουν 160 ευρώ', 'Δεν φτάνουν, λείπουν 140 ευρώ'],
        '1 890 + 2 050 = 3 940 ευρώ < 4 000 ευρώ, φτάνουν και περισσεύουν 4 000 - 3 940 = 60 ευρώ.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, 'Υπολόγισε: ' + th + ' − ' + sub + ' = (Προσοχή στον συνεχόμενο δανεισμό με πολλά 0 στη μέση!)',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        'Δανειζόμαστε 1 από τις χιλιάδες που γίνεται 990 + 10 (9 εκατοντάδες, 9 δεκάδες, 10 μονάδες) και αφαιρούμε ψηφίο-ψηφίο: ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Λήθη ότι τα ενδιάμεσα μηδενικά γίνονται 9 στον συνεχόμενο δανεισμό από ακέραιες χιλιάδες' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Οι μονάδες δεν φτάνουν, δανειζόμαστε 1 από τις χιλιάδες και οι εκατοντάδες και οι δεκάδες γίνονται από 0 σε 9: ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Δανεισμός πάνω από διπλό μηδενικό στη μέση' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, 'Ο οπωρώνας έβγαλε φέτος ' + a + ' μήλα, που είναι ' + diff + ' «περισσότερα» από πέρυσι. Πόσα μήλα έβγαλε πέρυσι;',
        b + ' μήλα', [(a + diff) + ' μήλα', (b + 100) + ' μήλα', (b - 100) + ' μήλα'],
        'Φέτος είναι περισσότερα από πέρυσι, άρα πέρυσι ήταν λιγότερα· κάνουμε αφαίρεση: ' + a + ' − ' + diff + ' = ' + b + ' μήλα (μην προσθέτεις αυτόματα επειδή βλέπεις «περισσότερα»!).',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση: αφαίρεση αντί πρόσθεσης στο «περισσότερα»' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        'Υπολογίζουμε πρώτα μέσα στην παρένθεση ' + b + ' + ' + c + ' = ' + (b + c) + ' και μετά ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Μη αλλαγή προσήμου κατά την απαλοιφή παρένθεσης με μείον' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, 'Συμπλήρωσε το κενό: ' + a + ' − □ = ' + b + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'Αφαιρετέος = Μειωτέος - Διαφορά: ' + a + ' − ' + b + ' = ' + x + ' (μην χρησιμοποιήσεις λανθασμένα πρόσθεση!).',
        { mode: 'fill', trap: 'Λάθος χρήση πρόσθεσης για εύρεση αγνώστου αφαιρετέου' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'Ένα αυτοκινητάκι κοστίζει 1 820 ευρώ και ένα καραβάκι 2 140 ευρώ. Για να είμαστε σίγουροι γρήγορα ότι με 4 000 ευρώ τα χρήματα «σίγουρα φτάνουν», πώς είναι ασφαλές να στρογγυλοποιήσουμε και τις δύο τιμές;',
        'Στρογγυλοποίηση προς τα πάνω και στις δύο (1 900 + 2 200 = 4 100, ή ακριβής πρόσθεση στις δεκάδες 1 820 + 2 140 = 3 960)',
        ['Στρογγυλοποίηση προς τα κάτω σε 1 000 + 2 000 = 3 000 για να βεβαιωθούμε ότι φτάνουν', 'Αρκεί να εκτιμήσουμε τυχαία έναν αριθμό', 'Κοιτάμε μόνο το άθροισμα των ψηφίων των χιλιάδων'],
        'Όταν κρίνουμε αν «τα χρήματα σίγουρα φτάνουν», η στρογγυλοποίηση προς τα κάτω υποτιμά το σύνολο· ασφαλής είναι η εκτίμηση προς τα πάνω (ή ο ακριβής υπολογισμός)!',
        { mode: 'mc', trap: 'Κατεύθυνση εκτίμησης προϋπολογισμού (η εκτίμηση προς τα κάτω οδηγεί σε λάθος)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Σε κατάστημα ηλεκτρικών ειδών, για αγορές από 2 500 ευρώ και πάνω γίνεται έκπτωση ' + disc + ' ευρώ. Ο κύριος Νίκος αγόρασε μια ηλεκτρική σκούπα αξίας ' + p1 + ' ευρώ και έναν ανεμιστήρα αξίας ' + p2 + ' ευρώ. Έδωσε 4 000 ευρώ· πόσα ρέστα πρέπει να πάρει; (Να γραφτεί παράσταση με παρενθέσεις)',
        change + ' ευρώ', [net + ' ευρώ', (paid - p1 - p2) + ' ευρώ', (change - disc) + ' ευρώ'],
        'Αριθμητική παράσταση: 4 000 - (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' ευρώ.',
        { mode: 'word', trap: 'Έκπτωση από ελάχιστο ποσό και ρέστα με παρενθέσεις' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Σε μια φιλανθρωπική πορεία, το Σχολείο Α συγκέντρωσε ' + a + ' ευρώ, το Σχολείο Β συγκέντρωσε ' + d1 + ' ευρώ λιγότερα από το Σχολείο Α, και το Σχολείο Γ συγκέντρωσε ' + d2 + ' ευρώ περισσότερα από το Σχολείο Β. Πόσα ευρώ συγκέντρωσαν και τα τρία σχολεία μαζί;',
        tot + ' ευρώ', [(a + b) + ' ευρώ', (a + (a - d1) + (a + d2)) + ' ευρώ', (tot - d1) + ' ευρώ'],
        'Σχολείο Β = ' + a + ' − ' + d1 + ' = ' + b + ' ευρώ· Σχολείο Γ = ' + b + ' + ' + d2 + ' = ' + c + ' ευρώ· Σύνολο και των τριών = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' ευρώ (πρόσεξε ότι το Σχολείο Γ συγκρίθηκε με το «Σχολείο Β» και όχι με το Α!).',
        { mode: 'word', trap: 'Αλυσιδωτή σύγκριση: προσοχή στο ποιο μέγεθος συγκρίνουμε' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        'Κάθετος πολλαπλασιασμός με ανάλυση: ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        'Πολλαπλασιάζουμε ψηφίο-ψηφίο από τις μονάδες και προσθέτουμε τα κρατούμενα: ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, 'Υπολόγισε: ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'Πρώτα υπολόγισε ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', και προσθέτουμε πίσω 2 μηδενικά για να πάρουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + k + ' = (Προσοχή: οι δεκάδες είναι 0, πρέπει να προστεθεί το κρατούμενο από τις μονάδες!)',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        'Μονάδες: ' + u + ' × ' + k + ' = ' + (u * k) + ' (κρατούμενο ' + Math.floor(u * k / 10) + '), δεκάδες 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', εκατοντάδες ' + h + ' × ' + k + ' = ' + (h * k) + ', άρα παίρνουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'Πρώτα υπολόγισε ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', προσθέτουμε 0 στο τέλος και παίρνουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        'Κάθε αριθμός επί 0 κάνει 0, και κάθε αριθμός επί 1 μένει ίδιος, άρα 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'Πρώτα υπολόγισε ' + a + ' × ' + b + ' = ' + (a * b) + ', και μετά επί ' + c + ' για να πάρεις ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, 'Υπολόγισε κατά προσέγγιση το « ' + a + ' × ' + k + ' ». Σε ποιον αριθμό είναι πιο κοντά το αποτέλεσμα;',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', κατά προσέγγιση περίπου ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, 'Η ομάδα φυσικής αγωγής αγόρασε ' + q + ' τεμάχια ' + item + ', προς ' + p + ' δολάρια. Πόσα δολάρια πρέπει να πληρώσουμε συνολικά;',
        tot + ' ευρώ', [(tot + p) + ' ευρώ', (tot - 10) + ' ευρώ', (p + q) + ' ευρώ'],
        p + ' × ' + q + ' = ' + tot + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Κάθε μέρα διαβάζει ' + pages + ' σελίδες από ένα βιβλίο. Πόσες σελίδες διάβασε συνολικά σε μία εβδομάδα (7 ημέρες);',
        tot + ' σελίδες', [(pages * 5) + ' σελίδες', (tot + pages) + ' σελίδες', (pages + 7) + ' σελίδες'],
        pages + ' × 7 = ' + tot + ' σελίδες.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, 'Για να υπολογίσουμε με ανάλυση το « ' + a + ' × ' + k + ' », σε ποιες δύο πράξεις μπορούμε να το χωρίσουμε και να τις προσθέσουμε;',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        'Χώρισε το ' + a + ' αναλύεται σε ' + tens + ' + ' + ones + ', πολλαπλασιάζονται ξεχωριστά επί ' + k + ' και μετά προστίθενται.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, 'Το μικρό κουτί έχει ' + a + ' τουβλάκια, και το μεγάλο κουτί έχει ' + k + ' φορές όσα τουβλάκια έχει το μικρό. Πόσα τουβλάκια έχει το μεγάλο κουτί;',
        b + ' κουκκίδες', [(a + k) + ' κουκκίδες', (b + a) + ' κουκκίδες', (b - a) + ' κουκκίδες'],
        a + ' × ' + k + ' = ' + b + ' κουκκίδες.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3 ημέρες', '1 000'], [125, 8, '3 ημέρες', '1 000'], [150, 6, '2 νομίσματα', '900'], [450, 2, '2 νομίσματα', '900']]);
      return H.mkQ(2, 'Στο γινόμενο της πράξης « ' + pack[0] + ' × ' + pack[1] + ' », πόσα «0» υπάρχουν συνολικά στο τέλος;',
        pack[2], ['1 νόμισμα', pack[2] === '3 ημέρες' ? '2 νομίσματα' : '3 ημέρες', '4 αριθμοί'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', στο τέλος υπάρχουν συνολικά ' + pack[2] + ' ψηφία 0 (μην κοιτάς μόνο το 1 μηδενικό που είχε αρχικά ο παράγοντας!).',
        { mode: 'mc', trap: 'Ο πολλαπλασιασμός των τελευταίων ψηφίων δημιουργεί επιπλέον μηδενικό στο τέλος' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, 'Σύγκρινε τα «0 × 999» και «0 + 999». Ποιο δίνει μεγαλύτερο αποτέλεσμα και κατά πόσο;',
        'Το 0 + 999 είναι μεγαλύτερο κατά 999', ['Είναι ίσα', 'Το 0 × 999 είναι μεγαλύτερο κατά 999', 'Το 0 + 999 είναι μεγαλύτερο κατά 1'],
        '0 × 999 = 0, ενώ 0 + 999 = 999, διαφέρουν κατά 999!', { mode: 'mc', trap: 'Σύγχυση πολλαπλασιασμού και πρόσθεσης με το 0' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' και ' + friends + ' φίλοι αγοράζουν μαζί κουπόνια μπουφέ προς ' + price + ' ευρώ το άτομο. Πόσα ευρώ πρέπει να πληρώσουν όλοι μαζί;',
        tot + ' ευρώ', [(friends * price) + ' ευρώ', (tot + price) + ' ευρώ', (price * 2) + ' ευρώ'],
        'Σύνολο ατόμων = ' + name + ' (1 άτομο) + ' + friends + ' φίλοι = ' + people + ' άτομα· συνολικό ποσό ' + price + ' × ' + people + ' = ' + tot + ' δολάρια!',
        { mode: 'fill', trap: 'Ο πρωταγωνιστής και N φίλοι (παράλειψη του πρωταγωνιστή)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'Μέσα στο καλάθι υπάρχουν ' + a + ' μήλα, και τα πορτοκάλια είναι ' + k + ' φορές όσα τα μήλα. Πόσα ΜΗΛΑ ΚΑΙ ΠΟΡΤΟΚΑΛΙΑ ΥΠΑΡΧΟΥΝ ΣΥΝΟΛΙΚΑ στο καλάθι;',
        tot + ' μήλα', [(a * k) + ' μήλα', (a * (k - 1)) + ' μήλα', (a + k) + ' μήλα'],
        'Πορτοκάλια = ' + a + ' × ' + k + ' = ' + (a * k) + ' · Σύνολο = ' + a + ' + ' + (a * k) + ' = ' + tot + ' (μην δώσεις ως απάντηση μόνο τα πορτοκάλια!).',
        { mode: 'fill', trap: 'Παράλειψη πρόσθεσης του αρχικού αριθμού σε πρόβλημα αθροίσματος και πολλαπλασίου' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, 'Για να είναι το γινόμενο της πράξης «□35 × 3» ΤΕΤΡΑΨΗΦΙΟΣ αριθμός, ποιο είναι το μικρότερο ψηφίο που πρέπει να μπει στο τετραγωνάκι □;',
        '4', ['3', '5', '2'],
        'Αν βάλουμε 3: 335 × 3 = 1 005 (τετραψήφιος! Περίμενε! Το 335 × 3 = 1005 είναι ήδη τετραψήφιος!). Κάνε προσεκτικά την επαλήθευση!',
        { mode: 'fill', trap: 'Το κρατούμενο στις εκατοντάδες μόλις ξεπερνά το χίλια' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, 'Μια κανονική πισίνα έχει μήκος 50 μέτρα και ο Γιώργος κολύμπησε ' + roundTrips + ' φορές «πήγαινε-έλα». Πόσα μέτρα κολύμπησε συνολικά;',
        ans + ' m', [(len * roundTrips) + ' m', (ans + len) + ' m', (len * 4 * roundTrips) + ' m'],
        '1 πήγαινε-έλα = 50 × 2 = 100 μέτρα· ' + roundTrips + ' πήγαινε-έλα = 100 × ' + roundTrips + ' = ' + ans + ' m.',
        { mode: 'fill', trap: 'Παράλειψη πολλαπλασιασμού επί 2 στο πήγαινε-έλα' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ο μπαμπάς πήρε 500 ευρώ για να αγοράσει ' + q + ' τεμάχια ' + item + ', προς ' + p + ' ευρώ. Πόσα ευρώ ρέστα πρέπει να πάρει;',
        change + ' ευρώ', [(p * q) + ' ευρώ', (paid - p) + ' ευρώ', (change + 10) + ' ευρώ'],
        'Πράξη: 500 - ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' ευρώ.',
        { mode: 'word', trap: 'Πρόβλημα με πολλαπλασιασμό και υπολογισμό ρέστων' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(Γρίφος) Χρησιμοποιώντας τις κάρτες ψηφίων «2, 5, 7, 9» από μία φορά, σχημάτισε έναν πολλαπλασιασμό «τριψήφιος × μονοψήφιος» ώστε το γινόμενο να είναι ΜΕΓΙΣΤΟ. Ποιο είναι αυτό το μέγιστο γινόμενο;',
        '6 768', ['6 813', '6 594', '6 678'],
        'Βάζουμε το μεγαλύτερο ψηφίο 9 ως μονοψήφιο πολλαπλασιαστή και τα υπόλοιπα από το μεγαλύτερο στο μικρότερο: 752 × 9 = 6 768· σε σύγκριση με το 952 × 7 = 6 664, το 752 × 9 = 6 768 είναι μεγαλύτερο!',
        { mode: 'mc', trap: 'Βάζοντας το μεγαλύτερο ψηφίο στον μονοψήφιο πολλαπλασιαστή, παίρνουμε το μεγαλύτερο γινόμενο' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, 'Για να είναι το γινόμενο της πράξης «□25 × 3» 【τετραψήφιος αριθμός】, ποιο είναι το μικρότερο ψηφίο που πρέπει να μπει στο τετραγωνάκι □;',
      '4', ['3', '5', '2'],
      'Αν βάλουμε 3: 325 × 3 = 975 (παραμένει τριψήφιος)· αν βάλουμε 4: 425 × 3 = 1 275 (τετραψήφιος), άρα το ελάχιστο είναι 4!',
      { mode: 'fill', trap: 'Έλεγχος ορίου από τριψήφιο σε τετραψήφιο' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (Επαλήθευση: ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        'Δοκιμάζουμε το πηλίκο ψηφίο-ψηφίο ξεκινώντας από τις εκατοντάδες: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        'Οι εκατοντάδες δεν φτάνουν για διαίρεση, παίρνουμε τα δύο πρώτα ψηφία και διαιρούμε με το ' + d + ', γράφουμε το πηλίκο στις δεκάδες: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' = (γράψε το πηλίκο και το υπόλοιπο)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', υπόλοιπο = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'Πρώτα υπολόγισε ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ', το 0 στις μονάδες διαιρείται με το ' + d + ' δίνοντας πηλίκο 0, άρα έχουμε ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Υπολόγισε: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', 'Αδύνατη'],
        'Μοιράζουμε το 0 εξίσου σε ' + d + ' μέρη, κάθε μέρος είναι 0 (Προσοχή: το 0 δεν μπορεί να είναι διαιρέτης, αλλά μπορεί να είναι διαιρετέος).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, 'Χωρίς κάθετη διαίρεση, βρείτε πόσα ψηφία έχει το πηλίκο της « ' + n + ' ÷ ' + d + ' »;',
        'Διψήφιος αριθμός', ['Τριψήφιος αριθμός', 'Μονοψήφιος αριθμός', 'Τετραψήφιος αριθμός'],
        'Το ψηφίο των εκατοντάδων του διαιρετέου ' + Math.floor(n / 100) + ' είναι μικρότερο από τον διαιρέτη ' + d + ', άρα το πηλίκο είναι διψήφιος αριθμός.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Ένας αριθμός διά ' + d + ', και το πηλίκο είναι ' + q + ', και το υπόλοιπο είναι ' + r + '. Ποιος είναι αυτός ο αριθμός;',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'Διαιρετέος = Διαιρέτης × Πηλίκο + Υπόλοιπο = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, 'Στην πράξη «□ ÷ ' + d + ' = 48 … ★», ποιο είναι το μεγαλύτερο δυνατό υπόλοιπο ★;',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Το υπόλοιπο πρέπει να είναι μικρότερο από τον διαιρέτη, άρα μέγιστο υπόλοιπο = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, 'Χώρισε το ' + tot + ' μολύβια μοιράζονται εξίσου σε ' + boxes + ' τάξεις. Πόσα μολύβια παίρνει κάθε τάξη;',
        each + ' μολύβια', [(each + 10) + ' μολύβια', (each - 1) + ' μολύβια', (tot - boxes) + ' μολύβια'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' ξυλομπογιές.', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, 'Αγοράζοντας ' + n + ' όμοια ' + item + ' κόστισαν συνολικά ' + tot + ' ευρώ. Πόσο πωλείται κάθε ' + item + ' (σε ευρώ);',
        p + ' ευρώ', [(p + 2) + ' ευρώ', (p - 2) + ' ευρώ', (tot + n) + ' ευρώ'],
        tot + ' ÷ ' + n + ' = ' + p + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Σε μία εβδομάδα (7 ημέρες) διάβασε συνολικά ' + tot + ' σελίδες βιβλίου. Πόσες σελίδες διάβαζε κατά μέσο όρο την ημέρα;',
        perDay + ' σελίδες', [(perDay + 2) + ' σελίδες', (perDay - 2) + ' σελίδες', (tot - 7) + ' σελίδες'],
        tot + ' ÷ 7 = ' + perDay + ' σελίδες.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' = (Συχνή παγίδα: προσοχή στο 0 στις δεκάδες του πηλίκου όταν δεν φτάνει για διαίρεση!)',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        'Στις εκατοντάδες το πηλίκο είναι ' + h + ' , μετά το ψηφίο των δεκάδων είναι μικρότερο από το ' + d + ' και δεν φτάνει για 1, πρέπει να βάλουμε «0» στις δεκάδες και να κατεβάσουμε τις μονάδες για να διαιρέσουμε, παίρνοντας ' + q + ' (Μην ξεχάσετε το 0 και γράψετε ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: 'Παράλειψη του 0 στη μέση του πηλίκου' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' = (Γράψτε το πηλίκο και το υπόλοιπο, προσοχή στις μονάδες του πηλίκου!)',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Το υπόλοιπο στις μονάδες ' + r + ' δεν φτάνει για διαίρεση, πρέπει να βάλουμε «0» στις μονάδες του πηλίκου, άρα παίρνουμε ' + q + ' … ' + r + ' (Μην γράψετε ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: 'Παράλειψη του 0 στο τέλος του πηλίκου' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Στη γιορτή παρευρέθηκαν συνολικά ' + people + ' γονείς. Κάθε μεγάλο τραπέζι χωράει το πολύ ' + cap + ' άτομα. Πόσα τραπέζια πρέπει να ετοιμαστούν το λιγότερο;',
        (full + 1) + ' αυτοκόλλητα', [full + ' αυτοκόλλητα', (full + 2) + ' αυτοκόλλητα', r + ' αυτοκόλλητα'],
        people + ' ÷ ' + cap + ' = ' + full + ' (αυτοκόλλητα) … ' + r + ' (άτομα)· τα υπόλοιπα ' + r + ' άτομα χρειάζονται 1 επιπλέον τραπέζι (στρογγυλοποίηση προς τα πάνω), άρα χρειάζονται συνολικά ' + (full + 1) + ' αυτοκόλλητα.',
        { mode: 'fill', trap: 'Λογική υπολοίπου: στρογγυλοποίηση προς τα πάνω (ελάχιστη ανάγκη)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Κάθε ' + need + ' cm κορδέλας φτάνουν για 1 φιόγκο. Αν έχουμε μια κορδέλα μήκους ' + tot + ' cm, πόσους ολόκληρους φιόγκους μπορούμε να φτιάξουμε το πολύ;',
        q + ' μήλα', [(q + 1) + ' μήλα', r + ' μήλα', (q - 1) + ' μήλα'],
        tot + ' ÷ ' + need + ' = ' + q + ' (φιόγκους) … ' + r + ' (cm)· περισσεύουν ' + r + ' cm που δεν φτάνουν για 1 φιόγκο (απόρριψη υπολοίπου), άρα φτιάχνουμε το πολύ ' + q + ' μήλα.',
        { mode: 'fill', trap: 'Λογική υπολοίπου: απόρριψη υπολοίπου (μέγιστο δυνατό)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, 'Για να είναι το πηλίκο της πράξης «□45 ÷ ' + d + ' » 【τριψήφιος αριθμός】, ποιο είναι το μικρότερο ψηφίο που πρέπει να μπει στο τετραγωνάκι □;',
        String(d), [String(d - 1), String(d + 1), '1'],
        'Για να είναι το πηλίκο τριψήφιο, οι εκατοντάδες πρέπει να είναι μεγαλύτερες ή ίσες με τον διαιρέτη ' + d + ', άρα το μικρότερο ψηφίο είναι ' + d + '。',
        { mode: 'fill', trap: 'Εκατοντάδες ίσες με τον διαιρέτη αρκούν για πηλίκο 1' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, 'Σε ένα αγρόκτημα εκτρέφονται ' + a + ' κότες. Ο αριθμός των κοτών είναι ' + k + ' φορές μεγαλύτερος από τον αριθμό των παπιών. Πόσες πάπιες εκτρέφονται στο αγρόκτημα;',
        b + ' αυγά', [(a * k) + ' αυγά', (a - k) + ' αυγά', (b + k) + ' αυγά'],
        'Οι κότες είναι περισσότερες από τις πάπιες, βρίσκουμε τις πάπιες με διαίρεση: ' + a + ' ÷ ' + k + ' = ' + b + ' πάπιες (Μην πολλαπλασιάζετε αυτόματα μόλις δείτε τη λέξη «φορές»!).',
        { mode: 'fill', trap: 'Λάθος πολλαπλασιασμός σε αντίστροφο πρόβλημα πολλαπλασίου' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένας φούρνος έψησε ' + tot + ' ταρτάκια. Κάθε κουτί χωράει ' + box + ' ταρτάκια. (1) Πόσα κουτιά μπορούν να γεμίσουν το πολύ; (2) Για να γεμίσει ένα ακόμη κουτί με όσα περισσεύουν, πόσα ακόμη πρέπει να ψηθούν; (Απαντήστε στο (2))',
        need + ' μήλα', [r + ' μήλα', (full + 1) + ' μήλα', (box + r) + ' μήλα'],
        tot + ' ÷ ' + box + ' = ' + full + ' (κουτιά) … ' + r + ' (ταρτάκια)· περισσεύουν ' + r + ' , λείπουν ακόμη ' + box + ' − ' + r + ' = ' + need + ' για να γεμίσει ένα επιπλέον κουτί.',
        { mode: 'word', trap: 'Συμπλήρωση υπολοίπου (διαιρέτης μείον υπόλοιπο)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) ' + p[0] + ' σε ' + t1 + ' λεπτά πληκτρολόγησε ' + w1 + ' λέξεις, ' + p[1] + ' σε ' + t2 + ' λεπτά πληκτρολόγησε ' + w2 + ' λέξεις. Ποιος πληκτρολογεί πιο γρήγορα; Πόσες περισσότερες λέξεις πληκτρολογεί κατά μέσο όρο το λεπτό;',
        p[1] + ' πληκτρολογεί πιο γρήγορα, 6 λέξεις παραπάνω το λεπτό', [p[0] + ' πληκτρολογεί πιο γρήγορα, 6 λέξεις παραπάνω το λεπτό', p[1] + ' πληκτρολογεί πιο γρήγορα κατά ' + (w2 - w1) + ' λέξεις το λεπτό', 'Και οι δύο έχουν την ίδια ταχύτητα'],
        p[0] + ' ανά λεπτό: ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' λέξεις· ' + p[1] + ' ανά λεπτό: ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' λέξεις· ' + p[1] + ' πληκτρολογεί παραπάνω το λεπτό: ' + r2 + ' − ' + r1 + ' = 6 λέξεις.',
        { mode: 'word', trap: 'Για να συγκρίνουμε ταχύτητα, διαιρούμε πρώτα με τον χρόνο για να βρούμε την ποσότητα ανά λεπτό' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'Πρώτα πολλαπλασιασμός, μετά πρόσθεση: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        'Υπολογίζουμε πρώτα τον πολλαπλασιασμό ' + b + ' × ' + c + ' = ' + (b * c) + ' και μετά ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'Πρώτα διαίρεση, μετά πρόσθεση: ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'Πρώτα διαίρεση, μετά αφαίρεση: ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, 'Υπολογίστε: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Υπολογίζουμε πρώτα μέσα στην παρένθεση: ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, 'Υπολογίστε: (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        'Υπολογίζουμε πρώτα μέσα στην παρένθεση: ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, 'Υπολογίστε: (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        'Υπολογίζουμε πρώτα μέσα στην παρένθεση: ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, 'Υπολογίστε: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        'Υπολογίζουμε πρώτα μέσα στην παρένθεση: ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'Πρώτα πολλαπλασιασμός, μετά πρόσθεση: ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Υπολογίζουμε πρώτα τους δύο πολλαπλασιασμούς: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, 'Όταν υπολογίζουμε τη σύνθετη παράσταση «80 - (12 + 8) × 3», ποιο μέρος πρέπει να υπολογίσουμε πρώτα;',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        'Κανόνας προτεραιότητας πράξεων: «Πρώτα οι παρενθέσεις, μετά πολλαπλασιασμός/διαίρεση, τέλος πρόσθεση/αφαίρεση», άρα το πρώτο βήμα είναι το 12 + 8 μέσα στην παρένθεση.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ' Έχει 150 ευρώ, αγόρασε ' + q + ' κουτιά μπισκότα που κοστίζουν ' + p + ' ευρώ το καθένα. Πόσα ευρώ περισσεύουν;',
        ans + ' ευρώ', [(p * q) + ' ευρώ', ((paid - p) * q) + ' ευρώ', (ans + p) + ' ευρώ'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, 'Υπολόγισε: ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (Προσοχή: και μέσα στην παρένθεση κάνουμε πρώτα τον πολλαπλασιασμό και μετά την πρόσθεση!)',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        'Μέσα στην παρένθεση, πρώτα πολλαπλασιασμός και μετά πρόσθεση: ' + a + ' + ' + (b * c) + ' = ' + inner + ' · έπειτα υπολογίζουμε ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Ξέχασμα προτεραιότητας πολλαπλασιασμού/διαίρεσης μέσα στην παρένθεση' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' ÷ ' + b + ' × ' + c + ' = (Προσοχή: ο πολλαπλασιασμός και η διαίρεση έχουν την ίδια προτεραιότητα και γίνονται από αριστερά προς τα δεξιά!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', και μετά επί ' + c + ' για να πάρεις ' + ans + ' (Μην πολλαπλασιάσετε πρώτα ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: 'Λάθος προτεραιότητα σε πολλαπλασιασμό και διαίρεση (πράξη από δεξιά)' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, 'Αν ενώσουμε τα «① ' + a + ' + ' + b + ' = ' + (a + b) + ' » και «② ' + (a + b) + ' ÷ ' + c + ' » σε μία ενιαία παράσταση, ποια από τις παρακάτω είναι σωστή;',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        'Για να κάνουμε πρώτα την πρόσθεση και μετά τη διαίρεση, πρέπει να βάλουμε παρένθεση στην πρόσθεση: (' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: 'Παράλειψη παρένθεσης κατά τη συνένωση σε ενιαία παράσταση' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, 'Σύγκρινε το « ' + a + ' + ' + b + ' × ' + c + ' » και «(' + a + ' + ' + b + ') × ' + c + ' », ποια είναι η διαφορά των δύο αποτελεσμάτων;',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        'Χωρίς παρένθεση = ' + (a + b * c) + ' · με παρένθεση = ' + target + ' · διαφορά: ' + (target - (a + b * c)) + ' (Φαίνεται πόσο απαραίτητη είναι η παρένθεση!).',
        { mode: 'fill', trap: 'Διαφορά αποτελέσματος με ή χωρίς παρένθεση' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, 'Σε ποια από τις παρακάτω παραστάσεις, αν αφαιρέσουμε τις παρενθέσεις, το αποτέλεσμα «δεν αλλάζει»;',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        'Στο «8 × 6 + 25» ο πολλαπλασιασμός γίνεται ούτως ή άλλως πριν την πρόσθεση, άρα οι παρενθέσεις στο (8 × 6) είναι περιττές και αν αφαιρεθούν το αποτέλεσμα δεν αλλάζει! Στις άλλες τρεις περιπτώσεις αλλάζει η σειρά των πράξεων.',
        { mode: 'mc', trap: 'Διάκριση αναγκαίων και περιττών παρενθέσεων' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'Ένα μεμονωμένο πακέτο χαρτομάντιλα κοστίζει ' + pSingle + ' ευρώ, ενώ η προσφορά των 4 πακέτων κοστίζει συνολικά ' + packP + ' ευρώ. Κατά μέσο όρο, πόσα ευρώ φθηνότερα βγαίνει το κάθε πακέτο με την προσφορά;',
        savePerOne + ' ευρώ', ['12 ευρώ', (packP / packN) + ' ευρώ', (savePerOne + 2) + ' ευρώ'],
        'Οριζόντια παράσταση: ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' ευρώ (Μην απαντήσετε ότι είναι φθηνότερο κατά 12 ευρώ συνολικά!).',
        { mode: 'fill', trap: 'Ζητείται η μέση εξοικονόμηση ανά τεμάχιο, όχι η συνολική' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(Πρόβλημα με παράσταση· υποχρεωτική χρήση παρενθέσεων) ' + name + ' έχει ' + a + ' καραμέλες φράουλα, ' + b + ' καραμέλες λεμόνι. Τις ανακάτεψε όλες και τις μοίρασε εξίσου σε ' + kids + ' συμμαθητές. Πόσες καραμέλες πήρε ο καθένας;',
        each + ' κουκκίδες', [Math.round(a + b / kids) + ' κουκκίδες', (a + b) + ' κουκκίδες', (each + 2) + ' κουκκίδες'],
        'Οριζόντια παράσταση: (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' κουκκίδες.',
        { mode: 'word', trap: 'Υποχρεωτική χρήση παρένθεσης στην παράσταση (λάθος παράσταση μηδενίζεται)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Το εισιτήριο ενηλίκων στο εκθεσιακό κέντρο κοστίζει ' + pAdult + ' ευρώ ανά άτομο και το παιδικό εισιτήριο ' + pKid + ' ευρώ ανά άτομο. Ο κύριος και η κυρία Παπαδοπούλου μπήκαν με τα 3 παιδιά τους και έδωσαν 300 ευρώ. Πόσα ευρώ ρέστα πρέπει να πάρουν;',
        change + ' ευρώ', [tot + ' ευρώ', (paid - pAdult - pKid * 3) + ' ευρώ', (change + pAdult) + ' ευρώ'],
        'Υπάρχουν 2 ενήλικες (ο κύριος και η κυρία Παπαδοπούλου!): 300 - (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' ευρώ.',
        { mode: 'word', trap: 'Κρυμμένος αριθμός ατόμων (κύριος και κυρία = 2 ενήλικες)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, 'Ο διπλανός κύκλος είναι χωρισμένος σε ίσα μέρη. Ποιο κλάσμα του όλου σχήματος είναι χρωματισμένο;',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        'Ο κύκλος χωρίζεται σε ' + d + ' ίσα μέρη (παρονομαστής), χρωματισμένα ' + n + ' μέρη (αριθμητής), δηλαδή ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', 'τρία έβδομα', 'επτά τρίτα', 'τρία στα επτά', 'τρία μέρη από επτά'], ['5/8', 'πέντε όγδοα', 'οκτώ πέμπτα', 'πέντε στα οκτώ', 'πέντε οκτώ'], ['4/9', 'τέσσερα ένατα', 'εννέα τέταρτα', 'εννέα τέσσερα', 'τέσσερα εννέα']]);
      return H.mkQ(1, 'Πώς διαβάζεται σωστά το κλάσμα « ' + pack[0] + ' »;',
        pack[1], [pack[2], pack[3], pack[4]],
        'Όταν διαβάζουμε ένα κλάσμα, λέμε πρώτα τον αριθμητή και μετά τον παρονομαστή: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Στο κλάσμα « ' + n + '/' + d + ' », ποιος είναι ο αριθμητής και ποιος ο παρονομαστής;',
        'Ο αριθμητής είναι ' + n + ' και ο παρονομαστής είναι ' + d,
        ['Ο αριθμητής είναι ' + d + ' και ο παρονομαστής είναι ' + n, 'Ο αριθμητής είναι ' + (d - n) + ' και ο παρονομαστής είναι ' + d, 'Ο αριθμητής είναι 1 και ο παρονομαστής είναι ' + d],
        'Πάνω από τη γραμμή του κλάσματος είναι ο αριθμητής (' + n + '), και κάτω είναι ο παρονομαστής (' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, 'Σύγκρινε το « ' + a + '/' + d + ' » και το « ' + b + '/' + d + ' », ποιο κλάσμα είναι μεγαλύτερο;',
        b + '/' + d, [a + '/' + d, 'Είναι ίσα', 'Δεν μπορούν να συγκριθούν'],
        'Όταν οι παρονομαστές είναι ίσοι, όσο μεγαλύτερος είναι ο αριθμητής τόσο μεγαλύτερο είναι το κλάσμα: ' + b + ' ＞ ' + a + ', άρα το ' + b + '/' + d + ' είναι μεγαλύτερο.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, 'Σύγκρινε το « ' + n + '/' + d1 + ' » και το « ' + n + '/' + d2 + ' », ποιο κλάσμα είναι μεγαλύτερο;',
        n + '/' + d1, [n + '/' + d2, 'Είναι ίσα', 'Δεν μπορούν να συγκριθούν'],
        'Όταν κόβουμε την ίδια πίτα σε λιγότερα κομμάτια, κάθε κομμάτι είναι μεγαλύτερο! Όταν οι αριθμητές είναι ίσοι, όσο μικρότερος είναι ο παρονομαστής τόσο μεγαλύτερο είναι το κλάσμα, άρα ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, 'Ένα κουτί σοκολατάκια έχει συνολικά ' + tot + ' κομμάτια. Πόσα κομμάτια είναι το «1/' + d + ' »;',
        each + ' κουκκίδες', [d + ' κουκκίδες', (tot - d) + ' κουκκίδες', (each * 2) + ' κουκκίδες'],
        'Χώρισε το ' + tot + ' κομμάτια μοιράζονται σε ' + d + ' ίσα μέρη, οπότε κάθε μέρος έχει ' + tot + ' ÷ ' + d + ' = ' + each + ' κουκκίδες.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'Ένα καλάθι με φρούτα έχει ' + tot + ' πορτοκάλια. Πόσα είναι τα « ' + n + '/' + d + ' »;',
        ans + ' μήλα', [each + ' μήλα', (tot - ans) + ' μήλα', (n * d) + ' μήλα'],
        'Πρώτα βρίσκουμε το 1 μέρος: ' + tot + ' ÷ ' + d + ' = ' + each + ' , παίρνουμε ' + n + ' μέρη: ' + each + ' × ' + n + ' = ' + ans + ' μήλα.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + ' » υπάρχουν πόσα «1/' + d + '"?',
        n + ' μήλα', [d + ' μήλα', (d - n) + ' μήλα', '1 νόμισμα'],
        'Ο αριθμητής είναι ' + n + ', που σημαίνει ότι αποτελείται από ' + n + ' μέρη του 1/' + d + ' συνολικά.', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, 'Ποιο από τα παρακάτω κλάσματα ισούται ακριβώς με «1»;',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        'Χωρίζουμε το όλο σε ' + d + ' ίσα μέρη και παίρνουμε και τα ' + d + ' μέρη, δηλαδή ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, 'Βάλε στη σειρά τα «5/' + d + ', 2/' + d + ', 8/' + d + ' » από το 【ΜΙΚΡΟΤΕΡΟ ΠΡΟΣ ΤΟ ΜΕΓΑΛΥΤΕΡΟ】 (μόνο αν είναι όλα σωστά παίρνεις βαθμό):',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        'Με ίδιο παρονομαστή συγκρίνουμε κατευθείαν τους αριθμητές: 2 < 5 < 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, 'Μια εβδομάδα έχει 7 ημέρες. Τι κλάσμα της εβδομάδας είναι οι ' + days + ' ημέρες;',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        'Το όλο είναι 7 ημέρες· αν πάρουμε ' + days + ' ημέρες, δηλαδή από τα 7 μέρη παίρνουμε τα ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, 'Σε μια ντουζίνα (12) αυγά, τα ' + k + ' είναι καφέ αυγά. Τι κλάσμα της ντουζίνας είναι τα καφέ αυγά;',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        'Μια ντουζίνα έχει 12 αυγά, άρα αποτελούν τα ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'Ο Γιώργος έσπασε πρόχειρα ένα μεγάλο μπισκότο σε δύο κομμάτια, ένα μεγάλο και ένα μικρό, και έφαγε το μικρότερο. Μπορεί να πει ότι έφαγε ακριβώς το «1/2» του μπισκότου;',
        'Όχι, γιατί δεν το «μοίρασε εξίσου» σε 2 ίσα μέρη',
        ['Ναι, γιατί το χώρισε σε 2 κομμάτια και πήρε το 1, άρα είναι 1/2', 'Ναι, αρκεί να είναι 2 κομμάτια', 'Όχι, έφαγε τα 2/1'],
        'Βασική προϋπόθεση για τα κλάσματα είναι ο «χωρισμός σε ίσα μέρη» (κάθε μέρος πρέπει να έχει ακριβώς το ίδιο μέγεθος)! Δύο άνισα κομμάτια δεν μπορούν να γραφτούν ως 1/2.',
        { mode: 'mc', trap: 'Αγνόηση της προϋπόθεσης για ίσα μέρη' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, 'Γράψε τον αριθμό « ' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4» από το 【ΜΕΓΑΛΥΤΕΡΟ ΠΡΟΣ ΤΟ ΜΙΚΡΟΤΕΡΟ】 (μόνο αν είναι όλα σωστά παίρνεις βαθμό):',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        'Όταν οι αριθμητές είναι ίσοι, όσο μικρότερος είναι ο παρονομαστής τόσο μεγαλύτερο είναι το κλάσμα: 4 < 5 < 7 < 9, άρα ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: 'Παρανόηση σε ομώνυμους αριθμητές (νόμισε ότι μεγαλύτερος παρονομαστής σημαίνει μεγαλύτερο κλάσμα)' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, 'Κοίταξε το σχήμα: τι κλάσμα του όλου σχήματος είναι το 【ΛΕΥΚΟ (άβαφο)】 μέρος; (Πρόσεξε: η ερώτηση ζητάει το άβαφο μέρος!)',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        'Το σχήμα χωρίζεται σε ' + d + ' ίσα μέρη και το άβαφο μέρος είναι ' + blank + ' μέρη, άρα είναι ' + blank + '/' + d + ' (μην απαντήσεις κατά λάθος το βαμμένο μέρος ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: 'Ερώτηση-παγίδα για το άβαφο (λευκό) μέρος' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' ήπιε το 1/2 από ένα μπουκάλι χυμό 500 mL, και ' + p[1] + ' ήπιε το 1/2 από ένα μπουκάλι χυμό 1 L. Ποιος ήπιε περισσότερο χυμό;',
        p[1] + ' ήπιε περισσότερο', ['Και οι δύο ήπιαν το ίδιο', p[0] + ' ήπιε περισσότερο', 'Δεν μπορούν να συγκριθούν'],
        'Όταν το όλο έχει διαφορετικό μέγεθος, το 1/2 του καθενός είναι διαφορετικό! ' + p[0] + ' ήπιε 250 mL και ' + p[1] + ' ήπιε 500 mL, άρα ' + p[1] + ' ήπιε περισσότερο!',
        { mode: 'mc', trap: 'Το 1/2 διαφορετικών μεγεθών δεν είναι ίσο' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Έχοντας από μία τούρτα ίδιου μεγέθους, ' + p[0] + ' έφαγε το 1/4 και ' + p[1] + ' έφαγε το 1/6. Σε ποιον 【ΠΕΡΙΣΣΕΨΕ】 περισσότερη τούρτα;',
        p[1] + ' περίσσεψε περισσότερη', [p[0] + ' περίσσεψε περισσότερη', 'Και στους δύο περίσσεψε η ίδια ποσότητα', 'Δεν μπορούν να συγκριθούν'],
        p[0] + ' έφαγε 1/4 > ' + p[1] + ' έφαγε 1/6· όσο λιγότερο τρώει κανείς, τόσο περισσότερο περισσεύει, άρα ' + p[1] + ' περίσσεψε περισσότερη!',
        { mode: 'mc', trap: 'Όσο λιγότερο φας, τόσο περισσότερο περισσεύει' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, 'Αν ισχύει «1/6 < 1/□ < 1/3», ποιοι δύο ακέραιοι αριθμοί μπορούν να μπουν στο κουτάκι □; (Μόνο αν είναι και οι δύο σωστοί παίρνεις βαθμό)',
        '4 και 5', ['2 και 3', '7 και 8', '3 και 6'],
        'Όταν οι αριθμητές είναι 1, ο παρονομαστής πρέπει να είναι ανάμεσα στο 3 και στο 6 (όσο μεγαλύτερος ο παρονομαστής, τόσο μικρότερη η αξία), άρα μπαίνουν μόνο το 4 και το 5.',
        { mode: 'mc', trap: 'Αντίστροφη διάταξη παρονομαστών σε ανισότητα με ίδιο αριθμητή' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένα κιβώτιο έχει συνολικά ' + tot + ' αχλάδια. Η μαμά χάρισε τα ' + eatenN + '/' + d + ' στους γείτονες. Πόσα αχλάδια 【ΠΕΡΙΣΣΕΨΑΝ】 μέσα στο κιβώτιο;',
        left + ' μήλα', [eaten + ' μήλα', (tot / d) + ' μήλα', (left - eatenN) + ' μήλα'],
        'Χάρισε = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' αχλάδια, περίσσεψαν = ' + tot + ' − ' + eaten + ' = ' + left + ' αχλάδια (μην απαντήσεις κατά λάθος όσα χάρισε, δηλαδή ' + eaten + ' αχλάδια!).',
        { mode: 'word', trap: 'Ζητείται το υπόλοιπο και όχι όσα δόθηκαν' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένα κουτί έχει 24 καραμέλες. ' + p[0] + ' πήρε το 1/3 του κουτιού και ' + p[1] + ' πήρε το 1/4 του κουτιού. Πόσες καραμέλες περίσσεψαν τελικά στο κουτί;',
        rem + ' κουκκίδες', [(a + b) + ' κουκκίδες', a + ' κουκκίδες', (rem + 2) + ' κουκκίδες'],
        p[0] + ' πήρε 24 ÷ 3 = 8 καραμέλες και ' + p[1] + ' πήρε 24 ÷ 4 = 6 καραμέλες, άρα περισσεύουν 24 - 8 - 6 = ' + rem + ' κουκκίδες.',
        { mode: 'word', trap: 'Αφαίρεση δύο κλασμάτων με διαφορετικούς παρονομαστές από ποσότητα' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, 'Υπολόγισε: ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        'Στην πρόσθεση ομώνυμων κλασμάτων, ο παρονομαστής μένει ίδιος και προσθέτουμε τους αριθμητές: ' + a + ' + ' + b + ' = ' + (a + b) + ', άρα παίρνουμε ' + (a + b) + '/' + d + ' (μην προσθέτεις τους παρονομαστές!).', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, 'Υπολόγισε: ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        'Ο παρονομαστής μένει ίδιος και αφαιρούμε τους αριθμητές: (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, 'Υπολόγισε: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (μετατροπή σε ακέραιο)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, 'Υπολόγισε: 1 - ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'Πρώτα γράφουμε το 1 ως ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, 'Συμπλήρωσε το κενό: ' + a + '/' + d + ' + □/' + d + ' = 1. Ποιος αριθμός πρέπει να μπει στο κουτάκι □;',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ', άρα □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, 'Υπολόγισε: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        'Ο παρονομαστής μένει ίδιος, προσθέτουμε διαδοχικά τους αριθμητές: 1 + 2 + 4 = 7, και βρίσκουμε ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, 'Υπολόγισε: ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, 'Υπολόγισε: 1 - ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        'Μετατρέπουμε το 1 σε ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, 'Υπολόγισε: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        'Υπολογίζουμε τους αριθμητές από αριστερά προς τα δεξιά: ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', άρα παίρνουμε ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'Μια πίτσα χωρίζεται σε ' + d + ' ίσα κομμάτια. ' + p[0] + ' έφαγε ' + a + '/' + d + ' της πίτσας και ' + p[1] + ' έφαγε ' + b + '/' + d + ' της πίτσας. Πόση πίτσα έφαγαν και οι δύο μαζί;',
        (a + b) + '/' + d + ' μήλα', [(a + b) + '/' + (2 * d) + ' μήλα', (d - a - b) + '/' + d + ' μήλα', Math.abs(a - b) + '/' + d + ' μήλα'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' μήλα.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, 'Ένα σχοινί έχει μήκος ' + a + '/' + d + ' μέτρα. Κόβουμε ' + b + '/' + d + ' m, πόσα μέτρα περισσεύουν;',
        (a - b) + '/' + d + ' m', [(a + b) + '/' + d + ' m', b + '/' + d + ' m', (d - a + b) + '/' + d + ' m'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' m.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, 'Ποια από τις παρακάτω πράξεις δίνει αποτέλεσμα ακριβώς «1»;',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1· στις άλλες τρεις περιπτώσεις το άθροισμα των αριθμητών δεν ισούται με τον παρονομαστή.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'Ο Κώστας υπολόγισε « ' + a + '/' + d + ' + ' + b + '/' + d + ' » και έγραψε απάντηση « ' + (a + b) + '/' + (2 * d) + ' ». Πού έκανε λάθος; Ποια είναι η σωστή απάντηση;',
        'Στην πρόσθεση ομώνυμων κλασμάτων δεν προσθέτουμε τους παρονομαστές· η σωστή απάντηση είναι ' + (a + b) + '/' + d,
        ['Υπολόγισε σωστά, η απάντηση είναι όντως ' + (a + b) + '/' + (2 * d), 'Δεν πρέπει να προσθέτουμε τους αριθμητές· η σωστή απάντηση είναι ' + a + '/' + (2 * d), 'Η σωστή απάντηση είναι 1'],
        'Η πρόσθεση ομώνυμων κλασμάτων σημαίνει «τα ίσα μέρη (παρονομαστής) μένουν ίδια, προσθέτουμε μόνο τα μέρη που παίρνουμε (αριθμητές)», άρα είναι ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: 'Λάθος πρόσθεση παρονομαστών στην πρόσθεση/αφαίρεση ομώνυμων κλασμάτων' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'Από μια τούρτα, ' + p[0] + ' έφαγε ' + a + '/' + d + ' της πίτσας και ' + p[1] + ' έφαγε ' + b + '/' + d + ' της τούρτας. Τι κλάσμα της τούρτας 【ΠΕΡΙΣΣΕΨΕ】;',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        'Και οι δύο μαζί έφαγαν ' + (a + b) + '/' + d + ', άρα περίσσεψε 1 - ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' (μην απαντήσεις κατά λάθος πόσο έφαγαν μαζί!).',
        { mode: 'fill', trap: 'Ερώτηση-παγίδα για το υπόλοιπο κλάσμα αφού φαγώθηκε μέρος' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, 'Υπολόγισε: ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        'Όταν αφαιρούμε δύο ίσους αριθμούς παίρνουμε πάντα 0 (0/' + d + ' = 0)。', { mode: 'mc', trap: 'Λάθος αναγραφή 1 ή 0/0 στην αφαίρεση ίσων κλασμάτων' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, 'Υπολόγισε: 1 - (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'Πρώτα υπολογίζουμε μέσα στην παρένθεση ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ', και μετά αφαιρούμε από το 1 (' + d + '/' + d + ') για να βρούμε ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'Μη αλλαγή προσήμου κατά την απαλοιφή παρένθεσης με μείον' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, 'Συμπλήρωσε το κενό: ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        'Αφαιρούμε τους αριθμητές: ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Εύρεση άγνωστου αφαιρετέου στην αφαίρεση κλασμάτων' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, 'Η κόκκινη χάρτινη λωρίδα έχει μήκος ' + a + '/' + d + ' m και είναι «μακρύτερη» από την κίτρινη λωρίδα κατά ' + diff + '/' + d + ' m. Πόσα μέτρα μήκος έχει η κίτρινη λωρίδα;',
        b + '/' + d + ' m', ['1 m', (a + diff) + '/' + d + ' m', (d - b) + '/' + d + ' m'],
        'Η κόκκινη λωρίδα είναι μακρύτερη, άρα η κίτρινη είναι κοντύτερη· κάνουμε αφαίρεση: ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' m.',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση (βλέπει «μακρύτερη» και πρέπει να αφαιρέσει)' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Από τους μαθητές της τάξης, όσοι πηγαίνουν στο σχολείο με τα πόδια αποτελούν το ' + w + '/' + d + ', όσοι πηγαίνουν με λεωφορείο το ' + bus + '/' + d + ', και οι υπόλοιποι πηγαίνουν όλοι με το μετρό. Τι κλάσμα της τάξης πηγαίνει με το μετρό; (Να γραφτεί παράσταση με παρενθέσεις)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        'Παράσταση: 1 - (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'Θεωρούμε όλη την τάξη ως 1 ακέραιο και αφαιρούμε με παρενθέσεις' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένα παγούρι είχε αρχικά ' + start + '/' + d + ' L νερό, στη γυμναστική ήπιαν ' + drink + '/' + d + ' L και στο διάλειμμα πρόσθεσαν ' + add + '/' + d + ' L. Πόσα λίτρα νερό έχει τώρα το παγούρι; Πόσα λίτρα λείπουν για να γεμίσει στο 1 L;',
        'Τώρα έχει ' + ans + '/' + d + ' L, λείπουν ' + (d - ans) + '/' + d + ' L',
        ['Τώρα έχει ' + (start - drink) + '/' + d + ' L, λείπουν ' + (d - start + drink) + '/' + d + ' L',
         'Τώρα έχει 1 L, λείπουν 0 L',
         'Τώρα έχει ' + (ans - 1) + '/' + d + ' L, λείπουν ' + (d - ans + 1) + '/' + d + ' L'],
        'Τώρα = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' L· μέχρι το 1 L λείπουν 1 - ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' L.',
        { mode: 'word', trap: 'Διπλή ερώτηση: πρόσθεση/αφαίρεση κλασμάτων και συμπλήρωση στο 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, 'Δες τον χάρακα της εικόνας. Πόσα χιλιοστά (mm) είναι το μήκος της γόμας;',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        'Από το 0 cm φτάνει μέχρι τα ' + Math.floor(mm / 10) + ' cm και ' + (mm % 10) + ' μικρά διαστήματα, δηλαδή ' + mm + ' mm (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, 'γόμα') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' εκατοστά (cm) σε πόσα χιλιοστά (mm) ισούνται;',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 cm = 10 mm, άρα ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' cm και ' + mm + ' mm» σε πόσα mm ισούνται;',
        tot + ' mm', [(cm * 100 + mm) + ' mm', (cm + mm) + ' mm', (tot + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm, συν ' + mm + ' mm = ' + tot + ' mm.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' mm σε πόσα cm και πόσα mm ισούνται;',
        cm + ' cm και ' + mm + ' mm', [mm + ' cm και ' + cm + ' mm', (cm + 1) + ' cm και ' + mm + ' mm', '0 cm ' + tot + ' mm'],
        tot + ' ÷ 10 = ' + cm + ' cm και μένουν ' + mm + ' mm.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' χιλιόμετρα (km) σε πόσα μέτρα (m) ισούνται;',
        (km * 1000) + ' m', [(km * 100) + ' m', (km * 10) + ' m', (km * 10000) + ' m'],
        '1 km = 1 000 m, άρα ' + km + ' km = ' + (km * 1000) + ' m.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' km ' + m + ' m» σε πόσα m ισούνται;',
        tot + ' m', [(km * 100 + m) + ' m', (km + m) + ' m', (tot + 100) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, συν ' + m + ' m = ' + tot + ' m.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' m σε πόσα km και πόσα m ισούνται;',
        km + ' km ' + m + ' m', [(km * 10) + ' km ' + m + ' m', km + ' km ' + (m / 10) + ' m', (km + 1) + ' km ' + m + ' m'],
        'Κάθε 1 000 m είναι 1 km, άρα ' + tot + ' m = ' + km + ' km ' + m + ' m.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['το πάχος ενός κέρματος του 1 €', 'χιλιοστά (mm)', 'εκατοστά (cm)', 'μέτρα (m)', 'χιλιόμετρα (km)'],
        ['το μήκος μιας υποθαλάσσιας σήραγγας', 'χιλιόμετρα (km)', 'εκατοστά (cm)', 'χιλιοστά (mm)', 'δεκατόμετρα (dm)'],
        ['το πάχος ενός βιβλίου Μαθηματικών', 'χιλιοστά (mm)', 'μέτρα (m)', 'χιλιόμετρα (km)', 'λίτρα (L)'],
        ['η συνολική απόσταση ενός μαραθωνίου', 'χιλιόμετρα (km)', 'χιλιοστά (mm)', 'εκατοστά (cm)', 'γραμμάρια (g)']
      ]);
      return H.mkQ(1, 'Για να μετρήσουμε « ' + pack[0] + ' », ποια μονάδα μήκους είναι η πιο κατάλληλη;',
        pack[1], [pack[2], pack[3], pack[4]],
        'Για πολύ λεπτά/μικρά αντικείμενα χρησιμοποιούμε χιλιοστά (mm)· για μεγάλες αποστάσεις / σήραγγες / μαραθώνιο χρησιμοποιούμε χιλιόμετρα (km).', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' m σε πόσα mm ισούνται;',
        (m * 1000) + ' mm', [(m * 100) + ' mm', (m * 10) + ' mm', (m * 10000) + ' mm'],
        '1 m = 100 cm = 1 000 mm, άρα ' + m + ' m = ' + (m * 1000) + ' mm.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'Ένας στίβος γηπέδου έχει περίμετρο 400 m. Για να τρέξουμε ' + km + ' km, πόσους γύρους πρέπει να κάνουμε;',
        laps + ' γύροι', [(laps * 2) + ' γύροι', (laps - 1) + ' γύροι', (km * 4) + ' γύροι'],
        km + ' km = ' + (km * 1000) + ' m· ' + (km * 1000) + ' ÷ 400 = ' + laps + ' γύροι.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, 'Μια κόκκινη κορδέλα έχει μήκος ' + a + ' mm και μια μπλε κορδέλα έχει μήκος ' + b + ' mm. Πόσα mm είναι το συνολικό μήκος των δύο;',
        (a + b) + ' mm', [(a - b) + ' mm', (a + b) * 10 + ' mm', (a + b + 10) + ' mm'],
        a + ' + ' + b + ' = ' + (a + b) + ' mm.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, 'Πόσα μέτρα (m) είναι «μισό χιλιόμετρο»;',
        '500 m', ['50 m', '5 000 m', '100 m'],
        '1 km = 1 000 m, μισό km = 1 000 ÷ 2 = 500 m.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, 'Δες την εικόνα: ο συνδετήρας δεν ξεκινά από το 0 cm! Η μέτρηση ξεκινά από τα 2 cm. Ποιο είναι το πραγματικό του μήκος σε χιλιοστά (mm);',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        'Πρέπει να αφαιρέσουμε την ένδειξη αρχής από την ένδειξη τέλους: ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (μην διαβάζεις κατευθείαν την ένδειξη τέλους ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'συνδετήρας'), trap: 'Μέτρηση χωρίς αφαίρεση της αρχικής ένδειξης στον χάρακα' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' km ' + m + ' m» σε πόσα m ισούνται; (Προσοχή στο 0 των εκατοντάδων!)',
        tot + ' m', [(km * 100 + m) + ' m', (km * 1000 + m * 10) + ' m', (km + m) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, συν ' + m + ' m = ' + tot + ' m (όχι ' + (km * 100 + m) + ' m!).',
        { mode: 'fill', trap: 'Παράλειψη του 0 των εκατοντάδων στη μετατροπή km σε m' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, 'Βάλε σε σειρά από το 【μικρότερο στο μεγαλύτερο】 τα «800 mm, 2 m, 150 cm, 1 km» (βαθμολογείται μόνο αν είναι όλα σωστά):',
        '800 mm < 150 cm < 2 m < 1 km',
        ['150 cm < 800 mm < 2 m < 1 km', '2 m < 150 cm < 800 mm < 1 km', '1 km < 2 m < 150 cm < 800 mm'],
        'Μετατρέπουμε όλα σε cm για σύγκριση: 800 mm = 80 cm < 150 cm < 2 m = 200 cm < 1 km = 100 000 cm.',
        { mode: 'mc', trap: 'Στη διάταξη μεικτών μονάδων μήκους μην κοιτάς μόνο τους αριθμούς' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'Ένα μολύβι είχε αρχικό μήκος ' + cm + ' cm. Αφού χρησιμοποιήθηκαν ' + mm + ' mm, πόσα «mm» απομένουν;',
        ans + ' mm', [(cm - mm > 0 ? cm - mm : mm - cm) + ' mm', (cm * 100 - mm) + ' mm', (ans + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm· ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' mm.',
        { mode: 'fill', trap: 'Απευθείας αφαίρεση cm και mm χωρίς μετατροπή στην ίδια μονάδα' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, 'Σύγκρινε το « ' + km + ' km ' + m + ' m» και « ' + v2 + ' m», ποιο είναι μεγαλύτερο; Πόσα m διαφέρουν;',
        v2 + ' m είναι μεγαλύτερο, διαφορά ' + (v2 - v1) + ' m',
        ['Έχουν το ίδιο μήκος', km + ' km ' + m + ' m είναι μεγαλύτερο, διαφορά ' + (v2 - v1) + ' m', v2 + ' m είναι μεγαλύτερο, διαφορά ' + m + ' m'],
        km + ' km ' + m + ' m = ' + v1 + ' m, από το ' + v2 + ' m είναι μικρότερο κατά ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' m!',
        { mode: 'mc', trap: 'Λάθος μετατροπή του 3 km 80 m σε 3800 m' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'Κάθε κόμικ έχει πάχος ' + mm + ' mm. Αν στοιβάξουμε ' + n + ' ίδια κόμικ το ένα πάνω στο άλλο, πόσα «cm» είναι το συνολικό πάχος;',
        totCm + ' εκατοστά', [totMm + ' εκατοστά', (totMm * 10) + ' εκατοστά', (totCm + 1) + ' εκατοστά'],
        'Συνολικό πάχος = ' + mm + ' × ' + n + ' = ' + totMm + ' mm = ' + totCm + ' cm (προσοχή, η ερώτηση ζητά cm!).',
        { mode: 'fill', trap: 'Παράλειψη μετατροπής του αποτελέσματος από mm σε cm' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένα μονοπάτι πεζοπορίας έχει συνολικό μήκος ' + targetKm + ' km. Ο Γιώργος έχει περπατήσει ήδη ' + walked + ' m. Πόσα m ακόμα πρέπει να περπατήσει για να φτάσει στο τέλος;',
        rem + ' m', [(walked - targetKm) + ' m', (rem + 1000) + ' m', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' m'],
        targetKm + ' km = ' + (targetKm * 1000) + ' m· λείπουν ακόμα ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' m.',
        { mode: 'word', trap: 'Μετατροπή km σε m και αφαίρεση με δανεικό' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Κολλάμε δύο χάρτινες λωρίδες μήκους ' + len + ' mm η καθεμία σε μία μεγάλη λωρίδα, με επικάλυψη στο σημείο ένωσης ' + ov + ' mm. Πόσα mm είναι το συνολικό μήκος της λωρίδας;',
        ans + ' mm', [(len * 2) + ' mm', (len * 2 + ov) + ' mm', (len * 2 - 2 * ov) + ' mm'],
        'Οριζόντια παράσταση: ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' mm (η επικάλυψη αφαιρείται μόνο 1 φορά!).',
        { mode: 'word', trap: 'Στην ένωση με επικάλυψη αφαιρούμε 1 φορά το μήκος επικάλυψης' });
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
      return H.mkQ(1, 'Μετάτρεψε το «(μ.μ.) ' + h + ':' + pad2(m) + ' » σε 24ωρη μορφή (βαθμολογείται μόνο αν είναι όλα σωστά):',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), 'απόγευμα ' + ans],
        'Στις απογευματινές ώρες (μ.μ.) προσθέτουμε 12 στην ώρα και αφαιρούμε το «μ.μ.»: ' + h + ' + 12 = ' + (h + 12) + ', άρα παίρνουμε ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, 'Μετάτρεψε το «(π.μ.) ' + h + ':' + pad2(m) + ' » σε 24ωρη μορφή (βαθμολογείται μόνο αν είναι όλα σωστά):',
        ans, [pad2(h + 12) + ':' + pad2(m), 'πρωί ' + ans, h + ':' + pad2(m) + '0'],
        'Για τις ώρες 1 έως 11 π.μ. κρατάμε την ώρα ίδια (με 0 μπροστά αν είναι μονοψήφια) και αφαιρούμε το «π.μ.», γράφοντας ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, 'Δες το ψηφιακό ρολόι 24ωρης μορφής στην εικόνα και γράψε την ώρα σε 12ωρη μορφή (με π.μ./μ.μ., βαθμολογείται μόνο αν είναι όλα σωστά):',
        'απόγευμα ' + h12 + ':' + pad2(m),
        ['πρωί ' + h12 + ':' + pad2(m), 'απόγευμα ' + h24 + ':' + pad2(m), 'απόγευμα ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' > 12, αφαιρούμε 12 και έχουμε μ.μ. ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' λεπτά σε πόσα δευτερόλεπτα ισούνται;',
        (min * 60) + ' δευτερόλεπτα', [(min * 100) + ' δευτερόλεπτα', (min * 10) + ' δευτερόλεπτα', (min + 60) + ' δευτερόλεπτα'],
        '1 λεπτό = 60 δευτερόλεπτα, άρα ' + min + ' × 60 = ' + (min * 60) + ' δευτερόλεπτα.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' λεπτά και ' + sec + ' δευτερόλεπτα» πόσα δευτερόλεπτα είναι συνολικά;',
        tot + ' δευτερόλεπτα', [(min * 100 + sec) + ' δευτερόλεπτα', (min + sec) + ' δευτερόλεπτα', (tot + 60) + ' δευτερόλεπτα'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' δευτερόλεπτα.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' δευτερόλεπτα σε πόσα λεπτά και πόσα δευτερόλεπτα ισούνται;',
        min + ' λεπτά και ' + sec + ' δευτερόλεπτα', [(min - 1) + ' λεπτά και ' + (sec + 60) + ' δευτερόλεπτα', (min + 1) + ' λεπτά και ' + sec + ' δευτερόλεπτα', '1 λεπτό ' + (tot - 100) + ' δευτερόλεπτα'],
        tot + ' ÷ 60 = ' + min + ' λεπτά και μένουν ' + sec + ' δευτερόλεπτα.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, 'Ο δευτερολεπτοδείκτης στο ρολόι μετακινείται δεξιόστροφα από τον αριθμό 12 στον αριθμό ' + big + '. Πόσα δευτερόλεπτα πέρασαν συνολικά;',
        (big * 5) + ' δευτερόλεπτα', [big + ' δευτερόλεπτα', (big * 10) + ' δευτερόλεπτα', (big * 60) + ' δευτερόλεπτα'],
        'Κάθε μεγάλο διάστημα στον δευτερολεπτοδείκτη είναι 5 δευτερόλεπτα, άρα για ' + big + ' μεγάλα διαστήματα = ' + big + ' × 5 = ' + (big * 5) + ' δευτερόλεπτα.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, 'Μια ταινία ξεκινά στις ' + pad2(h1) + ':' + pad2(m1) + ' και τελειώνει στις ' + pad2(h2) + ':' + pad2(m2) + ' . Πόση ώρα διαρκεί η ταινία;',
        dh + ' ώρες και ' + dm + ' λεπτά', [(dh + 1) + ' ώρες και ' + dm + ' λεπτά', dh + ' ώρες και ' + (dm + 15) + ' λεπτά', (dh - 1) + ' ώρες και ' + dm + ' λεπτά'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' ώρες και ' + dm + ' λεπτά.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'Μια συναυλία αρχίζει στις ' + pad2(h1) + ':' + pad2(m1) + ' και διαρκεί ' + dh + ' ώρες και ' + dm + ' λεπτά. Τι ώρα τελειώνει η συναυλία; (Απάντησε σε 24ωρη μορφή)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        'Προσθέτουμε ώρες με ώρες, λεπτά με λεπτά: ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['τρέξιμο 100 m', 'δευτερόλεπτα', 'λεπτά', 'ώρες', 'ημέρες'],
        ['ένα παλαμάκι', 'δευτερόλεπτα', 'λεπτά', 'ώρες', 'εβδομάδες'],
        ['ένα μάθημα Μαθηματικών', 'λεπτά', 'δευτερόλεπτα', 'ώρες', 'ημέρες']
      ]);
      return H.mkQ(1, 'Για να μετρήσουμε « ' + pack[0] + ' », ποια μονάδα χρόνου είναι η πιο κατάλληλη;',
        pack[1], [pack[2], pack[3], pack[4]],
        'Για πολύ σύντομες κινήσεις ή αγώνα ταχύτητας χρησιμοποιούμε «δευτερόλεπτα»· για ένα μάθημα (~35 λεπτά) χρησιμοποιούμε «λεπτά».', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, 'Την ίδια ημέρα, ποια από τις παρακάτω ώρες είναι η πιο «νωρίς»;',
        '08:45', ['13:10', '09:05', '18:00'],
        'Στην 24ωρη μορφή συγκρίνουμε κατευθείαν τους αριθμούς· το 08:45 είναι το μικρότερο, άρα το πιο νωρίς.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, 'Όταν ο ωροδείκτης κάνει «2 πλήρεις στροφές» στο ρολόι, πόσος χρόνος περνά ακριβώς;',
        '1 ημέρα (24 ώρες)', ['12 ώρες', '2 ώρες', '60 λεπτά'],
        '1 στροφή του ωροδείκτη είναι 12 ώρες, άρα 2 στροφές = 24 ώρες = 1 ημέρα.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, 'Μετέτρεψε το μεταμεσονύκτιο «π.μ. 12: ' + pad2(m) + ' » σε 24ωρη μορφή (πρέπει να είναι όλα σωστά, προσοχή στα μεσάνυχτα!):',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        'Τα μεσάνυχτα (12 η ώρα) είναι η αρχή της ημέρας και σε 24ωρη μορφή γράφονται «00»! Άρα π.μ. 12: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' είναι μεσημέρι!).',
        { mode: 'mc', trap: 'Μετατροπή μεσάνυκτων 12 π.μ. σε 00 σε 24ωρη μορφή' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, 'Μετέτρεψε το μεσημεριανό «μ.μ. 12: ' + pad2(m) + ' » σε 24ωρη μορφή (βαθμολογείται μόνο αν είναι όλα σωστά):',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), 'μ.μ. 12: ' + pad2(m)],
        'Από τις 12:00 έως τις 12:59 το μεσημέρι, στην 24ωρη μορφή παραμένει «12» χωρίς να προσθέσουμε 12, δηλαδή 12: ' + pad2(m) + ' (δεν υπάρχει 24: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: 'Λάθος πρόσθεση του 12 στις 12 μ.μ. ώστε να γίνει 24' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, 'Κοίταξε το ψηφιακό ρολόι στην εικόνα και γράψε αυτή την ώρα σε 12ωρη μορφή (πρέπει να είναι όλα σωστά):',
        'π.μ. 12: ' + pad2(m), ['μ.μ. 12: ' + pad2(m), 'π.μ. 00: ' + pad2(m), 'βράδυ 00: ' + pad2(m)],
        '00:' + pad2(m) + ' είναι αμέσως μετά τα μεσάνυχτα και σε 12ωρη μορφή γράφεται «π.μ. 12: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: 'Μετατροπή του 00:XX σε 12ωρη μορφή ως 12:XX π.μ.' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, 'Η έκθεση είναι ανοιχτή από «π.μ. ' + h1 + ':30» έως «μ.μ. ' + h2 + ':30». Πόσες ώρες συνολικά είναι ανοιχτή;',
        diffH + ' ώρες', [Math.abs(h1 - h2) + ' ώρες', (diffH - 1) + ' ώρες', (diffH + 1) + ' ώρες'],
        'Μετατρέπουμε πρώτα σε 24ωρη μορφή: π.μ. ' + h1 + ':30 = ' + pad2(h1) + ':30, μ.μ. ' + h2 + ':30 = ' + (h2 + 12) + ':30· αφαιρώντας βρίσκουμε ' + diffH + ' ώρες (μην χρησιμοποιείς ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Λήθη μετατροπής σε 24ωρη μορφή όταν το διάστημα περνά το μεσημέρι' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, 'Ένας διαγωνισμός μαθηματικών ξεκίνησε στις 14:45 και τελείωσε στις 16:20. Πόση ώρα διήρκεσε; (Προσοχή: 1 ώρα = 60 λεπτά!)',
        '1 ώρα και 35 λεπτά', ['2 ώρες και 25 λεπτά', '1 ώρα και 75 λεπτά', '1 ώρα και 25 λεπτά'],
        'Από τα 20 λεπτά δεν μπορούν να αφαιρεθούν 45 λεπτά, οπότε δανειζόμαστε 1 ώρα = 60 λεπτά: 15:80 - 14:45 = 1 ώρα και 35 λεπτά (δεν δανειζόμαστε 100!).',
        { mode: 'mc', trap: 'Λάθος δανεισμός με βάση το 100 αντί για το 60 στον χρόνο' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Σε αγώνα δρόμου 400 m, ' + p[0] + ' έκανε 1 λεπτό και 15 δευτερόλεπτα, ενώ ' + p[1] + ' έκανε 80 δευτερόλεπτα. Ποιος έτρεξε πιο γρήγορα; Κατά πόσα δευτερόλεπτα;',
        p[0] + ' έτρεξε πιο γρήγορα, κατά 5 δευτερόλεπτα', [p[1] + ' έτρεξε πιο γρήγορα, κατά 5 δευτερόλεπτα', p[0] + ' έτρεξε πιο γρήγορα, κατά 35 δευτερόλεπτα', 'Και οι δύο έχουν την ίδια ταχύτητα'],
        '1 λεπτό και 15 δευτερόλεπτα = 60 + 15 = 75 δευτερόλεπτα < 80 δευτερόλεπτα· όσο λιγότερος χρόνος τόσο πιο γρήγορα, άρα ' + p[0] + ' έτρεξε πιο γρήγορα κατά 80 - 75 = 5 δευτερόλεπτα!',
        { mode: 'mc', trap: 'Μετατροπή λεπτών σε δευτερόλεπτα και σύγκριση ταχύτητας (μικρότερος χρόνος = πιο γρήγορα)' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(Πρόβλημα) Μια θεατρική παράσταση διήρκεσε 1 ώρα και 45 λεπτά και τελείωσε στις 20:15. Τι ώρα ξεκίνησε; (Απάντησε σε 24ωρη μορφή)',
        '18:30', ['19:30', '18:70', '22:00'],
        'Από τις 20:15 δανειζόμαστε 1 ώρα και γίνεται 19:75· αφαιρούμε 1 ώρα και 45 λεπτά = ξεκίνησε στις 18:30.',
        { mode: 'word', trap: 'Εύρεση ώρας έναρξης αντίστροφα με δανεισμό βάσης 60' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(Πρόβλημα) Ο Νίκος πήγε για ύπνο στις 22:30 το βράδυ και ξύπνησε στις 06:15 το επόμενο πρωί. Πόση ώρα κοιμήθηκε συνολικά;',
        '7 ώρες και 45 λεπτά', ['8 ώρες και 15 λεπτά', '16 ώρες και 15 λεπτά', '8 ώρες και 45 λεπτά'],
        'Υπολογισμός κατά τμήματα: από 22:30 έως 24:00 (μεσάνυχτα) = 1 ώρα και 30 λεπτά· συν από 00:00 έως 06:15 = 6 ώρες και 15 λεπτά· σύνολο 7 ώρες και 45 λεπτά!',
        { mode: 'word', trap: 'Υπολογισμός διάρκειας που διασχίζει τα μεσάνυχτα κατά τμήματα' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, 'Κοίταξε το δοχείο μέτρησης στην εικόνα. Πόσα χιλιοστόλιτρα (mL) νερού περιέχει;',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        'Η στάθμη του υγρού βρίσκεται ακριβώς στην ένδειξη ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' λίτρα (L) σε πόσα χιλιοστόλιτρα (mL) ισούνται;',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 L = 1 000 mL, άρα ' + L + ' L = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' L και ' + ml + ' mL» σε πόσα mL ισούνται;',
        tot + ' χιλιοστόλιτρα', [(L * 100 + ml) + ' χιλιοστόλιτρα', (L + ml) + ' χιλιοστόλιτρα', (tot + 100) + ' χιλιοστόλιτρα'],
        L + ' L = ' + (L * 1000) + ' χιλιοστόλιτρα, συν ' + ml + ' χιλιοστόλιτρα = ' + tot + ' χιλιοστόλιτρα.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL σε πόσα λίτρα και πόσα χιλιοστόλιτρα ισούνται;',
        L + ' L και ' + ml + ' χιλιοστόλιτρα', [(L * 10) + ' L και ' + ml + ' χιλιοστόλιτρα', L + ' L και ' + (ml / 10) + ' χιλιοστόλιτρα', (L + 1) + ' L και ' + ml + ' χιλιοστόλιτρα'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' L και ' + ml + ' χιλιοστόλιτρα.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['Ένα κουτάκι παγωμένο τσάι λεμόνι (250 μονάδες)', 'χιλιοστόλιτρα (mL)', 'λίτρα (L)', 'γραμμάρια (g)', 'χιλιοστά (mm)'],
        ['Η ποσότητα νερού σε ένα ενυδρείο (40 μονάδες)', 'λίτρα (L)', 'χιλιοστόλιτρα (mL)', 'κιλά (kg)', 'μέτρα (m)'],
        ['Ένα μπουκαλάκι κολλύριο (15 μονάδες)', 'χιλιοστόλιτρα (mL)', 'λίτρα (L)', 'εκατοστά (cm)', 'κιλά (kg)'],
        ['Η χωρητικότητα μιας μπανιέρας (180 μονάδες)', 'λίτρα (L)', 'χιλιοστόλιτρα (mL)', 'χιλιόμετρα (km)', 'χιλιοστά (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », ποια μονάδα χωρητικότητας ταιριάζει καλύτερα στις παρενθέσεις;',
        pack[1], [pack[2], pack[3], pack[4]],
        'Για μικρά κουτάκια ποτών και φάρμακα χρησιμοποιούμε χιλιοστόλιτρα (mL)· για ενυδρεία, κουβάδες και μπανιέρες χρησιμοποιούμε λίτρα (L).', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, 'Κοίταξε το δοχείο μέτρησης των 500 mL στην εικόνα. Πόσα χιλιοστόλιτρα υγρού περιέχει;',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        'Η στάθμη του υγρού δείχνει ακριβώς ' + val + ' mL.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, 'Πόσα ποτήρια χωρητικότητας ' + cup + ' χιλιοστόλιτρων γεμίζει ακριβώς 1 λίτρο φρέσκο γάλα;',
        cnt + ' μήλα', [(cnt * 2) + ' μήλα', (cnt + 1) + ' μήλα', '10 αριθμοί'],
        '1 λίτρο = 1 000 χιλιοστόλιτρα· 1 000 ÷ ' + cup + ' = ' + cnt + ' μήλα.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'Κάθε κουτάκι αναψυκτικό περιέχει ' + each + ' mL. Αν αγοράσουμε ' + n + ' κουτάκια, πόσα mL αναψυκτικού θα έχουμε συνολικά;',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, 'Το δοχείο μέτρησης περιείχε αρχικά ' + a + ' χιλιοστόλιτρα νερό. Πόσα χιλιοστόλιτρα νερό πρέπει να προσθέσουμε ακόμα για να γίνει ακριβώς 1 λίτρο;',
        need + ' χιλιοστόλιτρα', [(100 - a > 0 ? 100 - a : need + 100) + ' χιλιοστόλιτρα', (need - 100) + ' χιλιοστόλιτρα', (1000 + a) + ' χιλιοστόλιτρα'],
        '1 λίτρο = 1 000 χιλιοστόλιτρα· 1 000 - ' + a + ' = ' + need + ' χιλιοστόλιτρα.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'Το δοχείο Α έχει χωρητικότητα 2 500 χιλιοστόλιτρα και το δοχείο Β έχει χωρητικότητα 3 λίτρα. Ποιο δοχείο έχει μεγαλύτερη χωρητικότητα και κατά πόσα χιλιοστόλιτρα;',
        'Το δοχείο Β είναι μεγαλύτερο, κατά 500 χιλιοστόλιτρα', ['Το δοχείο Α είναι μεγαλύτερο, κατά 500 χιλιοστόλιτρα', 'Και τα δύο έχουν την ίδια χωρητικότητα', 'Το δοχείο Β είναι μεγαλύτερο, κατά 1 500 χιλιοστόλιτρα'],
        '3 λίτρα = 3 000 χιλιοστόλιτρα > 2 500 χιλιοστόλιτρα, διαφορά 3 000 - 2 500 = 500 χιλιοστόλιτρα.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, '«Μισό λίτρο» χυμός σε πόσα χιλιοστόλιτρα ισούται;',
        '500 χιλιοστόλιτρα', ['50 χιλιοστόλιτρα', '5 χιλιοστόλιτρα', '250 χιλιοστόλιτρα'],
        '1 λίτρο = 1 000 χιλιοστόλιτρα, μισό λίτρο = 1 000 ÷ 2 = 500 χιλιοστόλιτρα.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, 'Όταν αδειάσουμε 500 mL νερό σε ένα άδειο μπουκάλι, αυτό γεμίζει ακριβώς. Αν ρίξουμε όλο αυτό το νερό σε μια μεγάλη λεκάνη, η λεκάνη γεμίζει μόνο μέχρι τη μέση. Ποια είναι η [χωρητικότητα] της μεγάλης λεκάνης;',
        '1 λίτρο (1 000 mL)', ['500 mL', '250 mL', '2 λίτρα'],
        'Τα 500 mL είναι μόνο το μισό της λεκάνης, άρα όταν γεμίσει χωράει 500 × 2 = 1 000 mL = 1 λίτρο!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, 'Κοίταξε το δοχείο μέτρησης στην εικόνα (κάθε μεγάλη διαίρεση αντιστοιχεί σε 200 mL). Η στάθμη του νερού βρίσκεται ακριβώς στη μέση ανάμεσα σε δύο γραμμές. Πόσα mL νερού υπάρχουν μέσα;',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        'Κάθε μεγάλη διαίρεση αντιστοιχεί σε 200 mL και η μισή σε 100 mL, άρα η στάθμη δείχνει ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: 'Ανάγνωση μισής διαίρεσης σε δοχείο μέτρησης (το μισό του 200 είναι 100)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' L και ' + ml + ' χιλιοστόλιτρα» σε πόσα χιλιοστόλιτρα ισούνται; (Προσοχή στο 0 στις εκατοντάδες!)',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL, συν ' + ml + ' mL = ' + tot + ' mL (όχι ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'Παράλειψη του 0 στις εκατοντάδες κατά τη μετατροπή λίτρων σε χιλιοστόλιτρα' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'Ένα μπιτόνι μεταλλικό νερό είχε αρχικά ' + L + ' λίτρα. Αφού χύσαμε ' + drink + ' χιλιοστόλιτρα, πόσα χιλιοστόλιτρα έμειναν μέσα;',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' L = ' + (L * 1000) + ' χιλιοστόλιτρα· ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'Αφαίρεση χιλιοστόλιτρων από λίτρα με μετατροπή και δανεισμό χιλιάδων' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, 'Κοίταξε το δοχείο μέτρησης των 500 mL (κάθε μεγάλη διαίρεση 100 mL). Τώρα περιέχει ' + val + ' mL νερό. Πόσα mL [πρέπει να προστεθούν ακόμα] για να γεμίσει ακριβώς μέχρι τα 500 mL;',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL (πρόσεξε ότι η μέγιστη ένδειξη είναι 500 mL, όχι 1 L!).',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: 'Λάθος θεώρηση του δοχείου 500 mL ως 1 L' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'Η μαμά θέλει να μοιράσει 1 λίτρο σούπα σε μπολ χωρητικότητας 300 χιλιοστόλιτρων το καθένα. Πόσα μπολ το λιγότερο χρειάζεται για να χωρέσει όλη η σούπα;',
        '4 αριθμοί', ['3 ημέρες', '5 αριθμοί', '10 αριθμοί'],
        '1 000 ÷ 300 = 3 (μπολ) με υπόλοιπο 100 mL· τα υπόλοιπα 100 mL χρειάζονται ακόμα 1 μπολ (στρογγυλοποίηση προς τα πάνω), άρα χρειάζονται 4 μπολ!',
        { mode: 'fill', trap: 'Μοίρασμα χωρητικότητας με στρογγυλοποίηση προς τα πάνω λόγω υπολοίπου' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, 'Βάλε σε σειρά από το [μεγαλύτερο στο μικρότερο] τα «1 λίτρο 80 χιλιοστόλιτρα, 1 800 χιλιοστόλιτρα, 2 λίτρα, 950 χιλιοστόλιτρα» (πρέπει να είναι όλα σωστά):',
        '2 λίτρα > 1 800 χιλιοστόλιτρα > 1 λίτρο 80 χιλιοστόλιτρα > 950 χιλιοστόλιτρα',
        ['2 λίτρα > 1 λίτρο 80 χιλιοστόλιτρα > 1 800 χιλιοστόλιτρα > 950 χιλιοστόλιτρα', '1 800 χιλιοστόλιτρα > 950 χιλιοστόλιτρα > 2 λίτρα > 1 λίτρο 80 χιλιοστόλιτρα', '950 χιλιοστόλιτρα > 1 λίτρο 80 χιλιοστόλιτρα > 1 800 χιλιοστόλιτρα > 2 λίτρα'],
        'Μετατροπή όλων σε χιλιοστόλιτρα: 2 000 mL > 1 800 mL > 1 080 mL > 950 mL.',
        { mode: 'mc', trap: 'Το 1 λίτρο 80 χιλιοστόλιτρα (1 080 mL) είναι μικρότερο από 1 800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Η μαμά ανέμειξε 1 λίτρο χυμό πορτοκάλι και ' + apple + ' χιλιοστόλιτρα χυμό μήλο για να φτιάξει φρουτοποτό, και το μοίρασε σε ' + n + ' παιδιά. Κάθε παιδί ήπιε ' + cup + ' χιλιοστόλιτρα. Πόσα χιλιοστόλιτρα φρουτοποτό περίσσεψαν;',
        rem + ' χιλιοστόλιτρα', [(cup * n) + ' χιλιοστόλιτρα', tot + ' χιλιοστόλιτρα', (rem + 250) + ' χιλιοστόλιτρα'],
        'Συνολική ποσότητα = 1 000 + ' + apple + ' = ' + tot + ' mL· καταναλώθηκαν ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL· περίσσεψαν ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' χιλιοστόλιτρα.',
        { mode: 'word', trap: 'Μετατροπή λίτρων σε χιλιοστόλιτρα, πρόσθεση, πολλαπλασιασμός και αφαίρεση' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(Γρίφος) Ο κουβάς Α έχει 2 λίτρα και 400 χιλιοστόλιτρα νερό, και ο κουβάς Β έχει 1 λίτρο και 200 χιλιοστόλιτρα νερό. Πόσα χιλιοστόλιτρα νερό πρέπει να μεταφέρουμε από τον κουβά Α στον κουβά Β ώστε να έχουν και οι δύο την ίδια ποσότητα;',
        move + ' χιλιοστόλιτρα', ['1 200 χιλιοστόλιτρα', '1 800 χιλιοστόλιτρα', '400 χιλιοστόλιτρα'],
        'Ο Α έχει 2 400 - 1 200 = 1 200 mL παραπάνω από τον Β· ρίχνουμε το μισό της διαφοράς στον Β για να γίνουν ίσοι: 1 200 ÷ 2 = 600 χιλιοστόλιτρα (μην ρίξεις 1 200 mL!).',
        { mode: 'word', trap: 'Εξίσωση ποσοτήτων μεταφέροντας μόνο το μισό της διαφοράς' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, 'Κοίταξε τη ζυγαριά στην εικόνα (κάθε μεγάλη διαίρεση αντιστοιχεί σε 1 kg, κάθε μικρή διαίρεση σε 100 g). Πόσα γραμμάρια (g) ζυγίζει το αντικείμενο;',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'Ο δείκτης δείχνει ' + Math.floor(g / 1000) + ' kg και ' + ((g % 1000) / 100) + ' μικρές διαιρέσεις = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' κιλά (kg) σε πόσα γραμμάρια (g) ισούνται;',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 κιλό = 1 000 γραμμάρια, άρα ' + kg + ' κιλά = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' κιλά και ' + g + ' γραμμάρια» σε πόσα γραμμάρια ισούνται;',
        tot + ' γραμμάρια', [(kg * 100 + g) + ' γραμμάρια', (kg + g) + ' γραμμάρια', (tot + 100) + ' γραμμάρια'],
        kg + ' κιλά = ' + (kg * 1000) + ' γραμμάρια, συν ' + g + ' γραμμάρια = ' + tot + ' γραμμάρια.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' γραμμάρια σε πόσα κιλά και πόσα γραμμάρια ισούνται;',
        kg + ' κιλά και ' + g + ' γραμμάρια', [(kg * 10) + ' κιλά και ' + g + ' γραμμάρια', kg + ' κιλά και ' + (g / 10) + ' γραμμάρια', (kg + 1) + ' κιλά και ' + g + ' γραμμάρια'],
        tot + ' γραμμάρια = ' + (kg * 1000) + ' γραμμάρια + ' + g + ' γραμμάρια = ' + kg + ' κιλά και ' + g + ' γραμμάρια.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['Το βάρος ενός μαθητή Γ\' Δημοτικού (περίπου 30 μονάδες)', 'κιλά (kg)', 'γραμμάρια (g)', 'χιλιοστά (mm)', 'χιλιοστόλιτρα (mL)'],
        ['Το βάρος μιας φράουλας (περίπου 20 μονάδες)', 'γραμμάρια (g)', 'κιλά (kg)', 'λίτρα (L)', 'μέτρα (m)'],
        ['Μια οικογενειακή συσκευασία ρύζι (5 μονάδες)', 'κιλά (kg)', 'γραμμάρια (g)', 'εκατοστά (cm)', 'χιλιοστόλιτρα (mL)'],
        ['Το βάρος ενός μολυβιού (περίπου 8 μονάδες)', 'γραμμάρια (g)', 'κιλά (kg)', 'λίτρα (L)', 'χιλιόμετρα (km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », ποια μονάδα βάρους ταιριάζει καλύτερα μέσα στην παρένθεση;',
        pack[1], [pack[2], pack[3], pack[4]],
        'Για ελαφρύτερα αντικείμενα (φράουλα, μολύβι, μπισκότο) χρησιμοποιούμε γραμμάρια (g)· για βαρύτερα αντικείμενα (βάρος σώματος, τσουβάλι ρύζι, καρπούζι) χρησιμοποιούμε κιλά (kg).', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' kg') : (Math.floor(g / 1000) + ' κιλά και ' + (g % 1000) + ' γραμμάρια');
      return H.mkQ(1, 'Κοίταξε τη διπλανή ζυγαριά των 5 kg (κάθε 1 υποδιαίρεση αντιστοιχεί σε 100 g). Πόσο ζυγίζει αυτή η σακούλα με φρούτα;',
        lbl, [(g / 100) + ' kg', (Math.floor(g / 1000) + 1) + ' kg', g + ' kg'],
        'Ο δείκτης δείχνει στο ' + lbl + ' (δηλαδή ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, 'Κάθε πακέτο αλεύρι ζυγίζει ' + packG + ' γραμμάρια. Πόσα τέτοια πακέτα αλεύρι ζυγίζουν μαζί ακριβώς 1 κιλό;',
        cnt + ' πακέτα', [(cnt * 2) + ' πακέτα', (cnt + 1) + ' πακέτα', '10 πακέτα'],
        '1 κιλό = 1 000 γραμμάρια· 1 000 ÷ ' + packG + ' = ' + cnt + ' πακέτα.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'Κάθε μήλο ζυγίζει ' + g + ' γραμμάρια, οπότε ' + n + ' ίδια μήλα πόσα γραμμάρια ζυγίζουν συνολικά;',
        tot + ' γραμμάρια', [(tot + g) + ' γραμμάρια', (g + n) + ' γραμμάρια', (tot - g) + ' γραμμάρια'],
        g + ' × ' + n + ' = ' + tot + ' γραμμάρια.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'Ένα πακέτο ζάχαρη ζυγίζει ' + a + ' γραμμάρια και ένα πακέτο αλάτι ζυγίζει ' + b + ' γραμμάρια. Πόσα κιλά και πόσα γραμμάρια ζυγίζουν μαζί τα δύο πακέτα;',
        '1 κιλό ' + (tot - 1000) + ' γραμμάρια', ['1 κιλό ' + tot + ' γραμμάρια', '2 κιλά ' + (tot - 1000) + ' γραμμάρια', (tot - 1000) + ' γραμμάρια'],
        a + ' + ' + b + ' = ' + tot + ' γραμμάρια = 1 κιλό ' + (tot - 1000) + ' γραμμάρια.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, 'Από ένα πακέτο 1 κιλού κόκκινα φασόλια, αφού χρησιμοποιήσουμε ' + sub + ' γραμμάρια για να φτιάξουμε γλυκό, πόσα γραμμάρια μένουν;',
        rem + ' γραμμάρια', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' γραμμάρια', (rem - 100) + ' γραμμάρια', (1000 + sub) + ' γραμμάρια'],
        '1 000 − ' + sub + ' = ' + rem + ' γραμμάρια.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, 'Σύγκρινε «1 κιλό σίδερο» και «1 000 γραμμάρια βαμβάκι». Ποιο είναι βαρύτερο;',
        'Έχουν το ίδιο βάρος', ['Το 1 κιλό σίδερο είναι βαρύτερο', 'Τα 1 000 γραμμάρια βαμβάκι είναι βαρύτερα', 'Δεν μπορούν να συγκριθούν'],
        '1 κιλό = 1 000 γραμμάρια· είτε πρόκειται για σίδερο είτε για βαμβάκι, το βάρος τους είναι ακριβώς ίσο!', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, 'Πόσα γραμμάρια είναι «μισό κιλό» χοιρινό;',
        '500 γραμμάρια', ['50 γραμμάρια', '5 γραμμάρια', '250 γραμμάρια'],
        '1 κιλό = 1 000 γραμμάρια, μισό κιλό = 500 γραμμάρια.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' κιλά και ' + g + ' γραμμάρια» πόσα γραμμάρια είναι; (Προσοχή στο μηδέν στις εκατοντάδες!)',
        tot + ' γραμμάρια', [(kg * 100 + g) + ' γραμμάρια', (kg * 1000 + g * 10) + ' γραμμάρια', (kg + g) + ' γραμμάρια'],
        kg + ' κιλά = ' + (kg * 1000) + ' γραμμάρια, συν ' + g + ' γραμμάρια = ' + tot + ' γραμμάρια (μην ξεχάσεις το 0 στις εκατοντάδες και γίνει ' + (kg * 100 + g) + ' γραμμάρια!).',
        { mode: 'fill', trap: 'Παράλειψη του 0 στις εκατοντάδες κατά τη μετατροπή κιλών σε γραμμάρια' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'Ένα καλάθι με πορτοκάλια ζυγίζει μαζί με το καλάθι ' + tot + ' γραμμάρια. Αν το άδειο καλάθι ζυγίζει ' + basket + ' γραμμάρια, πόσο είναι το καθαρό βάρος των πορτοκαλιών σε γραμμάρια;',
        net + ' γραμμάρια', [(tot + basket) + ' γραμμάρια', tot + ' γραμμάρια', (net - basket) + ' γραμμάρια'],
        'Καθαρό βάρος = Συνολικό βάρος με καλάθι - Βάρος άδειου καλαθιού = ' + tot + ' − ' + basket + ' = ' + net + ' γραμμάρια.',
        { mode: 'fill', trap: 'Εύρεση καθαρού βάρους με αφαίρεση του βάρους του δοχείου' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, 'Βάζουμε ένα καρπούζι βάρους ' + known + ' g και ένα τσαμπί σταφύλια μαζί πάνω στη διπλανή ζυγαριά (κάθε υποδιαίρεση 100 g), η οποία δείχνει το συνολικό βάρος. Πόσα γραμμάρια ζυγίζει το τσαμπί σταφύλια;',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'Συνολικό βάρος από τη ζυγαριά = ' + totG + ' g· βάρος σταφυλιών = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'Ανάγνωση ζυγαριάς και αφαίρεση γνωστού αντικειμένου' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, 'Βάλε σε σειρά από το 【ελαφρύτερο προς το βαρύτερο】 τα «2 κιλά 40 γραμμάρια, 2 400 γραμμάρια, 3 κιλά, 980 γραμμάρια» (βαθμολογείται μόνο αν είναι όλα σωστά):',
        '980 γραμμάρια < 2 κιλά 40 γραμμάρια < 2 400 γραμμάρια < 3 κιλά',
        ['980 γραμμάρια < 2 400 γραμμάρια < 2 κιλά 40 γραμμάρια < 3 κιλά', '3 κιλά < 2 κιλά 40 γραμμάρια < 980 γραμμάρια < 2 400 γραμμάρια', '2 κιλά 40 γραμμάρια < 980 γραμμάρια < 2 400 γραμμάρια < 3 κιλά'],
        'Μετατροπή όλων σε γραμμάρια για σύγκριση: 980 g < 2 040 g < 2 400 g < 3 000 g.',
        { mode: 'mc', trap: 'Τα 2 kg 40 g (2040 g) είναι λιγότερα από 2400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'Μια επαναχρησιμοποιούμενη τσάντα αντέχει το πολύ ' + limitKg + ' κιλά. Αν βάλουμε μέσα ' + n + ' κουτιά μπισκότα βάρους ' + boxG + ' γραμμαρίων το καθένα, θα ξεπεράσει η τσάντα το όριο βάρους; Κατά πόσα γραμμάρια θα είναι υπέρβαρη ή πόσα γραμμάρια χωράει ακόμη;',
        'Θα είναι υπέρβαρη κατά ' + (totG - limitKg * 1000) + ' γραμμάρια',
        ['Δεν θα είναι υπέρβαρη, χωράει ακόμη 250 γραμμάρια', 'Είναι ακριβώς ίσο με 2 κιλά', 'Θα είναι υπέρβαρη κατά 450 γραμμάρια'],
        '5 × 450 = 2 250 γραμμάρια > 2 000 γραμμάρια (2 κιλά), υπέρβαρη κατά 2 250 - 2 000 = 250 γραμμάρια!',
        { mode: 'mc', trap: 'Σύγκριση ορίου βάρους με μετατροπή σε γραμμάρια' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, 'Το δέμα Α ζυγίζει 1 κιλό 250 γραμμάρια και είναι «ελαφρύτερο» από το δέμα Β κατά ' + diff + ' γραμμάρια. Πόσα γραμμάρια ζυγίζει το δέμα Β;',
        b + ' γραμμάρια', [(a - diff) + ' γραμμάρια', (b + 100) + ' γραμμάρια', (a + 1000) + ' γραμμάρια'],
        'Αφού το Α είναι ελαφρύτερο, το Β είναι βαρύτερο, οπότε προσθέτουμε: 1 250 + ' + diff + ' = ' + b + ' γραμμάρια (μην αφαιρέσεις κατά λάθος επειδή βλέπεις «ελαφρύτερο»!).',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση: πρόσθεση όταν είναι «ελαφρύτερο»' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(Πρόβλημα με μαθηματική παράσταση) Ένα κουτί δώρου με μήλα περιέχει ' + n + ' ίδια μήλα και ζυγίζει μαζί με το κουτί ' + tot + ' γραμμάρια. Αν το άδειο κουτί ζυγίζει ' + box + ' γραμμάρια, πόσα γραμμάρια ζυγίζει κατά μέσο όρο κάθε μήλο; (Πρέπει να γραφτεί παράσταση με παρενθέσεις)',
        each + ' γραμμάρια', [Math.round(tot / n) + ' γραμμάρια', (tot - box) + ' γραμμάρια', (each + 20) + ' γραμμάρια'],
        'Οριζόντια παράσταση: (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' γραμμάρια (μην ξεχάσεις να αφαιρέσεις το άδειο κουτί πριν διαιρέσεις!).',
        { mode: 'word', trap: 'Αφαίρεση άδειου κουτιού πριν από τη διαίρεση (απαραίτητες οι παρενθέσεις)' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(Πρόβλημα σκέψης) Η ζυγαριά δείχνει ότι το βάρος 1 καρπουζιού ισούται ακριβώς με το βάρος 4 ίδιων μήλων. Αν κάθε μήλο ζυγίζει ' + apple + ' γραμμάρια, πόσα γραμμάρια ζυγίζουν μαζί 1 καρπούζι και 2 μήλα;',
        tot + ' γραμμάρια', [melon + ' γραμμάρια', (apple * 5) + ' γραμμάρια', (apple * 8) + ' γραμμάρια'],
        '1 καρπούζι + 2 μήλα = βάρος 4 + 2 = 6 μήλων: ' + apple + ' × 6 = ' + tot + ' γραμμάρια!',
        { mode: 'word', trap: 'Αντικατάσταση ίσων ποσοτήτων για εύρεση συνολικού βάρους' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, 'Γράψε τον αριθμό « ' + d + ' δολάρια και ' + c + ' δεκάλεπτα» στη συνηθισμένη μορφή τιμής καταστημάτων του Χονγκ Κονγκ (με δύο δεκαδικά ψηφία):',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 δεκάλεπτο = 10 σεντ = $0.10, άρα τα ' + d + ' δολάρια και ' + c + ' δεκάλεπτα γράφονται ως ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, 'Η ετικέτα τιμής στο χαρτοπωλείο γράφει «$' + d + '.' + c + ' 0». Πόσα δολάρια και πόσα δεκάλεπτα είναι;',
        d + ' δολάρια και ' + c + ' δεκάλεπτα', [d + ' δολάρια και ' + (c * 10) + ' δεκάλεπτα', c + ' δολάρια και ' + d + ' δεκάλεπτα', d + ' δολάρια και ' + c + ' σεντ'],
        'Το πρώτο ψηφίο μετά τη δεκαδική τελεία δείχνει τα «δεκάλεπτα», άρα είναι ' + d + ' δολάρια και ' + c + ' δεκάλεπτα.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Ένα στυλό κοστίζει ' + d1 + ' δολάρια και ' + c1 + ' δεκάλεπτα και ένα τετράδιο κοστίζει ' + d2 + ' δολάρια και ' + c2 + ' δεκάλεπτα. Πόσα δολάρια πρέπει να πληρωθούν συνολικά;',
        tot.toFixed(1) + ' ευρώ', [H.rd(tot + 1, 1).toFixed(1) + ' ευρώ', H.rd(tot - 1, 1).toFixed(1) + ' ευρώ', H.rd(tot + 0.2, 1).toFixed(1) + ' ευρώ'],
        'Προσθέτουμε δολάρια με δολάρια και δεκάλεπτα με δεκάλεπτα: ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Υπολογισμός: $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' δεκάλεπτα + ' + c2 + ' δεκάλεπτα = ' + (c1 + c2) + ' δεκάλεπτα (μεταφέρουμε 1 δολάριο και μένουν ' + (c1 + c2 - 10) + ' δεκάλεπτα), σύνολο $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, 'Υπολογισμός: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' δεκάλεπτα δεν φτάνουν για να αφαιρέσουμε ' + c2 + ' δεκάλεπτα, δανειζόμαστε 1 δολάριο (= 10 δεκάλεπτα) από τη θέση των δολαρίων: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, 'Πόσα κέρματα των «5 δεκαλέπτων ($0.50)» κάνουν μαζί ακριβώς ' + dollars + ' δολάρια;',
        (dollars * 2) + ' μήλα', [dollars + ' μήλα', (dollars * 5) + ' μήλα', (dollars * 10) + ' μήλα'],
        '2 κέρματα των 5 δεκαλέπτων = 1 δολάριο, άρα για ' + dollars + ' δολάρια χρειάζονται ' + dollars + ' × 2 = ' + (dollars * 2) + ' κέρματα των 5 δεκαλέπτων.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, 'Ένα χαρτονόμισμα των ' + note + ' δολαρίων Χονγκ Κονγκ με πόσα χαρτονομίσματα των ' + small + ' δολαρίων;',
        cnt + ' αυτοκόλλητα', [(cnt * 2) + ' αυτοκόλλητα', (cnt + 1) + ' αυτοκόλλητα', (cnt - 1) + ' αυτοκόλλητα'],
        note + ' ÷ ' + small + ' = ' + cnt + ' αυτοκόλλητα.', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'Στο πορτοφόλι υπάρχουν ' + n5 + ' νομίσματα των 5 δολαρίων, ' + n2 + ' των 2 δολαρίων και ' + n50c + ' κέρματα των 5 δεκαλέπτων. Πόσα δολάρια είναι συνολικά;',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, 'Αγοράζοντας ένα βιβλίο ιστοριών που κοστίζει $' + price.toFixed(2) + ' και πληρώνοντας με ένα χαρτονόμισμα των 50 δολαρίων, πόσα δολάρια ρέστα πρέπει να πάρουμε;',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, 'Το ίδιο παγούρι πωλείται στο κατάστημα Α προς $' + p1.toFixed(2) + ' και στο κατάστημα Β προς $' + p2.toFixed(2) + '. Πόσα δολάρια φθηνότερο είναι το κατάστημα Β από το κατάστημα Α;',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, 'Ποια από τις παρακάτω αξίες κερμάτων 【ΔΕΝ】 κυκλοφορεί νόμιμα σήμερα στο Χονγκ Κονγκ;',
        '3 δολάρια', ['2 δολάρια', '5 δεκάλεπτα', '10 ευρώ'],
        'Τα κέρματα που κυκλοφορούν στο Χονγκ Κονγκ είναι 1 δεκάλεπτο, 2 δεκάλεπτα, 5 δεκάλεπτα, 1 δολάριο, 2 δολάρια, 5 δολάρια και 10 δολάρια — δεν υπάρχει κέρμα 3 δολαρίων.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'Η Ελένη αγόρασε τάρτα αυγού $' + a.toFixed(2) + ', χυμό $' + b.toFixed(2) + ' και ψωμί $' + c.toFixed(2) + '. Πόσα δολάρια πρέπει να πληρώσει συνολικά;',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, 'Αγοράζοντας μια σχολική τσάντα που κοστίζει $' + price.toFixed(2) + ' και πληρώνοντας με ένα χαρτονόμισμα των 100 δολαρίων, πόσα δολάρια ρέστα πρέπει να πάρουμε; (Προσοχή στον δανεισμό από τα δολάρια στα δεκάλεπτα!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        'Γράφουμε τα $100 ως $100.00 και δανειζόμαστε 1 από τα δολάρια: $100.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Προσοχή να μην υπολογίσεις κατά λάθος $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Παράλειψη δανεισμού 1 δολαρίου κατά την αφαίρεση δεκαδικού ποσού από ακέραιο' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, 'Ένα βιβλίο ζωγραφικής κοστίζει ' + a + ' δολάρια και ένα κουτί χρωματιστά μολύβια κοστίζει $' + b.toFixed(2) + '. Πόσα δολάρια κοστίζουν μαζί τα δύο;',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' δολάρια είναι $' + a + '.00, στοιχίζουμε τις δεκαδικές τελείες και προσθέτουμε: $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: 'Μη στοίχιση της δεκαδικής τελείας μεταξύ ακεραίου και δεκαδικού ποσού' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'Ένα παιχνίδι μινιατούρα κοστίζει $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' τώρα έχει μόνο $' + have.toFixed(2) + '. Πόσα δολάρια τού λείπουν ακόμη για να το αγοράσει;',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        'Λείπουν = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'Εύρεση ποσού που λείπει με δανεισμό στα δεκαδικά' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, 'Τιμοκατάλογος κυλικείου: σάντουιτς $12.80, ζεστή σοκολάτα $9.50, σαλάτα $25.00. Ο Νίκος αγόρασε μόνο ένα σάντουιτς και μία ζεστή σοκολάτα. Πόσα δολάρια πρέπει να πληρώσει συνολικά;',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'Η τιμή της σαλάτας είναι περιττή πληροφορία· συνολικό κόστος = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'Περιττές πληροφορίες στον τιμοκατάλογο' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, 'Γράψε τον αριθμό « ' + d + ' δολάρια και ' + c + ' δεκάλεπτα» σε μορφή τιμής, ο Γιώργος έγραψε «$' + d + '.0' + c + ' ». Είναι σωστό αυτό; Πώς πρέπει να γραφτεί σωστά;',
        'Λάθος, πρέπει να γραφτεί $' + d + '.' + c + '0',
        ['Σωστό, είναι $' + d + '.0' + c, 'Λάθος, πρέπει να γραφτεί $' + d + '.00' + c, 'Λάθος, πρέπει να γραφτεί $0. ' + d + c],
        c + ' δεκάλεπτα = ' + (c * 10) + ' σεντ, πρέπει να γραφτεί στη θέση των δεκάτων ως $' + d + '.' + c + '0($' + d + '.0' + c + ' είναι ' + c + ' σεντ!).',
        { mode: 'mc', trap: 'Σύγχυση δεκάτων και εκατοστών στις τιμές ($X.0Y αντί $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, 'Η αγορά γραφικής ύλης κοστίζει συνολικά $' + price.toFixed(2) + '. Η Σοφία πλήρωσε με 【δύο χαρτονομίσματα των 20 δολαρίων】. Πόσα δολάρια ρέστα πρέπει να πάρει;',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'Δύο χαρτονομίσματα των 20 δολαρίων κάνουν $40.00· ρέστα = $40.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: 'Υπολογισμός συνολικού ποσού πληρωμής με πολλά χαρτονομίσματα' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Πρόβλημα με μαθηματική παράσταση) Προσφορά σουπερμάρκετ: «Με αγορές από $50 και πάνω, έκπτωση $5». Η μαμά αγόρασε φρούτα αξίας $28.50 και φρέσκο γάλα αξίας $26.80 και πλήρωσε με χαρτονόμισμα των 100 δολαρίων. Πόσα δολάρια ρέστα πρέπει να πάρει; (Πρέπει να γραφτεί παράσταση με παρενθέσεις)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        'Οριζόντια παράσταση: 100 - (28.50 + 26.80 - 5) = 100 - 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Έκπτωση με όριο αγορών και ρέστα με δεκαδικά από 100 δολάρια' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Πρόβλημα με μαθηματική παράσταση) Κάθε κουτί σοκολατάκια κοστίζει $' + p.toFixed(2) + ', ο μπαμπάς αγόρασε 2 κουτιά και πλήρωσε με ένα χαρτονόμισμα των 50 $. Πόσα $ ρέστα πρέπει να πάρει;',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'Τα 2 κουτιά κοστίζουν συνολικά $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + ' · ρέστα $50.00 - $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Άθροισμα δύο προϊόντων ίδιας τιμής και υπολογισμός ρέστων' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, 'Παρατήρησε τις δύο ευθείες A και B στο διπλανό σχήμα. Ποια είναι η σχέση μεταξύ τους;',
        'Είναι παράλληλες μεταξύ τους (αποτελούν ζεύγος παράλληλων ευθειών)', ['Είναι κάθετες μεταξύ τους', 'Θα τέμνονται σχηματίζοντας οξεία γωνία', 'Καμπύλες γραμμές'],
        'Οι ευθείες A και B, όσο κι αν προεκταθούν και προς τις δύο κατευθύνσεις, δεν τέμνονται ποτέ και η κάθετη απόστασή τους είναι παντού ίση· άρα είναι παράλληλες ευθείες.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, 'Στο διπλανό σχήμα δύο ευθείες τέμνονται σχηματίζοντας ορθή γωνία (90°). Πώς ονομάζονται αυτές οι δύο ευθείες;',
        'Κάθετες ευθείες (κάθετες μεταξύ τους)', ['Παράλληλες ευθείες (παράλληλες μεταξύ τους)', 'Καμπύλη γραμμή', 'Καμπύλη γραμμή (τόξο)'],
        'Οι δύο ευθείες που τέμνονται σχηματίζοντας ορθή γωνία ονομάζονται «κάθετες ευθείες»· εκείνες που δεν τέμνονται ποτέ ονομάζονται «παράλληλες ευθείες».',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, 'Στο ίδιο επίπεδο, ποια από τις παρακάτω προτάσεις περιγράφει πιο σωστά τι είναι ένα ζεύγος «παράλληλων ευθειών»;',
        'Δύο ευθείες που δεν τέμνονται ποτέ και η κάθετη απόσταση μεταξύ τους είναι παντού ίση',
        ['Οποιαδήποτε δύο ευθύγραμμα τμήματα που δεν ακουμπούν μεταξύ τους αυτή τη στιγμή είναι παράλληλα', 'Δύο ευθύγραμμα τμήματα που πρέπει οπωσδήποτε να έχουν ακριβώς το ίδιο μήκος', 'Δύο ευθείες που πρέπει οπωσδήποτε να είναι οριζόντιες'],
        'Το βασικό χαρακτηριστικό των παράλληλων ευθειών είναι ότι «όσο κι αν προεκταθούν δεν τέμνονται ποτέ» και «η κάθετη απόστασή τους είναι παντού ίση», ανεξάρτητα από το μήκος ή από το αν είναι οριζόντιες.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['Οι δύο ράγες μιας ευθείας σιδηροδρομικής γραμμής', 'Οι δύο ευθείες ακμές (πάνω και κάτω) ενός χάρακα', 'Οι λευκές ευθείες λωρίδες μιας διάβασης πεζών', 'Η πάνω και η κάτω πλευρά του πλαισίου ενός ορθογώνιου πίνακα']);
      return H.mkQ(1, 'Ποιο από τα παρακάτω παραδείγματα της καθημερινής ζωής αντιπροσωπεύει καλύτερα τις «παράλληλες ευθείες»;',
        good, ['Οι δύο ανοιχτές λεπίδες ενός ψαλιδιού', 'Ο ωροδείκτης και ο λεπτοδείκτης ενός ρολογιού στις 3:00 ακριβώς', 'Οι δύο γραμμές του γράμματος «V»'],
        good + ' έχουν παντού ίση απόσταση μεταξύ τους και δεν τέμνονται, αποτελώντας παράδειγμα παράλληλων ευθειών.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, 'Πόσα ζεύγη παράλληλων απέναντι πλευρών έχει συνολικά ένα ορθογώνιο;',
        '2 ζεύγη', ['1 ζεύγος', '4 ζεύγη', '0 ζεύγη'],
        'Το ορθογώνιο έχει 1 ζεύγος «πάνω-κάτω» και 1 ζεύγος «αριστερά-δεξιά», δηλαδή συνολικά 2 ζεύγη παράλληλων απέναντι πλευρών.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, 'Κοίταξε το τραπέζιο στο διπλανό σχήμα. Πόσα ζεύγη παράλληλων πλευρών έχει συνολικά και ποιες είναι αυτές;',
        'Μόνο 1 ζεύγος (την πάνω πλευρά A και την κάτω πλευρά C)', ['Έχει 2 ζεύγη (τις A και C, καθώς και τις B και D)', 'Έχει 4 ζεύγη', 'Δεν έχει παράλληλες πλευρές'],
        'Το τραπέζιο έχει μόνο ένα ζεύγος παράλληλων απέναντι πλευρών (A // C)· οι πλάγιες πλευρές B και D, αν προεκταθούν προς τα πάνω, τελικά θα τμηθούν.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, 'Πόσα ζεύγη παράλληλων πλευρών μπορεί να έχει το πολύ ένα τρίγωνο;',
        '0 ζεύγη (καμία παράλληλη πλευρά)', ['1 ζεύγος', '2 ζεύγη', '3 ζεύγη'],
        'Οποιεσδήποτε δύο πλευρές ενός τριγώνου τέμνονται σε μια κορυφή, οπότε είναι αδύνατο να έχει παράλληλες πλευρές!', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, 'Πόσα ζεύγη παράλληλων απέναντι πλευρών έχει συνολικά ένα «κανονικό εξάγωνο»;',
        '3 ζεύγη', ['2 ζεύγη', '6 ζεύγη', '1 ζεύγος'],
        'Οι 6 πλευρές του κανονικού εξαγώνου είναι παράλληλες ανά δύο απέναντι, δηλαδή συνολικά 6 ÷ 2 = 3 ζεύγη παράλληλων ευθειών.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Η ευθεία A και η ευθεία B είναι παράλληλες μεταξύ τους. Αν στο αριστερό άκρο μετρήσουμε ότι η κάθετη απόσταση μεταξύ των δύο ευθειών είναι ' + d + ' cm, τότε αν μετακινηθούμε 20 cm προς τα δεξιά, πόσα cm θα είναι η κάθετη απόσταση μεταξύ των δύο ευθειών;',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        'Οι παράλληλες ευθείες ισαπέχουν παντού μεταξύ τους· όσο κι αν μετακινηθούμε προς τα δεξιά, η κάθετη απόσταση παραμένει ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, 'Για να σχεδιάσουμε με ακρίβεια μια παράλληλη ευθεία προς μια δοσμένη ευθεία, ποιο ζευγάρι γεωμετρικών οργάνων χρησιμοποιούμε συνήθως με ολίσθηση;',
        'Έναν χάρακα και ένα ορθογώνιο γνώμονα (τρίγωνο σχεδίασης)', ['Μόνο έναν διαβήτη', 'Μόνο μια γόμα', 'Μόνο ένα μοιρογνωμόνιο'],
        'Εφαρμόζοντας τη μία κάθετη πλευρά του γνώμονα πάνω στον χάρακα και σύροντάς τον παράλληλα, μπορούμε να σχεδιάσουμε με ακρίβεια παράλληλη ευθεία.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'Στα τυπικά κεφαλαία λατινικά γράμματα, ποιο από τα παρακάτω περιέχει ένα ζεύγος «παράλληλων γραμμών»;',
        good, ['L', 'T', 'V'],
        'Το γράμμα ' + good + ' περιέχει παράλληλες γραμμές μεταξύ τους· τα L και T έχουν μόνο κάθετες γραμμές, ενώ οι δύο πλευρές του V τέμνονται.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, 'Δύο ευθείες που έχουν κλίση 45° προς τα πάνω δεξιά έχουν παντού ίση απόσταση μεταξύ τους. Είναι παράλληλες ευθείες;',
        'Ναι, οι παράλληλες ευθείες μπορεί να είναι οριζόντιες, κατακόρυφες ή με οποιαδήποτε κλίση',
        ['Όχι, οι παράλληλες ευθείες πρέπει να είναι οριζόντιες', 'Όχι, οι πλάγιες ευθείες δεν είναι ποτέ παράλληλες', 'Μόνο οι κατακόρυφες ευθείες θεωρούνται παράλληλες'],
        'Αρκεί να βρίσκονται στο ίδιο επίπεδο και να μην τέμνονται ποτέ, οποιαδήποτε κατεύθυνση (οριζόντια, κατακόρυφη, πλάγια) μπορεί να δώσει παράλληλες ευθείες!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, 'Κοίταξε τα δύο πράσινα ευθύγραμμα τμήματα στο διπλανό σχήμα. Αυτή τη στιγμή δεν τέμνονται· είναι παράλληλα; Γιατί;',
        'Όχι, γιατί η απόσταση μεταξύ τους μικραίνει σταδιακά και, αν προεκταθούν προς τα δεξιά, σίγουρα θα τμηθούν',
        ['Ναι, γιατί οι δύο γραμμές στο σχήμα δεν ακουμπούν μεταξύ τους', 'Ναι, γιατί και οι δύο είναι ευθείες', 'Δεν μπορούμε να κρίνουμε'],
        'Για να κρίνουμε αν είναι παράλληλες, πρέπει να δούμε αν θα τμηθούν όταν «προεκταθούν απεριόριστα»! Στο σχήμα αριστερά είναι πιο πλατιά και δεξιά στενεύουν, άρα αν προεκταθούν θα τμηθούν και δεν είναι παράλληλες!',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: 'Σύγχυση: θεωρεί παράλληλα τα κοντά τμήματα επειδή δεν τέμνονται ακόμη' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, 'Το ευθύγραμμο τμήμα Α έχει μήκος 3 cm και το ευθύγραμμο τμήμα Β έχει μήκος 10 cm. Τα δύο τμήματα είναι τοποθετημένα οριζόντια και απέχουν παντού 4 cm. Είναι παράλληλα μεταξύ τους;',
        'Είναι παράλληλα μεταξύ τους (η παραλληλία δεν εξαρτάται από το μήκος των τμημάτων)', ['Δεν είναι παράλληλα, γιατί δεν έχουν ίσο μήκος', 'Δεν είναι παράλληλα, γιατί είναι πολύ κοντά', 'Μπορούν να θεωρηθούν μόνο κάθετα'],
        'Η παραλληλία εξαρτάται μόνο από το αν έχουν την ίδια κατεύθυνση και αν δεν τέμνονται ποτέ όταν προεκταθούν — δεν έχει καμία σχέση με το μήκος των δύο τμημάτων!',
        { mode: 'mc', trap: 'Λανθασμένη αντίληψη ότι τα παράλληλα τμήματα πρέπει να έχουν ίσο μήκος' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, 'Στο ίδιο επίπεδο, η ευθεία A είναι κάθετη στην ευθεία C και η ευθεία B είναι επίσης κάθετη στην ευθεία C (η A και η B είναι διαφορετικές ευθείες). Ποια είναι η σχέση μεταξύ της ευθείας A και της ευθείας B;',
        'Είναι παράλληλες μεταξύ τους', ['Είναι κάθετες μεταξύ τους', 'Τέμνονται σχηματίζοντας οξεία γωνία', 'Δεν έχουν καμία σχέση'],
        'Στο ίδιο επίπεδο, δύο ευθείες που είναι ταυτόχρονα κάθετες στην ίδια ευθεία είναι υποχρεωτικά «παράλληλες μεταξύ τους» (όπως τα δύο πλαϊνά μιας σκάλας που είναι κάθετα στα σκαλοπάτια).',
        { mode: 'mc', trap: 'Δύο ευθείες κάθετες στην ίδια τρίτη ευθεία είναι παράλληλες μεταξύ τους' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, 'Η κάθετη απόσταση μεταξύ δύο παράλληλων ευθειών είναι ' + d + ' cm. Αν σχεδιάσουμε ένα «πλάγιο ευθύγραμμο τμήμα» ανάμεσα στις δύο παράλληλες ευθείες που να τις συνδέει, τι ισχύει σίγουρα για το μήκος αυτού του πλάγιου τμήματος;',
        'Μεγαλύτερο από ' + d + ' cm', ['Ίσο με ' + d + ' cm', 'Μικρότερο από ' + d + ' cm', 'Σίγουρα ' + (d * 2) + ' cm'],
        'Ανάμεσα σε δύο παράλληλες ευθείες, το «κάθετο τμήμα είναι το συντομότερο»· κάθε πλάγιο τμήμα που τις συνδέει είναι σίγουρα μεγαλύτερο από την κάθετη απόσταση των ' + d + ' cm!',
        { mode: 'mc', trap: 'Το κάθετο τμήμα μεταξύ παράλληλων ευθειών είναι το συντομότερο' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'Στο κεφαλαίο γράμμα «E», τα τρία οριζόντια ευθύγραμμα τμήματα (πάνω, μεσαίο, κάτω) είναι όλα παράλληλα μεταξύ τους. Πόσα ζεύγη παράλληλων γραμμών σχηματίζουν συνολικά;',
        '3 ζεύγη (πάνω-μεσαίο, μεσαίο-κάτω, πάνω-κάτω)', ['1 ζεύγος', '2 ζεύγη', '6 ζεύγη'],
        '3 παράλληλες ευθείες συνδυάζονται ανά δύο: η 1η με τη 2η, η 2η με την 3η, η 1η με την 3η — συνολικά 3 ζεύγη!',
        { mode: 'mc', trap: '3 παράλληλες ευθείες σχηματίζουν 3 ζεύγη και όχι 2' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, 'Ανάμεσα σε δύο οριζόντιες παράλληλες ευθείες, σχεδιάζουμε 3 κάθετα ευθύγραμμα τμήματα που συνδέουν την πάνω με την κάτω ευθεία. Τι ισχύει για το μήκος και τη σχέση θέσης αυτών των 3 κάθετων τμημάτων;',
        'Έχουν ακριβώς το ίδιο μήκος και είναι παράλληλα μεταξύ τους',
        ['Έχουν διαφορετικά μήκη, αλλά είναι παράλληλα μεταξύ τους', 'Έχουν ίσο μήκος, αλλά τέμνονται μεταξύ τους', 'Μόνο το μεσαίο είναι το μακρύτερο'],
        'Οι παράλληλες ευθείες ισαπέχουν παντού, και τα τμήματα που είναι κάθετα στην ίδια βάση είναι παράλληλα μεταξύ τους· άρα τα 3 κάθετα τμήματα είναι και ίσα σε μήκος και παράλληλα μεταξύ τους!',
        { mode: 'mc', trap: 'Όλα τα κάθετα τμήματα μεταξύ παράλληλων ευθειών είναι ίσα και παράλληλα' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(Ερώτηση σκέψης) Στο ίδιο επίπεδο, αν «δύο ζεύγη παράλληλων ευθειών με διαφορετική κατεύθυνση» διασταυρωθούν μεταξύ τους, τι είδους σχήμα είναι «σίγουρα» το τετράπλευρο που σχηματίζεται στη μέση;',
        'Παραλληλόγραμμο', ['Τραπέζιο', 'Τετράγωνο', 'Τρίγωνο'],
        'Το τετράπλευρο που σχηματίζεται έχει ακριβώς «δύο ζεύγη παράλληλων απέναντι πλευρών», οπότε είναι σίγουρα παραλληλόγραμμο (αν τα δύο ζεύγη είναι κάθετα, είναι ορθογώνιο ή τετράγωνο, που επίσης ανήκουν στα παραλληλόγραμμα)!',
        { mode: 'mc', trap: 'Η διασταύρωση δύο ζευγών παράλληλων ευθειών σχηματίζει πάντα παραλληλόγραμμο' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(Ερώτηση σκέψης) Σε ένα κανονικό πεντάγωνο, πόσα ζεύγη παράλληλων πλευρών υπάρχουν συνολικά; (Προσοχή στα κανονικά πολύγωνα με περιττό αριθμό πλευρών!)',
        '0 ζεύγη (δεν υπάρχουν παράλληλες πλευρές)', ['1 ζεύγος', '2 ζεύγη', '5 ζεύγη'],
        'Μόνο τα κανονικά πολύγωνα με «άρτιο» αριθμό πλευρών (τετράγωνο, κανονικό εξάγωνο, κανονικό οκτάγωνο…) έχουν παράλληλες απέναντι πλευρές· το κανονικό πεντάγωνο δεν έχει καμία παράλληλη πλευρά!',
        { mode: 'mc', trap: 'Τα κανονικά πολύγωνα με περιττό αριθμό πλευρών δεν έχουν παράλληλες απέναντι πλευρές' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, 'Ποια από τις παρακάτω ιδιότητες ισχύει σίγουρα για κάθε «παραλληλόγραμμο»;',
        'Έχει δύο ζεύγη παράλληλων απέναντι πλευρών και οι απέναντι πλευρές έχουν ίσο μήκος',
        ['Έχει μόνο ένα ζεύγος παράλληλων απέναντι πλευρών', 'Και οι τέσσερις πλευρές του είναι σίγουρα ίσες', 'Και οι τέσσερις γωνίες του είναι σίγουρα ορθές'],
        'Το παραλληλόγραμμο έχει δύο ζεύγη παράλληλων και ίσων απέναντι πλευρών και ίσες απέναντι γωνίες· δεν έχει όμως απαραίτητα ορθές γωνίες ή και τις τέσσερις πλευρές ίσες.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, 'Πώς ονομάζεται ένα τετράπλευρο που «έχει μόνο ένα ζεύγος παράλληλων απέναντι πλευρών»;',
        'Τραπέζιο', ['Παραλληλόγραμμο', 'Ορθογώνιο', 'Τετράγωνο'],
        'Ένα τετράπλευρο με μόνο ένα ζεύγος παράλληλων απέναντι πλευρών είναι τραπέζιο.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'Σε ένα παραλληλόγραμμο, δύο διαδοχικές πλευρές του έχουν μήκος ' + a + ' cm και ' + b + ' cm· πόσα cm είναι το μήκος των άλλων δύο πλευρών;',
        a + ' cm και ' + b + ' cm', [a + ' cm και ' + a + ' cm', b + ' cm και ' + b + ' cm', (a + b) + ' cm και ' + b + ' cm'],
        'Οι απέναντι πλευρές του παραλληλογράμμου είναι ίσες, άρα οι απέναντι δύο πλευρές παραμένουν ' + a + ' cm και ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'Δύο διαδοχικές πλευρές ενός παραλληλογράμμου έχουν μήκος ' + a + ' εκατοστά και ' + b + ' εκατοστά· πόσα εκατοστά είναι το συνολικό μήκος των τεσσάρων πλευρών του (η περίμετρος);',
        p + ' εκατοστά', [(a + b) + ' εκατοστά', (a * b) + ' εκατοστά', (2 * a + b) + ' εκατοστά'],
        'Οι απέναντι πλευρές είναι ίσες, συνολικό μήκος = (' + a + ' + ' + b + ') × 2 = ' + p + ' εκατοστά.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, 'Πόσες ορθές γωνίες έχει συνολικά ένα «ορθογώνιο τραπέζιο»;',
        '2 νομίσματα', ['1 νόμισμα', '3 ημέρες', '4 αριθμοί'],
        'Οι δύο βάσεις του τραπεζίου είναι παράλληλες· αν μία πλάγια πλευρά είναι κάθετη στη βάση, σχηματίζει ορθή γωνία τόσο με την πάνω όσο και με την κάτω βάση, άρα συνολικά 2 ορθές γωνίες!', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, 'Εκτός από το ότι έχει μόνο ένα ζεύγος παράλληλων απέναντι πλευρών, ποια άλλη ιδιαίτερη ιδιότητα έχει το «ισοσκελές τραπέζιο»;',
        'Οι δύο μη παράλληλες πλάγιες πλευρές έχουν ίσο μήκος', ['Η μικρή και η μεγάλη βάση έχουν ίσο μήκος', 'Και οι τέσσερις πλευρές έχουν ίσο μήκος', 'Και οι τέσσερις γωνίες είναι ορθές'],
        'Στο ισοσκελές τραπέζιο οι δύο πλάγιες πλευρές έχουν ίσο μήκος (όμως οι δύο βάσεις δεν μπορούν να είναι ίσες, αλλιώς γίνεται παραλληλόγραμμο!).', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, 'Σύμφωνα με την ταξινόμηση των Μαθηματικών Δημοτικού, ποιο από τα παρακάτω τετράπλευρα «ανήκει» στα παραλληλόγραμμα;',
        'Τόσο το ορθογώνιο όσο και το τετράγωνο ανήκουν στα παραλληλόγραμμα',
        ['Μόνο τα πλάγια θεωρούνται παραλληλόγραμμα, το ορθογώνιο δεν ανήκει', 'Το τραπέζιο ανήκει στα παραλληλόγραμμα', 'Μόνο το τετράγωνο ανήκει, το ορθογώνιο δεν ανήκει'],
        'Τόσο το ορθογώνιο όσο και το τετράγωνο έχουν δύο ζεύγη παράλληλων απέναντι πλευρών, άρα πληρούν πλήρως τον ορισμό του παραλληλογράμμου!', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'Ο Γιώργος θέλει να φτιάξει ένα παραλληλόγραμμο με 4 καλαμάκια. Ποια από τις παρακάτω ομάδες μηκών ΜΠΟΡΕΙ να σχηματίσει παραλληλόγραμμο;',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        'Οι απέναντι πλευρές ενός παραλληλογράμμου πρέπει να είναι ίσες, άρα τα 4 καλαμάκια πρέπει να αποτελούν δύο ζεύγη ίσων μηκών (6, 6, 9, 9).', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, 'Για να φτιάξουμε ένα «ισοσκελές τραπέζιο», ποια από τις παρακάτω ομάδες μηκών πλευρών είναι η κατάλληλη;',
        'Πάνω βάση 5 cm, κάτω βάση 9 cm, δύο πλάγιες πλευρές από 6 cm',
        ['Πάνω βάση 7 cm, κάτω βάση 7 cm, δύο πλάγιες πλευρές από 6 cm', 'Και οι τέσσερις πλευρές 6 cm', 'Πάνω βάση 5 cm, κάτω βάση 9 cm, πλάγιες πλευρές 4 cm και 7 cm'],
        'Στο ισοσκελές τραπέζιο οι «δύο πλάγιες πλευρές πρέπει να είναι ίσες» και οι «δύο βάσεις άνισες» (αν και οι δύο βάσεις ήταν 7 cm, θα γινόταν παραλληλόγραμμο!).', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, 'Σε ένα τραπέζιο, πώς ονομάζονται οι δύο απέναντι πλευρές που είναι παράλληλες μεταξύ τους;',
        'Άνω και κάτω βάση', ['Οι δύο πλάγιες πλευρές', 'Διαγώνιοι', 'Ύψος και υποτείνουσα'],
        'Οι δύο απέναντι παράλληλες πλευρές ενός τραπεζίου ονομάζονται «άνω βάση» και «κάτω βάση» (ακόμη κι αν το τραπέζιο είναι γυρισμένο στο πλάι, οι παράλληλες πλευρές παραμένουν οι βάσεις του!).', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, 'Οι πτυσσόμενες σιδερένιες πύλες και οι κρεμάστρες ακορντεόν σχεδιάζονται συχνά με πλέγμα «παραλληλογράμμου». Ποια ιδιότητα του παραλληλογράμμου αξιοποιούν;',
        'Αλλάζει εύκολα σχήμα όταν το τραβάμε (δεν έχει σταθερότητα)', ['Δεν αλλάζει ποτέ σχήμα (έχει σταθερότητα)', 'Έχει μόνο ένα ζευγάρι παράλληλες πλευρές', 'Και οι τέσσερις γωνίες του είναι σταθερά ορθές'],
        'Το τρίγωνο έχει σταθερότητα και δεν παραμορφώνεται εύκολα, ενώ το παραλληλόγραμμο κινείται και ανοιγοκλείνει εύκολα, γι’ αυτό είναι κατάλληλο για πτυσσόμενες πύλες.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, 'Πόσες πλευρές και πόσες γωνίες έχει τόσο το παραλληλόγραμμο όσο και το τραπέζιο;',
        '4 πλευρές, 4 γωνίες', ['3 πλευρές, 3 γωνίες', '4 πλευρές, 2 γωνίες', '5 πλευρές, 5 γωνίες'],
        'Και τα δύο ανήκουν στα τετράπλευρα· το καθένα έχει 4 ευθύγραμμες πλευρές και 4 γωνίες.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'Σε έναν γεωπίνακα σχηματίσαμε ένα ορθογώνιο (άνω βάση 5 τετράγωνα, κάτω βάση 5 τετράγωνα). Αν τραβήξουμε μόνο την πάνω δεξιά γωνία του λαστιχένιου νήματος 2 τετράγωνα προς τα δεξιά (ώστε η άνω βάση να γίνει 7 τετράγωνα και η κάτω βάση 5), τι τετράπλευρο θα γίνει;',
        'Ορθογώνιο τραπέζιο', ['Παραλληλόγραμμο', 'Τετράγωνο', 'Ρόμβος'],
        'Η άνω και η κάτω βάση παραμένουν παράλληλες αλλά δεν είναι πια ίσες (7 ≠ 5), ενώ αριστερά διατηρούνται δύο ορθές γωνίες, άρα γίνεται «ορθογώνιο τραπέζιο»!',
        { mode: 'mc', trap: 'Μετακίνηση μίας κορυφής στον γεωπίνακα μετατρέπει παραλληλόγραμμο σε τραπέζιο' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, 'Πόσες ορθές γωνίες μπορεί να έχει «το πολύ» ένα τραπέζιο;',
        '2 νομίσματα', ['1 νόμισμα', '3 ημέρες', '4 αριθμοί'],
        'Αν ένα τετράπλευρο είχε 3 ορθές γωνίες, και η 4η γωνία θα ήταν υποχρεωτικά ορθή, οπότε θα γινόταν ορθογώνιο (με δύο ζευγάρια παράλληλες πλευρές, όχι πια τραπέζιο!). Άρα ένα τραπέζιο έχει το πολύ 2 ορθές γωνίες!',
        { mode: 'mc', trap: 'Ένα τραπέζιο δεν μπορεί να έχει 3 ή 4 ορθές γωνίες' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, 'Πόσες πλευρές με ίσο μήκος μπορεί να έχει «το πολύ» ένα τραπέζιο;',
        '3 πλευρές', ['2 πλευρές', '4 πλευρές', '0'],
        'Αν και οι 4 πλευρές είναι ίσες, γίνεται ρόμβος ή τετράγωνο (με δύο ζευγάρια παράλληλες πλευρές, όχι τραπέζιο)· όμως ένα ισοσκελές τραπέζιο όπου «άνω βάση = αριστερή πλάγια πλευρά = δεξιά πλάγια πλευρά» μπορεί να έχει 3 ίσες πλευρές!',
        { mode: 'mc', trap: 'Ένα τραπέζιο έχει το πολύ 3 ίσες πλευρές (με 4 γίνεται ρόμβος)' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, 'Αν περιστρέψουμε ένα τραπέζιο κατά 90° και το τοποθετήσουμε οριζόντια, ώστε οι παράλληλες απέναντι πλευρές του να βρεθούν αριστερά και δεξιά, παραμένει τραπέζιο;',
        'Ναι, το σχήμα δεν αλλάζει λόγω της κατεύθυνσης περιστροφής', ['Όχι, οι παράλληλες πλευρές ενός τραπεζίου πρέπει να είναι πάνω και κάτω', 'Γίνεται παραλληλόγραμμο', 'Γίνεται ορθογώνιο'],
        'Εφόσον εξακολουθεί να «έχει μόνο ένα ζευγάρι απέναντι παράλληλες πλευρές», όσες μοίρες κι αν περιστραφεί, παραμένει τραπέζιο!',
        { mode: 'mc', trap: 'Το σχήμα δεν αλλάζει μετά από περιστροφή' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, 'Αν σπρώξουμε πλάγια το πλαίσιο ενός ορθογωνίου ώστε να γίνει κοινό παραλληλόγραμμο, τι αλλάζει στα μήκη των τεσσάρων πλευρών και στις τέσσερις γωνίες του;',
        'Τα μήκη των 4 πλευρών δεν αλλάζουν· οι 4 ορθές γωνίες γίνονται 2 οξείες και 2 αμβλείες γωνίες',
        ['Οι 4 πλευρές μικραίνουν· οι 4 γωνίες παραμένουν ορθές', 'Οι απέναντι πλευρές δεν είναι πια ίσες· γίνεται τραπέζιο', 'Οι 4 πλευρές μεγαλώνουν· εμφανίζονται δύο ορθές γωνίες'],
        'Το μήκος των πλευρών του πλαισίου δεν άλλαξε, άρα οι απέναντι πλευρές παραμένουν ίσες και παράλληλες· όμως οι 4 γωνίες των 90° γίνονται 2 οξείες και 2 αμβλείες.',
        { mode: 'mc', trap: 'Όταν το πλαίσιο γέρνει, τα μήκη μένουν ίδια αλλά οι γωνίες αλλάζουν' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, 'Από τα σχήματα «τετράγωνο, ορθογώνιο, κοινό παραλληλόγραμμο, ορθογώνιο τραπέζιο, ισοσκελές τραπέζιο», πόσα έχουν «δύο ζευγάρια παράλληλες απέναντι πλευρές»; (Βαθμολογείται μόνο αν είναι όλα σωστά)',
        '3 είδη (τετράγωνο, ορθογώνιο, κοινό παραλληλόγραμμο)', ['1 είδος (μόνο το κοινό παραλληλόγραμμο)', '2 είδη (ορθογώνιο και τετράγωνο)', 'Και τα 5 είδη'],
        'Και τα δύο είδη τραπεζίου έχουν μόνο ένα ζευγάρι παράλληλες πλευρές· το τετράγωνο, το ορθογώνιο και το κοινό παραλληλόγραμμο είναι 3 σχήματα με δύο ζευγάρια παράλληλες πλευρές.',
        { mode: 'mc', trap: 'Στην ταξινόμηση τετραπλεύρων συχνά ξεχνάμε το τετράγωνο και το ορθογώνιο' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(Πρόβλημα) Ένα ισοσκελές τραπέζιο έχει άνω βάση ' + top + ' cm, κάτω βάση ' + bot + ' cm και μία πλάγια πλευρά ' + leg + ' cm. Αν τυλίξουμε μία κορδέλα μήκους 30 cm γύρω από το ισοσκελές τραπέζιο μία φορά, φτάνει η κορδέλα; Πόσα cm περισσεύουν ή λείπουν;',
        'Φτάνουν, του περισσεύουν ' + (30 - p) + ' cm', ['Δεν φτάνει, λείπουν ' + (30 - p) + ' cm', 'Φτάνουν, του περισσεύουν ' + (30 - top - bot - leg) + ' cm', 'Φτάνει ακριβώς'],
        'Και οι δύο πλάγιες πλευρές του ισοσκελούς τραπεζίου έχουν μήκος ' + leg + ' cm, περίμετρος = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm, περισσεύουν 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: 'Για την περίμετρο ισοσκελούς τραπεζίου πρέπει να προσθέσουμε και τις δύο πλάγιες πλευρές' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(Πρόβλημα σκέψης) Από ένα τραπέζιο με άνω βάση ' + top + ' cm, κάτω βάση ' + bot + ' cm και αριστερή πλάγια πλευρά ' + leg + ' cm, κόβουμε ευθεία παράλληλα προς την αριστερή πλάγια πλευρά, χωρίζοντάς το σε ένα παραλληλόγραμμο και ένα τρίγωνο. Πόσα cm είναι η βάση αυτού του τριγώνου;',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        'Η άνω και η κάτω βάση του παραλληλογράμμου που σχηματίζεται είναι και οι δύο ' + top + ' cm, άρα το υπόλοιπο μέρος της αρχικής κάτω βάσης (δηλαδή η βάση του τριγώνου) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: 'Σχέση βάσης τριγώνου και παραλληλογράμμου κατά τη διαίρεση τραπεζίου' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, 'Δες τα μήκη των τριών πλευρών του τριγώνου στην εικόνα. Τι είδους τρίγωνο είναι;',
        'Ισόπλευρο τρίγωνο', ['Σκαληνό τρίγωνο', 'Ορθογώνιο τρίγωνο', 'Αμβλυγώνιο τρίγωνο'],
        'Και οι τρεις πλευρές έχουν μήκος ' + s + ' cm (τρεις ίσες πλευρές), άρα είναι ισόπλευρο τρίγωνο.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, 'Δες τα μήκη των πλευρών του τριγώνου στην εικόνα. Τι είδους τρίγωνο είναι;',
        'Ισοσκελές τρίγωνο', ['Ισόπλευρο τρίγωνο', 'Σκαληνό τρίγωνο', 'Ορθογώνιο τρίγωνο'],
        'Έχει δύο πλευρές με ίσο μήκος ( ' + leg + ' cm η καθεμία) και μία διαφορετική, άρα είναι ισοσκελές τρίγωνο.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, 'Δες την εικόνα: αυτό το τρίγωνο έχει μία ορθή γωνία και οι τρεις πλευρές του έχουν διαφορετικά μήκη (6 cm, 8 cm, 10 cm). Πώς ονομάζεται;',
        'Ορθογώνιο τρίγωνο', ['Ισόπλευρο τρίγωνο', 'Ισοσκελές τρίγωνο', 'Ορθογώνιο ισοσκελές τρίγωνο'],
        'Έχει μία ορθή γωνία και τρεις άνισες πλευρές, άρα είναι ορθογώνιο τρίγωνο (όχι ισοσκελές).',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, 'Δες την εικόνα: αυτό το τρίγωνο έχει μία ορθή γωνία και οι δύο πλευρές που σχηματίζουν την ορθή γωνία έχουν μήκος ' + s + ' cm η καθεμία. Ποιες δύο ιδιότητες τριγώνου έχει ταυτόχρονα;',
        'Ορθογώνιο ισοσκελές τρίγωνο (είναι και ισοσκελές και ορθογώνιο)',
        ['Ορθογώνιο ισόπλευρο τρίγωνο', 'Ορθογώνιο σκαληνό τρίγωνο', 'Είναι μόνο ισοσκελές τρίγωνο, όχι ορθογώνιο'],
        'Έχει δύο ίσες πλευρές και μία ορθή γωνία, γι’ αυτό ονομάζεται «ορθογώνιο ισοσκελές τρίγωνο».',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, 'Μία πλευρά ενός ισόπλευρου τριγώνου έχει μήκος ' + s + ' εκατοστά. Πόσα εκατοστά είναι η περίμετρός του;',
        p + ' εκατοστά', [(s * 4) + ' εκατοστά', (s * 2) + ' εκατοστά', (s + 3) + ' εκατοστά'],
        'Το ισόπλευρο τρίγωνο έχει τρεις ίσες πλευρές: ' + s + ' × 3 = ' + p + ' εκατοστά.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, 'Με ένα σύρμα μήκους ' + p + ' cm φτιάχνουμε ακριβώς ένα ισόπλευρο τρίγωνο. Πόσα cm είναι η πλευρά του;',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        'Πλευρά = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, 'Η βάση ενός ισοσκελούς τριγώνου έχει μήκος ' + base + ' cm και μία πλάγια πλευρά ' + leg + ' cm. Πόσα cm είναι η περίμετρός του;',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        'Και οι δύο ίσες πλευρές είναι ' + leg + ' cm, περίμετρος = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, 'Η περίμετρος ενός ισοσκελούς τριγώνου είναι ' + p + ' cm και η βάση του έχει μήκος ' + base + ' cm. Πόσα cm είναι καθεμία από τις ίσες πλευρές του;',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        'Ίση πλευρά = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, 'Οι σκελετοί ποδηλάτων και οι μεταλλικές γέφυρες φτιάχνονται συχνά με «τριγωνική» δομή. Ποια ιδιότητα του τριγώνου αξιοποιούν;',
        'Είναι σταθερό και δεν παραμορφώνεται εύκολα (έχει σταθερότητα)', ['Μακραίνει και κονταίνει εύκολα', 'Οι τρεις πλευρές έχουν πάντα το ίδιο μήκος', 'Έχει πάντα ορθή γωνία'],
        'Όταν τα μήκη των τριών πλευρών ενός τριγώνου είναι σταθερά, το σχήμα του δεν μπορεί να αλλάξει· έχει πολύ μεγάλη σταθερότητα.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, 'Τι ιδιότητα έχουν οι τρεις εσωτερικές γωνίες ενός ισόπλευρου τριγώνου;',
        'Και οι τρεις γωνίες είναι ίσες μεταξύ τους (όλες οξείες)', ['Έχει μία ορθή γωνία και δύο οξείες', 'Έχει μία αμβλεία γωνία και δύο οξείες', 'Οι τρεις γωνίες έχουν διαφορετικό μέγεθος'],
        'Στο ισόπλευρο τρίγωνο οι τρεις πλευρές είναι ίσες και οι τρεις γωνίες είναι εντελώς ίσες (όλες οξείες 60°).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, 'Ποια από τις παρακάτω τριάδες μηκών πλευρών σχηματίζει «σκαληνό τρίγωνο»;',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        'Τα μήκη 5, 7, 9 είναι όλα διαφορετικά μεταξύ τους, άρα σχηματίζουν σκαληνό τρίγωνο.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, 'Πάνω στο τραπέζι υπάρχουν τέσσερα καλαμάκια μήκους 4 cm, 7 cm, 7 cm και 10 cm. Θέλουμε να διαλέξουμε 3 από αυτά για να φτιάξουμε ένα ισοσκελές τρίγωνο. Ποια μπορούμε να διαλέξουμε;',
        'Διαλέγουμε 7 cm, 7 cm και 4 cm (ή 7 cm, 7 cm και 10 cm)',
        ['Διαλέγουμε 4 cm, 7 cm και 10 cm', 'Μπορούμε να χρησιμοποιήσουμε μόνο και τα 4 μαζί', 'Δεν μπορούμε να φτιάξουμε ισοσκελές τρίγωνο'],
        'Πρέπει να πάρουμε τα δύο ίσα καλαμάκια των 7 cm για τις ίσες πλευρές, και μπορούμε να βάλουμε για βάση είτε τα 4 cm είτε τα 10 cm (7 + 7 > 10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, 'Σύμφωνα με τον ορισμό ταξινόμησης των Μαθηματικών Δημοτικού του Χονγκ Κονγκ, ποια από τις παρακάτω προτάσεις είναι «σωστή»;',
        'Όλα τα ισόπλευρα τρίγωνα ανήκουν στα ισοσκελή τρίγωνα',
        ['Τα ισόπλευρα τρίγωνα δεν ανήκουν στα ισοσκελή τρίγωνα', 'Όλα τα ισοσκελή τρίγωνα είναι ισόπλευρα τρίγωνα', 'Ένα ισόπλευρο τρίγωνο μπορεί να είναι ορθογώνιο τρίγωνο'],
        'Το ισοσκελές τρίγωνο ορίζεται ως τρίγωνο που «έχει τουλάχιστον δύο ίσες πλευρές». Το ισόπλευρο τρίγωνο έχει τρεις ίσες πλευρές, άρα σίγουρα έχει τουλάχιστον δύο ίσες πλευρές και ανήκει στα ισοσκελή!',
        { mode: 'mc', trap: 'Ορισμός εγκλεισμού στο Χονγκ Κονγκ: το ισόπλευρο ανήκει στο ισοσκελές' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, 'Πόσες ορθές γωνίες μπορεί να έχει «το πολύ» ένα τρίγωνο;',
        '1 νόμισμα', ['2 νομίσματα', '3 ημέρες', '0'],
        'Αν είχε 2 ορθές γωνίες, οι δύο πλευρές θα ήταν παράλληλες και δεν θα συναντιόντουσαν για να σχηματίσουν τρίτη κορυφή (και το άθροισμα των γωνιών θα ξεπερνούσε τις 180°). Άρα μπορεί να έχει το πολύ 1 ορθή γωνία!',
        { mode: 'mc', trap: 'Ένα τρίγωνο έχει το πολύ 1 ορθή γωνία' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'Η Ελένη λέει: «Μπορώ να σχεδιάσω ένα «ισόπλευρο ορθογώνιο τρίγωνο».» Συμφωνείς; Γιατί;',
        'Διαφωνώ, οι τρεις γωνίες του ισόπλευρου τριγώνου είναι ίσες (όλες οξείες), δεν μπορεί να έχει ορθή γωνία',
        ['Συμφωνώ, αν ισιώσουμε το ισόπλευρο τρίγωνο αποκτά ορθή γωνία', 'Συμφωνώ, αν κόψουμε ένα τετράγωνο στη μέση παίρνουμε ισόπλευρο ορθογώνιο τρίγωνο', 'Διαφωνώ, το ισόπλευρο τρίγωνο έχει αμβλεία γωνία'],
        'Αν κόψουμε ένα τετράγωνο στη μέση παίρνουμε «ισοσκελές» ορθογώνιο τρίγωνο (η υποτείνουσα είναι μεγαλύτερη από τις κάθετες πλευρές), σε καμία περίπτωση ισόπλευρο ορθογώνιο τρίγωνο! Κάθε ισόπλευρο τρίγωνο έχει υποχρεωτικά τρεις οξείες γωνίες των 60°!',
        { mode: 'mc', trap: 'Σύγχυση ορθογώνιου ισοσκελούς με ορθογώνιο ισόπλευρο' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, 'Ποια από τις παρακάτω ομάδες καλαμακιών «δεν μπορεί» να σχηματίσει τρίγωνο; (Πρόσεξε το άθροισμα των δύο μικρότερων πλευρών!)',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8· το άθροισμα των δύο μικρότερων πλευρών δεν φτάνει το μήκος της μεγαλύτερης πλευράς, οπότε δεν κλείνει για να σχηματίσει τρίγωνο!',
        { mode: 'mc', trap: 'Το άθροισμα των δύο μικρότερων πλευρών πρέπει να είναι μεγαλύτερο από την τρίτη πλευρά' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, 'Αν ενώσουμε άκρη με άκρη τρία καλαμάκια μήκους 4 cm, 5 cm και 9 cm, μπορούν να σχηματίσουν τρίγωνο;',
        'Όχι, γιατί 4 + 5 = 9, οπότε θα συμπέσουν σε μία ευθεία γραμμή',
        ['Ναι, σχηματίζουν σκαληνό τρίγωνο', 'Ναι, σχηματίζουν ορθογώνιο τρίγωνο', 'Ναι, σχηματίζουν ισοσκελές τρίγωνο'],
        'Το άθροισμα των δύο μικρότερων πλευρών πρέπει να είναι «αυστηρά μεγαλύτερο» από την τρίτη πλευρά (4 + 5 = 9 απλώνεται επίπεδα σε ευθεία γραμμή και δεν φτιάχνει τρίγωνο!).',
        { mode: 'mc', trap: 'Όταν το άθροισμα των δύο μικρότερων πλευρών ισούται με την τρίτη, δεν σχηματίζεται τρίγωνο' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, 'Ένα ισοσκελές τρίγωνο έχει δύο πλευρές μήκους 3 cm και 7 cm. Πόσα cm είναι η περίμετρός του; (Πρόσεξε να ελέγξεις αν μπορεί να σχηματιστεί!)',
        '17 cm', ['13 cm', 'Και τα 13 cm και τα 17 cm είναι σωστά', '10 cm'],
        'Αν η ίση πλευρά ήταν 3 cm: 3 + 3 = 6 < 7, δεν σχηματίζεται τρίγωνο! Άρα η ίση πλευρά πρέπει να είναι 7 cm, οι τρεις πλευρές είναι 7, 7, 3 και η περίμετρος = 7 + 7 + 3 = 17 cm!',
        { mode: 'fill', trap: 'Υπολογισμός περιμέτρου ισοσκελούς τριγώνου από δύο πλευρές με χρήση τριγωνικής ανισότητας για αποκλεισμό αδύνατων λύσεων' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(Πρόβλημα) Ξετυλίγουμε ένα σύρμα που σχηματίζει ακριβώς ένα τετράγωνο με πλευρά ' + sqS + ' cm και το ξανασχηματίζουμε σε ισόπλευρο τρίγωνο. Πόσα cm είναι η πλευρά αυτού του ισόπλευρου τριγώνου;',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        'Συνολικό μήκος σύρματος = ' + sqS + ' × 4 = ' + p + ' cm· πλευρά ισόπλευρου τριγώνου = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: 'Διατήρηση περιμέτρου σε μετατροπή σχημάτων' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(Ερώτηση σκέψης) Ένας φάκελος κρύβει ένα τρίγωνο και φαίνεται μόνο «μία οξεία γωνία». Τι είδους τρίγωνο μπορεί να είναι;',
        'Μπορεί να είναι οξυγώνιο, ορθογώνιο ή αμβλυγώνιο τρίγωνο',
        ['Είναι σίγουρα οξυγώνιο τρίγωνο', 'Είναι σίγουρα ισόπλευρο τρίγωνο', 'Σίγουρα δεν είναι αμβλυγώνιο τρίγωνο'],
        'Κάθε τρίγωνο έχει τουλάχιστον 2 οξείες γωνίες! Άρα μόνο από 1 οξεία γωνία δεν μπορούμε να ξέρουμε τις άλλες δύο — και τα τρία είδη τριγώνων είναι πιθανά!',
        { mode: 'mc', trap: 'Κάθε τρίγωνο έχει τουλάχιστον δύο οξείες γωνίες' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['Πύλη σχολείου', 'Προαύλιο', 'βιβλιοθήκη', 'Αίθουσα μουσικής', 'Κιόσκι', 'Τραπεζαρία', 'Αίθουσα εικαστικών', 'Αίθουσα εκδηλώσεων', 'Κήπος'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'βόρεια'], [7, 'νότια'], [5, 'ανατολικά'], [3, 'δυτικά']]);
      return H.mkQ(1, 'Δες τον χάρτη του σχολείου στην εικόνα: « ' + m.items[pack[0]] + ' » βρίσκεται από « ' + m.items[4] + ' » — προς ποια κατεύθυνση βρίσκεται;',
        pack[1], ['βόρεια', 'νότια', 'ανατολικά', 'δυτικά'].filter(function (x) { return x !== pack[1]; }),
        'Με κέντρο το ' + m.items[4] + ', ' + m.items[pack[0]] + ' βρίσκεται στα ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'βόρεια'], [7, 'νότια'], [5, 'ανατολικά'], [3, 'δυτικά']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, 'Δες το σχήμα: τι βρίσκεται « ' + m.items[4] + ' του» — ποιο μέρος είναι το [' + pack[1] + '];',
        m.items[pack[0]], bads,
        'Από ' + m.items[4] + ' και κοιτάς προς ' + pack[1] + ' Είναι ακριβώς το ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, 'Σε έναν συνηθισμένο χάρτη, αν επάνω είναι ο «Βορράς», ποια σημεία του ορίζοντα είναι ακριβώς αριστερά και ακριβώς δεξιά;',
        'Αριστερά είναι η Δύση, δεξιά είναι η Ανατολή', ['Αριστερά είναι η Ανατολή, δεξιά είναι η Δύση', 'Αριστερά είναι ο Νότος, δεξιά είναι ο Βορράς', 'Αριστερά είναι ο Βορράς, δεξιά είναι ο Νότος'],
        'Κανόνας χάρτη: «Επάνω Βορράς, κάτω Νότος, αριστερά Δύση, δεξιά Ανατολή».', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['ανατολικά', 'δυτικά'], ['δυτικά', 'ανατολικά'], ['βόρεια', 'νότια'], ['νότια', 'βόρεια']]);
      return H.mkQ(1, 'Ποια κατεύθυνση είναι ακριβώς αντίθετη από « ' + pack[0] + ' » ποια είναι η ακριβώς αντίθετη κατεύθυνση;',
        pack[1], [pack[0], pack[0] === 'ανατολικά' || pack[0] === 'δυτικά' ? 'βόρεια' : 'ανατολικά', pack[0] === 'ανατολικά' || pack[0] === 'δυτικά' ? 'νότια' : 'δυτικά'],
        'Η Ανατολή είναι αντίθετη με τη Δύση και ο Νότος με τον Βορρά, άρα η αντίθετη κατεύθυνση είναι ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, 'Δες το σχήμα: ο Γιώργος ξεκινά από « ' + m.items[0] + ' », προχωρά πρώτα 1 τετράγωνο ανατολικά και μετά 1 τετράγωνο νότια. Πού θα φτάσει;',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' → (ανατολικά) ' + m.items[1] + ' → (νότια) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, 'Δες το σχήμα: η Ελένη ξεκινά από « ' + m.items[6] + ' », προχωρά πρώτα 2 τετράγωνα βόρεια και μετά 1 τετράγωνο ανατολικά. Πού φτάνει;',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' 2 τετράγωνα βόρεια μέχρι το ' + m.items[0] + ', και μετά 1 τετράγωνο ανατολικά μέχρι το ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Δες την εικόνα: ξεκινώντας από το « ' + m.items[6] + ' » κατά μήκος των γραμμών του πλέγματος (χωρίς διαγώνια κίνηση), για να φτάσεις στο « ' + m.items[2] + ' », ποια από τις παρακάτω διαδρομές είναι σωστή;',
        '2 τετράγωνα ανατολικά και μετά 2 τετράγωνα βόρεια',
        ['2 τετράγωνα δυτικά και μετά 2 τετράγωνα βόρεια', '2 τετράγωνα ανατολικά και μετά 2 τετράγωνα νότια', '1 τετράγωνο ανατολικά και μετά 2 τετράγωνα βόρεια'],
        m.items[6] + ' βρίσκεται κάτω αριστερά, ' + m.items[2] + ' βρίσκεται πάνω δεξιά, οπότε χρειάζεται 2 τετράγωνα ανατολικά και 2 τετράγωνα βόρεια.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, 'Όταν χρησιμοποιούμε πυξίδα σε εξωτερικό χώρο για να βρούμε την κατεύθυνση, προς τα πού δείχνει πάντα η άκρη της βελόνας με το «N»;',
        'βόρεια', ['νότια', 'ανατολικά', 'δυτικά'],
        'Στα αγγλικά, το N σημαίνει North (Βορράς), το S σημαίνει South (Νότος), το E σημαίνει East (Ανατολή) και το W σημαίνει West (Δύση).', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, 'Στον χάρτη με τετράγωνα, κάθε 1 τετράγωνο αντιστοιχεί σε πραγματική απόσταση ' + stepM + ' m. Η Ελένη προχωρά πρώτα 2 τετράγωνα βόρεια και μετά ' + (steps - 2) + ' τετράγωνα ανατολικά. Πόσα μέτρα περπάτησε συνολικά;',
        dist + ' m', [(stepM * 2) + ' m', steps + ' m', (dist + stepM) + ' m'],
        'Περπάτησε συνολικά ' + steps + ' τετράγωνα: ' + stepM + ' × ' + steps + ' = ' + dist + ' m.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['Β', 'Ανατολικά'], ['Ανατολικά', 'Νότια'], ['Νότια', 'Δυτικά'], ['Δυτικά', 'Β']]);
      return H.mkQ(1, 'Αρχικά κοιτάς προς τα « ' + pack[0] + ' »· αφού στρίψεις κατά μία ορθή γωνία δεξιά, προς τα πού κοιτάς τώρα;',
        pack[1] + ' τετράγωνο', [pack[0] + ' τετράγωνο', pack[1] === 'Ανατολικά' || pack[1] === 'Δυτικά' ? 'νότια' : 'δυτικά', pack[1] === 'Ανατολικά' ? 'δυτικά' : 'ανατολικά'],
        'Στροφή δεξιά = στροφή 90° δεξιόστροφα (Β→Α→Ν→Δ→Β), από ' + pack[0] + ' προς ' + pack[1] + '.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Δες το σχήμα: το « ' + m.items[8] + ' » βρίσκεται από « ' + m.items[2] + ' » — προς ποια κατεύθυνση βρίσκεται;',
        'νότια', ['βόρεια', 'ανατολικά', 'δυτικά'],
        m.items[8] + ' Ανάμεσα σε ' + m.items[2] + ' βρίσκεται ακριβώς από κάτω, άρα είναι νότια.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Δες το σχήμα: το « ' + m.items[3] + ' » βρίσκεται από « ' + m.items[5] + ' » — προς ποια κατεύθυνση βρίσκεται;',
        'δυτικά', ['ανατολικά', 'βόρεια', 'νότια'],
        m.items[3] + ' Ανάμεσα σε ' + m.items[5] + ' βρίσκεται ακριβώς αριστερά, άρα είναι δυτικά.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, 'Δες την εικόνα: ο Κώστας ξεκινά από το « ' + m.items[0] + ' », προχωρά πρώτα 2 τετράγωνα ανατολικά, μετά 2 τετράγωνα νότια και τέλος 1 τετράγωνο δυτικά. Πού σταματάει;',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' → (Ανατολικά 2) ' + m.items[2] + ' → (Νότια 2) ' + m.items[8] + ' → (Δυτικά 1) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: 'Εντοπισμός θέσης μετά από διαδρομή τριών βημάτων' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, 'Δες την εικόνα: ο Νίκος ξεκινά από κάποιο μέρος, προχωρά πρώτα 1 τετράγωνο ανατολικά, μετά 1 τετράγωνο νότια και τελικά φτάνει στο « ' + m.items[5] + ' ». Από ποιο μέρος ξεκίνησε αρχικά;',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        'Για να βρούμε την αρχή, πηγαίνουμε αντίστροφα με αντίθετες κατευθύνσεις: από το ' + m.items[5] + ' 1 τετράγωνο βόρεια μέχρι το ' + m.items[2] + ', και μετά 1 τετράγωνο δυτικά πίσω στην αφετηρία ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: 'Αντίστροφη πορεία με αντίθετες κατευθύνσεις για εύρεση αφετηρίας' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'Ο Γιώργος, όταν πηγαίνει στο σχολείο, ξεκινά από το σπίτι του, περπατά πρώτα 300 m «βόρεια» και μετά 200 m «ανατολικά» και φτάνει στο σχολείο. Όταν σχολάει και επιστρέφει από τον ίδιο δρόμο στο σπίτι, πώς πρέπει να περπατήσει;',
        'Πρώτα 200 m δυτικά και μετά 300 m νότια',
        ['Πρώτα 300 m νότια και μετά 200 m δυτικά', 'Πρώτα 200 m ανατολικά και μετά 300 m βόρεια', 'Πρώτα 300 m δυτικά και μετά 200 m νότια'],
        'Για να επιστρέψουμε από τον ίδιο δρόμο πρέπει να κάνουμε «πρώτα το δεύτερο τμήμα και μετά το πρώτο» με «αντίθετη κατεύθυνση σε κάθε τμήμα»: πρώτα 200 m δυτικά και μετά 300 m νότια!',
        { mode: 'mc', trap: 'Λάθος σειρά διαδρομής στην επιστροφή' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Ανάμεσα σε ' + pl[1] + ' βρίσκεται 400 m ακριβώς νότια. Τότε ' + pl[1] + ' Ανάμεσα σε ' + pl[0] + ' σε ποια κατεύθυνση βρίσκεται;',
        'Ακριβώς βόρεια', ['Ακριβώς νότια', 'Ακριβώς ανατολικά', 'Ακριβώς δυτικά'],
        'Όταν αντιστρέφουμε το σημείο αναφοράς, παίρνουμε την αντίθετη κατεύθυνση: ' + pl[1] + ' Ανάμεσα σε ' + pl[0] + ' είναι ακριβώς βόρεια.',
        { mode: 'mc', trap: 'Αντιστροφή κατεύθυνσης όταν αλλάζει το σημείο αναφοράς' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, 'Όταν στέκεσαι κοιτώντας προς τον «Νότο», ποια κατεύθυνση βρίσκεται στα αριστερά σου; (Προσοχή: μην απαντήσεις μηχανικά αριστερά Δύση, δεξιά Ανατολή!)',
        'ανατολικά', ['δυτικά', 'βόρεια', 'νότια'],
        'Το «αριστερά Δύση, δεξιά Ανατολή» ισχύει μόνο όταν κοιτάς προς τον Βορρά! Όταν κοιτάς προς τον Νότο, έχεις στρίψει 180°, οπότε αριστερά γίνεται η Ανατολή και δεξιά η Δύση!',
        { mode: 'mc', trap: 'Λανθασμένη εφαρμογή του κανόνα «αριστερά Δύση, δεξιά Ανατολή» κοιτώντας προς τον Νότο' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'Ένα ρομπότ ξεκινά από την αφετηρία, προχωρά 4 τετράγωνα βόρεια, μετά 3 τετράγωνα ανατολικά και έπειτα 4 τετράγωνα νότια. Για να επιστρέψει κατευθείαν στην αφετηρία, πώς πρέπει να κινηθεί στο τέλος;',
        '3 τετράγωνα δυτικά', ['3 τετράγωνα ανατολικά', '4 τετράγωνα νότια', '4 τετράγωνα βόρεια'],
        'Τα 4 τετράγωνα βόρεια και τα 4 τετράγωνα νότια αλληλοαναιρούνται, άρα τώρα βρίσκεται 3 τετράγωνα ακριβώς ανατολικά από την αφετηρία· επομένως με 3 τετράγωνα δυτικά επιστρέφει στην αφετηρία!',
        { mode: 'mc', trap: 'Επιστροφή στην αφετηρία μετά την αναίρεση βόρειας και νότιας κίνησης' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(Πρόβλημα) Σε έναν ευθύ παραλιακό δρόμο με κατεύθυνση Ανατολή–Δύση, ο Μάρκος ξεκινά από την προβλήτα και τρέχει πρώτα ανατολικά ' + e + ' m, και μετά γυρίζει και τρέχει δυτικά ' + w + ' m. Πόσα μέτρα απέχει τώρα από την προβλήτα και προς ποια κατεύθυνση βρίσκεται σε σχέση με αυτήν;',
        'Απέχει από την προβλήτα ' + net + ' m, ανατολικά της προβλήτας',
        ['Απέχει από την προβλήτα ' + (e + w) + ' m, ανατολικά της προβλήτας', 'Απέχει από την προβλήτα ' + net + ' m, δυτικά της προβλήτας', 'Απέχει από την προβλήτα 200 m, δυτικά της προβλήτας'],
        'Πρώτα ανατολικά ' + e + ' m και μετά πίσω δυτικά ' + w + ' m, άρα η τελική μετατόπιση = ' + e + ' − ' + w + ' = ' + net + ' m και βρίσκεται ακόμα ανατολικά της προβλήτας (πρόσεξε ότι ρωτάει «πόσο μακριά από την προβλήτα», όχι πόσα μέτρα έτρεξε συνολικά: 700 m!).',
        { mode: 'mc', trap: 'Διάκριση μεταξύ «απόστασης από την αφετηρία» και «συνολικής διαδρομής»' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(Πρόβλημα) Δες την εικόνα: κάθε 1 γειτονικό τετράγωνο αντιστοιχεί σε 40 m (χωρίς διαγώνια κίνηση). Η Σοφία θέλει να πάει από το « ' + m.items[0] + ' » και φτάνει στο « ' + m.items[8] + ' », περνώντας όμως πρώτα από το « ' + m.items[4] + ' » για να πάρει κάτι. Πόσα τετράγωνα πρέπει να περπατήσει το λιγότερο; Πόσα μέτρα είναι συνολικά;',
        'Τουλάχιστον 4 τετράγωνα, συνολικά 160 m', ['Τουλάχιστον 2 τετράγωνα, συνολικά 80 m', 'Τουλάχιστον 3 τετράγωνα, συνολικά 120 m', 'Τουλάχιστον 5 τετράγωνα, συνολικά 200 m'],
        'Από πάνω αριστερά στο κέντρο είναι τουλάχιστον 2 τετράγωνα (1 ανατολικά, 1 νότια) και από το κέντρο κάτω δεξιά τουλάχιστον 2 τετράγωνα (1 ανατολικά, 1 νότια), σύνολο 4 τετράγωνα = 4 × 40 = 160 m.',
        { mode: 'word', svg: m.svg, trap: 'Συντομότερη διαδρομή σε πλέγμα και μετατροπή βημάτων σε μέτρα' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['μήλο', 'πορτοκάλι', 'Μπανάνα', 'Σταφύλι', 'Καρπούζι', 'Μάνγκο'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, 'Αριθμός ατόμων', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Δες το ραβδόγραμμα στην εικόνα (κάθε τετράγωνο αντιστοιχεί σε 1 μαθητή). Πόσοι μαθητές προτιμούν το « ' + b.cats[idx] + ' »;',
        b.vals[idx] + ' άτομα', [(b.vals[idx] + 1) + ' άτομα', (b.vals[idx] - 1) + ' άτομα', (b.vals[idx] * 2) + ' άτομα'],
        b.cats[idx] + ': το ύψος της ράβδου φτάνει στο ' + b.vals[idx] + ' άτομα.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Δες το ραβδόγραμμα στην εικόνα (κάθε τετράγωνο αντιστοιχεί σε 2 μαθητές). Πόσοι προτιμούν το « ' + b.cats[idx] + ' »;',
        b.vals[idx] + ' άτομα', [(b.vals[idx] / 2) + ' άτομα', (b.vals[idx] + 2) + ' άτομα', (b.vals[idx] - 2) + ' άτομα'],
        'Κάθε 1 τετράγωνο στον κατακόρυφο άξονα αντιστοιχεί σε 2 μαθητές· το ' + b.cats[idx] + ' καλύπτει ' + (b.vals[idx] / 2) + ' τετράγωνα = ' + b.vals[idx] + ' άτομα.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Δες το ραβδόγραμμα στην εικόνα (κάθε τετράγωνο αντιστοιχεί σε 5 μαθητές). Πόσοι προτιμούν το « ' + b.cats[idx] + ' »;',
        b.vals[idx] + ' άτομα', [(b.vals[idx] / 5) + ' άτομα', (b.vals[idx] + 5) + ' άτομα', (b.vals[idx] - 5) + ' άτομα'],
        'Κάθε 1 τετράγωνο αντιστοιχεί σε 5 μαθητές, άρα το ' + b.cats[idx] + ' έχει ' + b.vals[idx] + ' άτομα.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, 'Παρατήρησε το ραβδόγραμμα στην εικόνα. Σε πόσους μαθητές αντιστοιχεί κάθε «1 τετράγωνο» στον κατακόρυφο άξονα;',
        step + ' άτομα', [step === 1 ? '2 άτομα' : '1 μαθητής', step === 5 ? '10 μαθητές' : '5 άτομα', (step * 4) + ' άτομα'],
        'Στον κατακόρυφο άξονα, από το 0 στην πρώτη γραμμή η τιμή είναι ' + step + ', άρα κάθε τετράγωνο αντιστοιχεί σε ' + step + ' άτομα.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, 'Σύμφωνα με την εικόνα, ποιο φρούτο είναι το πιο δημοφιλές στους μαθητές;',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ': η ράβδος του είναι η ψηλότερη (' + mx + ' μαθητές), άρα είναι το πιο δημοφιλές.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, 'Σύμφωνα με την εικόνα, ποιο φρούτο επέλεξαν οι λιγότεροι μαθητές;',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ': η ράβδος του είναι η κοντύτερη (' + mn + ' μαθητές).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Σύμφωνα με την εικόνα, πόσους μαθητές ρώτησε συνολικά αυτή η έρευνα;',
        tot + ' παιδιά', [(tot - b.vals[0]) + ' παιδιά', (tot + step) + ' παιδιά', (tot / step) + ' παιδιά'],
        'Προσθέτουμε τους αριθμούς των τεσσάρων ομάδων: ' + b.vals.join(' + ') + ' = ' + tot + ' μαθητές.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, 'Σύμφωνα με το σχήμα, ποια είναι η διαφορά ανάμεσα στο πιο δημοφιλές και το λιγότερο δημοφιλές φρούτο (σε άτομα);',
        (mx - mn) + ' άτομα', [(mx + mn) + ' άτομα', mx + ' άτομα', ((mx - mn) / step) + ' άτομα'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' άτομα.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, 'Σε ένα ραβδόγραμμα όπου «1 τετράγωνο = 5 βιβλία», για να παραστήσουμε ' + val + ' βιβλία παραμυθιών, πόσα τετράγωνα ύψος πρέπει να έχει η ράβδος;',
        grids + ' τετραγωνάκια', [val + ' τετραγωνάκια', (grids + 1) + ' τετραγωνάκια', (grids * 2) + ' τετραγωνάκια'],
        val + ' ÷ 5 = ' + grids + ' τετραγωνάκια.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, 'Σύμφωνα με το σχήμα, πόσοι μαθητές προτιμούν « ' + b.cats[0] + ' » και το « ' + b.cats[1] + ' » συνολικά;',
        sum + ' άτομα', [Math.abs(b.vals[0] - b.vals[1]) + ' άτομα', (sum + 5) + ' άτομα', (b.vals[2] + b.vals[3]) + ' άτομα'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' άτομα.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, 'Για να φτιάξουμε ένα ολοκληρωμένο ραβδόγραμμα, πρέπει να περιλαμβάνουμε τίτλο, ονόματα κατηγοριών, κλίμακα στον κατακόρυφο άξονα, και πώς πρέπει να είναι το «πλάτος» κάθε ράβδου;',
        'Κάθε ράβδος να έχει ίσο πλάτος και οι αποστάσεις μεταξύ των ράβδων να είναι επίσης ίσες',
        ['Η ράβδος με τους περισσότερους ανθρώπους πρέπει να σχεδιάζεται πιο πλατιά', 'Μπορούμε να σχεδιάζουμε ό,τι πλάτος θέλουμε', 'Το ραβδόγραμμα δεν χρειάζεται τίτλο'],
        'Το ραβδόγραμμα χρησιμοποιεί μόνο το «μήκος (ύψος)» για να δείξει τις τιμές· το πλάτος κάθε ράβδου και οι αποστάσεις πρέπει να είναι ομοιόμορφα για να μην παραπλανούν τον αναγνώστη.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['μπάλα μπάσκετ', 'μπάλα ποδοσφαίρου', 'Κολύμβηση', 'Στίβος'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, 'Κοίταξε το διπλανό διάγραμμα: πόσες φορές περισσότεροι είναι όσοι συμμετέχουν στο «Ποδόσφαιρο» από όσους συμμετέχουν στο «Μπάσκετ»;',
        '2 φορές', ['10 φορές', '3 φορές', '4 φορές'],
        'Ποδόσφαιρο 20 άτομα ÷ Μπάσκετ 10 άτομα = 2 φορές.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Αριθμός ατόμων', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, 'Παρατήρησε το διπλανό ραβδόγραμμα (κάθε 1 τετράγωνο στον κατακόρυφο άξονα αντιστοιχεί σε 2 βιβλία, χωρίς αριθμούς στην κορυφή των ράβδων). Η ράβδος για « ' + cats[idx] + ' » σταματά ακριβώς στη μέση ανάμεσα σε δύο γραμμές (μισό τετράγωνο). Πόσα βιβλία δείχνει ότι δανείστηκαν;',
        vals[idx] + ' βιβλία', [(vals[idx] - 1) + ' βιβλία', (vals[idx] + 1) + ' βιβλία', ((vals[idx] - 1) / 2) + ' βιβλία'],
        '1 τετράγωνο αντιστοιχεί σε 2 βιβλία, άρα το «μισό τετράγωνο» αντιστοιχεί σε 1 βιβλίο! ' + cats[idx] + ' Ύψος ' + ((vals[idx] - 1) / 2) + ' τετράγωνα και μισό = ' + vals[idx] + ' βιβλία.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Αριθμός βιβλίων', true), trap: 'Ανάγνωση μισού τετραγώνου όταν 1 τετράγωνο = 2' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, 'Σε ένα ραβδόγραμμα όπου «1 τετράγωνο = 2 άτομα», για να παραστήσουμε ' + val + ' άτομα, πόσα τετράγωνα ύψος πρέπει να έχει η ράβδος;',
        whole + ' τετράγωνα και μισό', [val + ' τετραγωνάκια', (whole + 1) + ' τετραγωνάκια', whole + ' τετραγωνάκια'],
        val + ' ÷ 2 = ' + whole + ' τετράγωνα και μένει 1 άτομο· το 1 άτομο είναι μισό τετράγωνο, άρα πρέπει να σχεδιάσουμε ' + whole + ' τετράγωνα και μισό!',
        { mode: 'mc', trap: 'Οι περιττοί αριθμοί χρειάζονται μισό τετράγωνο όταν 1 τετράγωνο = 2' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['Ζωγραφική', 'Καλλιγραφία', 'Σκάκι', 'Τραγούδι'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, 'Σύμφωνα με το διάγραμμα, πόσα ακόμα άτομα πρέπει να προστεθούν στο τμήμα «Ζωγραφική», ώστε να έχει όσα άτομα και το δημοφιλέστερο τμήμα;',
        '15 άτομα', ['10 μαθητές', '25 άτομα', '35 άτομα'],
        'Το περισσότερο είναι η Καλλιγραφία με 25 άτομα, η Ζωγραφική έχει τώρα 10 άτομα, άρα χρειάζεται αύξηση 25 - 10 = 15 άτομα.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Αριθμός ατόμων', false), trap: 'Συμπλήρωση της διαφοράς μέχρι την μεγαλύτερη ομάδα' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['Κόκκινο', 'Μπλε', 'Κίτρινο', 'Πράσινο'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, 'Σύμφωνα με το διάγραμμα, πόσοι περισσότεροι είναι συνολικά όσοι προτιμούν το «Κόκκινο και Μπλε» από όσους προτιμούν το «Κίτρινο»;',
        '5 άτομα', ['25 άτομα', '10 μαθητές', '15 άτομα'],
        'Κόκκινο + Μπλε = 15 + 10 = 25 άτομα· είναι περισσότερα από το Κίτρινο (20 άτομα) κατά 25 - 20 = 5 άτομα.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Αριθμός ατόμων', false), trap: 'Ανάγνωση διαγράμματος σε δύο βήματα: πρώτα πρόσθεση, μετά αφαίρεση' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['Λεωφορείο', 'Μετρό', 'Μίνι μπας', 'Περπάτημα'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, 'Κοίταξε το διπλανό ραβδόγραμμα (κάθε 1 τετράγωνο στον κατακόρυφο άξονα = 2 άτομα). Πόσοι μαθητές καταμετρήθηκαν 【συνολικά】 στα τέσσερα μέσα μεταφοράς; (Πρόσεξε: κάθε τετράγωνο αντιστοιχεί σε 2 άτομα!)',
        '28 μαθητές', ['14 μαθητές', '24 μαθητές', '30 μαθητές'],
        'Τα άτομα σε κάθε ομάδα είναι 6 + 10 + 4 + 8 = 28 μαθητές (μη μετράς μόνο τα τετράγωνα 3 + 5 + 2 + 4 = 14!).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Αριθμός ατόμων', true), trap: 'Μέτρημα μόνο των τετραγώνων ξεχνώντας ότι 1 τετράγωνο = 2' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, 'Σύμφωνα με το διάγραμμα, πόσα βιβλία δανείστηκαν συνολικά τα τμήματα που δανείστηκαν 【πάνω από 12 βιβλία】;',
        '35 βιβλία', ['55 βιβλία', '20 βιβλία', '25 βιβλία'],
        'Πάνω από 12 βιβλία έχουν το 3B (15) και το 3C (20), συνολικά 15 + 20 = 35 βιβλία.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Αριθμός βιβλίων', false), trap: 'Πρόσθεση μετά από επιλογή με συνθήκη' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['τάρτα', 'Γλυκό ψωμάκι', 'Κρουασάν', 'Λουκανικόπιτα'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Το διπλανό διάγραμμα δείχνει την ποσότητα από 4 είδη αρτοσκευασμάτων που πουλήθηκαν σε έναν φούρνο σε 1 ώρα. Κάθε είδος κοστίζει ' + p + ' €. Πόσα € εισέπραξε συνολικά ο φούρνος αυτή την ώρα;',
        tot + ' ευρώ', [(20 * p) + ' ευρώ', (60 + p) + ' ευρώ', ((60 - 10) * p) + ' ευρώ'],
        'Συνολικά τεμάχια = 20 + 15 + 10 + 15 = 60 τεμάχια· συνολικές εισπράξεις = 60 × ' + p + ' = ' + tot + ' ευρώ.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Τεμάχια', false), trap: 'Ανάγνωση διαγράμματος για εύρεση αθροίσματος και πολλαπλασιασμός με την τιμή μονάδας' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['Άνοιξη', 'Καλοκαίρι', 'Φθινόπωρο'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Το τμήμα 3A έχει συνολικά ' + totalClass + ' μαθητές και ο καθένας διάλεξε μόνο μία αγαπημένη εποχή. Το διάγραμμα δείχνει ήδη πόσοι διάλεξαν την άνοιξη, το καλοκαίρι και το φθινόπωρο (κάθε 1 τετράγωνο = 2 άτομα). Πόσοι διάλεξαν τον «Χειμώνα»; Πόσα τετράγωνα ύψος πρέπει να σχεδιαστεί στο ραβδόγραμμα;',
        winter + ' άτομα, ' + (winter / 2) + ' τετραγωνάκια',
        [winter + ' άτομα, ' + winter + ' τετραγωνάκια', '8 άτομα, 4 τετράγωνα', '12 άτομα, 6 τετράγωνα'],
        'Άνοιξη + Καλοκαίρι + Φθινόπωρο = 6 + 10 + 8 = 24 άτομα· Χειμώνας = ' + totalClass + ' − 24 = ' + winter + ' άτομα· 1 τετράγωνο = 2 άτομα, άρα σχεδιάζουμε ' + winter + ' ÷ 2 = ' + (winter / 2) + ' τετράγωνα!',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Αριθμός ατόμων', false), trap: 'Εύρεση της κατηγορίας που λείπει και μετατροπή σε τετράγωνα' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["el"] = root.LM_MATH_BANKS_BY_LANG["el"] || {};
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"Γράψτε τον αριθμό «60028» ολογράφως: ______","εξήντα χιλιάδες είκοσι οκτώ",[],"Το ψηφίο των δεκάδων χιλιάδων είναι 6 (εξήντα χιλιάδες), τα ψηφία των χιλιάδων και των εκατοντάδων είναι και τα δύο 0, και τα ψηφία των δεκάδων και των μονάδων σχηματίζουν το είκοσι οκτώ, οπότε διαβάζεται «εξήντα χιλιάδες είκοσι οκτώ». | Σημείωση βαθμολόγησης: Λανθασμένη ορθογραφία ή παράλειψη λέξης βαθμολογείται με 0 μονάδες.","fill","Ανάγνωση και γραφή αριθμών με διαδοχικά εσωτερικά μηδενικά",null],[1,"Γράψτε τον αριθμό «ενενήντα τρεις χιλιάδες σαράντα» με ψηφία: ______","93040",[],"Το 9 στη θέση των δεκάδων χιλιάδων, το 3 στη θέση των χιλιάδων, το 0 στη θέση των εκατοντάδων, το 4 στη θέση των δεκάδων και το 0 στη θέση των μονάδων δίνουν το 93040. | Σημείωση βαθμολόγησης: 0 μονάδες αν οποιοδήποτε ψηφίο είναι λάθος.","fill","Εσωτερικά και τελικά μηδενικά κατά τη γραφή αριθμών με ψηφία",null],[1,"Στον αριθμό «74815»: (a) το ψηφίο «4» βρίσκεται στη θέση των ______· (b) το ψηφίο «7» αντιπροσωπεύει ______.","(a) χιλιάδων· (b) 70000",[],"Από δεξιά προς αριστερά, οι θέσεις είναι μονάδες, δεκάδες, εκατοντάδες, χιλιάδες και δεκάδες χιλιάδων. Το «4» βρίσκεται στη θέση των χιλιάδων· το «7» βρίσκεται στη θέση των δεκάδων χιλιάδων και έχει αξία 70000. | Σημείωση βαθμολόγησης: Για το (b), η απάντηση «δεκάδες χιλιάδων» αντί για «70000» βαθμολογείται με 0 μονάδες.","fill","Διάκριση μεταξύ ονομασίας θέσης ψηφίου και αξίας θέσης",null],[1,"Ποιος από τους παρακάτω αριθμούς έχει «8» στη θέση των δεκάδων χιλιάδων και «0» στη θέση των εκατοντάδων;","83045",["80345","38045","83405"],"Ο αριθμός 83045 έχει 8 στη θέση των δεκάδων χιλιάδων και 0 στη θέση των εκατοντάδων· ο 80345 έχει 0 στη θέση των χιλιάδων· ο 38045 έχει 3 στη θέση των δεκάδων χιλιάδων· ο 83405 έχει 0 στη θέση των δεκάδων. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για το 83045.","mc","Επιλογή αριθμών με βάση δύο συνθήκες αξίας θέσης",null],[1,"Διατάξτε τους παρακάτω αριθμούς σε αύξουσα σειρά (όλοι πρέπει να είναι σωστοί): 76420, 9986, 76240, 78015","9986 < 76240 < 76420 < 78015",[],"Πρώτα συγκρίνουμε το πλήθος των ψηφίων: ο τετραψήφιος αριθμός 9986 είναι ο μικρότερος. Έπειτα συγκρίνουμε τα ψηφία των χιλιάδων και των εκατοντάδων των τριών πενταψήφιων αριθμών: 76240 < 76420 < 78015. | Σημείωση βαθμολόγησης: Όλοι πρέπει να είναι σωστοί· συχνό λάθος είναι να κοιτάζουν μόνο το πρώτο ψηφίο «9» και να βάζουν το 9986 ως μεγαλύτερο.","fill","Τετραψήφιος παραπλανητικός αριθμός σε διάταξη πενταψήφιων· σωστή όλη η σειρά",null],[1,"Διαβάστε τον άβακα και γράψτε τον αριθμό που εμφανίζεται:\n(a) Με ψηφία: ______· (b) Ολογράφως: ______.","(a) 40520· (b) σαράντα χιλιάδες πεντακόσια είκοσι",[],"Δεκάδες χιλιάδων: 4, χιλιάδες: 0, εκατοντάδες: 5, δεκάδες: 2, μονάδες: 0, άρα 40520, που διαβάζεται «σαράντα χιλιάδες πεντακόσια είκοσι». | Σημείωση βαθμολόγησης: Τα (a) και (b) παίρνουν από το μισό της βαθμολογίας.","fill","Μηδενικά ως δεσμευτικά θέσης σε άβακα 5 στηλών",{"kind":"abacus_5col","columns":["ΔΧ","Χ","Ε","Δ","Μ"],"beads":[4,0,5,2,0]}],[2,"Μετρήστε αντίστροφα σύμφωνα με το μοτίβο και συμπληρώστε τα κενά: 50002, 50001, 50000, ______, ______, ______","49999, 49998, 49997",[],"Αφαιρούμε 1 κάθε φορά· το 50000 μείον 1 περνάει στις δεκάδες χιλιάδων δίνοντας 49999, και ακολουθούν τα 49998 και 49997. | Σημείωση βαθμολόγησης: Όλα πρέπει να είναι σωστά· συχνά λάθη είναι το 59999 ή το 4999.","fill","Αντίστροφη μέτρηση με αλλαγή δεκάδων χιλιάδων / χιλιάδων και δανεισμό",null],[2,"Χρησιμοποιήστε τις κάρτες αριθμών «0, 3, 5, 7, 8» μία φορά την καθεμία για να σχηματίσετε τον μικρότερο πενταψήφιο άρτιο αριθμό: ______","30578",[],"Το ψηφίο των δεκάδων χιλιάδων δεν μπορεί να είναι 0, οπότε επιλέγουμε το μικρότερο μη μηδενικό ψηφίο 3. Το ψηφίο των μονάδων πρέπει να είναι άρτιο: αν βάλουμε το 0 στις μονάδες παίρνουμε 35780, που είναι μεγαλύτερο από το να βάλουμε το 8 στις μονάδες και το 0 στις χιλιάδες παίρνοντας 30578. | Σημείωση βαθμολόγησης: Απαντήσεις 35780 ή 03578 βαθμολογούνται με 0 μονάδες.","fill","Το 0 δεν μπορεί να μπει στις δεκάδες χιλιάδων· περιορισμός άρτιου ψηφίου μονάδων",null],[2,"Χρησιμοποιήστε τις κάρτες αριθμών «0, 2, 4, 6, 9» για να σχηματίσετε έναν πενταψήφιο περιττό αριθμό μεγαλύτερο από 60000 και μικρότερο από 62000: ______","60249 (ή 60429)",[],"Για να είναι μεγαλύτερος από 60000 και μικρότερος από 62000, το ψηφίο των δεκάδων χιλιάδων πρέπει να είναι 6 και το ψηφίο των χιλιάδων 0. Για να είναι πενταψήφιος περιττός αριθμός, το ψηφίο των μονάδων πρέπει να είναι το μοναδικό περιττό ψηφίο, 9. Τα υπόλοιπα ψηφία 2 και 4 μπαίνουν στις θέσεις των εκατοντάδων και των δεκάδων, δίνοντας 60249 ή 60429. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για 60249 ή 60429.","fill","Συνδυασμός περιορισμού εύρους με συνθήκη περιττού αριθμού",null],[3,"Συνδεδεμένα ισόπλευρα τρίγωνα σχηματίζονται με σπίρτα: το Σχήμα 1 χρησιμοποιεί 3 σπίρτα, το Σχήμα 2 χρησιμοποιεί 5 σπίρτα, το Σχήμα 3 χρησιμοποιεί 7 σπίρτα και το Σχήμα 4 χρησιμοποιεί 9 σπίρτα. Ακολουθώντας αυτό το μοτίβο, το Σχήμα 8 χρειάζεται ______ σπίρτα συνολικά.","17",[],"Κάθε επιπλέον τρίγωνο χρειάζεται μόνο 2 ακόμη σπίρτα (μοιράζεται 1 πλευρά). Το Σχήμα n χρειάζεται 2 × n + 1 σπίρτα, άρα το Σχήμα 8 χρειάζεται 2 × 8 + 1 = 17 σπίρτα. | Σημείωση βαθμολόγησης: Η απάντηση 3 × 8 = 24 βαθμολογείται με 0 μονάδες.","fill","Λογική μοτίβου αριθμών με κοινές πλευρές",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"Συμπληρώστε τα κενά με τους κατάλληλους αριθμούς: 42059 = 40000 + ______ + 50 + ______","2000, 9",[],"Ο αριθμός 42059 αποτελείται από 4 δεκάδες χιλιάδων, 2 χιλιάδες, 5 δεκάδες και 9 μονάδες, άρα οι αριθμοί που λείπουν είναι 2000 και 9. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Αναπτυγμένη μορφή πενταψήφιου αριθμού",null],[2,"Χρησιμοποιήστε τις κάρτες αριθμών «0, 2, 4, 7, 9» μία φορά την καθεμία για να σχηματίσετε τον μεγαλύτερο πενταψήφιο περιττό αριθμό: ______","94207",[],"Για να γίνει ο αριθμός όσο το δυνατόν μεγαλύτερος, βάζουμε το μεγαλύτερο ψηφίο 9 στη θέση των δεκάδων χιλιάδων. Επειδή το ψηφίο των μονάδων πρέπει να είναι περιττό, κρατάμε το μικρότερο περιττό ψηφίο 7 για τη θέση των μονάδων, και διατάσσουμε τα 4, 2, 0 από το μεγαλύτερο στο μικρότερο στις θέσεις των χιλιάδων, εκατοντάδων και δεκάδων παίρνοντας 94207. | Σημείωση βαθμολόγησης: Η απάντηση 74209 ή η αγνόηση της συνθήκης περιττού (97420) βαθμολογείται με 0 μονάδες.","fill","Σχηματισμός του μεγαλύτερου πενταψήφιου περιττού αριθμού από πέντε κάρτες",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"Προσθέτουμε κατά στήλες από τη θέση των μονάδων με κρατούμενο: 3867 + 2594 = 6461. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Πρόσθεση τετραψήφιων αριθμών με διαδοχικά κρατούμενα",null],[1,"5003 - 1768 = ?","3235",[],"Αφαιρούμε με διαδοχικό δανεισμό μέσα από μηδενικά: 5003 - 1768 = 3235. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση· οι μαθητές συχνά ξεχνούν να μειώσουν τις εκατοντάδες και τις δεκάδες μετά τον δανεισμό.","fill","Αφαίρεση μέσα από διαδοχικά εσωτερικά μηδενικά",null],[1,"1425 - 678 - 349 = ?","398",[],"Υπολογίζουμε από αριστερά προς τα δεξιά: 1425 - 678 = 747· 747 - 349 = 398. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Διαδοχική αφαίρεση με δανεισμό",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"Μονάδες: 8 × 7 = 56 (κρατούμενο 5)· δεκάδες: 0 × 7 + 5 = 5· εκατοντάδες: 4 × 7 = 28, δίνοντας 2856. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Πολλαπλασιασμός τριψήφιου με μονοψήφιο με εσωτερικό μηδενικό",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42, και στη συνέχεια προσθέτουμε 3 μηδενικά στο τέλος για να πάρουμε 42000. | Σημείωση βαθμολόγησης: Λιγότερα ή περισσότερα μηδενικά βαθμολογούνται με 0 μονάδες.","fill","Πολλαπλασιασμός πολλαπλασίου του 1000 με μονοψήφιο αριθμό",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"Εκατοντάδες: 8 ÷ 8 = 1· δεκάδες: το 5 δεν διαιρείται με το 8, οπότε γράφουμε 0· 56 ÷ 8 = 7. Το πηλίκο είναι 107. | Σημείωση βαθμολόγησης: Το συχνό λάθος 17 (παράλειψη του 0 στις δεκάδες) βαθμολογείται με 0 μονάδες.","fill","Παράλειψη εσωτερικού μηδενικού στο πηλίκο",null],[1,"619 ÷ 6 = ? (Δώστε το πηλίκο και το υπόλοιπο)","103 … 1",[],"600 ÷ 6 = 100· 19 ÷ 6 = 3 με υπόλοιπο 1, άρα 619 ÷ 6 = 103 … 1. | Σημείωση βαθμολόγησης: Τόσο το πηλίκο όσο και το υπόλοιπο πρέπει να είναι σωστά· η παράλειψη του 0 στο πηλίκο (13 … 1) βαθμολογείται με 0 μονάδες.","fill","Μορφή διαίρεσης με υπόλοιπο",null],[2,"Ποια από τις παρακάτω διαιρέσεις «δεν έχει υπόλοιπο»;","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64 (τέλεια διαίρεση)· η 314 ÷ 5 έχει υπόλοιπο 4· η 429 ÷ 4 έχει υπόλοιπο 1· η 265 ÷ 3 έχει υπόλοιπο 1. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για το 512 ÷ 8.","mc","Έλεγχος διαιρετότητας και μηδενικού υπολοίπου",null],[3,"Στη διαίρεση «★ ÷ 7 = 28 … ▲», αν το υπόλοιπο ▲ είναι ο μεγαλύτερος δυνατός ακέραιος αριθμός, τότε ο διαιρετέος ★ = ______.","202",[],"Το υπόλοιπο πρέπει να είναι μικρότερο από τον διαιρέτη 7, οπότε το μεγαλύτερο υπόλοιπο είναι ▲ = 6. Ο διαιρετέος είναι ★ = 28 × 7 + 6 = 196 + 6 = 202. | Σημείωση βαθμολόγησης: Η χρήση του 7 ως υπόλοιπο (που δίνει 203) βαθμολογείται με 0 μονάδες.","fill","Εύρεση του μεγαλύτερου διαιρετέου με βάση το υπόλοιπο < διαιρέτης",null],[2,"Κάθε σελίδα ενός άλμπουμ γραμματοσήμων χωράει το πολύ 8 γραμματόσημα. Ο Άνσον θέλει να βάλει όλα τα 139 γραμματόσημα στο άλμπουμ. Πόσες σελίδες χρειάζεται τουλάχιστον; (Γράψτε την οριζόντια πράξη, την απάντηση και την τελική πρόταση)","18 σελίδες",[],"139 ÷ 8 = 17 (σελίδες) … 3 (γραμματόσημα)\nΤα 3 γραμματόσημα που περισσεύουν χρειάζονται ακόμη 1 σελίδα: 17 + 1 = 18 (σελίδες)\nΧρειάζεται τουλάχιστον 18 σελίδες. | Σημείωση βαθμολόγησης: Οριζόντια πράξη 139 ÷ 8 = 17 … 3 (1 μονάδα), προσθήκη 1 σελίδας και τελική πρόταση για 18 σελίδες (2 μονάδες)· η απάντηση μόνο 17 σελίδες χάνει τις μονάδες της απάντησης.","word","Λογική υπολοίπου: στρογγυλοποίηση προς τα πάνω (τουλάχιστον πόσες χρειάζονται)",null],[2,"Μια δασκάλα χειροτεχνίας κόβει μια κορδέλα μήκους 1 m σε κοντά κομμάτια των 8 cm το καθένα. Μπορούν να κοπούν το πολύ ______ κομμάτια, και περισσεύουν ______ cm κορδέλας.","12, 4",[],"Πρώτα μετατρέπουμε στην ίδια μονάδα: 1 m = 100 cm· 100 ÷ 8 = 12 (κομμάτια) … 4 (cm). Τα 4 cm που μένουν δεν επαρκούν για άλλο κομμάτι. | Σημείωση βαθμολόγησης: Όλα πρέπει να είναι σωστά· η παράλειψη μετατροπής του 1 m σε 100 cm είναι συχνό λάθος.","fill","Λογική υπολοίπου: στρογγυλοποίηση προς τα κάτω με μετατροπή μονάδων (m σε cm)",null],[3,"Η δασκάλα Εικαστικών έχει 189 ξυλομπογιές. Αφού τις μοιράσει ισόποσα σε 8 ομάδες, δίνει όλες τις ξυλομπογιές που περίσσεψαν στην Ομάδα 1. Πόσες ξυλομπογιές έχει συνολικά η Ομάδα 1; ______","28",[],"189 ÷ 8 = 23 (ξυλομπογιές) … 5 (ξυλομπογιές). Η Ομάδα 1 παίρνει 23 ξυλομπογιές συν τις 5 που περίσσεψαν: 23 + 5 = 28 ξυλομπογιές. | Σημείωση βαθμολόγησης: Η αναγραφή μόνο του πηλίκου 23 ή του υπολοίπου 5 βαθμολογείται με 0 μονάδες.","fill","Λογική υπολοίπου: απόδοση όλου του περισσεύματος σε μία ομάδα",null],[1,"Ένας φρουτοπαραγωγός συσκευάζει 144 αχλάδια σε σακούλες των 6 αχλαδιών η καθεμία, και έπειτα βάζει κάθε 4 σακούλες σε ένα κιβώτιο. Πόσα κιβώτια χρειάζεται συνολικά; (Γράψτε την οριζόντια πράξη, την απάντηση και την τελική πρόταση)","6 κιβώτια",[],"Αριθμός κιβωτίων που χρειάζονται: 144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6 (κιβώτια)\nΟ παραγωγός χρειάζεται 6 κιβώτια συνολικά. | Σημείωση βαθμολόγησης: Γίνεται δεκτό είτε 144 ÷ 6 ÷ 4 είτε 144 ÷ (6 × 4)· λανθασμένη οριζόντια πράξη βαθμολογείται με 0 μονάδες.","word","Συσκευασία δύο βημάτων με διαδοχική διαίρεση",null],[2,"Ένας πάγκος παιχνιδιών σε πανηγύρι έχει προσφορά «Ομάδα 4 ατόμων με $76». Ο Τζέιντεν και 3 συμμαθητές του παίζουν το παιχνίδι μαζί. Κατά μέσο όρο, κάθε άτομο πρέπει να πληρώσει $______.","19",[],"Ο Τζέιντεν και 3 συμμαθητές του είναι 1 + 3 = 4 άτομα συνολικά, που ταιριάζει με την προσφορά ομάδας 4 ατόμων: 76 ÷ 4 = $19. | Σημείωση βαθμολόγησης: Η διαίρεση με το 3 βαθμολογείται με 0 μονάδες.","fill","Κρυφή ποσότητα: ο πρωταγωνιστής συν 3 φίλοι",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"Πολλαπλασιάζουμε πριν αφαιρέσουμε: 48 × 9 = 432· 620 - 432 = 188. | Σημείωση βαθμολόγησης: Ο υπολογισμός από αριστερά προς τα δεξιά ως (620 - 48) × 9 βαθμολογείται με 0 μονάδες.","fill","Προτεραιότητα πράξεων: πολλαπλασιασμός πριν από την αφαίρεση",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"Υπολογίζουμε πρώτα μέσα στις παρενθέσεις: 134 - 58 = 76· έπειτα πολλαπλασιάζουμε: 7 × 76 = 532· τέλος αφαιρούμε: 850 - 532 = 318. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Πρώτα οι παρενθέσεις, έπειτα ο πολλαπλασιασμός",null],[2,"2348 - 3000 + 852 = ?","200",[],"Αναδιατάσσουμε τους όρους μαζί με τα πρόσημά τους ώστε να προσθέσουμε πριν αφαιρέσουμε: (2348 + 852) - 3000 = 3200 - 3000 = 200. | Σημείωση βαθμολόγησης: Οι αρνητικοί αριθμοί δεν διδάσκονται στη Γ΄ Δημοτικού· συνδυάζουμε τους δύο προσθετέους πριν αφαιρέσουμε το 3000.","fill","Αναδιάταξη όρων με τα πρόσημά τους για αποφυγή αρνητικών ενδιάμεσων τιμών",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"Βγάζουμε κοινό παράγοντα το 7: (36 + 64) × 7 = 100 × 7 = 700. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Χρήση επιμεριστικής ιδιότητας για σχηματισμό στρογγυλού αριθμού",null],[1,"Ένα τάμπλετ κοστίζει $4280. Ο Κέλβιν έχει αποταμιεύσει $1895 και η μικρότερη αδελφή του έχει αποταμιεύσει $1460. Αν ενώσουν τις οικονομίες τους για να αγοράσουν αυτό το τάμπλετ, πόσα χρήματα ακόμη χρειάζονται; (Πρέπει να χρησιμοποιήσετε παρενθέσεις για να γράψετε συνδυασμένη παράσταση)","$925",[],"Ποσό που χρειάζονται ακόμη: 4280 - (1895 + 1460) = 4280 - 3355 = 925 (δολάρια)\nΧρειάζονται $925 ακόμη. | Σημείωση βαθμολόγησης: Η εκφώνηση απαιτεί παρενθέσεις· η γραφή διαδοχικής αφαίρεσης χωρίς παρενθέσεις χάνει μονάδες μεθόδου.","word","Απαιτείται χρήση παρενθέσεων· εύρεση υπολοίπου ποσού μετά τη συγκέντρωση αποταμιεύσεων",null],[2,"Τα αθλητικά παπούτσια κόστιζαν αρχικά $385 το ζευγάρι και τώρα πωλούνται σε έκπτωση προς $298 το ζευγάρι. Η ομάδα μπάσκετ αγοράζει 6 ζευγάρια αθλητικά παπούτσια. Πόσο φθηνότερα είναι συνολικά; (Πρέπει να χρησιμοποιήσετε παρενθέσεις για να γράψετε την παράσταση)","$522",[],"Συνολικό ποσό που εξοικονομήθηκε: (385 - 298) × 6 = 87 × 6 = 522 (δολάρια)\nΕίναι $522 φθηνότερα συνολικά. | Σημείωση βαθμολόγησης: Παράσταση (385 - 298) × 6 (1 μονάδα), υπολογισμός και τελική πρόταση (2 μονάδες)· η εύρεση μόνο της τελικής τιμής πώλησης 298 × 6 βαθμολογείται με 0 μονάδες.","word","Διαφορά τιμής επί ποσότητα (πόσο φθηνότερα)· απαιτούνται παρενθέσεις",null],[1,"Μια κεραμική κούπα κοστίζει $58. Ένας ηλεκτρικός βραστήρας κοστίζει $45 λιγότερο από 4 κεραμικές κούπες. Πόσο κοστίζει ο ηλεκτρικός βραστήρας;","$187",[],"Τιμή του ηλεκτρικού βραστήρα: 58 × 4 - 45 = 232 - 45 = 187 (δολάρια)\nΟ ηλεκτρικός βραστήρας κοστίζει $187. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή παράσταση και απάντηση.","word","Μικτές πράξεις πολλαπλασιασμού και αφαίρεσης (πολλαπλάσιο μείον διαφορά)",null],[2,"Ένα κιβώτιο με πορτοκάλια έχει 54 πορτοκάλια, τα οποία είναι 38 περισσότερα από ένα κιβώτιο με πεπόνια. Ένα μανάβικο αγοράζει 7 κιβώτια με πεπόνια. Πόσα πεπόνια υπάρχουν συνολικά;","112",["266","378","644"],"Ένα κιβώτιο πορτοκάλια έχει 38 περισσότερα από ένα κιβώτιο πεπόνια, άρα ένα κιβώτιο πεπόνια έχει λιγότερα: 54 - 38 = 16 πεπόνια. Τα 7 κιβώτια έχουν 16 × 7 = 112 πεπόνια. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για το 112· η παραπλανητική επιλογή 644 = (54 + 38) × 7 ελέγχει την παγίδα «βλέπω 'περισσότερα', προσθέτω αμέσως».","mc","Αντίστροφη σύγκριση σε συνδυασμό με πολλαπλασιασμό",null],[1,"Μια αίθουσα εκδηλώσεων σχολείου χωρίζεται σε 5 τμήματα, με 125 θέσεις σε κάθε τμήμα. Κατά τη διάρκεια της Ημέρας Γονέων, έμειναν 48 κενές θέσεις στην αίθουσα. Πόσοι γονείς βρίσκονται στην αίθουσα;","577 γονείς",[],"Αριθμός γονέων: 125 × 5 - 48 = 625 - 48 = 577 (γονείς)\nΥπάρχουν 577 γονείς στην αίθουσα. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή παράσταση, απάντηση και μονάδα.","word","Πολλαπλασιασμός και έπειτα αφαίρεση για εύρεση κατειλημμένων θέσεων",null],[2,"Ένα αυτοκινητάκι μινιατούρα κοστίζει $95, που είναι $25 φθηνότερο από ένα λούτρινο παιχνίδι. Ένα κατάστημα δώρων πουλάει κατά μέσο όρο 5 λούτρινα παιχνίδια την ημέρα. Πόσα χρήματα εισπράττει το κατάστημα από την πώληση λούτρινων παιχνιδιών σε μία εβδομάδα; $______","4200",[],"Το αυτοκινητάκι μινιατούρα είναι $25 φθηνότερο από το λούτρινο παιχνίδι, άρα το λούτρινο παιχνίδι κοστίζει περισσότερο: 95 + 25 = $120. Υπάρχουν 7 ημέρες σε μία εβδομάδα, οπότε τα συνολικά έσοδα είναι 120 × 5 × 7 = $4200. | Σημείωση βαθμολόγησης: Συχνά λάθη περιλαμβάνουν τον υπολογισμό 95 - 25 ή τη λήθη ότι μία εβδομάδα έχει 7 ημέρες.","fill","Αντίστροφη σύγκριση συν κρυφή ποσότητα (7 ημέρες σε μία εβδομάδα)",null],[3,"Αν ♥ - 18 + 35 = 82, πόσο είναι το ♥;","65",["47","99","135"],"Δουλεύουμε αντίστροφα: 82 - 35 = 47· 47 + 18 = 65. Έλεγχος: 65 - 18 + 35 = 47 + 35 = 82. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για το 65.","mc","Αντίστροφος υπολογισμός για την επίλυση εξίσωσης με σύμβολο",null],[3,"Τα αναψυκτικά κοστίζουν $9 το κουτάκι σε ένα μίνι μάρκετ, με προσφορά «Αγοράστε 3, Πάρτε 1 Δωρεάν». Ο μπαμπάς θέλει να πάρει 12 κουτάκια αναψυκτικό. Ποιο είναι το ελάχιστο ποσό που πρέπει να πληρώσει; $______","81",[],"Κάθε πακέτο «Αγοράστε 3, Πάρτε 1 Δωρεάν» δίνει 4 κουτάκια. 12 ÷ 4 = 3 πακέτα, και ο μπαμπάς πληρώνει μόνο για 3 κουτάκια ανά πακέτο, άρα πληρώνει για 3 × 3 = 9 κουτάκια: 9 × 9 = $81. | Σημείωση βαθμολόγησης: Η απάντηση 9 × 12 = 108 ή η αφαίρεση μόνο 1 κουτακιού (99) βαθμολογείται με 0 μονάδες.","fill","Λογική ομαδοποίησης για προσφορές «Αγοράστε N, Πάρτε 1 Δωρεάν»",null],[1,"(145 + 55) × 6 = ?","1200",[],"Υπολογίζουμε πρώτα μέσα στις παρενθέσεις: 145 + 55 = 200· έπειτα πολλαπλασιάζουμε με το 6: 200 × 6 = 1200. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Πρόσθεση μέσα σε παρενθέσεις ακολουθούμενη από πολλαπλασιασμό με μονοψήφιο",null],[1,"1800 - (1120 + 295) = ?","385",[],"Υπολογίζουμε πρώτα μέσα στις παρενθέσεις: 1120 + 295 = 1415· έπειτα αφαιρούμε: 1800 - 1415 = 385. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Αφαίρεση με προηγούμενο υπολογισμό παρενθέσεων",null],[1,"Κάθε κιβώτιο μπισκότων περιέχει 8 κουτιά, και κάθε κουτί περιέχει 15 μπισκότα. Ένα σούπερ μάρκετ αγοράζει 5 κιβώτια μπισκότων. Πόσα μπισκότα υπάρχουν συνολικά;","600 μπισκότα",[],"Συνολικός αριθμός μπισκότων: 15 × 8 × 5 = 15 × 40 = 600 (μπισκότα)\nΥπάρχουν 600 μπισκότα συνολικά. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή παράσταση· η ομαδοποίηση 8 × 5 = 40 απλοποιεί τον νοερό υπολογισμό.","word","Διαδοχικός πολλαπλασιασμός για την εύρεση του συνόλου",null],[2,"Σε ένα σούπερ μάρκετ, 6 κονσέρβες κρέατος κοστίζουν $138 συνολικά. Η μαμά αγοράζει 4 κονσέρβες από το ίδιο προϊόν. Πόσα πρέπει να πληρώσει συνολικά;","$92",[],"Συνολικό ποσό πληρωμής: 138 ÷ 6 × 4 = 23 × 4 = 92 (δολάρια)\nΠρέπει να πληρώσει $92 συνολικά. | Σημείωση βαθμολόγησης: Παράσταση 138 ÷ 6 × 4 (1 μονάδα), υπολογισμός και τελική πρόταση (2 μονάδες).","word","Αναγωγή στη μονάδα: πρώτα εύρεση τιμής μονάδας, έπειτα πολλαπλασιασμός",null]],"MATH-P3-12-MONEY3":[[2,"Ένα απογευματινό μενού τσαγιού σε ένα φαστ φουντ κοστίζει $42. Υπάρχει ειδική προσφορά: «Αγοράστε ένα μενού και πάρτε το δεύτερο στη μισή τιμή». Η Σόνια και η ξαδέλφη της αγοράζουν μαζί 2 απογευματινά μενού. Πόσα πρέπει να πληρώσουν συνολικά; $______","63",[],"Το πρώτο μενού κοστίζει $42, και το δεύτερο στη μισή τιμή κοστίζει 42 ÷ 2 = $21. Συνολικό κόστος = 42 + 21 = $63. | Σημείωση βαθμολόγησης: Η αναγραφή μόνο της μισής τιμής ($21) ή του 42 × 2 = $84 βαθμολογείται με 0 μονάδες.","fill","Λογική προσφοράς «Δεύτερο είδος στη μισή τιμή»",null],[1,"(a) 2 χαρτονομίσματα των $50 μπορούν να ανταλλαχθούν με ______ κέρματα των $5· (b) 1 χαρτονόμισμα των $1000 μπορεί να ανταλλαχθεί με ______ χαρτονομίσματα των $20.","(a) 20· (b) 50",[],"(a) 50 × 2 = $100, και 100 ÷ 5 = 20 κέρματα· (b) 1000 ÷ 20 = 50 χαρτονομίσματα. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Ανταλλαγή χαρτονομισμάτων μεγάλης αξίας",null]],"MATH-P3-06-FRAC1":[[1,"(a) Το 7/12 είναι ______ κομμάτια του 1/12· (b) 9 κομμάτια του 1/9 ισούνται με τον ακέραιο αριθμό ______.","(a) 7· (b) 1",[],"Το 7/12 αποτελείται από 7 μέρη του 1/12· ένα κλάσμα του οποίου ο αριθμητής ισούται με τον παρονομαστή του, όπως το 9/9, ισούται με 1. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Έννοια των κλασματικών μονάδων",null],[2,"Το ορθογώνιο δεξιά χωρίζεται σε 10 ίσα μέρη, από τα οποία τα 3 μέρη είναι σκιασμένα. Ποιο κλάσμα ολόκληρου του σχήματος είναι «ασκίαστο (λευκό)»; ______ (Δώστε την απάντησή σας ως κλάσμα)","7/10",[],"Υπάρχουν 10 ίσα μέρη συνολικά και 3 μέρη είναι σκιασμένα. Η ερώτηση ζητά το λευκό (ασκίαστο) μέρος: 10 - 3 = 7 μέρη, που είναι τα 7/10 ολόκληρου του σχήματος. | Σημείωση βαθμολόγησης: Η παρανάγνωση της ερώτησης και η γραφή του σκιασμένου κλάσματος 3/10 βαθμολογείται με 0 μονάδες.","fill","Αναζήτηση του ασκίαστου μέρους αντί του σκιασμένου μέρους",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"Σε ποιο από τα παρακάτω σχήματα το σκιασμένο μέρος αντιπροσωπεύει το 1/3 ολόκληρου του σχήματος;","Σχήμα B",["Σχήμα A","Σχήμα C","Σχήμα D"],"Ένα κλάσμα απαιτεί το όλον να χωρίζεται σε ίσα μέρη. Μόνο το Σχήμα B είναι χωρισμένο σε 3 ίσα μέρη με 1 μέρος σκιασμένο. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για το Σχήμα B.","mc","Απαίτηση ίσων μερών για έγκυρο κλάσμα",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"Σε ένα συρτάρι υπάρχουν 5 αυτοκόλλητα με αστέρια και 8 αυτοκόλλητα με φεγγάρια. Ποιο κλάσμα όλων των αυτοκόλλητων είναι τα αυτοκόλλητα με αστέρια; ______ (Δώστε την απάντησή σας ως κλάσμα)","5/13",[],"Υπάρχουν 5 + 8 = 13 αυτοκόλλητα συνολικά, οπότε τα αυτοκόλλητα με αστέρια αποτελούν τα 5/13 όλων των αυτοκόλλητων. | Σημείωση βαθμολόγησης: Η χρήση του 8 ως παρονομαστή (5/8) βαθμολογείται με 0 μονάδες.","fill","Μέρος ενός συνόλου (πρέπει να αθροιστούν για να βρεθεί ο παρονομαστής)",null],[1,"Ποια από τις παρακάτω συγκρίσεις κλασμάτων είναι σωστή;","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"Για κλάσματα με τον ίδιο αριθμητή, όσο μικρότερος είναι ο παρονομαστής, τόσο μεγαλύτερο είναι το κλάσμα, οπότε η σύγκριση 3/5 > 3/11 είναι σωστή. Τα σύμβολα ανισότητας στις άλλες τρεις επιλογές είναι όλα ανεστραμμένα. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για το 3/5 > 3/11.","mc","Ίδιος αριθμητής: μεγαλύτερος παρονομαστής σημαίνει μικρότερο κλάσμα",null],[1,"Διατάξτε τα παρακάτω κλάσματα σε αύξουσα σειρά (όλα πρέπει να είναι σωστά): 4/7, 4/11, 4/5","4/11 < 4/7 < 4/5",[],"Οι αριθμητές είναι όλοι ίδιοι (4). Όσο μεγαλύτερος είναι ο παρονομαστής, τόσο μικρότερο είναι το κλάσμα, άρα 4/11 < 4/7 < 4/5. | Σημείωση βαθμολόγησης: Όλα πρέπει να είναι σωστά.","fill","Διάταξη κλασμάτων με τον ίδιο αριθμητή· σωστή όλη η σειρά",null],[2,"Συμπληρώστε έναν κατάλληλο ακέραιο αριθμό στην παρένθεση ώστε να ισχύει «5 / ( ___ ) > 5 / 9» (πρέπει να είναι γνήσιο κλάσμα): ______","6, 7 ή 8 (οποιοσδήποτε από αυτούς)",[],"Με τον ίδιο αριθμητή 5, για να είναι το κλάσμα μεγαλύτερο από 5/9, ο παρονομαστής πρέπει να είναι μικρότερος από 9. Για να παραμείνει γνήσιο κλάσμα, ο παρονομαστής πρέπει να είναι μεγαλύτερος από 5, άρα το 6, το 7 ή το 8 είναι όλα έγκυρα. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για 6, 7 ή 8· αριθμοί >= 9 βαθμολογούνται με 0 μονάδες.","fill","Εύρεση έγκυρου παρονομαστή για κλάσματα με τον ίδιο αριθμητή",null],[1,"Οι δύο χάρτινες λωρίδες ίσου μήκους παρακάτω αντιπροσωπεύουν το ίδιο όλον. Γράψτε το ισοδύναμο κλάσμα σύμφωνα με τα σκιασμένα μέρη: 4/6 = ( ___ ) / 3.","2",[],"Τα σκιασμένα μήκη των δύο λωρίδων είναι πανομοιότυπα: η επάνω λωρίδα δείχνει 4/6 και η κάτω λωρίδα δείχνει 2/3, άρα 4/6 = 2/3. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Αναγνώριση ισοδύναμων κλασμάτων από διαγράμματα ράβδων",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"Ένα ανθοπωλείο έχει 24 τουλίπες, από τις οποίες τα 5/8 είναι κόκκινες. Πόσες κόκκινες τουλίπες υπάρχουν; ______","15",[],"Χωρίζουμε τις 24 τουλίπες σε 8 ίσες ομάδες: 24 ÷ 8 = 3 τουλίπες ανά ομάδα. Οι κόκκινες τουλίπες αποτελούν 5 ομάδες: 3 × 5 = 15 τουλίπες. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Εύρεση κλάσματος ενός συνόλου αντικειμένων",null],[3,"Ένα κουτί σοκολατάκια έχει 20 κομμάτια. Τα σοκολατάκια μαύρης σοκολάτας αποτελούν τα 2/5 ολόκληρου του κουτιού, και τα σοκολατάκια λευκής σοκολάτας αποτελούν τα 3/4 «των υπολοίπων». Πόσα σοκολατάκια λευκής σοκολάτας υπάρχουν; ______","9",[],"Μαύρης σοκολάτας: 20 ÷ 5 × 2 = 8 κομμάτια. Υπόλοιπα σοκολατάκια: 20 - 8 = 12 κομμάτια. Τα λευκής σοκολάτας είναι τα 3/4 των υπολοίπων: 12 ÷ 4 × 3 = 9 κομμάτια. | Σημείωση βαθμολόγησης: Ο υπολογισμός των 3/4 του 20 (15 κομμάτια) αγνοώντας το «των υπολοίπων» βαθμολογείται με 0 μονάδες.","fill","Παγίδα δύο βημάτων «κλάσμα του υπολοίπου»",null],[3,"Ο Μάρκους έφαγε το 1/2 της πίτσας του, και η Κλόε έφαγε επίσης το 1/2 της πίτσας της. Πρέπει οι ποσότητες πίτσας που έφαγαν να είναι ίδιες;","Όχι απαραίτητα· εξαρτάται από το αν οι δύο αρχικές πίτσες είχαν το ίδιο μέγεθος",["Ναι, πρέπει να είναι ίδιες επειδή 1/2 = 1/2","Ο Μάρκους έφαγε περισσότερο","Η Κλόε έφαγε περισσότερο"],"Ένα κλάσμα αντιπροσωπεύει ένα μέρος ενός όλου. Αν οι δύο αρχικές πίτσες (τα σύνολα) έχουν διαφορετικό μέγεθος, το 1/2 της καθεμιάς θα έχει διαφορετικό πραγματικό μέγεθος. | Σημείωση βαθμολόγησης: Βασική εννοιολογική ερώτηση για κλάσματα διαφορετικών όλον.","mc","Το ίδιο κλάσμα διαφορετικών όλον δεν μπορεί να συγκριθεί άμεσα σε μέγεθος",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"Όταν προσθέτουμε ομώνυμα κλάσματα (με τον ίδιο παρονομαστή), διατηρούμε τον παρονομαστή 11 αμετάβλητο και προσθέτουμε τους αριθμητές: 3 + 2 + 4 = 9, δίνοντας 9/11. | Σημείωση βαθμολόγησης: Η πρόσθεση των παρονομαστών (που δίνει 9/33) βαθμολογείται με 0 μονάδες.","fill","Πρόσθεση ομώνυμων κλασμάτων (ποτέ δεν προσθέτουμε παρονομαστές)",null],[2,"Ένας μεγαλύτερος αδελφός αγόρασε μια πίτσα για να τη μοιραστεί με τη μικρότερη αδελφή του. «Έφαγαν ο καθένας» τα 2/7 της πίτσας. Ποιο κλάσμα της πίτσας έμεινε;","3/7 μιας πίτσας",[],"«Έφαγαν ο καθένας 2/7» σημαίνει αφαίρεση του 2/7 δύο φορές.\nΠίτσα που έμεινε: 1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7 (της πίτσας)\nΈμειναν τα 3/7 της πίτσας. | Σημείωση βαθμολόγησης: Η αφαίρεση του 2/7 μόνο μία φορά (παραλείποντας το «ο καθένας») βαθμολογείται με 0 μονάδες.","word","Αφαίρεση ομώνυμων κλασμάτων από 1 ακέραιο· κρυφό «ο καθένας έφαγε» (δύο μερίδες)",null],[1,"13/15 - 6/15 = ?","7/15",[],"Διατηρούμε τον κοινό παρονομαστή 15 αμετάβλητο και αφαιρούμε τους αριθμητές: 13 - 6 = 7, δίνοντας 7/15. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Αφαίρεση ομώνυμων κλασμάτων",null],[1,"Ο Χέιντεν έκανε τζόγκινγκ για 5/12 της ώρας και έπειτα σχοινάκι για 7/12 της ώρας. Πόσες ώρες αθλήθηκε συνολικά;","1 ώρα",[],"Συνολικός χρόνος άθλησης: 5/12 + 7/12 = 12/12 = 1 (ώρα)\nΑθλήθηκε 1 ώρα συνολικά. | Σημείωση βαθμολόγησης: Το 12/12 πρέπει να απλοποιηθεί σε 1 ώρα για πλήρη βαθμολογία.","word","Άθροισμα κλασμάτων που ισούται με 1 ολόκληρη ώρα",null]],"MATH-P3-08-MMKM":[[2,"Μετατροπή μονάδων: (a) 6 km 35 m = ______ m· (b) 4 kg 8 g = ______ g· (c) 70 mm = ______ cm.","(a) 6035· (b) 4008· (c) 7",[],"1 km = 1000 m, άρα 6000 + 35 = 6035 m· 1 kg = 1000 g, άρα 4000 + 8 = 4008 g· 1 cm = 10 mm, άρα 70 ÷ 10 = 7 cm. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό· οι απαντήσεις 635 για το (a) ή 408 / 48 για το (b) βαθμολογούνται με 0 μονάδες.","fill","Παγίδα εσωτερικών μηδενικών σε μετατροπές μονάδων βάσης 1000",null],[1,"Συμπληρώστε τα κενά με τις κατάλληλες μονάδες μέτρησης (mm / cm / m / km / g / kg):\n(a) Το πάχος ενός κέρματος $10 είναι περίπου 3 ______·\n(b) Το συνολικό μήκος της γέφυρας Χονγκ Κονγκ-Ζουχάι-Μακάο είναι περίπου 55 ______·\n(c) Το βάρος ενός μαθητή Γ΄ Δημοτικού είναι περίπου 28 ______.","(a) mm· (b) km· (c) kg",[],"Το πάχος ενός κέρματος είναι πολύ μικρό και μετριέται σε χιλιοστόμετρα (mm)· το μήκος μιας θαλάσσιας γέφυρας μετριέται σε χιλιόμετρα (km)· το βάρος ενός μαθητή μετριέται σε κιλά (kg). | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό· πρέπει να χρησιμοποιούνται τυπικές μετρικές μονάδες.","fill","Αίσθηση καθημερινών μονάδων μέτρησης",null],[2,"Ποιο από τα παρακάτω μήκη είναι το μεγαλύτερο;","3 km 450 m",["3 km 45 m","3405 m","345 m"],"Μετατρέπουμε όλα σε μέτρα για σύγκριση: 3 km 45 m = 3045 m· 3405 m = 3405 m· 3 km 450 m = 3450 m· 345 m = 345 m. Άρα το 3 km 450 m είναι το μεγαλύτερο. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για το 3 km 450 m.","mc","Σύγκριση μηκών που δίνονται σε μεικτές μονάδες",null],[2,"Μελετήστε το διάγραμμα του χάρακα (κάθε μεγάλη υποδιαίρεση είναι 1 cm· κάθε μικρή υποδιαίρεση είναι 1 mm):\n(a) Ο μαρκαδόρος έχει μήκος ______ mm· (b) Ο συνδετήρας είναι ______ mm κοντύτερος από τον μαρκαδόρο.","(a) 72· (b) 45",[],"Μήκος μαρκαδόρου = 82 - 10 = 72 mm· μήκος συνδετήρα = 82 - 55 = 27 mm· διαφορά = 72 - 27 = 45 mm. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό· η παράλειψη αφαίρεσης της αρχικής ένδειξης ή η απάντηση σε cm βαθμολογείται με 0 μονάδες.","fill","Μη μηδενικό σημείο εκκίνησης σε χάρακα· μετατροπή ανάγνωσης cm σε mm",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"Μαρκαδόρος","startMm":10,"endMm":82},{"name":"Συνδετήρας","startMm":55,"endMm":82}]}],[1,"Ποιο όργανο μέτρησης είναι καταλληλότερο για να μετρήσουμε με ακρίβεια το πάχος μιας γόμας;","Χάρακας εκατοστών",["Τροχός μέτρησης αποστάσεων","Μεζούρα","Μέτρο (χάρακας ενός μέτρου)"],"Μια γόμα έχει πάχος μόνο μερικά έως λίγο πάνω από δέκα χιλιοστόμετρα. Ένας χάρακας εκατοστών έχει λεπτές υποδιαιρέσεις χιλιοστομέτρων και είναι ο καταλληλότερος. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τον Χάρακα εκατοστών.","mc","Επιλογή κατάλληλου οργάνου μέτρησης για μικρό πάχος",null],[1,"Δείτε τον χάρτη αποστάσεων διαδρομών (σε km): Υπάρχουν δύο διαδρομές από τον Οικισμό προς το Κολυμβητήριο — μέσω της Στάσης Λεωφορείου (4 km + 5 km), ή μέσω του Πάρκου (6 km + 4 km). Ο μπαμπάς οδηγεί από τον Οικισμό στο Κολυμβητήριο. Η συντομότερη απόσταση είναι ______ km.","9",[],"Μέσω Στάσης Λεωφορείου: 4 + 5 = 9 km· μέσω Πάρκου: 6 + 4 = 10 km· η συντομότερη απόσταση είναι 9 km. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Σύγκριση αποστάσεων πολλαπλών διαδρομών για εύρεση της συντομότερης πορείας",{"kind":"route_distance_map","nodes":["Οικισμός","Στάση Λεωφορείου","Πάρκο","Κολυμβητήριο"],"edges":[["Οικισμός","Στάση Λεωφορείου",4],["Στάση Λεωφορείου","Κολυμβητήριο",5],["Οικισμός","Πάρκο",6],["Πάρκο","Κολυμβητήριο",4]]}],[1,"(a) 8 m 60 cm = ______ cm· (b) 35 km = ______ m.","(a) 860· (b) 35000",[],"1 m = 100 cm, άρα 800 + 60 = 860 cm· 1 km = 1000 m, άρα 35 × 1000 = 35000 m. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Μετατροπή σύνθετων μονάδων (m και cm) και km σε απλές μονάδες",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g (όλα πρέπει να είναι σωστά)","5, 84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g. | Σημείωση βαθμολόγησης: Όλα πρέπει να είναι σωστά.","fill","Μετατροπή απλής μονάδας βάρους σε σύνθετες μονάδες",null],[1,"Μια παπάγια ζυγίζει 1680 g. Είναι 1450 g ελαφρύτερη από ένα καρπούζι. Πόσα γραμμάρια ζυγίζει το καρπούζι;","3130 g",[],"Η παπάγια είναι ελαφρύτερη από το καρπούζι, άρα το καρπούζι είναι βαρύτερο.\nΒάρος του καρπουζιού: 1680 + 1450 = 3130 (g)\nΤο καρπούζι ζυγίζει 3130 g. | Σημείωση βαθμολόγησης: Η αφαίρεση μόλις δουν τη λέξη «ελαφρύτερη» βαθμολογείται με 0 μονάδες.","word","Αντίστροφη σύγκριση βάρους (ελαφρύτερη από)",null],[3,"Μελετήστε το διάγραμμα της ισορροπημένης ζυγαριάς. Κάθε αχλάδι ζυγίζει ______ g.","120",[],"Συνολική μάζα των σταθμών = 200 + 100 + 50 + 10 = 360 g· κάθε αχλάδι ζυγίζει 360 ÷ 3 = 120 g. | Σημείωση βαθμολόγησης: Η απάντηση μόνο με το συνολικό βάρος 360 g χωρίς διαίρεση με το 3 βαθμολογείται με 0 μονάδες.","fill","Άθροιση σταθμών ζυγαριάς και έπειτα διαίρεση για εύρεση βάρους μονάδας",{"kind":"balance_scale","left":[{"item":"Αχλάδι","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"Σύμφωνα με το διάγραμμα της ισορροπημένης ζυγαριάς, το βάρος 1 ▲ ισούται με το βάρος ______ ■.","4",[],"2 ▲ = 8 ■, άρα 1 ▲ = 8 ÷ 2 = 4 ■. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Ισοδύναμη αντικατάσταση βάρους με σύμβολα σε ζυγαριά",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"Ένα μεταλλικό κουτί με κέικ φεγγαριού (μαζί με το κουτί) ζυγίζει 1 kg 250 g στη ζυγαριά. Δεδομένου ότι το άδειο κουτί ζυγίζει 380 g, το καθαρό βάρος των κέικ φεγγαριού μέσα είναι ______ g.","870",[],"1 kg 250 g = 1250 g· καθαρό βάρος κέικ = 1250 - 380 = 870 g. | Σημείωση βαθμολόγησης: Μετατρέψτε πρώτα τις σύνθετες μονάδες σε γραμμάρια πριν αφαιρέσετε.","fill","Μικτό βάρος μείον βάρος άδειου δοχείου (απόβαρο)",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL· (b) 3 L 40 mL = ______ mL· (c) 2007 mL = ______ L ______ mL.","(a) 8005· (b) 3040· (c) 2, 7",[],"1 L = 1000 mL. (a) 8000 + 5 = 8005· (b) 3000 + 40 = 3040· (c) 2007 = 2000 + 7 = 2 L 7 mL. | Σημείωση βαθμολόγησης: Κάθε υποερώτημα πρέπει να είναι εντελώς σωστό· οι απαντήσεις 805 ή 85 για το (a) βαθμολογούνται με 0 μονάδες.","fill","Διπλά εσωτερικά μηδενικά κατά τη μετατροπή L σε mL",null],[1,"Συμπληρώστε τα κενά με τις κατάλληλες μονάδες χωρητικότητας (L / mL):\n(a) Ένα κουτάκι παγωμένου τσαγιού λεμόνι περιέχει περίπου 250 ______·\n(b) Η χωρητικότητα μιας οικιακής κατσαρόλας σούπας είναι περίπου 4 ______·\n(c) Η χωρητικότητα ενός ηλεκτρικού βραστήρα είναι περίπου 2000 ______.","(a) mL· (b) L· (c) mL",[],"Ένα ρόφημα σε χάρτινη συσκευασία μετριέται σε mL· μια κατσαρόλα σούπας χωράει περίπου 4 L· τα 2000 mL ισούνται με 2 L, που ταιριάζουν σε έναν ηλεκτρικό βραστήρα (τα 2000 L θα ήταν υπερβολικά μεγάλα). | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό· στο (c) χρησιμοποιείται σκόπιμα το 2000 για έλεγχο της αντιστοίχισης μεγέθους αριθμού και μονάδας.","fill","Τυπικές μονάδες χωρητικότητας (L / mL) με αίσθηση μεγέθους αριθμού-μονάδας",null],[1,"Ποιο από τα παρακάτω καθημερινά δοχεία έχει χωρητικότητα μεγαλύτερη από 1 L;","Κουβάς μπάνιου",["Φλιτζάνι καφέ","Κουτάκι αναψυκτικού","Μπολ ρυζιού"],"Ένα φλιτζάνι καφέ, ένα κουτάκι αναψυκτικού (περίπου 330 mL) και ένα μπολ ρυζιού χωρούν όλα λιγότερο από 1 L· ένας κουβάς μπάνιου χωράει περίπου 8–10 L, που είναι περισσότερο από 1 L. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τον Κουβά μπάνιου.","mc","Καθημερινή αίσθηση σύγκρισης χωρητικότητας με 1 L",null],[1,"Μελετήστε το διάγραμμα του δοσομετρικού δοχείου των 500 mL (κάθε μεγάλη υποδιαίρεση είναι 100 mL, χωρισμένη σε 2 μικρές υποδιαιρέσεις των 50 mL η καθεμία). Υπάρχουν ______ mL νερού στο δοσομετρικό δοχείο.","350",[],"300 mL συν 1 μικρή υποδιαίρεση (50 mL) = 350 mL. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Ανάγνωση μικρών υποδιαιρέσεων κλίμακας σε δοσομετρικό δοχείο",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"Μια κανάτα και ένα θερμός γεμίζουν μέχρι επάνω με νερό, και όλο το νερό αδειάζεται σε δοσομετρικά δοχεία. Η διαφορά χωρητικότητας ανάμεσα στην κανάτα και το θερμός είναι ______ mL.","750",[],"Χωρητικότητα της κανάτας = 1400 mL· χωρητικότητα του θερμός = 650 mL· διαφορά = 1400 - 650 = 750 mL. | Σημείωση βαθμολόγησης: Δώστε προσοχή στις διαφορετικές μέγιστες κλίμακες και στα διαστήματα υποδιαίρεσης των δύο δοσομετρικών δοχείων.","fill","Αφαίρεση ενδείξεων από δύο δοσομετρικά δοχεία με διαφορετικές κλίμακες",{"kind":"measuring_cup_compare","cupA":{"name":"Κανάτα","maxMl":2000,"waterMl":1400},"cupB":{"name":"Θερμός","maxMl":1000,"waterMl":650}}],[1,"Ένας μεγάλος κουβάς γεμίζει μέχρι επάνω με νερό και όλο το νερό αδειάζεται σε δύο δοσομετρικά δοχεία των 2 L. Το πρώτο δοσομετρικό δοχείο είναι εντελώς γεμάτο, και η στάθμη του νερού στο δεύτερο δοχείο φτάνει στην ένδειξη 800 mL. Η χωρητικότητα του μεγάλου κουβά είναι ______ mL.","2800",[],"2 L = 2000 mL· 2000 + 800 = 2800 mL. | Σημείωση βαθμολόγησης: Η απάντηση «2 L 800 mL» αντί της μετατροπής στη μοναδική μονάδα «mL» όπως ζητείται χάνει μονάδες.","fill","Συνολική χωρητικότητα σε περισσότερα από ένα δοσομετρικά δοχεία",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 L χυμού φρούτων μπορεί να γεμίσει εντελώς 4 ίδια ποτήρια. Η χωρητικότητα κάθε ποτηριού είναι ______ mL.","250",[],"1 L = 1000 mL· 1000 ÷ 4 = 250 mL. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Ισόποση διαίρεση χωρητικότητας 1 L",null],[3,"Το φλιτζάνι P, το οποίο έχει χωρητικότητα «μικρότερη από 1 L», γεμίζεται με νερό και όλο το νερό αδειάζεται σε μια άδεια κανάτα Q. Η κανάτα Q δεν έχει γεμίσει ακόμη. Ποιο από τα παρακάτω συμπεράσματα «πρέπει να είναι σωστό»;","Η χωρητικότητα του φλιτζανιού P είναι μικρότερη από αυτή της κανάτας Q",["Η χωρητικότητα της κανάτας Q είναι μεγαλύτερη από 1 L","Η χωρητικότητα της κανάτας Q είναι μικρότερη από 1 L","Το φλιτζάνι P και η κανάτα Q έχουν την ίδια χωρητικότητα"],"Εφόσον όλο το νερό από το P δεν μπορεί να γεμίσει το Q, η χωρητικότητα του Q πρέπει να είναι μεγαλύτερη από του P (άρα το P είναι μικρότερο). Ωστόσο, το Q θα μπορούσε να είναι 800 mL (λιγότερο από 1 L) ή 1500 mL (περισσότερο από 1 L), οπότε καμία σύγκριση με το 1 L δεν είναι βέβαιη. | Σημείωση βαθμολόγησης: Κλασική παγίδα ανώτερου λογικού συλλογισμού.","mc","Λογικό συμπέρασμα όταν ένα δοχείο δεν γεμίζει",null],[1,"Ένα μπουκάλι χυμού πορτοκαλιού περιέχει 2 L. Ο Ίθαν ήπιε 450 mL από αυτό. Πόσα χιλιοστόλιτρα χυμού πορτοκαλιού έμειναν στο μπουκάλι;","1550 mL",[],"2 L = 2000 mL.\nΧυμός πορτοκαλιού που έμεινε: 2000 - 450 = 1550 (mL)\nΈμειναν 1550 mL χυμού πορτοκαλιού στο μπουκάλι. | Σημείωση βαθμολόγησης: Η παράλειψη μετατροπής των 2 L σε 2000 mL και ο υπολογισμός 450 - 2 βαθμολογείται με 0 μονάδες.","word","Ενοποίηση L και mL πριν από την αφαίρεση",null]],"MATH-P3-09-TIME24":[[1,"Όταν ο δευτερολεπτοδείκτης στην πρόσοψη ενός ρολογιού μετακινείται κατά 60 μικρές υποδιαιρέσεις (1 πλήρη περιστροφή), πόσος χρόνος έχει περάσει;","1 λεπτό",["1 δευτερόλεπτο","1 ώρα","60 λεπτά"],"1 μικρή υποδιαίρεση για τον δευτερολεπτοδείκτη είναι 1 δευτερόλεπτο, άρα 60 μικρές υποδιαιρέσεις είναι 60 δευτερόλεπτα = 1 λεπτό. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για το 1 λεπτό.","mc","1 πλήρης περιστροφή του δευτερολεπτοδείκτη ισούται με 1 λεπτό",null],[1,"Ο Σάιρους άρχισε να δένει τα κορδόνια του όταν το χρονόμετρο έδειχνε `00:14` και τελείωσε όταν έδειχνε `00:41`. Του πήρε ______ δευτερόλεπτα να δέσει τα κορδόνια του.","27",[],"41 - 14 = 27 δευτερόλεπτα. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Χρόνος σε δευτερόλεπτα που μεσολάβησε σε χρονόμετρο",null],[1,"Ποια από τις παρακάτω ώρες είναι ίδια με την `21:08` σε 24ωρη μορφή;","9:08 μ.μ.",["9:08 π.μ.","1:08 μ.μ.","11:08 μ.μ."],"21 - 12 = 9, που είναι το βράδυ (μ.μ.), άρα είναι 9:08 μ.μ. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για το 9:08 μ.μ.","mc","Μετατροπή 24ωρης ώρας σε 12ωρη ώρα",null],[2,"Γράψτε τις παρακάτω ώρες σε «24ωρη μορφή» (όλες πρέπει να είναι σωστές):\n(a) 4:05 μ.μ. = ______·\n(b) 12:25 π.μ. (μετά τα μεσάνυχτα) = ______·\n(c) 12:30 μ.μ. = ______.","(a) 16:05· (b) 00:25· (c) 12:30",[],"Προσθέτουμε 12 στις 4 μ.μ. για να πάρουμε 16:05· η ώρα 12:25 π.μ. μετά τα μεσάνυχτα γράφεται 00:25 σε 24ωρη μορφή· η ώρα 12:30 μ.μ. μετά το μεσημέρι μένει 12:30 χωρίς να προσθέσουμε 12. | Σημείωση βαθμολόγησης: Όλες πρέπει να είναι σωστές· η γραφή 12:25 για το (b), ή 24:30 / 00:30 για το (c) βαθμολογείται με 0 μονάδες.","fill","Μετατροπές μεσάνυχτα 00:xx και μεσημέρι 12:xx· σωστές όλες οι απαντήσεις",null],[1,"Μια κοινοτική βιβλιοθήκη είναι ανοιχτή από τις `09:30` έως τις `20:30`. Πόσες ώρες είναι ανοιχτή η βιβλιοθήκη την ημέρα; ______ ώρες","11",[],"20:30 μείον 09:30 = 11 ώρες. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Συνολικές ώρες λειτουργίας που διασχίζουν το μεσημέρι",null],[1,"Οι ώρες αναχώρησης του πλοίου από το Σέντραλ προς τη Νήσο Λάμα είναι: `07:15, 07:45, 08:15, 08:45`. Ένα πλοίο αναχωρεί κάθε ______ λεπτά. Το επόμενο πλοίο θα αναχωρήσει στις ______ (δώστε την απάντησή σας σε 24ωρη μορφή).","30, 09:15",[],"Τα διαδοχικά πλοία απέχουν 30 λεπτά· 08:45 συν 30 λεπτά είναι 09:15. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό· η 24ωρη ώρα πρέπει να γράφεται με 4 ψηφία (09:15).","fill","Δρομολόγιο πλοίων σταθερού διαστήματος",null],[2,"Το πρόγραμμα δρομολογίων του λεωφορείου αεροδρομίου είναι: `19:46, 20:20, 21:18, 22:05, 23:02`.\n(a) Το διάστημα ανάμεσα στα λεωφορεία των `21:18` και `22:05` είναι ______ λεπτά·\n(b) Ο μπαμπάς φτάνει στη στάση του λεωφορείου στις 9:25 μ.μ. Πρέπει να περιμένει τουλάχιστον ______ λεπτά για το επόμενο λεωφορείο.","(a) 47· (b) 40",[],"(a) Από τις 21:18 έως τις 22:00 είναι 42 λεπτά, συν 5 λεπτά δίνει 47 λεπτά· (b) 9:25 μ.μ. είναι 21:25, άρα ο μπαμπάς έχασε το λεωφορείο των 21:18 και πρέπει να περιμένει το λεωφορείο των 22:05: 35 + 5 = 40 λεπτά. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό· για το (b), μετατρέψτε σε 24ωρη μορφή και αναγνωρίστε ότι το λεωφορείο των 21:18 έχει αναχωρήσει.","fill","Διάστημα δρομολογίου λεωφορείου που αλλάζει ώρα και υπολογισμός χρόνου αναμονής",null],[2,"Μια ταινία διαρκεί 1 ώρα και 50 λεπτά και τελειώνει στις `15:20`. Τι ώρα ξεκίνησε η ταινία σε 12ωρη μορφή (συμπεριλάβετε π.μ. ή μ.μ.); ______ (Όλα πρέπει να είναι σωστά)","1:30 μ.μ.",[],"15:20 μείον 1 ώρα 50 λεπτά = 13:30, που είναι 1:30 μ.μ. σε 12ωρη μορφή. | Σημείωση βαθμολόγησης: Όλα πρέπει να είναι σωστά· η παράλειψη του «μ.μ.» ή η μη μετατροπή σε 12ωρη μορφή βαθμολογείται με 0 μονάδες.","fill","Αντίστροφος υπολογισμός για εύρεση ώρας έναρξης σε 12ωρη μορφή",null],[3,"Ένα νυχτερινό λεωφορείο αναχωρεί από την πόλη στις `23:35` και το ταξίδι διαρκεί 50 λεπτά. Τι ώρα φτάνει το λεωφορείο στον τερματικό σταθμό; ______ (Δώστε την απάντησή σας σε 24ωρη μορφή)","00:25",[],"23:35 συν 25 λεπτά φτάνει τα μεσάνυχτα 00:00, συν τα υπόλοιπα 25 λεπτά δίνει 00:25. | Σημείωση βαθμολόγησης: Η γραφή 24:25 βαθμολογείται με 0 μονάδες σύμφωνα με τη σύμβαση 24ωρης ώρας (00:00–23:59).","fill","Υπολογισμός 24ωρης ώρας που διασχίζει τα μεσάνυχτα",null],[1,"(a) Το 2026 είναι κοινό έτος. Ο Φεβρουάριος αυτού του έτους έχει ______ ημέρες· (b) Η πρώτη ημέρα κάθε εβδομάδας είναι η ______.","(a) 28· (b) Κυριακή",[],"Ο Φεβρουάριος έχει 28 ημέρες σε ένα κοινό έτος· στο πρόγραμμα σπουδών του Χονγκ Κονγκ, η πρώτη ημέρα της εβδομάδας είναι η Κυριακή. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Κοινό έτος έναντι δίσεκτου έτους και πρώτη ημέρα της εβδομάδας",null]],"MATH-P3-13-PARALLEL":[[1,"Ανάμεσα στα κεφαλαία γράμματα `E  H  K  M  V  Z`, ποια γράμματα περιέχουν «παράλληλες ευθείες»; ______ (Όλα πρέπει να είναι σωστά)","E, H, M, Z",[],"Το E έχει τρεις παράλληλες οριζόντιες γραμμές· το H έχει δύο παράλληλες κατακόρυφες γραμμές· το M έχει δύο παράλληλες εξωτερικές πλευρές· το Z έχει παράλληλη επάνω και κάτω γραμμή· τα K και V δεν έχουν παράλληλες γραμμές. | Σημείωση βαθμολόγησης: Όλα πρέπει να είναι σωστά.","fill","Αναγνώριση παράλληλων ευθειών σε γράμματα· σωστά όλα",null]],"MATH-P3-15-TRIS":[[1,"Ένα κομμάτι νήματος 24 cm κόβεται σε τρία ίσα κομμάτια. Ενώνοντας αυτά τα τρία κομμάτια από άκρη σε άκρη τι είδους τρίγωνο σχηματίζεται;","Ισόπλευρο τρίγωνο",["Ορθογώνιο τρίγωνο","Σκαληνό τρίγωνο","Ισοσκελές ορθογώνιο τρίγωνο"],"Το κόψιμο σε 3 ίσα κομμάτια δίνει τρεις πλευρές των 8 cm η καθεμία. Ένα τρίγωνο με τρεις ίσες πλευρές είναι ισόπλευρο τρίγωνο. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για το Ισόπλευρο τρίγωνο.","mc","Κόψιμο νήματος σε τρία ίσα κομμάτια για σχηματισμό τριγώνου",null],[1,"Παρατηρήστε τα τέσσερα τρίγωνα.\n(a) Ισοσκελές ορθογώνιο τρίγωνο: ______· (b) Σκαληνό τρίγωνο: ______· (c) Ισόπλευρο τρίγωνο: ______.","(a) B· (b) C· (c) A",[],"Το B έχει δύο ίσες πλευρές και μία ορθή γωνία· το C έχει τρεις πλευρές με όλα τα μήκη διαφορετικά· το A έχει τρεις ίσες πλευρές. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Ταξινόμηση τριγώνων συμπεριλαμβανομένων ισοσκελών ορθογωνίων και ευρύτερων ορισμών",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"Ποια από τις παρακάτω ομάδες καλαμακιών «δεν μπορεί» να σχηματίσει τρίγωνο;","3 cm, 4 cm, 8 cm",["5 cm, 5 cm, 5 cm","4 cm, 6 cm, 7 cm","6 cm, 6 cm, 9 cm"],"Το άθροισμα των δύο κοντύτερων πλευρών ενός τριγώνου πρέπει να είναι μεγαλύτερο από τη μεγαλύτερη πλευρά. Για τα 3 cm, 4 cm, 8 cm, ισχύει 3 + 4 = 7 < 8, άρα δεν μπορούν να σχηματίσουν τρίγωνο. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τα 3 cm, 4 cm, 8 cm.","mc","Τριγωνική ανισότητα: άθροισμα οποιωνδήποτε δύο πλευρών > τρίτη πλευρά",null],[3,"Κόβοντας ένα τετράγωνο κατά μήκος μιας από τις διαγωνίους του προκύπτουν δύο τρίγωνα τι είδους;","Ισοσκελή ορθογώνια τρίγωνα",["Ισόπλευρα τρίγωνα","Σκαληνά ορθογώνια τρίγωνα","Αμβλυγώνια τρίγωνα"],"Ένα τετράγωνο έχει τέσσερις ίσες πλευρές και τέσσερις ορθές γωνίες. Κόβοντας κατά μήκος μιας διαγωνίου προκύπτουν δύο τρίγωνα, το καθένα με δύο ίσες πλευρές που σχηματίζουν ορθή γωνία, δηλαδή ισοσκελή ορθογώνια τρίγωνα. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τα Ισοσκελή ορθογώνια τρίγωνα· κόβοντας ένα ορθογώνιο κατά μήκος μιας διαγωνίου προκύπτουν σκαληνά ορθογώνια τρίγωνα.","mc","Κοπή τετραπλεύρου κατά μήκος της διαγωνίου του σε δύο ίσα τρίγωνα",null]],"MATH-P3-14-QUADS2":[[1,"Το σχήμα δεξιά είναι ένα παραλληλόγραμμο ABCD με AB = 7 cm και BC = 5 cm (δεν είναι σχεδιασμένο υπό κλίμακα). Χωρίς να χρησιμοποιήσετε χάρακα, το μήκος της AD είναι ______ cm και το μήκος της CD είναι ______ cm.","5, 7",[],"Οι απέναντι πλευρές ενός παραλληλογράμμου είναι ίσες σε μήκος, οπότε AD = BC = 5 cm και CD = AB = 7 cm. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Οι απέναντι πλευρές ενός παραλληλογράμμου είναι ίσες",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"Μελετήστε τα παρακάτω τετράπλευρα (όλα πρέπει να είναι σωστά):\n(a) Όλα τα παραλληλόγραμμα: ______·\n(b) Παραλληλόγραμμα χωρίς ορθές γωνίες: ______·\n(c) Τετράπλευρο με μόνο ένα ζεύγος παράλληλων απέναντι πλευρών (τραπέζιο): ______.","(a) A, B, C, E· (b) C, E· (c) D",[],"Σύμφωνα με την ευρύτερη ταξινόμηση, τα τετράγωνα, τα ορθογώνια και οι ρόμβοι έχουν όλα δύο ζεύγη παράλληλων απέναντι πλευρών και επομένως είναι παραλληλόγραμμα. Μεταξύ αυτών, τα C και E δεν έχουν ορθές γωνίες· το τραπέζιο D έχει μόνο ένα ζεύγος παράλληλων απέναντι πλευρών. | Σημείωση βαθμολόγησης: Κάθε υποερώτημα πρέπει να είναι εντελώς σωστό· η παράλειψη του τετραγώνου A, του ορθογωνίου B ή του ρόμβου E στο (a) βαθμολογείται με 0 μονάδες.","fill","Ευρύτερη ιεραρχία: τετράγωνα, ορθογώνια και ρόμβοι είναι παραλληλόγραμμα",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"Ένα ισοσκελές τραπέζιο έχει μικρή βάση 4 cm, τη μία πλάγια πλευρά 5 cm, και μεγάλη βάση 3 φορές μεγαλύτερη από τη μικρή του βάση. Η άλλη πλάγια πλευρά του έχει μήκος ______ cm και η μεγάλη βάση του έχει μήκος ______ cm.","5, 12",[],"Οι δύο πλάγιες πλευρές ενός ισοσκελούς τραπεζίου είναι ίσες, άρα η άλλη πλάγια πλευρά είναι 5 cm· μεγάλη βάση = 4 × 3 = 12 cm. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Ίσες πλάγιες πλευρές ισοσκελούς τραπεζίου συν πολλαπλάσιο για τη μεγάλη βάση",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"Η δασκάλα δίνει στην Κάιλι δύο γεωμετρικές λωρίδες των 8 cm και δύο γεωμετρικές λωρίδες των 5 cm. Ποιο τετράπλευρο «δεν μπορεί» να φτιάξει ενώνοντας αυτές τις τέσσερις λωρίδες από άκρη σε άκρη;","Ρόμβο",["Ορθογώνιο","Παραλληλόγραμμο","Δελτοειδές"],"Και οι τέσσερις πλευρές ενός ρόμβου πρέπει να είναι ίσες σε μήκος, ενώ αυτές οι λωρίδες έχουν δύο διαφορετικά μήκη (8 cm και 5 cm), οπότε δεν μπορεί να σχηματιστεί ρόμβος. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τον Ρόμβο.","mc","Σχηματισμός τετραπλεύρων από 4 γεωμετρικές λωρίδες",null],[2,"Σε έναν πίνακα με καρφάκια 5×5, τρεις κορυφές A(1,3), B(3,3) και C(2,1) ενώνονται για να σχηματίσουν δύο πλευρές AB και AC. Για να προσθέσετε δύο ευθείες γραμμές ώστε να συμπληρωθεί ένα παραλληλόγραμμο ABDC, σε ποιο σημείο του πλέγματος πρέπει να τοποθετηθεί η τέταρτη κορυφή D; (Μετακινηθείτε οριζόντια κατά τον ίδιο αριθμό μονάδων)","(4, 1) (2 μονάδες δεξιά του C)",[],"Η πλευρά AB πηγαίνει 2 μονάδες δεξιά από το (1,3) στο (3,3). Η απέναντι πλευρά CD πρέπει να είναι παράλληλη και ίση με την AB, οπότε μετακινώντας 2 μονάδες δεξιά από το C(2,1) παίρνουμε D(4,1). | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σημείωση του D(4,1) και τη χάραξη των γραμμών με χάρακα στον πίνακα/φύλλο εργασίας.","fill","Συμπλήρωση κορυφής παραλληλογράμμου σε γεωπίνακα / πλέγμα",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"Ένα στερεό σχήμα έχει 7 έδρες συνολικά. Ποιο από τα παρακάτω «θα μπορούσε να είναι» το όνομά του;","Πενταγωνικό πρίσμα",["Τετράπλευρη πυραμίδα","Πενταγωνική πυραμίδα","Εξαγωνικό πρίσμα"],"Ένα πενταγωνικό πρίσμα έχει 5 + 2 = 7 έδρες (μια εξαγωνική πυραμίδα έχει επίσης 6 + 1 = 7 έδρες). Μια τετράπλευρη πυραμίδα έχει 5 έδρες, μια πενταγωνική πυραμίδα έχει 6 έδρες, και ένα εξαγωνικό πρίσμα έχει 8 έδρες. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για το Πενταγωνικό πρίσμα.","mc","Αναγνώριση πρίσματος ή πυραμίδας από τον συνολικό αριθμό εδρών",null],[1,"Ένα στερεό σχήμα έχει 8 έδρες συνολικά: (a) αν είναι πυραμίδα, είναι ______ πυραμίδα· (b) αν είναι πρίσμα, είναι ______ πρίσμα.","(a) επταγωνική· (b) εξαγωνικό",[],"Αριθμός πλευρών βάσης μιας πυραμίδας = έδρες - 1 = 7 (επταγωνική πυραμίδα)· αριθμός πλευρών βάσης ενός πρίσματος = έδρες - 2 = 6 (εξαγωνικό πρίσμα). | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Διάκριση κανόνων πλήθους εδρών για πρίσματα και πυραμίδες",null],[1,"Ποιο από τα παρακάτω στερεά σχήματα «δεν έχει καθόλου καμπύλες επιφάνειες»;","Τριγωνικό πρίσμα",["Κύλινδρος","Κώνος","Σφαίρα"],"Ο κύλινδρος, ο κώνος και η σφαίρα έχουν όλα καμπύλες επιφάνειες· ένα τριγωνικό πρίσμα αποτελείται από 2 τρίγωνα και 3 ορθογώνια, που είναι όλα επίπεδες έδρες. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για το Τριγωνικό πρίσμα.","mc","Διάκριση καμπύλων επιφανειών από επίπεδες έδρες σε στερεά σχήματα",null],[1,"Η βάση μιας επταγωνικής πυραμίδας είναι ένα ______, και έχει ______ τριγωνικές παράπλευρες έδρες.","επτάγωνο, 7",[],"Μια ν-γωνική πυραμίδα έχει ένα πολύγωνο με ν πλευρές ως βάση και ν τριγωνικές παράπλευρες έδρες, οπότε μια επταγωνική πυραμίδα έχει βάση επτάγωνο και 7 τριγωνικές παράπλευρες έδρες. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Αναγνώριση σχήματος βάσης και παράπλευρων εδρών πυραμίδας",null],[1,"Ένα τετράγωνο έχει ______ ζεύγη παράλληλων απέναντι πλευρών, ______ ίσες πλευρές, και ______ ορθές γωνίες.","2, 4, 4",[],"Ένα τετράγωνο έχει 2 ζεύγη παράλληλων απέναντι πλευρών, 4 ίσες πλευρές και 4 ορθές γωνίες. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Ιδιότητες τετραγώνων και ορθογωνίων",null],[2,"Ένα «κυλινδρικό» κουτάκι αναψυκτικού τοποθετείται όρθιο πάνω σε ένα λευκό χαρτί και σχεδιάζεται το περίγραμμα της βάσης του. Τι επίπεδο σχήμα θα σχεδιαστεί;","Κύκλος",["Τετράγωνο","Ορθογώνιο","Οβάλ"],"Και οι δύο βάσεις ενός κυλίνδρου είναι ίσοι κύκλοι, οπότε η σχεδίαση γύρω από το κάτω άκρο παράγει έναν κύκλο. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τον Κύκλο.","mc","Εξαγωγή επίπεδου σχήματος από το αποτύπωμα της βάσης ενός στερεού σχήματος",null]],"MATH-P3-16-GRIDMAP":[[2,"Η Γουίνι κοίταζε αρχικά προς την Ανατολή. Αφού έστριψε αριστερά κατά δύο ορθές γωνίες, ποια κατεύθυνση βρίσκεται «πίσω της»;","Ανατολή",["Νότος","Δύση","Βορράς"],"Κοιτάζοντας Ανατολή και στρίβοντας αριστερά 1 ορθή γωνία κοιτάζει Βορρά· στρίβοντας αριστερά 2 ορθές γωνίες (180°) κοιτάζει Δύση. Η ερώτηση ζητά την κατεύθυνση πίσω της: όταν κοιτάζει Δύση, η Ανατολή βρίσκεται πίσω της! | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για την Ανατολή· πολλοί μαθητές παραβλέπουν το «πίσω της» και επιλέγουν λανθασμένα τη Δύση.","mc","Διπλή παγίδα: στροφή αριστερά κατά δύο ορθές γωνίες και αναζήτηση της κατεύθυνσης πίσω",null],[2,"Μελετήστε τον χάρτη της γειτονιάς (Σημείωση: το βέλος του Βορρά δείχνει προς τα «αριστερά»!):\n[Επάνω σειρά: Προβλήτα, Σιντριβάνι, Στάση Μίνιμπας | Μεσαία σειρά: Μίνι Μάρκετ, Πάρκο, Τουαλέτες | Κάτω σειρά: Πιάτσα Ταξί, Σχολείο, Ταχυδρομείο]\n(a) Το Σιντριβάνι βρίσκεται ______ του Πάρκου·\n(b) Το Μίνι Μάρκετ βρίσκεται ______ του Πάρκου·\n(c) Οι Τουαλέτες βρίσκονται ______ του Πάρκου.","(a) Ανατολικά· (b) Βόρεια· (c) Νότια",[],"Εφόσον το βέλος του Βορρά δείχνει αριστερά (Αριστερά = Βορράς, Δεξιά = Νότος, Επάνω = Ανατολή, Κάτω = Δύση): το Σιντριβάνι είναι επάνω από το Πάρκο (Ανατολικά)· το Μίνι Μάρκετ είναι αριστερά του Πάρκου (Βόρεια)· οι Τουαλέτες είναι δεξιά του Πάρκου (Νότια). | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό· η υπόθεση ότι «επάνω είναι ο Βορράς» κάνει κάθε απάντηση λάθος!","fill","Επαναπροσανατολισμός σημείων ορίζοντα όταν ο Βορράς δείχνει αριστερά",{"kind":"grid_map_4dir","northArrow":"left","grid":[["Προβλήτα","Σιντριβάνι","Στάση Μίνιμπας"],["Μίνι Μάρκετ","Πάρκο","Τουαλέτες"],["Πιάτσα Ταξί","Σχολείο","Ταχυδρομείο"]]}],[1,"Η Χίλαρι στέκεται κοιτάζοντας τον Νότο, και ο μικρότερος ξάδελφός της στέκεται αριστερά της. Ο ξάδελφός της βρίσκεται ______ της Χίλαρι.","Ανατολικά",[],"Όταν κοιτάζουμε τον Νότο, η Ανατολή είναι αριστερά, η Δύση είναι δεξιά και ο Βορράς είναι πίσω. | Σημείωση βαθμολόγησης: Δίνεται η βαθμολογία για τη σωστή απάντηση.","fill","Προσδιορισμός κατευθύνσεων αριστερά/δεξιά στον ορίζοντα όταν κοιτάζουμε τον Νότο",null]],"MATH-P3-17-BARCHART":[[1,"Μελετήστε το οριζόντιο ραβδόγραμμα «Αγαπημένες εκδηλώσεις Ημέρας Ανοιχτών Θυρών των μαθητών Γ΄ Δημοτικού» (κάθε υποδιαίρεση αντιπροσωπεύει 2 μαθητές): Τραγούδι 12, Θέατρο 24, Ταχυδακτυλουργικά 18, Χορός 16.\n(a) Ο αριθμός των μαθητών που τους αρέσει το Θέατρο είναι ______ φορές ο αριθμός αυτών που τους αρέσει το Τραγούδι·\n(b) ______ περισσότεροι μαθητές προτιμούν τα Ταχυδακτυλουργικά από τον Χορό·\n(c) ______ μαθητές Γ΄ Δημοτικού ψήφισαν συνολικά.","(a) 2· (b) 2· (c) 70",[],"(a) 24 ÷ 12 = 2 φορές· (b) 18 - 16 = 2 μαθητές· (c) 12 + 24 + 18 + 16 = 70 μαθητές. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Οριζόντιο ραβδόγραμμα με 1 υποδιαίρεση = 2 μαθητές και σύγκριση πολλαπλασίου",{"kind":"bar_chart","orientation":"horizontal","title":"Αγαπημένες εκδηλώσεις Ημέρας Ανοιχτών Θυρών των μαθητών Γ΄ Δημοτικού","unitPerGrid":2,"items":[{"label":"Τραγούδι","value":12},{"label":"Θέατρο","value":24},{"label":"Ταχυδακτυλουργικά","value":18},{"label":"Χορός","value":16}]}],[2,"Σύμφωνα με το ραβδόγραμμα «Αγαπημένοι ταξιδιωτικοί προορισμοί των μαθητών του Γ3» (1 ψήφος ανά μαθητή: Ιαπωνία 10, Νότια Κορέα 5, Ταϊβάν 6, Σιγκαπούρη 5):\n(a) Ποιοι δύο προορισμοί έχουν τον ίδιο αριθμό ψήφων; (Όλα πρέπει να είναι σωστά) ______ και ______·\n(b) Δεδομένου ότι το τμήμα Γ3 έχει 30 μαθητές συνολικά, ______ μαθητές δεν ψήφισαν εκείνη την ημέρα.","(a) Νότια Κορέα, Σιγκαπούρη· (b) 4",[],"(a) Η Νότια Κορέα και η Σιγκαπούρη έχουν και οι δύο 5 ψήφους· (b) Σύνολο ψήφων = 10 + 5 + 6 + 5 = 26 μαθητές, άρα 30 - 26 = 4 μαθητές δεν ψήφισαν. | Σημείωση βαθμολόγησης: (a) Όλα πρέπει να είναι σωστά· (b) αθροίστε και τις 4 ράβδους και έπειτα αφαιρέστε από το 30.","fill","Εύρεση απόντων από το σύνολο τάξης μείον ψήφους· ισόπαλες τιμές (σωστά όλα)",{"kind":"bar_chart","orientation":"vertical","title":"Αγαπημένοι ταξιδιωτικοί προορισμοί των μαθητών του Γ3","unitPerGrid":1,"items":[{"label":"Ιαπωνία","value":10},{"label":"Νότια Κορέα","value":5},{"label":"Ταϊβάν","value":6},{"label":"Σιγκαπούρη","value":5}]}],[1,"Μελετήστε το ραβδόγραμμα «Ποτά που πουλήθηκαν χθες στο κυλικείο» (κάθε υποδιαίρεση αντιπροσωπεύει 5 συσκευασίες): Φρέσκο γάλα 25, Γάλα σόγιας 35, Χυμός πορτοκάλι 15, Νερό 40.\n(a) Οι συνολικές συσκευασίες που πουλήθηκαν από ______ και ______ ισούνται με τις πωλήσεις του Νερού (όλα πρέπει να είναι σωστά)·\n(b) Η διαφορά ανάμεσα στο ποτό με τις περισσότερες και αυτό με τις λιγότερες πωλήσεις είναι ______ συσκευασίες.","(a) Φρέσκο γάλα, Χυμός πορτοκάλι· (b) 25",[],"(a) Φρέσκο γάλα (25) + Χυμός πορτοκάλι (15) = 40 συσκευασίες, όσο και το Νερό (40 συσκευασίες)· (b) 40 - 15 = 25 συσκευασίες. | Σημείωση βαθμολόγησης: (a) Όλα πρέπει να είναι σωστά.","fill","Ραβδόγραμμα με 1 υποδιαίρεση = 5 μονάδες και άθροισμα δύο ράβδων ίσο με μια άλλη",{"kind":"bar_chart","orientation":"vertical","title":"Ποτά που πουλήθηκαν χθες στο κυλικείο","unitPerGrid":5,"items":[{"label":"Φρέσκο γάλα","value":25},{"label":"Γάλα σόγιας","value":35},{"label":"Χυμός πορτοκάλι","value":15},{"label":"Νερό","value":40}]}],[2,"Ο κανονισμός του σχολείου ορίζει ότι μια εξωσχολική δραστηριότητα θα ανοίξει επιπλέον τμήμα μόνο εάν οι εγγραφές είναι «περισσότεροι από 15 μαθητές». Σύμφωνα με το ραβδόγραμμα (κάθε υποδιαίρεση αντιπροσωπεύει 2 μαθητές): Χορωδία 14, Μαθηματική Ολυμπιάδα 18, Κολύμβηση 15 (7 και μισή υποδιαιρέσεις), Χορός 22. Ποιες δραστηριότητες θα ανοίξουν επιπλέον τμήμα; (Όλα πρέπει να είναι σωστά)","Μαθηματική Ολυμπιάδα, Χορός",[],"Το «περισσότεροι από 15 μαθητές» δεν περιλαμβάνει την Κολύμβηση, η οποία έχει ακριβώς 15 μαθητές. Επομένως, μόνο η Μαθηματική Ολυμπιάδα (18) και ο Χορός (22) πληρούν τη συνθήκη. | Σημείωση βαθμολόγησης: Όλα πρέπει να είναι σωστά· η συμπερίληψη της Κολύμβησης (15 μαθητές) βαθμολογείται με 0 μονάδες.","fill","Το «περισσότεροι από 15» εξαιρεί το 15· ανάγνωση μισών υποδιαιρέσεων (1 υποδιαίρεση = 2)",{"kind":"bar_chart","orientation":"vertical","title":"Εγγραφές σε εξωσχολικές δραστηριότητες","unitPerGrid":2,"items":[{"label":"Χορωδία","value":14},{"label":"Μαθηματική Ολυμπιάδα","value":18},{"label":"Κολύμβηση","value":15},{"label":"Χορός","value":22}]}],[1,"Έρευνα για το πώς πηγαίνουν στο σχολείο οι μαθητές του Γ2: Σχολικό λεωφορείο 9, Μετρό 7, Λεωφορείο 6, Με τα πόδια 5.\n(a) Αν 1 εικονίδιο αντιπροσωπεύει 1 μαθητή, πρέπει να σχεδιαστούν ______ εικονίδια για το Σχολικό λεωφορείο·\n(b) ______ μαθητές παίρνουν δημόσια συγκοινωνία (Μετρό και Λεωφορείο) συνολικά·\n(c) Ένας κατάλληλος τίτλος για αυτό το εικονόγραμμα είναι: «______».","(a) 9· (b) 13· (c) Τρόποι μετάβασης στο σχολείο των μαθητών του Γ2 (οποιοσδήποτε ισοδύναμος τίτλος)",[],"(a) 9 μαθητές για Σχολικό λεωφορείο σημαίνει 9 εικονίδια· (b) 7 + 6 = 13 μαθητές· (c) Ο τίτλος πρέπει να προσδιορίζει την ομάδα στόχο (μαθητές του Γ2) και το θέμα της έρευνας (τρόποι μετάβασης στο σχολείο). | Σημείωση βαθμολόγησης: Ακριβής βαθμολόγηση για (a) και (b)· αφαιρέστε μονάδες στο (c) αν λείπει η ομάδα στόχος ή το θέμα.","fill","Κατασκευή εικονογράμματος 1-προς-1 και συγγραφή κατάλληλου τίτλου γραφήματος",{"kind":"pictogram_1to1","title":"Τρόποι μετάβασης στο σχολείο των μαθητών του Γ2","unitPerIcon":1,"items":[{"label":"Σχολικό λεωφορείο","count":9},{"label":"Μετρό","count":7},{"label":"Λεωφορείο","count":6},{"label":"Με τα πόδια","count":5}]}],[1,"Μελετήστε το ραβδόγραμμα «Βιβλία που δανείστηκαν από τη βιβλιοθήκη σε μία εβδομάδα» (κάθε υποδιαίρεση αντιπροσωπεύει 10 βιβλία): Παραμύθια 60, Επιστημονικά βιβλία 40, Κόμικς 80, Βιβλία αναφοράς 20.\n(a) Ο πιο δανεισμένος τύπος είναι ______, με ______ βιβλία·\n(b) Ο αριθμός των Κόμικς που δανείστηκαν είναι ______ φορές αυτός των Βιβλίων αναφοράς.","(a) Κόμικς, 80· (b) 4",[],"(a) Τα Κόμικς έχουν την ψηλότερη ράβδο στα 80 βιβλία· (b) 80 ÷ 20 = 4 φορές. | Σημείωση βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Ραβδόγραμμα με 1 υποδιαίρεση = 10 βιβλία και σύγκριση πολλαπλασίου",{"kind":"bar_chart","orientation":"vertical","title":"Βιβλία που δανείστηκαν από τη βιβλιοθήκη σε μία εβδομάδα","unitPerGrid":10,"items":[{"label":"Παραμύθια","value":60},{"label":"Επιστημονικά βιβλία","value":40},{"label":"Κόμικς","value":80},{"label":"Βιβλία αναφοράς","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "el") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
