(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['fi']=r.LM_MATH_BANKS_BY_LANG['fi']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (enint. 1 kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">P</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Jokainen ● tarkoittaa 1 ' + (legendTxt || 'henkilöä') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, 'Katso oheisen helmitaulun helmiä ja kirjoita niiden esittämä kolminumeroinen luku:',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        'Sadat ' + d[0] + ' helmeä, kymmenpaikalla ' + d[1] + ' helmeä, ykköspaikalla ' + d[2] + ' helmeä, yhteensä ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['sata', 'Kymmenet', 'Ykköset']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', 'kolmesataaviisi', 'kolmesataa viisi', 'kolmesataaviisikymmentä', 'kolmekymmentäviisi'],
        ['608', 'kuusisataakahdeksan', 'kuusisataa kahdeksan', 'kuusisataakahdeksankymmentä', 'kuusikymmentäkahdeksan'],
        ['409', 'neljäsataayhdeksän', 'neljäsataa yhdeksän', 'neljäsataayhdeksänkymmentä', 'neljäkymmentäyhdeksän'],
        ['702', 'seitsemänsataakaksi', 'seitsemänsataa kaksi', 'seitsemänsataakaksikymmentä', 'seitsemänkymmentäkaksi']
      ]);
      return H.mkQ(1, 'Kirjoita kolminumeroinen luku "' + pack[0] + '” sanoin:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Kymmenpaikalla on 0, joten luku luetaan "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['viisisataaseitsemän', '507', '570', '57', '5007'],
        ['kahdeksansataaneljäkymmentä', '840', '804', '84', '480'],
        ['yhdeksänsataakaksitoista', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, 'Kirjoita luku ” ' + pack[0] + '" numeroina:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Kirjoita sadat, kymmenet ja ykköset omille paikoilleen ja merkitse tyhjään paikkaan 0, jolloin saadaan ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Mikä neljästä luvusta ” ' + num + '” numero ” ' + a + '" on missä lukupaikassa?',
        'Satapaikka', ['Kymmenpaikka', 'Ykköspaikka', 'Tuhatpaikka'],
        'Oikealta lukien 3. paikka on satapaikka, ' + a + ' tarkoittaa lukua ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Mikä neljästä luvusta ” ' + num + '” numero ” ' + b + '" arvo on?',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' on kymmenien paikalla ja edustaa ' + b + ' kymmentä eli ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, ': siinä on ' + h + ' sataa, ' + t + ' kymmentä ja ' + u + ' ykköstä: mikä luku niistä muodostuu?',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, 'Vertaa lukuja ” ' + a + '” ja ” ' + b + '” – kumpi luku on suurempi?',
        String(b), [String(a), 'Yhtä suuret', 'Ei voida verrata'],
        'Satapaikalla on sama numero ' + h + ', verrataan kymmeniä: 5 > 4, joten ' + b + ' on suurempi.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'Täydennä lukujono säännön mukaan: ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □. Mikä luku tulee ruutuun □?',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        'Lisää joka kerta 50: ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'Laske alaspäin säännön mukaan: ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □. Mikä luku tulee ruutuun □?',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        'Vähennä joka kerta 100, jolloin satapaikka pienenee yhdellä ja saadaan ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, 'Paljonko on 10 kertaa "100" yhteensä?',
        '1 000', ['100', '110', '10 000'],
        '10 sataa on tasan tuhat (1 000).', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, 'Mikä seuraavista kolminumeroisista luvuista on "parillinen luku"?',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        'Katso ykköspaikan numeroa: parillisessa luvussa ykköspaikalla on 0, 2, 4, 6 tai 8, joten vain ' + even + ' sopii.', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, 'Mitkä ovat "suurin kolminumeroinen luku" ja "pienin kolminumeroinen luku"?',
        '999 ja 100', ['999 ja 101', '998 ja 100', '1000 ja 100'],
        'Pienin kolminumeroinen luku on 100 ja suurin kolminumeroinen luku on 999.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, 'Käytä numerokortteja "0, 4, 7" kutakin kerran ja muodosta 【pienin kolminumeroinen luku】. Mikä on vastaus? (Varo: satapaikalle ei voi laittaa numeroa 0!)',
        '407', ['047', '470', '704'],
        'Satapaikalla ei voi olla 0, joten sinne laitetaan pienin muu numero 4 ja kymmenpaikalle heti 0. Saadaan 407!',
        { mode: 'fill', trap: 'Pienimmän kolminumeroisen luvun satapaikalla ei voi olla 0' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, 'Käytä numerokortteja "2, 5, 8" kutakin kerran ja muodosta 【suurin pariton kolminumeroinen luku】. Mikä on vastaus?',
        '825', ['852', '582', '285'],
        'Parittoman luvun ykköspaikalle täytyy laittaa pariton numero 5. Jäljelle jäävät 8 ja 2 laitetaan suuremmille paikoille suurimmasta pienimpään, jolloin saadaan 825 (852 on parillinen eikä kelpaa!).',
        { mode: 'fill', trap: 'Suurimman parittoman luvun ykköspaikan on oltava pariton' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, 'Aloita luvusta "' + start + '" ja laske alaspäin vähentäen 1 kerrallaan 4 kertaa. Mihin lukuun päädyt?',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Sadan ylittävässä vähennyslaskussa kymmenpaikka menee helposti väärin' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, 'Helmitaulussa on kolme tankoa: sadat, kymmenet ja ykköset. Kun laitat kaikki 【4 helmeä】 tangoille, mikä on pienin kolminumeroinen luku, jonka voit muodostaa?',
        '103', ['400', '130', '004'],
        'Kolminumeroisessa luvussa satatangossa täytyy olla vähintään 1 helmi, ja loput 3 helmeä laitetaan ykköstankoon, jotta luku on pienin mahdollinen: 103!',
        { mode: 'fill', trap: 'Helmitaulun pienimmässä kolminumeroisessa luvussa satatangossa on oltava 1 helmi' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Järjestä luvut "508, 580, 805, 850" 【suurimmasta pienimpään】 (kaikkien on oltava oikein):',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        'Huomaa tehtävän pyyntö järjestää "suurimmasta pienimpään": 850 > 805 > 580 > 508.',
        { mode: 'mc', trap: 'Järjestys suurimmasta pienimpään, älä järjestä pienimmästä suurimpaan' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, 'Laske kaikki ruudut kohteen ” ' + num + '" on 【yhteensä】 kuinka monta kymmentä ("10")? (Muista muuttaa myös sadat kymmeniksi!)',
        tens + ' kpl', [(tens % 10) + ' kpl', Math.floor(tens / 10) + ' kpl', num + ' kpl'],
        'Jokaisessa sadassa (100) on 10 kymmentä, joten luvussa ' + num + ' on yhteensä ' + tens + ' kymmentä (älä katso vain kymmenpaikan numeroa ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: 'Katsottu vain kymmenpaikkaa ja unohdettu satojen sisältämät kymmenet' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(Sanallinen tehtävä) Askartelupaperia myydään 50 arkin pakkauksissa. Opettaja tarvitsee 320 arkkia jaettavaksi oppilaille. Kuinka monta pakkausta hänen on vähintään ostettava? Kuinka monta arkkia jää yli?',
        'Vähintään 7 pakkausta, yli jää 30 arkkia', ['Vähintään 6 pakkausta, yli jää 20 arkkia', 'Vähintään 7 pakkausta, yli jää 20 arkkia', 'Vähintään 8 pakkausta, yli jää 80 arkkia'],
        '6 pakkausta on vain 300 arkkia, mikä ei riitä; 7 pakkausta on 350 arkkia, mikä riittää, ja yli jää 350 - 320 = 30 arkkia!',
        { mode: 'mc', trap: 'Täysinä pakkauksina ostettaessa vajaan määrän vuoksi täytyy ostaa 1 pakkaus lisää' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(Pohdintatehtävä) Arvaa kolminumeroinen luku: ① se on parillinen; ② satapaikan numero on suurin yksinumeroinen luku; ③ kymmenpaikan numero on 2 suurempi kuin ykköspaikan numero; ④ numeroiden summa on 15. Mikä tämä kolminumeroinen luku on?',
        '942', ['924', '951', '960'],
        'Satapaikalla on 9, joten kymmenet + ykköset = 15 - 9 = 6. Koska kymmenet ovat 2 suuremmat kuin ykköset, kymmenpaikalla on 4 ja ykköspaikalla 2 (parillinen). Vastaus on 942!',
        { mode: 'mc', trap: 'Moniehtoisten lukupaikkojen päättely' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        'Laske yhteen ykkösistä alkaen allekkain ja muista muistinumero: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        'Kun ykköset täyttävät 10, siirretään 1 kymmeniin, ja kun kymmenet täyttävät 10, siirretään 1 satoihin; saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        'Vähennä allekkain lukupaikat kohdakkain lainaten: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' = (Muista kohdistaa ykköset ykkösten alle!)',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        'Ykköset ykkösten alle, kymmenet kymmenten alle: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' sataa plus ' + (b / 100) + ' sataa = ' + ((a + b) / 100) + ' sataa = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'Tiedetään, että ' + a + ' + ' + b + ' = ' + sum + ', paljonko ' + sum + ' − ' + b + ' on?',
        String(a), [String(b), String(sum), String(a + 10)],
        'Yhteen- ja vähennyslasku ovat toistensa käänteistoimituksia: summasta kun vähennetään toinen yhteenlaskettava, saadaan toinen yhteenlaskettava ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'Leikkiauto maksaa ' + p1 + ' euroa ja rakennuspalikkapakkaus maksaa ' + p2 + ' euroa. Kuinka monta euroa nämä kaksi lelua maksavat yhteensä?',
        tot + ' €', [Math.abs(p1 - p2) + ' €', (tot - 10) + ' €', (tot + 100) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euroa.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, 'Kirjahyllyn ylähyllyllä on ' + a + ' satukirjaa ja alahyllyllä on ' + b + ' kirjaa. Kuinka monta kirjaa ylähyllyllä on enemmän kuin alahyllyllä?',
        diff + ' kirjaa', [(a + b) + ' kirjaa', (diff + 10) + ' kirjaa', (diff - 10) + ' kirjaa'],
        a + ' − ' + b + ' = ' + diff + ' kirjaa.', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'Täydennä: □ + ' + a + ' = ' + b + ', mikä luku kuuluu ruutuun □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        'Ykköset ja kymmenet menevät peräkkäin yli kymmenen ja siirtyvät muistinumerona, jolloin saadaan tasan 500.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Sadat vähennetään nollaksi, joten nollaa ei tarvitse kirjoittaa; vastaus on kaksinumeroinen luku ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, 'Laske: ' + h + ' − ' + b + ' = (Varo: kymmenpaikalla on 0, joten lainaa 1 sadoista ja kymmenistä tulee 9!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' : ykköset eivät riitä vähentämiseen; kun sadoista lainataan 1, kymmenistä tulee 9 ja ykkösistä 10: ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Tasasadasta lainattaessa unohdettu, että kymmenpaikka muuttuu luvuksi 9' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, 'Laske: ' + a + ' − ' + b + ' = (Varo lainaamista kymmenpaikan 0:n yli!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        'Ykköset eivät riitä, joten lainataan 1 kymmenistä (kymmenpaikan 0 lainaa vielä 1 sadoista ja muuttuu luvuksi 9): ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Lainaaminen keskellä olevan nollan yli' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' on säästänyt ' + a + ' euroa, verrattuna ' + p[1] + ' verrattuna "enemmän": ' + diff + ' euroa. ' + p[1] + ' on säästänyt kuinka monta euroa?',
        b + ' €', [(a + diff) + ' €', (b + 10) + ' €', (b - 10) + ' €'],
        p[0] + ' säästi enemmän, joten ' + p[1] + ' säästi vähemmän; käytetään vähennyslaskua: ' + a + ' − ' + diff + ' = ' + b + ' euroa (älä laske yhteen pelkän sanan "enemmän" takia!).',
        { mode: 'fill', trap: 'Käänteinen vertailu: "enemmän" vaatii vähennyslaskun' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, 'Poikia on ' + a + ' oppilasta, ja heitä on "vähemmän" kuin tyttöjä: ' + diff + ' oppilasta vähemmän. Kuinka monta tyttöä on?',
        b + ' henkeä', [(a - diff) + ' henkeä', (b - 10) + ' henkeä', (a + b) + ' henkeä'],
        'Poikia on vähemmän, eli tyttöjä on enemmän; käytetään yhteenlaskua: ' + a + ' + ' + diff + ' = ' + b + ' oppilasta (älä vähennä pelkän sanan "vähemmän" takia!).',
        { mode: 'fill', trap: 'Käänteinen vertailu: "vähemmän" vaatii yhteenlaskun' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, 'Täydennä: ' + a + ' − □ = ' + b + ', mikä luku kuuluu ruutuun □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'Vähentäjä = vähenevä - erotus = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Tuntematon vähentäjä laskettiin virheellisesti yhteenlaskulla' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'Kaupassa on ' + apples + ' omenaa, ' + oranges + ' appelsiinia ja ' + chocs + ' rasiaa suklaata. Kuinka monta 【hedelmää】 kaupassa on yhteensä?',
        tot + ' kpl', [(tot + chocs) + ' kpl', (apples + chocs) + ' kpl', (oranges + chocs) + ' kpl'],
        'Suklaa ei ole hedelmä (ylimääräinen tieto), joten hedelmiä on yhteensä = ' + apples + ' + ' + oranges + ' = ' + tot + ' kappaletta!',
        { mode: 'fill', trap: 'Ylimääräinen häiritsevä tieto (suklaa ei ole hedelmä)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(Lauseketehtävä) Isällä oli mukanaan 500 euroa. Hän osti parin lenkkareita hintaan ' + p1 + ' euroa ja repun hintaan ' + p2 + ' euroa. Kuinka paljon vaihtorahaa hänen pitäisi saada takaisin?',
        change + ' €', [tot + ' €', (500 - p1) + ' €', (change + 10) + ' €'],
        'Lauseke: 500 - ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' euroa.',
        { mode: 'word', trap: 'Kaksivaiheinen ostos ja peräkkäinen vähennyslasku vaihtorahasta' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(Pohdintatehtävä) Leo laski tehtävää "' + a + ' + ' + b + '", kun hän vahingossa katsoi luvun ' + b + ' kymmenpaikan numeron "5" numeroksi "8". Kuinka paljon suurempi hänen saamansa väärä tulos oli kuin oikea vastaus?',
        '30', ['3', '300', '80'],
        'Kymmenpaikalla nähtiin 8 - 5 = 3 kymmentä liikaa, joten tulos on 30 liian suuri!',
        { mode: 'mc', trap: 'Kymmenpaikan väärin lukeminen aiheuttaa kymmenien, ei ykkösten eron' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + ', ja lisätään ' + c + ' saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Vähennä vasemmalta oikealle: ' + a + ' − ' + b + ' = ' + (a - b) + ', ja vähennä sitten ' + c + ' saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        'Vasemmalta oikealle: ' + a + ' + ' + b + ' = ' + (a + b) + ', ja vähennä sitten ' + c + ' saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        'Vasemmalta oikealle: ' + a + ' − ' + b + ' = ' + (a - b) + ', ja lisätään ' + c + ' saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'Bussissa oli aluksi ' + start + ' matkustajaa. Pysäkillä jäi pois ' + off + ' matkustajaa ja kyytiin nousi ' + on + ' matkustajaa. Kuinka monta matkustajaa bussissa on nyt?',
        ans + ' lasta', [(start - off - on > 0 ? start - off - on : start) + ' lasta', (start + off + on) + ' lasta', (ans + 2) + ' lasta'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' oppilasta.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'Näppärä laskutapa: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'Täydennä ensin tasakymmeneen: ' + a + ' + ' + c + ' = 100, ja lisätään ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, 'Kirjastossa oli aluksi lasten satukirjoja ' + orig + ' kirjaa. Aamupäivällä lainattiin ' + out + ' kirjaa, ja iltapäivällä oppilaat palauttivat ' + ret + ' kirjaa. Kuinka monta kirjaa on nyt yhteensä?',
        ans + ' kirjaa', [(orig - out - ret) + ' kirjaa', (orig + out + ret) + ' kirjaa', (ans + 10) + ' kirjaa'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' kirjaa.', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'Äidillä oli mukana 300 euroa. Hän käytti vihanneksiin ' + p1 + ' euroa ja hedelmiin ' + p2 + ' euroa. Kuinka monta euroa jäi jäljelle?',
        ans + ' €', [(p1 + p2) + ' €', (tot - p1 + p2) + ' €', (ans + 10) + ' €'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' euroa.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, '2A-luokalla on ' + c1 + ' oppilasta, 2B-luokalla on ' + c2 + ' oppilasta ja 2C-luokalla on ' + c3 + ' oppilasta. Kuinka monta oppilasta näillä kolmella 2. luokalla on yhteensä?',
        ans + ' henkeä', [(c1 + c2) + ' henkeä', (ans + 10) + ' henkeä', (ans - 10) + ' henkeä'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' oppilasta.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, 'Mikä on oikea laskujärjestys laskettaessa "120 - 40 + 30"?',
        'Vasemmalta oikealle: ensin 120 - 40 = 80, sitten 80 + 30 = 110',
        ['Ensin 40 + 30 = 70, sitten 120 - 70 = 50', 'Ensin 120 + 30 = 150, sitten 40:n vähentäminen on muutettava 70:n vähentämiseksi', 'Lasketaan ensin lopusta se, mikä on helpompaa'],
        'Yhteen- ja vähennyslaskut ilman sulkuja lasketaan aina vasemmalta oikealle! Jos laskee ensin lopusta 40 + 30, saa väärän vastauksen 50.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, 'Kukkakaupassa oli aluksi 400 ruusua. Aamupäivällä myytiin ' + sold + ' ruusua, ja keskipäivällä tuotiin ' + restock + ' uutta ruusua. Kuinka monta ruusua kukkakaupassa on nyt?',
        ans + ' kynää', [(start - sold) + ' kynää', (start + sold - restock) + ' kynää', (ans + 10) + ' kynää'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' kpl.', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Pöydällä on ' + a + ' euroa, ' + p[1] + ' Pöydällä on ' + b + ' euroa. He ostavat yhdessä ' + price + ' euroa maksavan syntymäpäivälahjan. Kuinka monta euroa heille jää?',
        ans + ' €', [(a + b) + ' €', (a + b + price) + ' €', (ans + 10) + ' €'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' euroa.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, 'Laske: ' + a + ' − ' + b + ' + ' + c + ' = (Yleinen ansa: älä laske ensin ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        'Laske vasemmalta oikealle: ' + a + ' − ' + b + ' = ' + (a - b) + ', ja lisätään ' + c + ' saadaan ' + ans + ' (laskettiin virheellisesti ensin yhteen ' + b + '+' + c + ' , jolloin saatiin väärä tulos ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'Laskussa a - b + c yhdistetään virheellisesti ensin b + c' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, 'Laske: ' + a + ' − ' + b + ' + ' + c + ' = (Vihje: voit siirtää "+ ' + c + '" etumerkkeineen eteen ja laskea sen ensin!)',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        'Siirto etumerkin kanssa: ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Järjestyksen muuttaminen siirtämällä etumerkin kanssa' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'Pysäkillä bussista jäi pois ' + off + ' matkustajaa ja kyytiin nousi ' + on + ' matkustajaa. Nyt bussissa on yhteensä ' + now + ' matkustajaa. Kuinka monta matkustajaa bussissa oli aluksi?',
        orig + ' lasta', [(now - off + on) + ' lasta', (now + off + on) + ' lasta', (orig + 2) + ' lasta'],
        'Laske takaperin: vähennä kyytiin nousseet ja lisää pois jääneet: ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' lasta!',
        { mode: 'fill', trap: 'Alkuperäisen määrän laskeminen takaperin käänteisin etumerkein' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'Näppärä laskutapa: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        'Kahden luvun peräkkäinen vähentäminen = lukujen summan vähentäminen: 500 - (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: 'Peräkkäisen vähennyslaskun pyöristäminen vs. a - b + c' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'Laatikossa B on ' + b + ' kuulaa. Laatikossa A on ' + d1 + ' kuulaa enemmän kuin laatikossa B, ja laatikossa C on ' + d2 + ' kuulaa vähemmän kuin laatikossa A. Kuinka monta kuulaa laatikossa C on?',
        c + ' pistettä', [(b - d2) + ' pistettä', (b + d1 + d2) + ' pistettä', a + ' pistettä'],
        'Ensin laatikko A = ' + b + ' + ' + d1 + ' = ' + a + ' kuulaa; sitten laatikko C = ' + a + ' − ' + d2 + ' = ' + c + ' pistettä.',
        { mode: 'fill', trap: 'Kaksivaiheinen vertailu: huomioi vertailukohde' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, 'Laske: 400 - ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', ja vähennä sitten ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Peräkkäinen vähennyslasku tasasadasta lainaten' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(Sanallinen tehtävä) 1. luokalla on ' + a + ' oppilasta, 2. luokalla on ' + b + ' oppilasta ja 3. luokalla on ' + c + ' oppilasta. Kuinka monta oppilasta 1. ja 2. luokalla on yhteensä enemmän kuin 3. luokalla?',
        diff + ' henkeä', [(a + b) + ' henkeä', (a + b + c) + ' henkeä', (diff + 10) + ' henkeä'],
        'Lauseke: ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' oppilasta.',
        { mode: 'word', trap: 'Kahden ryhmän summan ja kolmannen ryhmän erotus' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(Pohdintatehtävä) Korissa A oli aluksi enemmän omenoita kuin korissa B. Äiti otti korista A ' + move + ' omenaa ja laittoi ne koriin B, minkä jälkeen koreissa oli yhtä monta omenaa. Kuinka monta omenaa korissa A oli aluksi enemmän kuin korissa B?',
        diff + ' kpl', [move + ' kpl', (move + 10) + ' kpl', (move * 4) + ' kpl'],
        'Kori A väheni ' + move + ' omenalla ja kori B kasvoi ' + move + ' omenalla, joten ero pieneni ' + move + ' + ' + move + ' = ' + diff + ' omenalla. Aluksi eroa oli siis ' + diff + ' kappaletta!',
        { mode: 'mc', trap: 'Tasaamisessa alkuperäinen ero on 2 kertaa siirretty määrä' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, 'Kirjoita yhteenlasku "' + expr + '" kertolaskuna ja laske tulos:',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        'Pöydällä on ' + times + ' kertaa ' + n + ' yhteenlaskettuna merkitään ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, 'Täydennä: □ × ' + a + ' = ' + prod + ', mikä luku kuuluu ruutuun □?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        'Luvun ' + a + ' kertotaulu: ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, 'Mikä seuraavista laskuista antaa saman vastauksen kuin "' + a + ' × ' + b + '"?',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'Kertolaskun vaihdannaisuus: tekijöiden järjestyksen vaihtaminen ei muuta tuloa (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Laske: ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0 kertaa ' + a + ' yhteenlaskettuna on 0. Mikä tahansa luku kerrottuna nollalla on 0.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Laske: 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        'Yksi ' + a + ' on ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'Jokaisessa rasiassa on ' + per + ' leivosta. Äiti osti ' + boxes + ' rasiaa. Kuinka monta leivosta on yhteensä?',
        tot + ' kpl', [(per + boxes) + ' kpl', (tot + per) + ' kpl', (tot - boxes) + ' kpl'],
        per + ' × ' + boxes + ' = ' + tot + ' omenaa.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'muurahaista (jokaisella 6 jalkaa)' : 'koiraa (jokaisella 4 jalkaa)';
      return H.mkQ(1, 'Nurmikolla on ' + n + ' kpl ' + ani + '. Kuinka monta jalkaa niillä on yhteensä?',
        (legs * n) + ' sivua', [(legs + n) + ' sivua', (legs * (n + 1)) + ' sivua', (legs * (n - 1)) + ' sivua'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' jalkaa.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' viikkoa: kuinka monta päivää niissä on yhteensä?',
        days + ' päivää', [(weeks * 5) + ' päivää', (weeks + 7) + ' päivää', (days + 7) + ' päivää'],
        '1 viikko = 7 päivää, ' + weeks + ' × 7 = ' + days + ' päivää.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Yhteen tarravihkoon mahtuu 10 tarraa. ' + n + ' tarravihkoa: kuinka monta tarraa niihin mahtuu yhteensä?',
        (n * 10) + ' kpl', [(n + 10) + ' kpl', (n * 5) + ' kpl', (n * 10 + 10) + ' kpl'],
        '10 × ' + n + ' = ' + (n * 10) + ' kpl.', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, 'Punaisia helmiä on ' + base + ' kappaletta, ja sinisiä helmiä on ' + k + ' kertaa niin paljon kuin punaisia. Kuinka monta sinistä helmeä on?',
        ans + ' pistettä', [(base + k) + ' pistettä', (ans + base) + ' pistettä', (ans - k) + ' pistettä'],
        base + ' × ' + k + ' = ' + ans + ' pistettä.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, 'Aamunavauksessa oppilaat asettuivat ' + r + ' riviin, ja jokaisessa rivissä on ' + c + ' oppilasta. Kuinka monta oppilasta on yhteensä?',
        tot + ' henkeä', [(r + c) + ' henkeä', (tot + r) + ' henkeä', (tot - c) + ' henkeä'],
        c + ' × ' + r + ' = ' + tot + ' oppilasta.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + '" on yhtä suuri kuin "' + a + ' × □". Mikä luku kuuluu ruutuun □?',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' kertaa ' + a + ' ja vielä yksi ' + a + ' on yhteensä ' + (b + 1) + ' kertaa ' + a + ', eli ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: 'Kertolaskun merkitys: yhden lisääminen kasvattaa kertojaa yhdellä' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, 'Vertaa laskuja "0 × ' + n + '" ja "0 + ' + n + '". Kumman tulos on suurempi?',
        '0 + ' + n + ' on suurempi', ['0 × ' + n + ' on suurempi', 'Molemmat ovat yhtä suuret', 'Molemmat ovat 0'],
        '0 × ' + n + ' = 0, mutta 0 + ' + n + ' = ' + n + ', joten 0 + ' + n + ' on suurempi!',
        { mode: 'mc', trap: 'Nollalla kerrottaessa tulos on 0, nollan lisääminen ei muuta lukua' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' ja ' + friends + ' ystävää ostivat kukin ' + each + ' kalapullaa. Kuinka monta kalapullaa he ostivat yhteensä?',
        tot + ' pistettä', [(friends * each) + ' pistettä', (each + friends) + ' pistettä', (tot + each) + ' pistettä'],
        'Henkilöitä yhteensä = ' + name + ' (1 henkilö) + ' + friends + ' ystävää = ' + people + ' henkilöä! Yhteensä ostettiin ' + each + ' × ' + people + ' = ' + tot + ' pistettä.',
        { mode: 'fill', trap: 'Päähenkilö ja N ystävää (päähenkilö unohtuu helposti)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'Kenkäkaapissa on ' + pairs + ' paria lenkkareita. Kuinka monta yksittäistä lenkkaria kaapissa on yhteensä?',
        tot + ' kpl', [pairs + ' kpl', (pairs + 2) + ' kpl', (pairs * 4) + ' kpl'],
        '1 pari = 2 kenkää, ' + pairs + ' paria = 2 × ' + pairs + ' = ' + tot + ' kpl!',
        { mode: 'fill', trap: 'Piilomäärä (1 pari = 2 kappaletta)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'Yksi kynä maksaa ' + p + ' euroa. Leo osti ' + q + ' kynää ja maksoi 60 eurolla. Kuinka monta euroa hän sai takaisin?',
        change + ' €', [(p * q) + ' €', (paid - p) + ' €', (change + p) + ' €'],
        'Kokonaishinta = ' + p + ' × ' + q + ' = ' + (p * q) + ' euroa; takaisin = 60 - ' + (p * q) + ' = ' + change + ' euroa (älä vastaa suoraan kokonaishintaa!).',
        { mode: 'fill', trap: 'Vaihtorahan vähentämisen unohtaminen kertolaskun jälkeen' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'Yksi pulla maksaa ' + p + ' euroa. Isä osti "puoli tusinaa" pullia. Kuinka monta euroa hänen pitää maksaa yhteensä?',
        tot + ' €', [(p * 12) + ' €', (p * 5) + ' €', (p + 6) + ' €'],
        'Puoli tusinaa = 6 kappaletta, maksettava yhteensä ' + p + ' × 6 = ' + tot + ' euroa.',
        { mode: 'fill', trap: 'Piilomäärä (puoli tusinaa = 6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(Pohdintatehtävä) Koulun portin edustalla suoran tien varrelle on istutettu ' + trees + ' puuta, ja vierekkäisten puiden väli on ' + gap + ' m. Kuinka pitkä matka on 1. puusta viimeiseen ( ' + trees + ' . puuhun) metreissä? (Laske välit tarkasti!)',
        dist + ' m', [(trees * gap) + ' m', ((trees + 1) * gap) + ' m', (trees + gap) + ' m'],
        trees + ' puun välissä on vain (' + trees + ' − 1) = ' + (trees - 1) + ' väliä! Etäisyys = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' m (älä kerro suoraan luvulla ' + trees + '!)。',
        { mode: 'word', trap: 'Puiden välien määrä = puiden määrä miinus 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 ja 3 × 4', '2 × 5 ja 3 × 4', '2 × 6 ja 3 × 5', '2 × 7 ja 3 × 4'],
        [18, '2 × 9 ja 3 × 6', '2 × 8 ja 3 × 6', '2 × 9 ja 4 × 5', '3 × 5 ja 2 × 9'],
        [24, '3 × 8 ja 4 × 6', '3 × 7 ja 4 × 6', '3 × 8 ja 4 × 5', '4 × 7 ja 3 × 8']
      ]);
      return H.mkQ(3, '(Pohdintatehtävä) Kumman kertolaskuparin molempien laskujen tulo on tasan "' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' antavat molemmat tulokseksi ' + pack[0] + '。',
        { mode: 'mc', trap: 'Eri kertotaulujen samat tulot' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        'Mieti kertotaulua: ' + d + ' × ' + q + ' = ' + n + ', joten osamäärä on ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Hajota luku ' + n + ' karkkia jaetaan tasan ' + d + ' lapselle. Kuinka monta karkkia kukin saa?',
        q + ' pistettä', [(q + 1) + ' pistettä', (n - d) + ' pistettä', (q - 1) + ' pistettä'],
        n + ' ÷ ' + d + ' = ' + q + ' pistettä.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'Pöydällä on ' + tot + ' omenaa pakataan pusseihin niin, että jokaiseen tulee ' + per + ' omenaa. Kuinka monta pussia tulee?',
        bags + ' pussia', [per + ' pussia', (bags + 1) + ' pussia', (tot - per) + ' pussia'],
        tot + ' ÷ ' + per + ' = ' + bags + ' pussia.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'Mikä jakolasku voidaan kirjoittaa kertolaskun "' + a + ' × ' + b + ' = ' + prod + '" perusteella?',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        'Tulo jaettuna toisella tekijällä on toinen tekijä: ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'Jakolaskussa "' + n + ' ÷ ' + d + ' = ' + q + '", mitkä ovat jakaja ja osamäärä?',
        'Jakaja on ' + d + ', ja osamäärä on ' + q,
        ['Jakaja on ' + n + ', ja osamäärä on ' + d, 'Jakaja on ' + q + ', ja osamäärä on ' + d, 'Jakaja on ' + d + ', ja osamäärä on ' + n],
        n + ' on jaettava, ' + d + ' on jakaja ja ' + q + ' on osamäärä.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Laske: ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        'Hajota luku ' + a + ' esinettä jaetaan tasan ' + a + ' henkilölle, niin jokainen saa 1 esineen!', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Laske: ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        'Mikä tahansa luku jaettuna luvulla 1 on luku itse: ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Laske: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        'Tyhjällä lautasella on 0 karkkia. Jos ne jaetaan ' + d + ' lapselle, jokainen saa 0 karkkia.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, 'Jos ostat ' + q + ' samanlaista kuulakärkikynää ja maksat niistä yhteensä ' + tot + ' euroa, kuinka paljon yksi kuulakärkikynä maksaa?',
        p + ' €', [(p + 1) + ' €', (tot - q) + ' €', (p - 1) + ' €'],
        tot + ' ÷ ' + q + ' = ' + p + ' euroa.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'Luvusta ' + n + ' vähennetään peräkkäin luku ' + d + '. Kuinka monta kertaa se on vähennettävä, jotta tulos on tasan 0?',
        q + ' kertaa', [d + ' kertaa', (q + 1) + ' kertaa', (n - d) + ' kertaa'],
        'Jakolasku on lyhennetty tapa tehdä peräkkäistä vähennyslaskua: ' + n + ' ÷ ' + d + ' = ' + q + ' kertaa.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'Korissa on ' + a + ' appelsiinia ja ' + b + ' omenaa. Kuinka moninkertainen appelsiinien määrä on omenoiden määrään verrattuna?',
        k + ' -kertainen', [(a - b) + ' -kertainen', (k + 1) + ' -kertainen', b + ' -kertainen'],
        a + ' ÷ ' + b + ' = ' + k + ' -kertainen.', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' päivää on kuinka monta viikkoa?',
        w + ' viikkoa', [(w + 1) + ' viikkoa', (days - 7) + ' viikkoa', (w - 1) + ' viikkoa'],
        days + ' ÷ 7 = ' + w + ' viikkoa.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'Täydennä: □ ÷ ' + a + ' = ' + b + '. Mikä luku kuuluu ruutuun □? (Varo käyttämästä jakolaskua!)',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'Jaettava = jakaja × osamäärä = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Jaettavan laskeminen kertolaskulla' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, 'Täydennä: ' + a + ' ÷ □ = ' + b + ', mikä luku kuuluu ruutuun □?',
        String(x), [String(a - b), String(x + 1), String(b)],
        'Jakaja = jaettava ÷ osamäärä = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Virheellinen vähennys- tai kertolasku tuntematonta jakajaa etsittäessä' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' ja ' + friends + ' ystävää jakavat tasan ' + tot + ' tarraa. Kuinka monta tarraa kukin saa?',
        each + ' kpl', [Math.round(tot / friends) + ' kpl', (each + 1) + ' kpl', (tot - friends) + ' kpl'],
        'Yhteensä on ' + name + ' (1 henkilö) + ' + friends + ' ystävää = ' + people + ' henkilöä! Kukin saa ' + tot + ' ÷ ' + people + ' = ' + each + ' kpl.',
        { mode: 'fill', trap: 'Päähenkilö ja N ystävää jakavat tasan (jakaja on N + 1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, 'Satukirjoja on ' + a + ' kappaletta. Satukirjoja on ' + k + ' -kertainen määrä sarjakuvakirjoihin verrattuna. Kuinka monta sarjakuvakirjaa on?',
        b + ' kirjaa', [(a - k) + ' kirjaa', (a + k) + ' kirjaa', (b + 1) + ' kirjaa'],
        'Satukirjoja on enemmän ja sarjakuvakirjoja vähemmän, joten sarjakuvakirjojen määrä lasketaan jakolaskulla: ' + a + ' ÷ ' + k + ' = ' + b + ' kappaletta (sana "kertainen" ei tarkoita tässä kertolaskua!).',
        { mode: 'fill', trap: 'Virheellinen kertolasku käänteisessä monikertatehtävässä' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, 'Mikä seuraavista laskuista on määritelty ja sen tulos on 0?',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        '0 voi olla jaettava (0 ÷ 6 = 0), mutta 0 ei koskaan voi olla jakaja (6 ÷ 0 ei ole määritelty)!',
        { mode: 'mc', trap: 'Nollalla ei voi jakaa' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, 'Jos ' + len + ' senttimetriä pitkä nauha taitetaan kahtia kerran ja sitten vielä kerran (yhteensä kaksi taittoa), kuinka monta senttimetriä pitkä jokainen osa on leikkaamisen jälkeen?',
        ans + ' senttimetriä', [(len / 2) + ' senttimetriä', (len - 2) + ' senttimetriä', (ans + 2) + ' senttimetriä'],
        '1 taitto tekee 2 osaa, 2 taittoa tekee 2 × 2 = 4 osaa! Kunkin osan pituus on ' + len + ' ÷ 4 = ' + ans + ' senttimetriä (ei jaeta kahdella!).',
        { mode: 'fill', trap: 'Kaksi taittoa jakaa nauhan 4 osaan, ei 2 osaan' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(Sanallinen tehtävä) Opettajalla on ' + a + ' punaista omenaa ja ' + b + ' vihreää omenaa. Hän jakaa kaikki omenat tasan ' + d + ' lautaselle. Kuinka monta omenaa kullekin lautaselle tulee?',
        each + ' kpl', [tot + ' kpl', (each + 1) + ' kpl', (each - 1) + ' kpl'],
        'Yhteensä = ' + a + ' + ' + b + ' = ' + tot + ' omenaa; kullekin lautaselle = ' + tot + ' ÷ ' + d + ' = ' + each + ' omenaa.',
        { mode: 'word', trap: 'Kaksivaiheinen tehtävä: ensin yhteenlasku, sitten tasajako' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(Pohdintatehtävä) Jos ' + tot + ' senttimetriä pitkä puurima sahataan tasaisesti " ' + cuts + ' kertaa", kuinka monta senttimetriä pitkä jokainen pieni osa on? (Varoitus: jos sahaat ' + cuts + ' kertaa, kuinka monta osaa tulee?)',
        each + ' senttimetriä', [Math.round(tot / cuts) + ' senttimetriä', (each + 1) + ' senttimetriä', (tot - cuts) + ' senttimetriä'],
        'Kun sahaat ' + cuts + ' kertaa, rima jakautuu ' + cuts + ' + 1 = ' + segs + ' osaan! Kunkin osan pituus on ' + tot + ' ÷ ' + segs + ' = ' + each + ' senttimetriä (älä jaa suoraan luvulla ' + cuts + '!)。',
        { mode: 'word', trap: 'Osien määrä = sahauskertojen määrä + 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' = (kirjoita osamäärä ja jakojäännös)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', jakojäännös ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'Jakolaskussa, jossa on jakojäännös: "□ ÷ ' + d + ' = 6 ... ★", mikä on suurin mahdollinen jakojäännös ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Jakojäännöksen täytyy olla pienempi kuin jakaja, joten suurin jakojäännös = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, 'Mikä seuraavista jakojäännöksellisistä jakolaskuista on [VIRHEELLINEN]?',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        'Laskussa 31 ÷ 6 = 4 ... 7 jakojäännös 7 on suurempi kuin jakaja 6, mikä tarkoittaa, että osamäärä on liian pieni (pitäisi olla 5, jakojäännös 1)!', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Hajota luku ' + n + ' marmorikuulaa jaetaan tasan ' + d + ' lapselle. Kun jokainen saa ' + q + ' kuulaa, kuinka monta kuulaa jää yli?',
        r + ' pistettä', [q + ' pistettä', (d - r) + ' pistettä', (r + 1) + ' pistettä'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', ja yli jää ' + r + ' pistettä.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'Pöydällä on ' + n + ' appelsiinia pakataan pusseihin niin, että jokaiseen laitetaan ' + per + ' appelsiinia. Kuinka monta pussia saadaan enintään täyteen, ja kuinka monta appelsiinia jää yli?',
        q + ' pussia, yli jää ' + r + ' kpl', [r + ' pussia, yli jää ' + q + ' kpl', (q + 1) + ' pussia, yli jää 0 appelsiinia', (q - 1) + ' pussia, yli jää ' + (r + per) + ' kpl'],
        n + ' ÷ ' + per + ' = ' + q + ' (pussia) ... ' + r + ' (kpl).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Luku jaetaan luvulla ' + d + ', ja osamäärä on ' + q + ', jakojäännös on ' + r + '. Mikä tämä luku on?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'Jaettava = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' päivää on kuinka monta viikkoa ja kuinka monta päivää?',
        w + ' viikkoa ja ' + r + ' päivää', [(w + 1) + ' viikkoa ja ' + r + ' päivää', r + ' viikkoa ja ' + w + ' päivää', w + ' viikkoa ja ' + (7 - r) + ' päivää'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, 'Mikä seuraavista luvuista jaettuna luvulla ' + d + ' menee tasan ilman jakojäännöstä?',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ', menee tasan ilman jakojäännöstä.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, 'Laskussa "□ ÷ ▲ = 5 ... ' + r + '", mikä on [PIENIN] mahdollinen jakaja ▲?',
        String(r + 1), [String(r), String(r - 1), '1'],
        'Jakajan täytyy olla suurempi kuin jakojäännös ' + r + ', joten pienin mahdollinen jakaja on ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'Kun mikä tahansa "pariton luku" (esimerkiksi ' + odd + ') jaetaan luvulla 2, mikä on aina jakojäännös?',
        '1', ['0', '2', '3'],
        'Parillinen luku jaettuna kahdella antaa jakojäännöksen 0, pariton luku jaettuna kahdella antaa aina jakojäännöksen 1.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, 'Mikä on suurin kokonaisluku, jonka voi laittaa ruutuun □, jotta epäyhtälö "□ × ' + d + ' ＜ ' + n + '" pätee?',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ', kun taas ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ', joten suurin luku on ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, 'Jokainen tarra maksaa ' + p + ' euroa. Ainolla on ' + money + ' euroa. Kuinka monta tarraa hän voi enintään ostaa, ja kuinka monta euroa jää yli?',
        q + ' tarraa, yli jää ' + r + ' €', [(q + 1) + ' tarraa, yli jää 0 euroa', r + ' tarraa, yli jää ' + q + ' €', q + ' tarraa, yli jää ' + (p - r) + ' €'],
        money + ' ÷ ' + p + ' = ' + q + ' (tarraa) ... ' + r + ' (euroa).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Pöydällä on ' + people + ' lasta menee taksilla puistoon. Jokaiseen taksiin mahtuu enintään ' + cap + ' matkustajaa. Kuinka monta taksia tarvitaan vähintään?',
        (full + 1) + ' taksia', [full + ' taksia', (full + 2) + ' taksia', r + ' taksia'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taksia) ... ' + r + ' (lasta); yli jääneet ' + r + ' lasta tarvitsevat vielä 1 taksin lisää (pyöristys ylöspäin), joten tarvitaan vähintään ' + (full + 1) + ' taksia!',
        { mode: 'fill', trap: 'Pyöristys ylöspäin jakojäännöksen vuoksi (vähimmäismäärä)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Jokaiseen kukkakimppuun tarvitaan ' + need + ' kukkaa. Kukkakaupassa on ' + tot + ' kukkaa. Kuinka monta kokonaista kimppua voidaan enintään sitoa?',
        q + ' kimppua', [(q + 1) + ' kimppua', r + ' kimppua', (q - 1) + ' kimppua'],
        tot + ' ÷ ' + need + ' = ' + q + ' (kimppua) ... ' + r + ' (kukkaa); yli jääneet ' + r + ' kukkaa eivät riitä yhteen kimppuun (pyöristys alaspäin), joten voidaan sitoa enintään ' + q + ' kimppua!',
        { mode: 'fill', trap: 'Pyöristys alaspäin jakojäännöksen vuoksi (enimmäismäärä)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, 'Opettajalla on ' + tot + ' karkkia, ja hän haluaa jakaa ne tasan ' + d + ' oppilaalle ilman että yhtään jää yli. Kuinka monta karkkia opettajan täytyy vähintään "ostaa lisää"?',
        add + ' pistettä', [r + ' pistettä', d + ' pistettä', (add + d) + ' pistettä'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; jakojäännös on jo ' + r + ' karkkia, ostamalla ' + d + ' − ' + r + ' = ' + add + ' karkkia lisää saa juuri jaettua vielä yhden kierroksen!',
        { mode: 'fill', trap: 'Jakojäännöksen täydentäminen (jakaja miinus jakojäännös)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, 'Laatikossa on ' + tot + ' keksiä, ja jokaiseen pussiin laitetaan ' + d + ' keksiä. Kuinka monta keksiä täytyy vähintään "ottaa pois", jotta lopuista saadaan täsmälleen täysiä pusseja?',
        r + ' kpl', [(d - r) + ' kpl', q + ' kpl', d + ' kpl'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; kun ylimääräinen jakojäännös ' + r + ' keksiä otetaan pois, jako menee tasan!',
        { mode: 'fill', trap: 'Erota pois ottaminen (jakojäännös) ja lisääminen (jakaja miinus jakojäännös)' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, 'Lausekkeessa "□ ÷ ' + d + ' = ' + q + ' … ★" mikä voi olla jaettavan □ 【suurin】 mahdollinen arvo?',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'Jotta jaettava olisi mahdollisimman suuri, jakojäännöksen on oltava suurin mahdollinen (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: 'Suurin jaettava saadaan suurimmalla jakojäännöksellä d − 1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['Punainen', 'Keltainen', 'Sininen', 'Vihreä'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, 'Juhlasalin viirit toistuvat järjestyksessä "punainen, keltainen, sininen, vihreä, punainen, keltainen, sininen, vihreä…" 4 värin jaksoissa. Minkä värinen on ' + n + ' . viiri?',
        ans, colors.filter(function (c) { return c !== ans; }),
        '4 viiriä ryhmässä: ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' ryhmää, jakojäännös ' + r + ' viiriä; jakojäännös ' + r + ' vastaa kunkin ryhmän ' + (r || 4) + ' . väriä — ' + ans + '!',
        { mode: 'mc', trap: 'Jaksotehtävässä jakojäännös kertoo sijainnin' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['Punainen helmi', 'Keltainen helmi', 'Sininen helmi', 'Valkoinen helmi', 'Vihreä helmi'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(Pohdintatehtävä) Rannekoru on pujotettu toistuvasti 5 helmen ryhmissä järjestyksessä "punainen, keltainen, sininen, valkoinen, vihreä". Minkä värinen on ' + n + ' . helmi? (Varo, jos jakojäännöstä ei jää!)',
        'Vihreä helmi', ['Punainen helmi', 'Keltainen helmi', 'Valkoinen helmi'],
        n + ' ÷ 5 = ' + (n / 5) + ' ryhmää tasan ilman jakojäännöstä, mikä tarkoittaa, että tämä helmi on ' + (n / 5) + ' . ryhmän 【viimeinen helmi】 — vihreä helmi (älä vastaa vahingossa 1. punaista helmeä!).',
        { mode: 'mc', trap: 'Tasan menevä jakso (jakojäännös 0) vastaa ryhmän viimeistä jäsentä' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(Sanallinen laskutehtävä) 2A-luokalla on ' + boys + ' poikaa ja ' + girls + ' tyttöä menossa soutamaan. Jokaiseen soutuveneeseen mahtuu enintään ' + cap + ' henkilöä. Kuinka monta soutuvenettä luokan täytyy vähintään vuokrata?',
        boats + ' venettä', [Math.floor(tot / cap) + ' venettä', (boats + 1) + ' venettä', (tot % cap) + ' venettä'],
        'Henkilöitä yhteensä = ' + boys + ' + ' + girls + ' = ' + tot + ' henkilöä; ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' (venettä) … ' + (tot % cap) + ' (henkilöä); ylöspäin pyöristäen tarvitaan vähintään ' + boats + ' venettä.',
        { mode: 'word', trap: 'Laske ensin oppilaiden kokonaismäärä ja pyöristä veneiden määrä ylöspäin' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, 'Katso kuvan helmitaulun helmiä ja kirjoita sen esittämä nelinumeroinen luku:',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Tuhannet ' + d[0] + ', sadat ' + d[1] + ', kymmenet ' + d[2] + ', ykköset ' + d[3] + ', kirjoitetaan ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['tuhat', 'sata', 'Kymmenet', 'Ykköset']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', 'kolmetuhatta neljäkymmentäviisi', 'kolmetuhatta neljä viisi', 'kolmetuhatta nolla neljä viisi', 'kolmesataaneljäkymmentäviisi'],
        ['5 208', 'viisituhatta kaksisataakahdeksan', 'viisituhatta kaksikahdeksan', 'viisituhatta nolla kaksisataakahdeksan', 'viisituhatta kaksisataakahdeksankymmentä'],
        ['7 060', 'seitsemäntuhatta kuusikymmentä', 'seitsemänsataa kuusikymmentä', 'seitsemäntuhatta kuusi', 'seitsemäntuhatta kuusisataa']
      ]);
      return H.mkQ(1, 'Nelinumeroinen luku "' + pack[0] + '” sanoin:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Keskellä oleva 0 luetaan kiinassa sanalla "nolla", lopussa olevaa nollaa ei lueta; luku on "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', 'neljätuhatta kuusi', 'neljätuhatta nolla nolla kuusi', 'neljätuhatta kuusikymmentä', 'neljätuhatta kuusisataa'],
        ['6 009', 'kuusituhatta yhdeksän', 'kuusituhatta nolla nolla yhdeksän', 'kuusituhatta yhdeksänkymmentä', 'kuusisataayhdeksän'],
        ['8 003', 'kahdeksantuhatta kolme', 'kahdeksantuhatta nolla nolla kolme', 'kahdeksantuhatta kolmekymmentä', 'kahdeksantuhatta kolmesataa']
      ]);
      return H.mkQ(1, 'Nelinumeroinen luku "' + pack[0] + '” sanoin:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Kaksi peräkkäistä nollaa keskellä luetaan kiinassa vain kerran "nolla"; luku on "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['kaksituhatta viisikymmentä', '2 050', '2 500', '2 005', '250'],
        ['viisituhatta kolmesataaneljä', '5 304', '5 340', '5 034', '534'],
        ['yhdeksäntuhatta kahdeksan', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, 'Kirjoita luku ” ' + pack[0] + '" numeroina:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Kohdista tuhannet, sadat, kymmenet ja ykköset ja täydennä puuttuvat paikat nollilla, jolloin saadaan ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, 'Mikä neljästä luvusta ” ' + num + '” numero ” ' + a + '" on missä lukupaikassa?',
        'Tuhatpaikka', ['Satapaikka', 'Kymmenpaikka', 'Kymmentuhannet'],
        'Oikealta lukien 4. numero on tuhansien paikalla, ja ' + a + ' tarkoittaa lukua ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, 'Mikä neljästä luvusta ” ' + num + '” numero ” ' + b + '" arvo on?',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' on satojen paikalla, joten sen arvo on ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, 'Laske: ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        'Satojen paikalla ei ole numeroa, joten siihen merkitään 0; yhdessä saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, 'Vertaa lukuja ” ' + a + '” ja ” ' + b + '", kumpi on suurempi?',
        String(b), [String(a), 'Yhtä suuret', 'Ei voida verrata'],
        'Tuhannet ovat samat, sadoissa 9 > 8, joten ' + b + ' on suurempi.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'Laske eteenpäin säännön mukaan: ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □. Mikä luku tulee ruutuun □?',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        'Lisää joka kerta 500: ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, 'Kuinka monta lukua "' + unit + '" tarvitaan yhteensä, jotta saadaan tasan 1 000?',
        cnt + ' kpl', [(cnt * 2) + ' kpl', (cnt + 1) + ' kpl', (cnt === 10 ? 100 : 10) + ' kpl'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, 'Kuinka paljon suurempi "pienin nelinumeroinen luku" on kuin "suurin kolminumeroinen luku"?',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, ': siinä on ' + th + ' tuhatta ja ' + t + ' kymmentä — mikä luku tästä muodostuu?',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (satoihin ja ykkösiin tulee 0).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, 'Missä seuraavista nelinumeroisista luvuista 【ei kiinalaisittain luettaessa tarvitse sanoa yhtään "nollaa"】?',
        '3 400', ['3 040', '3 404', '3 004'],
        'Luvun 3 400 molemmat nollat ovat lopussa eikä niitä lueta; kaikissa kolmessa muussa luvussa on keskellä 0, joka täytyy lukea!',
        { mode: 'mc', trap: 'Lopun nollia ei lueta, keskellä olevat nollat luetaan' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, 'Muodosta numerokorteilla "0, 3, 6, 8" käyttäen kutakin kerran 【pienin nelinumeroinen luku】. Mikä on vastaus?',
        '3 068', ['0 368', '3 608', '3 680'],
        'Tuhansien paikalle ei voi laittaa 0:aa, joten laitetaan ensin pienin nollasta poikkeava numero 3, heti perään satoihin 0 ja loput pienimmästä suurimpaan: 3 068!',
        { mode: 'fill', trap: 'Pienimmässä nelinumeroisessa luvussa tuhansien numero ei voi olla 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, 'Muodosta numerokorteilla "1, 4, 7, 9" käyttäen kutakin kerran 【suurin parillinen nelinumeroinen luku】. Mikä on vastaus?',
        '9 714', ['9 741', '9 471', '7 914'],
        'Parillisessa luvussa ykkösten paikalle tulee parillinen numero 4, ja loput 9, 7, 1 asetetaan suurimmasta pienimpään suurempiin paikkoihin: 9 714 (9 741 on pariton!).',
        { mode: 'fill', trap: 'Suurimmassa parillisessa luvussa ykkösten paikan on oltava parillinen' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, 'Aloita luvusta "' + start + '" alkaen vähennetään 1 neljä kertaa peräkkäin — mihin lukuun päädytään?',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Taaksepäin laskeminen tuhannen ylittäessä ja peräkkäinen lainaus' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, 'Järjestä luvut "4 080, 4 008, 4 800, 4 088" 【pienimmästä suurimpaan】 (pisteet saa vain täysin oikeasta järjestyksestä):',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'Vertaa ensin satoja, sitten kymmeniä ja ykkösiä: 4 008 < 4 080 < 4 088 < 4 800.',
        { mode: 'mc', trap: 'Useita nollia sisältävien nelinumeroisten lukujen suuruusjärjestys' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, 'Laske kaikki ruudut kohteen ” ' + num + '" sisältää 【yhteensä】 kuinka monta sataa (100)?',
        h + ' kpl', [(h % 10) + ' kpl', Math.floor(h / 10) + ' kpl', (h * 10) + ' kpl'],
        'Jokaiseen 1 000:een mahtuu 10 kappaletta lukua 100, joten luku ' + num + ' sisältää yhteensä ' + h + ' kappaletta lukua 100 (älä katso pelkästään satojen numeroa!).',
        { mode: 'fill', trap: 'Katsottiin vain satojen numeroa ja unohdettiin tuhansien sisältämät sadat' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(Pohdintatehtävä) Kun nelipylväiseen helmitauluun (tuhannet, sadat, kymmenet, ykköset) laitetaan kaikki 【5 helmeä】, mitkä ovat suurin ja pienin nelinumeroinen luku, jotka sillä voi esittää?',
        'Suurin 5 000, pienin 1 004', ['Suurin 5 000, pienin 1 040', 'Suurin 5 555, pienin 1 004', 'Suurin 4 100, pienin 1 004'],
        'Laittamalla kaikki tuhansiin saadaan suurin 5 000; jättämällä 1 helmi tuhansiin ja laittamalla loput 4 ykkösiin saadaan pienin 1 004!',
        { mode: 'mc', trap: 'Suurimman ja pienimmän nelinumeroisen luvun muodostaminen tietyllä määrällä helmiä' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(Pohdintatehtävä) Muodosta numerokorteilla "1, 5, 8, 9" käyttäen kutakin kerran nelinumeroinen luku, joka on 【lähimpänä lukua 6 000】. Mikä on vastaus?',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 on vain 19:n päässä luvusta 6 000, joten se on kaikista järjestyksistä lähimpänä lukua 6 000!',
        { mode: 'mc', trap: 'Lähimmäksi lukua 6 000 päästään tekemällä luvusta 59XX mahdollisimman suuri' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' metriä (m) on kuinka monta senttimetriä (cm)?',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 m = 100 cm, joten ' + m + ' m = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' senttimetriä on kuinka monta metriä?',
        m + ' m', [(m * 10) + ' m', (m * 100) + ' m', (m + 1) + ' m'],
        'Joka 100 cm on 1 m, joten ' + (m * 100) + ' cm = ' + m + ' m.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' m ' + cm + ' cm" on kuinka monta senttimetriä?',
        tot + ' senttimetriä', [(m * 10 + cm) + ' senttimetriä', (m + cm) + ' senttimetriä', (tot + 10) + ' senttimetriä'],
        m + ' m = ' + (m * 100) + ' cm, ja kun lisätään ' + cm + ' cm = ' + tot + ' senttimetriä.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' senttimetriä on kuinka monta metriä ja kuinka monta senttimetriä?',
        m + ' m ' + cm + ' senttimetriä', [cm + ' m ' + m + ' senttimetriä', (m * 10) + ' m ' + cm + ' senttimetriä', (m + 1) + ' m ' + cm + ' senttimetriä'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' m ' + cm + ' senttimetriä.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['Lyijykynän pituus (noin 16 yksikköä)', 'senttimetri (cm)', 'metri (m)', 'gramma (g)', 'litra (L)'],
        ['Luokkahuoneen taulun pituus (noin 4 yksikköä)', 'metri (m)', 'senttimetri (cm)', 'kilogramma (kg)', 'millilitra (mL)'],
        ['Kaksikerrosbussin korkeus (noin 4 yksikköä)', 'metri (m)', 'senttimetri (cm)', 'gramma (g)', 'minuutti'],
        ['Satukirjan leveys (noin 18 yksikköä)', 'senttimetri (cm)', 'metri (m)', 'kilogramma (kg)', 'h']
      ]);
      return H.mkQ(1, '"' + pack[0] + '", mikä pituusyksikkö sopii parhaiten sulkuihin?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Lyhyemmille esineille käytetään senttimetriä (cm); liitutaululle, bussille, lipputangolle ja uima-altaalle metrejä (m).', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, 'Kuinka monta senttimetriä on ”puoli metriä”?',
        '50 cm', ['5 cm', '500 cm', '10 cm'],
        '1 m = 100 cm, puoli metriä = 100 ÷ 2 = 50 cm.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, 'Punainen naru on ' + a + ' cm ja sininen naru ' + b + ' cm. Kuinka monta metriä ja senttimetriä narut ovat yhteensä?',
        '1 m ' + (tot - 100) + ' senttimetriä', ['1 m ' + tot + ' senttimetriä', '2 m ' + (tot - 100) + ' senttimetriä', (tot - 100) + ' senttimetriä'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 m ' + (tot - 100) + ' senttimetriä.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, '1 m pituisesta nauhasta leikataan ' + cut + ' cm. Kuinka monta senttimetriä jää jäljelle?',
        rem + ' senttimetriä', [(cut - 1) + ' senttimetriä', (rem + 10) + ' senttimetriä', (100 + cut) + ' senttimetriä'],
        '1 m = 100 cm; 100 - ' + cut + ' = ' + rem + ' senttimetriä.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' on 1 m 35 cm pitkä, ja ' + p[1] + ' on 128 cm pitkä. Kumpi on pidempi ja kuinka monta senttimetriä pidempi?',
        p[0] + ' on pidempi, ' + diff + ' senttimetriä', [p[1] + ' on pidempi, ' + diff + ' senttimetriä', p[0] + ' on pidempi, 17 cm', 'Molemmat ovat yhtä pitkiä'],
        '1 m 35 cm = 135 cm > 128 cm, ero on 135 - 128 = ' + diff + ' senttimetriä.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, 'Mikä mittaväline on kätevin koulun urheilukentän juoksuradan pituuden mittaamiseen?',
        'Mittapyörä (tai pitkä mittanauha)', ['15 cm viivoitin', 'Kolmioviivain', 'Vaaka'],
        'Pitkien matkojen mittaamiseen sopii mittapyörä tai pitkä rullamitta.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'Naru A on ' + a + ' cm pitkä ja naru B on ' + b + ' cm pitkä. Kuinka pitkä narun C (cm) täytyy olla, jotta kaikki kolme ovat yhteensä tasan 2 m?',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 m = 200 cm; 200 - ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'Leon yksi askel on 50 cm pitkä. Kuinka monta askelta hänen täytyy ottaa kulkeakseen tasan ' + m + ' m?',
        steps + ' askelta', [m + ' askelta', (steps * 2) + ' askelta', (steps + 1) + ' askelta'],
        m + ' m = ' + (m * 100) + ' cm; ' + (m * 100) + ' ÷ 50 = ' + steps + ' askelta.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' m ' + cm + ' cm” on kuinka monta senttimetriä? (Muista laittaa 0 kymmenten paikalle!)',
        tot + ' senttimetriä', [(m * 10 + cm) + ' senttimetriä', (m * 100 + cm * 10) + ' senttimetriä', (m + cm) + ' senttimetriä'],
        m + ' m = ' + (m * 100) + ' cm, ja kun lisätään ' + cm + ' cm = ' + tot + ' cm (ei ' + (m * 10 + cm) + ' tai ' + (m * 100 + cm * 10) + ' cm!).',
        { mode: 'fill', trap: 'Unohdettu 0 kymmenten paikalla muutettaessa metrejä senttimetreiksi' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, 'Vertaa lukuja ” ' + m + ' m ' + cm + ' cm” ja ” ' + v2 + ' cm”, kumpi on pidempi?',
        v2 + ' cm on pidempi', ['Molemmat ovat yhtä pitkiä', m + ' m ' + cm + ' cm on pidempi', 'Ei voida verrata'],
        m + ' m ' + cm + ' cm = ' + v1 + ' cm < ' + v2 + ' senttimetriä!',
        { mode: 'mc', trap: 'X m Y cm tulkittu virheellisesti XY0 cm:ksi' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, 'Järjestä ”2 m 5 cm, 250 cm, 198 cm, 3 m” [lyhimmästä pisimpään] (kaikki oikein pisteen saamiseksi):',
        '198 cm < 2 m 5 cm < 250 cm < 3 m',
        ['198 cm < 250 cm < 2 m 5 cm < 3 m', '2 m 5 cm < 198 cm < 250 cm < 3 m', '3 m < 250 cm < 2 m 5 cm < 198 cm'],
        'Muutetaan kaikki senttimetreiksi: 198 cm < 205 cm < 250 cm < 300 cm.',
        { mode: 'mc', trap: 'Metrien ja senttimetrien järjestäminen' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, 'Kangas on ' + m + ' m pitkä, ja siitä leikataan ' + cut + ' cm askarteluun. Kuinka monta senttimetriä jää jäljelle?',
        rem + ' senttimetriä', [(cut - m) + ' senttimetriä', (rem + 100) + ' senttimetriä', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' senttimetriä'],
        m + ' m = ' + (m * 100) + ' cm; ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' senttimetriä.',
        { mode: 'fill', trap: 'Vähennetty suoraan muuntamatta metrejä senttimetreiksi' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' Korkeus ' + a + ' cm, eli henkilöä ' + p[1] + '” lyhyempi” ' + diff + ' senttimetriä. ' + p[1] + ' — kuinka monta senttimetriä pitkä?',
        b + ' senttimetriä', [(a - diff) + ' senttimetriä', (b + 10) + ' senttimetriä', (a + 100) + ' senttimetriä'],
        p[0] + ' Lyhyempi tarkoittaa, että ' + p[1] + ' on pidempi, käytetään yhteenlaskua: ' + a + ' + ' + diff + ' = ' + b + ' senttimetriä!',
        { mode: 'fill', trap: 'Käänteinen vertailu: ”lyhyempi” vaatii yhteenlaskun' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, 'Kun naru taitetaan kahtia yhtä pitkiin osiin, sen mitattu pituus on ' + half + ' cm. Kuinka monta metriä ja senttimetriä naru oli alun perin pitkä?',
        '1 m ' + (full - 100) + ' senttimetriä', [half + ' senttimetriä', '2 m ' + (full - 100) + ' senttimetriä', '1 m ' + half + ' senttimetriä'],
        'Alkuperäinen pituus = ' + half + ' + ' + half + ' = ' + full + ' cm = 1 m ' + (full - 100) + ' senttimetriä.',
        { mode: 'mc', trap: 'Taitetun narun alkuperäisen pituuden laskeminen ja muunto metreiksi ja senttimetreiksi' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(Sanallinen tehtävä, kirjoita lauseke) Onni hyppäsi ensimmäisellä hypyllä 1 m 28 cm ja toisella hypyllä 1 m 35 cm. Kuinka monta senttimetriä kahden hypyn yhteispituudesta puuttuu 3 metristä?',
        rem + ' senttimetriä', [tot + ' senttimetriä', (rem + 100) + ' senttimetriä', (300 - j1) + ' senttimetriä'],
        'Hypyt yhteensä = 128 + 135 = 263 cm; 300 cm:stä puuttuu 300 - 263 = ' + rem + ' senttimetriä.',
        { mode: 'word', trap: 'Yhdistelmäyksiköiden muunto ensin senttimetreiksi ennen vähennyslaskua' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(Sanallinen tehtävä, kirjoita lauseke) Kaksi bambukeppiä, joiden pituudet ovat 1 m 20 cm ja 1 m 10 cm, sidotaan yhteen niin, että ne menevät päällekkäin 15 cm matkalta. Kuinka pitkä yhdistetty keppi on senttimetreinä?',
        ans + ' senttimetriä', [(a + b) + ' senttimetriä', (a + b + ov) + ' senttimetriä', (a + b - 2 * ov) + ' senttimetriä'],
        '120 + 110 − 15 = ' + ans + ' cm (päällekkäinen osa vähennetään vain kerran!).',
        { mode: 'word', trap: 'Päällekkäisen osan pituuden vähentäminen kerran yhteenliitettäessä' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, 'Katso kellotaulua. Paljonko kello on?',
        h + ' ja ' + m + ' min', [(h + 1) + ' ja ' + m + ' min', h + ' ja ' + (m / 5) + ' min', Math.round(m / 5) + ' ja ' + (h * 5) + ' min'],
        'Lyhyt viisari (tuntiviisari) on juuri ohittanut luvun ' + h + ', ja pitkä viisari (minuuttiviisari) osoittaa lukuun ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' min), joten kello on ' + h + ' ja ' + m + ' min.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Katso kellotaulua. Paljonko kello on?',
        h + ' :30', [h + ' :06', (h + 1) + ' :30', '6: ' + (h * 5) + ' min'],
        'Tuntiviisari on lukujen ' + h + ' ja ' + (h === 12 ? 1 : h + 1) + ' puolivälissä ja minuuttiviisari osoittaa lukuun 6, joten kello on ' + h + ' :30 (puoli tuntia yli ' + h + ' ).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' tuntia on kuinka monta minuuttia?',
        (hrs * 60) + ' minuuttia', [(hrs * 100) + ' minuuttia', (hrs * 30) + ' minuuttia', (hrs + 60) + ' minuuttia'],
        '1 tunti = 60 minuuttia, ' + hrs + ' × 60 = ' + (hrs * 60) + ' minuuttia.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '”1 tunti ' + m + ' minuuttia” on kuinka monta minuuttia?',
        tot + ' minuuttia', [(100 + m) + ' minuuttia', (m + 1) + ' minuuttia', (tot + 10) + ' minuuttia'],
        '60 + ' + m + ' = ' + tot + ' minuuttia.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' minuuttia on kuinka monta tuntia ja minuuttia?',
        '1 tunti ' + m + ' minuuttia', ['1 tunti ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' minuuttia', '2 tuntia ' + m + ' minuuttia', '1 tunti ' + (60 - m) + ' minuuttia'],
        tot + ' − 60 = ' + m + ', joten se on 1 tunti ' + m + ' minuuttia.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, 'Minuuttiviisari liikkuu myötäpäivään luvusta 12 lukuun ' + g + '. Kuinka monta minuuttia on kulunut?',
        (g * 5) + ' minuuttia', [g + ' minuuttia', (g * 10) + ' minuuttia', (g * 60) + ' minuuttia'],
        'Jokainen iso väli on minuuttiviisarille 5 minuuttia. Matka on ' + g + ' isoa väliä = ' + g + ' × 5 = ' + (g * 5) + ' minuuttia.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, 'Kiinan tunti alkaa klo ' + h + ' ja ' + m1 + ' min ja päättyy klo ' + h + ' ja ' + m2 + ' min. Kuinka monta minuuttia tunti kestää?',
        (m2 - m1) + ' minuuttia', [(m2 + m1) + ' minuuttia', m2 + ' minuuttia', (m2 - m1 + 10) + ' minuuttia'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' minuuttia.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'Kello on nyt klo ' + h + ' ja ' + m + ' min. Paljonko kello on 1 tunnin kuluttua?',
        (h + 1) + ' ja ' + m + ' min', [h + ' ja ' + (m + 1) + ' min', (h + 2) + ' ja ' + m + ' min', (h + 1) + ' ja ' + (m + 10) + ' min'],
        '1 tunnin kuluttua tuntiviisari siirtyy 1 ison välin eteenpäin, minuutit pysyvät samoina: ' + (h + 1) + ' ja ' + m + ' min.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, 'Kuinka monta minuuttia ovat ”puoli tuntia” ja ”yksi tunti”?',
        '30 minuuttia ja 60 minuuttia', ['50 minuuttia ja 100 minuuttia', '15 minuuttia ja 30 minuuttia', '20 minuuttia ja 60 minuuttia'],
        '1 tunti = 60 minuuttia, puoli tuntia = 30 minuuttia.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'Piirretty alkaa klo ' + h + ' ja ' + m1 + ' min ja kestää ' + dur + ' minuuttia. Mihin aikaan se päättyy?',
        h + ' ja ' + (m1 + dur) + ' min', [(h + 1) + ' ja ' + (m1 + dur) + ' min', h + ' ja ' + dur + ' min', h + ' ja ' + (m1 + dur - 10) + ' min'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' min, joten se on ' + h + ' ja ' + (m1 + dur) + ' min.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, 'Kun kellon minuuttiviisari kiertää myötäpäivään ”1 kokonaisen kierroksen”, kuinka monta isoa väliä tuntiviisari liikkuu?',
        '1 ison välin (1 tunti)', ['5 isoa väliä', '12 isoa väliä', '60 isoa väliä'],
        'Minuuttiviisarin 1 kierros = 60 minuuttia = 1 tunti, joten tuntiviisari liikkuu tasan 1 ison välin.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, 'Katso kellotaulua. Mikä seuraavista ajoista on tarkin?',
        h + ' ja ' + m + ' min', [(h + 1) + ' ja ' + m + ' min', h + ' ja ' + (m + 5) + ' min', h + ' ja ' + (m - 5) + ' min'],
        'Tuntiviisari on juuri ohittanut luvun ' + h + ', ja minuuttiviisari on ylittänyt ' + (Math.floor(m / 5) * 5) + ' min kohdan vielä ' + (m % 5) + ' pienen välin verran, eli ' + h + ' ja ' + m + ' min.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, 'Katso kellotaulua. Paljonko kello on? (Yleinen ansa: varo, lyhyt viisari ei ole vielä saavuttanut lukua ' + (h + 1) + '!)',
        h + ' :55', [(h + 1) + ' :55', (h + 1) + ' :11', h + ' :11'],
        'Minuuttiviisari osoittaa lukuun 11 (55 min) lähellä tasatuntia. Vaikka lyhyt viisari on hyvin lähellä lukua ' + (h + 1) + ' , se ei ole vielä ohittanut lukua ' + (h + 1) + ', joten kello on yhä ' + h + ' :55!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: '55 minuutin kohdalla lähellä seuraavaa tuntia oleva tuntiviisari luetaan helposti 1 tunnin liian suureksi' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'Satuhetki alkaa klo ' + h + ' :40 ja päättyy klo ' + (h + 1) + ' :15. Kuinka monta minuuttia se kestää? (Tasatunnin yli!)',
        '35 minuuttia', ['25 minuuttia', '55 minuuttia', '75 minuuttia'],
        'Lasketaan osissa tasatunnin kautta: ' + h + ':40 → ' + (h + 1) + ':00 on 20 minuuttia; ' + (h + 1) + ':00 → ' + (h + 1) + ':15 on 15 minuuttia; yhteensä 20 + 15 = 35 minuuttia!',
        { mode: 'fill', trap: 'Tunnin vaihtumisen ylittävää kestoa ei voi vähentää suoraan suuremmasta pienempään' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, 'Kuvataidekerho alkaa klo ' + h + ' .45 alkava tunti kestää 35 minuuttia. Mihin aikaan tunti päättyy?',
        (h + 1) + ' .20', [h + ' .80', (h + 1) + ' .10', (h + 1) + ' .35'],
        '45 + 35 = 80 min = 1 h 20 min, muunnoksen jälkeen saadaan ' + (h + 1) + ' .20!',
        { mode: 'mc', trap: '60 minuuttia = 1 tunti (ei 100)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'Bussi saapuu päätepysäkille klo ' + h + ' .10, ja matka kesti 30 minuuttia. Mihin aikaan bussi lähti?',
        (h - 1) + ' .40', [h + ' .40', (h - 1) + ' .20', (h - 1) + ' .80'],
        '10 minuutista ei voi vähentää 30 minuuttia, joten lainataan 1 tunti (60 min): ' + (h - 1) + ' .70 − 30 min = ' + (h - 1) + ' .40!',
        { mode: 'mc', trap: 'Alkamisajan laskeminen taaksepäin tasatunnin yli lainaamalla 60 min' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, 'Kuvan seinäkello on ”10 minuuttia edellä” oikeaa aikaa. Mikä on oikea aika nyt?',
        h + ' .15', [h + ' .35', (h - 1) + ' .15', h + ' .25'],
        'Kellotaulu näyttää klo ' + h + ' .25. Koska kello on 10 minuuttia ”edellä”, oikeasta ajasta vähennetään 10 minuuttia: ' + h + ' .15 (älä lisää!).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Edellä olevasta kellosta vähennetään oikean ajan saamiseksi' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' luki 1 tunnin 10 minuuttia, ja ' + p[1] + ' luki 75 minuuttia. Kumpi luki pidempään ja kuinka monta minuuttia pidempään?',
        p[1] + ' luki pidempään, 5 minuuttia pidempään', [p[0] + ' luki pidempään, 35 minuuttia pidempään', p[1] + ' luki pidempään, 65 minuuttia pidempään', 'Molemmat lukivat yhtä kauan'],
        '1 h 10 min = 60 + 10 = 70 min < 75 min, joten ' + p[1] + ' luki 75 − 70 = 5 minuuttia pidempään.',
        { mode: 'mc', trap: '1 tunti 10 minuuttia luultiin virheellisesti 110 minuutiksi' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(Sanallinen tehtävä) Ensimmäinen oppitunti alkaa aamulla klo 8.30 (35 min), sitten on 15 minuutin välitunti ja sen jälkeen toinen oppitunti (35 min). Mihin aikaan toinen oppitunti päättyy?',
        '9.55', ['9.40', '10.05', '9.15'],
        'Kokonaisaika = 35 + 15 + 35 = 85 min = 1 h 25 min; 8.30 + 1 h 25 min = 9.55!',
        { mode: 'word', trap: 'Kolmen aikavälin yhteenlasku ja muuntaminen tunneiksi' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(Sanallinen tehtävä) Vierailu tiedekeskuksessa alkaa klo 8.45 aamupäivällä ja päättyy klo 11.20 aamupäivällä. Kuinka monta tuntia ja minuuttia vierailu kestää?',
        '2 tuntia 35 minuuttia', ['3 tuntia 25 minuuttia', '2 tuntia 25 minuuttia', '3 tuntia 35 minuuttia'],
        '8.45 → 10.45 on 2 tuntia; 10.45 → 11.20 on 35 minuuttia; yhteensä 2 tuntia 35 minuuttia!',
        { mode: 'word', trap: 'Kahden tunnin ylitys ja minuuttien lainaus' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, 'Mitä vuorokauden aikaa englanninkieliset lyhenteet ”a.m.” ja ”p.m.” tarkoittavat?',
        'a.m. tarkoittaa aamupäivää, p.m. tarkoittaa iltapäivää',
        ['a.m. tarkoittaa iltapäivää, p.m. tarkoittaa aamupäivää', 'Molemmat tarkoittavat aamua', 'a.m. tarkoittaa iltaa, p.m. tarkoittaa keskipäivää'],
        'Aamupäivällä (keskiyöstä klo 12 ennen keskipäivää klo 12) käytetään a.m.; iltapäivällä ja illalla (keskipäivästä klo 12 ennen keskiyötä klo 12) käytetään p.m.', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'Leo syö aamiaista joka aamu klo 7.30 ennen kouluun lähtöä. Miten tämä aika merkitään?',
        '7:30 a.m. (aamupäivä klo 7.30)', ['7:30 p.m. (iltapäivä klo 7.30)', '19:30 a.m.', 'iltapäivä klo 7.30'],
        'Aamu kuuluu aamupäivään (a.m.).', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, 'Perhe syö illallista klo 7 illalla. Miten tämä merkitään 12 tunnin kellolla?',
        '7:00 p.m. (ilta klo 7.00)', ['7:00 a.m. (aamu klo 7.00)', 'aamupäivä klo 7.00', '7:00 noon'],
        'Keskipäivän klo 12 jälkeen ennen keskiyötä kuuluu iltapäivään/iltaan (p.m.), joten klo 7 illalla merkitään 7:00 p.m.', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, 'Kuinka monta tuntia on yhdessä vuorokaudessa? Kuinka monta kierrosta tuntiviisari kiertää kellotaulun ympäri?',
        '24 tuntia, 2 kierrosta', ['12 tuntia, 1 kierros', '24 tuntia, 1 kierros', '60 tuntia, 2 kierrosta'],
        'Aamupäivä 12 tuntia + iltapäivä 12 tuntia = 24 tuntia, tuntiviisari kiertää 2 täyttä kierrosta.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' vuorokaudessa on yhteensä kuinka monta tuntia?',
        (d * 24) + ' tuntia', [(d * 12) + ' tuntia', (d * 60) + ' tuntia', (d + 24) + ' tuntia'],
        '1 vuorokausi = 24 tuntia, ' + d + ' vuorokautta = ' + d + ' × 24 = ' + (d * 24) + ' tuntia.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, 'Mikä seuraavista saman päivän kellonajoista on ”aikaisin”?',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        'Aamupäivä (a.m.) on ennen iltapäivää (p.m.), joten 8:15 a.m. on aikaisin.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, 'Mikä seuraavista saman päivän kellonajoista on ”myöhäisin”?',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        '10:20 p.m. illalla on lähimpänä keskiyötä, joten se on myöhäisin.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, 'Koulun jälkeen Aino katsoo kuvan seinäkelloa ja alkaa tehdä läksyjä. Miten tämä aika merkitään?',
        '3:45 p.m. (iltapäivä klo 3.45)', ['3:45 a.m. (yö klo 3.45)', '4:45 p.m.', '3:09 p.m.'],
        'Koulun jälkeen on iltapäivä (p.m.), ja kello näyttää 3.45, eli 3:45 p.m.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, 'Kirjasto aukeaa aamupäivällä klo ' + h + ' . Mikä aika on ' + add + ' tunnin kuluttua?',
        'aamupäivä klo ' + (h + add) + ' .00', ['iltapäivä klo ' + (h + add) + ' .00', 'aamupäivä klo ' + (h + add + 1) + ' .00', 'aamupäivä klo ' + (h - add) + ' .00'],
        h + ' + ' + add + ' = ' + (h + add) + ', joka on ennen keskipäivää klo 12, eli aamupäivä klo ' + (h + add) + ' .', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, 'iltapäivä klo ' + h + ' .00 alkaa uintiharjoitus. Mikä aika on ' + add + ' tunnin kuluttua?',
        'iltapäivä klo ' + (h + add) + ' .00 (tasan)', ['aamupäivä klo ' + (h + add) + ' .00 (tasan)', 'iltapäivä klo ' + (h + add + 1) + ' .00 (tasan)', 'iltapäivä klo ' + (h + 1) + ' .00 (tasan)'],
        'iltapäivä klo ' + (h + add) + ' .00 (tasan).', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, 'Kuinka monta tuntia on ”puoli vuorokautta”?',
        '12 tuntia', ['6 tuntia', '24 tuntia', '30 tuntia'],
        '1 vuorokausi = 24 tuntia, puoli vuorokautta = 24 ÷ 2 = 12 tuntia.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, 'Mikä kellonaika aloittaa uuden vuorokauden?',
        'keskiyö klo 12 (yöllä)', ['keskipäivä klo 12 (päivällä)', 'aamu klo 6 (auringonnousu)', 'ilta klo 6 (auringonlasku)'],
        'Jokainen vuorokausi alkaa keskiyöllä klo 12 ja päättyy seuraavana keskiyönä klo 12 (yhteensä 24 tuntia).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, 'Lounasaikaan päivällä kello näyttää 12.30. Merkitäänkö se ”a.m.” vai ”p.m.”?',
        '12:30 p.m. (iltapäivä klo 12.30)', ['12:30 a.m. (yö klo 12.30)', 'Ei kumpikaan (ei a.m. eikä p.m.)', 'iltapäivä klo 1.30'],
        'Kun keskipäivä klo 12 on ohitettu, alkaa iltapäivä (p.m.)! Päivällä klo 12.30 merkitään 12:30 p.m.; 12:30 a.m. on keskellä yötä!',
        { mode: 'mc', trap: 'Päivän klo 12.30 merkitty virheellisesti a.m.' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'Keskellä yötä, kun kaikki nukkuvat ja keskiyöstä on kulunut 15 minuuttia (klo 12.15), merkitäänkö se ”a.m.” vai ”p.m.”?',
        '12:15 a.m. (yö klo 12.15)', ['12:15 p.m. (päivä klo 12.15)', '1:15 p.m.', '12:15 noon'],
        'Keskiyö klo 12 aloittaa uuden vuorokauden, joten 15 minuuttia keskiyön jälkeen on 12:15 a.m. (yöllä klo 12.15)!',
        { mode: 'mc', trap: 'Yön klo 12.15 merkitty virheellisesti p.m.' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, 'Nyt on aamupäivä klo ' + h + ' .00. Mikä aika on ' + add + ' tunnin kuluttua? (Huomaa keskipäivän ylitys!)',
        'iltapäivä klo ' + end + ' .00 (tasan)', ['aamupäivä klo ' + end + ' .00 (tasan)', 'iltapäivä klo ' + (h + add) + ' .00 (tasan)', 'aamupäivä klo ' + (h + add) + ' .00 (tasan)'],
        'Aamupäivästä klo ' + h + ' keskipäivään klo 12 kuluu ' + (12 - h) + ' tuntia, ja jäljelle jää ' + end + ' tuntia iltapäivän puolelle, joten aika on iltapäivä klo ' + end + ' .00!',
        { mode: 'mc', trap: 'Keskipäivän ylityksessä unohdettu vaihtaa a.m. -> p.m.' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'Kauppa on auki aamupäivästä klo ' + h1 + ' iltapäivään klo ' + h2 + ' .00 asti. Kuinka monta tuntia kauppa on yhteensä auki?',
        diff + ' tuntia', [Math.abs(h1 - h2) + ' tuntia', (diff + 1) + ' tuntia', (diff - 1) + ' tuntia'],
        'aamupäivä klo ' + h1 + ' – keskipäivään klo 12 on ' + (12 - h1) + ' tuntia, ja keskipäivästä klo 12 iltapäivään klo ' + h2 + ' on ' + h2 + ' tuntia, yhteensä ' + diff + ' tuntia (ei voi laskea ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Keskipäivän ylittävää aikaa ei voi laskea suoraan vähentämällä' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, 'Järjestä saman päivän neljä kellonaikaa ”12:30 p.m., 9:00 a.m., 12:30 a.m., 3:00 p.m.” ”aikaisimmasta myöhäisimpään” (pisteet vain täysin oikeasta järjestyksestä):',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. yöllä on aikaisin! Seuraavaksi tulee 9:00 a.m., sitten keskipäivän 12:30 p.m. ja viimeisenä 3:00 p.m.',
        { mode: 'mc', trap: '12:30 a.m. on vuorokauden aikaisin hetki' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, 'Kun ajasta ”aamupäivä klo ' + h + ' .00” kuluu tasan 12 tuntia, mikä kellonaika silloin on?',
        'iltapäivä klo ' + h + ' .00 (tasan)', ['aamupäivä klo ' + h + ' .00 (tasan)', 'seuraava yö klo ' + h + ' .00 (tasan)', 'iltapäivä klo 12.00'],
        '12 tunnin kuluttua aamupäivä vaihtuu täsmälleen samaksi tunniksi iltapäivällä: iltapäivä klo ' + h + ' .00!',
        { mode: 'mc', trap: '12 tunnin kuluttua tunnit pysyvät samoina, mutta a.m. ja p.m. vaihtuvat' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(Sanallinen tehtävä) Sofia menee nukkumaan illalla klo ' + bed + ' .00 (' + bed + ':00 p.m.) ja herää seuraavana aamuna klo ' + wake + ' .00 (' + wake + ':00 a.m.). Kuinka monta tuntia hän nukkui yhteensä?',
        hrs + ' tuntia', [Math.abs(bed - wake) + ' tuntia', (hrs + 2) + ' tuntia', (hrs - 1) + ' tuntia'],
        'Illasta klo ' + bed + ' – keskiyöhön klo 12 on ' + (12 - bed) + ' tuntia, ja keskiyöstä aamuun klo ' + wake + ' on ' + wake + ' tuntia, yhteensä ' + hrs + ' tuntia!',
        { mode: 'word', trap: 'Keskiyön ylittävän uniajan laskeminen osissa yhteen' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(Sanallinen tehtävä) Näyttely on avoinna aamupäivästä klo 10.30 iltapäivään klo 2.00. Kuinka monta tuntia ja minuuttia se on avoinna?',
        '3 tuntia 30 minuuttia', ['4 tuntia 30 minuuttia', '8 tuntia 30 minuuttia', '2 tuntia 30 minuuttia'],
        '10:30 a.m. → 12:00 noon = 1 tunti 30 minuuttia; lisäksi 12:00 → 2:00 p.m. = 2 tuntia; yhteensä 3 tuntia 30 minuuttia!',
        { mode: 'word', trap: 'Keskipäivän ylittävä kokonaisaukioloaika puolen tunnin tarkkuudella' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, 'Mikä seuraavista on Hongkongissa käytössä oleva laillinen setelin arvo?',
        '50 dollaria', ['5 dollaria', '2 dollaria', '30 dollaria'],
        'Hongkongin setelien arvot ovat 10, 20, 50, 100, 500 ja 1000 dollaria; 5 ja 2 dollaria ovat kolikoita, eikä 30 dollarin seteliä ole.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, 'Yhdellä ' + pack[0] + ' dollarin setelillä saa tarkalleen kuinka monta ' + pack[1] + ' dollarin seteliä?',
        pack[2] + ' kpl', [(pack[2] * 2) + ' kpl', (pack[2] + 1) + ' kpl', (pack[2] - 1 || 10) + ' kpl'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' kpl.', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'Punaisessa lahjakuoressa on ' + n100 + ' kpl 100 dollarin, ' + n50 + ' kpl 50 dollarin ja ' + n20 + ' kpl 20 dollarin seteleitä. Kuinka monta dollaria siellä on yhteensä?',
        tot + ' €', [(tot + 20) + ' €', (tot - 50) + ' €', (n100 + n50 + n20) + ' €'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' euroa.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'Leluhyllyn hintalapussa lukee "$' + d + '.' + c + ' 0". Kuinka monta dollaria ja kymmensenttistä se on?',
        d + ' dollaria ' + c + ' kymmensenttistä', [d + ' dollaria ' + (c * 10) + ' kymmensenttistä', c + ' dollaria ' + d + ' kymmensenttistä', (d + c) + ' €'],
        'Desimaalipisteen edessä on dollarit (' + d + ' dollaria) ja ensimmäinen numero pisteen jälkeen on kymmensenttiset (' + c + ' kymmensenttistä).', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, 'Värikynärasia maksaa "' + d + ' dollaria ' + c + ' kymmensenttistä". Miten se merkitään hintalappuun?',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' dollaria ' + c + ' kymmensenttistä merkitään hintalappuun $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, 'Penaali maksaa ' + price + ' dollaria. Jos maksat 100 dollarin setelillä, kuinka monta dollaria saat takaisin?',
        change + ' €', [(change + 10) + ' €', (change - 10) + ' €', price + ' €'],
        '100 − ' + price + ' = ' + change + ' euroa.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, 'Kirja maksaa ' + p1 + ' dollaria ja palapeli maksaa ' + p2 + ' dollaria. Kuinka monta dollaria nämä kaksi tavaraa maksavat yhteensä?',
        tot + ' €', [Math.abs(p1 - p2) + ' €', (tot - 10) + ' €', (tot + 10) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euroa.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'Aino osti sushirasian, joka maksoi $' + price.toFixed(2) + ' , ja maksoi 50 dollarin setelillä. Kuinka paljon vaihtorahaa hän saa?',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        'Vähennä 50 dollarista ensin ' + d + ' dollaria, jää ' + (50 - d) + ' dollaria; vähennä vielä 50 senttiä, niin saat $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'Lompakossa on yksi 50 dollarin seteli, ' + n10 + ' kpl 10 dollarin ja ' + n5 + ' kpl 5 dollarin kolikoita. Kuinka monta dollaria on yhteensä?',
        tot + ' €', [(tot + 5) + ' €', (tot - 10) + ' €', (50 + n10 + n5) + ' €'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' euroa.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, 'Mikä Hongkongin nykyisistä seteleistä on arvoltaan suurin?',
        '1 000 dollaria', ['500 dollaria', '100 dollaria', '2 000 dollaria'],
        'Hongkongin suurin seteli on 1 000 dollaria (kutsutaan lempinimellä "kultahärkä").', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'Leipä maksaa $' + d1 + '.30 ja maito maksaa $' + d2 + '.50. Kuinka paljon ne maksavat yhteensä?',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'Dollarit yhteenlaskettuna on ' + (d1 + d2) + ' dollaria, ja 30 senttiä + 50 senttiä on 80 senttiä, yhteensä $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, 'Mikä seuraavista tuotteista on halvin?',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'Vertaa ensin kokonaisia dollareita (19 < 20) ja sitten kymmensenttisiä (8 < 9), joten $19.80 on halvin.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, 'Verrattaessa kahta hintalappua "$' + d + '.50" ja "$' + d + '.05", mikä seuraavista väittämistä on oikein?',
        '$' + d + '.50 on ' + d + ' dollaria 50 senttiä, ja se on kalliimpi kuin $' + d + '.05(' + d + ' dollaria 5 senttiä)',
        ['Molemmat hinnat ovat yhtä kalliita, kumpikin on ' + d + ' dollaria 50 senttiä', '$' + d + '.05 on kalliimpi', '$' + d + '.50 on ' + d + ' dollaria 5 senttiä'],
        'Desimaalipisteen 1. numero on kymmensenttiset (50 senttiä), ja 2. numero on sentit (05 senttiä). Niiden ero on 45 senttiä!',
        { mode: 'mc', trap: 'Lukujen .50 (50 senttiä) ja .05 (5 senttiä) sekoittaminen' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'Lelu maksaa $' + price.toFixed(2) + '. Jos maksat 50 dollarin setelillä, kuinka paljon vaihtorahaa saat? (Muista lainata 1 dollari = 100 senttiä!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Älä laske vahingossa $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Unohdetaan lainata 1 kokonainen dollari vähennettäessä senttejä' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'Leolla on mukanaan vain 20 dollarin seteleitä. Hän haluaa ostaa lelun, joka maksaa ' + price + ' dollaria. Kuinka monta 20 dollarin seteliä hänen täytyy vähintään antaa?',
        notes + ' kpl', [(notes - 1) + ' kpl', (notes + 1) + ' kpl', price + ' kpl'],
        (notes - 1) + ' seteliä on vain ' + ((notes - 1) * 20) + ' dollaria, mikä ei riitä; vähintään on annettava ' + notes + ' seteliä (yhteensä ' + (notes * 20) + ' dollaria)!',
        { mode: 'fill', trap: 'Tarvittavien setelien määrän pyöristäminen ylöspäin' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'Koulureppu maksaa ' + p + ' dollaria. Äiti maksoi kahdella 50 dollarin setelillä. Kuinka paljon vaihtorahaa hän saa?',
        change + ' €', [(p - 50) + ' €', (change + 10) + ' €', (50 + change) + ' €'],
        '2 × 50 dollaria = 100 dollaria; vaihtoraha on 100 - ' + p + ' = ' + change + ' euroa.',
        { mode: 'fill', trap: 'Laske ensin maksettu kokonaissumma useista seteleistä' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'Mehu maksaa $' + d1 + '.50 ja kakku maksaa $' + d2 + '.50. Kuinka paljon nämä kaksi maksavat yhteensä?',
        tot + ' €', [(d1 + d2) + ' €', '$' + (d1 + d2) + '.50', (tot + 1) + ' €'],
        '50 senttiä + 50 senttiä = 1 dollari, joten ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' dollaria!',
        { mode: 'fill', trap: 'Kahden 50 sentin yhdistäminen 1 dollariksi' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'Onnilla on vain yksi 50 dollarin seteli. Hän haluaa ostaa ' + p1 + ' dollaria maksavan satukirjan ja ' + p2 + ' dollaria maksavan rakennuspalikkasetin. Riittääkö hänen rahansa? Kuinka paljon puuttuu?',
        'Ei riitä, puuttuu ' + need + ' €', ['Riittää, jää ' + need + ' €', 'Ei riitä, puuttuu 22 dollaria', 'Tasan sopivasti'],
        'Kokonaishinta = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' dollaria > 50 dollaria, puuttuu ' + (p1 + p2) + ' − 50 = ' + need + ' euroa.',
        { mode: 'mc', trap: 'Rahojen riittävyyden arviointi ja erotuksen laskeminen' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(Sanallinen lasku) Jokainen muovailuvahapakkaus maksaa ' + p + ' dollaria. Maija osti 3 pakkausta ja maksoi 100 dollarin setelillä. Kuinka paljon vaihtorahaa hän saa?',
        change + ' €', [tot + ' €', (100 - p) + ' €', (change + 10) + ' €'],
        '3 pakkauksen yhteishinta = ' + p + ' × 3 = ' + tot + ' dollaria; vaihtoraha = 100 - ' + tot + ' = ' + change + ' euroa.',
        { mode: 'word', trap: 'Laske ensin yhteishinta kertomalla ja vähennä sitten 100 dollarista' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(Pohdintatehtävä) Jos muodostat Hongkongin nykyisillä seteleillä (10, 20, 50 ja 100 dollaria) tasan 80 dollaria, kuinka monta seteliä tarvitset vähintään? Mitkä setelit ne ovat?',
        '3 seteliä (yksi 50, yksi 20 ja yksi 10 dollarin seteli)',
        ['4 seteliä (neljä 20 dollarin seteliä)', '2 seteliä (50 ja 30 dollarin setelit)', '8 seteliä (kahdeksan 10 dollarin seteliä)'],
        '30 dollarin seteliä ei ole! Vähintään tarvitaan 1 × 50 dollarin + 1 × 20 dollarin + 1 × 10 dollarin = 3 seteliä.',
        { mode: 'mc', trap: 'Vähimmäismäärän seteleitä muodostaminen (ei 30 dollarin seteliä)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Katso kuvaa vaa\'asta. Kumpi on painavampi, omena vai päärynä?',
        leftHeavy ? 'Omena on painavampi' : 'Päärynä on painavampi',
        [leftHeavy ? 'Päärynä on painavampi' : 'Omena on painavampi', 'Molemmat painavat yhtä paljon', 'Ei voida verrata'],
        'Vaa\'an alemmas laskeva puoli on painavampi ja ylemmäs nouseva kevyempi, joten ' + (leftHeavy ? 'omena' : 'päärynä') + ' on painavampi.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('omena', 'päärynä', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, 'Katso kuvaa vaa\'asta (joka iso väli on 100 g). Kuinka monta grammaa (g) tämä keksipussi painaa?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'Osoitin osoittaa suoraan kohtaan ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, 'Kuinka monta grammaa (g) on 1 kilogramma (kg)?',
        '1 000 grammaa', ['100 grammaa', '10 grammaa', '500 grammaa'],
        '1 kilogramma = 1 000 grammaa.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' kilogrammaa on kuinka monta grammaa?',
        (kg * 1000) + ' grammaa', [(kg * 100) + ' grammaa', (kg * 10) + ' grammaa', (kg + 1000) + ' grammaa'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' grammaa.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['Sipsipussi (noin 60 yksikköä)', 'gramma (g)', 'kilogramma (kg)', 'senttimetri (cm)', 'metri (m)'],
        ['Suuri vesimeloni (noin 4 yksikköä)', 'kilogramma (kg)', 'gramma (g)', 'senttimetri (cm)', 'h'],
        ['Kolikko (noin 5 yksikköä)', 'gramma (g)', 'kilogramma (kg)', 'metri (m)', 'litra (L)'],
        ['Alakoululaisen paino (noin 25 yksikköä)', 'kilogramma (kg)', 'gramma (g)', 'senttimetri (cm)', 'millilitra (mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '", mikä painoyksikkö sopii parhaiten sulkuihin?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Kevyemmille esineille käytetään grammaa (g); painavammille esineille tai ihmisen painolle käytetään kilogrammaa (kg).', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, 'Katso kuvaa. Vaaka on tasapainossa: vasemmalla kupilla on 1 appelsiini ja oikealla kupilla 200 g punnus. Kuinka monta grammaa tämä appelsiini painaa?',
        '200 grammaa', ['100 grammaa', '400 grammaa', '0 grammaa'],
        'Vaakatasossa oleva vaaka tarkoittaa, että molemmat puolet painavat yhtä paljon, joten appelsiini painaa 200 grammaa.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 appelsiini', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, 'Kuinka monta grammaa on "puoli kilogrammaa"?',
        '500 grammaa', ['50 grammaa', '5 grammaa', '250 grammaa'],
        'Puolet 1 000 grammasta on 500 grammaa.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'Keksipussi painaa ' + a + ' grammaa ja maapähkinäpussi painaa ' + b + ' grammaa. Kuinka monta grammaa pussit painavat yhteensä?',
        tot + ' grammaa', [Math.abs(a - b) + ' grammaa', (tot + 100) + ' grammaa', (tot - 100) + ' grammaa'],
        a + ' + ' + b + ' = ' + tot + ' grammaa.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'Yksi voipaketti painaa ' + g + ' grammaa. Kuinka monta voipakettia painaa yhteensä tasan 1 kilogramman?',
        cnt + ' pakettia', [(cnt * 2) + ' pakettia', (cnt + 1) + ' pakettia', '10 pakettia'],
        '1 kilogramma = 1 000 grammaa, ' + cnt + ' × ' + g + ' = 1 000 grammaa.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, '1 kilogramman sokeripussista käytetään kakkuun ' + use + ' grammaa. Kuinka monta grammaa jää jäljelle?',
        rem + ' grammaa', [(use - 100) + ' grammaa', (rem + 100) + ' grammaa', (1000 + use) + ' grammaa'],
        '1 000 − ' + use + ' = ' + rem + ' grammaa.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'Repussa oleva satukirja painaa ' + a + ' grammaa ja harjoitusvihko painaa ' + b + ' grammaa. Kuinka monta grammaa painavampi satukirja on kuin harjoitusvihko?',
        diff + ' grammaa', [(a + b) + ' grammaa', (diff + 100) + ' grammaa', (diff - 10) + ' grammaa'],
        a + ' − ' + b + ' = ' + diff + ' grammaa.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, 'Vertaa "1 kilogramma" ja "950 grammaa". Kumpi on painavampi ja kuinka monta grammaa painavampi?',
        '1 kg on 50 g painavampi', ['950 g on 949 g painavampi', 'Molemmat painavat yhtä paljon', '1 kg on 150 g painavampi'],
        '1 kg = 1 000 g > 950 g, eli se on 1 000 - 950 = 50 g painavampi.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, 'Katso kuvan vaakaa (1 iso väli on 100 g ja 1 pieni väli on 50 g). Viisari osoittaa kahden ison välin puoliväliin. Kuinka monta grammaa banaaniterttu painaa?',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        'Jokainen pieni väli vastaa 50 g, ja viisari osoittaa lukemaa ' + g + ' g (varo, ei 5 g!).',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'Vaa\'an puolikkaan välin lukeminen (puolet 100 g:sta on 50 g)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, 'Kun tasapainovaa\'an toiselle puolelle laitetaan 1 kg puuvillaa ja toiselle puolelle 1 000 g:n rautapunnus, mitä vaa\'alle tapahtuu?',
        'Vaaka pysyy tasapainossa (molemmat painavat yhtä paljon)', ['Rautapunnuksen puoli painuu alas', 'Puuvillan puoli painuu alas', 'Puuvilla lentää ilmaan'],
        '1 kg = 1 000 g, joten molemmat painavat täsmälleen saman verran. Tilavuus tai materiaali ei vaikuta painoon!',
        { mode: 'mc', trap: 'Painon arvioiminen virheellisesti materiaalin tai tilavuuden perusteella' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'Hedelmiä punnitaan tasapainovaa\'alla: omena on painavampi kuin appelsiini, ja päärynä on painavampi kuin omena. Mikä hedelmistä on kevyin? (Huomaa, että kysytään kevyintä!)',
        'appelsiini', ['omena', 'päärynä', 'Ei voida verrata'],
        'Painavimmasta kevyimpään: päärynä > omena > appelsiini, joten appelsiini on kevyin (älä vastaa vahingossa painavinta päärynää!).',
        { mode: 'mc', trap: 'Kolmen esineen ketjuvertailu, jossa kysytään kevyintä' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, 'Katso kuvan tasapainossa olevaa vaakaa: 1 ananas painaa saman verran kuin 3 samanlaista sitruunaa. Jos yksi sitruuna painaa ' + sm + ' g, kuinka monta grammaa 1 ananas painaa?',
        big + ' grammaa', [sm + ' grammaa', (sm * 2) + ' grammaa', (sm + 3) + ' grammaa'],
        sm + ' × 3 = ' + big + ' grammaa.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 ananas', '3 sitruunaa', 0), trap: 'Yhtä suurten painojen korvaaminen vaa\'alla' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'Kulhollinen viinirypäleitä painaa vaa\'alla kulhon kanssa yhteensä ' + tot + ' g. Tyhjä kulho painaa ' + bowl + ' g. Kuinka monta grammaa viinirypäleet painavat ilman kulhoa?',
        net + ' grammaa', [(tot + bowl) + ' grammaa', tot + ' grammaa', (net - bowl) + ' grammaa'],
        'Nettopaino = ' + tot + ' − ' + bowl + ' = ' + net + ' grammaa.',
        { mode: 'fill', trap: 'Tyhjän kulhon painon vähentämisen unohtaminen punnituksessa' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'Hedelmäpussi A painaa ' + a + ' g, eli se on ' + diff + ' g painavampi kuin pussi B. Kuinka monta grammaa hedelmäpussi B painaa?',
        b + ' grammaa', [(a + diff) + ' grammaa', (b + 100) + ' grammaa', (a - 100) + ' grammaa'],
        'Koska A on painavampi, B on kevyempi. Käytä vähennyslaskua: ' + a + ' − ' + diff + ' = ' + b + ' grammaa.',
        { mode: 'fill', trap: 'Käänteinen vertailu: \'painavampi\' ratkaistaan vähennyslaskulla' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(Sanallinen tehtävä) Laitetaan ' + n + ' samanpainoista appelsiinia vaa\'alle, ja ne painavat yhteensä ' + tot + ' g. Kuinka monta grammaa yksi appelsiini painaa?',
        each + ' grammaa', [(tot * n) + ' grammaa', (tot - n) + ' grammaa', (each + 50) + ' grammaa'],
        'Yhden appelsiinin paino = ' + tot + ' ÷ ' + n + ' = ' + each + ' grammaa.',
        { mode: 'word', trap: 'Yhden kappaleen painon laskeminen jakamalla kokonaispaino' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(Pohdintatehtävä) Vaaka näyttää, että 1 verkkomeloni painaa saman verran kuin 2 päärynää, ja 1 päärynä painaa saman verran kuin 3 persikkaa. Kuinka monta persikkaa painaa saman verran kuin 1 verkkomeloni?',
        '6 lukua', ['5 lukua', '3', '4 lukua'],
        '2 päärynää = 2 × 3 = 6 persikkaa, joten 1 verkkomeloni painaa saman verran kuin 6 persikkaa (älä laske 2 + 3 = 5!).',
        { mode: 'mc', trap: 'Kaksinkertaisessa vaakakorvauksessa käytetään kertolaskua yhteenlaskun sijaan' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, 'Katso kuvaa. Mikä kulma tämä on?',
        'Suora kulma', ['Terävä kulma', 'Tylppä kulma', 'Oikokulma'],
        'Kulman kaksi kylkeä ovat kohtisuorassa toisiaan vastaan (sopii täysin kolmioviivaimen suoraan kulmaan), joten se on suora kulma.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, 'Katso kuvaa. Tämä kulma on suoraa kulmaa pienempi. Miksi sitä kutsutaan?',
        'Terävä kulma', ['Suora kulma', 'Tylppä kulma', 'Kaareva viiva'],
        'Suoraa kulmaa pienempää kulmaa kutsutaan teräväksi kulmaksi.',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, 'Katso kuvaa. Tämä kulma on suoraa kulmaa suurempi. Miksi sitä kutsutaan?',
        'Tylppä kulma', ['Terävä kulma', 'Suora kulma', 'Oikokulma'],
        'Suoraa kulmaa suurempaa (mutta suoraa viivaa pienempää) kulmaa kutsutaan tylpäksi kulmaksi.',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, 'Mistä kulma muodostuu?',
        '1 kärkipisteestä ja 2 suorasta kyljestä', ['2 kärkipisteestä ja 1 suorasta kyljestä', '1 kärkipisteestä ja 2 kaarevasta viivasta', '3 kärkipisteestä ja 3 suorasta kyljestä'],
        'Jokaisessa kulmassa on 1 kärkipiste ja 2 siitä lähtevää suoraa kylkeä.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, 'Järjestä tylppä kulma, terävä kulma ja suora kulma pienimmästä suurimpaan:',
        'Terävä kulma < Suora kulma < Tylppä kulma', ['Suora kulma < Terävä kulma < Tylppä kulma', 'Tylppä kulma < Suora kulma < Terävä kulma', 'Terävä kulma < Tylppä kulma < Suora kulma'],
        'Terävä kulma on suoraa kulmaa pienempi ja tylppä kulma suoraa kulmaa suurempi, joten terävä kulma < suora kulma < tylppä kulma.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, 'Katso kuvan kellotaulua (kello ' + h + ' tasan). Mikä on tuntiviisarin ja minuuttiviisarin välinen pienempi kulma?',
        'Suora kulma', ['Terävä kulma', 'Tylppä kulma', 'Ei ole kulma'],
        'Kello 3.00 ja kello 9.00 tunti- ja minuuttiviisari ovat täsmälleen kohtisuorassa toisiaan vastaan ja muodostavat suoran kulman!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, 'Katso kuvan kellotaulua (kello ' + h + ' tasan). Mikä on tuntiviisarin ja minuuttiviisarin välinen pienempi kulma?',
        'Terävä kulma', ['Suora kulma', 'Tylppä kulma', 'Ympyrä'],
        'Kulma on pienempi kuin kello kolmen suora kulma, joten se on terävä kulma.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, 'Katso kuvan kellotaulua (kello ' + h + ' tasan). Mikä on tuntiviisarin ja minuuttiviisarin välinen pienempi kulma?',
        'Tylppä kulma', ['Terävä kulma', 'Suora kulma', 'Ei kulmaa'],
        'Kulma on suurempi kuin kello kolmen suora kulma, joten se on tylppä kulma.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, 'Kuinka monta suoraa kulmaa on suorakulmion muotoisen matematiikan kirjan kannessa?',
        '4 lukua', ['2 kpl', '3', '1 kpl'],
        'Suorakulmion kaikki neljä kulmaa ovat suoria kulmia.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, 'Minkälaiset ovat penaalissa olevan suorakulmaisen kolmioviivaimen kolme kulmaa?',
        '1 suora kulma ja 2 terävää kulmaa', ['Kaikki 3 ovat suoria kulmia', '1 suora kulma, 1 terävä kulma ja 1 tylppä kulma', '2 suoraa kulmaa ja 1 terävä kulma'],
        'Suorakulmaisessa kolmioviivaimessa on aina 1 suora kulma ja 2 terävää kulmaa.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, 'Jos sinulla ei ole astemittaa, mikä on tarkin tapa tarkistaa, onko kulma suora kulma?',
        'Vertaamalla sitä kolmioviivaimen suoraan kulmaan (tai paperin suoraan kulmaan)',
        ['Mittaamalla kulman kylkien pituudet viivaimella', 'Arvaamalla pelkästään silmämääräisesti', 'Punnitsemalla, kuinka paljon kulma painaa'],
        'Aseta kolmioviivaimen suoran kulman kärki ja kyljet kulman päälle; jos ne osuvat täysin päällekkäin, kulma on suora.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'Kun saksien teriä avataan yhä enemmän, miten terien välinen kulma muuttuu?',
        'Suurenee koko ajan', ['Pienenee koko ajan', 'Pysyy täysin samana', 'Muuttuu kaarevaksi viivaksi'],
        'Kulman suuruus riippuu siitä, kuinka paljon kyljet ovat auenneet: mitä enemmän ne aukeavat, sitä suurempi kulma on!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, 'Terävän kulman molempia kylkiä jatketaan viivaimella 5 cm pidemmiksi. Miten kulman suuruus muuttuu?',
        'Pysyy täysin samana', ['Suurenee', 'Pienenee', 'Muuttuu suoraksi kulmaksi'],
        'Kulman suuruus riippuu vain siitä, kuinka paljon kyljet ovat auki – kylkien pituus ei vaikuta kulman suuruuteen lainkaan!',
        { mode: 'mc', trap: 'Virheellinen luulo, että pidemmät kyljet tekevät kulmasta suuremman' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'Leo katsoo kirjassa olevaa suoraa kulmaa 5 kertaa suurentavalla suurennuslasilla. Mikä kulma suurennuslasin läpi näkyy?',
        'Se on edelleen suora kulma', ['Se muuttuu tylpäksi kulmaksi', 'Se muuttuu viideksi suoraksi kulmaksi', 'Se muuttuu teräväksi kulmaksi'],
        'Suurennuslasi saa viivat näyttämään vain paksummilta ja pidemmiltä, mutta se ei muuta kylkien välistä kulmaa, joten se on edelleen suora kulma!',
        { mode: 'mc', trap: 'Virheellinen luulo, että suurennuslasi suurentaa kulmaa' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, 'Kumpi kulma on suurempi: luokan ison liitutaulun suora kulma vai kädessä olevan pienen kolmioviivaimen suora kulma?',
        'Molemmat suorat kulmat ovat yhtä suuria', ['Ison liitutaulun suora kulma on suurempi', 'Pienen kolmioviivaimen suora kulma on suurempi', 'Ei voida verrata'],
        'Kaikki maailman suorat kulmat ovat täsmälleen yhtä suuria!',
        { mode: 'mc', trap: 'Kaikki suorat kulmat ovat yhtä suuria' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, 'Kuinka monta tylppää kulmaa voi enintään olla tylppäkulmaisen kolmion kolmesta kulmasta? Entä millaisia muut kulmat ovat?',
        'Vain 1 tylppä kulma, ja muut 2 ovat teräviä kulmia', ['Voi olla 2 tylppää kulmaa', '1 tylppä kulma, 1 suora kulma ja 1 terävä kulma', 'Kaikki 3 ovat tylppiä kulmia'],
        'Kolmiossa voi olla enintään 1 tylppä kulma (tai 1 suora kulma), ja loput 2 ovat aina teräviä kulmia!',
        { mode: 'mc', trap: 'Kolmiossa on enintään 1 tylppä kulma' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, 'Katso kuvan kellotaulua kello 3.30. Onko tunti- ja minuuttiviisarin välinen kulma suora, terävä vai tylppä kulma? (Huomaa, että tuntiviisari on jo ohittanut kolmosen!)',
        'Terävä kulma', ['Suora kulma', 'Tylppä kulma', 'Oikokulma'],
        'Kello 3.30 tuntiviisari on siirtynyt täsmälleen 3:n ja 4:n puoliväliin. Sen ja kutosta osoittavan minuuttiviisarin välissä on vain 2.5 tuntiväliä (vähemmän kuin suoran kulman 3 tuntiväliä), joten kulma on terävä kulma!',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: 'Kello 3.30:n kulman luuleminen suoraksi kulmaksi (on todellisuudessa terävä kulma)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, 'Missä seuraavista kuvioista ei ole kulmaa?',
        'Ympyrä', ['Neliö', 'Kolmio', 'Suorakulmio'],
        'Kulman molempien kylkien täytyy olla suoria viivoja. Ympyrässä on vain kaareva viiva eikä yhtään suoraa kylkeä, joten siinä ei ole kulmia.',
        { mode: 'mc', trap: 'Kulman kylkien täytyy olla suoria viivoja' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(Pohdintatehtävä) Samasta kärkipisteestä O piirretään 3 eri suuntaan lähtevää suoraa viivaa (kuin avattu kolmirimainen viuhka). Kuinka monta kulmaa kuvasta voi yhteensä laskea? (Muista laskea mukaan myös yhdistetty iso kulma!)',
        '3', ['2 kpl', '1 kpl', '6 lukua'],
        '1 pieni kulma vasemmalla + 1 pieni kulma oikealla + 1 niistä muodostuva iso kulma = 2 + 1 = 3 kulmaa!',
        { mode: 'mc', trap: 'Yhdistetyn ison kulman laskemisen unohtaminen kulmia laskettaessa' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(Pohdintatehtävä) Suorakulmion muotoisesta askartelupaperista leikataan yksi kulma pois suoraa viivaa pitkin (leikkaus ei kulje muiden kärkien kautta). Kuinka monta suoraa kulmaa jää jäljelle viisikulmion muotoiseen paperiin?',
        '3 suoraa kulmaa (lisäksi tuli 2 tylppää kulmaa)', ['4 suoraa kulmaa', '2 suoraa kulmaa', '5 suoraa kulmaa'],
        'Alkuperäisistä 4 suorasta kulmasta leikattiin pois 1, joten jäljelle jäi 3 suoraa kulmaa, ja uuteen leikkausreunaan muodostui 2 tylppää kulmaa!',
        { mode: 'mc', trap: 'Suorakulmion yhden kulman leikkaamisen jälkeen jää 3 suoraa kulmaa' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, 'Katso kuvaa. Miksi kutsutaan kahta suoraa, jotka leikkaavat toisensa suorassa kulmassa?',
        'Kohtisuorat (ovat kohtisuorassa toisiaan vastaan)', ['Yhdensuuntaiset suorat', 'Kaareva viiva', 'Vinot suorat'],
        'Kaksi suoraa, jotka leikkaavat toisensa suorassa kulmassa, ovat toisiaan vastaan kohtisuorat.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, 'Katso kuvan kahta leikkaavaa suoraa. Ovatko ne kohtisuorassa toisiaan vastaan?',
        'Eivät, koska niiden leikkauskohdassa ei ole suoraa kulmaa', ['Kyllä, kaikki leikkaavat suorat ovat aina kohtisuorassa', 'Kyllä, koska ne ovat molemmat suoria', 'Ei voida päätellä'],
        'Ne muodostavat leikatessaan teräviä ja tylppiä kulmia eivätkä suoria kulmia, joten ne eivät ole kohtisuorassa!',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['Matematiikan kirjan kaksi vierekkäistä suoraa reunaa', 'Liitutaulun vierekkäiset vaaka- ja pystysivu', 'Ristin poikki- ja pystypuun leikkauskohta', 'Neliönmuotoisen lattialaatan kaksi vierekkäistä sivua']);
      return H.mkQ(1, 'Mikä seuraavista kuvaa parhaiten kohtisuoria viivoja?',
        good, ['Suoran rautatien kaksi yhdensuuntaista kiskoa', 'V-kirjaimen kaksi viivaa', 'Vinon liukumäen kaiteet'],
        good + ' leikkaavat suorassa kulmassa ja ovat kohtisuorassa toisiaan vastaan.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, 'Kuinka monta paria toisiaan vastaan kohtisuoria vierekkäisiä sivuja suorakulmiossa on (eli kuinka monta suoraa kulmaa)?',
        '4 paria', ['2 paria', '1 pari', '8 paria'],
        'Suorakulmiossa on 4 suoraa kulmaa, ja jokaista suoraa kulmaa vastaa 1 pari kohtisuoria vierekkäisiä sivuja, siis yhteensä 4 paria.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, 'Mikä seuraavista painetuista suuraakkosista sisältää toisiaan vastaan kohtisuoria janoja?',
        good, ['V', 'W', 'Z'],
        'Kirjaimessa ' + good + ' sisältää vaaka- ja pystyviivan, jotka ovat kohtisuorassa suorassa kulmassa; kirjaimissa V, W ja Z on vain teräviä kulmia.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['Kymmenet', '工', '土', '王', '田']);
      return H.mkQ(1, 'Mikä seuraavista kiinalaisista merkeistä (painokirjasintyylillä) sisältää kohtisuoria vetoja?',
        good, ['henkilöä', '八', '入'],
        '"' + good + '":n vaaka- ja pystyveto leikkaavat suorassa kulmassa ja ovat kohtisuorassa toisiaan vastaan.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, 'Mikä väline sopii parhaiten tarkan kohtisuoran viivan piirtämiseen pisteen kautta suoralle?',
        'Suorakulmainen kolmioviivain', ['Harppi', 'Pyyhekumi', 'Puuvillanaru'],
        'Aseta kolmioviivaimen toinen suorakulman sivu tiiviisti annettua suoraa vasten ja piirrä viiva toista suorakulman sivua pitkin, niin saat kohtisuoran viivan.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, 'Minkä merkin piirrämme yleensä matematiikassa kahden kohtisuoran viivan leikkauskohtaan osoittamaan, että ne ovat kohtisuorassa?',
        'Pienen neliömerkin (suoran kulman merkin)', ['Ympyrän', 'Aaltoviivan', 'Tähtimerkin'],
        'Pienen neliön muotoinen suoran kulman merkki leikkauskulmassa tarkoittaa, että viivat ovat suorassa kulmassa ja kohtisuorassa toisiaan vastaan.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, 'Kaksi suoraa leikkaavat toisensa kohtisuoraan ristinmuotoisesti (+). Kuinka monta suoraa kulmaa leikkauspisteen ympärille muodostuu yhteensä?',
        '4 lukua', ['1 kpl', '2 kpl', '3'],
        'Kaikki ristinmuotoisen leikkauksen neljä kulmaa ovat suoria kulmia, yhteensä 4!', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, 'Kirjaimen ”T” vaaka- ja pystyviiva ovat kohtisuorassa toisiaan vastaan. Kuinka monta suoraa kulmaa leikkauskohdassa on yhteensä?',
        '2 kpl', ['1 kpl', '4 lukua', '0'],
        'Kirjaimen ”T” leikkauspisteen vasemmalla ja oikealla puolella on kummassakin 1 suora kulma, yhteensä 2 suoraa kulmaa.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, 'Kirjaimen ”L” pystyviiva ja alavaakaviiva ovat kohtisuorassa toisiaan vastaan. Kuinka monta suoraa kulmaa kulmassa on yhteensä?',
        '1 kpl', ['2 kpl', '4 lukua', '0'],
        'Kirjaimessa ”L” on vain 1 suora kulma sisäpuolella.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, 'Onko tasasivuisen kolmion kolmen sivun joukossa toisiaan vastaan kohtisuoria sivuja?',
        'Ei (koska kaikki kolme kulmaa ovat teräviä kulmia)', ['1 pari', '2 paria', '3 paria'],
        'Tasasivuisessa kolmiossa ei ole suoria kulmia, joten siinä ei ole yhtään kohtisuoraa sivuparia.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, 'Katso kuvaa: nämä kaksi vinossa olevaa suoraa leikkaavat toisensa suorassa kulmassa. Ovatko ne ”kohtisuorat suorat”?',
        'Kyllä, kunhan suorat leikkaavat suorassa kulmassa, ne ovat kohtisuorat; toisen ei tarvitse olla vaaka- ja toisen pystysuorassa',
        ['Ei, kohtisuorista suorista toisen täytyy olla vaakasuorassa ja toisen pystysuorassa', 'Ei, koska viivat ovat vinossa', 'Ne voidaan laskea vain teräväkulmaisiksi viivoiksi'],
        '”Kohtisuora” tarkoittaa, että kahden viivan välinen kulma on suora kulma (90°). Vaikka koko kuvio käännetään vinoon, viivat ovat silti kohtisuorassa toisiaan vastaan!',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: 'Vinossa olevien kohtisuorien viivojen virheellinen tulkitseminen ei-kohtisuoriksi' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, 'Neliö jaetaan neljään osaan kahdella risteävällä lävistäjällä. Mikä on neliön kahden lävistäjän välinen suhde?',
        'Kohtisuorassa toisiaan vastaan (leikkaavat muodostaen 4 suoraa kulmaa)', ['Yhdensuuntaiset', 'Eivät leikkaa toisiaan', 'Leikkaavat tylpässä kulmassa'],
        'Neliön kaksi lävistäjää ovat keskellä kohtisuorassa toisiaan vastaan!',
        { mode: 'mc', trap: 'Neliön lävistäjät ovat kohtisuorassa' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'Aino seisoo 3 metrin päässä suoran uima-altaan reunasta. Mitä reittiä pitkin hänen kannattaa kävellä päästäkseen altaan reunalle lyhintä reittiä?',
        'Suoraa viivaa pitkin kohtisuorassa uima-altaan reunaa kohti', ['Vinosti vasemmalle', 'Vinosti oikealle', 'Kaarevaa reittiä pitkin'],
        'Kaikista pisteestä suoralle piirretyistä janoista kohtisuora jana on lyhin!',
        { mode: 'mc', trap: 'Pisteestä suoralle piirretty kohtisuora jana on lyhin' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, 'Suuraakkosessa ”H” keskimmäinen vaakaviiva on kohtisuorassa sekä vasenta että oikeaa pystyviivaa vastaan. Kuinka monta suoraa kulmaa muodostuu yhteensä?',
        '4 lukua', ['2 kpl', '1 kpl', '8 kpl'],
        'Vasemmassa leikkauspisteessä on 1 suora kulma ylhäällä ja 1 alhaalla (2 kpl), ja oikeassa leikkauspisteessä 1 ylhäällä ja 1 alhaalla (2 kpl) — yhteensä 4 suoraa kulmaa!',
        { mode: 'fill', trap: 'H-kirjaimen suorien kulmien laskemisessa jää helposti laskematta ylä- tai alapuoli' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, 'Kuinka monta kohtisuoraa suoraa voidaan enintään piirtää suoran ulkopuolisen pisteen P kautta tälle suoralle?',
        'Vain 1 suora', ['2 suoraa', 'Äärettömän monta suoraa', 'Ei yhtään suoraa'],
        'Suoran ulkopuolisen pisteen kautta voidaan piirtää täsmälleen 1 suora, joka on kohtisuorassa annettua suoraa vastaan!',
        { mode: 'mc', trap: 'Suoran ulkopuolisen pisteen kautta kulkee vain 1 kohtisuora suora' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, 'Suorat A ja B leikkaavat toisensa suorassa kulmassa. Mikä seuraavista väitteistä on oikein?',
        'Suora A on kohtisuorassa suoraa B vastaan, ja suora B on kohtisuorassa suoraa A vastaan (ne ovat keskenään kohtisuorassa)',
        ['Vain suora A on kohtisuora, suora B ei ole', 'Vain vaakasuoraa viivaa kutsutaan kohtisuoraksi', 'Molemmat suorat ovat yhdensuuntaisia'],
        'Kohtisuoruus on kahden suoran välinen keskinäinen suhde; ei voida sanoa, että vain toinen niistä on kohtisuora.',
        { mode: 'mc', trap: 'Kohtisuoruus on symmetrinen ja keskinäinen suhde' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(Pohdintatehtävä) Piirrä viivoittimella 4 pienestä neliöstä koostuva 2×2-ruudukko (kuin merkki ”田”). Kuinka monta 90° suoraa kulmaa 4 pientä neliötä sisältävät yhteensä? (Jokaisessa pienessä neliössä on 4 kulmaa.)',
        '16 kpl', ['4 lukua', '8 kpl', '12 lukua'],
        'Jokaisen pienen neliön sisällä on 4 suoraa kulmaa, joten 4 × 4 = 16 suoraa kulmaa!',
        { mode: 'fill', trap: '2×2-ruudukossa on 4×4 = 16 sisäistä suoraa kulmaa' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(Pohdintatehtävä) Piirrä paperille ensin kaksi kohtisuoraa janaa AB ja BC (jotka kohtaavat pisteessä B), ja yhdistä sitten pisteet A ja C suoralla janalla. Mikä kuvio muodostuu?',
        'Suorakulmainen kolmio', ['Neliö', 'Suorakulmio', 'Tasasivuinen kolmio'],
        'Kolme suoraa sivua muodostavat kolmion, ja koska kulma B on suora kulma, kuvio on varmasti suorakulmainen kolmio!',
        { mode: 'mc', trap: 'Kahden kohtisuoran janan päätepisteiden yhdistäminen muodostaa aina suorakulmaisen kolmion' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, 'Mikä seuraavista kuvauksista pitää täysin paikkansa neliöstä?',
        'Kaikki neljä sivua ovat yhtä pitkiä, ja kaikki neljä kulmaa ovat suoria kulmia',
        ['Vain vastakkaiset sivut ovat yhtä pitkiä, ja kaikki neljä kulmaa ovat suoria kulmia', 'Kaikki neljä sivua ovat yhtä pitkiä, mutta siinä ei ole suoria kulmia', 'Vain kolme kulmaa on suoria kulmia'],
        'Neliö täyttää molemmat ehdot: kaikki 4 sivua ovat yhtä pitkiä + kaikki 4 kulmaa ovat suoria kulmia.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, 'Mikä seuraavista kuvauksista on oikein suorakulmiosta?',
        'Vastakkaiset sivut ovat yhtä pitkiä, ja kaikki neljä kulmaa ovat suoria kulmia',
        ['Kaikki neljä sivua ovat aina yhtä pitkiä', 'Vain kaksi kulmaa on suoria kulmia', 'Ei yhtään yhdensuuntaista sivua'],
        'Suorakulmiossa molemmat vastakkaisten sivujen parit ovat yhtä pitkiä, ja kaikki neljä kulmaa ovat suoria kulmia.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'Neliön yhden sivun pituus on ' + s + ' cm. Kuinka pitkä kukin muista kolmesta sivusta on (cm)?',
        'Kaikki ovat ' + s + ' cm', ['Kaikki ovat ' + (s * 2) + ' cm', 'Ei voida tietää', 'Ne ovat ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        'Neliön kaikki neljä sivua ovat yhtä pitkiä, joten jokainen sivu on ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, 'Suorakulmion yläsivun pituus on ' + L + ' cm ja vasemman sivun pituus on ' + W + ' cm. Kuinka pitkiä ovat sen alasivu ja oikea sivu (cm)?',
        'Alasivu ' + L + ' cm, oikea sivu ' + W + ' cm',
        ['Alasivu ' + W + ' cm, oikea sivu ' + L + ' cm', 'Molemmat ovat ' + L + ' cm', 'Molemmat ovat ' + W + ' cm'],
        'Suorakulmion vastakkaiset sivut ovat yhtä pitkiä: alasivu = yläsivu = ' + L + ' cm, oikea sivu = vasen sivu = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, 'Mikä on yhteistä neliölle ja suorakulmiolle?',
        'Molemmissa on 4 suoraa sivua, vastakkaiset sivut ovat yhtä pitkiä ja kaikki 4 kulmaa ovat suoria kulmia',
        ['Kaikki 4 sivua ovat aina yhtä pitkiä', 'Molemmissa on vain 2 suoraa kulmaa', 'Kumpikaan ei ole nelikulmio'],
        'Molemmat ovat nelikulmioita, niissä on 4 suoraa kulmaa ja vastakkaiset sivut ovat yhtä pitkiä ja yhdensuuntaisia.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, 'Haluat muodostaa suorakulmion 4 pillistä. Minkä pillisarjan sinun tulee valita?',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        'Suorakulmion vastakkaiset sivut ovat yhtä pitkiä, joten tarvitaan kaksi paria yhtä pitkiä pillejä (5, 5 ja 8, 8).', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, 'Jotta 4 pillistä voidaan koota neliö, millaisia näiden 4 pillin pituuksien täytyy olla?',
        'Kaikki 4 ovat täsmälleen yhtä pitkiä', ['2 pitkää ja 2 lyhyttä', '3 yhtä pitkää ja 1 eri pituinen', 'Kaikki 4 ovat eri pituisia'],
        'Neliön kaikkien neljän sivun täytyy olla täsmälleen yhtä pitkiä.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, 'Rautalangasta taivutetaan neliö, jonka sivun pituus on ' + s + ' cm. Kuinka monta cm rautalankaa tarvitaan yhteensä?',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        'Neljä yhtä pitkää sivua: ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, 'Suorakulmaisen kortin pituus on ' + L + ' cm ja leveys ' + W + ' cm. Mikä on sen kaikkien neljän sivun yhteispituus (cm)?',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, 'Kun geolaudalle muodostetaan neliö ja sen yläsivu on ' + g + ' ruutua pitkä, kuinka monta ruutua vasemman sivun tulee olla?',
        g + ' ruutua', [(g * 2) + ' ruutua', (g - 1) + ' ruutua', (g + 1) + ' ruutua'],
        'Neliön kaikki neljä sivua ovat yhtä pitkiä, joten jokainen sivu on ' + g + ' ruutua.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, 'Kuinka monta suoraa sivua ja kuinka monta kärkeä kaikissa nelikulmioissa on aina?',
        '4 suoraa sivua, 4 kärkeä', ['3 suoraa sivua, 3 kärkeä', '4 suoraa sivua, 2 kärkeä', '5 suoraa sivua, 5 kärkeä'],
        'Nimensä mukaisesti nelikulmiossa on 4 suoraa sivua ja 4 kulmaa (kärkeä).', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'Kun kaksi täysin samankokoista neliötä asetetaan vierekkäin, mikä kuvio niistä muodostuu?',
        'Suorakulmio', ['Neliö', 'Kolmio', 'Ympyrä'],
        'Vierekkäin asetettuna pituus kaksinkertaistuu, leveys pysyy samana ja kaikki neljä kulmaa ovat edelleen suoria kulmia, joten niistä muodostuu suorakulmio!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, 'Hongkongin alakoulun matematiikan nelikulmioluokittelun mukaan mikä seuraavista väitteistä on oikein?',
        'Neliö on suorakulmion erikoistapaus (neliö kuuluu suorakulmioihin)',
        ['Neliö ei kuulu suorakulmioihin', 'Kaikki suorakulmiot ovat neliöitä', 'Suorakulmio ei ole nelikulmio'],
        'Suorakulmion määritelmä on "kaikki neljä kulmaa ovat suoria kulmia ja vastakkaiset sivut ovat yhtä pitkiä". Neliö täyttää tämän ehdon täysin, joten neliö on suorakulmion erikoistapaus!',
        { mode: 'mc', trap: 'Sisältyvyysmääritelmä: neliö kuuluu suorakulmioihin' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, 'Jos neliön muotoista paperia kierretään 45° niin, että kärki osoittaa ylöspäin (kuin timantti), onko se edelleen neliö?',
        'On edelleen neliö (kuvion muoto ei muutu kierrettäessä)',
        ['Ei, siitä on tullut kolmio', 'Ei, neliön täytyy olla suorassa asennossa', 'Siitä tulee kuvio, jossa ei ole suoria kulmia'],
        'Kiertäminen ei muuta sivujen pituuksia eikä suoria kulmia! Siinä on edelleen neljä yhtä pitkää sivua ja neljä suoraa kulmaa, joten se on yhä neliö!',
        { mode: 'mc', trap: '45° kierretty neliö on edelleen neliö' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'Suorakulmion muotoisesta paperista, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm, leikataan mahdollisimman suuri neliö. Kuinka monta cm on tämän neliön sivun pituus?',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        'Neliön kaikki neljä sivua ovat yhtä pitkiä, joten sivun pituus voi olla enintään lyhyempi sivu eli leveys: ' + W + ' cm (jos valittaisiin ' + L + ' cm, paperin leveys ei riittäisi!).',
        { mode: 'fill', trap: 'Suurimman neliön sivu on suorakulmion leveys' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'Suorakulmaisesta paperista, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm, leikataan pois suurin mahdollinen neliö (sivu ' + W + ' cm). Mitkä ovat jäljelle jäävän pienen suorakulmion pituus ja leveys (cm)?',
        W + ' cm ja ' + (L - W) + ' cm',
        [L + ' cm ja ' + (L - W) + ' cm', (L - W) + ' cm ja ' + (L - W) + ' cm', W + ' cm ja ' + W + ' cm'],
        'Alkuperäinen pituus ' + L + ' cm miinus ' + W + ' cm, jäljelle jää ' + (L - W) + ' cm, ja toinen sivu on edelleen ' + W + ' cm!',
        { mode: 'mc', trap: 'Suurimman neliön leikkaamisen jälkeen jäävän suorakulmion mitat' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, 'Kuinka monta samankokoista pientä neliökorttia tarvitaan vähintään, jotta niistä voidaan koota suurempi neliö ilman päällekkäisyyttä?',
        '4 korttia (2 × 2)', ['2 korttia', '3 korttia', '6 korttia'],
        'Kahdesta tulee suorakulmio, kolmesta L-muoto tai jono; suuremman neliön kokoamiseen tarvitaan vähintään 2 × 2 = 4 korttia!',
        { mode: 'mc', trap: 'Suuremman neliön kokoamiseen tarvitaan vähintään 4 palaa (ei 2)' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, 'Naru, jonka pituus on ' + tot + ' senttimetriä, riittää juuri neliön ympärysmittaan. Mikä on tämän neliön sivun pituus senttimetreinä?',
        s + ' senttimetriä', [(tot / 2) + ' senttimetriä', (tot - 4) + ' senttimetriä', (s + 2) + ' senttimetriä'],
        'Neliön neljä sivua ovat yhtä pitkiä: ' + tot + ' ÷ 4 = ' + s + ' senttimetriä.',
        { mode: 'fill', trap: 'Neliön sivun pituuden laskeminen piiristä' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(Pohdintatehtävä) Kun 4 samankokoista pientä neliötä asetetaan 2 × 2 -ruudukoksi, kuinka monta neliötä kuviossa on yhteensä? (Älä unohda suurta ulkoneliötä!)',
        '5 lukua', ['4 lukua', '6 lukua', '8 kpl'],
        '4 pientä neliötä + 1 suuri ulkoneliö = 5 neliötä!',
        { mode: 'fill', trap: 'Yhdistelmäkuvion laskemisessa unohtui suuri ulkoneliö' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(Pohdintatehtävä) Kun 3 pientä suorakulmiota asetetaan vierekkäin jonoksi (kuin kolme junanvaunua), kuinka monta erikokoista suorakulmiota kuviosta voi laskea yhteensä?',
        '6 lukua', ['3', '4 lukua', '5 lukua'],
        '3 yksittäistä + 2 kahden osan suorakulmiota + 1 kolmen osan suuri suorakulmio = 3 + 2 + 1 = 6 suorakulmiota!',
        { mode: 'fill', trap: 'Suorakulmioiden laskemisessa unohtuivat 2 ja 3 osan yhdistelmät' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['koulu', 'puisto', 'kauppakeskus', 'uimahalli', 'kirjasto', 'Asema', 'Posti', 'Huvimaja'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Katso kuvaa. Missä ilmansuunnassa "' + m.N + '” on kohteen ” ' + m.C + '"?',
        'pohjoinen', ['etelä', 'itä', 'länsi'],
        'Kompassiruusu näyttää, että ylhäällä on pohjoinen; ' + m.N + ' Mikä viikonpäivä on päivien ' + m.C + ' yläpuolella, eli pohjoisessa.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Katso kuvaa. Missä ilmansuunnassa "' + m.S + '” on kohteen ” ' + m.C + '"?',
        'etelä', ['pohjoinen', 'itä', 'länsi'],
        'Pohjoinen on ylhäällä ja etelä alhaalla; ' + m.S + ' Mikä viikonpäivä on päivien ' + m.C + ' alapuolella, eli etelässä.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Katso kuvaa. Missä ilmansuunnassa "' + m.E + '” on kohteen ” ' + m.C + '"?',
        'itä', ['länsi', 'pohjoinen', 'etelä'],
        'Länsi on vasemmalla ja itä oikealla; ' + m.E + ' Mikä viikonpäivä on päivien ' + m.C + ' oikealla puolella, eli idässä.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Katso kuvaa. Missä ilmansuunnassa "' + m.W + '” on kohteen ” ' + m.C + '"?',
        'länsi', ['itä', 'pohjoinen', 'etelä'],
        'Länsi on vasemmalla ja itä oikealla; ' + m.W + ' Mikä viikonpäivä on päivien ' + m.C + ' vasemmalla puolella, eli lännessä.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['pohjoinen', m.N], ['etelä', m.S], ['itä', m.E], ['länsi', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, 'Katso kuvaa. Mikä paikka sijaitsee kohteesta "' + m.C + '"【' + pack[0] + ']?',
        pack[1], bads,
        'Kohteesta ' + m.C + ' suuntaan ' + pack[0] + ' katsottaessa siellä on ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, 'Mistä ilmansuunnasta aurinko nousee joka aamu? Mihin ilmansuuntaan se laskee illalla?',
        'Nousee idästä, laskee länteen', ['Nousee lännestä, laskee itään', 'Nousee pohjoisesta, laskee etelään', 'Nousee etelästä, laskee pohjoiseen'],
        'Aurinko nousee idästä ja laskee länteen.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['itä', 'länsi'], ['länsi', 'itä'], ['pohjoinen', 'etelä'], ['etelä', 'pohjoinen']]);
      return H.mkQ(1, 'Mikä ilmansuunta on täysin vastakkainen suunnalle "' + pack[0] + '"?',
        pack[1], [pack[0], pack[0] === 'itä' || pack[0] === 'länsi' ? 'pohjoinen' : 'itä', pack[0] === 'itä' || pack[0] === 'länsi' ? 'etelä' : 'länsi'],
        'Itä ja länsi ovat vastakkaiset, ja etelä ja pohjoinen ovat vastakkaiset.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, 'Kun seisot kasvot kohti pohjoista, mitkä kolme ilmansuuntaa ovat takanasi, vasemmalla puolellasi ja oikealla puolellasi?',
        'Takana etelä, vasemmalla länsi, oikealla itä',
        ['Takana etelä, vasemmalla itä, oikealla länsi', 'Takana itä, vasemmalla länsi, oikealla etelä', 'Takana länsi, vasemmalla etelä, oikealla itä'],
        'Kun katsot pohjoiseen: edessä on pohjoinen, takana etelä, vasemmalla länsi ja oikealla itä.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, 'Aamulla Leo seisoo kasvot kohti nousevaa aurinkoa (itää). Mikä ilmansuunta on hänen takanaan?',
        'länsi', ['itä', 'pohjoinen', 'etelä'],
        'Kun katsot itään, takanasi on täysin vastakkainen suunta eli länsi.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, 'Missä järjestyksessä kompassin ilmansuunnat tulevat myötäpäivään pohjoisesta alkaen?',
        'Pohjoinen → Itä → Etelä → Länsi', ['Pohjoinen → Länsi → Etelä → Itä', 'Pohjoinen → Etelä → Itä → Länsi', 'Itä → Pohjoinen → Länsi → Etelä'],
        'Muistisääntö myötäpäivään: "pohjoinen, itä, etelä, länsi".', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, 'Jos eksyt retkellä, mikä väline auttaa sinua tunnistamaan ilmansuunnat (pohjoinen, etelä, itä, länsi)?',
        'Kompassi', ['Viivotin', 'Vaaka', 'Mittakannu'],
        'Kompassi näyttää pohjois-eteläsuunnan Maan magneettikentän avulla.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Katso kuvaa. Aino lähtee kohteesta "' + m.S + '", kulkee kohteen "' + m.C + '" kautta kohteeseen "' + m.N + '". Mihin ilmansuuntaan hän kulkee koko ajan?',
        'pohjoinen', ['etelä', 'itä', 'länsi'],
        'Hän kulkee alhaalta suoraan ylöspäin, joten suunta on pohjoinen.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Mikä viikonpäivä on päivien ' + pl[1] + ' idässä. Silloin missä ilmansuunnassa ' + pl[1] + ' Mikä viikonpäivä on päivien ' + pl[0] + ' suunnasta katsottuna?',
        'länsi', ['itä', 'pohjoinen', 'etelä'],
        'Kun katselupaikat vaihdetaan, ilmansuunta on aina vastakkainen: ' + pl[1] + ' Mikä viikonpäivä on päivien ' + pl[0] + ' lännessä!',
        { mode: 'mc', trap: 'Vertailupisteen vaihtuessa suunta kääntyy vastakkaiseksi' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'Sofia seisoo kasvot kohti etelää. Mikä ilmansuunta on hänen oikealla puolellaan? (Varo vastaamasta automaattisesti itä!)',
        'länsi', ['itä', 'pohjoinen', 'etelä'],
        'Kun katsot etelään, olet kääntynyt puolikierroksen: vasemmalla on itä ja oikealla länsi!',
        { mode: 'mc', trap: 'Etelään katsottaessa vasen ja oikea kääntyvät' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, 'Illalla Eino seisoo kasvot kohti laskevaa aurinkoa (länttä). Mikä ilmansuunta on hänen oikealla puolellaan?',
        'pohjoinen', ['etelä', 'itä', 'länsi'],
        'Kun katsot länteen, myötäpäivään lännestä seuraava on pohjoinen, joten oikealla on pohjoinen!',
        { mode: 'mc', trap: 'Länteen katsottaessa oikealla on pohjoinen' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Katso kuvaa. Missä ilmansuunnassa "' + m.C + '” on kohteen ” ' + m.E + '" suunnasta katsottuna? (Huomaa, että keskipisteenä on "' + m.E + '"!)',
        'länsi', ['itä', 'pohjoinen', 'etelä'],
        'Kun seisot kohteessa ' + m.E + ' ja katsot kohteeseen ' + m.C + ' on vasemmalla, eli lännessä!',
        { mode: 'mc', svg: m.svg, trap: 'Keskipiste ei ole kuvan keskellä' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Katso kuvaa. Leo kulkee kohteesta "' + m.E + '" ensin kohteeseen "' + m.C + '" ja sitten kohteeseen "' + m.S + '". Mihin kahteen ilmansuuntaan hän kulkee peräkkäin?',
        'Ensin länteen, sitten etelään', ['Ensin itään, sitten etelään', 'Ensin länteen, sitten pohjoiseen', 'Ensin etelään, sitten länteen'],
        m.E + ' → ' + m.C + ' on vasemmalle (länteen), ' + m.C + ' → ' + m.S + ' on alaspäin (etelään).',
        { mode: 'mc', svg: m.svg, trap: 'Kahden peräkkäisen suunnan päättely' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, 'Talvella puhaltaa pohjoistuuli (tuuli puhaltaa pohjoisesta). Mihin ilmansuuntaan lippu lepattaa pihalla?',
        'etelä', ['pohjoinen', 'itä', 'länsi'],
        'Pohjoistuuli puhaltaa pohjoisesta kohti etelää, joten lippu lepattaa etelään!',
        { mode: 'mc', trap: 'Tuulen suunta on tulosuunta; lippu osoittaa vastakkaiseen suuntaan' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(Päättelytehtävä) Neljä kauppaa on rivissä lännestä itään: leipomo on kirjakaupan länsipuolella, lelukauppa on kirjakaupan itäpuolella ja kukkakauppa on leipomon länsipuolella. Mikä kauppa on kaikkein läntisimpänä?',
        'Kukkakauppa', ['leipomo', 'kirjakauppa', 'lelukauppa'],
        'Järjestys lännestä itään: Kukkakauppa → Leipomo → Kirjakauppa → Lelukauppa, joten läntisimpänä on kukkakauppa!',
        { mode: 'mc', trap: 'Itä–länsi-rivin moniehtoinen päättely' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(Pohdintatehtävä) Leo katsoo aluksi pohjoiseen. Hän kääntyy ensin oikealle ja sitten ympäri (taaksepäin). Mihin ilmansuuntaan hän lopulta katsoo?',
        'länsi', ['itä', 'etelä', 'pohjoinen'],
        'Kasvot pohjoiseen → käännös oikealle eli itään → käännös ympäri (vastakkainen suunta) eli länteen!',
        { mode: 'mc', trap: 'Käännös ensin oikealle ja sitten ympäri' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['omena', 'appelsiini', 'banaani', 'viinirypäle', 'Vesimeloni', 'Mansikka'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, 'henkilöä') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, 'Katso kuvan kuvadiagrammia (jokainen ● vastaa 1 oppilasta). Kuinka moni pitää hedelmästä "' + p.cats[idx] + '"?',
        p.vals[idx] + ' henkeä', [(p.vals[idx] + 1) + ' henkeä', (p.vals[idx] - 1) + ' henkeä', (p.vals[idx] + 2) + ' henkeä'],
        'Laske "' + p.cats[idx] + '"-rivin pisteet: niitä on yhteensä ' + p.vals[idx] + ' kpl = ' + p.vals[idx] + ' oppilasta.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, 'Katso kuvadiagrammia. Mikä hedelmä on oppilaiden keskuudessa suosituin?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' — yhteensä ' + mx + ' ●-merkkiä, mikä on eniten neljästä vaihtoehdosta.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, 'Katso kuvadiagrammia. Mistä hedelmästä oppilaat pitävät vähiten?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' — vain ' + mn + ' ●-merkkiä, mikä on vähiten neljästä vaihtoehdosta.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, 'Kuinka suuri ero on kuvan perusteella suosituimman ja vähiten suositun hedelmän välillä (henkilöä)?',
        (mx - mn) + ' henkeä', [(mx + mn) + ' henkeä', mx + ' henkeä', mn + ' henkeä'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' oppilasta.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, 'Kuinka monta oppilasta tähän tilastoon on yhteensä vastannut kuvan perusteella?',
        tot + ' lasta', [(tot - 2) + ' lasta', (tot + 2) + ' lasta', (tot - p.vals[0]) + ' lasta'],
        p.vals.join(' + ') + ' = ' + tot + ' oppilasta.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, 'Kuvan perusteella: "' + p.cats[0] + '” ja ” ' + p.cats[1] + '" — kuinka monta oppilasta pitää niistä yhteensä?',
        sum + ' henkeä', [Math.abs(p.vals[0] - p.vals[1]) + ' henkeä', (sum + 1) + ' henkeä', (p.vals[2] + p.vals[3]) + ' henkeä'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' oppilasta.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, 'Kuvan perusteella: "' + p.cats[1] + '” ja ” ' + p.cats[2] + '" — kuinka suuri ero niiden oppilasmäärissä on?',
        diff + ' henkeä', [(p.vals[1] + p.vals[2]) + ' henkeä', (diff + 1) + ' henkeä', Math.max(p.vals[1], p.vals[2]) + ' henkeä'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' oppilasta.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, 'Mikä hedelmä on kuvan perusteella suosiossa 2. sijalla?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        'Suurimmasta pienimpään määrät ovat 8, 6, 5 ja 3, joten 2. sijalla on 6 oppilaan ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, 'Miksi kuvadiagrammia piirrettäessä jokaisen kuvakkeen ja niiden välisten etäisyyksien täytyy olla samankokoisia?',
        'Näin rivien pituuksia voidaan verrata suoraan ilman harhaanjohtavaa vaikutelmaa',
        ['Koska suuremman määrän kuvakkeet pitää piirtää suuremmiksi', 'Vain ulkonäön vuoksi, niitä ei oikeasti tarvitse kohdistaa', 'Eri kokoisia kuvakkeita on helpompi laskea'],
        'Kun kuvakkeiden koko ja välit ovat yhtenäiset ja kohdistetut, rivien pituuksien avulla voi vertailla määriä oikein!', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['koira', 'kissa', 'Hamsteri', 'Kultakala'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, 'Kuvassa näkyvät 2B-luokan oppilaiden lemmikkien määrät (jokainen ● tarkoittaa 1 eläintä). Kuinka monta lemmikkiä oppilailla on lajia "' + cats[idx] + '"?',
        vals[idx] + ' kpl', [(vals[idx] + 1) + ' kpl', (vals[idx] - 1) + ' kpl', (vals[idx] + 2) + ' kpl'],
        'Laske kaikki ruudut kohteen ” ' + cats[idx] + '"-rivissä on yhteensä ' + vals[idx] + ' kpl.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'kpl') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['Punainen', 'Sininen', 'Keltainen', 'Vihreä'], vals = [5, 7, 5, 3];
      return H.mkQ(1, 'Katso kuvan kuvadiagrammia. Mitkä kaksi väriä ovat "yhtä suosittuja"?',
        'Punainen ja keltainen', ['Punainen ja sininen', 'Sininen ja vihreä', 'Keltainen ja vihreä'],
        'Sekä punaisella että keltaisella on 5 ●-merkkiä (5 oppilasta).',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'henkilöä') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['jalkapallo', 'koripallo', 'Uinti', 'Juoksu'], vals = [8, 4, 5, 7];
      return H.mkQ(1, 'Katso kuvaa. Kuinka moninkertainen on "jalkapallosta" pitävien määrä verrattuna "koripallosta" pitäviin?',
        '2-kertainen', ['4-kertainen', '3-kertainen', '12-kertainen'],
        'Jalkapallo 8 henkilöä ÷ koripallo 4 henkilöä = 2-kertainen.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'henkilöä') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['omena', 'appelsiini', 'banaani', 'viinirypäle'], vals = [6, 7, 4, 5];
      return H.mkQ(2, 'Katso kuvaa. Jos tänään tulee 3 uutta oppilasta, jotka pitävät "omenasta", mikä hedelmä on nyt suosituin ja kuinka moni pitää siitä?',
        'Omena, 9 oppilasta', ['Appelsiini, 7 oppilasta', 'Omena, 6 oppilasta', 'Appelsiini, 10 oppilasta'],
        'Omenasta piti alun perin 6 + 3 = 9 oppilasta, mikä ohittaa appelsiinin (7 oppilasta) ja on suurin määrä!',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'henkilöä'), trap: 'Lisätyt henkilöt muuttavat järjestystä' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['bussi', 'Metro', 'Koulubussi', 'Kävely'], vals = [5, 9, 6, 4];
      return H.mkQ(2, 'Katso kuvaa. Kuinka monta oppilasta lisää pitäisi kulkea "bussilla", jotta määrä olisi yhtä suuri kuin suosituimmassa kulkutavassa?',
        '4 oppilasta', ['5 oppilasta', '9 oppilasta', '14 oppilasta'],
        'Suosituin on metro (9 oppilasta), ja bussilla kulkee 5 oppilasta, joten erotus on 9 - 5 = 4 oppilasta.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'henkilöä'), trap: 'Erotuksen täydentäminen suurimpaan ryhmään' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['Piirtäminen', 'Tanssi', 'Laulu', 'Shakki'], vals = [7, 4, 6, 5];
      return H.mkQ(2, 'Katso kuvaa. Kuinka monta oppilasta on yhteensä niissä kerhoissa, joissa on [yli 5 oppilasta] (tasan 5 ei kuulu mukaan)?',
        '13 oppilasta', ['18 oppilasta', '22 oppilasta', '7 oppilasta'],
        '"Yli 5 oppilasta" ei sisällä shakkia, jossa on tasan 5! Mukaan tulevat vain piirtäminen (7) ja laulu (6), yhteensä 7 + 6 = 13 oppilasta!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'henkilöä'), trap: '"Yli 5" ei sisällä lukua 5' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['Aurinkoinen', 'Pilvinen', 'Sateinen', 'Myrskyinen'], vals = [8, 5, 3, 0];
      return H.mkQ(2, 'Kuvassa näkyy viimeisten 16 päivän sää. Kuinka monta päivää oli "myrskyinen"? Kuinka monta päivää aurinkoisia päiviä oli enemmän kuin sateisia?',
        'Myrskyinen 0 päivää; aurinkoisia 5 päivää enemmän kuin sateisia',
        ['Myrskyinen 1 päivä; aurinkoisia 5 päivää enemmän kuin sateisia', 'Myrskyinen 0 päivää; aurinkoisia 3 päivää enemmän kuin sateisia', 'Myrskyinen 0 päivää; aurinkoisia 11 päivää enemmän kuin sateisia'],
        'Myrskyisen rivillä ei ole merkkejä, eli 0 päivää; aurinkoiset 8 - sateiset 3 = 5 päivää enemmän.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'päivää'), trap: 'Tyhjä rivi tarkoittaa lukua 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['munatorttu', 'leipä', 'Kakku', 'keksi'], vals = [6, 5, 8, 4];
      return H.mkQ(2, 'Katso kuvaa. Kuinka monta ostajaa enemmän osti yhteensä "munatortun" ja "leivän" verrattuna "kakun" ostajiin?',
        '3 henkilöä', ['11 henkilöä', '19 henkilöä', '2 henkilöä'],
        'Munatorttu 6 + leipä 5 = 11 henkilöä; kakkua (8 henkilöä) enemmän 11 - 8 = 3 henkilöä.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'henkilöä'), trap: 'Laske ensin kaksi ryhmää yhteen ja sitten erotus kolmannesta' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['Kevät', 'Kesä', 'Syksy', 'Talvi'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, '2A-luokassa on yhteensä 26 oppilasta. Kuvassa näkyvät tänään koulussa olleiden oppilaiden lempivuodenajat (kukin valitsi 1 vuodenajan). Kuinka monta oppilasta oli tänään [poissa] eikä äänestänyt?',
        '4 lasta', ['22 oppilasta', '5 lasta', '6 oppilasta'],
        'Äänestäneet = 5 + 7 + 4 + 6 = 22 oppilasta; poissa = 26 - 22 = 4 oppilasta!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'henkilöä'), trap: 'Poissaolijoiden määrä saadaan vähentämällä kuvan määrä koko luokasta' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['kuulakärkikynä', 'Lyijykynä', 'viivoitin', 'pyyhekumi'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(Sanallinen tehtävä) Kuvassa näkyvät paperikaupan aamupäivällä myymät neljä erilaista tarviketta (jokainen ● tarkoittaa 1 kpl). Jos jokainen tuote maksaa tarjouksessa ' + p + ' euroa, kuinka paljon rahaa saatiin aamupäivällä yhteensä?',
        tot + ' €', ['18 euroa', (6 * p) + ' €', (tot + p) + ' €'],
        'Kappalemäärä yhteensä = 4 + 6 + 3 + 5 = 18 kpl; kokonaistulo = ' + p + ' × 18 = ' + tot + ' euroa.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'kpl'), trap: 'Laske kappalemäärä yhteen ja kerro kappalehinnalla' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['satukirja', 'Sarjakuvakirjat', 'Tiedekirjat'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(Sanallinen tehtävä) Ainolla on yhteensä 25 kirjaa, jotka jakautuvat neljään ryhmään: satukirjat, sarjakuvakirjat, tiedekirjat ja tietosanakirjat. Kuvaan on piirretty kolmen ensimmäisen ryhmän kirjamäärät (jokainen ● tarkoittaa 1 kirjaa). Kuinka monta "tietosanakirjaa" Ainolla on?',
        fourth + ' kirjaa', ['18 kirjaa', (fourth + 1) + ' kirjaa', (fourth - 1) + ' kirjaa'],
        'Kolme ensimmäistä yhteensä = 7 + 6 + 5 = 18 kirjaa; tietosanakirjat = 25 - 18 = ' + fourth + ' kirjaa!',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'kirjaa'), trap: 'Vähennä kolmen ryhmän määrä kokonaismäärästä neljännen ryhmän saamiseksi' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["fi"] = root.LM_MATH_BANKS_BY_LANG["fi"] || {};
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"Kirjoita luku 608 sanoin: ______","kuusisataakahdeksan",[],"Satojen paikalla on numero 6 (kuusisataa), kymmenten paikalla on 0 ja ykkösten paikalla on 8 (kahdeksan), jolloin saadaan 'kuusisataakahdeksan'. | Arvosteluohje: Kirjoitusvirheistä saa 0 pistettä.","fill","Nolla kymmenten paikalla lukua luettaessa ja kirjoitettaessa",null],[1,"Kirjoita 'kahdeksansataaviisikymmentä' numeroin: ______","850",[],"Kahdeksansataa tarkoittaa numeroa 8 satojen paikalla, viisikymmentä tarkoittaa numeroa 5 kymmenten paikalla, ja ykkösten paikalle tulee 0, jolloin saadaan 850. | Arvosteluohje: Täydet pisteet täsmälleen oikeasta vastauksesta.","fill","Loppunolla paikanpitäjänä",null],[1,"Luvussa 839: (a) numero '3' on ______ paikalla; (b) numeron '8' arvo on ______.","(a) kymmenten; (b) 800",[],"Oikealta vasemmalle lukupaikat ovat ykköset, kymmenet ja sadat. '3' on kymmenten paikalla; '8' on satojen paikalla, joten sen arvo on 800. | Arvosteluohje: Kohdista (a) ja (b) saa yhtä paljon pisteitä; jos kohtaan (b) vastaa 'sadat' luvun '800' sijaan, saa 0 pistettä.","fill","Paikan nimen ja numeron arvon sekoittaminen",null],[1,"Täydennä tyhjät kohdat sopivilla luvuilla: 574 = 70 + ______ + ______","500, 4 (missä järjestyksessä tahansa)",[],"Luku 574 koostuu luvuista 500, 70 ja 4. Koska 70 on jo annettu, jäljelle jäävät osat ovat 500 ja 4. | Arvosteluohje: Molempien kohtien on oltava oikein pisteiden saamiseksi; kaksi vastausta voivat olla kummassa tahansa järjestyksessä.","fill","Hajotelma sekoitetussa järjestyksessä",null],[1,"Järjestä seuraavat luvut suurimmasta pienimpään: 472, 742, 427, 724 (kaikkien on oltava oikein pisteiden saamiseksi)","742 > 724 > 472 > 427",[],"Vertaile ensin satojen numeroita (7 > 4) ja sen jälkeen kymmenten numeroita (742 > 724; 472 > 427). | Arvosteluohje: Luvut on järjestettävä täysin oikein suurimmasta pienimpään; yksikin väärä luku tai käänteinen järjestys tuo 0 pistettä.","fill","Kaikki tai ei mitään -järjestäminen",null],[1,"Täydennä lukujonot säännön mukaan: (a) 350, 400, ______, 500, ______; (b) 900, ______, 700, ______, 500","(a) 450, 550; (b) 800, 600",[],"(a) Laske eteenpäin lisäämällä joka kerta 50; (b) Laske taaksepäin vähentämällä joka kerta 100. | Arvosteluohje: 1 piste per tyhjä kohta.","fill","Eteenpäin ja taaksepäin laskemisen sekoittaminen",null],[1,"Mikä on suurin 3-numeroinen parillinen luku?","998",["900","990","999"],"Suurin 3-numeroinen luku on 999 (pariton). Vähentämällä siitä 1 saadaan suurin 3-numeroinen parillinen luku, 998. | Arvosteluohje: Täydet pisteet vastauksesta 998.","mc","Suurimman ja pienimmän parillisen/parittoman luvun käsite",null],[2,"Muodosta numerokorteista '0, 4, 7' pienin 3-numeroinen pariton luku: ______","407",[],"Nollaa ei voi laittaa satojen paikalle, ja parittomassa luvussa on oltava pariton numero ykkösten paikalla (vain 7 on pariton). Laitetaan siis 4 satojen paikalle, 0 kymmenten paikalle ja 7 ykkösten paikalle, jolloin saadaan 407. | Arvosteluohje: Vastauksesta '047' tai '470' saa 0 pistettä.","fill","Nolla ei voi olla satojen paikalla; parillisuus-/parittomuusehto",null],[1,"Katso helmitaulua:\n(a) Kirjoita helmitaulun näyttämä luku sanoin: ______; (b) Kymmenten paikalla oleva numero on ______, ja sen arvo on ______.","(a) kuusisataaviisi; (b) 0, 0",[],"Satojen pylväässä on 6 helmeä, kymmenten pylväässä 0 helmeä ja ykkösten pylväässä 5 helmeä, joten luku on 605, joka luetaan 'kuusisataaviisi'. | Arvosteluohje: (a) On kirjoitettava sanoin; (b) molempien kohtien on oltava oikein pisteiden saamiseksi.","fill","Tyhjä kymmentanko ja paikanpitäjänolla",{"kind":"abacus_3col","columns":["S","K","Y"],"beads":[6,0,5]}],[3,"Lisää helmitauluun (jossa on nyt luku 524) 2 helmeä niin, että saat suurimman mahdollisen 3-numeroisen parittoman luvun. Tämä luku on ______.","625",[],"Jotta luku olisi mahdollisimman suuri, helmet kannattaa lisätä ensin satojen paikalle. Koska ykkösten numero on nyt 4 (parillinen), täytyy ensin lisätä 1 helmi ykkösten paikalle luvuksi 5 (pariton) ja jäljelle jäävä 1 helmi satojen paikalle luvuksi 6, jolloin saadaan 625. | Arvosteluohje: Vastauksesta 724 (parittomuusehdon unohtaminen) saa 0 pistettä.","fill","Helmien lisääminen helmitauluun suurimman parittoman luvun muodostamiseksi",{"kind":"abacus_3col","columns":["S","K","Y"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"Ykköset: 7 + 6 = 13 (1 muistiin); Kymmenet: 8 + 5 + 1 = 14 (1 muistiin); Sadat: 4 + 3 + 1 = 8, jolloin saadaan 843. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta.","fill","Peräkkäinen muistinumero",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463; 463 + 347 = 810. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta.","fill","Kolmen 3-numeroisen luvun ketjutettu yhteenlasku",null],[1,"82 - 37 = ?","45",[],"Ykkösten paikalla 2 on pienempi kuin 7, joten lainataan 1 kymmen kymmenten paikalta: 12 - 7 = 5; kymmenten paikalla 7 - 3 = 4, joten tulos on 45. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta.","fill","Vähennyslasku lainaamalla",null],[1,"91 - 36 - 28 = ?","27",[],"Laske vasemmalta oikealle: 91 - 36 = 55; 55 - 28 = 27. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta; oppilaat laskevat usein virheellisesti ensin 36 - 28.","fill","2-numeroisten lukujen ketjutettu vähennyslasku",null],[2,"348 + □ = 523, □ = ______","175",[],"Vähennä tunnettu yhteenlaskettava summasta: 523 - 348 = 175. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta.","fill","Puuttuvan yhteenlaskettavan etsiminen",null],[2,"Mikä seuraavista lausekkeista sopii parhaiten laskun 289 + 412 tuloksen arviointiin?","300 + 400",["200 + 400","300 + 500","200 + 500"],"289 on lähimpänä lukua 300 ja 412 on lähimpänä lukua 400, joten 300 + 400 on sopivin arvio. | Arvosteluohje: Täydet pisteet vastauksesta 300 + 400.","mc","Pyöristäminen lähimpään sataan arviointia varten",null],[3,"Täydennä puuttuvat numerot allekkainlaskussa niin, että lasku on oikein: 2□7 + △68 = 645. Silloin □ = ______, △ = ______.","□ = 7, △ = 3",[],"Ykköset: 7 + 8 = 15 (merkitse 5, 1 muistiin); Kymmenet: □ + 6 + 1 päättyy numeroon 4, joten □ = 7 (1 muistiin); Sadat: 2 + △ + 1 = 6, joten △ = 3. Tarkistus: 277 + 368 = 645. | Arvosteluohje: Molempien kohtien on oltava oikein täysiin pisteisiin; yleinen virhe on unohtaa ykkösistä tullut muistinumero 1.","fill","Päättely takaperin allekkain yhteenlaskussa muistinumeron kanssa",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"Leipomo myi eilen 368 munatorttua ja tänään 275 munatorttua. Kuinka monta munatorttua myytiin yhteensä näinä kahtena päivänä?","643 munatorttua",[],"Kahtena päivänä myytyjen munatorttujen kokonaismäärä:\n368 + 275 = 643 (munatorttua)\nVastaus: Kahtena päivänä myytiin yhteensä 643 munatorttua. | Arvosteluohje: Lauseke 1,5 p, tulos 1 p, vastauslause ja yksikkö 0,5 p; väärä lauseke tuo 0 pistettä koko tehtävästä.","word","Sanallisen tehtävän arvostelusääntö",null],[1,"Kukkakaupassa oli alun perin 94 tulppaania. Aamupäivällä myytiin 28 tulppaania ja iltapäivällä 37 tulppaania. Kuinka monta tulppaania kukkakaupassa on jäljellä?","29 tulppaania",[],"Jäljellä olevien tulppaanien määrä:\n94 - 28 - 37 = 29 (tulppaania)\nVastaus: Kukkakaupassa on jäljellä 29 tulppaania. | Arvosteluohje: Pisteet oikeasta lausekkeesta; myös myytyjen laskeminen ensin yhteen ja sitten vähentäminen hyväksytään.","word","Jäännöksen laskeminen kahden myynnin jälkeen",null],[2,"Hedelmäkorissa on 24 keksiä, 38 mansikkaa ja 126 viinirypälettä. Kuinka monta hedelmää korissa on yhteensä?","164 hedelmää",[],"Keksit eivät ole hedelmiä, joten 24 on ylimääräistä tietoa.\nHedelmien kokonaismäärä: 38 + 126 = 164 (hedelmää)\nVastaus: Korissa on yhteensä 164 hedelmää. | Arvosteluohje: Jos 24 keksiä otetaan mukaan laskuun, lauseke on väärä ja koko tehtävästä saa 0 pistettä!","word","Ylimääräisen tiedon hämäys: luokittelu",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"Laske vasemmalta oikealle: 420 - 38 = 382; 382 + 75 = 457. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta; oppilaat laskevat usein virheellisesti ensin 38 + 75.","fill","Yhteen- ja vähennyslaskun yhdistelmä vasemmalta oikealle",null],[2,"84 - □ = 39, □ = ______","45",[],"Vähentäjä = Vähenevä - Erotus = 84 - 39 = 45. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta; oppilaat laskevat luvut usein virheellisesti yhteen.","fill","Puuttuvan vähentäjän etsiminen",null],[2,"Pienoismallikauppa myi eilen 178 rakennuspalikkalaatikkoa, mikä oli 36 laatikkoa vähemmän kuin tänään. Kuinka monta rakennuspalikkalaatikkoa myytiin tänään?","214 laatikkoa",[],"Eilen myytiin vähemmän kuin tänään, mikä tarkoittaa, että tänään myytiin enemmän kuin eilen, joten käytetään yhteenlaskua.\nTänään myytyjen laatikoiden määrä:\n178 + 36 = 214 (laatikkoa)\nVastaus: Tänään myytiin 214 rakennuspalikkalaatikkoa. | Arvosteluohje: Väärä lauseke (178 - 36) tuo 0 pistettä koko tehtävästä!","word","Käänteinen vertailu",null],[2,"Kun Wing Sze oli ostanut urheilukengät hintaan $245, hänelle jäi $168. Kuinka paljon rahaa Wing Szellä oli alun perin?","$413",[],"Alkuperäinen rahamäärä = Kulutettu rahamäärä + Jäljelle jäänyt rahamäärä.\nWing Szellä alun perin ollut rahamäärä:\n245 + 168 = 413 (dollaria)\nVastaus: Wing Szellä oli alun perin $413. | Arvosteluohje: Lauseke 245 - 168 tuo 0 pistettä koko tehtävästä.","word","Alkuperäisen määrän laskeminen takaperin",null],[2,"Serkku osti 45 kananmunaa. Käytettyään kaksi tusinaa kananmunia vanukkaisiin, kuinka monta kananmunaa on jäljellä?","21 kananmunaa",[],"Yksi tusina = 12 kananmunaa, joten kaksi tusinaa = 24 kananmunaa.\nJäljellä olevien kananmunien määrä: 45 - 24 = 21 (kananmunaa)\nVastaus: Jäljellä on 21 kananmunaa. | Arvosteluohje: Jos kaksi tusinaa tulkitaan luvuksi 2 tai 20, lauseke on väärä ja tuo 0 pistettä.","word","Piilotettu määrä: puoli tusinaa / kaksi tusinaa",null],[3,"Jos ★ + ★ = 16 ja ★ + ▲ = 15, niin ▲ = ?","7",["6","8","9"],"Laskusta ★ + ★ = 16 saadaan ★ = 8. Sijoittamalla tämä laskuun 8 + ▲ = 15 saadaan ▲ = 7. | Arvosteluohje: Täydet pisteet vastauksesta 7.","mc","Kuvallinen algebrallinen päättely",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"Kertotaulusta 8: 8 × 7 = 56. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta.","fill","Kertotaulun sujuvuus",null],[1,"9 × 0 = ______; jos 100 × □ = 0, niin □ = ______.","0; 0",[],"Mikä tahansa luku kerrottuna nollalla on 0; 100 kerrottuna nollalla on 0. | Arvosteluohje: 1 piste per tyhjä kohta; oppilaat vastaavat usein virheellisesti 9 tai 1.","fill","Nollalla kertomisen tulos on aina 0",null],[1,"(a) 6 × □ = 48; (b) □ × 9 = 63","(a) 8; (b) 7",[],"(a) 6 × 8 = 48, joten kirjoita 8; (b) 7 × 9 = 63, joten kirjoita 7. | Arvosteluohje: 1 piste per tyhjä kohta.","fill","Käänteinen kertotaulu",null],[1,"Millä seuraavista lausekkeista on sama tulos kuin laskulla 7 × 4?","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 tarkoittaa luvun 7 laskemista yhteen neljä kertaa, eli 7 + 7 + 7 + 7 = 28. | Arvosteluohje: Täydet pisteet vastauksesta 7 + 7 + 7 + 7.","mc","Toistuvan yhteenlaskun ja kertolaskun muuntaminen",null],[1,"Täydennä tyhjä kohta sopivalla luvulla: 9 × 4 = 4 × □, □ = ______.","9",[],"Kertolaskun vaihdantalain mukaan 9 × 4 = 4 × 9 = 36, joten kirjoita 9. | Arvosteluohje: Jos vastaukseksi kirjoitetaan 36 (tulo tekijän sijaan), saa 0 pistettä.","fill","Kertolaskun vaihdantalaki",null],[1,"Katso kuvaa ja täydennä kohdat:\n(a) ______ ryhmää, joissa kussakin ______; (b) Kertolasku: ______ × ______ = ______ tähteä.","(a) 5 ryhmää, joissa kussakin 6; (b) 6 × 5 = 30 tähteä (myös 5 × 6 hyväksytään)",[],"Jokaisella lautasella on 6 tähteä ja lautasia on yhteensä 5, eli 5 ryhmää, joissa kussakin on 6 tähteä: 6 × 5 = 30 tähteä. | Arvosteluohje: Kaikkien kohtien on oltava oikein pisteiden saamiseksi.","fill","Ryhmäkoko × ryhmien määrä -käsite",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"Täydennä kohdat kahdella sopivalla luvulla (eivät saa olla 0): 8 × ______ = 4 × ______","esim. 1 ja 2 (tai 2 ja 4, 3 ja 6, 4 ja 8 jne., missä jälkimmäinen luku on kaksinkertainen ensimmäiseen nähden)",[],"Koska 8 on kaksi kertaa 4, niin kun vasen tekijä on k, oikean tekijän on oltava 2k (esim. 8 × 3 = 4 × 6 = 24). | Arvosteluohje: Pisteet mistä tahansa nollasta poikkeavasta lukuparista, joka tekee puolista yhtä suuret.","fill","Kaksinkertaistamisen ja puolittamisen vastaavuus",null],[1,"Jokaisessa väriliitulaatikossa on 50 liitua. Kirjasto osti 6 laatikkoa. Siinä on ______ kertaa 50, mikä on yhteensä ______ liitua.","6; 300",[],"6 laatikkoa tarkoittaa 6 kertaa 50; 50 × 6 = 300 liitua. | Arvosteluohje: 1 piste per tyhjä kohta.","fill","Lukujen 50 ja 100 kerrannaiset",null],[2,"Tiedesatukirjassa on 135 sivua. Salapoliisikirjassa on 48 sivua enemmän kuin tiedesatukirjassa. Kuinka monta sivua näissä kahdessa kirjassa on yhteensä?","318 sivua",[],"Lasketaan ensin salapoliisikirjan sivumäärä: 135 + 48 = 183 (sivua)\nKahden kirjan sivumäärä yhteensä: 135 + 183 = 318 (sivua)\n(Tai lauseke: 135 + 48 + 135 = 318)\nVastaus: Kahdessa kirjassa on yhteensä 318 sivua. | Arvosteluohje: Oppilaat unohtavat hyvin usein lisätä ensimmäisen kirjan (vastaten vain 183 sivua), jolloin menettää lausekepisteet tai saa vain osittaiset välivaihepisteet.","word","Kaksivaiheinen vertailu ja yhteenlasku",null],[2,"Chun Hei ja 5 luokkatoveria ostavat kukin mehutölkin, joka maksaa $8. Heidän täytyy maksaa yhteensä $______.","48",[],"Chun Hei sekä 5 luokkatoveria tekee yhteensä 1 + 5 = 6 henkilöä; $8 × 6 = $48. | Arvosteluohje: Vastauksesta 40 (Chun Hein itsensä unohtaminen) saa 0 pistettä.","fill","Piilotettu määrä: päähenkilö ja N ystävää",null],[2,"Lok Yi harjoittelee 6 pianokappaletta joka päivä. Kuinka monta kappaletta hän harjoittelee viikossa?","42 kappaletta",[],"Viikossa on 7 päivää.\nViikossa harjoiteltujen kappaleiden määrä: 6 × 7 = 42 (kappaletta)\nVastaus: Hän harjoittelee 42 kappaletta viikossa. | Arvosteluohje: Lauseke 6 × 7 = 42 (kappaletta), täydellinen vastauslause ja yksikkö.","word","Piilotettu määrä: yksi viikko",null],[2,"Yhdessä munarullalaatikossa on 8 munarullaa ja se maksaa $15. Isä osti 4 laatikkoa. Kuinka monta munarullaa hän osti yhteensä?","32 munarullaa",[],"Tehtävässä kysytään 'kuinka monta munarullaa', joten hinta $15 on ylimääräistä tietoa.\nOstettujen munarullien kokonaismäärä: 8 × 4 = 32 (munarullaa)\nVastaus: Hän osti yhteensä 32 munarullaa. | Arvosteluohje: Jos laskee virheellisesti 15 × 4, saa koko tehtävästä 0 pistettä.","word","Ylimääräisen tiedon hämäys: hinta vs. määrä",null],[3,"Puistopolun varrella on rivissä 9 katuvaloa niin, että kahden vierekkäisen katuvalon välimatka on 5 metriä. Etäisyys 1. katuvalosta 9. katuvaloon on ______ metriä.","40",[],"9 katuvalon välissä on 9 - 1 = 8 väliä; 5 × 8 = 40 metriä. | Arvosteluohje: Yleisin virhe on laskea 5 × 9 = 45 metriä (0 pistettä).","fill","Puidenistutuksen välimatkatehtävä (N - 1)",null]],"MATH-P2-11-NOTES":[[2,"8-vuotias Tsz Long vierailee akvaariossa isänsä ja äitinsä kanssa. Aikuisen lippu maksaa $295 ja lapsen lippu maksaa $160. Kuinka paljon Tsz Longin perheen täytyy maksaa lipuista yhteensä?","$750",[],"'8-vuotias' kertoo vain, että Tsz Long tarvitsee lapsen lipun; isä ja äiti ovat 2 aikuista.\nMaksettava kokonaissumma: 295 + 295 + 160 = 750 (dollaria)\nVastaus: Tsz Longin perheen täytyy maksaa lipuista yhteensä $750. | Arvosteluohje: Yleisiä virheitä ovat vain 1 aikuisen lipun lisääminen (295 + 160) tai luvun 8 lisääminen virheellisesti laskuun.","word","Piilotettu määrä: perheenjäsenet; ylimääräinen tieto: ikä",null],[3,"Ananaspulla maksaa $6. Nyt on voimassa 'Osta 5, saat 1 ilmaiseksi' -tarjous. Isoveli haluaa ostaa 6 ananaspullaa. Hänen täytyy maksaa vain $______.","30",[],"Kun ostaa 5 pullaa, saa 1 ilmaiseksi (yhteensä 6 pullaa), joten hänen täytyy maksaa vain 5 pullasta: $6 × 5 = $30. | Arvosteluohje: Vastauksesta 36 saa 0 pistettä.","fill","Osta N, saat 1 ilmaiseksi -tarjouslogiikka",null],[1,"$24.60 on ______ dollaria ja ______ 10 sentin kolikkoa.","24, 6",[],"Desimaalipisteen edessä oleva luku on 24 dollaria, ja ensimmäinen numero pisteen jälkeen (.60 = 60 senttiä) vastaa 6 kymmenen sentin kolikkoa. | Arvosteluohje: Jos 10 sentin kolikoihin vastaa 60 luvun 6 sijaan, saa 0 pistettä.","fill","Desimaalihintalapun muuntaminen dollareiksi ja 10 sentin kolikoiksi",null],[1,"Maitotölkki maksaa $20. Siu Ki maksaa käyttäen vain $5 kolikoita. Hänen täytyy maksaa ______ kappaletta $5 kolikkoa.","4",[],"5 × 4 = 20, joten hänen täytyy maksaa 4 kappaletta $5 kolikkoa. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta.","fill","Tarvittavien kolikoiden laskeminen",null],[1,"Tuore maito maksaa $14 tölkiltä ja voileipä maksaa $19 kappaleelta. Äiti maksaa $50 ostaessaan yhden maitotölkin ja yhden voileivän. Kuinka paljon hänen pitäisi saada vaihtorahaa?","$17",[],"Vaihtoraha, jonka hänen pitäisi saada:\n50 - 14 - 19 = 17 (dollaria)\nVastaus: Hänen pitäisi saada $17 vaihtorahaa. | Arvosteluohje: On mainittava 'vaihtorahaa'; lausekkeen on oltava oikein pisteiden saamiseksi.","word","Kaksivaiheinen ketjutettu vähennyslasku vaihtorahaa varten",null],[2,"Reppu maksaa $288, juomapullo maksaa $165 ja eväsrasia maksaa $215. Tsz Hinillä on $400. Mitkä kaksi tuotetta hän voi ostaa samalla kertaa?","Juomapullo ja eväsrasia",[],"Tarkista jokainen pari: reppu + juomapullo = $453 (ylittää $400); reppu + eväsrasia = $503 (ylittää $400); juomapullo + eväsrasia = $165 + $215 = $380 (≤ $400). | Arvosteluohje: Molempien tuotteiden on oltava oikein pisteiden saamiseksi.","fill","Budjettiyhdistelmän tarkistaminen",null]],"MATH-P2-08-METER":[[2,"Täydennä tyhjät kohdat käyttäen yksinkertaista tai yhdistettyä yksikköä: (a) 4 m 7 cm = ______ cm; (b) 325 cm = ______ m ______ cm.","(a) 407; (b) 3, 25",[],"1 m = 100 cm. (a) 400 + 7 = 407 cm; (b) 325 = 300 + 25 = 3 m 25 cm. | Arvosteluohje: Kohdassa (a) oppilaat kirjoittavat hyvin helposti 47 cm (unohtaen nollan paikanpitäjänä); jokaisen alakohdan kaikkien osien on oltava oikein.","fill","Yhdistettyjen yksiköiden muunnos nollapaikanpitäjällä",null],[1,"Täydennä tyhjät kohdat sopivilla pituuden yksiköillä (cm / m): (a) Luokkahuoneen ovi on noin 210 ______ korkea; (b) Normaali koripallokenttä on noin 28 ______ pitkä.","(a) cm; (b) m",[],"Ovi on noin 2 m korkea, mikä on noin 210 cm (210 m olisi aivan liian korkea); koripallokenttä on noin 28 m pitkä. | Arvosteluohje: 1 piste per tyhjä kohta; on käytettävä metrijärjestelmän vakioyksiköitä (senttimetri / metri).","fill","Arkielämän pituustaju (senttimetrit vs. metrit)",null],[1,"Mikä seuraavista mittavälineistä sopii parhaiten koulun pihan juoksuradan pituuden mittaamiseen?","Mittapyörä",["Senttimetriviivain","Metriviivain","Mittanauha"],"Pihan juoksurata on pitkä ja siinä on kaarteita, joten mittapyörä on sopivin väline sen mittaamiseen. | Arvosteluohje: Täydet pisteet vastauksesta Mittapyörä.","mc","Sopivan mittavälineen valitseminen",null],[2,"Katso tarkasti viivainkuvaa:\n(a) Huopakynä on ______ cm pitkä; (b) Paperiliitin on ______ cm lyhyempi kuin huopakynä.","(a) 9; (b) 5",[],"Huopakynä alkaa kohdasta 2 cm eikä kohdasta 0 cm, joten sen pituus on 11 - 2 = 9 cm; erotus on 9 - 4 = 5 cm. | Arvosteluohje: Jos kohtaan (a) lukee suoraan loppukohdan 11 cm, saa 0 pistettä.","fill","Mittaaminen viivaimen muusta kohdasta kuin nollasta",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"Huopakynä","startCm":2,"endCm":11},{"name":"Paperiliitin","startCm":0,"endCm":4}]}],[1,"Yksi Ming Hinin jalkateristä on noin 18 cm pitkä. Hän mittaa kenkäkaapin pituuden jalkaterillään, ja se on tasan 5 jalkaterän mittaa pitkä. Kenkäkaappi on noin ______ cm pitkä.","90",[],"18 × 5 = 90 (tai 18 + 18 + 18 + 18 + 18 = 90) cm. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta.","fill","Pituuden arvioiminen epävirallisella yksiköllä",null],[1,"Järjestä seuraavat esineet paksuimmasta ohuimpaan niiden todellisen paksuuden mukaan (kirjoita kirjaimet; kaikkien on oltava oikein pisteiden saamiseksi):\nA. Nenäliinalaatikko  B. Octopus-kortti  C. Matematiikan oppikirja","A > C > B",[],"Nenäliinalaatikko on paksuin, sen jälkeen tulee matematiikan oppikirja, ja Octopus-kortti on ohuin. | Arvosteluohje: Kaikkien on oltava oikein pisteiden saamiseksi.","fill","Arkiesineiden paksuusjärjestys; kaikki tai ei mitään",null]],"MATH-P2-09-TIME3":[[1,"Kirjoita kellotaulun näyttämä aika:\n______ : ______ (tunteina ja minuutteina)","4:48 (4 tuntia 48 minuuttia)",[],"Tuntiviisari on ohittanut luvun 4, mutta ei ole vielä saavuttanut lukua 5, joten tunti on 4; minuuttiviisari on 3 pientä väliä luvun 9 (45 minuuttia) jälkeen, mikä on 48 minuuttia. | Arvosteluohje: Oppilaat lukevat tämän hyvin helposti väärin ajaksi 5:48 (0 pistettä koko tehtävästä).","fill","Seuraavan tunnin lukeminen väärin, kun minuuttiviisari on lähellä lukua 12",{"kind":"analog_clock","hour":4,"minute":48}],[1,"Sze Wing alkoi syödä aamiaista klo 7:16 ap. ja lopetti klo 7:49 ap. Hän käytti aamiaisen syömiseen ______ minuuttia.","33",[],"49 - 16 = 33 minuuttia. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta.","fill","Aikaväli saman tunnin sisällä",null],[1,"1 tunti ja 35 minuuttia on yhteensä ______ minuuttia.","95",[],"1 tunti = 60 minuuttia; 60 + 35 = 95 minuuttia. | Arvosteluohje: Kymmenjärjestelmän virheellisestä käytöstä ja vastauksesta 135 minuuttia saa 0 pistettä.","fill","Tuntien muuntaminen minuuteiksi (60-järjestelmä)",null]],"MATH-P2-10-AMPM":[[2,"Konsertti alkaa klo `11:25 ap.` ja kestää 1 tunnin ja 45 minuuttia. Konsertti päättyy klo ______ (merkitse ap. tai ip.).","1:10 ip.",[],"25 min + 45 min = 70 min = 1 tunti 10 minuuttia; klo 11:00 ap. + 1 tunti + 1 tunti 10 minuuttia = 1:10 ip. | Arvosteluohje: Kaikkien osien on oltava oikein; ap.:n vaihtamisen ip.:ksi unohtaminen vähentää pisteitä tai tuo 0 pistettä.","fill","Keskipäivän ylittäminen (ap. -> ip.) ja 60-järjestelmän muistinumero",null],[1,"(a) Vuosi 2024 on karkausvuosi. Tässä vuodessa on ______ päivää, helmikuussa on ______ päivää, ja seuraava karkausvuosi on ______.\n(b) Viikon ensimmäinen päivä on ______; klo 12 ______ on vuorokauden loppu (täydennä 'keskipäivällä' tai 'keskiyöllä').","(a) 366, 29, 2028; (b) sunnuntai, keskiyöllä",[],"Karkausvuodessa on 366 päivää (helmikuussa 29 päivää) ja se toistuu joka 4. vuosi (2024 + 4 = 2028); tämän opetussuunnitelman mukaan viikon ensimmäinen päivä on sunnuntai; klo 12 keskiyöllä on vuorokauden loppu. | Arvosteluohje: 1 piste per tyhjä kohta.","fill","Tavallinen vuosi, karkausvuosi ja kalenteritiedot",null],[2,"Koulu järjestää 4-päiväiset kirjamessut, jotka alkavat 14. toukokuuta. Kirjamessujen viimeinen päivä on ______.","17. toukokuuta",[],"Alkupäivä mukaan lukien laskettuna: 14., 15., 16. ja 17. toukokuuta tekevät 4 päivää (14 + 4 - 1 = 17). | Arvosteluohje: Oppilaat vastaavat yleisimmin 18. toukokuuta (14 + 4), mikä tuo 0 pistettä.","fill","Päivien laskeminen molemmat päätepisteet mukaan lukien (lisää päivät miinus 1)",null],[3,"Tiedemuseo on suljettu huoltotöiden vuoksi 30. heinäkuuta – 2. elokuuta. Tiedemuseo on suljettu yhteensä ______ päivää.","4",[],"Heinäkuussa on 31 päivää, joten suljetut päivät ovat 30. heinäkuuta, 31. heinäkuuta, 1. elokuuta ja 2. elokuuta eli yhteensä 4 päivää. | Arvosteluohje: Muista, että heinäkuussa on 31 päivää (jos sen olettaa 30-päiväiseksi, jää 1 päivä puuttumaan).","fill","Päivien laskeminen kuukauden vaihteen yli molemmat päivät mukaan lukien",null],[2,"Katso toukokuun 2026 kalenteria (1. toukokuuta on perjantai, ja kuukaudessa on 31 päivää):\n(a) Tämän kuukauden toinen lauantai on ______;\n(b) Toukokuussa on ______ perjantaita.","(a) 9. toukokuuta; (b) 5",[],"1. toukokuuta on perjantai, joten lauantait ovat 2., 9., 16., 23. ja 30. toukokuuta (toinen niistä on 9. toukokuuta); perjantait ovat 1., 8., 15., 22. ja 29. toukokuuta, eli yhteensä 5 perjantaita. | Arvosteluohje: Kummankin alakohdan on oltava täysin oikein pisteiden saamiseksi.","fill","Kalenterin viikonpäiväpäättely; kaikki tai ei mitään",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"Katso tarkasti seuraavia kirjaimia: `H  O  P  T  S  B` (kaikkien on oltava oikein pisteiden saamiseksi)\n(a) Vain suorista viivoista muodostuvat kirjaimet: ______; (b) Sekä suorista että kaarevista viivoista muodostuvat kirjaimet: ______.","(a) H, T; (b) P, B",[],"H ja T muodostuvat vain suorista viivoista; O ja S muodostuvat vain kaarevista viivoista; P ja B sisältävät sekä suoria että kaarevia viivoja. | Arvosteluohje: Yhdenkin kirjaimen puuttuminen tai ylimääräisen kirjaimen lisääminen alakohdassa tuo 0 pistettä.","fill","Kaikki tai ei mitään -luokittelu",null],[1,"Kirjoita kaikki alla olevat kirjaimet, joissa on kohtisuoria viivoja (kaikkien on oltava oikein pisteiden saamiseksi): `A  E  L  N  H  S`","E, L, H",[],"Kirjaimissa E, L ja H on vaaka- ja pystyviivoja, jotka kohtaavat suorassa kulmassa (kohtisuorat viivat); A:ssa ja N:ssä viistot viivat kohtaavat, ja S on kaareva. | Arvosteluohje: Kaikkien on oltava oikein pisteiden saamiseksi.","fill","Kohtisuorien viivojen tunnistaminen",null]],"MATH-P2-13-ANGLES":[[1,"Vertaile alla olevien kolmen kulman suuruuksia ja järjestä ne suurimmasta pienimpään (kirjoita kirjaimet; kaikkien on oltava oikein pisteiden saamiseksi):\n______ > ______ > ______","B > C > A",[],"Kulman suuruus riippuu siitä, kuinka paljon sen kaksi kylkeä aukeavat, ei kylkien pituudesta. Tylppä kulma B (125°) > suora kulma C (90°) > terävä kulma A (55°). | Arvosteluohje: Kaikkien on oltava oikein pisteiden saamiseksi; terävä kulma on piirretty tarkoituksella pidemmillä kyljillä käsitteen todellisen ymmärtämisen testaamiseksi.","fill","Kulman suuruus on riippumaton kylkien pituudesta; kaikki tai ei mitään",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"Katso kuvan nelikulmiota:\nTässä kuviossa on ______ suoraa kulmaa, ______ terävää kulmaa ja ______ tylppää kulmaa.","2, 1, 1",[],"Ylävasen ja alavasen kulma ovat suoria kulmia (2), yläoikea kulma on tylppä kulma (1) ja alaoikea kulma on terävä kulma (1). | Arvosteluohje: 1 piste per tyhjä kohta.","fill","Monikulmion sisäkulmien laskeminen kulmatyypin mukaan",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"Minä seuraavista tasatunneista kellon tuntiviisari ja minuuttiviisari muodostavat terävän kulman?","klo 2",["klo 3","klo 5","klo 6"],"Klo 2 viisareiden välissä on 2 isoa väliä (60°, terävä kulma); klo 3 muodostaa 90° suoran kulman; klo 5 muodostaa 150° tylpän kulman; klo 6 muodostaa 180° oikokulman. | Arvosteluohje: Täydet pisteet vastauksesta klo 2.","mc","Kellon viisareiden muodostamat terävät, suorat ja tylpät kulmat",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"Viisikulmaisessa pyramidissa on yhteensä ______ tahkoa. Sen pohja on ______ ja kaikki sen sivutahkot ovat ______.","6, viisikulmio, kolmioita",[],"n-kulmaisessa pyramidissa on n + 1 tahkoa (1 n-kulmainen pohja + n kolmiomaista sivutahkoa), joten viisikulmaisessa pyramidissa on 6 tahkoa. | Arvosteluohje: 1 piste per tyhjä kohta.","fill","Pyramidin tahkojen lukumäärä ja pohjan muoto",null],[1,"Kuusikulmaisessa prismassa on yhteensä ______ tahkoa. Sen molemmat pohjat ovat ______ ja sen sivutahkot ovat ______.","8, kuusikulmioita, suorakulmioita (tai nelikulmioita)",[],"n-kulmaisessa prismassa on n + 2 tahkoa (2 n-kulmaista pohjaa + n suorakulmaista sivutahkoa), joten kuusikulmaisessa prismassa on 8 tahkoa. | Arvosteluohje: 1 piste per tyhjä kohta.","fill","Prisman tahkojen lukumäärä sekä pohja- ja sivutahkojen ominaisuudet",null],[2,"Askartelutunnilla on 1 kuusikulmainen kortti ja 6 kolmiomaista korttia. Kun ne liitetään yhteen, mikä 3D-kappale niistä muodostuu? ______.","kuusikulmainen pyramidi",[],"1 kuusikulmio pohjana ja 6 kolmiota sivutahkoina muodostavat kuusikulmaisen pyramidin. | Arvosteluohje: On kirjoitettava selvästi 'kuusikulmainen pyramidi' (pelkkä 'pyramidi' ei tuo täysiä pisteitä).","fill","3D-kappaleen tunnistaminen sen 2D-tahkojen perusteella",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"Millä seuraavista 3D-kappaleista on 'vain kaareva pinta eikä lainkaan tasaisia tahkoja', ja se voi pyöriä mihin suuntaan tahansa?","Pallo",["Lieriö","Kartio","Kolmikulmainen prisma"],"Lieriöllä on 2 tasaista tahkoa ja 1 kaareva pinta; kartiolla on 1 tasainen tahko ja 1 kaareva pinta; vain pallolla on pelkästään kaareva pinta. | Arvosteluohje: Täydet pisteet vastauksesta Pallo.","mc","3D-kappaleiden kaarevat pinnat ja vierimisominaisuudet",null],[1,"Katso kuvioita ja luokittele ne (kaikkien on oltava oikein pisteiden saamiseksi):\n(a) Nelikulmiot: ______; (b) Viisikulmiot: ______; (c) Kuusikulmiot: ______.","(a) B, E; (b) C; (c) D",[],"Sekä neliössä että suorakulmiossa on 4 suoraa sivua, joten molemmat ovat nelikulmioita (laajan määritelmän mukaisesti). | Arvosteluohje: Jos neliö B jää pois kohdasta (a), saa 0 pistettä.","fill","Laaja joukkomääritelmä: neliö on nelikulmio",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"Sum Yu seisoo kasvot länteen päin. Hänen selkänsä on kohti ______.","itää",[],"Itä on lännen vastakkainen ilmansuunta ja etelä on pohjoisen vastakkainen ilmansuunta; kun kasvot ovat länteen päin, selkä on itään päin. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta.","fill","Vastakkaiset ilmansuunnat",null],[2,"Long Hin katsoo itään päin. Käännyttyään suoran kulman verran oikealle hän katsoo kohti ______.","etelää",[],"Järjestys myötäpäivään on pohjoinen → itä → etelä → länsi. Kun katsoo itään ja kääntyy oikealle (myötäpäivään) 90°, katsoo etelään päin. | Arvosteluohje: Täydet pisteet oikeasta vastauksesta; oppilaat sekoittavat usein vasemmalle ja oikealle kääntymisen.","fill","Ilmansuunta vasemmalle/oikealle tehdyn neljänneskäännöksen jälkeen",null],[2,"Katso naapuruston karttaa (pohjoinen on ylhäällä):\n[Ylärivi: Kirjasto, Puisto, Uimahalli | Keskirivi: Posti, Keskusaukio, Koulu | Alarivi: Leipomo, Metroasema, Supermarket]\n(a) Koulu on Keskusaukiosta ______;\n(b) Keskusaukio on Metroasemasta ______;\n(c) Siu Ching lähtee Leipomosta, kävelee 1 ruudun itään ja sitten 2 ruutua pohjoiseen. Hän saapuu kohteeseen ______.","(a) itään; (b) pohjoiseen; (c) Puisto",[],"(a) Kun Keskusaukio on vertailukohtana, Koulu on oikealla eli idässä; (b) Kun Metroasema on vertailukohtana, Keskusaukio on sen yläpuolella eli pohjoisessa; (c) Leipomosta itään kävelemällä pääsee Metroasemalle, ja siitä 2 ruutua pohjoiseen kävelemällä kuljetaan Keskusaukion ohi ja saavutaan Puistoon. | Arvosteluohje: 1 piste per alakohta; kohdassa (b) yleinen virhe on kääntää vertailupiste toisin päin ja vastata 'etelään'.","fill","Vertailupisteen kääntämisen ansa",{"kind":"grid_map_4dir","northArrow":"up","grid":[["Kirjasto","Puisto","Uimahalli"],["Posti","Keskusaukio","Koulu"],["Leipomo","Metroasema","Supermarket"]]}]],"MATH-P2-17-PICTO":[[1,"Katso tarkasti kuvadiagrammia 'Luokan 2B suosituimmat kerhoharrastukset' (jokainen kuvake vastaa 1 oppilasta): Sulkapallo 7, Piirtäminen 9, Uinti 6, Shakki 4, Pyöräily 5.\n(a) Suosituin harrastus on ______, ja siitä pitää ______ oppilasta;\n(b) Piirtämisestä pitää ______ oppilasta enemmän kuin shakista;\n(c) Luokalla 2B on yhteensä ______ oppilasta.","(a) Piirtäminen, 9; (b) 5; (c) 31",[],"(a) Suosituin harrastus on Piirtäminen (9 oppilasta); (b) 9 - 4 = 5 oppilasta; (c) 7 + 9 + 6 + 4 + 5 = 31 oppilasta. | Arvosteluohje: 1 piste per tyhjä kohta.","fill","Kokonaismäärän laskeminen yhteen unohtamatta yhtään ryhmää",{"kind":"pictogram_1to1","title":"Luokan 2B suosituimmat kerhoharrastukset","unitPerIcon":1,"items":[{"label":"Sulkapallo","count":7},{"label":"Piirtäminen","count":9},{"label":"Uinti","count":6},{"label":"Shakki","count":4},{"label":"Pyöräily","count":5}]}],[3,"Katso hedelmäkojun kuvadiagrammia (jokainen kuvake vastaa 1 hedelmää: Omenat 8, Appelsiinit 6, Päärynät 5, Mangot 9). Jos iltapäivällä myydään vielä 4 appelsiinia lisää, mitä hedelmää on myyty koko päivän aikana eniten? Kuinka monta niitä on myyty yhteensä?","Appelsiinit, 10",[],"Alun perin myytiin 6 appelsiinia; kun iltapäivällä lisätään 4 appelsiinia, saadaan 10 appelsiinia, mikä ylittää mangot (9) ja nousee suurimmaksi määräksi. | Arvosteluohje: Molempien osien on oltava oikein pisteiden saamiseksi.","fill","Kuvadiagrammi yhdistettynä ehdolliseen päättelyyn",{"kind":"pictogram_1to1","title":"Hedelmäkojussa aamupäivällä myydyt hedelmät","unitPerIcon":1,"items":[{"label":"Omenat","count":8},{"label":"Appelsiinit","count":6},{"label":"Päärynät","count":5},{"label":"Mangot","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "fi") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
