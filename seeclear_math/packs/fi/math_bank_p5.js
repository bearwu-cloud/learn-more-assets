(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['fi']=r.LM_MATH_BANKS_BY_LANG['fi']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Kanta ' + base + ' ' + u + '</text>' +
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
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Kanta ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Kanta ' + base + ' ' + u + '</text>' +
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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Yläkanta ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Alakanta ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">Pituus ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">Leveys ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">Korkeus ' + Hh + ' ' + u + '</text>' +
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
        [0, 'P'], [45, 'Koillinen'], [90, 'itä'], [135, 'Kaakko'],
        [180, 'etelä'], [225, 'Lounas'], [270, 'länsi'], [315, 'Luode']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Henkilömäärä') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', 'kolme miljoonaa neljäsataaviisituhatta kaksisataa', 'kolme miljoonaa neljäsataaviisikymmentätuhatta kaksisataa', 'kolmekymmentäneljä miljoonaa viisikymmentätuhatta kaksisataa', 'kolme miljoonaa neljäsataatuhatta nolla viisituhatta kaksisataa'],
        ['6 080 500', 'kuusi miljoonaa kahdeksankymmentätuhatta viisisataa', 'kuusi miljoonaa kahdeksansataatuhatta viisisataa', 'kuusikymmentä miljoonaa kahdeksansataatuhatta viisisataa', 'kuusi miljoonaa kahdeksankymmentäviisituhatta'],
        ['8 500 040', 'kahdeksan miljoonaa viisisataatuhatta neljäkymmentä', 'kahdeksan miljoonaa viisikymmentätuhatta neljäkymmentä', 'kahdeksan miljoonaa viisisataatuhatta neljäsataa', 'kahdeksankymmentäviisi miljoonaa neljäkymmentä']
      ]);
      return H.mkQ(1, 'Kirjoita moninumeroinen luku "' + pack[0] + '" sanoin (lukusanana):',
        pack[1], [pack[2], pack[3], pack[4]], 'Luku jaetaan kolmen numeron ryhmiin (miljoonat, tuhannet, ykköset) oikealta vasemmalle; väliin jääviä nollia ei lueta sanalla "nolla".', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['kaksikymmentä miljoonaa viisisataatuhatta kolmesataa', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['neljäkymmentäkolme miljoonaa seitsemänkymmentä', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['seitsemänkymmentä miljoonaa kahdeksankymmentäneljätuhatta', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, 'Kirjoita luku ” ' + pack[0] + '" numeroina:',
        pack[1], [pack[2], pack[3], pack[4]], 'Kirjoitetaan ensin miljoonien ja tuhansien numerot ja täydennetään loppuun loput numerot (tarvittaessa nollilla), jolloin saadaan ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, 'Mikä neljästä luvusta ” ' + num + '", numero "' + d + '" on missä lukuyksikössä?',
        'Miljoonat', ['Satatuhansien paikka', 'Kymmenet miljoonat', 'Kymmentuhannet'],
        'Oikealta laskien 7. numero on miljoonien paikalla, joten ' + d + ' tarkoittaa lukua ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, 'Mikä neljästä luvusta ” ' + num + '” numero ” ' + d + '" vastaa mitä arvoa?',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' on miljoonien paikalla ja vastaa lukua ' + d + ' 000 000(' + d + ' miljoonaa).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, 'Hajota luku ' + num.toLocaleString('en-US') + ' pyöristettynä kymmenentuhannen tarkkuuteen:',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        'Kymmenentuhannen tarkkuuteen pyöristettäessä katsotaan tuhansien numeroa "' + th + '" (≥ 5, pyöristetään ylöspäin): kymmenentuhansien numeroon lisätään 1 ja loput numerot korvataan nollilla, saadaan ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, 'Hajota luku ' + num.toLocaleString('en-US') + ' pyöristettynä sadantuhannen tarkkuuteen:',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        'Katsotaan kymmenentuhansien numeroa "' + tm + '" (< 5, pyöristetään alaspäin): sadantuhansien numero pysyy samana ja viisi viimeistä numeroa korvataan nollilla, saadaan ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'Hongkongin kokonaismatkailijamäärä eräänä vuonna oli ' + num.toLocaleString('en-US') + ' kävijää. Mikä on tämä määrä pyöristettynä miljoonan tarkkuuteen?',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        'Katsotaan sadantuhansien numeroa ' + hm + ' ≥ 5, pyöristetään ylöspäin miljoonien paikkaan (lisätään 1), jolloin saadaan ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, 'Hajota luku ' + (w * 10000).toLocaleString('en-US') + ' ilmaistuna kymmeninätuhansina:',
        w + ' kymmentätuhatta', [(w * 10) + ' kymmentätuhatta', H.fmt(w / 10, 1) + ' kymmentätuhatta', (w * 100) + ' kymmentätuhatta'],
        'Poistamalla lopusta 4 nollaa luku muutetaan kymmeniksituhansiksi: ' + w + ' kymmentätuhatta.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, 'Kuinka monta kymmentätuhatta on sata miljoonaa? Kun "' + yi + ' sataa miljoonaa" kirjoitetaan numeroin, kuinka monta nollaa on numeron ' + yi + ' perässä?',
        '10 000 kymmentätuhatta, perässä on 8 nollaa', ['1 000 kymmentätuhatta, perässä on 7 nollaa', '100 kymmentätuhatta, perässä on 6 nollaa', '100 000 kymmentätuhatta, perässä on 9 nollaa'],
        '1 sata miljoonaa = 100 000 000 = 10 000 kymmentätuhatta, ja perässä on yhteensä 8 nollaa.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, 'Järjestä seuraavat neljä moninumeroista lukua pienimmästä suurimpaan (pisteet vain täysin oikeasta järjestyksestä): 989 999, 1 002 000, 1 020 000, 998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'Vertaa ensin numeroiden määrää (6-numeroinen < 7-numeroinen) ja samanpituisissa luvuissa vertaa numeroita vasemmalta oikealle suurimmasta lukuyksiköstä alkaen.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, 'Kirjaston kirjahyllyseinä on jaettu ' + boxes + ' suunnilleen samankokoiseen lokeroon, ja yhdessä lokerossa on noin ' + perBox + ' kirjaa. Arvioi, kuinka monta kirjaa koko seinällä on yhteensä?',
        'noin ' + est + ' kirjaa', ['noin ' + (perBox + boxes) + ' kirjaa', 'noin ' + (est * 10) + ' kirjaa', 'noin ' + Math.round(est / 2) + ' kirjaa'],
        'Arviointi osiotekniikalla (otantamenetelmä): ' + perBox + ' × ' + boxes + ' = ' + est + ' kirjaa.', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, 'Muodosta numerokorteilla "0, 2, 5, 7, 8, 9" SUURIN mahdollinen 6-numeroinen luku (jokaista korttia saa käyttää vain kerran):',
        '987 520', ['987 502', '987 250', '897 520'],
        'Asetetaan numerot suurimmasta pienimpään vasemmalta oikealle: 987 520.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, 'Muodosta numerokorteilla "0, 0, 3, 5, 7, 9" PIENIN mahdollinen 6-numeroinen luku (jokaista korttia saa käyttää vain kerran):',
        '300 579', ['003 579', '305 079', '357 900'],
        'Ensimmäinen numero ei saa olla 0! Aloitetaan pienimmällä nollasta poikkeavalla numerolla 3, laitetaan kaikki nollat heti sen jälkeen ja loput suuruusjärjestyksessä: 300 579.',
        { mode: 'mc', trap: 'Pienimmän moninumeroisen luvun ensimmäinen numero ei voi olla 0' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, 'Hajota luku ' + num.toLocaleString('en-US') + ' pyöristettynä kymmenentuhannen tarkkuuteen:',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        'Ketjupyöristysansa! Tuhansien numero on 6 (pyöristetään ylöspäin), jolloin kymmenentuhannet 9→10 ja edelleen sadattuhannet 9→10 siirtyvät aina miljooniin asti, saadaan ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: 'Ketjupyöristys ylöspäin numeron 9 kohdalla' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'Kun eräs kokonaisluku pyöristetään kymmenentuhannen tarkkuuteen, tulos on ' + (k * 10000).toLocaleString('en-US') + '. Mikä on SUURIN mahdollinen alkuperäinen luku?',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        'Jotta alaspäin pyöristettynä saadaan ' + k + ' kymmentätuhatta, tuhansien numero voi olla enintään 4 ja loput numerot 9, joten suurin mahdollinen luku on ' + maxOrig.toLocaleString('en-US') + ' (pienin taas on ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: 'Suurimman ja pienimmän mahdollisen alkuperäisen luvun päättely likiarvosta' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, 'Mikä seuraavista moninumeroisista luvuista luetaan ääneen ilman yhtäkään "nolla"-sanaa (kiinalaisessa lukujärjestelmässä)?',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        'Luetaan neljän numeron ryhmissä: 5400 kymmentätuhatta 3000 (viisikymmentäneljämiljoonaa kolmetuhatta — kaikki nollat ovat ryhmien lopussa, joten yhtään nollaa ei lueta!).',
        { mode: 'mc', trap: 'Sääntö: neljän numeron ryhmien lopussa olevia nollia ei lueta' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, 'Mitä "12" tarkoittaa luvussa "12,340,000"?',
        '12 miljoonaa (1 200 kymmentätuhatta)', ['120 000 (12 kymmentätuhatta)', '120 miljoonaa', '1 200'],
        'Englantilainen pilkku jakaa luvun 3 numeron ryhmiin: 12,340,000 on 8-numeroinen luku (1 234 kymmentätuhatta), joten 12 tarkoittaa 12 miljoonaa (1 200 kymmentätuhatta). Älä sekoita pilkkua kymmeniintuhansiin!',
        { mode: 'mc', trap: '3 numeron ryhmittely (pilkku) vs. 4 numeron ryhmittely (kymmenettuhannet)' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, 'Kuinka monta kertaa suurempi on vasemmanpuoleisen numeron "4" arvo kuin oikeanpuoleisen numeron "4" arvo luvussa "4 840 000"?',
        '100-kertainen', ['10-kertainen', '1000-kertainen', '2-kertainen'],
        'Vasemmanpuoleinen 4 on miljoonien paikalla (4 000 000) ja oikeanpuoleinen 4 on kymmenientuhansien paikalla (40 000). Eroa on 2 lukuyksikköä eli 100-kertainen arvo!',
        { mode: 'fill', trap: 'Saman numeron paikka-arvojen välinen monikertasuhde' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'Kokonaisluku pyöristettynä kymmenentuhannen tarkkuuteen on noin ' + base.toLocaleString('en-US') + '. Mikä on sen suurimman ja pienimmän mahdollisen arvon erotus?',
        '9 999', ['10 000', '5 000', '9 000'],
        'Suurin mahdollinen arvo on ' + (base + 4999).toLocaleString('en-US') + ' ja pienin on ' + (base - 5000).toLocaleString('en-US') + '. Erotus on 4 999 + 5 000 = 9 999!',
        { mode: 'word', trap: 'Likiarvon suurimman ja pienimmän alkuperäisen luvun erotus = 9 999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, 'Muodosta numeroista "0, 2, 4, 6, 7, 9" 6-numeroinen PARITON luku, joka on lähimpänä lukua 700 000 (jokaista korttia käytetään kerran):',
        '702 469', ['697 420', '702 496', '697 240'],
        'Verrataan lukuja lähellä lukua 700 000: 702 469 (erotus 2 469) vs. 697 420 (parillinen, ei kelpaa! Suurin 6:lla alkava pariton luku on 694 207, erotus 5 793). Lähin pariton luku on siis 702 469!',
        { mode: 'mc', trap: 'Lähimmän arvon ja parillisuuden/parittomuuden huomioiminen' });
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
      return H.mkQ(1, 'Laske: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ? (supistetussa muodossa)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        'Lavennetaan yhteiseen nimittäjään ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Laske: ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ? (supistetussa muodossa)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        'Käytetään pyj = ' + den + ' yhteisenä nimittäjänä: ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Laske: ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ? (supistetussa muodossa)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        'Lavennetaan samannimisiksi, vähennetään ja supistetaan supistettuun muotoon: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' 5/6';
      return H.mkQ(1, 'Laske: ' + w1 + ' 1/2 + ' + w2 + ' 1/3 = ?',
        ans, [(w1 + w2) + ' 2/5', (w1 + w2 + 1) + ' 1/6', (w1 + w2) + ' 1/6'],
        'Kokonaisluvut yhteenlaskettuna: ' + (w1 + w2) + ', murtoluvut lavennettuna 3/6 + 2/6 = 5/6, yhteensä ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' 5/12';
      return H.mkQ(1, 'Laske: ' + w1 + ' 3/4 + ' + w2 + ' 2/3 = ? (supistetussa muodossa)',
        ans, [(w1 + w2) + ' 5/12', (w1 + w2) + ' 5/7', (w1 + w2 + 1) + ' 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 5/12; yhdessä kokonaislukujen (' + w1 + '+' + w2 + ') kanssa saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' 7/12';
      return H.mkQ(1, 'Laske: ' + w1 + ' 5/6 − ' + w2 + ' 1/4 = ?',
        ans, [(w1 - w2) + ' 4/2', (w1 - w2) + ' 1/3', (w1 - w2 - 1) + ' 7/12'],
        'Yhteinen nimittäjä 12: 10/12 − 3/12 = 7/12, kokonaisluvut ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1 1/12', '3/9', '11/12', '1 1/6']
      ]);
      return H.mkQ(1, 'Laske: ' + pack[0] + ' = ? (supistetussa muodossa)', pack[1], [pack[2], pack[3], pack[4]],
        'Etsitään ensin kolmen nimittäjän pyj, lavennetaan samannimisiksi, lasketaan yhteen ja supistetaan: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' ja ' + H.frac(d - n, d);
      return H.mkQ(1, 'Laske: ' + w + ' − ' + H.frac(n, d) + ' = ? (supistetussa muodossa)',
        ans, [w + ' ja ' + H.frac(d - n, d), (w - 1) + ' ja ' + H.frac(n, d), (w - 1) + ''],
        'Hajota luku ' + w + ' lainataan 1 ja kirjoitetaan muodossa ' + (w - 1) + ' ja ' + d + '/' + d + ', vähennetään ja saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, 'Laskettaessa "1/' + pair[0] + ' + 1/' + pair[1] + '", mikä on pienin yhteinen nimittäjä laventamiseen?',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' ja ' + pair[1] + ' pienin yhteinen jaettava (pyj) on ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' 11/12 m';
      return H.mkQ(1, nm + ' Punaista nauhaa on ' + w1 + ' 1/4 m ja sinistä nauhaa ' + w2 + ' 2/3 m. Kuinka monta metriä nauhat ovat yhteensä?',
        ans, [(w1 + w2) + ' 3/7 m', (w1 + w2 + 1) + ' 1/12 m', (w1 + w2) + ' 5/12 m'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12; yhteensä ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' 7/20 L';
      return H.mkQ(1, 'Jääkaapissa oli maitoa ' + w + ' 3/4 L, ' + H.pick(H.NAMES) + ' ja aamiaisella siitä juotiin 2/5 L. Kuinka monta litraa maitoa jäi jäljelle?',
        ans, [w + ' 1/1 L', (w - 1) + ' 7/20 L', w + ' 11/20 L'],
        'Yhteinen nimittäjä 20: 15/20 − 8/20 = 7/20, jäljellä ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, 'Kuinka paljon suurempi on "5/6" kuin "3/4"? (Vastaus supistetussa muodossa)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' 7/12';
      var wrong = (w1 - w2) + ' 5/12';
      return H.mkQ(2, 'Laske: ' + w1 + ' 1/4 − ' + w2 + ' 2/3 = ? (supistetussa muodossa)',
        ans, [wrong, (w1 - w2) + ' 7/12', (w1 - w2 - 1) + ' 5/12'],
        'Lainaamisen ansa vähennyslaskussa! Koska 3/12:sta ei voi vähentää 8/12:aa, kokonaisluvusta täytyy lainata 1, jolloin saadaan 15/12 (15/12 − 8/12 = 7/12). Älä käännä vähennyslaskua toisin päin laskemalla ' + wrong + '!',
        { mode: 'mc', trap: 'Erinimisten sekalukujen vähennyslasku lainaamalla 1' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, 'Laske: 4 − (1 1/2 + 3/4) = ? (supistetussa muodossa)',
        '1 3/4', ['3 1/4', '2 1/4', '1 1/4'],
        'Laske ensin sulkeiden sisällä: 1 2/4 + 3/4 = 2 1/4; sitten 4 − 2 1/4 = 1 3/4 (älä unohda sulkeita ja laske virheellisesti 4 − 1 1/2 + 3/4 = 3 1/4!).',
        { mode: 'fill', trap: 'Sulkeiden laskujärjestys ja yhteenlasku miinusmerkin jälkeen' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ' n reppu painaa 2 3/5 kg, ja se on ' + p[1] + ' n reppua 3/4 kg KEVYEMPI. Kuinka paljon painaa ' + p[1] + ' n reppu?',
        '3 7/20 kg', ['1 17/20 kg', '2 17/20 kg', '3 3/20 kg'],
        'Käänteisen vertailun ansa! ' + p[0] + ' on kevyempi, joten ' + p[1] + ' on painavampi. Täytyy laskea yhteen: 2 12/20 + 15/20 = 3 7/20 kg (älä vähennä sanan "kevyempi" takia!).',
        { mode: 'word', trap: 'Käänteinen vertailu: A on X kevyempi kuin B, etsi B' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Laskettaessa "2/5 + 1/3" osoittajat laskettiin suoraan yhteen ja nimittäjät suoraan yhteen, jolloin saatiin "3/8". Onko oikea vastaus suurempi vai pienempi kuin "3/8", ja kuinka paljon?',
        'Suurempi, 43/120 suurempi', ['Yhtä suuret', 'Pienempi, 1/15 pienempi', 'Suurempi, 11/15 suurempi'],
        'Oikea lasku: 2/5 + 1/3 = 6/15 + 5/15 = 11/15; 11/15 − 3/8 = 88/120 − 45/120 = 43/120! Nimittäjiä ei saa laskea suoraan yhteen.',
        { mode: 'mc', trap: 'Virhekäsitys: osoittajien ja nimittäjien laskeminen erikseen yhteen' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' Äidinkielen kertaamiseen kului 1 1/4 tuntia ja matematiikan kertaamiseen 40 minuuttia. Kuinka monta TUNTIA kertaamiseen kului yhteensä? (Ilmoita supistettuna sekalukuna)',
        '1 11/12 tuntia', ['1 41/60 tuntia', '2 1/12 tuntia', '1 3/4 tuntia'],
        'Muunnetaan ensin 40 minuuttia tunneiksi: 40/60 = 2/3 tuntia; 1 1/4 + 2/3 = 1 3/12 + 8/12 = 1 11/12 tuntia.',
        { mode: 'word', trap: 'Tuntien (murtoluku) ja minuuttien yksikkömuunnos' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, 'Laske: 5/12 + 1/4 = ? (Murtolukuvastaus on ilmoitettava supistetussa muodossa)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12, mutta 4. luokasta alkaen vastaus on aina supistettava supistettuun muotoon 2/3 (vastauksesta 8/12 vähennetään pisteitä tai siitä saa 0 pistettä).',
        { mode: 'mc', trap: 'Murtolukuvastaus täytyy aina supistaa supistettuun muotoon' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, 'Nauha on 5 m pitkä. Ensimmäisellä kerralla siitä leikataan 1 5/6 m ja toisella kerralla 1/4 m enemmän kuin ensimmäisellä kerralla. Kuinka monta metriä nauhaa jää jäljelle? (Kirjoita lauseke sulkeiden avulla.)',
        '1 1/12 m', ['2 11/12 m', '1 11/12 m', '3 1/12 m'],
        'Toisella kerralla leikataan 1 5/6 + 1/4 = 2 1/12 m; jäljelle jää = 5 − (1 5/6 + 2 1/12) = 5 − 3 11/12 = 1 1/12 m.',
        { mode: 'word', trap: 'Monivaiheinen vertailu + lauseke sulkeilla' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'Näppärä laskutapa: ' + w1 + ' 5/8 + ' + w2 + ' 4/9 + ' + w3 + ' 3/8 − 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' 1/8', String(ans + 1)],
        'Käytä yhteenlaskun vaihdantalakia samannimisten yhdistämiseen: (' + w1 + ' 5/8 + ' + w3 + ' 3/8) + (' + w2 + ' 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Näppärä lasku samannimisillä murtoluvuilla' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, 'Laske: ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        'Supista kokonaisluku ja nimittäjä ensin: ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', ja kerro sitten osoittajalla, jolloin saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, 'Laske: ' + pack[0] + ' = ? (Supista ristiin ensin ja anna vastaus supistetussa muodossa.)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Supista osoittajat ja nimittäjät ristiin ennen kertolaskua; supistettu vastaus on ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, 'Laske: ' + w + ' ja ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'Muuta sekaluku ensin epämurtoluvuksi ' + (w * d + n) + '/' + d + ' ja supista sitten luvun ' + k + ' kanssa, jolloin saadaan ' + ans + ' (älä kerro pelkkiä kokonaislukuja!).', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 2/5 × 5/8', '1 1/2', '2 1/4', '3/4', '1 1/4'],
        ['1 3/7 × 7/15', '2/3', '1 1/5', '1/3', '1 2/3'],
        ['3 1/3 × 3/5', '2', '3 1/5', '1 2/3', '3']
      ]);
      return H.mkQ(1, 'Laske: ' + pack[0] + ' = ? (supistetussa muodossa)', pack[1], [pack[2], pack[3], pack[4]],
        'Muuta sekaluku ensin epämurtoluvuksi ja supista sitten ristiin, jolloin saadaan ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 1/2 × 1 1/3', '2', '1 1/6', '2 1/6', '1 2/3'],
        ['2 1/4 × 1 1/3', '3', '2 1/12', '2 1/3', '3 1/4'],
        ['1 3/5 × 1 1/4', '2', '1 3/20', '2 3/20', '1 4/5']
      ]);
      return H.mkQ(1, 'Laske: ' + pack[0] + ' = ? (supistetussa muodossa)', pack[1], [pack[2], pack[3], pack[4]],
        'Molemmat sekaluvut on muutettava epämurtoluvuiksi ennen ristiin supistamista ja kertomista (älä kerro kokonaislukuja ja murtolukuja erikseen!), jolloin saadaan ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, 'Laske: ' + pack[0] + ' = ? (supistetussa muodossa)', pack[1], [pack[2], pack[3], pack[4]],
        'Kolmen murtoluvun tulossa yhteiset tekijät voidaan supistaa ristiin kerralla, jolloin saadaan ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, 'Lukukulmassa on yhteensä ' + tot + ' satukirjaa, joista ' + H.frac(num, den) + ' on kiinankielisiä kirjoja. Kuinka monta kiinankielistä kirjaa on?',
        ans + ' kirjaa', [(tot - ans) + ' kirjaa', (ans + 4) + ' kirjaa', Math.round(tot / den) + ' kirjaa'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' kirjaa.', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' tuntia on kuinka monta minuuttia?',
        f[2] + ' minuuttia', [(f[2] + 10) + ' minuuttia', (60 - f[2]) + ' minuuttia', (f[0] * 10) + ' minuuttia'],
        '1 tunti = 60 minuuttia: ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' minuuttia.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 3/4 m²';
      return H.mkQ(1, 'Suorakulmion muotoisen kankaan pituus on 2 1/2 m ja leveys 1 1/2 m. Mikä on sen pinta-ala (m²)?',
        ans, ['2 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 3/4 m² (älä laske virheellisesti 2×1 ja 1/2×1/2 = 2 1/4!).', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, 'Päättele laskematta, minkä lausekkeen tulo on PIENEMPI KUIN 3/5?',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 1/3', '3/5 × 5/5'],
        'Kun luku kerrotaan yhtä pienemmällä aidolla murtoluvulla (4/7), tulo on alkuperäistä lukua pienempi; yhtä suuremmalla kerrottaessa se kasvaa.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' Pöydällä on ' + tot + ' euroa taskurahaa. Siitä käytetään 3/8 koulutarvikkeisiin. Kuinka monta euroa jää jäljelle?',
        ans + ' €', [(tot - ans) + ' €', (ans - 5) + ' €', (tot / 8) + ' €'],
        'Jäljelle jää 1 − 3/8 = 5/8; jäljellä on ' + tot + ' × 5/8 = ' + ans + ' euroa.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, 'Yksi riisipussi painaa 3/4 kg. Jos otetaan ' + H.pick(H.ADULTS) + ' osti ' + bags + ' pussia, kuinka monta kilogrammaa ne painavat yhteensä?',
        H.mixedFrac(bags * 3, 4) + ' kg', [H.mixedFrac(bags, 4) + ' kg', (bags + 3) + ' kg', (ans + 1) + ' kg'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' kg PAINAVAMPI.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' 3/4 kg';
      var wrong = H.mixedFrac(tot * 3, 4) + ' kg';
      return H.mkQ(2, 'Mansikkarasia painaa ' + tot + ' kg. Perhe söi siitä "1/4 kg" (huomaa yksikkö!). Kuinka monta kilogrammaa jää jäljelle?',
        ans, [wrong, '1/4 kg', (tot - 1) + ' 1/4 kg'],
        'Tyypillinen sanallinen ansa! "1/4 kg" yksiköllä varustettuna tarkoittaa tarkkaa painoa, joten käytetään vähennyslaskua: ' + tot + ' − 1/4 = ' + ans + ' (kertolaskua käytetään vain, jos yksikköä "kg" ei ole: ' + wrong + '!)。',
        { mode: 'mc', trap: 'Murtoluku yksiköllä (vähennyslasku) vs. ilman yksikköä (kertolasku)' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + ' Laskiessaan "2 1/2 × 2 1/2" oppilas kirjoitti "2×2 + 1/2×1/2 = 4 1/4". Kuinka paljon oikea vastaus on suurempi kuin hänen väärä vastauksensa?',
        '2', ['0 (hän laski oikein)', '1 3/4', '1'],
        'Oikein: 5/2 × 5/2 = 25/4 = 6 1/4; se on 2 suurempi kuin 4 1/4 (sekaluvut on muutettava epämurtoluvuiksi ennen kertomista!).',
        { mode: 'mc', trap: 'Sekalukujen kertolaskussa kokonais- ja murtolukuosia ei saa kertoa erikseen' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' Sarjakuvakirjassa on ' + tot + ' sivua. Ensimmäisenä päivänä siitä luettiin 1/3 ja toisena päivänä JÄLJELLÄ OLEVASTA 1/4. Kuinka monta sivua luettiin toisena päivänä?',
        day2 + ' sivua', [(tot / 4) + ' sivua', (tot / 3) + ' sivua', (tot / 2) + ' sivua'],
        'Ensimmäisen päivän jälkeen jäi jäljelle ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' sivua; toisena päivänä luettiin ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' sivua (älä laske suoraan ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: 'Murtoluku "jäljellä olevasta osasta"' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 1/2 kg'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, 'Jokainen säilyketölkki painaa 3/8 kg. Kuinka monta kilogrammaa TUSINA samanlaista tölkkiä painaa yhteensä?',
        ans, ['2 1/4 kg', '3 3/8 kg', '9 kg'],
        'Piilotettu lukumäärä "tusina = 12 kpl": 3/8 × 12 = 9/2 = 4 1/2 kg.',
        { mode: 'fill', trap: 'Piilotettu lukumäärä: tusina = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, 'Laske: (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        'Käytä osittelulakia ja supista erikseen: 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23.',
        { mode: 'fill', trap: 'Murtolukujen kertolaskun osittelulaki' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, 'Laske: 5/6 − 1/6 × 3 = ? (supistettuun muotoon)',
        '1/3', ['2', '2/3', '1/2'],
        'Laskujärjestysansa! Laske ensin kertolasku 1/6 × 3 = 1/2 ja sitten 5/6 − 3/6 = 2/6 = 1/3 (älä vähennä ensin 4/6 × 3 = 2!).',
        { mode: 'mc', trap: 'Kertolasku ennen vähennyslaskua (varo laskemasta vasemmalta oikealle)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, 'Vesisäiliössä oli aluksi ' + tot + ' L vettä. Aamupäivällä käytettiin 1/4 kaikesta vedestä ja iltapäivällä JÄLJELLÄ OLEVASTA 1/3. Kuinka monta litraa vettä jäi lopuksi jäljelle? (Kirjoita lauseke sulkeiden avulla.)',
        left + ' L', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' L', (tot / 4) + ' L', (tot * 3 / 4) + ' L'],
        'Lauseke: ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' L.',
        { mode: 'word', trap: 'Kaksivaiheinen jäljellä olevan osuuden kertolasku' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'Näppärä laskutapa: ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        'Ota yhteinen tekijä ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: 'Näppärä lasku ottamalla yhteinen tekijä' });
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
      return H.mkQ(1, 'Laske: ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        'Murtoluvulla jakaminen on sama kuin käänteisluvulla kertominen: ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, 'Laske: ' + n + '/' + d + ' ÷ ' + k + ' = ? (supistetussa muodossa)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        'Jakaminen luvulla ' + k + ' on sama kuin kertominen luvulla 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, 'Laske: ' + pack[0] + ' = ? (supistetussa muodossa)', pack[1], [pack[2], pack[3], pack[4]],
        'Pidä jaettava ennallaan, vaihda "÷" merkiksi "×" ja käännä jakaja käänteisluvuksi; supistamalla saadaan ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 2/5 ÷ 4', '3/5', '2 1/10', '9 3/5', '2/5'],
        ['3 1/3 ÷ 5', '2/3', '16 2/3', '3/5', '1 2/3'],
        ['4 1/2 ÷ 3', '1 1/2', '13 1/2', '1 1/6', '2 1/2']
      ]);
      return H.mkQ(1, 'Laske: ' + pack[0] + ' = ? (supistetussa muodossa)', pack[1], [pack[2], pack[3], pack[4]],
        'Muuta sekaluku ensin epämurtoluvuksi, kerro kokonaisluvun käänteisluvulla ja supista, jolloin saadaan ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 1/4 ÷ 1 1/2', '1 1/2', '2 1/2', '3 3/8', '2/3'],
        ['3 1/3 ÷ 1 2/3', '2', '3', '1/2', '5 5/9'],
        ['2 2/5 ÷ 1 1/5', '2', '2 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, 'Laske: ' + pack[0] + ' = ? (supistetussa muodossa)', pack[1], [pack[2], pack[3], pack[4]],
        'Muuta molemmat sekaluvut ensin epämurtoluvuiksi, muuta jakolasku käänteisluvulla kertomiseksi ja supista, jolloin saadaan ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 1/3', '3/7'], ['1 2/5', '5/7'], ['1 3/4', '4/7']]);
      return H.mkQ(1, 'Mikä on sekaluvun "' + pair[0] + '" käänteisluku?',
        pair[1], ['2 3/1', '7/3', '1/2'],
        'Muuta sekaluku ensin epämurtoluvuksi ja vaihda osoittajan ja nimittäjän paikkaa, jolloin käänteisluvuksi saadaan ' + pair[1] + ' (lukujen tulo on aina 1).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'Kaupassa on ' + tot + ' kg riisiä. Jos jokaiseen pussiin pakataan ' + cap[0] + '/' + cap[1] + ' kg riisiä, kuinka monta täyttä pussia saadaan?',
        bags + ' pussia', [(bags + 2) + ' pussia', (bags - 1) + ' pussia', Math.round(bags / 2) + ' pussia'],
        'Pussien määrä = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' pussia.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, 'Laske: 3/4 × 2/5 ÷ 3/10 = ? (supistettuun muotoon)',
        '1', ['9/100', '2', '1/2'],
        'Muuta kaikki kertolaskuksi: 3/4 × 2/5 × 10/3 = 1.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, 'Laske: 1/2 + 3/4 ÷ 3/2 = ? (supistettuun muotoon)',
        '1', ['5/6', '1 1/4', '3/4'],
        'Laske ensin jakolasku 3/4 × 2/3 = 1/2 ja sitten 1/2 + 1/2 = 1.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, 'Laske: (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        'Laske ensin sulkeiden sisällä 4/6 + 1/6 = 5/6 ja jaa sitten luvulla 5/6, jolloin saadaan 1.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, 'Suorakulmion muotoisen kukkapenkin pinta-ala on 3 3/4 m² ja pituus 2 1/2 m. Mikä on sen leveys metreinä?',
        '1 1/2 m', ['1 1/4 m', '9 3/8 m', '2 m'],
        'Leveys = pinta-ala ÷ pituus = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 1/2 m.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, 'Minkä seuraavista lausekkeista tulos on SUUREMPI KUIN 4/5?',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 1/4'],
        'Jakaminen yhtä pienemmällä aidolla murtoluvulla (2/3) on sama kuin kertominen yhtä suuremmalla käänteisluvulla (3/2), joten osamäärä on suurempi kuin alkuperäinen luku!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' 2 L mehua kaadetaan pulloihin, joihin kuhunkin mahtuu 3/5 L. Kuinka monta pulloa saadaan enintään täyteen, ja kuinka monta litraa mehua jää jäljelle?',
        '3 pulloa, jäljelle jää 1/5 L', ['3 pulloa, jäljelle jää 1/3 L', '4 pulloa, jäljelle jää 0 L', '3 pulloa, jäljelle jää 2/5 L'],
        'Klassinen ansa! 2 ÷ 3/5 = 3 1/3 pulloa, missä "1/3" tarkoittaa 1/3 pulloa, ei 1/3 L! Todellisuudessa jäljelle jää 2 − 3 × 3/5 = 1/5 L (tai 1/3 × 3/5 = 1/5 L)!',
        { mode: 'mc', trap: 'Murtolukujen jakolaskun jakojäännösansa (1/3 pulloa ≠ 1/3 L)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, 'Laske: 3/4 ÷ 1/2 ÷ 3/2 = ? (supistettuun muotoon)',
        '1', ['2 1/4', '9/16', '1/2'],
        'Etene vasemmalta oikealle ja muuta molemmat jakajat käänteisluvuilla kertomiseksi: 3/4 × 2/1 × 2/3 = 1 (jakolaskulla ei ole liitäntälakia, joten älä laske ensin 1/2 ÷ 3/2!).',
        { mode: 'mc', trap: 'Peräkkäisessä murtolukujen jakolaskussa kahta viimeistä ei saa ryhmitellä yhteen' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' Satukirjasta on luettu 3/5, mikä on tasan ' + part + ' sivua. Kuinka monta sivua kirjassa on yhteensä?',
        tot + ' sivua', [H.fmt(H.rd(part * 3 / 5, 1)) + ' sivua', (tot - part) + ' sivua', (part + 20) + ' sivua'],
        'Kokonaisuuden laskeminen käänteisesti jakolaskulla: ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' sivua (älä kerro suoraan luvulla 3/5!).',
        { mode: 'fill', trap: 'Kokonaisuuden selvittäminen murto-osan avulla' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, 'Mikä seuraavista käänteislukua koskevista väitteistä on 【VÄÄRIN】?',
        'Luvun 0 käänteisluku on 0',
        ['Luvun 1 käänteisluku on 1', 'Aidon murtoluvun käänteisluku on aina suurempi kuin 1', 'Kahden toistensa käänteisluvun tulo on aina 1'],
        'Mikään luku kerrottuna nollalla ei ole 1 (eikä nimittäjä voi olla 0), joten luvulla 0 ei ole käänteislukua!',
        { mode: 'mc', trap: 'Luvulla 0 ei ole käänteislukua' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' 3 km:n kävelyyn kului 3/4 tuntia. Kuinka monta tuntia kuluu keskimäärin 【1 km:n matkaan】?',
        '1/4 tuntia', ['4 tuntia', '2 1/4 tuntia', '3/4 tuntia'],
        'Lue kysymys tarkasti: kysytty yksikkö on tunti! Kun kysytään tunteja, laita tunnit jaettavaksi: 3/4 ÷ 3 = 1/4 tuntia (3 ÷ 3/4 = 4 tarkoittaa 4 km tunnissa!).',
        { mode: 'mc', trap: 'Murtolukujen yksikkötehtävä: erota jaettava ja jakaja' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, 'Mikä seuraavista muunnoksista on 【OIKEIN】 laskettaessa 2/3 ÷ 4/5?',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        'Murtolukujen jakolaskusääntö: ensimmäinen pysyy samana, jakolasku muuttuu kertolaskuksi ja jakaja käännetään käänteisluvuksi. Vain jakaja 4/5 käännetään luvuksi 5/4.',
        { mode: 'mc', trap: 'Älä käännä jaettavaa' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, 'Työryhmä rakentaa pyörätietä. Koko pituudesta on rakennettu 3/8, ja rakentamatta on vielä ' + left + ' km. Kuinka pitkä pyörätie on yhteensä kilometreinä? (Käytä lausekkeessa sulkeita)',
        tot + ' km', [H.fmt(H.rd(left * 8 / 3, 1)) + ' km', (left + 15) + ' km', (tot - left) + ' km'],
        'Jäljellä olevat ' + left + ' km vastaavat osuutta (1 − 3/8) = 5/8 koko pituudesta; koko pituus = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' km.',
        { mode: 'word', trap: 'Koko pituuden laskeminen jäljellä olevasta määrästä' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, 'Laske: (3 1/2 − 1 3/4) ÷ 7/8 + 1/2 = ? (supistettuun muotoon)',
        '2 1/2', ['2', '1 1/2', '3 1/2'],
        'Sulkeissa: 3 2/4 − 1 3/4 = 1 3/4 = 7/4; jako: 7/4 × 8/7 = 2; lopuksi + 1/2 = 2 1/2.',
        { mode: 'word', trap: 'Sekalukujen lainaaminen + käänteisluvulla jakaminen + yhteenlasku' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, 'Desimaaliluvussa 4.18 ' + d + '” numero ” ' + d + '" on missä lukuyksikössä?',
        'Tuhannesosat', ['Sadasosat', 'Kymmenesosat', 'Kymmenestuhannesosat'],
        '1. desimaali on kymmenesosat, 2. on sadasosat ja 3. on tuhannesosat.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, 'Luvussa 7.05 ' + d + '” numero ” ' + d + '" vastaa mitä arvoa?',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' on tuhannesosien paikalla ja tarkoittaa lukua ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, 'Mikä on desimaaliluvun 12.045 oikea lukutapa?',
        'Kaksitoista pilkku nolla neljä viisi', ['Kaksitoista pilkku nolla neljäkymmentäviisi', 'Kaksitoista pilkku neljä viisi', 'Yksi kaksi pilkku nolla neljä viisi'],
        'Kokonaisosa luetaan normaalisti "kaksitoista", ja desimaaliosa luetaan numero kerrallaan "nolla neljä viisi", ei "neljäkymmentäviisi".', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, 'Muunna murtoluku ' + n + '/8 desimaaliluvuksi:', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (muista: 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, 'Muunna sekaluku ' + w + ' ja ' + pair[0] + '/' + pair[1] + ' desimaaliluvuksi:',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        'Kokonaisosa pysyy samana; muunna murto-osa desimaaliluvuksi ja yhdistä: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, 'Muunna desimaaliluku ' + pair[0] + ' supistettuun murtolukumuotoon:', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100, supistettuna ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, 'Muunna desimaaliluku ' + pair[0] + ' supistettuun murtolukumuotoon:', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        'Jaa osoittaja ja nimittäjä suurimmalla yhteisellä tekijällä supistettuun muotoon: ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, 'Muunna desimaaliluku ' + (w + pair[0]) + ' supistettuun sekalukumuotoon:',
        w + ' ja ' + pair[1], [w + ' 1/2', (w + 1) + ' ja ' + pair[1], pair[1]],
        'Kokonaisosa on ' + w + ', ja desimaaliosa ' + pair[0] + ' on ' + pair[1] + ', yhdessä ' + w + ' ja ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, 'Laske: 4.325 + 1.875 = ? (jätä lopusta turhat nollat pois)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200, lopun nollat poistettuna 6.2.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, 'Hajota luku ' + ml + ' mL litroiksi (desimaalilukuna):',
        ans + ' L', [H.fmt(ml / 100, 2) + ' L', H.fmt(ml / 10, 1) + ' L', ml + ' L'],
        '1 L = 1000 mL: ' + ml + ' ÷ 1000 = ' + ans + ' L.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'Omenapussi painaa ' + g + ' g. Kuinka monta kilogrammaa se painaa? (desimaalilukuna)',
        ans + ' kg', [H.fmt(g / 100, 2) + ' kg', (g * 1000) + ' kg', H.fmt(g / 10, 1) + ' kg'],
        g + ' ÷ 1000 = ' + ans + ' kg PAINAVAMPI.', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, 'Muunna murtoluku ' + pair[0] + ' desimaaliluvuksi (kahden desimaalin tarkkuudella):',
        pair[1], [pair[2], pair[3], pair[4]], 'Jaa kolmanteen desimaaliin ja pyöristä: ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, 'Järjestä seuraavat neljä desimaalilukua suurimmasta pienimpään (pisteet vain täysin oikeasta): 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        'Tasaa kolmeen desimaaliin vertailua varten: 0.405 > 0.400 > 0.399 > 0.049 (pidempi desimaaliosa ei tee luvusta suurempaa!).',
        { mode: 'mc', trap: 'Enemmän desimaaleja ei tarkoita suurempaa lukua' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, 'Järjestä luvut 3/8, 0.38, 2/5, 0.308 pienimmästä suurimpaan (pisteet vain täysin oikeasta):',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'Muunna kaikki kolmen desimaalin luvuiksi: 0.308 < 0.375 (3/8) < 0.380 < 0.400 (2/5).',
        { mode: 'mc', trap: 'Murtolukujen ja kolmidesimaalisten lukujen järjestäminen' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, 'Pyöristä desimaaliluku 3.996 【sadasosien】 tarkkuudelle (kahden desimaalin tarkkuudella). Mikä on oikea merkintä?',
        '4.00', ['4', '3.99', '3.90'],
        'Tuhannesosa 6 pyöristyy ylöspäin aiheuttaen ketjupyöristyksen lukuun 4.00; sadasosien tarkkuudessa lopun kaksi nollaa osoittavat tarkkuuden ja ne täytyy säilyttää: 4.00!',
        { mode: 'mc', trap: 'Pyöristettäessä merkitsevät lopun nollat säilytetään' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, 'Laske: 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        'Kirjoita 10 muodossa 10.000 ja vähennä lainaamalla peräkkäin: 10.000 − 2.045 = 7.955.',
        { mode: 'fill', trap: 'Desimaaliluvun vähentäminen kokonaisluvusta nollia täydentämällä' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, 'Kirjoita luku ” ' + kg + ' kg ' + g + ' g kilogrammoina (desimaalilukuna):',
        ans + ' kg', [kg + '.' + g + ' kg', (kg * 1000 + g) + ' kg', kg + '.00' + g + ' kg'],
        g + ' g = ' + g + '/1000 kg = 0.0 ' + g + ' kg, joten yhteensä ' + ans + ' kg (älä unohda kymmenesosien nollaa ja kirjoita ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: 'Kymmenesosan nollan unohtaminen yksikkömuunnoksessa' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, 'Desimaaliluku "' + d + ' — kuinka monta tuhannesosaa (0.001) siinä on yhteensä?',
        cnt + ' kpl', [Math.round(d * 100) + ' kpl', Math.round(d * 10) + ' kpl', '5 lukua'],
        d + ' ÷ 0.001 = ' + cnt + ' kpl (älä katso vain tuhannesosien numeroa ja vastaa 0 tai 5!).',
        { mode: 'fill', trap: 'Tuhannesosien kokonaismäärä luvussa' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, 'Mikä seuraavista luvuista on lukujen 3/8 ja 2/5 välissä?',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375 ja 2/5 = 0.400; vain 0.385 on lukujen 0.375 ja 0.400 välissä.',
        { mode: 'mc', trap: 'Murtolukujen väliin jäävän desimaaliluvun löytäminen' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, 'Kolmidesimaalinen luku pyöristettynä sadasosien tarkkuudelle on 2.50. Mikä on tämän luvun suurimman ja pienimmän mahdollisen arvon erotus?',
        '0.009', ['0.01', '0.005', '0.004'],
        'Suurin mahdollinen on 2.504 ja pienin 2.495; erotus on 2.504 − 2.495 = 0.009.',
        { mode: 'word', trap: 'Pyöristetyn kolmidesimaalisen luvun ala- ja ylärajan erotus' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, 'Laske: ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        'Kerrottaessa luvulla 10 desimaalipiste siirtyy 1 paikan oikealle: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, 'Laske: ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        'Kerrottaessa luvulla 100 desimaalipiste siirtyy 2 paikkaa oikealle (täydennä nollalla): ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, 'Laske: ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        'Kerrottaessa luvulla 1000 desimaalipiste siirtyy 3 paikkaa oikealle (täydennä nollilla): ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, 'Laske: ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        'Jaettaessa luvulla 10 desimaalipiste siirtyy 1 paikan vasemmalle: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, 'Laske: ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        'Jaettaessa luvulla 100 desimaalipiste siirtyy 2 paikkaa vasemmalle (täydennä eteen nolla): ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, 'Laske: ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        'Jaettaessa luvulla 1000 desimaalipiste siirtyy 3 paikkaa vasemmalle: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' m = kuinka monta cm?', ans + ' senttimetriä',
        [H.fmt(m * 10, 2) + ' senttimetriä', H.fmt(m * 1000, 1) + ' senttimetriä', H.fmt(m / 100, 4) + ' senttimetriä'],
        '1 m = 100 cm, muunnos pienempään yksikköön kertomalla 100:lla: ' + m + ' × 100 = ' + ans + ' senttimetriä.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' cm = kuinka monta m?', ans + ' m',
        [H.fmt(cm / 10, 1) + ' m', H.fmt(cm / 1000, 3) + ' m', (cm * 100) + ' m'],
        'Muunnos suurempaan yksikköön jakamalla 100:lla: ' + cm + ' ÷ 100 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'Retkeilyreitin pituus on ' + km + ' km. Kuinka monta metriä se on?', ans + ' m',
        [H.fmt(km * 100, 1) + ' m', H.fmt(km * 10, 2) + ' m', H.fmt(km / 1000, 5) + ' m'],
        '1 km = 1000 m: ' + km + ' × 1000 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, '100 samanlaisen kopiopaperiarkin pinon paksuus on ' + thick + ' cm. Kuinka paksu yksi arkki on keskimäärin (cm)?',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, 'Täydennä sopiva luku: 0.72 × □ = 720. Mitä lukua □ tarkoittaa?',
        '1000', ['100', '10', '10000'],
        'Luvun 0.72 desimaalipiste siirtyy 3 paikkaa oikealle, jotta saadaan 720, joten kerrotaan luvulla 1000.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'Yksi kansio maksaa ' + H.money(p) + '. Kuinka paljon koulu maksaa yhteensä 100 kansiosta?',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, 'Laske: ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'Ansa: kertominen luvulla 0.01 (eli 1/100) pienentää lukua, ja desimaalipiste siirtyy 2 paikkaa 【vasemmalle】: ' + ans + ' (älä siirrä oikealle pelkän kertomerkin takia!).',
        { mode: 'mc', trap: 'Kertominen luvulla 0.01 siirtää desimaalipistettä 2 paikkaa vasemmalle' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, 'Laske: ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'Ansa: jakaminen luvulla 0.01 vastaa kertomista luvulla 100, joten desimaalipiste siirtyy 2 paikkaa 【oikealle】: ' + ans + '!',
        { mode: 'mc', trap: 'Jakaminen luvulla 0.01 siirtää desimaalipistettä 2 paikkaa oikealle' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, 'Hajota luku ' + a + ' kerrotaan ensin luvulla 100 ja jaetaan sitten luvulla 1000. Mikä on lopputulos?',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        '2 paikkaa oikealle ja 3 paikkaa vasemmalle = yhteensä 1 paikka vasemmalle: ' + ans + '。',
        { mode: 'fill', trap: 'Desimaalipisteen peräkkäisten siirtojen kokonaissiirtymä' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, 'Hajota luku ' + m + ' m yksikköön 【millimetri (mm)】:', ans + ' mm',
        [H.fmt(m * 100, 1) + ' mm', H.fmt(m * 10, 2) + ' mm', H.fmt(m / 1000, 5) + ' mm'],
        '1 m = 100 cm = 1000 mm! ' + m + ' × 1000 = ' + ans + ' mm (älä kerro vain luvulla 100!).',
        { mode: 'fill', trap: 'Metrien muuntaminen millimetreiksi vaatii kertomisen luvulla 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, 'Muunna pinta-ala ' + m2 + ' m² yksikköön cm²:',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        'Pinta-alayksiköiden muuntokerroin on 100 × 100 = 10000! ' + m2 + ' × 10000 = ' + ans + ' cm² (älä kerro vahingossa luvulla 100!).',
        { mode: 'mc', trap: '1 m² = 10000 cm² (ei 100)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, 'Laske: ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        'Kerro osoittaja ja nimittäjä luvulla 2: (' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: 'Jakaminen luvulla 500 muuntamalla jakamiseksi luvulla 1000' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'Kun desimaaliluvun desimaalipistettä siirretään yhden paikan oikealle, uusi luku on ' + H.fmt(diff) + ' suurempi kuin alkuperäinen. Mikä oli alkuperäinen luku?',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        'Desimaalipisteen siirto 1 paikan oikealle tekee luvusta 10-kertaisen, eli se on (10 − 1) = 9 kertaa alkuperäistä suurempi! Alkuperäinen luku = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: 'Desimaalipisteen siirto 1 paikan oikealle: erotustehtävä (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'Kun luvun desimaalipistettä siirretään yhden paikan vasemmalle, uuden ja alkuperäisen luvun summa on ' + H.fmt(sum) + ' suurempi kuin alkuperäinen. Mikä oli alkuperäinen luku?',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        'Merkitään uutta lukua 1 osalla, jolloin alkuperäinen luku on 10 osaa, yhteensä 11 osaa! Uusi luku = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', alkuperäinen luku = ' + orig + '。',
        { mode: 'word', trap: 'Desimaalipisteen siirto 1 paikan vasemmalle: summatehtävä (÷ 11)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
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
      return H.mkQ(1, 'Laske: ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'Laske ensin kokonaislukuina ' + a + ' × ' + k + ' = ' + (a * k) + ', tulossa on 1 desimaali, joten saadaan ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, 'Laske: ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'Laske ensin ' + a + ' × ' + k + ' = ' + (a * k) + ', ja erota sitten oikealta 2 desimaalia: ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, 'Laske: ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'Kummassakin tekijässä on 1 desimaali, joten tulossa on 1 + 1 = 2 desimaalia: ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, 'Laskematta tarkkaa vastausta, kuinka monta desimaalia on laskun ' + a + ' × ' + b + ' tulossa?',
        '3 desimaalia', ['2 desimaalia', '4 desimaalia', '1 desimaali'],
        a + ' sisältää 2 desimaalia, ' + b + ' sisältää 1 desimaalin, eivätkä viimeiset numerot kerrottuna anna nollaa, joten tulossa on 2 + 1 = 3 desimaalia.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Tiedetään, että ' + a + ' × ' + b + ' = ' + prod + ': laske ilman allekkainlaskua suoraan laskun ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' vastaus:',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        'Kahdessa tulon tekijässä on yhteensä 1 + 2 = 3 desimaalia. Siirrä luvun ' + prod + ' desimaalipistettä 3 paikkaa vasemmalle, jolloin saadaan ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' osti ' + qty + ' kpl ' + item + ', yhden hinta on ' + price.toFixed(1) + ' dollaria. Kuinka monta dollaria on maksettava yhteensä?',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' euroa.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Laske: 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ': tulossa tulee olla 1 + 2 = 3 desimaalia. Jos numeroita ei ole tarpeeksi, lisää eteen nollia, jolloin saadaan ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, 'Suorakulmion muotoisen kartongin pituus on ' + L + ' cm ja leveys ' + W + ' cm. Mikä on sen pinta-ala neliösenttimetreinä?',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        'Suorakulmion pinta-ala = pituus × leveys = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, 'Päättele laskematta, minkä lausekkeen tulo on pienempi kuin ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        'Kun positiivinen luku kerrotaan alle 1:n suuruisella puhtaalla desimaaliluvulla (' + b + '), tulo on pienempi kuin alkuperäinen luku.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, 'Laske ' + a + ' × ' + b + ', pyöristä vastaus kymmenesosien tarkkuuteen:',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        'Tarkka tulo on ' + exact + ', ja sadasosan perusteella kymmenesosiin pyöristettynä saadaan ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, 'Mikä seuraavista luvuista on lähimpänä laskun ” ' + a + ' × ' + b + '” arviotulosta?',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        'Hajota luku ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ', arvioitu tulo on noin ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'Laske kätevästi kertolaskun vaihdannaisuuden avulla: ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        'Muodosta ensin kokonaisluku (0.25 × 4 = 1 tai 0.125 × 8 = 1) ja kerro sitten luvulla ' + mid + ', jolloin saadaan ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 desimaali'],
        [2.5, 0.4, '1', '0 desimaalia (kokonaisluku)'],
        [0.16, 0.25, '0.04', '2 desimaalia']
      ]);
      return H.mkQ(2, 'Laske "' + pack[0] + ' × ' + pack[1] + '" ja poista lopusta ylimääräiset nollat. Mikä on yksinkertaisimmassa muodossa oleva vastaus?',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' loppuun tulee 0; kun ylimääräiset nollat poistetaan lopusta, saadaan ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: 'Desimaalien määrä lopun nollien poistamisen jälkeen' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' osti ' + q + ' pussia ' + s + ', hinta on ' + p.toFixed(1) + ' euroa paketilta. Hän maksoi 50 euron setelillä. Kuinka paljon vaihtorahaa hänen pitää saada?',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        'Kokonaishinta = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' euroa; vaihtoraha = 50 - ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' euroa (älä vastaa pelkkää kokonaishintaa).',
        { mode: 'fill', trap: 'Unohdettiin vähentää kokonaishinta vaihtorahan laskemiseksi' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['munatorttu', 'leipä', 'mehu', 'omena']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? 'tusina' : 'puoli tusinaa';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' osti kaupasta "' + lbl + '"' + snack + ', yhden kappaleen hinta on ' + unitP.toFixed(1) + ' dollaria. Kuinka monta dollaria on maksettava yhteensä?',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' Eli ' + cnt + ' kappaletta, maksettava summa on ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' euroa.',
        { mode: 'fill', trap: 'Piilotettu lukumäärä (tusina / puoli tusinaa)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'Nauhan pituus on ' + lenM + ' metriä. Yhden rusetin tekemiseen tarvitaan yksi nauha. Kuinka monta senttimetriä nauhaa tarvitaan yhteensä ' + n + ' rusettiin?',
        cmAns + ' senttimetriä', [H.fmt(H.rd(lenM * n, 2), 2) + ' senttimetriä', (cmAns / 10) + ' senttimetriä', (cmAns * 10) + ' senttimetriä'],
        'Laske ensin kokonaispituus: ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' m = ' + cmAns + ' senttimetriä (huomaa, että kysymys on senttimetreinä!).',
        { mode: 'fill', trap: 'Yksikkömuunnos metrien ja senttimetrien välillä' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'Näppärä laskutapa: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        'Ota yhteinen tekijä ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'Osittelulaki kokonaisluvun muodostamiseksi' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, 'Hedelmäkaupassa omenat maksavat ' + pApple.toFixed(1) + ' euroa kilolta, ja viereisessä kioskissa suklaarasia maksaa ' + pChoc.toFixed(1) + ' euroa. ' + name + ' osti vain ' + kg + ' kiloa omenoita. Kuinka paljon hänen täytyy maksaa?',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'Suklaan hinta on ylimääräinen tieto; omenoiden kokonaishinta = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' euroa.',
        { mode: 'fill', trap: 'Ylimääräisen tiedon häiriö' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Sanallinen tehtävä, kirjoita laskulauseke) ' + name + ' osti kirjakaupasta ' + n1 + ' satukirjaa (hinta ' + p1.toFixed(1) + ' euroa kappale) ja ' + n2 + ' vihkoa (hinta ' + p2.toFixed(1) + ' euroa kappale). Hän maksoi 100 eurolla. Kuinka paljon vaihtorahaa hänen pitää saada? (Merkitse lauseke sulkeilla)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        'Lauseke: 100 - (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' euroa.',
        { mode: 'word', trap: 'Desimaalien kertolaskun ja sulkeiden käyttö vaihtorahalaskussa' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(Sanallinen tehtävä) Taksin ensimmäiset 2 kilometriä maksavat 29 euroa, ja sen jälkeen jokaiselta alkavalta 0.2 kilometriltä lisämaksu on 1.9 euroa. Herra Korhonen matkusti tasan ' + totalKm + ' kilometriä. Kuinka paljon taksimatka maksoi yhteensä?',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        'Ylittävä matka = ' + totalKm + ' − 2 = ' + extraKm + ' kilometriä, jossa on yhteensä ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' maksullista osuutta; matkan hinta = 29 + ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' euroa.',
        { mode: 'word', trap: 'Porrastetussa hinnoittelussa on vähennettävä ensimmäisen osuuden kilometrit' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, 'Kirjoita yksinkertaisimpana algebrallisena lausekkeena "' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        'Algebrallisessa lausekkeessa luku kirjoitetaan kirjaimen eteen ja kertomerkki "×" jätetään pois: ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, 'Kirjoita algebrallisena lausekkeena: "jaetaan ' + v + ' karkkia jaetaan tasan ' + k + ' oppilaalle, kuinka monta kappaletta kukin saa?":',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        'Jakolasku kirjoitetaan algebrallisissa lausekkeissa yleensä murtolukuna: ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' Pöydällä on ' + v + ' euroa, ' + p[1] + ' on pidempi kuin ' + p[0] + ' enemmän ' + d + ' euroa. ' + p[1] + ' — paljonko hänellä on euroja?',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        'lukua ' + v + ' suurempi määrällä ' + d + ', lauseke on ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ': hänellä oli aluksi ' + tot + ' kpl ' + item + ', ja kun syötiin ' + v + ' kappaletta, kuinka monta jäi jäljelle?',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        'Jäljelle jäänyt määrä = alkuperäinen - syöty = ' + tot + ' − ' + v + ' (älä kirjoita väärinpäin muodossa ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, 'Kappalehinta: ' + item + ' maksaa ' + p + ' euroa; ostetaan ' + v + ' kpl, kuinka paljon maksetaan yhteensä?',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        'Kokonaishinta = yksikköhinta × määrä = ' + p + ' × ' + v + ' = ' + p + v + ' euroa.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' kerrottuna luvulla ' + k + ' ja lisättynä luvulla ' + b + '": miten tämä kirjoitetaan algebrallisena lausekkeena?',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        'Ensin kertolasku, sitten yhteenlasku: ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'Jos a = ' + x + ', laske lausekkeen ' + k + ' a arvo:',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a tarkoittaa ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' (ei numeroiden yhdistämistä kaksinumeroiseksi luvuksi!).', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'Jos y = ' + x + ', laske lausekkeen ' + k + 'y − ' + b + ' arvo:',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        'Sijoitetaan y = ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'Jos m = ' + x + ', laske m/' + d + ' + ' + b + ' arvo:',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        'Laske ensin jakolasku: ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, 'Sievennä algebrallinen lauseke: ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' kertaa ' + v + ' plus ' + b + ' kertaa ' + v + ' on sama kuin ' + (a + b) + ' kertaa ' + v + ', eli ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, 'Sievennä algebrallinen lauseke: ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        'Yksittäinen ' + v + ' on yhtä kuin 1 ' + v + ', joten 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, 'Neliön sivun pituus on ' + v + ' senttimetriä, mikä on sen piiri senttimetreinä?',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        'Neliössä on 4 yhtä pitkää sivua, piiri = ' + v + ' × 4 = 4' + v + ' senttimetriä.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ': hänellä oli aluksi ' + v + ' karkkia, ja ostetaan lisää ' + d + ' karkkia. Sen jälkeen kaikki karkit jaetaan tasan ' + n + ' osaan. Kuinka monta karkkia on kussakin osassa?',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        'Luvut on ensin laskettava yhteen ja laitettava sulkeisiin ennen jakamista luvulla ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'Sulkeiden puuttuminen johti väärään laskujärjestykseen' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' osti ' + cnt + ' kpl ' + item + ', yhden hinta on ' + v + ' euroa, ja maksetaan ' + paid + ' euroa. Kuinka monta euroa hänen pitäisi saada takaisin?',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        'Kokonaiskulut ovat ' + cnt + v + ' euroa; vaihtoraha = maksu - kokonaiskulut = ' + paid + ' − ' + cnt + v + ' euroa.',
        { mode: 'mc', trap: 'Vaihtorahan vähennysjärjestys on käännetty väärinpäin' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, 'Kolmesta peräkkäisestä kokonaisluvusta keskimmäinen luku on ' + v + '. Mikä on näiden kolmen peräkkäisen kokonaisluvun summa?',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        'Kolme lukua ovat (' + v + ' − 1), ' + v + ', (' + v + ' + 1). Kun ne lasketaan yhteen, -1 ja +1 kumoavat toisensa, summa = 3 ' + v + '。',
        { mode: 'mc', trap: 'Peräkkäisten lukujen sieventäminen keskimmäisen luvun avulla' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' on tänä vuonna ' + v + ' -vuotias, ja ' + p[1] + ' on pidempi kuin ' + p[0] + ' on ' + diff + ' vuotta vanhempi. ' + yrs + ' vuoden kuluttua, minkä ikäinen ' + p[1] + ' on?',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' on tänä vuonna (' + v + ' + ' + diff + ') vuotta vanha, ja ' + yrs + ' vuoden kuluttua lisätään vielä ' + yrs + ', saadaan ' + v + ' + ' + (diff + yrs) + ' vuotta vanhempi.',
        { mode: 'mc', trap: 'Kaksinkertainen ajan ja ikäeron yhdistäminen' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, 'Suorakulmion pituus on ' + v + ' senttimetriä, ja leveys ' + w + ' senttimetriä. Mikä on sen piiri senttimetreinä?',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        'Suorakulmion piiri = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' senttimetriä (älä kerro vain pituutta kahdella ja unohda leveyttä!).',
        { mode: 'mc', trap: 'Suorakulmion piirissä unohdettiin kertoa leveys kahdella' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'Jos a = ' + x + ', b = ' + y + ', laske lausekkeen ' + k + ' (a - b) arvo:',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        'Laske ensin sulkeiden sisältö: a - b = ' + x + ' − ' + y + ' = ' + (x - y) + ', ja kerrotaan sitten luvulla ' + k + ' saadaan ' + ans + '。',
        { mode: 'fill', trap: 'Sulkeiden avaamisessa unohdettiin kertoa toinen termi' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(Sanallinen tehtävä) Rasiassa on y sinistä helmeä, ja punaisia helmiä on ' + k + ' -kertainen määrä sinisiin verrattuna sekä vielä ' + b + ' helmeä lisää. (1) Ilmaise algebrallisella lausekkeella, kuinka monta helmeä rasiassa on yhteensä (yksinkertaisimmassa muodossa); (2) Kun y = ' + x + ' , kuinka monta helmeä on yhteensä? (Anna kohdan (2) lukuarvo)',
        tot + ' pistettä', [(k * x + b) + ' pistettä', ((k + 1) * x - b) + ' pistettä', (k * (x + b) + x) + ' pistettä'],
        '(1) Yhteensä y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' helmeä; (2) Sijoitetaan y = ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' pistettä.',
        { mode: 'word', trap: 'Samanmuotoisten termien yhdistämisessä unohdettiin lisätä siniset helmet' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(Sanallinen tehtävä) Tulitikuista muodostetaan peräkkäisiä neliöitä: 1 neliöön tarvitaan 4 tikkua, 2 neliöön 7 tikkua, 3 neliöön 10 tikkua ja niin edelleen, joten n neliöön tarvitaan (3n + 1) tulitikkua. Nyt halutaan muodostaa ' + n + ' vierekkäistä neliötä. Kuinka monta tulitikkua tarvitaan yhteensä?',
        ans + ' kynää', [(4 * n) + ' kynää', (3 * n) + ' kynää', (3 * n + 4) + ' kynää'],
        'Sijoitetaan n = ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' tikkua (vierekkäiset neliöt jakavat 1 yhteisen sivun, joten ei voida käyttää suoraan kaavaa 4n).',
        { mode: 'word', trap: 'Kuvion säännönmukaisuus laskettiin virheellisesti kaavalla 4n' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'Katso tasapainossa olevaa vaakaa ja ratkaise yhtälö: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        'Vähennä vaa\'an molemmilta puolilta ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, 'Ratkaise yhtälö: y - ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        'Lisätään yhtälön molemmille puolille ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'Katso tasapainossa olevaa vaakaa ja ratkaise yhtälö: ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        'Jaetaan vaa\'an molemmat puolet luvulla ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, 'Ratkaise yhtälö: m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        'Kerrotaan yhtälön molemmat puolet luvulla ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, 'Mikä seuraavista on yhtälö?',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        'Yhtälössä täytyy olla sekä tuntematon että yhtäsuuruusmerkki (=), joten vain ' + a + 'x = ' + b + ' sopii.', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, 'Mikä seuraavista luvuista on yhtälön "' + k + 'n = ' + rhs + '" ratkaisu?',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'Tarkistetaan sijoittamalla: vasen puoli = ' + k + ' × ' + x + ' = ' + rhs + ' = oikea puoli, joten n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, 'Ratkaise yhtälö: ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        'Vähennetään molemmilta puolilta ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, 'Ratkaise yhtälö: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        'Vähennetään molemmilta puolilta ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, 'Ratkaise yhtälö: k - ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (supistettuun muotoon)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        'Lisätään molemmille puolille ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, 'Oikealla oleva vaaka on tasapainossa, ja jokainen kuutio painaa w g. Mikä seuraavista yhtälöistä kuvaa vaakaa oikein?',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        'Vasemmassa kupissa on ' + k + ' kpl w:tä (eli ' + k + ' w), ja oikea kuppi painaa ' + tot + ' g, joten yhtälö on ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' kpl w:tä', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' aloitti summalla y euroa, ja äiti antoi hänelle vielä ' + a + ' euroa, joten nyt hänellä on yhteensä ' + tot + ' euroa. Laske y:n arvo muodostamalla yhtälö:',
        x + ' €', [(tot + a) + ' €', (x + 4) + ' €', (x - 4) + ' €'],
        'Yhtälö: y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' euroa.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'Jaetaan n kuulaa tasan ' + k + ' lapselle. Kun jokainen saa ' + each + ' kuulaa. Kuinka monta kuulaa oli alun perin? (Ratkaise yhtälön avulla)',
        tot + ' pistettä', [(each + k) + ' pistettä', (each - k) + ' pistettä', (tot + k) + ' pistettä'],
        'Yhtälö: n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' pistettä.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, 'Ratkaise yhtälö: ' + a + ' − x = ' + b + ' (Huomaa, että tuntematon on vähentäjänä!)',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'Vähentäjä = vähenevä - erotus: x = ' + a + ' − ' + b + ' = ' + x + ' (Älä vahingossa lisää ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: 'Tuntematon vähentäjänä: käytettiin virheellisesti yhteenlaskua' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, 'Ratkaise yhtälö: ' + a + ' ÷ y = ' + b + ' (Huomaa, että tuntematon on jakajana!)',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'Jakaja = jaettava ÷ osamäärä: y = ' + a + ' ÷ ' + b + ' = ' + x + ' (Älä vahingossa laske ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: 'Tuntematon jakajana: käytettiin virheellisesti kertolaskua' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' keräsi ' + a + ' tarraa, verrattuna oppilaaseen ' + p[1] + ' verrattuna "enemmän": ' + d + ' tarraa. Olkoon oppilaalla ' + p[1] + ' k tarraa. Mikä seuraavista yhtälöistä ratkaisee luvun k ja antaa oikean vastauksen?',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ' on pidempi kuin ' + p[1] + ' enemmän, joten oppilaalla ' + p[1] + ' on vähemmän: k + ' + d + ' = ' + a + ' → k = ' + b + ' (Älä käytä sanaa "enemmän" nähdessäsi automaattisesti laskutoimitusta ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: 'Käänteinen vertailu ("enemmän" -> vähennetään virheellisesti)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' Ylempien luokkien oppilaita on ' + a + ' oppilasta, mikä on alempien luokkien oppilasmäärään verrattuna ' + k + ' -kertainen määrä. Olkoon alempien luokkien oppilaita m; laske m:n arvo (vastaa yhtälön avulla):',
        b + ' henkeä', [(a * k) + ' henkeä', (a - k) + ' henkeä', (b + k) + ' henkeä'],
        'Yhtälö: ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' oppilasta.',
        { mode: 'fill', trap: 'Virheellinen kertolasku käänteisessä monikertatehtävässä' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, 'Yhdistä ensin samanmuotoiset termit ja ratkaise sitten yhtälö: ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        'Yhdistämällä samanmuotoiset termit saadaan ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: 'Kertoimet jäivät laskematta yhteen samanmuotoisia termejä yhdistettäessä' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, 'Narun alkuperäinen pituus on y cm. Kun siitä leikataan pois ' + cutCm + ' cm, jäljelle jää ' + leftM + ' m. Muodosta yhtälö ja laske y:n arvo:',
        origCm + ' senttimetriä', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' senttimetriä', (leftCm - cutCm) + ' senttimetriä', (origCm + 10) + ' senttimetriä'],
        'Muunna ensin samaan yksikköön: ' + leftM + ' m = ' + leftCm + ' cm; yhtälö: y - ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' senttimetriä.',
        { mode: 'fill', trap: 'Yhtälön molempien puolien yksiköt eivät ole samat' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(Vastaa yhtälön avulla) Suorakulmion muotoisen kukkapenkin pinta-ala on ' + area + ' m², ja sen leveys on ' + W + ' m. Olkoon kukkapenkin pituus y m. Muodosta yhtälö, laske pituus ja kirjoita vastauslause:',
        L + ' m', [(area - W) + ' m', Math.round(area / 2 - W) + ' m', (L + 2) + ' m'],
        'Olkoon kukkapenkin pituus y m. Yhtälö: ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + '. Vastaus: Kukkapenkin pituus on ' + L + ' m.',
        { mode: 'word', trap: 'Pinta-alan kaava ja piirin kaava sekoitettiin keskenään' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(Vastaa yhtälön avulla) ' + name + ' osti urheiluliikkeestä tuotteen "' + item + '", maksoi 200 euroa ja sai takaisin ' + change + ' euroa. Olkoon tuotteen "' + item + '" alkuperäinen hinta p euroa. Muodosta yhtälö ja laske p:n arvo:',
        price + ' €', [(paid + change) + ' €', (price + 10) + ' €', (price - 10) + ' €'],
        'Olkoon alkuperäinen hinta p euroa. Yhtälö: 200 - p = ' + change + ' (tai p + ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + '. Vastaus: Tuotteen "' + item + '" alkuperäinen hinta on ' + price + ' euroa.',
        { mode: 'word', trap: 'Yhtälöä muodostettaessa tuntematon on vähentäjänä' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, 'Katso oikealla olevaa kuvaa ja laske tämän suunnikkaan pinta-ala:',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        'Suunnikkaan pinta-ala = kanta × korkeus = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, 'Katso kuvaa ja laske suunnikkaan pinta-ala (muista erottaa korkeus sivusta):',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        'Korkeuden täytyy olla kohtisuorassa kantaan nähden, joten korkeus on ' + h + ' cm(' + slant + ' cm on vino sivu), pinta-ala = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Suunnikkaan muotoisen nurmikon kanta on ' + b + ' m ja sitä vastaava korkeus on ' + h + ' m. Kuinka suuri on nurmikon pinta-ala neliömetreinä?',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        'Pinta-ala = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, 'Suunnikkaasta leikataan korkeusjanaa pitkin kolmio ja siirretään se toiselle puolelle, jolloin saadaan suorakulmio. Mitä alkuperäisen suunnikkaan osaa tämän suorakulmion leveys vastaa?',
        'Korkeus', ['Vino sivu', 'Kanta', 'Puolikas piiristä'],
        'Siirron jälkeen suorakulmion pituus = suunnikkaan kanta ja suorakulmion leveys = suunnikkaan korkeus; pinta-ala pysyy samana.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Suunnikkaan pinta-ala on ' + area + ' cm² ja kanta on ' + b + ' cm. Kuinka pitkä on sitä vastaava korkeus senttimetreinä?',
        h + ' senttimetriä', [(h * 2) + ' senttimetriä', (area - b) + ' senttimetriä', (h + 2) + ' senttimetriä'],
        'Korkeus = pinta-ala ÷ kanta = ' + area + ' ÷ ' + b + ' = ' + h + ' senttimetriä.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'Suunnikkaan pinta-ala on ' + area + ' cm² ja korkeus on ' + h + ' cm. Kuinka pitkä sen kanta on (cm)?',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        'Kanta = pinta-ala ÷ korkeus = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, 'Suunnikkaan kanta on ' + b + ' cm ja korkeus on ' + h + ' cm. Mikä on sen pinta-ala (cm²)?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        'Pinta-ala = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, 'Kuinka monta kohtisuoraa korkeusjanaa voidaan piirtää suunnikkaan sisään käyttäen samaa vastakkaista sivuparia kantana?',
        'Äärettömän monta', ['Vain 1', 'Vain 2', 'Vain 4'],
        'Kahden yhdensuuntaisen vastakkaisen sivun välinen kohtisuora etäisyys on kaikkialla sama, joten yhtä pitkiä korkeusjanoja voidaan piirtää äärettömän monta.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, 'Mikä seuraavista väittämistä pitää paikkansa alakoulun matematiikan kuvioiden luokittelun mukaan?',
        'Kaikki suorakulmiot ja neliöt ovat suunnikkaita',
        ['Neliö ei ole suunnikas', 'Kaikki suunnikkaat ovat suorakulmioita', 'Puolisuunnikas kuuluu suunnikkaisiin'],
        'Kuvio on suunnikas, kun siinä on kaksi paria yhdensuuntaisia vastakkaisia sivuja, joten neliö, suorakulmio ja neljäkäs ovat kaikki suunnikkaita.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, 'Suunnikkaan A ja suunnikkaan B kannat ovat molemmat ' + b + ' cm ja korkeudet molemmat ' + h + ' cm, mutta A on kaltevampi kuin B. Kumman pinta-ala on suurempi?',
        'Molempien pinta-alat ovat yhtä suuret', ['Suunnikkaan A pinta-ala on suurempi', 'Suunnikkaan B pinta-ala on suurempi', 'Ei voida verrata'],
        'Suunnikkaan pinta-ala riippuu vain kannasta ja korkeudesta (sama kanta ja korkeus antavat saman pinta-alan), ei kaltevuudesta.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, 'Kun 2 samanlaista suunnikkaan muotoista laattaa (kanta ' + b + ' cm ja korkeus ' + h + ' cm) asetetaan vierekkäin ilman päällekkäisyyttä, mikä on niiden kokonaispinta-ala (cm²)?',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        'Yhden laatan pinta-ala = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm²; kahden laatan kokonaispinta-ala = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, 'Suunnikkaan pinta-ala on ' + area + ' cm². Jos sekä sen kanta että korkeus kaksinkertaistetaan, mikä on uusi pinta-ala (cm²)?',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        'Uusi pinta-ala = (kanta × 2) × (korkeus × 2) = alkuperäinen pinta-ala × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, 'Suunnikkaan ensimmäinen kanta on ' + b1 + ' cm ja sitä vastaava korkeus on ' + h1 + ' cm; toinen sivu (kantana) on ' + b2 + ' cm. Kuinka pitkä on tätä ' + b2 + ' cm:n kantaa vastaava korkeus (cm)?',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        'Saman suunnikkaan pinta-ala on sama: pinta-ala = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm²; toinen korkeus = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Kahden kannan ja niihin kuuluvien korkeuksien parit sekoitettiin keskenään' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'Pilleistä tehtyä suorakulmion muotoista kehikkoa kallistetaan varovasti niin, että siitä tulee suunnikas. Miten sen piiri ja pinta-ala muuttuvat?',
        'Piiri pysyy samana, pinta-ala pienenee', ['Piiri pysyy samana, pinta-ala pysyy samana', 'Piiri kasvaa, pinta-ala pienenee', 'Piiri pienenee, pinta-ala pienenee'],
        'Neljän pillin pituus ei muutu, joten piiri pysyy samana; kallistettaessa kohtisuora korkeus kuitenkin madaltuu, joten pinta-ala pienenee!',
        { mode: 'mc', trap: 'Luultiin virheellisesti, että pinta-ala pysyy samana kehikkoa kallistettaessa' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, 'Suunnikkaan muotoisen puulevyn kanta on ' + bM + ' m ja korkeus ' + hCm + ' cm. Mikä on sen pinta-ala neliösenttimetreinä?',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        'Muunnetaan ensin yksiköt: ' + bM + ' m = ' + Math.round(bM * 100) + ' senttimetriä; pinta-ala = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Metrit ja senttimetrit kerrottiin keskenään ilman yksikkömuunnosta' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, 'Suunnikkaan piiri on ' + perim + ' cm, yhden vinon sivun pituus on ' + slant + ' cm ja kannalle piirretty korkeus on ' + h + ' cm. Laske sen pinta-ala:',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        'Lasketaan ensin kanta piiristä: kanta = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm; pinta-ala = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Kannan pituuden laskeminen piiristä' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, 'Katso kuvaa ja laske tämän suunnikkaan piiri (varo käyttämästä korkeutta laskussa!):',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        'Piiri on neljän ulkosivun summa: (' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (katkoviiva ' + h + ' cm on sisäkorkeus, jota ei lasketa piiriin).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: 'Piiriä laskettaessa käytettiin virheellisesti sisäkorkeutta' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, 'Puistossa on suunnikkaan muotoinen kukkapenkki, jonka kanta on ' + b + ' m, korkeus ' + h + ' m. Yhdelle neliömetrille voi istuttaa ' + rate + ' tulppaania. Kuinka monta tulppaania kukkapenkkiin mahtuu yhteensä?',
        cost + ' kukkaa', [(area + rate) + ' kukkaa', Math.round(cost / 2) + ' kukkaa', ((b + h) * 2 * rate) + ' kukkaa'],
        'Kukkapenkin pinta-ala = ' + b + ' × ' + h + ' = ' + area + ' m²; yhteensä = ' + area + ' × ' + rate + ' = ' + cost + ' tulppaania.',
        { mode: 'fill', trap: 'Pinta-alan ja piirin sekoittaminen sanallisessa tehtävässä' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(Lauseketehtävä) Suorakulmion muotoisen nurmikon pituus on ' + L + ' metriä ja leveys ' + W + ' m, ja sen keskelle on tehty ' + roadW + ' m leveä suunnikkaan muotoinen polku (yläreunasta alareunaan). Mikä on jäljelle jäävän nurmikon kokonaispinta-ala neliömetreinä?',
        grass + ' neliömetriä', [(L * W) + ' neliömetriä', ((L - roadW) * (W - roadW)) + ' neliömetriä', (L * W - roadW) + ' neliömetriä'],
        'Polun kanta = ' + roadW + ' m, korkeus = ' + W + ' m, pinta-ala = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m²; jäljelle jäävä nurmikko = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' neliömetriä.',
        { mode: 'word', trap: 'Läpikulkevan polun tehtävä (siirtomenetelmä)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(Lauseketehtävä) Suunnikkaan muotoisesta väripaperista, jonka kanta on ' + b1 + ' cm ja korkeus ' + h + ' cm, leikataan pois yhtä korkea pieni suunnikas, jonka kanta on ' + b2 + ' cm. Mikä on jäljelle jäävän osan pinta-ala neliösenttimetreinä? (Käytä lausekkeessa sulkeita)',
        diff + ' neliösenttimetriä', [(b1 * h) + ' neliösenttimetriä', ((b1 + b2) * h) + ' neliösenttimetriä', Math.round(diff / 2) + ' neliösenttimetriä'],
        'Laskulauseke: (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' neliösenttimetriä.',
        { mode: 'word', trap: 'Käytä sulkeita laskun yksinkertaistamiseen' });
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
      return H.mkQ(1, 'Katso kuvaa ja laske tämän teräväkulmaisen kolmion pinta-ala:',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        'Kolmion pinta-ala = kanta × korkeus ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm² (muista jakaa 2:lla!).',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, 'Katso kuvaa ja laske tämän suorakulmaisen kolmion pinta-ala:',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        'Suorakulmaisen kolmion kaksi kateettia ovat toistensa kanta ja korkeus (' + t[2] + ' cm on vino sivu), pinta-ala = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Katso kuvaa. Tämän tylppäkulmaisen kolmion korkeus on piirretty kuvion ulkopuolelle. Laske sen pinta-ala:',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        'Oli korkeus kolmion sisä- tai ulkopuolella kannan jatkeella, kaava on silti kanta × korkeus ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, 'Kun kaksi täysin samanlaista kolmiota liitetään yhteen, mikä kuvio niistä aina muodostuu kolmion pinta-alakaavan johtamiseksi?',
        'Suunnikas', ['Neliö', 'Puolisuunnikas', 'Ympyrä'],
        'Kahdesta yhtenevästä kolmiosta kiertämällä yhdistettynä saadaan aina samankantainen ja -korkuinen suunnikas, joten kolmion pinta-ala = suunnikkaan pinta-ala ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Katso kuvaa ja laske kolmion pinta-ala (muista valita kohtisuora korkeus):',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        'Kantaan ' + b + ' cm nähden kohtisuora korkeus on ' + h + ' cm, pinta-ala = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, 'Kolmion kannan pituus on ' + b + ' cm ja korkeus ' + h + ' cm. Mikä on sen pinta-ala neliösenttimetreinä?',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        'Pinta-ala = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, 'Tasakylkisen suorakulmaisen kolmion muotoisen huivin molemmat kateetit ovat ' + s + ' cm. Mikä on sen pinta-ala neliösenttimetreinä?',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        'Pinta-ala = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'Suunnikkaan pinta-ala on ' + pa + ' cm². Mikä on sen kanssa samankantaisen ja -korkuisen kolmion pinta-ala (cm²)?',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        'Samankantaisen ja -korkuisen kolmion pinta-ala on puolet suunnikkaan pinta-alasta: ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, 'Kolmion pinta-ala on ' + ta + ' m². Mikä on sen kanssa samankantaisen ja -korkuisen suunnikkaan pinta-ala (m²)?',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        'Samankantaisen ja -korkuisen suunnikkaan pinta-ala on 2 kertaa kolmion pinta-ala: ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, 'Kuinka monta eri korkeusjanaa jokaisella kolmiolla on yhteensä (kolmea eri kantaa kohti)?',
        '3 sivua', ['1 sivu', '2 sivua', 'Äärettömän monta'],
        'Kolmiolla on 3 sivua, ja jokaista kantana käytettävää sivua kohti on 1 korkeusjana, joten korkeusjanoja on yhteensä 3.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, 'Hongkongin alakoulun matematiikan geometrisen luokittelun mukaan mikä seuraavista väittämistä on "oikein"?',
        'Kaikki tasasivuiset kolmiot kuuluvat tasakylkisiin kolmioihin',
        ['Tasasivuinen kolmio ei kuulu tasakylkisiin kolmioihin', 'Suorakulmaisella kolmiolla on aina kaksi korkeusjanaa ulkopuolella', 'Tylppäkulmaisella kolmiolla ei ole korkeusjanaa'],
        'Tasakylkinen kolmio määritellään kolmioksi, jossa on "vähintään kaksi yhtä pitkää sivua". Koska tasasivuisessa kolmiossa kaikki kolme sivua ovat yhtä pitkiä, se on aina myös tasakylkinen kolmio.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, 'Koulujuhlaa varten valmistetaan ' + n + ' samanlaista kolmion muotoista viiriä. Kunkin viirin kanta on ' + b + ' cm ja korkeus ' + h + ' cm. Kuinka paljon kangasta tarvitaan yhteensä (cm²)?',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        'Yhden viirin pinta-ala = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' viiriin tarvitaan yhteensä ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Kolmion pinta-ala on ' + area + ' cm² ja kanta on ' + b + ' cm. Kuinka suuri sen korkeus on (cm)? (Varo unohtamasta kertomista 2:lla!)',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        'Korkeus = pinta-ala × 2 ÷ kanta = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm (yleisin virhe: unohtuu kertoa ensin 2:lla!).',
        { mode: 'fill', trap: 'Kolmion korkeutta laskettaessa unohtuu kertoa ensin 2:lla' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Kolmion muotoisen kukkapenkin pinta-ala on ' + area + ' m² ja korkeus on ' + h + ' m. Kuinka pitkä sen kanta on (m)?',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        'Kanta = pinta-ala × 2 ÷ korkeus = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: 'Kolmion kantaa laskettaessa unohtuu kertoa ensin 2:lla' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, 'Kahden yhdensuuntaisen suoran, joiden etäisyys toisistaan on ' + h + ' cm, väliin on piirretty kaksi kolmiota, joiden molempien kanta on ' + b + ' cm (toinen teräväkulmainen, toinen tylppäkulmainen). Kuinka paljon näiden kahden kolmion pinta-alat eroavat toisistaan (cm²)?',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        'Yhdensuuntaisten suorien välinen etäisyys on kaikkialla sama, joten molemmilla kolmioilla on sama kanta ja sama korkeus, ja kummankin pinta-ala on ' + area + ' cm², joten erotus on 0 cm²!',
        { mode: 'mc', trap: 'Yhdensuuntaisten suorien välissä samankantaisten ja -korkuisten pinta-ala on sama' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, 'Suorakulmion muotoiselta piirustuspaperilta, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm, leikataan suurin mahdollinen kolmio. Mikä on tämän kolmion pinta-ala (cm²)?',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'Suurimman kolmion kantana on suorakulmion pituus ja korkeutena sen leveys, joten sen pinta-ala on täsmälleen puolet suorakulmion pinta-alasta: ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Suorakulmion sisällä olevan suurimman kolmion pinta-ala on puolet' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, 'Suorakulmaisen kolmion kateetit ovat ' + t[0] + ' cm ja ' + t[1] + ' cm ja hypotenuusa on ' + t[2] + ' cm. Laske hypotenuusaa vastaan kohtisuora korkeus (cm).',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'Lasketaan ensin pinta-ala kateettien avulla = ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm²; hypotenuusan korkeus = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: 'Hypotenuusan korkeuden laskeminen pinta-alan avulla' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, 'Kolmion muotoisen opastekyltin kanta on ' + bM + ' m ja korkeus on ' + hCm + ' cm. Mikä on sen pinta-ala neliösenttimetreinä?',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' m = ' + Math.round(bM * 100) + ' senttimetriä; pinta-ala = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Yksikkömuunnoksen ja 2:lla jakamisen kaksoisansa' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(Lauseketehtävä) Suorakulmion muotoisesta kankaasta, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm, leikataan tasakylkisiä suorakulmaisia kolmiolippuja, joiden molemmat kateetit ovat ' + side + ' cm (ylijäämäpaloja ei saa liittää yhteen). Kuinka monta lippua voi leikata enintään?',
        maxFlags + ' lippua', [(nx * ny) + ' lippua', Math.floor((L * W) / ((side * side) / 2)) + ' lippua', (maxFlags + 2) + ' lippua'],
        'Jokaista 2 lippua kohden voidaan yhdistää 1 neliö, jonka sivu on ' + side + ' cm! Pituussuunnassa voi leikata ' + L + ' ÷ ' + side + ' = ' + nx + ' kpl (yli jäävä 10 cm ei riitä), leveyssuunnassa voi leikata ' + W + ' ÷ ' + side + ' = ' + ny + ' kpl (yli jäävä 8 cm ei riitä), yhteensä ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' neliötä, eli ' + (nx * ny) + ' × 2 = ' + maxFlags + ' lippua (älä koskaan jaa kokonaispinta-aloja keskenään!).',
        { mode: 'word', trap: 'Leikkaaminen ilman palojen yhdistämistä (muodosta ensin neliöt ja ota kokonaisluvut sivuittain)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(Lauseketehtävä) Neliön muotoisesta askartelupaperista, jonka sivu on ' + S + ' cm, leikataan yhdestä kulmasta suorakulmainen kolmio vierekkäisten sivujen keskipisteiden kautta. Mikä on jäljelle jäävän paperin pinta-ala neliösenttimetreinä?',
        rem + ' neliösenttimetriä', [(S * S - cut * cut) + ' neliösenttimetriä', triArea + ' neliösenttimetriä', (S * S - S) + ' neliösenttimetriä'],
        'Neliön pinta-ala = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm²; pois leikatun kolmion molemmat kateetit ovat ' + S + ' ÷ 2 = ' + cut + ' cm, pinta-ala = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm²; jäljelle jää = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' neliösenttimetriä.',
        { mode: 'word', trap: 'Kulmasta leikatun kolmion sivut ovat puolet sivun pituudesta keskipisteen takia' });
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
      return H.mkQ(1, 'Katso kuvaa ja laske tämän puolisuunnikkaan pinta-ala:',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        'Puolisuunnikkaan pinta-ala = (yläkanta + alakanta) × korkeus ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Katso kuvaa ja laske puolisuunnikkaan pinta-ala (erota huolella korkeus ja vino sivu):',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        'Korkeus on kantoja vastaan kohtisuora ' + h + ' cm (ei vino sivu ' + slant + ' cm), pinta-ala = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Suorakulmaisen puolisuunnikkaan yläkanta on ' + top + ' m, alakanta on ' + bot + ' m ja kohtisuora kylki on ' + h + ' m. Mikä on sen pinta-ala neliömetreinä?',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        'Suorakulmaisessa puolisuunnikkaassa kantaa vastaan kohtisuora kylki on korkeus: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, 'Kun kaksi täysin samanlaista puolisuunnikasta liitetään yhteen toinen ylösalaisin käännettynä, saadaan suunnikas. Mitä tämän suunnikkaan "kanta" vastaa alkuperäisessä puolisuunnikkaassa?',
        'Yläkannan ja alakannan summa', ['Alakannan ja yläkannan erotus', 'Yläkannan ja alakannan tulo', 'Vain alakanta'],
        'Ylösalaisin yhdistämisen jälkeen suunnikkaan kanta = puolisuunnikkaan yläkanta + alakanta ja korkeus pysyy samana, joten yhden puolisuunnikkaan pinta-ala = (yläkanta + alakanta) × korkeus ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'Puolisuunnikkaan yläkannan ja alakannan summa on ' + sum + ' cm ja korkeus on ' + h + ' cm. Mikä on sen pinta-ala neliösenttimetreinä?',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        'Sijoita suoraan summan "yläkanta + alakanta" arvo kaavaan: ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, 'Puolisuunnikkaan yläkanta on ' + top + ' cm, alakanta on ' + bot + ' cm ja korkeus ' + h + ' cm. Mikä on sen pinta-ala (cm²)?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, 'Mökkimerkki koostuu alaosan suorakulmiosta (pituus ' + w + ' cm ja korkeus ' + hRect + ' cm) ja yläosan kolmiokatosta (kanta ' + w + ' cm ja korkeus ' + hRoof + ' cm). Mikä on kokonaispinta-ala (cm²)?',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        'Jakomenetelmä: suorakulmio ' + (w * hRect) + ' + kolmio ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'Suorakulmion muotoisesta paperista, jonka pituus on ' + bigL + ' cm ja leveys ' + bigW + ' cm kokoisen suorakulmion muotoisen kartongin yhdestä kulmasta leikataan pois pieni suorakulmio, jonka pituus on ' + cutL + ' cm ja leveys ' + cutW + ' cm. Mikä on jäljelle jäävän L-muotoisen kartongin pinta-ala (cm²)?',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        'Täydennysmenetelmä: iso suorakulmio - kulmapala = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, 'Ison neliön sivun pituus on ' + big + ' cm, ja sen keskeltä leikataan pois pieni neliö, jonka sivu on ' + sm + ' cm. Mikä on jäljelle jäävän kehyksen pinta-ala (cm²)?',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'Kehyksen pinta-ala = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Puolisuunnikas on kyljellään. Sen kaksi yhdensuuntaista vasenta ja oikeaa kantaa ovat pituudeltaan ' + top + ' cm ja ' + bot + ' cm, ja yhdensuuntaisten sivujen välinen vaakasuora etäisyys on ' + h + ' cm. Mikä on sen pinta-ala (cm²)?',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        'Yhdensuuntaiset sivut ovat ylä- ja alakanta, ja niiden välinen kohtisuora etäisyys on korkeus: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'Kuusikulmio on koottu kahdesta samanlaisesta puolisuunnikkaasta yhdistämällä ne alakantojen kohdalta. Kummankin puolisuunnikkaan yläkanta on ' + top + ' cm, alakanta on ' + bot + ' cm ja korkeus ' + h + ' cm. Mikä on kuusikulmion kokonaispinta-ala (cm²)?',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        'Kahden samanlaisen puolisuunnikkaan pinta-alojen summa = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, 'Mikä seuraavista ominaisuuksista kuvaa puolisuunnikasta Hongkongin alakoulun matematiikan opetussuunnitelman määritelmän mukaan?',
        'Siinä on vain yksi pari yhdensuuntaisia vastakkaisia sivuja', ['Kaksi paria yhdensuuntaisia vastakkaisia sivuja', 'Kaikki neljä sivua ovat aina yhtä pitkiä', 'Siinä on aina kaksi suoraa kulmaa'],
        'Hongkongin opetussuunnitelmassa puolisuunnikas on nelikulmio, jossa on vain yksi pari yhdensuuntaisia vastakkaisia sivuja (suunnikas ei ole puolisuunnikas).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Puolisuunnikkaan pinta-ala on ' + area + ' cm², yläkanta on ' + top + ' cm ja alakanta on ' + bot + ' cm. Kuinka suuri sen korkeus on (cm)?',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        'Korkeus = pinta-ala × 2 ÷ (yläkanta + alakanta) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: 'Puolisuunnikkaan korkeutta laskettaessa unohdettiin kertoa ensin kahdella' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Puolisuunnikkaan pinta-ala on ' + area + ' cm² ja korkeus on ' + h + ' cm ja alakanta on ' + bot + ' cm. Mikä on sen yläkanta (cm)?',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        'Yläkanta + alakanta = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm; yläkanta = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: 'Yläkantaa ratkaistaessa unohdettiin vähentää alakanta tai kertoa kahdella' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'Matti käyttää ' + fence + ' m pitkää aitaa ja rajaa sillä seinää vasten suorakulmaisen puolisuunnikkaan muotoisen kasvimaan (seinän puolelle ei tarvita aitaa, ja seinää vasten kohtisuora sivu eli korkeus on ' + h + ' m). Mikä on kasvimaan pinta-ala neliömetreinä?',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        'Yläkanta + alakanta = aidan kokonaispituus - korkeus = ' + fence + ' − ' + h + ' = ' + sumBases + ' m; pinta-ala = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: 'Seinän viereen aidatun puolisuunnikkaan yksittäisiä kantoja ei tarvitse tietää' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, 'Puolisuunnikkaasta, jonka yläkanta on ' + top + ' cm, alakanta on ' + bot + ' cm ja korkeus ' + h + ' cm, leikataan pois suurin mahdollinen suunnikas. Mikä on jäljelle jäävän osan pinta-ala (cm²)?',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        'Suurimman suunnikkaan kanta = yläkanta ' + top + ' cm, jäljelle jää kolmio (kanta ' + (bot - top) + ' cm ja korkeus ' + h + ' cm), pinta-ala = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: 'Kun puolisuunnikkaasta leikataan suurin suunnikas, jäljelle jää kolmio' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, 'Puutavaraa pinotaan puolisuunnikkaan muotoon: ylimmässä kerroksessa on ' + top + ' tukkia, jokaisessa alemmassa kerroksessa on 1 tukki enemmän kuin edellisessä, ja alimmassa kerroksessa on ' + bot + ' tukkia. Kerroksia on yhteensä ' + layers + ' . Kuinka monta tukkia pinossa on yhteensä?',
        tot + ' sivua', [((top + bot) * layers) + ' sivua', (((top + bot) * (layers - 1)) / 2) + ' sivua', (tot + layers) + ' sivua'],
        'Tukkien määrä = (ylin + alin) × kerrokset ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' jalkaa.',
        { mode: 'fill', trap: 'Tukkien kerrosten määrä lasketaan helposti väärin vähentämällä ylin alimmasta' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, 'Kaksi neliötä, joiden sivun pituudet ovat ' + s1 + ' cm ja ' + s2 + ' cm olevaa neliönmuotoista paperia on asetettu osittain päällekkäin. Päällekkäisen osan pinta-ala on ' + ov + ' cm². Kuinka suuren pinta-alan (cm²) ne peittävät pöydästä yhteensä?',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'Peitetty pinta-ala = neliöiden pinta-alojen summa - päällekkäinen pinta-ala (vähennetään vain kerran) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: 'Päällekkäisten kuvioiden peittämästä pinta-alasta vähennettiin liikaa tai unohdettiin vähentää' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(Lauseketehtävä) Opastenuoli koostuu suorakulmion muotoisesta varresta (pituus ' + bodyL + ' cm ja leveys ' + bodyW + ' cm) ja tasakylkisen kolmion muotoisesta kärjestä (kanta ' + headBase + ' cm ja korkeus ' + headH + ' cm), jotka on liitetty yhteen ilman päällekkäisyyttä. Laske koko nuolen pinta-ala:',
        ans + ' neliösenttimetriä', [(bodyL * bodyW + headBase * headH) + ' neliösenttimetriä', (bodyL * headBase) + ' neliösenttimetriä', (ans - bodyW) + ' neliösenttimetriä'],
        'Suorakulmainen varsi = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm²; kolmiokärki = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm²; kokonaispinta-ala = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' neliösenttimetriä.',
        { mode: 'word', trap: 'Yhdistelmämonikulmion jakamisen jälkeen kolmion pinta-alassa unohdettiin jakaa kahdella' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(Sanallinen tehtävä lausekkeineen) Suorakulmaisesta kartongista, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm olevasta suorakulmaisesta julisteesta leikataan puolisuunnikkaan muotoinen kuvio, jonka yläkanta on ' + top + ' cm, alakanta on ' + bot + ' cm ja korkeus ' + W + ' cm. Mikä on jäljelle jäävän jätepaperin kokonaispinta-ala neliösenttimetreinä?',
        leftA + ' neliösenttimetriä', [trapA + ' neliösenttimetriä', (L * W - (top + bot) * W) + ' neliösenttimetriä', (leftA + 10) + ' neliösenttimetriä'],
        'Suorakulmion pinta-ala = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²; puolisuunnikkaan pinta-ala = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm²; jäljelle jää = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' neliösenttimetriä.',
        { mode: 'word', trap: 'Tehtävässä kysytään jäljelle jäävää jätepaperia eikä leikattua puolisuunnikasta' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, 'Mikä on sellaisen kuutiopalikan särmän pituus, jonka tilavuus on tasan 1 kuutiosenttimetri (1 cm³)?',
        '1 senttimetri', ['1 m', '10 cm', '1 millimetri'],
        '1 cm × 1 cm × 1 cm = 1 cm³, joten särmän pituus on 1 senttimetri.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, 'Suuren kuutionmuotoisen kontin särmä on 1 metri. Mikä on sen tilavuus?',
        '1 kuutiometri (1 m³)', ['1 neliömetri (1 m²)', '100 kuutiosenttimetriä (100 cm³)', '1000 kuutiosenttimetriä (1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³ (tilavuuden yksikkö on kuutio, ei neliö).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['Luokkahuoneen tilavuus', 'Kuutiometri (m³)', 'Kuutiosenttimetri (cm³)', 'neliömetri (m²)', 'senttimetri (cm)'],
        ['Pyyhekumin tilavuus', 'Kuutiosenttimetri (cm³)', 'Kuutiometri (m³)', 'neliösenttimetri (cm²)', 'millimetri (mm)'],
        ['Kaksikerroksisen bussin tilavuus', 'Kuutiometri (m³)', 'Kuutiosenttimetri (cm³)', 'neliömetri (m²)', 'kilometri (km)'],
        ['Mehutetran tilavuus', 'Kuutiosenttimetri (cm³)', 'Kuutiometri (m³)', 'neliösenttimetri (cm²)', 'metri (m)']
      ]);
      return H.mkQ(1, 'Mitattaessa kohdetta "' + pack[0] + ' ». Mikä seuraavista yksiköistä sopii siihen parhaiten?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Suurille tiloille (luokkahuone, bussi, kontti) käytetään kuutiometriä (m³); pienille esineille (pyyhekumi, penaali, mehutetra) käytetään kuutiosenttimetriä (cm³).', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, 'Kappale rakennetaan 1 cm³ pikkukuutioista: alimmassa kerroksessa on ' + l1 + ' kuutiota ja ylemmässä kerroksessa on ' + l2 + ' kuutiota. Mikä on kappaleen tilavuus (cm³)?',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        'Kerrokset lasketaan yhteen: ' + l1 + ' + ' + l2 + ' = ' + tot + ' kuutiota = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, 'Kolmikerroksinen kappale on koottu 1 cm³ palikoista. Alhaalta ylös kerroksissa on ' + l1 + ' palikkaa, ' + l2 + ' palikkaa ja ' + l3 + ' palikkaa. Mikä on kokonaistilavuus (cm³)?',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        'Kokonaistilavuus = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' ja ' + p[1] + ' käyttivät kumpikin ' + n + ' kpl 1 cm³ palikoita. ' + p[0] + ' rakensi suorakulmaisen särmiön ja ' + p[1] + ' rakensi portaat. Kumman kappaleen tilavuus on suurempi?',
        'Yhtä suuret, molemmat ovat ' + n + ' cm³', [p[0] + ' n kappale on suurempi', p[1] + ' n kappale on suurempi', 'Ei voida verrata'],
        'Niin kauan kuin 1 cm³ palikoita käytetään sama määrä ilman päällekkäisyyttä, tilavuus on järjestyksestä riippumatta aina ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, 'Suorakulmainen särmiö rakennetaan 1 cm³ palikoista: jokaiseen riviin laitetaan ' + r + ' palikkaa, rivejä on ' + c + ' yhdessä kerroksessa, ja kerroksia on päällekkäin ' + h + ' . Mikä on tilavuus (cm³)?',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        'Jokaisessa kerroksessa on ' + r + ' × ' + c + ' = ' + (r * c) + ' palikkaa, yhteensä ' + h + ' kerrosta = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, 'Yhden pikkukuutiopalikan tilavuus on 8 cm³. Kun ' + n + ' tällaisesta palikasta kootaan kappale, mikä on sen kokonaistilavuus (cm³)?',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        'Kokonaistilavuus = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, 'Nyt on ' + cur + ' kpl 1 cm³ pikkukuutioita. Kuinka monta kuutiota täytyy vähintään lisätä, jotta saadaan koottua umpinainen kuutio, jonka särmä on ' + side + ' cm?',
        need + ' pistettä', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' pistettä', full + ' pistettä', (need + 2) + ' pistettä'],
        'Särmältään ' + side + ' cm kuutioon tarvitaan yhteensä ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' kuutiota, joten puuttuu vielä ' + full + ' − ' + cur + ' = ' + need + ' pistettä.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, 'Kappale A koostuu ' + v1 + ' kpl 1 cm³ palikoista, ja kappale B koostuu ' + v2 + ' kpl 1 cm³ palikoista. Kuinka monta cm³ suurempi kappale B:n tilavuus on kuin A:n?',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'Erotus = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, 'Umpinaisen pylvään jokaisessa kerroksessa on ' + layer + ' kpl 1 cm³ palikoita, ja kerroksia on yhteensä ' + h + ' . Mikä on kokonaistilavuus (cm³)?',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        'Kokonaistilavuus = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, 'Mikä seuraavista kuvaa kappaleen ”tilavuutta”?',
        'Tila, jonka kirja vie', ['Kirjan kannen koko', 'Kirjan kannen neljän reunan yhteispituus', 'Kirjan paino'],
        'Kappaleen viemän tilan suuruutta kutsutaan ”tilavuudeksi”; pinnan suuruus on pinta-ala ja ulkoreunan pituus on piiri.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' kuutiometriä (' + m3 + ' m³) on kuinka monta kuutiosenttimetriä (cm³)? (Varo: suhdeluku ei ole 100!)',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm, joten 1 m³ = 100 × 100 × 100 = 1 000 000 cm³; ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Kuutiometrejä kuutiosenttimetreiksi muunnettaessa käytettiin virheellisesti kerrointa 100 tai 1000' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, 'Kaksikerroksinen umpinainen kappale on koottu 1 cm³ palikoista (ei ilmassa leijuvia palikoita): yläkerroksessa on ' + top + ' palikkaa, ja ylhäältä päin katsottuna alakerroksesta näkyy ' + visibleBase + ' palikkaa, jotka eivät ole yläkerroksen peitossa. Mikä on kappaleen kokonaistilavuus (cm³)?',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        'Yläkerroksen ' + top + ' palikan alla täytyy olla piilossa ' + top + ' alakerroksen palikkaa! Alakerroksessa on siis yhteensä ' + visibleBase + ' + ' + top + ' = ' + base + ' palikkaa, kokonaistilavuus = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Yläkerroksen alle jääneet piilossa olevat alakerroksen palikat jäivät laskematta' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, 'Suorakulmaisesta särmiöstä, jonka mitat ovat 4×4× ' + Hh + ' (yksikkö: cm), kaiverretaan keskeltä ylhäältä alas läpi 2×2× ' + Hh + ' kokoinen neliöreikä. Mikä on jäljelle jäävän palikan tilavuus (cm³)?',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        'Kokonaisuus = 4 × 4 × ' + Hh + ' = ' + full + ' cm³; poistettu osa = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³; jäljelle jää = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Läpi menevän reiän kohdalla unohdettiin kertoa korkeudella' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, '1 cm³ palikoista kootaan 3-askelmainen umpinainen portaikko: jokainen askelma on ' + w + ' palikkaa leveä, 1. askelman korkeus on 1 palikka, 2. askelman 2 palikkaa ja 3. askelman 3 palikkaa. Mikä on kokonaistilavuus (cm³)?',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        'Sivulta katsottuna yhdessä viipaleessa on 1 + 2 + 3 = 6 palikkaa, ja leveys on ' + w + ' viipaletta, kokonaistilavuus = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Askelmien sisällä olevat tukipalikat jäivät laskematta' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, 'Vertaa ”0.5 kuutiometriä” ja ”50 000 kuutiosenttimetriä”: kumpi tilavuus on suurempi?',
        '0.5 kuutiometriä on suurempi', ['50 000 kuutiosenttimetriä on suurempi', 'Molemmat ovat yhtä suuria', 'Ei voida verrata'],
        '0.5 m³ = 0.5 × 1 000 000 = 500 000 cm³, mikä on 10 kertaa suurempi kuin 50 000 cm³!',
        { mode: 'mc', trap: 'Luultiin virheellisesti, että 1 m³ = 100 000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, 'Yhdistetään ' + cnt + ' pikkukuutiosta, joiden särmä on 2 cm, kootaan kappale. Mikä on kappaleen kokonaistilavuus (cm³)? (Huomioi yhden kuution tilavuus!)',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        'Yhden 2 cm särmäisen kuution tilavuus = 2 × 2 × 2 = 8 cm³; kokonaistilavuus = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: '2 cm särmäisen kuution tilavuus laskettiin virheellisesti 2 tai 4 cm³:ksi' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(Lauseketehtävä) Pikkukuutioilla, joiden särmä on ' + side + ' cm, pinotaan torneja 2×2-ruutuiselle alustalle. Neljään ruutuun pinotut palikkamäärät ovat ' + a + ' palikkaa, ' + b + ' palikkaa, ' + c + ' palikkaa ja ' + d + ' palikkaa. Mikä on koko kappaleen kokonaistilavuus kuutiosenttimetreinä?',
        ans + ' kuutiosenttimetriä', [sum + ' kuutiosenttimetriä', (sum * side) + ' kuutiosenttimetriä', (ans + unitVol) + ' kuutiosenttimetriä'],
        'Palikoita yhteensä = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' kpl; yhden palikan tilavuus = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³; kokonaistilavuus = ' + sum + ' × ' + unitVol + ' = ' + ans + ' kuutiosenttimetriä.',
        { mode: 'word', trap: 'Useiden ruutujen pinoaminen ja kertominen yhden palikan tilavuudella' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(Lauseketehtävä) Leolla on nyt ' + have + ' kpl 1 cm³ puukuutioita, ja hän haluaa ostaa lisää kuutioita kootakseen umpinaisen 3 cm × 3 cm × 3 cm ison kuution. Jos yksi kuutio maksaa ' + price.toFixed(1) + ' euroa, kuinka monta euroa hänen täytyy maksaa vähintään?',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        'Iso kuutio vaatii 3 × 3 × 3 = 27 kuutiota; täytyy ostaa 27 - ' + have + ' = ' + need + ' kuutiota lisää; hinta = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' euroa.',
        { mode: 'word', trap: 'Kuution täydentäminen laskemalla puuttuva määrä ja kertomalla kappalehinnalla' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, 'Katso kuvaa ja laske tämän suorakulmaisen särmiön tilavuus:',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        'Suorakulmaisen särmiön tilavuus = pituus × leveys × korkeus = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, 'Kuution muotoisen lahjalaatikon särmä on ' + s + ' cm. Kuinka monta cm³ on sen tilavuus?',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        'Kuution tilavuus = särmä × särmä × särmä = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³ (älä laske vahingossa pinta-alaa 6 × särmä² tai särmä × 3!).',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, 'Suorakulmaisen särmiön muotoisen vesisäiliön pohjan pinta-ala on ' + baseA + ' cm² ja korkeus on ' + Hh + ' cm. Kuinka monta cm³ on sen tilavuus?',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        'Tilavuus = pohjan pinta-ala × korkeus = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, 'Suorakulmaisen särmiön muotoisen puulaatikon tilavuus on ' + vol + ' cm³, pituus on ' + L + ' cm, leveys on ' + W + ' cm. Kuinka suuri sen korkeus on (cm)?',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        'Korkeus = tilavuus ÷ pituus ÷ leveys = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, 'Suorakulmaisen särmiön muotoisen palikan tilavuus on ' + vol + ' cm³ ja pohjan pinta-ala on ' + baseA + ' cm². Kuinka monta cm on sen korkeus?',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        'Korkeus = tilavuus ÷ pohjan pinta-ala = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, 'Kuution tilavuus on ' + vol + ' cm³. Kuinka monta cm on sen särmän pituus?',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        'Koska ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ', joten kuution särmän pituus on ' + s + ' cm (älä jaa tilavuutta kolmella!).', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, 'Suorakulmaisen särmiön muotoisen kontin pituus on ' + L + ' metriä ja leveys ' + W + ' m, korkeus ' + Hh + ' m. Kuinka monta kuutiometriä on sen tilavuus?',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        'Tilavuus = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, 'Suorakulmaisen särmiön pituus on ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + Hh + ' cm. Laske sen tilavuus:',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        'Tilavuus = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, 'Kuution yhden tahkon pinta-ala on ' + faceA + ' cm². Kuinka monta cm³ on sen tilavuus?',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        'Koska ' + s + ' × ' + s + ' = ' + faceA + ', joten särmän pituus on ' + s + ' cm; tilavuus = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, 'Kuution A särmä on ' + s + ' cm, ja suorakulmaisen särmiön B pituus on ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + Hh + ' cm. Kuinka monta cm³ on niiden tilavuuksien erotus?',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'A = 6 × 6 × 6 = 216 cm³; B = 8 × 5 × 5 = 200 cm³; erotus = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'Yhdistetään kaksi samanlaista tiiltä, joiden pituus on ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + Hh + ' cm. Kuinka monta cm³ on niiden kokonaistilavuus?',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        'Yhden tiilen tilavuus = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³; kahden tilavuus yhteensä ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, 'Kuution pohjan piiri on ' + perim + ' cm. Kuinka monta cm³ on sen tilavuus?',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        'Sivun pituus = ' + perim + ' ÷ 4 = ' + s + ' cm; tilavuus = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, 'Suorakulmaisen särmiön muotoisen laatikon sisäpituus on ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + Hh + ' cm. Enintään kuinka monta palikkaa, joiden särmä on ' + s + ' cm, mahtuu laatikkoon? (Palikoita ei saa leikata.)',
        exact + ' pistettä', [wrong + ' pistettä', (nx * ny) + ' pistettä', (exact + nx) + ' pistettä'],
        'Jokainen sivu on laskettava erikseen kokonaislukuina: pituussuunnassa mahtuu ' + nx + ' kpl (jää 1 cm), leveyssuunnassa mahtuu ' + ny + ' kpl ja korkeussuunnassa mahtuu ' + nz + ' kpl, joten enintään mahtuu ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' kpl (älä jaa kokonaistilavuuksia keskenään!).',
        { mode: 'fill', trap: 'Kuutiopalikoiden pakkaaminen pyöristäen joka sivu alaspäin' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, 'Jos kuution särmän pituus suurennetaan ' + k + ' -kertaiseksi, kuinka moninkertaiseksi sen tilavuus kasvaa?',
        mult + ' -kertainen', [k + ' -kertainen', (k * k) + ' -kertainen', (k * 6) + ' -kertainen'],
        'Uusi tilavuus = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³, eli alkuperäiseen nähden ' + mult + ' -kertainen!',
        { mode: 'mc', trap: 'Särmän moninkertaistuessa tilavuuden luullaan kasvavan vain k-kertaiseksi' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'Puupalikasta, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + s + ' cm, leikataan mahdollisimman suuri kuutio. Kuinka monta cm³ on jäljelle jäävän puun tilavuus?',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        'Suurimman kuution särmää rajoittaa lyhin sivu ' + s + ' cm, joten tilavuus = ' + s + '³ = ' + cube + ' cm³; jäljelle jää = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: 'Suurimman kuution särmäksi valitaan lyhin sivu' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, 'Suorakulmaisen särmiön muotoisen puupalkin pituus on ' + L_m + ' metriä ja leveys ' + W_cm + ' cm ja korkeus ' + H_cm + ' senttimetriä. Kuinka monta kuutiosenttimetriä on sen tilavuus?',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' senttimetriä; tilavuus = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Suorakulmaisen särmiön kolmen mitan yksiköitä ei ole muutettu samoiksi' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'Muovailuvahapalasta, jonka pituus on ' + (L1 * scale) + ' cm ja leveys ' + W1 + ' cm ja korkeus ' + H1 + ' cm, muovaillaan uusi suorakulmainen särmiö, jonka pituus on ' + (L2 * scale) + ' cm ja leveys ' + W2 + ' cm. Kuinka monta cm on uuden särmiön korkeus?',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Tilavuus pysyy samana = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³; uusi korkeus = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Korkeuden laskeminen tilavuuden säilymisen avulla' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, 'Kannettoman paksuseinäisen puulaatikon ulkopituus on ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + Hh + ' cm, ja puulevyn paksuus on ' + t + ' cm. Kuinka monta cm³ on tämän laatikon sisätilavuus?',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        'Sisäpituus = ' + L + ' − 2 = ' + inL + ' cm, sisäleveys = ' + W + ' − 2 = ' + inW + ' cm; koska laatikko on kanneton, sisäkorkeudesta vähennetään vain pohjan 1 paksuus: ' + Hh + ' − 1 = ' + inH + ' cm; sisätilavuus = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: 'Kannettoman laatikon korkeudesta vähennetään seinämän paksuus vain kerran' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(Sanallinen tehtävä) L-kirjaimen muotoinen umpinainen kiviveistos voidaan ajatella muodostuvaksi suuresta suorakulmaisesta särmiöstä, jonka pituus on ' + bigL + ' cm ja leveys ' + bigW + ' cm ja korkeus ' + bigH + ' cm, kun sen ylälaidasta leikataan pois pieni suorakulmainen särmiö, jonka pituus on ' + cutL + ' cm ja leveys ' + bigW + ' cm ja korkeus ' + cutH + ' cm. Laske veistoksen tilavuus:',
        ans + ' kuutiosenttimetriä', [(bigL * bigW * bigH) + ' kuutiosenttimetriä', (bigL * bigW * bigH + cutL * bigW * cutH) + ' kuutiosenttimetriä', (ans - cutL * cutH) + ' kuutiosenttimetriä'],
        'Täydennysmenetelmä: suuri särmiö - pois leikattu pieni särmiö = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' kuutiosenttimetriä.',
        { mode: 'word', trap: 'Yhdistetyn avaruuskappaleen tilavuus täydentämällä ja vähentämällä' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(Sanallinen tehtävä) Neliöpohjaisen suorakulmaisen särmiön korkeudesta leikataan pois ' + dh + ' cm, jolloin siitä tulee täsmälleen kuutio, jonka särmä on ' + s + ' cm. Kuinka monta kuutiosenttimetriä oli alkuperäisen suorakulmaisen särmiön tilavuus?',
        origVol + ' kuutiosenttimetriä', [(s * s * s) + ' kuutiosenttimetriä', dVol + ' kuutiosenttimetriä', (origVol + s * s) + ' kuutiosenttimetriä'],
        'Alkuperäisen särmiön pohjan sivut ovat molemmat ' + s + ' cm, ja alkuperäinen korkeus = ' + s + ' + ' + dh + ' = ' + origH + ' cm; alkuperäinen tilavuus = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' kuutiosenttimetriä.',
        { mode: 'word', trap: 'Selvitetään ensin alkuperäinen korkeus ja lasketaan sitten alkuperäinen tilavuus' });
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
      return H.mkQ(1, 'Tutki kuvassa olevaa kuution levityskuvaa. Kun se taitellaan kuutioksi, mikä tahko on vastapäätä tahkoa ” ' + letters[2] + '”?',
        letters[4], [letters[0], letters[1], letters[3]],
        'Samalla rivillä yhden ruudun päässä olevat ovat vastakkain: ” ' + letters[2] + '" ja "' + letters[4] + '” ja yhden ruudun päässä siitä on ” ' + letters[3] + '”, joten ne ovat vastakkain.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, 'Tutki kuvassa olevaa kuution levityskuvaa. Kun se taitellaan kuutioksi, mikä tahko on vastapäätä tahkoa ” ' + nums[0] + '”?',
        nums[5], [nums[1], nums[2], nums[4]],
        '1-4-1-levityskuvassa ylimmällä ja alimmalla rivillä olevat kaksi tahkoa (' + nums[0] + ' ja ' + nums[5] + ') asettuvat taitettaessa aina vastakkaisiksi ylä- ja alatahkoiksi.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, 'Kuinka monta tahkoa, särmää ja kärkeä kuutiossa on yhteensä?',
        '6 tahkoa, 12 särmää, 8 kärkeä',
        ['6 tahkoa, 8 särmää, 12 kärkeä', '8 tahkoa, 12 särmää, 6 kärkeä', '6 tahkoa, 12 särmää, 6 kärkeä'],
        'Sekä kuutiolla että suorakulmaisella särmiöllä on 6 tahkoa, 12 särmää ja 8 kärkeä.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, 'Mikä seuraavista kuvauksista suorakulmaisen särmiön 6 tahkosta on ”oikea”?',
        'Enintään 2 vastakkaista tahkoa voi olla neliöitä, ja muut 4 tahkoa ovat suorakulmioita',
        ['Kaikki 6 tahkoa ovat aina keskenään erilaisia suorakulmioita', 'Enintään 1 tahko voi olla neliö', 'Tasan 4 tahkoa voi olla neliöitä ja 2 tahkoa suorakulmioita'],
        'Suorakulmaisen särmiön kaikki 6 tahkoa voivat olla suorakulmioita, tai 2 vastakkaista tahkoa voi olla neliöitä ja 4 sivutahkoa samanlaisia suorakulmioita; jos 4 tahkoa on neliöitä, kappaleesta tulee väistämättä kuutio (kaikki 6 tahkoa neliöitä).', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, 'Taivutetaan rautalangasta kuution mallinen kehikko, jonka särmä on ' + s + ' senttimetriä. Kuinka monta senttimetriä rautalankaa tarvitaan vähintään?',
        (s * 12) + ' senttimetriä', [(s * 6) + ' senttimetriä', (s * 8) + ' senttimetriä', (s * 4) + ' senttimetriä'],
        'Kuutiolla on 12 yhtä pitkää särmää, joten kokonaispituus = ' + s + ' × 12 = ' + (s * 12) + ' senttimetriä.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'Rakennetaan pilleistä ja muovailuvahasta suorakulmaisen särmiön kehikko, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + Hh + ' cm. Kuinka monta cm on kaikkien särmien yhteispituus?',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        'Suorakulmaisella särmiöllä on 4 pituus-, 4 leveys- ja 4 korkeussärmää: yhteispituus = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E', 'F']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, 'Tutki kuvassa olevaa kuution 2-3-1-levityskuvaa. Kun se taitellaan kuutioksi, mikä tahko on vastapäätä tahkoa ” ' + ch[2] + '”?',
        ch[4], [ch[0], ch[1], ch[3]],
        'Keskirivin vaakasuorassa osassa ” ' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + '” yhden ruudun päässä olevat tahkot ” ' + ch[2] + '" ja "' + ch[4] + '” ovat vastakkain.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['itä', 'etelä', 'länsi', 'P', 'Ylä', 'Ala']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, 'Kuvassa on kuution 2-2-2-porraslevityskuva. Kun se taitellaan kuutioksi, mikä tahko on vastapäätä tahkoa ” ' + ch[0] + '”?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Porrasmallin Z-säännön mukaan: ” ' + ch[0] + '” vastapäätä on ” ' + ch[3] + '", "' + ch[1] + '” vastapäätä on ” ' + ch[4] + '", "' + ch[2] + '” vastapäätä on ” ' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, 'Kuinka monta erilaista levityskuvaa kuutiolla on yhteensä, kun kiertoja ja peilauksia ei lasketa eri kuvioiksi?',
        '11 erilaista', ['6 tapaa', '8 erilaista', '12 erilaista'],
        'Kuutiolla on yhteensä 11 erilaista levityskuvaa: 1-4-1-tyyppi (6 kpl), 2-3-1-tyyppi (3 kpl), 2-2-2-tyyppi (1 kpl) ja 3-3-tyyppi (1 kpl).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, 'Naru, jonka pituus on ' + tot + ' cm pituisesta rautalangasta taivutetaan tasan yksi kuution kehikko. Kuinka monta cm on tämän kuution särmä?',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        'Kuutiolla on 12 särmää, joten särmä = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, 'Mikä seuraavista väitteistä kuution ja suorakulmaisen särmiön suhteesta on ”oikea”?',
        'Kuutio on suorakulmaisen särmiön erikoistapaus', ['Suorakulmainen särmiö on kuution erikoistapaus', 'Kuutiolla on enemmän särmiä kuin suorakulmaisella särmiöllä', 'Kuutiolla on vähemmän kärkiä kuin suorakulmaisella särmiöllä'],
        'Kuutio täyttää kaikki suorakulmaisen särmiön ehdot (6 suorakulmaista tahkoa, vastakkaiset tahkot yhtenevät), ja lisäksi pituus = leveys = korkeus, joten kuutio on suorakulmaisen särmiön erikoistapaus.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, 'Bambutikuista halutaan rakentaa suorakulmainen särmiö, jonka pituus on ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + Hh + ' cm. Kuinka monta tikkua kutakin kolmea pituutta tarvitaan?',
        '4 kutakin, yhteensä 12 tikkua', ['2 kutakin, yhteensä 6 tikkua', '3 kutakin, yhteensä 9 tikkua', '6 kutakin, yhteensä 18 tikkua'],
        'Suorakulmaisella särmiöllä on 3 ryhmää yhdensuuntaisia särmiä (pituus, leveys, korkeus), ja jokaisessa ryhmässä on 4 särmää, eli yhteensä 12 särmää.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, 'Kuva koostuu 6 yhtä suuresta neliöstä. Voidaanko siitä taitella ehjä kuutio? Miksi?',
        'Ei voida, sillä kuvassa on 2×2-ruudukko, jonka tahkot menevät päällekkäin',
        ['Voidaan, sillä neliöitä on tasan 6', 'Ei voi, koska yksi tahko puuttuu', 'Voi, taittamisen jälkeen 1 ja 6 ovat vastakkain'],
        'Jos kuviossa on 2×2-neliö, U-muoto tai 5 neliötä rivissä, tahkot menevät taitettaessa päällekkäin eikä siitä voi taitella kuutiota!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Virheellisen 2×2-levityskuvan tunnistaminen' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'Tavallisen nopan vastakkaisten tahkojen silmälukujen summa on aina 7. Katso oheista levityskuvaa. Mikä luku kuuluu ”?”-merkillä merkittyyn tahkoon?',
        '6', ['1', '4', '2'],
        '”?” ja ”1” ovat vaakarivissä yhden ruudun päässä toisistaan, joten ne ovat vastakkaiset tahkot: ”?” = 7 - 1 = 6.',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: 'Vastakkaisten tahkojen summa 7 -päättely' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, 'Oheinen kuva on kannettoman kuutionmuotoisen pahvilaatikon levityskuva (5 ruudun risti). Mikä tahko on taittamisen jälkeen ”pohja” (ei vastakkaista tahkoa)?',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' vastapäätä ' + ch[4] + '，' + ch[1] + ' vastapäätä ' + ch[3] + ', keskellä oleva ” ' + ch[2] + '” jää ilman vastaparia, ja se on kannettoman laatikon pohja!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Kannettoman kuution ainoan pohjan löytäminen' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, 'Suorakulmion muotoisista tarroista, joiden mitat ovat ' + tot + ' cm rautalangasta taivutetaan täsmälleen suorakulmaisen särmiön kehikko. Tiedetään, että pituus on ' + L + ' cm ja leveys ' + W + ' cm. Kuinka suuri sen korkeus on (cm)?',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        'Yksi kolmikko (pituus + leveys + korkeus) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm; korkeus = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm (yleisin virhe: unohdetaan jakaa ensin 4:llä!).',
        { mode: 'fill', trap: 'Korkeuden laskeminen särmiön särmien kokonaispituudesta (unohdus jakaa 4:llä)' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'Suorakulmaisen särmiön muotoinen lahjapaketti (pituus ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + Hh + ' cm): nauha sidotaan ristiin (risti pohjaan ja kanteen), ja rusettiin käytetään lisäksi ' + bow + ' cm. Kuinka monta cm nauhaa tarvitaan yhteensä?',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        'Ristisidonta kulkee 2 pituuden, 2 leveyden ja 4 korkeuden yli! Kokonaispituus = 2× ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: 'Lahjapaketin ristisidonnassa korkeus kuljetaan 4 kertaa' });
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
      return H.mkQ(2, 'Katso oheista kuution levityskuvaa. Kun se taitellaan kuutioksi, mikä tahko on vastakkain tahkon ” ' + ch[0] + '”?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Yhdistä ensin pystyrivin vastakkaiset: ' + ch[2] + ' vastapäätä ' + ch[4] + '; ylä- ja alasiiveke: ' + ch[1] + ' vastapäätä ' + ch[5] + '; jäljelle jäävä ' + ch[0] + ' on vastapäätä tahkoa ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Vastakkaisten tahkojen etsiminen Z-mutkan avulla' });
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
      return H.mkQ(3, '(Sanallinen lasku) Suorakulmaisen särmiön muotoinen rautalankakehikko (pituus ' + pack[0] + ' cm ja leveys ' + pack[1] + ' cm ja korkeus ' + pack[2] + ' cm) puretaan, ja kaikesta rautalangasta taivutetaan uusi kuution muotoinen kehikko. Mikä on tämän kuutiokehikon tilavuus kuutiosenttimetreinä (cm³)?',
        vol + ' kuutiosenttimetriä', [(pack[0] * pack[1] * pack[2]) + ' kuutiosenttimetriä', (tot) + ' kuutiosenttimetriä', (s * s * 6) + ' kuutiosenttimetriä'],
        'Rautalangan kokonaispituus = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm; kuution särmän pituus = ' + tot + ' ÷ 12 = ' + s + ' cm; kuution tilavuus = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' kuutiosenttimetriä.',
        { mode: 'word', trap: 'Särmien kokonaispituuden säilyminen (ei tilavuuden) uuden tilavuuden laskemisessa' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(Sanallinen lasku) Käsityötunnilla valmistetaan kannellinen suorakulmaisen särmiön muotoinen pahvilaatikko (pituus ' + L + ' cm ja leveys ' + W + ' cm ja korkeus ' + Hh + ' cm, liimasaumoja ei lasketa). Kuinka monta neliösenttimetriä kartonkia tarvitaan vähintään levityskuvan leikkaamiseen?',
        surf + ' neliösenttimetriä', [(L * W + W * Hh + L * Hh) + ' neliösenttimetriä', (L * W * Hh) + ' neliösenttimetriä', (surf - L * W) + ' neliösenttimetriä'],
        '6 tahkoa ovat pareittain yhtä suuret: pinta-ala = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' neliösenttimetriä.',
        { mode: 'word', trap: 'Suorakulmaisen särmiön levityskuvan kokonaispinta-alassa unohdettu kertoa 2:lla' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: 'kolmio', 4: 'nelikulmio', 5: 'viisikulmio', 6: 'kuusikulmio', 7: 'seitsenkulmio', 8: 'kahdeksankulmio', 9: 'yhdeksänkulmio', 10: 'kymmenkulmio' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Kuinka monta kärkeä tai osaa on kappaleella ” ' + PRISM_NAMES[n] + ' prisma” – kuinka monta kärkeä sillä on yhteensä?',
        (2 * n) + ' kpl', [(n + 1) + ' kpl', (3 * n) + ' kpl', (n + 2) + ' kpl'],
        'n-kulmaisessa prismassa on ylä- ja alapohjassa kummassakin n kärkeä, yhteensä 2n = 2 × ' + n + ' = ' + (2 * n) + ' kärkeä.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Kuinka monta kärkeä tai osaa on kappaleella ” ' + PRISM_NAMES[n] + ' prisma” – kuinka monta särmää sillä on yhteensä?',
        (3 * n) + ' sivua', [(2 * n) + ' sivua', (n + 2) + ' sivua', (3 * n + 1) + ' sivua'],
        'n-kulmaisessa prismassa on yläpohjassa n, alapohjassa n ja sivusärmiä n, yhteensä 3n = 3 × ' + n + ' = ' + (3 * n) + ' särmää.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Kuinka monta kärkeä tai osaa on kappaleella ” ' + PRISM_NAMES[n] + ' prisma” – kuinka monta tahkoa sillä on yhteensä?',
        (n + 2) + ' kpl', [(n + 1) + ' kpl', (2 * n) + ' kpl', n + ' kpl'],
        'n-kulmaisessa prismassa on 2 pohjaa + n sivutahkoa = ' + n + ' + 2 = ' + (n + 2) + ' tahkoa.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Kuinka monta kärkeä tai osaa on kappaleella ” ' + PRISM_NAMES[n] + ' pyramidi” – kuinka monta kärkeä sillä on yhteensä?',
        (n + 1) + ' kpl', [(2 * n) + ' kpl', n + ' kpl', (n + 2) + ' kpl'],
        'n-kulmaisessa pyramidissa on pohjassa n kärkeä + 1 huippu = ' + n + ' + 1 = ' + (n + 1) + ' kärkeä.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Kuinka monta kärkeä tai osaa on kappaleella ” ' + PRISM_NAMES[n] + ' pyramidi” – kuinka monta särmää sillä on yhteensä?',
        (2 * n) + ' sivua', [(3 * n) + ' sivua', (n + 1) + ' sivua', (2 * n + 1) + ' sivua'],
        'n-kulmaisessa pyramidissa on pohjasärmiä n + sivusärmiä n = 2 × ' + n + ' = ' + (2 * n) + ' särmää.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Kuinka monta kärkeä tai osaa on kappaleella ” ' + PRISM_NAMES[n] + ' pyramidi” – kuinka monta tahkoa sillä on yhteensä?',
        (n + 1) + ' kpl', [(n + 2) + ' kpl', (2 * n) + ' kpl', n + ' kpl'],
        'n-kulmaisessa pyramidissa on 1 pohja + n kolmiomaista sivutahkoa = ' + n + ' + 1 = ' + (n + 1) + ' tahkoa.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, 'Minkä muotoisia ovat kaikkien suorien prismojen ”sivutahkot”?',
        'Suorakulmio (tai neliö)', ['Kolmio', 'Puolisuunnikas', 'Ympyrä'],
        'Kaikkien suorien prismojen sivutahkot ovat suorakulmioita (erikoistapauksessa neliöitä), kun taas kaikkien pyramidien sivutahkot ovat kolmioita.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, 'Minkä muotoisia ovat kaikkien pyramidien ”sivutahkot”?',
        'Kolmio', ['Suorakulmio', 'Suunnikas', 'Viisikulmio'],
        'Pyramidin kaikki sivutahkot kohtaavat yhdessä huipussa, joten jokainen sivutahko on aina kolmio.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'Eräässä prismassa on yhteensä ' + (n + 2) + ' tahkoa. Mikä prisma se on?',
        PRISM_NAMES[n] + ' prisma', [PRISM_NAMES[Math.min(10, n + 1)] + ' prisma', PRISM_NAMES[n - 1] + ' prisma', PRISM_NAMES[n] + ' pyramidi'],
        'Prisman tahkojen määrä = n + 2, joten pohjan sivujen määrä n = ' + (n + 2) + ' − 2 = ' + n + ', joten kyseessä on ' + PRISM_NAMES[n] + ' prisma.', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Eräässä pyramidissa on yhteensä ' + (2 * n) + ' särmää. Mikä pyramidi se on?',
        PRISM_NAMES[n] + ' pyramidi', [PRISM_NAMES[Math.min(10, n + 1)] + ' pyramidi', PRISM_NAMES[Math.max(3, n - 1)] + ' pyramidi', PRISM_NAMES[n] + ' prisma'],
        'Pyramidin särmien määrä = 2n, joten pohjan sivujen määrä n = ' + (2 * n) + ' ÷ 2 = ' + n + ', joten kyseessä on ' + PRISM_NAMES[n] + ' pyramidi.', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Eräässä prismassa on yhteensä ' + (3 * n) + ' särmää. Mikä monikulmio tämän prisman pohja on?',
        n + ' -kulmio', [(n + 2) + ' -kulmio', (n - 1) + ' -kulmio', (2 * n) + ' -kulmio'],
        'Prisman särmien määrä = 3n, pohjan sivujen määrä = ' + (3 * n) + ' ÷ 3 = ' + n + ', eli ' + n + ' -kulmio.', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Eräässä prismassa on yhteensä ' + (2 * n) + ' kärkeä. Kuinka monta tahkoa siinä on yhteensä?',
        (n + 2) + ' kpl', [(n + 1) + ' kpl', (2 * n) + ' kpl', (3 * n) + ' kpl'],
        'Kärkiä = 2n → n = ' + n + '; tahkojen määrä = n + 2 = ' + (n + 2) + ' omenaa.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, 'Minkä seuraavista avaruuskappaleista ”kaikki tahkot (pohja mukaan lukien)” ovat kolmioita?',
        'kolmikulmainen pyramidi', ['kolmikulmainen prisma', 'nelikulmainen pyramidi', 'nelikulmainen prisma'],
        'Kolmiopyramidin pohja ja 3 sivutahkoa ovat kaikki kolmioita (yhteensä 4 kolmiotahkoa); nelikulmiopyramidin pohja on nelikulmio ja kolmioprisman sivutahkot ovat suorakulmioita.',
        { mode: 'mc', trap: 'Kolmioprisman ja kolmiopyramidin tahkojen muotojen sekoittaminen' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, 'Mikä seuraavista luvuista ”ei voi” olla minkään prisman särmien kokonaismäärä?',
        bad + ' sivua', ['12 kpl', '15 särmää', '18 särmää'],
        'Minkä tahansa n-kulmaisen prisman särmien kokonaismäärä on 3n, eli aina 3:n monikerta, mutta luku ' + bad + ' ei ole jaollinen 3:lla!',
        { mode: 'mc', trap: 'Prisman särmien määrä on aina 3:n monikerta' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'Eräässä avaruuskappaleessa on ' + v + ' tahkoa ja ' + v + ' kärkeä (tahkojen ja kärkien määrä on yhtä suuri). Mikä kappale tämä on?',
        PRISM_NAMES[v - 1] + ' pyramidi', [PRISM_NAMES[v] + ' pyramidi', PRISM_NAMES[v - 2] + ' prisma', PRISM_NAMES[v - 1] + ' prisma'],
        'Vain pyramidilla tahkojen määrä (n + 1) ja kärkien määrä (n + 1) ovat yhtä suuret! n = ' + v + ' − 1 = ' + (v - 1) + ', joten se on ' + PRISM_NAMES[v - 1] + ' pyramidi.',
        { mode: 'mc', trap: 'Pyramidin tahkojen määrä on sama kuin kärkien määrä (vähentämällä 1 saadaan pohjan sivujen määrä)' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? 'prisma' : 'pyramidi');
      return H.mkQ(2, 'Käsityötunnilla tehdään muovailuvahapalloista kärjet ja tikuista särmät ” ' + name + '”-kehikkoon. Kuinka monta muovailuvahapalloa ja tikkua tarvitaan yhteensä?',
        (balls + sticks) + ' kpl', [sticks + ' kpl', balls + ' kpl', (balls + sticks + n) + ' kpl'],
        name + ' Tarvitaan palloja (kärkiä) ' + balls + ' kpl + tikkuja (särmiä) ' + sticks + ' kpl = ' + (balls + sticks) + ' kpl.',
        { mode: 'fill', trap: 'Pallojen ja tikkujen yhteismäärän laskeminen' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'Eräässä prismassa on ' + n + ' särmää enemmän kuin kärkiä. Kuinka monta tahkoa tässä prismassa on yhteensä?',
        (n + 2) + ' kpl', [(n + 1) + ' kpl', (2 * n) + ' kpl', n + ' kpl'],
        'Prisman särmät - kärjet = 3n - 2n = n, joten n = ' + n + '(' + PRISM_NAMES[n] + ' prisma), tahkojen määrä = ' + n + ' + 2 = ' + (n + 2) + ' kappaletta!',
        { mode: 'fill', trap: 'Pohjan sivujen ja tahkojen määrän päättely särmien ja kärkien erotuksesta' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, 'Kuinka monta suoraa sivua kuviossa ' + PRISM_NAMES[n] + ' prisma ja yksi ' + PRISM_NAMES[n] + ' pyramidi: mikä on niiden särmien kokonaismäärien erotus?',
        n + ' sivua', [(n + 1) + ' sivua', (2 * n) + ' sivua', (n - 1) + ' sivua'],
        PRISM_NAMES[n] + ' prismassa on ' + (3 * n) + ' särmää, ' + PRISM_NAMES[n] + ' pyramidissa on ' + (2 * n) + ' särmää, joten erotus on ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' jalkaa.',
        { mode: 'fill', trap: 'Prisman ja pyramidin särmämäärän kaavojen sekoittaminen' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(Sanallinen lasku) Erään prisman kärkien, särmien ja tahkojen yhteenlaskettu määrä on ' + tot + '. Mikä prisma tämä kappale on? Kuinka monta särmää siinä on yhteensä?',
        PRISM_NAMES[n] + ' prisma, ' + (3 * n) + ' särmää',
        [PRISM_NAMES[n + 1] + ' prisma, ' + (3 * (n + 1)) + ' särmää', PRISM_NAMES[n - 1] + ' prisma, ' + (3 * (n - 1)) + ' särmää', PRISM_NAMES[n] + ' pyramidi, ' + (2 * n) + ' särmää'],
        'Prisman kärjet + särmät + tahkot = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' prisma), särmien määrä = 3 × ' + n + ' = ' + (3 * n) + ' jalkaa.',
        { mode: 'word', trap: 'Prisman päättely kaavasta 6n + 2' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(Sanallinen lasku) Kappaleen ' + PRISM_NAMES[n] + ' pyramidin pohja kiinnitetään täysin samanpohjaisen kappaleen ' + PRISM_NAMES[n] + ' prisman yläpohjaan, jolloin syntyy pieni torni. Kuinka monta näkyvää tahkoa tässä tornissa on? Kuinka monta särmää siinä on?',
        faces + ' tahkoa, ' + edges + ' särmää',
        [(2 * n + 3) + ' tahkoa, ' + (5 * n) + ' särmää', (2 * n + 1) + ' tahkoa, ' + (5 * n) + ' särmää', (2 * n + 2) + ' tahkoa, ' + edges + ' särmää'],
        'Kun pohjat liitetään yhteen, 2 päällekkäistä tahkoa jää piiloon: tahkoja = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' kpl; päällekkäiset ' + n + ' pohjasärmää lasketaan vain kerran: särmiä = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' jalkaa.',
        { mode: 'word', trap: 'Kappaleiden yhdistämisessä täytyy vähentää piiloon jäävät tahkot ja päällekkäiset särmät' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['pohjoinen', 'koillinen', 'itä', 'kaakko', 'etelä', 'lounas', 'länsi', 'luode'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' Katse oli aluksi suuntaan ” ' + DIRS8[start] + '”. Kun käännytään 90° myötäpäivään, mihin suuntaan katsotaan nyt?',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        'Kahdeksasta ilmansuunnasta vierekkäisten väli on 45°, joten 90° myötäpäivään on 2 askelta: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' Katse oli aluksi suuntaan ” ' + DIRS8[start] + '”. Kun käännytään 90° vastapäivään, mihin suuntaan katsotaan nyt?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        '90° vastapäivään on 2 askelta vastapäivään: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' Katse oli aluksi suuntaan ” ' + DIRS8[start] + '”. Kun käännytään 45° myötäpäivään, mihin suuntaan katsotaan nyt?',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        'Jokainen 45° käännös vastaa 1 askelta: suunnasta ' + DIRS8[start] + ' 1 askel myötäpäivään on ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' Katse oli aluksi suuntaan ” ' + DIRS8[start] + '”. Kun käännytään 45° vastapäivään, mihin suuntaan katsotaan nyt?',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '45° vastapäivään on 1 askel vastapäivään: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' Katse oli aluksi suuntaan ” ' + DIRS8[start] + '”. Kun käännytään 135° myötäpäivään, mihin suuntaan katsotaan nyt?',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3 askelta: suunnasta ' + DIRS8[start] + ' 3 askelta myötäpäivään vie suuntaan ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' Katse oli aluksi suuntaan ” ' + DIRS8[start] + '”. Kun käännytään 135° vastapäivään, mihin suuntaan katsotaan nyt?',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° vastaa 3 askelta: suunnasta ' + DIRS8[start] + ' 3 askelta vastapäivään vie suuntaan ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, 'Kompassin neula osoitti aluksi suuntaan ” ' + DIRS8[start] + '". Mihin suuntaan katsot käännyttyäsi 180° (puoli kierrosta)?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        '180° kääntyminen on 4 askelta, joten katsot suoraan vastakkaiseen suuntaan: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, 'Mikä ilmansuunta on täysin vastakkainen suunnalle "' + DIRS8[start] + '":n täysin vastakkainen ilmansuunta?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        'Itä on lännen ja etelä pohjoisen vastakohta, joten suunnan ' + DIRS8[start] + ' vastakkainen suunta on ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + ' Katsot suuntaan "' + DIRS8[start] + '". Mihin suuntaan katsot käännyttyäsi myötäpäivään 3 suoraa kulmaa (270°)?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        '270° myötäpäivään (6 askelta) vastaa 90° vastapäivään (2 askelta), joten suunta on ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, 'Aloita luvusta "' + DIRS8[start] + '" myötäpäivään suuntaan "' + DIRS8[end] + '", kuinka monta astetta käännyt yhteensä?',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        'Alkaen päivästä ' + DIRS8[start] + ', myötäpäivään suuntaan ' + DIRS8[end] + ' on yhteensä ' + steps + ' ruutua: ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + ' Katsot suuntaan "' + DIRS8[start] + '". Kuulet käskyn "käänny ' + (right ? 'oikealle' : 'vasemmalle') + '" (90°). Mihin suuntaan katsot nyt?',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        'Käännös oikealle = 90° myötäpäivään; käännös vasemmalle = 90° vastapäivään, joten uusi suunta on ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'Robotti katsoi aluksi suuntaan "' + DIRS8[start] + '". Mihin suuntaan se katsoo käännyttyään 225° myötäpäivään?',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5 askelta. Suunnasta ' + DIRS8[start] + ' 5 askelta myötäpäivään johtaa suuntaan ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, 'Kartalla ' + pl[0] + ' Mikä viikonpäivä on päivien ' + pl[1] + ' suunnassa "' + DIRS8[d] + '". Entä sitten, ' + pl[1] + ' Mikä viikonpäivä on päivien ' + pl[0] + ' suunnasta katsottuna?',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        'Havaintopiste vaihtuu paikasta "' + pl[1] + '" paikkaan "' + pl[0] + '", joten suunta on täysin päinvastainen: ' + DIRS8[d] + ' vastakohta on ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: 'Vertailupisteiden vaihtuessa suunta kääntyy päinvastaiseksi' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' kääntyi myötäpäivään ' + deg + ' ° ja katsoo nyt suuntaan "' + DIRS8[end] + '". Mihin suuntaan hän katsoi alun perin?',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'Alkuperäisen suunnan löytämiseksi käännetään päinvastaiseen suuntaan: suunnasta ' + DIRS8[end] + ' vastapäivään ' + deg + '°(' + steps + ' askelta), takaisin suuntaan ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: 'Alkuperäistä suuntaa laskettaessa käännyttiin vahingossa samaan suuntaan' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' Katse oli aluksi suuntaan ” ' + DIRS8[start] + '", kääntyy ensin myötäpäivään ' + (s1 * 45) + ' ° ja sitten vastapäivään ' + (s2 * 45) + ' °. Mihin suuntaan hän katsoo lopuksi?',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        'Kokonaiskäännös = myötäpäivään ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = myötäpäivään ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' askelta), päätyen suuntaan ' + DIRS8[end] + '。',
        { mode: 'mc', trap: 'Myötä- ja vastapäivään kääntymiset laskettiin yhteen vähentämisen sijaan' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['oikealle', 'etelä', 'pohjoinen', 'länsi', 'itä'],
        ['alas', 'länsi', 'itä', 'etelä', 'pohjoinen']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === 'oikealle'
        ? 'Erityisessä kartassa "pohjoinen" osoittaa paperilla [oikealle]. Mitä ilmansuuntaa paperin suunta [alas] vastaa?'
        : 'Erityisessä kartassa "pohjoinen" osoittaa paperilla [alas]. Mitä ilmansuuntaa paperin suunta [oikealle] vastaa?';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        'Päätellään myötäpäivään järjestyksestä "pohjoinen -> itä -> etelä -> länsi": jos pohjoinen on oikealla, itä on alhaalla ja etelä vasemmalla... tarkista huolellisesti!',
        { mode: 'mc', trap: 'Kartan suuntien päättely, kun pohjoinen ei ole ylhäällä' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, 'Tuuliviiri osoitti aluksi suuntaan "' + DIRS8[start] + '", ja se kääntyi vastapäivään ' + deg + ' °. Mihin suuntaan se osoittaa nyt?',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'vastapäivään ' + deg + '°(' + steps + ' askelta) = myötäpäivään ' + (360 - deg) + '°(' + (8 - steps) + ' askelta), suuntaan ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: 'Suuri käännös vastapäivään' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, 'Kääntyäksesi suunnasta "' + DIRS8[start] + '" suuntaan "' + DIRS8[end] + '", mikä on pienin mahdollinen kääntymiskulma ja suunta?',
        'vastapäivään ' + deg + '°', ['Myötäpäivään ' + deg + '°', 'Myötäpäivään ' + (360 - deg) + '°', 'vastapäivään ' + (360 - deg) + '°'],
        'Alkaen päivästä ' + DIRS8[start] + ' Vastapäivään tarvitaan vain ' + Math.abs(steps) + ' askelta (' + deg + ' °), mikä on vähemmän kuin myötäpäivään ' + (360 - deg) + ' °!',
        { mode: 'mc', trap: 'Valitse pienin kulma suuren myötäpäiväisen kulman sijaan' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(Sanallinen tehtävä) Leo lähtee paikasta ' + pl[0] + ' ja kulkee ensin suuntaan "' + DIRS8[d1] + '" paikkaan ' + pl[1] + ', ja sitten suuntaan "' + DIRS8[d2] + '" paikkaan ' + pl[2] + '. Jos hän palaa samaa reittiä paikasta ' + pl[2] + ' paikkaan ' + pl[0] + ', mihin suuntaan hänen pitää kulkea ensin paikkaan ' + pl[1] + ' ja mihin suuntaan sen jälkeen takaisin paikkaan ' + pl[0] + '?',
        'ensin suuntaan ' + DIRS8[r2] + ', sitten suuntaan ' + DIRS8[r1],
        ['ensin suuntaan ' + DIRS8[r1] + ', sitten suuntaan ' + DIRS8[r2], 'ensin suuntaan ' + DIRS8[d2] + ', sitten suuntaan ' + DIRS8[d1], 'ensin suuntaan ' + DIRS8[d1] + ', sitten suuntaan ' + DIRS8[d2]],
        'Paluureitillä kääntyvät sekä jokaisen osuuden suunta että osuuksien järjestys päinvastaisiksi: ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), ja sitten ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: 'Paluureitin suunta ja järjestys kääntyvät päinvastaisiksi' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['2 ruutua pohjoiseen ja sitten 2 ruutua itään', 'koillinen', 'luode', 'kaakko', 'lounas'],
        ['3 ruutua etelään ja sitten 3 ruutua länteen', 'lounas', 'kaakko', 'luode', 'koillinen'],
        ['2 ruutua pohjoiseen ja sitten 2 ruutua länteen', 'luode', 'koillinen', 'lounas', 'kaakko'],
        ['2 ruutua etelään ja sitten 2 ruutua itään', 'kaakko', 'lounas', 'koillinen', 'luode']
      ]);
      return H.mkQ(3, '(Sanallinen tehtävä) Ruutupaperilla ' + name + ' lähtee alkupisteestä O, kulkee ensin ' + pack[0] + ' ja päätyy loppupisteeseen P. Missä ilmansuunnassa P on alkupisteestä O katsottuna? (Ilmoita suunta pisteestä O pisteeseen P)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Pohjois/etelä- ja itä/länsisuuntaan kuljetut ruudut ovat yhtä suuret, joten suunta on 45° vinottain: P on pisteestä O suuntaan ' + pack[1] + '。',
        { mode: 'mc', trap: 'Erota "P:n suunta O:sta" ja "O:n suunta P:stä"' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['oikealle', 'alas', 'itä', 'etelä', 'länsi', 'pohjoinen'],
      ['oikealle', 'vasemmalle', 'etelä', 'itä', 'länsi', 'pohjoinen'],
      ['alas', 'oikealle', 'länsi', 'itä', 'etelä', 'pohjoinen'],
      ['vasemmalle', 'ylös', 'itä', 'länsi', 'etelä', 'pohjoinen']
    ]);
    return H.mkQ(2, 'Käännetyssä kartassa ilmansuuntamerkki näyttää, että "pohjoinen" osoittaa paperilla suuntaan [' + pack[0] + ']. Myötäpäivään järjestyksen "pohjoinen -> itä -> etelä -> länsi" mukaan, mitä ilmansuuntaa paperin suunta [' + pack[1] + '] vastaa?',
      pack[2], [pack[3], pack[4], pack[5]],
      'Yhdistetään kompassin suunnat myötäpäivään (pohjoinen -> itä -> etelä -> länsi): kun pohjoinen osoittaa suuntaan ' + pack[0] + ', ' + pack[1] + ' on väistämättä ' + pack[2] + '!',
      { mode: 'mc', trap: 'Suuntien päättely myötäpäivään käännetyllä kartalla' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['kuoro', 'koripallojoukkue', 'ohjelmointikerho', 'kuvataidekerho', 'yleisurheilujoukkue', 'uintijoukkue'], 3);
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
    var svg = H.SVG5.compBar(cats, 'Pojat', v1, 'Tytöt', v2, 50, 10, 'Henkilömäärä');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Oheisen kaksoispylväsdiagrammin mukaan: ryhmään "' + d.cats[idx] + '" — kuinka monta poikaa osallistuu?',
        d.v1[idx] + ' henkeä', [d.v2[idx] + ' henkeä', (d.v1[idx] + d.v2[idx]) + ' henkeä', (d.v1[idx] + 5) + ' henkeä'],
        'Selitteen mukaan sininen pylväs kuvaa poikia; ' + d.cats[idx] + ' sinisen pylvään korkeus on kohdassa ' + d.v1[idx] + ' oppilasta.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Oheisen kaksoispylväsdiagrammin mukaan: ryhmään "' + d.cats[idx] + '" — kuinka monta tyttöä osallistuu?',
        d.v2[idx] + ' henkeä', [d.v1[idx] + ' henkeä', (d.v1[idx] + d.v2[idx]) + ' henkeä', (d.v2[idx] + 5) + ' henkeä'],
        'Selitteen mukaan punainen pylväs kuvaa tyttöjä; ' + d.cats[idx] + ' punaisen pylvään korkeus on kohdassa ' + d.v2[idx] + ' oppilasta.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, 'Oheisen kaksoispylväsdiagrammin mukaan: ryhmään "' + d.cats[idx] + '" — kuinka monta poikaa ja tyttöä osallistuu yhteensä?',
        sum + ' henkeä', [Math.abs(d.v1[idx] - d.v2[idx]) + ' henkeä', d.v1[idx] + ' henkeä', (sum + 10) + ' henkeä'],
        d.cats[idx] + ' Yhteensä = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' oppilasta.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, 'Oheisen kaksoispylväsdiagrammin mukaan ryhmässä "' + d.cats[idx] + '", kuinka suuri ero on poikien ja tyttöjen lukumäärässä?',
        diff + ' henkeä', [(d.v1[idx] + d.v2[idx]) + ' henkeä', (diff + 5) + ' henkeä', Math.max(d.v1[idx], d.v2[idx]) + ' henkeä'],
        'Erotus = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' oppilasta.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Oheisen kuvaajan mukaan kuinka monta [poikaa] on kolmessa kerhossa yhteensä?',
        s1 + ' henkeä', [s2 + ' henkeä', (s1 + s2) + ' henkeä', (s1 + 10) + ' henkeä'],
        'Kolmen kerhon poikien summa = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' oppilasta.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Oheisen kuvaajan mukaan kuinka monta [tyttöä] on kolmessa kerhossa yhteensä?',
        s2 + ' henkeä', [s1 + ' henkeä', (s1 + s2) + ' henkeä', (s2 + 10) + ' henkeä'],
        'Kolmen kerhon tyttöjen summa = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' oppilasta.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['maanantai', 'tiistai', 'keskiviikko'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, 'Tarkastele oheista kaksoispylväsdiagrammia. Kuinka monta lainattua kirjaa pystyakselin "1 iso väli" vastaa?',
        step + ' kirjaa', [(step * 2) + ' kirjaa', (step / 2) + ' kirjaa', (step * 5) + ' kirjaa'],
        'Pystyakselin asteikko hyppää nollasta lukuun ' + step + ', joten yksi iso väli vastaa ' + step + ' kirjaa.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Kiinankieliset kirjat', v1, 'Englanninkieliset kirjat', v2, step * 5, step, 'Kirjojen määrä') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, 'Oheisen kuvaajan mukaan missä kerhossa on eniten [poikia]?',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], 'Kaikissa kolmessa yhtä paljon'],
        'Kun verrataan kolmea sinistä pylvästä, korkein on ' + cats[bestIdx] + ' (45 oppilasta).',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Pojat', vals, 'Tytöt', v2, 50, 10, 'Henkilömäärä') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, 'Oheisen kuvaajan mukaan missä kerhossa on suurin [kokonaismäärä]?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Kaikissa kolmessa yhtä paljon'],
        c2[bestIdx] + ' Yhteensä on ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75 oppilasta, mikä on eniten kolmesta ryhmästä.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Pojat', a2, 'Tytöt', b2, 50, 10, 'Henkilömäärä') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, 'Oheisen kuvaajan mukaan ryhmässä ' + cats[0] + ' on poikia enemmän kuin ryhmässä ' + cats[1] + ' — kuinka monta?',
        '20 oppilasta', ['15 henkilöä', '10 oppilasta', '70 oppilasta'],
        cats[0] + ' poikia 45 - ' + cats[1] + ' poikia 25 = 20 oppilasta.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Pojat', v1, 'Tytöt', v2, 50, 10, 'Henkilömäärä') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, 'Oheisen kuvaajan mukaan kuinka monta osallistumiskertaa pojilla ja tytöillä on [yhteensä] kolmessa kerhossa?',
        tot + ' osallistumiskertaa', [s1 + ' osallistumiskertaa', (tot - s1) + ' osallistumiskertaa', (tot + 10) + ' osallistumiskertaa'],
        'Pojat yhteensä ' + s1 + ' + tytöt yhteensä ' + (tot - s1) + ' = ' + tot + ' osallistumiskertaa.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'Mikä on tilastotieteessä "kaksoispylväsdiagrammin" (vierekkäiset pylväät) tärkein etu tavalliseen pylväsdiagrammiin verrattuna?',
        'Sillä voi vertailla rinnakkain saman luokan kahta toisiinsa liittyvää tietoryhmää',
        ['Se näyttää lämpötilan jatkuvan muutoksen vuorokauden aikana', 'Se näyttää tarkasti osien osuuksien keskuskulmat kokonaisuudesta', 'Pystyakselin asteikkoa ei tarvitse piirtää lainkaan'],
        'Kaksoispylväsdiagrammi sopii kahden tietoryhmän rinnakkaiseen vertailuun (esim. pojat ja tytöt, syys- ja kevätlukukausi); jatkuvaan muutokseen käytetään viivadiagrammia ja osuuksiin ympyrädiagrammia.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, 'Oheisen kuvaajan mukaan missä kerhossa [poikien ja tyttöjen määrän ero on suurin]?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Ero on sama kaikissa kolmessa ryhmässä'],
        c2[bestIdx] + ' Poikia 45 ja tyttöjä 20, ero 25 oppilasta, mikä on suurin ero kolmesta ryhmästä (älä katso vain korkeinta pylvästä!).',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Pojat', a2, 'Tytöt', b2, 50, 10, 'Henkilömäärä'), trap: 'Suurinta eroa kysyttäessä valitaan helposti ryhmä, jossa on suurin kokonaismäärä' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, 'Oheisen kuvaajan mukaan missä kerhossa poikien ja tyttöjen määrät ovat [lähimpänä toisiaan]?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Ei eroa'],
        c2[bestIdx] + ' Poikien ja tyttöjen ero on vain 35 - 30 = 5 oppilasta, joten pylväiden korkeudet ovat lähimpänä toisiaan.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Pojat', a2, 'Tytöt', b2, 50, 10, 'Henkilömäärä'), trap: 'Lähimpänä toisiaan tarkoittaa pienintä korkeuseroa' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['Luokka 4A', 'Luokka 4B', 'Luokka 4C'], ['Luokka 5A', 'Luokka 5B', 'Luokka 5C'], ['Ryhmä A', 'Ryhmä B', 'Ryhmä C']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, 'Oheisen kuvaajan mukaan kuinka monta oppilasta enemmän kolmessa ryhmässä on [poikia yhteensä] kuin [tyttöjä yhteensä]?',
        diff + ' henkeä', [(diff - 5) + ' henkeä', (diff + 10) + ' henkeä', (s1 + s2) + ' henkeä'],
        'Pojat yhteensä ' + v1.join('+') + ' = ' + s1 + ' oppilasta; tyttöjä yhteensä ' + v2.join('+') + ' = ' + s2 + ' oppilasta; ero on ' + s1 + ' − ' + s2 + ' = ' + diff + ' oppilasta.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, 'Pojat', v1, 'Tytöt', v2, 50, 10, 'Henkilömäärä'), trap: 'Koko kaavion summia verratessa vähennetään helposti vain yksi ryhmä' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['omena', 'appelsiini', 'päärynä'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['omena', 'Mango', 'Vesimeloni'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['viinirypäle', 'appelsiini', 'Mansikka'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, 'Ohessa on hedelmäkaupan aamu- ja iltapäivän myynnin yhdistelmäpylväsdiagrammi. Koko päivän « ' + set[0][idx] + ' » kokonaismyynti — mikä murto-osa se on kolmen hedelmän koko päivän kokonaismyynnistä? (Supistettu muoto)',
        set[4], set[5],
        'Koko päivä ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' kpl; yhteensä = ' + tot + ' kpl; osuus ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], 'Aamupäivä', set[1], 'Iltapäivä', set[2], 40, 10, 'Kappalemäärä'), trap: 'Unohdettu laskea aamu- ja iltapäivän osat yhteen ennen supistamista' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['Tammikuu', 'Helmikuu', 'Maaliskuu'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, 'Ohessa on paperikaupan tammi–maaliskuun myyntikaavio vihkoista ( ' + p1 + ' €/kpl) ja kansioista ( ' + p2 + ' €/kpl). ' + cats[mIdx] + ': kuinka monta euroa näistä kahdesta paperitarvikkeesta saatiin yhteensä?',
        rev + ' €', [((v1[mIdx] + v2[mIdx]) * p1) + ' €', ((v1[mIdx] + v2[mIdx]) * p2) + ' €', (rev + 50) + ' €'],
        cats[mIdx] + ' Vihot ' + v1[mIdx] + ' kpl × ' + p1 + ' € = ' + (v1[mIdx] * p1) + ' €; kansiot ' + v2[mIdx] + ' kpl × ' + p2 + ' € = ' + (v2[mIdx] * p2) + ' €; yhteensä ' + rev + ' € (huomaa eri yksikköhinnat!).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Vihko', v1, 'kansio', v2, 40, 10, 'Määrä'), trap: 'Pylväillä on eri yksikköhinnat, joten niitä ei voi laskea yhteen ennen kertomista' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['Matematiikkakerho', 'Tiedekerho', 'Taidekerho', 'Musiikkikerho', 'Teatterikerho'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, 'Kuinka monessa kerhossa on kuvan mukaan [tyttöjä enemmän kuin poikia]? Kuinka monta tyttöä näissä kerhoissa on yhteensä?',
        '2 kerhoa, yhteensä ' + sumF + ' henkeä', ['1 kerho, yhteensä ' + c + ' henkeä', '2 kerhoa, yhteensä ' + (a + b + c) + ' henkeä', '3 kerhoa, yhteensä ' + (a + b + c) + ' henkeä'],
        'Tyttöjä on enemmän kuin poikia: ' + cats[1] + '(' + b + '＞' + v1[1] + ') ja ' + cats[2] + '(' + c + '＞' + v1[2] + '), yhteensä 2 kerhoa; tyttöjä yhteensä ' + b + ' + ' + c + ' = ' + sumF + ' oppilasta.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Pojat', v1, 'Tytöt', v2, 50, 10, 'Henkilömäärä'), trap: 'Ehtojen mukaan lasketaan yhteen vain ehdon täyttävät kerhot' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['1. neljännes', '2. neljännes', '3. neljännes'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(Sanallinen lasku) Oheinen kaavio näyttää myymälöiden A ja B polkupyörämyynnin kolmelta ensimmäiseltä neljännekseltä. Kuinka monta pyörää enemmän myymälä B myi keskimäärin neljänneksessä kuin myymälä A?',
        dAvg + ' taksia', [(dAvg * 3) + ' taksia', (dAvg * 2) + ' taksia', (baseA + dAvg) + ' taksia'],
        'Myymälä A:n kokonaismyynti = ' + v1.join('+') + ' = ' + s1 + ' kpl, keskiarvo ' + baseA + ' kpl; myymälä B:n kokonaismyynti = ' + v2.join('+') + ' = ' + s2 + ' kpl, keskiarvo ' + (baseA + dAvg) + ' kpl; erotus = ' + dAvg + ' bussia.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Myymälä A', v1, 'Myymälä B', v2, 50, 10, 'Myynti (kpl)'), trap: 'Unohdettu jakaa neljännesten määrällä 3 ja vastattu virheellisesti kokonaiserotus ' + (dAvg * 3) + ' taksia' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(Sanallinen lasku) Oheinen kaavio näyttää yläluokkien (4.–6. lk) poikien ja tyttöjen määrän liikuntapäivänä. Koulu arvioi, että 3. luokka mukaan lukien poikia osallistuu yhteensä ' + target + ' oppilasta. Kuinka monta poikaa osallistuu 3. luokalta? (Varo laskemasta mukaan tyttöjä!)',
        need + ' oppilasta', [Math.abs(target - s2) + ' oppilasta', (need + 10) + ' oppilasta', (need + 5) + ' oppilasta'],
        'Yläluokkien pojat yhteensä = ' + v1.join(' + ') + ' = ' + s1 + ' oppilasta; 3. luokan pojat = ' + target + ' − ' + s1 + ' = ' + need + ' oppilasta.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Pojat', v1, 'Tytöt', v2, 50, 10, 'Henkilömäärä'), trap: 'Kaavio sisältää häiritsevää tietoa tyttöjen määrästä' });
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
  B["P5"] = B["P5"] || {};
  var ADDON = {"MATH-P5-01-LARGENUM":[[1,"Kirjoita \"600 741 000\" sanoin: ______","kuusisataa miljoonaa seitsemänsataaneljäkymmentäyksituhatta",[],"Ryhmittele numerot kolmen ryhmiin oikealta: 600 | 741 | 000 -> kuusisataa miljoonaa seitsemänsataaneljäkymmentäyksituhatta (loppunollia ei lueta). | Arvosteluohje: 0 pistettä, jos jokin lukuyksikkösana puuttuu tai loppunollia lisätään virheellisesti.","fill","Moninumeroisten lukujen lukeminen, kun miljoonien ja tuhansien välissä on useita nollia",null],[1,"Kirjoita \"neljäsataa miljoonaa kaksikymmentäkahdeksantuhatta kolmesataa\" arabialaisin numeroin: ______","400 028 300 (tai 400028300)",[],"Miljoonajakso: 400, tuhatjakso: 028, ykkösjakso: 300, yhdistettynä 400 028 300. | Arvosteluohje: 0 pistettä, jos yksikin nolla paikanpitäjänä puuttuu.","fill","Lukusanojen muuntaminen arabialaisiksi numeroiksi nollapaikanpitäjien kanssa",null],[1,"Kirjoita \"kaksikymmentä miljoonaa kuusikymmentäseitsemäntuhatta neljä\" arabialaisin numeroin: ______","20 067 004 (tai 20067004)",[],"Miljoonajakso: 20, tuhatjakso: 067, ykkösjakso: 004, kirjoitettuna 20 067 004. | Arvosteluohje: Piste annetaan oikeasta luvusta.","fill","Sisäiset nollat sekä tuhansien että ykkösten jaksossa",null],[1,"Missä seuraavista luvuista on numero 4 kymmenmiljoonien paikalla ja numero 3 kymmentuhansien paikalla?","45 039 000",["4 930 000","38 740 000","4 238 000"],"45 039 000 on 8-numeroinen luku, jossa 4 on kymmenmiljoonien paikalla, 5 miljoonien paikalla, 0 satatuhansien paikalla ja 3 kymmentuhansien paikalla; 4 930 000 ja 4 238 000 ovat vain 7-numeroisia lukuja (suurin paikka on miljoonat). | Arvosteluohje: Piste annetaan valinnasta 45 039 000.","mc","Kymmenmiljoonien ja kymmentuhansien paikka-arvojen kaksoistarkistus",null],[1,"(a) Pyöristä 84 783 324 lähimpään miljoonaan: ______; (b) Pyöristä 217 763 lähimpään kymmentuhanteen: ______.","(a) 85 000 000; (b) 220 000",[],"(a) Satatuhansien numero on 7 >= 5, joten pyöristetään ylöspäin lukuun 85 000 000; (b) Tuhansien numero on 7 >= 5, joten pyöristetään ylöspäin lukuun 220 000. | Arvosteluohje: 1 piste per aukko; älä jätä loppunollia pois.","fill","Moninumeroisten lukujen pyöristäminen lähimpään kymmentuhanteen ja lähimpään miljoonaan",null],[1,"Täydennä aukot säännönmukaisuuden mukaan (kaikkien on oltava oikein pisteiden saamiseksi): 388 000 -> 389 000 -> ______ -> ______ -> 392 000","390 000, 391 000",[],"Lisää joka kerta 1000, jolloin kymmentuhansien paikka ylittyy luvusta 389 000 lukuihin 390 000 ja 391 000. | Arvosteluohje: Kaikkien vastausten on oltava oikein pisteiden saamiseksi.","fill","Laskeminen eteenpäin 1000 välein kymmentuhannen rajan yli",null],[1,"Kirjoita \"pienin 7-numeroinen pariton luku\" sanoin: ______","yksi miljoona yksi",[],"Pienin 7-numeroinen luku on 1 000 000 (parillinen); lisäämällä 1 saadaan pienin 7-numeroinen pariton luku 1 000 001, joka luetaan \"yksi miljoona yksi\". | Arvosteluohje: 0 pistettä vastauksesta \"yksi miljoona\" (parillinen).","fill","Pienimmän 7-numeroisen parittoman luvun kirjoittaminen sanoin",null],[2,"Valitse 7 korttia seuraavista 8 numerokortista \"5, 8, 4, 7, 1, 3, 2, 9\" muodostaaksesi suurimman 7-numeroisen parittoman luvun: ______","9 875 431",[],"Suurimman 7-numeroisen luvun saamiseksi sijoitetaan suurimmat numerot 9, 8, 7, 5, 4, 3 kuuteen ensimmäiseen paikkaan (jätetään parillinen numero 2 pois) ja asetetaan pienin pariton numero 1 ykkösten paikalle, jolloin saadaan 9 875 431 (joka on suurempi kuin luku 9 875 423, joka saataisiin jättämällä 1 pois!). | Arvosteluohje: Yleinen virhe: jätetään tottumuksesta pois pienin numero 1 ja saadaan 9 875 423 (huomaamatta, että 2:n pois jättäminen mahdollistaa numeron 3 kymmenien paikalle), 0 pistettä.","fill","7 kortin valitseminen 8 kortista suurimman 7-numeroisen parittoman luvun muodostamiseksi",null],[2,"Mikä on pienin luku, joka täytyy lisätä lukuun \"9 999 997\", jotta saadaan 8-numeroinen pariton luku? ______","4",[],"Pienin 8-numeroinen luku on 10 000 000 (parillinen), joten pienin 8-numeroinen pariton luku on 10 000 001; 10 000 001 - 9 999 997 = 4. | Arvosteluohje: Helppo jättää huomaamatta sana \"pariton\" ja vastata 3 (joka antaa parillisen luvun 10 000 000), 0 pistettä!","fill","Kaksoisansa: kymmenylitys 8-numeroiseen \"parittomaan\" lukuun",null],[2,"Katso tarkkaan 6-sarakkeista helmitaulua (joka näyttää lukua 235 904). Tässä luvussa kymmentuhansien paikalla olevan numeron arvo on ______-kertainen tuhansien paikalla olevan numeron arvoon verrattuna.","6",[],"\"3\" kymmentuhansien paikalla tarkoittaa lukua 30 000, ja \"5\" tuhansien paikalla tarkoittaa lukua 5000; 30 000 ÷ 5000 = 6-kertainen! | Arvosteluohje: Monet oppilaat opettelevat ulkoa, että \"vierekkäiset paikat eroavat 10-kertaisesti\", ja vastaavat väärin 10, 0 pistettä!","fill","Kymmentuhansien ja tuhansien numeroiden arvojen suhde (30000 ÷ 5000 = 6, ei 10!)",{"kind":"abacus_6col","columns":["ST","KT","T","S","K","Y"],"beads":[2,3,5,9,0,4]}],[2,"Yritys A:n menot viime vuonna olivat $635 694. Kun menot pyöristettiin lähimpään \"tuhanteen\", yritys A:lla ja yritys B:llä oli täsmälleen samat menot. Mikä seuraavista voisi olla yritys B:n todelliset menot?","$636 423",["$635 204","$636 647","$634 780"],"Yritys A:n luvun $635 694 pyöristäminen lähimpään tuhanteen antaa $636 000. Tarkistetaan vaihtoehdot: $635 204 -> $635 000, $636 647 -> $637 000, $636 423 -> $636 000, $634 780 -> $635 000. | Arvosteluohje: Piste annetaan valinnasta $636 423.","mc","Todellisen arvon päättely lähimpään tuhanteen pyöristetyn saman arvon perusteella",null],[3,"Järjestä seuraavat neljä lukua suurimmasta pienimpään (kirjoita kirjaimet; kaikkien on oltava oikein pisteiden saamiseksi):\nA. kaksisataaneljäkymmentä miljoonaa yhdeksän   B. pienin 9-numeroinen pariton luku   C. 231 500 000   D. yhdeksänkymmentäkahdeksan miljoonaa","A > C > B > D",[],"Muunna arabialaisiksi numeroiksi vertailua varten: A = 240 000 009, B = 100 000 001, C = 231 500 000, D = 98 000 000; siis A > C > B > D. | Arvosteluohje: Kaikkien on oltava oikein; oppilaat asettavat usein virheellisesti luvun yhdeksänkymmentäkahdeksan miljoonaa (8 numeroa) pienimmän 9-numeroisen parittoman luvun edelle.","fill","Sekalaisen lukujoukon (lukusanat, arabialaiset numerot ja sanalliset määritelmät) järjestäminen (kaikki tai ei mitään)",null],[2,"Kun tiedetään, että positiivisella kokonaisluvulla K on täsmälleen 3 tekijää, nimittäin 1, 5 ja K, silloin K = ______.","25",[],"Kun luvulla on vain yksi tekijä (5) lukujen 1 ja itsensä lisäksi, K = 5 × 5 = 25 (sen 3 tekijää ovat 1, 5 ja 25). | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Tekijöiden kertaus: luvun, jolla on täsmälleen 3 tekijää, täytyy olla alkuluvun neliö",null]],"MATH-P5-02-FRACADD":[[1,"3 7/9 + 5 1/4 + 1/2 = ? (Anna vastaus supistetussa muodossa)","9 19/36",[],"Etsi yhteinen nimittäjä 36: 3 28/36 + 5 9/36 + 18/36 = 8 55/36 = 9 19/36. | Arvosteluohje: Vastaus on supistettava ja esitettävä sekalukuna supistetussa muodossa.","fill","Erinimisten sekalukujen yhteenlasku ja supistaminen",null],[1,"7 - 2 5/7 - 1/6 = ?","4 5/42",[],"Yhdistä ensin kaksi vähentäjää: 2 30/42 + 7/42 = 2 37/42; 7 - 2 37/42 = 6 42/42 - 2 37/42 = 4 5/42. | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Kahden erinimisen murtoluvun peräkkäinen vähentäminen kokonaisluvusta",null],[1,"11 1/4 - 8 3/8 + 5 1/2 = ?","8 3/8",[],"Lavenna nimittäjään 8: 11 2/8 - 8 3/8 + 5 4/8 = (11 - 8 + 5) + (2 - 3 + 4)/8 = 8 3/8. | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Erinimisten sekalukujen sekamuotoinen yhteen- ja vähennyslasku lainaten",null],[1,"Luvuista 3 9/11, 2 1/2 ja 2 3/8 pienin murtoluku on ______.","2 3/8",[],"Vertaa ensin kokonaisosia: 3 9/11 on suurin; vertaa sitten lukuja 1/2 (= 4/8) ja 3/8: 3/8 on pienempi, joten 2 3/8 on pienin. | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Kolmen sekaluvun suuruusvertailu",null],[1,"Isoveli osallistuu 42 km:n maratonille. Hän juoksee 15 5/6 km ensimmäiselle juomapisteelle ja sitten vielä 7 3/4 km toiselle juomapisteelle. Kuinka monta km juoksusta on jäljellä?","18 5/12 km",[],"Jäljellä oleva matka: 42 - 15 5/6 - 7 3/4 = 42 - (15 10/12 + 7 9/12) = 42 - 23 7/12 = 18 5/12 (km)\nVastaus: Juoksusta on jäljellä 18 5/12 km. | Arvosteluohje: Täydellinen lauseke, välivaiheet, supistettu vastaus ja vastauslause vaaditaan.","word","Sanallinen tehtävä jäljellä olevan matkan (km) löytämiseksi vähennyslaskulla",null]],"MATH-P5-03-FRACMUL":[[1,"6 2/9 × 1 3/8 = ? (Anna vastaus supistetussa muodossa)","8 5/9",[],"Muunna epämurtoluvuiksi: (56/9) × (11/8) = (7/9) × (11/1) = 77/9 = 8 5/9. | Arvosteluohje: Yleinen virhe: kerrotaan kokonaisosat ja murto-osat erikseen (kirjoitetaan 6×1 + 2/9×3/8), 0 pistettä!","fill","Sekalukujen kertolasku muuntamalla epämurtoluvuiksi ja ristiinsupistamalla",null],[1,"5/12 × (3 - 1 1/5) = ? (Anna vastaus supistetussa muodossa)","3/4",[],"Sulkujen sisällä: 3 - 1 1/5 = 1 4/5 = 9/5; 5/12 × 9/5 = 9/12 = 3/4. | Arvosteluohje: Pisteitä vähennetään, jos vastausta ei ole supistettu (kirjoitettu 9/12).","fill","Sulkujen laskeminen ennen murtolukujen kertolaskua",null],[2,"Romaani koostuu osasta 1 ja osasta 2. Osassa 1 on 240 sivua, ja osassa 2 on 1 1/15 kertaa niin monta sivua kuin osassa 1. Kuinka monta sivua näissä kahdessa kirjassa on \"yhteensä\"?","496 sivua",[],"Sivumäärä yhteensä: 240 + 240 × 1 1/15 = 240 + 256 = 496 (sivua) (tai 240 × (1 + 1 1/15) = 496 sivua)\nVastaus: Kahdessa kirjassa on yhteensä 496 sivua. | Arvosteluohje: Pelkän osan 2 sivumäärän (256 sivua) laskeminen ja osan 1 (240 sivua) lisäämisen unohtaminen johtaa väärään lausekkeeseen ja 0 pisteeseen.","word","Osa 2 on 1 1/15 kertaa osa 1; molempien kirjojen yhteissivumäärän laskeminen",null],[2,"Yhdessä sitruunateepakkauksessa on 250 mL. Pullossa sitruunateetä on \"9/10 enemmän\" tilavuutta kuin pakkauksessa (eli 9/10 pakkauksen tilavuudesta enemmän). Pullossa sitruunateetä on ______ mL.","475",[],"250 × (1 + 9/10) = 250 × (19/10) = 475 mL (tai 250 + 250 × 9/10 = 250 + 225 = 475 mL). | Arvosteluohje: Älä laske virheellisesti 250 + 9/10 = 250 9/10 mL (unohtaen kertoa perusmäärällä 250 mL).","fill","\"9/10 enemmän\" on murtolukuosuus, ei todellinen määrä yksikössä mL",null],[3,"Yhden nauharusetin tekemiseen tarvitaan 1 1/6 m nauhaa. Äidillä on 12 1/2 m nauhaa ja hän haluaa tehdä 10 rusettia.\n(a) Riittääkö hänellä nauha? (Kyllä / Ei): ______;\n(b) Miksi? (Perustele laskulausekkeella): ______.","(a) Kyllä; (b) 10 rusetin tekemiseen tarvitaan vain 1 1/6 × 10 = 11 2/3 m, mikä on vähemmän kuin 12 1/2 m (yli jää 5/6 m)",[],"Tarvittava nauha = (7/6) × 10 = 70/6 = 11 2/3 m; koska 11 2/3 < 12 1/2, nauhaa on tarpeeksi. | Arvosteluohje: Johtopäätöksen ja matemaattisen perustelun on täysin vastattava toisiaan täysien pisteiden saamiseksi.","fill","HK-tyylinen avoin perustelutehtävä: \"Riittääkö se? Miksi?\"",null],[1,"Koiranpentu syö 1/6 kg koiranruokaa joka päivä. Kuinka monta kg koiranruokaa se syö yhdessä viikossa? (Anna vastaus sekalukuna)","1 1/6 kg",[],"Viikossa on 7 päivää.\nSyöty koiranruoka yhteensä: 1/6 × 7 = 7/6 = 1 1/6 (kg)\nVastaus: Se syö 1 1/6 kg koiranruokaa yhdessä viikossa. | Arvosteluohje: Vastaus on annettava sekalukuna 1 1/6 (ei epämurtolukuna 7/6).","word","Murtoluvun kertolasku yhdistettynä 1 viikkoon (7 päivää)",null],[1,"Pussi punaista riisiä painaa 2 kg, ja pussi valkoista riisiä painaa 4 1/2 kertaa niin paljon kuin pussi punaista riisiä. Herra Chanin perhe söi viime viikolla 1/6 pussista valkoista riisiä, mikä tarkoittaa, että he söivät ______ kg valkoista riisiä.","1 1/2 (tai 1.5)",[],"Yksi pussi valkoista riisiä painaa 2 × 4 1/2 = 9 kg; syöty määrä = 9 × 1/6 = 9/6 = 1 1/2 kg. | Arvosteluohje: Pisteitä vähennetään, jos vastausta ei ole supistettu.","fill","Kaksivaiheinen murtolukujen kertolasku (laske valkoisen riisin paino, kerro sitten syödyllä osuudella)",null]],"MATH-P5-04-FRACDIV":[[1,"9/10 ÷ 6 = ? (Anna vastaus supistetussa muodossa)","3/20",[],"9/10 × 1/6 = (3/10) × (1/2) = 3/20. | Arvosteluohje: Pisteitä vähennetään, jos vastausta ei ole supistettu (kirjoitettu 9/60).","fill","Murtoluvun jakaminen kokonaisluvulla käänteisluvun ja supistamisen avulla",null],[1,"24 ÷ 3 3/13 = ? (Anna vastaus supistetussa muodossa)","7 3/7",[],"3 3/13 = 42/13; 24 × (13/42) = (4 × 13) / 7 = 52/7 = 7 3/7. | Arvosteluohje: Vastauksen on oltava sekaluku supistetussa muodossa.","fill","Kokonaisluvun jakaminen sekaluvulla epämurtoluvun käänteisluvun avulla",null],[1,"3/4 × 2 2/5 ÷ 6/7 = ? (Anna vastaus supistetussa muodossa)","2 1/10",[],"(3/4) × (12/5) × (7/6) = (3 × 12 × 7) / (4 × 5 × 6) = 21/10 = 2 1/10. | Arvosteluohje: Piste annetaan oikeasta supistetusta vastauksesta.","fill","Murtolukujen sekamuotoinen kerto- ja jakolasku (käännä vain jakaja)",null],[1,"12 ÷ 1 1/5 ÷ 2 2/3 = ? (Anna vastaus supistetussa muodossa)","3 3/4",[],"12 × (5/6) × (3/8) = 10 × (3/8) = 30/8 = 15/4 = 3 3/4. | Arvosteluohje: Oppilaat unohtavat usein ottaa käänteisluvun myös toisesta jakajasta.","fill","Murtolukujen peräkkäinen jakolasku kertomalla kaikkien jakajien käänteisluvuilla",null],[1,"2 1/12 × 4/5 + 3 2/3 ÷ 2 4/9 = ? (Anna vastaus supistetussa muodossa)","3 1/6",[],"Vasen osa: (25/12) × (4/5) = 5/3 = 1 2/3; oikea osa: (11/3) × (9/22) = 3/2 = 1 1/2; summa = 1 4/6 + 1 3/6 = 3 1/6. | Arvosteluohje: Vastauksen on oltava sekaluku supistetussa muodossa.","fill","Laskujärjestys: kerto- ja jakolasku ennen yhteenlaskua murtoluvuilla",null],[1,"Mikä seuraavista lausekkeista sopii parhaiten lausekkeen \"5 7/10 ÷ 2 3/4\" arvon arvioimiseen?","6 ÷ 3",["5 ÷ 2","5 ÷ 3","6 ÷ 2"],"5 7/10 on lähellä lukua 6 (7/10 > 1/2); 2 3/4 on lähellä lukua 3 (3/4 > 1/2); siksi 6 ÷ 3 on sopivin arvio. | Arvosteluohje: Piste annetaan valinnasta 6 ÷ 3.","mc","Sekalukujen jakolaskun arviointi pyöristämällä lähimpään kokonaislukuun",null],[1,"Kuinka monen luvun \"5/7\" yhteenlasku antaa summaksi 8 4/7?","12",["4","8","10"],"8 4/7 = 60/7; (60/7) ÷ (5/7) = 60 ÷ 5 = 12. | Arvosteluohje: Piste annetaan valinnasta 12.","mc","Toistuva yhteenlasku jakolaskuksi: kuinka monta lukua 5/7 antaa summaksi 8 4/7",null],[1,"Laatikko mansikoita painaa 10 1/2 kg. Kauppias jakaa 1/2 laatikosta tasan 3 annokseen. Kuinka monta kg kukin annos painaa? (Anna vastaus supistetussa muodossa)","1 3/4 kg",[],"Kunkin annoksen paino: 10 1/2 × 1/2 ÷ 3 = (21/2) × (1/2) × (1/3) = 7/4 = 1 3/4 (kg)\nVastaus: Kukin annos painaa 1 3/4 kg. | Arvosteluohje: Täydellinen lauseke, välivaiheet, supistettu muoto ja vastauslause vaaditaan.","word","Tasajaon sanallinen tehtävä murtolukujen jakolaskulla",null],[2,"Jos 6/11 ÷ □ = 1/33, niin □ = ______.","18",[],"Jakaja = Jaettava ÷ Osamäärä = (6/11) ÷ (1/33) = (6/11) × 33 = 6 × 3 = 18. | Arvosteluohje: Yleinen virhe: lasketaan (6/11) × (1/33), 0 pistettä.","fill","Tuntemattoman jakajan etsiminen murtolukujen jakolaskussa",null],[2,"Ruokakaupassa on 3 samanpainoista laatikkoa riisinuudeleita, jotka painavat yhteensä 14 2/5 kg. Jos jokainen riisinuudelipakkaus painaa 2/5 kg, kuinka monta pakkausta on \"yhdessä laatikossa\"?","12 pakkausta",[],"Pakkauksia yhdessä laatikossa: 14 2/5 ÷ 3 ÷ 2/5 = (72/5) × (1/3) × (5/2) = 12 (pakkausta)\nVastaus: Yhdessä laatikossa on 12 pakkausta. | Arvosteluohje: Yleinen virhe: unohdetaan jakaa 3:lla ja saadaan 36 pakkausta kaikille 3 laatikolle (väärä lauseke, 0 pistettä!).","word","Kaksivaiheinen jakolasku: 3 laatikon kokonaispainosta pakkausten määrään \"1 laatikossa\"",null],[2,"Tarjoilija kaataa 3 4/5 L soijakastiketta pulloihin, joiden kunkin tilavuus on 3/8 L. \"Enintään\" kuinka monta pulloa saadaan täytettyä kokonaan?","10 pulloa",["9 pulloa","11 pulloa","12 pulloa"],"(3 4/5) ÷ (3/8) = (19/5) × (8/3) = 152/15 = 10 2/15 (pulloa); jakojäännös ei riitä täyttämään uutta pulloa, joten enintään 10 pulloa voidaan täyttää. | Arvosteluohje: Piste annetaan valinnasta 10 pulloa.","mc","Murtolukujen jakolaskun pyöristäminen alaspäin (enintään kuinka monta pulloa voidaan täyttää)",null],[2,"Akvaarion tilavuus on 30 L, ja yhteen ämpäriin mahtuu enintään 8 1/2 L vettä. Tyhjän akvaarion täyttämiseen ämpärillä tarvitaan \"vähintään\" kuinka monta ämpärillistä vettä?","4 ämpärillistä",[],"30 ÷ 8 1/2 = 30 × (2/17) = 60/17 = 3 9/17 (ämpärillistä)\n3 ämpärillistä ei riitä akvaarion täyttämiseen, joten tarvitaan vähintään 4 ämpärillistä.\nVastaus: Tarvitaan vähintään 4 ämpärillistä vettä. | Arvosteluohje: Vastauksesta 3 9/17 ämpärillistä tai 3 ämpärillistä menettää vastauspisteen.","word","Murtolukujen jakolaskun pyöristäminen ylöspäin (vähintään kuinka monta ämpärillistä tarvitaan)",null],[3,"Äiti kaataa 2 1/2 L soijamaitoa pulloihin, joiden kunkin tilavuus on 4/5 L:\n(a) Enintään ______ pulloa saadaan täytettyä;\n(b) Pullojen täyttämisen jälkeen soijamaitoa jää yli ______ L;\n(c) Jos äiti haluaa täyttää \"vielä yhden pullon\", hänen on lisättävä vähintään ______ L soijamaitoa.","(a) 3; (b) 1/10; (c) 7/10",[],"(a) (5/2) ÷ (4/5) = 25/8 = 3 1/8 pulloa, joten enintään 3 pulloa saadaan täytettyä;\n(b) Jäljelle jäävä soijamaito = 2 1/2 - 3 × (4/5) = 5/2 - 12/5 = 1/10 L (Huom: EI 1/8 L! 1/8 tarkoittaa \"1/8 pullosta\");\n(c) Vielä tarvittava määrä = 4/5 - 1/10 = 8/10 - 1/10 = 7/10 L. | Arvosteluohje: Kohdassa (b) yleisin virhe HK:ssa on kirjoittaa 1/8 L (sekoitetaan pullon murto-osa litroihin), 0 pistettä!","fill","SSPA-huipputehtävä: todellinen jäännös litroina ja yhden lisäpullon täyttämiseen tarvittava määrä",null],[3,"Ming Hin käytti läksyjen tekemiseen 1 3/4 tuntia. Jos hän aloitti kello `4:00 p.m.`, hän lopetti kello ______. (Anna vastaus \"24 tunnin muodossa\")","17:45",[],"1 3/4 tuntia = 1 tunti 45 minuuttia; 4:00 p.m. = 16:00; 16:00 + 1 tunti 45 minuuttia = 17:45. | Arvosteluohje: Vastauksesta 5:45 p.m. (ei 24 tunnin muoto) saa 0 pistettä; 3/4 tunnin käsittelystä lukuna 34 min tai 75 min saa 0 pistettä.","fill","Tunnin murto-osien muuntaminen minuuteiksi sekä 12 tunnin muoto 24 tunnin muotoon",null],[1,"Ilmaise kukin osamäärä supistettuna murtolukuna: (a) 4 ÷ 12 = ______; (b) 16 ÷ 14 = ______ (sekalukuna supistetussa muodossa).","(a) 1/3; (b) 1 1/7",[],"(a) 4/12 = 1/3; (b) 16/14 = 8/7 = 1 1/7. | Arvosteluohje: Pisteitä vähennetään, jos ei ole supistettu.","fill","Kahden kokonaisluvun jakolaskun ilmaiseminen supistettuna murtolukuna",null],[1,"Luokassa 5A on 14 poikaa ja 16 tyttöä.\n(a) Tyttöjen määrä on ______ kertaa poikien määrä (sekalukuna supistetussa muodossa);\n(b) Poikia on ______ koko luokasta (supistettuna murtolukuna).","(a) 1 1/7; (b) 7/15",[],"(a) 16 ÷ 14 = 1 1/7 kertaa; (b) Koko luokka = 14 + 16 = 30 oppilasta, joten poikia on 14/30 = 7/15. | Arvosteluohje: 1 piste per aukko; pisteitä vähennetään, jos ei ole supistettu.","fill","Osuuden löytäminen koko luokasta (laske ensin oppilaiden kokonaismäärä ja supista)",null],[2,"Äiti jakaa 2 5/8 kg viinikumikarkkeja tasan 7 osaan. Pikkuveli ottaa yhden osan ja syö \"puoli osaa\". Pikkuveli syö ______ kg viinikumikarkkeja. (Supistetussa muodossa)","3/16",[],"Kukin osa painaa: 2 5/8 ÷ 7 = (21/8) × (1/7) = 3/8 kg; puoli osaa = (3/8) × (1/2) = 3/16 kg. | Arvosteluohje: Jos unohtaa ottaa \"puoli osaa\" (kirjoittaa 3/8), saa 0 pistettä.","fill","Kaksivaiheinen murtolukujen jakolasku: jaa 7 osaan ja ota sitten \"puoli osaa\"",null],[2,"Isän auton polttoainesäiliössä on 33 1/2 L bensiiniä. Edestakainen ajo toimistolle käyttää joka päivä 3 3/10 L bensiiniä. Enintään kuinka monta edestakaista matkaa toimistolle tankissa oleva bensiini riittää? ______","10",[],"(33 1/2) ÷ (3 3/10) = (67/2) × (10/33) = 335/33 = 10 5/33 (matkaa); jäljellä oleva bensiini ei riitä uuteen edestakaiseen matkaan, joten enintään 10 kertaa. | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Pyöristys alaspäin murtolukujen jakolaskussa edestakaisten matkojen enimmäismäärälle",null]],"MATH-P5-07-DECMUL":[[1,"1.06 × 3.2 = ?","3.392",[],"106 × 32 = 3392; kahdessa luvussa on yhteensä 2 + 1 = 3 desimaalia, jolloin saadaan 3.392. | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Desimaalipilkun sijoittaminen kerrottaessa 2-desimaalinen ja 1-desimaalinen luku",null],[1,"0.02 × 0.05 = ?","0.001",[],"2 × 5 = 10; kahdessa luvussa on yhteensä 2 + 2 = 4 desimaalia, jolloin saadaan ensin 0.0010, ja pudottamalla loppunolla 0 saadaan 0.001. | Arvosteluohje: Hyvin helppo kirjoittaa väärin 0.01 tai 0.0001 (0 pistettä).","fill","Desimaalien kertolasku, jossa tarvitaan etunollia ja loppunollan pudottamista",null],[1,"24.8 × 25 = ?","620",[],"Jaa 24.8 muotoon 6.2 × 4; 6.2 × (4 × 25) = 6.2 × 100 = 620. | Arvosteluohje: Pudota lopun .0 ja kirjoita kokonaisluku 620.","fill","Nokkelalasku: desimaaliluvun kertominen luvulla 25 erottamalla tekijä 4 luvuksi 100",null],[1,"8.3 × 0.14 = ? (Pyöristä vastaus lähimpään kymmenesosaan)","1.2",[],"8.3 × 0.14 = 1.162; pyöristettäessä lähimpään kymmenesosaan sadasosien numero on 6 >= 5, joten pyöristetään ylöspäin lukuun 1.2. | Arvosteluohje: Pisteitä vähennetään, jos ei ole pyöristetty (kirjoitettu 1.162).","fill","Desimaalilukujen tulon pyöristäminen lähimpään kymmenesosaan",null],[1,"Mikä seuraavista lausekkeista sopii parhaiten lausekkeen \"21.49 × 9.9\" arvon arvioimiseen?","21 × 10",["21 × 9","22 × 9","22 × 10"],"Luvussa 21.49 kymmenesosien paikalla on 4, joten se pyöristyy alaspäin noin lukuun 21; luvussa 9.9 kymmenesosien paikalla on 9, joten se pyöristyy ylöspäin noin lukuun 10; siksi 21 × 10 on sopivin. | Arvosteluohje: Piste annetaan valinnasta 21 × 10.","mc","Desimaalilukujen kertolaskun arviointi",null],[1,"Askarteluhuoneessa oli alun perin 5 rullaa nauhaa, joista jokainen oli 4.83 m pitkä. Kun nauhaa on käytetty 13.45 m, kuinka monta m nauhaa on jäljellä?","10.7 m",["1.7 m","17.7 m","24.15 m"],"4.83 × 5 - 13.45 = 24.15 - 13.45 = 10.7 m. | Arvosteluohje: Piste annetaan valinnasta 10.7 m.","mc","Desimaalien kerto- ja vähennyslaskun sovellus",null],[2,"Kuivattujen merenelävien kauppa pakkaa suikaloitua mustekalaa 0.6 kg:n pusseihin. Suikaloitu mustekala maksaa $32.4 per kg. Äiti ostaa 7 pussia suikaloitua mustekalaa. Kuinka paljon hänen on maksettava yhteensä? (Pyöristä vastaus lähimpään kymmenesosaan)","$136.1",[],"Maksettava summa yhteensä: 32.4 × 0.6 × 7 = 19.44 × 7 = 136.08 (dollaria) ≈ 136.1 (dollaria)\nVastaus: Hänen on maksettava yhteensä noin $136.1. | Arvosteluohje: Oikea vaakalauseke; lopullinen vastaus on pyöristettävä lähimpään kymmenesosaan ($136.1).","word","Ketjutettu desimaalien kertolasku kokonaishinnalle ja pyöristys lähimpään kymmenesosaan",null],[1,"1.25 × 9 = ?","11.25",[],"125 × 9 = 1125, kahden desimaalin asettaminen antaa 11.25 (tai 1.25 × 8 + 1.25 = 10 + 1.25 = 11.25). | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","2-desimaalisen luvun kertominen 1-numeroisella kokonaisluvulla",null]],"MATH-P5-06-DECSHIFT":[[1,"Millä seuraavista lausekkeista on sama arvo kuin lausekkeella \"0.54 × 5.3\"?","5.4 × 0.53",["5.4 × 5.3","54 × 5.3","54 × 0.0053"],"Lausekkeessa 0.54 × 5.3 on yhteensä 2 + 1 = 3 desimaalia; lausekkeessa 5.4 × 0.53 on myös 1 + 2 = 3 desimaalia samoilla merkitsevillä numeroilla, joten tulo ei muutu. | Arvosteluohje: Piste annetaan valinnasta 5.4 × 0.53.","mc","Tulon muuttumattomuus desimaalipilkkujen vastakkaisilla siirroilla",null]],"MATH-P5-05-DEC3":[[1,"Mikä seuraavista luvuista on pienin?","8.523",["8.53","9","8.8"],"Vertaa järjestyksessä ykkösiä, kymmenesosia ja sadasosia: 8.523 < 8.53 < 8.8 < 9. | Arvosteluohje: Piste annetaan valinnasta 8.523.","mc","Desimaalilukujen vertailu (enemmän desimaaleja ei tarkoita suurempaa)",null],[2,"Isoveljen paino on 59.5997 kg. Mikä on tulos, kun hänen painonsa pyöristetään lähimpään \"sadasosaan\"?","59.60 kg",["59 kg","59.59 kg","59.6 kg"],"Pyöristettäessä lähimpään sadasosaan tuhannesosien numero 9 pyöristää ylöspäin; 9 + 1 = 10 sadasosien paikalla siirtää 1 kymmenesosien paikalle tehden siitä 6, ja \"0 sadasosien paikalla on säilytettävä\" tarkkuuden osoittamiseksi, eli kirjoitetaan 59.60 kg! | Arvosteluohje: Vaihtoehdon 59.6 kg valitseminen on klassinen HK-koulujen ansa (älä koskaan pudota pyöristetyn paikan loppunollaa 0)!","mc","Pyöristäminen lähimpään sadasosaan: ehdoton sääntö säilyttää loppunolla 0!",null],[2,"Luvussa \"42.573\" numeron \"5\" ja numeron \"3\" edustamien arvojen erotus on ______.","0.497",[],"\"5\" kymmenesosien paikalla tarkoittaa lukua 0.5, ja \"3\" tuhannesosien paikalla tarkoittaa lukua 0.003; erotus = 0.500 - 0.003 = 0.497. | Arvosteluohje: Piste annetaan oikeasta vastauksesta; oppilaat laskevat usein väärin 0.5 - 0.3 = 0.2 tai 5 - 3 = 2.","fill","Kahden paikka-arvon erotus desimaaliluvussa (nollien lisääminen vähennyslaskua varten)",null],[2,"Ämpärin tilavuus on 2.3 L, ja siinä on jo 1.25 L vettä. 1.8 L:n pullosta kaadetaan vettä ämpäriin, kunnes ämpäri on täysin täysi. Kuinka monta L vettä pulloon jää?","0.75 L",[],"Ämpärin täyttämiseen tarvittava vesi: 2.3 - 1.25 = 1.05 (L)\nPulloon jäävä vesi: 1.8 - (2.3 - 1.25) = 1.8 - 1.05 = 0.75 (L)\nVastaus: Pulloon jää 0.75 L vettä. | Arvosteluohje: Käytä sulkuja 1.8 - (2.3 - 1.25) tai esitä kaksi vaihetta selkeästi.","word","Pulloon jäävän veden määrän laskeminen osittain täytetyn ämpärin täyttämisen jälkeen",null],[3,"Isosisko käyttää numerokortteja \"6, 8, 4, 2\" ja desimaalipilkkua muodostaakseen \"suurimman 2-desimaalisen luvun\", kun taas pikkuveli käyttää samoja neljää korttia muodostaakseen \"pienimmän 2-desimaalisen luvun\". Heidän kahden lukunsa erotus on ______.","61.56",[],"Suurin 2-desimaalinen luku on 86.42 ja pienin 2-desimaalinen luku on 24.86; erotus = 86.42 - 24.86 = 61.56. | Arvosteluohje: Tarkista huolellisesti lainaaminen sekä sadasosien että kymmenesosien paikalla desimaalien vähennyslaskussa.","fill","Neljästä kortista muodostettujen suurimman ja pienimmän 2-desimaalisen luvun erotus",null],[1,"50 - 1.49 = ?","48.51",[],"50.00 - 1.49 = 48.51. | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","2-desimaalisen luvun vähentäminen kokonaisluvusta lainaamalla",null]],"MATH-P5-10-PARAAREA":[[2,"Laske suunnikkaan pinta-ala. Sen pinta-ala on ______ cm².","126",[],"Suunnikkaan pinta-ala = kanta × vastaava korkeus = 14 × 9 = 126 cm² (vinosivu 11 cm ei ole korkeus; se on häiriötieto!). | Arvosteluohje: Kertominen vinosivulla 14 × 11 = 154 saa 0 pistettä.","fill","Suunnikkaan pinta-ala, jossa vinosivu on ylimääräinen häiriötieto",{"kind":"parallelogram_area","baseCm":14,"heightCm":9,"slantCm":11}],[1,"Suunnikkaan pinta-ala on 702 m², korkeus 26 m ja vinosivu 30 m. Sen vastaavan kannan pituus on ______ m.","27",[],"Kanta = Pinta-ala ÷ Korkeus = 702 ÷ 26 = 27 m (vinosivu 30 m on häiriötieto). | Arvosteluohje: Pisteitä vähennetään puuttuvasta tai väärästä yksiköstä.","fill","Suunnikkaan kannan laskeminen pinta-alan ja korkeuden perusteella (vinosivu häiriötietona)",{"kind":"parallelogram_find_base","areaM2":702,"heightM":26,"slantM":30}],[1,"Suunnikkaan kanta on 20 cm, vinosivu 25 cm ja pinta-ala 440 cm². Mikä on sen korkeus yksikössä cm?","22 cm",["20 cm","25 cm","44 cm"],"Korkeus = Pinta-ala ÷ Kanta = 440 ÷ 20 = 22 cm. | Arvosteluohje: Piste annetaan valinnasta 22 cm.","mc","Suunnikkaan korkeuden laskeminen pinta-alan ja kannan perusteella",{"kind":"parallelogram_find_h","areaCm2":440,"baseCm":20,"slantCm":25}],[2,"Suunnikkaan kahden vierekkäisen sivun pituudet ovat 15 cm ja 10 cm. Kun tiedetään, että 15 cm:n sivua vastaava korkeus on 8 cm, niin 10 cm:n sivua vastaava korkeus on ______ cm.","12",[],"Laske ensin suunnikkaan pinta-ala = 15 × 8 = 120 cm²; jaa sitten sama pinta-ala toisella kannalla 10 cm: vastaava korkeus = 120 ÷ 10 = 12 cm. | Arvosteluohje: Piste annetaan oikeasta vastauksesta; klassinen SSPA-tehtävä kahden kannan ja korkeuden muuntamisesta!","fill","Suunnikkaan vastaava kanta ja korkeus: saman pinta-alan käyttäminen toisen korkeuden löytämiseen",null],[3,"Suorakulmion muotoisen nurmikon poikki, jonka pituus on 25 m ja leveys 16 m, rakennetaan vino suunnikkaan muotoinen 3 m leveä sorapolku (joka kulkee yläreunasta alareunaan, kanta 3 m ja kohtisuora korkeus 16 m). Jäljelle jäävän nurmikon kokonaispinta-ala on ______ m².","352",[],"Polun pinta-ala = 3 × 16 = 48 m²; siirtämällä vasen ja oikea nurmikkopala yhteen muodostuu suorakulmio, jonka pituus on (25 - 3) = 22 m ja leveys 16 m, joten pinta-ala = 22 × 16 = 352 m². | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Vaativa pinta-ala: suunnikaspolun poistaminen suorakulmiosta (sama kanta ja korkeus)",null]],"MATH-P5-11-TRIAREA":[[1,"Kolmion kanta on 16 cm ja vastaava korkeus 11 cm. Sen pinta-ala on ______ cm².","88",[],"Kolmion pinta-ala = kanta × korkeus ÷ 2 = 16 × 11 ÷ 2 = 88 cm². | Arvosteluohje: Jos unohtaa jakaa 2:lla ja kirjoittaa 176, saa 0 pistettä.","fill","Kolmion pinta-ala: 2:lla jakamisen unohtaminen",{"kind":"triangle_area_basic","baseCm":16,"heightCm":11}],[2,"Katso tarkkaan tylppäkulmaista kolmiota. Tämän kolmion pinta-ala on ______ cm².","300",[],"Tylppäkulmaisen kolmion kannaksi lasketaan vain yhtenäinen sivu 25 cm (älä koskaan lisää katkoviivalla piirrettyä jatketta 20 cm!). Pinta-ala = 25 × 24 ÷ 2 = 300 cm². | Arvosteluohje: Kannan ottaminen lukuna 25 + 20 = 45 cm (jolloin saadaan 540 cm²) saa 0 pistettä! Superklassinen HK SSPA -ansa.","fill","Tylppäkulmaisen kolmion ulkoinen korkeus: älä laske mukaan katkoviivalla olevaa kannan jatketta!",{"kind":"obtuse_triangle_ext_height","baseCm":25,"extCm":20,"heightCm":24}],[1,"Suorakulmaisen kolmion kolmen sivun pituudet ovat 6 cm, 8 cm ja 10 cm. Sen pinta-ala on ______ cm².","24",[],"Suoran kulman viereiset kaksi lyhyempää sivua (6 cm ja 8 cm) ovat kohtisuorassa ja toimivat kantana ja korkeutena; hypotenuusaa 10 cm ei käytetä. Pinta-ala = 6 × 8 ÷ 2 = 24 cm². | Arvosteluohje: Hypotenuusan 10 cm käyttäminen saa 0 pistettä.","fill","Suorakulmainen kolmio: kaksi kohtisuoraa sivua ovat kanta ja korkeus (hypotenuusa häiriötietona)",null],[1,"Kolmion pinta-ala on 108 cm² ja kanta 18 cm. Sen korkeus on ______ cm.","12",[],"Korkeus = Pinta-ala × 2 ÷ Kanta = 108 × 2 ÷ 18 = 12 cm. | Arvosteluohje: Yleisin virhe on unohtaa kertoa 2:lla (lasketaan 108 ÷ 18 = 6 cm), 0 pistettä!","fill","Kolmion korkeuden laskeminen pinta-alan ja kannan avulla (täytyy kertoa ensin 2:lla)",null],[1,"Kaksi kolmiota sijaitsee yhdensuuntaisten suorien parin välissä. Molempien kannat ovat samalla yhdensuuntaisella suoralla ja yhtä pitkiä (12 cm), ja kahden yhdensuuntaisen suoran välinen etäisyys on 7 cm. Kahden kolmion pinta-alojen erotus on ______ cm².","0",[],"Yhdensuuntaiset suorat ovat kaikkialla yhtä kaukana toisistaan, joten molemmilla kolmioilla on sama kanta (12 cm) ja yhtä suuri korkeus (7 cm), kummankin pinta-ala on 42 cm²; erotus on 0 cm². | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Periaate, että yhtä suuren kannan ja korkeuden omaavilla kolmioilla on sama pinta-ala",null]],"MATH-P5-12-TRAPAREA":[[1,"Puolisuunnikkaan yläkanta on 12 m, alakanta 18 m ja korkeus 10 m. Tämän puolisuunnikkaan pinta-ala on ______ m².","150",[],"Puolisuunnikkaan pinta-ala = (12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 m². | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Puolisuunnikkaan pinta-alakaava: (yläkanta + alakanta) × korkeus ÷ 2",{"kind":"trapezium_area","topM":12,"bottomM":18,"heightM":10}],[1,"Oikealla oleva kuvio muodostuu yhdistämällä ylempi ja alempi puolisuunnikas yhteisen 10 cm:n sivun kautta: ylemmän puolisuunnikkaan yläkanta on 15 cm, alakanta 10 cm ja korkeus 6 cm; alemman puolisuunnikkaan yläkanta on 10 cm, alakanta 20 cm ja korkeus 8 cm. Koko kuvion pinta-ala on ______ cm².","195",[],"Ylempi puolisuunnikas = (15 + 10) × 6 ÷ 2 = 75 cm²; alempi puolisuunnikas = (10 + 20) × 8 ÷ 2 = 120 cm²; kokonaispinta-ala = 75 + 120 = 195 cm². | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Kahden päällekkäisen puolisuunnikkaan yhdistelmäkuvion pinta-ala",{"kind":"double_trapezium_area","top1":15,"mid":10,"h1":6,"bot2":20,"h2":8}],[2,"Oikealla oleva kuvio on muodostettu asettamalla kaksi samanlaista neliötä vierekkäin. Koko kuvion piiri on 48 cm. Mikä on \"yhden\" neliön pinta-ala yksikössä cm²?","64 cm²",["36 cm²","128 cm²","144 cm²"],"Kahdessa vierekkäin olevassa neliössä on 6 ulkosivua (ei 8!); jokainen sivu = 48 ÷ 6 = 8 cm; yhden neliön pinta-ala = 8 × 8 = 64 cm². | Arvosteluohje: Piste annetaan valinnasta 64 cm²; jakaminen 8:lla antaa sivun 6 cm ja johtaa väärään valintaan 36 cm².","mc","Kaksi samanlaista neliötä vierekkäin: piirissä on 6 sivua (ei 8!) pinta-alan päättelyyn",{"kind":"two_squares_perim","totalPerimCm":48}],[2,"Oikealla oleva kuvio on puolisuunnikas, jonka yläkanta on 14 cm ja alakanta 38 cm. Varjostetun kolmion, jonka kanta on 38 cm ja huippu yläkannalla, pinta-ala on 380 cm².\n(a) Tämän puolisuunnikkaan korkeus on ______ cm;\n(b) Koko puolisuunnikkaan pinta-ala on ______ cm².","(a) 20; (b) 520",[],"(a) Kolmiolla ja puolisuunnikkaalla on \"sama korkeus\": korkeus = 380 × 2 ÷ 38 = 20 cm;\n(b) Puolisuunnikkaan pinta-ala = (14 + 38) × 20 ÷ 2 = 52 × 10 = 520 cm². | Arvosteluohje: 1 piste per aukko; erittäin yleinen HK SSPA -geometriatehtävä!","fill","Puolisuunnikkaan korkeuden ja kokonaispinta-alan päättely sisään piirretyn varjostetun kolmion pinta-alasta",{"kind":"trapezium_shaded_tri_height","topCm":14,"bottomCm":38,"triAreaCm2":380}],[1,"Suorakulmion muotoisesta pahvista, jonka pituus on 16 cm ja leveys 10 cm, leikataan alareunasta kolmion muotoinen lovi, jonka kanta on 16 cm ja korkeus 6 cm. Jäljelle jäävän varjostetun osan pinta-ala on ______ cm².","112",[],"Suorakulmion pinta-ala = 16 × 10 = 160 cm²; kolmion muotoinen lovi = 16 × 6 ÷ 2 = 48 cm²; jäljelle jäävä pinta-ala = 160 - 48 = 112 cm². | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Täydennys-/vähennysmenetelmä varjostetun yhdistelmäkuvion pinta-alalle",{"kind":"rect_minus_tri","rectL":16,"rectW":10,"triBase":16,"triH":6}],[1,"Puolisuunnikkaan pinta-ala on 120 cm², korkeus 10 cm ja yläkanta 9 cm. Sen alakanta on ______ cm pitkä.","15",[],"Yläkanta + alakanta = Pinta-ala × 2 ÷ Korkeus = 120 × 2 ÷ 10 = 24 cm; alakanta = 24 - 9 = 15 cm. | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Puolisuunnikkaan alakannan laskeminen pinta-alan, korkeuden ja yläkannan perusteella",null],[2,"Ruutupaperille on piirretty nuolikuvio (joka koostuu 8 cm pitkästä ja 4 cm leveästä suorakulmaisesta varresta, johon on liitetty kolmion muotoinen kärki, jonka kanta on 8 cm ja korkeus 5 cm). Koko nuolikuvion pinta-ala on ______ cm².","52",[],"Varren pinta-ala = 8 × 4 = 32 cm²; nuolenkärjen pinta-ala = 8 × 5 ÷ 2 = 20 cm²; kokonaispinta-ala = 32 + 20 = 52 cm². | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Nuoliyhdistelmäkuvion jakaminen suorakulmioksi ja kolmioksi",{"kind":"arrow_polygon_area","rectL":8,"rectW":4,"triBase":8,"triH":5}],[3,"Maanviljelijä käyttää 46 m verkkoaitaa suoraa kivimuuria vasten aidatakseen suorakulmaisen puolisuunnikkaan muotoisen kasvimaan (vinosivu on kivimuuria vasten, kun taas verkkoaita muodostaa yläkannan, alakannan ja kohtisuoran korkeuden 14 m). Tämän kasvimaan pinta-ala on ______ m².","224",[],"Yläkanta + alakanta = 46 - 14 = 32 m (molempien kantojen yksittäisiä pituuksia ei tarvitse tietää!); puolisuunnikkaan pinta-ala = 32 × 14 ÷ 2 = 224 m². | Arvosteluohje: Sijoita \"yläkanta + alakanta = 32\" suoraan kokonaisuutena.","fill","Seinää vasten aidattu puolisuunnikas (aidan kokonaispituus miinus korkeus antaa kantojen summan)",null],[1,"Oikealla olevassa kuviossa piste O on ympyrän keskipiste, OE on 8 cm:n säde ja jana CF kulkee keskipisteen O kautta molempien päätepisteiden ollessa kehällä. Janan CF pituus on ______ cm.","16",[],"Jana CF kulkee keskipisteen kautta ja sen molemmat päätepisteet ovat kehällä, joten se on halkaisija; halkaisija = säde × 2 = 8 × 2 = 16 cm. | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Halkaisija on 2 kertaa säde",{"kind":"circle_parts","center":"O","radiusCm":8,"diameterSeg":"CF","radiusSeg":"OE"}],[1,"Mikä seuraavista ympyrän ominaisuuksia koskevista väitteistä on \"virheellinen\"?","Kehän kahta pistettä yhdistävä jana voi olla pidempi kuin halkaisija",["Halkaisija on pisin jana ympyrässä","Ympyrään voidaan piirtää äärettömän monta halkaisijaa","Kahden säteen pituuksien summa on yhtä suuri kuin yksi halkaisija"],"Mikään ympyrän kehän kahta pistettä yhdistävä jana (jänne) ei voi olla pidempi kuin halkaisija, joten tämä väite on virheellinen. | Arvosteluohje: Piste annetaan virheellisen väitteen valinnasta.","mc","Sen tunnistaminen, että halkaisija on pisin jana ympyrässä",null],[1,"Kaksi samanlaista toisiaan sivuavaa ympyrää mahtuu tiiviisti vierekkäin suorakulmion ABCD sisään. Suorakulmion leveys BC on 12 cm. Suorakulmion pituus AB on ______ cm, ja kummankin ympyrän säde on ______ cm.","24, 6",[],"Suorakulmion leveys on yhtä suuri kuin ympyrän halkaisija (12 cm), joten säde = 12 ÷ 2 = 6 cm; pituus on kahden halkaisijan pituinen = 12 × 2 = 24 cm. | Arvosteluohje: 1 piste per aukko.","fill","Kaksi samanlaista ympyrää piirrettynä vierekkäin suorakulmion sisään (pituus = 2 × leveys)",{"kind":"rect_two_circles","rectWidthBC":12}],[1,"Puolisuunnikkaan muotoisesta pahvista, jonka yläkanta on 30 cm, alakanta 60 cm ja korkeus 30 cm, leikataan \"suurin\" mahdollinen ympyrä. Mikä on tämän ympyrän halkaisija yksikössä cm?","30 cm",["15 cm","45 cm","60 cm"],"Ympyrän halkaisija ei voi ylittää puolisuunnikkaan korkeutta (30 cm), ja yläkanta on riittävän leveä sille, joten suurin halkaisija on 30 cm. | Arvosteluohje: Piste annetaan valinnasta 30 cm.","mc","Puolisuunnikkaasta tai suorakulmiosta leikattua suurinta ympyrää rajoittaa lyhyin korkeus/leveys",{"kind":"trapezium_max_circle","topCm":30,"bottomCm":60,"heightCm":30}],[2,"Oikealla olevan neliön sisään mahtuu tiiviisti 4 samanlaista ympyrää (2 riviä × 2 saraketta), joista jokaisen säde on 5 cm. Mikä on tämän neliön pinta-ala yksikössä cm²?","400 cm²",["100 cm²","200 cm²","80 cm²"],"Kunkin ympyrän halkaisija = 5 × 2 = 10 cm; kullakin sivulla on 2 ympyrää, joten neliön sivu = 10 × 2 = 20 cm; pinta-ala = 20 × 20 = 400 cm². | Arvosteluohje: Piste annetaan valinnasta 400 cm²; on hyvin helppoa unohtaa kertoa 2:lla ja sekoittaa halkaisija säteeseen valiten väärin 100 cm².","mc","4 samanlaista ympyrää neliön sisällä (sivun pituus = 4 sädettä!)",{"kind":"square_four_circles","radiusCm":5}],[2,"Ympyrä, jonka säde on 4 cm, on piirretty tiiviisti vinon neliön ABCD sisään (kehä sivuaa kaikkia neljää sivua). Neliön ABCD pinta-ala on ______ cm².","64",[],"Oli neliö vinossa tai ei, sen sivun pituus on yhtä suuri kuin ympyrän halkaisija = 4 × 2 = 8 cm; pinta-ala = 8 × 8 = 64 cm². | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Ympyrän ympärille piirretyn neliön (vaikka vinossakin) sivu on yhtä suuri kuin halkaisija",{"kind":"circle_inscribed_square_outer","radiusCm":4}],[2,"Kolme ympyrää (suuri, keskikokoinen ja pieni) sivuavat toisiaan ulkopuolisesti, ja niiden säteet ovat 15 cm, 10 cm ja 5 cm. X, Y ja Z ovat näiden kolmen ympyrän keskipisteet, jotka yhdistetään kolmioksi XYZ. Mikä on kolmion XYZ piiri yksikössä cm?","60 cm",[],"Kolmen sivun pituudet ovat (15 + 10), (10 + 5) ja (15 + 5), joten kukin säde lasketaan kahdesti:\nPiiri: (15 + 10 + 5) × 2 = 30 × 2 = 60 (cm)\nVastaus: Kolmion XYZ piiri on 60 cm. | Arvosteluohje: Vaakalauseke, yksikkö ja vastauslause vaaditaan; 2:lla kertomisen unohtaminen (30 cm) vähentää pisteitä.","word","Kolmen toisiaan sivuavan ympyrän keskipistekolmion piiri = 2(r1 + r2 + r3)",{"kind":"three_tangent_circles_triangle","r1":15,"r2":10,"r3":5}],[2,"Siu Ching haluaa piirtää harpilla piirustuspaperille ympyrän, jonka halkaisija on 9 cm. Harpin kärkien väliin on avattava ______ cm:n etäisyys.","4.5 (tai 4 1/2)",[],"Harpin kahden haaran välinen etäisyys on yhtä suuri kuin ympyrän säde: 9 ÷ 2 = 4.5 cm. | Arvosteluohje: Vastauksesta 9 cm (halkaisijan ja säteen sekoittaminen) saa 0 pistettä.","fill","Harpin avaus on yhtä suuri kuin \"säde\", ei halkaisija",null],[3,"Oikealla olevassa kuviossa on 4 samanlaista ympyrää rivissä siten, että kunkin viereisen ympyrän kehä kulkee täsmälleen naapuriympyrän keskipisteen kautta. Kun tiedetään, että kokonaispituus AB vasemmanpuoleisimmasta pisteestä A oikeanpuoleisimpaan pisteeseen B on 80 cm, mikä on kunkin ympyrän säde yksikössä cm?","16 cm",["10 cm","20 cm","12 cm"],"4 ympyrässä on 3 keskipisteiden välistä etäisyyttä (kukin 1r) sekä vasemmanpuoleisimman ympyrän vasen säde (1r) ja oikeanpuoleisimman ympyrän oikea säde (1r), joten AB = 3r + 2r = 5r! Siispä r = 80 ÷ 5 = 16 cm. | Arvosteluohje: Piste annetaan valinnasta 16 cm; monet oppilaat olettavat väärin 4 halkaisijaa (8r) tai 4 sädettä (4r)!","mc","Vaativa SSPA-tehtävä: 4 toistensa keskipisteiden kautta kulkevan päällekkäisen ympyrän kokonaispituus on 5r!",{"kind":"four_overlapping_circles_line","count":4,"totalLenCm":80}],[3,"Neliön sisään on piirretty suuri ympyrä (keskipiste M); suuren ympyrän sisään on piirretty keskikokoinen ympyrä (keskipiste N), joka kulkee pisteen M kautta; keskikokoisen ympyrän sisään on piirretty pieni ympyrä (keskipiste O), joka kulkee pisteen N kautta. Kun tiedetään, että pienen ympyrän säde on 3 cm, neliön piiri on ______ cm.","96",[],"Pienen ympyrän säde 3 cm -> halkaisija 6 cm = keskikokoisen ympyrän säde; keskikokoisen ympyrän halkaisija 12 cm = suuren ympyrän säde; suuren ympyrän halkaisija 24 cm = neliön sivu! Neliön piiri = 24 × 4 = 96 cm. | Arvosteluohje: Vaiheittainen kaksinkertaistaminen (3 -> 6 -> 12 -> 24 -> ×4 = 96), klassinen SSPA-haaste!","fill","Kolme sisäkkäistä ympyrää kaksinkertaistuu vaiheittain (pienen halkaisija = keskikokoisen säde, keskikokoisen halkaisija = suuren säde)",{"kind":"nested_3_circles_in_square","smallRadiusCm":3}],[1,"Kahden täsmälleen samanmuotoisen ja samankokoisen \"puolisuunnikkaan\" yhdistäminen muodostaa aina ______.","suunnikkaan",["neliön","suorakulmion","neljäkkään"],"Kääntämällä toista puolisuunnikasta 180° ja liittämällä sen vinosivua pitkin saadaan kaksi yhdensuuntaista vaakasuoraa sivua, joista kumpikin on yhtä suuri kuin (yläkanta + alakanta), mikä muodostaa aina suunnikkaan (näin puolisuunnikkaan pinta-alakaava johdetaan). | Arvosteluohje: Piste annetaan valinnasta suunnikkaan.","mc","Kaksi samanlaista puolisuunnikasta voidaan aina yhdistää suunnikkaaksi",null]],"MATH-P5-16-PRISMPYR":[[1,"Pallon keskipiste on O, ja pisteet A, B, C, D ja E ovat kaikki pallon pinnalla. Minkä pisteparin välinen etäisyys ei \"välttämättä\" ole sama kuin muiden?","D ja E",["A ja O","B ja O","C ja O"],"Etäisyys keskipisteestä O mihin tahansa pallon pinnan pisteeseen on yhtä suuri kuin säde (OA = OB = OC); kahden pinnalla olevan pisteen D ja E välinen etäisyys riippuu kuitenkin niiden sijainnista eikä välttämättä ole yhtä suuri kuin säde. | Arvosteluohje: Piste annetaan valinnasta D ja E.","mc","Etäisyydet pallon keskipisteestä pinnan pisteisiin ovat yhtä suuret (mutta eivät välttämättä kahden pinnan pisteen välillä)",{"kind":"sphere_points","center":"O","surfacePoints":["A","B","C","D","E"]}],[1,"Pallo leikataan vaakasuunnassa kolmeksi ympyrän muotoiseksi poikkileikkaukseksi X, Y ja Z siten, että vain poikkileikkaus Y kulkee keskipisteen O kautta. (a) Millä poikkileikkauksella on suurin pinta-ala? Poikkileikkaus ______; (b) Kaikki poikkileikkaukset ovat muodoltaan ______.","(a) Y; (b) ympyröitä (tai pyöreitä)",[],"Jokainen pallon poikkileikkaus on ympyrä, ja keskipisteen kautta kulkevalla poikkileikkauksella on suurin säde ja siten suurin pinta-ala. | Arvosteluohje: 1 piste per aukko.","fill","Pallon keskipisteen kautta kulkevalla poikkileikkauksella on suurin pinta-ala",{"kind":"sphere_cross_sections","sections":["X (lähellä yläosaa)","Y (keskipisteen kautta)","Z (lähellä alaosaa)"]}],[1,"Kuutiossa on yhteensä ______ kärkeä, ______ tahkoa ja ______ särmää. (Kaikkien on oltava oikein pisteiden saamiseksi)","8, 6, 12",[],"Kuutiossa (erityisessä nelikulmaisessa särmiössä) on 8 kärkeä, 6 neliön muotoista tahkoa ja 12 yhtä pitkää särmää. | Arvosteluohje: Kaikkien vastausten on oltava oikein pisteiden saamiseksi.","fill","Kuution perusominaisuudet (kärjet, tahkot, särmät; kaikki tai ei mitään)",null],[1,"Kuusikulmaisessa särmiössä on yhteensä ______ särmää, ______ tahkoa ja ______ kärkeä.","18, 8, 12",[],"n-kulmaisessa särmiössä: särmiä = 3n = 18, tahkoja = n + 2 = 8, kärkiä = 2n = 12. | Arvosteluohje: 1 piste per aukko.","fill","Kuusikulmaisen särmiön kaavat särmille, tahkoille ja kärjille (3n, n+2, 2n)",null],[1,"Kolmiulotteisessa kappaleessa on 12 särmää ja 7 kärkeä. Tämän kolmiulotteisen kappaleen nimi on ______.","kuusikulmainen pyramidi",[],"Tarkista kaavat: nelikulmaisessa särmiössä on 12 särmää mutta 8 kärkeä; kuusikulmaisessa pyramidissa on 2 × 6 = 12 särmää ja 6 + 1 = 7 kärkeä, joten se on kuusikulmainen pyramidi! | Arvosteluohje: Vastauksesta suorakulmainen särmiö / kuutio (12 särmää mutta 8 kärkeä) saa 0 pistettä.","fill","Pyramidin tunnistaminen 12 särmän ja 7 kärjen perusteella",null],[1,"Kun pystysuora lieriö leikataan kerran \"pohjansa suuntaisesti\", minkä tasokuvion muotoinen syntyvä poikkileikkaus on?","Ympyrä",["Suorakulmio","Neliö","Kolmio"],"Lieriön leikkaaminen pohjansa suuntaisesti tuottaa poikkileikkauksen, joka on muodoltaan ja kooltaan samanlainen kuin sen pohja, eli ympyrä. | Arvosteluohje: Piste annetaan valinnasta Ympyrä.","mc","Lieriön vaakasuora poikkileikkaus (pohjan suuntainen)",null],[1,"Kun kartio leikataan vaakasuunnassa pohjansa suuntaisesti, mikä seuraavista kuvaa parhaiten syntyvää poikkileikkausta verrattuna alkuperäiseen pohjaan?","Myös ympyrä, mutta pinta-alaltaan pienempi",["Myös ympyrä, jolla on sama pinta-ala","Kolmio","Soikio"],"Kartio kapenee kohti huippuaan, joten pohjan suuntainen poikkileikkaus on samanmuotoinen kuin pohja (ympyrä), mutta pinta-alaltaan pienempi lähempänä huippua. | Arvosteluohje: Piste annetaan valinnasta \"Myös ympyrä, mutta pinta-alaltaan pienempi\".","mc","Kartion vaakasuora poikkileikkaus on samanmuotoinen kuin pohja, mutta pinta-alaltaan pienempi",null],[1,"Askartelulaatikossa on 5 suorakulmiota ja 2 viisikulmiota, jotka ovat täsmälleen kaikki kolmiulotteisen kappaleen tahkot. Tämä kolmiulotteinen kappale on ______.","viisikulmainen särmiö",[],"2 viisikulmiota kahtena pohjana + 5 suorakulmiota vaippatahkoina = viisikulmainen särmiö. | Arvosteluohje: On ilmoitettava selvästi \"viisikulmainen särmiö\".","fill","Kolmiulotteisen kappaleen tunnistaminen 7 tahkopalasta (5 suorakulmiota + 2 viisikulmiota)",null],[1,"Piirtämällä suorakulmioon vain \"yhden suoran viivan\" ja leikkaamalla sitä pitkin, mitä seuraavista kuviopareista on \"mahdotonta\" saada?","Kaksi ympyrää",["Kaksi kolmiota","Kaksi suorakulmiota","Yksi kolmio ja yksi puolisuunnikas"],"Monikulmion leikkaaminen suoraa viivaa pitkin tuottaa vain suorareunaisia monikulmioita eikä koskaan voi tuottaa kaarevia ympyröitä; kaksi kolmiota (lävistäjää pitkin), kaksi suorakulmiota (sivun suuntaisesti) sekä kolmio ja puolisuunnikas (kärjestä vastakkaiselle sivulle) ovat kaikki mahdollisia. | Arvosteluohje: Piste annetaan valinnasta Kaksi ympyrää.","mc","Monikulmion jakaminen yhdellä suoralla leikkauksella",null],[2,"Pöydällä on 10 samanlaista muovitikkua (särminä) ja 6 muovihelmeä (kärkinä). Näitä tarvikkeita käyttäen (kaikkia ei tarvitse käyttää), mitkä seuraavista kolmiulotteisista ristikkorakenteista voidaan rakentaa?\nI. Kuusikulmainen pyramidi  II. Neliöpohjainen pyramidi  III. Kolmikulmainen särmiö","Vain II ja III",["Vain I","Vain II","I, II ja III"],"Tarkista tarpeet: I. Kuusikulmainen pyramidi tarvitsee 12 tikkua ja 7 helmeä (ei riitä!); II. Neliöpohjainen pyramidi tarvitsee 8 tikkua ja 5 helmeä (riittää); III. Kolmikulmainen särmiö tarvitsee 9 tikkua ja 6 helmeä (riittää). Siis vain II ja III. | Arvosteluohje: Listaa aina kunkin vaihtoehdon vaatimat särmät ja kärjet vertailua varten!","mc","Muovitikkujen (särmien) ja helmien (kärkien) riittävyys kolmiulotteisiin rakenteisiin (I/II/III)",null],[2,"Säännölliselle neliöpohjaiselle pyramidille: (a) pohjan suuntaisesti leikkaamalla saatu poikkileikkaus on ______; (b) pystysuoraan huipun kautta kohtisuorassa pohjaan nähden leikkaamalla saatu poikkileikkaus on ______.","(a) neliö (tai nelikulmio); (b) kolmio",[],"Neliöpohjaisen pyramidin pohja on neliö, joten pohjan suuntainen leikkaus tuottaa pienemmän neliön; pystysuora leikkaus huipun kautta antaa tasakylkisen kolmion. | Arvosteluohje: 1 piste per aukko.","fill","Neliöpohjaisen pyramidin erilaiset poikkileikkaukset: pohjan suuntainen vs pystysuora huipun kautta",null]],"MATH-P5-15-CUBENET":[[1,"Mikä seuraavista 6 neliöstä koostuvista levityskuvista \"voidaan\" taittaa kuutioksi?","Kuvio A",["Kuvio B","Kuvio C","Kuvio D"],"1-4-1-malli voidaan taittaa kuutioksi; levityskuvat, joissa on 2×2-lohko, päällekkäisiä tahkoja samalla puolella tai 5 neliötä rivissä, eivät voi muodostaa suljettua kuutiota. | Arvosteluohje: Piste annetaan valinnasta Kuvio A.","mc","Kelvollinen kuution levityskuva (1-4-1 kelvollinen; 2x2-lohko, saman puolen 4-2, viisi rivissä kelvottomia)",{"kind":"cube_nets_mc","options":[{"label":"A","pattern":"1-4-1","valid":true},{"label":"B","pattern":"2x2_block","valid":false},{"label":"C","pattern":"same_side_4_2","valid":false},{"label":"D","pattern":"five_in_row","valid":false}]}],[1,"Täydellisen \"lieriön\" levityskuvan tekemiseen mikä seuraavista tasokuvioiden joukoista tarvitaan?","1 suorakulmio ja 2 samanlaista ympyrää",["1 suorakulmio ja 1 ympyrä","1 sektori ja 1 ympyrä","2 suorakulmiota ja 2 ympyrää"],"Lieriön kaarevan pinnan avaaminen antaa 1 suorakulmion, ja ylä- ja alapohja ovat 2 samanlaista ympyrää. | Arvosteluohje: Piste annetaan valinnasta 1 suorakulmio ja 2 samanlaista ympyrää.","mc","Lieriön levityskuvan osat (1 suorakulmio + 2 samanlaista ympyrää)",null],[2,"Suorakulmaisen särmiön kehikon rakentamiseen, jonka pituus on 8 cm, leveys 5 cm ja korkeus 3 cm, kuinka paljon rautalankaa tarvitaan yhteensä?","64 cm",["16 cm","32 cm","120 cm"],"Suorakulmaisessa särmiössä on 4 särmää kutakin pituutta, leveyttä ja korkeutta kohti: kokonaispituus = (8 + 5 + 3) × 4 = 16 × 4 = 64 cm. | Arvosteluohje: Piste annetaan valinnasta 64 cm; 120 cm on häiriöarvo tilavuuden virheellisestä laskemisesta!","mc","Suorakulmaisen särmiön kehikon 12 särmän kokonaispituus (3 ryhmää 4 särmästä)",null],[2,"Päältä avoimessa suorakulmaisen särmiön muotoisessa pahvilaatikossa (pituus 10 cm, leveys 6 cm, korkeus 4 cm) on yhteensä ______ tahkoa; sen tekemiseen tarvitaan 1 pohja kooltaan 10×6, 2 sivutahkoa kooltaan 10×4 ja ______ sivutahkoa kooltaan 6×4.","5, 2",[],"Päältä avoimessa suorakulmaisessa särmiössä ei ole ylätahkoa, joten tahkoja on yhteensä 5: 1 pohja (10×6) + 2 etu-/taka-tahkoa (10×4) + 2 vasen-/oikea-tahkoa (6×4). | Arvosteluohje: 1 piste per aukko.","fill","Vastakkaisten tahkojen mittojen yhdistäminen päältä avoimen suorakulmaisen särmiön levityskuvassa",null],[3,"Kun kuution \"1-4-1\"-levityskuva (ylin neliö A; keskirivissä vasemmalta oikealle B, C, D, E; alin neliö F) taitetaan kuutioksi:\n(a) Tahkoa \"A\" vastapäätä oleva tahko on tahko ______;\n(b) Tahkoa \"B\" vastapäätä oleva tahko on tahko ______;\n(c) Tahkoa \"C\" vastapäätä oleva tahko on tahko ______.","(a) F; (b) D; (c) E",[],"1-4-1-levityskuvassa yhden neliön päässä samalla rivillä olevat tahkot ovat vastakkaisia (B vastapäätä D:tä, C vastapäätä E:tä), ja ylä- ja alaläppä A ja F ovat vastakkain. | Arvosteluohje: Kaikkien vastausten on oltava oikein pisteiden saamiseksi.","fill","Vastakkaisten tahkojen löytäminen kuution levityskuvasta (ohita yksi neliö vastakkaisen tahkon löytämiseksi)",{"kind":"cube_net_opposite_face","pattern":"1-4-1","labels":{"top":"A","row":["B","C","D","E"],"bottom":"F"}}]],"MATH-P5-08-ALGEXPR":[[1,"Mikä seuraavista algebrallisista lausekkeista on lausekkeen \"y + y + y\" sievennetty muoto?","3y",["y + 3","y/3","3 - y"],"Kolmen samanlaisen y:n yhteenlasku on 3 × y; algebrassa kertomerkki jätetään pois ja kirjoitetaan 3y. | Arvosteluohje: Piste annetaan valinnasta 3y.","mc","Algebrallisen lausekkeen sieventäminen: y + y + y = 3y (ei y + 3)",null],[1,"Vastaa algebrallisilla lausekkeilla: (a) Jääkaapissa oli 12 pulloa virvoitusjuomaa. Isä ja äiti joivat yhteensä F pulloa. Virvoitusjuomaa on jäljellä ______ pulloa; (b) Ming Mingin säästölipas on tyhjä. Hän laittaa sinne joka päivä $m. 5 päivän kuluttua hänellä on yhteensä $______.","(a) 12 - F; (b) 5m",[],"(a) Alkuperäinen määrä miinus juotu = 12 - F; (b) $m per päivä × 5 päivää = 5m. | Arvosteluohje: 1 piste per aukko; vastaus F - 12 kohtaan (a) saa 0 pistettä; jätä kertomerkki pois ja kirjoita 5m kohtaan (b).","fill","Arkisen vähennys- ja kertolaskun esittäminen algebrallisilla lausekkeilla",null],[1,"Mikä seuraavista algebrallisista lausekkeista kuvaa lausetta \"6 jaettuna y:llä, ja siitä vähennetään 2\"?","6/y - 2",["6/(y - 2)","(y - 2)/6","y/6 - 2"],"\"6 jaettuna y:llä\" kirjoitetaan 6/y, ja \"siitä vähennetään 2\" vähentää 2 murtoluvun ulkopuolelta antaen 6/y - 2; 6/(y - 2) tarkoittaa 6 jaettuna lausekkeella (y - 2). | Arvosteluohje: Piste annetaan valinnasta 6/y - 2.","mc","Ensin jako ja sitten vähennys vs ensin vähennys ja sitten jako (jakoviivan ryhmittävä vaikutus)",null],[1,"Laske lausekkeen \"m / 5\" arvo muuttujan m arvon mukaan: (a) Kun m = 45, m / 5 = ______; (b) Kun m = 70, m / 5 = ______.","(a) 9; (b) 14",[],"45 ÷ 5 = 9; 70 ÷ 5 = 14. | Arvosteluohje: 1 piste per aukko.","fill","Sijoittaminen algebralliseen lausekkeeseen",null],[2,"Mitkä seuraavista ovat \"yhtälöitä\"? (Kirjoita kaikki vastauksia edustavat kirjaimet; kaikkien on oltava oikein pisteiden saamiseksi)\nA. 4W < 10   B. 12 ÷ 4 = 3   C. 6B = 2   D. 7 ≠ y/6   E. 5/k - 9   F. 8 = (Q - 3)/2","C, F",[],"Yhtälössä on oltava sekä tuntematon että yhtäsuuruusmerkki \"=\". A ja D ovat epäyhtälöitä; B:ssä ei ole tuntematonta; E:ssä ei ole yhtäsuuruusmerkkiä (se on vain algebrallinen lauseke); vain C ja F ovat yhtälöitä! | Arvosteluohje: Kaikkien on oltava oikein; oppilaat jättävät usein F:n huomaamatta, koska tuntematon on oikealla puolella.","fill","Yhtälön määritelmä: siinä on oltava sekä tuntematon että yhtäsuuruusmerkki (kaikki tai ei mitään)",null],[1,"Tasakylkisen puolisuunnikkaan yläkanta on 8 cm, alakanta 12 cm ja kumpikin vino kylki on B cm pitkä. Ilmaise sen piiri algebrallisena lausekkeena sievennetyssä muodossa: ______ cm.","20 + 2B (tai 2B + 20)",[],"Piiri = 8 + 12 + B + B = 20 + 2B cm. | Arvosteluohje: Pisteitä vähennetään / 0 pistettä, jos ei ole sievennetty (8 + 12 + B + B) tai jos toinen kylki puuttuu (20 + B).","fill","Algebrallinen lauseke tasakylkisen puolisuunnikkaan piirille (kaksi kylkeä = 2B)",{"kind":"isosceles_trapezium_alg","topCm":8,"bottomCm":12,"legExpr":"B"}],[2,"Suunnikkaan kanta on 9 m, korkeus Y m ja vinosivu 6 m. Ilmaise sen pinta-ala algebrallisena lausekkeena: ______ m².","9Y",[],"Suunnikkaan pinta-ala = kanta × korkeus = 9 × Y = 9Y m² (vinosivu 6 m on tarpeeton tieto). | Arvosteluohje: Vastauksesta 6Y tai 54 saa 0 pistettä.","fill","Algebrallinen lauseke suunnikkaan pinta-alalle vinosivun ollessa häiriötieto",{"kind":"parallelogram_alg_area","baseM":9,"heightExpr":"Y","slantM":6}],[2,"Opettaja jakaa purkillisen, jossa on K onnentähteä, tasan Tsz Chingin ja hänen 3 luokkakaverinsa kesken. Ilmaise kunkin henkilön saamien onnentähtien määrä algebrallisena lausekkeena: ______.","K / 4",[],"Tsz Ching sekä 3 luokkakaveria tekevät yhteensä 1 + 3 = 4 henkilöä, joten kukin henkilö saa K / 4 onnentähteä. | Arvosteluohje: Vastauksesta K / 3 (Tsz Chingin unohtaminen laskuista) saa 0 pistettä!","fill","Piilotettu henkilömäärä algebrallisessa lausekkeessa: päähenkilö plus 3 luokkakaveria (jaa 4:llä, älä 3:lla!)",null],[3,"Tämän päivän UV-indeksi on P, mikä on täsmälleen 2 kertaa eilisen UV-indeksi; huomisen ennustettu UV-indeksi on 3 enemmän kuin eilisen. Ilmaise huomisen ennustettu UV-indeksi algebrallisena lausekkeena: ______.","P / 2 + 3",[],"Tänään on 2 kertaa eilinen, joten eilisen UV-indeksi oli P / 2; huomenna on 3 enemmän kuin eilen, mikä antaa P / 2 + 3. | Arvosteluohje: Yleinen käänteisen monikerran virhe on kirjoittaa 2P + 3 (0 pistettä).","fill","Monikerran kääntäminen eilisen määrän ilmaisemiseksi algebrallisesti (P ÷ 2, ei 2P)",null],[1,"Jokaisessa lyijykynärasiassa on Y lyijykynää. Neiti Lee ostaa 8 rasiaa ja antaa 5 lyijykynää oppilailleen. Neiti Leellä on nyt ______ lyijykynää.","8Y - 5",[],"8 rasiassa on yhteensä 8Y lyijykynää; kun 5 lyijykynää on annettu pois, jäljelle jää 8Y - 5 lyijykynää. | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Kaksivaiheinen algebrallinen lauseke: 8 rasian (Y lyijykynää) ostaminen ja 5:n pois antaminen",null]],"MATH-P5-09-EQUATION1":[[1,"Ratkaise seuraavat yhtälöt: (a) 4w = 72, w = ______; (b) y / 12 = 24, y = ______.","(a) 18; (b) 288",[],"(a) w = 72 ÷ 4 = 18; (b) y = 24 × 12 = 288. | Arvosteluohje: Yleinen virhe kohdassa (b): lasketaan 24 ÷ 12 = 2 (0 pistettä).","fill","Yksivaiheisten kerto- ja jakoyhtälöiden ratkaiseminen",null],[1,"Ratkaise yhtälö: y / 24 = 1 / 4, y = ______.","6",[],"Kerro molemmat puolet luvulla 24: y = (1/4) × 24 = 6. | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Murtoluvun sisältävän yksivaiheisen yhtälön ratkaiseminen",null],[1,"Ratkaise seuraavat yhtälöt: (a) 4H - 22 = 22, H = ______; (b) 2w - 60 = 34, w = ______.","(a) 11; (b) 47",[],"(a) 4H = 22 + 22 = 44, H = 11; (b) 2w = 34 + 60 = 94, w = 47. | Arvosteluohje: 1 piste per aukko; yleinen virhe kohdassa (a): nähdään kaksi lukua 22 ja supistetaan ne virheellisesti 0:ksi!","fill","Kaksivaiheisten yhtälöiden ratkaiseminen: siirrä vakiotermi ensin ja jaa sitten kertoimella",null],[1,"Isoveljellä on k tarraa. Pikkusiskolla on 5 enemmän kuin 2 kertaa isoveljen tarrojen määrä. Kun tiedetään, että pikkusiskolla on 31 tarraa, millä seuraavista yhtälöistä voidaan selvittää isoveljen tarrojen määrä?","2k + 5 = 31",["2k - 5 = 31","k/2 - 5 = 31","k/2 + 5 = 31"],"5 enemmän kuin 2 kertaa isoveljen tarrat on 2k + 5, mikä on yhtä suuri kuin pikkusiskon 31 tarraa, joten yhtälö on 2k + 5 = 31. | Arvosteluohje: Piste annetaan valinnasta 2k + 5 = 31.","mc","Oikean yhtälön valitseminen sanallisen kuvauksen perusteella",null],[1,"Herra Wong ostaa 2 samanlaista kansiota ja kuulakärkikynärasian, joka maksaa $30, maksaen yhteensä $100. Kuinka paljon yksi kansio maksaa? (Ratkaise yhtälön avulla)","$35",[],"Olkoon $y yhden kansion hinta.\n2y + 30 = 100\n2y = 70\ny = 35\nVastaus: Yksi kansio maksaa $35. | Arvosteluohje: HK-arvostelun ehdoton sääntö: täytyy määritellä tuntematon ja muodostaa yhtälö; pelkän aritmetiikan (100 - 30) ÷ 2 käyttäminen saa 0 pistettä koko tehtävästä!","word","Ratkaistava yhtälön avulla (määrittele tuntematon, muodosta yhtälö, ratkaise, vastauslause)",null],[2,"Äiti ostaa rasiallisen karkkeja ja jakaa ne tasan kahteen lasipurkkiin. Kun isosisko laittaa kumpaankin lasipurkkiin 10 karkkia lisää, kummassakin purkissa on 38 karkkia. Kuinka monta karkkia rasiassa oli alun perin? (Ratkaise yhtälön avulla)","56 karkkia",[],"Olkoon x karkkien alkuperäinen määrä rasiassa.\nx / 2 + 10 = 38\nx / 2 = 28\nx = 56\nVastaus: Rasiassa oli alun perin 56 karkkia. | Arvosteluohje: Ratkaistava yhtälön avulla; vähennä ensin 10 ennen kuin kerrot 2:lla (kertomisen ensin 2:lla kertomatta lukua 10 muotoon x + 10 = 76 saa 0 pistettä).","word","Kaksivaiheinen jakoyhtälön sanallinen tehtävä (x/2 + 10 = 38)",null],[3,"Suorakulmion pituus on y cm, leveys 7 cm ja piiri 38 cm. Muodosta yhtälö suorakulmion pituuden löytämiseksi: y = ______ cm.","12",[],"Yhtälö: 2(y + 7) = 38 -> y + 7 = 19 -> y = 12 (cm). | Arvosteluohje: Piste annetaan kelvollisesta yhtälöstä ja oikeasta ratkaisusta y = 12.","fill","Kaksivaiheinen sulkuja sisältävä yhtälö (2(y + 7) = 38) yhdistettynä suorakulmion piiriin",null],[1,"Ratkaise yhtälö: 5m + 18 = 63, m = ______.","9",[],"5m = 63 - 18 = 45; m = 45 ÷ 5 = 9. | Arvosteluohje: Piste annetaan oikeasta vastauksesta.","fill","Kaksivaiheisen yhteenlaskuyhtälön ratkaiseminen",null]],"MATH-P5-18-COMPBAR":[[1,"Katso tarkkaan rinnakkaista yhdistelmäpylväsdiagrammia \"Jälkiruokakaupan makeiden keittojen myynti (tammi–huhti)\" (Punapapukeitto vs Vihreäpapukeitto, kulhoina): Tammi (120, 100), Helmi (90, 140), Maalis (160, 200), Huhti (150, 110).\n(a) Maaliskuussa myytyjen vihreäpapukeittokulhojen määrä on 2 kertaa suurempi kuin kuussa ______;\n(b) Kuukaudet, joina myytiin vähemmän vihreäpapukeittoa kuin punapapukeittoa, ovat ______ ja ______ (kaikkien on oltava oikein pisteiden saamiseksi);\n(c) Tammikuusta huhtikuuhun myytiin yhteensä ______ kulhoa punapapukeittoa.","(a) tammikuu (tai Tammi); (b) tammikuu, huhtikuu (tai Tammi, Huhti); (c) 520",[],"(a) 200 kulhoa vihreäpapukeittoa maaliskuussa on 2 kertaa 100 kulhoa tammikuussa; (b) Tammikuu (100 < 120) ja huhtikuu (110 < 150); (c) 120 + 90 + 160 + 150 = 520 kulhoa. | Arvosteluohje: Kaikkien vastausten kohdassa (b) on oltava oikein pisteiden saamiseksi.","fill","Kahden sarjan vertaileminen rinnakkaisessa yhdistelmäpylväsdiagrammissa",{"kind":"compound_bar_chart","style":"side_by_side","title":"Jälkiruokakaupan makeiden keittojen myynti (tammi–huhti)","series":["Punapapukeitto","Vihreäpapukeitto"],"items":[{"label":"Tammi","v1":120,"v2":100},{"label":"Helmi","v1":90,"v2":140},{"label":"Maalis","v1":160,"v2":200},{"label":"Huhti","v1":150,"v2":110}]}],[1,"Katso tarkkaan pinottua yhdistelmäpylväsdiagrammia \"Vuotuinen älypuhelintuotanto (10 000 kpl)\" (1. vuosipuolisko, 2. vuosipuolisko): 2021 (40, 35), 2022 (50, 0), 2023 (45, 55), 2024 (60, 60).\n(a) Vuoden ______ 2. vuosipuoliskolla yritys ei tuottanut lainkaan älypuhelimia;\n(b) Vuoden 2023 1. vuosipuoliskon tuotanto on ______ kyseisen vuoden kokonaistuotannosta (supistetussa muodossa).","(a) 2022; (b) 9/20",[],"(a) Vuoden 2022 2. vuosipuoliskon tuotanto on 0; (b) Kokonaistuotanto vuonna 2023 = 45 + 55 = 100 (kymmentätuhatta kappaletta), joten 1. vuosipuolisko = 45/100 = 9/20. | Arvosteluohje: Pisteitä vähennetään, jos kohtaa (b) ei ole supistettu (45/100).","fill","Kokonaismäärien ja nollatuotantovuoden lukeminen pinotusta yhdistelmäpylväsdiagrammista",{"kind":"compound_bar_chart","style":"stacked","title":"Vuotuinen älypuhelintuotanto (10 000 kpl)","series":["1. vuosipuolisko","2. vuosipuolisko"],"items":[{"label":"2021","v1":40,"v2":35},{"label":"2022","v1":50,"v2":0},{"label":"2023","v1":45,"v2":55},{"label":"2024","v1":60,"v2":60}]}],[1,"Rinnakkaisen yhdistelmäpylväsdiagrammin \"Koulun tilojen käyttö viime kuussa (käyntiä)\" mukaan: Kirjasto (Pojat 60, Tytöt 90), Tietokoneluokka (Pojat 80, Tytöt 70), Musiikkiluokka (Pojat 40, Tytöt 50), Sali (Pojat 75, Tytöt 45).\n(a) Missä kahdessa tilassa oli sama \"kokonaiskäyntimäärä\"? (Kaikkien on oltava oikein pisteiden saamiseksi) ______ ja ______;\n(b) Tytöt tekivät ______ käyntiä enemmän Kirjastoon kuin Musiikkiluokkaan.","(a) Kirjasto, Tietokoneluokka; (b) 40",[],"(a) Kirjasto: 60 + 90 = 150, Tietokoneluokka: 80 + 70 = 150, jotka ovat yhtä suuret; (b) 90 - 50 = 40 käyntiä. | Arvosteluohje: Kaikkien vastausten kohdassa (a) on oltava oikein pisteiden saamiseksi.","fill","Poikien ja tyttöjen yhdistäminen yhdistelmäpylväsdiagrammissa saman kokonaismäärän tilojen löytämiseksi",{"kind":"compound_bar_chart","style":"side_by_side","title":"Koulun tilojen käyttö viime kuussa (käyntiä)","series":["Pojat","Tytöt"],"items":[{"label":"Kirjasto","v1":60,"v2":90},{"label":"Tietokoneluokka","v1":80,"v2":70},{"label":"Musiikkiluokka","v1":40,"v2":50},{"label":"Sali","v1":75,"v2":45}]}],[1,"Kiinalainen ravintola myi viime kuussa dim sum -annoksia: Pieni 8588 lautasta, Keskikokoinen 2262 lautasta, Suuri 4896 lautasta, Erikois 6933 lautasta. \"Pyöristä ensin kaikki tiedot lähimpään tuhanteen\" ja piirrä sitten kuvadiagrammi, jossa 1 ● vastaa 1000 lautasta. Kuinka monta ●-merkkiä tulee piirtää Pienelle ja Suurelle dim sumille yhteensä? ______","14",[],"Pieni: 8588 -> 9000 (9 ●); Suuri: 4896 -> 5000 (5 ●); yhteensä 9 + 5 = 14 ●. | Arvosteluohje: Pyöristä ensin kukin luokka ennen symbolien laskemista (älä laske ensin yhteen ja pyöristä vasta sitten).","fill","Tietojen pyöristäminen lähimpään tuhanteen kuvadiagrammia varten, jossa 1 symboli vastaa 1000:ta",null],[1,"Myymäläapulainen työskenteli maanantaina 8 1/5 tuntia, tiistaina 7 tuntia ja keskiviikkona 9 1/10 tuntia. Mikä oli hänen keskimääräinen päivittäinen työaikansa näiden kolmen päivän aikana? (Anna vastaus supistetussa muodossa)","8 1/10 tuntia",[],"Keskiarvo päivää kohti: (8 1/5 + 7 + 9 1/10) ÷ 3 = 24 3/10 ÷ 3 = (243/10) × (1/3) = 81/10 = 8 1/10 (tuntia)\nVastaus: Hänen keskimääräinen työaikansa oli 8 1/10 tuntia päivässä. | Arvosteluohje: Täydellinen lauseke, supistettu muoto ja vastauslause vaaditaan.","word","Sekalukujen keskiarvo (3 päivän kokonaistyötunnit jaettuna 3:lla)",null],[2,"Lokakuussa jäätelökaupan toimipiste A myi 4 jäätelömakua: Vanilja 240 annosta, Suklaa 310 annosta, Mansikka 190 annosta ja Mango 260 annosta; toimipiste B myi yhteensä 920 annosta samoja 4 makua.\n(a) Toimipiste A myi keskimäärin ______ annosta makua kohti;\n(b) Kahden toimipisteen kokonaismyynnin erotus lokakuussa oli ______ annosta.","(a) 250; (b) 80",[],"(a) Toimipiste A yhteensä = 240 + 310 + 190 + 260 = 1000 annosta, keskiarvo makua kohti = 1000 ÷ 4 = 250 annosta; (b) 1000 - 920 = 80 annosta. | Arvosteluohje: 1 piste per aukko.","fill","Toimipiste A:n makukohtaisen keskimyynnin ja kokonaismyynnin erotuksen laskeminen",null],[2,"Siu Mein loppukokeen pisteet neljässä aineessa (täydet pisteet 100 per aine): Kiina 82, Englanti 74, Matematiikka 91, Yleisopinnot 78. Jos 75–84 pistettä on arvosana B:\n(a) Siu Mei sai arvosanan B ______ aineessa;\n(b) Kaikissa neljässä aineessa Siu Mei menetti yhteensä ______ pistettä.","(a) 2; (b) 75",[],"(a) Pisteet välillä 75–84 ovat Kiina (82) ja Yleisopinnot (78), 2 ainetta (Englanti 74 on alle 75); (b) Täydet pisteet 4 aineesta = 400, saadut pisteet yhteensä = 82 + 74 + 91 + 78 = 325, menetetyt pisteet yhteensä = 400 - 325 = 75. | Arvosteluohje: 1 piste per aukko.","fill","Arvosanarajan (75–84) tulkitseminen ja menetettyjen pisteiden kokonaismäärän laskeminen koetuloksista",null],[3,"Viime viikolla kaksi leipomon toimipistettä myi juustokakkuja ($45 kappale) ja mangokakkuja ($38 kappale): Centralin toimipiste myi 60 juustokakkua ja 50 mangokakkua; Causeway Bayn toimipiste myi 48 juustokakkua ja 65 mangokakkua. Näiden kahden kakun myyntitulot erosivat kahden toimipisteen välillä yhteensä $______.","30",[],"Centralin toimipiste = 60 × 45 + 50 × 38 = 2700 + 1900 = $4600; Causeway Bayn toimipiste = 48 × 45 + 65 × 38 = 2160 + 2470 = $4630; erotus = 4630 - 4600 = $30. | Arvosteluohje: Laske kumpikin painotettu summa tarkasti ennen vähentämistä.","fill","Myyntitietojen ja yksikköhintojen yhdistäminen kahden toimipisteen tuloeron laskemiseksi",null]],"MATH-P5-17-BEARING":[[2,"Siu Mei seisoo kasvot kohti kaakkoa. Kun hän kääntyy vasemmalle suoran kulman verran, mihin suuntaan hänen \"selkänsä\" nyt osoittaa?","Lounas",["Kaakko","Koillinen","Luode"],"Kun hän katsoo kaakkoon ja kääntyy vasemmalle 90° (vastapäivään), hän katsoo koilliseen; kun hän katsoo koilliseen, hänen \"selkänsä\" osoittaa lounaaseen! | Arvosteluohje: Piste annetaan valinnasta Lounas; sanan \"selkänsä\" huomaamatta jättäminen johtaa väärään valintaan Koillinen.","mc","8 pää- ja väli-ilmansuunnan kertaus: kääntyminen suoran kulman verran ja selän suunnan kysyminen",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P5"][tid] = B["P5"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P5"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "fi") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
