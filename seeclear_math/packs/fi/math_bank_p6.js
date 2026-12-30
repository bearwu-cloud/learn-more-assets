(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['fi']=r.LM_MATH_BANKS_BY_LANG['fi']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['Leo', 'Aino', 'Eino', 'Emma', 'Onni', 'Sofia', 'Väinö', 'Venla', 'Oliver', 'Ella', 'Elias', 'Lilja', 'Eetu', 'Helmi', 'Mikael', 'Isla'];
  var ADULTS = ['opettaja Korhonen', 'opettaja Virtanen', 'johtaja Mäkinen', 'äiti', 'isä', 'rouva Virtanen', 'Liisa-täti', 'Pekka-setä', 'Mikko-setä', 'herra Laine'];
  var SHOPS = ['paperikauppa', 'supermarket', 'urheilukauppa', 'kirjakauppa', 'lelukauppa', 'tavaratalo', 'elektroniikkaliike', 'leipomo', 'hedelmäkauppa', 'vaatekauppa'];
  var PLACES = ['koulu', 'kirjasto', 'liikuntahalli', 'puisto', 'metroasema', 'asukastalo', 'uimahalli', 'kauppakeskus', 'pyöräpuisto', 'laituri'];
  var ITEMS_STATIONERY = ['kuulakärkikynä', 'vihko', 'korostuskynä', 'viivoitin', 'penaali', 'huopakynä', 'kansio', 'pyyhekumi'];
  var ITEMS_SNACK = ['keksi', 'suklaa', 'mehu', 'maito', 'munatorttu', 'leipä', 'omena', 'appelsiini', 'mehujää', 'voileipä'];
  var ITEMS_SPORT = ['lenkkarit', 'koulureppu', 'jalkapallo', 'sulkapallomaila', 'urheilupaita', 'juomapullo', 'pyöräilykypärä', 'uimalasit'];
  var CLUBS = ['kuoro', 'koripallojoukkue', 'ohjelmointikerho', 'matematiikkakerho', 'kuvataidekerho', 'yleisurheilujoukkue', 'uintijoukkue', 'shakkikerho'];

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
      return r ? (w + ' ja ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' €') : (v.toFixed(1).replace(/\.0$/, '') + ' €');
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
    var DIRS8 = ['pohjoinen', 'koillinen', 'itä', 'kaakko', 'etelä', 'lounas', 'länsi', 'luode'];
    var SOLIDS8 = ['kolmikulmainen pyramidi', 'nelikulmainen pyramidi', 'viisikulmainen pyramidi', 'kuusikulmainen pyramidi', 'kolmikulmainen prisma', 'nelikulmainen prisma', 'viisikulmainen prisma', 'kuusikulmainen prisma'];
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
          cand = 'ensin suuntaan ' + DIRS8[(i1 + guard) % 8] + ', sitten suuntaan ' + DIRS8[(i2 + guard + 1) % 8];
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Ennen upottamista</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">Pituus ' + L + ' cm × leveys ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'Kappale') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Upottamisen jälkeen (kokonaan upoksissa)</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">Halkaisija ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('Halkaisija ' + rOrD + ' ' + u) : ('Säde ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Suora osuus ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Leveys (halkaisija) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">Suuren ympyrän säde ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Neliön sivun pituus ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Matka(' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Aika(' + (tUnit || 'h') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">kupera kulma a</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Myyntimäärä') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">Halkaisija ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">Korkeus ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">Sivutahko (suorakulmio)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['fi'] = root.LM_MATH_BANKS_BY_LANG['fi'] || {};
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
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
      return H.mkQ(1, 'Laske: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'Kerrotaan jakaja ja jaettava luvulla 10 kokonaislukujakolaskuksi: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Laske: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        'Siirretään desimaalipistettä molemmissa yhden askelen oikealle: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Laske: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'Jakajassa on kaksi desimaalia, joten kerrotaan jaettava ja jakaja luvulla 100: ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, 'Laske: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        'Kymmenesosat eivät riitä jakamiseen, joten paikalle on merkittävä «0»; kymmenesosia ei voi ohittaa ja kirjoittaa ' + noZero + ', oikea osamäärä on ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, 'Laske ' + a + ' ÷ ' + d + ' (pyöristä vastaus kahden desimaalin tarkkuuteen):', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        'Jaa kolmanteen desimaaliin asti (' + (a / d).toFixed(3) + '), ja pyöristä sadasosien tarkkuuteen, jolloin saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, 'Laske: ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'Laskujärjestyksen mukaan (kerto- ja jakolaskut ennen yhteen- ja vähennyslaskuja) lasketaan ensin ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + ', ja lisätään ' + H.fmt(b) + ' saadaan ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, 'Laske: (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        'Laske ensin sulkeiden sisällä oleva ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ', ja jaa sitten luvulla ' + d + ' saadaan ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' Hajota luku ' + H.fmt(total) + ' L mehua kaadetaan tasan laseihin, joiden vetoisuus on ' + cap + ' L. Kuinka monta lasia saadaan täyteen?',
        cups + ' lasia', [(cups - 1) + ' lasia', (cups + 2) + ' lasia', (cups * 10) + ' lasia'],
        'Lauseke: ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (lasia).', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' Mikä viikonpäivä on päivien ' + H.pick(H.SHOPS) + ' osti ' + qty + ' samanlaista ' + item + ', maksoi yhteensä ' + H.money(total) + ', keskimäärin kappaleelta ' + item + ' maksaa?',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        'Yksikköhinta = kokonaishinta ÷ määrä = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, 'Käsityötunnilla on nauha, jonka pituus on ' + H.fmt(total) + ' m. Se leikataan ' + lenEach + ' m:n pituisiksi paloiksi rusetteja varten. Kuinka monta palaa saadaan yhteensä?',
        segs + ' palaa', [(segs + 1) + ' palaa', (segs - 2) + ' palaa', (segs * 10) + ' palaa'],
        'Palojen määrä = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (palaa).', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, 'Minkä seuraavista laskuista tulos on suurempi kuin ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        'Kun positiivinen luku jaetaan lukua 1 pienemmällä positiivisella desimaaliluvulla (esim. 0.8), osamäärä on suurempi kuin alkuperäinen luku; jakaminen yli 1:llä tai kertominen alle 1:llä pienentää tulosta.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, 'Minkä seuraavista laskuista osamäärä on sama kuin laskun « ' + H.fmt(a) + ' ÷ ' + b + '"?',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'Osamäärän muuttumattomuus: jaettava ja jakaja täytyy kertoa samalla luvulla (molemmat luvulla 100), jotta osamäärä pysyy samana.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' Hajota luku ' + H.fmt(total) + ' L soijamaitoa pullotetaan ' + cap + ' L:n pulloihin. Kuinka monta täyttä pulloa saadaan enintään, ja kuinka monta litraa soijamaitoa jää yli?',
        full + ' pulloa, yli jää ' + H.fmt(rem) + ' L',
        [full + ' pulloa, yli jää ' + H.fmt(rem * 10) + ' L', (full + 1) + ' pulloa, yli jää 0 L', (full - 1) + ' pulloa, yli jää ' + H.fmt(H.rd(rem + cap, 1)) + ' L'],
        'Alaspäin pyöristämällä saadaan enintään ' + full + ' pulloa; yleinen virhe: kokonaisluvuiksi muuttamisen jälkeen unohdetaan palauttaa desimaalipiste jakojäännökseen ja kirjoitetaan virheellisesti yli jäävän ' + H.fmt(rem * 10) + ' L! Oikea jakojäännös on ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' L.',
        { mode: 'mc', trap: 'Desimaalijakolaskun jakojäännöksen desimaalipisteen palautus' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'Supermarket pakkaa ' + H.fmt(total) + ' kg pähkinöitä pusseihin. Kuhunkin pussiin mahtuu enintään ' + cap + ' kg. Kuinka monta pussia tarvitaan vähintään kaikkien pähkinöiden pakkaamiseen?',
        need + ' kpl', [full + ' kpl', (need + 1) + ' kpl', (full - 1) + ' kpl'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' pussia, yli jää ' + H.fmt(extra) + ' kg. Ylijääville pähkinöille tarvitaan vielä 1 lisäpussi (ylöspäin pyöristys), joten tarvitaan vähintään ' + need + ' omenaa.',
        { mode: 'word', trap: 'Jakojäännöksen päättely: ylöspäin pyöristys' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' Suuressa kannussa on ' + H.fmt(totalL) + ' L sitruunateetä. Jos jokaiseen kuppiin kaadetaan ' + cupMl + ' mL, kuinka monta kuppia saadaan enintään täyteen?',
        full + ' lasia', [Math.floor(totalL / cupMl) + ' lasia', (full + 1) + ' lasia', (full * 10) + ' lasia'],
        'Yksiköt täytyy ensin muuttaa samoiksi: ' + H.fmt(totalL) + ' L = ' + Math.round(totalL * 1000) + ' mL (tai ' + cupMl + ' mL = ' + (cupMl / 1000) + ' L), sitten jaetaan ja otetaan kokonaisosa, jolloin saadaan ' + full + ' kuppia.',
        { mode: 'fill', trap: 'Litran ja millilitran yksiköiden sekoittaminen' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' osti tusinan samanlaisia kuulakärkikyniä ja maksoi ' + pay + ' euron setelillä. Myyjä antoi takaisin ' + H.money(change) + '. Kuinka monta euroa yksi kuulakärkikynä keskimäärin maksaa? (Käytä lausekkeessa sulkeita)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'Piilomäärä «tusina = 12 kpl». Lauseke: (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'Piilomäärä (tusina = 12) + vaihtoraha' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ': painokortti näyttää, että hänen matkalaukkunsa painaa ' + H.fmt(a) + ' kg, mikä on tasan henkilön ' + p[1] + ' matkalaukun painosta ' + mult + ' -kertainen. ' + p[1] + ' — kuinka monta kilogrammaa hänen matkalaukkunsa painaa?',
        H.fmt(b) + ' kg', [H.fmt(H.rd(a * mult, 2)) + ' kg', H.fmt(H.rd(a - mult, 2)) + ' kg', H.fmt(H.rd(b + 1, 1)) + ' kg'],
        'Käänteinen monikertavertailu: tiedetään, että suurempi (' + H.fmt(a) + ') on pienemmän ' + mult + ' -kertainen, joten pienempi saadaan jakolaskulla: ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kg (älä kerro pelkästään sanan «kertaa» takia).',
        { mode: 'fill', trap: 'Käänteinen monikertavertailu' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'Leipomossa keksipaketti painaa 0.25 kg ja suklaarasia maksaa ' + H.money(extraPrice) + '。' + nm + ' osti ' + qty + ' keksipaketista maksettiin yhteensä ' + H.money(total) + '. Kuinka monta euroa yksi keksipaketti keskimäärin maksaa?',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '«0.25 kg» ja «suklaan hinta» ovat molemmat ylimääräistä tietoa. Laske suoraan kokonaishinta ÷ pakettien määrä: ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: 'Ylimääräisen tiedon häiriö' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'Supermarket myy saman merkin maitoa kahdessa pakkauksessa: Pakkaus A (6 tölkkiä) maksaa ' + H.money(priceA) + ', Pakkaus B (8 tölkkiä) maksaa ' + H.money(priceB) + '. Jos ostat halvemman vaihtoehdon, kuinka monta euroa säästät keskimäärin tölkiltä?',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'Pakkaus A / tölkki: ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '; Pakkaus B / tölkki: ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '; säästö tölkiltä ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: 'Pakkausten välinen yksikköhintavertailu' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ': hänellä oli aluksi ' + H.fmt(total) + ' kg jauhoja. Kakun leipomiseen kului ' + H.fmt(used) + ' kg, ja loput pakattiin 0.4 kg:n pikkupusseihin. Kuinka monta pikkupussia saadaan enintään, ja kuinka monta kilogrammaa jauhoja jää yli?',
        bags + ' pikkupussia, yli jää ' + H.fmt(left) + ' kg',
        [(bags + 1) + ' pikkupussia, yli jää 0 kg', bags + ' pikkupussia, yli jää ' + H.fmt(H.rd(left * 10, 1)) + ' kg', Math.floor(total / pack) + ' pikkupussia, yli jää ' + H.fmt(left) + ' kg'],
        'Vähennä ensin käytetty määrä: ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kg; sitten jaa: ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' pussia, yli jää ' + H.fmt(left) + ' kg PAINAVAMPI.',
        { mode: 'word', trap: 'Vähennys ennen jakoa + desimaalijakojäännöksen palautus' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, 'Hajota luku ' + p + '% desimaaliluvuksi:', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        'Poista «%» ja siirrä desimaalipistettä kaksi askelta vasemmalle: ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, 'Muunna desimaaliluku ' + d + ' prosenttiluvuksi:', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        'Siirrä desimaalipistettä kaksi askelta oikealle ja lisää «%»: ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, 'Muunna murtoluku ' + pair[0] + '/' + pair[1] + ' prosenttiluvuksi:', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, 'Hajota luku ' + p + '% murtoluvuksi (supista alimpaan muotoon):', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100; jaa osoittaja ja nimittäjä suurimmalla yhteisellä tekijällä ' + H.gcd(p, 100) + ', supistettuna saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, 'Muunna murtoluku ' + n + '/8 prosenttiluvuksi:', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        'Muista, että 1/8 = 12.5 %, joten ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, 'Muunna sekaluku ' + w + ' ja ' + pair[0] + '/' + pair[1] + ' prosenttiluvuksi:', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        'Kokonaisosa ' + w + ' = ' + (w * 100) + '%, lisätään ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%, yhteensä ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, 'Muunna desimaaliluku ' + d + ' prosenttiluvuksi:', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '% (desimaalipiste siirtyy kaksi askelta oikealle).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, 'Hajota luku ' + p + '% desimaaliluvuksi:', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        'Siirrä desimaalipilkkua kaksi paikkaa vasemmalle: ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, '100 samanlaisesta ruudusta koostuvassa sataruudukossa on ' + shaded + ' ruutua on väritetty. Kuinka monta prosenttia koko kuviosta on värittämätöntä?',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        'Lue tehtävä tarkasti: kysytään ”värittämätöntä osaa”: 100 − ' + shaded + ' = ' + (100 - shaded) + ' ruutua, eli se on ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Lainaa kokonaisluvusta ' + k + ' prosentteina on:', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100 %, joten ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'Koska molemmat ovat prosentteja, luvut voi laskea suoraan yhteen: ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, 'Laske: 1 − ' + p + '% = ? (Ilmoita vastaus prosentteina)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'Muunna ensin 1 muotoon 100 %, 100 % − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, 'Kuinka paljon yksinumeroinen prosenttiluku ” ' + p + '%” on desimaalilukuna?', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'Yleinen virheansa: ' + p + '% = ' + p + '/100 = 0.0' + p + ', älä siirrä pilkkua vain yhden paikan ja kirjoita virheellisesti 0. ' + p + '(0.' + p + ' on ' + (p * 10) + '%)。',
        { mode: 'mc', trap: 'Yksinumeroisen prosenttiluvun muuntaminen desimaalilukuksi (nollan lisääminen)' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, 'Hajota luku ' + p + '% desimaaliluvuksi:', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        'Siirrä desimaalipilkkua kaksi paikkaa vasemmalle: ' + p + '% = ' + ans + ' (älä sekoita lukuun ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: 'Alle 1 %:n muuntaminen desimaaliluvuksi (kahden nollan lisääminen)' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 1/3 %'], [2, 3, '66 2/3 %'], [1, 6, '16 2/3 %'], [5, 6, '83 1/3 %'], [1, 7, '14 2/7 %']]);
      return H.mkQ(2, 'Muunna murtoluku ' + pair[0] + '/' + pair[1] + ' muutettuna prosenttiluvuksi (sekalukuna supistetussa muodossa):', pair[2],
        ['33%', '66%', '16 4/6 %'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (murtolukuosa täytyy ilmoittaa supistetussa muodossa).',
        { mode: 'fill', trap: 'Päättymättömän murtoluvun muuntaminen sekalukuprosentiksi ja supistaminen' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'Muunna kaikki prosenteiksi: 60 % < 62 % < 62.5 % (5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'Muunna kaikki prosenteiksi: 30.8 % < 35 % (7/20) < 38 %' },
        { arr: ['1.08', '1 1/5', '115%'], sorted: '1.08 < 115 % < 1 1/5', w1: '1.08 < 1 1/5 < 115 %', w2: '115 % < 1.08 < 1 1/5', w3: '1 1/5 < 115 % < 1.08', note: 'Muunna kaikki prosenteiksi: 108 % < 115 % < 120 % (1 1/5)' }
      ]);
      return H.mkQ(2, 'Kirjoita luku ” ' + pack.arr.join(', ') + '” suuruusjärjestykseen pienimmästä suurimpaan (pisteen saa vain täysin oikeasta järjestyksestä):', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', ja järjestä sitten luvut alkuperäisessä muodossaan.',
        { mode: 'mc', trap: 'Murtolukujen, desimaalilukujen ja prosenttien järjestäminen (täysin oikein)' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, 'Hajota luku ' + pair[0] + '% supistettuna murtolukuna:', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000, supista osoittaja ja nimittäjä supistettuun muotoon: ' + pair[1] + '。',
        { mode: 'fill', trap: 'Desimaaliprosentin laventaminen ja supistaminen supistettuun muotoon' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, 'Mikä seuraavista luvuista verrattuna lukuun ” ' + pack.q + '” 【EI ole yhtä suuri】?', pack.neq, pack.eq,
        'Lue tarkasti: kysytään 【EI ole yhtä suuri】! ' + pack.eq.join(', ') + ' ovat kaikki yhtä suuria kuin ' + pack.q + ', ainoastaan ' + pack.neq + ' ei ole yhtä suuri.',
        { mode: 'mc', trap: 'Kieltomuoto ”ei ole yhtä suuri” -tehtäväansa' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, 'Mikä seuraavista prosenttiluvuista on lukujen ' + lo[0] + ' ja ' + hi + ' välissä?', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        'Muunna molemmat päätepisteet prosenteiksi ja vertaa: ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ', vain ' + ans + ' osuu tälle välille.',
        { mode: 'mc', trap: 'Väliin sijoittumisen arviointi' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, 'Laske: ' + w + ' ja ' + H.frac(p, 100) + ' + ' + addDec + ' − 50 % = ? (Ilmoita vastaus prosentteina)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'Muunna kaikki prosenteiksi ja laske: ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: 'Murtolukujen, desimaalilukujen ja prosenttien yhdistetty lasku' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + ' Joukkueessa on yhteensä ' + tot + ' jäsentä, joista ylempien luokkien oppilaita on ' + pct + '%. Kuinka monta ylempien luokkien jäsentä joukkueessa on?',
        H.fmt(ans) + ' henkeä', [H.fmt(tot - ans) + ' henkeä', H.fmt(ans + 10) + ' henkeä', H.fmt(H.rd(tot / pct, 1)) + ' henkeä'],
        'Osa = kokonaismäärä × prosenttiosuus = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' oppilasta.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, 'Eräällä 6. luokalla on yhteensä ' + tot + ' oppilasta. Tänään ' + part + ' oppilasta osallistui aamunavauksen runonlausuntaan. Kuinka monta prosenttia koko luokasta osallistui siihen?',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        'Prosenttiosuus = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Sarjakuvakirjassa on ' + tot + ' sivua pitkästä satukirjasta on luettu ' + used + '%. Kuinka monta sivua on vielä lukematta?',
        H.fmt(ans) + ' sivua', [H.fmt(tot - ans) + ' sivua', (100 - used) + ' sivua', H.fmt(ans + 20) + ' sivua'],
        'Lukemattomat sivut = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' sivua.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, 'Kirjastosta lainattiin viime kuussa ' + orig + ' kirjaa. Tässä kuussa lainausmäärä kasvoi ' + inc + '% edelliskuusta. Kuinka monta kirjaa lainattiin tässä kuussa?',
        H.fmt(ans) + ' kirjaa', [H.fmt(orig + inc) + ' kirjaa', H.fmt(H.rd(orig * inc / 100, 1)) + ' kirjaa', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' kirjaa'],
        'Uusi arvo = alkuperäinen arvo × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' kirjaa.', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, 'Koulun tämän kuun sähkönkulutus väheni edelliskuun ' + orig + ' kWh:sta ' + dec + '%. Kuinka suuri on tämän kuun sähkönkulutus?',
        H.fmt(ans) + ' kWh', [H.fmt(orig - dec) + ' kWh', H.fmt(H.rd(orig * dec / 100, 1)) + ' kWh', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' kWh'],
        'Tämän kuun sähkönkulutus = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' kWh.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'Aikakauslehden hinta nousi alkuperäisestä ' + orig + ' eurosta ' + now + ' euroon. Kuinka monta prosenttia hinta nousi?',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        'Kasvuprosentti = (uusi arvo − alkuperäinen arvo) ÷ alkuperäinen arvo × 100 % = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (nimittäjänä on aina alkuperäinen arvo!).', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'Tekojärven vesimäärä laski ' + orig + ' × 10 000 m³:stä ' + now + ' × 10 000 m³:iin. Kuinka monta prosenttia vesimäärä väheni?',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        'Vähennysprosentti = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, '6. luokka-asteella on yhteensä ' + tot + ' oppilasta. Tänään ' + absent + ' oppilasta on tänään poissa. Mikä on tämän päivän läsnäoloprosentti?',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        'Laske ensin läsnä olevien oppilaiden määrä: ' + tot + ' − ' + absent + ' = ' + present + ' oppilasta; läsnäoloprosentti = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'Kirjamessujen kojulla on yhteensä ' + tot + ' kirjaa. Satukirjojen osuus on ' + p1 + '% ja tietokirjojen osuus on ' + p2 + '%. Kuinka monta kirjaa näitä kahta lajia on yhteensä?',
        ans + ' kirjaa', [H.rd(tot * p1 / 100, 0) + ' kirjaa', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' kirjaa', (ans + 20) + ' kirjaa'],
        'Yhteensä osuus on (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%, yhteensä ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' kirjaa.', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, 'Koulun istutuspäivänä on yhteensä ' + tot + ' ruukkukasvia. Ruusujen osuus on ' + p1 + '% ja auringonkukkien osuus on ' + p2 + '%. Kuinka monta ruukkua enemmän on ruusuja kuin auringonkukkia?',
        ans + ' ruukkua', [(p1 - p2) + ' ruukkua', H.rd(tot * (p1 + p2) / 100, 0) + ' ruukkua', (ans + 10) + ' ruukkua'],
        'Erotus on ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' ruukkua.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' keräsi ' + part + ' tarraa, mikä on tasan ' + pct + '% koko tarrasarjasta. Kuinka monta tarraa koko sarjassa on yhteensä?',
        tot + ' kpl', [H.rd(part * pct / 100, 1) + ' kpl', (part + pct) + ' kpl', (tot + 40) + ' kpl'],
        'Kokonaismäärä = osa ÷ prosenttiosuus = ' + part + ' ÷ ' + pct + '% = ' + tot + ' kpl.', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, 'Kuorossa on yhteensä ' + tot + ' jäsentä, joista poikia on ' + boysPct + '%. Kuinka monta tyttöä kuorossa on?',
        girls + ' henkeä', [(tot - girls) + ' henkeä', (100 - boysPct) + ' henkeä', (girls + 10) + ' henkeä'],
        'Tyttöjen osuus on 100 % − ' + boysPct + '% = ' + (100 - boysPct) + '%, joten tyttöjä on ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' oppilasta.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' – taskurahaa on ' + a + ' euroa, verrattuna ' + p[1] + ' enemmän ' + pct + '%。' + p[1] + ' – kuinka monta euroa hänellä on taskurahaa?',
        b + ' €', [H.fmt(a * (1 - pct / 100)) + ' €', (a - pct) + ' €', H.fmt(a * (1 + pct / 100)) + ' €'],
        'Tyypillinen käänteinen vertailuansa! Perusarvo (100 %) on ' + p[1] + ', joten ' + p[0] + ' on (1 + ' + pct + '%); ' + p[1] + ' ratkaistaan jakolaskulla: ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' euroa (älä laske ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: 'Käänteinen vertailu: A on X % suurempi kuin B, etsi B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'Eräiden lenkkareiden nykyinen hinta on ' + a + ' euroa, mikä on ' + pct + '% vähemmän kuin alkuperäinen hinta. Mikä on lenkkareiden alkuperäinen hinta euroina?',
        b + ' €', [H.fmt(a * (1 + pct / 100)) + ' €', (a + pct) + ' €', H.fmt(a / (pct / 100)) + ' €'],
        'Nykyinen hinta on alkuperäisestä hinnasta (1 − ' + pct + '%) = ' + (100 - pct) + '%; alkuperäinen hinta = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' euroa (älä kerro nykyistä hintaa suoraan luvulla 1 + ' + pct + '%)。',
        { mode: 'word', trap: 'Käänteinen vertailu: X % alkuperäistä halvempi, etsi alkuperäinen hinta' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ': hänellä oli aluksi ' + tot + ' euroa. Ensimmäisenä päivänä kului ' + p1 + '% koko summasta ja toisena päivänä 【jäljelle jääneestä summasta】 ' + p2 + '%. Kuinka monta euroa kului toisena päivänä?',
        H.fmt(day2) + ' €', [H.fmt(wrong) + ' €', H.fmt(rem1 - day2) + ' €', H.fmt(tot - rem1 + day2) + ' €'],
        'Klassinen ansa: ”jäljelle jääneestä ' + p2 + '%”! Ensimmäisen päivän jälkeen jäi ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' euroa, joten toisena päivänä kului ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' euroa (älä laske suoraan summasta ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: 'Prosenttilasku: ”X % jäljelle jääneestä”' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 2/3 %', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 1/3 %', w1: '50%', w2: '25%', w3: '66 2/3 %' }
      ]);
      return H.mkQ(2, 'Luku A on ' + pack.up + '% suurempi kuin luku B. Kuinka monta prosenttia pienempi luku B on kuin luku A?', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'Olkoon B = 100, jolloin A = ' + (100 + pack.up) + '; B on pienempi kuin A: ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (nimittäjäksi vaihtui luku A, joten vastaus ei missään nimessä ole ' + pack.up + '%!)。',
        { mode: 'mc', trap: 'Perusarvon vaihtumisen ansa' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'Juhlapöydällä on ' + apples + ' omenaa, ' + oranges + ' appelsiinia ja ' + choc + ' suklaakonvehtia. Kuinka monta prosenttia kaikista 【hedelmistä】 on omenoita?',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        'Ylimääräinen tieto harhauttaa: suklaa ei ole hedelmä! Hedelmien kokonaismäärä = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' kpl, ja omenoiden osuus on ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'Ylimääräinen häiritsevä tieto (suklaa ei ole hedelmä)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'Hedelmäkauppaan tuotiin ' + dozens + ' tusinaa kananmunia. Tarkastuksessa huomattiin, että ' + badPct + '% niistä oli rikki. Kuinka monta ehjää kananmunaa jäi?',
        good + ' kpl', [(total - good) + ' kpl', (dozens * 3) + ' kpl', (good + 6) + ' kpl'],
        'Muunna ensin piilotettu määrä: ' + dozens + ' tusinaa = ' + total + ' kpl; ehjiä on 1 − 25% = 75%, yhteensä ' + total + ' × 75% = ' + good + ' kpl.',
        { mode: 'fill', trap: 'Piilotettu lukumäärä (tusina = 12) + kysytään ehjiä, ei rikkinäisiä' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, 'Alkuperäiseltä hinnaltaan ' + orig + ' € maksavien lenkkarien hintaa korotetaan ensin ' + pct + '%, ja kuukauden kuluttua uutta hintaa alennetaan ' + pct + '%. Kuinka monta euroa halvempi lopullinen hinta on alkuperäiseen hintaan verrattuna?',
        H.fmt(orig - finalP) + ' €', ['0 € (sama kuin alkuperäinen hinta)', H.fmt(orig * pct / 100) + ' €', H.fmt(orig - finalP + 10) + ' €'],
        'Korotuksen jälkeen: ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' €; alennuksen jälkeen: × (1 − ' + pct + '%) = ' + finalP + ' €, mikä on alkuperäistä hintaa halvempi ' + (orig - finalP) + ' € (nettolasku ' + diffPct + '%, ei suinkaan sama!).',
        { mode: 'word', trap: 'Sama prosentuaalinen korotus ja alennus laskee aina hintaa' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' käytti taskurahastaan ' + p1 + '% kirjoihin ja jäljelle jääneestä summasta ' + p2 + '% paperitarvikkeisiin. Lopuksi jäljelle jäi ' + left + ' €. Kuinka paljon rahaa hänellä oli alun perin? (Näytä laskutoimitus)',
        tot + ' €', [H.fmt(H.rd(left / 0.55, 1)) + ' €', (left * 2) + ' €', (tot + 50) + ' €'],
        'Jäljelle jäänyt osuus on (1 − 20%) × (1 − 25%) = 80% × 75% = 60%; alkuperäinen summa = ' + left + ' ÷ 60% = ' + tot + ' € (älä vähennä väärin: 1 − 20% − 25% = 55%).',
        { mode: 'word', trap: 'Kokonaisluvun päättely takaperin: «X% jäljelle jääneestä»' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, '20 % alennus', 0.8], [7, '30 % alennus', 0.7], [9, '10 % alennus', 0.9], [6, '40 % alennus', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, 'Kuinka monta suoraa sivua kuviossa ' + H.pick(H.ITEMS_SPORT) + ' Ohjehinta on ' + mp + ' €, nyt tarjouksessa (' + disc[1] + '), mikä on alennettu myyntihinta euroina?',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' Eli myydään hinnalla, joka on ' + (disc[2] * 100) + '% ohjehinnasta: ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['15 % alennus', 0.85], ['25 % alennus', 0.75], ['5 % alennus', 0.95], ['35 % alennus', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' Alennusmyynnissä tuotteet, joiden alkuperäinen hinta on ' + mp + ' €, myydään kaikki tarjouksella (' + disc[0] + '). Mikä on nykyinen hinta euroina?',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%; myyntihinta = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['20 % alennus', 0.8], ['30 % alennus', 0.7], ['15 % alennus', 0.85], ['25 % alennus', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, 'Alkuperäiseltä hinnaltaan ' + mp + ' € maksava takki myydään nyt tarjouksella (' + disc[0] + '). Kuinka monta euroa asiakas säästää ostaessaan tämän takin?',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        'Säästö = ohjehinta × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, '20 % alennus'], [0.7, '30 % alennus'], [0.75, '25 % alennus'], [0.85, '15 % alennus'], [0.6, '40 % alennus']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, 'Lenkkaripari, jonka alkuperäinen hinta on ' + mp + ' €, alennetaan hintaan ' + sp + ' €. Kuinka suuri alennusprosentti lenkkareista annetaan?',
        pair[1], ['80 % alennus', '70 % alennus', pair[1] === '20 % alennus' ? '25 % alennus' : '20 % alennus'],
        'Maksuosuus = myyntihinta ÷ alkuperäinen hinta × 100% = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%, eli ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['20 % alennus', 0.8], ['10 % alennus', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, 'Yksi ' + item + ' Ohjehinta on ' + mp + ' euroa, ' + nm + ' osti ' + qty + ' kpl tarjouksella (' + disc[0] + '). Kuinka monta euroa on maksettava yhteensä?',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        'Kokonaishinta = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Hajota luku ' + p + ' € talletetaan pankkiin, ja vuotuinen korkokanta on ' + r + '%. Kuinka monta euroa korkoa kertyy 1 vuoden kuluttua?',
        inter + ' €', [(p + inter) + ' €', (inter * 10) + ' €', (inter / 2) + ' €'],
        'Yksinkertainen korko = pääoma × vuosikorko × vuodet = ' + p + ' × ' + r + '% × 1 = ' + inter + ' euroa.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Hajota luku ' + p + ' € talletetaan pankkiin 2 vuoden määräaikaistalletuksena, vuosikorko ' + r + '%. Kuinka monta euroa saa takaisin pääomineen ja korkoineen määräajan päättyessä?',
        (p + inter) + ' €', [inter + ' €', (p + inter / 2) + ' €', (p + inter * 2) + ' €'],
        '2 vuoden korko = ' + p + ' × ' + r + '% × 2 = ' + inter + ' €; pääoma ja korko yhteensä = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' euroa.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'Lelukauppa ostaa pienoismallin sisäänostohintaan ' + cost + ' € ja myy sen ' + prof + '% voitolla. Mikä on myyntihinta euroina?',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        'Myyntihinta = sisäänostohinta × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, 'Kauppias ostaa tuotteen hintaan ' + cost + ' € ja myy sen loppuunmyynnissä ' + loss + '% tappiolla. Mikä on tämän tuotteen myyntihinta euroina?',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        'Myyntihinta = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Perhe syö lounasta ravintolassa, ja ruoan alkuperäinen hinta on yhteensä ' + bill + ' €. Lisäksi maksetaan 10% palvelumaksu. Kuinka monta euroa lasku on yhteensä?',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        '10% palvelumaksu = ' + bill + ' × 10% = ' + (bill * 0.1) + ' €; loppusumma = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' osti repun, jonka ohjehinta on ' + mp + ' € ja joka on 25 % alennuksessa. Jos maksaa 200 € setelillä, kuinka paljon saa takaisin?',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        'Alennettu hinta = ' + mp + ' × 75% = ' + H.money(sp) + '; takaisin = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: 'Osta 3, saat 1 ilmaiseksi', ans: '25 % alennus', w: ['70 % alennus', '75 % alennus', '33 % alennus'], note: 'Maksat 3, saat 4: 3 ÷ 4 = 75% = 25 % alennus' },
        { txt: 'Osta 4, saat 1 ilmaiseksi', ans: '20 % alennus', w: ['80 % alennus', '25 % alennus', '15 % alennus'], note: 'Maksat 4, saat 5: 4 ÷ 5 = 80% = 20 % alennus' },
        { txt: 'Osta 1, saat 1 ilmaiseksi', ans: '50 % alennus', w: ['90 % alennus', '10 % alennus', '25 % alennus'], note: 'Maksat 1, saat 2: 1 ÷ 2 = 50% = 50 % alennus' }
      ]);
      return H.mkQ(1, 'Supermarketissa juomissa on tarjous « ' + pack.txt + ' » (kaikki pullot samanhintaisia). Mitä alennusprosenttia tämä tarjous vastaa?',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'Kauppakeskuksen julisteessa lukee «Kaikki tuotteet ' + offPct + '% OFF». Collegepaita, jonka ohjehinta on ' + mp + ' €, on nyt tarjouksessa. Mikä on alennettu myyntihinta euroina?',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        'Yleinen alennusmerkintäansa! « ' + offPct + '% OFF» tarkoittaa, että hinnasta vähennetään ' + offPct + '% (eli maksetaan ' + (100 - offPct) + '%), ei suinkaan kerrota luvulla ' + offPct + '%! Myyntihinta = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Maksuosuusprosentin ja «% OFF» -alennuksen ero' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['20 % alennus', 0.8], ['25 % alennus', 0.75], ['40 % alennus', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'Matkalaukku myydään tarjouksella (' + disc[0] + '), ja alennettu myyntihinta on ' + H.money(sp) + '. Mikä sen alkuperäinen hinta (ohjehinta) on euroina?',
        mp + ' €', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' €'],
        'Alkuperäinen hinta = alennettu hinta ÷ maksuosuus = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' euroa.',
        { mode: 'fill', trap: 'Ohjehinnan laskeminen alennetusta hinnasta' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['20 % alennus', 0.8, 20], ['25 % alennus', 0.75, 25], ['30 % alennus', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'Kovakantinen sanakirja myydään tarjouksella (' + disc[0] + '), ja se on ohjehintaa halvempi ' + save + ' €. Mikä on tämän sanakirjan ohjehinta euroina?',
        mp + ' €', [H.fmt(H.rd(save / disc[1], 1)) + ' €', (save * 2) + ' €', (mp - save) + ' €'],
        'Tehtävän ydin: ' + save + ' € on säästetty summa, joka vastaa alennusprosenttia (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%! Ohjehinta = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' euroa.',
        { mode: 'word', trap: 'Alkuperäisen hinnan laskeminen säästöstä' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, 'Untuvatakki, jonka ohjehinta on ' + mp + ' €, myydään ensin 20 % alennuksella, ja jäsenet saavat vielä 10 % lisäalennuksen (peräkkäinen alennus). Kuinka monta euroa jäsen maksaa lopulta?',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        'Peräkkäisten alennusten ansa: 20 % ja sen jälkeen 10 % alennus on × 80% × 90% = 72% (28 % alennus), ei suinkaan 30 % alennus (70%)! Myyntihinta = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Peräkkäinen alennus (alennus alennuksesta)' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' Hajota luku ' + p + ' € talletetaan pankkiin, ja vuotuinen korkokanta on ' + r + '%. Kuinka monta euroa korkoa kertyy puolen vuoden talletuksen jälkeen?',
        inter + ' €', [(inter * 2) + ' €', (inter * 12) + ' €', (p + inter) + ' €'],
        'Piilotettu aika-ansa: «puoli vuotta» = 0.5 vuotta (6/12 vuotta)! Korko = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' € (älä unohda kertoa luvulla 0.5).',
        { mode: 'fill', trap: 'Piilotettu suure: puoli vuotta = 0.5 vuotta' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, 'Samalla 400 € ohjehintaisella repulla on eri tarjous neljässä kaupassa. Missä kaupassa alennettu hinta on [halvin]?',
        'Kauppa C: 30% OFF',
        ['Kauppa A: 25 % alennus', 'Kauppa B: 20% OFF', 'Kauppa D: 20 % alennus ja sen jälkeen vielä 25 € pois'],
        'Lasketaan yksitellen: Kauppa A 400×75%=300 €; Kauppa B 400×80%=320 €; Kauppa C 400×70%=280 €; Kauppa D 400×80%−25=295 €; joten Kauppa C on halvin!',
        { mode: 'mc', trap: 'Neljän kaupan alennustapojen vertailu' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, 'Kauppias ostaa kuulokkeet sisäänostohintaan ' + cost + ' €, asettaa ohjehinnaksi 50% korotetun hinnan ja myy ne sitten 20 % alennuksella. Kuinka monta euroa voittoa kuulokkeiden myynnistä lopulta kertyy? (Tai kuinka monta prosenttia voittoa?)',
        'Voittoa ' + profit + ' € (20%)',
        ['Voittoa ' + (mp - cost) + ' € (30%)', 'Tappiota ' + profit + ' €', 'Ei voittoa eikä tappiota (0 €)'],
        'Vaiheet: (1) Ohjehinta = ' + cost + ' × (1 + 50%) = ' + mp + ' €; (2) Myyntihinta = ' + mp + ' × 80% = ' + sp + ' €; (3) Voitto = ' + sp + ' − ' + cost + ' = ' + profit + ' € (20%).',
        { mode: 'word', trap: 'Sisäänostohinta → ohjehinta → alennus → nettovoitto' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'Ravintolaruoan alkuperäinen hinta on ' + bill + ' €. Jäsenet saavat ruoasta 20 % alennuksen, mutta 10% palvelumaksu lasketaan [alkuperäisestä hinnasta]. Mikä on laskun loppusumma euroina?',
        total + ' €', [(discSp * 1.1) + ' €', (bill * 0.9) + ' €', (discSp + 10) + ' €'],
        'Tarkkana lukemisessa: palvelumaksu lasketaan alkuperäisestä hinnasta! Ruoan alennettu hinta = ' + bill + ' × 80% = ' + discSp + ' €, 10% palvelumaksu = ' + bill + ' × 10% = ' + svc + ' €, yhteensä = ' + total + ' euroa.',
        { mode: 'word', trap: '10% palvelumaksu alkuperäisestä hinnasta' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, 'Ratkaise yhtälö: ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        'Kumoa ensin yhteen- tai vähennyslasku: ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '; kumoa sitten kerto- tai jakolasku: x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, 'Ratkaise yhtälö: ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        'Lisää molemmille puolille ' + b + ' saadaan ' + a + 'x = ' + (c + b) + ', ja jaa molemmat puolet luvulla ' + a + ' , jolloin x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, 'Ratkaise yhtälö: x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'Vähennä ensin ' + b + ' , jolloin x/' + a + ' = ' + q + ', ja kerrotaan sitten luvulla ' + a + ' , jolloin x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, 'Ratkaise yhtälö: x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'Lisää ensin ' + b + ' , jolloin x/' + a + ' = ' + q + ', ja kerrotaan sitten luvulla ' + a + ' , jolloin x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, 'Ratkaise yhtälö: ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'Käsittele sulkeita yhtenä kokonaisuutena ja jaa molemmat puolet luvulla ' + a + ' , jolloin x + ' + b + ' = ' + (x + b) + ', joten x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, 'Ratkaise yhtälö: ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        'Jaetaan molemmat puolet luvulla ' + a + ' , saadaan x − ' + b + ' = ' + (x - b) + ', ja lisätään ' + b + ' , jolloin x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, 'Ratkaise yhtälö: ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'Yhdistetään ensin samanmuotoiset termit: (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', joten x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, 'Ratkaise yhtälö: ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'Yhdistetään ensin: ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, 'Ratkaise yhtälö: ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        'Kerrotaan molemmat puolet käänteisluvulla ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, 'Ratkaise yhtälö: (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' osti ' + qty + ' samanlaista ' + item + ' ja ' + extra + ' euron penaalin, ja maksoi yhteensä ' + tot + ' euroa. Kuinka paljon yksi ' + item + ' maksaa? (Ratkaise yhtälöllä)',
        unit + ' €', [Math.round((tot + extra) / qty) + ' €', (unit + 2) + ' €', (tot - extra) + ' €'],
        'Merkitään: yksi ' + item + ' maksaa x euroa: ' + qty + 'x + ' + extra + ' = ' + tot + ', josta x = ' + unit + '. Vastaus: kappalehinta on ' + unit + ' euroa.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'Suorakulmaisen kukkapenkin piiri on ' + P + ' m ja pituus ' + L + ' m. Mikä on sen leveys metreinä? (Ratkaise yhtälöllä)',
        W + ' m', [(P - L) + ' m', (P / 2 + L) + ' m', (W + 2) + ' m'],
        'Merkitään leveydeksi y metriä: 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'Jos ' + a + 'x − ' + b + ' = ' + c + ', mikä on lausekkeen ”x + ' + askAdd + '” arvo?',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        'Kompa! Ratkaistaan ensin x = ' + x + ', mutta tehtävässä kysytään x + ' + askAdd + ', joten älä lopeta x:n jälkeen! Vastaus = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'Sijoita x:n arvo lausekkeeseen ratkaisun jälkeen' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, 'Ratkaise yhtälö: ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        'Tuntematon on miinusmerkin jälkeen: älä laske lukuja ' + c + ' ja ' + b + ' yhteen! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', joten k = ' + x + '。',
        { mode: 'fill', trap: 'Tuntematon vähentäjän paikalla' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' Pöydällä on ' + a + ' tarraa — henkilöön ' + p[1] + ' — määrä kerrottuna luvulla ' + m + ' ja vähennettynä luvulla ' + less + ' kpl. ' + p[1] + ' — kuinka monta tarraa hänellä on? (Ratkaise yhtälöllä)',
        b + ' kpl', [Math.round((a - less) / m) + ' kpl', (a * m - less) + ' kpl', (b + 4) + ' kpl'],
        'Merkitään, että henkilöllä ' + p[1] + ' on x tarraa: ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (älä vähennä pelkästään sanan ”vähemmän” takia!).',
        { mode: 'word', trap: 'Käänteinen vertailu: X vähemmän kuin N × B, etsi B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' ja ' + friends + ' ystävää tilasivat yhdessä samanlaisen lounassetin. Käytettyään ' + disc + ' euron alennuskupongin he maksoivat yhteensä ' + paid + ' euroa. Mikä oli yhden lounassetin alkuperäinen hinta? (Ratkaise yhtälöllä)',
        each + ' €', [Math.round((paid + disc) / friends) + ' €', Math.round((paid - disc) / people) + ' €', (each + 5) + ' €'],
        'Henkilömääräkompa: ” ' + nm + ' ja ' + friends + ' ystävää” tarkoittaa yhteensä ' + people + ' henkilöä! Merkitään alkuperäiseksi hinnaksi x euroa: ' + people + 'x − ' + disc + ' = ' + paid + ', josta x = ' + each + '。',
        { mode: 'word', trap: 'Piilotettu lukumäärä: päähenkilö ja N ystävää = N + 1 henkilöä' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'Puolisuunnikkaan pinta-ala on ' + area + ' cm², alakanta on ' + b + ' cm ja korkeus on ' + h + ' cm. Mikä on sen yläkanta senttimetreinä? (Ratkaise yhtälöllä)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        'Merkitään yläkannaksi y cm: (y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + ', kerrotaan ensin kahdella: (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', josta saadaan y = ' + a + ' cm。',
        { mode: 'word', trap: 'Puolisuunnikkaan kaavan käänteislaskussa unohtui kertoa kahdella' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' ja ' + p[1] + ' omistavat yhteensä ' + tot + ' kuulaa. Henkilön ' + p[0] + ' kuulien määrä on ' + p[1] + ' — määrä kerrottuna luvulla ' + m + ' -kertainen. ' + p[0] + ' — kuinka monta kuulaa hänellä on?',
        (m * b) + ' pistettä', [b + ' pistettä', Math.round(tot / m) + ' pistettä', (m * b - b) + ' pistettä'],
        'Merkitään, että henkilöllä ' + p[1] + ' omistaa x kuulaa, joten ' + p[0] + ' Pöydällä on ' + m + ' x kuulaa; x + ' + m + 'x = ' + tot + ' , jolloin x = ' + b + '. Huomaa, että tehtävässä kysytään henkilöä ” ' + p[0] + '”, joten tulos on ' + m + ' × ' + b + ' = ' + (m * b) + ' kuulaa!',
        { mode: 'mc', trap: 'Summa-monikertayhtälö + kysytään suurempaa lukua (ei x)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, 'Ratkaise yhtälö: x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        'Lavennetaan samannimisiksi ja yhdistetään: 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: 'Erinimisten murtolukujen yhtälön laventaminen ja yhdistäminen' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, 'Kolmen peräkkäisen parillisen luvun summa on ' + tot + '. Mikä on niistä SUURIN parillinen luku? (Ratkaise yhtälöllä)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        'Merkitään pienimmäksi parilliseksi luvuksi x, jolloin muut kaksi lukua ovat (x + 2) ja (x + 4): x + (x + 2) + (x + 4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '; suurin luku on ' + (mid + 2) + '。',
        { mode: 'word', trap: 'Peräkkäisten parillisten lukujen erotus on 2, ja kysytään suurinta lukua' });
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
      return H.mkQ(1, 'Kuvan suorakulmaisen särmiön muotoisen vesisäiliön pituus on ' + L + ' cm ja leveys ' + W + ' cm ja alkuperäinen veden syvyys ' + h1 + ' cm. Kun säiliöön upotetaan kivi kokonaan veden alle, vedenpinta nousee korkeuteen ' + h2 + ' cm. Mikä on kiven tilavuus (cm³)?',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        'Kiven tilavuus = säiliön pohjan pinta-ala × vedenpinnan nousu = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, 'Kivi') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, 'Suorakulmaisen särmiön muotoisen vesisäiliön pituus on ' + L + ' cm ja leveys ' + W + ' cm. Säiliöön laitetaan ' + n + ' samankokoista lasikuulaa (kaikki kokonaan veden alla), jolloin veden syvyys nousee ' + h1 + ' cm:stä ' + h2 + ' cm:iin. Mikä on yhden kuulan keskimääräinen tilavuus (cm³)?',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'Lasketaan ensin ' + n + ' kuulan kokonaistilavuus: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³; jaetaan sitten luvulla ' + n + ' , jolloin yhden kuulan tilavuudeksi saadaan ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' kuulaa') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'Mittalasissa oli aluksi vettä ' + v1 + ' mL. Kun siihen upotetaan rautapallo kokonaan veden alle, vedenpinta nousee lukemaan ' + v2 + ' mL. Mikä on tämän rautapallon tilavuus (cm³)?',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³, joten rautapallon tilavuus = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, 'Hajota luku ' + L + ' L kuutiosenttimetreinä (cm³):', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 L = 1000 mL = 1000 cm³, joten ' + L + ' L = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'Akvaarion vetoisuus on ' + cm3 + ' cm³. Kuinka monta litraa (L) se on?', L + ' L',
        [H.fmt(cm3 / 100, 1) + ' L', H.fmt(cm3 / 10, 1) + ' L', cm3 + ' L'],
        cm3 + ' ÷ 1000 = ' + L + ' L.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'Suorakulmaisen särmiön muotoisen vesisäiliön sisämitat ovat: pituus ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + Hh + ' cm. Kuinka monta litraa vettä siihen mahtuu enintään?',
        capL + ' L', [(L * W * Hh) + ' L', H.fmt((L * W * Hh) / 100, 1) + ' L', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' L'],
        'Vetoisuus = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Suorakulmaisen särmiön muotoisen vesisäiliön pituus on ' + L + ' cm ja leveys ' + W + ' cm, ja sen sisällä on kokonaan veden alla oleva koralli. Tällöin veden syvyys on ' + h2 + ' cm. Kun koralli otetaan pois, veden syvyys laskee lukemaan ' + h1 + ' cm. Mikä on korallin tilavuus (cm³)?',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        'Laskeneen veden tilavuus on sama kuin korallin tilavuus: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, 'Pituus ' + L + ' cm ja leveys ' + W + ' cm kokoisessa suorakulmaisen särmiön muotoisessa vesisäiliössä on sopivasti vettä. Kun siihen laitetaan metallikappale, jonka tilavuus on ' + vol + ' cm³ (upotetaan kokonaan eikä vettä vuoda yli), kuinka monta cm vedenpinta nousee?',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        'Nousukorkeus = kappaleen tilavuus ÷ pohjan pinta-ala = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, 'Täyteen vedellä täytettyyn ylivuotoastiaan upotetaan kokonaan umpinainen puunukke. Ylivuotanutta vettä kertyy täsmälleen ' + overflow + ' mL:n mittalasin verran. Mikä on tämän puunuken tilavuus (cm³)?',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        'Täydestä astiasta ylivuotaneen veden tilavuus = upotetun kappaleen tilavuus = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, 'Hajota luku ' + Ltr + ' litraa puhdasta vettä kaadetaan tyhjään suorakulmaisen särmiön muotoiseen akvaarioon, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm. Kuinka syvää vesi on akvaariossa (cm)?',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' L = ' + (L * W * h) + ' cm³; veden syvyys = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, 'Kuution muotoisen muovilaatikon sisäsärmän pituus on ' + s + ' cm. Kuinka monta litraa vettä siihen mahtuu enintään?',
        capL + ' L', [(s * s * s) + ' L', (s * 3) + ' L', (capL * 10) + ' L'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, 'Kun epäsäännöllisen kiven tilavuus mitataan tarkasti syrjäytysmenetelmällä (vedenpinnan nousun avulla), mikä seuraavista ehdoista TÄYTYY toteutua?',
        'Kiven täytyy olla kokonaan veden alla',
        ['Kiven täytyy kellua veden pinnalla', 'Säiliön täytyy ensin olla täynnä aivan reunaan asti', 'Säiliön täytyy olla kuutio', ],
        'Jos kappaleesta vain puolet on vedessä, syrjäytyneen veden tilavuus vastaa vain upotetun osan tilavuutta eikä koko kappaletta; siksi kappaleen täytyy olla kokonaan veden alla.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, 'Kanneton paksu puulaatikko on tehty ' + th + ' cm paksusta puulevystä. Ulkopuolelta mitattuna sen pituus on ' + outL + ' cm ja leveys ' + outW + ' cm ja korkeus ' + outH + ' cm. Mikä on sen vetoisuus (cm³)?',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        'Vaikea kompa! ”Kanneton” tarkoittaa, että levy on vain pohjassa eikä kannessa: sisäpituus = ' + outL + ' − 2×' + th + ' = 20 cm, sisäleveys = ' + outW + ' − 2×' + th + ' = 15 cm, sisäkorkeudesta vähennetään vain 1 × paksuus = ' + outH + ' − ' + th + ' = 10 cm! Vetoisuus = 20 × 15 × 10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'Kanneton paksu puulaatikko (korkeudesta vähennetään vain 1 × paksuus)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'Suorakulmaisen särmiön muotoisen pahvilaatikon sisämitat ovat: pituus ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + Hh + ' cm. Kuinka monta kuutiopalikkaa, joiden särmä on ' + s + ' cm, laatikkoon mahtuu enintään?',
        ans + ' kpl', [wrong + ' kpl', (ans + 4) + ' kpl', (ans * 2) + ' kpl'],
        'Tärkeä ”sivu kerrallaan pyöristys” -kompa! Tilavuuksia ei saa jakaa suoraan keskenään (silloin saisi virheellisesti ' + wrong + ' kpl), vaan täytyy katsoa joka sivulta, montako mahtuu: pituus 11 ÷ 3 = 3 kpl, leveys 7 ÷ 3 = 2 kpl, korkeus 8 ÷ 3 = 2 kerrosta, eli enintään 3 × 2 × 2 = ' + ans + ' omenaa.',
        { mode: 'mc', trap: 'Kuutiopalikoiden pakkaaminen pyöristäen joka sivu alaspäin' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, 'Pituus ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + boxH + ' cm kokoisessa suorakulmaisen särmiön muotoisessa vesisäiliössä oli aluksi vettä syvyydeltään ' + h1 + ' cm. Kun säiliöön upotetaan iso kivi kokonaan veden alle, säiliö täyttyy ja vettä vuotaa yli ' + overflow + ' mL. Mikä on ison kiven tilavuus (cm³)?',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        'Täyttymis- ja ylivuotokompa: ison kiven tilavuus = tyhjän tilan täyttyminen + ylivuotanut vesi = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: 'Vajaaseen säiliöön laitettu kappale aiheuttaa ylivuodon' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, 'Suorakulmaisen särmiön muotoisen vesisäiliön sisämitat ovat ”pituus 0.5 m” ja ”leveys 20 cm”. Kun pienoismalli upotetaan siihen kokonaan, vedenpinta nousee ” ' + (dhCm * 10) + ' mm”. Mikä on pienoismallin tilavuus (cm³)?',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'Muunnetaan kaikki ensin senttimetreiksi: 0.5 m = 50 cm, ' + (dhCm * 10) + ' mm = ' + dhCm + ' cm; tilavuus = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'Metrien, senttimetrien ja millimetrien sekakäyttö' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, 'Pituus ' + L + ' cm ja leveys ' + W + ' cm kokoisessa akvaariossa veden syvyys oli aluksi ' + h1 + ' cm. Kun siihen laitetaan koristekivi, jonka tilavuus on ' + vol + ' cm³ (upotetaan kokonaan eikä vettä vuoda yli), mihin syvyyteen (cm) vesi NOUSEE nyt?',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        'Kompa! Vesi ”nousi” ' + dh + ' cm, mutta tehtävässä kysytään, ”mihin syvyyteen se nousi”, joten nykyinen veden syvyys = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: 'Avainsanakompa: ”nousi verran” vs. ”nousi korkeuteen”' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, 'Vesisäiliön pohjan pinta-ala on 100 cm² ja alkuperäinen veden syvyys ' + h0 + ' cm. Kun siihen laitetaan ensin iso pallo, veden syvyys nousee korkeuteen ' + h1 + ' cm; kun siihen laitetaan vielä pieni pallo (molemmat pallot veden alla), veden syvyys nousee korkeuteen ' + h2 + ' cm. Mikä on pienen pallon tilavuus (cm³)?',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        'Pieni pallo nosti vedenpintaa vain tasolta ' + h1 + ' cm tasolle ' + h2 + ' cm, joten pienen pallon tilavuus = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (älä vähennä alkuperäistä veden syvyyttä ' + h0 + ' cm)。',
        { mode: 'fill', trap: 'Kun kaksi esinettä laitetaan peräkkäin, lasketaan vain toinen vedenpinnan nousu' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, 'Täyteen ylivuotoastiaan laitetaan 1 iso rautapallo ja 2 pientä rautapalloa, jolloin vettä valuu yli ' + w1 + ' mL; jos laitetaan 1 iso rautapallo ja 5 pientä rautapalloa, vettä valuu yli ' + w2 + ' mL. Mikä on yhden ison rautapallon tilavuus (cm³)?',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        'Erotus on 3 pientä rautapalloa: (' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³; iso rautapallo = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'Isojen ja pienten pallojen tilavuuden laskeminen syrjäytysmenetelmällä' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, 'Vesisäiliön A pituus on ' + L1 + ' cm ja leveys ' + W1 + ' cm, ja veden syvyys siinä on ' + h1 + ' cm. Nyt kaikki säiliön A vesi kaadetaan tyhjään vesisäiliöön B, jonka pituus on ' + L2 + ' cm ja leveys ' + W2 + ' cm. Mikä on veden syvyys vesisäiliössä B (cm)?',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Veden tilavuus pysyy samana: ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³; veden syvyys säiliössä B = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: 'Veden tilavuus säilyy samana astiaa vaihdettaessa' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Kuvan ympyrän halkaisija on ' + d + ' cm. Laske tämän ympyrän piiri. (Käytä π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        'Piiri = π × halkaisija = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, 'Kuvan ympyrän säde on ' + r + ' cm. Laske tämän ympyrän piiri. (Käytä π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'Laske ensin halkaisija säteestä: ' + r + ' × 2 = ' + (2 * r) + ' cm; piiri = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, 'Pyöreän lautasen halkaisija on ' + d + ' cm. Kuinka monta cm on sen piiri? (Käytä π = 22/7)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        'Halkaisija on luvun 7 monikerta, joten supistaminen arvolla π = 22/7 on tarkinta: ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Pyöreän kukkapenkin säde on ' + r + ' m. Kukkapenkin reunan ympärille rakennetaan rautalanka-aita. Kuinka monta metriä pitkä aita on? (Käytä π = 22/7)',
        c + ' m', [(c / 2) + ' m', (r * 2) + ' m', (c + 22) + ' m'],
        'Piiri = 2 × ' + r + ' × 22/7 = ' + c + ' m.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Ympyrän piiri on ' + H.fmt(c) + ' cm. Kuinka monta cm on sen halkaisija? (Käytä π = 3.14)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        'Halkaisija = piiri ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Naru, jonka pituus on ' + c + ' cm pitkästä rautalangasta muodostetaan täysi ympyrä. Mikä on ympyrän säde (cm)? (Käytä π = 22/7)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        'Halkaisija = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm; säde = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, 'Polkupyörän pyörän halkaisija on ' + d + ' cm, ja pyörä pyörii eteenpäin ' + turns + ' kierrosta. Kuinka monta metriä se etenee yhteensä? (Käytä π = ' + piLbl + ')',
        H.fmt(distM) + ' m', [H.fmt(H.rd(distM * 100, 1)) + ' m', H.fmt(H.rd(distM / 2, 2)) + ' m', H.fmt(H.rd(distM * 2, 2)) + ' m'],
        '1 kierroksen matka = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' kierrosta = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' m (muista muuntaa metreiksi!).',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, 'Mikä seuraavista ympyrän ominaisuuksia koskevista väitteistä on [OIKEIN]?',
        'Samassa ympyrässä halkaisija on 2 kertaa säde, ja ympyrällä on äärettömän monta symmetria-akselia',
        ['Piin (π) tarkka arvo on tasan 3.14', 'Ison ympyrän pii (π) on suurempi kuin pienen ympyrän', 'Ympyrällä on vain 4 symmetria-akselia'],
        'Ympyrän koosta riippumatta pii (π) on aina sama päättymätön ja jaksoton desimaaliluku (noin 3.14159…), ja 3.14 on vain likiarvo. Ympyrällä on äärettömän monta symmetria-akselia.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, 'Ison ympyrän halkaisija on ' + d1 + ' cm ja pienen ympyrän halkaisija on ' + d2 + ' cm. Kuinka monta cm pitempi ison ympyrän piiri on kuin pienen ympyrän piiri? (Käytä π = 22/7)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        'Piirien erotus = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'Seinäkellon minuuttiviisarin pituus on ' + r + ' cm. Kuinka monta cm minuuttiviisarin kärki kulkee 1 tunnissa? (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        'Minuuttiviisarin pituus on säde ' + r + ' cm, ja 1 tunnissa se kiertää tasan 1 täyden kierroksen: 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'Kun ympyrän säde suurennetaan ' + k + ' -kertaiseksi, kuinka moninkertaiseksi sen piiri tulee?',
        k + ' -kertainen', [(k * k) + ' -kertainen', (k * 2) + ' -kertainen', 'Ei muutu'],
        'Koska C = 2πr, piiri on suoraan verrannollinen säteeseen: kun säde suurenee ' + k + ' -kertaiseksi, myös piiri suurenee ' + k + ' -kertaiseksi (vain pinta-ala tulee ' + (k * k) + ' -kertaiseksi!).', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, 'Lanka, jonka pituus on ' + H.fmt(rope) + ' cm pitkällä hamppuköydellä kierretään pyöreä puunrunko tasan ' + wraps + ' kertaa. Mikä on puunrungon poikkileikkauksen halkaisija (cm)? (Käytä π = 3.14)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'Laske ensin 1 kierroksen piiri: ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm; halkaisija = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' Lanka, jonka pituus on ' + total + ' cm pitkällä narulla kierretään lieriön muotoinen tölkki ' + wraps + ' kertaa, ja narua jää yli ' + extra + ' cm. Mikä on tölkin pohjan halkaisija (cm)? (Käytä π = 22/7)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'Vähennä ensin yli jäänyt ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm; halkaisija = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: 'Vähennä ensin ylimääräinen naru ja jaa sitten kierrosten määrällä' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'Suorakulmion muotoisesta paperista, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm kokoisesta suorakulmion muotoisesta askartelupaperista leikataan [SUURIN] mahdollinen ympyrä. Kuinka monta cm on tämän ympyrän piiri? (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        'Suurimman ympyrän halkaisijaa rajoittaa suorakulmion lyhyempi sivu (leveys ' + W + ' cm, ei pituus ' + L + ' cm)! Piiri = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: 'Suurin ympyrä suorakulmion sisällä (halkaisija = leveys)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'Mittapyörän säde on ' + r + ' cm, ja sitä rullataan suoraa rataa pitkin ' + H.fmt(distM) + ' m. Kuinka monta kierrosta mittapyörä pyörii? (Käytä π = 22/7)',
        turns + ' kierrosta', [(turns * 2) + ' kierrosta', H.fmt(turns / 100) + ' kierrosta', (turns + 10) + ' kierrosta'],
        '1 kierroksen piiri = 2 × 35 × 22/7 = 220 cm = 2.2 m; kierrosten määrä = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' kierrosta (kaksoisansa: annettu säde + m/cm-muunnos).',
        { mode: 'word', trap: 'Säde × 2 + metrien ja senttimetrien yksikkömuunnos' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, 'Suuren kellon minuuttiviisarin pituus on ' + r + ' cm. Kun viisari kulkee ajasta 14.00 aikaan 14 h ' + mins + ' min, kuinka monta cm minuuttiviisarin kärki kulkee? (Käytä π = 22/7)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        'Kulunut aika on ' + mins + ' minuuttia eli ' + H.frac(mins, 60) + ' kierrosta; matka = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: 'Kellotaulun minuuttien muuntaminen kierrosten osuudeksi' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, 'Rautalanka muodostaa tasan neliön, jonka sivun pituus on ' + side + ' cm. Lanka suoristetaan ja siitä muodostetaan ympyrä. Mikä on tämän ympyrän halkaisija (cm)? (Käytä π = 22/7)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        'Rautalangan kokonaispituus pysyy samana = ' + side + ' × 4 = ' + c + ' cm; ympyrän halkaisija = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: 'Neliöstä ympyräksi muotoiltaessa piiri pysyy samana' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, 'Kuvassa ympyrä on piirretty tasan sellaisen neliön sisään, jonka sivun pituus on ' + s + ' cm. Laske tämän ympyrän piiri. (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        'Sisään piirretyn ympyrän halkaisija on yhtä suuri kuin neliön sivu ' + s + ' cm (ei säde!), piiri = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: 'Neliön sivu = sisään piirretyn ympyrän halkaisija' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, 'Narulla sidotaan tiukasti yhteen 2 lieriön muotoista juomatölkkiä, joiden molempien poikkileikkauksen halkaisija on ' + d + ' cm (solmuun kuluvaa narua ei lasketa). Kuinka monta cm narua tarvitaan vähintään? (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        'Vasemman ja oikean pään puoliympyrät muodostavat yhdessä tasan 1 ympyrän piirin (' + H.fmt(H.rd(d * pi, 2)) + ' cm), ja ylä- sekä alaosa ovat kumpikin yhden halkaisijan pituisia suoria osuuksia (2 × ' + d + ' = ' + (2 * d) + ' cm), joten yhteensä ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: 'Kahden pyöreän tölkin sitominen = 1 piiri + 2 halkaisijaa' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, 'Pyöreällä urheilukentällä on sisä- ja ulkorata, joiden välinen etäisyys on ' + gap + ' m (sisäradan säde on 20 m). Kuinka monta metriä pitempi ulkorata on kuin sisärata yhden kierroksen jälkeen? (Käytä π = 3.14)',
        H.fmt(diff) + ' m', [H.fmt(H.rd(3.14 * gap, 2)) + ' m', gap + ' m', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' m'],
        'Ulkoradan säde on ' + gap + ' m pitempi kuin sisäradan, joten piirien erotus = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' m (sisäradan 20 m säde ei vaikuta tulokseen!).',
        { mode: 'word', trap: 'Samankeskisten ympyröiden piirien erotus = 2π × leveys' });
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
      return H.mkQ(1, 'Puoliympyrän halkaisija on ' + d + ' cm. Laske tämän puoliympyrän [KAAREN PITUUS] (ilman halkaisijaa, käytä π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        'Huomaa, että kysytään vain kaaren pituutta: puoliympyrän kaaren pituus = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, 'Kuvan puoliympyrän halkaisija on ' + d + ' cm. Laske tämän puoliympyrän [PIIRI]. (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        'Puoliympyrän piiri = kaaren pituus + halkaisija = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Kuvan puoliympyrän säde on ' + r + ' cm. Laske tämän puoliympyrän piiri. (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        'Puoliympyrän piiri = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (muista lisätä kaksi sädettä eli halkaisija!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Kuvan neljännesympyrän säde on ' + r + ' cm. Laske tämän neljännesympyrän piiri. (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Neljännesympyrän piiri = 1/4 ympyrän piiristä + kaksi sädettä = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, 'Kuvassa urheilukentän juoksurata koostuu keskellä olevasta suorakulmiosta sekä vasemman ja oikean pään kahdesta puoliympyrästä. Suoran osuuden pituus on ' + straight + ' m ja leveys (puoliympyrän halkaisija) on ' + d + ' m. Kuinka monta metriä pitkä on yksi kierros juoksurataa? (Käytä π = 22/7)',
        ans + ' m', [(c + straight) + ' m', (c + 2 * straight + 2 * d) + ' m', (2 * (straight + d)) + ' m'],
        'Vasen ja oikea puoliympyrä muodostavat yhdessä 1 kokonaisen ympyrän piirin (' + d + ' × 22/7 = ' + c + ' m), ja kun siihen lisätään ylä- ja alasuora (' + straight + ' × 2 = ' + (2 * straight) + ' m), saadaan yhteensä ' + ans + ' m (älä lisää katkoviivalla merkittyjä halkaisijoita!).',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'm') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Pyöreästä pizzasta (säde ' + r + ' cm) leikataan pois 1/4. Mikä on jäljelle jäävän 3/4 pizzan piiri (cm)? (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Piiri = 3/4 ympyrän piiristä + leikkausreunan kaksi sädettä = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, 'Ympyräsektorin keskuskulma on 60° ja säde on ' + r + ' cm. Kuinka monta cm on sektorin kaaren pituus? (Käytä π = ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 ympyrästä; kaaren pituus = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Ympyräsektorin keskuskulma on 120° ja säde on ' + r + ' cm. Mikä on tämän sektorin [PIIRI] (cm)? (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 ympyrän piiristä = ' + H.fmt(arc) + ' cm, ja kun lisätään kaksi sädettä ' + (2 * r) + ' cm, piiri = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'Kaariovi koostuu alaosan suorakulmiosta, jonka leveys on ' + d + ' cm ja korkeus ' + sideH + ' cm, sekä yläosan puoliympyrästä, jonka halkaisija on ' + d + ' cm. Laske koko kaarioven ulkopiiri. (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        'Ulkopiiri sisältää: puoliympyrän kaaren pituuden (' + H.fmt(arc) + ') + vasemman ja oikean suoran sivun (' + (2 * sideH) + ') + alareunan (' + d + ')= ' + H.fmt(ans) + ' cm (välisaumoja ei saa laskea mukaan kahdesti).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, 'Maanviljelijä rajaa suoralla seinällä aidaten puoliympyrän muotoisen kasvimaan, jonka halkaisija on ' + d + ' m (seinän puoleiselle sivulle ei tarvita aitaa). Kuinka monta metriä aitaa tarvitaan? (Käytä π = 22/7)',
        ans + ' m', [(ans + d) + ' m', (ans * 2) + ' m', (ans + d / 2) + ' m'],
        'Halkaisija on seinää vasten, joten aidataan vain puoliympyrän kaari: ' + d + ' × 22/7 ÷ 2 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, 'Kaksi puoliympyrän kaarta, joiden molempien halkaisija on ' + d + ' cm, yhdistetään päistään S-muotoiseksi käyräksi. Kuinka pitkä tämä käyrä on (cm)? (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Kaksi samanlaista puoliympyrän kaarta muodostaa yhdessä tasan yhden kokonaisen ympyrän piirin: ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, 'Pyöreä paperikortti, jonka halkaisija on ' + d + ' cm, leikataan halkaisijaa pitkin kahdeksi puoliympyräksi. Kuinka monta cm näiden kahden puoliympyrän piirien summa KASVAA alkuperäiseen ympyrän piiriin verrattuna?',
        (d * 2) + ' cm', [d + ' cm', '0 cm (piirien summa pysyy samana)', (d / 2) + ' cm'],
        'Yksi leikkaus tuo kaksi uutta reunaa (kaksi halkaisijaa), joten piirien summa kasvaa 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, 'Puoliympyrän muotoisen puulevyn säde on ' + r + ' cm. Mikä on sen piiri (cm)? (Käytä π = 22/7)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        '6. luokan yleisin ansa! Puoliympyrän piiriin täytyy lisätä halkaisija (2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm (jos lisäät vain yhden säteen tai unohdat halkaisijan, koko tehtävä menee väärin).',
        { mode: 'mc', trap: 'Puoliympyrän piiriin täytyy lisätä halkaisija (2r)' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'Puoliympyrän piiri on ' + H.fmt(p) + ' cm. Laske tämän puoliympyrän säde. (Käytä π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        'Puoliympyrän piiri = (π + 2) × r; r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm (älä jaa suoraan luvulla π!).',
        { mode: 'word', trap: 'Säteen laskeminen puoliympyrän piiristä (÷ (π + 2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' juoksi juoksurataa, jonka suorien osuuksien pituus on 90 m ja päissä olevien puoliympyröiden halkaisija on 70 m, ' + laps + ' kierrosta. Kuinka monta KILOMETRIÄ hän juoksi yhteensä? (Käytä π = 22/7)',
        totalKm + ' km', [(400 * laps) + ' km', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' km', H.fmt((400 * laps) / 100, 1) + ' km'],
        '1 kierros = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 m; ' + laps + ' kierrosta = ' + (400 * laps) + ' m = ' + totalKm + ' km (muista muuntaa metrit kilometreiksi ÷ 1000!).',
        { mode: 'word', trap: 'Useita ratakierroksia + metrit kilometreiksi -yksikköansa' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'Kuvio muodostuu yläpuolella olevasta suuresta puoliympyrän kaaresta, jonka halkaisija on ' + D + ' cm, ja alapuolella olevista kahdesta pienestä puoliympyrän kaaresta, joiden kummankin halkaisija on ' + (D / 2) + ' cm (ei suoria sivuja). Mikä on tämän kuvion piiri (cm)? (Käytä π = 22/7)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        'Suuri puoliympyrän kaari = ' + (ans / 2) + ' cm; kaksi pientä puoliympyrän kaarta vastaa yhdessä yhtä ympyrää, jonka halkaisija on ' + (D / 2) + ' cm, piiri = ' + (ans / 2) + ' cm; kokonaispiiri = ' + ans + ' cm!',
        { mode: 'mc', trap: 'Suuri puoliympyrän kaari + kaksi pientä kaarta (ei halkaisijareunaa)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, 'Pyöreästä pitsasta, jonka HALKAISIJA on ' + d + ' cm, leikataan sektori, jonka keskuskulma on 90°. Mikä on tämän sektorin piiri (cm)? (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        'Tehtävässä on annettu halkaisija ' + d + ' cm (säde ' + r + ' cm): kaaren pituus = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm, johon lisätään kaksi sädettä (yhteensä ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: '90° sektorin piiri annetusta halkaisijasta' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, 'Suorakulmiosta ja sen vasemmalla ja oikealla puolella olevista puoliympyröistä koostuvan juoksuradan ULKOPIIRIÄ laskettaessa mikä seuraavista lausekkeista on oikein? (Suoran osuuden pituus L, puoliympyrän halkaisija D)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        'Radan sisäpuolella olevat kaksi halkaisijaa ovat kuvion sisällä eivätkä kuulu ulkopiiriin, joten lasketaan vain yksi kokonainen ympyrän piiri (πD) + 2 suoraa osuutta (2L).',
        { mode: 'mc', trap: 'Ulkopiiriin ei saa laskea sisäpuolisia saumoja' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, 'Neljännesympyrän renkaan muotoisen paperiviuhkan suuren ympyrän säde on 14 cm ja pienen ympyrän säde on 7 cm. Laske viuhkan piiri. (Käytä π = 22/7)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        'Ulkokaaren pituus = 2 × 14 × 22/7 ÷ 4 = 22 cm; sisäkaaren pituus = 2 × 7 × 22/7 ÷ 4 = 11 cm; kumpikin suora reuna on (14 − 7) = 7 cm, yhteensä 22 + 11 + 7 × 2 = ' + ans + ' cm!',
        { mode: 'word', trap: 'Sektorirenkaan piiri = ulkokaari + sisäkaari + 2 × renkaan leveys' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, 'Neliön sivun pituus on ' + s + ' cm. Sen jokaisen neljän sivun päälle piirretään halkaisijaksi ulospäin puoliympyrä, jolloin muodostuu neliapilakuvio. Laske neliapilan ULKOPIIRI. (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Ulkopiiri koostuu neljästä puoliympyrän kaaresta (= 2 kokonaista ympyrän piiriä). Neliön neljä sivua ovat kuvion sisällä eikä niitä lasketa! Piiri = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: 'Neliapilan ulkopiiri = 2 ympyrän piiriä (sisäneliötä ei lasketa)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Kuvan ympyrän säde on ' + r + ' cm. Laske tämän ympyrän pinta-ala. (Käytä π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Ympyrän pinta-ala = π × säde × säde = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm² (älä kirjoita yksiköksi cm).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Kuvan ympyrän halkaisija on ' + d + ' cm. Laske tämän ympyrän pinta-ala. (Käytä π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Laske ensin säde: ' + d + ' ÷ 2 = ' + r + ' cm; pinta-ala = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, 'Pyöreän lammen säde on ' + r + ' m. Mikä on sen vedenpinnan pinta-ala (m²)? (Käytä π = 22/7)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        'Pinta-ala = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, 'Kuvan puoliympyrän säde on ' + r + ' cm. Laske tämän puoliympyrän pinta-ala. (Käytä π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Puoliympyrän pinta-ala = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm² (pinta-alaan ei lisätä halkaisijaa!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, 'Kuvan mukaisesti laske neljännesympyrän pinta-ala, kun sen säde on ' + r + ' cm. (Käytä π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        'Neljännesympyrän pinta-ala = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, 'Kuvassa olevan samankeskisen ympyrärenkaan suuren ympyrän säde on ' + R + ' cm ja pienen ympyrän säde on ' + r + ' cm. Laske väritetyn ympyrärenkaan pinta-ala. (Käytä π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        'Ympyrärenkaan pinta-ala = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm² (älä laske väärin π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, 'Ympyrä, jonka säde on ' + r + ' cm, jaetaan tasan moniksi yhtä suuriksi pieniksi sektoreiksi ja asetellaan likimääräiseksi suorakulmioksi. Mitä tämän suorakulmion pituus ja leveys suunnilleen vastaavat?',
        'Pituus = puolet ympyrän piiristä (πr), leveys = säde (r)',
        ['Pituus = koko ympyrän piiri (2πr), leveys = säde (r)', 'Pituus = halkaisija (2r), leveys = säde (r)', 'Pituus = puolet ympyrän piiristä (πr), leveys = halkaisija (2r)'],
        'Suorakulmioksi aseteltuna ylä- ja alasivu muodostuvat kumpikin puolikkaasta ympyrän kaaresta, joten pituus = πr ja leveys = r. Tästä saadaan ympyrän pinta-ala = πr × r = πr².', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, 'Pyöreän kukkapenkin piiri on ' + H.fmt(c) + ' m. Mikä on sen pinta-ala (m²)? (Käytä π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Vaiheet: (1) säde = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' m; (2) pinta-ala = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, 'Kuvassa neliön sivun pituus on ' + s + ' cm, ja sen sisään on piirretty suurin mahdollinen ympyrä. Laske harmaan varjostetun osan pinta-ala. (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        'Varjostetun osan pinta-ala = neliön pinta-ala − ympyrän pinta-ala = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, 'Laske sektorin pinta-ala, kun sen säde on ' + r + ' cm ja keskuskulma on ' + deg + ' °. (Käytä π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Sektorin pinta-ala = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, 'Kuvassa urheilukenttä koostuu keskellä olevasta suorakulmiosta, jonka pituus on ' + L + ' metriä ja leveys ' + d + ' m, ja sen vasemmalla ja oikealla puolella olevista kahdesta puoliympyrästä. Laske koko urheilukentän pinta-ala. (Käytä π = 22/7)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        'Päiden puoliympyrät muodostavat yhden ympyrän, jonka säde on 7 m (154 m²) + keskellä oleva suorakulmio (' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'm') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, 'Lammas on sidottu ' + rope + ' m pitkällä köydellä tasaisen niityn keskellä olevaan paaluun. Kuinka suurelta alalta lammas voi enintään syödä ruohoa? (Käytä π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Köyden pituus ' + rope + ' m on ympyrän säde: pinta-ala = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'Jos ympyrän halkaisija kasvaa ' + k + ' -kertaiseksi alkuperäisestä, kuinka moninkertaiseksi sen PINTA-ALA kasvaa?',
        (k * k) + ' -kertainen', [k + ' -kertainen', (k * 2) + ' -kertainen', (k * k * k) + ' -kertainen'],
        'Pinta-ala on suoraan verrannollinen säteen (ja halkaisijan) neliöön! Kun se kasvaa ' + k + ' -kertaiseksi, pinta-ala kasvaa ' + k + ' × ' + k + ' = ' + (k * k) + ' -kertaiseksi (älä sekoita piiriin ja valitse ' + k + ' -kertaista).',
        { mode: 'mc', trap: 'Pinta-ala muuttuu säteen neliönä (k²-kertaiseksi)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, 'Pyöreän lammen säde on ' + r + ' m, ja sen ympärille rakennettiin rengasmainen polku, jonka leveys on ' + road + ' m. Mikä on tämän polun pinta-ala (m²)? (Käytä π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'Laske ensin ulkoympyrän säde R = ' + r + ' + ' + road + ' = ' + R + ' m; polun pinta-ala = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: 'Ympyrärenkaan ulkosäde = sisäsäde + polun leveys' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, 'Laskettaessa ympyrän pinta-alaa, jonka säde on ' + r + ' cm, ' + H.pick(H.NAMES) + ' laski sen väärin muodossa ”3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + '”. Kuinka monta cm² suurempi oikea vastaus on kuin hänen saamansa tulos? (Käytä π = 3.14)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        'Oikea ympyrän pinta-ala = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm², ja erotus väärin laskettuun piiriin on ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'Erota r² (pinta-ala) ja 2r (piiri)' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, 'Kun ympyrä jaetaan yhtä suuriin osiin ja asetellaan likimääräiseksi suorakulmioksi, tämän suorakulmion piiri on ' + (2 * r) + ' cm SUUREMPI kuin alkuperäisen ympyrän piiri. Mikä on alkuperäisen ympyrän pinta-ala (cm²)? (Käytä π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Suorakulmioksi aseteltuna kaksi lisäleveyttä ovat tasan 2 sädettä! Siis r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm, ja ympyrän pinta-ala = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: 'Suorakulmion lisäpiiri = 2r → pinta-alan laskeminen' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, 'Ympyrän sisään, jonka halkaisija on ' + d + ' cm, piirretään SUURIN mahdollinen neliö (lävistäjä on halkaisija). Mikä on neliön ulkopuolelle jäävän ympyrän osan pinta-ala (cm²)? (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        'Ympyrän pinta-ala = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²; sisään piirretty neliö voidaan jakaa kahdeksi kolmioksi, joiden kanta on ' + d + ' ja korkeus ' + r + ' , joten neliön pinta-ala = ' + d + ' × ' + r + ' = ' + sqArea + ' cm²; jäljelle jää = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Suurimman ympyrän sisään piirretyn neliön pinta-ala = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, 'Kolmesta täsmälleen yhtä pitkästä rautalangasta taivutetaan ympyrä, neliö ja suorakulmio. Minkä kuvion pinta-ala on SUURIN?',
        'Ympyrä', ['Neliö', 'Suorakulmio', 'Kaikkien kolmen kuvion pinta-ala on yhtä suuri'],
        'Sama piiri -lause: kun piiri on sama, sitä suurempi on pinta-ala mitä enemmän sivuja säännöllisellä monikulmiolla on, ja ympyrän pinta-ala on suurin (ympyrä > neliö > suorakulmio).',
        { mode: 'mc', trap: 'Sama piiri, pinta-alojen vertailu (ympyrä suurin)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, 'Neliön sivun pituus on ' + r + ' cm. Sen kahdesta vastakkaisesta kulmasta keskipisteinä piirretään kaksi neljännesympyrää, joiden säde on ' + r + ' cm. Ne menevät päällekkäin muodostaen varjostetun ”lehden”. Laske varjostetun lehden pinta-ala. (Käytä π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        'Klassinen päällekkäisen pinta-alan tehtävä! Lehden pinta-ala = 2 × neljännesympyrän pinta-ala − neliön pinta-ala = puoliympyrän pinta-ala − neliön pinta-ala = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Päällekkäisen lehden pinta-ala (puoliympyrä − neliö)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, 'Neliön pinta-ala on ' + sq + ' cm². Jos tämän neliön sivun pituudella säteenä piirretään ympyrä, mikä on ympyrän pinta-ala (cm²)? (Käytä π = 3.14)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'Kätevä sijoitus: neliön pinta-ala = sivu × sivu = r² = ' + sq + ' cm²! Säteestä r ei tarvitse laskea erikseen, vaan sijoitetaan suoraan: ympyrän pinta-ala = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'Ympyrän pinta-ala sijoittamalla r² suoraan' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'Linja-auto ajoi moottoritiellä ' + d + ' km, ja matkaan kului ' + t + ' tuntia. Mikä oli linja-auton keskinopeus (km/h)?',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        'Nopeus = matka ÷ aika = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' juoksi nopeudella ' + v + ' m/s urheilukentällä ' + t + ' sekuntia. Kuinka monta metriä hän juoksi yhteensä?',
        d + ' m', [(d + v) + ' m', H.fmt(H.rd(t / v, 1)) + ' m', (v + t) + ' m'],
        'Matka = nopeus × aika = ' + v + ' × ' + t + ' = ' + d + ' m.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'Lautta kulkee nopeudella ' + v + ' km/h nopeudella ' + H.fmt(d) + ' km. Kuinka monta tuntia siihen kuluu?',
        H.fmt(t) + ' tuntia', [H.fmt(t + 1) + ' tuntia', H.fmt(d * v) + ' tuntia', H.fmt(H.rd(t / 2, 2)) + ' tuntia'],
        'Aika = matka ÷ nopeus = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' tuntia.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, 'Kuvassa on ' + H.pick(H.NAMES) + ' pyöräilemässä (matkakuvaaja). Kuinka monta minuuttia hän 【lepäsi (oli paikallaan)】 matkan aikana?',
        restMin + ' minuuttia', [Math.round(t1 * 60) + ' minuuttia', Math.round(t3 * 60) + ' minuuttia', '0 minuuttia'],
        'Matkakuvaajan vaakasuora jana tarkoittaa, että matka ei muutu (lepo): ajasta ' + t1 + ' h aikaan ' + t2 + ' h, yhteensä ' + H.fmt(t2 - t1) + ' h = ' + restMin + ' minuuttia.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, 'h', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, 'Alla olevan matkakuvaajan perusteella: mikä oli ensimmäisen ' + t1 + ' tunnin keskinopeus (km/h)?',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        'Ensimmäisen ' + t1 + ' tunnin aikana kuljettiin ' + d1 + ' km, nopeus = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, 'h', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, 'Muunna nopeus ' + ms + ' m/s yksikköön km/h:', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 tunti = 3600 s, 1 km = 1000 m: ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, 'Metrojuna kulkee nopeudella ' + kmh + ' km/h. Kuinka monta metriä se kulkee sekunnissa (m/s)?',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, 'Henkilöauto ajaa nopeudella ' + v + ' km/h ajan ' + mins + ' minuuttia. Kuinka monta kilometriä se kulkee?',
        d + ' km', [(v * mins) + ' km', (d * 2) + ' km', (v / mins) + ' km'],
        'Yhdistä ensin ' + mins + ' minuuttia tunneiksi: ' + mins + '/60 = ' + H.frac(mins, 60) + ' h; matka = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' km.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'Autot A ja B lähtevät samanaikaisesti toisiaan vastaan kahdesta kaupungista, joiden välimatka on ' + d + ' km. Auton A nopeus on ' + v1 + ' km/h ja auton B nopeus on ' + v2 + ' km/h. Kuinka monen tunnin kuluttua autot kohtaavat?',
        t + ' tuntia', [(t + 1) + ' tuntia', H.fmt(H.rd(d / v1, 1)) + ' tuntia', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' tuntia'],
        'Kohtaamisaika = kokonaismatka ÷ nopeuksien summa = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' tuntia.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'Kuorma-auto ja henkilöauto lähtevät samanaikaisesti samalta asemalta samaan suuntaan. Henkilöauton nopeus on ' + v1 + ' km/h ja kuorma-auton nopeus on ' + v2 + ' km/h，' + t + ' tunnin kuluttua: kuinka kaukana autot ovat toisistaan (km)?',
        gap + ' km', [((v1 + v2) * t) + ' km', (v1 - v2) + ' km', (gap + 10) + ' km'],
        'Välimatka samaan suuntaan = (nopeusero) × aika = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' km.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, 'Neljä oppilasta osallistui 100 metrin pikajuoksun finaaliin. Tulokset ovat alla. Kuka oppilaista oli 【nopein】?',
        'Eino: 14.8 s',
        ['Leo: 15.4 s', 'Onni: 16.1 s', 'Aaro: 15.05 s'],
        'Kun matka on sama, lyhyempi aika tarkoittaa suurempaa nopeutta! 14.8 s on lyhyin aika, joten Eino oli nopein.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, 'Tilausbussi lähtee koululta klo 9:15 ja saapuu perille klo 10:45. Koko matkan pituus on ' + d + ' km. Mikä on keskinopeus (km/h)?',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        'Ajoaika = 10:45 − 9:15 = 1 h 30 min = 1.5 h (älä sekoita lukuun 1.3 h!); nopeus = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, 'Auto ajaa paikasta A paikkaan B, joiden välimatka on ' + pack.d + ' km. Menomatkan nopeus on ' + pack.v1 + ' km/h, ja paluumatkan samaa reittiä nopeus on ' + pack.v2 + ' km/h takaisin paikkaan A. Mikä on koko edestakaisen matkan keskinopeus (km/h)?',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        'Yleinen kompa! Keskinopeus = kokonaismatka ÷ kokonaisaika. Älä koskaan laske suoraan (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '! Kokonaismatka = ' + (pack.d * 2) + ' km, kokonaisaika = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' h, keskinopeus = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: 'Edestakaisen matkan keskinopeus = kokonaismatka ÷ kokonaisaika' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' Kotoa kävellään ' + d + ' m päässä olevaan kohteeseen ' + H.pick(H.PLACES) + '. Kirjan hakemisen jälkeen palataan heti samaa reittiä kotiin. 【Edestakainen matka】 vie yhteensä ' + tMin + ' minuuttia. Kuinka monta metriä minuutissa kävellään keskimäärin?',
        ans + ' m/min', [(ans / 2) + ' m/min', (d * 2) + ' m/min', (ans + 20) + ' m/min'],
        'Piilotettu tieto: ”edestakaisin” = 2 suuntaa! Kokonaismatka = ' + d + ' × 2 = ' + (d * 2) + ' m; nopeus = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' m/min.',
        { mode: 'fill', trap: 'Piilotettu tieto: edestakainen matka × 2' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, 'Katso alla olevaa matkakuvaajaa (matkalla pidettiin 1 tunnin tauko). Mikä on 【koko matkan (lähdöstä saapumiseen)】 keskinopeus (km/h)?',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        'Koko matkan keskinopeuden jakajassa täytyy olla mukana myös lepoaika! Kokonaismatka 24 km ÷ kokonaisaika 3 h = 8 km/h (jos lepoaika vähennetään, saadaan virheellisesti 12 km/h).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, 'h', 'km'), trap: 'Koko matkan keskinopeuteen sisällytetään lepoaika' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, 'Henkilöauto ajaa nopeudella ' + v + ' km/h ajan 1 h 15 min. Kuinka monta kilometriä se kulkee?',
        H.fmt(d) + ' km', [H.fmt(H.rd(v * 1.15, 1)) + ' km', (v + 15) + ' km', H.fmt(v * 1.5) + ' km'],
        'Ajan 60-järjestelmän kompa! 1 h 15 min = 1 + 15/60 h = 1.25 h (ei missään nimessä 1.15 h!); matka = ' + v + ' × 1.25 = ' + H.fmt(d) + ' km.',
        { mode: 'fill', trap: '1 h 15 min = 1.25 h (ei 1.15)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'Gepardin juoksunopeus on 25 m/s ja pikaveneen nopeus on 72 km/h. Kumpi on nopeampi ja kuinka monta km/h suurempi sen nopeus on?',
        'Gepardi on 18 km/h nopeampi',
        ['Pikavene on 47 km/h nopeampi', 'Molemmat ovat yhtä nopeita', 'Gepardi on 10 km/h nopeampi'],
        'Muunnetaan ensin yksikköön km/h: gepardi = 25 × 3.6 = 90 km/h, pikavene = 72 km/h, joten gepardi on nopeampi: 90 − 72 = 18 km/h.',
        { mode: 'mc', trap: 'Yksiköiden km/h ja m/s vertailu' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'Kuorma-auto lähtee ensin nopeudella 40 km/h. Kun on kulunut ' + H.fmt(leadH) + ' tuntia, henkilöauto lähtee perään samasta paikasta samaa tietä nopeudella 60 km/h. Kuinka monessa tunnissa henkilöauto saavuttaa kuorma-auton?',
        H.fmt(catchT) + ' tuntia', [H.fmt(H.rd(gap / vFast, 1)) + ' tuntia', H.fmt(catchT + leadH) + ' tuntia', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' tuntia'],
        'Kuorma-auto ehti kulkea 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km; etumatka lyhenee (60 − 40) = 20 km tunnissa; saavuttamisaika = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' tuntia.',
        { mode: 'word', trap: 'Saavuttamistehtävä = etumatka ÷ nopeusero' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, 'Juna, jonka pituus on ' + train + ' m, kulkee nopeudella ' + v + ' m/s kokonaan sillan yli, jonka pituus on ' + bridge + ' m (veturin saapumisesta sillalle viimeisen vaunun poistumiseen sillalta). Kuinka monta sekuntia siihen kuluu?',
        t + ' s', [(bridge / v) + ' s', ((bridge - train) / v) + ' s', (t + 5) + ' s'],
        'Klassinen junatehtävä: kokonaan ylittämiseen kuluva matka on ”sillan pituus + junan pituus” = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' m; aika = ÷ ' + v + ' = ' + t + ' s.',
        { mode: 'word', trap: 'Junan sillanylitysmatka = sillan pituus + junan pituus' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'Kaupunkien A ja B välimatka on 300 km. Autot lähtevät samanaikaisesti kaupungeista toisiaan vastaan ja kohtaavat 2.5 tunnin kuluttua. Auton A keskinopeus on ' + v1 + ' km/h. Mikä on auton B keskinopeus (km/h)?',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        'Autojen nopeuksien summa = 300 ÷ 2.5 = 120 km/h; auton B nopeus = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: 'Kohtaamistehtävä: yhden ajoneuvon nopeuden ratkaiseminen' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, 'Mikä seuraavista kulmista on ”kupera kulma”?',
        ref + '°', ['90°', '135°', '180°'],
        'Kupera kulma on suurempi kuin 180° ja pienempi kuin 360°; 180° on oikokulma, 135° on tylppä kulma ja 90° on suora kulma.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, 'Kuvassa kahden puolisuoran välinen pienempi kulma on ' + deg + ' °. Laske ulkopuolisen kuperan kulman a suuruus:',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        'Täysikulma = 360°, kupera kulma a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, 'Kuvassa suoralla olevat kaksi vieruskulmaa ovat ' + deg + ' ° ja a. Laske kulman a suuruus:',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        'Suoralla olevien vieruskulmien summa on oikokulma 180°: a = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, 'Kuvassa kolme puolisuoraa kohtaa samassa pisteessä. Kaksi kulmista on ' + d1 + ' ° ja ' + d2 + ' °. Laske kulman a suuruus:',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        'Saman kärkipisteen ympärillä olevien kulmien summa = 360° (täysikulma): a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, 'Suora kulma jaetaan puolisuoralla kahdeksi kulmaksi, joista toinen on ' + d + ' °. Kuinka suuri toinen kulma on?',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        'Suora kulma = 90°, toinen kulma = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, 'iltapäivä klo ' + hr + ' tasan: kuinka suuri on kellotaulun tunti- ja minuuttiviisarin välinen 【pienempi kulma】?',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        'Kellotaulun yksi tuntiväli = 360° ÷ 12 = 30°, ' + hr + ' tasan välissä on ' + Math.min(hr, 12 - hr) + ' väliä = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, 'Järjestä seuraavat kulmat pienimmästä suurimpaan (kaikki oikein pisteiden saamiseksi): oikokulma, kupera kulma, tylppä kulma, suora kulma',
        'suora kulma < tylppä kulma < oikokulma < kupera kulma',
        ['suora kulma < oikokulma < tylppä kulma < kupera kulma', 'tylppä kulma < suora kulma < oikokulma < kupera kulma', 'suora kulma < tylppä kulma < kupera kulma < oikokulma'],
        'Suora kulma = 90° < tylppä kulma (90°–180°) < oikokulma = 180° < kupera kulma (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'Kolmion kaksi kulmaa ovat ' + a + ' ° ja ' + b + ' °. Kuinka suuri kolmas kulma on?',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        'Kolmion kulmien summa = 180°: 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'Tasakylkisen kolmion huippukulma on ' + top + ' °. Kuinka suuri kumpikin kantakulma on?',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        'Kantakulmat ovat yhtä suuret: (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'Nelikulmion kolme kulmaa ovat ' + a + '°, ' + b + ' ° ja ' + c + ' °. Kuinka suuri neljäs kulma on?',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        'Nelikulmion kulmien summa = 360°: 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? 'Oikokulma (180°)' : (k === 3 ? '270° (kupera kulma)' : 'Täysikulma (360°)');
      return H.mkQ(1, k + ' suoraa kulmaa yhteensä on kuinka monta astetta?', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        'Yksi suora kulma on 90°, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: 'pohjoinen', deg: 135, dir: 'myötäpäivään', ans: 'kaakko', w: ['koillinen', 'lounas', 'itä'] },
        { from: 'itä', deg: 225, dir: 'myötäpäivään', ans: 'luode', w: ['lounas', 'koillinen', 'länsi'] },
        { from: 'etelä', deg: 135, dir: 'vastapäivään', ans: 'koillinen', w: ['luode', 'kaakko', 'itä'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' Aluksi katsotaan suuntaan ' + pack.from + '，' + pack.dir + ' käännytään ' + pack.deg + '°(' + (pack.deg / 45) + ' kahdeksasosakierrosta), mihin suuntaan katsotaan nyt?',
        pack.ans, pack.w, 'Jokainen 45° käännös siirtää 1 askelen (8 ilmansuuntaa); käännös ' + pack.deg + ' ° siirtää ' + (pack.deg / 45) + ' askelta suuntaan ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' Mitattiin astelevyllä selvästi suoraa kulmaa suurempaa 【tylppää kulmaa】, mutta luettiin vahingossa väärä asteikko ja kirjoitettiin ” ' + wrong + ' °”. Mikä on tämän kulman oikea suuruus asteina?',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        'Astelevyn sisä- ja ulkoasteikko täydentävät toisiaan (summa on 180°)! Koska kulma on tylppä, oikea lukema = 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: 'Astelevyn sisä- ja ulkoasteikon sekoittaminen' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, 'Kulman toinen kylki asetetaan astelevyn sisäasteikon kohtaan ' + s + ' ° ja toinen kylki osoittaa sisäasteikon kohtaan ' + e + ' °. Kuinka suuri tämä kulma on?',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        'Jos kylki ei ole kohdassa 0°, ei voi lukea suoraan ' + e + ' °! Kulman suuruus = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: 'Astelevy: kun ei aloiteta nollasta, luvut vähennetään' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, 'aamupäivä klo ' + hr + ' tasan: kuinka suuri on tunti- ja minuuttiviisarin välinen 【kupera kulma】?',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        'Lue tehtävä huolellisesti: kysytään 【kuperaa kulmaa】 (>180°)! Pienempi kulma = ' + hr + ' × 30° = ' + small + ' °, kupera kulma = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: 'Kellotaulun kuperan kulman etsiminen pienemmän kulman sijaan' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'Kun tavallisella puoliympyrän muotoisella astelevyllä mitataan kupera kulma, ensin mitataan sisäpuolinen pienempi kulma, joka on ' + small + ' °. Kuinka suuri tämä kupera kulma on?',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        'Oikea tapa mitata kupera kulma: 360° − pienempi kulma = 360° − ' + small + '° = ' + (360 - small) + ' ° (älä vahingossa lisää 180°!).',
        { mode: 'fill', trap: 'Kupera kulma = 360° − pienempi kulma (ei 180° + pienempi kulma)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3.30', ans: '75°', w: ['90°', '60°', '105°'], note: 'Kello 3.30 minuuttiviisari osoittaa lukuun 6 (180°) ja tuntiviisari on tasan lukujen 3 ja 4 puolivälissä (105°), joten kulma = 180° − 105° = 75° (ei missään nimessä 90°!)' },
        { t: '2.30', ans: '105°', w: ['120°', '90°', '115°'], note: 'Kello 2.30 minuuttiviisari osoittaa lukuun 6 (180°) ja tuntiviisari on tasan lukujen 2 ja 3 puolivälissä (75°), joten kulma = 180° − 75° = 105°' },
        { t: '1.30', ans: '135°', w: ['150°', '120°', '145°'], note: 'Kello 1.30 minuuttiviisari osoittaa lukuun 6 (180°) ja tuntiviisari on tasan lukujen 1 ja 2 puolivälissä (45°), joten kulma = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, 'Kun kello näyttää ” ' + pack.t + '”, kuinka suuri on tunti- ja minuuttiviisarin välinen pienempi kulma?',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: 'Puolilta tuntiviisari on jo liikkunut 15°' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, 'Suoralla olevat kolme vierekkäistä kulmaa ovat a, 2a ja ' + extra + ' °. Laske kulman ”2a” suuruus:',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180°, josta saadaan a = ' + a + ' °; huomaa, että tehtävässä kysytään kulmaa 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: 'Oikokulmayhtälö + kysytään kulmaa 2a eikä a' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, 'Kaksi suoraa leikkaa toisensa yhdessä pisteessä muodostaen neljä kulmaa. Tiedetään, että yksi terävistä kulmista on ' + a + ' °. Kuinka suuria ovat sen viereinen tylppä kulma ja ristikulma?',
        'Viereinen tylppä kulma ' + (180 - a) + ' °, ristikulma ' + a + '°',
        ['Viereinen tylppä kulma ' + a + ' °, ristikulma ' + (180 - a) + '°', 'Viereinen tylppä kulma ' + (90 + a) + ' °, ristikulma ' + a + '°', 'Molemmat ovat ' + (180 - a) + '°'],
        'Kahden suoran leikatessa ristikulmat ovat yhtä suuret (' + a + ' °), ja samalla suoralla olevat vieruskulmat muodostavat oikokulman (180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: 'Ristikulmat ja vieruskulmat yhdessä' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, 'Suorakulmainen paperisuikale taitetaan taitosviivaa pitkin ylöspäin. Taitosviiva muodostaa alareunan kanssa ' + fold + ' ° kulman. Koska taitoskohdan kaksi päällekkäistä kulmaa ovat täysin yhtä suuret, kuinka suuri on jäljelle jäävä peittämätön osa oikokulmasta?',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        'Taittaminen muodostaa alareunaan kaksi samanlaista ' + fold + ' ° kulmaa, joten jäljelle jäävä kulma = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: 'Paperin taittamisen piilotetut yhtä suuret kulmat (vähennä 2 × kulma)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, 'Mikä seuraavista kuvaa tarkimmin ”kuviolla peittämisen” (tessellaatio) määritelmää?',
        'Kun taso peitetään kuvioilla, kuvioiden väliin ei jää aukkoja eivätkä ne mene päällekkäin',
        ['Kuvioiden välissä voi olla pieniä aukkoja, kunhan ne on järjestetty siististi', 'Kaikkien kuvioiden on oltava neliöitä', 'Kuviot voivat mennä toistensa päälle'],
        'Tessellaation kaksi perusehtoa: ei aukkoja (ei tyhjää tilaa) eikä päällekkäisyyksiä.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['Säännöllinen viisikulmio', 'Säännöllinen seitsenkulmio', 'Säännöllinen kahdeksankulmio', 'Säännöllinen kymmenkulmio']);
      return H.mkQ(1, 'Mikä seuraavista säännöllisistä monikulmioista EI voi yksinään peittää tasoa?',
        bad, ['Tasasivuinen kolmio', 'Neliö', 'Säännöllinen kuusikulmio'],
        'Vain säännölliset monikulmiot, joiden sisäkulma jakaa luvun 360° tasan (tasasivuinen kolmio 60°, neliö 90°, säännöllinen kuusikulmio 120°), voivat yksinään peittää tason!', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, 'Kun tasoa peitetään samanlaisilla monikulmioilla, kuinka monta astetta täytyy kaikkien kuhunkin yhteiseen kärkipisteeseen kohtaavien sisäkulmien summan olla?',
        '360°', ['180°', '270°', '90°'],
        'Jotta yhteisen kärkipisteen ympäri muodostuu täysi kierros ilman aukkoja ja päällekkäisyyksiä, sisäkulmien summan on oltava tasan täysi kulma 360°.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, 'Tasasivuisen kolmion jokainen sisäkulma on 60°. Kun sillä peitetään tasoa, kuinka monta tasasivuista kolmiota kohtaa kussakin yhteisessä kärkipisteessä?',
        '6 lukua', ['3', '4 lukua', '5 lukua'],
        '360° ÷ 60° = 6 kappaletta.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'Mehiläisen hunajakenno muodostuu säännöllisistä kuusikulmioista. Säännöllisen kuusikulmion jokainen sisäkulma on 120°. Kuinka monta säännöllistä kuusikulmiota kohtaa kussakin kärkipisteessä?',
        '3', ['4 lukua', '6 lukua', '5 lukua'],
        '360° ÷ 120° = 3 kappaletta (3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, 'Mikä seuraavista väitteistä kolmioilla peittämisestä on oikein?',
        'Minkä tahansa muotoinen kolmio (myös erisivuinen kolmio) voi yksinään peittää tason',
        ['Vain tasasivuinen kolmio voi yksinään peittää tason', 'Vain suorakulmainen kolmio ja tasasivuinen kolmio voivat peittää tason', 'Tylppäkulmainen kolmio ei voi yksinään peittää tasoa'],
        'Kaksi samanlaista mielivaltaista kolmiota voidaan kääntää ja yhdistää suunnikkaaksi, ja suunnikas voi aina peittää tason. Siksi ”mikä tahansa kolmio” voi peittää tason (kulmien summa 180° × 2 = 360°)!', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, 'Mikä seuraavista neljästä kuviosta EI voi yksinään peittää tasoa?',
        'Ympyrä', ['Epäsäännöllinen kupera nelikulmio', 'Puolisuunnikas', 'Suunnikas'],
        'Mikä tahansa nelikulmio (kulmien summa 360°) voidaan asettaa neljällä eri kulmallaan yhteen pisteeseen tason peittämiseksi; ympyrän reuna on kaareva, joten väliin jää aina aukkoja eikä se voi peittää tasoa.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, 'Säännöllisen viisikulmion jokainen sisäkulma on 108°. Jos 3 säännöllistä viisikulmiota asetetaan samaan kärkipisteeseen, kuinka monen asteen aukko jää jäljelle?',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°, joten täydestä kulmasta 360° jää 360° − 324° = 36° (neljännen lisääminen ylittäisi 360° ja menisi päällekkäin), joten se ei voi yksinään peittää tasoa!', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, '2 neliötä (jokainen kulma 90°) ja joukko tasasivuisia kolmioita (jokainen kulma 60°) asetetaan samaan kärkipisteeseen yhdistelmäpeitoksi. Kuinka monta tasasivuista kolmiota tähän kärkipisteeseen tarvitaan?',
        '3', ['2 kpl', '4 lukua', '1 kpl'],
        '2 × 90° = 180°, jäljelle jää 360° − 180° = 180°, 180° ÷ 60° = 3 tasasivuista kolmiota.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, 'Säännöllisen kahdeksankulmion jokainen sisäkulma on 135°. Kauppakeskuksen lattialaattojen yhdistelmäpeitossa kussakin kärkipisteessä on 2 säännöllistä kahdeksankulmiota ja 1 säännöllinen monikulmio. Mikä muoto tämä säännöllinen monikulmio on?',
        'Neliö (sisäkulma 90°)', ['Tasasivuinen kolmio (sisäkulma 60°)', 'Säännöllinen viisikulmio (sisäkulma 108°)', 'Säännöllinen kuusikulmio (sisäkulma 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°, ja 90° vastaa neliötä!', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, 'Yhdistelmäpeiton kärkipisteeseen on jo asetettu 2 säännöllistä kuusikulmiota (jokainen sisäkulma 120°). Kuinka monta tasasivuista kolmiota (jokainen sisäkulma 60°) tarvitaan vielä täyttämään 360°?',
        '2 kpl', ['1 kpl', '3', '4 lukua'],
        '360° − 2 × 120° = 120°, 120° ÷ 60° = 2 tasasivuista kolmiota.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, 'Neliön vasemmasta reunasta leikataan kaareva pala ja se SIIRRETÄÄN liitettäväksi neliön oikeaan reunaan uudeksi kuvioksi. Voiko tämä uusi kuvio yksinään peittää tason?',
        'Kyllä voi, koska vasen ja oikea reuna sopivat täydellisesti yhteen ilman aukkoja',
        ['Ei voi, koska se ei ole enää säännöllinen monikulmio', 'Ei voi, koska kaarevat muodot eivät koskaan voi peittää tasoa', 'Voi peittää vain yhdessä kolmioiden kanssa'],
        'Siirtämällä leikatun palan toiselle puolelle pinta-ala ja toistojakso säilyvät täysin, ja vasen ja oikea reuna täydentävät toisiaan, joten kuvio voi yksinään peittää tason (Escherin tessellaatioperiaate).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, 'Opettaja jakoi oppilaille neljä laattaryhmää: A (neljäkäs), B (suorakulmainen puolisuunnikas), C (erisivuinen kolmio), D (säännöllinen viisikulmio). Kuinka MONTA näistä ryhmistä voi yksinään peittää tason?',
        '3 ryhmää (A, B, C)', ['1 ryhmä (vain A)', '2 ryhmää (A, B)', '4 ryhmää (kaikki voivat)'],
        'Mikä tahansa kolmio ja mikä tahansa nelikulmio (mukaan lukien neljäkäs ja puolisuunnikas) voi yksinään peittää tason! Vain säännöllinen viisikulmio (108° ei jaa lukua 360° tasan) ei voi, joten yhteensä 3 ryhmää.',
        { mode: 'mc', trap: 'Mikä tahansa kolmio ja nelikulmio voi peittää tason' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, 'Säännöllisen kaksitoistakulmion jokainen sisäkulma on 150°. Jos 2 säännöllistä kaksitoistakulmiota asetetaan samaan kärkipisteeseen ja täydennetään 1 säännöllisellä monikulmiolla, mikä tämä säännöllinen monikulmio on?',
        'Tasasivuinen kolmio (60°)', ['Neliö (90°)', 'Säännöllinen kuusikulmio (120°)', 'Ei voi peittää tasoa'],
        '360° − 2 × 150° = 60°, johon mahtuu tasan 1 tasasivuinen kolmio!',
        { mode: 'mc', trap: '150° × 2 + 60° = 360° yhdistelmäpeitto' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, 'Mikä seuraavista tasopeittoa koskevista väitteistä on VÄÄRÄ?',
        'Vain säännölliset monikulmiot, joiden kaikki sivut ovat yhtä pitkiä, voivat yksinään peittää tason',
        ['Säännöllinen kuusikulmio ja tasasivuinen kolmio voivat peittää tason yhdessä', 'Suorakulmion lävistäjää pitkin leikkaamalla saadut suorakulmaiset kolmiot voivat peittää tason', 'Ympyrä ei voi peittää tasoa ilman aukkoja'],
        'Lue tehtävä tarkasti ja etsi VÄÄRÄ vaihtoehto! Suorakulmio, suunnikas, mikä tahansa puolisuunnikas ja mikä tahansa kolmio eivät ole säännöllisiä monikulmioita, mutta ne kaikki voivat yksinään peittää tason!',
        { mode: 'mc', trap: 'Kielteinen tehtävänanto ”mikä väite on väärä”' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, 'Käytävä on ' + (L / 100) + ' metriä ja leveys ' + (W / 100) + ' m pitkä. Koko lattia päällystetään neliönmuotoisilla laatoilla, joiden sivun pituus on ' + s + ' cm. Kuinka monta laattaa tarvitaan yhteensä?',
        cnt + ' kpl', [((L * W) / s) + ' kpl', (cnt / 10) + ' kpl', (cnt * 10) + ' kpl'],
        'Muunna ensin metrit senttimetreiksi: pituus ' + L + ' cm ÷ 30 = ' + (L / s) + ' kpl, leveys ' + W + ' cm ÷ 30 = ' + (W / s) + ' laattaa, yhteensä ' + cnt + ' laattaa (varo sekoittamasta yksiköitä m ja cm!).',
        { mode: 'word', trap: 'Lattialaatoitus + m ja cm yksikkömuunnos' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'Erään värillisen laattakuvion jokaisessa kärkipisteessä kohtaa ilman aukkoja 1 säännöllinen kuusikulmio (120°), 2 neliötä (kumpikin 90°) ja 1 tuntematon säännöllinen monikulmio. Kuinka suuri on tämän tuntemattoman säännöllisen monikulmion jokainen sisäkulma?',
        '60° (tasasivuinen kolmio)', ['90° (neliö)', '120° (säännöllinen kuusikulmio)', '45°'],
        '360° − 120° − 90° × 2 = 60°, eli tasasivuinen kolmio!',
        { mode: 'fill', trap: 'Kolmen kuvion yhdistelmäpeiton sisäkulman laskeminen' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, 'Suunnikkaan sisäkulmat ovat ' + a + ' ° ja ' + b + ' °. Kun sillä peitetään tasoa, kussakin kärkipisteessä kohtaa tasan 2 kpl ' + a + ' ° kulmaa ja kuinka monta ' + b + ' ° kulmaa?',
        '2 kpl', ['1 kpl', '3', '4 lukua'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360°, joten tarvitaan 2 kpl ' + b + ' ° kulmia.',
        { mode: 'fill', trap: 'Suunnikkaan vierekkäiset kulmat täydentävät toisensa 360°:een' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, 'Mikä seuraavista säännöllisten monikulmioiden yhdistelmistä EI voi muodostaa tasan 360° yhdessä kärkipisteessä?',
        '2 säännöllistä viisikulmiota (108°) + 1 säännöllinen kahdeksankulmio (135°)',
        ['1 säännöllinen kuusikulmio (120°) + 4 tasasivuista kolmiota (60°)', '2 säännöllistä kahdeksankulmiota (135°) + 1 neliö (90°)', '2 säännöllistä kaksitoistakulmiota (150°) + 1 tasasivuinen kolmio (60°)'],
        'Tarkistetaan sisäkulmien summa: 2 × 108° + 135° = 351° ≠ 360° (jää 9° aukko), muut kolme vaihtoehtoa ovat tasan 360°!',
        { mode: 'mc', trap: 'Useiden säännöllisten monikulmioiden sisäkulmien summan 360° tarkistus' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'Ilmoitustaulu on 120 cm pitkä ja 90 cm leveä. Se peitetään aukottomasti yhtenevillä suorakulmaisilla kolmiopapereilla, joiden suorakulmaisen kulman viereiset sivut ovat 30 cm ja 15 cm. Kuinka monta kolmiopaperia tarvitaan yhteensä?',
        cnt + ' kpl', [(cnt / 2) + ' kpl', (cnt * 2) + ' kpl', '24 kpl'],
        '2 suorakulmaista kolmiota muodostaa yhden 30 cm × 15 cm suorakulmion (450 cm²); kokonaispinta-ala 10800 ÷ 225 = ' + cnt + ' kpl.',
        { mode: 'word', trap: 'Suorakulmaisten kolmioiden yhdistäminen pareittain suorakulmioksi laskemista varten' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, 'Jos lieriö leikataan poikittain pohjan SUUNTAISESTI, minkä muotoinen leikkauspinta syntyy?',
        'Pohjan kokoinen ympyrä', ['Suorakulmio', 'Ellipsi', 'Kolmio'],
        'Kun lieriö leikataan pohjan suuntaisesti, leikkauspinta on aina muodoltaan ja kooltaan täysin samanlainen kuin pohja (ympyrä).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, 'Jos lieriö leikataan pystysuoraan kohtisuoraan pohjaa VASTAAN, minkä muotoinen leikkauspinta syntyy?',
        'Suorakulmio (tai neliö)', ['Ympyrä', 'Kolmio', 'Puolisuunnikas'],
        'Kun lieriö leikataan kohtisuoraan pohjaa vasten, leikkauspinta on suorakulmio, jonka vastakkaiset sivut ovat yhtä pitkät ja kaikki neljä kulmaa suoria (jos korkeus ja leveys ovat yhtä suuret, se on neliö).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['kolmikulmainen prisma', 'Kolmio'], ['viisikulmainen prisma', 'Viisikulmio'], ['kuusikulmainen prisma', 'Kuusikulmio']]);
      return H.mkQ(1, 'Kun ' + p[0] + ' leikataan poikittain pohjan suuntaisesti, mikä on leikkauspinnan muoto ja koko?',
        'Pohjan kokoinen ' + p[1], ['Pohjaa pienempi ' + p[1], 'Suorakulmio', 'Ympyrä'],
        'Särmiö on ylhäältä ja alhaalta yhtä paksu, joten pohjan suuntainen leikkauspinta on aina pohjan kanssa yhtenevä ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['kartio', 'Ympyrä'], ['nelikulmainen pyramidi', 'Nelikulmio'], ['kolmikulmainen pyramidi', 'Kolmio']]);
      return H.mkQ(1, 'Kun ' + p[0] + ' leikataan poikittain pohjan suuntaisesti, minkä muotoinen leikkauspinta on ja miten sen koko vertautuu pohjaan?',
        'Muodoltaan pohjan kaltainen ' + p[1] + ', mutta pinta-alaltaan pohjaa pienempi',
        ['Täysin pohjan kokoinen ' + p[1], 'Pohjaa suurempi ' + p[1], 'Suorakulmio'],
        'Kartio kapenee ylöspäin, joten pohjan suuntainen leikkauspinta on samanmuotoinen, mutta mitä lähempänä huippua leikataan, sitä pienempi leikkauspinta on!', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, 'Kun umpinainen pallo leikataan suoralla tasolla mistä tahansa suunnasta, minkä muotoinen leikkauspinta syntyy aina?',
        'Ympyrä', ['Ellipsi', 'Puoliympyrä', 'Kolmio'],
        'Pallon jokainen suora leikkauspinta on ympyrä, ja pallon keskipisteen kautta kulkevan leikkauspinnan pinta-ala on suurin.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, 'Kuvassa on lieriön levityskuva. Vaipan suorakulmion ”pituus” on yhtä suuri kuin mikä osa lieriön pohjasta?',
        'Pohjan kehä (piiri)', ['Pohjan halkaisija', 'Pohjan säde', 'Lieriön korkeus'],
        'Kun vaipan suorakulmio kierretään lieriöksi, suorakulmion pituus kiertää täsmälleen pohjaympyrän ympäri, joten se on yhtä suuri kuin pohjan piiri (πd).',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, 'Kuvassa lieriön pohjan halkaisija on ' + d + ' cm ja korkeus ' + h + ' cm. Kun vaippa leikataan auki korkeussuunnassa ja levitetään tasoksi, kuinka monta cm on tämän suorakulmion pituus? (Käytä π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        'Vaipan suorakulmion pituus = pohjan piiri = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, 'Lieriön muotoisen juomatölkin pohjan halkaisija on ' + d + ' cm ja korkeus ' + h + ' cm, ja sen vaipan ympärille on liimattu etiketti ilman päällekkäisyyttä. Mikä on etiketin pinta-ala cm²? (Käytä π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        'Vaipan pinta-ala = pohjan piiri × korkeus = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'Kun suora ympyräkartio leikataan pystysuoraan huipusta suoraan alas pohjan keskipisteeseen, minkä muotoinen poikkileikkaus saadaan?',
        'Tasakylkinen kolmio', ['Ympyrä', 'Suorakulmio', 'Puolisuunnikas'],
        'Kun kartio leikataan pystysuoraan huipun kautta, molemmat sivut ovat yhtä pitkiä ja pohja on halkaisija, joten tuloksena on aina tasakylkinen kolmio.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'Lieriön pohjan halkaisija on ' + d + ' cm, ja sen avattu vaippa on täsmälleen "neliö". Kuinka monta cm on tämän lieriön korkeus? (Käytä π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        'Avattu vaippa on neliö, eli "korkeus = pohjan piiri" = ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, 'Kun kartio leikataan auki ja levitetään tasoksi, mistä kahdesta tasokuviosta sen levityskuva koostuu?',
        '1 ympyräsektorista ja 1 ympyrästä', ['1 kolmiosta ja 1 ympyrästä', '1 suorakulmiosta ja 2 ympyrästä', '2 ympyräsektorista'],
        'Kartion kaareva vaippa avautuu ympyräsektoriksi, ja pohja on ympyrä.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, 'Minkä seuraavista avaruuskappaleista poikkileikkaus on aina "täsmälleen saman kokoinen", kun se leikataan pohjan suuntaisesti eri korkeuksilta?',
        'kuusikulmainen prisma', ['nelikulmainen pyramidi', 'kartio', 'Pallo'],
        'Kaikki lieriöt ja särmiöt ovat tasapaksuja, joten pohjan suuntainen leikkaus millä tahansa korkeudella on yhtenevä; kartioiden ja pallon poikkileikkauksen koko muuttuu.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, 'Lieriön muotoinen kinkku leikataan "vinosti" yhdellä viillolla (ei pohjan suuntaisesti eikä pohjiin osuen). Minkä muotoinen poikkileikkaus syntyy?',
        'Ellipsi', ['Ympyrä', 'Suorakulmio', 'Puolisuunnikas'],
        'Yleinen kompa: lieriön leikkaus on ympyrä vain pohjan suuntaisesti leikattuna; vino leikkaus on aina ellipsi!',
        { mode: 'mc', trap: 'Lieriön vino leikkaus on ellipsi (ei ympyrä)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, 'Kuutio leikataan yhdellä suoralla viillolla. Mikä seuraavista poikkileikkauksen muodoista "ei ole mahdollinen"?',
        'Ympyrä (tai seitsenkulmio)', ['Tasasivuinen kolmio', 'Suorakulmio', 'Kuusikulmio'],
        'Kuutiossa on vain 6 tasopintaa, joten yhdellä leikkauksella voi leikata enintään 6 tahkoa (enintään kuusikulmio), ja kaikki reunat ovat suoria. Ympyrää tai seitsenkulmiota ei voi koskaan saada!',
        { mode: 'mc', trap: 'Kuution poikkileikkauksessa on enintään 6 suoraa sivua' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, 'Yhdestä suorakulmaisesta kartongista ja kahdesta pyöreästä kiekosta kootaan lieriö (ilman päällekkäisyyksiä tai rakoja). Jos kiekon halkaisija on 10 cm, mitkä ovat sopivan suorakulmaisen kartongin mitat? (Käytä π = 3.14)',
        'Pituus 31.4 cm × leveys 15 cm',
        ['Pituus 10 cm × leveys 15 cm', 'Pituus 20 cm × leveys 10 cm', 'Pituus 78.5 cm × leveys 10 cm'],
        'Suorakulmion yhden sivun täytyy olla täsmälleen yhtä suuri kuin ympyrän piiri 10 × 3.14 = 31.4 cm (78.5 on pinta-alakompa ja 10 on halkaisijakompa!).',
        { mode: 'mc', trap: 'Lieriön levityskuvan tarkistus: pituus = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, 'Jos ' + L + ' cm ja leveys ' + w + ' cm ja korkeus ' + h + ' cm:n suorakulmainen puulista sahataan poikittain kahteen osaan. Kuinka monta cm² kokonaispinta-ala "kasvoi"?',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        'Jokainen sahaus tuo "2 uutta poikkileikkauspintaa"! Poikkileikkauksen pinta-ala = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm², joten pinta-ala kasvaa 2 × ' + (w * h) + ' = ' + inc + ' cm² (pituus ' + L + ' cm on ylimääräinen harhautustieto).',
        { mode: 'fill', trap: 'Yksi leikkaus lisää 2 poikkileikkauksen pinta-alaa' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, 'Lieriön muotoinen tukki, jonka pohjan säde on 7 cm, sahataan poikittain "3 osaan". Kuinka monta cm² kokonaispinta-ala kasvaa alkuperäiseen verrattuna? (Käytä π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        'Kaksoiskompa! 3 osaan sahaamiseen tarvitaan "2 sahausta". Jokaisesta sahauksesta tulee 2 uutta ympyräpintaa, eli yhteensä 4 pohjapintaa: 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²!',
        { mode: 'word', trap: '3 osaan sahaaminen = 2 sahausta = +4 poikkileikkauspintaa' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, 'Lieriön muotoisen kakun pohjan säde on 10 cm ja korkeus 12 cm. Jos se leikataan pystysuoraan pohjaa vastaan keskipisteen kautta, mikä on leikkauspinnan (suorakulmion) pinta-ala cm²?',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        'Tarkkana! Keskipisteen kautta leikattaessa suorakulmion leveys on "halkaisija" 20 cm (ei säde 10 cm!) ja korkeus 12 cm, joten poikkileikkauksen pinta-ala = 20 × 12 = 240 cm²!',
        { mode: 'fill', trap: 'Keskipisteen kautta leikatun lieriön leikkauspinnan leveys = halkaisija (2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, 'Kuvassa kannellisen lieriön muotoisen peltitölkin pohjan halkaisija on 14 cm ja korkeus ' + h + ' cm. Kuinka monta cm² peltiä tarvitaan tämän tölkin valmistamiseen? (Käytä π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        'Vaipan pinta-ala = 14 × 22/7 × ' + h + ' = ' + side + ' cm²; pohja ja kansi = 2 × (22/7 × 7²) = 308 cm²; kokonaispinta-ala = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: 'Lieriön kokonaispinta-ala = vaipan pinta-ala + 2 × pohjan pinta-ala' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' Kartongista valmistetaan "kanneton" lieriön muotoinen kynäteline, jonka pohjan halkaisija on 10 cm ja korkeus ' + h + ' cm. Kuinka monta cm² kartonkia tarvitaan vähintään? (Käytä π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '"Kanneton" tarkoittaa, että lasketaan vain 1 pohja! Vaipan pinta-ala = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm², ja kun lisätään 1 pohja 78.5 cm², saadaan = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'Kannettomaan lieriöön lisätään vain 1 pohjan pinta-ala' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, 'Kun neliötä kierretään keskipisteensä ympäri täysi kierros (360°), kuinka monta kertaa se yhtyy alkuperäiseen kuvioon (eli mikä on sen kiertosymmetrian kertaluku)?',
        '4-kertainen', ['2-kertainen', '1-kertainen', '8-kertainen'],
        'Neliö yhtyy alkuperäiseen kuvioon joka 90°:n kierrolla: 360° ÷ 90° = 4-kertainen kiertosymmetria.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'Suorakulmiolla pituus ja leveys ovat erisuuret. Kuinka monta symmetria-akselia sillä on ja mikä on sen kiertosymmetrian kertaluku?',
        '2 symmetria-akselia, 2-kertainen kiertosymmetria',
        ['4 symmetria-akselia, 4-kertainen kiertosymmetria', '2 symmetria-akselia, 4-kertainen kiertosymmetria', '4 symmetria-akselia, 2-kertainen kiertosymmetria'],
        'Suorakulmion (joka ei ole neliö) lävistäjä ei ole symmetria-akseli! Sillä on vain 2 symmetria-akselia, ja se yhtyy itseensä 180°:n kierrolla, joten kiertosymmetria on 2-kertainen.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['Tasasivuinen kolmio', 3], ['Säännöllinen viisikulmio', 5], ['Säännöllinen kuusikulmio', 6], ['Säännöllinen kahdeksankulmio', 8]]);
      return H.mkQ(1, p[0] + ' — mikä on kuvion kiertosymmetrian kertaluku ja kuinka monta symmetria-akselia sillä on?',
        p[1] + ' -kertainen kiertosymmetria, ' + p[1] + ' symmetria-akselia',
        [p[1] + ' -kertainen kiertosymmetria, ' + (p[1] * 2) + ' symmetria-akselia', '2-kertainen kiertosymmetria, ' + p[1] + ' symmetria-akselia', '1-kertainen, ' + p[1] + ' symmetria-akselia'],
        'Säännöllisellä n-kulmiolla on aina n symmetria-akselia ja n-kertainen kiertosymmetria (pienin kiertokulma = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, 'Kuviolla on ' + n + ' -kertainen kiertosymmetria. Kuinka monta astetta sitä täytyy vähintään kiertää myötäpäivään kiertokeskuksen ympäri, jotta se yhtyy ensimmäisen kerran alkuperäiseen kuvioon?',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        'Pienin kiertokulma = 360° ÷ kertaluku = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'Tuulimyllykuvio yhtyy täsmälleen alkuperäiseen aina, kun sitä kierretään myötäpäivään keskipisteensä ympäri ' + ang + ' °. Mikä on sen kiertosymmetrian kertaluku?',
        fold + ' -kertainen', [(180 / ang) + ' -kertainen', (fold * 2) + ' -kertainen', ang + ' -kertainen'],
        'Kertaluku = 360° ÷ ' + ang + '° = ' + fold + ' -kertainen.', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, 'Mikä seuraavista kuvaa sellaisen "neljäkkään" symmetriaa, jonka kulmat eivät ole suoria?',
        '2 symmetria-akselia, 2-kertainen kiertosymmetria',
        ['4 symmetria-akselia, 4-kertainen kiertosymmetria', '0 symmetria-akselia, 2-kertainen kiertosymmetria', '2 symmetria-akselia, ei kiertosymmetriaa'],
        'Neljäkkään kaksi lävistäjää ovat sen 2 symmetria-akselia, ja se yhtyy itseensä 180°:n kierrolla, joten sen kiertosymmetria on 2-kertainen.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, 'Mikä seuraavista suuraakkosista on "sekä" peilisymmetrinen "että" kiertosymmetrinen?',
        good, ['A', 'M', 'S'],
        'Kirjaimilla A ja M on vain peilisymmetria; kirjaimella S on vain 2-kertainen kiertosymmetria; ' + good + ' on sekä peilisymmetrinen että 2-kertaisesti (O äärettömän moninkertaisesti) kiertosymmetrinen.', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, 'Millä seuraavista suuraakkosista "on kiertosymmetria, mutta ei yhtään symmetria-akselia"?',
        good, ['H', 'T', 'B'],
        good + ' yhtyy itseensä 180°:n kierrolla (2-kertainen kiertosymmetria), mutta miten päin sen taittaakaan, puoliskot eivät peitä toisiaan täysin (0 symmetria-akselia)!', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, 'Mikä seuraavista pitää paikkansa "tasakylkisen puolisuunnikkaan" symmetriasta?',
        'Sillä on 1 symmetria-akseli, ei kiertosymmetriaa',
        ['Sillä on 2 symmetria-akselia, 2-kertainen kiertosymmetria', 'Ei symmetria-akseleita, 2-kertainen kiertosymmetria', 'Sillä on 1 symmetria-akseli, 2-kertainen kiertosymmetria'],
        'Tasakylkinen puolisuunnikas peittää itsensä taitettaessa kantojen keskipisteiden kautta (1 symmetria-akseli), mutta 180°:n kierrolla se kääntyy ylösalaisin, joten se ei ole kiertosymmetrinen.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, 'Kuinka monta symmetria-akselia ympyrällä on?',
        'Äärettömän monta', ['4 sivua', '2 sivua', '360'],
        'Mikä tahansa keskipisteen kautta kulkeva suora on ympyrän symmetria-akseli, joten niitä on äärettömän monta.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['Tasakylkinen kolmio (ei tasasivuinen)', 'Puoliympyrä', 'Tasakylkinen puolisuunnikas', 'Säännöllinen viisisakarainen tähti, josta yksi sakara on leikattu pois']);
      return H.mkQ(1, 'Mikä seuraavista tasokuvioista "ei ole" kiertosymmetrinen?',
        bad, ['Suunnikas', 'Säännöllinen kuusikulmio', 'Suorakulmio'],
        bad + ' täytyy kiertää täydet 360°, ennen kuin se yhtyy ensimmäisen kerran alkuperäiseen (vain 1 kerran), joten määritelmän mukaan se ei ole kiertosymmetrinen.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, 'Hongkongin erityishallintoalueen tunnuksen bauhinia-kukassa on 5 täsmälleen samanmuotoista ja -kokoista terälehteä myötäpäivään aseteltuna. Mikä on kuvion kiertosymmetrian kertaluku ja onko sillä symmetria-akseleita?',
        '5-kertainen kiertosymmetria, 0 symmetria-akselia',
        ['5-kertainen kiertosymmetria, 5 symmetria-akselia', '1-kertainen, 5 symmetria-akselia', '10-kertainen kiertosymmetria, 5 symmetria-akselia'],
        '5 samaan suuntaan kaartuvaa terälehteä yhtyvät joka 72°:n kierrolla (5-kertainen), mutta koska terälehdet kaartuvat samaan suuntaan, ne eivät peitä toisiaan taitettaessa (0 symmetria-akselia)!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, 'Tavallisen "suunnikkaan" sivut eivät ole yhtä pitkiä eivätkä kulmat ole suoria. Kuinka monta symmetria-akselia sillä on ja mikä on sen kiertosymmetrian kertaluku?',
        '0 symmetria-akselia, 2-kertainen kiertosymmetria',
        ['2 symmetria-akselia, 2-kertainen kiertosymmetria', '2 symmetria-akselia, ei kiertosymmetriaa', '0 symmetria-akselia, ei kiertosymmetriaa'],
        'Yleisin kompa geometriassa! Tavallisella suunnikkaalla "ei ole yhtään symmetria-akselia" (ei peity taitettaessa), mutta se yhtyy itseensä 180°:n kierrolla (2-kertainen kiertosymmetria)!',
        { mode: 'mc', trap: 'Suunnikas: 0 symmetria-akselia, 2-kertainen kiertosymmetria' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' sanoo: "Jokainen kuvio palaa alkuperäiseen asentoonsa 360°:n kierrolla, joten kaikki kuviot ovat kiertosymmetrisiä." Onko hänen väitteensä oikein?',
        'Väärin, kiertosymmetrisen kuvion täytyy yhtyä itseensä täyden kierroksen aikana "vähintään 2 kertaa"',
        ['Oikein, jokaisella kuviolla on vähintään 1-kertainen kiertosymmetria', 'Väärin, kuviolla täytyy olla symmetria-akseli, jotta se olisi kiertosymmetrinen', 'Oikein, kuvio on kiertosymmetrinen, kunhan pinta-ala ei muutu'],
        'Matemaattinen määritelmä: kuviota kutsutaan kiertosymmetriseksi vain, jos se yhtyy alkuperäiseen kuvioon "2 kertaa tai useammin" yhden täyden kierroksen (360°) aikana.',
        { mode: 'mc', trap: 'Kiertosymmetrian määritelmä: yhtyy >= 2 kertaa kierroksessa' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'Suorakulmio, jonka pituus on 10 cm ja leveys 6 cm, taitetaan yhtä lävistäjää pitkin. Peittävätkö puoliskot toisensa täysin? Onko tämä lävistäjä symmetria-akseli?',
        'Eivät peitä täysin; lävistäjä "ei ole" suorakulmion symmetria-akseli',
        ['Peittävät täysin, koska kaksi kolmiota ovat yhtenevät', 'Peittävät täysin; suorakulmiolla on 4 symmetria-akselia', 'Eivät peitä, koska suorakulmiolla ei ole symmetria-akseleita'],
        'Vaikka lävistäjä jakaa suorakulmion kahteen yhtenevään kolmioon, kärjet eivät osu kohdakkain taitettaessa! Vain neliön lävistäjät ovat symmetria-akseleita.',
        { mode: 'mc', trap: 'Suorakulmion lävistäjä ei ole symmetria-akseli' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, 'Mikä seuraavista alakoulun nelikulmioiden luokittelua ja symmetriaa koskevista väitteistä on "oikein"?',
        'Kaikki neliöt ovat erityisiä suorakulmioita ja neljäkkäitä, ja niillä on myös 4-kertainen kiertosymmetria',
        ['Millään suunnikkaalla ei ole symmetria-akselia', 'Kaikilla tasakylkisillä kolmioilla on vain 1 symmetria-akseli', 'Suorakulmio ei ole suunnikas'],
        'Joukkojen sisältyvyyden mukaan: neliö kuuluu suunnikkaisiin (sillä on 4 symmetria-akselia), ja tasasivuinen kolmio kuuluu tasakylkisiin kolmioihin (sillä on 3 symmetria-akselia), joten vain ensimmäinen väite on täysin oikein!',
        { mode: 'mc', trap: 'Geometrian joukkojen sisältyvyysmääritelmä' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, 'Mikä seuraavista digitaalinumerokorteista luetaan täysin samalla tavalla 180° käännettynä (2-kertainen kiertosymmetria)?',
        code, ['828', '151', '639'],
        'Numerot 0, 1 ja 8 pysyvät ennallaan 180°:n kierrossa, ja 6 ja 9 muuttuvat toisikseen, joten ' + code + ' luetaan 180° käännettynä edelleen muodossa ' + code + '!',
        { mode: 'mc', trap: '180°:n kiertosymmetristen numeroiden tunnistaminen' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, 'Valkoisessa 4 ruudun neliössä (alun perin 4-kertainen kiertosymmetria) kaksi vastakkaista kulmaruutua väritetään mustiksi ja loput 2 ruutua jätetään valkoisiksi. Mikä on kuvion kiertosymmetrian kertaluku värittämisen jälkeen?',
        '2-kertainen', ['4-kertainen', 'Ei kiertosymmetriaa', '3-kertainen'],
        'Kun 2 vastakkaista ruutua on väritetty mustiksi, 90°:n kierrolla musta ja valkoinen vaihtavat paikkaa eivätkä yhdy; vasta 180°:n kierrolla kuvio yhtyy itseensä, joten kertaluku laskee 4:stä 2:een!',
        { mode: 'mc', trap: 'Kiertosymmetrian kertaluvun muuttaminen värittämällä' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'Merkin sisäosassa on neliö (4-kertainen kiertosymmetria) ja ulko-osassa samankeskinen säännöllinen kuusikulmio (6-kertainen kiertosymmetria). Kuinka monikertainen kiertosymmetria koko merkillä on yhdessä?',
        '2-kertainen', ['4-kertainen', '6-kertainen', '12-kertainen'],
        'Jotta sekä sisä- että ulko-osa osuvat päällekkäin samanaikaisesti, kertaluku on lukujen 4 ja 6 suurin yhteinen tekijä syt(4, 6) = 2 (osuvat päällekkäin joka 180° käännöllä)!',
        { mode: 'mc', trap: 'Samankeskisen kaksoiskuvion kertaluku = syt' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, '3×3-ruudukossa on väritetty mustaksi vasen yläkulma (1. rivi, 1. sarake) ja yläreunan keskimmäinen ruutu (1. rivi, 2. sarake), yhteensä 2 ruutua. Kuinka monta ruutua täytyy vähintään värittää lisää, jotta koko ruudukosta tulee "2-kertaisesti kiertosymmetrinen" kuvio?',
        '2 ruutua (oikea alakulma ja alareunan keskimmäinen)', ['1 ruutu (keskiruutu)', '3 ruutua', '4 ruutua'],
        '2-kertainen kiertosymmetria tarkoittaa, että jokaisen mustan ruudun 180° vastinruutu keskipisteen (2,2) suhteen täytyy myös värittää mustaksi: (1,1)→(3,3), (1,2)→(3,2). Vähintään 2 ruutua lisää!',
        { mode: 'mc', trap: '3×3-ruudukon keskipistesymmetriset parit' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' Neljän matematiikan pistokokeen tulokset olivat ' + a + ' pistettä, ' + b + ' pistettä, ' + c + ' pistettä ja ' + d + ' pistettä. Mikä on hänen keskiarvonsa?',
        avg + ' min', [(avg + 2) + ' min', (avg - 2) + ' min', (a + b + c + d) + ' min'],
        'Keskiarvo = summa ÷ lukumäärä = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' min.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'Kirjakauppa myi maanantaista perjantaihin lastenlehtiä ' + arr.join(', ') + ' kpl. Kuinka monta lehteä myytiin keskimäärin päivässä näiden viiden päivän aikana?',
        H.fmt(ans) + ' kirjaa', [base + ' kirjaa', H.fmt(ans + 1) + ' kirjaa', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' kirjaa'],
        'Summa ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' kirjaa.', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' oppilaan keskipaino on ' + avg + ' kg (tai keskiarvo ' + avg + ' pistettä), mikä on näiden ' + n + ' oppilaan yhteissumma?',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        'Summa = keskiarvo × lukumäärä = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Neljän aineen (äidinkieli, englanti, matematiikka, ympäristöoppi) kokeiden keskiarvo on ' + avg + ' pistettä. Äidinkielestä tuli ' + s1 + ' pistettä, englannista ' + s2 + ' pistettä ja ympäristöopista ' + s3 + ' pistettä. Kuinka monta pistettä matematiikasta tuli?',
        s4 + ' min', [(s4 - 4) + ' min', (s4 + 4) + ' min', avg + ' min'],
        'Neljän aineen yhteispisteet = ' + avg + ' × 4 = ' + (avg * 4) + ' pistettä; matematiikka = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' min.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Kolmen ensimmäisen sanelukokeen keskiarvo on ' + curAvg + ' pistettä. Hän haluaa nostaa 4 sanelukokeen yhteiskeskiarvon arvoon ' + targetAvg + ' pistettä. Kuinka monta pistettä hänen täytyy saada 4. sanelukokeesta?',
        need + ' min', [(targetAvg + 3) + ' min', (need - 3) + ' min', (targetAvg * 2 - curAvg) + ' min'],
        'Neljän kokeen tavoiteyhteispisteet = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '; 4. kokeesta täytyy saada ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' min.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, 'Ryhmän A 3 oppilasta lahjoittivat keskimäärin 80 € ja ryhmän B 2 oppilasta keskimäärin 90 €. Kuinka paljon nämä 5 oppilasta lahjoittivat keskimäärin henkeä kohti?',
        ans + ' €', ['85 €', '82 €', '86 €'],
        'Lahjoitukset yhteensä = 3 × 80 + 2 × 90 = 420 €; koko ryhmän keskiarvo = 420 ÷ 5 = 84 € (älä laske (80+90)÷2 = 85 €!).', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, 'Viiden oppilaan pituudet ovat välillä 138 cm – 156 cm. Mikä seuraavista arvoista【voisi olla】heidän keskipituutensa?',
        '147 cm', ['135 cm', '158 cm', 'Alle 138 cm'],
        'Keskiarvo on aina aineiston pienimmän ja suurimman arvon välissä (välillä 138 cm – 156 cm).', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' 【Yhden viikon】aikana matkakuluihin kului yhteensä ' + tot + ' €. Kuinka paljon matkakuluihin kului keskimäärin päivässä?',
        avg + ' €', [H.fmt(H.rd(tot / 5, 1)) + ' €', (avg + 5) + ' €', (avg - 5) + ' €'],
        'Piilotettu lukumäärä "1 viikko = 7 päivää": ' + tot + ' ÷ 7 = ' + avg + ' € (älä jaa vahingossa 5 päivällä).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, 'Neljän luvun keskiarvo on ' + avg + '. Kun joukkoon lisätään vielä luku ' + add + ' , mikä on näiden 5 luvun uusi keskiarvo?',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        'Uusi summa = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '; uusi keskiarvo = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, 'Viiden tuomarin esitykselle antama keskiarvo on 82 pistettä. Jos korkein pistemäärä 98 pistettä poistetaan, mikä on jäljellä olevien 4 tuomarin keskiarvo?',
        newAvg + ' min', ['80 pistettä', '79 pistettä', '86 pistettä'],
        '5 tuomarin yhteispisteet 410 − 98 = 312 pistettä; jäljellä olevien 4 tuomarin keskiarvo = 312 ÷ 4 = 78 pistettä.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'Korissa A on ' + b + ' omenaa ja korissa B on ' + a + ' omenaa. Kuinka monta omenaa täytyy siirtää korista A koriin B, jotta molemmissa koreissa on täsmälleen yhtä monta omenaa (keskiarvon verran)?',
        '4 lukua', ['8 kpl', '2 kpl', '6 lukua'],
        'Erotus on 8 omenaa; kun puolet erotuksesta (8 ÷ 2 = 4 omenaa) siirretään, molemmissa koreissa on ' + (a + 4) + ' kappaletta!', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, 'Kolmen mehupullon tilavuudet ovat 1.4 L, 1.8 L ja 2.2 L. Kuinka monta litraa mehua on keskimäärin yhdessä pullossa?',
        '1.8 L', ['1.6 L', '2.0 L', '5.4 L'],
        '(1.4 + 1.8 + 2.2) ÷ 3 = 5.4 ÷ 3 = 1.8 L.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「含 0 分」必須計入分母！（全港第一平均數陷阱！）
      var n1 = H.pick([12, 16, 20]), n2 = H.pick([18, 22, 26]), n3 = H.pick([20, 24, 28]);
      var sum = n1 + n2 + n3;
      while (sum % 4 !== 0) { n3 += 1; sum = n1 + n2 + n3; }
      var ans = sum / 4;
      var wrong = H.fmt(H.rd(sum / 3, 1));
      return H.mkQ(2, H.pick(H.NAMES) + ' Maanantaista torstaihin kirjatut hyppynaruhypyt ovat: ' + n1 + ' hyppyä, 0 hyppyä (lepopäivä), ' + n2 + ' hyppyä, ' + n3 + ' hyppyä. Kuinka monta hyppyä hypättiin keskimäärin päivässä näinä【neljänä päivänä】?',
        ans + ' kertaa', [wrong + ' kertaa', (ans + 4) + ' kertaa', sum + ' kertaa'],
        'Klassinen koekompa! "0" on kelvollinen arvo, joten jakajana täytyy käyttää lukua 4 (neljä päivää) eikä 3! (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' kertaa.',
        { mode: 'mc', trap: 'Nolla-arvo täytyy laskea mukaan keskiarvon jakajaan' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, '4 oppilaan ryhmästä 1 oppilas oli sairauslomalla【eikä osallistunut】kokeeseen. Muiden 3 oppilaan pisteet olivat 80, 86 ja 92 pistettä. Mikä oli kokeeseen osallistuneiden oppilaiden keskiarvo?',
        '86 pistettä', ['64.5 pistettä', '84 pistettä', '88 pistettä'],
        'Sairauslomalla ollutta ei lasketa jakajaan! Jaetaan vain osallistuneiden 3 oppilaan määrällä: (80 + 86 + 92) ÷ 3 = 86 pistettä (erota "0 pistettä" ja "poissaolo, ei tulosta").',
        { mode: 'mc', trap: '"Poissaolo (ei tulosta)" vs. "0 pistettä"' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, '6. luokalla on 20 poikaa (matematiikan keskiarvo 75 pistettä) ja 30 tyttöä (matematiikan keskiarvo 85 pistettä). Mikä on koko vuosiluokan matematiikan keskiarvo?',
        ans + ' min', ['80 pistettä', '82 pistettä', '79 pistettä'],
        'Kun ryhmät ovat erikokoisia, ei voi laskea (75+85)÷2 = 80! Yhteispisteet = 20×75 + 30×85 = 4050 pistettä, koko vuosiluokan keskiarvo = 4050 ÷ 50 = 81 pistettä.',
        { mode: 'word', trap: 'Painotettua keskiarvoa ei voi laskea suoraan kahden keskiarvon puolivälistä' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' ja 3 ystävää maksoivat yhdessä ' + sum + ' € syntymäpäivälahjasta. Kuinka paljon kukin maksaa keskimäärin?',
        avg + ' €', [H.fmt(H.rd(sum / 3, 1)) + ' €', (avg - 4) + ' €', (avg + 6) + ' €'],
        'Piilotetun henkilömäärän ansa: ' + nm + ' ja 3 ystävää ovat yhteensä 4 henkilöä! Keskimäärin henkeä kohti = ' + sum + ' ÷ 4 = ' + avg + ' € (älä jaa vahingossa 3:lla).',
        { mode: 'fill', trap: 'Piilotettu henkilömäärä: päähenkilö ja N ystävää = N+1 henkilöä' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, 'Opettaja laski 5 oppilaan keskiarvoksi 78 pistettä. Tarkistaessaan hän huomasi kirjanneensa yhden oppilaan 89 pistettä vahingossa luvuksi 74. Mikä on näiden 5 oppilaan oikea keskiarvo korjauksen jälkeen?',
        '81 pistettä', ['75 pistettä', '93 pistettä', '80 pistettä'],
        'Laskuun jäi 89 − 74 = 15 pistettä liian vähän; kun se jaetaan tasan 5 oppilaalle, jokainen saa +15 ÷ 5 = 3 pistettä; oikea keskiarvo = 78 + 3 = 81 pistettä!',
        { mode: 'word', trap: 'Keskiarvon korjaaminen kirjaamisvirheen jälkeen' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, 'Neljän luvun keskiarvo on 24. Kaksi luvuista on 18 ja 22, ja kaksi jäljellä olevaa lukua ovat keskenään yhtä suuria. Kuinka suuri kumpikin näistä luvuista on?',
        '28', ['56', '24', '26'],
        'Neljän luvun summa = 24 × 4 = 96; kahden muun luvun summa = 96 − 18 − 22 = 56; kumpikin luku = 56 ÷ 2 = 28.',
        { mode: 'fill', trap: 'Kahden yhtä suuren tuntemattoman luvun ratkaiseminen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, 'Lausuntakilpailussa on 5 tuomaria, jotka antoivat pisteet 94, 88, 86, 84 ja 72. Sääntöjen mukaan korkein ja matalin pistemäärä poistetaan ennen lopullisen keskiarvon laskemista. Mikä on kilpailijan loppupistemäärä?',
        trimAvg + ' min', ['84.8 pistettä', '85 pistettä', '87 pistettä'],
        'Poistetaan korkein 94 ja matalin 72, jolloin jää 3 pistemäärää: (88 + 86 + 84) ÷ 3 = 86 pistettä (huomaa, että jakaja on nyt 3).',
        { mode: 'word', trap: 'Jakaja pienenee kahdella ääriarvojen poiston jälkeen' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, 'Viiden luvun keskiarvo on ' + mid + '. Kolmen ensimmäisen luvun keskiarvo on ' + (mid - 4) + ' ja kolmen viimeisen luvun keskiarvo on ' + (mid + 4) + '. Mikä on keskimmäinen (3.) luku?',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        'Haastava päättelytehtävä: kolmen ensimmäisen luvun summa (' + sumF3 + ') + kolmen viimeisen luvun summa (' + sumL3 + ') laskee keskimmäisen luvun mukaan kahteen kertaan! Keskimmäinen luku = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: 'Päällekkäinen luku (3 ens. summa + 3 viim. summa − 5 luvun summa)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['Tammikuu', 'Helmikuu', 'Maaliskuu', 'Huhtikuu', 'Toukokuu'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, 'Mikä kuukausi alla olevan viivadiagrammin mukaan saavutti【korkeimman】myynnin? Kuinka monta kappaletta myytiin?',
        'Huhtikuu, 50 kpl', ['Toukokuu, 40 kpl', 'Helmikuu, 35 kpl', 'Huhtikuu, 45 kpl'],
        'Viivadiagrammin korkein piste on huhtikuussa, ja pystyakselilta luettava arvo on 50 kpl.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Myynti (kpl)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, 'Alla oleva viivadiagrammi näyttää viikon viiden päivän lämpötilat. Minä päivänä lämpötila oli【matalin】?',
        'Keskiviikko (18 °C)', ['Tiistai (22 °C)', 'Torstai (24 °C)', 'Perjantai (28 °C)'],
        'Matalin piste on keskiviikkona, lämpötila 18 °C.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Lämpötila (°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['Maaliskuu', 'Huhtikuu', 'Toukokuu', 'Kesäkuu', 'Heinäkuu'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, 'Kuinka monta kirjaa【enemmän】lainattiin kesäkuussa kuin maaliskuussa alla olevan viivadiagrammin mukaan?',
        (v2 - v1) + ' kirjaa', [v2 + ' kirjaa', (v2 + v1) + ' kirjaa', (v2 - v1 - 5) + ' kirjaa'],
        'Kesäkuu ' + v2 + ' kpl − maaliskuu ' + v1 + ' kpl = enemmän: ' + (v2 - v1) + ' kirjaa.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Lainatut kirjat (kpl)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['klo 9', 'klo 10', 'klo 11', 'klo 12', 'klo 13'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, 'Alla olevan kauppakeskuksen kävijämäärää kuvaavan viivadiagrammin mukaan millä aikavälillä kävijämäärä【kasvoi nopeimmin】(viiva on jyrkin)?',
        'klo 10–11', ['klo 9–10', 'klo 11–12', 'Klo 12–13'],
        'Klo 10–11 luku nousee jyrkästi 15:stä 45:een (nousua 30), joten viiva nousee jyrkimmillään!',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Henkilömäärä (satoina)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['Heinäkuu', 'Elokuu', 'Syyskuu', 'Lokakuu', 'Marraskuu'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, 'Katso alla olevaa jäätelön myynnin viivadiagrammia. Minkä kahden peräkkäisen kuukauden välillä myynti laski eniten?',
        'Elokuusta syyskuuhun', ['Heinäkuusta elokuuhun', 'Syyskuusta lokakuuhun', 'Lokakuusta marraskuuhun'],
        'Elokuusta syyskuuhun myynti laski jyrkästi 50:stä 20:een (laskua 30), mikä on suurin pudotus.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Myynti (laatikkoa)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['Viikko 1', 'Viikko 2', 'Viikko 3', 'Viikko 4', 'Viikko 5'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, 'Katso alla olevaa kasvin pituuden viivadiagrammia. Millä aikavälillä kasvin pituus pysyi samana?',
        'Viikosta 2 viikkoon 3', ['Viikosta 1 viikkoon 2', 'Viikosta 3 viikkoon 4', 'Viikosta 4 viikkoon 5'],
        'Vaakasuora viiva viivadiagrammissa tarkoittaa, että arvo ei muutu (sekä viikolla 2 että viikolla 3 pituus on 30 cm).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Pituus (cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['Tammikuu', 'Helmikuu', 'Maaliskuu', 'Huhtikuu', 'Toukokuu'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, 'Kuinka monta sateenvarjoa myytiin yhteensä tammikuusta toukokuuhun alla olevan viivadiagrammin mukaan?',
        '100 kpl', ['90 kpl', '110 kpl', '20 kpl'],
        'Yhteensä = 10 + 20 + 15 + 25 + 30 = 100 kpl.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Myynti (kpl)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['Tammikuu', 'Helmikuu', 'Maaliskuu', 'Huhtikuu', 'Toukokuu'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, 'Mikä on näiden 5 kuukauden keskimääräinen kuukausimyynti alla olevan viivadiagrammin mukaan?',
        '20 kpl', ['100 kpl', '22 kpl', '18 kpl'],
        'Yhteensä 12 + 18 + 20 + 24 + 26 = 100 kpl; keskiarvo = 100 ÷ 5 = 20 kpl.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Myynti (kpl)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, 'Tarkastele alla olevaa e-kirjojen lainausmäärien viivadiagrammia. Mikä on yleinen kehityssuunta vuosina 2021–2025?',
        'Jatkuvasti nouseva', ['Jatkuvasti laskeva', 'Ensin nouseva, sitten laskeva', 'Pysyy samana'],
        'Arvot kasvavat vuosi vuodelta (15 → 25 → 35 → 42 → 55), joten suunta on selvästi jatkuvasti nouseva.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Lainaukset (tuhatta kpl)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['Klo 8', 'klo 10', 'klo 12', 'Klo 14'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, 'Arvioi alla olevan lämpötilan viivadiagrammin perusteella, kuinka monta °C lämpötila on noin klo 9 aamupäivällä (klo 8:n ja klo 10:n puolivälissä).',
        '25°C', ['20°C', '30°C', '22°C'],
        'Klo 8 lämpötila on 20°C ja klo 10 se on 30°C, joten viivan puolivälissä (klo 9) lämpötila on noin (20 + 30) ÷ 2 = 25°C.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Lämpötila (°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['Ma', 'Ti', 'Ke', 'To', 'Pe'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, 'Kuinka suuri ero on näiden viiden päivän korkeimman ja matalimman lukeman välillä alla olevan viivadiagrammin mukaan?',
        '36', ['54', '18', '24'],
        'Korkein 54 − matalin 18 = erotus 36.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Henkilömäärä', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, 'Minkä tyyppisen tiedon esittämiseen viivadiagrammi sopii parhaiten?',
        'Tiedon muuttumisen ja kehityssuunnan esittämiseen ajan kuluessa',
        ['Osien prosenttiosuuksien esittämiseen kokonaisuudesta', 'Eri luokkien lempihedelmien vertailuun', 'Koko koulun tyttöjen ja poikien määrän vertailuun'],
        'Viivadiagrammin tärkein etu on, että se näyttää selkeästi nousut, laskut ja muutoksen nopeuden (jyrkkyyden) jatkuvassa ajassa.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['Tammikuu', 'Helmikuu', 'Maaliskuu', 'Huhtikuu'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, 'Kuinka monta prosenttia helmikuun myynti kasvoi tammikuuhun verrattuna alla olevan viivadiagrammin mukaan?',
        '25%', ['10%', '20%', '125%'],
        'Kasvuprosentti = (50 − 40) ÷ 40 × 100% = 25% (älä vastaa virheellisesti 10% pelkän 10 kpl lisäyksen vuoksi, äläkä käytä lukua 50 jakajana!).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Myynti (kpl)', 60, 15), trap: 'Viivadiagrammi + kasvuprosentin laskeminen (vanha arvo jakajana)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['Maaliskuu', 'Huhtikuu', 'Toukokuu', 'Kesäkuu'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, 'Tarkastele alla olevaa näyttelyn kävijämäärien viivadiagrammia (huomaa pystyakselin yksikkö \'tuhatta kävijää\'). Kuinka monta kävijää oli toukokuussa?',
        '25000 kävijää', ['25 henkilöä', '2500 kävijää', '250 kävijää'],
        'Pystyakselin otsikossa lukee \'(tuhatta kävijää)\', joten lukema 25 tarkoittaa 25 × 1000 = 25000 kävijää! Jos yksikön jättää huomiotta, vastaus menee väärin.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Kävijämäärä (tuhatta)', 30, 10), trap: 'Pystyakselin kerroinansa \'(tuhatta)\'' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['Maaliskuu', 'Huhtikuu', 'Toukokuu', 'Kesäkuu'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, 'Kuinka monta kappaletta myynti kasvoi nettona kesäkuussa maaliskuuhun verrattuna alla olevan viivadiagrammin mukaan?',
        '15 kpl', ['30 kpl', '35 kpl', '50 kpl'],
        'Tehtävässä verrataan vain kesäkuuta (35) ja maaliskuuta (20): 35 − 20 = 15 kpl (välissä oleva toukokuun huippu 50 on häiriötekijä).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Myynti (kpl)', 60, 15), trap: 'Välissä olevien ääriarvojen ohittaminen ja vain kahden kuukauden vertaaminen' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['klo 10', 'klo 11', 'klo 12', 'klo 13'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, 'Veden lämpötila nousee tasaisesti klo 11:n 30°C:sta klo 12:n 50°C:een alla olevan viivadiagrammin mukaan. Mihin aikaan se saavuttaa noin 40°C?',
        'Klo 11.30', ['Klo 11.15', 'Klo 11.45', 'Klo 12.30'],
        '40°C on täsmälleen 30°C:n ja 50°C:n puolivälissä, joten se vastaa klo 11:n ja klo 12:n puoliväliä = klo 11.30.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Veden lämpötila (°C)', 60, 15), trap: 'Vaaka-akselin ajan päättely pystyakselin väliarvosta' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Neljä hedelmää (omena, appelsiini, banaani, vesimeloni) ja niiden myynti on piirretty viivadiagrammina, mutta opettajan mukaan se ei ole sopiva esitystapa. Miksi?',
        'Eri hedelmät ovat erillisiä luokkia eivätkä jatkuvaa ajallista muutosta, joten pitäisi käyttää pylväsdiagrammia',
        ['Hedelmien myyntiä ei voi esittää numeroina', 'Viivadiagrammiin voi piirtää vain 3 asiaa', 'Myynnin näyttämiseen on aina käytettävä ympyrädiagrammia'],
        'Viivadiagrammi sopii vain järjestyksessä oleville jatkuville tiedoille (kuten vuodet, kuukaudet, kellonajat). Erillisten luokkien vertailuun valitaan pylväsdiagrammi.',
        { mode: 'mc', trap: 'Luokitellulle tiedolle ei pidä käyttää viivadiagrammia' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['Tammikuu', 'Helmikuu', 'Maaliskuu', 'Huhtikuu', 'Toukokuu'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, 'Kuinka monta prosenttia helmikuun myynti on näiden viiden kuukauden kokonaismyynnistä alla olevan viivadiagrammin mukaan?',
        '25%', ['20%', '30%', '15%'],
        'Viiden kuukauden kokonaismyynti = 15 + 25 + 20 + 10 + 30 = 100 kpl; helmikuun osuus on 25 ÷ 100 × 100% = 25%.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Myynti (kpl)', 40, 10), trap: 'Viivadiagrammi ja osuuden prosenttilasku kokonaismäärästä' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['Tammikuu', 'Helmikuu', 'Maaliskuu', 'Huhtikuu'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, 'Alla oleva viivadiagrammi näyttää kaupan kestokassien myynnin neljänä ensimmäisenä kuukautena. Jos kasvu jatkuu samalla tavalla joka kuukausi, kuinka monta kestokassia myydään kesäkuussa?',
        '56 kpl', ['48 kpl', '50 kpl', '64 kpl'],
        'Myynti kasvaa tasaisesti 8 kpl kuukaudessa! Huomaa, että kysytään kesäkuuta (ei toukokuun 48 kpl): toukokuu 48 kpl → kesäkuu 48 + 8 = 56 kpl!',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Myynti (kpl)', 48, 12), trap: 'Ennustaminen kuukauden yli (kysytään kesäkuuta, ei toukokuuta)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['Tammikuu', 'Helmikuu', 'Maaliskuu', 'Huhtikuu'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, 'Alla oleva viivadiagrammi näyttää säästöt tammikuusta huhtikuuhun (€). Jos viiden kuukauden (tammi–toukokuu) keskimääräinen säästö on 38 €, kuinka paljon toukokuussa pitää säästää?',
        '40 €', ['38 €', '45 €', '35 €'],
        '5 kuukauden säästöt yhteensä = 38 × 5 = 190 €; neljä ensimmäistä kuukautta yhteensä 30 + 40 + 35 + 45 = 150 €; toukokuu = 190 − 150 = 40 €.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Säästöt (€)', 50, 10), trap: 'Viivadiagrammi ja keskiarvo takaperin ratkaistuna' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, 'Alla oleva ympyrädiagrammi näyttää 6.-luokkalaisten lempiliikuntalajit. Kuinka monta prosenttia oppilaista pitää eniten sulkapallosta?',
        x + '%', ['20%', '30%', '75%'],
        'Ympyrädiagrammin kokonaisuus on 100%: sulkapallo = 100% − 35% − 25% − 15% = 25%.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'jalkapallo', val: a, txt: a + '%' }, { name: 'koripallo', val: b, txt: b + '%' }, { name: 'Uinti', val: c, txt: c + '%' }, { name: 'Sulkapallo', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, 'Alla oleva ympyrädiagrammi näyttää, miten ' + tot + ' oppilasta kulkee kouluun. Kuinka moni kulkee koulumatkan bussilla?',
        ans + ' henkeä', [(tot * p1 / 100) + ' henkeä', p2 + ' henkeä', (ans + 20) + ' henkeä'],
        'Bussilla kulkevien osuus on 25%: ' + tot + ' × 25% = ' + ans + ' oppilasta.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Kävely', val: p1, txt: '40%' }, { name: 'bussi', val: p2, txt: '25%' }, { name: 'Metro', val: p3, txt: '20%' }, { name: 'Koulubussi', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, 'Ympyrädiagrammissa on sektori, jonka osuus kokonaisuudesta on ' + pct + '%. Kuinka monta astetta sen keskuskulma on?',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        'Keskuskulma = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, 'Ympyrädiagrammissa erään sektorin keskuskulma on ' + pair[0] + ' °. Kuinka monta prosenttia tämä osuus on kokonaisuudesta?',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, 'Alla oleva ympyrädiagrammi esittää kirjaston kirjojen jakauman keskuskulmina. Kuinka monta astetta on sarjakuvien sektorin keskuskulma?',
        x + '°', ['60°', '120°', '100°'],
        'Keskuskulmien summa on 360°: 360° − 120° − 90° − 60° = 90°.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Tarinat', val: a, txt: '120°' }, { name: 'Tietokirjat', val: b, txt: '90°' }, { name: 'Historia', val: c, txt: '60°' }, { name: 'Sarjakuvat', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, 'Ympyrädiagrammissa kuvataan ' + tot + ' oppilaan harrastuksia. Piirustuskerhon sektorin keskuskulma on täsmälleen suora kulma (90°). Kuinka monta oppilasta osallistuu piirustuskerhoon?',
        ans + ' henkeä', [(tot / 2) + ' henkeä', '90 oppilasta', (ans + 10) + ' henkeä'],
        '90° ÷ 360° = 1/4 (25%), joten oppilaita on ' + tot + ' × 1/4 = ' + ans + ' oppilasta.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, 'Alla olevassa ympyrädiagrammissa on tiedot ' + tot + ' asiakkaan valitsemista juomista. Kuinka monta asiakasta enemmän valitsi maitoteen kuin kahvin?',
        diff + ' henkeä', ['25 henkilöä', (tot * 0.45) + ' henkeä', (tot * 0.65) + ' henkeä'],
        'Ero on 45% − 20% = 25%, joten asiakkaiden määrän ero = ' + tot + ' × 25% = ' + diff + ' oppilasta.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Maitotee', val: 45, txt: '45%' }, { name: 'Sitruunatee', val: 25, txt: '25%' }, { name: 'Kahvi', val: 20, txt: '20%' }, { name: 'Muu', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, 'Ympyrädiagrammi on jaettu kolmeen osaan: A:n osuus on 1/2, B:n osuus on 1/3 ja C on loput. Kuinka suuri murtoluku C on koko ympyrädiagrammista? (Supistettuna)',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, 'Ympyrädiagrammissa on yhteensä ' + tot + ' kyselyvastausta, ja vaihtoehdon \'Erittäin tyytyväinen\' keskuskulma on ' + deg + ' °. Kuinka monta vastausta sai vaihtoehto \'Erittäin tyytyväinen\'?',
        ans + ' vastausta', [deg + ' vastausta', (tot - ans) + ' vastausta', (ans * 2) + ' vastausta'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' vastausta.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, 'Ympyrädiagrammi esittää 60 kukkaruukkua: 15 ruusua, 25 tulppaania ja 20 krysanteemia. Kuinka monta astetta tulppaanien sektorin keskuskulman tulee olla?',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, 'Ympyrädiagrammissa tarinakirjoja on 35% ja sarjakuvia 25%. Kuinka suuri murtoluku nämä kaksi ryhmää ovat yhteensä kaikista kirjoista? (Supistettuna)',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, 'Mitä ympyrädiagrammi on tarkoitettu ensisijaisesti esittämään?',
        'Osien osuutta kokonaisuudesta (prosentteina tai murtolukuina)',
        ['Päivittäisen lämpötilan muutosta', 'Jokaisen henkilön tarkan pituuden luettelemista', 'Kahden eri koulun kokonaisoppilasmäärän vertailua'],
        'Ympyrädiagrammissa koko ympyrä kuvaa kokonaisuutta (100 %), jolloin kunkin osan suhteellisen osuuden näkee yhdellä silmäyksellä.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, 'Alla olevan ympyrädiagrammin mukaan metrolla kouluun kulkevia oppilaita on ' + part + ' oppilasta. Kuinka monta oppilasta koko vuosiluokalla on yhteensä?',
        tot + ' henkeä', [(part * 3) + ' henkeä', H.fmt(part * 0.25) + ' henkeä', (tot + part) + ' henkeä'],
        'Lasketaan kokonaismäärä takaperin: metron 25 % vastaa ' + part + ' oppilasta, joten kokonaismäärä = ' + part + ' ÷ 25% = ' + tot + ' oppilasta!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Kävely', val: 40, txt: '40%' }, { name: 'Metro', val: 25, txt: '25%' }, { name: 'bussi', val: 20, txt: '20%' }, { name: 'Koulubussi', val: 15, txt: '15%' }]), trap: 'Kokonaismäärän laskeminen yhdestä sektorista' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, 'Alla olevassa ympyrädiagrammissa satukirjoja (45 %) valinneita oppilaita on ' + diff + ' enemmän kuin tietokirjoja (25 %) valinneita. Kuinka monta oppilasta kyselyyn osallistui yhteensä?',
        tot + ' henkeä', [(diff * 4) + ' henkeä', (diff * 2) + ' henkeä', (tot / 2) + ' henkeä'],
        'Prosenttiosuuksien erotus = 45% − 25% = 20%, mikä vastaa ' + diff + ' oppilasta; kokonaismäärä = ' + diff + ' ÷ 20% = ' + tot + ' oppilasta!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'satukirja', val: 45, txt: '45%' }, { name: 'Tietokirjat', val: 25, txt: '25%' }, { name: 'Sarjakuvat', val: 20, txt: '20%' }, { name: 'Muu', val: 10, txt: '10%' }]), trap: 'Kokonaismäärän laskeminen kahden sektorin erotuksesta' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'Koulun A ympyrädiagrammi näyttää, että tyttöjen osuus on 60 %, ja koulun B ympyrädiagrammi näyttää, että tyttöjen osuus on 50 %. ' + H.pick(H.NAMES) + ' väittää: ”Koulussa A on varmasti enemmän tyttöjä kuin koulussa B.” Onko hänen väitteensä oikein?',
        'Väärin, koska koulujen A ja B oppilasmääriä ei tiedetä',
        ['Oikein, koska 60 % on suurempi kuin 50 %', 'Oikein, koska ympyrädiagrammien pinta-alat ovat yhtä suuret', 'Väärin, koulussa B on varmasti enemmän tyttöjä'],
        'Klassinen käsiteansa! Jos koulussa A on 100 oppilasta (60 tyttöä) ja koulussa B on 500 oppilasta (250 tyttöä), koulussa B onkin enemmän tyttöjä! Ilman kokonaismäärää todellisia määriä ei voi verrata.',
        { mode: 'mc', trap: 'Todellisia määriä ei voi verrata prosenteista ilman kokonaismäärää' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, 'Ympyrädiagrammi on jaettu halkaisijalla ylä- ja alapuoliskoon. Yläpuolisko on kokonaan ”Ruoka” (50 %), ja alapuolisko jakautuu osiin ”Liikenne (' + p + '%)” ja ”Säästöt”. Kuinka monta prosenttia ”Säästöt” on koko ympyrästä?',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        'Halkaisija puolittaa ympyrän, joten alapuolisko on 50 %. Säästöt = 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: 'Halkaisijan muodostama 50 %:n piiloehto' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, 'Ympyrädiagrammissa on neljä osaa: A on 1/4, B on 35 %, C:n keskuskulma on 72° ja D on loppuosa. Kuinka monta prosenttia D on kokonaisuudesta?',
        '20%', ['25%', '18%', '30%'],
        'Muunnetaan kaikki prosenteiksi: A 1/4 = 25 %, C 72° ÷ 360° = 20 %; D = 100% − 25% − 35% − 20% = 20%!',
        { mode: 'mc', trap: 'Murtolukujen, prosenttien ja keskuskulmien muuntaminen samaan muotoon' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, 'Ympyrädiagrammissa ”Uinti” on 20 % ja ”Pallopelit” on 35 %. Uinnin valitsi ' + cntA + ' oppilasta. Kuinka monta oppilasta valitsi pallopelit?',
        cntB + ' henkeä', [(cntA * 5) + ' henkeä', (cntA + 15) + ' henkeä', (cntB + 10) + ' henkeä'],
        'Lasketaan ensin kokonaismäärä: ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' oppilasta; sitten pallopelit: ' + (cntA * 5) + ' × 35% = ' + cntB + ' oppilasta.',
        { mode: 'word', trap: 'Sektorin B määrän laskeminen sektorin A avulla' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'Isän kuukausipalkka on ' + salary + ' euroa. Menojen ympyrädiagrammissa vuokra on 40 %, ruoka 30 %, muut kulut 15 % ja loput menevät säästöön. Kuinka monta euroa isä säästää kuukaudessa? Kuinka suuri on säästöjä kuvaavan sektorin keskuskulma asteina?',
        saveAmt + ' euroa, 54°', [(saveAmt * 2) + ' euroa, 108°', saveAmt + ' euroa, 15°', (salary * 0.25) + ' euroa, 90°'],
        'Säästöjen osuus on 100% − 40% − 30% − 15% = 15%; säästösumma = ' + salary + ' × 15% = ' + saveAmt + ' euroa; keskuskulma = 360° × 15% = 54°.',
        { mode: 'word', trap: 'Rahamäärän ja keskuskulman laskeminen' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'Koulussa A on 400 oppilasta, ja ympyrädiagrammin mukaan silmälaseja käyttää 35 %. Koulussa B on 500 oppilasta, ja silmälaseja käyttää 30 %. Kummassa koulussa on enemmän silmälaseja käyttäviä oppilaita ja kuinka paljon enemmän?',
        'Koulussa B on enemmän, 10 oppilasta enemmän', ['Koulussa A on enemmän, 5 oppilasta enemmän', 'Koulussa A on enemmän, 20 oppilasta enemmän', 'Molemmissa kouluissa on yhtä monta'],
        'Koulu A: 400 × 35% = 140 oppilasta; koulu B: 500 × 30% = 150 oppilasta. Vaikka koulun B prosenttiosuus on pienempi, sen suurempi kokonaismäärä tekee todellisesta määrästä 10 oppilasta suuremman!',
        { mode: 'word', trap: 'Todellisten määrien vertailu kahdesta ympyrädiagrammista' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, 'Tarkastele alla olevaa myynnin pylväsdiagrammia. Merkki A näyttää paljon korkeammalta kuin merkki B. Mikä tässä kaaviossa on HARHAANJOHTAVAA?',
        'Pystyakseli ei ala nollasta (se alkaa luvusta 90), mikä liioittelee eroa',
        ['Lukuarvoja ei ole merkitty', 'Pylväiden värit ovat liian kirkkaat', 'Vaaka-akselilla on liian vähän luokkia'],
        'Pystyakseli alkaa luvusta 90, jolloin 98 ja 92 (todellinen ero vain 6) näyttävät visuaalisesti nelinkertaisilta toisiinsa nähden!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Merkki A', 'Merkki B', 'Merkki C'], [98, 92, 95], 90, 100, 'Tyytyväisyys') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, 'Koulu haluaa verrata viiden luokan (6A–6E) hyväntekeväisyyskeräyksen kokonaissummia. Mikä kaavio sopii tähän parhaiten?',
        'Pylväsdiagrammi', ['Viivadiagrammi', 'Ympyrädiagrammi', 'Kuvadiagrammi (ei näytä tarkkoja summia)'],
        'Pylväsdiagrammi sopii parhaiten eri luokkien tarkkojen lukuarvojen vertailuun.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, 'Ilmatieteen laitos haluaa esittää vuoden keskilämpötilan muutostrendin tammikuusta joulukuuhun. Mikä kaavio sopii tähän parhaiten?',
        'Viivadiagrammi', ['Ympyrädiagrammi', 'Ryhmitelty pylväsdiagrammi', 'Kuvadiagrammi'],
        'Ajan myötä tapahtuvan nousun tai laskun kuvaamiseen viivadiagrammi on paras valinta.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'Isä haluaa nähdä yhdellä silmäyksellä, kuinka monta prosenttia vuokra, ruoka, liikenne ja säästöt vievät kuukausituloista. Mikä kaavio sopii tähän parhaiten?',
        'Ympyrädiagrammi', ['Viivadiagrammi', 'Kuvadiagrammi', 'Histogrammi'],
        'Ympyrädiagrammia käytetään erityisesti esittämään osien prosenttiosuuksia 100 %:n kokonaisuudesta.', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, 'Koulu haluaa verrata samassa kaaviossa poikien ja tyttöjen osallistumista kerhoihin luokilla 1–6. Mikä kaavio sopii tähän parhaiten?',
        'Ryhmitelty pylväsdiagrammi', ['Yksinkertainen viivadiagrammi', 'Ympyrädiagrammi', 'Yksinkertainen kuvadiagrammi'],
        'Ryhmitelty pylväsdiagrammi näyttää poikien ja tyttöjen tiedot rinnakkain jokaisella luokka-asteella, mikä helpottaa vertailua.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, 'Tarkastele alla olevaa pylväsdiagrammia, jonka pystyakseli alkaa luvusta 100. Kuinka monta kappaletta kaupan A ja kaupan B todellinen myynti eroaa toisistaan?',
        (v1 - v2) + ' kpl', [v1 + ' kpl', ((v1 - v2) * 3) + ' kpl', '100 kpl'],
        'Älä anna pylväiden korkeuseron hämätä! Lue todelliset arvot suoraan: ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' kpl.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['Myymälä A', 'Myymälä B', 'Kauppa C'], [v1, v2, v2 + 2], 100, 112, 'Myynti (kpl)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'Mainoksen kuvadiagrammissa ”oman yrityksen myyntiä” kuvaava auto on piirretty kaksi kertaa suuremmaksi kuin ”kilpailijan” auto, vaikka vieressä lukee vain ”1 auto = 100 kpl”. Mikä tässä piirtotavassa on ongelmana?',
        'Kuvakkeet ovat erikokoisia, mikä liioittelee yrityksen myyntiä pinta-alan kautta',
        ['100 autoa yhdelle kuvalle on liian suuri luku', 'Kuvakkeet pitäisi järjestää vaakasuoraan', 'Autokuva on liian monimutkainen'],
        'Kaikkien kuvadiagrammin kuvakkeiden on oltava täsmälleen samankokoisia, muuten lukija luulee suuremman kuvan tarkoittavan suurempaa määrää.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, 'Mainoksessa ympyrädiagrammi on kallistettu kolmiulotteiseksi (3D), ja oman tuotteen sektori on asetettu etualalle. Miten tämä johtaa katsojaa harhaan?',
        'Etualalla oleva sektori näyttää suuremmalta kuin sen todellinen osuus on',
        ['Prosenttien summaksi tulee yli 100 %', 'Keskuskulmaa ei voi enää mitata', 'Ei johda harhaan millään tavalla'],
        '3D-perspektiivi saa lähempänä olevan etualan sektorin näyttämään paksummalta ja suuremmalta, mitä mainoksissa käytetään usein markkinaosuuden liioitteluun.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'Viivadiagrammin vaaka-akselilla on tasavälein vuodet ”2015, 2020, 2021, 2022”. Mikä tässä merkintätavassa on vialla?',
        'Vaaka-akselin aikavälit ovat epätasaiset (alussa 5 vuotta, lopussa 1 vuosi), mikä vääristää kuvaajan jyrkkyyttä',
        ['Vuosia on liian vähän viivadiagrammiin', 'Vuodet pitäisi järjestää käänteisesti vuodesta 2022 alkaen', 'Täysin oikein, ei mitään ongelmaa'],
        'Viivadiagrammin vaaka-akselilla on oltava tasaiset aikavälit, muuten viivan jyrkkyys ei kuvaa muutoksen nopeutta oikein.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'Ryhmitellyssä pylväsdiagrammissa on sinisiä ja punaisia pylväitä, mutta kaaviossa ei ole selitettä eikä pystyakselin yksikköä. Mikä ongelma tästä syntyy?',
        'Ei voida tietää, mitä siniset ja punaiset pylväät esittävät tai mikä lukujen yksikkö on',
        ['Ei voida nähdä, kumpi pylväs on korkeampi', 'Pylväiden leveys on varmasti väärä', 'Laskinta ei voi käyttää'],
        'Täydellisessä kaaviossa on oltava otsikko, akselien nimet (yksiköineen) sekä selite (ryhmitellyissä kaavioissa).', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, 'Haluamme esittää viiden suuren nähtävyyden vuotuiset kävijämäärät (120 000–480 000 kävijää). Mikä on paras vaihtoehto?',
        'Pylväsdiagrammi, jossa yksi väli vastaa 50 000 tai 100 000 kävijää', ['Kuvadiagrammi, jossa yksi kuvake vastaa 1 kävijää', 'Pylväsdiagrammi, jossa yksi väli vastaa 10 kävijää', 'Ympyrädiagrammi ilman asteikkoa'],
        'Suurten lukujen esittämiseen tulee valita pylväsdiagrammi sopivalla asteikolla (esim. yksi väli vastaa 50 000 kävijää).', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'Pylväsdiagrammin pystyakselilla on tasavälein alhaalta ylös luvut ”0, 10, 20, 50, 100”. Mikä kaaviossa on vialla?',
        'Pystyakselin asteikkovälit eivät vastaa yhtä suurta lukuarvoa (epätasainen asteikko)',
        ['Pystyakseli ei saisi alkaa nollasta', 'Suurin luku ei saisi ylittää lukua 50', 'Vaaka-akselille ei ole merkitty nollaa'],
        'Kaavion pystyakselin jokaisen tasavälin on vastattava samaa määrää (esim. joka väli 20), muuten pylväiden pituussuhteet vääristyvät täysin.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, 'Tarkastele alla olevaa pylväsdiagrammia, jonka pystyakseli alkaa luvusta 80: merkin A (96 pistettä) pylväs on 4 KERTAA korkeampi kuin merkin B (84 pistettä) pylväs. Kuinka monta prosenttia enemmän pisteitä merkillä A todellisuudessa on? (Pyöristä kokonaislukuun)',
        'Noin 14 % (todellisuudessa vain 12 pistettä enemmän)', ['300 % (4-kertainen)', '400%', '12%'],
        'Visuaalinen ansa! Pylväät ovat 16 ja 4 ruutua (näyttää 4-kertaiselta), mutta todelliset arvot ovat 96 ja 84: ero on (96 − 84) ÷ 84 × 100% ≈ 14.3%!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Merkki A', 'Merkki B', 'Merkki C'], [96, 84, 88], 80, 100, 'Pisteet'), trap: 'Katkaistu pystyakseli: visuaalinen moninkerta vs. todellinen kasvu' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'Yrityksen tämän vuoden voitto on kaksinkertainen viime vuoteen verrattuna. Julisteessa tämän vuoden voittoa kuvaa neliönmuotoinen rahasäkki, jonka sivun pituus on kaksinkertainen viime vuoteen nähden. Moninkertaiseksi kasvu on pinta-alaltaan liioiteltu?',
        '4-kertainen', ['2-kertainen', '3-kertainen', '8-kertaiseksi'],
        'Kun sivun pituus kaksinkertaistetaan, pinta-ala kasvaa 2 × 2 = 4 -kertaiseksi! Koko kuvion suurentaminen kuvioiden määrän lisäämisen sijaan liioittelee kasvua rajusti.',
        { mode: 'mc', trap: 'Pituuden ja leveyden kaksinkertaistaminen nelinkertaistaa pinta-alan' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, 'Lehdessä on vierekkäin kauppojen A ja B myyntiviivadiagrammit: kaupan A pystyakselilla yksi väli on 10 kpl ja kaupan B pystyakselilla yksi väli on 100 kpl. Molempien kuvaajien viivat näyttävät yhtä jyrkiltä. Kumman kaupan myynti kasvaa nopeammin?',
        'Kauppa B kasvaa paljon nopeammin (yksi väli on 10-kertainen kauppaan A verrattuna)',
        ['Molemmat kaupat kasvavat täsmälleen yhtä nopeasti', 'Kauppa A kasvaa nopeammin', 'Ei voida verrata'],
        'Kaavioita verrattaessa on aina tarkistettava molempien pystyakselien asteikot! Samalla kaltevuudella kaupan B (100 kpl/väli) todellinen kasvu on 10-kertainen kauppaan A (10 kpl/väli) nähden!',
        { mode: 'mc', trap: 'Eri asteikolla olevien kaavioiden jyrkkyyksiä ei voi verrata suoraan' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, 'Uuden virvoitusjuoman mainoksessa väitetään: ”Jopa 80 % asukkaista pitää tätä merkkiä suosikkinaan!” Pienestä tekstistä selviää, että vain 5 ihmistä haastateltiin (joista 4 oli yrityksen omia työntekijöitä). Mikä vakava ongelma tutkimuksessa on?',
        'Otos on liian pieni ja valikoitunut, eikä se edusta koko väestöä',
        ['4 ÷ 5 ei ole 80%', 'Tulosta ei saisi esittää prosentteina', '6 ihmisen haastatteleminen olisi riittänyt'],
        'Vaikka 4/5 = 80% on laskennallisesti oikein, liian pieni otos (vain 5 henkilöä) ja omien työntekijöiden haastatteleminen tekevät otoksesta epäedustavan – tyypillinen harhaanjohtava tilasto!',
        { mode: 'mc', trap: 'Liian pienen ja vinoutuneen otoksen aiheuttama harha' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, 'Monivalintakyselyssä harrastusten tulokset olivat: lukeminen 60 %, liikunta 55 % ja musiikki 45 % (yhteensä 160 %). Miksi näistä tiedoista EI VOI piirtää ympyrädiagrammia?',
        'Koska monivalinnan vuoksi osien summa ylittää 100 %, ja ympyrädiagrammin sektorien summan on oltava tasan 100 %',
        ['Koska vaihtoehtoja on alle 4', 'Koska prosenttiluku ei voi olla suurempi kuin 50 %', 'Koska kaikki luvut pitäisi ensin jakaa kahdella'],
        'Ympyrädiagrammi sopii vain toisensa poissulkeville valinnoille, joiden summa on 100 %; monivalintatiedoissa tulee käyttää pylväsdiagrammia!',
        { mode: 'mc', trap: 'Monivalintatietoja (summa yli 100 %) ei voi esittää ympyrädiagrammina' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, 'Jos harhaanjohtava pylväsdiagrammi, jonka pystyakseli alkaa luvusta 50, halutaan korjata PUOLUEETTOMAKSI, mikä on suorin tapa?',
        'Aloitetaan pystyakseli nollasta ja käytetään tasaista asteikkoa',
        ['Väritetään kaikki pylväät samanvärisiksi', 'Vaihdetaan vaaka- ja pystyakselin paikkaa', 'Poistetaan pienimmän arvon pylväs'],
        'Pylväsdiagrammissa pylväiden pituuksien on vastattava arvojen suhteita: pystyakselin täytyy alkaa luvusta 0 ja asteikon välien olla tasaiset.',
        { mode: 'mc', trap: 'Katkaistun pystyakselin harhaanjohtavan diagrammin korjaaminen' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'Eräs valmennuskurssi mainostaa alla olevalla pylväsdiagrammilla: ”Tätä oppimateriaalia käyttämällä arvosanat kolminkertaistuivat!” Diagrammin todellisten lukujen mukaan (ennen 82 pistettä, nyt 88 pistettä) kerro, miksi mainos on harhaanjohtava ja kuinka monta pistettä tulos todellisuudessa nousi.',
        'Pystyakseli alkaa luvusta 80, mikä liioittelee korkeuseroa; todellinen nousu on vain 6 pistettä (noin 7.3%)',
        ['Pystyakselin asteikko on täysin oikein, ja tulos todella kolminkertaistui', 'Todellinen nousu on 24 pistettä', 'Vaaka-akselin aikaväli on virheellinen, ja tulos itse asiassa laski 6 pistettä'],
        'Pylvään korkeus kasvaa 2 ruudusta 8 ruutuun eli näyttää 4-kertaiselta, mutta kyse on luvusta 80 alkavasta optisesta harhasta; todellinen nousu on vain 88 − 82 = 6 pistettä (6 ÷ 82 ≈ 7.3%).',
        { mode: 'word', svg: H.SVG.misleadingBar(['Ennen käyttöä', 'Käytön jälkeen', 'Tavoite'], [82, 88, 90], 80, 92, 'Keskiarvo'), trap: 'Paljasta mainoksen liioittelu todellisilla luvuilla' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, 'Valitse seuraaville kolmelle tutkimukselle järjestyksessä sopivin tilastokaavio (pisteet vain täysin oikeasta yhdistelmästä): (A) koulumme valmistuneiden oppilaiden määrän kehitys viimeisen 10 vuoden aikana; (B) tämän vuoden 6.-luokkalaisten yläkouluun siirtymisen prosenttiosuudet alueittain; (C) neljän 6. luokan tyttöjen ja poikien lainaamien kirjojen määrä.',
        '(A) viivadiagrammi, (B) ympyrädiagrammi, (C) kaksoispylväsdiagrammi',
        ['(A) pylväsdiagrammi, (B) viivadiagrammi, (C) ympyrädiagrammi', '(A) ympyrädiagrammi, (B) pylväsdiagrammi, (C) viivadiagrammi', '(A) viivadiagrammi, (B) kaksoispylväsdiagrammi, (C) ympyrädiagrammi'],
        'Aikakehitys → viivadiagrammi; osuus kokonaisuudesta prosentteina → ympyrädiagrammi; tyttöjen ja poikien vertailu ryhmittäin → kaksoispylväsdiagrammi.',
        { mode: 'mc', trap: 'Kolmen päädiagrammin yhdistäminen (pisteet vain täysin oikeasta)' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
