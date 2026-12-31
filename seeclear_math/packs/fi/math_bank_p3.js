(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['fi']=r.LM_MATH_BANKS_BY_LANG['fi']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
   P3 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG3 = {
    // 1. 五位數算柱圖（萬、千、百、十、個，零數字劇透）
    abacus5: function (digits) {
      var labels = ['KT', 'tuhat', 'sata', 'Kymmenet', 'Ykköset'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'pyyhekumi') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Yläpuoli A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Alapuoli C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">P</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Henkilömäärä') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, 'Katso kuvan helmitaulun helmiä ja kirjoita niiden esittämä viisinumeroinen luku (numeroina):',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Laske helmien määrä vasemmalta oikealle kymmentuhansista, tuhansista, sadoista, kymmenistä ja ykkösistä (tyhjään tankoon merkitään 0), jolloin saadaan ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', 'kolmekymmentätuhatta neljäsataaviisi', 'kolmetuhatta neljäsataaviisi', 'kolmekymmentätuhatta neljäsataaviisikymmentä', 'kolmekymmentäneljätuhatta viisi'],
        ['50 082', 'viisikymmentätuhatta kahdeksankymmentäkaksi', 'viisikymmentätuhatta nolla kahdeksankymmentäkaksi', 'viisikymmentätuhatta kahdeksansataakaksi', 'viisikymmentäkahdeksantuhatta kaksi'],
        ['74 006', 'seitsemänkymmentäneljätuhatta kuusi', 'seitsemänkymmentäneljätuhatta nolla kuusi', 'seitsemänkymmentätuhatta neljäsataakuusi', 'seitsemäntuhatta neljäsataakuusi'],
        ['80 310', 'kahdeksankymmentätuhatta kolmesataakymmenen', 'kahdeksantuhatta kolmesataakymmenen', 'kahdeksankymmentätuhatta kolmesataayksi', 'kahdeksankymmentäkolmetuhatta kymmenen']
      ]);
      return H.mkQ(1, 'Kirjoita viisinumeroinen luku "' + pack[0] + '” sanoin:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Peräkkäisiä nollia keskellä tai nollia lopussa ei lueta erikseen sanoiksi, joten luku luetaan "' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['neljäkymmentätuhatta kuusikymmentä', '40 060', '40 600', '4 060', '40 006'],
        ['kuusikymmentäviisituhatta kolme', '65 003', '65 030', '60 503', '6 503'],
        ['yhdeksänkymmentätuhatta kahdeksansataayksi', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, 'Kirjoita luku ” ' + pack[0] + '" numeroina:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Kohdista viisi lukupaikkaa (kymmentuhannet, tuhannet, sadat, kymmenet ja ykköset) ja merkitse tyhjiin kohtiin 0, jolloin saadaan ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, 'Mikä neljästä luvusta ” ' + num + '” numero ” ' + d1 + '" on missä lukupaikassa?',
        'Kymmentuhannet', ['Tuhatpaikka', 'Satapaikka', 'Satatuhansien paikka'],
        'Viides numero oikealta on kymmentuhansien paikalla, joten ' + d1 + ' on kymmentuhansien paikalla.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, 'Mikä neljästä luvusta ” ' + num + '” numero ” ' + a + '” – mikä on sen arvo?',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' on kymmentuhansien paikalla, mikä tarkoittaa ' + a + ' kymmentä tuhatta eli ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, 'Laske: ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        'Tuhansien ja kymmenien paikalla ei ole numeroa, joten niihin merkitään 0. Yhdistettynä saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Luku 10 000 on yhtä suuri kuin kuinka monta lukua "' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100 kpl' : '10 lukua', isHun ? ['10 lukua', '1 000 kpl', '10 000 kpl'] : ['100 kpl', '1 000 kpl', '1 kpl'],
        isHun ? '100 × 100 = 10 000, joten lukuja 100 on 100 kpl.' : '10 × 1 000 = 10 000, joten lukuja 1 000 on 10 kpl.', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'Laske eteenpäin lisäämällä joka askeleella 1 000: ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ', □. Mikä luku kuuluu ruutuun?',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        'Lisää tuhansiin 1, jolloin saadaan ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, 'Vertaa lukuja ” ' + a + '” ja ” ' + b + '” – kumpi luku on suurempi?',
        String(b), [String(a), 'Luvut ovat yhtä suuret', 'Ei voida verrata'],
        'Kymmentuhannet ovat samat, vertaile tuhansia: luvun ' + b + ' tuhansien paikalla on 1, joka on suurempi kuin luvun ' + a + ' tuhansien paikalla oleva 0, joten ' + b + ' on suurempi.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, 'Kuinka paljon "pienin viisinumeroinen luku" on suurempi kuin "suurin nelinumeroinen luku"?',
        '1', ['10', '100', '1 000'],
        'Pienin viisinumeroinen luku on 10 000 ja suurin nelinumeroinen luku on 9 999. Erotus on 10 000 - 9 999 = 1.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, 'Mikä on suurin viisinumeroinen parillinen luku?',
        '99 998', ['99 999', '98 764', '10 000'],
        'Suurin viisinumeroinen luku on 99 999 (pariton). Vähentämällä 1 saadaan suurin viisinumeroinen parillinen luku 99 998.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'Luku muodostuu ' + w + ' kymmenestä tuhannesta ja ' + h + ' sadasta. Mikä tämä luku on?',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' kymmentä tuhatta on ' + (w * 10000) + '，' + h + ' sataa on ' + (h * 100) + ', yhteensä on ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, 'Missä seuraavista viisinumeroisista luvuista ei ääneen luettaessa tarvitse lausua yhtään "nollaa"?',
        '45 000', ['40 500', '45 005', '40 050'],
        'Vain lopussa olevia nollia ei lausuta: 45 000 luetaan "neljäkymmentäviisituhatta"; kolmessa muussa luvussa on keskellä 0, joten "nolla" on lausuttava!',
        { mode: 'mc', trap: 'Keskellä oleva nolla lausutaan, lopussa olevaa ei' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, 'Muodosta pienin viisinumeroinen luku käyttämällä numerokortteja 0, 2, 5, 7 ja 9 kutakin kerran. Mikä on vastaus? (Varo: ensimmäinen numero ei voi olla 0!)',
        '20 579', ['02 579', '25 790', '20 759'],
        'Kymmentuhansien paikalle ei voi laittaa nollaa, joten sinne laitetaan pienin nollasta poikkeava numero 2, tuhansien paikalle heti 0 ja loput pienimmästä suurimpaan: 20 579!',
        { mode: 'fill', trap: 'Pienimmän viisinumeroisen luvun alussa ei voi olla 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, 'Muodosta suurin pariton viisinumeroinen luku käyttämällä numerokortteja 0, 3, 4, 7 ja 8 kutakin kerran. Mikä on vastaus?',
        '87 403', ['87 430', '87 340', '84 703'],
        'Järjestä ensin suurimmasta pienimpään: 87 430 (parillinen), mutta tehtävässä kysytään paritonta lukua, joten pienin pariton numero 3 siirretään ykkösten paikalle, jolloin saadaan 87 403!',
        { mode: 'fill', trap: 'Suurimman parittoman viisinumeroisen luvun ykkösten paikkaa on säädettävä' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, 'Aseta kaikki 5 helmeä viisitankoiseen helmitauluun (kymmentuhannet, tuhannet, sadat, kymmenet, ykköset). Mikä on pienin viisinumeroinen luku, jonka näin voi esittää?',
        '10 004', ['50 000', '10 040', '00 005'],
        'Viisinumeroisessa luvussa kymmentuhansien tangossa on oltava vähintään 1 helmi, ja loput 4 laitetaan ykkösten tankoon pienimmän luvun saamiseksi: 10 004!',
        { mode: 'fill', trap: 'Pienin viisinumeroinen luku helmitaululla (kymmentuhansiin vähintään 1 helmi)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Järjestä luvut 60 509, 65 009, 60 590 ja 65 090 suurimmasta pienimpään (pisteet vain täysin oikeasta järjestyksestä):',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'Vertaa ensin tuhansia (5 > 0), sitten kymmeniä ja ykkösiä, jolloin saadaan 65 090 > 65 009 > 60 590 > 60 509.',
        { mode: 'mc', trap: 'Lähes samannumeroisten viisinumeroisten lukujen järjestäminen' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, 'Mikä neljästä luvusta ” ' + num + '", mikä on kymmentuhansien paikalla olevan numeron "' + d + '" ja satojen paikalla olevan numeron "' + d + '" edustamien arvojen erotus?',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        'Kymmentuhansien paikan ' + d + ' tarkoittaa lukua ' + (d * 10000) + ', satojen paikan ' + d + ' tarkoittaa lukua ' + (d * 100) + ', erotus on ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: 'Saman numeron eri paikka-arvojen erotus (ei 0!)' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(Pohdintatehtävä) Alkaen luvusta "' + n + '", vähennetään joka kerta 1 ja lasketaan taaksepäin ' + back + ' kertaa (eli ' + n + ' − ' + back + '). Mihin viisinumeroiseen lukuun päädytään?',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        'Peräkkäinen lainaaminen kymmentuhansien yli: ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: 'Peräkkäinen lainaaminen kymmentuhansien yli (täydennys 999)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(Pohdintatehtävä) Muodosta lukua 50 000 lähimpänä oleva viisinumeroinen luku käyttämällä numerokortteja 1, 4, 6, 8 ja 9 kutakin kerran. Mikä on vastaus?',
        '49 861', ['61 489', '48 961', '49 681'],
        'Luvun 50 000 alapuolella lähin on 49 861 (erotus vain 139); yläpuolella lähin on 61 489 (erotus 11 489), joten 49 861 on lähimpänä!',
        { mode: 'mc', trap: 'Lähintä lukua etsittäessä verrattava sekä ylä- että alapuolisia ehdokkaita' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        'Kohdista ykkösistä alkaen, laske yhteen ja muista muistinumerot: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        'Kohdista numerot ja vähennä ykkösistä alkaen lainaten: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + ', ja lisätään ' + c + ' saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        'Vasemmalta oikealle: ' + a + ' − ' + b + ' = ' + (a - b) + ', ja lisätään ' + c + ' saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, 'Mikä seuraavista tasatuhansista on lähimpänä laskun "' + a + ' + ' + b + '" tulosta?',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', noin ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, 'Arvioi laskun "' + a + ' − ' + b + '" tulos. Mikä luku on lähimpänä?',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', erotus on noin ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' = (Muista kohdistaa ykköset ykkösten alle!)',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        'Kohdista kolminumeroisen luvun sadat nelinumeroisen luvun satojen kanssa ja laske yhteen: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'Näppärä laskutapa: ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'Laske ensin 998 kuin se olisi 1000, ja vähennä sitten liikaa lisätty 2: ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'Isä osti ' + p1 + ' euron tabletin ja ' + p2 + ' euron tulostimen. Kuinka monta euroa hänen on maksettava yhteensä?',
        tot + ' €', [(tot - 100) + ' €', (tot + 100) + ' €', Math.abs(p1 - p2) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euroa.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'Kirjamessuilla kävi lauantaina ' + sat + ' henkilöä ja sunnuntaina ' + sun + ' henkilöä. Kuinka monta kävijää lauantaina oli enemmän kuin sunnuntaina?',
        diff + ' henkeä', [(sat + sun) + ' henkeä', (diff + 100) + ' henkeä', (diff - 100) + ' henkeä'],
        sat + ' − ' + sun + ' = ' + diff + ' oppilasta.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'Täydennä: □ + ' + a + ' = ' + b + ', mikä luku kuuluu ruutuun □?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'Äidillä on 4 000 euroa, ja hän haluaa ostaa ' + p1 + ' euron työpöydän ja ' + p2 + ' euron kirjahyllyn. Arvioi, riittävätkö hänen rahansa? Kuinka monta euroa jää yli tai puuttuu?',
        'Riittää, yli jää 60 euroa', ['Ei riitä, puuttuu 60 euroa', 'Riittää, yli jää 160 euroa', 'Ei riitä, puuttuu 140 euroa'],
        '1 890 + 2 050 = 3 940 euroa < 4 000 euroa, joten raha riittää ja yli jää 4 000 - 3 940 = 60 euroa.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, 'Laske: ' + th + ' − ' + sub + ' = (Varo peräkkäistä lainaamista keskellä olevien nollien yli!)',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        'Lainaa tuhansista 1, jolloin saadaan 990 + 10 (sadat 9, kymmenet 9, ykköset 10) ja vähennä numero kerrallaan: ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Peräkkäisessä lainauksessa tasatuhansista unohdettiin muuttaa keskimmäiset luvuiksi 9' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Ykköset eivät riitä, joten lainataan 1 tuhansista; sadat ja kymmenet muuttuvat nollasta yhdeksäksi: ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Lainaus kahden keskellä olevan nollan yli' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, 'Hedelmätarhassa korjattiin tänä vuonna ' + a + ' omenaa, mikä on ' + diff + ' omenaa enemmän kuin viime vuonna. Kuinka monta omenaa korjattiin viime vuonna?',
        b + ' kpl', [(a + diff) + ' kpl', (b + 100) + ' kpl', (b - 100) + ' kpl'],
        'Tänä vuonna oli enemmän kuin viime vuonna, eli viime vuonna oli vähemmän, joten käytetään vähennyslaskua: ' + a + ' − ' + diff + ' = ' + b + ' omenaa (älä laske yhteen pelkän "enemmän"-sanan takia!).',
        { mode: 'fill', trap: 'Käänteinen vertailu: "enemmän" vaatii vähennyslaskun' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, 'Laske: ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        'Laske ensin sulkeiden sisällä oleva ' + b + ' + ' + c + ' = ' + (b + c) + ', ja sitten ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Etumerkkiä ei vaihdettu sulkeiden edessä olevan miinusmerkin takia' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, 'Täydennä: ' + a + ' − □ = ' + b + ', mikä luku kuuluu ruutuun □?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'Vähentäjä = vähenevä - erotus: ' + a + ' − ' + b + ' = ' + x + ' (älä käytä virheellisesti yhteenlaskua!).',
        { mode: 'fill', trap: 'Tuntemattoman vähentäjän etsiminen virheellisesti yhteenlaskulla' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'Leluauto maksaa 1 820 euroa ja pienoismallilaiva 2 140 euroa. Jos halutaan nopeasti varmistaa, että 4 000 euroa riittää varmasti, miten molemmat hinnat kannattaa arvioida?',
        'Pyöristä molemmat ylöspäin (1 900 + 2 200 = 4 100, tai laske tarkemmin kymmenien tarkkuudella 1 820 + 2 140 = 3 960)',
        ['Pyöristä molemmat alaspäin 1 000 + 2 000 = 3 000, mikä riittää varmistukseksi', 'Riittää, että arvioi vain toisen luvun summittaisesti', 'Lasketaan vain tuhansien numerot yhteen'],
        'Kun arvioidaan, riittääkö raha varmasti, sokea alaspäin pyöristäminen aliarvioi summan ja raha voi loppua kesken; ylöspäin arviointi (tai tarkka lasku) on turvallista!',
        { mode: 'mc', trap: 'Budjettiarvion suunta (alaspäin arviointi johtaa harhaan)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(Sanallinen tehtävä) Kodinkoneliike antaa kaikista yli 2 500 euron ostoksista alennuksen ' + disc + ' euroa. Herra Virtanen osti ' + p1 + ' euron pölynimurin ja ' + p2 + ' euron tuulettimen. Hän maksaa 4 000 euroa. Kuinka monta euroa hän saa takaisin? (Lausekkeessa on käytettävä sulkeita)',
        change + ' €', [net + ' €', (paid - p1 - p2) + ' €', (change - disc) + ' €'],
        'Lauseke: 4 000 - (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' euroa.',
        { mode: 'word', trap: 'Vähimmäisoston alennus ja vaihtoraha sulkeilla' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(Sanallinen tehtävä) Hyväntekeväisyyskävelyssä koulu A keräsi ' + a + ' euroa, koulu B keräsi ' + d1 + ' euroa vähemmän kuin koulu A, ja koulu C keräsi ' + d2 + ' euroa enemmän kuin koulu B. Kuinka monta euroa kolme koulua keräsivät yhteensä?',
        tot + ' €', [(a + b) + ' €', (a + (a - d1) + (a + d2)) + ' €', (tot - d1) + ' €'],
        'Koulu B = ' + a + ' − ' + d1 + ' = ' + b + ' euroa; koulu C = ' + b + ' + ' + d2 + ' = ' + c + ' euroa; yhteensä = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' euroa (huomaa, että koulu C keräsi enemmän kuin koulu B, ei koulu A!).',
        { mode: 'word', trap: 'Ketjuvertailussa on tarkistettava vertailun kohde' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        'Osittainen allekkainlasku: ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        'Kerro numero kerrallaan ykkösistä alkaen ja lisää muistinumerot: ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, 'Laske: ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'Laske ensin ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', ja lisää loppuun 2 nollaa, jolloin saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + k + ' = (Varo: kymmenissä on 0, johon täytyy lisätä ykkösten muistinumero!)',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        'Ykköset ' + u + ' × ' + k + ' = ' + (u * k) + ' (muistiin ' + Math.floor(u * k / 10) + '), kymmenet 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', sadat ' + h + ' × ' + k + ' = ' + (h * k) + ', saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'Laske ensin ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', ja loppuun lisätään 0, jolloin saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, 'Laske: ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        'Mikä tahansa luku kerrottuna nollalla on 0, ja kerrottuna yhdellä on luku itse, joten 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'Laske ensin ' + a + ' × ' + b + ' = ' + (a * b) + ', ja kerrotaan sitten luvulla ' + c + ' saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, 'Arvioi laskun "' + a + ' × ' + k + '" tulos. Mikä luku on lähimpänä?',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', arviolta noin ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, 'Liikuntaryhmä osti ' + q + ' kpl ' + item + ', yhden hinta on ' + p + ' dollaria. Kuinka monta dollaria on maksettava yhteensä?',
        tot + ' €', [(tot + p) + ' €', (tot - 10) + ' €', (p + q) + ' €'],
        p + ' × ' + q + ' = ' + tot + ' euroa.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Joka päivä luetaan ' + pages + ' sivua satukirjaa. Kuinka monta sivua luetaan yhteensä viikossa (7 päivässä)?',
        tot + ' sivua', [(pages * 5) + ' sivua', (tot + pages) + ' sivua', (pages + 7) + ' sivua'],
        pages + ' × 7 = ' + tot + ' sivua.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, 'Käytä osittelulakia laskun "' + a + ' × ' + k + '" laskemiseen. Mitkä kaksi laskua voidaan laskea yhteen?',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        'Hajota luku ' + a + ' jaetaan osiin ' + tens + ' + ' + ones + ', jotka kerrotaan erikseen luvulla ' + k + ' ja lasketaan sitten yhteen.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, 'Pienessä rasiassa on ' + a + ' palikkaa. Suuressa rasiassa on palikoita ' + k + ' -kertainen määrä pieneen rasiaan verrattuna. Kuinka monta palikkaa suuressa rasiassa on?',
        b + ' pistettä', [(a + k) + ' pistettä', (b + a) + ' pistettä', (b - a) + ' pistettä'],
        a + ' × ' + k + ' = ' + b + ' pistettä.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3', '1 000'], [125, 8, '3', '1 000'], [150, 6, '2 kpl', '900'], [450, 2, '2 kpl', '900']]);
      return H.mkQ(2, 'Kuinka monta nollaa (0) on tulon "' + pack[0] + ' × ' + pack[1] + '" lopussa yhteensä?',
        pack[2], ['1 kpl', pack[2] === '3' ? '2 kpl' : '3', '4 lukua'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', ja lopussa on yhteensä ' + pack[2] + ' nollaa (älä katso vain tulontekijän alkuperäistä yhtä nollaa!).',
        { mode: 'mc', trap: 'Loppunumeroiden kertolasku tuottaa ylimääräisen loppunollan' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, 'Vertaa laskuja "0 × 999" ja "0 + 999". Kumpi tulos on suurempi ja kuinka paljon suurempi?',
        '0 + 999 on suurempi, 999 suurempi', ['Molemmat ovat yhtä suuret', '0 × 999 on suurempi, 999 suurempi', '0 + 999 on suurempi, 1 suurempi'],
        '0 × 999 = 0, mutta 0 + 999 = 999, erotus on 999!', { mode: 'mc', trap: 'Nollan kerto- ja yhteenlaskun sekoittaminen' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' ja ' + friends + ' ystävää ostaa yhdessä buffet-liput, ja yhden hinta on ' + price + ' euroa. Kuinka monta euroa kaikkien on maksettava yhteensä?',
        tot + ' €', [(friends * price) + ' €', (tot + price) + ' €', (price * 2) + ' €'],
        'Henkilöitä yhteensä = ' + name + ' (1 henkilö) + ' + friends + ' ystävää = ' + people + ' henkilöä; yhteensä maksetaan ' + price + ' × ' + people + ' = ' + tot + ' dollaria!',
        { mode: 'fill', trap: 'Päähenkilö ja N ystävää (päähenkilö unohtuu helposti)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'Korissa on ' + a + ' omenaa, ja appelsiineja on ' + k + ' -kertainen määrä omenoihin verrattuna. Kuinka monta omenaa ja appelsiinia korissa on yhteensä?',
        tot + ' kpl', [(a * k) + ' kpl', (a * (k - 1)) + ' kpl', (a + k) + ' kpl'],
        'Appelsiinit = ' + a + ' × ' + k + ' = ' + (a * k) + ' kpl; yhteensä = ' + a + ' + ' + (a * k) + ' = ' + tot + ' kpl (älä vastaa pelkästään appelsiinien määrää!).',
        { mode: 'fill', trap: 'Summa-monikertatehtävässä unohdettiin lisätä alkuperäinen määrä' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, 'Mikä on pienin numero, jonka voi laittaa ruutuun □, jotta laskun "□35 × 3" tulo on nelinumeroinen luku?',
        '4', ['3', '5', '2'],
        'Jos laitetaan 3: 335 × 3 = 1 005 (nelinumeroinen luku! Hetkinen! 335 × 3 = 1005 on jo nelinumeroinen!). Tarkista lasku huolellisesti!',
        { mode: 'fill', trap: 'Satojen muistinumero ylittää juuri tuhannen' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, 'Tavallinen uima-allas on 50 metriä pitkä. Onni ui altaassa ' + roundTrips + ' kertaa edestakaisin. Kuinka monta metriä hän ui yhteensä?',
        ans + ' m', [(len * roundTrips) + ' m', (ans + len) + ' m', (len * 4 * roundTrips) + ' m'],
        '1 edestakainen matka = 50 × 2 = 100 m; ' + roundTrips + ' edestakaista matkaa = 100 × ' + roundTrips + ' = ' + ans + ' m.',
        { mode: 'fill', trap: 'Edestakaisessa matkassa unohdettiin kertoa luvulla 2' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(Sanallinen tehtävä) Isällä on 500 euroa ja hän ostaa ' + q + ' kpl ' + item + ', yhden hinta on ' + p + ' euroa. Kuinka monta euroa hänen pitäisi saada takaisin?',
        change + ' €', [(p * q) + ' €', (paid - p) + ' €', (change + 10) + ' €'],
        'Lauseke: 500 - ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' euroa.',
        { mode: 'word', trap: 'Kertolasku ja vaihtoraha yhdessä' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(Pohdintatehtävä) Muodosta kertolasku "kolminumeroinen luku × yksinumeroinen luku" käyttämällä numerokortteja 2, 5, 7 ja 9 kutakin kerran niin, että tulo on mahdollisimman suuri. Mikä on tämä suurin tulo?',
        '6 768', ['6 813', '6 594', '6 678'],
        'Laita suurin numero 9 yksinumeroiseksi kertojaksi ja järjestä muut suurimmasta pienimpään: 752 × 9 = 6 768; verrattuna laskuun 952 × 7 = 6 664 tulos 752 × 9 = 6 768 on suurin!',
        { mode: 'mc', trap: 'Suurin numero yksinumeroiseksi kertojaksi antaa suurimman tulon' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, 'Mikä on pienin numero, jonka voi laittaa ruutuun □, jotta laskun ”□25 × 3” tulo on [nelinumeroinen luku]?',
      '4', ['3', '5', '2'],
      'Jos laittaa 3: 325 × 3 = 975 (edelleen kolminumeroinen); jos laittaa 4: 425 × 3 = 1 275 (nelinumeroinen), joten pienin numero on 4!',
      { mode: 'fill', trap: 'Raja-arvon tarkistus kolmi- ja nelinumeroisen välillä' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (Tarkistus: ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        'Kokeile osamäärää numero numerolta sadoista alkaen: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        'Sadat eivät riitä jakamiseen, ota kaksi ensimmäistä numeroa ja jaa luvulla ' + d + ', kirjoita osamäärä kymmenien paikalle: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' = (kirjoita osamäärä ja jakojäännös)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', jakojäännös = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'Laske ensin ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ', ykkösten 0 jaettuna luvulla ' + d + ' antaa osamääräksi 0, jolloin saadaan ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Laske: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', 'Ei ratkaisua'],
        'Kun 0 jaetaan tasan ' + d + ' osaan, jokainen osa on 0 (huom: 0 ei voi olla jakaja, mutta voi olla jaettava).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, 'Päättele laskematta allekkain, montako numeroa on laskun ” ' + n + ' ÷ ' + d + '” osamäärässä?',
        'Kaksinumeroinen luku', ['Kolminumeroinen luku', 'Yksinumeroinen luku', 'Nelinumeroinen luku'],
        'Jaettavan satojen numero ' + Math.floor(n / 100) + ' on pienempi kuin jakaja ' + d + ', joten osamäärä on kaksinumeroinen luku.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Luku jaetaan luvulla ' + d + ', ja osamäärä on ' + q + ', jakojäännös on ' + r + '. Mikä tämä luku on?',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'Jaettava = jakaja × osamäärä + jakojäännös = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, 'Lausekkeessa "□ ÷ ' + d + ' = 48 … ★”, mikä on suurin mahdollinen jakojäännös ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Jakojäännöksen täytyy olla pienempi kuin jakaja, joten suurin jakojäännös = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, 'Hajota luku ' + tot + ' lyijykynää jaetaan tasan ' + boxes + ' luokalle. Montako kynää kukin luokka saa?',
        each + ' kynää', [(each + 10) + ' kynää', (each - 1) + ' kynää', (tot - boxes) + ' kynää'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' kpl.', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, 'Jos ostat ' + n + ' samanlaista ' + item + ' maksoivat yhteensä ' + tot + ' euroa. Paljonko yksi ' + item + ' maksaa?',
        p + ' €', [(p + 2) + ' €', (p - 2) + ' €', (tot + n) + ' €'],
        tot + ' ÷ ' + n + ' = ' + p + ' euroa.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Viikossa (7 päivässä) luettiin yhteensä ' + tot + ' sivua kirjaa. Montako sivua luettiin keskimäärin päivässä?',
        perDay + ' sivua', [(perDay + 2) + ' sivua', (perDay - 2) + ' sivua', (tot - 7) + ' sivua'],
        tot + ' ÷ 7 = ' + perDay + ' sivua.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, 'Laske: ' + n + ' ÷ ' + d + ' = (Yleinen ansa: muista laittaa 0 osamäärän kymmenien paikalle, jos ei voi jakaa!)',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        'Satojen osamäärän ' + h + ' jälkeen kymmenien numero on pienempi kuin ' + d + ' , eikä riitä lukuun 1. Kymmenien paikalle on merkittävä ”0” ja otettava ykköset mukaan, jolloin saadaan ' + q + ' (älä unohda nollaa ja kirjoita ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: 'Unohdettu 0 osamäärän keskeltä' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, 'Laske: ' + n + ' ÷ ' + d + ' = (Kirjoita osamäärä ja jakojäännös, varo osamäärän ykkösten paikkaa!)',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Ykkösten jakojäännös ' + r + ' ei riitä jakamiseen, joten osamäärän ykkösten paikalle on merkittävä ”0”, saadaan ' + q + ' … ' + r + ' (älä kirjoita ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: 'Unohdettu 0 osamäärän lopusta' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Juhlaan osallistuu yhteensä ' + people + ' vanhempaa, ja yhteen pitkään pöytään mahtuu enintään ' + cap + ' henkilöä. Montako pitkää pöytää tarvitaan vähintään?',
        (full + 1) + ' kpl', [full + ' kpl', (full + 2) + ' kpl', r + ' kpl'],
        people + ' ÷ ' + cap + ' = ' + full + ' (tarraa) ... ' + r + ' (lasta); yli jääneet ' + r + ' henkilöä varten tarvitaan silti 1 pöytä lisää (pyöristys ylöspäin), joten yhteensä tarvitaan ' + (full + 1) + ' kpl.',
        { mode: 'fill', trap: 'Jakojäännöksen päättely: pyöristys ylöspäin (vähintään tarvitaan)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Jokaiseen kukkakimppuun tarvitaan ' + need + ' cm nauhaa riittää 1 rusettiin. Kun käytössä on ' + tot + ' cm pitkä nauha, montako kokonaista rusettia siitä voi enintään tehdä?',
        q + ' kpl', [(q + 1) + ' kpl', r + ' kpl', (q - 1) + ' kpl'],
        tot + ' ÷ ' + need + ' = ' + q + ' (kpl) … ' + r + ' (cm); jäljelle jää ' + r + ' cm, mikä ei riitä yhteen rusettiin (pyöristys alaspäin), joten enintään ' + q + ' omenaa.',
        { mode: 'fill', trap: 'Jakojäännöksen päättely: pyöristys alaspäin (enintään voidaan tehdä)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, 'Mikä on pienin numero, jonka voi laittaa ruutuun □, jotta laskun ”□45 ÷ ' + d + '” osamäärä on [kolminumeroinen luku]?',
        String(d), [String(d - 1), String(d + 1), '1'],
        'Jotta osamäärä on kolminumeroinen, satojen numeron on oltava suurempi tai yhtä suuri kuin jakaja ' + d + ', joten pienin luku on ' + d + '。',
        { mode: 'fill', trap: 'Kun sadat ovat yhtä suuret kuin jakaja, osamääräksi tulee jo 1' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, 'Maatilalla on ' + a + ' kanaa, ja kanoja on ' + k + ' kertaa niin paljon kuin ankkoja. Montako ankkaa maatilalla on?',
        b + ' kpl', [(a * k) + ' kpl', (a - k) + ' kpl', (b + k) + ' kpl'],
        'Kanoja on enemmän kuin ankkoja, joten ankkojen määrä saadaan jakolaskulla: ' + a + ' ÷ ' + k + ' = ' + b + ' ankkaa (älä kerro heti kun näet sanan ”kertaa”!).',
        { mode: 'fill', trap: 'Virheellinen kertolasku käänteisessä monikertatehtävässä' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(Sanallinen tehtävä, kirjoita laskulauseke) Leipomo paistoi ' + tot + ' munatorttua, ja jokaiseen rasiaan pakataan ' + box + ' torttua. (1) Montako täyttä rasiaa saadaan enintään? (2) Montako torttua on vielä paistettava, jotta ylijääneistä saadaan yksi täysi rasia lisää? (Vastaa kohtaan (2))',
        need + ' kpl', [r + ' kpl', (full + 1) + ' kpl', (box + r) + ' kpl'],
        tot + ' ÷ ' + box + ' = ' + full + ' (rasiaa) … ' + r + ' (kpl); yli jää ' + r + ' kpl, joten puuttuu vielä ' + box + ' − ' + r + ' = ' + need + ' kpl yhteen täyteen rasiaan.',
        { mode: 'word', trap: 'Jakojäännöksen täydentäminen (jakaja miinus jakojäännös)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(Sanallinen tehtävä, kirjoita laskulauseke) ' + p[0] + ' kirjoitti ' + t1 + ' minuutissa ' + w1 + ' sanaa, ' + p[1] + ' kirjoitti ' + t2 + ' minuutissa ' + w2 + ' sanaa. Kumpi kirjoitti nopeammin? Montako sanaa enemmän keskimäärin minuutissa?',
        p[1] + ' oli nopeampi, 6 sanaa enemmän minuutissa', [p[0] + ' oli nopeampi, 6 sanaa enemmän minuutissa', p[1] + ' oli nopeampi, ' + (w2 - w1) + ' sanaa enemmän minuutissa', 'Molemmat ovat yhtä nopeita'],
        p[0] + ' kirjoitti minuutissa ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' sanaa; ' + p[1] + ' kirjoitti minuutissa ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' sanaa; ' + p[1] + ' kirjoitti minuutissa enemmän: ' + r2 + ' − ' + r1 + ' = 6 sanaa.',
        { mode: 'word', trap: 'Nopeuden vertailussa jaetaan ensin ajalla, jotta saadaan määrä minuutissa' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'Ensin kertolasku, sitten yhteenlasku: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        'Laske ensin kertolasku ' + b + ' × ' + c + ' = ' + (b * c) + ', ja sitten ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'Ensin jakolasku, sitten yhteenlasku: ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'Ensin jakolasku, sitten vähennyslasku: ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, 'Laske: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Laske ensin suluissa oleva: ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, 'Laske: (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        'Laske ensin suluissa oleva: ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, 'Laske: (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        'Laske ensin suluissa oleva: ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, 'Laske: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        'Laske ensin suluissa oleva: ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'Ensin kertolasku, sitten yhteenlasku: ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Laske ensin molemmat kertolaskut: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, 'Mikä osa on laskettava ensin laskettaessa lauseke ”80 - (12 + 8) × 3”?',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        'Laskujärjestyssääntö: ”Sulut ensin, sitten kerto- ja jakolaskut, lopuksi yhteen- ja vähennyslaskut.” Siksi lasketaan ensin suluissa oleva 12 + 8.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ', jolla oli 150 euroa, osti ' + q + ' rasiaa keksejä, joiden hinta on ' + p + ' euroa rasialta. Paljonko rahaa jäi jäljelle?',
        ans + ' €', [(p * q) + ' €', ((paid - p) * q) + ' €', (ans + p) + ' €'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' euroa.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, 'Laske: ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (Muista laskea kertolasku ennen yhteenlaskua myös sulkujen sisällä!)',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        'Sulkujen sisällä ensin kertolasku, sitten yhteenlasku: ' + a + ' + ' + (b * c) + ' = ' + inner + '; sitten lasketaan ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Unohdettu kerto- ja jakolaskun ensisijaisuus sulkujen sisällä' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, 'Laske: ' + a + ' ÷ ' + b + ' × ' + c + ' = (Huom: samanarvoiset kerto- ja jakolaskut lasketaan vasemmalta oikealle!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', ja kerrotaan sitten luvulla ' + c + ' saadaan ' + ans + ' (älä kerro ensin ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: 'Samanarvoisissa kerto- ja jakolaskuissa laskettu virheellisesti oikeanpuoleinen kertolasku ensin' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, 'Kun yhdistetään ”① ' + a + ' + ' + b + ' = ' + (a + b) + '” ja ”② ' + (a + b) + ' ÷ ' + c + '” yhdeksi yhdistetyksi laskulausekkeeksi, mikä seuraavista on oikein?',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        'Jotta yhteenlasku lasketaan ennen jakolaskua, yhteenlaskuun on laitettava sulut: (' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: 'Sulut unohtuneet yhdistetystä laskulausekkeesta' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, 'Vertaa lukuja ” ' + a + ' + ' + b + ' × ' + c + '” ja ”(' + a + ' + ' + b + ') × ' + c + '”, kuinka paljon niiden tulokset eroavat toisistaan?',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        'Ilman sulkuja = ' + (a + b * c) + '; sulkujen kanssa = ' + target + '; erotus ' + (target - (a + b * c)) + ' (sulkuja ei siis saa koskaan unohtaa!).',
        { mode: 'fill', trap: 'Ero sulkujen kanssa ja ilman sulkuja' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, 'Missä seuraavista laskuista tulos ”ei muutu”, jos sulut poistetaan?',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        'Laskussa ”8 × 6 + 25” kertolasku lasketaan muutenkin ennen yhteenlaskua, joten sulut (8 × 6) ovat tarpeettomat eikä vastaus muutu! Muissa kolmessa vaihtoehdossa sulkujen poistaminen muuttaa laskujärjestystä.',
        { mode: 'mc', trap: 'Tarpeellisten ja tarpeettomien sulkujen erottaminen' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'Yksittäinen nenäliinapaketti maksaa ' + pSingle + ' euroa, ja 4 paketin tarjouspakkaus maksaa yhteensä ' + packP + ' euroa. Paljonko yksi paketti on keskimäärin halvempi tarjouspakkauksessa kuin yksittäin ostettuna?',
        savePerOne + ' €', ['12 euroa', (packP / packN) + ' €', (savePerOne + 2) + ' €'],
        'Lauseke: ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' euroa (älä vastaa kokonaissäästöä 12 euroa!).',
        { mode: 'fill', trap: 'Kysytään keskimääräistä kappalehinnan säästöä, ei kokonaissäästöä' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(Sanallinen tehtävä, laskulausekkeessa on käytettävä sulkuja) ' + name + ' omisti mansikkakarkkeja ' + a + ' kpl ja sitruunakarkkeja ' + b + ' kpl. Hän sekoitti kaikki karkit ja jakoi ne tasan ' + kids + ' luokkatoverille. Montako karkkia kukin oppilas sai?',
        each + ' pistettä', [Math.round(a + b / kids) + ' pistettä', (a + b) + ' pistettä', (each + 2) + ' pistettä'],
        'Laskulauseke: (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' pistettä.',
        { mode: 'word', trap: 'Laskulausekkeeseen on lisättävä sulut (väärä lauseke antaa 0 pistettä)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(Sanallinen tehtävä, kirjoita laskulauseke) Näyttelyn aikuisten lippu maksaa ' + pAdult + ' euroa ja lasten lippu ' + pKid + ' euroa. Herra ja rouva Virtanen menevät näyttelyyn 3 lapsensa kanssa ja maksavat 300 euroa. Paljonko rahaa he saavat takaisin?',
        change + ' €', [tot + ' €', (paid - pAdult - pKid * 3) + ' €', (change + pAdult) + ' €'],
        'Aikuisia on 2 (herra ja rouva Virtanen!): 300 - (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' euroa.',
        { mode: 'word', trap: 'Piilotettu henkilömäärä (herra ja rouva = 2 aikuista)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, 'Kuvan ympyrä on jaettu tasan yhtä suuriin osiin. Kuinka suuri osa koko ympyrästä on väritetty?',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        'Ympyrä on jaettu ' + d + ' yhtä suureen osaan (nimittäjä), joista väritetty on ' + n + ' osaa (osoittaja), eli ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', 'kolme seitsemäsosaa', 'seitsemän kolmasosaa', 'kolme seitsemänosaa', 'seitsemän kolmeosaa'], ['5/8', 'viisi kahdeksasosaa', 'kahdeksan viidesosaa', 'viisi kahdeksanosaa', 'viisi kahdeksaa'], ['4/9', 'neljä yhdeksäsosaa', 'yhdeksän neljäsosaa', 'yhdeksän neljää', 'neljä yhdeksää']]);
      return H.mkQ(1, 'Mikä on murtoluvun ” ' + pack[0] + '” oikea lukutapa?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Murtolukua luettaessa luetaan ensin osoittaja ja sitten nimittäjä (-osaa): ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Murtoluvussa ” ' + n + '/' + d + '”, mitkä ovat osoittaja ja nimittäjä?',
        'Osoittaja on ' + n + ' ja nimittäjä on ' + d,
        ['Osoittaja on ' + d + ' ja nimittäjä on ' + n, 'Osoittaja on ' + (d - n) + ' ja nimittäjä on ' + d, 'Osoittaja on 1 ja nimittäjä on ' + d],
        'Murtoviivan yläpuolella on osoittaja (' + n + ') ja alapuolella on nimittäjä (' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, 'Vertaa lukuja ” ' + a + '/' + d + '” ja ” ' + b + '/' + d + '” – kumpi murtoluku on suurempi?',
        b + '/' + d, [a + '/' + d, 'Molemmat ovat yhtä suuret', 'Ei voida verrata'],
        'Kun nimittäjät ovat samat, suurempi osoittaja tarkoittaa suurempaa murtolukua: ' + b + ' ＞ ' + a + ', joten ' + b + '/' + d + ' on suurempi.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, 'Vertaa lukuja ” ' + n + '/' + d1 + '” ja ” ' + n + '/' + d2 + '” – kumpi murtoluku on suurempi?',
        n + '/' + d1, [n + '/' + d2, 'Molemmat ovat yhtä suuret', 'Ei voida verrata'],
        'Sama kakku jaettuna harvempaan osaan antaa isommat palat! Kun osoittajat ovat samat, pienempi nimittäjä tarkoittaa suurempaa murtolukua, joten ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, 'Suklaarasiassa on yhteensä ' + tot + ' palaa. Kuinka monta palaa on ”1/' + d + '” niistä?',
        each + ' pistettä', [d + ' pistettä', (tot - d) + ' pistettä', (each * 2) + ' pistettä'],
        'Hajota luku ' + tot + ' palaa jaetaan tasan ' + d + ' osaan, joten jokaisessa osassa on ' + tot + ' ÷ ' + d + ' = ' + each + ' pistettä.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'Hedelmäkorissa on ' + tot + ' appelsiinia. Kuinka monta appelsiinia on ” ' + n + '/' + d + '” niistä?',
        ans + ' kpl', [each + ' kpl', (tot - ans) + ' kpl', (n * d) + ' kpl'],
        'Lasketaan ensin 1 osa: ' + tot + ' ÷ ' + d + ' = ' + each + ' kpl; otetaan ' + n + ' osaa: ' + each + ' × ' + n + ' = ' + ans + ' omenaa.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + '” sisältää kuinka monta ”1/' + d + '"?',
        n + ' kpl', [d + ' kpl', (d - n) + ' kpl', '1 kpl'],
        'Osoittaja on ' + n + ', eli se muodostuu ' + n + ' kappaleesta murtolukua 1/' + d + ' .', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, 'Mikä seuraavista murtoluvuista on arvoltaan täsmälleen ”1”?',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        'Kokonainen jaetaan ' + d + ' osaan ja otetaan kaikki ' + d + ' osaa, eli ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, 'Järjestä murtoluvut ”5/' + d + ', 2/' + d + ', 8/' + d + '” [pienimmästä suurimpaan] (pisteet vain täysin oikeasta järjestyksestä):',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        'Samannimisissä murtoluvuissa verrataan suoraan osoittajia: 2 ＜ 5 ＜ 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, 'Viikossa on 7 päivää. Kuinka suuri osuus viikosta on ' + days + ' päivää?',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        'Kokonainen on 7 päivää, josta otetaan ' + days + ' päivää, eli 7 osasta ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, 'Tusinassa (12 kpl) kananmunia on ' + k + ' ruskeaa munaa. Kuinka suuren osuuden ruskeat munat muodostavat tusinasta?',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        'Tusinassa on 12 munaa, joten osuus on ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'Leo taittoi ison keksin summamutikassa kahteen erikokoiseen palaan, isompaan ja pienempään, ja söi pienemmän palan. Voiko hän sanoa syöneensä täsmälleen ”1/2” keksistä?',
        'Ei voi, koska keksiä ei ole jaettu tasan 2 yhtä suureen osaan',
        ['Voi, koska 2 palasta 1 pala on 1/2', 'Voi, kunhan paloja on 2', 'Ei voi, hän söi 2/1'],
        'Murtoluvun ehtona on tasajako (jokaisen osan on oltava täsmälleen yhtä suuri)! Epätasaisesti kahteen erikokoiseen palaan taitettua keksiä ei voi merkitä 1/2.',
        { mode: 'mc', trap: 'Tasajaon vaatimuksen sivuuttaminen' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, 'Kirjoita luku ” ' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4” [suurimmasta pienimpään] (pisteet vain täysin oikeasta järjestyksestä):',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        'Kun osoittajat ovat samat, pienempi nimittäjä tarkoittaa suurempaa murtolukua: 4 ＜ 5 ＜ 7 ＜ 9, joten ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: 'Luulo, että samalla osoittajalla suurempi nimittäjä tekee murtoluvusta suuremman' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, 'Katso kuvaa. Kuinka suuren osan koko kuviosta muodostaa [valkoinen (värittämätön)] osa? (Huomaa, että kysytään värittämätöntä osaa!)',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        'Koko kuvio on jaettu tasan ' + d + ' osaan, ja värittämättömiä osia on ' + blank + ' kpl, joten osuus on ' + blank + '/' + d + ' (älä vastaa vahingossa väritettyä osaa ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: 'Käänteinen kysymys värittämättömästä osasta' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' joi 1/2 pullollisesta (500 mL) mehua, ja ' + p[1] + ' joi 1/2 pullollisesta (1 L) mehua. Kumpi joi enemmän mehua?',
        p[1] + ' joi enemmän', ['Molemmat joivat yhtä paljon', p[0] + ' joi enemmän', 'Ei voida verrata'],
        'Kokonaisuudet ovat erikokoiset, joten kummankin 1/2 on erisuuruinen! ' + p[0] + ' joi 250 mL ja ' + p[1] + ' joi 500 mL, joten ' + p[1] + ' joi enemmän!',
        { mode: 'mc', trap: 'Eri kokonaisuuksien puolikkaita (1/2) ei voi pitää yhtä suurina' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Kummallakin on yksi samankokoinen kakku. ' + p[0] + ' söi 1/4 kakusta ja ' + p[1] + ' söi 1/6 kakusta. Kummalla [jäi] enemmän kakkua?',
        p[1] + ' on se, jolla jäi enemmän', [p[0] + ' on se, jolla jäi enemmän', 'Molemmilla jäi yhtä paljon', 'Ei voida verrata'],
        p[0] + ' söi 1/4 ＞ ' + p[1] + ' söi 1/6. Mitä vähemmän syö, sitä enemmän jää, joten ' + p[1] + ' on se, jolla jäi enemmän!',
        { mode: 'mc', trap: 'Mitä vähemmän syödään, sitä enemmän jää jäljelle' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, 'Jos ”1/6 ＜ 1/□ ＜ 1/3”, mitkä kaksi kokonaislukua voi laittaa ruutuun □? (Pisteet vain täysin oikeasta vastauksesta)',
        '4 ja 5', ['2 ja 3', '7 ja 8', '3 ja 6'],
        'Kun osoittajat ovat 1, nimittäjän on oltava lukujen 3 ja 6 välissä (suurempi nimittäjä antaa pienemmän arvon), joten ainoat vaihtoehdot ovat 4 ja 5.',
        { mode: 'mc', trap: 'Samalla osoittajalla epäyhtälössä nimittäjien suuruusjärjestys on käänteinen' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(Sanallinen lasku) Päärynälaatikossa on yhteensä ' + tot + ' päärynää. Äiti antoi niistä ' + eatenN + '/' + d + ' naapurille. Kuinka monta päärynää laatikkoon [jäi jäljelle]?',
        left + ' kpl', [eaten + ' kpl', (tot / d) + ' kpl', (left - eatenN) + ' kpl'],
        'Annettu = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' kpl; jäljellä = ' + tot + ' − ' + eaten + ' = ' + left + ' kpl (älä vastaa vahingossa annettua määrää ' + eaten + ' kpl!).',
        { mode: 'word', trap: 'Kysytään jäljelle jäänyttä määrää, ei pois otettua määrää' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Sanallinen lasku) Rasiassa on 24 karkkia. ' + p[0] + ' otti 1/3 koko rasiasta ja ' + p[1] + ' otti 1/4 koko rasiasta. Kuinka monta karkkia rasiaan jäi lopuksi?',
        rem + ' pistettä', [(a + b) + ' pistettä', a + ' pistettä', (rem + 2) + ' pistettä'],
        p[0] + ' otti 24 ÷ 3 = 8 karkkia ja ' + p[1] + ' otti 24 ÷ 4 = 6 karkkia; jäljelle jää 24 - 8 - 6 = ' + rem + ' pistettä.',
        { mode: 'word', trap: 'Kahden erinimisen murtolukuosuuden vähentäminen määrästä' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, 'Laske: ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        'Samannimisten murtolukujen yhteenlaskussa nimittäjä pysyy samana ja osoittajat lasketaan yhteen: ' + a + ' + ' + b + ' = ' + (a + b) + ', saadaan ' + (a + b) + '/' + d + ' (älä koskaan laske nimittäjiä yhteen!).', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, 'Laske: ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        'Nimittäjä pysyy samana, osoittajat vähennetään: (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, 'Laske: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (muunna kokonaisluvuksi)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, 'Laske: 1 - ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'Kirjoita ensin 1 muodossa ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, 'Täydennä: ' + a + '/' + d + ' + □/' + d + ' = 1, mikä luku kuuluu ruutuun □?',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ', joten □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, 'Laske: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        'Nimittäjä pysyy samana, osoittajat lasketaan yhteen: 1 + 2 + 4 = 7, saadaan ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, 'Laske: ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, 'Laske: 1 - ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        'Muunna 1 muotoon ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, 'Laske: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        'Laske osoittajat vasemmalta oikealle: ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', saadaan ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'Pizza jaetaan tasan ' + d + ' palaan. ' + p[0] + ' söi ' + a + '/' + d + ' ja ' + p[1] + ' söi ' + b + '/' + d + ' . Kuinka monta pizzaa he söivät yhteensä?',
        (a + b) + '/' + d + ' kpl', [(a + b) + '/' + (2 * d) + ' kpl', (d - a - b) + '/' + d + ' kpl', Math.abs(a - b) + '/' + d + ' kpl'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' omenaa.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, 'Narun pituus on ' + a + '/' + d + ' m pitkä, ja siitä leikataan ' + b + '/' + d + ' m leikataan pois, kuinka monta metriä on jäljellä?',
        (a - b) + '/' + d + ' m', [(a + b) + '/' + d + ' m', b + '/' + d + ' m', (d - a + b) + '/' + d + ' m'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' m.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, 'Minkä seuraavista laskulausekkeista tulos on täsmälleen ”1”?',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1; muissa kolmessa vaihtoehdossa osoittajien summa ei ole sama kuin nimittäjä.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'Eino laski ” ' + a + '/' + d + ' + ' + b + '/' + d + '” ja sai vastaukseksi ” ' + (a + b) + '/' + (2 * d) + '”. Missä hän teki virheen? Mikä on oikea vastaus?',
        'Samannimisten murtolukujen yhteenlaskussa nimittäjiä ei saa laskea yhteen, oikea vastaus on ' + (a + b) + '/' + d,
        ['Hän laski oikein, vastaus on juuri ' + (a + b) + '/' + (2 * d), 'Osoittajia ei pitäisi laskea yhteen, oikea vastaus on ' + a + '/' + (2 * d), 'Oikea vastaus on 1'],
        'Samannimisten murtolukujen yhteenlaskussa osien määrä (nimittäjä) pysyy samana ja vain otetut osat (osoittajat) lasketaan yhteen, joten vastaus on ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: 'Virheellinen nimittäjien yhteenlasku samannimisten murtolukujen laskussa' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'Koko kakusta ' + p[0] + ' söi ' + a + '/' + d + ' ja ' + p[1] + ' söi ' + b + '/' + d + ' . Kuinka suuri osa kakusta [jäi jäljelle]?',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        'He söivät yhteensä ' + (a + b) + '/' + d + ', joten jäljelle jää 1 - ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' (älä vastaa vahingossa yhteensä syötyä määrää!).',
        { mode: 'fill', trap: 'Syömisen jälkeen kysytään jäljelle jäänyttä osuutta' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, 'Laske: ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        'Kahden saman luvun erotus on aina 0 (0/' + d + ' = 0)。', { mode: 'mc', trap: 'Saman murtoluvun vähentämisessä saatu virheellinen vastaus 1 tai 0/0' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, 'Laske: 1 - (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'Laske ensin sulkeiden sisällä ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ', ja vähennä se sitten luvusta 1 (' + d + '/' + d + '), jolloin saadaan ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'Etumerkkiä ei vaihdettu sulkeiden edessä olevan miinusmerkin takia' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, 'Täydennä: ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + ', mikä luku kuuluu ruutuun □?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        'Osoittajat vähennetään: ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Tuntemattoman vähentäjän etsiminen murtolukujen vähennyslaskussa' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, 'Punainen paperisuikale on ' + a + '/' + d + ' m, eli se on keltaista paperisuikaletta ”pidempi” ' + diff + '/' + d + ' m. Kuinka pitkä keltainen paperisuikale on metreinä?',
        b + '/' + d + ' m', ['1 m', (a + diff) + '/' + d + ' m', (d - b) + '/' + d + ' m'],
        'Punainen suikale on pidempi, eli keltainen suikale on lyhyempi; käytetään vähennyslaskua: ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' m.',
        { mode: 'fill', trap: 'Käänteinen vertailu: ”pidempi” tarkoittaa vähennyslaskua' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(Lauseke ja lasku) Luokan oppilaista kouluun kävelee ' + w + '/' + d + ', bussilla kulkee ' + bus + '/' + d + ', ja loput kulkevat metrolla. Kuinka suuren osan luokasta metrolla kulkevat oppilaat muodostavat? (Käytä sulkeita lausekkeessa.)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        'Lauseke: 1 - (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'Koko luokka on kokonainen 1, josta vähennetään sulkeiden avulla' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(Lauseke ja lasku) Juomapullossa oli aluksi ' + start + '/' + d + ' L vettä. Liikuntatunnilla juotiin ' + drink + '/' + d + ' L ja välitunnilla lisättiin ' + add + '/' + d + ' L. Kuinka monta litraa vettä pullossa on nyt? Kuinka monta litraa puuttuu vielä 1 litrasta?',
        'Nyt on ' + ans + '/' + d + ' L, puuttuu ' + (d - ans) + '/' + d + ' L',
        ['Nyt on ' + (start - drink) + '/' + d + ' L, puuttuu ' + (d - start + drink) + '/' + d + ' L',
         'Nyt on 1 L, puuttuu 0 L',
         'Nyt on ' + (ans - 1) + '/' + d + ' L, puuttuu ' + (d - ans + 1) + '/' + d + ' L'],
        'Nyt = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' L; 1 litraan puuttuu 1 - ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' L.',
        { mode: 'word', trap: 'Kaksiosainen kysymys: murtolukujen yhteen- ja vähennyslasku sekä täydentäminen lukuun 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, 'Katso kuvan viivainta. Kuinka pitkä pyyhekumi on millimetreinä (mm)?',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        'Kohdasta 0 cm kohtaan ' + Math.floor(mm / 10) + ' cm ja ' + (mm % 10) + ' pienen välin verran, eli ' + mm + ' mm (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, 'pyyhekumi') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' cm on kuinka monta millimetriä (mm)?',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 cm = 10 mm, joten ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' cm ' + mm + ' mm" on kuinka monta millimetriä?',
        tot + ' mm', [(cm * 100 + mm) + ' mm', (cm + mm) + ' mm', (tot + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm, plus ' + mm + ' mm = ' + tot + ' mm.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' mm on kuinka monta senttimetriä ja millimetriä?',
        cm + ' cm ' + mm + ' mm', [mm + ' cm ' + cm + ' mm', (cm + 1) + ' cm ' + mm + ' mm', '0 cm ' + tot + ' mm'],
        tot + ' ÷ 10 = ' + cm + ' cm, yli jää ' + mm + ' mm.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' km on kuinka monta metriä (m)?',
        (km * 1000) + ' m', [(km * 100) + ' m', (km * 10) + ' m', (km * 10000) + ' m'],
        '1 km = 1 000 m, joten ' + km + ' km = ' + (km * 1000) + ' m.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' km ' + m + ' m" on kuinka monta metriä?',
        tot + ' m', [(km * 100 + m) + ' m', (km + m) + ' m', (tot + 100) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, plus ' + m + ' m = ' + tot + ' m.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' m on kuinka monta kilometriä ja metriä?',
        km + ' km ' + m + ' m', [(km * 10) + ' km ' + m + ' m', km + ' km ' + (m / 10) + ' m', (km + 1) + ' km ' + m + ' m'],
        'Jokaista 1 000 m kohti on 1 km, joten ' + tot + ' m = ' + km + ' km ' + m + ' m.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['1 euron kolikon paksuus', 'millimetri (mm)', 'senttimetri (cm)', 'metri (m)', 'kilometri (km)'],
        ['merenalaisen tunnelin pituus', 'kilometri (km)', 'senttimetri (cm)', 'millimetri (mm)', 'desimetri'],
        ['matematiikan oppikirjan paksuus', 'millimetri (mm)', 'metri (m)', 'kilometri (km)', 'litra (L)'],
        ['maratonjuoksun kokonaismatka', 'kilometri (km)', 'millimetri (mm)', 'senttimetri (cm)', 'gramma (g)']
      ]);
      return H.mkQ(1, 'Mitattaessa kohdetta "' + pack[0] + '", mikä pituusyksikkö sopii parhaiten?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Hyvin ohuille ja pienille esineille käytetään millimetriä (mm); pitkille matkoille / tunneleille / maratonille käytetään kilometriä (km).', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' m on kuinka monta millimetriä?',
        (m * 1000) + ' mm', [(m * 100) + ' mm', (m * 10) + ' mm', (m * 10000) + ' mm'],
        '1 m = 100 cm = 1 000 mm, joten ' + m + ' m = ' + (m * 1000) + ' mm.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'Urheilukentän juoksuradan yksi kierros on 400 m. Jos halutaan juosta ' + km + ' km, kuinka monta kierrosta täytyy juosta?',
        laps + ' kierrosta', [(laps * 2) + ' kierrosta', (laps - 1) + ' kierrosta', (km * 4) + ' kierrosta'],
        km + ' km = ' + (km * 1000) + ' m; ' + (km * 1000) + ' ÷ 400 = ' + laps + ' kierrosta.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, 'Punainen nauha on ' + a + ' mm pitkä ja sininen nauha on ' + b + ' mm pitkä. Kuinka pitkiä nauhat ovat yhteensä millimetreinä?',
        (a + b) + ' mm', [(a - b) + ' mm', (a + b) * 10 + ' mm', (a + b + 10) + ' mm'],
        a + ' + ' + b + ' = ' + (a + b) + ' mm.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, 'Kuinka monta metriä on "puoli kilometriä"?',
        '500 m', ['50 m', '5 000 m', '100 m'],
        '1 km = 1 000 m, puoli kilometriä = 1 000 ÷ 2 = 500 m.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, 'Katso kuvaa: paperiliitin ei ole kohdassa 0 cm! Sen mittaus alkaa kohdasta 2 cm. Mikä on sen todellinen pituus millimetreinä (mm)?',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        'Loppulukemasta täytyy vähentää alkulukema: ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (älä lue suoraan loppulukemaa ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'Paperiliitin'), trap: 'Katkenneella viivaimella mitattaessa unohtui vähentää alkulukema' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' km ' + m + ' m" on kuinka monta metriä? (Muista lisätä nolla satojen paikalle!)',
        tot + ' m', [(km * 100 + m) + ' m', (km * 1000 + m * 10) + ' m', (km + m) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, plus ' + m + ' m = ' + tot + ' m (ei ' + (km * 100 + m) + ' m!).',
        { mode: 'fill', trap: 'Kilometrejä metreiksi muunnettaessa unohtui nolla satojen paikalle' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, 'Järjestä "800 mm, 2 m, 150 cm, 1 km" [lyhimmästä pisimpään] (pisteet vain täysin oikeasta vastauksesta):',
        '800 mm < 150 cm < 2 m < 1 km',
        ['150 cm < 800 mm < 2 m < 1 km', '2 m < 150 cm < 800 mm < 1 km', '1 km < 2 m < 150 cm < 800 mm'],
        'Muunna kaikki senttimetreiksi vertailua varten: 800 mm = 80 cm < 150 cm < 2 m = 200 cm < 1 km = 100 000 cm.',
        { mode: 'mc', trap: 'Eri pituusyksiköitä järjestettäessä älä katso pelkkiä numeroita' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'Lyijykynä oli aluksi ' + cm + ' cm pitkä. Kun siitä kului pois ' + mm + ' mm, kuinka monta "millimetriä" jäi jäljelle?',
        ans + ' mm', [(cm - mm > 0 ? cm - mm : mm - cm) + ' mm', (cm * 100 - mm) + ' mm', (ans + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm; ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' mm.',
        { mode: 'fill', trap: 'Senttimetrejä ja millimetrejä vähennettiin suoraan muuntamatta yksiköitä samoiksi' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, 'Vertaa lukuja ” ' + km + ' km ' + m + ' m" ja "' + v2 + ' m": kumpi on pidempi? Kuinka monta metriä on niiden erotus?',
        v2 + ' m on pidempi, erotus on ' + (v2 - v1) + ' m',
        ['Molemmat ovat yhtä pitkiä', km + ' km ' + m + ' m on pidempi, erotus on ' + (v2 - v1) + ' m', v2 + ' m on pidempi, erotus on ' + m + ' m'],
        km + ' km ' + m + ' m = ' + v1 + ' m, eli verrattuna arvoon ' + v2 + ' m se on lyhyempi: ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' m!',
        { mode: 'mc', trap: '3 km 80 m tulkittiin virheellisesti arvoksi 3800 m' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'Yhden sarjakuvakirjan paksuus on ' + mm + ' mm. Kun ' + n + ' samanlaista sarjakuvakirjaa pinotaan päällekkäin, kuinka suuri on kokonaispaksuus "senttimetreinä"?',
        totCm + ' senttimetriä', [totMm + ' senttimetriä', (totMm * 10) + ' senttimetriä', (totCm + 1) + ' senttimetriä'],
        'Kokonaispaksuus = ' + mm + ' × ' + n + ' = ' + totMm + ' mm = ' + totCm + ' cm (huomaa, että kysytään senttimetrejä!).',
        { mode: 'fill', trap: 'Millimetreinä saatu tulos unohtui muuntaa senttimetreiksi' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(Lauseke ja lasku) Retkeilyreitin kokonaispituus on ' + targetKm + ' km. Leo on jo kävellyt ' + walked + ' m. Kuinka monta metriä hänen täytyy vielä kävellä päästäkseen maaliin?',
        rem + ' m', [(walked - targetKm) + ' m', (rem + 1000) + ' m', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' m'],
        targetKm + ' km = ' + (targetKm * 1000) + ' m; jäljellä on ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' m.',
        { mode: 'word', trap: 'Kilometrien muuntaminen metreiksi ja lainaaminen vähennyslaskussa' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(Lauseke ja lasku) Kaksi paperisuikaletta, joista kumpikin on ' + len + ' mm pitkä, liimataan yhteen yhdeksi pitkäksi suikaleeksi. Keskellä oleva päällekkäinen liimauskohta on ' + ov + ' mm pitkä. Kuinka pitkä yhteenliimattu suikale on yhteensä millimetreinä?',
        ans + ' mm', [(len * 2) + ' mm', (len * 2 + ov) + ' mm', (len * 2 - 2 * ov) + ' mm'],
        'Lauseke: ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' mm (päällekkäinen osa vähennetään vain kerran!).',
        { mode: 'word', trap: 'Yhteenliimattaessa päällekkäinen pituus täytyy vähentää yhden kerran' });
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
      return H.mkQ(1, 'Muunna "ip. ' + h + ':' + pad2(m) + '" 24 tunnin kelloajaksi (pisteet vain täysin oikeasta vastauksesta):',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), 'iltapäivä klo ' + ans],
        'Iltapäivän (ip.) tunteihin lisätään 12 ja poistetaan merkintä "ip.": ' + h + ' + 12 = ' + (h + 12) + ', saadaan ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, 'Muunna "ap. ' + h + ':' + pad2(m) + '" 24 tunnin kelloajaksi (pisteet vain täysin oikeasta vastauksesta):',
        ans, [pad2(h + 12) + ':' + pad2(m), 'aamupäivä klo ' + ans, h + ':' + pad2(m) + '0'],
        'Aamupäivän (ap.) tunnit 1–11 säilytetään sellaisenaan (lisää etunolla, jos alle kaksi numeroa) ja merkintä "ap." poistetaan, jolloin saadaan ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, 'Katso kuvan 24 tunnin digitaalikelloa ja muunna aika 12 tunnin kelloajaksi (merkitse ap./ip., pisteet vain täysin oikeasta vastauksesta):',
        'iltapäivä klo ' + h12 + ':' + pad2(m),
        ['aamupäivä klo ' + h12 + ':' + pad2(m), 'iltapäivä klo ' + h24 + ':' + pad2(m), 'iltapäivä klo ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' > 12, vähennetään 12, jolloin saadaan ip. ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' minuuttia on kuinka monta sekuntia?',
        (min * 60) + ' s', [(min * 100) + ' s', (min * 10) + ' s', (min + 60) + ' s'],
        '1 min = 60 s, joten ' + min + ' × 60 = ' + (min * 60) + ' s.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' min ' + sec + ' s" on yhteensä kuinka monta sekuntia?',
        tot + ' s', [(min * 100 + sec) + ' s', (min + sec) + ' s', (tot + 60) + ' s'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' s.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' s on kuinka monta minuuttia ja sekuntia?',
        min + ' min ' + sec + ' s', [(min - 1) + ' min ' + (sec + 60) + ' s', (min + 1) + ' min ' + sec + ' s', '1 min ' + (tot - 100) + ' s'],
        tot + ' ÷ 60 = ' + min + ' min, yli jää ' + sec + ' s.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, 'Kellotaulun sekuntiviisari kulkee numerosta 12 myötäpäivään numeroon ' + big + '. Kuinka monta sekuntia on kulunut?',
        (big * 5) + ' s', [big + ' s', (big * 10) + ' s', (big * 60) + ' s'],
        'Sekuntiviisari kulkee 1 suuren välin 5 sekunnissa; kun se kulkee ' + big + ' isoa väliä = ' + big + ' × 5 = ' + (big * 5) + ' s.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, 'Elokuva alkaa klo ' + pad2(h1) + ':' + pad2(m1) + ' ja päättyy klo ' + pad2(h2) + ':' + pad2(m2) + ' . Kuinka kauan elokuva kestää?',
        dh + ' h ' + dm + ' minuuttia', [(dh + 1) + ' h ' + dm + ' minuuttia', dh + ' h ' + (dm + 15) + ' minuuttia', (dh - 1) + ' h ' + dm + ' minuuttia'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' h ' + dm + ' minuuttia.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'Konsertti alkaa klo ' + pad2(h1) + ':' + pad2(m1) + ' ja kestää ' + dh + ' h ' + dm + ' minuuttia. Mihin aikaan konsertti päättyy? (Vastaa 24 tunnin kelloajalla.)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        'Tunnit lisätään tunteihin ja minuutit minuutteihin: ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['100 metrin pikajuoksun juokseminen', 'sekunti', 'minuutti', 'h', 'päivää'],
        ['käsien taputtaminen kerran', 'sekunti', 'minuutti', 'h', 'viikko'],
        ['yksi matematiikan oppitunti', 'minuutti', 'sekunti', 'h', 'päivää']
      ]);
      return H.mkQ(1, 'Mitattaessa kohdetta "' + pack[0] + '": mikä aikayksikkö sopii parhaiten tähän tarvittavaan aikaan?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Hyvin lyhyille liikkeille tai pikajuoksulle käytetään "sekuntia"; noin 35 minuutin oppitunnille käytetään "minuuttia".', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, 'Mikä seuraavista saman päivän kellonajoista on ”aikaisin”?',
        '08:45', ['13:10', '09:05', '18:00'],
        '24 tunnin kelloajassa verrataan suoraan numeroita: 08:45 on pienin, eli aikaisin.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, 'Kun tuntiviisari kiertää kellotaulun ympäri täydet "2 kierrosta", kuinka paljon aikaa on kulunut?',
        '1 vuorokausi (24 tuntia)', ['12 tuntia', '2 tuntia', '60 minuuttia'],
        'Tuntiviisari kiertää 1 kierroksen 12 tunnissa, joten 2 kierrosta = 24 tuntia = 1 vuorokausi.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, 'Muunna keskiyön aika ”yön 12: ' + pad2(m) + '” 24 tunnin muotoon (täydet pisteet vain kokonaan oikeasta vastauksesta, varo keskiyötä!):',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        'Keskiyö klo 12 on vuorokauden alku, ja 24 tunnin muodossa se merkitään ”00”! Siis yön 12: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' on keskipäivä!).',
        { mode: 'mc', trap: 'Keskiyön klo 12 muunto 24 tunnin muotoon on klo 00' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, 'Muunna keskipäivän aika ”ip. 12: ' + pad2(m) + '" 24 tunnin kelloajaksi (pisteet vain täysin oikeasta vastauksesta):',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), 'ip. 12: ' + pad2(m)],
        'Keskipäivällä klo 12.00–12.59 tunnit pysyvät 24 tunnin muodossa luvussa ”12” ilman 12:n lisäämistä, eli 12: ' + pad2(m) + ' (ei ole 24: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: 'Keskipäivän ip. 12:een lisättiin virheellisesti 12, jolloin tuli klo 24' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, 'Katso kuvan digitaalikelloa ja kirjoita kellonaika 12 tunnin muodossa (täydet pisteet vain kokonaan oikeasta vastauksesta):',
        'ap. 12: ' + pad2(m), ['ip. 12: ' + pad2(m), 'ap. 00: ' + pad2(m), 'yöllä 00: ' + pad2(m)],
        '00:' + pad2(m) + ' on heti keskiyön jälkeen, joten 12 tunnin muodossa se merkitään ”ap. 12: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: '00:XX muuttuu 12 tunnin muodossa aikaan ap. 12:XX' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, 'Näyttely on avoinna klo ”ap. ' + h1 + ':30” – ”ip. ' + h2 + ':30”. Kuinka monta tuntia se on yhteensä avoinna?',
        diffH + ' tuntia', [Math.abs(h1 - h2) + ' tuntia', (diffH - 1) + ' tuntia', (diffH + 1) + ' tuntia'],
        'Muunna ensin 24 tunnin muotoon: ap. ' + h1 + ':30 = ' + pad2(h1) + ':30, ip. ' + h2 + ':30 = ' + (h2 + 12) + ':30; erotus on ' + diffH + ' tuntia (älä käytä ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Keskipäivän ylittävän ajan keston laskussa unohtui muuntaa ensin 24 tunnin muotoon' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, 'Matematiikkakilpailu alkoi klo 14:45 ja päättyi klo 16:20. Kuinka kauan kilpailu kesti? (Muista: 1 tunti = 60 minuuttia!)',
        '1 tunti 35 minuuttia', ['2 tuntia 25 minuuttia', '1 tunti 75 minuuttia', '1 tunti 25 minuuttia'],
        '20 min ei riitä 45 min vähentämiseen, joten lainataan tunneista 1 tunti = 60 min: 15:80 - 14:45 = 1 tunti 35 minuuttia (älä lainaa 100!).',
        { mode: 'mc', trap: 'Ajan lainaamisessa käytettiin virheellisesti satalukujärjestelmää' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, '400 metrin juoksussa ' + p[0] + ' käytti aikaa 1 min 15 s ja ' + p[1] + ' käytti aikaa 80 s. Kuka juoksi nopeammin ja kuinka monta sekuntia nopeammin?',
        p[0] + ' oli nopeampi, 5 sekuntia nopeampi', [p[1] + ' oli nopeampi, 5 sekuntia nopeampi', p[0] + ' oli nopeampi, 35 sekuntia nopeampi', 'Molemmat ovat yhtä nopeita'],
        '1 min 15 s = 60 + 15 = 75 s < 80 s; mitä vähemmän aikaa kuluu, sitä nopeampi on, joten ' + p[0] + ' oli 80 - 75 = 5 sekuntia nopeampi!',
        { mode: 'mc', trap: 'Minuuttien muuntaminen sekunneiksi ja ymmärrys, että lyhyempi aika on nopeampi' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(Sanallinen tehtävä) Näytelmä kesti 1 tunnin 45 minuuttia ja päättyi klo 20:15. Milloin näytelmä alkoi? (Vastaa 24 tunnin muodossa)',
        '18:30', ['19:30', '18:70', '22:00'],
        '20:15:stä lainataan 1 tunti, jolloin saadaan 19:75; vähennetään 1 tunti 45 minuuttia = alkoi klo 18:30.',
        { mode: 'word', trap: 'Alkamisajan laskeminen taaksepäin ja 60-järjestelmän lainaus' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(Sanallinen tehtävä) Onni meni illalla nukkumaan klo 22:30 ja heräsi seuraavana aamuna klo 06:15. Kuinka kauan hän nukkui yhteensä?',
        '7 tuntia 45 minuuttia', ['8 tuntia 15 minuuttia', '16 tuntia 15 minuuttia', '8 tuntia 45 minuuttia'],
        'Lasketaan osissa: 22:30–24:00 (keskiyö) = 1 tunti 30 minuuttia; lisäksi 00:00–06:15 = 6 tuntia 15 minuuttia; yhteensä 7 tuntia 45 minuuttia!',
        { mode: 'word', trap: 'Keskiyön ylittävän ajan laskeminen osissa' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, 'Katso kuvan mittakannua. Kuinka monta millilitraa (mL) vettä kannussa on?',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        'Nesteen pinta on tarkalleen lukemassa ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' litraa (L) on kuinka monta millilitraa (mL)?',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 litra = 1 000 millilitraa, joten ' + L + ' L = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' L ' + ml + ' mL” on kuinka monta millilitraa?',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L + ml) + ' mL', (tot + 100) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL, plus ' + ml + ' mL = ' + tot + ' mL.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL on kuinka monta litraa ja kuinka monta millilitraa?',
        L + ' L ' + ml + ' mL', [(L * 10) + ' L ' + ml + ' mL', L + ' L ' + (ml / 10) + ' mL', (L + 1) + ' L ' + ml + ' mL'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' L ' + ml + ' mL.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['Sitruunateetetra (250 yksikköä)', 'millilitra (mL)', 'litra (L)', 'gramma (g)', 'millimetri (mm)'],
        ['Akvaarion vesimäärä (40 yksikköä)', 'litra (L)', 'millilitra (mL)', 'kilogramma (kg)', 'metri (m)'],
        ['Silmätippapullo (15 yksikköä)', 'millilitra (mL)', 'litra (L)', 'senttimetri (cm)', 'kilogramma (kg)'],
        ['Kylpyammeen vetoisuus (180 yksikköä)', 'litra (L)', 'millilitra (mL)', 'kilometri (km)', 'millimetri (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '” – mikä vetoisuuden yksikkö sopii parhaiten sulkuihin?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Pieniin juomiin ja lääkepulloihin käytetään millilitroja (mL); akvaarioon, ämpäriin ja kylpyammeeseen käytetään litroja (L).', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, 'Katso kuvan 500 mL:n mittakannua. Kuinka monta millilitraa nestettä kannussa on?',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        'Nesteen pinta osoittaa tarkalleen ' + val + ' mL:n asteikkoviivaa.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, '1 litralla maitoa saa täytettyä tasan kuinka monta kuppia, joiden vetoisuus on ' + cup + ' mL?',
        cnt + ' kpl', [(cnt * 2) + ' kpl', (cnt + 1) + ' kpl', '10 lukua'],
        '1 litra = 1 000 millilitraa; 1 000 ÷ ' + cup + ' = ' + cnt + ' omenaa.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'Jokaisessa limsatölkissä on ' + each + ' mL. Jos ostaa ' + n + ' tölkkiä, kuinka monta mL limsaa on yhteensä?',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, 'Mittakannussa oli aluksi ' + a + ' mL vettä. Kuinka monta millilitraa vettä pitää vielä kaataa lisää, jotta sitä on tasan 1 litra?',
        need + ' mL', [(100 - a > 0 ? 100 - a : need + 100) + ' mL', (need - 100) + ' mL', (1000 + a) + ' mL'],
        '1 litra = 1 000 millilitraa; 1 000 - ' + a + ' = ' + need + ' mL.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'Kannun A vetoisuus on 2 500 millilitraa ja kannun B vetoisuus on 3 litraa. Kumman kannun vetoisuus on suurempi ja kuinka monta millilitraa suurempi?',
        'Kannu B on suurempi, 500 millilitraa suurempi', ['Kannu A on suurempi, 500 millilitraa suurempi', 'Molempien vetoisuus on sama', 'Kannu B on suurempi, 1 500 millilitraa suurempi'],
        '3 litraa = 3 000 millilitraa > 2 500 millilitraa, ero on 3 000 - 2 500 = 500 millilitraa.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, 'Kuinka monta millilitraa on ”puoli litraa” mehua?',
        '500 millilitraa', ['50 millilitraa', '5 millilitraa', '250 millilitraa'],
        '1 litra = 1 000 millilitraa, puoli litraa = 1 000 ÷ 2 = 500 millilitraa.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, 'Kun 500 mL vettä kaadetaan tyhjään kannuun, kannu täyttyy tasan. Jos kaikki tämä vesi kaadetaan isoon vatiin, vati täyttyy vain puolilleen. Mikä on tämän ison vadin VETOISUUS?',
        '1 litra (1 000 mL)', ['500 mL', '250 mL', '2 litraa'],
        '500 mL on vain puolet isosta vadista, joten täytenä isoon vatiin mahtuu 500 × 2 = 1 000 mL = 1 litra!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, 'Katso kuvan mittakannua (1 iso väli on 200 mL). Veden pinta on tarkalleen kahden asteikkoviivan puolivälissä. Kuinka monta mL vettä kannussa on?',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        'Jokainen iso väli on 200 mL, joten puoli väliä on 100 mL; veden pinta osoittaa lukemaa ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: 'Mittakannun puolikkaan välin lukeminen (puolet 200:sta on 100)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' L ' + ml + ' mL” on kuinka monta millilitraa? (Muista lisätä satojen paikalle 0!)',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL, plus ' + ml + ' mL = ' + tot + ' mL (ei ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'Litrat millilitroiksi muunnettaessa jäi satojen paikalle 0 puuttumaan' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'Kivennäisvesiastiassa oli aluksi ' + L + ' L. Kun siitä kaadetaan pois ' + drink + ' mL, kuinka monta millilitraa astiaan jää?',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL; ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'Vähennettäessä millilitroja litroista on ensin muunnettava ja lainattava tuhansista' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, 'Katso kuvan 500 mL:n mittakannua (jokainen iso väli 100 mL). Kannussa on nyt ' + val + ' mL vettä. Kuinka monta mL pitää VIELÄ LISÄTÄ, jotta se täyttyy tasan 500 mL:aan?',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL (huomaa, että mittakannun suurin lukema on 500 mL, ei 1 L!).',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: '500 mL:n mittakannua luultiin virheellisesti 1 L:n kannuksi' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'Äiti haluaa jakaa kaiken 1 litran keiton keittokulhoihin, joiden vetoisuus on 300 millilitraa. Kuinka monta kulhoa tarvitaan vähintään, jotta kaikki keitto saadaan jaettua?',
        '4 lukua', ['3', '5 lukua', '10 lukua'],
        '1 000 ÷ 300 = 3 (kulhoa), jakojäännös 100 mL; jäljelle jäävä 100 mL tarvitsee vielä yhden kulhon (pyöristys ylöspäin), joten tarvitaan yhteensä 4 kulhoa!',
        { mode: 'fill', trap: 'Tilavuuden jakamisessa jakojäännöksen pyöristäminen ylöspäin' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, 'Järjestä ”1 L 80 mL, 1 800 mL, 2 L, 950 mL” SUURIMMASTA PIENIMPÄÄN (täydet pisteet vain kokonaan oikeasta vastauksesta):',
        '2 L > 1 800 mL > 1 L 80 mL > 950 mL',
        ['2 L > 1 L 80 mL > 1 800 mL > 950 mL', '1 800 mL > 950 mL > 2 L > 1 L 80 mL', '950 mL > 1 L 80 mL > 1 800 mL > 2 L'],
        'Muunnetaan kaikki millilitroiksi: 2 000 mL > 1 800 mL > 1 080 mL > 950 mL.',
        { mode: 'mc', trap: '1 L 80 mL (1 080 mL) on pienempi kuin 1 800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(Lauseketehtävä) Äiti sekoitti 1 litran appelsiinimehua ja ' + apple + ' mL omenamehua booliksi ja jakoi sen ' + n + ' lapselle. Jokainen joi ' + cup + ' mL. Kuinka monta millilitraa boolia jäi jäljelle?',
        rem + ' mL', [(cup * n) + ' mL', tot + ' mL', (rem + 250) + ' mL'],
        'Kokonaismäärä = 1 000 + ' + apple + ' = ' + tot + ' mL; juotiin ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL; jäljelle jäi ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' mL.',
        { mode: 'word', trap: 'Litrojen muunto millilitroiksi, sitten yhteen-, kerto- ja vähennyslasku' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(Pohdintatehtävä) Ämpärissä A on 2 litraa 400 millilitraa vettä ja ämpärissä B on 1 litra 200 millilitraa vettä. Kuinka monta millilitraa vettä on kaadettava ämpäristä A ämpäriin B, jotta molemmissa ämpäreissä on yhtä paljon vettä?',
        move + ' mL', ['1 200 millilitraa', '1 800 millilitraa', '400 millilitraa'],
        'Ämpärissä A on 2 400 - 1 200 = 1 200 mL enemmän kuin ämpärissä B; kaatamalla puolet erotuksesta ämpäriin B molemmat ovat yhtä täynnä: 1 200 ÷ 2 = 600 millilitraa (älä kaada 1 200 mL!).',
        { mode: 'word', trap: 'Tasaamisessa siirretään vain puolet erotuksesta' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, 'Katso kuvan vaakaa (jokainen iso väli on 1 kg, jokainen pieni väli on 100 g). Kuinka monta grammaa (g) esine painaa?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'Viisari osoittaa ' + Math.floor(g / 1000) + ' kg ja ' + ((g % 1000) / 100) + ' pientä väliä = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' kilogrammaa (kg) on kuinka monta grammaa (g)?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 kilogramma = 1 000 grammaa, joten ' + kg + ' kg = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' kg ' + g + ' g” on kuinka monta grammaa?',
        tot + ' grammaa', [(kg * 100 + g) + ' grammaa', (kg + g) + ' grammaa', (tot + 100) + ' grammaa'],
        kg + ' kg = ' + (kg * 1000) + ' g, plus ' + g + ' g = ' + tot + ' grammaa.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' g on kuinka monta kilogrammaa ja kuinka monta grammaa?',
        kg + ' kg ' + g + ' grammaa', [(kg * 10) + ' kg ' + g + ' grammaa', kg + ' kg ' + (g / 10) + ' grammaa', (kg + 1) + ' kg ' + g + ' grammaa'],
        tot + ' g = ' + (kg * 1000) + ' g + ' + g + ' g = ' + kg + ' kg ' + g + ' grammaa.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['Kolmasluokkalaisen oppilaan paino (noin 30 yksikköä)', 'kilogramma (kg)', 'gramma (g)', 'millimetri (mm)', 'millilitra (mL)'],
        ['Yhden mansikan paino (noin 20 yksikköä)', 'gramma (g)', 'kilogramma (kg)', 'litra (L)', 'metri (m)'],
        ['Perhepakkaus riisiä (5 yksikköä)', 'kilogramma (kg)', 'gramma (g)', 'senttimetri (cm)', 'millilitra (mL)'],
        ['Lyijykynän paino (noin 8 yksikköä)', 'gramma (g)', 'kilogramma (kg)', 'litra (L)', 'kilometri (km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '", mikä painoyksikkö sopii parhaiten sulkuihin?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Kevyemmissä esineissä (mansikka, lyijykynä, keksi) käytetään grammaa (g); painavammissa (kehonpaino, riisisäkki, vesimeloni) kilogrammaa (kg).', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' kg') : (Math.floor(g / 1000) + ' kg ' + (g % 1000) + ' grammaa');
      return H.mkQ(1, 'Katso kuvan 5 kg:n vaakaa (jokainen asteikkoväli on 100 g). Kuinka paljon tämä hedelmäpussi painaa?',
        lbl, [(g / 100) + ' kg', (Math.floor(g / 1000) + 1) + ' kg', g + ' kg'],
        'Osoitin on kohdassa ' + lbl + ' (eli ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, 'Jokainen jauhopussi painaa ' + packG + ' g. Kuinka monta tällaista jauhopussia painaa yhteensä tasan 1 kg?',
        cnt + ' pussia', [(cnt * 2) + ' pussia', (cnt + 1) + ' pussia', '10 pussia'],
        '1 kg = 1 000 g; 1 000 ÷ ' + packG + ' = ' + cnt + ' pussia.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'Jokainen omena painaa ' + g + ' g, ' + n + ' samanpainoista omenaa. Kuinka monta grammaa ne painavat yhteensä?',
        tot + ' grammaa', [(tot + g) + ' grammaa', (g + n) + ' grammaa', (tot - g) + ' grammaa'],
        g + ' × ' + n + ' = ' + tot + ' grammaa.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'Sokeripussi painaa ' + a + ' g ja suolapussi ' + b + ' g. Kuinka monta kilogrammaa ja grammaa pussit painavat yhteensä?',
        '1 kg ' + (tot - 1000) + ' grammaa', ['1 kg ' + tot + ' grammaa', '2 kg ' + (tot - 1000) + ' grammaa', (tot - 1000) + ' grammaa'],
        a + ' + ' + b + ' = ' + tot + ' g = 1 kg ' + (tot - 1000) + ' grammaa.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, '1 kg:n punapapupussista käytetään ' + sub + ' g papukeittoon. Kuinka monta grammaa jää jäljelle?',
        rem + ' grammaa', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' grammaa', (rem - 100) + ' grammaa', (1000 + sub) + ' grammaa'],
        '1 000 − ' + sub + ' = ' + rem + ' grammaa.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, 'Kumpi on painavampi: 1 kg rautaa vai 1 000 g puuvillaa?',
        'Molemmat painavat yhtä paljon', ['1 kg rautaa on painavampi', '1 000 g puuvillaa on painavampi', 'Ei voida verrata'],
        '1 kg = 1 000 g, joten rauta ja puuvilla painavat täsmälleen yhtä paljon!', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, 'Kuinka monta grammaa on ”puoli kilogrammaa” sianlihaa?',
        '500 grammaa', ['50 grammaa', '5 grammaa', '250 grammaa'],
        '1 kg = 1 000 g, joten puoli kilogrammaa = 500 g.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' kg ' + g + ' g” vastaa kuinka montaa grammaa? (Muista 0 satojen paikalla!)',
        tot + ' grammaa', [(kg * 100 + g) + ' grammaa', (kg * 1000 + g * 10) + ' grammaa', (kg + g) + ' grammaa'],
        kg + ' kg = ' + (kg * 1000) + ' g, plus ' + g + ' g = ' + tot + ' g (älä unohda nollaa satojen paikalta, ettei tule ' + (kg * 100 + g) + ' g!).',
        { mode: 'fill', trap: 'Nollan unohtaminen satojen paikalta muunnettaessa kg → g' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'Appelsiinikori painaa korin kanssa yhteensä ' + tot + ' g. Tyhjä hedelmäkori painaa ' + basket + ' g. Mikä on appelsiinien nettopaino grammoina?',
        net + ' grammaa', [(tot + basket) + ' grammaa', tot + ' grammaa', (net - basket) + ' grammaa'],
        'Nettopaino = kokonaispaino − tyhjän korin paino = ' + tot + ' − ' + basket + ' = ' + net + ' grammaa.',
        { mode: 'fill', trap: 'Nettopainon laskeminen kokonaispainosta' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, 'Kun ' + known + ' g painava vesimeloni ja viinirypäleterttu laitetaan yhdessä kuvan vaakaan (jokainen väli on 100 g), vaaka näyttää kokonaispainon. Kuinka monta grammaa viinirypäleterttu painaa?',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'Vaa\'asta luettu kokonaispaino = ' + totG + ' g; viinirypäleiden paino = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'Tunnetun esineen vähentäminen vaa\'an lukemasta' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, 'Järjestä ”2 kg 40 g, 2 400 g, 3 kg, 980 g” kevyimmästä painavimpaan (kaikki oikein pisteeseen):',
        '980 g < 2 kg 40 g < 2 400 g < 3 kg',
        ['980 g < 2 400 g < 2 kg 40 g < 3 kg', '3 kg < 2 kg 40 g < 980 g < 2 400 g', '2 kg 40 g < 980 g < 2 400 g < 3 kg'],
        'Muunna kaikki grammoiksi vertailua varten: 980 g < 2 040 g < 2 400 g < 3 000 g.',
        { mode: 'mc', trap: '2 kg 40 g (2040 g) on pienempi kuin 2400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'Kestokassi kestää enintään ' + limitKg + ' kg. Kassiin laitetaan ' + n + ' rasiaa keksejä, joista jokainen painaa ' + boxG + ' g. Ylittyykö painoraja? Kuinka monta grammaa ylittyy tai mahtuu vielä lisää?',
        'Ylittyy, liikaa on ' + (totG - limitKg * 1000) + ' grammaa',
        ['Ei ylity, tilaa jää vielä 250 g', 'Tasan 2 kg', 'Ylittyy, liikaa on 450 g'],
        '5 × 450 = 2 250 g > 2 000 g (2 kg), ylitys on 2 250 − 2 000 = 250 g!',
        { mode: 'mc', trap: 'Muunna grammoiksi ennen painorajan vertailua' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, 'Paketti A painaa 1 kg 250 g, ja se on ' + diff + ' g kevyempi kuin paketti B. Kuinka monta grammaa paketti B painaa?',
        b + ' grammaa', [(a - diff) + ' grammaa', (b + 100) + ' grammaa', (a + 1000) + ' grammaa'],
        'Koska A on kevyempi, B on painavampi. Lasketaan yhteen: 1 250 + ' + diff + ' = ' + b + ' g (älä vähennä pelkän ”kevyempi”-sanan takia!).',
        { mode: 'fill', trap: 'Käänteinen vertailu: ”kevyempi” tarkoittaa yhteenlaskua' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(Lauseketehtävä) Omenalahjarasiassa on ' + n + ' samankokoista omenaa, ja koko rasia painaa yhteensä ' + tot + ' g. Tyhjä rasia painaa ' + box + ' g. Kuinka monta grammaa yksi omena painaa keskimäärin? (Käytä sulkeita lausekkeessa)',
        each + ' grammaa', [Math.round(tot / n) + ' grammaa', (tot - box) + ' grammaa', (each + 20) + ' grammaa'],
        'Laskulauseke: (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' g (muista vähentää tyhjän rasian paino ennen jakamista!).',
        { mode: 'word', trap: 'Vähennä ensin tyhjä rasia ja jaa sitten (käytä sulkeita)' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(Pohdintatehtävä) Vaaka näyttää, että 1 vesimeloni painaa tasan saman verran kuin 4 samanlaista omenaa. Jos jokainen omena painaa ' + apple + ' g, kuinka monta grammaa 1 vesimeloni ja 2 omenaa painavat yhteensä?',
        tot + ' grammaa', [melon + ' grammaa', (apple * 5) + ' grammaa', (apple * 8) + ' grammaa'],
        '1 vesimeloni + 2 omenaa = 4 + 2 = 6 omenan paino: ' + apple + ' × 6 = ' + tot + ' g!',
        { mode: 'word', trap: 'Kokonaispainon laskeminen korvaamalla' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, 'Kirjoita luku ” ' + d + ' dollaria ' + c + ' kymmensenttistä” hongkongilaisen kaupan hintalappumuodossa (kahdella desimaalilla):',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 kymmensenttinen = 10 senttiä = $0.10, joten ' + d + ' dollaria ' + c + ' kymmensenttistä kirjoitetaan ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, 'Paperitarvikkeen hintalapussa lukee ”$' + d + '.' + c + ' 0”. Kuinka monta dollaria ja kymmensenttistä se on?',
        d + ' dollaria ' + c + ' kymmensenttistä', [d + ' dollaria ' + (c * 10) + ' kymmensenttistä', c + ' dollaria ' + d + ' kymmensenttistä', d + ' dollaria ' + c + ' senttiä'],
        'Desimaalipilkun ensimmäinen numero oikealla tarkoittaa kymmensenttisiä, joten se on ' + d + ' dollaria ' + c + ' kymmensenttistä.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Kuulakärkikynä maksaa ' + d1 + ' dollaria ' + c1 + ' kymmensenttistä ja vihko ' + d2 + ' dollaria ' + c2 + ' kymmensenttistä. Kuinka monta dollaria ne maksavat yhteensä?',
        tot.toFixed(1) + ' €', [H.rd(tot + 1, 1).toFixed(1) + ' €', H.rd(tot - 1, 1).toFixed(1) + ' €', H.rd(tot + 0.2, 1).toFixed(1) + ' €'],
        'Laske dollarit dollareihin ja kymmensenttiset kymmensenttisiin: ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' euroa.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Laske: $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' kymmensenttistä + ' + c2 + ' kymmensenttistä = ' + (c1 + c2) + ' kymmensenttistä (siirrä 1 dollari, jää ' + (c1 + c2 - 10) + ' kymmensenttistä), yhteensä $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, 'Laske: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' kymmensenttisestä ei voi vähentää ' + c2 + ' kymmensenttistä, lainataan 1 dollari = 10 kymmensenttistä: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, 'Kuinka monta 50 sentin ($0.50) kolikkoa tarvitaan, jotta summa on tasan ' + dollars + ' dollaria?',
        (dollars * 2) + ' kpl', [dollars + ' kpl', (dollars * 5) + ' kpl', (dollars * 10) + ' kpl'],
        '2 × 50 senttiä = 1 dollari, joten ' + dollars + ' dollariin tarvitaan ' + dollars + ' × 2 = ' + (dollars * 2) + ' kpl 50 sentin kolikoita.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, 'Yhden ' + note + ' Hongkongin dollarin setelin voi vaihtaa tasan kuinka moneksi ' + small + ' dollarin seteliä?',
        cnt + ' kpl', [(cnt * 2) + ' kpl', (cnt + 1) + ' kpl', (cnt - 1) + ' kpl'],
        note + ' ÷ ' + small + ' = ' + cnt + ' kpl.', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'Lompakossa on ' + n5 + ' kpl 5 dollarin, ' + n2 + ' kpl 2 dollarin ja ' + n50c + ' kpl 50 sentin kolikoita. Kuinka monta dollaria ne ovat yhteensä?',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, 'Satukirja maksaa $' + price.toFixed(2) + '. Jos maksat 50 dollarin setelillä, kuinka monta dollaria saat takaisin?',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, 'Sama juomapullo maksaa kaupassa A $' + p1.toFixed(2) + ' ja kaupassa B $' + p2.toFixed(2) + '. Kuinka monta dollaria halvempi se on kaupassa B kuin kaupassa A?',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, 'Mikä seuraavista kolikkoarvoista EI ole käytössä Hongkongin nykyisessä valuutassa?',
        '3 dollaria', ['2 dollaria', '5 kymmensenttistä', '10 euroa'],
        'Hongkongin käytössä olevat kolikot ovat 10 senttiä, 20 senttiä, 50 senttiä, 1 dollari, 2 dollaria, 5 dollaria ja 10 dollaria. 3 dollarin kolikkoa ei ole.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'Aino osti munatortun ($' + a.toFixed(2) + '), mehun ($' + b.toFixed(2) + ' ) ja leivän ($' + c.toFixed(2) + '). Kuinka monta dollaria ne maksavat yhteensä?',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, 'Koulureppu maksaa $' + price.toFixed(2) + '. Jos maksat 100 dollarin setelillä, kuinka monta dollaria saat takaisin? (Muista lainata dollareista sentteihin!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        'Kirjoita $100 muodossa $100.00 ja lainaa 1 dollari: $100.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Älä laske vahingossa $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Lainaamisen unohtaminen vähennettäessä senttejä tasadollareista' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, 'Kuvakirja maksaa ' + a + ' dollaria ja värikynärasia maksaa $' + b.toFixed(2) + '. Kuinka monta dollaria ne maksavat yhteensä?',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' dollaria on $' + a + '.00. Tasaa desimaalipisteet yhteenlaskussa: $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: 'Desimaalipisteiden kohdistusvirhe tasadollareiden ja senttien välillä' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'Leluhahmo maksaa $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' mukana on nyt vain $' + have.toFixed(2) + '. Kuinka monta dollaria häneltä vielä puuttuu?',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        'Puuttuva summa = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'Puuttuvan summan laskeminen lainaamalla' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, 'Kioskin hinnasto: voileipä $12.80, kuuma kaakao $9.50, salaatti $25.00. Onni osti vain yhden voileivän ja yhden kuuman kaakaon. Kuinka monta dollaria hän maksaa yhteensä?',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'Salaatin hinta on ylimääräinen tieto. Kokonaishinta = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'Hinnaston ylimääräinen tieto häiritsee' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, 'Kirjoita luku ” ' + d + ' dollaria ' + c + ' kymmensenttistä” hintalapuksi kirjoittaessaan Leo kirjoitti ”$' + d + '.0' + c + '”. Onko tämä oikein? Miten se tulisi kirjoittaa?',
        'Väärin, oikea merkintä on $' + d + '.' + c + '0',
        ['Oikein, se on $' + d + '.0' + c, 'Väärin, oikea merkintä on $' + d + '.00' + c, 'Väärin, oikea merkintä on $0. ' + d + c],
        c + ' kymmensenttistä = ' + (c * 10) + ' senttiä, joten se kirjoitetaan kymmenesosien paikalle: $' + d + '.' + c + '0($' + d + '.0' + c + ' on ' + c + ' senttiä!).',
        { mode: 'mc', trap: 'Kymmensenttiset sekoitettu sentteihin ($X.0Y vs. $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, 'Koulutarvikkeet maksavat yhteensä $' + price.toFixed(2) + '. Sofia maksoi kahdella 20 dollarin setelillä. Kuinka monta dollaria hänen pitäisi saada takaisin?',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'Kaksi 20 dollarin seteliä on yhteensä $40.00; takaisin = $40.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: 'Useamman setelin kokonaissumman laskeminen' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Lauseketehtävä) Kaupan tarjous: ”Osta vähintään $50:lla, saat $5 alennusta”. Äiti osti hedelmiä $28.50:lla ja maitoa $26.80:lla sekä maksoi 100 dollarin setelillä. Kuinka monta dollaria hän saa takaisin? (Käytä sulkeita lausekkeessa)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        'Lauseke: 100 − (28.50 + 26.80 − 5) = 100 − 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Alennus ja vaihtoraha 100 dollarista desimaaleilla' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Lauseketehtävä) Yksi suklaarasia maksaa $' + p.toFixed(2) + ', isä osti 2 rasiaa ja maksoi 50 $:n setelillä. Kuinka paljon hänen pitäisi saada vaihtorahaa?',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 rasiaa maksaa yhteensä $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + '; vaihtorahaa saa $50.00 - $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Kahden samanhintaisen tuotteen yhteishinta ja vaihtoraha' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, 'Tarkastele kuvan kahta suoraa A ja B. Millainen suhde niillä on toisiinsa?',
        'Ne ovat yhdensuuntaisia (yhdensuuntaiset suorat)', ['Ne ovat kohtisuorassa toisiaan vastaan', 'Ne leikkaavat toisensa terävässä kulmassa', 'Kaarevat viivat'],
        'Suorat A ja B eivät koskaan leikkaa toisiaan, vaikka niitä jatkaisi kuinka pitkälle kumpaankin suuntaan, ja niiden välinen kohtisuora etäisyys on kaikkialla sama. Ne ovat yhdensuuntaiset suorat.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, 'Kuvassa kaksi suoraa leikkaa toisensa suorassa kulmassa (90°). Miten näitä kahta suoraa kutsutaan?',
        'Kohtisuorat (ovat kohtisuorassa toisiaan vastaan)', ['Yhdensuuntaiset suorat (yhdensuuntaisia)', 'Kaareva viiva', 'Kaari'],
        'Suorassa kulmassa leikkaavia suoria kutsutaan kohtisuoriksi suoriksi; vasta suorat, jotka eivät koskaan leikkaa toisiaan, ovat yhdensuuntaisia suoria.',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, 'Mikä seuraavista kuvaa parhaiten yhdensuuntaisten suorien määritelmää samassa tasossa?',
        'Kaksi suoraa eivät koskaan leikkaa toisiaan, ja niiden välinen kohtisuora etäisyys on kaikkialla sama',
        ['Kaksi janaa ovat yhdensuuntaisia, kunhan ne eivät tällä hetkellä kosketa toisiaan', 'Kahden janan pituuden on oltava täsmälleen sama', 'Kahden suoran on oltava vaakasuorassa asennossa'],
        'Yhdensuuntaisuudessa oleellista on, etteivät suorat leikkaa koskaan niitä äärettömästi jatkettaessa ja että niiden välinen kohtisuora etäisyys on kaikkialla sama – pituudella tai vaakasuoralla asennolla ei ole väliä.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['Suoran metroradan kaksi kiskoa', 'Viivaimen ylä- ja alareunan suorat reunat', 'Suojatien valkoiset suorat raidat', 'Suorakulmaisen liitutaulun ylä- ja alareuna']);
      return H.mkQ(1, 'Mikä seuraavista arkielämän esimerkeistä kuvaa parhaiten yhdensuuntaisia suoria?',
        good, ['Avattujen saksien kaksi terää', 'Kellon tunti- ja minuuttiviisari tasan kello 3', 'V-kirjaimen kaksi viivaa'],
        good + ' välillä on kaikkialla sama etäisyys eivätkä ne leikkaa toisiaan, joten ne ovat esimerkki yhdensuuntaisista suorista.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, 'Kuinka monta paria yhdensuuntaisia vastakkaisia sivuja suorakulmiossa on yhteensä?',
        '2 paria', ['1 pari', '4 paria', '0 paria'],
        'Suorakulmiossa on ylä- ja alasivu (1 pari) sekä vasen ja oikea sivu (1 pari), eli yhteensä 2 paria yhdensuuntaisia vastakkaisia sivuja.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, 'Katso kuvan puolisuunnikasta. Kuinka monta paria yhdensuuntaisia sivuja siinä on, ja mitkä sivut ne ovat?',
        'Vain 1 pari (yläsivu A ja alasivu C)', ['2 paria (A ja C sekä B ja D)', '4 paria', 'Ei yhdensuuntaisia sivuja'],
        'Puolisuunnikkaassa on vain yksi pari yhdensuuntaisia vastakkaisia sivuja (A // C); kyljet B ja D leikkaavat toisensa, kun niitä jatketaan ylöspäin.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, 'Kuinka monta paria yhdensuuntaisia sivuja kolmiossa voi enintään olla?',
        '0 paria (ei yhdensuuntaisia sivuja)', ['1 pari', '2 paria', '3 paria'],
        'Kolmion mitkä tahansa kaksi sivua leikkaavat kärjessä, joten sillä ei voi koskaan olla yhdensuuntaisia sivuja!', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, 'Kuinka monta paria yhdensuuntaisia vastakkaisia sivuja säännöllisessä kuusikulmiossa on yhteensä?',
        '3 paria', ['2 paria', '6 paria', '1 pari'],
        'Säännöllisen kuusikulmion 6 sivua ovat pareittain vastakkain yhdensuuntaisia, joten yhdensuuntaisia pareja on yhteensä 6 ÷ 2 = 3.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Suorat A ja B ovat yhdensuuntaisia. Jos niiden välinen kohtisuora etäisyys on vasemmasta päästä mitattuna ' + d + ' cm, kuinka monta cm on suorien välinen kohtisuora etäisyys 20 cm oikealle siirryttäessä?',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        'Yhdensuuntaisten suorien välinen etäisyys on kaikkialla sama, joten kuinka kauas oikealle tahansa siirryttäessäkin kohtisuora etäisyys on edelleen ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, 'Mitä geometriavälineparia käytetään yleensä liu\'uttamalla, kun halutaan piirtää tarkasti yhdensuuntainen suora annetulle suoralle?',
        'Viivainta ja suorakulmaista kolmioviivainta', ['Vain harppia', 'Vain pyyhekumia', 'Vain astemittaa'],
        'Kun kolmioviivaimen toinen suorakulmainen sivu pidetään tiukasti viivainta vasten ja sitä liu\'utetaan, yhdensuuntaisen suoran voi piirtää tarkasti.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'Mikä seuraavista tavallisista isoista painokirjaimista sisältää parin yhdensuuntaisia viivoja?',
        good, ['L', 'T', 'V'],
        'Kirjaimessa ' + good + ' sisältää keskenään yhdensuuntaisia viivoja; kirjaimissa L ja T on vain kohtisuoria viivoja ja V-kirjaimen viivat leikkaavat toisensa.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, 'Kaksi suoraa on kallellaan 45° oikealle yläviistoon, ja niiden välinen etäisyys on kaikkialla sama. Ovatko ne yhdensuuntaisia suoria?',
        'Kyllä, yhdensuuntaiset suorat voivat olla vaaka-, pysty- tai missä tahansa vinossa suunnassa',
        ['Eivät, yhdensuuntaisten suorien on oltava vaakasuoria', 'Eivät, vinot suorat eivät koskaan ole yhdensuuntaisia', 'Vain pystysuorat suorat ovat yhdensuuntaisia'],
        'Kunhan suorat eivät samassa tasossa koskaan leikkaa toisiaan, ne voivat olla yhdensuuntaisia missä suunnassa tahansa (vaaka-, pysty- tai vinossa)!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, 'Katso kuvan kahta vihreää janaa. Ne eivät nyt leikkaa toisiaan. Ovatko ne yhdensuuntaisia? Miksi?',
        'Eivät ole, koska niiden välinen etäisyys kapenee ja oikealle jatkettaessa ne varmasti leikkaavat toisensa',
        ['Ovat, koska kuvassa viivat eivät kosketa toisiaan', 'Kyllä, koska ne ovat molemmat suoria', 'Ei voida päätellä'],
        'Yhdensuuntaisuutta arvioitaessa täytyy katsoa, leikkaavatko viivat, jos niitä jatketaan äärettömästi! Kuvassa väli on vasemmalla leveämpi ja oikealla kapeampi, joten jatkettaessa ne leikkaavat eivätkä ole yhdensuuntaisia!',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: 'Lyhyiden janojen luuleminen yhdensuuntaisiksi vain koska ne eivät vielä leikkaa' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, 'Jana A on 3 cm pitkä ja jana B on 10 cm pitkä. Molemmat janat ovat vaakasuorassa, ja niiden välinen etäisyys on kaikkialla 4 cm. Ovatko ne yhdensuuntaisia?',
        'Ovat yhdensuuntaisia (yhdensuuntaisuus ei riipu janojen pituudesta)', ['Eivät ole yhdensuuntaisia, koska ne eivät ole yhtä pitkiä', 'Eivät ole yhdensuuntaisia, koska toinen on liian lyhyt', 'Ne voidaan laskea vain kohtisuoriksi'],
        'Yhdensuuntaisuudessa ratkaisee vain sama suunta ja se, etteivät viivat jatkettaessakaan leikkaa – janojen pituudella ei ole mitään merkitystä!',
        { mode: 'mc', trap: 'Väärinkäsitys, että yhdensuuntaisten janojen pitäisi olla yhtä pitkiä' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, 'Samassa tasossa suora A on kohtisuorassa suoraa C vastaan ja myös suora B on kohtisuorassa suoraa C vastaan (A ja B ovat eri suoria). Millainen suhde suorilla A ja B on?',
        'Yhdensuuntaiset', ['Ne ovat kohtisuorassa toisiaan vastaan', 'Ne leikkaavat terävässä kulmassa', 'Niillä ei ole mitään suhdetta'],
        'Samassa tasossa kaksi samaa suoraa vastaan kohtisuorassa olevaa suoraa ovat aina yhdensuuntaisia (esimerkiksi tikkaiden pystypuut ovat kohtisuorassa puolia vastaan).',
        { mode: 'mc', trap: 'Kaksi samaa kolmatta suoraa vastaan kohtisuoraa suoraa ovat aina yhdensuuntaisia' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, 'Kahden yhdensuuntaisen suoran välinen kohtisuora etäisyys on ' + d + ' cm. Jos yhdensuuntaisten suorien välille piirretään niitä yhdistävä vino jana, millainen on tämän vinon janan pituus?',
        'Suurempi kuin ' + d + ' cm', ['Yhtä suuri kuin ' + d + ' cm', 'Pienempi kuin ' + d + ' cm', 'On varmasti ' + (d * 2) + ' cm'],
        'Kahden yhdensuuntaisen suoran välisistä janoista kohtisuora jana on lyhin, joten mikä tahansa niitä yhdistävä vino jana on varmasti pidempi kuin kohtisuora etäisyys ' + d + ' cm!',
        { mode: 'mc', trap: 'Kohtisuora jana on lyhin yhdensuuntaisten suorien välillä' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'Isossa E-kirjaimessa ylä-, keski- ja alavaakaviivat ovat kaikki keskenään yhdensuuntaisia. Kuinka monta paria yhdensuuntaisia viivoja niistä voidaan muodostaa yhteensä?',
        '3 paria (ylä ja keski, keski ja ala, ylä ja ala)', ['1 pari', '2 paria', '6 paria'],
        '3 keskenään yhdensuuntaista suoraa voidaan yhdistää pareiksi seuraavasti: 1. ja 2., 2. ja 3. sekä 1. ja 3., eli yhteensä 3 paria!',
        { mode: 'mc', trap: '3 yhdensuuntaisesta suorasta tulee 3 paria, ei 2 paria' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, 'Kahden vaakasuoran yhdensuuntaisen suoran välille piirretään 3 kohtisuoraa janaa yhdistämään ylä- ja alasuora. Millaiset ovat näiden kolmen kohtisuoran janan pituudet ja keskinäinen asento?',
        'Ne ovat täsmälleen yhtä pitkiä ja keskenään yhdensuuntaisia',
        ['Niiden pituudet vaihtelevat, mutta ne ovat yhdensuuntaisia', 'Ne ovat yhtä pitkiä, mutta ne leikkaavat toisensa', 'Vain keskimmäinen on pisin'],
        'Yhdensuuntaisten suorien välinen etäisyys on kaikkialla sama, ja samaa suoraa vastaan kohtisuorassa olevat janat ovat yhdensuuntaisia. Siksi kaikki 3 kohtisuoraa janaa ovat sekä yhtä pitkiä että yhdensuuntaisia!',
        { mode: 'mc', trap: 'Kaikki yhdensuuntaisten suorien väliset kohtisuorat janat ovat yhtä pitkiä ja yhdensuuntaisia' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(Pohdintatehtävä) Kun samassa tasossa asetetaan ristiin kaksi erisuuntaista yhdensuuntaisten suorien paria, mihin nelikulmiotyyppiin niiden keskelle rajautuva nelikulmio kuuluu varmasti?',
        'Suunnikas', ['Puolisuunnikas', 'Neliö', 'Kolmio'],
        'Keskelle muodostuvassa nelikulmiossa on täsmälleen kaksi paria yhdensuuntaisia vastakkaisia sivuja, joten se on varmasti suunnikas (jos parit ovat kohtisuorassa, se on suorakulmio tai neliö, jotka ovat nekin suunnikkaita)!',
        { mode: 'mc', trap: 'Kahden yhdensuuntaisen suoraparin leikatessa muodostuu aina suunnikas' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(Pohdintatehtävä) Kuinka monta paria yhdensuuntaisia sivuja on säännöllisessä viisikulmiossa? (Ole tarkkana parittoman sivumäärän säännöllisten monikulmioiden kanssa!)',
        '0 paria (ei yhdensuuntaisia sivuja)', ['1 pari', '2 paria', '5 paria'],
        'Vain säännöllisissä parillisen sivumäärän monikulmioissa (neliö, säännöllinen kuusikulmio, säännöllinen kahdeksankulmio...) on yhdensuuntaisia vastakkaisia sivuja; säännöllisessä viisikulmiossa mitkään kaksi sivua eivät ole yhdensuuntaisia!',
        { mode: 'mc', trap: 'Säännöllisessä parittoman sivumäärän monikulmiossa ei ole yhdensuuntaisia vastakkaisia sivuja' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, 'Mikä seuraavista ominaisuuksista pätee aina suunnikkaaseen?',
        'Siinä on kaksi paria yhdensuuntaisia vastakkaisia sivuja, ja vastakkaiset sivut ovat yhtä pitkiä',
        ['Siinä on vain yksi pari yhdensuuntaisia vastakkaisia sivuja', 'Kaikkien neljän sivun on oltava yhtä pitkiä', 'Kaikkien neljän kulman on oltava suoria kulmia'],
        'Suunnikkaassa on kaksi paria yhdensuuntaisia ja yhtä pitkiä vastakkaisia sivuja sekä yhtä suuret vastakkaiset kulmat, mutta siinä ei välttämättä ole suoria kulmia tai kaikki sivut eivät ole yhtä pitkiä.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, 'Miksi kutsutaan nelikulmiota, jossa on vain yksi pari yhdensuuntaisia vastakkaisia sivuja?',
        'Puolisuunnikas', ['Suunnikas', 'Suorakulmio', 'Neliö'],
        'Nelikulmio, jossa on vain yksi pari yhdensuuntaisia vastakkaisia sivuja, on puolisuunnikas.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'Suunnikkaan kahden vierekkäisen sivun pituudet ovat ' + a + ' cm ja ' + b + ' cm. Kuinka monta cm ovat muiden kahden sivun pituudet?',
        a + ' cm ja ' + b + ' cm', [a + ' cm ja ' + a + ' cm', b + ' cm ja ' + b + ' cm', (a + b) + ' cm ja ' + b + ' cm'],
        'Suunnikkaan vastakkaiset sivut ovat yhtä pitkiä, joten vastakkaisten sivujen pituudet ovat yhä ' + a + ' cm ja ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'Suunnikkaan kahden vierekkäisen sivun pituudet ovat ' + a + ' senttimetriä ja ' + b + ' senttimetriä. Mikä on sen neljän sivun yhteispituus (piiri) senttimetreinä?',
        p + ' senttimetriä', [(a + b) + ' senttimetriä', (a * b) + ' senttimetriä', (2 * a + b) + ' senttimetriä'],
        'Vastakkaiset sivut ovat yhtä pitkiä, joten yhteispituus = (' + a + ' + ' + b + ') × 2 = ' + p + ' senttimetriä.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, 'Kuinka monta suoraa kulmaa suorakulmaisessa puolisuunnikkaassa on yhteensä?',
        '2 kpl', ['1 kpl', '3', '4 lukua'],
        'Puolisuunnikkaan ylä- ja alakanta ovat yhdensuuntaisia. Jos kylki on kohtisuorassa kantaa vastaan, se muodostaa suoran kulman sekä ylä- että alakannan kanssa, eli yhteensä 2 suoraa kulmaa!', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, 'Mikä muu erityisominaisuus tasakylkisellä puolisuunnikkaalla on sen lisäksi, että siinä on vain yksi pari yhdensuuntaisia vastakkaisia sivuja?',
        'Sen kaksi ei-yhdensuuntaista kylkeä ovat yhtä pitkiä', ['Sen yläkanta ja alakanta ovat yhtä pitkiä', 'Kaikki neljä sivua ovat yhtä pitkiä', 'Kaikki neljä kulmaa ovat suoria kulmia'],
        'Tasakylkisen puolisuunnikkaan kaksi vinoa kylkeä ovat yhtä pitkiä (mutta ylä- ja alakanta eivät voi olla yhtä pitkiä, muuten kuviosta tulee suunnikas!).', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, 'Alakoulun matematiikan luokittelun mukaan mikä seuraavista nelikulmioista KUULUU suunnikkaisiin?',
        'Sekä suorakulmio että neliö kuuluvat suunnikkaisiin',
        ['Vain vinot kuviot ovat suunnikkaita, suorakulmio ei ole', 'Puolisuunnikas kuuluu suunnikkaisiin', 'Vain neliö kuuluu, suorakulmio ei'],
        'Sekä suorakulmiossa että neliössä on kaksi paria yhdensuuntaisia vastakkaisia sivuja, joten ne täyttävät täysin suunnikkaan määritelmän!', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'Leo haluaa rakentaa suunnikkaan 4 pillistä. Millä seuraavista pillien pituusjoukoista suunnikkaan VOI muodostaa?',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        'Suunnikkaan vastakkaisten sivujen on oltava yhtä pitkiä, joten 4 pillin on muodostettava kaksi yhtä pitkää paria (6, 6, 9, 9).', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, 'Jos halutaan rakentaa tasakylkinen puolisuunnikas, mikä seuraavista sivunpituusjoukoista sopii parhaiten?',
        'Yläkanta 5 cm, alakanta 9 cm, molemmat kyljet 6 cm',
        ['Yläkanta 7 cm, alakanta 7 cm, molemmat kyljet 6 cm', 'Kaikki neljä sivua ovat 6 cm', 'Yläkanta 5 cm, alakanta 9 cm, kyljet 4 cm ja 7 cm'],
        'Tasakylkisessä puolisuunnikkaassa kylkien on oltava yhtä pitkiä ja ylä- ja alakannan eripituisia (jos sekä ylä- että alakanta ovat 7 cm, kuviosta tulee suunnikas!).', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, 'Miksi kutsutaan puolisuunnikkaan yhdensuuntaisia vastakkaisia sivuja?',
        'Yläkanta ja alakanta', ['Kaksi kylkeä', 'Lävistäjät', 'Korkeus ja vino sivu'],
        'Puolisuunnikkaan yhdensuuntaiset vastakkaiset sivut ovat yläkanta ja alakanta (vaikka puolisuunnikas olisi kyljellään, yhdensuuntaiset sivut ovat silti sen kannat!).', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, 'Haitariportit ja taitettavat telineet tehdään usein suunnikkaan muotoisesta verkosta. Mitä suunnikkaan ominaisuutta siinä hyödynnetään?',
        'Helppo liikuttaa ja muuttaa muotoa (ei ole jäykkä)', ['Ei muuta koskaan muotoaan (on jäykkä)', 'Vain yksi pari yhdensuuntaisia sivuja', 'Kaikki neljä kulmaa ovat aina suoria kulmia'],
        'Kolmio on jäykkä eikä muuta helposti muotoaan; suunnikas liikkuu ja venyy helposti, joten se sopii hyvin haitariportteihin.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, 'Kuinka monta sivua ja kulmaa on sekä suunnikkaassa että puolisuunnikkaassa?',
        '4 sivua, 4 kulmaa', ['3 sivua, 3 kulmaa', '4 sivua, 2 kulmaa', '5 sivua, 5 kulmaa'],
        'Molemmat ovat nelikulmioita, joten kummassakin on 4 suoraa sivua ja 4 kulmaa.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'Naulalaudalla on kuminauhalla tehty suorakulmio (yläkanta 5 ruutua, alakanta 5 ruutua). Jos vain oikeaa yläkulmaa venytetään 2 ruutua oikealle (yläkanta 7 ruutua, alakanta 5 ruutua), mikä nelikulmio siitä tulee?',
        'Suorakulmainen puolisuunnikas', ['Suunnikas', 'Neliö', 'Neljäkäs'],
        'Yläkanta ja alakanta ovat yhä yhdensuuntaiset, mutta eivät enää yhtä pitkät (7 ≠ 5), ja vasemmalla puolella on edelleen kaksi suoraa kulmaa. Siitä tulee siis suorakulmainen puolisuunnikas!',
        { mode: 'mc', trap: 'Yhden kärjen siirtäminen naulalaudalla muuttaa suunnikkaan puolisuunnikkaaksi' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, 'Kuinka monta suoraa kulmaa puolisuunnikkaassa voi olla enintään?',
        '2 kpl', ['1 kpl', '3', '4 lukua'],
        'Jos nelikulmiossa on 3 suoraa kulmaa, myös 4. kulma on väistämättä suora kulma, jolloin kuvio on suorakulmio (kaksi paria yhdensuuntaisia sivuja, ei enää puolisuunnikas!). Puolisuunnikkaassa voi siis olla enintään 2 suoraa kulmaa!',
        { mode: 'mc', trap: 'Puolisuunnikkaassa ei voi olla 3 tai 4 suoraa kulmaa' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, 'Kuinka monta yhtä pitkää sivua puolisuunnikkaassa voi olla enintään?',
        '3 sivua', ['2 sivua', '4 sivua', '0 sivua'],
        'Jos kaikki 4 sivua ovat yhtä pitkiä, kuvio on neljäkäs tai neliö (kaksi paria yhdensuuntaisia sivuja, ei puolisuunnikas). Tasakylkisessä puolisuunnikkaassa voi kuitenkin olla 3 yhtä pitkää sivua (yläkanta = vasen kylki = oikea kylki)!',
        { mode: 'mc', trap: 'Puolisuunnikkaassa enintään 3 yhtä pitkää sivua (4 sivua tekisi siitä neljäkkään)' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, 'Puolisuunnikasta käännetään 90° kyljelleen niin, että yhdensuuntaiset vastakkaiset sivut ovat vasemmalla ja oikealla. Onko se yhä puolisuunnikas?',
        'Kyllä, kuvion muoto ei muutu kääntämällä', ['Ei, puolisuunnikkaan yhdensuuntaisten sivujen täytyy olla ylhäällä ja alhaalla', 'Se muuttuu suunnikkaaksi', 'Se muuttuu suorakulmioksi'],
        'Niin kauan kuin kuviossa on vain yksi pari yhdensuuntaisia vastakkaisia sivuja, se on puolisuunnikas riippumatta siitä, mihin asentoon sitä käännetään!',
        { mode: 'mc', trap: 'Kuvion muoto ei muutu kääntäessä' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, 'Suorakulmion muotoinen kehys työnnetään vinoon tavalliseksi suunnikkaaksi. Miten sen neljän sivun pituudet ja neljä kulmaa muuttuvat?',
        'Neljän sivun pituudet eivät muutu; neljä suoraa kulmaa muuttuu kahdeksi teräväksi ja kahdeksi tylpäksi kulmaksi',
        ['Neljä sivua lyhenevät; neljä kulmaa pysyvät suorina', 'Vastakkaiset sivut eivät ole enää yhtä pitkiä; siitä tulee puolisuunnikas', 'Neljä sivua pitenevät; syntyy kaksi suoraa kulmaa'],
        'Kehyksen sivujen pituudet eivät muutu, joten vastakkaiset sivut ovat yhä yhtä pitkiä ja yhdensuuntaisia, mutta 4 kulmaa (90°) muuttuu 2 teräväksi ja 2 tylpäksi kulmaksi.',
        { mode: 'mc', trap: 'Kehyksen kallistaminen muuttaa kulmia, mutta ei sivujen pituuksia' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, 'Kuinka monessa kuvioista "neliö, suorakulmio, tavallinen suunnikas, suorakulmainen puolisuunnikas, tasakylkinen puolisuunnikas" on kaksi paria yhdensuuntaisia vastakkaisia sivuja? (Pisteet saa vain täysin oikeasta vastauksesta)',
        '3 kuviota (neliö, suorakulmio, tavallinen suunnikas)', ['1 kuvio (vain tavallinen suunnikas)', '2 kuviota (suorakulmio ja neliö)', 'Kaikissa 5 kuviossa'],
        'Molemmissa puolisuunnikkaissa on vain yksi pari yhdensuuntaisia sivuja; neliössä, suorakulmiossa ja tavallisessa suunnikkaassa on kaksi paria, joten oikea määrä on 3.',
        { mode: 'mc', trap: 'Nelikulmion luokittelussa unohtuvat helposti neliö ja suorakulmio' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(Sanallinen tehtävä) Tasakylkisen puolisuunnikkaan yläkanta on ' + top + ' cm, alakanta on ' + bot + ' cm ja toinen kylki on ' + leg + ' cm. Jos tämän tasakylkisen puolisuunnikkaan ympäri kierretään 30 cm pitkä nauha, riittääkö nauha? Kuinka monta cm jää yli tai puuttuu?',
        'Riittää, jää ' + (30 - p) + ' cm', ['Ei riitä, puuttuu ' + (30 - p) + ' cm', 'Riittää, jää ' + (30 - top - bot - leg) + ' cm', 'Riittää tasan'],
        'Tasakylkisen puolisuunnikkaan molemmat kyljet ovat ' + leg + ' cm, piiri = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm, yli jää 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: 'Tasakylkisen puolisuunnikkaan piiriin lasketaan mukaan molemmat kyljet' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(Pähkinä) Puolisuunnikkaasta, jonka yläkanta on ' + top + ' cm, alakanta on ' + bot + ' cm ja vasen kylki on ' + leg + ' cm, leikataan vasemman kyljen suuntaisesti niin, että se jakautuu suunnikkaaksi ja kolmioksi. Kuinka monta cm pitkä on tämän kolmion kanta?',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        'Muodostuvan suunnikkaan ylä- ja alakanta ovat molemmat ' + top + ' cm, joten alkuperäisestä alakannasta jäljelle jäävä osa (kolmion kanta) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: 'Puolisuunnikkaan jakaminen suunnikkaaksi ja kolmioksi: kantojen pituussuhde' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, 'Katso kuvan kolmion kolmen sivun pituuksia. Mikä kolmio tämä on?',
        'Tasasivuinen kolmio', ['Erisivuinen kolmio', 'Suorakulmainen kolmio', 'Tylppäkulmainen kolmio'],
        'Kaikki kolme sivua ovat ' + s + ' cm (kaikki sivut yhtä pitkiä), joten se on tasasivuinen kolmio.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, 'Katso kuvan kolmion sivujen pituuksia. Mikä kolmio tämä on?',
        'Tasakylkinen kolmio', ['Tasasivuinen kolmio', 'Erisivuinen kolmio', 'Suorakulmainen kolmio'],
        'Kaksi sivua on yhtä pitkiä (kumpikin ' + leg + ' cm) ja kolmas on eri pituinen, joten se on tasakylkinen kolmio.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, 'Katso kuvaa. Tässä kolmiossa on yksi suora kulma ja kaikki kolme sivua ovat eri pituisia (6 cm, 8 cm, 10 cm). Miksi tätä kolmiota kutsutaan?',
        'Suorakulmainen kolmio', ['Tasasivuinen kolmio', 'Tasakylkinen kolmio', 'Tasakylkinen suorakulmainen kolmio'],
        'Kolmiossa on yksi suora kulma ja kolme eri pituista sivua, joten se on suorakulmainen kolmio (ei tasakylkinen).',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, 'Katso kuvaa. Tässä kolmiossa on yksi suora kulma, ja suoran kulman viereiset kaksi sivua ovat molemmat ' + s + ' cm. Mitkä kaksi kolmioluokitusta pätevät siihen samanaikaisesti?',
        'Tasakylkinen suorakulmainen kolmio (sekä tasakylkinen että suorakulmainen)',
        ['Tasasivuinen suorakulmainen kolmio', 'Erisivuinen suorakulmainen kolmio', 'Vain tasakylkinen kolmio, ei suorakulmainen'],
        'Kolmiota, jossa on sekä kaksi yhtä pitkää sivua että yksi suora kulma, kutsutaan tasakylkiseksi suorakulmaiseksi kolmioksi.',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, 'Tasasivuisen kolmion yhden sivun pituus on ' + s + ' senttimetriä, mikä on sen piiri senttimetreinä?',
        p + ' senttimetriä', [(s * 4) + ' senttimetriä', (s * 2) + ' senttimetriä', (s + 3) + ' senttimetriä'],
        'Tasasivuisen kolmion kaikki kolme sivua ovat yhtä pitkiä: ' + s + ' × 3 = ' + p + ' senttimetriä.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, 'Lanka, jonka pituus on ' + p + ' cm, taivutetaan tasan tasasivuiseksi kolmioksi. Kuinka monta cm pitkä sen sivu on?',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        'Sivun pituus = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, 'Tasakylkisen kolmion kanta on ' + base + ' cm ja toinen kylki on ' + leg + ' cm, mikä on sen piiri (cm)?',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        'Molemmat kyljet ovat ' + leg + ' cm, piiri = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, 'Tasakylkisen kolmion piiri on ' + p + ' cm ja kanta on ' + base + ' cm. Kuinka monta cm pitkä kumpikin kylki on?',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        'Kyljen pituus = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, 'Polkupyörän rungot ja siltojen teräsrakenteet tehdään usein kolmion muotoisista osista. Mitä kolmion ominaisuutta siinä hyödynnetään?',
        'Vankka eikä muuta helposti muotoaan (jäykkyys)', ['Helppo venyttää ja lyhentää', 'Kaikki kolme sivua ovat varmasti yhtä pitkiä', 'Siinä on varmasti suora kulma'],
        'Kun kolmion kolmen sivun pituudet on kiinnitetty, sen muoto ei voi muuttua, joten se on erittäin vakaa ja jäykkä.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, 'Millaisia ovat tasasivuisen kolmion kolme kulmaa?',
        'Kaikki kolme kulmaa ovat yhtä suuria (kaikki teräviä kulmia)', ['Yksi suora kulma ja kaksi terävää kulmaa', 'Yksi tylppä kulma ja kaksi terävää kulmaa', 'Kaikki kolme kulmaa ovat erisuuruisia'],
        'Tasasivuisessa kolmiossa kaikki kolme sivua ovat yhtä pitkiä ja kaikki kolme kulmaa ovat yhtä suuria (kaikki 60° teräviä kulmia).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, 'Mikä seuraavista sivunpituuksien ryhmistä muodostaa erisivuisen kolmion?',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        'Sivut 5, 7 ja 9 ovat kaikki eri pituisia, joten kyseessä on erisivuinen kolmio.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, 'Pöydällä on neljä pilliä: 4 cm, 7 cm, 7 cm ja 10 cm. Jos valitaan 3 pilliä tasakylkisen kolmion rakentamiseen, mitkä voi valita?',
        'Valitse 7 cm, 7 cm ja 4 cm (tai 7 cm, 7 cm ja 10 cm)',
        ['Valitse 4 cm, 7 cm ja 10 cm', 'Täytyy käyttää kaikkia 4 pilliä yhdessä', 'Tasakylkistä kolmiota ei voi rakentaa'],
        'Mukana täytyy olla kaksi yhtä pitkää 7 cm pilliä kyljiksi, ja kannaksi sopii joko 4 cm tai 10 cm (7 + 7 > 10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, 'Hongkongin alakoulun matematiikan luokittelun mukaan mikä seuraavista väittämistä on oikein?',
        'Kaikki tasasivuiset kolmiot kuuluvat tasakylkisiin kolmioihin',
        ['Tasasivuinen kolmio ei kuulu tasakylkisiin kolmioihin', 'Kaikki tasakylkiset kolmiot ovat tasasivuisia kolmioita', 'Tasasivuinen kolmio voi olla suorakulmainen kolmio'],
        'Tasakylkinen kolmio määritellään kolmioksi, jossa on vähintään kaksi yhtä pitkää sivua. Koska tasasivuisessa kolmiossa kaikki kolme sivua ovat yhtä pitkiä, se täyttää ehdon "vähintään kaksi yhtä pitkää sivua" ja kuuluu siis väistämättä tasakylkisiin kolmioihin!',
        { mode: 'mc', trap: 'Hongkongin osajoukkomääritelmä: tasasivuinen kuuluu tasakylkisiin' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, 'Kuinka monta suoraa kulmaa kolmiossa voi olla enintään?',
        '1 kpl', ['2 kpl', '3', '0'],
        'Jos kolmiossa olisi 2 suoraa kulmaa, kaksi sivua olisivat yhdensuuntaiset eivätkä kohtaisi kolmanneksi kärjeksi (ja kulmien summa ylittäisi 180°). Siksi suoria kulmia voi olla enintään 1!',
        { mode: 'mc', trap: 'Kolmiossa on enintään 1 suora kulma' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'Aino sanoo: "Voin piirtää tasasivuisen suorakulmaisen kolmion." Oletko samaa mieltä? Miksi?',
        'En ole samaa mieltä, sillä tasasivuisen kolmion kaikki kolme kulmaa ovat yhtä suuria (teräviä kulmia), joten siinä ei voi olla suoraa kulmaa',
        ['Olen samaa mieltä, kun tasasivuinen kolmio suoristetaan, siihen tulee suora kulma', 'Olen samaa mieltä, kun neliö leikataan puoliksi, saadaan tasasivuinen suorakulmainen kolmio', 'En ole samaa mieltä, tasasivuisessa kolmiossa on tylppä kulma'],
        'Neliön leikkaaminen puoliksi tuottaa tasakylkisen suorakulmaisen kolmion (hypotenuusa on pidempi kuin suorakulman kyljet), ei koskaan tasasivuista suorakulmaista kolmiota! Tasasivuisen kolmion kaikki kolme kulmaa ovat aina 60° teräviä kulmia!',
        { mode: 'mc', trap: 'Tasakylkisen suorakulmaisen kolmion sekoittaminen tasasivuiseen suorakulmaiseen kolmioon' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, 'Mikä seuraavista pillien pituuksista EI voi muodostaa kolmiota? (Tarkista kahden lyhyimmän sivun summa!)',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8. Kahden lyhyemmän sivun summa on pienempi kuin pisin sivu, joten niistä ei saa suljettua kolmiota!',
        { mode: 'mc', trap: 'Kahden lyhyimmän sivun summan on oltava suurempi kuin kolmas sivu' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, 'Voiko 4 cm, 5 cm ja 9 cm pitkistä pilleistä muodostaa kolmion asettamalla ne päästä päähän?',
        'Ei voi, koska 4 + 5 = 9, jolloin ne muodostavat vain suoran viivan',
        ['Voi, niistä tulee erisivuinen kolmio', 'Voi, niistä tulee suorakulmainen kolmio', 'Voi, niistä tulee tasakylkinen kolmio'],
        'Kahden lyhyemmän sivun summan on oltava aidosti suurempi kuin kolmas sivu (4 + 5 = 9 muodostaa vain suoran viivan, eikä kolmiota synny!).',
        { mode: 'mc', trap: 'Kolmiota ei synny, vaikka kahden lyhyemmän sivun summa on yhtä suuri kuin kolmas sivu' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, 'Tasakylkisen kolmion kaksi sivua ovat 3 cm ja 7 cm. Mikä on tämän tasakylkisen kolmion piiri (cm)? (Tarkista huolellisesti, voiko kolmion muodostaa!)',
        '17 cm', ['13 cm', 'Molemmat, 13 cm tai 17 cm, ovat mahdollisia', '10 cm'],
        'Jos kylki olisi 3 cm: 3 + 3 = 6 < 7, jolloin kolmiota ei voi muodostaa! Siksi kyljen on oltava 7 cm, sivut ovat 7, 7 ja 3, ja piiri = 7 + 7 + 3 = 17 cm!',
        { mode: 'fill', trap: 'Tasakylkisen kolmion piiriä laskettaessa on kolmioepäyhtälöllä karsittava epäkelvot ratkaisut' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(Sanallinen tehtävä) Neliönmuotoinen rautalanka, jonka sivun pituus on ' + sqS + ' cm, avataan ja taivutetaan tasasivuiseksi kolmioksi. Mikä on tämän tasasivuisen kolmion sivun pituus (cm)?',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        'Langan kokonaispituus = ' + sqS + ' × 4 = ' + p + ' cm; tasasivuisen kolmion sivu = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: 'Piirin säilyminen muotoa vaihdettaessa' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(Pähkinä) Kirjekuoren sisällä on kolmio, josta näkyy vain yksi terävä kulma. Millainen tämä kolmio voi olla?',
        'Se voi olla teräväkulmainen, suorakulmainen tai tylppäkulmainen kolmio',
        ['Sen täytyy olla teräväkulmainen kolmio', 'Sen täytyy olla tasasivuinen kolmio', 'Se ei voi olla tylppäkulmainen kolmio'],
        'Jokaisessa kolmiossa on vähintään 2 terävää kulmaa! Siksi yhden näkyvän terävän kulman perusteella ei voida päätellä muita kulmia – kaikki kolme kolmiotyyppiä ovat mahdollisia!',
        { mode: 'mc', trap: 'Jokaisessa kolmiossa on vähintään kaksi terävää kulmaa' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['Koulun portti', 'Urheilukenttä', 'kirjasto', 'Musiikkiluokka', 'Huvimaja', 'Ruokala', 'Kuvataideluokka', 'Juhlasali', 'Puutarha'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'pohjoinen'], [7, 'etelä'], [5, 'itä'], [3, 'länsi']]);
      return H.mkQ(1, 'Katso oheista koulun karttaa. ” ' + m.items[pack[0]] + '” on kohteen ” ' + m.items[4] + '"?',
        pack[1], ['pohjoinen', 'etelä', 'itä', 'länsi'].filter(function (x) { return x !== pack[1]; }),
        'Kohteesta ' + m.items[4] + ' katsottuna ' + m.items[pack[0]] + ' sijaitsee suunnassa ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'pohjoinen'], [7, 'etelä'], [5, 'itä'], [3, 'länsi']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, 'Katso kuvaa. Mikä paikka sijaitsee kohteesta "' + m.items[4] + '” – mikä paikka【 ' + pack[1] + ' 】on?',
        m.items[pack[0]], bads,
        'Alkaen päivästä ' + m.items[4] + ' ja katsot kohteeseen ' + pack[1] + ' on juuri ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, 'Tavallisessa kartassa, jos suoraan ylhäällä on pohjoinen, mitkä ilmansuunnat ovat suoraan vasemmalla ja suoraan oikealla?',
        'Vasemmalla on länsi ja oikealla on itä', ['Vasemmalla on itä ja oikealla on länsi', 'Vasemmalla on etelä ja oikealla on pohjoinen', 'Vasemmalla on pohjoinen ja oikealla on etelä'],
        'Kartan muistisääntö: ylhäällä pohjoinen, alhaalla etelä, vasemmalla länsi, oikealla itä.', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['itä', 'länsi'], ['länsi', 'itä'], ['pohjoinen', 'etelä'], ['etelä', 'pohjoinen']]);
      return H.mkQ(1, 'Mikä ilmansuunta on täysin vastakkainen suunnalle "' + pack[0] + '”: mikä on täysin vastakkainen ilmansuunta?',
        pack[1], [pack[0], pack[0] === 'itä' || pack[0] === 'länsi' ? 'pohjoinen' : 'itä', pack[0] === 'itä' || pack[0] === 'länsi' ? 'etelä' : 'länsi'],
        'Idän vastakohta on länsi ja etelän pohjoinen, joten vastakkainen suunta on ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, 'Katso kuvaa. Leo kulkee kohteesta "' + m.items[0] + '”, kuljetaan ensin 1 ruutu itään ja sitten 1 ruutu etelään, mihin paikkaan saavutaan?',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' → (itään) ' + m.items[1] + ' → (etelään) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, 'Katso kuvaa. Aino lähtee kohteesta "' + m.items[6] + '”, kuljetaan ensin 2 ruutua pohjoiseen ja sitten 1 ruutu itään, mihin paikkaan saavutaan?',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' 2 ruutua pohjoiseen kohteeseen ' + m.items[0] + ', ja sitten 1 ruutu itään kohteeseen ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Katso oheista kuvaa. Kun lähdetään paikasta ” ' + m.items[6] + '” ruudukon viivoja pitkin (viistoon ei saa kulkea) kohteeseen ” ' + m.items[2] + '”, mikä seuraavista reiteistä on oikea?',
        'Kulje 2 ruutua itään ja sitten 2 ruutua pohjoiseen',
        ['Kulje 2 ruutua länteen ja sitten 2 ruutua pohjoiseen', 'Kulje 2 ruutua itään ja sitten 2 ruutua etelään', 'Kulje 1 ruutu itään ja sitten 2 ruutua pohjoiseen'],
        m.items[6] + ' on vasemmassa alakulmassa, ja ' + m.items[2] + ' on oikeassa yläkulmassa, joten täytyy kulkea 2 ruutua itään ja 2 ruutua pohjoiseen.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, 'Kun ulkona suunnistetaan kompassilla, mihin ilmansuuntaan N-kirjaimella merkitty neulan pää osoittaa aina?',
        'pohjoinen', ['etelä', 'itä', 'länsi'],
        'Englannin N tarkoittaa North (pohjoinen), S tarkoittaa South (etelä), E tarkoittaa East (itä) ja W tarkoittaa West (länsi).', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, 'Ruudukkokartalla 1 ruudun matka vastaa todellisuudessa ' + stepM + ' metriä. Aino kulkee ensin 2 ruutua pohjoiseen ja sitten ' + (steps - 2) + ' ruutua itään. Kuinka monta metriä hän kulkee yhteensä?',
        dist + ' m', [(stepM * 2) + ' m', steps + ' m', (dist + stepM) + ' m'],
        'Kuljettu yhteensä ' + steps + ' ruutua: ' + stepM + ' × ' + steps + ' = ' + dist + ' m.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['P', 'itä'], ['itä', 'etelä'], ['etelä', 'länsi'], ['länsi', 'P']]);
      return H.mkQ(1, 'Kasvosi ovat aluksi kohti suuntaa ” ' + pack[0] + '”. Kun käännyt oikealle yhden suoran kulman verran, mihin suuntaan katsot nyt?',
        pack[1] + ' -suunta', [pack[0] + ' -suunta', pack[1] === 'itä' || pack[1] === 'länsi' ? 'etelä' : 'länsi', pack[1] === 'itä' ? 'länsi' : 'itä'],
        'Kääntyminen oikealle = 90° myötäpäivään (pohjoinen → itä → etelä → länsi → pohjoinen), joten suunnasta ' + pack[0] + ' käännytään suuntaan ' + pack[1] + '.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Katso kuvaa. Missä ilmansuunnassa "' + m.items[8] + '” on kohteen ” ' + m.items[2] + '"?',
        'etelä', ['pohjoinen', 'itä', 'länsi'],
        m.items[8] + ' Mikä viikonpäivä on päivien ' + m.items[2] + ' kohteen alapuolella, joten se on etelässä.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Katso kuvaa. Missä ilmansuunnassa "' + m.items[3] + '” on kohteen ” ' + m.items[5] + '"?',
        'länsi', ['itä', 'pohjoinen', 'etelä'],
        m.items[3] + ' Mikä viikonpäivä on päivien ' + m.items[5] + ' kohteen vasemmalla puolella, joten se on lännessä.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, 'Katso oheista kuvaa. Eino lähtee paikasta ” ' + m.items[0] + '”, kulkee ensin 2 ruutua itään, sitten 2 ruutua etelään ja lopuksi 1 ruudun länteen. Mihin paikkaan hän pysähtyy?',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' → (2 itään) ' + m.items[2] + ' → (2 etelään) ' + m.items[8] + ' → (1 länteen) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: 'Sijainnin jäljittäminen kolmivaiheisella reitillä' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, 'Katso oheista kuvaa. Onni lähtee jostakin paikasta, kulkee ensin 1 ruudun itään ja sitten 1 ruudun etelään, ja saapuu lopuksi paikkaan ” ' + m.items[5] + '”. Mistä paikasta hän【alun perin】lähti?',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        'Takaperin päätellessä kuljetaan vastakkaisiin suuntiin käänteisessä järjestyksessä: kohteesta ' + m.items[5] + ' 1 ruutu pohjoiseen paikkaan ' + m.items[2] + ', ja sitten 1 ruutu länteen takaisin lähtöpaikkaan ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: 'Lähtöpaikan päättely takaperin käänteisessä järjestyksessä' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'Kouluun mennessään Leo lähtee kotoa ja kulkee ensin 300 metriä【pohjoiseen】ja sitten 200 metriä【itään】kouluun. Koulun jälkeen hän palaa kotiin samaa reittiä pitkin. Miten hänen tulee kulkea?',
        'Ensin 200 metriä länteen ja sitten 300 metriä etelään',
        ['Ensin 300 metriä etelään ja sitten 200 metriä länteen', 'Ensin 200 metriä itään ja sitten 300 metriä pohjoiseen', 'Ensin 300 metriä länteen ja sitten 200 metriä etelään'],
        'Samaa reittiä palatessa on kuljettava ensin jälkimmäinen osuus ja sitten ensimmäinen osuus, molemmat vastakkaiseen suuntaan: ensin 200 metriä länteen ja sitten 300 metriä etelään!',
        { mode: 'mc', trap: 'Paluumatkan järjestyksen unohtaminen' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Mikä viikonpäivä on päivien ' + pl[1] + ' (suoraan etelään 400 m). Entä ' + pl[1] + ' Mikä viikonpäivä on päivien ' + pl[0] + ' suunnasta katsottuna?',
        'Suoraan pohjoiseen', ['Suoraan etelään', 'Suoraan itään', 'Suoraan länteen'],
        'Vertailukohdan vaihtuessa suunta kääntyy vastakkaiseksi: ' + pl[1] + ' Mikä viikonpäivä on päivien ' + pl[0] + ' (suoraan pohjoiseen).',
        { mode: 'mc', trap: 'Suunnan kääntyminen vertailupisteen vaihtuessa' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, 'Kun seisot kasvot kohti etelää, mikä ilmansuunta on【vasemmalla】puolellasi? (Varo muistisäännön ”vasemmalla länsi, oikealla itä” mekaanista käyttöä!)',
        'itä', ['länsi', 'pohjoinen', 'etelä'],
        '”Vasemmalla länsi, oikealla itä” pätee vain pohjoiseen katsottaessa! Kun katsot etelään, olet kääntynyt 180°, joten vasemmalla on itä ja oikealla länsi!',
        { mode: 'mc', trap: 'Pohjoissuunnan muistisäännön virheellinen käyttö etelään katsottaessa' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'Robotti lähtee lähtöpisteestä ja kulkee ensin 4 ruutua pohjoiseen, sitten 3 ruutua itään ja sen jälkeen 4 ruutua etelään. Miten sen täytyy kulkea päästäkseen suoraan takaisin lähtöpisteeseen?',
        'Kulje 3 ruutua länteen', ['Kulje 3 ruutua itään', 'Kulje 4 ruutua etelään', 'Kulje 4 ruutua pohjoiseen'],
        '4 ruutua pohjoiseen ja 4 ruutua etelään kumoavat toisensa. Robotti on nyt 3 ruutua lähtöpisteestä itään, joten kulkemalla 3 ruutua länteen se palaa lähtöpisteeseen!',
        { mode: 'mc', trap: 'Paluusuunnan löytäminen pohjois-etelä-liikkeen kumouduttua' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(Sanallinen tehtävä) Suoralla itä–länsi-suuntaisella rantabulevardilla Eero lähtee laiturilta ja hölkkää ensin itään ' + e + ' metriä, kääntyy sitten ja juoksee länteen ' + w + ' metriä. Kuinka monen metrin päässä laiturista hän on nyt, ja missä ilmansuunnassa laiturilta katsottuna?',
        'Etäisyys laiturista ' + net + ' metriä, laiturista itään',
        ['Etäisyys laiturista ' + (e + w) + ' metriä, laiturista itään', 'Etäisyys laiturista ' + net + ' metriä, laiturista länteen', 'Etäisyys laiturista 200 metriä, laiturista länteen'],
        'Ensin itään ' + e + ' metriä ja sitten takaisin länteen ' + w + ' metriä, nettosiirtymä = ' + e + ' − ' + w + ' = ' + net + ' metriä, edelleen laiturista itään (huomaa, että kysytään etäisyyttä laiturista, ei juostua kokonaismatkaa 700 metriä!).',
        { mode: 'mc', trap: 'Ero lähtöpisteestä mitatun etäisyyden ja kuljetun kokonaismatkan välillä' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(Sanallinen tehtävä) Katso oheista kuvaa. Jokainen 1 ruudun askel viereiseen ruutuun vastaa 40 metriä (viistoon ei saa kulkea). Sofia haluaa kulkea paikasta ” ' + m.items[0] + '" kautta kohteeseen "' + m.items[8] + '”, mutta matkalla täytyy käydä ensin paikassa ” ' + m.items[4] + '” hakemassa tavaran. Kuinka monta ruutua hänen täytyy vähintään kulkea? Kuinka monta metriä se on yhteensä?',
        'Vähintään 4 ruutua, yhteensä 160 metriä', ['Vähintään 2 ruutua, yhteensä 80 metriä', 'Vähintään 3 ruutua, yhteensä 120 metriä', 'Vähintään 5 ruutua, yhteensä 200 metriä'],
        'Vasemmasta yläkulmasta keskelle on vähintään 2 ruutua (1 itään, 1 etelään), ja keskeltä oikeaan alakulmaan vähintään 2 ruutua (1 itään, 1 etelään), yhteensä 4 ruutua = 4 × 40 = 160 metriä.',
        { mode: 'word', svg: m.svg, trap: 'Lyhimmän ruudukkoreitin askelten muuntaminen metreiksi' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['omena', 'appelsiini', 'banaani', 'viinirypäle', 'Vesimeloni', 'Mango'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, 'Henkilömäärä', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Katso oheista pylväsdiagrammia (yksi väli vastaa 1 oppilasta). Kuinka monen oppilaan lempihedelmä on ” ' + b.cats[idx] + '”?',
        b.vals[idx] + ' henkeä', [(b.vals[idx] + 1) + ' henkeä', (b.vals[idx] - 1) + ' henkeä', (b.vals[idx] * 2) + ' henkeä'],
        b.cats[idx] + ' -pylvään korkeus on kohdassa ' + b.vals[idx] + ' oppilasta.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Katso oheista pylväsdiagrammia (yksi väli vastaa 2 oppilasta). Kuinka moni oppilas pitää hedelmästä ” ' + b.cats[idx] + '"?',
        b.vals[idx] + ' henkeä', [(b.vals[idx] / 2) + ' henkeä', (b.vals[idx] + 2) + ' henkeä', (b.vals[idx] - 2) + ' henkeä'],
        'Pystyakselin 1 väli vastaa 2 oppilasta, ' + b.cats[idx] + ' kattaa ' + (b.vals[idx] / 2) + ' väliä = ' + b.vals[idx] + ' oppilasta.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Katso oheista pylväsdiagrammia (yksi väli vastaa 5 oppilasta). Kuinka moni oppilas pitää hedelmästä ” ' + b.cats[idx] + '"?',
        b.vals[idx] + ' henkeä', [(b.vals[idx] / 5) + ' henkeä', (b.vals[idx] + 5) + ' henkeä', (b.vals[idx] - 5) + ' henkeä'],
        '1 väli vastaa 5 oppilasta, joten ' + b.cats[idx] + ' saa arvokseen ' + b.vals[idx] + ' oppilasta.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, 'Katso oheista pylväsdiagrammia. Kuinka monta oppilasta pystyakselin ”1 väli” vastaa?',
        step + ' henkeä', [step === 1 ? '2 henkilöä' : '1 oppilas', step === 5 ? '10 oppilasta' : '5 oppilasta', (step * 4) + ' henkeä'],
        'Pystyakselilla ensimmäinen viiva luvun 0 jälkeen on ' + step + ', joten yksi väli vastaa ' + step + ' oppilasta.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, 'Mikä hedelmä on kuvan mukaan oppilaiden keskuudessa suosituin?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' -pylväs on korkein (' + mx + ' oppilasta), joten se on suosituin.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, 'Minkä hedelmän oppilaat valitsivat kuvan mukaan kaikkein harvimmin?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' -pylväs on matalin (' + mn + ' oppilasta).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Kuinka monta oppilasta tähän kyselyyn osallistui kuvan mukaan yhteensä?',
        tot + ' lasta', [(tot - b.vals[0]) + ' lasta', (tot + step) + ' lasta', (tot / step) + ' lasta'],
        'Lasketaan neljän ryhmän oppilasmäärät yhteen: ' + b.vals.join(' + ') + ' = ' + tot + ' oppilasta.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, 'Kuinka suuri ero on kuvan perusteella suosituimman ja vähiten suositun hedelmän välillä (henkilöä)?',
        (mx - mn) + ' henkeä', [(mx + mn) + ' henkeä', mx + ' henkeä', ((mx - mn) / step) + ' henkeä'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' oppilasta.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, 'Pylväsdiagrammissa, jossa yksi ruutu vastaa 5 kirjaa, halutaan esittää ' + val + ' satukirjaa. Kuinka monta ruutua pylvääseen pitää piirtää?',
        grids + ' ruutua', [val + ' ruutua', (grids + 1) + ' ruutua', (grids * 2) + ' ruutua'],
        val + ' ÷ 5 = ' + grids + ' ruutua.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, 'Kuvan perusteella: "' + b.cats[0] + '” ja ” ' + b.cats[1] + '" — kuinka monta oppilasta pitää niistä yhteensä?',
        sum + ' henkeä', [Math.abs(b.vals[0] - b.vals[1]) + ' henkeä', (sum + 5) + ' henkeä', (b.vals[2] + b.vals[3]) + ' henkeä'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' oppilasta.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, 'Täydellisessä pylväsdiagrammissa on oltava otsikko, luokkien nimet ja pystyakselin asteikko. Millainen pylväiden leveyden tulisi olla?',
        'Kaikkien pylväiden tulee olla yhtä leveitä, ja niiden välien tulee olla yhtä suuria',
        ['Mitä enemmän ihmisiä on, sitä leveämmäksi pylväs piirretään', 'Pylväät voi piirtää vapaasti eri levyisiksi', 'Pylväsdiagrammiin ei tarvitse kirjoittaa otsikkoa'],
        'Pylväsdiagrammissa vain pylvään pituus (korkeus) kuvaa arvoa. Pylväiden leveyden ja välien on oltava yhtenäiset, jotta kaavio ei johda lukijaa harhaan.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['koripallo', 'jalkapallo', 'Uimajoukkue', 'Yleisurheilu'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, 'Katso kuvaa. Kuinka moninkertainen ”Jalkapallo”-ryhmän osallistujamäärä on ”Koripallo”-ryhmään verrattuna?',
        '2-kertainen', ['10-kertainen', '3-kertainen', '4-kertainen'],
        'Jalkapallo 20 oppilasta ÷ Koripallo 10 oppilasta = 2-kertainen.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Henkilömäärä', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['maanantai', 'tiistai', 'keskiviikko', 'torstai'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, 'Katso oheista pylväsdiagrammia (pystyakselilla 1 ruutu vastaa 2 kirjaa, eikä pylväiden päällä ole lukuja). Kohdan ” ' + cats[idx] + '” pylväs päättyy täsmälleen kahden viivan puoliväliin (puoli ruutua). Kuinka monta kirjaa se tarkoittaa?',
        vals[idx] + ' kirjaa', [(vals[idx] - 1) + ' kirjaa', (vals[idx] + 1) + ' kirjaa', ((vals[idx] - 1) / 2) + ' kirjaa'],
        'Yksi ruutu vastaa 2 kirjaa, joten puoli ruutua vastaa 1 kirjaa! ' + cats[idx] + ' Korkeus ' + ((vals[idx] - 1) / 2) + ' ja puoli ruutua = ' + vals[idx] + ' kirjaa.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Kirjojen määrä', true), trap: 'Puolikkaan ruudun lukeminen (1 ruutu = 2)' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, 'Pylväsdiagrammissa, jossa yksi ruutu vastaa 2 henkilöä, halutaan esittää ' + val + ' henkilöä. Kuinka monta ruutua korkea pylväs pitää piirtää?',
        whole + ' ja puoli ruutua', [val + ' ruutua', (whole + 1) + ' ruutua', whole + ' ruutua'],
        val + ' ÷ 2 = ' + whole + ' täyttä ruutua ja yli jää 1 henkilö. Koska 1 henkilö on puoli ruutua, piirretään ' + whole + ' ja puoli ruutua!',
        { mode: 'mc', trap: 'Pariton luku vaatii puolikkaan ruudun, kun 1 ruutu = 2' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['Piirtäminen', 'Kalligrafia', 'Go-peli', 'Laulu'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, 'Kuinka monta henkilöä ”Piirtäminen”-kerhoon pitää tulla lisää, jotta siellä olisi yhtä monta osallistujaa kuin suosituimmassa kerhossa?',
        '15 henkilöä', ['10 oppilasta', '25 henkilöä', '35 henkilöä'],
        'Suosituin on Kalligrafia (25 henkilöä) ja Piirtämisessä on nyt 10 henkilöä, joten lisää tarvitaan 25 - 10 = 15 henkilöä.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Henkilömäärä', false), trap: 'Erotuksen täydentäminen suurimpaan ryhmään' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['Punainen', 'Sininen', 'Keltainen', 'Vihreä'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, 'Kuinka monta henkilöä enemmän pitää ”punaisesta ja sinisestä” yhteensä kuin ”keltaisesta”?',
        '5 oppilasta', ['25 henkilöä', '10 oppilasta', '15 henkilöä'],
        'Punainen + sininen = 15 + 10 = 25 henkilöä; keltaista (20 henkilöä) enemmän on 25 - 20 = 5 henkilöä.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Henkilömäärä', false), trap: 'Kaksivaiheinen kaavion lukeminen: ensin yhteenlasku, sitten vähennyslasku' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['bussi', 'Metro', 'pikkubussi', 'Kävely'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, 'Katso pylväsdiagrammia (pystyakselilla 1 ruutu vastaa 2 oppilasta). Kuinka monta oppilasta on tilastoitu neljään kulkuvälineeseen YHTEENSÄ? (Muista, että 1 ruutu = 2 oppilasta!)',
        '28 oppilasta', ['14 oppilasta', '24 oppilasta', '30 oppilasta'],
        'Ryhmien oppilasmäärät ovat 6 + 10 + 4 + 8 = 28 oppilasta (älä laske vain ruutuja 3 + 5 + 2 + 4 = 14!).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Henkilömäärä', true), trap: 'Ruutujen laskeminen suoraan unohtaen, että 1 ruutu = 2' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, 'Kuinka monta kirjaa lainasivat yhteensä ne luokat, jotka lainasivat YLI 12 kirjaa?',
        '35 kirjaa', ['55 kirjaa', '20 kirjaa', '25 kirjaa'],
        'Yli 12 kirjaa lainasivat 3B (15) ja 3C (20), yhteensä 15 + 20 = 35 kirjaa.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Kirjojen määrä', false), trap: 'Suodatus ehdon mukaan ja yhteenlasku' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['munatorttu', 'Ananaspulla', 'Kookospulla', 'Nakkisämpylä'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(Sanallinen tehtävä) Oheisessa kaaviossa näkyy leipomon tunnissa myymien neljän leivonnaisen määrät. Jokainen leivonnainen maksaa ' + p + ' euroa. Kuinka monta euroa leipomo sai yhteensä tuon tunnin aikana?',
        tot + ' €', [(20 * p) + ' €', (60 + p) + ' €', ((60 - 10) * p) + ' €'],
        'Kappalemäärä yhteensä = 20 + 15 + 10 + 15 = 60 kpl; kokonaistuotto = 60 × ' + p + ' = ' + tot + ' euroa.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Kappalemäärä', false), trap: 'Summan lukeminen kaaviosta ja kertominen yksikköhinnalla' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['Kevät', 'Kesä', 'Syksy'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(Sanallinen tehtävä) Luokalla 3A on yhteensä ' + totalClass + ' oppilasta, ja jokainen valitsi yhden lempivuodenajan. Kaavioon on piirretty kevään, kesän ja syksyn määrät (1 ruutu vastaa 2 oppilasta). Kuinka monta oppilasta valitsi ”talven”? Kuinka monta ruutua korkea pylväs siitä piirretään?',
        winter + ' oppilasta, piirretään ' + (winter / 2) + ' ruutua',
        [winter + ' oppilasta, piirretään ' + winter + ' ruutua', '8 oppilasta, piirretään 4 ruutua', '12 oppilasta, piirretään 6 ruutua'],
        'Kevät + kesä + syksy = 6 + 10 + 8 = 24 oppilasta; talvi = ' + totalClass + ' − 24 = ' + winter + ' oppilasta; 1 ruutu vastaa 2 oppilasta, joten piirretään ' + winter + ' ÷ 2 = ' + (winter / 2) + ' ruutua!',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Henkilömäärä', false), trap: 'Puuttuvan ryhmän määrän laskeminen ja muuntaminen ruuduiksi' });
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
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"Kirjoita luku \"60028\" sanoin: ______","kuusikymmentätuhatta kaksikymmentäkahdeksan",[],"Kymmentuhansien paikalla on 6 (kuusikymmentätuhatta), tuhansien ja satojen paikoilla on molemmilla 0, ja kymmenien sekä ykkösten numerot muodostavat luvun kaksikymmentäkahdeksan, joten se luetaan \"kuusikymmentätuhatta kaksikymmentäkahdeksan\". | Arviointiohje: Kirjoitusvirhe tai lukusanojen väärä erottelu antaa 0 pistettä.","fill","Peräkkäisiä sisäisiä nollia sisältävien lukujen lukeminen ja kirjoittaminen",null],[1,"Kirjoita \"yhdeksänkymmentäkolmetuhatta neljäkymmentä\" numeroin: ______","93040",[],"9 kymmentuhansien paikalla, 3 tuhansien paikalla, 0 satojen paikalla, 4 kymmenien paikalla ja 0 ykkösten paikalla antaa luvun 93040. | Arviointiohje: 0 pistettä, jos yksikin numero on väärin.","fill","Sisäiset ja lopussa olevat nollat lukuja numeroin kirjoitettaessa",null],[1,"Luvussa \"74815\": (a) numero \"4\" on ______ paikalla; (b) numero \"7\" tarkoittaa lukua ______.","(a) tuhansien; (b) 70000",[],"Oikealta vasemmalle lukien paikat ovat ykköset, kymmenet, sadat, tuhannet ja kymmentuhannet. \"4\" on tuhansien paikalla; \"7\" on kymmentuhansien paikalla ja sen arvo on 70000. | Arviointiohje: Kohdassa (b) vastaus \"kymmentuhannet\" luvun \"70000\" sijaan antaa 0 pistettä.","fill","Paikan nimen ja paikka-arvon erottaminen toisistaan",null],[1,"Missä seuraavista luvuista on \"8\" kymmentuhansien paikalla ja \"0\" satojen paikalla?","83045",["80345","38045","83405"],"Luvussa 83045 on 8 kymmentuhansien paikalla ja 0 satojen paikalla; luvussa 80345 on 0 tuhansien paikalla; luvussa 38045 on 3 kymmentuhansien paikalla; luvussa 83405 on 0 kymmenien paikalla. | Arviointiohje: Pisteet annetaan vastauksesta 83045.","mc","Lukujen suodattaminen kahden paikka-arvoehdon avulla",null],[1,"Järjestä seuraavat luvut pienimmästä suurimpaan (kaikkien on oltava oikein): 76420, 9986, 76240, 78015","9986 < 76240 < 76420 < 78015",[],"Vertaa ensin numeroiden määrää: 4-numeroinen luku 9986 on pienin. Vertaa sitten kolmen 5-numeroisen luvun tuhansia ja satoja: 76240 < 76420 < 78015. | Arviointiohje: Kaikkien on oltava oikein; yleinen virhe on katsoa vain ensimmäistä numeroa \"9\" ja asettaa 9986 suurimmaksi.","fill","4-numeroinen häiriöluku 5-numeroisten lukujen järjestämisessä; kaikki tai ei mitään",null],[1,"Lue helmitaulu ja kirjoita sen osoittama luku:\n(a) Numeroin: ______; (b) Sanoin: ______.","(a) 40520; (b) neljäkymmentätuhatta viisisataakaksikymmentä",[],"Kymmentuhannet: 4, tuhannet: 0, sadat: 5, kymmenet: 2, ykköset: 0, jolloin saadaan 40520, joka luetaan \"neljäkymmentätuhatta viisisataakaksikymmentä\". | Arviointiohje: Kohdista (a) ja (b) saa kummastakin puolet pisteistä.","fill","Nollapaikat 5-pylväisessä helmitaulussa",{"kind":"abacus_5col","columns":["KT","T","S","K","Y"],"beads":[4,0,5,2,0]}],[2,"Laske taaksepäin säännön mukaan ja täytä puuttuvat luvut: 50002, 50001, 50000, ______, ______, ______","49999, 49998, 49997",[],"Vähennä joka kerta 1; kun luvusta 50000 vähennetään 1, ylitetään kymmentuhansien raja lukuun 49999, jota seuraavat 49998 ja 49997. | Arviointiohje: Kaikkien on oltava oikein; yleisiä virheitä ovat 59999 tai 4999.","fill","Taaksepäin laskeminen kymmentuhansien / tuhansien rajan yli lainaamalla",null],[2,"Käytä numerokortteja \"0, 3, 5, 7, 8\" kutakin kerran ja muodosta pienin 5-numeroinen parillinen luku: ______","30578",[],"Kymmentuhansien paikalla ei voi olla 0, joten valitaan pienin nollasta poikkeava numero 3. Ykkösten paikan on oltava parillinen: 0:n sijoittaminen ykkösten paikalle antaa luvun 35780, joka on suurempi kuin jos 8 sijoitetaan ykkösten paikalle ja 0 tuhansien paikalle, jolloin saadaan 30578. | Arviointiohje: Vastaus 35780 tai 03578 antaa 0 pistettä.","fill","0 ei voi olla kymmentuhansien paikalla; parillisen ykkösten paikan ehto",null],[2,"Käytä numerokortteja \"0, 2, 4, 6, 9\" muodostaaksesi 5-numeroisen parittoman luvun, joka on suurempi kuin 60000 ja pienempi kuin 62000: ______","60249 (tai 60429)",[],"Jotta luku olisi suurempi kuin 60000 ja pienempi kuin 62000, kymmentuhansien numeron on oltava 6 ja tuhansien numeron 0. Jotta 5-numeroinen luku olisi pariton, ykkösten numeron on oltava ainoa pariton numero, 9. Jäljelle jäävät numerot 2 ja 4 tulevat satojen ja kymmenien paikoille, jolloin saadaan 60249 tai 60429. | Arviointiohje: Pisteet annetaan jommastakummasta vastauksesta 60249 tai 60429.","fill","Lukuväliehto yhdistettynä parittomuusehtoon",null],[3,"Toisiinsa kiinnitettyjä tasasivuisia kolmioita muodostetaan tulitikuista: Kuviossa 1 käytetään 3 tikkua, Kuviossa 2 käytetään 5 tikkua, Kuviossa 3 käytetään 7 tikkua ja Kuviossa 4 käytetään 9 tikkua. Tätä sääntöä noudattaen Kuvioon 8 tarvitaan yhteensä ______ tulitikkua.","17",[],"Jokainen uusi kolmio tarvitsee vain 2 tulitikkua lisää (1 sivu on yhteinen). Kuvioon n tarvitaan 2 × n + 1 tikkua, joten Kuvioon 8 tarvitaan 2 × 8 + 1 = 17 tikkua. | Arviointiohje: Vastaus 3 × 8 = 24 antaa 0 pistettä.","fill","Lukujonopäättely yhteisillä sivuilla",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"Täydennä puuttuvat luvut: 42059 = 40000 + ______ + 50 + ______","2000, 9",[],"Luku 42059 koostuu 4 kymmentuhannesta, 2 tuhannesta, 5 kymmenestä ja 9 ykkösestä, joten puuttuvat luvut ovat 2000 ja 9. | Arviointiohje: 1 piste jokaisesta aukosta.","fill","5-numeroisen luvun hajotelma",null],[2,"Käytä numerokortteja \"0, 2, 4, 7, 9\" kutakin kerran ja muodosta suurin 5-numeroinen pariton luku: ______","94207",[],"Jotta luku olisi mahdollisimman suuri, laita suurin numero 9 kymmentuhansien paikalle. Koska ykkösten numeron on oltava pariton, varaa pienempi pariton numero 7 ykkösten paikalle ja järjestä numerot 4, 2, 0 suurimmasta pienimpään tuhansien, satojen ja kymmenien paikoille saadaksesi luvun 94207. | Arviointiohje: Vastaus 74209 tai parittomuusehdon huomiotta jättäminen (97420) antaa 0 pistettä.","fill","Suurimman 5-numeroisen parittoman luvun muodostaminen viidestä kortista",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"Laske yhteen sarakkeittain ykkösistä alkaen muistinumeroilla: 3867 + 2594 = 6461. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","4-numeroinen yhteenlasku peräkkäisillä muistinumeroilla",null],[1,"5003 - 1768 = ?","3235",[],"Vähennä lainaamalla peräkkäin nollien yli: 5003 - 1768 = 3235. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta; oppilaat unohtavat usein pienentää satoja ja kymmeniä lainaamisen jälkeen.","fill","Vähennyslasku peräkkäisten sisäisten nollien yli",null],[1,"1425 - 678 - 349 = ?","398",[],"Laske vasemmalta oikealle: 1425 - 678 = 747; 747 - 349 = 398. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Toistuva vähennyslasku lainaamalla",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"Ykköset: 8 × 7 = 56 (5 muistiin); kymmenet: 0 × 7 + 5 = 5; sadat: 4 × 7 = 28, jolloin saadaan 2856. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","3-numeroisen ja 1-numeroisen luvun kertolasku, jossa on sisäinen nolla",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42, minkä jälkeen perään lisätään 3 nollaa ja saadaan 42000. | Arviointiohje: Puuttuva tai ylimääräinen nolla antaa 0 pistettä.","fill","Luvun 1000 monikerran kertominen 1-numeroisella luvulla",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"Sadat: 8 ÷ 8 = 1; kymmenet: 5 ei ole jaollinen luvulla 8, joten kirjoitetaan 0; 56 ÷ 8 = 7. Osamäärä on 107. | Arviointiohje: Yleinen virhe 17 (kymmenien paikan nollan unohtaminen) antaa 0 pistettä.","fill","Sisäisen nollan unohtaminen osamäärästä",null],[1,"619 ÷ 6 = ? (Anna osamäärä ja jakojäännös)","103 … 1",[],"600 ÷ 6 = 100; 19 ÷ 6 = 3 jakojäännös 1, joten 619 ÷ 6 = 103 … 1. | Arviointiohje: Sekä osamäärän että jakojäännöksen on oltava oikein; nollan pois jättäminen osamäärästä (13 … 1) antaa 0 pistettä.","fill","Jakojäännöksellisen jakolaskun merkintätapa",null],[2,"Missä seuraavista jakolaskuista \"ei ole jakojäännöstä\"?","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64 (tasan jaollinen); 314 ÷ 5:ssä jakojäännös on 4; 429 ÷ 4:ssä jakojäännös on 1; 265 ÷ 3:ssa jakojäännös on 1. | Arviointiohje: Pisteet annetaan vastauksesta 512 ÷ 8.","mc","Jaollisuuden ja nollajakojäännöksen tarkistaminen",null],[3,"Jakolaskussa \"★ ÷ 7 = 28 … ▲\", jos jakojäännös ▲ on suurin mahdollinen kokonaisluku, niin jaettava ★ = ______.","202",[],"Jakojäännöksen on oltava pienempi kuin jakaja 7, joten suurin jakojäännös on ▲ = 6. Jaettava on ★ = 28 × 7 + 6 = 196 + 6 = 202. | Arviointiohje: Luvun 7 käyttäminen jakojäännöksenä, jolloin saadaan 203, antaa 0 pistettä.","fill","Suurimman jaettavan löytäminen säännöllä jakojäännös < jakaja",null],[2,"Postimerkkikansion yhdelle sivulle mahtuu enintään 8 postimerkkiä. Anson haluaa laittaa kaikki 139 postimerkkiä kansioon. Vähintään kuinka monta sivua hän tarvitsee? (Esitä vaakalauseke, vastaus ja loppupäätelmä)","18 sivua",[],"139 ÷ 8 = 17 (sivua) … 3 (postimerkkiä)\nJäljelle jääville 3 postimerkille tarvitaan vielä 1 sivu lisää: 17 + 1 = 18 (sivua)\nHän tarvitsee vähintään 18 sivua. | Arviointiohje: Vaakalauseke 139 ÷ 8 = 17 … 3 (1 piste), 1 sivun lisääminen ja loppupäätelmä 18 sivua (2 pistettä); pelkkä vastaus 17 sivua menettää vastauspisteet.","word","Jakojäännöspäättely: ylöspäin pyöristäminen (vähintään tarvitaan)",null],[2,"Käsityönopettaja leikkaa 1 m pituisesta nauhasta 8 cm pituisia pätkiä. Enintään ______ pätkää voidaan leikata, ja nauhaa jää yli ______ cm.","12, 4",[],"Muunna ensin samaan yksikköön: 1 m = 100 cm; 100 ÷ 8 = 12 (pätkää) … 4 (cm). Jäljelle jäävä 4 cm ei riitä uuteen pätkään. | Arviointiohje: Kaikkien on oltava oikein; unohtaminen muuntaa 1 m -> 100 cm on yleinen virhe.","fill","Jakojäännöspäättely: alaspäin pyöristäminen ja yksikkömuunnos (m -> cm)",null],[3,"Kuvataiteen opettajalla on 189 värikynää. Jaettuaan ne tasan 8 ryhmän kesken hän antaa kaikki yli jääneet värikynät ryhmälle 1. Kuinka monta värikynää ryhmällä 1 on yhteensä? ______","28",[],"189 ÷ 8 = 23 (kynää) … 5 (kynää). Ryhmä 1 saa 23 kynää ja lisäksi yli jääneet 5 kynää: 23 + 5 = 28 kynää. | Arviointiohje: Pelkän osamäärän 23 tai jakojäännöksen 5 antaminen tuo 0 pistettä.","fill","Jakojäännöspäättely: kaikkien ylijääneiden antaminen yhdelle ryhmälle",null],[1,"Hedelmänviljelijä pakkaa 144 päärynää pusseihin, joissa kussakin on 6 päärynää, ja laittaa sitten aina 4 pussia yhteen laatikkoon. Kuinka monta laatikkoa viljelijä tarvitsee yhteensä? (Esitä vaakalauseke, vastaus ja loppupäätelmä)","6 laatikkoa",[],"Tarvittavien laatikoiden määrä: 144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6 (laatikkoa)\nViljelijä tarvitsee yhteensä 6 laatikkoa. | Arviointiohje: Sekä 144 ÷ 6 ÷ 4 että 144 ÷ (6 × 4) hyväksytään; virheellinen vaakalauseke antaa 0 pistettä.","word","Kaksivaiheinen pakkaaminen toistuvalla jakolaskulla",null],[2,"Tivolipelikoju tarjoaa \"4 hengen ryhmätarjouksen hintaan $76\". Jayden ja 3 luokkakaveria pelaavat peliä yhdessä. Keskimäärin jokaisen henkilön täytyy maksaa $______.","19",[],"Jayden ja 3 luokkakaveria ovat yhteensä 1 + 3 = 4 henkilöä, mikä vastaa 4 hengen tarjousta: 76 ÷ 4 = $19. | Arviointiohje: Jakaminen 3:lla antaa 0 pistettä.","fill","Piilotettu määrä: päähenkilö plus 3 ystävää",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"Kerro ennen vähentämistä: 48 × 9 = 432; 620 - 432 = 188. | Arviointiohje: Laskeminen vasemmalta oikealle muodossa (620 - 48) × 9 antaa 0 pistettä.","fill","Laskujärjestys: kertolasku ennen vähennyslaskua",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"Laske ensin sulkeiden sisällä: 134 - 58 = 76; kerro sitten: 7 × 76 = 532; vähennä lopuksi: 850 - 532 = 318. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Ensin sulkeet, sitten kertolasku",null],[2,"2348 - 3000 + 852 = ?","200",[],"Järjestä termit laskumerkkeineen uudelleen niin, että lasket yhteen ennen vähentämistä: (2348 + 852) - 3000 = 3200 - 3000 = 200. | Arviointiohje: Negatiivisia lukuja ei opeteta 3. luokalla; yhdistä yhteenlaskettavat ennen luvun 3000 vähentämistä.","fill","Termien järjestäminen etumerkkeineen negatiivisten väliarvojen välttämiseksi",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"Ota yhteinen tekijä 7 sulkeiden eteen: (36 + 64) × 7 = 100 × 7 = 700. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Osittelulain käyttäminen pyöreän luvun muodostamiseen",null],[1,"Tablettitietokone maksaa $4280. Kelvin on säästänyt $1895 ja hänen pikkusiskonsa on säästänyt $1460. Jos he yhdistävät säästönsä ostaakseen tämän tabletin, kuinka paljon enemmän rahaa he tarvitsevat? (Yhdistetty lauseke on kirjoitettava sulkeita käyttäen)","$925",[],"Vielä tarvittava summa: 4280 - (1895 + 1460) = 4280 - 3355 = 925 (dollaria)\nHe tarvitsevat $925 lisää. | Arviointiohje: Tehtävä vaatii sulkeiden käyttöä; peräkkäisen vähennyslaskun kirjoittaminen ilman sulkeita menettää menetelmäpisteet.","word","Sulkeiden käyttö pakollista; puuttuvan määrän laskeminen säästöjen yhdistämisen jälkeen",null],[2,"Urheilukengät maksoivat alun perin $385 parilta ja ovat nyt alennuksessa hintaan $298 parilta. Koripallojoukkue ostaa 6 paria urheilukenkiä. Kuinka paljon halvemmaksi se tulee yhteensä? (Lauseke on kirjoitettava sulkeita käyttäen)","$522",[],"Säästetty kokonaissumma: (385 - 298) × 6 = 87 × 6 = 522 (dollaria)\nSe tulee yhteensä $522 halvemmaksi. | Arviointiohje: Lauseke (385 - 298) × 6 (1 piste), lasku ja loppulause (2 pistettä); pelkän alennushinnan 298 × 6 laskeminen antaa 0 pistettä.","word","Hinnanero kerrottuna määrällä (kuinka paljon halvempi); sulkeet vaaditaan",null],[1,"Keraaminen muki maksaa $58. Vedenkeitin maksaa $45 vähemmän kuin 4 keraamista mukia. Kuinka paljon vedenkeitin maksaa?","$187",[],"Vedenkeittimen hinta: 58 × 4 - 45 = 232 - 45 = 187 (dollaria)\nVedenkeitin maksaa $187. | Arviointiohje: Pisteet annetaan oikeasta lausekkeesta ja vastauksesta.","word","Yhdistetty kerto- ja vähennyslasku (monikerta miinus erotus)",null],[2,"Appelsiinilaatikossa on 54 appelsiinia, mikä on 38 enemmän kuin hunajamelonilaatikossa. Hedelmäkauppa ostaa 7 laatikkoa hunajameloneja. Kuinka monta hunajamelonia on yhteensä?","112",["266","378","644"],"Appelsiinilaatikossa on 38 enemmän kuin hunajamelonilaatikossa, joten hunajamelonilaatikossa on vähemmän: 54 - 38 = 16 melonia. 7 laatikossa on 16 × 7 = 112 melonia. | Arviointiohje: Pisteet annetaan vastauksesta 112; häiriötekijä 644 = (54 + 38) × 7 testaa \"näe 'enemmän', laske heti yhteen\" -ansaa.","mc","Käänteinen vertailu yhdistettynä kertolaskuun",null],[1,"Koulun juhlasali on jaettu 5 osioon, ja jokaisessa osiossa on 125 istumapaikkaa. Vanhempainpäivänä salissa on jäljellä 48 tyhjää istumapaikkaa. Kuinka monta vanhempaa salissa on?","577 vanhempaa",[],"Vanhempien määrä: 125 × 5 - 48 = 625 - 48 = 577 (vanhempaa)\nSalissa on 577 vanhempaa. | Arviointiohje: Pisteet annetaan oikeasta lausekkeesta, vastauksesta ja yksiköstä.","word","Kerro ja vähennä varattujen istumapaikkojen löytämiseksi",null],[2,"Pienoismalliauto maksaa $95, mikä on $25 halvempi kuin pehmolelu. Lahjakauppa myy keskimäärin 5 pehmolelua päivässä. Kuinka paljon kauppa saa rahaa pehmolelujen myynnistä yhdessä viikossa? $______","4200",[],"Pienoismalliauto on $25 halvempi kuin pehmolelu, joten pehmolelu maksaa enemmän: 95 + 25 = $120. Yhdessä viikossa on 7 päivää, joten kokonaismyynti on 120 × 5 × 7 = $4200. | Arviointiohje: Yleisiä virheitä ovat lasku 95 - 25 tai sen unohtaminen, että viikossa on 7 päivää.","fill","Käänteinen vertailu sekä piilotettu määrä (7 päivää viikossa)",null],[3,"Jos ♥ - 18 + 35 = 82, mikä on ♥?","65",["47","99","135"],"Laske takaperin: 82 - 35 = 47; 47 + 18 = 65. Tarkistus: 65 - 18 + 35 = 47 + 35 = 82. | Arviointiohje: Pisteet annetaan vastauksesta 65.","mc","Takaperin laskeminen symboliyhtälön ratkaisemiseksi",null],[3,"Virvoitusjuoma maksaa lähikaupassa $9 tölkiltä, ja siellä on \"Osta 3, saat 1 ilmaiseksi\" -tarjous. Isä haluaa saada 12 tölkkiä virvoitusjuomaa. Mikä on pienin summa, joka hänen täytyy maksaa? $______","81",[],"Jokaisesta \"Osta 3, saat 1 ilmaiseksi\" -erästä saa 4 tölkkiä. 12 ÷ 4 = 3 erää, ja isä maksaa vain 3 tölkistä erää kohden, joten hän maksaa 3 × 3 = 9 tölkistä: 9 × 9 = $81. | Arviointiohje: Vastaus 9 × 12 = 108 tai vain yhden tölkin vähentäminen (99) antaa 0 pistettä.","fill","Ryhmittelylogiikka \"Osta N, saat 1 ilmaiseksi\" -tarjouksissa",null],[1,"(145 + 55) × 6 = ?","1200",[],"Laske ensin sulkeiden sisällä: 145 + 55 = 200; kerro sitten 6:lla: 200 × 6 = 1200. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Yhteenlasku sulkeissa, jonka jälkeen 1-numeroinen kertolasku",null],[1,"1800 - (1120 + 295) = ?","385",[],"Laske ensin sulkeiden sisällä: 1120 + 295 = 1415; vähennä sitten: 1800 - 1415 = 385. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Vähennyslasku, jossa sulkeet lasketaan ensin",null],[1,"Jokaisessa keksilaatikossa on 8 rasiaa, ja jokaisessa rasiassa on 15 keksiä. Supermarketti ostaa 5 laatikkoa keksejä. Kuinka monta keksiä on yhteensä?","600 keksiä",[],"Keksien kokonaismäärä: 15 × 8 × 5 = 15 × 40 = 600 (keksiä)\nKeksejä on yhteensä 600. | Arviointiohje: Pisteet annetaan oikeasta lausekkeesta; ryhmittely 8 × 5 = 40 helpottaa päässälaskua.","word","Toistuva kertolasku kokonaismäärän löytämiseksi",null],[2,"Supermarketissa 6 tölkkiä säilykelihaa maksaa yhteensä $138. Äiti ostaa 4 tölkkiä samaa säilykelihaa. Kuinka paljon hänen täytyy maksaa yhteensä?","$92",[],"Maksettava kokonaissumma: 138 ÷ 6 × 4 = 23 × 4 = 92 (dollaria)\nHänen täytyy maksaa yhteensä $92. | Arviointiohje: Lauseke 138 ÷ 6 × 4 (1 piste), lasku ja loppulause (2 pistettä).","word","Yksikköhinnan laskeminen: etsi ensin yksikköhinta ja kerro sitten",null]],"MATH-P3-12-MONEY3":[[2,"Iltapäivätee-ateria pikaruokaravintolassa maksaa $42. Ravintolassa on erikoistarjous: \"Osta yksi ateria ja saat toisen aterian puoleen hintaan\". Sonia ja hänen serkkunsa ostavat yhdessä 2 iltapäivätee-ateriaa. Kuinka paljon heidän täytyy maksaa yhteensä? $______","63",[],"Ensimmäinen ateria maksaa $42, ja toinen ateria puoleen hintaan maksaa 42 ÷ 2 = $21. Kokonaishinta = 42 + 21 = $63. | Arviointiohje: Pelkän puolihinnan ($21) tai 42 × 2 = $84 vastaaminen antaa 0 pistettä.","fill","\"Toinen tuote puoleen hintaan\" -tarjouslogiikka",null],[1,"(a) 2 kpl $50 seteliä voidaan vaihtaa ______ kappaleeseen $5 kolikoita; (b) 1 kpl $1000 seteli voidaan vaihtaa ______ kappaleeseen $20 seteleitä.","(a) 20; (b) 50",[],"(a) 50 × 2 = $100, ja 100 ÷ 5 = 20 kolikkoa; (b) 1000 ÷ 20 = 50 seteliä. | Arviointiohje: 1 piste jokaisesta aukosta.","fill","Suurten setelien vaihtaminen pienemmiksi",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 on ______ kpl lukua 1/12; (b) 9 kpl lukua 1/9 on kokonaisluku ______.","(a) 7; (b) 1",[],"7/12 muodostuu 7 osasta suuruudeltaan 1/12; murtoluku, jonka osoittaja on yhtä suuri kuin nimittäjä, 9/9, on yhtä kuin 1. | Arviointiohje: 1 piste jokaisesta aukosta.","fill","Yksikkömurtolukujen käsite",null],[2,"Oikealla oleva suorakulmio on jaettu 10 yhtä suureen osaan, joista 3 osaa on väritetty. Kuinka suuri osa koko kuviosta on \"värittämätön (valkoinen)\"? ______ (Anna vastaus murtolukuna)","7/10",[],"Yhtä suuria osia on yhteensä 10 ja 3 osaa on väritetty. Tehtävässä kysytään valkoista (värittämätöntä) osaa: 10 - 3 = 7 osaa, mikä on 7/10 koko kuviosta. | Arviointiohje: Tehtävän väärin lukeminen ja väritetyn osan 3/10 kirjoittaminen antaa 0 pistettä.","fill","Värittämättömän osan kysyminen väritetyn osan sijaan",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"Missä seuraavista kuvioista väritetty osa esittää osuutta 1/3 koko kuviosta?","Kuvio B",["Kuvio A","Kuvio C","Kuvio D"],"Murtoluku edellyttää, että kokonainen on jaettu yhtä suuriin osiin. Vain Kuvio B on jaettu 3 yhtä suureen osaan, joista 1 osa on väritetty. | Arviointiohje: Pisteet annetaan vastauksesta Kuvio B.","mc","Yhtä suurten osien vaatimus murtoluvulle",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"Laatikossa on 5 tähtitarraa ja 8 kuutarraa. Kuinka suuri osa kaikista tarroista on tähtitarroja? ______ (Anna vastaus murtolukuna)","5/13",[],"Tarroja on yhteensä 5 + 8 = 13, joten tähtitarrojen osuus kaikista tarroista on 5/13. | Arviointiohje: Luvun 8 käyttäminen nimittäjänä (5/8) antaa 0 pistettä.","fill","Osa kokonaisjoukosta (nimittäjä saadaan laskemalla yhteen)",null],[1,"Mikä seuraavista murtolukujen vertailuista on oikein?","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"Murtoluvuista, joilla on sama osoittaja, se on suurempi, jonka nimittäjä on pienempi, joten 3/5 > 3/11 on oikein. Kolmen muun vaihtoehdon vertailumerkit ovat kaikki väärin päin. | Arviointiohje: Pisteet annetaan vastauksesta 3/5 > 3/11.","mc","Sama osoittaja: suurempi nimittäjä tarkoittaa pienempää murtolukua",null],[1,"Järjestä seuraavat murtoluvut pienimmästä suurimpaan (kaikkien on oltava oikein): 4/7, 4/11, 4/5","4/11 < 4/7 < 4/5",[],"Kaikilla on sama osoittaja (4). Mitä suurempi nimittäjä on, sitä pienempi murtoluku on, joten 4/11 < 4/7 < 4/5. | Arviointiohje: Kaikkien on oltava oikein.","fill","Samalla osoittajalla varustettujen murtolukujen järjestäminen; kaikki tai ei mitään",null],[2,"Kirjoita sulkeisiin sopiva kokonaisluku niin, että \"5 / ( ___ ) > 5 / 9\" on totta (luvun on oltava aito murtoluku): ______","6, 7 tai 8 (mikä tahansa näistä)",[],"Samalla osoittajalla 5 murtoluku on suurempi kuin 5/9, kun nimittäjä on pienempi kuin 9. Jotta se olisi edelleen aito murtoluku, nimittäjän on oltava suurempi kuin 5, joten 6, 7 ja 8 kelpaavat kaikki. | Arviointiohje: Pisteet annetaan luvuista 6, 7 tai 8; luvut >= 9 antavat 0 pistettä.","fill","Sopivan nimittäjän löytäminen samalla osoittajalla oleville murtoluvuille",null],[1,"Alla olevat kaksi yhtä pitkää paperisuikaletta esittävät samaa kokonaista. Kirjoita yhtä suuri murtoluku väritettyjen osien perusteella: 4/6 = ( ___ ) / 3.","2",[],"Kahden suikaleen väritetyt pituudet ovat yhtä suuret: ylempi suikale näyttää murtoluvun 4/6 ja alempi suikale murtoluvun 2/3, joten 4/6 = 2/3. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Yhtä suurten murtolukujen tunnistaminen palkkikuvioista",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"Kukkakauppiaalla on 24 tulppaania, joista 5/8 on punaisia. Kuinka monta punaista tulppaania on? ______","15",[],"Jaa 24 tulppaania 8 yhtä suureen ryhmään: 24 ÷ 8 = 3 tulppaania ryhmässä. Punaiset tulppaanit muodostavat 5 ryhmää: 3 × 5 = 15 tulppaania. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Murtoluvun laskeminen esineiden joukosta",null],[3,"Suklaarasiassa on 20 palaa. Tummia suklaita on 2/5 koko rasiasta, ja valkosuklaita on 3/4 \"lopuista\". Kuinka monta valkosuklaapalaa on? ______","9",[],"Tummat suklaat: 20 ÷ 5 × 2 = 8 palaa. Jäljellä olevat suklaat: 20 - 8 = 12 palaa. Valkosuklaita on 3/4 lopuista: 12 ÷ 4 × 3 = 9 palaa. | Arviointiohje: Luvun 20 osuuden 3/4 laskeminen (15 palaa) jättämällä sana \"lopuista\" huomiotta antaa 0 pistettä.","fill","Kaksivaiheinen \"murtoluku lopuista\" -ansa",null],[3,"Marcus söi 1/2 pizzastaan ja Chloe söi myös 1/2 omasta pizzastaan. Ovatko heidän syömänsä pizzamäärät välttämättä yhtä suuret?","Eivät välttämättä; se riippuu siitä, olivatko kaksi alkuperäistä pizzaa samankokoiset",["Kyllä, niiden täytyy olla yhtä suuret, koska 1/2 = 1/2","Marcus söi enemmän","Chloe söi enemmän"],"Murtoluku esittää osaa kokonaisesta. Jos kaksi alkuperäistä pizzaa (kokonaista) ovat erikokoiset, kummankin pizzan 1/2 on todelliselta kooltaan erilainen. | Arviointiohje: Keskeinen alakoulun käsitteellinen kysymys erikokoisten kokonaisten murtoluvuista.","mc","Erikokoisten kokonaisten samaa murtolukua ei voi suoraan verrata kooltaan",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"Kun lasketaan yhteen samannimisiä murtolukuja, nimittäjä 11 pidetään ennallaan ja osoittajat lasketaan yhteen: 3 + 2 + 4 = 9, jolloin saadaan 9/11. | Arviointiohje: Nimittäjien yhteenlasku (9/33) antaa 0 pistettä.","fill","Samannimisten murtolukujen yhteenlasku (nimittäjiä ei koskaan lasketa yhteen)",null],[2,"Isoveli osti pizzan jaettavaksi pikkusiskonsa kanssa. He söivät \"kumpikin\" 2/7 pizzasta. Kuinka suuri osa pizzasta on jäljellä?","3/7 pizzasta",[],"\"Söivät kumpikin 2/7\" tarkoittaa, että 2/7 vähennetään kahdesti.\nJäljellä oleva pizza: 1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7 (pizzasta)\nPizzasta on jäljellä 3/7. | Arviointiohje: Luvun 2/7 vähentäminen vain kerran (\"kumpikin\"-sanan ohittaminen) antaa 0 pistettä.","word","Samannimisten murtolukujen vähentäminen yhdestä kokonaisesta; piilotettu \"kumpikin\" (kaksi osuutta)",null],[1,"13/15 - 6/15 = ?","7/15",[],"Pidä yhteinen nimittäjä 15 ennallaan ja vähennä osoittajat: 13 - 6 = 7, jolloin saadaan 7/15. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Samannimisten murtolukujen vähennyslasku",null],[1,"Hayden käytti 5/12 tuntia hölkkäämiseen ja sitten 7/12 tuntia hyppynarulla hyppimiseen. Kuinka monta tuntia hän käytti liikkumiseen yhteensä?","1 tunti",[],"Käytetty kokonaisaika: 5/12 + 7/12 = 12/12 = 1 (tunti)\nHän käytti liikkumiseen yhteensä 1 tunnin. | Arviointiohje: Murtoluku 12/12 on supistettava muotoon 1 tunti täysien pisteiden saamiseksi.","word","Murtolukujen summa on tasan 1 kokonainen tunti",null]],"MATH-P3-08-MMKM":[[2,"Yksikkömuunnos: (a) 6 km 35 m = ______ m; (b) 4 kg 8 g = ______ g; (c) 70 mm = ______ cm.","(a) 6035; (b) 4008; (c) 7",[],"1 km = 1000 m, joten 6000 + 35 = 6035 m; 1 kg = 1000 g, joten 4000 + 8 = 4008 g; 1 cm = 10 mm, joten 70 ÷ 10 = 7 cm. | Arviointiohje: 1 piste aukkoa kohden; vastaus 635 kohdassa (a) tai 408 / 48 kohdassa (b) antaa 0 pistettä.","fill","Sisäisen nollan paikkamerkkiansa 1000-kantaisissa yksikkömuunnoksissa",null],[1,"Täydennä aukot sopivilla mittayksiköillä (mm / cm / m / km / g / kg):\n(a) $10 kolikon paksuus on noin 3 ______;\n(b) Hongkong–Zhuhai–Macao-sillan kokonaispituus on noin 55 ______;\n(c) 3.-luokkalaisen oppilaan paino on noin 28 ______.","(a) mm; (b) km; (c) kg",[],"Kolikon paksuus on hyvin pieni ja mitataan millimetreinä (mm); meren ylittävän sillan pituus mitataan kilometreinä (km); oppilaan paino mitataan kilogrammoina (kg). | Arviointiohje: 1 piste aukkoa kohden; standardimittayksiköitä on käytettävä.","fill","Arkisten mittayksiköiden taju",null],[2,"Mikä seuraavista pituuksista on pisin?","3 km 450 m",["3 km 45 m","3405 m","345 m"],"Muunna kaikki metreiksi vertailua varten: 3 km 45 m = 3045 m; 3405 m = 3405 m; 3 km 450 m = 3450 m; 345 m = 345 m. Siten 3 km 450 m on pisin. | Arviointiohje: Pisteet annetaan vastauksesta 3 km 450 m.","mc","Sekayksiköinä annettujen pituuksien vertailu",null],[2,"Tutki viivoitinkuvaa (jokainen suuri väli on 1 cm; jokainen pieni väli on 1 mm):\n(a) Korostuskynä on ______ mm pitkä; (b) Paperiliitin on ______ mm lyhyempi kuin korostuskynä.","(a) 72; (b) 45",[],"Korostuskynän pituus = 82 - 10 = 72 mm; paperiliittimen pituus = 82 - 55 = 27 mm; erotus = 72 - 27 = 45 mm. | Arviointiohje: 1 piste aukkoa kohden; alkukohdan vähentämisen unohtaminen tai senttimetreinä vastaaminen antaa 0 pistettä.","fill","Nollasta poikkeava alkukohta viivoittimella; cm-asteikon lukeman muuntaminen mm:ksi",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"Korostuskynä","startMm":10,"endMm":82},{"name":"Paperiliitin","startMm":55,"endMm":82}]}],[1,"Mikä mittaväline sopii parhaiten pyyhekumin paksuuden tarkkaan mittaamiseen?","Senttimetriviivoitin",["Mittapyörä","Mittanauha","Metriviivoitin"],"Pyyhekumi on vain muutamasta yli kymmeneen millimetriä paksu. Senttimetriviivoittimessa on tarkat millimetrijaot ja se sopii parhaiten. | Arviointiohje: Pisteet annetaan vastauksesta Senttimetriviivoitin.","mc","Oikean mittavälineen valitseminen pienelle paksuudelle",null],[1,"Katso reittietäisyyskarttaa (yksikkö km): Asuinalueelta Uimahallille on kaksi reittiä — Bussipysäkin kautta (4 km + 5 km) tai Puiston kautta (6 km + 4 km). Isä ajaa Asuinalueelta Uimahallille. Lyhin matka on ______ km.","9",[],"Bussipysäkin kautta: 4 + 5 = 9 km; Puiston kautta: 6 + 4 = 10 km; lyhin matka on 9 km. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Usean reitin pituuksien vertailu lyhimmän reitin löytämiseksi",{"kind":"route_distance_map","nodes":["Asuinalue","Bussipysäkki","Puisto","Uimahalli"],"edges":[["Asuinalue","Bussipysäkki",4],["Bussipysäkki","Uimahalli",5],["Asuinalue","Puisto",6],["Puisto","Uimahalli",4]]}],[1,"(a) 8 m 60 cm = ______ cm; (b) 35 km = ______ m.","(a) 860; (b) 35000",[],"1 m = 100 cm, joten 800 + 60 = 860 cm; 1 km = 1000 m, joten 35 × 1000 = 35000 m. | Arviointiohje: 1 piste aukkoa kohden.","fill","Yhdistettyjen yksiköiden (m ja cm) sekä km:n muuntaminen yhdeksi yksiköksi",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g (kaikkien on oltava oikein)","5, 84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g. | Arviointiohje: Kaikkien on oltava oikein.","fill","Yksittäisen painoyksikön muuntaminen yhdistetyksi yksiköksi",null],[1,"Papaija painaa 1680 g. Se on 1450 g kevyempi kuin vesimeloni. Kuinka monta grammaa vesimeloni painaa?","3130 g",[],"Papaija on kevyempi kuin vesimeloni, joten vesimeloni on painavampi.\nVesimelonin paino: 1680 + 1450 = 3130 (g)\nVesimeloni painaa 3130 g. | Arviointiohje: Vähentäminen sanan \"kevyempi\" näkemisen vuoksi antaa 0 pistettä.","word","Käänteinen painovertailu (kevyempi kuin)",null],[3,"Tutki tasapainossa olevan vaa'an kuvaa. Jokainen päärynä painaa ______ g.","120",[],"Punnusten kokonaismassa = 200 + 100 + 50 + 10 = 360 g; jokainen päärynä painaa 360 ÷ 3 = 120 g. | Arviointiohje: Kokonaispainon 360 g antaminen jakamatta 3:lla antaa 0 pistettä.","fill","Vaa'an punnusten yhteenlasku ja jakaminen yhden kappaleen painon löytämiseksi",{"kind":"balance_scale","left":[{"item":"Päärynä","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"Tasapainossa olevan vaa'an kuvan mukaan 1 kpl ▲ painaa saman verran kuin ______ kpl ■.","4",[],"2 ▲ = 8 ■, joten 1 ▲ = 8 ÷ 2 = 4 ■. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Yhtä suuren painon korvaaminen symboleilla vaa'alla",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"Kuukakkurasia (rasia mukaan lukien) painaa vaa'alla 1 kg 250 g. Kun tyhjä rasia painaa 380 g, sisällä olevien kuukakkujen nettopaino on ______ g.","870",[],"1 kg 250 g = 1250 g; kuukakkujen nettopaino = 1250 - 380 = 870 g. | Arviointiohje: Muunna yhdistetyt yksiköt ensin grammoiksi ennen vähentämistä.","fill","Kokonaispaino miinus tyhjän astian paino",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL; (b) 3 L 40 mL = ______ mL; (c) 2007 mL = ______ L ______ mL.","(a) 8005; (b) 3040; (c) 2, 7",[],"1 L = 1000 mL. (a) 8000 + 5 = 8005; (b) 3000 + 40 = 3040; (c) 2007 = 2000 + 7 = 2 L 7 mL. | Arviointiohje: Jokaisen kohdan on oltava täysin oikein; vastaus 805 tai 85 kohdassa (a) antaa 0 pistettä.","fill","Kaksinkertaiset sisäiset nollat muunnettaessa L -> mL",null],[1,"Täydennä aukot sopivilla tilavuusyksiköillä (L / mL):\n(a) Sitruunateepakkauksessa on noin 250 ______;\n(b) Tavallisen keittokattilan tilavuus on noin 4 ______;\n(c) Vedenkeittimen tilavuus on noin 2000 ______.","(a) mL; (b) L; (c) mL",[],"Juomapakkaus mitataan millilitroina (mL); keittokattilaan mahtuu noin 4 L; 2000 mL on 2 L, mikä vastaa vedenkeitintä (2000 L olisi aivan liian suuri). | Arviointiohje: 1 piste aukkoa kohden; kohdassa (c) käytetään tarkoituksella lukua 2000 luvun koon ja yksikön yhteensovittamisen testaamiseksi.","fill","Yleiset tilavuusyksiköt (L / mL) ja lukuarvon sekä yksikön suuruusluokan taju",null],[1,"Millä seuraavista arkipäivän astioista on suurempi tilavuus kuin 1 L?","Kylpyhuoneen ämpäri",["Kahvikuppi","Virvoitusjuomatölkki","Riisikulho"],"Kahvikuppiin, virvoitusjuomatölkkiin (noin 330 mL) ja riisikulhoon mahtuu alle 1 L; kylpyhuoneen ämpäriin mahtuu noin 8–10 L, mikä on enemmän kuin 1 L. | Arviointiohje: Pisteet annetaan vastauksesta Kylpyhuoneen ämpäri.","mc","Arkikäsitys yli 1 L tilavuuden vertailusta",null],[1,"Tutki 500 mL mitta-astian kuvaa (jokainen suuri väli on 100 mL, jaettu 2 pieneen väliin, joista kumpikin on 50 mL). Mitta-astiassa on ______ mL vettä.","350",[],"300 mL plus 1 pieni väli (50 mL) = 350 mL. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Pienten asteikkovälien lukeminen mitta-astiasta",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"Kannu ja termospullo täytetään kumpikin piripintaan vedellä, ja kaikki vesi kaadetaan mitta-astioihin. Kannun ja termospullon tilavuuksien erotus on ______ mL.","750",[],"Kannun tilavuus = 1400 mL; termospullon tilavuus = 650 mL; erotus = 1400 - 650 = 750 mL. | Arviointiohje: Kiinnitä huomiota kahden mitta-astian erilaisiin maksimiarvoihin ja asteikkoväleihin.","fill","Lukemien vähentäminen kahdesta eri asteikolla olevasta mitta-astiasta",{"kind":"measuring_cup_compare","cupA":{"name":"Kannu","maxMl":2000,"waterMl":1400},"cupB":{"name":"Termospullo","maxMl":1000,"waterMl":650}}],[1,"Suuri ämpäri täytetään piripintaan vedellä, ja kaikki vesi kaadetaan kahteen 2 L mitta-astiaan. Ensimmäinen mitta-astia tulee täysin täyteen, ja toisessa astiassa vedenpinta yltää 800 mL merkkiin. Suuren ämpärin tilavuus on ______ mL.","2800",[],"2 L = 2000 mL; 2000 + 800 = 2800 mL. | Arviointiohje: Vastaaminen \"2 L 800 mL\" pyydetyn yksittäisen yksikön \"mL\" sijaan menettää pisteitä.","fill","Kokonaistilavuus useammassa kuin yhdessä mitta-astiassa",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 L hedelmämehua täyttää 4 samanlaista lasia täysin täyteen. Yhden lasin tilavuus on ______ mL.","250",[],"1 L = 1000 mL; 1000 ÷ 4 = 250 mL. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","1 L tilavuuden jakaminen tasan",null],[3,"Kuppi P, jonka tilavuus on \"alle 1 L\", täytetään vedellä ja kaikki vesi kaadetaan tyhjään kannuun Q. Kannu Q ei ole vieläkään täysi. Mikä seuraavista johtopäätöksistä \"on varmasti oikein\"?","Kupin P tilavuus on pienempi kuin kannun Q tilavuus",["Kannun Q tilavuus on suurempi kuin 1 L","Kannun Q tilavuus on pienempi kuin 1 L","Kupilla P ja kannulla Q on sama tilavuus"],"Koska kaikki vesi kupista P ei riitä täyttämään kannua Q, Q:n tilavuuden täytyy olla suurempi kuin P:n (joten P on pienempi). Q voisi kuitenkin olla 800 mL (alle 1 L) tai 1500 mL (yli 1 L), joten vertailua 1 litraan ei voida taata. | Arviointiohje: Klassinen korkeamman asteen looginen päättelyansa.","mc","Looginen päättely, kun astia ei täyty",null],[1,"Appelsiinimehupullossa on 2 L mehua. Ethan joi siitä 450 mL. Kuinka monta millilitraa appelsiinimehua pullossa on jäljellä?","1550 mL",[],"2 L = 2000 mL.\nJäljellä oleva appelsiinimehu: 2000 - 450 = 1550 (mL)\nPullossa on jäljellä 1550 mL appelsiinimehua. | Arviointiohje: Jos 2 L jätetään muuntamatta 2000 mL:ksi ja lasketaan 450 - 2, annetaan 0 pistettä.","word","Yksiköiden L ja mL yhtenäistäminen ennen vähentämistä",null]],"MATH-P3-09-TIME24":[[1,"Kun kellotaulun sekuntiviisari liikkuu 60 pientä väliä (1 täysi kierros), kuinka paljon aikaa on kulunut?","1 minuutti",["1 sekunti","1 tunti","60 minuuttia"],"1 pieni väli sekuntiviisarilla on 1 sekunti, joten 60 pientä väliä on 60 sekuntia = 1 minuutti. | Arviointiohje: Pisteet annetaan vastauksesta 1 minuutti.","mc","Sekuntiviisarin 1 täysi kierros vastaa 1 minuuttia",null],[1,"Cyrus alkoi sitoa kengännauhojaan, kun sekuntikello näytti `00:14`, ja sai ne sidottua, kun se näytti `00:41`. Kengännauhojen sitomiseen kului ______ sekuntia.","27",[],"41 - 14 = 27 sekuntia. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Kuluneet sekunnit sekuntikellossa",null],[1,"Mikä seuraavista kellonajoista vastaa 24 tunnin kellon aikaa `21:08`?","9:08 ip.",["9:08 ap.","1:08 ip.","11:08 ip."],"21 - 12 = 9, mikä on illalla (iltapäivä/ilta, ip.), joten se on 9:08 ip. | Arviointiohje: Pisteet annetaan vastauksesta 9:08 ip.","mc","24 tunnin ajan muuntaminen 12 tunnin ajaksi",null],[2,"Kirjoita seuraavat kellonajat \"24 tunnin muodossa\" (kaikkien on oltava oikein):\n(a) 4:05 ip. = ______;\n(b) 12:25 ap. (keskiyön jälkeen) = ______;\n(c) 12:30 ip. = ______.","(a) 16:05; (b) 00:25; (c) 12:30",[],"Lisää 12 lukuun 4 ip., jolloin saadaan 16:05; 12:25 ap. keskiyön jälkeen kirjoitetaan 24 tunnin muodossa 00:25; 12:30 ip. keskipäivän jälkeen pysyy muodossa 12:30 ilman 12:n lisäämistä. | Arviointiohje: Kaikkien on oltava oikein; 12:25 kohdassa (b) tai 24:30 / 00:30 kohdassa (c) antaa 0 pistettä.","fill","Keskiyön 00:xx ja keskipäivän 12:xx muunnokset; kaikki tai ei mitään",null],[1,"Kunnallinen kirjasto on avoinna klo `09:30`–`20:30`. Kuinka monta tuntia kirjasto on avoinna päivässä? ______ tuntia","11",[],"20:30 miinus 09:30 = 11 tuntia. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Kokonaisaukioloaika keskipäivän yli",null],[1,"Lautan lähtöajat Centralista Lamma Islandille ovat: `07:15, 07:45, 08:15, 08:45`. Lautta lähtee ______ minuutin välein. Seuraava lautta lähtee klo ______ (anna vastaus 24 tunnin muodossa).","30, 09:15",[],"Peräkkäisten lauttojen väli on 30 minuuttia; 08:45 plus 30 minuuttia on 09:15. | Arviointiohje: 1 piste aukkoa kohden; 24 tunnin aika on kirjoitettava 4 numerolla (09:15).","fill","Säännöllisin väliajoin kulkevan lautan aikataulu",null],[2,"Lentokenttäbussin aikataulu on: `19:46, 20:20, 21:18, 22:05, 23:02`.\n(a) Klo `21:18` ja `22:05` lähtevien bussien välinen aikaero on ______ minuuttia;\n(b) Isä saapuu bussipysäkille klo 9:25 ip. Hänen täytyy odottaa seuraavaa bussia vähintään ______ minuuttia.","(a) 47; (b) 40",[],"(a) Klo 21:18:sta klo 22:00:aan on 42 minuuttia, plus 5 minuuttia antaa 47 minuuttia; (b) 9:25 ip. on 21:25, joten isä myöhästyi klo 21:18 bussista ja hänen täytyy odottaa klo 22:05 bussia: 35 + 5 = 40 minuuttia. | Arviointiohje: 1 piste aukkoa kohden; kohdassa (b) muunna 24 tunnin aikaan ja huomaa, että klo 21:18 bussi on jo lähtenyt.","fill","Bussiaikataulun aikaväli tasatunnin yli ja odotusajan laskeminen",null],[2,"Elokuva kestää 1 tunnin ja 50 minuuttia ja päättyy klo `15:20`. Mihin aikaan elokuva alkoi 12 tunnin kellon ajassa (ilmoita ap. tai ip.)? ______ (Kaikkien on oltava oikein)","1:30 ip.",[],"15:20 miinus 1 tunti 50 minuuttia = 13:30, mikä on 1:30 ip. 12 tunnin ajassa. | Arviointiohje: Kaikkien on oltava oikein; merkinnän \"ip.\" pois jättäminen tai 12 tunnin aikaan muuntamisen unohtaminen antaa 0 pistettä.","fill","Takaperin laskeminen alkamisajan löytämiseksi 12 tunnin kellossa",null],[3,"Yöbussi lähtee kaupungista klo `23:35`, ja matka kestää 50 minuuttia. Mihin aikaan bussi saapuu päätepysäkille? ______ (Anna vastaus 24 tunnin muodossa)","00:25",[],"23:35 plus 25 minuuttia saavuttaa keskiyön 00:00, ja loput 25 minuuttia antavat ajan 00:25. | Arviointiohje: Vastaus 24:25 antaa 0 pistettä 24 tunnin ajan käytännön (00:00–23:59) mukaan.","fill","24 tunnin ajan laskeminen keskiyön yli",null],[1,"(a) Vuosi 2026 on tavallinen vuosi. Tämän vuoden helmikuussa on ______ päivää; (b) Jokaisen viikon ensimmäinen päivä on ______.","(a) 28; (b) sunnuntai",[],"Helmikuussa on tavallisena vuonna 28 päivää; Hongkongin opetussuunnitelmassa viikon ensimmäinen päivä on sunnuntai. | Arviointiohje: 1 piste aukkoa kohden.","fill","Tavallinen vuosi vs. karkausvuosi ja viikon ensimmäinen päivä",null]],"MATH-P3-13-PARALLEL":[[1,"Missä suuraakkosista `E  H  K  M  V  Z` on \"yhdensuuntaisia suoria\"? ______ (Kaikkien on oltava oikein)","E, H, M, Z",[],"Kirjaimessa E on kolme yhdensuuntaista vaakasuoraa; kirjaimessa H on kaksi yhdensuuntaista pystysuoraa; kirjaimessa M on kaksi yhdensuuntaista ulkosivua; kirjaimessa Z on yhdensuuntaiset ylä- ja alaviiva; kirjaimissa K ja V ei ole yhdensuuntaisia suoria. | Arviointiohje: Kaikkien on oltava oikein.","fill","Yhdensuuntaisten suorien tunnistaminen kirjaimista; kaikki tai ei mitään",null]],"MATH-P3-15-TRIS":[[1,"24 cm pituinen villalanka leikataan kolmeen yhtä pitkään osaan. Yhdistämällä nämä kolme osaa päästä päähän muodostuu minkälainen kolmio?","Tasasivuinen kolmio",["Suorakulmainen kolmio","Erisivuinen kolmio","Tasakylkinen suorakulmainen kolmio"],"Leikkaamalla 3 yhtä suureen osaan saadaan kolme 8 cm pituista sivua. Kolmio, jossa on kolme yhtä pitkää sivua, on tasasivuinen kolmio. | Arviointiohje: Pisteet annetaan vastauksesta Tasasivuinen kolmio.","mc","Narun leikkaaminen kolmeen yhtä pitkään osaan kolmion muodostamiseksi",null],[1,"Tarkastele neljää kolmiota.\n(a) Tasakylkinen suorakulmainen kolmio: ______; (b) Erisivuinen kolmio: ______; (c) Tasasivuinen kolmio: ______.","(a) B; (b) C; (c) A",[],"Kolmiossa B on kaksi yhtä pitkää sivua ja yksi suora kulma; kolmiossa C on kolme eripituista sivua; kolmiossa A on kolme yhtä pitkää sivua. | Arviointiohje: 1 piste aukkoa kohden.","fill","Kolmioiden luokittelu mukaan lukien tasakylkinen suorakulmainen kolmio ja sisällyttävät määritelmät",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"Mistä seuraavista pillien pituuksista \"ei voi\" muodostaa kolmiota?","3 cm, 4 cm, 8 cm",["5 cm, 5 cm, 5 cm","4 cm, 6 cm, 7 cm","6 cm, 6 cm, 9 cm"],"Kolmion kahden lyhyemmän sivun pituuksien summan on oltava suurempi kuin pisin sivu. Pituuksille 3 cm, 4 cm, 8 cm pätee 3 + 4 = 7 < 8, joten niistä ei voi muodostaa kolmiota. | Arviointiohje: Pisteet annetaan vastauksesta 3 cm, 4 cm, 8 cm.","mc","Kolmioepäyhtälö: kahden sivun summa > kolmas sivu",null],[3,"Neliön leikkaaminen yhtä sen lävistäjää pitkin tuottaa kaksi minkälaista kolmiota?","Tasakylkistä suorakulmaista kolmiota",["Tasasivuista kolmiota","Erisivuista suorakulmaista kolmiota","Tylppäkulmaista kolmiota"],"Neliössä on neljä yhtä pitkää sivua ja neljä suoraa kulmaa. Lävistäjää pitkin leikkaaminen tuottaa kaksi kolmiota, joissa kummassakin on kaksi yhtä pitkää sivua suoran kulman sivuina, eli tasakylkistä suorakulmaista kolmiota. | Arviointiohje: Pisteet annetaan vastauksesta Tasakylkistä suorakulmaista kolmiota; suorakulmion leikkaaminen lävistäjää pitkin tuottaa erisivuisia suorakulmaisia kolmioita.","mc","Nelikulmion leikkaaminen lävistäjää pitkin kahdeksi yhteneväksi kolmioksi",null]],"MATH-P3-14-QUADS2":[[1,"Oikealla oleva kuvio on suunnikas ABCD, jossa AB = 7 cm ja BC = 5 cm (ei mittakaavassa). Ilman viivoitinta mitattuna sivun AD pituus on ______ cm ja sivun CD pituus on ______ cm.","5, 7",[],"Suunnikkaan vastakkaiset sivut ovat yhtä pitkät, joten AD = BC = 5 cm ja CD = AB = 7 cm. | Arviointiohje: 1 piste aukkoa kohden.","fill","Suunnikkaan vastakkaiset sivut ovat yhtä pitkät",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"Tutki seuraavia nelikulmioita (kaikkien on oltava oikein):\n(a) Kaikki suunnikkaat: ______;\n(b) Suunnikkaat, joissa ei ole suoria kulmia: ______;\n(c) Nelikulmio, jossa on vain yksi pari yhdensuuntaisia vastakkaisia sivuja (puolisuunnikas): ______.","(a) A, B, C, E; (b) C, E; (c) D",[],"Sisällyttävän luokittelun mukaan neliöillä, suorakulmioilla ja neljäkkäillä on kaikilla kaksi paria yhdensuuntaisia vastakkaisia sivuja, joten ne ovat suunnikkaita. Niistä kuvioissa C ja E ei ole suoria kulmia; puolisuunnikkaassa D on vain yksi pari yhdensuuntaisia vastakkaisia sivuja. | Arviointiohje: Jokaisen kohdan on oltava täysin oikein; neliön A, suorakulmion B tai neljäkkään E pois jättäminen kohdassa (a) antaa 0 pistettä.","fill","Sisällyttävä hierarkia: neliöt, suorakulmiot ja neljäkkäät ovat suunnikkaita",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"Tasakylkisen puolisuunnikkaan yläkanta on 4 cm, toinen kylki on 5 cm ja alakanta on 3 kertaa niin pitkä kuin yläkanta. Sen toinen kylki on ______ cm pitkä ja sen alakanta on ______ cm pitkä.","5, 12",[],"Tasakylkisen puolisuunnikkaan kaksi kylkeä ovat yhtä pitkät, joten toinen kylki on 5 cm; alakanta = 4 × 3 = 12 cm. | Arviointiohje: 1 piste aukkoa kohden.","fill","Tasakylkisen puolisuunnikkaan yhtä pitkät kyljet sekä monikerta alakannalle",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"Opettaja antaa Kylielle kaksi 8 cm mittaliuskaa ja kaksi 5 cm mittaliuskaa. Mitä nelikulmiota hän \"ei voi\" muodostaa liittämällä nämä neljä mittaliuskaa päästä päähän?","Neljäkäs",["Suorakulmio","Suunnikas","Leija"],"Neljäkkään kaikkien neljän sivun täytyy olla yhtä pitkät, kun taas näissä liuskoissa on kaksi eri pituutta (8 cm ja 5 cm), joten neljäkästä ei voida muodostaa. | Arviointiohje: Pisteet annetaan vastauksesta Neljäkäs.","mc","Nelikulmion muodostaminen 4 mittaliuskasta",null],[2,"5×5-geolaudalla kolme kärkeä A(1,3), B(3,3) ja C(2,1) on yhdistetty muodostamaan kaksi sivua AB ja AC. Jotta kahden suoran lisääminen täydentäisi suunnikkaan ABDC, mihin ruudukkopisteeseen neljäs kärki D tulisi sijoittaa? (Siirrä vaakasuunnassa saman verran yksiköitä)","(4, 1) (2 yksikköä oikealle pisteestä C)",[],"Sivu AB kulkee 2 yksikköä oikealle pisteestä (1,3) pisteeseen (3,3). Vastakkaisen sivun CD täytyy olla yhdensuuntainen ja yhtä pitkä kuin AB, joten siirtymällä 2 yksikköä oikealle pisteestä C(2,1) saadaan D(4,1). | Arviointiohje: Pisteet annetaan pisteen D(4,1) merkitsemisestä ja viivojen yhdistämisestä viivoittimella geolaudalla/työarkilla.","fill","Suunnikkaan kärjen täydentäminen geolaudalla / ruudukossa",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"Avaruuskappaleessa on yhteensä 7 tahkoa. Mikä seuraavista \"voisi olla\" sen nimi?","Viisikulmainen prisma",["Nelikulmainen pyramidi","Viisikulmainen pyramidi","Kuusikulmainen prisma"],"Viisikulmaisessa prismassa on 5 + 2 = 7 tahkoa (myös kuusikulmaisessa pyramidissa on 6 + 1 = 7 tahkoa). Nelikulmaisessa pyramidissa on 5 tahkoa, viisikulmaisessa pyramidissa on 6 tahkoa ja kuusikulmaisessa prismassa on 8 tahkoa. | Arviointiohje: Pisteet annetaan vastauksesta Viisikulmainen prisma.","mc","Prisman tai pyramidin tunnistaminen tahkojen kokonaismäärän perusteella",null],[1,"Avaruuskappaleessa on yhteensä 8 tahkoa: (a) jos se on pyramidi, se on ______ pyramidi; (b) jos se on prisma, se on ______ prisma.","(a) seitsenkulmainen; (b) kuusikulmainen",[],"Pyramidin pohjan sivujen määrä = tahkot - 1 = 7 (seitsenkulmainen pyramidi); prisman pohjan sivujen määrä = tahkot - 2 = 6 (kuusikulmainen prisma). | Arviointiohje: 1 piste aukkoa kohden.","fill","Prisman ja pyramidin tahkolukumäärien sääntöjen erottaminen",null],[1,"Missä seuraavista avaruuskappaleista \"ei ole lainkaan kaarevia pintoja\"?","Kolmikulmainen prisma",["Lieriö","Kartio","Pallo"],"Lieriössä, kartiossa ja pallossa on kaikissa kaarevia pintoja; kolmikulmainen prisma koostuu 2 kolmiosta ja 3 suorakulmiosta, jotka kaikki ovat tasaisia tahkoja. | Arviointiohje: Pisteet annetaan vastauksesta Kolmikulmainen prisma.","mc","Kaarevien pintojen erottaminen tasaisista tahkoista avaruuskappaleissa",null],[1,"Seitsenkulmaisen pyramidin pohja on ______, ja siinä on ______ kolmionmuotoista sivutahkoa.","seitsenkulmio, 7",[],"n-kulmaisen pyramidin pohja on n-kulmio ja siinä on n kolmionmuotoista sivutahkoa, joten seitsenkulmaisen pyramidin pohja on seitsenkulmio ja siinä on 7 kolmionmuotoista sivutahkoa. | Arviointiohje: 1 piste aukkoa kohden.","fill","Pyramidin pohjan muodon ja sivutahkojen tunnistaminen",null],[1,"Neliössä on ______ paria yhdensuuntaisia vastakkaisia sivuja, ______ yhtä pitkää sivua ja ______ suoraa kulmaa.","2, 4, 4",[],"Neliössä on 2 paria yhdensuuntaisia vastakkaisia sivuja, 4 yhtä pitkää sivua ja 4 suoraa kulmaa. | Arviointiohje: 1 piste aukkoa kohden.","fill","Neliöiden ja suorakulmioiden ominaisuudet",null],[2,"\"Lieriönmuotoinen\" virvoitusjuomatölkki asetetaan pystyyn valkoiselle paperille ja sen pohjan ympäri piirretään viiva. Mikä tasokuvio paperille syntyy?","Ympyrä",["Neliö","Suorakulmio","Soikio"],"Lieriön molemmat pohjat ovat samanlaisia ympyröitä, joten pohjan reunan ympäri piirtäminen tuottaa ympyrän. | Arviointiohje: Pisteet annetaan vastauksesta Ympyrä.","mc","Avaruuskappaleen pohjasta piirretyn tasokuvion päättely",null]],"MATH-P3-16-GRIDMAP":[[2,"Winnie katsoi alun perin itään. Käännyttyään vasemmalle kahden suoran kulman verran, mikä ilmansuunta on \"hänen takanaan\"?","Itä",["Etelä","Länsi","Pohjoinen"],"Kun katsoo itään ja kääntyy vasemmalle 1 suoran kulman verran, katsoo pohjoiseen; kääntymällä vasemmalle 2 suoran kulman verran (180°) katsoo länteen. Tehtävässä kysytään hänen takanaan olevaa suuntaa: kun katsoo länteen, itä on takana! | Arviointiohje: Pisteet annetaan vastauksesta Itä; monet oppilaat sivuuttavat sanat \"hänen takanaan\" ja valitsevat virheellisesti lännen.","mc","Tupla-ansa: vasemmalle kahden suoran kulman verran kääntyminen ja takana olevan suunnan kysyminen",null],[2,"Tutki lähiympäristön karttaa (Huomaa: pohjoisnuoli osoittaa \"vasemmalle\"!):\n[Ylärivi: Laituri, Suihkulähde, Pikkubussipysäkki | Keskirivi: Lähikauppa, Puisto, WC | Alarivi: Taksiasema, Koulu, Posti]\n(a) Suihkulähde on Puistosta katsottuna suunnassa ______;\n(b) Lähikauppa on Puistosta katsottuna suunnassa ______;\n(c) WC on Puistosta katsottuna suunnassa ______.","(a) itä; (b) pohjoinen; (c) etelä",[],"Koska pohjoisnuoli osoittaa vasemmalle (vasen = pohjoinen, oikea = etelä, ylös = itä, alas = länsi): Suihkulähde on Puiston yläpuolella (itä); Lähikauppa on Puiston vasemmalla puolella (pohjoinen); WC on Puiston oikealla puolella (etelä). | Arviointiohje: 1 piste aukkoa kohden; olettamus \"ylös on pohjoinen\" tekee jokaisesta vastauksesta väärän!","fill","Ilmansuuntien uudelleensuuntaaminen, kun pohjoinen osoittaa vasemmalle",{"kind":"grid_map_4dir","northArrow":"left","grid":[["Laituri","Suihkulähde","Pikkubussipysäkki"],["Lähikauppa","Puisto","WC"],["Taksiasema","Koulu","Posti"]]}],[1,"Hillary seisoo kasvot etelään päin, ja hänen pikkuveljensä seisoo hänen vasemmalla puolellaan. Hänen pikkuveljensä on Hillarysta katsottuna suunnassa ______.","itä",[],"Kun katsoo etelään, itä on vasemmalla, länsi on oikealla ja pohjoinen on takana. | Arviointiohje: Pisteet annetaan oikeasta vastauksesta.","fill","Vasemman/oikean ilmansuunnan määrittäminen etelään katsottaessa",null]],"MATH-P3-17-BARCHART":[[1,"Tutki vaakapylväsdiagrammia \"3. luokan oppilaiden suosituimmat avoimien ovien päivän ohjelmat\" (jokainen ruutu vastaa 2 oppilasta): Laulu 12, Näytelmä 24, Taikuus 18, Tanssi 16.\n(a) Näytelmästä pitävien oppilaiden määrä on ______-kertainen Laulusta pitäviin verrattuna;\n(b) Taikuudesta pitää ______ oppilasta enemmän kuin Tanssista;\n(c) Yhteensä ______ 3. luokan oppilasta äänesti.","(a) 2; (b) 2; (c) 70",[],"(a) 24 ÷ 12 = 2-kertainen; (b) 18 - 16 = 2 oppilasta; (c) 12 + 24 + 18 + 16 = 70 oppilasta. | Arviointiohje: 1 piste aukkoa kohden.","fill","Vaakapylväsdiagrammi, jossa 1 ruutu = 2 oppilasta, ja moninkertavertailu",{"kind":"bar_chart","orientation":"horizontal","title":"3. luokan oppilaiden suosituimmat avoimien ovien päivän ohjelmat","unitPerGrid":2,"items":[{"label":"Laulu","value":12},{"label":"Näytelmä","value":24},{"label":"Taikuus","value":18},{"label":"Tanssi","value":16}]}],[2,"Pylväsdiagrammin \"3C-luokan oppilaiden suosituimmat matkakohteet\" mukaan (1 ääni oppilasta kohden: Japani 10, Etelä-Korea 5, Taiwan 6, Singapore 5):\n(a) Mitkä kaksi kohdetta saivat saman verran ääniä? (Kaikkien on oltava oikein) ______ ja ______;\n(b) Koska 3C-luokalla on yhteensä 30 oppilasta, ______ oppilasta ei äänestänyt sinä päivänä.","(a) Etelä-Korea, Singapore; (b) 4",[],"(a) Sekä Etelä-Korea että Singapore saivat 5 ääntä; (b) Äänet yhteensä = 10 + 5 + 6 + 5 = 26 oppilasta, joten 30 - 26 = 4 oppilasta ei äänestänyt. | Arviointiohje: (a) Kaikkien on oltava oikein; (b) laske kaikki 4 pylvästä yhteen ja vähennä 30:stä.","fill","Poissaolijoiden löytäminen luokan kokonaismäärästä vähentämällä äänet; tasatulokset (kaikki tai ei mitään)",{"kind":"bar_chart","orientation":"vertical","title":"3C-luokan oppilaiden suosituimmat matkakohteet","unitPerGrid":1,"items":[{"label":"Japani","value":10},{"label":"Etelä-Korea","value":5},{"label":"Taiwan","value":6},{"label":"Singapore","value":5}]}],[1,"Tutki pylväsdiagrammia \"Koulun kioskissa eilen myydyt juomat\" (jokainen ruutu vastaa 5 pakkausta): Tuore maito 25, Soijamaito 35, Appelsiinimehu 15, Vesi 40.\n(a) Tuotteiden ______ ja ______ yhteenlaskettu myynti vastaa Veden myyntiä (kaikkien on oltava oikein);\n(b) Eniten ja vähiten myytyjen juomien ero on ______ pakkausta.","(a) Tuore maito, Appelsiinimehu; (b) 25",[],"(a) Tuore maito (25) + Appelsiinimehu (15) = 40 pakkausta, mikä vastaa Vettä (40 pakkausta); (b) 40 - 15 = 25 pakkausta. | Arviointiohje: (a) Kaikkien on oltava oikein.","fill","Pylväsdiagrammi, jossa 1 ruutu = 5 yksikköä ja kahden pylvään summa on yhtä suuri kuin kolmas",{"kind":"bar_chart","orientation":"vertical","title":"Koulun kioskissa eilen myydyt juomat","unitPerGrid":5,"items":[{"label":"Tuore maito","value":25},{"label":"Soijamaito","value":35},{"label":"Appelsiinimehu","value":15},{"label":"Vesi","value":40}]}],[2,"Koulun sääntöjen mukaan kerhotoiminnassa avataan lisäryhmä vain, jos ilmoittautuneita on \"yli 15 oppilasta\". Pylväsdiagrammin mukaan (jokainen ruutu vastaa 2 oppilasta): Kuoro 14, Matematiikkaolympialaiset 18, Uinti 15 (7 ja puoli ruutua), Tanssi 22. Missä kerhoissa avataan lisäryhmä? (Kaikkien on oltava oikein)","Matematiikkaolympialaiset, Tanssi",[],"\"Yli 15 oppilasta\" ei sisällä Uintia, jossa on täsmälleen 15 oppilasta. Siksi vain Matematiikkaolympialaiset (18) ja Tanssi (22) täyttävät ehdon. | Arviointiohje: Kaikkien on oltava oikein; Uinnin (15 oppilasta) sisällyttäminen antaa 0 pistettä.","fill","\"Yli 15\" sulkee pois luvun 15; puolikkaan ruudun lukeminen (1 ruutu = 2)",{"kind":"bar_chart","orientation":"vertical","title":"Ilmoittautuminen kerho- ja harrastustunneille","unitPerGrid":2,"items":[{"label":"Kuoro","value":14},{"label":"Matematiikkaolympialaiset","value":18},{"label":"Uinti","value":15},{"label":"Tanssi","value":22}]}],[1,"Tutkimus siitä, miten 3B-luokan oppilaat kulkevat kouluun: Koulubussi 9, MTR 7, Bussi 6, Jalan 5.\n(a) Jos 1 kuvake vastaa 1 oppilasta, Koulubussin kohdalle tulisi piirtää ______ kuvaketta;\n(b) ______ oppilasta kulkee joukkoliikenteellä (MTR ja Bussi) yhteensä;\n(c) Sopiva otsikko tälle kuvadiagrammille on: \"______\".","(a) 9; (b) 13; (c) 3B-luokan oppilaiden koulumatkatavat (mikä tahansa vastaava otsikko)",[],"(a) 9 oppilasta koulubussilla tarkoittaa 9 kuvaketta; (b) 7 + 6 = 13 oppilasta; (c) Otsikon täytyy kertoa kohderyhmä (3B-luokan oppilaat) ja tutkimuksen aihe (koulumatkatavat). | Arviointiohje: Tarkka arviointi kohdissa (a) ja (b); vähennä pisteitä kohdassa (c), jos kohderyhmä tai aihe puuttuu.","fill","1:1-kuvadiagrammin muodostaminen ja sopivan otsikon kirjoittaminen",{"kind":"pictogram_1to1","title":"3B-luokan oppilaiden koulumatkatavat","unitPerIcon":1,"items":[{"label":"Koulubussi","count":9},{"label":"MTR","count":7},{"label":"Bussi","count":6},{"label":"Jalan","count":5}]}],[1,"Tutki pylväsdiagrammia \"Kirjastosta yhden viikon aikana lainatut kirjat\" (jokainen ruutu vastaa 10 kirjaa): Satukirjat 60, Tietokirjat 40, Sarjakuvakirjat 80, Hakuteokset 20.\n(a) Eniten lainattu laji on ______, yhteensä ______ kirjaa;\n(b) Lainattujen Sarjakuvakirjojen määrä on ______-kertainen Hakuteoksiin verrattuna.","(a) Sarjakuvakirjat, 80; (b) 4",[],"(a) Sarjakuvakirjoilla on korkein pylväs, 80 kirjaa; (b) 80 ÷ 20 = 4-kertainen. | Arviointiohje: 1 piste aukkoa kohden.","fill","Pylväsdiagrammi, jossa 1 ruutu = 10 kirjaa, ja moninkertavertailu",{"kind":"bar_chart","orientation":"vertical","title":"Kirjastosta yhden viikon aikana lainatut kirjat","unitPerGrid":10,"items":[{"label":"Satukirjat","value":60},{"label":"Tietokirjat","value":40},{"label":"Sarjakuvakirjat","value":80},{"label":"Hakuteokset","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "fi") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
