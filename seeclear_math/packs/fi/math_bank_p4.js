(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['fi']=r.LM_MATH_BANKS_BY_LANG['fi']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Pituus ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">Loven leveys ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">syvyys ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || 'Keskusta', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">P</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Määrä') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'Laske ensin ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ', ja tulon loppuun lisätään yksi 0, jolloin saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        'Puretaan allekkainlaskun mukaan: ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + '; yhteenlaskettuna saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', lisätään ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ', yhteensä saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        'Kymmenissä 0 kerrottuna millä tahansa luvulla on 0, muista lisätä ykkösten muistinumero: ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'Laske ensin ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ', ja loppuun lisätään kaksi 0:aa, jolloin saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, 'Mikä seuraavista luvuista on lähimpänä laskun ” ' + a + ' × ' + b + '” arviotulosta?',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', arviolta noin ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, 'Kun lasket allekkain laskua ” ' + a + ' × ' + b + '” ja kerrot kertojan kymmennumerolla ” ' + tens + '” luvun ' + a + ', mitä laskutoimitusta lasket todellisuudessa?',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        'Kertojan kymmenten paikalla oleva ' + tens + ' tarkoittaa lukua ' + (tens * 10) + ', joten toisen rivin osatulo on ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'Näppärä laskutapa: ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'Laske ensin ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', ja kerrotaan sitten luvulla ' + pack[2] + ' saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, 'Koulu tilasi ' + q + ' sarjaa ' + item + ', ja yhden sarjan hinta on ' + p + ' dollaria. Kuinka monta dollaria on maksettava yhteensä?',
        tot + ' €', [(tot + p) + ' €', (tot - q) + ' €', (p + q) + ' €'],
        'Kokonaishinta = ' + p + ' × ' + q + ' = ' + tot + ' euroa.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, 'Juhlasaliin on asetettu ' + rows + ' riviä tuoleja, ja jokaisella rivillä on ' + seats + ' tuolia. Kuinka monta tuolia juhlasalissa on yhteensä?',
        tot + ' kpl', [(rows + seats) + ' kpl', (tot + seats) + ' kpl', (tot - rows) + ' kpl'],
        'Yhteensä = ' + seats + ' × ' + rows + ' = ' + tot + ' kpl.', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'Kun mikä tahansa kaksinumeroinen luku kerrotaan toisella kaksinumeroisella luvulla, kuinka moninumeroinen tulo voi olla?',
        'Kolmi- tai nelinumeroinen', ['Aina kolminumeroinen', 'Aina nelinumeroinen', 'Kaksi- tai kolminumeroinen'],
        'Pienin: 10 × 10 = 100 (kolminumeroinen); suurin: 99 × 99 = 9801 (nelinumeroinen), joten tulo voi olla vain kolmi- tai nelinumeroinen.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, 'Laske osituskertolaskulla (neljän ruudun menetelmällä) ' + a + ' × ' + b + ', hajottamalla luku ' + a + ' osiin (' + a1 + ' + ' + a2 + ') ja luku ' + b + ' osiin (' + b1 + ' + ' + b2 + '). Mikä on neljän ruudun tuloksi saatu kokonaistulo?',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        'Neljä ruutua ovat ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' (älä unohda ristikkäisiä ruutuja!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3', '1000'],
        [50, 60, '3', '3000'],
        [125, 80, '4 lukua', '10000'],
        [250, 40, '4 lukua', '10000']
      ]);
      return H.mkQ(2, 'Kuinka monta nollaa (0) on tulon "' + pack[0] + ' × ' + pack[1] + '” tulon lopussa: kuinka monta ”0”-numeroa siinä on? (Varo kertolaskussa syntyviä ylimääräisiä nollia!)',
        pack[2], ['1 kpl', '2 kpl', '5 lukua'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', ja lopussa on yhteensä ' + pack[2] + ' nollaa (älä laske vain tekijöiden alkuperäisiä nollia!).',
        { mode: 'mc', trap: 'Tekijöiden kertolasku tuottaa ylimääräisen loppunollan' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' Joka päivä harjoitellaan kirjoittamaan ' + perDay + ' kirjoitusmerkkiä. Jos harjoitellaan yhtäjaksoisesti ' + weeks + ' viikkoa, kuinka monta merkkiä kirjoitetaan yhteensä?',
        tot + ' kpl', [(perDay * weeks) + ' kpl', (perDay * weeks * 5) + ' kpl', (tot + perDay) + ' kpl'],
        '1 viikko = 7 päivää, ' + weeks + ' viikkoa = ' + days + ' päivää; yhteensä kirjoitetaan ' + perDay + ' × ' + days + ' = ' + tot + ' merkkiä.',
        { mode: 'fill', trap: 'Piilotettu luku (1 viikko = 7 päivää)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['munatorttu', 'leipä', 'omena', 'appelsiini']);
      return H.mkQ(2, 'Kuinka monta suoraa sivua kuviossa ' + snack + ' maksaa ' + price + ' euroa. Aino-täti osti ”puolitoista tusinaa”. Kuinka monta euroa hänen täytyy maksaa yhteensä?',
        ans + ' €', [(price * 12) + ' €', (price * 6) + ' €', (price * 15) + ' €'],
        '”Puolitoista tusinaa” = 12 + 6 = 18 kpl; kokonaishinta = ' + price + ' × 18 = ' + ans + ' euroa.',
        { mode: 'fill', trap: 'Piilotettu luku (puolitoista tusinaa = 18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'Onnin koti on ' + dist + ' metrin päässä koulusta. Hän kävelee kouluun ja kotiin ”edestakaisin” kerran päivässä. Kuinka monta metriä hän kävelee yhteensä ' + days + ' koulupäivän aikana?',
        ans + ' m', [(dist * days) + ' m', (ans + dist) + ' m', (dist * 4 * days) + ' m'],
        'Päivittäinen edestakainen matka = ' + dist + ' × 2 = ' + (dist * 2) + ' m; ' + days + ' päivän aikana kävellään yhteensä ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' metriä (älä unohda kertoa kahdella!).',
        { mode: 'fill', trap: 'Edestakaisesta matkasta unohtui kertoa kahdella' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, 'Kirjakaupassa yksi tietosanakirja maksaa ' + pBook + ' euroa ja yksi koulureppu maksaa ' + pBag + ' euroa. Kirjasto osti vain ' + books + ' tietosanakirjaa. Kuinka monta euroa on maksettava yhteensä?',
        ans + ' €', [(ans + pBag) + ' €', (books * pBag) + ' €', (books * (pBook + pBag)) + ' €'],
        'Koulurepun hinta on ylimääräinen tieto, kokonaishinta = ' + pBook + ' × ' + books + ' = ' + ans + ' euroa.',
        { mode: 'fill', trap: 'Ylimääräisen tiedon häiriö' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'Kun Sofia laski laskua ” ' + a + ' × 12”, hän katsoi vahingossa luvun 12 luvuksi 21. Kuinka paljon suurempi hänen tuloksensa oli oikeaan vastaukseen verrattuna?',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        'Laskettu liikaa (21 - 12) = 9 kertaa ' + a + ', joten tulos on suurempi määrällä ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: 'Kertojan väärin lukeminen ja erotuksen laskeminen' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(Sanallinen tehtävä) Huvipuiston pääsylippu aikuiselta maksaa ' + pAdult + ' euroa ja lapselta ' + pKid + ' euroa. 2 opettajaa vie ' + name + ' ja ' + friends + ' oppilasta huvipuistoon. Kuinka monta euroa kaikkien pääsyliput maksavat yhteensä?',
        tot + ' €', [(friends * pKid + adults * pAdult) + ' €', (kids * pKid) + ' €', ((kids + adults) * pKid) + ' €'],
        'Lasten kokonaismäärä = ' + name + ' (1 henkilö) + ' + friends + ' oppilasta = ' + kids + ' henkilöä! Lauseke: ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' euroa.',
        { mode: 'word', trap: 'Päähenkilö ja N oppilasta (päähenkilön +1 unohtui)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(Pähkinätehtävä) Käytä numerokortteja ” ' + pack[0] + '” kutakin kerran ja muodosta kaksi kaksinumeroista lukua, jotka kerrotaan keskenään. Mikä on suurin mahdollinen tulo?',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        'Suurimmat numerot korkeimpiin paikkoihin; mitä lähempänä luvut ovat toisiaan, sitä suurempi tulo: ' + bestExpr + ' = ' + best + ' (vertaillaan kahta paria vaihtamalla ykköset: ' + pack[2] + ' ja ' + pack[3] + ', valitaan suurempi ' + best + ')。',
        { mode: 'word', trap: 'Suurimman tulon muodostaminen vaatii pienimmän erotuksen' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'Poistetaan sekä jaettavan että jakajan lopusta yksi 0: ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ', joten osamäärä on ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        'Hajota luku ' + d + ' pyöristetään lähimpään kymmeneen osamäärän arvioimiseksi, tarkistetaan ' + d + ' × ' + q + ' = ' + n + ', osamäärä on ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'Jaetaan ensin kaksi ensimmäistä numeroa luvulla ' + d + ' , jolloin saadaan kymmenet, ja otetaan sitten ykköset alas jatkamista varten: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' = (kirjoita osamäärä ja jakojäännös)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', jakojäännös = ' + n + ' − ' + (d * q) + ' = ' + r + ' (jakojäännöksen on oltava pienempi kuin jakaja ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, 'Laske: ' + n + ' ÷ ' + d + ' = (Huomaa: jos ykkösten jakaminen ei riitä, osamäärään on lisättävä 0!)',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Kun kymmenten kohdalla osamäärä on ' + (q / 10) + ' , ykkösten jakojäännös ' + r + ' on pienempi kuin jakaja ' + d + ' , joten ykkösten paikalle on laitettava 0, ja saadaan ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, 'Päättele laskematta allekkain, montako numeroa on laskun ” ' + n + ' ÷ ' + d + '” osamäärässä?',
        'Yksinumeroinen luku', ['Kaksinumeroinen luku', 'Kolminumeroinen luku', 'Nelinumeroinen luku'],
        'Jaettavan kaksi ensimmäistä numeroa ' + Math.floor(n / 10) + ' on pienempi kuin jakaja ' + d + ' eivät riitä kymmenille, joten osamäärä on yksinumeroinen.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'Kun lasketaan jakolaskua, jossa jakaja on "' + d + '", pyöristetään usein alaspäin luku ' + d + ' luvuksi ' + (Math.floor(d / 10) * 10) + ' osamäärän arvioimiseksi. Jos arvioitu osamäärä kerrottuna jakajalla on suurempi kuin jaettava, miten osamäärää tulee korjata?',
        'Pienennetään alustavaa osamäärää yhdellä', ['Suurennetaan alustavaa osamäärää yhdellä', 'Lisätään jakojäännös osamäärään', 'Lasketaan uudelleen pyöristämällä ylöspäin'],
        'Alaspäin pyöristäessä jakajaa pidetään liian pienenä, joten alustava osamäärä on helposti liian suuri. Jos tulo on liian suuri, osamäärää on pienennettävä yhdellä.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'Luku jaetaan luvulla ' + d + ', ja osamäärä on ' + q + ', jakojäännös on ' + r + '. Mikä tämä jaettava on?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'Jaettava = jakaja × osamäärä + jakojäännös = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, 'Laskussa "□ ÷ ' + d + ' = 15 … ★", mikä on suurin mahdollinen jakojäännös ★?',
        String(d - 1), [String(d), String(d + 1), '14'],
        'Jakojäännöksen on oltava pienempi kuin jakaja, joten suurin jakojäännös = jakaja - 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, 'Tehdas valmisti ' + tot + ' kuukakkua. Jokaiseen rasiaan pakataan ' + perBox + ' kakkua. Kuinka monta rasiaa saadaan tasan?',
        boxes + ' pakettia', [(boxes + 1) + ' pakettia', (boxes - 1) + ' pakettia', (boxes + 10) + ' pakettia'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' rasiaa.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'Opettaja Virtanen osti ' + qty + ' kpl ' + item + ' ja maksoi yhteensä ' + tot + ' €, kuinka paljon maksaa keskimäärin yksi ' + item + ' maksaa?',
        price + ' €', [(price + 2) + ' €', (price - 2) + ' €', (qty) + ' €'],
        'Yksikköhinta = ' + tot + ' ÷ ' + qty + ' = ' + price + ' euroa.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, 'Kouluretkelle lähtee yhteensä ' + people + ' oppilasta ja opettajaa. Yhteen bussiin mahtuu enintään ' + cap + ' henkilöä. Kuinka monta bussia täytyy vähintään vuokrata?',
        need + ' taksia', [full + ' taksia', (need + 1) + ' taksia', rem + ' taksia'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taksia) ... ' + rem + ' (lasta); yli jääneet ' + rem + ' henkilöä varten tarvitaan vielä 1 lisäbussi (pyöristys ylöspäin), joten tarvitaan yhteensä ' + full + ' + 1 = ' + need + ' bussia.',
        { mode: 'fill', trap: 'Jakojäännöksen päättely: pyöristys ylöspäin (vähintään tarvitaan)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, 'Yksi ' + item + ' maksaa ' + price + ' €, urheilupäivän budjetti on ' + budget + ' €, kuinka monta enintään voidaan ostaa: ' + item + '?',
        q + ' kpl', [(q + 1) + ' kpl', rem + ' kpl', (q - 1) + ' kpl'],
        budget + ' ÷ ' + price + ' = ' + q + ' (kpl)… ' + rem + ' (€); loppuraha ei riitä uuteen kappaleeseen (pyöristys alaspäin), joten enintään voidaan ostaa ' + q + ' kpl.',
        { mode: 'fill', trap: 'Jakojäännöksen päättely: pyöristys alaspäin (enintään ostettavissa)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'Laske helpotetulla tavalla "' + n + ' ÷ ' + d + '". Mitkä ovat osamäärä ja jakojäännös? (Varo jakojäännöstä!)',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'Kun sekä jaettavasta että jakajasta poistetaan yksi 0, osamäärä pysyy samana (edelleen ' + q + '), mutta jakojäännös pieneni 10-kertaiseksi, joten siihen on lisättävä yksi 0. Jakojäännös on siis ' + r + ' (ei ' + (r / 10) + '!)。',
        { mode: 'mc', trap: 'Nollien poiston jälkeen unohdettu lisätä nolla jakojäännökseen' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'Leipomo paistoi ' + tot + ' keksiä, ja jokaiseen purkkiin mahtuu ' + box + ' keksiä. Kuinka monta keksiä täytyy vähintään paistaa lisää, jotta kaikki keksit menevät tasan täysiin purkkeihin ilman ylijäämää?',
        need + ' kpl', [rem + ' kpl', (full + 1) + ' kpl', (box + rem) + ' kpl'],
        tot + ' ÷ ' + box + ' = ' + full + ' (purkkia)… ' + rem + ' (keksiä); viimeisestä purkista puuttuu vielä ' + box + ' − ' + rem + ' = ' + need + ' kpl.',
        { mode: 'fill', trap: 'Jakojäännöksen täydentäminen (jakaja miinus jakojäännös)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, 'Jotta kolminumeroisen luvun "□ ' + mid + '8 ÷ ' + d + '" osamäärä olisi [kaksinumeroinen], mikä on pienin numero, jonka voi laittaa ruutuun □?',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        'Koska osamäärä on kaksinumeroinen, kahden ensimmäisen numeron "□ ' + mid + '" on oltava suurempi tai yhtä suuri kuin ' + d + '. Jos laitetaan ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' , se ei riitä jakamiseen, joten pienin luku on ' + minDigit + '!',
        { mode: 'fill', trap: 'Osamäärän numeromäärän raja-arvossa unohdettu verrata ykkösiä' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, 'Koulun kirjastossa on ' + a + ' satukirjaa, mikä on tasan ' + k + ' -kertainen määrä tietokirjoihin verrattuna. Kuinka monta tietokirjaa on?',
        b + ' kirjaa', [(a * k) + ' kirjaa', (a - k) + ' kirjaa', (b + 2) + ' kirjaa'],
        'Satukirjoja on ' + k + ' -kertainen määrä tietokirjoihin verrattuna. Pienemmän määrän (tietokirjat) laskemiseen käytetään jakolaskua: ' + a + ' ÷ ' + k + ' = ' + b + ' kirjaa.',
        { mode: 'fill', trap: 'Virheellinen kertolasku käänteisessä monikertatehtävässä' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(Lauseketehtävä) Maatilalla kerättiin ' + tot + ' appelsiinia pakataan pusseihin niin, että jokaiseen laitetaan ' + perBox + ' kpl laatikkoon (yhden laatikon hinta ' + pBox + ' €), ja ylijääneet appelsiinit myydään yksittäin (yhden hinta ' + pOne + ' €). Kuinka paljon rahaa saadaan yhteensä, kun kaikki myydään?',
        rev + ' €', [(boxes * pBox) + ' €', ((boxes + 1) * pBox) + ' €', (tot * pOne) + ' €'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (laatikkoa)… ' + rem + ' (kpl); kokonaistulot = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' euroa.',
        { mode: 'word', trap: 'Jakojäännöksen jakaminen edelleen kokonaistulojen laskennassa' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(Lauseketehtävä) Kauppa A myy ' + n1 + ' maitopurkkia yhteensä hintaan ' + tot1 + ' €, ja kauppa B myy ' + n2 + ' samanlaista maitopurkkia yhteensä hintaan ' + tot2 + ' €. Kummassa kaupassa yksi purkki on keskimäärin halvempi? Kuinka paljon halvempi purkilta?',
        'Kauppa B, 2 € halvempi purkilta', ['Kauppa A, 2 € halvempi purkilta', 'Kauppa B, 4 € halvempi purkilta', 'Molemmissa sama hinta'],
        'Kauppa A: yhden purkin hinta = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' €; Kauppa B: yhden purkin hinta = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' €; Kauppa B on halvempi purkilta ' + p1 + ' − ' + p2 + ' = 2 €.',
        { mode: 'word', trap: 'Yksikköhintoja verrattaessa ei saa verrata suoraan kokonaishintoja' });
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
      return H.mkQ(1, n + ' :n ' + k + ' . monikerta on mikä?',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        'Järjestyksessä ' + k + ' . monikerta = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, 'Luettele luvun ' + pack[0] + ' "kaikki tekijät" (pisteet saa vain, jos kaikki ovat oikein):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Etsi sateenkaariyhdistelyllä kaikki luvut, jotka jakavat tasan luvun ' + pack[0] + ' , äläkä unohda lukua 1 ja lukua itseään: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, 'Numerossa ' + n + ' — kuinka monta eri tekijää sillä on yhteensä?',
        fs.length + ' kpl', [(fs.length - 1) + ' kpl', (fs.length + 1) + ' kpl', (fs.length - 2) + ' kpl'],
        n + ' :n kaikki tekijät ovat ' + fs.join(', ') + ' on yhteensä ' + fs.length + ' omenaa.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, 'Mikä seuraavista luvuista on luvun ' + n + ' monikerta?',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ', ilman jakojäännöstä, joten ' + good + ' on ' + n + ' monikerta.', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, 'Mikä seuraavista luvuista on luvun ' + n + ' tekijä?',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (jaollinen tasan), joten ' + good + ' on ' + n + ' tekijä.', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, 'Luvun ' + n + ' "suurin tekijä" ja "pienin monikerta" ovat mitkä?',
        'Kaikki ovat ' + n, ['1 ja ' + n, n + ' ja ' + (2 * n), '1 ja ' + (2 * n)],
        'Minkä tahansa positiivisen kokonaisluvun pienin tekijä on 1 ja suurin tekijä on luku itse (' + n + '); pienin monikerta on myös luku itse (' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, 'Koska ' + a + ' × ' + b + ' = ' + prod + ', mikä seuraavista väittämistä on "oikein"?',
        prod + ' on ' + a + ' monikerta, ' + a + ' on ' + prod + ' tekijä',
        [a + ' on ' + prod + ' monikerta, ' + prod + ' on ' + a + ' tekijä',
         prod + ' on ' + a + ' ja ' + b + ' tekijä',
         a + ' on ' + b + ' monikerta'],
        'Muistisääntö: "Suurempi luku on pienemmän luvun monikerta, ja pienempi luku on suuremman luvun tekijä".', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, 'Mikä seuraavista luvuista on luvun 2 monikerta (parillinen luku)?',
        String(even), [String(odd1), String(odd2), String(odd3)],
        'Luvut, joiden ykkösten numero on 0, 2, 4, 6 tai 8, ovat luvun 2 monikertoja. Vain ' + even + ' sopii.', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, 'Mikä seuraavista luvuista "on jaollinen luvulla 5"?',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        'Luvut, joiden viimeinen numero on 0 tai 5, ovat luvun 5 monikertoja, ' + good + ' sopii.', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'Mikä seuraavista luvuista on "luvun 3 monikerta" käyttämällä numeroiden summaa ilman jakolaskua?',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        'Jos luvun numeroiden summa on jaollinen luvulla 3, luku on luvun 3 monikerta: ' + good + ' :n numeroiden summa on jaollinen luvulla 3.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, 'Välillä 1– ' + limit + ' on yhteensä kuinka monta ' + n + ' monikerta?',
        cnt + ' kpl', [(cnt - 1) + ' kpl', (cnt + 1) + ' kpl', (cnt + 2) + ' kpl'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ', joten niitä on yhteensä ' + cnt + ' omenaa.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, 'Hajota luku ' + n + ' samanlaisesta pienestä neliöstä muodostetaan suorakulmio ilman aukkoja (kääntämistä ei lasketa eri tavaksi, esim. 2×6 ja 6×2 ovat sama). Kuinka monta erilaista tapaa on muodostaa suorakulmio?',
        pairs + ' tapaa', [(pairs * 2) + ' tapaa', (pairs + 1) + ' tapaa', (pairs - 1) + ' tapaa'],
        'Tapojen määrä on yhtä suuri kuin luvun ' + n + ' tekijäparien määrä (yhteensä ' + getFactors(n).length + ' tekijää, joista muodostuu ' + pairs + ' paria), eli ' + pairs + ' tapaa.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'Mysteeriluku on samanaikaisesti luvun ' + k + ' tekijä ja luvun ' + k + ' monikerta. Mikä tämä mysteeriluku on?',
        String(k), ['1', String(2 * k), String(k * k)],
        'Luvun suurin tekijä ja pienin monikerta ovat molemmat luku itse, joten molemmat ehdot täyttävä luku voi olla vain ' + k + '!',
        { mode: 'fill', trap: 'Suurin tekijä on yhtä suuri kuin pienin monikerta' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, 'Luvun ' + n + ' — kuinka monta eri tekijää luvulla on? (Varo pariksi toistuvaa lukua ' + s + ' × ' + s + '!)',
        fs.length + ' kpl', [(fs.length + 1) + ' kpl', (fs.length - 1) + ' kpl', (fs.length + 2) + ' kpl'],
        n + ' :n tekijät: ' + fs.join(', ') + '. Koska ' + s + ' × ' + s + ' = ' + n + '，' + s + ' lasketaan vain kerran, tekijöitä on pariton määrä (' + fs.length + ' kpl)!',
        { mode: 'fill', trap: 'Neliöluvun toistuva tekijä lasketaan vain kerran' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, 'Mikä on pienin luku, joka on samanaikaisesti lukujen 2, 3 ja 5 monikerta ja on "' + (ask3 ? 'Ke' : 'kaksi') + ' numeroinen"?',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        'Kun luku on sekä 2:n että 5:n monikerta, viimeisen numeron on oltava 0; kun sen pitää olla myös jaollinen 3:lla, se on 30:n monikerta, ja pienin ' + (ask3 ? 'Kolminumeroinen luku on 120' : 'Kaksinumeroinen luku on 30') + '。',
        { mode: 'fill', trap: 'Lukujen 2, 3 ja 5 yhteisen monikerran ykkösten numero on aina 0' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'kirjoitti ' + lo + ' – ' + hi + ' välillä: mikä on kaikkien luvun ' + n + ' monikertojen summa?',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'Sopivat monikerrat ovat ' + list.join(', ') + ', summa = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: 'Välillä olevien monikertojen päätepisteet unohtuvat tai vastataan lukumäärä summan sijaan' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, 'Mikä seuraavista väitteistä luvun 1 tekijöiden määrästä on oikein?',
        'Luvulla 1 on vain 1 tekijä (luku 1 itse)', ['Luvulla 1 on 2 tekijää', 'Luvulla 1 ei ole yhtään tekijää', '1 ei ole muiden kokonaislukujen tekijä'],
        'Luvulla 1 on vain 1 tekijä, ja 1 on kaikkien positiivisten kokonaislukujen pienin tekijä.', { mode: 'mc', trap: 'Luullaan virheellisesti, että kaikilla luvuilla on vähintään 2 tekijää' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, 'Luettele kaikki luvut, jotka ovat sekä luvun ' + pack[0] + ' tekijä ja luvun ' + pack[1] + ' monikertoja (pisteet vain täysin oikeasta vastauksesta):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Etsi ensin luvun ' + pack[0] + ' tekijät ja valitse niistä ne, jotka ovat jaollisia luvulla ' + pack[1] + ' : ' + pack[2] + ' (älä unohda lukua ' + pack[1] + ' ja ' + pack[0] + ' itse!).',
        { mode: 'mc', trap: 'Kahden ehdon seulonta (mukaan lukien pienin ja suurin luku itse)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(Haastetehtävä) Kolminumeroinen luku "' + d1 + '□' + d2 + '" on jaollinen 3:lla. Mikä on suurin numero, jonka voit kirjoittaa ruutuun □? Kuinka monta erilaista numeroa siihen voi yhteensä kirjoittaa?',
        'Suurin numero ' + maxX + ' on yhteensä ' + cands.length + ' kpl',
        ['Suurin numero ' + (maxX - 3) + ' on yhteensä ' + (cands.length - 1) + ' kpl', 'Suurin on 9, yhteensä 3 kpl', 'Suurin numero ' + maxX + ' on yhteensä ' + (cands.length - 1) + ' kpl'],
        'Numeroiden summa = ' + d1 + ' + ' + d2 + ' + □ täytyy olla jaollinen 3:lla, sopivat numerot ovat ' + cands.join(', ') + ', suurin on ' + maxX + ' on yhteensä ' + cands.length + ' kpl (huomaa, että 0 voi olla kymmenien paikalla!).',
        { mode: 'mc', trap: 'Unohdetaan 0 kymmenien ruudussa' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(Sanallinen tehtävä) Liikuntatunnilla on ' + tot + ' oppilasta. Opettaja jakaa heidät tasakokoisiin ryhmiin niin, että jokaisessa ryhmässä on 4–10 oppilasta (mukaan lukien 4 ja 10) eikä kukaan jää yksin. Kuinka monta erilaista jakotapaa on?',
        valid.length + ' tapaa', [(valid.length + 1) + ' tapaa', (valid.length - 1) + ' tapaa', getFactors(tot).length + ' tapaa'],
        'Ryhmän koon täytyy olla luvun ' + tot + ' tekijä. Tekijät välillä 4–10 ovat: ' + valid.join(', ') + ', joten niitä on yhteensä ' + valid.length + ' jakotapaa.',
        { mode: 'word', trap: 'Ryhmittelytehtävä rajoitetulla tekijävälillä' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, 'Etsi lukujen ' + pack[0] + ' ja ' + pack[1] + ' suurin yhteinen tekijä (syt):',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' ja ' + pack[1] + ' yhteisistä tekijöistä suurin on ' + h + ' (älä laske vahingossa pyj:tä!).', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, 'Etsi lukujen ' + pack[0] + ' ja ' + pack[1] + ' pienin yhteinen jaettava (pyj):',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' ja ' + pack[1] + ' ensimmäinen yhteinen monikerta on ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, 'Luettele luvun ' + pack[0] + ' ja ' + pack[1] + ' kaikki yhteiset tekijät (pisteet vain täysin oikeasta vastauksesta):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Etsi ensin syt ja luettele sitten kaikki syt:n tekijät, jotka ovat kaikki yhteiset tekijät: ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, 'Luettele luvun ' + pack[0] + ' ja ' + pack[1] + ' kolme ensimmäistä yhteistä monikertaa (pisteet vain täysin oikeasta vastauksesta):',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'Kaikki yhteiset monikerrat ovat luvun pyj (' + l + ') monikertoja: ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'Tiedetään, että ' + bg + ' on ' + sm + ' monikerta, niin mitkä ovat lukujen ' + sm + ' ja ' + bg + ' syt ja pyj?',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        'Kun suurempi luku on pienemmän monikerta: pienempi luku on syt (' + sm + ') ja suurempi luku on pyj (' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' ja ' + pack[1] + ' syt ja pyj?',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' ja ' + pack[1] + ' ei ole lukua 1 suurempaa yhteistä tekijää (keskenään jaottomat), joten syt = 1 ja pyj = lukujen tulo = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, 'Mikä on välillä 1–100 lukujen ' + pack[0] + ' ja ' + pack[1] + ' suurin yhteinen monikerta?',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', suurin yhteinen monikerta = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, 'Kahden luvun pienin yhteinen jaettava (pyj) on ' + l + '. Mikä on näiden kahden luvun ' + k + ' . yhteinen monikerta?',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        'Järjestyksessä ' + k + ' . yhteinen monikerta = pyj × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'Lukujen A ja B suurin yhteinen tekijä (syt) on ' + h + '. Kuinka monta yhteistä tekijää luvuilla A ja B on yhteensä?',
        fs.length + ' kpl', [(fs.length - 1) + ' kpl', (fs.length + 1) + ' kpl', '1 kpl'],
        'Kaikki kahden luvun yhteiset tekijät ovat samat kuin syt:n (' + h + ') kaikki tekijät: ' + fs.join(', ') + ', yhteensä ' + fs.length + ' omenaa.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'Bussi A lähtee joka ' + pack[0] + ' . minuutti ja bussi B lähtee joka ' + pack[1] + ' . minuutti. Molemmat bussit lähtevät yhtä aikaa klo 8.00. Vähintään kuinka monen minuutin kuluttua ne lähtevät jälleen yhtä aikaa?',
        pack[2] + ' minuuttia', [H.gcd(pack[0], pack[1]) + ' minuuttia', (pack[0] + pack[1]) + ' minuuttia', (pack[2] * 2) + ' minuuttia'],
        'Uuden yhteisen lähtöajan löytämiseksi lasketaan pyj(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' minuuttia.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, 'Punainen ja sininen nauha ovat pituudeltaan ' + pack[0] + ' cm ja ' + pack[1] + ' cm. Molemmat nauhat leikataan yhtä pitkiksi pätkiksi niin, ettei mitään jää yli. Mikä on jokaisen pätkän suurin mahdollinen pituus (cm)?',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        'Pätkän suurimman mahdollisen pituuden löytämiseksi lasketaan syt(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'Mikä seuraavista väitteistä pätee aina mille tahansa kahdelle positiiviselle kokonaisluvulle?',
        'Pienin yhteinen tekijä on aina 1, eikä suurinta yhteistä monikertaa ole',
        ['Suurin yhteinen monikerta on aina lukujen tulo', 'Pienin yhteinen jaettava on aina pienempi kuin suurin yhteinen tekijä', 'Kahdella luvulla ei ole koskaan yhteistä tekijää 1'],
        '1 on jokaisen luvun tekijä, joten pienin yhteinen tekijä on aina 1. Monikerrat jatkuvat äärettömiin, joten suurinta yhteistä monikertaa ei ole.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, 'Kaksi puulistaa, joiden pituudet ovat ' + pack[0] + ' cm ja ' + pack[1] + ' cm, sahataan mahdollisimman pitkiksi yhtä pitkiksi paloiksi ilman hukkaa. Kuinka monta palaa saadaan yhteensä? (Huomaa, että kysytään palojen määrää!)',
        seg + ' palaa', [pack[2] + ' palaa', (pack[0] / pack[2]) + ' palaa', (pack[1] / pack[2]) + ' palaa'],
        'Palan suurin pituus = syt(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm; palojen kokonaismäärä = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' palaa (älä vastaa pelkästään syt:iä!).',
        { mode: 'fill', trap: 'Syt-sanatehtävässä vastataan vahingossa palan pituus palojen määrän sijaan' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, 'Kello A soi joka ' + pack[0] + ' . minuutti ja kello B joka ' + pack[1] + ' . minuutti. Molemmat kellot soivat yhtä aikaa klo 8.00. Mihin aikaan ne soivat seuraavan kerran yhtä aikaa?',
        'aamupäivä klo ' + pack[3], ['klo 8: ' + (pack[0] + pack[1]), 'klo 8: ' + pack[1], 'klo 10:00'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' min; klo 8:00 + ' + pack[2] + ' min = klo ' + pack[3] + '。',
        { mode: 'mc', trap: 'Pyj:n muuntaminen kellonajaksi (tuntien ylitys)' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, 'Suorakulmion muotoisista tarroista, joiden mitat ovat ' + pack[1] + ' cm ja leveys ' + pack[0] + ' cm, kootaan ilman päällekkäisyyttä pienin mahdollinen neliö. Kuinka monta tarraa tarvitaan vähintään?',
        blocks + ' kpl', [side + ' kpl', ((side / pack[0]) + (side / pack[1])) + ' kpl', (blocks * 2) + ' kpl'],
        'Neliön pienin sivun pituus = pyj(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; pituussuuntaan tarvitaan ' + (side / pack[1]) + ' kpl ja leveyssuuntaan ' + (side / pack[0]) + ' kpl, yhteensä ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' kpl (älä vastaa pelkkää sivun pituutta ' + side + '!)。',
        { mode: 'fill', trap: 'Pyj-neliötehtävässä unohdetaan kertoa pituus- ja leveyssuunnan kappalemäärät' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, 'Opettaja jakaa ' + pack[0] + ' karkkia ja ' + pack[1] + ' keksiä tasan mahdollisimman monelle lapselle niin, ettei mitään jää yli. Kuinka monta karkkia ja keksiä yhteensä jokainen lapsi saa?',
        each + ' kpl', [kids + ' kpl', (pack[0] / kids) + ' kpl', (pack[1] / kids) + ' kpl'],
        'Suurin mahdollinen lapsimäärä = syt(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' lasta; jokainen saa ' + (pack[0] / kids) + ' karkkia + ' + (pack[1] / kids) + ' keksiä = ' + each + ' kpl.',
        { mode: 'fill', trap: 'Kysytään herkkujen yhteismäärää henkilöä kohden, ei lasten määrää' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'Pussissa on yli 10 marmorikuulaa. Kun ne jaetaan tasan ' + pack[0] + ' lapselle tai ' + pack[1] + ' lapselle, jää aina 1 kuula yli. Kuinka monta marmorikuulaa pussissa on vähintään?',
        ans + ' pistettä', [pack[2] + ' pistettä', (pack[2] - 1) + ' pistettä', (pack[0] * pack[1] + 1) + ' pistettä'],
        'Laske ensin pyj(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' ja lisää ylijäävä 1 kuula: ' + ans + ' pistettä.',
        { mode: 'fill', trap: 'Jakojäännöstehtävässä tarvitaan pyj + jakojäännös' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'Luku A on ' + pack[0] + ', ja lukujen A ja B suurin yhteinen tekijä on ' + pack[2] + ' sekä pienin yhteinen jaettava on ' + pack[3] + '. Mikä on luku B?',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        'Käytä sääntöä "A × B = syt × pyj": B = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: 'Tuntemattoman luvun ratkaiseminen (lukujen tulo = syt × pyj)' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(Sanallinen tehtävä) Leo käy kirjastossa joka ' + pack[0] + ' . päivä ja Aino käy kirjastossa joka ' + pack[1] + ' . päivä. He kävivät kirjastossa yhdessä toukokuun ' + startDay + ' . päivänä. Minä toukokuun päivänä he tapaavat kirjastossa seuraavan kerran?',
        'toukokuun ' + nextDay + ' . päivä', ['toukokuun ' + pack[2] + ' . päivä', 'toukokuun ' + (startDay + pack[0] + pack[1]) + ' . päivä', 'toukokuun ' + (nextDay - 1) + ' . päivä'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' päivää; toukokuun ' + startDay + ' . päivästä lisätään ' + pack[2] + ' päivää = toukokuun ' + nextDay + ' . päivä (älä vastaa suoraan ' + pack[2] + ' . päivä unohtaen aloituspäivän ' + startDay + '!)。',
        { mode: 'word', trap: 'Päivämäärälaskussa unohdetaan lisätä aloituspäivä' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(Sanallinen tehtävä) Suorakulmion muotoinen värillinen paperiarkki, jonka mitat ovat ' + pack[0] + ' cm ja leveys ' + pack[1] + ' cm, leikataan mahdollisimman suuriksi samankokoisiksi neliöiksi niin, ettei paperia jää yli. Kuinka monta neliötä saadaan yhteensä?',
        cnt + ' kpl', [side + ' kpl', ((pack[0] / side) + (pack[1] / side)) + ' kpl', (cnt * 2) + ' kpl'],
        'Neliön suurin sivun pituus = syt(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; pituudesta saadaan ' + (pack[0] / side) + ' kpl ja leveydestä ' + (pack[1] / side) + ' kpl, yhteensä ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' kpl.',
        { mode: 'word', trap: 'Suurimpien neliöiden leikkaaminen suorakulmiosta (syt ja kappalemäärä)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'Kerto- ja jakolaskut ennen yhteen- ja vähennyslaskuja: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'Laske ensin jakolasku ' + b + ' ÷ ' + d + ' = ' + q + ', ja sitten ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, 'Laske: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Laske ensin suluissa oleva: ' + a + ' + ' + b + ' = ' + (a + b) + ', ja kerrotaan sitten luvulla ' + c + ' saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, 'Laske: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        'Laske ensin suluissa oleva: ' + a + ' − ' + b + ' = ' + (a - b) + ', ja jaa sitten luvulla ' + d + ' saadaan ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, 'Laske: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Laske ensin molemmat kertolaskut: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'Kertolaskun osittelulain mukaan (' + a + ' + ' + b + ') × ' + c + ' on yhtä suuri kuin mikä seuraavista lausekkeista?',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        'Kertolaskun osittelulaki: sulkujen sisällä oleva jokainen luku kerrotaan erikseen luvulla ' + c + ', eli ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'Laske kätevästi kertolaskun osittelulain avulla: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        'Ota yhteinen tekijä ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'Laske kätevästi kertolaskun osittelulain avulla: ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        'Ota yhteinen tekijä ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'Laske näppärästi kertolaskun osittelulain avulla: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        'Hajota luku ' + k + ' jaetaan muotoon (100 + ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'Laske näppärästi kertolaskun osittelulain avulla: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        'Hajota luku ' + k + ' kirjoitetaan muodossa (100 - ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'Näppärä laskutapa: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Kahden luvun vähentäminen peräkkäin vastaa niiden summan vähentämistä: ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' osti ' + qty + ' tarvikesettiä. Jokaisessa setissä on ' + p1 + ' euron vihko ja ' + p2 + ' euron kynä. Paljonko ne maksavat yhteensä? (Merkitse lauseke sulkeilla)',
        tot + ' €', [(p1 + p2 * qty) + ' €', (p1 * qty + p2) + ' €', (tot + p2) + ' €'],
        'Laskulauseke: (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' euroa.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'Näppärä laskutapa: ' + a + ' × 99 + ' + a + ' = (huomaa lopussa oleva ' + a + ' on sama kuin ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: 'Osittelulain piilotettu × 1 -termi' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, 'Laske: ' + a + ' ÷ ' + b + ' × ' + c + ' = (muista: kerto- ja jakolasku lasketaan vasemmalta oikealle!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'Samanarvoiset kerto- ja jakolaskut on laskettava vasemmalta oikealle: ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', ja kerrotaan sitten luvulla ' + c + ' saadaan ' + ans + ' (ei saa kertoa ensin ja jakaa sitten!).',
        { mode: 'fill', trap: 'Samanarvoisissa kerto- ja jakolaskuissa laskettu virheellisesti oikeanpuoleinen kertolasku ensin' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, 'Laske: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'Samanarvoiset yhteen- ja vähennyslaskut vasemmalta oikealle: ' + a + ' − ' + b + ' = ' + (a - b) + ', ja lisätään ' + c + ' saadaan ' + ans + ' (älä vahingossa muuta + ' + c + ' vähennettäväksi sulkeiden sisään!).',
        { mode: 'fill', trap: 'Virheellinen tulkinta: a - b + c lasketaan muodossa a - (b + c)' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, 'Missä seuraavista lausekkeista vasen ja oikea puoli EIVÄT ole yhtä suuret? (Muista: jakajaa ei voi jakaa osiin!)',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12, mutta 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50. Nämä eivät ole lainkaan yhtä suuret!',
        { mode: 'mc', trap: 'Osittelulain virheellinen soveltaminen jakajaan' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'Laske näppärästi peräkkäisen jakolaskun säännöllä: ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        'Kahdella luvulla jakaminen peräkkäin vastaa jakamista niiden tulolla: ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: 'Peräkkäisessä jaossa jakajat vähennetään tai lasketaan takaa alkaen' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'Leolla oli aluksi ' + tot + ' €, ja hän käytti kirjaan ' + spent + ' €. Loput rahat hän jakoi tasan ' + days + ' päivälle taskurahaksi. Mikä lauseke laskee päivittäisen taskurahan oikein?',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        'Ensin täytyy laskea jäljellä oleva raha (vähennyslasku sulkeisiin) ja jakaa sitten luvulla ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: 'Sulkeet puuttuvat yhdistetystä lausekkeesta (väärästä lausekkeesta 0 pistettä)' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(Sanallinen tehtävä, laskulausekkeessa on käytettävä sulkuja) ' + name + ' otti mukaan 200 € ja osti ' + q + ' rasiaa keksejä, joiden hinta on ' + p + ' € maksavat värikynät, ja jakoi loput rahat tasan kahdelle pikkusiskolle. Paljonko kumpikin sisko sai?',
        each + ' €', [rem + ' €', (paid - p * q / 2) + ' €', (each + 5) + ' €'],
        'Lauseke: (200 - ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' euroa.',
        { mode: 'word', trap: 'Sulkeet on lisättävä lausekkeeseen (muuten jakolasku lasketaan ennen vähennyslaskua)' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(Haastava päässälasku) Laske ilman mekaanista laskemista kertolaskun osittelulain avulla: ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        'Hajota luku ' + (2 * c) + ' × ' + halfB + ' kirjoitetaan muodossa ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + '; ja otetaan yhteiseksi tekijäksi ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: 'Kerrannaisen muuntaminen ja osittelulain käyttö' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Mikä seuraavista murtoluvuista on aito murtoluku?',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 1/' + d],
        'Aidon murtoluvun osoittaja on pienempi kuin nimittäjä (arvo < 1), joten vain ' + n + '/' + d + ' sopii.', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, 'Mikä seuraavista murtoluvuista on epäaito murtoluku?',
        n + '/' + d, [(d - 1) + '/' + d, '2 1/' + d, '1/' + d],
        'Epäaidon murtoluvun osoittaja on suurempi tai yhtä suuri kuin nimittäjä (arvo ≥ 1), joten ' + n + '/' + d + ' on epäaito murtoluku.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, 'Muunna sekaluku "' + w + ' ja ' + r + '/' + d + '" epäaidoksi murtoluvuksi:',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        'Osoittaja = kokonaisosa × nimittäjä + vanha osoittaja = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + ', nimittäjä pysyy samana, saadaan ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, 'Muunna epäaito murtoluku "' + num + '/' + d + '" sekaluvuksi:',
        w + ' ja ' + r + '/' + d, [(w - 1) + ' ja ' + (r + d) + '/' + d, r + ' ja ' + w + '/' + d, (w + 1) + ' ja ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + ', osamäärä on kokonaisosa ja jakojäännös on osoittaja, saadaan ' + w + ' ja ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, 'Muunna epäaito murtoluku "' + num + '/' + d + '" kokonaisluvuksi:',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (ei jakojäännöstä), eli tasan kokonaisluku ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, 'Kirjoita kokonaisluku "' + w + '" epäaitona murtolukuna, jonka nimittäjä on ' + d + ' :',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ', joten ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' ja ' + r + '/' + d + '" sisältää kuinka monta osaa 1/' + d + '?',
        cnt + ' kpl', [(w + r) + ' kpl', (w * d) + ' kpl', r + ' kpl'],
        'Muunna ensin epäaidoksi murtoluvuksi ' + cnt + '/' + d + ', joten siinä on yhteensä ' + cnt + ' kappaleesta murtolukua 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' ja ' + r + '/' + d + '" on yhtä suuri kuin mikä seuraavista lausekkeista?',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        'Sekaluku tarkoittaa kokonaisosaa plus aitoa murtolukuosaa, eli ' + w + ' + ' + r + '/' + d + ' (ei kertolasku!).', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, 'Epäaito murtoluku "' + num + '/' + d + '" on minkä kahden peräkkäisen kokonaisluvun välissä?',
        w + ' ja ' + (w + 1), [(w - 1) + ' ja ' + w, (w + 1) + ' ja ' + (w + 2), '0 ja 1'],
        num + '/' + d + ' = ' + w + ' ja ' + r + '/' + d + ', suurempi kuin ' + w + ' ja pienempi kuin ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, 'Vertaile suuruutta: "' + w + ' ja ' + r + '/' + d + '" ja "' + rightNum + '/' + d + '", kumpi on suurempi?',
        rightNum + '/' + d + ' on suurempi', [w + ' ja ' + r + '/' + d + ' on suurempi', 'Molemmat ovat yhtä suuret', 'Ei voida verrata'],
        w + ' ja ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, 'Muunna epäaito murtoluku "' + num + '/' + d + '" sekaluvuksi ja supista se:',
        w + ' 1/2', [w + ' ja ' + half + '/' + d, (w + 1) + ' 1/2', w + ' 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' ja ' + half + '/' + d + ', supistettuna saadaan ' + w + ' 1/2.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, 'Hajota luku ' + a + ' pizzaa jaetaan tasan ' + d + ' oppilaalle. Kuinka paljon jokainen saa? (Vastaa sekalukuna)',
        w + ' ja ' + r + '/' + d + ' kpl', [d + '/' + a + ' kpl', (w + 1) + ' kpl', w + ' ja ' + d + '/' + r + ' kpl'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' ja ' + r + '/' + d + ' kpl.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, 'Mikä on murtoluvun ” ' + d + '/' + d + '" kuuluu mihin murtolukutyyppiin?',
        'Epäaito murtoluku', ['Aito murtoluku', 'Sekaluku', 'Ei aito eikä epäaito murtoluku'],
        'Epäaidon murtoluvun määritelmä on "osoittaja on suurempi tai YHTÄ SUURI kuin nimittäjä" (arvo ≥ 1), joten ' + d + '/' + d + ' (= 1) on epäaito murtoluku!',
        { mode: 'mc', trap: 'Osoittajan ollessa yhtä suuri kuin nimittäjä luullaan aidoksi murtoluvuksi' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'Jos "a/' + d + '" on suurin aito murtoluku ja "b/' + d + '" on pienin epäaito murtoluku (a ja b ovat positiivisia kokonaislukuja), laske a + b:',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        'Suurimman aidon murtoluvun osoittaja a = ' + (d - 1) + '; pienimmän epäaidon murtoluvun osoittaja b = ' + d + ' (älä erehdy luulemaan, että se on ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: 'Pienimmän epäaidon murtoluvun osoittajaksi luullaan d + 1' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, 'Lainaa kokonaisluvusta ' + w + ' yksi ja kirjoita se murtolukumuodossa: ' + w + ' = ' + (w - 1) + ' □/' + d + ', mikä luku kuuluu ruutuun □?',
        String(d), [String(w), '1', String(d - 1)],
        'Lainattu 1 = ' + d + '/' + d + ', joten ' + w + ' = ' + (w - 1) + ' ja ' + d + '/' + d + '。',
        { mode: 'fill', trap: 'Kokonaisen lainaaminen murtoluvuksi (sama osoittaja ja nimittäjä)' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'Lainaaminen sekaluvussa: "' + w + ' ja ' + r + '/' + d + ' = ' + (w - 1) + ' □/' + d + '", mikä luku tulee ruutuun □?',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        'Kokonaisosasta lainataan 1 eli ' + d + '/' + d + ', ja siihen lisätään alkuperäinen ' + r + '/' + d + ' saadaan ' + newR + '/' + d + ' (ei lisätä 10!).',
        { mode: 'fill', trap: 'Sekaluvussa lainattaessa 1 luullaan lisättävän 10' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, 'Järjestä seuraavat neljä lukua PIENIMMÄSTÄ SUURIMPAAN: 2, 9/5, 1 3/5, 11/5 (kaikki oikein pisteen saamiseksi):',
        '1 3/5 < 9/5 < 2 < 11/5',
        ['9/5 < 1 3/5 < 2 < 11/5', '1 3/5 < 2 < 9/5 < 11/5', '11/5 < 2 < 9/5 < 1 3/5'],
        'Muunna kaikki samannimisiksi epäaidoiksi murtoluvuiksi: 1 3/5 = 8/5, 9/5, 2 = 10/5, 11/5. Pienimmästä suurimpaan järjestys on 1 3/5 < 9/5 < 2 < 11/5.',
        { mode: 'mc', trap: 'Sekamuotoisten murtolukujen vertailu ja järjestäminen' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, 'Muunna epästandardi sekaluku "' + w + ' ja ' + extra + '/' + d + '" tavalliseksi sekaluvuksi (murtolukuosan on oltava supistettu aito murtoluku):',
        trueW + ' ja ' + trueR + '/' + d,
        [w + ' ja ' + trueR + '/' + d, (trueW + 1) + ' ja ' + trueR + '/' + d, trueW + ' ja ' + extra + '/' + d],
        extra + '/' + d + ' = 1 ' + trueR + '/' + d + ', lisätään kokonaislukuun ' + w + ' saadaan ' + trueW + ' ja ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: 'Epäaidon murtolukuosan siirtäminen kokonaislukuun' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(Haastetehtävä) Epäaitoon murtolukuun "' + num + '/' + d + '" täytyy lisätä vähintään kuinka monta lukua "1/' + d + '", jotta siitä tulee pienin mahdollinen kokonaisluku? Mikä tuo kokonaisluku on?',
        'Lisätään ' + need + ' kpl, jolloin saadaan kokonaisluku ' + nextW,
        ['Lisätään ' + r + ' kpl, jolloin saadaan kokonaisluku ' + nextW, 'Lisätään ' + need + ' kpl, jolloin saadaan kokonaisluku ' + w, 'Lisätään ' + (need + d) + ' kpl, jolloin saadaan kokonaisluku ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' ja ' + r + '/' + d + ', seuraavaan kokonaislukuun ' + nextW + ' puuttuu vielä ' + need + '/' + d + ', eli ' + need + ' kappaleesta murtolukua 1/' + d + '。',
        { mode: 'mc', trap: 'Täydentäminen seuraavaan kokonaislukuun' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(Sanallinen tehtävä) Laitetaan ' + kg + ' kg riisiä jaetaan tasan ' + bags + ' pussiin. Kuinka monta kilogrammaa yksi pussi painaa? (Vastaa supistettuna sekalukuna)',
        ans + ' kg', [H.frac(bags, kg) + ' kg', Math.floor(kg / bags) + ' kg', (Math.floor(kg / bags) + 1) + ' kg'],
        'Lauseke: ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' kg (muista supistaa!).',
        { mode: 'word', trap: 'Jakolaskun muuntaminen sekaluvuksi ja supistaminen' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, 'Kuvan suorakulmio on jaettu yhtä suuriin osiin. Kuinka suuri osa koko kuviosta on väritetty? (Supista vastaus)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        'Koko kuvio on jaettu ' + pack[0] + ' osaan, väritettyjä on ' + pack[1] + ' osaa, eli ' + pack[1] + '/' + pack[0] + ', supistettuna se on ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Täydennä lavennus: ' + n + '/' + d + ' = □/' + (d * k) + ', mikä luku kuuluu ruutuun □?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        'Nimittäjä ' + d + ' kerrotaan luvulla ' + k + ' luvuksi ' + (d * k) + ', myös osoittaja kerrotaan luvulla ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, 'Täydennä lavennus: ' + n + '/' + d + ' = ' + (n * k) + '/□, mikä luku tulee ruutuun □?',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        'Osoittaja on kerrottu luvulla ' + k + ', joten myös nimittäjä kerrotaan luvulla ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, 'Supista murtoluku "' + nn + '/' + dd + '" supistettuun muotoon:',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        'Osoittaja ja nimittäjä jaetaan suurimmalla yhteisellä tekijällä ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, 'Mikä seuraavista murtoluvuista on jo supistetussa muodossa?',
        base, ['6/9', '8/12', '10/15'],
        base + ' — osoittajan ja nimittäjän ainoa yhteinen tekijä on 1, joten sitä ei voi enää supistaa; muut kolme voidaan supistaa.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, 'Mikä seuraavista murtoluvuista on yhtä suuri kuin "' + base[0] + '/' + base[1] + '"?',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        'Osoittaja ja nimittäjä kerrotaan samalla luvulla ' + k + ' saadaan ' + eq + ' (älä koskaan lisää osoittajaan ja nimittäjään samaa lukua!).', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, 'Täydennä yhtä suuret murtoluvut: ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + ', mikä luku tulee ruutuun □?',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        ': siinä on ' + n + '/' + d + ' lavennetaan luvulla ' + k2 + ' kertaa: ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 on suurempi', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', '7/10 on suurempi', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 on suurempi', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', '4/5 on suurempi', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, 'Vertaa laventamalla: ” ' + pack[0] + '” ja ” ' + pack[1] + '", kumpi on suurempi?',
        pack[2], [pack[2] === pack[0] + ' on suurempi' ? pack[1] + ' on suurempi' : pack[0] + ' on suurempi', 'Molemmat ovat yhtä suuret', 'Ei voida verrata'],
        'Vertaa tekemällä samannimisiksi: ' + pack[3] + ', joten ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, 'Muunna sekaluku "' + w + ' ja ' + (base[0] * k) + '/' + (base[1] * k) + '" supistettuun muotoon:',
        w + ' ja ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' ja ' + base[0] + '/' + base[1], w + ' ja ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' ja ' + base[0] + '/' + base[1]],
        'Supistettaessa jaetaan vain murtolukuosan osoittaja ja nimittäjä luvulla ' + k + ', kokonaisosa ' + w + ' pysyy samana, jolloin saadaan ' + w + ' ja ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, 'Kirjoita luku ” ' + (base[0] * k) + '/' + (base[1] * k) + '” supistettuun muotoon:',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        'Osoittajan ja nimittäjän suurin yhteinen tekijä on ' + k + ', jaetaan molemmat luvulla ' + k + ' saadaan ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, 'Luokalla 4A on yhteensä ' + tot + ' oppilasta, joista ' + part + ' käyttää silmälaseja. Kuinka suuri osa luokasta käyttää silmälaseja? (Supistettuun muotoon)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' supistettuna on ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, 'Aidon murtoluvun ”2/3” osoittajaan ja nimittäjään LISÄTÄÄN MOLEMPIIN 2, jolloin saadaan ”4/5”. Miten murtoluvun arvo muuttuu?',
        'Suurenee', ['Ei muutu', 'Pienenee', 'Kaksinkertaistuu'],
        'Laventamisessa molemmat vain KERROTAAN, ei lisätä! 2/3 = 10/15 ja 4/5 = 12/15, joten positiivisen luvun lisääminen suurentaa aitoa murtolukua.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, 'Jos murtoluvun ” ' + n + '/' + d + '” osoittajaan lisätään ' + addN + ', kuinka paljon nimittäjään täytyy LISÄTÄ, jotta murtoluvun arvo pysyy samana?',
        String(addD), [String(addN), String(d * k), String(k)],
        'Osoittaja luvusta ' + n + ' luvuksi ' + (n + addN) + ' (on ' + k + ' kertaa suurempi), joten myös nimittäjä täytyy kertoa luvulla ' + k + ' luvuksi ' + (d * k) + ', eli lisätään ' + (d * k) + ' − ' + d + ' = ' + addD + ' (älä lisää molempiin ' + addN + '!)。',
        { mode: 'fill', trap: 'Osoittajaan lisäyksestä nimittäjän lisäykseen (kertoimen kautta)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 minuuttia', '1 tunti', '3/4', '45/60', '9/20', '4/5'],
        ['40 minuuttia', '1 tunti', '2/3', '4/10', '2/5', '3/5'],
        ['25 cm', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 ml', '1 l', '3/5', '3/50', '6/10', '2/3'],
        ['750 g', '1 kg', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + '” on kuinka suuri osa määrästä ” ' + pack[1] + '”? (Supistettava supistettuun muotoon)',
        pack[2], [pack[3], pack[4], pack[5]],
        'Muunna ensin samaan yksikköön ja supista: ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: 'Yksikkömuunnos ja murtoluvun supistaminen' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, 'Mikä seuraavista murtoluvuista on lukujen ” ' + pack[0] + '” ja ” ' + pack[1] + '” välissä?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Laventamalla molemmat päät samannimisiksi nähdään heti, että välissä oleva murtoluku on ' + pack[2] + '。',
        { mode: 'mc', trap: 'Laventaminen kahden murtoluvun välisen luvun löytämiseksi' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, 'Järjestä murtoluvut ”2/3, 5/8, 7/12” SUURIMMASTA PIENIMPÄÄN (pisteet vain täysin oikeasta):',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        'Lavennetaan nimittäjään 24: 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24, joten 2/3 > 5/8 > 7/12.',
        { mode: 'mc', trap: 'Kolmen erinimisen murtoluvun järjestäminen (laventaminen)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, 'Katso kuvaa. Kuinka suuren osan kuviosta muodostaa TYHJÄ (värittämätön) osa? (Supista supistettuun muotoon; huomaa, että kysytään tyhjää osaa!)',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        'Tyhjiä osia on ' + (pack[0] - pack[1]) + ' osaa, mikä on koko kuviosta ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' (älä vastaa vahingossa väritettyä osaa ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: 'Käänteinen kysymys tyhjästä värittämättömästä osasta' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 2/3'], [7, 4, '1 3/4'], [9, 4, '2 1/4'], [11, 5, '2 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, 'Muunna epäaito murtoluku "' + (base[0] * k) + '/' + (base[1] * k) + '” supistettuun muotoon ja muunnettuna sekaluvuksi:',
        base[2], [base[0] + '/' + base[1], '1 1/' + base[1], '3 1/' + base[1]],
        'Jaa ensin molemmat luvulla ' + k + ' saadaan ' + base[0] + '/' + base[1] + ', ja muunna sitten sekaluvuksi: ' + base[2] + '。',
        { mode: 'fill', trap: 'Epämurtoluvun muuntaminen sekaluvuksi tai supistaminen unohtui' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(Pohdintatehtävä) Kun murtoluku supistetaan supistettuun muotoon, saadaan ” ' + base[0] + '/' + base[1] + '”, ja sen alkuperäisen osoittajan ja nimittäjän summa on ' + sum + '. Mikä oli alkuperäinen murtoluku?',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        'Supistetun murtoluvun osoittajan ja nimittäjän summa on ' + (base[0] + base[1]) + '; lavennuskerroin = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + '; alkuperäinen murtoluku = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: 'Alkuperäisen murtoluvun palauttaminen summan ja suhteen avulla' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Sanallinen tehtävä lausekkeella) Jokaisella on yksi samankokoinen pizza. ' + p[0] + ' söi 3/4 pizzaa, ' + p[1] + ' söi 9/12 pizzaa ja Onni söi 5/6 pizzaa. Kuka söi eniten? Ketkä kaksi söivät yhtä paljon?',
        'Onni söi eniten; ' + p[0] + ' ja ' + p[1] + ' söivät yhtä paljon',
        [p[1] + ' söi eniten; ' + p[0] + ' ja Onni söivät yhtä paljon', p[0] + ' söi eniten; kaikki kolme söivät eri määrän', 'Kaikki kolme söivät yhtä paljon'],
        'Lavennetaan nimittäjään 12: 3/4 = 9/12 (joten ' + p[0] + ' ja ' + p[1] + ' söivät yhtä paljon), ja 5/6 = 10/12 on suurin, joten Onni söi eniten!',
        { mode: 'mc', trap: 'Yhtäsuurten murtolukujen tunnistaminen ja kolmen luvun vertailu' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, 'Laske: ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (supistettuun muotoon)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        'Samannimisten murtolukujen yhteenlaskussa nimittäjä pysyy samana ja osoittajat lasketaan yhteen: (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, 'Laske: ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (supistettuun muotoon)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, 'Laske: 1 - ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1 ' + n + '/' + d, H.frac(d - n + 1, d)],
        'Muunna 1 muotoon ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, 'Laske: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (vastaa supistettuna sekalukuna)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        'Osoittajien summa on ' + (a + b) + '/' + d + ', mikä on supistettuna sekalukuna ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Laske: ' + w1 + ' ja ' + a + '/' + d + ' + ' + w2 + ' ja ' + b + '/' + d + ' = (supistettuun muotoon)',
        ans, [(w1 + w2) + ' ja ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        'Kokonaisluvut yhteen ja murtoluvut yhteen: (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Laske: ' + w1 + ' ja ' + a + '/' + d + ' + ' + w2 + ' ja ' + b + '/' + d + ' = (vastaa supistettuna sekalukuna)',
        ans, [(w1 + w2) + ' ja ' + (a + b) + '/' + d, (w1 + w2) + ' ja ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        'kokonaisosaksi saadaan ' + (w1 + w2) + ', murtolukuosaksi saadaan ' + (a + b) + '/' + d + ' (yli menevä kokonainen siirretään!), yhdistetään ja supistetaan: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, 'Laske: ' + w1 + ' ja ' + a + '/' + d + ' − ' + w2 + ' ja ' + b + '/' + d + ' = (supistettuun muotoon)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        'Kokonaisosien erotus on ' + (w1 - w2) + ', osoittajien erotus on ' + (a - b) + '/' + d + ', ja supistettuna saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' ja ' + (d - r) + '/' + d;
      return H.mkQ(1, 'Laske: ' + w1 + ' − ' + w2 + ' ja ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' ja ' + r + '/' + d, (w1 - w2) + ' ja ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' ja ' + r + '/' + d],
        'Hajota luku ' + w1 + ' jaetaan osiin ' + (w1 - 1) + ' ja ' + d + '/' + d + ', ja vähennä sitten ' + w2 + ' ja ' + r + '/' + d + ' = ' + ans + ' (älä unohda lainata 1:tä!).', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, 'Laske: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (vastaa supistettuna sekalukuna)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, 'Laske: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (supistettuun muotoon)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        'Laske vasemmalta oikealle: (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Punainen naru on ' + w1 + ' ja ' + a + '/' + d + ' m ja sinisen narun pituus on ' + w2 + ' ja ' + b + '/' + d + ' m. Kuinka pitkiä narut ovat yhteensä metreinä? (Supistettuun muotoon)',
        ans + ' m', [(w1 + w2) + ' 6/8 m', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' m', (w1 + w2 + 1) + ' m'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' 6/8 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'Pullossa on ' + w + ' ja ' + r + '/' + d + ' l appelsiinimehua. Kun siitä juodaan ' + drink + '/' + d + ' l, kuinka monta litraa appelsiinimehua jää jäljelle?',
        w + ' ja ' + (r - drink) + '/' + d + ' L', [(w - 1) + ' ja ' + (r - drink) + '/' + d + ' L', w + ' ja ' + (r + drink) + '/' + d + ' L', (r - drink) + '/' + d + ' L'],
        w + ' ja ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' ja ' + (r - drink) + '/' + d + ' L.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, 'Laske: ' + w1 + ' ja ' + a + '/' + d + ' − ' + w2 + ' ja ' + b + '/' + d + ' = (varo, jos osoittaja ei riitä vähennykseen – täytyy lainata kokonaisesta!)',
        ans, [(w1 - w2) + ' ja ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        'Osoittaja ' + a + ' ＜ ' + b + ', täytyy lainata 1 kokonaisesta: ' + w1 + ' ja ' + a + '/' + d + ' = ' + (w1 - 1) + ' ja ' + (a + d) + '/' + d + ', vähennetään ' + w2 + ' ja ' + b + '/' + d + ' saadaan ' + ans + ' (älä vähennä väärinpäin ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: 'Virheellinen osoittajien vähennys väärinpäin sekaluvun lainauksessa' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Laske: ' + wTot + ' − (' + wSub + ' ja ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'Laske ensin sulkeiden sisältö = ' + wSub + ' ja ' + (b + c) + '/' + d + ', ja vähennä sitten luvusta ' + wTot + ' lainaamalla, jolloin saadaan ' + ans + '。',
        { mode: 'fill', trap: 'Etumerkkiä ei vaihdettu sulkeiden edessä olevan miinusmerkin takia' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, 'Laske: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (huomaa, ettet voi laskea ensin ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'Samanarvoiset yhteen- ja vähennyslaskut vasemmalta oikealle: ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ', ja lisätään ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Saman laskujärjestyksen virhe: oikeanpuoleinen yhteenlasku laskettiin ensin' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ' n reppu painaa ' + w1 + ' ja ' + a + '/' + d + ' kg, mikä on verrattuna ' + p[1] + ' n reppuun 1 ' + b + '/' + d + ' kg PAINAVAMPI. ' + p[1] + ' n reppu – kuinka monta kilogrammaa se painaa? (Supistettuun muotoon)',
        ans + ' kg', [H.mixedFrac(w1 * d + a + d + b, d) + ' kg', H.mixedFrac(diffN + d, d) + ' kg', (w1 - 1) + ' 1/4 kg'],
        p[0] + ' on painavampi, joten ' + p[1] + ' on kevyempi; käytä vähennyslaskua: ' + w1 + ' ja ' + a + '/' + d + ' - 1 ' + b + '/' + d + ' = ' + ans + ' kg (älä käytä yhteenlaskua sanan PAINAVAMPI takia!).',
        { mode: 'fill', trap: 'Käänteinen vertailu: painavampi johtaa lainaavaan vähennyslaskuun' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, 'Naru, jonka pituus on ' + orig + ' m pituisesta nauhasta leikataan ensin ' + u1 + '/' + d + ' m ja sitten vielä ' + u2 + '/' + d + ' m. Kuinka monta metriä jää jäljelle? (Supistettuun muotoon)',
        ans + ' m', [H.mixedFrac(orig * d - u1, d) + ' m', H.mixedFrac(remN + d, d) + ' m', (orig - 1) + ' 2/3 m'],
        'Yhteensä leikattiin 10/6 = 1 2/3 m; jäljelle jää ' + orig + ' - 1 2/3 = ' + ans + ' m.',
        { mode: 'fill', trap: 'Kahden murtoluvun peräkkäinen vähennys, lainaus ja supistaminen' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Näppärä laskutapa: ' + w1 + ' ja ' + a + '/' + d + ' − ' + w2 + ' ja ' + b + '/' + d + ' + ' + w3 + ' ja ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        'Järjestä etumerkkeineen ensin kokonaisluvuksi: (' + w1 + ' 2/7 + ' + w3 + ' 5/7) - ' + w2 + ' 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' 4/7 = ' + ans + '。',
        { mode: 'fill', trap: 'Termien vaihto kokonaiseksi ja lainaava vähennyslasku' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(Sanallinen tehtävä lausekkeella) Tyhjän ämpärin vetoisuus on ' + cap + ' l. Äiti kaataa siihen ensin ' + w1 + ' ja ' + a + '/' + d + ' l vettä ja sitten vielä ' + w2 + ' ja ' + b + '/' + d + ' l vettä. Kuinka monta litraa vettä täytyy vielä kaataa, jotta ämpäri täyttyy piripintaan? (Käytä lausekkeessa sulkeita ja supista supistettuun muotoon)',
        ans + ' L', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' L', H.mixedFrac(remN + d, d) + ' L', H.mixedFrac(remN + 2, d) + ' L'],
        'Lauseke: ' + cap + ' − (' + w1 + ' ja ' + a + '/' + d + ' + ' + w2 + ' ja ' + b + '/' + d + ') = ' + cap + ' - 4 3/5 = ' + ans + ' L.',
        { mode: 'word', trap: 'Sulkeissa yhteenlasku, lainaava vähennys ja supistaminen' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(Sanallinen tehtävä lausekkeella) Kaksi narua, joiden pituudet ovat ' + w1 + ' ja ' + a + '/' + d + ' m ja ' + w2 + ' ja ' + b + '/' + d + ' m, solmitaan yhteen. Solmuun kuluu ' + knot + '/' + d + ' m narua. Mikä on solmitun narun kokonaispituus metreinä? (Supistettuun muotoon)',
        ans + ' m', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' m', H.mixedFrac(totN - knot, d) + ' m', H.mixedFrac(totN + d, d) + ' m'],
        'Lauseke: ' + w1 + ' ja ' + a + '/' + d + ' + ' + w2 + ' ja ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' m (muista vähentää solmuun kulunut pituus!).',
        { mode: 'word', trap: 'Solmussa kuluneen pituuden vähentäminen yhdistettäessä' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['nolla', 'Ma', 'Ti', 'Ke', 'To', 'Pe', 'La', 'seitsemän', '八', 'yhdeksän'];
      var wRead = w >= 10 ? ('Kymmenet ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' piste ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' piste ' + ch[d1] + ' Kymmenet ' + ch[d2];
      return H.mkQ(1, 'Desimaaliluku "' + w + '.' + d1 + d2 + '” oikea lukutapa?',
        ans, [bad1, wRead + ' piste nolla ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' piste ' + wRead],
        'Desimaalipisteen jälkeiset numerot luetaan yksitellen (ei kymmenlukuina): luetaan "' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, 'Desimaaliluvussa "' + a + '.' + b + c + '", mikä numero on kymmenesosien paikalla?',
        String(b), [String(c), String(a), '0'],
        'Ensimmäinen paikka desimaalipisteen oikealla puolella on kymmenesosat, joten numero on ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, 'Desimaaliluvussa "' + a + '.' + b + c + '” numero ” ' + c + '" arvo on?',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' on sadasosien paikalla (2. numero desimaalipisteen jälkeen), mikä tarkoittaa ' + c + ' kpl 0.01, eli 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, ': siinä on ' + t + ' kymmentä, ' + u + ' ykköstä, ' + d1 + ' kpl 0.1 ja ' + d2 + ' kpl 0.01 — mikä luku näistä muodostuu?',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        'Kirjoita paikka-arvojen mukaan kohdistaen: ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Mikä seuraavista desimaaliluvuista on yhtä suuri kuin "' + w + '.' + d1 + '"?',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        'Nollan lisääminen desimaaliluvun loppuun tai poistaminen lopusta ei muuta luvun arvoa (' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0), mutta nollan lisääminen keskelle muuttaa arvoa!', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Kirjoita desimaaliluku "' + w + '.' + d1 + ' 00" yksinkertaisimmassa muodossaan:',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        'Poistetaan ylimääräiset nollat lopusta, saadaan ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, 'Kirjoita desimaaliluku "' + pack[0] + '" supistetuksi murtoluvuksi:',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' kirjoitettuna murtolukuna ja supistettuna on ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, 'Kirjoita luku ” ' + dollars + ' dollaria ' + cents + ' snt" euroina desimaalilukuna (kahdella desimaalilla):',
        ans + ' €', [dollars + '.' + cents + ' €', (dollars + cents / 10).toFixed(2) + ' €', (dollars * 10 + cents / 10).toFixed(2) + ' €'],
        '1 € = 100 snt, ' + cents + ' snt = ' + (cents / 100).toFixed(2) + ' €, joten yhteensä ' + ans + ' euroa.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, 'Kirjoita luku ” ' + m + ' m ' + cm + ' cm" metreinä desimaalilukuna:',
        ans + ' m', [H.fmt(m + cm / 10, 2) + ' m', (m * 100 + cm) + ' m', H.fmt(m + cm / 1000, 3) + ' m'],
        '1 m = 100 cm, ' + cm + ' cm = ' + (cm / 100) + ' m, yhteensä ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, 'Vertaa lukuja ” ' + x + '" ja "' + y + '", kumpi desimaaliluku on suurempi?',
        x + ' on suurempi', [y + ' on suurempi', 'Molemmat ovat yhtä suuria', 'Ei voida verrata'],
        'Vertaa ensin kymmenesosia: ' + x + ' = ' + x + ' 0, kymmenesosa ' + a + ' ＞ ' + b + ', joten ' + x + ' on suurempi (älä luule, että enemmän numeroita tarkoittaa suurempaa!).', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, 'Desimaaliluku "' + w + '.' + d1 + d2 + '" koostuu yhteensä kuinka monesta 0.01:stä?',
        cnt + ' kpl', [d2 + ' kpl', (d1 * 10 + d2) + ' kpl', (cnt * 10) + ' kpl'],
        '1 = 100 × 0.01 ja 0.1 = 10 × 0.01, joten yhteensä ' + cnt + ' kpl 0.01.', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'Luku muodostuu ' + w + ' ykköstä ja ' + c + ' kpl 0.01 — mikä desimaaliluku niistä muodostuu?',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        'Jos kymmenesosissa ei ole numeroa, paikalle on merkittävä 0: ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, 'Missä seuraavista desimaaliluvuista arvo muuttuu, jos kaikki "0"-numerot poistetaan?',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' luvun 0 on kymmenesosissa (keskellä), ja sen poistaminen muuttaa luvuksi ' + w + '.' + d + ', joten arvo suurenee! Muissa kolmessa vaihtoehdossa nollat ovat lopussa.',
        { mode: 'mc', trap: 'Keskellä olevaa nollaa ei saa poistaa, vain lopussa olevat' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, 'Kirjoita luku ” ' + c + ', ' + a + ', ' + d + ', ' + b + '” [pienimmästä suurimpaan] (pisteet vain täysin oikeasta järjestyksestä):',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        'Hajota luku ' + c + ' merkitään nollan avulla muodossa ' + c + ' 0, ja numeroittain vertaamalla saadaan ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: 'Yksidesimaalisen luvun luuleminen pienemmäksi kuin kaksidesimaalinen' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, '100 m pikajuoksun finaalissa ' + p[0] + ' juoksi ' + t2 + ' s, ' + p[1] + ' juoksi ' + t1 + ' s, ' + p[2] + ' juoksi ' + t3 + ' s. Kuka voitti?',
        p[1], [p[0], p[2], p[0] + ' ja ' + p[1] + ' Jaettu voitto'],
        'Juoksussa pienempi aika on nopeampi! 13.85 < 13.90 < 14.02, joten ' + p[1] + ' on voittaja (älä valitse suurinta lukua!).',
        { mode: 'mc', trap: 'Juoksussa pienempi aika on nopeampi' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, 'Kuinka monta kaksidesimaalista lukua on lukujen 0.5 ja 0.6 välissä (ei sisällä lukuja 0.5 ja 0.6)?',
        '9 lukua', ['0', '10 lukua', 'Äärettömän monta'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59 — tasan 9 kaksidesimaalista lukua (jos desimaalien määrää ei rajata, niitä on äärettömän monta).',
        { mode: 'mc', trap: 'Kaksidesimaalisten lukujen määrä (9 kpl, älä vastaa 0 tai 10)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, 'Kirjoita luku ” ' + m + ' m ' + cm + ' cm" metreinä desimaalilukuna — mikä on oikea vastaus?',
        m + '.0' + cm + ' m', [m + '.' + cm + ' m', m + '.' + cm + ' 0 m', '0.' + m + cm + ' m'],
        cm + ' cm = ' + cm + '/100 m = 0.0 ' + cm + ' m, kymmenesosien paikalle tulee 0, saadaan ' + m + '.0' + cm + ' m (' + m + '.' + cm + ' m on ' + m + ' m ' + (cm * 10) + ' cm!).',
        { mode: 'mc', trap: 'Unohdettiin nolla kymmenesosiin muutettaessa yksinumeroinen cm-määrä metreiksi' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, 'Desimaaliluvussa "' + d + '.0' + d + '", kuinka monta kertaa suurempi ykkösten "' + d + '" on kuin sadasosien "' + d + '"?',
        '100-kertainen', ['10-kertainen', '1000-kertainen', '1-kertainen'],
        'Ykkösten paikalla se tarkoittaa ' + d + ' ja sadasosien paikalla 0.0 ' + d + ', väliä on kaksi paikkaa (10 × 10), joten se on 100-kertainen!',
        { mode: 'mc', trap: 'Kaksi paikkaa väliä on 100-kertainen, ei 10-kertainen' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(Pohdintatehtävä) Muodosta numerokorteilla 0, 3, 5, 8 ja desimaalipisteellä (käyttäen jokaista kerran) pienin lukua 3 suurempi kaksidesimaalinen luku. Mikä luku tämä on?',
        '30.58', ['3.058', '35.08', '3.58'],
        'Luvun täytyy olla kaksidesimaalinen (tasan kaksi numeroa pisteen jälkeen) ja käyttää kaikki neljä korttia, joten kokonaisosassa on kaksi numeroa. Jotta luku on > 3 ja mahdollisimman pieni, kokonaisosaksi valitaan pienin kaksinumeroinen luku 30 ja desimaaliosaksi 58, jolloin saadaan 30.58 (3.058 on kolmidesimaalinen, joten se ei kelpaa!).',
        { mode: 'mc', trap: 'Kaksidesimaalinen luku käyttäen kaikki 4 korttia' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(Sanallinen tehtävä) Vauhdittomassa pituushypyssä ' + p[0] + ' hyppäsi 1.65 m, ' + p[1] + ' hyppäsi 1.7 m, ' + p[2] + ' hyppäsi 1 m 68 cm. Laita kilpailijat järjestykseen pisimmästä lyhimpään 1., 2. ja 3. sijaan (pisteet vain täysin oikeasta):',
        p[1] + ' (1.), ' + p[2] + ' (2.), ' + p[0] + ' (3.)',
        [p[2] + ' (1.), ' + p[0] + ' (2.), ' + p[1] + ' (3.)', p[0] + ' (1.), ' + p[2] + ' (2.), ' + p[1] + ' (3.)', p[1] + ' (1.), ' + p[0] + ' (2.), ' + p[2] + ' (3.)'],
        'Muunnetaan kaikki metreiksi: ' + p[1] + ' 1.70 m > ' + p[2] + ' 1.68 m > ' + p[0] + ' 1.65 m (pidempi hyppy tuo paremman sijoituksen!).',
        { mode: 'mc', trap: 'Yksiköiden muuntaminen ja desimaalien vertailu nollan avulla' });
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
      return H.mkQ(1, 'Laske: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        'Laske yhteen desimaalipisteet kohdakkain: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Laske: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Laske yhteen desimaalipisteet kohdakkain; lopun nollat voi poistaa, saadaan ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, 'Laske: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        'Kohdista desimaalipisteet; jos kymmenesosista ei voi vähentää, lainaa 1 ykkösistä: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, 'Laske: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        'Vähennä lainaten desimaalipisteet kohdakkain, saadaan ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' = (Muista kohdistaa desimaalipisteet, ei viimeisiä numeroita!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Hajota luku ' + a + ' kirjoitetaan muodossa ' + a.toFixed(2) + ' ja lasketaan yhteen desimaalipisteet kohdakkain: ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Kokonaisluvun desimaalipiste on ykkösten oikealla puolella (' + a + '.00), kohdista ja laske yhteen: ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' osti ' + p1.toFixed(1) + ' euron ' + i1 + ' ja ' + p2.toFixed(1) + ' euron ' + i2 + '). Kuinka monta dollaria ne maksavat yhteensä?',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' euroa.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' Korkeus ' + h1.toFixed(2) + ' m, ' + p[1] + ' Korkeus ' + h2.toFixed(2) + ' m. ' + p[0] + ' on pidempi kuin ' + p[1] + ' — kuinka monta metriä?',
        H.fmt(diff, 2) + ' m', [H.fmt(H.rd(h1 + h2, 2), 2) + ' m', H.fmt(H.rd(diff + 0.1, 2), 2) + ' m', H.fmt(H.rd(diff + 0.02, 2), 2) + ' m'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' m.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'Näppärä laskutapa: ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Yhdistä ensin ' + a + ' + ' + c + ' kymmeneksi ja lisää sitten ' + b + ' saadaan ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Laske: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = (poista lopun ylimääräiset nollat)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + ', ja kun lopun nollat poistetaan, saadaan ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'Näppärä laskutapa: ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        'Kahden luvun vähentäminen peräkkäin = niiden summan vähentäminen: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, 'Mikä seuraavista kokonaisluvuista on lähimpänä lauseketta "' + a + ' + ' + b + '" tulosta?',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + ', summa on noin ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Laske: ' + a + ' − ' + b.toFixed(2) + ' = (Muista lisätä .00 ja lainata peräkkäin!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Luku ' + a + ' on kirjoitettava muodossa ' + a + '.00 ennen vähentämistä: ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (Yleisin virhe: kopioida desimaaliosa sellaisenaan lainaamatta!).',
        { mode: 'fill', trap: 'Kokonaisluvusta vähennettäessä unohdettiin lisätä .00 ja lainata' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Laske: ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' = (Muista lisätä ensin 0 vähenevän sadasosiin!)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Hajota luku ' + a.toFixed(1) + ' kirjoitetaan muodossa ' + a.toFixed(2) + ' ja vähennetään lainaten: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Vähennyslaskussa unohdettiin lisätä 0 sadasosien paikalle' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' Pöydällä on ' + a.toFixed(1) + ' euroa, verrattuna ' + p[1] + ' verrattuna "vähemmän": ' + diff.toFixed(2) + ' euroa. ' + p[1] + ' — paljonko hänellä on euroja?',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ' on pidempi kuin ' + p[1] + ' vähemmän, eli ' + p[1] + ' – enemmän, käytä yhteenlaskua: ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' € (huomaa sana "vähemmän" — älä vähennä väärin!).',
        { mode: 'fill', trap: 'Käänteinen vertailu: "vähemmän" vaatii yhteenlaskun' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, 'Mehupullossa oli aluksi ' + L + ' L mehua, ja äiti kaatoi siihen lisää ' + ml + ' mL. Kuinka monta litraa (L) mehua pullossa on nyt?',
        H.fmt(ans, 2) + ' L', [H.fmt(H.rd(L + ml, 2), 2) + ' L', H.fmt(H.rd(L + ml / 100, 2), 2) + ' L', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' L'],
        'Muunna ensin samaan yksikköön: ' + ml + ' mL = ' + (ml / 1000) + ' L; yhteensä ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' L.',
        { mode: 'fill', trap: 'Litrat ja millilitrat laskettiin suoraan yhteen muuntamatta yksiköitä' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, 'Laske: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Laske ensin sulkeet: ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + '; sitten lasketaan ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Sulkeiden poistossa ei vaihdettu merkkiä ja lainaus kokonaisluvusta unohtui' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'Kun Sofia laski laskua ” ' + a + ' + ' + b + '", kun hän vahingossa katsoi luvun ' + b + ' desimaalipiste jäi huomaamatta ja siirtyi yhden paikan oikealle, joten luvuksi otettiin ' + (b * 10).toFixed(1) + ' yhteenlaskussa. Kuinka paljon suurempi hänen väärä vastauksensa oli kuin oikea vastaus?',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'Väärä vastaus = ' + wrong + ', oikea vastaus = ' + right + '; suurempi määrällä ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: 'Virheellinen desimaalipisteen paikka ja erotuksen laskeminen' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Sanallinen tehtävä, kirjoita laskulauseke) ' + name + ' osti kirjakaupasta ' + p1.toFixed(1) + ' euron satukirjan ja ' + p2.toFixed(1) + ' euron penaalin ja käytti kassalla 10 € lahjakortin (loppusummasta vähennetään 10 €). Hän maksoi 100 € setelillä. Kuinka paljon hänen tulee saada takaisin (€)? (Käytä lausekkeessa sulkeita)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        'Lauseke: 100 - (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' euroa.',
        { mode: 'word', trap: 'Lahjakortin vähennys ja vaihtoraha sulkeiden avulla' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(Lauseketehtävä) Maapähkinäöljyastia painaa öljyn kanssa ' + full.toFixed(2) + ' kg. Kun puolet öljystä on käytetty, astia ja jäljellä oleva öljy painavat yhdessä ' + half.toFixed(2) + ' kg. Kuinka monta kilogrammaa maapähkinäöljyä astiassa oli alun perin? Kuinka paljon tyhjä astia painaa?',
        'Maapähkinäöljy ' + H.fmt(oil, 1) + ' kg, tyhjä astia ' + empty.toFixed(2) + ' kg',
        ['Maapähkinäöljy ' + H.fmt(oil / 2, 1) + ' kg, tyhjä astia ' + empty.toFixed(2) + ' kg',
         'Maapähkinäöljy ' + H.fmt(oil, 1) + ' kg, tyhjä astia ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' kg',
         'Maapähkinäöljy ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' kg, tyhjä astia ' + empty.toFixed(2) + ' kg'],
        'Puolet öljystä painaa = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' kg; koko öljymäärä = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' kg; tyhjä astia = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' kg PAINAVAMPI.',
        { mode: 'word', trap: 'Astian paino ei puolitu öljyn mukana' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, 'Katso kuvaa ja laske tämän suorakulmion piiri:',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        'Suorakulmion piiri = (pituus + leveys) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, 'Katso kuvaa ja laske tämän neliön piiri:',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        'Neliön piiri = sivu × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Neliönmuotoisen nenäliinan piiri on ' + p + ' senttimetriä. Kuinka monta senttimetriä pitkä sen sivu on?',
        s + ' senttimetriä', [(p / 2) + ' senttimetriä', (p - 4) + ' senttimetriä', (s * s) + ' senttimetriä'],
        'Neliön sivu = piiri ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' senttimetriä.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, 'Suorakulmaisen taulukehyksen piiri on ' + p + ' cm ja pituus on ' + L + ' cm. Kuinka monta cm sen leveys on?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'Pituus + leveys = ' + p + ' ÷ 2 = ' + (L + W) + ' cm; leveys = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (muista jakaa luvulla 2!).', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, 'Katso kuvan L-kirjaimen muotoista monikulmiota (kaikki kulmat ovat suoria kulmia) ja laske sen piiri siirtämällä sivuja:',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'Kun sisennyksen vaaka- ja pystysuorat lyhyet sivut siirretään ulospäin, muodostuu suorakulmio, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm! Piiri = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, 'Suorakulmaisen koripallokentän pituus on ' + L + ' metriä ja leveys ' + W + ' metriä. Leo juoksi kentän ympäri ' + laps + ' kierrosta. Kuinka monta metriä hän juoksi yhteensä?',
        tot + ' m', [p + ' m', ((L + W) * laps) + ' m', (L * W * laps) + ' m'],
        '1 kierroksen piiri = (' + L + ' + ' + W + ') × 2 = ' + p + ' m; ' + laps + ' kierrosta = ' + p + ' × ' + laps + ' = ' + tot + ' m.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, 'Suorakulmion leveys on ' + W + ' senttimetriä, ja sen pituus on 2 kertaa leveys. Mikä on sen piiri senttimetreinä?',
        p + ' senttimetriä', [(L + W) + ' senttimetriä', (W * 4) + ' senttimetriä', (L * W) + ' senttimetriä'],
        'Pituus = ' + W + ' × 2 = ' + L + ' senttimetriä; piiri = (' + L + ' + ' + W + ') × 2 = ' + p + ' senttimetriä.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, 'Epäsäännöllisen nelikulmion neljän sivun pituudet ovat ' + a + ' cm, ' + b + ' cm, ' + c + ' cm ja ' + d + ' cm, mikä on sen piiri (cm)?',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        'Lasketaan neljän ulkosivun pituudet yhteen: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? 'Säännöllinen viisikulmio' : (sides === 6 ? 'Säännöllinen kuusikulmio' : 'Säännöllinen kahdeksankulmio');
      return H.mkQ(1, 'Kuinka monta suoraa sivua kuviossa ' + sName + ', jonka jokaisen sivun pituus on ' + len + ' cm, mikä on sen piiri (cm)?',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' Pöydällä on ' + sides + ' yhtä pitkää sivua, piiri = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, 'Mikä seuraavista piirin käsitettä koskevista väitteistä on OIKEIN?',
        'Piiri on suljetun tasokuvion ulkoreunan kokonaispituus, ja se mitataan pituusyksiköillä (kuten cm, m)',
        ['Piiri on kuvion sisäpuolen koko, ja se mitataan yksikössä cm²', 'Suorakulmiolla, jolla on suurempi piiri, on aina myös suurempi pinta-ala', 'Myös kuvion sisällä olevat jakoviivat lasketaan mukaan piiriin'],
        'Piiriin lasketaan vain kuvion uloimman reunan kokonaispituus. Yksikkö on cm tai m (ei cm²), eikä sisäviivoja lasketa mukaan.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, 'Suorakulmaisen kirjoituspöydän leveys on ' + W + ' cm, ja sen pituus on ' + d + ' cm suurempi kuin leveys. Mikä on pöydänkannen piiri (cm)?',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'Pituus = ' + W + ' + ' + d + ' = ' + L + ' cm; piiri = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, 'Yhdistetään kaksi neliötä, joiden kummankin sivu on ' + s + ' cm, vierekkäin yhdeksi suureksi suorakulmioksi. Mikä on tämän suuren suorakulmion piiri (cm)?',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        'Uuden suorakulmion pituus on ' + (2 * s) + ' cm ja leveys ' + s + ' cm, piiri = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (yhtymäkohdan 2 sivua jäävät sisälle, joten niitä ei lasketa piiriin!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, 'Katso kuvan U-kirjaimen muotoista monikulmiota (kaikki kulmat ovat suoria kulmia) ja laske sen piiri: (Varo yläosan kahta sisäänpäin menevää pystysivua!)',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        'Ulomman suorakulmion piiri = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm; kun yläosan pohja siirretään ylös suoraksi, jää vielä 2 syvyyssivua, joiden pituus on ' + nd + ' cm, joten kokonaispiiri = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: 'U-muodon piiristä unohtuvat kaksi sisäänvedettyä sivua' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, 'Puutarhuri rajaa aidalla pitkää seinää vasten suorakulmaisen kukkapenkin, jonka pituus on ' + L + ' metriä ja leveys ' + W + ' metriä (seinän puoleiselle sivulle ei tarvita aitaa). Kuinka monta metriä verkkoaitaa tarvitaan vähintään?',
        minFence + ' m', [(2 * (L + W)) + ' m', (2 * L + W) + ' m', (L + W) + ' m'],
        'Pitemmän sivun (' + L + ' m) asettaminen seinää vasten säästää eniten verkkoa: vähintään 1 pituus + 2 leveyttä = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' m!',
        { mode: 'fill', trap: 'Aitaus seinää vasten kattaa vain 3 sivua (pitkä sivu seinää vasten säästää eniten)' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'Rautalanka kiertää suorakulmion, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm. Lanka avataan ja taivutetaan neliöksi. Mikä on neliön sivun pituus (cm)?',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        'Rautalangan kokonaispituus (piiri) pysyy samana = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm; neliön sivu = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: 'Uudelleen taivutetun kuvion piiri ei muutu' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, 'Neliönmuotoisesta paperista, jonka sivu on ' + big + ' cm, leikataan yhdestä kulmasta pois pieni neliö, jonka sivu on ' + cut + ' cm. Mikä on jäljelle jäävän L-muotoisen paperin piiri (cm)?',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'Kun kulmasta leikataan pois pieni neliö, loven kaksi uutta sivua ovat täsmälleen yhtä pitkät kuin poistetut kaksi ulkosivua. Siirtämällä sivuja piiri pysyy täysin samana, eli ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: 'Kulman leikkaamisen luullaan lyhentävän piiriä' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, 'Suorakulmaisen ilmoitustaulun pituus on ' + L_m + ' metriä ja leveys ' + W_cm + ' senttimetriä. Sen ulkoreunaan liimataan koristenauha ympäriinsä. Kuinka monta senttimetriä nauhaa tarvitaan?',
        p + ' senttimetriä', [Math.round(2 * (L_m + W_cm)) + ' senttimetriä', (L_cm + W_cm) + ' senttimetriä', (p / 100) + ' senttimetriä'],
        L_m + ' m = ' + L_cm + ' senttimetriä; piiri = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' senttimetriä.',
        { mode: 'fill', trap: 'Metrejä ja senttimetrejä ei ole muunnettu ennen piirin laskemista' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'Suorakulmainen paperi, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm, leikataan puoliksi leveyden suuntaista keskiviivaa pitkin kahdeksi pieneksi suorakulmioksi. Kuinka monta cm suurempi näiden kahden pienen suorakulmion piirien summa on alkuperäiseen verrattuna?',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        'Yksi leikkaus tuo 2 uutta sivua, joiden pituus on ' + W + ' cm, joten kokonaispiiri kasvaa ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: 'Leikkaaminen lisää kahden uuden leikkausreunan pituuden' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(Sanallinen tehtävä lausekkeineen) Suorakulmaisesta kartongista, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm, leikataan pois suurin mahdollinen neliö. Mikä on jäljelle jäävän pienen suorakulmion piiri (cm)?',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        'Suurimman neliön sivu = ' + W + ' cm; jäljelle jäävän pienen suorakulmion sivut ovat ' + W + ' cm ja (' + L + ' − ' + W + ') = ' + remW + ' cm; piiri = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: 'Jäljelle jäävän suorakulmion piiriä ei voi laskea vähentämällä pienen piirin suuresta' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(Pohdintatehtävä) Kolmesta täysin samanlaisesta pienestä suorakulmiosta (pituus ' + L + ' cm ja leveys ' + w + ' cm) kootaan vierekkäin yksi suuri neliö. Kuinka monta cm eroaa kunkin pienen suorakulmion piiri ja kootun suuren neliön piiri?',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        'Suuren neliön sivu = ' + L + ' cm, piiri = ' + L + ' × 4 = ' + bigP + ' cm; pienen suorakulmion piiri = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm; erotus = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: 'Yhdistettyjen kuvioiden pituuden ja leveyden suhde sekä piirien vertailu' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, 'Katso kuvaa ja laske tämän suorakulmion pinta-ala:',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        'Suorakulmion pinta-ala = pituus × leveys = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, 'Katso kuvaa ja laske tämän neliön pinta-ala:',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        'Neliön pinta-ala = sivu × sivu = ' + s + ' × ' + s + ' = ' + area + ' cm² (älä kerro neljällä!).',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['luokkahuoneen lattian pinta-ala', 'neliömetri (m²)', 'neliösenttimetri (cm²)', 'metri (m)', 'senttimetri (cm)'],
        ['matkakortin pinta-ala', 'neliösenttimetri (cm²)', 'neliömetri (m²)', 'senttimetri (cm)', 'metri (m)'],
        ['koripallokentän pinta-ala', 'neliömetri (m²)', 'neliösenttimetri (cm²)', 'metri (m)', 'kilometri (km)'],
        ['matematiikan työkirjan kannen pinta-ala', 'neliösenttimetri (cm²)', 'neliömetri (m²)', 'senttimetri (cm)', 'millimetri (mm)']
      ]);
      return H.mkQ(1, 'Mitattaessa kohdetta "' + pack[0] + ' », mikä yksikkö sopii parhaiten?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Suurille pinta-aloille, kuten huoneelle tai kentälle, käytetään neliömetriä (m²); kortille tai kirjan kannelle käytetään neliösenttimetriä (cm²).', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, 'Suorakulmaisen julisteen pinta-ala on ' + area + ' cm², ja sen pituus on ' + L + ' cm. Kuinka monta cm sen leveys on?',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        'Leveys = pinta-ala ÷ pituus = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, 'Neliönmuotoisen lattialaatan pinta-ala on ' + area + ' neliösenttimetriä. Kuinka monta senttimetriä pitkä sen sivu on?',
        s + ' senttimetriä', [(area / 4) + ' senttimetriä', (area / 2) + ' senttimetriä', (s + 1) + ' senttimetriä'],
        'Koska ' + s + ' × ' + s + ' = ' + area + ', joten sivu on ' + s + ' senttimetriä (älä jaa pinta-alaa neljällä!).', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, 'Suorakulmaisen tietokoneluokan pituus on ' + L + ' metriä ja leveys ' + W + ' metriä. Mikä on sen lattian pinta-ala neliömetreinä?',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        'Pinta-ala = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, 'Ruutupaperilla, jossa yhden ruudun pinta-ala on 1 cm², kuvio peittää ' + cnt + ' kokonaista ruutua ja 4 puolikasta ruutua. Mikä on kuvion pinta-ala (cm²)?',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '4 puolikasta ruutua vastaa 2 kokonaista ruutua, kokonaispinta-ala = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, 'Suorakulmion leveys on ' + W + ' cm, ja sen pituus on 3 kertaa leveys. Mikä on sen pinta-ala (cm²)?',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'Pituus = ' + W + ' × 3 = ' + L + ' cm; pinta-ala = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, 'Kaksi suorakulmaista tarraa, joiden pituus on ' + L + ' cm ja leveys ' + W + ' cm, asetetaan vierekkäin ilman päällekkäisyyttä. Mikä on niiden kokonaispinta-ala (cm²)?',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Pinta-alat lasketaan suoraan yhteen, koska ne eivät mene päällekkäin: ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'Olohuoneen pituus on ' + L + ' metriä ja leveys ' + W + ' metriä. Puulattian asentaminen maksaa neliömetriltä ' + rate + ' dollaria. Kuinka monta dollaria on maksettava yhteensä?',
        cost + ' €', [(2 * (L + W) * rate) + ' €', (area + rate) + ' €', (cost + rate) + ' €'],
        'Pinta-ala = ' + L + ' × ' + W + ' = ' + area + ' m²; kustannus = ' + area + ' × ' + rate + ' = ' + cost + ' euroa.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, 'Neliöllä, jonka sivu on 8 cm, ja suorakulmiolla, jonka pituus on 10 cm ja leveys 6 cm, on sama piiri (molemmilla 32 cm). Kummalla on suurempi pinta-ala ja kuinka monta cm² suurempi?',
        'Neliö on suurempi, 4 cm² suurempi', ['Suorakulmio on suurempi, 4 cm² suurempi', 'Molempien pinta-alat ovat yhtä suuret', 'Neliö on suurempi, 8 cm² suurempi'],
        'Neliön pinta-ala = 8 × 8 = 64 cm²; suorakulmion pinta-ala = 10 × 6 = 60 cm²; kun piiri on sama, neliön pinta-ala on suurin (4 cm² suurempi).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, 'Neliön sivu suurennetaan ' + k + ' -kertaiseksi alkuperäisestä. Kuinka moninkertaiseksi sen pinta-ala tulee?',
        (k * k) + ' -kertainen', [k + ' -kertainen', (k * 4) + ' -kertainen', (k * 2) + ' -kertainen'],
        'Uusi pinta-ala = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a², eli alkuperäisestä ' + (k * k) + ' -kertainen!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' neliömetriä (' + m2 + ' m²) on kuinka monta neliösenttimetriä (cm²)? (Varo: muuntokerroin ei ole 100!)',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm, joten 1 m² = 100 × 100 = 10 000 cm²; ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Neliömetrit neliösenttimetreiksi muunnettaessa oletetaan virheellisesti 100-kertaiseksi' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, 'Neliönmuotoisen kukkapenkin piiri on ' + p + ' metriä. Mikä on sen pinta-ala neliömetreinä?',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'Lasketaan ensin sivu piiristä = ' + p + ' ÷ 4 = ' + s + ' m; sitten pinta-ala = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: 'Neliön pinta-alan laskeminen piiristä' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'Suorakulmion piiri on ' + p + ' cm ja pituus on ' + L + ' cm. Mikä on sen pinta-ala (cm²)?',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        'Leveys = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm; pinta-ala = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Suorakulmion leveyden laskemisessa piiristä unohdettiin jakaa 2:lla ennen pinta-alan laskemista' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, 'Neliönmuotoisen askartelupaperin pinta-ala on ' + area + ' neliösenttimetriä. Kuinka pitkä sen "piiri" on senttimetreinä?',
        p + ' senttimetriä', [s + ' senttimetriä', (area / 2) + ' senttimetriä', (area) + ' senttimetriä'],
        'Päätellään ensin luvusta ' + s + ' × ' + s + ' = ' + area + ' sivun pituus ' + s + ' cm; piiri = ' + s + ' × 4 = ' + p + ' senttimetriä.',
        { mode: 'fill', trap: 'Piirin laskeminen pinta-alan avulla' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, 'Suorakulmaisen pitkän pöydän pituus on ' + L_m + ' metriä ja leveys ' + W_cm + ' senttimetriä. Mikä on pöytälevyn pinta-ala neliösenttimetreinä?',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' senttimetriä; pinta-ala = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Metrejä ja senttimetrejä ei muutettu samaan yksikköön ennen pinta-alan laskemista' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'Suorakulmion muotoisesta paperista, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm kokoisesta suorakulmaisesta paperista leikataan mahdollisimman suuri neliö. Kuinka suuri on jäljelle jäävän paperin pinta-ala (cm²)?',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        'Suurimman neliön sivu = leveys ' + W + ' cm; jäljelle jäävä pinta-ala = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: 'Suurimman neliön leikkaaminen ja jäljelle jäävä pinta-ala' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(Sanallinen tehtävä lausekkeella) Suorakulmaisen keittiön pituus on ' + L_m + ' metriä ja leveys ' + W_m + ' m, ja lattia päällystetään neliönmuotoisilla laatoilla, joiden sivun pituus on ' + tileCm + ' cm. Kuinka monta laattaa tarvitaan yhteensä?',
        tiles + ' kpl', [(L_m * W_m) + ' kpl', (tiles / 100) + ' kpl', Math.round((L_m * W_m * 100) / tileCm) + ' kpl'],
        'Muunnetaan ensin samaan yksikköön: pituus ' + (L_m * 100) + ' cm:n matkalle mahtuu ' + ((L_m * 100) / tileCm) + ' kpl, leveys ' + (W_m * 100) + ' cm:n matkalle mahtuu ' + ((W_m * 100) / tileCm) + ' kpl; yhteensä tarvitaan ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' kpl.',
        { mode: 'word', trap: 'Laatoituksen yksikkömuunnos (1 m² = 10 000 cm²)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(Pohdintatehtävä) Puutarhurilla on ' + len + ' metriä pitkää aitaa, jolla hän haluaa aidata suorakulmaisen (myös neliö sallitaan) kukkapenkin, jonka kaikkien sivujen pituudet ovat kokonaisia metrejä. Mikä voi olla kukkapenkin suurin mahdollinen pinta-ala neliömetreinä?',
        maxA + ' neliömetriä', [(len * len) + ' neliömetriä', ((s + 1) * (s - 1)) + ' neliömetriä', ((s + 2) * (s - 2)) + ' neliömetriä'],
        'Piiri on kiinteä: ' + len + ' m, pituus + leveys = ' + (len / 2) + ' m; mitä lähempänä luvut ovat toisiaan, sitä suurempi on tulo, joten kun pituus = leveys = ' + s + ' m (neliö), pinta-ala on suurin: ' + s + ' × ' + s + ' = ' + maxA + ' neliömetriä!',
        { mode: 'word', trap: 'Samalla piirillä neliöllä on suurin pinta-ala' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, 'Katso oheista L-kirjaimen muotoista monikulmiota (kaikki kulmat ovat suoria kulmia) ja laske sen pinta-ala:',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Täydennysmenetelmä: iso suorakulmio ' + L + ' × ' + W + ' = ' + (L * W) + ' cm², vähennetään oikean yläkulman lovi (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm², saadaan ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, 'Katso oheista U-kirjaimen muotoista kuviota (kaikki kulmat ovat suoria kulmia) ja laske sen pinta-ala:',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        'Täydennysmenetelmä: ulkosuorakulmio ' + L + ' × ' + W + ' - sisälovi ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, 'Suorakulmaisen puisen valokuvakehyksen ulkopituus on ' + L + ' cm ja ulkoleveys ' + W + ' cm. Keskeltä on leikattu valokuvalle suorakulmainen aukko, jonka pituus on ' + inL + ' cm ja leveys ' + inW + ' cm. Kuinka suuri on puukehyksen pinta-ala (cm²)?',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        'Kehyksen pinta-ala = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, '"T-kirjaimen muotoinen" kyltti koostuu ylemmästä vaakapalkista, jonka pituus on ' + topL + ' cm ja korkeus ' + topW + ' cm, sekä sen alle ilman päällekkäisyyttä liitetystä pystypalkista, jonka leveys on ' + stemW + ' cm ja korkeus ' + stemH + ' cm. Kuinka suuri on kokonaispinta-ala (cm²)?',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        'Jakomenetelmä: vaakapalkki ' + (topL * topW) + ' + pystypalkki ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, 'Koroke koostuu alemmasta suorakulmiosta, jonka pituus on ' + botL + ' metriä ja leveys ' + botH + ' m, sekä sen päällä olevasta ulkonevasta neliöstä, jonka sivun pituus on ' + topS + ' m. Kuinka suuri on kokonaispinta-ala neliömetreinä?',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        'Jakomenetelmä: ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, 'Kaksi neliötä, joiden sivun pituudet ovat ' + s1 + ' cm ja ' + s2 + ' cm, asetetaan vierekkäin (ilman päällekkäisyyttä). Kuinka suuri on kokonaispinta-ala (cm²)?',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        'Kokonaispinta-ala = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, 'Kolmiportaisen portaikon sivukuvassa jokaisen askelman leveys on ' + w + ' cm, ja kolmen askelman korkeudet ovat järjestyksessä ' + h1 + ' cm, ' + (2 * h1) + ' cm ja ' + (3 * h1) + ' cm. Kuinka suuri on sen kokonaispinta-ala (cm²)?',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        'Jaetaan pystysuunnassa kolmeksi suorakulmioksi ja lasketaan yhteen: ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, 'Neliönmuotoisesta paperista, jonka sivu on ' + big + ' cm neliönmuotoisen kartongin jokaisesta neljästä kulmasta leikataan pois pieni neliö, jonka sivun pituus on ' + cut + ' cm. Kuinka suuri on jäljelle jäävän ristinmuotoisen kartongin pinta-ala (cm²)?',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        'Täydennysmenetelmä: ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, 'Suorakulmaisen puiston pituus on ' + L + ' metriä ja leveys ' + W + ' m. Sen keskelle on rakennettu neliönmuotoinen kalalammikko, jonka sivun pituus on ' + pool + ' m, ja muu osa on nurmikkoa. Kuinka suuri on nurmikon pinta-ala neliömetreinä?',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        'Nurmikon pinta-ala = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, 'Symmetrisen "H-kirjaimen muotoisen" kyltin ulkopituus on ' + L + ' cm ja korkeus ' + W + ' cm. Ylä- ja alareunan keskellä on kummassakin suorakulmainen lovi, jonka leveys on ' + nw + ' cm ja syvyys ' + nd + ' cm. Kuinka suuri on kyltin pinta-ala (cm²)?',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        'Täydennysmenetelmä: ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, 'Kun saman L-muotoisen monikulmion pinta-ala lasketaan jakomenetelmällä ja täydennysmenetelmällä, kummalla tavalla saadaan suurempi tulos?',
        'Molemmat menetelmät antavat täsmälleen saman pinta-alan', ['Jakomenetelmällä saadaan suurempi pinta-ala', 'Täydennysmenetelmällä saadaan suurempi pinta-ala', 'Riippuu kuvion koosta'],
        'Lasketaanpa pinta-ala jakamalla osiin ja laskemalla yhteen tai täydentämällä ja vähentämällä, kyseessä on sama monikulmio, joten lopullinen pinta-ala on aina yhtä suuri!', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, 'Symmetrinen ristimerkki koostuu 5 neliöstä, joiden kunkin sivun pituus on ' + s + ' cm, asetettuina yhteen ilman päällekkäisyyttä. Kuinka suuri on sen kokonaispinta-ala (cm²)?',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        'Kokonaispinta-ala = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, 'Suorakulmaisen nurmikon pituus on ' + L + ' metriä ja leveys ' + W + ' m. Sen halki kulkee yksi vaaka- ja yksi pystysuora polku, joiden kummankin leveys on ' + rw + ' m, muodostaen ristin. Kuinka suuri on jäljelle jäävän nurmikon kokonaispinta-ala neliömetreinä? (Varo vähentämästä risteyskohtaa kahteen kertaan!)',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        'Siirretään polut reunoille, jolloin nurmikko muodostaa suorakulmion, jonka pituus on (' + L + '−' + rw + ') m ja leveys (' + W + '−' + rw + ') m: ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (jos vähentää suoraan molemmat polut, risteyskohta vähennetään yhden kerran liikaa!).',
        { mode: 'fill', trap: 'Risteävien polkujen päällekkäistä risteyskohtaa ei saa vähentää kahdesti' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, 'Suorakulmaisen puiston pituus on ' + inL + ' metriä ja leveys ' + inW + ' m olevan suorakulmaisen kukkapenkin ympärille tehdään tasalevyinen sorapolku, jonka leveys on ' + d + ' m. Kuinka suuri on tämän sorapolun pinta-ala neliömetreinä?',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        'Ulkomittoihin lisätään vasemmalle, oikealle, ylös ja alas kuhunkin ' + d + ' m: ulkopituus = ' + inL + '+2×' + d + ' = ' + outL + ' m, ulkoleveys = ' + inW + '+2×' + d + ' = ' + outW + ' m; sorapolku = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (älä lisää vain 1 kertaa ' + d + '!)。',
        { mode: 'fill', trap: 'Ympäröivän polun tapauksessa pituuteen ja leveyteen on lisättävä 2 kertaa polun leveys' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, 'Kaksi suorakulmaista kartonkia, joiden pinta-alat ovat ' + (L1 * W1) + ' cm² ja ' + (L2 * W2) + ' cm², asetetaan pöydälle osittain päällekkäin. Päällekkäisen osan pinta-ala on ' + ov + ' cm². Kuinka suuri on pöydästä peittynyt kokonaispinta-ala (cm²)?',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'Peittynyt pinta-ala = kartonkien pinta-alojen summa - päällekkäinen pinta-ala = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: 'Peittyneestä pinta-alasta vähennetään päällekkäisyys vain 1 kerran' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, 'Jatkoa päällekkäisyydelle: kartonkien A ja B pinta-alat ovat ' + a1 + ' cm² ja ' + a2 + ' cm², ja päällekkäisen osan pinta-ala on ' + ov + ' cm². Kuinka suuri on kahden kartongin "päällekkäin menemättömien" yksinkertaisten osien yhteispinta-ala (cm²)?',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'A:n yksinkertainen osa = ' + a1 + '−' + ov + ', B:n yksinkertainen osa = ' + a2 + '−' + ov + ', yhteensä = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (kysyttäessä ei-päällekkäistä yksinkertaista osaa vähennetään 2 kertaa!).',
        { mode: 'fill', trap: 'Ei-päällekkäisen yksinkertaisen osan pinta-alaa laskettaessa päällekkäisyys vähennetään 2 kertaa' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'L-kirjaimen muotoinen huone koostuu vasemmasta suorakulmiosta (leveys ' + topW + ' m, korkeus ' + W + ' m) ja oikealla olevasta ulokkeesta (pituus ' + (L - topW) + ' m, korkeus y m). Koko huoneen kokonaispinta-ala on ' + area + ' neliömetriä. Laske oikean puolen korkeus y:',
        rightH + ' m', [(W - rightH) + ' m', (rightH + 2) + ' m', Math.round(area / L) + ' m'],
        'Vasemman puolen pinta-ala = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m²; oikean puolen pinta-ala = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' m.',
        { mode: 'fill', trap: 'Puuttuvan sivun pituuden laskeminen yhdistelmäkuvion pinta-alasta' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, 'Suorakulmaisen seinän pituus on ' + wallL + ' m, korkeus ' + wallH + ' m. Seinässä on ovi, jonka pinta-ala on ' + doorA + ' m², sekä ikkuna, jonka pinta-ala on ' + winA + ' m² (ovea ja ikkunaa ei maalata). Kuinka suuri maalattava seinäpinta-ala on neliömetreinä?',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'Maalattava pinta-ala = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: 'Todellisesta maalattavasta pinta-alasta on vähennettävä ovet ja ikkunat' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(Sanallinen tehtävä lausekkeella) Ohessa on L-muotoisen kerhohuoneen pohjapiirros (yksikkönä metri). Koko lattia päällystetään liukumattomalla muovimatolla, jonka hinta neliömetriltä on ' + rate + ' dollaria. Kuinka monta dollaria on maksettava yhteensä?',
        cost + ' €', [(L * W * rate) + ' €', (2 * (L + W) * rate) + ' €', ((area + 10) * rate) + ' €'],
        'Kerhohuoneen pinta-ala = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 neliömetriä; kokonaishinta = 122 × ' + rate + ' = ' + cost + ' euroa.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: 'Laske ensin pinta-ala täydennysmenetelmällä ja kerro sitten yksikköhinnalla' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(Sanallinen tehtävä lausekkeella) Suorakulmaisen pellon pituus on 22 m ja leveys 16 m. Pellon halki tehdään "2 pystysuoraa polkua" ja "1 vaakasuora polku", joista jokainen on 2 m leveä (jolloin pelto jakautuu 6 pienempään suorakulmioon). Kuinka suuri on jäljelle jäävän pellon kokonaispinta-ala neliömetreinä?',
        ans + ' neliömetriä', [((L - rw) * (W - rw)) + ' neliömetriä', (L * W - 2 * rw * W - rw * L) + ' neliömetriä', (L * W) + ' neliömetriä'],
        'Siirtomenetelmä: pituudesta vähennetään 2 pystypolkua = 22 - 2 × 2 = 18 m; leveydestä vähennetään 1 vaakapolku = 16 - 2 = 14 m; jäljelle jäävä pelto = 18 × 14 = ' + ans + ' neliömetriä!',
        { mode: 'word', trap: 'Useiden pysty- ja vaakapolkujen yhdistäminen siirtomenetelmällä' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: 'pohjoinen', opp: 'etelä' },
    { key: 'NE', name: 'koillinen', opp: 'lounas' },
    { key: 'E', name: 'itä', opp: 'länsi' },
    { key: 'SE', name: 'kaakko', opp: 'luode' },
    { key: 'S', name: 'etelä', opp: 'pohjoinen' },
    { key: 'SW', name: 'lounas', opp: 'koillinen' },
    { key: 'W', name: 'länsi', opp: 'itä' },
    { key: 'NW', name: 'luode', opp: 'kaakko' }
  ];
  function genGridMap() {
    var ps = H.pickN(['koulu', 'kirjasto', 'liikuntahalli', 'puisto', 'metroasema', 'kauppakeskus', 'uimahalli', 'Posti', 'Huvimaja'], 9);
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
      return H.mkQ(1, 'Katso oheista aluekarttaa. "' + place + '” on kohteen ” ' + m.items.C + '"?',
        d.name, [d.opp, 'pohjoinen', 'itä'],
        'Kohteesta ' + m.items.C + ' keskipisteenä katsottuna kohti kohdetta ' + place + ', sijaitsee suunnassa ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, 'Katso kuvaa. Mikä paikka sijaitsee kohteesta "' + m.items.C + '” – mikä paikka【 ' + d.name + ' 】on?',
        m.items[d.key], bads,
        'Alkaen päivästä ' + m.items.C + ' suuntaan ' + d.name + ' katsottaessa siellä on ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, 'Mikä on täsmälleen "idän" ja "etelän" puolivälissä olevan ilmansuunnan nimi?',
        'kaakko', ['Eteläitä', 'lounas', 'koillinen'],
        'Väli-ilmansuuntien nimet ovat koillinen (NE), kaakko (SE), lounas (SW) ja luode (NW). Idän ja etelän välissä on kaakko.', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, 'Mikä ilmansuunta on täysin vastakkainen suunnalle "' + d.name + '":n täysin vastakkainen ilmansuunta?',
        d.opp, [d.name, 'pohjoinen', 'länsi'],
        'Itä on lännen ja etelä pohjoisen vastakohta, joten suunnan ' + d.name + ' vastakkainen suunta on ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, 'Kahdeksasta pää- ja väli-ilmansuunnasta, suunnasta "' + DIR_MAP[idx].name + '" myötäpäivään seuraava viereinen ilmansuunta on mikä?',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        'Myötäpäivään järjestys on: pohjoinen → koillinen → itä → kaakko → etelä → lounas → länsi → luode, joten seuraava on ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, 'Katso oheista kuvaa. Kun lähdetään paikasta ” ' + m.items.C + '" kohti kohdetta "' + m.items[d.key] + '", mihin ilmansuuntaan pitää kulkea?',
        d.name, [d.opp, 'koillinen', 'lounas'],
        'Alkaen päivästä ' + m.items.C + ' suuntaan ' + d.name + ' Kulje suoraan perille ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Aamulla aurinko nousee idästä. Jos ' + H.pick(H.NAMES) + ' Seistessään aamulla selkä aurinkoon päin, mihin ilmansuuntaan hän katsoo?',
        isRise ? 'länsi' : 'länsi', ['itä', 'etelä', 'pohjoinen'],
        'Aurinko on idässä, joten selkä itään päin katsotaan vastakkaiseen suuntaan, länteen.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['pohjoinen', 'Oikea', 'itä', 'länsi', 'etelä', 'koillinen'],
        ['pohjoinen', 'Vasen', 'länsi', 'itä', 'etelä', 'luode'],
        ['itä', 'Oikea', 'etelä', 'pohjoinen', 'länsi', 'kaakko'],
        ['etelä', 'Oikea', 'länsi', 'itä', 'pohjoinen', 'lounas']
      ]);
      return H.mkQ(1, 'Kun katsot suuntaan "' + pack[0] + '", mikä ilmansuunta on [' + pack[1] + ']?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Kuvittele kääntyväsi kompassin mukaan (ylös pohjoinen, alas etelä, vasemmalle länsi, oikealle itä): kun katsot suuntaan ' + pack[0] + ', ' + pack[1] + ' on ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, 'Mikä ilmansuunta on tarkalleen lännen ja pohjoisen välissä?',
        'luode', ['Pohjoislänsi', 'koillinen', 'lounas'],
        'Lännen ja pohjoisen välistä ilmansuuntaa kutsutaan luoteeksi.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Katso kuvaa. Missä ilmansuunnassa "' + m.items.NW + '” on kohteen ” ' + m.items.SW + '"?',
        'pohjoinen', ['etelä', 'luode', 'lounas'],
        m.items.NW + ' ja ' + m.items.SW + ' ovat samassa pystyrivissä, ja ' + m.items.NW + ' on suoraan yläpuolella, joten se on pohjoisessa!',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Katso kuvaa. Missä ilmansuunnassa "' + m.items.NE + '” on kohteen ” ' + m.items.NW + '"?',
        'itä', ['länsi', 'koillinen', 'luode'],
        m.items.NE + ' ja ' + m.items.NW + ' ovat samalla vaakarivillä, ja ' + m.items.NE + ' on suoraan oikealla, joten se on idässä.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Katso oheista kuvaa. Kun lähdetään paikasta ” ' + m.items.NW + '" kuljetaan viistoon kohteeseen "' + m.items.SE + '", mihin ilmansuuntaan silloin kuljetaan?',
        'kaakko', ['luode', 'koillinen', 'lounas'],
        'Kuljettaessa vasemmasta yläkulmasta (luoteesta) viistoon oikeaan alakulmaan (kaakkoon) suunta on kaakko.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, 'Katso kuvaa. Missä ilmansuunnassa "' + m.items.N + '” on kohteen ” ' + m.items.W + '" nähden? (Huomio: keskipiste on "' + m.items.W + '"!)',
        'koillinen', ['luode', 'pohjoinen', 'lounas'],
        'Aseta tarkastelupiste kohteeseen "' + m.items.W + '", josta oikealla yläviistossa näkyy "' + m.items.N + '", joten se on koillisessa (älä luule, että keskipiste on ' + m.items.C + '!).',
        { mode: 'mc', svg: m.svg, trap: 'Vertailupiste ei ole keskipisteessä (huomioi lähtöpaikka)' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' Mikä viikonpäivä on päivien ' + pl[1] + ' suunnassa "' + d.name + '". Entä sitten, ' + pl[1] + ' Mikä viikonpäivä on päivien ' + pl[0] + ' suunnasta katsottuna?',
        d.opp, [d.name, 'pohjoinen', 'itä'],
        'Vastakkaisten ilmansuuntien sääntö: kun kohteet vaihdetaan päittäin, suunta on täysin vastakkainen; suunnan ' + d.name + ' vastakohta on ' + d.opp + '。',
        { mode: 'mc', trap: 'Unohdettu kääntää ilmansuunta vastakkaiseksi' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, 'Katso kuvaa. Mikä paikka on kohteesta "' + m.items.E + '" [lounaassa]?',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        'Kun kohteesta "' + m.items.E + '" katsotaan vasemmalle alaviistoon (lounaaseen), siellä on "' + m.items.S + '" (ei koko kuvan vasen alakulma ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: 'Koko kuvan kulman sekoittaminen pisteen lounaissuuntaan' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, 'Katso kuvaa. Leo lähtee kohteesta "' + m.items.SW + '", kulkee ensin kohteeseen "' + m.items.C + '" ja sitten kohteeseen "' + m.items.N + '". Mihin ilmansuuntiin hän kulkee näillä kahdella osuudella peräkkäin?',
        'Ensin koilliseen, sitten pohjoiseen', ['Ensin lounaaseen, sitten pohjoiseen', 'Ensin itään, sitten pohjoiseen', 'Ensin koilliseen, sitten etelään'],
        'Alkaen päivästä ' + m.items.SW + ' Viistoon oikealle ylös kohteeseen ' + m.items.C + ' on koillinen, ja siitä suoraan ylös kohteeseen ' + m.items.N + ' on pohjoinen.',
        { mode: 'mc', svg: m.svg, trap: 'Monivaiheisen reitin ilmansuuntien yhdistäminen' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, 'Erityisessä kartassa kompassinuoli osoittaa, että "pohjoinen" on paperin [vasemmalla puolella]. Mikä ilmansuunta on silloin paperin [yläreunassa]?',
        'itä', ['länsi', 'etelä', 'pohjoinen'],
        'Käännä paperia niin, että pohjoinen osoittaa ylös, tai päättele myötäpäivään "pohjoinen → itä → etelä → länsi": pohjoinen on vasemmalla → itä on ylhäällä → etelä on oikealla → länsi on alhaalla!',
        { mode: 'mc', trap: 'Päättely myötäpäivään kartasta, jossa pohjoinen ei ole ylhäällä' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, 'Illalla aurinko on laskemassa lännessä. Mihin suuntaan koulun pihan lipputangon varjo osoittaa?',
        'itä', ['länsi', 'pohjoinen', 'etelä'],
        'Auringonvalo tulee lännestä, joten varjo lankeaa aina vastakkaiseen suuntaan — itään!',
        { mode: 'mc', trap: 'Varjon suunta on vastakkainen valonlähteelle' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(Päättelytehtävä) Tiedetään, että: ' + pl[0] + ' Mikä viikonpäivä on päivien ' + pl[1] + ' on 100 m suoraan pohjoiseen, ja ' + pl[2] + ' Mikä viikonpäivä on päivien ' + pl[1] + ' on 100 m suoraan itään. Kysymys: ' + pl[2] + ' Mikä viikonpäivä on päivien ' + pl[0] + ' suunnasta katsottuna?',
        'kaakko', ['koillinen', 'luode', 'lounas'],
        'Piirrä luonnos: ' + pl[1] + ' on vasemmassa alakulmassa suorassa kulmassa, ' + pl[0] + ' on ylhäällä (pohjoisessa), ' + pl[2] + ' on oikealla (idässä). Kohteesta ' + pl[0] + ' ja katsot kohteeseen ' + pl[2] + ' on oikealla alaviistossa eli kaakossa!',
        { mode: 'mc', trap: 'Kolmen pisteen suorakulmainen ilmansuuntapäättely' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(Sanallinen tehtävä) Katso kuvaa. Onni lähtee kohteesta "' + m.items.SE + '", kulkee ensin 1 ruudun pohjoiseen, sitten 1 ruudun luoteeseen ja lopuksi 1 ruudun etelään. Minne hän lopulta saapuu?',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        'Seuraa ruutu ruudulta: ' + m.items.SE + ' → (pohjoiseen) ' + m.items.E + ' → (luoteeseen) ' + m.items.N + ' → (etelään) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: 'Sijainnin määrittäminen kolmen peräkkäisen siirtymän jälkeen' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, 'Katso kuvan neljäkästä. Mikä seuraavista ominaisuuksista neljäkkäällä on "aina"?',
        'Kaikki neljä sivua ovat yhtä pitkiä, ja molemmat vastakkaisten sivujen parit ovat yhdensuuntaisia',
        ['Kaikkien neljän kulman on oltava suoria kulmia', 'Siinä on vain yksi pari yhdensuuntaisia vastakkaisia sivuja', 'Kaikki neljä sivua ovat eri pituisia'],
        'Neljäkkään kaikki neljä sivua ovat yhtä pitkiä, vastakkaiset sivut ovat yhdensuuntaisia ja vastakkaiset kulmat ovat yhtä suuria; mutta kulmat eivät välttämättä ole suoria (vain neliössä kaikki sivut ovat yhtä pitkiä ja kaikki kulmat suoria).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, 'Katso kuvaa. Neljäkkään yhden sivun pituus on ' + s + ' cm, mikä on sen piiri (cm)?',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'Neljäkkään kaikki neljä sivua ovat yhtä pitkiä, joten piiri = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Neljäkkään muotoisen leijan piiri on ' + p + ' cm. Kuinka pitkä sen kukin sivu on senttimetreinä?',
        s + ' senttimetriä', [(p / 2) + ' senttimetriä', (p - 4) + ' senttimetriä', (s + 2) + ' senttimetriä'],
        'Neljäkkään neljä sivua ovat yhtä pitkiä, joten sivun pituus = ' + p + ' ÷ 4 = ' + s + ' senttimetriä.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'Neljäkäs', 'Puolisuunnikas', 'Suorakulmio', 'Neliö'],
        ['trap', 'Puolisuunnikas', 'Suunnikas', 'Neljäkäs', 'Neliö'],
        ['para', 'Suunnikas', 'Puolisuunnikas', 'Neliö', 'Suorakulmio']
      ]);
      return H.mkQ(1, 'Tarkastele kuvan geometrisia ominaisuuksia. Mikä nelikulmio tämä todennäköisimmin on?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Yhdensuuntaisten vastakkaisten sivuparien määrän ja sivujen yhtäsuuruuden perusteella kuvassa on ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, 'Mitä "yhteistä" on neliöllä ja tavallisella neljäkkäällä?',
        'Kaikki neljä sivua ovat yhtä pitkiä, ja niissä on kaksi paria yhdensuuntaisia vastakkaisia sivuja',
        ['Kaikki neljä kulmaa ovat aina suoria kulmia', 'Molemmilla on vain 1 symmetria-akseli', 'Molemmissa on vain yksi pari yhdensuuntaisia vastakkaisia sivuja'],
        'Molemmissa on neljä yhtä pitkää sivua ja kaksi paria yhdensuuntaisia vastakkaisia sivuja; erona on, että neliön kaikki kulmat ovat suoria, kun taas tavallisessa neljäkkäässä on kaksi tylppää ja kaksi terävää kulmaa.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, 'Alakoulun matematiikan nelikulmioiden luokittelun mukaan mikä seuraavista väitteistä on "oikein"?',
        'Kaikki neliöt ovat neljäkkäitä',
        ['Neliöt eivät ole neljäkkäitä', 'Kaikki neljäkkäät ovat neliöitä', 'Kaikki suunnikkaat ovat neljäkkäitä'],
        'Neljäkäs määritellään "nelikulmioksi, jonka kaikki neljä sivua ovat yhtä pitkiä". Neliön kaikki sivut ovat yhtä pitkiä, joten kaikki neliöt ovat erikoistapauksia neljäkkäästä!', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, 'Alakoulun matematiikan määritelmän mukaan mihin seuraavista nelikulmioiden ryhmistä neljäkäs kuuluu?',
        'Suunnikas', ['Suorakulmio', 'Puolisuunnikas', 'Neliö'],
        'Neljäkkäällä on "kaksi paria yhdensuuntaisia vastakkaisia sivuja", joten kaikki neljäkkäät ovat suunnikkaita!', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, 'Miksi suunnikas "ei kuulu" puolisuunnikkaisiin?',
        'Koska puolisuunnikkaassa on vain yksi pari yhdensuuntaisia vastakkaisia sivuja, kun taas suunnikkaassa niitä on kaksi paria',
        ['Koska suunnikkaassa ei ole suoria kulmia', 'Koska puolisuunnikkaan neljä sivua ovat kaikki eri pituisia', 'Koska suunnikkaan vastakkaiset sivut eivät ole yhtä pitkiä'],
        'Alakoulun matematiikassa käytetään tiukkaa määritelmää: puolisuunnikkaassa on "vain" yksi pari yhdensuuntaisia vastakkaisia sivuja, kun taas suunnikkaassa niitä on kaksi paria. Ne eivät siis sisälly toisiinsa.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, 'Jos neljäkkään yksikään kulma ei ole suora kulma, millaisia sen neljä kulmaa ovat?',
        'Kaksi terävää kulmaa ja kaksi tylppää kulmaa (ja vastakkaiset kulmat ovat yhtä suuria)',
        ['Kolme terävää kulmaa ja yksi tylppä kulma', 'Kaksi suoraa kulmaa ja kaksi terävää kulmaa', 'Kaikki neljä ovat tylppiä kulmia'],
        'Tavallisessa neljäkkäässä vastakkaiset kulmat ovat yhtä suuria ja vierekkäisten kulmien summa on 180°, joten siinä on aina yksi pari yhtä suuria teräviä kulmia ja yksi pari yhtä suuria tylppiä kulmia.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'Leijassa (deltoidissa) on kaksi paria yhtä pitkiä "vierekkäisiä sivuja". Mikä on sen suurin ero neljäkkääseen verrattuna?',
        'Neljäkkään kaikki neljä sivua ovat yhtä pitkiä ja vastakkaiset sivut yhdensuuntaisia, kun taas tavallisessa leijassa kaikki sivut eivät ole yhtä pitkiä eivätkä vastakkaiset sivut yhdensuuntaisia',
        ['Leijassa on kaksi paria yhdensuuntaisia vastakkaisia sivuja', 'Neljäkkäässä ei ole yhtään yhtä pitkää sivua', 'Leija on aina suorakulmio'],
        'Leijassa on vain kaksi paria yhtä pitkiä vierekkäisiä sivuja eikä yleensä yhdensuuntaisia vastakkaisia sivuja; neljäkkäässä taas kaikki neljä sivua ovat yhtä pitkiä ja vastakkaiset sivut ovat pareittain yhdensuuntaisia.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'Piirrä neljäkkään kaksi lävistäjää. Mikä erityisominaisuus niillä on niiden leikatessa toisensa?',
        'Ne ovat kohtisuorassa toisiaan vastaan ja puolittavat toisensa', ['Ne ovat aina täsmälleen yhtä pitkiä', 'Ne ovat yhdensuuntaisia eivätkä leikkaa toisiaan', 'Ne eivät koskaan leikkaa keskellä'],
        'Neljäkkään lävistäjät ovat aina "kohtisuorassa toisiaan vastaan (90°)" ja puolittavat toisensa (mutta ne eivät yleensä ole yhtä pitkiä – vain neliössä ne ovat yhtä pitkiä).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, 'Kun yhdistät 4 täsmälleen samanpituista pilliä päistään yhteen, mitkä kaksi seuraavista nelikulmioista niistä voi muodostaa?',
        'Neliö tai neljäkäs', ['Suorakulmio tai puolisuunnikas', 'Tavallinen suunnikas tai puolisuunnikas', 'Puolisuunnikas tai leija'],
        'Kun neljä sivua ovat yhtä pitkiä, kuvio on aina neljäkäs; jos kulmat käännetään suoriksi kulmiksi, siitä tulee neliö!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, 'Jos nelikulmio on samanaikaisesti sekä "suorakulmio" että "neljäkäs", mikä kuvio se varmasti on?',
        'Neliö', ['Tavallinen suunnikas', 'Puolisuunnikas', 'Leija'],
        'Suorakulmio (neljä suoraa kulmaa) ∩ neljäkäs (neljä yhtä pitkää sivua) = neliö! Tämä on klassinen Venn-diagrammikysymys.',
        { mode: 'mc', trap: 'Suorakulmion ja neljäkkään leikkaus on neliö' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, 'Mitkä viidestä kuviosta (neliö, suorakulmio, neljäkäs, puolisuunnikas, leija) "kuuluvat aina" suunnikkaisiin? (Vain täysin oikeasta vastauksesta saa pisteet)',
        'Neliö, suorakulmio, neljäkäs',
        ['Vain neliö ja suorakulmio', 'Neliö, suorakulmio, neljäkäs, puolisuunnikas', 'Suorakulmio, neljäkäs, leija'],
        'Neliössä, suorakulmiossa ja neljäkkäässä on kaikissa "kaksi paria yhdensuuntaisia vastakkaisia sivuja", joten ne kaikki ovat suunnikkaita; puolisuunnikkaassa on vain yksi pari, ja leijassa ei yleensä yhtään.',
        { mode: 'mc', trap: 'Nelikulmion joukko sisältää useita alaluokkia' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, 'Arvioi, onko seuraava väite oikein: "Nelikulmio, jonka kaikki neljä sivua ovat yhtä pitkiä, on aina neliö."',
        'Väärin, se voi olla myös tavallinen neljäkäs (ei suoria kulmia)',
        ['Oikein, vain neliössä kaikki neljä sivua ovat yhtä pitkiä', 'Väärin, se on aina puolisuunnikas', 'Oikein, kun neljä sivua ovat yhtä pitkiä, kaikki neljä kulmaa ovat aina suoria'],
        'Neljä yhtä pitkää sivua takaa vain sen, että kuvio on "neljäkäs"; neliöön vaaditaan myös "neljä suoraa kulmaa"!',
        { mode: 'mc', trap: 'Suoran kulman ehdon unohtaminen neliötä tunnistettaessa' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'Jos pilleistä tehtyä taipuisaa "neliön" kehikkoa työnnetään kevyesti vinoon (kulmat eivät enää ole 90°), mikä nelikulmio siitä tulee?',
        'Neljäkäs', ['Suorakulmio', 'Puolisuunnikas', 'Leija'],
        'Kallistamisen jälkeen kaikki neljä sivua ovat edelleen yhtä pitkiä ja vastakkaiset sivut yhdensuuntaisia, mutta kulmat eivät enää ole suoria, joten siitä tulee "neljäkäs" (huomaa: suorakulmiosta tulee kallistettaessa tavallinen suunnikas!).',
        { mode: 'mc', trap: 'Kallistettu neliö muuttuu neljäkkääksi (ei suorakulmioksi)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'Kun kaksi täysin samanlaista "tasasivuista kolmiota" asetetaan vierekkäin yhdeltä sivultaan yhteen, mikä suuri nelikulmio niistä aina muodostuu?',
        'Neljäkäs', ['Neliö', 'Puolisuunnikas', 'Suorakulmio'],
        'Kaikki 4 ulkoreunaa ovat yhtä pitkiä kuin tasasivuisen kolmion sivu (neljä yhtä pitkää sivua), ja sisäkulmat ovat 60° ja 120°, joten kuvio on aina neljäkäs!',
        { mode: 'mc', trap: 'Kahdesta tasasivuisesta kolmiosta muodostuu neljäkäs' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'Jos suunnikkaassa "yksi kulma on suora kulma", millaiset ovat sen kolme muuta kulmaa?',
        'Kaikki kolme muutakin kulmaa ovat väistämättä suoria kulmia (kuviosta tulee suorakulmio tai neliö)',
        ['Siinä on vain yksi suora kulma ja kolme tylppää kulmaa', 'Siinä on kaksi suoraa kulmaa ja kaksi terävää kulmaa', 'Ei voida päätellä'],
        'Suunnikkaan vastakkaiset kulmat ovat yhtä suuret ja vierekkäisten kulmien summa on 180°. Jos yksi kulma on 90°, myös kaikkien muiden kolmen kulman täytyy olla 90°!',
        { mode: 'mc', trap: 'Suunnikas, jossa on yksi 90° kulma, on aina suorakulmainen' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(Sanallinen tehtävä) Neliönmuotoinen rautalanka, jonka sivun pituus on ' + s + ' cm:n neljäkkään muotoinen rautalanka avataan ja taivutetaan suorakulmioksi, jonka pituus on ' + L + ' cm. Kuinka monta cm on tämän suorakulmion leveys?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        'Rautalangan kokonaispituus = neljäkkään piiri = ' + s + ' × 4 = ' + p + ' cm; suorakulmion leveys = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: 'Neljäkkään neljästä yhtä pitkästä sivusta piiriin ja siitä suorakulmion leveyteen' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(Vaativampi päättely) Arvaa nelikulmio: ① Sillä on kaksi paria yhdensuuntaisia vastakkaisia sivuja; ② Sen kaikki neljä sivua ovat yhtä pitkiä; ③ Sillä on täsmälleen 2 symmetria-akselia. Mikä nelikulmio tämä on?',
        'Neljäkäs (ei neliö)', ['Neliö', 'Suorakulmio', 'Puolisuunnikas'],
        'Neliöllä on 4 symmetria-akselia, joten se ei täytä ehtoa ③; suorakulmion kaikki sivut eivät ole yhtä pitkiä, joten se ei täytä ehtoa ②; vain tavallinen neljäkäs täyttää kaikki kolme ehtoa!',
        { mode: 'mc', trap: 'Neliön poissulkeminen symmetria-akselien määrällä' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, 'Kun neliön muotoinen paperi leikataan yhtä lävistäjää pitkin kahtia, mitkä kaksi kuviota saadaan?',
        'Kaksi tasakylkistä suorakulmaista kolmiota', ['Kaksi tasasivuista kolmiota', 'Kaksi suorakulmiota', 'Kaksi suunnikasta'],
        'Neliön vierekkäiset sivut ovat yhtä pitkiä ja niiden välinen kulma on suora, joten lävistäjää pitkin leikattaessa saadaan aina kaksi täysin samanlaista tasakylkistä suorakulmaista kolmiota.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, 'Kun suorakulmion muotoinen paperi (pituus ja leveys eri suuret) leikataan lävistäjää pitkin kerran, mitkä kaksi kuviota saadaan?',
        'Kaksi samanlaista suorakulmaista kolmiota', ['Kaksi tasakylkistä suorakulmaista kolmiota', 'Kaksi tasasivuista kolmiota', 'Kaksi puolisuunnikasta'],
        'Suorakulmiossa on suorat kulmat, mutta pituus ja leveys ovat eri suuret, joten lävistäjää pitkin leikattaessa saadaan kaksi yhtenevää suorakulmaista kolmiota, jotka eivät ole tasakylkisiä.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'Kun yhdistetään kaksi täysin samanlaista "tasakylkistä suorakulmaista kolmiota", mitä seuraavista kuvioista EI voi muodostaa?',
        'Puolisuunnikas', ['Neliö', 'Suuri tasakylkinen suorakulmainen kolmio', 'Suunnikas'],
        'Yhdistämällä pisimmät sivut saadaan neliö; yhdistämällä lyhyemmät (suoran kulman viereiset) sivut voidaan saada suuri tasakylkinen suorakulmainen kolmio tai suunnikas, mutta kahdesta tällaisesta kolmiosta ei voi muodostaa puolisuunnikasta, jossa on vain yksi pari yhdensuuntaisia sivuja.', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, 'Kun suunnikas leikataan kerran "korkeutta" pitkin, saadaan kolmio ja mikä muu kuvio?',
        'Suorakulmainen puolisuunnikas', ['Neliö', 'Neljäkäs', 'Tasasivuinen kolmio'],
        'Kun leikataan korkeutta pitkin (ei vastakkaisten kärkien kautta), vasemmalle leikkautuu suorakulmainen kolmio ja oikealle jää suorakulmainen puolisuunnikas (jos leikkaus osuu vastakkaisiin kärkiin, saadaan kaksi suorakulmaista kolmiota).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, 'Kun neliön muotoinen paperi leikataan kerran vastakkaisten sivujen keskipisteiden kautta, mitkä kaksi kuviota saadaan?',
        'Kaksi täysin samanlaista suorakulmiota', ['Kaksi neliötä', 'Kaksi kolmiota', 'Kaksi neljäkästä'],
        'Leveys puolittuu ja pituus pysyy samana, joten saadaan aina kaksi täysin samanlaista suorakulmiota, joiden pituus on 2 kertaa leveys.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'Kun kaksi täysin samanlaista "puolisuunnikasta" käännetään ja liitetään yhteen, mikä nelikulmio niistä varmasti muodostuu?',
        'Suunnikas', ['Neliö', 'Neljäkäs', 'Viisikulmio'],
        'Kahdesta yhtenevästä puolisuunnikkaasta, joista toinen käännetään ylösalaisin, muodostuu aina suunnikas (suorakulmaisista puolisuunnikkaista voidaan muodostaa myös suorakulmio).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, 'Kun "säännöllinen kuusikulmio" jaetaan yhdistämällä keskipiste sen kaikkiin 6 kärkeen, kuinka monta täysin samanlaista tasasivuista kolmiota saadaan?',
        '6 lukua', ['3', '4 lukua', '8 kpl'],
        'Säännöllinen kuusikulmio jakautuu keskipisteestä 6 yhtenevään tasasivuiseen kolmioon (jokainen keskuskulma on 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, 'Kun suuri neliö leikataan useammaksi "täysin samankokoiseksi" pieneksi neliöksi, kuinka monta pientä neliötä vähintään saadaan?',
        '4 lukua', ['2 kpl', '3', '6 lukua'],
        '2 × 2 = 4 samanlaista pientä neliötä (2 tai 3 pienestä neliöstä ei voi muodostaa neliötä!).', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'Kun kaksi täysin samanlaista "suorakulmaista puolisuunnikasta" käännetään ja yhdistetään vinon kyljen kohdalta, mikä kuvio niistä varmasti muodostuu?',
        'Suorakulmio (tai neliö)', ['Neljäkäs', 'Kolmio', 'Viisikulmio'],
        'Suorakulmaisessa puolisuunnikkaassa on jo kaksi suoraa kulmaa; kun vinot kyljet asetetaan vastakkain, kaikki neljä kulmaa ovat suoria, joten muodostuu aina suorakulmio (erikoistapauksessa neliö).', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'Kun neljäkäs leikataan "molempia lävistäjiä" pitkin, kuinka monta ja minkä tyyppistä kolmiota saadaan?',
        '4 täysin samanlaista suorakulmaista kolmiota', ['4 tasasivuista kolmiota', '2 tasakylkistä kolmiota', '4 tylppäkulmaista kolmiota'],
        'Neljäkkään lävistäjät ovat kohtisuorassa toisiaan vastaan ja puolittavat toisensa, joten leikkaamalla saadaan aina 4 yhtenevää suorakulmaista kolmiota!', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, 'Kun kolmio leikataan kerran kannan suuntaista suoraa pitkin, se jakautuu pieneksi kolmioksi ja miksi muuksi kuvioksi?',
        'Puolisuunnikas', ['Suunnikas', 'Suorakulmio', 'Neljäkäs'],
        'Leikkauslinja on kannan suuntainen, joten alemmassa nelikulmiossa on vain yksi pari yhdensuuntaisia vastakkaisia sivuja — se on siis puolisuunnikas!', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, 'Mitä tasokuvioita perinteinen kiinalainen "tangram"-palapeli sisältää?',
        '5 tasakylkistä suorakulmaista kolmiota, 1 neliö ja 1 suunnikas',
        ['4 kolmiota, 2 neliötä ja 1 puolisuunnikas', '5 tasasivuista kolmiota, 1 suorakulmio ja 1 neljäkäs', '6 kolmiota ja 1 neliö'],
        'Tangramissa on yhteensä 7 palaa: 2 suurta, 1 keskikokoinen ja 2 pientä tasakylkistä suorakulmaista kolmiota + 1 neliö + 1 suunnikas.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, 'Kun kolmion muotoisesta paperista "leikataan yksi kulma pois" suoraa viivaa pitkin, kuinka monta sivua jäävässä paperissa voi enintään olla (mikä monikulmio se on)?',
        'Nelikulmio (4 sivua)', ['Kolmio (3 sivua)', 'Viisikulmio (5 sivua)', 'Kuusikulmio (6 sivua)'],
        'Kulman pois leikkaaminen muuttaa 1 alkuperäisen kärjen 2 uudeksi kärjeksi, joten 3 sivusta tulee 4 sivua (nelikulmio); jos leikkaus kulkee vastakkaisen kärjen kautta, kuvio jää kolmioksi.',
        { mode: 'mc', trap: 'Kulman pois leikkaaminen lisääkin yhden sivun' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, 'Kun suorakulmion muotoisesta paperista "leikataan yhdellä leikkauksella" yksi kulma pois suoraa viivaa pitkin, kuinka monikulmainen jäljelle jäävä osa voi enintään olla?',
        'Viisikulmio', ['Kolmio', 'Nelikulmio', 'Kuusikulmio'],
        'Kun kulma leikataan vierekkäisten sivujen välistä, 4 kulmasta vähenee 1 ja tulee 2 lisää = 5 kulmaa (viisikulmio)! Leikkaustavasta riippuen voidaan saada kolmio, nelikulmio tai viisikulmio.',
        { mode: 'mc', trap: 'Suorakulmiosta tulee yhdellä leikkauksella enintään viisikulmio' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, 'Kuinka monta täysin samanlaista "tasasivuista kolmiota" tarvitaan vähintään, jotta niistä voidaan koota "puolisuunnikas" ilman päällekkäisyyksiä?',
        '3', ['2 kpl', '4 lukua', '6 lukua'],
        '2 tasasivuista kolmiota muodostaa "neljäkkään" (kaksi paria yhdensuuntaisia sivuja); tarvitaan 3 kolmiota (oikeinpäin, ylösalaisin, oikeinpäin vierekkäin), jotta saadaan tasakylkinen puolisuunnikas, jossa on vain yksi pari yhdensuuntaisia sivuja!',
        { mode: 'mc', trap: '2 muodostaa neljäkkään eikä puolisuunnikasta, tarvitaan 3' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'Kun kaksi täysin samanlaista suorakulmiota yhdistetään neliöksi ja kummankin suorakulmion leveys on ' + w + ' cm, kuinka monta cm kummankin suorakulmion pituuden täytyy olla?',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        'Kun kaksi leveyttä asetetaan vierekkäin, niistä tulee uuden neliön sivu (2 × ' + w + ' = ' + (2 * w) + ' cm), joten alkuperäisen pituuden täytyy olla tasan 2 kertaa leveys!',
        { mode: 'fill', trap: 'Kahden suorakulmion yhdistäminen neliöksi edellyttää: pituus = 2 × leveys' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'Suorakulmion muotoisen paperin pituus on 18 cm ja leveys 12 cm. Jäljelle jäävästä paperista leikataan joka kerta "suurin mahdollinen neliö", kunnes koko paperi on leikattu loppuun. Kuinka monta neliötä saadaan yhteensä?',
        '3', ['2 kpl', '4 lukua', '6 lukua'],
        '1. kerralla leikataan 1 kpl 12 × 12 (jäljelle jää 12 × 6); 2. ja 3. kerralla 12 × 6 leikataan tasan kahdeksi 6 × 6 neliöksi, yhteensä 1 + 2 = 3 neliötä!',
        { mode: 'fill', trap: 'Suurimman neliön leikkaaminen vaihe vaiheelta' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, 'Kun "minkä tahansa muotoinen" puolisuunnikas leikataan kerran yhtä lävistäjää pitkin, mitkä kaksi kuviota siitä aina saadaan?',
        'Kaksi kolmiota (pinta-alat eivät yleensä ole yhtä suuret)', ['Kaksi täysin samanlaista kolmiota', 'Kolmio ja suunnikas', 'Kaksi pientä puolisuunnikasta'],
        'Puolisuunnikkaan ylä- ja alakanta ovat eri pituiset, joten lävistäjällä jaetuilla kahdella kolmiolla on sama korkeus mutta eri kannat — ne ovat siis kaksi erisuuruista kolmiota!',
        { mode: 'mc', trap: 'Luullaan virheellisesti, että puolisuunnikkaan lävistäjä jakaa sen kahteen yhtenevään kolmioon' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(Pohdintatehtävä) 4 täysin samanlaista suorakulmiota (jokaisen pituus ' + L + ' cm ja leveys ' + W + ' cm) asetetaan tuulimyllyn muotoon päästä päähän niin, että ne muodostavat suuren neliön, jonka sivun pituus on (' + L + ' + ' + W + ') cm, ja keskelle jää tyhjä pieni neliö. Mikä on tämän pienen neliön pinta-ala (cm²)?',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        'Keskellä olevan tyhjän pienen neliön sivu = pituus - leveys = ' + L + ' − ' + W + ' = ' + holeS + ' cm, pinta-ala = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm² (voidaan myös laskulla ' + bigS + '² − 4×' + L + '×' + W + ' tarkistaa).',
        { mode: 'word', trap: 'Tuulimyllykuviossa keskimmäisen tyhjän neliön sivu on pituus miinus leveys' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(Pohdintatehtävä) 12 kappaleesta pientä neliötä (sivu 1 cm) kootaan ehjä suuri suorakulmio käyttämällä kaikki palat. Millä kokoamistavalla saadaan "lyhin piiri"? Kuinka monta cm on tämä lyhin piiri?',
        '3 cm × 4 cm, piiri 14 cm', ['2 cm × 6 cm, piiri 16 cm', '1 cm × 12 cm, piiri 26 cm', '3 cm × 4 cm, piiri 12 cm'],
        '12 = 1 × 12 (piiri 26) = 2 × 6 (piiri 16) = 3 × 4 (piiri 14); mitä lähempänä neliötä muoto on, sitä lyhyempi on piiri!',
        { mode: 'mc', trap: 'Saman pinta-alan kuvioissa pituuden ja leveyden ollessa lähempänä toisiaan piiri on lyhyempi' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Katso oheista neliötä. Kuinka monta symmetria-akselia sillä on yhteensä?',
        '4 sivua', ['2 sivua', '1 sivu', '8 kpl'],
        'Neliöllä on vaakasuora, pystysuora ja kaksi lävistäjää, yhteensä 4 symmetria-akselia.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Katso oheista suorakulmiota (pituus ja leveys eri suuret). Kuinka monta symmetria-akselia sillä on yhteensä?',
        '2 sivua', ['4 sivua', '1 sivu', '0 sivua'],
        'Suorakulmiolla on vain 2 symmetria-akselia: vaakasuora ja pystysuora keskiviiva (lävistäjää pitkin taitettuna puoliskot eivät osu päällekkäin!).',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Katso oheista tasasivuista kolmiota. Kuinka monta symmetria-akselia sillä on yhteensä?',
        '3 sivua', ['1 sivu', '2 sivua', '6 kpl'],
        'Tasasivuisen kolmion kaikki kolme korkeutta ovat symmetria-akseleita, yhteensä 3 kpl.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Katso oheista tavallista tasakylkistä kolmiota (ei tasasivuinen). Kuinka monta symmetria-akselia sillä on yhteensä?',
        '1 sivu', ['2 sivua', '3 sivua', '0 sivua'],
        'Vain 1 suora on symmetria-akseli: se, joka kulkee huippukulmasta kohtisuoraan kannan keskipisteeseen.',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Katso oheista tavallista neljäkästä (ei neliö). Kuinka monta symmetria-akselia sillä on yhteensä?',
        '2 sivua', ['4 sivua', '1 sivu', '0 sivua'],
        'Neljäkkään 2 lävistäjää ovat sen 2 symmetria-akselia.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Katso oheista säännöllistä viisikulmiota. Kuinka monta symmetria-akselia sillä on yhteensä?',
        '5 kpl', ['1 sivu', '2 sivua', '10 kpl'],
        'Säännöllisessä n-kulmiossa on aina n symmetria-akselia, joten säännöllisessä viisikulmiossa niitä on 5.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Katso oheista säännöllistä kuusikulmiota. Kuinka monta symmetria-akselia sillä on yhteensä?',
        '6 kpl', ['3 sivua', '2 sivua', '12 kpl'],
        'Säännöllisessä kuusikulmiossa on 3 vastakkaisten kärkien välistä suoraa + 3 vastakkaisten sivujen keskipisteiden välistä suoraa = 6 symmetria-akselia.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, 'Kuinka monta symmetria-akselia ympyrällä on yhteensä?',
        'Äärettömän monta', ['1 sivu', '2 sivua', '4 sivua'],
        'Mikä tahansa keskipisteen kautta kulkeva suora (halkaisijan suora) on ympyrän symmetria-akseli, joten niitä on äärettömän monta!', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, 'Mikä seuraavista isoista kirjaimista on "peilisymmetrinen kuvio"? (Arvioidaan tavallisen painokirjaimen mukaan)',
        good, ['F', 'N', 'Z'],
        'Kirjaimessa ' + good + ' taittuu pystysuoraa keskiviivaa pitkin täysin päällekkäin; kirjaimilla F, N ja Z ei ole yhtään symmetria-akselia (N:llä ja Z:lla on vain kiertosymmetria).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', 'päivää', '大', 'Su']);
      return H.mkQ(1, 'Mikä seuraavista kiinalaisista merkeistä (tasapainoisella painokirjasimella) on peilisymmetrinen kuvio?',
        good, ['水', '心', '少'],
        '"' + good + '" taittuu pystysuoraa keskiviivaa pitkin vasen ja oikea puoli täysin päällekkäin, joten se on peilisymmetrinen merkki.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, 'Kuinka monta symmetria-akselia "puoliympyrällä" on yhteensä?',
        '1 sivu', ['2 sivua', '0 sivua', 'Äärettömän monta'],
        'Vain se 1 keskiviiva, joka puolittaa halkaisijan kohtisuoraan, on puoliympyrän symmetria-akseli (älä sekoita ympyrään ja vastaa äärettömän monta!).', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, 'Kuinka monta symmetria-akselia "tasakylkisellä puolisuunnikkaalla" on yhteensä?',
        '1 sivu', ['2 sivua', '0 sivua', '4 sivua'],
        'Tasakylkisellä puolisuunnikkaalla on vain 1 pystysuora symmetria-akseli, joka yhdistää ylä- ja alakannan keskipisteet.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, 'Katso oheista tavallista suunnikasta (sivut eivät ole kaikki yhtä pitkiä, ei suoria kulmia). Kuinka monta symmetria-akselia sillä on yhteensä? (Erittäin yleinen kompa!)',
        '0 kpl (se ei ole peilisymmetrinen kuvio)', ['2 sivua', '1 sivu', '4 sivua'],
        'Tavallista suunnikasta ei voida taittaa minkään suoran suhteen niin, että puoliskot osuisivat täysin päällekkäin! Sillä on 0 symmetria-akselia (älä sekoita kiertosymmetriaan tai suorakulmioon!).',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: 'Luullaan virheellisesti, että suunnikkaalla on 2 symmetria-akselia' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'Leo sanoo: "Suorakulmion lävistäjä jakaa suorakulmion kahteen samanlaiseen kolmioon, joten lävistäjä on myös suorakulmion symmetria-akseli." Onko hänen väitteensä oikein?',
        'Väärin, lävistäjää pitkin taitettuna kaksi kolmiota eivät osu täysin päällekkäin',
        ['Oikein, koska molempien puoliskojen pinta-alat ovat yhtä suuret', 'Oikein, suorakulmiolla on yhteensä 4 symmetria-akselia', 'Väärin, suorakulmiolla on vain 1 symmetria-akseli'],
        'Yhtä suuri pinta-ala ei tarkoita, että puoliskot osuvat taitettaessa päällekkäin! Kun suorakulmio taitetaan lävistäjää pitkin, kärjet eivät kohtaa, joten lävistäjä EI ole symmetria-akseli (neliöllä sen sijaan on).',
        { mode: 'mc', trap: 'Suorakulmion lävistäjää luullaan virheellisesti symmetria-akseliksi' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, 'Millä seuraavista painetuista suuraakkosista on sekä vaaka- että pystysuora symmetria-akseli (yhteensä 2 symmetria-akselia)?',
        good, ['A', 'E', 'S'],
        'Kirjaimessa ' + good + ' pysyy täsmälleen samanlaisena sekä vaaka- että pystysuunnassa taitettuna (2 symmetria-akselia); kirjaimilla A ja E on vain 1 symmetria-akseli ja kirjaimella S on 0!',
        { mode: 'mc', trap: 'Kirjaimia S, N ja Z luullaan helposti peilisymmetrisiksi' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, 'Neliönmuotoinen paperi taitetaan kahtia kerran, ja taitereunaan leikataan puoliympyrän muotoinen pala. Kun paperi avataan kokonaan, minkä muotoinen reikä keskelle syntyy?',
        'Ympyrä', ['Puoliympyrä', 'Neliö', 'Kolmio'],
        'Kun kerran kahtia taitettu paperi avataan, kaksi puoliympyrää yhdistyvät symmetrisesti taitetta pitkin kokonaiseksi ympyräksi!',
        { mode: 'mc', trap: 'Taitetun paperin leikkaaminen ja avaaminen symmetrisesti' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, 'Järjestä seuraavat kuviot symmetria-akselien määrän mukaan suurimmasta pienimpään (pisteet saa vain täysin oikeasta järjestyksestä): yleinen suunnikas, neliö, tasakylkinen puolisuunnikas, suorakulmio.',
        'Neliö > Suorakulmio > Tasakylkinen puolisuunnikas > Yleinen suunnikas',
        ['Neliö > Suorakulmio > Yleinen suunnikas > Tasakylkinen puolisuunnikas',
         'Neliö > Tasakylkinen puolisuunnikas > Suorakulmio > Yleinen suunnikas',
         'Suorakulmio > Neliö > Tasakylkinen puolisuunnikas > Yleinen suunnikas'],
        'Symmetria-akselien määrät järjestyksessä ovat: neliö (4) > suorakulmio (2) > tasakylkinen puolisuunnikas (1) > yleinen suunnikas (0).',
        { mode: 'mc', trap: 'Nelikulmioiden järjestäminen symmetria-akselien määrän mukaan (suunnikkaalla 0)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, 'Peilisymmetrisessä kuviossa pisteet A ja B ovat toistensa peilikuvapisteitä. Jos pisteen A kohtisuora etäisyys symmetria-akselista on ' + d + ' cm, kuinka monta cm on pisteiden A ja B välinen etäisyys?',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        'Peilikuvapisteet ovat symmetria-akselin vastakkaisilla puolilla yhtä kaukana akselista, joten janan AB pituus = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: 'Peilikuvapisteiden välinen etäisyys on kaksinkertainen etäisyyteen symmetria-akselista' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(Pohdintatehtävä) Neliönmuotoinen paperi taitetaan ensin sivusuunnassa kahtia ja sitten pystysuunnassa kahtia (yhteensä kaksi taitosta). Sen jälkeen taitteettomasta kulmasta leikataan pieni kolmio pois. Mitä paperille tapahtuu, kun se avataan kokonaan?',
        'Jokaisesta neljästä ulkokulmasta puuttuu pieni kolmio (kuviosta tulee kahdeksankulmio)',
        ['Keskelle syntyy neljäkkään muotoinen reikä', 'Vain kahdesta kulmasta puuttuu kolmio', 'Keskelle syntyy neljä pientä reikää'],
        'Taitteeton kulma vastaa avatun neliön neljää ulkokulmaa, joten kaikki neljä kulmaa leikkautuvat pois. Jos leikataan kahden taitteen leikkauskohdasta (keskikulmasta), keskelle syntyy neljäkkään muotoinen reikä!',
        { mode: 'mc', trap: 'Kahdesti taitetun paperin ulkokulman vs. keskikulman leikkaaminen' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(Sanallinen tehtävä) Peilisymmetrinen kuusikulmio jaetaan pystysuoralla symmetria-akselilla kahteen yhtä suureen puoliskoon. Vasemman puoliskon ulkoreunan (ilman itse symmetria-akselia) kolmen sivun pituudet ovat ' + top + ' cm, ' + side + ' cm ja ' + bot + ' cm. Kuinka monta cm on koko symmetrisen kuvion piiri?',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        'Vasen ja oikea puoli ovat täysin symmetriset, joten oikean puoliskon ulkoreunan pituus on sama kuin vasemman: (' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: 'Itse symmetria-akseli on kuvion sisällä, eikä sitä lasketa mukaan piiriin' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['satukirja', 'Sarjakuvakirjat', 'Tiedekirjat', 'Tietosanakirjat', 'Historiakirjat'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, 'Kirjojen määrä') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, 'Oheisen pylväsdiagrammin mukaan kuinka monta kirjaa kirjastossa on luokassa "' + b.cats[idx] + '"?',
        b.vals[idx] + ' kirjaa', [(b.vals[idx] / 10) + ' kirjaa', (b.vals[idx] + 10) + ' kirjaa', (b.vals[idx] - 10) + ' kirjaa'],
        'Pystyakselin yksi ruutu vastaa 10 kirjaa, ' + b.cats[idx] + ' kattaa ' + (b.vals[idx] / 10) + ' väliä = ' + b.vals[idx] + ' kirjaa.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, 'Oheisessa pylväsdiagrammissa pystyakselin 1 ruutu vastaa 50 kirjaa. Kuinka monta kirjaa on luokassa "' + b.cats[idx] + '"?',
        b.vals[idx] + ' kirjaa', [(b.vals[idx] / 50) + ' kirjaa', (b.vals[idx] + 50) + ' kirjaa', (b.vals[idx] / 5) + ' kirjaa'],
        b.cats[idx] + ' Kohdista pystyakselille arvoon ' + b.vals[idx] + ' kirjaa.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, 'Oheisen pylväsdiagrammin mukaan kuinka monta kirjaa on luokassa "' + b.cats[idx] + '"?',
        b.vals[idx] + ' kirjaa', [(b.vals[idx] / 100) + ' kirjaa', (b.vals[idx] / 10) + ' kirjaa', (b.vals[idx] + 100) + ' kirjaa'],
        'Pystyakselin 1 ruutu vastaa 100 kirjaa, joten määrä on ' + b.vals[idx] + ' kirjaa.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, 'Tarkastele oheista pylväsdiagrammia. Kuinka monta kirjaa pystyakselin 1 suuri ruutu vastaa?',
        step + ' kirjaa', [(step * 2) + ' kirjaa', (step / 2) + ' kirjaa', (step * 5) + ' kirjaa'],
        'Katso pystyakselilta asteikon ensimmäinen viiva nollan yläpuolella: se on ' + step + ', joten yksi väli vastaa ' + step + ' kirjaa.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, 'Kuinka monta kirjaa on erotus oheisen diagrammin suurimman ja pienimmän kirjamäärän välillä?',
        diff + ' kirjaa', [(mx + mn) + ' kirjaa', mx + ' kirjaa', (diff / step) + ' kirjaa'],
        'Eniten ' + mx + ' kirjaa - vähiten ' + mn + ' kirjaa = ' + diff + ' kirjaa.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Kuinka monta kirjaa näitä neljää lajia on oheisen diagrammin mukaan yhteensä?',
        sum + ' kirjaa', [(sum - b.vals[0]) + ' kirjaa', (sum + step) + ' kirjaa', (sum / step) + ' kirjaa'],
        'Yhteensä = ' + b.vals.join(' + ') + ' = ' + sum + ' kirjaa.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, 'Ennen sellaisen pylväsdiagrammin piirtämistä, jossa 1 ruutu vastaa 10:tä, pyöristä luku "' + n + '" lähimpään kymmeneen. Mikä on tulos?',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        'Katso ykkösten numeroa ja pyöristä lähimpään kymmeneen: ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, 'Ennen sellaisen pylväsdiagrammin piirtämistä, jossa 1 ruutu vastaa 100:aa, pyöristä luku "' + n + '" lähimpään sataan. Mikä on tulos?',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        'Katso kymmenien numeroa (5 tai suurempi pyöristyy ylöspäin, alle 5 alaspäin): ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, 'Pylväsdiagrammissa, jossa 1 ruutu vastaa ' + step + ' henkilöä, halutaan esittää ' + val + ' henkilöä. Kuinka monta ruutua korkea pylväs pitää piirtää?',
        grids + ' ruutua', [(grids * 2) + ' ruutua', (grids + 1) + ' ruutua', (val / 10) + ' ruutua'],
        val + ' ÷ ' + step + ' = ' + grids + ' ruutua.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, 'Oheisen diagrammin mukaan kuinka monta kirjaa on luokissa "' + b.cats[0] + '” ja ” ' + b.cats[2] + '" yhteensä?',
        sum + ' kirjaa', [Math.abs(b.vals[0] - b.vals[2]) + ' kirjaa', (sum + 50) + ' kirjaa', (b.vals[1] + b.vals[3]) + ' kirjaa'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' kirjaa.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, 'Jos neljä tilastoarvoa ovat 280, 420, 590 ja 710, ja pylväsdiagrammin pystyakselilla on vain 8 ruutua korkeutta, mikä asteikko sopii parhaiten?',
        '1 ruutu vastaa 100', ['1 ruutu vastaa 10', '1 ruutu vastaa 20', '1 ruutu vastaa 50'],
        'Suurin arvo on 710, joten 8 ruutuun on mahduttava vähintään 800: 8 × 100 = 800 (jos 1 ruutu vastaa 50, maksimi on vain 400, mikä ei riitä!).', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['maanantai', 'tiistai', 'keskiviikko', 'torstai'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, 'Kuinka moninkertainen torstain kävijämäärä on maanantain kävijämäärään verrattuna oheisen pylväsdiagrammin mukaan?',
        '4-kertainen', ['3-kertainen', '2-kertainen', '300-kertainen'],
        'Torstaina 400 kävijää ÷ maanantaina 100 kävijää = 4-kertainen.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, 'Henkilömäärä') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['omena', 'appelsiini', 'päärynä', 'viinirypäle'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, 'Oheisessa diagrammissa (1 suuri ruutu pystyakselilla vastaa 100 kappaletta) tuotteen "' + cats[idx] + '" pylväs päättyy täsmälleen kahden vaakaviivan puoliväliin (puoli ruutua). Kuinka monta kappaletta se vastaa?',
        vals[idx] + ' kpl', [(vals[idx] - 45) + ' kpl', (vals[idx] + 50) + ' kpl', (vals[idx] - 50) + ' kpl'],
        '1 ruutu vastaa 100 kappaletta, joten puoli ruutua vastaa 50 kappaletta (ei 5 kappaletta!), ' + cats[idx] + ' on ' + vals[idx] + ' omenaa.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Kappalemäärä'), trap: 'Suuren asteikon puolen ruudun lukeminen virheellisesti 5:ksi tai 0.5:ksi' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, 'Kun piirretään pylväsdiagrammi, jossa 1 ruutu vastaa 50:tä, mihin arvoon luku "' + pack[0] + '" tulisi pyöristää lähimpään viiteenkymmeneen?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Vertaa luvun ' + pack[0] + ' etäisyyttä sitä edeltävään ja seuraavaan luvun 50 monikertaan; lähimpänä on ' + pack[1] + '。',
        { mode: 'mc', trap: 'Pyöristäminen lähimpään luvun 50 monikertaan (ei kymmeniin tai satoihin)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, 'Pyöristä luku "' + n + '" lähimpään kymmeneen. Mikä on tulos? (Varo ketjutettua muistinumeroa!)',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        'Ykkösten numero on vähintään 5, joten kymmeniin lisätään 1. Kymmenissä 9 + 1 = 10, joten satoihin siirtyy vielä 1, ja tulokseksi saadaan ' + ans + '!',
        { mode: 'fill', trap: 'Ketjutettu pyöristys ylöspäin numeron 9 kohdalla' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['pikkubussi', 'bussi', 'Metro', 'Kävely'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, 'Oheinen pylväsdiagrammi kuvaa oppilaiden koulumatkojen kulkutapoja. Kuinka suuri osa (murtolukuna supistettuna) haastatelluista oppilaista kulkee metrolla?',
        '2/5', ['1/2', '3/10', '2/3'],
        'Oppilaita yhteensä = 50 + 150 + 200 + 100 = 500; metrolla kulkee 200 oppilasta, eli osuus on 200/500 = 2/5.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, 'Henkilömäärä'), trap: 'Kokonaismäärän laskemisen tai murtoluvun supistamisen unohtaminen diagrammin lukemisen jälkeen' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['Luokka A', 'Luokka B', 'Luokka C'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, 'Oheisessa diagrammissa näkyvät 4.-luokkien A, B ja C keräämät rahasummat. Kaikki neljä luokkaa (A, B, C ja D) keräsivät yhteensä ' + tot + ' euroa. Kuinka monta euroa keräsi diagrammista puuttuva luokka D?',
        dVal + ' €', [(tot - v[0] - v[1]) + ' €', (dVal + 50) + ' €', (v[0] + v[1] + v[2]) + ' €'],
        'Luokat A, B ja C yhteensä = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' euroa; luokka D = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' euroa.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, 'Summa (euroa)'), trap: 'Puuttuvan pylvään arvon laskeminen käänteisesti' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['Tammikuu', 'Helmikuu', 'Maaliskuu', 'Huhtikuu'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, 'Kuinka monta kappaletta myytiin yhteensä oheisen diagrammin mukaan niissä kuukausissa, joissa myynti oli alle 250 kappaletta?',
        '350 kpl', ['650 kpl', '1000 kpl', '200 kpl'],
        'Alle 250 kpl myytiin tammikuussa (150) ja maaliskuussa (200), yhteensä 150 + 200 = 350 kpl.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Kappalemäärä'), trap: 'Vain ehdon täyttävien kuukausien yhteenlaskeminen' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['suklaa', 'Mansikka', 'Matcha', 'Vanilja'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(Laskutehtävä) Oheinen diagrammi esittää jäätelöbaarin viikon aikana myymiä jäätelöannoksia neljästä eri mausta. Jokainen annos maksaa ' + price + ' euroa. Kuinka monta euroa jäätelöbaari sai tällä viikolla myydyistä jäätelöistä yhteensä?',
        tot.toLocaleString('en-US') + ' €',
        [(250 * price).toLocaleString('en-US') + ' €', (700 + price) + ' €', ((700 - 100) * price).toLocaleString('en-US') + ' €'],
        'Annoksia yhteensä = 200 + 150 + 100 + 250 = 700 annosta; kokonaistulot = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' euroa.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'Annokset (kpl)'), trap: 'Suurten lukujen lukeminen pylväsdiagrammista ja kertominen yksikköhinnalla' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(Pohdintatehtävä) Koulun kävijämäärä pyöristettiin lähimpään sataan ja piirrettiin pylväsdiagrammiin lukuna ' + r + ' kävijää. Mikä on suurin ja mikä pienin mahdollinen todellinen kävijämäärä?',
        'Eniten ' + maxOrig + ' kävijää, vähintään ' + minOrig + ' henkeä',
        ['Eniten ' + (r + 50) + ' kävijää, vähintään ' + (r - 50) + ' henkeä',
         'Eniten ' + (r + 40) + ' kävijää, vähintään ' + (r - 40) + ' henkeä',
         'Eniten ' + (r + 49) + ' kävijää, vähintään ' + (r - 49) + ' henkeä'],
        'Lähimpään sataan pyöristettäessä katsotaan kymmeniä: pienin on ' + minOrig + ' (kymmenet 5 pyöristyy ylöspäin luvuksi ' + r + '); suurin on ' + maxOrig + ' (kymmenet 4 pyöristyy alaspäin luvuksi ' + r + ', ei ' + (r + 50) + '!)。',
        { mode: 'mc', trap: 'Pyöristetyn luvun ala- ja ylärajan päättely (+49 / -50)' });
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
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512; 64 × 40 = 2560; 512 + 2560 = 3072. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","2-numeroisen luvun kertominen 2-numeroisella luvulla muistinumeroineen",null],[1,"70 × 136 = ?","9520",[],"Laske ensin 7 × 136 = 952 ja lisää sitten yksi 0 loppuun, jolloin saadaan 9520. | Arvosteluohje: Loppuun kuuluvan 0:n pois jättäminen antaa 0 pistettä.","fill","3-numeroisen luvun kertominen 10:n monikerralla (loppunolla)",null],[2,"Käytä näppärää kertolaskumenetelmää ja täydennä puuttuvat luvut: 32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4, 4000",[],"Jaa 32 tekijöihin 4 × 8, laske ensin 8 × 125 = 1000 ja kerro sitten 4:llä, jolloin saadaan 4000. | Arvosteluohje: 1 piste kummastakin kohdasta.","fill","Kertolaskun liitännäislaki (luvun 1000 muodostaminen)",null],[1,"Chi Chung säästää $45 joka kuukausi. Hän käyttää kaikki yhden vuoden säästönsä kauko-ohjattavan auton ostamiseen. Kuinka paljon kauko-ohjattava auto maksaa?","$540",[],"Vuodessa on 12 kuukautta.\nKauko-ohjattavan auton hinta: 45 × 12 = 540 (dollaria)\nVastaus: Kauko-ohjattava auto maksaa $540. | Arvosteluohje: Laskulauseke, vastaus ja lopetuslause vaaditaan.","word","Piilotettu suure: 1 vuosi = 12 kuukautta",null],[1,"24 tuntia auki olevan lähikaupan keskimääräinen myynti on $265 tunnissa. Mikä on tämän lähikaupan kokonaismyynti 'puolessa vuorokaudessa'?","$3180",[],"Vuorokaudessa on 24 tuntia, joten puoli vuorokautta on 12 tuntia.\nPuolen vuorokauden myynti: 265 × 12 = 3180 (dollaria)\nVastaus: Puolen vuorokauden kokonaismyynti on $3180. | Arvosteluohje: Kertominen 24:llä ('puoli vuorokautta' väärin luettuna) antaa 0 pistettä koko tehtävästä.","word","Piilotettu suure: puoli vuorokautta = 12 tuntia",null],[1,"Kahvilan apulainen ansaitsee $55 tunnissa ja työskentelee 8 tuntia päivässä. Apulainen työskenteli viime kuussa 22 päivää. Kuinka paljon apulainen ansaitsi yhteensä?","$9680",[],"Kokonaispalkka: 55 × 8 × 22 = 440 × 22 = 9680 (dollaria)\nVastaus: Apulainen ansaitsi yhteensä $9680. | Arvosteluohje: Anna pisteet oikeasta laskulausekkeesta.","word","3 luvun peräkkäinen kertolasku palkan laskemisessa",null],[1,"Jokaisessa tuoremaidon korissa on 25 tölkkiä, ja jokaisessa tölkissä on 236 mL maitoa. Kuinka monta mL tuoremaitoa on yhteensä 4 korissa?","23600 mL",[],"Maidon kokonaismäärä: 236 × 25 × 4 = 236 × 100 = 23600 (mL)\nVastaus: 4 korissa on yhteensä 23600 mL tuoremaitoa. | Arvosteluohje: Anna pisteet oikeasta laskulausekkeesta; tulon 25 × 4 = 100 laskeminen ensin minimoi virheet.","word","3 luvun kertolasku (ryhmittely 25 × 4 = 100)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560; 756 - 560 = 196; 196 ÷ 28 = 7; joten osamäärä on 27. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Tasan menevä jakolasku 2-numeroisella jakajalla",null],[1,"943 ÷ 26 = ? (Kirjoita osamäärä ja jakojäännös)","36 … 7",[],"26 × 36 = 936; 943 - 936 = 7, joten vastaus on 36 … 7. | Arvosteluohje: Sekä osamäärän että jakojäännöksen on oltava oikein.","fill","Jakolasku 2-numeroisella jakajalla, jossa jää jakojäännös",null],[1,"689 ÷ 34 = ? (Kirjoita osamäärä ja jakojäännös)","20 … 9",[],"34 × 20 = 680 ja jakojäännös on 9. Kun kymmenien paikalle on saatu 2, lukua 9 ei voi jakaa 34:llä, joten ykkösten paikalle on laitettava 0, jolloin saadaan 20 … 9. | Arvosteluohje: Ykkösten paikan 0:n pois jättäminen (vastaus 2 … 9) antaa 0 pistettä.","fill","3-numeroisen luvun jakaminen 2-numeroisella luvulla, osamäärän ykkösten paikalla 0",null],[2,"Äiti ostaa 4 kappaleella $50 seteleitä pyyhkeitä, jotka maksavat $18 kappale. Enintään kuinka monta pyyhettä hän voi ostaa? (Näytä laskulauseke, välivaiheet, vastaus ja lopetuslause)","11 pyyhettä",[],"Pyyhkeiden enimmäismäärä: 50 × 4 ÷ 18 = 200 ÷ 18 = 11 (pyyhettä) … 2 (dollaria)\nJäljelle jäävä $2 ei riitä uuden pyyhkeen ostamiseen.\nVastaus: Hän voi ostaa enintään 11 pyyhettä. | Arvosteluohje: Alaspäin pyöristäminen antaa 11 pyyhettä; virheellinen ylöspäin pyöristäminen lukuun 12 vähentää vastauspisteen.","word","Jakojäännöslogiikka: pyöristys alaspäin ('enintään'), piilotettu kokonaissumma (4 × $50)",null],[3,"Jaa luku 490 'suurimmalla 2-numeroisella parillisella luvulla'. Osamäärä on ______.","5",[],"Suurin 2-numeroinen luku on 99 (pariton), joten suurin 2-numeroinen parillinen luku on 98; 490 ÷ 98 = 5. | Arvosteluohje: Jakaminen luvulla 99 tai 90 antaa 0 pistettä.","fill","Piilotettu tieto: suurin 2-numeroinen parillinen luku = 98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"Jaa ensin: 864 ÷ 18 = 48; vähennä sitten: 520 - 48 = 472. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Laskujärjestys: jakolasku ennen vähennyslaskua",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"Laske ensin sulkeiden sisältö: 12 × 3 = 36; jaa sitten: 216 ÷ 36 = 6; lopuksi 315 - 6 = 309. | Arvosteluohje: Sulkeiden huomiotta jättäminen ja lasku 216 ÷ 12 × 3 = 54 antaa 0 pistettä.","fill","Monivaiheinen yhdistetty laskutoimitus sulkeilla",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"Sulkeiden sisällä: 14 × 9 = 126, 126 ÷ 21 = 6; sitten 175 + 6 - 46 = 135. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Kerto- ja jakolasku sulkeissa sekä sen jälkeen yhteen- ja vähennyslasku",null],[2,"Jokaisessa mangolaatikossa on 16 mangoa ja jokaisessa kiivilaatikossa on 28 kiiviä. Täti jakaa 1 laatikon mangoja ja 2 laatikkoa kiivejä tasan 4 perheen kesken. Kuinka monta hedelmää kukin perhe saa? (Kirjoitettava yksi sulkeet sisältävä laskulauseke)","18 hedelmää",[],"Hedelmiä perhettä kohden: (16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18 (hedelmää)\nVastaus: Kukin perhe saa 18 hedelmää. | Arvosteluohje: Sulkeiden pois jättäminen (lauseke 16 + 28 × 2 ÷ 4) tekee laskulausekkeesta väärän ja antaa 0 pistettä koko tehtävästä!","word","Pakolliset sulkeet yhdistetyssä laskulausekkeessa (yhdistä ensin, jaa sitten tasan)",null],[2,"Eväsrasian alkuperäinen hinta on $38, ja Yan Yeellä on juuri tarpeeksi rahaa 3 eväsrasian ostamiseen. Tänään eväsrasiat ovat alennuksessa hintaan $29 kappale. Ostettuaan 2 eväsrasiaa alennushintaan Yan Yeellä on jäljellä $______.","56",[],"Yan Yeen rahat alussa: 38 × 3 = $114; käytetty 2 alennusrasiaan: 29 × 2 = $58; jäljellä: 114 - 58 = $56. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Alkuperäisen rahamäärän selvittäminen alkuperäisestä hinnasta ja sitten vaihtorahan laskeminen alennushinnalla",null],[2,"Pikkuveljellä on purkki, jossa on 320 hedelmämakeista. Syötyään 264 makeista hän syö loput täsmälleen kahdessa viikossa. Näiden kahden viikon aikana hän syö keskimäärin ______ makeista päivässä.","4",[],"Kaksi viikkoa = 14 päivää; jäljellä olevat makeiset = 320 - 264 = 56; syöty keskimäärin päivässä = 56 ÷ 14 = 4 makeista. | Arvosteluohje: Jakaminen 2:lla tai 7:llä antaa 0 pistettä.","fill","Vähennä ensin ja jaa sitten kahdella viikolla (14 päivällä)",null],[3,"Tiedetään, että vuosi 2008 oli karkausvuosi. Kuinka monta päivää on yhteensä viidessä vuodessa '2008, 2012, 2016, 2020, 2024'? ______","1830",[],"Kaikki viisi vuotta ovat 4:n monikertoja (kaikki ovat karkausvuosia), joissa jokaisessa on 366 päivää; päiviä yhteensä = 366 × 5 = 1830 päivää. | Arvosteluohje: Laskeminen 365 × 5 = 1825 antaa 0 pistettä.","fill","Viiden peräkkäisen karkausvuoden päivien kokonaismäärän ansa",null],[1,"Tietosanakirjasarjan alkuperäinen hinta on $420, ja kirjamessujen tarjoushinta on $355. Isoveli ja pikkuveli jakavat kustannukset tasan ostaakseen yhden sarjan tarjoushintaan. Keskimäärin kumpikin maksaa ______ dollaria ______ senttiä.","177, 50",[],"Alkuperäinen hinta $420 on ylimääräistä tietoa. 355 ÷ 2 = $177.5, mikä on 177 dollaria 50 senttiä. | Arvosteluohje: Täydet pisteet vain, jos molemmat kohdat ovat oikein; arvon $0.5 kirjoittaminen 5 sentiksi antaa 0 pistettä.","fill","Tarjouspaketin hinnan jakaminen tasan dollareina ja sentteinä (harhauttava alkuperäinen hinta)",null],[2,"Choy sum -kaali maksaa $16/kg, ja paksoi maksaa puolet choy sum -kaalin kilohinnasta. Äiti ostaa '2 kg kumpaakin', sekä choy sum -kaalia että paksoita. Kuinka paljon hänen täytyy maksaa yhteensä?","$48",[],"Paksoin kilohinta: 16 ÷ 2 = $8; Kokonaismaksu: (16 + 16 ÷ 2) × 2 = 24 × 2 = 48 (dollaria)\nVastaus: Hänen täytyy maksaa yhteensä $48. | Arvosteluohje: Ilmauksen '2 kg kumpaakin' huomiotta jättäminen ja vastaaminen $24 antaa 0 pistettä koko tehtävästä.","word","2 kg kummankin ostaminen + puoli yksikköhintaa (kaksivaiheinen lasku)",null]],"MATH-P4-03-FACTORS":[[1,"Mitkä seuraavista luvuista ovat jaollisia 3:lla? (Kirjoita kaikki oikeat kirjaimet; kaikkien on oltava oikein pisteiden saamiseksi)\nA. 1245   B. 2468   C. 5070   D. 6214","A, C",[],"A: 1+2+4+5=12 (kyllä); B: 2+4+6+8=20 (ei); C: 5+0+7+0=12 (kyllä); D: 6+2+1+4=13 (ei). | Arvosteluohje: Kaikkien on oltava oikein pisteiden saamiseksi.","fill","Jaollisuus 3:lla (numeroiden summa on 3:n monikerta); kaikki tai ei mitään",null],[1,"(a) Mikä on pienin luku, joka täytyy lisätä lukuun 782, jotta se on jaollinen 5:llä? ______; (b) Mikä on pienin luku, joka täytyy vähentää luvusta 3067, jotta se on jaollinen 10:llä? ______.","(a) 3; (b) 7",[],"(a) Lisäämällä 3 ykkösten paikalla olevaan numeroon 2 saadaan 5 (785), joka on jaollinen 5:llä; (b) Vähentämällä 7 ykkösten paikasta saadaan 0 (3060), joka on jaollinen 10:llä. | Arvosteluohje: 1 piste kummastakin kohdasta.","fill","Pienin lisättävä/vähennettävä luku 5:llä ja 10:llä jaollisuuden saavuttamiseksi",null],[2,"Kirjoita pienin 4-numeroinen pariton luku, joka on 'jaollinen 5:llä': ______","1005",[],"5:llä jaollinen luku päättyy numeroon 0 tai 5. Koska sen täytyy olla pariton, ykkösten numeron on oltava 5. Pienimmän 4-numeroisen luvun saamiseksi laita 1 tuhansien paikalle sekä 0 satojen ja kymmenien paikalle, jolloin saadaan 1005. | Arvosteluohje: Vastaukset 1000 (parillinen) tai 1025 antavat 0 pistettä.","fill","Pienin 4-numeroinen pariton luku, joka on jaollinen 5:llä",null],[2,"3-numeroinen luku '★52' on jaollinen 3:lla. Suurin mahdollinen arvo merkille ★ on ______.","8",[],"Numeroiden summan ★ + 5 + 2 = ★ + 7 on oltava 3:n monikerta. ★ voi olla 2, 5 tai 8, joten suurin on 8 (852 ÷ 3 = 284). | Arvosteluohje: Vastaaminen 2 tai 5 (ei suurin) antaa 0 pistettä.","fill","Puuttuva numero 3:lla jaollisessa 3-numeroisessa luvussa (etsi suurin)",null],[3,"4-numeroinen luku '2 □ 4 △' on jaollinen sekä 2:lla että 3:lla. Täydennä sopivat numerot niin, että tästä 4-numeroisesta luvusta tulee mahdollisimman suuri: 2 ______ 4 ______","2946",[],"Luvun maksimoimiseksi aseta ensin satojen paikalla oleva □ suurimpaan numeroon 9. Numeroiden summa on 2 + 9 + 4 + △ = 15 + △. Jotta luku on jaollinen sekä 2:lla (parillinen) että 3:lla, △:n on oltava parillinen ja tehtävä summasta 15 + △ 3:n monikerta, joten △ voi olla 0 tai 6. Suurimman ottaminen antaa 6, eli 2946. | Arvosteluohje: Vastaukset 2848 (ei jaollinen 3:lla) tai 2940 (ei suurin) antavat 0 pistettä.","fill","Suurin 4-numeroinen luku, joka on jaollinen sekä 2:lla että 3:lla",null],[2,"Mikä on suurimman ja pienimmän 3:lla jaollisen 2-numeroisen luvun erotus? ______","87",[],"Suurin 3:lla jaollinen 2-numeroinen luku on 99 ja pienin 3:lla jaollinen 2-numeroinen luku on 12; erotus on 99 - 12 = 87. | Arvosteluohje: Luvun 3 luuleminen pienimmäksi 2-numeroiseksi luvuksi (99 - 3 = 96) antaa 0 pistettä.","fill","Suurimman ja pienimmän 2-numeroisen 3:n monikerran erotus",null],[1,"Luettele kaikki luvun 24 tekijät (kaikkien on oltava oikein pisteiden saamiseksi): ______","1, 2, 3, 4, 6, 8, 12, 24",[],"Tekijäparit: 1×24, 2×12, 3×8, 4×6 — yhteensä 8 tekijää. | Arvosteluohje: Minkä tahansa tekijän pois jättäminen (erityisesti 1 tai 24) antaa 0 pistettä koko tehtävästä.","fill","Kaikkien tekijöiden luetteleminen unohtamatta lukua 1 tai lukua itseään; kaikki tai ei mitään",null],[1,"Erään luvun 7. monikerta on 63. Kaikista tämän luvun tekijöistä pienin on ______ ja suurin on ______.","1, 9",[],"Tämä luku on 63 ÷ 7 = 9. Mille tahansa positiiviselle kokonaisluvulle pienin tekijä on aina 1 ja suurin tekijä on aina luku itse (9). | Arvosteluohje: 1 piste kummastakin kohdasta.","fill","Luvun selvittäminen sen k:nnen monikerran avulla ja sen pienin sekä suurin tekijä",null],[1,"Luettele kaikki alkuluvut välillä 10 ja 25 (kaikkien on oltava oikein pisteiden saamiseksi): ______","11, 13, 17, 19, 23",[],"Tarkista yksi kerrallaan: luvuilla 11, 13, 17, 19 ja 23 on kullakin vain kaksi tekijää (1 ja luku itse); 15 = 3×5 ja 21 = 3×7 ovat yhdistettyjä lukuja. | Arvosteluohje: Kaikkien on oltava oikein pisteiden saamiseksi; oppilaat luulevat usein lukua 21 alkuluvuksi.","fill","Alkulukujen luetteleminen annetulta väliltä (15/21/27-ansan välttäminen); kaikki tai ei mitään",null],[2,"Jos P on alkuluku, mikä seuraavista väittämistä on 'VIRHEELLINEN'?","P:n täytyy olla pariton luku",["P:llä on vain kaksi tekijää","1 on luvun P tekijä","2 kertaa P on yhdistetty luku"],"2 on alkuluku, mutta 2 on parillinen luku, joten väite 'P:n täytyy olla pariton luku' on virheellinen! Kaikki muut väittämät ovat oikein. | Arvosteluohje: Anna piste vaihtoehdon 'P:n täytyy olla pariton luku' valitsemisesta.","mc","2 on ainoa parillinen alkuluku ('kaikki alkuluvut ovat parittomia' -myytin murtaminen)",null],[1,"Kun mitkä tahansa kaksi alkulukua kerrotaan keskenään, millainen luku tulon täytyy olla?","Yhdistetty luku",["Alkuluku","Parillinen luku","Pariton luku"],"Olkoot kaksi alkulukua p ja q. Niiden tulolla p×q on vähintään tekijät 1, p, q ja p×q (tai jos p = q, sillä on silti 3 tekijää: 1, p, p²), joten sen on oltava yhdistetty luku. | Arvosteluohje: Anna piste vaihtoehdon 'Yhdistetty luku' valitsemisesta.","mc","Kahden alkuluvun tulo on aina yhdistetty luku",null]],"MATH-P4-04-HCFLCM":[[1,"Etsi lukujen 18 ja 24 suurin yhteinen tekijä (syt) luettelemalla:\n(a) Kaikki luvun 18 tekijät: ______; (b) Kaikki luvun 24 tekijät: ______; (c) Lukujen 18 ja 24 syt on ______.","(a) 1, 2, 3, 6, 9, 18; (b) 1, 2, 3, 4, 6, 8, 12, 24; (c) 6",[],"Niiden yhteiset tekijät ovat 1, 2, 3 ja 6, joten suurin yhteinen tekijä (syt) on 6. | Arvosteluohje: Kaikkien tekijöiden kohdissa (a) ja (b) on oltava oikein kyseisten kohtien pisteiden saamiseksi.","fill","Suurimman yhteisen tekijän (syt) etsiminen luettelemalla",null],[1,"Etsi lukujen 24 ja 36 syt lyhyellä jakolaskulla (tekijöihin jakamalla): ______","12",[],"Jaa 24 ja 36 luvulla 2, jolloin saadaan 12 ja 18; jaa jälleen 2:lla, jolloin saadaan 6 ja 9; jaa 3:lla, jolloin saadaan 2 ja 3 (keskenään jaottomat). syt = 2 × 2 × 3 = 12. | Arvosteluohje: Anna piste oikeasta vastauksesta; oppilaat unohtavat usein jakaa viimeisellä yhteisellä tekijällä 3 ja vastaavat 4.","fill","Suurimman yhteisen tekijän (syt) etsiminen lyhyellä jakolaskulla",null],[1,"Etsi lukujen 12 ja 18 pienin yhteinen jaettava (pyj): ______","36",[],"Lukujen 12 ja 18 syt on 6 ja jäljelle jäävät osamäärät ovat 2 ja 3, joten pyj = 6 × 2 × 3 = 36. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Pienimmän yhteisen jaettavan (pyj) etsiminen lyhyellä jakolaskulla",null],[1,"Tiedetään, että 45 on luvun 9 monikerta: (a) Lukujen 9 ja 45 syt on ______; (b) Lukujen 9 ja 45 pyj on ______.","(a) 9; (b) 45",[],"Kun suurempi luku on pienemmän luvun monikerta, syt = pienempi luku (9) ja pyj = suurempi luku (45). | Arvosteluohje: 1 piste kummastakin kohdasta.","fill","Oikotie syt:ään ja pyj:hin, kun toinen luku on toisen monikerta",null],[1,"(a) Lukujen 8 ja 9 syt on ______; (b) Lukujen 8 ja 9 pyj on ______.","(a) 1; (b) 72",[],"Kaksi peräkkäistä positiivista kokonaislukua (8 ja 9) ovat keskenään jaottomia: niiden syt on 1 ja pyj on niiden tulo 8 × 9 = 72. | Arvosteluohje: 1 piste kummastakin kohdasta; oppilaat kirjoittavat usein 0 keskenään jaottomien lukujen syt:ksi.","fill","Keskenään jaottomat luvut: syt = 1 ja pyj = tulo",null],[1,"Lukujen 14 ja 9 ensimmäinen yhteinen monikerta (pyj) on 126. Niiden kolmas yhteinen monikerta on ______.","378",[],"Kaikki yhteiset monikerrat ovat pyj:n monikertoja, joten kolmas yhteinen monikerta = 126 × 3 = 378. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","k:nnen yhteisen monikerran löytäminen pyj:n avulla",null],[2,"Bussilinja A lähtee 12 minuutin välein ja bussilinja B lähtee 15 minuutin välein. Molemmat bussilinjat lähtevät yhdessä klo 8:00 aamulla. Ne lähtevät seuraavan kerran yhdessä klo ______ : ______ aamulla.","9:00 aamulla (9 h 0 min)",[],"Lukujen 12 ja 15 pyj on 60 minuuttia (eli 1 tunti); klo 8:00 + 1 tunti = klo 9:00 aamulla. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Arjen pyj-sovellus: bussien lähteminen samaan aikaan",null],[2,"Opettajalla on 30 lyijykynää ja 45 pyyhekumia. Hän haluaa pakata kaikki kirjoitustarvikkeet tasan useisiin samanlaisiin lahjapakkauksiin niin, ettei mitään jää yli. Enintään kuinka monta lahjapakkausta voidaan tehdä? ______","15",[],"Lahjapakkausten enimmäismäärä on lukujen 30 ja 45 syt = 15 pakkausta (jokaisessa on 2 lyijykynää ja 3 pyyhekumia). | Arvosteluohje: syt:n ja pyj:n sekoittaminen ja vastaaminen 90 antaa 0 pistettä.","fill","Arjen syt-sovellus: samanlaisten lahjapakkausten enimmäismäärä",null],[3,"Kahden luvun syt on 6 ja niiden pyj on 36. Tiedetään, että toinen luvuista on 12. Toinen luku on ______.","18",[],"Käytetään ominaisuutta 'Ensimmäinen luku × Toinen luku = syt × pyj': 6 × 36 = 216, joten toinen luku = 216 ÷ 12 = 18. Tarkistus: syt(12, 18) = 6, pyj(12, 18) = 36. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Tuntemattoman luvun etsiminen syt:n ja pyj:n avulla",null]],"MATH-P4-06-IMPROPER":[[1,"Mikä seuraavista murtoluvuista 'EI' ole epämurtoluku?","7/8",["8/8","19/7","15/6"],"Epämurtoluvussa osoittaja on suurempi tai yhtä suuri kuin nimittäjä (joten myös 8/8 on epämurtoluku). Vain luvussa 7/8 osoittaja on pienempi kuin nimittäjä, joten se on aito murtoluku. | Arvosteluohje: Anna piste luvun 7/8 valitsemisesta; oppilaat luulevat usein lukua 8/8 aidoksi murtoluvuksi.","mc","Murtoluku, jonka osoittaja on yhtä suuri kuin nimittäjä (8/8), on epämurtoluku",null],[1,"Muunna sekaluku 12 5/8 epämurtoluvuksi: ______","101/8",[],"Osoittaja = 12 × 8 + 5 = 96 + 5 = 101; nimittäjä pysyy 8:na, joten saadaan 101/8. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Sekaluvun muuntaminen epämurtoluvuksi",null],[1,"Muunna epämurtoluku 42/8 sekaluvuksi supistetussa muodossa: ______","5 1/4",[],"42 ÷ 8 = 5 … 2, mikä on 5 2/8. Jaa osoittaja ja nimittäjä 2:lla supistaaksesi muotoon 5 1/4. | Arvosteluohje: Supistamatta jättäminen (vastaus 5 2/8) vähentää pisteitä tai antaa 0 pistettä (tiukka P4+-sääntö!).","fill","Epämurtoluvun muuntaminen sekaluvuksi supistetussa muodossa",null],[1,"Vertaile ja täydennä '>', '<' tai '=': (a) 6 ___ 48/8; (b) 13/13 ___ 5/6.","(a) =; (b) >",[],"(a) 48 ÷ 8 = 6, joten ne ovat yhtä suuret; (b) 13/13 = 1, joka on suurempi kuin aito murtoluku 5/6. | Arvosteluohje: 1 piste kummastakin kohdasta.","fill","Kokonaislukujen ja epämurtolukujen yhtäsuuruuden tunnistaminen",null],[3,"Järjestä luvut 7/8, 9/10 ja 5/6 suuruusjärjestykseen suurimmasta pienimpään (kaikkien on oltava oikein pisteiden saamiseksi): ______ > ______ > ______","9/10 > 7/8 > 5/6",[],"Jokaisesta murtoluvusta puuttuu 1 osa luvusta 1: 9/10 on 1/10 päässä luvusta 1 (pienin ero), 7/8 on 1/8 päässä luvusta 1 ja 5/6 on 1/6 päässä luvusta 1 (suurin ero). Mitä lähempänä lukua 1, sitä suurempi murtoluku, joten 9/10 > 7/8 > 5/6. | Arvosteluohje: Kaikkien on oltava oikein pisteiden saamiseksi; klassinen korkean tason lukutajutehtävä.","fill","Erinimisten murtolukujen vertailu etäisyydellä luvusta 1",null]],"MATH-P4-07-EQUIV":[[1,"Täydennä puuttuvat luvut: (a) 5/9 = ( ___ )/18 = ( ___ )/54; (b) 7 = ( ___ )/4.","(a) 10, 30; (b) 28",[],"(a) Kerro osoittaja ja nimittäjä 2:lla, jolloin saadaan 10/18, ja 6:lla, jolloin saadaan 30/54; (b) 7 × 4 = 28, eli 28/4. | Arvosteluohje: 1 piste kummastakin kohdasta.","fill","Samansuuruiset murtoluvut laventamalla; kokonaisluku epämurtolukuna",null],[1,"Supista murtoluku 36/48 supistettuun muotoon: ______","3/4",[],"Lukujen 36 ja 48 syt on 12; jakamalla osoittaja ja nimittäjä 12:lla saadaan 3/4. | Arvosteluohje: Supistamatta jättäminen (esim. 6/8 tai 9/12) antaa 0 pistettä.","fill","Murtoluvun supistaminen supistettuun muotoon",null],[2,"Järjestä luvut 0.28, 1.105 ja 1 2/10 suuruusjärjestykseen suurimmasta pienimpään (kaikkien on oltava oikein pisteiden saamiseksi): ______ > ______ > ______","1 2/10 > 1.105 > 0.28",[],"Muunna 1 2/10 desimaaliluvuksi 1.2 (eli 1.200). Kymmenesosien vertailu: 1.200 > 1.105 > 0.28. | Arvosteluohje: Kaikkien on oltava oikein pisteiden saamiseksi; yleinen virhe on luulla, että 1.105 on suurempi, koska siinä on enemmän desimaaleja.","fill","Sekalukujen ja desimaalilukujen järjestäminen; kaikki tai ei mitään",null],[2,"Tämän vuoden helmikuussa on 28 päivää, joista 1/4 on yleisiä vapaapäiviä ja koulun lomia, ja loput päivät ovat koulupäiviä. Kuinka monta koulupäivää tämän vuoden helmikuussa on? ______","21",[],"Lomapäivien määrä: 28 ÷ 4 = 7 päivää; koulupäiviä: 28 - 7 = 21 päivää (tai koulupäiviä on 3/4: 28 ÷ 4 × 3 = 21 päivää). | Arvosteluohje: Vastaaminen 7 päivää (ei luettu 'koulupäivää') antaa 0 pistettä.","fill","Täydentävän osuuden löytäminen (koulupäivät, kun lomia on 1/4)",null],[3,"Oikealla oleva kuvio on 3×3-ruudukko (yhteensä 9 samanlaista pientä neliötä), jossa on väritetty 3 kokonaista pientä neliötä ja 2 lävistäjää pitkin puolitettua neliötä. Kuinka suuri murto-osa koko kuviosta on väritetty?","4/9",[],"2 puolikasta neliötä muodostaa yhdessä 1 kokonaisen pienen neliön; väritetty ala yhteensä = 3 + 1 = 4 neliötä, mikä on 4/9 koko kuviosta. | Arvosteluohje: Puolikkaiden neliöiden laskeminen kokonaisiksi (vastaus 5/9) antaa 0 pistettä.","fill","Lävistäjällä puolitettujen neliöiden yhdistäminen ruudukossa supistetun murtoluvun löytämiseksi",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"Jos 4/7 = 8/14 = y/21, niin y = ______.","12",[],"Nimittäjä kasvaa 7:stä 21:een (× 3), joten kerro osoittaja 4 luvulla 3, jolloin saadaan y = 12. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Tuntemattoman osoittajan löytäminen samansuuruisilla murtoluvuilla",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ? (Ilmoita vastaus supistetussa muodossa)","1 1/4",[],"7/16 + 13/16 = 20/16 = 1 4/16 = 1 1/4. | Arvosteluohje: Vastaukset 20/16 tai 1 4/16 (ei supistettu) vähentävät pisteitä.","fill","Samannimisten murtolukujen yhteenlasku, muuntaminen sekaluvuksi ja supistaminen",null],[1,"5 5/9 + 4 7/9 = ? (Ilmoita vastaus supistetussa muodossa)","10 1/3",[],"Kokonaisluvut: 5 + 4 = 9; murtoluvut: 5/9 + 7/9 = 12/9 = 1 3/9 = 1 1/3; yhteensä = 9 + 1 1/3 = 10 1/3. | Arvosteluohje: Vastaukset 9 12/9 tai 10 3/9 (supistamatta) vähentävät pisteitä.","fill","Sekalukujen yhteenlasku muistinumeroineen ja supistaminen",null],[1,"8 - 2 3/10 = ?","5 7/10",[],"Kirjoita 8 muodossa 7 10/10; 7 - 2 = 5 ja 10/10 - 3/10 = 7/10, joten saadaan 5 7/10. | Arvosteluohje: Yleinen virhe: lasketaan 8 - 2 = 6 lainaamatta 1:tä ja kirjoitetaan 6 3/10 (antaa 0 pistettä).","fill","Sekaluvun vähentäminen kokonaisluvusta lainaamalla",null],[1,"3 5/14 + 9/14 - 6/14 = ? (Ilmoita vastaus supistetussa muodossa)","3 4/7",[],"Murto-osa: 5/14 + 9/14 - 6/14 = 8/14 = 4/7; lisäämällä kokonaisluku 3 saadaan 3 4/7. | Arvosteluohje: Jättäminen muotoon 3 8/14 supistamatta vähentää pisteitä.","fill","Samannimisten murtolukujen yhdistetty yhteen- ja vähennyslasku supistamalla",null],[2,"6 1/12 - 2 7/12 = ? (Ilmoita vastaus supistetussa muodossa)","3 1/2",[],"1/12 on pienempi kuin 7/12, joten lainaa 1 luvusta 6 ja kirjoita muotoon 5 13/12; 5 - 2 = 3 ja 13/12 - 7/12 = 6/12 = 1/2, joten saadaan 3 1/2. | Arvosteluohje: Vastaus 3 6/12 (ei supistettu) vähentää pisteitä.","fill","Sekalukujen vähennyslasku lainaamalla ja supistamalla",null],[1,"Pikkusisko painaa 34 3/8 kg ja isosisko painaa 41 3/8 kg. Mikä on heidän yhteispainonsa kilogrammoina? (Ilmoita vastaus supistetussa muodossa)","75 3/4 kg",[],"Yhteispaino: 34 3/8 + 41 3/8 = 75 6/8 = 75 3/4 (kg)\nVastaus: Heidän yhteispainonsa on 75 3/4 kg. | Arvosteluohje: Supistamatta jättäminen (75 6/8) vähentää vastauspisteen.","word","Sanallinen tehtävä samannimisten sekalukujen yhteenlaskusta",null],[2,"Vihreä nauha on 5 3/10 m pitkä. Oranssi nauha on 3 7/10 m lyhyempi kuin vihreä nauha. Mikä on kahden nauhan yhteispituus metreinä? (Näytä välivaiheet; ilmoita vastaus supistetussa muodossa)","6 9/10 m",[],"Oranssin nauhan pituus: 5 3/10 - 3 7/10 = 1 6/10 (m)\nYhteispituus: 5 3/10 + 1 6/10 = 6 9/10 (m)\nVastaus: Kahden nauhan yhteispituus on 6 9/10 m. | Arvosteluohje: Yleinen virhe: pysähtyminen oranssin nauhan pituuden jälkeen ja vihreän nauhan lisäämisen unohtaminen!","word","Kaksivaiheinen sekalukujen sanallinen tehtävä (vähennä ja sitten lisää); supistettu muoto",null],[2,"Rakennustiimi korjaa 40 m pitkää tietä. He korjasivat 18 5/8 m aamupäivällä ja 19 7/8 m iltapäivällä. Kuinka monta metriä tiestä on vielä korjaamatta? (Ilmoita vastaus supistetussa muodossa)","1 1/2 m",[],"Korjaamaton pituus: 40 - (18 5/8 + 19 7/8) = 40 - 38 4/8 = 1 4/8 = 1 1/2 (m)\nVastaus: 1 1/2 m tiestä on vielä korjaamatta. | Arvosteluohje: Supistamatta jättäminen (1 4/8) vähentää pisteitä.","word","Kokonaisluku miinus kahden sekaluvun summa; täytyy supistaa",null]],"MATH-P4-09-DEC1":[[1,"Jokainen suuri neliöruudukko esittää lukua 1.\n(a) Ilmaise väritetty osa desimaalilukuna: ______; (b) Kirjoita tämä desimaaliluku sanoin: ______.","(a) 2.06; (b) kaksi pilkku nolla kuusi",[],"2 kokonaista ruudukkoa esittää lukua 2 ja 6 pientä ruutua 100:sta esittää lukua 0.06, jolloin saadaan 2.06, joka luetaan 'kaksi pilkku nolla kuusi'. | Arvosteluohje: Vastaus 2.6 antaa 0 pistettä; desimaalierottimen jälkeiset numerot on luettava yksitellen.","fill","Sataruudukkoesitys 2-desimaalisesta luvusta, jossa on nolla paikanpitäjänä",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"Luvussa '364.287': (a) numero '8' on ______ paikalla; (b) numero '2' tarkoittaa lukua ______.","(a) sadasosien; (b) 0.2 (tai 2/10)",[],"Desimaalierottimen jälkeiset paikat ovat kymmenesosat, sadasosat ja tuhannesosat. '8' on sadasosien paikalla; '2' on kymmenesosien paikalla ja tarkoittaa lukua 0.2. | Arvosteluohje: 1 piste kummastakin kohdasta; vastaaminen 'satojen' kohtaan (a) antaa 0 pistettä.","fill","Desimaaliluvun paikka-arvo ja numeron arvo",null],[1,"Ilmaise seuraavat murtoluvut desimaalilukuina: (a) 9/10 = ______; (b) 7 5/100 = ______; (c) 3 24/1000 = ______.","(a) 0.9; (b) 7.05; (c) 3.024",[],"Nimittäjä 100 vaatii 2 desimaalia (5/100 = 0.05); nimittäjä 1000 vaatii 3 desimaalia (24/1000 = 0.024). | Arvosteluohje: 1 piste jokaisesta kohdasta; 7.5 kohdassa (b) tai 3.24 kohdassa (c) antaa 0 pistettä.","fill","Kymmenmurto- ja sadannesmurtolukujen muuntaminen desimaaliluvuiksi paikanpitäjänollilla",null],[2,"Muunna yksiköt käyttäen desimaali- tai kokonaislukuja: (a) 3 m 8 cm = ______ m; (b) 6.07 L = ______ mL; (c) 7 km 5 m = ______ km.","(a) 3.08; (b) 6070; (c) 7.005",[],"(a) 8 cm = 0.08 m, joten 3.08 m; (b) 6.07 × 1000 = 6070 mL; (c) 5 m = 0.005 km, joten 7.005 km. | Arvosteluohje: 1 piste jokaisesta kohdasta; yleiset ansat: 6007 tai 670 kohdassa (b), tai 7.05 kohdassa (c).","fill","Yhdistettyjen yksiköiden muuntaminen yhdeksi desimaaliyksiköksi nollilla",null],[1,"Käytä numerokortteja '5, 0, 3' ja desimaalikorttia '.' kutakin kerran ja muodosta pienin mahdollinen 2-desimaalinen luku: ______","0.35",[],"Laita 0 ykkösten paikalle kokonaisosan minimoimiseksi, pienempi numero 3 kymmenesosien paikalle ja 5 sadasosien paikalle, jolloin saadaan 0.35. | Arvosteluohje: Vastaus 3.05 antaa 0 pistettä (0 voi olla desimaaliluvun ykkösten paikalla!).","fill","Pienimmän 2-desimaalisen luvun muodostaminen numerokorteista",null],[1,"Pyöristä seuraavat luvut: (a) Pyöristä 96 lähimpään kymmeneen: ______; (b) Pyöristä 581 lähimpään sataan: ______.","(a) 100; (b) 600",[],"(a) Ykkösten numero 6 ≥ 5 pyöristyy ylöspäin, joten 90 + 10 = 100; (b) Kymmenien numero 8 ≥ 5 pyöristyy ylöspäin lukuun 600. | Arvosteluohje: 1 piste kummastakin kohdasta.","fill","Pyöristäminen lähimpään kymmeneen ja lähimpään sataan",null],[2,"Mikä seuraavista luvuista antaa tulokseksi 35000 pyöristettynä 'lähimpään sataan'?","34991",["35711","34063","35528"],"Katso kymmenien numeroa pyöristettäessä lähimpään sataan: 35711 → 35700; 34063 → 34100; 35528 → 35500; luvussa 34991 kymmenien numero 9 pyöristyy ylöspäin siirtäen muistin satojen paikalta (9 + 1 = 10) tuhansien paikalle, jolloin saadaan 35000! | Arvosteluohje: Anna piste luvun 34991 valitsemisesta.","mc","Pyöristämisen ketjutetun muistinumeron ansa (34991 → 35000)",null],[3,"Kaupan kirjanpito osoittaa, että tuotetta myytiin noin 60 kappaletta (pyöristetty lähimpään kymmeneen). Mikä on 'suurimman' ja 'pienimmän' mahdollisen todellisen myynnin erotus?","9 kappaletta",["5 kappaletta","10 kappaletta","11 kappaletta"],"Kokonaisluvut, jotka pyöristyvät lähimpään kymmeneen luvuksi 60, ovat välillä 55–64. Suurimman (64) ja pienimmän (55) erotus on 64 - 55 = 9 kappaletta. | Arvosteluohje: Anna piste vaihtoehdon '9 kappaletta' valitsemisesta; monet oppilaat ottavat virheellisesti mukaan luvun 65 ja vastaavat 10 kappaletta.","mc","Ylä- ja alarajan löytäminen lähimpään kymmeneen pyöristetystä luvusta",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"Käsittele lukua 8 muodossa 8.00 ja kohdista desimaalipisteet: 8.00 + 7.65 = 15.65. | Arvosteluohje: Luvun 8 kohdistaminen väärin sadasosien paikalle (vastaus 7.73) antaa 0 pistettä.","fill","Kokonaisluvun ja desimaaliluvun yhteenlasku (desimaalien kohdistaminen)",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20; poista tarpeeton loppunolla 0 ja kirjoita 14.2. | Arvosteluohje: Kokeen arvostelu vaatii merkityksettömien loppunollien poistamista desimaaliluvuista (ellei tiettyä desimaalimäärää pyydetä).","fill","2-desimaalisten lukujen yhteenlasku ja loppunollan poistaminen",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22. | Arvosteluohje: Yleinen virhe: osan .78 tuominen sellaisenaan alas ja vastaaminen 8.78 (antaa 0 pistettä).","fill","2-desimaalisen luvun vähentäminen kokonaisluvusta lainaamalla",null],[2,"Luvussa '15.56', mikä on kahden '5'-numeron edustamien arvojen erotus? ______","4.5",[],"Ykkösten paikalla oleva '5' edustaa lukua 5, ja kymmenesosien paikalla oleva '5' edustaa lukua 0.5; niiden erotus on 5 - 0.5 = 4.5. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Saman numeron eri desimaalipaikkojen arvojen erotus",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"Laske ensin yhteen ennen vähentämistä negatiivisten lukujen välttämiseksi: (18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Desimaalien yhteen- ja vähennyslaskutermien järjesteleminen negatiivisten lukujen välttämiseksi",null],[3,"Jos 20.54 - 15.7 + ▲ = 24.1, niin ▲ = ______.","19.26",[],"Laske ensin vasemman puolen tunnettu osa: 20.54 - 15.7 = 4.84; siis 4.84 + ▲ = 24.1, joten ▲ = 24.1 - 4.84 = 19.26. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Käänteinen lasku tuntemattoman löytämiseksi desimaalien yhdistetyssä laskutoimituksessa",null],[2,"Herra Chan pyöräili 2400 m kaupungista A kaupunkiin B ja pyöräili sitten 2 km 850 m kaupunkiin C. Hän pyöräili yhteensä ______ km (anna vastaus desimaalilukuna).","5.25",[],"2400 m = 2.4 km; 2 km 850 m = 2.85 km; 2.4 + 2.85 = 5.25 km. | Arvosteluohje: Anna vastaus desimaalilukuna kilometreissä (poista mahdollinen loppunolla).","fill","Desimaalien yksikkömuunnos ja yhteenlasku (m ja km)",null]],"MATH-P4-12-AREA1":[[1,"$20 Hongkongin setelin pinta-ala on noin 98 ______.","neliösenttimetriä",["senttimetriä","metriä","neliömetriä"],"Pinta-ala on mitattava 'neliö'-yksiköissä; setelin mitat ovat noin 14 cm × 7 cm ≈ 98 neliösenttimetriä. | Arvosteluohje: Anna piste vaihtoehdon 'neliösenttimetriä' valitsemisesta.","mc","Pituuden ja pinta-alan yksiköiden erottaminen toisistaan",null],[1,"Neliön muotoisen puulevyn sivun pituus on 8 m. Mikä on sen pinta-ala neliömetreinä (m²)?","64 m²",["16 m²","32 m²","80 m²"],"Neliön pinta-ala = sivu × sivu = 8 × 8 = 64 m² (32 m on piiri, ei pinta-ala). | Arvosteluohje: Anna piste vaihtoehdon 64 m² valitsemisesta.","mc","Neliön pinta-alan ja piirin sekoittaminen (8×8 vs 8×4)",null],[1,"Suorakulmion muotoisen pahvin pinta-ala on 96 cm² ja leveys 8 cm. Sen pituus on ______ cm.","12",[],"Pituus = Pinta-ala ÷ Leveys = 96 ÷ 8 = 12 cm. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Suorakulmion pituuden löytäminen pinta-alan ja leveyden avulla",null],[1,"Suorakulmainen nurmikko on 36 m pitkä, ja sen leveys on puolet sen pituudesta. Mikä on tämän nurmikon pinta-ala neliömetreinä (m²)?","648 m²",[],"Leveys = 36 ÷ 2 = 18 (m)\nNurmikon pinta-ala: 36 × (36 ÷ 2) = 36 × 18 = 648 (m²)\nVastaus: Tämän nurmikon pinta-ala on 648 m². | Arvosteluohje: Laskulauseke, yksiköt ja lopetuslause vaaditaan.","word","Leveys on puolet pituudesta, sitten pinta-alan laskeminen",null],[1,"Katso ruutupaperilla olevaa väritettyä kuviota (jokaisen pienen ruudun sivun pituus on 1 cm ja pinta-ala 1 cm²): siinä on 11 kokonaista ruutua ja 4 puolen ruudun kolmiota. Väritetyn osan pinta-ala on ______ cm².","13",[],"4 puolikasta ruutua muodostaa 2 kokonaista ruutua; kokonaispinta-ala = 11 + 2 = 13 cm². | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Ruutujen laskeminen ruutupaperilla (2 puolikasta ruutua = 1 kokonainen ruutu)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"Opettaja leikkaa suuren piirustuspaperin tasan 4 osaan, ja jokainen osa on neliö, jonka sivun pituus on 9 cm. Mikä oli suuren piirustuspaperin alkuperäinen pinta-ala neliösenttimetreinä (cm²)?","324 cm²",[],"Piirustuspaperin alkuperäinen pinta-ala: 9 × 9 × 4 = 81 × 4 = 324 (cm²)\nVastaus: Suuren piirustuspaperin alkuperäinen pinta-ala oli 324 cm². | Arvosteluohje: Yleinen virhe: lasketaan 9 × 4 = 36 (lasketaan virheellisesti piiri).","word","4 yhtä suureen neliöön leikatun paperin alkuperäisen pinta-alan laskeminen",null],[2,"Suorakulmion muotoinen lattiamatto on 4 m pitkä ja 200 cm leveä. Tämän lattiamaton pinta-ala on ______ m².","8",[],"Muunna yksiköt ensin metreiksi: 200 cm = 2 m; Pinta-ala = 4 × 2 = 8 m². | Arvosteluohje: Laskeminen suoraan 4 × 200 = 800 antaa 0 pistettä!","fill","Eri pituusyksiköt pinta-alan laskemisessa (muunna cm ensin metreiksi)",null],[2,"1 m pituinen rautalanka taivutetaan täsmälleen neliön muotoon. Tämän neliön pinta-ala on ______ cm².","625",[],"1 m = 100 cm; neliön sivun pituus = 100 ÷ 4 = 25 cm; Pinta-ala = 25 × 25 = 625 cm². | Arvosteluohje: Anna piste oikeasta vastauksesta; kaksoisansa (muunna 100 cm:ksi, jaa 4:llä sivun pituuden saamiseksi ja korota sitten neliöön).","fill","1 m lanka taivutettuna neliöksi: yksikkömuunnos + piiristä pinta-alaan",null],[2,"Suorakulmaisen nurmikon piiri on 256 m ja leveys 58 m. Mikä on tämän nurmikon pinta-ala neliömetreinä (m²)? (Näytä laskulauseke, välivaiheet, vastaus ja lopetuslause)","4060 m²",[],"Suorakulmion pituus = 256 ÷ 2 - 58 = 128 - 58 = 70 (m)\nNurmikon pinta-ala: 70 × 58 = 4060 (m²)\nVastaus: Tämän nurmikon pinta-ala on 4060 m². | Arvosteluohje: Pituuden löytäminen (2 pistettä), pinta-alan löytäminen (2 pistettä), yksiköt ja lopetuslause (2 pistettä).","word","Pinta-alan löytäminen piirin avulla (klassinen kokeen vakiotehtävä)",null],[2,"Suorakulmion muotoisesta askartelupaperista, jonka pituus on 18 cm ja leveys 11 cm, leikataan pois 'suurin' mahdollinen neliö. Jäljelle jäävän osan pinta-ala on ______ cm².","77",[],"Suurimman neliön sivun pituus on yhtä suuri kuin suorakulmion leveys (11 cm). Jäljelle jäävä osa on 11 cm pitkä ja 18 - 11 = 7 cm leveä, joten sen pinta-ala = 11 × 7 = 77 cm² (tai 18×11 - 11×11 = 77). | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Suurimman neliön leikkaaminen suorakulmiosta ja jäljelle jäävän pinta-alan laskeminen",null],[1,"(a) 9 L 34 mL = ______ mL; (b) 50 cm 1 mm = ______ mm.","(a) 9034; (b) 501",[],"(a) 9000 + 34 = 9034 mL; (b) 50 × 10 + 1 = 501 mm. | Arvosteluohje: 1 piste kummastakin kohdasta.","fill","Tilavuus- ja pituusyksikkömuunnosten kertaus",null],[1,"Lento HX101 lähtee Hongkongista klo `10:20`, ja lento HX102 lähtee klo `16:55`. Kahden lennon lähtöaikojen ero on ______ tuntia ______ minuuttia.","6, 35",[],"16:55 miinus 10:20 = 6 tuntia 35 minuuttia. | Arvosteluohje: Molempien kohtien on oltava oikein pisteiden saamiseksi.","fill","Aikavälin laskeminen lentojen lähtöjen välillä",null],[2,"Koulun joulu- ja uudenvuodenloma alkaa 23. joulukuuta ja päättyy seuraavan vuoden 3. tammikuuta (molemmat päivät mukaan lukien). Kuinka monta päivää koko loma kestää? ______","12",[],"Joulukuussa on 31 päivää: päivät joulukuussa = 31 - 23 + 1 = 9 päivää; päivät tammikuussa = 3 päivää; yhteensä = 9 + 3 = 12 päivää. | Arvosteluohje: Luvun 1 lisäämisen unohtaminen (lasku 31 - 23 = 8) tai sen unohtaminen, että joulukuussa on 31 päivää, antaa 0 pistettä.","fill","Vuodenvaihteen yli ulottuva päivien laskeminen molemmat päivät mukaan lukien (joulukuussa 31 päivää)",null]],"MATH-P4-11-PERIM":[[1,"Laske seuraavien kuvioiden piiri:\n(a) Neliön, jonka sivun pituus on 7 cm, piiri on ______ cm;\n(b) Suorakulmion, jonka pituus on 23 m ja leveys 11 m, piiri on ______ m.","(a) 28; (b) 68",[],"(a) 7 × 4 = 28 cm; (b) (23 + 11) × 2 = 34 × 2 = 68 m. | Arvosteluohje: 1 piste kummastakin kohdasta; yleinen virhe kohdassa (b) on 2:lla kertomisen unohtaminen ja vastaaminen 34 m.","fill","Neliön ja suorakulmion piiri",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"Suorakulmion muotoisen kukkapenkin piiri on 72 m ja pituus 22 m. Mikä on sen leveys metreinä (m)?","14 m",["28 m","36 m","50 m"],"Pituus + Leveys = 72 ÷ 2 = 36 m; Leveys = 36 - 22 = 14 m. | Arvosteluohje: Anna piste vaihtoehdon 14 m valitsemisesta; harhauttaja 50 m = 72 - 22 (2:lla jakamisen unohtaminen).","mc","Suorakulmion leveyden löytäminen piirin ja pituuden avulla",null],[2,"Laske oikealla olevan porraskuvion piiri (kaikki kulmat ovat suoria kulmia). Tämän kuvion piiri on ______ cm.","84",[],"Siirtomenetelmällä siirrä oikean yläreunan vaakasuorat askelmat ylös ja pystysuorat askelmat oikealle, jolloin muodostuu täydellinen 24 cm × 18 cm suorakulmio! Piiri = (24 + 18) × 2 = 84 cm. | Arvosteluohje: Anna piste oikeasta vastauksesta; oppilaat luovuttavat usein, koska kaikkien yksittäisten askelmien pituuksia ei ole annettu.","fill","Siirtomenetelmä porraskuvion piirille",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"20 cm pitkän ja 14 cm leveän suorakulmaisen paperin yläreunan keskeltä leikataan pois 6 cm leveä ja 5 cm syvä suorakulmainen lovi (muodostaen U-muodon). Jäljelle jäävän kuvion piiri on ______ cm.","78",[],"Loven alareunan (6 cm) siirtäminen ylös palauttaa alkuperäisen yläreunan, mutta kahta 5 cm pituista pystysuoraa sisäreunaa ei voi kumota, vaan ne täytyy lisätä! Piiri = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm. | Arvosteluohje: Porraskuvion oikotien sokea soveltaminen ja vastaaminen 68 cm (kahden 5 cm sisäreunan unohtaminen) antaa 0 pistettä!","fill","Kovera U-kuvion piiri (sisältää kaksi sisempää pystysuoraa reunaa)",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"3 samanlaista neliötä, joiden jokaisen sivun pituus on 6 cm, asetetaan vierekkäin riviin suuren suorakulmion muodostamiseksi. Tämän suuren suorakulmion piiri on ______ cm.","48",[],"Suuren suorakulmion pituus = 6 × 3 = 18 cm, leveys = 6 cm; Piiri = (18 + 6) × 2 = 48 cm (ei voida laskea 24 × 3 = 72 cm, koska 4 koskettavaa sivua jää piiloon sisälle). | Arvosteluohje: 3 neliön piirien laskeminen yhteen (72 cm) antaa 0 pistettä.","fill","Piirin muutos yhdistettäessä neliöitä vierekkäin (piiloon jäävät sisäsivut)",null]],"MATH-P4-13-AREA2":[[1,"Oikealla oleva kuvio muodostuu asettamalla 7 cm × 5 cm suorakulmio ja neliö, jonka sivu on 4 cm, vierekkäin (ilman päällekkäisyyttä). Kuvion kokonaispinta-ala on ______ cm².","51",[],"Suorakulmion pinta-ala = 7 × 5 = 35 cm²; Neliön pinta-ala = 4 × 4 = 16 cm²; Kokonaispinta-ala = 35 + 16 = 51 cm². | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Jakomenetelmä L-muotoisen yhdistetyn kuvion pinta-alalle",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"Kaksi samanlaista suorakulmaista korttia (kumpikin 8 cm pitkä ja 2 cm leveä) menee osittain päällekkäin suorassa kulmassa muodostaen ristin. Mikä on koko kuvion peittämä kokonaispinta-ala neliösenttimetreinä (cm²)?","28 cm²",["16 cm²","24 cm²","32 cm²"],"Kahden kortin pinta-alojen summa = 8 × 2 × 2 = 32 cm²; keskellä oleva päällekkäinen alue on neliö, jonka sivu on 2 cm (pinta-ala = 2 × 2 = 4 cm²); peitetty nettopinta-ala = 32 - 4 = 28 cm². | Arvosteluohje: Anna piste vaihtoehdon 28 cm² valitsemisesta; harhauttaja 32 cm² testaa päällekkäisen pinta-alan vähentämisen unohtamista!","mc","Päällekkäisten kuvioiden pinta-ala (täytyy vähentää päällekkäinen neliö)",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"Suorakulmaisen valokuvakehyksen mitat ovat 14 cm × 10 cm, ja sisällä olevan valokuvalle tarkoitetun suorakulmaisen aukon mitat ovat 8 cm × 6 cm. Puureunuksen (väritetyn osan) pinta-ala on ______ cm².","92",[],"Suuren suorakulmion pinta-ala = 14 × 10 = 140 cm²; Sisemmän tyhjän aukon pinta-ala = 8 × 6 = 48 cm²; Väritetty pinta-ala = 140 - 48 = 92 cm². | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Vähennysmenetelmä (ulompi miinus sisempi) ontolle valokuvakehyksen pinta-alalle",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"Nelikulmioiden sisällyttävän luokittelun mukaan mikä seuraavista nelikulmioista on 'eräs suorakulmion tyyppi'?","Neliö",["Neljäkäs","Puolisuunnikas","Yleinen suunnikas"],"Neliössä on neljä suoraa kulmaa ja vastakkaiset sivut ovat yhtä pitkät ja yhdensuuntaiset, mikä täyttää täysin suorakulmion määritelmän. Siksi neliö on yksi suorakulmion laji (kuten myös neljäkkään ja suunnikkaan). | Arvosteluohje: Anna piste vaihtoehdon 'Neliö' valitsemisesta.","mc","Nelikulmioiden sisällyttävä hierarkia: neliö on eräs suorakulmion tyyppi",null],[1,"Mitkä seuraavista ovat yleisen suunnikkaan ja neljäkkään 'yhteisiä' ominaisuuksia?\nI. Kaksi paria vastakkaisia sivuja on yhtä pitkiä  II. Kaksi paria vastakkaisia sivuja on yhdensuuntaisia  III. Kaikki neljä sivua ovat yhtä pitkiä","Vain I ja II",["Vain I ja III","Vain II ja III","I, II ja III"],"Molemmissa on kaksi paria yhdensuuntaisia ja yhtä pitkiä vastakkaisia sivuja (I ja II); kuitenkin vain neljäkkäässä kaikki neljä sivua ovat välttämättä yhtä pitkiä (III ei päde yleiseen suunnikkaaseen). | Arvosteluohje: Anna piste vaihtoehdon 'Vain I ja II' valitsemisesta.","mc","Suunnikkaan ja neljäkkään yhteiset ominaisuudet (I/II/III monivalinta)",null],[1,"Tsz Lokilla on 3 bambutikkua, joiden pituudet ovat 5 cm, 5 cm ja 8 cm. Muodostaakseen suunnikkaan hän tarvitsee vielä yhden bambutikun, jonka pituus on ______ cm.","8",[],"Suunnikkaan vastakkaiset sivut ovat yhtä pitkiä. Hänellä on jo kaksi 5 cm tikkua ja yksi 8 cm tikku, joten hän tarvitsee vielä yhden 8 cm tikun. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Puuttuvan sivutikun löytäminen suunnikkaan muodostamiseksi",null],[1,"5×5-ruutupaperilla kärkipisteiden (2, 4), (4, 2), (2, 0) ja (0, 2) yhdistäminen järjestyksessä muodostaa neliön. Jos vasen ja oikea kärkipiste siirretäänkin sisäänpäin pisteisiin (3, 2) ja (1, 2), muodostuvassa kuviossa on neljä yhtä pitkää sivua eikä suoria kulmia. Se on ______.","neljäkäs",[],"Lävistäjät puolittavat toisensa kohtisuorassa, mutta ne ovat eripituiset (4 yksikköä pystysuunnassa, 2 yksikköä vaakasuunnassa). Kaikki neljä vinoa sivua ovat yhtä pitkiä ilman suoria kulmia, joten sen on oltava neljäkäs. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Neljäkkään piirtäminen naula- tai ruutupaperille (4 yhtä pitkää sivua, ei suoria kulmia)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"Ho Hinillä on kaksi puutikkua, joiden pituudet ovat 5 cm ja 8 cm. Mikä seuraavista tikuista hänen täytyy lisätä, jotta hän voi muodostaa kolmion?","8 cm",["3 cm","13 cm","15 cm"],"Kolmannen sivun täytyy olla suurempi kuin kahden sivun erotus (8 - 5 = 3 cm) ja pienempi kuin niiden summa (8 + 5 = 13 cm), eli välillä 4 cm–12 cm, joten 8 cm on oikein. | Arvosteluohje: Anna piste vaihtoehdon 8 cm valitsemisesta; 3 cm (3+5=8) ja 13 cm (5+8=13) ovat raja-arvoilla eivätkä voi muodostaa kolmiota.","mc","Kolmioepäyhtälö: kolmannen sivun kelvollinen pituusalue",null]],"MATH-P4-16-DISSECT":[[2,"Yhdistämällä kaksi samanlaista 'tasakylkistä suorakulmaista kolmiota' yhtä pitkien sivujen kohdalta, mitä seuraavista kuvioista 'EI VOI' muodostaa?","Puolisuunnikas",["Neliö","Suunnikas","Suurempi tasakylkinen suorakulmainen kolmio"],"Yhdistäminen hypotenuusien kohdalta antaa neliön; yhdistäminen suorakulmaisten sivujen kohdalta antaa suuremman tasakylkisen suorakulmaisen kolmion tai suunnikkaan; millään järjestelyllä ei voida muodostaa puolisuunnikasta, jossa on vain yksi pari yhdensuuntaisia sivuja. | Arvosteluohje: Anna piste vaihtoehdon 'Puolisuunnikas' valitsemisesta.","mc","Kahden samanlaisen tasakylkisen suorakulmaisen kolmion yhdistäminen (ei voida muodostaa puolisuunnikasta)",null],[1,"Kun kaksi samanlaista neljäkästä (jotka eivät ole neliöitä) yhdistetään yhden sivun kohdalta, ne muodostavat varmasti kuvion nimeltä ______.","Suunnikas",["Neliö","Suorakulmio","Puolisuunnikas"],"Neljäkkäässä on yhdensuuntaiset vastakkaiset sivut ja neljä yhtä pitkää sivua; kahden samanlaisen neljäkkään asettaminen vierekkäin pitää ylä- ja alareunat yhdensuuntaisina sekä vasemman ja oikean reunan yhdensuuntaisina, jolloin muodostuu suunnikas. | Arvosteluohje: Anna piste vaihtoehdon 'Suunnikas' valitsemisesta.","mc","Kahden samanlaisen neljäkkään yhdistäminen",null],[1,"(a) 4 samanlaisesta tasasivuisesta kolmiosta voidaan koota ______; (b) 2 kolmiosta ja 3 suorakulmiosta voidaan koota ______.","(a) kolmikulmainen pyramidi; (b) kolmikulmainen prisma",[],"(a) 1 kolmiopohja + 3 kolmion muotoista sivutahkoa = kolmikulmainen pyramidi; (b) 2 kolmiopohjaa + 3 suorakulmion muotoista sivutahkoa = kolmikulmainen prisma. | Arvosteluohje: 1 piste kummastakin kohdasta.","fill","3D-kappaleiden tunnistaminen niiden 2D-tahkoista",null],[3,"Oikealla oleva kuvio muodostuu 4 samanlaisesta pienestä tasasivuisesta kolmiosta, jotka muodostavat yhden suuren tasasivuisen kolmion (1 ylhäällä, 3 alarivillä: pystyssä vasemmalla, ylösalaisin keskellä, pystyssä oikealla). Kuinka monta 'neljäkästä' tästä kuviosta voidaan laskea yhteensä?","3",[],"Keskellä oleva ylösalaisin oleva tasasivuinen kolmio voi muodostaa parin 'yläkolmion', 'vasemman alakolmion' ja 'oikean alakolmion' kanssa erikseen, muodostaen 3 neljäkästä eri asennoissa! | Arvosteluohje: Vinojen neljäkkäiden huomiotta jättäminen ja vastaaminen 1 tai 2 antaa 0 pistettä.","fill","Kaikkien neljäkkäiden laskeminen yhdistetystä kolmiokuviosta ilman poisjättöjä",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"Mikä seuraavista 2D-kuvioista 'EI' ole akselisymmetrinen kuvio (eli sillä on 0 symmetria-akselia)?","Yleinen suunnikas (ei suorakulmio eikä neljäkäs)",["Suorakulmio","Neljäkäs","Tasakylkinen puolisuunnikas"],"Suorakulmiolla on 2 symmetria-akselia, neljäkkäällä on 2 ja tasakylkisellä puolisuunnikkaalla on 1. Yleistä suunnikasta ei voida taittaa minkään suoran viivan kohdalta niin, että kaksi puoliskoa peittäisivät toisensa täysin, joten sillä on 0 symmetria-akselia! | Arvosteluohje: Anna piste vaihtoehdon 'Yleinen suunnikas' valitsemisesta; alakoulun kokeiden tärkein symmetria-ansa!","mc","Yleisellä suunnikkaalla on 0 symmetria-akselia",null],[1,"Kirjoita symmetria-akseleiden lukumäärä kullekin 2D-kuviolle: (a) Neliöllä on ______; (b) Tasasivuisella kolmiolla on ______; (c) Suorakulmiolla (ei neliöllä) on ______.","(a) 4; (b) 3; (c) 2",[],"Neliöllä on 4 (2 keskiviivaa ja 2 lävistäjää); tasasivuisella kolmiolla on 3; suorakulmiolla on vain 2 (taittaminen lävistäjää pitkin ei mene päällekkäin!). | Arvosteluohje: 1 piste jokaisesta kohdasta; kohtaan (c) vastataan usein virheellisesti 4.","fill","Yleisten monikulmioiden symmetria-akseleiden lukumäärä",null],[1,"Mitkä seuraavista kirjaimista ovat akselisymmetrisiä kuvioita? (Kaikkien on oltava oikein pisteiden saamiseksi) `A  F  H  M  N  S  T`","A, H, M, T",[],"Kirjaimilla A, M ja T on kullakin 1 pystysuora symmetria-akseli; kirjaimella H on 2 symmetria-akselia; kirjaimilla F, N ja S ei ole symmetria-akseleita (huom: kirjaimilla N ja S on vain kiertosymmetria, ei akselisymmetriaa). | Arvosteluohje: Kaikkien on oltava oikein pisteiden saamiseksi; oppilaat sekoittavat usein kiertosymmetrian (N, S) akselisymmetriaan.","fill","Akselisymmetristen kirjainten tunnistaminen; kaikki tai ei mitään",null]],"MATH-P4-14-COMPASS8":[[1,"Jos Sze Ki katsoo tällä hetkellä suuntaan 'kaakko (SE)', mikä suunta on hänen takanaan?","Luode (NW)",["Lounas (SW)","Koillinen (NE)","Länsi (W)"],"Idän vastakkainen suunta on länsi ja etelän vastakkainen suunta on pohjoinen, joten kaakon (SE) vastakkainen suunta on luode (NW). | Arvosteluohje: Anna piste vaihtoehdon 'Luode (NW)' valitsemisesta.","mc","Vastakkaiset ilmansuunnat 8 pää- ja väli-ilmansuunnan joukossa",null],[1,"Tsz Lok katsoo koilliseen (NE). (a) Käännyttyään oikealle yhden suoran kulman verran hän katsoo suuntaan ______; (b) Jos hän sen sijaan kääntyy vasemmalle kahden suoran kulman verran, hän katsoo suuntaan ______.","(a) Kaakko (SE); (b) Lounas (SW)",[],"8 ilmansuuntaa myötäpäivään: N → NE → E → SE → S → SW → W → NW. Jokainen suora kulma (90°) siirtää 2 askelta: kääntyminen oikealle 90° suunnasta NE vie suuntaan SE; kääntyminen 180° vie vastakkaiseen suuntaan SW. | Arvosteluohje: 1 piste kummastakin kohdasta.","fill","Kääntyminen suorien kulmien (90°/180° myötäpäivään/vastapäivään) verran 8-suuntaisella kompassilla",null],[1,"Katso Eläinpuiston karttaa (pohjoinen on ylhäällä; 3×3-ruudukko: ylärivi 'Koulu, Haihalli, Teatteri' | keskirivi 'Pandahalli, Linja-autoasema, WC' | alarivi 'Kioski, Pingviinihalli, Posti'):\n(a) Posti on suunnassa ______ Linja-autoasemasta;\n(b) Koulu on suunnassa ______ Linja-autoasemasta;\n(c) ______ on lounaaseen (SW) Linja-autoasemasta.","(a) Kaakko (SE); (b) Luode (NW); (c) Kioski",[],"Linja-autoasema vertailukeskuksena: Posti (oikealla alhaalla) on suunnassa SE; Koulu (vasemmalla ylhäällä) on suunnassa NW; Kioski (vasemmalla alhaalla) on suunnassa SW. | Arvosteluohje: 1 piste jokaisesta kohdasta.","fill","Suhteellinen sijainti 8 ilmansuunnan ruudukkokartalla",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Koulu","Haihalli","Teatteri"],["Pandahalli","Linja-autoasema","WC"],["Kioski","Pingviinihalli","Posti"]]}],[2,"3×3-leikkikenttäkartalla (pohjoinen on ylhäällä: ylärivi 'Kioski, Kukkapenkki, Kasvihuone' | keskirivi 'Piste A, Piste B, Piste C' | alarivi 'Sisäänkäynti, Piste D, Sali') Summer seisoo 'kaakkoon (SE) Kioskista' ja myös 'lounaaseen (SW) Kasvihuoneesta'. Missä pisteessä Summer seisoo? ______","Piste B",[],"SE-lävistäjä Kioskista (vasemmalla ylhäällä) kulkee pisteiden 'Piste B, Sali' kautta; SW-lävistäjä Kasvihuoneesta (oikealla ylhäällä) kulkee pisteiden 'Piste B, Sisäänkäynti' kautta; niiden leikkauspiste on 'Piste B'. | Arvosteluohje: Anna piste oikeasta vastauksesta.","fill","Leikkauspisteen löytäminen kahden kompassisuuntavihjeen avulla",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Kioski","Kukkapenkki","Kasvihuone"],["Piste A","Piste B","Piste C"],["Sisäänkäynti","Piste D","Sali"]]}],[2,"Katso ostoskeskuksen pohjapiirrosta (Huom: pohjoisnuoli N osoittaa '45° vasemmalle ylös'! 3×3-ruudukko: ylärivi 'Koruliike, Ravintola, Putiikki' | keskirivi 'Neuvonta, Atrium, Vaatekauppa' | alarivi 'Kirjakauppa, WC, Kahvila'):\n(a) Koruliike on suunnassa ______ Atriumista;\n(b) Ravintola on suunnassa ______ Atriumista;\n(c) Vaatekauppa on suunnassa ______ Atriumista.","(a) Pohjoinen (N); (b) Koillinen (NE); (c) Kaakko (SE)",[],"Koska N osoittaa vasemmalle ylös: vasen yläkulma = N, ylhäällä = NE, oikea yläkulma = E, oikealla = SE, oikea alakulma = S, alhaalla = SW, vasen alakulma = W, vasemmalla = NW. Siksi Koruliike (vasen yläkulma) on N, Ravintola (ylhäällä) on NE ja Vaatekauppa (oikealla) on SE. | Arvosteluohje: 1 piste jokaisesta kohdasta; klassinen vino pohjoisnuoli -ansa!","fill","8 ilmansuunnan uudelleen suuntaaminen vinolla pohjoisnuolella (45° vasemmalle ylös)",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["Koruliike","Ravintola","Putiikki"],["Neuvonta","Atrium","Vaatekauppa"],["Kirjakauppa","WC","Kahvila"]]}],[2,"3×3-naapurustokartalla (pohjoinen on ylhäällä: ylärivi 'Posti, Puisto, Koulu' | keskirivi 'Kirjakauppa, Aukio, Tori' | alarivi 'Klinikka, Asema, Pankki'):\n(a) Kirjakauppa on lounaaseen (SW) paikasta ______;\n(b) Klinikka on etelään (S) paikasta ______.","(a) Puisto; (b) Kirjakauppa (tai Posti)",[],"(a) 'Kirjakauppa on SW paikasta X' tarkoittaa, että X on NE Kirjakaupasta — NE Kirjakaupasta (keskellä vasemmalla) on Puisto (ylhäällä keskellä)!\n(b) Klinikka (vasemmalla alhaalla) on etelään Kirjakaupasta (keskellä vasemmalla) ja Postista (vasemmalla ylhäällä). | Arvosteluohje: 1 piste kummastakin kohdasta; yleinen virhe kohdassa (a) on katsoa suuntaan SW Kirjakaupasta (käänteinen suunta)!","fill","Käänteinen ilmansuunta-asettelu: 'A on SW paikasta ___'",null],[1,"Bussi 45A lähtee pysäkiltä Linja-autoasema (0, 2), kulkee ensin koilliseen (NE) pysäkille Puisto (1, 1), sitten itään (E) pysäkille Ostoskeskus (2, 1) ja lopuksi pohjoiseen (N) pysäkille Uimahalli (2, 0). 'Paluumatkallaan' samaa reittiä pitkin Uimahallilta takaisin Linja-autoasemalle se kulkee ensin suuntaan ______, sitten ______ ja lopuksi ______.","Etelä (S), Länsi (W), Lounas (SW)",[],"Jokainen paluumatkan osuus on täsmälleen vastakkainen suunta: N → S, E → W, NE → SW. | Arvosteluohje: Kaikkien kolmen suunnan on oltava oikein pisteiden saamiseksi.","fill","Moniosaisen bussireitin paluusuunnat",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"Linja-autoasema","pos":[0,2]},{"name":"Puisto","pos":[1,1]},{"name":"Ostoskeskus","pos":[2,1]},{"name":"Uimahalli","pos":[2,0]}]}],[3,"Kartassa ei ole pohjoisnuolta, mutta Piste A on suoraan Pisteen B yläpuolella, ja meille kerrotaan, että 'Piste A on kaakkoon (SE) Pisteestä B'. Jos Piste C on suoraan Pisteestä B oikealle, niin Piste C on suunnassa ______ Pisteestä B.","Lounas (SW)",[],"Jos suoraan ylöspäin on SE, niin 90° kääntyminen myötäpäivään (suoraan oikealle) vastaa 90° myötäpäivään suunnasta SE: SE → S → SW! Siksi Piste C on lounaaseen (SW) Pisteestä B. | Arvosteluohje: Anna piste oikeasta vastauksesta; korkean tason avaruudellinen kääntöpäättely.","fill","Kolmannen pisteen suunnan päättely ilman pohjoisnuolta",null]],"MATH-P4-18-BAR2":[[1,"Katso vaakapylväsdiagrammia 'Tänään kioskissa myydyt välipalat' (jokainen väli esittää 10 annosta): Voileipä 30, Makkara 20, Kanansiivet 60, Siu Mai 70, Kalapullat 100.\n(a) Myytyjen Kanansiipien määrä on ______ kertaa Voileipien määrä;\n(b) Siu Mai muodostaa ______ kaikista myydyistä välipaloista (ilmoita supistetussa muodossa).","(a) 2; (b) 1/4",[],"(a) 60 ÷ 30 = 2 kertaa; (b) Yhteensä = 30 + 20 + 60 + 70 + 100 = 280 annosta; Siu Mai = 70/280 = 1/4. | Arvosteluohje: Kohdan (b) supistamatta jättäminen (vastaus 70/280) vähentää pisteitä.","fill","Vaakapylväsdiagrammin lukeminen + murtoluvun supistaminen",{"kind":"bar_chart","orientation":"horizontal","title":"Tänään kioskissa myydyt välipalat","unitPerGrid":10,"items":[{"label":"Voileipä","value":30},{"label":"Makkara","value":20},{"label":"Kanansiivet","value":60},{"label":"Siu Mai","value":70},{"label":"Kalapullat","value":100}]}],[1,"Katso pylväsdiagrammia 'Oppilaiden lempiaineet' (1 väli esittää 50 oppilasta): Kiina 100, Englanti 50, Matematiikka 150, Ympäristöoppi 150, Tietotekniikka 250.\n(a) Kuinka monta oppilasta äänesti yhteensä? ______;\n(b) Tietotekniikasta pitävien oppilaiden määrä on ______ kertaa Englannista pitävien määrä.","(a) 700; (b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 oppilasta; (b) 250 ÷ 50 = 5 kertaa. | Arvosteluohje: 1 piste kummastakin kohdasta.","fill","Suuren mittakaavan pylväsdiagrammi (1 väli = 50)",{"kind":"bar_chart","orientation":"vertical","title":"Oppilaiden lempiaineet","unitPerGrid":50,"items":[{"label":"Kiina","value":100},{"label":"Englanti","value":50},{"label":"Matematiikka","value":150},{"label":"Ympäristöoppi","value":150},{"label":"Tietotekniikka","value":250}]}],[2,"Koulu kirjaa kerhoihin ilmoittautuneiden oppilaiden määrän: Latinalaistanssi 118, Puhallinorkesteri 104, Pöytätennis 135, Jalkapallo 109. Jos kaikki luvut 'pyöristetään lähimpään kymmeneen' ennen pylväsdiagrammin piirtämistä, jossa 1 väli esittää 10 oppilasta:\n(a) Pöytätennis tulee piirtää ______ välillä; (b) Puhallinorkesteri tulee piirtää ______ välillä.","(a) 14; (b) 10",[],"135 pyöristyy lukuun 140 (140 ÷ 10 = 14 väliä); 104 pyöristyy lukuun 100 (100 ÷ 10 = 10 väliä). | Arvosteluohje: 1 piste kummastakin kohdasta; luvussa 135 ykkösten numero on 5 ja se täytyy pyöristää ylöspäin lukuun 140!","fill","Tietojen pyöristäminen lähimpään kymmeneen ennen pylväsdiagrammin piirtämistä",null],[2,"Vaatekauppa pyöristää eri paitojen myynnin 'lähimpään kymmeneen' tehdäkseen pylväsdiagrammin, jonka mukaan naisten paitoja myytiin noin 60. Mikä seuraavista voisi olla naisten paitojen 'todellinen' myynti?","64 kappaletta",["54 kappaletta","65 kappaletta","49 kappaletta"],"Luvut, jotka pyöristyvät lähimpään kymmeneen luvuksi 60, ovat välillä 55–64: 54 → 50, 65 → 70, 49 → 50; vain 64 kappaletta pyöristyy lukuun 60. | Arvosteluohje: Anna piste vaihtoehdon '64 kappaletta' valitsemisesta.","mc","Mahdollisten todellisten arvojen päättely pyöristetystä pylväsdiagrammin lukemasta (60)",null],[1,"Juoma-automaatista viimeisen tunnin aikana myydyt juomat: Omenamehu 5 tölkkiä, Appelsiinimehu 6 tölkkiä, Krysanteemitee 3 tölkkiä, Viinirypälemehu 4 tölkkiä, Vihreä tee 2 tölkkiä.\n(a) Kuinka monta tölkkiä 'mehua' myytiin viimeisen tunnin aikana? ______;\n(b) Mehujen osuus oli ______ kaikista myydyistä juomista (ilmoita supistetussa muodossa).","(a) 15; (b) 3/4",[],"(a) Mehuihin kuuluvat Omenamehu, Appelsiinimehu ja Viinirypälemehu: 5 + 6 + 4 = 15 tölkkiä (jätä teet pois); (b) Juomia yhteensä = 20 tölkkiä, joten 15/20 = 3/4. | Arvosteluohje: Krysanteemiteen tai Vihreän teen laskeminen mehuksi on väärin; kohdan (b) supistamatta jättäminen vähentää pisteitä.","fill","Luokkien suodattaminen ennen yhteenlaskua (laske vain mehut, jätä teet pois)",{"kind":"bar_chart","orientation":"vertical","title":"Juoma-automaatista myydyt juomat (viimeinen tunti)","unitPerGrid":1,"items":[{"label":"Omenamehu","value":5},{"label":"Appelsiinimehu","value":6},{"label":"Krysanteemitee","value":3},{"label":"Viinirypälemehu","value":4},{"label":"Vihreä tee","value":2}]}],[1,"Katso pylväsdiagrammia 'Neljän oppilaan kuukausittaiset säästöt' (1 väli esittää $20): Alex $120, Chloe $160, Ryan $90 (4.5 väliä), Sonia $140.\n(a) Alex ja Chloe säästivät yhteensä $______;\n(b) Ryan säästi $______ vähemmän kuin Sonia.","(a) 280; (b) 50",[],"(a) 120 + 160 = $280; (b) 140 - 90 = $50. | Arvosteluohje: 1 piste kummastakin kohdasta.","fill","Pylväsdiagrammi, jossa 1 väli = $20 ja puolivälin lukeminen ($90)",{"kind":"bar_chart","orientation":"vertical","title":"Neljän oppilaan kuukausittaiset säästöt","unitPerGrid":20,"items":[{"label":"Alex","value":120},{"label":"Chloe","value":160},{"label":"Ryan","value":90},{"label":"Sonia","value":140}]}],[3,"Jatketaan vaatekaupan pylväsdiagrammin tiedoista: todellinen myynti oli 68 miesten paitaa ja 54 naisten paitaa. Jokaiseen pahvilaatikkoon mahtuu enintään 8 vaatetta. Kaikkien miesten paitojen pakkaamiseen toimitusta varten tarvitaan vähintään ______ pahvilaatikkoa.","9",[],"Pakkaa vain miesten paidat (54 naisten paitaa on ylimääräistä tietoa): 68 ÷ 8 = 8 (laatikkoa) … 4 (vaatetta). Jäljelle jäävät 4 vaatetta tarvitsevat vielä 1 laatikon, joten tarvitaan vähintään 8 + 1 = 9 laatikkoa. | Arvosteluohje: Naisten paitojen lisääminen tai ylöspäin pyöristämisen unohtaminen (vastaus 8) antaa 0 pistettä.","fill","Pylväsdiagrammin tiedot ylimääräisellä tiedolla + ylöspäin pyöristämisen jakojäännöslogiikka",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "fi") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
