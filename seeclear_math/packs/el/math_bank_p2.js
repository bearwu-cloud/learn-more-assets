(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['el']=r.LM_MATH_BANKS_BY_LANG['el']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (μέγ. 1kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">Β</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Κάθε ● αντιστοιχεί σε 1 ' + (legendTxt || 'άτομο') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, 'Κοίταξε τις χάντρες στον άβακα της εικόνας και γράψε τον τριψήφιο αριθμό που παριστάνει:',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        'Εκατοντάδες ' + d[0] + ' χάντρες, δεκάδες ' + d[1] + ' χάντρες, μονάδες ' + d[2] + ' χάντρες, άρα ο αριθμός είναι ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['εκατό', 'Δ', 'Μ']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', 'τριακόσια πέντε', 'τρία μηδέν πέντε', 'τριακόσια πενήντα', 'τριάντα πέντε'],
        ['608', 'εξακόσια οκτώ', 'έξι μηδέν οκτώ', 'εξακόσια ογδόντα', 'εξήντα οκτώ'],
        ['409', 'τετρακόσια εννέα', 'τέσσερα μηδέν εννέα', 'τετρακόσια ενενήντα', 'σαράντα εννέα'],
        ['702', 'επτακόσια δύο', 'επτά μηδέν δύο', 'επτακόσια είκοσι', 'εβδομήντα δύο']
      ]);
      return H.mkQ(1, 'Ο τριψήφιος αριθμός « ' + pack[0] + ' » ολογράφως (με λέξεις):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Η θέση των δεκάδων είναι 0, οπότε ο αριθμός διαβάζεται « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['πεντακόσια επτά', '507', '570', '57', '5007'],
        ['οκτακόσια σαράντα', '840', '804', '84', '480'],
        ['εννιακόσια δώδεκα', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, 'Γράψε τον αριθμό « ' + pack[0] + ' » γράφεται με ψηφία:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Γράφουμε τα ψηφία στις θέσεις εκατοντάδων, δεκάδων και μονάδων, βάζοντας 0 όπου λείπει ψηφίο, και παίρνουμε ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Ανάμεσα στους τέσσερις αριθμούς « ' + num + ' », ποια είναι η αξία του ψηφίου « ' + a + ' » σε ποια θέση βρίσκεται;',
        'Εκατοντάδες', ['Δεκάδες', 'Μονάδες', 'Χιλιάδες'],
        'Μετρώντας από δεξιά, η 3η θέση είναι οι εκατοντάδες, άρα το ' + a + ' αντιπροσωπεύει ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Ανάμεσα στους τέσσερις αριθμούς « ' + num + ' », ποια είναι η αξία του ψηφίου « ' + b + ' » ποια αξία έχει;',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' είναι στις δεκάδες και αντιπροσωπεύει ' + b + ' δεκάδες, δηλαδή ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, ': περικλείεται από ' + h + ' εκατοντάδες, ' + t + ' δεκάδες και ' + u + ' μονάδες: ποιος αριθμός σχηματίζεται;',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, 'Σύγκρινε το « ' + a + ' » και το « ' + b + ' ». Ποιος αριθμός είναι μεγαλύτερος;',
        String(b), [String(a), 'Είναι ίσοι', 'Δεν μπορούν να συγκριθούν'],
        'Οι εκατοντάδες είναι ίδιες ( ' + h + '), συγκρίνουμε τις δεκάδες: 5 > 4, άρα το ' + b + ' είναι μεγαλύτερο.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'Συμπλήρωσε το μοτίβο: ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □, τι πρέπει να μπει στο □;',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        'Πρόσθετε 50 κάθε φορά: ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'Μέτρα αντίστροφα ακολουθώντας το μοτίβο: ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □, τι πρέπει να μπει στο □;',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        'Αφαιρούμε 100 κάθε φορά (οι εκατοντάδες μειώνονται κατά 1) και παίρνουμε ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, 'Πόσο κάνουν 10 «100» μαζί;',
        '1 000', ['100', '110', '10 000'],
        '10 εκατοντάδες κάνουν ακριβώς χίλια (1 000).', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, 'Ποιος από τους παρακάτω τριψήφιους αριθμούς είναι «ζυγός» (άρτιος);',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        'Κοιτάμε το ψηφίο των μονάδων: ζυγοί είναι όσοι τελειώνουν σε 0, 2, 4, 6, 8, άρα μόνο το ' + even + ' ταιριάζει.', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, 'Ποιος είναι «ο μεγαλύτερος τριψήφιος αριθμός» και ποιος «ο μικρότερος τριψήφιος αριθμός»;',
        '999 και 100', ['999 και 101', '998 και 100', '1000 και 100'],
        'Ο μικρότερος τριψήφιος αριθμός είναι το 100 και ο μεγαλύτερος το 999.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, 'Χρησιμοποιώντας τις κάρτες ψηφίων «0, 4, 7» από μία φορά, ποιος είναι ο [μικρότερος τριψήφιος αριθμός] που μπορείς να σχηματίσεις; (Προσοχή: το 0 δεν μπορεί να μπει στις εκατοντάδες!)',
        '407', ['047', '470', '704'],
        'Οι εκατοντάδες δεν μπορούν να είναι 0, άρα βάζουμε το μικρότερο μη μηδενικό ψηφίο, το 4, και αμέσως το 0 στις δεκάδες: 407!',
        { mode: 'fill', trap: 'Στον μικρότερο τριψήφιο, οι εκατοντάδες δεν μπορεί να είναι 0' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, 'Χρησιμοποιώντας τις κάρτες ψηφίων «2, 5, 8» από μία φορά, ποιος είναι ο [μεγαλύτερος μονός τριψήφιος αριθμός] που μπορείς να σχηματίσεις;',
        '825', ['852', '582', '285'],
        'Για να είναι μονός, οι μονάδες πρέπει να έχουν το μονό ψηφίο 5. Τοποθετούμε τα υπόλοιπα 8 και 2 από το μεγαλύτερο στο μικρότερο και παίρνουμε 825 (το 852 είναι ζυγός, άρα δεν κάνει!).',
        { mode: 'fill', trap: 'Για τον μεγαλύτερο μονό αριθμό, οι μονάδες πρέπει να είναι μονό ψηφίο' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, 'Ξεκινώντας από το « ' + start + ' », αν μετρήσεις αντίστροφα κατά 1, 4 φορές, σε ποιον αριθμό θα φτάσεις;',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Συχνό λάθος στις δεκάδες όταν μετράμε αντίστροφα περνώντας εκατοντάδα' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, 'Σε έναν άβακα με 3 στήλες (Εκατοντάδες, Δεκάδες, Μονάδες), αν βάλεις και τις [4 χάντρες], ποιος είναι ο «μικρότερος τριψήφιος αριθμός» που μπορείς να σχηματίσεις;',
        '103', ['400', '130', '004'],
        'Για τριψήφιο αριθμό, οι εκατοντάδες χρειάζονται τουλάχιστον 1 χάντρα, και οι υπόλοιπες 3 μπαίνουν όλες στις μονάδες για να γίνει όσο πιο μικρός: 103!',
        { mode: 'fill', trap: 'Στον άβακα, ο μικρότερος τριψήφιος θέλει οπωσδήποτε 1 χάντρα στις εκατοντάδες' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Βάλε τους αριθμούς «508, 580, 805, 850» από τον [μεγαλύτερο στον μικρότερο] (σωστά όλοι για να πάρεις βαθμό):',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        'Προσοχή: η εκφώνηση ζητά από τον «μεγαλύτερο στον μικρότερο»: 850 > 805 > 580 > 508.',
        { mode: 'mc', trap: 'Σειρά από το μεγαλύτερο στο μικρότερο, μην τα βάλεις ανάποδα' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, 'Μέτρησε από « ' + num + ' » πόσα «10» περιέχει [συνολικά]; (Πρόσεξε να σπάσεις και τις εκατοντάδες σε δεκάδες!)',
        tens + ' μήλα', [(tens % 10) + ' μήλα', Math.floor(tens / 10) + ' μήλα', num + ' μήλα'],
        'Κάθε 100 έχει 10 δεκάδες, άρα το ' + num + ' έχει συνολικά ' + tens + ' δεκάδες (μην κοιτάς μόνο το ψηφίο των δεκάδων ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: 'Κοίταξε μόνο τις δεκάδες και ξέχασε τις δεκάδες μέσα στις εκατοντάδες' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(Πρόβλημα) Κάθε πακέτο χαρτοτεχνίας έχει 50 φύλλα. Ο δάσκαλος χρειάζεται 320 φύλλα για τους μαθητές. Πόσα πακέτα πρέπει να αγοράσει το λιγότερο; Πόσα φύλλα θα περισσέψουν;',
        'Το λιγότερο 7 πακέτα, περισσεύουν 30 φύλλα', ['Το λιγότερο 6 πακέτα, περισσεύουν 20 φύλλα', 'Το λιγότερο 7 πακέτα, περισσεύουν 20 φύλλα', 'Το λιγότερο 8 πακέτα, περισσεύουν 80 φύλλα'],
        '6 πακέτα έχουν μόνο 300 φύλλα (δεν φτάνουν)· 7 πακέτα έχουν 350 φύλλα (φτάνουν), και περισσεύουν 350 - 320 = 30 φύλλα!',
        { mode: 'mc', trap: 'Όταν τα ολόκληρα πακέτα δεν φτάνουν, χρειάζεται 1 επιπλέον πακέτο' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(Γρίφος) Μάντεψε έναν τριψήφιο αριθμό: ① είναι ζυγός· ② το ψηφίο των εκατοντάδων είναι ο μεγαλύτερος μονοψήφιος αριθμός· ③ το ψηφίο των δεκάδων είναι κατά 2 μεγαλύτερο από το ψηφίο των μονάδων· ④ το άθροισμα των ψηφίων του είναι 15. Ποιος είναι αυτός ο τριψήφιος αριθμός;',
        '942', ['924', '951', '960'],
        'Οι εκατοντάδες είναι 9, άρα δεκάδες + μονάδες = 15 - 9 = 6. Επειδή οι δεκάδες είναι 2 περισσότερες από τις μονάδες, έχουμε 4 δεκάδες και 2 μονάδες (ζυγός). Απάντηση: 942!',
        { mode: 'mc', trap: 'Συνδυασμός ψηφίων με πολλές συνθήκες' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        'Ευθυγραμμίζουμε από τις μονάδες και προσθέτουμε με κρατούμενο: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        'Όταν οι μονάδες φτάσουν το 10 δίνουμε 1 κρατούμενο στις δεκάδες, κι όταν οι δεκάδες φτάσουν το 10 στις εκατοντάδες, οπότε παίρνουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        'Ευθυγραμμίζουμε τις θέσεις και αφαιρούμε με δανεισμό: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' = (πρόσεξε να ευθυγραμμίσεις μονάδες με μονάδες!)',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        'Μονάδες κάτω από μονάδες, δεκάδες κάτω από δεκάδες: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' εκατοντάδες συν ' + (b / 100) + ' εκατοντάδες = ' + ((a + b) / 100) + ' εκατοντάδες = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'Δίνεται ότι ' + a + ' + ' + b + ' = ' + sum + ', τότε το ' + sum + ' − ' + b + ' με πόσο ισούται;',
        String(a), [String(b), String(sum), String(a + 10)],
        'Η πρόσθεση και η αφαίρεση είναι αντίστροφες πράξεις· αν από το άθροισμα αφαιρέσουμε τον έναν προσθετέο, βρίσκουμε τον άλλον: ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'Ένα αυτοκινητάκι κοστίζει ' + p1 + ' € και ένα κουτί τουβλάκια κοστίζει ' + p2 + ' €. Πόσα ευρώ πρέπει να πληρώσεις συνολικά για τα δύο παιχνίδια;',
        tot + ' ευρώ', [Math.abs(p1 - p2) + ' ευρώ', (tot - 10) + ' ευρώ', (tot + 100) + ' ευρώ'],
        p1 + ' + ' + p2 + ' = ' + tot + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, 'Στο πάνω ράφι της βιβλιοθήκης υπάρχουν ' + a + ' παραμύθια και στο κάτω ράφι ' + b + ' παραμύθια. Πόσα παραμύθια παραπάνω έχει το πάνω ράφι από το κάτω;',
        diff + ' βιβλία', [(a + b) + ' βιβλία', (diff + 10) + ' βιβλία', (diff - 10) + ' βιβλία'],
        a + ' − ' + b + ' = ' + diff + ' βιβλία.', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'Συμπλήρωσε: □ + ' + a + ' = ' + b + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        'Μονάδες και δεκάδες δίνουν διαδοχικά κρατούμενο, φτάνοντας ακριβώς το 500.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Μετά την αφαίρεση οι εκατοντάδες γίνονται 0 και δεν χρειάζεται να γραφτούν· η απάντηση είναι ο διψήφιος αριθμός ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, 'Υπολόγισε: ' + h + ' − ' + b + ' = (πρόσεξε ότι οι δεκάδες είναι 0 και πρέπει να δανειστούν 1 από τις εκατοντάδες, οπότε γίνονται 9!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' : οι μονάδες δεν φτάνουν για αφαίρεση· δανειζόμαστε 1 από τις εκατοντάδες, οπότε οι δεκάδες γίνονται 9 και οι μονάδες 10: ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Στην αφαίρεση από εκατοντάδα ξεχνάει ότι το 0 στις δεκάδες γίνεται 9' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' − ' + b + ' = (πρόσεξε τον δανεισμό από το 0 στις δεκάδες!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        'Οι μονάδες δεν φτάνουν και δανείζονται 1 από τις δεκάδες (το 0 των δεκάδων δανείζεται 1 από τις εκατοντάδες και γίνεται 9): ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Δανεισμός περνώντας από μεσαίο μηδέν' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' έχει αποταμιεύσει ' + a + ' €, και σε σχέση με ' + p[1] + ' έχει «περισσότερα» κατά ' + diff + ' ευρώ. ' + p[1] + ' πόσα ευρώ έχει αποταμιεύσει;',
        b + ' ευρώ', [(a + diff) + ' ευρώ', (b + 10) + ' ευρώ', (b - 10) + ' ευρώ'],
        p[0] + ' έχει περισσότερα, δηλαδή ' + p[1] + ' έχει λιγότερα, οπότε κάνουμε αφαίρεση: ' + a + ' − ' + diff + ' = ' + b + ' € (μην προσθέτεις απλώς επειδή βλέπεις «περισσότερα»!).',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση: αφαίρεση αντί πρόσθεσης στο «περισσότερα»' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, 'Τα αγόρια είναι ' + a + ' και είναι «λιγότερα» από τα κορίτσια κατά ' + diff + ' . Πόσα είναι τα κορίτσια;',
        b + ' άτομα', [(a - diff) + ' άτομα', (b - 10) + ' άτομα', (a + b) + ' άτομα'],
        'Τα αγόρια είναι λιγότερα, άρα τα κορίτσια είναι περισσότερα· κάνουμε πρόσθεση: ' + a + ' + ' + diff + ' = ' + b + ' άτομα (μην αφαιρείς απλώς επειδή βλέπεις «λιγότερα»!).',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση: πρόσθεση αντί αφαίρεσης στο «λιγότερες»' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, 'Συμπλήρωσε το κενό: ' + a + ' − □ = ' + b + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'Αφαιρετέος = Μειωτέος - Διαφορά = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Λανθασμένη χρήση πρόσθεσης για άγνωστο αφαιρετέο' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'Ένα κατάστημα έχει ' + apples + ' μήλα, ' + oranges + ' πορτοκάλια και ' + chocs + ' κουτιά σοκολατάκια. Πόσα [φρούτα] έχει συνολικά το κατάστημα;',
        tot + ' μήλα', [(tot + chocs) + ' μήλα', (apples + chocs) + ' μήλα', (oranges + chocs) + ' μήλα'],
        'Τα σοκολατάκια δεν είναι φρούτα (περιττή πληροφορία)· σύνολο φρούτων = ' + apples + ' + ' + oranges + ' = ' + tot + ' !',
        { mode: 'fill', trap: 'Περιττή πληροφορία (η σοκολάτα δεν είναι φρούτο)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(Πρόβλημα) Ο μπαμπάς πήρε μαζί του 500 € και αγόρασε ένα ζευγάρι παπούτσια των ' + p1 + ' € και ένα σακίδιο των ' + p2 + ' €. Πόσα ευρώ ρέστα πρέπει να πάρει;',
        change + ' ευρώ', [tot + ' ευρώ', (500 - p1) + ' ευρώ', (change + 10) + ' ευρώ'],
        'Πράξη: 500 - ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' ευρώ.',
        { mode: 'word', trap: 'Αγορά δύο βημάτων με διαδοχική αφαίρεση για τα ρέστα' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(Γρίφος) Ο Γιώργος, όταν υπολόγιζε το « ' + a + ' + ' + b + ' », πέρασε κατά λάθος στον αριθμό ' + b + ' το «5» των δεκάδων για «8». Κατά πόσο μεγαλύτερο ήταν το λανθασμένο αποτέλεσμα από το σωστό;',
        '30', ['3', '300', '80'],
        'Είδε 8 - 5 = 3 δεκάδες παραπάνω, άρα το αποτέλεσμα μεγάλωσε κατά 30!',
        { mode: 'mc', trap: 'Λάθος ανάγνωση δεκάδων: η διαφορά είναι σε δεκάδες, όχι σε μονάδες' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + ', και προσθέτουμε ' + c + ' για να πάρεις ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Αφαιρούμε από αριστερά προς τα δεξιά: ' + a + ' − ' + b + ' = ' + (a - b) + ', και έπειτα αφαιρούμε ' + c + ' για να πάρεις ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        'Από αριστερά προς τα δεξιά: ' + a + ' + ' + b + ' = ' + (a + b) + ', και έπειτα αφαιρούμε ' + c + ' για να πάρεις ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        'Από αριστερά προς τα δεξιά: ' + a + ' − ' + b + ' = ' + (a - b) + ', και προσθέτουμε ' + c + ' για να πάρεις ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'Σε ένα λεωφορείο υπήρχαν ' + start + ' επιβάτες. Στη στάση κατέβηκαν ' + off + ' επιβάτες και ανέβηκαν ' + on + ' επιβάτες. Πόσοι επιβάτες βρίσκονται τώρα στο λεωφορείο;',
        ans + ' παιδιά', [(start - off - on > 0 ? start - off - on : start) + ' παιδιά', (start + off + on) + ' παιδιά', (ans + 2) + ' παιδιά'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' μαθητές.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'Έξυπνος υπολογισμός: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'Στρογγυλοποιούμε πρώτα: ' + a + ' + ' + c + ' = 100, και προσθέτουμε ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, 'Η βιβλιοθήκη είχε ' + orig + ' βιβλία, το πρωί δανείστηκαν ' + out + ' βιβλία και το απόγευμα οι μαθητές επέστρεψαν ' + ret + ' βιβλία. Πόσα βιβλία υπάρχουν τώρα συνολικά;',
        ans + ' βιβλία', [(orig - out - ret) + ' βιβλία', (orig + out + ret) + ' βιβλία', (ans + 10) + ' βιβλία'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' βιβλία.', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'Η μαμά είχε 300 ευρώ, για λαχανικά έδωσε ' + p1 + ' ευρώ και για φρούτα έδωσε ' + p2 + ' ευρώ. Πόσα ευρώ της έμειναν;',
        ans + ' ευρώ', [(p1 + p2) + ' ευρώ', (tot - p1 + p2) + ' ευρώ', (ans + 10) + ' ευρώ'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, 'Το τμήμα 2A έχει ' + c1 + ' άτομα, το 2B έχει ' + c2 + ' άτομα και το 2C έχει ' + c3 + ' άτομα. Πόσα άτομα είναι συνολικά σε αυτά τα τρία τμήματα της Β΄ Δημοτικού;',
        ans + ' άτομα', [(c1 + c2) + ' άτομα', (ans + 10) + ' άτομα', (ans - 10) + ' άτομα'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' άτομα.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, 'Κατά τον υπολογισμό της παράστασης «120 - 40 + 30», ποια είναι η σωστή σειρά πράξεων;',
        'Από αριστερά προς τα δεξιά: πρώτα 120 - 40 = 80, μετά 80 + 30 = 110',
        ['Πρώτα 40 + 30 = 70, μετά 120 - 70 = 50', 'Πρώτα 120 + 30 = 150 και μετά αντί για - 40 πρέπει να γίνει - 70', 'Όποιο είναι πιο εύκολο, υπολογίζουμε πρώτα τα επόμενα'],
        'Χωρίς παρενθέσεις, η πρόσθεση και η αφαίρεση γίνονται υποχρεωτικά «από αριστερά προς τα δεξιά» με τη σειρά! Αν υπολογίσετε πρώτα 40 + 30, θα βγει λάθος αποτέλεσμα 50.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, 'Ένα ανθοπωλείο είχε αρχικά 400 τριαντάφυλλα· το πρωί πούλησε ' + sold + ' τριαντάφυλλα και το μεσημέρι έφερε άλλα ' + restock + ' τριαντάφυλλα. Πόσα τριαντάφυλλα έχει τώρα το ανθοπωλείο;',
        ans + ' μολύβια', [(start - sold) + ' μολύβια', (start + sold - restock) + ' μολύβια', (ans + 10) + ' μολύβια'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' ξυλομπογιές.', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Υπάρχουν ' + a + ' ευρώ, ' + p[1] + ' Υπάρχουν ' + b + ' ευρώ. Αφού αγόρασαν μαζί ένα δώρο γενεθλίων που κοστίζει ' + price + ' ευρώ, πόσα ευρώ τους έμειναν;',
        ans + ' ευρώ', [(a + b) + ' ευρώ', (a + b + price) + ' ευρώ', (ans + 10) + ' ευρώ'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' − ' + b + ' + ' + c + ' = (Συχνή παγίδα: μην υπολογίσετε πρώτα ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        'Υπολογισμός από αριστερά προς τα δεξιά: ' + a + ' − ' + b + ' = ' + (a - b) + ', και προσθέτουμε ' + c + ' για να πάρεις ' + ans + ' (Αν προσθέσετε κατά λάθος πρώτα ' + b + '+' + c + ' θα βρείτε λάθος ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'Σύγχυση στο a - b + c με πρόωρη πρόσθεση b + c' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' − ' + b + ' + ' + c + ' = (Συμβουλή: μπορείτε να μεταφέρετε το «+ ' + c + ' » μαζί με το σύμβολο + μπροστά και να το υπολογίσετε πρώτα!)',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        'Μετακίνηση όρου μαζί με το πρόσημό του: ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Μετακίνηση όρων με το πρόσημό τους για αλλαγή σειράς' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'Στη στάση κατέβηκαν από το λεωφορείο ' + off + ' άτομα και ανέβηκαν ' + on + ' άτομα· τώρα μέσα στο λεωφορείο βρίσκονται συνολικά ' + now + ' άτομα. Πόσους επιβάτες είχε «αρχικά» το λεωφορείο;',
        orig + ' παιδιά', [(now - off + on) + ' παιδιά', (now + off + on) + ' παιδιά', (orig + 2) + ' παιδιά'],
        'Αντίστροφη πορεία: αφαιρούμε όσους ανέβηκαν και προσθέτουμε όσους κατέβηκαν: ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' παιδιά!',
        { mode: 'fill', trap: 'Αντίστροφος υπολογισμός αρχικού πλήθους (αντίστροφα πρόσημα + και -)' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'Έξυπνος υπολογισμός: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        'Διαδοχική αφαίρεση δύο αριθμών = αφαίρεση του αθροίσματός τους: 500 - (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: 'Διαφορά μεταξύ διαδοχικής αφαίρεσης και a - b + c' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'Το κουτί Β έχει ' + b + ' βόλους, το κουτί Α έχει ' + d1 + ' βόλους περισσότερους από το Β, και το κουτί Γ έχει ' + d2 + ' βόλους λιγότερους από το Α. Πόσους βόλους έχει το κουτί Γ;',
        c + ' κουκκίδες', [(b - d2) + ' κουκκίδες', (b + d1 + d2) + ' κουκκίδες', a + ' κουκκίδες'],
        'Πρώτα βρίσκουμε το κουτί Α = ' + b + ' + ' + d1 + ' = ' + a + ' βόλους· έπειτα βρίσκουμε το κουτί Γ = ' + a + ' − ' + d2 + ' = ' + c + ' κουκκίδες.',
        { mode: 'fill', trap: 'Σύγκριση δύο βημάτων (προσοχή στον όρο αναφοράς)' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, 'Υπολογίστε: 400 - ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', και έπειτα αφαιρούμε ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Διαδοχική αφαίρεση από ακέραια εκατοντάδα με δανεισμό' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Η Α΄ Δημοτικού έχει ' + a + ' μαθητές, η Β΄ Δημοτικού έχει ' + b + ' μαθητές και η Γ΄ Δημοτικού έχει ' + c + ' μαθητές. Πόσους περισσότερους μαθητές έχουν συνολικά η Α΄ και η Β΄ τάξη μαζί από τη Γ΄ τάξη;',
        diff + ' άτομα', [(a + b) + ' άτομα', (a + b + c) + ' άτομα', (diff + 10) + ' άτομα'],
        'Οριζόντια παράσταση: ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' άτομα.',
        { mode: 'word', trap: 'Άθροισμα δύο ομάδων και διαφορά με την τρίτη' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(Πρόβλημα σκέψης) Το καλάθι Α είχε αρχικά περισσότερα μήλα από το καλάθι Β. Η μαμά πήρε ' + move + ' μήλα από το καλάθι Α και τα έβαλε στο καλάθι Β, οπότε τα δύο καλάθια έγιναν ίσα. Πόσα μήλα περισσότερα είχε «αρχικά» το καλάθι Α από το καλάθι Β;',
        diff + ' μήλα', [move + ' μήλα', (move + 10) + ' μήλα', (move * 4) + ' μήλα'],
        'Το Α λιγόστεψε κατά ' + move + ' μήλα ενώ το Β αυξήθηκε κατά ' + move + ' μήλα· η διαφορά τους μειώθηκε κατά ' + move + ' + ' + move + ' = ' + diff + ' μήλα, άρα αρχικά είχε περισσότερα κατά ' + diff + ' !',
        { mode: 'mc', trap: 'Μεταφορά για εξίσωση: η αρχική διαφορά είναι διπλάσια από τα μεταφερόμενα' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, 'Μετατρέψτε τη διαδοχική πρόσθεση « ' + expr + ' » σε πολλαπλασιασμό και βρείτε το αποτέλεσμα:',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        'Υπάρχουν ' + times + ' φορές το ' + n + ' στην πρόσθεση γράφεται ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, 'Συμπληρώστε το κενό: □ × ' + a + ' = ' + prod + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        'Από την προπαίδεια του ' + a + ' : ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, 'Ποια από τις παρακάτω πράξεις έχει το ίδιο αποτέλεσμα με το « ' + a + ' × ' + b + ' »;',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'Αντιμεταθετική ιδιότητα πολλαπλασιασμού: αν αλλάξουμε τη σειρά των παραγόντων, το γινόμενο δεν αλλάζει (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0 φορές το ' + a + ' στην πρόσθεση ισούται με 0· κάθε αριθμός επί 0 κάνει 0.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Υπολογίστε: 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        'Πόσο κάνουν μαζί 1 νόμισμα των ' + a + ' είναι ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'Κάθε κουτί με ταρτάκια έχει ' + per + ' τεμάχια· η μαμά αγόρασε ' + boxes + ' κουτιά. Πόσα ταρτάκια έχει συνολικά;',
        tot + ' μήλα', [(per + boxes) + ' μήλα', (tot + per) + ' μήλα', (tot - boxes) + ' μήλα'],
        per + ' × ' + boxes + ' = ' + tot + ' μήλα.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'μυρμήγκια (με 6 πόδια το καθένα)' : 'σκυλάκια (με 4 πόδια το καθένα)';
      return H.mkQ(1, 'Στο λιβάδι υπάρχουν ' + n + ' αυγά ' + ani + ' · πόσα πόδια έχουν συνολικά;',
        (legs * n) + ' πλευρές', [(legs + n) + ' πλευρές', (legs * (n + 1)) + ' πλευρές', (legs * (n - 1)) + ' πλευρές'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' πόδια.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' εβδομάδες πόσες ημέρες έχουν συνολικά;',
        days + ' ημέρες', [(weeks * 5) + ' ημέρες', (weeks + 7) + ' ημέρες', (days + 7) + ' ημέρες'],
        '1 εβδομάδα = 7 ημέρες, ' + weeks + ' × 7 = ' + days + ' ημέρες.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Κάθε άλμπουμ αυτοκόλλητων χωράει 10 αυτοκόλλητα· ' + n + ' άλμπουμ πόσα αυτοκόλλητα χωράνε συνολικά;',
        (n * 10) + ' αυτοκόλλητα', [(n + 10) + ' αυτοκόλλητα', (n * 5) + ' αυτοκόλλητα', (n * 10 + 10) + ' αυτοκόλλητα'],
        '10 × ' + n + ' = ' + (n * 10) + ' αυτοκόλλητα.', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, 'Οι κόκκινες χάντρες είναι ' + base + ' · οι μπλε χάντρες είναι ' + k + ' φορές όσες οι κόκκινες. Πόσες είναι οι μπλε χάντρες;',
        ans + ' κουκκίδες', [(base + k) + ' κουκκίδες', (ans + base) + ' κουκκίδες', (ans - k) + ' κουκκίδες'],
        base + ' × ' + k + ' = ' + ans + ' κουκκίδες.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, 'Στην πρωινή συγκέντρωση οι μαθητές παρατάχθηκαν σε ' + r + ' σειρές, και κάθε σειρά είχε ' + c + ' μαθητές. Πόσοι μαθητές υπήρχαν συνολικά;',
        tot + ' άτομα', [(r + c) + ' άτομα', (tot + r) + ' άτομα', (tot - c) + ' άτομα'],
        c + ' × ' + r + ' = ' + tot + ' άτομα.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + ' » ισούται με « ' + a + ' × □»· ποιος αριθμός πρέπει να μπει στο τετραγωνάκι □;',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' φορές το ' + a + ' και ακόμη 1 φορά το ' + a + ', άρα συνολικά ' + (b + 1) + ' φορές το ' + a + ', δηλαδή ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: 'Έννοια πολλαπλασιασμού: προσθέτοντας άλλη 1 ομάδα, ο παράγοντας αυξάνεται κατά 1' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, 'Συγκρίνετε το «0 × ' + n + ' » με το «0 + ' + n + ' »· ποιο δίνει μεγαλύτερο αποτέλεσμα;',
        '0 + ' + n + ' είναι μεγαλύτερο', ['0 × ' + n + ' είναι μεγαλύτερο', 'Είναι ίσα', 'Και τα δύο είναι 0'],
        '0 × ' + n + ' = 0, ενώ 0 + ' + n + ' = ' + n + ', άρα το 0 + ' + n + ' είναι μεγαλύτερο!',
        { mode: 'mc', trap: 'Το 0 επί οποιονδήποτε αριθμό κάνει 0· το 0 συν οποιονδήποτε αριθμό μένει ίδιος' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' και ' + friends + ' φίλοι αγόρασαν ο καθένας ' + each + ' ψαροκεφτέδες. Πόσους ψαροκεφτέδες αγόρασαν όλοι μαζί;',
        tot + ' κουκκίδες', [(friends * each) + ' κουκκίδες', (each + friends) + ' κουκκίδες', (tot + each) + ' κουκκίδες'],
        'Σύνολο ατόμων = ' + name + ' (1 άτομο) + ' + friends + ' φίλοι = ' + people + ' άτομα! Συνολικά αγόρασαν ' + each + ' × ' + people + ' = ' + tot + ' κουκκίδες.',
        { mode: 'fill', trap: 'Ο πρωταγωνιστής και N φίλοι (παράλειψη του πρωταγωνιστή)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'Στην παπουτσοθήκη υπάρχουν ' + pairs + ' ζευγάρια αθλητικά παπούτσια. Πόσα «μονά» παπούτσια υπάρχουν συνολικά στην παπουτσοθήκη;',
        tot + ' αυγά', [pairs + ' αυγά', (pairs + 2) + ' αυγά', (pairs * 4) + ' αυγά'],
        '1 ζευγάρι = 2 παπούτσια, ' + pairs + ' ζευγάρια = 2 × ' + pairs + ' = ' + tot + ' αυγά!',
        { mode: 'fill', trap: 'Κρυμμένη ποσότητα (1 ζευγάρι = 2 τεμάχια)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'Κάθε στυλό κοστίζει ' + p + ' ευρώ· ο Νίκος αγόρασε ' + q + ' στυλό και έδωσε 60 ευρώ. Πόσα ευρώ ρέστα πρέπει να πάρει;',
        change + ' ευρώ', [(p * q) + ' ευρώ', (paid - p) + ' ευρώ', (change + p) + ' ευρώ'],
        'Συνολικό κόστος = ' + p + ' × ' + q + ' = ' + (p * q) + ' ευρώ· ρέστα = 60 - ' + (p * q) + ' = ' + change + ' ευρώ (μην απαντήσετε απευθείας το συνολικό κόστος!).',
        { mode: 'fill', trap: 'Παράλειψη αφαίρεσης από το ποσό πληρωμής για τα ρέστα' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'Κάθε ψωμάκι κοστίζει ' + p + ' ευρώ· ο μπαμπάς αγόρασε «μισή ντουζίνα» ψωμάκια. Πόσα ευρώ πρέπει να πληρώσει συνολικά;',
        tot + ' ευρώ', [(p * 12) + ' ευρώ', (p * 5) + ' ευρώ', (p + 6) + ' ευρώ'],
        'Μισή ντουζίνα = 6 τεμάχια, οπότε πρέπει να πληρώσει ' + p + ' × 6 = ' + tot + ' ευρώ.',
        { mode: 'fill', trap: 'Κρυμμένη ποσότητα (μισή ντουζίνα = 6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(Πρόβλημα σκέψης) Σε έναν ευθύ δρόμο μπροστά από το σχολείο φυτεύτηκαν ' + trees + ' δέντρα, με απόσταση ανάμεσα σε κάθε δύο γειτονικά δέντρα ' + gap + ' m. Ποια είναι η απόσταση από το 1ο δέντρο μέχρι το τελευταίο ( ' + trees + ' ο) δέντρο σε m; (Προσοχή στο μέτρημα των διαστημάτων!)',
        dist + ' m', [(trees * gap) + ' m', ((trees + 1) * gap) + ' m', (trees + gap) + ' m'],
        trees + ' δέντρα έχουν μεταξύ τους μόνο (' + trees + ' − 1) = ' + (trees - 1) + ' διαστήματα! Απόσταση = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' m (μην πολλαπλασιάζετε απευθείας με ' + trees + '!)。',
        { mode: 'word', trap: 'Διαστήματα μεταξύ δέντρων = πλήθος δέντρων μείον 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 και 3 × 4', '2 × 5 και 3 × 4', '2 × 6 και 3 × 5', '2 × 7 και 3 × 4'],
        [18, '2 × 9 και 3 × 6', '2 × 8 και 3 × 6', '2 × 9 και 4 × 5', '3 × 5 και 2 × 9'],
        [24, '3 × 8 και 4 × 6', '3 × 7 και 4 × 6', '3 × 8 και 4 × 5', '4 × 7 και 3 × 8']
      ]);
      return H.mkQ(3, '(Ερώτηση σκέψης) Ποιο από τα παρακάτω ζεύγη πολλαπλασιασμών έχει γινόμενο ίσο με « ' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' έχουν και τα δύο γινόμενο ίσο με ' + pack[0] + '。',
        { mode: 'mc', trap: 'Συνδυασμός διαφορετικών πολλαπλασιασμών με το ίδιο γινόμενο' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        'Σκέψου την προπαίδεια: ' + d + ' × ' + q + ' = ' + n + ', άρα το πηλίκο είναι ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Χώρισε το ' + n + ' καραμέλες μοιράζονται εξίσου σε ' + d + ' παιδιά. Πόσες καραμέλες παίρνει το καθένα;',
        q + ' κουκκίδες', [(q + 1) + ' κουκκίδες', (n - d) + ' κουκκίδες', (q - 1) + ' κουκκίδες'],
        n + ' ÷ ' + d + ' = ' + q + ' κουκκίδες.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'Υπάρχουν ' + tot + ' μήλα, ανά ' + per + ' σε κάθε σακούλα, πόσες σακούλες γεμίζουν ακριβώς;',
        bags + ' σακούλες', [per + ' σακούλες', (bags + 1) + ' σακούλες', (tot - per) + ' σακούλες'],
        tot + ' ÷ ' + per + ' = ' + bags + ' σακούλες.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'Με βάση τον πολλαπλασιασμό « ' + a + ' × ' + b + ' = ' + prod + ' », ποια διαίρεση μπορούμε να γράψουμε;',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        'Το γινόμενο διά έναν παράγοντα δίνει τον άλλον παράγοντα: ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'Στη διαίρεση « ' + n + ' ÷ ' + d + ' = ' + q + ' », ποιος είναι ο διαιρέτης και ποιο το πηλίκο;',
        'Ο διαιρέτης είναι ' + d + ', και το πηλίκο είναι ' + q,
        ['Ο διαιρέτης είναι ' + n + ', και το πηλίκο είναι ' + d, 'Ο διαιρέτης είναι ' + q + ', και το πηλίκο είναι ' + d, 'Ο διαιρέτης είναι ' + d + ', και το πηλίκο είναι ' + n],
        n + ' είναι ο διαιρετέος, ' + d + ' είναι ο διαιρέτης, ' + q + ' είναι το πηλίκο.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        'Χώρισε το ' + a + ' αντικείμενα μοιράζονται εξίσου σε ' + a + ' άτομα, άρα ο καθένας παίρνει 1 αντικείμενο!', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        'Κάθε αριθμός διά 1 δίνει τον ίδιο αριθμό ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Υπολόγισε: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        'Στο άδειο πιάτο υπάρχουν 0 καραμέλες· αν μοιραστούν σε ' + d + ' άτομα, το καθένα παίρνει 0 καραμέλες.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, 'Αγοράζοντας ' + q + ' ίδια στυλό πληρώσαμε συνολικά ' + tot + ' €, πόσο κοστίζει κατά μέσο όρο το κάθε στυλό;',
        p + ' ευρώ', [(p + 1) + ' ευρώ', (tot - q) + ' ευρώ', (p - 1) + ' ευρώ'],
        tot + ' ÷ ' + q + ' = ' + p + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'Από το ' + n + ' αν αφαιρούμε διαδοχικά το ' + d + ', πόσες φορές πρέπει να το αφαιρέσουμε για να φτάσουμε στο 0;',
        q + ' φορές', [d + ' φορές', (q + 1) + ' φορές', (n - d) + ' φορές'],
        'Η διαίρεση είναι σύντομος τρόπος διαδοχικής αφαίρεσης: ' + n + ' ÷ ' + d + ' = ' + q + ' φορές.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'Στο καλάθι υπάρχουν ' + a + ' πορτοκάλια και ' + b + ' μήλα· πόσες φορές περισσότερα είναι τα πορτοκάλια από τα μήλα;',
        k + ' φορές', [(a - b) + ' φορές', (k + 1) + ' φορές', b + ' φορές'],
        a + ' ÷ ' + b + ' = ' + k + ' φορές.', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' ημέρες σε πόσες εβδομάδες αντιστοιχούν;',
        w + ' εβδομάδες', [(w + 1) + ' εβδομάδες', (days - 7) + ' εβδομάδες', (w - 1) + ' εβδομάδες'],
        days + ' ÷ 7 = ' + w + ' εβδομάδες.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'Συμπλήρωσε το κενό: □ ÷ ' + a + ' = ' + b + ', ποιος αριθμός μπαίνει στο τετραγωνάκι □; (Προσοχή, μην κάνεις διαίρεση!)',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'Διαιρετέος = Διαιρέτης × Πηλίκο = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Για να βρεις τον διαιρετέο, κάνε πολλαπλασιασμό' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, 'Συμπλήρωσε το κενό: ' + a + ' ÷ □ = ' + b + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(x), [String(a - b), String(x + 1), String(b)],
        'Διαιρέτης = Διαιρετέος ÷ Πηλίκο = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Λάθος χρήση αφαίρεσης ή πολλαπλασιασμού για την εύρεση άγνωστου διαιρέτη' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' και ' + friends + ' φίλοι μοιράζονται εξίσου ' + tot + ' αυτοκόλλητα. Πόσα παίρνει ο καθένας;',
        each + ' αυτοκόλλητα', [Math.round(tot / friends) + ' αυτοκόλλητα', (each + 1) + ' αυτοκόλλητα', (tot - friends) + ' αυτοκόλλητα'],
        'Συνολικά είναι ' + name + ' (1 άτομο) + ' + friends + ' φίλοι = ' + people + ' άτομα! Ο καθένας παίρνει ' + tot + ' ÷ ' + people + ' = ' + each + ' αυτοκόλλητα.',
        { mode: 'fill', trap: 'Ο ήρωας και N φίλοι μοιράζονται εξίσου (διαιρέτης είναι N + 1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, 'Υπάρχουν ' + a + ' βιβλία ιστοριών, που είναι ' + k + ' φορές περισσότερα από τα κόμικς. Πόσα είναι τα κόμικς;',
        b + ' βιβλία', [(a - k) + ' βιβλία', (a + k) + ' βιβλία', (b + 1) + ' βιβλία'],
        'Τα βιβλία ιστοριών είναι περισσότερα και τα κόμικς λιγότερα· για τα κόμικς κάνουμε διαίρεση: ' + a + ' ÷ ' + k + ' = ' + b + ' βιβλία (όταν βλέπεις «φορές», μην πολλαπλασιάζεις κατά λάθος!).',
        { mode: 'fill', trap: 'Λάθος πολλαπλασιασμός σε αντίστροφο πρόβλημα πολλαπλασίου' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, 'Ποια από τις παρακάτω πράξεις «έχει νόημα και δίνει αποτέλεσμα 0»;',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        'Το 0 μπορεί να είναι διαιρετέος (0 ÷ 6 = 0), αλλά το 0 δεν μπορεί ποτέ να είναι διαιρέτης (6 ÷ 0 δεν έχει νόημα)!',
        { mode: 'mc', trap: 'Το 0 δεν μπορεί να είναι διαιρέτης' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, 'Μια κορδέλα μήκους ' + len + ' cm διπλώνεται στη μέση μία φορά και ξανά στη μέση (δύο φορές συνολικά). Αν την κόψουμε, πόσο cm μήκος θα έχει κάθε κομμάτι;',
        ans + ' εκατοστά', [(len / 2) + ' εκατοστά', (len - 2) + ' εκατοστά', (ans + 2) + ' εκατοστά'],
        'Με 1 δίπλωμα γίνονται 2 κομμάτια, με 2 διπλώματα 2 × 2 = 4 κομμάτια! Κάθε κομμάτι έχει μήκος ' + len + ' ÷ 4 = ' + ans + ' cm (όχι διά 2!).',
        { mode: 'fill', trap: 'Δύο διπλώματα στη μέση δίνουν 4 κομμάτια, όχι 2' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(Πρόβλημα με πράξη) Ο δάσκαλος έχει ' + a + ' κόκκινα μήλα και ' + b + ' πράσινα μήλα, και τα μοιράζει εξίσου σε ' + d + ' πιάτα. Πόσα μήλα έχει το κάθε πιάτο;',
        each + ' μήλα', [tot + ' μήλα', (each + 1) + ' μήλα', (each - 1) + ' μήλα'],
        'Σύνολο = ' + a + ' + ' + b + ' = ' + tot + ' μήλα· σε κάθε πιάτο = ' + tot + ' ÷ ' + d + ' = ' + each + ' μήλα.',
        { mode: 'word', trap: 'Πρόβλημα δύο βημάτων: πρώτα πρόσθεση, μετά ίση μοιρασιά' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(Ερώτηση σκέψης) Ένα ξύλο μήκους ' + tot + ' cm το πριονίζουμε ομοιόμορφα « ' + cuts + ' φορές». Πόσο cm μήκος έχει κάθε κομμάτι; (Προσοχή: με ' + cuts + ' κοψιές, πόσα κομμάτια γίνονται;)',
        each + ' εκατοστά', [Math.round(tot / cuts) + ' εκατοστά', (each + 1) + ' εκατοστά', (tot - cuts) + ' εκατοστά'],
        'Με ' + cuts + ' κοψιές χωρίζεται σε ' + cuts + ' + 1 = ' + segs + ' κομμάτια! Κάθε κομμάτι έχει μήκος ' + tot + ' ÷ ' + segs + ' = ' + each + ' cm (μην διαιρείς κατευθείαν διά ' + cuts + '!)。',
        { mode: 'word', trap: 'Αριθμός κομματιών = αριθμός κοψιών + 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' = (γράψε το πηλίκο και το υπόλοιπο)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', υπόλοιπο ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'Στη διαίρεση με υπόλοιπο «□ ÷ ' + d + ' = 6 … ★», ποιο είναι το μεγαλύτερο δυνατό υπόλοιπο ★;',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Το υπόλοιπο πρέπει να είναι μικρότερο από τον διαιρέτη, άρα μέγιστο υπόλοιπο = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, 'Ποια από τις παρακάτω διαιρέσεις με υπόλοιπο είναι 【ΛΑΘΟΣ】;',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        'Στο 31 ÷ 6 = 4 … 7, το υπόλοιπο 7 είναι μεγαλύτερο από τον διαιρέτη 6, που σημαίνει ότι το πηλίκο είναι πολύ μικρό (πρέπει να είναι πηλίκο 5, υπόλοιπο 1)!', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Χώρισε το ' + n + ' βόλοι μοιράζονται εξίσου σε ' + d + ' παιδιά. Αφού το καθένα πάρει ' + q + ' βόλους, πόσοι περισσεύουν;',
        r + ' κουκκίδες', [q + ' κουκκίδες', (d - r) + ' κουκκίδες', (r + 1) + ' κουκκίδες'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', και περισσεύουν ' + r + ' κουκκίδες.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'Υπάρχουν ' + n + ' πορτοκάλια, ανά ' + per + ' σε κάθε σακούλα, πόσες σακούλες γεμίζουν το πολύ; Πόσα περισσεύουν;',
        q + ' σακούλες, υπόλοιπο ' + r + ' μήλα', [r + ' σακούλες, υπόλοιπο ' + q + ' μήλα', (q + 1) + ' σακούλες, υπόλοιπο 0', (q - 1) + ' σακούλες, υπόλοιπο ' + (r + per) + ' μήλα'],
        n + ' ÷ ' + per + ' = ' + q + ' (σακούλες) … ' + r + ' (τεμάχια).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Ένας αριθμός διά ' + d + ', και το πηλίκο είναι ' + q + ', και το υπόλοιπο είναι ' + r + '. Ποιος είναι αυτός ο αριθμός;',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'Διαιρετέος = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' ημέρες σε πόσες εβδομάδες και πόσες ημέρες αντιστοιχούν;',
        w + ' εβδομάδες και ' + r + ' ημέρες', [(w + 1) + ' εβδομάδες και ' + r + ' ημέρες', r + ' εβδομάδες και ' + w + ' ημέρες', w + ' εβδομάδες και ' + (7 - r) + ' ημέρες'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, 'Ποιος από τους παρακάτω αριθμούς διαιρείται διά ' + d + ' «χωρίς υπόλοιπο»;',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ', διαιρείται ακριβώς χωρίς υπόλοιπο.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, 'Στο «□ ÷ ▲ = 5 … ' + r + ' », ποιος είναι ο 【ελάχιστος】 δυνατός διαιρέτης ▲;',
        String(r + 1), [String(r), String(r - 1), '1'],
        'Ο διαιρέτης πρέπει να είναι μεγαλύτερος από το υπόλοιπο ' + r + ', άρα ο ελάχιστος διαιρέτης είναι ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'Αν διαιρέσεις οποιονδήποτε «περιττό» αριθμό (π.χ. ' + odd + ') διά 2, ποιο είναι πάντα το υπόλοιπο;',
        '1', ['0', '2', '3'],
        'Ο άρτιος διά 2 δίνει υπόλοιπο 0, ενώ ο περιττός διά 2 δίνει πάντα υπόλοιπο 1.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, 'Ποιος είναι ο μεγαλύτερος ακέραιος που μπορεί να μπει στο τετραγωνάκι □, ώστε να ισχύει «□ × ' + d + ' ＜ ' + n + ' »;',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ', ενώ ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ', άρα ο μεγαλύτερος αριθμός είναι ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, 'Κάθε αυτοκόλλητο κοστίζει ' + p + ' €, η Μαρία έχει ' + money + ' €, πόσα μπορεί να αγοράσει το πολύ; Πόσα € της περισσεύουν;',
        q + ' αυτοκόλλητα, ρέστα ' + r + ' ευρώ', [(q + 1) + ' αυτοκόλλητα, ρέστα 0 €', r + ' αυτοκόλλητα, ρέστα ' + q + ' ευρώ', q + ' αυτοκόλλητα, ρέστα ' + (p - r) + ' ευρώ'],
        money + ' ÷ ' + p + ' = ' + q + ' (αυτοκόλλητα) … ' + r + ' (€).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Υπάρχουν ' + people + ' παιδιά πηγαίνουν στο πάρκο με ταξί· κάθε ταξί χωράει το πολύ ' + cap + ' άτομα. Πόσα ταξί χρειάζονται το λιγότερο;',
        (full + 1) + ' ταξί', [full + ' ταξί', (full + 2) + ' ταξί', r + ' ταξί'],
        people + ' ÷ ' + cap + ' = ' + full + ' (ταξί) … ' + r + ' (άτομα)· τα υπόλοιπα ' + r + ' άτομα χρειάζονται ακόμα 1 ταξί (στρογγυλοποίηση προς τα πάνω), άρα χρειάζονται το λιγότερο ' + (full + 1) + ' ταξί!',
        { mode: 'fill', trap: 'Στρογγυλοποίηση υπολοίπου προς τα πάνω (ελάχιστος αριθμός)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Κάθε ' + need + ' λουλούδια γίνονται ένα μπουκέτο· το ανθοπωλείο έχει ' + tot + ' λουλούδια, πόσα ολόκληρα μπουκέτα μπορεί να φτιάξει το πολύ;',
        q + ' μπουκέτα', [(q + 1) + ' μπουκέτα', r + ' μπουκέτα', (q - 1) + ' μπουκέτα'],
        tot + ' ÷ ' + need + ' = ' + q + ' (μπουκέτα) … ' + r + ' (λουλούδια)· τα υπόλοιπα ' + r + ' λουλούδια δεν φτάνουν για 1 μπουκέτο (παράλειψη υπολοίπου), άρα φτιάχνει το πολύ ' + q + ' μπουκέτα!',
        { mode: 'fill', trap: 'Παράλειψη υπολοίπου (μέγιστος αριθμός)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, 'Ο δάσκαλος έχει ' + tot + ' καραμέλες και θέλει να τις μοιράσει εξίσου σε ' + d + ' μαθητές χωρίς να περισσέψει καμία. Πόσες καραμέλες τουλάχιστον πρέπει να «αγοράσει επιπλέον» ο δάσκαλος;',
        add + ' κουκκίδες', [r + ' κουκκίδες', d + ' κουκκίδες', (add + d) + ' κουκκίδες'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + ' · υπάρχει ήδη υπόλοιπο ' + r + ' καραμέλες, οπότε αν αγοράσει άλλες ' + d + ' − ' + r + ' = ' + add + ' καραμέλες φτάνουν ακριβώς για να μοιράσει άλλον έναν γύρο!',
        { mode: 'fill', trap: 'Συμπλήρωση υπολοίπου (διαιρέτης μείον υπόλοιπο)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, 'Στο κουτί υπάρχουν ' + tot + ' μπισκότα και τα συσκευάζει ανά ' + d + ' σε κάθε πακέτο. Πόσα μπισκότα τουλάχιστον πρέπει να «βγάλει», ώστε όσα μείνουν να γεμίσουν ακριβώς ακέραιο αριθμό πακέτων;',
        r + ' μπισκότα', [(d - r) + ' μπισκότα', q + ' μπισκότα', d + ' μπισκότα'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + ' · αν αφαιρέσουμε το περίσσευμα (υπόλοιπο) των ' + r + ' μπισκότων, η διαίρεση γίνεται ακριβής!',
        { mode: 'fill', trap: 'Διάκριση μεταξύ αφαίρεσης (υπόλοιπο) και προσθήκης (διαιρέτης μείον υπόλοιπο)' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, 'Στην πράξη «□ ÷ ' + d + ' = ' + q + ' … ★», ποιος είναι ο 【μεγαλύτερος】 δυνατός διαιρετέος □;',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'Για να είναι ο διαιρετέος όσο το δυνατόν μεγαλύτερος, το υπόλοιπο πρέπει να πάρει τη μέγιστη τιμή (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: 'Για μέγιστο διαιρετέο παίρνουμε το μέγιστο υπόλοιπο d - 1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['Κόκκινο', 'Κίτρινο', 'Μπλε', 'Πράσινο'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, 'Τα σημαιάκια της αίθουσας επαναλαμβάνονται με τη σειρά 4 χρωμάτων «Κόκκινο, Κίτρινο, Μπλε, Πράσινο, Κόκκινο, Κίτρινο, Μπλε, Πράσινο…». Τι χρώμα είναι το ' + n + ' ο σημαιάκι;',
        ans, colors.filter(function (c) { return c !== ans; }),
        'Ανά 4 σημαιάκια σε κάθε ομάδα: ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' ομάδες και υπόλοιπο ' + r + ' σημαιάκια· το υπόλοιπο ' + r + ' αντιστοιχεί στη θέση ' + (r || 4) + ' κάθε ομάδας — ' + ans + '!',
        { mode: 'mc', trap: 'Χρήση υπολοίπου για εύρεση θέσης σε περιοδικό μοτίβο' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['Κόκκινη χάντρα', 'Κίτρινη χάντρα', 'Μπλε χάντρα', 'Άσπρη χάντρα', 'Πράσινη χάντρα'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(Ερώτηση σκέψης) Ένα βραχιόλι είναι φτιαγμένο με επαναλαμβανόμενες ομάδες των 5 χαντρών «Κόκκινη, Κίτρινη, Μπλε, Άσπρη, Πράσινη». Τι χρώμα είναι η ' + n + ' η χάντρα; (Προσοχή: δεν υπάρχει υπόλοιπο!)',
        'Πράσινη χάντρα', ['Κόκκινη χάντρα', 'Κίτρινη χάντρα', 'Άσπρη χάντρα'],
        n + ' ÷ 5 = ' + (n / 5) + ' ομάδες ακριβώς χωρίς υπόλοιπο, που σημαίνει ότι βρίσκεται στην ' + (n / 5) + ' η ομάδα και είναι η 【τελευταία】 — Πράσινη χάντρα (μην απαντήσετε κατά λάθος την 1η, την κόκκινη!).',
        { mode: 'mc', trap: 'Όταν η διαίρεση είναι ακριβής (υπόλοιπο 0), αντιστοιχεί στο τελευταίο στοιχείο της ομάδας' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Στο τμήμα Β1 υπάρχουν ' + boys + ' αγόρια και ' + girls + ' κορίτσια που πάνε για βαρκάδα. Κάθε βάρκα χωράει το πολύ ' + cap + ' άτομα. Πόσες βάρκες τουλάχιστον χρειάζεται να νοικιάσει όλη η τάξη;',
        boats + ' βάρκες', [Math.floor(tot / cap) + ' βάρκες', (boats + 1) + ' βάρκες', (tot % cap) + ' βάρκες'],
        'Σύνολο ατόμων = ' + boys + ' + ' + girls + ' = ' + tot + ' άτομα· ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' (βάρκες)… ' + (tot % cap) + ' (άτομα)· στρογγυλοποιώντας προς τα πάνω χρειάζονται τουλάχιστον ' + boats + ' βάρκες.',
        { mode: 'word', trap: 'Πρώτα προσθέτουμε τα άτομα και μετά στρογγυλοποιούμε προς τα πάνω για τις βάρκες' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, 'Κοίταξε τις χάντρες στον άβακα της εικόνας και γράψε τον τετραψήφιο αριθμό που παριστάνει:',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Χιλιάδες ' + d[0] + ', Εκατοντάδες ' + d[1] + ', Δεκάδες ' + d[2] + ', Μονάδες ' + d[3] + ', γράφεται ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['Χ', 'εκατό', 'Δ', 'Μ']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', 'τρεις χιλιάδες σαράντα πέντε', 'τρεις χιλιάδες τετρακόσια πέντε', 'τρεις χιλιάδες τέσσερα πέντε', 'τριακόσια σαράντα πέντε'],
        ['5 208', 'πέντε χιλιάδες διακόσια οκτώ', 'πέντε χιλιάδες είκοσι οκτώ', 'πέντε χιλιάδες μηδέν διακόσια οκτώ', 'πέντε χιλιάδες διακόσια ογδόντα'],
        ['7 060', 'επτά χιλιάδες εξήντα', 'επτακόσια εξήντα', 'επτά χιλιάδες έξι', 'επτά χιλιάδες εξακόσια']
      ]);
      return H.mkQ(1, 'Πώς διαβάζεται ο τετραψήφιος αριθμός « ' + pack[0] + ' » ολογράφως (με λέξεις):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Το 0 στη μέση και στο τέλος δεν διαβάζεται, άρα διαβάζεται « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', 'τέσσερις χιλιάδες έξι', 'τέσσερις χιλιάδες μηδέν μηδέν έξι', 'τέσσερις χιλιάδες εξήντα', 'τέσσερις χιλιάδες εξακόσια'],
        ['6 009', 'έξι χιλιάδες εννέα', 'έξι χιλιάδες μηδέν μηδέν εννέα', 'έξι χιλιάδες ενενήντα', 'εξακόσια εννέα'],
        ['8 003', 'οκτώ χιλιάδες τρία', 'οκτώ χιλιάδες μηδέν μηδέν τρία', 'οκτώ χιλιάδες τριάντα', 'οκτώ χιλιάδες τριακόσια']
      ]);
      return H.mkQ(1, 'Πώς διαβάζεται ο τετραψήφιος αριθμός « ' + pack[0] + ' » ολογράφως (με λέξεις):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Δύο συνεχόμενα 0 στη μέση παραλείπονται κατά την ανάγνωση, άρα διαβάζεται « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['δύο χιλιάδες πενήντα', '2 050', '2 500', '2 005', '250'],
        ['πέντε χιλιάδες τριακόσια τέσσερα', '5 304', '5 340', '5 034', '534'],
        ['εννέα χιλιάδες οκτώ', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, 'Γράψε τον αριθμό « ' + pack[0] + ' » γράφεται με ψηφία:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Ευθυγραμμίζουμε τις θέσεις Χ, Ε, Δ, Μ συμπληρώνοντας τα κενά με 0, και παίρνουμε ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, 'Ανάμεσα στους τέσσερις αριθμούς « ' + num + ' », ποια είναι η αξία του ψηφίου « ' + a + ' » σε ποια θέση βρίσκεται;',
        'Χιλιάδες', ['Εκατοντάδες', 'Δεκάδες', 'Δεκάδες χιλιάδες'],
        'Η 4η θέση από δεξιά είναι οι χιλιάδες, ' + a + ' αντιπροσωπεύει ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, 'Ανάμεσα στους τέσσερις αριθμούς « ' + num + ' », ποια είναι η αξία του ψηφίου « ' + b + ' » ποια αξία έχει;',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' βρίσκεται στις εκατοντάδες, που σημαίνει ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, 'Υπολόγισε: ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        'Στις εκατοντάδες δεν υπάρχει ψηφίο, άρα βάζουμε 0, και συνολικά έχουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, 'Σύγκρινε το « ' + a + ' » και το « ' + b + ' », ποιος είναι μεγαλύτερος;',
        String(b), [String(a), 'Είναι ίσοι', 'Δεν μπορούν να συγκριθούν'],
        'Οι χιλιάδες είναι ίδιες, στις εκατοντάδες 9 > 8, άρα ' + b + ' είναι μεγαλύτερο.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'Μέτρησε μπροστά ακολουθώντας το μοτίβο: ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □, τι πρέπει να μπει στο □;',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        'Προσθέτουμε 500 κάθε φορά: ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, 'Πόσα « ' + unit + ' » μαζί κάνουν ακριβώς 1 000;',
        cnt + ' μήλα', [(cnt * 2) + ' μήλα', (cnt + 1) + ' μήλα', (cnt === 10 ? 100 : 10) + ' μήλα'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, 'Κατά πόσο είναι μεγαλύτερος «ο μικρότερος τετραψήφιος αριθμός» από «τον μεγαλύτερο τριψήφιο αριθμό»;',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, ': περικλείεται από ' + th + ' χιλιάδες και ' + t + ' δεκάδες;',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (βάζουμε 0 στις εκατοντάδες και τις μονάδες).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, 'Ποιος από τους παρακάτω τετραψήφιους αριθμούς ΔΕΝ έχει κανένα «0» στη μέση (όλα τα μηδενικά του είναι στο τέλος);',
        '3 400', ['3 040', '3 404', '3 004'],
        'Στο 3 400 και τα δύο 0 βρίσκονται στο τέλος (διαβάζεται «τρεις χιλιάδες τετρακόσια»)· όλοι οι άλλοι τρεις αριθμοί έχουν 0 στη μέση!',
        { mode: 'mc', trap: 'Μηδενικά στο τέλος έναντι μηδενικών στη μέση' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, 'Χρησιμοποιώντας τις κάρτες ψηφίων «0, 3, 6, 8» μία φορά την καθεμία, φτιάξε τον 【μικρότερο τετραψήφιο αριθμό】. Ποιος είναι;',
        '3 068', ['0 368', '3 608', '3 680'],
        'Στις χιλιάδες δεν μπορούμε να βάλουμε 0, οπότε βάζουμε το μικρότερο μη μηδενικό ψηφίο 3, στις εκατοντάδες βάζουμε αμέσως το 0, και τα υπόλοιπα από το μικρότερο στο μεγαλύτερο, άρα 3 068!',
        { mode: 'fill', trap: 'Στον μικρότερο τετραψήφιο αριθμό οι χιλιάδες δεν μπορεί να είναι 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, 'Χρησιμοποιώντας τις κάρτες ψηφίων «1, 4, 7, 9» μία φορά την καθεμία, φτιάξε τον 【μεγαλύτερο τετραψήφιο άρτιο αριθμό】. Ποιος είναι;',
        '9 714', ['9 741', '9 471', '7 914'],
        'Για να είναι άρτιος, στις μονάδες πρέπει να μπει ο άρτιος αριθμός 4, και τα υπόλοιπα 9, 7, 1 από το μεγαλύτερο στο μικρότερο στις υψηλότερες θέσεις, άρα 9 714 (το 9 741 είναι περιττός!).',
        { mode: 'fill', trap: 'Για τον μεγαλύτερο άρτιο αριθμό οι μονάδες πρέπει να είναι άρτιο ψηφίο' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, 'Ξεκινώντας από το « ' + start + ' », αν μετρήσεις αντίστροφα αφαιρώντας 1 τέσσερις φορές, σε ποιον αριθμό θα φτάσεις;',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Αντίστροφη μέτρηση με διαδοχικούς δανεισμούς περνώντας τη χιλιάδα' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, 'Βάλε τους αριθμούς «4 080, 4 008, 4 800, 4 088» από τον 【μικρότερο στον μεγαλύτερο】 (βαθμολογείται μόνο αν είναι όλα σωστά):',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'Συγκρίνουμε πρώτα τις εκατοντάδες και μετά τις δεκάδες και τις μονάδες: 4 008 < 4 080 < 4 088 < 4 800.',
        { mode: 'mc', trap: 'Διάταξη τετραψήφιων αριθμών με πολλά μηδενικά' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, 'Μέτρησε από « ' + num + ' » περιέχει 【συνολικά】 πόσες «εκατοντάδες» (100);',
        h + ' μήλα', [(h % 10) + ' μήλα', Math.floor(h / 10) + ' μήλα', (h * 10) + ' μήλα'],
        'Κάθε 1 000 έχει 10 εκατοντάδες (100), άρα το ' + num + ' περιέχει συνολικά ' + h + ' εκατοντάδες (μην κοιτάς μόνο το ψηφίο των εκατοντάδων!).',
        { mode: 'fill', trap: 'Εξέταση μόνο του ψηφίου των εκατοντάδων ξεχνώντας τις εκατοντάδες μέσα στις χιλιάδες' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(Ερώτηση σκέψης) Σε έναν άβακα 4 στύλων (Χ, Ε, Δ, Μ), αν βάλεις και τις 【5 χάντρες】, ποιος είναι ο «μεγαλύτερος τετραψήφιος αριθμός» και ποιος ο «μικρότερος τετραψήφιος αριθμός» που μπορούν να σχηματιστούν;',
        'Μεγαλύτερος 5 000, μικρότερος 1 004', ['Μεγαλύτερος 5 000, μικρότερος 1 040', 'Μεγαλύτερος 5 555, μικρότερος 1 004', 'Μεγαλύτερος 4 100, μικρότερος 1 004'],
        'Βάζοντας όλες στις χιλιάδες παίρνουμε τον μεγαλύτερο 5 000· αφήνοντας 1 χάντρα στις χιλιάδες και τις υπόλοιπες 4 στις μονάδες παίρνουμε τον μικρότερο 1 004!',
        { mode: 'mc', trap: 'Σχηματισμός μεγαλύτερου και μικρότερου τετραψήφιου αριθμού με συγκεκριμένο πλήθος χαντρών' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(Ερώτηση σκέψης) Χρησιμοποιώντας τις κάρτες ψηφίων «1, 5, 8, 9» μία φορά την καθεμία, φτιάξε τον τετραψήφιο αριθμό που είναι 【πιο κοντά στο 6 000】. Ποιος είναι;',
        '5 981', ['5 891', '8 159', '5 918'],
        'Το 5 981 απέχει μόλις 19 από το 6 000, που είναι η πιο κοντινή τιμή απ\' όλους τους συνδυασμούς!',
        { mode: 'mc', trap: 'Για να πλησιάσουμε το 6000 χρησιμοποιούμε 59XX κάνοντάς το όσο μεγαλύτερο γίνεται' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' μέτρα (m) πόσα εκατοστά (cm) είναι;',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 m = 100 cm, άρα ' + m + ' m = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' εκατοστά (cm) πόσα μέτρα (m) είναι;',
        m + ' m', [(m * 10) + ' m', (m * 100) + ' m', (m + 1) + ' m'],
        'Κάθε 100 cm είναι 1 m, άρα ' + (m * 100) + ' cm = ' + m + ' m.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' m και ' + cm + ' cm» πόσα εκατοστά (cm) είναι;',
        tot + ' εκατοστά', [(m * 10 + cm) + ' εκατοστά', (m + cm) + ' εκατοστά', (tot + 10) + ' εκατοστά'],
        m + ' m = ' + (m * 100) + ' cm, συν ' + cm + ' cm = ' + tot + ' εκατοστά.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' cm πόσα μέτρα και πόσα εκατοστά είναι;',
        m + ' m και ' + cm + ' εκατοστά', [cm + ' m και ' + m + ' εκατοστά', (m * 10) + ' m και ' + cm + ' εκατοστά', (m + 1) + ' m και ' + cm + ' εκατοστά'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' m και ' + cm + ' εκατοστά.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['Το μήκος ενός μολυβιού (περίπου 16 μονάδες)', 'εκατοστά (cm)', 'μέτρα (m)', 'γραμμάρια (g)', 'λίτρα (L)'],
        ['Το μήκος του πίνακα της τάξης (περίπου 4 μονάδες)', 'μέτρα (m)', 'εκατοστά (cm)', 'κιλά (kg)', 'χιλιοστόλιτρα (mL)'],
        ['Το ύψος ενός διώροφου λεωφορείου (περίπου 4 μονάδες)', 'μέτρα (m)', 'εκατοστά (cm)', 'γραμμάρια (g)', 'λεπτά'],
        ['Το πλάτος ενός παραμυθιού (περίπου 18 μονάδες)', 'εκατοστά (cm)', 'μέτρα (m)', 'κιλά (kg)', 'ώρες']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », ποια μονάδα μήκους ταιριάζει καλύτερα στην παρένθεση;',
        pack[1], [pack[2], pack[3], pack[4]],
        'Για πιο κοντά αντικείμενα χρησιμοποιούμε εκατοστά (cm)· για πίνακα, λεωφορείο, ιστό σημαίας, πισίνα χρησιμοποιούμε μέτρα (m).', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, 'Πόσα εκατοστά είναι «μισό μέτρο»;',
        '50 εκατοστά', ['5 εκατοστά', '500 εκατοστά', '10 εκατοστά'],
        '1 μέτρο = 100 εκατοστά, μισό μέτρο = 100 ÷ 2 = 50 εκατοστά.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, 'Το κόκκινο σχοινί έχει μήκος ' + a + ' cm, και το μπλε σχοινί έχει μήκος ' + b + ' cm. Πόσα μέτρα και πόσα εκατοστά είναι το συνολικό μήκος των δύο σχοινιών;',
        '1 μέτρο ' + (tot - 100) + ' εκατοστά', ['1 μέτρο ' + tot + ' εκατοστά', '2 μέτρα ' + (tot - 100) + ' εκατοστά', (tot - 100) + ' εκατοστά'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 μέτρο ' + (tot - 100) + ' εκατοστά.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, 'Από μια κορδέλα μήκους 1 μέτρου κόβουμε ' + cut + ' εκατοστά. Πόσα εκατοστά μένουν;',
        rem + ' εκατοστά', [(cut - 1) + ' εκατοστά', (rem + 10) + ' εκατοστά', (100 + cut) + ' εκατοστά'],
        '1 μέτρο = 100 εκατοστά· 100 - ' + cut + ' = ' + rem + ' εκατοστά.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' έχει ύψος 1 μέτρο και 35 εκατοστά, και ' + p[1] + ' έχει ύψος 128 εκατοστά. Ποιο παιδί είναι πιο ψηλό; Κατά πόσα εκατοστά;',
        p[0] + ' έχει μεγαλύτερο ύψος, κατά ' + diff + ' εκατοστά', [p[1] + ' έχει μεγαλύτερο ύψος, κατά ' + diff + ' εκατοστά', p[0] + ' έχει μεγαλύτερο ύψος, κατά 17 εκατοστά', 'Έχουν το ίδιο ύψος'],
        '1 μέτρο 35 εκατοστά = 135 εκατοστά > 128 εκατοστά, διαφορά 135 - 128 = ' + diff + ' εκατοστά.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, 'Ποιο όργανο μέτρησης είναι πιο κατάλληλο για να μετρήσουμε το μήκος του στίβου στην αυλή του σχολείου;',
        'Μετρητικός τροχός (ή μεζούρα)', ['Μικρός χάρακας 15 εκατοστών', 'Τρίγωνος χάρακας', 'Ζυγαριά'],
        'Για μεγαλύτερες αποστάσεις είναι κατάλληλος ο μετρητικός τροχός ή η μεγάλη μεζούρα.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'Το σχοινί Α έχει μήκος ' + a + ' cm, το σχοινί Β έχει μήκος ' + b + ' cm. Πόσα cm πρέπει να έχει μήκος ένα τρίτο σχοινί Γ, ώστε τα τρία μαζί να είναι ακριβώς 2 μέτρα;',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 μέτρα = 200 cm· 200 - ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'Κάθε βήμα του Γιώργου έχει μήκος 50 εκατοστά. Πόσα βήματα πρέπει να κάνει για να διανύσει ακριβώς ' + m + ' μέτρα;',
        steps + ' βήματα', [m + ' βήματα', (steps * 2) + ' βήματα', (steps + 1) + ' βήματα'],
        m + ' m = ' + (m * 100) + ' εκατοστά· ' + (m * 100) + ' ÷ 50 = ' + steps + ' βήματα.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' m και ' + cm + ' εκατοστά» σε πόσα εκατοστά ισούται; (Προσοχή: βάλε 0 στις δεκάδες!)',
        tot + ' εκατοστά', [(m * 10 + cm) + ' εκατοστά', (m * 100 + cm * 10) + ' εκατοστά', (m + cm) + ' εκατοστά'],
        m + ' m = ' + (m * 100) + ' cm, συν ' + cm + ' cm = ' + tot + ' εκατοστά (όχι ' + (m * 10 + cm) + ' ή ' + (m * 100 + cm * 10) + ' εκατοστά!).',
        { mode: 'fill', trap: 'Παράλειψη του 0 στις δεκάδες στη μετατροπή μέτρων σε εκατοστά' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, 'Σύγκρινε το « ' + m + ' m και ' + cm + ' εκατοστά» και « ' + v2 + ' εκατοστά», ποιο είναι μεγαλύτερο;',
        v2 + ' εκατοστά είναι μεγαλύτερο', ['Έχουν το ίδιο μήκος', m + ' m και ' + cm + ' εκατοστά είναι μεγαλύτερο', 'Δεν μπορούν να συγκριθούν'],
        m + ' m και ' + cm + ' cm = ' + v1 + ' εκατοστά < ' + v2 + ' εκατοστά!',
        { mode: 'mc', trap: 'Εσφαλμένη μετατροπή X μέτρα Y εκατοστά σε XY0 εκατοστά' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, 'Βάλε στη σειρά από το [ΜΙΚΡΟΤΕΡΟ στο ΜΕΓΑΛΥΤΕΡΟ] τα μήκη «2 μέτρα 5 εκατοστά, 250 εκατοστά, 198 εκατοστά, 3 μέτρα» (βαθμολογείται μόνο αν είναι όλα σωστά):',
        '198 εκατοστά < 2 μέτρα 5 εκατοστά < 250 εκατοστά < 3 μέτρα',
        ['198 εκατοστά < 250 εκατοστά < 2 μέτρα 5 εκατοστά < 3 μέτρα', '2 μέτρα 5 εκατοστά < 198 εκατοστά < 250 εκατοστά < 3 μέτρα', '3 μέτρα < 250 εκατοστά < 2 μέτρα 5 εκατοστά < 198 εκατοστά'],
        'Μετατροπή όλων σε εκατοστά: 198 cm < 205 cm < 250 cm < 300 cm.',
        { mode: 'mc', trap: 'Διάταξη μεικτών μονάδων (μέτρα και εκατοστά)' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, 'Ένα ύφασμα έχει μήκος ' + m + ' μέτρα. Κόβουμε ' + cut + ' εκατοστά για χειροτεχνία. Πόσα «εκατοστά» μένουν;',
        rem + ' εκατοστά', [(cut - m) + ' εκατοστά', (rem + 100) + ' εκατοστά', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' εκατοστά'],
        m + ' m = ' + (m * 100) + ' εκατοστά· ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' εκατοστά.',
        { mode: 'fill', trap: 'Απευθείας αφαίρεση μέτρων και εκατοστών χωρίς μετατροπή' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' Ύψος ' + a + ' εκατοστά, και σε σύγκριση με ' + p[1] + ' είναι «πιο κοντό» κατά ' + diff + ' εκατοστά. ' + p[1] + ' πόσα εκατοστά ύψος έχει;',
        b + ' εκατοστά', [(a - diff) + ' εκατοστά', (b + 10) + ' εκατοστά', (a + 100) + ' εκατοστά'],
        p[0] + ' Αφού είναι πιο κοντό, ' + p[1] + ' έχει μεγαλύτερο ύψος, άρα κάνουμε πρόσθεση: ' + a + ' + ' + diff + ' = ' + b + ' εκατοστά!',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση (πρόσθεση όταν βλέπουμε «πιο κοντό»)' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, 'Αφού διπλώσουμε ένα σχοινί στη μέση σε δύο ίσα μέρη, μετράμε το μήκος του και είναι ' + half + ' εκατοστά. Πόσα μέτρα και πόσα εκατοστά ήταν το αρχικό μήκος του σχοινιού;',
        '1 μέτρο ' + (full - 100) + ' εκατοστά', [half + ' εκατοστά', '2 μέτρα ' + (full - 100) + ' εκατοστά', '1 μέτρο ' + half + ' εκατοστά'],
        'Αρχικό μήκος = ' + half + ' + ' + half + ' = ' + full + ' εκατοστά = 1 μέτρο ' + (full - 100) + ' εκατοστά.',
        { mode: 'mc', trap: 'Εύρεση αρχικού μήκους από δίπλωμα στη μέση και μετατροπή σε μέτρα και εκατοστά' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(Πρόβλημα με παράσταση πράξεων) Ο Κώστας στο πρώτο άλμα πήδηξε 1 μέτρο 28 εκατοστά και στο δεύτερο 1 μέτρο 35 εκατοστά. Πόσα εκατοστά λείπουν ώστε τα δύο άλματα μαζί να φτάσουν τα 3 μέτρα;',
        rem + ' εκατοστά', [tot + ' εκατοστά', (rem + 100) + ' εκατοστά', (300 - j1) + ' εκατοστά'],
        'Δύο άλματα μαζί = 128 + 135 = 263 εκατοστά· από τα 300 εκατοστά λείπουν 300 - 263 = ' + rem + ' εκατοστά.',
        { mode: 'word', trap: 'Μετατροπή σύνθετων μονάδων σε εκατοστά και διαδοχική αφαίρεση' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(Πρόβλημα με παράσταση πράξεων) Δένουμε μαζί ένα καλάμι μήκους 1 μέτρου 20 εκατοστών και ένα καλάμι μήκους 1 μέτρου 10 εκατοστών. Το τμήμα που επικαλύπτεται στη μέση έχει μήκος 15 εκατοστά. Πόσα εκατοστά είναι το συνολικό μήκος μετά το δέσιμο;',
        ans + ' εκατοστά', [(a + b) + ' εκατοστά', (a + b + ov) + ' εκατοστά', (a + b - 2 * ov) + ' εκατοστά'],
        '120 + 110 − 15 = ' + ans + ' εκατοστά (το σημείο επικάλυψης αφαιρείται μόνο μία φορά!).',
        { mode: 'word', trap: 'Σύνδεση με επικάλυψη: αφαίρεση του μήκους επικάλυψης μία φορά' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, 'Κοίταξε το ρολόι στην εικόνα. Τι ώρα είναι;',
        h + ' και ' + m + ' λεπτά', [(h + 1) + ' και ' + m + ' λεπτά', h + ' και ' + (m / 5) + ' λεπτά', Math.round(m / 5) + ' και ' + (h * 5) + ' λεπτά'],
        'Ο μικρός δείκτης (ωροδείκτης) μόλις πέρασε το ' + h + ', και ο μεγάλος δείκτης (λεπτοδείκτης) δείχνει τον αριθμό ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' λεπτά), άρα είναι ' + h + ' και ' + m + ' λεπτά.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Κοίταξε το ρολόι στην εικόνα. Τι ώρα είναι;',
        h + ' και 30 λεπτά', [h + ' και 6 λεπτά', (h + 1) + ' και 30 λεπτά', '6 και ' + (h * 5) + ' λεπτά'],
        'Ο ωροδείκτης είναι ανάμεσα στο ' + h + ' και ' + (h === 12 ? 1 : h + 1) + ' ακριβώς στη μέση, και ο λεπτοδείκτης δείχνει το 6, άρα είναι ' + h + ' και 30 λεπτά (' + h + ' και μισή).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' ώρες σε πόσα λεπτά ισούνται;',
        (hrs * 60) + ' λεπτά', [(hrs * 100) + ' λεπτά', (hrs * 30) + ' λεπτά', (hrs + 60) + ' λεπτά'],
        '1 ώρα = 60 λεπτά, ' + hrs + ' × 60 = ' + (hrs * 60) + ' λεπτά.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '«1 ώρα και ' + m + ' λεπτά» σε πόσα λεπτά ισούται;',
        tot + ' λεπτά', [(100 + m) + ' λεπτά', (m + 1) + ' λεπτά', (tot + 10) + ' λεπτά'],
        '60 + ' + m + ' = ' + tot + ' λεπτά.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' λεπτά σε πόσες ώρες και πόσα λεπτά ισούνται;',
        '1 ώρα και ' + m + ' λεπτά', ['1 ώρα και ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' λεπτά', '2 ώρες και ' + m + ' λεπτά', '1 ώρα και ' + (60 - m) + ' λεπτά'],
        tot + ' − 60 = ' + m + ', άρα είναι 1 ώρα και ' + m + ' λεπτά.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, 'Ο λεπτοδείκτης κινείται δεξιόστροφα από τον αριθμό 12 μέχρι τον αριθμό ' + g + '. Πόσα λεπτά πέρασαν συνολικά;',
        (g * 5) + ' λεπτά', [g + ' λεπτά', (g * 10) + ' λεπτά', (g * 60) + ' λεπτά'],
        'Για κάθε 1 μεγάλο διάστημα που προχωρά ο λεπτοδείκτης περνούν 5 λεπτά· για ' + g + ' μεγάλα διαστήματα = ' + g + ' × 5 = ' + (g * 5) + ' λεπτά.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, 'Το μάθημα της Γλώσσας αρχίζει στις ' + h + ' και ' + m1 + ' λεπτά και τελειώνει στις ' + h + ' και ' + m2 + ' λεπτά. Πόσα λεπτά διαρκεί αυτό το μάθημα;',
        (m2 - m1) + ' λεπτά', [(m2 + m1) + ' λεπτά', m2 + ' λεπτά', (m2 - m1 + 10) + ' λεπτά'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' λεπτά.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'Τώρα είναι ' + h + ' και ' + m + ' λεπτά. Τι ώρα θα είναι μετά από 1 ώρα;',
        (h + 1) + ' και ' + m + ' λεπτά', [h + ' και ' + (m + 1) + ' λεπτά', (h + 2) + ' και ' + m + ' λεπτά', (h + 1) + ' και ' + (m + 10) + ' λεπτά'],
        'Μετά από 1 ώρα, ο ωροδείκτης προχωρά κατά 1 διάστημα και τα λεπτά μένουν ίδια: ' + (h + 1) + ' και ' + m + ' λεπτά.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, 'Πόσα λεπτά είναι αντίστοιχα η «μισή ώρα» και η «μία ώρα»;',
        '30 λεπτά και 60 λεπτά', ['50 λεπτά και 100 λεπτά', '15 λεπτά και 30 λεπτά', '20 λεπτά και 60 λεπτά'],
        '1 ώρα = 60 λεπτά, μισή ώρα = 30 λεπτά.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'Το κινούμενο σχέδιο αρχίζει στις ' + h + ' και ' + m1 + ' λεπτά και διαρκεί ' + dur + ' λεπτά. Τι ώρα τελειώνει;',
        h + ' και ' + (m1 + dur) + ' λεπτά', [(h + 1) + ' και ' + (m1 + dur) + ' λεπτά', h + ' και ' + dur + ' λεπτά', h + ' και ' + (m1 + dur - 10) + ' λεπτά'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' λεπτά, άρα είναι ' + h + ' και ' + (m1 + dur) + ' λεπτά.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, 'Όταν ο λεπτοδείκτης στο ρολόι κάνει «1 ολόκληρο κύκλο» δεξιόστροφα, πόσα μεγάλα διαστήματα προχωρά ο ωροδείκτης;',
        '1 μεγάλο διάστημα (1 ώρα)', ['5 μεγάλα διαστήματα', '12 μεγάλα διαστήματα', '60 μεγάλα διαστήματα'],
        '1 κύκλος του λεπτοδείκτη = 60 λεπτά = 1 ώρα, οπότε ο ωροδείκτης μετακινείται ακριβώς 1 μεγάλο διάστημα.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, 'Κοίταξε το ρολόι στην εικόνα. Ποια από τις παρακάτω ώρες είναι η πιο ακριβής;',
        h + ' και ' + m + ' λεπτά', [(h + 1) + ' και ' + m + ' λεπτά', h + ' και ' + (m + 5) + ' λεπτά', h + ' και ' + (m - 5) + ' λεπτά'],
        'Ο ωροδείκτης μόλις πέρασε το ' + h + ', και ο λεπτοδείκτης πέρασε τα ' + (Math.floor(m / 5) * 5) + ' λεπτά κατά ' + (m % 5) + ' μικρά διαστήματα, δηλαδή ' + h + ' και ' + m + ' λεπτά.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, 'Κοίταξε το ρολόι στην εικόνα. Τι ώρα είναι; (Συχνή παγίδα: πρόσεξε ότι ο μικρός δείκτης δεν έχει φτάσει ακόμα στο ' + (h + 1) + '!)',
        h + ' και 55 λεπτά', [(h + 1) + ' και 55 λεπτά', (h + 1) + ' και 11 λεπτά', h + ' και 11 λεπτά'],
        'Ο λεπτοδείκτης δείχνει το 11 (55 λεπτά) κοντά στην ακριβή ώρα· αν και ο μικρός δείκτης είναι πολύ κοντά στο ' + (h + 1) + ' δεν έχει περάσει ακόμα το ' + (h + 1) + ', οπότε είναι ακόμα ' + h + ' και 55 λεπτά!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Στα 55 λεπτά ο ωροδείκτης πλησιάζει την επόμενη ώρα (εύκολο λάθος +1 ώρα)' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'Η ώρα παραμυθιού αρχίζει στις ' + h + ' και 40 λεπτά και τελειώνει στις ' + (h + 1) + ' και 15 λεπτά. Πόσα λεπτά διαρκεί συνολικά; (Περνάει στην επόμενη ώρα!)',
        '35 λεπτά', ['25 λεπτά', '55 λεπτά', '75 λεπτά'],
        'Υπολογισμός σε βήματα μέχρι την ακριβή ώρα: ' + h + ':40 → ' + (h + 1) + ':00 είναι 20 λεπτά· ' + (h + 1) + ':00 → ' + (h + 1) + ':15 είναι 15 λεπτά· σύνολο 20 + 15 = 35 λεπτά!',
        { mode: 'fill', trap: 'Στη διάρκεια που αλλάζει ώρα δεν αφαιρούμε απλώς τον μικρότερο αριθμό από τον μεγαλύτερο' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, 'Το μάθημα Εικαστικών αρχίζει στις ' + h + ' :45 ξεκινά το μάθημα, το οποίο διαρκεί 35 λεπτά. Τι ώρα θα τελειώσει;',
        (h + 1) + ' :20', [h + ' :80', (h + 1) + ' :10', (h + 1) + ' :35'],
        '45 + 35 = 80 λεπτά = 1 ώρα και 20 λεπτά· με το κρατούμενο έχουμε ' + (h + 1) + ' :20!',
        { mode: 'mc', trap: '60 λεπτά γίνονται 1 ώρα (όχι 100)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'Το λεωφορείο στις ' + h + ' :10 έφτασε στον τερματικό. Η διαδρομή διήρκεσε 30 λεπτά. Τι ώρα ξεκίνησε το λεωφορείο;',
        (h - 1) + ' :40', [h + ' :40', (h - 1) + ' :20', (h - 1) + ' :80'],
        'Από τα 10 λεπτά δεν φτάνουν να αφαιρέσουμε 30 λεπτά· δανειζόμαστε 1 ώρα που γίνεται 60 λεπτά: ' + (h - 1) + ' :70 − 30 λεπτά = ' + (h - 1) + ' :40!',
        { mode: 'mc', trap: 'Εύρεση ώρας έναρξης προς τα πίσω με δανεισμό 60 λεπτών' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, 'Το ρολόι τοίχου στην εικόνα πάει 【10 λεπτά μπροστά】 από τη σωστή ώρα. Ποια είναι η σωστή ώρα τώρα;',
        h + ' :15', [h + ' :35', (h - 1) + ' :15', h + ' :25'],
        'Το ρολόι δείχνει ' + h + ' :25· επειδή το ρολόι «πάει μπροστά» κατά 10 λεπτά, για τη σωστή ώρα αφαιρούμε 10 λεπτά: ' + h + ' :15 (μην προσθέσετε κατά λάθος!).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Όταν το ρολόι πάει μπροστά, αφαιρούμε για να βρούμε τη σωστή ώρα' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' διάβασε 1 ώρα και 10 λεπτά, ενώ ' + p[1] + ' διάβασε 75 λεπτά. Ποιος διάβασε περισσότερη ώρα; Κατά πόσα λεπτά περισσότερο;',
        p[1] + ' διάβασε περισσότερο, κατά 5 λεπτά', [p[0] + ' διάβασε περισσότερο, κατά 35 λεπτά', p[1] + ' διάβασε περισσότερο, κατά 65 λεπτά', 'Και οι δύο διάβασαν το ίδιο'],
        '1 ώρα και 10 λεπτά = 60 + 10 = 70 λεπτά < 75 λεπτά, ' + p[1] + ' διάβασε περισσότερο κατά 75 − 70 = 5 λεπτά.',
        { mode: 'mc', trap: 'Λάθος μετατροπή της 1 ώρας και 10 λεπτών σε 110 λεπτά' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(Πρόβλημα) Το πρώτο μάθημα ξεκινά στις 8:30 το πρωί (35 λεπτά), ακολουθεί διάλειμμα 15 λεπτών και μετά το δεύτερο μάθημα (35 λεπτά). Τι ώρα τελειώνει το δεύτερο μάθημα;',
        '9:55', ['9:40', '10:05', '9:15'],
        'Συνολική διάρκεια = 35 + 15 + 35 = 85 λεπτά = 1 ώρα και 25 λεπτά· 8:30 + 1 ώρα και 25 λεπτά = 9:55!',
        { mode: 'word', trap: 'Άθροιση τριών χρονικών διαστημάτων με μετατροπή σε ώρες' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(Πρόβλημα) Η επίσκεψη στο μουσείο επιστημών ξεκίνησε στις 8:45 π.μ. και τελείωσε στις 11:20 π.μ. Πόσες ώρες και πόσα λεπτά διήρκεσε η επίσκεψη;',
        '2 ώρες και 35 λεπτά', ['3 ώρες και 25 λεπτά', '2 ώρες και 25 λεπτά', '3 ώρες και 35 λεπτά'],
        '8:45 → 10:45 είναι 2 ώρες· 10:45 → 11:20 είναι 35 λεπτά· συνολικά 2 ώρες και 35 λεπτά!',
        { mode: 'word', trap: 'Υπολογισμός διάρκειας άνω των 2 ωρών με δανεισμό λεπτών' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, 'Ποιο μέρος της ημέρας δηλώνουν οι αγγλικές συντομογραφίες «a.m.» και «p.m.»;',
        'Το a.m. δηλώνει το πρωί (π.μ.), το p.m. το απόγευμα/βράδυ (μ.μ.)',
        ['Το a.m. δηλώνει το απόγευμα/βράδυ (μ.μ.), το p.m. το πρωί (π.μ.)', 'Και τα δύο δηλώνουν το πρωί', 'Το a.m. δηλώνει το βράδυ, το p.m. το μεσημέρι'],
        'Από τα μεσάνυχτα (12:00) έως πριν το μεσημέρι (12:00) χρησιμοποιούμε a.m. (π.μ.)· από το μεσημέρι (12:00) έως πριν τα μεσάνυχτα (12:00) χρησιμοποιούμε p.m. (μ.μ.).', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'Ο Γιώργος τρώει πρωινό στις 7:30 το πρωί πριν πάει σχολείο. Πώς πρέπει να γραφτεί;',
        '7:30 a.m. (7:30 π.μ.)', ['7:30 p.m. (7:30 μ.μ.)', '19:30 a.m.', '7:30 μ.μ.'],
        'Το πρωί ανήκει στο πρώτο μισό της ημέρας (a.m. / π.μ.).', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, 'Μια οικογένεια τρώει βραδινό στις 7:00 ακριβώς το βράδυ. Πώς γράφεται με το 12ωρο σύστημα;',
        '7:00 p.m. (7:00 μ.μ.)', ['7:00 a.m. (7:00 π.μ.)', '7:00 π.μ.', '7:00 noon'],
        'Μετά τις 12:00 το μεσημέρι έως πριν τα μεσάνυχτα είναι μ.μ. (p.m.), άρα οι 7:00 το βράδυ γράφονται 7:00 μ.μ. (7:00 p.m.).', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, 'Πόσες ώρες έχει συνολικά μία ημέρα; Πόσες στροφές κάνει ο ωροδείκτης στο ρολόι;',
        '24 ώρες, κάνει 2 στροφές', ['12 ώρες, κάνει 1 στροφή', '24 ώρες, κάνει 1 στροφή', '60 ώρες, κάνει 2 στροφές'],
        '12 ώρες π.μ. + 12 ώρες μ.μ. = 24 ώρες· ο ωροδείκτης κάνει 2 πλήρεις στροφές.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' ημέρες πόσες ώρες έχουν συνολικά;',
        (d * 24) + ' ώρες', [(d * 12) + ' ώρες', (d * 60) + ' ώρες', (d + 24) + ' ώρες'],
        '1 ημέρα = 24 ώρες, ' + d + ' ημέρες = ' + d + ' × 24 = ' + (d * 24) + ' ώρες.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, 'Την ίδια ημέρα, ποια από τις παρακάτω ώρες είναι η πιο «νωρίς»;',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        'Το πρωί (a.m.) είναι νωρίτερα από το απόγευμα (p.m.), άρα 8:15 a.m. είναι η πιο νωρίς.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, 'Την ίδια ημέρα, ποια από τις παρακάτω ώρες είναι η πιο «αργά»;',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        'Το βράδυ στις 10:20 p.m. είναι πιο κοντά στα μεσάνυχτα, άρα είναι η πιο αργά ώρα.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, 'Μετά το σχολείο, η Σοφία κοιτάζει το ρολόι της εικόνας για να κάνει τα μαθήματά της. Πώς πρέπει να γραφτεί αυτή η ώρα;',
        '3:45 p.m. (3:45 μ.μ.)', ['3:45 a.m. (3:45 π.μ.)', '4:45 p.m.', '3:09 p.m.'],
        'Μετά το σχολείο είναι απόγευμα (p.m.) και το ρολόι δείχνει 3:45, δηλαδή 3:45 p.m.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, 'Η βιβλιοθήκη ανοίγει στις ' + h + ' π.μ. Τι ώρα θα είναι μετά από ' + add + ' ώρες;',
        'πρωί ' + (h + add) + ' :00', ['απόγευμα ' + (h + add) + ' :00', 'πρωί ' + (h + add + 1) + ' :00', 'πρωί ' + (h - add) + ' :00'],
        h + ' + ' + add + ' = ' + (h + add) + ', δεν έχει περάσει ακόμα τις 12:00 το μεσημέρι, άρα είναι ' + (h + add) + ' π.μ.', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, 'απόγευμα ' + h + ' :00 ακριβώς ξεκινά η προπόνηση κολύμβησης. Τι ώρα θα είναι μετά από ' + add + ' ώρες;',
        'απόγευμα ' + (h + add) + ' η ώρα ακριβώς', ['πρωί ' + (h + add) + ' η ώρα ακριβώς', 'απόγευμα ' + (h + add + 1) + ' η ώρα ακριβώς', 'απόγευμα ' + (h + 1) + ' η ώρα ακριβώς'],
        'απόγευμα ' + (h + add) + ' η ώρα ακριβώς.', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, 'Πόσες ώρες είναι «μισή ημέρα»;',
        '12 ώρες', ['6 ώρες', '24 ώρες', '30 ώρες'],
        '1 ημέρα = 24 ώρες, μισή ημέρα = 24 ÷ 2 = 12 ώρες.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, 'Ποια ώρα ξεκινά η ημέρα;',
        '12:00 τα μεσάνυχτα (βαθιά νύχτα)', ['12:00 το μεσημέρι', '6:00 το πρωί (ανατολή)', '6:00 το απόγευμα (δύση)'],
        'Κάθε ημέρα ξεκινά στις 12:00 τα μεσάνυχτα και τελειώνει στις 12:00 τα επόμενα μεσάνυχτα (συνολικά 24 ώρες).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, 'Το μεσημέρι την ώρα του φαγητού, το ρολόι δείχνει 12:30. Πρέπει να γραφτεί «π.μ. (a.m.)» ή «μ.μ. (p.m.)»;',
        '12:30 μ.μ. (12:30 p.m.)', ['12:30 π.μ. (12:30 a.m.)', 'Ούτε π.μ. ούτε μ.μ.', '1:30 μ.μ.'],
        'Μόλις περάσουν οι 12:00 το μεσημέρι μπαίνουμε στο απόγευμα (μ.μ.)! Οι 12:30 το μεσημέρι γράφονται 12:30 p.m. (μ.μ.)· οι 12:30 a.m. είναι μέσα στη νύχτα!',
        { mode: 'mc', trap: 'Λάθος χρήση του a.m. για τις 12:30 το μεσημέρι' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'Βαθιά νύχτα, όταν όλοι κοιμούνται, 15 λεπτά μετά τα μεσάνυχτα (12:15), πρέπει να γραφτεί «a.m.» ή «p.m.»;',
        '12:15 a.m. (12:15 π.μ.)', ['12:15 p.m. (12:15 μ.μ.)', '1:15 p.m.', '12:15 noon'],
        'Οι 12:00 τα μεσάνυχτα είναι η αρχή της νέας ημέρας, άρα 15 λεπτά μετά τα μεσάνυχτα είναι 12:15 a.m. (12:15 π.μ.)!',
        { mode: 'mc', trap: 'Λάθος χρήση του p.m. για τις 12:15 τη νύχτα' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, 'Τώρα είναι ' + h + ' π.μ. ακριβώς. Τι ώρα θα είναι μετά από ' + add + ' ώρες; (Προσοχή, περνάμε το μεσημέρι!)',
        'απόγευμα ' + end + ' η ώρα ακριβώς', ['πρωί ' + end + ' η ώρα ακριβώς', 'απόγευμα ' + (h + add) + ' η ώρα ακριβώς', 'πρωί ' + (h + add) + ' η ώρα ακριβώς'],
        'Από τις ' + h + ' π.μ. μέχρι τις 12:00 το μεσημέρι πέρασαν ' + (12 - h) + ' ώρες, και μένουν ' + end + ' ώρες στο απόγευμα, άρα είναι απόγευμα ' + end + ' ακριβώς!',
        { mode: 'mc', trap: 'Ξέχασες να αλλάξεις το π.μ. σε μ.μ. περνώντας το μεσημέρι' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'Ένα κατάστημα είναι ανοιχτό από τις ' + h1 + ' π.μ. έως τις ' + h2 + ' μ.μ. Πόσες ώρες είναι ανοιχτό συνολικά;',
        diff + ' ώρες', [Math.abs(h1 - h2) + ' ώρες', (diff + 1) + ' ώρες', (diff - 1) + ' ώρες'],
        'πρωί ' + h1 + ' π.μ. μέχρι τις 12:00 το μεσημέρι είναι ' + (12 - h1) + ' ώρες, και από τις 12:00 το μεσημέρι μέχρι τις ' + h2 + ' μ.μ. είναι ' + h2 + ' ώρες, συνολικά ' + diff + ' ώρες (δεν κάνουμε ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Όταν περνάμε το μεσημέρι, δεν αφαιρούμε απευθείας τις δύο ώρες' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, 'Βάλτε τις τέσσερις ώρες της ίδιας ημέρας «12:30 p.m., 9:00 a.m., 12:30 a.m., 3:00 p.m.» από την 【πιο νωρίς στην πιο αργά】 (μόνο αν είναι όλα σωστά παίρνετε βαθμό):',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        'Οι 12:30 a.m. είναι τα ξημερώματα, η πιο νωρίς! Ακολουθούν 9:00 a.m., 12:30 p.m. (μεσημέρι) και τέλος 3:00 p.m.',
        { mode: 'mc', trap: 'Οι 12:30 a.m. είναι η πιο νωρίς ώρα της ημέρας' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, 'Από τις « ' + h + ' π.μ. ακριβώς», αν περάσουν ακριβώς 12 ώρες, τι ώρα θα είναι;',
        'απόγευμα ' + h + ' η ώρα ακριβώς', ['πρωί ' + h + ' η ώρα ακριβώς', 'Ξημερώματα της επόμενης ημέρας, ' + h + ' η ώρα ακριβώς', '12:00 μ.μ. ακριβώς'],
        'Μετά από 12 ώρες αλλάζουμε ακριβώς από το πρωί στο απόγευμα της ίδιας ώρας: απόγευμα ' + h + ' ακριβώς!',
        { mode: 'mc', trap: 'Μετά από 12 ώρες η ώρα μένει ίδια, αλλά αλλάζει το π.μ. με το μ.μ.' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(Πρόβλημα) Η Ελένη κοιμάται στις ' + bed + ' το βράδυ (' + bed + ':00 p.m.) και ξυπνά το επόμενο πρωί στις ' + wake + ' το βράδυ (' + wake + ':00 a.m.). Πόσες ώρες κοιμήθηκε συνολικά;',
        hrs + ' ώρες', [Math.abs(bed - wake) + ' ώρες', (hrs + 2) + ' ώρες', (hrs - 1) + ' ώρες'],
        'Από τις ' + bed + ' το βράδυ μέχρι τα μεσάνυχτα (12:00) είναι ' + (12 - bed) + ' ώρες, και από τα μεσάνυχτα μέχρι το πρωί ' + wake + ' μ.μ. είναι ' + wake + ' ώρες, συνολικά ' + hrs + ' ώρες!',
        { mode: 'word', trap: 'Άθροιση ωρών ύπνου σε δύο μέρη περνώντας τα μεσάνυχτα' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(Πρόβλημα) Μια έκθεση είναι ανοιχτή από τις 10:30 π.μ. έως τις 2:00 μ.μ. Πόσες ώρες και πόσα λεπτά είναι ανοιχτή συνολικά;',
        '3 ώρες και 30 λεπτά', ['4 ώρες και 30 λεπτά', '8 ώρες και 30 λεπτά', '2 ώρες και 30 λεπτά'],
        '10:30 π.μ. → 12:00 το μεσημέρι = 1 ώρα και 30 λεπτά· συν 12:00 → 2:00 μ.μ. = 2 ώρες· σύνολο 3 ώρες και 30 λεπτά!',
        { mode: 'word', trap: 'Συνολικός χρόνος λειτουργίας με μεσημβρινή μετάβαση και μισή ώρα' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, 'Ποια από τις παρακάτω είναι νόμιμη ονομαστική αξία «χαρτονομίσματος» που κυκλοφορεί στο Χονγκ Κονγκ;',
        '50 δολάρια', ['5 δολάρια', '2 δολάρια', '30 δολάρια'],
        'Τα χαρτονομίσματα του Χονγκ Κονγκ έχουν αξία 10, 20, 50, 100, 500, 1000 δολάρια· τα 5 και 2 δολάρια είναι κέρματα και δεν υπάρχει χαρτονόμισμα των 30 δολαρίων.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1 χαρτονόμισμα των ' + pack[0] + ' δολαρίων μπορεί να ανταλλαχθεί ακριβώς με πόσα χαρτονομίσματα των ' + pack[1] + ' δολαρίων;',
        pack[2] + ' αυτοκόλλητα', [(pack[2] * 2) + ' αυτοκόλλητα', (pack[2] + 1) + ' αυτοκόλλητα', (pack[2] - 1 || 10) + ' αυτοκόλλητα'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' αυτοκόλλητα.', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'Μέσα στον φάκελο υπάρχουν ' + n100 + ' χαρτονομίσματα των 100 δολαρίων, ' + n50 + ' χαρτονομίσματα των 50 δολαρίων και ' + n20 + ' χαρτονομίσματα των 20 δολαρίων. Πόσα δολάρια είναι συνολικά;',
        tot + ' ευρώ', [(tot + 20) + ' ευρώ', (tot - 50) + ' ευρώ', (n100 + n50 + n20) + ' ευρώ'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'Η ετικέτα τιμής στο ράφι παιχνιδιών γράφει «$' + d + '.' + c + ' 0». Πόσα δολάρια και πόσα δέκατα δείχνει;',
        d + ' δολάρια και ' + c + ' δεκάλεπτα', [d + ' δολάρια και ' + (c * 10) + ' δεκάλεπτα', c + ' δολάρια και ' + d + ' δεκάλεπτα', (d + c) + ' ευρώ'],
        'Πριν από τη δεκαδική τελεία είναι τα δολάρια (' + d + ' δολάρια) και το πρώτο ψηφίο μετά τη δεκαδική τελεία είναι τα δέκατα (' + c + ' δέκατα).', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, 'Ένα κουτί ξυλομπογιές κοστίζει « ' + d + ' δολάρια και ' + c + ' δέκατα». Πώς πρέπει να γραφτεί στην ετικέτα τιμής;',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' δολάρια και ' + c + ' δέκατα γράφονται στην ετικέτα τιμής ως $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, 'Για μια κασετίνα που κοστίζει ' + price + ' δολάρια, δίνεις 1 χαρτονόμισμα των 100 δολαρίων. Πόσα δολάρια ρέστα πρέπει να πάρεις;',
        change + ' ευρώ', [(change + 10) + ' ευρώ', (change - 10) + ' ευρώ', price + ' ευρώ'],
        '100 − ' + price + ' = ' + change + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, 'Ένα βιβλίο κοστίζει ' + p1 + ' δολάρια και ένα παζλ κοστίζει ' + p2 + ' δολάρια. Πόσα δολάρια πρέπει να πληρώσεις συνολικά για τα δύο αντικείμενα;',
        tot + ' ευρώ', [Math.abs(p1 - p2) + ' ευρώ', (tot - 10) + ' ευρώ', (tot + 10) + ' ευρώ'],
        p1 + ' + ' + p2 + ' = ' + tot + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'Η Ελένη αγόρασε ένα κουτί σούσι που κόστιζε $' + price.toFixed(2) + ' και πλήρωσε με 1 χαρτονόμισμα των 50 δολαρίων. Πόσα δολάρια ρέστα πρέπει να πάρει;',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        'Από τα 50 δολάρια αφαιρούμε πρώτα ' + d + ' δολάρια και μένουν ' + (50 - d) + ' δολάρια· μετά αφαιρούμε 5 δέκατα (0.50) και μένουν $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'Στο πορτοφόλι υπάρχουν 1 χαρτονόμισμα των 50 δολαρίων, ' + n10 + ' κέρματα των 10 δολαρίων και ' + n5 + ' κέρματα των 5 δολαρίων. Πόσα δολάρια είναι συνολικά;',
        tot + ' ευρώ', [(tot + 5) + ' ευρώ', (tot - 10) + ' ευρώ', (50 + n10 + n5) + ' ευρώ'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, 'Από τα χαρτονομίσματα που κυκλοφορούν σήμερα στο Χονγκ Κονγκ, ποιο έχει τη [μεγαλύτερη] αξία;',
        '1 000 δολάρια', ['500 δολάρια', '100 δολάρια', '2 000 δολάρια'],
        'Το χαρτονόμισμα με τη μεγαλύτερη αξία στο Χονγκ Κονγκ είναι των 1 000 δολαρίων.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'Το ψωμί κοστίζει $' + d1 + '.30 και το γάλα κοστίζει $' + d2 + '.50. Πόσα δολάρια κοστίζουν συνολικά;',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'Προσθέτουμε τα δολάρια και έχουμε ' + (d1 + d2) + ' δολάρια, 3 δέκατα συν 5 δέκατα κάνουν 8 δέκατα, σύνολο $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, 'Ποιο από τα παρακάτω προϊόντα έχει τη «φθηνότερη» αναγραφόμενη τιμή;',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'Συγκρίνουμε πρώτα τα δολάρια (19 < 20) και μετά τα δέκατα (8 δέκατα < 9 δέκατα), άρα τα $19.80 είναι τα φθηνότερα.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, 'Συγκρίνοντας τις δύο τιμές «$' + d + '.50» και «$' + d + '.05», ποια από τις παρακάτω προτάσεις είναι «σωστή»;',
        '$' + d + '.50 είναι ' + d + ' δολάρια και 50 σεντς, πιο ακριβό από $' + d + '.05(' + d + ' δολάρια και 5 σεντς)',
        ['Και οι δύο τιμές είναι ίδιες, ' + d + ' δολάρια και 50 σεντς', '$' + d + '.05 είναι πιο ακριβό', '$' + d + '.50 είναι ' + d + ' δολάρια και 5 σεντς'],
        'Το 1ο ψηφίο μετά τη δεκαδική τελεία είναι τα δέκατα (50 σεντς = 5 δέκατα) και το 2ο ψηφίο είναι τα σεντς (05 σεντς). Η διαφορά τους είναι 45 σεντς!',
        { mode: 'mc', trap: 'Σύγχυση μεταξύ .50 (5 δέκατα) και .05 (5 σεντς)' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'Αγοράζεις ένα παιχνίδι που κοστίζει $' + price.toFixed(2) + ' και δίνεις ένα χαρτονόμισμα των 50 δολαρίων. Πόσα δολάρια ρέστα πρέπει να πάρεις; (Προσοχή στον δανεισμό 1 δολαρίου = 10 δέκατα!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Προσοχή να μην υπολογίσεις κατά λάθος $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Αφαίρεση δεκαδικού από ακέραιο ποσό χωρίς δανεισμό 1 μονάδας' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'Ο Γιώργος έχει μαζί του μόνο χαρτονομίσματα των «20 δολαρίων». Θέλει να αγοράσει ένα αντικείμενο που κοστίζει ' + price + ' δολάρια. Πόσα χαρτονομίσματα των 20 δολαρίων πρέπει να δώσει το λιγότερο;',
        notes + ' αυτοκόλλητα', [(notes - 1) + ' αυτοκόλλητα', (notes + 1) + ' αυτοκόλλητα', price + ' αυτοκόλλητα'],
        (notes - 1) + ' χαρτονομίσματα είναι μόνο ' + ((notes - 1) * 20) + ' δολάρια και δεν φτάνουν, πρέπει να δώσει το λιγότερο ' + notes + ' χαρτονομίσματα (σύνολο ' + (notes * 20) + ' δολάρια)!',
        { mode: 'fill', trap: 'Στρογγυλοποίηση προς τα πάνω στον αριθμό χαρτονομισμάτων πληρωμής' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'Μια σχολική τσάντα κοστίζει ' + p + ' δολάρια. Η μαμά πλήρωσε με [2 χαρτονομίσματα των 50 δολαρίων]. Πόσα δολάρια ρέστα πρέπει να πάρει;',
        change + ' ευρώ', [(p - 50) + ' ευρώ', (change + 10) + ' ευρώ', (50 + change) + ' ευρώ'],
        '2 χαρτονομίσματα των 50 δολαρίων = 100 δολάρια· ρέστα: 100 - ' + p + ' = ' + change + ' ευρώ.',
        { mode: 'fill', trap: 'Υπολογισμός συνολικού ποσού πληρωμής από πολλά χαρτονομίσματα πρώτα' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'Ο χυμός κοστίζει $' + d1 + '.50 και το κέικ κοστίζει $' + d2 + '.50. Πόσα δολάρια πρέπει να πληρώσεις συνολικά για τα δύο;',
        tot + ' ευρώ', [(d1 + d2) + ' ευρώ', '$' + (d1 + d2) + '.50', (tot + 1) + ' ευρώ'],
        '5 δέκατα + 5 δέκατα = 1 δολάριο, άρα ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' δολάρια!',
        { mode: 'fill', trap: 'Δύο μισά (0.50 + 0.50) κρατούμενο 1 δολάριο' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'Ο Νίκος έχει μόνο 1 χαρτονόμισμα των 50 δολαρίων. Θέλει να αγοράσει ένα βιβλίο παραμυθιών που κοστίζει ' + p1 + ' δολάρια και ένα κουτί τουβλάκια που κοστίζει ' + p2 + ' δολάρια. Φτάνουν τα χρήματα που έχει; Πόσα δολάρια του λείπουν;',
        'Δεν φτάνουν, του λείπουν ' + need + ' ευρώ', ['Φτάνουν, του περισσεύουν ' + need + ' ευρώ', 'Δεν φτάνουν, του λείπουν 22 δολάρια', 'Φτάνουν ακριβώς'],
        'Συνολικό κόστος = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' δολάρια > 50 δολάρια, του λείπουν ' + (p1 + p2) + ' − 50 = ' + need + ' ευρώ.',
        { mode: 'mc', trap: 'Έλεγχος επάρκειας χρημάτων και εύρεση διαφοράς' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Κάθε κουτί πλαστελίνη κοστίζει ' + p + ' δολάρια. Η κυρία Μαρία αγόρασε 3 κουτιά και έδωσε 1 χαρτονόμισμα των 100 δολαρίων. Πόσα δολάρια ρέστα πρέπει να πάρει;',
        change + ' ευρώ', [tot + ' ευρώ', (100 - p) + ' ευρώ', (change + 10) + ' ευρώ'],
        'Συνολική τιμή 3 κουτιών = ' + p + ' × 3 = ' + tot + ' δολάρια· ρέστα = 100 - ' + tot + ' = ' + change + ' ευρώ.',
        { mode: 'word', trap: 'Πρώτα πολλαπλασιασμός για το σύνολο και μετά αφαίρεση από τα 100 δολάρια' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(Πρόβλημα λογικής) Χρησιμοποιώντας χαρτονομίσματα που κυκλοφορούν στο Χονγκ Κονγκ (10, 20, 50, 100 δολαρίων) για να σχηματίσεις ακριβώς «80 δολάρια», πόσα χαρτονομίσματα χρειάζονται [το λιγότερο]; Ποια είναι αυτά;',
        '3 χαρτονομίσματα (από 1 των 50, 20 και 10 δολαρίων)',
        ['4 χαρτονομίσματα (4 των 20 δολαρίων)', '2 χαρτονομίσματα (50 και 30 δολαρίων)', '8 χαρτονομίσματα (8 των 10 δολαρίων)'],
        'Δεν υπάρχει χαρτονόμισμα των 30 δολαρίων! Χρειάζονται το λιγότερο 1 χαρτονόμισμα των 50 + 1 των 20 + 1 των 10 δολαρίων = 3 χαρτονομίσματα.',
        { mode: 'mc', trap: 'Σχηματισμός ποσού με τα λιγότερα χαρτονομίσματα (χωρίς 30)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Κοίτα τη ζυγαριά στην εικόνα: ποιο είναι «βαρύτερο», το μήλο ή το αχλάδι;',
        leftHeavy ? 'Το μήλο είναι βαρύτερο' : 'Το αχλάδι είναι βαρύτερο',
        [leftHeavy ? 'Το αχλάδι είναι βαρύτερο' : 'Το μήλο είναι βαρύτερο', 'Έχουν το ίδιο βάρος', 'Δεν μπορούν να συγκριθούν'],
        'Η πλευρά της ζυγαριάς που «κατεβαίνει» είναι βαρύτερη και αυτή που ανεβαίνει ελαφρύτερη, άρα ' + (leftHeavy ? 'μήλο' : 'Αχλάδι') + ' είναι βαρύτερο.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('μήλο', 'Αχλάδι', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, 'Κοίτα τη ζυγαριά στην εικόνα (κάθε μεγάλη υποδιαίρεση αντιστοιχεί σε 100 g). Πόσα γραμμάρια (g) ζυγίζει αυτή η σακούλα με τα μπισκότα;',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'Ο δείκτης δείχνει ακριβώς το ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, 'Πόσα γραμμάρια (g) είναι 1 κιλό (kg);',
        '1 000 γραμμάρια', ['100 γραμμάρια', '10 γραμμάρια', '500 γραμμάρια'],
        '1 κιλό = 1 000 γραμμάρια.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' κιλά πόσα γραμμάρια είναι;',
        (kg * 1000) + ' γραμμάρια', [(kg * 100) + ' γραμμάρια', (kg * 10) + ' γραμμάρια', (kg + 1000) + ' γραμμάρια'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' γραμμάρια.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['Ένα σακουλάκι πατατάκια (περίπου 60 μονάδες)', 'γραμμάρια (g)', 'κιλά (kg)', 'εκατοστά (cm)', 'μέτρα (m)'],
        ['Ένα μεγάλο καρπούζι (περίπου 4 μονάδες)', 'κιλά (kg)', 'γραμμάρια (g)', 'εκατοστά (cm)', 'ώρες'],
        ['Ένα κέρμα (περίπου 5 μονάδες)', 'γραμμάρια (g)', 'κιλά (kg)', 'μέτρα (m)', 'λίτρα (L)'],
        ['Το βάρος ενός μαθητή δημοτικού (περίπου 25 μονάδες)', 'κιλά (kg)', 'γραμμάρια (g)', 'εκατοστά (cm)', 'χιλιοστόλιτρα (mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + ' », ποια μονάδα βάρους ταιριάζει καλύτερα μέσα στην παρένθεση;',
        pack[1], [pack[2], pack[3], pack[4]],
        'Για ελαφριά αντικείμενα χρησιμοποιούμε γραμμάρια (g)· για βαριά αντικείμενα ή το βάρος ανθρώπου χρησιμοποιούμε κιλά (kg).', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, 'Κοίτα την εικόνα: οι δύο δίσκοι της ζυγαριάς ισορροπούν οριζόντια. Στον αριστερό δίσκο υπάρχει 1 πορτοκάλι και στον δεξιό δίσκο ένα σταθμίο 200 g. Πόσα γραμμάρια ζυγίζει το πορτοκάλι;',
        '200 γραμμάρια', ['100 γραμμάρια', '400 γραμμάρια', '0 γραμμάρια'],
        'Όταν η ζυγαριά ισορροπεί οριζόντια, οι δύο πλευρές έχουν το ίδιο βάρος, άρα το πορτοκάλι ζυγίζει 200 γραμμάρια.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 πορτοκάλι', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, 'Πόσα γραμμάρια είναι «μισό κιλό»;',
        '500 γραμμάρια', ['50 γραμμάρια', '5 γραμμάρια', '250 γραμμάρια'],
        'Το μισό των 1 000 γραμμαρίων είναι 500 γραμμάρια.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'Μια συσκευασία μπισκότα ζυγίζει ' + a + ' γραμμάρια και μια συσκευασία φιστίκια ζυγίζει ' + b + ' γραμμάρια. Πόσα γραμμάρια ζυγίζουν συνολικά και οι δύο συσκευασίες;',
        tot + ' γραμμάρια', [Math.abs(a - b) + ' γραμμάρια', (tot + 100) + ' γραμμάρια', (tot - 100) + ' γραμμάρια'],
        a + ' + ' + b + ' = ' + tot + ' γραμμάρια.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'Κάθε συσκευασία βούτυρο ζυγίζει ' + g + ' γραμμάρια. Πόσες συσκευασίες βούτυρο ζυγίζουν μαζί ακριβώς 1 κιλό;',
        cnt + ' συσκευασίες', [(cnt * 2) + ' συσκευασίες', (cnt + 1) + ' συσκευασίες', '10 συσκευασίες'],
        '1 κιλό = 1 000 γραμμάρια, ' + cnt + ' × ' + g + ' = 1 000 γραμμάρια.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, 'Από ένα πακέτο ζάχαρη 1 κιλού χρησιμοποιήθηκαν για ένα κέικ ' + use + ' γραμμάρια. Πόσα γραμμάρια έμειναν;',
        rem + ' γραμμάρια', [(use - 100) + ' γραμμάρια', (rem + 100) + ' γραμμάρια', (1000 + use) + ' γραμμάρια'],
        '1 000 − ' + use + ' = ' + rem + ' γραμμάρια.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'Στη σχολική τσάντα, το βιβλίο παραμυθιών ζυγίζει ' + a + ' γραμμάρια και το τετράδιο ασκήσεων ζυγίζει ' + b + ' γραμμάρια. Πόσα γραμμάρια βαρύτερο είναι το βιβλίο παραμυθιών από το τετράδιο ασκήσεων;',
        diff + ' γραμμάρια', [(a + b) + ' γραμμάρια', (diff + 100) + ' γραμμάρια', (diff - 10) + ' γραμμάρια'],
        a + ' − ' + b + ' = ' + diff + ' γραμμάρια.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, 'Συγκρίνοντας «1 κιλό» και «950 γραμμάρια», ποιο είναι βαρύτερο και κατά πόσα γραμμάρια;',
        'Το 1 κιλό είναι βαρύτερο, κατά 50 γραμμάρια', ['Τα 950 γραμμάρια είναι βαρύτερα, κατά 949 γραμμάρια', 'Έχουν το ίδιο βάρος', 'Το 1 κιλό είναι βαρύτερο, κατά 150 γραμμάρια'],
        '1 κιλό = 1 000 γραμμάρια > 950 γραμμάρια, είναι βαρύτερο κατά 1 000 - 950 = 50 γραμμάρια.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, 'Δες τη ζυγαριά στην εικόνα (κάθε μεγάλη υποδιαίρεση είναι 100 g και κάθε μικρή 50 g). Ο δείκτης σταματά στη μέση ανάμεσα σε δύο μεγάλες υποδιαιρέσεις. Πόσα γραμμάρια ζυγίζει αυτό το τσαμπί μπανάνες;',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        'Κάθε μικρή υποδιαίρεση είναι 50 g, ο δείκτης δείχνει ' + g + ' g (προσοχή, όχι 5 g!).',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'Ανάγνωση μισής υποδιαίρεσης στη ζυγαριά (το μισό των 100 g είναι 50 g)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, 'Αν βάλουμε «1 κιλό βαμβάκι» και «1 000 γραμμάρια σίδερο» στα δύο δισκία ενός ζυγού, τι θα συμβεί;',
        'Θα μείνει σε οριζόντια ισορροπία (έχουν το ίδιο βάρος)', ['Η πλευρά με το σίδερο θα γείρει προς τα κάτω', 'Η πλευρά με το βαμβάκι θα γείρει προς τα κάτω', 'Το βαμβάκι θα πετάξει'],
        '1 κιλό = 1 000 γραμμάρια, άρα το βάρος τους είναι ακριβώς ίσο, ανεξάρτητα από τον όγκο ή το υλικό!',
        { mode: 'mc', trap: 'Λανθασμένη κρίση βάρους με βάση το υλικό ή τον όγκο' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'Ζυγίζουμε φρούτα με ζυγό: το μήλο είναι βαρύτερο από το πορτοκάλι και το αχλάδι είναι βαρύτερο από το μήλο. Ποιο φρούτο είναι το [πιο ελαφρύ]; (Προσοχή, ζητάει το πιο ελαφρύ!)',
        'πορτοκάλι', ['μήλο', 'Αχλάδι', 'Δεν μπορούν να συγκριθούν'],
        'Από το βαρύτερο στο ελαφρύτερο: αχλάδι > μήλο > πορτοκάλι, άρα το «πορτοκάλι» είναι το πιο ελαφρύ (μην απαντήσεις κατά λάθος το βαρύτερο αχλάδι!).',
        { mode: 'mc', trap: 'Σύγκριση τριών αντικειμένων με ερώτηση για το ελαφρύτερο' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, 'Δες την εικόνα με τον ζυγό σε ισορροπία: 1 ανανάς ζυγίζει όσο 3 ίδια λεμόνια. Αν κάθε λεμόνι ζυγίζει ' + sm + ' γραμμάρια, πόσα γραμμάρια ζυγίζει 1 ανανάς;',
        big + ' γραμμάρια', [sm + ' γραμμάρια', (sm * 2) + ' γραμμάρια', (sm + 3) + ' γραμμάρια'],
        sm + ' × 3 = ' + big + ' γραμμάρια.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 ανανάς', '3 λεμόνια', 0), trap: 'Αντικατάσταση ίσων ποσοτήτων σε ζυγό' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'Ένα μπολ με σταφύλια ζυγίζει μαζί με το μπολ ' + tot + ' γραμμάρια. Αν το άδειο μπολ ζυγίζει ' + bowl + ' γραμμάρια, ποιο είναι το καθαρό βάρος των σταφυλιών σε γραμμάρια;',
        net + ' γραμμάρια', [(tot + bowl) + ' γραμμάρια', tot + ' γραμμάρια', (net - bowl) + ' γραμμάρια'],
        'Καθαρό βάρος = ' + tot + ' − ' + bowl + ' = ' + net + ' γραμμάρια.',
        { mode: 'fill', trap: 'Ζύγιση με δοχείο χωρίς αφαίρεση του κενού δοχείου' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'Η σακούλα Α με φρούτα ζυγίζει ' + a + ' γραμμάρια και είναι κατά ' + diff + ' γραμμάρια «πιο βαριά» από τη σακούλα Β. Πόσα γραμμάρια ζυγίζει η σακούλα Β;',
        b + ' γραμμάρια', [(a + diff) + ' γραμμάρια', (b + 100) + ' γραμμάρια', (a - 100) + ' γραμμάρια'],
        'Η Α είναι πιο βαριά, άρα η Β είναι πιο ελαφριά, κάνουμε αφαίρεση: ' + a + ' − ' + diff + ' = ' + b + ' γραμμάρια.',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση (βαρύτερο -> αφαίρεση)' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(Πρόβλημα) Βάζουμε ' + n + ' ίδια πορτοκάλια στη ζυγαριά και ζυγίζουν συνολικά ' + tot + ' γραμμάρια. Πόσα γραμμάρια ζυγίζει κάθε πορτοκάλι;',
        each + ' γραμμάρια', [(tot * n) + ' γραμμάρια', (tot - n) + ' γραμμάρια', (each + 50) + ' γραμμάρια'],
        'Βάρος κάθε πορτοκαλιού = ' + tot + ' ÷ ' + n + ' = ' + each + ' γραμμάρια.',
        { mode: 'word', trap: 'Εύρεση βάρους μονάδας με διαίρεση του συνολικού βάρους' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(Πρόβλημα σκέψης) Ο ζυγός δείχνει: 1 πεπόνι ζυγίζει όσο 2 αχλάδια και 1 αχλάδι ζυγίζει όσο 3 ροδάκινα. Πόσα ροδάκινα ζυγίζουν όσο 1 πεπόνι;',
        '6 αριθμοί', ['5 αριθμοί', '3 ημέρες', '4 αριθμοί'],
        '2 αχλάδια = 2 × 3 = 6 ροδάκινα, άρα 1 πεπόνι ζυγίζει όσο 6 ροδάκινα (μην προσθέσεις 2 + 3 = 5!).',
        { mode: 'mc', trap: 'Διπλή αντικατάσταση σε ζυγό: πολλαπλασιασμός αντί για πρόσθεση' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, 'Δες την εικόνα. Τι είδους γωνία είναι αυτή;',
        'Ορθή γωνία', ['Οξεία γωνία', 'Αμβλεία γωνία', 'Ευθεία γωνία'],
        'Οι δύο πλευρές είναι κάθετες μεταξύ τους (εφαρμόζει ακριβώς η ορθή γωνία του γνώμονα)· αυτή είναι ορθή γωνία.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, 'Δες την εικόνα. Αυτή η γωνία είναι μικρότερη από την ορθή. Πώς λέγεται;',
        'Οξεία γωνία', ['Ορθή γωνία', 'Αμβλεία γωνία', 'Καμπύλη γραμμή'],
        'Μια γωνία με άνοιγμα μικρότερο από την ορθή λέγεται «οξεία γωνία».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, 'Δες την εικόνα. Αυτή η γωνία είναι μεγαλύτερη από την ορθή. Πώς λέγεται;',
        'Αμβλεία γωνία', ['Οξεία γωνία', 'Ορθή γωνία', 'Ευθεία γωνία'],
        'Μια γωνία με άνοιγμα μεγαλύτερο από την ορθή (αλλά μικρότερο από ευθεία γραμμή) λέγεται «αμβλεία γωνία».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, 'Από τι αποτελείται μια «γωνία»;',
        '1 κορυφή και 2 ευθείες πλευρές', ['2 κορυφές και 1 ευθεία πλευρά', '1 κορυφή και 2 καμπύλες γραμμές', '3 κορυφές και 3 ευθείες πλευρές'],
        'Κάθε γωνία έχει 1 κορυφή και 2 ευθείες πλευρές που ξεκινούν από την κορυφή.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, 'Βάλε σε σειρά από τη [μικρότερη στη μεγαλύτερη]: «αμβλεία, οξεία, ορθή γωνία» (σωστό μόνο αν είναι όλα στη σειρά):',
        'Οξεία < Ορθή < Αμβλεία', ['Ορθή < Οξεία < Αμβλεία', 'Αμβλεία < Ορθή < Οξεία', 'Οξεία < Αμβλεία < Ορθή'],
        'Η οξεία είναι μικρότερη από την ορθή και η αμβλεία μεγαλύτερη, άρα Οξεία < Ορθή < Αμβλεία.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, 'Δες το ρολόι στην εικόνα (' + h + ' η ώρα ακριβώς). Τι είδους γωνία είναι η μικρότερη γωνία που σχηματίζουν ο ωροδείκτης και ο λεπτοδείκτης;',
        'Ορθή γωνία', ['Οξεία γωνία', 'Αμβλεία γωνία', 'Δεν είναι γωνία'],
        'Στις 3 ακριβώς και στις 9 ακριβώς, ο ωροδείκτης και ο λεπτοδείκτης είναι ακριβώς κάθετοι και σχηματίζουν ορθή γωνία!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, 'Δες το ρολόι στην εικόνα (' + h + ' η ώρα ακριβώς), τι είδους γωνία είναι η μικρότερη γωνία ανάμεσα στον ωροδείκτη και τον λεπτοδείκτη;',
        'Οξεία γωνία', ['Ορθή γωνία', 'Αμβλεία γωνία', 'Κύκλος'],
        'Το άνοιγμα είναι μικρότερο από την ορθή γωνία των 3 ακριβώς, άρα είναι οξεία γωνία.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, 'Δες το ρολόι στην εικόνα (' + h + ' η ώρα ακριβώς), τι είδους γωνία είναι η μικρότερη γωνία ανάμεσα στον ωροδείκτη και τον λεπτοδείκτη;',
        'Αμβλεία γωνία', ['Οξεία γωνία', 'Ορθή γωνία', 'Δεν υπάρχει γωνία'],
        'Το άνοιγμα είναι μεγαλύτερο από την ορθή γωνία των 3 ακριβώς, άρα είναι αμβλεία γωνία.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, 'Πόσες ορθές γωνίες έχει συνολικά το ορθογώνιο εξώφυλλο ενός βιβλίου μαθηματικών;',
        '4 αριθμοί', ['2 νομίσματα', '3 ημέρες', '1 νόμισμα'],
        'Και οι τέσσερις γωνίες ενός ορθογωνίου είναι ορθές.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, 'Τι είδους γωνίες είναι οι τρεις γωνίες του ορθογώνιου γνώμονα στην κασετίνα μας;',
        '1 ορθή γωνία και 2 οξείες γωνίες', ['Και οι 3 είναι ορθές', '1 ορθή, 1 οξεία και 1 αμβλεία γωνία', '2 ορθές γωνίες και 1 οξεία γωνία'],
        'Ένας ορθογώνιος γνώμονας έχει πάντα 1 ορθή γωνία και 2 οξείες γωνίες.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, 'Αν δεν έχουμε μοιρογνωμόνιο, ποιος είναι ο πιο ακριβής τρόπος να ελέγξουμε αν μια γωνία είναι «ορθή»;',
        'Να τη συγκρίνουμε εφαρμόζοντας την ορθή γωνία ενός γνώμονα (ή τη γωνία ενός φύλλου χαρτιού)',
        ['Να μετρήσουμε το μήκος των δύο πλευρών με χάρακα', 'Να μαντέψουμε απλώς με το μάτι', 'Να ζυγίσουμε πόσο βαριά είναι η γωνία'],
        'Ευθυγραμμίζουμε την κορυφή και τις δύο πλευρές με την ορθή γωνία του γνώμονα· αν εφαρμόζουν ακριβώς, είναι ορθή γωνία.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'Καθώς ανοίγουμε όλο και περισσότερο τις δύο λεπίδες ενός ψαλιδιού, τι συμβαίνει στη γωνία που σχηματίζουν;',
        'Γίνεται όλο και μεγαλύτερη', ['Γίνεται όλο και μικρότερη', 'Μένει εντελώς ίδια', 'Γίνεται καμπύλη'],
        'Το μέγεθος μιας γωνίας εξαρτάται από το «άνοιγμα» των δύο πλευρών· όσο μεγαλύτερο το άνοιγμα, τόσο μεγαλύτερη η γωνία!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, 'Αν προεκτείνουμε με χάρακα τις δύο πλευρές μιας οξείας γωνίας κατά 5 cm την καθεμία, πώς θα αλλάξει το μέγεθος της γωνίας;',
        'Μένει εντελώς ίδια', ['Μεγαλώνει', 'Μικραίνει', 'Γίνεται ορθή γωνία'],
        'Το μέγεθος της γωνίας εξαρτάται μόνο από το «άνοιγμα των πλευρών» και καθόλου από το μήκος τους!',
        { mode: 'mc', trap: 'Λανθασμένη αντίληψη ότι μακρύτερες πλευρές σημαίνουν μεγαλύτερη γωνία' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'Ο Γιώργος κοιτάζει μια ορθή γωνία στο βιβλίο του μέσα από έναν «μεγεθυντικό φακό που μεγεθύνει 5 φορές». Τι είδους γωνία βλέπει μέσα από τον φακό;',
        'Παραμένει ορθή γωνία', ['Γίνεται αμβλεία γωνία', 'Γίνεται 5 ορθές γωνίες', 'Γίνεται οξεία γωνία'],
        'Ο μεγεθυντικός φακός κάνει τις γραμμές να φαίνονται πιο παχιές και μακριές, αλλά δεν αλλάζει το άνοιγμα των πλευρών, άρα παραμένει ορθή γωνία!',
        { mode: 'mc', trap: 'Λανθασμένη αντίληψη ότι η γωνία μεγαλώνει με μεγεθυντικό φακό' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, 'Σύγκρινε την «ορθή γωνία του μεγάλου πίνακα της τάξης» με την «ορθή γωνία του μικρού γνώμονα». Ποια είναι μεγαλύτερη;',
        'Οι δύο ορθές γωνίες είναι ίσες', ['Η ορθή γωνία του μεγάλου πίνακα είναι μεγαλύτερη', 'Η ορθή γωνία του μικρού γνώμονα είναι μεγαλύτερη', 'Δεν μπορούν να συγκριθούν'],
        'Όλες οι ορθές γωνίες στον κόσμο έχουν ακριβώς το ίδιο άνοιγμα, είναι όλες ίσες!',
        { mode: 'mc', trap: 'Όλες οι ορθές γωνίες είναι ίσες' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, 'Από τις 3 εσωτερικές γωνίες ενός αμβλυγώνιου τριγώνου, πόσες αμβλείες μπορεί να έχει το πολύ; Τι είδους γωνίες είναι οι υπόλοιπες;',
        'Μόνο 1 αμβλεία γωνία, και οι άλλες 2 είναι οξείες', ['Μπορεί να έχει 2 αμβλείες γωνίες', 'Έχει 1 αμβλεία, 1 ορθή και 1 οξεία γωνία', 'Και οι 3 είναι αμβλείες'],
        'Ένα τρίγωνο μπορεί να έχει το πολύ 1 αμβλεία γωνία (ή 1 ορθή γωνία) και οι άλλες 2 είναι οπωσδήποτε οξείες!',
        { mode: 'mc', trap: 'Ένα τρίγωνο έχει το πολύ 1 αμβλεία γωνία' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, 'Δες το ρολόι στις «3 και 30». Η γωνία ανάμεσα στον ωροδείκτη και τον λεπτοδείκτη είναι ορθή, οξεία ή αμβλεία; (Προσοχή, ο ωροδείκτης έχει περάσει το 3!)',
        'Οξεία γωνία', ['Ορθή γωνία', 'Αμβλεία γωνία', 'Ευθεία γωνία'],
        'Στις 3:30, ο ωροδείκτης είναι στη μέση μεταξύ 3 και 4, οπότε απέχει από τον λεπτοδείκτη (στο 6) μόνο 2.5 διαστήματα (λιγότερο από τα 3 διαστήματα της ορθής γωνίας), άρα είναι οξεία γωνία!',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: 'Λάθος εκτίμηση της 3:30 ως ορθής γωνίας (στην πραγματικότητα είναι οξεία)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, 'Ποιο από τα παρακάτω σχήματα «δεν» έχει μαθηματική γωνία;',
        'Κύκλος', ['Τετράγωνο', 'Τρίγωνο', 'Ορθογώνιο'],
        'Οι δύο πλευρές μιας γωνίας πρέπει να είναι «ευθείες». Ο κύκλος έχει μόνο καμπύλη και καθόλου ευθείες πλευρές, άρα δεν έχει γωνίες.',
        { mode: 'mc', trap: 'Οι πλευρές της γωνίας πρέπει να είναι ευθείες' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(Πρόβλημα σκέψης) Από την ίδια κορυφή O σχεδιάζουμε 3 ευθείες σε διαφορετικές κατευθύνσεις (σαν μια ανοιχτή βεντάλια με 3 ακτίνες). Πόσες γωνίες συνολικά μπορούμε να μετρήσουμε στο σχήμα; (Θυμήσου να μετρήσεις και τη μεγάλη γωνία που σχηματίζουν μαζί!)',
        '3 ημέρες', ['2 νομίσματα', '1 νόμισμα', '6 αριθμοί'],
        '1 μικρή γωνία αριστερά + 1 μικρή γωνία δεξιά + 1 μεγάλη γωνία από την ένωσή τους = 2 + 1 = 3 γωνίες!',
        { mode: 'mc', trap: 'Μέτρημα γωνιών χωρίς τη συνδυασμένη μεγάλη γωνία' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(Πρόβλημα σκέψης) Κόβουμε σε ευθεία γραμμή μία γωνία από ένα ορθογώνιο χαρτί χειροτεχνίας (χωρίς η τομή να περνά από άλλη κορυφή). Πόσες «ορθές γωνίες» μένουν στο πεντάγωνο που απομένει;',
        '3 ορθές γωνίες (και επιπλέον 2 αμβλείες γωνίες)', ['4 ορθές γωνίες', '2 ορθές γωνίες', '5 ορθές γωνίες'],
        'Από τις 4 αρχικές ορθές γωνίες κόπηκε η 1, οπότε έμειναν 3 ορθές γωνίες, ενώ στην τομή σχηματίστηκαν 2 αμβλείες γωνίες!',
        { mode: 'mc', trap: '3 ορθές γωνίες μένουν μετά το κόψιμο μίας γωνίας ορθογωνίου' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, 'Δες την εικόνα. Πώς λέγονται αυτές οι δύο ευθείες που τέμνονται σχηματίζοντας ορθή γωνία;',
        'Κάθετες ευθείες (κάθετες μεταξύ τους)', ['Παράλληλες ευθείες', 'Καμπύλη γραμμή', 'Πλάγιες ευθείες'],
        'Δύο ευθείες που τέμνονται σχηματίζοντας ορθή γωνία είναι κάθετες μεταξύ τους.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, 'Δες τις δύο τεμνόμενες ευθείες στην εικόνα. Είναι κάθετες μεταξύ τους;',
        'Όχι, γιατί στην τομή τους δεν σχηματίζουν ορθή γωνία', ['Ναι, όποιες ευθείες τέμνονται είναι πάντα κάθετες', 'Ναι, γιατί και οι δύο είναι ευθείες', 'Δεν μπορούμε να κρίνουμε'],
        'Τέμνονται σχηματίζοντας οξείες και αμβλείες γωνίες αντί για ορθή, άρα δεν είναι κάθετες!',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['Δύο γειτονικές ευθείες πλευρές του βιβλίου μαθηματικών', 'Η γειτονική οριζόντια και κατακόρυφη πλευρά του πίνακα', 'Η τομή του οριζόντιου και του κατακόρυφου τμήματος ενός σταυρού', 'Δύο γειτονικές πλευρές ενός τετράγωνου πλακιδίου']);
      return H.mkQ(1, 'Ποιο από τα παρακάτω αντιπροσωπεύει καλύτερα «κάθετες ευθείες»;',
        good, ['Οι δύο παράλληλες ράγες μιας ευθείας σιδηροδρομικής γραμμής', 'Οι δύο πλευρές του γράμματος «V»', 'Οι δύο κουπαστές της κεκλιμένης τσουλήθρας'],
        good + ' τέμνονται σε ορθή γωνία και αποτελούν ένα ζεύγος κάθετων ευθειών.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, 'Πόσα ζεύγη κάθετων γειτονικών πλευρών (δηλαδή πόσες ορθές γωνίες) έχει συνολικά ένα ορθογώνιο;',
        '4 ζεύγη', ['2 ζεύγη', '1 ζεύγος', '8 ζεύγη'],
        'Ένα ορθογώνιο έχει 4 ορθές γωνίες· κάθε ορθή γωνία αντιστοιχεί σε 1 ζεύγος κάθετων γειτονικών πλευρών, άρα 4 ζεύγη συνολικά.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, 'Μεταξύ των τυπογραφικών κεφαλαίων λατινικών γραμμάτων, ποιο από τα παρακάτω περιέχει «κάθετα ευθύγραμμα τμήματα»;',
        good, ['V', 'W', 'Z'],
        'Το γράμμα ' + good + ' έχει οριζόντια και κατακόρυφη γραμμή που τέμνονται κάθετα σε ορθή γωνία· τα V, W και Z σχηματίζουν μόνο πλάγιες οξείες γωνίες.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['Δ', '工', '土', '王', '田']);
      return H.mkQ(1, 'Ποιος από τους παρακάτω κινεζικούς χαρακτήρες (σε τετράγωνη τυπογραφική γραμματοσειρά) περιέχει γραμμές κάθετες μεταξύ τους;',
        good, ['άτομο', '八', '入'],
        '"' + good + ' », οι οριζόντιες και οι κατακόρυφες γραμμές τέμνονται σε ορθή γωνία και είναι κάθετες μεταξύ τους.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, 'Ποιο εργαλείο είναι καταλληλότερο για να σχεδιάσουμε με ακρίβεια μια κάθετη ευθεία από ένα σημείο προς μια ευθεία;',
        'Ορθογώνιο τρίγωνο (γνώμονας)', ['Διαβήτης', 'Γόμα', 'Σπάγκος'],
        'Εφαρμόζουμε τη μία κάθετη πλευρά του ορθογώνιου τριγώνου πάνω στη δοσμένη ευθεία και σχεδιάζουμε κατά μήκος της άλλης κάθετης πλευράς για να φέρουμε την κάθετη.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, 'Στα γεωμετρικά σχήματα, ποιο σύμβολο σχεδιάζουμε συνήθως στο σημείο τομής δύο κάθετων ευθειών για να δείξουμε ότι είναι κάθετες μεταξύ τους;',
        'Ένα μικρό τετράγωνο σημάδι (σύμβολο ορθής γωνίας)', ['Έναν κύκλο', 'Μια κυματιστή γραμμή', 'Έναν αστερίσκο'],
        'Σχεδιάζοντας το μικρό τετράγωνο σύμβολο ορθής γωνίας στη γωνία τομής, δηλώνουμε ότι οι δύο ευθείες σχηματίζουν ορθή γωνία και είναι κάθετες μεταξύ τους.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, 'Όταν δύο ευθείες τέμνονται κάθετα σχηματίζοντας σταυρό «+», πόσες ορθές γωνίες σχηματίζονται συνολικά γύρω από το σημείο τομής;',
        '4 αριθμοί', ['1 νόμισμα', '2 νομίσματα', '3 ημέρες'],
        'Και οι τέσσερις γωνίες στον σταυρό είναι ορθές, άρα 4 συνολικά!', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, 'Στο λατινικό γράμμα «T», η οριζόντια και η κατακόρυφη γραμμή είναι κάθετες μεταξύ τους. Πόσες ορθές γωνίες σχηματίζονται στο σημείο τομής;',
        '2 νομίσματα', ['1 νόμισμα', '4 αριθμοί', '0'],
        'Στο γράμμα «T» σχηματίζεται από 1 ορθή γωνία αριστερά και δεξιά του σημείου τομής, άρα 2 ορθές γωνίες συνολικά.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, 'Στο λατινικό γράμμα «L», η κατακόρυφη και η κάτω οριζόντια γραμμή είναι κάθετες μεταξύ τους. Πόσες ορθές γωνίες υπάρχουν στη γωνία;',
        '1 νόμισμα', ['2 νομίσματα', '4 αριθμοί', '0'],
        'Το γράμμα «L» έχει μόνο 1 ορθή γωνία στην εσωτερική πλευρά.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, 'Από τις τρεις πλευρές ενός «ισόπλευρου τριγώνου», υπάρχουν πλευρές κάθετες μεταξύ τους;',
        'Όχι (επειδή και οι τρεις γωνίες είναι οξείες)', ['Υπάρχει 1 ζεύγος', 'Υπάρχουν 2 ζεύγη', 'Υπάρχουν 3 ζεύγη'],
        'Το ισόπλευρο τρίγωνο δεν έχει καμία ορθή γωνία, επομένως δεν έχει καθόλου κάθετες πλευρές.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, 'Κοίταξε το σχήμα: αυτές οι δύο πλάγιες ευθείες τέμνονται σχηματίζοντας ορθή γωνία. Είναι «κάθετες ευθείες»;',
        'Ναι, αρκεί να τέμνονται σε ορθή γωνία είναι κάθετες ευθείες· δεν χρειάζεται να είναι η μία οριζόντια και η άλλη κατακόρυφη',
        ['Όχι, οι κάθετες ευθείες πρέπει να είναι η μία οριζόντια και η άλλη κατακόρυφη', 'Όχι, επειδή οι γραμμές είναι πλάγιες', 'Μπορούν να θεωρηθούν μόνο γραμμές οξείας γωνίας'],
        '«Κάθετες μεταξύ τους» σημαίνει ότι η γωνία μεταξύ δύο ευθειών είναι ορθή (90°)· ακόμα κι αν περιστραφεί ολόκληρο το σχήμα και γίνει πλάγιο, παραμένουν κάθετες μεταξύ τους!',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: 'Λανθασμένη εκτίμηση ότι οι πλάγιες κάθετες ευθείες δεν είναι κάθετες' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, 'Ένα τετράγωνο χωρίζεται σε τέσσερα μέρη από τις δύο διαγωνίους του που τέμνονται. Ποια είναι η σχέση μεταξύ των «δύο διαγωνίων» του τετραγώνου;',
        'Είναι κάθετες μεταξύ τους (τέμνονται σχηματίζοντας 4 ορθές γωνίες)', ['Είναι παράλληλες μεταξύ τους', 'Δεν τέμνονται', 'Τέμνονται σχηματίζοντας αμβλείες γωνίες'],
        'Οι δύο διαγώνιοι του τετραγώνου είναι κάθετες μεταξύ τους στο κέντρο!',
        { mode: 'mc', trap: 'Οι διαγώνιοι του τετραγώνου είναι κάθετες μεταξύ τους' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'Η Σοφία στέκεται 3 m έξω από την ευθεία άκρη μιας πισίνας. Για να φτάσει στην άκρη της πισίνας με τη «συντομότερη διαδρομή», ποια διαδρομή πρέπει να ακολουθήσει;',
        'Να περπατήσει κατά μήκος της ευθείας που είναι κάθετη στην άκρη της πισίνας', ['Να περπατήσει διαγώνια προς τα αριστερά', 'Να περπατήσει διαγώνια προς τα δεξιά', 'Να ακολουθήσει μια καμπύλη διαδρομή'],
        'Από όλα τα ευθύγραμμα τμήματα που ενώνουν ένα σημείο με μια ευθεία, «το κάθετο τμήμα είναι το συντομότερο»!',
        { mode: 'mc', trap: 'Το κάθετο τμήμα από σημείο προς ευθεία είναι το συντομότερο' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, 'Στο τυπογραφικό κεφαλαίο γράμμα «H», η μεσαία οριζόντια γραμμή είναι κάθετη τόσο στην αριστερή όσο και στη δεξιά κατακόρυφη γραμμή. Πόσες ορθές γωνίες σχηματίζονται συνολικά;',
        '4 αριθμοί', ['2 νομίσματα', '1 νόμισμα', '8 ορθές γωνίες'],
        'Στο αριστερό σημείο τομής υπάρχουν από 1 ορθή γωνία πάνω και κάτω (2), και στο δεξί σημείο τομής από 1 ορθή γωνία πάνω και κάτω (2), άρα 4 ορθές γωνίες συνολικά!',
        { mode: 'fill', trap: 'Συχνό λάθος: παράλειψη της πάνω και κάτω πλευράς κατά τη μέτρηση των ορθών γωνιών στο γράμμα H' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, 'Από ένα σημείο P έξω από μια ευθεία, πόσες το πολύ κάθετες ευθείες μπορούμε να φέρουμε προς αυτή την ευθεία;',
        'Μπορούμε να φέρουμε μόνο 1', ['Μπορούμε να φέρουμε 2', 'Μπορούμε να φέρουμε άπειρες', 'Δεν μπορούμε να φέρουμε καμία'],
        'Από ένα σημείο έξω από μια ευθεία περνάει μία και μοναδική ευθεία κάθετη στη δοσμένη ευθεία!',
        { mode: 'mc', trap: 'Μόνο 1 κάθετη ευθεία από σημείο εκτός ευθείας' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, 'Η ευθεία A και η ευθεία B τέμνονται σε ορθή γωνία. Ποια από τις παρακάτω προτάσεις είναι η πιο σωστή;',
        'Η ευθεία A είναι κάθετη στην ευθεία B και η ευθεία B είναι κάθετη στην ευθεία A (είναι κάθετες μεταξύ τους)',
        ['Μόνο η ευθεία A είναι κάθετη, η ευθεία B δεν είναι', 'Μόνο η οριζόντια γραμμή λέγεται κάθετη', 'Οι δύο ευθείες είναι παράλληλες μεταξύ τους'],
        'Η καθετότητα είναι μια «αμοιβαία» σχέση μεταξύ δύο ευθειών· δεν μπορούμε να πούμε ότι μόνο η μία από τις δύο είναι κάθετη.',
        { mode: 'mc', trap: 'Η σχέση καθετότητας είναι αμοιβαία (συμμετρική)' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(Πρόκληση) Σχεδίασε με χάρακα ένα μεγάλο τετράγωνο χωρισμένο σε 4 μικρά τετράγωνα (σχήμα «田»). Πόσες ορθές γωνίες 90° περιέχουν συνολικά τα 4 μικρά τετράγωνα; (Κάθε μικρό τετράγωνο έχει 4 γωνίες)',
        '16 ορθές γωνίες', ['4 αριθμοί', '8 ορθές γωνίες', '12 αριθμοί'],
        'Κάθε μικρό τετράγωνο έχει 4 ορθές γωνίες στο εσωτερικό του, άρα 4 × 4 = 16 ορθές γωνίες!',
        { mode: 'fill', trap: 'Πλέγμα 2×2 (σχήμα «田»): 4 × 4 = 16 εσωτερικές ορθές γωνίες' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(Πρόκληση) Σχεδίασε στο χαρτί δύο κάθετα ευθύγραμμα τμήματα AB και BC (που τέμνονται στο σημείο B) και έπειτα ένωσε το σημείο A με το σημείο C. Τι σχήμα θα σχηματιστεί;',
        'Ορθογώνιο τρίγωνο', ['Τετράγωνο', 'Ορθογώνιο', 'Ισόπλευρο τρίγωνο'],
        'Οι τρεις ευθείες πλευρές σχηματίζουν τρίγωνο και, επειδή η γωνία B είναι ορθή, σχηματίζεται οπωσδήποτε ορθογώνιο τρίγωνο!',
        { mode: 'mc', trap: 'Η ένωση των άκρων δύο κάθετων τμημάτων σχηματίζει πάντα ορθογώνιο τρίγωνο' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, 'Ποια από τις παρακάτω περιγραφές για το «τετράγωνο» είναι απολύτως σωστή;',
        'Και οι τέσσερις πλευρές έχουν ίσο μήκος και και οι τέσσερις γωνίες είναι ορθές',
        ['Μόνο οι δύο απέναντι πλευρές είναι ίσες και οι τέσσερις γωνίες είναι ορθές', 'Οι τέσσερις πλευρές είναι ίσες, αλλά δεν έχει ορθές γωνίες', 'Μόνο τρεις γωνίες είναι ορθές'],
        'Το τετράγωνο ικανοποιεί ταυτόχρονα: 4 ίσες πλευρές + 4 ορθές γωνίες.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, 'Ποια από τις παρακάτω περιγραφές για το «ορθογώνιο» είναι «σωστή»;',
        'Οι απέναντι πλευρές έχουν ίσο μήκος και και οι τέσσερις γωνίες είναι ορθές',
        ['Και οι τέσσερις πλευρές είναι οπωσδήποτε ίσες', 'Μόνο δύο γωνίες είναι ορθές', 'Δεν έχει πλευρές παράλληλες μεταξύ τους'],
        'Στο ορθογώνιο, τα δύο ζεύγη απέναντι πλευρών είναι ίσα και και οι τέσσερις γωνίες είναι ορθές.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'Μία πλευρά ενός τετραγώνου έχει μήκος ' + s + ' cm. Πόσα cm είναι το μήκος καθεμιάς από τις άλλες τρεις πλευρές;',
        'Και οι τρεις είναι ' + s + ' cm', ['Και οι τρεις είναι ' + (s * 2) + ' cm', 'Δεν είναι δυνατό να βρεθεί', 'Είναι αντίστοιχα ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        'Όλες οι πλευρές του τετραγώνου έχουν ίσο μήκος, άρα κάθε πλευρά είναι ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, 'Η πάνω πλευρά ενός ορθογωνίου έχει μήκος ' + L + ' cm και η αριστερή πλευρά έχει μήκος ' + W + ' cm. Πόσα cm είναι το μήκος της κάτω και της δεξιάς πλευράς αντίστοιχα;',
        'Κάτω πλευρά ' + L + ' cm, δεξιά πλευρά ' + W + ' cm',
        ['Κάτω πλευρά ' + W + ' cm, δεξιά πλευρά ' + L + ' cm', 'Και οι δύο είναι ' + L + ' cm', 'Και οι δύο είναι ' + W + ' cm'],
        'Οι απέναντι πλευρές του ορθογωνίου είναι ίσες: κάτω πλευρά = πάνω πλευρά = ' + L + ' cm, δεξιά πλευρά = αριστερή πλευρά = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, 'Ποιο είναι το «κοινό χαρακτηριστικό» του τετραγώνου και του ορθογωνίου;',
        'Και τα δύο έχουν 4 ευθείες πλευρές, ίσες απέναντι πλευρές και 4 ορθές γωνίες',
        ['Και οι 4 πλευρές είναι οπωσδήποτε ίσες', 'Και τα δύο έχουν μόνο 2 ορθές γωνίες', 'Κανένα δεν είναι τετράπλευρο'],
        'Και τα δύο είναι τετράπλευρα, έχουν 4 ορθές γωνίες και απέναντι πλευρές ίσες και παράλληλες.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, 'Για να σχηματίσουμε ένα «ορθογώνιο» με 4 καλαμάκια, ποια ομάδα καλαμακιών πρέπει να επιλέξουμε;',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        'Στο ορθογώνιο οι απέναντι πλευρές είναι ίσες, άρα χρειαζόμαστε δύο ζεύγη ίσων καλαμακιών (5, 5 και 8, 8).', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, 'Για να φτιάξουμε ένα τετράγωνο με 4 καλαμάκια, πώς πρέπει να είναι τα μήκη των 4 καλαμακιών;',
        'Και τα 4 να έχουν ακριβώς το ίδιο μήκος', ['2 μακριά και 2 κοντά', '3 ίσα και 1 διαφορετικό', 'Και τα 4 να έχουν διαφορετικό μήκος'],
        'Και οι τέσσερις πλευρές του τετραγώνου πρέπει να έχουν ακριβώς ίσο μήκος.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, 'Για να σχηματίσουμε με σύρμα ένα τετράγωνο με πλευρά ' + s + ' cm, πόσα cm σύρμα χρειάζονται συνολικά;',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        'Και οι τέσσερις πλευρές είναι ίσες: ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, 'Μια ορθογώνια κάρτα έχει μήκος ' + L + ' cm και πλάτος ' + W + ' cm. Πόσα cm είναι το συνολικό μήκος των τεσσάρων πλευρών της;',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, 'Σε έναν γεωμετρικό πίνακα με τετράγωνο πλέγμα φτιάχνουμε ένα τετράγωνο. Αν η πάνω πλευρά καλύπτει ' + g + ' τετραγωνάκια, πόσα τετραγωνάκια πρέπει να καλύπτει η αριστερή πλευρά;',
        g + ' τετραγωνάκια', [(g * 2) + ' τετραγωνάκια', (g - 1) + ' τετραγωνάκια', (g + 1) + ' τετραγωνάκια'],
        'Οι τέσσερις πλευρές του τετραγώνου είναι ίσες, άρα κάθε πλευρά καλύπτει ' + g + ' τετραγωνάκια.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, 'Πόσες ευθείες πλευρές και πόσες κορυφές έχουν οπωσδήποτε όλα τα τετράπλευρα;',
        '4 ευθείες πλευρές, 4 κορυφές', ['3 ευθείες πλευρές, 3 κορυφές', '4 ευθείες πλευρές, 2 κορυφές', '5 ευθείες πλευρές, 5 κορυφές'],
        'Όπως λέει και το όνομά του, το τετράπλευρο έχει 4 ευθείες πλευρές και 4 γωνίες (κορυφές).', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'Αν βάλουμε δίπλα-δίπλα δύο πανομοιότυπα τετράγωνα, τι σχήμα θα σχηματιστεί;',
        'Ορθογώνιο', ['Τετράγωνο', 'Τρίγωνο', 'Κύκλος'],
        'Όταν ενωθούν δίπλα-δίπλα, το μήκος διπλασιάζεται ενώ το πλάτος μένει ίδιο και οι τέσσερις γωνίες παραμένουν ορθές, άρα σχηματίζεται ορθογώνιο!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, 'Σύμφωνα με την ταξινόμηση των τετραπλεύρων στα Μαθηματικά Δημοτικού, ποια από τις παρακάτω προτάσεις είναι «σωστή»;',
        'Το τετράγωνο είναι ένα ειδικό ορθογώνιο (το τετράγωνο ανήκει στα ορθογώνια)',
        ['Το τετράγωνο δεν ανήκει στα ορθογώνια', 'Όλα τα ορθογώνια είναι τετράγωνα', 'Το ορθογώνιο δεν είναι τετράπλευρο'],
        'Ο ορισμός του ορθογωνίου είναι «τέσσερις ορθές γωνίες και ίσες απέναντι πλευρές». Το τετράγωνο πληροί πλήρως αυτή τη συνθήκη, άρα το τετράγωνο είναι ένα ειδικό ορθογώνιο!',
        { mode: 'mc', trap: 'Ορισμός εγκλεισμού: το τετράγωνο ανήκει στα ορθογώνια' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, 'Αν περιστρέψουμε ένα τετράγωνο χαρτί κατά 45° ώστε η μύτη του να δείχνει προς τα πάνω (σαν διαμάντι), παραμένει τετράγωνο;',
        'Παραμένει τετράγωνο (το σχήμα δεν αλλάζει με την περιστροφή)',
        ['Όχι, έχει γίνει τρίγωνο', 'Όχι, το τετράγωνο πρέπει να στέκεται οριζόντια', 'Γίνεται σχήμα χωρίς ορθές γωνίες'],
        'Η περιστροφή δεν αλλάζει το μήκος των πλευρών ούτε τις ορθές γωνίες! Εξακολουθεί να έχει τέσσερις ίσες πλευρές και τέσσερις ορθές γωνίες, άρα παραμένει τετράγωνο!',
        { mode: 'mc', trap: 'Τετράγωνο περιστραμμένο κατά 45° παραμένει τετράγωνο' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'Από ένα ορθογώνιο χαρτί μήκους ' + L + ' cm και πλάτος ' + W + ' cm κόβουμε το «μεγαλύτερο δυνατό τετράγωνο». Πόσα cm είναι η πλευρά αυτού του τετραγώνου;',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        'Οι τέσσερις πλευρές του τετραγώνου είναι ίσες, οπότε το μεγαλύτερο δυνατό έχει πλευρά ίση με το μικρότερο «πλάτος»: ' + W + ' cm (αν πάρουμε ' + L + ' cm, δεν φτάνει το πλάτος του χαρτιού!).',
        { mode: 'fill', trap: 'Κόψιμο μεγαλύτερου τετραγώνου από ορθογώνιο: πλευρά = πλάτος' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'Από ένα ορθογώνιο χαρτί μήκους ' + L + ' cm και πλάτος ' + W + ' cm κόβουμε το μεγαλύτερο δυνατό τετράγωνο (πλευράς ' + W + ' cm). Ποιο είναι το μήκος και το πλάτος του μικρού ορθογωνίου που απομένει (σε cm);',
        W + ' cm και ' + (L - W) + ' cm',
        [L + ' cm και ' + (L - W) + ' cm', (L - W) + ' cm και ' + (L - W) + ' cm', W + ' cm και ' + W + ' cm'],
        'Από το αρχικό μήκος ' + L + ' cm αφαιρούμε ' + W + ' cm και μένουν ' + (L - W) + ' cm, ενώ η άλλη πλευρά παραμένει ' + W + ' cm!',
        { mode: 'mc', trap: 'Διαστάσεις εναπομείναντος ορθογωνίου μετά την κοπή μέγιστου τετραγώνου' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, 'Πόσα τουλάχιστον ίδια μικρά τετράγωνα χαρτονάκια χρειάζονται, χωρίς να επικαλύπτονται, για να σχηματίσουμε ένα «μεγαλύτερο τετράγωνο»;',
        '4 τετράγωνα (2 × 2)', ['2 τετράγωνα', '3 τετράγωνα', '6 τετράγωνα'],
        'Με 2 φτιάχνουμε ορθογώνιο, με 3 φτιάχνουμε σχήμα L ή λωρίδα· χρειάζονται τουλάχιστον 2 × 2 = 4 για να σχηματιστεί μεγαλύτερο τετράγωνο!',
        { mode: 'mc', trap: 'Για μεγαλύτερο τετράγωνο χρειάζονται τουλάχιστον 4 (όχι 2)' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, 'Ένα σκοινί μήκους ' + tot + ' εκατοστών σχηματίζει ακριβώς ένα τετράγωνο. Πόσα εκατοστά είναι η πλευρά αυτού του τετραγώνου;',
        s + ' εκατοστά', [(tot / 2) + ' εκατοστά', (tot - 4) + ' εκατοστά', (s + 2) + ' εκατοστά'],
        'Το τετράγωνο έχει 4 ίσες πλευρές: ' + tot + ' ÷ 4 = ' + s + ' εκατοστά.',
        { mode: 'fill', trap: 'Εύρεση πλευράς τετραγώνου από την περίμετρο' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(Ερώτηση σκέψης) Χρησιμοποιούμε 4 ίδια μικρά τετράγωνα σε διάταξη 2 × 2 (σαν το σύμβολο «田»). Πόσα τετράγωνα συνολικά μπορούμε να μετρήσουμε σε όλο το σχήμα; (Μην ξεχάσεις το μεγάλο εξωτερικό τετράγωνο!)',
        '5 αριθμοί', ['4 αριθμοί', '6 αριθμοί', '8 ορθές γωνίες'],
        '4 μικρά τετράγωνα + 1 μεγάλο εξωτερικό τετράγωνο = 5 τετράγωνα!',
        { mode: 'fill', trap: 'Μέτρηση σύνθετου σχήματος: ξέχασες το εξωτερικό τετράγωνο' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(Ερώτηση σκέψης) Βάζουμε 3 μικρά ορθογώνια στη σειρά οριζόντια (σαν 3 ενωμένα βαγόνια τρένου). Πόσα ορθογώνια κάθε μεγέθους μπορούμε να μετρήσουμε συνολικά στο σχήμα;',
        '6 αριθμοί', ['3 ημέρες', '4 αριθμοί', '5 αριθμοί'],
        '3 μονά + 2 διπλά (ενωμένα ανά δύο) + 1 μεγάλο τριπλό = 3 + 2 + 1 = 6 ορθογώνια!',
        { mode: 'fill', trap: 'Μέτρηση ορθογωνίων: ξέχασες τα διπλά και το τριπλό' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['σχολείο', 'πάρκο', 'εμπορικό κέντρο', 'κολυμβητήριο', 'βιβλιοθήκη', 'Σταθμός', 'Ταχυδρομείο', 'Κιόσκι'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Δες το σχήμα: το « ' + m.N + ' » βρίσκεται από « ' + m.C + ' » — προς ποια κατεύθυνση βρίσκεται;',
        'βόρεια', ['νότια', 'ανατολικά', 'δυτικά'],
        'Η πυξίδα δείχνει ότι επάνω είναι ο Βορράς, ' + m.N + ' Ανάμεσα σε ' + m.C + ' — επάνω, δηλαδή βόρεια.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Δες το σχήμα: το « ' + m.S + ' » βρίσκεται από « ' + m.C + ' » — προς ποια κατεύθυνση βρίσκεται;',
        'νότια', ['βόρεια', 'ανατολικά', 'δυτικά'],
        'Επάνω Βορράς, κάτω Νότος· ' + m.S + ' Ανάμεσα σε ' + m.C + ' — κάτω, δηλαδή νότια.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Δες το σχήμα: το « ' + m.E + ' » βρίσκεται από « ' + m.C + ' » — προς ποια κατεύθυνση βρίσκεται;',
        'ανατολικά', ['δυτικά', 'βόρεια', 'νότια'],
        'Αριστερά Δύση, δεξιά Ανατολή· ' + m.E + ' Ανάμεσα σε ' + m.C + ' — δεξιά, δηλαδή ανατολικά.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Δες το σχήμα: το « ' + m.W + ' » βρίσκεται από « ' + m.C + ' » — προς ποια κατεύθυνση βρίσκεται;',
        'δυτικά', ['ανατολικά', 'βόρεια', 'νότια'],
        'Αριστερά Δύση, δεξιά Ανατολή· ' + m.W + ' Ανάμεσα σε ' + m.C + ' — αριστερά, δηλαδή δυτικά.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['βόρεια', m.N], ['νότια', m.S], ['ανατολικά', m.E], ['δυτικά', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, 'Δες το σχήμα: τι βρίσκεται « ' + m.C + '"【' + pack[0] + ']; Ποιο μέρος είναι;',
        pack[1], bads,
        'Κοιτάζοντας από ' + m.C + ' προς ' + pack[0] + ', είναι ακριβώς ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, 'Κάθε πρωί από ποια κατεύθυνση ανατέλλει ο ήλιος; Και το δειλινό προς ποια κατεύθυνση δύει;',
        'Ανατέλλει από την Ανατολή, δύει στη Δύση', ['Ανατέλλει από τη Δύση, δύει στην Ανατολή', 'Ανατέλλει από τον Βορρά, δύει στον Νότο', 'Ανατέλλει από τον Νότο, δύει στον Βορρά'],
        'Ο ήλιος ανατέλλει από την Ανατολή και δύει στη Δύση.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['ανατολικά', 'δυτικά'], ['δυτικά', 'ανατολικά'], ['βόρεια', 'νότια'], ['νότια', 'βόρεια']]);
      return H.mkQ(1, 'Ποια κατεύθυνση είναι ακριβώς αντίθετη από « ' + pack[0] + ' »;',
        pack[1], [pack[0], pack[0] === 'ανατολικά' || pack[0] === 'δυτικά' ? 'βόρεια' : 'ανατολικά', pack[0] === 'ανατολικά' || pack[0] === 'δυτικά' ? 'νότια' : 'δυτικά'],
        'Η Ανατολή είναι αντίθετη με τη Δύση, και ο Νότος με τον Βορρά.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, 'Όταν στέκεσαι κοιτάζοντας προς τον «Βορρά», ποιες τρεις κατευθύνσεις βρίσκονται πίσω σου, αριστερά σου και δεξιά σου αντίστοιχα;',
        'Πίσω είναι ο Νότος, αριστερά η Δύση, δεξιά η Ανατολή',
        ['Πίσω είναι ο Νότος, αριστερά η Ανατολή, δεξιά η Δύση', 'Πίσω είναι η Ανατολή, αριστερά η Δύση, δεξιά ο Νότος', 'Πίσω είναι η Δύση, αριστερά ο Νότος, δεξιά η Ανατολή'],
        'Όταν κοιτάζεις προς τον Βορρά: μπροστά Βορράς, πίσω Νότος, αριστερά Δύση, δεξιά Ανατολή.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, 'Το πρωί, ο Γιώργος στέκεται κοιτάζοντας τον ήλιο που μόλις ανατέλλει (Ανατολή). Ποια κατεύθυνση βρίσκεται πίσω του;',
        'δυτικά', ['ανατολικά', 'βόρεια', 'νότια'],
        'Όταν κοιτάζεις προς την Ανατολή, πίσω σου είναι η ακριβώς αντίθετη κατεύθυνση: η Δύση.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, 'Σε μια πυξίδα, ξεκινώντας από τον «Βορρά» με «δεξιόστροφη» φορά (όπως οι δείκτες του ρολογιού), ποιες κατευθύνσεις συναντάς με τη σειρά;',
        'Βορράς → Ανατολή → Νότος → Δύση', ['Βορράς → Δύση → Νότος → Ανατολή', 'Βορράς → Νότος → Ανατολή → Δύση', 'Ανατολή → Βορράς → Δύση → Νότος'],
        'Μνημονικός κανόνας δεξιόστροφης φοράς: «Βορράς, Ανατολή, Νότος, Δύση».', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, 'Αν χαθούμε σε μια πεζοπορία, ποιο εργαλείο μάς βοηθά να ξεχωρίσουμε τις κατευθύνσεις Ανατολή, Νότο, Δύση, Βορρά;',
        'Πυξίδα', ['Χάρακας', 'Ζυγαριά', 'Ογκομετρικό δοχείο'],
        'Η πυξίδα χρησιμοποιεί το μαγνητικό πεδίο της Γης για να δείξει τη διεύθυνση Βορρά–Νότου.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Δες το σχήμα: η Ελένη ξεκινά από « ' + m.S + ' », περνά από « ' + m.C + ' » και φτάνει στο « ' + m.N + ' ». Προς ποια κατεύθυνση περπατούσε συνέχεια;',
        'βόρεια', ['νότια', 'ανατολικά', 'δυτικά'],
        'Περπατώντας ευθεία από κάτω προς τα επάνω, η κατεύθυνση είναι βόρεια (Βορράς).',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Ανάμεσα σε ' + pl[1] + ' ανατολικά του. Τότε, ' + pl[1] + ' Ανάμεσα σε ' + pl[0] + ' σε ποια κατεύθυνση βρίσκεται;',
        'δυτικά', ['ανατολικά', 'βόρεια', 'νότια'],
        'Όταν αλλάζει το σημείο αναφοράς, η κατεύθυνση γίνεται αντίθετη: ' + pl[1] + ' Ανάμεσα σε ' + pl[0] + ' δυτικά του!',
        { mode: 'mc', trap: 'Αντιστροφή σημείου αναφοράς = αντίθετη κατεύθυνση' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'Η Σοφία στέκεται κοιτάζοντας προς τον «Νότο». Ποια κατεύθυνση είναι στα 【δεξιά】 της; (Πρόσεξε να μην πεις δεξιά = Ανατολή!)',
        'δυτικά', ['ανατολικά', 'βόρεια', 'νότια'],
        'Όταν κοιτάζεις προς τον Νότο, έχεις γυρίσει μισή στροφή· αριστερά σου είναι η Ανατολή και δεξιά σου γίνεται η Δύση!',
        { mode: 'mc', trap: 'Κοιτάζοντας Νότο, αριστερά και δεξιά αντιστρέφονται' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, 'Το δειλινό, ο Κώστας στέκεται κοιτάζοντας τον ήλιο που δύει (Δύση). Ποια κατεύθυνση είναι στα 【δεξιά】 του;',
        'βόρεια', ['νότια', 'ανατολικά', 'δυτικά'],
        'Όταν κοιτάζεις προς τη Δύση, δεξιόστροφα από τη Δύση → Βορράς, άρα δεξιά σου είναι ο Βορράς!',
        { mode: 'mc', trap: 'Κοιτάζοντας Δύση, δεξιά είναι ο Βορράς' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Δες το σχήμα: το « ' + m.C + ' » βρίσκεται από « ' + m.E + ' » — σε ποια κατεύθυνση βρίσκεται; (Πρόσεξε να πάρεις ως κέντρο το « ' + m.E + ' »!)',
        'δυτικά', ['ανατολικά', 'βόρεια', 'νότια'],
        'Στέκεσαι στο ' + m.E + ' και κοιτάς προς ' + m.C + ' — βρίσκεται αριστερά, δηλαδή δυτικά!',
        { mode: 'mc', svg: m.svg, trap: 'Το σημείο αναφοράς δεν είναι στο κέντρο του χάρτη' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Δες το σχήμα: ο Γιώργος ξεκινά από « ' + m.E + ' », πηγαίνει πρώτα στο « ' + m.C + ' » και έπειτα στο « ' + m.S + ' ». Προς ποιες δύο κατευθύνσεις κινήθηκε διαδοχικά;',
        'Πρώτα δυτικά, μετά νότια', ['Πρώτα ανατολικά, μετά νότια', 'Πρώτα δυτικά, μετά βόρεια', 'Πρώτα νότια, μετά δυτικά'],
        m.E + ' → ' + m.C + ' είναι προς τα αριστερά (Δύση), ' + m.C + ' → ' + m.S + ' είναι προς τα κάτω (Νότος).',
        { mode: 'mc', svg: m.svg, trap: 'Διαδοχικός προσδιορισμός δύο κατευθύνσεων' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, 'Τον χειμώνα φυσάει «βόρειος άνεμος» (ο άνεμος έρχεται από τον Βορρά). Προς ποια κατεύθυνση θα κυματίζει η σημαία στην αυλή του σχολείου;',
        'νότια', ['βόρεια', 'ανατολικά', 'δυτικά'],
        'Ο βόρειος άνεμος φυσάει από τον Βορρά προς τον Νότο, άρα η σημαία θα κυματίζει προς τον Νότο!',
        { mode: 'mc', trap: 'Η κατεύθυνση ανέμου δείχνει από πού έρχεται· η σημαία κυματίζει αντίθετα' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(Γρίφος λογικής) Τέσσερα καταστήματα είναι σε μια οριζόντια σειρά από δυτικά προς ανατολικά: ο φούρνος είναι δυτικά του βιβλιοπωλείου, το κατάστημα παιχνιδιών είναι ανατολικά του βιβλιοπωλείου, και το ανθοπωλείο είναι δυτικά του φούρνου. Ποιο κατάστημα βρίσκεται πιο 【δυτικά】;',
        'Ανθοπωλείο', ['φούρνος', 'βιβλιοπωλείο', 'κατάστημα παιχνιδιών'],
        'Από δυτικά προς ανατολικά: Ανθοπωλείο → Φούρνος → Βιβλιοπωλείο → Κατάστημα παιχνιδιών, άρα πιο δυτικά είναι το ανθοπωλείο!',
        { mode: 'mc', trap: 'Λογική διάταξη Ανατολής–Δύσης με πολλαπλές συνθήκες' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(Ερώτηση σκέψης) Ο Γιώργος κοιτάζει αρχικά προς τον «Βορρά». Πρώτα κάνει «στροφή δεξιά» και μετά «στροφή πίσω». Προς ποια κατεύθυνση κοιτάζει στο τέλος;',
        'δυτικά', ['ανατολικά', 'νότια', 'βόρεια'],
        'Κοιτάζει Βορρά → στροφή δεξιά γίνεται «Ανατολή» → στροφή πίσω (αντίθετη κατεύθυνση) γίνεται «Δύση»!',
        { mode: 'mc', trap: 'Διαδοχική στροφή δεξιά και μετά στροφή πίσω' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['μήλο', 'πορτοκάλι', 'Μπανάνα', 'Σταφύλι', 'Καρπούζι', 'Φράουλα'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, 'άτομο') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, 'Δες το εικονόγραμμα (κάθε ● αντιπροσωπεύει 1 άτομο). Πόσοι προτιμούν « ' + p.cats[idx] + ' »;',
        p.vals[idx] + ' άτομα', [(p.vals[idx] + 1) + ' άτομα', (p.vals[idx] - 1) + ' άτομα', (p.vals[idx] + 2) + ' άτομα'],
        'Μέτρησε τις κουκκίδες στη σειρά « ' + p.cats[idx] + ' »: υπάρχουν συνολικά ' + p.vals[idx] + ' = ' + p.vals[idx] + ' άτομα.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, 'Δες το εικονόγραμμα: ποιο φρούτο είναι το πιο δημοφιλές στους μαθητές;',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' έχει συνολικά ' + mx + ' ●, τα περισσότερα από τα τέσσερα.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, 'Δες το εικονόγραμμα: ποιο φρούτο αρέσει στους λιγότερους μαθητές;',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' έχει μόνο ' + mn + ' ●, τα λιγότερα από τα τέσσερα.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, 'Σύμφωνα με το σχήμα, ποια είναι η διαφορά ανάμεσα στο πιο δημοφιλές και το λιγότερο δημοφιλές φρούτο (σε άτομα);',
        (mx - mn) + ' άτομα', [(mx + mn) + ' άτομα', mx + ' άτομα', mn + ' άτομα'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' άτομα.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, 'Σύμφωνα με το σχήμα, πόσοι μαθητές ρωτήθηκαν 【συνολικά】 σε αυτή την έρευνα;',
        tot + ' παιδιά', [(tot - 2) + ' παιδιά', (tot + 2) + ' παιδιά', (tot - p.vals[0]) + ' παιδιά'],
        p.vals.join(' + ') + ' = ' + tot + ' μαθητές.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, 'Σύμφωνα με το σχήμα, πόσοι μαθητές προτιμούν « ' + p.cats[0] + ' » και το « ' + p.cats[1] + ' » συνολικά;',
        sum + ' άτομα', [Math.abs(p.vals[0] - p.vals[1]) + ' άτομα', (sum + 1) + ' άτομα', (p.vals[2] + p.vals[3]) + ' άτομα'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' άτομα.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, 'Σύμφωνα με το σχήμα, πόσοι μαθητές προτιμούν « ' + p.cats[1] + ' » και το « ' + p.cats[2] + ' » (σε άτομα);',
        diff + ' άτομα', [(p.vals[1] + p.vals[2]) + ' άτομα', (diff + 1) + ' άτομα', Math.max(p.vals[1], p.vals[2]) + ' άτομα'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' άτομα.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, 'Σύμφωνα με το σχήμα, ποιο φρούτο βρίσκεται στη «2η θέση» σε δημοτικότητα;',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        'Από το περισσότερο στο λιγότερο είναι 8, 6, 5, 3, άρα στη 2η θέση (με 6 άτομα) είναι: ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, 'Όταν φτιάχνουμε ένα «εικονόγραμμα», γιατί κάθε σύμβολο και το κενό μεταξύ τους πρέπει να έχουν το ίδιο μέγεθος;',
        'Έτσι μπορούμε να συγκρίνουμε άμεσα το μήκος κάθε σειράς, χωρίς οπτική παραπλάνηση',
        ['Επειδή τα σχήματα για μεγαλύτερες ποσότητες πρέπει να σχεδιάζονται μεγαλύτερα', 'Είναι μόνο για να φαίνεται ωραίο, στην πραγματικότητα δεν χρειάζεται στοίχιση', 'Το σχέδιο με διαφορετικά μεγέθη μετριέται πιο εύκολα'],
        'Όταν το μέγεθος και η απόσταση των σχημάτων είναι ομοιόμορφα και στοιχισμένα, μπορούμε να συγκρίνουμε σωστά τις ποσότητες από το μήκος της σειράς!', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['Σκυλάκι', 'Γατάκι', 'Χάμστερ', 'Χρυσόψαρο'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, 'Το διπλανό διάγραμμα δείχνει τα κατοικίδια που έχουν οι μαθητές του τμήματος 2B (κάθε ● αντιστοιχεί σε 1 ζώο). Πόσα « ' + cats[idx] + '"?',
        vals[idx] + ' αυγά', [(vals[idx] + 1) + ' αυγά', (vals[idx] - 1) + ' αυγά', (vals[idx] + 2) + ' αυγά'],
        'Μέτρησε από « ' + cats[idx] + ' » στη σειρά έχει συνολικά ' + vals[idx] + ' ζώα.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'ζώα') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['Κόκκινο', 'Μπλε', 'Κίτρινο', 'Πράσινο'], vals = [5, 7, 5, 3];
      return H.mkQ(1, 'Κοίταξε το διπλανό εικονόγραμμα. Ποια δύο χρώματα έχουν «τον ίδιο αριθμό» παιδιών που τα προτιμούν;',
        'Κόκκινο και κίτρινο', ['Κόκκινο και μπλε', 'Μπλε και πράσινο', 'Κίτρινο και πράσινο'],
        'Το κόκκινο και το κίτρινο έχουν και τα δύο από 5 ● (5 άτομα).',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'άτομο') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['μπάλα ποδοσφαίρου', 'μπάλα μπάσκετ', 'Κολύμβηση', 'Τρέξιμο'], vals = [8, 4, 5, 7];
      return H.mkQ(1, 'Κοίταξε το διπλανό σχήμα. Πόσες φορές περισσότεροι είναι αυτοί που προτιμούν το «Ποδόσφαιρο» από αυτούς που προτιμούν το «Μπάσκετ»;',
        '2 φορές', ['4 φορές', '3 φορές', '12 φορές'],
        'Ποδόσφαιρο 8 άτομα ÷ Μπάσκετ 4 άτομα = 2 φορές.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'άτομο') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['μήλο', 'πορτοκάλι', 'Μπανάνα', 'Σταφύλι'], vals = [6, 7, 4, 5];
      return H.mkQ(2, 'Κοίταξε το διπλανό σχήμα. Αν σήμερα ήρθαν 3 νέοι μαθητές που τους αρέσει το «Μήλο», ποιο φρούτο είναι τώρα το πιο δημοφιλές και πόσοι μαθητές το προτιμούν;',
        'Μήλο, 9 άτομα', ['Πορτοκάλι, 7 άτομα', 'Μήλο, 6 άτομα', 'Πορτοκάλι, 10 άτομα'],
        'Το μήλο είχε 6 άτομα + 3 άτομα = 9 άτομα, ξεπερνώντας το πορτοκάλι (7 άτομα) και έγινε πρώτο!',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'άτομο'), trap: 'Αλλαγή κατάταξης με προσθήκη νέων ατόμων' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['Λεωφορείο', 'Μετρό', 'Σχολικό λεωφορείο', 'Περπάτημα'], vals = [5, 9, 6, 4];
      return H.mkQ(2, 'Κοίταξε το διπλανό σχήμα. Πόσοι ακόμα μαθητές πρέπει να πάρουν το «Λεωφορείο» για να γίνουν ίσοι με το πιο δημοφιλές μέσο μεταφοράς;',
        '4 άτομα', ['5 άτομα', '9 άτομα', '14 άτομα'],
        'Το περισσότερο είναι το μετρό με 9 άτομα, το λεωφορείο έχει 5 άτομα, άρα λείπουν 9 - 5 = 4 άτομα.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'άτομο'), trap: 'Συμπλήρωση της διαφοράς μέχρι την μεγαλύτερη ομάδα' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['Ζωγραφική', 'Χορός', 'Τραγούδι', 'Σκάκι'], vals = [7, 4, 6, 5];
      return H.mkQ(2, 'Κοίταξε το διπλανό σχήμα. Πόσοι μαθητές συμμετέχουν συνολικά στους ομίλους που έχουν 【περισσότερα από 5 άτομα】 (χωρίς να μετράμε όσους έχουν ακριβώς 5 άτομα);',
        '13 άτομα', ['18 άτομα', '22 άτομα', '7 άτομα'],
        'Το «περισσότερα από 5 άτομα» δεν περιλαμβάνει το σκάκι που έχει ακριβώς 5 άτομα! Μόνο η ζωγραφική (7) και το τραγούδι (6), συνολικά 7 + 6 = 13 άτομα!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'άτομο'), trap: 'Το «περισσότερα από 5» δεν περιλαμβάνει το 5' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['Ηλιοφάνεια', 'Συννεφιά', 'Βροχή', 'Καταιγίδα'], vals = [8, 5, 3, 0];
      return H.mkQ(2, 'Το διπλανό διάγραμμα δείχνει τον καιρό των τελευταίων 16 ημερών. Πόσες ημέρες από αυτές τις 16 είχε «Καταιγίδα»; Πόσες περισσότερες ημέρες είχε ηλιοφάνεια από βροχή;',
        'Καταιγίδα 0 ημέρες· ηλιοφάνεια 5 ημέρες περισσότερες από βροχή',
        ['Καταιγίδα 1 ημέρα· ηλιοφάνεια 5 ημέρες περισσότερες από βροχή', 'Καταιγίδα 0 ημέρες· ηλιοφάνεια 3 ημέρες περισσότερες από βροχή', 'Καταιγίδα 0 ημέρες· ηλιοφάνεια 11 ημέρες περισσότερες από βροχή'],
        'Η σειρά για την καταιγίδα δεν έχει σύμβολα, που σημαίνει 0 ημέρες· ηλιοφάνεια 8 - βροχή 3 = 5 ημέρες περισσότερες.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'ημέρες'), trap: 'Η κενή σειρά αντιστοιχεί στο 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['τάρτα', 'ψωμί', 'Κέικ', 'μπισκότα'], vals = [6, 5, 8, 4];
      return H.mkQ(2, 'Κοίταξε το διπλανό σχήμα. Πόσοι περισσότεροι είναι συνολικά όσοι αγόρασαν «Τάρτα αυγού» και «Ψωμί» σε σχέση με όσους αγόρασαν «Κέικ»;',
        '3 άτομα', ['11 άτομα', '19 άτομα', '2 άτομα'],
        'Τάρτα αυγού 6 + Ψωμί 5 = 11 άτομα· από τα 8 άτομα του κέικ είναι 11 - 8 = 3 άτομα περισσότερα.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'άτομο'), trap: 'Πρόσθεση δύο ομάδων και εύρεση διαφοράς με την τρίτη' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['Άνοιξη', 'Καλοκαίρι', 'Φθινόπωρο', 'Χειμώνας'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, 'Η τάξη 2A έχει συνολικά 26 μαθητές. Το διπλανό διάγραμμα δείχνει την αγαπημένη εποχή των μαθητών που ήρθαν σήμερα στο σχολείο (κάθε μαθητής διάλεξε μόνο 1). Πόσοι μαθητές 【απουσίαζαν】 σήμερα και δεν ψήφισαν;',
        '4 παιδιά', ['22 μαθητές', '5 παιδιά', '6 μαθητές'],
        'Ψήφισαν = 5 + 7 + 4 + 6 = 22 μαθητές· απουσίαζαν = 26 - 22 = 4 μαθητές!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'άτομο'), trap: 'Αφαίρεση του συνόλου του διαγράμματος από το σύνολο της τάξης για εύρεση απουσιών' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['στυλό', 'Μολύβι', 'χάρακας', 'γόμα'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(Πρόβλημα) Το διπλανό διάγραμμα δείχνει τις πωλήσεις τεσσάρων ειδών γραφικής ύλης το πρωί (κάθε ● αντιστοιχεί σε 1 τεμάχιο). Αν κάθε τεμάχιο έχει ενιαία τιμή προσφοράς ' + p + ' ευρώ, πόσα ευρώ εισέπραξε συνολικά το κατάστημα το πρωί;',
        tot + ' ευρώ', ['18 ευρώ', (6 * p) + ' ευρώ', (tot + p) + ' ευρώ'],
        'Συνολικά τεμάχια = 4 + 6 + 3 + 5 = 18 τεμάχια· συνολικά έσοδα = ' + p + ' × 18 = ' + tot + ' ευρώ.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'τεμάχια'), trap: 'Μέτρηση συνολικών τεμαχίων και πολλαπλασιασμός με την τιμή μονάδας' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['Βιβλίο ιστοριών', 'Κόμικς', 'Επιστημονικά βιβλία'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(Πρόβλημα) Η Ελένη έχει συνολικά 25 βιβλία χωρισμένα σε τέσσερις κατηγορίες: παραμύθια, κόμικς, επιστημονικά βιβλία και εγκυκλοπαίδειες. Το διπλανό διάγραμμα δείχνει τα βιβλία των τριών πρώτων κατηγοριών (κάθε ● αντιστοιχεί σε 1 βιβλίο). Πόσες «εγκυκλοπαίδειες» έχει η Ελένη;',
        fourth + ' βιβλία', ['18 βιβλία', (fourth + 1) + ' βιβλία', (fourth - 1) + ' βιβλία'],
        'Οι τρεις πρώτες κατηγορίες μαζί = 7 + 6 + 5 = 18 βιβλία· εγκυκλοπαίδειες = 25 - 18 = ' + fourth + ' βιβλία!',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'βιβλία'), trap: 'Αφαίρεση των τριών ομάδων από το σύνολο για εύρεση της τέταρτης' });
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
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"Γράψε τον αριθμό 608 ολογράφως: ______","εξακόσια οκτώ",[],"Το ψηφίο των εκατοντάδων είναι 6 (εξακόσια), το ψηφίο των δεκάδων είναι 0 και το ψηφίο των μονάδων είναι 8 (οκτώ), οπότε γράφεται «εξακόσια οκτώ». | Κανόνας βαθμολόγησης: Ορθογραφικά λάθη βαθμολογούνται με 0 μονάδες.","fill","Ανάγνωση και γραφή αριθμών με μηδέν στη θέση των δεκάδων",null],[1,"Γράψε τον αριθμό «οκτακόσια πενήντα» με ψηφία: ______","850",[],"«Οκτακόσια» σημαίνει 8 στη θέση των εκατοντάδων, «πενήντα» σημαίνει 5 στη θέση των δεκάδων και το 0 μπαίνει στη θέση των μονάδων, δίνοντας 850. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για την ακριβή σωστή απάντηση.","fill","Μηδέν στο τέλος ως ψηφίο κράτησης θέσης",null],[1,"Στον αριθμό 839: (α) το ψηφίο «3» βρίσκεται στη θέση των ______· (β) το ψηφίο «8» αντιπροσωπεύει το ______.","(α) δεκάδων· (β) 800",[],"Από δεξιά προς τα αριστερά, οι θέσεις είναι μονάδες, δεκάδες και εκατοντάδες. Το «3» βρίσκεται στη θέση των δεκάδων· το «8» βρίσκεται στη θέση των εκατοντάδων, άρα η αξία του είναι 800. | Κανόνας βαθμολόγησης: Τα (α) και (β) έχουν ίσους βαθμούς· αν γραφτεί «εκατοντάδες» αντί για «800» στο (β), βαθμολογείται με 0 μονάδες.","fill","Σύγχυση μεταξύ ονομασίας θέσης και αξίας θέσης ψηφίου",null],[1,"Συμπλήρωσε τα κενά με τους κατάλληλους αριθμούς: 574 = 70 + ______ + ______","500, 4 (με οποιαδήποτε σειρά)",[],"Ο αριθμός 574 αποτελείται από 500, 70 και 4. Εφόσον το 70 δίνεται ήδη, τα υπόλοιπα μέρη είναι 500 και 4. | Κανόνας βαθμολόγησης: Και τα δύο κενά πρέπει να είναι σωστά για να βαθμολογηθεί· οι δύο απαντήσεις μπορούν να δοθούν με οποιαδήποτε σειρά.","fill","Αναπτυγμένη μορφή αριθμού σε ανακατεμένη σειρά",null],[1,"Ταξινόμησε τους παρακάτω αριθμούς από τον μεγαλύτερο στον μικρότερο: 472, 742, 427, 724 (πρέπει να είναι όλοι σωστοί για να βαθμολογηθεί)","742 > 724 > 472 > 427",[],"Σύγκρινε πρώτα τα ψηφία των εκατοντάδων (7 > 4) και μετά τα ψηφία των δεκάδων (742 > 724· 472 > 427). | Κανόνας βαθμολόγησης: Πρέπει να ταξινομηθούν πλήρως από τον μεγαλύτερο στον μικρότερο· οποιοσδήποτε λάθος αριθμός ή αντίστροφη σειρά βαθμολογείται με 0 μονάδες.","fill","Ταξινόμηση όλα ή τίποτα",null],[1,"Συμπλήρωσε τα κενά σύμφωνα με το μοτίβο: (α) 350, 400, ______, 500, ______· (β) 900, ______, 700, ______, 500","(α) 450, 550· (β) 800, 600",[],"(α) Μέτρησε προς τα εμπρός προσθέτοντας 50 κάθε φορά· (β) Μέτρησε προς τα πίσω αφαιρώντας 100 κάθε φορά. | Κανόνας βαθμολόγησης: 1 μονάδα για κάθε κενό.","fill","Ανάμειξη μέτρησης προς τα εμπρός και προς τα πίσω",null],[1,"Ποιος είναι ο μεγαλύτερος τριψήφιος άρτιος αριθμός;","998",["900","990","999"],"Ο μεγαλύτερος τριψήφιος αριθμός είναι ο 999 (περιττός). Αφαιρώντας 1 προκύπτει ο μεγαλύτερος τριψήφιος άρτιος αριθμός, ο 998. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για την επιλογή του 998.","mc","Έννοια μεγαλύτερου/μικρότερου άρτιου και περιττού αριθμού",null],[2,"Χρησιμοποίησε τις κάρτες αριθμών «0, 4, 7» για να σχηματίσεις τον μικρότερο τριψήφιο περιττό αριθμό: ______","407",[],"Το 0 δεν μπορεί να μπει στη θέση των εκατοντάδων, και ένας περιττός αριθμός πρέπει να έχει περιττό ψηφίο στη θέση των μονάδων (μόνο το 7 είναι περιττό). Άρα βάλε το 4 στις εκατοντάδες, το 0 στις δεκάδες και το 7 στις μονάδες για να σχηματίσεις το 407. | Κανόνας βαθμολόγησης: Οι απαντήσεις «047» ή «470» βαθμολογούνται με 0 μονάδες.","fill","Το μηδέν δεν μπορεί να μπει στις εκατοντάδες· περιορισμός άρτιου/περιττού",null],[1,"Κοίταξε τον άβακα:\n(α) Γράψε τον αριθμό που δείχνει ο άβακας ολογράφως: ______· (β) Το ψηφίο στη θέση των δεκάδων είναι ______, το οποίο αντιπροσωπεύει ______.","(α) εξακόσια πέντε· (β) 0, 0",[],"Υπάρχουν 6 χάντρες στη στήλη των εκατοντάδων, 0 χάντρες στη στήλη των δεκάδων και 5 χάντρες στη στήλη των μονάδων, άρα ο αριθμός είναι 605, που διαβάζεται «εξακόσια πέντε». | Κανόνας βαθμολόγησης: (α) Πρέπει να γραφτεί ολογράφως· (β) και τα δύο κενά πρέπει να είναι σωστά για να βαθμολογηθεί.","fill","Κενή ράβδος δεκάδων με μηδέν κράτησης θέσης",{"kind":"abacus_3col","columns":["Ε","Δ","Μ"],"beads":[6,0,5]}],[3,"Πρόσθεσε 2 ακόμη χάντρες στον άβακα (που τώρα δείχνει 524) ώστε να σχηματίσεις τον μεγαλύτερο δυνατό τριψήφιο περιττό αριθμό. Αυτός ο αριθμός είναι ______.","625",[],"Για να γίνει ο αριθμός όσο το δυνατόν μεγαλύτερος, βάλε χάντρες πρώτα στη θέση των εκατοντάδων. Όμως το ψηφίο των μονάδων είναι τώρα 4 (άρτιο), οπότε πρέπει να προσθέσουμε 1 χάντρα στις μονάδες για να γίνει 5 (περιττό) και να προσθέσουμε την 1 χάντρα που απομένει στις εκατοντάδες για να γίνει 6, δίνοντας 625. | Κανόνας βαθμολόγησης: Η απάντηση 724 (αγνοώντας τη συνθήκη του περιττού αριθμού) βαθμολογείται με 0 μονάδες.","fill","Προσθήκη χαντρών σε άβακα για τον μεγαλύτερο περιττό αριθμό",{"kind":"abacus_3col","columns":["Ε","Δ","Μ"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"Μονάδες: 7 + 6 = 13 (κρατούμενο 1)· Δεκάδες: 8 + 5 + 1 = 14 (κρατούμενο 1)· Εκατοντάδες: 4 + 3 + 1 = 8, δίνοντας 843. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση.","fill","Διαδοχικά κρατούμενα",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463· 463 + 347 = 810. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση.","fill","Επαναλαμβανόμενη πρόσθεση τριών τριψήφιων αριθμών",null],[1,"82 - 37 = ?","45",[],"Στη θέση των μονάδων, το 2 είναι μικρότερο από το 7, οπότε δανειζόμαστε 1 δεκάδα από τις δεκάδες: 12 - 7 = 5· στις δεκάδες, 7 - 3 = 4, δίνοντας 45. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση.","fill","Αφαίρεση με δανεισμό",null],[1,"91 - 36 - 28 = ?","27",[],"Υπολόγισε από αριστερά προς τα δεξιά: 91 - 36 = 55· 55 - 28 = 27. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση· οι μαθητές συχνά υπολογίζουν κατά λάθος πρώτα το 36 - 28.","fill","Διαδοχική αφαίρεση διψήφιων αριθμών",null],[2,"348 + □ = 523, □ = ______","175",[],"Αφαίρεσε τον γνωστό προσθετέο από το άθροισμα: 523 - 348 = 175. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση.","fill","Εύρεση άγνωστου προσθετέου",null],[2,"Ποια από τις παρακάτω παραστάσεις είναι η πιο κατάλληλη για να εκτιμήσουμε το αποτέλεσμα του 289 + 412;","300 + 400",["200 + 400","300 + 500","200 + 500"],"Το 289 είναι πιο κοντά στο 300 και το 412 είναι πιο κοντά στο 400, άρα το 300 + 400 είναι η πιο κατάλληλη εκτίμηση. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για την επιλογή του 300 + 400.","mc","Στρογγυλοποίηση στην πλησιέστερη εκατοντάδα για εκτίμηση",null],[3,"Συμπλήρωσε τα ψηφία που λείπουν στην κάθετη πρόσθεση ώστε ο υπολογισμός να είναι σωστός: 2□7 + △68 = 645. Τότε □ = ______, △ = ______.","□ = 7, △ = 3",[],"Μονάδες: 7 + 8 = 15 (γράφουμε 5, κρατούμενο 1)· Δεκάδες: το □ + 6 + 1 λήγει σε 4, άρα □ = 7 (κρατούμενο 1)· Εκατοντάδες: 2 + △ + 1 = 6, άρα △ = 3. Έλεγχος: 277 + 368 = 645. | Κανόνας βαθμολόγησης: Και τα δύο κενά πρέπει να είναι σωστά για πλήρη βαθμολογία· συνηθισμένο λάθος είναι να ξεχνάμε να προσθέσουμε το κρατούμενο 1 από τις μονάδες.","fill","Αντίστροφη επίλυση σε κάθετη πρόσθεση με κρατούμενο",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"Ένα αρτοποιείο πούλησε 368 ταρτάκια αυγού χθες και 275 ταρτάκια αυγού σήμερα. Πόσα ταρτάκια αυγού πουλήθηκαν συνολικά τις δύο ημέρες;","643 ταρτάκια αυγού",[],"Συνολικός αριθμός ταρτακίων αυγού που πουλήθηκαν τις δύο ημέρες:\n368 + 275 = 643 (ταρτάκια αυγού)\nΑπάντηση: Πουλήθηκαν συνολικά 643 ταρτάκια αυγού τις δύο ημέρες. | Κανόνας βαθμολόγησης: Οριζόντια πράξη 1,5 μονάδα, απάντηση 1 μονάδα, διατύπωση και μονάδα μέτρησης 0,5 μονάδες· λανθασμένη οριζόντια πράξη βαθμολογείται με 0 μονάδες για όλο το πρόβλημα.","word","Κανόνας βαθμολόγησης προβλήματος",null],[1,"Ένα ανθοπωλείο είχε αρχικά 94 τουλίπες. Πουλήθηκαν 28 τουλίπες το πρωί και 37 τουλίπες το απόγευμα. Πόσες τουλίπες έμειναν στο ανθοπωλείο;","29 τουλίπες",[],"Αριθμός τουλιπών που έμειναν:\n94 - 28 - 37 = 29 (τουλίπες)\nΑπάντηση: Έμειναν 29 τουλίπες στο ανθοπωλείο. | Κανόνας βαθμολόγησης: Αποδίδονται μονάδες για σωστή οριζόντια πράξη· γίνεται επίσης δεκτή η εύρεση του συνόλου που πουλήθηκε πρώτα και μετά η αφαίρεση.","word","Εύρεση υπολοίπου έπειτα από δύο πωλήσεις",null],[2,"Σε ένα καλάθι φρούτων υπάρχουν 24 μπισκότα, 38 φράουλες και 126 σταφύλια. Πόσα φρούτα υπάρχουν συνολικά στο καλάθι;","164 φρούτα",[],"Τα μπισκότα δεν είναι φρούτα, άρα το 24 είναι περιττή πληροφορία.\nΣυνολικά φρούτα: 38 + 126 = 164 (φρούτα)\nΑπάντηση: Υπάρχουν συνολικά 164 φρούτα στο καλάθι. | Κανόνας βαθμολόγησης: Αν συμπεριληφθούν τα 24 μπισκότα, η οριζόντια πράξη είναι λανθασμένη και βαθμολογείται με 0 μονάδες για όλη την ερώτηση!","word","Περιττή πληροφορία-παγίδα: φιλτράρισμα κατηγορίας",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"Υπολόγισε από αριστερά προς τα δεξιά: 420 - 38 = 382· 382 + 75 = 457. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση· οι μαθητές συχνά υπολογίζουν κατά λάθος πρώτα το 38 + 75.","fill","Μεικτή πρόσθεση και αφαίρεση από αριστερά προς τα δεξιά",null],[2,"84 - □ = 39, □ = ______","45",[],"Αφαιρετέος = Μειωτέος - Διαφορά = 84 - 39 = 45. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση· οι μαθητές συχνά προσθέτουν κατά λάθος τους δύο αριθμούς.","fill","Εύρεση άγνωστου αφαιρετέου",null],[2,"Ένα κατάστημα μοντελισμού πούλησε 178 κουτιά τουβλάκια κατασκευών χθες, τα οποία ήταν 36 κουτιά λιγότερα από σήμερα. Πόσα κουτιά τουβλάκια κατασκευών πουλήθηκαν σήμερα;","214 κουτιά",[],"Χθες ήταν λιγότερα από σήμερα, πράγμα που σημαίνει ότι σήμερα ήταν περισσότερα από χθες, οπότε χρησιμοποιούμε πρόσθεση.\nΑριθμός κουτιών που πουλήθηκαν σήμερα:\n178 + 36 = 214 (κουτιά)\nΑπάντηση: Σήμερα πουλήθηκαν 214 κουτιά τουβλάκια κατασκευών. | Κανόνας βαθμολόγησης: Λανθασμένη οριζόντια πράξη (178 - 36) βαθμολογείται με 0 μονάδες για όλη την ερώτηση!","word","Αντίστροφη σύγκριση",null],[2,"Αφού η Γουίνγκ Σι ξόδεψε $245 για ένα ζευγάρι αθλητικά παπούτσια, της έμειναν $168. Πόσα χρήματα είχε αρχικά η Γουίνγκ Σι;","$413",[],"Αρχικό ποσό = Ποσό που ξοδεύτηκε + Ποσό που έμεινε.\nΠοσό που είχε αρχικά η Γουίνγκ Σι:\n245 + 168 = 413 (δολάρια)\nΑπάντηση: Η Γουίνγκ Σι είχε αρχικά $413. | Κανόνας βαθμολόγησης: Η εγγραφή 245 - 168 στην οριζόντια πράξη βαθμολογείται με 0 μονάδες για όλη την ερώτηση.","word","Αντίστροφη πορεία για την εύρεση του αρχικού ποσού",null],[2,"Ο ξάδερφος αγόρασε 45 αυγά. Αφού χρησιμοποίησε δύο ντουζίνες αυγά για να φτιάξει πουτίγκες, πόσα αυγά έμειναν;","21 αυγά",[],"Μία ντουζίνα = 12 αυγά, άρα δύο ντουζίνες = 24 αυγά.\nΑριθμός αυγών που έμειναν: 45 - 24 = 21 (αυγά)\nΑπάντηση: Έμειναν 21 αυγά. | Κανόνας βαθμολόγησης: Αν οι δύο ντουζίνες θεωρηθούν 2 ή 20, η οριζόντια πράξη είναι λάθος και βαθμολογείται με 0 μονάδες.","word","Κρυμμένη ποσότητα: μισή ντουζίνα / δύο ντουζίνες",null],[3,"Αν ★ + ★ = 16 και ★ + ▲ = 15, τότε ▲ = ?","7",["6","8","9"],"Από το ★ + ★ = 16 βρίσκουμε ★ = 8. Αντικαθιστώντας στο 8 + ▲ = 15 προκύπτει ▲ = 7. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για την επιλογή του 7.","mc","Εικονιστική αλγεβρική σκέψη",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"Από την προπαίδεια του 8: 8 × 7 = 56. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση.","fill","Ευχέρεια στην προπαίδεια",null],[1,"9 × 0 = ______· αν 100 × □ = 0, τότε □ = ______.","0· 0",[],"Κάθε αριθμός πολλαπλασιασμένος με το 0 ισούται με 0· το 100 επί 0 ισούται με 0. | Κανόνας βαθμολόγησης: 1 μονάδα για κάθε κενό· οι μαθητές συχνά απαντούν κατά λάθος 9 ή 1.","fill","Ο πολλαπλασιασμός οποιουδήποτε αριθμού με το 0 δίνει 0",null],[1,"(α) 6 × □ = 48· (β) □ × 9 = 63","(α) 8· (β) 7",[],"(α) 6 × 8 = 48, άρα συμπλήρωσε 8· (β) 7 × 9 = 63, άρα συμπλήρωσε 7. | Κανόνας βαθμολόγησης: 1 μονάδα για κάθε κενό.","fill","Αντίστροφη προπαίδεια",null],[1,"Ποια από τις παρακάτω παραστάσεις έχει το ίδιο αποτέλεσμα με το 7 × 4;","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 σημαίνει πρόσθεση του 7 τέσσερις φορές, δηλαδή 7 + 7 + 7 + 7 = 28. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για την επιλογή του 7 + 7 + 7 + 7.","mc","Μετατροπή μεταξύ επαναλαμβανόμενης πρόσθεσης και πολλαπλασιασμού",null],[1,"Συμπλήρωσε το κενό με τον κατάλληλο αριθμό: 9 × 4 = 4 × □, □ = ______.","9",[],"Με την αντιμεταθετική ιδιότητα του πολλαπλασιασμού, 9 × 4 = 4 × 9 = 36, άρα συμπλήρωσε 9. | Κανόνας βαθμολόγησης: Η απάντηση 36 (το γινόμενο αντί για τον παράγοντα) βαθμολογείται με 0 μονάδες.","fill","Αντιμεταθετική ιδιότητα του πολλαπλασιασμού",null],[1,"Κοίταξε την εικόνα και συμπλήρωσε τα κενά:\n(α) ______ ομάδες των ______· (β) Πολλαπλασιασμός: ______ × ______ = ______ αστέρια.","(α) 5 ομάδες των 6· (β) 6 × 5 = 30 αστέρια (το 5 × 6 γίνεται επίσης δεκτό)",[],"Υπάρχουν 6 αστέρια σε κάθε πιάτο και 5 πιάτα συνολικά, δηλαδή 5 ομάδες των 6: 6 × 5 = 30 αστέρια. | Κανόνας βαθμολόγησης: Όλα τα κενά πρέπει να είναι σωστά για να βαθμολογηθεί.","fill","Έννοια στοιχείων ανά ομάδα × αριθμός ομάδων",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"Συμπλήρωσε τα κενά με δύο κατάλληλους αριθμούς (δεν μπορεί να είναι 0): 8 × ______ = 4 × ______","π.χ. 1 και 2 (ή 2 και 4, 3 και 6, 4 και 8 κ.λπ., όπου ο δεύτερος αριθμός είναι διπλάσιος του πρώτου)",[],"Αφού το 8 είναι διπλάσιο του 4, όταν ο αριστερός παράγοντας είναι k, ο δεξιός παράγοντας πρέπει να είναι 2k (π.χ. 8 × 3 = 4 × 6 = 24). | Κανόνας βαθμολόγησης: Αποδίδονται μονάδες για οποιοδήποτε μη μηδενικό ζεύγος που κάνει τα δύο μέλη ίσα.","fill","Ισοδυναμία διπλασιασμού και υποδιπλασιασμού",null],[1,"Κάθε κουτί με χρωματιστές κηρομπογιές έχει 50 κηρομπογιές. Η βιβλιοθήκη αγόρασε 6 κουτιά. Υπάρχουν ______ ομάδες των 50, δηλαδή ______ κηρομπογιές συνολικά.","6· 300",[],"6 κουτιά σημαίνει 6 ομάδες των 50· 50 × 6 = 300 κηρομπογιές. | Κανόνας βαθμολόγησης: 1 μονάδα για κάθε κενό.","fill","Πολλαπλάσια του 50 και του 100",null],[2,"Ένα βιβλίο επιστημονικών ιστοριών έχει 135 σελίδες. Ένα βιβλίο αστυνομικών ιστοριών έχει 48 σελίδες περισσότερες από το βιβλίο επιστημονικών ιστοριών. Πόσες σελίδες έχουν συνολικά τα δύο βιβλία;","318 σελίδες",[],"Βρες πρώτα τον αριθμό σελίδων του βιβλίου αστυνομικών ιστοριών: 135 + 48 = 183 (σελίδες)\nΣυνολικές σελίδες των δύο βιβλίων: 135 + 183 = 318 (σελίδες)\n(Ή οριζόντια πράξη: 135 + 48 + 135 = 318)\nΑπάντηση: Τα δύο βιβλία έχουν συνολικά 318 σελίδες. | Κανόνας βαθμολόγησης: Οι μαθητές πολύ συχνά ξεχνούν να προσθέσουν το πρώτο βιβλίο (απαντώντας μόνο 183 σελίδες), χάνοντας τις μονάδες της οριζόντιας πράξης ή παίρνοντας μόνο μερικές μονάδες βημάτων.","word","Σύγκριση και έπειτα άθροισμα σε δύο βήματα",null],[2,"Ο Τσουν Χέι και 5 συμμαθητές του αγοράζουν ο καθένας από ένα κουτάκι χυμό που κοστίζει $8. Πρέπει να πληρώσουν συνολικά $______.","48",[],"Ο Τσουν Χέι συν 5 συμμαθητές κάνουν 1 + 5 = 6 άτομα συνολικά· $8 × 6 = $48. | Κανόνας βαθμολόγησης: Η απάντηση 40 (ξεχνώντας να μετρηθεί ο ίδιος ο Τσουν Χέι) βαθμολογείται με 0 μονάδες.","fill","Κρυμμένη ποσότητα: ο πρωταγωνιστής και N φίλοι",null],[2,"Η Λοκ Γι εξασκείται σε 6 κομμάτια πιάνου κάθε μέρα. Πόσα κομμάτια εξασκείται σε μία εβδομάδα;","42 κομμάτια",[],"Μία εβδομάδα έχει 7 ημέρες.\nΑριθμός κομματιών που εξασκείται σε μία εβδομάδα: 6 × 7 = 42 (κομμάτια)\nΑπάντηση: Εξασκείται σε 42 κομμάτια σε μία εβδομάδα. | Κανόνας βαθμολόγησης: Οριζόντια πράξη 6 × 7 = 42 (κομμάτια), με πλήρη πρόταση απάντησης και μονάδα.","word","Κρυμμένη ποσότητα: μία εβδομάδα",null],[2,"Ένα κουτί με ρολάκια αυγού περιέχει 8 ρολάκια αυγού και κοστίζει $15. Ο μπαμπάς αγόρασε 4 κουτιά. Πόσα ρολάκια αυγού αγόρασε συνολικά;","32 ρολάκια αυγού",[],"Η ερώτηση ζητά «πόσα ρολάκια αυγού», άρα η τιμή $15 είναι περιττή πληροφορία.\nΣυνολικά ρολάκια αυγού που αγόρασε: 8 × 4 = 32 (ρολάκια αυγού)\nΑπάντηση: Αγόρασε συνολικά 32 ρολάκια αυγού. | Κανόνας βαθμολόγησης: Ο λανθασμένος υπολογισμός 15 × 4 βαθμολογείται με 0 μονάδες για όλη την ερώτηση.","word","Περιττή πληροφορία-παγίδα: τιμή έναντι ποσότητας",null],[3,"Κατά μήκος ενός μονοπατιού σε πάρκο υπάρχει μια σειρά από 9 φανοστάτες, με 5 μέτρα απόσταση ανάμεσα σε κάθε δύο γειτονικούς φανοστάτες. Η απόσταση από τον 1ο φανοστάτη έως τον 9ο φανοστάτη είναι ______ μέτρα.","40",[],"Υπάρχουν 9 - 1 = 8 διαστήματα ανάμεσα σε 9 φανοστάτες· 5 × 8 = 40 μέτρα. | Κανόνας βαθμολόγησης: Το πιο συνηθισμένο λάθος είναι ο υπολογισμός 5 × 9 = 45 μέτρα (0 μονάδες).","fill","Πρόβλημα διαστημάτων φύτευσης (N - 1)",null]],"MATH-P2-11-NOTES":[[2,"Ο 8χρονος Τζι Λονγκ επισκέπτεται ένα ενυδρείο με τον μπαμπά και τη μαμά του. Ένα εισιτήριο ενηλίκων κοστίζει $295 και ένα παιδικό εισιτήριο κοστίζει $160. Πόσα πρέπει να πληρώσει συνολικά η οικογένεια του Τζι Λονγκ για τα εισιτήρια;","$750",[],"Το «8χρονος» μας λέει μόνο ότι ο Τζι Λονγκ χρειάζεται παιδικό εισιτήριο· ο μπαμπάς και η μαμά είναι 2 ενήλικες.\nΣυνολικό ποσό πληρωμής: 295 + 295 + 160 = 750 (δολάρια)\nΑπάντηση: Η οικογένεια του Τζι Λονγκ πρέπει να πληρώσει συνολικά $750 για τα εισιτήρια. | Κανόνας βαθμολόγησης: Συνηθισμένα λάθη είναι να προστεθεί μόνο 1 εισιτήριο ενηλίκων (295 + 160) ή να προστεθεί κατά λάθος το 8.","word","Κρυμμένη ποσότητα: μέλη οικογένειας· περιττή πληροφορία: ηλικία",null],[3,"Ένα ψωμάκι ανανά κοστίζει $6. Υπάρχει τώρα προσφορά «Αγοράζεις 5, Παίρνεις 1 Δωρεάν». Ο μεγαλύτερος αδερφός θέλει να αγοράσει 6 ψωμάκια ανανά. Χρειάζεται να πληρώσει μόνο $______.","30",[],"Αγοράζοντας 5 ψωμάκια παίρνει 1 δωρεάν ψωμάκι (6 ψωμάκια συνολικά), άρα χρειάζεται να πληρώσει μόνο για 5 ψωμάκια: $6 × 5 = $30. | Κανόνας βαθμολόγησης: Η απάντηση 36 βαθμολογείται με 0 μονάδες.","fill","Λογική προσφοράς «Αγοράζεις N, Παίρνεις 1 Δωρεάν»",null],[1,"Τα $24.60 ισούνται με ______ δολάρια και ______ κέρματα των 10 σεντ.","24, 6",[],"Ο αριθμός πριν από την υποδιαστολή είναι 24 δολάρια και το πρώτο ψηφίο μετά την υποδιαστολή (.60 = 60 σεντ) ισούται με 6 κέρματα των 10 σεντ. | Κανόνας βαθμολόγησης: Αν γραφτεί 60 αντί για 6 για τα κέρματα των 10 σεντ, βαθμολογείται με 0 μονάδες.","fill","Μετατροπή δεκαδικής ετικέτας τιμής σε δολάρια και μονάδες των 10 σεντ",null],[1,"Ένα κουτί γάλα κοστίζει $20. Η Σίου Κι πληρώνει χρησιμοποιώντας μόνο κέρματα των $5. Πρέπει να δώσει ______ κέρματα των $5.","4",[],"5 × 4 = 20, άρα πρέπει να δώσει 4 κέρματα των $5. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση.","fill","Μέτρηση απαιτούμενων κερμάτων",null],[1,"Το φρέσκο γάλα κοστίζει $14 το κουτί και ένα σάντουιτς κοστίζει $19 το ένα. Η μαμά πληρώνει $50 για να αγοράσει ένα κουτί φρέσκο γάλα και ένα σάντουιτς. Πόσα ρέστα πρέπει να πάρει;","$17",[],"Ρέστα που πρέπει να πάρει:\n50 - 14 - 19 = 17 (δολάρια)\nΑπάντηση: Πρέπει να πάρει $17 ρέστα. | Κανόνας βαθμολόγησης: Πρέπει να αναφέρει «ρέστα»· η οριζόντια πράξη πρέπει να είναι σωστή για να βαθμολογηθεί.","word","Διαδοχική αφαίρεση δύο βημάτων για ρέστα",null],[2,"Ένα σακίδιο κοστίζει $288, ένα παγούρι κοστίζει $165 και ένα φαγητοδοχείο κοστίζει $215. Ο Τζι Χιν έχει $400. Ποια δύο είδη μπορεί να αγοράσει ταυτόχρονα;","Παγούρι και φαγητοδοχείο",[],"Έλεγξε κάθε ζευγάρι: σακίδιο + παγούρι = $453 (υπερβαίνει τα $400)· σακίδιο + φαγητοδοχείο = $503 (υπερβαίνει τα $400)· παγούρι + φαγητοδοχείο = $165 + $215 = $380 (≤ $400). | Κανόνας βαθμολόγησης: Και τα δύο είδη πρέπει να είναι σωστά για να βαθμολογηθεί.","fill","Έλεγχος συνδυασμών εντός προϋπολογισμού",null]],"MATH-P2-08-METER":[[2,"Συμπλήρωσε τα κενά χρησιμοποιώντας απλές ή σύνθετες μονάδες: (α) 4 m 7 cm = ______ cm· (β) 325 cm = ______ m ______ cm.","(α) 407· (β) 3, 25",[],"1 m = 100 cm. (α) 400 + 7 = 407 cm· (β) 325 = 300 + 25 = 3 m 25 cm. | Κανόνας βαθμολόγησης: Στο (α), οι μαθητές γράφουν πολύ εύκολα 47 cm (ξεχνώντας το μηδέν κράτησης θέσης)· όλα τα μέρη κάθε υποερωτήματος πρέπει να είναι σωστά.","fill","Μετατροπή μεικτών μονάδων με μηδέν κράτησης θέσης",null],[1,"Συμπλήρωσε τα κενά με τις κατάλληλες μονάδες μήκους (cm / m): (α) Η πόρτα της τάξης έχει ύψος περίπου 210 ______· (β) Ένα κανονικό γήπεδο μπάσκετ έχει μήκος περίπου 28 ______.","(α) cm· (β) m",[],"Μια πόρτα έχει ύψος περίπου 2 m, δηλαδή περίπου 210 cm (τα 210 m θα ήταν υπερβολικά ψηλά)· ένα γήπεδο μπάσκετ έχει μήκος περίπου 28 m. | Κανόνας βαθμολόγησης: 1 μονάδα για κάθε κενό· πρέπει να χρησιμοποιηθούν οι τυπικές μετρικές μονάδες (εκατοστά / μέτρα).","fill","Αίσθηση μήκους στην καθημερινή ζωή (εκατοστά έναντι μέτρων)",null],[1,"Ποιο από τα παρακάτω όργανα μέτρησης είναι το πιο κατάλληλο για τη μέτρηση του μήκους ενός στίβου τρεξίματος σε σχολική αυλή;","Τροχός μέτρησης",["Χάρακας εκατοστών","Χάρακας ενός μέτρου","Μεζούρα"],"Ένας στίβος τρεξίματος σε σχολική αυλή είναι μακρύς και έχει στροφές, οπότε ο τροχός μέτρησης είναι το πιο κατάλληλο όργανο για να τον μετρήσουμε. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για την επιλογή Τροχός μέτρησης.","mc","Επιλογή κατάλληλου οργάνου μέτρησης",null],[2,"Παρατήρησε προσεκτικά το διάγραμμα του χάρακα:\n(α) Ο μαρκαδόρος έχει μήκος ______ cm· (β) Ο συνδετήρας είναι ______ cm πιο κοντός από τον μαρκαδόρο.","(α) 9· (β) 5",[],"Ο μαρκαδόρος ξεκινά από τα 2 cm αντί για τα 0 cm, άρα το μήκος του είναι 11 - 2 = 9 cm· η διαφορά είναι 9 - 4 = 5 cm. | Κανόνας βαθμολόγησης: Η άμεση ανάγνωση της τελικής ένδειξης 11 cm για το (α) βαθμολογείται με 0 μονάδες.","fill","Μέτρηση από ένδειξη διάφορη του μηδενός σε χάρακα",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"Μαρκαδόρος","startCm":2,"endCm":11},{"name":"Συνδετήρας","startCm":0,"endCm":4}]}],[1,"Το ένα πόδι του Μινγκ Χιν έχει μήκος περίπου 18 cm. Μετρά το μήκος μιας παπουτσοθήκης με τα πόδια του και είναι ακριβώς 5 μήκη ποδιού. Η παπουτσοθήκη έχει μήκος περίπου ______ cm.","90",[],"18 × 5 = 90 (ή 18 + 18 + 18 + 18 + 18 = 90) cm. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση.","fill","Εκτίμηση μήκους με χρήση αυθαίρετης μονάδας",null],[1,"Ταξινόμησε τα παρακάτω αντικείμενα από το πιο παχύ στο πιο λεπτό με βάση το πραγματικό τους πάχος (γράψε τα γράμματα· πρέπει να είναι όλα σωστά για να βαθμολογηθεί):\nA. Κουτί με χαρτομάντιλα  B. Κάρτα Octopus  C. Βιβλίο Μαθηματικών","A > C > B",[],"Ένα κουτί με χαρτομάντιλα είναι το πιο παχύ, ακολουθεί ένα βιβλίο Μαθηματικών και μια κάρτα Octopus είναι η πιο λεπτή. | Κανόνας βαθμολόγησης: Πρέπει να είναι όλα σωστά για να βαθμολογηθεί.","fill","Ταξινόμηση πάχους αντικειμένων καθημερινής ζωής· όλα ή τίποτα",null]],"MATH-P2-09-TIME3":[[1,"Γράψε την ώρα που δείχνει το ρολόι:\n______ : ______ (σε ώρες και λεπτά)","4:48 (4 ώρες και 48 λεπτά)",[],"Ο ωροδείκτης έχει περάσει το 4 αλλά δεν έχει φτάσει στο 5, άρα η ώρα είναι 4· ο λεπτοδείκτης βρίσκεται 3 μικρές υποδιαιρέσεις μετά το 9 (45 λεπτά), δηλαδή 48 λεπτά. | Κανόνας βαθμολόγησης: Οι μαθητές πολύ εύκολα το διαβάζουν λανθασμένα ως 5:48 (0 μονάδες για όλη την ερώτηση).","fill","Λανθασμένη ανάγνωση της επόμενης ώρας όταν ο λεπτοδείκτης πλησιάζει το 12",{"kind":"analog_clock","hour":4,"minute":48}],[1,"Η Σι Γουίνγκ ξεκίνησε να τρώει πρωινό στις 7:16 π.μ. και τελείωσε στις 7:49 π.μ. Ξόδεψε ______ λεπτά τρώγοντας πρωινό.","33",[],"49 - 16 = 33 λεπτά. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση.","fill","Χρονικό διάστημα εντός της ίδιας ώρας",null],[1,"1 ώρα και 35 λεπτά ισούνται συνολικά με ______ λεπτά.","95",[],"1 ώρα = 60 λεπτά· 60 + 35 = 95 λεπτά. | Κανόνας βαθμολόγησης: Η λανθασμένη χρήση βάσης 100 και η απάντηση 135 λεπτά βαθμολογείται με 0 μονάδες.","fill","Μετατροπή ωρών σε λεπτά (σύστημα βάσης 60)",null]],"MATH-P2-10-AMPM":[[2,"Μια συναυλία ξεκινά στις `11:25 π.μ.` και διαρκεί 1 ώρα και 45 λεπτά. Η συναυλία τελειώνει στις ______ (συμπερίλαβε π.μ. ή μ.μ.).","1:10 μ.μ.",[],"25 λεπτά + 45 λεπτά = 70 λεπτά = 1 ώρα και 10 λεπτά· 11:00 π.μ. + 1 ώρα + 1 ώρα και 10 λεπτά = 1:10 μ.μ. | Κανόνας βαθμολόγησης: Όλα τα μέρη πρέπει να είναι σωστά· αν ξεχαστεί η αλλαγή από π.μ. σε μ.μ. χάνονται μονάδες ή βαθμολογείται με 0.","fill","Πέρασμα από το μεσημέρι (π.μ. σε μ.μ.) και κρατούμενο σε βάση 60",null],[1,"(α) Το 2024 είναι δίσεκτο έτος. Υπάρχουν ______ ημέρες σε αυτό το έτος, ______ ημέρες τον Φεβρουάριο και το επόμενο δίσεκτο έτος είναι το ______.\n(β) Η πρώτη ημέρα της εβδομάδας είναι η ______· 12 ______ είναι το τέλος μιας ημέρας (συμπλήρωσε «το μεσημέρι» ή «τα μεσάνυχτα»).","(α) 366, 29, 2028· (β) Κυριακή, τα μεσάνυχτα",[],"Ένα δίσεκτο έτος έχει 366 ημέρες (29 ημέρες τον Φεβρουάριο) και συμβαίνει κάθε 4 χρόνια (2024 + 4 = 2028)· η πρώτη ημέρα της εβδομάδας είναι η Κυριακή· 12 τα μεσάνυχτα είναι το τέλος μιας ημέρας. | Κανόνας βαθμολόγησης: 1 μονάδα για κάθε κενό.","fill","Κοινό έτος, δίσεκτο έτος και ημερολογιακά δεδομένα",null],[2,"Το σχολείο διοργανώνει μια έκθεση βιβλίου διάρκειας 4 ημερών που ξεκινά στις 14 Μαΐου. Η τελευταία ημέρα της έκθεσης βιβλίου είναι ______.","17 Μαΐου",[],"Μετρώντας συμπεριληπτικά: 14, 15, 16 και 17 Μαΐου είναι 4 ημέρες (14 + 4 - 1 = 17). | Κανόνας βαθμολόγησης: Οι μαθητές απαντούν συχνότερα 18 Μαΐου (14 + 4), το οποίο βαθμολογείται με 0 μονάδες.","fill","Συμπεριληπτικό μέτρημα ημερών (πρόσθεση ημερών μείον 1)",null],[3,"Το Μουσείο Επιστημών είναι κλειστό για συντήρηση από τις 30 Ιουλίου έως τις 2 Αυγούστου. Το Μουσείο Επιστημών είναι κλειστό για ______ ημέρες συνολικά.","4",[],"Ο Ιούλιος είναι μήνας 31 ημερών, άρα οι ημερομηνίες που είναι κλειστό είναι 30 Ιουλίου, 31 Ιουλίου, 1 Αυγούστου και 2 Αυγούστου, δηλαδή 4 ημέρες συνολικά. | Κανόνας βαθμολόγησης: Θυμήσου ότι ο Ιούλιος έχει 31 ημέρες (αν θεωρηθεί ότι έχει 30 ημέρες χάνεται 1 ημέρα).","fill","Συμπεριληπτικό μέτρημα ημερών ανάμεσα σε δύο μήνες",null],[2,"Κοίταξε το ημερολόγιο για τον Μάιο 2026 (η 1η Μαΐου είναι Παρασκευή, και ο μήνας έχει 31 ημέρες):\n(α) Το δεύτερο Σάββατο αυτού του μήνα είναι ______·\n(β) Υπάρχουν ______ Παρασκευές τον Μάιο.","(α) 9 Μαΐου· (β) 5",[],"Η 1η Μαΐου είναι Παρασκευή, άρα τα Σάββατα είναι 2, 9, 16, 23 και 30 Μαΐου (το δεύτερο είναι 9 Μαΐου)· οι Παρασκευές είναι 1, 8, 15, 22 και 29 Μαΐου, δηλαδή 5 Παρασκευές συνολικά. | Κανόνας βαθμολόγησης: Κάθε υποερώτημα πρέπει να είναι εντελώς σωστό για να βαθμολογηθεί.","fill","Συλλογισμός ημερών εβδομάδας σε ημερολόγιο· όλα ή τίποτα",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"Κοίταξε προσεκτικά τα παρακάτω γράμματα: `H  O  P  T  S  B` (πρέπει να είναι όλα σωστά για να βαθμολογηθεί)\n(α) Γράμματα που σχηματίζονται μόνο από ευθείες γραμμές: ______· (β) Γράμματα που σχηματίζονται τόσο από ευθείες όσο και από καμπύλες γραμμές: ______.","(α) H, T· (β) P, B",[],"Τα H και T σχηματίζονται μόνο από ευθείες γραμμές· τα O και S σχηματίζονται μόνο από καμπύλες γραμμές· τα P και B περιέχουν τόσο ευθείες όσο και καμπύλες γραμμές. | Κανόνας βαθμολόγησης: Η παράλειψη ή η προσθήκη επιπλέον γράμματος σε ένα υποερώτημα βαθμολογείται με 0 μονάδες.","fill","Κατηγοριοποίηση όλα ή τίποτα",null],[1,"Γράψε όλα τα παρακάτω γράμματα που περιέχουν κάθετες ευθείες (πρέπει να είναι όλα σωστά για να βαθμολογηθεί): `A  E  L  N  H  S`","E, L, H",[],"Τα E, L και H περιέχουν όλα οριζόντιες και κατακόρυφες γραμμές που τέμνονται σε ορθή γωνία (κάθετες ευθείες)· τα A και N έχουν πλάγιες γραμμές που συναντιούνται, και το S είναι καμπύλο. | Κανόνας βαθμολόγησης: Πρέπει να είναι όλα σωστά για να βαθμολογηθεί.","fill","Αναγνώριση κάθετων ευθειών",null]],"MATH-P2-13-ANGLES":[[1,"Σύγκρινε τα μεγέθη των τριών παρακάτω γωνιών και ταξινόμησέ τες από τη μεγαλύτερη στη μικρότερη (γράψε τα γράμματα· πρέπει να είναι όλα σωστά για να βαθμολογηθεί):\n______ > ______ > ______","B > C > A",[],"Το μέγεθος μιας γωνίας εξαρτάται από το πόσο ανοίγουν οι δύο πλευρές της, όχι από το μήκος των πλευρών. Αμβλεία γωνία B (125°) > ορθή γωνία C (90°) > οξεία γωνία A (55°). | Κανόνας βαθμολόγησης: Πρέπει να είναι όλα σωστά για να βαθμολογηθεί· η οξεία γωνία έχει σχεδιαστεί σκόπιμα με μεγαλύτερες πλευρές για να ελεγχθεί η πραγματική κατανόηση της έννοιας.","fill","Το μέγεθος της γωνίας είναι ανεξάρτητο από το μήκος των πλευρών· όλα ή τίποτα",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"Κοίταξε το τετράπλευρο στο σχήμα:\nΑυτό το σχήμα έχει ______ ορθή/ορθές γωνία/-ες, ______ οξεία/οξείες γωνία/-ες και ______ αμβλεία/αμβλείες γωνία/-ες.","2, 1, 1",[],"Η πάνω αριστερά και η κάτω αριστερά γωνία είναι ορθές γωνίες (2), η πάνω δεξιά γωνία είναι αμβλεία γωνία (1) και η κάτω δεξιά γωνία είναι οξεία γωνία (1). | Κανόνας βαθμολόγησης: 1 μονάδα για κάθε κενό.","fill","Μέτρηση εσωτερικών γωνιών ανά είδος σε πολύγωνο",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"Σε ποια από τις παρακάτω ακριβείς ώρες σχηματίζουν οξεία γωνία ο ωροδείκτης και ο λεπτοδείκτης ενός ρολογιού;","2 η ώρα",["3 η ώρα","5 η ώρα","6 η ώρα"],"Στις 2 η ώρα, οι δείκτες απέχουν 2 μεγάλες υποδιαιρέσεις (60°, οξεία γωνία)· στις 3 η ώρα σχηματίζουν ορθή γωνία 90°· στις 5 η ώρα σχηματίζουν αμβλεία γωνία 150°· στις 6 η ώρα σχηματίζουν ευθεία γωνία 180°. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για την επιλογή 2 η ώρα.","mc","Οξείες, ορθές και αμβλείες γωνίες που σχηματίζονται από τους δείκτες ρολογιού",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"Μια πενταγωνική πυραμίδα έχει ______ έδρες συνολικά. Η βάση της είναι ένα ______ και όλες οι παράπλευρες έδρες της είναι ______.","6, πεντάγωνο, τρίγωνα",[],"Μια πυραμίδα με βάση n-γωνο έχει n + 1 έδρες (1 βάση n-γωνο + n τριγωνικές παράπλευρες έδρες), άρα μια πενταγωνική πυραμίδα έχει 6 έδρες. | Κανόνας βαθμολόγησης: 1 μονάδα για κάθε κενό.","fill","Αριθμός εδρών και σχήμα βάσης πυραμίδας",null],[1,"Ένα εξαγωνικό πρίσμα έχει ______ έδρες συνολικά. Και οι δύο βάσεις του είναι ______ και οι παράπλευρες έδρες του είναι ______.","8, εξάγωνα, ορθογώνια (ή τετράπλευρα)",[],"Ένα πρίσμα με βάση n-γωνο έχει n + 2 έδρες (2 βάσεις n-γωνα + n ορθογώνιες παράπλευρες έδρες), άρα ένα εξαγωνικό πρίσμα έχει 8 έδρες. | Κανόνας βαθμολόγησης: 1 μονάδα για κάθε κενό.","fill","Αριθμός εδρών και ιδιότητες βάσεων/παράπλευρων εδρών πρίσματος",null],[2,"Στο μάθημα των καλλιτεχνικών, υπάρχει 1 εξαγωνική κάρτα και 6 τριγωνικές κάρτες. Αν τις ενώσουμε ακριβώς μεταξύ τους, ποιο τρισδιάστατο στερεό σχηματίζουν; Μια ______.","εξαγωνική πυραμίδα",[],"1 εξάγωνο ως βάση και 6 τρίγωνα ως παράπλευρες έδρες σχηματίζουν μια εξαγωνική πυραμίδα. | Κανόνας βαθμολόγησης: Πρέπει να γραφτεί καθαρά «εξαγωνική πυραμίδα» (αν γραφτεί μόνο «πυραμίδα» δεν αποδίδεται πλήρης βαθμολογία).","fill","Αναγνώριση τρισδιάστατου στερεού από τα δισδιάστατα τμήματα των εδρών του",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"Ποιο από τα παρακάτω τρισδιάστατα στερεά έχει «μόνο καμπύλη επιφάνεια και καμία επίπεδη έδρα» και μπορεί να κυλήσει προς οποιαδήποτε κατεύθυνση;","Σφαίρα",["Κύλινδρος","Κώνος","Τριγωνικό πρίσμα"],"Ο κύλινδρος έχει 2 επίπεδες έδρες και 1 καμπύλη επιφάνεια· ο κώνος έχει 1 επίπεδη έδρα και 1 καμπύλη επιφάνεια· μόνο η σφαίρα έχει αποκλειστικά καμπύλη επιφάνεια. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για την επιλογή Σφαίρα.","mc","Καμπύλες επιφάνειες και ιδιότητες κύλισης τρισδιάστατων στερεών",null],[1,"Κοίταξε τα σχήματα και ταξινόμησέ τα (πρέπει να είναι όλα σωστά για να βαθμολογηθεί):\n(α) Τετράπλευρα: ______· (β) Πεντάγωνα: ______· (γ) Εξάγωνα: ______.","(α) B, E· (β) C· (γ) D",[],"Τόσο το τετράγωνο όσο και το ορθογώνιο έχουν 4 ευθείες πλευρές, άρα και τα δύο είναι τετράπλευρα (σύμφωνα με τον συμπεριληπτικό ορισμό). | Κανόνας βαθμολόγησης: Η παράλειψη του τετραγώνου B στο (α) βαθμολογείται με 0 μονάδες.","fill","Συμπεριληπτικός ορισμός συνόλου: το τετράγωνο είναι τετράπλευρο",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"Η Σαμ Γιου στέκεται κοιτώντας προς τα δυτικά. Η πλάτη της είναι στραμμένη προς τα ______.","ανατολικά",[],"Η ανατολή είναι αντίθετη στη δύση και ο νότος είναι αντίθετος στον βορρά· όταν κοιτάζει προς τα δυτικά, η πλάτη της βλέπει προς τα ανατολικά. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση.","fill","Αντίθετα σημεία του ορίζοντα",null],[2,"Ο Λονγκ Χιν κοιτάζει προς τα ανατολικά. Αφού στρίψει κατά ορθή γωνία προς τα δεξιά του, θα κοιτάζει προς τα ______.","νότια",[],"Η φορά των δεικτών του ρολογιού είναι βορράς → ανατολή → νότος → δύση. Κοιτάζοντας ανατολικά και στρίβοντας δεξιά (δεξιόστροφα) κατά 90° οδηγούμαστε προς τα νότια. | Κανόνας βαθμολόγησης: Αποδίδεται πλήρης βαθμολογία για τη σωστή απάντηση· οι μαθητές συχνά μπερδεύουν τη στροφή αριστερά με τη στροφή δεξιά.","fill","Σημείο του ορίζοντα έπειτα από στροφή τετάρτου κύκλου αριστερά/δεξιά",null],[2,"Κοίταξε τον χάρτη της γειτονιάς (ο βορράς είναι επάνω):\n[Επάνω σειρά: Βιβλιοθήκη, Πάρκο, Κολυμβητήριο | Μεσαία σειρά: Ταχυδρομείο, Κεντρική Πλατεία, Σχολείο | Κάτω σειρά: Αρτοποιείο, Σταθμός MTR, Σούπερ μάρκετ]\n(α) Το Σχολείο βρίσκεται ______ της Κεντρικής Πλατείας·\n(β) Η Κεντρική Πλατεία βρίσκεται ______ του Σταθμού MTR·\n(γ) Η Σίου Τσινγκ ξεκινά από το Αρτοποιείο, περπατά 1 τετράγωνο του πλέγματος ανατολικά και μετά 2 τετράγωνα του πλέγματος βόρεια. Φτάνει στο ______.","(α) ανατολικά· (β) βόρεια· (γ) Πάρκο",[],"(α) Παίρνοντας την Κεντρική Πλατεία ως σημείο αναφοράς, το Σχολείο είναι στα δεξιά, δηλαδή ανατολικά· (β) Παίρνοντας τον Σταθμό MTR ως σημείο αναφοράς, η Κεντρική Πλατεία είναι από πάνω του, δηλαδή βόρεια· (γ) Από το Αρτοποιείο, περπατώντας ανατολικά φτάνει στον Σταθμό MTR, και μετά περπατώντας 2 τετράγωνα βόρεια περνά την Κεντρική Πλατεία και φτάνει στο Πάρκο. | Κανόνας βαθμολόγησης: 1 μονάδα για κάθε υποερώτημα· στο (β), συνηθισμένο λάθος είναι η αντιστροφή του σημείου αναφοράς με απάντηση «νότια».","fill","Παγίδα αντεστραμμένου σημείου αναφοράς",{"kind":"grid_map_4dir","northArrow":"up","grid":[["Βιβλιοθήκη","Πάρκο","Κολυμβητήριο"],["Ταχυδρομείο","Κεντρική Πλατεία","Σχολείο"],["Αρτοποιείο","Σταθμός MTR","Σούπερ μάρκετ"]]}]],"MATH-P2-17-PICTO":[[1,"Κοίταξε προσεκτικά το εικονόγραμμα «Αγαπημένες εξωσχολικές δραστηριότητες της τάξης 2B» (κάθε εικονίδιο αντιστοιχεί σε 1 μαθητή): Μπάντμιντον 7, Ζωγραφική 9, Κολύμβηση 6, Σκάκι 4, Ποδηλασία 5.\n(α) Η πιο δημοφιλής δραστηριότητα είναι ______, με ______ μαθητές·\n(β) ______ περισσότεροι μαθητές προτιμούν τη Ζωγραφική από το Σκάκι·\n(γ) Υπάρχουν ______ μαθητές στην τάξη 2B συνολικά.","(α) Ζωγραφική, 9· (β) 5· (γ) 31",[],"(α) Η πιο δημοφιλής δραστηριότητα είναι η Ζωγραφική (9 μαθητές)· (β) 9 - 4 = 5 μαθητές· (γ) 7 + 9 + 6 + 4 + 5 = 31 μαθητές. | Κανόνας βαθμολόγησης: 1 μονάδα για κάθε κενό.","fill","Άθροιση συνολικής συχνότητας χωρίς παράλειψη κατηγορίας",{"kind":"pictogram_1to1","title":"Αγαπημένες εξωσχολικές δραστηριότητες της τάξης 2B","unitPerIcon":1,"items":[{"label":"Μπάντμιντον","count":7},{"label":"Ζωγραφική","count":9},{"label":"Κολύμβηση","count":6},{"label":"Σκάκι","count":4},{"label":"Ποδηλασία","count":5}]}],[3,"Κοίταξε το εικονόγραμμα του πάγκου φρούτων (κάθε εικονίδιο αντιστοιχεί σε 1 φρούτο: Μήλα 8, Πορτοκάλια 6, Αχλάδια 5, Μάνγκο 9). Αν πουληθούν 4 ακόμη πορτοκάλια το απόγευμα, ποιο είδος φρούτου έχει τις υψηλότερες συνολικές πωλήσεις για όλη την ημέρα; Πόσα πουλήθηκαν συνολικά;","Πορτοκάλια, 10",[],"Είχαν πουληθεί αρχικά 6 πορτοκάλια· προσθέτοντας 4 ακόμη το απόγευμα γίνονται 10 πορτοκάλια, ξεπερνώντας τα μάνγκο (9) για να γίνουν τα πρώτα σε πωλήσεις. | Κανόνας βαθμολόγησης: Και τα δύο μέρη πρέπει να είναι σωστά για να βαθμολογηθεί.","fill","Εικονόγραμμα σε συνδυασμό με συλλογισμό υπό συνθήκη",{"kind":"pictogram_1to1","title":"Φρούτα που πουλήθηκαν στον πάγκο φρούτων το πρωί","unitPerIcon":1,"items":[{"label":"Μήλα","count":8},{"label":"Πορτοκάλια","count":6},{"label":"Αχλάδια","count":5},{"label":"Μάνγκο","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "el") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
