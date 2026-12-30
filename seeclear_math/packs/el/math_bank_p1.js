(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['el']=r.LM_MATH_BANKS_BY_LANG['el']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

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
      var vals = [tens, ones], lbls = ['Δ', 'Μ'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'κηρομπογιές') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← Αριστερά</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">Δεξιά →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['Κυρ', 'Δευ', 'Τρί', 'Τετ', 'Πέμ', 'Παρ', 'Σάβ'];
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Δες το διπλανό πλαίσιο των 10. Πόσες κουκκίδες υπάρχουν συνολικά;',
        n + ' κουκκίδες', [(n + 1) + ' κουκκίδες', (n - 1) + ' κουκκίδες', (n - 10) + ' κουκκίδες'],
        'Το αριστερό πλαίσιο είναι γεμάτο με 10 κουκκίδες, το δεξί έχει ' + (n - 10) + ' κουκκίδες, άρα συνολικά ' + n + ' κουκκίδες.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'Συμπλήρωσε το κενό μετρώντας μπροστά: ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + ', τι πρέπει να μπει στο □;',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        'Μετράμε μπροστά προσθέτοντας 1 κάθε φορά: ' + (start + 1) + ' ακολουθείται από το ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'Συμπλήρωσε το κενό μετρώντας αντίστροφα: ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □, τι πρέπει να μπει στο □;',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        'Μετράμε αντίστροφα αφαιρώντας 1 κάθε φορά και παίρνουμε ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, 'Ποιος από τους παρακάτω αριθμούς είναι «περιττός»;',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        'Όταν κάνουμε ζευγάρια ανά δύο και περισσεύει 1, ο αριθμός είναι περιττός (το ψηφίο των μονάδων είναι 1, 3, 5, 7, 9), άρα το ' + odd + ' είναι περιττός.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, 'Ποιος από τους παρακάτω αριθμούς είναι «άρτιος»;',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        'Όταν κάνουμε ζευγάρια ανά δύο και δεν περισσεύει κανένα, ο αριθμός είναι άρτιος (το ψηφίο των μονάδων είναι 0, 2, 4, 6, 8), άρα το ' + even + ' είναι άρτιος.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, 'Μέτρημα μπροστά ανά δύο: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □, τι πρέπει να μπει στο □;',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        'Πρόσθεση 2 κάθε φορά: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, 'Συμπλήρωσε τα κενά ακολουθώντας το μοτίβο των μονών αριθμών: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □, τι πρέπει να μπει στο □;',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        'Οι διαδοχικοί μονοί αριθμοί αυξάνονται κατά 2 κάθε φορά: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, 'Ανάμεσα στους τέσσερις αριθμούς « ' + a + ', ' + b + ', 9, ' + (a - 2) + ' », ποιος είναι ο 【μεγαλύτερος】;',
        String(b), [String(a), '9', String(a - 2)],
        'Όσο πιο μετά βρίσκεται ένας αριθμός στη μέτρηση, τόσο μεγαλύτερος είναι, άρα ο ' + b + ' είναι ο μεγαλύτερος.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Αμέσως πριν και μετά το « ' + n + ' », ποιοι είναι οι δύο γειτονικοί αριθμοί;',
        (n - 1) + ' και ' + (n + 1), [(n - 2) + ' και ' + (n + 2), n + ' και ' + (n + 1), (n - 1) + ' και ' + (n + 2)],
        'Ο προηγούμενος αριθμός είναι το ' + n + ' − 1 = ' + (n - 1) + ', και ο επόμενος αριθμός είναι το ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, '1 δεκάδα και ' + u + ' μονάδες μαζί πόσο κάνουν;',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, 'Από πόσες «δεκάδες» αποτελείται ο αριθμός «20»;',
        '2 δεκάδες', ['20 δεκάδες', '1 δεκάδα', '10 δεκάδες'],
        '10 + 10 = 20, άρα το 20 αποτελείται από 2 δεκάδες.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', 'δεκατέσσερα', 'σαράντα', 'ένα δεκατέσσερα', 'έντεκα'], ['17', 'δεκαεπτά', 'εβδομήντα', 'ένα επτά', 'έντεκα'], ['19', 'δεκαεννέα', 'ενενήντα', 'ένα εννέα', 'δώδεκα']]);
      return H.mkQ(1, 'Γράψε τον αριθμό « ' + pack[0] + ' » ολογράφως (με λέξεις):',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' διαβάζεται « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, 'Από το 1 έως το 10 (συμπεριλαμβανομένων του 1 και του 10), πόσοι «ζυγοί» αριθμοί υπάρχουν συνολικά;',
        '5 αριθμοί', ['4 αριθμοί', '6 αριθμοί', '10 αριθμοί'],
        'Οι ζυγοί αριθμοί είναι 2, 4, 6, 8, 10 — ακριβώς 5 αριθμοί!',
        { mode: 'fill', trap: 'Παράλειψη του τελευταίου ζυγού αριθμού 10 στο διάστημα' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, 'Υπάρχει ένας αριθμός μεγαλύτερος από το 15, αλλά μικρότερος από το 19, και είναι «μονός» αριθμός. Ποιος είναι αυτός ο αριθμός;',
        '17', ['16', '18', '15'],
        'Ανάμεσα στο 15 και το 19 βρίσκονται το 16, το 17 και το 18, από τα οποία μόνο το 17 είναι μονός!',
        { mode: 'fill', trap: 'Φιλτράρισμα μονών/ζυγών αριθμών και διαστήματος με πολλαπλά κριτήρια' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 παιδιά περιμένουν στην ουρά για παγωτό και ο Γιώργος είναι στη «5η θέση». Πόσα παιδιά βρίσκονται 【μπροστά】 από τον Γιώργο;',
        '4 παιδιά', ['5 παιδιά', '3 παιδιά', '8 παιδιά'],
        'Το να είναι 5ος σημαίνει ότι μπροστά του υπάρχουν 5 - 1 = 4 παιδιά (το 1ο, 2ο, 3ο και 4ο)!',
        { mode: 'fill', trap: 'Στη Ν-οστή θέση υπάρχουν Ν - 1 άτομα μπροστά' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' παιδιά στέκονται στην ουρά και η Μαρία είναι από μπροστά στη θέση ' + pos + ' . Πόσα παιδιά βρίσκονται 【πίσω】 από τη Μαρία;',
        behind + ' παιδιά', [(behind + 1) + ' παιδιά', (pos - 1) + ' παιδιά', pos + ' παιδιά'],
        'Αφαιρούμε τη Μαρία και τα ' + pos + ' παιδιά μπροστά της: ' + tot + ' − ' + pos + ' = ' + behind + ' παιδιά!',
        { mode: 'fill', trap: 'Πλήθος πίσω στην ουρά = σύνολο μείον τη θέση' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, 'Μέτρησε 【αντίστροφα】 ανά δύο: ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □, τι πρέπει να μπει στο □;',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'Στην αντίστροφη μέτρηση αφαιρούμε 2 κάθε φορά: ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (πρόσεξε να μην προσθέσεις 2 κατά λάθος!).',
        { mode: 'fill', trap: 'Σύγχυση αντίστροφης μέτρησης με πρόσθεση στην αύξουσα μέτρηση' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, 'Βάλε στη σειρά τους αριθμούς «13, 9, 20, 16» από τον 【μεγαλύτερο στον μικρότερο】 (σωστό μόνο αν είναι όλοι στη σωστή σειρά):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        'Από τον μεγαλύτερο στον μικρότερο: 20 > 16 > 13 > 9 (πρόσεξε ότι η ερώτηση ζητά από τον μεγαλύτερο στον μικρότερο!).',
        { mode: 'mc', trap: 'Παράβλεψη της φοράς από τον μεγαλύτερο στον μικρότερο' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(Γρίφος) Τα παιδιά περιμένουν στην ουρά για βραβεία. Μπροστά από τον Νίκο υπάρχουν ' + front + ' συμμαθητές και πίσω του υπάρχουν ' + back + ' συμμαθητές. Πόσοι συμμαθητές είναι 【συνολικά】 σε αυτή την ουρά; (Μην ξεχάσεις να μετρήσεις και τον ίδιο τον Νίκο!)',
        tot + ' παιδιά', [(front + back) + ' παιδιά', (front + back - 1) + ' παιδιά', (tot + 1) + ' παιδιά'],
        front + ' + ' + back + ' + 1 (ο ίδιος ο Νίκος) = ' + tot + ' παιδιά!',
        { mode: 'word', trap: 'Ξέχασμα προσθήκης του ίδιου του προσώπου στο σύνολο της ουράς' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(Γρίφος) Οι μαθητές στέκονται σε μια σειρά για φωτογραφία. Μετρώντας από αριστερά, η Ελένη είναι στη θέση ' + L + ' και μετρώντας από δεξιά, η Ελένη είναι στη θέση ' + R + ' . Πόσοι μαθητές είναι συνολικά σε αυτή τη σειρά; (Πρόσεξε ότι η Ελένη μετρήθηκε δύο φορές!)',
        tot + ' παιδιά', [(L + R) + ' παιδιά', (L + R + 1) + ' παιδιά', (tot - 1) + ' παιδιά'],
        L + ' + ' + R + ' − 1 = ' + tot + ' μαθητές (η Ελένη μετρήθηκε διπλά, άρα πρέπει να αφαιρέσουμε 1!).',
        { mode: 'word', trap: 'Αφαίρεση του διπλομετρημένου προσώπου κατά την πρόσθεση τακτικών θέσεων από αριστερά και δεξιά' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, 'Ανάλυσε το 10 σε δύο μέρη: το 10 χωρίζεται σε ' + a + ' και □. Πόσο είναι το □;',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' και ' + b + ' δίνουν 10.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' και ' + b + ' πόσο κάνουν μαζί;',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' μπορεί να χωριστεί σε ' + a + ' και πόσο;',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' μπορεί να χωριστεί σε ' + a + ' και πόσο;',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ', άρα χωρίζεται σε ' + a + ' και ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' μπορεί να χωριστεί σε δύο ίσους αριθμούς: ' + tot + ' = □ + □. Πόσο είναι το □;',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 και ' + u + ' πόσο κάνουν μαζί;',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'Υπάρχουν ' + tot + ' μήλα μοιρασμένα σε ένα κόκκινο και ένα κίτρινο καλάθι. Στο κόκκινο καλάθι μπήκαν ' + a + ' μήλα. Πόσα μπήκαν στο κίτρινο καλάθι;',
        b + ' μήλα', [(b + 1) + ' μήλα', (b - 1) + ' μήλα', (tot + a) + ' μήλα'],
        tot + ' χωρίζεται σε ' + a + ' και ' + b + ', άρα στο κίτρινο καλάθι υπάρχουν ' + b + ' μήλα.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, 'Ποιο από τα παρακάτω ζεύγη αριθμών δίνει ακριβώς « ' + tot + '"?',
        a + ' και ' + b, [a + ' και ' + (b + 1), (a - 1) + ' και ' + b, (a + 1) + ' και ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, 'Κοίτα το πλαίσιο των 10 στη διπλανή εικόνα. Υπάρχουν ήδη ' + n + ' κουκκίδες. Πόσες ακόμα πρέπει να προσθέσουμε για να γεμίσει ακριβώς με 10;',
        need + ' κουκκίδες', [n + ' κουκκίδες', (need + 1) + ' κουκκίδες', (need - 1) + ' κουκκίδες'],
        'Μέτρησε τα κενά τετράγωνα (ή υπολόγισε 10 - ' + n + ')= ' + need + ' κουκκίδες.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' και ' + b + ' πόσο κάνουν μαζί;',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, 'Μοιράζουμε 15 καραμέλες στα δύο αδέλφια. Ο μεγάλος αδελφός παίρνει ' + a + ' καραμέλες. Πόσες παίρνει η μικρή αδελφή;',
        b + ' κουκκίδες', [(b + 1) + ' κουκκίδες', (b - 1) + ' κουκκίδες', (tot + a) + ' κουκκίδες'],
        'Το 15 χωρίζεται σε ' + a + ' και ' + b + ', άρα η αδελφή παίρνει ' + b + ' κουκκίδες.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, 'Ποιο από τα παρακάτω ζεύγη αριθμών 【δεν】 κάνει 10;',
        '4 και 7', ['3 και 7', '2 και 8', '4 και 6'],
        '4 + 7 = 11 ≠ 10, ενώ τα άλλα τρία ζεύγη κάνουν 10.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, 'Χώρισε το ' + tot + ' σε τρία μέρη: ' + a + ', ' + b + ' και □. Ποιος αριθμός πρέπει να μπει στο τετραγωνάκι □;',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'Πρώτα πρόσθεσε τα δύο γνωστά μέρη: ' + a + ' + ' + b + ' = ' + (a + b) + ' · το τρίτο μέρος = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: 'Παράλειψη αφαίρεσης του δεύτερου μέρους στην ανάλυση τριών αριθμών' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, 'Μοιράζουμε 6 καραμέλες στον μεγάλο και στον μικρό αδελφό (ο καθένας παίρνει τουλάχιστον 1 καραμέλα). Με πόσους διαφορετικούς τρόπους μπορούμε να τις μοιράσουμε;',
        '5 τρόποι (1 και 5, 2 και 4, 3 και 3, 4 και 2, 5 και 1)', ['3 τρόποι', '6 τρόποι', '4 τρόποι'],
        'Ο μεγάλος αδελφός μπορεί να πάρει 1, 2, 3, 4 ή 5 καραμέλες — συνολικά 5 τρόποι!',
        { mode: 'mc', trap: 'Όλοι οι διατεταγμένοι συνδυασμοί διανομής σε δύο άτομα' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, 'Μπορούμε να μοιράσουμε ' + odd + ' βόλους εξίσου σε δύο άτομα (χωρίς να κόψουμε κάποιον βόλο), ώστε να πάρουν ακριβώς τον ίδιο αριθμό;',
        'Όχι, επειδή το ' + odd + ' είναι μονός αριθμός και μετά τη μοιρασιά θα περισσέψει σίγουρα 1 βόλος',
        ['Ναι, ο καθένας παίρνει ' + Math.floor(odd / 2) + ' βόλους χωρίς να περισσέψει κανένας', 'Ναι, επειδή όλοι οι αριθμοί μεγαλύτεροι από 10 μοιράζονται εξίσου', 'Ναι, ο καθένας παίρνει 5 βόλους'],
        'Μόνο οι ζυγοί αριθμοί μπορούν να μοιραστούν σε δύο ίσους ακέραιους· οι μονοί αφήνουν πάντα υπόλοιπο 1!',
        { mode: 'mc', trap: 'Ένας μονός αριθμός δεν μπορεί να διαιρεθεί ακριβώς σε δύο ίσα ακέραια μέρη' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, 'Ένας αριθμός χωρίζεται σε ' + a + ' και ' + b + '. Αν τον χωρίσουμε σε 10 και □, πόσο είναι το □;',
        String(tot - 10), [String(tot), String(a), String(b)],
        'Ο αρχικός αριθμός είναι ' + a + ' + ' + b + ' = ' + tot + ', και αν χωριστεί σε 10 και ' + (tot - 10) + '!',
        { mode: 'fill', trap: 'Πρώτα σύνθεση του αρχικού αριθμού και μετά νέα ανάλυση' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, 'Στο κουτί υπάρχουν ' + n + ' μολύβια, όλα μοιρασμένα σε μια κόκκινη και μια μπλε θήκη. Αν στην κόκκινη θήκη μπήκαν ' + n + ' μολύβια, πόσα υπάρχουν στην μπλε θήκη;',
        '0 μολύβια', ['1 μολύβι', n + ' μολύβια', (n - 1) + ' μολύβια'],
        n + ' μπορεί να χωριστεί σε ' + n + ' και 0, άρα η μπλε θήκη είναι άδεια (0 μολύβια).',
        { mode: 'fill', trap: 'Ανάλυση αριθμού που περιλαμβάνει το 0' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, 'Μοιράζουμε 10 καραμέλες στον Γιώργο και τη Μαρία, έτσι ώστε ο Γιώργος να πάρει «2 καραμέλες περισσότερες» από τη Μαρία. Πόσες καραμέλες παίρνει ο καθένας;',
        'Γιώργος 6 καραμέλες, Μαρία 4 καραμέλες', ['Γιώργος 7 καραμέλες, Μαρία 3 καραμέλες', 'Γιώργος 5 καραμέλες, Μαρία 5 καραμέλες', 'Γιώργος 8 καραμέλες, Μαρία 2 καραμέλες'],
        '6 + 4 = 10 και 6 - 4 = 2, που ικανοποιεί πλήρως τη συνθήκη!',
        { mode: 'mc', trap: 'Ανάλυση με συνθήκες (άθροισμα 10 και διαφορά 2)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(Γρίφος) Βάλε το « ' + pack[0] + ' » ως άθροισμα τριών «διαδοχικών ακεραίων» (που διαφέρουν κατά 1). Ποιοι είναι αυτοί οι τρεις αριθμοί;',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' διαφέρουν διαδοχικά κατά 1 και το άθροισμά τους ισούται ακριβώς με ' + pack[0] + '!',
        { mode: 'mc', trap: 'Ανάλυση σε τρεις διαδοχικούς ακεραίους' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(Γρίφος) Δίνεται ότι ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ', και ● = ' + b + '. Πόσο κάνει ☆ + ▲;',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: 'Αντικατάσταση συμβόλων σε δύο βήματα' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, 'Υπολόγισε: 9 + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Συμπλήρωση της δεκάδας: χώρισε το ' + b + ' σε 1 και ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Συμπλήρωση δεκάδας: ' + a + ' + ' + (10 - a) + ' = 10, συν ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Αφαίρεση από τη δεκάδα: χώρισε το ' + a + ' σε 10 και ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Αφαίρεση από τη δεκάδα: 10 - ' + b + ' = ' + (10 - b) + ', και πρόσθεσε τις μονάδες ' + (a - 10) + ' για να πάρεις ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        'Πρόσθεση μονάδων: ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', συν 10 δίνει ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        'Αφαίρεση μονάδων, κρατώντας το 1 στις δεκάδες: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Πρώτα υπολόγισε ' + a + ' + ' + c + ' = 10, συν ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'Πρώτα υπολόγισε ' + a + ' − ' + b + ' = 10, και μετά 10 - ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, 'Όταν υπολογίζεις 8 + ' + b + ' με τη μέθοδο «συμπλήρωσης δεκάδας», σε ποιους δύο αριθμούς πρέπει πρώτα να χωρίσεις το ' + b + ' ώστε το 8 να γίνει 10;',
        '2 και ' + (b - 2), ['1 και ' + (b - 1), '3 και ' + (b - 3), '8 και ' + b],
        'Το 8 χρειάζεται 2 για να γίνει 10, οπότε χωρίζουμε το ' + b + ' σε 2 και ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ' είχε αρχικά ' + a + ' καραμέλες και η μαμά της τής έδωσε άλλες ' + b + ' καραμέλες. Πόσες καραμέλες έχει τώρα συνολικά;',
        tot + ' κουκκίδες', [(tot - 1) + ' κουκκίδες', (tot + 1) + ' κουκκίδες', Math.abs(a - b) + ' κουκκίδες'],
        a + ' + ' + b + ' = ' + tot + ' κουκκίδες.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, 'Σε ένα πιάτο υπάρχουν ' + a + ' μπισκότα και το σκυλάκι έφαγε κρυφά ' + b + ' . Πόσα μπισκότα έμειναν στο πιάτο;',
        rem + ' μπισκότα', [(rem + 1) + ' μπισκότα', (rem - 1) + ' μπισκότα', (a + b) + ' μπισκότα'],
        a + ' − ' + b + ' = ' + rem + ' μπισκότα.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, 'Συμπλήρωσε το κενό: ' + a + ' + □ = ' + tot + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: 'Εύρεση αγνώστου προσθετέου με αφαίρεση' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, 'Συμπλήρωσε το κενό: ' + a + ' − □ = ' + b + ', τι αριθμός πρέπει να μπει στο κουτάκι □; (Πρόσεξε να μην κάνεις πρόσθεση κατά λάθος!)',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Αφαιρετέος = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: 'Λάθος χρήση πρόσθεσης για εύρεση αγνώστου αφαιρετέου' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' Υπάρχουν ' + a + ' αυτοκόλλητα, και σε σύγκριση με ' + p[1] + ' έχει «περισσότερα» κατά ' + diff + ' αυτοκόλλητα. ' + p[1] + ' πόσα αυτοκόλλητα έχει;',
        b + ' αυτοκόλλητα', [(a + diff) + ' αυτοκόλλητα', (b + 1) + ' αυτοκόλλητα', (b - 1) + ' αυτοκόλλητα'],
        p[0] + ' έχει περισσότερα, άρα ' + p[1] + ' έχει λιγότερα: ' + a + ' − ' + diff + ' = ' + b + ' αυτοκόλλητα (όταν βλέπεις «περισσότερα», μην προσθέτεις αμέσως!).',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση: αφαίρεση αντί πρόσθεσης στο «περισσότερα»' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' Υπάρχουν ' + a + ' ξυλομπογιές, και σε σύγκριση με ' + p[1] + ' έχει «λιγότερες» κατά ' + diff + ' ξυλομπογιές. ' + p[1] + ' πόσες ξυλομπογιές έχει;',
        b + ' μολύβια', [Math.abs(a - diff) + ' μολύβια', (b - 1) + ' μολύβια', (b + 1) + ' μολύβια'],
        p[0] + ' έχει λιγότερες, άρα ' + p[1] + ' έχει περισσότερες: ' + a + ' + ' + diff + ' = ' + b + ' ξυλομπογιές (όταν βλέπεις «λιγότερες», μην αφαιρείς αμέσως!).',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση: πρόσθεση αντί αφαίρεσης στο «λιγότερες»' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'Πάνω στο τραπέζι υπάρχουν ' + a + ' μήλα, ' + b + ' πορτοκάλια και ' + c + ' αυτοκινητάκια. Πόσα ΦΡΟΥΤΑ υπάρχουν συνολικά πάνω στο τραπέζι;',
        tot + ' μήλα', [(tot + c) + ' μήλα', (a + c) + ' μήλα', (b + c) + ' μήλα'],
        'Τα αυτοκινητάκια δεν είναι φρούτα! Τα φρούτα είναι συνολικά ' + a + ' + ' + b + ' = ' + tot + ' μήλα.',
        { mode: 'fill', trap: 'Περισσευούμενη πληροφορία (παραπλανητικά δεδομένα)' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, 'Κάνε τις δύο πλευρές ίσες: ' + a + ' + ' + b + ' = ' + c + ' + □, τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        'Αριστερή πλευρά = ' + sum + ', δεξιά πλευρά ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (μη βάλεις κατευθείαν το άθροισμα ' + sum + ' μέσα στο □!).',
        { mode: 'fill', trap: 'Ισορροπία ισότητας: λάθος μεταφορά του αθροίσματος της αριστερής πλευράς' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(Πρόβλημα) Σε ένα σχολικό λεωφορείο υπήρχαν αρχικά ' + start + ' μαθητές. Στη στάση κατέβηκαν ' + off + ' μαθητές και ανέβηκαν ' + on + ' μαθητές. Πόσοι μαθητές βρίσκονται τώρα στο σχολικό λεωφορείο;',
        ans + ' παιδιά', [(start - off) + ' παιδιά', (start + off + on) + ' παιδιά', (ans + 1) + ' παιδιά'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' μαθητές.',
        { mode: 'word', trap: 'Πρόβλημα δύο βημάτων (πρώτα αφαίρεση, μετά πρόσθεση)' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(Γρίφος) Ο Γιώργος έφαγε ' + eaten + ' φράουλες και στο πιάτο έμειναν ' + left + ' φράουλες. Πόσες φράουλες υπήρχαν ΑΡΧΙΚΑ στο πιάτο;',
        orig + ' κουκκίδες', [Math.abs(eaten - left) + ' κουκκίδες', (orig - 1) + ' κουκκίδες', (orig + 1) + ' κουκκίδες'],
        'Πρόσθεσε όσες έφαγε και όσες έμειναν: ' + eaten + ' + ' + left + ' = ' + orig + ' φράουλες (όταν βλέπεις «έφαγε», μην αφαιρείς μηχανικά!).',
        { mode: 'word', trap: 'Εύρεση αρχικής ποσότητας αντίστροφα (πρόσθεση αντί αφαίρεσης)' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'Υπήρχαν 5 μπισκότα στο πιάτο και φαγώθηκαν όλα. Πόσα μπισκότα υπάρχουν τώρα στο πιάτο;',
        '0 μπισκότα', ['1 μπισκότο', '5 μπισκότα', '10 μπισκότα'],
        'Όταν φαγωθούν όλα, σημαίνει «καθόλου», το οποίο συμβολίζεται με τον αριθμό 0.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        'Κάθε αριθμός συν 0 ισούται πάντα με τον ίδιο τον αριθμό ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, 'Υπολόγισε: 0 + ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        'Όταν αφαιρείς 0 δεν παίρνεις τίποτα, οπότε η απάντηση παραμένει ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        'Όταν αφαιρούμε δύο ίδιους αριθμούς, το αποτέλεσμα είναι πάντα 0.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, 'Τι σημαίνει η ένδειξη «0» στην αριστερή άκρη ενός χάρακα;',
        'Το «σημείο εκκίνησης» για τη μέτρηση μήκους', ['Αυτός ο χάρακας είναι χαλασμένος', 'Το μήκος είναι 10 εκατοστά', 'Σημείο που δεν χρειάζεται ευθυγράμμιση'],
        'Εκτός από το «καθόλου», στον χάρακα το 0 δείχνει επίσης το «σημείο εκκίνησης» της μέτρησης.', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, 'Από τους τέσσερις αριθμούς «0, 3, 1, 5», ποιος είναι ο ΜΙΚΡΟΤΕΡΟΣ;',
        '0', ['1', '3', '5'],
        'Το 0 είναι μικρότερο και από το 1, άρα το 0 είναι ο μικρότερος.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, 'Υπολόγισε: 0 + 0 - 0 =',
        '0', ['1', '2', '3'],
        '0 συν 0 πλην 0 κάνει πάλι 0.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'Συμπλήρωσε τη σειρά με αύξουσα σειρά: 0, □, 2, 3, 4. Τι αριθμός πρέπει να μπει στο κουτάκι □;',
        '1', ['0', '5', '10'],
        'Ο επόμενος αριθμός μετά το 0 είναι το 1.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, 'Στον αριθμό «20», ποιος είναι ο ρόλος του «0» στη θέση των μονάδων;',
        'Δείχνει ότι δεν υπάρχουν μονάδες και κρατά τη θέση των μονάδων (αν διαγραφεί, γίνεται 2!)',
        ['Δεν έχει κανέναν ρόλο και μπορεί να διαγραφεί', 'Δείχνει ότι υπάρχουν 20 μονάδες', 'Δείχνει ότι λείπει 1'],
        'Το 0 στις μονάδες κρατά τη θέση, ώστε το 2 να μένει στις δεκάδες και να συμβολίζει το 20.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, 'Στα μαθηματικά, ο αριθμός «0» είναι μονός ή ζυγός;',
        'Ζυγός', ['Μονός', 'Και μονός και ζυγός', 'Αριθμός μεγαλύτερος από το 1'],
        'Το 0 διαιρείται ακριβώς με το 2 και απέχει κατά 2 από το 2, 4, 6, άρα το 0 είναι ζυγός!', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'Ένα στυλό κοστίζει ' + p + ' ευρώ και ο Γιώργος πλήρωσε ακριβώς ' + p + ' ευρώ. Πόσα ευρώ ρέστα πρέπει να του δώσει ο πωλητής;',
        '0 ευρώ', ['1 ευρώ', p + ' ευρώ', '10 ευρώ'],
        p + ' − ' + p + ' = 0 ευρώ.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, 'Συμπλήρωσε το κενό: ' + a + ' - □ = 0, τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(a), ['0', '1', String(a - 1)],
        'Μόνο όταν αφαιρείς τον ίδιο αριθμό παίρνεις 0: ' + a + ' − ' + a + ' = 0 (μη βάλεις 0 κατά λάθος!).',
        { mode: 'fill', trap: 'Λάθος απάντηση 0 στο a - □ = 0' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, 'Συμπλήρωσε το κενό: ' + a + ' − □ = ' + a + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        '0', [String(a), '1', String(a - 1)],
        'Μόνο όταν αφαιρείς 0 δεν αλλάζει η τιμή: ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'Λάθος απάντηση a στο a - □ = a' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, 'Τον χειμώνα στο χιονισμένο βουνό, το θερμόμετρο δείχνει «0°C». Τι σημαίνει αυτό;',
        'Η θερμοκρασία έφτασε τους 0 βαθμούς, όπου παγώνει το νερό (πολύ κρύο)',
        ['Δεν υπάρχει καθόλου θερμοκρασία', 'Ο καιρός είναι πολύ ζεστός', 'Το θερμόμετρο είναι χαλασμένο'],
        'Οι 0°C στο θερμόμετρο είναι το σημείο πήξης (σημείο αναφοράς), δεν σημαίνει «καθόλου θερμοκρασία»!',
        { mode: 'mc', trap: 'Το 0 στο θερμόμετρο είναι σημείο αναφοράς και όχι «καθόλου»' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, 'Σύγκρινε το «9 - 9» με το «0 + 1». Ποια πράξη έχει μεγαλύτερο αποτέλεσμα;',
        'Το 0 + 1 είναι μεγαλύτερο', ['Το 9 - 9 είναι μεγαλύτερο', 'Είναι ίσα', 'Και τα δύο είναι 0'],
        '9 - 9 = 0 και 0 + 1 = 1, άρα το 0 + 1 είναι μεγαλύτερο.',
        { mode: 'mc', trap: 'Σύγκριση αποτελεσμάτων πράξεων με το 0' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, 'Συμπλήρωσε το κενό: ' + a + ' − ' + b + ' - □ = 0, τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', και μετά αφαίρεσε ' + c + ' γίνεται ακριβώς 0!',
        { mode: 'fill', trap: 'Εύκολο λάθος με 0 σε αφαίρεση ως το 0' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, 'Μετρώντας από το «0» έως το «10» (μαζί με το 0 και το 10), πόσους ακέραιους αριθμούς μετρήσαμε συνολικά;',
        '11 αριθμοί', ['10 αριθμοί', '9 αριθμοί', '12 αριθμοί'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 — υπάρχει και το 0, άρα είναι συνολικά 11 αριθμοί!',
        { mode: 'fill', trap: 'Παράλειψη του 0 κατά το μέτρημα από το 0 έως το 10' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(Γρίφος) Με τις κάρτες ψηφίων «0» και «6» φτιάχνουμε έναν διψήφιο αριθμό. Ποιον διψήφιο αριθμό μπορούμε μόνο να φτιάξουμε; Γιατί δεν μπορούμε να γράψουμε «06»;',
        'Μόνο το 60, γιατί οι δεκάδες (το πρώτο ψηφίο) ενός διψήφιου αριθμού δεν μπορεί να είναι 0',
        ['Μπορούμε να φτιάξουμε δύο διψήφιους αριθμούς: το 60 και το 06', 'Μπορούμε να φτιάξουμε μόνο το 06', 'Δεν μπορούμε να φτιάξουμε κανέναν διψήφιο αριθμό'],
        'Το «06» με πρώτο ψηφίο το 0 είναι στην πραγματικότητα ο μονοψήφιος αριθμός 6, όχι διψήφιος, άρα μπορούμε να φτιάξουμε μόνο το 60!',
        { mode: 'mc', trap: 'Απαγορεύεται το 0 στις δεκάδες διψήφιου αριθμού' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(Πρόβλημα) Στο κουτί υπήρχαν αρχικά ' + a + ' κόκκινες μπάλες και ' + b + ' κίτρινες μπάλες. Ο γυμναστής πήρε όλες τις μπάλες για το μάθημα και έβαλε πίσω 0 μπάλες. Πόσες μπάλες έμειναν τελικά στο κουτί; Πόσες μπάλες πήρε συνολικά;',
        'Έμειναν 0, πήρε ' + tot + ' μήλα', ['Έμειναν ' + tot + ' μπάλες, πήρε 0 μπάλες', 'Έμειναν 0, πήρε ' + a + ' μήλα', 'Έμεινε 1, πήρε ' + (tot - 1) + ' μήλα'],
        'Σύνολο μπαλών = ' + a + ' + ' + b + ' = ' + tot + ' μπάλες· τις πήρε όλες, άρα έμειναν 0.',
        { mode: 'mc', trap: 'Διπλή ερώτηση: υπόλοιπο και σύνολο που αφαιρέθηκε' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, 'Κοίταξε τις χάντρες στον άβακα της εικόνας και γράψε τον διψήφιο αριθμό που δείχνει:',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        'Οι δεκάδες έχουν ' + t + ' χάντρες και οι μονάδες έχουν ' + u + ' χάντρες, που σημαίνει ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' δεκάδες και ' + u + ' μονάδες μαζί πόσο κάνουν;',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Στον διψήφιο αριθμό « ' + num + ' », ποιο είναι το ψηφίο των δεκάδων και ποιο των μονάδων;',
        'Δεκάδες: ' + t + ', μονάδες: ' + u, ['Δεκάδες: ' + u + ', μονάδες: ' + t, 'Δεκάδες: ' + (t * 10) + ', μονάδες: ' + u, 'Δεκάδες: 1, μονάδες: ' + u],
        'Αριστερά είναι οι δεκάδες (' + t + '), δεξιά είναι οι μονάδες (' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Ανάμεσα στους τέσσερις αριθμούς « ' + num + ' », ποια είναι η αξία του ψηφίου « ' + t + ' »;',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' είναι στις δεκάδες και αντιπροσωπεύει ' + t + ' δεκάδες, δηλαδή ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, 'Μετρώντας ανά 10: ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □, τι πρέπει να μπει στο □;',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        'Προσθέτουμε 10 κάθε φορά: ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, 'Μετρώντας ανά 5: ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □, τι πρέπει να μπει στο □;',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        'Προσθέτουμε 5 κάθε φορά: ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, 'Πόσο κάνουν 10 «δεκάδες» μαζί;',
        '100', ['10', '20', '1 000'],
        '10 δεκάδες = 100.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, 'Σύγκρινε το « ' + a + ' » και το « ' + b + ' ». Ποιος αριθμός είναι μεγαλύτερος;',
        String(b), [String(a), 'Είναι ίσοι', 'Δεν μπορούν να συγκριθούν'],
        'Συγκρίνουμε πρώτα τις δεκάδες: ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ', άρα το ' + b + ' είναι μεγαλύτερο (μην κοιτάς μόνο το 9 στις μονάδες!).', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, 'Ποιος είναι ο αμέσως επόμενος αριθμός μετά το «99»;',
        '100', ['98', '90', '101'],
        '99 + 1 = 100 (ο μικρότερος τριψήφιος αριθμός).', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, 'Ποιος από τους παρακάτω αριθμούς είναι «περιττός»;',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        'Οι αριθμοί με μονάδες 1, 3, 5, 7, 9 είναι περιττοί (μονοί), άρα ' + odd + ' είναι περιττός.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', 'σαράντα επτά', 'εβδομήντα τέσσερα', 'τέσσερα επτά', 'τετρακόσια επτά'], ['80', 'ογδόντα', 'μηδέν οκτώ', 'οκτώ μηδέν', 'οκτακόσια'], ['93', 'ενενήντα τρία', 'τριάντα εννέα', 'εννέα τρία', 'εννιακόσια τρία']]);
      return H.mkQ(1, 'Γράψε τον αριθμό « ' + pack[0] + ' » ολογράφως:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' διαβάζεται « ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, 'Ποιος είναι ο «μεγαλύτερος διψήφιος αριθμός» και ποιος ο «μικρότερος διψήφιος αριθμός»;',
        '99 και 10', ['100 και 10', '99 και 11', '98 και 10'],
        'Ο μικρότερος διψήφιος είναι το 10 και ο μεγαλύτερος το 99.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, 'Αμέσως πριν και μετά το « ' + tens + ' », ποιος ακέραιος είναι αμέσως πριν; (Προσοχή στην αλλαγή δεκάδας!)',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (Μην απαντήσεις κατά λάθος ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: 'Αφαίρεση 10 αντί για 1 πριν από στρογγυλή δεκάδα' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, 'Χρησιμοποιώντας τις κάρτες ψηφίων « ' + a + ' » και το « ' + b + ' » για να φτιάξεις διψήφιους αριθμούς, κατά πόσο είναι μεγαλύτερος ο «μεγαλύτερος διψήφιος» από τον «μικρότερο διψήφιο»;',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'Ο μεγαλύτερος είναι ' + (b * 10 + a) + ', ο μικρότερος είναι ' + (a * 10 + b) + ', η διαφορά είναι ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'Σχηματισμός μέγιστου και ελάχιστου διψήφιου και εύρεση διαφοράς' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, 'Στον διψήφιο αριθμό « ' + d + '' + d + ' », κατά πόσο μεγαλύτερη είναι η αξία του αριστερού « ' + d + ' » από το δεξί « ' + d + ' »;',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        'Το αριστερό ' + d + ' στις δεκάδες αντιπροσωπεύει ' + (d * 10) + ', ενώ το δεξί ' + d + ' στις μονάδες αντιπροσωπεύει ' + d + ', άρα είναι μεγαλύτερο κατά ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: 'Ίδιο ψηφίο με διαφορετική αξία στις δεκάδες και τις μονάδες' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, 'Στις δύο στήλες του άβακα (δεκάδες και μονάδες), αν βάλουμε όλες τις 5 χάντρες, ποιος είναι ο «μικρότερος διψήφιος αριθμός» που μπορούμε να δείξουμε;',
        '14', ['50', '05', '23'],
        'Οι δεκάδες ενός διψήφιου πρέπει να έχουν τουλάχιστον 1 χάντρα και οι υπόλοιπες 4 μπαίνουν στις μονάδες, άρα ο μικρότερος διψήφιος είναι το 14 (το 05 δεν είναι διψήφιος!).',
        { mode: 'fill', trap: 'Ελάχιστος διψήφιος στον άβακα: τουλάχιστον 1 χάντρα στις δεκάδες' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, 'Ποιος από τους παρακάτω αριθμούς είναι πιο κοντά στο 70;',
        '68', ['62', '75', '80'],
        'Το 68 απέχει μόνο 2 από το 70 (πιο κοντά από το 75 που απέχει 5 και το 62 που απέχει 8!).',
        { mode: 'mc', trap: 'Εύρεση κοντινότερου αριθμού με υπολογισμό της διαφοράς' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, 'Βάλε τους αριθμούς «58, 85, 50, 80» σε σειρά από τον μικρότερο στον μεγαλύτερο:',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'Συγκρίνουμε πρώτα τις δεκάδες και μετά τις μονάδες: 50 < 58 < 80 < 85.',
        { mode: 'mc', trap: 'Διάταξη διψήφιων αριθμών με αντεστραμμένα ψηφία' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(Γρίφος) Στον «πίνακα αριθμών 1 έως 100» με 10 αριθμούς σε κάθε σειρά, ακριβώς κάτω από τον αριθμό ' + n + ' βρίσκεται ο αριθμός ' + (n + 10) + '. Ποιος αριθμός βρίσκεται στο κελί διαγώνια κάτω δεξιά από τον αριθμό ' + n + ' ;',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        'Κάτω 1 θέση προσθέτουμε 10 (' + (n + 10) + ') και δεξιά 1 θέση προσθέτουμε 1, άρα παίρνουμε ' + (n + 11) + '!',
        { mode: 'fill', trap: 'Πίνακας 1–100: κάτω +10, δεξιά +1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(Γρίφος) Σε έναν διψήφιο αριθμό «το ψηφίο των μονάδων είναι κατά 3 μεγαλύτερο από το ψηφίο των δεκάδων». Ποιος είναι ο μεγαλύτερος διψήφιος αριθμός που ισχύει αυτό;',
        '69', ['96', '58', '79'],
        'Το ψηφίο των μονάδων μπορεί να είναι το πολύ 9, άρα οι δεκάδες = 9 - 3 = 6, οπότε ο μεγαλύτερος είναι το 69 (το 96 έχει τις δεκάδες κατά 3 μεγαλύτερες από τις μονάδες, το αντίθετο!).',
        { mode: 'mc', trap: 'Μονάδες κατά 3 μεγαλύτερες από δεκάδες: μην αντιστρέψεις το 69 σε 96' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        'Μονάδες με μονάδες, δεκάδες με δεκάδες: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        'Ευθυγραμμίζουμε μονάδες κάτω από μονάδες και προσθέτουμε: ' + a + ' + ' + b + ' = ' + ans + ' (μην το προσθέσεις στις δεκάδες!).', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        'Προσθέτουμε μόνο τις δεκάδες, οι μονάδες μένουν ίδιες: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        'Μονάδες: ' + u + ' + ' + b + ' = ' + (u + b) + ' (συμπληρώνουν 10, άρα 1 κρατούμενο στις δεκάδες), και έχουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Οι μονάδες φτάνουν το 10, 1 κρατούμενο στις δεκάδες: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Μονάδες: ' + u1 + ' + ' + u2 + ' = 10, γράφουμε 0 στις μονάδες και 1 κρατούμενο στις δεκάδες, άρα ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, 'Χωρίς να κάνεις πράξεις, με ποια από τις παρακάτω εκφράσεις έχει το ίδιο αποτέλεσμα το « ' + a + ' + ' + b + ' »;',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        'Αντιμεταθετική ιδιότητα της πρόσθεσης: αν αλλάξουμε τη σειρά των προσθετέων, το άθροισμα δεν αλλάζει.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Στρογγυλοποιούμε πρώτα: ' + a + ' + ' + c + ' = 40, και προσθέτουμε ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, 'Ένα βιβλίο κοστίζει ' + p1 + ' ευρώ και μια κασετίνα κοστίζει ' + p2 + ' ευρώ. Πόσα ευρώ κοστίζουν μαζί;',
        tot + ' ευρώ', [(tot - 10) + ' ευρώ', Math.abs(p1 - p2) + ' ευρώ', (tot + 10) + ' ευρώ'],
        p1 + ' + ' + p2 + ' = ' + tot + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, 'Η τάξη Α1 έχει ' + c1 + ' μαθητές και η τάξη Α2 έχει ' + c2 + ' μαθητές. Πόσους μαθητές έχουν μαζί οι δύο τάξεις;',
        tot + ' παιδιά', [(tot - 10) + ' παιδιά', (tot + 10) + ' παιδιά', (tot - 1) + ' παιδιά'],
        c1 + ' + ' + c2 + ' = ' + tot + ' μαθητές.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, 'Ένα κουτί μπισκότα έχει ' + a + ' μπισκότα. Αν αγοράσουμε 2 κουτιά, πόσα μπισκότα θα έχουμε συνολικά;',
        ans + ' μπισκότα', [(a + 2) + ' μπισκότα', (ans - 10) + ' μπισκότα', (ans + 2) + ' μπισκότα'],
        a + ' + ' + a + ' = ' + ans + ' μπισκότα.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        'Διαδοχικό κρατούμενο από τις μονάδες και τις δεκάδες, το αποτέλεσμα είναι ακριβώς 100.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'Ο Γιώργος, όταν υπολόγιζε το « ' + a + ' + ' + b + ' », το έγραψε κατά λάθος « ' + wrong + ' », γιατί πρόσθεσε το ' + b + ' στις δεκάδες! Ποια είναι η σωστή απάντηση;',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' είναι μονοψήφιος αριθμός που ευθυγραμμίζεται με τις μονάδες, ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Λάθος ευθυγράμμιση μονοψήφιου κάτω από τις δεκάδες' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' + ' + b + ' = (προσοχή, στις δεκάδες πρέπει να προστεθεί το 1 κρατούμενο από τις μονάδες!)',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Μονάδες: ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' , 1 κρατούμενο· δεκάδες: ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', άρα παίρνουμε ' + ans + '。',
        { mode: 'fill', trap: 'Παράλειψη του κρατούμενου 1 στις δεκάδες' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' Υπάρχουν ' + a + ' αυτοκόλλητα αστεράκια· σε σύγκριση με ' + p[1] + ' έχει «λιγότερες» κατά ' + diff + ' κουκκίδες. ' + p[1] + ' πόσα έχει;',
        b + ' κουκκίδες', [(a - diff) + ' κουκκίδες', (b - 10) + ' κουκκίδες', (b + 10) + ' κουκκίδες'],
        p[0] + ' έχει λιγότερες, άρα ' + p[1] + ' έχει περισσότερα, άρα κάνουμε πρόσθεση: ' + a + ' + ' + diff + ' = ' + b + ' (μην αφαιρείτε όταν βλέπετε «λιγότερα»!).',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση: πρόσθεση αντί αφαίρεσης στο «λιγότερες»' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, 'Ένα ανθοπωλείο πούλησε ' + out + ' ηλιοτρόπια και του έμειναν ' + left + ' ηλιοτρόπια. Πόσα ηλιοτρόπια είχε 【αρχικά】 το ανθοπωλείο;',
        orig + ' ηλιοτρόπια', [Math.abs(left - out) + ' ηλιοτρόπια', (orig - 10) + ' ηλιοτρόπια', (orig + 10) + ' ηλιοτρόπια'],
        'Προσθέτουμε όσα πουλήθηκαν και όσα έμειναν: ' + out + ' + ' + left + ' = ' + orig + ' ηλιοτρόπια!',
        { mode: 'fill', trap: 'Λανθασμένη αφαίρεση λόγω «πούλησε» (για τον αρχικό αριθμό προσθέτουμε)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'Συμπλήρωσε το κενό: □ - ' + a + ' = ' + b + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'Μειωτέος = Διαφορά + Αφαιρετέος = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: 'Για να βρούμε τον μειωτέο χρησιμοποιούμε πρόσθεση' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'Η μαμά είχε αρχικά ' + a + ' αυγά και σήμερα αγόρασε «μία ντουζίνα» αυγά. Πόσα αυγά έχει τώρα συνολικά;',
        tot + ' αυγά', [(a + 6) + ' αυγά', (a + 10) + ' αυγά', (tot - 10) + ' αυγά'],
        'Μία ντουζίνα = 12 αυγά· ' + a + ' + 12 = ' + tot + ' αυγά!',
        { mode: 'fill', trap: 'Κρυφή ποσότητα (μία ντουζίνα = 12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(Πρόβλημα) Ο Νίκος αγόρασε ένα κουτί κηρομπογιές αξίας ' + a + ' €, ένα μπλοκ ζωγραφικής αξίας ' + b + ' € και μία γόμα αξίας ' + c + ' €. Πόσα ευρώ πρέπει να πληρώσει συνολικά;',
        tot + ' ευρώ', [(a + b) + ' ευρώ', (tot - 10) + ' ευρώ', (tot + 10) + ' ευρώ'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' ευρώ.',
        { mode: 'word', trap: 'Πρόσθεση τριών διψήφιων αριθμών με πολλαπλά κρατούμενα' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(Γρίφος) Στην πρόσθεση «3★ + ▲7 = 85» (όπου τα ★ και ▲ αντιπροσωπεύουν από ένα ψηφίο), ποια είναι οι τιμές των ★ και ▲;',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        'Κοιτάμε τις μονάδες: το ★ + 7 λήγει σε 5, άρα ★ = 8 (8 + 7 = 15, κρατούμενο 1)· κοιτάμε τις δεκάδες: 3 + ▲ + 1 = 8 → ▲ = 4 (επαλήθευση: 38 + 47 = 85)!',
        { mode: 'mc', trap: 'Παράλειψη του κρατούμενου 1 στις δεκάδες σε κρυπτάριθμο' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Αφαιρούμε μονάδες από μονάδες και δεκάδες από δεκάδες: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        'Ευθυγραμμίζουμε τις μονάδες και αφαιρούμε, οι δεκάδες μένουν ίδιες: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        'Αφαιρούμε μόνο τις δεκάδες, οι μονάδες μένουν ίδιες: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        'Οι μονάδες δεν φτάνουν, δανειζόμαστε 1 δεκάδα (= 10 μονάδες) από τις δεκάδες: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        'Οι μονάδες δανείζονται 1 και γίνονται ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ', οι δεκάδες μειώνονται κατά 1 και γίνονται ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', άρα παίρνουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, 'Υπολόγισε: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        'Δανειζόμαστε 1 δεκάδα, γίνεται 10 - ' + b + ' = ' + (10 - b) + ', οι δεκάδες μειώνονται κατά 1, άρα έχουμε ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, 'Υπολόγισε: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, 'Υπάρχουν ' + a + ' κόκκινα μπαλόνια και ' + b + ' μπλε μπαλόνια. Πόσα περισσότερα είναι τα κόκκινα μπαλόνια από τα μπλε;',
        diff + ' μήλα', [(a + b) + ' μήλα', (diff + 10) + ' μήλα', (diff - 10) + ' μήλα'],
        a + ' − ' + b + ' = ' + diff + ' μήλα.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, 'Ένα εικονογραφημένο βιβλίο κοστίζει ' + p + ' €. Αν δώσουμε 50 €, πόσα ρέστα πρέπει να πάρουμε;',
        change + ' ευρώ', [(change + 10) + ' ευρώ', p + ' ευρώ', (change - 1) + ' ευρώ'],
        '50 − ' + p + ' = ' + change + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        'Αφού μειωθούν κατά 1, η διαφορά στις δεκάδες είναι 0 και δεν γράφεται· το αποτέλεσμα είναι ο μονοψήφιος αριθμός ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, 'Υπολόγισε: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', και έπειτα αφαιρούμε ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, 'Ένα βιβλίο ιστοριών έχει συνολικά ' + tot + ' σελίδες. Ο Γιώργος έχει ήδη διαβάσει ' + read + ' σελίδες. Πόσες σελίδες μένουν αδιάβαστες;',
        rem + ' σελίδες', [(rem + 10) + ' σελίδες', (tot + read) + ' σελίδες', (rem - 1) + ' σελίδες'],
        tot + ' − ' + read + ' = ' + rem + ' σελίδες.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, 'Υπολόγισε: ' + a + ' − ' + b + ' = (Συχνή παγίδα: όταν οι μονάδες δεν φτάνουν, δανειζόμαστε από τις δεκάδες· μην αντιστρέφετε κάνοντας ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        'Μονάδες: ' + u1 + ' δεν φτάνει για να αφαιρέσουμε ' + u2 + ', πρέπει να δανειστούμε 1 από τις δεκάδες: ' + a + ' − ' + b + ' = ' + ans + ' (αν αφαιρέσουμε ανάποδα θα βγει λανθασμένα ' + wrong + '!)。',
        { mode: 'fill', trap: 'Αφαίρεση με δανεισμό: αντιστροφή μεγάλου με μικρό' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, 'Υπολόγισε: 100 - ' + b + ' = (Προσοχή: οι δεκάδες μετά τον δανεισμό γίνονται 9!)',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Το 100 με δανεισμό γίνεται 90 + 10· στις μονάδες 10 - ' + (b % 10) + ', στις δεκάδες 9 - ' + Math.floor(b / 10) + ', άρα παίρνουμε ' + ans + '。',
        { mode: 'fill', trap: 'Αφαίρεση διψήφιου από 100: παράλειψη μετατροπής των δεκάδων σε 9' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' Υπάρχουν ' + a + ' €, και σε σχέση με ' + p[1] + ' έχει «περισσότερα» κατά ' + diff + ' ευρώ. ' + p[1] + ' πόσα ευρώ έχει;',
        b + ' ευρώ', [(a + diff) + ' ευρώ', (b + 10) + ' ευρώ', (b - 10) + ' ευρώ'],
        p[0] + ' έχει περισσότερα, άρα ' + p[1] + ' έχει λιγότερα: ' + a + ' − ' + diff + ' = ' + b + ' € (μην προσθέτετε αυτόματα επειδή βλέπετε «περισσότερα»!).',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση: αφαίρεση αντί πρόσθεσης στο «περισσότερα»' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, 'Συμπλήρωσε το κενό: ' + a + ' − □ = ' + b + ', τι αριθμός πρέπει να μπει στο κουτάκι □;',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Λανθασμένη χρήση πρόσθεσης για άγνωστο αφαιρετέο' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'Η μαμά είναι φέτος ' + mom + ' ετών και η Μαρία είναι φέτος ' + kid + ' ετών. 【Μετά από 5 χρόνια】, πόσα χρόνια μεγαλύτερη θα είναι η μαμά από τη Μαρία;',
        diff + ' χρόνια', [(diff + 5) + ' χρόνια', (diff - 5) + ' χρόνια', (diff + 10) + ' χρόνια'],
        'Και οι δύο μεγαλώνουν ταυτόχρονα κατά 5 χρόνια, άρα η διαφορά ηλικίας δεν αλλάζει ποτέ! ' + mom + ' − ' + kid + ' = ' + diff + ' χρόνια (μην προσθέσετε πάλι 5!).',
        { mode: 'fill', trap: 'Η διαφορά ηλικίας δεν αλλάζει με τα χρόνια' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'Ο μπαμπάς έδωσε 50 € για να αγοράσει έναν καφέ των ' + p1 + ' € και ένα σάντουιτς των ' + p2 + ' €. Πόσα ρέστα πρέπει να πάρει;',
        rem + ' ευρώ', [(p1 + p2) + ' ευρώ', (50 - p1) + ' ευρώ', (rem + 10) + ' ευρώ'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' ευρώ.',
        { mode: 'fill', trap: 'Διαδοχική αφαίρεση δύο ειδών για εύρεση ρέστων' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(Πρόβλημα) Στο βιβλιοπωλείο μια σχολική τσάντα κοστίζει ' + p1 + ' € και ένα παγούρι κοστίζει ' + p2 + ' €. Η μαμά έχει 100 € για να αγοράσει αυτά τα δύο είδη. Πόσα ρέστα πρέπει να πάρει;',
        rem + ' ευρώ', [(p1 + p2) + ' ευρώ', (100 - p1) + ' ευρώ', (rem + 10) + ' ευρώ'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' ευρώ.',
        { mode: 'word', trap: 'Διαδοχική αφαίρεση δύο ειδών από 100 €' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(Γρίφος) Στην αφαίρεση «7★ - 28 = ▲5», ποια ψηφία αντιπροσωπεύουν τα ★ και ▲;',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        'Κοιτάμε τις μονάδες: ★ - 8 = 5, άρα δανειζόμαστε 1 από τις δεκάδες και γίνεται 13 - 8 = 5, οπότε ★ = 3· στις δεκάδες το 7 μειώνεται κατά 1 και γίνεται 6, 6 - 2 = 4, οπότε ▲ = 4 (επαλήθευση: 73 - 28 = 45)!',
        { mode: 'mc', trap: 'Κρυπτάριθμος αφαίρεσης: παράλειψη αφαίρεσης του 1 που δανείστηκαν οι μονάδες' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, 'Κοίταξε τον χάρακα στην εικόνα: πόσα εκατοστά (cm) είναι το μήκος αυτής της κηρομπογιάς;',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        'Το αριστερό άκρο ευθυγραμμίζεται με τα 0 cm και το δεξί άκρο με τα ' + len + ' cm, άρα το μήκος είναι ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'κηρομπογιές') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, 'Ποια είναι η συντομογραφία της μονάδας μήκους «εκατοστό»;',
        'cm', ['kg', 'mL', 'km'],
        'Η συντομογραφία του εκατοστού είναι cm (centimetre).', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, 'Ποιο από τα παρακάτω αντικείμενα έχει μήκος πιο κοντά στο «1 εκατοστό (1 cm)»;',
        'Το πλάτος του νυχιού ενός μαθητή', ['Το μήκος ενός λεωφορείου', 'Το μήκος του πίνακα της τάξης', 'Το ύψος ενός θρανίου'],
        'Το πλάτος του νυχιού είναι περίπου 1 εκατοστό· μας βοηθά να θυμόμαστε το 1 cm!', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, 'Κοίταξε τον χάρακα στην εικόνα: πόσα εκατοστά είναι το μήκος αυτού του μολυβιού;',
        len + ' εκατοστά', [(len + 1) + ' εκατοστά', (len - 1) + ' εκατοστά', '9 εκατοστά'],
        'Μετράμε από τα 0 cm μέχρι τα ' + len + ' cm, δηλαδή ' + len + ' εκατοστά.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Μολύβι') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, 'Η κόκκινη χάρτινη λωρίδα έχει μήκος ' + a + ' cm και η κίτρινη χάρτινη λωρίδα έχει μήκος ' + b + ' cm. Αν τις ενώσουμε στη σειρά (χωρίς να καλύπτει η μία την άλλη), πόσα cm θα είναι το συνολικό τους μήκος;',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'Η κορδέλα Α έχει μήκος ' + a + ' εκατοστά και η κορδέλα Β έχει μήκος ' + b + ' εκατοστά. Πόσα εκατοστά μακρύτερη είναι η κορδέλα Α από την κορδέλα Β;',
        diff + ' εκατοστά', [(a + b) + ' εκατοστά', (diff + 1) + ' εκατοστά', (diff - 1) + ' εκατοστά'],
        a + ' − ' + b + ' = ' + diff + ' εκατοστά.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'Μία κορδέλα είχε αρχικά μήκος ' + a + ' cm. Αφού κόψουμε ' + cut + ' cm, πόσα cm μένουν;',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'Όταν μετράμε το μήκος ενός μολυβιού με χάρακα, πού πρέπει να ευθυγραμμίσουμε τη μία άκρη του για να διαβάσουμε εύκολα το μήκος;',
        'Στην ένδειξη «0» (με τον χάρακα ίσια και κολλητά στο μολύβι)',
        ['Στην ένδειξη «1» και διαβάζουμε κατευθείαν τον αριθμό στο δεξί άκρο', 'Βάζουμε τον χάρακα λοξά', 'Στην άκρη του χάρακα όπου δεν υπάρχουν διαβαθμίσεις'],
        'Συνήθως ευθυγραμμίζουμε τη μία άκρη του αντικειμένου με το «0» και κρατάμε τον χάρακα ίσια!', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, 'Το κόκκινο μολύβι έχει μήκος 12 cm, το μπλε 9 cm και το πράσινο 15 cm. Ποιο μολύβι είναι το πιο μακρύ και ποιο το πιο κοντό;',
        'Το πράσινο είναι το πιο μακρύ, το μπλε το πιο κοντό', ['Το πράσινο είναι το πιο μακρύ, το κόκκινο το πιο κοντό', 'Το κόκκινο είναι το πιο μακρύ, το μπλε το πιο κοντό', 'Το μπλε είναι το πιο μακρύ, το πράσινο το πιο κοντό'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'Ο Γιώργος μέτρησε το γραφείο με «πιθαμές» και το βρήκε 5 πιθαμές, ενώ ο μπαμπάς μέτρησε το ίδιο γραφείο και το βρήκε 3 πιθαμές. Γιατί είναι διαφορετικά τα αποτελέσματα;',
        'Επειδή το χέρι του καθενός έχει διαφορετικό μέγεθος· χρειαζόμαστε μια τυποποιημένη μονάδα μέτρησης (όπως το εκατοστό)',
        ['Επειδή το γραφείο μίκρυνε', 'Επειδή ο μπαμπάς μέτρησε λάθος', 'Επειδή ο Γιώργος μέτρησε λάθος'],
        'Οι αυθαίρετες μονάδες διαφέρουν από άτομο σε άτομο, γι\' αυτό πρέπει να χρησιμοποιούμε τυποποιημένες μονάδες όπως το «εκατοστό (cm)»!', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, 'Κάθε συνδετήρας έχει μήκος 3 cm. Μία οδοντόβουρτσα έχει το ίδιο μήκος με ' + n + ' συνδετήρες στη σειρά. Πόσα cm είναι το μήκος της οδοντόβουρτσας;',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' φορές το 3 cm μαζί = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, 'Περίπου πόσα εκατοστά είναι το μήκος μιας συνηθισμένης μικρής γόμας;',
        '4 εκατοστά', ['40 εκατοστά', '100 εκατοστά', '0 εκατοστά'],
        'Μια συνηθισμένη γόμα έχει μήκος περίπου 3 έως 5 εκατοστά.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, 'Κοίταξε την εικόνα: αυτός ο χάρακας είναι σπασμένος αριστερά! Η γόμα ξεκινά από τα « ' + start + ' cm» και το δεξί της άκρο φτάνει στα « ' + end + ' cm». Πόσα cm είναι το πραγματικό μήκος της γόμας;',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        'Με σπασμένο χάρακα αφαιρούμε πάντα «τέλος μείον αρχή»: ' + end + ' − ' + start + ' = ' + len + ' cm (μην διαβάζετε κατευθείαν τον αριθμό του δεξιού άκρου ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, 'γόμα'), trap: 'Σπασμένος χάρακας: λανθασμένη ανάγνωση μόνο του τέλους' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, 'Κοίταξε την εικόνα: ο Κώστας ευθυγράμμισε το «1 cm» του χάρακα με το αριστερό άκρο του μολυβιού, και το δεξί άκρο σταμάτησε στα « ' + end + ' cm». Πόσα cm είναι το πραγματικό μήκος αυτού του μολυβιού;',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        'Η μέτρηση ξεκινά από το 1 cm και όχι από το 0! Πραγματικό μήκος = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'Μολύβι'), trap: 'Μέτρηση από το 1 cm: παράλειψη αφαίρεσης του 1' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, 'Δύο βαμβακερά σχοινιά έχουν και τα δύο τα άκρα τους ευθυγραμμισμένα στα 0 cm και στα 8 cm, αλλά το σχοινί Α είναι «τεντωμένο ίσια» ενώ το σχοινί Β είναι «κυματιστό». Ποιο σχοινί είναι στην πραγματικότητα πιο μακρύ;',
        'Το σχοινί Β (το κυματιστό) είναι πιο μακρύ', ['Έχουν το ίδιο μήκος', 'Το σχοινί Α (το τεντωμένο) είναι πιο μακρύ', 'Δεν μπορούμε να κρίνουμε'],
        'Αν τεντώσουμε το κυματιστό σχοινί Β, σίγουρα θα ξεπεράσει τα 8 cm, άρα το σχοινί Β είναι στην πραγματικότητα πιο μακρύ!',
        { mode: 'mc', trap: 'Με ευθυγραμμισμένα άκρα, το κυματιστό σχοινί είναι πιο μακρύ' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, 'Από το σχολείο μέχρι το πάρκο υπάρχουν 3 δρόμοι: ο δρόμος A είναι ίσιος, ενώ ο δρόμος B και ο δρόμος C κάνουν στροφές. Ποιος δρόμος έχει τη μικρότερη απόσταση;',
        'Ο δρόμος A (ο ίσιος δρόμος)', ['Ο δρόμος B', 'Διαδρομή C', 'Και οι τρεις είναι εξίσου κοντές'],
        'Η «ευθεία γραμμή» είναι η συντομότερη απόσταση ανάμεσα σε δύο σημεία!',
        { mode: 'mc', trap: 'Ευθεία: η συντομότερη απόσταση μεταξύ δύο σημείων' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, 'Το κόκκινο σχοινί έχει μήκος ' + a + ' cm και είναι «πιο κοντό» από το μπλε σχοινί κατά ' + diff + ' cm. Πόσα cm είναι το μήκος του μπλε σχοινιού;',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        'Εφόσον το κόκκινο είναι πιο κοντό, το μπλε είναι πιο μακρύ: ' + a + ' + ' + diff + ' = ' + b + ' cm (όταν βλέπεις «πιο κοντό», μην αφαιρείς αμέσως!).',
        { mode: 'fill', trap: 'Αντίστροφη σύγκριση: πρόσθεση αντί για αφαίρεση' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'Το μολύβι είναι πιο μακρύ από τη γόμα, και ο χάρακας είναι πιο μακρύς από το μολύβι. Ποιο από αυτά τα τρία αντικείμενα είναι το 【πιο κοντό】;',
        'γόμα', ['Μολύβι', 'χάρακας', 'Έχουν το ίδιο μήκος'],
        'Χάρακας ＞ Μολύβι ＞ Γόμα, άρα η γόμα είναι η πιο κοντή.',
        { mode: 'mc', trap: 'Σύγκριση τριών αντικειμένων (εύρεση του πιο κοντού)' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(Πρόβλημα) Ένας συνδετήρας μετριέται από τα 2 cm έως τα 6 cm και μια κηρομπογιά από τα 3 cm έως τα 9 cm. Πόσα cm πιο μακριά είναι η κηρομπογιά από τον συνδετήρα;',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'Ο συνδετήρας έχει μήκος 6 - 2 = 4 cm· η κηρομπογιά έχει μήκος 9 - 3 = 6 cm· η κηρομπογιά είναι πιο μακριά κατά 6 - 4 = 2 cm!',
        { mode: 'word', trap: 'Μέτρηση με σπασμένο χάρακα: αφαίρεση και σύγκριση' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(Ερώτηση σκέψης) Αφού διπλώσουμε μια κορδέλα στη μέση σε δύο ίσα μέρη, μετράμε με τον χάρακα ότι το μήκος της είναι ' + half + ' εκατοστά. Πόσα εκατοστά ήταν το αρχικό μήκος της κορδέλας όταν την ξεδιπλώσουμε;',
        full + ' εκατοστά', [half + ' εκατοστά', (half + 2) + ' εκατοστά', (half - 2) + ' εκατοστά'],
        'Κάθε μισό κομμάτι έχει μήκος ' + half + ' εκατοστά, άρα το αρχικό μήκος = ' + half + ' + ' + half + ' = ' + full + ' εκατοστά!',
        { mode: 'word', trap: 'Διπλωμένη κορδέλα: διπλασιασμός για το αρχικό μήκος' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, '1 νόμισμα του «1 δολαρίου» μπορεί να ανταλλαγεί με πόσα νομίσματα του «1 δεκάλεπτου»;',
        '10 αριθμοί', ['2 νομίσματα', '5 αριθμοί', '100 νομίσματα'],
        '1 δολάριο = 10 δεκάλεπτα, άρα ανταλλάσσεται με 10 νομίσματα του 1 δεκάλεπτου.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 νόμισμα του «1 δολαρίου» μπορεί να ανταλλαγεί ακριβώς με πόσα νομίσματα αξίας « ' + (is5 ? '5 δεκάλεπτα' : '2 δεκάλεπτα') + ' »;',
        is5 ? '2 νομίσματα' : '5 αριθμοί', is5 ? ['5 αριθμοί', '10 αριθμοί', '1 νόμισμα'] : ['2 νομίσματα', '10 αριθμοί', '4 αριθμοί'],
        is5 ? '5 δεκάλεπτα + 5 δεκάλεπτα = 10 δεκάλεπτα = 1 δολάριο (2 νομίσματα).' : '5 × 2 δεκάλεπτα = 10 δεκάλεπτα = 1 δολάριο.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, 'Ποιο από τα νομίσματα που κυκλοφορούν στο Χονγκ Κονγκ έχει ξεχωριστό «κυματοειδές περίγραμμα (12 κυματιστές πλευρές)»;',
        '2 δολάρια', ['1 ευρώ', '5 δολάρια', '10 ευρώ'],
        'Το νόμισμα των 2 δολαρίων του Χονγκ Κονγκ (καθώς και των 2 δεκάλεπτων) έχει κυματοειδές περίγραμμα για να ξεχωρίζει εύκολα!', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, 'Ποιο νόμισμα του Χονγκ Κονγκ είναι «δίχρωμο» (ασημένιος εξωτερικός δακτύλιος, χρυσός εσωτερικός κύκλος) και έχει τη μεγαλύτερη αξία;',
        '10 ευρώ', ['5 δολάρια', '2 δολάρια', '1 ευρώ'],
        'Το νόμισμα των 10 δολαρίων είναι το μεγαλύτερης αξίας δίχρωμο νόμισμα του Χονγκ Κονγκ.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, '1 νόμισμα των «10 δολαρίων» μπορεί να ανταλλαγεί με πόσα νομίσματα αξίας « ' + (is5 ? '5 δολάρια' : '2 δολάρια') + ' »;',
        is5 ? '2 νομίσματα' : '5 αριθμοί', is5 ? ['5 αριθμοί', '10 αριθμοί', '4 αριθμοί'] : ['2 νομίσματα', '10 αριθμοί', '4 αριθμοί'],
        is5 ? '5 + 5 = 10 δολάρια, άρα ανταλλάσσεται με 2 νομίσματα.' : '5 × 2 δολάρια = 10 δολάρια, άρα ανταλλάσσεται με 5 νομίσματα.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, 'Στον κουμπαρά υπάρχουν ' + n5 + ' νομίσματα των 5 δολαρίων, ' + n2 + ' των 2 δολαρίων και ' + n1 + ' του 1 δολαρίου. Πόσα δολάρια είναι συνολικά;',
        tot + ' ευρώ', [(n5 + n2 + n1) + ' ευρώ', (tot + 2) + ' ευρώ', (tot - 1) + ' ευρώ'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'Πάνω στο τραπέζι υπάρχουν 1 νόμισμα των 5 δεκάλεπτων, 1 των 2 δεκάλεπτων και 1 του 1 δεκάλεπτου. Πόσα δεκάλεπτα είναι συνολικά;',
        totC + ' δεκάλεπτα', ['3 δεκάλεπτα', '10 δεκάλεπτα', '7 δεκάλεπτα'],
        '5 + 2 + 1 = 8 δεκάλεπτα.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, 'Μια γόμα κοστίζει ' + p + ' δολάρια. Ο Γιώργος πλήρωσε με 1 νόμισμα των 10 δολαρίων. Πόσα δολάρια ρέστα πρέπει να πάρει;',
        change + ' ευρώ', [p + ' ευρώ', (change + 1) + ' ευρώ', (10 + p) + ' ευρώ'],
        '10 − ' + p + ' = ' + change + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'Ένα ψωμάκι κοστίζει ' + p1 + ' δολάρια και ένα κουτί γάλα κοστίζει ' + p2 + ' δολάρια. Πόσα δολάρια πρέπει να πληρώσουμε συνολικά;',
        tot + ' ευρώ', [Math.abs(p1 - p2) + ' ευρώ', (tot + 1) + ' ευρώ', (tot - 1) + ' ευρώ'],
        p1 + ' + ' + p2 + ' = ' + tot + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, 'Ποια από τις παρακάτω αξίες νομισμάτων 【ΔΕΝ】 υπάρχει στο Χονγκ Κονγκ;',
        '3 δολάρια', ['2 δολάρια', '5 δεκάλεπτα', '2 δεκάλεπτα'],
        'Τα νομίσματα του Χονγκ Κονγκ είναι 1, 2, 5 δεκάλεπτα και 1, 2, 5, 10 δολάρια· δεν υπάρχει νόμισμα των 3 δολαρίων.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, 'Πόσο κάνουν μαζί 1 νόμισμα των ' + d + ' δολαρίων και 1 νόμισμα των ' + c + ' δεκάλεπτων;',
        d + ' δολάρια και ' + c + ' δεκάλεπτα', [(d + c) + ' ευρώ', (d + c) + ' δεκάλεπτα', c + ' δολάρια και ' + d + ' δεκάλεπτα'],
        'Τα δολάρια και τα δεκάλεπτα διαβάζονται χωριστά, άρα είναι συνολικά ' + d + ' δολάρια και ' + c + ' δεκάλεπτα (μην προσθέτετε απευθείας ' + d + ' + ' + c + ' !).', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' νομίσματα των «5 δολαρίων» ισοδυναμούν με πόσα δολάρια συνολικά;',
        (n * 5) + ' ευρώ', [(n + 5) + ' ευρώ', (n * 2) + ' ευρώ', (n * 10) + ' ευρώ'],
        n + ' φορές το 5 = ' + (n * 5) + ' ευρώ.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'Ο Γιώργος έχει «5 νομίσματα του 1 δεκάλεπτου» και η Ελένη έχει «1 νόμισμα του 1 δολαρίου». Ποιος έχει περισσότερα χρήματα και κατά πόσα δεκάλεπτα;',
        'Η Ελένη έχει περισσότερα, κατά 5 δεκάλεπτα', ['Ο Γιώργος έχει περισσότερα, επειδή έχει 5 νομίσματα', 'Έχουν το ίδιο ποσό', 'Η Ελένη έχει περισσότερα, κατά 1 δεκάλεπτο'],
        'Ο Γιώργος έχει 5 δεκάλεπτα, η Ελένη έχει 1 δολάριο = 10 δεκάλεπτα, άρα η Ελένη έχει 10 - 5 = 5 δεκάλεπτα περισσότερα (μη μετράτε μόνο το πλήθος των νομισμάτων!).',
        { mode: 'mc', trap: 'Σύγκριση αξίας, όχι πλήθους νομισμάτων' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, '3 νομίσματα των «5 δεκάλεπτων» πόσα δολάρια και πόσα δεκάλεπτα κάνουν συνολικά;',
        '1 δολάριο και 5 δεκάλεπτα', ['15 δολάρια', '3 δολάρια και 5 δεκάλεπτα', '8 δεκάλεπτα'],
        '5 δεκάλεπτα + 5 δεκάλεπτα + 5 δεκάλεπτα = 15 δεκάλεπτα = 1 δολάριο και 5 δεκάλεπτα!',
        { mode: 'mc', trap: 'Μετατροπή 15 δεκάλεπτων σε 1 δολάριο και 5 δεκάλεπτα' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'Μια καραμέλα κοστίζει ' + c + ' δεκάλεπτα. Η Σοφία πλήρωσε με 1 νόμισμα του «1 δολαρίου». Πόσα δεκάλεπτα ρέστα πρέπει να πάρει;',
        ch + ' δεκάλεπτα', [(c - 1) + ' δεκάλεπτα', '1 δολάριο και ' + c + ' δεκάλεπτα', (10 + c) + ' δεκάλεπτα'],
        'Μετατρέπουμε το 1 δολάριο σε 10 δεκάλεπτα: 10 δεκάλεπτα - ' + c + ' δεκάλεπτα = ' + ch + ' δεκάλεπτα!',
        { mode: 'fill', trap: 'Αφαίρεση δεκάλεπτων από 1 δολάριο (μετατροπή σε 10 δεκάλεπτα)' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'Ένα τετράδιο ασκήσεων κοστίζει ' + p + ' δολάρια. Ο Νίκος πλήρωσε με 【2 νομίσματα των 5 δολαρίων】. Πόσα δολάρια ρέστα πρέπει να πάρει;',
        ch + ' ευρώ', [(p - 5) + ' ευρώ', (ch + 5) + ' ευρώ', p + ' ευρώ'],
        '2 × 5 δολάρια = 10 δολάρια· ρέστα 10 - ' + p + ' = ' + ch + ' ευρώ.',
        { mode: 'fill', trap: 'Πρόσθεση πολλών νομισμάτων πριν τον υπολογισμό των ρέστων' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, 'Για να σχηματίσουμε ακριβώς «8 δολάρια» με νομίσματα του Χονγκ Κονγκ, ποιος είναι ο 【ελάχιστος】 αριθμός νομισμάτων που χρειαζόμαστε;',
        '3 νομίσματα (από 1 νόμισμα των 5, 2 και 1 δολαρίου)', ['4 νομίσματα (4 των 2 δολαρίων)', '8 νομίσματα (8 του 1 δολαρίου)', '2 νομίσματα (5 δολαρίων και 3 δολαρίων)'],
        'Δεν υπάρχει νόμισμα των 3 δολαρίων στο Χονγκ Κονγκ, άρα το ελάχιστο είναι 5 + 2 + 1 = 3 νομίσματα!',
        { mode: 'mc', trap: 'Ελάχιστος αριθμός νομισμάτων (χωρίς νόμισμα των 3 δολαρίων)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'Ο Κώστας έχει 15 δολάρια και θέλει να αγοράσει ένα στυλό των ' + p1 + ' δολαρίων και ένα κουτί γόμες των ' + p2 + ' δολαρίων. Φτάνουν τα χρήματα που έχει; Πόσα δολάρια του λείπουν;',
        'Δεν φτάνουν, λείπουν ' + need + ' ευρώ', ['Φτάνουν, περισσεύουν ' + need + ' ευρώ', 'Δεν φτάνουν, λείπουν 3 δολάρια', 'Φτάνουν ακριβώς'],
        '9 + 8 = 17 δολάρια ＞ 15 δολάρια, άρα λείπουν 17 - 15 = ' + need + ' ευρώ.',
        { mode: 'mc', trap: 'Άθροισμα δύο προϊόντων και σύγκριση με τα διαθέσιμα χρήματα' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(Ερώτηση σκέψης) Στο πορτοφόλι υπάρχουν 1 νόμισμα των 5 δολαρίων, 3 των 2 δολαρίων και 4 του 1 δολαρίου. Για να πληρώσουμε ακριβώς «7 δολάρια» χωρίς ρέστα, ποιος από τους παρακάτω τρόπους 【ΔΕΝ】 είναι σωστός;',
        '1 × 5 δολάρια + 2 × 2 δολάρια',
        ['1 × 5 δολάρια + 1 × 2 δολάρια', '3 × 2 δολάρια + 1 × 1 δολάριο', '1 × 5 δολάρια + 2 × 1 δολάριο'],
        '1 × 5 δολάρια + 2 × 2 δολάρια = 9 δολάρια (όχι 7 δολάρια!), ενώ οι άλλοι τρεις τρόποι κάνουν ακριβώς 7 δολάρια!',
        { mode: 'mc', trap: 'Διαφορετικοί συνδυασμοί νομισμάτων για ένα ποσό' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(Πρόβλημα) Κάθε σουβλάκι με κεφτεδάκια ψαριού κοστίζει ' + p + ' δολάρια. Η Ελένη αγόρασε 2 σουβλάκια και πλήρωσε με 1 νόμισμα των 10 δολαρίων. Πόσα δολάρια ρέστα πρέπει να πάρει;',
        change + ' ευρώ', ['6 δολάρια', '8 δολάρια', '4 δολάρια'],
        'Τα 2 σουβλάκια κοστίζουν 4 + 4 = 8 δολάρια· ρέστα 10 - 8 = ' + change + ' ευρώ.',
        { mode: 'word', trap: 'Αγορά δύο ίδιων αντικειμένων και υπολογισμός ρέστων' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Κοίταξε το ρολόι της εικόνας. Τι ώρα είναι;',
        h + ' η ώρα ακριβώς', [h + ' και μισή', '12 η ώρα ακριβώς', (h === 11 ? 10 : h + 1) + ' η ώρα ακριβώς'],
        'Ο μεγάλος δείκτης (λεπτοδείκτης) δείχνει το 12 και ο μικρός δείκτης (ωροδείκτης) δείχνει το ' + h + ', άρα είναι ' + h + ' η ώρα ακριβώς.',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Κοίταξε το ρολόι της εικόνας. Τι ώρα είναι;',
        h + ' και μισή', [h + ' η ώρα ακριβώς', (h + 1) + ' και μισή', '6 η ώρα ακριβώς'],
        'Ο μεγάλος δείκτης δείχνει το 6 και ο μικρός δείκτης είναι ανάμεσα στο ' + h + ' και ' + (h + 1) + ' (ακριβώς στη μέση), άρα είναι ' + h + ' και μισή!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'Σε ένα αναλογικό ρολόι με δείκτες, πώς ονομάζονται ο πιο «κοντός» και ο πιο «μακρύς» δείκτης αντίστοιχα;',
        'Ο κοντός είναι ο ωροδείκτης, ο μακρύς είναι ο λεπτοδείκτης', ['Ο κοντός είναι ο λεπτοδείκτης, ο μακρύς είναι ο ωροδείκτης', 'Και οι δύο λέγονται ωροδείκτες', 'Ο κοντός είναι ο δευτερολεπτοδείκτης, ο μακρύς είναι ο ωροδείκτης'],
        'Θυμήσου τον κανόνα: «Ο κοντός και χοντρός είναι ο ωροδείκτης, ο μακρύς και λεπτός είναι ο λεπτοδείκτης».', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'Κάθε φορά που το ρολόι δείχνει «ακριβώς» (ακέραιη ώρα), ποιον αριθμό δείχνει πάντα ο λεπτοδείκτης;',
        '12', ['6', '3', '9'],
        'Στην ακέραιη ώρα, ο λεπτοδείκτης δείχνει πάντα το 12 στην κορυφή.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'Κάθε φορά που το ρολόι δείχνει «και μισή», ποιον αριθμό δείχνει πάντα ο λεπτοδείκτης;',
        '6', ['12', '3', '9'],
        'Στο «και μισή», ο λεπτοδείκτης έχει κάνει μισό κύκλο και δείχνει το 6 κάτω.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, 'Κοίταξε την εικόνα: ο ωροδείκτης και ο λεπτοδείκτης συμπίπτουν και δείχνουν μαζί το «12». Τι ώρα είναι;',
        '12 η ώρα ακριβώς', ['12 και μισή', '6 η ώρα ακριβώς', '1 η ώρα ακριβώς'],
        'Ο ωροδείκτης και ο λεπτοδείκτης δείχνουν μαζί το 12, άρα είναι 12 η ώρα ακριβώς!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, 'Κοίταξε την εικόνα: ο λεπτοδείκτης δείχνει στο 12 και ο ωροδείκτης στο 6, σχηματίζοντας μια κατακόρυφη ευθεία. Τι ώρα είναι τώρα;',
        '6 η ώρα ακριβώς', ['12 και μισή', '6 και μισή', '12 η ώρα ακριβώς'],
        'Ο λεπτοδείκτης δείχνει στο 12 όταν η ώρα είναι ακριβώς· ο ωροδείκτης δείχνει στο 6, άρα είναι 6 ακριβώς.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Τώρα είναι ' + h + ' ακριβώς. Τι ώρα θα είναι σε 1 ώρα;',
        (h + 1) + ' η ώρα ακριβώς', [h + ' και μισή', (h + 2) + ' η ώρα ακριβώς', (h - 1) + ' η ώρα ακριβώς'],
        h + ' + 1 = ' + (h + 1) + ' η ώρα ακριβώς.', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'Η ώρα παραμυθιού αρχίζει στις ' + h + ' και μισή και τελειώνει 2 ώρες αργότερα. Τι ώρα τελειώνει;',
        (h + 2) + ' και μισή', [(h + 2) + ' η ώρα ακριβώς', (h + 1) + ' και μισή', (h + 3) + ' και μισή'],
        'Περνούν 2 ώρες, ο λεπτοδείκτης δεν αλλάζει και ο ωροδείκτης προχωρά κατά 2: ' + (h + 2) + ' και μισή.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, 'Η βιβλιοθήκη είναι ανοιχτή από τις ' + h1 + ' ακριβώς έως τις ' + h2 + ' ακριβώς. Πόσες ώρες είναι ανοιχτή συνολικά;',
        dur + ' ώρες', [(dur + 1) + ' ώρες', (dur - 1) + ' ώρες', h2 + ' ώρες'],
        h2 + ' − ' + h1 + ' = ' + dur + ' ώρες.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Τώρα είναι ' + h + ' ακριβώς. Τι ώρα θα είναι μετά από «μισή ώρα»;',
        h + ' και μισή', [(h + 1) + ' η ώρα ακριβώς', (h + 1) + ' και μισή', (h - 1) + ' και μισή'],
        h + ' ακριβώς και μισή ώρα μετά είναι ' + h + ' και μισή.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, 'Η εικόνα δείχνει την ώρα που ο Γιώργος έφτασε στην ώρα του στο σχολείο το πρωί. Τι ώρα είναι;',
        '8 ακριβώς', ['8 και μισή', '12 η ώρα ακριβώς', '9 ακριβώς'],
        'Ο λεπτοδείκτης δείχνει στο 12 και ο ωροδείκτης στο 8, άρα είναι 8 ακριβώς.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, 'Κοίταξε την εικόνα: ο μικρός δείκτης βρίσκεται στη μέση του « ' + h + ' » και το « ' + (h + 1) + ' » και ο μεγάλος δείκτης δείχνει στο 6. Τι ώρα είναι τώρα; (Πρόσεξε να μην τη διαβάσεις ' + (h + 1) + ' και μισή!)',
        h + ' και μισή', [(h + 1) + ' και μισή', h + ' η ώρα ακριβώς', (h + 1) + ' η ώρα ακριβώς'],
        'Ο ωροδείκτης μόλις πέρασε το ' + h + ' και δεν έφτασε ακόμη στο ' + (h + 1) + ', γι\' αυτό πρέπει να διαβάζουμε τον αριθμό που μόλις πέρασε — ' + h + ' και μισή!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Λανθασμένη ανάγνωση της μισής ώρας με τον επόμενο μεγαλύτερο αριθμό' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, 'Κοίταξε την εικόνα: ο μικρός δείκτης είναι ανάμεσα στο «12» και το «1» και ο μεγάλος δείκτης δείχνει στο 6. Τι ώρα είναι τώρα; (Πολύ συχνή παγίδα!)',
        '12 και μισή', ['1 και μισή', '6 η ώρα ακριβώς', '12 η ώρα ακριβώς'],
        'Ο ωροδείκτης μόλις πέρασε το 12 και δεν έφτασε στο 1, άρα είναι «12 και μισή» (μην τη διαβάσεις 1 και μισή επειδή το 1 είναι μικρότερο!).',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: 'Λανθασμένη ανάγνωση της 12 και μισή ως 1 και μισή' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'Τώρα είναι ' + h + ' και μισή. Τι ώρα θα είναι μετά από «μισή ώρα»;',
        (h + 1) + ' η ώρα ακριβώς', [h + ' η ώρα ακριβώς', (h + 1) + ' και μισή', (h + 2) + ' η ώρα ακριβώς'],
        'Μισή ώρα + μισή ώρα = 1 ώρα, ο λεπτοδείκτης πάει από το 6 στο 12 και γίνεται ακριβώς: ' + (h + 1) + ' ακριβώς!',
        { mode: 'mc', trap: 'Πρόσθεση μισής ώρας στη μισή ώρα για μετάβαση στην επόμενη ακριβή ώρα' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, 'Κοίταξε το ρολόι στην εικόνα: ο μεγάλος δείκτης δείχνει στο 6 και ο μικρός δείκτης ανάμεσα στο 6 και το 7. Τι ώρα είναι τώρα;',
        '6 και μισή', ['7 και μισή', '6 η ώρα ακριβώς', '12 και μισή'],
        'Ο ωροδείκτης μόλις πέρασε το 6 και ο λεπτοδείκτης δείχνει στο 6, άρα είναι 6 και μισή.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: 'Σύγχυση μεταξύ 6 και μισή και 6 ακριβώς' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'Τώρα είναι «1 ακριβώς». Τι ώρα ήταν 【1 ώρα πριν】;',
        '12 η ώρα ακριβώς', ['0 ακριβώς', '2 ακριβώς', '11 ακριβώς'],
        'Στο ρολόι, ο προηγούμενος αριθμός πριν από το 1 είναι το 12, άρα 1 ώρα πριν ήταν 12 ακριβώς!',
        { mode: 'mc', trap: '1 ώρα πριν από τη 1:00 με κύκλο μετάβασης από το 12' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' και ' + p[1] + ' ξεκινούν μαζί στις 2 ακριβώς για το πάρκο: ' + p[0] + ' φτάνει στις 2 και μισή, ενώ ' + p[1] + ' φτάνει στις 3 ακριβώς. Ποιος περπατάει πιο γρήγορα;',
        p[0] + ' περπατάει πιο γρήγορα', [p[1] + ' περπατάει πιο γρήγορα', 'Και οι δύο έχουν την ίδια ταχύτητα', 'Δεν μπορούν να συγκριθούν'],
        p[0] + ' χρειάστηκε μόνο μισή ώρα για να φτάσει, ενώ ' + p[1] + ' χρειάστηκε 1 ώρα. Όποιος φτάνει νωρίτερα / κάνει λιγότερο χρόνο είναι πιο γρήγορος!',
        { mode: 'mc', trap: 'Η νωρίτερη άφιξη σημαίνει μεγαλύτερη ταχύτητα' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(Πρόβλημα) Ένα μεσημεριανό πάρτι αρχίζει στις «11 και μισή» και διαρκεί 2 ώρες. Τι ώρα θα τελειώσει το πάρτι;',
        '1 και μισή', ['13 ακριβώς', '12 και μισή', '2 και μισή'],
        '11 και μισή → 12 και μισή (πέρασε 1 ώρα) → 1 και μισή (πέρασαν 2 ώρες)!',
        { mode: 'mc', trap: 'Κύκλος ρολογιού με πέρασμα από το 12' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(Ερώτηση σκέψης) Το ρολόι στην εικόνα 【πάει μισή ώρα πίσω】. Ποια πρέπει να είναι η σωστή ώρα τώρα;',
        (h + 1) + ' η ώρα ακριβώς', [h + ' η ώρα ακριβώς', (h + 1) + ' και μισή', (h - 1) + ' και μισή'],
        'Το ρολόι δείχνει ' + h + ' και μισή. Επειδή πάει μισή ώρα πίσω, πρέπει να το πάμε μισή ώρα μπροστά για τη σωστή ώρα → ' + (h + 1) + ' ακριβώς!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Όταν το ρολόι πάει πίσω, πάμε μπροστά για να βρούμε τη σωστή ώρα' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['el'];
  B.P1 = B.P1 || {};

  var DOWS = ['Κυριακή', 'Δευτέρα', 'Τρίτη', 'Τετάρτη', 'Πέμπτη', 'Παρασκευή', 'Σάββατο'];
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
      return H.mkQ(1, 'Πόσες ημέρες έχει μια εβδομάδα συνολικά;',
        '7 ημέρες', ['5 ημέρες', '6 ημέρες', '10 ημέρες'],
        'Μια εβδομάδα διαρκεί από την Κυριακή έως το Σάββατο και έχει 7 ημέρες συνολικά.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, 'Πόσους μήνες έχει ένα έτος συνολικά;',
        '12 μήνες', ['10 μήνες', '7 μήνες', '14 μήνες'],
        'Ένα έτος είναι από τον Ιανουάριο έως τον Δεκέμβριο και έχει 12 μήνες συνολικά.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, 'Σήμερα είναι ' + DOWS[d] + '. Τι ημέρα είναι αύριο;',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' — η επόμενη ημέρα είναι ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, 'Σήμερα είναι ' + DOWS[d] + '. Τι ημέρα ήταν χθες;',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ' — η προηγούμενη ημέρα είναι ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, 'Ανάμεσα σε ' + DOWS[before] + ' και ' + DOWS[after] + ', ποια ημέρα είναι;',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        'Η σειρά είναι: ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' ος μήνας: ' + (askNext ? 'ο επόμενος μήνας' : 'ο προηγούμενος μήνας') + ' ποιος είναι;',
        ans + ' ος μήνας', [w1 + ' ος μήνας', w2 + ' ος μήνας', m + ' ος μήνας'],
        m + ' ος μήνας ' + (askNext ? '— μετά έρχεται ο ' : '— πριν είναι ο ') + ans + ' ος μήνας.', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' ος μήνας είναι μεγάλος μήνας. Πόσες ημέρες έχει αυτός ο μήνας;',
        '31 ημέρες', ['30 ημέρες', '28 ημέρες', '29 ημέρες'],
        'Ο Ιανουάριος, Μάρτιος, Μάιος, Ιούλιος, Αύγουστος, Οκτώβριος και Δεκέμβριος είναι μεγάλοι μήνες, με 31 ημέρες ο καθένας.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' ος μήνας είναι μικρός μήνας. Πόσες ημέρες έχει αυτός ο μήνας;',
        '30 ημέρες', ['31 ημέρες', '28 ημέρες', '29 ημέρες'],
        'Ο Απρίλιος, Ιούνιος, Σεπτέμβριος και Νοέμβριος είναι μικροί μήνες, με 30 ημέρες ο καθένας.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, 'Παρατήρησε παρακάτω το ημερολόγιο του ' + m + ' ου μήνα: ' + m + ' ος μήνας (1η ημέρα) — τι ημέρα είναι;',
        DOWS[sd], wr,
        'Βρες στο ημερολόγιο τη στήλη με τον αριθμό «1»· από πάνω γράφει ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' ος μήνας', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, 'Παρατήρησε παρακάτω το ημερολόγιο του ' + m + ' ου μήνα: ' + m + ' ος μήνας, ' + day + ' η ημέρα: τι ημέρα είναι;',
        DOWS[ansDow], wr,
        'Βρες τη στήλη όπου βρίσκεται η ' + day + ' η ημέρα· από πάνω αντιστοιχεί στην ημέρα ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' ος μήνας', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, 'Παρατήρησε παρακάτω το ημερολόγιο του ' + m + ' ου μήνα: ποια ημερομηνία πέφτει η πρώτη/το πρώτο ' + DOWS[targetDow] + ' του μήνα;',
        firstDay + ' του μήνα', [(firstDay + 7) + ' του μήνα', (firstDay + 1) + ' του μήνα', (firstDay === 1 ? 2 : firstDay - 1) + ' του μήνα'],
        'Κοίταξε τη στήλη της ημέρας ' + DOWS[targetDow] + ': η πρώτη ημερομηνία επάνω είναι ' + firstDay + ' του μήνα.',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' ος μήνας', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, 'Μια έκθεση στο διάλειμμα διαρκεί 1 εβδομάδα και ' + extra + ' ημέρες ακόμη. Πόσες ημέρες διαρκεί συνολικά;',
        tot + ' ημέρες', [(extra + 5) + ' ημέρες', (tot + 1) + ' ημέρες', (tot - 1) + ' ημέρες'],
        '1 εβδομάδα = 7 ημέρες, 7 + ' + extra + ' = ' + tot + ' ημέρες.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, 'Παρατήρησε το παρακάτω ημερολόγιο: ' + m + ' ος μήνας, ' + d1 + ' του μήνα είναι ' + DOWS[dow] + ', η επόμενη ημέρα ' + DOWS[dow] + ' ποια ημερομηνία είναι στον ' + m + ' ο μήνα;',
        d2 + ' του μήνα', [(d1 + 6) + ' του μήνα', (d1 + 8) + ' του μήνα', (d1 + 10) + ' του μήνα'],
        'Για κάθε εβδομάδα που περνά προσθέτουμε 7 ημέρες: ' + d1 + ' + 7 = ' + d2 + ' του μήνα (μην προσθέσεις κατά λάθος 6 ή 10!).',
        { mode: 'fill', trap: 'Λανθασμένη πρόσθεση 6 ή 10 ημερών για την επόμενη εβδομάδα', svg: H.SVG1.miniCal(m + ' ος μήνας', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '【Χθες】 ήταν ' + DOWS[yest] + '. Τι ημέρα θα είναι 【αύριο】;',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        'Χθες ήταν ' + DOWS[yest] + ' → Σήμερα είναι ' + DOWS[today] + ' → Αύριο θα είναι ' + DOWS[tom] + ' (μην προσθέσεις μόνο 1 ημέρα δίνοντας το σήμερα!).',
        { mode: 'mc', trap: 'Παράλειψη του σήμερα όταν από το χθες ζητείται το αύριο' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '【Αύριο】 θα είναι ' + DOWS[tom] + '. Τι ημέρα ήταν 【χθες】;',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        'Αύριο θα είναι ' + DOWS[tom] + ' → Σήμερα είναι ' + DOWS[today] + ' → Χθες ήταν ' + DOWS[yest] + ' (πρέπει να μετρήσεις 2 ημέρες πίσω!).',
        { mode: 'mc', trap: 'Μέτρημα μόνο 1 ημέρας πίσω όταν από το αύριο ζητείται το χθες' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'Δίσεκτο έτος' : 'Κοινό έτος') + ': πόσες ημέρες έχει ο Φεβρουάριος;',
        (isLeap ? '29 ημέρες' : '28 ημέρες'), [(isLeap ? '28 ημέρες' : '29 ημέρες'), '30 ημέρες', '31 ημέρες'],
        'Ο Φεβρουάριος είναι ο πιο σύντομος μήνας: τα απλά έτη έχει 28 ημέρες και τα δίσεκτα 29 ημέρες (ποτέ 30 ημέρες!).',
        { mode: 'mc', trap: 'Εσφαλμένη αντίληψη ότι ο Φεβρουάριος έχει 30 ημέρες ή σύγχυση απλού και δίσεκτου έτους' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Από ' + DOWS[sd] + ' (μαζί με ' + DOWS[sd] + '), πηγαίνει για κολύμπι για ' + dur + ' συνεχόμενες ημέρες. Ποια ημέρα της εβδομάδας είναι η τελευταία;',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        'Από ' + DOWS[sd] + ' ως 1η ημέρα, μετρώντας μέρα με τη μέρα για ' + dur + ' ημέρες, η τελευταία ημέρα είναι ' + DOWS[endDow] + ' (προσοχή: μην προσθέτετε απευθείας ' + dur + '!)。',
        { mode: 'mc', trap: 'Στις συνεχόμενες ημέρες δεν συνυπολογίστηκε η πρώτη ημέρα' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, 'Ποιος είναι ο επόμενος μήνας μετά τον Δεκέμβριο;',
          'Ιανουάριος', ['13ος μήνας', 'Νοέμβριος', 'Φεβρουάριος'],
          'Ένας χρόνος έχει μόνο 12 μήνες· μετά τον Δεκέμβριο μπαίνουμε στον Ιανουάριο του νέου έτους (δεν υπάρχει 13ος μήνας!).',
          { mode: 'mc', trap: 'Λανθασμένη απάντηση «13ος μήνας» μετά τον Δεκέμβριο' });
      }
      return H.mkQ(2, 'Ποιος είναι ο προηγούμενος μήνας πριν από τον Ιανουάριο;',
        'Δεκέμβριος', ['0ός μήνας', 'Φεβρουάριος', 'Νοέμβριος'],
        'Πριν από τον Ιανουάριο είναι ο Δεκέμβριος του προηγούμενου έτους (δεν υπάρχει 0ός μήνας!).',
        { mode: 'mc', trap: 'Λανθασμένη απάντηση «0ός μήνας» πριν από τον Ιανουάριο' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5 αριθμοί' : '4 αριθμοί';
      return H.mkQ(3, m + ' ος μήνας έχει 31 ημέρες και η 1η του μήνα είναι ' + DOWS[sd] + ' (βλ. παρακάτω εικόνα). Σε όλο αυτόν τον ' + m + ' ο μήνα, πόσες ημέρες είναι ' + DOWS[target] + '?',
        ans, [askFive ? '4 αριθμοί' : '5 αριθμοί', '3 ημέρες', '6 αριθμοί'],
        'Υπολογίζοντας από την 1η κάθε +7 ημέρες: οι 1, 8, 15, 22, 29 είναι όλες ' + DOWS[sd] + ' (συνολικά 5), ενώ ' + DOWS[(sd + 4) % 7] + ' πέφτει στις 5, 12, 19, 26 (συνολικά 4).',
        { mode: 'mc', trap: 'Προχωρημένος υπολογισμός ολόκληρου μήνα στο ημερολόγιο (στις 29/30/31 προστίθεται 5η εμφάνιση)', svg: H.SVG1.miniCal(m + ' ος μήνας', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, '【Μεθαύριο】 είναι ' + DOWS[d] + '. Από 【σήμερα】 και μετά από ' + k + ' ημέρες, ποια ημέρα της εβδομάδας είναι;',
        DOWS[ans], wr,
        'Μεθαύριο είναι ' + DOWS[d] + ' → μετράμε 2 ημέρες πίσω και βρίσκουμε ότι σήμερα είναι ' + DOWS[today] + ', και προσθέτουμε ' + k + ' ημέρες, άρα είναι ' + DOWS[ans] + '!',
        { mode: 'mc', trap: 'Υπολογισμός απευθείας από το «μεθαύριο» χωρίς να βρεθεί πρώτα το «σήμερα»' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, 'Τι στερεό σχήμα είναι το παρακάτω;',
        'Πρίσμα', ['Κύλινδρος', 'Πυραμίδα', 'Σφαίρα'],
        'Οι δύο βάσεις (πάνω και κάτω) έχουν το ίδιο σχήμα και μέγεθος, και οι παράπλευρες έδρες είναι επίπεδα τετράπλευρα· αυτό είναι πρίσμα.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, 'Τι στερεό σχήμα είναι το παρακάτω;',
        'Κύλινδρος', ['Πρίσμα', 'Κώνος', 'Σφαίρα'],
        'Η πάνω και η κάτω βάση είναι ίσοι κύκλοι και ενδιάμεσα υπάρχει καμπύλη επιφάνεια· αυτό είναι κύλινδρος.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, 'Τι στερεό σχήμα είναι το παρακάτω;',
        'Πυραμίδα', ['Πρίσμα', 'Κώνος', 'Κύλινδρος'],
        'Έχει μία κορυφή και όλες οι έδρες είναι επίπεδες (οι παράπλευρες έδρες είναι τρίγωνα)· αυτό είναι πυραμίδα.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, 'Τι στερεό σχήμα είναι το παρακάτω;',
        'Κώνος', ['Πυραμίδα', 'Κύλινδρος', 'Σφαίρα'],
        'Έχει μία κορυφή, μία κυκλική βάση και καμπύλη παράπλευρη επιφάνεια· αυτό είναι κώνος.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, 'Τι στερεό σχήμα είναι το παρακάτω;',
        'Σφαίρα', ['Κύλινδρος', 'Κώνος', 'Πρίσμα'],
        'Όλη η επιφάνεια είναι λεία και καμπύλη, χωρίς επίπεδες έδρες και χωρίς κορυφή· αυτό είναι σφαίρα.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['μπάλα μπάσκετ', 'μπαλάκι του πινγκ πονγκ', 'μπάλα ποδοσφαίρου', 'γυάλινος βόλος']);
      return H.mkQ(1, '"' + obj + ' » μοιάζει περισσότερο με ποιο στερεό σχήμα;',
        'Σφαίρα', ['Κύλινδρος', 'Κώνος', 'Πρίσμα'],
        obj + ' Είναι ολοστρόγγυλο, οπότε είναι σφαίρα.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['κουτάκι αναψυκτικού', 'ρολό χαρτιού υγείας', 'κυλινδρικό κουτί πατατάκια', 'κυλινδρική μπαταρία']);
      return H.mkQ(1, '"' + obj + ' » μοιάζει περισσότερο με ποιο στερεό σχήμα;',
        'Κύλινδρος', ['Πρίσμα', 'Κώνος', 'Σφαίρα'],
        obj + ' Έχει επίπεδους κύκλους πάνω και κάτω και καμπύλη επιφάνεια στη μέση· είναι κύλινδρος.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['κουτί χαρτομάντιλα', 'κουτί παπουτσιών', 'κύβος του Ρούμπικ', 'ορθογώνιο τούβλο']);
      return H.mkQ(1, '"' + obj + ' » μοιάζει περισσότερο με ποιο στερεό σχήμα;',
        'Πρίσμα', ['Κύλινδρος', 'Πυραμίδα', 'Κώνος'],
        obj + ' Έχει μόνο επίπεδες έδρες και ίδιες βάσεις πάνω και κάτω· είναι πρίσμα.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['χωνάκι παγωτού', 'μυτερό καπέλο γενεθλίων', 'κώνος τροχαίας', 'μυτερό χριστουγεννιάτικο καπέλο']);
      return H.mkQ(1, '"' + obj + ' » μοιάζει περισσότερο με ποιο στερεό σχήμα;',
        'Κώνος', ['Πυραμίδα', 'Κύλινδρος', 'Σφαίρα'],
        obj + ' Η βάση είναι κύκλος και η κορυφή μυτερή· είναι κώνος.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, 'Αν το σπρώξουμε ελαφρά πάνω σε ένα επίπεδο τραπέζι, ποιο στερεό σχήμα κυλάει πιο εύκολα προς 【κάθε κατεύθυνση】;',
        'Σφαίρα', ['Πρίσμα', 'Πυραμίδα', 'Κύβος'],
        'Η σφαίρα έχει παντού καμπύλη επιφάνεια, χωρίς επίπεδες έδρες, γι\' αυτό κυλάει πιο εύκολα προς κάθε κατεύθυνση.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? 'Πρίσμα' : 'Πυραμίδα';
      return H.mkQ(1, 'Ποιο από τα παρακάτω στερεά σχήματα έχει 【μόνο επίπεδες έδρες】 και καθόλου καμπύλη επιφάνεια;',
        ans, ['Κύλινδρος', 'Κώνος', 'Σφαίρα'],
        ans + ' Όλες οι έδρες του είναι επίπεδες· ο κύλινδρος, ο κώνος και η σφαίρα έχουν καμπύλη επιφάνεια.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, 'Πόσες 【επίπεδες έδρες】 έχει ένας κύλινδρος;',
        '2 νομίσματα', ['1 νόμισμα', '0', '3 ημέρες'],
        'Ο κύλινδρος έχει μόνο 2 επίπεδες κυκλικές βάσεις (πάνω και κάτω) και 1 καμπύλη επιφάνεια στη μέση.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, 'Σχετικά με τον «κύλινδρο» της παρακάτω εικόνας, ποια πρόταση είναι 【σωστή】;',
        'Όταν ακουμπά στην επίπεδη έδρα στέκεται σταθερά και στοιβάζεται, ενώ όταν ξαπλώνει στην καμπύλη επιφάνεια μπορεί να κυλήσει',
        ['Δεν μπορεί να κυλήσει καθόλου, μόνο να στοιβαχτεί', 'Μπορεί μόνο να κυλήσει, δεν μπορεί καθόλου να σταθεί σταθερά', 'Έχει μία μυτερή κορυφή'],
        'Ο κύλινδρος έχει 2 επίπεδες έδρες και 1 καμπύλη επιφάνεια: όρθιος στοιβάζεται και ξαπλωμένος κυλάει!',
        { mode: 'mc', trap: 'Εσφαλμένη αντίληψη ότι ο κύλινδρος μπορεί μόνο να κυλάει ή μόνο να στοιβάζεται', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, 'Τόσο η πυραμίδα όσο και ο κώνος έχουν μία κορυφή, αλλά ποιο στερεό 【δεν έχει καθόλου καμπύλη επιφάνεια】;',
        'Πυραμίδα', ['Κώνος', 'Κανένα από τα δύο δεν έχει καμπύλη επιφάνεια', 'Και τα δύο έχουν καμπύλη επιφάνεια'],
        'Οι παράπλευρες έδρες και η βάση της πυραμίδας είναι όλες επίπεδες· η παράπλευρη επιφάνεια του κώνου είναι καμπύλη!',
        { mode: 'mc', trap: 'Σύγχυση για το αν η πυραμίδα ή ο κώνος έχει καμπύλη επιφάνεια', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['Κώνος', 'cone', 'Κρατάμε ένα χωνάκι παγωτού (κώνος) ανάποδα με τη μύτη προς τα κάτω'],
        ['Κύλινδρος', 'cylinder', 'Ακουμπάμε ένα κουτάκι αναψυκτικού (κύλινδρος) ξαπλωμένο στο τραπέζι'],
        ['Πρίσμα', 'prism', 'Τοποθετούμε ένα κουτί χαρτομάντιλα (πρίσμα) όρθιο']
      ]);
      var others = ['Πρίσμα', 'Κύλινδρος', 'Κώνος', 'Σφαίρα'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + ' · σε ποιο στερεό σχήμα ανήκει τώρα;',
        pair[0], others,
        'Η αλλαγή προσανατολισμού δεν αλλάζει το σχήμα του στερεού· παραμένει ' + pair[0] + '!',
        { mode: 'mc', trap: 'Εσφαλμένη αντίληψη ότι η αλλαγή θέσης αλλάζει το είδος του στερεού', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, 'Πόσες 【επίπεδες έδρες】 έχει μία σφαίρα;',
        '0', ['1 νόμισμα', '2 νομίσματα', '4 αριθμοί'],
        'Όλη η επιφάνεια της σφαίρας είναι καμπύλη, χωρίς καμία επίπεδη έδρα, άρα ο αριθμός των επίπεδων εδρών είναι 0!',
        { mode: 'mc', trap: 'Εσφαλμένη θεώρηση της 1 καμπύλης επιφάνειας της σφαίρας ως 1 επίπεδης έδρας' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, 'Ένα παιδί θέλει να φτιάξει ψηλό πύργο με τουβλάκια. Ποιο από τα παρακάτω στερεά είναι 【το πιο ακατάλληλο】 για τη βάση ώστε να μπουν άλλα τουβλάκια από πάνω;',
        'Σφαίρα', ['Κύβος (πρίσμα)', 'Ορθογώνιο παραλληλεπίπεδο (πρίσμα)', 'Όρθιος κύλινδρος'],
        'Η σφαίρα δεν έχει επίπεδες έδρες· αν μπει στη βάση θα κυλήσει και δεν μπορεί να στηρίξει σταθερά τα πάνω τουβλάκια!',
        { mode: 'mc', trap: 'Δεν ελήφθη υπόψη ότι η επιφάνεια στήριξης πρέπει να είναι επίπεδη' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, 'Τι κοινό έχουν ο «κύλινδρος» και ο «κώνος»;',
        'Και τα δύο έχουν κυκλική βάση και καμπύλη επιφάνεια',
        ['Και τα δύο έχουν κορυφή', 'Και τα δύο έχουν 2 επίπεδες έδρες', 'Και τα δύο αποτελούνται μόνο από επίπεδες έδρες'],
        'Ο κύλινδρος και ο κώνος έχουν και οι δύο καμπύλη επιφάνεια και κυκλική επίπεδη βάση (ο κύλινδρος έχει 2 κυκλικές βάσεις χωρίς κορυφή, ο κώνος έχει 1 κυκλική βάση και 1 κορυφή).',
        { mode: 'mc', trap: 'Σύγχυση κοινών χαρακτηριστικών κυλίνδρων/πρισμάτων και κώνων/πυραμίδων' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' Χρησιμοποιήθηκαν ' + nPrism + ' πρίσματα, ' + nPyr + ' πυραμίδες, ' + nCyl + ' κύλινδροι, ' + nCone + ' κώνοι και ' + nSph + ' σφαίρες για να χτιστεί ένα κάστρο. Πόσα από αυτά τα στερεά 【έχουν καμπύλη επιφάνεια】;',
        curved + ' μήλα', [tot + ' μήλα', (nCyl + nSph) + ' μήλα', (nPrism + nPyr) + ' μήλα'],
        'Αυτά που έχουν καμπύλη επιφάνεια είναι οι κύλινδροι, οι κώνοι και οι σφαίρες: ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' (τα πρίσματα και οι πυραμίδες έχουν μόνο επίπεδες έδρες, άρα δεν μετρώνται!).',
        { mode: 'fill', trap: 'Προχωρημένη ταξινόμηση: παράλειψη κώνων ή εσφαλμένη πρόσθεση πρισμάτων/πυραμίδων' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: 'Έχει 1 κορυφή, η βάση του είναι επίπεδος κύκλος και το πλάι του είναι καμπύλο', ans: 'Κώνος', wr: ['Πυραμίδα', 'Κύλινδρος', 'Σφαίρα'] },
        { clue: 'Δεν έχει κορυφή, έχει 2 ίσες επίπεδες κυκλικές βάσεις και αν ξαπλώσει κυλάει', ans: 'Κύλινδρος', wr: ['Κώνος', 'Πρίσμα', 'Σφαίρα'] },
        { clue: 'Έχει 1 κορυφή, στην αφή όλες οι έδρες είναι επίπεδες, χωρίς καμία καμπύλη επιφάνεια', ans: 'Πυραμίδα', wr: ['Κώνος', 'Πρίσμα', 'Κύλινδρος'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'Μέσα στο μυστήριο κουτί υπάρχει ένα στερεό. Ο Γιώργος βάζει το χέρι του, το αγγίζει και λέει: « ' + r.clue + '.» Ποιο είναι αυτό το στερεό;',
        r.ans, r.wr,
        'Σύμφωνα με το στοιχείο « ' + r.clue + ' », συμπεραίνουμε ότι πρόκειται σίγουρα για ' + r.ans + '!',
        { mode: 'mc', trap: 'Προχωρημένος συνδυαστικός συλλογισμός χαρακτηριστικών' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, 'Τι επίπεδο σχήμα είναι το παρακάτω;',
        'Τρίγωνο', ['Τετράπλευρο', 'Πεντάγωνο', 'Κύκλος'],
        'Το σχήμα περικλείεται από 3 ευθείες πλευρές, έχει 3 γωνίες και είναι τρίγωνο.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, 'Τι επίπεδο σχήμα είναι το παρακάτω;',
        'Τετράπλευρο', ['Τρίγωνο', 'Πεντάγωνο', 'Εξάγωνο'],
        'Το σχήμα περικλείεται από 4 ευθείες πλευρές και είναι τετράπλευρο.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'Μέτρησε πόσες ευθείες πλευρές έχει· τι επίπεδο σχήμα είναι το παρακάτω;',
        'Πεντάγωνο', ['Τετράπλευρο', 'Εξάγωνο', 'Τρίγωνο'],
        'Μετράμε 5 ευθείες πλευρές, άρα είναι πεντάγωνο.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'Μέτρησε πόσες ευθείες πλευρές έχει· τι επίπεδο σχήμα είναι το παρακάτω;',
        'Εξάγωνο', ['Πεντάγωνο', 'Τετράπλευρο', 'Τρίγωνο'],
        'Μετράμε 6 ευθείες πλευρές, άρα είναι εξάγωνο.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, 'Τι επίπεδο σχήμα είναι το παρακάτω;',
        'Κύκλος', ['Σφαίρα', 'Τρίγωνο', 'Τετράπλευρο'],
        'Αυτό είναι ο επίπεδος κύκλος (προσοχή: η σφαίρα είναι στερεό, το επίπεδο σχήμα λέγεται κύκλος).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['Τρίγωνο', 3], ['Τετράπλευρο', 4], ['Πεντάγωνο', 5], ['Εξάγωνο', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' πλευρές'; });
      return H.mkQ(1, 'Ένα ' + p[0] + ' πόσες ευθείες πλευρές έχει;',
        p[1] + ' πλευρές', wr,
        p[0] + ': περικλείεται από ' + p[1] + ' ευθείες πλευρές.', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['Τρίγωνο', 3], ['Τετράπλευρο', 4], ['Πεντάγωνο', 5], ['Εξάγωνο', 6]]);
      var wr = ['Τρίγωνο', 'Τετράπλευρο', 'Πεντάγωνο', 'Εξάγωνο'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, 'Ένα κλειστό επίπεδο σχήμα περικλείεται από ακριβώς ' + p[1] + ' ευθείες γραμμές· τι σχήμα είναι;',
        p[0], wr,
        ': περικλείεται από ' + p[1] + ' ευθείες γραμμές σχηματίζουν ένα κλειστό σχήμα που είναι ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, 'Πόσες 【ευθείες πλευρές】 έχει ένας κύκλος;',
        '0', ['1 πλευρά', '2 πλευρές', '4 πλευρές'],
        'Ο κύκλος σχηματίζεται μόνο από 1 κλειστή καμπύλη γραμμή και δεν έχει ευθείες πλευρές (0).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['η επιφάνεια μιας κάρτας μεταφορών', 'Τετράπλευρο', ['Τρίγωνο', 'Κύκλος', 'Πεντάγωνο']],
        ['η επιφάνεια ενός κέρματος', 'Κύκλος', ['Τετράπλευρο', 'Τρίγωνο', 'Εξάγωνο']],
        ['η επιφάνεια ενός τριγωνικού χάρακα', 'Τρίγωνο', ['Τετράπλευρο', 'Κύκλος', 'Πεντάγωνο']],
        ['κάθε κελί της κυψέλης', 'Εξάγωνο', ['Τετράπλευρο', 'Τρίγωνο', 'Κύκλος']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + ' » τι σχήμα έχει;',
        it[1], it[2],
        it[0] + ' έχει σχήμα ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: 'Τρίγωνο', 4: 'Τετράπλευρο', 5: 'Πεντάγωνο', 6: 'Εξάγωνο' };
      var wr = ['Τρίγωνο', 'Τετράπλευρο', 'Πεντάγωνο', 'Εξάγωνο'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, 'Με ' + n + ' ίσια καλαμάκια ενωμένα άκρη με άκρη για να φτιάξουν ένα κλειστό σχήμα, τι σχήμα θα σχηματιστεί;',
        map[n], wr,
        n + ' ίσια καλαμάκια σημαίνουν ' + n + ' ευθείες πλευρές, που μπορούν να σχηματίσουν ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['Τρίγωνο', 3], ['Πεντάγωνο', 5], ['Εξάγωνο', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' αυγά'; });
      return H.mkQ(1, 'Στον γεωπίνακα σχηματίζουμε με λαστιχάκι ένα ' + p[0] + ', πόσες γωνίες έχει συνολικά;',
        p[1] + ' αυγά', wr,
        p[0] + ' Υπάρχουν ' + p[1] + ' πλευρές και ' + p[1] + ' γωνίες.', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['Πεντάγωνο', 'Εξάγωνο', 'Τρίγωνο', 'Κύκλος']);
      return H.mkQ(1, 'Ποιο από τα παρακάτω είναι 【επίπεδο σχήμα】 (όχι στερεό);',
        ans, ['Σφαίρα', 'Κύλινδρος', 'Πυραμίδα'],
        ans + ' είναι επίπεδο σχήμα· η σφαίρα, ο κύλινδρος και η πυραμίδα είναι στερεά σχήματα.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['Κύλινδρος', 'cylinder', 'Κύκλος', ['Τρίγωνο', 'Τετράπλευρο', 'Πεντάγωνο']],
        ['Κώνος', 'cone', 'Κύκλος', ['Τρίγωνο', 'Τετράπλευρο', 'Εξάγωνο']],
        ['Ορθογώνιο παραλληλεπίπεδο (τετραπλεύρο πρίσμα)', 'prism', 'Τετράπλευρο', ['Κύκλος', 'Τρίγωνο', 'Πεντάγωνο']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, 'Αν βάλουμε μελάνι στην επίπεδη βάση ενός « ' + c[0] + ' » και την αποτυπώσουμε σε λευκό χαρτί, τι επίπεδο σχήμα θα τυπωθεί;',
        c[2], c[3],
        c[0] + ' έχει βάση ' + c[2] + ', άρα το σχήμα που τυπώνεται είναι ' + c[2] + '!',
        { mode: 'mc', trap: 'Σύγχυση μεταξύ του ονόματος του στερεού και του επίπεδου σχήματος της βάσης', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, 'Αν περιστρέψουμε ένα τετράγωνο λοξά (με μια γωνία προς τα πάνω), εξακολουθεί να είναι τετράπλευρο;',
        'Ναι, παραμένει τετράγωνο (και τετράπλευρο)',
        ['Όχι, έγινε τρίγωνο', 'Όχι, έγινε πεντάγωνο', 'Όχι, έγινε κύκλος'],
        'Η περιστροφή ενός σχήματος δεν αλλάζει τον αριθμό των πλευρών ούτε το σχήμα του· παραμένει τετράγωνο / τετράπλευρο!',
        { mode: 'mc', trap: 'Λανθασμένη αντίληψη ότι ένα τετράγωνο σε λοξή θέση δεν είναι τετράγωνο / τετράπλευρο' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'Η Ελένη σχεδίασε 4 ευθείες γραμμές, αλλά δύο από αυτές δεν ενώνονται μεταξύ τους (αφήνουν ένα κενό). Αυτό το σχήμα είναι τετράπλευρο;',
        'Όχι, επειδή δεν είναι κλειστό',
        ['Ναι, επειδή έχει 4 ευθείες γραμμές', 'Ναι, επειδή έχει ευθείες πλευρές', 'Ναι, είναι πεντάγωνο'],
        'Ένα πολύγωνο πρέπει να σχηματίζεται από ευθείες γραμμές 【ενωμένες άκρη με άκρη, εντελώς κλειστό】· αν έχει κενό, δεν είναι τετράπλευρο!',
        { mode: 'mc', trap: 'Αγνόηση της προϋπόθεσης ότι το πολύγωνο πρέπει να είναι κλειστό' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'Ένα κομμάτι πίτσας σχηματίζεται από «2 ευθείες γραμμές και 1 καμπύλη γραμμή» (κυκλικός τομέας). Είναι τρίγωνο;',
        'Όχι, επειδή ένα τρίγωνο πρέπει να σχηματίζεται μόνο από ευθείες γραμμές',
        ['Ναι, επειδή έχει ακριβώς 3 πλευρές', 'Ναι, είναι τετράπλευρο', 'Ναι, επειδή έχει μυτερή γωνία'],
        'Οι 3 πλευρές ενός τριγώνου 【πρέπει να είναι όλες ευθείες γραμμές】· αν υπάρχει έστω και μία καμπύλη, δεν είναι τρίγωνο!',
        { mode: 'mc', trap: 'Αγνόηση ότι όλες οι πλευρές ενός πολυγώνου πρέπει να είναι ευθείες' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, 'Αν βάλουμε 2 ίδια τετράγωνα κολλητά το ένα δίπλα στο άλλο, τι σχήμα θα σχηματίσει το εξωτερικό περίγραμμα;',
        'Ορθογώνιο (τετράπλευρο)', ['Οκτάγωνο', 'Εξάγωνο', 'Τρίγωνο'],
        'Όταν δύο τετράγωνα ενώνονται δίπλα-δίπλα, το εξωτερικό περίγραμμα εξακολουθεί να έχει μόνο 4 ευθείες πλευρές, άρα είναι ορθογώνιο (τετράπλευρο) και σε καμία περίπτωση οκτάγωνο!',
        { mode: 'mc', trap: 'Λανθασμένη πρόσθεση των πλευρών (απάντηση οκτάγωνο)' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, 'Σύμφωνα με τα μαθηματικά του δημοτικού, ποια από τις παρακάτω προτάσεις είναι 【σωστή】;',
        'Τόσο τα τετράγωνα όσο και τα ορθογώνια ανήκουν στα τετράπλευρα',
        ['Μόνο τα ορθογώνια ανήκουν στα τετράπλευρα, τα τετράγωνα όχι', 'Μόνο τα τετράγωνα ανήκουν στα τετράπλευρα, τα ορθογώνια όχι', 'Τα τετράγωνα, τα ορθογώνια και οι κύκλοι ανήκουν στα τετράπλευρα'],
        'Κάθε κλειστό επίπεδο σχήμα που σχηματίζεται από 4 ευθείες γραμμές είναι τετράπλευρο, άρα τόσο τα τετράγωνα όσο και τα ορθογώνια είναι τετράπλευρα!',
        { mode: 'mc', trap: 'Αγνόηση ότι τόσο το τετράγωνο όσο και το ορθογώνιο είναι τετράπλευρα' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, 'Ένα ορθογώνιο χαρτί χειροτεχνίας έχει αρχικά 4 γωνίες. Αν 【κόψουμε σε ευθεία γραμμή 1 μικρή γωνία του】, τι σχήμα γίνεται το υπόλοιπο μεγάλο κομμάτι χαρτιού;',
        'Πεντάγωνο', ['Τρίγωνο', 'Τετράπλευρο', 'Εξάγωνο'],
        'Κόβοντας 1 μικρή γωνία δημιουργείται 1 νέα λοξή πλευρά, οπότε από 4 πλευρές γίνονται 5 πλευρές· άρα είναι πεντάγωνο!',
        { mode: 'mc', trap: 'Χωρική σκέψη: λανθασμένη αντίληψη ότι αφαιρώντας 1 γωνία μένουν 3 γωνίες (τρίγωνο)' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, 'Σχεδιάζουμε 2 ίδια μικρά τετράγωνα κολλητά δίπλα-δίπλα (1 αριστερά και 1 δεξιά). Πόσα τετράπλευρα μπορούμε να μετρήσουμε 【συνολικά】 στο σχήμα;',
          '3 ημέρες', ['2 νομίσματα', '4 αριθμοί', '1 νόμισμα'],
          '1 μικρό αριστερό τετράγωνο + 1 μικρό δεξιό τετράγωνο + 1 μεγάλο ορθογώνιο που σχηματίζουν μαζί = συνολικά 3 τετράπλευρα!',
          { mode: 'fill', trap: 'Συνδυαστική μέτρηση σχημάτων: παράλειψη του μεγάλου εξωτερικού τετραπλεύρου' });
      }
      return H.mkQ(3, 'Μέσα σε ένα μεγάλο τρίγωνο τραβάμε μια ευθεία γραμμή από την κορυφή προς τη βάση, χωρίζοντάς το σε 2 μικρά τρίγωνα (αριστερό και δεξιό). Πόσα τρίγωνα μπορούμε να μετρήσουμε 【συνολικά】 στο σχήμα;',
        '3 ημέρες', ['2 νομίσματα', '4 αριθμοί', '1 νόμισμα'],
        '1 μικρό αριστερό τρίγωνο + 1 μικρό δεξιό τρίγωνο + 1 μεγάλο τρίγωνο = συνολικά 3 τρίγωνα!',
        { mode: 'fill', trap: 'Συνδυαστική μέτρηση σχημάτων: παράλειψη του μεγάλου εξωτερικού τριγώνου' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, 'Τι είδους γραμμή δείχνει το παρακάτω σχήμα;',
        'Ευθεία γραμμή', ['Καμπύλη γραμμή', 'Κύκλος', 'Πυραμίδα'],
        'Αυτή η γραμμή είναι ίσια χωρίς καμπύλες, άρα είναι ευθεία γραμμή.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, 'Τι είδους γραμμή δείχνει το παρακάτω σχήμα;',
        'Καμπύλη γραμμή', ['Ευθεία γραμμή', 'Τετράγωνο', 'Τρίγωνο'],
        'Αυτή η γραμμή είναι κυρτή και όχι ίσια, άρα είναι καμπύλη γραμμή.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, 'Παρατήρησε το περίγραμμα του παρακάτω ημικυκλίου. Από τι είδους γραμμές αποτελείται;',
        'Έχει και ευθεία και καμπύλη γραμμή', ['Έχει μόνο ευθείες γραμμές', 'Έχει μόνο καμπύλες γραμμές', 'Δεν έχει καμία γραμμή'],
        'Η βάση του ημικυκλίου είναι ευθεία γραμμή και το επάνω τόξο είναι καμπύλη γραμμή, άρα έχει και ευθεία και καμπύλη γραμμή.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'Για να σχεδιάσουμε μια ίσια ευθεία γραμμή στο τετράδιο, ποιο από τα παρακάτω σχολικά είδη πρέπει να χρησιμοποιήσουμε;',
        'Χάρακας', ['Στρογγυλό κέρμα', 'Γόμα', 'Ξύστρα'],
        'Με την ίσια πλευρά του χάρακα μπορούμε να σχεδιάσουμε μια ίσια ευθεία γραμμή.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['Η ίσια άκρη ενός βιβλίου', 'Η ίσια άκρη του πίνακα', 'Ένα τεντωμένο κορδόνι παπουτσιού', 'Η άκρη του πλαισίου της πόρτας']);
      return H.mkQ(1, 'Ποιο από τα παρακάτω παραδείγματα της καθημερινότητας μοιάζει περισσότερο με 【ευθεία γραμμή】;',
        straightObj, ['Το ουράνιο τόξο στον ουρανό', 'Ένα στρογγυλό χούλα χουπ', 'Το κυρτό περίγραμμα μιας μπανάνας'],
        straightObj + ' είναι ίσιο χωρίς να λυγίζει, άρα είναι παράδειγμα ευθείας γραμμής.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['Το ουράνιο τόξο στον ουρανό', 'Ένα στρογγυλό χούλα χουπ', 'Μια κυματιστή κορδέλα', 'Η άκρη μιας μπανάνας']);
      return H.mkQ(1, 'Ποιο από τα παρακάτω παραδείγματα της καθημερινότητας μοιάζει περισσότερο με 【καμπύλη γραμμή】;',
        curveObj, ['Η άκρη του χάρακα', 'Η άκρη του βιβλίου των μαθηματικών', 'Ένα τεντωμένο λαστιχάκι'],
        curveObj + ' είναι καμπυλωτό, άρα ανήκει στις καμπύλες γραμμές.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, 'Από τι είδους γραμμή αποτελείται το περίγραμμα του «κύκλου»;',
        'Έχει μόνο καμπύλες γραμμές', ['Έχει μόνο ευθείες γραμμές', 'Έχει και ευθεία και καμπύλη γραμμή', 'Έχει μόνο 4 ευθείες γραμμές'],
        'Ο κύκλος σχηματίζεται από 1 ομαλή καμπύλη γραμμή και δεν έχει ευθείες γραμμές.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['Τρίγωνο', 'Τετράγωνο', 'Ορθογώνιο', 'Πεντάγωνο']);
      return H.mkQ(1, '"' + shape + ' » από τι είδους γραμμές αποτελείται το περίγραμμά του;',
        'Έχει μόνο ευθείες γραμμές', ['Έχει μόνο καμπύλες γραμμές', 'Έχει και ευθεία και καμπύλη γραμμή', 'Δεν έχει ευθείες γραμμές'],
        shape + ' έχει μόνο ευθείες πλευρές.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, 'Το τυπωμένο κεφαλαίο αγγλικό γράμμα « ' + ch + ' » από τι είδους γραμμές αποτελείται;',
        'Έχει μόνο ευθείες γραμμές', ['Έχει μόνο καμπύλες γραμμές', 'Έχει και ευθεία και καμπύλη γραμμή', 'Έχει μόνο κύκλους'],
        'Το γράμμα ' + ch + ' αποτελείται μόνο από ίσιες ευθείες γραμμές.', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, 'Το τυπωμένο κεφαλαίο αγγλικό γράμμα « ' + ch + ' » από τι είδους γραμμές αποτελείται;',
        'Έχει μόνο καμπύλες γραμμές', ['Έχει μόνο ευθείες γραμμές', 'Έχει και ευθεία και καμπύλη γραμμή', 'Έχει μόνο 2 ευθείες γραμμές'],
        'Το γράμμα ' + ch + ' είναι ολόκληρο καμπυλωτό και έχει μόνο καμπύλες γραμμές.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, 'Ο τυπωμένος αριθμός « ' + num + ' » από τι είδους γραμμές αποτελείται;',
        isCur ? 'Έχει μόνο καμπύλες γραμμές' : 'Έχει μόνο ευθείες γραμμές',
        [isCur ? 'Έχει μόνο ευθείες γραμμές' : 'Έχει μόνο καμπύλες γραμμές', 'Έχει και ευθεία και καμπύλη γραμμή', 'Δεν έχει καμία γραμμή'],
        'Ο αριθμός ' + num + (isCur ? ' αποτελείται μόνο από καμπύλες γραμμές.' : ' αποτελείται μόνο από ίσιες ευθείες γραμμές.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' Από το σπίτι στο σχολείο υπάρχουν δύο δρόμοι: ο δρόμος Α είναι μια 【ευθεία γραμμή】 και ο δρόμος Β είναι μια κυρτή 【καμπύλη γραμμή】. Ποιος δρόμος είναι πιο κοντός;',
        'Ο δρόμος Α (η ευθεία γραμμή είναι πιο κοντή)', ['Ο δρόμος Β (η καμπύλη γραμμή είναι πιο κοντή)', 'Και οι δύο δρόμοι έχουν το ίδιο μήκος', 'Δεν μπορούν να συγκριθούν'],
        'Μεταξύ δύο σημείων, η απόσταση σε ευθεία γραμμή είναι η πιο σύντομη!', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, 'Η παρακάτω γραμμή είναι τοποθετημένη λοξά (ούτε οριζόντια ούτε κατακόρυφα). Σε ποιο είδος γραμμής ανήκει;',
        'Ευθεία γραμμή', ['Καμπύλη γραμμή', 'Μισή ευθεία και μισή καμπύλη', 'Κυκλικό τόξο'],
        'Εφόσον η ίδια η γραμμή είναι ίσια και δεν λυγίζει, είτε είναι οριζόντια, είτε κατακόρυφη, είτε λοξή, είναι 【ευθεία γραμμή】!',
        { mode: 'mc', trap: 'Λανθασμένη αντίληψη ότι μια λοξή γραμμή δεν είναι ευθεία', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, 'Το τυπωμένο κεφαλαίο αγγλικό γράμμα « ' + ch + ' » από τι είδους γραμμές αποτελείται;',
        'Έχει και ευθεία και καμπύλη γραμμή', ['Έχει μόνο καμπύλες γραμμές', 'Έχει μόνο ευθείες γραμμές', 'Έχει μόνο 1 ευθεία γραμμή'],
        'Το γράμμα ' + ch + ' έχει ίσια ευθεία γραμμή στα αριστερά και καμπύλη γραμμή στα δεξιά, άρα έχει και τα δύο!',
        { mode: 'mc', trap: 'Παράβλεψη του ευθύγραμμου τμήματος και λανθασμένη απάντηση μόνο καμπύλη' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'Η Σοφία σχεδίασε με τον χάρακα μια τεθλασμένη γραμμή σε σχήμα «Ζ» σαν κεραυνό. Αυτό το σχήμα περιέχει καμπύλες γραμμές;',
        'Όχι, όλες είναι ευθείες γραμμές', ['Ναι, επειδή έχει στροφές (γωνίες)', 'Όλες είναι καμπύλες γραμμές', 'Έχει 2 καμπύλες και 1 ευθεία γραμμή'],
        'Μια τεθλασμένη γραμμή με μυτερές γωνίες σχηματίζεται από πολλές ίσιες ευθείες γραμμές ενωμένες μεταξύ τους, 【χωρίς καθόλου καμπύλες】!',
        { mode: 'mc', trap: 'Λανθασμένη θεώρηση της τεθλασμένης γραμμής ως καμπύλης' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, 'Ένα νήμα πάνω στο τραπέζι είναι αρχικά κυματιστό (καμπύλη γραμμή). Όταν τεντώσουμε δυνατά τις δύο άκρες του, τι είδους γραμμή γίνεται τώρα;',
        'Ευθεία γραμμή', ['Παραμένει καμπύλη γραμμή', 'Κύκλος', 'Έχει και ευθεία και καμπύλη γραμμή'],
        'Όταν τεντώνουμε ένα μαλακό νήμα ώστε να γίνει ίσιο, μετατρέπεται από καμπύλη σε ευθεία γραμμή!',
        { mode: 'mc', trap: 'Μη κατανόηση ότι το τέντωμα ενός νήματος αλλάζει το είδος της γραμμής' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, 'Παρατήρησε το παρακάτω ημικύκλιο. Πόσες ευθείες γραμμές και πόσες καμπύλες γραμμές έχει συνολικά το περίγραμμά του;',
        '1 ευθεία γραμμή και 1 καμπύλη γραμμή', ['0 ευθείες γραμμές και 1 καμπύλη γραμμή', '2 ευθείες γραμμές και 1 καμπύλη γραμμή', '1 ευθεία γραμμή και 2 καμπύλες γραμμές'],
        'Η βάση του ημικυκλίου είναι 1 ευθεία γραμμή και το πάνω τόξο είναι 1 καμπύλη γραμμή!',
        { mode: 'mc', trap: 'Παράλειψη μέτρησης της 1 ευθείας γραμμής στη βάση του ημικυκλίου', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, 'Ο στίβος του σχολικού γηπέδου έχει δύο μακριές ευθείες πλευρές και δύο κυρτές καμπύλες στα άκρα. Από τι γραμμές αποτελείται το περίγραμμα του στίβου;',
        '2 ευθείες γραμμές και 2 καμπύλες γραμμές', ['Μόνο 1 καμπύλη γραμμή', '4 ευθείες γραμμές', '1 ευθεία γραμμή και 1 καμπύλη γραμμή'],
        'Οι δύο πλαϊνές πλευρές του στίβου είναι 2 ευθείες γραμμές και τα δύο άκρα του είναι 2 καμπύλες γραμμές, άρα έχει και ευθείες και καμπύλες γραμμές!',
        { mode: 'mc', trap: 'Λανθασμένη θεώρηση όλου του στίβου ως κύκλου που έχει μόνο καμπύλη γραμμή' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['Δ', '工', '王', '土']);
      return H.mkQ(3, 'Ποιος από τους παρακάτω κινεζικούς χαρακτήρες στην έντυπη μορφή του 【αποτελείται μόνο από ευθείες γραμμές】, χωρίς καμία καμπύλη γραμμή;',
        '"' + straightChar + '"', ['«九»', '«心»', '«乙»'],
        '"' + straightChar + ' » αποτελείται μόνο από ίσιες οριζόντιες και κάθετες γραμμές, ενώ τα «九, 心, 乙» έχουν καμπύλες γραμμές!',
        { mode: 'mc', trap: 'Προχωρημένη γεωμετρική παρατήρηση χαρακτήρων' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, 'Το 【περίγραμμα】 ενός παραθύρου σχηματίζεται από «1 ορθογώνιο κάτω» και «1 ημικύκλιο πάνω» ενωμένα χωρίς γραμμή στη μέση, σε σχήμα αψίδας. Πόσες ευθείες και πόσες καμπύλες γραμμές έχει συνολικά αυτό το 【περίγραμμα】;',
        '3 ευθείες γραμμές και 1 καμπύλη γραμμή', ['4 ευθείες γραμμές και 1 καμπύλη γραμμή', '2 ευθείες γραμμές και 2 καμπύλες γραμμές', '3 ευθείες γραμμές και 2 καμπύλες γραμμές'],
        'Το περίγραμμα της αψίδας έχει μόνο 3 ευθείες γραμμές (αριστερά, δεξιά και κάτω· η πάνω πλευρά του ορθογωνίου είναι εσωτερική και δεν ανήκει στο περίγραμμα), συν 1 ημικυκλική καμπύλη γραμμή στην κορυφή!',
        { mode: 'mc', trap: 'Προχωρημένο σύνθετο περίγραμμα: λανθασμένη μέτρηση της εσωτερικής πλευράς ως 4ης ευθείας γραμμής' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['μήλο', 'Μπανάνα', 'πορτοκάλι', 'Αχλάδι', 'Σταφύλι'],
    ['Γατάκι', 'Σκυλάκι', 'Κουνελάκι', 'Αρκουδάκι', 'Παπάκι'],
    ['Μολύβι', 'Γόμα', 'Χάρακας', 'Ψαλίδι', 'σχολική τσάντα'],
    ['Λεωφορείο', 'Ταξί', 'Τραμ', 'Μίνι μπας', 'Ποδήλατο']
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
      return H.mkQ(1, 'Παρατήρησε την παρακάτω εικόνα: ποιο βρίσκεται 【πιο αριστερά απ\' όλα】;',
        items[0], [items[4], items[1], items[2]],
        'Το τετράγωνο που βρίσκεται πιο κοντά στο βέλος «← Αριστερά» είναι « ' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Παρατήρησε την παρακάτω εικόνα: ποιο βρίσκεται 【πιο δεξιά απ\' όλα】;',
        items[4], [items[0], items[3], items[2]],
        'Το τετράγωνο που βρίσκεται πιο κοντά στο βέλος «Δεξιά →» είναι « ' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, 'Παρατήρησε την παρακάτω εικόνα: δίπλα στο « ' + items[k] + ' », ποιο βρίσκεται 【αριστερά】;',
        items[k - 1], wr,
        'Ανάμεσα στους τέσσερις αριθμούς « ' + items[k] + ' », μία θέση αριστερά είναι « ' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, 'Παρατήρησε την παρακάτω εικόνα: δίπλα στο « ' + items[k] + ' », ποιο βρίσκεται 【δεξιά】;',
        items[k + 1], wr,
        'Ανάμεσα στους τέσσερις αριθμούς « ' + items[k] + ' », μία θέση δεξιά είναι « ' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, 'Παρατήρησε την παρακάτω εικόνα: για τα « ' + items[k - 1] + ' » και το « ' + items[k + 1] + ' », ποιο βρίσκεται 【ανάμεσά τους】;',
        items[k], wr,
        'Ανάμεσα στα « ' + items[k - 1] + ' » και το « ' + items[k + 1] + ' » στη μέση βρίσκεται « ' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Παρατήρησε την παρακάτω εικόνα: από τα 5 αντικείμενα, ποιο βρίσκεται 【ακριβώς στη μέση】;',
        items[2], [items[1], items[3], items[0]],
        'Από 5 αντικείμενα, ακριβώς στη μέση είναι το 3ο, δηλαδή « ' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, 'Παρατήρησε την παρακάτω εικόνα: μετρώντας από 【αριστερά】, ποιο είναι το ' + n + ' ο;',
        items[n - 1], wr,
        'Μετρώντας από αριστερά προς τα δεξιά μέχρι το ' + n + ' ο τετράγωνο, είναι « ' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, 'Παρατήρησε την παρακάτω εικόνα: μετρώντας από 【δεξιά】, ποιο είναι το ' + n + ' ο;',
        items[idx], wr,
        'Μετρώντας από δεξιά προς τα αριστερά, το ' + n + ' ο τετράγωνο, είναι « ' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['Βιβλίο ιστοριών', 'Βιβλίο μαθηματικών', 'Εικονογραφημένο βιβλίο'], ['Κούκλα', 'Τουβλάκια', 'μπάλα ποδοσφαίρου']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Η ραφιέρα έχει τρία ράφια: το « ' + books[0] + ' » βρίσκεται από το « ' + books[1] + ' » πιο πάνω, και από το « ' + books[2] + ' » βρίσκεται από το « ' + books[1] + ' » πιο κάτω. Τι βρίσκεται 【 ' + (askTop ? 'πιο ψηλά' : 'πιο χαμηλά') + ' 】;',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], 'Στο ίδιο ύψος'],
        'Η σειρά από πάνω προς τα κάτω είναι: ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Στην ουρά για εισιτήρια, ' + ps[0] + ' βρίσκεται από ' + ps[1] + ' πιο μπροστά, και από ' + ps[2] + ' βρίσκεται από ' + ps[1] + ' πιο πίσω. Ποιος βρίσκεται 【 ' + (askFront ? 'πιο μπροστά απ\' όλους' : 'πιο πίσω απ\' όλους') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], 'Δεν μπορεί να προσδιοριστεί'],
        'Η σειρά από μπροστά προς τα πίσω είναι: ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' μήλα'; });
      return H.mkQ(1, 'Παρατήρησε την παρακάτω εικόνα: από « ' + items[k] + ' », πόσα αντικείμενα βρίσκονται συνολικά 【αριστερά】;',
        k + ' μήλα', wr,
        'Μέτρησε από « ' + items[k] + ' » όλα τα τετράγωνα αριστερά (χωρίς το ίδιο), είναι συνολικά ' + k + ' μήλα.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' μήλα'; });
      return H.mkQ(1, 'Παρατήρησε την παρακάτω εικόνα: από « ' + items[k] + ' », πόσα αντικείμενα βρίσκονται συνολικά 【δεξιά】;',
        ans + ' μήλα', wr,
        'Μέτρησε από « ' + items[k] + ' » όλα τα τετράγωνα δεξιά (χωρίς το ίδιο), είναι συνολικά ' + ans + ' μήλα.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, 'Πρόσεξε καλά την κατεύθυνση: παρατήρησε την παρακάτω εικόνα και μέτρησε από 【δεξιά】 το ' + n + ' ο;',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        'Πρέπει να ξεκινήσεις από το δεξί άκρο « ' + items[4] + ' » ως 1ο και να μετρήσεις προς τα αριστερά· το ' + n + ' ο είναι « ' + items[rightIdx] + ' » (πρόσεξε να μη μετρήσεις κατά λάθος από αριστερά βρίσκοντας « ' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: 'Παράβλεψη του «από δεξιά» και συνήθεια μέτρησης από αριστερά', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Διάβασε προσεκτικά! Παρατήρησε την παρακάτω εικόνα: το « ' + items[k] + ' » βρίσκεται ακριβώς στα 【αριστερά】 ποίου αντικειμένου;',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + ' » βρίσκεται από « ' + items[ansIdx] + ' » στα αριστερά (πρόσεξε, δεν ρωτάει τι είναι στα αριστερά του « ' + items[k] + ' »!).',
        { mode: 'mc', trap: 'Σύγχυση αντίστροφης διατύπωσης: «στα αριστερά τίνος είναι το Α» αντί για «τι είναι στα αριστερά του Α»', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Διάβασε προσεκτικά! Παρατήρησε την παρακάτω εικόνα: το « ' + items[k] + ' » βρίσκεται ακριβώς στα 【δεξιά】 ποίου αντικειμένου;',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + ' » βρίσκεται από « ' + items[ansIdx] + ' » στα δεξιά (πρόσεξε, δεν ρωτάει τι είναι στα δεξιά του « ' + items[k] + ' »!).',
        { mode: 'mc', trap: 'Σύγχυση αντίστροφης διατύπωσης: «στα δεξιά τίνος είναι το Α» αντί για «τι είναι στα δεξιά του Α»', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'Οι μαθητές κάνουν ουρά για το σχολικό λεωφορείο· ' + name + ' έχει μπροστά ' + a + ' άτομα, και πίσω ' + b + ' άτομα. Πόσα άτομα είναι 【συνολικά】 σε αυτή την ουρά;',
        tot + ' άτομα', [(a + b) + ' άτομα', (tot + 1) + ' άτομα', (a + b - 1) + ' άτομα'],
        'Μπροστά ' + a + ' άτομα + ' + name + ' ο ίδιος/η ίδια 1 άτομο + πίσω ' + b + ' άτομα = ' + tot + ' άτομα (μην ξεχάσεις να μετρήσεις και τον εαυτό σου!).',
        { mode: 'fill', trap: 'Παράλειψη του ίδιου του προσώπου στον υπολογισμό του συνόλου της ουράς' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'Οι μαθητές κάνουν ουρά για βράβευση· μετρώντας από μπροστά, ' + name + ' βρίσκεται στη θέση ' + n + ' μήλα. ' + name + ' πόσους συμμαθητές έχει 【μπροστά】;',
        ans + ' παιδιά', [n + ' παιδιά', (n + 1) + ' παιδιά', (ans - 1) + ' παιδιά'],
        'βρίσκεται στη θέση ' + n + ' η θέση σημαίνει ότι μαζί με τον εαυτό του/της υπάρχουν ' + n + ' άτομα, άρα μπροστά υπάρχουν ' + n + ' − 1 = ' + ans + ' συμμαθητές!',
        { mode: 'fill', trap: 'Σύγχυση μεταξύ «ποια θέση» και «πόσοι βρίσκονται μπροστά»' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Αρχικά βρισκόταν στον ' + startF + ' ο όροφο, πήρε το ασανσέρ και ανέβηκε ' + up + ' ορόφους· σε ποιον όροφο έφτασε τώρα;',
        endF + ' ος όροφος', [(endF - 1) + ' ος όροφος', (endF + 1) + ' ος όροφος', Math.abs(startF - up) + ' ος όροφος'],
        ': περικλείεται από ' + startF + ' ος όροφος, ανεβαίνει ' + up + ' ορόφους: ' + startF + ' + ' + up + ' = ' + endF + ' ος όροφος.',
        { mode: 'fill', trap: 'Σύγχυση πρόσθεσης/αφαίρεσης ορόφων ή παράλειψη ορόφων' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, 'Μια σειρά παιδιών βγάζει ομαδική φωτογραφία· μετρώντας από αριστερά ' + name + ' βρίσκεται στη θέση ' + a + ' ο, και μετρώντας από δεξιά ' + name + ' βρίσκεται στη θέση ' + b + ' ο. Πόσα παιδιά υπάρχουν 【συνολικά】 σε αυτή τη σειρά;',
        tot + ' παιδιά', [(a + b) + ' παιδιά', (a + b + 1) + ' παιδιά', (tot - 1) + ' παιδιά'],
        name + ' μετρήθηκε δύο φορές (από αριστερά και από δεξιά), οπότε πρέπει να αφαιρέσουμε τη 1 επιπλέον φορά: ' + a + ' + ' + b + ' − 1 = ' + tot + ' παιδιά!',
        { mode: 'fill', trap: 'Προχωρημένο πρόβλημα ουράς: μέτρηση του ίδιου προσώπου δύο φορές χωρίς αφαίρεση του 1' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? 'δεξί χέρι' : 'αριστερό χέρι';
      var opp = hand === 'δεξί χέρι' ? 'αριστερή πλευρά' : 'δεξιά πλευρά';
      var same = hand === 'δεξί χέρι' ? 'δεξιά πλευρά' : 'αριστερή πλευρά';
      return H.mkQ(3, 'Ο κύριος Κώστας στέκεται 【αντικριστά】 με όλη την τάξη κάνοντας πρωινή γυμναστική. Σηκώνει το 【 ' + hand + ' 】· από τη μεριά των μαθητών που κάθονται, σε ποια πλευρά τους βρίσκεται το σηκωμένο χέρι του δασκάλου;',
        opp, [same, 'μπροστά', 'πίσω'],
        'Όταν δύο άτομα στέκονται 【πρόσωπο με πρόσωπο】, το αριστερά και το δεξιά αντιστρέφονται εντελώς: το ' + hand + ' θα βρίσκεται στην ' + opp + '!',
        { mode: 'mc', trap: 'Προχωρημένη χωρική σχετικότητα: λήθη της αντιστροφής αριστερά-δεξιά όταν στέκονται πρόσωπο με πρόσωπο' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
