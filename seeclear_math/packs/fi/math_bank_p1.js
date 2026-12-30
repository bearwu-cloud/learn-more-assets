(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['fi']=r.LM_MATH_BANKS_BY_LANG['fi']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 1 Math Bank (15 Topics x 20 Templates = 300 Parameterized HK Exam Templates) */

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
      var vals = [tens, ones], lbls = ['Kymmenet', 'Ykköset'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'vahaliitu') + '</text>' +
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
        '<text x="14" y="14" font-size="10" font-weight="800" fill="#0284C7">← Vasen</text>' +
        '<text x="270" y="14" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">Oikea →</text>' +
        cells +
      '</svg>';
    },

    // 9. 精簡月曆表（3 星期顯示 1–14 日，清晰易讀）
    miniCal: function (title, startDow) {
      var dows = ['Su', 'Ma', 'Ti', 'Ke', 'To', 'Pe', 'La'];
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 01. MATH-P1-01-NUM20：1 至 20 的認識（順倒數與單雙數，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-01-NUM20'] = [
    function () { // T01 看十格盒點數（11–19，附 SVG）
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Katso oheista kymmenruudukkoa. Kuinka monta pistettä siinä on yhteensä?',
        n + ' pistettä', [(n + 1) + ' pistettä', (n - 1) + ' pistettä', (n - 10) + ' pistettä'],
        'Vasemmassa ruudukossa on täydet 10 pistettä, oikeassa ruudukossa on ' + (n - 10) + ' pistettä, yhteensä ' + n + ' pistettä.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T02 順數填漏空（1–20）
      var start = H.ri(8, 16);
      return H.mkQ(1, 'Täydennä lukujono eteenpäin: ' + start + ', ' + (start + 1) + ', □, ' + (start + 3) + ', mikä luku tulee ruutuun □?',
        String(start + 2), [String(start + 1), String(start + 3), String(start + 4)],
        'Lasketaan eteenpäin lisäämällä aina 1: ' + (start + 1) + ' , jonka jälkeen tulee ' + (start + 2) + '。', { mode: 'fill' });
    },
    function () { // T03 倒數填漏空
      var start = H.ri(12, 20);
      return H.mkQ(1, 'Täydennä lukujono taaksepäin: ' + start + ', ' + (start - 1) + ', ' + (start - 2) + ', □. Mikä luku tulee ruutuun □?',
        String(start - 3), [String(start - 1), String(start - 4), String(start + 1)],
        'Lasketaan taaksepäin vähentämällä aina 1, jolloin saadaan ' + (start - 3) + '。', { mode: 'fill' });
    },
    function () { // T04 辨認單數（附十格盒概念）
      var odd = H.pick([7, 9, 11, 13, 15, 17, 19]);
      return H.mkQ(1, 'Mikä seuraavista luvuista on pariton luku?',
        String(odd), [String(odd + 1), String(odd - 1), String(odd === 19 ? 14 : odd + 3)],
        'Pariton luku on luku, josta pareittain jaettaessa jää 1 yli (ykkösten paikalla on 1, 3, 5, 7 tai 9), joten ' + odd + ' on pariton luku.', { mode: 'mc' });
    },
    function () { // T05 辨認雙數
      var even = H.pick([6, 8, 10, 12, 14, 16, 18, 20]);
      return H.mkQ(1, 'Mikä seuraavista luvuista on parillinen luku?',
        String(even), [String(even - 1), String(even === 20 ? 17 : even + 1), String(even === 6 ? 9 : even - 3)],
        'Parillinen luku on luku, joka jakautuu tasan pareiksi eikä mitään jää yli (ykkösten paikalla on 0, 2, 4, 6 tai 8), joten ' + even + ' on parillinen luku.', { mode: 'mc' });
    },
    function () { // T06 兩個兩個順數（雙數跳數）
      var start = H.pick([4, 6, 8, 10, 12]);
      return H.mkQ(1, 'Lasketaan eteenpäin kahden välein: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. Mikä luku tulee ruutuun □?',
        String(start + 6), [String(start + 5), String(start + 8), String(start + 7)],
        'Lisätään aina 2: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T07 兩個兩個順數（單數跳數）
      var start = H.pick([3, 5, 7, 9, 11]);
      return H.mkQ(1, 'Täydennä parittomien lukujen lukujono: ' + start + ', ' + (start + 2) + ', ' + (start + 4) + ', □. Mikä luku tulee ruutuun □?',
        String(start + 6), [String(start + 5), String(start + 7), String(start + 8)],
        'Peräkkäisiin parittomiin lukuihin lisätään aina 2: ' + (start + 4) + ' + 2 = ' + (start + 6) + '。', { mode: 'fill' });
    },
    function () { // T08 比較兩數大小（20 以內）
      var a = H.ri(11, 16), b = a + H.ri(2, 4);
      return H.mkQ(1, 'Mikä neljästä luvusta ” ' + a + ', ' + b + ', 9, ' + (a - 2) + '” on SUURIN?',
        String(b), [String(a), '9', String(a - 2)],
        'Luettelemalla eteenpäin myöhempi luku on aina suurempi, joten ' + b + ' on suurin.', { mode: 'mc' });
    },
    function () { // T09 找相鄰的「前面一個數」和「後面一個數」
      var n = H.ri(11, 19);
      return H.mkQ(1, 'Mitkä kaksi naapurilukua ovat heti luvun ” ' + n + '” edellä ja jäljessä?',
        (n - 1) + ' ja ' + (n + 1), [(n - 2) + ' ja ' + (n + 2), n + ' ja ' + (n + 1), (n - 1) + ' ja ' + (n + 2)],
        'Edeltävä luku on ' + n + ' − 1 = ' + (n - 1) + ', ja seuraava luku on ' + n + ' + 1 = ' + (n + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 1 個十和幾個一組成 11–19
      var u = H.ri(2, 9);
      return H.mkQ(1, 'Kuinka paljon on 1 kymmenen ja ' + u + ' ykköstä yhteensä?',
        String(10 + u), [String(u * 10 + 1), String(1 + u), String(20 - u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T11 20 裏面有幾個十
      return H.mkQ(1, 'Kuinka monesta kymmenestä luku ”20” koostuu?',
        '2 kymmentä', ['20 kymmentä', '1 kymmenen', '10 kymmentä'],
        '10 + 10 = 20, joten luku 20 koostuu 2 kymmenestä.', { mode: 'mc' });
    },
    function () { // T12 中國數字讀寫 11–19
      var pack = H.pick([['14', 'neljätoista', 'neljäkymmentä', 'yksikymmentäneljä', 'yksitoista'], ['17', 'seitsemäntoista', 'seitsemänkymmentä', 'yksi seitsemän', 'yksitoista'], ['19', 'yhdeksäntoista', 'yhdeksänkymmentä', 'yksi yhdeksän', 'kaksitoista']]);
      return H.mkQ(1, 'Kirjoita luku ” ' + pack[0] + '” sanoin:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' luetaan ” ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數一數介乎 A 與 B 之間有幾個單數／雙數
      return H.mkQ(2, 'Kuinka monta parillista lukua on lukujen 1 ja 10 välillä (1 ja 10 mukaan lukien)?',
        '5 lukua', ['4 lukua', '6 lukua', '10 lukua'],
        'Parilliset luvut ovat 2, 4, 6, 8 ja 10, eli täsmälleen 5 lukua!',
        { mode: 'fill', trap: 'Lukuvälin viimeinen parillinen luku 10 jäi laskematta' });
    },
    function () { // T14 [陷阱] 「比 15 大、比 19 小」的單數是哪一個？
      return H.mkQ(2, 'Eräs luku on suurempi kuin 15 mutta pienempi kuin 19, ja se on pariton luku. Mikä tämä luku on?',
        '17', ['16', '18', '15'],
        'Lukujen 15 ja 19 välissä ovat luvut 16, 17 ja 18, joista vain 17 on pariton!',
        { mode: 'fill', trap: 'Parillisuuden/parittomuuden ja lukuvälin yhdistetty rajaus' });
    },
    function () { // T15 [陷阱] 區分「基數（共有幾個）」與「序數（第幾個）」！（附十格盒／排隊概念）
      return H.mkQ(2, '8 lasta jonottaa ostamaan jäätelöä. Leo on jonossa viidentenä (5.). Kuinka monta lasta on Leon edellä?',
        '4 lasta', ['5 lasta', '3 lasta', '8 lasta'],
        'Viides sija tarkoittaa, että edellä on 5 - 1 = 4 lasta (1., 2., 3. ja 4.)!',
        { mode: 'fill', trap: 'Sijalla N olevan henkilön edellä on N - 1 henkilöä' });
    },
    function () { // T16 [陷阱] 排隊後面有幾人（共 12 人排第 5，後面有 12－5 ＝ 7 人！）
      var tot = H.ri(11, 15), pos = H.ri(4, 7), behind = tot - pos;
      return H.mkQ(2, tot + ' lasta on jonossa. Aino on edestä päin laskettuna sijalla ' + pos + ' . Kuinka monta lasta on Ainon takana?',
        behind + ' lasta', [(behind + 1) + ' lasta', (pos - 1) + ' lasta', pos + ' lasta'],
        'Vähennetään Aino ja hänen edellään olevat ' + pos + ' lasta: ' + tot + ' − ' + pos + ' = ' + behind + ' lasta!',
        { mode: 'fill', trap: 'Takana olevien määrä = kokonaismäärä miinus sijaluku' });
    },
    function () { // T17 [陷阱] 兩個兩個倒數（如 18、16、14、□）
      var start = H.pick([16, 18, 20]);
      return H.mkQ(2, 'Laske takaperin kahden välein: ' + start + ', ' + (start - 2) + ', ' + (start - 4) + ', □. Mikä luku tulee ruutuun □?',
        String(start - 6), [String(start - 5), String(start - 2 + 4), String(start - 8)],
        'Takaperin laskettaessa vähennetään aina 2: ' + (start - 4) + ' − 2 = ' + (start - 6) + ' (varo lisäämästä 2 etuperin laskemisen tapaan!).',
        { mode: 'fill', trap: 'Hyppylaskussa takaperin laskeminen sekoitettiin etuperin laskemiseen' });
    },
    function () { // T18 [陷阱] 排序：四個數由【大至小】排（全對才給分）
      return H.mkQ(2, 'Järjestä luvut ”13, 9, 20, 16” SUURIMMASTA PIENIMPÄÄN (pisteet saa vain täysin oikeasta järjestyksestä):',
        '20 ＞ 16 ＞ 13 ＞ 9', ['9 ＜ 13 ＜ 16 ＜ 20', '20 ＞ 13 ＞ 16 ＞ 9', '16 ＞ 20 ＞ 13 ＞ 9'],
        'Suurimmasta pienimpään: 20 > 16 > 13 > 9 (huomaa, että kysytään suurimmasta pienimpään!).',
        { mode: 'mc', trap: 'Suuruusjärjestyksen suunta (suurimmasta pienimpään) jäi huomaamatta' });
    },
    function () { // T19 [高階] 排隊求總人數（前面有 a 人、後面有 b 人，勿忘加主角自己 1 人！）
      var front = H.ri(4, 7), back = H.ri(5, 8), tot = front + back + 1;
      return H.mkQ(3, '(Pohdintatehtävä) Lapset jonottavat palkintoa. Onnin edellä on ' + front + ' oppilasta ja takana ' + back + ' oppilasta. Kuinka monta oppilasta jonossa on YHTEENSÄ? (Älä unohda laskea Onnia itseään mukaan!)',
        tot + ' lasta', [(front + back) + ' lasta', (front + back - 1) + ' lasta', (tot + 1) + ' lasta'],
        front + ' + ' + back + ' + 1 (Onni itse) = ' + tot + ' lasta!',
        { mode: 'word', trap: 'Jonon kokonaismäärästä unohtui laskea päähenkilö itse mukaan' });
    },
    function () { // T20 [高階] 從左數排第 a、從右數排第 b 求總人數（減去重複算的主角 1 次！）
      var L = H.ri(5, 8), R = H.ri(4, 7), tot = L + R - 1;
      return H.mkQ(3, '(Pohdintatehtävä) Oppilaat seisovat rivissä valokuvaa varten. Vasemmalta laskettuna Sofia on sijalla ' + L + ' ja oikealta laskettuna sijalla ' + R + ' . Kuinka monta oppilasta rivissä on yhteensä? (Varo, ettei Sofiaa lasketa kahdesti!)',
        tot + ' lasta', [(L + R) + ' lasta', (L + R + 1) + ' lasta', (tot - 1) + ' lasta'],
        L + ' + ' + R + ' − 1 = ' + tot + ' oppilasta (Sofia laskettiin kahdesti, joten vähennetään 1!).',
        { mode: 'word', trap: 'Vasemmalta ja oikealta laskettujen sijalukujen summasta on vähennettävä kahdesti laskettu henkilö' });
    }
  ];

  // =========================================================================
  // 02. MATH-P1-02-BONDS：數的組合與分解（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-02-BONDS'] = [
    function () { // T01 10 的分與合（湊十好朋友！）
      var a = H.ri(2, 8), b = 10 - a;
      return H.mkQ(1, 'Hajota luku 10 kahteen osaan: 10 voidaan jakaa osiin ' + a + ' ja □. Mikä luku on □?',
        String(b), [String(b + 1), String(b - 1), String(a)],
        a + ' ja ' + b + ' muodostavat yhdessä luvun 10.', { mode: 'fill' });
    },
    function () { // T02 10 以內合成（a 和 b 合成幾）
      var a = H.ri(3, 6), b = H.ri(2, 4), tot = a + b;
      return H.mkQ(1, a + ' ja ' + b + ' muodostavat yhdessä minkä luvun?',
        String(tot), [String(tot + 1), String(tot - 1), String(Math.abs(a - b) || 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T03 10 以內分解（tot 分成 a 和 □）
      var tot = H.ri(7, 9), a = H.ri(2, tot - 2), b = tot - a;
      return H.mkQ(1, tot + ' voidaan jakaa osiin ' + a + ' ja mikä luku?',
        String(b), [String(b + 1), String(b - 1), String(tot + a)],
        tot + ' − ' + a + ' = ' + b + '。', { mode: 'fill' });
    },
    function () { // T04 11 至 18 的分解
      var tot = H.ri(11, 17), a = H.ri(4, 9), b = tot - a;
      return H.mkQ(1, tot + ' voidaan jakaa osiin ' + a + ' ja mikä luku?',
        String(b), [String(b + 1), String(b - 1), String(b + 2)],
        a + ' + ' + b + ' = ' + tot + ', joten se jakautuu osiin ' + a + ' ja ' + b + '。', { mode: 'fill' });
    },
    function () { // T05 雙數拆成兩個相同的數（如 14 ＝ 7 和 7）
      var half = H.ri(4, 9), tot = half * 2;
      return H.mkQ(1, tot + ' voidaan jakaa tasan kahdeksi samaksi luvuksi: ' + tot + ' = □ + □. Mikä luku on □?',
        String(half), [String(half + 1), String(half - 1), String(tot - 2)],
        half + ' + ' + half + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T06 10 加上個位數的組合
      var u = H.ri(3, 8);
      return H.mkQ(1, '10 ja ' + u + ' muodostavat yhdessä minkä luvun?',
        String(10 + u), [String(10 - u), String(u * 10), String(11 + u)],
        '10 + ' + u + ' = ' + (10 + u) + '。', { mode: 'fill' });
    },
    function () { // T07 蘋果分裝兩個籃子
      var tot = H.ri(9, 14), a = H.ri(3, 6), b = tot - a;
      return H.mkQ(1, 'Pöydällä on ' + tot + ' omenaa jaettuna punaiseen ja keltaiseen koriin. Punaisessa korissa on ' + a + ' omenaa. Kuinka monta omenaa on keltaisessa korissa?',
        b + ' kpl', [(b + 1) + ' kpl', (b - 1) + ' kpl', (tot + a) + ' kpl'],
        tot + ' jakautuu osiin ' + a + ' ja ' + b + ', joten keltaisessa korissa on ' + b + ' omenaa.', { mode: 'fill' });
    },
    function () { // T08 辨認哪一組合成指定數
      var tot = H.pick([12, 13, 15, 16]), a = H.ri(5, 8), b = tot - a;
      return H.mkQ(1, 'Mikä seuraavista lukupareista on yhteensä tasan ' + tot + '"?',
        a + ' ja ' + b, [a + ' ja ' + (b + 1), (a - 1) + ' ja ' + b, (a + 1) + ' ja ' + (b + 1)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'mc' });
    },
    function () { // T09 看十格盒找還差多少粒才湊滿 10（附 SVG）
      var n = H.ri(3, 8), need = 10 - n;
      return H.mkQ(1, 'Katso kymmenruudukkoa. Siinä on jo ' + n + ' pistettä. Kuinka monta pistettä pitää vielä lisätä, jotta ruudukko on täynnä (10 pistettä)?',
        need + ' pistettä', [n + ' pistettä', (need + 1) + ' pistettä', (need - 1) + ' pistettä'],
        'Laske tyhjät ruudut (tai laske 10 - ' + n + ')= ' + need + ' pistettä.',
        { mode: 'fill', svg: H.SVG1.tenFrame(n) });
    },
    function () { // T10 18 拆成 9 和 9
      var a = H.ri(6, 9), b = H.ri(6, 9), tot = a + b;
      return H.mkQ(1, a + ' ja ' + b + ' ovat yhteensä kuinka paljon?',
        String(tot), [String(tot - 1), String(tot + 1), String(tot - 2)],
        a + ' + ' + b + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T11 連續拆兩份中的其中一份
      var tot = 15, a = H.ri(6, 9), b = tot - a;
      return H.mkQ(1, '15 karkkia jaetaan isoveljelle ja pikkusiskolle. Isoveli saa ' + a + ' karkkia. Kuinka monta karkkia pikkusisko saa?',
        b + ' pistettä', [(b + 1) + ' pistettä', (b - 1) + ' pistettä', (tot + a) + ' pistettä'],
        '15 jakautuu osiin ' + a + ' ja ' + b + ', joten pikkusisko saa ' + b + ' pistettä.', { mode: 'fill' });
    },
    function () { // T12 判斷哪一組不能合成 10
      return H.mkQ(1, 'Mikä seuraavista lukupareista EI muodosta lukua 10?',
        '4 ja 7', ['3 ja 7', '2 ja 8', '4 ja 6'],
        '4 + 7 = 11 ≠ 10, kun taas kolme muuta paria muodostavat luvun 10.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 把數分成 3 份（12 ＝ 3 ＋ 4 ＋ □）
      var tot = H.ri(12, 16), a = H.ri(3, 5), b = H.ri(3, 5), c = tot - a - b;
      return H.mkQ(2, 'Hajota luku ' + tot + ' kolmeen osaan: ' + a + ', ' + b + ' ja □. Mikä luku kuuluu ruutuun □?',
        String(c), [String(tot - a), String(a + b), String(c + 1)],
        'Laske ensin yhteen kaksi tunnettua osaa: ' + a + ' + ' + b + ' = ' + (a + b) + '; kolmas osa = ' + tot + ' − ' + (a + b) + ' = ' + c + '。',
        { mode: 'fill', trap: 'Kolmeen osaan hajotettaessa toinen osa unohtui vähentää' });
    },
    function () { // T14 [陷阱] 「5 分成兩份（每份至少 1）」共有幾種分法（計次序 vs 不計次序清楚說明）
      return H.mkQ(2, '6 karkkia jaetaan isoveljelle ja pikkuveljelle (molemmat saavat vähintään 1 karkin). Kuinka monta erilaista tapaa jakaa karkit on?',
        '5 tapaa (1 ja 5, 2 ja 4, 3 ja 3, 4 ja 2, 5 ja 1)', ['3 tapaa', '6 tapaa', '4 tapaa'],
        'Isoveli voi saada 1, 2, 3, 4 tai 5 karkkia, joten tapoja on yhteensä 5!',
        { mode: 'mc', trap: 'Kaikki järjestetyt jakotavat kahdelle henkilölle' });
    },
    function () { // T15 [陷阱] 單數能不能平均分成兩個相等的整數？
      var odd = H.pick([9, 11, 13, 15]);
      return H.mkQ(2, 'Voidaanko ' + odd + ' marmorikuulaa jakaa tasan kahdelle henkilölle (kuulia halkaisematta) niin, että molemmat saavat täsmälleen saman määrän?',
        'Ei voida, koska ' + odd + ' on pariton luku ja jakamisen jälkeen jää aina 1 kuula yli',
        ['Voidaan, molemmat saavat ' + Math.floor(odd / 2) + ' kuulaa eikä yhtään jää yli', 'Voidaan, koska kaikki yli 10 suuremmat luvut voidaan jakaa tasan', 'Voidaan, molemmat saavat 5 kuulaa'],
        'Vain parilliset luvut voidaan jakaa tasan kahdeksi samaksi kokonaisluvuksi; parittomasta luvusta jää aina 1 yli!',
        { mode: 'mc', trap: 'Paritonta lukua ei voi jakaa tasan kahdeksi kokonaisluvuksi' });
    },
    function () { // T16 [陷阱] 拆數橋接：從 16 倒扣求原來拆前的數
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(2, 'Eräs luku voidaan jakaa osiin ' + a + ' ja ' + b + '. Jos se jaetaankin osiin 10 ja □, mikä luku on □?',
        String(tot - 10), [String(tot), String(a), String(b)],
        'Tämä luku on alun perin ' + a + ' + ' + b + ' = ' + tot + ', ja osiin 10 ja ' + (tot - 10) + '!',
        { mode: 'fill', trap: 'Yhdistä ensin alkuperäinen luku ja hajota se sitten uudelleen' });
    },
    function () { // T17 [陷阱] 0 參與的組合（8 可以分成 8 和 0）
      var n = H.ri(6, 12);
      return H.mkQ(2, 'Laatikossa on ' + n + ' kynää, jotka kaikki laitetaan punaiseen ja siniseen pussiin. Jos punaisessa pussissa on ' + n + ' kynää, kuinka monta kynää on sinisessä pussissa?',
        '0 kynää', ['1 kynä', n + ' kynää', (n - 1) + ' kynää'],
        n + ' voidaan jakaa osiin ' + n + ' ja 0, joten sininen pussi on tyhjä (0 kynää).',
        { mode: 'fill', trap: 'Luvun hajottaminen, kun yksi osa on 0' });
    },
    function () { // T18 [陷阱] 兩盒蘋果一盒多 2 個（和差初步：10 拆成 6 和 4！）
      return H.mkQ(2, '10 karkkia jaetaan Leolle ja Ainolle niin, että Leo saa 2 karkkia enemmän kuin Aino. Kuinka monta karkkia kumpikin saa?',
        'Leo 6 karkkia, Aino 4 karkkia', ['Leo 7 karkkia, Aino 3 karkkia', 'Leo 5 karkkia, Aino 5 karkkia', 'Leo 8 karkkia, Aino 2 karkkia'],
        '6 + 4 = 10 ja 6 - 4 = 2, mikä täyttää ehdot täysin!',
        { mode: 'mc', trap: 'Ehdollinen hajotus (kahden luvun summa on 10 ja erotus 2)' });
    },
    function () { // T19 [高階] 12 拆成三個連續整數（3＋4＋5 ＝ 12！）
      var pack = H.pick([[9, '2, 3, 4', '1, 3, 5', '2, 2, 5', '3, 3, 3'], [12, '3, 4, 5', '2, 4, 6', '4, 4, 4', '2, 5, 5'], [15, '4, 5, 6', '3, 5, 7', '5, 5, 5', '3, 4, 8']]);
      return H.mkQ(3, '(Pohdintatehtävä) Aseta ” ' + pack[0] + '" jaetaan kolmen "peräkkäisen kokonaisluvun" (ero on 1) summaksi. Mitkä nämä kolme lukua ovat?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' ovat peräkkäisiä lukuja erolla 1, ja niiden summa on tasan ' + pack[0] + '!',
        { mode: 'mc', trap: 'Jakaminen kolmeksi peräkkäiseksi kokonaisluvuksi' });
    },
    function () { // T20 [高階] 雙重數字樹填數（A＋B＝13，B＋C＝11，知 B＝6 求 A＋C）
      var b = H.ri(4, 7), a = H.ri(4, 8), c = H.ri(3, 7);
      return H.mkQ(3, '(Pohdintatehtävä) Tiedetään, että ☆ + ● = ' + (a + b) + '，● + ▲ = ' + (b + c) + ', ja ● = ' + b + '. Kuinka paljon on ☆ + ▲?',
        String(a + c), [String(a), String(c), String(a + b + c)],
        '☆ = ' + (a + b) + ' − ' + b + ' = ' + a + '；▲ = ' + (b + c) + ' − ' + b + ' = ' + c + '；☆ + ▲ = ' + a + ' + ' + c + ' = ' + (a + c) + '!',
        { mode: 'word', trap: 'Kaksivaiheinen symbolien hajottaminen ja sijoitus' });
    }
  ];

  // =========================================================================
  // 03. MATH-P1-03-ADD20：18 以內的加減法（湊十法與破十法，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-03-ADD20'] = [
    function () { // T01 9 加幾（湊十法）
      var b = H.ri(3, 9), ans = 9 + b;
      return H.mkQ(1, 'Laske: 9 + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Kymmenylitys: jaa ' + b + ' lukuihin 1 ja ' + (b - 1) + '，9 + 1 = 10，10 + ' + (b - 1) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 8 加幾或 7 加幾（進位加）
      var a = H.pick([7, 8]), b = H.ri(5, 9), ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Kymmenylitys: ' + a + ' + ' + (10 - a) + ' = 10, ja lisää sitten ' + (b - (10 - a)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 十幾減 9（破十法）
      var a = H.ri(11, 18), ans = a - 9;
      return H.mkQ(1, 'Laske: ' + a + ' − 9 =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Kymmenalitus: jaa ' + a + ' lukuihin 10 ja ' + (a - 10) + '，10 − 9 = 1，1 + ' + (a - 10) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 十幾減 8 或減 7（破十法）
      var b = H.pick([7, 8]), a = H.ri(11, 16), ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(ans + 2)],
        'Kymmenalitus: 10 - ' + b + ' = ' + (10 - b) + ', ja lisää ykköset ' + (a - 10) + ' saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 十幾減 6 或減 5（退位減）
      var b = H.pick([5, 6]), a = H.ri(11, 14), ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a + b)],
        a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 不進位加法（如 12 ＋ 5）
      var a = H.ri(11, 15), b = H.ri(2, 18 - a), ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(a - b)],
        'Ykkösten yhteenlasku: ' + (a - 10) + ' + ' + b + ' = ' + (ans - 10) + ', lisää 10, saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 不退位減法（如 17 － 4）
      var a = H.ri(14, 18), b = H.ri(2, a - 11), ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 1), String(ans - 1), String(a - 10 - b)],
        'Vähennä ykköset, kymmenen 1 säilyy: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 連加（先湊 10 再加第三數）
      var a = H.ri(3, 8), c = 10 - a, b = H.ri(4, 8), ans = 10 + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 1), String(ans + 1), String(ans - 2)],
        'Laske ensin ' + a + ' + ' + c + ' = 10, ja lisää sitten ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 連減（先減至 10 再減）
      var a = H.ri(13, 18), b = a - 10, c = H.ri(3, 7), ans = 10 - c;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 1), String(ans + 2), String(10 + c)],
        'Laske ensin ' + a + ' − ' + b + ' = 10, ja laske sitten 10 - ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 湊十法步驟填空
      var b = H.ri(4, 8);
      return H.mkQ(1, 'Kun lasket "kymmenylityksellä" laskun 8 + ' + b + ' , mihin kahteen lukuun ' + b + ' tulee ensin jakaa, jotta 8 täydentyy luvuksi 10?',
        '2 ja ' + (b - 2), ['1 ja ' + (b - 1), '3 ja ' + (b - 3), '8 ja ' + b],
        'Lukuun 8 pitää lisätä 2, jotta saadaan 10, joten ' + b + ' jaetaan lukuihin 2 ja ' + (b - 2) + '。', { mode: 'mc' });
    },
    function () { // T11 購物合共（生活應用）
      var a = H.ri(6, 9), b = H.ri(5, 8), tot = a + b;
      return H.mkQ(1, H.pick(H.NAMES) + ': hänellä oli aluksi ' + a + ' karkkia, ja äiti antoi hänelle vielä ' + b + ' karkkia. Kuinka monta karkkia hänellä on nyt yhteensä?',
        tot + ' pistettä', [(tot - 1) + ' pistettä', (tot + 1) + ' pistettä', Math.abs(a - b) + ' pistettä'],
        a + ' + ' + b + ' = ' + tot + ' pistettä.', { mode: 'fill' });
    },
    function () { // T12 吃去後剩下（生活應用）
      var a = H.ri(13, 17), b = H.ri(6, 9), rem = a - b;
      return H.mkQ(1, 'Lautasella on ' + a + ' keksiä, ja koiranpentu söi salaa ' + b + ' keksiä. Kuinka monta keksiä lautasella on jäljellä?',
        rem + ' kpl', [(rem + 1) + ' kpl', (rem - 1) + ' kpl', (a + b) + ' kpl'],
        a + ' − ' + b + ' = ' + rem + ' kpl.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 求未知加數（8 ＋ □ ＝ 15）
      var a = H.ri(6, 9), x = H.ri(5, 9), tot = a + x;
      return H.mkQ(2, 'Täydennä: ' + a + ' + □ = ' + tot + ', mikä luku kuuluu ruutuun □?',
        String(x), [String(x + 1), String(x - 1), String(tot + a)],
        '□ = ' + tot + ' − ' + a + ' = ' + x + '。', { mode: 'fill', trap: 'Tuntematon yhteenlaskettava vähennyslaskulla' });
    },
    function () { // T14 [陷阱] 求未知減數（15 － □ ＝ 7）
      var x = H.ri(5, 9), b = H.ri(4, 8), a = x + b;
      return H.mkQ(2, 'Täydennä: ' + a + ' − □ = ' + b + ', mikä luku kuuluu ruutuun □? (Varo käyttämästä yhteenlaskua vahingossa!)',
        String(x), [String(a + b), String(x + 1), String(x - 1)],
        'Vähentäjä = ' + a + ' − ' + b + ' = ' + x + '。', { mode: 'fill', trap: 'Tuntemattoman vähentäjän etsiminen virheellisesti yhteenlaskulla' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 5，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(13, 17), diff = H.ri(5, 8), b = a - diff;
      return H.mkQ(2, p[0] + ' Pöydällä on ' + a + ' tarraa — henkilöön ' + p[1] + ' verrattuna "enemmän": ' + diff + ' kpl. ' + p[1] + ': kuinka monta tarraa hänellä on?',
        b + ' kpl', [(a + diff) + ' kpl', (b + 1) + ' kpl', (b - 1) + ' kpl'],
        p[0] + ' (enemmän) → ' + p[1] + ' (vähemmän): ' + a + ' − ' + diff + ' = ' + b + ' kpl (älä laske yhteen, vaikka näet sanan "enemmän"!).',
        { mode: 'fill', trap: 'Käänteinen vertailu: "enemmän" vaatii vähennyslaskun' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 6，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(6, 9), diff = H.ri(5, 8), b = a + diff;
      return H.mkQ(2, p[0] + ' Pöydällä on ' + a + ' värikynää — henkilöön ' + p[1] + ' verrattuna "vähemmän": ' + diff + ' kpl. ' + p[1] + ': kuinka monta värikynää hänellä on?',
        b + ' kynää', [Math.abs(a - diff) + ' kynää', (b - 1) + ' kynää', (b + 1) + ' kynää'],
        p[0] + ' (vähemmän) → ' + p[1] + ' (enemmän): ' + a + ' + ' + diff + ' = ' + b + ' kpl (älä vähennä, vaikka näet sanan "vähemmän"!).',
        { mode: 'fill', trap: 'Käänteinen vertailu: "vähemmän" vaatii yhteenlaskun' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（水果混入玩具）
      var a = H.ri(6, 9), b = H.ri(5, 8), c = H.ri(4, 7), tot = a + b;
      return H.mkQ(2, 'Pöydällä on ' + a + ' omenaa, ' + b + ' appelsiinia ja ' + c + ' leluautoa. Kuinka monta HEDELMÄÄ pöydällä on yhteensä?',
        tot + ' kpl', [(tot + c) + ' kpl', (a + c) + ' kpl', (b + c) + ' kpl'],
        'Leluauto ei ole hedelmä! Hedelmiä on yhteensä ' + a + ' + ' + b + ' = ' + tot + ' omenaa.',
        { mode: 'fill', trap: 'Ylimääräisen tiedon häiriö' });
    },
    function () { // T18 [陷阱] 兩邊等式平衡（8 ＋ 7 ＝ 9 ＋ □）
      var a = 8, b = H.ri(5, 8), sum = a + b, c = 9, x = sum - c;
      return H.mkQ(2, 'Tee molemmista puolista yhtä suuret: ' + a + ' + ' + b + ' = ' + c + ' + □. Mikä luku kuuluu ruutuun □?',
        String(x), [String(sum), String(x + 1), String(x - 1)],
        'Vasen puoli = ' + sum + ', oikea puoli ' + c + ' + □ = ' + sum + ' → □ = ' + x + ' (älä laita summaa ' + sum + ' suoraan ruutuun □!).',
        { mode: 'fill', trap: 'Yhtälön tasapaino: vasemman puolen summa laitettu suoraan oikealle' });
    },
    function () { // T19 [高階] 巴士上落客加減混合（列式應用題）
      var start = H.ri(12, 16), off = H.ri(5, 8), on = H.ri(4, 7), ans = start - off + on;
      return H.mkQ(3, '(Sanallinen tehtävä) Koulubussissa oli aluksi ' + start + ' oppilasta. Pysäkillä jäi pois ' + off + ' oppilasta, ja kyytiin nousi ' + on + ' oppilasta. Kuinka monta oppilasta bussissa on nyt?',
        ans + ' lasta', [(start - off) + ' lasta', (start + off + on) + ' lasta', (ans + 1) + ' lasta'],
        start + ' − ' + off + ' + ' + on + ' = ' + (start - off) + ' + ' + on + ' = ' + ans + ' oppilasta.',
        { mode: 'word', trap: 'Kaksivaiheinen sanallinen tehtävä: ensin vähennys, sitten yhteenlasku' });
    },
    function () { // T20 [高階] 倒推原來有多少顆糖
      var eaten = H.ri(6, 9), left = H.ri(5, 8), orig = eaten + left;
      return H.mkQ(3, '(Pohdintatehtävä) Leo söi ' + eaten + ' mansikkaa, jonka jälkeen lautaselle jäi ' + left + ' mansikkaa. Kuinka monta mansikkaa lautasella oli ALUN PERIN?',
        orig + ' pistettä', [Math.abs(eaten - left) + ' pistettä', (orig - 1) + ' pistettä', (orig + 1) + ' pistettä'],
        'Laske syödyt ja jäljelle jääneet yhteen: ' + eaten + ' + ' + left + ' = ' + orig + ' kpl (älä vähennä sokeasti, vaikka näet sanan "söi"!).',
        { mode: 'word', trap: 'Alkuperäisen määrän päättely takaperin ("söi" vaatii yhteenlaskun)' });
    }
  ];

  // =========================================================================
  // 04. MATH-P1-04-ZERO：0 的認識（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-04-ZERO'] = [
    function () { // T01 0 表示「沒有」
      return H.mkQ(1, 'Lautasella oli alun perin 5 keksiä, ja kaikki syötiin. Kuinka monta keksiä lautasella on nyt?',
        '0 keksiä', ['1 keksi', '5 keksiä', '10 keksiä'],
        'Kaikki syöty tarkoittaa "ei yhtään", jota merkitään numerolla 0.', { mode: 'fill' });
    },
    function () { // T02 任何數加 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Laske: ' + a + ' + 0 =',
        String(a), ['0', String(a + 1), String(a * 10)],
        'Kun mihin tahansa lukuun lisätään 0, tulos on edelleen sama luku ' + a + '。', { mode: 'fill' });
    },
    function () { // T03 0 加任何數不變
      var a = H.ri(5, 17);
      return H.mkQ(1, 'Laske: 0 + ' + a + ' =',
        String(a), ['0', '1', String(a - 1)],
        '0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T04 任何數減 0 不變
      var a = H.ri(6, 18);
      return H.mkQ(1, 'Laske: ' + a + ' − 0 =',
        String(a), ['0', String(a - 1), String(a + 1)],
        'Nollan vähentäminen tarkoittaa, ettei mitään oteta pois, joten vastaus on edelleen ' + a + '。', { mode: 'fill' });
    },
    function () { // T05 相同兩數相減得 0
      var a = H.ri(5, 19);
      return H.mkQ(1, 'Laske: ' + a + ' − ' + a + ' =',
        '0', ['1', String(a), String(a + a)],
        'Kun kaksi samaa lukua vähennetään toisistaan, vastaus on aina 0.', { mode: 'fill' });
    },
    function () { // T06 0 在直尺上的意義（起點）
      return H.mkQ(1, 'Mitä viivottimen vasemman reunan merkintä "0" tarkoittaa?',
        'Pituuden mittaamisen "lähtökohta"', ['Tämä viivotin on rikki', 'Pituus on 10 cm', 'Kohta, jota ei tarvitse kohdistaa'],
        'Sen lisäksi, että 0 tarkoittaa "ei yhtään", se tarkoittaa viivottimessa myös mittaamisen "lähtökohtaa".', { mode: 'mc' });
    },
    function () { // T07 0 比所有正整數小
      return H.mkQ(1, 'Mikä luvuista 0, 3, 1, 5 on PIENIN?',
        '0', ['1', '3', '5'],
        '0 on pienempi kuin 1, joten 0 on pienin.', { mode: 'mc' });
    },
    function () { // T08 0 ＋ 0 與 0 － 0
      return H.mkQ(1, 'Laske: 0 + 0 - 0 =',
        '0', ['1', '2', '3'],
        '0 plus 0 miinus 0 on edelleen 0.', { mode: 'fill' });
    },
    function () { // T09 數線上 0 的後一個整數是 1
      return H.mkQ(1, 'Täydennä lukujono järjestyksessä: 0, □, 2, 3, 4. Mikä luku kuuluu ruutuun □?',
        '1', ['0', '5', '10'],
        'Luvun 0 jälkeinen luku on 1.', { mode: 'fill' });
    },
    function () { // T10 10 與 20 中「0」的作用（佔位！）
      return H.mkQ(1, 'Mikä merkitys ykkösten paikalla olevalla numerolla "0" on luvussa "20"?',
        'Se kertoo, että ykkösiä on nolla, ja pitää ykkösten paikan (jos se poistetaan, luvusta tulee 2!).',
        ['Sillä ei ole merkitystä, sen voi poistaa', 'Se tarkoittaa 20 ykköstä', 'Se tarkoittaa, että puuttuu 1'],
        'Ykkösten paikalla oleva 0 toimii "paikanpitäjänä", jotta 2 pysyy kymmenten paikalla ja tarkoittaa lukua 20.', { mode: 'mc' });
    },
    function () { // T11 0 是雙數！
      return H.mkQ(1, 'Onko luku "0" matematiikassa pariton vai parillinen?',
        'Parillinen', ['Pariton', 'Sekä pariton että parillinen', 'Lukua 1 suurempi luku'],
        '0 on jaollinen kahdella ja sen väli lukuihin 2, 4, 6 on 2, joten 0 on parillinen luku!', { mode: 'mc' });
    },
    function () { // T12 兩個相同數相減情境（付剛剛好錢，找回 0 元）
      var p = H.ri(8, 18);
      return H.mkQ(1, 'Kynä maksaa ' + p + ' euroa, ja Leo maksoi tasan ' + p + ' euroa. Kuinka monta euroa myyjän pitää antaa takaisin?',
        '0 euroa', ['1 euro', p + ' €', '10 euroa'],
        p + ' − ' + p + ' = 0 euroa.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 填括號使等式得 0（a － □ ＝ 0）
      var a = H.ri(7, 16);
      return H.mkQ(2, 'Täydennä: ' + a + ' - □ = 0. Mikä luku kuuluu ruutuun □?',
        String(a), ['0', '1', String(a - 1)],
        'Vähentämällä luku itsestään saadaan 0: ' + a + ' − ' + a + ' = 0 (älä laita vahingossa 0!).',
        { mode: 'fill', trap: 'a - □ = 0: laitettu virheellisesti 0' });
    },
    function () { // T14 [陷阱] 填括號（a － □ ＝ a）
      var a = H.ri(6, 15);
      return H.mkQ(2, 'Täydennä: ' + a + ' − □ = ' + a + ', mikä luku kuuluu ruutuun □?',
        '0', [String(a), '1', String(a - 1)],
        'Kun vähennetään 0, luku ei muutu: ' + a + ' − 0 = ' + a + '。',
        { mode: 'fill', trap: 'a - □ = a: laitettu virheellisesti a' });
    },
    function () { // T15 [陷阱] 「0」的溫度計意義（0°C 是冰點，不是沒有溫度！）
      return H.mkQ(2, 'Talvella lumisen vuoren lämpötila näyttää "0°C". Mitä se tarkoittaa?',
        'Lämpötila on täsmälleen veden jäätymispisteessä eli nollassa asteessa (hyvin kylmä)',
        ['Ei ole lainkaan lämpötilaa', 'Sää on erittäin kuuma', 'Lämpömittari on rikki'],
        'Lämpömittarin 0°C on jäätymispiste (perusasteikko), ei "lämpötilan puuttuminen"!',
        { mode: 'mc', trap: '0 lämpömittarissa on vertailukohta, ei "ei mitään"' });
    },
    function () { // T16 [陷阱] 比較「9 － 9」與「0 ＋ 1」
      return H.mkQ(2, 'Vertaa laskuja "9 - 9" ja "0 + 1". Kumman laskun vastaus on suurempi?',
        '0 + 1 on suurempi', ['9 - 9 on suurempi', 'Molemmat ovat yhtä suuret', 'Molemmat ovat 0'],
        '9 - 9 = 0 ja 0 + 1 = 1, joten 0 + 1 on suurempi.',
        { mode: 'mc', trap: 'Nollan sisältävien laskujen tulosten vertailu' });
    },
    function () { // T17 [陷阱] 連減至 0（12 － 5 － □ ＝ 0）
      var a = H.ri(11, 16), b = H.ri(4, 7), c = a - b;
      return H.mkQ(2, 'Täydennä: ' + a + ' − ' + b + ' - □ = 0. Mikä luku kuuluu ruutuun □?',
        String(c), ['0', String(b), String(a)],
        a + ' − ' + b + ' = ' + c + ', ja vähennä sitten ' + c + ' jolloin tulos on tasan 0!',
        { mode: 'fill', trap: 'Vähennettäessä nollaan vastataan helposti väärin 0' });
    },
    function () { // T18 [陷阱] 0 至 10 之間共有幾個數？（包含 0 和 10 是 11 個數！）
      return H.mkQ(2, 'Kuinka monta kokonaislukua luetellaan luvusta ”0” lukuun ”10” (0 ja 10 mukaan lukien)?',
        '11 lukua', ['10 lukua', '9 lukua', '12 lukua'],
        '0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 – mukana on myös 0, joten lukuja on yhteensä 11!',
        { mode: 'fill', trap: 'Lueteltaessa luvusta 0 lukuun 10 unohdetaan itse 0' });
    },
    function () { // T19 [高階] 數字卡 0、3、5 組兩位數（0 不能放十位！）
      return H.mkQ(3, '(Pohdintatehtävä) Numerokorteista ”0” ja ”6” muodostetaan kaksinumeroinen luku. Mikä kaksinumeroinen luku niistä voidaan muodostaa, ja miksi sitä ei voi kirjoittaa ”06”?',
        'Voidaan muodostaa vain 60, koska kaksinumeroisen luvun kymmenet (ensimmäinen numero) eivät voi olla 0',
        ['Voidaan muodostaa kaksi kaksinumeroista lukua: 60 ja 06', 'Voidaan muodostaa vain 06', 'Ei voida muodostaa yhtään kaksinumeroista lukua'],
        'Alussa oleva 0 luvussa ”06” tarkoittaa vain yksinumeroista lukua 6, ei kaksinumeroista lukua, joten voidaan muodostaa vain 60!',
        { mode: 'mc', trap: 'Kaksinumeroisen luvun kymmenissä ei voi olla 0' });
    },
    function () { // T20 [高階] 三籃球全部移走餘 0 計算
      var a = 7, b = 8, tot = a + b;
      return H.mkQ(3, '(Sanallinen tehtävä) Laatikossa oli aluksi ' + a + ' punaista palloa ja ' + b + ' keltaista palloa. Liikunnanopettaja otti kaikki pallot tunnille ja laittoi takaisin 0 palloa. Kuinka monta palloa laatikkoon jäi lopulta? Kuinka monta palloa opettaja otti yhteensä?',
        'Jäi 0 kpl, otti ' + tot + ' kpl', ['Jäi ' + tot + ' kpl, otti 0 kpl', 'Jäi 0 kpl, otti ' + a + ' kpl', 'Jäi 1 kpl, otti ' + (tot - 1) + ' kpl'],
        'Palloja yhteensä = ' + a + ' + ' + b + ' = ' + tot + ' palloa otettiin kaikki pois, jäljelle jäi 0 palloa.',
        { mode: 'mc', trap: 'Kaksiosainen kysymys jäljelle jääneistä ja pois otetuista palloista' });
    }
  ];

  // =========================================================================
  // 05. MATH-P1-05-NUM100：100 以內的數（20 種題型，附 2 柱算柱 SVG！）
  // =========================================================================
  B.P1['MATH-P1-05-NUM100'] = [
    function () { // T01 看兩柱算柱寫兩位數（附 SVG）
      var t = H.ri(2, 8), u = H.ri(0, 7), num = t * 10 + u;
      return H.mkQ(1, 'Katso kuvan helmitaulun helmiä ja kirjoita sen esittämä kaksinumeroinen luku:',
        String(num), [String(u * 10 + t), String(num + 10), String(num - 1)],
        'Kymmenissä on ' + t + ' helmeä ja ykkösissä on ' + u + ' helmeä, mikä tarkoittaa ' + num + '。',
        { mode: 'fill', svg: H.SVG1.abacus2(t, u) });
    },
    function () { // T02 幾個十和幾個一合成兩位數
      var t = H.ri(3, 9), u = H.ri(1, 9), num = t * 10 + u;
      return H.mkQ(1, t + ' kymmentä ja ' + u + ' ykköstä yhteensä?',
        String(num), [String(u * 10 + t), String(t + u), String(num + 10)],
        (t * 10) + ' + ' + u + ' = ' + num + '。', { mode: 'fill' });
    },
    function () { // T03 指出十位和個位數字
      var t = H.ri(2, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Kaksinumeroisessa luvussa ” ' + num + '”, mitkä ovat kymmennumero ja ykkösnumero?',
        'Kymmennumero on ' + t + ', ykkösnumero on ' + u, ['Kymmennumero on ' + u + ', ykkösnumero on ' + t, 'Kymmennumero on ' + (t * 10) + ', ykkösnumero on ' + u, 'Kymmennumero on 1, ykkösnumero on ' + u],
        'Vasemmalla ovat kymmenet (' + t + '), oikealla ovat ykköset (' + u + ')。', { mode: 'mc' });
    },
    function () { // T04 指出十位數字所代表的數值
      var t = H.ri(3, 9), u = (t % 9) + 1, num = t * 10 + u;
      return H.mkQ(1, 'Mikä neljästä luvusta ” ' + num + '” numero ” ' + t + '” – mikä on sen arvo?',
        String(t * 10), [String(t), String(u), String(t * 100)],
        t + ' on kymmenien paikalla ja edustaa ' + t + ' kymmentä eli ' + (t * 10) + '。', { mode: 'fill' });
    },
    function () { // T05 十個十個順數（每 10 一數）
      var start = H.pick([20, 30, 40, 50]);
      return H.mkQ(1, 'Luettele kymmenen välein: ' + start + ', ' + (start + 10) + ', ' + (start + 20) + ', □. Mikä luku tulee ruutuun □?',
        String(start + 30), [String(start + 21), String(start + 25), String(start + 40)],
        'Lisää joka kerta 10: ' + (start + 20) + ' + 10 = ' + (start + 30) + '。', { mode: 'fill' });
    },
    function () { // T06 五個五個順數（每 5 一數）
      var start = H.pick([25, 35, 45, 55, 65]);
      return H.mkQ(1, 'Luettele viiden välein: ' + start + ', ' + (start + 5) + ', ' + (start + 10) + ', □. Mikä luku tulee ruutuun □?',
        String(start + 15), [String(start + 11), String(start + 20), String(start + 12)],
        'Lisää joka kerta 5: ' + (start + 10) + ' + 5 = ' + (start + 15) + '。', { mode: 'fill' });
    },
    function () { // T07 10 個十等於 100
      return H.mkQ(1, 'Kuinka paljon on 10 ”kymmentä” yhteensä?',
        '100', ['10', '20', '1 000'],
        '10 kymmentä = 100.', { mode: 'fill' });
    },
    function () { // T08 比較兩位數大小
      var a = H.ri(3, 7) * 10 + 9, b = a + 2; // 如 49 vs 51
      return H.mkQ(1, 'Vertaa lukuja ” ' + a + '” ja ” ' + b + '” – kumpi luku on suurempi?',
        String(b), [String(a), 'Yhtä suuret', 'Ei voida verrata'],
        'Vertaa ensin kymmeniä: ' + Math.floor(b / 10) + ' ＞ ' + Math.floor(a / 10) + ', joten ' + b + ' on suurempi (älä katso vain ykkösnumeroa 9!).', { mode: 'mc' });
    },
    function () { // T09 99 加 1 等於 100
      return H.mkQ(1, 'Mikä luku tulee heti luvun ”99” jälkeen?',
        '100', ['98', '90', '101'],
        '99 + 1 = 100 (pienin kolminumeroinen luku).', { mode: 'fill' });
    },
    function () { // T10 100 以內辨認單雙數
      var odd = H.ri(21, 48) * 2 + 1;
      return H.mkQ(1, 'Mikä seuraavista luvuista on pariton luku?',
        String(odd), [String(odd - 1), String(odd + 1), String(odd + 3)],
        'Luku, jonka ykkösnumero on 1, 3, 5, 7 tai 9, on pariton luku, joten ' + odd + ' on pariton luku.', { mode: 'mc' });
    },
    function () { // T11 中國數字讀寫（如 68 → 六十八）
      var pack = H.pick([['47', 'neljäkymmentäseitsemän', 'seitsemänkymmentäneljä', 'neljä seitsemän', 'neljäsataaseitsemän'], ['80', 'kahdeksankymmentä', 'nolla kahdeksan', 'kahdeksan nolla', 'kahdeksansataa'], ['93', 'yhdeksänkymmentäkolme', 'kolmekymmentäyhdeksän', 'yhdeksän kolme', 'yhdeksänsataakolme']]);
      return H.mkQ(1, 'Kirjoita luku ” ' + pack[0] + '” kirjoitetaan sanoin:',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[0] + ' luetaan ” ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T12 最大兩位數與最小兩位數
      return H.mkQ(1, 'Mitkä ovat ”suurin kaksinumeroinen luku” ja ”pienin kaksinumeroinen luku”?',
        '99 ja 10', ['100 ja 10', '99 ja 11', '98 ja 10'],
        'Pienin kaksinumeroinen luku on 10 ja suurin kaksinumeroinen luku on 99.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 倒數跨十位（如 60 前面一個數是 59，不是 50！）
      var tens = H.ri(4, 9) * 10;
      return H.mkQ(2, 'Mitkä kaksi naapurilukua ovat heti luvun ” ' + tens + '” [edellä] oleva kokonaisluku on mikä? (Varo kymmenen vaihtumista!)',
        String(tens - 1), [String(tens - 10), String(tens + 1), String(tens - 2)],
        tens + ' − 1 = ' + (tens - 1) + ' (Älä vastaa vahingossa ' + (tens - 10) + '!)。',
        { mode: 'fill', trap: 'Tasakymmentä edeltävästä luvusta vähennetään vahingossa 10' });
    },
    function () { // T14 [陷阱] 兩個數字交換位置（如 37 和 73 比較）
      var a = H.ri(2, 5), b = H.ri(6, 9);
      return H.mkQ(2, 'Muodosta numerokorteista ” ' + a + '” ja ” ' + b + '” kaksinumeroisia lukuja. Kuinka paljon suurempi on ”suurin kaksinumeroinen luku” kuin ”pienin kaksinumeroinen luku”?',
        String((b * 10 + a) - (a * 10 + b)),
        [String(b * 10 + a), String(a * 10 + b), String(b - a)],
        'Suurin on ' + (b * 10 + a) + ', pienin on ' + (a * 10 + b) + ', erotus on ' + ((b * 10 + a) - (a * 10 + b)) + '。',
        { mode: 'fill', trap: 'Muodosta suurin ja pienin kaksinumeroinen luku ja laske erotus' });
    },
    function () { // T15 [陷阱] 數字 66 中兩個 6 代表的意思完全不同！
      var d = H.ri(3, 8);
      return H.mkQ(2, 'Kaksinumeroisessa luvussa ” ' + d + '' + d + '” vasemmanpuoleinen ” ' + d + '” on kuinka paljon suurempi kuin oikeanpuoleinen ” ' + d + '” arvoltaan?',
        String(d * 10 - d), ['0', String(d * 10), String(d)],
        'Vasemmanpuoleinen ' + d + ' on kymmenissä ja edustaa lukua ' + (d * 10) + ', oikeanpuoleinen ' + d + ' on ykkösissä ja edustaa lukua ' + d + ', eroa on ' + (d * 10) + ' − ' + d + ' = ' + (d * 10 - d) + '!',
        { mode: 'fill', trap: 'Saman numeron arvo on eri kymmenissä ja ykkösissä' });
    },
    function () { // T16 [陷阱] 算柱用 5 粒算珠表示兩位數（附算柱思考）
      return H.mkQ(2, 'Helmitaulun kymmen- ja ykköstankoihin asetetaan kaikki [5 helmeä]. Mikä on pienin ”kaksinumeroinen luku”, jonka näin voi esittää?',
        '14', ['50', '05', '23'],
        'Kaksinumeroisen luvun kymmenissä on oltava vähintään 1 helmi, ja loput 4 helmeä laitetaan ykkösiin, jolloin saadaan pienin kaksinumeroinen luku 14 (05 ei ole kaksinumeroinen luku!).',
        { mode: 'fill', trap: 'Helmitaululla pienimpään kaksinumeroiseen lukuun on jätettävä kymmeniin vähintään 1 helmi' });
    },
    function () { // T17 [陷阱] 估計整十數（最接近 70 的數是哪一個？）
      return H.mkQ(2, 'Mikä seuraavista luvuista on [lähimpänä lukua 70]?',
        '68', ['62', '75', '80'],
        '68:n ja 70:n ero on vain 2 (lähempänä kuin 75:n ero 5 ja 62:n ero 8!).',
        { mode: 'mc', trap: 'Lähimmän luvun selvittämiseksi lasketaan etäisyys tavoitelukuun' });
    },
    function () { // T18 [陷阱] 四個數由小至大排列（全對才給分）
      return H.mkQ(2, 'Järjestä luvut ”58, 85, 50, 80” [pienimmästä suurimpaan] (pisteet vain täysin oikeasta järjestyksestä):',
        '50 ＜ 58 ＜ 80 ＜ 85', ['50 ＜ 80 ＜ 58 ＜ 85', '85 ＞ 80 ＞ 58 ＞ 50', '58 ＜ 50 ＜ 80 ＜ 85'],
        'Vertaa ensin kymmeniä ja sitten ykkösiä: 50 < 58 < 80 < 85.',
        { mode: 'mc', trap: 'Käännettyjen kaksinumeroisten lukujen järjestäminen' });
    },
    function () { // T19 [高階] 百數表規律（正下方一格加 10、正右方加 1！）
      var n = H.ri(23, 66);
      return H.mkQ(3, '(Pohdintatehtävä) Satataulussa (luvut 1–100, 10 lukua rivillä) luku ' + n + ' – suoraan sen alapuolella oleva ruutu on ' + (n + 10) + '. Mikä luku on luvusta ' + n + ' ”oikealla alaviistossa” olevassa ruudussa?',
        String(n + 11), [String(n + 10), String(n + 1), String(n + 9)],
        'Siirry 1 ruutu alas, lisää 10 (' + (n + 10) + '), ja siirry sitten 1 ruutu oikealle, lisää 1, jolloin saadaan ' + (n + 11) + '!',
        { mode: 'fill', trap: 'Satataulussa alas siirtyminen +10, oikealle +1' });
    },
    function () { // T20 [高階] 個位比十位大 3 的最大兩位數
      return H.mkQ(3, '(Pohdintatehtävä) Kaksinumeroisen luvun ”ykkösnumero on 3 suurempi kuin kymmennumero”. Mikä on [suurin] tämän ehdon täyttävä kaksinumeroinen luku?',
        '69', ['96', '58', '79'],
        'Ykkösnumero voi olla enintään 9, jolloin kymmennumero = 9 − 3 = 6, eli suurin luku on 69 (luvussa 96 kymmennumero on 3 suurempi kuin ykkösnumero, siis päinvastoin!).',
        { mode: 'mc', trap: 'Ykkösnumero 3 suurempi kuin kymmennumero, älä käännä luvuksi 96' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P1 = B.P1 || {};

  // =========================================================================
  // 06. MATH-P1-06-ADD2D：兩位數加法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-06-ADD2D'] = [
    function () { // T01 兩位數加兩位數（不進位）
      var t1 = H.ri(2, 5), u1 = H.ri(1, 4), t2 = H.ri(1, 3), u2 = H.ri(1, 4);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 1), String(ans + 1)],
        'Laske ykköset ykkösiin ja kymmenet kymmeniin: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數加一位數（不進位）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(2, 5), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b * 10), String(ans + 1), String(ans - 1)],
        'Kohdista ykköset allekkain ja laske yhteen: ' + a + ' + ' + b + ' = ' + ans + ' (älä lisää kymmeniin!).', { mode: 'fill' });
    },
    function () { // T03 兩位數加整十數
      var a = H.ri(23, 58), b = H.ri(2, 4) * 10, ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(ans), [String(a + b / 10), String(ans + 10), String(ans - 10)],
        'Laske yhteen vain kymmenet, ykköset pysyvät samoina: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數加一位數（滿十進一）
      var t = H.ri(2, 7), u = H.ri(5, 9), b = H.ri(6, 9), a = t * 10 + u, ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 1), String(ans - 1)],
        'Ykköset ' + u + ' + ' + b + ' = ' + (u + b) + ' (kymmenylitys: 1 muistiin kymmeniin), saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數加兩位數（滿十進一）
      var t1 = H.ri(2, 5), u1 = H.ri(6, 9), t2 = H.ri(1, 3), u2 = H.ri(5, 8);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Ykköset ylittävät 10, siirrä 1 kymmeniin: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 相加剛好等於整十（如 36 ＋ 24 ＝ 60）
      var u1 = H.ri(2, 8), u2 = 10 - u1, t1 = H.ri(2, 5), t2 = H.ri(1, 3);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Ykköset ' + u1 + ' + ' + u2 + ' = 10, kirjoita ykkösiin 0 ja siirrä 1 kymmeniin, saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加法交換律（a ＋ b ＝ b ＋ a）
      var a = H.ri(24, 48), b = H.ri(15, 39);
      return H.mkQ(1, 'Ilman laskemista, ” ' + a + ' + ' + b + '” antaa saman tuloksen kuin mikä seuraavista laskuista?',
        b + ' + ' + a, [a + ' − ' + b, (a + 1) + ' + ' + (b + 1), b + ' − ' + a],
        'Yhteenlaskun vaihdantalaki: yhteenlaskettavien järjestyksen vaihtaminen ei muuta summaa.', { mode: 'mc' });
    },
    function () { // T08 三個數連加（兩個先湊整十）
      var a = H.ri(14, 28), c = 40 - a, b = H.ri(15, 35), ans = 40 + b;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Täydennä ensin tasakymmeneen: ' + a + ' + ' + c + ' = 40, ja lisää sitten ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物合計生活題
      var p1 = H.ri(26, 48), p2 = H.ri(18, 37), tot = p1 + p2;
      return H.mkQ(1, 'Kirja maksaa ' + p1 + ' euroa ja penaali maksaa ' + p2 + ' euroa. Kuinka paljon ne maksavat yhteensä?',
        tot + ' €', [(tot - 10) + ' €', Math.abs(p1 - p2) + ' €', (tot + 10) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euroa.', { mode: 'fill' });
    },
    function () { // T10 兩班合共人數
      var c1 = H.ri(26, 35), c2 = H.ri(26, 35), tot = c1 + c2;
      return H.mkQ(1, '1A-luokalla on ' + c1 + ' oppilasta ja 1B-luokalla on ' + c2 + ' oppilasta. Kuinka monta oppilasta molemmilla luokilla on yhteensä?',
        tot + ' lasta', [(tot - 10) + ' lasta', (tot + 10) + ' lasta', (tot - 1) + ' lasta'],
        c1 + ' + ' + c2 + ' = ' + tot + ' oppilasta.', { mode: 'fill' });
    },
    function () { // T11 兩個相同兩位數相加
      var a = H.ri(16, 44), ans = a + a;
      return H.mkQ(1, 'Keksipaketissa on ' + a + ' keksiä. Kuinka monta keksiä on yhteensä, kun ostetaan 2 pakettia?',
        ans + ' kpl', [(a + 2) + ' kpl', (ans - 10) + ' kpl', (ans + 2) + ' kpl'],
        a + ' + ' + a + ' = ' + ans + ' kpl.', { mode: 'fill' });
    },
    function () { // T12 相加滿 100
      var a = H.ri(34, 68), b = 100 - a;
      return H.mkQ(1, 'Laske: ' + a + ' + ' + b + ' =',
        '100', ['90', '99', '110'],
        'Sekä ykkösissä että kymmenissä tapahtuu muistinumero, ja tulos on tasan 100.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 直式數位沒對齊錯誤辨析（45 ＋ 3 ≠ 75！）
      var a = H.ri(32, 65), b = H.ri(2, 4), ans = a + b, wrong = a + b * 10;
      return H.mkQ(2, 'Leo laski laskun ” ' + a + ' + ' + b + '” väärin laskemalla ” ' + wrong + '”, koska hän lisäsi luvun ' + b + ' vahingossa kymmeniin! Mikä on oikea vastaus?',
        String(ans), [String(wrong), String(ans + 10), String(ans - 1)],
        b + ' on yksinumeroinen luku, joka kuuluu ykkösten paikalle, ' + a + ' + ' + b + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Yksinumeroinen luku kohdistettu vahingossa kymmeniin' });
    },
    function () { // T14 [陷阱] 進位加法漏加進上來的 1！
      var t1 = H.ri(2, 5), u1 = H.ri(7, 9), t2 = H.ri(1, 3), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a + b;
      return H.mkQ(2, 'Laske: ' + a + ' + ' + b + ' = (muista lisätä kymmeniin ykkösistä tullut muistinumero 1!)',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 1)],
        'Ykköset ' + u1 + ' + ' + u2 + ' = ' + (u1 + u2) + ' , muistiin 1; kymmenet ' + t1 + ' + ' + t2 + ' + 1 = ' + (t1 + t2 + 1) + ', saadaan ' + ans + '。',
        { mode: 'fill', trap: 'Kymmeniin unohdettiin lisätä muistinumero 1' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(28, 46), diff = H.ri(15, 28), b = a + diff;
      return H.mkQ(2, p[0] + ' Pöydällä on ' + a + ' tähtitarraa, verrattuna ' + p[1] + ' verrattuna "vähemmän": ' + diff + ' pistettä. ' + p[1] + ' – kuinka monta tarraa hänellä on?',
        b + ' pistettä', [(a - diff) + ' pistettä', (b - 10) + ' pistettä', (b + 10) + ' pistettä'],
        p[0] + ' (vähemmän) → ' + p[1] + ' – enemmän, käytä yhteenlaskua: ' + a + ' + ' + diff + ' = ' + b + ' kpl (älä vähennä, vaikka tekstissä lukee "vähemmän"!).',
        { mode: 'fill', trap: 'Käänteinen vertailu: "vähemmän" vaatii yhteenlaskun' });
    },
    function () { // T16 [陷阱] 倒推原有數（用去／送出後剩下，問原來！）
      var out = H.ri(18, 36), left = H.ri(25, 48), orig = out + left;
      return H.mkQ(2, 'Kukkakauppa myi ' + out + ' auringonkukkaa, ja jäljelle jäi ' + left + ' kpl. Kuinka monta auringonkukkaa kukkakaupassa oli alun perin?',
        orig + ' kukkaa', [Math.abs(left - out) + ' kukkaa', (orig - 10) + ' kukkaa', (orig + 10) + ' kukkaa'],
        'Laske myydyt ja jäljelle jääneet yhteen: ' + out + ' + ' + left + ' = ' + orig + ' kukkaa!',
        { mode: 'fill', trap: 'Vähennyslasku myynnin takia (alkuperäinen määrä saadaan laskemalla yhteen)' });
    },
    function () { // T17 [陷阱] 找未知被減數（□ － a ＝ b）
      var a = H.ri(18, 35), b = H.ri(26, 48), x = a + b;
      return H.mkQ(2, 'Täydennä: □ - ' + a + ' = ' + b + ', mikä luku kuuluu ruutuun □?',
        String(x), [String(Math.abs(b - a)), String(x - 10), String(x + 10)],
        'Vähenevä = erotus + vähentäjä = ' + b + ' + ' + a + ' = ' + x + '。',
        { mode: 'fill', trap: 'Vähenevän laskeminen vaatii yhteenlaskua' });
    },
    function () { // T18 [陷阱] 隱藏數量「一打＝12」＋ 兩位數
      var a = H.ri(19, 45), tot = a + 12;
      return H.mkQ(2, 'Äidillä oli alun perin ' + a + ' kananmunaa, ja tänään hän osti "tusinan" kananmunia lisää. Kuinka monta kananmunaa hänellä on nyt yhteensä?',
        tot + ' kpl', [(a + 6) + ' kpl', (a + 10) + ' kpl', (tot - 10) + ' kpl'],
        'Yksi tusina = 12 kpl; ' + a + ' + 12 = ' + tot + ' kpl!',
        { mode: 'fill', trap: 'Piilotettu lukumäärä (tusina = 12)' });
    },
    function () { // T19 [高階] 三樣物件連加購物（應用題）
      var a = H.ri(16, 28), b = H.ri(18, 29), c = H.ri(15, 26), tot = a + b + c;
      return H.mkQ(3, '(Sanallinen tehtävä) Eino osti ' + a + ' euron väriliiturasian, ' + b + ' euron piirustusvihkon ja ' + c + ' euron pyyhekumin. Paljonko hänen on maksettava yhteensä?',
        tot + ' €', [(a + b) + ' €', (tot - 10) + ' €', (tot + 10) + ' €'],
        a + ' + ' + b + ' + ' + c + ' = ' + (a + b) + ' + ' + c + ' = ' + tot + ' euroa.',
        { mode: 'word', trap: 'Kolmen kaksinumeroisen luvun yhteenlasku usealla muistinumerolla' });
    },
    function () { // T20 [高階] 直式字謎填方格（3□ ＋ □7 ＝ 85）
      return H.mkQ(3, '(Pohdintatehtävä) Yhteenlaskussa "3★ + ▲7 = 85" (★ ja ▲ esittävät kumpikin yhtä numeroa), mitkä ovat ★ ja ▲?',
        '★ = 8，▲ = 4', ['★ = 8，▲ = 5', '★ = 2，▲ = 5', '★ = 8，▲ = 3'],
        'Katso ykkösiä: ★ + 7 päättyy numeroon 5, joten ★ = 8 (8 + 7 = 15, muistiin 1); katso kymmeniä: 3 + ▲ + 1 = 8 → ▲ = 4 (tarkistus: 38 + 47 = 85)!',
        { mode: 'mc', trap: 'Lukuarvoituksessa kymmenien muistinumero 1 unohtui' });
    }
  ];

  // =========================================================================
  // 07. MATH-P1-07-SUB2D：兩位數減法（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-07-SUB2D'] = [
    function () { // T01 兩位數減兩位數（不退位）
      var t1 = H.ri(5, 9), u1 = H.ri(5, 9), t2 = H.ri(1, t1 - 2), u2 = H.ri(1, u1 - 1);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Vähennä ykköset ykkösistä ja kymmenet kymmenistä: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數減一位數（不退位）
      var t = H.ri(3, 9), u = H.ri(6, 9), b = H.ri(2, u - 1), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b * 10 > 0 ? a - b * 10 : ans + 10), String(ans + 1), String(ans - 1)],
        'Vähennä ykköset ykkösistä, kymmenet pysyvät samoina: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數減整十數
      var a = H.ri(54, 98), b = H.ri(2, 4) * 10, ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(a - b / 10), String(ans + 10), String(ans - 10)],
        'Vähennä vain kymmenet, ykköset säilyvät: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數減一位數（退位拆十！）
      var t = H.ri(3, 8), u = H.ri(1, 4), b = H.ri(6, 9), a = t * 10 + u, ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t * 10 + (b - u)), String(ans - 1)],
        'Ykköset eivät riitä, lainaa kymmenistä 1 (eli 10): ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 兩位數減兩位數（退位拆十！）
      var t1 = H.ri(5, 9), u1 = H.ri(1, 4), t2 = H.ri(1, t1 - 2), u2 = H.ri(6, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String((t1 - t2) * 10 + (u2 - u1)), String(ans - 1)],
        'Lainan jälkeen ykkösistä tulee ' + (u1 + 10) + ' − ' + u2 + ' = ' + (u1 + 10 - u2) + ', ja kymmenistä jää lainauksen jälkeen ' + (t1 - 1) + ' − ' + t2 + ' = ' + (t1 - 1 - t2) + ', saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 整十減一位數（如 50 － 7 ＝ 43）
      var t = H.ri(4, 9) * 10, b = H.ri(3, 9), ans = t - b;
      return H.mkQ(1, 'Laske: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(t - 10 + b), String(ans - 1)],
        'Lainaa 1 kymmenen: 10 - ' + b + ' = ' + (10 - b) + ', kymmenistä vähennetään 1, saadaan ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 整十減兩位數（如 70 － 28 ＝ 42）
      var t = H.ri(6, 9) * 10, b = H.ri(14, 48);
      if (b % 10 === 0) b += 4;
      var ans = t - b;
      return H.mkQ(1, 'Laske: ' + t + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 2)],
        t + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 比較相差多少（誰比誰多幾）
      var a = H.ri(52, 84), b = H.ri(26, 48), diff = a - b;
      return H.mkQ(1, 'Punaisia ilmapalloja on ' + a + ' kpl ja sinisiä ilmapalloja ' + b + ' kpl. Kuinka monta punaista ilmapalloa on enemmän kuin sinisiä?',
        diff + ' kpl', [(a + b) + ' kpl', (diff + 10) + ' kpl', (diff - 10) + ' kpl'],
        a + ' − ' + b + ' = ' + diff + ' omenaa.', { mode: 'fill' });
    },
    function () { // T09 購物找回（50 元買物）
      var p = H.ri(16, 38), change = 50 - p;
      return H.mkQ(1, 'Kuvakirja maksaa ' + p + ' euroa. Jos maksat 50 eurolla, paljonko saat takaisin?',
        change + ' €', [(change + 10) + ' €', p + ' €', (change - 1) + ' €'],
        '50 − ' + p + ' = ' + change + ' euroa.', { mode: 'fill' });
    },
    function () { // T10 兩位數減兩位數得一位數（十位變 0 不寫！）
      var t = H.ri(4, 8), a = t * 10 + 3, b = (t - 1) * 10 + 8, ans = a - b;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans + 2), String(ans - 1)],
        'Kun kymmenet vähenevät lainauksen jälkeen nollaksi, nollaa ei kirjoiteta; vastaus on yksinumeroinen luku ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減兩數
      var a = H.ri(65, 89), b = H.ri(15, 28), c = H.ri(14, 26), ans = a - b - c;
      return H.mkQ(1, 'Laske: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        a + ' − ' + b + ' = ' + (a - b) + ', ja vähennä sitten ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 還差多少頁看完一本書
      var tot = H.ri(62, 90), read = H.ri(26, 48), rem = tot - read;
      return H.mkQ(1, 'Satukirjassa on yhteensä ' + tot + ' sivua. Leo on lukenut jo ' + read + ' sivua. Kuinka monta sivua on vielä lukematta?',
        rem + ' sivua', [(rem + 10) + ' sivua', (tot + read) + ' sivua', (rem - 1) + ' sivua'],
        tot + ' − ' + read + ' = ' + rem + ' sivua.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 經典退位錯誤辨析（62 － 28 切勿倒轉用 8 － 2 ＝ 6 算出 46！）
      var t1 = H.ri(6, 9), u1 = H.ri(1, 3), t2 = H.ri(2, 4), u2 = H.ri(7, 9);
      var a = t1 * 10 + u1, b = t2 * 10 + u2, ans = a - b;
      var wrong = (t1 - t2) * 10 + (u2 - u1);
      return H.mkQ(2, 'Laske: ' + a + ' − ' + b + ' = (Yleinen ansa: jos ykköset eivät riitä, lainaa kymmenistä äläkä vähennä toisin päin ' + u2 + ' − ' + u1 + '!)',
        String(ans), [String(wrong), String(ans + 10), String(ans - 10)],
        'Ykköset ' + u1 + ' ei riitä vähennykseen ' + u2 + ', lainaa kymmenistä 1: ' + a + ' − ' + b + ' = ' + ans + ' (väärin päin vähentämällä saisi virheellisesti ' + wrong + '!)。',
        { mode: 'fill', trap: 'Lainausvähennyslaskussa vähennettiin väärinpäin iso miinus pieni' });
    },
    function () { // T14 [陷阱] 100 減兩位數（連續退位！）
      var b = H.ri(24, 78);
      if (b % 10 === 0) b += 6;
      var ans = 100 - b;
      return H.mkQ(2, 'Laske: 100 - ' + b + ' = (Varo: kymmenet muuttuvat lainauksen jälkeen 9:ksi!)',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 1)],
        'Luku 100 jaetaan lainatessa muotoon 90 + 10, ykköset 10 - ' + (b % 10) + ', kymmenet 9 - ' + Math.floor(b / 10) + ', saadaan ' + ans + '。',
        { mode: 'fill', trap: 'Laskussa 100 - kaksinumeroinen luku kymmenet unohtui muuttaa 9:ksi' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(52, 74), diff = H.ri(18, 29), b = a - diff;
      return H.mkQ(2, p[0] + ' Pöydällä on ' + a + ' euroa, verrattuna ' + p[1] + ' verrattuna "enemmän": ' + diff + ' euroa. ' + p[1] + ' — paljonko hänellä on euroja?',
        b + ' €', [(a + diff) + ' €', (b + 10) + ' €', (b - 10) + ' €'],
        p[0] + ' (enemmän) → ' + p[1] + ' (vähemmän): ' + a + ' − ' + diff + ' = ' + b + ' euroa (älä laske yhteen vain sanan "enemmän" takia!).',
        { mode: 'fill', trap: 'Käänteinen vertailu: "enemmän" vaatii vähennyslaskun' });
    },
    function () { // T16 [陷阱] 求未知減數（a － □ ＝ b）
      var x = H.ri(18, 36), b = H.ri(24, 45), a = x + b;
      return H.mkQ(2, 'Täydennä: ' + a + ' − □ = ' + b + ', mikä luku kuuluu ruutuun □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Tuntematon vähentäjä laskettiin virheellisesti yhteenlaskulla' });
    },
    function () { // T17 [陷阱] 年齡差永遠不變（5 年後仍相差一樣！）
      var mom = H.ri(34, 42), kid = H.ri(6, 8), diff = mom - kid;
      return H.mkQ(2, 'Äiti on tänä vuonna ' + mom + ' -vuotias, ja Aino on tänä vuonna ' + kid + ' -vuotias. Kuinka monta vuotta äiti on vanhempi kuin Aino 5 vuoden kuluttua?',
        diff + ' vuotta', [(diff + 5) + ' vuotta', (diff - 5) + ' vuotta', (diff + 10) + ' vuotta'],
        'Molemmat vanhenevat 5 vuotta samaan aikaan, joten ikäero pysyy aina samana! ' + mom + ' − ' + kid + ' = ' + diff + ' vuotta (älä lisää 5:tä!).',
        { mode: 'fill', trap: 'Ikäero ei muutu vuosien myötä' });
    },
    function () { // T18 [陷阱] 付 50 元買兩件東西還餘幾元（兩步連減）
      var p1 = H.ri(14, 22), p2 = H.ri(15, 23), rem = 50 - p1 - p2;
      return H.mkQ(2, 'Isä maksoi 50 eurolla ' + p1 + ' euron kahvin ja ' + p2 + ' euron voileivän. Paljonko hänen pitäisi saada takaisin?',
        rem + ' €', [(p1 + p2) + ' €', (50 - p1) + ' €', (rem + 10) + ' €'],
        '50 − ' + p1 + ' − ' + p2 + ' = ' + rem + ' euroa.',
        { mode: 'fill', trap: 'Kahden ostoksen vähentäminen vaihtorahan laskemiseksi' });
    },
    function () { // T19 [高階] 100 減兩樣物品應用題（列式應用題）
      var p1 = H.ri(34, 46), p2 = H.ri(26, 38), rem = 100 - p1 - p2;
      return H.mkQ(3, '(Sanallinen tehtävä) Paperikaupassa reppu maksaa ' + p1 + ' euroa ja juomapullo ' + p2 + ' euroa. Äidillä oli mukana 100 euroa ja hän osti molemmat. Paljonko hän saa takaisin?',
        rem + ' €', [(p1 + p2) + ' €', (100 - p1) + ' €', (rem + 10) + ' €'],
        '100 − ' + p1 + ' − ' + p2 + ' = ' + (100 - p1) + ' − ' + p2 + ' = ' + rem + ' euroa.',
        { mode: 'word', trap: 'Kahden ostoksen vähentäminen 100 eurosta' });
    },
    function () { // T20 [高階] 減法直式字謎（7★ － 28 ＝ ▲5）
      return H.mkQ(3, '(Pohdintatehtävä) Vähennyslaskussa "7★ - 28 = ▲5", mitä numeroita ★ ja ▲ esittävät?',
        '★ = 3，▲ = 4', ['★ = 3，▲ = 5', '★ = 2，▲ = 4', '★ = 3，▲ = 6'],
        'Katso ykkösiä: ★ - 8 = 5, joten kymmenistä on lainattava 1: 13 - 8 = 5, siis ★ = 3; kymmenistä 7 vähenee 1:llä luvuksi 6, ja 6 - 2 = 4, joten ▲ = 4 (tarkistus: 73 - 28 = 45)!',
        { mode: 'mc', trap: 'Vähennyslaskuarvoituksessa kymmenistä unohtui vähentää lainattu 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P1-08-LENGTH：厘米（cm）與斷尺量度（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P1['MATH-P1-08-LENGTH'] = [
    function () { // T01 由 0 cm 起讀直尺長度（附 SVG）
      var len = H.ri(3, 8);
      return H.mkQ(1, 'Katso kuvan viivainta. Kuinka pitkä tämä väriliitu on senttimetreinä (cm)?',
        len + ' cm', [(len + 1) + ' cm', (len - 1) + ' cm', (len + 2) + ' cm'],
        'Vasen pää on kohdassa 0 cm ja oikea pää kohdassa ' + len + ' cm, joten pituus on ' + len + ' cm。',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'vahaliitu') });
    },
    function () { // T02 認識厘米英文縮寫
      return H.mkQ(1, 'Mikä on pituusyksikön senttimetri lyhenne?',
        'cm', ['kg', 'mL', 'km'],
        'Senttimetrin lyhenne on cm.', { mode: 'mc' });
    },
    function () { // T03 選擇合適物件約長（常識估量）
      return H.mkQ(1, 'Minkä seuraavista esineistä pituus on lähimpänä 1 senttimetriä (1 cm)?',
        'Koululaisen sormenkynnen leveys', ['Linja-auton pituus', 'Luokkahuoneen taulun pituus', 'Koulupöydän korkeus'],
        'Sormenkynnen leveys on noin 1 cm — hyvä apu 1 cm:n hahmottamiseen!', { mode: 'mc' });
    },
    function () { // T04 量度鉛筆長（0 起，附 SVG）
      var len = H.ri(4, 7);
      return H.mkQ(1, 'Katso kuvan viivainta. Kuinka pitkä tämä lyijykynä on senttimetreinä?',
        len + ' senttimetriä', [(len + 1) + ' senttimetriä', (len - 1) + ' senttimetriä', '9 senttimetriä'],
        'Mitattu kohdasta 0 cm kohtaan ' + len + ' cm, eli ' + len + ' senttimetriä.',
        { mode: 'fill', svg: H.SVG1.rulerCm(0, len, 'Lyijykynä') });
    },
    function () { // T05 兩條紙條合共長度
      var a = H.ri(6, 14), b = H.ri(5, 12), tot = a + b;
      return H.mkQ(1, 'Punainen paperisuikale on ' + a + ' cm pitkä ja keltainen paperisuikale ' + b + ' cm pitkä. Kuinka pitkiä ne ovat yhteensä peräkkäin asetettuina (ilman päällekkäisyyttä)?',
        tot + ' cm', [Math.abs(a - b) + ' cm', (tot + 1) + ' cm', (tot - 1) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T06 兩條絲帶相差長度
      var a = H.ri(14, 25), b = H.ri(6, 12), diff = a - b;
      return H.mkQ(1, 'Nauha A on ' + a + ' senttimetriä pitkä ja nauha B on ' + b + ' senttimetriä pitkä. Kuinka monta senttimetriä pidempi nauha A on kuin nauha B?',
        diff + ' senttimetriä', [(a + b) + ' senttimetriä', (diff + 1) + ' senttimetriä', (diff - 1) + ' senttimetriä'],
        a + ' − ' + b + ' = ' + diff + ' senttimetriä.', { mode: 'fill' });
    },
    function () { // T07 剪去一段後剩餘長度
      var a = H.ri(15, 28), cut = H.ri(6, 12), rem = a - cut;
      return H.mkQ(1, 'Koristenauha oli alun perin ' + a + ' cm pitkä. Kun siitä leikataan pois ' + cut + ' cm, kuinka monta senttimetriä jää jäljelle?',
        rem + ' cm', [(a + cut) + ' cm', cut + ' cm', (rem + 2) + ' cm'],
        a + ' − ' + cut + ' = ' + rem + ' cm。', { mode: 'fill' });
    },
    function () { // T08 正確用直尺量度方法
      return H.mkQ(1, 'Kun mittaat lyijykynän pituutta viivaimella, mihin kynän toinen pää kannattaa asettaa, jotta lukema on helpoin lukea suoraan?',
        'Kohdalle "0" (ja viivain suorassa kynää vasten)',
        ['Kohdalle "1" ja lukea suoraan oikean pään luku', 'Asettaa viivain vinoon', 'Viivaimen asteikottomaan muovireunaan'],
        'Yleensä esineen toinen pää asetetaan "0"-merkinnän kohdalle ja viivain pidetään suorassa!', { mode: 'mc' });
    },
    function () { // T09 直接比較三枝筆長短
      return H.mkQ(1, 'Punainen kynä on 12 cm, sininen 9 cm ja vihreä 15 cm pitkä. Mikä kynä on pisin ja mikä lyhin?',
        'Vihreä on pisin, sininen on lyhin', ['Vihreä on pisin, punainen on lyhin', 'Punainen on pisin, sininen on lyhin', 'Sininen on pisin, vihreä on lyhin'],
        '15 cm ＞ 12 cm ＞ 9 cm。', { mode: 'mc' });
    },
    function () { // T10 永距（步距／拃）與標準單位概念
      return H.mkQ(1, 'Leo mittasi pulpetin pituudeksi 5 vaaksaa (käden mittaa), ja isä mittasi saman pöydän pituudeksi 3 vaaksaa. Miksi tulokset ovat erilaiset?',
        'Koska jokaisen käsi on erikokoinen, ja tarvitaan yhteinen standardiyksikkö (kuten senttimetri)',
        ['Koska pöytä kutistui', 'Koska isä laski väärin', 'Koska Leo mittasi väärin'],
        'Omat mitat vaihtelevat henkilöstä toiseen, joten on käytettävä standardiyksiköitä, kuten senttimetriä (cm)!', { mode: 'mc' });
    },
    function () { // T11 用萬字夾（每個 3 cm）量度物件
      var n = H.ri(3, 6), tot = n * 3;
      return H.mkQ(1, 'Jokainen paperiliitin on 3 cm pitkä. Rivissä olevat ' + n + ' paperiliitintä ovat täsmälleen yhtä pitkiä kuin hammasharja. Kuinka pitkä hammasharja on (cm)?',
        tot + ' cm', [n + ' cm', (n + 3) + ' cm', (tot + 3) + ' cm'],
        n + ' kertaa 3 cm yhteenlaskettuna = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T12 估計文具長度（選擇合理數值）
      return H.mkQ(1, 'Kuinka pitkä tavallinen pieni pyyhekumi on suunnilleen senttimetreinä?',
        '4 senttimetriä', ['40 senttimetriä', '100 senttimetriä', '0 senttimetriä'],
        'Tavallinen pyyhekumi on noin 3–5 senttimetriä pitkä.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量！附 SVG）
      var start = H.pick([2, 3]), len = H.ri(3, 5), end = start + len;
      return H.mkQ(2, 'Katso kuvaa: tämä viivain on katkennut vasemmasta päästä! Pyyhekumi alkaa kohdasta "' + start + ' cm" ja sen oikea pää on kohdassa "' + end + ' cm". Mikä on pyyhekumin todellinen pituus (cm)?',
        len + ' cm', [end + ' cm', (end + start) + ' cm', (len + 1) + ' cm'],
        'Katkenneella viivaimella mitattaessa lasketaan aina "loppukohta miinus alkukohta": ' + end + ' − ' + start + ' = ' + len + ' cm (älä lue suoraan oikean pään lukua ' + end + ' cm!)。',
        { mode: 'fill', svg: H.SVG1.rulerCm(start, len, 'pyyhekumi'), trap: 'Katkenneen viivaimen loppulukema luettiin suoraan' });
    },
    function () { // T14 [陷阱] 從「1 cm」開始量也必須減 1！（附 SVG）
      var len = H.ri(4, 6), end = 1 + len;
      return H.mkQ(2, 'Katso kuvaa: Onni asetti viivaimen "1 cm" -kohdan lyijykynän vasempaan päähän, ja oikea pää pysähtyi kohtaan "' + end + ' cm". Mikä on lyijykynän todellinen pituus (cm)?',
        len + ' cm', [end + ' cm', (end + 1) + ' cm', (len - 1) + ' cm'],
        'Mittaus alkoi kohdasta 1 cm eikä 0! Todellinen pituus = ' + end + ' − 1 = ' + len + ' cm!',
        { mode: 'fill', svg: H.SVG1.rulerCm(1, len, 'Lyijykynä'), trap: 'Kohdasta 1 cm mitattaessa unohtui vähentää 1' });
    },
    function () { // T15 [陷阱] 彎曲繩子 vs 拉直繩子比較長短
      return H.mkQ(2, 'Kahden puuvillanarun päät ovat molemmissa päissä kohdissa 0 cm ja 8 cm, mutta naru A on "suoristettu" ja naru B on "mutkitteleva". Kumpi naru on todellisuudessa pidempi?',
        'Naru B (mutkitteleva) on pidempi', ['Molemmat ovat yhtä pitkiä', 'Naru A (suoristettu) on pidempi', 'Ei voida päätellä'],
        'Jos mutkitteleva naru B suoristetaan, se on varmasti yli 8 cm, joten naru B on todellisuudessa pidempi!',
        { mode: 'mc', trap: 'Päistä tasattu mutta mutkitteleva naru on pidempi' });
    },
    function () { // T16 [陷阱] 兩點之間直線距離最短
      return H.mkQ(2, 'Koululta puistoon kulkee 3 tietä: tie A on suora, ja tiet B ja C ovat mutkittelevia. Mikä tie on matkaltaan lyhin?',
        'Tie A (suora tie)', ['Tie B', 'Tie C', 'Kaikki kolme ovat yhtä lyhyitä'],
        'Kahden pisteen välinen lyhin matka on «suora viiva»!',
        { mode: 'mc', trap: 'Kahden pisteen välillä suora on lyhin' });
    },
    function () { // T17 [陷阱] 逆向比較長短（「紅繩比藍繩短 4 cm，知紅繩求藍繩」）
      var a = H.ri(9, 15), diff = H.ri(4, 7), b = a + diff;
      return H.mkQ(2, 'Punainen naru on ' + a + ' cm, ja se on sinistä narua «lyhyempi» – ero on ' + diff + ' cm. Kuinka pitkä sininen naru on (cm)?',
        b + ' cm', [(a - diff) + ' cm', (b + 1) + ' cm', (a + 1) + ' cm'],
        'Punainen naru on lyhyempi, joten sininen naru on pidempi: ' + a + ' + ' + diff + ' = ' + b + ' cm (kun näet sanan «lyhyempi», älä vähennä!).',
        { mode: 'fill', trap: 'Käänteinen vertailu: «lyhyempi» vaatii yhteenlaskun' });
    },
    function () { // T18 [陷阱] 三物傳遞比較長短
      return H.mkQ(2, 'Lyijykynä on pyyhekumia pidempi, ja viivoitin on lyijykynää pidempi. Mikä näistä kolmesta koulutarvikkeesta on 【lyhin】?',
        'pyyhekumi', ['Lyijykynä', 'viivoitin', 'Yhtä pitkiä'],
        'Viivoitin > lyijykynä > pyyhekumi, joten pyyhekumi on lyhin.',
        { mode: 'mc', trap: 'Kolmen esineen ketjuvertailu (kysytään lyhintä)' });
    },
    function () { // T19 [高階] 斷尺兩件物品長度比較（應用題）
      var lenA = 6, lenB = 4, diff = lenA - lenB;
      return H.mkQ(3, '(Sanallinen tehtävä) Paperiliitin ulottuu kohdasta 2 cm kohtaan 6 cm, ja väriliitu kohdasta 3 cm kohtaan 9 cm. Kuinka monta cm väriliitu on paperiliitintä pidempi?',
        diff + ' cm', ['3 cm', '5 cm', '1 cm'],
        'Paperiliitin on 6 − 2 = 4 cm; väriliitu on 9 − 3 = 6 cm; väriliitu on 6 − 4 = 2 cm pidempi!',
        { mode: 'word', trap: 'Kahden katkenneen viivoittimen erotusten vertailu' });
    },
    function () { // T20 [高階] 繩子對摺後量長還原原長
      var half = H.ri(7, 12), full = half + half;
      return H.mkQ(3, '(Pulmatehtävä) Kun nauha taitetaan kahtia kahteen yhtä pitkään puolikkaaseen, sen pituudeksi mitataan viivoittimella ' + half + ' senttimetriä. Kuinka monta senttimetriä pitkä nauha oli alun perin avattuna?',
        full + ' senttimetriä', [half + ' senttimetriä', (half + 2) + ' senttimetriä', (half - 2) + ' senttimetriä'],
        'Kahtia taitettuna kumpikin puolikas on ' + half + ' senttimetriä, joten alkuperäinen pituus = ' + half + ' + ' + half + ' = ' + full + ' senttimetriä!',
        { mode: 'word', trap: 'Kahtia taitetun nauhan alkuperäinen pituus (kaksinkertainen)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P1-09-COINS：香港貨幣（硬幣辨識、兌換與付款，20 種題型）
  // =========================================================================
  B.P1['MATH-P1-09-COINS'] = [
    function () { // T01 1 元 ＝ 10 角
      return H.mkQ(1, 'Kuinka moneen «1 kymmensenttisen» kolikkoon voi vaihtaa yhden «1 dollarin» kolikon?',
        '10 lukua', ['2 kpl', '5 lukua', '100 kpl'],
        '1 dollari = 10 kymmensenttistä, joten saa 10 kpl 1 kymmensenttisen kolikoita.', { mode: 'fill' });
    },
    function () { // T02 1 元換 5 角（2 個）與換 2 角（5 個）
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Yhteen «1 dollarin» kolikkoon saa vaihdettua tasan kuinka monta « ' + (is5 ? '5 kymmensenttistä' : '2 kymmensenttistä') + ' »-kolikkoa?',
        is5 ? '2 kpl' : '5 lukua', is5 ? ['5 lukua', '10 lukua', '1 kpl'] : ['2 kpl', '10 lukua', '4 lukua'],
        is5 ? '5 kymmensenttistä + 5 kymmensenttistä = 10 kymmensenttistä = 1 dollari (2 kpl).' : '5 × 2 kymmensenttistä = 10 kymmensenttistä = 1 dollari.', { mode: 'fill' });
    },
    function () { // T03 辨認香港硬幣外形特徵（波浪邊＝2 元！）
      return H.mkQ(1, 'Mikä Hongkongissa käytössä olevista kolikoista on arvoltaan se, jonka reuna on erityisen «aaltomainen (12-kulmainen aaltoreuna)»?',
        '2 dollaria', ['1 euro', '5 dollaria', '10 euroa'],
        'Hongkongin 2 dollarin kolikossa (ja 2 kymmensenttisen kolikossa) on aaltomainen reuna tunnistamisen helpottamiseksi!', { mode: 'mc' });
    },
    function () { // T04 辨認金銀雙色硬幣（10 元！）
      return H.mkQ(1, 'Mikä Hongkongin kolikko on «kaksivärinen kolikko», jossa on hopeanvärinen ulkokehä ja kullanvärinen keskusta, ja jonka arvo on suurin?',
        '10 euroa', ['5 dollaria', '2 dollaria', '1 euro'],
        '10 dollarin kolikko on Hongkongin suuriarvoisin kulta-hopeinen kaksivärinen kolikko.', { mode: 'mc' });
    },
    function () { // T05 10 元硬幣兌換 2 元或 5 元
      var is5 = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Yhteen «10 dollarin» kolikkoon saa vaihdettua kuinka monta « ' + (is5 ? '5 dollaria' : '2 dollaria') + ' »-kolikkoa?',
        is5 ? '2 kpl' : '5 lukua', is5 ? ['5 lukua', '10 lukua', '4 lukua'] : ['2 kpl', '10 lukua', '4 lukua'],
        is5 ? '5 + 5 = 10 dollaria, saa 2 kpl.' : '5 × 2 dollaria = 10 dollaria, saa 5 kpl.', { mode: 'fill' });
    },
    function () { // T06 數元硬幣總值（5 元、2 元、1 元）
      var n5 = H.ri(1, 2), n2 = H.ri(1, 3), n1 = H.ri(1, 3), tot = n5 * 5 + n2 * 2 + n1;
      return H.mkQ(1, 'Säästölippaassa on ' + n5 + ' kpl 5 dollarin, ' + n2 + ' kpl 2 dollarin ja ' + n1 + ' kpl 1 dollarin kolikkoa. Kuinka monta dollaria on yhteensä?',
        tot + ' €', [(n5 + n2 + n1) + ' €', (tot + 2) + ' €', (tot - 1) + ' €'],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + n1 + ' = ' + tot + ' euroa.', { mode: 'fill' });
    },
    function () { // T07 數角硬幣總值（5 角、2 角、1 角）
      var totC = 5 + 2 + 1;
      return H.mkQ(1, 'Pöydällä on yksi 5 kymmensenttisen, yksi 2 kymmensenttisen ja yksi 1 kymmensenttisen kolikko. Kuinka monta kymmensenttistä on yhteensä?',
        totC + ' kymmensenttistä', ['3 kymmensenttistä', '10 kymmensenttistä', '7 kymmensenttistä'],
        '5 + 2 + 1 = 8 kymmensenttistä.', { mode: 'fill' });
    },
    function () { // T08 付 10 元買文具找回
      var p = H.ri(3, 8), change = 10 - p;
      return H.mkQ(1, 'Pyyhekumi maksaa ' + p + ' dollaria. Leo maksaa yhdellä 10 dollarin kolikolla. Kuinka monta dollaria hän saa takaisin?',
        change + ' €', [p + ' €', (change + 1) + ' €', (10 + p) + ' €'],
        '10 − ' + p + ' = ' + change + ' euroa.', { mode: 'fill' });
    },
    function () { // T09 買兩樣小食合計（元）
      var p1 = H.ri(4, 9), p2 = H.ri(3, 8), tot = p1 + p2;
      return H.mkQ(1, 'Sämpylä maksaa ' + p1 + ' dollaria, ja maitotölkki maksaa ' + p2 + ' dollaria. Kuinka monta dollaria on maksettava yhteensä?',
        tot + ' €', [Math.abs(p1 - p2) + ' €', (tot + 1) + ' €', (tot - 1) + ' €'],
        p1 + ' + ' + p2 + ' = ' + tot + ' euroa.', { mode: 'fill' });
    },
    function () { // T10 認識香港沒有「3 元」或「5 仙」硬幣
      return H.mkQ(1, 'Mikä seuraavista kolikkoarvoista 【puuttuu】 Hongkongista?',
        '3 dollaria', ['2 dollaria', '5 kymmensenttistä', '2 kymmensenttistä'],
        'Hongkongin kolikot ovat 1 kymmensenttinen, 2 kymmensenttistä, 5 kymmensenttistä, 1 dollari, 2 dollaria, 5 dollaria ja 10 dollaria – 3 dollarin kolikkoa ei ole.', { mode: 'mc' });
    },
    function () { // T11 幾元幾角合併（如 1 個 2 元 ＋ 1 個 5 角）
      var d = H.pick([2, 5, 10]), c = H.pick([2, 5]);
      return H.mkQ(1, 'Yksi ' + d + ' dollarin kolikko ja yksi ' + c + ' kymmensenttisen kolikko: kuinka paljon rahaa on yhteensä?',
        d + ' dollaria ' + c + ' kymmensenttistä', [(d + c) + ' €', (d + c) + ' kymmensenttistä', c + ' dollaria ' + d + ' kymmensenttistä'],
        'Dollarit ja kymmensenttiset luetaan ja kirjoitetaan erikseen, yhteensä ' + d + ' dollaria ' + c + ' kymmensenttistä (älä laske suoraan yhteen: ' + d + ' + ' + c + ' !).', { mode: 'mc' });
    },
    function () { // T12 2 個 5 元換 1 個 10 元
      var n = H.pick([4, 6]);
      return H.mkQ(1, n + ' kpl «5 dollarin» kolikoita on yhteensä kuinka monta dollaria?',
        (n * 5) + ' €', [(n + 5) + ' €', (n * 2) + ' €', (n * 10) + ' €'],
        n + ' kpl viitosia yhteenlaskettuna = ' + (n * 5) + ' euroa.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 硬幣「個數多」不代表「錢多」！（4 個 1 角 vs 1 個 1 元！）
      return H.mkQ(2, 'Leolla on «5 kpl 1 kymmensenttisen» kolikoita ja Ainolla on «1 kpl 1 dollarin» kolikko. Kummalla on enemmän rahaa, ja kuinka monta kymmensenttistä enemmän?',
        'Ainolla enemmän, 5 kymmensenttistä enemmän', ['Leolla enemmän, koska hänellä on 5 kolikkoa', 'Molemmilla yhtä paljon', 'Ainolla enemmän, 1 kymmensenttinen enemmän'],
        'Leolla on 5 kymmensenttistä ja Ainolla 1 dollari = 10 kymmensenttistä. Ainolla on 10 − 5 = 5 kymmensenttistä enemmän kuin Leolla (pelkkää kolikoiden lukumäärää ei saa verrata!).',
        { mode: 'mc', trap: 'Rahamäärän väärinarviointi kolikoiden lukumäärän perusteella' });
    },
    function () { // T14 [陷阱] 3 個 5 角合共 ＝ 1 元 5 角（滿 10 角進 1 元！）
      return H.mkQ(2, 'Kuinka monta dollaria ja kymmensenttistä on yhteensä kolmessa «5 kymmensenttisen» kolikossa?',
        '1 dollari 5 kymmensenttistä', ['15 dollaria', '3 dollaria 5 kymmensenttistä', '8 kymmensenttistä'],
        '5 kymmensenttistä + 5 kymmensenttistä + 5 kymmensenttistä = 15 kymmensenttistä = 1 dollari 5 kymmensenttistä!',
        { mode: 'mc', trap: '15 kymmensenttistä muunnetaan muotoon 1 dollari 5 kymmensenttistä' });
    },
    function () { // T15 [陷阱] 付 1 元買 6 角糖，應找回多少角？
      var c = H.pick([3, 4, 6, 7, 8]), ch = 10 - c;
      return H.mkQ(2, 'Karamelli maksaa ' + c + ' kymmensenttistä. Emma maksoi yhdellä «1 dollarin» kolikolla. Kuinka monta kymmensenttistä hänen pitää saada takaisin?',
        ch + ' kymmensenttistä', [(c - 1) + ' kymmensenttistä', '1 dollari ' + c + ' kymmensenttistä', (10 + c) + ' kymmensenttistä'],
        'Vaihdetaan 1 dollari 10 kymmensenttiseksi: 10 kymmensenttistä − ' + c + ' kymmensenttistä = ' + ch + ' kymmensenttistä!',
        { mode: 'fill', trap: 'Kun dollareista vähennetään kymmensenttisiä, vaihda ensin 10 kymmensenttiseksi' });
    },
    function () { // T16 [陷阱] 付 2 個 5 元（共 10 元）買物找回
      var p = H.ri(6, 9), ch = 10 - p;
      return H.mkQ(2, 'Vihko maksaa ' + p + ' dollaria. Eino maksoi 【2 kpl 5 dollarin】 kolikolla. Kuinka monta dollaria hänen pitää saada takaisin?',
        ch + ' €', [(p - 5) + ' €', (ch + 5) + ' €', p + ' €'],
        '2 × 5 dollaria = 10 dollaria; takaisin 10 − ' + p + ' = ' + ch + ' euroa.',
        { mode: 'fill', trap: 'Laske ensin usean kolikon kokonaissumma' });
    },
    function () { // T17 [陷阱] 剛好湊出 8 元（最少需要幾個硬幣？5＋2＋1 ＝ 3 個！）
      return H.mkQ(2, 'Kun muodostetaan tasan «8 dollaria» Hongkongin kolikoilla, mikä on 【pienin】 mahdollinen kolikoiden määrä?',
        '3 kpl (yksi 5, 2 ja 1 dollarin kolikko)', ['4 kpl (4 kpl 2 dollarin kolikkoa)', '8 kpl (8 kpl 1 dollarin kolikkoa)', '2 kpl (5 dollarin ja 3 dollarin kolikko)'],
        'Hongkongissa ei ole 3 dollarin kolikkoa, joten pienin määrä on 5 dollaria + 2 dollaria + 1 dollari = 3 kolikkoa!',
        { mode: 'mc', trap: 'Pienin kolikkomäärä (ei 3 dollarin kolikkoa)' });
    },
    function () { // T18 [陷阱] 夠不夠錢買兩件文具？還差幾元？
      var have = 15, p1 = 9, p2 = 8, need = p1 + p2 - have;
      return H.mkQ(2, 'Onnilla on 15 dollaria, ja hän haluaa ostaa kynän hintaan ' + p1 + ' dollaria sekä pyyhekumirasian hintaan ' + p2 + ' dollaria. Riittääkö hänen rahansa? Kuinka monta dollaria puuttuu?',
        'Ei riitä, puuttuu ' + need + ' €', ['Riittää, jää yli ' + need + ' €', 'Ei riitä, puuttuu 3 dollaria', 'Tasan sopivasti'],
        '9 + 8 = 17 dollaria > 15 dollaria, puuttuu 17 − 15 = ' + need + ' euroa.',
        { mode: 'mc', trap: 'Kahden ostoksen summan vertaaminen omaan rahaan' });
    },
    function () { // T19 [高階] 用 1 個 5 元、2 個 2 元、1 個 1 元湊出不同付法
      return H.mkQ(3, '(Pulmatehtävä) Lompakossa on yksi 5 dollarin, kolme 2 dollarin ja neljä 1 dollarin kolikkoa. Kun halutaan maksaa tasan «7 dollaria» ilman vaihtorahaa, mikä seuraavista maksutavoista on 【väärä】?',
        '1 × 5 dollaria + 2 × 2 dollaria',
        ['1 × 5 dollaria + 1 × 2 dollaria', '3 × 2 dollaria + 1 × 1 dollari', '1 × 5 dollaria + 2 × 1 dollaria'],
        '1 × 5 dollaria + 2 × 2 dollaria = 9 dollaria (ei 7 dollaria!), kun taas kolme muuta ovat tasan 7 dollaria!',
        { mode: 'mc', trap: 'Eri kolikkoyhdistelmät tasamaksun muodostamiseen' });
    },
    function () { // T20 [高階] 買 2 件相同 4 元物品付 10 元找回（應用題）
      var p = 4, paid = 10, change = paid - p - p;
      return H.mkQ(3, '(Sanallinen tehtävä) Yksi kalapullavarras maksaa ' + p + ' dollaria. Aino osti 2 varrasta ja maksoi yhdellä 10 dollarin kolikolla. Kuinka monta dollaria hänen pitää saada takaisin?',
        change + ' €', ['6 dollaria', '8 dollaria', '4 dollaria'],
        '2 varrasta yhteensä 4 + 4 = 8 dollaria; takaisin 10 − 8 = ' + change + ' euroa.',
        { mode: 'word', trap: 'Kahden saman tuotteen ostaminen ja vaihtoraha' });
    }
  ];

  // =========================================================================
  // 10. MATH-P1-10-CLOCK：幾時正與幾時半（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P1['MATH-P1-10-CLOCK'] = [
    function () { // T01 讀「幾時正」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Katso kellotaulua. Paljonko kello on?',
        h + ' .00 (tasan)', [h + ' .30', '12.00 (tasan)', (h === 11 ? 10 : h + 1) + ' .00 (tasan)'],
        'Pitkä viisari (minuuttiviisari) osoittaa lukuun 12 ja lyhyt viisari (tuntiviisari) osoittaa lukuun ' + h + ', joten kello on ' + h + ' .00 (tasan).',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, false) });
    },
    function () { // T02 讀「幾時半」（附鐘面 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Katso kellotaulua. Paljonko kello on?',
        h + ' .30', [h + ' .00 (tasan)', (h + 1) + ' .30', '6.00 (tasan)'],
        'Pitkä viisari osoittaa lukuun 6 ja lyhyt viisari on keskellä lukujen ' + h + ' ja ' + (h + 1) + ' välissä, joten kello on ' + h + ' .30!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true) });
    },
    function () { // T03 認識時針與分針（短針 vs 長針）
      return H.mkQ(1, 'Miksi kutsutaan perinteisen viisarikellon «lyhyempää» ja «pidempää» viisaria?',
        'Lyhyt on tuntiviisari, pitkä on minuuttiviisari', ['Lyhyt on minuuttiviisari, pitkä on tuntiviisari', 'Molempia kutsutaan tuntiviisariksi', 'Lyhyt on sekuntiviisari, pitkä on tuntiviisari'],
        'Muistisääntö: «Lyhyt ja paksu on tuntiviisari, pitkä ja ohut on minuuttiviisari.»', { mode: 'mc' });
    },
    function () { // T04 幾時正時分針指著哪個數字
      return H.mkQ(1, 'Mihin numeroon minuuttiviisari osoittaa aina, kun kello on «tasatunnin» kohdalla?',
        '12', ['6', '3', '9'],
        'Tasatunnilla minuuttiviisari osoittaa aina suoraan ylös lukuun 12.', { mode: 'fill' });
    },
    function () { // T05 幾時半時分針指著哪個數字
      return H.mkQ(1, 'Mihin numeroon minuuttiviisari osoittaa aina, kun kello on «puolen tunnin» kohdalla?',
        '6', ['12', '3', '9'],
        'Puolelta minuuttiviisari on kulkenut tasan puoli kierrosta ja osoittaa suoraan alas lukuun 6.', { mode: 'fill' });
    },
    function () { // T06 12 時正兩針完全重合！（附 SVG）
      return H.mkQ(1, 'Katso kuvaa: tuntiviisari ja minuuttiviisari ovat täysin päällekkäin ja osoittavat yhdessä lukuun «12». Paljonko kello on?',
        '12.00 (tasan)', ['12.30', '6.00 (tasan)', '1.00 (tasan)'],
        'Tunti- ja minuuttiviisari osoittavat molemmat lukuun 12, joten kello on 12.00 (tasan)!',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, false) });
    },
    function () { // T07 6 時正兩針成一直線（附 SVG）
      return H.mkQ(1, 'Katso kuvaa: minuuttiviisari osoittaa lukuun 12 ja tuntiviisari lukuun 6. Viisarit muodostavat pystysuoran viivan. Paljonko kello on?',
        '6.00 (tasan)', ['12.30', 'klo 6.30', '12.00 (tasan)'],
        'Minuuttiviisari luvussa 12 tarkoittaa tasatuntia, ja tuntiviisari osoittaa lukuun 6, joten kello on tasan 6.00.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, false) });
    },
    function () { // T08 過 1 小時後是幾時（整點）
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Kello on nyt klo ' + h + ' .00. Paljonko kello on 1 tunnin kuluttua?',
        (h + 1) + ' .00 (tasan)', [h + ' .30', (h + 2) + ' .00 (tasan)', (h - 1) + ' .00 (tasan)'],
        h + ' + 1 = ' + (h + 1) + ' .00 (tasan).', { mode: 'mc' });
    },
    function () { // T09 過 2 小時後是幾時（半點）
      var h = H.ri(1, 9);
      return H.mkQ(1, 'Satuhetki alkaa klo ' + h + ' .30 ja päättyy 2 tunnin kuluttua. Mihin aikaan se päättyy?',
        (h + 2) + ' .30', [(h + 2) + ' .00 (tasan)', (h + 1) + ' .30', (h + 3) + ' .30'],
        '2 tunnin kuluttua minuuttiviisari pysyy paikallaan ja tuntiviisari siirtyy 2 eteenpäin: klo ' + (h + 2) + ' .30.', { mode: 'mc' });
    },
    function () { // T10 整點經過幾小時（如 3 時正至 6 時正）
      var h1 = H.ri(2, 6), dur = H.ri(2, 4), h2 = h1 + dur;
      return H.mkQ(1, 'Kirjasto on avoinna klo ' + h1 + ' .00– ' + h2 + ' .00. Kuinka monta tuntia se on yhteensä auki?',
        dur + ' tuntia', [(dur + 1) + ' tuntia', (dur - 1) + ' tuntia', h2 + ' tuntia'],
        h2 + ' − ' + h1 + ' = ' + dur + ' tuntia.', { mode: 'fill' });
    },
    function () { // T11 過半小時由整點變半點
      var h = H.ri(2, 10);
      return H.mkQ(1, 'Kello on nyt klo ' + h + ' .00. Paljonko kello on puolen tunnin kuluttua?',
        h + ' .30', [(h + 1) + ' .00 (tasan)', (h + 1) + ' .30', (h - 1) + ' .30'],
        h + ' .00, puolen tunnin kuluttua kello on klo ' + h + ' .30.', { mode: 'mc' });
    },
    function () { // T12 讀鐘面作息配對（早上 8 時正上學，附 SVG）
      return H.mkQ(1, 'Kuva näyttää ajan, jolloin Leo saapuu aamulla ajoissa kouluun. Paljonko kello on?',
        'klo 8.00', ['klo 8.30', '12.00 (tasan)', 'klo 9.00'],
        'Minuuttiviisari osoittaa lukuun 12 ja tuntiviisari lukuun 8, joten kello on tasan 8.00.',
        { mode: 'mc', svg: H.SVG1.clockHalf(8, false) });
    },
    function () { // T13 [陷阱] 幾時半時針在兩數中間——讀「較小」那個數！（附 SVG）
      var h = H.ri(4, 10);
      return H.mkQ(2, 'Katso kuvaa: lyhyt viisari on tasan lukujen ” ' + h + '” ja ” ' + (h + 1) + '” välissä, ja pitkä viisari osoittaa lukuun 6. Paljonko kello on? (Varo lukemasta klo ' + (h + 1) + ' .30!)',
        h + ' .30', [(h + 1) + ' .30', h + ' .00 (tasan)', (h + 1) + ' .00 (tasan)'],
        'Tuntiviisari on juuri ohittanut luvun ' + h + ' eikä ole vielä saavuttanut lukua ' + (h + 1) + ', joten on luettava juuri ohitettu luku – klo ' + h + ' .30!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Puolen tunnin kohdalla luetaan virheellisesti seuraava suurempi luku' });
    },
    function () { // T14 [陷阱] 12 時半的鐘面！（短針在 12 和 1 中間，易錯讀成 1 時半！附 SVG）
      return H.mkQ(2, 'Katso kuvaa: lyhyt viisari on lukujen ”12” ja ”1” välissä, ja pitkä viisari osoittaa lukuun 6. Paljonko kello on? (Yleinen kompa!)',
        '12.30', ['klo 1.30', '6.00 (tasan)', '12.00 (tasan)'],
        'Tuntiviisari on juuri ohittanut luvun 12 eikä ole vielä luvussa 1, joten kello on ”12.30” (älä lue 1.30 vain siksi, että 1 on pienempi luku!).',
        { mode: 'mc', svg: H.SVG1.clockHalf(12, true), trap: 'Klo 12.30 luetaan virheellisesti ajaksi klo 1.30' });
    },
    function () { // T15 [陷阱] 幾時半再過半小時 ＝ 下一個「幾時正」！
      var h = H.ri(3, 10);
      return H.mkQ(2, 'Kello on nyt klo ' + h + ' .30. Paljonko kello on puolen tunnin kuluttua?',
        (h + 1) + ' .00 (tasan)', [h + ' .00 (tasan)', (h + 1) + ' .30', (h + 2) + ' .00 (tasan)'],
        'Puoli tuntia + puoli tuntia = 1 tunti. Minuuttiviisari liikkuu luvusta 6 lukuun 12, jolloin tulee tasatunti: klo ' + (h + 1) + ' .00!',
        { mode: 'mc', trap: 'Puolen tunnin lisääminen puoleen tuntiin vaihtaa seuraavaan tasatuntiin' });
    },
    function () { // T16 [陷阱] 6 時半兩針都在 6 附近（時針已過 6！附 SVG）
      return H.mkQ(2, 'Katso kuvan kellotaulua: pitkä viisari osoittaa lukuun 6 ja lyhyt viisari lukujen 6 ja 7 väliin. Paljonko kello on?',
        'klo 6.30', ['klo 7.30', '6.00 (tasan)', '12.30'],
        'Tuntiviisari on juuri ohittanut luvun 6 ja minuuttiviisari osoittaa lukuun 6, joten kello on 6.30.',
        { mode: 'mc', svg: H.SVG1.clockHalf(6, true), trap: 'Klo 6.30 ja klo 6.00 menevät sekaisin' });
    },
    function () { // T17 [陷阱] 倒推 1 小時前（如 1 時正的 1 小時前 ＝ 12 時正！）
      return H.mkQ(2, 'Kello on nyt ”tasan 1.00”. Paljonko kello oli 1 tunti sitten?',
        '12.00 (tasan)', ['klo 0.00', 'klo 2.00', 'klo 11.00'],
        'Kellotaulussa luvun 1 edellä on luku 12, joten 1 tunti sitten kello oli 12.00!',
        { mode: 'mc', trap: '1 tunti ennen klo 1.00 kulkee luvun 12 yli' });
    },
    function () { // T18 [陷阱] 誰最快到達（用時越少越快／越早到越快）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' ja ' + p[1] + ' lähtevät samaan aikaan puistoon klo 2.00. ' + p[0] + ' saapuu klo 2.30 ja ' + p[1] + ' saapuu klo 3.00. Kumpi kävelee nopeammin?',
        p[0] + ' on nopeampi', [p[1] + ' on nopeampi', 'Molemmat ovat yhtä nopeita', 'Ei voida verrata'],
        p[0] + ' käytti matkaan vain puoli tuntia ja ' + p[1] + ' käytti 1 tunnin. Aikaisempi saapuminen tai lyhyempi aika tarkoittaa suurempaa nopeutta!',
        { mode: 'mc', trap: 'Aikaisemmin perille saapuminen tarkoittaa suurempaa nopeutta' });
    },
    function () { // T19 [高階] 跨 12 時推算（11 時半過 2 小時 ＝ 1 時半！）
      return H.mkQ(3, '(Sanallinen tehtävä) Päiväjuhla alkaa klo 11.30 ja kestää 2 tuntia. Mihin aikaan juhla päättyy?',
        'klo 1.30', ['klo 13.00', '12.30', 'klo 2.30'],
        '11.30 → 12.30 (1 tunnin kuluttua) → 1.30 (2 tunnin kuluttua)!',
        { mode: 'mc', trap: 'Kellotaulun kiertäminen luvun 12 yli' });
    },
    function () { // T20 [高階] 鐘面快慢調整（慢了半小時求正確時間，附 SVG）
      var h = H.ri(3, 8);
      return H.mkQ(3, '(Pohdintatehtävä) Kuvan kello on puoli tuntia jäljessä. Paljonko oikea aika nyt on?',
        (h + 1) + ' .00 (tasan)', [h + ' .00 (tasan)', (h + 1) + ' .30', (h - 1) + ' .30'],
        'Kellotaulu näyttää klo ' + h + ' .30. Koska kello on puoli tuntia jäljessä, oikeaa aikaa pitää siirtää puoli tuntia eteenpäin → klo ' + (h + 1) + ' .00!',
        { mode: 'mc', svg: H.SVG1.clockHalf(h, true), trap: 'Kun kello on jäljessä, oikea aika saadaan siirtämällä sitä eteenpäin' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['fi'];
  B.P1 = B.P1 || {};

  var DOWS = ['sunnuntai', 'maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai'];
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
      return H.mkQ(1, 'Kuinka monta päivää on yhdessä viikossa?',
        '7 päivää', ['5 päivää', '6 päivää', '10 päivää'],
        'Viikossa on sunnuntaista lauantaihin yhteensä 7 päivää.', { mode: 'fill' });
    },
    function () { // T02 一年有多少個月
      return H.mkQ(1, 'Kuinka monta kuukautta on yhdessä vuodessa?',
        '12 kuukautta', ['10 kuukautta', '7 kuukautta', '14 kuukautta'],
        'Vuodessa on tammikuusta joulukuuhun yhteensä 12 kuukautta.', { mode: 'fill' });
    },
    function () { // T03 明天是星期幾
      var d = H.ri(0, 6), nxt = (d + 1) % 7;
      var wr = [(d + 2) % 7, (d + 6) % 7, d];
      return H.mkQ(1, 'Tänään on ' + DOWS[d] + '. Mikä viikonpäivä on huomenna?',
        DOWS[nxt], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ': seuraava päivä on ' + DOWS[nxt] + '。', { mode: 'mc' });
    },
    function () { // T04 昨天是星期幾
      var d = H.ri(0, 6), prev = (d + 6) % 7;
      var wr = [(d + 1) % 7, (d + 5) % 7, d];
      return H.mkQ(1, 'Tänään on ' + DOWS[d] + '. Mikä viikonpäivä oli eilen?',
        DOWS[prev], [DOWS[wr[0]], DOWS[wr[1]], DOWS[wr[2]]],
        DOWS[d] + ': edellinen päivä on ' + DOWS[prev] + '。', { mode: 'mc' });
    },
    function () { // T05 星期順序（某日之前／之後）
      var d = H.ri(1, 5), before = (d + 6) % 7, after = (d + 1) % 7;
      return H.mkQ(1, 'Mikä viikonpäivä on päivien ' + DOWS[before] + ' ja ' + DOWS[after] + ' välissä?',
        DOWS[d], [DOWS[before], DOWS[after], DOWS[(d + 2) % 7]],
        'Järjestys on ' + DOWS[before] + ', ' + DOWS[d] + ', ' + DOWS[after] + '。', { mode: 'mc' });
    },
    function () { // T06 月份順序（下個月／上個月）
      var m = H.ri(2, 11), askNext = H.ri(0, 1) === 1;
      var ans = askNext ? (m + 1) : (m - 1);
      var w1 = askNext ? (m - 1) : (m + 1);
      var w2 = askNext ? (m === 11 ? 1 : m + 2) : (m === 2 ? 12 : m - 2);
      return H.mkQ(1, m + ' . kuukausi: ' + (askNext ? 'seuraava kuukausi' : 'edellinen kuukausi') + ' on monesko kuukausi?',
        ans + ' . kuukausi', [w1 + ' . kuukausi', w2 + ' . kuukausi', m + ' . kuukausi'],
        m + ' . kuukausi ' + (askNext ? '→ seuraava on ' : '→ edellinen on ') + ans + ' . kuukausi.', { mode: 'fill' });
    },
    function () { // T07 認識大月（31 天）
      var bigM = H.pick([1, 3, 5, 7, 8, 10, 12]);
      return H.mkQ(1, bigM + ' . kuukausi on pitkä kuukausi. Kuinka monta päivää tässä kuukaudessa on?',
        '31 päivää', ['30 päivää', '28 päivää', '29 päivää'],
        'Tammi-, maalis-, touko-, heinä-, elo-, loka- ja joulukuu ovat pitkiä kuukausia, ja niissä on 31 päivää.', { mode: 'mc' });
    },
    function () { // T08 認識小月（30 天）
      var smM = H.pick([4, 6, 9, 11]);
      return H.mkQ(1, smM + ' . kuukausi on lyhyt kuukausi. Kuinka monta päivää tässä kuukaudessa on?',
        '30 päivää', ['31 päivää', '28 päivää', '29 päivää'],
        'Huhti-, kesä-, syys- ja marraskuu ovat lyhyitä kuukausia, ja niissä on 30 päivää.', { mode: 'mc' });
    },
    function () { // T09 [SVG] 讀月曆：1 日是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6);
      var wr = pickOtherDows(sd, 3);
      return H.mkQ(1, 'Katso alla olevaa ' + m + ' . kuukauden kalenteria: ' + m + ' . kuukauden 1. päivä – mikä viikonpäivä se on?',
        DOWS[sd], wr,
        'Etsi kalenterista luvun ”1” sarake; sen yläpuolella lukee ' + DOWS[sd] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' . kuukausi', sd) });
    },
    function () { // T10 [SVG] 讀月曆：指定日期是星期幾
      var m = H.ri(3, 11), sd = H.ri(0, 6), day = H.ri(5, 14);
      var ansDow = (sd + day - 1) % 7;
      var wr = pickOtherDows(ansDow, 3);
      return H.mkQ(1, 'Katso alla olevaa ' + m + ' . kuukauden kalenteria: ' + m + ' . kuukauden ' + day + ' . päivä – mikä viikonpäivä se on?',
        DOWS[ansDow], wr,
        'Etsi ' + day + ' . päivän pystysarake; sen yläpuolella on ' + DOWS[ansDow] + '。',
        { mode: 'mc', svg: H.SVG1.miniCal(m + ' . kuukausi', sd) });
    },
    function () { // T11 [SVG] 讀月曆：第一個星期 X 是幾日
      var m = H.ri(3, 11), sd = H.ri(0, 6), targetDow = H.ri(0, 6);
      var firstDay = 1 + ((targetDow - sd + 7) % 7);
      return H.mkQ(1, 'Katso alla olevaa ' + m + ' . kuukauden kalenteria: monesko päivä tämän kuukauden ensimmäinen ' + DOWS[targetDow] + ' on?',
        firstDay + ' . päivä', [(firstDay + 7) + ' . päivä', (firstDay + 1) + ' . päivä', (firstDay === 1 ? 2 : firstDay - 1) + ' . päivä'],
        'Katso ' + DOWS[targetDow] + ' -sarakkeen ylin päivämäärä: se on ' + firstDay + ' . päivä.',
        { mode: 'fill', svg: H.SVG1.miniCal(m + ' . kuukausi', sd) });
    },
    function () { // T12 兩星期／一星期零幾天共多少天
      var extra = H.ri(1, 5), tot = 7 + extra;
      return H.mkQ(1, 'Välituntinäyttely kestää 1 viikon ja ' + extra + ' päivää. Kuinka monta päivää se kestää yhteensä?',
        tot + ' päivää', [(extra + 5) + ' päivää', (tot + 1) + ' päivää', (tot - 1) + ' päivää'],
        '1 viikko = 7 päivää, 7 + ' + extra + ' = ' + tot + ' päivää.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 下星期同一天加 7 天（非加 6 或 10！）
      var m = H.ri(3, 10), sd = H.ri(0, 6), d1 = H.ri(2, 7);
      var dow = (sd + d1 - 1) % 7, d2 = d1 + 7;
      return H.mkQ(2, 'Katso alla olevaa kalenteria: ' + m + ' . kuukauden ' + d1 + ' . päivä on ' + DOWS[dow] + '. Seuraava ' + DOWS[dow] + ' on ' + m + ' . kuukauden monesko päivä?',
        d2 + ' . päivä', [(d1 + 6) + ' . päivä', (d1 + 8) + ' . päivä', (d1 + 10) + ' . päivä'],
        'Jokainen viikko lisää 7 päivää: ' + d1 + ' + 7 = ' + d2 + ' . päivä (älä lisää vahingossa 6 tai 10!).',
        { mode: 'fill', trap: 'Ensi viikkoa laskettaessa lisätään virheellisesti 6 tai 10 päivää', svg: H.SVG1.miniCal(m + ' . kuukausi', sd) });
    },
    function () { // T14 [陷阱] 昨天是星期 X，問明天是星期幾（跨過今天！）
      var yest = H.ri(0, 6), today = (yest + 1) % 7, tom = (yest + 2) % 7;
      return H.mkQ(2, '[Eilen] oli ' + DOWS[yest] + '. Mikä viikonpäivä on [huomenna]?',
        DOWS[tom], [DOWS[today], DOWS[(yest + 3) % 7], DOWS[(yest + 6) % 7]],
        'Eilen oli ' + DOWS[yest] + ' → tänään on ' + DOWS[today] + ' → huomenna on ' + DOWS[tom] + ' (älä vastaa lisäämällä vain 1 päivä eli tänään!).',
        { mode: 'mc', trap: 'Eilisestä huomiseen kysyttäessä unohdetaan tämä päivä' });
    },
    function () { // T15 [陷阱] 明天是星期 X，問昨天是星期幾
      var tom = H.ri(0, 6), today = (tom + 6) % 7, yest = (tom + 5) % 7;
      return H.mkQ(2, '[Huomenna] on ' + DOWS[tom] + '. Mikä viikonpäivä oli [eilen]?',
        DOWS[yest], [DOWS[today], DOWS[(tom + 1) % 7], DOWS[(tom + 4) % 7]],
        'Huomenna on ' + DOWS[tom] + ' → tänään on ' + DOWS[today] + ' → eilen oli ' + DOWS[yest] + ' (täytyy laskea 2 päivää taaksepäin!).',
        { mode: 'mc', trap: 'Huomisesta eiliseen kysyttäessä lasketaan taaksepäin vain 1 päivä' });
    },
    function () { // T16 [陷阱] 二月天數特別少（平年 28 天／閏年 29 天）
      var isLeap = H.ri(0, 1) === 1;
      return H.mkQ(2, (isLeap ? 'Karkausvuosi' : 'Tavallinen vuosi') + ': kuinka monta päivää helmikuussa on?',
        (isLeap ? '29 päivää' : '28 päivää'), [(isLeap ? '28 päivää' : '29 päivää'), '30 päivää', '31 päivää'],
        'Helmikuu on lyhyin kuukausi; tavallisena vuonna siinä on 28 päivää ja karkausvuonna 29 päivää (ei koskaan 30 päivää!).',
        { mode: 'mc', trap: 'Luulee helmikuussa olevan 30 päivää tai sekoittaa tavallisen vuoden ja karkausvuoden' });
    },
    function () { // T17 [陷阱] 連續活動日數包含第一天（植樹／頭尾計算）
      var sd = H.ri(1, 3), dur = H.ri(3, 4), endDow = (sd + dur - 1) % 7;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Alkaen päivästä ' + DOWS[sd] + ' (mukaan lukien ' + DOWS[sd] + '), käydään uimassa ' + dur + ' päivää peräkkäin. Mikä viikonpäivä on viimeinen päivä?',
        DOWS[endDow], [DOWS[(sd + dur) % 7], DOWS[(sd + dur - 2 + 7) % 7], DOWS[(sd + dur + 1) % 7]],
        'Alkaen päivästä ' + DOWS[sd] + ' Kun 1. päivästä lasketaan päivä kerrallaan ' + dur + ' päivää, viimeinen päivä on ' + DOWS[endDow] + ' (varo, ettei saa suoraan lisätä ' + dur + '!)。',
        { mode: 'mc', trap: 'Peräkkäisissä päivissä ensimmäistä päivää ei laskettu mukaan' });
    },
    function () { // T18 [陷阱] 跨年月份（12 月的下個月是 1 月；1 月的上個月是 12 月）
      var askDec = H.ri(0, 1) === 1;
      if (askDec) {
        return H.mkQ(2, 'Mikä kuukausi tulee joulukuun jälkeen?',
          'Tammikuu', ['13. kuukausi', 'Marraskuu', 'Helmikuu'],
          'Vuodessa on vain 12 kuukautta, ja joulukuun jälkeen alkaa uuden vuoden tammikuu (13. kuukautta ei ole!).',
          { mode: 'mc', trap: 'Vastasi väärin 13. kuukausi joulukuun jälkeen' });
      }
      return H.mkQ(2, 'Mikä kuukausi on ennen tammikuuta?',
        'Joulukuu', ['0. kuukausi', 'Helmikuu', 'Marraskuu'],
        'Ennen tammikuuta on edellisen vuoden joulukuu (0. kuukautta ei ole!).',
        { mode: 'mc', trap: 'Vastasi väärin 0. kuukausi ennen tammikuuta' });
    },
    function () { // T19 [高階][SVG] 一個 31 天的月份最多有幾個某星期？
      var m = H.pick([1, 3, 5, 7, 8, 10]), sd = H.ri(0, 6);
      var askFive = H.ri(0, 1) === 1;
      var target = askFive ? sd : (sd + 4) % 7;
      var ans = askFive ? '5 lukua' : '4 lukua';
      return H.mkQ(3, m + ' . kuukaudessa on 31 päivää, ja 1. päivä on ' + DOWS[sd] + ' (katso kuva alla). Kuinka monta kertaa koko ' + m + ' . kuukaudessa on ' + DOWS[target] + '?',
        ans, [askFive ? '4 lukua' : '5 lukua', '3', '6 lukua'],
        'Lasketaan 1. päivästä aina +7 päivää: päivät 1, 8, 15, 22 ja 29 ovat kaikki ' + DOWS[sd] + ' (yhteensä 5), kun taas ' + DOWS[(sd + 4) % 7] + ' osuu päiville 5, 12, 19 ja 26 (yhteensä 4).',
        { mode: 'mc', trap: 'Edistynyt koko kuukauden kalenteripäättely (29./30./31. päivä tuo 5. kerran)', svg: H.SVG1.miniCal(m + ' . kuukausi', sd) });
    },
    function () { // T20 [高階] 後天／大前天兩步星期推算
      var d = H.ri(0, 6), k = H.ri(3, 4);
      var today = (d + 5) % 7; // 後天是 d → 今天是 d-2
      var ans = (today + k) % 7;
      var wr = pickOtherDows(ans, 3);
      return H.mkQ(3, 'Ylihuomenna on ' + DOWS[d] + '. Mikä viikonpäivä on ' + k + ' päivän kuluttua tästä päivästä?',
        DOWS[ans], wr,
        'Ylihuomenna on ' + DOWS[d] + ' -> mennään 2 päivää taaksepäin, jolloin tänään on ' + DOWS[today] + ', ja lisätään ' + k + ' päivää: saadaan ' + DOWS[ans] + '!',
        { mode: 'mc', trap: 'Laski suoraan ylihuomisesta eteenpäin selvittämättä ensin tätä päivää' });
    }
  ];

  // =========================================================================
  // 12. MATH-P1-12-SOLIDS：立體圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-12-SOLIDS'] = [
    function () { // T01 [SVG] 辨認角柱
      return H.mkQ(1, 'Mikä avaruuskappale on kuvassa?',
        'Särmiö', ['Lieriö', 'Pyramidi', 'Pallo'],
        'Ylä- ja alapohja ovat samanmuotoiset ja -kokoiset, ja sivut ovat tasaisia nelikulmioita. Tämä on särmiö.',
        { mode: 'mc', svg: H.SVG1.solidFig('prism') });
    },
    function () { // T02 [SVG] 辨認圓柱
      return H.mkQ(1, 'Mikä avaruuskappale on kuvassa?',
        'Lieriö', ['Särmiö', 'Kartio', 'Pallo'],
        'Ylä- ja alapohja ovat samankokoisia ympyröitä, ja keskiosa on kaareva pinta. Tämä on lieriö.',
        { mode: 'mc', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T03 [SVG] 辨認角錐
      return H.mkQ(1, 'Mikä avaruuskappale on kuvassa?',
        'Pyramidi', ['Särmiö', 'Kartio', 'Lieriö'],
        'Sillä on yksi kärki, ja kaikki pinnat ovat tasopintoja (sivut ovat kolmioita). Tämä on pyramidi.',
        { mode: 'mc', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T04 [SVG] 辨認圓錐
      return H.mkQ(1, 'Mikä avaruuskappale on kuvassa?',
        'Kartio', ['Pyramidi', 'Lieriö', 'Pallo'],
        'Sillä on yksi kärki, yksi ympyränmuotoinen pohja ja kaareva sivupinta. Tämä on kartio.',
        { mode: 'mc', svg: H.SVG1.solidFig('cone') });
    },
    function () { // T05 [SVG] 辨認球體
      return H.mkQ(1, 'Mikä avaruuskappale on kuvassa?',
        'Pallo', ['Lieriö', 'Kartio', 'Särmiö'],
        'Koko pinta on sileää kaarevaa pintaa, eikä siinä ole tasopintoja eikä kärkeä. Tämä on pallo.',
        { mode: 'mc', svg: H.SVG1.solidFig('sphere') });
    },
    function () { // T06 生活實物：球體
      var obj = H.pick(['koripallo', 'pingispallo', 'jalkapallo', 'lasikuula']);
      return H.mkQ(1, '"' + obj + '" muistuttaa muodoltaan eniten mitä avaruuskappaletta?',
        'Pallo', ['Lieriö', 'Kartio', 'Särmiö'],
        obj + ': se on joka suunnalta pyöreä, joten se on pallo.', { mode: 'mc' });
    },
    function () { // T07 生活實物：圓柱
      var obj = H.pick(['juomatölkki', 'vessapaperirulla', 'pyöreä sipsipurkki', 'pyöreä paristo']);
      return H.mkQ(1, '"' + obj + '" muistuttaa muodoltaan eniten mitä avaruuskappaletta?',
        'Lieriö', ['Särmiö', 'Kartio', 'Pallo'],
        obj + ': ylä- ja alapohja ovat ympyränmuotoisia tasopintoja ja keskiosa kaareva pinta, joten se on lieriö.', { mode: 'mc' });
    },
    function () { // T08 生活實物：角柱
      var obj = H.pick(['nenäliinalaatikko', 'kenkälaatikko', 'Rubikin kuutio', 'suorakulmainen tiili']);
      return H.mkQ(1, '"' + obj + '" muistuttaa muodoltaan eniten mitä avaruuskappaletta?',
        'Särmiö', ['Lieriö', 'Pyramidi', 'Kartio'],
        obj + ': kaikki pinnat ovat tasopintoja ja ylä- ja alapohja ovat samanlaiset, joten se on särmiö.', { mode: 'mc' });
    },
    function () { // T09 生活實物：圓錐
      var obj = H.pick(['jäätelötötterö', 'syntymäpäivähattu', 'liikennekartio', 'tonttulakki']);
      return H.mkQ(1, '"' + obj + '" muistuttaa muodoltaan eniten mitä avaruuskappaletta?',
        'Kartio', ['Pyramidi', 'Lieriö', 'Pallo'],
        obj + ': pohja on ympyrä ja yläpää on teräväkärkinen, joten se on kartio.', { mode: 'mc' });
    },
    function () { // T10 最容易向任意方向滾動的立體
      return H.mkQ(1, 'Kun pöydällä työnnetään kevyesti, mikä avaruuskappale vierii helpoimmin mihin tahansa suuntaan?',
        'Pallo', ['Särmiö', 'Pyramidi', 'Kuutio'],
        'Pallon koko pinta on kaarevaa pintaa eikä siinä ole tasopintoja, joten se vierii helpoimmin joka suuntaan.', { mode: 'mc' });
    },
    function () { // T11 全都是平面的立體
      var pickPrism = H.ri(0, 1) === 1;
      var ans = pickPrism ? 'Särmiö' : 'Pyramidi';
      return H.mkQ(1, 'Mikä seuraavista avaruuskappaleista koostuu pelkästään tasopinnoista eikä siinä ole lainkaan kaarevaa pintaa?',
        ans, ['Lieriö', 'Kartio', 'Pallo'],
        ans + ': kaikki pinnat ovat tasaisia tasopintoja; lieriössä, kartiossa ja pallossa on kaareva pinta.', { mode: 'mc' });
    },
    function () { // T12 圓柱有多少個平面
      return H.mkQ(1, 'Kuinka monta tasopintaa lieriössä on?',
        '2 kpl', ['1 kpl', '0', '3'],
        'Lieriössä on vain ylä- ja alapohjana yhteensä 2 ympyränmuotoista tasopintaa, ja keskellä on 1 kaareva pinta.', { mode: 'fill' });
    },
    function () { // T13 [SVG][陷阱] 圓柱既可疊起又可滾動
      return H.mkQ(2, 'Mikä seuraavista kuvan "lieriötä" koskevista väitteistä on oikein?',
        'Kun tasopinta laitetaan alle, sen päälle voi pinota vakaasti, ja kyljellään kaarevan pinnan varassa se voi vieriä',
        ['Se ei voi lainkaan vieriä, vaan sitä voi vain pinota', 'Se voi vain vieriä eikä pysy koskaan vakaasti pystyssä', 'Sillä on yksi terävä kärki'],
        'Lieriössä on 2 tasopintaa ja 1 kaareva pinta: pystyssä sitä voi pinota ja kyljellään se vierii!',
        { mode: 'mc', trap: 'Luulee, että lieriö voi vain vieriä tai vain pinota', svg: H.SVG1.solidFig('cylinder') });
    },
    function () { // T14 [SVG][陷阱] 角錐 vs 圓錐分別
      return H.mkQ(2, 'Sekä pyramidissa että kartiossa on yksi kärki, mutta kummassa avaruuskappaleessa ei ole lainkaan kaarevaa pintaa?',
        'Pyramidi', ['Kartio', 'Kummassakaan ei ole kaarevaa pintaa', 'Molemmissa on kaareva pinta'],
        'Pyramidin sivut ja pohja ovat kaikki tasopintoja; kartion sivupinta on kaareva pinta!',
        { mode: 'mc', trap: 'Sekoittaa, onko pyramidissa tai kartiossa kaarevaa pintaa', svg: H.SVG1.solidFig('pyramid') });
    },
    function () { // T15 [SVG][陷阱] 立體斜放／倒轉仍是原來的立體
      var pair = H.pick([
        ['Kartio', 'cone', 'Jos jäätelötötteröä (kartio) pidetään ylösalaisin kärki alaspäin'],
        ['Lieriö', 'cylinder', 'Jos juomatölkki (lieriö) asetetaan kyljelleen pöydälle'],
        ['Särmiö', 'prism', 'Jos nenäliinalaatikko (särmiö) asetetaan pystyasentoon']
      ]);
      var others = ['Särmiö', 'Lieriö', 'Kartio', 'Pallo'].filter(function (x) { return x !== pair[0]; });
      return H.mkQ(2, pair[2] + ', mikä avaruuskappale se nyt on?',
        pair[0], others,
        'Asennon muuttaminen ei muuta avaruuskappaleen muotoa, joten se on yhä ' + pair[0] + '!',
        { mode: 'mc', trap: 'Luulee avaruuskappaleen lajin muuttuvan, kun asentoa muutetaan', svg: H.SVG1.solidFig(pair[1]) });
    },
    function () { // T16 [陷阱] 球體有多少個平面？（0 個！）
      return H.mkQ(2, 'Kuinka monta tasopintaa pallossa on?',
        '0', ['1 kpl', '2 kpl', '4 lukua'],
        'Pallon koko pinta on kaarevaa pintaa eikä siinä ole yhtään tasopintaa, joten tasopintoja on 0!',
        { mode: 'mc', trap: 'Luulee virheellisesti pallon 1 kaarevaa pintaa 1 tasopinnaksi' });
    },
    function () { // T17 [陷阱] 疊高塔最底層哪一種不能穩穩承托？
      return H.mkQ(2, 'Lapsi haluaa rakentaa palikoista korkean tornin. Mikä seuraavista avaruuskappaleista sopii huonoiten alimmaksi kerrokseksi muiden palikoiden alle?',
        'Pallo', ['Kuutio (särmiö)', 'Suorakulmainen särmiö (särmiö)', 'Pystyssä oleva lieriö'],
        'Pallossa ei ole tasopintaa, joten alimmaisena se vierii pois eikä pysty tukemaan päällään olevia palikoita vakaasti!',
        { mode: 'mc', trap: 'Ei huomioinut, että tukipinnan täytyy olla tasopinta' });
    },
    function () { // T18 [陷阱] 圓柱和圓錐的共同特徵
      return H.mkQ(2, 'Mitä yhteistä "lieriöllä" ja "kartiolla" on?',
        'Molemmissa on ympyränmuotoinen pohja ja kaareva pinta',
        ['Molemmissa on terävä kärki', 'Molemmissa on 2 tasopintaa', 'Molemmat koostuvat kokonaan tasopinnoista'],
        'Lieriössä ja kartiossa molemmissa on kaareva pinta ja ympyränmuotoinen tasainen pohja (lieriössä on 2 pyöreää pohjaa eikä kärkeä, kartiossa on 1 pyöreä pohja ja 1 kärki).',
        { mode: 'mc', trap: 'Sekoittaa lieriön ja kartion yhteiset ominaisuudet' });
    },
    function () { // T19 [高階] 組合模型中點數「有曲面」的立體（過濾干擾項！）
      var nPrism = H.ri(3, 6), nPyr = H.ri(1, 3), nCyl = H.ri(2, 5), nCone = H.ri(1, 4), nSph = H.ri(1, 3);
      var curved = nCyl + nCone + nSph;
      var tot = nPrism + nPyr + curved;
      var name = H.pick(H.NAMES);
      return H.mkQ(3, name + ' käytti linnan rakentamiseen ' + nPrism + ' särmiötä, ' + nPyr + ' pyramidia, ' + nCyl + ' lieriötä, ' + nCone + ' kartiota ja ' + nSph + ' palloa. Kuinka monessa näistä avaruuskappaleista on kaareva pinta?',
        curved + ' kpl', [tot + ' kpl', (nCyl + nSph) + ' kpl', (nPrism + nPyr) + ' kpl'],
        'Kaareva pinta on lieriöllä, kartiolla ja pallolla: ' + nCyl + ' + ' + nCone + ' + ' + nSph + ' = ' + curved + ' kpl (särmiössä ja pyramidissa kaikki pinnat ovat tasopintoja, joten niitä ei lasketa mukaan!).',
        { mode: 'fill', trap: 'Edistynyt luokittelu: kartio jäi laskematta tai särmiö/pyramidi laskettiin virheellisesti mukaan' });
    },
    function () { // T20 [高階] 蒙眼摸立體推理（三維特徵配對）
      var riddles = [
        { clue: 'Sillä on 1 kärki, pohja on tasainen ympyrä ja sivupinta on kaareva', ans: 'Kartio', wr: ['Pyramidi', 'Lieriö', 'Pallo'] },
        { clue: 'Sillä ei ole kärkeä, siinä on 2 samankokoista ympyränmuotoista tasopintaa, ja kyljellään se vierii', ans: 'Lieriö', wr: ['Kartio', 'Särmiö', 'Pallo'] },
        { clue: 'Sillä on 1 kärki, kaikki pinnat tuntuvat tasopinnoilta eikä siinä ole lainkaan kaarevaa pintaa', ans: 'Pyramidi', wr: ['Kartio', 'Särmiö', 'Lieriö'] }
      ];
      var r = H.pick(riddles);
      return H.mkQ(3, 'Mysteerilaatikossa on yksi avaruuskappale. Leo tunnustelee sitä kädellään ja sanoo: "' + r.clue + '." Mikä avaruuskappale tämä on?',
        r.ans, r.wr,
        'Vihjeen "' + r.clue + '" perusteella voidaan päätellä, että tämä on varmasti ' + r.ans + '!',
        { mode: 'mc', trap: 'Edistynyt ominaisuuksien yhdistelypäättely' });
    }
  ];

  // =========================================================================
  // 13. MATH-P1-13-SHAPES2D：平面圖形（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-13-SHAPES2D'] = [
    function () { // T01 [SVG] 辨認三角形
      return H.mkQ(1, 'Mikä tasokuvio on alla olevassa kuvassa?',
        'Kolmio', ['Nelikulmio', 'Viisikulmio', 'Ympyrä'],
        'Kuvio muodostuu 3 suorasta viivasta ja siinä on 3 kulmaa, joten se on kolmio.',
        { mode: 'mc', svg: H.SVG1.shape2D('tri') });
    },
    function () { // T02 [SVG] 辨認四邊形
      return H.mkQ(1, 'Mikä tasokuvio on alla olevassa kuvassa?',
        'Nelikulmio', ['Kolmio', 'Viisikulmio', 'Kuusikulmio'],
        'Kuvio muodostuu 4 suorasta viivasta, joten se on nelikulmio.',
        { mode: 'mc', svg: H.SVG1.shape2D('quad') });
    },
    function () { // T03 [SVG] 辨認五邊形
      return H.mkQ(1, 'Laske suorien sivujen lukumäärä. Mikä tasokuvio on alla olevassa kuvassa?',
        'Viisikulmio', ['Nelikulmio', 'Kuusikulmio', 'Kolmio'],
        'Suoria sivuja lasketaan olevan 5, joten se on viisikulmio.',
        { mode: 'mc', svg: H.SVG1.shape2D('pent') });
    },
    function () { // T04 [SVG] 辨認六邊形
      return H.mkQ(1, 'Laske suorien sivujen lukumäärä. Mikä tasokuvio on alla olevassa kuvassa?',
        'Kuusikulmio', ['Viisikulmio', 'Nelikulmio', 'Kolmio'],
        'Suoria sivuja lasketaan olevan 6, joten se on kuusikulmio.',
        { mode: 'mc', svg: H.SVG1.shape2D('hex') });
    },
    function () { // T05 [SVG] 辨認圓形
      return H.mkQ(1, 'Mikä tasokuvio on alla olevassa kuvassa?',
        'Ympyrä', ['Pallo', 'Kolmio', 'Nelikulmio'],
        'Tämä on litteä ympyrä (huomaa: pallo on avaruuskappale, litteää kuviota kutsutaan ympyräksi).',
        { mode: 'mc', svg: H.SVG1.shape2D('circle') });
    },
    function () { // T06 多邊形有幾條直邊
      var p = H.pick([['Kolmio', 3], ['Nelikulmio', 4], ['Viisikulmio', 5], ['Kuusikulmio', 6]]);
      var wr = [3, 4, 5, 6].filter(function (n) { return n !== p[1]; }).map(function (n) { return n + ' sivua'; });
      return H.mkQ(1, 'Kuinka monta suoraa sivua kuviossa ' + p[0] + ' on?',
        p[1] + ' sivua', wr,
        p[0] + ': siinä on ' + p[1] + ' suoraa sivua.', { mode: 'fill' });
    },
    function () { // T07 由邊數定形狀名稱
      var p = H.pick([['Kolmio', 3], ['Nelikulmio', 4], ['Viisikulmio', 5], ['Kuusikulmio', 6]]);
      var wr = ['Kolmio', 'Nelikulmio', 'Viisikulmio', 'Kuusikulmio'].filter(function (s) { return s !== p[0]; });
      return H.mkQ(1, 'Suljetun tasokuvion muodostaa tasan ' + p[1] + ' suoraa viivaa. Mikä kuvio se on?',
        p[0], wr,
        ': siinä on ' + p[1] + ' suorasta viivasta muodostuva suljettu kuvio on ' + p[0] + '。', { mode: 'mc' });
    },
    function () { // T08 圓形有多少條直邊
      return H.mkQ(1, 'Kuinka monta suoraa sivua ympyrässä on?',
        '0 sivua', ['1 sivu', '2 sivua', '4 sivua'],
        'Ympyrää rajaa vain 1 suljettu kaareva viiva, eikä siinä ole suoria sivuja (0).', { mode: 'fill' });
    },
    function () { // T09 生活物件平面形狀配對
      var items = [
        ['Matkakortin pinta', 'Nelikulmio', ['Kolmio', 'Ympyrä', 'Viisikulmio']],
        ['Yhden euron kolikon pinta', 'Ympyrä', ['Nelikulmio', 'Kolmio', 'Kuusikulmio']],
        ['Kolmioviivaimen pinta', 'Kolmio', ['Nelikulmio', 'Ympyrä', 'Viisikulmio']],
        ['Hunajakennon yksi kenno', 'Kuusikulmio', ['Nelikulmio', 'Kolmio', 'Ympyrä']]
      ];
      var it = H.pick(items);
      return H.mkQ(1, '"' + it[0] + '": mikä on sen muoto?',
        it[1], it[2],
        it[0] + ' on muodoltaan ' + it[1] + '。', { mode: 'mc' });
    },
    function () { // T10 飲管圍多邊形
      var n = H.pick([3, 4, 5, 6]);
      var map = { 3: 'Kolmio', 4: 'Nelikulmio', 5: 'Viisikulmio', 6: 'Kuusikulmio' };
      var wr = ['Kolmio', 'Nelikulmio', 'Viisikulmio', 'Kuusikulmio'].filter(function (s) { return s !== map[n]; });
      return H.mkQ(1, 'Yhdistetään ' + n + ' suoraa pilliä päästä päähän suljetuksi kuvioksi. Mikä kuvio siitä muodostuu?',
        map[n], wr,
        n + ' suoraa pilliä tarkoittaa ' + n + ' suoraa sivua, joista muodostuu ' + map[n] + '。', { mode: 'mc' });
    },
    function () { // T11 釘板橡筋數頂點（角）
      var p = H.pick([['Kolmio', 3], ['Viisikulmio', 5], ['Kuusikulmio', 6]]);
      var wr = [3, 4, 5, 6].filter(function (x) { return x !== p[1]; }).map(function (x) { return x + ' kpl'; });
      return H.mkQ(1, 'Muodosta geolaudalla kuminauhalla ' + p[0] + ', montako kulmaa siinä yhteensä on?',
        p[1] + ' kpl', wr,
        p[0] + ' Pöydällä on ' + p[1] + ' sivua ja ' + p[1] + ' kulmaa.', { mode: 'fill' });
    },
    function () { // T12 區分平面圖形與立體圖形
      var ans = H.pick(['Viisikulmio', 'Kuusikulmio', 'Kolmio', 'Ympyrä']);
      return H.mkQ(1, 'Mikä seuraavista on tasokuvio (ei avaruuskappale)?',
        ans, ['Pallo', 'Lieriö', 'Pyramidi'],
        ans + ' on tasokuvio; pallo, lieriö ja pyramidi ovat kaikki avaruuskappaleita.', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 用立體底面印出平面圖形
      var cases = [
        ['Lieriö', 'cylinder', 'Ympyrä', ['Kolmio', 'Nelikulmio', 'Viisikulmio']],
        ['Kartio', 'cone', 'Ympyrä', ['Kolmio', 'Nelikulmio', 'Kuusikulmio']],
        ['Suorakulmainen särmiö (nelikulmainen särmiö)', 'prism', 'Nelikulmio', ['Ympyrä', 'Kolmio', 'Viisikulmio']]
      ];
      var c = H.pick(cases);
      return H.mkQ(2, 'Jos kappaleen "' + c[0] + '" tasainen pohja painetaan leimasintyynyyn ja leimataan valkoiselle paperille, mikä tasokuvio paperiin jää?',
        c[2], c[3],
        c[0] + ': sen pohja on muodoltaan ' + c[2] + ', joten leimattu kuvio on ' + c[2] + '!',
        { mode: 'mc', trap: 'Avaruuskappaleen nimen ja pohjan tasokuvion sekoittaminen', svg: H.SVG1.solidFig(c[1]) });
    },
    function () { // T14 [陷阱] 旋轉圖形形狀不變
      return H.mkQ(2, 'Neliötä käännetään vinoon (kärki ylöspäin). Onko se yhä nelikulmio?',
        'Kyllä, se on edelleen neliö (ja myös nelikulmio)',
        ['Ei, siitä tuli kolmio', 'Ei, siitä tuli viisikulmio', 'Ei, siitä tuli ympyrä'],
        'Kuvion kääntäminen ei muuta sivujen määrää eikä muotoa, joten se on edelleen neliö / nelikulmio!',
        { mode: 'mc', trap: 'Luulee, ettei vinossa oleva neliö ole enää neliö tai nelikulmio' });
    },
    function () { // T15 [陷阱] 沒有封閉（有缺口）不算多邊形
      return H.mkQ(2, 'Aino piirsi 4 suoraa viivaa, mutta kaksi niistä ei yhdisty toisiinsa (väliin jäi aukko). Onko tämä kuvio nelikulmio?',
        'Ei, koska kuvio ei ole suljettu',
        ['Kyllä, koska siinä on 4 suoraa viivaa', 'Kyllä, koska siinä on suorat sivut', 'Kyllä, se on viisikulmio'],
        'Monikulmion täytyy muodostua suorista viivoista, jotka yhdistyvät päästä päähän täysin suljetuksi kuvioksi. Jos siinä on aukko, se ei ole nelikulmio!',
        { mode: 'mc', trap: 'Unohtaa ehdon, että monikulmion täytyy olla suljettu' });
    },
    function () { // T16 [陷阱] 含曲線邊不算三角形／多邊形
      return H.mkQ(2, 'Pizzapalan muotoista kuviota (sektoria) rajaa "2 suoraa viivaa ja 1 kaareva viiva". Onko se kolmio?',
        'Ei, koska kaikkien kolmion sivujen täytyy olla suoria viivoja',
        ['Kyllä, koska siinä on tasan 3 sivua', 'Kyllä, se on nelikulmio', 'Kyllä, koska siinä on teräviä kulmia'],
        'Kolmion kaikkien 3 sivun täytyy olla suoria viivoja – jos yksikin on kaareva, kuvio ei ole kolmio!',
        { mode: 'mc', trap: 'Unohtaa, että monikulmion kaikkien sivujen täytyy olla suoria' });
    },
    function () { // T17 [陷阱] 兩個正方形拼在一起變什麼形？
      return H.mkQ(2, 'Jos 2 samankokoista neliötä laitetaan tiiviisti vierekkäin, mikä kuvio niiden ulkoreunasta muodostuu?',
        'Suorakulmio (nelikulmio)', ['Kahdeksankulmio', 'Kuusikulmio', 'Kolmio'],
        'Kun kaksi neliötä yhdistetään vierekkäin, ulkoreunassa on yhä vain 4 suoraa sivua: se on suorakulmio (nelikulmio), ei missään nimessä kahdeksankulmio!',
        { mode: 'mc', trap: 'Laskee sivut virheellisesti yhteen kahdeksankulmioksi' });
    },
    function () { // T18 [陷阱] 香港集合包容概念：正方形與長方形均屬四邊形
      return H.mkQ(2, 'Hongkongin alakoulun matematiikan luokittelun mukaan mikä seuraavista väitteistä on oikein?',
        'Sekä neliö että suorakulmio ovat nelikulmioita',
        ['Vain suorakulmio on nelikulmio, neliö ei ole', 'Vain neliö on nelikulmio, suorakulmio ei ole', 'Neliö, suorakulmio ja ympyrä ovat kaikki nelikulmioita'],
        'Jokainen 4 suoran viivan rajaama suljettu tasokuvio on nelikulmio, joten sekä neliö että suorakulmio ovat nelikulmioita!',
        { mode: 'mc', trap: 'Ei huomaa, että sekä neliö että suorakulmio ovat nelikulmioita' });
    },
    function () { // T19 [高階] 長方形紙剪去 1 隻角變成五邊形！
      return H.mkQ(3, 'Suorakulmion muotoisessa askartelupaperissa on aluksi 4 kulmaa. Jos siitä leikataan suoraan pois 1 pieni kulma, mikä kuvio jäljelle jäävästä isosta paperista tulee?',
        'Viisikulmio', ['Kolmio', 'Nelikulmio', 'Kuusikulmio'],
        'Kun 1 pieni kulma leikataan pois, syntyy 1 uusi vino sivu, jolloin sivuja on 4:n sijasta 5 – eli kuvio on viisikulmio!',
        { mode: 'mc', trap: 'Avaruudellinen hahmotus: luulee, että 1 kulman leikkaamisen jälkeen jää 3 kulmaa ja kolmio' });
    },
    function () { // T20 [高階] 數組合隱藏圖形（2 小拼 1 大 ＝ 3 個）
      var isSq = H.ri(0, 1) === 1;
      if (isSq) {
        return H.mkQ(3, 'Kaksi samanlaista pientä neliötä on piirretty tiiviisti vierekkäin (vasemmalla 1 ja oikealla 1 ruutu). Montako nelikulmiota kuviosta voi laskea yhteensä?',
          '3', ['2 kpl', '4 lukua', '1 kpl'],
          '1 pieni neliö vasemmalla + 1 pieni neliö oikealla + 1 suuri suorakulmio yhdessä = yhteensä 3 nelikulmiota!',
          { mode: 'fill', trap: 'Yhdistettyjen kuvioiden laskeminen: unohtaa laskea ulkoreunan muodostaman suuren nelikulmion' });
      }
      return H.mkQ(3, 'Suuren kolmion huipusta piirretään suora viiva alas kantaan, jolloin se jakautuu 2 pienempään kolmioon vasemmalle ja oikealle. Montako kolmiota kuviosta voi laskea yhteensä?',
        '3', ['2 kpl', '4 lukua', '1 kpl'],
        '1 pieni kolmio vasemmalla + 1 pieni kolmio oikealla + 1 suuri kokonainen kolmio = yhteensä 3 kolmiota!',
        { mode: 'fill', trap: 'Yhdistettyjen kuvioiden laskeminen: unohtaa laskea suuren ulkokolmion' });
    }
  ];

  // =========================================================================
  // 14. MATH-P1-14-LINES：直線與曲線（20 種題型）
  // =========================================================================
  B.P1['MATH-P1-14-LINES'] = [
    function () { // T01 [SVG] 辨認直線
      return H.mkQ(1, 'Millainen viiva alla olevassa kuvassa on?',
        'Suora viiva', ['Kaareva viiva', 'Ympyrä', 'Pyramidi'],
        'Tämä viiva on suora eikä kaarru, joten se on suora viiva.',
        { mode: 'mc', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T02 [SVG] 辨認曲線
      return H.mkQ(1, 'Millainen viiva alla olevassa kuvassa on?',
        'Kaareva viiva', ['Suora viiva', 'Neliö', 'Kolmio'],
        'Tämä viiva kaartuu, joten se on kaareva viiva.',
        { mode: 'mc', svg: H.SVG1.lineFig('curve') });
    },
    function () { // T03 [SVG] 同時有直線和曲線的圖形
      return H.mkQ(1, 'Katso alla olevaa puoliympyrän reunaviivaa. Millaisia viivoja siinä on?',
        'Sekä suoria että kaarevia viivoja', ['Vain suoria viivoja', 'Vain kaarevia viivoja', 'Ei lainkaan viivoja'],
        'Puoliympyrän alaosa on suora viiva ja yläosan kaari on kaareva viiva, joten siinä on sekä suora että kaareva viiva.',
        { mode: 'mc', svg: H.SVG1.lineFig('both') });
    },
    function () { // T04 畫直線的文具
      return H.mkQ(1, 'Mitä seuraavista koulutarvikkeista kannattaa käyttää avuksi, kun piirtää vihkoon suoran viivan?',
        'Viivotin', ['Pyöreä kolikko', 'Pyyhekumi', 'Teroitin'],
        'Viivottimen suoran reunan avulla voi piirtää suoran viivan.', { mode: 'mc' });
    },
    function () { // T05 生活物件找直線
      var straightObj = H.pick(['Kirjan suora reuna', 'Liitutaulun suora reuna', 'Suoraksi vedetty kengännauha', 'Ovenkarmin reuna']);
      return H.mkQ(1, 'Mikä seuraavista arkipäivän esimerkeistä muistuttaa eniten suoraa viivaa?',
        straightObj, ['Sateenkaari taivaalla', 'Pyöreä hulavanne', 'Kaarevan banaanin reuna'],
        straightObj + ' on suora eikä kaarru, joten se on esimerkki suorasta viivasta.', { mode: 'mc' });
    },
    function () { // T06 生活物件找曲線
      var curveObj = H.pick(['Sateenkaari taivaalla', 'Pyöreä hulavanne', 'Aaltoileva nauha', 'Banaanin reuna']);
      return H.mkQ(1, 'Mikä seuraavista arkipäivän esimerkeistä muistuttaa eniten kaarevaa viivaa?',
        curveObj, ['Viivottimen reuna', 'Matematiikan kirjan reuna', 'Kireälle vedetty kuminauha'],
        curveObj + ' on kaareva, joten se kuuluu kaareviin viivoihin.', { mode: 'mc' });
    },
    function () { // T07 圓形只有曲線
      return H.mkQ(1, 'Millaisia viivoja "ympyrän" reunaviivassa on?',
        'Vain kaarevia viivoja', ['Vain suoria viivoja', 'Sekä suoria että kaarevia viivoja', 'Vain 4 suoraa viivaa'],
        'Ympyrää rajaa 1 tasainen kaareva viiva, eikä siinä ole suoria viivoja.', { mode: 'mc' });
    },
    function () { // T08 三角形／正方形／長方形只有直線
      var shape = H.pick(['Kolmio', 'Neliö', 'Suorakulmio', 'Viisikulmio']);
      return H.mkQ(1, '"' + shape + '": millaisia viivoja sen reunaviivassa on?',
        'Vain suoria viivoja', ['Vain kaarevia viivoja', 'Sekä suoria että kaarevia viivoja', 'Ei suoria viivoja'],
        shape + ': kaikki sen sivut ovat suoria viivoja.', { mode: 'mc' });
    },
    function () { // T09 大楷字母只有直線
      var ch = H.pick(['A', 'E', 'F', 'H', 'L', 'T', 'Z']);
      return H.mkQ(1, 'Tavallinen iso kirjain "' + ch + '": millaisia viivoja siinä on?',
        'Vain suoria viivoja', ['Vain kaarevia viivoja', 'Sekä suoria että kaarevia viivoja', 'Vain ympyrä'],
        'Kirjaimessa ' + ch + ' kaikki viivat ovat suoria viivoja.', { mode: 'mc' });
    },
    function () { // T10 大楷字母只有曲線
      var ch = H.pick(['C', 'O', 'S']);
      return H.mkQ(1, 'Tavallinen iso kirjain "' + ch + '": millaisia viivoja siinä on?',
        'Vain kaarevia viivoja', ['Vain suoria viivoja', 'Sekä suoria että kaarevia viivoja', 'Vain 2 suoraa viivaa'],
        'Kirjaimessa ' + ch + ' koko muoto on kaareva, siinä on vain kaareva viiva.', { mode: 'mc' });
    },
    function () { // T11 阿拉伯數字線條分類
      var isCur = H.ri(0, 1) === 1;
      var num = isCur ? H.pick(['0', '3', '8']) : H.pick(['1', '4', '7']);
      return H.mkQ(1, 'Tavallinen numero "' + num + '": millaisia viivoja siinä on?',
        isCur ? 'Vain kaarevia viivoja' : 'Vain suoria viivoja',
        [isCur ? 'Vain suoria viivoja' : 'Vain kaarevia viivoja', 'Sekä suoria että kaarevia viivoja', 'Ei mitään viivaa'],
        'Numerossa ' + num + (isCur ? ' kaikki viivat ovat kaarevia viivoja.' : ' kaikki viivat ovat suoria viivoja.'), { mode: 'mc' });
    },
    function () { // T12 兩點間直線最短
      var name = H.pick(H.NAMES);
      return H.mkQ(1, name + ' Kotoa kouluun on kaksi tietä: tie A on suora viiva ja tie B on mutkitteleva kaareva viiva. Kumpi tie on lyhyempi?',
        'Tie A (suora viiva on lyhyempi)', ['Tie B (kaareva viiva on lyhyempi)', 'Molemmat tiet ovat yhtä pitkiä', 'Ei voida verrata'],
        'Kahden pisteen välinen suora viiva on aina lyhin matka!', { mode: 'mc' });
    },
    function () { // T13 [SVG][陷阱] 斜放的線仍是直線！
      return H.mkQ(2, 'Alla olevan kuvan viiva on vinossa (se ei ole vaaka- eikä pystysuorassa). Millainen viiva se on?',
        'Suora viiva', ['Kaareva viiva', 'Puoliksi suora ja puoliksi kaareva viiva', 'Ympyränkaari'],
        'Niin kauan kuin viiva itsessään on suora eikä kaarru, se on suora viiva – olipa se vaakasuorassa, pystysuorassa tai vinossa!',
        { mode: 'mc', trap: 'Luulee, ettei vino viiva ole suora viiva', svg: H.SVG1.lineFig('straight') });
    },
    function () { // T14 [陷阱] 同時有直線和曲線的大楷字母
      var ch = H.pick(['B', 'D', 'P', 'R']);
      return H.mkQ(2, 'Tavallinen iso kirjain "' + ch + '": millaisia viivoja siinä on?',
        'Sekä suoria että kaarevia viivoja', ['Vain kaarevia viivoja', 'Vain suoria viivoja', 'Vain 1 suora viiva'],
        'Kirjaimessa ' + ch + ' Vasemmalla on suora viiva ja oikealla kaareva viiva, joten siinä on molempia!',
        { mode: 'mc', trap: 'Ei huomaa suoraa osaa ja vastaa virheellisesti vain kaareva viiva' });
    },
    function () { // T15 [陷阱] 折線（Z 字形／閃電形）全部都是直線！
      return H.mkQ(2, 'Emma piirsi viivottimella salaman muotoisen Z-murtoviivan. Onko tässä kuviossa kaarevia viivoja?',
        'Ei ole, kaikki ovat suoria viivoja', ['On, koska siinä on mutkia', 'Kaikki ovat kaarevia viivoja', 'Siinä on 2 kaarevaa viivaa ja 1 suora viiva'],
        'Teräväkulmainen murtoviiva koostuu useista yhteen liittyvistä suorista viivoista, eikä siinä ole lainkaan kaarevia viivoja!',
        { mode: 'mc', trap: 'Pitää kulmikasta murtoviivaa virheellisesti kaarevana viivana' });
    },
    function () { // T16 [陷阱] 繩子放鬆 vs 拉緊的變化
      return H.mkQ(2, 'Pöydällä on aluksi aaltomaiseksi taipunut villalanka (kaareva viiva). Kun langan päistä vedetään se tiukasti suoraksi, millainen viiva siitä tulee?',
        'Suora viiva', ['Se on edelleen kaareva viiva', 'Ympyrä', 'Sekä suoria että kaarevia viivoja'],
        'Kun pehmeä lanka vedetään tiukasti suoraksi, kaareva viiva muuttuu suoraksi viivaksi!',
        { mode: 'mc', trap: 'Ei huomaa, että viivan tyyppi muuttuu esineen suoristamisen jälkeen' });
    },
    function () { // T17 [SVG][陷阱] 數半圓有幾條直線和幾條曲線
      return H.mkQ(2, 'Katso alla olevaa puoliympyrää. Montako suoraa viivaa ja montako kaarevaa viivaa sen reunaviivassa yhteensä on?',
        '1 suora viiva ja 1 kaareva viiva', ['0 suoraa viivaa ja 1 kaareva viiva', '2 suoraa viivaa ja 1 kaareva viiva', '1 suora viiva ja 2 kaarevaa viivaa'],
        'Puoliympyrän pohja on 1 suora viiva ja yläosan kaari on 1 käyrä viiva!',
        { mode: 'mc', trap: 'Puoliympyrän pohjan 1 suora viiva jäi laskematta', svg: H.SVG1.lineFig('both') });
    },
    function () { // T18 [陷阱] 操場跑道形（兩直道＋兩彎道）
      return H.mkQ(2, 'Koulun urheilukentän juoksuradalla on kaksi pitkää suoraa ja molemmissa päissä kaaret. Millaisista viivoista radan ulkoreuna koostuu?',
        '2 suoraa ja 2 käyrää viivaa', ['Vain 1 käyrä viiva', '4 suoraa viivaa', '1 suora viiva ja 1 kaareva viiva'],
        'Radan molemmat sivut ovat 2 suoraa viivaa ja molemmat päädyt ovat 2 käyrää viivaa, joten siinä on sekä suoria että käyriä viivoja!',
        { mode: 'mc', trap: 'Juoksurata sekoitettiin ympyrään, jossa on vain käyrä viiva' });
    },
    function () { // T19 [高階] 漢字筆畫純直線辨別
      var straightChar = H.pick(['Kymmenet', '工', '王', '土']);
      return H.mkQ(3, 'Mikä seuraavista kiinalaisista kirjoitusmerkeistä koostuu painettuna 【kokonaan suorista viivoista】 ilman yhtään kaarevaa viivaa?',
        '"' + straightChar + '"', ['”九”', '”心”', '”乙”'],
        '"' + straightChar + '” koostuu vain suorista vaaka- ja pystyviivoista, kun taas merkeissä ”九, 心, 乙” on kaarevia viivoja!',
        { mode: 'mc', trap: 'Vaativampi merkkien geometrinen tarkastelu' });
    },
    function () { // T20 [高階] 拱門外框（長方形上方接半圓，不計內部重疊邊！）
      return H.mkQ(3, 'Ikkunan 【ulkoreuna】 muodostuu saumattomasti kaari-ikkunaksi alaosan 1 suorakulmiosta ja yläosan 1 puoliympyrästä (liitoskohdassa ei ole viivaa). Kuinka monta suoraa ja kuinka monta käyrää viivaa tämän kaaren 【ulkoreunassa】 on yhteensä?',
        '3 suoraa ja 1 käyrä viiva', ['4 suoraa ja 1 käyrä viiva', '2 suoraa ja 2 käyrää viivaa', '3 suoraa ja 2 käyrää viivaa'],
        'Kaaren ulkoreunassa on vain vasen sivu, oikea sivu ja pohja, eli yhteensä 3 suoraa viivaa (suorakulmion yläsivu on sisäpuolella eikä kuulu ulkoreunaan), sekä yläosan 1 puoliympyrän kaari!',
        { mode: 'mc', trap: 'Vaativampi yhdistelmäkuvion ulkoreuna: piilossa oleva sisäsivu laskettiin virheellisesti 4. suoraksi viivaksi' });
    }
  ];

  // =========================================================================
  // 15. MATH-P1-15-POSITION：基本方向與相對位置（20 種題型）
  // =========================================================================
  var ROW_SETS = [
    ['omena', 'banaani', 'appelsiini', 'päärynä', 'viinirypäle'],
    ['kissa', 'koira', 'pupu', 'karhu', 'ankka'],
    ['Lyijykynä', 'Pyyhekumi', 'Viivotin', 'sakset', 'koulureppu'],
    ['bussi', 'taksi', 'raitiovaunu', 'pikkubussi', 'polkupyörä']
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
      return H.mkQ(1, 'Katso alla olevaa kuvaa. Mikä on 【vasemmanpuoleisimpana】?',
        items[0], [items[4], items[1], items[2]],
        'Lähimpänä ”← Vasen” -nuolta oleva ruutu on ” ' + items[0] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T02 [SVG] 最右邊是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Katso alla olevaa kuvaa. Mikä on 【oikeanpuoleisimpana】?',
        items[4], [items[0], items[3], items[2]],
        'Lähimpänä ”Oikea →” -nuolta oleva ruutu on ” ' + items[4] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T03 [SVG] 某物品的左邊是哪一個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = otherItems(items, k - 1);
      return H.mkQ(1, 'Katso alla olevaa kuvaa. Mikä on heti kohteen ” ' + items[k] + '” 【vasemmalla puolella】?',
        items[k - 1], wr,
        'Mikä neljästä luvusta ” ' + items[k] + '” yhden ruudun vasemmalle on ” ' + items[k - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T04 [SVG] 某物品的右邊是哪一個
      var items = pickRow(), k = H.ri(0, 3);
      var wr = otherItems(items, k + 1);
      return H.mkQ(1, 'Katso alla olevaa kuvaa. Mikä on heti kohteen ” ' + items[k] + '” 【oikealla puolella】?',
        items[k + 1], wr,
        'Mikä neljästä luvusta ” ' + items[k] + '” yhden ruudun oikealle on ” ' + items[k + 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T05 [SVG] 在 A 和 B 之間的是哪一個
      var items = pickRow(), k = H.ri(1, 3);
      var wr = otherItems(items, k);
      return H.mkQ(1, 'Katso alla olevaa kuvaa. Mikä on kohteiden ” ' + items[k - 1] + '” ja ” ' + items[k + 1] + '” 【välissä】?',
        items[k], wr,
        'Kohteiden ” ' + items[k - 1] + '” ja ” ' + items[k + 1] + '” välissä on ” ' + items[k] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T06 [SVG] 正中間的是哪一個
      var items = pickRow();
      return H.mkQ(1, 'Katso alla olevaa kuvaa. Mikä on 5 esineen 【keskellä】?',
        items[2], [items[1], items[3], items[0]],
        '5 esineen keskellä on 3. esine, eli ” ' + items[2] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T07 [SVG] 由左數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var wr = otherItems(items, n - 1);
      return H.mkQ(1, 'Katso alla olevaa kuvaa. Mikä on 【vasemmalta】 lukien ' + n + ' . esine?',
        items[n - 1], wr,
        'Vasemmalta oikealle laskien ' + n + ' . ruutu on ” ' + items[n - 1] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T08 [SVG] 由右數起第 N 個
      var items = pickRow(), n = H.ri(2, 4);
      var idx = 5 - n;
      var wr = otherItems(items, idx);
      return H.mkQ(1, 'Katso alla olevaa kuvaa. Mikä on 【oikealta】 lukien ' + n + ' . esine?',
        items[idx], wr,
        'Oikealta vasemmalle laskien ' + n + ' . ruutu on ” ' + items[idx] + '"。',
        { mode: 'mc', svg: H.SVG1.posRow(items) });
    },
    function () { // T09 上、中、下三層書架位置
      var books = H.pick([['satukirja', 'matematiikankirja', 'kuvakirja'], ['pehmolelu', 'rakennuspalikka', 'jalkapallo']]);
      var askTop = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Leluhyllyssä on kolme kerrosta: ” ' + books[0] + '” on kohteen ” ' + books[1] + '” yläpuolella ja kohteen ” ' + books[2] + '” on kohteen ” ' + books[1] + '” alapuolella. Mikä on 【 ' + (askTop ? 'ylimpänä' : 'alimpana') + ' 】?',
        askTop ? books[0] : books[2],
        [books[1], askTop ? books[2] : books[0], 'Yhtä korkeat'],
        'Järjestys ylhäältä alas on: ' + books[0] + ', ' + books[1] + ', ' + books[2] + '。', { mode: 'mc' });
    },
    function () { // T10 前後排隊順序
      var ps = [H.NAMES[0], H.NAMES[1], H.NAMES[2]];
      var askFront = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Lippujonossa ' + ps[0] + ' on henkilön ' + ps[1] + ' edellä ja henkilön ' + ps[2] + ' on henkilön ' + ps[1] + ' takana. Kuka on jonossa 【 ' + (askFront ? 'ensimmäisenä' : 'viimeisenä') + '】?',
        askFront ? ps[0] : ps[2], [ps[1], askFront ? ps[2] : ps[0], 'Ei voida päätellä'],
        'Järjestys edestä taakse on: ' + ps[0] + ' → ' + ps[1] + ' → ' + ps[2] + '。', { mode: 'mc' });
    },
    function () { // T11 [SVG] 某物品的左邊共有多少個
      var items = pickRow(), k = H.ri(1, 4);
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3).map(function (x) { return x + ' kpl'; });
      return H.mkQ(1, 'Katso alla olevaa kuvaa. Tarkastele kohdetta ” ' + items[k] + '”: kuinka monta esinettä on sen 【vasemmalla puolella】?',
        k + ' kpl', wr,
        'Laske kaikki ruudut kohteen ” ' + items[k] + '” vasemmalta puolelta (ilman sitä itseään), niitä on yhteensä ' + k + ' omenaa.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T12 [SVG] 某物品的右邊共有多少個
      var items = pickRow(), k = H.ri(0, 3), ans = 4 - k;
      var wr = [0, 1, 2, 3, 4].filter(function (x) { return x !== ans; }).slice(0, 3).map(function (x) { return x + ' kpl'; });
      return H.mkQ(1, 'Katso alla olevaa kuvaa. Tarkastele kohdetta ” ' + items[k] + '”: kuinka monta esinettä on sen 【oikealla puolella】?',
        ans + ' kpl', wr,
        'Laske kaikki ruudut kohteen ” ' + items[k] + '” oikealta puolelta (ilman sitä itseään), niitä on yhteensä ' + ans + ' omenaa.',
        { mode: 'fill', svg: H.SVG1.posRow(items) });
    },
    function () { // T13 [SVG][陷阱] 「由右數起」方向混淆陷阱
      var items = pickRow(), n = H.pick([2, 4]);
      var rightIdx = 5 - n, leftTrap = n - 1;
      var rest = items.filter(function (_, i) { return i !== rightIdx && i !== leftTrap; });
      return H.mkQ(2, 'Katso suunta tarkasti: katso alla olevaa kuvaa ja kerro, mikä on 【oikealta】 lukien ' + n + ' . esine?',
        items[rightIdx], [items[leftTrap], rest[0], rest[1]],
        'Laskeminen täytyy aloittaa oikeasta reunasta kohteesta ” ' + items[4] + '” (1. esine) ja laskea vasemmalle: ' + n + ' . esine on ” ' + items[rightIdx] + '” (älä laske vahingossa vasemmalta alkaen kohdetta ” ' + items[leftTrap] + '"!)。',
        { mode: 'mc', trap: 'Ohje ”oikealta lukien” jäi huomaamatta ja laskettiin tottumuksesta vasemmalta', svg: H.SVG1.posRow(items) });
    },
    function () { // T14 [SVG][陷阱] 逆向問句：「A 在誰的左邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k + 1, trapIdx = k - 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Lue kysymys tarkasti! Katso alla olevaa kuvaa: kohde ” ' + items[k] + '” on heti – minkä esineen 【vasemmalla puolella】?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '” on kohteen ” ' + items[ansIdx] + '” vasemmalla puolella (huomaa, ettei kysytä, mikä on kohteen ” ' + items[k] + '” vasemmalla puolella!).',
        { mode: 'mc', trap: 'Käänteinen lause ”Kenen vasemmalla puolella A on” sekoitettiin kysymykseen ”Kuka on A:n vasemmalla puolella”', svg: H.SVG1.posRow(items) });
    },
    function () { // T15 [SVG][陷阱] 逆向問句：「A 在誰的右邊？」
      var items = pickRow(), k = H.ri(1, 3);
      var ansIdx = k - 1, trapIdx = k + 1;
      var rest = items.filter(function (_, i) { return i !== ansIdx && i !== trapIdx && i !== k; });
      return H.mkQ(2, 'Lue kysymys tarkasti! Katso alla olevaa kuvaa: kohde ” ' + items[k] + '” on heti – minkä esineen 【oikealla puolella】?',
        items[ansIdx], [items[trapIdx], items[k], rest[0]],
        '"' + items[k] + '” on kohteen ” ' + items[ansIdx] + '” oikealla puolella (huomaa, ettei kysytä, mikä on kohteen ” ' + items[k] + '” oikealla puolella!).',
        { mode: 'mc', trap: 'Käänteinen lause ”Kenen oikealla puolella A on” sekoitettiin kysymykseen ”Kuka on A:n oikealla puolella”', svg: H.SVG1.posRow(items) });
    },
    function () { // T16 [陷阱] 排隊總人數（前面 a 人、後面 b 人 → 記得加上自己！）
      var name = H.pick(H.NAMES), a = H.ri(3, 7), b = H.ri(3, 7), tot = a + b + 1;
      return H.mkQ(2, 'Oppilaat jonottavat koulubussiin. Oppilaan ' + name + ' edessä on ' + a + ' henkeä ja takana ' + b + ' henkeä. Kuinka monta henkeä jonossa on 【yhteensä】?',
        tot + ' henkeä', [(a + b) + ' henkeä', (tot + 1) + ' henkeä', (a + b - 1) + ' henkeä'],
        'Edessä ' + a + ' henkeä + ' + name + ' itse 1 henki + takana ' + b + ' henkeä = ' + tot + ' henkeä (älä unohda laskea itseäsi mukaan!).',
        { mode: 'fill', trap: 'Jonon kokonaismäärää laskettaessa unohdettiin laskea mukaan jonottaja itse' });
    },
    function () { // T17 [陷阱] 排第 N 個 → 前面有 N－1 人！
      var name = H.pick(H.NAMES), n = H.ri(4, 9), ans = n - 1;
      return H.mkQ(2, 'Oppilaat jonottavat palkintojenjakoon. Edestä lukien oppilas ' + name + ' on sijalla ' + n + ' omenaa. ' + name + ' – kuinka monta oppilasta on hänen 【edessään】?',
        ans + ' lasta', [n + ' lasta', (n + 1) + ' lasta', (ans - 1) + ' lasta'],
        'on sijalla ' + n + ' . sija tarkoittaa, että hänet mukaan lukien on ' + n + ' oppilasta, joten edessä on ' + n + ' − 1 = ' + ans + ' oppilasta!',
        { mode: 'fill', trap: 'Sekoitettiin järjestysluku ”monesko” ja lukumäärä ”kuinka monta on edessä”' });
    },
    function () { // T18 [陷阱] 樓層上下移動（由 1 樓或 2 樓往上走 k 層）
      var startF = H.ri(2, 4), up = H.ri(2, 4), endF = startF + up;
      var name = H.pick(H.NAMES);
      return H.mkQ(2, name + ' Olit aluksi ' + startF + ' . kerroksessa ja nousit hissillä ' + up + ' kerrosta ylöspäin. Mihin kerrokseen saavuit nyt?',
        endF + ' . kerros', [(endF - 1) + ' . kerros', (endF + 1) + ' . kerros', Math.abs(startF - up) + ' . kerros'],
        ': siinä on ' + startF + ' . kerroksesta ylöspäin ' + up + ' kerrosta: ' + startF + ' + ' + up + ' = ' + endF + ' . kerros.',
        { mode: 'fill', trap: 'Kerrosten yhteen- tai vähennyslaskussa tehtiin virhe tai kerroksia jäi laskematta' });
    },
    function () { // T19 [高階] 排隊兩端重複計算（由左第 a、由右第 b → a ＋ b － 1！）
      var name = H.pick(H.NAMES), a = H.ri(4, 7), b = H.ri(3, 6), tot = a + b - 1;
      return H.mkQ(3, 'Lapsia on rivissä ryhmäkuvaa varten. Vasemmalta lukien ' + name + ' on sijalla ' + a + ' . ja oikealta lukien ' + name + ' on sijalla ' + b + ' . Kuinka monta lasta rivissä on 【yhteensä】?',
        tot + ' lasta', [(a + b) + ' lasta', (a + b + 1) + ' lasta', (tot - 1) + ' lasta'],
        name + ' laskettiin kahdesti (sekä vasemmalta että oikealta), joten ylimääräinen 1 kerta täytyy vähentää: ' + a + ' + ' + b + ' − 1 = ' + tot + ' lasta!',
        { mode: 'fill', trap: 'Vaativampi jonotehtävä: sama henkilö laskettiin kahdesti eikä vähennetty 1:tä' });
    },
    function () { // T20 [高階] 面對面左右相反！
      var hand = H.ri(0, 1) === 1 ? 'oikea käsi' : 'vasen käsi';
      var opp = hand === 'oikea käsi' ? 'vasemmalla puolella' : 'oikealla puolella';
      var same = hand === 'oikea käsi' ? 'oikealla puolella' : 'vasemmalla puolella';
      return H.mkQ(3, 'Opettaja seisoo 【kasvot kohti】 koko luokkaa ja tekee aamujumppaa. Opettajan nostama käsi on hänen 【 ' + hand + ' 】. Kummalla puolella opettajan nostama käsi on istuvista oppilaista katsottuna?',
        opp, [same, 'edessä', 'takana'],
        'Kun kaksi ihmistä on 【kasvotusten】, vasen ja oikea vaihtuvat päinvastaisiksi: opettajan ' + hand + ' on oppilaista katsottuna ' + opp + '!',
        { mode: 'mc', trap: 'Vaativampi avaruudellinen hahmottaminen: unohdettiin, että kasvotusten ollessa vasen ja oikea vaihtuvat' });
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
