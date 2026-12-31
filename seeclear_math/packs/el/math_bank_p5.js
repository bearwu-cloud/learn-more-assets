(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['el']=r.LM_MATH_BANKS_BY_LANG['el']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Βάση ' + base + ' ' + u + '</text>' +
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
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Βάση ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Βάση ' + base + ' ' + u + '</text>' +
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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Άνω βάση ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Κάτω βάση ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Μήκος ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">Πλάτος ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">Ύψος ' + Hh + ' ' + u + '</text>' +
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
        [0, 'Β'], [45, 'Βορειοανατολικά (ΒΑ)'], [90, 'Ανατολικά'], [135, 'Νοτιοανατολικά (ΝΑ)'],
        [180, 'Νότια'], [225, 'Νοτιοδυτικά (ΝΔ)'], [270, 'Δυτικά'], [315, 'Βορειοδυτικά (ΒΔ)']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Αριθμός ατόμων') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', 'Τρία εκατομμύρια τετρακόσιες πέντε χιλιάδες διακόσια', 'Τρία εκατομμύρια τετρακόσιες πενήντα χιλιάδες διακόσια', 'Τριάντα τέσσερα εκατομμύρια πενήντα χιλιάδες διακόσια', 'Τρία εκατομμύρια τετρακόσιες πέντε χιλιάδες μηδέν διακόσια'],
        ['6 080 500', 'Έξι εκατομμύρια ογδόντα χιλιάδες πεντακόσια', 'Έξι εκατομμύρια οκτακόσιες χιλιάδες πεντακόσια', 'Εξήντα εκατομμύρια οκτακόσιες χιλιάδες πεντακόσια', 'Έξι εκατομμύρια ογδόντα πέντε χιλιάδες'],
        ['8 500 040', 'Οκτώ εκατομμύρια πεντακόσιες χιλιάδες σαράντα', 'Οκτώ εκατομμύρια πενήντα χιλιάδες σαράντα', 'Οκτώ εκατομμύρια πεντακόσιες χιλιάδες τετρακόσια', 'Ογδόντα πέντε εκατομμύρια σαράντα']
      ]);
      return H.mkQ(1, 'Γράψε τον πολυψήφιο αριθμό « ' + pack[0] + ' » ολογράφως:',
        pack[1], [pack[2], pack[3], pack[4]], 'Χωρίζουμε σε ομάδες των 4 ψηφίων (μυριάδες και μονάδες)· τα συνεχόμενα 0 στη μέση κάθε ομάδας διαβάζονται ως ένα «μηδέν», ενώ τα 0 στο τέλος της ομάδας δεν διαβάζονται.', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['Είκοσι εκατομμύρια πεντακόσιες χιλιάδες τριακόσια', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['Σαράντα τρία εκατομμύρια εβδομήντα', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['Εβδομήντα εκατομμύρια ογδόντα τέσσερις χιλιάδες', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, 'Γράψε τον αριθμό « ' + pack[0] + ' » γράφεται με ψηφία:',
        pack[1], [pack[2], pack[3], pack[4]], 'Γράφουμε πρώτα την ομάδα των μυριάδων και συμπληρώνουμε τα 4 ψηφία της ομάδας των μονάδων (με 0 όπου χρειάζεται), οπότε παίρνουμε ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, 'Ανάμεσα στους τέσσερις αριθμούς « ' + num + ' », σε αυτόν τον πολυψήφιο αριθμό, το ψηφίο « ' + d + ' » σε ποια θέση βρίσκεται;',
        'Θέση των εκατομμυρίων', ['Εκατοντάδες χιλιάδες', 'Θέση των δεκάδων εκατομμυρίων', 'Δεκάδες χιλιάδες'],
        'Η 7η θέση από τα δεξιά είναι η θέση των εκατομμυρίων, άρα το ' + d + ' αντιπροσωπεύει ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, 'Ανάμεσα στους τέσσερις αριθμούς « ' + num + ' », ποια είναι η αξία του ψηφίου « ' + d + ' » τι αξία αντιπροσωπεύει;',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' βρίσκεται στη θέση των εκατομμυρίων, οπότε αντιπροσωπεύει ' + d + ' 000 000(' + d + ' εκατομμύρια).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, 'Χώρισε το ' + num.toLocaleString('en-US') + ' στρογγυλοποιημένος στις [δεκάδες χιλιάδων]:',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        'Για στρογγυλοποίηση στις δεκάδες χιλιάδων κοιτάμε το ψηφίο των χιλιάδων « ' + th + ' » (≥ 5 στρογγυλοποιείται προς τα πάνω), προσθέτουμε 1 στις δεκάδες χιλιάδων και βάζουμε 0 στα επόμενα ψηφία, οπότε παίρνουμε ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, 'Χώρισε το ' + num.toLocaleString('en-US') + ' στρογγυλοποιημένος στις [εκατοντάδες χιλιάδων]:',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        'Κοιτάμε το ψηφίο των δεκάδων χιλιάδων « ' + tm + ' » (< 5 στρογγυλοποιείται προς τα κάτω), οι εκατοντάδες χιλιάδων μένουν ίδιες και βάζουμε 0 στα πέντε επόμενα ψηφία, οπότε παίρνουμε ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'Ο συνολικός αριθμός επισκεπτών σε ένα έτος στο Χονγκ Κονγκ ήταν ' + num.toLocaleString('en-US') + ' επισκέπτες. Πόσοι είναι περίπου αν στρογγυλοποιηθεί στα [εκατομμύρια];',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        'Κοιτάμε το ψηφίο των εκατοντάδων χιλιάδων ' + hm + ' ≥ 5, οπότε προσθέτουμε 1 στα εκατομμύρια και παίρνουμε ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, 'Χώρισε το ' + (w * 10000).toLocaleString('en-US') + ' γραμμένος σε «δεκάδες χιλιάδες»:',
        w + ' δεκάδες χιλιάδες', [(w * 10) + ' δεκάδες χιλιάδες', H.fmt(w / 10, 1) + ' δεκάδες χιλιάδες', (w * 100) + ' δεκάδες χιλιάδες'],
        'Αφαιρώντας τα 4 τελευταία 0 μετατρέπεται σε δεκάδες χιλιάδες: ' + w + ' δεκάδες χιλιάδες.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, 'Πόσες δεκάδες χιλιάδες είναι 100 εκατομμύρια; Όταν γράφουμε « ' + yi + ' εκατοντάδες εκατομμύρια» με αριθμούς, μετά το ' + yi + ' πόσα 0 υπάρχουν συνολικά;',
        '10000 δεκάδες χιλιάδες, με 8 μηδενικά μετά', ['1000 δεκάδες χιλιάδες, με 7 μηδενικά μετά', '100 δεκάδες χιλιάδες, με 6 μηδενικά μετά', '100000 δεκάδες χιλιάδες, με 9 μηδενικά μετά'],
        '100 εκατομμύρια = 100 000 000 = 10000 δεκάδες χιλιάδες, με 8 μηδενικά συνολικά.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, 'Βάλε τους παρακάτω τέσσερις πολυψήφιους αριθμούς από τον μικρότερο στον μεγαλύτερο (βαθμολογείται μόνο αν είναι όλοι σωστοί): 989 999, 1 002 000, 1 020 000, 998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'Συγκρίνουμε πρώτα τον αριθμό των ψηφίων (εξαψήφιος < επταψήφιος) και, αν έχουν τα ίδια ψηφία, συγκρίνουμε από το αριστερότερο ψηφίο.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, 'Μια βιβλιοθήκη χώρισε έναν τοίχο με ράφια σε ' + boxes + ' περίπου ίσα τμήματα. Αν ένα τμήμα έχει περίπου ' + perBox + ' βιβλία, υπολόγισε περίπου πόσα βιβλία έχει όλος ο τοίχος;',
        'Περίπου ' + est + ' βιβλία', ['Περίπου ' + (perBox + boxes) + ' βιβλία', 'Περίπου ' + (est * 10) + ' βιβλία', 'Περίπου ' + Math.round(est / 2) + ' βιβλία'],
        'Εκτίμηση με δειγματοληψία κατά τμήματα: ' + perBox + ' × ' + boxes + ' = ' + est + ' βιβλία.', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, 'Με τις κάρτες ψηφίων «0, 2, 5, 7, 8, 9» φτιάξε τον [μεγαλύτερο] εξαψήφιο αριθμό (κάθε κάρτα χρησιμοποιείται μία φορά):',
        '987 520', ['987 502', '987 250', '897 520'],
        'Τοποθετούμε τα ψηφία από το μεγαλύτερο στο μικρότερο από αριστερά προς τα δεξιά: 987 520.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, 'Με τις κάρτες ψηφίων «0, 0, 3, 5, 7, 9» φτιάξε τον [μικρότερο] εξαψήφιο αριθμό (κάθε κάρτα χρησιμοποιείται μία φορά):',
        '300 579', ['003 579', '305 079', '357 900'],
        'Το πρώτο ψηφίο δεν μπορεί να είναι 0! Βάζουμε πρώτα το μικρότερο μη μηδενικό ψηφίο 3 και αμέσως μετά όλα τα 0, οπότε παίρνουμε 300 579.',
        { mode: 'mc', trap: 'Το πρώτο ψηφίο του μικρότερου πολυψήφιου δεν μπορεί να είναι 0' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, 'Χώρισε το ' + num.toLocaleString('en-US') + ' στρογγυλοποιημένος στις [δεκάδες χιλιάδων]:',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        'Παγίδα διαδοχικών κρατουμένων! Οι χιλιάδες είναι 6 (προς τα πάνω), που κάνει τις δεκάδες χιλιάδων 9→10, έπειτα τις εκατοντάδες χιλιάδων 9→10, φτάνοντας μέχρι τα εκατομμύρια και δίνοντας ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: 'Διαδοχικό κρατούμενο με 9 στη στρογγυλοποίηση' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'Ένας ακέραιος αριθμός μετά τη στρογγυλοποίηση στις [δεκάδες χιλιάδων] είναι ' + (k * 10000).toLocaleString('en-US') + '. Ποιος είναι ο [μεγαλύτερος] δυνατός αρχικός αριθμός;',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        'Για να γίνει με στρογγυλοποίηση προς τα κάτω ' + k + ' δεκάδες χιλιάδες, το μεγαλύτερο ψηφίο των χιλιάδων είναι 4 και τα υπόλοιπα 9, άρα ο μεγαλύτερος είναι ' + maxOrig.toLocaleString('en-US') + ' (ενώ ο μικρότερος είναι ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: 'Εύρεση μεγαλύτερου / μικρότερου αρχικού αριθμού από στρογγυλοποίηση' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, 'Ποιος από τους παρακάτω πολυψήφιους αριθμούς διαβάζεται [χωρίς να προφέρεται κανένα «μηδέν»];',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        'Διαβάζουμε κατά ομάδες 4 ψηφίων: 5400 δεκάδες χιλιάδες 3000 (όλα τα 0 βρίσκονται στο τέλος της ομάδας των δεκάδων χιλιάδων και των μονάδων, οπότε δεν διαβάζεται κανένα μηδέν!).',
        { mode: 'mc', trap: 'Κανόνας μη ανάγνωσης του 0 στο τέλος περιόδου' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, 'Τι αντιπροσωπεύει το «12» στον αριθμό «12,340,000»;',
        'Δώδεκα εκατομμύρια (1200 δεκάδες χιλιάδες)', ['Εκατόν είκοσι χιλιάδες (12 δεκάδες χιλιάδες)', 'Εκατόν είκοσι εκατομμύρια', 'Χίλια διακόσια'],
        'Το κόμμα χωρίζει ανά 3 ψηφία, ο 12,340,000 είναι 8ψήφιος και σε κινεζική ομαδοποίηση 4 ψηφίων είναι «1234 δεκάδες χιλιάδες», άρα το 12 αντιπροσωπεύει 1200 δεκάδες χιλιάδες (12 εκατομμύρια — μην το μπερδέψεις με 12 δεκάδες χιλιάδες!).',
        { mode: 'mc', trap: 'Παγίδα ομαδοποίησης ανά 3 ψηφία vs 4 ψηφία' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, 'Στον αριθμό «4 840 000», πόσες φορές μεγαλύτερη είναι η αξία του αριστερού «4» από την αξία του δεξιού «4»;',
        '100 φορές', ['10 φορές', '1000 φορές', '2 φορές'],
        'Το αριστερό 4 βρίσκεται στα εκατομμύρια (4 000 000) και το δεξί 4 στις δεκάδες χιλιάδων (40 000), διαφέρουν κατά 2 θέσεις, δηλαδή 100 φορές!',
        { mode: 'fill', trap: 'Σχέση πολλαπλασίου ίδιου ψηφίου σε διαφορετικές θέσεις' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'Ένας ακέραιος αριθμός μετά τη στρογγυλοποίηση στις [δεκάδες χιλιάδων] είναι περίπου ' + base.toLocaleString('en-US') + '. Πόση είναι η διαφορά μεταξύ της μεγαλύτερης και της μικρότερης δυνατής τιμής του;',
        '9 999', ['10 000', '5 000', '9 000'],
        'Ο μεγαλύτερος είναι ' + (base + 4999).toLocaleString('en-US') + ' και ο μικρότερος είναι ' + (base - 5000).toLocaleString('en-US') + ', με διαφορά 4999 + 5000 = 9 999!',
        { mode: 'word', trap: 'Διαφορά μέγιστου και ελάχιστου αρχικού αριθμού = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, 'Με τα ψηφία «0, 2, 4, 6, 7, 9» φτιάξε τον εξαψήφιο [περιττό] (μονό) αριθμό που είναι πιο κοντά στο 700 000 (κάθε κάρτα μία φορά):',
        '702 469', ['697 420', '702 496', '697 240'],
        'Συγκρίνουμε τους πλησιέστερους στο 700 000: 702 469 (διαφορά 2 469) έναντι 697 420 (άρτιος, δεν κάνει! Ο μεγαλύτερος περιττός που αρχίζει από 6 είναι ο 694 207, διαφορά 5 793). Άρα ο πλησιέστερος περιττός είναι ο 702 469!',
        { mode: 'mc', trap: 'Συνδυασμός πλησιέστερης τιμής και περιττού/άρτιου' });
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
      return H.mkQ(1, 'Υπολόγισε: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ; (απλοποίησε στο ανάγωγο κλάσμα)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        'Κάνουμε ομώνυμα με κοινό παρονομαστή ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Υπολόγισε: ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ; (απλοποίησε στο ανάγωγο κλάσμα)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        'Με ΕΚΠ = ' + den + ' κάνουμε ομώνυμα: ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Υπολόγισε: ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ; (απλοποίησε στο ανάγωγο κλάσμα)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        'Κάνουμε ομώνυμα, αφαιρούμε και απλοποιούμε στο ανάγωγο κλάσμα, παίρνοντας ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' 5/6';
      return H.mkQ(1, 'Υπολόγισε: ' + w1 + ' 1/2 + ' + w2 + ' 1/3 = ;',
        ans, [(w1 + w2) + ' 2/5', (w1 + w2 + 1) + ' 1/6', (w1 + w2) + ' 1/6'],
        'Ακέραιος συν ακέραιος δίνει ' + (w1 + w2) + ', τα κλάσματα γίνονται ομώνυμα 3/6 + 2/6 = 5/6, σύνολο ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' 5/12';
      return H.mkQ(1, 'Υπολόγισε: ' + w1 + ' 3/4 + ' + w2 + ' 2/3 = ; (απλοποίησε στο ανάγωγο κλάσμα)',
        ans, [(w1 + w2) + ' 5/12', (w1 + w2) + ' 5/7', (w1 + w2 + 1) + ' 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 5/12, μαζί με τους ακέραιους (' + w1 + '+' + w2 + ') με το κρατούμενο δίνει ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' 7/12';
      return H.mkQ(1, 'Υπολόγισε: ' + w1 + ' 5/6 − ' + w2 + ' 1/4 = ;',
        ans, [(w1 - w2) + ' 4/2', (w1 - w2) + ' 1/3', (w1 - w2 - 1) + ' 7/12'],
        'Κοινός παρονομαστής 12: 10/12 − 3/12 = 7/12, ακέραιοι ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', άρα παίρνουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1 1/12', '3/9', '11/12', '1 1/6']
      ]);
      return H.mkQ(1, 'Υπολόγισε: ' + pack[0] + ' = ; (απλοποίησε στο ανάγωγο κλάσμα)', pack[1], [pack[2], pack[3], pack[4]],
        'Βρίσκουμε πρώτα το ΕΚΠ των τριών παρονομαστών, κάνουμε όλα τα κλάσματα ομώνυμα, προσθέτουμε και απλοποιούμε, παίρνοντας ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' και ' + H.frac(d - n, d);
      return H.mkQ(1, 'Υπολόγισε: ' + w + ' − ' + H.frac(n, d) + ' = ; (απλοποίησε στο ανάγωγο κλάσμα)',
        ans, [w + ' και ' + H.frac(d - n, d), (w - 1) + ' και ' + H.frac(n, d), (w - 1) + ''],
        'Χώρισε το ' + w + ' δανειζόμαστε 1 και γράφουμε ' + (w - 1) + ' και ' + d + '/' + d + ', και αφαιρώντας παίρνουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, 'Κατά τον υπολογισμό του «1/' + pair[0] + ' + 1/' + pair[1] + ' », ποιος είναι ο πιο βολικός [ελάχιστος κοινός παρονομαστής];',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' και ' + pair[1] + ' έχει ελάχιστο κοινό πολλαπλάσιο (ΕΚΠ) το ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' 11/12 μέτρα';
      return H.mkQ(1, nm + ' Υπάρχει μια κόκκινη κορδέλα ' + w1 + ' 1/4 μέτρα και μια μπλε κορδέλα ' + w2 + ' 2/3 μέτρα. Πόσα μέτρα είναι το συνολικό μήκος των δύο κορδελών;',
        ans, [(w1 + w2) + ' 3/7 μέτρα', (w1 + w2 + 1) + ' 1/12 μέτρα', (w1 + w2) + ' 5/12 μέτρα'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12, σύνολο ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' 7/20 λίτρα';
      return H.mkQ(1, 'Στο ψυγείο υπήρχαν ' + w + ' 3/4 λίτρα φρέσκο γάλα, ' + H.pick(H.NAMES) + ' και αφού ήπιαν 2/5 λίτρα στο πρωινό, πόσα λίτρα γάλα έμειναν;',
        ans, [w + ' 1/1 λίτρα', (w - 1) + ' 7/20 λίτρα', w + ' 11/20 λίτρα'],
        'Κοινός παρονομαστής 20: 15/20 − 8/20 = 7/20, μένουν ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, 'Κατά πόσο είναι μεγαλύτερο το «5/6» από το «3/4»; (Απλοποίησε την απάντηση στο ανάγωγο κλάσμα)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' 7/12';
      var wrong = (w1 - w2) + ' 5/12';
      return H.mkQ(2, 'Υπολόγισε: ' + w1 + ' 1/4 − ' + w2 + ' 2/3 = ; (απλοποίησε στο ανάγωγο κλάσμα)',
        ans, [wrong, (w1 - w2) + ' 7/12', (w1 - w2 - 1) + ' 5/12'],
        'Παγίδα αφαίρεσης με δανεισμό! Από το 3/12 δεν μπορούμε να αφαιρέσουμε 8/12, πρέπει να δανειστούμε 1 από το ακέραιο μέρος και να το κάνουμε 15/12 (15/12 − 8/12 = 7/12). Μην αφαιρείς ανάποδα κάνοντας λάθος ' + wrong + '!',
        { mode: 'mc', trap: 'Αφαίρεση ετερώνυμων μεικτών αριθμών με δανεισμό 1' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, 'Υπολόγισε: 4 − (1 1/2 + 3/4) = ; (απλοποίησε στο ανάγωγο κλάσμα)',
        '1 3/4', ['3 1/4', '2 1/4', '1 1/4'],
        'Υπολογίζουμε πρώτα μέσα στην παρένθεση: 1 2/4 + 3/4 = 2 1/4· έπειτα 4 − 2 1/4 = 1 3/4 (μην αγνοήσεις την παρένθεση κάνοντας 4 − 1 1/2 + 3/4 = 3 1/4!).',
        { mode: 'fill', trap: 'Προτεραιότητα παρενθέσεων και αφαίρεση αθροίσματος' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ' έχει τσάντα που ζυγίζει 2 3/5 κιλά και σε σύγκριση με την τσάντα που έχει ο/η ' + p[1] + ' είναι [ελαφρύτερη] κατά 3/4 κιλά. Η τσάντα που έχει ο/η ' + p[1] + ' πόσα κιλά ζυγίζει;',
        '3 7/20 κιλά', ['1 17/20 κιλά', '2 17/20 κιλά', '3 3/20 κιλά'],
        'Παγίδα αντίστροφης σύγκρισης! Ο/Η ' + p[0] + ' έχει την ελαφρύτερη τσάντα, άρα ο/η ' + p[1] + ' έχει τη βαρύτερη και πρέπει να προσθέσουμε: 2 12/20 + 15/20 = 3 7/20 κιλά (μην αφαιρείς μόλις δεις τη λέξη «ελαφρύτερη»!).',
        { mode: 'word', trap: 'Αντίστροφη σύγκριση: το Α είναι κατά Χ ελαφρύτερο από το Β, βρες το Β' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Υπολογίζοντας το «2/5 + 1/3», κάποιος πρόσθεσε αριθμητή με αριθμητή και παρονομαστή με παρονομαστή και βρήκε «3/8». Η σωστή απάντηση είναι μεγαλύτερη ή μικρότερη από το «3/8»; Κατά πόσο;',
        'Μεγαλύτερη, κατά 43/120', ['Είναι ίσοι', 'Μικρότερη, κατά 1/15', 'Μεγαλύτερη, κατά 11/15'],
        'Σωστό: 2/5 + 1/3 = 6/15 + 5/15 = 11/15· 11/15 − 3/8 = 88/120 − 45/120 = 43/120! Δεν προσθέτουμε ποτέ τους παρονομαστές.',
        { mode: 'mc', trap: 'Αποφυγή λάθους πρόσθεσης αριθμητών και παρονομαστών' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' Για επανάληψη στη γλώσσα χρειάστηκε 1 1/4 ώρα και στα μαθηματικά 40 λεπτά. Πόσες [ώρες] διάβασε συνολικά; (Γράψε το αποτέλεσμα ως ανάγωγο μεικτό αριθμό)',
        '1 11/12 ώρες', ['1 41/60 ώρες', '2 1/12 ώρες', '1 3/4 ώρες'],
        'Μετατρέπουμε πρώτα τα 40 λεπτά σε ώρες: 40/60 = 2/3 της ώρας· 1 1/4 + 2/3 = 1 3/12 + 8/12 = 1 11/12 ώρες.',
        { mode: 'word', trap: 'Μείξη μονάδων κλασματικών ωρών και λεπτών' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, 'Υπολόγισε: 5/12 + 1/4 = ; (απλοποίησε το κλάσμα στο ανάγωγο)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12, αλλά από τη Δ΄ Δημοτικού και πάνω είναι υποχρεωτική η απλοποίηση στο ανάγωγο κλάσμα 2/3 (αν γράψεις 8/12, χάνεις μονάδες).',
        { mode: 'mc', trap: 'Απλοποίηση κλασματικού αποτελέσματος στο ανάγωγο' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, 'Μια κορδέλα έχει μήκος 5 μέτρα. Την πρώτη φορά έκοψαν 1 5/6 μέτρα και τη δεύτερη φορά έκοψαν 1/4 μέτρο περισσότερο από την πρώτη. Πόσα μέτρα κορδέλα έμειναν; (Γράψε την παράσταση με παρενθέσεις)',
        '1 1/12 μέτρα', ['2 11/12 μέτρα', '1 11/12 μέτρα', '3 1/12 μέτρα'],
        'Τη δεύτερη φορά έκοψαν 1 5/6 + 1/4 = 2 1/12 μέτρα· μένουν = 5 − (1 5/6 + 2 1/12) = 5 − 3 11/12 = 1 1/12 μέτρα.',
        { mode: 'word', trap: 'Συγκρίσεις πολλών βημάτων + παράσταση με παρενθέσεις' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'Έξυπνος υπολογισμός: ' + w1 + ' 5/8 + ' + w2 + ' 4/9 + ' + w3 + ' 3/8 − 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' 1/8', String(ans + 1)],
        'Εφαρμόζουμε την αντιμεταθετική ιδιότητα της πρόσθεσης για ομώνυμα κλάσματα: (' + w1 + ' 5/8 + ' + w3 + ' 3/8) + (' + w2 + ' 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Έξυπνος υπολογισμός με ομώνυμα κλάσματα' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, 'Υπολόγισε: ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        'Απλοποιούμε πρώτα τον ακέραιο με τον παρονομαστή: ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', και πολλαπλασιάζουμε με τον αριθμητή παίρνοντας ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, 'Υπολόγισε: ' + pack[0] + ' = ? (Κάνε πρώτα χιαστί απλοποίηση και δώσε ανάγωγο κλάσμα)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Απλοποιούμε πρώτα χιαστί αριθμητές και παρονομαστές και πολλαπλασιάζουμε· το ανάγωγο αποτέλεσμα είναι ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, 'Υπολόγισε: ' + w + ' και ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'Μετατρέπουμε πρώτα τον μεικτό αριθμό σε καταχρηστικό κλάσμα ' + (w * d + n) + '/' + d + ', και απλοποιούμε με το ' + k + ' παίρνοντας ' + ans + ' (μην πολλαπλασιάζεις μόνο τα ακέραια μέρη!).', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 2/5 × 5/8', '1 1/2', '2 1/4', '3/4', '1 1/4'],
        ['1 3/7 × 7/15', '2/3', '1 1/5', '1/3', '1 2/3'],
        ['3 1/3 × 3/5', '2', '3 1/5', '1 2/3', '3']
      ]);
      return H.mkQ(1, 'Υπολόγισε: ' + pack[0] + ' = ; (απλοποίησε στο ανάγωγο κλάσμα)', pack[1], [pack[2], pack[3], pack[4]],
        'Μετατρέπουμε πρώτα τον μεικτό αριθμό σε καταχρηστικό κλάσμα και κάνουμε χιαστί απλοποίηση παίρνοντας ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 1/2 × 1 1/3', '2', '1 1/6', '2 1/6', '1 2/3'],
        ['2 1/4 × 1 1/3', '3', '2 1/12', '2 1/3', '3 1/4'],
        ['1 3/5 × 1 1/4', '2', '1 3/20', '2 3/20', '1 4/5']
      ]);
      return H.mkQ(1, 'Υπολόγισε: ' + pack[0] + ' = ; (απλοποίησε στο ανάγωγο κλάσμα)', pack[1], [pack[2], pack[3], pack[4]],
        'Πρέπει να μετατρέψεις και τους δύο μεικτούς αριθμούς σε καταχρηστικά κλάσματα πριν τη χιαστί απλοποίηση και τον πολλαπλασιασμό (όχι ακέραιο επί ακέραιο και κλάσμα επί κλάσμα!), παίρνοντας ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, 'Υπολόγισε: ' + pack[0] + ' = ; (απλοποίησε στο ανάγωγο κλάσμα)', pack[1], [pack[2], pack[3], pack[4]],
        'Στον πολλαπλασιασμό τριών κλασμάτων μπορούμε να απλοποιήσουμε χιαστί τους κοινούς παράγοντες μονομιάς, παίρνοντας ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, 'Η γωνιά βιβλιοθήκης έχει συνολικά ' + tot + ' βιβλία ιστοριών, από τα οποία τα ' + H.frac(num, den) + ' είναι κινεζικά βιβλία. Πόσα κινεζικά βιβλία υπάρχουν;',
        ans + ' βιβλία', [(tot - ans) + ' βιβλία', (ans + 4) + ' βιβλία', Math.round(tot / den) + ' βιβλία'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' βιβλία.', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' ώρες σε πόσα λεπτά ισούνται;',
        f[2] + ' λεπτά', [(f[2] + 10) + ' λεπτά', (60 - f[2]) + ' λεπτά', (f[0] * 10) + ' λεπτά'],
        '1 ώρα = 60 λεπτά: ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' λεπτά.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 3/4 m²';
      return H.mkQ(1, 'Ένας ορθογώνιος καμβάς έχει μήκος 2 1/2 μέτρα και πλάτος 1 1/2 μέτρα. Πόσο είναι το εμβαδόν του σε m²;',
        ans, ['2 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 3/4 m² (μην υπολογίσεις κατά λάθος 2×1 και 1/2×1/2 παίρνοντας 2 1/4!).', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, 'Χωρίς να κάνεις πράξεις, ποιο από τα παρακάτω γινόμενα είναι «μικρότερο από» 3/5;',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 1/3', '3/5 × 5/5'],
        'Όταν πολλαπλασιάζουμε με γνήσιο κλάσμα μικρότερο από το 1 (4/7), το γινόμενο μικραίνει· όταν πολλαπλασιάζουμε με αριθμό μεγαλύτερο από το 1, μεγαλώνει.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' Υπάρχουν ' + tot + ' ευρώ χαρτζιλίκι. Αφού ξόδεψε τα 3/8 του ποσού για γραφική ύλη, πόσα ευρώ έμειναν;',
        ans + ' ευρώ', [(tot - ans) + ' ευρώ', (ans - 5) + ' ευρώ', (tot / 8) + ' ευρώ'],
        'Απομένουν τα 1 − 3/8 = 5/8· μένουν ' + tot + ' × 5/8 = ' + ans + ' ευρώ.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, 'Κάθε συσκευασία ρύζι ζυγίζει 3/4 κιλά· οι ' + H.pick(H.ADULTS) + ' Αγόρασε ' + bags + ' συσκευασίες πόσα κιλά ζυγίζουν συνολικά;',
        H.mixedFrac(bags * 3, 4) + ' kg', [H.mixedFrac(bags, 4) + ' kg', (bags + 3) + ' kg', (ans + 1) + ' kg'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' kg. Πόσο ζυγίζει η τσάντα του παιδιού', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' 3/4 κιλά';
      var wrong = H.mixedFrac(tot * 3, 4) + ' kg';
      return H.mkQ(2, 'Ένα κουτί φράουλες ζυγίζει ' + tot + ' κιλά. Η οικογένεια έφαγε «1/4 κιλό» (πρόσεξε τη μονάδα!). Πόσα κιλά έμειναν;',
        ans, [wrong, '1/4 κιλό', (tot - 1) + ' 1/4 kg'],
        'Κλασική παγίδα διατύπωσης! Το «1/4 κιλό» έχει μονάδα μέτρησης, άρα δηλώνει συγκεκριμένο βάρος και κάνουμε αφαίρεση: ' + tot + ' − 1/4 = ' + ans + ' (μόνο αν δεν υπήρχε το «κιλό» θα κάναμε πολλαπλασιασμό ' + wrong + '!)。',
        { mode: 'mc', trap: 'Κλάσματα: «με μονάδα (αφαίρεση)» vs «χωρίς μονάδα (πολλαπλασιασμός)»' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + ' Όταν υπολόγισε το «2 1/2 × 2 1/2», έγραψε «2×2 + 1/2×1/2 = 4 1/4». Κατά πόσο είναι μεγαλύτερη η σωστή απάντηση από τη λανθασμένη της;',
        '2', ['0 (υπολόγισε σωστά)', '1 3/4', '1'],
        'Σωστό: 5/2 × 5/2 = 25/4 = 6 1/4· είναι μεγαλύτερο από το 4 1/4 κατά 2 (στον πολλαπλασιασμό μεικτών αριθμών πρέπει πρώτα να τους μετατρέπουμε σε καταχρηστικά κλάσματα!).',
        { mode: 'mc', trap: 'Στον πολλαπλασιασμό μεικτών αριθμών δεν πολλαπλασιάζουμε χωριστά ακέραιους και κλάσματα' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' Ένα κόμικς έχει ' + tot + ' σελίδες. Την πρώτη μέρα διάβασε το 1/3 του βιβλίου και τη δεύτερη μέρα το 1/4 «από όσες έμειναν». Πόσες σελίδες διάβασε τη δεύτερη μέρα;',
        day2 + ' σελίδες', [(tot / 4) + ' σελίδες', (tot / 3) + ' σελίδες', (tot / 2) + ' σελίδες'],
        'Μετά την πρώτη μέρα έμειναν ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' σελίδες· τη δεύτερη μέρα διάβασε ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' σελίδες (μην χρησιμοποιήσεις απευθείας ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: 'Κλάσμα «από το υπόλοιπο»' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 1/2 κιλά'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, 'Κάθε κονσέρβα ζυγίζει 3/8 κιλά. Πόσα κιλά ζυγίζει «μία ντουζίνα» ίδιες κονσέρβες συνολικά;',
        ans, ['2 1/4 κιλά', '3 3/8 κιλά', '9 κιλά'],
        'Κρυμμένη ποσότητα «μία ντουζίνα = 12 τεμάχια»: 3/8 × 12 = 9/2 = 4 1/2 κιλά.',
        { mode: 'fill', trap: 'Κρυμμένη ποσότητα: 1 ντουζίνα = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, 'Υπολόγισε: (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        'Εφαρμόζουμε την επιμεριστική ιδιότητα του πολλαπλασιασμού και απλοποιούμε: 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23.',
        { mode: 'fill', trap: 'Επιμεριστική ιδιότητα πολλαπλασιασμού κλασμάτων' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, 'Υπολόγισε: 5/6 − 1/6 × 3 = ? (ανάγωγο κλάσμα)',
        '1/3', ['2', '2/3', '1/2'],
        'Παγίδα προτεραιότητας πράξεων! Πρώτα υπολογίζουμε 1/6 × 3 = 1/2 και μετά 5/6 − 3/6 = 2/6 = 1/3 (μην αφαιρέσεις πρώτα κάνοντας 4/6 × 3 = 2!).',
        { mode: 'mc', trap: 'Πρώτα πολλαπλασιασμός, μετά αφαίρεση (όχι από αριστερά προς δεξιά)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, 'Μια δεξαμενή είχε αρχικά ' + tot + ' λίτρα νερό. Το πρωί καταναλώθηκε το 1/4 όλου του νερού και το απόγευμα το 1/3 «από το υπόλοιπο». Πόσα λίτρα νερό έμειναν στο τέλος; (Γράψε την παράσταση με παρενθέσεις)',
        left + ' L', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' L', (tot / 4) + ' L', (tot * 3 / 4) + ' L'],
        'Οριζόντια παράσταση: ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' L.',
        { mode: 'word', trap: 'Διαδοχικός πολλαπλασιασμός κλασμάτων από το υπόλοιπο' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'Έξυπνος υπολογισμός: ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        'Βγάζουμε κοινό παράγοντα το ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: 'Έξυπνος υπολογισμός με κοινό παράγοντα στα κλάσματα' });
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
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        'Η διαίρεση με κλάσμα ισοδυναμεί με πολλαπλασιασμό με το αντίστροφό του: ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, 'Υπολόγισε: ' + n + '/' + d + ' ÷ ' + k + ' = ; (απλοποίησε στο ανάγωγο κλάσμα)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        'Η διαίρεση διά ' + k + ' ισοδυναμεί με πολλαπλασιασμό επί 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, 'Υπολόγισε: ' + pack[0] + ' = ; (απλοποίησε στο ανάγωγο κλάσμα)', pack[1], [pack[2], pack[3], pack[4]],
        'Κρατάμε τον διαιρετέο ίδιο, μετατρέπουμε το «÷» σε «×» αντιστρέφοντας τον διαιρέτη και απλοποιούμε παίρνοντας ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 2/5 ÷ 4', '3/5', '2 1/10', '9 3/5', '2/5'],
        ['3 1/3 ÷ 5', '2/3', '16 2/3', '3/5', '1 2/3'],
        ['4 1/2 ÷ 3', '1 1/2', '13 1/2', '1 1/6', '2 1/2']
      ]);
      return H.mkQ(1, 'Υπολόγισε: ' + pack[0] + ' = ; (απλοποίησε στο ανάγωγο κλάσμα)', pack[1], [pack[2], pack[3], pack[4]],
        'Μετατρέπουμε τον μεικτό αριθμό σε καταχρηστικό κλάσμα, πολλαπλασιάζουμε με τον αντίστροφο του ακεραίου και απλοποιούμε παίρνοντας ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 1/4 ÷ 1 1/2', '1 1/2', '2 1/2', '3 3/8', '2/3'],
        ['3 1/3 ÷ 1 2/3', '2', '3', '1/2', '5 5/9'],
        ['2 2/5 ÷ 1 1/5', '2', '2 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, 'Υπολόγισε: ' + pack[0] + ' = ; (απλοποίησε στο ανάγωγο κλάσμα)', pack[1], [pack[2], pack[3], pack[4]],
        'Μετατρέπουμε και τους δύο μεικτούς αριθμούς σε καταχρηστικά κλάσματα, πολλαπλασιάζουμε με τον αντίστροφο και απλοποιούμε παίρνοντας ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 1/3', '3/7'], ['1 2/5', '5/7'], ['1 3/4', '4/7']]);
      return H.mkQ(1, 'Ποιος είναι ο αντίστροφος του μεικτού αριθμού « ' + pair[0] + ' »;',
        pair[1], ['2 3/1', '7/3', '1/2'],
        'Μετατρέπουμε πρώτα τον μεικτό αριθμό σε καταχρηστικό κλάσμα και ανταλλάσσουμε αριθμητή και παρονομαστή, παίρνοντας τον αντίστροφο ' + pair[1] + ' (το γινόμενο των δύο αριθμών ισούται πάντα με 1).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'Ένα παντοπωλείο έχει ' + tot + ' κιλά ρύζι. Αν βάζει ' + cap[0] + '/' + cap[1] + ' κιλά σε κάθε σακούλα, πόσες σακούλες γεμίζουν ακριβώς;',
        bags + ' σακούλες', [(bags + 2) + ' σακούλες', (bags - 1) + ' σακούλες', Math.round(bags / 2) + ' σακούλες'],
        'Αριθμός σακουλών = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' σακούλες.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, 'Υπολόγισε: 3/4 × 2/5 ÷ 3/10 = ? (ανάγωγο κλάσμα)',
        '1', ['9/100', '2', '1/2'],
        'Τα μετατρέπουμε όλα σε πολλαπλασιασμό: 3/4 × 2/5 × 10/3 = 1.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, 'Υπολόγισε: 1/2 + 3/4 ÷ 3/2 = ? (ανάγωγο κλάσμα)',
        '1', ['5/6', '1 1/4', '3/4'],
        'Πρώτα κάνουμε τη διαίρεση 3/4 × 2/3 = 1/2 και μετά 1/2 + 1/2 = 1.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, 'Υπολόγισε: (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        'Πρώτα υπολογίζουμε μέσα στην παρένθεση 4/6 + 1/6 = 5/6 και μετά διαιρούμε διά 5/6 παίρνοντας 1.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, 'Ένα ορθογώνιο παρτέρι έχει εμβαδόν 3 3/4 m² και μήκος 2 1/2 μέτρα. Πόσα μέτρα είναι το πλάτος του;',
        '1 1/2 μέτρα', ['1 1/4 μέτρα', '9 3/8 μέτρα', '2 μέτρα'],
        'Πλάτος = Εμβαδόν ÷ Μήκος = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 1/2 μέτρα.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, 'Ποια από τις παρακάτω πράξεις έχει αποτέλεσμα «μεγαλύτερο από» 4/5;',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 1/4'],
        'Η διαίρεση με γνήσιο κλάσμα μικρότερο από το 1 (2/3) ισοδυναμεί με πολλαπλασιασμό με τον αντίστροφο που είναι μεγαλύτερος από το 1 (3/2), άρα το πηλίκο είναι μεγαλύτερο από τον αρχικό αριθμό!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' Μοιράζουμε 2 λίτρα χυμό σε μπουκάλια των 3/5 λίτρου. Πόσα μπουκάλια γεμίζουν το πολύ και πόσα λίτρα χυμός περισσεύουν;',
        '3 μπουκάλια, περισσεύει 1/5 λίτρο', ['3 μπουκάλια, περισσεύει 1/3 λίτρο', '4 μπουκάλια, περισσεύουν 0 λίτρα', '3 μπουκάλια, περισσεύουν 2/5 λίτρα'],
        'Μεγάλη παγίδα! 2 ÷ 3/5 = 3 1/3 μπουκάλια, όπου το «1/3» σημαίνει 1/3 του μπουκαλιού και όχι 1/3 του λίτρου! Στην πραγματικότητα περισσεύει 2 − 3 × 3/5 = 1/5 λίτρο (ή 1/3 × 3/5 = 1/5 λίτρο)!',
        { mode: 'mc', trap: 'Παγίδα υπολοίπου στη διαίρεση κλασμάτων (1/3 μπουκαλιού ≠ 1/3 λίτρου)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, 'Υπολόγισε: 3/4 ÷ 1/2 ÷ 3/2 = ? (ανάγωγο κλάσμα)',
        '1', ['2 1/4', '9/16', '1/2'],
        'Προχωράμε από αριστερά προς τα δεξιά μετατρέποντας και τους δύο διαιρέτες σε αντιστρόφους: 3/4 × 2/1 × 2/3 = 1 (η διαίρεση δεν έχει προσεταιριστική ιδιότητα, μην υπολογίσεις πρώτα 1/2 ÷ 3/2!).',
        { mode: 'mc', trap: 'Στη διαδοχική διαίρεση κλασμάτων δεν ομαδοποιούμε τους δύο τελευταίους όρους' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' Διάβασε τα 3/5 ενός βιβλίου ιστοριών, δηλαδή ακριβώς ' + part + ' σελίδες. Πόσες σελίδες έχει συνολικά το βιβλίο;',
        tot + ' σελίδες', [H.fmt(H.rd(part * 3 / 5, 1)) + ' σελίδες', (tot - part) + ' σελίδες', (part + 20) + ' σελίδες'],
        'Για να βρούμε το όλο αντίστροφα, κάνουμε διαίρεση: ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' σελίδες (μην πολλαπλασιάζεις κατευθείαν επί 3/5!).',
        { mode: 'fill', trap: 'Εύρεση του συνόλου όταν γνωρίζουμε ένα κλασματικό μέρος' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, 'Σχετικά με τον «αντίστροφο αριθμό», ποια από τις παρακάτω προτάσεις είναι ΛΑΘΟΣ;',
        'Ο αντίστροφος του 0 είναι το 0',
        ['Ο αντίστροφος του 1 είναι το 1', 'Ο αντίστροφος ενός γνήσιου κλάσματος είναι πάντα μεγαλύτερος από 1', 'Το γινόμενο δύο αντίστροφων αριθμών είναι πάντα 1'],
        'Κανένας αριθμός επί 0 δεν ισούται με 1 (και ο παρονομαστής δεν μπορεί να είναι 0), άρα το 0 δεν έχει αντίστροφο!',
        { mode: 'mc', trap: 'Το 0 δεν έχει αντίστροφο' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' Περπατώντας 3 km χρειάστηκαν 3/4 της ώρας. Κατά μέσο όρο, πόσες ώρες χρειάζονται για κάθε 1 km;',
        '1/4 της ώρας', ['4 ώρες', '2 1/4 ώρες', '3/4 της ώρας'],
        'Πρόσεξε τη ζητούμενη μονάδα: «ώρες»! Για να βρεις τις ώρες, βάλε τις «ώρες» ως διαιρετέο: 3/4 ÷ 3 = 1/4 της ώρας (το 3 ÷ 3/4 = 4 δίνει 4 km την ώρα!).',
        { mode: 'mc', trap: 'Αναγωγή στη μονάδα με κλάσματα: διάκριση διαιρετέου και διαιρέτη' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, 'Κατά τον υπολογισμό «2/3 ÷ 4/5», ποια από τις παρακάτω μετατροπές είναι ΣΩΣΤΗ;',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        'Κανόνας διαίρεσης κλασμάτων: «Ο πρώτος μένει ίδιος, το ÷ γίνεται ×, ο δεύτερος αντιστρέφεται». Μόνο ο διαιρέτης 4/5 αντιστρέφεται σε 5/4.',
        { mode: 'mc', trap: 'Μην αντιστρέφεις τον διαιρετέο' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, 'Ένα συνεργείο έφτιαξε έναν ποδηλατόδρομο. Έχει φτιάξει τα 3/8 του συνολικού μήκους και απομένουν ' + left + ' km ακόμα. Πόσα km είναι το συνολικό μήκος του ποδηλατόδρομου; (Χρησιμοποίησε παρενθέσεις στην παράσταση)',
        tot + ' km', [H.fmt(H.rd(left * 8 / 3, 1)) + ' km', (left + 15) + ' km', (tot - left) + ' km'],
        'Απομένουν ' + left + ' km, που αντιστοιχούν στα (1 − 3/8) = 5/8 του συνόλου· συνολικό μήκος = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' km.',
        { mode: 'word', trap: 'Εύρεση συνόλου από το υπόλοιπο' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, 'Υπολόγισε: (3 1/2 − 1 3/4) ÷ 7/8 + 1/2 = ? (απλοποίησε σε ανάγωγο κλάσμα)',
        '2 1/2', ['2', '1 1/2', '3 1/2'],
        'Μέσα στην παρένθεση: 3 2/4 − 1 3/4 = 1 3/4 = 7/4· έπειτα διαίρεση: 7/4 × 8/7 = 2· τέλος πρόσθεση 1/2 και βρίσκουμε 2 1/2.',
        { mode: 'word', trap: 'Μεικτοί αριθμοί: αφαίρεση με δανεισμό + διαίρεση με αντίστροφο + πρόσθεση' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, 'Στον δεκαδικό αριθμό «4.18 ' + d + ' », ποια είναι η αξία του ψηφίου « ' + d + ' » σε ποια θέση βρίσκεται;',
        'Χιλιοστά', ['Εκατοστά', 'Δέκατα', 'Δεκάκις χιλιοστά'],
        'Μετά την υποδιαστολή, το 1ο ψηφίο είναι τα δέκατα, το 2ο τα εκατοστά και το 3ο τα χιλιοστά.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, 'Στον αριθμό «7.05 ' + d + ' », ποια είναι η αξία του ψηφίου « ' + d + ' » τι αξία αντιπροσωπεύει;',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' βρίσκεται στη θέση των χιλιοστών και αντιπροσωπεύει ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, 'Πώς διαβάζεται σωστά ο δεκαδικός αριθμός «12.045»;',
        'δώδεκα κόμμα μηδέν τέσσερα πέντε', ['δώδεκα κόμμα μηδέν σαράντα πέντε', 'δώδεκα κόμμα τέσσερα πέντε', 'ένα δύο κόμμα μηδέν τέσσερα πέντε'],
        'Το ακέραιο μέρος διαβάζεται κανονικά «δώδεκα», ενώ το δεκαδικό μέρος ψηφίο προς ψηφίο «μηδέν τέσσερα πέντε», όχι «σαράντα πέντε».', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, 'Μετάτρεψε το κλάσμα ' + n + '/8 σε δεκαδικό αριθμό:', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (Να θυμάσαι: 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, 'Μετάτρεψε τον μεικτό αριθμό ' + w + ' και ' + pair[0] + '/' + pair[1] + ' σε δεκαδικό αριθμό:',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        'Το ακέραιο μέρος μένει ίδιο· μετατρέπουμε το κλασματικό μέρος σε δεκαδικό και τα ενώνουμε σε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, 'Μετάτρεψε τον δεκαδικό αριθμό ' + pair[0] + ' σε ανάγωγο κλάσμα:', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100· απλοποιώντας σε ανάγωγο κλάσμα παίρνουμε ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, 'Μετάτρεψε τον δεκαδικό αριθμό ' + pair[0] + ' σε ανάγωγο κλάσμα:', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        'Διαιρούμε αριθμητή και παρονομαστή με τον ΜΚΔ για να πάρουμε το ανάγωγο κλάσμα ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, 'Μετάτρεψε τον δεκαδικό αριθμό ' + (w + pair[0]) + ' σε ανάγωγο μεικτό αριθμό:',
        w + ' και ' + pair[1], [w + ' 1/2', (w + 1) + ' και ' + pair[1], pair[1]],
        'Το ακέραιο μέρος γράφεται ' + w + ', και το δεκαδικό μέρος ' + pair[0] + ' μετατρέπεται σε ' + pair[1] + ', οπότε μαζί γράφονται ' + w + ' και ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, 'Υπολόγισε: 4.325 + 1.875 = ? (να παραλειφθούν τα περιττά 0 στο τέλος)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200· παραλείποντας τα μηδενικά στο τέλος γράφεται 6.2.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, 'Χώρισε το ' + ml + ' mL σε L (ως δεκαδικός αριθμός):',
        ans + ' L', [H.fmt(ml / 100, 2) + ' L', H.fmt(ml / 10, 1) + ' L', ml + ' L'],
        '1 L = 1000 mL: ' + ml + ' ÷ 1000 = ' + ans + ' L.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'Μια σακούλα μήλα ζυγίζει ' + g + ' g. Πόσα kg ζυγίζει; (ως δεκαδικός αριθμός)',
        ans + ' kg', [H.fmt(g / 100, 2) + ' kg', (g * 1000) + ' kg', H.fmt(g / 10, 1) + ' kg'],
        g + ' ÷ 1000 = ' + ans + ' kg. Πόσο ζυγίζει η τσάντα του παιδιού', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, 'Μετάτρεψε το κλάσμα ' + pair[0] + ' σε δεκαδικό αριθμό (στρογγυλοποίηση στα δύο δεκαδικά ψηφία):',
        pair[1], [pair[2], pair[3], pair[4]], 'Διαιρούμε μέχρι το τρίτο δεκαδικό ψηφίο και στρογγυλοποιούμε, οπότε παίρνουμε ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, 'Διάταξε τους παρακάτω τέσσερις δεκαδικούς από τον μεγαλύτερο στον μικρότερο (βαθμολογείται μόνο αν είναι όλοι σωστοί): 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        'Συγκρίνουμε συμπληρώνοντας 3 δεκαδικά ψηφία: 0.405 > 0.400 > 0.399 > 0.049 (μην νομίζεις ότι τα περισσότερα ψηφία σημαίνουν μεγαλύτερο αριθμό!).',
        { mode: 'mc', trap: 'Περισσότερα δεκαδικά ψηφία δεν σημαίνουν μεγαλύτερο αριθμό' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, 'Διάταξε τα «3/8, 0.38, 2/5, 0.308» από τον μικρότερο στον μεγαλύτερο (βαθμολογείται μόνο αν είναι όλοι σωστοί):',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'Τα μετατρέπουμε όλα σε δεκαδικούς με 3 ψηφία: 0.308 < 0.375 (3/8) < 0.380 < 0.400 (2/5).',
        { mode: 'mc', trap: 'Διάταξη κλασμάτων και δεκαδικών τριών ψηφίων' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, 'Στρογγυλοποίησε τον δεκαδικό «3.996» στα εκατοστά (δύο δεκαδικά ψηφία). Ποια είναι η σωστή γραφή;',
        '4.00', ['4', '3.99', '3.90'],
        'Το 6 στα χιλιοστά στρογγυλοποιείται προς τα πάνω και δίνει 4.00· στη στρογγυλοποίηση στα εκατοστά, τα δύο 0 στο τέλος δείχνουν ακρίβεια και πρέπει να διατηρηθούν: 4.00!',
        { mode: 'mc', trap: 'Διατήρηση των σημαντικών μηδενικών στο τέλος κατά τη στρογγυλοποίηση' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, 'Υπολόγισε: 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        'Γράφουμε το 10 ως 10.000 και αφαιρούμε με διαδοχικό δανεισμό: 10.000 − 2.045 = 7.955.',
        { mode: 'fill', trap: 'Αφαίρεση δεκαδικού 3 ψηφίων από ακέραιο με συμπλήρωση 0' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, 'Γράψε τον αριθμό « ' + kg + ' κιλά και ' + g + ' g» σε kg ως δεκαδικός αριθμός:',
        ans + ' kg', [kg + '.' + g + ' kg', (kg * 1000 + g) + ' kg', kg + '.00' + g + ' kg'],
        g + ' g = ' + g + '/1000 kg = 0.0 ' + g + ' kg, άρα μαζί γίνονται ' + ans + ' kg (μην παραλείψεις το 0 στα δέκατα γράφοντας ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: 'Παράλειψη του 0 στα δέκατα κατά τη μετατροπή σύνθετης μονάδας σε δεκαδικό 3 ψηφίων' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, 'Ο δεκαδικός αριθμός « ' + d + ' » πόσα 0.001 (χιλιοστά) περιέχει συνολικά;',
        cnt + ' μήλα', [Math.round(d * 100) + ' μήλα', Math.round(d * 10) + ' μήλα', '5 αριθμοί'],
        d + ' ÷ 0.001 = ' + cnt + ' χιλιοστά (μην κοιτάς μόνο το ψηφίο των χιλιοστών απαντώντας 0 ή 5!).',
        { mode: 'fill', trap: 'Συνολικός αριθμός χιλιοστών σε δεκαδικό' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, 'Ποιος από τους παρακάτω αριθμούς βρίσκεται ανάμεσα στο «3/8» και στο «2/5»;',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375, 2/5 = 0.400· μόνο το 0.385 βρίσκεται ανάμεσα στο 0.375 και στο 0.400.',
        { mode: 'mc', trap: 'Εύρεση αριθμού ανάμεσα σε κλάσματα με μετατροπή σε δεκαδικό' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, 'Ένας δεκαδικός με 3 δεκαδικά ψηφία στρογγυλοποιείται στα εκατοστά σε 2.50. Ποια είναι η διαφορά μεταξύ της μέγιστης και της ελάχιστης δυνατής τιμής του;',
        '0.009', ['0.01', '0.005', '0.004'],
        'Μέγιστη τιμή 2.504, ελάχιστη τιμή 2.495· διαφορά 2.504 − 2.495 = 0.009.',
        { mode: 'word', trap: 'Διαφορά άνω και κάτω φράγματος στρογγυλοποίησης δεκαδικού 3 ψηφίων' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        'Ο πολλαπλασιασμός επί 10 μετακινεί την υποδιαστολή 1 θέση δεξιά, δίνοντας ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        'Ο πολλαπλασιασμός επί 100 μετακινεί την υποδιαστολή 2 θέσεις δεξιά (συμπληρώνουμε 0 αν χρειάζεται), δίνοντας ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        'Ο πολλαπλασιασμός επί 1000 μετακινεί την υποδιαστολή 3 θέσεις δεξιά (συμπληρώνουμε 0 αν χρειάζεται), δίνοντας ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        'Η διαίρεση διά 10 μετακινεί την υποδιαστολή 1 θέση αριστερά, δίνοντας ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        'Η διαίρεση διά 100 μετακινεί την υποδιαστολή 2 θέσεις αριστερά (συμπληρώνουμε 0 μπροστά αν χρειάζεται), δίνοντας ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        'Η διαίρεση διά 1000 μετακινεί την υποδιαστολή 3 θέσεις αριστερά, δίνοντας ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' m = πόσα cm;', ans + ' εκατοστά',
        [H.fmt(m * 10, 2) + ' εκατοστά', H.fmt(m * 1000, 1) + ' εκατοστά', H.fmt(m / 100, 4) + ' εκατοστά'],
        '1 m = 100 cm· από μεγαλύτερη σε μικρότερη μονάδα πολλαπλασιάζουμε επί 100: ' + m + ' × 100 = ' + ans + ' εκατοστά.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' cm = πόσα m;', ans + ' m',
        [H.fmt(cm / 10, 1) + ' m', H.fmt(cm / 1000, 3) + ' m', (cm * 100) + ' m'],
        'Από μικρότερη σε μεγαλύτερη μονάδα διαιρούμε διά 100: ' + cm + ' ÷ 100 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'Ένα μονοπάτι πεζοπορίας έχει μήκος ' + km + ' km. Πόσα m είναι το μήκος του;', ans + ' m',
        [H.fmt(km * 100, 1) + ' m', H.fmt(km * 10, 2) + ' m', H.fmt(km / 1000, 5) + ' m'],
        '1 km = 1000 m: ' + km + ' × 1000 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, '100 όμοια φύλλα χαρτιού στοιβαζόμενα έχουν συνολικό πάχος ' + thick + ' cm. Πόσα cm είναι το μέσο πάχος 1 φύλλου;',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, 'Συμπλήρωσε τον κατάλληλο αριθμό: 0.72 × □ = 720. Τι αντιπροσωπεύει το □;',
        '1000', ['100', '10', '10000'],
        'Η υποδιαστολή του 0.72 μετακινείται 3 θέσεις δεξιά για να γίνει 720, άρα πολλαπλασιάζουμε επί 1000.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'Κάθε φάκελος κοστίζει ' + H.money(p) + ' · πόσα θα πληρώσει το σχολείο αν παραγγείλει 100 φακέλους;',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'Παγίδα: ο πολλαπλασιασμός επί 0.01 (δηλ. 1/100) μικραίνει τον αριθμό· η υποδιαστολή μετακινείται 2 θέσεις ΑΡΙΣΤΕΡΑ δίνοντας ' + ans + ' (μην μετακινείς δεξιά μόνο και μόνο επειδή βλέπεις ×!).',
        { mode: 'mc', trap: 'Πολλαπλασιασμός επί 0.01: υποδιαστολή 2 θέσεις αριστερά' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'Παγίδα: η διαίρεση διά 0.01 ισοδυναμεί με πολλαπλασιασμό επί 100· η υποδιαστολή μετακινείται 2 θέσεις ΔΕΞΙΑ δίνοντας ' + ans + '!',
        { mode: 'mc', trap: 'Διαίρεση διά 0.01: υποδιαστολή 2 θέσεις δεξιά' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, 'Χώρισε το ' + a + ' πολλαπλασιάζεται πρώτα επί 100 και έπειτα διαιρείται διά 1000· ποιος είναι ο τελικός αριθμός;',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '2 θέσεις δεξιά και μετά 3 θέσεις αριστερά = καθαρή μετακίνηση 1 θέση αριστερά, δίνοντας ' + ans + '。',
        { mode: 'fill', trap: 'Καθαρή μετακίνηση υποδιαστολής σε διαδοχικές πράξεις' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, 'Χώρισε το ' + m + ' m σε χιλιοστά (mm):', ans + ' mm',
        [H.fmt(m * 100, 1) + ' mm', H.fmt(m * 10, 2) + ' mm', H.fmt(m / 1000, 5) + ' mm'],
        '1 m = 100 cm = 1000 mm! ' + m + ' × 1000 = ' + ans + ' mm (μην πολλαπλασιάζεις μόνο επί 100!).',
        { mode: 'fill', trap: 'Μετατροπή m σε mm πολλαπλασιάζοντας επί 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, 'Μετάτρεψε το εμβαδόν ' + m2 + ' m² σε τετραγωνικά εκατοστά (cm²):',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        'Ο συντελεστής μετατροπής εμβαδού είναι 100 × 100 = 10000! ' + m2 + ' × 10000 = ' + ans + ' cm² (μην πολλαπλασιάσεις κατά λάθος επί 100!).',
        { mode: 'mc', trap: '1 m² = 10000 cm² (όχι 100)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        'Πολλαπλασιάζουμε αριθμητή και παρονομαστή επί 2: (' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: 'Μετατροπή διαίρεσης διά 500 σε διαίρεση διά 1000' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'Μετακινώντας την υποδιαστολή ενός δεκαδικού 1 θέση δεξιά, ο νέος αριθμός είναι μεγαλύτερος από τον αρχικό κατά ' + H.fmt(diff) + '. Ποιος ήταν ο αρχικός αριθμός;',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        'Η μετακίνηση της υποδιαστολής 1 θέση δεξιά κάνει τον αριθμό 10 φορές μεγαλύτερο, δηλαδή κατά (10 − 1) = 9 φορές παραπάνω! Αρχικός αριθμός = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: 'Πρόβλημα διαφοράς με μετακίνηση υποδιαστολής 1 θέση δεξιά (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'Μετακινώντας την υποδιαστολή ενός αριθμού 1 θέση αριστερά, το άθροισμα του νέου και του αρχικού αριθμού είναι ' + H.fmt(sum) + '. Ποιος ήταν ο αρχικός αριθμός;',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        'Έστω ο νέος αριθμός 1 μέρος, ο αρχικός είναι 10 μέρη, σύνολο 11 μέρη! Νέος αριθμός = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', αρχικός αριθμός = ' + orig + '。',
        { mode: 'word', trap: 'Πρόβλημα αθροίσματος με μετακίνηση υποδιαστολής 1 θέση αριστερά (÷ 11)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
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
      return H.mkQ(1, 'Υπολόγισε: ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'Πρώτα υπολογίζουμε τους ακέραιους ' + a + ' × ' + k + ' = ' + (a * k) + ' · το γινόμενο έχει 1 δεκαδικό ψηφίο, άρα ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, 'Υπολόγισε: ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'Πρώτα υπολόγισε ' + a + ' × ' + k + ' = ' + (a * k) + ' · μετράμε 2 δεκαδικά ψηφία από τα δεξιά και βρίσκουμε ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, 'Υπολόγισε: ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'Κάθε παράγοντας έχει 1 δεκαδικό ψηφίο, άρα το γινόμενο έχει 1 + 1 = 2 δεκαδικά ψηφία: ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, 'Χωρίς να υπολογίσεις το ακριβές αποτέλεσμα, βρες πόσα δεκαδικά ψηφία θα έχει το γινόμενο « ' + a + ' × ' + b + ' »;',
        '3 δεκαδικά ψηφία', ['2 δεκαδικά ψηφία', '4 δεκαδικά ψηφία', '1 δεκαδικό ψηφίο'],
        a + ' έχει 2 δεκαδικά ψηφία, ' + b + ' έχει 1 δεκαδικό ψηφίο, και το γινόμενο των τελευταίων ψηφίων δεν είναι 0, άρα το γινόμενο έχει 2 + 1 = 3 δεκαδικά ψηφία.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Δίνεται ότι ' + a + ' × ' + b + ' = ' + prod + ', χωρίς κάθετη πράξη, γράψε απευθείας το αποτέλεσμα για ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' :',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        'Οι δύο παράγοντες έχουν συνολικά 1 + 2 = 3 δεκαδικά ψηφία· μετακινώντας την υποδιαστολή του ' + prod + ' κατά 3 θέσεις αριστερά, παίρνουμε ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' Αγόρασε ' + qty + ' τεμάχια ' + item + ', προς ' + price.toFixed(1) + ' δολάρια. Πόσα δολάρια πρέπει να πληρώσουμε συνολικά;',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Υπολόγισε: 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ', το γινόμενο πρέπει να έχει 1 + 2 = 3 δεκαδικά ψηφία· συμπληρώνουμε 0 μπροστά αν δεν φτάνουν τα ψηφία, και παίρνουμε ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, 'Ένα ορθογώνιο χαρτόνι έχει μήκος ' + L + ' εκατοστά και πλάτος ' + W + ' εκατοστά. Ποιο είναι το εμβαδόν του σε τετραγωνικά εκατοστά;',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        'Εμβαδόν ορθογωνίου = Μήκος × Πλάτος = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, 'Χωρίς να κάνεις πράξεις, βρες ποιας από τις παρακάτω παραστάσεις το γινόμενο είναι «μικρότερο από ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        'Όταν ένας θετικός αριθμός πολλαπλασιάζεται με έναν καθαρό δεκαδικό μικρότερο του 1 (' + b + '), το γινόμενο είναι μικρότερο από τον αρχικό αριθμό.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, 'Υπολόγισε το ' + a + ' × ' + b + ', στρογγυλοποιώντας το αποτέλεσμα στα «δέκατα»:',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        'Το ακριβές γινόμενο είναι ' + exact + ', και κοιτάζοντας τα εκατοστά, στρογγυλοποιούμε στα δέκατα και παίρνουμε ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, 'Ποιος από τους παρακάτω αριθμούς είναι πιο κοντά στην εκτίμηση του « ' + a + ' × ' + b + ' »;',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        'Χώρισε το ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ' · το εκτιμώμενο γινόμενο είναι περίπου ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'Υπολόγισε έξυπνα με την αντιμεταθετική ιδιότητα του πολλαπλασιασμού: ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        'Ομαδοποίησε πρώτα σε ακέραιο (0.25 × 4 = 1 ή 0.125 × 8 = 1) και έπειτα πολλαπλασίασε με το ' + mid + ', για να πάρεις ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 δεκαδικό ψηφίο'],
        [2.5, 0.4, '1', '0 δεκαδικά ψηφία (ακέραιος)'],
        [0.16, 0.25, '0.04', '2 δεκαδικά ψηφία']
      ]);
      return H.mkQ(2, 'Υπολόγισε « ' + pack[0] + ' × ' + pack[1] + ' ». Αφού διαγράψεις τα περιττά 0 στο τέλος, ποια είναι η πιο απλή απάντηση;',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' δίνει 0 στο τέλος· διαγράφοντας τα περιττά 0 στο τέλος, γίνεται ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: 'Διαγραφή τελικών μηδενικών και δεκαδικά ψηφία' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' Αγόρασε ' + q + ' πακέτα ' + s + ', η κάθε συσκευασία κοστίζει ' + p.toFixed(1) + ' ευρώ. Πλήρωσε με ένα χαρτονόμισμα των 50 ευρώ. Πόσα ευρώ ρέστα πρέπει να πάρει;',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        'Συνολικό κόστος = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' ευρώ· ρέστα = 50 - ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' ευρώ (μην απαντήσεις απευθείας το συνολικό ποσό).',
        { mode: 'fill', trap: 'Ξέχασες να αφαιρέσεις το σύνολο για τα ρέστα' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['τάρτα', 'ψωμί', 'χυμός', 'μήλο']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? 'μία ντουζίνα' : 'μισή ντουζίνα';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' αγόρασε από το κατάστημα « ' + lbl + '"' + snack + ', και το καθένα κοστίζει ' + unitP.toFixed(1) + ' δολάρια. Πόσα δολάρια πρέπει να πληρώσουμε συνολικά;',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' Δηλαδή είναι ' + cnt + ' τεμάχια, άρα πρέπει να πληρώσει ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' ευρώ.',
        { mode: 'fill', trap: 'Κρυμμένη ποσότητα (ντουζίνα / μισή ντουζίνα)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'Μία κορδέλα έχει μήκος ' + lenM + ' μέτρα. Για 1 φιόγκο χρειάζεται μία κορδέλα. Για να φτιάξουμε ' + n + ' φιόγκους, πόσα «εκατοστά» κορδέλας χρειάζονται συνολικά;',
        cmAns + ' εκατοστά', [H.fmt(H.rd(lenM * n, 2), 2) + ' εκατοστά', (cmAns / 10) + ' εκατοστά', (cmAns * 10) + ' εκατοστά'],
        'Βρες πρώτα το συνολικό μήκος: ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' m = ' + cmAns + ' εκατοστά (πρόσεξε ότι η ερώτηση ζητά εκατοστά!).',
        { mode: 'fill', trap: 'Μετατροπή μονάδων μέτρων και εκατοστών' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'Έξυπνος υπολογισμός: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        'Βγάζουμε κοινό παράγοντα το ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'Επιμεριστική ιδιότητα του πολλαπλασιασμού' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, 'Στο μανάβικο τα μήλα κοστίζουν ' + pApple.toFixed(1) + ' ευρώ το κιλό, και στο διπλανό μαγαζί η σοκολάτα κοστίζει ' + pChoc.toFixed(1) + ' ευρώ. ' + name + ' αγόρασε μόνο ' + kg + ' κιλά μήλα. Πόσα ευρώ πρέπει να πληρώσει;',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'Η τιμή της σοκολάτας είναι περιττή πληροφορία· το συνολικό κόστος των μήλων = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' ευρώ.',
        { mode: 'fill', trap: 'Περισσευούμενη πληροφορία (παραπλανητικά δεδομένα)' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) ' + name + ' αγόρασε από το βιβλιοπωλείο ' + n1 + ' βιβλία παραμυθιών (προς ' + p1.toFixed(1) + ' ευρώ το καθένα) και ' + n2 + ' τετράδια ασκήσεων (προς ' + p2.toFixed(1) + ' ευρώ το καθένα). Πλήρωσε 100 ευρώ· πόσα ευρώ ρέστα πρέπει να πάρει; (Γράψε την παράσταση με παρενθέσεις)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        'Παράσταση: 100 - (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' ευρώ.',
        { mode: 'word', trap: 'Μεικτός πολλαπλασιασμός δεκαδικών και ρέστα με παρενθέσεις' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένα ταξί χρεώνει 29 ευρώ για τα πρώτα 2 χιλιόμετρα και έπειτα 1.9 ευρώ για κάθε επιπλέον 0.2 χιλιόμετρα (μέρος των 0.2 χιλιομέτρων χρεώνεται ως 0.2 χιλιόμετρα). Ο κύριος Γιώργος διένυσε ακριβώς ' + totalKm + ' χιλιόμετρα. Πόσα ευρώ πρέπει να πληρώσει συνολικά;',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        'Επιπλέον διαδρομή = ' + totalKm + ' − 2 = ' + extraKm + ' χιλιόμετρα, δηλαδή ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' χρεώσιμα τμήματα· κόμιστρο = 29 + ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' ευρώ.',
        { mode: 'word', trap: 'Κλιμακωτή χρέωση: αφαίρεση των πρώτων χιλιομέτρων' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, 'Γράψε με την πιο απλή αλγεβρική παράσταση: « ' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        'Στις αλγεβρικές παραστάσεις ο αριθμός γράφεται μπροστά από το γράμμα και παραλείπεται το σύμβολο «×», οπότε γράφεται ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, 'Γράψε ως αλγεβρική παράσταση: «Μοιράζουμε ' + v + ' καραμέλες μοιράζονται εξίσου σε ' + k + ' συμμαθητές· πόσα παίρνει ο καθένας;»:',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        'Η διαίρεση στις αλγεβρικές παραστάσεις γράφεται συνήθως ως κλάσμα: ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' Υπάρχουν ' + v + ' ευρώ, ' + p[1] + ' σε σύγκριση με ' + p[0] + ' αυξημένο κατά ' + d + ' ευρώ. ' + p[1] + ' πόσα ευρώ έχει;',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        'Από το ' + v + ' περισσότερο κατά ' + d + ', η παράσταση είναι ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ' είχε αρχικά ' + tot + ' τεμάχια ' + item + ', έφαγε ' + v + ' κομμάτια. Πόσα κομμάτια έμειναν;',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        'Υπόλοιπο = αρχικά - όσα φαγώθηκαν = ' + tot + ' − ' + v + ' (πρόσεξε να μην το γράψεις ανάποδα ως ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, 'Κάθε τεμάχιο κοστίζει ' + item + ' κοστίζει ' + p + ' ευρώ. Αν αγοράσουμε ' + v + ' τεμάχια, πόσα ευρώ θα πληρώσουμε συνολικά;',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        'Συνολικό κόστος = τιμή μονάδας × ποσότητα = ' + p + ' × ' + v + ' = ' + p + v + ' ευρώ.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' επί ' + k + ' και συν ' + b + ' » πώς γράφεται ως αλγεβρική παράσταση;',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        'Πρώτα πολλαπλασιασμός, μετά πρόσθεση: ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'Αν a = ' + x + ', βρες την τιμή της αλγεβρικής παράστασης ' + k + ' a:',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a σημαίνει ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' (δεν ενώνουμε τα ψηφία σε διψήφιο αριθμό!).', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'Αν y = ' + x + ', βρες την τιμή του ' + k + 'y − ' + b + ' :',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        'Αντικαθιστούμε y = ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'Αν m = ' + x + ', βρες το m/' + d + ' + ' + b + ' :',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        'Κάνουμε πρώτα τη διαίρεση: ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, 'Απλοποίησε την αλγεβρική παράσταση: ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' φορές το ' + v + ' συν ' + b + ' φορές το ' + v + ' ισούται με ' + (a + b) + ' φορές το ' + v + ', δηλαδή ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, 'Απλοποίησε την αλγεβρική παράσταση: ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        'Το σκέτο ' + v + ' ισούται με 1 ' + v + ', άρα 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, 'Ένα τετράγωνο έχει πλευρά ' + v + ' εκατοστά. Πόσα εκατοστά είναι η περίμετρός του;',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        'Το τετράγωνο έχει 4 ίσες πλευρές· περίμετρος = ' + v + ' × 4 = 4' + v + ' εκατοστά.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ' είχε αρχικά ' + v + ' καραμέλες, αγόρασε άλλες ' + d + ' καραμέλες και μοίρασε όλες τις καραμέλες εξίσου σε ' + n + ' ίσα μέρη. Πόσες καραμέλες έχει κάθε μέρος;',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        'Πρέπει πρώτα να προσθέσουμε και να βάλουμε παρένθεση πριν διαιρέσουμε με το ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'Παράλειψη παρένθεσης που οδηγεί σε λάθος σειρά πράξεων' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' Αγόρασε ' + cnt + ' τεμάχια ' + item + ', προς ' + v + ' ευρώ, και πλήρωσε ' + paid + ' ευρώ. Πόσα ευρώ ρέστα πρέπει να πάρει;',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        'Το συνολικό κόστος είναι ' + cnt + v + ' ευρώ· ρέστα = ποσό πληρωμής - συνολικό κόστος = ' + paid + ' − ' + cnt + v + ' ευρώ.',
        { mode: 'mc', trap: 'Αντίστροφη σειρά στην αφαίρεση για τα ρέστα' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, 'Από τρεις διαδοχικούς ακέραιους αριθμούς, ο «μεσαίος» είναι το ' + v + '. Ποιο είναι το άθροισμα αυτών των τριών διαδοχικών ακεραίων;',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        'Οι τρεις αριθμοί είναι (' + v + ' − 1), ' + v + ', (' + v + ' + 1)· όταν τους προσθέσουμε, το -1 και το +1 αλληλοαναιρούνται, οπότε το άθροισμα = 3 ' + v + '。',
        { mode: 'mc', trap: 'Απλοποίηση διαδοχικών αριθμών με τον μεσαίο αριθμό' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' είναι φέτος ' + v + ' ετών, και ' + p[1] + ' σε σύγκριση με ' + p[0] + ' είναι μεγαλύτερος κατά ' + diff + ' ετών. ' + yrs + ' χρόνια μετά, ο/η ' + p[1] + ' πόσων ετών θα είναι;',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' είναι φέτος (' + v + ' + ' + diff + ') ετών· ' + yrs + ' χρόνια μετά, προσθέτουμε άλλα ' + yrs + ', άρα παίρνουμε ' + v + ' + ' + (diff + yrs) + ' ετών.',
        { mode: 'mc', trap: 'Συνδυασμός διαφοράς ηλικίας και χρόνου' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, 'Ένα ορθογώνιο έχει μήκος ' + v + ' εκατοστά και πλάτος ' + w + ' εκατοστά. Ποια είναι η περίμετρός του σε εκατοστά;',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        'Περίμετρος ορθογωνίου = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' εκατοστά (μην πολλαπλασιάσεις μόνο το μήκος με 2 ξεχνώντας το πλάτος!).',
        { mode: 'mc', trap: 'Παράλειψη πολλαπλασιασμού του πλάτους επί 2 στην περίμετρο' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'Αν a = ' + x + ', b = ' + y + ', βρες την τιμή του ' + k + ' (a - b):',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        'Υπολόγισε πρώτα μέσα στην παρένθεση: a - b = ' + x + ' − ' + y + ' = ' + (x - y) + ', και μετά επί ' + k + ' για να πάρεις ' + ans + '。',
        { mode: 'fill', trap: 'Παράλειψη πολλαπλασιασμού του δεύτερου όρου στην παρένθεση' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένα κουτί περιέχει y μπλε χάντρες. Ο αριθμός των κόκκινων χαντρών είναι ' + k + ' φορές όσες οι μπλε, συν ' + b + ' χάντρες. (1) Γράψε με την πιο απλή αλγεβρική παράσταση πόσες χάντρες υπάρχουν συνολικά στο κουτί· (2) Όταν y = ' + x + ' , πόσες χάντρες υπάρχουν συνολικά; (Γράψε την αριθμητική απάντηση του (2))',
        tot + ' κουκκίδες', [(k * x + b) + ' κουκκίδες', ((k + 1) * x - b) + ' κουκκίδες', (k * (x + b) + x) + ' κουκκίδες'],
        '(1) Σύνολο y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' χάντρες· (2) Αντικαθιστούμε y = ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' κουκκίδες.',
        { mode: 'word', trap: 'Παράλειψη πρόσθεσης των μπλε χαντρών μετά τη συγχώνευση ομοίων όρων' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Φτιάχνουμε συνεχόμενα τετράγωνα με σπίρτα: για 1 τετράγωνο χρειάζονται 4 σπίρτα, για 2 χρειάζονται 7, για 3 χρειάζονται 10, και ούτω καθεξής· για n τετράγωνα χρειάζονται (3n + 1) σπίρτα. Θέλουμε να φτιάξουμε ' + n + ' συνεχόμενα τετράγωνα· πόσα σπίρτα χρειάζονται συνολικά;',
        ans + ' μολύβια', [(4 * n) + ' μολύβια', (3 * n) + ' μολύβια', (3 * n + 4) + ' μολύβια'],
        'Αντικαθιστούμε n = ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' σπίρτα (τα διπλανά τετράγωνα μοιράζονται 1 πλευρά, δεν ισχύει το 4n).',
        { mode: 'word', trap: 'Λανθασμένη χρήση του 4n στο γεωμετρικό μοτίβο' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'Παρατήρησε την ισορροπημένη ζυγαριά και λύσε την εξίσωση: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        'Αφαιρούμε και από τις δύο πλευρές της ζυγαριάς το ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, 'Λύσε την εξίσωση: y - ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        'Πρόσθεσε και στα δύο μέλη της εξίσωσης ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'Δες τη ζυγαριά σε ισορροπία και λύσε την εξίσωση: ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        'Διαίρεσε και τις δύο πλευρές της ζυγαριάς με ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, 'Λύσε την εξίσωση: m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        'Πολλαπλασίασε και τα δύο μέλη της εξίσωσης με ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, 'Ποιο από τα παρακάτω είναι «εξίσωση»;',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        'Μια εξίσωση πρέπει να έχει «άγνωστο» και «σύμβολο ισότητας (=)»· μόνο το ' + a + 'x = ' + b + ' ταιριάζει.', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, 'Ποια από τις παρακάτω τιμές είναι λύση της εξίσωσης « ' + k + 'n = ' + rhs + ' »;',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'Έλεγχος με αντικατάσταση: Αριστερό μέλος = ' + k + ' × ' + x + ' = ' + rhs + ' = Δεξί μέλος, άρα n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, 'Λύσε την εξίσωση: ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        'Αφαίρεσε και από τα δύο μέλη ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, 'Λύσε την εξίσωση: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        'Αφαίρεσε και από τα δύο μέλη ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, 'Λύσε την εξίσωση: k - ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (ως ανάγωγο κλάσμα)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        'Πρόσθεσε και στα δύο μέλη ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, 'Η ζυγαριά δεξιά ισορροπεί. Κάθε κύβος ζυγίζει w g. Ποια εξίσωση παριστάνει σωστά τη σχέση στη ζυγαριά;',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        'Ο αριστερός δίσκος έχει ' + k + ' w (δηλαδή ' + k + ' w) και ο δεξιός δίσκος ζυγίζει ' + tot + ' g, άρα η εξίσωση είναι ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' Είχε αρχικά y ευρώ, η μαμά του έδωσε άλλα ' + a + ' ευρώ, και τώρα έχει συνολικά ' + tot + ' ευρώ. Βρες την τιμή του y (γράψε την εξίσωση):',
        x + ' ευρώ', [(tot + a) + ' ευρώ', (x + 4) + ' ευρώ', (x - 4) + ' ευρώ'],
        'Εξίσωση: y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'Μοιράζουμε n βόλους εξίσου σε ' + k + ' παιδιά. Αφού το καθένα πάρει ' + each + ' βόλους. Πόσοι βόλοι υπήρχαν αρχικά; (Γράψε την εξίσωση)',
        tot + ' κουκκίδες', [(each + k) + ' κουκκίδες', (each - k) + ' κουκκίδες', (tot + k) + ' κουκκίδες'],
        'Εξίσωση: n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' κουκκίδες.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, 'Λύσε την εξίσωση: ' + a + ' − x = ' + b + ' (Προσοχή: ο άγνωστος είναι στη θέση του αφαιρετέου!)',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'Αφαιρετέος = Μειωτέος - Διαφορά: x = ' + a + ' − ' + b + ' = ' + x + ' (μην προσθέσεις κατά λάθος το ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: 'Λάθος χρήση πρόσθεσης όταν ο άγνωστος είναι αφαιρετέος' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, 'Λύσε την εξίσωση: ' + a + ' ÷ y = ' + b + ' (Προσοχή: ο άγνωστος είναι στη θέση του διαιρέτη!)',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'Διαιρέτης = Διαιρετέος ÷ Πηλίκο: y = ' + a + ' ÷ ' + b + ' = ' + x + ' (μην υπολογίσεις κατά λάθος ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: 'Λάθος χρήση πολλαπλασιασμού όταν ο άγνωστος είναι διαιρέτης' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' έχει ' + a + ' αυτοκόλλητα, σε σύγκριση με ' + p[1] + ' έχει «περισσότερα» κατά ' + d + ' αυτοκόλλητα. Έστω ότι ' + p[1] + ' έχει k αυτοκόλλητα. Ποια εξίσωση βρίσκει το k και δίνει τη σωστή απάντηση;',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ' σε σύγκριση με ' + p[1] + ' περισσότερα, δηλαδή ' + p[1] + ' έχει λιγότερα: k + ' + d + ' = ' + a + ' → k = ' + b + ' (μην χρησιμοποιείς κατευθείαν ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: 'Αντίστροφη σύγκριση (αφαίρεση αντί πρόσθεσης στο «περισσότερα»)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' Υπάρχουν ' + a + ' μαθητές μεγαλύτερων τάξεων, που είναι ' + k + ' φορές ο αριθμός των μαθητών μικρότερων τάξεων. Έστω m οι μαθητές μικρότερων τάξεων, βρες την τιμή του m (υποχρεωτικά με εξίσωση):',
        b + ' άτομα', [(a * k) + ' άτομα', (a - k) + ' άτομα', (b + k) + ' άτομα'],
        'Εξίσωση: ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' άτομα.',
        { mode: 'fill', trap: 'Λάθος πολλαπλασιασμός σε αντίστροφο πρόβλημα πολλαπλασίου' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, 'Πρώτα κάνε αναγωγή ομοίων όρων και μετά λύσε την εξίσωση: ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        'Με αναγωγή ομοίων όρων έχουμε ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: 'Παράλειψη πρόσθεσης συντελεστών κατά την αναγωγή ομοίων όρων' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, 'Ένα σχοινί είχε αρχικό μήκος y cm. Αφού κόψαμε ' + cutCm + ' cm, έμειναν ' + leftM + ' m. Γράψε εξίσωση για να βρεις την τιμή του y:',
        origCm + ' εκατοστά', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' εκατοστά', (leftCm - cutCm) + ' εκατοστά', (origCm + 10) + ' εκατοστά'],
        'Πρώτα μετατρέπουμε στην ίδια μονάδα: ' + leftM + ' m = ' + leftCm + ' cm· εξίσωση: y - ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' εκατοστά.',
        { mode: 'fill', trap: 'Μη ενοποιημένες μονάδες στα δύο μέλη της εξίσωσης' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(Υποχρεωτικά με εξίσωση) Το εμβαδόν ενός ορθογώνιου παρτεριού είναι ' + area + ' m² και το πλάτος του είναι ' + W + ' m. Έστω y m το μήκος του παρτεριού. Γράψε εξίσωση για να βρεις το μήκος και γράψε απάντηση:',
        L + ' m', [(area - W) + ' m', Math.round(area / 2 - W) + ' m', (L + 2) + ' m'],
        'Έστω y m το μήκος του παρτεριού. Εξίσωση: ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + '. Απάντηση: Το μήκος του παρτεριού είναι ' + L + ' m.',
        { mode: 'word', trap: 'Σύγχυση τύπου εμβαδού και τύπου περιμέτρου' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(Υποχρεωτικά με εξίσωση) ' + name + ' αγόρασε από κατάστημα αθλητικών ειδών ένα ' + item + ', πλήρωσε 200 ευρώ και ο ταμίας έδωσε ρέστα ' + change + ' ευρώ. Έστω ότι η αρχική τιμή για το ' + item + ' είναι p ευρώ. Γράψε εξίσωση για να βρεις το p:',
        price + ' ευρώ', [(paid + change) + ' ευρώ', (price + 10) + ' ευρώ', (price - 10) + ' ευρώ'],
        'Έστω p ευρώ η αρχική τιμή. Εξίσωση: 200 - p = ' + change + ' (ή p + ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + '. Απάντηση: Η αρχική τιμή για το ' + item + ' είναι ' + price + ' ευρώ.',
        { mode: 'word', trap: 'Εξίσωση με τον άγνωστο στη θέση του αφαιρετέου' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, 'Δες το δεξί σχήμα και υπολόγισε το εμβαδόν αυτού του παραλληλογράμμου:',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        'Εμβαδόν παραλληλογράμμου = Βάση × Ύψος = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, 'Δες το σχήμα και βρες το εμβαδόν του παραλληλογράμμου (πρόσεξε τη διαφορά μεταξύ ύψους και πλάγιας πλευράς):',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        'Το ύψος πρέπει να είναι κάθετο στη βάση, άρα το ύψος είναι ' + h + ' cm(' + slant + ' cm είναι η πλάγια πλευρά), Εμβαδόν = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Ένας χλοοτάπητας σε σχήμα παραλληλογράμμου έχει βάση ' + b + ' m και αντίστοιχο ύψος ' + h + ' m. Πόσα τετραγωνικά μέτρα είναι το εμβαδόν του χλοοτάπητα;',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        'Εμβαδόν = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, 'Κόβουμε ένα τρίγωνο κατά μήκος του ύψους ενός παραλληλογράμμου και το μετακινούμε στην άλλη πλευρά για να σχηματίσουμε ένα ορθογώνιο. Με τι ισούται το «πλάτος» αυτού του ορθογωνίου στο αρχικό παραλληλόγραμμο;',
        'Ύψος', ['Πλάγια πλευρά', 'Βάση', 'Μισή περίμετρος'],
        'Μετά την αναδιάταξη, μήκος ορθογωνίου = βάση παραλληλογράμμου, πλάτος ορθογωνίου = ύψος παραλληλογράμμου· το εμβαδόν μένει ίδιο.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Το εμβαδόν ενός παραλληλογράμμου είναι ' + area + ' cm² και η βάση του είναι ' + b + ' cm. Πόσα cm είναι το αντίστοιχο ύψος;',
        h + ' εκατοστά', [(h * 2) + ' εκατοστά', (area - b) + ' εκατοστά', (h + 2) + ' εκατοστά'],
        'Ύψος = Εμβαδόν ÷ Βάση = ' + area + ' ÷ ' + b + ' = ' + h + ' εκατοστά.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'Το εμβαδόν ενός παραλληλογράμμου είναι ' + area + ' cm² και το ύψος του είναι ' + h + ' cm. Πόσα cm είναι η βάση του;',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        'Βάση = Εμβαδόν ÷ Ύψος = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, 'Η βάση ενός παραλληλογράμμου είναι ' + b + ' cm και το ύψος είναι ' + h + ' cm, ποιο είναι το εμβαδόν του σε cm²;',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        'Εμβαδόν = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, 'Μέσα σε ένα παραλληλόγραμμο, με βάση το ίδιο ζεύγος απέναντι πλευρών, πόσα κάθετα ύψη μπορούμε να σχεδιάσουμε;',
        'Άπειρους', ['Μόνο 1', 'Μόνο 2', 'Μόνο 4'],
        'Η κάθετη απόσταση ανάμεσα σε δύο παράλληλες απέναντι πλευρές είναι παντού ίση, άρα μπορούν να σχεδιαστούν άπειρα ίσα ύψη.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, 'Σύμφωνα με τον ορισμό ταξινόμησης γεωμετρικών σχημάτων στο Δημοτικό, ποια από τις παρακάτω προτάσεις είναι «σωστή»;',
        'Όλα τα ορθογώνια και τα τετράγωνα είναι παραλληλόγραμμα',
        ['Το τετράγωνο δεν είναι παραλληλόγραμμο', 'Όλα τα παραλληλόγραμμα είναι ορθογώνια', 'Το τραπέζιο ανήκει στα παραλληλόγραμμα'],
        'Κάθε τετράπλευρο με δύο ζεύγη παράλληλων απέναντι πλευρών είναι παραλληλόγραμμο, άρα το τετράγωνο, το ορθογώνιο και ο ρόμβος είναι όλα παραλληλόγραμμα.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, 'Το παραλληλόγραμμο Α και το παραλληλόγραμμο Β έχουν και τα δύο βάση ' + b + ' cm και ύψος ' + h + ' cm, αλλά το Α είναι πιο κεκλιμένο από το Β. Ποιο έχει μεγαλύτερο εμβαδόν;',
        'Και τα δύο έχουν ίσο εμβαδόν', ['Το Α έχει μεγαλύτερο εμβαδόν', 'Το Β έχει μεγαλύτερο εμβαδόν', 'Δεν μπορούν να συγκριθούν'],
        'Το εμβαδόν ενός παραλληλογράμμου εξαρτάται μόνο από τη βάση και το ύψος (ίση βάση και ίσο ύψος δίνουν ίσο εμβαδόν), ανεξάρτητα από την κλίση.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, 'Ενώνουμε χωρίς επικάλυψη 2 ίδια πλακάκια δαπέδου σε σχήμα παραλληλογράμμου, με βάση ' + b + ' cm και ύψους ' + h + ' cm. Πόσα cm² είναι το συνολικό εμβαδόν;',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        'Εμβαδόν ενός πλακιδίου = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm²· συνολικό εμβαδόν των δύο = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, 'Το εμβαδόν ενός παραλληλογράμμου είναι ' + area + ' cm². Αν διπλασιάσουμε και τη βάση και το ύψος του, πόσα cm² θα είναι το νέο εμβαδόν;',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        'Νέο εμβαδόν = (Βάση × 2) × (Ύψος × 2) = Αρχικό εμβαδόν × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, 'Μία βάση ενός παραλληλογράμμου είναι ' + b1 + ' cm και το αντίστοιχο ύψος είναι ' + h1 + ' cm· η άλλη πλευρά (ως βάση) έχει μήκος ' + b2 + ' cm. Τότε το αντίστοιχο ύψος στη βάση των ' + b2 + ' cm πόσα cm είναι;',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        'Το εμβαδόν του ίδιου παραλληλογράμμου είναι ίσο: Εμβαδόν = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm²· το άλλο ύψος = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Σύγχυση αντιστοίχισης δύο βάσεων και δύο υψών' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'Πιέζουμε ελαφρά στο πλάι ένα κινητό πλαίσιο ορθογωνίου φτιαγμένο από καλαμάκια, ώστε να γίνει παραλληλόγραμμο. Πώς αλλάζουν η «περίμετρος» και το «εμβαδόν» του;',
        'Η περίμετρος μένει ίδια, το εμβαδόν μικραίνει', ['Η περίμετρος μένει ίδια, το εμβαδόν μένει ίδιο', 'Η περίμετρος μεγαλώνει, το εμβαδόν μικραίνει', 'Η περίμετρος μικραίνει, το εμβαδόν μικραίνει'],
        'Το μήκος των 4 καλαμακιών δεν άλλαξε, άρα η περίμετρος μένει ίδια· όμως μετά την κλίση το κάθετο ύψος μειώθηκε, άρα το εμβαδόν μικραίνει!',
        { mode: 'mc', trap: 'Λάθος αντίληψη ότι το εμβαδόν μένει ίδιο όταν γέρνει το πλαίσιο' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, 'Μία ξύλινη σανίδα σε σχήμα παραλληλογράμμου έχει βάση ' + bM + ' m και ύψος ' + hCm + ' εκατοστά. Ποιο είναι το εμβαδόν του σε τετραγωνικά εκατοστά;',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        'Πρώτα μετατροπή μονάδων: ' + bM + ' m = ' + Math.round(bM * 100) + ' εκατοστά· εμβαδόν = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Απευθείας πολλαπλασιασμός m και cm χωρίς μετατροπή μονάδων' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, 'Η περίμετρος ενός παραλληλογράμμου είναι ' + perim + ' cm, η μία πλάγια πλευρά του είναι ' + slant + ' cm και το ύψος στη βάση είναι ' + h + ' cm. Βρες το εμβαδόν του:',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        'Πρώτα βρίσκουμε τη βάση από την περίμετρο: Βάση = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm· Εμβαδόν = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Εύρεση μήκους βάσης από την περίμετρο' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, 'Δες το σχήμα και βρες την «περίμετρο» αυτού του παραλληλογράμμου (πρόσεξε να μη χρησιμοποιήσεις κατά λάθος το ύψος!):',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        'Η περίμετρος είναι το άθροισμα των τεσσάρων εξωτερικών πλευρών: (' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (η διακεκομμένη γραμμή ' + h + ' cm είναι το εσωτερικό ύψος και δεν μετράει στην περίμετρο).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: 'Λάθος χρήση του εσωτερικού ύψους στον υπολογισμό περιμέτρου' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, 'Ένα παρτέρι σε σχήμα παραλληλογράμμου σε ένα πάρκο έχει βάση ' + b + ' μέτρα, ύψος ' + h + ' μέτρα. Σε κάθε τετραγωνικό μέτρο μπορούν να φυτευτούν ' + rate + ' τουλίπες. Πόσες τουλίπες μπορούν να φυτευτούν συνολικά σε αυτό το παρτέρι;',
        cost + ' ηλιοτρόπια', [(area + rate) + ' ηλιοτρόπια', Math.round(cost / 2) + ' ηλιοτρόπια', ((b + h) * 2 * rate) + ' ηλιοτρόπια'],
        'Εμβαδόν παρτεριού = ' + b + ' × ' + h + ' = ' + area + ' m²· σύνολο = ' + area + ' × ' + rate + ' = ' + cost + ' τουλίπες.',
        { mode: 'fill', trap: 'Σύγχυση εμβαδού και περιμέτρου σε προβλήματα' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένα ορθογώνιο γκαζόν έχει μήκος ' + L + ' μέτρα και πλάτος ' + W + ' μέτρα. Στη μέση ανοίχτηκε ένα μονοπάτι σε σχήμα παραλληλογράμμου πλάτους ' + roadW + ' μέτρων (που διασχίζει το γκαζόν από πάνω έως κάτω). Πόσα τετραγωνικά μέτρα είναι το συνολικό εμβαδόν του υπόλοιπου γκαζόν;',
        grass + ' τετραγωνικά μέτρα', [(L * W) + ' τετραγωνικά μέτρα', ((L - roadW) * (W - roadW)) + ' τετραγωνικά μέτρα', (L * W - roadW) + ' τετραγωνικά μέτρα'],
        'Βάση μονοπατιού = ' + roadW + ' m, ύψος = ' + W + ' m, εμβαδόν = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m²· υπόλοιπο γκαζόν = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' τετραγωνικά μέτρα.',
        { mode: 'word', trap: 'Πρόβλημα διαμπερούς μονοπατιού (μέθοδος μετατόπισης)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Από ένα χρωματιστό χαρτί σε σχήμα παραλληλογράμμου με βάση ' + b1 + ' εκατοστά και ύψος ' + h + ' εκατοστά, κόβουμε ένα μικρότερο παραλληλόγραμμο με το ίδιο ύψος και βάση ' + b2 + ' εκατοστά. Πόσα τετραγωνικά εκατοστά είναι το εμβαδόν του υπόλοιπου μέρους; (Γράψε την παράσταση με παρενθέσεις)',
        diff + ' τετραγωνικά εκατοστά', [(b1 * h) + ' τετραγωνικά εκατοστά', ((b1 + b2) * h) + ' τετραγωνικά εκατοστά', Math.round(diff / 2) + ' τετραγωνικά εκατοστά'],
        'Οριζόντια παράσταση: (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' τετραγωνικά εκατοστά.',
        { mode: 'word', trap: 'Χρήση παρενθέσεων για απλοποίηση υπολογισμού' });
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
      return H.mkQ(1, 'Δες το σχήμα και υπολόγισε το εμβαδόν αυτού του οξυγώνιου τριγώνου:',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        'Εμβαδόν τριγώνου = βάση × ύψος ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm² (Μην ξεχάσεις να διαιρέσεις διά 2!).',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, 'Δες το σχήμα και βρες το εμβαδόν αυτού του ορθογώνιου τριγώνου:',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        'Οι δύο κάθετες πλευρές του ορθογώνιου τριγώνου είναι η βάση και το ύψος του (' + t[2] + ' cm είναι η πλάγια πλευρά), Εμβαδόν = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Δες το σχήμα. Το ύψος αυτού του αμβλυγώνιου τριγώνου βρίσκεται έξω από το σχήμα· βρες το εμβαδόν του:',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        'Είτε το ύψος βρίσκεται μέσα στο τρίγωνο είτε στην προέκταση της βάσης έξω από αυτό, ο τύπος παραμένει βάση × ύψος ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, 'Όταν ενώσουμε δύο «ολοίδια» τρίγωνα, ποιο σχήμα σχηματίζεται πάντα ώστε να προκύψει ο τύπος του εμβαδού του τριγώνου;',
        'Παραλληλόγραμμο', ['Τετράγωνο', 'Τραπέζιο', 'Κύκλος'],
        'Οποιαδήποτε δύο ίσα τρίγωνα, αν περιστραφούν και ενωθούν, σχηματίζουν ένα παραλληλόγραμμο με ίδια βάση και ίδιο ύψος· άρα εμβαδόν τριγώνου = εμβαδόν παραλληλογράμμου ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Δες το σχήμα και υπολόγισε το εμβαδόν του τριγώνου (πρόσεξε να επιλέξεις το κάθετο ύψος):',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        'Το ύψος που είναι κάθετο στη βάση ' + b + ' cm είναι ' + h + ' cm, εμβαδόν = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, 'Ένα τρίγωνο έχει βάση ' + b + ' εκατοστά και ύψος ' + h + ' εκατοστά. Ποιο είναι το εμβαδόν του σε τετραγωνικά εκατοστά;',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        'Εμβαδόν = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, 'Ένα μαντήλι σε σχήμα ισοσκελούς ορθογώνιου τριγώνου έχει τις δύο κάθετες πλευρές του μήκους ' + s + ' εκατοστά. Ποιο είναι το εμβαδόν του σε τετραγωνικά εκατοστά;',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        'Εμβαδόν = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'Το εμβαδόν ενός παραλληλογράμμου είναι ' + pa + ' cm². Πόσα cm² είναι το εμβαδόν ενός τριγώνου με «ίδια βάση και ίδιο ύψος»;',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        'Το εμβαδόν του τριγώνου με ίδια βάση και ίδιο ύψος είναι το μισό του παραλληλογράμμου: ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, 'Το εμβαδόν ενός τριγώνου είναι ' + ta + ' m². Πόσα m² είναι το εμβαδόν ενός παραλληλογράμμου με ίδια βάση και ίδιο ύψος;',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        'Το εμβαδόν του παραλληλογράμμου με ίδια βάση και ίδιο ύψος είναι διπλάσιο από του τριγώνου: ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, 'Πόσα διαφορετικά ύψη έχει συνολικά κάθε τρίγωνο (που αντιστοιχούν στις τρεις διαφορετικές βάσεις του);',
        '3 πλευρές', ['1 πλευρά', '2 πλευρές', 'Άπειρους'],
        'Το τρίγωνο έχει 3 πλευρές· κάθε πλευρά ως βάση έχει 1 αντίστοιχο ύψος, άρα έχει συνολικά 3 ύψη.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, 'Σύμφωνα με τη γεωμετρική ταξινόμηση των Μαθηματικών Δημοτικού του Χονγκ Κονγκ, ποια από τις παρακάτω προτάσεις είναι «σωστή»;',
        'Όλα τα ισόπλευρα τρίγωνα ανήκουν στα ισοσκελή τρίγωνα',
        ['Τα ισόπλευρα τρίγωνα δεν ανήκουν στα ισοσκελή τρίγωνα', 'Ένα ορθογώνιο τρίγωνο έχει πάντα δύο ύψη εξωτερικά', 'Ένα αμβλυγώνιο τρίγωνο δεν έχει ύψος'],
        'Το ισοσκελές τρίγωνο ορίζεται ως τρίγωνο με «τουλάχιστον δύο ίσες πλευρές». Το ισόπλευρο τρίγωνο έχει τρεις ίσες πλευρές, άρα ανήκει οπωσδήποτε στα ισοσκελή τρίγωνα.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, 'Για τη σχολική γιορτή θα φτιαχτούν ' + n + ' όμοια τριγωνικά σημαιάκια. Κάθε σημαιάκι έχει βάση ' + b + ' cm και ύψους ' + h + ' cm. Πόσα cm² υφάσματος χρειάζονται συνολικά;',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        'Εμβαδόν κάθε σημαιακιού = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' σημαιάκια χρειάζονται συνολικά ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Το εμβαδόν ενός τριγώνου είναι ' + area + ' cm² και η βάση του είναι ' + b + ' cm. Πόσα cm είναι το ύψος του; (Πρόσεξε να μην ξεχάσεις να πολλαπλασιάσεις επί 2!)',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        'Ύψος = εμβαδόν × 2 ÷ βάση = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm (Συχνότερο λάθος: ξεχνούν να πολλαπλασιάσουν πρώτα επί 2!).',
        { mode: 'fill', trap: 'Εύρεση ύψους τριγώνου: λήθη πολλαπλασιασμού επί 2' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Ένα τριγωνικό παρτέρι έχει εμβαδόν ' + area + ' m² και ύψος ' + h + ' m. Πόσα m είναι η βάση του;',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        'Βάση = εμβαδόν × 2 ÷ ύψος = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: 'Εύρεση βάσης τριγώνου: λήθη πολλαπλασιασμού επί 2' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, 'Ανάμεσα σε δύο παράλληλες ευθείες που απέχουν ' + h + ' cm, σχεδιάστηκαν δύο τρίγωνα που έχουν και τα δύο βάση ' + b + ' cm (ένα οξυγώνιο και ένα αμβλυγώνιο). Πόσα cm² διαφέρουν τα εμβαδά αυτών των δύο τριγώνων;',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        'Η απόσταση μεταξύ δύο παράλληλων ευθειών είναι παντού ίση· τα δύο τρίγωνα έχουν «ίδια βάση και ίδιο ύψος», οπότε και τα δύο έχουν εμβαδόν ' + area + ' cm², άρα η διαφορά τους είναι 0 cm²!',
        { mode: 'mc', trap: 'Ίδια βάση και ύψος μεταξύ παραλλήλων δίνουν ίσο εμβαδόν' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, 'Από ένα ορθογώνιο χαρτί ζωγραφικής μήκους ' + L + ' cm και πλάτος ' + W + ' cm, κόβουμε το τρίγωνο με το μεγαλύτερο δυνατό εμβαδόν. Πόσα cm² είναι το εμβαδόν αυτού του τριγώνου;',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'Το μεγαλύτερο τρίγωνο έχει ως βάση το μήκος και ως ύψος το πλάτος του ορθογωνίου, οπότε το εμβαδόν του είναι ακριβώς το μισό του ορθογωνίου: ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Το μέγιστο τρίγωνο σε ορθογώνιο έχει το μισό εμβαδόν' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, 'Οι δύο κάθετες πλευρές ενός ορθογώνιου τριγώνου είναι ' + t[0] + ' cm και ' + t[1] + ' cm και η υποτείνουσα είναι ' + t[2] + ' cm. Βρες πόσα cm είναι το κάθετο ύψος πάνω σε αυτή την υποτείνουσα.',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'Πρώτα βρίσκουμε το εμβαδόν από τις δύο κάθετες πλευρές = ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm²· ύψος στην υποτείνουσα = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: 'Εύρεση ύψους στην υποτείνουσα με ίσο εμβαδόν' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, 'Μια τριγωνική πινακίδα έχει βάση ' + bM + ' m και ύψος ' + hCm + ' εκατοστά. Ποιο είναι το εμβαδόν του σε τετραγωνικά εκατοστά;',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' m = ' + Math.round(bM * 100) + ' εκατοστά· εμβαδόν = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Διπλή παγίδα: μετατροπή μονάδων και διαίρεση διά 2' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Από ένα ορθογώνιο ύφασμα μήκους ' + L + ' cm και πλάτος ' + W + ' cm, θέλουμε να κόψουμε ισοσκελή ορθογώνια τριγωνικά σημαιάκια με κάθετες πλευρές ' + side + ' cm (χωρίς να κολλήσουμε περισσεύματα). Πόσα σημαιάκια το πολύ μπορούμε να κόψουμε;',
        maxFlags + ' σημαιάκια', [(nx * ny) + ' σημαιάκια', Math.floor((L * W) / ((side * side) / 2)) + ' σημαιάκια', (maxFlags + 2) + ' σημαιάκια'],
        'Κάθε 2 σημαιάκια σχηματίζουν 1 τετράγωνο πλευράς ' + side + ' cm! Στο μήκος χωρούν ' + L + ' ÷ ' + side + ' = ' + nx + ' (περισσεύουν 10 cm, δεν φτάνουν) και στο πλάτος ' + W + ' ÷ ' + side + ' = ' + ny + ' (περισσεύουν 8 cm, δεν φτάνουν), σύνολο ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' τετράγωνα, δηλαδή ' + (nx * ny) + ' × 2 = ' + maxFlags + ' σημαιάκια (μη διαιρείς το συνολικό εμβαδόν!).',
        { mode: 'word', trap: 'Κοπή χωρίς ένωση περισσευμάτων (πρώτα σε τετράγωνα και ακέραιο μέρος ανά πλευρά)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Από ένα τετράγωνο χαρτί χειροτεχνίας πλευράς ' + S + ' εκατοστών, κόβουμε από μια γωνία ένα ορθογώνιο τρίγωνο κατά μήκος των μέσων των δύο γειτονικών πλευρών. Πόσα τετραγωνικά εκατοστά είναι το εμβαδόν του χαρτιού που μένει;',
        rem + ' τετραγωνικά εκατοστά', [(S * S - cut * cut) + ' τετραγωνικά εκατοστά', triArea + ' τετραγωνικά εκατοστά', (S * S - S) + ' τετραγωνικά εκατοστά'],
        'Εμβαδόν τετραγώνου = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm²· το κομμένο τρίγωνο έχει κάθετες πλευρές ' + S + ' ÷ 2 = ' + cut + ' cm, εμβαδόν = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm²· υπόλοιπο = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' τετραγωνικά εκατοστά.',
        { mode: 'word', trap: 'Κομμένο γωνιακό τρίγωνο με πλευρές στο μέσο (μισό)' });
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
      return H.mkQ(1, 'Δες το σχήμα και υπολόγισε το εμβαδόν αυτού του τραπεζίου:',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        'Εμβαδόν τραπεζίου = (πάνω βάση + κάτω βάση) × ύψος ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Δες το σχήμα και υπολόγισε το εμβαδόν του τραπεζίου (πρόσεξε να ξεχωρίσεις το ύψος από την πλάγια πλευρά):',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        'Το ύψος είναι η κάθετη απόσταση ανάμεσα στις βάσεις, δηλαδή ' + h + ' cm (όχι η πλάγια πλευρά ' + slant + ' cm), εμβαδόν = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Ένα ορθογώνιο τραπέζιο έχει πάνω βάση ' + top + ' m, κάτω βάση ' + bot + ' m και κάθετη πλευρά μήκους ' + h + ' m. Πόσα τετραγωνικά μέτρα είναι το εμβαδόν του;',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        'Στο ορθογώνιο τραπέζιο, η πλευρά που είναι κάθετη στις βάσεις είναι το ύψος: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, 'Αν γυρίσουμε ανάποδα και ενώσουμε δύο ολοίδια τραπέζια, σχηματίζεται ένα παραλληλόγραμμο. Με τι ισούται η «βάση» αυτού του παραλληλογράμμου σε σχέση με το αρχικό τραπέζιο;',
        'Το άθροισμα της πάνω και της κάτω βάσης', ['Η διαφορά της κάτω μείον την πάνω βάση', 'Το γινόμενο της πάνω επί την κάτω βάση', 'Μόνο η κάτω βάση'],
        'Μετά την ανεστραμμένη ένωση, βάση παραλληλογράμμου = πάνω βάση + κάτω βάση του τραπεζίου, το ύψος μένει ίδιο, άρα εμβαδόν ενός τραπεζίου = (πάνω βάση + κάτω βάση) × ύψος ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'Το άθροισμα της πάνω και της κάτω βάσης ενός τραπεζίου είναι ' + sum + ' εκατοστά και το ύψος του είναι ' + h + ' εκατοστά. Ποιο είναι το εμβαδόν του σε τετραγωνικά εκατοστά;',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        'Αντικαθιστούμε απευθείας το «πάνω βάση + κάτω βάση»: ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, 'Ένα τραπέζιο έχει πάνω βάση ' + top + ' cm, κάτω βάση ' + bot + ' cm και ύψους ' + h + ' cm. Πόσα cm² είναι το εμβαδόν του;',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, 'Ένα σήμα σε σχήμα σπιτιού αποτελείται από ένα κάτω ορθογώνιο (μήκους ' + w + ' cm και ύψους ' + hRect + ' cm) και μια επάνω τριγωνική στέγη (βάσης ' + w + ' cm και ύψους ' + hRoof + ' cm). Πόσα cm² είναι το συνολικό εμβαδόν;',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        'Μέθοδος διαίρεσης: ορθογώνιο ' + (w * hRect) + ' + τρίγωνο ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'Από ένα ορθογώνιο χαρτί μήκους ' + bigL + ' cm και πλάτος ' + bigW + ' cm, κόβουμε από μια γωνία ένα μικρό ορθογώνιο μήκους ' + cutL + ' cm και πλάτος ' + cutW + ' cm. Πόσα cm² είναι το εμβαδόν του υπόλοιπου χαρτονιού σχήματος L;',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        'Μέθοδος συμπλήρωσης: μεγάλο ορθογώνιο - κομμένο μικρό ορθογώνιο = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, 'Ένα μεγάλο τετράγωνο έχει πλευρά ' + big + ' cm. Ακριβώς στο κέντρο του αφαιρείται ένα μικρό τετράγωνο πλευράς ' + sm + ' cm. Πόσα cm² είναι το εμβαδόν του υπόλοιπου πλαισίου;',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'Εμβαδόν πλαισίου = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Ένα τραπέζιο είναι τοποθετημένο οριζόντια· οι δύο παράλληλες βάσεις του (αριστερά και δεξιά) έχουν μήκος ' + top + ' cm και ' + bot + ' cm και η οριζόντια απόσταση μεταξύ των δύο παράλληλων πλευρών είναι ' + h + ' cm. Πόσα cm² είναι το εμβαδόν του;',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        'Το ζεύγος των παράλληλων πλευρών είναι η πάνω και η κάτω βάση, και η κάθετη απόσταση μεταξύ τους είναι το ύψος: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'Ένα εξάγωνο σχηματίζεται από δύο όμοια τραπέζια ενωμένα κατά μήκος της κάτω βάσης τους· κάθε τραπέζιο έχει πάνω βάση ' + top + ' cm, κάτω βάση ' + bot + ' cm και ύψους ' + h + ' cm. Πόσα cm² είναι το συνολικό εμβαδόν του εξαγώνου;',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        'Άθροισμα εμβαδών δύο όμοιων τραπεζίων = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, 'Σύμφωνα με τον ορισμό του προγράμματος Μαθηματικών Δημοτικού του Χονγκ Κονγκ, ποιο από τα παρακάτω χαρακτηριστικά έχει το τραπέζιο;',
        'Έχει μόνο ένα ζεύγος παράλληλων απέναντι πλευρών', ['Έχει δύο ζεύγη παράλληλων απέναντι πλευρών', 'Και οι τέσσερις πλευρές του είναι πάντα ίσες', 'Έχει πάντα δύο ορθές γωνίες'],
        'Στο πρόγραμμα σπουδών του Χονγκ Κονγκ, τραπέζιο ονομάζεται το τετράπλευρο που έχει «μόνο ένα ζεύγος παράλληλων απέναντι πλευρών» (το παραλληλόγραμμο δεν ανήκει στα τραπέζια).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Το εμβαδόν ενός τραπεζίου είναι ' + area + ' cm², η πάνω βάση είναι ' + top + ' cm και η κάτω βάση είναι ' + bot + ' cm. Πόσα cm είναι το ύψος του;',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        'Ύψος = Εμβαδόν × 2 ÷ (άνω βάση + κάτω βάση) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: 'Ξέχασε να πολλαπλασιάσει με το 2 κατά τον υπολογισμό του ύψους τραπεζίου' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Το εμβαδόν ενός τραπεζίου είναι ' + area + ' cm² και το ύψος του είναι ' + h + ' cm και η κάτω βάση είναι ' + bot + ' cm. Πόσα cm είναι η άνω βάση του;',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        'Άνω βάση + κάτω βάση = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm· άνω βάση = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: 'Ξέχασε να αφαιρέσει την κάτω βάση ή να πολλαπλασιάσει με το 2' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'Ο κύριος Νίκος χρησιμοποίησε φράχτη μήκους ' + fence + ' m δίπλα σε έναν τοίχο για να φτιάξει έναν λαχανόκηπο σε σχήμα ορθογώνιου τραπεζίου (η πλευρά του τοίχου δεν χρειάζεται φράχτη, και η κάθετη πλευρά στον τοίχο, δηλαδή το ύψος, έχει μήκος ' + h + ' m). Πόσα τετραγωνικά μέτρα είναι το εμβαδόν του λαχανόκηπου;',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        'Άνω βάση + κάτω βάση = συνολικό μήκος φράχτη - ύψος = ' + fence + ' − ' + h + ' = ' + sumBases + ' m· εμβαδόν = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: 'Για τραπέζιο δίπλα σε τοίχο δεν χρειάζεται να γνωρίζουμε χωριστά τις δύο βάσεις' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, 'Από ένα τραπέζιο με άνω βάση ' + top + ' cm, κάτω βάση ' + bot + ' cm και ύψους ' + h + ' cm, κόβουμε το μεγαλύτερο δυνατό παραλληλόγραμμο. Πόσα cm² είναι το εμβαδόν του μέρους που απομένει;',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        'Βάση μεγαλύτερου παραλληλογράμμου = άνω βάση ' + top + ' cm, και απομένει ένα τρίγωνο (βάση ' + (bot - top) + ' cm και ύψους ' + h + ' cm), εμβαδόν = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: 'Αφαιρώντας το μεγαλύτερο παραλληλόγραμμο από τραπέζιο απομένει τρίγωνο' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, 'Ένα ξυλουργείο στοιβάζει κορμούς δέντρων σε σχήμα τραπεζίου: η κορυφαία σειρά έχει ' + top + ' κορμούς, κάθε επόμενη σειρά έχει 1 κορμό παραπάνω, η κάτω σειρά έχει ' + bot + ' κορμούς και υπάρχουν συνολικά ' + layers + ' σειρές. Πόσους κορμούς έχει συνολικά αυτή η στοίβα;',
        tot + ' πλευρές', [((top + bot) * layers) + ' πλευρές', (((top + bot) * (layers - 1)) / 2) + ' πλευρές', (tot + layers) + ' πλευρές'],
        'Σύνολο κορμών = (κορυφαία + κάτω σειρά) × σειρές ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' πόδια.',
        { mode: 'fill', trap: 'Συχνό λάθος ο υπολογισμός των σειρών ως κάτω μείον πάνω σειρά' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, 'Ενώνοντας δίπλα-δίπλα (χωρίς επικάλυψη) δύο τετράγωνα πλευράς ' + s1 + ' cm και πλευράς ' + s2 + ' cm τοποθετούνται επίπεδα και επικαλύπτονται μερικώς, με εμβαδόν επικάλυψης ' + ov + ' cm². Πόσα cm² της επιφάνειας του τραπεζιού καλύπτουν συνολικά;',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'Καλυπτόμενο εμβαδόν = άθροισμα εμβαδών των δύο τετραγώνων - εμβαδόν επικάλυψης (αφαιρείται 1 φορά) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: 'Αφαίρεσε παραπάνω ή ξέχασε να αφαιρέσει την επικάλυψη' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(Πρόβλημα με πράξη) Ένα βέλος σήμανσης αποτελείται από ορθογώνιο στέλεχος (μήκος ' + bodyL + ' cm και πλάτος ' + bodyW + ' cm) και ισοσκελή τριγωνική αιχμή (βάση ' + headBase + ' cm και ύψους ' + headH + ' cm) ενωμένα χωρίς επικάλυψη. Βρες το εμβαδόν ολόκληρου του βέλους:',
        ans + ' τετραγωνικά εκατοστά', [(bodyL * bodyW + headBase * headH) + ' τετραγωνικά εκατοστά', (bodyL * headBase) + ' τετραγωνικά εκατοστά', (ans - bodyW) + ' τετραγωνικά εκατοστά'],
        'Ορθογώνιο στέλεχος = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm²· τριγωνική αιχμή = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm²· συνολικό εμβαδόν = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' τετραγωνικά εκατοστά.',
        { mode: 'word', trap: 'Ξέχασε να διαιρέσει με το 2 το τρίγωνο μετά τον διαχωρισμό σύνθετου πολυγώνου' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Από ένα ορθογώνιο χαρτόνι μήκους ' + L + ' cm και πλάτος ' + W + ' cm, κόβουμε ένα σχήμα τραπεζίου με άνω βάση ' + top + ' cm, κάτω βάση ' + bot + ' cm και ύψους ' + W + ' cm. Πόσα τετραγωνικά εκατοστά είναι το συνολικό εμβαδόν του χαρτιού που περισσεύει;',
        leftA + ' τετραγωνικά εκατοστά', [trapA + ' τετραγωνικά εκατοστά', (L * W - (top + bot) * W) + ' τετραγωνικά εκατοστά', (leftA + 10) + ' τετραγωνικά εκατοστά'],
        'Εμβαδόν ορθογωνίου = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²· εμβαδόν τραπεζίου = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm²· υπόλοιπο = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' τετραγωνικά εκατοστά.',
        { mode: 'word', trap: 'Η ερώτηση ζητά το χαρτί που περισσεύει και όχι το κομμένο τραπέζιο' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, 'Πόσο πρέπει να είναι το μήκος της ακμής ενός κύβου ώστε ο όγκος του να είναι ακριβώς 1 κυβικό εκατοστό (1 cm³);',
        '1 εκατοστό', ['1 m', '10 εκατοστά', '1 χιλιοστό'],
        '1 cm × 1 cm × 1 cm = 1 cm³, άρα το μήκος της ακμής είναι 1 εκατοστό.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, 'Πόσος είναι ο όγκος ενός μεγάλου κυβικού εμπορευματοκιβωτίου με ακμή 1 μέτρο;',
        '1 κυβικό μέτρο (1 m³)', ['1 τετραγωνικό μέτρο (1 m²)', '100 κυβικά εκατοστά (100 cm³)', '1000 κυβικά εκατοστά (1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³ (η μονάδα όγκου είναι κυβική, όχι τετραγωνική).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['Ο χώρος μιας σχολικής αίθουσας', 'Κυβικό μέτρο (m³)', 'Κυβικό εκατοστό (cm³)', 'Τετραγωνικά μέτρα (m²)', 'εκατοστά (cm)'],
        ['Ο όγκος μιας γόμας', 'Κυβικό εκατοστό (cm³)', 'Κυβικό μέτρο (m³)', 'Τετραγωνικά εκατοστά (cm²)', 'χιλιοστά (mm)'],
        ['Ο όγκος ενός διώροφου λεωφορείου', 'Κυβικό μέτρο (m³)', 'Κυβικό εκατοστό (cm³)', 'Τετραγωνικά μέτρα (m²)', 'χιλιόμετρα (km)'],
        ['Ο όγκος ενός χάρτινου κουτιού χυμού', 'Κυβικό εκατοστό (cm³)', 'Κυβικό μέτρο (m³)', 'Τετραγωνικά εκατοστά (cm²)', 'μέτρα (m)']
      ]);
      return H.mkQ(1, 'Για να μετρήσουμε « ' + pack[0] + ' », ποια από τις παρακάτω μονάδες είναι η καταλληλότερη;',
        pack[1], [pack[2], pack[3], pack[4]],
        'Για μεγάλους χώρους (αίθουσα, λεωφορείο, εμπορευματοκιβώτιο) χρησιμοποιούμε κυβικά μέτρα (m³)· για μικρά αντικείμενα (γόμα, κασετίνα, κουτί χυμού) χρησιμοποιούμε κυβικά εκατοστά (cm³).', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, 'Φτιάχνουμε ένα στερεό με μικρούς κύβους όγκου 1 cm³: η κάτω στρώση έχει ' + l1 + ' κύβους και η επάνω στρώση έχει ' + l2 + ' κύβους. Πόσα cm³ είναι ο όγκος αυτού του στερεού;',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        'Πρόσθεση ανά στρώση: ' + l1 + ' + ' + l2 + ' = ' + tot + ' κύβοι = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, 'Ένα τριώροφο στερεό φτιαγμένο από κύβους του 1 cm³ έχει από κάτω προς τα πάνω αντίστοιχα ' + l1 + ' κύβους, ' + l2 + ' κύβους και ' + l3 + ' κύβους. Πόσα cm³ είναι ο συνολικός όγκος;',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        'Συνολικός όγκος = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' και ' + p[1] + ' χρησιμοποίησαν ο καθένας ' + n + ' κύβους του 1 cm³. ' + p[0] + ' έφτιαξε ένα ορθογώνιο παραλληλεπίπεδο, ' + p[1] + ' έφτιαξε σχήμα σκάλας. Ποιανού το στερεό έχει μεγαλύτερο όγκο;',
        'Ίδιο όγκο, και τα δύο είναι ' + n + ' cm³', [p[0] + ' (μεγαλύτερο)', p[1] + ' (μεγαλύτερο)', 'Δεν μπορούν να συγκριθούν'],
        'Εφόσον χρησιμοποιείται ο ίδιος αριθμός κύβων του 1 cm³ χωρίς επικάλυψη, όποια διάταξη κι αν έχουν, ο όγκος είναι πάντα ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, 'Φτιάχνουμε ένα ορθογώνιο παραλληλεπίπεδο με κύβους του 1 cm³: βάζουμε ' + r + ' κύβους σε κάθε σειρά, σε ' + c + ' σειρές ανά στρώση, και στοιβάζουμε συνολικά ' + h + ' στρώσεις. Πόσα cm³ είναι ο όγκος;',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        'Κάθε στρώση έχει ' + r + ' × ' + c + ' = ' + (r * c) + ' κύβους, συνολικά ' + h + ' στρώσεις = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, 'Κάθε μικρός κύβος έχει όγκο 8 cm³. Με ' + n + ' τέτοιους κύβους φτιάχνουμε ένα στερεό· πόσα cm³ είναι ο συνολικός του όγκος;',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        'Συνολικός όγκος = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, 'Τώρα έχει ' + cur + ' μικρούς κύβους του 1 cm³. Πόσους κύβους ακόμα πρέπει να προσθέσει το ελάχιστο, ώστε να φτιάξει έναν συμπαγή κύβο με ακμή ' + side + ' cm;',
        need + ' κουκκίδες', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' κουκκίδες', full + ' κουκκίδες', (need + 2) + ' κουκκίδες'],
        'Ένας κύβος με ακμή ' + side + ' cm χρειάζεται συνολικά ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' κύβους, άρα λείπουν ακόμα ' + full + ' − ' + cur + ' = ' + need + ' κουκκίδες.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, 'Το στερεό Α αποτελείται από ' + v1 + ' κύβους του 1 cm³, και το στερεό Β από ' + v2 + ' κύβους του 1 cm³. Πόσα cm³ μεγαλύτερο όγκο έχει το Β από το Α;',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'Διαφορά = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, 'Ένα συμπαγές πρίσμα έχει σε κάθε στρώση ' + layer + ' κύβους του 1 cm³ και έχει συνολικά ' + h + ' στρώσεις. Πόσα cm³ είναι ο συνολικός όγκος;',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        'Συνολικός όγκος = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, 'Ποιο από τα παρακάτω περιγράφει τον «όγκο» ενός αντικειμένου;',
        'Ο χώρος που καταλαμβάνει το βιβλίο', ['Το μέγεθος του εξωφύλλου του βιβλίου', 'Το συνολικό μήκος των τεσσάρων πλευρών του εξωφύλλου του βιβλίου', 'Το βάρος του βιβλίου'],
        'Ο χώρος που καταλαμβάνει ένα σώμα ονομάζεται «όγκος»· το μέγεθος της επιφάνειας είναι το εμβαδόν και το εξωτερικό μήκος είναι η περίμετρος.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' κυβικά μέτρα (' + m3 + ' m³) ισούνται με πόσα κυβικά εκατοστά (cm³); (Προσοχή: η ισοδυναμία δεν είναι 100!)',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm, άρα 1 m³ = 100 × 100 × 100 = 1,000,000 cm³· ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Μετέτρεψε τα κυβικά μέτρα σε κυβικά εκατοστά πολλαπλασιάζοντας κατά λάθος με 100 ή 1000' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, 'Ένα διώροφο συμπαγές στερεό είναι φτιαγμένο από κύβους του 1 cm³ (χωρίς αιωρούμενους κύβους): η επάνω στρώση έχει ' + top + ' κύβους, και κοιτώντας από πάνω, φαίνονται ' + visibleBase + ' κύβοι της κάτω στρώσης που δεν καλύπτονται από την επάνω. Πόσα cm³ είναι ο συνολικός όγκος του στερεού;',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        'Ακριβώς κάτω από τους ' + top + ' επάνω κύβους κρύβονται σίγουρα ' + top + ' κύβοι της κάτω στρώσης! Άρα η κάτω στρώση έχει συνολικά ' + visibleBase + ' + ' + top + ' = ' + base + ' κύβους, συνολικός όγκος = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Ξέχασε να μετρήσει τους κρυμμένους κύβους της κάτω στρώσης' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, 'Από ένα ορθογώνιο παραλληλεπίπεδο διαστάσεων 4×4× ' + Hh + ' (σε cm), αφαιρούμε διαμπερώς από το κέντρο, από πάνω μέχρι κάτω, ένα άνοιγμα διαστάσεων 2×2× ' + Hh + ' cm. Πόσα cm³ είναι ο όγκος του στερεού που απομένει;',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        'Σύνολο = 4 × 4 × ' + Hh + ' = ' + full + ' cm³· κενό = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³· απομένει = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Ξέχασε να πολλαπλασιάσει το διαμπερές κενό με το ύψος' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, 'Φτιάχνουμε μια συμπαγή σκάλα 3 σκαλιών με κύβους του 1 cm³: κάθε σκαλί έχει πλάτος ' + w + ' κύβους, το 1ο σκαλί έχει ύψος 1 κύβο, το 2ο ύψος 2 κύβους και το 3ο ύψος 3 κύβους. Πόσα cm³ είναι ο συνολικός όγκος;',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        'Κάθε πλευρικό τμήμα έχει 1 + 2 + 3 = 6 κύβους, και το πλάτος είναι ' + w + ' τμήματα, συνολικός όγκος = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Ξέχασε να μετρήσει τους εσωτερικούς κύβους στήριξης των σκαλιών' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, 'Συγκρίνετε «0.5 κυβικά μέτρα» με «50,000 κυβικά εκατοστά». Ποιος όγκος είναι μεγαλύτερος;',
        'Τα 0.5 κυβικά μέτρα είναι μεγαλύτερα', ['Τα 50,000 κυβικά εκατοστά είναι μεγαλύτερα', 'Είναι ίσοι', 'Δεν μπορούν να συγκριθούν'],
        '0.5 m³ = 0.5 × 1,000,000 = 500,000 cm³, δηλαδή 10 φορές μεγαλύτερο από 50,000 cm³!',
        { mode: 'mc', trap: 'Πίστεψε κατά λάθος ότι 1 m³ = 100,000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, 'Με ' + cnt + ' μικροί κύβοι με «ακμή 2 cm» ενώνονται σε ένα στερεό. Πόσα cm³ είναι ο συνολικός όγκος αυτού του στερεού; (Προσοχή στον όγκο κάθε κύβου!)',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        'Όγκος κάθε κύβου ακμής 2 cm = 2 × 2 × 2 = 8 cm³· συνολικός όγκος = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Υπολόγισε κατά λάθος τον όγκο κύβου ακμής 2 cm ως 2 ή 4 cm³' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(Πρόβλημα με πράξη) Χρησιμοποιούμε κύβους ακμής ' + side + ' cm πάνω σε μια βάση 2×2 τετραγώνων, στοιβάζοντας στα τέσσερα τετράγωνα αντίστοιχα ' + a + ' κύβους, ' + b + ' κύβους, ' + c + ' κύβους και ' + d + ' κύβους. Πόσα κυβικά εκατοστά είναι ο συνολικός όγκος ολόκληρου του στερεού;',
        ans + ' κυβικά εκατοστά', [sum + ' κυβικά εκατοστά', (sum * side) + ' κυβικά εκατοστά', (ans + unitVol) + ' κυβικά εκατοστά'],
        'Σύνολο κύβων = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' κύβοι· όγκος κάθε κύβου = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³· συνολικός όγκος = ' + sum + ' × ' + unitVol + ' = ' + ans + ' κυβικά εκατοστά.',
        { mode: 'word', trap: 'Στοίβαγμα σε πολλαπλά τετράγωνα και πολλαπλασιασμός με τον όγκο ενός κύβου' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(Πρόβλημα με πράξη) Ο Γιώργος έχει τώρα ' + have + ' ξύλινους κύβους του 1 cm³ και θέλει να αγοράσει επιπλέον κύβους για να φτιάξει έναν συμπαγή μεγάλο κύβο 3 cm × 3 cm × 3 cm. Αν κάθε κύβος κοστίζει ' + price.toFixed(1) + ' ευρώ, πόσα ευρώ πρέπει να πληρώσει το ελάχιστο;',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        'Ο μεγάλος κύβος χρειάζεται 3 × 3 × 3 = 27 κύβους· πρέπει να αγοράσει 27 - ' + have + ' = ' + need + ' κύβους· κόστος = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' ευρώ.',
        { mode: 'word', trap: 'Υπολογισμός των κύβων που λείπουν και πολλαπλασιασμός με την τιμή μονάδας' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, 'Δες το διπλανό σχήμα και υπολόγισε τον όγκο αυτού του ορθογώνιου παραλληλεπιπέδου:',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        'Όγκος ορθογωνίου παραλληλεπιπέδου = μήκος × πλάτος × ύψος = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, 'Ένα κυβικό κουτί δώρου έχει ακμή ' + s + ' cm. Ποιος είναι ο όγκος του σε cm³;',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        'Όγκος κύβου = ακμή × ακμή × ακμή = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³ (μην υπολογίσετε κατά λάθος το εμβαδόν επιφάνειας 6×ακμή² ή ακμή×3!).',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, 'Μια δεξαμενή σε σχήμα ορθογωνίου παραλληλεπιπέδου έχει εμβαδόν βάσης ' + baseA + ' cm² και το ύψος του είναι ' + Hh + ' cm. Ποιος είναι ο όγκος του σε cm³;',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        'Όγκος = εμβαδόν βάσης × ύψος = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, 'Ένα ξύλινο κιβώτιο σε σχήμα ορθογωνίου παραλληλεπιπέδου έχει όγκο ' + vol + ' cm³, μήκος ' + L + ' cm, πλάτος ' + W + ' cm. Πόσα cm είναι το ύψος του;',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        'Ύψος = όγκος ÷ μήκος ÷ πλάτος = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, 'Ένα τουβλάκι σε σχήμα ορθογωνίου παραλληλεπιπέδου έχει όγκο ' + vol + ' cm³ και εμβαδόν βάσης ' + baseA + ' cm². Πόσο είναι το ύψος του σε cm;',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        'Ύψος = όγκος ÷ εμβαδόν βάσης = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, 'Ένας κύβος έχει όγκο ' + vol + ' cm³. Πόση είναι η ακμή του σε cm;',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        'Επειδή ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ', άρα η ακμή του κύβου είναι ' + s + ' cm (μην διαιρέσετε τον όγκο διά 3!).', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, 'Ένα εμπορευματοκιβώτιο σε σχήμα ορθογωνίου παραλληλεπιπέδου έχει μήκος ' + L + ' μέτρα και πλάτος ' + W + ' μέτρα, ύψος ' + Hh + ' μέτρα. Ποιος είναι ο όγκος του σε κυβικά μέτρα;',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        'Όγκος = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, 'Ένα ορθογώνιο παραλληλεπίπεδο έχει μήκος ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + Hh + ' cm. Βρείτε τον όγκο του:',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        'Όγκος = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, 'Μία έδρα ενός κύβου έχει εμβαδόν ' + faceA + ' cm². Ποιος είναι ο όγκος του σε cm³;',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        'Επειδή ' + s + ' × ' + s + ' = ' + faceA + ', οπότε η ακμή είναι ' + s + ' cm· όγκος = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, 'Ο κύβος Α έχει ακμή ' + s + ' cm και το ορθογώνιο παραλληλεπίπεδο Β έχει μήκος ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + Hh + ' cm. Πόσο διαφέρουν οι όγκοι τους σε cm³;',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'Α = 6×6×6 = 216 cm³· Β = 8×5×5 = 200 cm³· διαφορά = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'Ενώνουμε 2 ίδια τούβλα με μήκος ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + Hh + ' cm. Ποιος είναι ο συνολικός όγκος τους σε cm³;',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        'Όγκος ενός τούβλου = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³· για τα δύο μαζί ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, 'Η περίμετρος της βάσης ενός κύβου είναι ' + perim + ' cm. Ποιος είναι ο όγκος του σε cm³;',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        'Πλευρά = ' + perim + ' ÷ 4 = ' + s + ' cm· όγκος = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, 'Ένα κουτί σε σχήμα ορθογωνίου παραλληλεπιπέδου έχει εσωτερικό μήκος ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + Hh + ' cm. Πόσα κυβάκια ακμής ' + s + ' cm χωρούν το πολύ μέσα; (Τα κυβάκια δεν κόβονται)',
        exact + ' κουκκίδες', [wrong + ' κουκκίδες', (nx * ny) + ' κουκκίδες', (exact + nx) + ' κουκκίδες'],
        'Πρέπει να στρογγυλοποιήσουμε προς τα κάτω σε κάθε διάσταση: στο μήκος χωρούν ' + nx + ' (περισσεύει 1 cm), στο πλάτος χωρούν ' + ny + ' και στο ύψος χωρούν ' + nz + ' , άρα χωρούν το πολύ ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' κυβάκια (μην διαιρείτε τους συνολικούς όγκους!).',
        { mode: 'fill', trap: 'Ακέραιο πλήθος κυβάκια ανά διάσταση' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, 'Αν η ακμή ενός κύβου γίνει ' + k + ' φορές η αρχική, πόσες φορές μεγαλύτερος θα γίνει ο όγκος του;',
        mult + ' φορές', [k + ' φορές', (k * k) + ' φορές', (k * 6) + ' φορές'],
        'Νέος όγκος = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³, δηλαδή ' + mult + ' φορές το αρχικό!',
        { mode: 'mc', trap: 'Πολλαπλασιασμός όγκου επί k αντί k³ όταν πολλαπλασιάζεται η ακμή' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'Από ένα ξύλινο ορθογώνιο παραλληλεπίπεδο μήκους ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + s + ' cm, κόβουμε τον μεγαλύτερο δυνατό κύβο. Ποιος είναι ο όγκος του ξύλου που απομένει σε cm³;',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        'Η ακμή του μεγαλύτερου κύβου περιορίζεται από τη μικρότερη διάσταση ' + s + ' cm, όγκος = ' + s + '³ = ' + cube + ' cm³· απομένει = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: 'Ακμή μεγαλύτερου κύβου από τη μικρότερη διάσταση' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, 'Ένας ξύλινος στύλος σε σχήμα ορθογωνίου παραλληλεπιπέδου έχει μήκος ' + L_m + ' μέτρα και πλάτος ' + W_cm + ' εκατοστά και ύψος ' + H_cm + ' εκατοστά. Ποιος είναι ο όγκος του σε κυβικά εκατοστά;',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' εκατοστά· όγκος = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Μη ομογενείς μονάδες στις διαστάσεις ορθογωνίου παραλληλεπιπέδου' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'Παίρνουμε ένα κομμάτι πλαστελίνης σε σχήμα ορθογωνίου παραλληλεπιπέδου μήκους ' + (L1 * scale) + ' cm και πλάτος ' + W1 + ' cm και ύψους ' + H1 + ' cm και το πλάθουμε σε νέο ορθογώνιο παραλληλεπίπεδο μήκους ' + (L2 * scale) + ' cm και πλάτος ' + W2 + ' cm. Πόσο είναι το ύψος του νέου ορθογωνίου παραλληλεπιπέδου σε cm;',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Ο όγκος παραμένει σταθερός = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³· νέο ύψος = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Εύρεση ύψους με διατήρηση όγκου' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, 'Ένα «ανοιχτό» (χωρίς καπάκι) ξύλινο κιβώτιο έχει εξωτερικό μήκος ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + Hh + ' cm και πάχος ξύλου ' + t + ' cm. Ποια είναι η εσωτερική χωρητικότητα του κιβωτίου σε cm³;',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        'Εσωτερικό μήκος = ' + L + ' − 2 = ' + inL + ' cm, εσωτερικό πλάτος = ' + W + ' − 2 = ' + inW + ' cm· επειδή είναι «χωρίς καπάκι», από το εσωτερικό ύψος αφαιρούμε μόνο 1 πάχος πάτου: ' + Hh + ' − 1 = ' + inH + ' cm· χωρητικότητα = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: 'Ανοιχτό κιβώτιο: αφαίρεση 1 πάχους από το ύψος' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένα συμπαγές πέτρινο γλυπτό σε σχήμα L προκύπτει αν από ένα μεγάλο ορθογώνιο παραλληλεπίπεδο μήκους ' + bigL + ' cm και πλάτος ' + bigW + ' cm και ύψους ' + bigH + ' cm αφαιρέσουμε από τη μία πλευρά της κορυφής ένα μικρό ορθογώνιο παραλληλεπίπεδο μήκους ' + cutL + ' cm και πλάτος ' + bigW + ' cm και ύψους ' + cutH + ' cm. Βρείτε τον όγκο του γλυπτού:',
        ans + ' κυβικά εκατοστά', [(bigL * bigW * bigH) + ' κυβικά εκατοστά', (bigL * bigW * bigH + cutL * bigW * cutH) + ' κυβικά εκατοστά', (ans - cutL * cutH) + ' κυβικά εκατοστά'],
        'Μέθοδος αφαίρεσης: μεγάλο παραλληλεπίπεδο - αφαιρεθέν μικρό = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' κυβικά εκατοστά.',
        { mode: 'word', trap: 'Σύνθετο στερεό: συμπλήρωση και αφαίρεση' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Ένα ορθογώνιο παραλληλεπίπεδο με τετράγωνη βάση, αν μειώσουμε το ύψος του κατά ' + dh + ' cm, γίνεται ακριβώς ένας κύβος ακμής ' + s + ' cm. Ποιος ήταν ο αρχικός όγκος του ορθογωνίου παραλληλεπιπέδου σε κυβικά εκατοστά;',
        origVol + ' κυβικά εκατοστά', [(s * s * s) + ' κυβικά εκατοστά', dVol + ' κυβικά εκατοστά', (origVol + s * s) + ' κυβικά εκατοστά'],
        'Η πλευρά της τετράγωνης βάσης του αρχικού παραλληλεπιπέδου είναι ' + s + ' cm, το αρχικό ύψος = ' + s + ' + ' + dh + ' = ' + origH + ' cm· αρχικός όγκος = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' κυβικά εκατοστά.',
        { mode: 'word', trap: 'Αποκατάσταση αρχικού ύψους για εύρεση αρχικού όγκου' });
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
      return H.mkQ(1, 'Παρατηρήστε το ανάπτυγμα του κύβου στο διπλανό σχήμα. Όταν διπλωθεί σε κύβο, ποια έδρα είναι απέναντι από την έδρα « ' + letters[2] + ' »;',
        letters[4], [letters[0], letters[1], letters[3]],
        'Στην ίδια ευθεία, οι έδρες με ένα τετράγωνο ανάμεσά τους είναι απέναντι: η « ' + letters[2] + ' » και « ' + letters[4] + ' » χωρίζεται από τη « ' + letters[3] + ' », άρα είναι απέναντι.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, 'Παρατηρήστε το ανάπτυγμα του κύβου στο σχήμα. Μετά το δίπλωμα, ποια έδρα είναι απέναντι από την « ' + nums[0] + ' »;',
        nums[5], [nums[1], nums[2], nums[4]],
        'Στο ανάπτυγμα τύπου 1-4-1, οι δύο έδρες στην επάνω και την κάτω σειρά (' + nums[0] + ' και ' + nums[5] + ') όταν διπλωθούν βρίσκονται πάντα απέναντι (πάνω-κάτω).',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, 'Πόσες έδρες, πόσες ακμές και πόσες κορυφές έχει ένας κύβος;',
        '6 έδρες, 12 ακμές, 8 κορυφές',
        ['6 έδρες, 8 ακμές, 12 κορυφές', '8 έδρες, 12 ακμές, 6 κορυφές', '6 έδρες, 12 ακμές, 6 κορυφές'],
        'Τόσο ο κύβος όσο και το ορθογώνιο παραλληλεπίπεδο έχουν 6 έδρες, 12 ακμές και 8 κορυφές.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, 'Ποια από τις παρακάτω προτάσεις για τις 6 έδρες ενός ορθογωνίου παραλληλεπιπέδου είναι «σωστή»;',
        'Μπορεί να έχει το πολύ 2 απέναντι έδρες τετράγωνα και τις υπόλοιπες 4 έδρες ορθογώνια',
        ['Και οι 6 έδρες είναι οπωσδήποτε διαφορετικά ορθογώνια', 'Μπορεί να έχει το πολύ 1 έδρα τετράγωνο', 'Μπορεί να έχει ακριβώς 4 έδρες τετράγωνα και 2 έδρες ορθογώνια'],
        'Ένα ορθογώνιο παραλληλεπίπεδο μπορεί να έχει 6 ορθογώνιες έδρες ή 2 απέναντι τετράγωνες έδρες και 4 ίσες ορθογώνιες παράπλευρες έδρες· αν έχει 4 τετράγωνες έδρες, τότε είναι αναγκαστικά κύβος (6 τετράγωνες έδρες).', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, 'Για να φτιάξουμε με σύρμα τον σκελετό ενός κύβου ακμής ' + s + ' εκατοστών, πόσα εκατοστά σύρματος χρειαζόμαστε τουλάχιστον;',
        (s * 12) + ' εκατοστά', [(s * 6) + ' εκατοστά', (s * 8) + ' εκατοστά', (s * 4) + ' εκατοστά'],
        'Ο κύβος έχει 12 ίσες ακμές, συνολικό μήκος = ' + s + ' × 12 = ' + (s * 12) + ' εκατοστά.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'Φτιάχνουμε με καλαμάκια και πλαστελίνη τον σκελετό ενός ορθογωνίου παραλληλεπιπέδου μήκους ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + Hh + ' cm. Ποιο είναι το συνολικό μήκος όλων των ακμών σε cm;',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        'Το ορθογώνιο παραλληλεπίπεδο έχει από 4 ακμές για μήκος, πλάτος και ύψος: συνολικό μήκος = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['Α', 'Β', 'Γ', 'Δ', 'Ε', 'Ζ']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, 'Παρατηρήστε το ανάπτυγμα κύβου τύπου 2-3-1 στο σχήμα. Μετά το δίπλωμα, ποια έδρα είναι απέναντι από την « ' + ch[2] + ' »;',
        ch[4], [ch[0], ch[1], ch[3]],
        'Στη μεσαία οριζόντια σειρά « ' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + ' », αυτή που απέχει ένα τετράγωνο, η « ' + ch[2] + ' » και « ' + ch[4] + ' », είναι απέναντι.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['Ανατολικά', 'Νότια', 'Δυτικά', 'Β', 'Πάνω', 'Κάτω']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, 'Το σχήμα δείχνει ένα κλιμακωτό ανάπτυγμα κύβου τύπου 2-2-2. Μετά το δίπλωμα, ποια έδρα είναι απέναντι από την « ' + ch[0] + ' »;',
        ch[3], [ch[1], ch[2], ch[5]],
        'Στο κλιμακωτό ανάπτυγμα, με τον κανόνα των άκρων του Ζ: η « ' + ch[0] + ' » αντιστοιχεί στην « ' + ch[3] + '", "' + ch[1] + ' » αντιστοιχεί στην « ' + ch[4] + '", "' + ch[2] + ' » αντιστοιχεί στην « ' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, 'Χωρίς να μετράμε τις περιστροφές και τις ανακλάσεις, πόσα διαφορετικά αναπτύγματα έχει συνολικά ένας κύβος;',
        '11 είδη', ['6 τρόποι', '8 είδη', '12 είδη'],
        'Ένας κύβος έχει συνολικά 11 αναπτύγματα: τύπου 1-4-1 (6 είδη), τύπου 2-3-1 (3 είδη), τύπου 2-2-2 (1 είδος) και τύπου 3-3 (1 είδος).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, 'Ένα σκοινί μήκους ' + tot + ' cm σύρματος αρκούν ακριβώς για να φτιάξουμε τον σκελετό ενός κύβου. Πόση είναι η ακμή αυτού του κύβου σε cm;',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        'Ο κύβος έχει 12 ακμές, ακμή = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, 'Ποια από τις παρακάτω προτάσεις για τη σχέση μεταξύ κύβου και ορθογωνίου παραλληλεπιπέδου είναι «σωστή»;',
        'Ο κύβος είναι ένα ειδικό ορθογώνιο παραλληλεπίπεδο', ['Το ορθογώνιο παραλληλεπίπεδο είναι ένας ειδικός κύβος', 'Ο κύβος έχει περισσότερες ακμές από το ορθογώνιο παραλληλεπίπεδο', 'Ο κύβος έχει λιγότερες κορυφές από το ορθογώνιο παραλληλεπίπεδο'],
        'Ο κύβος ικανοποιεί όλες τις ιδιότητες του ορθογωνίου παραλληλεπιπέδου (6 ορθογώνιες έδρες, ίσες απέναντι έδρες) και επιπλέον έχει μήκος = πλάτος = ύψος, άρα είναι ένα ειδικό ορθογώνιο παραλληλεπίπεδο.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, 'Για να φτιάξουμε με ξυλάκια ένα ορθογώνιο παραλληλεπίπεδο μήκους ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + Hh + ' cm, πόσα ξυλάκια από το κάθε ένα από τα τρία μήκη χρειαζόμαστε;',
        '4 από το καθένα, συνολικά 12', ['2 από το καθένα, συνολικά 6', '3 από το καθένα, συνολικά 9', '6 από το καθένα, συνολικά 18'],
        'Ένα ορθογώνιο παραλληλεπίπεδο έχει 3 ομάδες παράλληλων ακμών (μήκος, πλάτος, ύψος), με 4 ακμές σε κάθε ομάδα, συνολικά 12 ακμές.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, 'Το διπλανό σχήμα αποτελείται από 6 ίσα τετράγωνα. Μπορεί να διπλωθεί σε έναν πλήρη κύβο; Γιατί;',
        'Όχι, γιατί στο σχήμα σχηματίζεται τετράγωνο 2×2 που θα επικαλύπτεται',
        ['Ναι, γιατί έχει ακριβώς 6 τετράγωνα', 'Όχι, γιατί λείπει μία έδρα', 'Ναι, μετά το δίπλωμα το 1 και το 6 είναι απέναντι'],
        'Όταν εμφανίζεται διάταξη «2×2 (τετράγωνο τεσσάρων)», «σχήμα Π» ή «5 στη σειρά», κατά το δίπλωμα οι έδρες σίγουρα θα αλληλεπικαλυφθούν και δεν μπορεί να σχηματιστεί κύβος!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Εντοπισμός ψευδούς αναπτύγματος 2×2' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'Σε ένα κανονικό ζάρι το άθροισμα των κουκκίδων στις απέναντι έδρες είναι πάντα 7. Παρατήρησε το διπλανό ανάπτυγμα· ποιος αριθμός πρέπει να μπει στην έδρα με το «?»;',
        '6', ['1', '4', '2'],
        'Το «?» και το «1» στην οριζόντια σειρά απέχουν κατά ένα τετράγωνο, άρα είναι απέναντι έδρες· επομένως «?» = 7 - 1 = 6.',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: 'Συλλογισμός με άθροισμα απέναντι εδρών 7' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, 'Το σχήμα δείχνει το ανάπτυγμα ενός «ανοιχτού» χάρτινου κουτιού σε σχήμα κύβου (σταυρός 5 τετραγώνων). Αφού διπλωθεί, ποια έδρα είναι η «βάση» (χωρίς απέναντι έδρα);',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' απέναντι από ' + ch[4] + '，' + ch[1] + ' απέναντι από ' + ch[3] + ', και στο κέντρο βρίσκεται η έδρα « ' + ch[2] + ' » που δεν έχει απέναντι έδρα· είναι η βάση του ανοιχτού κουτιού!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Εύρεση της μοναδικής βάσης σε ανοιχτό κύβο' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, 'Με ορθογώνια αυτοκόλλητα μήκους ' + tot + ' cm σύρμα αρκεί ακριβώς για να φτιάξουμε τον σκελετό ενός ορθογώνιου παραλληλεπιπέδου. Γνωρίζουμε ότι το μήκος είναι ' + L + ' cm και πλάτος ' + W + ' cm. Πόσα cm είναι το ύψος του;',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        'Μία τριάδα (μήκος + πλάτος + ύψος) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm· ύψος = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm (συχνό λάθος: ξεχνάμε να διαιρέσουμε πρώτα διά 4!).',
        { mode: 'fill', trap: 'Εύρεση ύψους από το σύνολο ακμών παραλληλεπιπέδου (παράλειψη διαίρεσης ÷ 4)' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'Ένα ορθογώνιο κουτί δώρου με μήκος ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + Hh + ' cm δένεται σταυρωτά με κορδέλα (σταυρός στην πάνω και στην κάτω έδρα), και για τον φιόγκο χρειάζονται επιπλέον ' + bow + ' cm. Πόσα cm κορδέλας χρειάζονται συνολικά;',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        'Το σταυρωτό δέσιμο περνά από 2 μήκη, 2 πλάτη και 4 ύψη! Συνολικό μήκος = 2× ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: 'Σταυρωτό δέσιμο κουτιού: το ύψος περνά 4 φορές' });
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
      return H.mkQ(2, 'Παρατήρησε το ανάπτυγμα του κύβου στο σχήμα. Αφού διπλωθεί σε κύβο, ποια έδρα βρίσκεται απέναντι από την « ' + ch[0] + ' »;',
        ch[3], [ch[1], ch[2], ch[5]],
        'Πρώτα ταιριάζουμε τα απέναντι της στήλης: ' + ch[2] + ' απέναντι από ' + ch[4] + ' · πάνω και κάτω πτερύγια: ' + ch[1] + ' απέναντι από ' + ch[5] + ' · το υπόλοιπο ' + ch[0] + ' είναι σίγουρα απέναντι από ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Εύρεση απέναντι εδρών με σχήμα Z' });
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
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Αποσυναρμολογούμε έναν συρμάτινο σκελετό ορθογώνιου παραλληλεπιπέδου με μήκος ' + pack[0] + ' cm και πλάτος ' + pack[1] + ' cm και ύψους ' + pack[2] + ' cm και χρησιμοποιούμε όλο το σύρμα για να φτιάξουμε έναν σκελετό κύβου. Ποιος είναι ο όγκος αυτού του κύβου σε κυβικά εκατοστά;',
        vol + ' κυβικά εκατοστά', [(pack[0] * pack[1] * pack[2]) + ' κυβικά εκατοστά', (tot) + ' κυβικά εκατοστά', (s * s * 6) + ' κυβικά εκατοστά'],
        'Συνολικό μήκος σύρματος = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm· ακμή κύβου = ' + tot + ' ÷ 12 = ' + s + ' cm· όγκος κύβου = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' κυβικά εκατοστά.',
        { mode: 'word', trap: 'Διατήρηση συνολικού μήκους ακμών (όχι όγκου) για εύρεση νέου όγκου' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Στο μάθημα των εικαστικών φτιάχνουμε ένα κλειστό χάρτινο κουτί (ορθογώνιο παραλληλεπίπεδο) με μήκος ' + L + ' cm και πλάτος ' + W + ' cm και ύψους ' + Hh + ' cm (χωρίς να υπολογίζονται οι ενώσεις). Πόσα τετραγωνικά εκατοστά χαρτόνι χρειάζονται τουλάχιστον για το ανάπτυγμα;',
        surf + ' τετραγωνικά εκατοστά', [(L * W + W * Hh + L * Hh) + ' τετραγωνικά εκατοστά', (L * W * Hh) + ' τετραγωνικά εκατοστά', (surf - L * W) + ' τετραγωνικά εκατοστά'],
        'Οι 6 έδρες είναι ίσες ανά ζεύγη: εμβαδόν = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' τετραγωνικά εκατοστά.',
        { mode: 'word', trap: 'Παράλειψη πολλαπλασιασμού × 2 στο εμβαδόν αναπτύγματος παραλληλεπιπέδου' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: 'τριγωνικής βάσης', 4: 'τετράπλευρης βάσης', 5: 'πενταγωνικής βάσης', 6: 'εξαγωνικής βάσης', 7: 'επταγωνικής βάσης', 8: 'οκταγωνικής βάσης', 9: 'εννεαγωνικής βάσης', 10: 'δεκαγωνικής βάσης' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Το στερεό « ' + PRISM_NAMES[n] + ' πρίσμα» πόσες κορυφές έχει συνολικά;',
        (2 * n) + ' μήλα', [(n + 1) + ' μήλα', (3 * n) + ' μήλα', (n + 2) + ' μήλα'],
        'Ένα πρίσμα με βάση n-γωνο έχει n κορυφές στην πάνω και n στην κάτω βάση, άρα 2n = 2 × ' + n + ' = ' + (2 * n) + ' κορυφές.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Το στερεό « ' + PRISM_NAMES[n] + ' πρίσμα» πόσες ακμές έχει συνολικά;',
        (3 * n) + ' πλευρές', [(2 * n) + ' πλευρές', (n + 2) + ' πλευρές', (3 * n + 1) + ' πλευρές'],
        'Ένα πρίσμα με βάση n-γωνο έχει n ακμές πάνω, n κάτω και n παράπλευρες, άρα 3n = 3 × ' + n + ' = ' + (3 * n) + ' ακμές.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Το στερεό « ' + PRISM_NAMES[n] + ' πρίσμα» πόσες έδρες έχει συνολικά;',
        (n + 2) + ' μήλα', [(n + 1) + ' μήλα', (2 * n) + ' μήλα', n + ' μήλα'],
        'Ένα πρίσμα με βάση n-γωνο έχει 2 βάσεις + n παράπλευρες έδρες = ' + n + ' + 2 = ' + (n + 2) + ' έδρες.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Το στερεό « ' + PRISM_NAMES[n] + ' πυραμίδα» πόσες κορυφές έχει συνολικά;',
        (n + 1) + ' μήλα', [(2 * n) + ' μήλα', n + ' μήλα', (n + 2) + ' μήλα'],
        'Μια πυραμίδα με βάση n-γωνο έχει n κορυφές στη βάση + 1 ανώτατη κορυφή = ' + n + ' + 1 = ' + (n + 1) + ' κορυφές.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Το στερεό « ' + PRISM_NAMES[n] + ' πυραμίδα» πόσες ακμές έχει συνολικά;',
        (2 * n) + ' πλευρές', [(3 * n) + ' πλευρές', (n + 1) + ' πλευρές', (2 * n + 1) + ' πλευρές'],
        'Μια πυραμίδα με βάση n-γωνο έχει n ακμές βάσης + n παράπλευρες ακμές = 2 × ' + n + ' = ' + (2 * n) + ' ακμές.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Το στερεό « ' + PRISM_NAMES[n] + ' πυραμίδα» πόσες έδρες έχει συνολικά;',
        (n + 1) + ' μήλα', [(n + 2) + ' μήλα', (2 * n) + ' μήλα', n + ' μήλα'],
        'Μια πυραμίδα με βάση n-γωνο έχει 1 βάση + n τριγωνικές παράπλευρες έδρες = ' + n + ' + 1 = ' + (n + 1) + ' έδρες.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, 'Τι σχήμα έχουν οι «παράπλευρες έδρες» όλων των ορθών πρισμάτων;',
        'Ορθογώνιο (ή τετράγωνο)', ['Τρίγωνο', 'Τραπέζιο', 'Κύκλος'],
        'Όλες οι παράπλευρες έδρες ενός ορθού πρίσματος είναι ορθογώνια παραλληλόγραμμα (ή τετράγωνα σε ειδική περίπτωση), ενώ σε όλες τις πυραμίδες είναι τρίγωνα.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, 'Τι σχήμα έχουν οι «παράπλευρες έδρες» όλων των πυραμίδων;',
        'Τρίγωνο', ['Ορθογώνιο', 'Παραλληλόγραμμο', 'Πεντάγωνο'],
        'Οι παράπλευρες έδρες μιας πυραμίδας συγκλίνουν όλες σε μία κορυφή, άρα κάθε παράπλευρη έδρα είναι τρίγωνο.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'Ένα πρίσμα έχει συνολικά ' + (n + 2) + ' έδρες. Τι είδους πρίσμα είναι;',
        PRISM_NAMES[n] + ' πρίσμα', [PRISM_NAMES[Math.min(10, n + 1)] + ' πρίσμα', PRISM_NAMES[n - 1] + ' πρίσμα', PRISM_NAMES[n] + ' πυραμίδα'],
        'Αριθμός εδρών πρίσματος = n + 2, άρα οι πλευρές της βάσης είναι n = ' + (n + 2) + ' − 2 = ' + n + ', δηλαδή ' + PRISM_NAMES[n] + ' πρίσμα.', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Μια πυραμίδα έχει συνολικά ' + (2 * n) + ' ακμές. Τι είδους πυραμίδα είναι;',
        PRISM_NAMES[n] + ' πυραμίδα', [PRISM_NAMES[Math.min(10, n + 1)] + ' πυραμίδα', PRISM_NAMES[Math.max(3, n - 1)] + ' πυραμίδα', PRISM_NAMES[n] + ' πρίσμα'],
        'Αριθμός ακμών πυραμίδας = 2n, άρα οι πλευρές της βάσης είναι n = ' + (2 * n) + ' ÷ 2 = ' + n + ', δηλαδή ' + PRISM_NAMES[n] + ' πυραμίδα.', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Ένα πρίσμα έχει συνολικά ' + (3 * n) + ' ακμές. Τι πολύγωνο είναι η βάση αυτού του πρίσματος;',
        n + ' -γωνο', [(n + 2) + ' -γωνο', (n - 1) + ' -γωνο', (2 * n) + ' -γωνο'],
        'Αριθμός ακμών πρίσματος = 3n, πλευρές βάσης = ' + (3 * n) + ' ÷ 3 = ' + n + ', δηλαδή ' + n + ' -γωνο.', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Ένα πρίσμα έχει συνολικά ' + (2 * n) + ' κορυφές. Πόσες έδρες έχει συνολικά;',
        (n + 2) + ' μήλα', [(n + 1) + ' μήλα', (2 * n) + ' μήλα', (3 * n) + ' μήλα'],
        'Κορυφές = 2n → n = ' + n + ' · έδρες = n + 2 = ' + (n + 2) + ' μήλα.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, 'Ποιο από τα παρακάτω στερεά έχει «όλες τις έδρες του (μαζί με τη βάση)» τρίγωνα;',
        'τριγωνική πυραμίδα', ['τριγωνικό πρίσμα', 'τετραγωνική πυραμίδα', 'τετραγωνικό πρίσμα'],
        'Η τριγωνική πυραμίδα έχει βάση και 3 παράπλευρες έδρες όλα τρίγωνα (4 τριγωνικές έδρες συνολικά)· η τετράπλευρη πυραμίδα έχει βάση τετράπλευρο και το τριγωνικό πρίσμα έχει παράπλευρες έδρες ορθογώνια.',
        { mode: 'mc', trap: 'Σύγχυση σχήματος εδρών τριγωνικού πρίσματος και τριγωνικής πυραμίδας' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, 'Ποιος από τους παρακάτω αριθμούς «δεν μπορεί» να είναι ο συνολικός αριθμός ακμών ενός πρίσματος;',
        bad + ' πλευρές', ['12 άξονες', '15 ακμές', '18 ακμές'],
        'Ο συνολικός αριθμός ακμών κάθε n-γωνικού πρίσματος είναι 3n, άρα πολλαπλάσιο του 3, ενώ το ' + bad + ' δεν διαιρείται ακριβώς με το 3!',
        { mode: 'mc', trap: 'Οι ακμές πρίσματος είναι πάντα πολλαπλάσιο του 3' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'Ένα στερεό σχήμα έχει ' + v + ' έδρες και ' + v + ' κορυφές (ίσος αριθμός εδρών και κορυφών). Τι στερεό είναι;',
        PRISM_NAMES[v - 1] + ' πυραμίδα', [PRISM_NAMES[v] + ' πυραμίδα', PRISM_NAMES[v - 2] + ' πρίσμα', PRISM_NAMES[v - 1] + ' πρίσμα'],
        'Μόνο στην πυραμίδα ο αριθμός εδρών (n + 1) ισούται με τον αριθμό κορυφών (n + 1)! n = ' + v + ' − 1 = ' + (v - 1) + ', άρα είναι ' + PRISM_NAMES[v - 1] + ' πυραμίδα.',
        { mode: 'mc', trap: 'Στην πυραμίδα οι έδρες ισούνται με τις κορυφές (αφαίρεση 1 δίνει τις πλευρές βάσης)' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? 'πρίσμα' : 'πυραμίδα');
      return H.mkQ(2, 'Στο μάθημα των εικαστικών χρησιμοποιούμε μπαλάκια πλαστελίνης για κορυφές και ξυλάκια για ακμές, για να φτιάξουμε τον σκελετό ενός στερεού « ' + name + ' ». Πόσα μπαλάκια και ξυλάκια χρειάζονται συνολικά;',
        (balls + sticks) + ' τεμάχια', [sticks + ' τεμάχια', balls + ' τεμάχια', (balls + sticks + n) + ' τεμάχια'],
        name + ' Χρειάζονται μπαλάκια (κορυφές) ' + balls + ' + ξυλάκια (ακμές) ' + sticks + ' = ' + (balls + sticks) + ' τεμάχια.',
        { mode: 'fill', trap: 'Σύνολο από μπαλάκια πλαστελίνης και ξυλάκια' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'Οι ακμές ενός πρίσματος είναι κατά ' + n + ' περισσότερες από τις κορυφές του. Πόσες έδρες έχει συνολικά αυτό το πρίσμα;',
        (n + 2) + ' μήλα', [(n + 1) + ' μήλα', (2 * n) + ' μήλα', n + ' μήλα'],
        'Ακμές πρίσματος - κορυφές = 3n - 2n = n, άρα n = ' + n + '(' + PRISM_NAMES[n] + ' πρίσμα), έδρες = ' + n + ' + 2 = ' + (n + 2) + ' !',
        { mode: 'fill', trap: 'Εύρεση πλευρών βάσης από τη διαφορά ακμών-κορυφών και μετά των εδρών' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, 'Ένα ' + PRISM_NAMES[n] + ' πρίσμα και μια ' + PRISM_NAMES[n] + ' πυραμίδα πόσες ακμές διαφορά έχουν στον «συνολικό αριθμό ακμών» τους;',
        n + ' πλευρές', [(n + 1) + ' πλευρές', (2 * n) + ' πλευρές', (n - 1) + ' πλευρές'],
        PRISM_NAMES[n] + ' πρίσμα έχει ' + (3 * n) + ' ακμές, ' + PRISM_NAMES[n] + ' πυραμίδα έχει ' + (2 * n) + ' ακμές, διαφορά ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' πόδια.',
        { mode: 'fill', trap: 'Σύγχυση τύπων ακμών πρίσματος και πυραμίδας' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Το άθροισμα κορυφών, ακμών και εδρών ενός πρίσματος είναι ' + tot + '. Τι είδους πρίσμα είναι αυτό; Πόσες ακμές έχει συνολικά;',
        PRISM_NAMES[n] + ' πρίσμα, ' + (3 * n) + ' ακμές',
        [PRISM_NAMES[n + 1] + ' πρίσμα, ' + (3 * (n + 1)) + ' ακμές', PRISM_NAMES[n - 1] + ' πρίσμα, ' + (3 * (n - 1)) + ' ακμές', PRISM_NAMES[n] + ' πυραμίδα, ' + (2 * n) + ' ακμές'],
        'Κορυφές + ακμές + έδρες πρίσματος = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' πρίσμα), ακμές = 3 × ' + n + ' = ' + (3 * n) + ' πόδια.',
        { mode: 'word', trap: 'Εύρεση πρίσματος με το 6n + 2' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Τοποθετούμε τη βάση μιας ' + PRISM_NAMES[n] + ' πυραμίδας ακριβώς πάνω στην επάνω βάση ενός ίσου ' + PRISM_NAMES[n] + ' πρίσματος, σχηματίζοντας έναν πύργο. Πόσες εξωτερικές έδρες και πόσες ακμές έχει συνολικά αυτός ο πύργος;',
        faces + ' έδρες, ' + edges + ' ακμές',
        [(2 * n + 3) + ' έδρες, ' + (5 * n) + ' ακμές', (2 * n + 1) + ' έδρες, ' + (5 * n) + ' ακμές', (2 * n + 2) + ' έδρες, ' + edges + ' ακμές'],
        'Μετά την ένωση κρύβονται 2 εφαπτόμενες έδρες: έδρες = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' · οι ' + n + ' κοινές ακμές βάσης μετριούνται μία φορά: ακμές = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' πόδια.',
        { mode: 'word', trap: 'Στην ένωση στερεών αφαιρούμε τις κρυμμένες έδρες και τις κοινές ακμές' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['βόρεια', 'βορειοανατολικά', 'ανατολικά', 'νοτιοανατολικά', 'νότια', 'νοτιοδυτικά', 'δυτικά', 'βορειοδυτικά'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' Κοιτούσε αρχικά προς « ' + DIRS8[start] + ' ». Αφού έστριψε 90° δεξιόστροφα, προς ποια κατεύθυνση κοιτάζει τώρα;',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        'Κάθε διάστημα στις 8 κατευθύνσεις είναι 45°, άρα 90° δεξιόστροφα είναι 2 βήματα: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' Κοιτούσε αρχικά προς « ' + DIRS8[start] + ' ». Αφού έστριψε 90° αριστερόστροφα, προς ποια κατεύθυνση κοιτάζει τώρα;',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        '90° αριστερόστροφα είναι 2 βήματα αντίστροφα: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' Κοιτούσε αρχικά προς « ' + DIRS8[start] + ' ». Αφού έστριψε 45° δεξιόστροφα, προς ποια κατεύθυνση κοιτάζει τώρα;',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        'Κάθε στροφή 45° ισούται με 1 βήμα· από ' + DIRS8[start] + ' δεξιόστροφα κατά 1 βήμα είναι ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' Κοιτούσε αρχικά προς « ' + DIRS8[start] + ' ». Αφού έστριψε 45° αριστερόστροφα, προς ποια κατεύθυνση κοιτάζει τώρα;',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '45° αριστερόστροφα είναι 1 βήμα αντίστροφα: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' Κοιτούσε αρχικά προς « ' + DIRS8[start] + ' ». Αφού έστριψε 135° δεξιόστροφα, προς ποια κατεύθυνση κοιτάζει τώρα;',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3 βήματα· από ' + DIRS8[start] + ' μετρώντας 3 βήματα δεξιόστροφα φτάνουμε: ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' Κοιτούσε αρχικά προς « ' + DIRS8[start] + ' ». Αφού έστριψε 135° αριστερόστροφα, προς ποια κατεύθυνση κοιτάζει τώρα;',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° ισούται με 3 βήματα· από ' + DIRS8[start] + ' μετρώντας 3 βήματα αριστερόστροφα φτάνουμε: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, 'Η βελόνα της πυξίδας έδειχνε αρχικά προς « ' + DIRS8[start] + ' », αν στρίψει κατά 180° (μισή στροφή), προς ποια κατεύθυνση θα δείχνει;',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        'Στροφή 180° σημαίνει 4 θέσεις, άρα δείχνει ακριβώς στην αντίθετη κατεύθυνση: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, 'Ποια κατεύθυνση είναι ακριβώς αντίθετη από « ' + DIRS8[start] + ' » ποια είναι η εντελώς αντίθετη κατεύθυνση;',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        'Η Ανατολή είναι απέναντι από τη Δύση και ο Νότος από τον Βορρά, άρα ' + DIRS8[start] + ' έχει αντίθετη κατεύθυνση ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + ' Κοιτάζει προς « ' + DIRS8[start] + ' », αφού στρίψει 3 ορθές γωνίες (270°) δεξιόστροφα, προς ποια κατεύθυνση κοιτάζει τώρα;',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        'Στροφή 270° δεξιόστροφα (6 θέσεις) ισοδυναμεί με στροφή 90° αριστερόστροφα (2 θέσεις), άρα κοιτάζει προς ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, 'Ξεκινώντας από το « ' + DIRS8[start] + ' » δεξιόστροφα μέχρι « ' + DIRS8[end] + ' », πόσες μοίρες έστριψε συνολικά;',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        'Από ' + DIRS8[start] + ' Μετρώντας δεξιόστροφα μέχρι ' + DIRS8[end] + ' περνάμε από ' + steps + ' τετράγωνα: ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + ' Κοιτάζει προς « ' + DIRS8[start] + ' » και ακούει την εντολή «στρίψε ' + (right ? 'δεξιά' : 'αριστερά') + ' » (στροφή 90°). Προς ποια κατεύθυνση κοιτάζει τώρα;',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        'Στροφή δεξιά = 90° δεξιόστροφα· στροφή αριστερά = 90° αριστερόστροφα, άρα στρέφεται προς ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'Ένα ρομπότ κοιτάζει αρχικά προς « ' + DIRS8[start] + ' ». Αφού στρίψει 225° δεξιόστροφα, προς ποια κατεύθυνση κοιτάζει τώρα;',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5 θέσεις· από ' + DIRS8[start] + ' μετρώντας 5 θέσεις δεξιόστροφα φτάνουμε προς ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, 'Στον χάρτη, ' + pl[0] + ' Ανάμεσα σε ' + pl[1] + ' βρίσκεται « ' + DIRS8[d] + ' ». Τότε, ' + pl[1] + ' Ανάμεσα σε ' + pl[0] + ' σε ποια κατεύθυνση βρίσκεται;',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        'αν το σημείο παρατήρησης αλλάξει από « ' + pl[1] + ' » σε « ' + pl[0] + ' », η κατεύθυνση γίνεται ακριβώς αντίθετη: ' + DIRS8[d] + ' έχει αντίθετο το ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: 'Ανταλλαγή σημείου αναφοράς: αντίστροφη κατεύθυνση' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' έστριψε δεξιόστροφα κατά ' + deg + ' ° και τώρα κοιτάζει προς « ' + DIRS8[end] + ' ». Προς ποια κατεύθυνση κοιτούσε «αρχικά»;',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'Για να βρούμε την αρχική κατεύθυνση «γυρίζουμε αντίστροφα»: από ' + DIRS8[end] + ' στρίβουμε αριστερόστροφα ' + deg + '°(' + steps + ' θέσεις), και επιστρέφουμε προς ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: 'Εύρεση αρχικής κατεύθυνσης (λάθος στροφή προς την ίδια φορά)' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' Κοιτούσε αρχικά προς « ' + DIRS8[start] + ' », πρώτα στρίβει δεξιόστροφα ' + (s1 * 45) + ' ° και έπειτα αριστερόστροφα ' + (s2 * 45) + ' °. Προς ποια κατεύθυνση κοιτάζει τελικά;',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        'Καθαρή στροφή = δεξιόστροφα ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = δεξιόστροφα ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' θέσεις), καταλήγοντας προς ' + DIRS8[end] + '。',
        { mode: 'mc', trap: 'Πρόσθεση αντί για αφαίρεση αντίθετων στροφών' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['δεξιά', 'νότια', 'βόρεια', 'δυτικά', 'ανατολικά'],
        ['κάτω', 'δυτικά', 'ανατολικά', 'νότια', 'βόρεια']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === 'δεξιά'
        ? 'Σε έναν ειδικό χάρτη, ο «Βορράς» δείχνει προς τα 【δεξιά】 του χαρτιού. Ποια κατεύθυνση αντιστοιχεί στο 【κάτω】 μέρος του χαρτιού;'
        : 'Σε έναν ειδικό χάρτη, ο «Βορράς» δείχνει προς τα 【κάτω】 του χαρτιού. Ποια κατεύθυνση αντιστοιχεί στα 【δεξιά】 του χαρτιού;';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        'Με τη δεξιόστροφη σειρά «Βορράς→Ανατολή→Νότος→Δύση»: αν ο Βορράς είναι δεξιά, τότε η Ανατολή είναι κάτω, ο Νότος αριστερά… Έλεγξε προσεκτικά!',
        { mode: 'mc', trap: 'Προσδιορισμός κατεύθυνσης σε χάρτη με μη τυπικό προσανατολισμό' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, 'Ο ανεμοδείκτης έδειχνε αρχικά προς « ' + DIRS8[start] + ' ». Αφού έστριψε αριστερόστροφα κατά ' + deg + ' °, προς ποια κατεύθυνση δείχνει τώρα;',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'στρίβουμε αριστερόστροφα ' + deg + '°(' + steps + ' θέσεις) = δεξιόστροφα ' + (360 - deg) + '°(' + (8 - steps) + ' θέσεις), δείχνει προς ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: 'Μεγάλη αριστερόστροφη στροφή' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, 'Για να στρίψει κανείς από « ' + DIRS8[start] + ' » προς « ' + DIRS8[end] + ' », ποιος είναι ο τρόπος με τις «λιγότερες» μοίρες;',
        'στρίβουμε αριστερόστροφα ' + deg + '°', ['Δεξιόστροφα ' + deg + '°', 'Δεξιόστροφα ' + (360 - deg) + '°', 'στρίβουμε αριστερόστροφα ' + (360 - deg) + '°'],
        'Από ' + DIRS8[start] + ' Αριστερόστροφα χρειάζονται μόνο ' + Math.abs(steps) + ' θέσεις (' + deg + ' °), λιγότερο από τις ' + (360 - deg) + ' ° δεξιόστροφα!',
        { mode: 'mc', trap: 'Επιλογή της μικρότερης γωνίας αντί της μεγαλύτερης δεξιόστροφης' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(Πρόβλημα) Ο Γιώργος ξεκινά από ' + pl[0] + ', πηγαίνει πρώτα προς « ' + DIRS8[d1] + ' » μέχρι ' + pl[1] + ' και έπειτα προς « ' + DIRS8[d2] + ' » μέχρι ' + pl[2] + '. Αν επιστρέψει από τον ίδιο δρόμο, από ' + pl[2] + ' πίσω προς ' + pl[0] + ', προς ποια κατεύθυνση πρέπει να πάει πρώτα μέχρι ' + pl[1] + ' και προς ποια έπειτα για να επιστρέψει προς ' + pl[0] + '?',
        'Πρώτα ' + DIRS8[r2] + ', και μετά ' + DIRS8[r1],
        ['Πρώτα ' + DIRS8[r1] + ', και μετά ' + DIRS8[r2], 'Πρώτα ' + DIRS8[d2] + ', και μετά ' + DIRS8[d1], 'Πρώτα ' + DIRS8[d1] + ', και μετά ' + DIRS8[d2]],
        'Κατά την επιστροφή από τον ίδιο δρόμο, όχι μόνο αντιστρέφεται κάθε κατεύθυνση, αλλά αντιστρέφεται και η σειρά των κινήσεων: ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), και έπειτα ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: 'Διαδρομή επιστροφής: αντίθετη κατεύθυνση και αντίστροφη σειρά' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['2 τετράγωνα βόρεια και έπειτα 2 τετράγωνα ανατολικά', 'βορειοανατολικά', 'βορειοδυτικά', 'νοτιοανατολικά', 'νοτιοδυτικά'],
        ['3 τετράγωνα νότια και έπειτα 3 τετράγωνα δυτικά', 'νοτιοδυτικά', 'νοτιοανατολικά', 'βορειοδυτικά', 'βορειοανατολικά'],
        ['2 τετράγωνα βόρεια και έπειτα 2 τετράγωνα δυτικά', 'βορειοδυτικά', 'βορειοανατολικά', 'νοτιοδυτικά', 'νοτιοανατολικά'],
        ['2 τετράγωνα νότια και έπειτα 2 τετράγωνα ανατολικά', 'νοτιοανατολικά', 'νοτιοδυτικά', 'βορειοανατολικά', 'βορειοδυτικά']
      ]);
      return H.mkQ(3, '(Πρόβλημα) Σε χαρτί με τετραγωνάκια, ' + name + ' ξεκινά από την αφετηρία O, κινείται ' + pack[0] + ' και φτάνει στο τέρμα P. Προς ποια κατεύθυνση βρίσκεται το P σε σχέση με το O; (Γράψε την κατεύθυνση από το O προς το P)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Τα βήματα βόρεια/νότια και ανατολικά/δυτικά είναι ίσα, άρα σχηματίζουν διαγώνια κατεύθυνση 45°: το P βρίσκεται από το O προς ' + pack[1] + '。',
        { mode: 'mc', trap: 'Διάκριση μεταξύ «κατεύθυνσης του P από το O» και «του O από το P»' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['δεξιά', 'κάτω', 'ανατολικά', 'νότια', 'δυτικά', 'βόρεια'],
      ['δεξιά', 'αριστερά', 'νότια', 'ανατολικά', 'δυτικά', 'βόρεια'],
      ['κάτω', 'δεξιά', 'δυτικά', 'ανατολικά', 'νότια', 'βόρεια'],
      ['αριστερά', 'πάνω', 'ανατολικά', 'δυτικά', 'νότια', 'βόρεια']
    ]);
    return H.mkQ(2, 'Σε έναν περιστραμμένο χάρτη, το βέλος δείχνει τον «Βορρά» προς τα 【 ' + pack[0] + ' 】 του χαρτιού. Με τη δεξιόστροφη σειρά «Βορράς→Ανατολή→Νότος→Δύση», το 【 ' + pack[1] + ' 】 του χαρτιού ποια κατεύθυνση δείχνει;',
      pack[2], [pack[3], pack[4], pack[5]],
      'Αντιστοιχίζουμε την πυξίδα δεξιόστροφα (Βορράς→Ανατολή→Νότος→Δύση): όταν ο Βορράς δείχνει προς ' + pack[0] + ', ' + pack[1] + ' είναι οπωσδήποτε ' + pack[2] + '!',
      { mode: 'mc', trap: 'Δεξιόστροφη αντιστοίχιση σε χάρτη με μη τυπικό προσανατολισμό' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['χορωδία', 'ομάδα μπάσκετ', 'τμήμα προγραμματισμού', 'τμήμα ζωγραφικής', 'ομάδα στίβου', 'ομάδα κολύμβησης'], 3);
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
    var svg = H.SVG5.compBar(cats, 'Αγόρια', v1, 'Κορίτσια', v2, 50, 10, 'Αριθμός ατόμων');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Σύμφωνα με το σύνθετο ραβδόγραμμα, για τη δραστηριότητα « ' + d.cats[idx] + ' », πόσα είναι τα αγόρια;',
        d.v1[idx] + ' άτομα', [d.v2[idx] + ' άτομα', (d.v1[idx] + d.v2[idx]) + ' άτομα', (d.v1[idx] + 5) + ' άτομα'],
        'Στο υπόμνημα, η μπλε στήλη δείχνει τα αγόρια· ' + d.cats[idx] + ' το ύψος της μπλε στήλης δείχνει ' + d.v1[idx] + ' άτομα.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Σύμφωνα με το σύνθετο ραβδόγραμμα, για τη δραστηριότητα « ' + d.cats[idx] + ' », πόσα είναι τα κορίτσια;',
        d.v2[idx] + ' άτομα', [d.v1[idx] + ' άτομα', (d.v1[idx] + d.v2[idx]) + ' άτομα', (d.v2[idx] + 5) + ' άτομα'],
        'Στο υπόμνημα, η κόκκινη στήλη δείχνει τα κορίτσια· ' + d.cats[idx] + ' το ύψος της κόκκινης στήλης δείχνει ' + d.v2[idx] + ' άτομα.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, 'Σύμφωνα με το σύνθετο ραβδόγραμμα, για τη δραστηριότητα « ' + d.cats[idx] + ' », πόσα είναι τα αγόρια και τα κορίτσια μαζί;',
        sum + ' άτομα', [Math.abs(d.v1[idx] - d.v2[idx]) + ' άτομα', d.v1[idx] + ' άτομα', (sum + 10) + ' άτομα'],
        d.cats[idx] + ' Σύνολο = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' άτομα.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, 'Σύμφωνα με το σύνθετο ραβδόγραμμα, στη δραστηριότητα « ' + d.cats[idx] + ' », ποια είναι η διαφορά ανάμεσα στον αριθμό των αγοριών και των κοριτσιών;',
        diff + ' άτομα', [(d.v1[idx] + d.v2[idx]) + ' άτομα', (diff + 5) + ' άτομα', Math.max(d.v1[idx], d.v2[idx]) + ' άτομα'],
        'Διαφορά = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' άτομα.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Σύμφωνα με το διάγραμμα, πόσα είναι συνολικά τα 【αγόρια】 στις τρεις ομάδες;',
        s1 + ' άτομα', [s2 + ' άτομα', (s1 + s2) + ' άτομα', (s1 + 10) + ' άτομα'],
        'Σύνολο αγοριών στις τρεις ομάδες = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' άτομα.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Σύμφωνα με το διάγραμμα, πόσα είναι συνολικά τα 【κορίτσια】 στις τρεις ομάδες;',
        s2 + ' άτομα', [s1 + ' άτομα', (s1 + s2) + ' άτομα', (s2 + 10) + ' άτομα'],
        'Σύνολο κοριτσιών στις τρεις ομάδες = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' άτομα.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['Δευτέρα', 'Τρίτη', 'Τετάρτη'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, 'Παρατηρώντας το σύνθετο ραβδόγραμμα, πόσους δανεισμούς βιβλίων αντιπροσωπεύει κάθε «1 μεγάλη υποδιαίρεση» στον κατακόρυφο άξονα;',
        step + ' βιβλία', [(step * 2) + ' βιβλία', (step / 2) + ' βιβλία', (step * 5) + ' βιβλία'],
        'Στον κατακόρυφο άξονα η διαδοχική τιμή από το 0 πηγαίνει στο ' + step + ', άρα κάθε μεγάλη υποδιαίρεση αντιστοιχεί σε ' + step + ' βιβλία.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Κινέζικα βιβλία', v1, 'Αγγλικά βιβλία', v2, step * 5, step, 'Αριθμός βιβλίων') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, 'Σύμφωνα με το διάγραμμα, ποια ομάδα έχει τα περισσότερα 【αγόρια】;',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], 'Και οι τρεις έχουν τον ίδιο αριθμό'],
        'Συγκρίνοντας τις τρεις μπλε στήλες, η ψηλότερη είναι ' + cats[bestIdx] + ' (45 μαθητές).',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Αγόρια', vals, 'Κορίτσια', v2, 50, 10, 'Αριθμός ατόμων') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, 'Σύμφωνα με το διάγραμμα, ποια ομάδα έχει το μεγαλύτερο 【συνολικό πλήθος】;',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Και οι τρεις έχουν τον ίδιο αριθμό'],
        c2[bestIdx] + ' Συνολικά είναι ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75 μαθητές, οι περισσότεροι από τις τρεις ομάδες.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Αγόρια', a2, 'Κορίτσια', b2, 50, 10, 'Αριθμός ατόμων') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, 'Σύμφωνα με το διάγραμμα, τα αγόρια (' + cats[0] + ') είναι περισσότερα από τα αγόρια (' + cats[1] + ') κατά πόσα;',
        '20 άτομα', ['15 άτομα', '10 μαθητές', '70 άτομα'],
        cats[0] + ' Αγόρια 45 − ' + cats[1] + ' αγόρια 25 = 20 άτομα.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Αγόρια', v1, 'Κορίτσια', v2, 50, 10, 'Αριθμός ατόμων') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, 'Σύμφωνα με το διάγραμμα, πόσες συμμετοχές αγοριών και κοριτσιών υπάρχουν 【συνολικά】 στις τρεις ομάδες;',
        tot + ' συμμετοχές', [s1 + ' συμμετοχές', (tot - s1) + ' συμμετοχές', (tot + 10) + ' συμμετοχές'],
        'Αγόρια συνολικά ' + s1 + ' + κορίτσια συνολικά ' + (tot - s1) + ' = ' + tot + ' συμμετοχές.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'Στη στατιστική, ποιο είναι το κύριο πλεονέκτημα του «σύνθετου ραβδογράμματος» (με διπλές στήλες) σε σύγκριση με το απλό ραβδόγραμμα;',
        'Επιτρέπει τη σύγκριση δύο σχετικών συνόλων δεδομένων δίπλα-δίπλα στην ίδια κατηγορία',
        ['Μπορεί να δείξει τη συνεχή μεταβολή της θερμοκρασίας μέσα σε μία ημέρα', 'Μπορεί να δείξει με ακρίβεια την επίκεντρη γωνία κάθε μέρους ως προς το σύνολο', 'Δεν χρειάζεται να σχεδιαστεί κλίμακα στον κατακόρυφο άξονα'],
        'Το σύνθετο ραβδόγραμμα είναι κατάλληλο για σύγκριση δύο συνόλων δεδομένων δίπλα-δίπλα (π.χ. αγόρια και κορίτσια, 1ο και 2ο εξάμηνο)· για συνεχή μεταβολή χρησιμοποιούμε γραμμικό διάγραμμα και για ποσοστά κυκλικό διάγραμμα.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, 'Σύμφωνα με το διάγραμμα, ποια ομάδα έχει τη 【μεγαλύτερη διαφορά】 ανάμεσα σε αγόρια και κορίτσια;',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Και οι τρεις ομάδες έχουν την ίδια διαφορά'],
        c2[bestIdx] + ' Αγόρια 45, κορίτσια 20, διαφορά 25 άτομα — η μεγαλύτερη διαφορά από τις τρεις ομάδες (μην κοιτάς μόνο την ψηλότερη στήλη!).',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Αγόρια', a2, 'Κορίτσια', b2, 50, 10, 'Αριθμός ατόμων'), trap: 'Σύγχυση της μεγαλύτερης διαφοράς με το μεγαλύτερο σύνολο' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, 'Σύμφωνα με το διάγραμμα, σε ποια ομάδα ο αριθμός αγοριών και κοριτσιών είναι 【πιο κοντά】;',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Δεν υπάρχει διαφορά'],
        c2[bestIdx] + ' Αγόρια και κορίτσια διαφέρουν μόνο 35 − 30 = 5 άτομα· οι δύο στήλες έχουν το πιο κοντινό ύψος.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Αγόρια', a2, 'Κορίτσια', b2, 50, 10, 'Αριθμός ατόμων'), trap: 'Πιο κοντά σημαίνει ελάχιστη διαφορά ύψους' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['Τμήμα 4A', 'Τμήμα 4B', 'Τμήμα 4C'], ['Τμήμα 5A', 'Τμήμα 5B', 'Τμήμα 5C'], ['Ομάδα Α', 'Ομάδα Β', 'Ομάδα Γ']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, 'Σύμφωνα με το διάγραμμα, κατά πόσα άτομα είναι περισσότερο το 【σύνολο των αγοριών】 από το 【σύνολο των κοριτσιών】 στις τρεις ομάδες;',
        diff + ' άτομα', [(diff - 5) + ' άτομα', (diff + 10) + ' άτομα', (s1 + s2) + ' άτομα'],
        'Αγόρια συνολικά ' + v1.join('+') + ' = ' + s1 + ' άτομα· κορίτσια συνολικά ' + v2.join('+') + ' = ' + s2 + ' άτομα· περισσότερα κατά ' + s1 + ' − ' + s2 + ' = ' + diff + ' άτομα.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, 'Αγόρια', v1, 'Κορίτσια', v2, 50, 10, 'Αριθμός ατόμων'), trap: 'Αφαίρεση μόνο μίας ομάδας από το σύνολο' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['μήλο', 'πορτοκάλι', 'Αχλάδι'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['μήλο', 'Μάνγκο', 'Καρπούζι'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['Σταφύλι', 'πορτοκάλι', 'Φράουλα'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, 'Το διπλανό διπλό ραβδόγραμμα δείχνει τις πρωινές και απογευματινές πωλήσεις ενός μανάβικου. Οι συνολικές πωλήσεις όλης της ημέρας για το « ' + set[0][idx] + ' » τι κλάσμα των συνολικών πωλήσεων όλης της ημέρας των τριών φρούτων αποτελούν; (Ανάγωγο κλάσμα)',
        set[4], set[5],
        'Όλη μέρα ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' τεμ.· σύνολο = ' + tot + ' τεμ.· αντιστοιχεί σε ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], 'Πρωί', set[1], 'Απόγευμα', set[2], 40, 10, 'Τεμάχια'), trap: 'Λήθη πρόσθεσης πρωινού και απογεύματος πριν την απλοποίηση' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['Ιανουάριος', 'Φεβρουάριος', 'Μάρτιος'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, 'Το διπλανό γράφημα δείχνει τις πωλήσεις τετραδίων (προς ' + p1 + ' ευρώ το ένα) και φακέλων (προς ' + p2 + ' ευρώ ο ένας) ενός βιβλιοπωλείου από τον Ιανουάριο έως τον Μάρτιο. Τον ' + cats[mIdx] + ', πόσα ευρώ εισπράχθηκαν συνολικά από τα δύο είδη γραφικής ύλης;',
        rev + ' ευρώ', [((v1[mIdx] + v2[mIdx]) * p1) + ' ευρώ', ((v1[mIdx] + v2[mIdx]) * p2) + ' ευρώ', (rev + 50) + ' ευρώ'],
        cats[mIdx] + ' Τετράδια ' + v1[mIdx] + ' τεμ. × ' + p1 + ' € = ' + (v1[mIdx] * p1) + ' €· φάκελοι ' + v2[mIdx] + ' τεμ. × ' + p2 + ' € = ' + (v2[mIdx] * p2) + ' €· σύνολο ' + rev + ' € (προσοχή στις διαφορετικές τιμές μονάδας!).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Τετράδια', v1, 'ντοσιέ', v2, 40, 10, 'Ποσότητα'), trap: 'Διαφορετικές τιμές μονάδας στις δύο στήλες· δεν προσθέτουμε πριν πολλαπλασιάσουμε' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['Όμιλος Μαθηματικών', 'Όμιλος Φυσικών Επιστημών', 'Όμιλος Καλλιτεχνικών', 'Όμιλος Μουσικής', 'Όμιλος Θεάτρου'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, 'Σύμφωνα με το διπλανό γράφημα, σε πόσους ομίλους [τα κορίτσια είναι περισσότερα από τα αγόρια]; Πόσα είναι συνολικά τα κορίτσια σε αυτούς τους ομίλους;',
        '2 όμιλοι, σύνολο ' + sumF + ' άτομα', ['1 όμιλος, σύνολο ' + c + ' άτομα', '2 όμιλοι, σύνολο ' + (a + b + c) + ' άτομα', '3 όμιλοι, σύνολο ' + (a + b + c) + ' άτομα'],
        'Οι όμιλοι όπου τα κορίτσια είναι περισσότερα από τα αγόρια είναι: ' + cats[1] + '(' + b + '＞' + v1[1] + ') και ' + cats[2] + '(' + c + '＞' + v1[2] + '), σύνολο 2 όμιλοι· κορίτσια μαζί ' + b + ' + ' + c + ' = ' + sumF + ' άτομα.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Αγόρια', v1, 'Κορίτσια', v2, 50, 10, 'Αριθμός ατόμων'), trap: 'Επιλογή με συνθήκη και πρόσθεση μόνο των ομίλων που την πληρούν' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['1ο τρίμηνο', '2ο τρίμηνο', '3ο τρίμηνο'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Το διπλανό γράφημα δείχνει τις πωλήσεις ποδηλάτων των καταστημάτων Α και Β στα τρία πρώτα τρίμηνα. Πόσα ποδήλατα περισσότερα πούλησε κατά μέσο όρο ανά τρίμηνο το κατάστημα Β από το κατάστημα Α;',
        dAvg + ' ταξί', [(dAvg * 3) + ' ταξί', (dAvg * 2) + ' ταξί', (baseA + dAvg) + ' ταξί'],
        'Συνολικές πωλήσεις καταστήματος Α = ' + v1.join('+') + ' = ' + s1 + ' ποδήλατα, μέσος όρος ' + baseA + ' ποδήλατα· συνολικές πωλήσεις καταστήματος Β = ' + v2.join('+') + ' = ' + s2 + ' ποδήλατα, μέσος όρος ' + (baseA + dAvg) + ' ποδήλατα· διαφορά = ' + dAvg + ' λεωφορεία.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Κατάστημα Α', v1, 'Κατάστημα Β', v2, 50, 10, 'Πωλήσεις (ποδήλατα)'), trap: 'Λήθη διαίρεσης με τα 3 τρίμηνα και λανθασμένη απάντηση με τη συνολική διαφορά ' + (dAvg * 3) + ' ταξί' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(Πρόβλημα με παράσταση) Το διπλανό γράφημα δείχνει τον αριθμό αγοριών και κοριτσιών των τριών μεγαλύτερων τάξεων που συμμετέχουν στην ημέρα αθλητισμού. Το σχολείο υπολογίζει ότι μαζί με την Γ\' Δημοτικού, όλα τα αγόρια είναι συνολικά ' + target + ' συμμετέχοντες. Πόσα αγόρια από την Γ\' Δημοτικού συμμετέχουν; (Προσοχή: μην προσθέσετε κατά λάθος τα κορίτσια!)',
        need + ' μαθητές', [Math.abs(target - s2) + ' μαθητές', (need + 10) + ' μαθητές', (need + 5) + ' μαθητές'],
        'Αγόρια μεγαλύτερων τάξεων συνολικά = ' + v1.join(' + ') + ' = ' + s1 + ' μαθητές· αγόρια Γ\' Δημοτικού = ' + target + ' − ' + s1 + ' = ' + need + ' μαθητές.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Αγόρια', v1, 'Κορίτσια', v2, 50, 10, 'Αριθμός ατόμων'), trap: 'Το γράφημα περιέχει παραπλανητικά δεδομένα για τα κορίτσια' });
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
  B["P5"] = B["P5"] || {};
  var ADDON = {"MATH-P5-01-LARGENUM":[[1,"Γράψτε τον αριθμό «600 741 000» ολογράφως: ______","εξακόσια εκατομμύρια επτακόσιες σαράντα μία χιλιάδες",[],"Χωρίστε τα ψηφία σε τριάδες από τα δεξιά: 600 | 741 | 000 -> εξακόσια εκατομμύρια επτακόσιες σαράντα μία χιλιάδες (τα μηδενικά στο τέλος δεν διαβάζονται). | Οδηγία βαθμολόγησης: 0 μονάδες αν παραλειφθεί οποιαδήποτε λέξη αξίας θέσης ή αν προστεθούν λανθασμένα τα μηδενικά στο τέλος.","fill","Ανάγνωση πολυψήφιων αριθμών με πολλά μηδενικά μεταξύ εκατομμυρίων και χιλιάδων",null],[1,"Γράψτε τον αριθμό «τετρακόσια εκατομμύρια είκοσι οκτώ χιλιάδες τριακόσια» με αραβικά ψηφία: ______","400 028 300 (ή 400028300)",[],"Τάξη εκατομμυρίων: 400, τάξη χιλιάδων: 028, τάξη μονάδων: 300, συνδυάζονται ως 400 028 300. | Οδηγία βαθμολόγησης: 0 μονάδες αν παραλειφθεί οποιοδήποτε μηδέν που κρατά τη θέση.","fill","Μετατροπή αριθμού από λέξεις σε αραβικά ψηφία με μηδενικά θέσης",null],[1,"Γράψτε τον αριθμό «είκοσι εκατομμύρια εξήντα επτά χιλιάδες τέσσερα» με αραβικά ψηφία: ______","20 067 004 (ή 20067004)",[],"Τάξη εκατομμυρίων: 20, τάξη χιλιάδων: 067, τάξη μονάδων: 004, γράφεται ως 20 067 004. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή γραφή του αριθμού.","fill","Εσωτερικά μηδενικά τόσο στις χιλιάδες όσο και στις μονάδες",null],[1,"Ποιος από τους παρακάτω αριθμούς έχει το 4 στη θέση των δεκάδων εκατομμυρίων και το 3 στη θέση των δεκάδων χιλιάδων;","45 039 000",["4 930 000","38 740 000","4 238 000"],"Ο 45 039 000 είναι 8-ψήφιος αριθμός με το 4 στις δεκάδες εκατομμυρίων, το 5 στα εκατομμύρια, το 0 στις εκατοντάδες χιλιάδων και το 3 στις δεκάδες χιλιάδων. Οι αριθμοί 4 930 000 και 4 238 000 είναι μόνο 7-ψήφιοι (η μεγαλύτερη θέση είναι τα εκατομμύρια). | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 45 039 000.","mc","Διπλός έλεγχος αξίας θέσης στις δεκάδες εκατομμυρίων και δεκάδες χιλιάδων",null],[1,"(a) Στρογγυλοποιήστε το 84 783 324 στο πλησιέστερο εκατομμύριο: ______· (b) Στρογγυλοποιήστε το 217 763 στην πλησιέστερη δεκάδα χιλιάδων: ______.","(a) 85 000 000; (b) 220 000",[],"(a) Το ψηφίο των εκατοντάδων χιλιάδων είναι 7 >= 5, άρα στρογγυλοποιείται προς τα πάνω σε 85 000 000· (b) Το ψηφίο των χιλιάδων είναι 7 >= 5, άρα στρογγυλοποιείται προς τα πάνω σε 220 000. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό· μην παραλείπετε τα μηδενικά στο τέλος.","fill","Στρογγυλοποίηση πολυψήφιων αριθμών στην πλησιέστερη δεκάδα χιλιάδων και εκατομμύριο",null],[1,"Συμπληρώστε τα κενά σύμφωνα με το μοτίβο (πρέπει να είναι όλα σωστά για να βαθμολογηθεί): 388 000 -> 389 000 -> ______ -> ______ -> 392 000","390 000, 391 000",[],"Μετρήστε ανά 1000 κάθε φορά, κάνοντας αναγωγή από τις χιλιάδες στις δεκάδες χιλιάδων από το 389 000 στο 390 000 και 391 000. | Οδηγία βαθμολόγησης: Πρέπει να είναι όλες οι απαντήσεις σωστές για να δοθεί μονάδα.","fill","Μέτρηση ανά 1000 με αλλαγή δεκάδας χιλιάδων",null],[1,"Γράψτε τον «μικρότερο 7-ψήφιο περιττό αριθμό» ολογράφως: ______","ένα εκατομμύριο ένα",[],"Ο μικρότερος 7-ψήφιος αριθμός είναι 1 000 000 (άρτιος)· προσθέτοντας 1 προκύπτει ο μικρότερος 7-ψήφιος περιττός αριθμός 1 000 001, που διαβάζεται «ένα εκατομμύριο ένα». | Οδηγία βαθμολόγησης: 0 μονάδες για την απάντηση «ένα εκατομμύριο» (άρτιος).","fill","Γραφή του μικρότερου 7-ψήφιου περιττού αριθμού ολογράφως",null],[2,"Επιλέξτε 7 κάρτες από τις παρακάτω 8 κάρτες αριθμών «5, 8, 4, 7, 1, 3, 2, 9» για να σχηματίσετε τον μεγαλύτερο 7-ψήφιο περιττό αριθμό: ______","9 875 431",[],"Για να μεγιστοποιήσετε τον 7-ψήφιο αριθμό, τοποθετήστε τα μεγαλύτερα ψηφία 9, 8, 7, 5, 4, 3 στις πρώτες έξι θέσεις (απορρίπτοντας το άρτιο ψηφίο 2) και βάλτε το μικρότερο περιττό ψηφίο 1 στη θέση των μονάδων, σχηματίζοντας το 9 875 431 (που είναι μεγαλύτερο από το 9 875 423 αν απορρίπταμε το 1!). | Οδηγία βαθμολόγησης: Συχνό λάθος: από συνήθεια να απορρίπτεται το μικρότερο ψηφίο 1 και να προκύπτει 9 875 423 (αγνοώντας ότι απορρίπτοντας το 2 μπαίνει το 3 στις δεκάδες), 0 μονάδες.","fill","Επιλογή 7 από 8 κάρτες για τον σχηματισμό του μεγαλύτερου 7-ψήφιου περιττού αριθμού",null],[2,"Ποιος είναι ο μικρότερος αριθμός που πρέπει να προστεθεί στο «9 999 997» για να γίνει 8-ψήφιος περιττός αριθμός; ______","4",[],"Ο μικρότερος 8-ψήφιος αριθμός είναι 10 000 000 (άρτιος), άρα ο μικρότερος 8-ψήφιος περιττός αριθμός είναι 10 000 001· 10 000 001 - 9 999 997 = 4. | Οδηγία βαθμολόγησης: Εύκολο να αγνοηθεί η λέξη «περιττός» και να απαντηθεί 3 (που δίνει τον άρτιο 10 000 000), 0 μονάδες!","fill","Διπλή παγίδα: αναγωγή σε 8-ψήφιο «περιττό» αριθμό",null],[2,"Παρατηρήστε προσεκτικά τον άβακα 6 στηλών (που δείχνει 235 904). Σε αυτόν τον αριθμό, η αξία που παριστάνει το ψηφίο των δεκάδων χιλιάδων είναι ______ φορές η αξία που παριστάνει το ψηφίο των χιλιάδων.","6",[],"Το «3» στις δεκάδες χιλιάδων αντιστοιχεί σε 30 000 και το «5» στις χιλιάδες αντιστοιχεί σε 5000· 30 000 ÷ 5000 = 6 φορές! | Οδηγία βαθμολόγησης: Πολλοί μαθητές αποστηθίζουν ότι «οι γειτονικές θέσεις διαφέρουν κατά 10 φορές» και απαντούν λανθασμένα 10, 0 μονάδες!","fill","Λόγος αξιών ψηφίου δεκάδων χιλιάδων προς ψηφίο χιλιάδων (30000 ÷ 5000 = 6, όχι 10!)",{"kind":"abacus_6col","columns":["ΕΧ","ΔΧ","Χ","Ε","Δ","Μ"],"beads":[2,3,5,9,0,4]}],[2,"Οι δαπάνες της Εταιρείας A πέρυσι ήταν $635 694. Όταν στρογγυλοποιήθηκαν στην πλησιέστερη «χιλιάδα», η Εταιρεία A και η Εταιρεία B είχαν ακριβώς την ίδια δαπάνη. Ποια από τις παρακάτω θα μπορούσε να είναι η πραγματική δαπάνη της Εταιρείας B;","$636 423",["$635 204","$636 647","$634 780"],"Στρογγυλοποιώντας τα $635 694 της Εταιρείας A στην πλησιέστερη χιλιάδα παίρνουμε $636 000. Ελέγχοντας κάθε επιλογή: $635 204 -> $635 000, $636 647 -> $637 000, $636 423 -> $636 000, $634 780 -> $635 000. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή $636 423.","mc","Εξαγωγή πραγματικής τιμής από ίδια στρογγυλοποιημένη τιμή στην πλησιέστερη χιλιάδα",null],[3,"Ταξινομήστε τους παρακάτω τέσσερις αριθμούς από τον μεγαλύτερο στον μικρότερο (γράψτε τα γράμματα· πρέπει να είναι όλα σωστά για να βαθμολογηθεί):\nA. διακόσια σαράντα εκατομμύρια εννέα   B. ο μικρότερος 9-ψήφιος περιττός αριθμός   C. 231 500 000   D. ενενήντα οκτώ εκατομμύρια","A > C > B > D",[],"Μετατρέψτε σε αραβικά ψηφία για σύγκριση: A = 240 000 009, B = 100 000 001, C = 231 500 000, D = 98 000 000· επομένως A > C > B > D. | Οδηγία βαθμολόγησης: Πρέπει να είναι όλα σωστά· οι μαθητές συχνά κατατάσσουν λανθασμένα τα ενενήντα οκτώ εκατομμύρια (8-ψήφιος) μπροστά από τον μικρότερο 9-ψήφιο περιττό αριθμό.","fill","Διάταξη μεικτών αριθμών ολογράφως, με αραβικά ψηφία και λεκτικών ορισμών (όλα ή τίποτα)",null],[2,"Δεδομένου ότι ένας θετικός ακέραιος αριθμός K έχει ακριβώς 3 παράγοντες (διαιρέτες), δηλαδή 1, 5 και K, τότε K = ______.","25",[],"Έχοντας μόνο έναν παράγοντα (5) εκτός από το 1 και τον εαυτό του σημαίνει K = 5 × 5 = 25 (οι 3 παράγοντές του είναι 1, 5 και 25). | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Επανάληψη παραγόντων: ένας αριθμός με ακριβώς 3 παράγοντες πρέπει να είναι τετράγωνο πρώτου αριθμού",null]],"MATH-P5-02-FRACADD":[[1,"3 7/9 + 5 1/4 + 1/2 = ; (Δώστε την απάντηση στην απλούστερη μορφή της)","9 19/36",[],"Βρείτε τον κοινό παρονομαστή 36: 3 28/36 + 5 9/36 + 18/36 = 8 55/36 = 9 19/36. | Οδηγία βαθμολόγησης: Η απάντηση πρέπει να αναχθεί σε μεικτό αριθμό με ανάγωγο κλάσμα.","fill","Πρόσθεση μεικτών αριθμών με διαφορετικούς παρονομαστές και απλοποίηση",null],[1,"7 - 2 5/7 - 1/6 = ;","4 5/42",[],"Συνδυάστε πρώτα τους δύο αφαιρετέους: 2 30/42 + 7/42 = 2 37/42· 7 - 2 37/42 = 6 42/42 - 2 37/42 = 4 5/42. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Διαδοχική αφαίρεση δύο ετερώνυμων κλασμάτων από ακέραιο αριθμό",null],[1,"11 1/4 - 8 3/8 + 5 1/2 = ;","8 3/8",[],"Μετατρέψτε σε παρονομαστή 8: 11 2/8 - 8 3/8 + 5 4/8 = (11 - 8 + 5) + (2 - 3 + 4)/8 = 8 3/8. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Μεικτή πρόσθεση και αφαίρεση ετερώνυμων μεικτών αριθμών με δανεισμό",null],[1,"Μεταξύ των 3 9/11, 2 1/2 και 2 3/8, το μικρότερο κλάσμα είναι ______.","2 3/8",[],"Συγκρίνετε πρώτα τα ακέραια μέρη: το 3 9/11 είναι το μεγαλύτερο· στη συνέχεια συγκρίνετε 1/2 (= 4/8) και 3/8: το 3/8 είναι μικρότερο, άρα το 2 3/8 είναι το μικρότερο. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Σύγκριση μεγεθών τριών μεικτών αριθμών",null],[1,"Ο μεγάλος αδελφός συμμετέχει σε έναν μαραθώνιο 42 km. Τρέχει 15 5/6 km μέχρι τον πρώτο σταθμό νερού και στη συνέχεια τρέχει άλλα 7 3/4 km μέχρι τον δεύτερο σταθμό νερού. Πόσα km απομένουν από τη διαδρομή;","18 5/12 km",[],"Απόσταση που απομένει: 42 - 15 5/6 - 7 3/4 = 42 - (15 10/12 + 7 9/12) = 42 - 23 7/12 = 18 5/12 (km)\nΑπάντηση: Απομένουν 18 5/12 km από τη διαδρομή. | Οδηγία βαθμολόγησης: Απαιτείται πλήρης παράσταση, βήματα, απλοποιημένη απάντηση και καταληκτική πρόταση.","word","Πρόβλημα εύρεσης εναπομένουσας απόστασης σε km με αφαίρεση",null]],"MATH-P5-03-FRACMUL":[[1,"6 2/9 × 1 3/8 = ; (Δώστε την απάντηση στην απλούστερη μορφή της)","8 5/9",[],"Μετατρέψτε σε καταχρηστικά κλάσματα: (56/9) × (11/8) = (7/9) × (11/1) = 77/9 = 8 5/9. | Οδηγία βαθμολόγησης: Συχνό λάθος: πολλαπλαπλασιασμός ακέραιων και κλασματικών μερών χωριστά (γράφοντας 6×1 + 2/9×3/8), 0 μονάδες!","fill","Πολλαπλασιασμός μεικτών αριθμών με μετατροπή σε καταχρηστικά κλάσματα και απλοποίηση",null],[1,"5/12 × (3 - 1 1/5) = ; (Δώστε την απάντηση στην απλούστερη μορφή της)","3/4",[],"Μέσα στην παρένθεση: 3 - 1 1/5 = 1 4/5 = 9/5· 5/12 × 9/5 = 9/12 = 3/4. | Οδηγία βαθμολόγησης: Αφαιρούνται μονάδες αν δεν αναχθεί στην απλούστερη μορφή (αν γραφτεί 9/12).","fill","Υπολογισμός παρενθέσεων πριν από τον πολλαπλασιασμό κλασμάτων",null],[2,"Ένα μυθιστόρημα αποτελείται από το Βιβλίο 1 και το Βιβλίο 2. Το Βιβλίο 1 έχει 240 σελίδες και το Βιβλίο 2 έχει 1 1/15 φορές όσες σελίδες έχει το Βιβλίο 1. Πόσες σελίδες έχουν τα δύο βιβλία «συνολικά»;","496 σελίδες",[],"Σύνολο σελίδων: 240 + 240 × 1 1/15 = 240 + 256 = 496 (σελίδες) (ή 240 × (1 + 1 1/15) = 496 σελίδες)\nΑπάντηση: Τα δύο βιβλία έχουν συνολικά 496 σελίδες. | Οδηγία βαθμολόγησης: Η εύρεση μόνο του Βιβλίου 2 (256 σελίδες) ξεχνώντας να προστεθεί το Βιβλίο 1 (240 σελίδες) οδηγεί σε λανθασμένη παράσταση και 0 μονάδες.","word","Το Βιβλίο 2 είναι 1 1/15 φορές το Βιβλίο 1· εύρεση συνολικών σελίδων και των δύο βιβλίων",null],[2,"Κάθε χάρτινο κουτί τσαγιού με λεμόνι περιέχει 250 mL. Ένα μπουκάλι τσάι με λεμόνι έχει «9/10 περισσότερη» χωρητικότητα από ένα κουτί (δηλ. κατά 9/10 της χωρητικότητας ενός κουτιού περισσότερη). Ένα μπουκάλι τσάι με λεμόνι περιέχει ______ mL.","475",[],"250 × (1 + 9/10) = 250 × (19/10) = 475 mL (ή 250 + 250 × 9/10 = 250 + 225 = 475 mL). | Οδηγία βαθμολόγησης: Μην υπολογίσετε λανθασμένα 250 + 9/10 = 250 9/10 mL (ξεχνώντας να πολλαπλασιάσετε με τη βάση των 250 mL).","fill","Το «9/10 περισσότερο» είναι κλασματική αναλογία, όχι πραγματική ποσότητα σε mL",null],[3,"Για να φτιάξει έναν φιόγκο από κορδέλα χρειάζονται 1 1/6 m κορδέλας. Η μαμά έχει 12 1/2 m κορδέλας και θέλει να φτιάξει 10 φιόγκους.\n(a) Έχει αρκετή κορδέλα; (Ναι / Όχι): ______·\n(b) Γιατί; (Εξηγήστε με μια μαθηματική παράσταση): ______.","(a) Ναι; (b) Για 10 φιόγκους χρειάζονται μόνο 1 1/6 × 10 = 11 2/3 m, που είναι λιγότερο από 12 1/2 m (με 5/6 m περίσσευμα)",[],"Απαιτούμενη κορδέλα = (7/6) × 10 = 70/6 = 11 2/3 m· αφού 11 2/3 < 12 1/2, έχει αρκετή κορδέλα. | Οδηγία βαθμολόγησης: Το συμπέρασμα και η μαθηματική αιτιολόγηση πρέπει να συμφωνούν πλήρως για την πλήρη βαθμολογία.","fill","Ερώτηση ανοιχτής αιτιολόγησης τύπου Χονγκ Κονγκ: «Είναι αρκετό; Γιατί;»",null],[1,"Ένα κουτάβι τρώει 1/6 kg σκυλοτροφής κάθε μέρα. Πόσα kg σκυλοτροφής τρώει σε μία εβδομάδα; (Δώστε την απάντηση ως μεικτό αριθμό)","1 1/6 kg",[],"Υπάρχουν 7 ημέρες σε μία εβδομάδα.\nΣυνολική σκυλοτροφή που τρώει: 1/6 × 7 = 7/6 = 1 1/6 (kg)\nΑπάντηση: Τρώει 1 1/6 kg σκυλοτροφής σε μία εβδομάδα. | Οδηγία βαθμολόγησης: Πρέπει να εκφραστεί ως μεικτός αριθμός 1 1/6 (να μην μείνει ως καταχρηστικό κλάσμα 7/6).","word","Πολλαπλασιασμός κλασμάτων σε συνδυασμό με 1 εβδομάδα (7 ημέρες)",null],[1,"Μία σακούλα κόκκινο ρύζι ζυγίζει 2 kg και μία σακούλα λευκό ρύζι ζυγίζει 4 1/2 φορές όσο η σακούλα με το κόκκινο ρύζι. Η οικογένεια του κ. Τσαν έφαγε το 1/6 μιας σακούλας λευκού ρυζιού την περασμένη εβδομάδα, που σημαίνει ότι έφαγαν ______ kg λευκού ρυζιού.","1 1/2 (ή 1.5)",[],"Μία σακούλα λευκό ρύζι ζυγίζει 2 × 4 1/2 = 9 kg· ποσότητα που φαγώθηκε = 9 × 1/6 = 9/6 = 1 1/2 kg. | Οδηγία βαθμολόγησης: Αφαιρούνται μονάδες αν δεν απλοποιηθεί.","fill","Πολλαπλασιασμός κλασμάτων δύο βημάτων (εύρεση βάρους λευκού ρυζιού και πολλαπλασιασμός με το κλάσμα που φαγώθηκε)",null]],"MATH-P5-04-FRACDIV":[[1,"9/10 ÷ 6 = ; (Δώστε την απάντηση στην απλούστερη μορφή της)","3/20",[],"9/10 × 1/6 = (3/10) × (1/2) = 3/20. | Οδηγία βαθμολόγησης: Αφαιρούνται μονάδες αν δεν αναχθεί στην απλούστερη μορφή (αν γραφτεί 9/60).","fill","Διαίρεση κλάσματος με ακέραιο αριθμό με χρήση αντιστρόφου και απλοποίηση",null],[1,"24 ÷ 3 3/13 = ; (Δώστε την απάντηση στην απλούστερη μορφή της)","7 3/7",[],"3 3/13 = 42/13· 24 × (13/42) = (4 × 13) / 7 = 52/7 = 7 3/7. | Οδηγία βαθμολόγησης: Η απάντηση πρέπει να είναι μεικτός αριθμός με ανάγωγο κλάσμα.","fill","Διαίρεση ακεραίου αριθμού με μεικτό αριθμό μέσω αντιστρόφου καταχρηστικού κλάσματος",null],[1,"3/4 × 2 2/5 ÷ 6/7 = ; (Δώστε την απάντηση στην απλούστερη μορφή της)","2 1/10",[],"(3/4) × (12/5) × (7/6) = (3 × 12 × 7) / (4 × 5 × 6) = 21/10 = 2 1/10. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απλοποιημένη απάντηση.","fill","Μεικτός πολλαπλασιασμός και διαίρεση κλασμάτων (αντιστροφή μόνο του διαιρέτη)",null],[1,"12 ÷ 1 1/5 ÷ 2 2/3 = ; (Δώστε την απάντηση στην απλούστερη μορφή της)","3 3/4",[],"12 × (5/6) × (3/8) = 10 × (3/8) = 30/8 = 15/4 = 3 3/4. | Οδηγία βαθμολόγησης: Οι μαθητές συχνά ξεχνούν να πάρουν τον αντίστροφο και του δεύτερου διαιρέτη.","fill","Διαδοχική διαίρεση κλασμάτων με πολλαπλασιασμό των αντιστρόφων όλων των διαιρετών",null],[1,"2 1/12 × 4/5 + 3 2/3 ÷ 2 4/9 = ; (Δώστε την απάντηση στην απλούστερη μορφή της)","3 1/6",[],"Αριστερό μέρος: (25/12) × (4/5) = 5/3 = 1 2/3· δεξί μέρος: (11/3) × (9/22) = 3/2 = 1 1/2· άθροισμα = 1 4/6 + 1 3/6 = 3 1/6. | Οδηγία βαθμολόγησης: Η απάντηση πρέπει να είναι μεικτός αριθμός στην απλούστερη μορφή της.","fill","Προτεραιότητα πράξεων: πολλαπλασιασμός και διαίρεση πριν από την πρόσθεση με κλάσματα",null],[1,"Ποια από τις παρακάτω παραστάσεις είναι η καταλληλότερη για την εκτίμηση της τιμής του «5 7/10 ÷ 2 3/4»;","6 ÷ 3",["5 ÷ 2","5 ÷ 3","6 ÷ 2"],"Το 5 7/10 είναι κοντά στο 6 (7/10 > 1/2)· το 2 3/4 είναι κοντά στο 3 (3/4 > 1/2)· επομένως το 6 ÷ 3 είναι η καταλληλότερη εκτίμηση. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 6 ÷ 3.","mc","Εκτίμηση διαίρεσης μεικτών αριθμών με στρογγυλοποίηση στον πλησιέστερο ακέραιο",null],[1,"Πόσα «5/7» αν προστεθούν μαζί δίνουν άθροισμα 8 4/7;","12",["4","8","10"],"8 4/7 = 60/7· (60/7) ÷ (5/7) = 60 ÷ 5 = 12. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 12.","mc","Επαναλαμβανόμενη πρόσθεση σε διαίρεση: πόσα 5/7 αθροίζουν σε 8 4/7",null],[1,"Ένα κουτί φράουλες ζυγίζει 10 1/2 kg. Ένας καταστηματάρχης μοιράζει το 1/2 του κουτιού ισόποσα σε 3 μερίδες. Πόσα kg ζυγίζει κάθε μερίδα; (Δώστε την απάντηση στην απλούστερη μορφή της)","1 3/4 kg",[],"Βάρος κάθε μερίδας: 10 1/2 × 1/2 ÷ 3 = (21/2) × (1/2) × (1/3) = 7/4 = 1 3/4 (kg)\nΑπάντηση: Κάθε μερίδα ζυγίζει 1 3/4 kg. | Οδηγία βαθμολόγησης: Απαιτείται πλήρης παράσταση, βήματα, απλούστερη μορφή και καταληκτική πρόταση.","word","Πρόβλημα ισοκατανομής με χρήση διαίρεσης κλασμάτων",null],[2,"Αν 6/11 ÷ □ = 1/33, τότε □ = ______.","18",[],"Διαιρέτης = Διαιρετέος ÷ Πηλίκο = (6/11) ÷ (1/33) = (6/11) × 33 = 6 × 3 = 18. | Οδηγία βαθμολόγησης: Συχνό λάθος: υπολογισμός (6/11) × (1/33), 0 μονάδες.","fill","Εύρεση αγνώστου διαιρέτη σε διαίρεση κλασμάτων",null],[2,"Ένα παντοπωλείο έχει 3 κιβώτια νουντλς ρυζιού ίσου βάρους, που ζυγίζουν συνολικά 14 2/5 kg. Αν κάθε πακέτο νουντλς ρυζιού ζυγίζει 2/5 kg, πόσα πακέτα υπάρχουν σε «ένα κιβώτιο»;","12 πακέτα",[],"Πακέτα σε ένα κιβώτιο: 14 2/5 ÷ 3 ÷ 2/5 = (72/5) × (1/3) × (5/2) = 12 (πακέτα)\nΑπάντηση: Υπάρχουν 12 πακέτα σε ένα κιβώτιο. | Οδηγία βαθμολόγησης: Συχνό λάθος: να ξεχάσετε τη διαίρεση διά 3 και να βρείτε 36 πακέτα για όλα τα 3 κιβώτια (λάθος παράσταση, 0 μονάδες!).","word","Διαίρεση δύο βημάτων: από το συνολικό βάρος 3 κιβωτίων στα πακέτα σε «1 κιβώτιο»",null],[2,"Ένας σερβιτόρος ρίχνει 3 4/5 L σάλτσας σόγιας σε μπουκάλια χωρητικότητας 3/8 L το καθένα. «Το πολύ» πόσα μπουκάλια μπορούν να γεμίσουν εντελώς;","10 μπουκάλια",["9 μπουκάλια","11 μπουκάλια","12 μπουκάλια"],"(3 4/5) ÷ (3/8) = (19/5) × (8/3) = 152/15 = 10 2/15 (μπουκάλια)· το υπόλοιπο δεν αρκεί για να γεμίσει άλλο μπουκάλι, άρα μπορούν να γεμίσουν το πολύ 10 μπουκάλια. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 10 μπουκάλια.","mc","Στρογγυλοποίηση προς τα κάτω στη διαίρεση κλασμάτων (το πολύ πόσα μπουκάλια γεμίζουν)",null],[2,"Η χωρητικότητα ενός ενυδρείου είναι 30 L και κάθε κουβάς χωράει το πολύ 8 1/2 L νερό. Για να γεμίσει το άδειο ενυδρείο με τον κουβά, «τουλάχιστον» πόσοι κουβάδες νερό χρειάζονται;","4 κουβάδες",[],"30 ÷ 8 1/2 = 30 × (2/17) = 60/17 = 3 9/17 (κουβάδες)\n3 κουβάδες δεν αρκούν για να γεμίσει το ενυδρείο, άρα χρειάζονται τουλάχιστον 4 κουβάδες.\nΑπάντηση: Χρειάζονται τουλάχιστον 4 κουβάδες νερό. | Οδηγία βαθμολόγησης: Αν γραφτεί 3 9/17 κουβάδες ή 3 κουβάδες χάνεται η μονάδα της απάντησης.","word","Στρογγυλοποίηση προς τα πάνω στη διαίρεση κλασμάτων (τουλάχιστον πόσοι κουβάδες χρειάζονται)",null],[3,"Η μαμά ρίχνει 2 1/2 L γάλα σόγιας σε μπουκάλια χωρητικότητας 4/5 L το καθένα:\n(a) Μπορούν να γεμίσουν το πολύ ______ μπουκάλια·\n(b) Αφού γεμίσουν τα μπουκάλια, περισσεύουν ______ L γάλα σόγιας·\n(c) Αν η μαμά θέλει να γεμίσει «ακόμη ένα μπουκάλι», πρέπει να προσθέσει τουλάχιστον ______ L γάλα σόγιας.","(a) 3; (b) 1/10; (c) 7/10",[],"(a) (5/2) ÷ (4/5) = 25/8 = 3 1/8 μπουκάλια, άρα μπορούν να γεμίσουν το πολύ 3 μπουκάλια·\n(b) Γάλα σόγιας που περισσεύει = 2 1/2 - 3 × (4/5) = 5/2 - 12/5 = 1/10 L (Προσοχή: ΟΧΙ 1/8 L! Το 1/8 σημαίνει «1/8 ενός μπουκαλιού»)·\n(c) Ποσότητα που χρειάζεται ακόμα = 4/5 - 1/10 = 8/10 - 1/10 = 7/10 L. | Οδηγία βαθμολόγησης: Στο (b), το πιο συχνό λάθος είναι να γράφεται 1/8 L (σύγχυση κλάσματος μπουκαλιού με λίτρα), 0 μονάδες!","fill","Απαιτητικό πρόβλημα SSPA: πραγματικό υπόλοιπο σε λίτρα και ποσότητα που απαιτείται για ένα ακόμη μπουκάλι",null],[3,"Ο Μινγκ Χιν αφιέρωσε 1 3/4 ώρες για να κάνει τα μαθήματά του. Αν ξεκίνησε στις `4:00 μ.μ.`, τελείωσε στις ______. (Δώστε την απάντηση σε «24ωρη μορφή»)","17:45",[],"1 3/4 ώρες = 1 ώρα και 45 λεπτά· 4:00 μ.μ. = 16:00· 16:00 + 1 ώρα 45 λεπτά = 17:45. | Οδηγία βαθμολόγησης: Αν γραφτεί 5:45 μ.μ. (όχι 24ωρη μορφή) παίρνει 0 μονάδες· αν τα 3/4 της ώρας εκληφθούν ως 34 λεπτά ή 75 λεπτά παίρνει 0 μονάδες.","fill","Μετατροπή κλασματικών ωρών σε λεπτά και μετατροπή 12ωρης σε 24ωρη ώρα",null],[1,"Εκφράστε κάθε πηλίκο ως κλάσμα στην απλούστερη μορφή του: (a) 4 ÷ 12 = ______· (b) 16 ÷ 14 = ______ (ως μεικτός αριθμός στην απλούστερη μορφή).","(a) 1/3; (b) 1 1/7",[],"(a) 4/12 = 1/3· (b) 16/14 = 8/7 = 1 1/7. | Οδηγία βαθμολόγησης: Αφαιρούνται μονάδες αν δεν αναχθεί στην απλούστερη μορφή.","fill","Έκφραση διαίρεσης δύο ακεραίων αριθμών ως κλάσμα στην απλούστερη μορφή",null],[1,"Η Τάξη 5A έχει 14 αγόρια και 16 κορίτσια.\n(a) Ο αριθμός των κοριτσιών είναι ______ φορές ο αριθμός των αγοριών (μεικτός αριθμός στην απλούστερη μορφή)·\n(b) Τα αγόρια αποτελούν τα ______ ολόκληρης της τάξης (κλάσμα στην απλούστερη μορφή).","(a) 1 1/7; (b) 7/15",[],"(a) 16 ÷ 14 = 1 1/7 φορές· (b) Όλη η τάξη = 14 + 16 = 30 μαθητές, άρα τα αγόρια αποτελούν τα 14/30 = 7/15. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό· αφαιρούνται μονάδες αν δεν απλοποιηθεί.","fill","Εύρεση κλάσματος ολόκληρης της τάξης (πρώτα άθροιση όλων των μαθητών και απλοποίηση)",null],[2,"Η μαμά μοιράζει 2 5/8 kg ζελεδάκια ισόποσα σε 7 μερίδες. Ο μικρός αδελφός παίρνει μία μερίδα και τρώει «τη μισή μερίδα». Ο μικρός αδελφός τρώει ______ kg ζελεδάκια. (Στην απλούστερη μορφή)","3/16",[],"Κάθε μερίδα ζυγίζει: 2 5/8 ÷ 7 = (21/8) × (1/7) = 3/8 kg· η μισή μερίδα = (3/8) × (1/2) = 3/16 kg. | Οδηγία βαθμολόγησης: Αν ξεχαστεί να ληφθεί «η μισή μερίδα» (γράφοντας 3/8) παίρνει 0 μονάδες.","fill","Διαίρεση κλασμάτων δύο βημάτων: διαίρεση σε 7 μερίδες και μετά λήψη της «μισής μερίδας»",null],[2,"Το ρεζερβουάρ του αυτοκινήτου του μπαμπά έχει 33 1/2 L βενζίνη. Η διαδρομή πήγαινε-έλα στο γραφείο κάθε μέρα καταναλώνει 3 3/10 L βενζίνη. Το πολύ πόσες διαδρομές πήγαινε-έλα στο γραφείο μπορεί να καλύψει η βενζίνη στο ρεζερβουάρ; ______","10",[],"(33 1/2) ÷ (3 3/10) = (67/2) × (10/33) = 335/33 = 10 5/33 (διαδρομές)· η βενζίνη που περισσεύει δεν αρκεί για άλλη διαδρομή πήγαινε-έλα, άρα το πολύ 10 φορές. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Στρογγυλοποίηση προς τα κάτω στη διαίρεση κλασμάτων για τον μέγιστο αριθμό διαδρομών πήγαινε-έλα",null]],"MATH-P5-07-DECMUL":[[1,"1.06 × 3.2 = ;","3.392",[],"106 × 32 = 3392· οι δύο αριθμοί έχουν 2 + 1 = 3 δεκαδικά ψηφία συνολικά, δίνοντας 3.392. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Τοποθέτηση υποδιαστολής στον πολλαπλασιασμό δεκαδικού 2 δεκαδικών ψηφίων με δεκαδικό 1 δεκαδικού ψηφίου",null],[1,"0.02 × 0.05 = ;","0.001",[],"2 × 5 = 10· οι δύο αριθμοί έχουν 2 + 2 = 4 δεκαδικά ψηφία συνολικά, δίνοντας αρχικά 0.0010 και έπειτα αφαιρώντας το τελικό 0 παίρνουμε 0.001. | Οδηγία βαθμολόγησης: Πολύ εύκολο να γραφτεί λανθασμένα 0.01 ή 0.0001 (0 μονάδες).","fill","Πολλαπλασιασμός δεκαδικών που απαιτεί αρχικά μηδενικά και αφαίρεση τελικού μηδενικού",null],[1,"24.8 × 25 = ;","620",[],"Χωρίστε το 24.8 σε 6.2 × 4· 6.2 × (4 × 25) = 6.2 × 100 = 620. | Οδηγία βαθμολόγησης: Αφαιρέστε το τελικό .0 και γράψτε τον ακέραιο 620.","fill","Έξυπνος υπολογισμός: πολλαπλασιασμός δεκαδικού με 25 βγάζοντας παράγοντα 4 για να γίνει 100",null],[1,"8.3 × 0.14 = ; (Στρογγυλοποιήστε την απάντησή σας στο πλησιέστερο δέκατο)","1.2",[],"8.3 × 0.14 = 1.162· στρογγυλοποιώντας στο πλησιέστερο δέκατο, το ψηφίο των εκατοστών είναι 6 >= 5, άρα στρογγυλοποιείται προς τα πάνω σε 1.2. | Οδηγία βαθμολόγησης: Αφαιρούνται μονάδες αν δεν στρογγυλοποιηθεί (αν γραφτεί 1.162).","fill","Στρογγυλοποίηση του γινομένου δεκαδικών στο πλησιέστερο δέκατο",null],[1,"Ποια από τις παρακάτω παραστάσεις είναι η καταλληλότερη για την εκτίμηση της τιμής του «21.49 × 9.9»;","21 × 10",["21 × 9","22 × 9","22 × 10"],"Το 21.49 έχει 4 στα δέκατα άρα στρογγυλοποιείται προς τα κάτω περίπου στο 21· το 9.9 έχει 9 στα δέκατα άρα στρογγυλοποιείται προς τα πάνω περίπου στο 10· έτσι το 21 × 10 είναι το καταλληλότερο. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 21 × 10.","mc","Εκτίμηση πολλαπλασιασμού δεκαδικών",null],[1,"Η αίθουσα χειροτεχνίας είχε αρχικά 5 ρολά κορδέλα, μήκους 4.83 m το καθένα. Αφού χρησιμοποιήθηκαν 13.45 m, πόσα m κορδέλας έμειναν;","10.7 m",["1.7 m","17.7 m","24.15 m"],"4.83 × 5 - 13.45 = 24.15 - 13.45 = 10.7 m. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 10.7 m.","mc","Εφαρμογή πολλαπλασιασμού και αφαίρεσης δεκαδικών",null],[2,"Ένα κατάστημα αποξηραμένων θαλασσινών συσκευάζει ψιλοκομμένο καλαμάρι σε σακουλάκια των 0.6 kg το καθένα. Το ψιλοκομμένο καλαμάρι κοστίζει $32.4 ανά kg. Η μαμά αγοράζει 7 σακουλάκια ψιλοκομμένου καλαμαριού. Πόσα πρέπει να πληρώσει συνολικά; (Στρογγυλοποιήστε την απάντησή σας στο πλησιέστερο δέκατο)","$136.1",[],"Συνολικό ποσό πληρωμής: 32.4 × 0.6 × 7 = 19.44 × 7 = 136.08 (δολάρια) ≈ 136.1 (δολάρια)\nΑπάντηση: Πρέπει να πληρώσει περίπου $136.1 συνολικά. | Οδηγία βαθμολόγησης: Σωστή οριζόντια παράσταση· η τελική απάντηση πρέπει να στρογγυλοποιηθεί στο πλησιέστερο δέκατο ($136.1).","word","Διαδοχικός πολλαπλασιασμός δεκαδικών για συνολική τιμή και έπειτα στρογγυλοποίηση στο πλησιέστερο δέκατο",null],[1,"1.25 × 9 = ;","11.25",[],"125 × 9 = 1125, βάζοντας δύο δεκαδικά ψηφία προκύπτει 11.25 (ή 1.25 × 8 + 1.25 = 10 + 1.25 = 11.25). | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Πολλαπλασιασμός δεκαδικού με 2 δεκαδικά ψηφία με μονοψήφιο ακέραιο",null]],"MATH-P5-06-DECSHIFT":[[1,"Ποια από τις παρακάτω παραστάσεις έχει την ίδια τιμή με το «0.54 × 5.3»;","5.4 × 0.53",["5.4 × 5.3","54 × 5.3","54 × 0.0053"],"Το 0.54 × 5.3 έχει 2 + 1 = 3 δεκαδικά ψηφία συνολικά· το 5.4 × 0.53 έχει επίσης 1 + 2 = 3 δεκαδικά ψηφία με τα ίδια σημαντικά ψηφία, άρα το γινόμενο παραμένει αμετάβλητο. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 5.4 × 0.53.","mc","Αναλλοίωτο γινομένου υπό συμπληρωματικές μετατοπίσεις υποδιαστολής",null]],"MATH-P5-05-DEC3":[[1,"Ποιος από τους παρακάτω αριθμούς είναι ο μικρότερος;","8.523",["8.53","9","8.8"],"Συγκρίνετε μονάδες, δέκατα και έπειτα εκατοστά κατά σειρά: 8.523 < 8.53 < 8.8 < 9. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 8.523.","mc","Σύγκριση δεκαδικών (περισσότερα δεκαδικά ψηφία δεν σημαίνει μεγαλύτερος αριθμός)",null],[2,"Το βάρος του μεγάλου αδελφού είναι 59.5997 kg. Ποιο είναι το αποτέλεσμα όταν στρογγυλοποιήσουμε το βάρος του στο πλησιέστερο «εκατοστό»;","59.60 kg",["59 kg","59.59 kg","59.6 kg"],"Στρογγυλοποιώντας στο πλησιέστερο εκατοστό, το ψηφίο των χιλιοστών 9 στρογγυλοποιείται προς τα πάνω· 9 + 1 = 10 στα εκατοστά δίνει κρατούμενο 1 στα δέκατα κάνοντάς τα 6, και το «0 στα εκατοστά πρέπει να διατηρηθεί» για να δείξει την ακρίβεια, γραμμένο ως 59.60 kg! | Οδηγία βαθμολόγησης: Η επιλογή 59.6 kg είναι κλασική σχολική παγίδα (μην παραλείπετε ποτέ το τελικό 0 στη στρογγυλοποιημένη θέση)!","mc","Στρογγυλοποίηση στο πλησιέστερο εκατοστό: απαράβατος κανόνας διατήρησης του τελικού 0!",null],[2,"Στον αριθμό «42.573», η διαφορά μεταξύ των αξιών που παριστάνουν το ψηφίο «5» και το ψηφίο «3» είναι ______.","0.497",[],"Το «5» στα δέκατα αντιστοιχεί σε 0.5 και το «3» στα χιλιοστά αντιστοιχεί σε 0.003· διαφορά = 0.500 - 0.003 = 0.497. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση· οι μαθητές συχνά υπολογίζουν λανθασμένα 0.5 - 0.3 = 0.2 ή 5 - 3 = 2.","fill","Διαφορά μεταξύ δύο αξιών θέσης σε δεκαδικό (συμπλήρωση μηδενικών για αφαίρεση)",null],[2,"Η χωρητικότητα ενός κουβά είναι 2.3 L και περιέχει ήδη 1.25 L νερό. Νερό από ένα μπουκάλι 1.8 L χύνεται στον κουβά μέχρι ο κουβάς να γεμίσει εντελώς. Πόσα L νερού απομένουν στο μπουκάλι;","0.75 L",[],"Νερό που χρειάζεται για να γεμίσει ο κουβάς: 2.3 - 1.25 = 1.05 (L)\nΝερό που απομένει στο μπουκάλι: 1.8 - (2.3 - 1.25) = 1.8 - 1.05 = 0.75 (L)\nΑπάντηση: Απομένουν 0.75 L νερού στο μπουκάλι. | Οδηγία βαθμολόγησης: Χρησιμοποιήστε παρενθέσεις 1.8 - (2.3 - 1.25) ή δείξτε καθαρά τα δύο βήματα.","word","Εύρεση νερού που απομένει σε μπουκάλι αφού γεμίσει ένας μερικώς γεμάτος κουβάς",null],[3,"Η μεγάλη αδελφή χρησιμοποιεί τις κάρτες αριθμών «6, 8, 4, 2» και μία υποδιαστολή για να σχηματίσει τον «μεγαλύτερο αριθμό με 2 δεκαδικά ψηφία», ενώ ο μικρός αδελφός χρησιμοποιεί τις ίδιες τέσσερις κάρτες για να σχηματίσει τον «μικρότερο αριθμό με 2 δεκαδικά ψηφία». Η διαφορά μεταξύ των δύο αριθμών τους είναι ______.","61.56",[],"Ο μεγαλύτερος αριθμός με 2 δεκαδικά ψηφία είναι 86.42 και ο μικρότερος αριθμός με 2 δεκαδικά ψηφία είναι 24.86· διαφορά = 86.42 - 24.86 = 61.56. | Οδηγία βαθμολόγησης: Ελέγξτε προσεκτικά τον δανεισμό τόσο στα εκατοστά όσο και στα δέκατα κατά την αφαίρεση δεκαδικών.","fill","Διαφορά μεταξύ μεγαλύτερου και μικρότερου δεκαδικού 2 δεκαδικών ψηφίων από 4 κάρτες",null],[1,"50 - 1.49 = ;","48.51",[],"50.00 - 1.49 = 48.51. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Αφαίρεση δεκαδικού 2 δεκαδικών ψηφίων από ακέραιο αριθμό με δανεισμό",null]],"MATH-P5-10-PARAAREA":[[2,"Βρείτε το εμβαδόν του παραλληλογράμμου. Το εμβαδόν του είναι ______ cm².","126",[],"Εμβαδόν παραλληλογράμμου = βάση × αντίστοιχο ύψος = 14 × 9 = 126 cm² (η πλάγια πλευρά 11 cm δεν είναι το ύψος· είναι στοιχείο παραπλάνησης!). | Οδηγία βαθμολόγησης: Ο πολλαπλασιασμός με την πλάγια πλευρά 14 × 11 = 154 παίρνει 0 μονάδες.","fill","Εμβαδόν παραλληλογράμμου με πλάγια πλευρά ως περιττό παραπλανητικό στοιχείο",{"kind":"parallelogram_area","baseCm":14,"heightCm":9,"slantCm":11}],[1,"Ένα παραλληλόγραμμο έχει εμβαδόν 702 m², ύψος 26 m και πλάγια πλευρά 30 m. Το μήκος της αντίστοιχης βάσης του είναι ______ m.","27",[],"Βάση = Εμβαδόν ÷ Ύψος = 702 ÷ 26 = 27 m (η πλάγια πλευρά 30 m είναι παραπλανητική). | Οδηγία βαθμολόγησης: Αφαιρούνται μονάδες για ελλιπή ή λανθασμένη μονάδα μέτρησης.","fill","Εύρεση βάσης παραλληλογράμμου δεδομένων του εμβαδού και του ύψους (με παραπλανητική πλάγια πλευρά)",{"kind":"parallelogram_find_base","areaM2":702,"heightM":26,"slantM":30}],[1,"Ένα παραλληλόγραμμο έχει βάση 20 cm, πλάγια πλευρά 25 cm και εμβαδόν 440 cm². Ποιο είναι το ύψος του σε cm;","22 cm",["20 cm","25 cm","44 cm"],"Ύψος = Εμβαδόν ÷ Βάση = 440 ÷ 20 = 22 cm. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 22 cm.","mc","Εύρεση ύψους παραλληλογράμμου δεδομένων του εμβαδού και της βάσης",{"kind":"parallelogram_find_h","areaCm2":440,"baseCm":20,"slantCm":25}],[2,"Δύο γειτονικές πλευρές ενός παραλληλογράμμου έχουν μήκος 15 cm και 10 cm αντίστοιχα. Δεδομένου ότι το αντίστοιχο ύψος στην πλευρά των 15 cm είναι 8 cm, το αντίστοιχο ύψος στην πλευρά των 10 cm είναι ______ cm.","12",[],"Πρώτα βρείτε το εμβαδόν του παραλληλογράμμου = 15 × 8 = 120 cm²· έπειτα διαιρέστε το ίδιο εμβαδόν με την άλλη βάση 10 cm: αντίστοιχο ύψος = 120 ÷ 10 = 12 cm. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση· κλασικό πρόβλημα διπλής μετατροπής βάσης-ύψους SSPA!","fill","Αντίστοιχη βάση και ύψος παραλληλογράμμου: χρήση ίσου εμβαδού για την εύρεση του άλλου ύψους",null],[3,"Διαμέσου ενός ορθογώνιου γκαζόν μήκους 25 m και πλάτους 16 m, κατασκευάζεται ένα πλάγιο μονοπάτι από βότσαλα σε σχήμα παραλληλογράμμου πλάτους 3 m (που κόβει από την επάνω ακμή στην κάτω ακμή, με βάση 3 m και κάθετο ύψος 16 m). Το συνολικό εμβαδόν του εναπομένοντος γκαζόν είναι ______ m².","352",[],"Εμβαδόν μονοπατιού = 3 × 16 = 48 m²· ενώνοντας το αριστερό και το δεξί κομμάτι γκαζόν σχηματίζεται ένα ορθογώνιο μήκους (25 - 3) = 22 m και πλάτους 16 m, άρα εμβαδόν = 22 × 16 = 352 m². | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Προχωρημένο εμβαδόν: αφαίρεση μονοπατιού παραλληλογράμμου από ορθογώνιο (ίδια βάση και ύψος)",null]],"MATH-P5-11-TRIAREA":[[1,"Ένα τρίγωνο έχει βάση 16 cm και αντίστοιχο ύψος 11 cm. Το εμβαδόν του είναι ______ cm².","88",[],"Εμβαδόν τριγώνου = βάση × ύψος ÷ 2 = 16 × 11 ÷ 2 = 88 cm². | Οδηγία βαθμολόγησης: Αν ξεχαστεί η διαίρεση διά 2 και γραφτεί 176 παίρνει 0 μονάδες.","fill","Εμβαδόν τριγώνου: παράλειψη της διαίρεσης διά 2",{"kind":"triangle_area_basic","baseCm":16,"heightCm":11}],[2,"Παρατηρήστε προσεκτικά το αμβλυγώνιο τρίγωνο. Το εμβαδόν αυτού του τριγώνου είναι ______ cm².","300",[],"Η βάση ενός αμβλυγώνιου τριγώνου μετρά μόνο τη συνεχή πλευρά 25 cm (μην προσθέτετε ποτέ τη διακεκομμένη προέκταση των 20 cm!). Εμβαδόν = 25 × 24 ÷ 2 = 300 cm². | Οδηγία βαθμολόγησης: Αν ληφθεί ως βάση το 25 + 20 = 45 cm (δίνοντας 540 cm²) παίρνει 0 μονάδες! Κλασική παγίδα SSPA Χονγκ Κονγκ.","fill","Εξωτερικό ύψος αμβλυγώνιου τριγώνου: μην συμπεριλαμβάνετε τη διακεκομμένη προέκταση της βάσης!",{"kind":"obtuse_triangle_ext_height","baseCm":25,"extCm":20,"heightCm":24}],[1,"Οι τρεις πλευρές ενός ορθογώνιου τριγώνου έχουν μήκος 6 cm, 8 cm και 10 cm. Το εμβαδόν του είναι ______ cm².","24",[],"Οι δύο μικρότερες πλευρές που σχηματίζουν την ορθή γωνία (6 cm και 8 cm) είναι κάθετες και χρησιμεύουν ως βάση και ύψος· η υποτείνουσα 10 cm δεν χρησιμοποιείται. Εμβαδόν = 6 × 8 ÷ 2 = 24 cm². | Οδηγία βαθμολόγησης: Η χρήση της υποτείνουσας 10 cm παίρνει 0 μονάδες.","fill","Ορθογώνιο τρίγωνο: οι δύο κάθετες πλευρές είναι βάση και ύψος (η υποτείνουσα είναι παραπλανητική)",null],[1,"Ένα τρίγωνο έχει εμβαδόν 108 cm² και βάση 18 cm. Το ύψος του είναι ______ cm.","12",[],"Ύψος = Εμβαδόν × 2 ÷ Βάση = 108 × 2 ÷ 18 = 12 cm. | Οδηγία βαθμολόγησης: Το πιο συχνό λάθος είναι να ξεχαστεί ο πολλαπλασιασμός επί 2 (υπολογίζοντας 108 ÷ 18 = 6 cm), 0 μονάδες!","fill","Εύρεση ύψους τριγώνου από εμβαδόν και βάση (πρέπει πρώτα να πολλαπλασιαστεί επί 2)",null],[1,"Δύο τρίγωνα βρίσκονται ανάμεσα σε ένα ζευγάρι παράλληλων ευθειών. Και τα δύο έχουν τις βάσεις τους στην ίδια παράλληλη ευθεία με ίσο μήκος 12 cm, και οι δύο παράλληλες ευθείες απέχουν 7 cm μεταξύ τους. Η διαφορά στο εμβαδόν μεταξύ των δύο τριγώνων είναι ______ cm².","0",[],"Οι παράλληλες ευθείες ισαπέχουν παντού, άρα και τα δύο τρίγωνα έχουν την ίδια βάση (12 cm) και ίσο ύψος (7 cm), το καθένα με εμβαδόν 42 cm²· η διαφορά είναι 0 cm². | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Έννοια ότι τρίγωνα με ίση βάση και ίσο ύψος έχουν ίσο εμβαδόν",null]],"MATH-P5-12-TRAPAREA":[[1,"Ένα τραπέζιο έχει μικρή βάση 12 m, μεγάλη βάση 18 m και ύψος 10 m. Το εμβαδόν αυτού του τραπεζίου είναι ______ m².","150",[],"Εμβαδόν τραπεζίου = (12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 m². | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Τύπος εμβαδού τραπεζίου: (μικρή βάση + μεγάλη βάση) × ύψος ÷ 2",{"kind":"trapezium_area","topM":12,"bottomM":18,"heightM":10}],[1,"Το σχήμα στα δεξιά σχηματίζεται ενώνοντας ένα επάνω και ένα κάτω τραπέζιο κατά μήκος μιας κοινής πλευράς 10 cm: το επάνω τραπέζιο έχει επάνω βάση 15 cm, κάτω βάση 10 cm και ύψος 6 cm· το κάτω τραπέζιο έχει επάνω βάση 10 cm, κάτω βάση 20 cm και ύψος 8 cm. Το εμβαδόν ολόκληρου του σχήματος είναι ______ cm².","195",[],"Επάνω τραπέζιο = (15 + 10) × 6 ÷ 2 = 75 cm²· κάτω τραπέζιο = (10 + 20) × 8 ÷ 2 = 120 cm²· συνολικό εμβαδόν = 75 + 120 = 195 cm². | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Εμβαδόν σύνθετου σχήματος από δύο στοιβαγμένα τραπέζια",{"kind":"double_trapezium_area","top1":15,"mid":10,"h1":6,"bot2":20,"h2":8}],[2,"Το σχήμα στα δεξιά σχηματίζεται τοποθετώντας δύο όμοια τετράγωνα δίπλα-δίπλα. Η περίμετρος ολόκληρου του σχήματος είναι 48 cm. Ποιο είναι το εμβαδόν «ενός» τετραγώνου σε cm²;","64 cm²",["36 cm²","128 cm²","144 cm²"],"Δύο τετράγωνα δίπλα-δίπλα έχουν 6 εξωτερικές πλευρές (όχι 8!)· κάθε πλευρά = 48 ÷ 6 = 8 cm· εμβαδόν ενός τετραγώνου = 8 × 8 = 64 cm². | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 64 cm²· η διαίρεση διά 8 που δίνει πλευρά 6 cm οδηγεί στη λάθος επιλογή 36 cm².","mc","Δύο όμοια τετράγωνα δίπλα-δίπλα: η περίμετρος έχει 6 πλευρές (όχι 8!) για τον υπολογισμό του εμβαδού",{"kind":"two_squares_perim","totalPerimCm":48}],[2,"Το σχήμα στα δεξιά είναι ένα τραπέζιο με επάνω βάση 14 cm και κάτω βάση 38 cm. Το σκιασμένο τρίγωνο με βάση 38 cm και κορυφή στην επάνω βάση έχει εμβαδόν 380 cm².\n(a) Το ύψος αυτού του τραπεζίου είναι ______ cm·\n(b) Το εμβαδόν ολόκληρου του τραπεζίου είναι ______ cm².","(a) 20; (b) 520",[],"(a) Το τρίγωνο και το τραπέζιο μοιράζονται το «ίδιο ύψος»: ύψος = 380 × 2 ÷ 38 = 20 cm·\n(b) Εμβαδόν τραπεζίου = (14 + 38) × 20 ÷ 2 = 52 × 10 = 520 cm². | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό· πρόβλημα γεωμετρίας υψηλής συχνότητας στις εξετάσεις SSPA!","fill","Εύρεση ύψους και συνολικού εμβαδού τραπεζίου από το εμβαδόν εγγεγραμμένου σκιασμένου τριγώνου",{"kind":"trapezium_shaded_tri_height","topCm":14,"bottomCm":38,"triAreaCm2":380}],[1,"Μία τριγωνική εγκοπή με βάση 16 cm και ύψος 6 cm κόβεται από την κάτω ακμή ενός ορθογώνιου χαρτονιού μήκους 16 cm και πλάτους 10 cm. Το εμβαδόν του εναπομένοντος σκιασμένου μέρους είναι ______ cm².","112",[],"Εμβαδόν ορθογωνίου = 16 × 10 = 160 cm²· τριγωνική εγκοπή = 16 × 6 ÷ 2 = 48 cm²· εναπομένον εμβαδόν = 160 - 48 = 112 cm². | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Μέθοδος συμπλήρωσης/αφαίρεσης για εμβαδόν σκιασμένου σύνθετου σχήματος",{"kind":"rect_minus_tri","rectL":16,"rectW":10,"triBase":16,"triH":6}],[1,"Ένα τραπέζιο έχει εμβαδόν 120 cm², ύψος 10 cm και επάνω βάση 9 cm. Η κάτω βάση του έχει μήκος ______ cm.","15",[],"Επάνω βάση + κάτω βάση = Εμβαδόν × 2 ÷ Ύψος = 120 × 2 ÷ 10 = 24 cm· κάτω βάση = 24 - 9 = 15 cm. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Εύρεση κάτω βάσης τραπεζίου δεδομένων του εμβαδού, του ύψους και της επάνω βάσης",null],[2,"Ένα σχήμα βέλους σχεδιάζεται σε χαρτί με τετραγωνάκια (αποτελείται από ένα ορθογώνιο στέλεχος μήκους 8 cm και πλάτους 4 cm ενωμένο με μια τριγωνική αιχμή βάσης 8 cm και ύψους 5 cm). Το εμβαδόν ολόκληρου του σχήματος βέλους είναι ______ cm².","52",[],"Εμβαδόν στελέχους = 8 × 4 = 32 cm²· εμβαδόν αιχμής = 8 × 5 ÷ 2 = 20 cm²· συνολικό εμβαδόν = 32 + 20 = 52 cm². | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Διαχωρισμός σύνθετου σχήματος βέλους σε ορθογώνιο και τρίγωνο",{"kind":"arrow_polygon_area","rectL":8,"rectW":4,"triBase":8,"triH":5}],[3,"Ένας αγρότης χρησιμοποιεί 46 m συρματοπλέγματος απέναντι από έναν ευθύ πέτρινο τοίχο για να περιφράξει έναν λαχανόκηπο σε σχήμα ορθογώνιου τραπεζίου (η πλάγια πλευρά ακουμπά στον πέτρινο τοίχο, ενώ το συρματόπλεγμα σχηματίζει την επάνω βάση, την κάτω βάση και το κάθετο ύψος των 14 m). Το εμβαδόν αυτού του κήπου είναι ______ m².","224",[],"Επάνω βάση + κάτω βάση = 46 - 14 = 32 m (δεν χρειάζεται να γνωρίζουμε τα επιμέρους μήκη των δύο βάσεων!)· εμβαδόν τραπεζίου = 32 × 14 ÷ 2 = 224 m². | Οδηγία βαθμολόγησης: Αντικαταστήστε το «επάνω βάση + κάτω βάση = 32» απευθείας ως σύνολο.","fill","Τραπέζιο περιφραγμένο σε τοίχο (συνολικό σύρμα μείον το ύψος δίνει το άθροισμα των βάσεων)",null],[1,"Στο σχήμα στα δεξιά, το σημείο O είναι το κέντρο του κύκλου, το OE είναι ακτίνα 8 cm και το ευθύγραμμο τμήμα CF διέρχεται από το κέντρο O με τα δύο άκρα του πάνω στην περιφέρεια. Το μήκος του CF είναι ______ cm.","16",[],"Το ευθύγραμμο τμήμα CF διέρχεται από το κέντρο με τα δύο άκρα του στην περιφέρεια, άρα είναι διάμετρος· διάμετρος = ακτίνα × 2 = 8 × 2 = 16 cm. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Η διάμετρος ισούται με 2 φορές την ακτίνα",{"kind":"circle_parts","center":"O","radiusCm":8,"diameterSeg":"CF","radiusSeg":"OE"}],[1,"Σχετικά με τις ιδιότητες ενός κύκλου, ποια από τις παρακάτω προτάσεις είναι «λανθασμένη»;","Ένα ευθύγραμμο τμήμα που ενώνει δύο σημεία της περιφέρειας μπορεί να είναι μεγαλύτερο από τη διάμετρο",["Η διάμετρος είναι το μεγαλύτερο ευθύγραμμο τμήμα σε έναν κύκλο","Άπειρες διάμετροι μπορούν να σχεδιαστούν σε έναν κύκλο","Το άθροισμα των μηκών δύο ακτίνων ισούται με μία διάμετρο"],"Κανένα ευθύγραμμο τμήμα που ενώνει οποιαδήποτε δύο σημεία της περιφέρειας (χορδή) δεν μπορεί να είναι μεγαλύτερο από τη διάμετρο, άρα αυτή η πρόταση είναι λανθασμένη. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή της λανθασμένης πρότασης.","mc","Αναγνώριση ότι η διάμετρος είναι το μεγαλύτερο ευθύγραμμο τμήμα σε έναν κύκλο",null],[1,"Δύο όμοιοι εφαπτόμενοι κύκλοι χωρούν εφαρμοστά δίπλα-δίπλα μέσα στο ορθογώνιο ABCD. Το πλάτος BC του ορθογωνίου είναι 12 cm. Το μήκος AB του ορθογωνίου είναι ______ cm και η ακτίνα κάθε κύκλου είναι ______ cm.","24, 6",[],"Το πλάτος του ορθογωνίου ισούται με τη διάμετρο ενός κύκλου (12 cm), άρα ακτίνα = 12 ÷ 2 = 6 cm· το μήκος ισούται με δύο διαμέτρους = 12 × 2 = 24 cm. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Δύο όμοιοι κύκλοι εγγεγραμμένοι δίπλα-δίπλα σε ορθογώνιο (μήκος = 2 × πλάτος)",{"kind":"rect_two_circles","rectWidthBC":12}],[1,"Από ένα χαρτόνι σε σχήμα τραπεζίου με επάνω βάση 30 cm, κάτω βάση 60 cm και ύψος 30 cm, κόβεται ο «μεγαλύτερος» δυνατός κύκλος. Ποια είναι η διάμετρος αυτού του κύκλου σε cm;","30 cm",["15 cm","45 cm","60 cm"],"Η διάμετρος του κύκλου δεν μπορεί να υπερβαίνει το ύψος του τραπεζίου (30 cm) και η επάνω βάση είναι αρκετά πλατιά για να τον χωρέσει, άρα η μέγιστη διάμετρος είναι 30 cm. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 30 cm.","mc","Ο μεγαλύτερος κύκλος που κόβεται από τραπέζιο ή ορθογώνιο περιορίζεται από το μικρότερο ύψος/πλάτος",{"kind":"trapezium_max_circle","topCm":30,"bottomCm":60,"heightCm":30}],[2,"Το τετράγωνο στα δεξιά χωράει 4 όμοιους κύκλους εφαρμοστά στο εσωτερικό του (2 σειρές × 2 στήλες), ο καθένας με ακτίνα 5 cm. Ποιο είναι το εμβαδόν αυτού του τετραγώνου σε cm²;","400 cm²",["100 cm²","200 cm²","80 cm²"],"Διάμετρος κάθε κύκλου = 5 × 2 = 10 cm· 2 κύκλοι βρίσκονται κατά μήκος κάθε πλευράς, άρα η πλευρά του τετραγώνου = 10 × 2 = 20 cm· εμβαδόν = 20 × 20 = 400 cm². | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 400 cm²· πολύ εύκολο να ξεχαστεί ο πολλαπλασιασμός επί 2 και να γίνει σύγχυση διαμέτρου με ακτίνα, επιλέγοντας λανθασμένα 100 cm².","mc","4 όμοιοι κύκλοι εγγεγραμμένοι σε τετράγωνο (μήκος πλευράς = 4 ακτίνες!)",{"kind":"square_four_circles","radiusCm":5}],[2,"Ένας κύκλος ακτίνας 4 cm είναι σφιχτά εγγεγραμμένος μέσα σε ένα κεκλιμένο τετράγωνο ABCD (η περιφέρεια εφάπτεται και στις τέσσερις πλευρές). Το εμβαδόν του τετραγώνου ABCD είναι ______ cm².","64",[],"Είτε το τετράγωνο είναι κεκλιμένο είτε όχι, το μήκος της πλευράς του ισούται με τη διάμετρο του κύκλου = 4 × 2 = 8 cm· εμβαδόν = 8 × 8 = 64 cm². | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Τετράγωνο περιγεγραμμένο σε κύκλο (ακόμα κι όταν είναι κεκλιμένο) έχει πλευρά ίση με τη διάμετρο",{"kind":"circle_inscribed_square_outer","radiusCm":4}],[2,"Τρεις κύκλοι (μεγάλος, μεσαίος και μικρός) εφάπτονται εξωτερικά μεταξύ τους, με ακτίνες 15 cm, 10 cm και 5 cm αντίστοιχα. Τα X, Y και Z είναι τα κέντρα των τριών κύκλων, που ενώνονται για να σχηματίσουν το τρίγωνο XYZ. Ποια είναι η περίμετρος του τριγώνου XYZ σε cm;","60 cm",[],"Τα μήκη των τριών πλευρών είναι (15 + 10), (10 + 5) και (15 + 5), άρα κάθε ακτίνα μετριέται δύο φορές:\nΠερίμετρος: (15 + 10 + 5) × 2 = 30 × 2 = 60 (cm)\nΑπάντηση: Η περίμετρος του τριγώνου XYZ είναι 60 cm. | Οδηγία βαθμολόγησης: Απαιτείται οριζόντια παράσταση, μονάδα και καταληκτική πρόταση· αν ξεχαστεί ο πολλαπλασιασμός επί 2 (30 cm) χάνονται μονάδες.","word","Περίμετρος τριγώνου κέντρων τριών αμοιβαία εφαπτόμενων κύκλων = 2(r1 + r2 + r3)",{"kind":"three_tangent_circles_triangle","r1":15,"r2":10,"r3":5}],[2,"Η Σίου Τσινγκ θέλει να χρησιμοποιήσει έναν διαβήτη για να σχεδιάσει έναν κύκλο διαμέτρου 9 cm σε χαρτί σχεδίου. Τα δύο σκέλη του διαβήτη πρέπει να ανοιχτούν σε απόσταση ______ cm μεταξύ τους.","4.5 (ή 4 1/2)",[],"Η απόσταση μεταξύ των δύο σκελών του διαβήτη ισούται με την ακτίνα του κύκλου: 9 ÷ 2 = 4.5 cm. | Οδηγία βαθμολόγησης: Αν γραφτεί 9 cm (σύγχυση διαμέτρου με ακτίνα) παίρνει 0 μονάδες.","fill","Το άνοιγμα του διαβήτη ισούται με την «ακτίνα», όχι με τη διάμετρο",null],[3,"Το σχήμα στα δεξιά δείχνει 4 όμοιους κύκλους τοποθετημένους σε μια σειρά, όπου η περιφέρεια κάθε γειτονικού κύκλου διέρχεται ακριβώς από το κέντρο του διπλανού του κύκλου. Δεδομένου ότι το συνολικό μήκος AB από το αριστερότερο σημείο A έως το δεξιότερο σημείο B είναι 80 cm, ποια είναι η ακτίνα κάθε κύκλου σε cm;","16 cm",["10 cm","20 cm","12 cm"],"Οι 4 κύκλοι έχουν 3 διαστήματα από κέντρο σε κέντρο (το καθένα 1r), συν την αριστερή ακτίνα του αριστερότερου κύκλου (1r) και τη δεξιά ακτίνα του δεξιότερου κύκλου (1r), άρα AB = 3r + 2r = 5r! Επομένως r = 80 ÷ 5 = 16 cm. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 16 cm· πολλοί μαθητές υποθέτουν λανθασμένα 4 διαμέτρους (8r) ή 4 ακτίνες (4r)!","mc","Προχωρημένη ερώτηση SSPA: 4 αλληλεπικαλυπτόμενοι κύκλοι που διέρχονται από τα γειτονικά κέντρα έχουν συνολικό μήκος 5r!",{"kind":"four_overlapping_circles_line","count":4,"totalLenCm":80}],[3,"Ένα τετράγωνο έχει έναν μεγάλο κύκλο (κέντρο M) εγγεγραμμένο σε αυτό· ένας μεσαίος κύκλος (κέντρο N) είναι εγγεγραμμένος στον μεγάλο κύκλο και διέρχεται από το M· ένας μικρός κύκλος (κέντρο O) είναι εγγεγραμμένος στον μεσαίο κύκλο και διέρχεται από το N. Δεδομένου ότι η ακτίνα του μικρού κύκλου είναι 3 cm, η περίμετρος του τετραγώνου είναι ______ cm.","96",[],"Ακτίνα μικρού κύκλου 3 cm -> διάμετρος 6 cm = ακτίνα μεσαίου κύκλου· διάμετρος μεσαίου κύκλου 12 cm = ακτίνα μεγάλου κύκλου· διάμετρος μεγάλου κύκλου 24 cm = πλευρά τετραγώνου! Περίμετρος τετραγώνου = 24 × 4 = 96 cm. | Οδηγία βαθμολόγησης: Βηματικός διπλασιασμός (3 -> 6 -> 12 -> 24 -> ×4 = 96), κλασική πρόκληση SSPA!","fill","Τρεις ένθετοι κύκλοι με βηματικό διπλασιασμό (μικρή διάμετρος = μεσαία ακτίνα, μεσαία διάμετρος = μεγάλη ακτίνα)",{"kind":"nested_3_circles_in_square","smallRadiusCm":3}],[1,"Τοποθετώντας δύο «τραπέζια» με ακριβώς το ίδιο σχήμα και μέγεθος μαζί, θα σχηματίζεται πάντα ένα ______.","παραλληλόγραμμο",["τετράγωνο","ορθογώνιο","ρόμβος"],"Περιστρέφοντας το ένα τραπέζιο κατά 180° και ενώνοντάς το κατά μήκος μιας πλάγιας πλευράς προκύπτουν δύο παράλληλες οριζόντιες πλευρές ίσες με (επάνω βάση + κάτω βάση), σχηματίζοντας πάντα ένα παραλληλόγραμμο (έτσι προκύπτει και ο τύπος του εμβαδού του τραπεζίου). | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή παραλληλόγραμμο.","mc","Δύο όμοια τραπέζια μπορούν πάντα να ενωθούν για να σχηματίσουν ένα παραλληλόγραμμο",null]],"MATH-P5-16-PRISMPYR":[[1,"Μία σφαίρα έχει κέντρο O, και τα σημεία A, B, C, D και E βρίσκονται όλα στην επιφάνεια της σφαίρας. Η απόσταση μεταξύ ποιου ζεύγους σημείων «δεν είναι απαραίτητα» ίδια με των υπολοίπων;","D και E",["A και O","B και O","C και O"],"Η απόσταση από το κέντρο O έως οποιοδήποτε σημείο στην επιφάνεια της σφαίρας ισούται με την ακτίνα (OA = OB = OC)· ωστόσο, η απόσταση μεταξύ δύο σημείων της επιφάνειας D και E εξαρτάται από τις θέσεις τους και δεν ισούται απαραίτητα με την ακτίνα. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή D και E.","mc","Οι αποστάσεις από το κέντρο της σφαίρας προς σημεία της επιφάνειας είναι ίσες (όχι όμως απαραίτητα μεταξύ δύο σημείων της επιφάνειας)",{"kind":"sphere_points","center":"O","surfacePoints":["A","B","C","D","E"]}],[1,"Μία σφαίρα κόβεται οριζόντια ώστε να προκύψουν τρεις κυκλικές διατομές X, Y και Z, όπου μόνο η διατομή Y διέρχεται από το κέντρο O. (a) Ποια διατομή έχει το μεγαλύτερο εμβαδόν; Η διατομή ______· (b) Όλες οι διατομές έχουν σχήμα ______.","(a) Y; (b) κυκλικό (ή κύκλοι)",[],"Κάθε διατομή μιας σφαίρας είναι κύκλος, και αυτή που διέρχεται από το κέντρο έχει τη μεγαλύτερη ακτίνα και επομένως το μεγαλύτερο εμβαδόν. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Η διατομή από το κέντρο μιας σφαίρας έχει το μεγαλύτερο εμβαδόν",{"kind":"sphere_cross_sections","sections":["X (κοντά στην κορυφή)","Y (από το κέντρο)","Z (κοντά στη βάση)"]}],[1,"Ένας κύβος έχει ______ κορυφές, ______ έδρες και ______ ακμές συνολικά. (Πρέπει να είναι όλα σωστά για να βαθμολογηθεί)","8, 6, 12",[],"Ένας κύβος (ένα ειδικό τετραπλευρικό πρίσμα) έχει 8 κορυφές, 6 τετράγωνες έδρες και 12 ίσες ακμές. | Οδηγία βαθμολόγησης: Πρέπει να είναι όλες οι απαντήσεις σωστές για να δοθεί μονάδα.","fill","Βασικές ιδιότητες κύβου (κορυφές, έδρες, ακμές· όλα ή τίποτα)",null],[1,"Ένα εξαγωνικό πρίσμα έχει ______ ακμές, ______ έδρες και ______ κορυφές συνολικά.","18, 8, 12",[],"Για ένα n-γωνικό πρίσμα: ακμές = 3n = 18, έδρες = n + 2 = 8, κορυφές = 2n = 12. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Τύποι εξαγωνικού πρίσματος για ακμές, έδρες και κορυφές (3n, n+2, 2n)",null],[1,"Ένα στερεό (3-Δ σχήμα) έχει 12 ακμές και 7 κορυφές. Το όνομα αυτού του στερεού είναι ______.","εξαγωνική πυραμίδα",[],"Ελέγξτε τους τύπους: ένα τετραπλευρικό πρίσμα έχει 12 ακμές αλλά 8 κορυφές· μία εξαγωνική πυραμίδα έχει 2 × 6 = 12 ακμές και 6 + 1 = 7 κορυφές, άρα είναι εξαγωνική πυραμίδα! | Οδηγία βαθμολόγησης: Η απάντηση ορθογώνιο παραλληλεπίπεδο / κύβος (12 ακμές αλλά 8 κορυφές) παίρνει 0 μονάδες.","fill","Αναγνώριση πυραμίδας από 12 ακμές και 7 κορυφές",null],[1,"Όταν ένας όρθιος κύλινδρος κόβεται μία φορά «παράλληλα προς τη βάση του», τι επίπεδο (2-Δ) σχήμα είναι η διατομή που προκύπτει;","Κύκλος",["Ορθογώνιο","Τετράγωνο","Τρίγωνο"],"Η τομή ενός κυλίνδρου παράλληλα προς τη βάση του δίνει μια διατομή ίδια σε σχήμα και μέγεθος με τη βάση του, η οποία είναι κύκλος. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή Κύκλος.","mc","Οριζόντια διατομή κυλίνδρου (παράλληλη προς τη βάση)",null],[1,"Όταν ένας κώνος κόβεται οριζόντια παράλληλα προς τη βάση του, ποια από τις παρακάτω προτάσεις περιγράφει καλύτερα τη διατομή που προκύπτει σε σύγκριση με την αρχική βάση;","Επίσης κύκλος, αλλά με μικρότερο εμβαδόν",["Επίσης κύκλος, με το ίδιο εμβαδόν","Ένα τρίγωνο","Μία έλλειψη (οβάλ)"],"Ένας κώνος στενεύει προς την κορυφή του, άρα μια διατομή παράλληλη προς τη βάση έχει το ίδιο σχήμα με τη βάση (κύκλος), αλλά μικρότερο εμβαδόν όσο πλησιάζει προς την κορυφή. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή «Επίσης κύκλος, αλλά με μικρότερο εμβαδόν».","mc","Η οριζόντια διατομή κώνου έχει το ίδιο σχήμα με τη βάση αλλά μικρότερο εμβαδόν",null],[1,"Ένα κουτί χειροτεχνίας περιέχει 5 ορθογώνια και 2 πεντάγωνα, που είναι ακριβώς όλες οι έδρες ενός στερεού (3-Δ σχήματος). Αυτό το στερεό είναι ένα ______.","πενταγωνικό πρίσμα",[],"2 πεντάγωνα ως οι δύο βάσεις + 5 ορθογώνια ως παράπλευρες έδρες = πενταγωνικό πρίσμα. | Οδηγία βαθμολόγησης: Πρέπει να αναφέρεται καθαρά «πενταγωνικό πρίσμα».","fill","Αναγνώριση στερεού από 7 κομμάτια εδρών (5 ορθογώνια + 2 πεντάγωνα)",null],[1,"Σχεδιάζοντας μόνο «μία ευθεία γραμμή» πάνω σε ένα ορθογώνιο και κόβοντας κατά μήκος της, ποιο από τα παρακάτω ζεύγη σχημάτων είναι «αδύνατο» να προκύψει;","Δύο κύκλοι",["Δύο τρίγωνα","Δύο ορθογώνια","Ένα τρίγωνο και ένα τραπέζιο"],"Κόβοντας ένα πολύγωνο κατά μήκος μιας ευθείας γραμμής παράγονται μόνο ευθύγραμμα πολύγωνα και δεν μπορούν ποτέ να παραχθούν καμπύλοι κύκλοι· δύο τρίγωνα (κατά μήκος διαγωνίου), δύο ορθογώνια (παράλληλα σε πλευρά) και ένα τρίγωνο συν ένα τραπέζιο (από κορυφή προς απέναντι πλευρά) είναι όλα δυνατά. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή Δύο κύκλοι.","mc","Τεμαχισμός πολυγώνου με μία ευθεία τομή",null],[2,"Πάνω σε ένα τραπέζι υπάρχουν 10 όμοια πλαστικά ξυλάκια (ως ακμές) και 6 πλαστικές χάντρες (ως κορυφές). Χρησιμοποιώντας αυτά τα υλικά (δεν χρειάζεται να χρησιμοποιηθούν όλα), ποιοι από τους παρακάτω σκελετούς στερεών μπορούν να κατασκευαστούν;\nI. Εξαγωνική πυραμίδα  II. Τετραγωνική πυραμίδα  III. Τριγωνικό πρίσμα","Μόνο II και III",["Μόνο I","Μόνο II","I, II και III"],"Ελέγξτε τις απαιτήσεις: I. Η εξαγωνική πυραμίδα χρειάζεται 12 ξυλάκια και 7 χάντρες (δεν αρκούν!)· II. Η τετραγωνική πυραμίδα χρειάζεται 8 ξυλάκια και 5 χάντρες (αρκούν)· III. Το τριγωνικό πρίσμα χρειάζεται 9 ξυλάκια και 6 χάντρες (αρκούν). Άρα μόνο II και III. | Οδηγία βαθμολόγησης: Καταγράφετε πάντα τις απαιτούμενες ακμές και κορυφές για κάθε επιλογή ώστε να συγκρίνετε!","mc","Επάρκεια πλαστικών ξυλακιών (ακμές) και χαντρών (κορυφές) για σκελετούς στερεών (I/II/III)",null],[2,"Για μια κανονική τετραγωνική πυραμίδα: (a) η διατομή που προκύπτει κόβοντας παράλληλα προς τη βάση είναι ένα ______· (b) η διατομή που προκύπτει κόβοντας κάθετα μέσω της κορυφής κάθετα προς τη βάση είναι ένα ______.","(a) τετράγωνο (ή τετράπλευρο); (b) τρίγωνο",[],"Η βάση μιας τετραγωνικής πυραμίδας είναι τετράγωνο, άρα κόβοντας παράλληλα προς τη βάση παράγεται ένα μικρότερο τετράγωνο· κόβοντας κάθετα μέσω της κορυφής δίνει ένα ισοσκελές τρίγωνο. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Διαφορετικές διατομές τετραγωνικής πυραμίδας: παράλληλη προς τη βάση έναντι κάθετης μέσω της κορυφής",null]],"MATH-P5-15-CUBENET":[[1,"Ποιο από τα παρακάτω αναπτύγματα από 6 τετράγωνα «μπορεί» να διπλωθεί σε κύβο;","Σχήμα A",["Σχήμα B","Σχήμα C","Σχήμα D"],"Το μοτίβο 1-4-1 μπορεί να διπλωθεί σε κύβο· αναπτύγματα με σύμπλεγμα 2×2, επικαλυπτόμενες έδρες στην ίδια πλευρά ή 5 τετράγωνα στη σειρά δεν μπορούν να σχηματίσουν κλειστό κύβο. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή Σχήμα A.","mc","Έγκυρο ανάπτυγμα κύβου (1-4-1 έγκυρο· 2x2 σύμπλεγμα, 4-2 στην ίδια πλευρά, πέντε στη σειρά άκυρα)",{"kind":"cube_nets_mc","options":[{"label":"A","pattern":"1-4-1","valid":true},{"label":"B","pattern":"2x2_block","valid":false},{"label":"C","pattern":"same_side_4_2","valid":false},{"label":"D","pattern":"five_in_row","valid":false}]}],[1,"Για να φτιάξουμε ένα πλήρες ανάπτυγμα ενός «κυλίνδρου», ποιο από τα παρακάτω σύνολα επίπεδων (2-Δ) σχημάτων απαιτείται;","1 ορθογώνιο και 2 όμοιοι κύκλοι",["1 ορθογώνιο και 1 κύκλος","1 κυκλικός τομέας και 1 κύκλος","2 ορθογώνια και 2 κύκλοι"],"Ξεδιπλώνοντας την καμπύλη επιφάνεια ενός κυλίνδρου προκύπτει 1 ορθογώνιο, ενώ η επάνω και η κάτω βάση είναι 2 όμοιοι κύκλοι. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 1 ορθογώνιο και 2 όμοιοι κύκλοι.","mc","Μέρη αναπτύγματος κυλίνδρου (1 ορθογώνιο + 2 όμοιοι κύκλοι)",null],[2,"Για να κατασκευαστεί ένας σκελετός ορθογωνίου παραλληλεπιπέδου μήκους 8 cm, πλάτους 5 cm και ύψους 3 cm, ποιο είναι το συνολικό μήκος σύρματος που απαιτείται;","64 cm",["16 cm","32 cm","120 cm"],"Ένα ορθογώνιο παραλληλεπίπεδο έχει 4 ακμές για το μήκος, 4 για το πλάτος και 4 για το ύψος: συνολικό μήκος = (8 + 5 + 3) × 4 = 16 × 4 = 64 cm. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 64 cm· τα 120 cm είναι παραπλανητική απάντηση από λανθασμένο υπολογισμό του όγκου!","mc","Συνολικό μήκος των 12 ακμών σκελετού ορθογωνίου παραλληλεπιπέδου (3 ομάδες των 4 ακμών)",null],[2,"Ένα χάρτινο κουτί σε σχήμα ορθογωνίου παραλληλεπιπέδου ανοιχτό από πάνω (μήκος 10 cm, πλάτος 6 cm, ύψος 4 cm) έχει ______ έδρες συνολικά· η κατασκευή του απαιτεί 1 βάση διαστάσεων 10×6, 2 πλευρικές έδρες διαστάσεων 10×4 και ______ πλευρικές έδρες διαστάσεων 6×4.","5, 2",[],"Ένα ανοιχτό από πάνω ορθογώνιο παραλληλεπίπεδο δεν έχει επάνω έδρα, δίνοντας 5 έδρες συνολικά: 1 βάση (10×6) + 2 μπροστινή/πίσω έδρες (10×4) + 2 αριστερή/δεξιά έδρες (6×4). | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Αντιστοίχιση διαστάσεων απέναντι εδρών σε ανάπτυγμα ανοιχτού ορθογωνίου παραλληλεπιπέδου",null],[3,"Όταν ένα ανάπτυγμα «1-4-1» ενός κύβου (επάνω τετράγωνο A· μεσαία σειρά από αριστερά προς τα δεξιά B, C, D, E· κάτω τετράγωνο F) διπλωθεί σε κύβο:\n(a) Η έδρα απέναντι από την «A» είναι η έδρα ______·\n(b) Η έδρα απέναντι από τη «B» είναι η έδρα ______·\n(c) Η έδρα απέναντι από τη «C» είναι η έδρα ______.","(a) F; (b) D; (c) E",[],"Σε ένα ανάπτυγμα 1-4-1, οι έδρες που χωρίζονται από ένα τετράγωνο στην ίδια σειρά είναι απέναντι (η B απέναντι από τη D, η C απέναντι από την E), και τα επάνω και κάτω πτερύγια A και F είναι απέναντι μεταξύ τους. | Οδηγία βαθμολόγησης: Πρέπει να είναι όλες οι απαντήσεις σωστές για να δοθεί μονάδα.","fill","Εύρεση απέναντι εδρών σε ανάπτυγμα κύβου (παράλειψη ενός τετραγώνου για την απέναντι έδρα)",{"kind":"cube_net_opposite_face","pattern":"1-4-1","labels":{"top":"A","row":["B","C","D","E"],"bottom":"F"}}]],"MATH-P5-08-ALGEXPR":[[1,"Ποια από τις παρακάτω αλγεβρικές παραστάσεις είναι η απλοποιημένη μορφή του «y + y + y»;","3y",["y + 3","y/3","3 - y"],"Η πρόσθεση 3 όμοιων y ισούται με 3 × y· στην άλγεβρα το σύμβολο του πολλαπλασιασμού παραλείπεται, και γράφεται ως 3y. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 3y.","mc","Απλοποίηση αλγεβρικής παράστασης: y + y + y = 3y (όχι y + 3)",null],[1,"Απαντήστε χρησιμοποιώντας αλγεβρικές παραστάσεις: (a) Υπήρχαν 12 μπουκάλια αναψυκτικό στο ψυγείο. Ο μπαμπάς και η μαμά ήπιαν F μπουκάλια συνολικά. Έμειναν ______ μπουκάλια αναψυκτικό· (b) Ο κουμπαράς του Μινγκ Μινγκ είναι άδειος. Βάζει $m σε αυτόν κάθε μέρα. Μετά από 5 ημέρες, έχει $______ συνολικά.","(a) 12 - F; (b) 5m",[],"(a) Αρχικά μείον όσα ήπιαν = 12 - F· (b) $m ανά ημέρα × 5 ημέρες = 5m. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό· αν γραφτεί F - 12 στο (a) παίρνει 0 μονάδες· παραλείψτε το σύμβολο πολλαπλασιασμού για να γράψετε 5m στο (b).","fill","Αναπαράσταση καθημερινής αφαίρεσης και πολλαπλασιασμού με αλγεβρικές παραστάσεις",null],[1,"Ποια από τις παρακάτω αλγεβρικές παραστάσεις παριστάνει το «6 διά y, και έπειτα αφαιρέστε 2»;","6/y - 2",["6/(y - 2)","(y - 2)/6","y/6 - 2"],"Το «6 διά y» γράφεται ως 6/y, και το «έπειτα αφαιρέστε 2» αφαιρεί 2 έξω από το κλάσμα, δίνοντας 6/y - 2· το 6/(y - 2) σημαίνει 6 διά (y - 2). | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 6/y - 2.","mc","Πρώτα διαίρεση και μετά αφαίρεση έναντι πρώτα αφαίρεσης και μετά διαίρεσης (ομαδοποίηση της γραμμής κλάσματος)",null],[1,"Βρείτε την τιμή του «m / 5» ανάλογα με την τιμή του m: (a) Όταν m = 45, m / 5 = ______· (b) Όταν m = 70, m / 5 = ______.","(a) 9; (b) 14",[],"45 ÷ 5 = 9· 70 ÷ 5 = 14. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Αντικατάσταση σε αλγεβρική παράσταση",null],[2,"Ποιες από τις παρακάτω είναι «εξισώσεις»; (Γράψτε όλα τα γράμματα που αντιστοιχούν στις απαντήσεις· πρέπει να είναι όλα σωστά για να βαθμολογηθεί)\nA. 4W < 10   B. 12 ÷ 4 = 3   C. 6B = 2   D. 7 ≠ y/6   E. 5/k - 9   F. 8 = (Q - 3)/2","C, F",[],"Μία εξίσωση πρέπει να περιέχει τόσο έναν άγνωστο όσο και ένα σύμβολο ισότητας «=». Οι A και D είναι ανισότητες· η B δεν έχει άγνωστο· η E δεν έχει σύμβολο ισότητας (είναι απλώς αλγεβρική παράσταση)· μόνο οι C και F είναι εξισώσεις! | Οδηγία βαθμολόγησης: Πρέπει να είναι όλα σωστά· οι μαθητές συχνά παραβλέπουν την F επειδή ο άγνωστος βρίσκεται στο δεξί μέλος.","fill","Ορισμός εξίσωσης: πρέπει να έχει και άγνωστο και σύμβολο ισότητας (όλα ή τίποτα)",null],[1,"Ένα ισοσκελές τραπέζιο έχει επάνω βάση 8 cm, κάτω βάση 12 cm, και κάθε πλάγια πλευρά του έχει μήκος B cm. Εκφράστε την περίμετρό του ως αλγεβρική παράσταση στην απλούστερη μορφή της: ______ cm.","20 + 2B (ή 2B + 20)",[],"Περίμετρος = 8 + 12 + B + B = 20 + 2B cm. | Οδηγία βαθμολόγησης: Αφαιρούνται μονάδες / 0 μονάδες αν δεν απλοποιηθεί (8 + 12 + B + B) ή αν παραλειφθεί μία πλάγια πλευρά (20 + B).","fill","Αλγεβρική παράσταση για την περίμετρο ισοσκελούς τραπεζίου (δύο πλάγιες πλευρές = 2B)",{"kind":"isosceles_trapezium_alg","topCm":8,"bottomCm":12,"legExpr":"B"}],[2,"Ένα παραλληλόγραμμο έχει βάση 9 m, ύψος Y m και πλάγια πλευρά 6 m. Εκφράστε το εμβαδόν του ως αλγεβρική παράσταση: ______ m².","9Y",[],"Εμβαδόν παραλληλογράμμου = βάση × ύψος = 9 × Y = 9Y m² (η πλάγια πλευρά 6 m είναι περιττή). | Οδηγία βαθμολόγησης: Αν γραφτεί 6Y ή 54 παίρνει 0 μονάδες.","fill","Αλγεβρική παράσταση για το εμβαδόν παραλληλογράμμου με παραπλανητική πλάγια πλευρά",{"kind":"parallelogram_alg_area","baseM":9,"heightExpr":"Y","slantM":6}],[2,"Ένας δάσκαλος μοιράζει ένα μπουκάλι με K τυχερά αστεράκια ισόποσα στην Τσε Τσινγκ και σε 3 συμμαθητές της. Εκφράστε τον αριθμό των τυχερών αστεριών που παίρνει κάθε άτομο ως αλγεβρική παράσταση: ______.","K / 4",[],"Η Τσε Τσινγκ συν 3 συμμαθητές κάνουν 1 + 3 = 4 άτομα συνολικά, άρα κάθε άτομο παίρνει K / 4 τυχερά αστεράκια. | Οδηγία βαθμολόγησης: Αν γραφτεί K / 3 (ξεχνώντας να συμπεριλάβετε την Τσε Τσινγκ) παίρνει 0 μονάδες!","fill","Κρυμμένος αριθμός ατόμων σε αλγεβρική παράσταση: πρωταγωνίστρια συν 3 συμμαθητές (διαίρεση διά 4, όχι διά 3!)",null],[3,"Ο σημερινός δείκτης UV είναι P, ο οποίος είναι ακριβώς 2 φορές ο χθεσινός δείκτης UV· ο προβλεπόμενος αυριανός δείκτης UV είναι κατά 3 μεγαλύτερος από τον χθεσινό. Εκφράστε τον προβλεπόμενο αυριανό δείκτη UV ως αλγεβρική παράσταση: ______.","P / 2 + 3",[],"Ο σημερινός είναι 2 φορές ο χθεσινός, άρα ο χθεσινός δείκτης UV ήταν P / 2· ο αυριανός είναι κατά 3 μεγαλύτερος από τον χθεσινό, δίνοντας P / 2 + 3. | Οδηγία βαθμολόγησης: Συχνό λάθος αντιστροφής πολλαπλασίου είναι να γράφεται 2P + 3 (0 μονάδες).","fill","Αντιστροφή πολλαπλασίου για αλγεβρική έκφραση της χθεσινής ποσότητας (P ÷ 2, όχι 2P)",null],[1,"Κάθε κουτί με μολύβια περιέχει Y μολύβια. Η κα Λι αγοράζει 8 κουτιά και δίνει 5 από τα μολύβια στους μαθητές της. Η κα Λι έχει τώρα ______ μολύβια.","8Y - 5",[],"Τα 8 κουτιά περιέχουν 8Y μολύβια συνολικά· αφού δώσει 5 μολύβια, απομένουν 8Y - 5 μολύβια. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Αλγεβρική παράσταση δύο βημάτων: αγορά 8 κουτιών των Y μολυβιών και αφαίρεση 5",null]],"MATH-P5-09-EQUATION1":[[1,"Λύστε τις παρακάτω εξισώσεις: (a) 4w = 72, w = ______· (b) y / 12 = 24, y = ______.","(a) 18; (b) 288",[],"(a) w = 72 ÷ 4 = 18· (b) y = 24 × 12 = 288. | Οδηγία βαθμολόγησης: Συχνό λάθος στο (b): υπολογισμός 24 ÷ 12 = 2 (0 μονάδες).","fill","Επίλυση εξισώσεων πολλαπλασιασμού και διαίρεσης ενός βήματος",null],[1,"Λύστε την εξίσωση: y / 24 = 1 / 4, y = ______.","6",[],"Πολλαπλασιάστε και τα δύο μέλη με το 24: y = (1/4) × 24 = 6. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Επίλυση εξίσωσης ενός βήματος που περιέχει κλάσμα",null],[1,"Λύστε τις παρακάτω εξισώσεις: (a) 4H - 22 = 22, H = ______· (b) 2w - 60 = 34, w = ______.","(a) 11; (b) 47",[],"(a) 4H = 22 + 22 = 44, H = 11· (b) 2w = 34 + 60 = 94, w = 47. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό· συχνό λάθος στο (a): βλέποντας δύο 22 να τα διαγράφουν λανθασμένα σε 0!","fill","Επίλυση εξισώσεων δύο βημάτων: μεταφορά σταθερού όρου πρώτα και έπειτα διαίρεση με τον συντελεστή",null],[1,"Ο μεγάλος αδελφός έχει k αυτοκόλλητα. Η μικρή αδελφή έχει 5 περισσότερα από 2 φορές τον αριθμό των αυτοκόλλητων του μεγάλου αδελφού. Δεδομένου ότι η μικρή αδελφή έχει 31 αυτοκόλλητα, ποια από τις παρακάτω εξισώσεις μπορεί να χρησιμοποιηθεί για να βρεθεί ο αριθμός των αυτοκόλλητων του μεγάλου αδελφού;","2k + 5 = 31",["2k - 5 = 31","k/2 - 5 = 31","k/2 + 5 = 31"],"5 περισσότερα από 2 φορές τα αυτοκόλλητα του μεγάλου αδελφού είναι 2k + 5, που ισούται με τα 31 αυτοκόλλητα της μικρής αδελφής, άρα η εξίσωση είναι 2k + 5 = 31. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή 2k + 5 = 31.","mc","Επιλογή της σωστής εξίσωσης από λεκτική περιγραφή",null],[1,"Ο κ. Γουόνγκ αγοράζει 2 όμοια ντοσιέ και ένα κουτί στυλό διαρκείας που κοστίζει $30, πληρώνοντας $100 συνολικά. Πόσο κοστίζει κάθε ντοσιέ; (Λύστε με τη μέθοδο της εξίσωσης)","$35",[],"Έστω $y η τιμή κάθε ντοσιέ.\n2y + 30 = 100\n2y = 70\ny = 35\nΑπάντηση: Κάθε ντοσιέ κοστίζει $35. | Οδηγία βαθμολόγησης: Απαράβατος κανόνας βαθμολόγησης: πρέπει να οριστεί άγνωστος και να τεθεί εξίσωση· η χρήση αριθμητικής (100 - 30) ÷ 2 παίρνει 0 μονάδες για όλο το πρόβλημα!","word","Πρέπει να λυθεί με εξίσωση (ορισμός αγνώστου, σύνταξη εξίσωσης, επίλυση, καταληκτική πρόταση)",null],[2,"Η μαμά αγοράζει ένα κουτί γλυκά και τα μοιράζει ισόποσα σε δύο γυάλινα βάζα. Αφού η μεγάλη αδελφή βάλει 10 ακόμη γλυκά σε κάθε γυάλινο βάζο, κάθε βάζο έχει 38 γλυκά. Πόσα γλυκά υπήρχαν αρχικά στο κουτί; (Λύστε με τη μέθοδο της εξίσωσης)","56 γλυκά",[],"Έστω x ο αρχικός αριθμός γλυκών στο κουτί.\nx / 2 + 10 = 38\nx / 2 = 28\nx = 56\nΑπάντηση: Υπήρχαν αρχικά 56 γλυκά στο κουτί. | Οδηγία βαθμολόγησης: Πρέπει να λυθεί με εξίσωση· αφαιρέστε πρώτα το 10 πριν πολλαπλασιάσετε με το 2 (ο πολλαπλασιασμός με το 2 πρώτα χωρίς να πολλαπλασιαστεί το 10 ώστε να προκύψει x + 10 = 76 παίρνει 0 μονάδες).","word","Πρόβλημα εξίσωσης διαίρεσης δύο βημάτων (x/2 + 10 = 38)",null],[3,"Ένα ορθογώνιο έχει μήκος y cm, πλάτος 7 cm και περίμετρο 38 cm. Συντάξτε μια εξίσωση για να βρείτε το μήκος του ορθογωνίου: y = ______ cm.","12",[],"Εξίσωση: 2(y + 7) = 38 -> y + 7 = 19 -> y = 12 (cm). | Οδηγία βαθμολόγησης: Δίνεται μονάδα για έγκυρη εξίσωση και σωστή επίλυση y = 12.","fill","Εξίσωση δύο βημάτων με παρενθέσεις (2(y + 7) = 38) συνδεδεμένη με περίμετρο ορθογωνίου",null],[1,"Λύστε την εξίσωση: 5m + 18 = 63, m = ______.","9",[],"5m = 63 - 18 = 45· m = 45 ÷ 5 = 9. | Οδηγία βαθμολόγησης: Δίνεται μονάδα για τη σωστή απάντηση.","fill","Επίλυση εξίσωσης πρόσθεσης δύο βημάτων",null]],"MATH-P5-18-COMPBAR":[[1,"Παρατηρήστε προσεκτικά το παράλληλο σύνθετο ραβδόγραμμα «Πωλήσεις Γλυκών Σουπών Ζαχαροπλαστείου (Ιαν–Απρ)» (Σούπα Κόκκινων Φασολιών έναντι Σούπας Πράσινων Φασολιών, σε μπολ): Ιαν (120, 100), Φεβ (90, 140), Μαρ (160, 200), Απρ (150, 110).\n(a) Ο αριθμός των μπολ Σούπας Πράσινων Φασολιών που πωλήθηκαν τον Μάρτιο είναι 2 φορές εκείνος που πωλήθηκε τον ______·\n(b) Οι μήνες στους οποίους πωλήθηκαν λιγότερα μπολ Σούπας Πράσινων Φασολιών από Σούπα Κόκκινων Φασολιών είναι ο ______ και ο ______ (πρέπει να είναι όλα σωστά για να βαθμολογηθεί)·\n(c) Από τον Ιανουάριο έως τον Απρίλιο, πωλήθηκαν συνολικά ______ μπολ Σούπας Κόκκινων Φασολιών.","(a) Ιανουάριο (ή Ιαν); (b) Ιανουάριος, Απρίλιος (ή Ιαν, Απρ); (c) 520",[],"(a) 200 μπολ Σούπας Πράσινων Φασολιών τον Μάρτιο είναι 2 φορές τα 100 μπολ τον Ιανουάριο· (b) Ιανουάριος (100 < 120) και Απρίλιος (110 < 150)· (c) 120 + 90 + 160 + 150 = 520 μπολ. | Οδηγία βαθμολόγησης: Πρέπει να είναι όλες οι απαντήσεις στο (b) σωστές για να δοθεί μονάδα.","fill","Σύγκριση δύο σειρών σε παράλληλο σύνθετο ραβδόγραμμα",{"kind":"compound_bar_chart","style":"side_by_side","title":"Πωλήσεις Γλυκών Σουπών Ζαχαροπλαστείου (Ιαν–Απρ)","series":["Σούπα Κόκκινων Φασολιών","Σούπα Πράσινων Φασολιών"],"items":[{"label":"Ιαν","v1":120,"v2":100},{"label":"Φεβ","v1":90,"v2":140},{"label":"Μαρ","v1":160,"v2":200},{"label":"Απρ","v1":150,"v2":110}]}],[1,"Παρατηρήστε προσεκτικά το στοιβαγμένο σύνθετο ραβδόγραμμα «Ετήσια Παραγωγή Smartphone (10 000 τεμάχια)» (1ο Εξάμηνο, 2ο Εξάμηνο): 2021 (40, 35), 2022 (50, 0), 2023 (45, 55), 2024 (60, 60).\n(a) Στο 2ο εξάμηνο του ______, η εταιρεία δεν παρήγαγε καθόλου smartphone·\n(b) Η παραγωγή του 1ου εξαμήνου το 2023 αποτελεί τα ______ της συνολικής παραγωγής εκείνης της χρονιάς (στην απλούστερη μορφή).","(a) 2022; (b) 9/20",[],"(a) Η παραγωγή του 2ου εξαμήνου το 2022 είναι 0· (b) Συνολική παραγωγή το 2023 = 45 + 55 = 100 (δέκα χιλιάδες τεμάχια), άρα 1ο εξάμηνο = 45/100 = 9/20. | Οδηγία βαθμολόγησης: Αφαιρούνται μονάδες αν το (b) δεν απλοποιηθεί (45/100).","fill","Ανάγνωση συνόλων και έτους μηδενικής παραγωγής από στοιβαγμένο σύνθετο ραβδόγραμμα",{"kind":"compound_bar_chart","style":"stacked","title":"Ετήσια Παραγωγή Smartphone (10 000 τεμάχια)","series":["1ο Εξάμηνο","2ο Εξάμηνο"],"items":[{"label":"2021","v1":40,"v2":35},{"label":"2022","v1":50,"v2":0},{"label":"2023","v1":45,"v2":55},{"label":"2024","v1":60,"v2":60}]}],[1,"Σύμφωνα με το παράλληλο σύνθετο ραβδόγραμμα «Χρήση Σχολικών Εγκαταστάσεων Τον Προηγούμενο Μήνα (Επισκέψεις)»: Βιβλιοθήκη (Αγόρια 60, Κορίτσια 90), Αίθουσα Υπολογιστών (Αγόρια 80, Κορίτσια 70), Αίθουσα Μουσικής (Αγόρια 40, Κορίτσια 50), Αίθουσα Εκδηλώσεων (Αγόρια 75, Κορίτσια 45).\n(a) Ποιες δύο εγκαταστάσεις είχαν τον ίδιο «συνολικό αριθμό επισκέψεων»; (Πρέπει να είναι όλα σωστά για να βαθμολογηθεί) ______ και ______·\n(b) Τα κορίτσια έκαναν ______ περισσότερες επισκέψεις στη Βιβλιοθήκη απ' ό,τι στην Αίθουσα Μουσικής.","(a) Βιβλιοθήκη, Αίθουσα Υπολογιστών; (b) 40",[],"(a) Βιβλιοθήκη: 60 + 90 = 150, Αίθουσα Υπολογιστών: 80 + 70 = 150, που είναι ίσα· (b) 90 - 50 = 40 επισκέψεις. | Οδηγία βαθμολόγησης: Πρέπει να είναι όλες οι απαντήσεις στο (a) σωστές για να δοθεί μονάδα.","fill","Συνδυασμός αγοριών και κοριτσιών σε σύνθετο ραβδόγραμμα για την εύρεση εγκαταστάσεων με ίσα σύνολα",{"kind":"compound_bar_chart","style":"side_by_side","title":"Χρήση Σχολικών Εγκαταστάσεων Τον Προηγούμενο Μήνα (Επισκέψεις)","series":["Αγόρια","Κορίτσια"],"items":[{"label":"Βιβλιοθήκη","v1":60,"v2":90},{"label":"Αίθουσα Υπολογιστών","v1":80,"v2":70},{"label":"Αίθουσα Μουσικής","v1":40,"v2":50},{"label":"Αίθουσα Εκδηλώσεων","v1":75,"v2":45}]}],[1,"Ένα κινέζικο εστιατόριο πούλησε ντιμ σαμ τον περασμένο μήνα: Μικρά 8588 πιάτα, Μεσαία 2262 πιάτα, Μεγάλα 4896 πιάτα, Ειδικά 6933 πιάτα. Πρώτα «στρογγυλοποιήστε όλα τα δεδομένα στην πλησιέστερη χιλιάδα», έπειτα σχεδιάστε ένα εικονόγραμμα χρησιμοποιώντας 1 ● για να παριστάνει 1000 πιάτα. Πόσα ● πρέπει να σχεδιαστούν για τα Μικρά και Μεγάλα ντιμ σαμ συνολικά; ______","14",[],"Μικρά: 8588 -> 9000 (9 ●)· Μεγάλα: 4896 -> 5000 (5 ●)· συνολικά 9 + 5 = 14 ●. | Οδηγία βαθμολόγησης: Στρογγυλοποιήστε πρώτα κάθε κατηγορία πριν μετρήσετε τα σύμβολα (μην προσθέσετε πρώτα και στρογγυλοποιήσετε μετά).","fill","Στρογγυλοποίηση δεδομένων στην πλησιέστερη χιλιάδα για τη δημιουργία εικονογράμματος με 1 σύμβολο = 1000",null],[1,"Ένας υπάλληλος καταστήματος εργάστηκε 8 1/5 ώρες τη Δευτέρα, 7 ώρες την Τρίτη και 9 1/10 ώρες την Τετάρτη. Ποιος ήταν ο μέσος χρόνος εργασίας του ανά ημέρα αυτές τις τρεις ημέρες; (Δώστε την απάντηση στην απλούστερη μορφή της)","8 1/10 ώρες",[],"Μέσος όρος ανά ημέρα: (8 1/5 + 7 + 9 1/10) ÷ 3 = 24 3/10 ÷ 3 = (243/10) × (1/3) = 81/10 = 8 1/10 (ώρες)\nΑπάντηση: Ο μέσος χρόνος εργασίας του ήταν 8 1/10 ώρες ανά ημέρα. | Οδηγία βαθμολόγησης: Απαιτείται πλήρης παράσταση, απλούστερη μορφή και καταληκτική πρόταση.","word","Μέσος όρος μεικτών αριθμών (συνολικές ώρες εργασίας σε 3 ημέρες διά 3)",null],[2,"Τον Οκτώβριο, το Κατάστημα Παγωτού Υποκατάστημα A πούλησε 4 γεύσεις παγωτού: Βανίλια 240 κυπελλάκια, Σοκολάτα 310 κυπελλάκια, Φράουλα 190 κυπελλάκια και Μάνγκο 260 κυπελλάκια· το Υποκατάστημα B πούλησε 920 κυπελλάκια των ίδιων 4 γεύσεων συνολικά.\n(a) Το Υποκατάστημα A πούλησε κατά μέσο όρο ______ κυπελλάκια ανά γεύση·\n(b) Η διαφορά στις συνολικές πωλήσεις μεταξύ των δύο υποκαταστημάτων τον Οκτώβριο ήταν ______ κυπελλάκια.","(a) 250; (b) 80",[],"(a) Σύνολο Υποκαταστήματος A = 240 + 310 + 190 + 260 = 1000 κυπελλάκια, μέσος όρος ανά γεύση = 1000 ÷ 4 = 250 κυπελλάκια· (b) 1000 - 920 = 80 κυπελλάκια. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Εύρεση μέσου όρου πωλήσεων ανά γεύση για το Υποκατάστημα A και διαφοράς συνολικών πωλήσεων",null],[2,"Οι βαθμοί της Σίου Μέι στις τελικές εξετάσεις σε τέσσερα μαθήματα (άριστα 100 ανά μάθημα): Κινέζικα 82, Αγγλικά 74, Μαθηματικά 91, Γενικές Σπουδές 78. Αν οι 75–84 μονάδες αντιστοιχούν στον Βαθμό B:\n(a) Η Σίου Μέι πήρε Βαθμό B σε ______ μαθήματα·\n(b) Σε όλα τα τέσσερα μαθήματα, η Σίου Μέι έχασε ______ μονάδες συνολικά.","(a) 2; (b) 75",[],"(a) Βαθμοί στο διάστημα 75–84 είναι τα Κινέζικα (82) και οι Γενικές Σπουδές (78), 2 μαθήματα (τα Αγγλικά 74 είναι κάτω από 75)· (b) Άριστα για 4 μαθήματα = 400, σύνολο βαθμών = 82 + 74 + 91 + 78 = 325, συνολικές μονάδες που χάθηκαν = 400 - 325 = 75. | Οδηγία βαθμολόγησης: 1 μονάδα ανά κενό.","fill","Ερμηνεία βαθμολογικών κλιμάκων (75-84) και υπολογισμός συνολικών χαμένων μονάδων από βαθμούς εξετάσεων",null],[3,"Την περασμένη εβδομάδα, δύο υποκαταστήματα ενός ζαχαροπλαστείου πούλησαν τσιζκέικ ($45 το καθένα) και τούρτες μάνγκο ($38 η καθεμία): το υποκατάστημα Central πούλησε 60 τσιζκέικ και 50 τούρτες μάνγκο· το υποκατάστημα Causeway Bay πούλησε 48 τσιζκέικ και 65 τούρτες μάνγκο. Τα συνολικά έσοδα από αυτούς τους δύο τύπους γλυκών στα δύο υποκαταστήματα διέφεραν κατά $______.","30",[],"Υποκατάστημα Central = 60 × 45 + 50 × 38 = 2700 + 1900 = $4600· υποκατάστημα Causeway Bay = 48 × 45 + 65 × 38 = 2160 + 2470 = $4630· διαφορά = 4630 - 4600 = $30. | Οδηγία βαθμολόγησης: Υπολογίστε με ακρίβεια κάθε σταθμισμένο άθροισμα πριν αφαιρέσετε.","fill","Συνδυασμός δεδομένων πωλήσεων με τιμές μονάδας για την εύρεση διαφοράς εσόδων μεταξύ δύο υποκαταστημάτων",null]],"MATH-P5-17-BEARING":[[2,"Η Σίου Μέι στέκεται κοιτάζοντας Νοτιοανατολικά. Αφού στρίψει αριστερά κατά μία ορθή γωνία, προς ποια κατεύθυνση κοιτάζει τώρα η «πλάτη» της;","Νοτιοδυτικά",["Νοτιοανατολικά","Βορειοανατολικά","Βορειοδυτικά"],"Κοιτάζοντας Νοτιοανατολικά και στρίβοντας αριστερά κατά 90° (αριστερόστροφα) κοιτάζει Βορειοανατολικά· όταν κοιτάζει Βορειοανατολικά, η «πλάτη» της κοιτάζει Νοτιοδυτικά! | Οδηγία βαθμολόγησης: Δίνεται μονάδα για την επιλογή Νοτιοδυτικά· αν αγνοηθεί η «πλάτη» οδηγεί στη λάθος επιλογή Βορειοανατολικά.","mc","Επανάληψη 8 σημείων του ορίζοντα: στροφή κατά ορθή γωνία και ερώτηση για την κατεύθυνση της πλάτης",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P5"][tid] = B["P5"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P5"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "el") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
