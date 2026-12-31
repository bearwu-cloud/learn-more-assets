(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['el']=r.LM_MATH_BANKS_BY_LANG['el']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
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
      return H.mkQ(1, 'Υπολόγισε: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'Πολλαπλασιάζουμε διαιρέτη και διαιρετέο με το 10 για διαίρεση ακεραίων: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Υπολόγισε: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        'Μετακινούμε την υποδιαστολή μία θέση δεξιά και στους δύο: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Υπολόγισε: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'Ο διαιρέτης έχει δύο δεκαδικά ψηφία, πολλαπλασιάζουμε διαιρετέο και διαιρέτη με το 100: ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, 'Υπολόγισε: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        'Στα δέκατα δεν χωράει ο διαιρέτης, πρέπει να βάλουμε «0» ως κρατούμενο θέσης· δεν παραλείπουμε τα δέκατα γράφοντας ' + noZero + ', το σωστό πηλίκο είναι ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, 'Υπολόγισε το ' + a + ' ÷ ' + d + ' (στρογγυλοποίηση σε δύο δεκαδικά ψηφία):', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        'Διαιρούμε μέχρι το τρίτο δεκαδικό ψηφίο (' + (a / d).toFixed(3) + ') και στρογγυλοποιούμε στα εκατοστά παίρνοντας ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, 'Υπολόγισε: ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'Με τη σειρά πράξεων (πρώτα πολλαπλασιασμός/διαίρεση, μετά πρόσθεση/αφαίρεση), υπολογίζουμε πρώτα ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + ', και προσθέτουμε ' + H.fmt(b) + ' για να πάρεις ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, 'Υπολογίστε: (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        'Υπολογίζουμε πρώτα μέσα στην παρένθεση ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ' και μετά διαιρούμε διά ' + d + ' για να πάρεις ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' Χώρισε το ' + H.fmt(total) + ' L χυμού μοιράζονται εξίσου σε ποτήρια χωρητικότητας ' + cap + ' L το καθένα. Πόσα ποτήρια γεμίζουν ακριβώς;',
        cups + ' ποτήρια', [(cups - 1) + ' ποτήρια', (cups + 2) + ' ποτήρια', (cups * 10) + ' ποτήρια'],
        'Οριζόντια παράσταση: ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (ποτήρια).', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' Ανάμεσα σε ' + H.pick(H.SHOPS) + ' Αγόρασε ' + qty + ' όμοια ' + item + ', πληρώνοντας συνολικά ' + H.money(total) + ' · κατά μέσο όρο το κάθε ' + item + ' (σε ευρώ);',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        'Τιμή μονάδας = Συνολική αξία ÷ Ποσότητα = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, 'Στο μάθημα των καλλιτεχνικών υπάρχει μια κορδέλα μήκους ' + H.fmt(total) + ' m, που κόβεται σε κομμάτια των ' + lenEach + ' m για φιόγκους. Πόσα κομμάτια μπορούν να κοπούν συνολικά;',
        segs + ' κομμάτια', [(segs + 1) + ' κομμάτια', (segs - 2) + ' κομμάτια', (segs * 10) + ' κομμάτια'],
        'Αριθμός κομματιών = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (κομμάτια).', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, 'Ποια από τις παρακάτω παραστάσεις έχει αποτέλεσμα μεγαλύτερο από ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        'Όταν διαιρούμε έναν θετικό αριθμό με έναν θετικό δεκαδικό μικρότερο του 1 (π.χ. 0.8), το πηλίκο είναι μεγαλύτερο από τον αρχικό αριθμό· όταν διαιρούμε με μεγαλύτερο του 1 ή πολλαπλασιάζουμε με μικρότερο του 1, μικραίνει.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, 'Ποια από τις παρακάτω παραστάσεις έχει το ίδιο πηλίκο με το « ' + H.fmt(a) + ' ÷ ' + b + ' »;',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'Ιδιότητα αναλλοίωτου πηλίκου: διαιρετέος και διαιρέτης πρέπει να πολλαπλασιαστούν με τον ίδιο αριθμό (με το 100) ώστε το πηλίκο να παραμείνει ίσο.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' Χώρισε το ' + H.fmt(total) + ' L γάλα σόγιας μπαίνει σε μπουκάλια των ' + cap + ' L το καθένα. Πόσα μπουκάλια γεμίζουν το πολύ και πόσα L γάλα σόγιας περισσεύουν;',
        full + ' μπουκάλια, περίσσευμα ' + H.fmt(rem) + ' L',
        [full + ' μπουκάλια, περίσσευμα ' + H.fmt(rem * 10) + ' L', (full + 1) + ' μπουκάλια, περίσσευμα 0 L', (full - 1) + ' μπουκάλια, περίσσευμα ' + H.fmt(H.rd(rem + cap, 1)) + ' L'],
        'Με περικοπή παίρνουμε το πολύ ' + full + ' μπουκάλια· συχνό λάθος: μετά τη μετατροπή σε ακέραιο, ξεχνάμε να επαναφέρουμε την υποδιαστολή στο υπόλοιπο και γράφουμε υπόλοιπο ' + H.fmt(rem * 10) + ' L! Το σωστό υπόλοιπο είναι ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' L.',
        { mode: 'mc', trap: 'Επαναφορά υποδιαστολής στο υπόλοιπο δεκαδικής διαίρεσης' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'Ένα σούπερ μάρκετ συσκευάζει ' + H.fmt(total) + ' kg ξηρούς καρπούς σε σακούλες, με μέγιστο βάρος ' + cap + ' kg η κάθε σακούλα. Πόσες σακούλες χρειάζονται το λιγότερο για να συσκευαστούν όλοι;',
        need + ' μήλα', [full + ' μήλα', (need + 1) + ' μήλα', (full - 1) + ' μήλα'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' σακούλες με υπόλοιπο ' + H.fmt(extra) + ' kg· για όσους περισσεύουν χρειάζεται 1 επιπλέον σακούλα (στρογγυλοποίηση προς τα πάνω), άρα χρειάζονται το λιγότερο ' + need + ' μήλα.',
        { mode: 'word', trap: 'Λογική υπολοίπου: στρογγυλοποίηση προς τα πάνω' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' Υπάρχει μια μεγάλη κανάτα με ' + H.fmt(totalL) + ' L παγωμένο τσάι λεμόνι. Αν σε κάθε ποτήρι βάλουμε ' + cupMl + ' mL, πόσα ποτήρια γεμίζουν το πολύ;',
        full + ' ποτήρια', [Math.floor(totalL / cupMl) + ' ποτήρια', (full + 1) + ' ποτήρια', (full * 10) + ' ποτήρια'],
        'Πρέπει πρώτα να μετατρέψουμε στην ίδια μονάδα: ' + H.fmt(totalL) + ' L = ' + Math.round(totalL * 1000) + ' mL (ή ' + cupMl + ' mL = ' + (cupMl / 1000) + ' L), και μετά διαιρούμε κρατώντας το ακέραιο μέρος: ' + full + ' ποτήρια.',
        { mode: 'fill', trap: 'Ανάμειξη μονάδων L και mL' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' αγόρασε μία ντουζίνα ίδια στυλό, πλήρωσε με χαρτονόμισμα των ' + pay + ' € και ο υπάλληλος έδωσε ρέστα ' + H.money(change) + '. Πόσο κοστίζει κατά μέσο όρο το ένα στυλό; (Χρησιμοποιήστε παρενθέσεις στην παράσταση)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'Κρυφή ποσότητα «μία ντουζίνα = 12 τεμάχια». Παράσταση: (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'Κρυφή ποσότητα (μία ντουζίνα = 12) + ρέστα' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ' — η κάρτα βάρους δείχνει ότι η βαλίτσα της ζυγίζει ' + H.fmt(a) + ' kg, δηλαδή συγκριτικά με ' + p[1] + ' είναι πολλαπλάσιο της βαλίτσας κατά ' + mult + ' φορές. ' + p[1] + ': πόσα kg ζυγίζει η βαλίτσα;',
        H.fmt(b) + ' kg', [H.fmt(H.rd(a * mult, 2)) + ' kg', H.fmt(H.rd(a - mult, 2)) + ' kg', H.fmt(H.rd(b + 1, 1)) + ' kg'],
        'Αντίστροφη σύγκριση πολλαπλασίου: γνωρίζουμε το μεγαλύτερο (' + H.fmt(a) + ') ότι είναι του μικρότερου ' + mult + ' φορές· για να βρούμε το μικρότερο διαιρούμε: ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kg (μην πολλαπλασιάζετε αμέσως μόλις δείτε «φορές»!).',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση πολλαπλασίου' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'Σε ένα ζαχαροπλαστείο κάθε πακέτο μπισκότα ζυγίζει 0.25 kg και κάθε κουτί σοκολατάκια κοστίζει ' + H.money(extraPrice) + '。' + nm + ' Αγόρασε ' + qty + ' πακέτα μπισκότα, πληρώνοντας συνολικά ' + H.money(total) + '. Πόσο κοστίζει κατά μέσο όρο το ένα πακέτο μπισκότα;',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        'Τόσο τα «0.25 kg» όσο και η «τιμή της σοκολάτας» είναι περιττές πληροφορίες. Διαιρούμε απευθείας συνολική αξία ÷ αριθμός πακέτων: ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: 'Περισσευούμενη πληροφορία (παραπλανητικά δεδομένα)' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'Ένα σούπερ μάρκετ πουλά δύο συσκευασίες γάλακτος ίδιας μάρκας: η συσκευασία Α των 6 τεμαχίων κοστίζει ' + H.money(priceA) + ', ενώ η συσκευασία Β των 8 τεμαχίων κοστίζει ' + H.money(priceB) + '. Αγοράζοντας τη φθηνότερη, πόσα ευρώ εξοικονομείτε κατά μέσο όρο ανά τεμάχιο;',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'Συσκευασία Α ανά τεμ.: ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + ' · συσκευασία Β ανά τεμ.: ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + ' · εξοικονόμηση ανά τεμ. ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: 'Σύγκριση τιμής μονάδας μεταξύ συσκευασιών' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ' είχε αρχικά ' + H.fmt(total) + ' kg αλεύρι· για ένα κέικ χρησιμοποίησε ' + H.fmt(used) + ' kg, και το υπόλοιπο το μοίρασε σε σακουλάκια των 0.4 kg. Πόσα σακουλάκια γέμισε το πολύ και πόσα kg αλεύρι περίσσεψαν;',
        bags + ' σακουλάκια, περίσσευμα ' + H.fmt(left) + ' kg',
        [(bags + 1) + ' σακουλάκια, περίσσευμα 0 kg', bags + ' σακουλάκια, περίσσευμα ' + H.fmt(H.rd(left * 10, 1)) + ' kg', Math.floor(total / pack) + ' σακουλάκια, περίσσευμα ' + H.fmt(left) + ' kg'],
        'Αφαιρούμε πρώτα όσα χρησιμοποιήθηκαν: ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kg· έπειτα διαιρούμε: ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' σακούλες με υπόλοιπο ' + H.fmt(left) + ' kg. Πόσο ζυγίζει η τσάντα του παιδιού',
        { mode: 'word', trap: 'Πρώτα αφαίρεση, μετά διαίρεση + επαναφορά υποδιαστολής υπολοίπου' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, 'Χώρισε το ' + p + '% σε δεκαδικό:', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        'Αφαιρούμε το «%» και μετακινούμε την υποδιαστολή δύο θέσεις αριστερά: ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, 'Μετάτρεψε τον δεκαδικό αριθμό ' + d + ' σε ποσοστό:', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        'Μετακινούμε την υποδιαστολή δύο θέσεις δεξιά και προσθέτουμε «%»: ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, 'Μετάτρεψε το κλάσμα ' + pair[0] + '/' + pair[1] + ' σε ποσοστό:', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, 'Χώρισε το ' + p + '% σε κλάσμα (ανάγωγο κλάσμα):', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100, διαιρούμε αριθμητή και παρονομαστή με τον ΜΚΔ ' + H.gcd(p, 100) + ', και με απλοποίηση γίνεται ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, 'Μετάτρεψε το κλάσμα ' + n + '/8 σε ποσοστό:', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        'Θυμηθείτε ότι 1/8 = 12.5%, άρα ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, 'Μετάτρεψε τον μεικτό αριθμό ' + w + ' και ' + pair[0] + '/' + pair[1] + ' σε ποσοστό:', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        'Ακέραιο μέρος ' + w + ' = ' + (w * 100) + '%, συν ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%, σύνολο ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, 'Μετάτρεψε τον δεκαδικό αριθμό ' + d + ' σε ποσοστό:', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '% (μετακίνηση υποδιαστολής δύο θέσεις δεξιά).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, 'Χώρισε το ' + p + '% σε δεκαδικό:', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        'Μετακινήστε την υποδιαστολή δύο θέσεις αριστερά: ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, 'Σε ένα πλέγμα 100 ίσων τετραγώνων, είναι χρωματισμένα ' + shaded + ' τετράγωνα. Τι ποσοστό του όλου σχήματος είναι το άβαφο μέρος;',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        'Προσέξτε ότι η ερώτηση ζητά το «άβαφο μέρος»: 100 − ' + shaded + ' = ' + (100 - shaded) + ' τετράγωνα, δηλαδή ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Δανείσου 1 από τον ακέραιο ' + k + ' ως ποσοστό είναι:', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%, επομένως ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'Εφόσον είναι όλα ποσοστά, μπορούμε να προσθέσουμε τους αριθμούς απευθείας: ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, 'Υπολογίστε: 1 − ' + p + '% = ? (Δώστε την απάντηση ως ποσοστό)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'Μετατρέψτε πρώτα το 1 σε 100%, 100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, 'Πόσο είναι το μονοψήφιο ποσοστό « ' + p + '%» ως δεκαδικός αριθμός;', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'Συχνή παγίδα λάθους: ' + p + '% = ' + p + '/100 = 0.0' + p + ', μην τη μετακινήσετε μόνο μία θέση γράφοντας κατά λάθος 0. ' + p + '(0.' + p + ' είναι ' + (p * 10) + '%)。',
        { mode: 'mc', trap: 'Μονοψήφιο ποσοστό: μετακίνηση υποδιαστολής και προσθήκη 0' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, 'Χώρισε το ' + p + '% σε δεκαδικό:', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        'Μετακίνηση υποδιαστολής δύο θέσεις αριστερά: ' + p + '% = ' + ans + ' (μην το γράψετε κατά λάθος ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: 'Ποσοστό μικρότερο από 1% σε δεκαδικό: προσθέστε δύο 0' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 1/3%'], [2, 3, '66 2/3%'], [1, 6, '16 2/3%'], [5, 6, '83 1/3%'], [1, 7, '14 2/7%']]);
      return H.mkQ(2, 'Μετάτρεψε το κλάσμα ' + pair[0] + '/' + pair[1] + ' ως ποσοστό (ως μεικτός αριθμός σε ανάγωγη μορφή):', pair[2],
        ['33%', '66%', '16 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (το κλασματικό μέρος πρέπει να απλοποιηθεί σε ανάγωγο κλάσμα).',
        { mode: 'fill', trap: 'Ατελής διαίρεση κλάσματος σε μεικτό ποσοστό και απλοποίηση' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'Μετατρέψτε όλα σε ποσοστά: 60% < 62% < 62.5% (5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'Μετατρέψτε όλα σε ποσοστά: 30.8% < 35% (7/20) < 38%' },
        { arr: ['1.08', '1 1/5', '115%'], sorted: '1.08 < 115% < 1 1/5', w1: '1.08 < 1 1/5 < 115%', w2: '115% < 1.08 < 1 1/5', w3: '1 1/5 < 115% < 1.08', note: 'Μετατρέψτε όλα σε ποσοστά: 108% < 115% < 120% (1 1/5)' }
      ]);
      return H.mkQ(2, 'Γράψε τον αριθμό « ' + pack.arr.join(', ') + ' » από το μικρότερο στο μεγαλύτερο (βαθμολογείται μόνο αν είναι όλα σωστά):', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', και έπειτα βάλτε τα στη σειρά με την αρχική τους μορφή.',
        { mode: 'mc', trap: 'Μεικτή διάταξη κλασμάτων, δεκαδικών και ποσοστών (όλα σωστά για βαθμό)' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, 'Χώρισε το ' + pair[0] + '% ως ανάγωγο κλάσμα:', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000· απλοποιώντας αριθμητή και παρονομαστή παίρνουμε ' + pair[1] + '。',
        { mode: 'fill', trap: 'Ποσοστό με δεκαδικό: μετατροπή σε κλάσμα και απλοποίηση' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, 'Για το « ' + pack.q + ' », ποιος από τους παρακάτω αριθμούς 【ΔΕΝ είναι ίσος】;', pack.neq, pack.eq,
        'Προσέξτε την εκφώνηση: 【ΔΕΝ είναι ίσος】! ' + pack.eq.join(', ') + ' είναι όλα ίσα με ' + pack.q + ', εκτός από το ' + pack.neq + ' που δεν είναι ίσο.',
        { mode: 'mc', trap: 'Παγίδα εκφώνησης με αρνητική διατύπωση «ΔΕΝ είναι ίσος»' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, 'Ποιο από τα παρακάτω ποσοστά βρίσκεται ανάμεσα στα ' + lo[0] + ' και ' + hi + ' ;', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        'Μετατρέψτε και τα δύο άκρα σε ποσοστά για σύγκριση: ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ', μόνο το ' + ans + ' βρίσκεται μέσα στο διάστημα.',
        { mode: 'mc', trap: 'Εκτίμηση εντός διαστήματος' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, 'Υπολόγισε: ' + w + ' και ' + H.frac(p, 100) + ' + ' + addDec + ' − 50% = ? (Δώστε την απάντηση ως ποσοστό)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'Μετατρέψτε όλα σε ποσοστά για τον υπολογισμό: ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: 'Μεικτές πράξεις με κλάσματα, δεκαδικούς και ποσοστά' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + ' Η ομάδα έχει συνολικά ' + tot + ' μέλη, από τα οποία οι μεγαλύτερες τάξεις είναι το ' + pct + '%. Πόσα μέλη είναι από τις μεγαλύτερες τάξεις;',
        H.fmt(ans) + ' άτομα', [H.fmt(tot - ans) + ' άτομα', H.fmt(ans + 10) + ' άτομα', H.fmt(H.rd(tot / pct, 1)) + ' άτομα'],
        'Μέρος = Σύνολο × Ποσοστό = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' άτομα.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, 'Ένα τμήμα της ΣΤ΄ Δημοτικού έχει ' + tot + ' μαθητές. Σήμερα ' + part + ' μαθητές συμμετείχαν στην πρωινή απαγγελία. Τι ποσοστό της τάξης συμμετείχε;',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        'Ποσοστό = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Ένα κόμικς έχει ' + tot + ' σελίδων, έχει διαβάσει το ' + used + '% του βιβλίου. Πόσες σελίδες απομένουν αδιάβαστες;',
        H.fmt(ans) + ' σελίδες', [H.fmt(tot - ans) + ' σελίδες', (100 - used) + ' σελίδες', H.fmt(ans + 20) + ' σελίδες'],
        'Αδιάβαστες σελίδες = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' σελίδες.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, 'Η βιβλιοθήκη δάνεισε τον προηγούμενο μήνα ' + orig + ' βιβλία. Αυτόν τον μήνα οι δανεισμοί αυξήθηκαν κατά ' + inc + '%. Πόσα βιβλία δανείστηκαν αυτόν τον μήνα;',
        H.fmt(ans) + ' βιβλία', [H.fmt(orig + inc) + ' βιβλία', H.fmt(H.rd(orig * inc / 100, 1)) + ' βιβλία', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' βιβλία'],
        'Νέα τιμή = Αρχική τιμή × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' βιβλία.', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, 'Η κατανάλωση ρεύματος του σχολείου αυτόν τον μήνα σε σχέση με τις ' + orig + ' kWh του προηγούμενου μήνα μειώθηκε κατά ' + dec + '%. Πόση είναι η κατανάλωση αυτόν τον μήνα;',
        H.fmt(ans) + ' kWh', [H.fmt(orig - dec) + ' kWh', H.fmt(H.rd(orig * dec / 100, 1)) + ' kWh', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' kWh'],
        'Κατανάλωση αυτού του μήνα = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' kWh.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'Η τιμή ενός περιοδικού αυξήθηκε από ' + orig + ' € σε ' + now + ' €. Κατά τι ποσοστό αυξήθηκε η τιμή;',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        'Ποσοστό αύξησης = (Νέα τιμή − Αρχική τιμή) ÷ Αρχική τιμή × 100% = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (ο παρονομαστής είναι πάντα η αρχική τιμή!).', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'Η ποσότητα νερού στη δεξαμενή μειώθηκε από ' + orig + ' δεκάδες χιλιάδες κυβικά μέτρα σε ' + now + ' δεκάδες χιλιάδες κυβικά μέτρα. Κατά τι ποσοστό μειώθηκε;',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        'Ποσοστό μείωσης = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, 'Η ΣΤ΄ τάξη έχει συνολικά ' + tot + ' μαθητές. Σήμερα ' + absent + ' μαθητές απουσιάζουν. Ποιο είναι το ποσοστό παρουσίας σήμερα;',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        'Βρείτε πρώτα τους παρόντες: ' + tot + ' − ' + absent + ' = ' + present + ' μαθητές· ποσοστό παρουσίας = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'Ένα περίπτερο έκθεσης βιβλίου έχει ' + tot + ' βιβλία. Τα παραμύθια είναι το ' + p1 + '% και τα βιβλία εκλαϊκευμένης επιστήμης το ' + p2 + '%. Πόσα βιβλία είναι συνολικά από αυτές τις δύο κατηγορίες;',
        ans + ' βιβλία', [H.rd(tot * p1 / 100, 0) + ' βιβλία', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' βιβλία', (ans + 20) + ' βιβλία'],
        'Συνολικό ποσοστό (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%, συνολικά ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' βιβλία.', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, 'Στη μέρα φύτευσης του σχολείου υπάρχουν ' + tot + ' γλάστρες με φυτά. Οι τριανταφυλλιές είναι το ' + p1 + '% και οι ηλίανθοι το ' + p2 + '%. Πόσες περισσότερες γλάστρες τριανταφυλλιές από ηλίανθους υπάρχουν;',
        ans + ' γλάστρες', [(p1 - p2) + ' γλάστρες', H.rd(tot * (p1 + p2) / 100, 0) + ' γλάστρες', (ans + 10) + ' γλάστρες'],
        'Διαφορά ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' γλάστρες.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' Μάζεψε ' + part + ' αυτοκόλλητα, που είναι ακριβώς το ' + pct + '% ολόκληρης της συλλογής. Πόσα αυτοκόλλητα έχει ολόκληρη η συλλογή;',
        tot + ' αυτοκόλλητα', [H.rd(part * pct / 100, 1) + ' αυτοκόλλητα', (part + pct) + ' αυτοκόλλητα', (tot + 40) + ' αυτοκόλλητα'],
        'Σύνολο = Μέρος ÷ Ποσοστό = ' + part + ' ÷ ' + pct + '% = ' + tot + ' αυτοκόλλητα.', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, 'Η χορωδία έχει συνολικά ' + tot + ' μέλη. Τα αγόρια είναι το ' + boysPct + '%. Πόσα κορίτσια υπάρχουν;',
        girls + ' άτομα', [(tot - girls) + ' άτομα', (100 - boysPct) + ' άτομα', (girls + 10) + ' άτομα'],
        'Τα κορίτσια είναι 100% − ' + boysPct + '% = ' + (100 - boysPct) + '%, τα κορίτσια είναι ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' άτομα.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' έχει χαρτζιλίκι ' + a + ' €, και σε σχέση με ' + p[1] + ' αυξημένο κατά ' + pct + '%。' + p[1] + ' έχει πόσα € χαρτζιλίκι;',
        b + ' ευρώ', [H.fmt(a * (1 - pct / 100)) + ' ευρώ', (a - pct) + ' ευρώ', H.fmt(a * (1 + pct / 100)) + ' ευρώ'],
        'Κλασική παγίδα αντίστροφης σύγκρισης! Η βάση (100%) είναι ο/η ' + p[1] + ', άρα το ' + p[0] + ' είναι (1 + ' + pct + '%). Για να βρούμε τον/την ' + p[1] + ' κάνουμε διαίρεση: ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' € (μην υπολογίσετε ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: 'Αντίστροφη σύγκριση: Το A είναι X% περισσότερο από το B, βρείτε το B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'Ένα ζευγάρι αθλητικά παπούτσια πωλείται τώρα ' + a + ' €, δηλαδή φθηνότερα κατά ' + pct + '% από την αρχική τιμή. Ποια ήταν η αρχική τιμή;',
        b + ' ευρώ', [H.fmt(a * (1 + pct / 100)) + ' ευρώ', (a + pct) + ' ευρώ', H.fmt(a / (pct / 100)) + ' ευρώ'],
        'Η τωρινή τιμή είναι το (1 − ' + pct + '%) = ' + (100 - pct) + '% της αρχικής· αρχική τιμή = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' € (μην πολλαπλασιάσετε απευθείας την τωρινή τιμή επί 1 + ' + pct + '%)。',
        { mode: 'word', trap: 'Αντίστροφη σύγκριση: X% λιγότερο από την αρχική τιμή, βρείτε την αρχική' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ' είχε αρχικά ' + tot + ' €, την πρώτη μέρα ξόδεψε το ' + p1 + '% του συνόλου, και τη δεύτερη μέρα ξόδεψε 【από το υπόλοιπο】 ' + p2 + '%. Πόσα € ξόδεψε τη δεύτερη μέρα;',
        H.fmt(day2) + ' ευρώ', [H.fmt(wrong) + ' ευρώ', H.fmt(rem1 - day2) + ' ευρώ', H.fmt(tot - rem1 + day2) + ' ευρώ'],
        'Κλασική παγίδα «από το υπόλοιπο ' + p2 + '%»! Μετά την πρώτη μέρα απομένουν ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' €, τη δεύτερη μέρα ξοδεύονται ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' € (μην χρησιμοποιήσετε απευθείας ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: 'Ποσοστό «X% του υπολοίπου»' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 1/3%', w1: '50%', w2: '25%', w3: '66 2/3%' }
      ]);
      return H.mkQ(2, 'Ο αριθμός Α είναι μεγαλύτερος από τον Β κατά ' + pack.up + '%. Κατά τι ποσοστό είναι ο Β μικρότερος από τον Α;', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'Έστω Β = 100, τότε Α = ' + (100 + pack.up) + ' · ο Β είναι μικρότερος από τον Α κατά ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (ο παρονομαστής άλλαξε στον Α, η απάντηση δεν είναι σε καμία περίπτωση ' + pack.up + '%!)。',
        { mode: 'mc', trap: 'Παγίδα αλλαγής βάσης σύγκρισης' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'Στο τραπέζι του πάρτι υπάρχουν ' + apples + ' μήλα, ' + oranges + ' πορτοκάλια και ' + choc + ' σοκολατάκια. Τι ποσοστό όλων των 【φρούτων】 είναι τα μήλα;',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        'Περιττή πληροφορία: τα σοκολατάκια δεν είναι φρούτα! Σύνολο φρούτων = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' , τα μήλα είναι το ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'Περιττή πληροφορία (η σοκολάτα δεν είναι φρούτο)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'Ένα μανάβικο παρέλαβε ' + dozens + ' δωδεκάδες αυγά. Μετά από έλεγχο, το ' + badPct + '% ήταν σπασμένα. Πόσα γερά αυγά υπάρχουν;',
        good + ' αυγά', [(total - good) + ' αυγά', (dozens * 3) + ' αυγά', (good + 6) + ' αυγά'],
        'Μετατρέψτε πρώτα την κρυμμένη ποσότητα: ' + dozens + ' δωδεκάδες = ' + total + ' τεμάχια· τα γερά είναι 1 − 25% = 75%, σύνολο ' + total + ' × 75% = ' + good + ' ζώα.',
        { mode: 'fill', trap: 'Κρυφή ποσότητα (δωδεκάδα = 12) + ζητά τα γερά, όχι τα σπασμένα' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, 'Ένα είδος αρχικής τιμής ' + orig + ' € (αθλητικά παπούτσια) παίρνει πρώτα αύξηση ' + pct + '%, και έναν μήνα μετά έκπτωση στη νέα τιμή κατά ' + pct + '%. Πόσα € φθηνότερη είναι η τελική τιμή από την αρχική;',
        H.fmt(orig - finalP) + ' ευρώ', ['0 € (ίδια με την αρχική τιμή)', H.fmt(orig * pct / 100) + ' ευρώ', H.fmt(orig - finalP + 10) + ' ευρώ'],
        'Μετά την αύξηση: ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' €· μετά την έκπτωση: × (1 − ' + pct + '%) = ' + finalP + ' €, φθηνότερη από την αρχική κατά ' + (orig - finalP) + ' € (καθαρή μείωση ' + diffPct + '%, σε καμία περίπτωση δεν μένει ίδια!).',
        { mode: 'word', trap: 'Ίδιο ποσοστό αύξησης και μείωσης δίνει πάντα μείωση' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' ξόδεψε από το χαρτζιλίκι της το ' + p1 + '% για βιβλία, και από τα υπόλοιπα το ' + p2 + '% για γραφική ύλη, και στο τέλος της έμειναν ' + left + ' €. Πόσα € είχε αρχικά; (Να γίνει με παράσταση)',
        tot + ' ευρώ', [H.fmt(H.rd(left / 0.55, 1)) + ' ευρώ', (left * 2) + ' ευρώ', (tot + 50) + ' ευρώ'],
        'Το υπόλοιπο είναι (1 − 20%) × (1 − 25%) = 80% × 75% = 60% του συνόλου· αρχικό ποσό = ' + left + ' ÷ 60% = ' + tot + ' € (μην αφαιρείτε λανθασμένα 1 − 20% − 25% = 55%).',
        { mode: 'word', trap: 'Αντίστροφη εύρεση συνόλου από «Χ% του υπολοίπου»' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, 'έκπτωση 20%', 0.8], [7, 'έκπτωση 30%', 0.7], [9, 'έκπτωση 10%', 0.9], [6, 'έκπτωση 40%', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, 'Ένα ' + H.pick(H.ITEMS_SPORT) + ' Αναγραφόμενη τιμή ' + mp + ' €, τώρα διατίθεται με ' + disc[1] + ', ποια είναι η τελική τιμή πώλησης σε €;',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' Δηλαδή στο ' + (disc[2] * 100) + '% της αναγραφόμενης τιμής: ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['έκπτωση 15%', 0.85], ['έκπτωση 25%', 0.75], ['έκπτωση 5%', 0.95], ['έκπτωση 35%', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' Μεγάλες εκπτώσεις: προϊόν αρχικής τιμής ' + mp + ' € προσφέρεται με ' + disc[0] + ', πόσο πωλείται τώρα σε €;',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%· τιμή πώλησης = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['έκπτωση 20%', 0.8], ['έκπτωση 30%', 0.7], ['έκπτωση 15%', 0.85], ['έκπτωση 25%', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, 'Ένα είδος αρχικής τιμής ' + mp + ' € (μπουφάν) πωλείται τώρα με ' + disc[0] + ', πόσα € εξοικονομεί ο πελάτης;',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        'Ποσό εξοικονόμησης = Αναγραφόμενη τιμή × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, 'έκπτωση 20%'], [0.7, 'έκπτωση 30%'], [0.75, 'έκπτωση 25%'], [0.85, 'έκπτωση 15%'], [0.6, 'έκπτωση 40%']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, 'Ένα ζευγάρι αρχικής τιμής ' + mp + ' € (αθλητικά παπούτσια) μειώθηκε τώρα στα ' + sp + ' €, με τι έκπτωση πωλούνται;',
        pair[1], ['έκπτωση 80%', 'έκπτωση 70%', pair[1] === 'έκπτωση 20%' ? 'έκπτωση 25%' : 'έκπτωση 20%'],
        'Ποσοστό τιμής = Τιμή πώλησης ÷ Αρχική τιμή × 100% = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%, δηλαδή ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['έκπτωση 20%', 0.8], ['έκπτωση 10%', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, 'Κάθε ' + item + ' Αναγραφόμενη τιμή ' + mp + ' ευρώ, ' + nm + ' Αγόρασε ' + qty + ' τεμάχια με ' + disc[0] + ', πόσα € πρέπει να πληρώσει συνολικά;',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        'Συνολικό κόστος = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Χώρισε το ' + p + ' € κατατίθενται στην τράπεζα με ετήσιο επιτόκιο ' + r + '%, πόσα € τόκο θα αποφέρει μετά από 1 χρόνο;',
        inter + ' ευρώ', [(p + inter) + ' ευρώ', (inter * 10) + ' ευρώ', (inter / 2) + ' ευρώ'],
        'Απλός τόκος = Κεφάλαιο × Ετήσιο επιτόκιο × Έτη = ' + p + ' × ' + r + '% × 1 = ' + inter + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Χώρισε το ' + p + ' € κατατίθενται στην τράπεζα σε προθεσμιακή κατάθεση 2 ετών, με ετήσιο επιτόκιο ' + r + '%, πόσα € συνολικά (κεφάλαιο και τόκο) θα πάρει στη λήξη;',
        (p + inter) + ' ευρώ', [inter + ' ευρώ', (p + inter / 2) + ' ευρώ', (p + inter * 2) + ' ευρώ'],
        'Τόκος 2 ετών = ' + p + ' × ' + r + '% × 2 = ' + inter + ' €· τελικό ποσό = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' ευρώ.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'Ένα κατάστημα παιχνιδιών αγόρασε ένα κουτί μοντελισμού στην τιμή κόστους ' + cost + ' € και το πούλησε με κέρδος ' + prof + '%. Ποια είναι η τιμή πώλησης σε €;',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        'Τιμή πώλησης = Κόστος × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, 'Ένας καταστηματάρχης αγόρασε ένα είδος για ' + cost + ' € και στο ξεπούλημα το πούλησε με ζημία ' + loss + '%. Ποια είναι η τιμή πώλησης αυτού του είδους σε €;',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        'Τιμή πώλησης = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' και η οικογένειά του γευμάτισαν σε εστιατόριο, με αρχική αξία φαγητού ' + bill + ' € και επιπλέον χρέωση εξυπηρέτησης 10%. Πόσα € είναι ο συνολικός λογαριασμός;',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        'Χρέωση εξυπηρέτησης 10% = ' + bill + ' × 10% = ' + (bill * 0.1) + ' €· συνολικός λογαριασμός = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' αγόρασε μια σχολική τσάντα αναγραφόμενης τιμής ' + mp + ' € που πωλείται με έκπτωση 25%, και πλήρωσε με χαρτονόμισμα των 200 €. Πόσα € ρέστα πρέπει να πάρει;',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        'Τελική τιμή = ' + mp + ' × 75% = ' + H.money(sp) + ' · ρέστα = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: '3+1 δώρο (πληρώνεις 3, παίρνεις 4)', ans: 'έκπτωση 25%', w: ['έκπτωση 70%', 'έκπτωση 75%', 'έκπτωση 33%'], note: 'Πληρώνεις 3 και παίρνεις 4: 3 ÷ 4 = 75% (έκπτωση 25%)' },
        { txt: '4+1 δώρο (πληρώνεις 4, παίρνεις 5)', ans: 'έκπτωση 20%', w: ['έκπτωση 80%', 'έκπτωση 25%', 'έκπτωση 15%'], note: 'Πληρώνεις 4 και παίρνεις 5: 4 ÷ 5 = 80% (έκπτωση 20%)' },
        { txt: '1+1 δώρο (πληρώνεις 1, παίρνεις 2)', ans: 'έκπτωση 50%', w: ['έκπτωση 90%', 'έκπτωση 10%', 'έκπτωση 25%'], note: 'Πληρώνεις 1 και παίρνεις 2: 1 ÷ 2 = 50% (έκπτωση 50%)' }
      ]);
      return H.mkQ(1, 'Στο σούπερ μάρκετ τα ποτά έχουν προσφορά « ' + pack.txt + ' » (ίδια τιμή το καθένα). Σε τι έκπτωση αντιστοιχεί αυτή η προσφορά;',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'Μια αφίσα στο εμπορικό κέντρο γράφει «Όλα με ' + offPct + '% OFF». Για ένα αθλητικό μπλουζάκι αρχικής τιμής ' + mp + ' €, ποια είναι η τελική τιμή πώλησης;',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        'Προσοχή στην παγίδα έκπτωσης! Το « ' + offPct + '% OFF» σημαίνει μείωση κατά ' + offPct + '% (δηλαδή πληρώνουμε το ' + (100 - offPct) + '%), ποτέ δεν πολλαπλασιάζουμε επί ' + offPct + '%! Τιμή πώλησης = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Διάκριση ποσοστού πληρωμής και «% OFF» (έκπτωση)' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['έκπτωση 20%', 0.8], ['έκπτωση 25%', 0.75], ['έκπτωση 40%', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'Μια βαλίτσα πωλείται με ' + disc[0] + ', και η τελική τιμή πώλησης είναι ' + H.money(sp) + '. Ποια είναι η αρχική (αναγραφόμενη) τιμή της σε €;',
        mp + ' ευρώ', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' ευρώ'],
        'Αρχική τιμή = Τελική τιμή ÷ Ποσοστό πληρωμής = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' ευρώ.',
        { mode: 'fill', trap: 'Εύρεση αρχικής τιμής από την τελική τιμή' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['έκπτωση 20%', 0.8, 20], ['έκπτωση 25%', 0.75, 25], ['έκπτωση 30%', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'Ένα σκληρόδετο λεξικό πωλείται με ' + disc[0] + ', και είναι φθηνότερο από την αναγραφόμενη τιμή κατά ' + save + ' €. Ποια είναι η αναγραφόμενη τιμή του λεξικού σε €;',
        mp + ' ευρώ', [H.fmt(H.rd(save / disc[1], 1)) + ' ευρώ', (save * 2) + ' ευρώ', (mp - save) + ' ευρώ'],
        'Κλειδί εκφώνησης: ' + save + ' € είναι το «ποσό έκπτωσης», που αντιστοιχεί στη μείωση (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%! Αναγραφόμενη τιμή = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' ευρώ.',
        { mode: 'word', trap: 'Εύρεση αρχικής τιμής από το ποσό εξοικονόμησης' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, 'Ένα πουπουλένιο μπουφάν αναγραφόμενης τιμής ' + mp + ' € διατίθεται πρώτα με έκπτωση 20%, και τα μέλη έχουν επιπλέον έκπτωση 10% (διαδοχική έκπτωση). Πόσα € θα πληρώσει τελικά ένα μέλος;',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        'Παγίδα διαδοχικής έκπτωσης: έκπτωση 20% και μετά 10% είναι × 80% × 90% = 72% (έκπτωση 28%), ποτέ έκπτωση 30% (70%)! Τιμή πώλησης = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Διαδοχικές εκπτώσεις (έκπτωση επί της έκπτωσης)' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' Χώρισε το ' + p + ' € κατατίθενται στην τράπεζα με ετήσιο επιτόκιο ' + r + '%, πόσα € τόκο θα αποφέρει η κατάθεση μετά από «μισό χρόνο»;',
        inter + ' ευρώ', [(inter * 2) + ' ευρώ', (inter * 12) + ' ευρώ', (p + inter) + ' ευρώ'],
        'Παγίδα κρυφού χρόνου: «μισός χρόνος» = 0.5 έτη (6/12 του έτους)! Τόκος = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' € (μην ξεχάσετε να πολλαπλασιάσετε με 0.5).',
        { mode: 'fill', trap: 'Κρυφή ποσότητα: μισός χρόνος = 0.5 έτη' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, 'Η ίδια σχολική τσάντα αναγραφόμενης τιμής 400 € έχει διαφορετικές προσφορές σε τέσσερα καταστήματα. Ποιο κατάστημα έχει την 【πιο φθηνή】 τελική τιμή;',
        'Κατάστημα Γ: 30% OFF (έκπτωση 30%)',
        ['Κατάστημα Α: έκπτωση 25%', 'Κατάστημα Β: 20% OFF (έκπτωση 20%)', 'Κατάστημα Δ: έκπτωση 20% και επιπλέον −25 €'],
        'Υπολογισμός ένα προς ένα: Κατάστημα Α 400×75%=300 €· Κατάστημα Β 400×80%=320 €· Κατάστημα Γ 400×70%=280 €· Κατάστημα Δ 400×80%−25=295 €· άρα το Κατάστημα Γ είναι το πιο φθηνό!',
        { mode: 'mc', trap: 'Σύγκριση τρόπων έκπτωσης σε 4 καταστήματα' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, 'Ένας καταστηματάρχης αγόρασε ακουστικά με κόστος ' + cost + ' €, όρισε την αναγραφόμενη τιμή κατά 50% υψηλότερη από το κόστος, και έπειτα τα πούλησε με έκπτωση 20%. Πόσα € κέρδισε τελικά από την πώληση; (Ή τι ποσοστό κέρδισε;)',
        'Κέρδος ' + profit + ' € (20%)',
        ['Κέρδος ' + (mp - cost) + ' € (30%)', 'Ζημία ' + profit + ' ευρώ', 'Ούτε κέρδος ούτε ζημία (0 €)'],
        'Βήματα: (1) Αναγραφόμενη τιμή = ' + cost + ' × (1 + 50%) = ' + mp + ' €· (2) Τιμή πώλησης = ' + mp + ' × 80% = ' + sp + ' €· (3) Κέρδος = ' + sp + ' − ' + cost + ' = ' + profit + ' € (20%).',
        { mode: 'word', trap: 'Κόστος → Αναγραφόμενη τιμή → Έκπτωση → Καθαρό κέρδος' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'Η αρχική αξία φαγητού σε εστιατόριο είναι ' + bill + ' €, τα μέλη έχουν έκπτωση 20% στο φαγητό, αλλά η «χρέωση εξυπηρέτησης 10%» υπολογίζεται στην 【αρχική τιμή】. Ποιο είναι το συνολικό ποσό του λογαριασμού σε €;',
        total + ' ευρώ', [(discSp * 1.1) + ' ευρώ', (bill * 0.9) + ' ευρώ', (discSp + 10) + ' ευρώ'],
        'Παγίδα εκφώνησης: η χρέωση εξυπηρέτησης υπολογίζεται στην αρχική τιμή! Τελική τιμή φαγητού = ' + bill + ' × 80% = ' + discSp + ' €, χρέωση εξυπηρέτησης 10% = ' + bill + ' × 10% = ' + svc + ' €, σύνολο = ' + total + ' ευρώ.',
        { mode: 'word', trap: 'Χρέωση εξυπηρέτησης 10% επί της αρχικής τιμής' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, 'Λύσε την εξίσωση: ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        'Πρώτα απαλείφουμε την πρόσθεση/αφαίρεση: ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + ' · έπειτα απαλείφουμε τον πολλαπλασιασμό/διαίρεση: x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, 'Λύσε την εξίσωση: ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        'Προσθέτουμε και στα δύο μέλη ' + b + ' για να πάρεις ' + a + 'x = ' + (c + b) + ', και διαιρούμε και τα δύο μέλη με ' + a + ' οπότε x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, 'Λύστε την εξίσωση: x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'Πρώτα αφαιρούμε ' + b + ' οπότε x/' + a + ' = ' + q + ', και μετά επί ' + a + ' οπότε x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, 'Λύστε την εξίσωση: x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'Πρώτα προσθέτουμε ' + b + ' οπότε x/' + a + ' = ' + q + ', και μετά επί ' + a + ' οπότε x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, 'Λύσε την εξίσωση: ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'Θεωρούμε όλη την παρένθεση σαν μία ομάδα και διαιρούμε και τα δύο μέλη με ' + a + ' οπότε x + ' + b + ' = ' + (x + b) + ', άρα x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, 'Λύσε την εξίσωση: ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        'Διαιρούμε και τα δύο μέλη με το ' + a + ' και έχουμε x − ' + b + ' = ' + (x - b) + ', και προσθέτουμε ' + b + ' οπότε x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, 'Λύσε την εξίσωση: ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'Πρώτα κάνουμε αναγωγή ομοίων όρων: (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', άρα x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, 'Λύσε την εξίσωση: ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'Πρώτα κάνουμε αναγωγή: ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, 'Λύσε την εξίσωση: ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        'Πολλαπλασιάζουμε και τα δύο μέλη με τον αντίστροφο ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, 'Λύστε την εξίσωση: (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' Αγόρασε ' + qty + ' όμοια ' + item + ' και μία αξίας ' + extra + ' ευρώ κασετίνα, πλήρωσε συνολικά ' + tot + ' ευρώ. Πόσα ευρώ κοστίζει κάθε ' + item + '; (Πρέπει να λυθεί με εξίσωση)',
        unit + ' ευρώ', [Math.round((tot + extra) / qty) + ' ευρώ', (unit + 2) + ' ευρώ', (tot - extra) + ' ευρώ'],
        'Έστω ότι κάθε ' + item + ' κοστίζει x ευρώ: ' + qty + 'x + ' + extra + ' = ' + tot + ', οπότε βρίσκουμε x = ' + unit + '. Απάντηση: Κάθε τεμάχιο κοστίζει ' + unit + ' ευρώ.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'Η περίμετρος ενός ορθογώνιου παρτεριού είναι ' + P + ' m και το μήκος του είναι ' + L + ' m. Πόσα m είναι το πλάτος του; (Πρέπει να λυθεί με εξίσωση)',
        W + ' m', [(P - L) + ' m', (P / 2 + L) + ' m', (W + 2) + ' m'],
        'Έστω ότι το πλάτος είναι y m: 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'Αν ' + a + 'x − ' + b + ' = ' + c + ', τότε ποια είναι η τιμή της παράστασης «x + ' + askAdd + ' »;"',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        'Παγίδα εκφώνησης! Πρώτα λύνουμε και βρίσκουμε x = ' + x + ', αλλά η ερώτηση ζητάει το x + ' + askAdd + ', μην σταματήσετε μόλις βρείτε το x! Απάντηση = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'Αφού βρείτε το x, αντικαταστήστε το για να βρείτε την τιμή της αλγεβρικής παράστασης' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, 'Λύσε την εξίσωση: ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        'Όταν ο άγνωστος βρίσκεται μετά το μείον, μην προσθέτετε τα ' + c + ' και ' + b + ' μεταξύ τους! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', άρα k = ' + x + '。',
        { mode: 'fill', trap: 'Ο άγνωστος βρίσκεται στη θέση του αφαιρετέου' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' Υπάρχουν ' + a + ' αυτοκόλλητα, και σε σύγκριση με ' + p[1] + ' επί ' + m + ' μείον ' + less + ' αυτοκόλλητα. ' + p[1] + ' πόσα αυτοκόλλητα έχει; (Πρέπει να λυθεί με εξίσωση)',
        b + ' αυτοκόλλητα', [Math.round((a - less) / m) + ' αυτοκόλλητα', (a * m - less) + ' αυτοκόλλητα', (b + 4) + ' αυτοκόλλητα'],
        'Έστω ότι ο/η ' + p[1] + ' έχει x αυτοκόλλητα: ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (Μην αφαιρείτε αυτόματα μόλις δείτε «λιγότερα»!).',
        { mode: 'word', trap: 'Αντίστροφη σύγκριση: λιγότερα κατά X από το N-πλάσιο του B, βρείτε το B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' και ' + friends + ' φίλους παρήγγειλαν μαζί το ίδιο μεσημεριανό μενού και, χρησιμοποιώντας κουπόνι ' + disc + ' ευρώ, πλήρωσαν συνολικά ' + paid + ' ευρώ. Πόσο κόστιζε αρχικά το κάθε μενού; (Πρέπει να λυθεί με εξίσωση)',
        each + ' ευρώ', [Math.round((paid + disc) / friends) + ' ευρώ', Math.round((paid - disc) / people) + ' ευρώ', (each + 5) + ' ευρώ'],
        'Παγίδα κρυμμένου αριθμού ατόμων: « ' + nm + ' και ' + friends + ' φίλοι» σημαίνει συνολικά ' + people + ' άτομα! Έστω ότι η αρχική τιμή κάθε μενού είναι x ευρώ: ' + people + 'x − ' + disc + ' = ' + paid + ', οπότε βρίσκουμε x = ' + each + '。',
        { mode: 'word', trap: 'Κρυμμένη ποσότητα: ο πρωταγωνιστής και οι N φίλοι είναι συνολικά N+1 άτομα' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'Το εμβαδόν ενός τραπεζίου είναι ' + area + ' cm², η κάτω βάση είναι ' + b + ' cm και το ύψος είναι ' + h + ' cm. Πόσα cm είναι η άνω βάση του; (Πρέπει να λυθεί με εξίσωση)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        'Έστω ότι η άνω βάση είναι y cm: (y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + ', πολλαπλασιάζουμε πρώτα με το 2 και έχουμε (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', οπότε λύνουμε και βρίσκουμε y = ' + a + ' cm。',
        { mode: 'word', trap: 'Αντίστροφη χρήση τύπου τραπεζίου: ξεχνάμε να πολλαπλασιάσουμε με το 2' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' και ' + p[1] + ' έχουν συνολικά ' + tot + ' βόλους, η ποσότητα του/της ' + p[0] + ' ισούται με την ποσότητα του/της ' + p[1] + ' επί ' + m + ' φορές. ' + p[0] + ' πόσους βόλους έχει;',
        (m * b) + ' κουκκίδες', [b + ' κουκκίδες', Math.round(tot / m) + ' κουκκίδες', (m * b - b) + ' κουκκίδες'],
        'Έστω ότι ο/η ' + p[1] + ' έχει x βόλους, άρα ο/η ' + p[0] + ' Υπάρχουν ' + m + ' x βόλους· x + ' + m + 'x = ' + tot + ' οπότε x = ' + b + '. Προσοχή, η ερώτηση ζητάει 【 ' + p[0] + ' 】, άρα είναι ' + m + ' × ' + b + ' = ' + (m * b) + ' βόλους!',
        { mode: 'mc', trap: 'Εξίσωση αθροίσματος και πολλαπλασίου + ερώτηση για τον μεγαλύτερο αριθμό αντί για το x' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, 'Λύστε την εξίσωση: x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        'Κάνουμε ομώνυμα κλάσματα και προσθέτουμε: 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: 'Εξίσωση με ετερώνυμα κλάσματα: μετατροπή σε ομώνυμα και πρόσθεση' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, 'Το άθροισμα τριών διαδοχικών άρτιων (ζυγών) αριθμών είναι ' + tot + '. Ποιος είναι ο 【μεγαλύτερος】 από αυτούς τους άρτιους αριθμούς; (Πρέπει να λυθεί με εξίσωση)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        'Έστω ότι ο μικρότερος άρτιος αριθμός είναι x, οι άλλοι δύο είναι (x + 2) και (x + 4): x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + ' · ο μεγαλύτερος αριθμός είναι ' + (mid + 2) + '。',
        { mode: 'word', trap: 'Οι διαδοχικοί άρτιοι αριθμοί διαφέρουν κατά 2 και ζητείται ο μεγαλύτερος αριθμός' });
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
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, ένα ορθογώνιο παραλληλεπίπεδο δοχείο νερού έχει μήκος ' + L + ' cm και πλάτος ' + W + ' cm και το αρχικό βάθος του νερού είναι ' + h1 + ' cm. Όταν βυθίζουμε εντελώς μια πέτρα, η στάθμη του νερού ανεβαίνει στα ' + h2 + ' cm. Ποιος είναι ο όγκος της πέτρας σε cm³;',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        'Όγκος πέτρας = Εμβαδόν βάσης δοχείου × Ύψος ανόδου νερού = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, 'πέτρα') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, 'Ένα ορθογώνιο παραλληλεπίπεδο δοχείο νερού έχει μήκος ' + L + ' cm και πλάτος ' + W + ' cm. Αφού τοποθετήσουμε ' + n + ' όμοιους γυάλινους βόλους (βυθίζονται όλοι εντελώς), το βάθος του νερού ανεβαίνει από ' + h1 + ' cm στα ' + h2 + ' cm. Ποιος είναι ο μέσος όγκος κάθε βόλου σε cm³;',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'Πρώτα βρίσκουμε τον συνολικό όγκο για ' + n + ' βόλους: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³· έπειτα διαιρούμε με το ' + n + ' και βρίσκουμε για κάθε βόλο ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' βόλοι') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'Ένας ογκομετρικός κύλινδρος περιείχε αρχικά ' + v1 + ' mL νερό. Όταν βυθίζουμε εντελώς μια σιδερένια μπάλα, η ένδειξη της στάθμης ανεβαίνει στα ' + v2 + ' mL. Ποιος είναι ο όγκος αυτής της σιδερένιας μπάλας σε cm³;',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³, οπότε Όγκος σιδερένιας μπάλας = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, 'Χώρισε το ' + L + ' λίτρα (L) σε κυβικά εκατοστά (cm³):', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 L = 1000 mL = 1000 cm³, άρα ' + L + ' L = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'Η χωρητικότητα ενός ενυδρείου είναι ' + cm3 + ' cm³. Σε πόσα λίτρα (L) αντιστοιχεί;', L + ' L',
        [H.fmt(cm3 / 100, 1) + ' L', H.fmt(cm3 / 10, 1) + ' L', cm3 + ' L'],
        cm3 + ' ÷ 1000 = ' + L + ' L.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'Οι εσωτερικές διαστάσεις ενός ορθογώνιου παραλληλεπίπεδου δοχείου νερού είναι μήκος ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + Hh + ' cm. Πόσα λίτρα νερό χωράει το πολύ;',
        capL + ' L', [(L * W * Hh) + ' L', H.fmt((L * W * Hh) / 100, 1) + ' L', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' L'],
        'Χωρητικότητα = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Ένα ορθογώνιο παραλληλεπίπεδο δοχείο νερού έχει μήκος ' + L + ' cm και πλάτος ' + W + ' cm και περιέχει ένα εντελώς βυθισμένο κοράλλι, με το βάθος του νερού στα ' + h2 + ' cm. Όταν βγάλουμε το κοράλλι, το βάθος του νερού πέφτει στα ' + h1 + ' cm. Ποιος είναι ο όγκος του κοραλλιού σε cm³;',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        'Ο όγκος του νερού που κατέβηκε ισούται με τον όγκο του κοραλλιού: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, 'Μήκος ' + L + ' cm και πλάτος ' + W + ' cm έχει αρκετό νερό. Όταν τοποθετήσουμε μέσα ένα μεταλλικό κομμάτι όγκου ' + vol + ' cm³ (βυθίζεται εντελώς χωρίς να ξεχειλίσει νερό), κατά πόσα cm ανέβηκε η στάθμη του νερού;',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        'Ύψος ανόδου = Όγκος σώματος ÷ Εμβαδόν βάσης = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, 'Σε ένα δοχείο υπερχείλισης 【γεμάτο νερό μέχρι πάνω】, βυθίζουμε εντελώς ένα συμπαγές ξύλινο ομοίωμα και το νερό που ξεχειλίζει γεμίζει ακριβώς έναν ογκομετρικό κύλινδρο ' + overflow + ' mL. Ποιος είναι ο όγκος αυτού του ξύλινου ομοιώματος σε cm³;',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        'Όταν το δοχείο είναι γεμάτο, Όγκος νερού που ξεχείλισε = Όγκος βυθισμένου σώματος = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, 'Χώρισε το ' + Ltr + ' λίτρα καθαρού νερού χύνονται σε ένα άδειο ορθογώνιο παραλληλεπίπεδο ενυδρείο μήκους ' + L + ' cm και πλάτος ' + W + ' cm. Ποιο είναι το βάθος του νερού στο ενυδρείο σε cm;',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' L = ' + (L * W * h) + ' cm³· Βάθος νερού = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, 'Ένα κυβικό πλαστικό κουτί με εσωτερική ακμή ' + s + ' cm, πόσα λίτρα νερό μπορεί να χωρέσει το πολύ;',
        capL + ' L', [(s * s * s) + ' L', (s * 3) + ' L', (capL * 10) + ' L'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, 'Όταν χρησιμοποιούμε τη «μέθοδο εκτόπισης νερού» για να μετρήσουμε με ακρίβεια τον όγκο μιας ακανόνιστης πέτρας, ποια από τις παρακάτω προϋποθέσεις 【πρέπει】 να ισχύει;',
        'Η πέτρα πρέπει να βυθιστεί εντελώς μέσα στο νερό',
        ['Η πέτρα πρέπει να επιπλέει στην επιφάνεια του νερού', 'Το δοχείο πρέπει πρώτα να είναι γεμάτο μέχρι το χείλος', 'Το δοχείο πρέπει να έχει σχήμα κύβου', ],
        'Αν ένα σώμα βυθιστεί μόνο κατά το ήμισυ στο νερό, το νερό που εκτοπίζεται ισούται μόνο με τον όγκο του βυθισμένου μέρους και δεν μετράει τον συνολικό όγκο· επομένως πρέπει να βυθιστεί εντελώς.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, 'Ένα 【ανοιχτό (χωρίς καπάκι)】 χοντρό ξύλινο κουτί είναι φτιαγμένο από σανίδες πάχους ' + th + ' cm και οι εξωτερικές του διαστάσεις είναι μήκος ' + outL + ' cm και πλάτος ' + outW + ' cm και ύψους ' + outH + ' cm. Ποια είναι η χωρητικότητά του σε cm³;',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        'Κλασική παγίδα δύσκολων θεμάτων! «Χωρίς καπάκι» σημαίνει ότι μόνο ο πάτος έχει ξύλο, ενώ το πάνω μέρος είναι ανοιχτό: Εσωτερικό μήκος = ' + outL + ' − 2×' + th + ' = 20 cm, Εσωτερικό πλάτος = ' + outW + ' − 2×' + th + ' = 15 cm, Εσωτερικό ύψος (αφαιρούμε 1 φορά το πάχος) = ' + outH + ' − ' + th + ' = 10 cm! Χωρητικότητα = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'Χοντρό ξύλινο κουτί χωρίς καπάκι (αφαιρούμε 1 φορά το πάχος από το ύψος)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'Οι εσωτερικές διαστάσεις ενός ορθογώνιου παραλληλεπίπεδου χαρτοκιβωτίου είναι μήκος ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + Hh + ' cm. Πόσα κυβικά τουβλάκια ακμής ' + s + ' cm μπορούν να χωρέσουν μέσα το πολύ;',
        ans + ' μήλα', [wrong + ' μήλα', (ans + 4) + ' μήλα', (ans * 2) + ' μήλα'],
        'Συχνή παγίδα «ακέραιης διαίρεσης ανά πλευρά»! Δεν διαιρούμε απευθείας τους όγκους (θα έβγαινε λάθος ' + wrong + ' κομμάτια), αλλά ελέγχουμε πόσα χωράνε σε κάθε διάσταση: μήκος 11÷3=3, πλάτος 7÷3=2, ύψος 8÷3=2 στρώσεις, οπότε χωράνε το πολύ 3 × 2 × 2 = ' + ans + ' μήλα.',
        { mode: 'mc', trap: 'Ακέραιο πλήθος κυβάκια ανά διάσταση' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, 'Μήκος ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + boxH + ' cm περιείχε αρχικά νερό βάθους ' + h1 + ' cm. Όταν βυθίζουμε εντελώς μια μεγάλη πέτρα, το δοχείο γεμίζει και ξεχειλίζουν ' + overflow + ' mL νερό. Ποιος είναι ο όγκος της μεγάλης πέτρας σε cm³;',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        'Παγίδα διπλού υπολογισμού με υπερχείλιση: Όγκος μεγάλης πέτρας = Κενός όγκος που γέμισε + Νερό που ξεχείλισε = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: 'Τοποθέτηση σώματος σε μισογεμάτο δοχείο που προκαλεί υπερχείλιση' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, 'Ένα ορθογώνιο παραλληλεπίπεδο δοχείο νερού έχει εσωτερικά «μήκος 0.5 m» και «πλάτος 20 cm». Αφού βυθίσουμε εντελώς ένα μοντέλο, η στάθμη του νερού ανεβαίνει κατά « ' + (dhCm * 10) + ' mm». Ποιος είναι ο όγκος του μοντέλου σε cm³;',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'Πρώτα μετατρέπουμε όλα σε εκατοστά (cm): 0.5 m = 50 cm, ' + (dhCm * 10) + ' mm = ' + dhCm + ' cm· Όγκος = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'Ανάμειξη τριών μονάδων μέτρησης: μέτρα (m), εκατοστά (cm), χιλιοστά (mm)' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, 'Μήκος ' + L + ' cm και πλάτος ' + W + ' cm περιείχε αρχικά νερό βάθους ' + h1 + ' cm. Αφού βάλουμε μια διακοσμητική πέτρα όγκου ' + vol + ' cm³ (βυθίζεται εντελώς χωρίς να ξεχειλίσει νερό), σε πόσα cm 【ανεβαίνει τώρα】 το βάθος του νερού;',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        'Παγίδα εκφώνησης: «ανέβηκε κατά» είναι ' + dh + ' cm, αλλά η ερώτηση ζητά «ανέβηκε στα», άρα το νέο βάθος νερού = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: 'Παγίδα λέξεων-κλειδιών: «ανέβηκε κατά» έναντι «ανέβηκε στα»' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, 'Ένα δοχείο νερού με εμβαδόν βάσης 100 cm² είχε αρχικό βάθος νερού ' + h0 + ' cm. Όταν βάλουμε πρώτα μια μεγάλη μπάλα, το βάθος ανεβαίνει στα ' + h1 + ' cm· έπειτα βάζουμε και μια μικρή μπάλα (και οι δύο είναι εντελώς βυθισμένες) και το βάθος ανεβαίνει στα ' + h2 + ' cm. Ποιος είναι ο όγκος της μπίλιας σε cm³;',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        'Η μπίλια ανέβασε τη στάθμη του νερού μόνο από ' + h1 + ' cm σε ' + h2 + ' cm, άρα ο όγκος της μπίλιας = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (μην αφαιρέσετε το αρχικό βάθος νερού ' + h0 + ' cm)。',
        { mode: 'fill', trap: 'Όταν βάζουμε δύο αντικείμενα διαδοχικά, μετράμε μόνο τη δεύτερη διαφορά στάθμης' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, 'Σε ένα δοχείο υπερχείλισης γεμάτο νερό, αν βάλουμε 1 μεγάλη σιδερένια μπίλια και 2 μικρές, υπερχειλίζουν ' + w1 + ' mL νερό· αν βάλουμε 1 μεγάλη και 5 μικρές σιδερένιες μπίλιες, υπερχειλίζουν ' + w2 + ' mL νερό. Ποιος είναι ο όγκος κάθε μεγάλης σιδερένιας μπίλιας σε cm³;',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        'Η διαφορά των δύο περιπτώσεων είναι 3 μικρές μπίλιες: (' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³· μεγάλη μπίλια = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'Μέθοδος εκτόπισης νερού: απαλοιφή για εύρεση όγκου μεγάλης και μικρής μπίλιας' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, 'Η δεξαμενή Α έχει μήκος ' + L1 + ' cm και πλάτος ' + W1 + ' cm και περιέχει νερό βάθους ' + h1 + ' cm. Αν αδειάσουμε όλο το νερό της δεξαμενής Α στην άδεια δεξαμενή Β μήκους ' + L2 + ' cm και πλάτος ' + W2 + ' cm, ποιο θα είναι το βάθος του νερού στη δεξαμενή Β σε cm;',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Ο όγκος του νερού παραμένει σταθερός: ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³· βάθος νερού στη δεξαμενή Β = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: 'Μεταγγίζοντας νερό σε άλλο δοχείο, ο όγκος παραμένει σταθερός' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, η διάμετρος του κύκλου είναι ' + d + ' cm. Βρείτε την περιφέρεια του κύκλου. (Θεωρήστε π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        'Περιφέρεια = π × διάμετρος = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, η ακτίνα του κύκλου είναι ' + r + ' cm. Βρείτε την περιφέρεια του κύκλου. (Θεωρήστε π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'Βρίσκουμε πρώτα τη διάμετρο από την ακτίνα: ' + r + ' × 2 = ' + (2 * r) + ' cm· περιφέρεια = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, 'Ένα κυκλικό πιάτο έχει διάμετρο ' + d + ' cm. Πόση είναι η περιφέρειά του σε cm; (Θεωρήστε π = 22/7)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        'Η διάμετρος είναι πολλαπλάσιο του 7, οπότε με π = 22/7 γίνεται απλοποίηση με ακρίβεια: ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Ένα κυκλικό παρτέρι έχει ακτίνα ' + r + ' m. Αν βάλουμε περίφραξη γύρω από το παρτέρι, πόσα m σύρμα θα χρειαστεί; (Θεωρήστε π = 22/7)',
        c + ' m', [(c / 2) + ' m', (r * 2) + ' m', (c + 22) + ' m'],
        'Περιφέρεια = 2 × ' + r + ' × 22/7 = ' + c + ' m.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Η περιφέρεια ενός κύκλου είναι ' + H.fmt(c) + ' cm. Πόση είναι η διάμετρός του σε cm; (Θεωρήστε π = 3.14)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        'Διάμετρος = περιφέρεια ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Ένα σκοινί μήκους ' + c + ' cm σύρμα σχηματίζει ακριβώς έναν κύκλο. Πόση είναι η ακτίνα αυτού του κύκλου σε cm; (Θεωρήστε π = 22/7)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        'Διάμετρος = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm· ακτίνα = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, 'Η διάμετρος της ρόδας ενός ποδηλάτου είναι ' + d + ' cm. Η ρόδα κύλησε μπροστά ' + turns + ' στροφές. Πόσα m προχώρησε συνολικά; (Θεωρήστε π = ' + piLbl + ')',
        H.fmt(distM) + ' m', [H.fmt(H.rd(distM * 100, 1)) + ' m', H.fmt(H.rd(distM / 2, 2)) + ' m', H.fmt(H.rd(distM * 2, 2)) + ' m'],
        'Απόσταση 1 στροφής = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' στροφές = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' m (θυμηθείτε να μετατρέψετε σε m!).',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, 'Σχετικά με τις ιδιότητες του κύκλου, ποια από τις παρακάτω προτάσεις είναι 【ΣΩΣΤΗ】;',
        'Στον ίδιο κύκλο, η διάμετρος είναι 2 φορές η ακτίνα και ο κύκλος έχει άπειρους άξονες συμμετρίας',
        ['Η ακριβής τιμή του π είναι ίση με 3.14', 'Το π ενός μεγάλου κύκλου είναι μεγαλύτερο από το π ενός μικρού κύκλου', 'Ο κύκλος έχει μόνο 4 άξονες συμμετρίας'],
        'Ανεξάρτητα από το μέγεθος του κύκλου, το π είναι ένας σταθερός άρρητος αριθμός (περίπου 3.14159…), το 3.14 είναι μόνο προσέγγιση· ο κύκλος έχει άπειρους άξονες συμμετρίας.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, 'Η διάμετρος του μεγάλου κύκλου είναι ' + d1 + ' cm και του μικρού κύκλου είναι ' + d2 + ' cm. Πόσα cm μεγαλύτερη είναι η περιφέρεια του μεγάλου κύκλου από του μικρού; (Θεωρήστε π = 22/7)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        'Διαφορά περιφέρειας = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'Ο λεπτοδείκτης ενός ρολογιού τοίχου έχει μήκος ' + r + ' cm. Σε 1 ώρα, πόσα cm διανύει η άκρη του λεπτοδείκτη; (Θεωρήστε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        'Το μήκος του λεπτοδείκτη είναι η ακτίνα ' + r + ' cm, σε 1 ώρα κάνει ακριβώς 1 πλήρη στροφή: 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'Αν η ακτίνα ενός κύκλου γίνει ' + k + ' φορές μεγαλύτερη, πόσες φορές μεγαλύτερη θα γίνει η περιφέρειά του;',
        k + ' φορές', [(k * k) + ' φορές', (k * 2) + ' φορές', 'Μένει ίδια'],
        'Επειδή C = 2πr, η περιφέρεια είναι ανάλογη της ακτίνας· αν η ακτίνα γίνει ' + k + ' φορές μεγαλύτερη, και η περιφέρεια γίνεται ' + k + ' φορές μεγαλύτερη (το εμβαδόν γίνεται ' + (k * k) + ' φορές μεγαλύτερο!).', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, 'Με ένα σύρμα μήκους ' + H.fmt(rope) + ' cm σπάγκος τυλίγεται ακριβώς γύρω από τον κυκλικό κορμό ενός δέντρου ' + wraps + ' φορές. Πόση είναι η διάμετρος της τομής του κορμού σε cm; (Θεωρήστε π = 3.14)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'Βρίσκουμε πρώτα την περιφέρεια για 1 στροφή: ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm· διάμετρος = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' Με ένα σύρμα μήκους ' + total + ' cm σπάγκος τυλίχθηκε γύρω από ένα κυλινδρικό κουτί ' + wraps + ' φορές και περίσσεψαν ' + extra + ' cm. Πόση είναι η διάμετρος της βάσης του κουτιού σε cm; (Θεωρήστε π = 22/7)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'Αφαιρούμε πρώτα τα ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm που περίσσεψαν· διάμετρος = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: 'Αφαιρούμε πρώτα το σπάγκο που περίσσεψε και μετά διαιρούμε με τις στροφές' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'Από ένα ορθογώνιο χαρτί μήκους ' + L + ' cm και πλάτος ' + W + ' cm ορθογώνιο χαρτόνι κόβουμε τον 【ΜΕΓΑΛΥΤΕΡΟ】 δυνατό κύκλο. Πόση είναι η περιφέρεια αυτού του κύκλου σε cm; (Θεωρήστε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        'Η διάμετρος του μεγαλύτερου κύκλου περιορίζεται από τη μικρότερη πλευρά του ορθογωνίου (πλάτος ' + W + ' cm, ποτέ από το μήκος ' + L + ' cm)! Περιφέρεια = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: 'Μέγιστος κύκλος μέσα σε ορθογώνιο (διάμετρος = πλάτος)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'Ένας τροχός μέτρησης (trundle wheel) έχει ακτίνα ' + r + ' cm και κύλησε σε ευθύγραμμο διάδρομο μήκους ' + H.fmt(distM) + ' m. Πόσες στροφές έκανε ο τροχός; (Θεωρήστε π = 22/7)',
        turns + ' γύροι', [(turns * 2) + ' γύροι', H.fmt(turns / 100) + ' γύροι', (turns + 10) + ' γύροι'],
        'Περιφέρεια 1 στροφής = 2 × 35 × 22/7 = 220 cm = 2.2 m· αριθμός στροφών = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' στροφές (διπλή παγίδα: δίνεται ακτίνα + μετατροπή m/cm).',
        { mode: 'word', trap: 'Ακτίνα × 2 + ανάμειξη μονάδων m και cm' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, 'Ο λεπτοδείκτης ενός μεγάλου ρολογιού έχει μήκος ' + r + ' cm. Από τις 2:00 μ.μ. έως τις 2: ' + mins + ' , πόσα cm κινήθηκε η άκρη του λεπτοδείκτη; (Θεωρήστε π = 22/7)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        'Πέρασαν ' + mins + ' λεπτά, δηλαδή ' + H.frac(mins, 60) + ' της στροφής· απόσταση = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: 'Μετατροπή λεπτών ρολογιού σε κλάσμα στροφής' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, 'Ένα σύρμα που σχηματίζει ακριβώς ένα τετράγωνο πλευράς ' + side + ' cm ισιώνεται και ξανασχηματίζει έναν κύκλο. Πόση είναι η διάμετρος αυτού του κύκλου σε cm; (Θεωρήστε π = 22/7)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        'Το συνολικό μήκος του σύρματος παραμένει σταθερό = ' + side + ' × 4 = ' + c + ' cm· διάμετρος κύκλου = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: 'Από τετράγωνο σε κύκλο: η περίμετρος παραμένει σταθερή' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, 'Όπως φαίνεται στο σχήμα, ένας κύκλος είναι εγγεγραμμένος ακριβώς μέσα σε τετράγωνο πλευράς ' + s + ' cm. Βρείτε την περιφέρεια του κύκλου. (Θεωρήστε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        'Η διάμετρος του εγγεγραμμένου κύκλου ισούται με την πλευρά του τετραγώνου ' + s + ' cm (όχι με την ακτίνα!), περιφέρεια = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: 'Πλευρά τετραγώνου = διάμετρος εγγεγραμμένου κύκλου' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, 'Δένουμε σφιχτά με ένα σπάγκο 2 κυλινδρικά κουτιά αναψυκτικού που έχουν διάμετρο ' + d + ' cm το καθένα (χωρίς να υπολογίζουμε τον κόμπο). Πόσα cm σπάγκος χρειάζεται τουλάχιστον; (Θεωρήστε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        'Τα δύο ημικύκλια αριστερά και δεξιά σχηματίζουν μαζί 1 πλήρη περιφέρεια κύκλου (' + H.fmt(H.rd(d * pi, 2)) + ' cm), ενώ το πάνω και το κάτω ευθύ τμήμα έχουν μήκος από 1 διάμετρο το καθένα (2 × ' + d + ' = ' + (2 * d) + ' cm), σύνολο ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: 'Δέσιμο 2 κυλινδρικών κουτιών = 1 περιφέρεια + 2 διάμετροι' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, 'Ένα κυκλικό στάδιο έχει έναν εσωτερικό και έναν εξωτερικό διάδρομο (ομόκεντροι κύκλοι) που απέχουν ' + gap + ' m (ακτίνα εσωτερικού διαδρόμου 20 m). Μετά από 1 γύρο, πόσα m περισσότερα είναι ο εξωτερικός διάδρομος από τον εσωτερικό; (Θεωρήστε π = 3.14)',
        H.fmt(diff) + ' m', [H.fmt(H.rd(3.14 * gap, 2)) + ' m', gap + ' m', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' m'],
        'Η ακτίνα του εξωτερικού κύκλου είναι μεγαλύτερη από του εσωτερικού κατά ' + gap + ' m· διαφορά περιμέτρου = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' m (δεν εξαρτάται από την ακτίνα των 20 m του εσωτερικού!).',
        { mode: 'word', trap: 'Διαφορά περιμέτρου ομόκεντρων κύκλων = 2π × πλάτος' });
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
      return H.mkQ(1, 'Η διάμετρος ενός ημικυκλίου είναι ' + d + ' cm. Βρείτε το 【μήκος τόξου】 αυτού του ημικυκλίου (χωρίς τη διάμετρο, θεωρήστε π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        'Προσοχή, η ερώτηση ζητά μόνο το «μήκος τόξου»: μήκος τόξου ημικυκλίου = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, βρείτε την 【περίμετρο】 αυτού του ημικυκλίου διαμέτρου ' + d + ' cm. (Θεωρήστε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        'Περίμετρος ημικυκλίου = μήκος τόξου ημικυκλίου + διάμετρος = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, η ακτίνα του ημικυκλίου είναι ' + r + ' cm. Βρείτε την περίμετρο αυτού του ημικυκλίου. (Θεωρήστε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        'Περίμετρος ημικυκλίου = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (θυμηθείτε να προσθέσετε τις δύο ακτίνες, δηλαδή τη διάμετρο!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, βρείτε την περίμετρο αυτού του τεταρτοκυκλίου ακτίνας ' + r + ' cm. (Θεωρήστε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Περίμετρος τεταρτοκυκλίου = 1/4 περιφέρειας + δύο ακτίνες = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, ο στίβος αποτελείται από ένα ορθογώνιο στη μέση και δύο ημικύκλια αριστερά και δεξιά. Το ευθύ τμήμα έχει μήκος ' + straight + ' m και πλάτος (διάμετρος ημικυκλίου) ' + d + ' m. Πόσο είναι το συνολικό μήκος ενός γύρου του στίβου σε m; (Θεωρήστε π = 22/7)',
        ans + ' m', [(c + straight) + ' m', (c + 2 * straight + 2 * d) + ' m', (2 * (straight + d)) + ' m'],
        'Τα δύο ημικύκλια αριστερά και δεξιά σχηματίζουν 1 πλήρη περιφέρεια κύκλου (' + d + ' × 22/7 = ' + c + ' m), συν τα δύο ευθύγραμμα τμήματα πάνω και κάτω (' + straight + ' × 2 = ' + (2 * straight) + ' m), σύνολο ' + ans + ' m (μην προσθέσετε τις διακεκομμένες διαμέτρους!).',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'm') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Από μια στρογγυλή πίτσα (ακτίνα ' + r + ' cm) κόπηκε το 1/4. Πόση είναι η περίμετρος των υπόλοιπων 3/4 της πίτσας σε cm; (Θεωρήστε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Περίμετρος = 3/4 περιφέρειας + οι δύο ακτίνες της τομής = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, 'Ένας κυκλικός τομέας με επίκεντρη γωνία 60° και ακτίνα ' + r + ' cm, πόσο μήκος τόξου έχει σε cm; (Θεωρήστε π = ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 του κύκλου· μήκος τόξου = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Ένας κυκλικός τομέας με επίκεντρη γωνία 120° και ακτίνα ' + r + ' cm, πόση είναι η 【περίμετρός】 του σε cm; (Θεωρήστε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 περιφέρειας = ' + H.fmt(arc) + ' cm, προσθέτοντας τις δύο ακτίνες ' + (2 * r) + ' cm, περίμετρος = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'Μια αψιδωτή πόρτα αποτελείται από το κάτω ορθογώνιο πλάτους ' + d + ' cm και ύψους ' + sideH + ' cm και ένα επάνω ημικύκλιο διαμέτρου ' + d + ' cm. Βρείτε την εξωτερική περίμετρο ολόκληρης της πόρτας. (Θεωρήστε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        'Η εξωτερική περίμετρος περιλαμβάνει: μήκος τόξου ημικυκλίου (' + H.fmt(arc) + ') + αριστερή και δεξιά ευθεία πλευρά (' + (2 * sideH) + ') + κάτω πλευρά (' + d + ')= ' + H.fmt(ans) + ' cm (οι εσωτερικές ενώσεις δεν πρέπει να υπολογιστούν διπλά).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, 'Ένας αγρότης φράζει κατά μήκος ενός ευθύγραμμου τοίχου έναν ημικυκλικό λαχανόκηπο διαμέτρου ' + d + ' m (η πλευρά προς τον τοίχο δεν χρειάζεται φράχτη). Πόσα μέτρα φράχτη χρειάζονται; (Πάρε π = 22/7)',
        ans + ' m', [(ans + d) + ' m', (ans * 2) + ' m', (ans + d / 2) + ' m'],
        'Η διάμετρος εφάπτεται στον τοίχο, οπότε χρειάζεται μόνο το μήκος του ημικυκλικού τόξου: ' + d + ' × 22/7 ÷ 2 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, 'Ενώνουμε από άκρη σε άκρη δύο ημικυκλικά τόξα, το καθένα με διάμετρο ' + d + ' cm, σχηματίζοντας μια καμπύλη σε σχήμα «S». Ποιο είναι το συνολικό μήκος της καμπύλης σε cm; (Πάρε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Δύο ίδια ημικυκλικά τόξα μαζί ισούνται ακριβώς με 1 ολόκληρη περιφέρεια κύκλου: ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, 'Κόβουμε κατά μήκος της διαμέτρου ένα κυκλικό χαρτόνι διαμέτρου ' + d + ' cm σε δύο ημικύκλια. Κατά πόσα cm 【αυξήθηκε】 το άθροισμα των περιμέτρων των δύο ημικυκλίων σε σύγκριση με την αρχική περιφέρεια;',
        (d * 2) + ' cm', [d + ' cm', '0 cm (το άθροισμα των περιμέτρων δεν αλλάζει)', (d / 2) + ' cm'],
        'Η τομή προσθέτει «δύο διαμέτρους» ως νέες πλευρές, άρα το άθροισμα των περιμέτρων αυξάνεται κατά 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, 'Μια ημικυκλική ξύλινη πλάκα έχει ακτίνα ' + r + ' cm. Ποια είναι η περίμετρός της σε cm; (Πάρε π = 22/7)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        'Νο 1 παγίδα της ΣΤ΄ Δημοτικού! Στην περίμετρο του ημικυκλίου πρέπει να προστεθεί και η «διάμετρος (2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm (αν προστεθεί μόνο 1 ακτίνα ή ξεχαστεί η διάμετρος, χάνεται όλη η άσκηση).',
        { mode: 'mc', trap: 'Στην περίμετρο ημικυκλίου προσθέτουμε τη διάμετρο (2r)' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'Η περίμετρος ενός ημικυκλίου είναι ' + H.fmt(p) + ' cm. Βρες την ακτίνα αυτού του ημικυκλίου. (Πάρε π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        'Περίμετρος ημικυκλίου = (π + 2) × r· r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm (μη διαιρείς απευθείας με το π!).',
        { mode: 'word', trap: 'Εύρεση ακτίνας από περίμετρο ημικυκλίου (÷(π+2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' Έτρεξε γύρω από έναν στίβο με ευθύγραμμα τμήματα μήκους 90 m και ημικύκλια στα άκρα διαμέτρου 70 m για ' + laps + ' γύρους. Πόσα 【km】 έτρεξε συνολικά; (Πάρε π = 22/7)',
        totalKm + ' km', [(400 * laps) + ' km', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' km', H.fmt((400 * laps) / 100, 1) + ' km'],
        '1 γύρος = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 m· ' + laps + ' γύροι = ' + (400 * laps) + ' m = ' + totalKm + ' km (προσοχή στη μετατροπή m σε km: ÷ 1000!).',
        { mode: 'word', trap: 'Πολλοί γύροι στίβου + παγίδα μετατροπής m σε km' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'Ένα σχήμα περιβάλλεται στο πάνω μέρος από 1 μεγάλο ημικυκλικό τόξο διαμέτρου ' + D + ' cm και στο κάτω μέρος από 2 μικρά ημικυκλικά τόξα, καθένα διαμέτρου ' + (D / 2) + ' cm (χωρίς ευθύγραμμες πλευρές). Ποια είναι η περίμετρος αυτού του σχήματος σε cm; (Πάρε π = 22/7)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        'Μεγάλο ημικυκλικό τόξο = ' + (ans / 2) + ' cm· τα δύο μικρά ημικυκλικά τόξα μαζί ισούνται ακριβώς με 1 κύκλο διαμέτρου ' + (D / 2) + ' cm = ' + (ans / 2) + ' cm· συνολική περίμετρος = ' + ans + ' cm!',
        { mode: 'mc', trap: 'Μεγάλο ημικυκλικό τόξο + δύο μικρά ημικυκλικά τόξα (χωρίς ευθείες πλευρές)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, 'Από μια στρογγυλή πίτσα 【διαμέτρου】 ' + d + ' cm κόβεται ένας κυκλικός τομέας με επίκεντρη γωνία 90°. Ποια είναι η περίμετρος αυτού του τομέα σε cm; (Πάρε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        'Δίνεται η διάμετρος ' + d + ' cm (ακτίνα ' + r + ' cm): μήκος τόξου = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm, συν δύο ακτίνες (συνολικά ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: 'Περίμετρος τομέα 90° όταν δίνεται η διάμετρος' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, 'Για τον υπολογισμό της 【εξωτερικής περιμέτρου】 ενός στίβου που αποτελείται από ένα ορθογώνιο και δύο ημικύκλια αριστερά και δεξιά, ποιος τύπος είναι σωστός; (Έστω μήκος ευθύγραμμου τμήματος L και διάμετρος ημικυκλίου D)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        'Οι δύο διάμετροι βρίσκονται στο εσωτερικό του σχήματος και δεν ανήκουν στην εξωτερική περίμετρο, άρα υπολογίζουμε μόνο «1 ολόκληρη περιφέρεια κύκλου (πD) + 2 ευθύγραμμα τμήματα (2L)».',
        { mode: 'mc', trap: 'Μην υπολογίζεις εσωτερικές ενώσεις στην εξωτερική περίμετρο' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, 'Μια χάρτινη βεντάλια σε σχήμα «τεταρτημορίου κυκλικού δακτυλίου» έχει μεγάλη ακτίνα 14 cm και μικρή ακτίνα 7 cm. Βρες την περίμετρο της βεντάλιας. (Πάρε π = 22/7)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        'Εξωτερικό τόξο = 2×14×22/7÷4 = 22 cm· εσωτερικό τόξο = 2×7×22/7÷4 = 11 cm· οι δύο ευθύγραμμες πλευρές έχουν μήκος (14 − 7) = 7 cm η καθεμία, άρα σύνολο 22 + 11 + 7×2 = ' + ans + ' cm!',
        { mode: 'word', trap: 'Περίμετρος τμήματος δακτυλίου = εξωτερικό τόξο + εσωτερικό τόξο + 2×πλάτος' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, 'Με διαμέτρους τις τέσσερις πλευρές ενός τετραγώνου πλευράς ' + s + ' cm, σχεδιάζονται προς τα έξω 4 ημικύκλια σχηματίζοντας ένα τετράφυλλο λουλούδι. Βρες την 【εξωτερική περίμετρο】 του λουλουδιού. (Πάρε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Η εξωτερική περίμετρος αποτελείται μόνο από τα 4 ημικυκλικά τόξα (= 2 ολόκληρες περιφέρειες)· οι 4 πλευρές του τετραγώνου είναι εσωτερικές και δεν μετρούν! Περίμετρος = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: 'Εξωτερική περίμετρος τετράφυλλου = 2 περιφέρειες (χωρίς το εσωτερικό τετράγωνο)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, η ακτίνα του κύκλου είναι ' + r + ' cm. Βρες το εμβαδόν αυτού του κύκλου. (Πάρε π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Εμβαδόν κύκλου = π × ακτίνα × ακτίνα = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm² (μη γράψεις cm).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, η διάμετρος του κύκλου είναι ' + d + ' cm. Βρες το εμβαδόν αυτού του κύκλου. (Πάρε π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Πρώτα βρίσκουμε την ακτίνα: ' + d + ' ÷ 2 = ' + r + ' cm· εμβαδόν = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, 'Μια κυκλική λιμνούλα έχει ακτίνα ' + r + ' m. Ποιο είναι το εμβαδόν της επιφάνειας του νερού σε m²; (Πάρε π = 22/7)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        'Εμβαδόν = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, η ακτίνα του ημικυκλίου είναι ' + r + ' cm. Βρες το εμβαδόν αυτού του ημικυκλίου. (Πάρε π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Εμβαδόν ημικυκλίου = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm² (στο εμβαδόν δεν προσθέτουμε τη διάμετρο!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, βρες το εμβαδόν αυτού του τεταρτοκυκλίου ακτίνας ' + r + ' cm. (Πάρε π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        'Εμβαδόν τεταρτοκυκλίου = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, ένας ομόκεντρος κυκλικός δακτύλιος έχει μεγάλη ακτίνα ' + R + ' cm και μικρή ακτίνα ' + r + ' cm. Βρες το εμβαδόν του χρωματισμένου δακτυλίου. (Πάρε π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        'Εμβαδόν δακτυλίου = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm² (μην υπολογίσεις κατά λάθος π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, 'Χωρίζουμε έναν κύκλο ακτίνας ' + r + ' cm σε πολλά ίσα μικρά κυκλικά τομεία και τα ενώνουμε ώστε να σχηματίσουν περίπου ένα ορθογώνιο. Τι πλησιάζουν το «μήκος» και το «πλάτος» αυτού του ορθογωνίου;',
        'Μήκος = μισή περιφέρεια (πr), Πλάτος = ακτίνα (r)',
        ['Μήκος = ολόκληρη περιφέρεια (2πr), Πλάτος = ακτίνα (r)', 'Μήκος = διάμετρος (2r), Πλάτος = ακτίνα (r)', 'Μήκος = μισή περιφέρεια (πr), Πλάτος = διάμετρος (2r)'],
        'Αφού σχηματιστεί το ορθογώνιο, η πάνω και η κάτω πλευρά αποτελούνται από το μισό της περιφέρειας η καθεμία, άρα μήκος = πr και πλάτος = r, από όπου προκύπτει εμβαδόν κύκλου = πr × r = πr².', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, 'Ένα κυκλικό παρτέρι έχει περιφέρεια ' + H.fmt(c) + ' m. Ποιο είναι το εμβαδόν του σε m²; (Πάρε π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Βήματα: (1) Ακτίνα = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' m· (2) Εμβαδόν = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, το τετράγωνο έχει πλευρά ' + s + ' cm και περιέχει τον μεγαλύτερο δυνατό εγγεγραμμένο κύκλο. Βρες το εμβαδόν του γκρίζου σκιασμένου μέρους. (Πάρε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        'Σκιασμένο εμβαδόν = εμβαδόν τετραγώνου − εμβαδόν κύκλου = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, 'Βρες το εμβαδόν ενός κυκλικού τομέα ακτίνας ' + r + ' cm και επίκεντρης γωνίας ' + deg + ' °. (Πάρε π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Εμβαδόν τομέα = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, ένα γήπεδο αποτελείται από ένα μεσαίο ορθογώνιο μήκους ' + L + ' μέτρα και πλάτος ' + d + ' m και δύο ημικύκλια αριστερά και δεξιά. Βρες το συνολικό εμβαδόν του γηπέδου. (Πάρε π = 22/7)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        'Τα δύο ημικύκλια στα άκρα σχηματίζουν 1 κύκλο ακτίνας 7 m (154 m²) + το μεσαίο ορθογώνιο (' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'm') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, 'Ένα πρόβατο είναι δεμένο με σχοινί μήκους ' + rope + ' m σε έναν πάσσαλο στο κέντρο ενός επίπεδου λιβαδιού. Πόσο είναι το μέγιστο εμβαδόν χορταριού που μπορεί να φάει; (Πάρε π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Το μήκος του σχοινιού ' + rope + ' m είναι η ακτίνα του κύκλου: εμβαδόν = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'Αν η διάμετρος ενός κύκλου γίνει ' + k + ' φορές μεγαλύτερη, πόσες φορές θα αυξηθεί το 【εμβαδόν】 του;',
        (k * k) + ' φορές', [k + ' φορές', (k * 2) + ' φορές', (k * k * k) + ' φορές'],
        'Το εμβαδόν είναι ανάλογο του τετραγώνου της ακτίνας (διαμέτρου)! Όταν μεγαλώνει ' + k + ' φορές, το εμβαδόν μεγαλώνει ' + k + ' × ' + k + ' = ' + (k * k) + ' φορές (μην το μπερδέψεις με την περιφέρεια επιλέγοντας ' + k + ' φορές).',
        { mode: 'mc', trap: 'Το εμβαδόν μεταβάλλεται με το τετράγωνο της ακτίνας (k² φορές)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, 'Γύρω από μια κυκλική λιμνούλα ακτίνας ' + r + ' m κατασκευάστηκε ένα κυκλικό μονοπάτι πλάτους ' + road + ' m. Ποιο είναι το εμβαδόν αυτού του μονοπατιού σε m²; (Πάρε π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'Πρώτα βρίσκουμε την εξωτερική ακτίνα R = ' + r + ' + ' + road + ' = ' + R + ' m· εμβαδόν μονοπατιού = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: 'Εξωτερική ακτίνα δακτυλίου = εσωτερική ακτίνα + πλάτος μονοπατιού' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, 'Κατά τον υπολογισμό του εμβαδού ενός κύκλου ακτίνας ' + r + ' cm, η ' + H.pick(H.NAMES) + ' υπολόγισε κατά λάθος «3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + ' ». Κατά πόσα cm² είναι μεγαλύτερη η σωστή απάντηση από τη δική της; (Πάρε π = 3.14)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        'Σωστό εμβαδόν κύκλου = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm², μεγαλύτερο από τη λανθασμένη περιφέρεια κατά ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'Διάκριση r² (εμβαδόν) από 2r (περιφέρεια)' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, 'Αφού χωρίσουμε έναν κύκλο σε ίσα μέρη και σχηματίσουμε περίπου ένα ορθογώνιο, η περίμετρος του ορθογωνίου είναι 【μεγαλύτερη κατά ' + (2 * r) + ' cm】 από την αρχική περιφέρεια. Ποιο ήταν το αρχικό εμβαδόν αυτού του κύκλου σε cm²; (Πάρε π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Τα δύο επιπλέον πλάτη του ορθογωνίου είναι ακριβώς «2 ακτίνες»! Άρα r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm, εμβαδόν κύκλου = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: 'Επιπλέον περίμετρος ορθογωνίου = 2r για εύρεση εμβαδού' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, 'Μέσα σε έναν κύκλο διαμέτρου ' + d + ' cm, σχεδιάζεται το 【μεγαλύτερο】 δυνατό τετράγωνο (η διαγώνιος είναι η διάμετρος). Ποιο είναι το εμβαδόν του υπόλοιπου μέρους του κύκλου έξω από το τετράγωνο σε cm²; (Πάρε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        'Εμβαδόν κύκλου = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²· το εγγεγραμμένο τετράγωνο χωρίζεται σε δύο τρίγωνα βάσης ' + d + ' και ύψους ' + r + ' , με εμβαδόν = ' + d + ' × ' + r + ' = ' + sqArea + ' cm²· υπόλοιπο = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Εμβαδόν μέγιστου εγγεγραμμένου τετραγώνου = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, 'Με τρία σύρματα ακριβώς ίδιου μήκους, φτιάχνουμε έναν κύκλο, ένα τετράγωνο και ένα ορθογώνιο. Ποιο σχήμα έχει το 【μεγαλύτερο】 εμβαδόν;',
        'Κύκλος', ['Τετράγωνο', 'Ορθογώνιο', 'Και τα τρία σχήματα έχουν το ίδιο εμβαδόν'],
        'Θεώρημα ισοπεριμετρίας: με την ίδια περίμετρο, όσο περισσότερες πλευρές έχει ένα κανονικό πολύγωνο τόσο μεγαλύτερο είναι το εμβαδόν του, και ο κύκλος έχει το μεγαλύτερο (κύκλος > τετράγωνο > ορθογώνιο).',
        { mode: 'mc', trap: 'Σύγκριση εμβαδού με ίδια περίμετρο (μεγαλύτερος ο κύκλος)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, 'Μέσα σε ένα τετράγωνο πλευράς ' + r + ' cm, με κέντρα δύο απέναντι κορυφές και ακτίνα ' + r + ' cm, σχεδιάζονται δύο τεταρτοκύκλια που επικαλύπτονται σχηματίζοντας ένα σκιασμένο σχήμα «φύλλου». Βρες το εμβαδόν του σκιασμένου φύλλου. (Πάρε π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        'Κλασικό πρόβλημα επικάλυψης! Επικαλυπτόμενο φύλλο = 2 × εμβαδόν τεταρτοκυκλίου − εμβαδόν τετραγώνου = εμβαδόν ημικυκλίου − εμβαδόν τετραγώνου = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Εμβαδόν επικαλυπτόμενου φύλλου (ημικύκλιο − τετράγωνο)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, 'Ένα τετράγωνο έχει εμβαδόν ' + sq + ' cm². Αν σχεδιάσουμε έναν κύκλο με ακτίνα την πλευρά αυτού του τετραγώνου, ποιο είναι το εμβαδόν του κύκλου σε cm²; (Πάρε π = 3.14)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'Προχωρημένη μέθοδος αντικατάστασης: εμβαδόν τετραγώνου = πλευρά × πλευρά = r² = ' + sq + ' cm²! Δεν χρειάζεται να βρούμε το r, αντικαθιστούμε απευθείας στο εμβαδόν κύκλου = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'Αντικατάσταση r² για εύρεση εμβαδού κύκλου' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'Ένα λεωφορείο διένυσε στον αυτοκινητόδρομο ' + d + ' km σε ' + t + ' ώρες. Ποια είναι η μέση ταχύτητα του λεωφορείου σε km/h;',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        'Ταχύτητα = Απόσταση ÷ Χρόνος = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' Με ταχύτητα ' + v + ' m/s τρέχει στον στίβο για ' + t + ' δευτερόλεπτα. Πόσα μέτρα έτρεξε συνολικά;',
        d + ' m', [(d + v) + ' m', H.fmt(H.rd(t / v, 1)) + ' m', (v + t) + ' m'],
        'Απόσταση = Ταχύτητα × Χρόνος = ' + v + ' × ' + t + ' = ' + d + ' m.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'Ένα φεριμπότ ταξιδεύει με ταχύτητα ' + v + ' km/h διανύει ' + H.fmt(d) + ' km. Πόσες ώρες χρειάζεται;',
        H.fmt(t) + ' ώρες', [H.fmt(t + 1) + ' ώρες', H.fmt(d * v) + ' ώρες', H.fmt(H.rd(t / 2, 2)) + ' ώρες'],
        'Χρόνος = Απόσταση ÷ Ταχύτητα = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' ώρες.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, το διάγραμμα διαδρομής με ποδήλατο — ' + H.pick(H.NAMES) + '. Πόσα λεπτά έκανε στάση (ξεκούραση) στη μέση της διαδρομής;',
        restMin + ' λεπτά', [Math.round(t1 * 60) + ' λεπτά', Math.round(t3 * 60) + ' λεπτά', '0 λεπτά'],
        'Στο διάγραμμα διαδρομής, το οριζόντιο τμήμα δείχνει σταθερή απόσταση (στάση/ξεκούραση): από ' + t1 + ' ώρες έως ' + t2 + ' ώρες, σύνολο ' + H.fmt(t2 - t1) + ' ώρες = ' + restMin + ' λεπτά.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, 'ώρες', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, 'Σύμφωνα με το παρακάτω διάγραμμα διαδρομής, βρες τη μέση ταχύτητα για τις πρώτες ' + t1 + ' ώρες σε km/h:',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        'Στις πρώτες ' + t1 + ' ώρες διάνυσε ' + d1 + ' km, Ταχύτητα = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, 'ώρες', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, 'Μετάτρεψε την ταχύτητα ' + ms + ' m/s σε km/h:', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 ώρα = 3600 δευτερόλεπτα, 1 km = 1000 m: ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, 'Ένα τρένο του μετρό κινείται με ταχύτητα ' + kmh + ' km/h. Πόσα μέτρα διανύει κάθε δευτερόλεπτο (m/s);',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, 'Ένα αυτοκίνητο κινήθηκε με ταχύτητα ' + v + ' km/h για ' + mins + ' λεπτά. Πόσα km διάνυσε συνολικά;',
        d + ' km', [(v * mins) + ' km', (d * 2) + ' km', (v / mins) + ' km'],
        'Πρώτα κάνουμε το ' + mins + ' λεπτά σε ώρες: ' + mins + '/60 = ' + H.frac(mins, 60) + ' ώρες· Απόσταση = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' km.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'Δύο αυτοκίνητα Α και Β ξεκινούν ταυτόχρονα από δύο πόλεις που απέχουν ' + d + ' km, κινούμενα αντίθετα το ένα προς το άλλο. Το Α έχει ταχύτητα ' + v1 + ' km/h και το Β έχει ταχύτητα ' + v2 + ' km/h. Μετά από πόσες ώρες θα συναντηθούν;',
        t + ' ώρες', [(t + 1) + ' ώρες', H.fmt(H.rd(d / v1, 1)) + ' ώρες', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' ώρες'],
        'Χρόνος συνάντησης = Συνολική απόσταση ÷ Άθροισμα ταχυτήτων = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' ώρες.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'Ένα φορτηγό και ένα αυτοκίνητο ξεκινούν ταυτόχρονα από τον ίδιο σταθμό προς την ίδια κατεύθυνση. Το αυτοκίνητο έχει ταχύτητα ' + v1 + ' km/h και το φορτηγό ταχύτητα ' + v2 + ' km/h，' + t + ' ώρες, πόσα km απέχουν τα δύο οχήματα;',
        gap + ' km', [((v1 + v2) * t) + ' km', (v1 - v2) + ' km', (gap + 10) + ' km'],
        'Απόσταση στην ίδια κατεύθυνση = (Διαφορά ταχυτήτων) × Χρόνος = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' km.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, 'Τέσσερις μαθητές συμμετείχαν στον τελικό των 100 m. Με βάση τους παρακάτω χρόνους, ποιος μαθητής είχε τη «μεγαλύτερη» ταχύτητα;',
        'Γιώργος: 14.8 δευτ.',
        ['Νίκος: 15.4 δευτ.', 'Κώστας: 16.1 δευτ.', 'Μάριος: 15.05 δευτ.'],
        'Για την ίδια απόσταση, όσο μικρότερος είναι ο χρόνος, τόσο μεγαλύτερη είναι η ταχύτητα! Τα 14.8 δευτ. είναι ο μικρότερος χρόνος, άρα ο Γιώργος είναι ο πιο γρήγορος.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, 'Ένα σχολικό λεωφορείο αναχώρησε από το σχολείο στις 9:15 π.μ. και έφτασε στον προορισμό στις 10:45 π.μ., διανύοντας συνολικά ' + d + ' km. Ποια είναι η μέση ταχύτητά του σε km/h;',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        'Χρόνος διαδρομής = 10:45 − 9:15 = 1 ώρα και 30 λεπτά = 1.5 ώρες (προσοχή, ΟΧΙ 1.3 ώρες!)· Ταχύτητα = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, 'Ένα αυτοκίνητο πηγαίνει από το μέρος Α στο μέρος Β, που απέχει ' + pack.d + ' km, με ταχύτητα ' + pack.v1 + ' km/h, και επιστρέφει στο Α από τον ίδιο δρόμο με ταχύτητα ' + pack.v2 + ' km/h. Ποια είναι η μέση ταχύτητα για όλη τη διαδρομή (μετ\' επιστροφής) σε km/h;',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        'Κλασική παγίδα! Μέση ταχύτητα = Συνολική απόσταση ÷ Συνολικός χρόνος, ΔΕΝ πρέπει ποτέ να κάνουμε απλώς (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '! Συνολική απόσταση = ' + (pack.d * 2) + ' km, Συνολικός χρόνος = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' ώρες, Μέση ταχύτητα = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: 'Μέση ταχύτητα μετ\' επιστροφής = Συνολική απόσταση ÷ Συνολικός χρόνος' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' Περπατώντας από το σπίτι προς μέρος που απέχει ' + d + ' m (' + H.pick(H.PLACES) + ') για να πάρει ένα βιβλίο και επιστρέφοντας αμέσως από τον ίδιο δρόμο, το «πήγαινε-έλα» πήρε συνολικά ' + tMin + ' λεπτά. Πόσα m περπατούσε κατά μέσο όρο ανά λεπτό;',
        ans + ' m/λεπτό', [(ans / 2) + ' m/λεπτό', (d * 2) + ' m/λεπτό', (ans + 20) + ' m/λεπτό'],
        'Κρυμμένο στοιχείο: «πήγαινε-έλα» = 2 διαδρομές! Συνολική απόσταση = ' + d + ' × 2 = ' + (d * 2) + ' m· Ταχύτητα = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' m/λεπτό.',
        { mode: 'fill', trap: 'Κρυμμένο στοιχείο: Απόσταση μετ\' επιστροφής × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, 'Σύμφωνα με το παρακάτω διάγραμμα διαδρομής (με ενδιάμεση στάση 1 ώρας), βρες τη μέση ταχύτητα για «όλη τη διαδρομή (από την αναχώρηση έως την άφιξη)» σε km/h:',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        'Στον παρονομαστή της μέσης ταχύτητας όλης της διαδρομής πρέπει να συμπεριληφθεί και ο χρόνος στάσης! Συνολική απόσταση 24 km ÷ Συνολικός χρόνος 3 ώρες = 8 km/h (αν αφαιρέσουμε τη στάση βγαίνει λανθασμένα 12 km/h).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, 'ώρες', 'km'), trap: 'Η μέση ταχύτητα όλης της διαδρομής περιλαμβάνει τον χρόνο στάσης' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, 'Ένα αυτοκίνητο κινήθηκε με ταχύτητα ' + v + ' km/h για 1 ώρα και 15 λεπτά. Πόσα km διάνυσε συνολικά;',
        H.fmt(d) + ' km', [H.fmt(H.rd(v * 1.15, 1)) + ' km', (v + 15) + ' km', H.fmt(v * 1.5) + ' km'],
        'Παγίδα εξηκονταδικού συστήματος χρόνου! 1 ώρα και 15 λεπτά = 1 και 15/60 = 1.25 ώρες (όχι 1.15 ώρες!)· Απόσταση = ' + v + ' × 1.25 = ' + H.fmt(d) + ' km.',
        { mode: 'fill', trap: '1 ώρα και 15 λεπτά = 1.25 ώρες (όχι 1.15)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'Ο γατόπαρδος τρέχει με ταχύτητα 25 m/s και το ταχύπλοο κινείται με 72 km/h. Ποιο είναι πιο γρήγορο και κατά πόσα km/h;',
        'Ο γατόπαρδος είναι πιο γρήγορος κατά 18 km/h',
        ['Το ταχύπλοο είναι πιο γρήγορο κατά 47 km/h', 'Έχουν την ίδια ταχύτητα', 'Ο γατόπαρδος είναι πιο γρήγορος κατά 10 km/h'],
        'Πρώτα μετατρέπουμε σε km/h: γατόπαρδος = 25 × 3.6 = 90 km/h, ταχύπλοο = 72 km/h, άρα ο γατόπαρδος είναι πιο γρήγορος κατά 90 − 72 = 18 km/h.',
        { mode: 'mc', trap: 'Σύγκριση μεικτών μονάδων km/h και m/s' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'Ένα φορτηγό ξεκινά με 40 km/h και μετά από ' + H.fmt(leadH) + ' ώρες, ένα αυτοκίνητο ξεκινά από το ίδιο σημείο στον ίδιο δρόμο με 60 km/h για να το προλάβει. Πόσες ώρες θα χρειαστεί το αυτοκίνητο για να φτάσει το φορτηγό;',
        H.fmt(catchT) + ' ώρες', [H.fmt(H.rd(gap / vFast, 1)) + ' ώρες', H.fmt(catchT + leadH) + ' ώρες', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' ώρες'],
        'Το φορτηγό προηγείται κατά 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km· κάθε ώρα η διαφορά μειώνεται κατά (60 − 40) = 20 km· Χρόνος συνάντησης = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' ώρες.',
        { mode: 'word', trap: 'Πρόβλημα καταδίωξης = Απόσταση προβαδίσματος ÷ Διαφορά ταχυτήτων' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, 'Ένα τρένο μήκους ' + train + ' m κινείται με ταχύτητα ' + v + ' m/s και διασχίζει ολόκληρη μια γέφυρα μήκους ' + bridge + ' m (από τη στιγμή που η μπροστινή άκρη μπαίνει στη γέφυρα μέχρι να βγει η ουρά). Πόσα δευτερόλεπτα χρειάζεται;',
        t + ' δευτερόλεπτα', [(bridge / v) + ' δευτερόλεπτα', ((bridge - train) / v) + ' δευτερόλεπτα', (t + 5) + ' δευτερόλεπτα'],
        'Κλασικό πρόβλημα τρένου σε γέφυρα: για πλήρη διέλευση διανύει «Μήκος γέφυρας + Μήκος τρένου» = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' m· Χρόνος = ÷ ' + v + ' = ' + t + ' δευτερόλεπτα.',
        { mode: 'word', trap: 'Απόσταση διέλευσης τρένου = Μήκος γέφυρας + Μήκος τρένου' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'Δύο πόλεις Α και Β απέχουν 300 km. Δύο αυτοκίνητα ξεκινούν ταυτόχρονα από τις δύο πόλεις το ένα προς το άλλο και συναντιούνται μετά από 2.5 ώρες. Αν η μέση ταχύτητα του Α είναι ' + v1 + ' km/h, ποια είναι η μέση ταχύτητα του Β σε km/h;',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        'Άθροισμα ταχυτήτων = 300 ÷ 2.5 = 120 km/h· Ταχύτητα Β = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: 'Εύρεση ταχύτητας ενός οχήματος σε πρόβλημα συνάντησης' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, 'Ποια από τις παρακάτω γωνίες είναι «μη κυρτή γωνία» (reflex angle);',
        ref + '°', ['90°', '135°', '180°'],
        'Μη κυρτή γωνία είναι η γωνία που είναι μεγαλύτερη από 180° και μικρότερη από 360°· οι 180° είναι ευθεία γωνία, οι 135° είναι αμβλεία γωνία και οι 90° είναι ορθή γωνία.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, η μικρότερη γωνία μεταξύ των δύο ημιευθειών είναι ' + deg + ' °. Βρες το μέτρο της εξωτερικής μη κυρτής γωνίας a:',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        'Πλήρης γωνία = 360°, μη κυρτή γωνία a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, δύο εφεξής γωνίες πάνω σε ευθεία είναι ' + deg + ' ° και a. Βρες το μέτρο της γωνίας a:',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        'Το άθροισμα εφεξής γωνιών πάνω σε ευθεία είναι ευθεία γωνία 180°: a = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, τρεις ημιευθείες τέμνονται σε ένα σημείο. Οι δύο γωνίες είναι ' + d1 + ' ° και ' + d2 + ' °. Βρες το μέτρο της γωνίας a:',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        'Άθροισμα γωνιών γύρω από ένα σημείο = 360° (πλήρης γωνία): a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, 'Μια ορθή γωνία χωρίζεται από μια ημιευθεία σε δύο γωνίες. Αν η μία είναι ' + d + ' °, πόσες μοίρες είναι η άλλη γωνία;',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        'Ορθή γωνία = 90°, η άλλη γωνία = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, 'απόγευμα ' + hr + ' η ώρα ακριβώς, πόσες μοίρες είναι η «μικρότερη γωνία» που σχηματίζουν ο ωροδείκτης και ο λεπτοδείκτης;',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        'Κάθε μεγάλη υποδιαίρεση του ρολογιού = 360° ÷ 12 = 30°, στις ' + hr + ' ακριβώς σχηματίζονται ' + Math.min(hr, 12 - hr) + ' τετράγωνα = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, 'Βάλε τις παρακάτω γωνίες στη σειρά από τη μικρότερη στη μεγαλύτερη (βαθμολογείται μόνο αν είναι όλες σωστές): ευθεία γωνία, μη κυρτή γωνία, αμβλεία γωνία, ορθή γωνία',
        'ορθή < αμβλεία < ευθεία < μη κυρτή',
        ['ορθή < ευθεία < αμβλεία < μη κυρτή', 'αμβλεία < ορθή < ευθεία < μη κυρτή', 'ορθή < αμβλεία < μη κυρτή < ευθεία'],
        'ορθή = 90° < αμβλεία (90°–180°) < ευθεία = 180° < μη κυρτή (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'Δύο εσωτερικές γωνίες ενός τριγώνου είναι ' + a + ' ° και ' + b + ' °. Πόσες μοίρες είναι η τρίτη εσωτερική γωνία;',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        'Άθροισμα γωνιών τριγώνου = 180°: 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'Η γωνία κορυφής ενός ισοσκελούς τριγώνου είναι ' + top + ' °. Πόσες μοίρες είναι η κάθε γωνία της βάσης;',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        'Οι δύο γωνίες της βάσης είναι ίσες: (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'Τρεις εσωτερικές γωνίες ενός τετραπλεύρου είναι ' + a + '°, ' + b + ' ° και ' + c + ' °. Πόσες μοίρες είναι η τέταρτη εσωτερική γωνία;',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        'Άθροισμα γωνιών τετραπλεύρου = 360°: 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? 'ευθεία γωνία (180°)' : (k === 3 ? '270° (μη κυρτή γωνία)' : 'πλήρης γωνία (360°)');
      return H.mkQ(1, k + ' ορθές γωνίες μαζί ισούνται με πόσες μοίρες;', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        'Κάθε ορθή γωνία είναι 90°, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: 'βόρεια', deg: 135, dir: 'δεξιόστροφα', ans: 'νοτιοανατολικά', w: ['βορειοανατολικά', 'νοτιοδυτικά', 'ανατολικά'] },
        { from: 'ανατολικά', deg: 225, dir: 'δεξιόστροφα', ans: 'βορειοδυτικά', w: ['νοτιοδυτικά', 'βορειοανατολικά', 'δυτικά'] },
        { from: 'νότια', deg: 135, dir: 'αριστερόστροφα', ans: 'βορειοανατολικά', w: ['βορειοδυτικά', 'νοτιοανατολικά', 'ανατολικά'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' Αρχικά κοίταζε προς ' + pack.from + '，' + pack.dir + ' Έστριψε ' + pack.deg + '°(' + (pack.deg / 45) + ' όγδοα της πλήρους στροφής). Προς ποια κατεύθυνση κοιτάζει τώρα;',
        pack.ans, pack.w, 'Κάθε στροφή 45° μετακινεί 1 θέση στις 8 κατευθύνσεις· στροφή ' + pack.deg + ' ° σημαίνει μετακίνηση κατά ' + (pack.deg / 45) + ' θέσεις προς ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' Μετρώντας με το μοιρογνωμόνιο μια φανερά μεγαλύτερη από ορθή «αμβλεία γωνία», διάβασε κατά λάθος την άλλη κλίμακα και έγραψε « ' + wrong + ' °». Πόσες μοίρες είναι στην πραγματικότητα αυτή η γωνία;',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        'Η εσωτερική και η εξωτερική κλίμακα του μοιρογνωμονίου είναι παραπληρωματικές (άθροισμα 180°)! Αφού το σχήμα δείχνει αμβλεία γωνία, η σωστή μέτρηση = 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: 'Λανθασμένη ανάγνωση κλίμακας μοιρογνωμονίου (άθροισμα 180°)' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, 'Τοποθετούμε τη μία πλευρά της γωνίας στην ένδειξη ' + s + ' ° της εσωτερικής κλίμακας του μοιρογνωμονίου, και η άλλη πλευρά δείχνει ' + e + ' ° στην εσωτερική κλίμακα. Πόσες μοίρες είναι η γωνία;',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        'Όταν δεν ξεκινάμε από το 0°, δεν μπορούμε να διαβάσουμε απευθείας ' + e + ' °! Το μέτρο της γωνίας = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: 'Μη μηδενική αφετηρία στο μοιρογνωμόνιο απαιτεί αφαίρεση' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, 'πρωί ' + hr + ' η ώρα ακριβώς, πόσες μοίρες είναι η «μη κυρτή γωνία» μεταξύ ωροδείκτη και λεπτοδείκτη;',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        'Πρόσεξε την εκφώνηση «μη κυρτή γωνία» (>180°)! Μικρότερη γωνία = ' + hr + ' × 30° = ' + small + ' °, μη κυρτή γωνία = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: 'Εύρεση «ανακλώμενης γωνίας» στο ρολόι αντί της μικρότερης γωνίας' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'Όταν μετράμε μια ανακλώμενη γωνία με ένα απλό ημικυκλικό μοιρογνωμόνιο, μετράμε πρώτα την εσωτερική μικρότερη γωνία ως ' + small + ' °· πόσες μοίρες είναι η ανακλώμενη γωνία;',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        'Σωστός τρόπος μέτρησης ανακλώμενης γωνίας: 360° − μικρότερη γωνία = 360° − ' + small + '° = ' + (360 - small) + ' ° (μην προσθέτετε 180° κατά λάθος!).',
        { mode: 'fill', trap: 'Ανακλώμενη γωνία = 360° − μικρότερη γωνία (όχι 180° + μικρότερη γωνία)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3:30', ans: '75°', w: ['90°', '60°', '105°'], note: 'Στις 3:30 ο λεπτοδείκτης δείχνει το 6 (180°) και ο ωροδείκτης είναι ακριβώς στη μέση μεταξύ 3 και 4 (105°), άρα η γωνία = 180° − 105° = 75° (σε καμία περίπτωση 90°!)' },
        { t: '2:30', ans: '105°', w: ['120°', '90°', '115°'], note: 'Στις 2:30 ο λεπτοδείκτης δείχνει το 6 (180°) και ο ωροδείκτης είναι ακριβώς στη μέση μεταξύ 2 και 3 (75°), άρα η γωνία = 180° − 75° = 105°' },
        { t: '1:30', ans: '135°', w: ['150°', '120°', '145°'], note: 'Στη 1:30 ο λεπτοδείκτης δείχνει το 6 (180°) και ο ωροδείκτης είναι ακριβώς στη μέση μεταξύ 1 και 2 (45°), άρα η γωνία = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, 'Όταν το ρολόι δείχνει « ' + pack.t + ' », πόσες μοίρες είναι η μικρότερη γωνία μεταξύ του ωροδείκτη και του λεπτοδείκτη;',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: 'Στη μισή ώρα ο ωροδείκτης έχει μετακινηθεί κατά 15°' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, 'Τρεις εφεξής γωνίες πάνω σε μια ευθεία είναι a, 2a και ' + extra + ' °· βρείτε το μέτρο της γωνίας «2a»:',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180° δίνει a = ' + a + ' °· προσοχή, η ερώτηση ζητά 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: 'Εξίσωση ευθείας γωνίας + ζητά 2a αντί για a' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, 'Δύο ευθείες τέμνονται σε ένα σημείο σχηματίζοντας τέσσερις γωνίες. Αν μία οξεία γωνία είναι ' + a + ' °, πόσες μοίρες είναι αντίστοιχα η εφεξής αμβλεία γωνία και η κατακορυφήν γωνία της;',
        'Εφεξής αμβλεία ' + (180 - a) + ' °, κατακορυφήν ' + a + '°',
        ['Εφεξής αμβλεία ' + a + ' °, κατακορυφήν ' + (180 - a) + '°', 'Εφεξής αμβλεία ' + (90 + a) + ' °, κατακορυφήν ' + a + '°', 'Και οι δύο είναι ' + (180 - a) + '°'],
        'Τεμνόμενες ευθείες: οι κατακορυφήν γωνίες είναι ίσες (' + a + ' °), ενώ οι εφεξής γωνίες στην ίδια ευθεία είναι παραπληρωματικές (180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: 'Συνδυασμός κατακορυφήν και εφεξής παραπληρωματικών γωνιών' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, 'Διπλώνουμε μια ορθογώνια λωρίδα χαρτιού προς τα πάνω κατά μήκος μιας τσάκισης, η οποία σχηματίζει με τη βάση γωνία ' + fold + ' °. Επειδή τα δύο στρώματα στην αναδίπλωση σχηματίζουν ίσες γωνίες, πόσες μοίρες είναι το υπόλοιπο ακάλυπτο μέρος της ευθείας γωνίας;',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        'Το δίπλωμα σχηματίζει στη βάση δύο ίσες γωνίες ' + fold + ' °, οπότε η υπόλοιπη γωνία = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: 'Κρυμμένες ίσες γωνίες σε δίπλωμα χαρτιού (αφαίρεση 2πλάσιας γωνίας)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, 'Ποια από τις παρακάτω περιγραφές αποδίδει ακριβέστερα τον ορισμό της «πλακόστρωσης» (Tessellation);',
        'Όταν καλύπτουμε ένα επίπεδο με σχήματα, δεν υπάρχουν κενά ούτε επικαλύψεις μεταξύ τους',
        ['Μπορεί να υπάρχουν μικρά κενά μεταξύ των σχημάτων, αρκεί να είναι τακτοποιημένα', 'Όλα τα σχήματα πρέπει υποχρεωτικά να είναι τετράγωνα', 'Τα σχήματα μπορούν να επικαλύπτουν το ένα το άλλο'],
        'Δύο βασικές προϋποθέσεις πλακόστρωσης: χωρίς κενά και χωρίς επικαλύψεις.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['Κανονικό πεντάγωνο', 'Κανονικό επτάγωνο', 'Κανονικό οκτάγωνο', 'Κανονικό δεκάγωνο']);
      return H.mkQ(1, 'Ποιο από τα παρακάτω κανονικά πολύγωνα ΔΕΝ μπορεί να πλακοστρώσει μόνο του το επίπεδο;',
        bad, ['Ισόπλευρο τρίγωνο', 'Τετράγωνο', 'Κανονικό εξάγωνο'],
        'Μόνο κανονικά πολύγωνα των οποίων η εσωτερική γωνία διαιρεί ακριβώς το 360° (ισόπλευρο τρίγωνο 60°, τετράγωνο 90°, κανονικό εξάγωνο 120°) μπορούν να πλακοστρώσουν μόνα τους!', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, 'Όταν κάνουμε πλακόστρωση με όμοια πολύγωνα, πόσες μοίρες πρέπει να είναι το άθροισμα όλων των εσωτερικών γωνιών που συναντώνται σε κάθε κοινή κορυφή;',
        '360°', ['180°', '270°', '90°'],
        'Για να κλείσει ο κύκλος γύρω από την κοινή κορυφή χωρίς κενά και επικαλύψεις, το άθροισμα των εσωτερικών γωνιών πρέπει να ισούται ακριβώς με μια πλήρη γωνία 360°.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, 'Κάθε εσωτερική γωνία ενός ισόπλευρου τριγώνου είναι 60°. Όταν πλακοστρώνουμε με αυτό, πόσα ισόπλευρα τρίγωνα συναντώνται σε κάθε κοινή κορυφή;',
        '6 αριθμοί', ['3 ημέρες', '4 αριθμοί', '5 αριθμοί'],
        '360° ÷ 60° = 6 τρίγωνα.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'Η κυψέλη των μελισσών σχηματίζεται από πλακόστρωση κανονικών εξαγώνων. Κάθε εσωτερική γωνία ενός κανονικού εξαγώνου είναι 120°· πόσα κανονικά εξάγωνα ενώνονται σε κάθε κορυφή;',
        '3 ημέρες', ['4 αριθμοί', '6 αριθμοί', '5 αριθμοί'],
        '360° ÷ 120° = 3 εξάγωνα (3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, 'Ποια από τις παρακάτω προτάσεις για την πλακόστρωση με τρίγωνα είναι σωστή;',
        'Οποιοδήποτε τρίγωνο (συμπεριλαμβανομένων των σκαληνών) μπορεί να πλακοστρώσει μόνο του το επίπεδο',
        ['Μόνο τα ισόπλευρα τρίγωνα μπορούν να πλακοστρώσουν μόνα τους το επίπεδο', 'Μόνο τα ορθογώνια και τα ισόπλευρα τρίγωνα μπορούν να κάνουν πλακόστρωση', 'Τα αμβλυγώνια τρίγωνα δεν μπορούν να πλακοστρώσουν μόνα τους το επίπεδο'],
        'Δύο όμοια τυχαία τρίγωνα αντιστραμμένα και ενωμένα σχηματίζουν ένα παραλληλόγραμμο, και κάθε παραλληλόγραμμο κάνει πλακόστρωση· άρα κάθε τρίγωνο μπορεί να πλακοστρώσει (άθροισμα γωνιών 180° × 2 = 360°)!', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, 'Από τα παρακάτω τέσσερα σχήματα, ποιο ΔΕΝ μπορεί να πλακοστρώσει μόνο του το επίπεδο;',
        'Κύκλος', ['Ακανόνιστο κυρτό τετράπλευρο', 'Τραπέζιο', 'Παραλληλόγραμμο'],
        'Κάθε τετράπλευρο (άθροισμα γωνιών 360°) μπορεί να ενώσει τις τέσσερις διαφορετικές γωνίες του σε ένα σημείο για πλακόστρωση· ο κύκλος έχει καμπύλο περίγραμμα και αφήνει πάντα κενά όταν εφάπτεται, άρα δεν μπορεί να πλακοστρώσει.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, 'Κάθε εσωτερική γωνία ενός κανονικού πενταγώνου είναι 108°. Αν ενώσουμε 3 κανονικά πεντάγωνα στην ίδια κορυφή, πόσων μοιρών κενό θα μείνει;',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°, που διαφέρει από την πλήρη γωνία 360° κατά 360° − 324° = 36° (αν βάλουμε 4ο θα ξεπεράσει τις 360° και θα επικαλύπτεται), άρα δεν μπορεί να πλακοστρώσει μόνο του!', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, 'Ενώνουμε 2 τετράγωνα (90° κάθε γωνία) και μερικά ισόπλευρα τρίγωνα (60° κάθε γωνία) στην ίδια κορυφή για συνδυασμένη πλακόστρωση. Πόσα ισόπλευρα τρίγωνα χρειάζονται σε αυτή την κορυφή;',
        '3 ημέρες', ['2 νομίσματα', '4 αριθμοί', '1 νόμισμα'],
        '2 × 90° = 180°, μένουν 360° − 180° = 180°, 180° ÷ 60° = 3 ισόπλευρα τρίγωνα.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, 'Κάθε εσωτερική γωνία ενός κανονικού οκταγώνου είναι 135°. Στη συνδυασμένη πλακόστρωση των πλακιδίων ενός εμπορικού κέντρου, κάθε κορυφή έχει 2 κανονικά οκτάγωνα και 1 κανονικό πολύγωνο. Τι σχήμα έχει αυτό το κανονικό πολύγωνο;',
        'Τετράγωνο (εσωτερική γωνία 90°)', ['Ισόπλευρο τρίγωνο (εσωτερική γωνία 60°)', 'Κανονικό πεντάγωνο (εσωτερική γωνία 108°)', 'Κανονικό εξάγωνο (εσωτερική γωνία 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°, και οι 90° αντιστοιχούν σε τετράγωνο!', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, 'Σε μια κορυφή συνδυασμένης πλακόστρωσης έχουν ήδη τοποθετηθεί 2 κανονικά εξάγωνα (120° κάθε γωνία). Πόσα ισόπλευρα τρίγωνα (60° κάθε γωνία) χρειάζονται ακόμα για να συμπληρωθούν οι 360°;',
        '2 νομίσματα', ['1 νόμισμα', '3 ημέρες', '4 αριθμοί'],
        '360° − 2 × 120° = 120°, 120° ÷ 60° = 2 ισόπλευρα τρίγωνα.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, 'Κόβουμε ένα καμπύλο κομμάτι από την αριστερή πλευρά ενός τετραγώνου και το μεταφέρουμε (μετατόπιση) στη δεξιά του πλευρά σχηματίζοντας ένα νέο σχήμα. Μπορεί αυτό το νέο σχήμα να πλακοστρώσει μόνο του το επίπεδο;',
        'Ναι, γιατί οι αριστερές και δεξιές προεξοχές και εσοχές ταιριάζουν ακριβώς χωρίς κενά',
        ['Όχι, γιατί δεν είναι πλέον κανονικό πολύγωνο', 'Όχι, γιατί τα καμπύλα σχήματα δεν μπορούν ποτέ να κάνουν πλακόστρωση', 'Μόνο σε συνδυασμό με τρίγωνα μπορεί να κάνει πλακόστρωση'],
        'Το σχήμα που δημιουργείται με κοπή και μετατόπιση διατηρεί πλήρως το εμβαδόν και την περιοδικότητα συναρμογής του· οι αριστερές και δεξιές εσοχές αλληλοσυμπληρώνονται, οπότε μπορεί να πλακοστρώσει μόνο του (αρχή της τέχνης του Έσερ).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, 'Ο δάσκαλος έδωσε στους μαθητές τέσσερα σετ πλακιδίων: Α (ρόμβος), Β (ορθογώνιο τραπέζιο), Γ (σκαληνό τρίγωνο), Δ (κανονικό πεντάγωνο). Πόσα από αυτά τα σετ μπορούν να πλακοστρώσουν μόνα τους το επίπεδο;',
        '3 σετ (Α, Β, Γ)', ['1 σετ (μόνο το Α)', '2 σετ (Α, Β)', '4 σετ (όλα)'],
        'Κάθε τρίγωνο και κάθε τετράπλευρο (συμπεριλαμβανομένων ρόμβου και τραπεζίου) μπορεί να πλακοστρώσει μόνο του! Μόνο το κανονικό πεντάγωνο (108° δεν διαιρεί το 360°) δεν μπορεί, άρα συνολικά 3 σετ.',
        { mode: 'mc', trap: 'Οποιοδήποτε τρίγωνο και τετράπλευρο μπορεί να κάνει πλακόστρωση' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, 'Κάθε εσωτερική γωνία ενός κανονικού δωδεκαγώνου είναι 150°. Αν ενώσουμε 2 κανονικά δωδεκάγωνα στην ίδια κορυφή και προσθέσουμε 1 κανονικό πολύγωνο ώστε να γίνει ακριβής πλακόστρωση, ποιο είναι αυτό το κανονικό πολύγωνο;',
        'Ισόπλευρο τρίγωνο (60°)', ['Τετράγωνο (90°)', 'Κανονικό εξάγωνο (120°)', 'Δεν μπορεί να γίνει πλακόστρωση'],
        '360° − 2 × 150° = 60°, άρα χωράει ακριβώς 1 ισόπλευρο τρίγωνο!',
        { mode: 'mc', trap: 'Συνδυασμένη πλακόστρωση 150° × 2 + 60° = 360°' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, 'Ποια από τις παρακάτω προτάσεις για την πλακόστρωση είναι ΛΑΘΟΣ;',
        'Μόνο τα κανονικά πολύγωνα με όλες τις πλευρές ίσες μπορούν να πλακοστρώσουν μόνα τους το επίπεδο',
        ['Τα κανονικά εξάγωνα και τα ισόπλευρα τρίγωνα μπορούν να κάνουν συνδυασμένη πλακόστρωση', 'Τα ορθογώνια τρίγωνα που προκύπτουν κόβοντας ένα ορθογώνιο κατά μήκος της διαγωνίου μπορούν να κάνουν πλακόστρωση', 'Οι κύκλοι δεν μπορούν να πλακοστρώσουν το επίπεδο χωρίς κενά'],
        'Προσοχή στην εκφώνηση: ζητά την 【ΛΑΘΟΣ】 επιλογή! Τα ορθογώνια, τα παραλληλόγραμμα, κάθε τραπέζιο και κάθε τρίγωνο δεν είναι κανονικά πολύγωνα, κι όμως όλα μπορούν να πλακοστρώσουν μόνα τους!',
        { mode: 'mc', trap: 'Αρνητική εκφώνηση «ποια είναι λάθος»' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, 'Ένας διάδρομος έχει μήκος ' + (L / 100) + ' μέτρα και πλάτος ' + (W / 100) + ' m, και καλύπτεται ολόκληρο το δάπεδό του με τετράγωνα πλακάκια πλευράς ' + s + ' cm. Πόσα πλακάκια χρειάζονται συνολικά;',
        cnt + ' μπισκότα', [((L * W) / s) + ' μπισκότα', (cnt / 10) + ' μπισκότα', (cnt * 10) + ' μπισκότα'],
        'Πρώτα μετατρέπουμε τα m σε cm: μήκος ' + L + ' cm ÷ 30 = ' + (L / s) + ' πλακάκια, πλάτος ' + W + ' cm ÷ 30 = ' + (W / s) + ' πλακάκια, σύνολο ' + cnt + ' πλακάκια (προσοχή στην ανάμειξη m και cm!).',
        { mode: 'word', trap: 'Πλακόστρωση με πλακάκια + μετατροπή m και cm' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'Σε ένα χρωματιστό σχέδιο πλακόστρωσης, κάθε κορυφή σχηματίζεται χωρίς κενά από 1 κανονικό εξάγωνο (120°), 2 τετράγωνα (90° το καθένα) και 1 άγνωστο κανονικό πολύγωνο. Πόσες μοίρες είναι κάθε εσωτερική γωνία του άγνωστου κανονικού πολυγώνου;',
        '60° (ισόπλευρο τρίγωνο)', ['90° (τετράγωνο)', '120° (κανονικό εξάγωνο)', '45°'],
        '360° − 120° − 90° × 2 = 60°, άρα είναι ισόπλευρο τρίγωνο!',
        { mode: 'fill', trap: 'Εύρεση εσωτερικής γωνίας σε συνδυασμένη πλακόστρωση τριών σχημάτων' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, 'Οι εσωτερικές γωνίες ενός παραλληλογράμμου είναι ' + a + ' ° και ' + b + ' °. Όταν κάνουμε πλακόστρωση με αυτό, κάθε κορυφή αποτελείται από 2 γωνίες των ' + a + ' ° και πόσες γωνίες των ' + b + ' °;',
        '2 νομίσματα', ['1 νόμισμα', '3 ημέρες', '4 αριθμοί'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360°, άρα χρειάζονται 2 γωνίες των ' + b + ' °.',
        { mode: 'fill', trap: 'Συμπλήρωση 360° με παραπληρωματικές γωνίες παραλληλογράμμου' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, 'Ποιος από τους παρακάτω συνδυασμούς κανονικών πολυγώνων ΔΕΝ μπορεί να σχηματίσει ακριβώς 360° σε μία κορυφή για πλακόστρωση;',
        '2 κανονικά πεντάγωνα (108°) + 1 κανονικό οκτάγωνο (135°)',
        ['1 κανονικό εξάγωνο (120°) + 4 ισόπλευρα τρίγωνα (60°)', '2 κανονικά οκτάγωνα (135°) + 1 τετράγωνο (90°)', '2 κανονικά δωδεκάγωνα (150°) + 1 ισόπλευρο τρίγωνο (60°)'],
        'Ελέγχουμε κάθε άθροισμα γωνιών: 2 × 108° + 135° = 351° ≠ 360° (μένει κενό 9°), ενώ οι υπόλοιπες τρεις επιλογές ισούνται ακριβώς με 360°!',
        { mode: 'mc', trap: 'Επαλήθευση αθροίσματος εσωτερικών γωνιών 360° για συνδυασμούς κανονικών πολυγώνων' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'Ένας πίνακας ανακοινώσεων έχει μήκος 120 cm και πλάτος 90 cm. Για να τον καλύψουμε χωρίς κενά με ίσα χαρτόνια σε σχήμα ορθογωνίου τριγώνου με κάθετες πλευρές 30 cm και 15 cm, πόσα τριγωνικά χαρτόνια χρειάζονται συνολικά;',
        cnt + ' αυτοκόλλητα', [(cnt / 2) + ' αυτοκόλλητα', (cnt * 2) + ' αυτοκόλλητα', '24 χαρτόνια'],
        '2 ορθογώνια τρίγωνα σχηματίζουν 1 ορθογώνιο 30 cm × 15 cm (450 cm²)· συνολικό εμβαδόν 10800 ÷ 225 = ' + cnt + ' αυτοκόλλητα.',
        { mode: 'word', trap: 'Καταμέτρηση πλακόστρωσης με ορθογώνια τρίγωνα ανά δύο σε ορθογώνιο' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, 'Αν κόψουμε έναν κύλινδρο οριζόντια, παράλληλα προς τη βάση του, τι σχήμα έχει η τομή που προκύπτει;',
        'Κύκλος ίδιου μεγέθους με τη βάση', ['Ορθογώνιο', 'Έλλειψη', 'Τρίγωνο'],
        'Όταν κόβουμε ένα πρίσμα ή κύλινδρο παράλληλα προς τη βάση, το σχήμα και το μέγεθος της τομής είναι πάντα ακριβώς ίδια με τη βάση (κύκλος).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, 'Αν κόψουμε έναν κύλινδρο κατακόρυφα, κάθετα προς τη βάση του, τι σχήμα έχει η τομή που προκύπτει;',
        'Ορθογώνιο (ή τετράγωνο)', ['Κύκλος', 'Τρίγωνο', 'Τραπέζιο'],
        'Κόβοντας έναν κύλινδρο κάθετα προς τη βάση του, η τομή είναι ένα ορθογώνιο με ίσες απέναντι πλευρές και τέσσερις ορθές γωνίες (αν το ύψος ισούται με τη χορδή, είναι τετράγωνο).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['τριγωνικό πρίσμα', 'Τρίγωνο'], ['πενταγωνικό πρίσμα', 'Πεντάγωνο'], ['εξαγωνικό πρίσμα', 'Εξάγωνο']]);
      return H.mkQ(1, 'Αν κόψουμε ένα ' + p[0] + ' παράλληλα προς τη βάση του, ποιο είναι το σχήμα και το μέγεθος της τομής που προκύπτει;',
        'Ίδιο μέγεθος με τη βάση: ' + p[1], ['Μικρότερο από τη βάση: ' + p[1], 'Ορθογώνιο', 'Κύκλος'],
        'Το πρίσμα έχει σταθερό πάχος από πάνω μέχρι κάτω· μια τομή παράλληλη προς τη βάση δίνει πάντα σχήμα ίσο με τη βάση: ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['Κώνος', 'Κύκλος'], ['τετραγωνική πυραμίδα', 'Τετράπλευρο'], ['τριγωνική πυραμίδα', 'Τρίγωνο']]);
      return H.mkQ(1, 'Αν κόψουμε ένα ' + p[0] + ' κομμένος παράλληλα προς τη βάση: τι σχήμα έχει η τομή και πώς συγκρίνεται το μέγεθός της με τη βάση;',
        'Ίδιο σχήμα με τη βάση, ' + p[1] + ', αλλά με μικρότερο εμβαδόν από τη βάση',
        ['Ακριβώς ίδιο μέγεθος με τη βάση: ' + p[1], 'Μεγαλύτερο από τη βάση: ' + p[1], 'Ορθογώνιο'],
        'Τα σχήματα με κορυφή στενεύουν προς τα πάνω· μια τομή παράλληλη προς τη βάση έχει το ίδιο σχήμα, αλλά όσο πλησιάζει στην κορυφή γίνεται μικρότερη!', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, 'Από όποια γωνία κι αν κόψουμε ευθεία μια συμπαγή σφαίρα, τι σχήμα θα έχει πάντα η τομή;',
        'Κύκλος', ['Έλλειψη', 'Ημικύκλιο', 'Τρίγωνο'],
        'Κάθε επίπεδη τομή μιας σφαίρας είναι κύκλος, και το μεγαλύτερο εμβαδόν το έχει η τομή που περνά από το κέντρο της σφαίρας.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, 'Στο διπλανό ανάπτυγμα ενός κυλίνδρου, σε τι ισούται το «μήκος» του ορθογωνίου της παράπλευρης επιφάνειας;',
        'Στην περιφέρεια της βάσης', ['Διάμετρος της βάσης', 'Ακτίνα της βάσης', 'Ύψος του κυλίνδρου'],
        'Όταν τυλίγουμε το πλευρικό ορθογώνιο, το μήκος του περιβάλλει ακριβώς μία φορά τον κύκλο της βάσης, άρα ισούται με την περίμετρο της βάσης (πd).',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, 'Όπως φαίνεται στο σχήμα, ένας κύλινδρος έχει διάμετρο βάσης ' + d + ' cm και ύψος ' + h + ' cm. Αν κόψουμε την παράπλευρη επιφάνεια κατά μήκος του ύψους και την απλώσουμε, πόσα cm είναι το μήκος αυτού του ορθογωνίου; (Πάρτε π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        'Μήκος πλευρικού ορθογωνίου = περίμετρος βάσης = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, 'Ένα κυλινδρικό κουτάκι αναψυκτικού έχει διάμετρο βάσης ' + d + ' cm και ύψους ' + h + ' cm. Αν καλύψουμε γύρω γύρω την παράπλευρη επιφάνειά του με μία ετικέτα (χωρίς επικάλυψη), πόσα cm² είναι το εμβαδόν της ετικέτας; (Πάρτε π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        'Παράπλευρη επιφάνεια = περίμετρος βάσης × ύψος = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'Αν κόψουμε έναν ορθό κώνο κάθετα από την κορυφή προς το κέντρο της βάσης, τι σχήμα έχει η τομή που προκύπτει;',
        'Ισοσκελές τρίγωνο', ['Κύκλος', 'Ορθογώνιο', 'Τραπέζιο'],
        'Κόβοντας έναν κώνο κάθετα από την κορυφή, οι δύο πλάγιες πλευρές είναι ίσες και η βάση είναι η διάμετρος, οπότε προκύπτει πάντα ισοσκελές τρίγωνο.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'Ένας κύλινδρος έχει διάμετρο βάσης ' + d + ' cm. Το ανάπτυγμα της παράπλευρης επιφάνειάς του είναι ακριβώς ένα «τετράγωνο». Πόσα cm είναι το ύψος αυτού του κυλίνδρου; (Πάρτε π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        'Εφόσον το ανάπτυγμα της παράπλευρης επιφάνειας είναι τετράγωνο, «ύψος = περίμετρος βάσης» = ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, 'Όταν κόψουμε και απλώσουμε έναν κώνο, από ποια δύο επίπεδα σχήματα αποτελείται το ανάπτυγμά του;',
        '1 κυκλικός τομέας και 1 κύκλος', ['1 τρίγωνο και 1 κύκλος', '1 ορθογώνιο και 2 κύκλοι', '2 κυκλικοί τομείς'],
        'Η καμπύλη παράπλευρη επιφάνεια του κώνου ανοίγει σε κυκλικό τομέα και η βάση είναι κύκλος.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, 'Αν κόψουμε καθένα από τα παρακάτω στερεά παράλληλα προς τη βάση σε διάφορα ύψη, σε ποιο από αυτά οι τομές που προκύπτουν έχουν πάντα «ακριβώς το ίδιο μέγεθος»;',
        'εξαγωνικό πρίσμα', ['τετραγωνική πυραμίδα', 'Κώνος', 'Σφαίρα'],
        'Όλα τα πρίσματα και οι κύλινδροι είναι ομοιόμορφα από πάνω μέχρι κάτω, οπότε οι παράλληλες τομές σε οποιοδήποτε ύψος είναι ίσες· στους κώνους, τις πυραμίδες και τις σφαίρες το μέγεθος αλλάζει.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, 'Αν κόψουμε ένα κυλινδρικό σαλάμι «λοξά» με μία μαχαιριά (όχι παράλληλα προς τη βάση και χωρίς να κόψουμε τις δύο βάσεις), τι σχήμα έχει η τομή;',
        'Έλλειψη', ['Κύκλος', 'Ορθογώνιο', 'Τραπέζιο'],
        'Συχνή παγίδα: μόνο όταν κόβουμε τον κύλινδρο παράλληλα στη βάση παίρνουμε κύκλο· όταν τον κόβουμε λοξά, παίρνουμε πάντα έλλειψη!',
        { mode: 'mc', trap: 'Λοξή τομή κυλίνδρου δίνει έλλειψη (όχι κύκλο)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, 'Κόβοντας έναν κύβο με μία ευθεία τομή, ποιο από τα παρακάτω σχήματα τομής είναι «αδύνατο» να προκύψει;',
        'Κύκλος (ή επτάγωνο)', ['Ισόπλευρο τρίγωνο', 'Ορθογώνιο', 'Εξάγωνο'],
        'Ο κύβος έχει μόνο 6 επίπεδες έδρες, οπότε μία τομή μπορεί να περάσει το πολύ από 6 έδρες (το πολύ εξάγωνο), και όλες οι πλευρές είναι ευθύγραμμες — δεν μπορεί ποτέ να δώσει κύκλο ή επτάγωνο!',
        { mode: 'mc', trap: 'Η τομή κύβου έχει το πολύ 6 ευθύγραμμες πλευρές' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, 'Για να φτιάξουμε έναν κύλινδρο από ένα ορθογώνιο χαρτόνι και δύο κυκλικούς δίσκους (χωρίς επικάλυψη και χωρίς κενά), αν η διάμετρος του δίσκου είναι 10 cm, ποιες διαστάσεις πρέπει να έχει το ορθογώνιο χαρτόνι; (Πάρτε π = 3.14)',
        'Μήκος 31.4 cm × πλάτος 15 cm',
        ['Μήκος 10 cm × πλάτος 15 cm', 'Μήκος 20 cm × πλάτος 10 cm', 'Μήκος 78.5 cm × πλάτος 10 cm'],
        'Μία πλευρά του ορθογωνίου πρέπει να ισούται ακριβώς με την περίμετρο του κύκλου: 10 × 3.14 = 31.4 cm (το 78.5 είναι παγίδα εμβαδού και το 10 είναι παγίδα διαμέτρου!).',
        { mode: 'mc', trap: 'Έλεγχος αναπτύγματος κυλίνδρου: μήκος = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, 'Μια κορδέλα μήκους ' + L + ' cm και πλάτος ' + w + ' cm και ύψους ' + h + ' cm πριονίζεται κάθετα ως προς το μήκος του σε 2 κομμάτια. Κατά πόσα cm² «αυξήθηκε» η ολική επιφάνεια;',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        'Κάθε κόψιμο προσθέτει «2 νέες τομές»! Εμβαδόν τομής = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm², άρα αύξηση 2 × ' + (w * h) + ' = ' + inc + ' cm² (το μήκος ' + L + ' cm είναι περιττή πληροφορία).',
        { mode: 'fill', trap: '1 κόψιμο αυξάνει την επιφάνεια κατά 2 τομές' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, 'Ένας κυλινδρικός κορμός με ακτίνα βάσης 7 cm πριονίζεται εγκάρσια σε «3 κομμάτια». Κατά πόσα cm² αυξήθηκε η ολική επιφάνεια σε σχέση με την αρχική; (Πάρτε π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        'Διπλή παγίδα! Για 3 κομμάτια χρειάζονται «2 κοψίματα», κάθε κόψιμο δίνει 2 επιπλέον κύκλους, άρα συνολικά 4 νέες βάσεις: 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²!',
        { mode: 'word', trap: '3 κομμάτια = 2 κοψίματα = αύξηση κατά 4 τομές' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, 'Μία κυλινδρική τούρτα έχει ακτίνα βάσης 10 cm και ύψος 12 cm. Αν την κόψουμε κάθετα προς τη βάση περνώντας από το κέντρο της, πόσα cm² είναι το εμβαδόν της τομής (ορθογώνιο);',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        'Παγίδα προσοχής! Κόβοντας κάθετα από το κέντρο, το πλάτος του ορθογωνίου είναι η «διάμετρος» 20 cm (όχι η ακτίνα 10 cm!) και το ύψος 12 cm, άρα εμβαδόν τομής = 20 × 12 = 240 cm²!',
        { mode: 'fill', trap: 'Κάθετη τομή κυλίνδρου από το κέντρο: πλάτος = διάμετρος (2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, 'Όπως φαίνεται στο σχήμα, ένα κυλινδρικό μεταλλικό κουτί με καπάκι έχει διάμετρο βάσης 14 cm και ύψος ' + h + ' cm. Πόσα cm² λαμαρίνας χρειάζονται συνολικά για να κατασκευαστεί αυτό το κουτί; (Πάρτε π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        'Παράπλευρη επιφάνεια = 14 × 22/7 × ' + h + ' = ' + side + ' cm²· δύο βάσεις = 2 × (22/7 × 7²) = 308 cm²· ολική επιφάνεια = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: 'Ολική επιφάνεια κυλίνδρου = παράπλευρη επιφάνεια + 2 × εμβαδόν βάσης' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' Κατασκευάζουμε από χαρτόνι μια κυλινδρική μολυβοθήκη «χωρίς καπάκι» με διάμετρο βάσης 10 cm και ύψος ' + h + ' cm. Πόσα cm² χαρτόνι χρειάζονται τουλάχιστον; (Πάρτε π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '«Χωρίς καπάκι» μετράμε μόνο 1 βάση! Παράπλευρη επιφάνεια = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm², συν 1 βάση 78.5 cm² = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'Κύλινδρος χωρίς καπάκι: προσθέτουμε μόνο 1 βάση' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, 'Κατά την περιστροφή ενός τετραγώνου γύρω από το κέντρο του κατά μία πλήρη στροφή (360°), πόσες φορές συμπίπτει με το αρχικό σχήμα (ποια είναι η τάξη περιστροφικής συμμετρίας του);',
        'Τάξης 4', ['Τάξης 2', 'Τάξης 1', 'Τάξης 8'],
        'Το τετράγωνο συμπίπτει με το αρχικό κάθε 90° περιστροφής: 360° ÷ 90° = περιστροφική συμμετρία τάξης 4.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'Ένα ορθογώνιο με άνισο μήκος και πλάτος πόσους άξονες συμμετρίας έχει; Τι τάξης περιστροφικής συμμετρίας είναι;',
        '2 άξονες συμμετρίας, περιστροφική συμμετρία τάξης 2',
        ['4 άξονες συμμετρίας, περιστροφική συμμετρία τάξης 4', '2 άξονες συμμετρίας, περιστροφική συμμετρία τάξης 4', '4 άξονες συμμετρίας, περιστροφική συμμετρία τάξης 2'],
        'Οι διαγώνιοι ενός ορθογωνίου (όχι τετραγώνου) δεν είναι άξονες συμμετρίας! Έχει μόνο 2 άξονες συμμετρίας και συμπίπτει κάθε 180°, άρα έχει περιστροφική συμμετρία τάξης 2.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['Ισόπλευρο τρίγωνο', 3], ['Κανονικό πεντάγωνο', 5], ['Κανονικό εξάγωνο', 6], ['Κανονικό οκτάγωνο', 8]]);
      return H.mkQ(1, p[0] + ' τι τάξης περιστροφικής συμμετρίας είναι και πόσους άξονες συμμετρίας έχει;',
        p[1] + ' ης τάξης περιστροφικής συμμετρίας, ' + p[1] + ' άξονες συμμετρίας',
        [p[1] + ' ης τάξης περιστροφικής συμμετρίας, ' + (p[1] * 2) + ' άξονες συμμετρίας', '2ης τάξης περιστροφικής συμμετρίας, ' + p[1] + ' άξονες συμμετρίας', '1ης τάξης, ' + p[1] + ' άξονες συμμετρίας'],
        'Ένα κανονικό n-γωνο έχει πάντα n άξονες συμμετρίας και περιστροφική συμμετρία τάξης n (ελάχιστη γωνία περιστροφής = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, 'Ένα σχήμα ' + n + ' ης τάξης περιστροφικής συμμετρίας, πόσες μοίρες τουλάχιστον πρέπει να περιστραφεί δεξιόστροφα γύρω από το κέντρο περιστροφής ώστε να συμπέσει για πρώτη φορά με το αρχικό;',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        'Ελάχιστη γωνία σύμπτωσης = 360° ÷ τάξη συμμετρίας = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'Ένα μοτίβο ανεμόμυλου συμπίπτει απόλυτα με το αρχικό του σχήμα κάθε φορά που περιστρέφεται δεξιόστροφα γύρω από το κέντρο του κατά ' + ang + ' °. Τι τάξης περιστροφικής συμμετρίας είναι;',
        fold + ' ης τάξης', [(180 / ang) + ' ης τάξης', (fold * 2) + ' ης τάξης', ang + ' ης τάξης'],
        'Τάξη συμμετρίας = 360° ÷ ' + ang + '° = ' + fold + ' ης τάξης.', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, 'Ποιες είναι οι ιδιότητες συμμετρίας ενός «ρόμβου» του οποίου οι τέσσερις γωνίες δεν είναι ορθές;',
        '2 άξονες συμμετρίας, περιστροφική συμμετρία τάξης 2',
        ['4 άξονες συμμετρίας, περιστροφική συμμετρία τάξης 4', '0 άξονες συμμετρίας, περιστροφική συμμετρία τάξης 2', '2 άξονες συμμετρίας, χωρίς περιστροφική συμμετρία'],
        'Οι δύο διαγώνιοι του ρόμβου είναι οι 2 άξονες συμμετρίας του και συμπίπτει μετά από περιστροφή 180°, άρα έχει περιστροφική συμμετρία τάξης 2.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, 'Ποιο από τα παρακάτω κεφαλαία αγγλικά γράμματα έχει «ταυτόχρονα» αξονική συμμετρία και περιστροφική συμμετρία;',
        good, ['A', 'M', 'S'],
        'Τα A και M έχουν μόνο αξονική συμμετρία· το S έχει μόνο περιστροφική συμμετρία τάξης 2· το ' + good + ' έχει ταυτόχρονα αξονική συμμετρία και περιστροφική συμμετρία τάξης 2 (το O άπειρης τάξης).', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, 'Ποιο από τα παρακάτω κεφαλαία αγγλικά γράμματα «έχει περιστροφική συμμετρία, αλλά δεν έχει άξονα συμμετρίας»;',
        good, ['H', 'T', 'B'],
        good + ' συμπίπτει με τον εαυτό του μετά από περιστροφή 180° (περιστροφική συμμετρία τάξης 2), αλλά όπως κι αν το διπλώσουμε οι δύο πλευρές δεν συμπίπτουν (0 άξονες συμμετρίας)!', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, 'Ποιο από τα παρακάτω ισχύει για τις ιδιότητες συμμετρίας του «ισοσκελούς τραπεζίου»;',
        'Έχει 1 άξονα συμμετρίας, δεν έχει περιστροφική συμμετρία',
        ['Έχει 2 άξονες συμμετρίας, περιστροφική συμμετρία τάξης 2', 'Δεν έχει άξονα συμμετρίας, περιστροφική συμμετρία τάξης 2', 'Έχει 1 άξονα συμμετρίας, περιστροφική συμμετρία τάξης 2'],
        'Το ισοσκελές τραπέζιο συμπίπτει όταν διπλωθεί κατά μήκος της ευθείας που ενώνει τα μέσα των βάσεων (1 άξονας συμμετρίας), αλλά με περιστροφή 180° αναποδογυρίζει, άρα δεν έχει περιστροφική συμμετρία.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, 'Πόσους άξονες συμμετρίας έχει ο κύκλος;',
        'Άπειρους', ['4 πλευρές', '2 πλευρές', '360'],
        'Κάθε ευθεία που διέρχεται από το κέντρο του κύκλου είναι άξονας συμμετρίας του, επομένως έχει άπειρους.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['Ισοσκελές τρίγωνο (όχι ισόπλευρο)', 'Ημικύκλιο', 'Ισοσκελές τραπέζιο', 'Κανονικό πεντάκτινο αστέρι με κομμένη μία κορυφή']);
      return H.mkQ(1, 'Ποιο από τα παρακάτω επίπεδα σχήματα «δεν» έχει περιστροφική συμμετρία;',
        bad, ['Παραλληλόγραμμο', 'Κανονικό εξάγωνο', 'Ορθογώνιο'],
        bad + ' πρέπει να περιστραφεί ολόκληρες 360° για να συμπέσει για πρώτη φορά με το αρχικό (μόνο 1 φορά), οπότε εξ ορισμού δεν έχει περιστροφική συμμετρία.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, 'Το έμβλημα της ΕΔΠ Χονγκ Κονγκ με το άνθος μπαουχίνια αποτελείται από 5 πανομοιότυπα πέταλα διατεταγμένα δεξιόστροφα. Τι τάξης περιστροφικής συμμετρίας είναι; Έχει άξονες συμμετρίας;',
        'Περιστροφική συμμετρία τάξης 5, 0 άξονες συμμετρίας',
        ['Περιστροφική συμμετρία τάξης 5, 5 άξονες συμμετρίας', 'Τάξης 1, 5 άξονες συμμετρίας', 'Περιστροφική συμμετρία τάξης 10, 5 άξονες συμμετρίας'],
        'Τα 5 πέταλα που καμπυλώνουν προς την ίδια κατεύθυνση συμπίπτουν κάθε 72° (τάξης 5), αλλά επειδή στρίβουν προς την ίδια κατεύθυνση, δεν συμπίπτουν στο δίπλωμα (0 άξονες συμμετρίας)!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, 'Ένα κοινό «παραλληλόγραμμο» με άνισες γειτονικές πλευρές και μη ορθές γωνίες, πόσους άξονες συμμετρίας έχει και ποια είναι η τάξη περιστροφικής συμμετρίας του;',
        '0 άξονες συμμετρίας, περιστροφική συμμετρία τάξης 2',
        ['2 άξονες συμμετρίας, περιστροφική συμμετρία τάξης 2', '2 άξονες συμμετρίας, χωρίς περιστροφική συμμετρία', '0 άξονες συμμετρίας, χωρίς περιστροφική συμμετρία'],
        'Κλασική παγίδα γεωμετρίας! Ένα κοινό παραλληλόγραμμο «δεν έχει κανέναν άξονα συμμετρίας» (δεν συμπίπτει στο δίπλωμα), αλλά συμπίπτει μετά από περιστροφή 180° (περιστροφική συμμετρία τάξης 2)!',
        { mode: 'mc', trap: 'Παραλληλόγραμμο: 0 άξονες συμμετρίας, περιστροφική συμμετρία τάξης 2' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' λέει: «Κάθε σχήμα που περιστρέφεται κατά 360° επιστρέφει στην αρχική του θέση, άρα όλα τα σχήματα έχουν περιστροφική συμμετρία.» Είναι σωστή η άποψή της;',
        'Λάθος, ένα σχήμα με περιστροφική συμμετρία πρέπει να συμπίπτει «τουλάχιστον 2 φορές» σε μία πλήρη στροφή',
        ['Σωστό, κάθε σχήμα έχει τουλάχιστον περιστροφική συμμετρία τάξης 1', 'Λάθος, πρέπει να έχει άξονα συμμετρίας για να έχει περιστροφική συμμετρία', 'Σωστό, αρκεί το εμβαδόν να μένει ίδιο για να υπάρχει περιστροφική συμμετρία'],
        'Μαθηματικός ορισμός: ένα σχήμα έχει περιστροφική συμμετρία μόνο όταν, περιστρεφόμενο κατά μία πλήρη στροφή (360°) γύρω από σταθερό σημείο, συμπίπτει με το αρχικό «2 ή περισσότερες φορές».',
        { mode: 'mc', trap: 'Ορισμός περιστροφικής συμμετρίας: σύμπτωση >= 2 φορές σε μία στροφή' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'Αν διπλώσουμε ένα ορθογώνιο μήκους 10 cm και πλάτους 6 cm κατά μήκος μιας διαγωνίου του, συμπίπτουν απόλυτα τα δύο μέρη; Είναι αυτή η διαγώνιος άξονας συμμετρίας;',
        'Δεν συμπίπτουν απόλυτα, η διαγώνιος «δεν είναι» άξονας συμμετρίας του ορθογωνίου',
        ['Συμπίπτουν απόλυτα, επειδή τα δύο τρίγωνα είναι ίσα', 'Συμπίπτουν απόλυτα, το ορθογώνιο έχει 4 άξονες συμμετρίας', 'Δεν συμπίπτουν, επειδή το ορθογώνιο δεν έχει άξονες συμμετρίας'],
        'Αν και η διαγώνιος χωρίζει το ορθογώνιο σε δύο ίσα τρίγωνα, στο δίπλωμα οι κορυφές δεν συμπίπτουν! Μόνο οι διαγώνιοι του τετραγώνου είναι άξονες συμμετρίας.',
        { mode: 'mc', trap: 'Η διαγώνιος του ορθογωνίου δεν είναι άξονας συμμετρίας' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, 'Ποια από τις παρακάτω προτάσεις για την ταξινόμηση και τη συμμετρία των τετραπλεύρων στο δημοτικό είναι «σωστή»;',
        'Όλα τα τετράγωνα είναι ειδικές περιπτώσεις ορθογωνίου και ρόμβου, και έχουν περιστροφική συμμετρία τάξης 4',
        ['Όλα τα παραλληλόγραμμα δεν έχουν άξονα συμμετρίας', 'Όλα τα ισοσκελή τρίγωνα έχουν μόνο 1 άξονα συμμετρίας', 'Το ορθογώνιο δεν είναι παραλληλόγραμμο'],
        'Με βάση τον ιεραρχικό ορισμό: το τετράγωνο ανήκει στα παραλληλόγραμμα (έχει 4 άξονες συμμετρίας) και το ισόπλευρο τρίγωνο ανήκει στα ισοσκελή (έχει 3 άξονες συμμετρίας), άρα μόνο η πρώτη πρόταση είναι απόλυτα σωστή!',
        { mode: 'mc', trap: 'Ιεραρχικός ορισμός στη γεωμετρία' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, 'Ποια από τις παρακάτω κάρτες με ψηφία ψηφιακού ρολογιού διαβάζεται ακριβώς το ίδιο όταν τη γυρίσουμε κατά 180° (έχει περιστροφική συμμετρία τάξης 2);',
        code, ['828', '151', '639'],
        'Τα 0, 1, 8 μένουν ίδια με περιστροφή 180°, ενώ το 6 και το 9 γίνονται το ένα το άλλο, οπότε ο αριθμός ' + code + ' όταν γυρίσει κατά 180° διαβάζεται πάλι ' + code + '!',
        { mode: 'mc', trap: 'Αναγνώριση αριθμών με περιστροφική συμμετρία 180°' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, 'Ένα λευκό τετράγωνο 4 τετραγωνιδίων (αρχικά με περιστροφική συμμετρία τάξης 4) έχει 2 διαγώνια τετραγωνίδια βαμμένα μαύρα και τα υπόλοιπα 2 λευκά. Τι τάξης περιστροφικής συμμετρίας γίνεται το νέο μοτίβο;',
        'Τάξης 2', ['Τάξης 4', 'Χωρίς περιστροφική συμμετρία', 'Τάξης 3'],
        'Όταν βάψουμε μαύρα τα 2 διαγώνια τετραγωνίδια, με περιστροφή 90° το μαύρο και το λευκό ανταλλάσσονται και δεν συμπίπτουν· χρειάζεται περιστροφή 180° για να συμπέσουν, οπότε από τάξης 4 γίνεται τάξης 2!',
        { mode: 'mc', trap: 'Αλλαγή της τάξης περιστροφικής συμμετρίας με χρωματισμό' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'Ο εσωτερικός κύκλος μιας κονκάρδας έχει ένα τετράγωνο (περιστροφική συμμετρία τάξης 4) και ο ομόκεντρος εξωτερικός ένα κανονικό εξάγωνο (περιστροφική συμμετρία τάξης 6). Ποια είναι η τάξη περιστροφικής συμμετρίας ολόκληρης της κονκάρδας;',
        'Τάξης 2', ['Τάξης 4', 'Τάξης 6', 'Τάξης 12'],
        'Για να συμπίπτουν ταυτόχρονα το εσωτερικό και το εξωτερικό σχήμα, η τάξη είναι ο μέγιστος κοινός διαιρέτης ΜΚΔ(4, 6) = 2 (συμπίπτουν ταυτόχρονα κάθε 180°)!',
        { mode: 'mc', trap: 'Τάξη ομόκεντρου διπλού σχήματος = ΜΚΔ' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, 'Σε έναν πίνακα 3×3, έχουν βαφτεί μαύρα το πάνω αριστερό τετράγωνο (1η γραμμή, 1η στήλη) και το πάνω μεσαίο (1η γραμμή, 2η στήλη), δηλαδή 2 τετράγωνα. Πόσα τετράγωνα πρέπει να βαφτούν ακόμη το λιγότερο, ώστε όλος ο πίνακας να αποκτήσει «περιστροφική συμμετρία τάξης 2»;',
        '2 τετράγωνα (κάτω δεξιά και κάτω μεσαίο)', ['1 τετράγωνο (κεντρικό)', '3 τετράγωνα', '4 τετράγωνα'],
        'Περιστροφική συμμετρία τάξης 2 σημαίνει ότι για κάθε μαύρο τετράγωνο πρέπει να βαφτεί και το συμμετρικό του κατά 180° ως προς το κέντρο (2,2): (1,1)→(3,3), (1,2)→(3,2). Χρειάζονται το λιγότερο 2 ακόμη τετράγωνα!',
        { mode: 'mc', trap: 'Κεντρική συμμετρία ζευγών σε πίνακα 3×3' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' Οι βαθμοί σε τέσσερα διαγωνίσματα μαθηματικών είναι ' + a + ' μονάδες, ' + b + ' μονάδες, ' + c + ' μονάδες και ' + d + ' μονάδες. Ποιος είναι ο μέσος όρος του;',
        avg + ' λεπτά', [(avg + 2) + ' λεπτά', (avg - 2) + ' λεπτά', (a + b + c + d) + ' λεπτά'],
        'Μέσος όρος = Άθροισμα ÷ Πλήθος = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' λεπτά.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'Ένα βιβλιοπωλείο πούλησε από Δευτέρα έως Παρασκευή παιδικά περιοδικά: ' + arr.join(', ') + ' τεύχη. Πόσα τεύχη πούλησε κατά μέσο όρο την ημέρα αυτές τις πέντε ημέρες;',
        H.fmt(ans) + ' βιβλία', [base + ' βιβλία', H.fmt(ans + 1) + ' βιβλία', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' βιβλία'],
        'Άθροισμα ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' βιβλία.', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' μαθητές έχουν μέσο βάρος ' + avg + ' kg (ή μέσο όρο ' + avg + ' μονάδες). Ποιο είναι το άθροισμα για αυτούς τους ' + n + ' μαθητές;',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        'Άθροισμα = Μέσος όρος × Πλήθος = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Ο μέσος όρος σε 4 μαθήματα (Γλώσσα, Αγγλικά, Μαθηματικά, Μελέτη Περιβάλλοντος) είναι ' + avg + ' μονάδες. Αν η Γλώσσα είναι ' + s1 + ' μονάδες, τα Αγγλικά ' + s2 + ' μονάδες και η Μελέτη Περιβάλλοντος ' + s3 + ' μονάδες, πόσες μονάδες πήρε στα Μαθηματικά;',
        s4 + ' λεπτά', [(s4 - 4) + ' λεπτά', (s4 + 4) + ' λεπτά', avg + ' λεπτά'],
        'Σύνολο 4 μαθημάτων = ' + avg + ' × 4 = ' + (avg * 4) + ' μονάδες· Μαθηματικά = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' λεπτά.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Ο μέσος όρος στις πρώτες 3 ορθογραφίες είναι ' + curAvg + ' μονάδες. Θέλει να ανεβάσει τον συνολικό μέσο όρο των 4 ορθογραφιών στις ' + targetAvg + ' μονάδες. Πόσες μονάδες πρέπει να πάρει στην 4η ορθογραφία;',
        need + ' λεπτά', [(targetAvg + 3) + ' λεπτά', (need - 3) + ' λεπτά', (targetAvg * 2 - curAvg) + ' λεπτά'],
        'Στόχος συνόλου για 4 φορές = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + ' · στην 4η πρέπει να πάρει ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' λεπτά.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, 'Η ομάδα Α με 3 μαθητές δώρισε κατά μέσο όρο 80 ευρώ ανά άτομο και η ομάδα Β με 2 μαθητές δώρισε κατά μέσο όρο 90 ευρώ ανά άτομο. Πόσα ευρώ δώρισε κατά μέσο όρο ο κάθε μαθητής από τους 5 συνολικά;',
        ans + ' ευρώ', ['85 ευρώ', '82 ευρώ', '86 ευρώ'],
        'Συνολική δωρεά = 3 × 80 + 2 × 90 = 420 ευρώ· συνολικός μέσος όρος = 420 ÷ 5 = 84 ευρώ (μην υπολογίζετε (80 + 90) ÷ 2 = 85 ευρώ!).', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, 'Τα ύψη πέντε μαθητών κυμαίνονται από 138 cm έως 156 cm. Ποια από τις παρακάτω τιμές 【μπορεί να είναι】 ο μέσος όρος ύψους τους;',
        '147 cm', ['135 cm', '158 cm', 'Κάτω από 138 cm'],
        'Ο μέσος όρος βρίσκεται πάντα ανάμεσα στην ελάχιστη και τη μέγιστη τιμή των δεδομένων (ανάμεσα στα 138 cm και τα 156 cm).', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Μέσα σε 【μία εβδομάδα】 ξόδεψε για μεταφορικά συνολικά ' + tot + ' ευρώ. Πόσα ευρώ ξόδεψε κατά μέσο όρο την ημέρα;',
        avg + ' ευρώ', [H.fmt(H.rd(tot / 5, 1)) + ' ευρώ', (avg + 5) + ' ευρώ', (avg - 5) + ' ευρώ'],
        'Κρυφό μέγεθος «1 εβδομάδα = 7 ημέρες»: ' + tot + ' ÷ 7 = ' + avg + ' ευρώ (μη διαιρείτε κατά λάθος με 5 ημέρες).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, 'Ο μέσος όρος 4 αριθμών είναι ' + avg + '. Αν προστεθεί ακόμη ένας αριθμός, το ' + add + ' , ποιος είναι ο νέος μέσος όρος αυτών των 5 αριθμών;',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        'Νέο άθροισμα = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + ' · νέος μέσος όρος = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, '5 κριτές έδωσαν σε μια παράσταση μέσο όρο 82 μονάδες. Αν αφαιρεθεί η υψηλότερη βαθμολογία, 98 μονάδες, ποιος είναι ο μέσος όρος των υπόλοιπων 4 κριτών;',
        newAvg + ' λεπτά', ['80 μονάδες', '79 μονάδες', '86 μονάδες'],
        'Σύνολο 5 κριτών: 410 − 98 = 312 μονάδες· μέσος όρος των υπόλοιπων 4 = 312 ÷ 4 = 78 μονάδες.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'Το καλάθι Α έχει ' + b + ' μήλα και το καλάθι Β έχει ' + a + ' μήλα. Πόσα μήλα πρέπει να μεταφερθούν από το καλάθι Α στο καλάθι Β, ώστε τα δύο καλάθια να έχουν ακριβώς τον ίδιο αριθμό μήλων (ίσον με τον μέσο όρο);',
        '4 αριθμοί', ['8 ορθές γωνίες', '2 νομίσματα', '6 αριθμοί'],
        'Η διαφορά είναι 8 μήλα· μεταφέροντας τη μισή διαφορά (8 ÷ 2 = 4 μήλα), και τα δύο καλάθια θα έχουν ' + (a + 4) + ' !', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, 'Η χωρητικότητα τριών μπουκαλιών χυμού είναι 1.4 λίτρα, 1.8 λίτρα και 2.2 λίτρα. Πόσα λίτρα χυμό έχει κατά μέσο όρο κάθε μπουκάλι;',
        '1.8 λίτρα', ['1.6 λίτρα', '2.0 λίτρα', '5.4 λίτρα'],
        '(1.4 + 1.8 + 2.2) ÷ 3 = 5.4 ÷ 3 = 1.8 λίτρα.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「含 0 分」必須計入分母！（全港第一平均數陷阱！）
      var n1 = H.pick([12, 16, 20]), n2 = H.pick([18, 22, 26]), n3 = H.pick([20, 24, 28]);
      var sum = n1 + n2 + n3;
      while (sum % 4 !== 0) { n3 += 1; sum = n1 + n2 + n3; }
      var ans = sum / 4;
      var wrong = H.fmt(H.rd(sum / 3, 1));
      return H.mkQ(2, H.pick(H.NAMES) + ' Τα άλματα στο σχοινάκι από Δευτέρα έως Πέμπτη καταγράφηκαν ως εξής: ' + n1 + ' φορές, 0 φορές (ξεκούραση), ' + n2 + ' φορές, ' + n3 + ' φορές. Πόσες φορές πήδηξε σχοινάκι κατά μέσο όρο την ημέρα αυτές τις 【τέσσερις ημέρες】;',
        ans + ' φορές', [wrong + ' φορές', (ans + 4) + ' φορές', sum + ' φορές'],
        'Προσοχή στην παγίδα! Το «0» είναι έγκυρο δεδομένο, οπότε ο παρονομαστής πρέπει να είναι 4 (τέσσερις ημέρες) και όχι 3! (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' φορές.',
        { mode: 'mc', trap: 'Μέσος όρος με «0»: πρέπει να μετράει στον παρονομαστή' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, 'Μια ομάδα 4 μαθητών είχε διαγώνισμα, αλλά 1 μαθητής έλειπε λόγω ασθένειας 【δεν συμμετείχε】. Οι βαθμοί των άλλων 3 μαθητών είναι 80, 86 και 92 μονάδες. Ποιος είναι ο μέσος όρος των μαθητών που συμμετείχαν;',
        '86 μονάδες', ['64.5 μονάδες', '84 μονάδες', '88 μονάδες'],
        'Όποιος απουσίαζε λόγω ασθένειας δεν μετράει στον παρονομαστή! Διαιρούμε μόνο με τους 3 που συμμετείχαν: (80 + 86 + 92) ÷ 3 = 86 μονάδες (διάκριση μεταξύ «0 μονάδων» και «απουσίας χωρίς δεδομένα»).',
        { mode: 'mc', trap: 'Διάκριση «απουσίας» από «0 μονάδες»' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, 'Η ΣΤ΄ τάξη έχει 20 αγόρια (μέσος όρος στα Μαθηματικά 75 μονάδες) και 30 κορίτσια (μέσος όρος στα Μαθηματικά 85 μονάδες). Ποιος είναι ο μέσος όρος όλων των μαθητών της τάξης;',
        ans + ' λεπτά', ['80 μονάδες', '82 μονάδες', '79 μονάδες'],
        'Όταν το πλήθος είναι άνισο, δεν υπολογίζουμε (75 + 85) ÷ 2 = 80! Σύνολο = 20 × 75 + 30 × 85 = 4050 μονάδες· μέσος όρος τάξης = 4050 ÷ 50 = 81 μονάδες.',
        { mode: 'word', trap: 'Σταθμισμένος μέσος όρος: δεν παίρνουμε τον μέσο όρο των δύο μέσων όρων' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' και 3 φίλοι του συγκέντρωσαν μαζί ' + sum + ' ευρώ για ένα δώρο γενεθλίων. Πόσα ευρώ πρέπει να πληρώσει κατά μέσο όρο το κάθε άτομο;',
        avg + ' ευρώ', [H.fmt(H.rd(sum / 3, 1)) + ' ευρώ', (avg - 4) + ' ευρώ', (avg + 6) + ' ευρώ'],
        'Παγίδα κρυμμένου πλήθους ατόμων: ' + nm + ' και 3 φίλοι είναι 4 άτομα συνολικά! Κατά μέσο όρο ανά άτομο = ' + sum + ' ÷ 4 = ' + avg + ' ευρώ (μη διαιρείτε κατά λάθος με 3).',
        { mode: 'fill', trap: 'Κρυμμένο πλήθος: ο πρωταγωνιστής και N φίλοι = N + 1 άτομα' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, 'Ο δάσκαλος υπολόγισε τον μέσο όρο 5 μαθητών και βρήκε 78 μονάδες. Κατά τον έλεγχο διαπίστωσε ότι έγραψε κατά λάθος 74 αντί για 89 μονάδες σε έναν μαθητή. Ποιος είναι ο σωστός μέσος όρος των 5 μαθητών μετά τη διόρθωση;',
        '81 μονάδες', ['75 μονάδες', '93 μονάδες', '80 μονάδες'],
        'Υπολογίστηκαν 89 − 74 = 15 μονάδες λιγότερες· μοιρασμένες στα 5 άτομα προσθέτουν 15 ÷ 5 = 3 μονάδες στον καθένα· σωστός μέσος όρος = 78 + 3 = 81 μονάδες!',
        { mode: 'word', trap: 'Διόρθωση μέσου όρου λόγω λανθασμένης καταγραφής' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, 'Ο μέσος όρος τεσσάρων αριθμών είναι 24. Οι δύο από αυτούς είναι 18 και 22, ενώ οι υπόλοιποι δύο είναι ίσοι μεταξύ τους. Πόσος είναι ο καθένας από τους δύο ίσους αριθμούς;',
        '28', ['56', '24', '26'],
        'Άθροισμα 4 αριθμών = 24 × 4 = 96· άθροισμα των 2 υπόλοιπων = 96 − 18 − 22 = 56· κάθε αριθμός = 56 ÷ 2 = 28.',
        { mode: 'fill', trap: 'Εύρεση δύο ίσων άγνωστων αριθμών' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, 'Σε έναν διαγωνισμό απαγγελίας, 5 κριτές έδωσαν βαθμούς 94, 88, 86, 84 και 72 μονάδες. Σύμφωνα με τους κανονισμούς, αφαιρούνται η υψηλότερη και η χαμηλότερη βαθμολογία πριν υπολογιστεί ο τελικός μέσος όρος. Ποια είναι η τελική βαθμολογία του διαγωνιζόμενου;',
        trimAvg + ' λεπτά', ['84.8 μονάδες', '85 μονάδες', '87 μονάδες'],
        'Αφαιρώντας το 94 και το 72, μένουν 3 βαθμοί: (88 + 86 + 84) ÷ 3 = 86 μονάδες (προσοχή: ο παρονομαστής γίνεται 3).',
        { mode: 'word', trap: 'Μετά την αφαίρεση ακραίων τιμών ο παρονομαστής μειώνεται κατά 2' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, 'Ο μέσος όρος 5 αριθμών είναι ' + mid + ', ο μέσος όρος των 3 πρώτων είναι ' + (mid - 4) + ' και ο μέσος όρος των 3 τελευταίων είναι ' + (mid + 4) + '. Ποιος είναι ο μεσαίος (3ος) αριθμός;',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        'Πρόβλημα προχωρημένης σκέψης: το άθροισμα των 3 πρώτων (' + sumF3 + ') + το άθροισμα των 3 τελευταίων (' + sumL3 + ') μετράει τον μεσαίο αριθμό μία φορά παραπάνω! Μεσαίος αριθμός = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: 'Εύρεση κοινού όρου (Άθροισμα 3 πρώτων + Άθροισμα 3 τελευταίων − Άθροισμα 5)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['Ιαν', 'Φεβ', 'Μαρ', 'Απρ', 'Μάι'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα, ποιον μήνα οι πωλήσεις ήταν 【υψηλότερες】 και πόσα τεμάχια πουλήθηκαν;',
        'Απρίλιος, 50 τεμάχια', ['Μάιος, 40 τεμάχια', 'Φεβρουάριος, 35 τεμάχια', 'Απρίλιος, 45 τεμάχια'],
        'Το υψηλότερο σημείο του γραμμικού διαγράμματος βρίσκεται στον Απρίλιο, που αντιστοιχεί στον κατακόρυφο άξονα στα 50 τεμάχια.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Πωλήσεις (τεμάχια)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, 'Το παρακάτω γραμμικό διάγραμμα δείχνει τη θερμοκρασία πέντε ημερών της εβδομάδας. Ποια ημέρα είχε τη 【χαμηλότερη】 θερμοκρασία;',
        'Τετάρτη (18°C)', ['Τρίτη (22°C)', 'Πέμπτη (24°C)', 'Παρασκευή (28°C)'],
        'Το χαμηλότερο σημείο είναι την Τετάρτη, με θερμοκρασία 18°C.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Θερμοκρασία (°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['Μαρ', 'Απρ', 'Μάι', 'Ιουν', 'Ιουλ'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα, πόσα βιβλία 【περισσότερα】 δανείστηκαν τον Ιούνιο από τον Μάρτιο;',
        (v2 - v1) + ' βιβλία', [v2 + ' βιβλία', (v2 + v1) + ' βιβλία', (v2 - v1 - 5) + ' βιβλία'],
        'Ιούνιος ' + v2 + ' βιβλία − Μάρτιος ' + v1 + ' βιβλία = περισσότερα κατά ' + (v2 - v1) + ' βιβλία.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Δανεισμοί (βιβλία)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9:00', '10:00', '11:00', '12:00', '13:00'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα επισκεψιμότητας εμπορικού κέντρου, σε ποιο χρονικό διάστημα η κίνηση 【αυξήθηκε ταχύτερα】 (το πιο απότομο τμήμα);',
        '10:00 έως 11:00', ['9:00 έως 10:00', '11:00 έως 12:00', '12:00 έως 13:00'],
        'Από τις 10:00 έως τις 11:00 ανεβαίνει απότομα από 15 σε 45 (αύξηση 30)· το τμήμα έχει τη μεγαλύτερη κλίση!',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Άτομα (εκατοντάδες)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['Ιουλ', 'Αύγουστος', 'Σεπτέμβριος', 'Οκτώβριος', 'Νοέμβριος'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα πωλήσεων παγωτού, μεταξύ ποιων δύο διαδοχικών μηνών οι πωλήσεις «μειώθηκαν περισσότερο»;',
        'Αύγουστος έως Σεπτέμβριος', ['Ιούλιος έως Αύγουστος', 'Σεπτέμβριος έως Οκτώβριος', 'Οκτώβριος έως Νοέμβριος'],
        'Από τον Αύγουστο έως τον Σεπτέμβριο πέφτει απότομα από 50 σε 20 (μείωση 30), η μεγαλύτερη πτώση.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Πωλήσεις (κιβώτια)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['1η εβδομάδα', '2η εβδομάδα', '3η εβδομάδα', '4η εβδομάδα', '5η εβδομάδα'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα ύψους του φυτού, σε ποιο διάστημα το ύψος του φυτού «παρέμεινε σταθερό»;',
        '2η έως 3η εβδομάδα', ['1η έως 2η εβδομάδα', '3η έως 4η εβδομάδα', '4η έως 5η εβδομάδα'],
        'Ένα οριζόντιο τμήμα στο γραμμικό διάγραμμα δείχνει ότι η τιμή δεν άλλαξε (και στη 2η και στην 3η εβδομάδα είναι 30 cm).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Ύψος (cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['Ιαν', 'Φεβ', 'Μαρ', 'Απρ', 'Μάι'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα, πόσες ομπρέλες πωλήθηκαν συνολικά από τον Ιανουάριο έως τον Μάιο;',
        '100 ομπρέλες', ['90 ομπρέλες', '110 ομπρέλες', '20 ομπρέλες'],
        'Σύνολο = 10 + 20 + 15 + 25 + 30 = 100 ομπρέλες.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Πωλήσεις (τεμ.)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['Ιαν', 'Φεβ', 'Μαρ', 'Απρ', 'Μάι'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα, ποιος είναι ο μέσος όρος πωλήσεων ανά μήνα για αυτούς τους 5 μήνες;',
        '20 τεμάχια', ['100 τεμάχια', '22 τεμάχια', '18 τεμάχια'],
        'Σύνολο 12 + 18 + 20 + 24 + 26 = 100 τεμάχια· μέσος όρος = 100 ÷ 5 = 20 τεμάχια.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Πωλήσεις (τεμάχια)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, 'Παρατηρώντας το παρακάτω γραμμικό διάγραμμα δανεισμού ηλεκτρονικών βιβλίων, ποια είναι η συνολική τάση από το 2021 έως το 2025;',
        'Συνεχής άνοδος', ['Συνεχής πτώση', 'Πρώτα άνοδος και μετά πτώση', 'Παραμένει σταθερή'],
        'Οι τιμές αυξάνονται κάθε χρόνο (15→25→35→42→55), δείχνοντας ξεκάθαρη τάση συνεχούς ανόδου.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Δανεισμοί (χιλ. βιβλία)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['08:00', '10:00', '12:00', '14:00'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα θερμοκρασίας, εκτιμήστε περίπου πόσους °C είναι η θερμοκρασία στις «9:00» το πρωί (ακριβώς ανάμεσα στις 8:00 και 10:00);',
        '25°C', ['20°C', '30°C', '22°C'],
        'Στις 8:00 είναι 20°C και στις 10:00 είναι 30°C, οπότε στη μέση του τμήματος (9:00) εκτιμάται περίπου (20 + 30) ÷ 2 = 25°C.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Θερμοκρασία (°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['Δευ', 'Τρί', 'Τετ', 'Πέμ', 'Παρ'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα, ποια είναι η διαφορά μεταξύ της υψηλότερης και της χαμηλότερης τιμής αυτές τις πέντε ημέρες;',
        '36', ['54', '18', '24'],
        'Υψηλότερη 54 − χαμηλότερη 18 = διαφορά 36.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Αριθμός ατόμων', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, 'Ποιο είδος στατιστικών δεδομένων είναι καταλληλότερο να παρουσιάζεται με γραμμικό διάγραμμα;',
        'Η τάση μεταβολής των δεδομένων με την πάροδο του χρόνου',
        ['Το ποσοστό κάθε μέρους ως προς το σύνολο', 'Σύγκριση των αγαπημένων φρούτων διαφορετικών τάξεων', 'Σύγκριση του αριθμού αγοριών και κοριτσιών στο σχολείο'],
        'Το κύριο πλεονέκτημα του γραμμικού διαγράμματος είναι ότι δείχνει καθαρά την άνοδο, την πτώση και τον ρυθμό μεταβολής (κλίση) στον συνεχή χρόνο.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['Ιαν', 'Φεβ', 'Μαρ', 'Απρ'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα, κατά «πόσο τοις εκατό αυξήθηκαν» οι πωλήσεις του Φεβρουαρίου σε σχέση με τον Ιανουάριο;',
        '25%', ['10%', '20%', '125%'],
        'Ποσοστό αύξησης = (50 − 40) ÷ 40 × 100% = 25% (μην απαντήσετε λανθασμένα 10% επειδή αυξήθηκαν κατά 10 τεμάχια, και μη βάλετε το 50 στον παρονομαστή!).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Πωλήσεις (τεμάχια)', 60, 15), trap: 'Γραμμικό διάγραμμα + εύρεση ποσοστού αύξησης (με την αρχική τιμή στον παρονομαστή)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['Μαρ', 'Απρ', 'Μάι', 'Ιουν'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, 'Παρατηρήστε το παρακάτω γραμμικό διάγραμμα επισκεπτών της έκθεσης (προσοχή: η μονάδα του κατακόρυφου άξονα είναι «χιλιάδες άτομα»). Πόσοι επισκέπτες πήγαν τον Μάιο;',
        '25000 άτομα', ['25 άτομα', '2500 άτομα', '250 άτομα'],
        'Ο τίτλος του κατακόρυφου άξονα γράφει «(χιλιάδες άτομα)», οπότε η ένδειξη 25 σημαίνει 25 × 1000 = 25000 άτομα! Αν παραβλέψετε τη μονάδα στην παρένθεση, θα κάνετε σίγουρα λάθος.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Άτομα (χιλιάδες)', 30, 10), trap: 'Παγίδα πολλαπλασιαστή μονάδας στον κατακόρυφο άξονα «(χιλιάδες)»' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['Μαρ', 'Απρ', 'Μάι', 'Ιουν'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα, πόσα τεμάχια αυξήθηκαν καθαρά οι πωλήσεις τον Ιούνιο σε σύγκριση με τον Μάρτιο;',
        '15 τεμάχια', ['30 τεμάχια', '35 τεμάχια', '50 τεμάχια'],
        'Η εκφώνηση συγκρίνει μόνο τον Ιούνιο (35) με τον Μάρτιο (20): 35 − 20 = 15 τεμάχια (η μέγιστη τιμή 50 του Μαΐου ενδιάμεσα είναι παραπλανητικό στοιχείο).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Πωλήσεις (τεμάχια)', 60, 15), trap: 'Αγνόηση ενδιάμεσων ακραίων τιμών· σύγκριση μόνο των δύο ζητούμενων μηνών' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10:00', '11:00', '12:00', '13:00'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα, η θερμοκρασία του νερού ανεβαίνει ομοιόμορφα από 30°C στις 11:00 σε 50°C στις 12:00. Περίπου τι ώρα φτάνει τους 40°C;',
        '11:30', ['11:15', '11:45', '12:30'],
        'Οι 40°C βρίσκονται ακριβώς στη μέση μεταξύ 30°C και 50°C, άρα αντιστοιχούν ακριβώς στη μέση μεταξύ 11:00 και 12:00 = 11:30.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Θερμοκρασία νερού (°C)', 60, 15), trap: 'Εύρεση ώρας στον οριζόντιο άξονα από ενδιάμεση τιμή του κατακόρυφου' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Για τις πωλήσεις τεσσάρων φρούτων «Μήλο, Πορτοκάλι, Μπανάνα, Καρπούζι» χρησιμοποιήθηκε γραμμικό διάγραμμα. Ο δάσκαλος είπε ότι δεν είναι κατάλληλο, γιατί;',
        'Τα διαφορετικά φρούτα είναι ανεξάρτητες κατηγορίες και όχι συνεχής χρονική μεταβολή· πρέπει να χρησιμοποιηθεί ραβδόγραμμα',
        ['Οι πωλήσεις φρούτων δεν μπορούν να εκφραστούν με αριθμούς', 'Το γραμμικό διάγραμμα μπορεί να δείχνει μόνο 3 κατηγορίες', 'Πρέπει οπωσδήποτε να χρησιμοποιηθεί κυκλικό διάγραμμα για να φανούν οι πωλήσεις'],
        'Το γραμμικό διάγραμμα είναι κατάλληλο μόνο για διαδοχικά συνεχή δεδομένα (όπως έτη, μήνες, ώρες)· για σύγκριση ανεξάρτητων κατηγοριών επιλέγουμε ραβδόγραμμα.',
        { mode: 'mc', trap: 'Μη χρήση γραμμικού διαγράμματος για κατηγορικά δεδομένα' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['Ιαν', 'Φεβ', 'Μαρ', 'Απρ', 'Μάι'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, 'Σύμφωνα με το παρακάτω γραμμικό διάγραμμα, τι ποσοστό των «συνολικών πωλήσεων» των πέντε μηνών αποτελούν οι πωλήσεις του Φεβρουαρίου;',
        '25%', ['20%', '30%', '15%'],
        'Συνολικές πωλήσεις πέντε μηνών = 15 + 25 + 20 + 10 + 30 = 100 τεμάχια· ο Φεβρουάριος αποτελεί 25 ÷ 100 × 100% = 25%.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Πωλήσεις (τεμάχια)', 40, 10), trap: 'Γραμμικό διάγραμμα: εύρεση ποσοστού επί του συνόλου' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['Ιαν', 'Φεβ', 'Μαρ', 'Απρ'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, 'Το παρακάτω γραμμικό διάγραμμα δείχνει τις πωλήσεις επαναχρησιμοποιούμενων τσαντών ενός καταστήματος τους πρώτους 4 μήνες. Αν συνεχίσουν να αυξάνονται με τον ίδιο μηνιαίο ρυθμό, πόσες τσάντες εκτιμάται ότι θα πωληθούν τον Ιούνιο;',
        '56 τσάντες', ['48 τσάντες', '50 τσάντες', '64 τσάντες'],
        'Κάθε μήνα αυξάνονται σταθερά κατά 8! Προσοχή, η ερώτηση ζητά τον «Ιούνιο» (όχι τις 48 του Μαΐου): Μάιος 48 → Ιούνιος 48 + 8 = 56 τσάντες!',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Πωλήσεις (τεμ.)', 48, 12), trap: 'Πρόβλεψη με άλμα μήνα (ζητά Ιούνιο, όχι Μάιο)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['Ιαν', 'Φεβ', 'Μαρ', 'Απρ'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, 'Το παρακάτω γραμμικό διάγραμμα καταγράφει το ποσό αποταμίευσης από τον Ιανουάριο έως τον Απρίλιο (μονάδα: €). Αν η «μέση αποταμίευση των πέντε μηνών» (Ιανουάριος–Μάιος) είναι 38 €, πόσα € πρέπει να αποταμιευτούν τον Μάιο;',
        '40 €', ['38 €', '45 €', '35 €'],
        'Συνολική αποταμίευση 5 μηνών = 38 × 5 = 190 €· οι πρώτοι 4 μήνες μαζί είναι 30 + 40 + 35 + 45 = 150 €· Μάιος = 190 − 150 = 40 €.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Αποταμίευση (€)', 50, 10), trap: 'Γραμμικό διάγραμμα και αντίστροφος υπολογισμός μέσου όρου' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, 'Το παρακάτω κυκλικό διάγραμμα δείχνει την κατανομή των αγαπημένων αθλημάτων των μαθητών της ΣΤ΄ Δημοτικού. Τι ποσοστό όλων των μαθητών προτιμά το «Μπάντμιντον»;',
        x + '%', ['20%', '30%', '75%'],
        'Το σύνολο του κυκλικού διαγράμματος είναι 100%: Μπάντμιντον = 100% − 35% − 25% − 15% = 25%.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'μπάλα ποδοσφαίρου', val: a, txt: a + '%' }, { name: 'μπάλα μπάσκετ', val: b, txt: b + '%' }, { name: 'Κολύμβηση', val: c, txt: c + '%' }, { name: 'Μπάντμιντον', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, 'Το παρακάτω κυκλικό διάγραμμα δείχνει πώς πηγαίνουν στο σχολείο ' + tot + ' μαθητές. Πόσοι μαθητές πηγαίνουν με «Λεωφορείο»;',
        ans + ' άτομα', [(tot * p1 / 100) + ' άτομα', p2 + ' άτομα', (ans + 20) + ' άτομα'],
        'Το λεωφορείο αποτελεί το 25%: ' + tot + ' × 25% = ' + ans + ' άτομα.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Περπάτημα', val: p1, txt: '40%' }, { name: 'Λεωφορείο', val: p2, txt: '25%' }, { name: 'Μετρό', val: p3, txt: '20%' }, { name: 'Σχολικό λεωφορείο', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, 'Σε ένα κυκλικό διάγραμμα, ένας κυκλικός τομέας που αντιστοιχεί στο ' + pct + '% του συνόλου τι επίκεντρη γωνία έχει (σε μοίρες);',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        'Επίκεντρη γωνία = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, 'Σε ένα κυκλικό διάγραμμα, η επίκεντρη γωνία του κυκλικού τομέα μιας κατηγορίας είναι ' + pair[0] + ' °. Τι ποσοστό του συνόλου αποτελεί αυτή η κατηγορία;',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, 'Το παρακάτω κυκλικό διάγραμμα δείχνει με επίκεντρες γωνίες την κατανομή των βιβλίων της βιβλιοθήκης. Πόσες μοίρες είναι η επίκεντρη γωνία για τα «Κόμικς»;',
        x + '°', ['60°', '120°', '100°'],
        'Το άθροισμα των επίκεντρων γωνιών είναι 360°: 360° − 120° − 90° − 60° = 90°.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Ιστορίες', val: a, txt: '120°' }, { name: 'Επιστήμη', val: b, txt: '90°' }, { name: 'Ιστορία', val: c, txt: '60°' }, { name: 'Κόμικς', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, 'Σε ένα κυκλικό διάγραμμα που δείχνει τις εξωσχολικές δραστηριότητες ' + tot + ' μαθητών, η επίκεντρη γωνία του τομέα «Ζωγραφική» είναι ακριβώς ορθή γωνία (90°). Πόσοι μαθητές συμμετέχουν στη ζωγραφική;',
        ans + ' άτομα', [(tot / 2) + ' άτομα', '90 μαθητές', (ans + 10) + ' άτομα'],
        '90° ÷ 360° = 1/4 (25%), άρα συμμετέχουν ' + tot + ' × 1/4 = ' + ans + ' άτομα.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, 'Το παρακάτω κυκλικό διάγραμμα καταγράφει τα ποτά που επέλεξαν ' + tot + ' πελάτες. Πόσοι περισσότεροι επέλεξαν «Τσάι με γάλα» από «Καφέ»;',
        diff + ' άτομα', ['25 άτομα', (tot * 0.45) + ' άτομα', (tot * 0.65) + ' άτομα'],
        'Η διαφορά τους είναι 45% − 20% = 25%, άρα η διαφορά σε πελάτες = ' + tot + ' × 25% = ' + diff + ' άτομα.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Τσάι με γάλα', val: 45, txt: '45%' }, { name: 'Τσάι με λεμόνι', val: 25, txt: '25%' }, { name: 'Καφές', val: 20, txt: '20%' }, { name: 'Άλλο', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, 'Ένα κυκλικό διάγραμμα χωρίζεται σε τρία μέρη: το Α αποτελεί το 1/2, το Β το 1/3 και το Γ το υπόλοιπο. Τι κλάσμα του συνόλου αποτελεί το Γ; (ως ανάγωγο κλάσμα)',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, 'Σε ένα κυκλικό διάγραμμα για ' + tot + ' ερωτηματολόγια συνολικά, η επιλογή «Πολύ ικανοποιημένος» έχει επίκεντρη γωνία ' + deg + ' °. Πόσα ερωτηματολόγια αντιστοιχούν στο «Πολύ ικανοποιημένος»;',
        ans + ' ερωτηματολόγια', [deg + ' ερωτηματολόγια', (tot - ans) + ' ερωτηματολόγια', (ans * 2) + ' ερωτηματολόγια'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' ερωτηματολόγια.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, 'Κατασκευάζεται κυκλικό διάγραμμα για 60 γλάστρες με λουλούδια: 15 τριανταφυλλιές, 25 τουλίπες, 20 χρυσάνθεμα. Πόσες μοίρες πρέπει να είναι η επίκεντρη γωνία για τις «Τουλίπες»;',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, 'Σε ένα κυκλικό διάγραμμα, τα βιβλία ιστοριών αποτελούν το 35% και τα κόμικς το 25%. Τι κλάσμα όλων των βιβλίων αποτελούν μαζί αυτές οι δύο κατηγορίες; (ως ανάγωγο κλάσμα)',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, 'Ποια είναι η κύρια λειτουργία του κυκλικού διαγράμματος;',
        'Η αναλογία κάθε μέρους ως προς το σύνολο (ποσοστό ή κλάσμα)',
        ['Η τάση μεταβολής της θερμοκρασίας κάθε μέρα', 'Η ακριβής καταγραφή του ύψους κάθε ατόμου', 'Η σύγκριση του συνολικού αριθμού μαθητών δύο διαφορετικών σχολείων'],
        'Το κυκλικό διάγραμμα παριστάνει με ολόκληρο τον κύκλο το σύνολο (100%), δείχνοντας με μια ματιά το ποσοστό που αντιστοιχεί σε κάθε κατηγορία.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, 'Σύμφωνα με το παρακάτω κυκλικό διάγραμμα, οι μαθητές που πηγαίνουν στο σχολείο με «μετρό» είναι ' + part + ' άτομα. Πόσοι μαθητές υπάρχουν συνολικά σε όλη την τάξη;',
        tot + ' άτομα', [(part * 3) + ' άτομα', H.fmt(part * 0.25) + ' άτομα', (tot + part) + ' άτομα'],
        'Υπολογισμός συνόλου αντίστροφα: το μετρό είναι 25% και αντιστοιχεί σε ' + part + ' άτομα, σύνολο = ' + part + ' ÷ 25% = ' + tot + ' άτομα!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Περπάτημα', val: 40, txt: '40%' }, { name: 'Μετρό', val: 25, txt: '25%' }, { name: 'Λεωφορείο', val: 20, txt: '20%' }, { name: 'Σχολικό λεωφορείο', val: 15, txt: '15%' }]), trap: 'Υπολογισμός συνόλου από έναν κυκλικό τομέα' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, 'Στο παρακάτω κυκλικό διάγραμμα, οι μαθητές που διάλεξαν «Παραμύθια» (45%) είναι κατά ' + diff + ' περισσότεροι από όσους διάλεξαν «Επιστημονικά βιβλία» (25%). Πόσοι μαθητές ρωτήθηκαν συνολικά;',
        tot + ' άτομα', [(diff * 4) + ' άτομα', (diff * 2) + ' άτομα', (tot / 2) + ' άτομα'],
        'Διαφορά ποσοστών = 45% − 25% = 20%, που αντιστοιχεί σε ' + diff + ' άτομα· σύνολο = ' + diff + ' ÷ 20% = ' + tot + ' άτομα!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Βιβλίο ιστοριών', val: 45, txt: '45%' }, { name: 'Επιστημονικά βιβλία', val: 25, txt: '25%' }, { name: 'Κόμικς', val: 20, txt: '20%' }, { name: 'Άλλο', val: 10, txt: '10%' }]), trap: 'Εύρεση συνόλου από τη διαφορά δύο τομέων' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'Το κυκλικό διάγραμμα του Σχολείου Α δείχνει 60% κορίτσια και του Σχολείου Β 50% κορίτσια. ' + H.pick(H.NAMES) + ' υποστηρίζει ότι «το Σχολείο Α έχει σίγουρα περισσότερα κορίτσια από το Σχολείο Β». Είναι σωστό αυτό που λέει;',
        'Λάθος, γιατί δεν γνωρίζουμε τον συνολικό αριθμό μαθητών του Σχολείου Α και του Σχολείου Β',
        ['Σωστό, γιατί 60% > 50%', 'Σωστό, γιατί τα κυκλικά διαγράμματα έχουν το ίδιο εμβαδόν', 'Λάθος, το Σχολείο Β έχει σίγουρα περισσότερα κορίτσια'],
        'Κλασική παγίδα! Αν το Σχολείο Α έχει 100 μαθητές (60 κορίτσια) και το Σχολείο Β 500 μαθητές (250 κορίτσια), τότε το Σχολείο Β έχει περισσότερα κορίτσια! Χωρίς το σύνολο δεν μπορούμε να συγκρίνουμε πραγματικούς αριθμούς.',
        { mode: 'mc', trap: 'Χωρίς το σύνολο δεν συγκρίνουμε πραγματικές τιμές από ποσοστά κυκλικού διαγράμματος' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, 'Ένα κυκλικό διάγραμμα χωρίζεται από μια διάμετρο σε δύο ημικύκλια. Το επάνω ημικύκλιο είναι όλο «Φαγητό» (50%) και το κάτω χωρίζεται σε «Μετακίνηση (' + p + '%)» και «Αποταμίευση». Τι ποσοστό του συνόλου αποτελεί η «Αποταμίευση»;',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        'Η διάμετρος χωρίζει τον κύκλο στη μέση, άρα το κάτω ημικύκλιο είναι 50%, επομένως Αποταμίευση = 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: 'Η διάμετρος δίνει έμμεσα τη συνθήκη του 50%' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, 'Ένα κυκλικό διάγραμμα έχει τέσσερα μέρη: το Α είναι 1/4, το Β είναι 35%, το Γ έχει επίκεντρη γωνία 72° και το Δ αποτελεί το υπόλοιπο. Τι ποσοστό του συνόλου είναι το Δ;',
        '20%', ['25%', '18%', '30%'],
        'Μετατρέπουμε όλα σε ποσοστά: Α = 1/4 = 25%, Γ = 72° ÷ 360° = 20%· Δ = 100% − 25% − 35% − 20% = 20%!',
        { mode: 'mc', trap: 'Μετατροπή κλασμάτων, ποσοστών και επίκεντρων γωνιών στην ίδια μορφή' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, 'Στο κυκλικό διάγραμμα, η «Κολύμβηση» είναι 20% και τα «Ομαδικά αθλήματα» 35%. Αν όσοι διάλεξαν «Κολύμβηση» είναι ' + cntA + ' άτομα, πόσοι διάλεξαν «Ομαδικά αθλήματα»;',
        cntB + ' άτομα', [(cntA * 5) + ' άτομα', (cntA + 15) + ' άτομα', (cntB + 10) + ' άτομα'],
        'Πρώτα βρίσκουμε το σύνολο: ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' άτομα· έπειτα τα ομαδικά αθλήματα: ' + (cntA * 5) + ' × 35% = ' + cntB + ' άτομα.',
        { mode: 'word', trap: 'Εύρεση πλήθους τομέα Β από τον τομέα Α' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'Ο μπαμπάς έχει μηνιαίο μισθό ' + salary + ' €. Στο κυκλικό διάγραμμα εξόδων: ενοίκιο 40%, διατροφή 30%, διάφορα 15% και τα υπόλοιπα αποταμίευση. Πόσα € αποταμιεύει τον μήνα; Πόσες μοίρες είναι η επίκεντρη γωνία της αποταμίευσης;',
        saveAmt + ' €, 54°', [(saveAmt * 2) + ' €, 108°', saveAmt + ' €, 15°', (salary * 0.25) + ' €, 90°'],
        'Η αποταμίευση είναι 100% − 40% − 30% − 15% = 15%· ποσό αποταμίευσης = ' + salary + ' × 15% = ' + saveAmt + ' €· επίκεντρη γωνία = 360° × 15% = 54°.',
        { mode: 'word', trap: 'Διπλό ερώτημα: ποσό και επίκεντρη γωνία' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'Το Σχολείο Α έχει 400 μαθητές και το κυκλικό διάγραμμα δείχνει ότι το 35% φορά γυαλιά. Το Σχολείο Β έχει 500 μαθητές και το 30% φορά γυαλιά. Ποιο σχολείο έχει περισσότερους μαθητές με γυαλιά και κατά πόσους;',
        'Το Σχολείο Β έχει περισσότερους, κατά 10 μαθητές', ['Το Σχολείο Α έχει περισσότερους, κατά 5 μαθητές', 'Το Σχολείο Α έχει περισσότερους, κατά 20 μαθητές', 'Και τα δύο σχολεία έχουν τον ίδιο αριθμό'],
        'Σχολείο Α: 400 × 35% = 140 μαθητές· Σχολείο Β: 500 × 30% = 150 μαθητές. Αν και το Β έχει μικρότερο ποσοστό, έχει μεγαλύτερο σύνολο, οπότε έχει 10 μαθητές περισσότερους!',
        { mode: 'word', trap: 'Σύγκριση πραγματικών τιμών σε δύο κυκλικά διαγράμματα με διαφορετικά σύνολα' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, 'Παρατηρήστε το παρακάτω ραβδόγραμμα πωλήσεων. Η Μάρκα Α φαίνεται πολύ ψηλότερη από τη Μάρκα Β. Πού είναι 【παραπλανητικό】 αυτό το διάγραμμα;',
        'Ο κατακόρυφος άξονας δεν ξεκινά από το 0 (ξεκινά από το 90), υπερβάλλοντας τη διαφορά τους',
        ['Δεν αναγράφονται αριθμητικές ετικέτες', 'Τα χρώματα των ράβδων είναι πολύ έντονα', 'Ο οριζόντιος άξονας έχει πολύ λίγες κατηγορίες'],
        'Ο κατακόρυφος άξονας ξεκινά από το 90, κάνοντας το 98 και το 92 (πραγματική διαφορά μόνο 6) να φαίνονται οπτικά σαν να έχουν 4πλάσια διαφορά!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Μάρκα Α', 'Μάρκα Β', 'Μάρκα Γ'], [98, 92, 95], 90, 100, 'Ικανοποίηση') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, 'Το σχολείο θέλει να συγκρίνει το συνολικό φιλανθρωπικό ποσό που συγκέντρωσαν πέντε τμήματα, από το ΣΤ1 έως το ΣΤ5. Ποιο διάγραμμα είναι καταλληλότερο;',
        'Ραβδόγραμμα', ['Γραμμικό διάγραμμα', 'Κυκλικό διάγραμμα', 'Εικονόγραμμα (δεν δείχνει ακριβή ποσά)'],
        'Το ραβδόγραμμα είναι ιδανικό για καθαρή σύγκριση συγκεκριμένων τιμών μεταξύ ξεχωριστών κατηγοριών.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, 'Το μετεωρολογικό γραφείο θέλει να δείξει την τάση μεταβολής της μέσης θερμοκρασίας της πόλης από τον Ιανουάριο έως τον Δεκέμβριο. Ποιο διάγραμμα είναι καταλληλότερο;',
        'Γραμμικό διάγραμμα', ['Κυκλικό διάγραμμα', 'Σύνθετο ραβδόγραμμα', 'Εικονόγραμμα'],
        'Για την παρουσίαση αυξητικής ή πτωτικής τάσης στον χρόνο, πρώτη επιλογή είναι το γραμμικό διάγραμμα.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'Ο μπαμπάς θέλει να δει με μια ματιά τι ποσοστό του μηνιαίου εισοδήματος αποτελεί το ενοίκιο, η διατροφή, η μετακίνηση και η αποταμίευση. Ποιο διάγραμμα είναι καταλληλότερο;',
        'Κυκλικό διάγραμμα', ['Γραμμικό διάγραμμα', 'Εικονόγραμμα', 'Ιστόγραμμα'],
        'Το κυκλικό διάγραμμα χρησιμοποιείται ειδικά για την κατανομή μερών που αποτελούν το 100% ενός συνόλου.', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, 'Το σχολείο θέλει να συγκρίνει στο ίδιο διάγραμμα τον αριθμό αγοριών και κοριτσιών που συμμετέχουν σε εξωσχολικές δραστηριότητες από την Α\' έως τη ΣΤ\' Δημοτικού. Ποιο είναι καταλληλότερο;',
        'Σύνθετο ραβδόγραμμα', ['Απλό γραμμικό διάγραμμα', 'Κυκλικό διάγραμμα', 'Απλό εικονόγραμμα'],
        'Το σύνθετο ραβδόγραμμα δείχνει δίπλα-δίπλα τα δεδομένα αγοριών και κοριτσιών σε κάθε τάξη, διευκολύνοντας τη σύγκριση.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, 'Παρατηρήστε το παρακάτω ραβδόγραμμα όπου ο κατακόρυφος άξονας ξεκινά από το 100. Πόσα τεμάχια διαφέρουν στην πραγματικότητα οι πωλήσεις του Καταστήματος Α από του Καταστήματος Β;',
        (v1 - v2) + ' τεμάχια', [v1 + ' τεμάχια', ((v1 - v2) * 3) + ' τεμάχια', '100 τεμάχια'],
        'Μην ξεγελιέστε από τη διαφορά ύψους των ράβδων! Διαβάστε κατευθείαν τις πραγματικές τιμές: ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' τεμάχια.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['Κατάστημα Α', 'Κατάστημα Β', 'Κατάστημα Γ'], [v1, v2, v2 + 2], 100, 112, 'Πωλήσεις (τεμάχια)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'Σε ένα εικονόγραμμα διαφήμισης, το εικονίδιο αυτοκινήτου για τις «Πωλήσεις μας» είναι διπλάσιο σε μέγεθος από του «Ανταγωνιστή», ενώ δίπλα γράφει απλώς «Κάθε αυτοκίνητο αντιστοιχεί σε 100 οχήματα». Ποιο είναι το πρόβλημα;',
        'Τα εικονίδια δεν έχουν το ίδιο μέγεθος, υπερβάλλοντας οπτικά σε εμβαδόν τις πωλήσεις της εταιρείας',
        ['Το να αντιστοιχεί κάθε αυτοκίνητο σε 100 οχήματα είναι πολύ μεγάλο', 'Θα έπρεπε να έχει οριζόντια διάταξη', 'Το σχέδιο του αυτοκινήτου είναι πολύ περίπλοκο'],
        'Όλα τα εικονίδια ενός εικονογράμματος πρέπει να έχουν ακριβώς το ίδιο μέγεθος, αλλιώς παραπλανούν τον αναγνώστη ότι το μεγαλύτερο εικονίδιο δείχνει μεγαλύτερη ποσότητα.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, 'Μια διαφήμιση παρουσιάζει ένα κυκλικό διάγραμμα κεκλιμένο σε τρισδιάστατη (3D) μορφή, τοποθετώντας τον τομέα του δικού της προϊόντος μπροστά. Τι οπτική παραπλάνηση προκαλεί αυτό;',
        'Μεγεθύνει οπτικά τον μπροστινό τομέα, ώστε το ποσοστό του να φαίνεται μεγαλύτερο από το πραγματικό',
        ['Κάνει το άθροισμα των ποσοστών μεγαλύτερο από 100%', 'Κάνει αδύνατη τη μέτρηση της επίκεντρης γωνίας', 'Δεν προκαλεί καμία παραπλάνηση'],
        'Η τρισδιάστατη προοπτική κάνει τον κοντινό μπροστινό τομέα να φαίνεται πιο παχύς και με μεγαλύτερη επιφάνεια, γι\' αυτό χρησιμοποιείται συχνά σε διαφημίσεις για να φανεί μεγαλύτερο το μερίδιο αγοράς.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'Σε ένα γραμμικό διάγραμμα, ο οριζόντιος άξονας σημειώνει σε ίσες αποστάσεις τα έτη «2015, 2020, 2021, 2022». Ποιο είναι το πρόβλημα αυτής της σήμανσης;',
        'Τα χρονικά διαστήματα στον οριζόντιο άξονα δεν είναι ίσα (πρώτα 5 έτη, μετά 1 έτος), παραμορφώνοντας την κλίση της μεταβολής',
        ['Τα έτη είναι πολύ λίγα για γραμμικό διάγραμμα', 'Θα έπρεπε να ξεκινά αντίστροφα από το 2022', 'Είναι απολύτως σωστό, χωρίς κανένα πρόβλημα'],
        'Ο οριζόντιος άξονας ενός γραμμικού διαγράμματος πρέπει να έχει ίσα χρονικά διαστήματα, αλλιώς η κλίση δεν αποτυπώνει σωστά τον ρυθμό αύξησης.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'Ένα σύνθετο ραβδόγραμμα έχει μπλε και κόκκινες ράβδους, αλλά δεν έχει ούτε «υπόμνημα» ούτε μονάδα μέτρησης στον κατακόρυφο άξονα. Τι πρόβλημα θα αντιμετωπίσει ο αναγνώστης;',
        'Δεν μπορεί να ξεχωρίσει τι εκπροσωπεί η μπλε και η κόκκινη ράβδος ούτε την πραγματική μονάδα μέτρησης των δεδομένων',
        ['Δεν μπορεί να δει ποια ράβδος είναι ψηλότερη', 'Το πλάτος των ράβδων είναι σίγουρα λάθος', 'Δεν μπορεί να χρησιμοποιήσει αριθμομηχανή'],
        'Ένα πλήρες στατιστικό διάγραμμα πρέπει να περιέχει τίτλο, ετικέτες αξόνων (με μονάδες) και υπόμνημα (στα σύνθετα διαγράμματα).', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, 'Για να παρουσιάσουμε τον ετήσιο αριθμό επισκεπτών σε πέντε μεγάλους χώρους αναψυχής (μεταξύ 120000 και 480000), ποιο διάγραμμα είναι καταλληλότερο;',
        'Ραβδόγραμμα όπου κάθε υποδιαίρεση αντιστοιχεί σε 50000 ή 100000 επισκέπτες', ['Εικονόγραμμα όπου κάθε σύμβολο αντιστοιχεί σε 1 άτομο', 'Ραβδόγραμμα όπου κάθε υποδιαίρεση αντιστοιχεί σε 10 άτομα', 'Κυκλικό διάγραμμα χωρίς ενδείξεις τιμών'],
        'Όταν οι αριθμοί είναι μεγάλοι, χρησιμοποιούμε ραβδόγραμμα με κατάλληλη κλίμακα (π.χ. κάθε υποδιαίρεση να αντιστοιχεί σε 50000 άτομα).', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'Σε ένα ραβδόγραμμα, ο κατακόρυφος άξονας γράφει σε ίσες αποστάσεις από κάτω προς τα πάνω «0, 10, 20, 50, 100». Πού είναι το λάθος;',
        'Κάθε διάστημα του κατακόρυφου άξονα δεν αντιστοιχεί στην ίδια τιμή (ανομοιόμορφη κλίμακα)',
        ['Ο κατακόρυφος άξονας δεν πρέπει να ξεκινά από το 0', 'Η μέγιστη τιμή δεν πρέπει να ξεπερνά το 50', 'Δεν γράφτηκε το 0 στον οριζόντιο άξονα'],
        'Κάθε ίσο διάστημα στον κατακόρυφο άξονα πρέπει να αντιστοιχεί στην ίδια τιμή (π.χ. 20), αλλιώς οι αναλογίες ύψους των ράβδων αλλοιώνονται εντελώς.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, 'Παρατηρήστε το παρακάτω ραβδόγραμμα όπου ο κατακόρυφος άξονας ξεκινά από το 80: το ύψος της ράβδου της Μάρκας Α (96 βαθμοί) είναι 【4πλάσιο】 από της Μάρκας Β (84 βαθμοί), όμως στην πραγματικότητα κατά τι ποσοστό είναι μεγαλύτερη η Μάρκα Α από τη Μάρκα Β; (στρογγυλοποίηση σε ακέραιο)',
        'Περίπου 14% (στην πραγματικότητα είναι μόνο 12 βαθμούς μεγαλύτερη)', ['300% (4πλάσια)', '400%', '12%'],
        'Οπτική παγίδα! Τα ύψη των ράβδων είναι 16 έναντι 4 διαστημάτων (φαίνεται 4πλάσιο), αλλά οι πραγματικές τιμές είναι 96 έναντι 84: αύξηση (96 − 84) ÷ 84 × 100% ≈ 14.3%!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Μάρκα Α', 'Μάρκα Β', 'Μάρκα Γ'], [96, 84, 88], 80, 100, 'Βαθμολογία'), trap: 'Κομμένος κατακόρυφος άξονας: οπτικό πολλαπλάσιο έναντι πραγματικής αύξησης' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'Τα φετινά κέρδη μιας εταιρείας είναι 2 φορές τα περσινά. Μια αφίσα σχεδίασε για τα φετινά κέρδη ένα μεγάλο τετράγωνο πουγκί με πλευρά διπλάσια από το περσινό. Πόσες φορές μεγαλύτερη έδειξε την αύξηση ως προς το εμβαδόν;',
        '4 φορές', ['2 φορές', '3 φορές', '8 φορές'],
        'Όταν διπλασιάζεται η πλευρά, το εμβαδόν πολλαπλασιάζεται επί 2 × 2 = 4 φορές! Η μεγέθυνση όλου του εικονιδίου αντί της αύξησης του πλήθους των εικονιδίων παραπλανά έντονα.',
        { mode: 'mc', trap: 'Διπλασιασμός μήκους και πλάτους τετραπλασιάζει το εμβαδόν' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, 'Μια εφημερίδα δημοσιεύει δίπλα-δίπλα τα γραμμικά διαγράμματα πωλήσεων των καταστημάτων Α και Β: στο Α κάθε υποδιαίρεση του κατακόρυφου άξονα είναι 10 τεμάχια, στο Β είναι 100 τεμάχια, και οι κλίσεις των γραμμών φαίνονται ίδιες. Ποιο κατάστημα αυξάνεται ταχύτερα;',
        'Το κατάστημα Β αυξάνεται πολύ ταχύτερα (κάθε υποδιαίρεση είναι 10 φορές μεγαλύτερη από του Α)',
        ['Και τα δύο καταστήματα αυξάνονται με τον ίδιο ακριβώς ρυθμό', 'Το κατάστημα Α αυξάνεται ταχύτερα', 'Δεν μπορούν να συγκριθούν'],
        'Όταν συγκρίνουμε δύο διαγράμματα, ελέγχουμε πάντα την κλίμακα του κατακόρυφου άξονα! Με ίδια κλίση, η αύξηση του Β (100 ανά υποδιαίρεση) είναι 10πλάσια από του Α (10 ανά υποδιαίρεση)!',
        { mode: 'mc', trap: 'Διαφορετικές κλίμακες στον κατακόρυφο άξονα δεν επιτρέπουν άμεση σύγκριση κλίσης' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, 'Μια διαφήμιση αναψυκτικού ισχυρίζεται «Έως και 80% των πολιτών προτιμούν τη μάρκα μας!», όμως στα ψιλά γράμματα φαίνεται ότι ρωτήθηκαν μόνο 5 άτομα (εκ των οποίων τα 4 ήταν υπάλληλοι της εταιρείας). Ποιο είναι το σοβαρό πρόβλημα;',
        'Το δείγμα είναι πολύ μικρό και μεροληπτικό, οπότε δεν αντιπροσωπεύει το σύνολο των πολιτών',
        ['Το 4 ÷ 5 δεν ισούται με 80%', 'Δεν πρέπει να εκφράζεται το αποτέλεσμα σε ποσοστό', 'Θα αρκούσε να ρωτήσουν 6 άτομα'],
        'Παρόλο που 4/5 = 80% είναι αριθμητικά σωστό, το πολύ μικρό δείγμα (μόνο 5 άτομα) και το ότι ρωτήθηκαν υπάλληλοι της εταιρείας στερούνται αντιπροσωπευτικότητας· πρόκειται για τυπική παραπλανητική στατιστική!',
        { mode: 'mc', trap: 'Παραπλάνηση από πολύ μικρό και μεροληπτικό δείγμα' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, 'Σε έρευνα ενδιαφερόντων «πολλαπλής επιλογής», τα αποτελέσματα ήταν: Διάβασμα 60%, Αθλητισμός 55%, Μουσική 45% (άθροισμα 160%). Γιατί 【δεν μπορούμε】 να απεικονίσουμε αυτά τα δεδομένα σε κυκλικό διάγραμμα;',
        'Επειδή οι πολλαπλές επιλογές κάνουν το άθροισμα μεγαλύτερο από 100%, ενώ στο κυκλικό διάγραμμα το άθροισμα των τομέων πρέπει να είναι ακριβώς 100%',
        ['Επειδή δεν υπάρχουν πάνω από 4 κατηγορίες', 'Επειδή τα ποσοστά δεν μπορούν να είναι μεγαλύτερα από 50%', 'Επειδή έπρεπε πρώτα να διαιρεθούν όλα διά 2'],
        'Το κυκλικό διάγραμμα αφορά μόνο δεδομένα μίας επιλογής με άθροισμα 100%· για δεδομένα πολλαπλής επιλογής χρησιμοποιούμε ραβδόγραμμα!',
        { mode: 'mc', trap: 'Δεδομένα πολλαπλής επιλογής με άθροισμα άνω του 100% δεν μπαίνουν σε κυκλικό διάγραμμα' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, 'Για να διορθώσουμε ένα παραπλανητικό ραβδόγραμμα που ξεκινά από το 50 στον κατακόρυφο άξονα και να το κάνουμε 【αντικειμενικό και μη παραπλανητικό】, ποια είναι η πιο άμεση διόρθωση;',
        'Να ξεκινά ο κατακόρυφος άξονας από το 0 με ομοιόμορφη κλίμακα',
        ['Να βαφτούν όλες οι ράβδοι με το ίδιο χρώμα', 'Να ανταλλαγούν ο οριζόντιος και ο κατακόρυφος άξονας', 'Να διαγραφεί η ράβδος με τη μικρότερη τιμή'],
        'Σε ένα ραβδόγραμμα, το μήκος κάθε ράβδου πρέπει να αποδίδει πιστά την αναλογία των τιμών· ο κατακόρυφος άξονας πρέπει να ξεκινά από το 0 και κάθε υποδιαίρεση να έχει ίσο διάστημα.',
        { mode: 'mc', trap: 'Τρόπος διόρθωσης παραπλανητικού γραφήματος με κομμένο κατακόρυφο άξονα' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'Ένα φροντιστήριο τύπωσε το παρακάτω ραβδόγραμμα διαφημίζοντας: «Μετά τη χρήση του βιβλίου μας, οι βαθμοί τριπλασιάστηκαν!». Με βάση τα πραγματικά δεδομένα του γραφήματος (αρχικά 82 βαθμοί, τώρα 88 βαθμοί), εξήγησε γιατί η διαφήμιση είναι παραπλανητική και υπολόγισε πόσους βαθμούς αυξήθηκαν στην πραγματικότητα.',
        'Ο κατακόρυφος άξονας ξεκινά από το 80 διογκώνοντας οπτικά το ύψος· στην πραγματικότητα η αύξηση είναι μόνο 6 βαθμοί (περίπου 7.3%)',
        ['Η κλίμακα του κατακόρυφου άξονα είναι απολύτως σωστή· πράγματι αυξήθηκαν 3 φορές', 'Στην πραγματικότητα αυξήθηκαν κατά 24 βαθμούς', 'Το χρονικό διάστημα στον οριζόντιο άξονα είναι λάθος· στην πραγματικότητα μειώθηκαν κατά 6 βαθμούς'],
        'Το ύψος της ράβδου από 2 τετράγωνα σε 8 μοιάζει 4πλάσιο, αλλά είναι οπτικό τέχνασμα επειδή ο άξονας ξεκινά από το 80· η πραγματική αύξηση είναι μόνο 88 − 82 = 6 βαθμοί (6 ÷ 82 ≈ 7.3%).',
        { mode: 'word', svg: H.SVG.misleadingBar(['Πριν τη χρήση', 'Μετά τη χρήση', 'Στόχος'], [82, 88, 90], 80, 92, 'Μέσος όρος'), trap: 'Αποκάλυψη υπερβολής διαφήμισης με πραγματικά δεδομένα' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, 'Αντιστοίχισε κατά σειρά το καταλληλότερο διάγραμμα για καθεμία από τις παρακάτω τρεις έρευνες (βαθμολογείται μόνο αν είναι όλα σωστά): (α) Τάση του ετήσιου αριθμού αποφοίτων του σχολείου μας τα τελευταία 10 χρόνια· (β) Ποσοστό των φετινών αποφοίτων ΣΤ΄ Δημοτικού ανά περιοχή Γυμνασίου· (γ) Αριθμός δανεισμών βιβλίων αγοριών και κοριτσιών στα τέσσερα τμήματα της ΣΤ΄ τάξης.',
        '(α) Γραμμικό διάγραμμα, (β) Κυκλικό διάγραμμα, (γ) Σύνθετο ραβδόγραμμα',
        ['(α) Ραβδόγραμμα, (β) Γραμμικό διάγραμμα, (γ) Κυκλικό διάγραμμα', '(α) Κυκλικό διάγραμμα, (β) Ραβδόγραμμα, (γ) Γραμμικό διάγραμμα', '(α) Γραμμικό διάγραμμα, (β) Σύνθετο ραβδόγραμμα, (γ) Κυκλικό διάγραμμα'],
        'Χρονική τάση → γραμμικό διάγραμμα· ποσοστό επί του συνόλου → κυκλικό διάγραμμα· διπλή σύγκριση αγοριών/κοριτσιών ανά ομάδα → σύνθετο ραβδόγραμμα.',
        { mode: 'mc', trap: 'Συνδυαστική αντιστοίχιση τριών διαγραμμάτων (σωστό μόνο αν είναι όλα σωστά)' });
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
  B["P6"] = B["P6"] || {};
  var ADDON = {"MATH-P6-01-DECDIV":[[1,"3.63 ÷ 1.1 = ?","3.3",[],"Πολλαπλασιάζουμε τόσο τον διαιρετέο όσο και τον διαιρέτη με το 10 για να πάρουμε 36.3 ÷ 11 = 3.3. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Μετακίνηση της υποδιαστολής τόσο στον διαιρετέο όσο και στον διαιρέτη ώστε ο διαιρέτης να γίνει ακέραιος",null],[1,"0.07 ÷ 0.1 ÷ 0.1 = ?","7",[],"Η διαίρεση με το 0.1 ισοδυναμεί με πολλαπλασιασμό επί 10· 0.07 × 10 × 10 = 7. | Οδηγία βαθμολόγησης: Συχνά συγχέεται με τον πολλαπλασιασμό επί 0.1 που δίνει 0.0007 (0 μονάδες).","fill","Η διαίρεση με το 0.1 ισούται με πολλαπλασιασμό επί 10",null],[1,"7.2 ÷ 0.09 × 2 = ?","160",[],"7.2 ÷ 0.09 = 720 ÷ 9 = 80· 80 × 2 = 160. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Διαίρεση με διαιρέτη δύο δεκαδικών ψηφίων (προσθήκη μηδενικού) και έπειτα πολλαπλασιασμός",null],[1,"57 ÷ 0.13 × 5 × 0.13 = ?","285",[],"Απλοποιούμε πρώτα το ÷ 0.13 με το × 0.13: 57 × 5 = 285. | Οδηγία βαθμολόγησης: Ο απευθείας υπολογισμός 57 ÷ 0.13 δίνει άπειρο δεκαδικό· χρησιμοποιήστε απλοποίηση για έξυπνο υπολογισμό!","fill","Αναδιάταξη πολλαπλασιασμού/διαίρεσης με τα πρόσημά τους για απλοποίηση του 0.13",null],[1,"(2.37 + 2.73) × 7.77 = ? (Δώστε την απάντησή σας στρογγυλοποιημένη σε 2 δεκαδικά ψηφία)","39.63",[],"2.37 + 2.73 = 5.1· 5.1 × 7.77 = 39.627 ≈ 39.63. | Οδηγία βαθμολόγησης: Πρέπει να στρογγυλοποιηθεί σε 2 δεκαδικά ψηφία.","fill","Πρόσθεση εντός παρενθέσεων, πολλαπλασιασμός και στρογγυλοποίηση σε 2 δεκαδικά ψηφία",null],[1,"Ποια από τις παρακάτω παραστάσεις είναι η πιο κατάλληλη για να εκτιμήσουμε την τιμή του «15.97 ÷ 4.28»;","16 ÷ 4",["16 ÷ 5","15 ÷ 5","17 ÷ 4"],"Το 15.97 είναι κοντά στο 16, το 4.28 είναι κοντά στο 4 και το 16 διαιρείται ακριβώς με το 4, οπότε το 16 ÷ 4 είναι η καλύτερη εκτίμηση. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 16 ÷ 4.","mc","Εκτίμηση διαίρεσης δεκαδικών",null],[1,"Ποια από τις παρακάτω παραστάσεις έχει τιμή ίση με 0.78;","78 ÷ 100",["78 ÷ 0.1","78 ÷ 0.01","78 ÷ 10"],"78 ÷ 100 = 0.78· η διαίρεση με 0.1 ή 0.01 μεγαλώνει τον αριθμό σε 780 ή 7800. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 78 ÷ 100.","mc","Η διαίρεση με το 100 μετακινεί την υποδιαστολή 2 θέσεις προς τα αριστερά",null],[1,"Ένα κατάστημα τσαγιού πουλάει 1.8 kg φύλλα τσαγιού προς $50.4. Ποια είναι η μέση τιμή των φύλλων τσαγιού ανά kg;","$28",[],"Μέση τιμή ανά kg: 50.4 ÷ 1.8 = 504 ÷ 18 = 28 (δολάρια)\nΑπάντηση: Η μέση τιμή των φύλλων τσαγιού είναι $28 ανά kg. | Οδηγία βαθμολόγησης: Απαιτείται πλήρης οριζόντια πράξη, μονάδα και τελική πρόταση απάντησης.","word","Διαίρεση δεκαδικών για εύρεση τιμής μονάδας",null],[1,"Μια κορδέλα μήκους 4.14 m κόβεται σε κομμάτια των 0.23 m το καθένα. Μπορούν να κοπούν το πολύ ______ κομμάτια.","18",[],"4.14 ÷ 0.23 = 414 ÷ 23 = 18 κομμάτια. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Διαίρεση δεκαδικών με στρογγυλοποίηση προς τα κάτω (αριθμός κομματιών κορδέλας)",null],[1,"Η αρχική τιμή ενός μπουκαλιού γάλακτος σόγιας είναι $39.8. Τώρα βρίσκεται σε προσφορά με $7.5 φθηνότερα ανά μπουκάλι. Η μαμά πληρώνει $100 για να αγοράσει 2 μπουκάλια γάλα σόγιας σε προσφορά. Πόσα ρέστα πρέπει να πάρει;","$35.4",[],"Ρέστα: 100 - (39.8 - 7.5) × 2 = 100 - 32.3 × 2 = 100 - 64.6 = 35.4 (δολάρια)\nΑπάντηση: Πρέπει να πάρει $35.4 ρέστα. | Οδηγία βαθμολόγησης: Οι παρενθέσεις πρέπει να χρησιμοποιηθούν σωστά στην οριζόντια παράσταση.","word","Έκπτωση σε 2 μπουκάλια και εύρεση ρέστων",null],[2,"Το μαθητικό εισιτήριο λεωφορείου για το Μουσείο Επιστημών είναι $4.7 ανά μαθητή. Ο δάσκαλος έχει $147.7. Μπορούν να πάρουν το λεωφορείο το πολύ ______ μαθητές και θα περισσέψουν $______.","31, 2",[],"147.7 ÷ 4.7 = 1477 ÷ 47 = 31 ... 20 (διαιρούμε το υπόλοιπο με το 10 για να βρούμε το πραγματικό υπόλοιπο των $2.0)· το πολύ 31 μαθητές μπορούν να πάρουν το λεωφορείο, με $2 να περισσεύουν. | Οδηγία βαθμολόγησης: Πολύ συχνό λάθος είναι να ξεχνάμε να διαιρέσουμε το υπόλοιπο με το 10 και να γράφουμε ότι περισσεύουν $20 (0 μονάδες)!","fill","Διαίρεση δεκαδικών με αναγωγή υπολοίπου (το πολύ πόσοι μαθητές)",null],[2,"Η Σίου Φονγκ έχει $155.3 στις αποταμιεύσεις της. Θέλει να αγοράσει μια σειρά εγκυκλοπαιδειών που κοστίζει $500. Αν αποταμιεύει $8.5 κάθε μέρα ξεκινώντας από αύριο, πόσες ημέρες τουλάχιστον χρειάζεται να αποταμιεύει;","41 ημέρες",[],"Ποσό που λείπει ακόμα: 500 - 155.3 = 344.7 (δολάρια)\nΗμέρες που χρειάζονται: 344.7 ÷ 8.5 ≈ 40.55 (ημέρες)\nΟι 40 ημέρες δεν αρκούν, οπότε πρέπει να αποταμιεύει για τουλάχιστον 41 ημέρες.\nΑπάντηση: Χρειάζεται να αποταμιεύει για τουλάχιστον 41 ημέρες. | Οδηγία βαθμολόγησης: Πρέπει να στρογγυλοποιηθεί προς τα πάνω στις 41 ημέρες· η απάντηση 40 ημέρες χάνει τη μονάδα της απάντησης.","word","Διαίρεση δεκαδικών με στρογγυλοποίηση προς τα πάνω (τουλάχιστον πόσες ημέρες)",null],[2,"Ένα γυάλινο βάζο γεμάτο χρωματιστές χάντρες ζυγίζει 1.4 kg συνολικά. Αφού αφαιρέθηκαν οι μισές χάντρες, οι υπόλοιπες χάντρες και το βάζο ζυγίζουν 0.8 kg συνολικά. Οι χάντρες που υπήρχαν αρχικά στο βάζο ζύγιζαν ______ kg και το άδειο γυάλινο βάζο ζυγίζει ______ kg.","1.2, 0.2",[],"Οι μισές χάντρες που αφαιρέθηκαν ζυγίζουν 1.4 - 0.8 = 0.6 kg· άρα οι αρχικές χάντρες ζύγιζαν 0.6 × 2 = 1.2 kg· το άδειο γυάλινο βάζο ζυγίζει 1.4 - 1.2 = 0.2 kg. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Αντίστροφος υπολογισμός από το βάρος μετά την αφαίρεση του μισού για εύρεση αρχικού καθαρού βάρους και βάρους δοχείου",null],[2,"Μετατρέψτε το 27.536 σε μεικτό αριθμό στην απλούστερη μορφή του: ______","27 67/125",[],"0.536 = 536/1000· διαιρούμε τόσο τον αριθμητή όσο και τον παρονομαστή με το 8 (Μ.Κ.Δ.) για να πάρουμε 67/125, οπότε η απάντηση είναι 27 67/125. | Οδηγία βαθμολόγησης: Αφαιρούνται μονάδες αν δεν απλοποιηθεί στην απλούστερη μορφή.","fill","Μετατροπή δεκαδικού σε κλάσμα: αριθμός 3 δεκαδικών ψηφίων στον απλούστερο μεικτό αριθμό",null],[3,"Οι ταχυδρομικές χρεώσεις μιας εταιρείας ταχυμεταφορών είναι οι εξής: $16 για τα πρώτα 0.5 kg και $4.50 για κάθε επιπλέον 0.1 kg (κάθε βάρος μικρότερο από 0.1 kg λογίζεται ως 0.1 kg). Ο κ. Τσαν στέλνει ένα δέμα βάρους 0.86 kg. Πρέπει να πληρώσει $______ για ταχυδρομικά τέλη.","34",[],"Βάρος που υπερβαίνει τα πρώτα 0.5 kg = 0.86 - 0.5 = 0.36 kg· εφόσον κάθε τμήμα μικρότερο από 0.1 kg χρεώνεται ως 0.1 kg, τα 0.36 kg χρεώνονται ως 0.4 kg (δηλ. 4 μονάδες των 0.1 kg): 16 + 4.5 × 4 = 16 + 18 = $34! | Οδηγία βαθμολόγησης: Η παράλειψη στρογγυλοποίησης προς τα πάνω και ο υπολογισμός 3.6 μονάδων δίνει $32.2 (0 μονάδες)! Πολύ συχνό πρακτικό πρόβλημα εξετάσεων.","fill","Κλιμακωτή ταχυδρομική χρέωση με στρογγυλοποίηση προς τα πάνω (μέρος του 0.1 kg λογίζεται ως 0.1 kg)",null],[3,"Το Κατάστημα A πουλάει προστατευτικές μάσκες προς $120 το κουτί με προσφορά «Αγοράστε 2, Πάρτε 1 Δωρεάν». Το Κατάστημα B πουλάει τις ίδιες μάσκες προς $149 το κουτί με προσφορά «Προσθέστε $1 για 1 Επιπλέον Κουτί». Ο θείος πρέπει να αγοράσει 6 κουτιά μάσκες. Επιλέγει το κατάστημα με τη χαμηλότερη μέση τιμή και πληρώνει $500. Πρέπει να πάρει $______ ρέστα.","50",[],"Σύγκριση για 6 κουτιά: Κατάστημα A «Αγοράστε 2, Πάρτε 1 Δωρεάν» (3 κουτιά ανά σετ προς $240), για 6 κουτιά χρειάζεται 2 σετ = 240 × 2 = $480· Κατάστημα B «Προσθέστε $1 για 1 επιπλέον» (2 κουτιά προς $150), για 6 κουτιά χρειάζεται 3 σετ = 150 × 3 = $450 (φθηνότερο!). Πληρώνοντας $500 παίρνει ρέστα 500 - 450 = $50. | Οδηγία βαθμολόγησης: Η επιλογή του Καταστήματος A με απάντηση $20 ρέστα παίρνει 0 μονάδες.","fill","Σύγκριση δύο προωθητικών προσφορών και υπολογισμός ρέστων (Αγορά 2 + 1 Δωρεάν έναντι +$1 για 1 επιπλέον)",null],[1,"3 3/5 - 1 4/5 ÷ 3/5 = ? (Δώστε την απάντησή σας στην απλούστερη μορφή της)","3/5",[],"Κάνουμε πρώτα τη διαίρεση: (9/5) ÷ (3/5) = 3· έπειτα αφαιρούμε: 3 3/5 - 3 = 3/5. | Οδηγία βαθμολόγησης: Η διαίρεση προηγείται της αφαίρεσης· απλοποιήστε την απάντηση.","fill","Πράξεις με μεικτά κλάσματα (διαίρεση πριν από αφαίρεση)",null],[1,"2.3 × 51 ÷ 3 = ?","39.1",[],"Υπολογίζουμε πρώτα 51 ÷ 3 = 17, και έπειτα 2.3 × 17 = 39.1. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Έξυπνος πολλαπλασιασμός/διαίρεση δεκαδικών: διαίρεση 51 ÷ 3 = 17 πρώτα",null],[1,"Για ποιο από τα παρακάτω ζεύγη αριθμών το γινόμενό τους ισούται με το Ελάχιστο Κοινό Πολλαπλάσιό (Ε.Κ.Π.) τους;","13 και 15",["2 και 4","6 και 9","14 και 21"],"Μόνο οι πρώτοι μεταξύ τους αριθμοί (Μ.Κ.Δ. = 1) έχουν γινόμενο ίσο με το Ε.Κ.Π. τους. Το 13 και το 15 είναι πρώτοι μεταξύ τους, ενώ τα άλλα τρία ζεύγη έχουν όλα κοινό διαιρέτη μεγαλύτερο του 1. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 13 και 15.","mc","Το γινόμενο πρώτων μεταξύ τους αριθμών ισούται με το Ε.Κ.Π. τους",null],[2,"Το προτεινόμενο ύψος ενός παιδικού γραφείου μελέτης είναι το μισό του ύψους του μαθητή. Ο Σίου Σινγκ έχει ύψος 135.4 cm και το γραφείο μελέτης που χρησιμοποιεί τώρα έχει ύψος 69.5 cm. Το γραφείο του είναι ______ cm ψηλότερο από το προτεινόμενο ύψος.","1.8",[],"Προτεινόμενο ύψος = 135.4 ÷ 2 = 67.7 cm· ψηλότερο κατά 69.5 - 67.7 = 1.8 cm. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Διαφορά μεταξύ πραγματικού ύψους γραφείου και προτεινόμενου ύψους (μισό του ύψους σώματος)",null]],"MATH-P6-02-PCT1":[[1,"(a) Μετατρέψτε το 2 7/10 σε ποσοστό: ______· (b) Μετατρέψτε το 24% σε κλάσμα στην απλούστερη μορφή του: ______.","(a) 270%; (b) 6/25",[],"(a) 2.7 × 100% = 270%· (b) 24/100 = 6/25. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό· αφαιρούνται μονάδες αν το (b) δεν είναι απλοποιημένο.","fill","Μετατροπή μεταξύ μεικτών αριθμών, ποσοστών και απλούστερων κλασμάτων",null],[1,"Ποιος από τους παρακάτω αριθμούς έχει τη ΜΙΚΡΟΤΕΡΗ τιμή;","0.2%",["0.02","2%","0.2"],"Μετατρέπουμε όλους σε δεκαδικούς: 0.2% = 0.002, 0.02 = 0.02, 2% = 0.02, 0.2 = 0.2· επομένως το 0.2% είναι το μικρότερο. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 0.2%.","mc","Σύγκριση 0.2% έναντι 0.02 έναντι 2%",null],[1,"Δεδομένου ότι A = 7 19/25 και C = 779%, και η τιμή του B βρίσκεται μεταξύ του A και του C, ποια από τις παρακάτω θα μπορούσε να είναι η τιμή του B;","7.77",["7.73","7.79","7.8"],"A = 7.76 και C = 7.79· αυστηρά μεταξύ 7.76 και 7.79 ταιριάζει μόνο το 7.77. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 7.77.","mc","Εύρεση δεκαδικού μεταξύ ενός μεικτού αριθμού και ενός ποσοστού",null],[1,"1.76 × 50% ÷ 3/5 = ? (Δώστε την απάντησή σας ως μεικτό αριθμό στην απλούστερη μορφή του)","1 7/15",[],"1.76 × 0.5 = 0.88 = 22/25· (22/25) × (5/3) = 22/15 = 1 7/15. | Οδηγία βαθμολόγησης: Η απάντηση πρέπει να είναι στην απλούστερη μορφή της.","fill","Μεικτός πολλαπλασιασμός και διαίρεση δεκαδικών, ποσοστών και κλασμάτων",null],[1,"(a) 1 + 30% = ______ %· (b) Το 150% του 38 είναι ______.","(a) 130; (b) 57",[],"(a) 100% + 30% = 130%· (b) 38 × 1.5 = 57. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Πρόσθεση 1 + 30% και πολλαπλασιασμός με ποσοστό άνω του 100%",null]],"MATH-P6-03-PCT2":[[1,"Υπάρχουν 12 αγόρια και 13 κορίτσια στην τάξη 6A. Τα κορίτσια αποτελούν το ______ % όλης της τάξης.","52",[],"Συνολικός αριθμός μαθητών = 12 + 13 = 25· ποσοστό κοριτσιών = (13 / 25) × 100% = 52%. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Εύρεση ποσοστού μέρους προς το σύνολο (άθροιση όλων των μαθητών πρώτα)",null],[1,"Η Κα Λαμ αναμειγνύει 160 mL γάλα καρύδας και 90 mL γάλα σόγιας για να φτιάξει ένα ποτήρι γάλα καρύδας-σόγιας. Τι ποσοστό ολόκληρου του ροφήματος είναι γάλα καρύδας;","64%",["36%","56.25%","70%"],"Συνολικός όγκος του ροφήματος = 160 + 90 = 250 mL· το γάλα καρύδας αποτελεί (160 / 250) × 100% = 64%. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 64%.","mc","Ανάμεικτο ρόφημα: εύρεση συνολικού όγκου πρώτα πριν τον υπολογισμό ποσοστού",null],[1,"Μια συσκευασία αναπλήρωσης απορρυπαντικού ρούχων έχει αρχικά χωρητικότητα 2 L. Μια προωθητική συσκευασία δίνει 200 mL επιπλέον δωρεάν. Το δωρεάν επιπλέον απορρυπαντικό είναι το ______ % της αρχικής χωρητικότητας.","10",[],"2 L = 2000 mL· επιπλέον ποσοστό = (200 / 2000) × 100% = 10%. | Οδηγία βαθμολόγησης: Η παράλειψη μετατροπής L σε mL και ο υπολογισμός 200 ÷ 2 παίρνει 0 μονάδες.","fill","Πρώτα μετατροπή μονάδων και έπειτα εύρεση του επιπλέον ποσού ως ποσοστό του αρχικού",null],[1,"Ένα κουτί χυμού πορτοκαλιού περιέχει αρχικά 1.6 L. Μετά την κυκλοφορία μιας συσκευασίας δώρου με 25% περισσότερο χυμό, κάθε κουτί περιέχει τώρα ______ L χυμό πορτοκαλιού.","2",[],"1.6 × (1 + 25%) = 1.6 × 1.25 = 2 L. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Ποσοστιαία αύξηση κατά 25% για εύρεση νέας χωρητικότητας",null],[1,"Μια κορδέλα έχει μήκος 500 cm. Το 40% του συνολικού μήκους της χρησιμοποιείται για να φτιαχτούν χάρτινα λουλούδια και το 35% του συνολικού μήκους της για να τυλιχτούν δώρα. Πόσα cm κορδέλας μένουν;","125 cm",[],"Κορδέλα που μένει: 500 × (1 - 40% - 35%) = 500 × 25% = 125 (cm)\nΑπάντηση: Μένουν 125 cm κορδέλας. | Οδηγία βαθμολόγησης: Απαιτείται πλήρης οριζόντια πράξη, μονάδα και τελική πρόταση απάντησης.","word","Αφαίρεση δύο ποσοστών του συνόλου για εύρεση της υπόλοιπης πραγματικής ποσότητας",null],[1,"Ο μηνιαίος μισθός της κας Λαμ είναι $25 000. Ξοδεύει $12 000 κάθε μήνα και αποταμιεύει όλο το υπόλοιπο. Τι ποσοστό του μηνιαίου μισθού της αποταμιεύει κάθε μήνα;","52%",[],"Ποσοστό αποταμίευσης: (25000 - 12000) ÷ 25000 × 100% = 13000 ÷ 25000 × 100% = 52%\nΑπάντηση: Αποταμιεύει το 52% του μηνιαίου μισθού της κάθε μήνα. | Οδηγία βαθμολόγησης: Ο υπολογισμός του ποσοστού που ξοδεύει (48%) παίρνει 0 μονάδες.","word","Εύρεση υπολοίπου αποταμίευσης πρώτα, και έπειτα υπολογισμός ποσοστού του μηνιαίου μισθού",null],[2,"Ο δάσκαλος αγόρασε πέντε δωδεκάδες τάρτες αυγού και οι μαθητές έφαγαν 28 από αυτές. Τι ποσοστό από όλες τις τάρτες αυγού φαγώθηκε;","46 2/3 %",["17 6/7 %","50%","53 1/3 %"],"Πέντε δωδεκάδες = 12 × 5 = 60 τάρτες αυγού· ποσοστό που φαγώθηκε = (28 / 60) × 100% = (7 / 15) × 100% = 140/3 % = 46 2/3 %. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 46 2/3 %· διατηρήστε το ποσοστό με μεικτό αριθμό στην απλούστερη μορφή.","mc","Κρυφή ποσότητα «πέντε δωδεκάδες» + ποσοστό με μεικτό αριθμό (46 2/3 %)",null],[2,"Υπάρχουν 25 κόκκινα τουβλάκια σε ένα κουτί, και υπάρχουν 5 λιγότερα μπλε τουβλάκια από τα κόκκινα. Ο αριθμός των κόκκινων τουβλακιών είναι το ______ % του αριθμού των ΜΠΛΕ τουβλακιών.","125",[],"Μπλε τουβλάκια = 25 - 5 = 20· χρησιμοποιώντας τα μπλε τουβλάκια (20) ως βάση (παρονομαστή): (25 / 20) × 100% = 125%. | Οδηγία βαθμολόγησης: Η χρήση των κόκκινων τουβλακιών (25) ως παρονομαστή με απάντηση 80% παίρνει 0 μονάδες.","fill","Εύρεση του A ως ποσοστό του B (τοποθέτηση της ποσότητας βάσης B στον παρονομαστή)",null],[2,"Ο μπαμπάς έχει $1000. Δίνει το 33% στον μεγαλύτερο αδερφό και τα 7/20 στον μικρότερο αδερφό. Η μεγαλύτερη αδερφή λέει: «Ο μικρότερος αδερφός παίρνει περισσότερα χρήματα από τον μεγαλύτερο αδερφό.» Η δήλωσή της είναι (σωστή / λανθασμένη): ______, επειδή ο μικρότερος αδερφός παίρνει $______ περισσότερα από τον μεγαλύτερο αδερφό.","σωστή, 20",[],"Ο μεγαλύτερος αδερφός παίρνει 1000 × 33% = $330· ο μικρότερος αδερφός παίρνει 1000 × 7/20 = $350 (δηλ. 35%)· 350 - 330 = $20, οπότε η δήλωση είναι σωστή. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Σύγκριση ποσοστού και κλάσματος ενός ποσού και κρίση δήλωσης",null],[2,"Σε 1 L ενός ανάμεικτου ροφήματος, το 70% είναι νερό και το 15% είναι συμπυκνωμένος χυμός πορτοκαλιού. Πόσα mL περισσότερο νερό από συμπυκνωμένο χυμό πορτοκαλιού υπάρχουν;","550 mL",["55 mL","5.5 mL","75 mL"],"1 L = 1000 mL· το νερό υπερβαίνει τον χυμό πορτοκαλιού κατά 1000 × (70% - 15%) = 1000 × 55% = 550 mL. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 550 mL.","mc","Μετατροπή 1 L σε mL σε συνδυασμό με διαφορά δύο ποσοστών",null],[3,"Ένα βιβλίο έχει 200 σελίδες. Ο Τσι Χιν διαβάζει το 25% ολόκληρου του βιβλίου την πρώτη μέρα, και διαβάζει το 40% των ΥΠΟΛΟΙΠΩΝ σελίδων τη δεύτερη μέρα. Υπάρχουν ______ σελίδες που δεν έχουν διαβαστεί ακόμα σε αυτό το βιβλίο.","90",[],"Υπόλοιπο μετά την 1η μέρα: 200 × (1 - 25%) = 150 σελίδες· τη 2η μέρα διαβάζει το 40% των υπόλοιπων σελίδων, οπότε μένουν 150 × (1 - 40%) = 90 σελίδες! | Οδηγία βαθμολόγησης: Πολλοί μαθητές υπολογίζουν λανθασμένα 200 × (1 - 25% - 40%) = 70 σελίδες (αγνοώντας το «των υπόλοιπων»), παίρνοντας 0 μονάδες!","fill","Προχωρημένη παγίδα δύο σταδίων «ποσοστό των υπόλοιπων»",null],[1,"Υπάρχουν 5000 κουτιά χυμού μήλου σε μια αποθήκη, εκ των οποίων το 5% έχει λήξει. Τι ποσοστό από όλα τα κουτιά χυμού μήλου ΔΕΝ έχει λήξει; ______ %.","95",[],"100% - 5% = 95% (τα 5000 κουτιά είναι περιττή πληροφορία-παγίδα). | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Ποσοστό που δεν έχει λήξει (τα 5000 κουτιά είναι περιττό δεδομένο)",null],[2,"Ο μπαμπάς έχει $100. Ξοδεύει 23 δολάρια και 50 σεντς σε σνακ και $37.2 σε γραφική ύλη. Τι ποσοστό του αρχικού του ποσού είναι τα χρήματα που απομένουν;","39.3%",[],"23 δολάρια και 50 σεντς = $23.5· χρήματα που απομένουν = 100 - 23.5 - 37.2 = $39.3· ποσοστό του αρχικού = 39.3 ÷ 100 × 100% = 39.3%.\nΑπάντηση: Τα χρήματα που απομένουν είναι το 39.3% του αρχικού ποσού. | Οδηγία βαθμολόγησης: Πρέπει να περιλαμβάνεται το σύμβολο %.","word","Δολάρια/σεντς και αφαίρεση δεκαδικών για εύρεση των υπολοίπων χρημάτων ως ποσοστό του αρχικού",null]],"MATH-P6-04-DISCOUNT":[[1,"Η κα Τσαν αγόρασε ένα ζευγάρι δερμάτινα παπούτσια με αναγραφόμενη τιμή $800 σε ειδική τιμή πώλησης $520. Τι ποσοστό της αναγραφόμενης τιμής πλήρωσε, και τι ποσοστό έκπτωσης δόθηκε;","65% της αναγραφόμενης τιμής (έκπτωση 35%)",[],"520 ÷ 800 × 100% = 65% της αναγραφόμενης τιμής, που είναι έκπτωση 100% - 65% = 35%.\nΑπάντηση: Τα παπούτσια πωλήθηκαν στο 65% της αναγραφόμενης τιμής (έκπτωση 35%). | Οδηγία βαθμολόγησης: Η πληρωμή του 65% της αναγραφόμενης τιμής ισοδυναμεί με έκπτωση 35% (ποτέ μην γράφετε έκπτωση 65%).","word","Εύρεση ποσοστού έκπτωσης (% έκπτωση έναντι % της αναγραφόμενης τιμής) από την αναγραφόμενη τιμή και την τιμή πώλησης",null],[1,"Κατά τη διάρκεια εκποίησης λόγω κλεισίματος, ένα βιβλιοπωλείο πουλάει όλα τα βιβλία με έκπτωση 70% (δηλ. στο 30% της αναγραφόμενης τιμής). Πόσο φθηνότερο είναι ένα σκληρόδετο βιβλίο με αναγραφόμενη τιμή $180;","$126",[],"Ποσό που εξοικονομείται (έκπτωση): 180 × (1 - 30%) = 180 × 70% = 126 (δολάρια)\nΑπάντηση: Είναι $126 φθηνότερο. | Οδηγία βαθμολόγησης: Ο υπολογισμός της τιμής πώλησης 180 × 30% = $54 (παρανόηση του «πόσο φθηνότερο») παίρνει 0 μονάδες!","word","Εύρεση του ποσού της έκπτωσης («πόσο φθηνότερο») αντί της τιμής πώλησης",null],[2,"Ποια από τις παρακάτω πινακίδες έκπτωσης δίνει στους πελάτες τη ΜΕΓΑΛΥΤΕΡΗ έκπτωση (δηλ. τη μεγαλύτερη μείωση τιμής);","ΕΚΠΤΩΣΗ 55%",["Πωλείται στο 55% της αναγραφόμενης τιμής","ΕΚΠΤΩΣΗ 50%","Μείον 5%"],"Μετατρέπουμε όλα στο πραγματικό ποσοστό που πληρώνεται: «Πωλείται στο 55% της αναγραφόμενης τιμής» = πληρώνουμε 55% (έκπτωση 45%)· «ΕΚΠΤΩΣΗ 55%» = 55% μείωση, πληρώνουμε μόνο 45%· «ΕΚΠΤΩΣΗ 50%» = πληρώνουμε 50%· «Μείον 5%» = πληρώνουμε 95%. Επομένως η ΕΚΠΤΩΣΗ 55% δίνει τη μεγαλύτερη έκπτωση! | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή ΕΚΠΤΩΣΗ 55%· κλασική παγίδα διατύπωσης εκπτώσεων.","mc","Κρίσιμη διάκριση εκπτώσεων: «ΕΚΠΤΩΣΗ %» έναντι «πωλείται στο % της αναγραφόμενης τιμής»",null],[2,"Το πιστολάκι μαλλιών A έχει αναγραφόμενη τιμή $220 και πωλείται με έκπτωση 10% (90% της αναγραφόμενης τιμής). Το πιστολάκι μαλλιών B έχει αναγραφόμενη τιμή $240 και πωλείται με έκπτωση 20% (80% της αναγραφόμενης τιμής). Το πιστολάκι ______ (A / B) έχει χαμηλότερη τιμή πώλησης, και η τιμή πώλησής του είναι $______.","B, 192",[],"Πιστολάκι A = 220 × 90% = $198· Πιστολάκι B = 240 × 80% = $192· το πιστολάκι B είναι φθηνότερο, με τιμή πώλησης $192. | Οδηγία βαθμολόγησης: Και τα δύο κενά πρέπει να είναι σωστά για να δοθούν μονάδες.","fill","Σύγκριση πραγματικών τιμών πώλησης δύο ειδών με διαφορετικές αναγραφόμενες τιμές και εκπτώσεις",null],[3,"Μια τσάντα χειρός πωλείται με έκπτωση 30% (70% της αναγραφόμενης τιμής της), που είναι $297 φθηνότερη από την αναγραφόμενη τιμή της. Η ΤΙΜΗ ΠΩΛΗΣΗΣ αυτής της τσάντας είναι $______.","693",[],"Έκπτωση 30% (1 - 70% = 30%) αντιστοιχεί σε εξοικονόμηση $297·\nΑναγραφόμενη τιμή = 297 ÷ 30% = $990·\nΗ ερώτηση ζητά την ΤΙΜΗ ΠΩΛΗΣΗΣ: 990 - 297 = $693 (ή 990 × 70% = $693)! | Οδηγία βαθμολόγησης: Διπλή παγίδα: (1) λανθασμένος υπολογισμός 297 ÷ 70%· (2) εύρεση της αναγραφόμενης τιμής $990 και παράλειψη αφαίρεσης των $297 για την τιμή πώλησης!","fill","Κλασική πρόκληση εξετάσεων: αν έκπτωση 30% εξοικονομεί $297, αντίστροφος υπολογισμός της τιμής πώλησης",null]],"MATH-P6-07-CIRCUM":[[1,"(a) Η διάμετρος ενός κύκλου είναι 4 cm. Η περιφέρειά του είναι ______ cm (Λάβετε π = 3.14)· (b) Ένα κυκλικό κομμάτι χαρτιού ψησίματος έχει ακτίνα 7 cm. Η περιφέρειά του είναι ______ cm (Λάβετε π = 22/7).","(a) 12.56; (b) 44",[],"(a) 4 × 3.14 = 12.56 cm· (b) 7 × 2 × 22/7 = 44 cm. | Οδηγία βαθμολόγησης: Πρέπει να χρησιμοποιηθεί η καθορισμένη τιμή του π για κάθε μέρος.","fill","Εύρεση περιφέρειας με χρήση καθορισμένης τιμής του π (3.14 έναντι 22/7)",null],[1,"Η Τσι Τουνγκ ανοίγει τα σκέλη ενός διαβήτη σε απόσταση 3 cm για να σχεδιάσει έναν κύκλο. Ποια είναι η περιφέρεια αυτού του κύκλου σε cm; (Λάβετε π = 3.14)","18.84 cm",["6 cm","9.42 cm","28.26 cm"],"Απόσταση μεταξύ των σκελών του διαβήτη = ακτίνα r = 3 cm· περιφέρεια = 3 × 2 × 3.14 = 18.84 cm. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 18.84 cm· το 9.42 αντιμετωπίζει λανθασμένα το άνοιγμα ως διάμετρο, και το 28.26 υπολογίζει λανθασμένα το εμβαδόν.","mc","Η απόσταση μεταξύ των σκελών του διαβήτη είναι η ακτίνα, όχι η διάμετρος",null],[1,"Ποιος από τους παρακάτω τύπους για έναν κύκλο είναι ΣΩΣΤΟΣ;","Περιφέρεια = Ακτίνα × 2 × π",["Ακτίνα = Διάμετρος × 2","Ακτίνα = Περιφέρεια ÷ π","π = Διάμετρος ÷ Περιφέρεια"],"Περιφέρεια C = Διάμετρος × π = Ακτίνα × 2 × π· όλες οι άλλες επιλογές είναι αντεστραμμένες ή τους λείπει το × 2 / ÷ 2. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή Περιφέρεια = Ακτίνα × 2 × π.","mc","Εννοιολογικός έλεγχος των τύπων περιφέρειας και π",null],[1,"Η περιφέρεια ενός κυκλικού φύλλου χαρτιού είναι 31.4 cm. Η ακτίνα του είναι ______ cm. (Λάβετε π = 3.14)","5",[],"Διάμετρος = 31.4 ÷ 3.14 = 10 cm· ακτίνα = 10 ÷ 2 = 5 cm. | Οδηγία βαθμολόγησης: Η παράλειψη διαίρεσης με το 2 και η απάντηση της διαμέτρου 10 cm παίρνει 0 μονάδες.","fill","Εύρεση ακτίνας από περιφέρεια (να θυμάστε να διαιρείτε με το 2 μετά τη διαίρεση με το π)",null],[1,"Μια ρόδα ποδηλάτου με διάμετρο 58 cm κυλάει 5 πλήρεις περιστροφές σε επίπεδο έδαφος. Μετακινείται προς τα εμπρός κατά ______ cm. (Λάβετε π = 3.14)","910.6",[],"Απόσταση που διανύθηκε = 58 × 3.14 × 5 = 290 × 3.14 = 910.6 cm. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Απόσταση που διανύει μια ρόδα κυλώντας 5 περιστροφές",null],[1,"Ένα χάλκινο σύρμα έχει μήκος 62.8 cm. Ακριβώς πόσοι κυκλικοί χάλκινοι κρίκοι ακτίνας 5 cm μπορούν να κατασκευαστούν από αυτό; (Λάβετε π = 3.14)","2 κρίκοι",[],"Αριθμός κρίκων: 62.8 ÷ (5 × 2 × 3.14) = 62.8 ÷ 31.4 = 2 (κρίκοι)\nΑπάντηση: Μπορούν να κατασκευαστούν ακριβώς 2 κυκλικοί χάλκινοι κρίκοι. | Οδηγία βαθμολόγησης: Πρέπει να χρησιμοποιούνται παρενθέσεις κατά τη διαίρεση με την περιφέρεια ενός κρίκου.","word","Διαίρεση συνολικού μήκους σύρματος με την περιφέρεια ενός κύκλου για εύρεση αριθμού κρίκων",null],[1,"Αν κάθε πλευρά ενός τετραγώνου (ή η ακτίνα ενός κύκλου) μεγαλώσει στο 2πλάσιο του αρχικού της μήκους, πόσες φορές μεγαλύτερο γίνεται το εμβαδόν του σε σχέση με το αρχικό του εμβαδόν;","4 φορές",["2 φορές","6 φορές","8 φορές"],"Το εμβαδόν είναι ανάλογο του τετραγώνου του μήκους πλευράς (ή της ακτίνας): 2 × 2 = 4 φορές. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 4 φορές.","mc","Ο διπλασιασμός του μήκους πλευράς / ακτίνας τετραπλασιάζει το εμβαδόν",null],[1,"Ένα τραπέζιο έχει μικρή βάση 5 cm και μεγάλη βάση 6 cm (το ύψος του τραπεζίου δεν φαίνεται). Ποιο είναι το εμβαδόν αυτού του τραπεζίου;","Δεν μπορεί να υπολογιστεί",["5.5 cm²","11 cm²","22 cm²"],"Εμβαδόν τραπεζίου = (μικρή βάση + μεγάλη βάση) × ύψος ÷ 2. Χωρίς το ύψος, το εμβαδόν δεν μπορεί να υπολογιστεί. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή Δεν μπορεί να υπολογιστεί· στις εξετάσεις ελέγχεται συχνά η «ανεπαρκής πληροφόρηση».","mc","Λογικός έλεγχος: η έλλειψη ύψους του τραπεζίου σημαίνει ότι το εμβαδόν δεν μπορεί να υπολογιστεί",null],[2,"Το σχήμα δεξιά είναι ένα τετράγωνο που περιέχει ένα τρίγωνο του οποίου η βάση συμπίπτει με την κάτω πλευρά του τετραγώνου και η πάνω κορυφή του βρίσκεται στην απέναντι πλευρά. Δεδομένου ότι το εμβαδόν του τριγώνου είναι 390 cm² και το ύψος του είναι 26 cm, ποιο είναι το μήκος της πλευράς του τετραγώνου σε cm;","30 cm",[],"Η βάση του τριγώνου ισούται με το μήκος της πλευράς του τετραγώνου: 390 × 2 ÷ 26 = 780 ÷ 26 = 30 (cm)\nΑπάντηση: Το μήκος της πλευράς του τετραγώνου είναι 30 cm. | Οδηγία βαθμολόγησης: Η παράλειψη πολλαπλασιασμού επί 2 και η απάντηση 15 cm παίρνει 0 μονάδες.","word","Αντίστροφος υπολογισμός από το εμβαδόν εγγεγραμμένου τριγώνου για εύρεση πλευράς τετραγώνου",{"kind":"square_with_inscribed_tri","triAreaCm2":390,"triHeightCm":26}],[1,"Η περίμετρος ενός τετραγώνου είναι 44 cm. Το εμβαδόν του είναι ______ cm².","121",[],"Μήκος πλευράς = 44 ÷ 4 = 11 cm· εμβαδόν = 11 × 11 = 121 cm². | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Επανάληψη: εύρεση εμβαδού τετραγώνου από την περίμετρό του",null],[2,"Ένα τετράγωνο έχει μήκος πλευράς 16 cm. Ένα ζεύγος παράλληλων πλευρών του κονταίνει στις 0.25 φορές του αρχικού του μήκους (ενώ το άλλο ζεύγος παραμένει αμετάβλητο). Η περίμετρος του ορθογωνίου που προκύπτει είναι ______ cm.","40",[],"Ζεύγος πλευρών που κόντυνε = 16 × 0.25 = 4 cm· το άλλο ζεύγος παραμένει 16 cm· περίμετρος νέου ορθογωνίου = (16 + 4) × 2 = 40 cm. | Οδηγία βαθμολόγησης: Ο λανθασμένος πολλαπλασιασμός και των τεσσάρων πλευρών με το 0.25 (απάντηση 16 cm) παίρνει 0 μονάδες!","fill","Νέα περίμετρος μετά τη σμίκρυνση μόνο ενός ζεύγους παράλληλων πλευρών τετραγώνου κατά 0.25 φορές",null]],"MATH-P6-09-CIRCAREA":[[1,"Ένας κυκλικός κήπος έχει διάμετρο 56 m. Σε ολόκληρο τον κήπο τοποθετείται συνθετικός χλοοτάπητας που κοστίζει $30 ανά τετραγωνικό μέτρο. Πόσο κοστίζει συνολικά; (Λάβετε π = 22/7)","$73 920",[],"Ακτίνα = 56 ÷ 2 = 28 (m)\nΕμβαδόν κύκλου = 28 × 28 × 22/7 = 2464 (m²)\nΣυνολικό κόστος: 2464 × 30 = 73 920 (δολάρια)\nΑπάντηση: Κοστίζει $73 920 συνολικά. | Οδηγία βαθμολόγησης: Η ύψωση της διαμέτρου 56 απευθείας στο τετράγωνο (56 × 56 × 22/7) παίρνει 0 μονάδες!","word","Τύπος εμβαδού κύκλου (πρώτα διαίρεση διαμέτρου με 2 για ακτίνα) σε συνδυασμό με κόστος χλοοτάπητα",null],[2,"Στο σχήμα δεξιά, το μεσαίο τμήμα είναι ένα τετράγωνο πλευράς 10 cm, και από ένα τεταρτημόριο κύκλου ακτίνας 10 cm είναι προσαρτημένο τόσο στην αριστερή όσο και στη δεξιά πλευρά. Το συνολικό εμβαδόν του σκιασμένου σχήματος είναι ______ cm². (Λάβετε π = 3.14)","257",[],"Δύο τεταρτημόρια κύκλου ενώνονται και σχηματίζουν 1 ημικύκλιο: εμβαδόν ημικυκλίου = 10 × 10 × 3.14 ÷ 2 = 157 cm²· εμβαδόν τετραγώνου = 10 × 10 = 100 cm²· συνολικό εμβαδόν = 100 + 157 = 257 cm². | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Συνολικό εμβαδόν τετραγώνου συν δύο τεταρτημορίων κύκλου (που σχηματίζουν ημικύκλιο)",{"kind":"square_plus_two_quarters_area","sideCm":10,"pi":"3.14"}],[3,"Ένα κυκλικό παρτέρι έχει ακτίνα 6 m. Γύρω από το εξωτερικό του παρτεριού κατασκευάζεται ένα κυκλικό μονοπάτι με βότσαλα πλάτους 4 m (σχηματίζοντας έναν κυκλικό δακτύλιο). Το εμβαδόν αυτού του μονοπατιού είναι ______ m². (Λάβετε π = 3.14)","200.96",[],"Εξωτερική ακτίνα R = 6 + 4 = 10 m, εσωτερική ακτίνα r = 6 m·\nΕμβαδόν δακτυλίου = (10² - 6²) × 3.14 = (100 - 36) × 3.14 = 64 × 3.14 = 200.96 m²! | Οδηγία βαθμολόγησης: Το πιο συνηθισμένο λάθος είναι ο υπολογισμός (10 - 6)² × 3.14 = 50.24 (0 μονάδες)!","fill","Εμβαδόν κυκλικού δακτυλίου: π(R² - r²), ΟΧΙ π(R - r)²!",{"kind":"concentric_ring_area","outerRCm":10,"innerRCm":6,"pi":"3.14"}],[3,"Ο μεγαλύτερος δυνατός κύκλος (εγγεγραμμένος κύκλος) κόβεται και αφαιρείται από ένα τετράγωνο χαρτόνι πλευράς 20 cm (Λάβετε π = 3.14):\n(a) Το συνολικό εμβαδόν των τεσσάρων γωνιών που απομένουν (σκιασμένη περιοχή) είναι ______ cm²·\n(b) Η συνολική περίμετρος της σκιασμένης περιοχής που απομένει είναι ______ cm.","(a) 86; (b) 142.8",[],"(a) Εμβαδόν τετραγώνου = 20 × 20 = 400 cm²· ακτίνα κύκλου = 10 cm, εμβαδόν κύκλου = 10 × 10 × 3.14 = 314 cm²· σκιασμένο εμβαδόν = 400 - 314 = 86 cm².\n(b) Η σκιασμένη περίμετρος αποτελείται από τις 4 εξωτερικές πλευρές του τετραγώνου ΣΥΝ την εσωτερική περιφέρεια: 20 × 4 + 20 × 3.14 = 80 + 62.8 = 142.8 cm! | Οδηγία βαθμολόγησης: Το μέρος (b) είναι κλασική παγίδα δύσκολων εξετάσεων: η αφαίρεση του εσωτερικού κύκλου αυξάνει την περίμετρο κατά μια ολόκληρη περιφέρεια!","fill","Τετράγωνο μείον εγγεγραμμένος κύκλος: τόσο το σκιασμένο εμβαδόν γωνιών όσο και η σκιασμένη περίμετρος",{"kind":"square_minus_circle_corners","squareSideCm":20,"pi":"3.14"}]],"MATH-P6-08-SEMIARC":[[2,"Βρείτε την περίμετρο του ημικυκλίου δεξιά (διάμετρος = 28 m, λάβετε π = 22/7): η περίμετρος είναι ______ m.","72",[],"Περίμετρος ημικυκλίου = μισή περιφέρεια + 1 διάμετρος = 28 × (22/7) ÷ 2 + 28 = 44 + 28 = 72 m! | Οδηγία βαθμολόγησης: Η παράλειψη πρόσθεσης της διαμέτρου με αναγραφή μόνο του μήκους τόξου 44 m παίρνει 0 μονάδες! (Κορυφαία παγίδα γεωμετρίας)","fill","Κρίσιμη γραμμή περιμέτρου ημικυκλίου: πρέπει να προστεθεί πίσω η διάμετρος!",{"kind":"semicircle_perimeter","diameterM":28,"pi":"22/7"}],[2,"Βρείτε την περίμετρο ενός τεταρτημορίου κύκλου (κυκλικού τομέα 90°) με ακτίνα 10 cm (Λάβετε π = 3.14): η περίμετρος είναι ______ cm.","35.7",[],"Μήκος τόξου τεταρτημορίου = 10 × 2 × 3.14 ÷ 4 = 15.7 cm· πρέπει να προστεθούν οι δύο ακτίνες: 15.7 + 10 + 10 = 35.7 cm! | Οδηγία βαθμολόγησης: Η παράλειψη και των δύο ακτίνων (15.7) ή η πρόσθεση μόνο μίας ακτίνας (25.7) παίρνει 0 μονάδες.","fill","Περίμετρος τεταρτημορίου κύκλου: πρέπει να προστεθούν πίσω ΚΑΙ ΟΙ ΔΥΟ ακτίνες!",{"kind":"quarter_circle_perimeter","radiusCm":10,"pi":"3.14"}],[2,"Το σχήμα δεξιά σχηματίζεται από ένα τετράγωνο πλευράς 10 m και ένα ημικύκλιο προσαρτημένο στην επάνω πλευρά του. Η περίμετρος ολόκληρου του σύνθετου σχήματος είναι ______ m. (Λάβετε π = 3.14)","45.7",[],"Η κοινή πλευρά των 10 m βρίσκεται στο εσωτερικό του σχήματος και ΔΕΝ προσμετράται! Το εξωτερικό περίγραμμα αποτελείται από το ημικυκλικό τόξο συν 3 πλευρές του τετραγώνου: 10 × 3.14 ÷ 2 + 10 × 3 = 15.7 + 30 = 45.7 m. | Οδηγία βαθμολόγησης: Συνηθισμένο λάθος: μέτρημα 4 πλευρών τετραγώνου (συμπεριλαμβανομένης της εσωτερικής γραμμής ένωσης) που δίνει 55.7 m (0 μονάδες)!","fill","Περίμετρος ημικυκλίου προσαρτημένου σε τετράγωνο: μην μετράτε την εσωτερική κοινή διάμετρο!",{"kind":"semicircle_plus_square_perim","sideM":10,"pi":"3.14"}]],"MATH-P6-06-VOLWATER":[[1,"Ένα χάρτινο κουτί σε σχήμα ορθογωνίου παραλληλεπιπέδου έχει μήκος 30 cm, πλάτος 25 cm και ύψος 10 cm. Ο όγκος του είναι ______ cm³, ο οποίος ισούται με ______ L.","7500, 7.5",[],"Όγκος = 30 × 25 × 10 = 7500 cm³· εφόσον 1000 cm³ = 1 L, ισούται με 7.5 L. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Όγκος ορθογωνίου παραλληλεπιπέδου και μετατροπή σε λίτρα (1000 cm³ = 1 L)",null],[1,"Το σχήμα δεξιά είναι ένα βαθμιδωτό τρισδιάστατο στερεό: το κάτω επίπεδο έχει μήκος 6 cm, πλάτος 6 cm και ύψος 6 cm· το πάνω επίπεδο έχει μήκος 6 cm, πλάτος 4 cm και ύψος 3 cm. Ο όγκος ολόκληρου του στερεού είναι ______ cm³.","288",[],"Όγκος κάτω επιπέδου = 6 × 6 × 6 = 216 cm³· όγκος πάνω επιπέδου = 6 × 4 × 3 = 72 cm³· συνολικός όγκος = 216 + 72 = 288 cm³. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Μέθοδος διαμερισμού για εύρεση όγκου βαθμιδωτού τρισδιάστατου στερεού",{"kind":"stepped_3d_volume","baseL":6,"baseW":6,"lowerH":6,"upperW":4,"upperH":3}],[1,"Ένα δοχείο μέτρησης των 1000 mL περιέχει αρχικά 450 mL νερό. Αφού 2 πανομοιότυπα αρκουδάκια βυθιστούν εντελώς στο νερό, η στάθμη του νερού ανεβαίνει στην ένδειξη των 790 mL. Χρησιμοποιώντας τη μέθοδο εκτόπισης, ο όγκος ΚΑΘΕ αρκουδακιού είναι ______ cm³.","170",[],"1 mL = 1 cm³· συνολικός όγκος 2 αρκουδακιών = 790 - 450 = 340 cm³· όγκος 1 αρκουδακιού = 340 ÷ 2 = 170 cm³. | Οδηγία βαθμολόγησης: Η παράλειψη διαίρεσης με το 2 και η απάντηση 340 cm³ παίρνει 0 μονάδες.","fill","Μέθοδος εκτόπισης σε δοχείο μέτρησης: εύρεση όγκου 1 αντικειμένου (πρέπει να διαιρεθεί με το 2)",{"kind":"displacement_cup","maxMl":1000,"beforeMl":450,"afterMl":790,"itemCount":2,"itemName":"αρκουδάκι"}],[1,"4.5 L νερό χύνεται σε ένα άδειο ενυδρείο σε σχήμα ορθογωνίου παραλληλεπιπέδου με εσωτερικό μήκος 30 cm, πλάτος 20 cm και ύψος 15 cm. Το βάθος του νερού είναι ______ cm.","7.5",[],"4.5 L = 4500 cm³· βάθος νερού = 4500 ÷ (30 × 20) = 4500 ÷ 600 = 7.5 cm (το ύψος 15 cm του ενυδρείου είναι παραπλανητικό δεδομένο, επιβεβαιώνοντας απλώς ότι δεν υπερχειλίζει). | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Εύρεση βάθους νερού από το εμβαδόν βάσης του ενυδρείου και τον όγκο νερού σε λίτρα",null],[1,"Μια ξύλινη δοκός σε σχήμα ορθογωνίου παραλληλεπιπέδου με διατομή 2 cm × 2 cm μπορεί να κοπεί ακριβώς σε 56 ξύλινους κύβους, ο καθένας με όγκο 8 cm³. Ποιο είναι το μήκος αυτής της ξύλινης δοκού σε cm;","112 cm",["56 cm","98 cm","224 cm"],"Κάθε κύβος έχει όγκο 8 cm³ (μήκος ακμής 2 cm), άρα 56 κύβοι έχουν συνολικό όγκο 56 × 8 = 448 cm³· μήκος δοκού = 448 ÷ (2 × 2) = 112 cm (ή απλώς 2 × 56 = 112 cm). | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 112 cm.","mc","Δοκός ορθογωνίου παραλληλεπιπέδου που κόβεται σε 56 κύβους όγκου 8 cm³ για εύρεση μήκους δοκού",{"kind":"wood_bar_cut_cubes","crossSection":[2,2],"cubeCount":56,"cubeVol":8}],[1,"Ένα κυβικό ξύλινο κουτί έχει όγκο 64 cm³. Το μήκος της ακμής του είναι ______ cm, και το συνολικό εμβαδόν επιφάνειας των 6 εδρών του είναι ______ cm².","4, 96",[],"Εφόσον 4 × 4 × 4 = 64, το μήκος της ακμής είναι 4 cm· κάθε έδρα είναι 4 × 4 = 16 cm², οπότε οι 6 έδρες έχουν συνολικό εμβαδόν επιφάνειας 16 × 6 = 96 cm². | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Εύρεση μήκους ακμής από όγκο κύβου (64 = 4 × 4 × 4) και συνολικού εμβαδού επιφάνειας",null],[1,"Ένα στερεό δύο επιπέδων κατασκευάζεται από μοναδιαίους κύβους του 1 cm³: το κάτω επίπεδο έχει 4 σειρές × 3 στήλες, και το πάνω επίπεδο καλύπτει μόνο το αριστερό μισό του κάτω επιπέδου με 2 σειρές × 3 στήλες. Ο όγκος αυτού του στερεού είναι ______ cm³.","18",[],"Το κάτω επίπεδο έχει 4 × 3 = 12 κύβους, το πάνω επίπεδο έχει 2 × 3 = 6 κύβους, συνολικός όγκος = 18 cm³. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Μέτρηση μοναδιαίων κύβων σε τρισδιάστατο στερεό δύο επιπέδων",null],[1,"Οι χωρητικότητες τριών μπουκαλιών νερού είναι: Μπουκάλι P (1 1/10 L), Μπουκάλι Q (1.18 L) και Μπουκάλι R (4/5 L). Ποιο μπουκάλι έχει χωρητικότητα ΠΙΟ ΚΟΝΤΑ στο 1 L; Το μπουκάλι ______.","P",[],"Διαφορές από το 1 L: το P διαφέρει κατά 0.1 L, το Q διαφέρει κατά 0.18 L, το R (0.8 L) διαφέρει κατά 0.2 L· επομένως το Μπουκάλι P είναι πιο κοντά στο 1 L. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Σύγκριση κλασματικών και δεκαδικών χωρητικοτήτων πιο κοντά στο 1 L",null],[2,"Ένα ενυδρείο σε σχήμα ορθογωνίου παραλληλεπιπέδου έχει εσωτερικό μήκος βάσης 15 cm και πλάτος 12 cm, και περιέχει νερό βάθους 10 cm. Αφού αφαιρεθεί μια εντελώς βυθισμένη κρυστάλλινη σφαίρα όγκου 216 cm³, η στάθμη του νερού στο ενυδρείο ΠΕΦΤΕΙ ΣΤΑ ______ cm.","8.8",[],"Πτώση της στάθμης νερού = 216 ÷ (15 × 12) = 216 ÷ 180 = 1.2 cm·\nΗ ερώτηση ζητά σε ποιο βάθος ΠΕΦΤΕΙ: 10 - 1.2 = 8.8 cm! | Οδηγία βαθμολόγησης: Εύκολα συγχέεται με το «πέφτει κατά 1.2 cm» χωρίς αφαίρεση από το 10 (0 μονάδες)!","fill","Μέθοδος εκτόπισης: διάκριση μεταξύ «πέφτει κατά» και «πέφτει στα»!",null],[2,"Ένα ενυδρείο με εσωτερικό μήκος 20 cm, πλάτος 15 cm και ύψος 12 cm περιέχει νερό βάθους 10 cm. Αφού ένα μεγάλο σιδερένιο κομμάτι βυθίζεται εντελώς στο ενυδρείο, υπερχειλίζουν 250 mL νερό. Ποιος είναι ο όγκος αυτού του σιδερένιου κομματιού σε cm³;","850 cm³",[],"Ύψος κενού χώρου πάνω από το νερό = 12 - 10 = 2 cm, όγκος κενού χώρου = 20 × 15 × 2 = 600 cm³·\nΌγκος σιδερένιου κομματιού = κενός χώρος που γέμισε + νερό που υπερχείλισε = 600 + 250 = 850 (cm³)\nΑπάντηση: Ο όγκος αυτού του σιδερένιου κομματιού είναι 850 cm³. | Οδηγία βαθμολόγησης: Η απάντηση μόνο με το νερό που υπερχείλισε (250 cm³) παίρνει 0 μονάδες!","word","Εκτόπιση με υπερχείλιση: όγκος αντικειμένου = κενός χώρος + νερό που υπερχείλισε!",null],[2,"Κάθε μία από τις 6 έδρες ενός ξύλινου κύβου έχει 1 κουκκίδα πάνω της. Τώρα 3 τέτοιοι κύβοι κολλούνται μαζί στη σειρά για να σχηματίσουν ένα ορθογώνιο παραλληλεπίπεδο. Πόσες κουκκίδες είναι ορατές στην εξωτερική επιφάνεια του νέου στερεού; ______ κουκκίδες.","14",[],"3 κύβοι έχουν αρχικά 3 × 6 = 18 έδρες· η συγκόλλησή τους στη σειρά δημιουργεί 2 ενώσεις που καλύπτουν 2 × 2 = 4 έδρες· ορατές κουκκίδες = 18 - 4 = 14. | Οδηγία βαθμολόγησης: Ο υπολογισμός 18 - 2 = 16 (κάθε ένωση καλύπτει 2 έδρες, όχι 1) παίρνει 0 μονάδες.","fill","Η συγκόλληση κύβων μειώνει τις επιφανειακές έδρες κατά 2 έδρες ανά ένωση",null],[2,"Μια δεξαμενή νερού σε σχήμα ορθογωνίου παραλληλεπιπέδου έχει εσωτερικό εμβαδόν βάσης 240 cm². Αφού τοποθετηθούν αρκετές ατσάλινες μπάλες όγκου 40 cm³ η καθεμία στη δεξαμενή (όλες εντελώς βυθισμένες χωρίς υπερχείλιση), η στάθμη του νερού ανεβαίνει κατά 1.5 cm. Συνολικά ______ ατσάλινες μπάλες τοποθετήθηκαν στη δεξαμενή.","9",[],"Όγκος νερού που εκτοπίστηκε = 240 × 1.5 = 360 cm³· αριθμός ατσάλινων μπαλών = 360 ÷ 40 = 9. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Αντίστροφος υπολογισμός από την άνοδο της στάθμης νερού για εύρεση αριθμού βυθισμένων αντικειμένων",null],[3,"Ένα ΑΝΟΙΧΤΟ ΑΠΟ ΠΑΝΩ (χωρίς καπάκι) ξύλινο κουτί σε σχήμα ορθογωνίου παραλληλεπιπέδου είναι φτιαγμένο από ξύλινες σανίδες πάχους 2 cm. Μετρημένο από έξω, το κουτί έχει μήκος 34 cm, πλάτος 24 cm και ύψος 17 cm. Ποια είναι η χωρητικότητα αυτού του ανοιχτού ξύλινου κουτιού σε mL;","9000 mL",[],"Εσωτερικές διαστάσεις: εσωτερικό μήκος = 34 - 2 × 2 = 30 cm, εσωτερικό πλάτος = 24 - 2 × 2 = 20 cm·\nΕφόσον το κουτί ΔΕΝ ΕΧΕΙ ΚΑΠΑΚΙ, δεν υπάρχει σανίδα στο επάνω μέρος, οπότε αφαιρούμε το πάχος μόνο ΜΙΑ ΦΟΡΑ για το εσωτερικό ύψος: 17 - 2 = 15 cm!\nΧωρητικότητα = 30 × 20 × 15 = 9000 cm³ = 9000 mL.\nΑπάντηση: Η χωρητικότητα αυτού του ανοιχτού ξύλινου κουτιού είναι 9000 mL. | Οδηγία βαθμολόγησης: Η αφαίρεση διπλάσιου πάχους από το ύψος (17 - 4 = 13 → 7800 mL) παίρνει 0 μονάδες!","word","Κρίσιμη παγίδα εξετάσεων: ανοιχτό κουτί με παχύ τοίχωμα (αφαίρεση 2× πάχους για μήκος και πλάτος, μόνο 1× για ύψος!)",null],[3,"Ένα χαρτοκιβώτιο σε σχήμα ορθογωνίου παραλληλεπιπέδου έχει εσωτερικές διαστάσεις μήκους 17 cm, πλάτους 13 cm και ύψους 10 cm. Ξύλινοι κύβοι ακμής 3 cm συσκευάζονται μέσα στο χαρτοκιβώτιο (οι κύβοι δεν μπορούν να κοπούν). Μπορούν να συσκευαστούν το πολύ ______ ξύλινοι κύβοι μέσα.","60",[],"Πρέπει να στρογγυλοποιούμε προς τα κάτω σε κάθε διάσταση ξεχωριστά:\nΚατά μήκος: 17 ÷ 3 = 5 κύβοι (περισσεύουν 2 cm, δεν χωράει άλλος)·\nΚατά πλάτος: 13 ÷ 3 = 4 κύβοι (περισσεύει 1 cm)·\nΚατά ύψος: 10 ÷ 3 = 3 κύβοι (περισσεύει 1 cm)·\nΜέγιστος αριθμός = 5 × 4 × 3 = 60 κύβοι! | Οδηγία βαθμολόγησης: Η διαίρεση του μεγάλου όγκου με τον μικρό όγκο (17 × 13 × 10) ÷ 27 ≈ 81 κύβοι παίρνει 0 μονάδες!","fill","Κρίσιμη παγίδα εξετάσεων: στη συσκευασία κύβων στρογγυλοποιούμε προς τα κάτω ανά διάσταση, ποτέ δεν διαιρούμε όγκους!",null]],"MATH-P6-10-SPEED":[[1,"Συμπληρώστε τα παρακάτω: (a) Χρόνος = 2 h, ταχύτητα = 17 km/h → απόσταση = ______ km· (b) Απόσταση = 96 km, ταχύτητα = 32 km/h → χρόνος = ______ h· (c) Απόσταση = 18 m, χρόνος = 4.5 s → ταχύτητα = ______ m/s.","(a) 34; (b) 3; (c) 4",[],"(a) 17 × 2 = 34 km· (b) 96 ÷ 32 = 3 h· (c) 18 ÷ 4.5 = 4 m/s. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Βασικός τύπος ταχύτητας-απόστασης-χρόνου (Απόσταση = Ταχύτητα × Χρόνος)",null],[1,"Ποια από τις παρακάτω μονάδες είναι η πιο κατάλληλη για να εκφράσει την ταχύτητα ενός φορτηγού που ταξιδεύει σε αυτοκινητόδρομο;","km/h",["m/s","h/km","km/s"],"Οι ταχύτητες οχημάτων εκφράζονται σε χιλιόμετρα ανά ώρα (km/h)· το τρέξιμο ή η κολύμβηση συνήθως χρησιμοποιούν μέτρα ανά δευτερόλεπτο (m/s). | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή km/h.","mc","Αίσθηση κοινών μονάδων ταχύτητας για οχήματα",null],[1,"Η Χέι Τσινγκ τερμάτισε έναν αγώνα κολύμβησης 50 m πεταλούδα σε 40 δευτερόλεπτα. Ποια ήταν η μέση ταχύτητά της σε m/s;","1.25 m/s",["0.8 m/s","1.5 m/s","2 m/s"],"Ταχύτητα = Απόσταση ÷ Χρόνος = 50 ÷ 40 = 1.25 m/s. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 1.25 m/s· η παγίδα 0.8 προκύπτει από 40 ÷ 50 (αντεστραμμένος τύπος!).","mc","Μέση ταχύτητα (50 m ÷ 40 s = 1.25 m/s)",null],[1,"Μετατρέψτε τις μονάδες χρόνου: (a) 0.6 ώρες = ______ λεπτά· (b) 190 λεπτά = ______ ώρες (δώστε την απάντησή σας ως μεικτό αριθμό στην απλούστερη μορφή του)· (c) 672 λεπτά = ______ ώρες (δώστε την απάντησή σας ως δεκαδικό).","(a) 36; (b) 3 1/6; (c) 11.2",[],"(a) 0.6 × 60 = 36 λεπτά· (b) 190 ÷ 60 = 3 10/60 = 3 1/6 ώρες· (c) 672 ÷ 60 = 11.2 ώρες. | Οδηγία βαθμολόγησης: Η χρήση βάσης 100 στο (a) με απάντηση 60 λεπτά ή 6 λεπτά παίρνει 0 μονάδες.","fill","Μετατροπή δεκαδικών και κλασματικών ωρών σε λεπτά (εξηνταδική βάση 60, όχι βάση 100!)",null],[1,"Ο μικρότερος αδερφός αφιέρωσε 8/15 της ώρας κάνοντας τις εργασίες του σήμερα και τελείωσε στις `5:15 μ.μ.` Πότε ξεκίνησε να κάνει τις εργασίες του;","4:43 μ.μ.",["5:47 μ.μ.","4:45 μ.μ.","4:37 μ.μ."],"8/15 της ώρας = (8/15) × 60 = 32 λεπτά· 5:15 μ.μ. μείον 32 λεπτά = 4:43 μ.μ. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 4:43 μ.μ.","mc","Μετατροπή κλασματικών ωρών σε λεπτά και αντίστροφος υπολογισμός ώρας έναρξης",null],[1,"Ο κ. Τσαν οδηγεί από το σπίτι στο σχολείο, μια συνολική απόσταση 13 km 200 m, με μέση ταχύτητα 44 km/h. Πόσες ώρες διαρκεί ολόκληρη η διαδρομή;","0.3 ώρες (ή 3/10 της ώρας / 18 λεπτά)",[],"13 km 200 m = 13.2 km.\nΧρόνος που χρειάζεται: 13.2 ÷ 44 = 0.3 (ώρες)\nΑπάντηση: Ολόκληρη η διαδρομή διαρκεί 0.3 ώρες. | Οδηγία βαθμολόγησης: Η παράλειψη μετατροπής σε 13.2 km (π.χ. χρήση 13.02 ή 13200 ÷ 44) παίρνει 0 μονάδες.","word","Μετατροπή σύνθετης απόστασης (13 km 200 m) σε δεκαδικά km πριν την εύρεση χρόνου",null],[1,"Η Σουμ Γιουέτ κάνει ποδήλατο από το μουσείο στο πάρκο μέσω του αθλητικού κέντρου (μουσείο προς αθλητικό κέντρο: 1.4 km· αθλητικό κέντρο προς πάρκο: 2.6 km· υπάρχει επίσης ένας απευθείας δρόμος 2.7 km μεταξύ του πάρκου και του μουσείου). Η μέση ταχύτητά της για όλη τη διαδρομή είναι 16 km/h. Πόσες ώρες χρειάζεται για αυτή την ποδηλατική διαδρομή;","0.25 ώρες (ή 1/4 της ώρας)",[],"Τα 2.7 km είναι περιττή πληροφορία καθώς δεν πήρε εκείνον τον δρόμο· πραγματική απόσταση = 1.4 + 2.6 = 4 km.\nΧρόνος που χρειάζεται: (1.4 + 2.6) ÷ 16 = 4 ÷ 16 = 0.25 (ώρες)\nΑπάντηση: Χρειάζεται 0.25 ώρες συνολικά. | Οδηγία βαθμολόγησης: Η πρόσθεση του αχρησιμοποίητου δρόμου των 2.7 km παίρνει 0 μονάδες.","word","Περιττή διαδρομή-παγίδα: μετράμε μόνο την πραγματική διαδρομή που διανύθηκε",null],[1,"Ένα σαλιγκάρι σέρνεται 7.1 m κατά μήκος του χείλους μιας γλάστρας με ταχύτητα 0.1 m/s. Σέρνεται για ______ δευτερόλεπτα συνολικά.","71",[],"Χρόνος = 7.1 ÷ 0.1 = 71 δευτερόλεπτα. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Διαίρεση δεκαδικής απόστασης με 0.1 m/s για εύρεση χρόνου",null],[1,"Οι χρόνοι που χρειάστηκαν τέσσερις μαθητές για να συναρμολογήσουν ένα μοντέλο αυτοκινήτου είναι: Χο Τσινγκ 1 ώρα, Γουίνγκ Χέι 98 λεπτά, Νγκο Κα 1 1/2 ώρες και Μίου Γιαν 56 λεπτά. Ποιος μαθητής χρειάστηκε τον περισσότερο χρόνο;","Γουίνγκ Χέι",["Χο Τσινγκ","Νγκο Κα","Μίου Γιαν"],"Μετατρέπουμε όλους σε λεπτά: Χο Τσινγκ 60 λεπτά, Γουίνγκ Χέι 98 λεπτά, Νγκο Κα 90 λεπτά, Μίου Γιαν 56 λεπτά· επομένως ο Γουίνγκ Χέι χρειάστηκε τον περισσότερο. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή Γουίνγκ Χέι.","mc","Σύγκριση χρόνων που δίνονται σε μείγμα ωρών και λεπτών",null],[2,"Ο Γιουέν Παν και ο Τσι Γουάνγκ συμμετέχουν μαζί σε έναν αγώνα δρόμου μεγάλων αποστάσεων με μέσες ταχύτητες 12 km/h και 8.5 km/h αντίστοιχα. Ο Γιουέν Παν τερματίζει πρώτος σε 2 ώρες. Πόσα km απέχει ο Τσι Γουάνγκ από τη γραμμή τερματισμού εκείνη τη στιγμή;","7 km",["3.5 km","17 km","24 km"],"Συνολική απόσταση αγώνα = 12 × 2 = 24 km· μετά από 2 ώρες ο Τσι Γουάνγκ έχει τρέξει 8.5 × 2 = 17 km· απόσταση από τη γραμμή τερματισμού = 24 - 17 = 7 km (ή (12 - 8.5) × 2 = 7 km). | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 7 km· τα 17 km είναι η απόσταση που έχει ήδη διανύσει, όχι η απόσταση που απομένει!","mc","Δύο δρομείς στον ίδιο αγώνα: απόσταση που απομένει για τον πιο αργό δρομέα όταν τερματίζει ο πιο γρήγορος",null],[2,"Μελετήστε το διάγραμμα διαδρομής του κ. Τσαν μεταξύ σπιτιού και πάρκου: φεύγει από το σπίτι (0 km) στις 09:00 → φτάνει στα 6 km στις 09:30 → μένει στα 6 km από 09:30 έως 09:45 → φτάνει στο πάρκο (12 km) στις 10:15 → φεύγει από το πάρκο στις 10:45 → επιστρέφει στο σπίτι (0 km) στις 11:45.\n(a) Ο κ. Τσαν σταμάτησε για ______ λεπτά καθ' οδόν προς το πάρκο·\n(b) Η μέση ταχύτητα του κ. Τσαν από το σπίτι προς το πάρκο (συμπεριλαμβανομένης της στάσης) ήταν ______ km/h·\n(c) Η μέση ταχύτητα του κ. Τσαν στην επιστροφή στο σπίτι από το πάρκο ήταν ______ km/h.","(a) 15; (b) 9.6; (c) 12",[],"(a) Από τις 09:30 έως τις 09:45 είναι στάση 15 λεπτών·\n(b) Συνολική απόσταση από το σπίτι στο πάρκο = 12 km, συνολικός χρόνος από 09:00 έως 10:15 = 1.25 ώρες, μέση ταχύτητα = 12 ÷ 1.25 = 9.6 km/h (ο χρόνος ανάπαυσης πρέπει να συμπεριλαμβάνεται στον συνολικό χρόνο για τη μέση ταχύτητα!)·\n(c) Απόσταση επιστροφής = 12 km, χρόνος από 10:45 έως 11:45 = 1 ώρα, ταχύτητα = 12 ÷ 1 = 12 km/h. | Οδηγία βαθμολόγησης: Η αφαίρεση του χρόνου ανάπαυσης στο (b) και η διαίρεση με 1 ώρα για να βγει 12 km/h παίρνει 0 μονάδες!","fill","Διάγραμμα διαδρομής: το οριζόντιο τμήμα σημαίνει στάση· η μέση ταχύτητα ΠΡΕΠΕΙ να περιλαμβάνει τον χρόνο στάσης!",{"kind":"travel_graph","title":"Διάγραμμα διαδρομής του κ. Τσαν (Σπίτι και Πάρκο)","points":[["09:00",0],["09:30",6],["09:45",6],["10:15",12],["10:45",12],["11:45",0]]}],[2,"Ένα τσιτάχ τρέχει με ταχύτητα 25 m/s και ένα ιδιωτικό αυτοκίνητο ταξιδεύει με ταχύτητα 80 km/h. Ποιο είναι πιο γρήγορο; (Τσιτάχ / Ιδιωτικό αυτοκίνητο) ______, και η διαφορά στην απόσταση που διανύουν ανά ώρα είναι ______ km.","Τσιτάχ, 10",[],"Μετατρέπουμε τα 25 m/s σε km/h: 25 m ανά δευτερόλεπτο σημαίνει ότι σε 1 ώρα (3600 δευτερόλεπτα) διανύει 25 × 3600 = 90 000 m = 90 km/h· 90 > 80, οπότε το τσιτάχ είναι ταχύτερο κατά 90 - 80 = 10 km ανά ώρα. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό· ο γρήγορος συντελεστής μετατροπής είναι × 3.6 (25 × 3.6 = 90 km/h).","fill","Μετατροπή μονάδων μεταξύ m/s και km/h για σύγκριση ταχυτήτων",null],[2,"Η απόσταση από το σπίτι μέχρι το Τσινγκ Γι είναι 36 km. Αν ο κ. Λουκ οδηγεί με μέση ταχύτητα 50 km/h χωρίς στάση, μπορεί να φτάσει στο Τσινγκ Γι μέσα σε 40 λεπτά; Εξηγήστε γιατί.","Όχι, επειδή σε 40 λεπτά (2/3 της ώρας) μπορεί να διανύσει το πολύ 50 × 2/3 = 33 1/3 km, που είναι λιγότερο από 36 km (ή χρειάζεται 36 ÷ 50 = 0.72 ώρες = 43.2 λεπτά > 40 λεπτά)",[],"40 λεπτά = 40/60 = 2/3 της ώρας· μέγιστη απόσταση = 50 × 2/3 = 33 1/3 km < 36 km, οπότε δεν μπορεί. | Οδηγία βαθμολόγησης: Το συμπέρασμα και η μαθηματική αιτιολόγηση πρέπει να συμφωνούν για πλήρεις μονάδες.","fill","Ανοιχτή ερώτηση αιτιολόγησης: «Μπορεί να φτάσει μέσα σε 40 λεπτά; Γιατί;»",null],[3,"Ένας ποδηλάτης κάνει ποδήλατο από την Πόλη A στην Πόλη B, που απέχει 24 km. Η ταχύτητά του στην ανηφόρα στο πήγαινε είναι 12 km/h, και η ταχύτητά του στην κατηφόρα στην επιστροφή είναι 24 km/h. Ποια είναι η μέση ταχύτητά του σε km/h για ΟΛΟΚΛΗΡΗ τη διαδρομή μετ' επιστροφής;","16 km/h",[],"Χρόνος μετάβασης = 24 ÷ 12 = 2 (ώρες)· χρόνος επιστροφής = 24 ÷ 24 = 1 (ώρα)·\nΣυνολική απόσταση μετ' επιστροφής = 24 × 2 = 48 (km), συνολικός χρόνος = 2 + 1 = 3 (ώρες)·\nΜέση ταχύτητα για όλη τη διαδρομή = 48 ÷ 3 = 16 (km/h)!\nΑπάντηση: Η μέση ταχύτητά του για ολόκληρη τη διαδρομή μετ' επιστροφής είναι 16 km/h. | Οδηγία βαθμολόγησης: Η πιο διάσημη παγίδα εξετάσεων: ο μέσος όρος (12 + 24) ÷ 2 = 18 km/h παίρνει 0 μονάδες!","word","Μεγάλη παγίδα εξετάσεων: η μέση ταχύτητα μετ' επιστροφής ΔΕΝ είναι ο αριθμητικός μέσος όρος των δύο ταχυτήτων!",null],[3,"Η Πόλη A και η Πόλη B απέχουν 150 km. Στις 9:00 π.μ., ένα φορτηγό (ταχύτητα 55 km/h) αναχωρεί από την Πόλη A, και ένα ιδιωτικό αυτοκίνητο (ταχύτητα 70 km/h) αναχωρεί από την Πόλη B την ίδια ώρα, ταξιδεύοντας το ένα προς το άλλο. Θα συναντηθούν στις ______:______ π.μ.","10:12",[],"Συνολική ταχύτητα προσέγγισης = 55 + 70 = 125 km/h· χρόνος συνάντησης = 150 ÷ 125 = 1.2 ώρες = 1 ώρα 12 λεπτά· 9:00 π.μ. + 1 ώρα 12 λεπτά = 10:12 π.μ. | Οδηγία βαθμολόγησης: Όλα τα μέρη πρέπει να είναι σωστά· 0.2 ώρες = 12 λεπτά (ποτέ μην γράφετε 20 λεπτά!).","fill","Πρόβλημα συνάντησης με κίνηση αντίθετης κατεύθυνσης (συνολική απόσταση ÷ άθροισμα ταχυτήτων)",null],[1,"Ο Γουάι Χουνγκ έφτασε στο σχολείο στις 7:55 π.μ. και έφυγε από το σχολείο στις 3:30 μ.μ. Έμεινε στο σχολείο ______ ώρες ______ λεπτά συνολικά. (Και τα δύο κενά πρέπει να είναι σωστά)","7, 35",[],"3:30 μ.μ. = 15:30· 15:30 - 07:55 = 7 ώρες 35 λεπτά. | Οδηγία βαθμολόγησης: Όλα τα κενά πρέπει να είναι σωστά για να δοθούν μονάδες.","fill","Υπολογισμός χρόνου παραμονής στο σχολείο από π.μ. σε μ.μ.",null],[2,"Η μαμά άρχισε να φορτίζει το κινητό της τηλέφωνο στις 8:27 μ.μ. Όταν έλεγξε το τηλέφωνο στις 11:03 μ.μ. την ίδια μέρα, διαπίστωσε ότι ήταν ΗΔΗ πλήρως φορτισμένο. Ποιος από τους παρακάτω ΘΑ ΜΠΟΡΟΥΣΕ να είναι ο πραγματικός χρόνος που χρειάστηκε για να φορτίσει το τηλέφωνο;","2 ώρες 31 λεπτά",["2 ώρες 42 λεπτά","3 ώρες 06 λεπτά","3 ώρες 24 λεπτά"],"Από τις 8:27 μ.μ. έως τις 11:03 μ.μ. είναι 2 ώρες 36 λεπτά· εφόσον ήταν ήδη πλήρως φορτισμένο όταν ελέγχθηκε, ο πραγματικός χρόνος φόρτισης πρέπει να είναι ≤ 2 ώρες 36 λεπτά, οπότε μόνο οι 2 ώρες 31 λεπτά είναι δυνατές! | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 2 ώρες 31 λεπτά· έξυπνο ερώτημα χρονικής συλλογιστικής!","mc","Λογική συλλογιστική χρόνου: ο πραγματικός χρόνος φόρτισης πρέπει να είναι μικρότερος ή ίσος με τον χρόνο που πέρασε",null]],"MATH-P6-05-EQUATION2":[[1,"Λύστε την εξίσωση: 5r - 10.2 = 3.3, r = ______.","2.7",[],"5r = 3.3 + 10.2 = 13.5· r = 13.5 ÷ 5 = 2.7. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Εξίσωση δύο βημάτων με δεκαδικούς",null],[1,"Λύστε την εξίσωση: p / 5 - 8.1 = 1.4, p = ______.","47.5",[],"p / 5 = 1.4 + 8.1 = 9.5· p = 9.5 × 5 = 47.5. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Δεκαδική εξίσωση που περιλαμβάνει διαίρεση",null],[1,"Λύστε τις παρακάτω εξισώσεις: (a) M × 15% = 6, M = ______· (b) k × 120% + 6 = 66, k = ______.","(a) 40; (b) 50",[],"(a) M = 6 ÷ 0.15 = 40· (b) 1.2k = 60, k = 60 ÷ 1.2 = 50. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Εξισώσεις ενός και δύο βημάτων με ποσοστά",null],[1,"Λύστε την εξίσωση: (B - 100) × 70% = 350, B = ______.","600",[],"B - 100 = 350 ÷ 0.7 = 500· B = 500 + 100 = 600. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Εξίσωση ποσοστού με παρενθέσεις",null],[1,"Λύστε την εξίσωση: (57 - T) / 3 = 9, T = ______.","30",[],"57 - T = 9 × 3 = 27· T = 57 - 27 = 30. | Οδηγία βαθμολόγησης: Συνηθισμένο λάθος προσήμου δίνει 57 + 27 = 84 (0 μονάδες).","fill","Κλασματική εξίσωση όπου ο άγνωστος είναι ο αφαιρετέος",null],[1,"Λύστε την εξίσωση: 7(w + 14.5) / 5 = 28, w = ______.","5.5",[],"7(w + 14.5) = 28 × 5 = 140· w + 14.5 = 140 ÷ 7 = 20· w = 20 - 14.5 = 5.5. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Κλασματική εξίσωση με παρενθέσεις και δεκαδική σταθερά",null],[1,"Λύστε την εξίσωση: 3w - 24/25 = 45, w = ?","15.32",["15.33","15.34","16.57"],"24/25 = 0.96· 3w = 45 + 0.96 = 45.96· w = 45.96 ÷ 3 = 15.32. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 15.32.","mc","Επίλυση εξίσωσης με μετατροπή κλάσματος σε δεκαδικό (24/25 = 0.96)",null],[1,"Μια συσκευασία καλτσών περιέχει 3 ζευγάρια και κοστίζει αρχικά $30 ανά συσκευασία. Μετά από έκπτωση, κάθε συσκευασία πωλείται προς $k, κάνοντας τη μέση τιμή $6 ανά ζευγάρι. Ποια από τις παρακάτω εξισώσεις μπορεί να χρησιμοποιηθεί για να βρεθεί η εκπτωτική τιμή πώλησης k κάθε συσκευασίας καλτσών;","k / 3 = 6",["30 - k = 6","3k = 6","6k = 30"],"Η αρχική τιμή $30 είναι περιττό δεδομένο· κάθε εκπτωτική συσκευασία κοστίζει $k για 3 ζευγάρια, οπότε η μέση τιμή ανά ζευγάρι είναι k / 3 = 6. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή k / 3 = 6.","mc","Επιλογή της σωστής εξίσωσης αγνοώντας την περιττή αρχική τιμή",null],[1,"Κάθε τετράδιο κοστίζει $23.5 και κάθε μολύβι κοστίζει $4.5. Ο Σίου Τσουν αγόρασε 1 τετράδιο και αρκετά μολύβια, πληρώνοντας $50.5 συνολικά. Πόσα μολύβια αγόρασε ο Σίου Τσουν; (Πρέπει να λυθεί με εξίσωση)","6 μολύβια",[],"Έστω y ο αριθμός των μολυβιών που αγόρασε ο Σίου Τσουν.\n23.5 + 4.5y = 50.5\n4.5y = 27\ny = 6\nΑπάντηση: Ο Σίου Τσουν αγόρασε 6 μολύβια. | Οδηγία βαθμολόγησης: Πρέπει να οριστεί άγνωστος και να σχηματιστεί εξίσωση· η αριθμητική μέθοδος παίρνει 0 μονάδες.","word","Πρόβλημα με εξίσωση: 1 τετράδιο και αρκετά μολύβια",null],[1,"Σε έναν κινηματογράφο, ο αριθμός των ανδρών θεατών είναι το 125% του αριθμού των γυναικών θεατών. Δεδομένου ότι υπάρχουν 120 άνδρες θεατές, πόσες γυναίκες θεατές υπάρχουν στον κινηματογράφο; (Πρέπει να λυθεί με εξίσωση)","96 άτομα",[],"Έστω x ο αριθμός των γυναικών θεατών στον κινηματογράφο.\n125% x = 120\n1.25x = 120\nx = 96\nΑπάντηση: Υπάρχουν 96 γυναίκες θεατές στον κινηματογράφο. | Οδηγία βαθμολόγησης: Πρέπει να οριστεί άγνωστος και να σχηματιστεί εξίσωση· ο λανθασμένος υπολογισμός 120 × 125% = 150 παίρνει 0 μονάδες.","word","Αντίστροφη εξίσωση ποσοστού: οι άνδρες θεατές είναι το 125% των γυναικών θεατών",null],[2,"Αν 2(R + 8) / 5 = 8, ποια είναι η τιμή του «1.5R»;","18",["12","32","48"],"Λύνουμε πρώτα ως προς R: 2(R + 8) = 40 → R + 8 = 20 → R = 12·\nΗ ερώτηση ζητά 1.5R = 1.5 × 12 = 18! | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 18· πολλοί μαθητές σταματούν αφού βρουν R = 12 και επιλέγουν 12!","mc","Λύση ως προς R και έπειτα αντικατάσταση για εύρεση του 1.5R (παγίδα δύο βημάτων!)",null],[2,"Η μικρότερη αδερφή είχε αρχικά Y καραμέλες. Έδωσε τα 2/3 από αυτές στον μικρότερο αδερφό της, και έπειτα έφαγε 3 από τις υπόλοιπες καραμέλες. Εκφράστε τον αριθμό των καραμελών που της έμειναν στην απλούστερη αλγεβρική μορφή: ______ καραμέλες.","Y / 3 - 3 (ή 1/3 Y - 3)",[],"Αφού έδωσε τα 2/3, μένει το 1 - 2/3 = 1/3, δηλ. Y/3 καραμέλες· αφού έφαγε άλλες 3, μένουν Y/3 - 3 καραμέλες. | Οδηγία βαθμολόγησης: Η γραφή 2Y/3 - 3 (χρησιμοποιώντας την ποσότητα που δόθηκε αντί για την υπόλοιπη) παίρνει 0 μονάδες!","fill","Αλγεβρική παράσταση δύο βημάτων με κλασματικό υπόλοιπο (δίνοντας τα 2/3 μένει το 1/3!)",null],[2,"Η μικρή βάση ενός τραπεζίου είναι 5 cm, η μεγάλη βάση είναι 1.5 φορές η μικρή βάση και το εμβαδόν του τραπεζίου είναι 37.5 cm². Ποιο είναι το ύψος αυτού του τραπεζίου σε cm; (Πρέπει να λυθεί με εξίσωση)","6 cm",[],"Μεγάλη βάση = 5 × 1.5 = 7.5 cm· έστω h cm το ύψος του τραπεζίου.\n(5 + 7.5) × h ÷ 2 = 37.5\n12.5h = 75\nh = 6\nΑπάντηση: Το ύψος αυτού του τραπεζίου είναι 6 cm. | Οδηγία βαθμολόγησης: Πρέπει να λυθεί με χρήση εξίσωσης· αφαιρούνται μονάδες αν ξεχάσετε να πολλαπλασιάσετε επί 2.","word","Γεωμετρία με εξίσωση: εύρεση ύψους τραπεζίου όταν η μεγάλη βάση είναι 1.5× η μικρή βάση",null],[2,"Ο Σίου Μινγκ έχει $P. Μοιράζει τα χρήματα εξίσου σε τρία ίσα μέρη, δίνει ένα μέρος στον μικρότερο αδερφό του, κρατάει δύο μέρη για τον εαυτό του και ξοδεύει $50 από το μερίδιό του για να αγοράσει φρούτα. Ποια αλγεβρική παράσταση αναπαριστά το ποσό των χρημάτων που μένουν στον Σίου Μινγκ;","2P/3 - 50",["3P/2 - 50","P/3 - 50","(2P - 50)/3"],"Κρατάει τα 2/3 του P, που είναι $2P/3, και έπειτα αφαιρεί $50 για να πάρει 2P/3 - 50. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 2P/3 - 50.","mc","Αλγεβρική παράσταση για διαμοιρασμό σε μέρη και δαπάνη (2P/3 - 50)",null],[3,"Δεδομένου ότι 67 = 7.7 + (★ / 11) ÷ (5 / 11), ποια είναι η τιμή του ★;","296.5",["373.5","343.5","303"],"Απλοποιούμε πρώτα (★/11) ÷ (5/11) = ★/5·\n★/5 = 67 - 7.7 = 59.3·\n★ = 59.3 × 5 = 296.5! | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 296.5· η απλοποίηση του παρονομαστή 11 είναι το βήμα-κλειδί.","mc","Μεικτή εξίσωση δεκαδικών και διαίρεσης κλασμάτων για εύρεση άγνωστου συμβόλου",null],[3,"Τα έσοδα ενός καταστήματος παιχνιδιών φέτος αυξήθηκαν κατά 25% σε σύγκριση με πέρυσι. Τα φετινά του έσοδα είναι $150 000. Ποια ήταν τα έσοδά του πέρυσι; (Πρέπει να λυθεί με εξίσωση)","$120 000",[],"Έστω $x τα περσινά έσοδα.\nx × (1 + 25%) = 150 000\n1.25x = 150 000\nx = 120 000\nΑπάντηση: Τα έσοδά του πέρυσι ήταν $120 000. | Οδηγία βαθμολόγησης: Ο λανθασμένος υπολογισμός 150 000 × (1 - 25%) = $112 500 παίρνει 0 μονάδες!","word","Αντίστροφη ποσοστιαία αύξηση με εξίσωση με αναγωγή όμοιων όρων (x + 25%x = 1.25x)",null],[1,"Λύστε την εξίσωση: 1.8E + 1.2 = 10.2, E = ______.","5",[],"1.8E = 10.2 - 1.2 = 9· E = 9 ÷ 1.8 = 5. Έλεγχος: 1.8 × 5 + 1.2 = 9 + 1.2 = 10.2. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Επίλυση δεκαδικής εξίσωσης δύο βημάτων και επαλήθευση",null]],"MATH-P6-15-AVERAGE":[[1,"(a) Βρείτε τον μέσο όρο των 33, 34, 35, 36 και 37: ______· (b) Βρείτε τον μέσο όρο των 24, 26, 28 και 30: ______.","(a) 35; (b) 27",[],"Ο μέσος όρος μιας αριθμητικής προόδου ισούται με (πρώτος + τελευταίος) ÷ 2: (a) (33 + 37) ÷ 2 = 35· (b) (24 + 30) ÷ 2 = 27. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Γρήγορος μέσος όρος ισαπεχόντων αριθμών (η μεσαία τιμή είναι ο μέσος όρος)",null],[2,"(a) Βρείτε τον μέσο όρο των 11, 17, 12, 0, 14 και 6: ______· (b) Βρείτε τον μέσο όρο των 86, 90, 0 και 76: ______.","(a) 10; (b) 63",[],"(a) Υπάρχουν 6 αριθμοί (το 0 ΠΡΕΠΕΙ να μετρηθεί!): (11 + 17 + 12 + 0 + 14 + 6) ÷ 6 = 60 ÷ 6 = 10·\n(b) Υπάρχουν 4 αριθμοί: (86 + 90 + 0 + 76) ÷ 4 = 252 ÷ 4 = 63. | Οδηγία βαθμολόγησης: Η παράλειψη του 0 από το πλήθος (διαίρεση με 5 ή 3) παίρνει 0 μονάδες!","fill","Κρίσιμη παγίδα μέσου όρου: το «0» ΠΡΕΠΕΙ να περιλαμβάνεται στο πλήθος (παρονομαστής)!",null],[1,"Βρείτε τον μέσο όρο των παρακάτω έξι αριθμών: 22, 0, 5.5, 5.5, 9, 9. Ο μέσος όρος είναι ______.","8.5",[],"Άθροισμα = 22 + 0 + 5.5 + 5.5 + 9 + 9 = 51· μέσος όρος = 51 ÷ 6 = 8.5. | Οδηγία βαθμολόγησης: Η αγνόηση του 0 και η διαίρεση με 5 δίνει 10.2 (0 μονάδες).","fill","Μέσος όρος δεκαδικών συμπεριλαμβανομένου του 0 στον παρονομαστή",null],[1,"Ο μέσος βαθμός της Σίου Λινγκ σε πέντε ορθογραφίες Αγγλικών είναι 89 βαθμοί. Οι βαθμοί της στις πρώτες τέσσερις ορθογραφίες είναι 82, 95, 92 και 86. Πόσους βαθμούς πήρε στην πέμπτη ορθογραφία της;","90 βαθμοί",[],"Βαθμός πέμπτης ορθογραφίας: 89 × 5 - (82 + 95 + 92 + 86) = 445 - 355 = 90 (βαθμοί)\nΑπάντηση: Πήρε 90 βαθμούς στην πέμπτη ορθογραφία της. | Οδηγία βαθμολόγησης: Απαιτείται πλήρης οριζόντια πράξη, βήματα και τελική πρόταση απάντησης.","word","Εύρεση της πέμπτης βαθμολογίας δεδομένου του μέσου όρου πέντε βαθμών και των τεσσάρων πρώτων",null],[1,"Υπάρχουν 3765 ηλικιωμένοι κάτοικοι σε μια κοινότητα, και η μέση ηλικία τους είναι 65 ετών. Υποθέτοντας ότι όλοι οι 3765 κάτοικοι εξακολουθούν να ζουν στην κοινότητα ένα χρόνο αργότερα, πώς θα αλλάξει η μέση ηλικία τους;","Θα αυξηθεί κατά 1 έτος",["Θα παραμείνει αμετάβλητη","Θα μειωθεί κατά 1 έτος","Δεν μπορεί να υπολογιστεί"],"Όλοι μεγαλώνουν κατά 1 έτος, οπότε η πρόσθεση του 1 σε κάθε τιμή δεδομένων αυξάνει τον μέσο όρο κατά 1 έτος (στα 66 έτη), ανεξάρτητα από τον συνολικό αριθμό 3765. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή Θα αυξηθεί κατά 1 έτος.","mc","Ιδιότητα μετατόπισης του μέσου όρου (η πρόσθεση 1 σε όλες τις τιμές προσθέτει 1 στον μέσο όρο)",null],[2,"Το μέσο ύψος έξι μαθητών είναι 170 cm. Τα ύψη πέντε από αυτούς είναι 150 cm, 165 cm, 165 cm, 175 cm και 175 cm. Ποια είναι η διαφορά ύψους σε cm μεταξύ του ψηλότερου και του κοντύτερου από αυτούς τους έξι μαθητές;","40 cm",[],"Ύψος του 6ου μαθητή = 170 × 6 - (150 + 165 + 165 + 175 + 175) = 1020 - 830 = 190 (cm) (ο ψηλότερος!)\nΔιαφορά μεταξύ ψηλότερου και κοντύτερου: 190 - 150 = 40 (cm)\nΑπάντηση: Η διαφορά ύψους μεταξύ του ψηλότερου και του κοντύτερου μαθητή είναι 40 cm. | Οδηγία βαθμολόγησης: Αφού βρείτε το ύψος του 6ου μαθητή (190 cm), μην ξεχάσετε να αφαιρέσετε τον κοντύτερο (150 cm)!","word","Εύρεση ύψους του 6ου μαθητή και έπειτα υπολογισμός εύρους (ψηλότερος μείον κοντύτερος)",null],[2,"Ο μέσος όρος 9 αριθμών είναι 1.5. Τρεις από τους αριθμούς είναι όλοι 2, άλλοι τέσσερις αριθμοί είναι όλοι 1.2, και ένας αριθμός είναι 0. Ο τελευταίος αριθμός που απομένει είναι ______.","2.7",[],"Άθροισμα όλων των 9 αριθμών = 1.5 × 9 = 13.5· άθροισμα των 8 γνωστών αριθμών = 2 × 3 + 1.2 × 4 + 0 = 6 + 4.8 = 10.8· αριθμός που απομένει = 13.5 - 10.8 = 2.7. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Αφαίρεση αθροίσματος 8 ομαδοποιημένων αριθμών (συμπεριλαμβανομένου του 0) από το σύνολο των 9 αριθμών για εύρεση του τελευταίου",null],[2,"Η μέση ημερήσια δαπάνη του μεγαλύτερου αδερφού από Δευτέρα έως Παρασκευή είναι $85. Ξόδεψε $55 τη Δευτέρα, $79 την Τετάρτη και $205 την Παρασκευή, και η δαπάνη του την Πέμπτη ήταν $12 περισσότερα από την Τρίτη.\n(a) Η δαπάνη του την Τρίτη ήταν $______· (b) Η δαπάνη του την Πέμπτη ήταν $______.","(a) 37; (b) 49",[],"Συνολική δαπάνη 5 ημερών = 85 × 5 = $425· Τρίτη + Πέμπτη = 425 - (55 + 79 + 205) = $86·\nΜέθοδος αθροίσματος-διαφοράς: Τρίτη = (86 - 12) ÷ 2 = $37· Πέμπτη = 37 + 12 = $49. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Χρήση μέσου όρου 5 ημερών και συνθήκης αθροίσματος-διαφοράς (Πέμπτη κατά $12 περισσότερα από Τρίτη) για εύρεση και των δύο ημερών",null],[2,"Το χαρτζιλίκι έξι φίλων είναι: Σίου Μινγκ $35, Σίου Μέι $50, Σίου Κεούνγκ $43, Τάι Κεούνγκ $27, Αχ Γουάι $38 και Σίου Γουάχ (άγνωστο). Αν ο μέσος όρος του χαρτζιλικιού των έξι φίλων είναι ΠΕΡΙΣΣΟΤΕΡΟΣ από $43 και ΛΙΓΟΤΕΡΟΣ από $50, πόσο χαρτζιλίκι θα μπορούσε να έχει ο Σίου Γουάχ;","$79",["$52","$115","$150"],"Άθροισμα των 5 γνωστών φίλων = 35 + 50 + 43 + 27 + 38 = $193·\nΤο σύνολο για όλους τους 6 πρέπει να είναι μεταξύ 43 × 6 = $258 και 50 × 6 = $300·\nΟ Σίου Γουάχ πρέπει να έχει μεταξύ 258 - 193 = $65 και 300 - 193 = $107, οπότε μόνο το $79 ταιριάζει! | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή $79.","mc","Αντίστροφος υπολογισμός από εύρος μέσου όρου (μεταξύ $43 και $50) για εύρεση πιθανής 6ης τιμής",null],[1,"Οι βαθμοί διαγωνίσματος επτά μαθητών είναι: 50, 63, 72, 41, 59, 0 και 33. Βρείτε τον μέσο βαθμό αυτών των επτά μαθητών (δώστε την απάντησή σας ως μεικτό αριθμό στην απλούστερη μορφή του): ______ βαθμοί.","45 3/7",[],"Σύνολο βαθμών = 50 + 63 + 72 + 41 + 59 + 0 + 33 = 318· διαίρεση με 7 (πρέπει να μετρήσουμε και τους 0 βαθμούς!): 318 ÷ 7 = 45 3/7 βαθμοί. | Οδηγία βαθμολόγησης: Η παράλειψη του 0 και η διαίρεση με 6 για να βγει 53 βαθμοί παίρνει 0 μονάδες!","fill","Μη καταληκτικός δεκαδικός μέσος όρος εκφρασμένος ως ο απλούστερος μεικτός αριθμός (συμπεριλαμβανομένου του 0)",null],[3,"Υπάρχουν 42 μέλη σε μια χορωδία, και η συνολική μέση ηλικία τους είναι 12.4 ετών. Δεδομένου ότι υπάρχουν 30 αγόρια των οποίων η μέση ηλικία είναι 12 ετών, ποια είναι η μέση ηλικία των κοριτσιών;","13.4 ετών",[],"Συνολική ηλικία όλων των μελών = 12.4 × 42 = 520.8 (έτη)·\nΣυνολική ηλικία αγοριών = 12 × 30 = 360 (έτη)·\nΑριθμός κοριτσιών = 42 - 30 = 12·\nΜέση ηλικία κοριτσιών = (520.8 - 360) ÷ 12 = 160.8 ÷ 12 = 13.4 (ετών)\nΑπάντηση: Η μέση ηλικία των κοριτσιών είναι 13.4 ετών. | Οδηγία βαθμολόγησης: Ποτέ μην υπολογίζετε 12.4 × 2 - 12 = 12.8 (αγνοώντας τα άνισα μεγέθη ομάδων!), 0 μονάδες!","word","Προχωρημένος σταθμισμένος μέσος όρος: εύρεση μέσης ηλικίας κοριτσιών από τον συνολικό μέσο όρο και τον μέσο όρο αγοριών",null],[3,"Το μηνιαίο εισόδημα του μπαμπά από τον Ιανουάριο έως τον Ιούνιο ήταν: $30 050, $21 670, $22 690, $15 730, $30 000 και $42 000. Για να αυξηθεί το μέσο μηνιαίο εισόδημα για το πρώτο εξάμηνο του έτους στα $30 000 (διατηρώντας τους άλλους πέντε μήνες αμετάβλητους), το εισόδημα του Απριλίου πρέπει να αλλάξει σε $______.","33 590",[],"Στόχος συνολικού εισοδήματος 6 μηνών = 30 000 × 6 = $180 000· άθροισμα των άλλων πέντε μηνών = 30050 + 21670 + 22690 + 30000 + 42000 = $146 410·\nΤο εισόδημα του Απριλίου πρέπει να αλλάξει σε 180 000 - 146 410 = $33 590. | Οδηγία βαθμολόγησης: Προσέξτε ότι ζητά «να αλλάξει σε» αντί «να αυξηθεί κατά» (μια αύξηση θα ήταν $17 860).","fill","Αντίστροφος υπολογισμός από επιθυμητό μέσο όρο ($30 000) για προσαρμογή εισοδήματος ενός μήνα",null],[2,"Ένα αρτοποιείο πουλάει μισή δωδεκάδα τάρτες αυγού προς $25.20, και κάθε τάρτα φρούτων προς $12.80.\n(a) Κατά μέσο όρο, κάθε τάρτα αυγού είναι $______ φθηνότερη από κάθε τάρτα φρούτων·\n(b) Σήμερα οι τάρτες φρούτων είναι σε προσφορά «Αγοράστε 3, Πάρτε 1 Δωρεάν». Η μαμά θέλει 8 τάρτες φρούτων και πληρώνει $100. Πρέπει να πάρει $______ ρέστα.","(a) 8.6; (b) 23.2",[],"(a) Μισή δωδεκάδα = 6 τάρτες, άρα κάθε τάρτα αυγού κοστίζει 25.2 ÷ 6 = $4.2· φθηνότερη κατά 12.8 - 4.2 = $8.6.\n(b) «Αγοράστε 3, Πάρτε 1 Δωρεάν» (4 τάρτες ανά σετ, πληρώνετε για 3), άρα 8 τάρτες χρειάζονται 2 σετ, πληρώνοντας για 6 τάρτες: 12.8 × 6 = $76.8· ρέστα = 100 - 76.8 = $23.2. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Τιμή μονάδας από μισή δωδεκάδα + υπολογισμός ρέστων με προσφορά «Αγοράστε 3, Πάρτε 1 Δωρεάν»",null]],"MATH-P6-17-PIECHART":[[1,"Σύμφωνα με το κυκλικό διάγραμμα που δείχνει το «Αγαπημένο χρώμα φόντου πίνακα ανακοινώσεων 120 μαθητών της τάξης»: Κόκκινο 30%, Μπλε 25%, Κίτρινο 20%, Πράσινο 20%, Άλλα 5%.\n(a) ______ μαθητές επέλεξαν το Κόκκινο·\n(b) ______ περισσότεροι μαθητές επέλεξαν το Μπλε από ό,τι το Άλλα.","(a) 36; (b) 24",[],"(a) 120 × 30% = 36 μαθητές· (b) 120 × (25% - 5%) = 120 × 20% = 24 μαθητές. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Πολλαπλασιασμός ποσοστών κυκλικού διαγράμματος με τον συνολικό αριθμό μαθητών",{"kind":"pie_chart","title":"Αγαπημένο χρώμα φόντου πίνακα ανακοινώσεων (120 μαθητές)","total":120,"slices":[{"label":"Κόκκινο","pct":30},{"label":"Μπλε","pct":25},{"label":"Κίτρινο","pct":20},{"label":"Πράσινο","pct":20},{"label":"Άλλα","pct":5}]}],[2,"Μελετήστε το κυκλικό διάγραμμα που δείχνει «Πώς μετακινούνται 180 μαθητές στο σχολείο» (με σημειωμένες τις γωνίες στο κέντρο): Μετρό 144°, Λεωφορείο 90°, Σχολικό λεωφορείο 72°, Με τα πόδια 54°.\n(a) Οι μαθητές που μετακινούνται με Μετρό αποτελούν το ______ % όλων των μαθητών·\n(b) ______ μαθητές μετακινούνται με Σχολικό λεωφορείο.","(a) 40; (b) 36",[],"(a) (144° / 360°) × 100% = 40%· (b) 180 × (72° / 360°) = 180 × 1/5 = 36 μαθητές. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Εύρεση ποσοστών και πλήθους από τις γωνίες στο κέντρο (360°) ενός κυκλικού διαγράμματος",{"kind":"pie_chart_angles","title":"Πώς μετακινούνται οι μαθητές στο σχολείο","total":180,"slices":[{"label":"Μετρό","deg":144},{"label":"Λεωφορείο","deg":90},{"label":"Σχολικό λεωφορείο","deg":72},{"label":"Με τα πόδια","deg":54}]}]],"MATH-P6-16-LINEDESC":[[1,"Σύμφωνα με το γραμμικό διάγραμμα της «Μηνιαίας κατανάλωσης ηλεκτρικού ρεύματος της οικογένειας Τανγκ τους τελευταίους 6 μήνες» (κατακόρυφος άξονας: 1 μεγάλη υποδιαίρεση = 50 μονάδες, διαιρεμένη σε 5 μικρές υποδιαιρέσεις): Ιαν 240, Φεβ 210, Μαρ 210, Απρ 260, Μάι 320, Ιούν 380 μονάδες.\n(a) Κάθε μικρή υποδιαίρεση στον κατακόρυφο άξονα αντιπροσωπεύει ______ μονάδες·\n(b) Η κατανάλωση ηλεκτρικού ρεύματος ήταν ίδια τον ______ και τον ______·\n(c) Η μεγαλύτερη αύξηση μεταξύ δύο διαδοχικών μηνών ήταν από τον ______ έως τον ______ (αύξηση ______ μονάδων).","(a) 10; (b) Φεβ, Μαρ; (c) Απρ έως Μάι (ή Μάι έως Ιούν, και οι δύο 60 μονάδες)",[],"(a) 50 ÷ 5 = 10 μονάδες· (b) Ο Φεβ και ο Μαρ έχουν και οι δύο 210 μονάδες (οριζόντιο τμήμα)· (c) Απρ→Μάι και Μάι→Ιούν αυξήθηκαν και οι δύο κατά 60 μονάδες (η μεγαλύτερη). | Οδηγία βαθμολόγησης: (a) 1 μονάδα· (b) και οι δύο σωστοί 1 μονάδα· (c) δεκτό είτε Απρ έως Μάι είτε Μάι έως Ιούν με 60 μονάδες.","fill","Ανάγνωση κύριων/δευτερευουσών υποδιαιρέσεων πλέγματος και τάσεων σε γραμμικό διάγραμμα",{"kind":"line_chart","title":"Μηνιαία κατανάλωση ηλεκτρικού ρεύματος οικογένειας Τανγκ (μονάδες)","majorStep":50,"minorStep":10,"items":[{"label":"Ιαν","value":240},{"label":"Φεβ","value":210},{"label":"Μαρ","value":210},{"label":"Απρ","value":260},{"label":"Μάι","value":320},{"label":"Ιούν","value":380}]}],[1,"Σύμφωνα με το γραμμικό διάγραμμα της «Χρήσης ξυλακιών μιας χρήσης στο εστιατόριο κατά το δεύτερο εξάμηνο του έτους» (μονάδα: χιλιάδες ζευγάρια): Ιούλ 28, Αύγ 32, Σεπ 26, Οκτ 38, Νοέ 20, Δεκ 16.\n(a) Το εστιατόριο χρησιμοποίησε ______ ζευγάρια ξυλακιών μιας χρήσης συνολικά κατά το δεύτερο εξάμηνο του έτους·\n(b) Η χρήση του Οκτωβρίου ήταν τα ______ της συνολικής χρήσης στο δεύτερο εξάμηνο του έτους (δώστε την απάντησή σας ως κλάσμα στην απλούστερη μορφή του).","(a) 160 000; (b) 19/80",[],"(a) (28 + 32 + 26 + 38 + 20 + 16) × 1000 = 160 000 ζευγάρια· (b) 38/160 = 19/80. | Οδηγία βαθμολόγησης: Η παράλειψη πολλαπλασιασμού επί «χιλιάδες ζευγάρια» στο (a) με απάντηση 160 παίρνει 0 μονάδες!","fill","Γραμμικό διάγραμμα με μεγάλη μονάδα κλίμακας (χιλιάδες ζευγάρια): συνολικό άθροισμα και απλούστερο κλάσμα",{"kind":"line_chart","title":"Χρήση ξυλακιών μιας χρήσης στο εστιατόριο (χιλιάδες ζευγάρια)","majorStep":10,"minorStep":2,"items":[{"label":"Ιούλ","value":28},{"label":"Αύγ","value":32},{"label":"Σεπ","value":26},{"label":"Οκτ","value":38},{"label":"Νοέ","value":20},{"label":"Δεκ","value":16}]}],[1,"Πέρυσι, ένας εκδοτικός οίκος εξέδωσε βιβλία σε διάφορα μαθήματα: Κινεζικά 8000 αντίτυπα, Αγγλικά 6500 αντίτυπα, Μουσική 2000 αντίτυπα, Πληροφορική 4500 αντίτυπα.\n(a) Ο αριθμός των βιβλίων Μουσικής που εκδόθηκαν πέρυσι ήταν το ______ % του αριθμού των βιβλίων Κινεζικών·\n(b) Κατά το πρώτο εξάμηνο φέτος, ο αριθμός των βιβλίων Μαθηματικών που εκδόθηκαν ήταν το 40% των περσινών βιβλίων Αγγλικών, δηλαδή ______ αντίτυπα.","(a) 25; (b) 2600",[],"(a) 2000 ÷ 8000 × 100% = 25%· (b) 6500 × 40% = 2600 αντίτυπα. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Δεδομένα στατιστικού διαγράμματος σε συνδυασμό με υπολογισμούς ποσοστών",null],[1,"Την περασμένη εβδομάδα, ένα εστιατόριο χότ-ποτ πούλησε τα εξής υλικά: Κρέας 944 πιάτα, Κεφτεδάκια 632 πιάτα, Λαχανικά 698 πιάτα, Ντάμπλινγκς 377 πιάτα. Στρογγυλοποιήστε πρώτα κάθε αριθμό στην πλησιέστερη ΕΚΑΤΟΝΤΑΔΑ: Λαχανικά ≈ ______ πιάτα, Ντάμπλινγκς ≈ ______ πιάτα.","700, 400",[],"Το 698 έχει ψηφίο δεκάδων 9, οπότε στρογγυλοποιείται προς τα πάνω στο 700· το 377 έχει ψηφίο δεκάδων 7, οπότε στρογγυλοποιείται προς τα πάνω στο 400. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Στρογγυλοποίηση στατιστικών δεδομένων στην πλησιέστερη εκατοντάδα",null]],"MATH-P6-11-PROTRACTOR":[[1,"1 πλήρης γωνία = ______ ° = ______ ευθείες γωνίες = ______ ορθές γωνίες.","360, 2, 4",[],"Πλήρης γωνία = 360°, ευθεία γωνία = 180°, ορθή γωνία = 90°· 360 ÷ 180 = 2, 360 ÷ 90 = 4. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Σχέση μεταξύ πλήρους γωνίας, ευθείας γωνίας και ορθής γωνίας",null],[1,"Ποιο από τα παρακάτω μεγέθη γωνίας είναι ΜΗ ΚΥΡΤΗ ΓΩΝΙΑ;","245°",["90°","175°","180°"],"Μη κυρτή γωνία είναι μεγαλύτερη από 180° και μικρότερη από 360° (η 180° είναι ευθεία γωνία· η 175° είναι αμβλεία γωνία), οπότε η 245° είναι μη κυρτή γωνία. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή 245°.","mc","Ορισμός μη κυρτής γωνίας (μεταξύ 180° και 360°)",null],[1,"Με ένα μοιρογνωμόνιο, η εσωτερική αμβλεία γωνία PQR μετριέται ως 115°. Ποιο είναι το μέγεθος της ΜΗ ΚΥΡΤΗΣ ΓΩΝΙΑΣ PQR; ______ °.","245",[],"Μη κυρτή γωνία PQR = 360° - 115° = 245°. | Οδηγία βαθμολόγησης: Η αναγραφή της εσωτερικής γωνίας 115° παίρνει 0 μονάδες.","fill","Έξυπνος τρόπος μέτρησης μη κυρτής γωνίας: 360° μείον την εσωτερική γωνία",{"kind":"reflex_angle_measure","innerDeg":115,"reflexDeg":245,"label":"PQR"}],[1,"Ο Τσέουκ Ον κοιτάζει προς τα νοτιοανατολικά. Αφού στρίψει 270° προς τα αριστερά του, θα κοιτάζει ______.","νοτιοδυτικά",[],"Η στροφή 270° αριστερά (αντίθετα από τους δείκτες του ρολογιού) είναι ίδια με τη στροφή 90° δεξιά (σύμφωνα με τους δείκτες του ρολογιού)· στρίβοντας 90° δεξιά από τα νοτιοανατολικά καταλήγουμε νοτιοδυτικά. | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Η στροφή 270° αριστερά (αντίστροφα ρολογιού) ισούται με στροφή 90° δεξιά (φορά ρολογιού)",null]],"MATH-P6-14-ROTSYM":[[1,"(a) Ένα κανονικό πεντάγωνο έχει ______ άξονες συμμετρίας· (b) Ένα κανονικό εξάγωνο έχει ______ άξονες συμμετρίας· (c) Ένας κύκλος έχει ______ άξονες συμμετρίας.","(a) 5; (b) 6; (c) άπειρους",[],"Ένα κανονικό πολύγωνο n πλευρών έχει n άξονες συμμετρίας· κάθε ευθεία που διέρχεται από το κέντρο ενός κύκλου είναι άξονας συμμετρίας, οπότε ένας κύκλος έχει άπειρους. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Αριθμός αξόνων συμμετρίας κανονικών πολυγώνων και κύκλων",null],[2,"Μέσα σε ένα ορθογώνιο, σχεδιάζεται μια καμπύλη γραμμή από την κάτω αριστερή γωνία προς την επάνω δεξιά γωνία, χωρίζοντας το ορθογώνιο σε μια άνω-αριστερή περιοχή X και μια κάτω-δεξιά περιοχή Y. Ποια από τις παρακάτω προτάσεις είναι σωστή;","Τα X και Y έχουν την ίδια περίμετρο",["Η περίμετρος του X είναι μικρότερη από αυτή του Y","Η περίμετρος του X είναι μεγαλύτερη από αυτή του Y","Δεν μπορούν να συγκριθούν"],"Περίμετρος του X = 1 μήκος + 1 πλάτος + η κοινή καμπύλη· Περίμετρος του Y = 1 μήκος + 1 πλάτος + η ίδια ακριβώς κοινή καμπύλη! Επομένως τα X και Y έχουν ίσες περιμέτρους (παρόλο που τα εμβαδά τους διαφέρουν). | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για την επιλογή Τα X και Y έχουν την ίδια περίμετρο· οι μαθητές συχνά παραπλανώνται οπτικά από τα διαφορετικά εμβαδά!","mc","Ορθογώνιο χωρισμένο από καμπύλη από κάτω-αριστερά προς επάνω-δεξιά: τα X και Y έχουν ίσες περιμέτρους!",{"kind":"rect_split_curve_perim","parts":["X","Y"]}]],"MATH-P6-13-CROSSSEC":[[1,"Σε ένα εξαγωνικό πρίσμα, ο αριθμός των ακμών είναι ______ φορές ο αριθμός των κορυφών (δώστε την απάντησή σας ως δεκαδικό ή κλάσμα).","1.5 (ή 1 1/2)",[],"Ένα εξαγωνικό πρίσμα έχει 18 ακμές και 12 κορυφές· 18 ÷ 12 = 1.5 φορές (για κάθε n-γωνικό πρίσμα, 3n ÷ 2n = 1.5 φορές!). | Οδηγία βαθμολόγησης: Πλήρεις μονάδες για τη σωστή απάντηση.","fill","Λόγος ακμών προς κορυφές σε εξαγωνικό πρίσμα (18 ÷ 12 = 1.5 φορές)",null],[1,"Ποιο τρισδιάστατο σχήμα έχει ακριβώς 10 έδρες, 18 ακμές και 10 κορυφές; Μια ______.","εννεαγωνική πυραμίδα",[],"Αριθμός κορυφών = αριθμός εδρών = 10, άρα είναι μια (10 - 1) = 9-πλευρη πυραμίδα (εννεαγωνική πυραμίδα)· έλεγχος ακμών = 2 × 9 = 18, που ταιριάζει. | Οδηγία βαθμολόγησης: Πρέπει να αναφέρεται ξεκάθαρα «εννεαγωνική πυραμίδα» (ή «9-πλευρη πυραμίδα»).","fill","Αναγνώριση εννεαγωνικής πυραμίδας από 10 έδρες, 18 ακμές και 10 κορυφές",null],[1,"Ένας κύλινδρος έχει ______ έδρες συνολικά, συμπεριλαμβανομένων ______ επίπεδων εδρών και ______ καμπύλης επιφάνειας.","3, 2, 1",[],"Ένας κύλινδρος έχει 2 κυκλικές επίπεδες έδρες (επάνω και κάτω) και 1 καμπύλη παράπλευρη επιφάνεια, κάνοντας 3 έδρες συνολικά. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Έδρες κυλίνδρου (2 επίπεδες έδρες + 1 καμπύλη επιφάνεια = 3 έδρες)",null],[2,"Σύμφωνα με το αναλυτικό πρόγραμμα Μαθηματικών, ο κύβος είναι ένα ειδικό είδος ορθογωνίου παραλληλεπιπέδου. Επομένως, ένα ορθογώνιο παραλληλεπίπεδο μπορεί να έχει ΤΟ ΠΟΛΥ ______ τετράγωνες έδρες· αν το ορθογώνιο παραλληλεπίπεδο ΔΕΝ είναι κύβος, μπορεί να έχει το πολύ ______ τετράγωνες έδρες.","6, 2",[],"Εφόσον ο κύβος είναι ένα ειδικό ορθογώνιο παραλληλεπίπεδο, ένα ορθογώνιο παραλληλεπίπεδο μπορεί να έχει έως 6 τετράγωνες έδρες· αν δεν είναι κύβος, ένα ζεύγος απέναντι εδρών μπορεί να είναι τετράγωνα (2 έδρες), ενώ οι άλλες 4 παράπλευρες έδρες πρέπει να είναι μη τετράγωνα ορθογώνια. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Συμπεριληπτικός ορισμός: ο κύβος είναι ορθογώνιο παραλληλεπίπεδο, άρα ένα ορθογώνιο παραλληλεπίπεδο έχει το πολύ 6 τετράγωνες έδρες!",null],[2,"Ένα μοντέλο τριγωνικού πρίσματος (6 πλαστικές χάντρες, 9 ράβδοι) και ένα μοντέλο τετραγωνικής πυραμίδας (5 πλαστικές χάντρες, 8 ράβδοι) αποσυναρμολογούνται. Τα υλικά συνδυάζονται για να φτιαχτεί μια οκταγωνική πυραμίδα. Στο τέλος, θα περισσέψουν ______ πλαστικές χάντρες και ______ ράβδος(-οι).","2, 1",[],"Συνολικά υλικά: 6 + 5 = 11 χάντρες, 9 + 8 = 17 ράβδοι·\nΜια οκταγωνική πυραμίδα χρειάζεται 8 + 1 = 9 χάντρες και 8 × 2 = 16 ράβδους·\nΠερισσεύουν: 11 - 9 = 2 χάντρες και 17 - 16 = 1 ράβδος. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Αποσυναρμολόγηση δύο τρισδιάστατων σκελετών μοντέλων (τριγωνικό πρίσμα + τετραγωνική πυραμίδα) για κατασκευή οκταγωνικής πυραμίδας",null],[3,"Ένα ανάπτυγμα κύβου «1-4-1» (4 τετράγωνα κατά μήκος, 3 τετράγωνα κατά ύψος) πρόκειται να κοπεί από ένα ορθογώνιο φύλλο χαρτονιού μήκους 1 m και πλάτους 60 cm. Ποιο είναι το μέγιστο δυνατό μήκος ακμής σε cm του κύβου που διπλώνεται από αυτό το ανάπτυγμα; ______ cm.","20",[],"1 m = 100 cm·\nΧωρώντας 4 τετράγωνα κατά μήκος: κάθε τετράγωνο μπορεί να είναι το πολύ 100 ÷ 4 = 25 cm·\nΧωρώντας 3 τετράγωνα κατά πλάτος: κάθε τετράγωνο μπορεί να είναι το πολύ 60 ÷ 3 = 20 cm·\nΚαι οι δύο περιορισμοί μήκους και πλάτους πρέπει να ικανοποιούνται, οπότε παίρνουμε τη μικρότερη τιμή: 20 cm! | Οδηγία βαθμολόγησης: Ο έλεγχος μόνο του μήκους 100 ÷ 4 = 25 cm (πλάτος 3 × 25 = 75 > 60 υπερβαίνει το φύλλο!) παίρνει 0 μονάδες!","fill","Προχωρημένο πρόβλημα κοπής: ανάπτυγμα κύβου 1-4-1 από φύλλο 1 m × 60 cm περιορισμένο και στις δύο διαστάσεις",{"kind":"paper_cut_cube_net","paperLenCm":100,"paperWidCm":60,"netCols":4,"netRows":3}],[3,"Επιλέξτε 6 κάρτες από τις αριθμητικές κάρτες «5, 6, 9, 1, 7, 3, 8» για να σχηματίσετε τον ΜΕΓΑΛΥΤΕΡΟ 6-ψήφιο αριθμό που ΔΙΑΙΡΕΙΤΑΙ ΜΕ ΤΟ 6: ______","987 516",[],"Άθροισμα και των 7 καρτών = 5 + 6 + 9 + 1 + 7 + 3 + 8 = 39 (πολλαπλάσιο του 3). Για να παραμείνει διαιρετός με το 3 αφού απορρίψουμε 1 κάρτα, πρέπει να απορρίψουμε ένα πολλαπλάσιο του 3 (3, 6 ή 9). Για να μεγιστοποιήσουμε τον αριθμό, απορρίπτουμε το μικρότερο, το «3», αφήνοντας 9, 8, 7, 6, 5, 1 (άθροισμα ψηφίων 36). Τοποθετούμε το μικρότερο άρτιο ψηφίο 6 στη θέση των μονάδων ώστε να διαιρείται με το 2, και διατάσσουμε τα υπόλοιπα σε φθίνουσα σειρά για να πάρουμε 987 516! | Οδηγία βαθμολόγησης: Επιβεβαιωμένο με εξαντλητικό έλεγχο μεταθέσεων ως το μοναδικό μέγιστο 987 516.","fill","Επιλογή 6 από 7 κάρτες για σχηματισμό του μεγαλύτερου 6-ψήφιου αριθμού που διαιρείται με το 6 (διαιρετός και με 2 και με 3)",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P6"][tid] = B["P6"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P6"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "el") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
