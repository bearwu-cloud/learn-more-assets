(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['el']=r.LM_MATH_BANKS_BY_LANG['el']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Μήκος ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">Πλάτος ανοίγματος ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">βάθος ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || 'Κέντρο', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Β</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Ποσότητα') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'Πρώτα υπολόγισε ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ', και μετά προσθέτουμε 1 μηδενικό (0) στο τέλος του γινομένου, παίρνοντας ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        'Κάθετη ανάλυση: ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ' · προσθέτοντας παίρνουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', συν ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ', έχουμε συνολικά ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        'Το 0 στις δεκάδες επί οποιονδήποτε αριθμό δίνει 0· θυμήσου να προσθέσεις το κρατούμενο από τις μονάδες: ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'Πρώτα υπολόγισε ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ', και μετά προσθέτουμε 2 μηδενικά (0) στο τέλος, παίρνοντας ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, 'Ποιος από τους παρακάτω αριθμούς είναι πιο κοντά στην εκτίμηση του « ' + a + ' × ' + b + ' »;',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', κατά προσέγγιση περίπου ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, 'Όταν υπολογίζουμε κάθετα το « ' + a + ' × ' + b + ' », πολλαπλασιάζουμε με το ψηφίο των δεκάδων του πολλαπλασιαστή « ' + tens + ' » τον αριθμό ' + a + '. Ποια πράξη υπολογίζουμε στην πραγματικότητα;',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        'Το ψηφίο των δεκάδων του πολλαπλασιαστή ' + tens + ' αντιπροσωπεύει ' + (tens * 10) + ', άρα το δεύτερο μερικό γινόμενο είναι ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'Έξυπνος υπολογισμός: ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'Πρώτα υπολόγισε ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', και μετά επί ' + pack[2] + ' για να πάρεις ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, 'Το σχολείο παρήγγειλε ' + q + ' σετ ' + item + ', και κάθε σετ κοστίζει ' + p + ' δολάρια. Πόσα δολάρια πρέπει να πληρώσουμε συνολικά;',
        tot + ' ευρώ', [(tot + p) + ' ευρώ', (tot - q) + ' ευρώ', (p + q) + ' ευρώ'],
        'Συνολικό κόστος = ' + p + ' × ' + q + ' = ' + tot + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, 'Στην αίθουσα εκδηλώσεων τοποθετήθηκαν ' + rows + ' σειρές καρέκλες, με ' + seats + ' καρέκλες σε κάθε σειρά. Πόσες καρέκλες έχει συνολικά η αίθουσα;',
        tot + ' αυτοκόλλητα', [(rows + seats) + ' αυτοκόλλητα', (tot + seats) + ' αυτοκόλλητα', (tot - rows) + ' αυτοκόλλητα'],
        'Σύνολο = ' + seats + ' × ' + rows + ' = ' + tot + ' αυτοκόλλητα.', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'Όταν πολλαπλασιάζουμε οποιονδήποτε «διψήφιο αριθμό» με έναν άλλον «διψήφιο αριθμό», πόσα ψηφία μπορεί να έχει το γινόμενο;',
        'Τριψήφιος ή τετραψήφιος αριθμός', ['Σίγουρα τριψήφιος αριθμός', 'Σίγουρα τετραψήφιος αριθμός', 'Διψήφιος ή τριψήφιος αριθμός'],
        'Ελάχιστο: 10 × 10 = 100 (τριψήφιος)· μέγιστο: 99 × 99 = 9801 (τετραψήφιος), άρα μπορεί να είναι μόνο τριψήφιος ή τετραψήφιος.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, 'Χρησιμοποιώντας τη μέθοδο ανάλυσης σε 4 κουτιά για τον υπολογισμό του ' + a + ' × ' + b + ', αναλύουμε το ' + a + ' σε (' + a1 + ' + ' + a2 + '), και το ' + b + ' σε (' + b1 + ' + ' + b2 + '). Ποιο είναι το συνολικό γινόμενο όταν προσθέσουμε τα 4 κουτιά;',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        'Τα 4 κουτιά είναι αντίστοιχα ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' (μην ξεχάσεις τα δύο χιαστί κουτιά!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3 ημέρες', '1000'],
        [50, 60, '3 ημέρες', '3000'],
        [125, 80, '4 αριθμοί', '10000'],
        [250, 40, '4 αριθμοί', '10000']
      ]);
      return H.mkQ(2, 'Στο γινόμενο της πράξης « ' + pack[0] + ' × ' + pack[1] + ' » πόσα «0» έχει συνολικά στο τέλος του; (Πρόσεξε: ο πολλαπλασιασμός μπορεί να δημιουργήσει επιπλέον 0!)',
        pack[2], ['1 νόμισμα', '2 νομίσματα', '5 αριθμοί'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', στο τέλος υπάρχουν συνολικά ' + pack[2] + ' 0 (μη μετράς μόνο τα αρχικά 0 των δύο παραγόντων!).',
        { mode: 'mc', trap: 'Επιπλέον μηδενικά στο τέλος από τον πολλαπλασιασμό παραγόντων' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' Κάθε μέρα εξασκείται να γράφει ' + perDay + ' λέξεις, και εξασκήθηκε συνεχόμενα για ' + weeks + ' εβδομάδες. Πόσες λέξεις έγραψε συνολικά;',
        tot + ' μήλα', [(perDay * weeks) + ' μήλα', (perDay * weeks * 5) + ' μήλα', (tot + perDay) + ' μήλα'],
        '1 εβδομάδα = 7 ημέρες, ' + weeks + ' εβδομάδες = ' + days + ' ημέρες· έγραψε συνολικά ' + perDay + ' × ' + days + ' = ' + tot + ' λέξεις.',
        { mode: 'fill', trap: 'Κρυφή ποσότητα (1 εβδομάδα = 7 ημέρες)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['τάρτα', 'ψωμί', 'μήλο', 'πορτοκάλι']);
      return H.mkQ(2, 'Ένα ' + snack + ' κοστίζει ' + price + ' €. Η θεία Ελένη αγόρασε «μιάμιση ντουζίνα». Πόσα € πρέπει να πληρώσει συνολικά;',
        ans + ' ευρώ', [(price * 12) + ' ευρώ', (price * 6) + ' ευρώ', (price * 15) + ' ευρώ'],
        '«Μιάμιση ντουζίνα» = 12 + 6 = 18 τεμάχια· συνολική τιμή = ' + price + ' × 18 = ' + ans + ' ευρώ.',
        { mode: 'fill', trap: 'Κρυφή ποσότητα (μιάμιση ντουζίνα = 18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'Το σπίτι του Νίκου απέχει από το σχολείο ' + dist + ' m, και κάθε μέρα πηγαίνει και γυρίζει με τα πόδια «μετ’ επιστροφής μία φορά». ' + days + ' σχολικές ημέρες πόσα μέτρα περπάτησε συνολικά;',
        ans + ' m', [(dist * days) + ' m', (ans + dist) + ' m', (dist * 4 * days) + ' m'],
        'Ημερήσια απόσταση μετ’ επιστροφής = ' + dist + ' × 2 = ' + (dist * 2) + ' m· ' + days + ' ημέρες περπάτησε συνολικά ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' m (μην ξεχάσεις να πολλαπλασιάσεις επί 2!).',
        { mode: 'fill', trap: 'Παράλειψη πολλαπλασιασμού επί 2 για τη διαδρομή μετ’ επιστροφής' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, 'Στο βιβλιοπωλείο κάθε εγκυκλοπαίδεια κοστίζει ' + pBook + ' € και κάθε σχολική τσάντα κοστίζει ' + pBag + ' €. Η βιβλιοθήκη αγόρασε μόνο ' + books + ' εγκυκλοπαίδειες. Πόσα € πρέπει να πληρώσει συνολικά;',
        ans + ' ευρώ', [(ans + pBag) + ' ευρώ', (books * pBag) + ' ευρώ', (books * (pBook + pBag)) + ' ευρώ'],
        'Η τιμή της σχολικής τσάντας είναι περιττή πληροφορία· συνολική τιμή = ' + pBook + ' × ' + books + ' = ' + ans + ' ευρώ.',
        { mode: 'fill', trap: 'Περισσευούμενη πληροφορία (παραπλανητικά δεδομένα)' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'Η Μαρία, όταν υπολόγιζε το « ' + a + ' × 12», μπέρδεψε κατά λάθος το 12 με το 21. Πόσο μεγαλύτερο ήταν το αποτέλεσμα που βρήκε από τη σωστή απάντηση;',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        'Υπολόγισε παραπάνω (21 - 12) = 9 φορές το ' + a + ', άρα βρήκε παραπάνω κατά ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: 'Λάθος ανάγνωση πολλαπλασιαστή και εύρεση διαφοράς' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Το εισιτήριο για το θεματικό πάρκο κοστίζει για κάθε ενήλικα ' + pAdult + ' € και για κάθε παιδί ' + pKid + ' €. 2 δάσκαλοι συνόδευσαν ' + name + ' και ' + friends + ' μαθητές σε επίσκεψη στο πάρκο. Πόσα € πρέπει να πληρώσουν όλοι μαζί για τα εισιτήρια;',
        tot + ' ευρώ', [(friends * pKid + adults * pAdult) + ' ευρώ', (kids * pKid) + ' ευρώ', ((kids + adults) * pKid) + ' ευρώ'],
        'Συνολικός αριθμός παιδιών = ' + name + ' (1 άτομο) + ' + friends + ' μαθητές = ' + kids + ' άτομα! Οριζόντια παράσταση: ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' ευρώ.',
        { mode: 'word', trap: 'Ο πρωταγωνιστής και N συμμαθητές (παράλειψη +1 για τον πρωταγωνιστή)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(Γρίφος σκέψης) Χρησιμοποιώντας τις κάρτες αριθμών « ' + pack[0] + ' » από μία φορά την καθεμία, φτιάχνουμε δύο διψήφιους αριθμούς για να τους πολλαπλασιάσουμε. Για να είναι το «γινόμενο μέγιστο», ποιο είναι αυτό το μέγιστο γινόμενο;',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        'Βάζουμε τα δύο μεγαλύτερα ψηφία στις δεκάδες· όσο πιο κοντά είναι οι δύο αριθμοί, τόσο μεγαλύτερο το γινόμενο: ' + bestExpr + ' = ' + best + ' (σύγκριση δύο ζευγών με ανταλλαγή μονάδων: ' + pack[2] + ' και ' + pack[3] + ', παίρνουμε το μεγαλύτερο ' + best + ')。',
        { mode: 'word', trap: 'Για το μέγιστο γινόμενο, η διαφορά των δύο αριθμών πρέπει να είναι ελάχιστη' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'Διαγράφουμε ένα 0 από το τέλος του διαιρετέου και του διαιρέτη ταυτόχρονα: ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ', άρα το πηλίκο είναι ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        'Χώρισε το ' + d + ' στρογγυλοποιείται στην πλησιέστερη δεκάδα για δοκιμή πηλίκου, έλεγχος ' + d + ' × ' + q + ' = ' + n + ', το πηλίκο είναι ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'Πρώτα διαιρούμε τα δύο πρώτα ψηφία διά ' + d + ' για να βρούμε τις δεκάδες του πηλίκου, και έπειτα κατεβάζουμε τις μονάδες για να συνεχίσουμε τη διαίρεση: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' = (γράψε το πηλίκο και το υπόλοιπο)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', υπόλοιπο = ' + n + ' − ' + (d * q) + ' = ' + r + ' (το υπόλοιπο πρέπει να είναι μικρότερο από τον διαιρέτη ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, 'Υπολόγισε: ' + n + ' ÷ ' + d + ' = (Προσοχή: αν οι μονάδες δεν διαιρούνται, βάζουμε 0 στο πηλίκο!)',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Αφού βρούμε στις δεκάδες ' + (q / 10) + ' , το υπόλοιπο στις μονάδες ' + r + ' είναι μικρότερο από τον διαιρέτη ' + d + ' , γι\' αυτό βάζουμε 0 στις μονάδες του πηλίκου και παίρνουμε ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, 'Χωρίς κάθετη διαίρεση, βρείτε πόσα ψηφία έχει το πηλίκο της « ' + n + ' ÷ ' + d + ' »;',
        'Μονοψήφιος αριθμός', ['Διψήφιος αριθμός', 'Τριψήφιος αριθμός', 'Τετραψήφιος αριθμός'],
        'Τα δύο πρώτα ψηφία του διαιρετέου ' + Math.floor(n / 10) + ' είναι μικρότερο από τον διαιρέτη ' + d + ' δεν φτάνουν για να δώσουν 1 στις δεκάδες, άρα το πηλίκο είναι μονοψήφιος αριθμός.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'Όταν υπολογίζουμε διαίρεση με διαιρέτη το « ' + d + ' », συχνά στρογγυλοποιούμε προς τα κάτω το ' + d + ' σε ' + (Math.floor(d / 10) * 10) + ' για να δοκιμάσουμε το πηλίκο. Αν το δοκιμαστικό πηλίκο επί τον διαιρέτη είναι μεγαλύτερο από τον διαιρετέο, πώς πρέπει να το διορθώσουμε;',
        'Μειώνουμε το αρχικό πηλίκο κατά 1', ['Αυξάνουμε το αρχικό πηλίκο κατά 1', 'Προσθέτουμε το υπόλοιπο στο πηλίκο', 'Υπολογίζουμε ξανά με στρογγυλοποίηση προς τα πάνω'],
        'Η στρογγυλοποίηση προς τα κάτω μικραίνει τον διαιρέτη, οπότε το αρχικό πηλίκο βγαίνει εύκολα μεγαλύτερο· αν το γινόμενο είναι πολύ μεγάλο, μειώνουμε το πηλίκο κατά 1.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'Ένας αριθμός διά ' + d + ', και το πηλίκο είναι ' + q + ', και το υπόλοιπο είναι ' + r + '. Ποιος είναι αυτός ο διαιρετέος;',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'Διαιρετέος = Διαιρέτης × Πηλίκο + Υπόλοιπο = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, 'Στην πράξη «□ ÷ ' + d + ' = 15 … ★», ποιο είναι το μεγαλύτερο δυνατό υπόλοιπο ★;',
        String(d - 1), [String(d), String(d + 1), '14'],
        'Το υπόλοιπο πρέπει να είναι μικρότερο από τον διαιρέτη, άρα μέγιστο υπόλοιπο = διαιρέτης - 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, 'Ένα εργοστάσιο παρήγαγε ' + tot + ' μπισκότα· κάθε ' + perBox + ' μπισκότα μπαίνουν σε ένα κουτί. Πόσα κουτιά γεμίζουν ακριβώς;',
        boxes + ' συσκευασίες', [(boxes + 1) + ' συσκευασίες', (boxes - 1) + ' συσκευασίες', (boxes + 10) + ' συσκευασίες'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' κουτιά.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'Ο κύριος Νίκος αγόρασε ' + qty + ' τεμάχια ' + item + ' και πλήρωσε συνολικά ' + tot + ' ευρώ. Πόσο κοστίζει κατά μέσο όρο κάθε ' + item + ' (σε ευρώ);',
        price + ' ευρώ', [(price + 2) + ' ευρώ', (price - 2) + ' ευρώ', (qty) + ' ευρώ'],
        'Τιμή μονάδας = ' + tot + ' ÷ ' + qty + ' = ' + price + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, 'Στη σχολική εκδρομή συμμετέχουν συνολικά ' + people + ' μαθητές και δάσκαλοι, και κάθε λεωφορείο χωράει το πολύ ' + cap + ' άτομα. Πόσα λεωφορεία χρειάζονται το λιγότερο;',
        need + ' ταξί', [full + ' ταξί', (need + 1) + ' ταξί', rem + ' ταξί'],
        people + ' ÷ ' + cap + ' = ' + full + ' (ταξί) … ' + rem + ' (άτομα)· τα υπόλοιπα ' + rem + ' άτομα χρειάζονται ακόμα 1 επιπλέον λεωφορείο (στρογγυλοποίηση προς τα πάνω), άρα χρειάζονται συνολικά ' + full + ' + 1 = ' + need + ' λεωφορεία.',
        { mode: 'fill', trap: 'Λογική υπολοίπου: στρογγυλοποίηση προς τα πάνω (ελάχιστη ανάγκη)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, 'Κάθε ' + item + ' κοστίζει ' + price + ' ευρώ, και ο προϋπολογισμός για τους αγώνες είναι ' + budget + ' ευρώ. Πόσα τεμάχια μπορούμε να αγοράσουμε το πολύ: ' + item + '?',
        q + ' τεμάχια', [(q + 1) + ' τεμάχια', rem + ' τεμάχια', (q - 1) + ' τεμάχια'],
        budget + ' ÷ ' + price + ' = ' + q + ' (τεμάχια) … ' + rem + ' (ευρώ)· τα ρέστα δεν φτάνουν για ένα επιπλέον τεμάχιο (περικοπή), άρα αγοράζουμε το πολύ ' + q + ' τεμάχια.',
        { mode: 'fill', trap: 'Λογική υπολοίπου: περικοπή (μέγιστο πλήθος αγοράς)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'Υπολογίστε με απλοποιημένο τρόπο το « ' + n + ' ÷ ' + d + ' ». Ποιο είναι το πηλίκο και ποιο το υπόλοιπο; (Προσοχή στο υπόλοιπο!)',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'Αν διαγράψουμε από ένα 0 στον διαιρετέο και στον διαιρέτη, το πηλίκο δεν αλλάζει (παραμένει ' + q + '), αλλά το υπόλοιπο μειώνεται 10 φορές και πρέπει να προσθέσουμε πίσω ένα 0, άρα το υπόλοιπο είναι ' + r + ' (όχι ' + (r / 10) + '!)。',
        { mode: 'mc', trap: 'Ξεχνάμε να προσθέσουμε το 0 στο υπόλοιπο μετά τη διαγραφή μηδενικών' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'Ένας φούρνος έψησε ' + tot + ' μπισκότα και κάθε ' + box + ' μπισκότα γεμίζουν ένα βάζο. Πόσα μπισκότα πρέπει να ψηθούν ακόμη το λιγότερο, ώστε να γεμίσουν ακέραια βάζα χωρίς περίσσευμα;',
        need + ' μπισκότα', [rem + ' μπισκότα', (full + 1) + ' μπισκότα', (box + rem) + ' μπισκότα'],
        tot + ' ÷ ' + box + ' = ' + full + ' (βάζα) … ' + rem + ' (μπισκότα)· στο τελευταίο βάζο λείπουν ακόμη ' + box + ' − ' + rem + ' = ' + need + ' μπισκότα.',
        { mode: 'fill', trap: 'Συμπλήρωση υπολοίπου (διαιρέτης μείον υπόλοιπο)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, 'Για να έχει η διαίρεση «□ ' + mid + '8 ÷ ' + d + ' » πηλίκο 【διψήφιο αριθμό】, ποιο είναι το μικρότερο ψηφίο που πρέπει να μπει στο κουτάκι □;',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        'Για να είναι το πηλίκο διψήφιο, τα δύο πρώτα ψηφία «□ ' + mid + ' » πρέπει να είναι μεγαλύτερα ή ίσα με ' + d + '. Αν βάλουμε ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' δεν φτάνει για τη διαίρεση, άρα το μικρότερο είναι ' + minDigit + '!',
        { mode: 'fill', trap: 'Παράλειψη σύγκρισης μονάδων στο όριο ψηφίων του πηλίκου' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, 'Στη σχολική βιβλιοθήκη υπάρχουν ' + a + ' βιβλία ιστοριών, που είναι ακριβώς ' + k + ' φορές όσα τα βιβλία αναφοράς. Πόσα βιβλία αναφοράς υπάρχουν;',
        b + ' βιβλία', [(a * k) + ' βιβλία', (a - k) + ' βιβλία', (b + 2) + ' βιβλία'],
        'Τα βιβλία ιστοριών είναι ' + k + ' φορές όσα τα βιβλία αναφοράς· για να βρούμε τα λιγότερα βιβλία αναφοράς χρησιμοποιούμε διαίρεση: ' + a + ' ÷ ' + k + ' = ' + b + ' βιβλία.',
        { mode: 'fill', trap: 'Λάθος πολλαπλασιασμός σε αντίστροφο πρόβλημα πολλαπλασίου' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένα αγρόκτημα μάζεψε ' + tot + ' πορτοκάλια, ανά ' + perBox + ' πορτοκάλια σε κάθε κιβώτιο (κάθε κιβώτιο πωλείται ' + pBox + ' ευρώ), ενώ τα πορτοκάλια που περισσεύουν πωλούνται χύμα (κάθε ένα πωλείται ' + pOne + ' ευρώ). Πόσα ευρώ εισέπραξε συνολικά αν τα πούλησε όλα;',
        rev + ' ευρώ', [(boxes * pBox) + ' ευρώ', ((boxes + 1) * pBox) + ' ευρώ', (tot * pOne) + ' ευρώ'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (κιβώτια) … ' + rem + ' (τεμάχια)· συνολικά έσοδα = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' ευρώ.',
        { mode: 'word', trap: 'Αναδιανομή υπολοίπου για υπολογισμό συνολικών εσόδων' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Το σούπερ μάρκετ Α πουλά ' + n1 + ' κουτιά γάλα προς ' + tot1 + ' ευρώ συνολικά, ενώ το σούπερ μάρκετ Β πουλά ' + n2 + ' κουτιά του ίδιου γάλακτος προς ' + tot2 + ' ευρώ συνολικά. Ποιο σούπερ μάρκετ είναι φθηνότερο κατά μέσο όρο ανά κουτί και κατά πόσα ευρώ;',
        'Σούπερ μάρκετ Β, φθηνότερο κατά 2 ευρώ ανά κουτί', ['Σούπερ μάρκετ Α, φθηνότερο κατά 2 ευρώ ανά κουτί', 'Σούπερ μάρκετ Β, φθηνότερο κατά 4 ευρώ ανά κουτί', 'Ίδια τιμή και στα δύο'],
        'Σούπερ μάρκετ Α ανά κουτί = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' ευρώ· σούπερ μάρκετ Β ανά κουτί = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' ευρώ· το σούπερ μάρκετ Β είναι φθηνότερο ανά κουτί κατά ' + p1 + ' − ' + p2 + ' = 2 ευρώ.',
        { mode: 'word', trap: 'Σύγκριση τιμής μονάδας αντί για συνολική τιμή' });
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
      return H.mkQ(1, n + ' : ποιο είναι το ' + k + ' ο πολλαπλάσιό του;',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        'Το ' + k + ' ο πολλαπλάσιο = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, 'Γράψτε για το ' + pack[0] + ' «όλους τους διαιρέτες» του (βαθμολογείται μόνο αν είναι όλοι σωστοί):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Χρησιμοποιήστε ζευγάρια (μέθοδος ουράνιου τόξου) για να βρείτε όλους τους αριθμούς που διαιρούν ακριβώς το ' + pack[0] + ' , χωρίς να ξεχάσετε το 1 και τον ίδιο τον αριθμό: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, 'Ο αριθμός ' + n + ' πόσους διαφορετικούς διαιρέτες έχει;',
        fs.length + ' μήλα', [(fs.length - 1) + ' μήλα', (fs.length + 1) + ' μήλα', (fs.length - 2) + ' μήλα'],
        n + ' : όλοι οι διαιρέτες του είναι ' + fs.join(', ') + ', άρα συνολικά ' + fs.length + ' μήλα.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, 'Ποιος από τους παρακάτω αριθμούς είναι του ' + n + ' πολλαπλάσιο;',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ', χωρίς υπόλοιπο, άρα ' + good + ' είναι ' + n + ' πολλαπλάσιο.', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, 'Ποιος από τους παρακάτω αριθμούς είναι του ' + n + ' διαιρέτης;',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (διαιρείται ακριβώς), άρα ' + good + ' είναι ' + n + ' διαιρέτης.', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, 'Για τον αριθμό ' + n + ' , ποιος είναι ο «μεγαλύτερος διαιρέτης» και ποιο το «μικρότερο πολλαπλάσιο»;',
        'Και οι τρεις είναι ' + n, ['1 και ' + n, n + ' και ' + (2 * n), '1 και ' + (2 * n)],
        'Ο μικρότερος διαιρέτης κάθε θετικού ακεραίου είναι το 1 και ο μεγαλύτερος διαιρέτης είναι ο εαυτός του (' + n + ')· το μικρότερο πολλαπλάσιο είναι επίσης ο εαυτός του (' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, 'Επειδή ' + a + ' × ' + b + ' = ' + prod + ', ποια από τις παρακάτω προτάσεις είναι «σωστή»;',
        prod + ' είναι ' + a + ' πολλαπλάσιο, ' + a + ' είναι ' + prod + ' διαιρέτης',
        [a + ' είναι ' + prod + ' πολλαπλάσιο, ' + prod + ' είναι ' + a + ' διαιρέτης',
         prod + ' είναι ' + a + ' και ' + b + ' διαιρέτης',
         a + ' είναι ' + b + ' πολλαπλάσιο'],
        'Θυμήσου τον κανόνα: «Ο μεγαλύτερος αριθμός είναι πολλαπλάσιο του μικρότερου, και ο μικρότερος είναι διαιρέτης του μεγαλύτερου».', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, 'Ποιος από τους παρακάτω αριθμούς είναι πολλαπλάσιο του 2 (άρτιος αριθμός);',
        String(even), [String(odd1), String(odd2), String(odd3)],
        'Οι αριθμοί που λήγουν σε 0, 2, 4, 6 ή 8 είναι όλοι πολλαπλάσια του 2· μόνο το ' + even + ' ταιριάζει.', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, 'Ποιος από τους παρακάτω αριθμούς «διαιρείται ακριβώς διά 5»;',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        'Οι αριθμοί που έχουν 0 ή 5 στις μονάδες είναι όλοι πολλαπλάσια του 5, ' + good + ' ταιριάζει.', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'Χωρίς διαίρεση, χρησιμοποιήστε το άθροισμα των ψηφίων για να βρείτε ποιος από τους παρακάτω αριθμούς είναι «πολλαπλάσιο του 3»:',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        'Αν το άθροισμα των ψηφίων διαιρείται ακριβώς διά 3, ο αριθμός είναι πολλαπλάσιο του 3: ' + good + ' : το άθροισμα των ψηφίων του διαιρείται ακριβώς διά 3.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, 'Από το 1 έως το ' + limit + ' , πόσοι αριθμοί είναι του ' + n + ' πολλαπλάσιο;',
        cnt + ' μήλα', [(cnt - 1) + ' μήλα', (cnt + 1) + ' μήλα', (cnt + 2) + ' μήλα'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ', άρα υπάρχουν συνολικά ' + cnt + ' μήλα.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, 'Χώρισε το ' + n + ' όμοιες τετράγωνες καρτέλες ενωμένες χωρίς κενά για να σχηματίσουν ένα ορθογώνιο (χωρίς να μετράμε τις περιστροφές, π.χ. το 2×6 και το 6×2 θεωρούνται ίδιος τρόπος), πόσοι διαφορετικοί τρόποι υπάρχουν;',
        pairs + ' τρόποι', [(pairs * 2) + ' τρόποι', (pairs + 1) + ' τρόποι', (pairs - 1) + ' τρόποι'],
        'Ο αριθμός των τρόπων ισούται με τα ζευγάρια διαιρετών του ' + n + ' (συνολικά ' + getFactors(n).length + ' διαιρέτες, που σχηματίζουν ' + pairs + ' ζευγάρια), δηλαδή ' + pairs + ' τρόπους.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'Ένας μυστικός αριθμός είναι ταυτόχρονα διαιρέτης του ' + k + ' και πολλαπλάσιο του ' + k + ' . Ποιος είναι αυτός ο μυστικός αριθμός;',
        String(k), ['1', String(2 * k), String(k * k)],
        'Ο μεγαλύτερος διαιρέτης και το μικρότερο πολλαπλάσιο ενός αριθμού είναι ο ίδιος ο αριθμός, άρα ο μόνος αριθμός που ικανοποιεί και τα δύο είναι το ' + k + '!',
        { mode: 'fill', trap: 'Ο μεγαλύτερος διαιρέτης ισούται με το μικρότερο πολλαπλάσιο' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, 'Για τον αριθμό ' + n + ' πόσους διαφορετικούς διαιρέτες έχει; (Προσοχή στο επαναλαμβανόμενο ζευγάρι ' + s + ' × ' + s + '!)',
        fs.length + ' μήλα', [(fs.length + 1) + ' μήλα', (fs.length - 1) + ' μήλα', (fs.length + 2) + ' μήλα'],
        n + ' : οι διαιρέτες του είναι: ' + fs.join(', ') + '. Επειδή το ' + s + ' × ' + s + ' = ' + n + '，' + s + ' μετριέται μόνο μία φορά, υπάρχουν συνολικά περιττός αριθμός (' + fs.length + ' ) διαιρέτες!',
        { mode: 'fill', trap: 'Στα τέλεια τετράγωνα ο επαναλαμβανόμενος διαιρέτης μετριέται μία φορά' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, 'Ποιος είναι ο «μικρότερος ' + (ask3 ? 'Τετ' : 'διψήφιος') + ' αριθμός» που είναι ταυτόχρονα πολλαπλάσιο του 2, του 3 και του 5;',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        'Εφόσον είναι πολλαπλάσιο του 2 και του 5, οι μονάδες του είναι οπωσδήποτε 0· πρέπει επίσης να διαιρείται ακριβώς διά 3, άρα είναι πολλαπλάσιο του 30, και ο μικρότερος ' + (ask3 ? 'Ο τριψήφιος αριθμός είναι 120' : 'Ο διψήφιος αριθμός είναι 30') + '。',
        { mode: 'fill', trap: 'Το κοινό πολλαπλάσιο των 2, 3 και 5 λήγει πάντα σε 0' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'σε ' + lo + ' έως ' + hi + ' , ποιο είναι το άθροισμα όλων των πολλαπλασίων του ' + n + ' ;',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'Τα πολλαπλάσια που ικανοποιούν τη συνθήκη είναι: ' + list.join(', ') + ', άθροισμα = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: 'Παράλειψη άκρων στο διάστημα ή λάθος απάντηση με το πλήθος' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, 'Σχετικά με το πλήθος των διαιρετών του αριθμού «1», ποια από τις παρακάτω προτάσεις είναι «σωστή»;',
        'Το 1 έχει μόνο 1 διαιρέτη (τον ίδιο τον εαυτό του)', ['Το 1 έχει 2 διαιρέτες', 'Το 1 δεν έχει κανέναν διαιρέτη', 'Το 1 δεν είναι διαιρέτης άλλων ακέραιων αριθμών'],
        'Το 1 έχει μόνο 1 διαιρέτη· επιπλέον, το 1 είναι ο μικρότερος διαιρέτης όλων των θετικών ακεραίων.', { mode: 'mc', trap: 'Λανθασμένη αντίληψη ότι όλοι οι αριθμοί έχουν τουλάχιστον 2 διαιρέτες' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, 'Γράψτε όλους τους αριθμούς που «είναι ' + pack[0] + ' και πολλαπλάσιο του ' + pack[1] + ' (πολλαπλάσια)» (μόνο αν είναι όλοι σωστοί):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Βρείτε πρώτα του ' + pack[0] + ' τους διαιρέτες και μετά ξεχωρίστε όσους διαιρούνται από το ' + pack[1] + ' ακριβώς: ' + pack[2] + ' (μην παραλείψετε το ίδιο το ' + pack[1] + ' και ' + pack[0] + ' !).',
        { mode: 'mc', trap: 'Επιλογή με διπλή συνθήκη (συμπεριλαμβανομένων των άκρων)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(Ερώτηση σκέψης) Ο τριψήφιος αριθμός « ' + d1 + '□' + d2 + ' » είναι πολλαπλάσιο του 3. Ποιο είναι το «μεγαλύτερο» ψηφίο που μπορεί να μπει στο τετραγωνάκι □; Πόσα ψηφία μπορούν να μπουν συνολικά;',
        'Μεγαλύτερο: ' + maxX + ', άρα συνολικά ' + cands.length + ' μήλα',
        ['Μεγαλύτερο: ' + (maxX - 3) + ', άρα συνολικά ' + (cands.length - 1) + ' μήλα', 'Μεγαλύτερο το 9, συνολικά 3', 'Μεγαλύτερο: ' + maxX + ', άρα συνολικά ' + (cands.length - 1) + ' μήλα'],
        'Άθροισμα ψηφίων = ' + d1 + ' + ' + d2 + ' + □ πρέπει να είναι πολλαπλάσιο του 3, άρα μπαίνουν τα ' + cands.join(', ') + ', μεγαλύτερο το ' + maxX + ', άρα συνολικά ' + cands.length + ' ψηφία (προσοχή: το 0 μπορεί να μπει στις δεκάδες!).',
        { mode: 'mc', trap: 'Παράλειψη του 0 στο τετραγωνάκι των δεκάδων' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(Πρόβλημα) Στο μάθημα της γυμναστικής υπάρχουν ' + tot + ' μαθητές. Ο δάσκαλος θέλει να τους χωρίσει σε ίσες ομάδες, με κάθε ομάδα να έχει από 4 έως 10 μαθητές (συμπεριλαμβανομένων των 4 και 10), χωρίς να περισσέψει κανείς. Με πόσους διαφορετικούς τρόπους μπορεί να γίνει αυτό;',
        valid.length + ' τρόποι', [(valid.length + 1) + ' τρόποι', (valid.length - 1) + ' τρόποι', getFactors(tot).length + ' τρόποι'],
        'Ο αριθμός ανά ομάδα διαιρεί ακριβώς το ' + tot + ' · οι διαιρέτες μεταξύ 4 και 10 είναι: ' + valid.join(', ') + ', άρα υπάρχουν συνολικά ' + valid.length + ' τρόποι χωρισμού.',
        { mode: 'word', trap: 'Πρόβλημα ομαδοποίησης με διαιρέτες σε περιορισμένο διάστημα' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, 'Βρείτε για τους αριθμούς ' + pack[0] + ' και ' + pack[1] + ' τον μέγιστο κοινό διαιρέτη (ΜΚΔ):',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' και ' + pack[1] + ' — ο μεγαλύτερος από τους κοινούς διαιρέτες είναι το ' + h + ' (μην υπολογίσετε κατά λάθος το ΕΚΠ!).', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, 'Βρείτε για τους αριθμούς ' + pack[0] + ' και ' + pack[1] + ' το ελάχιστο κοινό πολλαπλάσιο (ΕΚΠ):',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' και ' + pack[1] + ' — το πρώτο κοινό πολλαπλάσιο είναι το ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, 'Γράψτε για το ' + pack[0] + ' και ' + pack[1] + ' «όλους τους κοινούς διαιρέτες» (μόνο αν είναι όλοι σωστοί):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Βρείτε πρώτα τον ΜΚΔ και έπειτα γράψτε όλους τους διαιρέτες του ΜΚΔ, που είναι όλοι οι κοινοί διαιρέτες: ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, 'Γράψτε για το ' + pack[0] + ' και ' + pack[1] + ' «τα τρία πρώτα κοινά πολλαπλάσια» (μόνο αν είναι όλοι σωστοί):',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'Όλα τα κοινά πολλαπλάσια είναι πολλαπλάσια του ΕΚΠ (' + l + '): ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'Δίνεται ότι ' + bg + ' είναι ' + sm + ' πολλαπλάσιο, τότε για τους αριθμούς ' + sm + ' και ' + bg + ' ποιοι είναι αντίστοιχα ο ΜΚΔ και το ΕΚΠ;',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        'Όταν ο μεγαλύτερος αριθμός είναι πολλαπλάσιο του μικρότερου: ο μικρότερος είναι ο ΜΚΔ (' + sm + '), και ο μεγαλύτερος είναι το ΕΚΠ (' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' και ' + pack[1] + ' ποιοι είναι αντίστοιχα ο ΜΚΔ και το ΕΚΠ;',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' και ' + pack[1] + ' δεν έχουν κοινό διαιρέτη μεγαλύτερο του 1 (πρώτοι μεταξύ τους), άρα ΜΚΔ = 1 και ΕΚΠ = γινόμενο των δύο αριθμών = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, 'Από το 1 έως το 100, για τους ' + pack[0] + ' και ' + pack[1] + ' ποιο είναι το μεγαλύτερο κοινό πολλαπλάσιο;',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', μεγαλύτερο κοινό πολλαπλάσιο = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, 'Το ελάχιστο κοινό πολλαπλάσιο (ΕΚΠ) δύο αριθμών είναι ' + l + ' · ποιο είναι το ' + k + ' ο κοινό πολλαπλάσιο αυτών των δύο αριθμών;',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        'Το ' + k + ' ο κοινό πολλαπλάσιο = ΕΚΠ × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'Ο μέγιστος κοινός διαιρέτης (ΜΚΔ) των αριθμών Α και Β είναι ' + h + '. Πόσους κοινούς διαιρέτες έχουν συνολικά οι αριθμοί Α και Β;',
        fs.length + ' μήλα', [(fs.length - 1) + ' μήλα', (fs.length + 1) + ' μήλα', '1 νόμισμα'],
        'Όλοι οι κοινοί διαιρέτες των δύο αριθμών είναι οι διαιρέτες του ΜΚΔ (' + h + '): ' + fs.join(', ') + ', συνολικά ' + fs.length + ' μήλα.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'Το λεωφορείο Α αναχωρεί κάθε ' + pack[0] + ' λεπτά και το λεωφορείο Β αναχωρεί κάθε ' + pack[1] + ' λεπτά. Τα δύο λεωφορεία αναχωρούν ταυτόχρονα στις 8:00 π.μ.· μετά από πόσα λεπτά το νωρίτερο θα αναχωρήσουν ξανά ταυτόχρονα;',
        pack[2] + ' λεπτά', [H.gcd(pack[0], pack[1]) + ' λεπτά', (pack[0] + pack[1]) + ' λεπτά', (pack[2] * 2) + ' λεπτά'],
        'Για να βρούμε πότε θα αναχωρήσουν ξανά ταυτόχρονα, βρίσκουμε το ΕΚΠ(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' λεπτά.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, 'Έχουμε δύο κορδέλες, κόκκινη και μπλε, με μήκος ' + pack[0] + ' cm και ' + pack[1] + ' cm αντίστοιχα. Θέλουμε να τις κόψουμε σε ίσα κομμάτια χωρίς να περισσέψει τίποτα. Ποιο μπορεί να είναι το μεγαλύτερο μήκος κάθε κομματιού σε cm;',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        'Για να βρούμε το μεγαλύτερο μήκος κάθε κομματιού, βρίσκουμε τον ΜΚΔ(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'Για οποιουσδήποτε δύο θετικούς ακέραιους αριθμούς, ποιο από τα παρακάτω ισχύει πάντα;',
        'Ο μικρότερος κοινός διαιρέτης είναι πάντα το 1 και δεν υπάρχει μεγαλύτερο κοινό πολλαπλάσιο',
        ['Το μεγαλύτερο κοινό πολλαπλάσιο είναι πάντα το γινόμενο των δύο αριθμών', 'Το ελάχιστο κοινό πολλαπλάσιο είναι πάντα μικρότερο από τον μέγιστο κοινό διαιρέτη', 'Οι δύο αριθμοί δεν έχουν ποτέ κοινό διαιρέτη το 1'],
        'Το 1 είναι διαιρέτης κάθε αριθμού, άρα ο μικρότερος κοινός διαιρέτης είναι πάντα το 1· τα πολλαπλάσια συνεχίζονται επ\' άπειρον, οπότε δεν υπάρχει μεγαλύτερο κοινό πολλαπλάσιο.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, 'Κόβουμε δύο ξύλινες βέργες με μήκος ' + pack[0] + ' cm και ' + pack[1] + ' cm αντίστοιχα σε ίσα κομμάτια με το μεγαλύτερο δυνατό μήκος (χωρίς περίσσευμα). «Πόσα κομμάτια μπορούμε να κόψουμε συνολικά;» (Προσοχή: ρωτάει το πλήθος των κομματιών!)',
        seg + ' κομμάτια', [pack[2] + ' κομμάτια', (pack[0] / pack[2]) + ' κομμάτια', (pack[1] / pack[2]) + ' κομμάτια'],
        'Μέγιστο μήκος κομματιού = ΜΚΔ(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm· συνολικό πλήθος κομματιών = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' κομμάτια (μην απαντάτε μόνο τον ΜΚΔ!).',
        { mode: 'fill', trap: 'Συχνό λάθος σε πρόβλημα ΜΚΔ: απάντηση με το μήκος κάθε κομματιού αντί για το σύνολο των κομματιών' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, 'Το ρολόι Α χτυπάει κάθε ' + pack[0] + ' λεπτά και το ρολόι Β κάθε ' + pack[1] + ' λεπτά. Τα δύο ρολόγια χτυπούν ταυτόχρονα στις 8:00 π.μ.· ποια ώρα θα χτυπήσουν ξανά ταυτόχρονα;',
        'πρωί ' + pack[3], ['8: ' + (pack[0] + pack[1]), '8: ' + pack[1], '10:00 π.μ.'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' λεπτά· στις 8:00 π.μ. συν ' + pack[2] + ' λεπτά = ' + pack[3] + '。',
        { mode: 'mc', trap: 'Μετατροπή ΕΚΠ σε ώρα ρολογιού' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, 'Με ορθογώνια αυτοκόλλητα μήκους ' + pack[1] + ' cm και πλάτος ' + pack[0] + ' cm χωρίς επικαλύψεις για να σχηματίσουμε το μικρότερο δυνατό τετράγωνο, πόσα τέτοια αυτοκόλλητα χρειαζόμαστε το λιγότερο;',
        blocks + ' αυτοκόλλητα', [side + ' αυτοκόλλητα', ((side / pack[0]) + (side / pack[1])) + ' αυτοκόλλητα', (blocks * 2) + ' αυτοκόλλητα'],
        'Μικρότερη πλευρά τετραγώνου = ΕΚΠ(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm· κατά μήκος χρειάζονται ' + (side / pack[1]) + ' αυτοκόλλητα, κατά πλάτος ' + (side / pack[0]) + ' αυτοκόλλητα, άρα συνολικά ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' αυτοκόλλητα (όχι απευθείας το μήκος πλευράς ' + side + '!)。',
        { mode: 'fill', trap: 'Πρόβλημα ΕΚΠ με τετράγωνο: παράλειψη πολλαπλασιασμού του πλήθους κατά μήκος και πλάτος' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, 'Ο δάσκαλος μοιράζει εξίσου ' + pack[0] + ' καραμέλες και ' + pack[1] + ' μπισκότα στον μεγαλύτερο δυνατό αριθμό παιδιών, χωρίς να περισσέψει τίποτα. Πόσες καραμέλες και μπισκότα μαζί παίρνει κάθε παιδί;',
        each + ' τεμάχια', [kids + ' τεμάχια', (pack[0] / kids) + ' τεμάχια', (pack[1] / kids) + ' τεμάχια'],
        'Μέγιστος αριθμός παιδιών = ΜΚΔ(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' παιδιά· κάθε παιδί παίρνει ' + (pack[0] / kids) + ' καραμέλες + ' + (pack[1] / kids) + ' μπισκότα = ' + each + ' τεμάχια.',
        { mode: 'fill', trap: 'Ζητείται το σύνολο τεμαχίων ανά παιδί και όχι ο αριθμός των παιδιών' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'Μια σακούλα έχει πάνω από 10 βόλους. Όταν τους μοιράσουμε εξίσου είτε σε ' + pack[0] + ' παιδιά είτε σε ' + pack[1] + ' παιδιά, «περισσεύει πάντα 1 βόλος». Πόσους βόλους έχει το λιγότερο η σακούλα;',
        ans + ' κουκκίδες', [pack[2] + ' κουκκίδες', (pack[2] - 1) + ' κουκκίδες', (pack[0] * pack[1] + 1) + ' κουκκίδες'],
        'Βρίσκουμε πρώτα το ΕΚΠ(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' και προσθέτουμε τον 1 βόλο που περισσεύει, οπότε έχουμε ' + ans + ' κουκκίδες.',
        { mode: 'fill', trap: 'Πρόβλημα κοινού υπολοίπου: ΕΚΠ + υπόλοιπο' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'Ο αριθμός Α είναι ' + pack[0] + ', ο μέγιστος κοινός διαιρέτης των Α και Β είναι ' + pack[2] + ' και το ελάχιστο κοινό πολλαπλάσιό τους είναι ' + pack[3] + '. Ποιος είναι ο αριθμός Β;',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        'Χρησιμοποιούμε την ιδιότητα «Α × Β = ΜΚΔ × ΕΚΠ»: Β = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: 'Εύρεση άγνωστου αριθμού (γινόμενο δύο αριθμών = ΜΚΔ × ΕΚΠ)' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(Πρόβλημα) Ο Γιώργος πηγαίνει στη βιβλιοθήκη κάθε ' + pack[0] + ' ημέρες και η Μαρία πηγαίνει στη βιβλιοθήκη κάθε ' + pack[1] + ' ημέρες. Στις ' + startDay + ' Μαΐου πήγαν μαζί στη βιβλιοθήκη· ποια ημερομηνία του Μαΐου θα συναντηθούν ξανά στη βιβλιοθήκη;',
        'Στις ' + nextDay + ' του μήνα', ['Στις ' + pack[2] + ' του μήνα', 'Στις ' + (startDay + pack[0] + pack[1]) + ' του μήνα', 'Στις ' + (nextDay - 1) + ' του μήνα'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' ημέρες· από τις ' + startDay + ' Μαΐου προσθέτουμε ' + pack[2] + ' ημέρες = ' + nextDay + ' Μαΐου (μην απαντάτε απευθείας ' + pack[2] + ' Μαΐου ξεχνώντας την αρχική ημερομηνία ' + startDay + '!)。',
        { mode: 'word', trap: 'Υπολογισμός ημερομηνίας: παράλειψη πρόσθεσης της αρχικής ημέρας' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(Πρόβλημα) Κόβουμε ένα ορθογώνιο χαρτόνι μήκους ' + pack[0] + ' cm και πλάτος ' + pack[1] + ' cm σε ίσα τετράγωνα με το μεγαλύτερο δυνατό εμβαδόν, χωρίς να περισσέψει χαρτί. Πόσα τετράγωνα μπορούμε να κόψουμε συνολικά;',
        cnt + ' αυτοκόλλητα', [side + ' αυτοκόλλητα', ((pack[0] / side) + (pack[1] / side)) + ' αυτοκόλλητα', (cnt * 2) + ' αυτοκόλλητα'],
        'Μέγιστη πλευρά τετραγώνου = ΜΚΔ(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm· κατά μήκος κόβουμε ' + (pack[0] / side) + ' τετράγωνα, κατά πλάτος ' + (pack[1] / side) + ' τετράγωνα, συνολικά ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' αυτοκόλλητα.',
        { mode: 'word', trap: 'Κοπή ορθογωνίου στα μεγαλύτερα τετράγωνα (ΜΚΔ και έπειτα πλήθος)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'Πρώτα πολλαπλασιασμός και διαίρεση, μετά πρόσθεση και αφαίρεση: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'Υπολογίζουμε πρώτα τη διαίρεση ' + b + ' ÷ ' + d + ' = ' + q + ' και μετά ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, 'Υπολογίστε: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Υπολογίζουμε πρώτα μέσα στην παρένθεση: ' + a + ' + ' + b + ' = ' + (a + b) + ', και μετά επί ' + c + ' για να πάρεις ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, 'Υπολογίστε: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        'Υπολογίζουμε πρώτα μέσα στην παρένθεση: ' + a + ' − ' + b + ' = ' + (a - b) + ' και μετά διαιρούμε διά ' + d + ' για να πάρεις ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Υπολογίζουμε πρώτα τους δύο πολλαπλασιασμούς: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'Σύμφωνα με την επιμεριστική ιδιότητα του πολλαπλασιασμού, η παράσταση (' + a + ' + ' + b + ') × ' + c + ' ισούται με ποια από τις παρακάτω παραστάσεις;',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        'Επιμεριστική ιδιότητα: κάθε όρος μέσα στην παρένθεση πολλαπλασιάζεται ξεχωριστά επί ' + c + ', δηλαδή ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'Έξυπνος υπολογισμός με την επιμεριστική ιδιότητα του πολλαπλασιασμού: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        'Βγάζουμε κοινό παράγοντα το ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'Έξυπνος υπολογισμός με την επιμεριστική ιδιότητα του πολλαπλασιασμού: ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        'Βγάζουμε κοινό παράγοντα το ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'Υπολόγισε έξυπνα με την επιμεριστική ιδιότητα του πολλαπλασιασμού: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        'Χώρισε το ' + k + ' αναλύεται σε (100 + ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'Υπολόγισε έξυπνα με την επιμεριστική ιδιότητα του πολλαπλασιασμού: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        'Χώρισε το ' + k + ' γράφεται ως (100 - ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'Έξυπνος υπολογισμός: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Η διαδοχική αφαίρεση δύο αριθμών ισούται με την αφαίρεση του αθροίσματός τους: ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' Αγόρασε ' + qty + ' σετ γραφικής ύλης. Κάθε σετ περιλαμβάνει ένα τετράδιο των ' + p1 + ' ευρώ και ένα στυλό των ' + p2 + ' ευρώ. Πόσα ευρώ πρέπει να πληρώσει συνολικά; (Γράψε την παράσταση με παρενθέσεις)',
        tot + ' ευρώ', [(p1 + p2 * qty) + ' ευρώ', (p1 * qty + p2) + ' ευρώ', (tot + p2) + ' ευρώ'],
        'Οριζόντια παράσταση: (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'Έξυπνος υπολογισμός: ' + a + ' × 99 + ' + a + ' = (πρόσεξε ότι το ' + a + ' ισούται με ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: 'Κρυμμένος όρος ×1 στην επιμεριστική ιδιότητα' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' ÷ ' + b + ' × ' + c + ' = (Πρόσεξε: ο πολλαπλασιασμός και η διαίρεση γίνονται από αριστερά προς τα δεξιά!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'Ο πολλαπλασιασμός και η διαίρεση έχουν την ίδια προτεραιότητα και γίνονται από αριστερά προς τα δεξιά: ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', και μετά επί ' + c + ' για να πάρεις ' + ans + ' (δεν πολλαπλασιάζουμε πρώτα πριν διαιρέσουμε!).',
        { mode: 'fill', trap: 'Λάθος προτεραιότητα σε πολλαπλασιασμό και διαίρεση (πράξη από δεξιά)' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'Η πρόσθεση και η αφαίρεση γίνονται από αριστερά προς τα δεξιά: ' + a + ' − ' + b + ' = ' + (a - b) + ', και προσθέτουμε ' + c + ' για να πάρεις ' + ans + ' (μην βάλεις κατά λάθος το + ' + c + ' μέσα σε παρένθεση με πλην ώστε να γίνει αφαίρεση!).',
        { mode: 'fill', trap: 'Λάθος θεώρηση του a - b + c ως a - (b + c)' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, 'Σε ποια από τις παρακάτω ισότητες τα δύο μέλη «δεν είναι ίσα»; (Πρόσεξε: ο διαιρέτης δεν διασπάται στη διαίρεση!)',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12, αλλά 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50, που δεν είναι καθόλου ίσα!',
        { mode: 'mc', trap: 'Λανθασμένη χρήση επιμεριστικής ιδιότητας στον διαιρέτη' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'Υπολόγισε έξυπνα με την ιδιότητα της διαδοχικής διαίρεσης: ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        'Η διαδοχική διαίρεση με δύο αριθμούς ισούται με διαίρεση με το γινόμενό τους: ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: 'Λάθος αφαίρεση διαιρετών ή εκτέλεση της δεύτερης διαίρεσης πρώτα' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'Ο Γιώργος είχε αρχικά ' + tot + ' ευρώ. Ξόδεψε για βιβλία ' + spent + ' ευρώ και μοίρασε τα υπόλοιπα χρήματα εξίσου σε ' + days + ' ημέρες ως χαρτζιλίκι. Ποια παράσταση βρίσκει σωστά το ημερήσιο χαρτζιλίκι;',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        'Πρέπει πρώτα να βρούμε το υπόλοιπο (με παρενθέσεις στην αφαίρεση) και μετά να διαιρέσουμε με το ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: 'Παράλειψη παρενθέσεων στη συνδυασμένη παράσταση' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(Πρόβλημα με παράσταση· υποχρεωτική χρήση παρενθέσεων) ' + name + ' Είχε μαζί του 200 ευρώ, αγόρασε μαρκαδόρους των ' + q + ' κουτιά μπισκότα που κοστίζουν ' + p + ' ευρώ και μοίρασε τα υπόλοιπα χρήματα εξίσου στις 2 αδελφούλες του. Πόσα ευρώ πήρε η καθεμία;',
        each + ' ευρώ', [rem + ' ευρώ', (paid - p * q / 2) + ' ευρώ', (each + 5) + ' ευρώ'],
        'Παράσταση: (200 - ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' ευρώ.',
        { mode: 'word', trap: 'Απαιτούνται παρενθέσεις στην παράσταση (αλλιώς γίνεται πρώτα η διαίρεση)' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(Προχωρημένος έξυπνος υπολογισμός) Χρησιμοποίησε την επιμεριστική ιδιότητα χωρίς κάθετο πολλαπλασιασμό: ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        'Χώρισε το ' + (2 * c) + ' × ' + halfB + ' ξαναγράφεται ως ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + ' · έπειτα βγάζουμε κοινό παράγοντα το ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: 'Μετατροπή πολλαπλασίου και εφαρμογή επιμεριστικής ιδιότητας' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Ποιο από τα παρακάτω κλάσματα είναι «γνήσιο κλάσμα»;',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 1/' + d],
        'Στο γνήσιο κλάσμα ο αριθμητής είναι μικρότερος από τον παρονομαστή (τιμή μικρότερη από 1), οπότε μόνο το ' + n + '/' + d + ' ταιριάζει.', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, 'Ποιο από τα παρακάτω κλάσματα είναι «καταχρηστικό κλάσμα»;',
        n + '/' + d, [(d - 1) + '/' + d, '2 1/' + d, '1/' + d],
        'Στο καταχρηστικό κλάσμα ο αριθμητής είναι μεγαλύτερος ή ίσος με τον παρονομαστή (τιμή ≥ 1), άρα το ' + n + '/' + d + ' είναι καταχρηστικό κλάσμα.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, 'Μετάτρεψε τον μεικτό αριθμό « ' + w + ' και ' + r + '/' + d + ' » σε καταχρηστικό κλάσμα:',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        'Αριθμητής = ακέραιο μέρος × παρονομαστής + αρχικός αριθμητής = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + ', ο παρονομαστής μένει ίδιος, άρα έχουμε ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, 'Μετάτρεψε το καταχρηστικό κλάσμα « ' + num + '/' + d + ' » σε μεικτό αριθμό:',
        w + ' και ' + r + '/' + d, [(w - 1) + ' και ' + (r + d) + '/' + d, r + ' και ' + w + '/' + d, (w + 1) + ' και ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + ', το πηλίκο είναι το ακέραιο μέρος και το υπόλοιπο ο αριθμητής, άρα ' + w + ' και ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, 'Μετάτρεψε το καταχρηστικό κλάσμα « ' + num + '/' + d + ' » σε ακέραιο αριθμό:',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (χωρίς υπόλοιπο), που ισούται ακριβώς με τον ακέραιο ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, 'Γράψε τον ακέραιο αριθμό « ' + w + ' » ως καταχρηστικό κλάσμα με παρονομαστή το ' + d + ' :',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ', άρα ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' και ' + r + '/' + d + ' » περιέχει συνολικά πόσα 1/' + d + '?',
        cnt + ' μήλα', [(w + r) + ' μήλα', (w * d) + ' μήλα', r + ' μήλα'],
        'Μετατρέπουμε πρώτα σε καταχρηστικό κλάσμα ' + cnt + '/' + d + ', δηλαδή υπάρχουν συνολικά ' + cnt + ' μέρη του 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' και ' + r + '/' + d + ' » ισούται με ποια από τις παρακάτω παραστάσεις;',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        'Ο μεικτός αριθμός δείχνει το ακέραιο μέρος «συν» το κλασματικό μέρος, δηλαδή ' + w + ' + ' + r + '/' + d + ' (όχι πολλαπλασιασμός!).', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, 'Το καταχρηστικό κλάσμα « ' + num + '/' + d + ' » βρίσκεται ανάμεσα σε ποιους δύο διαδοχικούς ακέραιους αριθμούς;',
        w + ' και ' + (w + 1), [(w - 1) + ' και ' + w, (w + 1) + ' και ' + (w + 2), '0 και 1'],
        num + '/' + d + ' = ' + w + ' και ' + r + '/' + d + ', είναι μεγαλύτερο από ' + w + ' και μικρότερο από ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, 'Σύγκρινε τα μεγέθη: « ' + w + ' και ' + r + '/' + d + ' » και « ' + rightNum + '/' + d + ' », ποιος είναι μεγαλύτερος;',
        rightNum + '/' + d + ' είναι μεγαλύτερο', [w + ' και ' + r + '/' + d + ' είναι μεγαλύτερο', 'Είναι ίσα', 'Δεν μπορούν να συγκριθούν'],
        w + ' και ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, 'Μετάτρεψε το καταχρηστικό κλάσμα « ' + num + '/' + d + ' » σε μεικτό αριθμό και απλοποίησέ τον:',
        w + ' 1/2', [w + ' και ' + half + '/' + d, (w + 1) + ' 1/2', w + ' 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' και ' + half + '/' + d + ', και με απλοποίηση γίνεται ' + w + ' 1/2.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, 'Χώρισε το ' + a + ' πίτσες μοιράζονται εξίσου σε ' + d + ' μαθητές. Πόσες πίτσες παίρνει ο καθένας; (Απάντησε με μεικτό αριθμό)',
        w + ' και ' + r + '/' + d + ' μπισκότα', [d + '/' + a + ' μπισκότα', (w + 1) + ' μπισκότα', w + ' και ' + d + '/' + r + ' μπισκότα'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' και ' + r + '/' + d + ' μπισκότα.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, 'Πώς διαβάζεται σωστά το κλάσμα « ' + d + '/' + d + ' » σε ποιο είδος κλάσματος ανήκει;',
        'Καταχρηστικό κλάσμα', ['Γνήσιο κλάσμα', 'Μεικτός αριθμός', 'Ούτε γνήσιο ούτε καταχρηστικό κλάσμα'],
        'Ο ορισμός του καταχρηστικού κλάσματος είναι «ο αριθμητής είναι μεγαλύτερος ή 【ίσος】 με τον παρονομαστή» (τιμή ≥ 1), άρα το ' + d + '/' + d + ' (= 1) είναι καταχρηστικό κλάσμα!',
        { mode: 'mc', trap: 'Λάθος θεώρηση κλάσματος με ίσο αριθμητή και παρονομαστή ως γνήσιο' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'Αν το «a/' + d + ' » είναι το μεγαλύτερο γνήσιο κλάσμα και το «b/' + d + ' » είναι το μικρότερο καταχρηστικό κλάσμα (τα a, b είναι θετικοί ακέραιοι), βρες την τιμή του a + b:',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        'Αριθμητής του μεγαλύτερου γνήσιου κλάσματος a = ' + (d - 1) + ' · αριθμητής του μικρότερου καταχρηστικού κλάσματος b = ' + d + ' (μην το μπερδέψεις με το ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: 'Λάθος θεώρηση ότι ο αριθμητής του μικρότερου καταχρηστικού κλάσματος είναι d+1' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, 'Δανείσου 1 από τον ακέραιο ' + w + ' και ξαναγράψτον σε κλασματική μορφή: ' + w + ' = ' + (w - 1) + ' □/' + d + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(d), [String(w), '1', String(d - 1)],
        'Το 1 που δανειστήκαμε = ' + d + '/' + d + ', άρα το ' + w + ' = ' + (w - 1) + ' και ' + d + '/' + d + '。',
        { mode: 'fill', trap: 'Δανεισμός του 1 και μετατροπή σε κλάσμα με ίσο αριθμητή και παρονομαστή' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'Δανεισμός και μετατροπή: « ' + w + ' και ' + r + '/' + d + ' = ' + (w - 1) + ' □/' + d + ' ». Τι αριθμός πρέπει να μπει στο τετραγωνάκι □;',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        'Δανειζόμαστε 1 από το ακέραιο μέρος και το κάνουμε ' + d + '/' + d + ', και προσθέτουμε το αρχικό ' + r + '/' + d + ' για να πάρεις ' + newR + '/' + d + ' (δεν προσθέτουμε 10!).',
        { mode: 'fill', trap: 'Λάθος πρόσθεση 10 κατά τον δανεισμό 1 σε μεικτό αριθμό' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, 'Βάλε τους τέσσερις αριθμούς σε σειρά από τον 【μικρότερο στον μεγαλύτερο】: 2, 9/5, 1 3/5, 11/5 (βαθμολογείται μόνο αν είναι όλοι σωστοί):',
        '1 3/5 < 9/5 < 2 < 11/5',
        ['9/5 < 1 3/5 < 2 < 11/5', '1 3/5 < 2 < 9/5 < 11/5', '11/5 < 2 < 9/5 < 1 3/5'],
        'Μετατροπή όλων σε ομώνυμα καταχρηστικά κλάσματα: 1 3/5 = 8/5, 9/5, 2 = 10/5, 11/5, άρα από τον μικρότερο στον μεγαλύτερο: 1 3/5 < 9/5 < 2 < 11/5.',
        { mode: 'mc', trap: 'Σύγκριση και διάταξη αριθμών μικτής μορφής' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, 'Μετάτρεψε το μη κανονικό κλάσμα « ' + w + ' και ' + extra + '/' + d + ' » σε κανονικό μεικτό αριθμό (το κλασματικό μέρος πρέπει να είναι ανάγωγο γνήσιο κλάσμα):',
        trueW + ' και ' + trueR + '/' + d,
        [w + ' και ' + trueR + '/' + d, (trueW + 1) + ' και ' + trueR + '/' + d, trueW + ' και ' + extra + '/' + d],
        extra + '/' + d + ' = 1 ' + trueR + '/' + d + ', προσθέτοντας τον ακέραιο ' + w + ' για να πάρεις ' + trueW + ' και ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: 'Μετατροπή καταχρηστικού κλασματικού μέρους στο ακέραιο μέρος' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(Ερώτηση σκέψης) Στο καταχρηστικό κλάσμα « ' + num + '/' + d + ' » πόσα «1/' + d + ' » πρέπει να προσθέσουμε το λιγότερο, ώστε να γίνει ο αμέσως επόμενος ακέραιος; Ποιος είναι αυτός ο ακέραιος;',
        'Προσθέτουμε ' + need + ' , και γίνεται ο ακέραιος ' + nextW,
        ['Προσθέτουμε ' + r + ' , και γίνεται ο ακέραιος ' + nextW, 'Προσθέτουμε ' + need + ' , και γίνεται ο ακέραιος ' + w, 'Προσθέτουμε ' + (need + d) + ' , και γίνεται ο ακέραιος ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' και ' + r + '/' + d + ', μέχρι τον επόμενο ακέραιο ' + nextW + ' λείπουν ακόμη ' + need + '/' + d + ', δηλαδή ' + need + ' μέρη του 1/' + d + '。',
        { mode: 'mc', trap: 'Συμπλήρωση μέχρι τον επόμενο ακέραιο' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(Πρόβλημα) Βάζουμε ' + kg + ' kg ρύζι μοιράζονται εξίσου σε ' + bags + ' σακούλες. Πόσα kg ζυγίζει κάθε σακούλα; (Απάντησε με ανάγωγο μεικτό αριθμό)',
        ans + ' kg', [H.frac(bags, kg) + ' kg', Math.floor(kg / bags) + ' kg', (Math.floor(kg / bags) + 1) + ' kg'],
        'Οριζόντια παράσταση: ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' kg (πρόσεξε την απλοποίηση στο ανάγωγο!).',
        { mode: 'word', trap: 'Διαίρεση σε μεικτό αριθμό και απλοποίηση' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, 'Το διπλανό ορθογώνιο χωρίστηκε σε ίσα μέρη. Τι κλάσμα του σχήματος είναι χρωματισμένο; (Απλοποίησε μέχρι το ανάγωγο κλάσμα)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        'Το σχήμα χωρίζεται σε ' + pack[0] + ' μέρη, χρωματισμένα ' + pack[1] + ' μέρη, δηλαδή ' + pack[1] + '/' + pack[0] + ', που απλοποιείται σε ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Συμπλήρωσε την επέκταση κλάσματος: ' + n + '/' + d + ' = □/' + (d * k) + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        'Ο παρονομαστής από ' + d + ' πολλαπλασιάζεται επί ' + k + ' και γίνεται ' + (d * k) + ', άρα και ο αριθμητής πολλαπλασιάζεται επί ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, 'Συμπλήρωσε την επέκταση κλάσματος: ' + n + '/' + d + ' = ' + (n * k) + '/□. Τι αριθμός πρέπει να μπει στο τετραγωνάκι □;',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        'Ο αριθμητής πολλαπλασιάστηκε επί ' + k + ', άρα και ο παρονομαστής πολλαπλασιάζεται επί ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, 'Απλοποίησε το κλάσμα « ' + nn + '/' + dd + ' » στην ανάγωγη μορφή του:',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        'Διαιρούμε αριθμητή και παρονομαστή με τον ΜΚΔ ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, 'Ποιο από τα παρακάτω κλάσματα «είναι ήδη ανάγωγο κλάσμα»;',
        base, ['6/9', '8/12', '10/15'],
        base + ' έχει μόνο κοινό διαιρέτη στον αριθμητή και στον παρονομαστή το 1 και δεν απλοποιείται άλλο· τα υπόλοιπα τρία απλοποιούνται.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, 'Ποιο από τα παρακάτω κλάσματα είναι ίσο με το « ' + base[0] + '/' + base[1] + ' »;',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        'Πολλαπλασιάζουμε αριθμητή και παρονομαστή επί ' + k + ' για να πάρεις ' + eq + ' (μην «προσθέσεις» ποτέ τον ίδιο αριθμό σε αριθμητή και παρονομαστή!).', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, 'Συμπλήρωσε τα ισοδύναμα κλάσματα: ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + ', τι πρέπει να μπει στο □;',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        ': περικλείεται από ' + n + '/' + d + ' επεκτείνεται επί ' + k2 + ' φορές: ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', 'Το 3/4 είναι μεγαλύτερο', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', 'Το 7/10 είναι μεγαλύτερο', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', 'Το 7/8 είναι μεγαλύτερο', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', 'Το 4/5 είναι μεγαλύτερο', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, 'Σύγκριση με επέκταση κλασμάτων « ' + pack[0] + ' » και το « ' + pack[1] + ' », ποιος είναι μεγαλύτερος;',
        pack[2], [pack[2] === pack[0] + ' είναι μεγαλύτερο' ? pack[1] + ' είναι μεγαλύτερο' : pack[0] + ' είναι μεγαλύτερο', 'Είναι ίσα', 'Δεν μπορούν να συγκριθούν'],
        'Σύγκριση με μετατροπή σε ομώνυμα: ' + pack[3] + ', άρα το ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, 'Μετάτρεψε τον μεικτό αριθμό « ' + w + ' και ' + (base[0] * k) + '/' + (base[1] * k) + ' » στην ανάγωγη μορφή του:',
        w + ' και ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' και ' + base[0] + '/' + base[1], w + ' και ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' και ' + base[0] + '/' + base[1]],
        'Κατά την απλοποίηση διαιρούμε μόνο τον αριθμητή και τον παρονομαστή του κλασματικού μέρους με το ' + k + ', το ακέραιο μέρος ' + w + ' μένει αμετάβλητο, οπότε έχουμε ' + w + ' και ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, 'Γράψε τον αριθμό « ' + (base[0] * k) + '/' + (base[1] * k) + ' » απλοποιείται σε ανάγωγο κλάσμα:',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        'Ο ΜΚΔ του αριθμητή και του παρονομαστή είναι ' + k + ', διαιρούμε και τους δύο με ' + k + ' για να πάρεις ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, 'Η τάξη 4Α έχει συνολικά ' + tot + ' μαθητές, από τους οποίους οι ' + part + ' φορούν γυαλιά. Ποιο κλάσμα της τάξης φορούν γυαλιά; (απλοποιήστε σε ανάγωγο)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' απλοποιείται σε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, 'Αν στον αριθμητή και στον παρονομαστή του γνήσιου κλάσματος «2/3» 【προσθέσουμε ταυτόχρονα 2】 και γίνει «4/5», πώς αλλάζει η τιμή του κλάσματος;',
        'Μεγαλώνει', ['Μένει ίδια', 'Μικραίνει', 'Γίνεται 2 φορές μεγαλύτερη'],
        'Στην επέκταση κλάσματος μόνο «πολλαπλασιάζουμε» και δεν «προσθέτουμε»! 2/3 = 10/15, 4/5 = 12/15, οπότε η πρόσθεση θετικού αριθμού μεγαλώνει το γνήσιο κλάσμα.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, 'Αν στον αριθμητή του κλάσματος « ' + n + '/' + d + ' » προσθέσουμε ' + addN + ', πόσο πρέπει να 【προσθέσουμε】 στον παρονομαστή ώστε η τιμή του κλάσματος να μείνει ίδια;',
        String(addD), [String(addN), String(d * k), String(k)],
        'Ο αριθμητής από ' + n + ' και γίνεται ' + (n + addN) + ' (πολλαπλασιάστηκε επί ' + k + ' ), άρα και ο παρονομαστής πρέπει να πολλαπλασιαστεί επί ' + k + ' και γίνεται ' + (d * k) + ', δηλαδή να προστεθεί ' + (d * k) + ' − ' + d + ' = ' + addD + ' (προσοχή: μην προσθέσετε απλώς ' + addN + '!)。',
        { mode: 'fill', trap: 'Πρόσθεση στον αριθμητή — εύρεση πρόσθεσης στον παρονομαστή (μέσω πολλαπλασίου)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 λεπτά', '1 ώρα', '3/4', '45/60', '9/20', '4/5'],
        ['40 λεπτά', '1 ώρα', '2/3', '4/10', '2/5', '3/5'],
        ['25 cm', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 mL', '1 L', '3/5', '3/50', '6/10', '2/3'],
        ['750 g', '1 kg', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + ' » τι κλάσμα είναι από « ' + pack[1] + ' »; (απλοποιήστε υποχρεωτικά σε ανάγωγο)',
        pack[2], [pack[3], pack[4], pack[5]],
        'Μετατρέπουμε πρώτα στην ίδια μονάδα και μετά απλοποιούμε: ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: 'Μετατροπή μονάδων και απλοποίηση κλάσματος' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, 'Ποιο από τα παρακάτω κλάσματα βρίσκεται ανάμεσα στα « ' + pack[0] + ' » και το « ' + pack[1] + ' »;',
        pack[2], [pack[3], pack[4], pack[5]],
        'Μετατρέποντας τα δύο άκρα σε ομώνυμα κλάσματα, βρίσκουμε αμέσως ότι το ενδιάμεσο κλάσμα είναι ' + pack[2] + '。',
        { mode: 'mc', trap: 'Εύρεση ενδιάμεσου κλάσματος με επέκταση' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, 'Βάλτε τα κλάσματα «2/3, 5/8, 7/12» από το 【μεγαλύτερο στο μικρότερο】 (πρέπει να είναι όλα σωστά):',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        'Μετατροπή σε παρονομαστή 24: 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24, άρα 2/3 > 5/8 > 7/12.',
        { mode: 'mc', trap: 'Διάταξη τριών ετερώνυμων κλασμάτων (ομώνυμα)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, 'Κοιτάξτε το σχήμα: ποιο κλάσμα του όλου είναι το 【κενό (αχρωμάτιστο)】 μέρος; (απλοποιήστε σε ανάγωγο — προσοχή, ζητά το κενό μέρος!)',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        'Υπάρχουν ' + (pack[0] - pack[1]) + ' κενά μέρη, που είναι ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' (μην απαντήσετε κατά λάθος το χρωματισμένο μέρος ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: 'Αντίστροφη ερώτηση για το αχρωμάτιστο μέρος' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 2/3'], [7, 4, '1 3/4'], [9, 4, '2 1/4'], [11, 5, '2 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, 'Μετάτρεψε το καταχρηστικό κλάσμα « ' + (base[0] * k) + '/' + (base[1] * k) + ' » σε ανάγωγο και μετατρέψτε το σε μεικτό αριθμό:',
        base[2], [base[0] + '/' + base[1], '1 1/' + base[1], '3 1/' + base[1]],
        'Διαιρούμε πρώτα και τους δύο όρους με ' + k + ' για να πάρεις ' + base[0] + '/' + base[1] + ', και μετατρέπουμε σε μεικτό αριθμό: ' + base[2] + '。',
        { mode: 'fill', trap: 'Καταχρηστικό κλάσμα — ξέχασμα μετατροπής σε μεικτό ή απλοποίησης' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(Πρόβλημα σκέψης) Ένα κλάσμα μετά την απλοποίηση σε ανάγωγο είναι « ' + base[0] + '/' + base[1] + ' », ενώ το άθροισμα του αρχικού αριθμητή και παρονομαστή του είναι ' + sum + '. Ποιο ήταν το αρχικό κλάσμα;',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        'Το άθροισμα αριθμητή και παρονομαστή του ανάγωγου κλάσματος είναι ' + (base[0] + base[1]) + ' · πολλαπλασιαστής επέκτασης = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + ' · αρχικό κλάσμα = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: 'Εύρεση αρχικού κλάσματος από ανάγωγο και άθροισμα όρων' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Από μία πίτσα ίδιου μεγέθους ο καθένας: ' + p[0] + ' έφαγε τα 3/4, ' + p[1] + ' έφαγε τα 9/12, και ο Κώστας έφαγε τα 5/6. Ποιος έφαγε περισσότερο; Ποιοι δύο έφαγαν το ίδιο;',
        'Ο Κώστας περισσότερο· ' + p[0] + ' και ' + p[1] + ' το ίδιο',
        [p[1] + ' περισσότερο· ' + p[0] + ' και ο Κώστας το ίδιο', p[0] + ' περισσότερο· και οι τρεις διαφορετικά', 'Και οι τρεις έφαγαν το ίδιο'],
        'Μετατροπή σε παρονομαστή 12: 3/4 = 9/12 (άρα ' + p[0] + ' και ' + p[1] + ' έφαγαν το ίδιο), ενώ 5/6 = 10/12 είναι το μεγαλύτερο, άρα ο Κώστας έφαγε περισσότερο!',
        { mode: 'mc', trap: 'Αναγνώριση ισοδύναμων κλασμάτων και σύγκριση τριών ποσοτήτων' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, 'Υπολόγισε: ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (απλοποιήστε σε ανάγωγο)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        'Πρόσθεση ομώνυμων κλασμάτων — ίδιος παρονομαστής, προσθέτουμε τους αριθμητές: (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, 'Υπολόγισε: ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (απλοποιήστε σε ανάγωγο)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, 'Υπολόγισε: 1 - ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1 ' + n + '/' + d, H.frac(d - n + 1, d)],
        'Μετατρέπουμε το 1 σε ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, 'Υπολόγισε: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (απαντήστε με ανάγωγο μεικτό αριθμό)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        'Προσθέτοντας τους αριθμητές έχουμε ' + (a + b) + '/' + d + ', που γίνεται ανάγωγος μεικτός αριθμός: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Υπολόγισε: ' + w1 + ' και ' + a + '/' + d + ' + ' + w2 + ' και ' + b + '/' + d + ' = (απλοποιήστε σε ανάγωγο)',
        ans, [(w1 + w2) + ' και ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        'Ακέραια μέρη μαζί, κλασματικά μέρη μαζί: (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Υπολόγισε: ' + w1 + ' και ' + a + '/' + d + ' + ' + w2 + ' και ' + b + '/' + d + ' = (απαντήστε με ανάγωγο μεικτό αριθμό)',
        ans, [(w1 + w2) + ' και ' + (a + b) + '/' + d, (w1 + w2) + ' και ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        'Ακέραιο μέρος: ' + (w1 + w2) + ', κλασματικό μέρος: ' + (a + b) + '/' + d + ' (όταν φτάνει 1 κρατάμε μονάδα!), απλοποιώντας έχουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, 'Υπολόγισε: ' + w1 + ' και ' + a + '/' + d + ' − ' + w2 + ' και ' + b + '/' + d + ' = (απλοποιήστε σε ανάγωγο)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        'Αφαιρώντας τα ακέραια μέρη έχουμε ' + (w1 - w2) + ', αφαιρώντας τους αριθμητές έχουμε ' + (a - b) + '/' + d + ', μετά την απλοποίηση έχουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' και ' + (d - r) + '/' + d;
      return H.mkQ(1, 'Υπολόγισε: ' + w1 + ' − ' + w2 + ' και ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' και ' + r + '/' + d, (w1 - w2) + ' και ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' και ' + r + '/' + d],
        'Χώρισε το ' + w1 + ' αναλύεται σε ' + (w1 - 1) + ' και ' + d + '/' + d + ', και έπειτα αφαιρούμε ' + w2 + ' και ' + r + '/' + d + ' = ' + ans + ' (προσοχή, μην ξεχάσετε το δανεικό 1!).', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, 'Υπολόγισε: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (απαντήστε με ανάγωγο μεικτό αριθμό)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, 'Υπολόγισε: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (απλοποιήστε σε ανάγωγο)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        'Υπολογισμός από αριστερά προς τα δεξιά: (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Το κόκκινο σχοινί έχει μήκος ' + w1 + ' και ' + a + '/' + d + ' m και το μπλε σχοινί έχει μήκος ' + w2 + ' και ' + b + '/' + d + ' m. Πόσα μέτρα είναι το συνολικό μήκος των δύο σχοινιών; (απλοποιήστε σε ανάγωγο)',
        ans + ' m', [(w1 + w2) + ' 6/8 m', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' m', (w1 + w2 + 1) + ' m'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' 6/8 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'Στο μπουκάλι υπάρχουν ' + w + ' και ' + r + '/' + d + ' L χυμός πορτοκάλι. Αφού ήπιαν ' + drink + '/' + d + ' L, πόσα λίτρα χυμός απομένουν;',
        w + ' και ' + (r - drink) + '/' + d + ' L', [(w - 1) + ' και ' + (r - drink) + '/' + d + ' L', w + ' και ' + (r + drink) + '/' + d + ' L', (r - drink) + '/' + d + ' L'],
        w + ' και ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' και ' + (r - drink) + '/' + d + ' L.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, 'Υπολόγισε: ' + w1 + ' και ' + a + '/' + d + ' − ' + w2 + ' και ' + b + '/' + d + ' = (προσοχή: αν δεν φτάνει ο αριθμητής, δανειστείτε 1 μονάδα!)',
        ans, [(w1 - w2) + ' και ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        'Ο αριθμητής ' + a + ' ＜ ' + b + ', δανειζόμαστε 1 μονάδα: ' + w1 + ' και ' + a + '/' + d + ' = ' + (w1 - 1) + ' και ' + (a + d) + '/' + d + ', αφαιρούμε ' + w2 + ' και ' + b + '/' + d + ' για να πάρεις ' + ans + ' (μην αντιστρέψετε την αφαίρεση σε ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: 'Αφαίρεση μεικτών με δανεισμό — αποφυγή αντιστροφής αριθμητών' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Υπολόγισε: ' + wTot + ' − (' + wSub + ' και ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'Υπολογίζουμε πρώτα μέσα στις παρενθέσεις = ' + wSub + ' και ' + (b + c) + '/' + d + ', και μετά από το ' + wTot + ' αφαιρούμε με δανεισμό, οπότε έχουμε ' + ans + '。',
        { mode: 'fill', trap: 'Μη αλλαγή προσήμου κατά την απαλοιφή παρένθεσης με μείον' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, 'Υπολόγισε: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (προσοχή, δεν πρέπει να υπολογίσετε πρώτα το ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'Η πρόσθεση και η αφαίρεση γίνονται από αριστερά προς τα δεξιά: ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ', και προσθέτουμε ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Πρόσθεση και αφαίρεση ίδιας προτεραιότητας — αποφυγή λάθος σειράς' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ' — η τσάντα του παιδιού ζυγίζει ' + w1 + ' και ' + a + '/' + d + ' kg, και σε σχέση με την τσάντα του παιδιού ' + p[1] + ' είναι «βαρύτερη» κατά 1 ' + b + '/' + d + ' kg. Πόσο ζυγίζει η τσάντα του παιδιού ' + p[1] + '; (απλοποιήστε σε ανάγωγο)',
        ans + ' kg', [H.mixedFrac(w1 * d + a + d + b, d) + ' kg', H.mixedFrac(diffN + d, d) + ' kg', (w1 - 1) + ' 1/4 kg'],
        p[0] + ' έχει μεγαλύτερο βάρος, άρα ' + p[1] + ' έχει μικρότερο βάρος, κάνουμε αφαίρεση: ' + w1 + ' και ' + a + '/' + d + ' - 1 ' + b + '/' + d + ' = ' + ans + ' kg (μην κάνετε πρόσθεση επειδή λέει «βαρύτερη»!).',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση — αφαίρεση με δανεισμό' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, 'Ένα σκοινί μήκους ' + orig + ' m κορδέλας· κόβουμε πρώτα ' + u1 + '/' + d + ' m και έπειτα ' + u2 + '/' + d + ' m. Πόσα μέτρα απομένουν; (απλοποιήστε σε ανάγωγο)',
        ans + ' m', [H.mixedFrac(orig * d - u1, d) + ' m', H.mixedFrac(remN + d, d) + ' m', (orig - 1) + ' 2/3 m'],
        'Συνολικά κόπηκαν 10/6 = 1 2/3 m· απομένουν ' + orig + ' - 1 2/3 = ' + ans + ' m.',
        { mode: 'fill', trap: 'Διαδοχική αφαίρεση δύο κλασμάτων με δανεισμό και απλοποίηση' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Έξυπνος υπολογισμός: ' + w1 + ' και ' + a + '/' + d + ' − ' + w2 + ' και ' + b + '/' + d + ' + ' + w3 + ' και ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        'Ομαδοποίηση με τα πρόσημα για να γίνουν ακέραιοι: (' + w1 + ' 2/7 + ' + w3 + ' 5/7) - ' + w2 + ' 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' 4/7 = ' + ans + '。',
        { mode: 'fill', trap: 'Αντιμετάθεση με πρόσημα, συμπλήρωση ακεραίου και αφαίρεση με δανεισμό' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένας άδειος κουβάς έχει χωρητικότητα ' + cap + ' L. Η μαμά ρίχνει πρώτα ' + w1 + ' και ' + a + '/' + d + ' L νερό και μετά ' + w2 + ' και ' + b + '/' + d + ' L νερό. Πόσα λίτρα νερό χρειάζονται ακόμα για να γεμίσει ακριβώς ο κουβάς; (γράψτε παράσταση με παρενθέσεις και απλοποιήστε σε ανάγωγο)',
        ans + ' L', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' L', H.mixedFrac(remN + d, d) + ' L', H.mixedFrac(remN + 2, d) + ' L'],
        'Οριζόντια παράσταση: ' + cap + ' − (' + w1 + ' και ' + a + '/' + d + ' + ' + w2 + ' και ' + b + '/' + d + ') = ' + cap + ' - 4 3/5 = ' + ans + ' L.',
        { mode: 'word', trap: 'Πρόσθεση σε παρένθεση, αφαίρεση με δανεισμό και απλοποίηση' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Δένουμε μαζί ένα σχοινί μήκους ' + w1 + ' και ' + a + '/' + d + ' m και ένα σχοινί μήκους ' + w2 + ' και ' + b + '/' + d + ' m. Για τον κόμπο χρησιμοποιήθηκαν ' + knot + '/' + d + ' m. Ποιο είναι το συνολικό μήκος του σχοινιού μετά το δέσιμο; (απλοποιήστε σε ανάγωγο)',
        ans + ' m', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' m', H.mixedFrac(totN - knot, d) + ' m', H.mixedFrac(totN + d, d) + ' m'],
        'Οριζόντια παράσταση: ' + w1 + ' και ' + a + '/' + d + ' + ' + w2 + ' και ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' m (προσοχή, μην ξεχάσετε να αφαιρέσετε το μήκος για τον κόμπο!).',
        { mode: 'word', trap: 'Σύνδεση σχοινιών — αφαίρεση του μήκους του κόμπου' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['μηδέν', 'Δευ', 'Τρί', 'Τετ', 'Πέμ', 'Παρ', 'Σάβ', 'επτά', '八', 'εννέα'];
      var wRead = w >= 10 ? ('Δ ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' κόμμα ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' κόμμα ' + ch[d1] + ' Δ ' + ch[d2];
      return H.mkQ(1, 'Ο δεκαδικός αριθμός « ' + w + '.' + d1 + d2 + ' »;',
        ans, [bad1, wRead + ' κόμμα μηδέν ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' κόμμα ' + wRead],
        'Τα ψηφία μετά την υποδιαστολή διαβάζονται ένα-ένα (όχι ως διψήφιοι αριθμοί): διαβάζεται « ' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, 'Στον δεκαδικό αριθμό « ' + a + '.' + b + c + ' », ποιο ψηφίο βρίσκεται στη θέση των «δεκάτων»;',
        String(b), [String(c), String(a), '0'],
        'Το 1ο ψηφίο δεξιά από την υποδιαστολή είναι τα δέκατα, άρα είναι ο αριθμός ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, 'Στον δεκαδικό αριθμό « ' + a + '.' + b + c + ' », ποια είναι η αξία του ψηφίου « ' + c + ' » ποια αξία έχει;',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' βρίσκεται στα εκατοστά (2ο ψηφίο μετά την υποδιαστολή), που αντιπροσωπεύει ' + c + ' εκατοστά (0.01), δηλαδή 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, ': περικλείεται από ' + t + ' δεκάδες, ' + u + ' μονάδες, ' + d1 + ' δέκατα (0.1) και ' + d2 + ' εκατοστά (0.01) ποιον αριθμό αποτελούν;',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        'Γράφουμε στοιχισμένα κατά αξία θέσης: ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Ποιος από τους παρακάτω δεκαδικούς αριθμούς έχει ίση αξία με το « ' + w + '.' + d1 + ' »;',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        'Η προσθήκη ή διαγραφή του «0» στο τέλος ενός δεκαδικού δεν αλλάζει την αξία του (' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0), όμως η προσθήκη 0 στη μέση αλλάζει την αξία του!', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Μετατρέψτε τον δεκαδικό αριθμό « ' + w + '.' + d1 + ' 00» στην πιο απλή δεκαδική του μορφή:',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        'Διαγράφοντας τα περιττά 0 στο τέλος του δεκαδικού, παίρνουμε ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, 'Μετατρέψτε τον δεκαδικό αριθμό « ' + pack[0] + ' » σε ανάγωγο κλάσμα:',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' γράφεται ως κλάσμα και με απλοποίηση γίνεται ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, 'Γράψε τον αριθμό « ' + dollars + ' δολάρια και ' + cents + ' λεπτά» ως δεκαδικός αριθμός σε «ευρώ» (με δύο δεκαδικά ψηφία):',
        ans + ' ευρώ', [dollars + '.' + cents + ' ευρώ', (dollars + cents / 10).toFixed(2) + ' ευρώ', (dollars * 10 + cents / 10).toFixed(2) + ' ευρώ'],
        '1 ευρώ = 100 λεπτά, ' + cents + ' λεπτά = ' + (cents / 100).toFixed(2) + ' ευρώ, άρα συνολικά ' + ans + ' ευρώ.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, 'Γράψε τον αριθμό « ' + m + ' m και ' + cm + ' εκατοστά» ως δεκαδικός αριθμός σε «μέτρα»:',
        ans + ' m', [H.fmt(m + cm / 10, 2) + ' m', (m * 100 + cm) + ' m', H.fmt(m + cm / 1000, 3) + ' m'],
        '1 μέτρο = 100 εκατοστά, ' + cm + ' cm = ' + (cm / 100) + ' μέτρα, συνολικά ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, 'Σύγκρινε το « ' + x + ' » και « ' + y + ' », ποιος δεκαδικός αριθμός είναι μεγαλύτερος;',
        x + ' είναι μεγαλύτερο', [y + ' είναι μεγαλύτερο', 'Είναι ίσοι', 'Δεν μπορούν να συγκριθούν'],
        'Συγκρίνουμε πρώτα τα δέκατα: ' + x + ' = ' + x + ' 0, το ψηφίο των δεκάτων ' + a + ' ＞ ' + b + ', άρα το ' + x + ' είναι μεγαλύτερο (μην νομίζετε ότι περισσότερα ψηφία σημαίνουν μεγαλύτερο αριθμό!).', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, 'Ο δεκαδικός αριθμός « ' + w + '.' + d1 + d2 + ' » πόσα εκατοστά (0.01) περιέχει συνολικά;',
        cnt + ' μήλα', [d2 + ' μήλα', (d1 * 10 + d2) + ' μήλα', (cnt * 10) + ' μήλα'],
        '1 = 100 εκατοστά (0.01), 0.1 = 10 εκατοστά (0.01), άρα υπάρχουν συνολικά ' + cnt + ' εκατοστά (0.01).', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'Ένας αριθμός αποτελείται από ' + w + ' μονάδες και ' + c + ' εκατοστά (0.01) πώς γράφονται ως δεκαδικός αριθμός;',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        'Όταν δεν υπάρχει ψηφίο στα δέκατα, πρέπει να βάλουμε 0 για να κρατήσουμε τη θέση: ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, 'Σε ποιον από τους παρακάτω δεκαδικούς, αν διαγράψουμε όλα τα «0», η αξία του «θα αλλάξει»;',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' έχει το 0 στα δέκατα (ενδιάμεση θέση)· αν διαγραφεί, γίνεται ' + w + '.' + d + ', άρα η αξία μεγαλώνει! Στις άλλες τρεις επιλογές τα 0 βρίσκονται στο τέλος.',
        { mode: 'mc', trap: 'Τα ενδιάμεσα μηδενικά δεν διαγράφονται· μόνο τα τελικά μηδενικά διαγράφονται' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, 'Γράψε τον αριθμό « ' + c + ', ' + a + ', ' + d + ', ' + b + ' » από το 【ΜΙΚΡΟΤΕΡΟ ΠΡΟΣ ΤΟ ΜΕΓΑΛΥΤΕΡΟ】 (μόνο αν είναι όλα σωστά παίρνεις βαθμό):',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        'Χώρισε το ' + c + ' συμπληρώνεται με μηδέν ως ' + c + ' 0, και συγκρίνοντας ψηφίο-ψηφίο παίρνουμε ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: 'Λανθασμένη αντίληψη ότι ένας δεκαδικός με 1 ψηφίο είναι μικρότερος από έναν με 2 ψηφία' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, 'Στον τελικό των 100 μέτρων, ' + p[0] + ' έτρεξε σε ' + t2 + ' δευτερόλεπτα, ' + p[1] + ' έτρεξε σε ' + t1 + ' δευτερόλεπτα, ' + p[2] + ' έτρεξε σε ' + t3 + ' δευτερόλεπτα. Ποιος είναι ο νικητής;',
        p[1], [p[0], p[2], p[0] + ' και ' + p[1] + ' Ισοπαλία στην πρώτη θέση'],
        'Στον αγώνα δρόμου, όσο λιγότερος ο χρόνος τόσο πιο γρήγορος! 13.85 < 13.90 < 14.02, άρα ' + p[1] + ' είναι ο νικητής (μην επιλέξετε κατά λάθος τον μεγαλύτερο αριθμό!).',
        { mode: 'mc', trap: 'Στον αγώνα δρόμου, μικρότερος χρόνος σημαίνει μεγαλύτερη ταχύτητα' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, 'Μεταξύ του «0.5» και του «0.6» (χωρίς να περιλαμβάνονται το 0.5 και το 0.6), πόσοι «δεκαδικοί με δύο δεκαδικά ψηφία» υπάρχουν συνολικά;',
        '9 αριθμοί', ['0', '10 αριθμοί', 'Άπειροι'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59 — ακριβώς 9 δεκαδικοί με δύο δεκαδικά ψηφία (αν δεν περιοριστούν τα δεκαδικά ψηφία, είναι άπειροι).',
        { mode: 'mc', trap: 'Πλήθος δεκαδικών με 2 ψηφία (9, μην απαντήσετε 0 ή 10)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, 'Γράψε τον αριθμό « ' + m + ' m και ' + cm + ' εκατοστά» γραμμένο ως δεκαδικός αριθμός σε «μέτρα» — ποια είναι η σωστή απάντηση;',
        m + '.0' + cm + ' m', [m + '.' + cm + ' m', m + '.' + cm + ' 0 μέτρα', '0.' + m + cm + ' m'],
        cm + ' cm = ' + cm + '/100 μέτρα = 0.0 ' + cm + ' μέτρα· πρέπει να συμπληρώσουμε 0 στα δέκατα, άρα παίρνουμε ' + m + '.0' + cm + ' μέτρα (' + m + '.' + cm + ' μέτρα είναι ' + m + ' m και ' + (cm * 10) + ' εκατοστά!).',
        { mode: 'mc', trap: 'Παράλειψη του 0 στα δέκατα κατά τη μετατροπή μονοψήφιων εκατοστών σε μέτρα' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, 'Στον δεκαδικό αριθμό « ' + d + '.0' + d + ' », η αξία του « ' + d + ' » στις μονάδες είναι πόσες φορές η αξία του « ' + d + ' » στα εκατοστά;',
        '100 φορές', ['10 φορές', '1000 φορές', '1 φορά'],
        'Οι μονάδες αντιπροσωπεύουν ' + d + ', τα εκατοστά αντιπροσωπεύουν 0.0 ' + d + ', απέχουν δύο θέσεις (10 × 10), άρα είναι 100 φορές!',
        { mode: 'mc', trap: 'Διαφορά δύο θέσεων ισούται με 100 φορές, όχι 10 φορές' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(Πρόκληση) Χρησιμοποιώντας τις κάρτες ψηφίων «0, 3, 5, 8» και την υποδιαστολή από μία φορά, σχηματίστε τον «μικρότερο δεκαδικό με δύο δεκαδικά ψηφία που είναι μεγαλύτερος από 3». Ποιος είναι αυτός ο δεκαδικός;',
        '30.58', ['3.058', '35.08', '3.58'],
        'Πρέπει να είναι «δεκαδικός με δύο δεκαδικά ψηφία» (ακριβώς δύο ψηφία μετά την υποδιαστολή) και να χρησιμοποιηθούν και οι 4 κάρτες, άρα το ακέραιο μέρος έχει δύο ψηφία. Για να είναι μεγαλύτερος από 3 και ο μικρότερος δυνατός, παίρνουμε τον μικρότερο διψήφιο ακέραιο 30 και δεκαδικό μέρος 58, άρα 30.58 (το 3.058 έχει τρία δεκαδικά ψηφία και δεν κάνει!).',
        { mode: 'mc', trap: 'Περιορισμός σε δύο δεκαδικά ψηφία με χρήση και των 4 καρτών' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(Πρόβλημα) Σε έναν αγώνα άλματος εις μήκος άνευ φοράς, ' + p[0] + ' πήδηξε 1.65 μέτρα, ' + p[1] + ' πήδηξε 1.7 μέτρα, ' + p[2] + ' πήδηξε 1 μέτρο και 68 εκατοστά. Κατατάξτε τους από τον 1ο στον 3ο (βαθμολογείται μόνο αν είναι όλα σωστά):',
        p[1] + ' (1ος), ' + p[2] + ' (2ος), ' + p[0] + ' (3ος)',
        [p[2] + ' (1ος), ' + p[0] + ' (2ος), ' + p[1] + ' (3ος)', p[0] + ' (1ος), ' + p[2] + ' (2ος), ' + p[1] + ' (3ος)', p[1] + ' (1ος), ' + p[0] + ' (2ος), ' + p[2] + ' (3ος)'],
        'Μετατρέπουμε όλα σε μέτρα: ' + p[1] + ' 1.70 μέτρα > ' + p[2] + ' 1.68 μέτρα > ' + p[0] + ' 1.65 μέτρα (όσο μεγαλύτερη η απόσταση στο άλμα, τόσο υψηλότερη η θέση!).',
        { mode: 'mc', trap: 'Μετατροπή στην ίδια μονάδα και σύγκριση με συμπλήρωση μηδενικού' });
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
      return H.mkQ(1, 'Υπολόγισε: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        'Πρόσθεση με στοίχιση της υποδιαστολής: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Υπολόγισε: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Προσθέτουμε ψηφίο-ψηφίο στοιχίζοντας την υποδιαστολή· αν υπάρχουν 0 στο τέλος τα παραλείπουμε, και παίρνουμε ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, 'Υπολόγισε: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        'Στοίχιση υποδιαστολής· όταν τα δέκατα δεν επαρκούν, δανειζόμαστε 1 από τις μονάδες: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, 'Υπολόγισε: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        'Αφαιρούμε με δανεισμό στοιχίζοντας την υποδιαστολή, και παίρνουμε ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' = (προσοχή να στοιχίσετε την υποδιαστολή, όχι το τελευταίο ψηφίο!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Χώρισε το ' + a + ' γράφεται ' + a.toFixed(2) + ' προσθέτουμε στοιχίζοντας την υποδιαστολή: ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Στους ακέραιους η υποδιαστολή βρίσκεται δεξιά από τις μονάδες (' + a + '.00)· στοιχίζοντας και προσθέτοντας παίρνουμε ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' αγόρασε με ' + p1.toFixed(1) + ' ευρώ ' + i1 + ' και με ' + p2.toFixed(1) + ' ευρώ ' + i2 + '. Πόσα δολάρια πρέπει να πληρώσει συνολικά;',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' Ύψος ' + h1.toFixed(2) + ' μέτρα, ' + p[1] + ' Ύψος ' + h2.toFixed(2) + ' m. ' + p[0] + ' σε σύγκριση με ' + p[1] + ' είναι κατά πόσα μέτρα ψηλότερος/η;',
        H.fmt(diff, 2) + ' m', [H.fmt(H.rd(h1 + h2, 2), 2) + ' m', H.fmt(H.rd(diff + 0.1, 2), 2) + ' m', H.fmt(H.rd(diff + 0.02, 2), 2) + ' m'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' m.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'Έξυπνος υπολογισμός: ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Πρώτα κάνουμε το ' + a + ' + ' + c + ' να γίνει 10, και μετά προσθέτουμε ' + b + ' για να πάρεις ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Υπολόγισε: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = (διαγράφοντας τα περιττά 0 στο τέλος)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + ', και διαγράφοντας το 0 στο τέλος παίρνουμε ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'Έξυπνος υπολογισμός: ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        'Διαδοχική αφαίρεση δύο αριθμών = αφαίρεση του αθροίσματός τους: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, 'Ποιος από τους παρακάτω ακέραιους αριθμούς είναι πιο κοντά στο « ' + a + ' + ' + b + ' »;',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + ', οπότε το άθροισμα είναι περίπου ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' − ' + b.toFixed(2) + ' = (προσοχή στη συμπλήρωση .00 και στον διαδοχικό δανεισμό!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Πρέπει να γράψουμε το ' + a + ' συμπληρωμένο ως ' + a + '.00 πριν αφαιρέσουμε: ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (συχνό λάθος: αντιγραφή του δεκαδικού μέρους χωρίς δανεισμό!).',
        { mode: 'fill', trap: 'Αφαίρεση δεκαδικού από ακέραιο χωρίς συμπλήρωση .00 και δανεισμό' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Υπολόγισε: ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' = (θυμηθείτε πρώτα να συμπληρώσετε 0 στα εκατοστά του μειωτέου!)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Χώρισε το ' + a.toFixed(1) + ' γράφεται ως ' + a.toFixed(2) + ' και μετά αφαιρούμε με δανεισμό: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Παράλειψη συμπλήρωσης 0 στα εκατοστά κατά την αφαίρεση διψήφιου από μονοψήφιο δεκαδικό' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' Υπάρχουν ' + a.toFixed(1) + ' €, και σε σχέση με ' + p[1] + ' έχει «λιγότερες» κατά ' + diff.toFixed(2) + ' ευρώ. ' + p[1] + ' πόσα ευρώ έχει;',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ' σε σύγκριση με ' + p[1] + ' λιγότερο, δηλαδή ' + p[1] + ' έχει περισσότερα, άρα κάνουμε πρόσθεση: ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' ευρώ (μην αφαιρέσετε κατά λάθος επειδή βλέπετε «λιγότερο»!).',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση: πρόσθεση αντί αφαίρεσης στο «λιγότερες»' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, 'Ένα μπουκάλι χυμός είχε αρχικά ' + L + ' λίτρα, και η μαμά πρόσθεσε ακόμα ' + ml + ' mL. Πόσα «λίτρα» χυμού υπάρχουν τώρα συνολικά στο μπουκάλι;',
        H.fmt(ans, 2) + ' L', [H.fmt(H.rd(L + ml, 2), 2) + ' L', H.fmt(H.rd(L + ml / 100, 2), 2) + ' L', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' L'],
        'Πρώτα μετατρέπουμε στην ίδια μονάδα: ' + ml + ' χιλιοστόλιτρα = ' + (ml / 1000) + ' λίτρα· συνολικά ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' L.',
        { mode: 'fill', trap: 'Απευθείας πρόσθεση λίτρων και mL χωρίς μετατροπή μονάδων' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Υπολογίζουμε πρώτα την παρένθεση: ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + ' · έπειτα υπολογίζουμε ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Λάθος στην αφαίρεση παρένθεσης (χωρίς αλλαγή προσήμου) και δανεισμό ακεραίου' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'Η Μαρία, όταν υπολόγιζε το « ' + a + ' + ' + b + ' », πέρασε κατά λάθος στον αριθμό ' + b + ' δεν είδε σωστά την υποδιαστολή και τη μετακίνησε μία θέση δεξιά, θεωρώντας το ' + (b * 10).toFixed(1) + ' για να προσθέσει. Κατά πόσο μεγαλύτερο είναι το λανθασμένο αποτέλεσμα που βρήκε από το σωστό;',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'Λανθασμένη απάντηση = ' + wrong + ', σωστή απάντηση = ' + right + ' · είναι μεγαλύτερη κατά ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: 'Εύρεση διαφοράς λόγω λάθους στη θέση της υποδιαστολής' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) ' + name + ' αγόρασε από το βιβλιοπωλείο ένα βιβλίο αξίας ' + p1.toFixed(1) + ' ευρώ και μία κασετίνα αξίας ' + p2.toFixed(1) + ' ευρώ, και στο ταμείο χρησιμοποίησε ένα κουπόνι έκπτωσης 10 ευρώ (αφαίρεση 10 ευρώ από το σύνολο). Πλήρωσε με χαρτονόμισμα των 100 ευρώ· πόσα ευρώ ρέστα πρέπει να πάρει; (Να γράψετε την παράσταση με παρενθέσεις)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        'Παράσταση: 100 - (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' ευρώ.',
        { mode: 'word', trap: 'Έκπτωση με κουπόνι και υπολογισμός ρέστων με παρενθέσεις' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένα δοχείο με φυστικέλαιο ζυγίζει μαζί με το δοχείο ' + full.toFixed(2) + ' κιλά· αφού χρησιμοποιήθηκε το «μισό» λάδι, ζυγίζει μαζί με το δοχείο ' + half.toFixed(2) + ' κιλά. Πόσα κιλά φυστικέλαιο υπήρχαν αρχικά στο δοχείο; Πόσα κιλά ζυγίζει το άδειο δοχείο;',
        'Φυστικέλαιο ' + H.fmt(oil, 1) + ' κιλά, άδειο δοχείο ' + empty.toFixed(2) + ' kg',
        ['Φυστικέλαιο ' + H.fmt(oil / 2, 1) + ' κιλά, άδειο δοχείο ' + empty.toFixed(2) + ' kg',
         'Φυστικέλαιο ' + H.fmt(oil, 1) + ' κιλά, άδειο δοχείο ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' kg',
         'Φυστικέλαιο ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' κιλά, άδειο δοχείο ' + empty.toFixed(2) + ' kg'],
        'Βάρος μισού λαδιού = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' κιλά· όλο το λάδι = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' κιλά· άδειο δοχείο = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' kg. Πόσο ζυγίζει η τσάντα του παιδιού',
        { mode: 'word', trap: 'Αφαίρεση βάρους μισού λαδιού από το συνολικό βάρος χωρίς αφαίρεση του δοχείου' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, 'Δες το σχήμα και υπολόγισε την περίμετρο αυτού του ορθογωνίου:',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        'Περίμετρος ορθογωνίου = (Μήκος + Πλάτος) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, 'Δες το σχήμα και υπολόγισε την περίμετρο αυτού του τετραγώνου:',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        'Περίμετρος τετραγώνου = Πλευρά × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Η περίμετρος ενός τετράγωνου μαντιλιού είναι ' + p + ' εκατοστά. Πόσα εκατοστά είναι η πλευρά του;',
        s + ' εκατοστά', [(p / 2) + ' εκατοστά', (p - 4) + ' εκατοστά', (s * s) + ' εκατοστά'],
        'Πλευρά τετραγώνου = Περίμετρος ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' εκατοστά.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, 'Η περίμετρος μιας ορθογώνιας κορνίζας είναι ' + p + ' cm και το μήκος της είναι ' + L + ' cm. Πόσα cm είναι το πλάτος της;',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'Μήκος + Πλάτος = ' + p + ' ÷ 2 = ' + (L + W) + ' cm· Πλάτος = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (μην ξεχάσεις να διαιρέσεις με το 2!).', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, 'Δες το πολύγωνο σχήματος L στο διπλανό σχήμα (όλες οι γωνίες είναι ορθές). Μετατόπισε τις πλευρές για να βρεις την περίμετρό του:',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'Μετατοπίζοντας προς τα έξω τις μικρές οριζόντιες και κάθετες πλευρές της εσοχής, σχηματίζεται ένα πλήρες ορθογώνιο μήκους ' + L + ' cm και πλάτος ' + W + ' cm! Περίμετρος = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, 'Ένα ορθογώνιο γήπεδο μπάσκετ έχει μήκος ' + L + ' μέτρα και πλάτος ' + W + ' μέτρα. Ο Νίκος έτρεξε γύρω από το γήπεδο ' + laps + ' γύρους. Πόσα μέτρα έτρεξε συνολικά;',
        tot + ' m', [p + ' m', ((L + W) * laps) + ' m', (L * W * laps) + ' m'],
        'Περίμετρος 1 γύρου = (' + L + ' + ' + W + ') × 2 = ' + p + ' m· ' + laps + ' γύροι = ' + p + ' × ' + laps + ' = ' + tot + ' m.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, 'Ένα ορθογώνιο έχει πλάτος ' + W + ' εκατοστά και το μήκος του είναι διπλάσιο από το πλάτος του. Πόσα εκατοστά είναι η περίμετρός του;',
        p + ' εκατοστά', [(L + W) + ' εκατοστά', (W * 4) + ' εκατοστά', (L * W) + ' εκατοστά'],
        'Μήκος = ' + W + ' × 2 = ' + L + ' εκατοστά· Περίμετρος = (' + L + ' + ' + W + ') × 2 = ' + p + ' εκατοστά.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, 'Οι τέσσερις πλευρές ενός ανισόπλευρου τετραπλεύρου έχουν μήκος ' + a + ' cm, ' + b + ' cm, ' + c + ' cm και ' + d + ' cm. Πόσα cm είναι η περίμετρός του;',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        'Πρόσθεσε τα μήκη των τεσσάρων εξωτερικών πλευρών: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? 'Κανονικό πεντάγωνο' : (sides === 6 ? 'Κανονικό εξάγωνο' : 'Κανονικό οκτάγωνο');
      return H.mkQ(1, 'Ένα ' + sName + ': κάθε πλευρά του έχει μήκος ' + len + ' cm. Πόσα cm είναι η περίμετρός του;',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' Υπάρχουν ' + sides + ' ίσες πλευρές, περίμετρος = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, 'Ποια από τις παρακάτω προτάσεις σχετικά με την «περίμετρο» είναι «σωστή»;',
        'Η περίμετρος είναι το συνολικό μήκος της εξωτερικής γραμμής ενός κλειστού επίπεδου σχήματος και μετριέται με μονάδες μήκους (π.χ. cm, m)',
        ['Η περίμετρος είναι το μέγεθος του εσωτερικού χώρου που καταλαμβάνει ένα σχήμα και μετριέται σε cm²', 'Ένα ορθογώνιο με μεγαλύτερη περίμετρο έχει πάντα και μεγαλύτερο εμβαδόν', 'Οι εσωτερικές διαχωριστικές γραμμές ενός σχήματος πρέπει επίσης να υπολογίζονται στην περίμετρο'],
        'Η περίμετρος υπολογίζει μόνο το συνολικό μήκος του εξωτερικού περιγράμματος ενός σχήματος, με μονάδες cm ή m (όχι cm²), και δεν περιλαμβάνει εσωτερικές γραμμές.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, 'Ένα ορθογώνιο γραφείο έχει πλάτος ' + W + ' cm και το μήκος του είναι μεγαλύτερο από το πλάτος κατά ' + d + ' cm. Πόσα cm είναι η περίμετρος της επιφάνειας του γραφείου;',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'Μήκος = ' + W + ' + ' + d + ' = ' + L + ' cm· Περίμετρος = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, 'Δύο τετράγωνα με πλευρά ' + s + ' cm το καθένα τοποθετούνται δίπλα δίπλα για να σχηματίσουν ένα μεγάλο ορθογώνιο. Πόσα cm είναι η περίμετρος αυτού του μεγάλου ορθογωνίου;',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        'Το νέο ορθογώνιο έχει μήκος ' + (2 * s) + ' cm και πλάτος ' + s + ' cm, Περίμετρος = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (οι 2 πλευρές που ενώνονται κρύβονται στο εσωτερικό και δεν μετρούν στην περίμετρο!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, 'Δες το σχήμα «U» στο διπλανό σχήμα (όλες οι γωνίες είναι ορθές) και βρες την περίμετρό του: (Πρόσεξε τις δύο εσωτερικές κάθετες πλευρές της εσοχής!)',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        'Περίμετρος εξωτερικού ορθογωνίου = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm· αφού μετακινήσουμε προς τα πάνω τη βάση της εσοχής, περισσεύουν αριστερά και δεξιά 2 κάθετες πλευρές βάθους ' + nd + ' cm, άρα συνολική περίμετρος = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: 'Παράλειψη των δύο εσωτερικών πλευρών της εσοχής στην περίμετρο σχήματος U' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, 'Ένας ανθοκόμος φράζει κατά μήκος ενός μακριού τοίχου ένα ορθογώνιο παρτέρι μήκους ' + L + ' μέτρα και πλάτος ' + W + ' μέτρων (η πλευρά προς τον τοίχο δεν χρειάζεται πλέγμα). Πόσα μέτρα πλέγμα χρειάζονται το λιγότερο;',
        minFence + ' m', [(2 * (L + W)) + ' m', (2 * L + W) + ' m', (L + W) + ' m'],
        'Βάζοντας τη μεγαλύτερη πλευρά (' + L + ' μέτρα) στον τοίχο εξοικονομούμε πλέγμα: το λιγότερο χρειάζεται 1 μήκος + 2 πλάτη = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' m!',
        { mode: 'fill', trap: 'Περίφραξη μόνο 3 πλευρών στον τοίχο (η μεγάλη πλευρά στον τοίχο για οικονομία)' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'Ξετυλίγουμε ένα σύρμα που σχηματίζει ακριβώς ένα ορθογώνιο μήκους ' + L + ' cm και πλάτος ' + W + ' cm και το ξαναφτιάχνουμε σε τετράγωνο. Πόσα cm είναι η πλευρά αυτού του τετραγώνου;',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        'Το συνολικό μήκος του σύρματος (περίμετρος) μένει ίδιο = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm· Πλευρά τετραγώνου = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: 'Ανασχηματισμός σχήματος με ίδια περίμετρο' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, 'Από μια γωνία ενός τετράγωνου χαρτιού πλευράς ' + big + ' cm, κόβουμε ένα μικρό τετράγωνο πλευράς ' + cut + ' cm. Πόσα cm είναι η «περίμετρος» του χαρτιού σχήματος L που απομένει;',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'Όταν κόβουμε ένα μικρό τετράγωνο από τη γωνία, οι δύο νέες πλευρές της εσοχής ισούνται ακριβώς με τις δύο εξωτερικές πλευρές που κόπηκαν· μετά τη μετατόπιση, η περίμετρος μένει εντελώς ίδια, δηλαδή ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: 'Εσφαλμένη αντίληψη ότι η κοπή γωνίας μικραίνει την περίμετρο' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, 'Ένας ορθογώνιος πίνακας ανακοινώσεων έχει μήκος ' + L_m + ' μέτρα και πλάτος ' + W_cm + ' εκατοστά. Θέλουμε να κολλήσουμε διακοσμητική ταινία γύρω γύρω στο πλαίσιο. Πόσα «εκατοστά» ταινίας χρειάζονται συνολικά;',
        p + ' εκατοστά', [Math.round(2 * (L_m + W_cm)) + ' εκατοστά', (L_cm + W_cm) + ' εκατοστά', (p / 100) + ' εκατοστά'],
        L_m + ' m = ' + L_cm + ' εκατοστά· Περίμετρος = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' εκατοστά.',
        { mode: 'fill', trap: 'Μη μετατροπή μέτρων σε εκατοστά πριν τον υπολογισμό περιμέτρου' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'Κόβουμε ένα ορθογώνιο χαρτί μήκους ' + L + ' cm και πλάτος ' + W + ' cm στη μέση, παράλληλα προς το «πλάτος», σε δύο μικρότερα ορθογώνια. Κατά πόσα cm αυξάνεται το άθροισμα των περιμέτρων των δύο μικρών ορθογωνίων σε σχέση με την αρχική;',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        'Με μία τομή προστίθενται 2 νέες πλευρές κοπής μήκους ' + W + ' cm, άρα η συνολική περίμετρος αυξάνεται κατά ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: 'Η κοπή προσθέτει το μήκος δύο πλευρών τομής' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Από ένα ορθογώνιο χαρτόνι μήκους ' + L + ' cm και πλάτος ' + W + ' cm κόβουμε το μεγαλύτερο δυνατό τετράγωνο. Πόσα cm είναι η περίμετρος του μικρού ορθογωνίου που απομένει;',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        'Πλευρά μεγαλύτερου τετραγώνου = ' + W + ' cm· οι δύο πλευρές του μικρού ορθογωνίου που απομένει είναι ' + W + ' cm και (' + L + ' − ' + W + ') = ' + remW + ' cm· Περίμετρος = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: 'Δεν βρίσκουμε την περίμετρο του υπολοίπου αφαιρώντας τη μικρή περίμετρο από τη μεγάλη' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(Πρόβλημα σκέψης) Χρησιμοποιούμε 3 ολόιδια μικρά ορθογώνια (μήκους ' + L + ' cm και πλάτος ' + w + ' cm) δίπλα δίπλα για να φτιάξουμε ένα μεγάλο τετράγωνο. Κατά πόσα cm διαφέρει η περίμετρος κάθε μικρού ορθογωνίου από την περίμετρο του μεγάλου τετραγώνου;',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        'Πλευρά μεγάλου τετραγώνου = ' + L + ' cm, περίμετρος = ' + L + ' × 4 = ' + bigP + ' cm· Περίμετρος μικρού ορθογωνίου = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm· Διαφορά = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: 'Σχέση μήκους-πλάτους και σύγκριση περιμέτρου σε συνδυασμό σχημάτων' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, 'Δες το σχήμα και υπολόγισε το εμβαδόν αυτού του ορθογωνίου:',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        'Εμβαδόν ορθογωνίου = Μήκος × Πλάτος = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, 'Δες το σχήμα και υπολόγισε το εμβαδόν αυτού του τετραγώνου:',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        'Εμβαδόν τετραγώνου = Πλευρά × Πλευρά = ' + s + ' × ' + s + ' = ' + area + ' cm² (μην πολλαπλασιάσεις με το 4!).',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['Το εμβαδόν του δαπέδου μιας αίθουσας διδασκαλίας', 'Τετραγωνικά μέτρα (m²)', 'Τετραγωνικά εκατοστά (cm²)', 'μέτρα (m)', 'εκατοστά (cm)'],
        ['Το εμβαδόν μιας κάρτας μεταφορών', 'Τετραγωνικά εκατοστά (cm²)', 'Τετραγωνικά μέτρα (m²)', 'εκατοστά (cm)', 'μέτρα (m)'],
        ['Το εμβαδόν ενός γηπέδου μπάσκετ', 'Τετραγωνικά μέτρα (m²)', 'Τετραγωνικά εκατοστά (cm²)', 'μέτρα (m)', 'χιλιόμετρα (km)'],
        ['Το εμβαδόν του εξωφύλλου ενός τετραδίου μαθηματικών', 'Τετραγωνικά εκατοστά (cm²)', 'Τετραγωνικά μέτρα (m²)', 'εκατοστά (cm)', 'χιλιοστά (mm)']
      ]);
      return H.mkQ(1, 'Για να μετρήσουμε « ' + pack[0] + ' », ποια μονάδα μέτρησης είναι η πιο κατάλληλη;',
        pack[1], [pack[2], pack[3], pack[4]],
        'Για μεγάλα εμβαδά όπως αίθουσες/γήπεδα χρησιμοποιούμε τετραγωνικά μέτρα (m²)· για κάρτες/εξώφυλλα βιβλίων χρησιμοποιούμε τετραγωνικά εκατοστά (cm²).', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, 'Το εμβαδόν μιας ορθογώνιας αφίσας είναι ' + area + ' cm² και το μήκος της είναι ' + L + ' cm. Πόσα cm είναι το πλάτος της;',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        'Πλάτος = Εμβαδόν ÷ Μήκος = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, 'Το εμβαδόν ενός τετράγωνου πλακιδίου είναι ' + area + ' τετραγωνικά εκατοστά. Πόσα εκατοστά είναι η πλευρά του;',
        s + ' εκατοστά', [(area / 4) + ' εκατοστά', (area / 2) + ' εκατοστά', (s + 1) + ' εκατοστά'],
        'Επειδή ' + s + ' × ' + s + ' = ' + area + ', άρα η πλευρά είναι ' + s + ' εκατοστά (μην διαιρέσεις το εμβαδόν με το 4!).', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, 'Μία ορθογώνια αίθουσα υπολογιστών έχει μήκος ' + L + ' μέτρα και πλάτος ' + W + ' μέτρα. Πόσα τετραγωνικά μέτρα είναι το εμβαδόν του δαπέδου της;',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        'Εμβαδόν = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, 'Σε τετραγωνισμένο χαρτί όπου κάθε τετραγωνάκι έχει εμβαδόν 1 cm², ένα σχέδιο καλύπτει ' + cnt + ' ολόκληρα τετραγωνάκια και 4 μισά τετραγωνάκια. Πόσα cm² είναι το εμβαδόν αυτού του σχεδίου;',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        'Τα 4 μισά τετραγωνάκια κάνουν 2 ολόκληρα, άρα συνολικό εμβαδόν = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, 'Ένα ορθογώνιο έχει πλάτος ' + W + ' cm και το μήκος του είναι τριπλάσιο από το πλάτος του. Πόσα cm² είναι το εμβαδόν του;',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'Μήκος = ' + W + ' × 3 = ' + L + ' cm· Εμβαδόν = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, 'Ενώνουμε 2 ορθογώνια αυτοκόλλητα μήκους ' + L + ' cm και πλάτος ' + W + ' cm χωρίς επικάλυψη. Πόσα cm² είναι το συνολικό εμβαδόν;',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Χωρίς επικάλυψη προσθέτουμε απευθείας τα εμβαδά: ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'Ένα σαλόνι έχει μήκος ' + L + ' μέτρα και πλάτος ' + W + ' μέτρα, και η τοποθέτηση ξύλινου πατώματος κοστίζει ανά τετραγωνικό μέτρο ' + rate + ' δολάρια. Πόσα δολάρια πρέπει να πληρώσουμε συνολικά;',
        cost + ' ευρώ', [(2 * (L + W) * rate) + ' ευρώ', (area + rate) + ' ευρώ', (cost + rate) + ' ευρώ'],
        'Εμβαδόν = ' + L + ' × ' + W + ' = ' + area + ' m²· Κόστος = ' + area + ' × ' + rate + ' = ' + cost + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, 'Ένα τετράγωνο με πλευρά 8 cm και ένα ορθογώνιο με μήκος 10 cm και πλάτος 6 cm έχουν την ίδια περίμετρο (και τα δύο 32 cm). Ποιο έχει μεγαλύτερο εμβαδόν και κατά πόσα cm²;',
        'Το τετράγωνο είναι μεγαλύτερο κατά 4 cm²', ['Το ορθογώνιο είναι μεγαλύτερο κατά 4 cm²', 'Και τα δύο έχουν ίσο εμβαδόν', 'Το τετράγωνο είναι μεγαλύτερο κατά 8 cm²'],
        'Εμβαδόν τετραγώνου = 8 × 8 = 64 cm²· Εμβαδόν ορθογωνίου = 10 × 6 = 60 cm²· με ίση περίμετρο, το τετράγωνο έχει το μεγαλύτερο εμβαδόν (μεγαλύτερο κατά 4 cm²).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, 'Αν μεγαλώσουμε την πλευρά ενός τετραγώνου ώστε να γίνει ' + k + ' φορές μεγαλύτερη από την αρχική, πόσες φορές μεγαλύτερο θα γίνει το εμβαδόν του;',
        (k * k) + ' φορές', [k + ' φορές', (k * 4) + ' φορές', (k * 2) + ' φορές'],
        'Νέο εμβαδόν = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a², δηλαδή ' + (k * k) + ' φορές το αρχικό!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' τετραγωνικά μέτρα (' + m2 + ' m²) σε πόσα τετραγωνικά εκατοστά (cm²) ισούνται; (Πρόσεξε: η σχέση μετατροπής δεν είναι 100!)',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm, άρα 1 m² = 100 × 100 = 10 000 cm²· ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Λανθασμένη μετατροπή τετραγωνικών μέτρων σε τετραγωνικά εκατοστά επί 100' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, 'Η «περίμετρος» ενός τετράγωνου παρτεριού είναι ' + p + ' μέτρα. Πόσα τετραγωνικά μέτρα είναι το «εμβαδόν» του;',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'Πρώτα βρίσκουμε την πλευρά από την περίμετρο = ' + p + ' ÷ 4 = ' + s + ' μέτρα· έπειτα βρίσκουμε το εμβαδόν = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: 'Εύρεση εμβαδού τετραγώνου από την περίμετρο' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'Η περίμετρος ενός ορθογωνίου είναι ' + p + ' cm και το μήκος της είναι ' + L + ' cm, ποιο είναι το εμβαδόν του σε cm²;',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        'Πλάτος = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm· Εμβαδόν = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Εύρεση πλάτους από περίμετρο ορθογωνίου (παράλειψη διαίρεσης διά 2) πριν το εμβαδόν' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, 'Ένα τετράγωνο χαρτί χειροτεχνίας έχει εμβαδόν ' + area + ' τετραγωνικά εκατοστά, ποια είναι η «περίμετρός» του σε εκατοστά;',
        p + ' εκατοστά', [s + ' εκατοστά', (area / 2) + ' εκατοστά', (area) + ' εκατοστά'],
        'Πρώτα από ' + s + ' × ' + s + ' = ' + area + ' βρίσκουμε την πλευρά ' + s + ' cm· περίμετρος = ' + s + ' × 4 = ' + p + ' εκατοστά.',
        { mode: 'fill', trap: 'Εύρεση περιμέτρου από το εμβαδόν' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, 'Ένα ορθογώνιο μακρύ τραπέζι έχει μήκος ' + L_m + ' μέτρα και πλάτος ' + W_cm + ' εκατοστά· ποιο είναι το εμβαδόν της επιφάνειας του τραπεζιού σε τετραγωνικά εκατοστά;',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' εκατοστά· εμβαδόν = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Υπολογισμός εμβαδού χωρίς μετατροπή μέτρων και εκατοστών στην ίδια μονάδα' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'Από ένα ορθογώνιο χαρτί μήκους ' + L + ' cm και πλάτος ' + W + ' cm, κόβουμε το μεγαλύτερο δυνατό τετράγωνο· ποιο είναι το εμβαδόν του χαρτιού που απομένει σε cm²;',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        'Πλευρά μέγιστου τετραγώνου = πλάτος ' + W + ' cm· εμβαδόν που απομένει = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: 'Κόψιμο μέγιστου τετραγώνου και εύρεση εμβαδού που απομένει' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Μια ορθογώνια κουζίνα έχει μήκος ' + L_m + ' μέτρα και πλάτος ' + W_m + ' μέτρα, και θέλουμε να στρώσουμε το δάπεδο με τετράγωνα πλακάκια πλευράς ' + tileCm + ' εκατοστών. Πόσα πλακάκια χρειάζονται συνολικά;',
        tiles + ' μπισκότα', [(L_m * W_m) + ' μπισκότα', (tiles / 100) + ' μπισκότα', Math.round((L_m * W_m * 100) / tileCm) + ' μπισκότα'],
        'Πρώτα μετατρέπουμε στην ίδια μονάδα: μήκος ' + (L_m * 100) + ' cm χωράει ' + ((L_m * 100) / tileCm) + ' πλακάκια, πλάτος ' + (W_m * 100) + ' cm χωράει ' + ((W_m * 100) / tileCm) + ' πλακάκια· συνολικά χρειάζονται ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' μπισκότα.',
        { mode: 'word', trap: 'Μετατροπή μονάδων για πλακάκια δαπέδου (1 m² = 10000 cm²)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(Πρόβλημα σκέψης) Ένας ανθοκόμος έχει έναν φράχτη μήκους ' + len + ' μέτρων και θέλει να περιφράξει ένα ορθογώνιο παρτέρι (συμπεριλαμβανομένου του τετραγώνου) με πλευρές ακέραιο αριθμό μέτρων. Ποιο είναι το μέγιστο δυνατό εμβαδόν του παρτεριού σε τετραγωνικά μέτρα;',
        maxA + ' τετραγωνικά μέτρα', [(len * len) + ' τετραγωνικά μέτρα', ((s + 1) * (s - 1)) + ' τετραγωνικά μέτρα', ((s + 2) * (s - 2)) + ' τετραγωνικά μέτρα'],
        'Η περίμετρος είναι σταθερή στα ' + len + ' μέτρα, μήκος + πλάτος = ' + (len / 2) + ' μέτρα· όσο πιο κοντά είναι οι δύο αριθμοί, τόσο μεγαλύτερο είναι το γινόμενο, άρα όταν μήκος = πλάτος = ' + s + ' μέτρα (τετράγωνο), το εμβαδόν είναι μέγιστο: ' + s + ' × ' + s + ' = ' + maxA + ' τετραγωνικά μέτρα!',
        { mode: 'word', trap: 'Με ίση περίμετρο, το τετράγωνο έχει το μέγιστο εμβαδόν' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, 'Δες το πολύγωνο σχήματος L στο διπλανό σχήμα (όλες οι γωνίες είναι ορθές) και βρες το εμβαδόν του:',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Μέθοδος συμπλήρωσης: μεγάλο ορθογώνιο ' + L + ' × ' + W + ' = ' + (L * W) + ' cm², μείον το πάνω δεξιά κενό (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm², δίνει ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, 'Δες το σχήμα U στο διπλανό σχήμα (όλες οι γωνίες είναι ορθές) και βρες το εμβαδόν του:',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        'Μέθοδος συμπλήρωσης: εξωτερικό ορθογώνιο ' + L + ' × ' + W + ' - εσοχή ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, 'Μια ορθογώνια ξύλινη κορνίζα έχει εξωτερικό μήκος ' + L + ' cm, εξωτερικό πλάτος ' + W + ' cm, και στο κέντρο έχει ένα άνοιγμα μήκους ' + inL + ' cm και πλάτος ' + inW + ' cm για τη φωτογραφία. Ποιο είναι το εμβαδόν του ξύλινου πλαισίου σε cm²;',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        'Εμβαδόν ξύλινου πλαισίου = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, 'Μια πινακίδα σχήματος «Τ» αποτελείται από ένα οριζόντιο τμήμα στο πάνω μέρος μήκους ' + topL + ' cm και ύψους ' + topW + ' cm, και από έναν κατακόρυφο στύλο στο κάτω μέρος πλάτους ' + stemW + ' cm και ύψους ' + stemH + ' cm ενωμένα χωρίς επικάλυψη. Ποιο είναι το συνολικό εμβαδόν σε cm²;',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        'Μέθοδος διαχωρισμού: οριζόντιο τμήμα ' + (topL * topW) + ' + κατακόρυφος στύλος ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, 'Μια εξέδρα σχήματος ανάποδου Τ αποτελείται από ένα ορθογώνιο στο κάτω μέρος μήκους ' + botL + ' μέτρα και πλάτος ' + botH + ' μέτρων, και ένα προεξέχον τετράγωνο στο πάνω μέρος πλευράς ' + topS + ' μέτρων. Ποιο είναι το συνολικό εμβαδόν σε τετραγωνικά μέτρα;',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        'Μέθοδος διαχωρισμού: ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, 'Ενώνοντας δίπλα-δίπλα (χωρίς επικάλυψη) δύο τετράγωνα πλευράς ' + s1 + ' cm και πλευράς ' + s2 + ' cm, ποιο είναι το συνολικό εμβαδόν σε cm²;',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        'Συνολικό εμβαδόν = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, 'Μια πλάγια όψη σκάλας τριών σκαλοπατιών, όπου κάθε σκαλοπάτι έχει πλάτος ' + w + ' cm και τα ύψη των τριών σκαλοπατιών είναι διαδοχικά ' + h1 + ' cm, ' + (2 * h1) + ' cm και ' + (3 * h1) + ' cm. Ποιο είναι το συνολικό της εμβαδόν σε cm²;',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        'Κάθετη διαίρεση σε τρία ορθογώνια και πρόσθεση: ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, 'Από μια γωνία ενός τετράγωνου χαρτιού πλευράς ' + big + ' cm, κόβουμε από τις τέσσερις γωνίες από ένα μικρό τετράγωνο πλευράς ' + cut + ' cm. Ποιο είναι το εμβαδόν του χαρτονιού σχήματος σταυρού που απομένει σε cm²;',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        'Μέθοδος συμπλήρωσης: ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, 'Ένα ορθογώνιο μήκους ' + L + ' μέτρα και πλάτος ' + W + ' μέτρων πάρκο έχει στο κέντρο του μια τετράγωνη λίμνη πλευράς ' + pool + ' μέτρων, και το υπόλοιπο καλύπτεται με γρασίδι. Ποιο είναι το εμβαδόν του γρασιδιού σε τετραγωνικά μέτρα;',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        'Εμβαδόν γρασιδιού = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, 'Μια συμμετρική πινακίδα σχήματος «Η» έχει εξωτερικό μήκος ' + L + ' cm και ύψους ' + W + ' cm, και στο κέντρο του πάνω και του κάτω μέρους έχει από μία εσοχή πλάτους ' + nw + ' cm και βάθους ' + nd + ' cm. Ποιο είναι το εμβαδόν της πινακίδας σε cm²;',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        'Μέθοδος συμπλήρωσης: ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, 'Αν υπολογίσουμε το εμβαδόν του ίδιου πολυγώνου σχήματος L με τη «μέθοδο διαχωρισμού» και με τη «μέθοδο συμπλήρωσης», ποια μέθοδος δίνει μεγαλύτερο αποτέλεσμα;',
        'Και οι δύο μέθοδοι δίνουν ακριβώς το ίδιο εμβαδόν', ['Η μέθοδος διαχωρισμού δίνει μεγαλύτερο εμβαδόν', 'Η μέθοδος συμπλήρωσης δίνει μεγαλύτερο εμβαδόν', 'Εξαρτάται από το μέγεθος του σχήματος'],
        'Είτε χωρίσουμε το σχήμα και προσθέσουμε είτε συμπληρώσουμε και αφαιρέσουμε, μετράμε το ίδιο πολύγωνο, άρα το τελικό εμβαδόν είναι πάντα ίσο!', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, 'Ένα συμμετρικό σύμβολο σταυρού αποτελείται από 5 τετράγωνα, το καθένα με πλευρά ' + s + ' cm, ενωμένα χωρίς επικάλυψη· ποιο είναι το συνολικό του εμβαδόν σε cm²;',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        'Συνολικό εμβαδόν = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, 'Μια ορθογώνια έκταση μήκους ' + L + ' μέτρα και πλάτος ' + W + ' μέτρων με γρασίδι έχει στο κέντρο ένα οριζόντιο και ένα κατακόρυφο μονοπάτι πλάτους ' + rw + ' μέτρων σε σχήμα σταυρού. Ποιο είναι το συνολικό εμβαδόν του γρασιδιού που απομένει σε τετραγωνικά μέτρα; (Προσοχή να μην αφαιρεθεί δύο φορές η διασταύρωση!)',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        'Μετακινώντας τα μονοπάτια στην άκρη, το γρασίδι σχηματίζει ακριβώς ένα ορθογώνιο μήκους (' + L + '−' + rw + ') μέτρων και πλάτους (' + W + '−' + rw + ') μέτρων: ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (αν αφαιρέσουμε απευθείας τα δύο μονοπάτια, θα αφαιρέσουμε τη διασταύρωση μία επιπλέον φορά!).',
        { mode: 'fill', trap: 'Η διασταύρωση των σταυρωτών μονοπατιών δεν πρέπει να αφαιρείται δύο φορές' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, 'Ένα ορθογώνιο μήκους ' + inL + ' μέτρα και πλάτος ' + inW + ' μέτρων με παρτέρι περιβάλλεται εξωτερικά από ένα ομοιόμορφο χαλικόστρωτο μονοπάτι πλάτους ' + d + ' μέτρων. Ποιο είναι το εμβαδόν αυτού του χαλικόστρωτου μονοπατιού σε τετραγωνικά μέτρα;',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        'Εξωτερικά προσθέτουμε αριστερά, δεξιά, πάνω και κάτω από ' + d + ' μέτρα: εξωτερικό μήκος = ' + inL + '+2×' + d + ' = ' + outL + ' μέτρα, εξωτερικό πλάτος = ' + inW + '+2×' + d + ' = ' + outW + ' μέτρα· μονοπάτι = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (μην προσθέσετε μόνο 1 φορά το ' + d + '!)。',
        { mode: 'fill', trap: 'Στο εξωτερικό μονοπάτι προσθέτουμε το διπλάσιο πλάτος τόσο στο μήκος όσο και στο πλάτος' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, 'Τοποθετούμε πάνω στο τραπέζι δύο ορθογώνια χαρτόνια με εμβαδά ' + (L1 * W1) + ' cm² και ' + (L2 * W2) + ' cm² ώστε να επικαλύπτονται μερικώς· το εμβαδόν του κοινού τμήματος είναι ' + ov + ' cm². Ποιο είναι το συνολικό εμβαδόν του τραπεζιού που καλύπτεται σε cm²;',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'Καλυπτόμενο εμβαδόν = άθροισμα των δύο εμβαδών - εμβαδόν επικάλυψης = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: 'Για το καλυπτόμενο εμβαδόν αφαιρούμε την επικάλυψη μόνο 1 φορά' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, 'Συνέχεια με επικάλυψη: τα χαρτόνια Α και Β έχουν εμβαδά ' + a1 + ' cm² και ' + a2 + ' cm², και το εμβαδόν του τμήματος που επικαλύπτεται είναι ' + ov + ' cm². Ποιο είναι το συνολικό εμβαδόν των μονών τμημάτων των δύο χαρτονιών που «δεν επικαλύπτονται» σε cm²;',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'Μονό τμήμα Α = ' + a1 + '−' + ov + ', μονό τμήμα Β = ' + a2 + '−' + ov + ', σύνολο = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (για τα μονά τμήματα χωρίς επικάλυψη πρέπει να αφαιρέσουμε 2 φορές!).',
        { mode: 'fill', trap: 'Για τα μονά τμήματα χωρίς επικάλυψη πρέπει να αφαιρέσουμε την επικάλυψη 2 φορές' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'Ένα δωμάτιο σχήματος L αποτελείται από ένα αριστερό ορθογώνιο (πλάτος ' + topW + ' μέτρα, ύψος ' + W + ' μέτρα) και μια προεξοχή στα δεξιά (μήκος ' + (L - topW) + ' μέτρα, ύψος y μέτρα). Γνωρίζουμε ότι το συνολικό εμβαδόν όλου του δωματίου είναι ' + area + ' τετραγωνικά μέτρα· βρες το δεξί ύψος y:',
        rightH + ' m', [(W - rightH) + ' m', (rightH + 2) + ' m', Math.round(area / L) + ' m'],
        'Αριστερό εμβαδόν = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m²· δεξί εμβαδόν = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' m.',
        { mode: 'fill', trap: 'Εύρεση άγνωστης πλευράς από το σύνθετο εμβαδόν' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, 'Ένας ορθογώνιος τοίχος έχει μήκος ' + wallL + ' μέτρα, ύψος ' + wallH + ' μέτρα, και πάνω στον τοίχο υπάρχει μια πόρτα εμβαδού ' + doorA + ' m² και ένα παράθυρο εμβαδού ' + winA + ' m² (η πόρτα και το παράθυρο δεν χρειάζονται βάψιμο). Ποιο είναι το εμβαδόν του τοίχου που χρειάζεται βάψιμο σε τετραγωνικά μέτρα;',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'Εμβαδόν προς βάψιμο = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: 'Από το πραγματικό εμβαδόν προς βάψιμο πρέπει να αφαιρούνται πόρτες και παράθυρα' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Δες την κάτοψη μιας κοινοτικής αίθουσας σχήματος L στο διπλανό σχήμα (οι μονάδες είναι σε μέτρα). Θέλουμε να στρώσουμε αντιολισθητικό δάπεδο σε όλη την αίθουσα, με κόστος ανά τετραγωνικό μέτρο ' + rate + ' δολάρια. Πόσα δολάρια πρέπει να πληρώσουμε συνολικά;',
        cost + ' ευρώ', [(L * W * rate) + ' ευρώ', (2 * (L + W) * rate) + ' ευρώ', ((area + 10) * rate) + ' ευρώ'],
        'Εμβαδόν αίθουσας = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 τετραγωνικά μέτρα· συνολικό κόστος = 122 × ' + rate + ' = ' + cost + ' ευρώ.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: 'Πρώτα εύρεση εμβαδού με τη μέθοδο συμπλήρωσης και μετά πολλαπλασιασμός με την τιμή μονάδας' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Σε ένα ορθογώνιο χωράφι μήκους 22 μέτρων και πλάτους 16 μέτρων, ανοίχτηκαν «2 κατακόρυφοι δρόμοι» και «1 οριζόντιος δρόμος», ο καθένας πλάτους 2 μέτρων (χωρίζοντας το χωράφι σε 6 μικρότερα ορθογώνια). Ποιο είναι το συνολικό εμβαδόν του χωραφιού που απομένει σε τετραγωνικά μέτρα;',
        ans + ' τετραγωνικά μέτρα', [((L - rw) * (W - rw)) + ' τετραγωνικά μέτρα', (L * W - 2 * rw * W - rw * L) + ' τετραγωνικά μέτρα', (L * W) + ' τετραγωνικά μέτρα'],
        'Μέθοδος μετατόπισης και συνένωσης: το μήκος μείον 2 κατακόρυφους δρόμους = 22 - 2 × 2 = 18 μέτρα· το πλάτος μείον 1 οριζόντιο δρόμο = 16 - 2 = 14 μέτρα· χωράφι που απομένει = 18 × 14 = ' + ans + ' τετραγωνικά μέτρα!',
        { mode: 'word', trap: 'Μέθοδος μετατόπισης και συνένωσης για πολλούς οριζόντιους και κατακόρυφους δρόμους' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: 'βόρεια', opp: 'νότια' },
    { key: 'NE', name: 'βορειοανατολικά', opp: 'νοτιοδυτικά' },
    { key: 'E', name: 'ανατολικά', opp: 'δυτικά' },
    { key: 'SE', name: 'νοτιοανατολικά', opp: 'βορειοδυτικά' },
    { key: 'S', name: 'νότια', opp: 'βόρεια' },
    { key: 'SW', name: 'νοτιοδυτικά', opp: 'βορειοανατολικά' },
    { key: 'W', name: 'δυτικά', opp: 'ανατολικά' },
    { key: 'NW', name: 'βορειοδυτικά', opp: 'νοτιοανατολικά' }
  ];
  function genGridMap() {
    var ps = H.pickN(['σχολείο', 'βιβλιοθήκη', 'γυμναστήριο', 'πάρκο', 'σταθμός μετρό', 'εμπορικό κέντρο', 'κολυμβητήριο', 'Ταχυδρομείο', 'Κιόσκι'], 9);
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
      return H.mkQ(1, 'Δες τον χάρτη της γειτονιάς στο διπλανό σχήμα, « ' + place + ' » βρίσκεται από « ' + m.items.C + ' » — προς ποια κατεύθυνση βρίσκεται;',
        d.name, [d.opp, 'βόρεια', 'ανατολικά'],
        'Με κέντρο το ' + m.items.C + ' ως κέντρο κοιτώντας προς ' + place + ', βρίσκεται ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, 'Δες το σχήμα: τι βρίσκεται « ' + m.items.C + ' του» — ποιο μέρος είναι το [' + d.name + '];',
        m.items[d.key], bads,
        'Από ' + m.items.C + ' προς ' + d.name + ', είναι ακριβώς ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, 'Πώς ονομάζεται στα κινεζικά η κατεύθυνση ακριβώς ανάμεσα στην «Ανατολή» και τον «Νότο»;',
        'νοτιοανατολικά', ['Ανατολο-νότια', 'νοτιοδυτικά', 'βορειοανατολικά'],
        'Στα κινεζικά οι τέσσερις ενδιάμεσες κατευθύνσεις ξεκινούν «πρώτα από Ανατολή/Δύση και μετά Βορρά/Νότο»: Βορειοανατολικά, Νοτιοανατολικά, Βορειοδυτικά, Νοτιοδυτικά (στα αγγλικά και ελληνικά ισχύει το αντίστροφο: NE, SE, NW, SW).', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, 'Ποια κατεύθυνση είναι ακριβώς αντίθετη από « ' + d.name + ' » ποια είναι η εντελώς αντίθετη κατεύθυνση;',
        d.opp, [d.name, 'βόρεια', 'δυτικά'],
        'Η Ανατολή είναι απέναντι από τη Δύση και ο Νότος από τον Βορρά, άρα ' + d.name + ' έχει αντίθετη κατεύθυνση ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, 'Από τις οκτώ κύριες κατευθύνσεις, ξεκινώντας από « ' + DIR_MAP[idx].name + ' » και προχωρώντας δεξιόστροφα, ποια είναι η αμέσως επόμενη κατεύθυνση;',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        'Με δεξιόστροφη σειρά: Β→ΒΑ→Α→ΝΑ→Ν→ΝΔ→Δ→ΒΔ, η επόμενη είναι ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, 'Δες την εικόνα: ξεκινώντας από το « ' + m.items.C + ' » προς « ' + m.items[d.key] + ' », προς ποια κατεύθυνση πρέπει να κινηθείς;',
        d.name, [d.opp, 'βορειοανατολικά', 'νοτιοδυτικά'],
        'Από ' + m.items.C + ' προς ' + d.name + ' Ευθεία μπροστά ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Το πρωί ο ήλιος ανατέλλει από την Ανατολή· αν ' + H.pick(H.NAMES) + ' Το πρωί στέκεται με την πλάτη στον ήλιο. Προς ποια κατεύθυνση κοιτάζει;',
        isRise ? 'δυτικά' : 'δυτικά', ['ανατολικά', 'νότια', 'βόρεια'],
        'Ο ήλιος βρίσκεται στην ανατολή, άρα με την πλάτη στην ανατολή κοιτάζει ακριβώς απέναντι, προς τη δύση.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['βόρεια', 'Δεξιά', 'ανατολικά', 'δυτικά', 'νότια', 'βορειοανατολικά'],
        ['βόρεια', 'Αριστερά', 'δυτικά', 'ανατολικά', 'νότια', 'βορειοδυτικά'],
        ['ανατολικά', 'Δεξιά', 'νότια', 'βόρεια', 'δυτικά', 'νοτιοανατολικά'],
        ['νότια', 'Δεξιά', 'δυτικά', 'ανατολικά', 'βόρεια', 'νοτιοδυτικά']
      ]);
      return H.mkQ(1, 'Όταν κοιτάζεις προς « ' + pack[0] + ' », ποια κατεύθυνση είναι 【 ' + pack[1] + ' 】 σου;',
        pack[2], [pack[3], pack[4], pack[5]],
        'Φαντάσου ότι στρίβεις με «Βορρά πάνω, Νότο κάτω, Δύση αριστερά, Ανατολή δεξιά»: όταν κοιτάζεις προς ' + pack[0] + ', ' + pack[1] + ' είναι ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, 'Ποια κατεύθυνση βρίσκεται ακριβώς ανάμεσα στη «Δύση» και στον «Βορρά»;',
        'βορειοδυτικά', ['Δυτικοβόρεια', 'βορειοανατολικά', 'νοτιοδυτικά'],
        'Η κατεύθυνση ανάμεσα στη δύση και στον βορρά ονομάζεται βορειοδυτικά.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Δες το σχήμα: το « ' + m.items.NW + ' » βρίσκεται από « ' + m.items.SW + ' » — προς ποια κατεύθυνση βρίσκεται;',
        'βόρεια', ['νότια', 'βορειοδυτικά', 'νοτιοδυτικά'],
        m.items.NW + ' και ' + m.items.SW + ' βρίσκονται στην ίδια στήλη, ' + m.items.NW + ' είναι ακριβώς από πάνω, άρα βρίσκεται βόρεια!',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Δες το σχήμα: το « ' + m.items.NE + ' » βρίσκεται από « ' + m.items.NW + ' » — προς ποια κατεύθυνση βρίσκεται;',
        'ανατολικά', ['δυτικά', 'βορειοανατολικά', 'βορειοδυτικά'],
        m.items.NE + ' και ' + m.items.NW + ' βρίσκονται στην ίδια σειρά, ' + m.items.NE + ' είναι ακριβώς δεξιά, άρα βρίσκεται ανατολικά.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Δες την εικόνα: ξεκινώντας από το « ' + m.items.NW + ' » διαγώνια προς « ' + m.items.SE + ' », προς ποια κατεύθυνση κινείται;',
        'νοτιοανατολικά', ['βορειοδυτικά', 'βορειοανατολικά', 'νοτιοδυτικά'],
        'Η κίνηση διαγώνια από την πάνω αριστερή γωνία (βορειοδυτικά) προς την κάτω δεξιά γωνία (νοτιοανατολικά) έχει κατεύθυνση νοτιοανατολικά.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, 'Δες το σχήμα: το « ' + m.items.N + ' » βρίσκεται από « ' + m.items.W + ' » προς ποια κατεύθυνση βρίσκεται; (Προσοχή: το κέντρο είναι « ' + m.items.W + '"!)',
        'βορειοανατολικά', ['βορειοδυτικά', 'βόρεια', 'νοτιοδυτικά'],
        'Βάζουμε το σημείο παρατήρησης στο « ' + m.items.W + ' » και κοιτάζοντας πάνω δεξιά βλέπουμε το « ' + m.items.N + ' », άρα βρίσκεται βορειοανατολικά (μην πάρεις κατά λάθος ως κέντρο το ' + m.items.C + '!).',
        { mode: 'mc', svg: m.svg, trap: 'Μη κεντρικό σημείο αναφοράς (κέντρο είναι το σημείο αναφοράς της ερώτησης)' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' Ανάμεσα σε ' + pl[1] + ' βρίσκεται « ' + d.name + ' ». Τότε, ' + pl[1] + ' Ανάμεσα σε ' + pl[0] + ' σε ποια κατεύθυνση βρίσκεται;',
        d.opp, [d.name, 'βόρεια', 'ανατολικά'],
        'Κανόνας αντίθετων κατευθύνσεων: όταν αντιστρέφουμε τα σημεία, η κατεύθυνση αντιστρέφεται, ' + d.name + ' έχει αντίθετο το ' + d.opp + '。',
        { mode: 'mc', trap: 'Παράλειψη αντιστροφής κατεύθυνσης στα αντίστροφα σημεία' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, 'Δες το σχήμα: ποιο μέρος σε σχέση με το « ' + m.items.E + ' » βρίσκεται 【νοτιοδυτικά】;',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        'Με κέντρο το « ' + m.items.E + ' » κοιτάζοντας κάτω αριστερά (νοτιοδυτικά), βρίσκεται ακριβώς το « ' + m.items.S + ' » (όχι η κάτω αριστερή γωνία όλου του χάρτη ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: 'Σύγχυση της γωνίας του χάρτη με τα νοτιοδυτικά ενός σημείου' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, 'Δες το σχήμα: ο Νίκος ξεκινά από το « ' + m.items.SW + ' » και πηγαίνει πρώτα στο « ' + m.items.C + ' » και έπειτα στο « ' + m.items.N + ' ». Προς ποιες κατευθύνσεις κινήθηκε διαδοχικά σε αυτά τα δύο τμήματα;',
        'Πρώτα βορειοανατολικά και μετά βόρεια', ['Πρώτα νοτιοδυτικά και μετά βόρεια', 'Πρώτα ανατολικά και μετά βόρεια', 'Πρώτα βορειοανατολικά και μετά νότια'],
        'Από ' + m.items.SW + ' Διαγώνια πάνω δεξιά προς ' + m.items.C + ' είναι βορειοανατολικά, και μετά προς τα πάνω στο ' + m.items.N + ' είναι βόρεια.',
        { mode: 'mc', svg: m.svg, trap: 'Συνδυασμός κατευθύνσεων διαδοχικής διαδρομής' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, 'Σε έναν ειδικό χάρτη, το βέλος κατεύθυνσης δείχνει ότι ο «Βορράς» βρίσκεται προς τα 【αριστερά】 του χαρτιού. Ποια κατεύθυνση είναι προς τα 【πάνω】 του χαρτιού;',
        'ανατολικά', ['δυτικά', 'νότια', 'βόρεια'],
        'Περίστρεψε το χάρτη ώστε ο Βορράς να κοιτάζει πάνω, ή ακολούθησε δεξιόστροφα «Β→Α→Ν→Δ»: Βορράς αριστερά → Ανατολή πάνω → Νότος δεξιά → Δύση κάτω!',
        { mode: 'mc', trap: 'Δεξιόστροφος υπολογισμός σε χάρτη χωρίς Βορρά πάνω' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, 'Το δειλινό, όταν ο ήλιος δύει στη δύση, προς ποια κατεύθυνση θα δείχνει η σκιά του ιστού της σημαίας στην αυλή;',
        'ανατολικά', ['δυτικά', 'βόρεια', 'νότια'],
        'Το φως του ήλιου έρχεται από τη δύση, οπότε η σκιά πέφτει στην αντίθετη κατεύθυνση — ανατολικά!',
        { mode: 'mc', trap: 'Η κατεύθυνση της σκιάς είναι αντίθετη από την πηγή φωτός' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(Γρίφος) Δίνεται ότι: ' + pl[0] + ' Ανάμεσα σε ' + pl[1] + ' βρίσκεται 100 μέτρα ακριβώς βόρεια από ' + pl[2] + ' Ανάμεσα σε ' + pl[1] + ' βρίσκεται 100 μέτρα ακριβώς ανατολικά. Πού βρίσκεται ' + pl[2] + ' Ανάμεσα σε ' + pl[0] + ' σε ποια κατεύθυνση βρίσκεται;',
        'νοτιοανατολικά', ['βορειοανατολικά', 'βορειοδυτικά', 'νοτιοδυτικά'],
        'Κάνε ένα πρόχειρο σχέδιο: ' + pl[1] + ' βρίσκεται στην κάτω αριστερή ορθή γωνία, ' + pl[0] + ' είναι πάνω (βόρεια), ' + pl[2] + ' είναι δεξιά (ανατολικά). Από ' + pl[0] + ' και κοιτάς προς ' + pl[2] + ' είναι κάτω δεξιά, δηλαδή νοτιοανατολικά!',
        { mode: 'mc', trap: 'Εύρεση κατεύθυνσης σε ορθογώνιο τρίγωνο τριών σημείων' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(Πρόβλημα) Δες το σχήμα: ο Γιώργος ξεκινά από το « ' + m.items.SE + ' », προχωρά 1 τετράγωνο βόρεια, μετά 1 τετράγωνο βορειοδυτικά και τέλος 1 τετράγωνο νότια. Πού φτάνει στο τέλος;',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        'Βήμα προς βήμα: ' + m.items.SE + ' → (βόρεια) ' + m.items.E + ' → (βορειοδυτικά) ' + m.items.N + ' → (νότια) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: 'Εντοπισμός θέσης μετά από 3 διαδοχικές κινήσεις' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, 'Δες τον ρόμβο στο σχήμα. Ποια από τις παρακάτω ιδιότητες ισχύει «πάντα» για κάθε ρόμβο;',
        'Και οι τέσσερις πλευρές είναι ίσες μεταξύ τους και τα δύο ζεύγη απέναντι πλευρών είναι παράλληλα',
        ['Και οι τέσσερις γωνίες του είναι σίγουρα ορθές', 'Έχει μόνο ένα ζεύγος παράλληλων απέναντι πλευρών', 'Και οι τέσσερις πλευρές έχουν διαφορετικό μήκος'],
        'Ο ρόμβος έχει και τις τέσσερις πλευρές ίσες, δύο ζεύγη παράλληλων απέναντι πλευρών και ίσες απέναντι γωνίες· όμως οι τέσσερις γωνίες του δεν είναι απαραίτητα ορθές (μόνο το τετράγωνο έχει ίσες πλευρές και τέσσερις ορθές γωνίες).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, 'Δες το σχήμα: μία πλευρά ενός ρόμβου έχει μήκος ' + s + ' cm. Πόσα cm είναι η περίμετρός του;',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'Οι τέσσερις πλευρές του ρόμβου είναι ίσες, άρα περίμετρος = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Ένας χαρταετός σε σχήμα ρόμβου έχει περίμετρο ' + p + ' cm. Πόσα cm είναι το μήκος κάθε πλευράς του;',
        s + ' εκατοστά', [(p / 2) + ' εκατοστά', (p - 4) + ' εκατοστά', (s + 2) + ' εκατοστά'],
        'Οι τέσσερις πλευρές του ρόμβου είναι ίσες, άρα πλευρά = ' + p + ' ÷ 4 = ' + s + ' εκατοστά.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'Ρόμβος', 'Τραπέζιο', 'Ορθογώνιο', 'Τετράγωνο'],
        ['trap', 'Τραπέζιο', 'Παραλληλόγραμμο', 'Ρόμβος', 'Τετράγωνο'],
        ['para', 'Παραλληλόγραμμο', 'Τραπέζιο', 'Τετράγωνο', 'Ορθογώνιο']
      ]);
      return H.mkQ(1, 'Παρατήρησε τα γεωμετρικά χαρακτηριστικά του σχήματος. Ποιο είδος τετραπλεύρου είναι πιο πιθανό να είναι;',
        pack[1], [pack[2], pack[3], pack[4]],
        'Με βάση τα ζεύγη παράλληλων πλευρών και αν οι πλευρές είναι ίσες, το σχήμα είναι ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, 'Τι «κοινό» έχουν το τετράγωνο και ο κοινός ρόμβος;',
        'Και οι τέσσερις πλευρές είναι ίσες και έχουν δύο ζεύγη παράλληλων απέναντι πλευρών',
        ['Και οι τέσσερις γωνίες είναι πάντα ορθές', 'Έχουν μόνο 1 άξονα συμμετρίας', 'Έχουν μόνο ένα ζεύγος παράλληλων απέναντι πλευρών'],
        'Και τα δύο έχουν τέσσερις ίσες πλευρές και δύο ζεύγη παράλληλων απέναντι πλευρών· διαφέρουν στο ότι το τετράγωνο έχει τέσσερις ορθές γωνίες, ενώ ο κοινός ρόμβος έχει δύο αμβλείες και δύο οξείες γωνίες.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, 'Σύμφωνα με τους ορισμούς των τετραπλεύρων στα Μαθηματικά Δημοτικού του Χονγκ Κονγκ, ποια από τις παρακάτω προτάσεις είναι «σωστή»;',
        'Όλα τα τετράγωνα είναι ρόμβοι',
        ['Τα τετράγωνα δεν είναι ρόμβοι', 'Όλοι οι ρόμβοι είναι τετράγωνα', 'Όλα τα παραλληλόγραμμα είναι ρόμβοι'],
        'Ο ρόμβος ορίζεται ως «τετράπλευρο με τέσσερις ίσες πλευρές». Το τετράγωνο έχει τέσσερις ίσες πλευρές, άρα κάθε τετράγωνο είναι ένας ειδικός ρόμβος!', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, 'Σύμφωνα με τους ορισμούς των Μαθηματικών Δημοτικού του Χονγκ Κονγκ, σε ποια μεγάλη οικογένεια τετραπλεύρων ανήκει ο ρόμβος;',
        'Παραλληλόγραμμο', ['Ορθογώνιο', 'Τραπέζιο', 'Τετράγωνο'],
        'Ο ρόμβος έχει «δύο ζεύγη παράλληλων απέναντι πλευρών», άρα όλοι οι ρόμβοι ανήκουν στα παραλληλόγραμμα!', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, 'Γιατί το παραλληλόγραμμο «δεν ανήκει» στα τραπέζια;',
        'Επειδή το τραπέζιο έχει μόνο ένα ζεύγος παράλληλων απέναντι πλευρών, ενώ το παραλληλόγραμμο έχει δύο',
        ['Επειδή το παραλληλόγραμμο δεν έχει ορθές γωνίες', 'Επειδή το τραπέζιο δεν έχει ίσες πλευρές', 'Επειδή οι απέναντι πλευρές του παραλληλογράμμου δεν είναι ίσες'],
        'Στα Μαθηματικά Δημοτικού του Χονγκ Κονγκ ισχύει ο αυστηρός ορισμός: το τραπέζιο έχει «μόνο» ένα ζεύγος παράλληλων πλευρών, ενώ το παραλληλόγραμμο έχει δύο, άρα δεν περιέχει το ένα το άλλο.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, 'Σε έναν ρόμβο που καμία από τις τέσσερις γωνίες του δεν είναι ορθή, τι είδους γωνίες είναι οι τέσσερις εσωτερικές γωνίες του;',
        'Δύο οξείες γωνίες και δύο αμβλείες γωνίες (με ίσες τις απέναντι γωνίες)',
        ['Τρεις οξείες γωνίες και μία αμβλεία γωνία', 'Δύο ορθές γωνίες και δύο οξείες γωνίες', 'Και οι τέσσερις είναι αμβλείες γωνίες'],
        'Σε έναν κοινό ρόμβο οι απέναντι γωνίες είναι ίσες και οι διαδοχικές παραπληρωματικές, άρα έχει πάντα ένα ζεύγος ίσων οξειών γωνιών και ένα ζεύγος ίσων αμβλειών γωνιών.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'Το δελτοειδές (χαρταετός) έχει δύο ζεύγη ίσων «διαδοχικών πλευρών». Ποια είναι η μεγαλύτερη διαφορά του από τον ρόμβο;',
        'Ο ρόμβος έχει και τις τέσσερις πλευρές ίσες και τις απέναντι πλευρές παράλληλες, ενώ το κοινό δελτοειδές δεν έχει όλες τις πλευρές ίσες ούτε παράλληλες',
        ['Το δελτοειδές έχει δύο ζεύγη παράλληλων απέναντι πλευρών', 'Ο ρόμβος δεν έχει καμία ίση πλευρά', 'Το δελτοειδές είναι πάντα ορθογώνιο'],
        'Το δελτοειδές έχει μόνο δύο ζεύγη ίσων διαδοχικών πλευρών και συνήθως δεν έχει παράλληλες πλευρές, ενώ ο ρόμβος έχει όλες τις πλευρές ίσες και δύο ζεύγη παράλληλων απέναντι πλευρών.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'Αν σχεδιάσουμε τις δύο διαγωνίους ενός ρόμβου, ποια ιδιαίτερη ιδιότητα έχουν όταν τέμνονται;',
        'Είναι κάθετες μεταξύ τους και διχοτομούνται', ['Έχουν πάντα ακριβώς το ίδιο μήκος', 'Είναι παράλληλες μεταξύ τους και δεν τέμνονται', 'Δεν τέμνονται ποτέ στο κέντρο'],
        'Οι διαγώνιοι του ρόμβου είναι πάντα «κάθετες (90°)» και διχοτομούνται (όμως συνήθως δεν είναι ίσες· μόνο στο τετράγωνο είναι ίσες).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, 'Αν ενώσουμε 4 καλαμάκια ίδιου μήκους στις άκρες τους, ποια δύο είδη τετραπλεύρων μπορούμε να σχηματίσουμε;',
        'Τετράγωνο ή ρόμβο', ['Ορθογώνιο ή τραπέζιο', 'Κοινό παραλληλόγραμμο ή τραπέζιο', 'Τραπέζιο ή δελτοειδές'],
        'Τέσσερις ίσες πλευρές σχηματίζουν πάντα ρόμβο· αν οι τέσσερις γωνίες γίνουν ορθές, γίνεται τετράγωνο!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, 'Αν ένα τετράπλευρο είναι ταυτόχρονα «ορθογώνιο» και «ρόμβος», τι σχήμα είναι πάντα;',
        'Τετράγωνο', ['Κοινό παραλληλόγραμμο', 'Τραπέζιο', 'Δελτοειδές'],
        'Ορθογώνιο (4 ορθές γωνίες) ∩ Ρόμβος (4 ίσες πλευρές) = Τετράγωνο! Κλασικό θέμα διαγράμματος Venn.',
        { mode: 'mc', trap: 'Η τομή ορθογωνίου και ρόμβου είναι το τετράγωνο' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, 'Από τα πέντε σχήματα «τετράγωνο, ορθογώνιο, ρόμβος, τραπέζιο, δελτοειδές», ποια «ανήκουν πάντα» στα παραλληλόγραμμα; (Βαθμολογείται μόνο αν είναι όλα σωστά)',
        'Τετράγωνο, ορθογώνιο, ρόμβος',
        ['Μόνο τετράγωνο και ορθογώνιο', 'Τετράγωνο, ορθογώνιο, ρόμβος, τραπέζιο', 'Ορθογώνιο, ρόμβος, δελτοειδές'],
        'Το τετράγωνο, το ορθογώνιο και ο ρόμβος έχουν «δύο ζεύγη παράλληλων απέναντι πλευρών», άρα ανήκουν όλα στα παραλληλόγραμμα· το τραπέζιο έχει μόνο ένα ζεύγος και το δελτοειδές συνήθως κανένα.',
        { mode: 'mc', trap: 'Ταξινόμηση πολλαπλών κατηγοριών στα σύνολα τετραπλεύρων' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, 'Κρίνε αν είναι σωστή η πρόταση: «Ένα τετράπλευρο με τέσσερις ίσες πλευρές είναι πάντα τετράγωνο.»',
        'Λάθος, μπορεί να είναι και κοινός ρόμβος (χωρίς ορθές γωνίες)',
        ['Σωστό, μόνο το τετράγωνο έχει τέσσερις ίσες πλευρές', 'Λάθος, είναι πάντα τραπέζιο', 'Σωστό, αν οι πλευρές είναι ίσες και οι τέσσερις γωνίες είναι ορθές'],
        'Τέσσερις ίσες πλευρές εγγυώνται μόνο ότι είναι «ρόμβος»· πρέπει να έχει και «τέσσερις ορθές γωνίες» για να είναι τετράγωνο!',
        { mode: 'mc', trap: 'Παράλειψη της συνθήκης των ορθών γωνιών στο τετράγωνο' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'Αν σπρώξουμε ελαφρά πλάγια ένα κινητό πλαίσιο από καλαμάκια σε σχήμα «τετραγώνου» (ώστε οι γωνίες του να μην είναι πια 90°), τι είδους τετράπλευρο γίνεται;',
        'Ρόμβος', ['Ορθογώνιο', 'Τραπέζιο', 'Δελτοειδές'],
        'Αφού πλαγιάσει, οι τέσσερις πλευρές μένουν ίσες και τα δύο ζεύγη απέναντι πλευρών παράλληλα, αλλά δεν έχει πια ορθές γωνίες, άρα γίνεται «ρόμβος» (προσοχή: το ορθογώνιο όταν πλαγιάζει γίνεται κοινό παραλληλόγραμμο!).',
        { mode: 'mc', trap: 'Πλαγιασμένο τετράγωνο γίνεται ρόμβος (όχι ορθογώνιο)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'Αν ενώσουμε δύο ολόιδια «ισόπλευρα τρίγωνα» κατά μήκος μιας πλευράς τους, τι σχήμα είναι πάντα το μεγάλο τετράπλευρο που σχηματίζεται;',
        'Ρόμβος', ['Τετράγωνο', 'Τραπέζιο', 'Ορθογώνιο'],
        'Και οι 4 εξωτερικές πλευρές ισούνται με την πλευρά του ισόπλευρου τριγώνου (τέσσερις ίσες πλευρές), με γωνίες 60° και 120°, άρα είναι πάντα ρόμβος!',
        { mode: 'mc', trap: 'Δύο ισόπλευρα τρίγωνα σχηματίζουν ρόμβο' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'Εάν ένα παραλληλόγραμμο «έχει μία ορθή γωνία», πώς θα είναι οι άλλες τρεις γωνίες του;',
        'Και οι άλλες τρεις γωνίες θα είναι οπωσδήποτε ορθές (σχηματίζοντας ορθογώνιο ή τετράγωνο)',
        ['Θα έχει μόνο μία ορθή γωνία και τρεις αμβλείες γωνίες', 'Θα έχει δύο ορθές γωνίες και δύο οξείες γωνίες', 'Δεν μπορεί να προσδιοριστεί'],
        'Σε ένα παραλληλόγραμμο οι απέναντι γωνίες είναι ίσες και οι διαδοχικές γωνίες έχουν άθροισμα 180°. Αν μία είναι 90°, και οι υπόλοιπες τρεις είναι αναγκαστικά 90°!',
        { mode: 'mc', trap: 'Ένα παραλληλόγραμμο με μία γωνία 90° έχει όλες τις γωνίες του ορθές' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(Πρόβλημα) Ξετυλίγουμε ένα σύρμα που σχηματίζει ακριβώς ένα τετράγωνο με πλευρά ' + s + ' cm σε σχήμα ρόμβου ξεδιπλωθεί και σχηματίσει ορθογώνιο μήκους ' + L + ' cm, ποιο είναι το πλάτος αυτού του ορθογωνίου σε cm;',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        'Συνολικό μήκος σύρματος = περίμετρος ρόμβου = ' + s + ' × 4 = ' + p + ' cm· πλάτος ορθογωνίου = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: 'Μετατροπή ίσων πλευρών ρόμβου σε περίμετρο για εύρεση πλάτους ορθογωνίου' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(Προχωρημένος συλλογισμός) Μάντεψε το τετράπλευρο: ① Έχει δύο ζεύγη παράλληλων απέναντι πλευρών· ② Και οι τέσσερις πλευρές του έχουν ίσο μήκος· ③ Έχει ακριβώς μόνο 2 άξονες συμμετρίας. Ποιο είδος τετραπλεύρου είναι;',
        'Ρόμβος (όχι τετράγωνο)', ['Τετράγωνο', 'Ορθογώνιο', 'Τραπέζιο'],
        'Το τετράγωνο έχει 4 άξονες συμμετρίας, οπότε δεν πληροί το ③· το ορθογώνιο δεν έχει ίσες πλευρές, οπότε δεν πληροί το ②· μόνο ο γενικός ρόμβος πληροί και τις τρεις συνθήκες!',
        { mode: 'mc', trap: 'Χρήση του πλήθους αξόνων συμμετρίας για αποκλεισμό του τετραγώνου' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, 'Αν κόψουμε ένα τετράγωνο χαρτί κατά μήκος μίας διαγωνίου του, ποια δύο σχήματα θα προκύψουν;',
        'Δύο ισοσκελή ορθογώνια τρίγωνα', ['Δύο ισόπλευρα τρίγωνα', 'Δύο ορθογώνια', 'Δύο παραλληλόγραμμα'],
        'Το τετράγωνο έχει ίσες γειτονικές πλευρές που σχηματίζουν ορθή γωνία, οπότε αν κοπεί κατά μήκος της διαγωνίου προκύπτουν οπωσδήποτε δύο πανομοιότυπα ισοσκελή ορθογώνια τρίγωνα.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, 'Αν κόψουμε ένα ορθογώνιο χαρτί (όπου το μήκος δεν ισούται με το πλάτος) μία φορά κατά μήκος της διαγωνίου, ποια δύο σχήματα θα προκύψουν;',
        'Δύο ίσα ορθογώνια τρίγωνα', ['Δύο ισοσκελή ορθογώνια τρίγωνα', 'Δύο ισόπλευρα τρίγωνα', 'Δύο τραπέζια'],
        'Το ορθογώνιο έχει ορθές γωνίες αλλά άνισο μήκος και πλάτος, άρα κόβοντάς το κατά μήκος της διαγωνίου προκύπτουν δύο ίσα μη ισοσκελή ορθογώνια τρίγωνα.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'Χρησιμοποιώντας δύο πανομοιότυπα «ισοσκελή ορθογώνια τρίγωνα», ποιο από τα παρακάτω σχήματα είναι 【ΑΔΥΝΑΤΟ】 να σχηματιστεί;',
        'Τραπέζιο', ['Τετράγωνο', 'Μεγάλο ισοσκελές ορθογώνιο τρίγωνο', 'Παραλληλόγραμμο'],
        'Ενώνοντας τις υποτείνουσες σχηματίζεται τετράγωνο· ενώνοντας τις κάθετες πλευρές σχηματίζεται μεγάλο ισοσκελές ορθογώνιο τρίγωνο ή παραλληλόγραμμο, αλλά με δύο τέτοια τρίγωνα δεν μπορεί να σχηματιστεί τραπέζιο με μόνο ένα ζεύγος παράλληλων πλευρών.', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, 'Αν κόψουμε ένα παραλληλόγραμμο μία φορά κατά μήκος του «ύψους» του, προκύπτει ένα τρίγωνο και ποιο άλλο σχήμα;',
        'Ορθογώνιο τραπέζιο', ['Τετράγωνο', 'Ρόμβος', 'Ισόπλευρο τρίγωνο'],
        'Κόβοντας κατά μήκος του ύψους (που δεν περνά από δύο απέναντι κορυφές), αριστερά κόβεται ένα ορθογώνιο τρίγωνο και δεξιά μένει ένα ορθογώνιο τραπέζιο (αν περνούσε από απέναντι κορυφή θα προέκυπταν δύο ορθογώνια τρίγωνα).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, 'Αν κόψουμε ένα τετράγωνο χαρτί μία φορά κατά μήκος της γραμμής που ενώνει τα μέσα δύο απέναντι πλευρών, σε ποια δύο σχήματα θα χωριστεί;',
        'Δύο πανομοιότυπα ορθογώνια', ['Δύο τετράγωνα', 'Δύο τρίγωνα', 'Δύο ρόμβοι'],
        'Το πλάτος υποδιπλασιάζεται ενώ το μήκος μένει ίδιο, άρα προκύπτουν οπωσδήποτε δύο πανομοιότυπα ορθογώνια με μήκος διπλάσιο του πλάτους.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'Αν ενώσουμε δύο πανομοιότυπα «τραπέζια» γυρίζοντας το ένα ανάποδα, ποιο τετράπλευρο μπορούμε οπωσδήποτε να σχηματίσουμε;',
        'Παραλληλόγραμμο', ['Τετράγωνο', 'Ρόμβος', 'Πεντάγωνο'],
        'Ενώνοντας δύο ίσα τραπέζια με το ένα ανεστραμμένο προκύπτει οπωσδήποτε ένα παραλληλόγραμμο (αν είναι ορθογώνια τραπέζια μπορεί να σχηματιστεί και ορθογώνιο).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, 'Αν χωρίσουμε ένα «κανονικό εξάγωνο» ενώνοντας το κέντρο του με τις 6 κορυφές του, σε πόσα πανομοιότυπα ισόπλευρα τρίγωνα θα χωριστεί;',
        '6 αριθμοί', ['3 ημέρες', '4 αριθμοί', '8 ορθές γωνίες'],
        'Ένα κανονικό εξάγωνο χωρίζεται από το κέντρο του σε 6 ίσα ισόπλευρα τρίγωνα (κάθε επίκεντρη γωνία είναι 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, 'Αν κόψουμε ένα μεγάλο τετράγωνο σε μικρότερα τετράγωνα «απολύτως ίσου μεγέθους», ποιος είναι ο ελάχιστος αριθμός μικρών τετραγώνων;',
        '4 αριθμοί', ['2 νομίσματα', '3 ημέρες', '6 αριθμοί'],
        '2 × 2 = 4 ίσα μικρά τετράγωνα (με 2 ή 3 δεν μπορεί να σχηματιστεί τετράγωνο!).', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'Αν ενώσουμε δύο πανομοιότυπα «ορθογώνια τραπέζια» γυρίζοντας το ένα ανάποδα κατά μήκος της πλάγιας πλευράς τους, ποιο σχήμα θα σχηματιστεί οπωσδήποτε;',
        'Ορθογώνιο (ή τετράγωνο)', ['Ρόμβος', 'Τρίγωνο', 'Πεντάγωνο'],
        'Το ορθογώνιο τραπέζιο έχει ήδη δύο ορθές γωνίες· όταν ενωθούν οι πλάγιες πλευρές, και οι τέσσερις γωνίες γίνονται ορθές, οπότε σχηματίζεται ορθογώνιο (σε ειδική περίπτωση τετράγωνο).', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'Αν κόψουμε έναν ρόμβο κατά μήκος των «δύο διαγωνίων» του, πόσα και τι είδους τρίγωνα θα προκύψουν;',
        '4 πανομοιότυπα ορθογώνια τρίγωνα', ['4 ισόπλευρα τρίγωνα', '2 ισοσκελή τρίγωνα', '4 αμβλυγώνια τρίγωνα'],
        'Οι διαγώνιοι του ρόμβου είναι κάθετες μεταξύ τους και διχοτομούνται, άρα κόβοντάς τον προκύπτουν οπωσδήποτε 4 ίσα ορθογώνια τρίγωνα!', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, 'Αν κόψουμε ένα τρίγωνο μία φορά κατά μήκος μίας ευθείας παράλληλης προς τη βάση του, θα χωριστεί σε ένα μικρό τρίγωνο και ποιο άλλο σχήμα;',
        'Τραπέζιο', ['Παραλληλόγραμμο', 'Ορθογώνιο', 'Ρόμβος'],
        'Η τομή είναι παράλληλη προς τη βάση, άρα το κάτω τετράπλευρο έχει μόνο ένα ζεύγος παράλληλων απέναντι πλευρών, επομένως είναι τραπέζιο!', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, 'Ποια επίπεδα σχήματα περιλαμβάνει ένα παραδοσιακό κινεζικό «τάνγκραμ»;',
        '5 ισοσκελή ορθογώνια τρίγωνα, 1 τετράγωνο και 1 παραλληλόγραμμο',
        ['4 τρίγωνα, 2 τετράγωνα και 1 τραπέζιο', '5 ισόπλευρα τρίγωνα, 1 ορθογώνιο και 1 ρόμβο', '6 τρίγωνα και 1 τετράγωνο'],
        'Το τάνγκραμ αποτελείται από 7 κομμάτια: 2 μεγάλα, 1 μεσαίο και 2 μικρά ισοσκελή ορθογώνια τρίγωνα + 1 τετράγωνο + 1 παραλληλόγραμμο.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, 'Αν «κόψουμε μία γωνία» από ένα τριγωνικό χαρτί με μία ευθεία τομή, πόσες πλευρές το πολύ θα έχει το χαρτί που απομένει (τι πολύγωνο είναι);',
        'Τετράπλευρο (4 πλευρές)', ['Τρίγωνο (3 πλευρές)', 'Πεντάγωνο (5 πλευρές)', 'Εξάγωνο (6 πλευρές)'],
        'Κόβοντας μία γωνία, 1 αρχική κορυφή μετατρέπεται σε 2 νέες κορυφές, οπότε οι 3 πλευρές γίνονται 4 (τετράπλευρο)· αν η τομή περάσει από την απέναντι κορυφή, παραμένει τρίγωνο.',
        { mode: 'mc', trap: 'Κόβοντας μία γωνία προστίθεται μία πλευρά' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, 'Αν κόψουμε μία γωνία από ένα ορθογώνιο χαρτί με «μία ευθεία τομή», σε πολύγωνο πόσων πλευρών το πολύ μπορεί να μετατραπεί το υπόλοιπο μέρος;',
        'Πεντάγωνο', ['Τρίγωνο', 'Τετράπλευρο', 'Εξάγωνο'],
        'Κόβοντας μία γωνία ανάμεσα σε δύο γειτονικές πλευρές, από τις 4 γωνίες αφαιρείται 1 και προστίθενται 2 = 5 γωνίες (πεντάγωνο)! Ανάλογα με την τομή μπορεί να προκύψει τρίγωνο, τετράπλευρο ή πεντάγωνο.',
        { mode: 'mc', trap: 'Κόβοντας ένα ορθογώνιο με μία τομή προκύπτει το πολύ πεντάγωνο' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, 'Πόσα πανομοιότυπα «ισόπλευρα τρίγωνα» χρειάζονται τουλάχιστον για να σχηματιστεί ένα 【τραπέζιο】 χωρίς επικαλύψεις;',
        '3 ημέρες', ['2 νομίσματα', '4 αριθμοί', '6 αριθμοί'],
        '2 ισόπλευρα τρίγωνα σχηματίζουν «ρόμβο» (δύο ζεύγη παράλληλων πλευρών)· χρειάζονται 3 (τοποθετημένα όρθιο-ανάποδο-όρθιο στη σειρά) για να σχηματιστεί ισοσκελές τραπέζιο με μόνο ένα ζεύγος παράλληλων πλευρών!',
        { mode: 'mc', trap: '2 σχηματίζουν ρόμβο και όχι τραπέζιο· χρειάζονται 3' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'Για να ενώσουμε δύο πανομοιότυπα ορθογώνια ώστε να σχηματίσουν ένα τετράγωνο, αν το πλάτος κάθε ορθογωνίου είναι ' + w + ' cm, τότε πόσα cm πρέπει να είναι το μήκος κάθε ορθογωνίου;',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        'Τα δύο πλάτη δίπλα-δίπλα σχηματίζουν την πλευρά του νέου τετραγώνου (2 × ' + w + ' = ' + (2 * w) + ' cm), άρα το αρχικό μήκος πρέπει να είναι ακριβώς διπλάσιο από το πλάτος!',
        { mode: 'fill', trap: 'Όταν δύο ορθογώνια σχηματίζουν τετράγωνο, ισχύει μήκος = 2 × πλάτος' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'Έχουμε ένα ορθογώνιο χαρτί μήκους 18 cm και πλάτους 12 cm. Κάθε φορά κόβουμε από το χαρτί που απομένει το «μεγαλύτερο δυνατό τετράγωνο», μέχρι να τελειώσει όλο το χαρτί. Πόσα τετράγωνα μπορούν να κοπούν συνολικά;',
        '3 ημέρες', ['2 νομίσματα', '4 αριθμοί', '6 αριθμοί'],
        'Την 1η φορά κόβεται 1 τετράγωνο 12×12 (μένει 12×6)· τη 2η και 3η φορά το 12×6 κόβεται ακριβώς σε 2 τετράγωνα 6×6, σύνολο 1 + 2 = 3 τετράγωνα!',
        { mode: 'fill', trap: 'Βήμα προς βήμα παρακολούθηση διαδοχικής κοπής του μεγαλύτερου τετραγώνου' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, 'Αν κόψουμε ένα «οποιοδήποτε» τραπέζιο μία φορά κατά μήκος μίας διαγωνίου, σε ποια δύο σχήματα θα χωριστεί οπωσδήποτε;',
        'Δύο τρίγωνα (συνήθως με άνισο εμβαδόν)', ['Δύο πανομοιότυπα τρίγωνα', 'Ένα τρίγωνο και ένα παραλληλόγραμμο', 'Δύο μικρά τραπέζια'],
        'Οι δύο βάσεις του τραπεζίου δεν είναι ίσες, οπότε τα δύο τρίγωνα που χωρίζονται από τη διαγώνιο έχουν ίσο ύψος αλλά άνισες βάσεις· άρα είναι δύο τρίγωνα με άνισο εμβαδόν!',
        { mode: 'mc', trap: 'Λανθασμένη εντύπωση ότι η διαγώνιος του τραπεζίου το χωρίζει σε δύο ίσα τρίγωνα' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(Πρόβλημα σκέψης) Με 4 πανομοιότυπα ορθογώνια (καθένα μήκους ' + L + ' cm και πλάτος ' + W + ' cm) ενωμένα κυκλικά σε σχήμα ανεμόμυλου, σχηματίζεται ένα μεγάλο τετράγωνο πλευράς (' + L + ' + ' + W + ') cm, αφήνοντας στο κέντρο ένα μικρό κενό τετράγωνο. Ποιο είναι το εμβαδόν αυτού του μικρού τετραγώνου σε cm²;',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        'Πλευρά του κεντρικού κενού τετραγώνου = μήκος − πλάτος = ' + L + ' − ' + W + ' = ' + holeS + ' cm, εμβαδόν = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm² (μπορεί επίσης να επαληθευτεί με ' + bigS + '² − 4×' + L + '×' + W + ' ).',
        { mode: 'word', trap: 'Στο σχήμα ανεμόμυλου η πλευρά του κεντρικού κενού τετραγώνου είναι μήκος μείον πλάτος' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(Πρόβλημα σκέψης) Χρησιμοποιώντας 12 τετραγωνάκια πλευράς 1 cm για να σχηματίσουμε ένα πλήρες μεγάλο ορθογώνιο (χρησιμοποιώντας τα όλα), ποια διάταξη δίνει τη «μικρότερη περίμετρο»; Πόσα cm είναι αυτή η μικρότερη περίμετρος;',
        '3 cm × 4 cm, περίμετρος 14 cm', ['2 cm × 6 cm, περίμετρος 16 cm', '1 cm × 12 cm, περίμετρος 26 cm', '3 cm × 4 cm, περίμετρος 12 cm'],
        '12 = 1×12 (περίμετρος 26) = 2×6 (περίμετρος 16) = 3×4 (περίμετρος 14)· όσο πιο κοντά σε τετράγωνο είναι το σχήμα, τόσο μικρότερη η περίμετρος!',
        { mode: 'mc', trap: 'Σε σχήματα ίσου εμβαδού, όσο πιο κοντά είναι το μήκος και το πλάτος, τόσο μικρότερη η περίμετρος' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Κοίταξε το τετράγωνο στο διπλανό σχήμα. Πόσους άξονες συμμετρίας έχει συνολικά;',
        '4 πλευρές', ['2 πλευρές', '1 πλευρά', '8 άξονες'],
        'Το τετράγωνο έχει τον οριζόντιο, τον κατακόρυφο και τις δύο διαγωνίους, σύνολο 4 άξονες συμμετρίας.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Κοίταξε το ορθογώνιο στο διπλανό σχήμα (όπου το μήκος δεν ισούται με το πλάτος). Πόσους άξονες συμμετρίας έχει συνολικά;',
        '2 πλευρές', ['4 πλευρές', '1 πλευρά', '0'],
        'Το ορθογώνιο έχει μόνο 2 άξονες συμμετρίας, τον οριζόντιο και τον κατακόρυφο άξονα μέσων (όταν διπλώνεται κατά μήκος της διαγωνίου δεν συμπίπτει!).',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Κοίταξε το ισόπλευρο τρίγωνο στο διπλανό σχήμα. Πόσους άξονες συμμετρίας έχει συνολικά;',
        '3 πλευρές', ['1 πλευρά', '2 πλευρές', '6 άξονες'],
        'Και τα τρία ύψη του ισόπλευρου τριγώνου είναι άξονες συμμετρίας, σύνολο 3 άξονες.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Κοίταξε το γενικό ισοσκελές τρίγωνο (μη ισόπλευρο) στο διπλανό σχήμα. Πόσους άξονες συμμετρίας έχει συνολικά;',
        '1 πλευρά', ['2 πλευρές', '3 πλευρές', '0'],
        'Μόνο η ευθεία που περνά από την κορυφή και πέφτει κάθετα στο μέσο της βάσης είναι άξονας συμμετρίας, δηλαδή 1 άξονας.',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Κοίταξε τον γενικό ρόμβο (όχι τετράγωνο) στο διπλανό σχήμα. Πόσους άξονες συμμετρίας έχει συνολικά;',
        '2 πλευρές', ['4 πλευρές', '1 πλευρά', '0'],
        'Οι 2 διαγώνιοι του ρόμβου είναι οι 2 άξονες συμμετρίας του.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Κοίταξε το κανονικό πεντάγωνο στο διπλανό σχήμα. Πόσους άξονες συμμετρίας έχει συνολικά;',
        '5 άξονες', ['1 πλευρά', '2 πλευρές', '10 άξονες'],
        'Ένα κανονικό ν-γωνο έχει οπωσδήποτε ν άξονες συμμετρίας, άρα το κανονικό πεντάγωνο έχει 5 άξονες.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Κοίταξε το κανονικό εξάγωνο στο διπλανό σχήμα. Πόσους άξονες συμμετρίας έχει συνολικά;',
        '6 άξονες', ['3 πλευρές', '2 πλευρές', '12 άξονες'],
        'Το κανονικό εξάγωνο έχει 3 γραμμές που ενώνουν απέναντι κορυφές + 3 γραμμές που ενώνουν μέσα απέναντι πλευρών = 6 άξονες συμμετρίας.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, 'Πόσους άξονες συμμετρίας έχει συνολικά ένας κύκλος;',
        'Άπειρους', ['1 πλευρά', '2 πλευρές', '4 πλευρές'],
        'Κάθε ευθεία που περνά από το κέντρο του κύκλου (η ευθεία της διαμέτρου) είναι άξονας συμμετρίας του κύκλου, άρα έχει άπειρους!', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, 'Ποιο από τα παρακάτω κεφαλαία αγγλικά γράμματα είναι «αξονικά συμμετρικό σχήμα»; (Κρίνετε με βάση την τυπική έντυπη γραμματοσειρά)',
        good, ['F', 'N', 'Z'],
        'Το γράμμα ' + good + ' συμπίπτει πλήρως όταν διπλωθεί κατά μήκος της κατακόρυφης μεσαίας γραμμής· τα F, N, Z δεν έχουν άξονα συμμετρίας (τα N, Z έχουν μόνο περιστροφική συμμετρία).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', 'ημέρες', '大', 'Κυρ']);
      return H.mkQ(1, 'Ποιος από τους παρακάτω κινεζικούς χαρακτήρες (σε τυπική συμμετρική έντυπη μορφή) είναι αξονικά συμμετρικό σχήμα;',
        good, ['水', '心', '少'],
        '"' + good + ' » συμπίπτει πλήρως αριστερά και δεξιά όταν διπλωθεί κατά μήκος της κατακόρυφης μεσαίας γραμμής, άρα είναι αξονικά συμμετρικός χαρακτήρας.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, 'Πόσους άξονες συμμετρίας έχει συνολικά ένα «ημικύκλιο»;',
        '1 πλευρά', ['2 πλευρές', '0', 'Άπειρους'],
        'Μόνο η 1 μεσοκάθετος της διαμέτρου είναι άξονας συμμετρίας του ημικυκλίου (μην το μπερδέψετε με τον κύκλο που έχει άπειρους!).', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, 'Πόσους άξονες συμμετρίας έχει συνολικά ένα «ισοσκελές τραπέζιο»;',
        '1 πλευρά', ['2 πλευρές', '0', '4 πλευρές'],
        'Το ισοσκελές τραπέζιο έχει μόνο 1 κατακόρυφο άξονα συμμετρίας, αυτόν που ενώνει το μέσο της μικρής βάσης με το μέσο της μεγάλης βάσης.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, 'Κοίταξε το γενικό παραλληλόγραμμο στο διπλανό σχήμα (χωρίς όλες τις πλευρές ίσες και χωρίς ορθές γωνίες). Πόσους άξονες συμμετρίας έχει συνολικά; (Πολύ συχνή παγίδα!)',
        '0 άξονες (δεν είναι αξονικά συμμετρικό σχήμα)', ['2 πλευρές', '1 πλευρά', '4 πλευρές'],
        'Ένα γενικό παραλληλόγραμμο δεν συμπίπτει πλήρως αν διπλωθεί κατά μήκος οποιασδήποτε ευθείας! Έχει 0 άξονες συμμετρίας (μην το μπερδεύετε με την περιστροφική συμμετρία ή το ορθογώνιο!).',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: 'Λανθασμένη εντύπωση ότι το παραλληλόγραμμο έχει 2 άξονες συμμετρίας' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'Ο Γιώργος λέει: «Η διαγώνιος του ορθογωνίου το χωρίζει σε δύο ίσα τρίγωνα, άρα η διαγώνιος είναι και άξονας συμμετρίας του ορθογωνίου.» Είναι σωστή η άποψή του;',
        'Λάθος, όταν διπλωθεί κατά μήκος της διαγωνίου τα δύο τρίγωνα δεν συμπίπτουν πλήρως',
        ['Σωστό, επειδή τα δύο μέρη έχουν ίσο εμβαδόν', 'Σωστό, το ορθογώνιο έχει συνολικά 4 άξονες συμμετρίας', 'Λάθος, το ορθογώνιο έχει μόνο 1 άξονα συμμετρίας'],
        'Ίσο εμβαδόν δεν σημαίνει ότι συμπίπτουν στο δίπλωμα! Όταν διπλώσουμε ένα ορθογώνιο κατά μήκος της διαγωνίου του, οι κορυφές δεν συναντιούνται, άρα η διαγώνιος «δεν» είναι άξονας συμμετρίας (στο τετράγωνο είναι).',
        { mode: 'mc', trap: 'Λανθασμένη θεώρηση της διαγωνίου του ορθογωνίου ως άξονα συμμετρίας' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, 'Μεταξύ των παρακάτω τυπογραφικών κεφαλαίων λατινικών γραμμάτων, ποιο έχει ταυτόχρονα «2» άξονες συμμετρίας, έναν οριζόντιο και έναν κατακόρυφο;',
        good, ['A', 'E', 'S'],
        'Το γράμμα ' + good + ' Εφαρμόζει τέλεια τόσο με κατακόρυφο όσο και με οριζόντιο δίπλωμα (2 άξονες συμμετρίας)· τα A και E έχουν μόνο 1, ενώ το S έχει 0!',
        { mode: 'mc', trap: 'Τα S/N/Z συγχέονται εύκολα με αξονικά συμμετρικά σχήματα' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, 'Αφού διπλώσουμε ένα τετράγωνο χαρτί «1 φορά στη μέση», κόβουμε ένα ημικύκλιο πάνω στην πτυχή. Όταν ανοίξουμε τελείως το χαρτί, τι σχήμα θα έχει η τρύπα στη μέση;',
        'Κύκλος', ['Ημικύκλιο', 'Τετράγωνο', 'Τρίγωνο'],
        'Μετά το άνοιγμα από 1 δίπλωμα, τα δύο ημικύκλια ενώνονται συμμετρικά κατά μήκος της πτυχής και σχηματίζουν οπωσδήποτε έναν ολόκληρο κύκλο!',
        { mode: 'mc', trap: 'Συμμετρική αποκατάσταση χαρτιού μετά από δίπλωμα και κόψιμο' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, 'Ταξινόμησε τα σχήματα «κοινό παραλληλόγραμμο, τετράγωνο, ισοσκελές τραπέζιο, ορθογώνιο» κατά πλήθος αξόνων συμμετρίας από τους περισσότερους προς τους λιγότερους (βαθμολογείται μόνο αν είναι όλα σωστά):',
        'Τετράγωνο ＞ Ορθογώνιο ＞ Ισοσκελές τραπέζιο ＞ Κοινό παραλληλόγραμμο',
        ['Τετράγωνο ＞ Ορθογώνιο ＞ Κοινό παραλληλόγραμμο ＞ Ισοσκελές τραπέζιο',
         'Τετράγωνο ＞ Ισοσκελές τραπέζιο ＞ Ορθογώνιο ＞ Κοινό παραλληλόγραμμο',
         'Ορθογώνιο ＞ Τετράγωνο ＞ Ισοσκελές τραπέζιο ＞ Κοινό παραλληλόγραμμο'],
        'Ο αριθμός αξόνων συμμετρίας κατά σειρά είναι: Τετράγωνο (4) ＞ Ορθογώνιο (2) ＞ Ισοσκελές τραπέζιο (1) ＞ Κοινό παραλληλόγραμμο (0).',
        { mode: 'mc', trap: 'Ταξινόμηση τετραπλεύρων κατά αριθμό αξόνων συμμετρίας (το παραλληλόγραμμο έχει 0)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, 'Σε ένα αξονικά συμμετρικό σχήμα, τα σημεία A και B είναι συμμετρικά σημεία. Αν η κάθετη απόσταση του σημείου A από τον άξονα συμμετρίας είναι ' + d + ' cm, ποια είναι η απόσταση μεταξύ των σημείων A και B σε cm;',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        'Τα δύο συμμετρικά σημεία βρίσκονται εκατέρωθεν του άξονα συμμετρίας σε ίση απόσταση από αυτόν, άρα η απόσταση AB = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: 'Η απόσταση μεταξύ συμμετρικών σημείων είναι 2 φορές η απόσταση από τον άξονα' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(Γρίφος) Διπλώνουμε ένα τετράγωνο χαρτί πρώτα αριστερά-δεξιά και μετά πάνω-κάτω (συνολικά 2 διπλώματα), και έπειτα κόβουμε ένα μικρό τρίγωνο στη «γωνία χωρίς πτυχή». Όταν ανοίξουμε τελείως το χαρτί, τι θα συμβεί;',
        'Θα λείπει από ένα μικρό τρίγωνο σε καθεμία από τις τέσσερις εξωτερικές γωνίες (θα γίνει οκτάγωνο)',
        ['Θα εμφανιστεί μια τρύπα σε σχήμα ρόμβου ακριβώς στο κέντρο', 'Μόνο σε δύο γωνίες θα λείπει τρίγωνο', 'Θα εμφανιστούν τέσσερις μικρές τρύπες στο κέντρο'],
        'Η γωνία χωρίς πτυχή αντιστοιχεί στις «τέσσερις εξωτερικές γωνίες» του μεγάλου τετραγώνου όταν ανοιχτεί, άρα κόβονται και οι τέσσερις γωνίες ταυτόχρονα· μόνο αν κόψουμε στο «σημείο τομής των δύο πτυχών (κεντρική γωνία)» σχηματίζεται τρύπα ρόμβου στο κέντρο!',
        { mode: 'mc', trap: 'Διπλό δίπλωμα: κόψιμο εξωτερικής γωνίας έναντι κεντρικής γωνίας' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(Πρόβλημα) Ένα αξονικά συμμετρικό εξάγωνο χωρίζεται από έναν κατακόρυφο άξονα συμμετρίας σε δύο ίσα μέρη, αριστερό και δεξί. Γνωρίζουμε ότι τα μήκη των τριών εξωτερικών πλευρών του αριστερού μισού (χωρίς τον ίδιο τον άξονα συμμετρίας) είναι ' + top + ' cm, ' + side + ' cm και ' + bot + ' cm. Ποια είναι η περίμετρος ολόκληρου του συμμετρικού σχήματος σε cm;',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        'Το αριστερό και το δεξί μέρος είναι απόλυτα συμμετρικά, άρα το συνολικό μήκος της εξωτερικής περιμέτρου του δεξιού μισού ισούται με του αριστερού: (' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: 'Ο ίδιος ο άξονας συμμετρίας είναι εσωτερικός και δεν προσμετράται στην περίμετρο' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['Βιβλίο ιστοριών', 'Κόμικς', 'Επιστημονικά βιβλία', 'Εγκυκλοπαίδειες', 'Βιβλία ιστορίας'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, 'Αριθμός βιβλίων') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, 'Σύμφωνα με το διπλανό ραβδόγραμμα, πόσα « ' + b.cats[idx] + ' » έχει η βιβλιοθήκη;',
        b.vals[idx] + ' βιβλία', [(b.vals[idx] / 10) + ' βιβλία', (b.vals[idx] + 10) + ' βιβλία', (b.vals[idx] - 10) + ' βιβλία'],
        'Κάθε υποδιαίρεση στον κατακόρυφο άξονα αντιστοιχεί σε 10 βιβλία, ' + b.cats[idx] + ' καλύπτει ' + (b.vals[idx] / 10) + ' τετράγωνα = ' + b.vals[idx] + ' βιβλία.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, 'Σύμφωνα με το διπλανό ραβδόγραμμα, όπου 1 υποδιαίρεση στον κατακόρυφο άξονα αντιστοιχεί σε 50 βιβλία, πόσα « ' + b.cats[idx] + ' » υπάρχουν;',
        b.vals[idx] + ' βιβλία', [(b.vals[idx] / 50) + ' βιβλία', (b.vals[idx] + 50) + ' βιβλία', (b.vals[idx] / 5) + ' βιβλία'],
        b.cats[idx] + ' Ευθυγραμμίζεται στον κατακόρυφο άξονα με το ' + b.vals[idx] + ' βιβλία.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, 'Σύμφωνα με το διπλανό ραβδόγραμμα, πόσα « ' + b.cats[idx] + ' » υπάρχουν;',
        b.vals[idx] + ' βιβλία', [(b.vals[idx] / 100) + ' βιβλία', (b.vals[idx] / 10) + ' βιβλία', (b.vals[idx] + 100) + ' βιβλία'],
        'Κάθε 1 υποδιαίρεση στον κατακόρυφο άξονα αντιστοιχεί σε 100 βιβλία, άρα είναι ' + b.vals[idx] + ' βιβλία.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, 'Παρατήρησε το διπλανό ραβδόγραμμα: σε πόσα βιβλία αντιστοιχεί «1 μεγάλη υποδιαίρεση» στον κατακόρυφο άξονα;',
        step + ' βιβλία', [(step * 2) + ' βιβλία', (step / 2) + ' βιβλία', (step * 5) + ' βιβλία'],
        'Βλέπουμε στον κατακόρυφο άξονα ότι από το 0 έως την πρώτη γραμμή κλίμακας είναι ' + step + ', άρα κάθε τετράγωνο αντιστοιχεί σε ' + step + ' βιβλία.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, 'Σύμφωνα με το σχήμα, ποια είναι η διαφορά στον αριθμό βιβλίων μεταξύ του είδους με τα «περισσότερα» και του είδους με τα «λιγότερα» βιβλία;',
        diff + ' βιβλία', [(mx + mn) + ' βιβλία', mx + ' βιβλία', (diff / step) + ' βιβλία'],
        'Περισσότερα ' + mx + ' βιβλία - λιγότερα ' + mn + ' βιβλία = ' + diff + ' βιβλία.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Σύμφωνα με το σχήμα, πόσα βιβλία υπάρχουν «συνολικά» από αυτά τα τέσσερα είδη;',
        sum + ' βιβλία', [(sum - b.vals[0]) + ' βιβλία', (sum + step) + ' βιβλία', (sum / step) + ' βιβλία'],
        'Σύνολο = ' + b.vals.join(' + ') + ' = ' + sum + ' βιβλία.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, 'Πριν φτιάξεις ένα ραβδόγραμμα όπου «μία υποδιαίρεση αντιστοιχεί σε 10», στρογγυλοποίησε τον αριθμό « ' + n + ' » στην πλησιέστερη δεκάδα. Ποιο είναι το αποτέλεσμα;',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        'Κοιτάμε το ψηφίο των μονάδων για να στρογγυλοποιήσουμε στη δεκάδα: ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, 'Πριν φτιάξεις ένα ραβδόγραμμα όπου «μία υποδιαίρεση αντιστοιχεί σε 100», στρογγυλοποίησε τον αριθμό « ' + n + ' » στην πλησιέστερη εκατοντάδα. Ποιο είναι το αποτέλεσμα;',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        'Κοιτάμε το ψηφίο των δεκάδων (από 5 και πάνω στρογγυλοποιούμε προς τα πάνω, κάτω από 5 προς τα κάτω): ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, 'Σε ένα ραβδόγραμμα όπου «μία υποδιαίρεση αντιστοιχεί σε ' + step + ' άτομα», για να παραστήσουμε ' + val + ' άτομα, πόσα τετράγωνα ύψος πρέπει να έχει η ράβδος;',
        grids + ' τετραγωνάκια', [(grids * 2) + ' τετραγωνάκια', (grids + 1) + ' τετραγωνάκια', (val / 10) + ' τετραγωνάκια'],
        val + ' ÷ ' + step + ' = ' + grids + ' τετραγωνάκια.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, 'Σύμφωνα με το σχήμα, πόσα βιβλία είναι συνολικά τα « ' + b.cats[0] + ' » και το « ' + b.cats[2] + ' »;',
        sum + ' βιβλία', [Math.abs(b.vals[0] - b.vals[2]) + ' βιβλία', (sum + 50) + ' βιβλία', (b.vals[1] + b.vals[3]) + ' βιβλία'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' βιβλία.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, 'Αν τα τέσσερα στατιστικά δεδομένα είναι 280, 420, 590 και 710, και ο κατακόρυφος άξονας του ραβδογράμματος έχει ύψος μόνο 8 υποδιαιρέσεις, ποια κλίμακα είναι η καταλληλότερη;',
        '1 υποδιαίρεση = 100', ['1 υποδιαίρεση = 10', '1 υποδιαίρεση = 20', '1 υποδιαίρεση = 50'],
        'Το μεγαλύτερο δεδομένο είναι 710, άρα οι 8 υποδιαιρέσεις πρέπει να χωρούν τουλάχιστον 800: 8 × 100 = 800 (με 1 υποδιαίρεση = 50 φτάνουμε το πολύ μέχρι το 400, που δεν αρκεί!).', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, 'Σύμφωνα με το διπλανό ραβδόγραμμα επισκεπτών, ο αριθμός επισκεπτών την Πέμπτη είναι πόσες φορές ο αριθμός επισκεπτών τη Δευτέρα;',
        '4 φορές', ['3 φορές', '2 φορές', '300 φορές'],
        'Πέμπτη 400 άτομα ÷ Δευτέρα 100 άτομα = 4 φορές.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, 'Αριθμός ατόμων') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['μήλο', 'πορτοκάλι', 'Αχλάδι', 'Σταφύλι'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, 'Σύμφωνα με το σχήμα (κάθε 1 μεγάλη υποδιαίρεση στον κατακόρυφο άξονα αντιστοιχεί σε 100 τεμάχια), η στήλη για τα « ' + cats[idx] + ' » που πουλήθηκαν βρίσκεται ακριβώς στη μέση ανάμεσα σε δύο οριζόντιες γραμμές (μισή υποδιαίρεση). Πόσα τεμάχια αντιπροσωπεύει;',
        vals[idx] + ' μήλα', [(vals[idx] - 45) + ' μήλα', (vals[idx] + 50) + ' μήλα', (vals[idx] - 50) + ' μήλα'],
        'Κάθε 1 υποδιαίρεση αντιστοιχεί σε 100 τεμάχια, άρα «μισή υποδιαίρεση» αντιστοιχεί σε 50 τεμάχια (όχι 5!), ' + cats[idx] + ' ποια ημερομηνία είναι στον ' + vals[idx] + ' μήλα.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Τεμάχια'), trap: 'Λάθος ανάγνωση της μισής υποδιαίρεσης μεγάλης κλίμακας ως 5 ή 0.5' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, 'Κατά την κατασκευή ραβδογράμματος όπου «1 υποδιαίρεση = 50», στρογγυλοποίησε τον αριθμό « ' + pack[0] + ' » στο πλησιέστερο πολλαπλάσιο του «50». Σε ποιον αριθμό πρέπει να σχεδιαστεί;',
        pack[1], [pack[2], pack[3], pack[4]],
        'Συγκρίνουμε την απόσταση του ' + pack[0] + ' από το προηγούμενο και το επόμενο πολλαπλάσιο του 50· το πλησιέστερο είναι ' + pack[1] + '。',
        { mode: 'mc', trap: 'Στρογγυλοποίηση στο πλησιέστερο πολλαπλάσιο του 50 (όχι δεκάδα/εκατοντάδα)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, 'Στρογγυλοποίησε τον αριθμό « ' + n + ' » στην πλησιέστερη δεκάδα. Ποιο είναι το αποτέλεσμα; (Προσοχή στο διαδοχικό κρατούμενο!)',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        'Οι μονάδες είναι 5 ή περισσότερο, οπότε δίνουν +1 στις δεκάδες· στις δεκάδες 9 + 1 = 10, οπότε δίνουν +1 στις εκατοντάδες και προκύπτει ' + ans + '!',
        { mode: 'fill', trap: 'Στρογγυλοποίηση με διαδοχικό κρατούμενο στο 9' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['Μίνι μπας', 'Λεωφορείο', 'Μετρό', 'Περπάτημα'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, 'Το διπλανό ραβδόγραμμα δείχνει τα μέσα μεταφοράς των μαθητών προς το σχολείο. Τι κλάσμα του συνόλου των μαθητών παίρνει το «Μετρό»; (Απλοποίησε το κλάσμα σε ανάγωγο)',
        '2/5', ['1/2', '3/10', '2/3'],
        'Σύνολο μαθητών = 50 + 150 + 200 + 100 = 500 μαθητές· Μετρό 200 μαθητές, άρα 200/500 = 2/5.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, 'Αριθμός ατόμων'), trap: 'Ανάγνωση διαγράμματος χωρίς εύρεση του συνόλου και απλοποίηση κλάσματος' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['Τμήμα Α', 'Τμήμα Β', 'Τμήμα Γ'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, 'Το διπλανό σχήμα δείχνει τα ποσά που συγκέντρωσαν τα τμήματα Δ\' Δημοτικού Α, Β και Γ. Γνωρίζουμε ότι τα τέσσερα τμήματα Α, Β, Γ και Δ συγκέντρωσαν συνολικά ' + tot + ' €. Πόσα € συγκέντρωσε το τμήμα Δ που λείπει από το γράφημα;',
        dVal + ' ευρώ', [(tot - v[0] - v[1]) + ' ευρώ', (dVal + 50) + ' ευρώ', (v[0] + v[1] + v[2]) + ' ευρώ'],
        'Σύνολο τμημάτων Α, Β, Γ = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' €· Τμήμα Δ = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' ευρώ.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, 'Ποσό (€)'), trap: 'Εύρεση της τιμής της στήλης που λείπει' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['Ιανουάριος', 'Φεβρουάριος', 'Μάρτιος', 'Απρίλιος'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, 'Σύμφωνα με το σχήμα, πόσα τεμάχια πουλήθηκαν συνολικά τους μήνες με πωλήσεις «λιγότερες από 250 τεμάχια»;',
        '350 τεμάχια', ['650 τεμάχια', '1000 τεμάχια', '200 τεμάχια'],
        'Λιγότερα από 250 τεμάχια είχαν ο Ιανουάριος (150) και ο Μάρτιος (200), συνολικά 150 + 200 = 350 τεμάχια.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Τεμάχια'), trap: 'Πρόσθεση μόνο των μηνών που πληρούν τη συνθήκη' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['σοκολάτα', 'Φράουλα', 'Μάτσα', 'Βανίλια'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Το διπλανό σχήμα δείχνει τα κυπελλάκια παγωτού τεσσάρων γεύσεων που πούλησε ένα ζαχαροπλαστείο σε μία εβδομάδα. Κάθε κυπελλάκι κοστίζει ' + price + ' €. Πόσα € εισέπραξε συνολικά το ζαχαροπλαστείο από τα παγωτά αυτή την εβδομάδα;',
        tot.toLocaleString('en-US') + ' ευρώ',
        [(250 * price).toLocaleString('en-US') + ' ευρώ', (700 + price) + ' ευρώ', ((700 - 100) * price).toLocaleString('en-US') + ' ευρώ'],
        'Σύνολο κυπελλακίων = 200 + 150 + 100 + 250 = 700 κυπελλάκια· Συνολικά έσοδα = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' ευρώ.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'Κυπελλάκια'), trap: 'Ανάγνωση ραβδογράμματος μεγάλων αριθμών και πολλαπλασιασμός με την τιμή μονάδας' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(Γρίφος) Αφού ο αριθμός επισκεπτών ενός σχολείου στρογγυλοποιήθηκε στην πλησιέστερη εκατοντάδα, σχεδιάστηκε στο ραβδόγραμμα ως ' + r + ' άτομα. Ποιος μπορεί να ήταν ο «μεγαλύτερος» και ποιος ο «μικρότερος» πραγματικός αριθμός επισκεπτών;',
        'Περισσότερα ' + maxOrig + ' άτομα, ελάχιστος ' + minOrig + ' άτομα',
        ['Περισσότερα ' + (r + 50) + ' άτομα, ελάχιστος ' + (r - 50) + ' άτομα',
         'Περισσότερα ' + (r + 40) + ' άτομα, ελάχιστος ' + (r - 40) + ' άτομα',
         'Περισσότερα ' + (r + 49) + ' άτομα, ελάχιστος ' + (r - 49) + ' άτομα'],
        'Για στρογγυλοποίηση στην εκατοντάδα κοιτάμε τις δεκάδες: ο μικρότερος είναι ' + minOrig + ' (το 5 στις δεκάδες στρογγυλοποιείται προς τα πάνω σε ' + r + ')· ο μεγαλύτερος είναι ' + maxOrig + ' (το 4 στις δεκάδες στρογγυλοποιείται προς τα κάτω σε ' + r + ', όχι ' + (r + 50) + '!)。',
        { mode: 'mc', trap: 'Εύρεση ανώτερου και κατώτερου ορίου από στρογγυλοποίηση (+49 / -50)' });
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
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512· 64 × 40 = 2560· 512 + 2560 = 3072. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Πολλαπλασιασμός διψήφιου με διψήφιο με κρατούμενο",null],[1,"70 × 136 = ?","9520",[],"Υπολογίστε πρώτα 7 × 136 = 952 και μετά προσθέστε ένα 0 στο τέλος για να πάρετε 9520. | Βαθμολόγηση: Η παράλειψη του τελικού 0 βαθμολογείται με 0.","fill","Πολλαπλασιασμός τριψήφιου αριθμού με πολλαπλάσιο του 10 (τελικό μηδέν)",null],[2,"Χρησιμοποιήστε μια έξυπνη μέθοδο πολλαπλασιασμού για να συμπληρώσετε τα κενά: 32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4, 4000",[],"Αναλύστε το 32 σε 4 × 8, υπολογίστε πρώτα 8 × 125 = 1000 και μετά πολλαπλασιάστε με το 4 για να πάρετε 4000. | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Προσεταιριστική ιδιότητα του πολλαπλασιασμού (δημιουργία του 1000)",null],[1,"Ο Τσι Τσουνγκ αποταμιεύει $45 κάθε μήνα. Χρησιμοποιεί όλες τις αποταμιεύσεις ενός έτους για να αγοράσει ένα τηλεκατευθυνόμενο αυτοκινητάκι. Πόσο κοστίζει το τηλεκατευθυνόμενο αυτοκινητάκι;","$540",[],"Ένα έτος έχει 12 μήνες.\nΚόστος του τηλεκατευθυνόμενου αυτοκινήτου: 45 × 12 = 540 (δολάρια)\nΑπάντηση: Το τηλεκατευθυνόμενο αυτοκινητάκι κοστίζει $540. | Βαθμολόγηση: Απαιτούνται η οριζόντια παράσταση, η απάντηση και η τελική πρόταση απάντησης.","word","Κρυμμένη ποσότητα: 1 έτος = 12 μήνες",null],[1,"Ένα κατάστημα 24ωρης λειτουργίας έχει μέσο έσοδο $265 ανά ώρα. Ποια είναι τα συνολικά έσοδα αυτού του καταστήματος σε «μισή μέρα»;","$3180",[],"Μία μέρα έχει 24 ώρες, άρα μισή μέρα είναι 12 ώρες.\nΈσοδα για μισή μέρα: 265 × 12 = 3180 (δολάρια)\nΑπάντηση: Τα συνολικά έσοδα για μισή μέρα είναι $3180. | Βαθμολόγηση: Ο πολλαπλασιασμός με το 24 (λανθασμένη ανάγνωση της «μισής μέρας») βαθμολογείται με 0 για όλο το πρόβλημα.","word","Κρυμμένη ποσότητα: μισή μέρα = 12 ώρες",null],[1,"Ένας υπάλληλος καφετέριας κερδίζει $55 την ώρα και εργάζεται 8 ώρες την ημέρα. Τον περασμένο μήνα εργάστηκε 22 ημέρες. Πόσα κέρδισε συνολικά;","$9680",[],"Συνολικές αποδοχές: 55 × 8 × 22 = 440 × 22 = 9680 (δολάρια)\nΑπάντηση: Ο υπάλληλος κέρδισε $9680 συνολικά. | Βαθμολόγηση: Απονέμονται μονάδες για τη σωστή οριζόντια παράσταση.","word","Συνεχής πολλαπλασιασμός 3 αριθμών για υπολογισμό αποδοχών",null],[1,"Κάθε κιβώτιο φρέσκου γάλακτος περιέχει 25 χάρτινες συσκευασίες και κάθε συσκευασία χωράει 236 mL γάλα. Πόσα mL φρέσκου γάλακτος υπάρχουν συνολικά σε 4 κιβώτια;","23600 mL",[],"Συνολικός όγκος γάλακτος: 236 × 25 × 4 = 236 × 100 = 23600 (mL)\nΑπάντηση: Υπάρχουν συνολικά 23600 mL φρέσκου γάλακτος σε 4 κιβώτια. | Βαθμολόγηση: Απονέμονται μονάδες για τη σωστή οριζόντια παράσταση· ο υπολογισμός 25 × 4 = 100 πρώτα ελαχιστοποιεί τα λάθη.","word","Πολλαπλασιασμός 3 αριθμών (ομαδοποίηση 25 × 4 = 100)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560· 756 - 560 = 196· 196 ÷ 28 = 7· άρα το πηλίκο είναι 27. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Τέλεια διαίρεση με διψήφιο διαιρέτη",null],[1,"943 ÷ 26 = ? (Γράψτε το πηλίκο και το υπόλοιπο)","36 … 7",[],"26 × 36 = 936· 943 - 936 = 7, άρα η απάντηση είναι 36 … 7. | Βαθμολόγηση: Τόσο το πηλίκο όσο και το υπόλοιπο πρέπει να είναι σωστά.","fill","Διαίρεση με διψήφιο διαιρέτη με υπόλοιπο",null],[1,"689 ÷ 34 = ? (Γράψτε το πηλίκο και το υπόλοιπο)","20 … 9",[],"34 × 20 = 680 με υπόλοιπο 9. Αφού βρούμε το 2 στη θέση των δεκάδων, το 9 δεν διαιρείται με το 34, οπότε πρέπει να μπει 0 στη θέση των μονάδων, δίνοντας 20 … 9. | Βαθμολόγηση: Η παράλειψη του 0 στη θέση των μονάδων (αν γραφτεί 2 … 9) βαθμολογείται με 0.","fill","Τριψήφιος διά διψήφιο με 0 στη θέση των μονάδων του πηλίκου",null],[2,"Η μαμά χρησιμοποιεί 4 χαρτονομίσματα των $50 για να αγοράσει πετσέτες που κοστίζουν $18 η καθεμία. Πόσες πετσέτες μπορεί να αγοράσει το πολύ; (Δείξτε την οριζόντια παράσταση, τα βήματα, την απάντηση και την τελική πρόταση απάντησης)","11 πετσέτες",[],"Μέγιστος αριθμός πετσετών: 50 × 4 ÷ 18 = 200 ÷ 18 = 11 (πετσέτες) … 2 (δολάρια)\nΤα $2 που περισσεύουν δεν αρκούν για να αγοράσει άλλη πετσέτα.\nΑπάντηση: Μπορεί να αγοράσει το πολύ 11 πετσέτες. | Βαθμολόγηση: Η στρογγυλοποίηση προς τα κάτω δίνει 11 πετσέτες· η λανθασμένη στρογγυλοποίηση προς τα πάνω σε 12 αφαιρεί τη μονάδα της απάντησης.","word","Λογική υπολοίπου: στρογγυλοποίηση προς τα κάτω («το πολύ»), κρυμμένο σύνολο (4 × $50)",null],[3,"Διαιρέστε το 490 με τον «μεγαλύτερο διψήφιο άρτιο αριθμό». Το πηλίκο είναι ______.","5",[],"Ο μεγαλύτερος διψήφιος αριθμός είναι το 99 (περιττός), άρα ο μεγαλύτερος διψήφιος άρτιος αριθμός είναι το 98· 490 ÷ 98 = 5. | Βαθμολόγηση: Η διαίρεση με το 99 ή το 90 βαθμολογείται με 0.","fill","Κρυμμένη γνώση: μεγαλύτερος διψήφιος άρτιος αριθμός = 98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"Κάντε πρώτα τη διαίρεση: 864 ÷ 18 = 48· έπειτα την αφαίρεση: 520 - 48 = 472. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Προτεραιότητα πράξεων: διαίρεση πριν την αφαίρεση",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"Υπολογίστε πρώτα μέσα στις παρενθέσεις: 12 × 3 = 36· έπειτα διαιρέστε: 216 ÷ 36 = 6· τέλος 315 - 6 = 309. | Βαθμολόγηση: Η αγνόηση των παρενθέσεων για να προκύψει 216 ÷ 12 × 3 = 54 βαθμολογείται με 0.","fill","Μεικτές πράξεις πολλαπλών βημάτων με παρενθέσεις",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"Μέσα στις παρενθέσεις: 14 × 9 = 126, 126 ÷ 21 = 6· έπειτα 175 + 6 - 46 = 135. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Πολλαπλασιασμός και διαίρεση σε παρενθέσεις ακολουθούμενα από πρόσθεση και αφαίρεση",null],[2,"Κάθε κουτί μάνγκο έχει 16 μάνγκο και κάθε κουτί ακτινίδια έχει 28 ακτινίδια. Η θεία μοιράζει εξίσου 1 κουτί μάνγκο και 2 κουτιά ακτινίδια σε 4 οικογένειες. Πόσα φρούτα παίρνει κάθε οικογένεια; (Πρέπει να γράψετε μία ενιαία παράσταση με παρενθέσεις)","18 φρούτα",[],"Φρούτα ανά οικογένεια: (16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18 (φρούτα)\nΑπάντηση: Κάθε οικογένεια παίρνει 18 φρούτα. | Βαθμολόγηση: Η παράλειψη των παρενθέσεων (αν γραφτεί 16 + 28 × 2 ÷ 4) καθιστά την οριζόντια παράσταση λανθασμένη και βαθμολογείται με 0 για όλο το πρόβλημα!","word","Υποχρεωτικές παρενθέσεις σε συνδυασμένη παράσταση (άθροιση και έπειτα ισομερής διαίρεση)",null],[2,"Η αρχική τιμή ενός δοχείου φαγητού είναι $38, και η Γιαν Γι έχει ακριβώς αρκετά χρήματα για να αγοράσει 3 δοχεία φαγητού. Σήμερα τα δοχεία φαγητού είναι σε προσφορά προς $29 το καθένα. Αφού αγοράσει 2 δοχεία φαγητού στην τιμή προσφοράς, η Γιαν Γι έχει $______ ρέστα.","56",[],"Χρήματα που είχε η Γιαν Γι στην αρχή: 38 × 3 = $114· ξόδεψε για 2 δοχεία προσφοράς: 29 × 2 = $58· υπόλοιπο: 114 - 58 = $56. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Εύρεση αρχικού ποσού από την αρχική τιμή και στη συνέχεια εύρεση ρέστων με την τιμή προσφοράς",null],[2,"Ο μικρός αδελφός έχει ένα βάζο με 320 καραμέλες φρούτων. Αφού έφαγε 264 καραμέλες, τελειώνει τις υπόλοιπες σε ακριβώς δύο εβδομάδες. Κατά τη διάρκεια αυτών των δύο εβδομάδων, τρώει κατά μέσο όρο ______ καραμέλες την ημέρα.","4",[],"Δύο εβδομάδες = 14 ημέρες· καραμέλες που έμειναν = 320 - 264 = 56· μέσος όρος ανά ημέρα = 56 ÷ 14 = 4 καραμέλες. | Βαθμολόγηση: Η διαίρεση με το 2 ή το 7 βαθμολογείται με 0.","fill","Αφαίρεση πρώτα και έπειτα διαίρεση με τις δύο εβδομάδες (14 ημέρες)",null],[3,"Δεδομένου ότι το 2008 ήταν δίσεκτο έτος, πόσες ημέρες υπάρχουν συνολικά στα πέντε έτη «2008, 2012, 2016, 2020, 2024»; ______","1830",[],"Και τα πέντε έτη είναι πολλαπλάσια του 4 (όλα είναι δίσεκτα έτη), έχοντας το καθένα 366 ημέρες· σύνολο ημερών = 366 × 5 = 1830 ημέρες. | Βαθμολόγηση: Η χρήση του 365 × 5 = 1825 βαθμολογείται με 0.","fill","Παγίδα συνολικών ημερών σε πέντε διαδοχικά δίσεκτα έτη",null],[1,"Η αρχική τιμή μιας σειράς εγκυκλοπαιδειών είναι $420 και η προωθητική τιμή της Έκθεσης Βιβλίου είναι $355. Ο μεγαλύτερος αδελφός και ο μικρότερος αδελφός μοιράζονται εξίσου το κόστος για να αγοράσουν μία σειρά στην προωθητική τιμή. Κατά μέσο όρο, κάθε άτομο πληρώνει ______ δολάρια ______ σεντ.","177, 50",[],"Η αρχική τιμή των $420 είναι περιττή πληροφορία. 355 ÷ 2 = $177.5, που είναι 177 δολάρια 50 σεντ. | Βαθμολόγηση: Πλήρεις μονάδες μόνο αν και τα δύο κενά είναι σωστά· η γραφή του $0.5 ως 5 σεντ βαθμολογείται με 0.","fill","Ισομερής επιμερισμός προωθητικής σειράς σε δολάρια και σεντ (παραπλανητική αρχική τιμή)",null],[2,"Το κινέζικο λάχανο choy sum κοστίζει $16 ανά kg και το pak choi κοστίζει τη μισή τιμή ανά kg από το choy sum. Η μαμά αγοράζει «2 kg από το καθένα» (choy sum και pak choi). Πόσα πρέπει να πληρώσει συνολικά;","$48",[],"Τιμή του pak choi ανά kg: 16 ÷ 2 = $8· Συνολική πληρωμή: (16 + 16 ÷ 2) × 2 = 24 × 2 = 48 (δολάρια)\nΑπάντηση: Πρέπει να πληρώσει $48 συνολικά. | Βαθμολόγηση: Η παράβλεψη του «2 kg από το καθένα» και η απάντηση $24 βαθμολογείται με 0 για όλο το πρόβλημα.","word","Αγορά 2 kg από το καθένα + μισή τιμή μονάδας (υπολογισμός δύο βημάτων)",null]],"MATH-P4-03-FACTORS":[[1,"Ποιοι από τους παρακάτω αριθμούς διαιρούνται με το 3; (Γράψτε όλα τα σωστά γράμματα· πρέπει να είναι όλα σωστά για να πάρετε μονάδες)\nA. 1245   B. 2468   C. 5070   D. 6214","A, C",[],"A: 1+2+4+5=12 (ναι)· B: 2+4+6+8=20 (όχι)· C: 5+0+7+0=12 (ναι)· D: 6+2+1+4=13 (όχι). | Βαθμολόγηση: Πρέπει να είναι όλα σωστά για να πάρετε μονάδες.","fill","Διαιρετότητα με το 3 (το άθροισμα των ψηφίων είναι πολλαπλάσιο του 3)· όλα ή τίποτα",null],[1,"(a) Ποιος είναι ο μικρότερος αριθμός που πρέπει να προστεθεί στο 782 ώστε να διαιρείται με το 5; ______· (b) Ποιος είναι ο μικρότερος αριθμός που πρέπει να αφαιρεθεί από το 3067 ώστε να διαιρείται με το 10; ______.","(a) 3; (b) 7",[],"(a) Προσθέτοντας 3 στο ψηφίο των μονάδων 2 παίρνουμε 5 (785), που διαιρείται με το 5· (b) Αφαιρώντας 7 από το ψηφίο των μονάδων παίρνουμε 0 (3060), που διαιρείται με το 10. | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Μικρότερος αριθμός για πρόσθεση/αφαίρεση για διαιρετότητα με το 5 και το 10",null],[2,"Γράψτε τον μικρότερο τετραψήφιο περιττό αριθμό που «διαιρείται με το 5»: ______","1005",[],"Ένας αριθμός που διαιρείται με το 5 τελειώνει σε 0 ή 5. Εφόσον πρέπει να είναι περιττός, το ψηφίο των μονάδων πρέπει να είναι 5. Για τον μικρότερο τετραψήφιο αριθμό, βάλτε 1 στη θέση των χιλιάδων και 0 στις θέσεις των εκατοντάδων και δεκάδων, δίνοντας 1005. | Βαθμολόγηση: Αν γραφτεί 1000 (άρτιος) ή 1025 βαθμολογείται με 0.","fill","Μικρότερος τετραψήφιος περιττός αριθμός διαιρετός με το 5",null],[2,"Ο τριψήφιος αριθμός «★52» διαιρείται με το 3. Η μεγαλύτερη δυνατή τιμή του ★ είναι ______.","8",[],"Το άθροισμα των ψηφίων ★ + 5 + 2 = ★ + 7 πρέπει να είναι πολλαπλάσιο του 3. Το ★ μπορεί να είναι 2, 5 ή 8, άρα το μεγαλύτερο είναι 8 (852 ÷ 3 = 284). | Βαθμολόγηση: Η απάντηση 2 ή 5 (όχι το μεγαλύτερο) βαθμολογείται με 0.","fill","Ελλείπον ψηφίο σε τριψήφιο αριθμό διαιρετό με το 3 (εύρεση μεγίστου)",null],[3,"Ο τετραψήφιος αριθμός «2 □ 4 △» διαιρείται τόσο με το 2 όσο και με το 3. Συμπληρώστε κατάλληλα ψηφία ώστε αυτός ο τετραψήφιος αριθμός να γίνει όσο το δυνατόν μεγαλύτερος: 2 ______ 4 ______","2946",[],"Για να μεγιστοποιήσετε την τιμή, θέστε πρώτα το ψηφίο των εκατοντάδων □ στο μεγαλύτερο ψηφίο 9. Το άθροισμα των ψηφίων είναι 2 + 9 + 4 + △ = 15 + △. Για να διαιρείται και με το 2 (άρτιος) και με το 3, το △ πρέπει να είναι άρτιο και να κάνει το 15 + △ πολλαπλάσιο του 3, άρα το △ μπορεί να είναι 0 ή 6. Παίρνοντας το μεγαλύτερο προκύπτει 6, δηλ. 2946. | Βαθμολόγηση: Αν γραφτεί 2848 (δεν διαιρείται με το 3) ή 2940 (όχι ο μεγαλύτερος) βαθμολογείται με 0.","fill","Μεγαλύτερος τετραψήφιος αριθμός διαιρετός και με το 2 και με το 3",null],[2,"Ποια είναι η διαφορά ανάμεσα στον μεγαλύτερο διψήφιο αριθμό και τον μικρότερο διψήφιο αριθμό που διαιρούνται με το 3; ______","87",[],"Ο μεγαλύτερος διψήφιος αριθμός που διαιρείται με το 3 είναι το 99 και ο μικρότερος διψήφιος αριθμός που διαιρείται με το 3 είναι το 12· η διαφορά είναι 99 - 12 = 87. | Βαθμολόγηση: Η λανθασμένη θεώρηση του 3 ως μικρότερου διψήφιου αριθμού (99 - 3 = 96) βαθμολογείται με 0.","fill","Διαφορά ανάμεσα στο μεγαλύτερο και το μικρότερο διψήφιο πολλαπλάσιο του 3",null],[1,"Αναφέρετε όλους τους διαιρέτες του 24 (πρέπει να είναι όλοι σωστοί για να πάρετε μονάδες): ______","1, 2, 3, 4, 6, 8, 12, 24",[],"Ζεύγη διαιρετών: 1×24, 2×12, 3×8, 4×6 — 8 διαιρέτες συνολικά. | Βαθμολόγηση: Η παράλειψη οποιουδήποτε διαιρέτη (ιδιαίτερα του 1 ή του 24) βαθμολογείται με 0 για όλο το πρόβλημα.","fill","Καταγραφή όλων των διαιρετών χωρίς παράλειψη του 1 ή του ίδιου του αριθμού· όλα ή τίποτα",null],[1,"Το 7ο πολλαπλάσιο ενός αριθμού είναι 63. Μεταξύ όλων των διαιρετών αυτού του αριθμού, ο μικρότερος είναι ______ και ο μεγαλύτερος είναι ______.","1, 9",[],"Αυτός ο αριθμός είναι 63 ÷ 7 = 9. Για κάθε θετικό ακέραιο αριθμό, ο μικρότερος διαιρέτης είναι πάντα το 1 και ο μεγαλύτερος διαιρέτης είναι πάντα ο ίδιος ο αριθμός (9). | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Εύρεση αριθμού από το k-οστό πολλαπλάσιό του και έπειτα του μικρότερου και μεγαλύτερου διαιρέτη του",null],[1,"Αναφέρετε όλους τους πρώτους αριθμούς ανάμεσα στο 10 και το 25 (πρέπει να είναι όλοι σωστοί για να πάρετε μονάδες): ______","11, 13, 17, 19, 23",[],"Ελέγξτε έναν προς έναν: οι 11, 13, 17, 19 και 23 έχουν ο καθένας μόνο δύο διαιρέτες (το 1 και τον εαυτό τους)· οι 15 = 3×5 και 21 = 3×7 είναι σύνθετοι αριθμοί. | Βαθμολόγηση: Πρέπει να είναι όλοι σωστοί για να πάρετε μονάδες· οι μαθητές συχνά μπερδεύουν το 21 με πρώτο αριθμό.","fill","Καταγραφή πρώτων αριθμών σε ένα διάστημα (αποφυγή παγίδας 15/21/27)· όλα ή τίποτα",null],[2,"Αν ο P είναι πρώτος αριθμός, ποια από τις παρακάτω προτάσεις είναι «ΛΑΝΘΑΣΜΕΝΗ»;","Ο P πρέπει να είναι περιττός αριθμός",["Ο P έχει μόνο δύο διαιρέτες","Το 1 είναι διαιρέτης του P","Το 2 φορές το P είναι σύνθετος αριθμός"],"Το 2 είναι πρώτος αριθμός, κι όμως το 2 είναι άρτιος αριθμός, άρα η πρόταση «Ο P πρέπει να είναι περιττός αριθμός» είναι λανθασμένη! Όλες οι άλλες προτάσεις είναι σωστές. | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή «Ο P πρέπει να είναι περιττός αριθμός».","mc","Το 2 είναι ο μόνος άρτιος πρώτος αριθμός (κατάρριψη του μύθου «όλοι οι πρώτοι είναι περιττοί»)",null],[1,"Όταν οποιοιδήποτε δύο πρώτοι αριθμοί πολλαπλασιαστούν μεταξύ τους, τι είδους αριθμός πρέπει να είναι το γινόμενό τους;","Σύνθετος αριθμός",["Πρώτος αριθμός","Άρτιος αριθμός","Περιττός αριθμός"],"Έστω ότι οι δύο πρώτοι αριθμοί είναι p και q. Το γινόμενό τους p×q έχει τουλάχιστον τους διαιρέτες 1, p, q και p×q (ή αν p = q, έχει πάλι 3 διαιρέτες: 1, p, p²), άρα πρέπει να είναι σύνθετος αριθμός. | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή «Σύνθετος αριθμός».","mc","Το γινόμενο δύο πρώτων αριθμών είναι πάντα σύνθετος αριθμός",null]],"MATH-P4-04-HCFLCM":[[1,"Χρησιμοποιήστε τη μέθοδο καταγραφής για να βρείτε τον Μέγιστο Κοινό Διαιρέτη (Μ.Κ.Δ.) των 18 και 24:\n(a) Όλοι οι διαιρέτες του 18: ______· (b) Όλοι οι διαιρέτες του 24: ______· (c) Ο Μ.Κ.Δ. των 18 και 24 είναι ______.","(a) 1, 2, 3, 6, 9, 18; (b) 1, 2, 3, 4, 6, 8, 12, 24; (c) 6",[],"Οι κοινοί διαιρέτες τους είναι 1, 2, 3 και 6, άρα ο Μέγιστος Κοινός Διαιρέτης (Μ.Κ.Δ.) είναι 6. | Βαθμολόγηση: Όλοι οι διαιρέτες στο (a) και στο (b) πρέπει να είναι σωστοί για να δοθούν μονάδες σε αυτά τα μέρη.","fill","Εύρεση Μ.Κ.Δ. με καταγραφή διαιρετών",null],[1,"Χρησιμοποιήστε τη σύντομη διαίρεση (μέθοδο κοινών διαιρέσεων) για να βρείτε τον Μ.Κ.Δ. των 24 και 36: ______","12",[],"Διαιρέστε το 24 και το 36 με το 2 για να πάρετε 12 και 18· διαιρέστε ξανά με το 2 για να πάρετε 6 και 9· διαιρέστε με το 3 για να πάρετε 2 και 3 (πρώτοι μεταξύ τους). Μ.Κ.Δ. = 2 × 2 × 3 = 12. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση· οι μαθητές συχνά ξεχνούν να διαιρέσουν με τον τελευταίο κοινό διαιρέτη 3 και απαντούν 4.","fill","Εύρεση Μ.Κ.Δ. με σύντομη διαίρεση",null],[1,"Βρείτε το Ελάχιστο Κοινό Πολλαπλάσιο (Ε.Κ.Π.) των 12 και 18: ______","36",[],"Ο Μ.Κ.Δ. των 12 και 18 είναι 6, με υπόλοιπα πηλίκα 2 και 3, άρα Ε.Κ.Π. = 6 × 2 × 3 = 36. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Εύρεση Ε.Κ.Π. με σύντομη διαίρεση",null],[1,"Δεδομένου ότι το 45 είναι πολλαπλάσιο του 9: (a) Ο Μ.Κ.Δ. των 9 και 45 είναι ______· (b) Το Ε.Κ.Π. των 9 και 45 είναι ______.","(a) 9; (b) 45",[],"Όταν ο μεγαλύτερος αριθμός είναι πολλαπλάσιο του μικρότερου, Μ.Κ.Δ. = μικρότερος αριθμός (9) και Ε.Κ.Π. = μεγαλύτερος αριθμός (45). | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Σύντομος κανόνας για Μ.Κ.Δ. και Ε.Κ.Π. όταν ο ένας αριθμός είναι πολλαπλάσιο του άλλου",null],[1,"(a) Ο Μ.Κ.Δ. των 8 και 9 είναι ______· (b) Το Ε.Κ.Π. των 8 και 9 είναι ______.","(a) 1; (b) 72",[],"Δύο διαδοχικοί θετικοί ακέραιοι (8 και 9) είναι πρώτοι μεταξύ τους: ο Μ.Κ.Δ. τους είναι 1 και το Ε.Κ.Π. τους είναι το γινόμενό τους 8 × 9 = 72. | Βαθμολόγηση: 1 μονάδα για κάθε κενό· οι μαθητές συχνά γράφουν 0 για τον Μ.Κ.Δ. αριθμών πρώτων μεταξύ τους.","fill","Αριθμοί πρώτοι μεταξύ τους: Μ.Κ.Δ. = 1 και Ε.Κ.Π. = γινόμενο",null],[1,"Το πρώτο κοινό πολλαπλάσιο (Ε.Κ.Π.) των 14 και 9 είναι 126. Το τρίτο κοινό πολλαπλάσιό τους είναι ______.","378",[],"Όλα τα κοινά πολλαπλάσια είναι πολλαπλάσια του Ε.Κ.Π., άρα το τρίτο κοινό πολλαπλάσιο = 126 × 3 = 378. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Εύρεση του k-οστού κοινού πολλαπλασίου από το Ε.Κ.Π.",null],[2,"Η λεωφορειακή γραμμή A αναχωρεί κάθε 12 λεπτά και η λεωφορειακή γραμμή B αναχωρεί κάθε 15 λεπτά. Και οι δύο γραμμές αναχωρούν μαζί στις 8:00 π.μ. Θα αναχωρήσουν ξανά μαζί στις ______ : ______ π.μ.","9:00 π.μ. (9 ώρες 0 λεπτά)",[],"Το Ε.Κ.Π. των 12 και 15 είναι 60 λεπτά (δηλ. 1 ώρα)· 8:00 π.μ. + 1 ώρα = 9:00 π.μ. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Εφαρμογή Ε.Κ.Π. στην καθημερινή ζωή: λεωφορεία που αναχωρούν μαζί",null],[2,"Μια δασκάλα έχει 30 μολύβια και 45 γόμες. Θέλει να συσκευάσει όλη τη γραφική ύλη εξίσου σε αρκετά πανομοιότυπα πακέτα δώρου χωρίς να περισσέψει τίποτα. Πόσα πακέτα δώρου μπορούν να φτιαχτούν το πολύ; ______","15",[],"Ο μέγιστος αριθμός πακέτων δώρου είναι ο Μ.Κ.Δ. των 30 και 45 = 15 πακέτα (το καθένα περιέχει 2 μολύβια και 3 γόμες). | Βαθμολόγηση: Η σύγχυση του Μ.Κ.Δ. με το Ε.Κ.Π. και η απάντηση 90 βαθμολογείται με 0.","fill","Εφαρμογή Μ.Κ.Δ. στην καθημερινή ζωή: μέγιστος αριθμός πανομοιότυπων πακέτων δώρου",null],[3,"Ο Μ.Κ.Δ. δύο αριθμών είναι 6 και το Ε.Κ.Π. τους είναι 36. Δεδομένου ότι ο ένας από τους αριθμούς είναι 12, ο άλλος αριθμός είναι ______.","18",[],"Χρησιμοποιώντας την ιδιότητα «Πρώτος αριθμός × Δεύτερος αριθμός = Μ.Κ.Δ. × Ε.Κ.Π.»: 6 × 36 = 216, άρα ο άλλος αριθμός = 216 ÷ 12 = 18. Έλεγχος: Μ.Κ.Δ.(12, 18) = 6, Ε.Κ.Π.(12, 18) = 36. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Εύρεση αγνώστου αριθμού από τον Μ.Κ.Δ. και το Ε.Κ.Π.",null]],"MATH-P4-06-IMPROPER":[[1,"Ποιο από τα παρακάτω κλάσματα «ΔΕΝ» είναι καταχρηστικό κλάσμα;","7/8",["8/8","19/7","15/6"],"Ένα καταχρηστικό κλάσμα έχει αριθμητή μεγαλύτερο ή ίσο με τον παρονομαστή του (άρα και το 8/8 είναι καταχρηστικό κλάσμα). Μόνο το 7/8 έχει αριθμητή μικρότερο από τον παρονομαστή του, πράγμα που το καθιστά γνήσιο κλάσμα. | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή 7/8· οι μαθητές συχνά περνούν το 8/8 για γνήσιο κλάσμα.","mc","Κλάσμα με αριθμητή ίσο με παρονομαστή (8/8) είναι καταχρηστικό κλάσμα",null],[1,"Μετατρέψτε το 12 5/8 σε καταχρηστικό κλάσμα: ______","101/8",[],"Αριθμητής = 12 × 8 + 5 = 96 + 5 = 101· ο παρονομαστής παραμένει 8, δίνοντας 101/8. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Μετατροπή μεικτού αριθμού σε καταχρηστικό κλάσμα",null],[1,"Μετατρέψτε το 42/8 σε μεικτό αριθμό στην απλούστερη μορφή του: ______","5 1/4",[],"42 ÷ 8 = 5 … 2, που είναι 5 2/8. Διαιρέστε αριθμητή και παρονομαστή με το 2 για να απλοποιήσετε στην απλούστερη μορφή: 5 1/4. | Βαθμολόγηση: Η παράλειψη απλοποίησης στην απλούστερη μορφή (αν γραφτεί 5 2/8) αφαιρεί μονάδες ή βαθμολογείται με 0 (αυστηρός κανόνας Δ΄ Δημοτικού και άνω!).","fill","Μετατροπή καταχρηστικού κλάσματος σε μεικτό αριθμό στην απλούστερη μορφή",null],[1,"Συγκρίνετε και συμπληρώστε «>», «<» ή «=»: (a) 6 ___ 48/8· (b) 13/13 ___ 5/6.","(a) =; (b) >",[],"(a) 48 ÷ 8 = 6, άρα είναι ίσα· (b) 13/13 = 1, που είναι μεγαλύτερο από το γνήσιο κλάσμα 5/6. | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Αναγνώριση ισοδυναμίας μεταξύ ακεραίων αριθμών και καταχρηστικών κλασμάτων",null],[3,"Διατάξτε τα 7/8, 9/10 και 5/6 σε φθίνουσα σειρά (πρέπει να είναι όλα σωστά για να πάρετε μονάδες): ______ > ______ > ______","9/10 > 7/8 > 5/6",[],"Κάθε κλάσμα απέχει 1 μέρος από το 1: το 9/10 απέχει 1/10 από το 1 (μικρότερη απόσταση), το 7/8 απέχει 1/8 από το 1 και το 5/6 απέχει 1/6 από το 1 (μεγαλύτερη απόσταση). Όσο πιο κοντά στο 1, τόσο μεγαλύτερο το κλάσμα, άρα 9/10 > 7/8 > 5/6. | Βαθμολόγηση: Πρέπει να είναι όλα σωστά για να πάρετε μονάδες· κλασική ερώτηση υψηλής αντίληψης αριθμών.","fill","Σύγκριση ετερώνυμων κλασμάτων με βάση την απόσταση από το 1",null]],"MATH-P4-07-EQUIV":[[1,"Συμπληρώστε τα κενά με τους κατάλληλους αριθμούς: (a) 5/9 = ( ___ )/18 = ( ___ )/54· (b) 7 = ( ___ )/4.","(a) 10, 30; (b) 28",[],"(a) Πολλαπλασιάστε αριθμητή και παρονομαστή με το 2 για να πάρετε 10/18 και με το 6 για να πάρετε 30/54· (b) 7 × 4 = 28, δηλ. 28/4. | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Ισοδύναμα κλάσματα με επέκταση· ακέραιος αριθμός ως καταχρηστικό κλάσμα",null],[1,"Απλοποιήστε το 36/48 στην απλούστερη μορφή του: ______","3/4",[],"Ο Μ.Κ.Δ. των 36 και 48 είναι 12· διαιρώντας αριθμητή και παρονομαστή με το 12 παίρνουμε 3/4. | Βαθμολόγηση: Αν δεν απλοποιηθεί στην απλούστερη μορφή (π.χ. 6/8 ή 9/12) βαθμολογείται με 0.","fill","Απλοποίηση κλάσματος στην απλούστερη μορφή (ανάγωγο κλάσμα)",null],[2,"Διατάξτε τα 0.28, 1.105 και 1 2/10 σε φθίνουσα σειρά (πρέπει να είναι όλα σωστά για να πάρετε μονάδες): ______ > ______ > ______","1 2/10 > 1.105 > 0.28",[],"Μετατρέψτε το 1 2/10 στον δεκαδικό αριθμό 1.2 (δηλ. 1.200). Συγκρίνοντας το ψηφίο των δεκάτων: 1.200 > 1.105 > 0.28. | Βαθμολόγηση: Πρέπει να είναι όλα σωστά για να πάρετε μονάδες· συνηθισμένο λάθος είναι να νομίζει κανείς ότι το 1.105 είναι μεγαλύτερο επειδή έχει περισσότερα δεκαδικά ψηφία.","fill","Διάταξη μεικτών κλασμάτων και δεκαδικών αριθμών· όλα ή τίποτα",null],[2,"Ο Φεβρουάριος φέτος έχει 28 ημέρες, από τις οποίες το 1/4 είναι αργίες και σχολικές διακοπές, και οι υπόλοιπες ημέρες είναι σχολικές ημέρες. Πόσες σχολικές ημέρες υπάρχουν τον Φεβρουάριο φέτος; ______","21",[],"Αριθμός αργιών: 28 ÷ 4 = 7 ημέρες· σχολικές ημέρες: 28 - 7 = 21 ημέρες (ή οι σχολικές ημέρες αποτελούν τα 3/4: 28 ÷ 4 × 3 = 21 ημέρες). | Βαθμολόγηση: Η απάντηση 7 ημέρες (αποτυχία ανάγνωσης του «σχολικές ημέρες») βαθμολογείται με 0.","fill","Εύρεση συμπληρωματικού κλάσματος (σχολικές ημέρες όταν οι αργίες είναι 1/4)",null],[3,"Το σχήμα στα δεξιά είναι ένα τετραγωνικό πλέγμα 3×3 (9 πανομοιότυπα μικρά τετράγωνα συνολικά), με 3 ολόκληρα μικρά τετράγωνα και 2 μισά τετράγωνα χωρισμένα κατά μήκος μιας διαγωνίου σκιασμένα. Ποιο κλάσμα ολόκληρου του σχήματος είναι σκιασμένο;","4/9",[],"2 μισά τετράγωνα ενώνονται για να σχηματίσουν 1 ολόκληρο μικρό τετράγωνο· συνολικό σκιασμένο εμβαδόν = 3 + 1 = 4 τετράγωνα, που είναι τα 4/9 ολόκληρου του σχήματος. | Βαθμολόγηση: Η καταμέτρηση των μισών τετραγώνων ως ολόκληρων (απάντηση 5/9) βαθμολογείται με 0.","fill","Συνδυασμός διαγώνιων μισών τετραγώνων σε πλέγμα για εύρεση του απλούστερου κλάσματος",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"Αν 4/7 = 8/14 = y/21, τότε y = ______.","12",[],"Ο παρονομαστής αυξάνεται από 7 σε 21 (× 3), οπότε πολλαπλασιάστε τον αριθμητή 4 με το 3 για να πάρετε y = 12. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Εύρεση αγνώστου αριθμητή με χρήση ισοδύναμων κλασμάτων",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ? (Εκφράστε την απάντηση στην απλούστερη μορφή της)","1 1/4",[],"7/16 + 13/16 = 20/16 = 1 4/16 = 1 1/4. | Βαθμολόγηση: Η απάντηση 20/16 ή 1 4/16 (όχι στην απλούστερη μορφή) αφαιρεί μονάδες.","fill","Πρόσθεση ομώνυμων κλασμάτων, μετατροπή σε μεικτό αριθμό και απλοποίηση",null],[1,"5 5/9 + 4 7/9 = ? (Εκφράστε την απάντηση στην απλούστερη μορφή της)","10 1/3",[],"Ακέραιοι αριθμοί: 5 + 4 = 9· κλάσματα: 5/9 + 7/9 = 12/9 = 1 3/9 = 1 1/3· σύνολο = 9 + 1 1/3 = 10 1/3. | Βαθμολόγηση: Η απάντηση 9 12/9 ή 10 3/9 (μη απλοποιημένη) αφαιρεί μονάδες.","fill","Πρόσθεση μεικτών αριθμών με κρατούμενο και απλοποίηση",null],[1,"8 - 2 3/10 = ?","5 7/10",[],"Ξαναγράψτε το 8 ως 7 10/10· 7 - 2 = 5 και 10/10 - 3/10 = 7/10, δίνοντας 5 7/10. | Βαθμολόγηση: Συνηθισμένο λάθος: να κάνετε 8 - 2 = 6 χωρίς δανεισμό 1 μονάδας και να γράψετε 6 3/10 (βαθμολογείται με 0).","fill","Αφαίρεση μεικτού αριθμού από ακέραιο αριθμό με δανεισμό",null],[1,"3 5/14 + 9/14 - 6/14 = ? (Εκφράστε την απάντηση στην απλούστερη μορφή της)","3 4/7",[],"Κλασματικό μέρος: 5/14 + 9/14 - 6/14 = 8/14 = 4/7· προσθέτοντας τον ακέραιο αριθμό 3 προκύπτει 3 4/7. | Βαθμολόγηση: Η διατήρηση ως 3 8/14 χωρίς απλοποίηση αφαιρεί μονάδες.","fill","Μεικτή πρόσθεση και αφαίρεση ομώνυμων κλασμάτων με απλοποίηση",null],[2,"6 1/12 - 2 7/12 = ? (Εκφράστε την απάντηση στην απλούστερη μορφή της)","3 1/2",[],"Το 1/12 είναι μικρότερο από το 7/12, οπότε δανειστείτε 1 από το 6 για να το γράψετε ως 5 13/12· 5 - 2 = 3 και 13/12 - 7/12 = 6/12 = 1/2, δίνοντας 3 1/2. | Βαθμολόγηση: Η γραφή 3 6/12 (μη απλοποιημένη) αφαιρεί μονάδες.","fill","Αφαίρεση μεικτών αριθμών με δανεισμό και απλοποίηση",null],[1,"Η μικρότερη αδελφή ζυγίζει 34 3/8 kg και η μεγαλύτερη αδελφή ζυγίζει 41 3/8 kg. Ποιο είναι το συνολικό τους βάρος σε kg; (Εκφράστε την απάντηση στην απλούστερη μορφή της)","75 3/4 kg",[],"Συνολικό βάρος: 34 3/8 + 41 3/8 = 75 6/8 = 75 3/4 (kg)\nΑπάντηση: Το συνολικό τους βάρος είναι 75 3/4 kg. | Βαθμολόγηση: Η παράλειψη απλοποίησης (75 6/8) αφαιρεί τη μονάδα της απάντησης.","word","Πρόβλημα λόγου πρόσθεσης μεικτών αριθμών με τον ίδιο παρονομαστή",null],[2,"Μια πράσινη κορδέλα έχει μήκος 5 3/10 m. Μια πορτοκαλί κορδέλα είναι 3 7/10 m κοντύτερη από την πράσινη κορδέλα. Ποιο είναι το συνολικό μήκος των δύο κορδελών σε m; (Δείξτε τις πράξεις· εκφράστε την απάντηση στην απλούστερη μορφή της)","6 9/10 m",[],"Μήκος πορτοκαλί κορδέλας: 5 3/10 - 3 7/10 = 1 6/10 (m)\nΣυνολικό μήκος: 5 3/10 + 1 6/10 = 6 9/10 (m)\nΑπάντηση: Το συνολικό μήκος των δύο κορδελών είναι 6 9/10 m. | Βαθμολόγηση: Συνηθισμένο λάθος: να σταματήσετε αφού βρείτε την πορτοκαλί κορδέλα και να ξεχάσετε να προσθέσετε την πράσινη!","word","Πρόβλημα μεικτών αριθμών δύο βημάτων (αφαίρεση και έπειτα πρόσθεση)· απλούστερη μορφή",null],[2,"Ένα τεχνικό συνεργείο επισκευάζει έναν δρόμο μήκους 40 m. Επισκεύασαν 18 5/8 m το πρωί και 19 7/8 m το απόγευμα. Πόσα μέτρα του δρόμου παραμένουν ακόμα ανεπισκεύαστα; (Εκφράστε την απάντηση στην απλούστερη μορφή της)","1 1/2 m",[],"Ανεπισκεύαστο μήκος: 40 - (18 5/8 + 19 7/8) = 40 - 38 4/8 = 1 4/8 = 1 1/2 (m)\nΑπάντηση: 1 1/2 m του δρόμου παραμένουν ακόμα ανεπισκεύαστα. | Βαθμολόγηση: Η παράλειψη απλοποίησης (1 4/8) αφαιρεί μονάδες.","word","Ακέραιος αριθμός μείον άθροισμα δύο μεικτών αριθμών· υποχρεωτική απλοποίηση",null]],"MATH-P4-09-DEC1":[[1,"Κάθε μεγάλο τετραγωνικό πλέγμα αναπαριστά το 1.\n(a) Εκφράστε το σκιασμένο μέρος ως δεκαδικό αριθμό: ______· (b) Γράψτε αυτόν τον δεκαδικό αριθμό ολογράφως: ______.","(a) 2.06; (b) δύο κόμμα μηδέν έξι",[],"2 ολόκληρα τετράγωνα αναπαριστούν το 2, και 6 από τα 100 μικρά τετράγωνα αναπαριστούν το 0.06, δίνοντας 2.06, που διαβάζεται «δύο κόμμα μηδέν έξι». | Βαθμολόγηση: Η γραφή 2.6 βαθμολογείται με 0· τα ψηφία μετά την υποδιαστολή πρέπει να διαβάζονται ξεχωριστά.","fill","Αναπαράσταση εκατοστιαίου πλέγματος ενός δεκαδικού αριθμού 2 δεκαδικών ψηφίων με ενδιάμεσο μηδέν",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"Στον αριθμό «364.287»: (a) το ψηφίο «8» βρίσκεται στη θέση των ______· (b) το ψηφίο «2» αντιστοιχεί στο ______.","(a) εκατοστών; (b) 0.2 (ή 2/10)",[],"Οι θέσεις μετά την υποδιαστολή είναι δέκατα, εκατοστά και χιλιοστά. Το «8» βρίσκεται στη θέση των εκατοστών· το «2» βρίσκεται στη θέση των δεκάτων και αντιστοιχεί στο 0.2. | Βαθμολόγηση: 1 μονάδα για κάθε κενό· η γραφή «εκατοντάδων» στο (a) βαθμολογείται με 0.","fill","Αξία θέσης δεκαδικών ψηφίων και αξία ψηφίου",null],[1,"Εκφράστε τα παρακάτω κλάσματα ως δεκαδικούς αριθμούς: (a) 9/10 = ______· (b) 7 5/100 = ______· (c) 3 24/1000 = ______.","(a) 0.9; (b) 7.05; (c) 3.024",[],"Ο παρονομαστής 100 παίρνει 2 δεκαδικά ψηφία (5/100 = 0.05)· ο παρονομαστής 1000 παίρνει 3 δεκαδικά ψηφία (24/1000 = 0.024). | Βαθμολόγηση: 1 μονάδα για κάθε κενό· η γραφή 7.5 για το (b) ή 3.24 για το (c) βαθμολογείται με 0.","fill","Μετατροπή δεκαδικών κλασμάτων σε δεκαδικούς αριθμούς με ενδιάμεσα μηδενικά",null],[2,"Μετατρέψτε τις μονάδες χρησιμοποιώντας δεκαδικούς ή ακέραιους αριθμούς: (a) 3 m 8 cm = ______ m· (b) 6.07 L = ______ mL· (c) 7 km 5 m = ______ km.","(a) 3.08; (b) 6070; (c) 7.005",[],"(a) 8 cm = 0.08 m, άρα 3.08 m· (b) 6.07 × 1000 = 6070 mL· (c) 5 m = 0.005 km, άρα 7.005 km. | Βαθμολόγηση: 1 μονάδα για κάθε κενό· συνηθισμένες παγίδες: να γράψετε 6007 ή 670 για το (b), ή 7.05 για το (c).","fill","Μετατροπή σύνθετων μονάδων σε απλές δεκαδικές μονάδες με μηδενικά",null],[1,"Χρησιμοποιήστε τις κάρτες αριθμών «5, 0, 3» και την κάρτα υποδιαστολής «.» μία φορά την καθεμία για να σχηματίσετε τον μικρότερο δυνατό δεκαδικό αριθμό με 2 δεκαδικά ψηφία: ______","0.35",[],"Βάλτε το 0 στη θέση των μονάδων για να ελαχιστοποιήσετε το ακέραιο μέρος, βάλτε το μικρότερο ψηφίο 3 στη θέση των δεκάτων και το 5 στη θέση των εκατοστών, δίνοντας 0.35. | Βαθμολόγηση: Η γραφή 3.05 βαθμολογείται με 0 (το 0 μπορεί να τοποθετηθεί στη θέση των μονάδων ενός δεκαδικού αριθμού!).","fill","Σχηματισμός του μικρότερου δεκαδικού αριθμού 2 δεκαδικών ψηφίων από κάρτες ψηφίων",null],[1,"Στρογγυλοποιήστε τους παρακάτω αριθμούς: (a) Στρογγυλοποιήστε το 96 στην πλησιέστερη δεκάδα: ______· (b) Στρογγυλοποιήστε το 581 στην πλησιέστερη εκατοντάδα: ______.","(a) 100; (b) 600",[],"(a) Το ψηφίο των μονάδων 6 ≥ 5 στρογγυλοποιείται προς τα πάνω, άρα 90 + 10 = 100· (b) Το ψηφίο των δεκάδων 8 ≥ 5 στρογγυλοποιείται προς τα πάνω στο 600. | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Στρογγυλοποίηση στην πλησιέστερη δεκάδα και στην πλησιέστερη εκατοντάδα",null],[2,"Ποιος από τους παρακάτω αριθμούς δίνει 35000 όταν στρογγυλοποιηθεί στην «πλησιέστερη εκατοντάδα»;","34991",["35711","34063","35528"],"Κοιτάξτε το ψηφίο των δεκάδων κατά τη στρογγυλοποίηση στην πλησιέστερη εκατοντάδα: 35711 → 35700· 34063 → 34100· 35528 → 35500· για το 34991, το ψηφίο των δεκάδων 9 στρογγυλοποιείται προς τα πάνω, δίνοντας κρατούμενο στο ψηφίο των εκατοντάδων (9 + 1 = 10) προς τη θέση των χιλιάδων για να δώσει 35000! | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή 34991.","mc","Παγίδα στρογγυλοποίησης με διαδοχικό κρατούμενο (34991 → 35000)",null],[3,"Το αρχείο ενός καταστήματος δείχνει ότι πουλήθηκαν περίπου 60 τεμάχια ενός προϊόντος (στρογγυλοποιημένα στην πλησιέστερη δεκάδα). Ποια είναι η διαφορά ανάμεσα στις «μεγαλύτερες» και «μικρότερες» δυνατές πραγματικές πωλήσεις;","9 τεμάχια",["5 τεμάχια","10 τεμάχια","11 τεμάχια"],"Οι ακέραιοι αριθμοί που στρογγυλοποιούνται στο 60 στην πλησιέστερη δεκάδα κυμαίνονται από 55 έως 64. Η διαφορά ανάμεσα στο μεγαλύτερο (64) και το μικρότερο (55) είναι 64 - 55 = 9 τεμάχια. | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή 9 τεμάχια· πολλοί μαθητές συμπεριλαμβάνουν λανθασμένα το 65 και απαντούν 10 τεμάχια.","mc","Εύρεση άνω και κάτω φράγματος από αριθμό στρογγυλοποιημένο στην πλησιέστερη δεκάδα",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"Αντιμετωπίστε το 8 ως 8.00 και ευθυγραμμίστε τις υποδιαστολές: 8.00 + 7.65 = 15.65. | Βαθμολόγηση: Η κακή ευθυγράμμιση του 8 με τη θέση των εκατοστών (γραφή 7.73) βαθμολογείται με 0.","fill","Πρόσθεση ακέραιου και δεκαδικού αριθμού (ευθυγράμμιση υποδιαστολών)",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20· αφαιρέστε το περιττό τελικό 0 για να γράψετε 14.2. | Βαθμολόγηση: Η βαθμολόγηση των εξετάσεων απαιτεί την παράλειψη των άνευ νοήματος τελικών μηδενικών στους δεκαδικούς (εκτός αν ζητείται συγκεκριμένος αριθμός δεκαδικών ψηφίων).","fill","Πρόσθεση αριθμών 2 δεκαδικών ψηφίων και παράλειψη τελικού μηδενικού",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22. | Βαθμολόγηση: Συνηθισμένο λάθος: να κατεβάσετε απευθείας το .78 και να απαντήσετε 8.78 (βαθμολογείται με 0).","fill","Αφαίρεση δεκαδικού 2 ψηφίων από ακέραιο αριθμό με δανεισμό",null],[2,"Στον αριθμό «15.56», ποια είναι η διαφορά ανάμεσα στις αξίες που αναπαριστούν τα δύο «5»; ______","4.5",[],"Το «5» στη θέση των μονάδων αναπαριστά το 5, και το «5» στη θέση των δεκάτων αναπαριστά το 0.5· η διαφορά τους είναι 5 - 0.5 = 4.5. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Διαφορά ανάμεσα στις αξίες του ίδιου ψηφίου σε διαφορετικές δεκαδικές θέσεις",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"Προσθέστε πρώτα πριν αφαιρέσετε για να αποφύγετε αρνητικούς αριθμούς: (18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Αναδιάταξη όρων πρόσθεσης/αφαίρεσης δεκαδικών για αποφυγή αρνητικών αριθμών",null],[3,"Αν 20.54 - 15.7 + ▲ = 24.1, τότε ▲ = ______.","19.26",[],"Υπολογίστε πρώτα το γνωστό μέρος στα αριστερά: 20.54 - 15.7 = 4.84· έτσι 4.84 + ▲ = 24.1, άρα ▲ = 24.1 - 4.84 = 19.26. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Αντίστροφος υπολογισμός για εύρεση αγνώστου σε μεικτές πράξεις δεκαδικών",null],[2,"Ο κ. Τσαν έκανε ποδήλατο 2400 m από την Πόλη A στην Πόλη B, και έπειτα έκανε ποδήλατο 2 km 850 m έως την Πόλη C. Έκανε ποδήλατο ______ km συνολικά (δώστε την απάντησή σας ως δεκαδικό αριθμό).","5.25",[],"2400 m = 2.4 km· 2 km 850 m = 2.85 km· 2.4 + 2.85 = 5.25 km. | Βαθμολόγηση: Δώστε την απάντηση ως δεκαδικό αριθμό σε km (παραλείψτε τυχόν τελικό μηδέν).","fill","Μετατροπή μονάδων σε δεκαδικούς και πρόσθεση (m και km)",null]],"MATH-P4-12-AREA1":[[1,"Το εμβαδόν ενός χαρτονομίσματος των $20 Χονγκ Κονγκ είναι περίπου 98 ______.","τετραγωνικά εκατοστά",["εκατοστά","μέτρα","τετραγωνικά μέτρα"],"Το εμβαδόν πρέπει να μετράται σε «τετραγωνικές» μονάδες· ένα χαρτονόμισμα έχει διαστάσεις περίπου 14 cm × 7 cm ≈ 98 τετραγωνικά εκατοστά. | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή «τετραγωνικά εκατοστά».","mc","Διάκριση μονάδων μήκους από μονάδες εμβαδού",null],[1,"Μια τετράγωνη ξύλινη σανίδα έχει πλευρά μήκους 8 m. Ποιο είναι το εμβαδόν της σε m²;","64 m²",["16 m²","32 m²","80 m²"],"Εμβαδόν τετραγώνου = πλευρά × πλευρά = 8 × 8 = 64 m² (τα 32 m είναι η περίμετρος, όχι το εμβαδόν). | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή 64 m².","mc","Σύγχυση εμβαδού και περιμέτρου τετραγώνου (8×8 αντί 8×4)",null],[1,"Ένα ορθογώνιο χαρτόνι έχει εμβαδόν 96 cm² και πλάτος 8 cm. Το μήκος του είναι ______ cm.","12",[],"Μήκος = Εμβαδόν ÷ Πλάτος = 96 ÷ 8 = 12 cm. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Εύρεση μήκους ορθογωνίου από το εμβαδόν και το πλάτος",null],[1,"Ένα ορθογώνιο γκαζόν έχει μήκος 36 m και το πλάτος του είναι το μισό του μήκους του. Ποιο είναι το εμβαδόν αυτού του γκαζόν σε m²;","648 m²",[],"Πλάτος = 36 ÷ 2 = 18 (m)\nΕμβαδόν γκαζόν: 36 × (36 ÷ 2) = 36 × 18 = 648 (m²)\nΑπάντηση: Το εμβαδόν αυτού του γκαζόν είναι 648 m². | Βαθμολόγηση: Απαιτούνται η οριζόντια παράσταση, οι μονάδες και η τελική πρόταση απάντησης.","word","Το πλάτος είναι το μισό του μήκους και έπειτα υπολογισμός εμβαδού",null],[1,"Κοιτάξτε το σκιασμένο σχήμα στο χαρτί πλέγματος (κάθε μικρό τετράγωνο έχει πλευρά 1 cm και εμβαδόν 1 cm²): υπάρχουν 11 ολόκληρα τετράγωνα και 4 τρίγωνα μισού τετραγώνου. Το εμβαδόν του σκιασμένου μέρους είναι ______ cm².","13",[],"4 μισά τετράγωνα σχηματίζουν 2 ολόκληρα τετράγωνα· συνολικό εμβαδόν = 11 + 2 = 13 cm². | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Μέτρηση τετραγώνων σε χαρτί πλέγματος (2 μισά τετράγωνα = 1 ολόκληρο τετράγωνο)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"Ένας δάσκαλος κόβει ένα μεγάλο φύλλο χαρτιού σχεδίου εξίσου σε 4 μέρη, και κάθε μέρος είναι ένα τετράγωνο με πλευρά 9 cm. Ποιο ήταν το αρχικό εμβαδόν του μεγάλου φύλλου σχεδίου σε cm²;","324 cm²",[],"Αρχικό εμβαδόν φύλλου σχεδίου: 9 × 9 × 4 = 81 × 4 = 324 (cm²)\nΑπάντηση: Το αρχικό εμβαδόν του μεγάλου φύλλου σχεδίου ήταν 324 cm². | Βαθμολόγηση: Συνηθισμένο λάθος: υπολογισμός 9 × 4 = 36 (λανθασμένη εύρεση περιμέτρου).","word","Εύρεση αρχικού εμβαδού χαρτιού κομμένου σε 4 ίσα τετράγωνα",null],[2,"Ένα ορθογώνιο χαλάκι δαπέδου έχει μήκος 4 m και πλάτος 200 cm. Το εμβαδόν αυτού του χαλακιού είναι ______ m².","8",[],"Πρώτα μετατρέψτε τις μονάδες σε μέτρα: 200 cm = 2 m· Εμβαδόν = 4 × 2 = 8 m². | Βαθμολόγηση: Ο απευθείας υπολογισμός 4 × 200 = 800 βαθμολογείται με 0!","fill","Ανάμεικτες μονάδες μήκους στον υπολογισμό εμβαδού (μετατροπή cm σε m πρώτα)",null],[2,"Ένα σύρμα μήκους 1 m λυγίζεται για να σχηματίσει ακριβώς ένα τετράγωνο. Το εμβαδόν αυτού του τετραγώνου είναι ______ cm².","625",[],"1 m = 100 cm· μήκος πλευράς τετραγώνου = 100 ÷ 4 = 25 cm· Εμβαδόν = 25 × 25 = 625 cm². | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση· διπλή παγίδα (μετατροπή σε 100 cm, διαίρεση με 4 για την πλευρά, έπειτα ύψωση στο τετράγωνο).","fill","Σύρμα 1 m λυγισμένο σε τετράγωνο: μετατροπή μονάδων + από περίμετρο σε εμβαδόν",null],[2,"Ένα ορθογώνιο γκαζόν έχει περίμετρο 256 m και πλάτος 58 m. Ποιο είναι το εμβαδόν αυτού του γκαζόν σε m²; (Δείξτε την οριζόντια παράσταση, τα βήματα, την απάντηση και την τελική πρόταση απάντησης)","4060 m²",[],"Μήκος ορθογωνίου = 256 ÷ 2 - 58 = 128 - 58 = 70 (m)\nΕμβαδόν γκαζόν: 70 × 58 = 4060 (m²)\nΑπάντηση: Το εμβαδόν αυτού του γκαζόν είναι 4060 m². | Βαθμολόγηση: Εύρεση μήκους (2 μονάδες), εύρεση εμβαδού (2 μονάδες), μονάδες και τελική πρόταση απάντησης (2 μονάδες).","word","Εύρεση εμβαδού από την περίμετρο (κλασικό θέμα εξετάσεων)",null],[2,"Από ένα ορθογώνιο χαρτί χειροτεχνίας διαστάσεων 18 cm μήκος και 11 cm πλάτος, κόβεται το «μεγαλύτερο» δυνατό τετράγωνο. Το εμβαδόν του υπόλοιπου μέρους είναι ______ cm².","77",[],"Το μήκος πλευράς του μεγαλύτερου τετραγώνου ισούται με το πλάτος του ορθογωνίου (11 cm). Το υπόλοιπο μέρος έχει μήκος 11 cm και πλάτος 18 - 11 = 7 cm, άρα το εμβαδόν του = 11 × 7 = 77 cm² (ή 18×11 - 11×11 = 77). | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Κοπή του μεγαλύτερου τετραγώνου από ορθογώνιο και εύρεση του υπόλοιπου εμβαδού",null],[1,"(a) 9 L 34 mL = ______ mL· (b) 50 cm 1 mm = ______ mm.","(a) 9034; (b) 501",[],"(a) 9000 + 34 = 9034 mL· (b) 50 × 10 + 1 = 501 mm. | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Επανάληψη μετατροπών μονάδων χωρητικότητας και μήκους",null],[1,"Η πτήση HX101 αναχωρεί από το Χονγκ Κονγκ στις `10:20`, και η πτήση HX102 αναχωρεί στις `16:55`. Η διαφορά ανάμεσα στις ώρες αναχώρησης των δύο πτήσεων είναι ______ ώρες ______ λεπτά.","6, 35",[],"16:55 μείον 10:20 = 6 ώρες 35 λεπτά. | Βαθμολόγηση: Και τα δύο κενά πρέπει να είναι σωστά για να πάρετε μονάδες.","fill","Υπολογισμός χρονικού διαστήματος μεταξύ αναχωρήσεων πτήσεων",null],[2,"Οι διακοπές Χριστουγέννων και Πρωτοχρονιάς του σχολείου ξεκινούν στις 23 Δεκεμβρίου και τελειώνουν στις 3 Ιανουαρίου του επόμενου έτους (συμπεριλαμβανομένων και των δύο ημερών). Πόσες ημέρες διαρκούν συνολικά οι διακοπές; ______","12",[],"Ο Δεκέμβριος έχει 31 ημέρες: ημέρες τον Δεκέμβριο = 31 - 23 + 1 = 9 ημέρες· ημέρες τον Ιανουάριο = 3 ημέρες· σύνολο = 9 + 3 = 12 ημέρες. | Βαθμολόγηση: Αν ξεχάσετε να προσθέσετε 1 (υπολογίζοντας 31 - 23 = 8) ή ξεχάσετε ότι ο Δεκέμβριος έχει 31 ημέρες βαθμολογείστε με 0.","fill","Μέτρηση ημερών με συμπερίληψη των άκρων σε αλλαγή έτους (ο Δεκέμβριος έχει 31 ημέρες)",null]],"MATH-P4-11-PERIM":[[1,"Βρείτε την περίμετρο των παρακάτω σχημάτων:\n(a) Ένα τετράγωνο με πλευρά 7 cm έχει περίμετρο ______ cm·\n(b) Ένα ορθογώνιο με μήκος 23 m και πλάτος 11 m έχει περίμετρο ______ m.","(a) 28; (b) 68",[],"(a) 7 × 4 = 28 cm· (b) (23 + 11) × 2 = 34 × 2 = 68 m. | Βαθμολόγηση: 1 μονάδα για κάθε κενό· συνηθισμένο λάθος στο (b) είναι να ξεχνάτε να πολλαπλασιάσετε με το 2 και να γράφετε 34 m.","fill","Περίμετρος τετραγώνου και ορθογωνίου",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"Ένα ορθογώνιο παρτέρι έχει περίμετρο 72 m και μήκος 22 m. Ποιο είναι το πλάτος του σε m;","14 m",["28 m","36 m","50 m"],"Μήκος + Πλάτος = 72 ÷ 2 = 36 m· Πλάτος = 36 - 22 = 14 m. | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή 14 m· ο παραπλανητικός αριθμός 50 m = 72 - 22 (παράλειψη διαίρεσης με το 2).","mc","Εύρεση πλάτους ορθογωνίου από την περίμετρο και το μήκος",null],[2,"Βρείτε την περίμετρο του σχήματος σκάλας στα δεξιά (όλες οι γωνίες είναι ορθές γωνίες). Η περίμετρος αυτού του σχήματος είναι ______ cm.","84",[],"Με τη μέθοδο της μετατόπισης, μετακινήστε τα πάνω-δεξιά οριζόντια σκαλοπάτια προς τα πάνω και τα κατακόρυφα σκαλοπάτια προς τα δεξιά για να σχηματίσετε ένα πλήρες ορθογώνιο 24 cm επί 18 cm! Περίμετρος = (24 + 18) × 2 = 84 cm. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση· οι μαθητές συχνά τα παρατούν επειδή δεν δίνονται όλα τα μήκη των επιμέρους σκαλοπατιών.","fill","Μέθοδος μετατόπισης για περίμετρο σχήματος σκάλας",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"Μια ορθογώνια εγκοπή πλάτους 6 cm και βάθους 5 cm κόβεται από τη μέση της επάνω πλευράς ενός ορθογώνιου χαρτιού μήκους 20 cm και πλάτους 14 cm (σχηματίζοντας σχήμα U). Η περίμετρος του εναπομένοντος σχήματος είναι ______ cm.","78",[],"Η μετατόπιση της κάτω πλευράς της εγκοπής (6 cm) προς τα πάνω αποκαθιστά την αρχική επάνω πλευρά, αλλά οι δύο εσωτερικές κατακόρυφες πλευρές των 5 cm η καθεμία δεν μπορούν να απαλειφθούν και πρέπει να προστεθούν! Περίμετρος = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm. | Βαθμολόγηση: Η τυφλή εφαρμογή του κανόνα της σκάλας και η απάντηση 68 cm (παράλειψη των δύο εσωτερικών πλευρών των 5 cm) βαθμολογείται με 0!","fill","Περίμετρος κοίλου σχήματος U (πρέπει να συμπεριληφθούν οι δύο εσωτερικές κατακόρυφες πλευρές)",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"3 πανομοιότυπα τετράγωνα, το καθένα με πλευρά 6 cm, τοποθετούνται το ένα δίπλα στο άλλο σε μια σειρά για να σχηματίσουν ένα μεγάλο ορθογώνιο. Η περίμετρος αυτού του μεγάλου ορθογωνίου είναι ______ cm.","48",[],"Μήκος του μεγάλου ορθογωνίου = 6 × 3 = 18 cm, πλάτος = 6 cm· Περίμετρος = (18 + 6) × 2 = 48 cm (δεν μπορούμε να κάνουμε 24 × 3 = 72 cm επειδή 4 εφαπτόμενες πλευρές είναι κρυμμένες εσωτερικά). | Βαθμολόγηση: Η πρόσθεση των περιμέτρων των 3 τετραγώνων (72 cm) βαθμολογείται με 0.","fill","Μεταβολή περιμέτρου κατά την ένωση τετραγώνων δίπλα-δίπλα (κρυμμένες εσωτερικές ακμές)",null]],"MATH-P4-13-AREA2":[[1,"Το σχήμα στα δεξιά σχηματίζεται τοποθετώντας ένα ορθογώνιο 7 cm επί 5 cm και ένα τετράγωνο πλευράς 4 cm το ένα δίπλα στο άλλο (χωρίς επικάλυψη). Το συνολικό εμβαδόν του σχήματος είναι ______ cm².","51",[],"Εμβαδόν ορθογωνίου = 7 × 5 = 35 cm²· Εμβαδόν τετραγώνου = 4 × 4 = 16 cm²· Συνολικό εμβαδόν = 35 + 16 = 51 cm². | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Μέθοδος διαίρεσης για σύνθετο εμβαδόν σχήματος L",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"Δύο πανομοιότυπες ορθογώνιες κάρτες (η καθεμία μήκους 8 cm και πλάτους 2 cm) επικαλύπτονται μερικώς σε ορθή γωνία σχηματίζοντας σχήμα σταυρού. Ποιο είναι το συνολικό εμβαδόν που καλύπτεται από ολόκληρο το σχήμα σε cm²;","28 cm²",["16 cm²","24 cm²","32 cm²"],"Άθροισμα εμβαδών των δύο καρτών = 8 × 2 × 2 = 32 cm²· η επικαλυπτόμενη περιοχή στη μέση είναι ένα τετράγωνο πλευράς 2 cm (εμβαδόν = 2 × 2 = 4 cm²)· καθαρό καλυπτόμενο εμβαδόν = 32 - 4 = 28 cm². | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή 28 cm²· ο παραπλανητικός αριθμός 32 cm² ελέγχει αν ξεχάσατε να αφαιρέσετε το επικαλυπτόμενο εμβαδόν!","mc","Εμβαδόν επικαλυπτόμενων σχημάτων (πρέπει να αφαιρεθεί το επικαλυπτόμενο τετράγωνο)",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"Μια ορθογώνια κορνίζα φωτογραφίας έχει εξωτερικές διαστάσεις 14 cm μήκος και 10 cm πλάτος, με ένα εσωτερικό ορθογώνιο άνοιγμα διαστάσεων 8 cm μήκος και 6 cm πλάτος για τη φωτογραφία. Το εμβαδόν του ξύλινου πλαισίου (σκιασμένο μέρος) είναι ______ cm².","92",[],"Εμβαδόν μεγάλου ορθογωνίου = 14 × 10 = 140 cm²· Εμβαδόν εσωτερικού κενού ανοίγματος = 8 × 6 = 48 cm²· Σκιασμένο εμβαδόν = 140 - 48 = 92 cm². | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Μέθοδος αφαίρεσης (εξωτερικό μείον εσωτερικό) για εμβαδόν κούφιας κορνίζας",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"Σύμφωνα με την εγκλειστική ταξινόμηση των τετραπλεύρων, ποιο από τα παρακάτω τετράπλευρα είναι «είδος ορθογωνίου»;","Τετράγωνο",["Ρόμβος","Τραπέζιο","Γενικό παραλληλόγραμμο"],"Ένα τετράγωνο έχει τέσσερις ορθές γωνίες και απέναντι πλευρές ίσες και παράλληλες, καλύπτοντας πλήρως τον ορισμό του ορθογωνίου. Επομένως, το τετράγωνο είναι ένα είδος ορθογωνίου (καθώς και ρόμβος και παραλληλόγραμμο). | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή «Τετράγωνο».","mc","Εγκλειστική ιεραρχία τετραπλεύρων: το τετράγωνο είναι είδος ορθογωνίου",null],[1,"Ποιες από τις παρακάτω είναι «κοινές» ιδιότητες ενός γενικού παραλληλογράμμου και ενός ρόμβου;\nI. Δύο ζεύγη απέναντι πλευρών είναι ίσα σε μήκος  II. Δύο ζεύγη απέναντι πλευρών είναι παράλληλα  III. Και οι τέσσερις πλευρές είναι ίσες σε μήκος","Μόνο τα I και II",["Μόνο τα I και III","Μόνο τα II και III","I, II και III"],"Και τα δύο έχουν δύο ζεύγη απέναντι πλευρών που είναι παράλληλα και ίσα σε μήκος (I και II)· ωστόσο, μόνο ο ρόμβος έχει αναγκαστικά και τις τέσσερις πλευρές ίσες (το III δεν ισχύει για ένα γενικό παραλληλόγραμμο). | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή «Μόνο τα I και II».","mc","Κοινές ιδιότητες παραλληλογράμμου και ρόμβου (ερώτηση πολλαπλής επιλογής I/II/III)",null],[1,"Ο Τζε Λοκ έχει 3 ξυλάκια μπαμπού μήκους 5 cm, 5 cm και 8 cm. Για να σχηματίσει ένα παραλληλόγραμμο, χρειάζεται ένα ακόμα ξυλάκι μπαμπού μήκους ______ cm.","8",[],"Οι απέναντι πλευρές ενός παραλληλογράμμου είναι ίσες σε μήκος. Έχει ήδη δύο ξυλάκια των 5 cm και ένα των 8 cm, άρα χρειάζεται ένα ακόμα ξυλάκι των 8 cm. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Εύρεση της πλευράς που λείπει για σχηματισμό παραλληλογράμμου",null],[1,"Σε ένα χαρτί πλέγματος 5×5, η ένωση των τεσσάρων κορυφών (2, 4), (4, 2), (2, 0) και (0, 2) με τη σειρά σχηματίζει ένα τετράγωνο. Αν αντί γι' αυτό η αριστερή και η δεξιά κορυφή μετακινηθούν προς τα μέσα στο (3, 2) και (1, 2), το σχήμα που προκύπτει έχει τέσσερις ίσες πλευρές και καμία ορθή γωνία. Είναι ένας ______.","ρόμβος",[],"Οι διαγώνιοι διχοτομούνται κάθετα μεταξύ τους αλλά είναι άνισες σε μήκος (4 μονάδες κατακόρυφα, 2 μονάδες οριζόντια). Και οι τέσσερις πλάγιες πλευρές είναι ίσες χωρίς ορθές γωνίες, άρα πρέπει να είναι ρόμβος. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Σχεδίαση ρόμβου σε γεωπίνακα/χαρτί πλέγματος (4 ίσες πλευρές, καμία ορθή γωνία)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"Ο Χο Χιν έχει δύο ξύλινα ραβδιά μήκους 5 cm και 8 cm. Ποιο από τα παρακάτω ραβδιά πρέπει να προσθέσει ώστε να μπορέσει να σχηματίσει ένα τρίγωνο;","8 cm",["3 cm","13 cm","15 cm"],"Η τρίτη πλευρά πρέπει να είναι μεγαλύτερη από τη διαφορά των δύο πλευρών (8 - 5 = 3 cm) και μικρότερη από το άθροισμά τους (8 + 5 = 13 cm), δηλ. ανάμεσα σε 4 cm και 12 cm, άρα το 8 cm είναι σωστό. | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή 8 cm· τα 3 cm (3+5=8) και 13 cm (5+8=13) βρίσκονται στο όριο και δεν μπορούν να σχηματίσουν τρίγωνο.","mc","Τριγωνική ανισότητα: έγκυρο εύρος μήκους της τρίτης πλευράς",null]],"MATH-P4-16-DISSECT":[[2,"Ενώνοντας δύο πανομοιότυπα «ισοσκελή ορθογώνια τρίγωνα» κατά μήκος ίσων ακμών, ποιο από τα παρακάτω σχήματα «ΔΕΝ ΜΠΟΡΕΙ» να σχηματιστεί;","Τραπέζιο",["Τετράγωνο","Παραλληλόγραμμο","Μεγαλύτερο ισοσκελές ορθογώνιο τρίγωνο"],"Η ένωση κατά μήκος των υποτεινουσών δίνει τετράγωνο· η ένωση κατά μήκος των κάθετων πλευρών δίνει μεγαλύτερο ισοσκελές ορθογώνιο τρίγωνο ή παραλληλόγραμμο· καμία διάταξη δεν μπορεί να σχηματίσει τραπέζιο με ένα μόνο ζεύγος παράλληλων πλευρών. | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή «Τραπέζιο».","mc","Ένωση δύο πανομοιότυπων ισοσκελών ορθογώνιων τριγώνων (δεν μπορεί να σχηματιστεί τραπέζιο)",null],[1,"Όταν δύο πανομοιότυποι ρόμβοι (που δεν είναι τετράγωνα) ενώνονται κατά μήκος μιας πλευράς, θα σχηματίσουν οπωσδήποτε ένα ______.","Παραλληλόγραμμο",["Τετράγωνο","Ορθογώνιο","Τραπέζιο"],"Ένας ρόμβος έχει παράλληλες απέναντι πλευρές και τέσσερις ίσες πλευρές· τοποθετώντας δύο πανομοιότυπους ρόμβους δίπλα-δίπλα, οι επάνω/κάτω πλευρές παραμένουν παράλληλες και οι αριστερές/δεξιές πλευρές παραμένουν παράλληλες, σχηματίζοντας ένα παραλληλόγραμμο. | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή «Παραλληλόγραμμο».","mc","Ένωση δύο πανομοιότυπων ρόμβων",null],[1,"(a) 4 πανομοιότυπα ισόπλευρα τρίγωνα μπορούν να συναρμολογηθούν για να σχηματίσουν μια ______· (b) 2 τρίγωνα και 3 ορθογώνια μπορούν να συναρμολογηθούν για να σχηματίσουν ένα ______.","(a) τριγωνική πυραμίδα; (b) τριγωνικό πρίσμα",[],"(a) 1 τριγωνική βάση + 3 τριγωνικές παράπλευρες έδρες = τριγωνική πυραμίδα· (b) 2 τριγωνικές βάσεις + 3 ορθογώνιες παράπλευρες έδρες = τριγωνικό πρίσμα. | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Αναγνώριση 3Δ στερεών από τις 2Δ επίπεδες έδρες τους",null],[3,"Το σχήμα στα δεξιά σχηματίζεται από 4 πανομοιότυπα μικρά ισόπλευρα τρίγωνα που φτιάχνουν ένα μεγάλο ισόπλευρο τρίγωνο (1 στην κορυφή, 3 στην κάτω σειρά: όρθιο-αριστερά, ανεστραμμένο-μέση, όρθιο-δεξιά). Πόσοι «ρόμβοι» μπορούν να μετρηθούν συνολικά σε αυτό το σχήμα;","3",[],"Το ανεστραμμένο ισόπλευρο τρίγωνο στη μέση μπορεί να συνδυαστεί ξεχωριστά με το «επάνω τρίγωνο», το «κάτω αριστερά τρίγωνο» και το «κάτω δεξιά τρίγωνο», σχηματίζοντας 3 ρόμβους σε διαφορετικούς προσανατολισμούς! | Βαθμολόγηση: Η παράλειψη των πλάγιων ρόμβων και η απάντηση 1 ή 2 βαθμολογείται με 0.","fill","Καταμέτρηση όλων των ρόμβων σε σύνθετο τριγωνικό σχήμα χωρίς παραλείψεις",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"Ποιο από τα παρακάτω 2Δ σχήματα «ΔΕΝ» είναι αξονικά συμμετρικό σχήμα (δηλ. έχει 0 άξονες συμμετρίας);","Γενικό παραλληλόγραμμο (ούτε ορθογώνιο ούτε ρόμβος)",["Ορθογώνιο","Ρόμβος","Ισοσκελές τραπέζιο"],"Ένα ορθογώνιο έχει 2 άξονες συμμετρίας, ένας ρόμβος έχει 2 και ένα ισοσκελές τραπέζιο έχει 1. Ένα γενικό παραλληλόγραμμο δεν μπορεί να διπλωθεί κατά μήκος καμίας ευθείας γραμμής ώστε τα δύο μισά να ταυτιστούν πλήρως, άρα έχει 0 άξονες συμμετρίας! | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή «Γενικό παραλληλόγραμμο»· η νούμερο 1 παγίδα συμμετρίας στις εξετάσεις!","mc","Το γενικό παραλληλόγραμμο έχει 0 άξονες συμμετρίας",null],[1,"Γράψτε τον αριθμό των αξόνων συμμετρίας για κάθε 2Δ σχήμα: (a) Ένα τετράγωνο έχει ______· (b) Ένα ισόπλευρο τρίγωνο έχει ______· (c) Ένα ορθογώνιο (που δεν είναι τετράγωνο) έχει ______.","(a) 4; (b) 3; (c) 2",[],"Ένα τετράγωνο έχει 4 (2 διχοτόμους πλευρών και 2 διαγωνίους)· ένα ισόπλευρο τρίγωνο έχει 3· ένα ορθογώνιο έχει μόνο 2 (το δίπλωμα κατά μήκος μιας διαγωνίου δεν ταυτίζεται!). | Βαθμολόγηση: 1 μονάδα για κάθε κενό· στο (c) συχνά δίνεται λανθασμένα η απάντηση 4.","fill","Αριθμός αξόνων συμμετρίας κοινών πολυγώνων",null],[1,"Ποια από τα παρακάτω αγγλικά γράμματα είναι αξονικά συμμετρικά σχήματα; (Πρέπει να είναι όλα σωστά για να πάρετε μονάδες) `A  F  H  M  N  S  T`","A, H, M, T",[],"Τα A, M και T έχουν το καθένα 1 κατακόρυφο άξονα συμμετρίας· το H έχει 2 άξονες συμμετρίας· τα F, N και S δεν έχουν άξονες συμμετρίας (σημείωση: τα N και S έχουν μόνο περιστροφική συμμετρία, όχι αξονική συμμετρία). | Βαθμολόγηση: Πρέπει να είναι όλα σωστά για να πάρετε μονάδες· οι μαθητές συχνά συγχέουν την περιστροφική συμμετρία (N, S) με την αξονική συμμετρία.","fill","Αναγνώριση αξονικά συμμετρικών αγγλικών γραμμάτων· όλα ή τίποτα",null]],"MATH-P4-14-COMPASS8":[[1,"Αν η Σζε Κι κοιτάζει αυτή τη στιγμή προς τα «νοτιοανατολικά (ΝΑ)», ποια κατεύθυνση βρίσκεται πίσω της;","Βορειοδυτικά (ΒΔ)",["Νοτιοδυτικά (ΝΔ)","Βορειοανατολικά (ΒΑ)","Δυτικά (Δ)"],"Η Ανατολή είναι αντίθετη από τη Δύση και ο Νότος είναι αντίθετος από τον Βορρά, άρα η αντίθετη κατεύθυνση από τα νοτιοανατολικά (ΝΑ) είναι τα βορειοδυτικά (ΒΔ). | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή «Βορειοδυτικά (ΒΔ)».","mc","Αντίθετες κατευθύνσεις ανάμεσα στα 8 σημεία της πυξίδας",null],[1,"Ο Τζε Λοκ κοιτάζει βορειοανατολικά (ΒΑ). (a) Αφού στρίψει δεξιά κατά μία ορθή γωνία, θα κοιτάζει ______· (b) Αν αντί γι' αυτό στρίψει αριστερά κατά δύο ορθές γωνίες, θα κοιτάζει ______.","(a) Νοτιοανατολικά (ΝΑ); (b) Νοτιοδυτικά (ΝΔ)",[],"Δεξιόστροφα τα 8 σημεία της πυξίδας: Β → ΒΑ → Α → ΝΑ → Ν → ΝΔ → Δ → ΒΔ. Κάθε ορθή γωνία (90°) μετακινείται κατά 2 βήματα: στρίβοντας δεξιά 90° από ΒΑ φτάνουμε ΝΑ· στρίβοντας 180° φτάνουμε στην αντίθετη κατεύθυνση ΝΔ. | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Στροφή κατά ορθές γωνίες (90°/180° δεξιόστροφα/αριστερόστροφα) σε πυξίδα 8 σημείων",null],[1,"Ανατρέξτε στον χάρτη του Ζωολογικού Πάρκου (ο Βορράς είναι επάνω· πλέγμα 3×3: επάνω σειρά «Σχολείο, Αίθουσα Καρχαριών, Θέατρο» | μεσαία σειρά «Αίθουσα Πάντα, Τερματικός Σταθμός Λεωφορείων, Τουαλέτες» | κάτω σειρά «Κυλικείο, Αίθουσα Πιγκουίνων, Ταχυδρομείο»):\n(a) Το Ταχυδρομείο βρίσκεται ______ από τον Τερματικό Σταθμό Λεωφορείων·\n(b) Το Σχολείο βρίσκεται ______ από τον Τερματικό Σταθμό Λεωφορείων·\n(c) Το ______ βρίσκεται νοτιοδυτικά (ΝΔ) από τον Τερματικό Σταθμό Λεωφορείων.","(a) Νοτιοανατολικά (ΝΑ); (b) Βορειοδυτικά (ΒΔ); (c) Κυλικείο",[],"Με τον Τερματικό Σταθμό Λεωφορείων ως κέντρο αναφοράς: το Ταχυδρομείο (κάτω δεξιά) βρίσκεται ΝΑ· το Σχολείο (επάνω αριστερά) βρίσκεται ΒΔ· το Κυλικείο (κάτω αριστερά) βρίσκεται ΝΔ. | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Σχετικός εντοπισμός θέσης σε χάρτη πλέγματος 8 κατευθύνσεων",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Σχολείο","Αίθουσα Καρχαριών","Θέατρο"],["Αίθουσα Πάντα","Τερματικός Σταθμός Λεωφορείων","Τουαλέτες"],["Κυλικείο","Αίθουσα Πιγκουίνων","Ταχυδρομείο"]]}],[2,"Στον χάρτη πλέγματος 3×3 της αυλής (ο Βορράς είναι επάνω: επάνω σειρά «Κυλικείο, Παρτέρι, Θερμοκήπιο» | μεσαία σειρά «Σημείο A, Σημείο B, Σημείο C» | κάτω σειρά «Είσοδος, Σημείο D, Αίθουσα»), η Σάμερ στέκεται «νοτιοανατολικά (ΝΑ) από το Κυλικείο» και επίσης «νοτιοδυτικά (ΝΔ) από το Θερμοκήπιο». Σε ποιο σημείο στέκεται η Σάμερ; ______","Σημείο B",[],"Η διαγώνιος ΝΑ από το Κυλικείο (επάνω αριστερά) περνά από τα «Σημείο B, Αίθουσα»· η διαγώνιος ΝΔ από το Θερμοκήπιο (επάνω δεξιά) περνά από τα «Σημείο B, Είσοδος»· η τομή τους είναι το «Σημείο B». | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση.","fill","Εύρεση σημείου τομής από δύο στοιχεία κατεύθυνσης πυξίδας",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Κυλικείο","Παρτέρι","Θερμοκήπιο"],["Σημείο A","Σημείο B","Σημείο C"],["Είσοδος","Σημείο D","Αίθουσα"]]}],[2,"Κοιτάξτε την κάτοψη του εμπορικού κέντρου (Σημείωση: το βέλος του Βορρά B δείχνει «45° προς τα επάνω αριστερά»! Πλέγμα 3×3: επάνω σειρά «Κοσμηματοπωλείο, Εστιατόριο, Μπουτίκ» | μεσαία σειρά «Γραφείο Πληροφοριών, Αίθριο, Ρούχα» | κάτω σειρά «Βιβλιοπωλείο, Τουαλέτες, Καφετέρια»):\n(a) Το Κοσμηματοπωλείο βρίσκεται ______ από το Αίθριο·\n(b) Το Εστιατόριο βρίσκεται ______ από το Αίθριο·\n(c) Τα Ρούχα βρίσκονται ______ από το Αίθριο.","(a) Βόρεια (Β); (b) Βορειοανατολικά (ΒΑ); (c) Νοτιοανατολικά (ΝΑ)",[],"Εφόσον ο Β δείχνει επάνω αριστερά: επάνω αριστερά = Β, επάνω = ΒΑ, επάνω δεξιά = Α, δεξιά = ΝΑ, κάτω δεξιά = Ν, κάτω = ΝΔ, κάτω αριστερά = Δ, αριστερά = ΒΔ. Επομένως, το Κοσμηματοπωλείο (επάνω αριστερά) είναι Β, το Εστιατόριο (επάνω) είναι ΒΑ, και τα Ρούχα (δεξιά) είναι ΝΑ. | Βαθμολόγηση: 1 μονάδα για κάθε κενό· κλασική παγίδα με κεκλιμένο βέλος Βορρά!","fill","Επαναπροσανατολισμός 8 κατευθύνσεων πυξίδας με κεκλιμένο βέλος Βορρά (45° επάνω αριστερά)",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["Κοσμηματοπωλείο","Εστιατόριο","Μπουτίκ"],["Γραφείο Πληροφοριών","Αίθριο","Ρούχα"],["Βιβλιοπωλείο","Τουαλέτες","Καφετέρια"]]}],[2,"Σε έναν χάρτη γειτονιάς 3×3 (ο Βορράς είναι επάνω: επάνω σειρά «Ταχυδρομείο, Πάρκο, Σχολείο» | μεσαία σειρά «Βιβλιοπωλείο, Πλατεία, Αγορά» | κάτω σειρά «Κλινική, Σταθμός, Τράπεζα»):\n(a) Το Βιβλιοπωλείο βρίσκεται νοτιοδυτικά (ΝΔ) από το ______·\n(b) Η Κλινική βρίσκεται νότια (Ν) από το ______.","(a) Πάρκο; (b) Βιβλιοπωλείο (ή Ταχυδρομείο)",[],"(a) «Το Βιβλιοπωλείο είναι ΝΔ από το Χ» σημαίνει ότι το Χ είναι ΒΑ από το Βιβλιοπωλείο — ΒΑ από το Βιβλιοπωλείο (μεσαία σειρά αριστερά) είναι το Πάρκο (επάνω σειρά μέση)!\n(b) Η Κλινική (κάτω αριστερά) βρίσκεται νότια από το Βιβλιοπωλείο (μεσαία σειρά αριστερά) και το Ταχυδρομείο (επάνω αριστερά). | Βαθμολόγηση: 1 μονάδα για κάθε κενό· συνηθισμένο λάθος στο (a) είναι να κοιτάζετε ΝΔ από το Βιβλιοπωλείο (αντίστροφη κατεύθυνση)!","fill","Αντίστροφη διατύπωση πυξίδας: «Το Α είναι ΝΔ από το ___»",null],[1,"Το λεωφορείο 45A αναχωρεί από τον Τερματικό Σταθμό Λεωφορείων (0, 2), ταξιδεύει πρώτα βορειοανατολικά (ΒΑ) προς το Πάρκο (1, 1), έπειτα ανατολικά (Α) προς το Εμπορικό Κέντρο (2, 1) και τέλος βόρεια (Β) προς το Κολυμβητήριο (2, 0). Στο «ταξίδι της επιστροφής» κατά μήκος της ίδιας διαδρομής από το Κολυμβητήριο πίσω στον Τερματικό Σταθμό Λεωφορείων, ταξιδεύει πρώτα ______, έπειτα ______ και τέλος ______.","Νότια (Ν), Δυτικά (Δ), Νοτιοδυτικά (ΝΔ)",[],"Κάθε σκέλος της διαδρομής επιστροφής έχει την ακριβώς αντίθετη κατεύθυνση: Β → Ν, Α → Δ, ΒΑ → ΝΔ. | Βαθμολόγηση: Και οι τρεις κατευθύνσεις πρέπει να είναι σωστές για να πάρετε μονάδες.","fill","Κατευθύνσεις επιστροφής λεωφορειακής διαδρομής πολλαπλών σκελών",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"Τερματικός Σταθμός Λεωφορείων","pos":[0,2]},{"name":"Πάρκο","pos":[1,1]},{"name":"Εμπορικό Κέντρο","pos":[2,1]},{"name":"Κολυμβητήριο","pos":[2,0]}]}],[3,"Δεν υπάρχει βέλος Βορρά σε έναν χάρτη, αλλά το Σημείο A βρίσκεται ακριβώς επάνω από το Σημείο B, και μας λένε ότι «το Σημείο A βρίσκεται νοτιοανατολικά (ΝΑ) από το Σημείο B». Αν το Σημείο C βρίσκεται ακριβώς δεξιά από το Σημείο B, τότε το Σημείο C βρίσκεται ______ από το Σημείο B.","Νοτιοδυτικά (ΝΔ)",[],"Αν το ακριβώς προς τα επάνω είναι ΝΑ, τότε η στροφή 90° δεξιόστροφα (ακριβώς προς τα δεξιά) αντιστοιχεί σε στροφή 90° δεξιόστροφα από ΝΑ: ΝΑ → Ν → ΝΔ! Άρα το Σημείο C βρίσκεται νοτιοδυτικά (ΝΔ) από το Σημείο B. | Βαθμολόγηση: Απονέμεται 1 μονάδα για τη σωστή απάντηση· συλλογισμός χωρικής περιστροφής υψηλού επιπέδου.","fill","Συμπέρασμα κατεύθυνσης τρίτου σημείου χωρίς βέλος Βορρά",null]],"MATH-P4-18-BAR2":[[1,"Κοιτάξτε το οριζόντιο ραβδόγραμμα «Σνακ που πουλήθηκαν σήμερα στο κυλικείο» (κάθε υποδιαίρεση αναπαριστά 10 μερίδες): Σάντουιτς 30, Λουκάνικο 20, Φτερούγες 60, Σίου Μάι 70, Ψαροκροκέτες 100.\n(a) Ο αριθμός των Φτερουγών που πουλήθηκαν είναι ______ φορές ο αριθμός των Σάντουιτς·\n(b) Το Σίου Μάι αντιστοιχεί στα ______ όλων των σνακ που πουλήθηκαν (εκφράστε στην απλούστερη μορφή).","(a) 2; (b) 1/4",[],"(a) 60 ÷ 30 = 2 φορές· (b) Σύνολο = 30 + 20 + 60 + 70 + 100 = 280 μερίδες· Σίου Μάι = 70/280 = 1/4. | Βαθμολόγηση: Η παράλειψη απλοποίησης του (b) (γραφή 70/280) αφαιρεί μονάδες.","fill","Ανάγνωση οριζόντιου ραβδογράμματος + απλοποίηση κλάσματος",{"kind":"bar_chart","orientation":"horizontal","title":"Σνακ που πουλήθηκαν σήμερα στο κυλικείο","unitPerGrid":10,"items":[{"label":"Σάντουιτς","value":30},{"label":"Λουκάνικο","value":20},{"label":"Φτερούγες","value":60},{"label":"Σίου Μάι","value":70},{"label":"Ψαροκροκέτες","value":100}]}],[1,"Ανατρέξτε στο ραβδόγραμμα «Αγαπημένα μαθήματα μαθητών» (1 υποδιαίρεση αναπαριστά 50 μαθητές): Κινέζικα 100, Αγγλικά 50, Μαθηματικά 150, Γενικές Γνώσεις 150, Πληροφορική 250.\n(a) Πόσοι μαθητές ψήφισαν συνολικά; ______·\n(b) Ο αριθμός των μαθητών που τους αρέσει η Πληροφορική είναι ______ φορές ο αριθμός εκείνων που τους αρέσουν τα Αγγλικά.","(a) 700; (b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 μαθητές· (b) 250 ÷ 50 = 5 φορές. | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Ραβδόγραμμα μεγάλης κλίμακας (1 υποδιαίρεση = 50)",{"kind":"bar_chart","orientation":"vertical","title":"Αγαπημένα μαθήματα μαθητών","unitPerGrid":50,"items":[{"label":"Κινέζικα","value":100},{"label":"Αγγλικά","value":50},{"label":"Μαθηματικά","value":150},{"label":"Γενικές Γνώσεις","value":150},{"label":"Πληροφορική","value":250}]}],[2,"Ένα σχολείο καταγράφει τον αριθμό των μαθητών που εγγράφηκαν σε εξωσχολικές δραστηριότητες: Λάτιν Χορός 118, Συμφωνική Μπάντα 104, Επιτραπέζια Αντισφαίριση 135, Ποδόσφαιρο 109. Αν όλα τα στοιχεία «στρογγυλοποιηθούν στην πλησιέστερη δεκάδα» πριν σχεδιαστεί ένα ραβδόγραμμα όπου 1 υποδιαίρεση αναπαριστά 10 μαθητές:\n(a) Η Επιτραπέζια Αντισφαίριση πρέπει να σχεδιαστεί με ______ υποδιαιρέσεις· (b) Η Συμφωνική Μπάντα πρέπει να σχεδιαστεί με ______ υποδιαιρέσεις.","(a) 14; (b) 10",[],"Το 135 στρογγυλοποιείται στο 140 (140 ÷ 10 = 14 υποδιαιρέσεις)· το 104 στρογγυλοποιείται στο 100 (100 ÷ 10 = 10 υποδιαιρέσεις). | Βαθμολόγηση: 1 μονάδα για κάθε κενό· το 135 έχει ψηφίο μονάδων 5 και πρέπει να στρογγυλοποιηθεί προς τα πάνω στο 140!","fill","Στρογγυλοποίηση δεδομένων στην πλησιέστερη δεκάδα πριν τη σχεδίαση ραβδογράμματος",null],[2,"Ένα κατάστημα ρούχων στρογγυλοποιεί τις πωλήσεις διαφόρων μπλουζών «στην πλησιέστερη δεκάδα» για να φτιάξει ένα ραβδόγραμμα, το οποίο δείχνει περίπου 60 γυναικείες μπλούζες που πουλήθηκαν. Ποιες από τις παρακάτω θα μπορούσαν να είναι οι «πραγματικές» πωλήσεις γυναικείων μπλουζών;","64 τεμάχια",["54 τεμάχια","65 τεμάχια","49 τεμάχια"],"Οι αριθμοί που στρογγυλοποιούνται στο 60 στην πλησιέστερη δεκάδα κυμαίνονται από 55 έως 64: 54 → 50, 65 → 70, 49 → 50· μόνο τα 64 τεμάχια στρογγυλοποιούνται στο 60. | Βαθμολόγηση: Απονέμεται 1 μονάδα για την επιλογή «64 τεμάχια».","mc","Συμπέρασμα πιθανών πραγματικών τιμών από στρογγυλοποιημένη ένδειξη ραβδογράμματος (60)",null],[1,"Ποτά που πουλήθηκαν από έναν αυτόματο πωλητή την τελευταία ώρα: Χυμός Μήλου 5 συσκευασίες, Χυμός Πορτοκάλι 6 συσκευασίες, Τσάι Χρυσάνθεμου 3 συσκευασίες, Χυμός Σταφύλι 4 συσκευασίες, Πράσινο Τσάι 2 συσκευασίες.\n(a) Πόσες συσκευασίες «χυμού» πουλήθηκαν την τελευταία ώρα; ______·\n(b) Ο χυμός αντιστοιχούσε στα ______ όλων των ποτών που πουλήθηκαν (εκφράστε στην απλούστερη μορφή).","(a) 15; (b) 3/4",[],"(a) Οι χυμοί περιλαμβάνουν Χυμό Μήλου, Χυμό Πορτοκάλι και Χυμό Σταφύλι: 5 + 6 + 4 = 15 συσκευασίες (εξαιρούνται τα τσάγια)· (b) Σύνολο ποτών = 20 συσκευασίες, άρα 15/20 = 3/4. | Βαθμολόγηση: Η συμπερίληψη του Τσαγιού Χρυσάνθεμου ή του Πράσινου Τσαγιού ως χυμού είναι λάθος· η παράλειψη απλοποίησης του (b) αφαιρεί μονάδες.","fill","Φιλτράρισμα κατηγοριών πριν την άθροιση (μέτρηση μόνο χυμών, εξαίρεση τσαγιών)",{"kind":"bar_chart","orientation":"vertical","title":"Ποτά που πουλήθηκαν από αυτόματο πωλητή (Τελευταία ώρα)","unitPerGrid":1,"items":[{"label":"Χυμός Μήλου","value":5},{"label":"Χυμός Πορτοκάλι","value":6},{"label":"Τσάι Χρυσάνθεμου","value":3},{"label":"Χυμός Σταφύλι","value":4},{"label":"Πράσινο Τσάι","value":2}]}],[1,"Κοιτάξτε το ραβδόγραμμα «Μηνιαίες αποταμιεύσεις τεσσάρων μαθητών» (1 υποδιαίρεση αναπαριστά $20): Άλεξ $120, Κλόε $160, Ράιαν $90 (4.5 υποδιαιρέσεις), Σόνια $140.\n(a) Ο Άλεξ και η Κλόε αποταμίευσαν $______ συνολικά·\n(b) Ο Ράιαν αποταμίευσε $______ λιγότερα από τη Σόνια.","(a) 280; (b) 50",[],"(a) 120 + 160 = $280· (b) 140 - 90 = $50. | Βαθμολόγηση: 1 μονάδα για κάθε κενό.","fill","Ραβδόγραμμα με 1 υποδιαίρεση = $20 και ανάγνωση μισής υποδιαίρεσης ($90)",{"kind":"bar_chart","orientation":"vertical","title":"Μηνιαίες αποταμιεύσεις τεσσάρων μαθητών","unitPerGrid":20,"items":[{"label":"Άλεξ","value":120},{"label":"Κλόε","value":160},{"label":"Ράιαν","value":90},{"label":"Σόνια","value":140}]}],[3,"Συνεχίζοντας από τα δεδομένα του ραβδογράμματος του καταστήματος ρούχων: οι πραγματικές πωλήσεις ήταν 68 ανδρικές μπλούζες και 54 γυναικείες μπλούζες. Κάθε χαρτόκουτο χωράει το πολύ 8 ενδύματα. Για να συσκευαστούν όλες οι ανδρικές μπλούζες για παράδοση, χρειάζονται τουλάχιστον ______ χαρτόκουτα.","9",[],"Συσκευάστε μόνο τις ανδρικές μπλούζες (οι 54 γυναικείες μπλούζες είναι περιττή πληροφορία): 68 ÷ 8 = 8 (κουτιά) … 4 (ενδύματα). Τα 4 εναπομείναντα ενδύματα χρειάζονται 1 επιπλέον κουτί, άρα χρειάζονται τουλάχιστον 8 + 1 = 9 κουτιά. | Βαθμολόγηση: Η πρόσθεση των γυναικείων μπλουζών ή η παράλειψη στρογγυλοποίησης προς τα πάνω (απάντηση 8) βαθμολογείται με 0.","fill","Δεδομένα ραβδογράμματος με περιττή πληροφορία + λογική στρογγυλοποίησης υπολοίπου προς τα πάνω",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "el") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
