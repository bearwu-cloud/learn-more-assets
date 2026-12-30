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
