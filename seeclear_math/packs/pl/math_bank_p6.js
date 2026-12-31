(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['pl']=r.LM_MATH_BANKS_BY_LANG['pl']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 6 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

/* ============================================================================
   LearnMore HK Primary Math Question Bank — Shared Engine & Vector SVG Kit
   嚴格遵守香港小學數學科擬題規範（香港繁體中文地道術語、60/30/10 比例、
   港式審題陷阱、約至最簡、完整教師詳解與無劇透考卷附圖）
   ============================================================================ */
(function (root) {
  'use strict';

  var NAMES = ['Janek', 'Zosia', 'Kacper', 'Maja', 'Filip', 'Hanna', 'Bartek', 'Oliwia', 'Michał', 'Julia', 'Piotr', 'Natalia', 'Adam', 'Lena', 'Tomasz', 'Alicja'];
  var ADULTS = ['Pani Nowak', 'Pan Kowalski', 'Pan Wiśniewski', 'Mama', 'Tata', 'Pani Kowalska', 'Ciocia Ewa', 'Pan Marek', 'Wujek Tomek', 'Pan Zieliński'];
  var SHOPS = ['sklep papierniczy', 'supermarket', 'sklep sportowy', 'księgarnia', 'sklep z zabawkami', 'dom towarowy', 'sklep z elektroniką', 'piekarnia', 'sklep z owocami', 'sklep odzieżowy'];
  var PLACES = ['szkoła', 'biblioteka', 'hala sportowa', 'park', 'stacja metra', 'dom kultury', 'basen', 'centrum handlowe', 'park rowerowy', 'przystań'];
  var ITEMS_STATIONERY = ['długopis', 'zeszyt', 'zakreślacz', 'linijka', 'piórnik', 'flamastry', 'teczka', 'gumka'];
  var ITEMS_SNACK = ['herbatnik', 'czekolada', 'sok', 'mleko', 'babeczka', 'bułka', 'jabłko', 'pomarańcza', 'lód na patyku', 'kanapka'];
  var ITEMS_SPORT = ['buty sportowe', 'plecak', 'piłka nożna', 'rakieta do badmintona', 'koszulka sportowa', 'bidon', 'kask rowerowy', 'okularki pływackie'];
  var CLUBS = ['chór', 'drużyna koszykówki', 'koło programowania', 'koło matematyczne', 'koło plastyczne', 'drużyna lekkoatletyczna', 'drużyna pływacka', 'koło szachowe'];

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
      return r ? (w + ' i ' + r + '/' + d) : String(w);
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
    return Number.isInteger(v) ? (v + ' zł') : (v.toFixed(1).replace(/\.0$/, '') + ' zł');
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
    var DIRS8 = ['północ', 'północny wschód', 'wschód', 'południowy wschód', 'południe', 'południowy zachód', 'zachód', 'północny zachód'];
    var SOLIDS8 = ['ostrosłup trójkątny', 'ostrosłup czworokątny', 'ostrosłup pięciokątny', 'ostrosłup sześciokątny', 'graniastosłup trójkątny', 'graniastosłup czworokątny', 'graniastosłup pięciokątny', 'graniastosłup sześciokątny'];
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
          cand = 'najpierw na ' + DIRS8[(i1 + guard) % 8] + ', a potem na ' + DIRS8[(i2 + guard + 1) % 8];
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
        '<text x="74" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Przed włożeniem</text>' +
        '<text x="74" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1E293B">dł. ' + L + ' cm × szer. ' + W + ' cm</text>' +
        '<text x="127" y="' + (y1 + 4) + '" font-size="10.5" font-weight="800" fill="#0369A1">' + h1 + ' cm</text>' +
        // 箭咀
        '<path d="M160 62 L182 62 M176 56 L183 62 L176 68" stroke="#64748B" stroke-width="2" fill="none"/>' +
        // 右箱：放入後
        '<rect x="196" y="24" width="96" height="74" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>' +
        '<rect x="197" y="' + y2 + '" width="94" height="' + (97 - y2) + '" fill="#7DD3FC" opacity="0.85"/>' +
        '<line x1="196" y1="' + y2 + '" x2="292" y2="' + y2 + '" stroke="#0284C7" stroke-width="1.8"/>' +
        '<ellipse cx="244" cy="84" rx="18" ry="10" fill="#64748B" stroke="#1E293B" stroke-width="1.4"/>' +
        '<text x="244" y="87" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">' + (labelObj || 'Przedmiot') + '</text>' +
        '<text x="244" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Po włożeniu (całkowicie zanurzony)</text>' +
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
            '<text x="105" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#DC2626">średnica ' + val + ' ' + u + '</text>'
          : '<line x1="105" y1="60" x2="151" y2="60" stroke="#0284C7" stroke-width="2"/>' +
            '<text x="128" y="53" text-anchor="middle" font-size="12" font-weight="800" fill="#0284C7">' + val + ' ' + u + '</text>') +
        '<text x="97" y="72" font-size="11" font-weight="800" fill="#1E293B">O</text>' +
      '</svg>';
    },

    // 3. 半圓 / 四分一圓 / 跑道
    semiOrTrack: function (kind, rOrD, straightLen, unit) {
      var u = unit || 'cm';
      if (kind === 'semi_d' || kind === 'semi_r') {
        var lbl = kind === 'semi_d' ? ('średnica ' + rOrD + ' ' + u) : ('promień ' + rOrD + ' ' + u);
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
        '<text x="140" y="18" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">prosta ' + straightLen + ' ' + u + '</text>' +
        '<text x="140" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">szer. (średnica) ' + rOrD + ' ' + u + '</text>' +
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
          '<text x="64" y="28" font-size="10.5" font-weight="800" fill="#DC2626">promień dużego koła ' + big + u + '</text>' +
        '</svg>';
      }
      return '<svg viewBox="0 0 180 120" width="168" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="44" y="14" width="84" height="84" fill="#CBD5E1" stroke="#1E293B" stroke-width="2"/>' +
        '<circle cx="86" cy="56" r="42" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/>' +
        '<text x="86" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">bok kwadratu ' + big + ' ' + u + '</text>' +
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
        '<text x="' + (x0 - 4) + '" y="14" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Droga (' + (dUnit || 'km') + ')</text>' +
        '<text x="' + (x0 + w / 2) + '" y="126" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">Czas (' + (tUnit || 'godz.') + ')</text>' +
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
          '<text x="' + (cx - 34) + '" y="' + (cy + 30) + '" font-size="12" font-weight="900" fill="#DC2626">kąt wklęsły a</text>' +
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Sprzedaż') + '</text>' +
      '</svg>';
    },

    // 10. 圓柱展開圖 / 立體截面
    cylinderNet: function (d, h) {
      return '<svg viewBox="0 0 260 118" width="245" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="52" y="34" width="144" height="50" fill="#E0F2FE" stroke="#1E293B" stroke-width="1.8"/>' +
        '<circle cx="124" cy="18" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<circle cx="124" cy="100" r="15" fill="#FEF3C7" stroke="#1E293B" stroke-width="1.6"/>' +
        '<line x1="109" y1="18" x2="139" y2="18" stroke="#DC2626" stroke-width="1.5"/>' +
        '<text x="148" y="21" font-size="10.5" font-weight="800" fill="#DC2626">średnica ' + d + ' cm</text>' +
        '<text x="204" y="63" font-size="10.5" font-weight="800" fill="#0F172A">wys. ' + h + ' cm</text>' +
        '<text x="124" y="63" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">ściana boczna (prostokąt)</text>' +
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
  root.LM_MATH_BANKS_BY_LANG = root.LM_MATH_BANKS_BY_LANG || {}; root.LM_MATH_BANKS_BY_LANG['pl'] = root.LM_MATH_BANKS_BY_LANG['pl'] || {};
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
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
      return H.mkQ(1, 'Oblicz: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q / 10), H.fmt(q * 10), H.fmt(q + 2)],
        'Pomnóż dzielną i dzielnik przez 10, aby otrzymać dzielenie liczb całkowitych: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數除以一位小數
      var d = H.pick([0.3, 0.6, 0.7, 0.9]);
      var q = H.rd(H.ri(12, 48) / 10, 1);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Oblicz: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(q), [H.fmt(q * 10), H.fmt(q / 10), H.fmt(H.rd(q + 0.5, 1))],
        'Przesuń przecinek o jedno miejsce w prawo w obu liczbach: ' + H.fmt(a * 10) + ' ÷ ' + H.fmt(d * 10) + ' = ' + H.fmt(q) + '。', { mode: 'fill' });
    },
    function () { // T03 小數除以兩位小數
      var d = H.pick([0.12, 0.15, 0.25, 0.35]);
      var q = H.ri(6, 28);
      var a = H.rd(d * q, 2);
      return H.mkQ(1, 'Oblicz: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', String(q), [H.fmt(q / 10), String(q * 10), String(q + 4)],
        'Dzielnik ma dwie cyfry po przecinku, więc pomnóż dzielną i dzielnik przez 100: ' + H.fmt(a * 100) + ' ÷ ' + H.fmt(d * 100) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 商中間補 0（小數除法常考位值）
      var d = H.pick([4, 5, 6, 8]);
      var q = H.rd(H.ri(2, 6) + H.ri(1, 9) / 100, 2); // e.g. 3.04
      var a = H.rd(d * q, 2);
      var noZero = H.fmt(Math.floor(q) + (Math.round((q % 1) * 100)) / 10, 1);
      return H.mkQ(1, 'Oblicz: ' + H.fmt(a) + ' ÷ ' + d + ' = ?', q.toFixed(2), [noZero, H.fmt(q * 10, 1), H.fmt(H.rd(q + 0.1, 2), 2)],
        'Gdy część dziesiąta nie mieści dzielnika, należy wpisać „0”; nie można pominąć tego miejsca i zapisać ' + noZero + ', poprawny iloraz to ' + q.toFixed(2) + '。', { mode: 'mc' });
    },
    function () { // T05 近似值（取至小數點後兩個位）
      var a = H.ri(11, 29);
      var d = H.pick([3, 6, 7]);
      if (a % d === 0) a += 1;
      var ans = (a / d).toFixed(2);
      var trunc = (Math.floor((a / d) * 100) / 100).toFixed(2);
      return H.mkQ(1, 'Oblicz ' + a + ' ÷ ' + d + ' (zaokrąglij wynik do dwóch miejsc po przecinku):', ans,
        [trunc === ans ? (Number(ans) + 0.01).toFixed(2) : trunc, (a / d).toFixed(1), (Number(ans) + 0.1).toFixed(2)],
        'Podziel do trzeciego miejsca po przecinku (' + (a / d).toFixed(3) + '), a następnie zaokrąglij do części setnych, otrzymując ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數四則混合（先除後加）
      var d = H.pick([0.5, 0.4, 0.8]);
      var q = H.ri(6, 18);
      var a = H.rd(d * q, 2);
      var b = H.rd(H.ri(15, 65) / 10, 1);
      var ans = H.rd(b + q, 1);
      return H.mkQ(1, 'Oblicz: ' + H.fmt(b) + ' + ' + H.fmt(a) + ' ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd((b + a) / d, 1)), H.fmt(H.rd(ans + 1, 1)), H.fmt(H.rd(q - b, 1))],
        'Zgodnie z kolejnością wykonywania działań (najpierw mnożenie i dzielenie, potem dodawanie i odejmowanie) najpierw oblicz ' + H.fmt(a) + ' ÷ ' + d + ' = ' + q + ', a po dodaniu ' + H.fmt(b) + ' daje ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T07 括號優先的小數混合運算
      var a = H.rd(H.ri(45, 95) / 10, 1);
      var b = H.rd(H.ri(11, 35) / 10, 1);
      var diff = H.rd(a - b, 1);
      var d = H.pick([0.2, 0.5]);
      var ans = H.rd(diff / d, 1);
      return H.mkQ(1, 'Oblicz: (' + H.fmt(a) + ' − ' + H.fmt(b) + ') ÷ ' + d + ' = ?', H.fmt(ans),
        [H.fmt(H.rd(a - b / d, 1)), H.fmt(H.rd(ans / 10, 2)), H.fmt(H.rd(diff * d, 2))],
        'Najpierw obliczamy w nawiasie ' + H.fmt(a) + ' − ' + H.fmt(b) + ' = ' + H.fmt(diff) + ', a następnie podziel przez ' + d + ' daje ' + H.fmt(ans) + '。', { mode: 'fill' });
    },
    function () { // T08 飲品平分應用（升）
      var nm = H.pick(H.NAMES);
      var cap = H.pick([0.25, 0.3, 0.35, 0.4]);
      var cups = H.ri(6, 15);
      var total = H.rd(cap * cups, 2);
      return H.mkQ(1, nm + ' Rozłóż ' + H.fmt(total) + ' L soku rozlano równo do szklanek o pojemności ' + cap + ' L każda. Ile pełnych szklanek można napełnić?',
        cups + ' szkl.', [(cups - 1) + ' szkl.', (cups + 2) + ' szkl.', (cups * 10) + ' szkl.'],
        'Działanie: ' + H.fmt(total) + ' ÷ ' + cap + ' = ' + cups + ' (szkl.).', { mode: 'word' });
    },
    function () { // T09 購買單價計算（港元）
      var nm = H.pick(H.ADULTS);
      var item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(4, 9);
      var unit = H.rd(H.ri(35, 125) / 10, 1);
      var total = H.rd(unit * qty, 1);
      return H.mkQ(1, nm + ' Jaki dzień wypada między: ' + H.pick(H.SHOPS) + ' Kupiono ' + qty + ' sztuk produktu (' + item + ', zapłacono łącznie ' + H.money(total) + ', średnio za jedną sztukę ' + item + ')?',
        H.money(unit), [H.money(unit + 0.5), H.money(unit * 10), H.money(H.rd(total - qty, 1))],
        'Cena jednostkowa = cena całkowita ÷ liczba sztuk = ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(unit) + '。', { mode: 'word' });
    },
    function () { // T10 絲帶剪段（整除）
      var lenEach = H.pick([0.45, 0.6, 0.75, 0.8]);
      var segs = H.ri(5, 14);
      var total = H.rd(lenEach * segs, 2);
      return H.mkQ(1, 'Na zajęciach technicznych jest wstążka o długości ' + H.fmt(total) + ' m. Tnie się ją na kawałki po ' + lenEach + ' m na kokardki. Ile kawałków można wyciąć?',
        segs + ' części', [(segs + 1) + ' części', (segs - 2) + ' części', (segs * 10) + ' części'],
        'Liczba kawałków = ' + H.fmt(total) + ' ÷ ' + lenEach + ' = ' + segs + ' (kawałków).', { mode: 'fill' });
    },
    function () { // T11 商的大小規律判斷（概念選擇）
      var a = H.rd(H.ri(24, 88) / 10, 1);
      return H.mkQ(1, 'Wynik którego z poniższych działań jest większy niż ' + H.fmt(a) + '?',
        H.fmt(a) + ' ÷ 0.8',
        [H.fmt(a) + ' ÷ 1.2', H.fmt(a) + ' × 0.8', H.fmt(a) + ' ÷ 2.5'],
        'Liczba dodatnia podzielona przez ułamek dziesiętny mniejszy od 1 (np. 0.8) daje iloraz większy od liczby wyjściowej; podzielenie przez liczbę większą od 1 lub pomnożenie przez liczbę mniejszą od 1 daje wynik mniejszy.', { mode: 'mc' });
    },
    function () { // T12 小數點等值變換（概念選擇）
      var a = H.rd(H.ri(14, 68) / 10, 1);
      var b = H.pick([0.12, 0.16, 0.24, 0.32]);
      return H.mkQ(1, 'Iloraz którego z poniższych działań jest równy ilorazowi „ ' + H.fmt(a) + ' ÷ ' + b + '”?',
        H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 100),
        [H.fmt(a * 10) + ' ÷ ' + H.fmt(b * 100), H.fmt(a * 100) + ' ÷ ' + H.fmt(b * 10), H.fmt(a) + ' ÷ ' + H.fmt(b * 100)],
        'Stałość ilorazu: dzielną i dzielnik należy pomnożyć przez tę samą liczbę (obie przez 100), aby iloraz pozostał taki sam.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 餘數邏輯（去尾法：最多可裝滿）＋ 問餘下多少（注意小數點位置！）
      var cap = H.pick([0.4, 0.6, 0.8]);
      var full = H.ri(6, 14);
      var rem = H.rd(H.pick([0.1, 0.2, 0.3]), 1);
      if (rem >= cap) rem = 0.2;
      var total = H.rd(cap * full + rem, 2);
      return H.mkQ(2, H.pick(H.ADULTS) + ' Rozłóż ' + H.fmt(total) + ' L mleka sojowego rozlewa się do butelek po ' + cap + ' L. Ile maksymalnie pełnych butelek można napełnić i ile L mleka sojowego zostanie?',
        full + ' but., zostanie ' + H.fmt(rem) + ' L',
        [full + ' but., zostanie ' + H.fmt(rem * 10) + ' L', (full + 1) + ' but., zostanie 0 L', (full - 1) + ' but., zostanie ' + H.fmt(H.rd(rem + cap, 1)) + ' L'],
        'Zaokrąglenie w dół daje maksymalnie ' + full + ' but.; częsty błąd: po zamianie na liczby całkowite zapomina się o przywróceniu przecinka w reszcie i błędnie pisze resztę ' + H.fmt(rem * 10) + ' L! Poprawna reszta to ' + H.fmt(total) + ' − ' + cap + ' × ' + full + ' = ' + H.fmt(rem) + ' L.',
        { mode: 'mc', trap: 'Przywracanie przecinka w reszcie z dzielenia ułamków dziesiętnych' });
    },
    function () { // T14 餘數邏輯（進一法：最少需要多少個盒）
      var cap = H.pick([0.45, 0.6, 0.75]);
      var full = H.ri(5, 11);
      var extra = H.rd(cap * 0.4, 2);
      var total = H.rd(cap * full + extra, 2);
      var need = full + 1;
      return H.mkQ(2, 'W supermarkecie ' + H.fmt(total) + ' kg orzechów pakuje się do torebek. Każda torebka mieści maksymalnie ' + cap + ' kg. Ile co najmniej torebek potrzeba, aby zapakować wszystkie orzechy?',
        need + ' szt.', [full + ' szt.', (need + 1) + ' szt.', (full - 1) + ' szt.'],
        H.fmt(total) + ' ÷ ' + cap + ' = ' + full + ' tor. i zostaje ' + H.fmt(extra) + ' kg; na pozostałe orzechy potrzebna jest jeszcze 1 torebka (zaokrąglenie w górę), więc potrzeba co najmniej ' + need + ' jabłek.',
        { mode: 'word', trap: 'Logika reszty: zaokrąglenie w górę' });
    },
    function () { // T15 單位混用陷阱（升與毫升 / 米與厘米）
      var totalL = H.rd(H.ri(18, 42) / 10, 1);
      var cupMl = H.pick([200, 250, 300]);
      var full = Math.floor((totalL * 1000) / cupMl);
      return H.mkQ(2, H.pick(H.NAMES) + ' W dużym dzbanku jest ' + H.fmt(totalL) + ' L mrożonej herbaty cytrynowej. Jeśli do każdej szklanki wleje się ' + cupMl + ' mL, ile pełnych szklanek można maksymalnie napełnić?',
        full + ' szkl.', [Math.floor(totalL / cupMl) + ' szkl.', (full + 1) + ' szkl.', (full * 10) + ' szkl.'],
        'Najpierw należy ujednolicić jednostki: ' + H.fmt(totalL) + ' L = ' + Math.round(totalL * 1000) + ' mL (lub ' + cupMl + ' mL = ' + (cupMl / 1000) + ' L), a następnie podzielić i wziąć część całkowitą: ' + full + ' szkl.',
        { mode: 'fill', trap: 'Mieszanie jednostek L i mL' });
    },
    function () { // T16 隱藏數量陷阱（一打 / 半打 ＋ 找回）
      var nm = H.pick(H.NAMES);
      var unit = H.rd(H.ri(22, 48) / 10, 1);
      var cost = H.rd(unit * 12, 1);
      var pay = Math.ceil(cost / 50) * 50;
      if (pay === cost) pay += 50;
      var change = H.rd(pay - cost, 1);
      return H.mkQ(2, nm + ' kupuje tuzin takich samych długopisów, płaci banknotem ' + pay + ' zł, a sprzedawca wydaje reszty ' + H.money(change) + '. Ile średnio kosztuje jeden długopis? (Zapisz działanie z nawiasami)',
        H.money(unit), [H.money(H.rd(pay / 12, 1)), H.money(H.rd(cost / 6, 1)), H.money(H.rd(unit + 1, 1))],
        'Ukryta liczba „tuzin = 12 szt.”. Działanie: (' + pay + ' − ' + H.fmt(change) + ') ÷ 12 = ' + H.fmt(cost) + ' ÷ 12 = ' + H.money(unit) + '。',
        { mode: 'word', trap: 'Ukryta liczba (tuzin = 12) + reszta' });
    },
    function () { // T17 逆向倍數比較（A 是 B 的 1.5/2.5 倍，求 B）
      var p = H.pickTwo(H.NAMES);
      var mult = H.pick([1.5, 2.5, 1.2, 1.6]);
      var b = H.rd(H.ri(15, 40) / 10, 1);
      var a = H.rd(b * mult, 2);
      return H.mkQ(2, p[0] + ' ma zapisaną wagę swojego bagażu: ' + H.fmt(a) + ' kg, czyli waga bagażu (właściciel: ' + p[1] + ') pomnożona przez ' + mult + ' razy. ' + p[1] + ' – ile kg waży ten bagaż?',
        H.fmt(b) + ' kg', [H.fmt(H.rd(a * mult, 2)) + ' kg', H.fmt(H.rd(a - mult, 2)) + ' kg', H.fmt(H.rd(b + 1, 1)) + ' kg'],
        'Odwrotne porównanie krotności: znana jest większa wartość (' + H.fmt(a) + ') i jest ona większa od mniejszej wartości razy ' + mult + ' ; aby obliczyć mniejszą wartość, należy podzielić: ' + H.fmt(a) + ' ÷ ' + mult + ' = ' + H.fmt(b) + ' kg (nie mnóż automatycznie, gdy widzisz słowo „razy”!).',
        { mode: 'fill', trap: 'Odwrotne porównanie krotności' });
    },
    function () { // T18 多餘資訊干擾（價目表混入無關項目）
      var nm = H.pick(H.NAMES);
      var each = H.rd(H.ri(35, 75) / 10, 1);
      var qty = H.ri(4, 8);
      var total = H.rd(each * qty, 1);
      var extraPrice = H.rd(H.ri(125, 245) / 10, 1);
      return H.mkQ(2, 'W cukierni każda paczka ciastek waży 0.25 kg, a pudełko czekoladek kosztuje ' + H.money(extraPrice) + '。' + nm + ' Kupiono ' + qty + ' paczek ciastek zapłacono łącznie ' + H.money(total) + '. Ile średnio kosztuje jedna paczka ciastek?',
        H.money(each), [H.money(H.rd(total / 0.25, 1)), H.money(H.rd((total + extraPrice) / qty, 1)), H.money(H.rd(each + 0.5, 1))],
        '„0.25 kg” oraz „cena czekoladek” to zbędne informacje. Podziel bezpośrednio kwotę całkowitą przez liczbę paczek: ' + H.fmt(total) + ' ÷ ' + qty + ' = ' + H.money(each) + '。',
        { mode: 'fill', trap: 'Zbędna informacja w treści zadania' });
    },

    // --- Stage 3: 2 種高階思維／呈分試挑戰 ---
    function () { // T19 比較兩款包裝「哪款較划算」（單價比較＋節省金額）
      var priceA = H.rd(H.ri(18, 28) * 1.2, 1); // 6盒裝
      var unitA = H.rd(priceA / 6, 2);
      var unitB = H.rd(unitA - H.pick([0.3, 0.4, 0.5]), 2);
      var priceB = H.rd(unitB * 8, 2);
      var diff = H.rd(unitA - unitB, 2);
      return H.mkQ(3, 'W supermarkecie sprzedawane są dwa zestawy mleka tej samej marki: zestaw A (6 kartonów) kosztuje ' + H.money(priceA) + ', a zestaw B (8 kartonów) kosztuje ' + H.money(priceB) + '. Wybierając tańszy zestaw, ile złotych można zaoszczędzić średnio na jednym kartonie?',
        H.money(diff), [H.money(H.rd(Math.abs(priceB - priceA), 2)), H.money(unitB), H.money(H.rd(diff * 2, 2))],
        'Zestaw A za karton: ' + H.fmt(priceA) + ' ÷ 6 = ' + H.money(unitA) + '; zestaw B za karton: ' + H.fmt(priceB) + ' ÷ 8 = ' + H.money(unitB) + '; oszczędność na kartonie: ' + H.fmt(unitA) + ' − ' + H.fmt(unitB) + ' = ' + H.money(diff) + '。',
        { mode: 'word', trap: 'Porównanie cen jednostkowych różnych opakowań' });
    },
    function () { // T20 兩段式餘料再分裝（先扣已用再除）
      var nm = H.pick(H.ADULTS);
      var total = H.rd(H.ri(52, 88) / 10, 1);
      var used = H.rd(H.ri(12, 24) / 10, 1);
      var rem = H.rd(total - used, 1);
      var pack = 0.4;
      var bags = Math.floor(rem / pack + 1e-9);
      var left = H.rd(rem - bags * pack, 2);
      return H.mkQ(3, nm + ' miała na początku ' + H.fmt(total) + ' kg mąki. Po zużyciu na ciasto ' + H.fmt(used) + ' kg mąki, pozostałą ilość rozdzielono do małych torebek po 0.4 kg. Ile maksymalnie małych torebek można napełnić i ile kg mąki zostanie?',
        bags + ' małych tor., zostanie ' + H.fmt(left) + ' kg',
        [(bags + 1) + ' małych tor., zostanie 0 kg', bags + ' małych tor., zostanie ' + H.fmt(H.rd(left * 10, 1)) + ' kg', Math.floor(total / pack) + ' małych tor., zostanie ' + H.fmt(left) + ' kg'],
        'Najpierw odejmij zużytą ilość: ' + H.fmt(total) + ' − ' + H.fmt(used) + ' = ' + H.fmt(rem) + ' kg; następnie podziel: ' + H.fmt(rem) + ' ÷ 0.4 = ' + bags + ' tor. i zostaje ' + H.fmt(left) + ' kg.',
        { mode: 'word', trap: 'Najpierw odejmowanie, potem dzielenie + przywracanie przecinka w reszcie' });
    }
  ];

  // =========================================================================
  // 02. MATH-P6-02-PCT1：百分數認識及與小數、分數互化（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-02-PCT1'] = [
    function () { // T01 兩位百分數化小數
      var p = H.pick([18, 24, 36, 45, 62, 78, 84, 95]);
      return H.mkQ(1, 'Rozłóż ' + p + '% zamień na ułamek dziesiętny:', H.fmt(p / 100, 2), [H.fmt(p / 10, 1), H.fmt(p / 1000, 3), String(p)],
        'Usuń znak „%” i przesuń przecinek o dwa miejsca w lewo: ' + p + '% = ' + H.fmt(p / 100, 2) + '。', { mode: 'fill' });
    },
    function () { // T02 小數化百分數
      var d = H.pick([0.15, 0.34, 0.56, 0.72, 0.85, 0.92]);
      return H.mkQ(1, 'Zamień ułamek dziesiętny ' + d + ' zamień na procenty:', Math.round(d * 100) + '%', [H.fmt(d * 10) + '%', Math.round(d * 1000) + '%', d + '%'],
        'Przesuń przecinek o dwa miejsca w prawo i dopisz znak „%”: ' + d + ' × 100% = ' + Math.round(d * 100) + '%。', { mode: 'fill' });
    },
    function () { // T03 常見分數化百分數
      var pair = H.pick([[1, 4, 25], [3, 4, 75], [2, 5, 40], [3, 5, 60], [4, 5, 80], [3, 20, 15], [7, 20, 35], [9, 25, 36]]);
      return H.mkQ(1, 'Zamień ułamek ' + pair[0] + '/' + pair[1] + ' zamień na procenty:', pair[2] + '%',
        [(pair[2] + 5) + '%', (pair[0] * 10) + '%', (100 - pair[2]) + '%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + pair[2] + '%。', { mode: 'fill' });
    },
    function () { // T04 百分數化最簡分數
      var p = H.pick([15, 24, 35, 45, 64, 72, 85]);
      var ans = H.frac(p, 100);
      return H.mkQ(1, 'Rozłóż ' + p + '% zamień na ułamek zwykły (wynik skróć do postaci nieskracalnej):', ans,
        [p + '/100', H.frac(100 - p, 100), p + '/10'],
        p + '% = ' + p + '/100, podziel licznik i mianownik przez NWD ' + H.gcd(p, 100) + ', po skróceniu otrzymujemy ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 八分之幾化百分數（必背 12.5% 倍數）
      var n = H.pick([1, 3, 5, 7]);
      var pct = H.rd((n * 100) / 8, 1);
      return H.mkQ(1, 'Zamień ułamek ' + n + '/8 zamień na procenty:', H.fmt(pct) + '%',
        [(n * 12) + '%', H.fmt(pct + 10) + '%', H.fmt(pct / 10, 2) + '%'],
        'Pamiętaj, że 1/8 = 12.5%, więc ' + n + '/8 = ' + n + ' × 12.5% = ' + H.fmt(pct) + '%。', { mode: 'mc' });
    },
    function () { // T06 帶分數化百分數（大於 100%）
      var w = H.ri(1, 3);
      var pair = H.pick([[1, 4, 25], [1, 2, 50], [3, 4, 75], [2, 5, 40], [3, 5, 60]]);
      var pct = w * 100 + pair[2];
      return H.mkQ(1, 'Zamień liczbę mieszaną ' + w + ' i ' + pair[0] + '/' + pair[1] + ' zamień na procenty:', pct + '%',
        [(w * 10 + pair[2]) + '%', pair[2] + '%', (pct + 10) + '%'],
        'Część całkowita ' + w + ' = ' + (w * 100) + '%, plus ' + pair[0] + '/' + pair[1] + ' = ' + pair[2] + '%, razem ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T07 大於 1 的小數化百分數
      var d = H.pick([1.05, 1.2, 1.35, 2.08, 2.4, 3.15]);
      var pct = Math.round(d * 100);
      return H.mkQ(1, 'Zamień ułamek dziesiętny ' + d + ' zamień na procenty:', pct + '%',
        [H.fmt(d * 10) + '%', (pct % 100) + '%', (pct * 10) + '%'],
        d + ' × 100% = ' + pct + '% (przesuń przecinek o dwa miejsca w prawo).', { mode: 'fill' });
    },
    function () { // T08 含小數的百分數化小數（例如 37.5%）
      var p = H.pick([12.5, 37.5, 62.5, 87.5, 4.5, 6.5]);
      var ans = H.fmt(p / 100, 4);
      return H.mkQ(1, 'Rozłóż ' + p + '% zamień na ułamek dziesiętny:', ans,
        [H.fmt(p / 10, 3), H.fmt(p / 1000, 5), String(p)],
        'Przesuń przecinek dziesiętny o dwa miejsca w lewo: ' + p + '% = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 百格圖陰影比例概念
      var shaded = H.ri(18, 86);
      return H.mkQ(1, 'Na siatce stu kwadratów złożonej ze 100 jednakowych kwadracików zamalowano ' + shaded + ' kwadracików. Jaki procent całej figury stanowi niezamalowana część?',
        (100 - shaded) + '%', [shaded + '%', (shaded - 10) + '%', (100 - shaded) + '/10'],
        'Zwróć uwagę na pytanie o „niezamalowaną część”: 100 − ' + shaded + ' = ' + (100 - shaded) + ' kwadracików, czyli stanowi to ' + (100 - shaded) + '%。', { mode: 'mc' });
    },
    function () { // T10 整數與百分數互化（1 = 100%）
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Z liczby całkowitej ' + k + ' zamienione na procent to:', (k * 100) + '%', [k + '%', (k * 10) + '%', (k * 1000) + '%'],
        '1 = 100%, więc ' + k + ' = ' + (k * 100) + '%。', { mode: 'mc' });
    },
    function () { // T11 百分數加減基本運算
      var a = H.ri(25, 65);
      var b = H.ri(12, 30);
      var ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + '% + ' + b + '% = ?', ans + '%', [(a - b) + '%', H.fmt(ans / 100, 2) + '%', (ans + 10) + '%'],
        'Gdy obie liczby są procentami, można dodać je bezpośrednio: ' + a + '% + ' + b + '% = ' + ans + '%。', { mode: 'fill' });
    },
    function () { // T12 1 減去百分數
      var p = H.pick([18, 27, 34, 46, 58, 63, 72]);
      return H.mkQ(1, 'Oblicz: 1 − ' + p + '% = ? (Podaj wynik w procentach)', (100 - p) + '%',
        [(p - 1) + '%', (90 - p) + '%', H.fmt((100 - p) / 100, 2) + '%'],
        'Najpierw zamień 1 na 100%, 100% − ' + p + '% = ' + (100 - p) + '%。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 個位百分數化小數（漏補十分位 0 的經典陷阱）
      var p = H.ri(2, 9);
      var ans = '0.0' + p;
      return H.mkQ(2, 'Ile to jest, jeśli jednocyfrowy procent „ ' + p + '%” zamienimy na ułamek dziesiętny?', ans,
        ['0.' + p, '0.00' + p, String(p)],
        'Częsta pułapka: ' + p + '% = ' + p + '/100 = 0.0' + p + ', nie przesuwaj tylko o jedno miejsce, zapisując błędnie 0. ' + p + '(0.' + p + ' to ' + (p * 10) + '%)。',
        { mode: 'mc', trap: 'Przesuwanie przecinka i dopisywanie 0 przy jednocyfrowych procentach' });
    },
    function () { // T14 小於 1% 的百分數化小數（例如 0.5% = 0.005）
      var p = H.pick([0.2, 0.4, 0.5, 0.8]);
      var ans = H.fmt(p / 100, 3);
      return H.mkQ(2, 'Rozłóż ' + p + '% zamień na ułamek dziesiętny:', ans,
        [H.fmt(p / 10, 2), String(p), H.fmt(p / 1000, 4)],
        'Przesuń przecinek o dwa miejsca w lewo: ' + p + '% = ' + ans + ' (nie zapisuj błędnie jako ' + H.fmt(p / 10, 2) + ')。',
        { mode: 'fill', trap: 'Zamiana procentu mniejszego niż 1% na ułamek dziesiętny z dopisaniem dwóch zer' });
    },
    function () { // T15 除不盡分數化百分數（以帶分數表示，約至最簡）
      var pair = H.pick([[1, 3, '33 i 1/3%'], [2, 3, '66 i 2/3%'], [1, 6, '16 i 2/3%'], [5, 6, '83 i 1/3%'], [1, 7, '14 i 2/7%']]);
      return H.mkQ(2, 'Zamień ułamek ' + pair[0] + '/' + pair[1] + ' zamień na procent (zapisz jako liczbę mieszaną i skróć ułamek do postaci nieskracalnej):', pair[2],
        ['33%', '66%', '16 i 4/6%'],
        pair[0] + '/' + pair[1] + ' × 100% = ' + (pair[0] * 100) + '/' + pair[1] + '% = ' + pair[2] + ' (część ułamkową trzeba skrócić do postaci nieskracalnej).',
        { mode: 'fill', trap: 'Zamiana ułamka zwykłego na procent w postaci skróconej liczby mieszanej' });
    },
    function () { // T16 分數、小數、百分數混合排序（全對才給分！）
      var pack = H.pick([
        { arr: ['0.62', '5/8', '60%'], sorted: '60% < 0.62 < 5/8', w1: '60% < 5/8 < 0.62', w2: '0.62 < 60% < 5/8', w3: '5/8 < 0.62 < 60%', note: 'Zamień wszystko na procenty: 60% < 62% < 62.5% (5/8)' },
        { arr: ['7/20', '38%', '0.308'], sorted: '0.308 < 7/20 < 38%', w1: '7/20 < 0.308 < 38%', w2: '0.308 < 38% < 7/20', w3: '38% < 7/20 < 0.308', note: 'Zamień wszystko na procenty: 30.8% < 35% (7/20) < 38%' },
        { arr: ['1.08', '1 1/5', '115%'], sorted: '1.08 < 115% < 1 i 1/5', w1: '1.08 < 1 i 1/5 < 115%', w2: '115% < 1.08 < 1 i 1/5', w3: '1 i 1/5 < 115% < 1.08', note: 'Zamień wszystko na procenty: 108% < 115% < 120% (1 i 1/5)' }
      ]);
      return H.mkQ(2, 'Zapisz słownie liczbę „ ' + pack.arr.join(', ') + '” w kolejności rosnącej (punkty tylko za całkowicie poprawną odpowiedź):', pack.sorted,
        [pack.w1, pack.w2, pack.w3], pack.note + ', a następnie uporządkuj je w pierwotnej postaci.',
        { mode: 'mc', trap: 'Porządkowanie ułamków, liczb dziesiętnych i procentów (punkty tylko za całość)' });
    },
    function () { // T17 含小數的百分數化最簡分數（例如 12.5% = 1/8, 37.5% = 3/8）
      var pair = H.pick([[12.5, '1/8'], [37.5, '3/8'], [62.5, '5/8'], [87.5, '7/8'], [2.5, '1/40'], [7.5, '3/40']]);
      return H.mkQ(2, 'Rozłóż ' + pair[0] + '% zamień na ułamek nieskracalny:', pair[1],
        [pair[0] + '/100', '1/4', '3/20'],
        pair[0] + '% = ' + (pair[0] * 10) + '/1000, po skróceniu licznika i mianownika otrzymujemy ' + pair[1] + '。',
        { mode: 'fill', trap: 'Rozszerzanie procentu dziesiętnego i skracanie ułamka' });
    },
    function () { // T18 概念判斷：哪一個數與指定值「不相等」（反問陷阱！）
      var pack = H.pick([
        { q: '3/4', eq: ['75%', '0.75', '15/20'], neq: '7.5%' },
        { q: '2/5', eq: ['40%', '0.4', '4/10'], neq: '0.04' },
        { q: '1 1/4', eq: ['125%', '1.25', '5/4'], neq: '12.5%' }
      ]);
      return H.mkQ(2, 'Która z poniższych liczb liczbie „ ' + pack.q + '” [NIE JEST RÓWNA]?', pack.neq, pack.eq,
        'Uważaj w treści na [NIE JEST RÓWNA]! ' + pack.eq.join(', ') + ' wszystkie są równe ' + pack.q + ', jedynie ' + pack.neq + ' nie jest równa.',
        { mode: 'mc', trap: 'Pułapka w treści zadania ze słowem „nie jest równa”' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 找介乎兩數之間的百分數
      var lo = H.pick([['1/3', 33.33], ['3/8', 37.5], ['5/8', 62.5]]);
      var ans = lo[0] === '1/3' ? '35%' : (lo[0] === '3/8' ? '39%' : '65%');
      var hi = lo[0] === '1/3' ? '0.38' : (lo[0] === '3/8' ? '2/5' : '0.68');
      return H.mkQ(3, 'Wartość którego z poniższych procentów mieści się między ' + lo[0] + ' i ' + hi + ' ?', ans,
        [lo[0] === '1/3' ? '32%' : '36%', lo[0] === '1/3' ? '38.5%' : '70%', '3.5%'],
        'Zamień oba krańce na procenty i porównaj: ' + lo[0] + ' ≈ ' + lo[1] + '%，' + hi + ' = ' + (hi === '2/5' ? '40%' : Math.round(parseFloat(hi) * 100) + '%') + ', tylko ' + ans + ' mieści się w tym przedziale.',
        { mode: 'mc', trap: 'Szacowanie wartości w przedziale' });
    },
    function () { // T20 帶分數與百分數混合算式（先統一形式再計）
      var w = H.pick([1, 2]);
      var p = H.pick([25, 40, 60, 75]);
      var addDec = H.pick([0.2, 0.35, 0.5]);
      var ansPct = Math.round((w + p / 100 + addDec) * 100);
      return H.mkQ(3, 'Oblicz: ' + w + ' i ' + H.frac(p, 100) + ' + ' + addDec + ' − 50% = ? (Podaj wynik w procentach)',
        (ansPct - 50) + '%', [(ansPct + 50) + '%', (ansPct - 5) + '%', H.fmt((ansPct - 50) / 100, 2) + '%'],
        'Zamień wszystko na procenty i oblicz: ' + (w * 100 + p) + '% + ' + Math.round(addDec * 100) + '% − 50% = ' + (ansPct - 50) + '%。',
        { mode: 'word', trap: 'Obliczenia mieszane z ułamkami, liczbami dziesiętnymi i procentami' });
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
      return H.mkQ(1, H.pick(H.CLUBS) + ' W drużynie jest łącznie ' + tot + ' członków, z czego starsze klasy stanowią ' + pct + '%. Ilu członków jest ze starszych klas?',
        H.fmt(ans) + ' os.', [H.fmt(tot - ans) + ' os.', H.fmt(ans + 10) + ' os.', H.fmt(H.rd(tot / pct, 1)) + ' os.'],
        'Część = całość × procent = ' + tot + ' × ' + pct + '% = ' + H.fmt(ans) + ' uczniów.', { mode: 'fill' });
    },
    function () { // T02 求 A 佔 B 的百分之幾
      var tot = H.pick([25, 40, 50, 80, 200]);
      var part = H.rd((tot * H.pick([20, 30, 35, 45, 60, 75])) / 100, 0);
      var pct = H.rd((part / tot) * 100, 1);
      return H.mkQ(1, 'W pewnej klasie szóstej jest łącznie ' + tot + ' uczniów, z czego dziś ' + part + ' uczniów bierze udział w porannej recytacji. Jaki procent całej klasy stanowią recytujący uczniowie?',
        H.fmt(pct) + '%', [H.fmt(100 - pct) + '%', H.fmt(pct / 10) + '%', part + '%'],
        'Procent = (' + part + ' ÷ ' + tot + ') × 100% = ' + H.fmt(pct) + '%。', { mode: 'fill' });
    },
    function () { // T03 求餘下部分（先減百分率再乘）
      var tot = H.pick([120, 160, 200, 250, 400]);
      var used = H.pick([20, 30, 35, 45, 60]);
      var ans = H.rd(tot * (100 - used) / 100, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' Komiks ma ' + tot + ' -stronicowej książki z opowiadaniami przeczytano już ' + used + '% całości. Ile stron zostało jeszcze do przeczytania?',
        H.fmt(ans) + ' str.', [H.fmt(tot - ans) + ' str.', (100 - used) + ' str.', H.fmt(ans + 20) + ' str.'],
        'Nieprzeczytane strony = ' + tot + ' × (1 − ' + used + '%) = ' + tot + ' × ' + (100 - used) + '% = ' + H.fmt(ans) + ' str.', { mode: 'word' });
    },
    function () { // T04 增加了 X% 後的新數值
      var orig = H.pick([80, 120, 150, 200, 250, 400]);
      var inc = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 + inc / 100), 1);
      return H.mkQ(1, 'W zeszłym miesiącu biblioteka wypożyczyła ' + orig + ' książek, a w tym miesiącu wypożyczenia wzrosły o ' + inc + '%. Ile książek wypożyczono w tym miesiącu?',
        H.fmt(ans) + ' szt.', [H.fmt(orig + inc) + ' szt.', H.fmt(H.rd(orig * inc / 100, 1)) + ' szt.', H.fmt(H.rd(orig * (1 - inc / 100), 1)) + ' szt.'],
        'Nowa wartość = wartość początkowa × (1 + ' + inc + '%) = ' + orig + ' × ' + (100 + inc) + '% = ' + H.fmt(ans) + ' szt.', { mode: 'word' });
    },
    function () { // T05 減少了 X% 後的新數值
      var orig = H.pick([100, 150, 200, 240, 300, 500]);
      var dec = H.pick([10, 15, 20, 25, 30]);
      var ans = H.rd(orig * (1 - dec / 100), 1);
      return H.mkQ(1, 'Zużycie prądu w szkole w tym miesiącu zmniejszyło się w stosunku do zeszłomiesięcznych ' + orig + ' kWh o ' + dec + '%. Ile kWh zużyto w tym miesiącu?',
        H.fmt(ans) + ' kWh', [H.fmt(orig - dec) + ' kWh', H.fmt(H.rd(orig * dec / 100, 1)) + ' kWh', H.fmt(H.rd(orig * (1 + dec / 100), 1)) + ' kWh'],
        'Zużycie w tym miesiącu = ' + orig + ' × (1 − ' + dec + '%) = ' + H.fmt(ans) + ' kWh.', { mode: 'fill' });
    },
    function () { // T06 求增加了百分之幾
      var orig = H.pick([40, 50, 80, 100, 200]);
      var pct = H.pick([15, 20, 25, 30, 40]);
      var now = orig + (orig * pct) / 100;
      return H.mkQ(1, 'Cena czasopisma wzrosła z początkowych ' + orig + ' zł do ' + now + ' zł. O ile procent wzrosła cena?',
        pct + '%', [(now - orig) + '%', H.fmt(H.rd(((now - orig) / now) * 100, 1)) + '%', (100 + pct) + '%'],
        'Procent wzrostu = (nowa wartość − początkowa wartość) ÷ początkowa wartość × 100% = (' + now + ' − ' + orig + ') ÷ ' + orig + ' × 100% = ' + pct + '% (w mianowniku zawsze jest wartość początkowa!).', { mode: 'fill' });
    },
    function () { // T07 求減少了百分之幾
      var orig = H.pick([50, 80, 100, 200, 250]);
      var pct = H.pick([10, 20, 25, 30, 40]);
      var now = orig - (orig * pct) / 100;
      return H.mkQ(1, 'Ilość wody w zbiorniku spadła z ' + orig + ' dziesiątek tysięcy m³ do ' + now + ' dziesiątek tysięcy m³. O ile procent zmniejszyła się ilość wody?',
        pct + '%', [(orig - now) + '%', (100 - pct) + '%', H.fmt(H.rd(((orig - now) / now) * 100, 1)) + '%'],
        'Procent spadku = (' + orig + ' − ' + now + ') ÷ ' + orig + ' × 100% = ' + pct + '%。', { mode: 'fill' });
    },
    function () { // T08 及格率／出席率計算
      var tot = H.pick([40, 50, 80, 200]);
      var absent = H.pick([2, 4, 6, 8]);
      var present = tot - absent;
      var rate = H.rd((present / tot) * 100, 1);
      return H.mkQ(1, 'W klasach szóstych jest łącznie ' + tot + ' uczniów, z czego dziś ' + absent + ' uczniów jest nieobecnych. Jaka jest dzisiejsza frekwencja?',
        H.fmt(rate) + '%', [H.fmt(100 - rate) + '%', present + '%', H.fmt(rate - 5) + '%'],
        'Najpierw oblicz liczbę obecnych: ' + tot + ' − ' + absent + ' = ' + present + ' osób; frekwencja = ' + present + ' ÷ ' + tot + ' × 100% = ' + H.fmt(rate) + '%。', { mode: 'fill' });
    },
    function () { // T09 兩項佔比相加
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([25, 30, 35]);
      var p2 = H.pick([15, 20, 25]);
      var ans = H.rd(tot * (p1 + p2) / 100, 0);
      return H.mkQ(1, 'Na stoisku targów książki jest łącznie ' + tot + ' książek, z czego książki z opowiadaniami stanowią ' + p1 + '%, a książki popularnonaukowe ' + p2 + '%. Ile jest łącznie książek obu tych rodzajów?',
        ans + ' szt.', [H.rd(tot * p1 / 100, 0) + ' szt.', H.rd(tot * (100 - p1 - p2) / 100, 0) + ' szt.', (ans + 20) + ' szt.'],
        'Łącznie stanowią (' + p1 + '% + ' + p2 + '%) = ' + (p1 + p2) + '%, czyli razem ' + tot + ' × ' + (p1 + p2) + '% = ' + ans + ' szt.', { mode: 'fill' });
    },
    function () { // T10 兩項佔比之差
      var tot = H.pick([200, 250, 300, 400]);
      var p1 = H.pick([45, 50, 55, 60]);
      var p2 = H.pick([20, 25, 30]);
      var ans = H.rd(tot * (p1 - p2) / 100, 0);
      return H.mkQ(1, 'W dniu sadzenia roślin w szkole jest łącznie ' + tot + ' doniczek z roślinami, z czego róże stanowią ' + p1 + '%, a słoneczniki ' + p2 + '%. O ile więcej jest doniczek z różami niż ze słonecznikami?',
        ans + ' doniczek', [(p1 - p2) + ' doniczek', H.rd(tot * (p1 + p2) / 100, 0) + ' doniczek', (ans + 10) + ' doniczek'],
        'Różnica wynosi ' + tot + ' × (' + p1 + '% − ' + p2 + '%) = ' + tot + ' × ' + (p1 - p2) + '% = ' + ans + ' doniczek.', { mode: 'word' });
    },
    function () { // T11 已知部分與百分率求總數（基本逆推）
      var pct = H.pick([20, 25, 40, 50]);
      var tot = H.pick([80, 120, 160, 200, 240]);
      var part = (tot * pct) / 100;
      return H.mkQ(1, H.pick(H.NAMES) + ' ma już w kolekcji ' + part + ' naklejek, co stanowi dokładnie ' + pct + '% całego zestawu. Ile naklejek liczy cały zestaw?',
        tot + ' naklejek', [H.rd(part * pct / 100, 1) + ' naklejek', (part + pct) + ' naklejek', (tot + 40) + ' naklejek'],
        'Całość = część ÷ procent = ' + part + ' ÷ ' + pct + '% = ' + tot + ' szt.', { mode: 'fill' });
    },
    function () { // T12 男生女生比例轉化
      var boysPct = H.pick([42, 45, 48, 55, 58, 62]);
      var tot = H.pick([100, 200, 300]);
      var girls = (tot * (100 - boysPct)) / 100;
      return H.mkQ(1, 'Chór liczy łącznie ' + tot + ' osób, z czego chłopcy stanowią ' + boysPct + '%. Ile jest dziewcząt?',
        girls + ' os.', [(tot - girls) + ' os.', (100 - boysPct) + ' os.', (girls + 10) + ' os.'],
        'Dziewczęta stanowią 100% − ' + boysPct + '% = ' + (100 - boysPct) + '%, więc dziewcząt jest ' + tot + ' × ' + (100 - boysPct) + '% = ' + girls + ' uczniów.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 逆向求原值：A 比 B 多 X%，已知 A 求 B！
      var p = H.pickTwo(H.NAMES);
      var pct = H.pick([20, 25, 50]);
      var b = H.pick([60, 80, 100, 120, 160]);
      var a = b * (1 + pct / 100);
      return H.mkQ(2, p[0] + ' ma kieszonkowe w wysokości ' + a + ' zł, w porównaniu z ' + p[1] + ' więcej o ' + pct + '%。' + p[1] + ' ma ile złotych kieszonkowego?',
        b + ' zł', [H.fmt(a * (1 - pct / 100)) + ' zł', (a - pct) + ' zł', H.fmt(a * (1 + pct / 100)) + ' zł'],
        'Częsta pułapka z porównaniem odwrotnym! Wartość bazowa (100%) to ' + p[1] + ', więc ' + p[0] + ' ma wartość (1 + ' + pct + '%); aby obliczyć wartość dla ' + p[1] + ' trzeba użyć dzielenia: ' + a + ' ÷ (1 + ' + pct + '%) = ' + b + ' zł (nie obliczaj tego jako ' + a + ' × (1 − ' + pct + '%)!)。',
        { mode: 'mc', trap: 'Porównanie odwrotne: A jest o X% większe niż B, oblicz B' });
    },
    function () { // T14 逆向求原值：A 比 B 少 X%，已知 A 求 B！
      var pct = H.pick([20, 25, 40]);
      var b = H.pick([100, 150, 200, 250]);
      var a = b * (1 - pct / 100);
      return H.mkQ(2, 'Pewien model butów sportowych kosztuje obecnie ' + a + ' zł, czyli o ' + pct + '% taniej niż cena początkowa. Jaka była cena początkowa tych butów (w zł)?',
        b + ' zł', [H.fmt(a * (1 + pct / 100)) + ' zł', (a + pct) + ' zł', H.fmt(a / (pct / 100)) + ' zł'],
        'Obecna cena stanowi (1 − ' + pct + '%) = ' + (100 - pct) + '% ceny początkowej; cena początkowa = ' + a + ' ÷ ' + (100 - pct) + '% = ' + b + ' zł (nie mnóż bezpośrednio obecnej ceny przez 1 + ' + pct + '%)。',
        { mode: 'word', trap: 'Porównanie odwrotne: o X% mniej od ceny początkowej, oblicz cenę początkową' });
    },
    function () { // T15 「佔餘下的 X%」高年級王牌陷阱！
      var nm = H.pick(H.NAMES);
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = H.pick([20, 25, 40]);
      var p2 = H.pick([25, 50, 60]);
      var rem1 = tot * (100 - p1) / 100;
      var day2 = H.rd(rem1 * p2 / 100, 1);
      var wrong = H.rd(tot * p2 / 100, 1);
      return H.mkQ(2, nm + ' miała na początku ' + tot + ' zł. Pierwszego dnia wydano ' + p1 + '% całości, a drugiego dnia [Z POZOSTAŁEJ KWOTY] wydano ' + p2 + '%. Ile złotych wydano drugiego dnia?',
        H.fmt(day2) + ' zł', [H.fmt(wrong) + ' zł', H.fmt(rem1 - day2) + ' zł', H.fmt(tot - rem1 + day2) + ' zł'],
        'Klasyczna pułapka „ ' + p2 + '% z pozostałej kwoty”! Po pierwszym dniu zostało ' + tot + ' × (1 − ' + p1 + '%) = ' + rem1 + ' zł, a drugiego dnia wydano ' + rem1 + ' × ' + p2 + '% = ' + H.fmt(day2) + ' zł (nie używaj bezpośrednio ' + tot + ' × ' + p2 + '%)。',
        { mode: 'word', trap: 'Procent „z pozostałej części (X%)”' });
    },
    function () { // T16 「A 比 B 多 25%，則 B 比 A 少百分之幾？」（基準量轉換！）
      var pack = H.pick([
        { up: 25, down: '20%', w1: '25%', w2: '15%', w3: '75%' },
        { up: 20, down: '16 i 2/3%', w1: '20%', w2: '25%', w3: '80%' },
        { up: 50, down: '33 i 1/3%', w1: '50%', w2: '25%', w3: '66 i 2/3%' }
      ]);
      return H.mkQ(2, 'Liczba A jest większa od liczby B o ' + pack.up + '%. O ile procent liczba B jest mniejsza od liczby A?', pack.down,
        [pack.w1, pack.w2, pack.w3],
        'Przyjmijmy B = 100, wtedy A = ' + (100 + pack.up) + '; B jest mniejsze od A o ' + pack.up + ' ÷ ' + (100 + pack.up) + ' × 100% = ' + pack.down + ' (mianownikiem jest już liczba A, więc wynik to na pewno nie ' + pack.up + '%!)。',
        { mode: 'mc', trap: 'Pułapka zamiany wartości bazowej' });
    },
    function () { // T17 多餘資訊干擾 ＋ 求部分百分比
      var apples = H.pick([30, 45, 60]);
      var oranges = H.pick([20, 35, 40]);
      var choc = H.ri(15, 35);
      var fruitTot = apples + oranges;
      var pct = H.rd((apples / fruitTot) * 100, 1);
      return H.mkQ(2, 'Na stole na przyjęciu położono ' + apples + ' jabłek, ' + oranges + ' pomarańczy i ' + choc + ' czekoladek. Jaki procent wszystkich [OWOCÓW] stanowią jabłka?',
        H.fmt(pct) + '%', [H.fmt(H.rd((apples / (fruitTot + choc)) * 100, 1)) + '%', H.fmt(100 - pct) + '%', apples + '%'],
        'Zbędna informacja: czekoladki to nie owoce! Łączna liczba owoców = ' + apples + ' + ' + oranges + ' = ' + fruitTot + ' szt., więc jabłka stanowią ' + apples + ' ÷ ' + fruitTot + ' × 100% = ' + H.fmt(pct) + '%。',
        { mode: 'fill', trap: 'Zbędna informacja jako zmyłka (czekoladki to nie owoce)' });
    },
    function () { // T18 隱藏數量（兩打 / 一打半）＋ 損壞率
      var dozens = H.pick([2, 3, 4]);
      var total = dozens * 12;
      var badPct = 25;
      var good = (total * 75) / 100;
      return H.mkQ(2, 'Do sklepu z owocami dostarczono ' + dozens + ' tuzinów jajek. Po sprawdzeniu okazało się, że ' + badPct + '% się stłukło. Ile zostało całych jajek?',
        good + ' szt.', [(total - good) + ' szt.', (dozens * 3) + ' szt.', (good + 6) + ' szt.'],
        'Najpierw przelicz ukrytą ilość: ' + dozens + ' tuz. = ' + total + ' szt.; całe stanowią 1 − 25% = 75%, razem ' + total + ' × 75% = ' + good + ' szt.',
        { mode: 'fill', trap: 'Ukryta liczba (tuzin = 12) + pytanie o całe, nie o stłuczone' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 先加價 X% 再減價 X%（必定比原價低！）
      var orig = H.pick([200, 400, 500, 1000]);
      var pct = H.pick([10, 20]);
      var finalP = orig * (1 + pct / 100) * (1 - pct / 100);
      var diffPct = (pct * pct) / 100;
      return H.mkQ(3, 'Buty sportowe kosztowały pierwotnie ' + orig + ' zł. Najpierw podniesiono ich cenę o ' + pct + '%, a po miesiącu obniżono nową cenę o ' + pct + '%. O ile złotych cena końcowa jest niższa od ceny początkowej?',
        H.fmt(orig - finalP) + ' zł', ['0 zł (taka sama jak cena początkowa)', H.fmt(orig * pct / 100) + ' zł', H.fmt(orig - finalP + 10) + ' zł'],
        'Po podwyżce: ' + orig + ' × (1 + ' + pct + '%) = ' + (orig * (1 + pct / 100)) + ' zł; po obniżce: × (1 − ' + pct + '%) = ' + finalP + ' zł, czyli taniej od ceny początkowej o ' + (orig - finalP) + ' zł (łączny spadek o ' + diffPct + '%, wcale nie bez zmian!).',
        { mode: 'word', trap: 'Podwyżka i obniżka o ten sam procent zawsze daje spadek' });
    },
    function () { // T20 兩次「餘下百分比」逆推原總數
      var tot = H.pick([200, 300, 400, 500]);
      var p1 = 20; // 餘 80%
      var p2 = 25; // 餘 80% * 75% = 60%
      var left = (tot * 60) / 100;
      return H.mkQ(3, H.pick(H.NAMES) + ' wydała ze swojego kieszonkowego ' + p1 + '% na książki, a z reszty ' + p2 + '% na przybory szkolne. Zostało jej jeszcze ' + left + ' zł. Ile złotych miała na początku? (Zapisz obliczenia)',
        tot + ' zł', [H.fmt(H.rd(left / 0.55, 1)) + ' zł', (left * 2) + ' zł', (tot + 50) + ' zł'],
        'Reszta stanowi (1 − 20%) × (1 − 25%) = 80% × 75% = 60% całości; kwota początkowa = ' + left + ' ÷ 60% = ' + tot + ' zł (nie odejmuj błędnie: 1 − 20% − 25% = 55%).',
        { mode: 'word', trap: 'Obliczanie całości z „X% reszty”' });
    }
  ];

  // =========================================================================
  // 04. MATH-P6-04-DISCOUNT：折扣與日常百分比應用（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-04-DISCOUNT'] = [
    function () { // T01 基本幾折求售價（八折 / 七折 / 九折）
      var disc = H.pick([[8, 'zniżka 20%', 0.8], [7, 'zniżka 30%', 0.7], [9, 'zniżka 10%', 0.9], [6, 'zniżka 40%', 0.6]]);
      var mp = H.pick([120, 150, 200, 250, 320, 400]);
      var sp = H.rd(mp * disc[2], 1);
      return H.mkQ(1, 'Ile prostych boków ma figura: ' + H.pick(H.ITEMS_SPORT) + ' ma cenę katalogową ' + mp + ' zł. Teraz obowiązuje ' + disc[1] + '. Jaka jest cena po obniżce?',
        H.money(sp), [H.money(mp - sp), H.money(mp - disc[0] * 10), H.money(sp + 20)],
        disc[1] + ' Czyli sprzedaż za ' + (disc[2] * 100) + '% ceny katalogowej: ' + mp + ' × ' + (disc[2] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位折扣（八五折 / 七五折 / 九五折）
      var disc = H.pick([['zniżka 15%', 0.85], ['zniżka 25%', 0.75], ['zniżka 5%', 0.95], ['zniżka 35%', 0.65]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(1, H.pick(H.SHOPS) + ' organizuje wyprzedaż: towary o cenie początkowej ' + mp + ' zł objęte są promocją (' + disc[0] + '). Ile kosztują po obniżce?',
        H.money(sp), [H.money(mp - sp), H.money(H.rd(mp * (disc[1] - 0.1), 1)), H.money(sp + 15)],
        disc[0] + ' = ' + Math.round(disc[1] * 100) + '%; cena po obniżce = ' + mp + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T03 求便宜了（節省了）多少元
      var disc = H.pick([['zniżka 20%', 0.8], ['zniżka 30%', 0.7], ['zniżka 15%', 0.85], ['zniżka 25%', 0.75]]);
      var mp = H.pick([120, 200, 280, 360, 400]);
      var save = H.rd(mp * (1 - disc[1]), 1);
      return H.mkQ(1, 'Buty sportowe kosztowały pierwotnie ' + mp + ' zł jest teraz w promocji (' + disc[0] + '). Ile złotych zaoszczędzi klient przy zakupie tej kurtki?',
        H.money(save), [H.money(mp - save), H.money(save + 10), H.money(H.rd(save / 2, 1))],
        'Zaoszczędzona kwota = cena katalogowa × (1 − ' + Math.round(disc[1] * 100) + '%) = ' + mp + ' × ' + Math.round((1 - disc[1]) * 100) + '% = ' + H.money(save) + '。', { mode: 'fill' });
    },
    function () { // T04 已知原價與售價求折扣（幾折）
      var pair = H.pick([[0.8, 'zniżka 20%'], [0.7, 'zniżka 30%'], [0.75, 'zniżka 25%'], [0.85, 'zniżka 15%'], [0.6, 'zniżka 40%']]);
      var mp = H.pick([100, 200, 400]);
      var sp = mp * pair[0];
      return H.mkQ(1, 'Cena początkowa pary butów sportowych to ' + mp + ' zł, a teraz są przecenione na ' + sp + ' zł. Jaka zniżka obowiązuje na te buty?',
        pair[1], ['zniżka 80%', 'zniżka 70%', pair[1] === 'zniżka 20%' ? 'zniżka 25%' : 'zniżka 20%'],
        'Cena po obniżce ÷ cena początkowa × 100% = ' + sp + ' ÷ ' + mp + ' × 100% = ' + Math.round(pair[0] * 100) + '%, czyli ' + pair[1] + '。', { mode: 'mc' });
    },
    function () { // T05 買多件折實總價
      var nm = H.pick(H.NAMES);
      var item = H.pick(H.ITEMS_STATIONERY);
      var mp = H.pick([20, 25, 30, 40]);
      var qty = H.ri(3, 6);
      var disc = H.pick([['zniżka 20%', 0.8], ['zniżka 10%', 0.9]]);
      var ans = H.rd(mp * qty * disc[1], 1);
      return H.mkQ(1, 'Cena za 1 szt. ' + item + ' ma cenę katalogową ' + mp + ' zł, ' + nm + ' Kupiono ' + qty + ' szt. (obowiązuje ' + disc[0] + '). Ile trzeba zapłacić łącznie?',
        H.money(ans), [H.money(mp * qty), H.money(mp * qty - ans), H.money(ans + mp)],
        'Łączna cena = ' + mp + ' × ' + qty + ' × ' + Math.round(disc[1] * 100) + '% = ' + H.money(ans) + '。', { mode: 'word' });
    },
    function () { // T06 銀行單利息（1 年）
      var p = H.pick([2000, 4000, 5000, 8000, 10000]);
      var r = H.pick([2, 3, 4, 5]);
      var inter = (p * r) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Rozłóż ' + p + ' zł na lokacie w banku przy oprocentowaniu rocznym ' + r + '%. Ile złotych odsetek przyniesie lokata po 1 roku?',
        inter + ' zł', [(p + inter) + ' zł', (inter * 10) + ' zł', (inter / 2) + ' zł'],
        'Odsetki proste = kapitał × stopa roczna × liczba lat = ' + p + ' × ' + r + '% × 1 = ' + inter + ' zł.', { mode: 'fill' });
    },
    function () { // T07 銀行本利和（2 年）
      var p = H.pick([5000, 6000, 8000, 10000]);
      var r = H.pick([2, 3, 4]);
      var inter = (p * r * 2) / 100;
      return H.mkQ(1, H.pick(H.ADULTS) + ' Rozłóż ' + p + ' zł na 2-letnią lokatę terminową w banku przy oprocentowaniu rocznym ' + r + '%. Ile złotych łącznie (kapitał z odsetkami) można wypłacić po zakończeniu lokaty?',
        (p + inter) + ' zł', [inter + ' zł', (p + inter / 2) + ' zł', (p + inter * 2) + ' zł'],
        'Odsetki za 2 lata = ' + p + ' × ' + r + '% × 2 = ' + inter + ' zł; kapitał z odsetkami = ' + p + ' + ' + inter + ' = ' + (p + inter) + ' zł.', { mode: 'word' });
    },
    function () { // T08 盈利與成本（賺 X%）
      var cost = H.pick([80, 120, 150, 200, 300]);
      var prof = H.pick([15, 20, 25, 30]);
      var sp = H.rd(cost * (1 + prof / 100), 1);
      return H.mkQ(1, 'Sklep z zabawkami kupił zestaw modeli za cenę zakupu ' + cost + ' zł i sprzedał go z zyskiem ' + prof + '%. Jaka jest cena sprzedaży?',
        H.money(sp), [H.money(sp - cost), H.money(cost + prof), H.money(H.rd(cost * (1 - prof / 100), 1))],
        'Cena sprzedaży = cena zakupu × (1 + ' + prof + '%) = ' + cost + ' × ' + (100 + prof) + '% = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T09 虧蝕計算（蝕 X%）
      var cost = H.pick([100, 150, 200, 250, 400]);
      var loss = H.pick([10, 15, 20, 30]);
      var sp = H.rd(cost * (1 - loss / 100), 1);
      return H.mkQ(1, 'Właściciel sklepu kupił towar za ' + cost + ' zł, a na wyprzedaży sprzedał go ze stratą ' + loss + '%. Jaka jest cena sprzedaży tego towaru?',
        H.money(sp), [H.money(cost - sp), H.money(cost - loss), H.money(H.rd(cost * (1 + loss / 100), 1))],
        'Cena sprzedaży = ' + cost + ' × (1 − ' + loss + '%) = ' + H.money(sp) + '。', { mode: 'fill' });
    },
    function () { // T10 餐廳加一服務費（香港日常必考！）
      var bill = H.pick([120, 150, 180, 240, 300, 360]);
      var total = H.rd(bill * 1.1, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' z rodziną je obiad w restauracji. Łączna cena dań wynosi ' + bill + ' zł, a dodatkowo doliczana jest „opłata serwisowa 10%”. Ile wynosi łączny rachunek?',
        H.money(total), [H.money(bill * 0.1), H.money(bill + 1), H.money(bill + 10)],
        'Opłata serwisowa 10% = ' + bill + ' × 10% = ' + (bill * 0.1) + ' zł; łączny rachunek = ' + bill + ' × (1 + 10%) = ' + H.money(total) + '。', { mode: 'fill' });
    },
    function () { // T11 折扣後找回金額
      var mp = H.pick([120, 160, 180, 220]);
      var sp = H.rd(mp * 0.75, 1);
      var pay = 200;
      var chg = H.rd(pay - sp, 1);
      return H.mkQ(1, H.pick(H.NAMES) + ' kupuje plecak o cenie katalogowej ' + mp + ' zł ze zniżką 25% i płaci banknotem 200 zł. Ile reszty otrzyma?',
        H.money(chg), [H.money(sp), H.money(200 - mp), H.money(chg + 10)],
        'Cena po obniżce = ' + mp + ' × 75% = ' + H.money(sp) + '; reszta = 200 − ' + H.fmt(sp) + ' = ' + H.money(chg) + '。', { mode: 'word' });
    },
    function () { // T12 買二送一 / 買三送一相等於幾折
      var pack = H.pick([
        { txt: 'Kup 3, 1 gratis', ans: 'zniżka 25%', w: ['zniżka 70%', 'zniżka 75%', 'zniżka 33%'], note: 'Płacisz za 3 szt., dostajesz 4 szt.: 3 ÷ 4 = 75% ceny = zniżka 25%' },
        { txt: 'Kup 4, 1 gratis', ans: 'zniżka 20%', w: ['zniżka 80%', 'zniżka 25%', 'zniżka 15%'], note: 'Płacisz za 4 szt., dostajesz 5 szt.: 4 ÷ 5 = 80% ceny = zniżka 20%' },
        { txt: 'Kup 1, 1 gratis', ans: 'zniżka 50%', w: ['zniżka 90%', 'zniżka 10%', 'zniżka 25%'], note: 'Płacisz za 1 szt., dostajesz 2 szt.: 1 ÷ 2 = 50% ceny = zniżka 50%' }
      ]);
      return H.mkQ(1, 'W supermarkecie trwa promocja na napoje „ ' + pack.txt + '” (każda butelka w tej samej cenie). Jakiej zniżce odpowiada ta promocja?',
        pack.ans, pack.w, pack.note + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 中文「八折」vs 英文「20% OFF」混淆陷阱！
      var offPct = H.pick([20, 25, 30, 15]);
      var mp = H.pick([200, 300, 400]);
      var sp = H.rd(mp * (100 - offPct) / 100, 1);
      return H.mkQ(2, 'Na plakacie w galerii handlowej widnieje napis: „Na wszystko ' + offPct + '% OFF”. Bluza sportowa o cenie katalogowej ' + mp + ' zł — ile wynosi jej cena po obniżce?',
        H.money(sp), [H.money(mp - sp), H.money(mp - offPct), H.money(sp + 20)],
        'Pułapka rabatowa! Oznaczenie „ ' + offPct + '% OFF” oznacza obniżkę o ' + offPct + '% (czyli płacisz ' + (100 - offPct) + '%), a nie mnożenie przez ' + offPct + '%! Cena po obniżce = ' + mp + ' × (1 − ' + offPct + '%) = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Różnica między „X% ceny” a „X% OFF”' });
    },
    function () { // T14 已知折實價反推標價（除法！）
      var disc = H.pick([['zniżka 20%', 0.8], ['zniżka 25%', 0.75], ['zniżka 40%', 0.6]]);
      var mp = H.pick([160, 200, 240, 320, 400]);
      var sp = H.rd(mp * disc[1], 1);
      return H.mkQ(2, 'Walizka jest sprzedawana w promocji (' + disc[0] + '), a cena po obniżce wynosi ' + H.money(sp) + '. Jaka była jej cena początkowa (katalogowa)?',
        mp + ' zł', [H.money(H.rd(sp * (2 - disc[1]), 1)), H.money(H.rd(sp * disc[1], 1)), (mp + 40) + ' zł'],
        'Cena początkowa = cena po obniżce ÷ współczynnik ceny = ' + H.fmt(sp) + ' ÷ ' + Math.round(disc[1] * 100) + '% = ' + mp + ' zł.',
        { mode: 'fill', trap: 'Obliczanie ceny katalogowej z ceny po obniżce' });
    },
    function () { // T15 已知「便宜了多少元」反推標價！
      var disc = H.pick([['zniżka 20%', 0.8, 20], ['zniżka 25%', 0.75, 25], ['zniżka 30%', 0.7, 30]]);
      var mp = H.pick([200, 300, 400, 500]);
      var save = (mp * disc[2]) / 100;
      return H.mkQ(2, 'Słownik w twardej oprawie jest sprzedawany w promocji (' + disc[0] + '), dzięki czemu jest tańszy od ceny katalogowej o ' + save + ' zł. Ile wynosi cena katalogowa tego słownika?',
        mp + ' zł', [H.fmt(H.rd(save / disc[1], 1)) + ' zł', (save * 2) + ' zł', (mp - save) + ' zł'],
        'Klucz do zadania: ' + save + ' zł to „zaoszczędzona kwota”, która odpowiada zniżce (1 − ' + Math.round(disc[1] * 100) + '%) = ' + disc[2] + '%! Cena katalogowa = ' + save + ' ÷ ' + disc[2] + '% = ' + mp + ' zł.',
        { mode: 'word', trap: 'Obliczanie ceny początkowej z zaoszczędzonej kwoty' });
    },
    function () { // T16 疊加折扣「折上折」（八折後會員再九折 ≠ 七折！）
      var mp = H.pick([200, 300, 400, 500]);
      var sp = H.rd(mp * 0.8 * 0.9, 1);
      var wrong = H.rd(mp * 0.7, 1);
      return H.mkQ(2, 'Kurtka puchowa o cenie katalogowej ' + mp + ' zł ma najpierw 20% zniżki, a klubowicze otrzymują dodatkowe 10% zniżki (podwójna zniżka). Ile ostatecznie zapłaci klubowicz?',
        H.money(sp), [H.money(wrong), H.money(mp * 0.8), H.money(mp - sp)],
        'Pułapka podwójnej zniżki: najpierw 20% zniżki, a potem 10% to × 80% × 90% = 72% ceny (28% zniżki), a nie 30% zniżki (70% ceny)! Cena po obniżce = ' + mp + ' × 80% × 90% = ' + H.money(sp) + '。',
        { mode: 'mc', trap: 'Podwójna zniżka (rabat od rabatu)' });
    },
    function () { // T17 隱藏時間單位（半年 = 0.5 年）單利息計算
      var p = H.pick([4000, 6000, 8000, 12000]);
      var r = H.pick([3, 4, 5]);
      var inter = (p * r * 0.5) / 100;
      return H.mkQ(2, H.pick(H.ADULTS) + ' Rozłóż ' + p + ' zł na lokacie w banku przy oprocentowaniu rocznym ' + r + '%. Ile złotych odsetek przyniesie lokata po „pół roku”?',
        inter + ' zł', [(inter * 2) + ' zł', (inter * 12) + ' zł', (p + inter) + ' zł'],
        'Pułapka ukrytego czasu: „pół roku” = 0.5 roku (6/12 roku)! Odsetki = ' + p + ' × ' + r + '% × 0.5 = ' + inter + ' zł (nie zapomnij pomnożyć przez 0.5).',
        { mode: 'fill', trap: 'Ukryta wielkość: pół roku = 0.5 roku' });
    },
    function () { // T18 比較哪個優惠較抵（「七五折」vs「20% OFF」vs「滿額減」）
      var mp = 400;
      return H.mkQ(2, 'Ten sam plecak o cenie katalogowej 400 zł ma różne promocje w czterech sklepach. W którym sklepie cena po obniżce jest [najniższa]?',
        'Sklep C: 30% OFF',
        ['Sklep A: zniżka 25%', 'Sklep B: 20% OFF', 'Sklep D: zniżka 20%, a potem jeszcze minus 25 zł'],
        'Obliczmy po kolei: Sklep A: 400×75%=300 zł; Sklep B: 400×80%=320 zł; Sklep C: 400×70%=280 zł; Sklep D: 400×80%−25=295 zł; najtaniej jest w Sklepie C!',
        { mode: 'mc', trap: 'Porównanie promocji w czterech sklepach' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 標價、折扣與成本盈利綜合（呈分試壓軸題！）
      var cost = H.pick([100, 150, 200, 250]);
      var mp = cost * 1.5; // 標價比成本高 50%
      var sp = mp * 0.8;   // 八折出售 -> 1.2 * cost = 賺 20%
      var profit = sp - cost;
      return H.mkQ(3, 'Właściciel sklepu kupił słuchawki za cenę zakupu ' + cost + ' zł, najpierw ustalił cenę katalogową o 50% wyższą od ceny zakupu, a następnie sprzedał je ze zniżką 20%. Ile złotych zysku (lub jaki procent zysku) przyniosła sprzedaż tych słuchawek?',
        'Zysk ' + profit + ' zł (20%)',
        ['Zysk ' + (mp - cost) + ' zł (30%)', 'Strata ' + profit + ' zł', 'Ani zysku, ani straty (0 zł)'],
        'Kroki: (1) Cena katalogowa = ' + cost + ' × (1 + 50%) = ' + mp + ' zł; (2) Cena sprzedaży = ' + mp + ' × 80% = ' + sp + ' zł; (3) Zysk = ' + sp + ' − ' + cost + ' = ' + profit + ' zł (20%).',
        { mode: 'word', trap: 'Cena zakupu → cena katalogowa → zniżka → zysk netto' });
    },
    function () { // T20 先折扣再加一服務費（香港酒樓／餐廳實戰題）
      var bill = H.pick([200, 300, 400, 500]);
      var discSp = bill * 0.8;
      var svc = bill * 0.1; // 香港餐廳常見按原價計加一！
      var total = discSp + svc;
      return H.mkQ(3, 'Cena początkowa dań w restauracji wynosi ' + bill + ' zł. Klubowicze otrzymują 20% zniżki na dania, ale „opłata serwisowa 10%” jest liczona od [ceny początkowej]. Ile wynosi łączny rachunek?',
        total + ' zł', [(discSp * 1.1) + ' zł', (bill * 0.9) + ' zł', (discSp + 10) + ' zł'],
        'Pułapka w treści zadania: opłata serwisowa jest liczona od ceny początkowej! Cena dań po zniżce = ' + bill + ' × 80% = ' + discSp + ' zł, opłata serwisowa 10% = ' + bill + ' × 10% = ' + svc + ' zł, razem = ' + total + ' zł.',
        { mode: 'word', trap: 'Opłata serwisowa 10% od ceny początkowej' });
    }
  ];

  // =========================================================================
  // 05. MATH-P6-05-EQUATION2：簡易方程（二）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-05-EQUATION2'] = [
    function () { // T01 ax + b = c
      var a = H.ri(2, 7), x = H.ri(4, 15), b = H.ri(3, 19), c = a * x + b;
      return H.mkQ(1, 'Rozwiąż równanie: ' + a + 'x + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round((c + b) / a), 'x = ' + (c - b)],
        'Najpierw dodawanie/odejmowanie: ' + a + 'x = ' + c + ' − ' + b + ' = ' + (c - b) + '; następnie mnożenie/dzielenie: x = ' + (c - b) + ' ÷ ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T02 ax - b = c
      var a = H.ri(2, 8), x = H.ri(5, 16), b = H.ri(4, 18), c = a * x - b;
      return H.mkQ(1, 'Rozwiąż równanie: ' + a + 'x − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + Math.max(1, Math.round((c - b) / a)), 'x = ' + (x + 3), 'x = ' + (c + b)],
        'Dodaj do obu stron ' + b + ' daje ' + a + 'x = ' + (c + b) + ', a potem podziel obie strony przez ' + a + ' , otrzymasz x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 x / a + b = c
      var a = H.ri(2, 6), q = H.ri(3, 10), x = a * q, b = H.ri(4, 15), c = q + b;
      return H.mkQ(1, 'Rozwiąż równanie: x/' + a + ' + ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + q, 'x = ' + ((c + b) * a), 'x = ' + (x + a)],
        'Najpierw odejmij ' + b + ' , otrzymasz x/' + a + ' = ' + q + ', a następnie razy ' + a + ' , otrzymasz x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T04 x / a - b = c
      var a = H.ri(3, 7), q = H.ri(6, 12), x = a * q, b = H.ri(2, 5), c = q - b;
      return H.mkQ(1, 'Rozwiąż równanie: x/' + a + ' − ' + b + ' = ' + c, 'x = ' + x,
        ['x = ' + ((c - b) * a), 'x = ' + q, 'x = ' + (x - a)],
        'Najpierw dodaj ' + b + ' , otrzymasz x/' + a + ' = ' + q + ', a następnie razy ' + a + ' , otrzymasz x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 a(x + b) = c（括號方程）
      var a = H.ri(2, 6), x = H.ri(4, 14), b = H.ri(2, 9), c = a * (x + b);
      return H.mkQ(1, 'Rozwiąż równanie: ' + a + '(x + ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x + b), 'x = ' + Math.round((c - b) / a), 'x = ' + (x + 2)],
        'Najpierw potraktuj cały nawias jako całość i podziel obie strony przez ' + a + ' , otrzymasz x + ' + b + ' = ' + (x + b) + ', więc x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T06 a(x - b) = c（括號方程）
      var a = H.ri(3, 7), x = H.ri(8, 18), b = H.ri(2, 6), c = a * (x - b);
      return H.mkQ(1, 'Rozwiąż równanie: ' + a + '(x − ' + b + ') = ' + c, 'x = ' + x,
        ['x = ' + (x - b), 'x = ' + (x - 2 * b), 'x = ' + Math.round((c + b) / a)],
        'Dzielimy obie strony przez ' + a + ' , otrzymujemy x − ' + b + ' = ' + (x - b) + ', a po dodaniu ' + b + ' , otrzymasz x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T07 合併同類項 ax + bx = c
      var a = H.ri(2, 5), b = H.ri(2, 4), x = H.ri(4, 14), c = (a + b) * x;
      return H.mkQ(1, 'Rozwiąż równanie: ' + a + 'x + ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + (x + 2), 'x = ' + Math.round(c / a), 'x = ' + (a + b)],
        'Najpierw redukujemy wyrazy podobne: (' + a + ' + ' + b + ')x = ' + (a + b) + 'x = ' + c + ', więc x = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 合併同類項 ax - bx = c
      var b = H.ri(2, 4), a = b + H.ri(2, 4), x = H.ri(5, 16), c = (a - b) * x;
      return H.mkQ(1, 'Rozwiąż równanie: ' + a + 'x − ' + b + 'x = ' + c, 'x = ' + x,
        ['x = ' + Math.round(c / (a + b)), 'x = ' + (x + 3), 'x = ' + (a - b)],
        'Najpierw łączymy: ' + (a - b) + 'x = ' + c + '，x = ' + c + ' ÷ ' + (a - b) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 含分數系數的方程 (2/3)x = c
      var num = H.pick([2, 3, 4]), den = num + H.pick([1, 2, 3]);
      var g = H.gcd(num, den); num /= g; den /= g;
      var k = H.ri(3, 9), x = den * k, c = num * k;
      return H.mkQ(1, 'Rozwiąż równanie: ' + num + '/' + den + ' x = ' + c, 'x = ' + x,
        ['x = ' + Math.round((c * num) / den), 'x = ' + (c + den), 'x = ' + (x + den)],
        'Mnożymy obie strony przez odwrotność ' + den + '/' + num + '：x = ' + c + ' × ' + den + ' ÷ ' + num + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T10 含百分數的方程 (1 + 20%)x = c
      var p = H.pick([20, 25, 50]);
      var x = H.pick([40, 60, 80, 120]);
      var c = x * (1 + p / 100);
      return H.mkQ(1, 'Rozwiąż równanie: (1 + ' + p + '%) y = ' + c, 'y = ' + x,
        ['y = ' + H.rd(c * (1 - p / 100), 1), 'y = ' + (c - p), 'y = ' + (x + 20)],
        (100 + p) + '% y = ' + c + '，y = ' + c + ' ÷ ' + ((100 + p) / 100) + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 購物列方程應用題
      var nm = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var qty = H.ri(3, 6), unit = H.ri(8, 24), extra = H.ri(12, 35), tot = qty * unit + extra;
      return H.mkQ(1, nm + ' Kupiono ' + qty + ' sztuk produktu (' + item + ' i piórnik kosztujący ' + extra + ' zł, płacąc łącznie ' + tot + ' zł. Ile kosztuje każda sztuka (' + item + ')? (Rozwiąż za pomocą równania.)',
        unit + ' zł', [Math.round((tot + extra) / qty) + ' zł', (unit + 2) + ' zł', (tot - extra) + ' zł'],
        'Niech każda sztuka (' + item + ') kosztuje x zł: ' + qty + 'x + ' + extra + ' = ' + tot + ', skąd x = ' + unit + '. Odp.: Każda sztuka kosztuje ' + unit + ' zł.', { mode: 'word' });
    },
    function () { // T12 長方形周界列方程求闊
      var L = H.ri(12, 24), W = H.ri(5, 11), P = 2 * (L + W);
      return H.mkQ(1, 'Obwód prostokątnego klombu wynosi ' + P + ' m, a długość to ' + L + ' m. Jaka jest jego szerokość w metrach? (Rozwiąż za pomocą równania.)',
        W + ' m', [(P - L) + ' m', (P / 2 + L) + ' m', (W + 2) + ' m'],
        'Niech szerokość wynosi y m: 2(' + L + ' + y) = ' + P + '，' + L + ' + y = ' + (P / 2) + '，y = ' + W + '。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 陷阱：題目求「2x + 3」或「x + 5」而非 x！
      var a = H.ri(3, 6), x = H.ri(4, 12), b = H.ri(5, 14), c = a * x - b;
      var askAdd = H.ri(4, 9);
      var ans = x + askAdd;
      return H.mkQ(2, 'Jeśli ' + a + 'x − ' + b + ' = ' + c + ', to ile wynosi wartość „x + ' + askAdd + '”?',
        String(ans), [String(x), String(ans + 2), String(Math.max(1, x - askAdd))],
        'Pułapka w zadaniu! Najpierw obliczamy x = ' + x + ', ale pytanie dotyczy wartości x + ' + askAdd + ', więc nie zatrzymuj się po obliczeniu x! Odpowiedź = ' + x + ' + ' + askAdd + ' = ' + ans + '。',
        { mode: 'mc', trap: 'Po obliczeniu x podstaw wartość do wyrażenia algebraicznego' });
    },
    function () { // T14 逆向方程：減數是未知數（c - ax = b）
      var a = H.ri(2, 5), x = H.ri(3, 9), b = H.ri(8, 22), c = a * x + b;
      return H.mkQ(2, 'Rozwiąż równanie: ' + c + ' − ' + a + 'k = ' + b, 'k = ' + x,
        ['k = ' + Math.round((c + b) / a), 'k = ' + (x + 2), 'k = ' + (c - b)],
        'Gdy niewiadoma stoi po znaku minus, nie dodawaj ' + c + ' i ' + b + ' do siebie! ' + a + 'k = ' + c + ' − ' + b + ' = ' + (c - b) + ', więc k = ' + x + '。',
        { mode: 'fill', trap: 'Niewiadoma na miejscu odjemnika' });
    },
    function () { // T15 逆向比較倍數應用題（必須列方程）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), less = H.ri(5, 15), b = H.ri(14, 30), a = m * b - less;
      return H.mkQ(2, p[0] + ' Mamy ' + a + ' naklejek — to w porównaniu z tym, co ma ' + p[1] + ': ' + m + ' -krotność minus ' + less + ' szt. ' + p[1] + ' ile ma naklejek? (Rozwiąż za pomocą równania.)',
        b + ' naklejek', [Math.round((a - less) / m) + ' naklejek', (a * m - less) + ' naklejek', (b + 4) + ' naklejek'],
        'Niech ' + p[1] + ' ma x naklejek: ' + m + 'x − ' + less + ' = ' + a + '，' + m + 'x = ' + (a + less) + '，x = ' + b + ' (Nie odejmuj automatycznie na widok słowa „mniej”!).',
        { mode: 'word', trap: 'Porównanie odwrotne: o X mniej niż N-krotność B, oblicz B' });
    },
    function () { // T16 隱藏數量（主角和 N 位朋友 ＝ N+1 人！）
      var nm = H.pick(H.NAMES), friends = H.ri(3, 5), people = friends + 1;
      var each = H.ri(28, 55), disc = H.ri(12, 30), paid = people * each - disc;
      return H.mkQ(2, nm + ' i ' + friends + ' przyjaciół zamówiło razem taki sam zestaw obiadowy i po użyciu kuponu na ' + disc + ' zł zapłacili łącznie ' + paid + ' zł. Jaka była pierwotna cena jednego zestawu? (Rozwiąż za pomocą równania.)',
        each + ' zł', [Math.round((paid + disc) / friends) + ' zł', Math.round((paid - disc) / people) + ' zł', (each + 5) + ' zł'],
        'Pułapka z ukrytą liczbą osób: „ ' + nm + ' i ' + friends + ' przyjaciół” to razem ' + people + ' os.! Niech pierwotna cena jednego zestawu wynosi x zł: ' + people + 'x − ' + disc + ' = ' + paid + ', skąd x = ' + each + '。',
        { mode: 'word', trap: 'Ukryta liczba: główna osoba i N przyjaciół to łącznie N+1 osób' });
    },
    function () { // T17 梯形面積列方程求上底（忘乘 2 陷阱）
      var a = H.ri(6, 12), b = H.ri(14, 22), h = H.pick([6, 8, 10]), area = ((a + b) * h) / 2;
      return H.mkQ(2, 'Pole trapezu wynosi ' + area + ' cm², a dolna podstawa ma ' + b + ' cm, a wysokość wynosi ' + h + ' cm. Ile cm ma górna podstawa? (Rozwiąż za pomocą równania.)',
        a + ' cm', [Math.max(1, Math.round(area / h - b)) + ' cm', (a + 4) + ' cm', (b - a) + ' cm'],
        'Niech górna podstawa wynosi y cm: (y + ' + b + ') × ' + h + ' ÷ 2 = ' + area + ', najpierw mnożymy przez 2 i otrzymujemy (y + ' + b + ') × ' + h + ' = ' + (area * 2) + ', skąd y = ' + a + ' cm。',
        { mode: 'word', trap: 'Zapomniano pomnożyć przez 2 przy przekształcaniu wzoru na pole trapezu' });
    },
    function () { // T18 和倍問題（x + nx = 總數）
      var p = H.pickTwo(H.NAMES);
      var m = H.ri(2, 4), b = H.ri(12, 28), tot = (m + 1) * b;
      return H.mkQ(2, p[0] + ' i ' + p[1] + ' mają razem ' + tot + ' kulek, a ' + p[0] + ' ma tyle kulek co ' + p[1] + ': ' + m + ' razy. ' + p[0] + ' ile ma kulek?',
        (m * b) + ' kropek', [b + ' kropek', Math.round(tot / m) + ' kropek', (m * b - b) + ' kropek'],
        'Niech ' + p[1] + ' ma x kulek, wtedy ' + p[0] + ' Mamy ' + m + ' x kulek; x + ' + m + 'x = ' + tot + ' , otrzymasz x = ' + b + '. Uwaga, pytanie dotyczy 【 ' + p[0] + ' 】, więc wynik to ' + m + ' × ' + b + ' = ' + (m * b) + ' kulek!',
        { mode: 'mc', trap: 'Równanie na sumę i wielokrotność + pytanie o większą wartość (nie x)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連分數加減方程 (x/2 + x/3 = c)
      var k = H.ri(4, 12), x = 6 * k, c = 5 * k;
      return H.mkQ(3, 'Rozwiąż równanie: x/2 + x/3 = ' + c, 'x = ' + x,
        ['x = ' + (c * 5), 'x = ' + (k * 3), 'x = ' + (x + 6)],
        'Sprowadzamy do wspólnego mianownika i łączymy: 3x/6 + 2x/6 = 5x/6 = ' + c + '，x = ' + c + ' × 6 ÷ 5 = ' + x + '。',
        { mode: 'fill', trap: 'Równanie z ułamkami o różnych mianownikach — sprowadzanie do wspólnego mianownika' });
    },
    function () { // T20 連續偶數之和（或年齡差方程）
      var mid = H.pick([14, 16, 18, 20, 22, 24, 26]);
      var tot = mid * 3;
      return H.mkQ(3, 'Suma trzech kolejnych liczb parzystych wynosi ' + tot + '. Jaka jest 【największa】 z tych liczb parzystych? (Rozwiąż za pomocą równania.)',
        String(mid + 2), [String(mid), String(mid - 2), String(mid + 1)],
        'Niech najmniejsza liczba parzysta to x, a pozostałe dwie to (x + 2) oraz (x + 4): x + (x+2) + (x+4) = ' + tot + '，3x + 6 = ' + tot + '，x = ' + (mid - 2) + '; największa liczba to ' + (mid + 2) + '。',
        { mode: 'word', trap: 'Kolejne liczby parzyste różnią się o 2; pytanie o największą liczbę' });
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
      return H.mkQ(1, 'Jak pokazano na rysunku, prostopadłościenny zbiornik na wodę ma długość ' + L + ' cm i szerokość ' + W + ' cm, a początkowa głębokość wody wynosiła ' + h1 + ' cm. Po włożeniu kamienia i całkowitym jego zanurzeniu poziom wody podniósł się do ' + h2 + ' cm. Jaka jest objętość kamienia w cm³?',
        vol + ' cm³', [(L * W * h2) + ' cm³', (L * W * h1) + ' cm³', (vol + L * W) + ' cm³'],
        'Objętość kamienia = pole podstawy zbiornika × przyrost wysokości wody = ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG.tank(L, W, h1, h2, 'Kamień') });
    },
    function () { // T02 放入 N 粒相同彈珠求單粒體積（附圖）
      var L = H.pick([10, 12, 15]), W = H.pick([8, 10]);
      var n = H.pick([3, 4, 5]);
      var dh = H.pick([2, 3]);
      var totalV = L * W * dh;
      while (totalV % n !== 0) { dh += 1; totalV = L * W * dh; }
      var h1 = 6, h2 = h1 + dh, eachV = totalV / n;
      return H.mkQ(1, 'Prostopadłościenny zbiornik na wodę ma długość ' + L + ' cm i szerokość ' + W + ' cm. Po włożeniu ' + n + ' jednakowych szklanych kulek (całkowicie zanurzonych) głębokość wody wzrosła z ' + h1 + ' cm do ' + h2 + ' cm. Jaka jest średnia objętość jednej kulki w cm³?',
        eachV + ' cm³', [totalV + ' cm³', (eachV * 2) + ' cm³', (L * W * h2 / n) + ' cm³'],
        'Najpierw obliczmy objętość ' + n + ' kulek razem: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + totalV + ' cm³; następnie dzielimy przez ' + n + ' , otrzymując dla jednej kulki ' + eachV + ' cm³。',
        { mode: 'word', svg: H.SVG.tank(L, W, h1, h2, n + ' kulek') });
    },
    function () { // T03 量杯刻度法求物體體積（mL ↔ cm³）
      var v1 = H.pick([250, 300, 350, 400]);
      var dv = H.pick([85, 120, 145, 175, 210]);
      var v2 = v1 + dv;
      return H.mkQ(1, 'W miarce znajdowało się początkowo ' + v1 + ' mL wody. Po włożeniu żelaznej kulki i całkowitym jej zanurzeniu poziom wody na skali wzrósł do ' + v2 + ' mL. Jaka jest objętość tej żelaznej kulki w cm³?',
        dv + ' cm³', [v2 + ' cm³', v1 + ' cm³', (dv * 10) + ' cm³'],
        '1 mL = 1 cm³, objętość żelaznej kulki = ' + v2 + ' − ' + v1 + ' = ' + dv + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 升與立方厘米單位換算
      var L = H.pick([1.5, 2.4, 3.2, 4.5, 0.75]);
      var cm3 = Math.round(L * 1000);
      return H.mkQ(1, 'Rozłóż ' + L + ' L zamieniamy na centymetry sześcienne (cm³):', cm3 + ' cm³',
        [(L * 100) + ' cm³', (L * 10) + ' cm³', (cm3 * 10) + ' cm³'],
        '1 L = 1000 mL = 1000 cm³, więc ' + L + ' L = ' + cm3 + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 立方厘米化升
      var cm3 = H.pick([1200, 2500, 3600, 4800, 750]);
      var L = H.fmt(cm3 / 1000, 2);
      return H.mkQ(1, 'Pojemność akwarium wynosi ' + cm3 + ' cm³. Ile to litrów (L)?', L + ' L',
        [H.fmt(cm3 / 100, 1) + ' L', H.fmt(cm3 / 10, 1) + ' L', cm3 + ' L'],
        cm3 + ' ÷ 1000 = ' + L + ' L.', { mode: 'fill' });
    },
    function () { // T06 已知容器內部尺寸求容量（升）
      var L = H.pick([20, 25, 30]), W = H.pick([10, 20]), Hh = H.pick([15, 20, 25]);
      var capL = H.fmt((L * W * Hh) / 1000, 1);
      return H.mkQ(1, 'Wymiary wewnętrzne prostopadłościennego zbiornika wynoszą: długość ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + Hh + ' cm. Ile maksymalnie litrów wody może pomieścić?',
        capL + ' L', [(L * W * Hh) + ' L', H.fmt((L * W * Hh) / 100, 1) + ' L', H.fmt((L * W * Hh) / 1000 + 2, 1) + ' L'],
        'Pojemność = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T07 取出物體後水位下降求體積
      var L = H.pick([12, 15, 20]), W = H.pick([10, 12]);
      var h2 = H.ri(10, 14), dh = H.ri(2, 4), h1 = h2 - dh;
      var vol = L * W * dh;
      return H.mkQ(1, 'Prostopadłościenne akwarium ma długość ' + L + ' cm i szerokość ' + W + ' cm. Wewnątrz znajduje się całkowicie zanurzony koralowiec, a głębokość wody wynosi ' + h2 + ' cm. Po wyjęciu koralowca poziom wody opadł do ' + h1 + ' cm. Jaka jest objętość koralowca w cm³?',
        vol + ' cm³', [(L * W * h1) + ' cm³', (L * W * h2) + ' cm³', (vol / 2) + ' cm³'],
        'Objętość opadłej wody jest równa objętości koralowca: ' + L + ' × ' + W + ' × (' + h2 + ' − ' + h1 + ') = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 已知物體體積反推水位上升高度
      var L = H.pick([10, 12, 15, 20]), W = H.pick([8, 10]);
      var dh = H.ri(2, 5), vol = L * W * dh;
      return H.mkQ(1, 'dł. ' + L + ' cm i szerokość ' + W + ' cm znajduje się odpowiednia ilość wody. Po włożeniu metalowego klocka o objętości ' + vol + ' cm³ (całkowicie zanurzonego, bez przelania wody) o ile cm podniósł się poziom wody?',
        dh + ' cm', [(dh + 2) + ' cm', (vol / L) + ' cm', (dh * 2) + ' cm'],
        'Wzrost poziomu wody = objętość bryły ÷ pole podstawy = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + dh + ' cm。', { mode: 'fill' });
    },
    function () { // T09 滿水箱溢水法求體積
      var overflow = H.pick([180, 240, 320, 450]);
      return H.mkQ(1, 'Do naczynia przelewowego 【wypełnionego wodą po brzegi】 włożono pełną drewnianą figurkę (całkowicie zanurzoną). Przelana woda napełniła dokładnie miarkę o pojemności ' + overflow + ' mL. Jaka jest objętość tej figurki w cm³?',
        overflow + ' cm³', [(overflow * 2) + ' cm³', (overflow / 10) + ' cm³', (overflow + 100) + ' cm³'],
        'Gdy naczynie jest pełne, objętość przelanej wody = objętość zanurzonego przedmiotu = ' + overflow + ' mL = ' + overflow + ' cm³。', { mode: 'mc' });
    },
    function () { // T10 倒入固定升數的水求水深
      var L = H.pick([20, 25]), W = H.pick([10, 20]);
      var h = H.ri(4, 12);
      var Ltr = H.fmt((L * W * h) / 1000, 1);
      return H.mkQ(1, 'Rozłóż ' + Ltr + ' L czystej wody wlano do pustego prostopadłościennego akwarium o długości ' + L + ' cm i szerokość ' + W + ' cm. Jaka będzie głębokość wody w akwarium w cm?',
        h + ' cm', [(h * 10) + ' cm', H.fmt(h / 10, 1) + ' cm', (h + 2) + ' cm'],
        Ltr + ' L = ' + (L * W * h) + ' cm³; głębokość wody = ' + (L * W * h) + ' ÷ (' + L + ' × ' + W + ') = ' + h + ' cm。', { mode: 'word' });
    },
    function () { // T11 正方體容器容量（立方分米 / 升）
      var s = H.pick([10, 20, 30]);
      var capL = (s * s * s) / 1000;
      return H.mkQ(1, 'Plastikowe pudełko w kształcie sześcianu ma krawędź wewnętrzną długości ' + s + ' cm. Ile maksymalnie litrów wody może pomieścić?',
        capL + ' L', [(s * s * s) + ' L', (s * 3) + ' L', (capL * 10) + ' L'],
        s + ' × ' + s + ' × ' + s + ' = ' + (s * s * s) + ' cm³ = ' + capL + ' L.', { mode: 'fill' });
    },
    function () { // T12 排水法基本條件判斷（概念選擇）
      return H.mkQ(1, 'Który z poniższych warunków 【musi】 być spełniony podczas dokładnego mierzenia objętości nieregularnego kamienia metodą wyporu wody?',
        'Kamień musi być całkowicie zanurzony w wodzie',
        ['Kamień musi unosić się na powierzchni wody', 'Zbiornik musi być najpierw całkowicie wypełniony po brzegi', 'Zbiornik musi być sześcianem', ],
        'Jeśli przedmiot jest zanurzony tylko w połowie, wyparta woda ma objętość równą jedynie zanurzonej części, więc nie zmierzy się całej objętości; dlatego musi być całkowicie zanurzony.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 無蓋厚木箱容量（高只減 1 倍厚度！香港呈分試必考！）
      var th = H.pick([1, 2]);
      var outL = 20 + 2 * th, outW = 15 + 2 * th, outH = 10 + th;
      var cap = 20 * 15 * 10; // 3000 cm³ = 3 L
      var wrongH = 20 * 15 * (10 - th);
      return H.mkQ(2, 'Grube drewniane pudełko 【bez wieczka】 wykonano z desek o grubości ' + th + ' cm. Z zewnątrz zmierzono długość ' + outL + ' cm i szerokość ' + outW + ' cm i wysokości ' + outH + ' cm. Jaka jest jego pojemność w cm³?',
        cap + ' cm³', [wrongH + ' cm³', (outL * outW * outH) + ' cm³', ((outL - th) * (outW - th) * (outH - th)) + ' cm³'],
        'Podchwytliwa pułapka! „Bez wieczka” oznacza, że deska jest tylko na dnie, a góry nie ma: długość wewn. = ' + outL + ' − 2×' + th + ' = 20 cm, szerokość wewn. = ' + outW + ' − 2×' + th + ' = 15 cm, od wysokości wewn. odejmujemy tylko 1× grubość = ' + outH + ' − ' + th + ' = 10 cm! Pojemność = 20×15×10 = ' + cap + ' cm³。',
        { mode: 'word', trap: 'Grube pudełko bez wieczka (od wysokości odejmuje się 1× grubość)' });
    },
    function () { // T14 裝正方體積木「逐邊取整」（切勿用總體積直接除！）
      var s = 3;
      var L = 11, W = 7, Hh = 8; // 3 * 2 * 2 = 12 塊 (vs floor(616/27)=22!)
      var ans = Math.floor(L / s) * Math.floor(W / s) * Math.floor(Hh / s);
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      return H.mkQ(2, 'Wymiary wewnętrzne prostopadłościennego pudełka kartonowego wynoszą: długość ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + Hh + ' cm. Ile maksymalnie sześciennych klocków o krawędzi ' + s + ' cm zmieści się w środku?',
        ans + ' szt.', [wrong + ' szt.', (ans + 4) + ' szt.', (ans * 2) + ' szt.'],
        'Klasyczna pułapka „zaokrąglania wzdłuż każdego wymiaru”! Nie wolno po prostu podzielić objętości (wyszłoby błędnie ' + wrong + ' szt.), trzeba sprawdzić dla każdej krawędzi osobno: długość 11÷3=3 szt., szerokość 7÷3=2 szt., wysokość 8÷3=2 warstwy, więc maksymalnie zmieści się 3 × 2 × 2 = ' + ans + ' jabłek.',
        { mode: 'mc', trap: 'Zaokrąglanie w dół dla każdego boku przy układaniu klocków' });
    },
    function () { // T15 水未滿但放入大物體導致「滿箱後再溢出」！
      var L = 20, W = 10, boxH = 15, h1 = 12;
      var overflow = H.pick([150, 250, 350]);
      var emptySpace = L * W * (boxH - h1); // 600
      var vol = emptySpace + overflow;
      return H.mkQ(2, 'dł. ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + boxH + ' cm znajdowała się woda o głębokości ' + h1 + ' cm. Po włożeniu dużego kamienia (całkowicie zanurzonego) zbiornik napełnił się i przelało się ' + overflow + ' mL wody. Jaka jest objętość dużego kamienia w cm³?',
        vol + ' cm³', [overflow + ' cm³', emptySpace + ' cm³', (L * W * h1 + overflow) + ' cm³'],
        'Pułapka z dopełnieniem i przelaniem: objętość kamienia = dopełnienie wolnego miejsca + przelana woda = ' + L + '×' + W + '×(' + boxH + '−' + h1 + ') + ' + overflow + ' = ' + emptySpace + ' + ' + overflow + ' = ' + vol + ' cm³!',
        { mode: 'word', trap: 'Przelanie wody po włożeniu bryły do niepełnego zbiornika' });
    },
    function () { // T16 單位混用（長 0.5 米、闊 20 厘米、水位上升 40 毫米）
      var Lcm = 50, Wcm = 20, dhCm = H.pick([3, 4, 5]);
      var vol = Lcm * Wcm * dhCm;
      return H.mkQ(2, 'Prostopadłościenny zbiornik ma wewnątrz „długość 0.5 m” i „szerokość 20 cm”. Po całkowitym zanurzeniu modelu poziom wody podniósł się o „ ' + (dhCm * 10) + ' mm”. Jaka jest objętość modelu w cm³?',
        vol + ' cm³', [(0.5 * 20 * dhCm * 10) + ' cm³', (vol * 10) + ' cm³', (vol / 10) + ' cm³'],
        'Najpierw zamieniamy wszystkie jednostki na centymetry: 0.5 m = 50 cm, ' + (dhCm * 10) + ' mm = ' + dhCm + ' cm; objętość = 50 × 20 × ' + dhCm + ' = ' + vol + ' cm³。',
        { mode: 'fill', trap: 'Mieszanie trzech jednostek: m, cm i mm' });
    },
    function () { // T17 問「上升至多少 cm」vs「上升了多少 cm」（審題關鍵字！）
      var L = 20, W = 10, h1 = H.ri(6, 9), dh = H.ri(2, 4), vol = L * W * dh;
      return H.mkQ(2, 'dł. ' + L + ' cm i szerokość ' + W + ' cm woda miała początkowo głębokość ' + h1 + ' cm. Po włożeniu kamienia ozdobnego o objętości ' + vol + ' cm³ (całkowicie zanurzonego, bez przelania wody) do ilu cm 【wzrosła】 teraz głębokość wody?',
        (h1 + dh) + ' cm', [dh + ' cm', (h1 + dh + 2) + ' cm', (h1 - dh) + ' cm'],
        'Pułapka w treści: „wzrosła o” wynosi ' + dh + ' cm, ale pytanie dotyczy tego, „do ilu wzrosła”, więc obecna głębokość = ' + h1 + ' + ' + dh + ' = ' + (h1 + dh) + ' cm!',
        { mode: 'mc', trap: 'Pułapka słów kluczowych: „wzrosła o” vs „wzrosła do”' });
    },
    function () { // T18 一大一小兩件物體先後放入（分步相減求第二件）
      var L = 10, W = 10, h0 = 6, h1 = 9, h2 = H.pick([11, 12, 13]);
      var vB = L * W * (h2 - h1);
      return H.mkQ(2, 'Zbiornik o polu podstawy 100 cm² miał początkowo głębokość wody ' + h0 + ' cm. Po włożeniu najpierw dużej kulki głębokość wody wzrosła do ' + h1 + ' cm; po dołożeniu małej kulki (obie kulki są zanurzone) głębokość wody wzrosła do ' + h2 + ' cm. Jaka jest objętość małej kulki w cm³?',
        vB + ' cm³', [(L * W * (h2 - h0)) + ' cm³', (L * W * (h1 - h0)) + ' cm³', (L * W * h2) + ' cm³'],
        'Mała kulka podniosła poziom wody tylko z ' + h1 + ' cm do ' + h2 + ' cm, więc objętość małej kulki = 100 × (' + h2 + ' − ' + h1 + ') = ' + vB + ' cm³ (nie odejmuj początkowej głębokości wody ' + h0 + ' cm)。',
        { mode: 'fill', trap: 'Przy kolejnym wkładaniu dwóch przedmiotów bierzemy pod uwagę tylko drugą różnicę poziomu wody' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 一個大球＋兩個小球 vs 一個大球＋五個小球（消元比較求單球體積！）
      var vSmall = H.pick([30, 40, 50, 60]);
      var vBig = H.pick([120, 150, 180]);
      var w1 = vBig + 2 * vSmall;
      var w2 = vBig + 5 * vSmall;
      return H.mkQ(3, 'Do naczynia przelewowego napełnionego wodą po brzegi włożono 1 dużą i 2 małe metalowe kulki – wylało się ' + w1 + ' mL wody; po włożeniu 1 dużej i 5 małych metalowych kulek wylało się ' + w2 + ' mL wody. Jaka jest objętość każdej dużej metalowej kulki w cm³?',
        vBig + ' cm³', [vSmall + ' cm³', (w1 - vSmall) + ' cm³', (vBig + vSmall) + ' cm³'],
        'Różnica między dwoma przypadkami to 3 małe kulki: (' + w2 + ' − ' + w1 + ') ÷ 3 = ' + vSmall + ' cm³; duża kulka = ' + w1 + ' − 2 × ' + vSmall + ' = ' + vBig + ' cm³。',
        { mode: 'word', trap: 'Wyznaczanie objętości małej i dużej kulki metodą wypierania wody' });
    },
    function () { // T20 水箱倒水轉換容器（體積不變求新水深）
      var L1 = 20, W1 = 15, h1 = H.pick([8, 10, 12]);
      var L2 = 25, W2 = 12;
      var h2 = (L1 * W1 * h1) / (L2 * W2);
      return H.mkQ(3, 'Zbiornik A ma długość ' + L1 + ' cm i szerokość ' + W1 + ' cm, a woda sięga w nim na głębokość ' + h1 + ' cm. Całą wodę ze zbiornika A przelano do pustego zbiornika B o długości ' + L2 + ' cm i szerokość ' + W2 + ' cm. Jaka jest głębokość wody w zbiorniku B w cm?',
        h2 + ' cm', [h1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Objętość wody nie zmienia się: ' + L1 + ' × ' + W1 + ' × ' + h1 + ' = ' + (L1 * W1 * h1) + ' cm³; głębokość wody w zbiorniku B = ' + (L1 * W1 * h1) + ' ÷ (' + L2 + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'word', trap: 'Przelanie wody do innego naczynia nie zmienia jej objętości' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 07. MATH-P6-07-CIRCUM：圓周（一）（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-07-CIRCUM'] = [
    function () { // T01 已知直徑求圓周（π = 3.14，附圖）
      var d = H.pick([6, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Jak pokazano na rysunku, średnica koła wynosi ' + d + ' cm. Oblicz obwód tego koła. (Przyjmij π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(c * 2, 2)) + ' cm', H.fmt(H.rd(c / 2, 2)) + ' cm', H.fmt(H.rd(3.14 * (d / 2) * (d / 2), 2)) + ' cm'],
        'Obwód = π × średnica = 3.14 × ' + d + ' = ' + H.fmt(c) + ' cm。', { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T02 已知半徑求圓周（π = 3.14，附圖）
      var r = H.pick([4, 5, 6, 8, 10, 12]);
      var c = H.rd(2 * r * 3.14, 2);
      return H.mkQ(1, 'Jak pokazano na rysunku, promień koła wynosi ' + r + ' cm. Oblicz obwód tego koła. (Przyjmij π = 3.14)',
        H.fmt(c) + ' cm', [H.fmt(H.rd(r * 3.14, 2)) + ' cm', H.fmt(H.rd(r * r * 3.14, 2)) + ' cm', H.fmt(H.rd(c + 3.14, 2)) + ' cm'],
        'Najpierw wyznacz średnicę z promienia: ' + r + ' × 2 = ' + (2 * r) + ' cm; obwód = 3.14 × ' + (2 * r) + ' = ' + H.fmt(c) + ' cm。',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T03 已知 7 的倍數直徑求圓周（π = 22/7）
      var d = H.pick([7, 14, 21, 28, 35, 42]);
      var c = (d * 22) / 7;
      return H.mkQ(1, 'Średnica okrągłego talerza wynosi ' + d + ' cm. Ile wynosi jego obwód w cm? (Przyjmij π = 22/7)',
        c + ' cm', [(c * 2) + ' cm', (c / 2) + ' cm', (d * 3) + ' cm'],
        'Ponieważ średnica jest wielokrotnością 7, najłatwiej skrócić, przyjmując π = 22/7: ' + d + ' × 22/7 = ' + c + ' cm。', { mode: 'fill' });
    },
    function () { // T04 已知 7 的倍數半徑求圓周（π = 22/7）
      var r = H.pick([7, 14, 21, 35]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Promień okrągłego klombu wynosi ' + r + ' m. Wokół klombu ma stanąć ogrodzenie z siatki. Ile metrów siatki potrzeba? (Przyjmij π = 22/7)',
        c + ' m', [(c / 2) + ' m', (r * 2) + ' m', (c + 22) + ' m'],
        'Obwód = 2 × ' + r + ' × 22/7 = ' + c + ' m.', { mode: 'word' });
    },
    function () { // T05 已知圓周反求直徑（π = 3.14）
      var d = H.pick([5, 8, 10, 12, 15, 20]);
      var c = H.rd(d * 3.14, 2);
      return H.mkQ(1, 'Obwód koła wynosi ' + H.fmt(c) + ' cm. Ile wynosi jego średnica w cm? (Przyjmij π = 3.14)',
        d + ' cm', [(d / 2) + ' cm', (d * 2) + ' cm', H.fmt(H.rd(c * 3.14, 1)) + ' cm'],
        'Średnica = obwód ÷ π = ' + H.fmt(c) + ' ÷ 3.14 = ' + d + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知圓周反求半徑（π = 22/7）
      var r = H.pick([7, 14, 21, 28]);
      var c = (2 * r * 22) / 7;
      return H.mkQ(1, 'Sznurek o długości ' + c + ' cm drutu zwinięto dokładnie w jeden okrąg. Ile wynosi promień tego okręgu w cm? (Przyjmij π = 22/7)',
        r + ' cm', [(r * 2) + ' cm', (r / 2) + ' cm', (c / 2) + ' cm'],
        'Średnica = ' + c + ' ÷ 22/7 = ' + (r * 2) + ' cm; promień = ' + (r * 2) + ' ÷ 2 = ' + r + ' cm。', { mode: 'fill' });
    },
    function () { // T07 車輪滾動 N 圈的距離（米）
      var d = H.pick([50, 60, 70]);
      var turns = H.pick([10, 20, 50]);
      var pi = d === 70 ? (22 / 7) : 3.14;
      var distM = H.rd((d * pi * turns) / 100, 2);
      var piLbl = d === 70 ? '22/7' : '3.14';
      return H.mkQ(1, 'Średnica koła roweru wynosi ' + d + ' cm. Koło wykonało do przodu ' + turns + ' obrotów. Ile metrów przejechał rower? (Przyjmij π = ' + piLbl + ')',
        H.fmt(distM) + ' m', [H.fmt(H.rd(distM * 100, 1)) + ' m', H.fmt(H.rd(distM / 2, 2)) + ' m', H.fmt(H.rd(distM * 2, 2)) + ' m'],
        'Droga w 1 obrocie = ' + d + ' × ' + piLbl + ' = ' + H.fmt(H.rd(d * pi, 1)) + ' cm；' + turns + ' obrotów = ' + H.fmt(H.rd(d * pi * turns, 1)) + ' cm = ' + H.fmt(distM) + ' m (pamiętaj o zamianie na metry!).',
        { mode: 'word' });
    },
    function () { // T08 圓的性質概念判斷（最長弦、無數條對稱軸）
      return H.mkQ(1, 'Które z poniższych stwierdzeń o własnościach koła jest PRAWDZIWE?',
        'W tym samym kole średnica jest 2 razy dłuższa od promienia, a koło ma nieskończenie wiele osi symetrii',
        ['Dokładna wartość liczby π wynosi dokładnie 3.14', 'Liczba π dla dużego koła jest większa niż dla małego koła', 'Koło ma tylko 4 osie symetrii'],
        'Niezależnie od wielkości koła liczba π jest stałym ułamkiem dziesiętnym nieskończonym nieokresowym (ok. 3.14159…), a 3.14 to tylko przybliżenie; koło ma nieskończenie wiele osi symetrii.', { mode: 'mc' });
    },
    function () { // T09 兩個圓的圓周相差（直徑差 × π）
      var d1 = H.pick([14, 21, 28]), d2 = d1 - 7;
      var diff = ((d1 - d2) * 22) / 7;
      return H.mkQ(1, 'Średnica dużego koła wynosi ' + d1 + ' cm, a średnica małego koła wynosi ' + d2 + ' cm. O ile cm obwód dużego koła jest dłuższy od obwodu małego koła? (Przyjmij π = 22/7)',
        diff + ' cm', [(diff * 2) + ' cm', '7 cm', (diff + 7) + ' cm'],
        'Różnica obwodów = (' + d1 + ' − ' + d2 + ') × 22/7 = 7 × 22/7 = ' + diff + ' cm。', { mode: 'fill' });
    },
    function () { // T10 時鐘分針針尖 1 小時走過距離
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * r * pi, 2);
      return H.mkQ(1, 'Wskazówka minutowa zegara ściennego ma długość ' + r + ' cm. Jaką drogę w cm pokona koniec tej wskazówki w ciągu 1 godziny? (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(r * pi, 2)) + ' cm', H.fmt(H.rd(ans * 12, 1)) + ' cm', H.fmt(H.rd(r * r * pi, 1)) + ' cm'],
        'Długość wskazówki minutowej to promień ' + r + ' cm; w ciągu 1 godziny wykonuje 1 pełny obrót: 2 × ' + r + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓周與半徑倍數變化規律
      var k = H.pick([2, 3, 4]);
      return H.mkQ(1, 'Jeśli promień koła zwiększymy ' + k + ' -krotnie, ile razy zwiększy się jego obwód?',
        k + ' razy', [(k * k) + ' razy', (k * 2) + ' razy', 'Nie zmieni się'],
        'Ponieważ C = 2πr, obwód jest wprost proporcjonalny do promienia; gdy promień rośnie ' + k + ' -krotnie, obwód również rośnie ' + k + ' -krotnie (to pole rośnie ' + (k * k) + ' -krotnie!).', { mode: 'mc' });
    },
    function () { // T12 繩子繞樹幹 N 圈求樹幹直徑
      var d = H.pick([20, 30, 40]);
      var wraps = H.pick([3, 4, 5]);
      var rope = H.rd(d * 3.14 * wraps, 2);
      return H.mkQ(1, 'Z drutu o długości ' + H.fmt(rope) + ' cm sznurka dokładnie oplata okrągły pień drzewa ' + wraps + ' razy. Ile wynosi średnica przekroju pnia w cm? (Przyjmij π = 3.14)',
        d + ' cm', [(d * wraps) + ' cm', (d / 2) + ' cm', (d + 10) + ' cm'],
        'Najpierw oblicz obwód 1 okrążenia: ' + H.fmt(rope) + ' ÷ ' + wraps + ' = ' + H.fmt(H.rd(d * 3.14, 2)) + ' cm; średnica = ÷ 3.14 = ' + d + ' cm。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 繩子繞圓柱後還「餘下」一段（先減餘繩再求直徑）
      var d = H.pick([14, 21, 28]), wraps = 2, extra = H.ri(6, 18);
      var total = (d * 22 / 7) * wraps + extra;
      return H.mkQ(2, H.pick(H.NAMES) + ' Z drutu o długości ' + total + ' cm sznurka owinięto wokół walcowatej puszki ' + wraps + ' razy i zostało jeszcze ' + extra + ' cm. Jaka jest średnica podstawy puszki w cm? (Przyjmij π = 22/7)',
        d + ' cm', [H.fmt(H.rd(total / wraps / (22 / 7), 1)) + ' cm', (d * 2) + ' cm', (d / 2) + ' cm'],
        'Najpierw odejmij pozostałe ' + extra + ' cm：(' + total + ' − ' + extra + ') ÷ ' + wraps + ' = ' + (d * 22 / 7) + ' cm; średnica = ÷ 22/7 = ' + d + ' cm。',
        { mode: 'word', trap: 'Najpierw odejmij resztę sznurka, potem podziel przez liczbę okrążeń' });
    },
    function () { // T14 長方形紙剪出【最大】的圓求圓周（直徑 = 闊，非長！）
      var W = H.pick([14, 20, 28]), L = W + H.pick([6, 10, 12]);
      var pi = W === 20 ? 3.14 : (22 / 7);
      var piLbl = W === 20 ? '3.14' : '22/7';
      var ans = H.rd(W * pi, 2);
      return H.mkQ(2, 'Z prostokątnej kartki o długości ' + L + ' cm i szerokość ' + W + ' cm wycięto NAJWIĘKSZE możliwe koło. Ile wynosi obwód tego koła w cm? (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(L * pi, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', (2 * (L + W)) + ' cm'],
        'Średnica największego koła jest ograniczona krótszym bokiem prostokąta (szerokość ' + W + ' cm, a nie długość ' + L + ' cm)! Obwód = ' + W + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'mc', trap: 'Wycinanie największego koła z prostokąta (średnica = szerokość)' });
    },
    function () { // T15 滾輪測距離（已知距離「米」求轉動圈數 — 單位混用！）
      var r = 35; // d = 70 cm -> C = 220 cm = 2.2 m
      var turns = H.pick([20, 30, 50, 100]);
      var distM = H.rd(2.2 * turns, 1);
      return H.mkQ(2, 'Promień koła pomiarowego wynosi ' + r + ' cm. Koło przetoczyło się po prostej bieżni na dystansie ' + H.fmt(distM) + ' m. Ile pełnych obrotów wykonało koło? (Przyjmij π = 22/7)',
        turns + ' okrążeń', [(turns * 2) + ' okrążeń', H.fmt(turns / 100) + ' okrążeń', (turns + 10) + ' okrążeń'],
        '1 obrót = 2 × 35 × 22/7 = 220 cm = 2.2 m; liczba obrotów = ' + H.fmt(distM) + ' ÷ 2.2 = ' + turns + ' obrotów (podwójna pułapka: podany promień + zamiana m/cm).',
        { mode: 'word', trap: 'Promień × 2 + mieszanie jednostek m i cm' });
    },
    function () { // T16 時鐘分針經過「半小時」或「45 分鐘」走過弧長
      var r = H.pick([14, 28]);
      var mins = H.pick([15, 30, 45]);
      var ans = (2 * r * 22 / 7) * (mins / 60);
      return H.mkQ(2, 'Wskazówka minutowa dużego zegara ma długość ' + r + ' cm. Od godziny 14:00 do 14: ' + mins + ' , jaką drogę w cm pokonał koniec wskazówki minutowej? (Przyjmij π = 22/7)',
        ans + ' cm', [(2 * r * 22 / 7) + ' cm', (ans / 2) + ' cm', (r * 22 / 7) + ' cm'],
        'Upłynęło ' + mins + ' minut, czyli ' + H.frac(mins, 60) + ' obrotu; droga = 2 × ' + r + ' × 22/7 × ' + H.frac(mins, 60) + ' = ' + ans + ' cm。',
        { mode: 'fill', trap: 'Przeliczanie minut na ułamek pełnego obrotu tarczy zegara' });
    },
    function () { // T17 鐵線由正方形改圍成圓形（周界不變反求直徑）
      var d = H.pick([14, 28]);
      var c = (d * 22) / 7; // 44 or 88 -> divisible by 4!
      var side = c / 4;
      return H.mkQ(2, 'Drut, z którego utworzono dokładnie kwadrat o boku ' + side + ' cm, wyprostowano i ponownie zgięto w koło. Jaka jest średnica tego koła w cm? (Przyjmij π = 22/7)',
        d + ' cm', [(d / 2) + ' cm', (side * 2) + ' cm', c + ' cm'],
        'Całkowita długość drutu pozostaje bez zmian = ' + side + ' × 4 = ' + c + ' cm; średnica koła = ' + c + ' ÷ 22/7 = ' + d + ' cm。',
        { mode: 'fill', trap: 'Przekształcenie kwadratu w koło nie zmienia obwodu' });
    },
    function () { // T18 問「圓周」卻給「正方形內切圓」提示誤導
      var s = H.pick([10, 14, 20]);
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * pi, 2);
      return H.mkQ(2, 'Jak pokazano na rysunku, koło jest wpisane dokładnie w kwadrat o boku ' + s + ' cm. Oblicz obwód tego koła. (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [(s * 4) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm', H.fmt(H.rd((s / 2) * (s / 2) * pi, 2)) + ' cm'],
        'Średnica koła wpisanego jest równa bokowi kwadratu ' + s + ' cm (nie promieniowi!), obwód = ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.ringOrSquare('square', s, 0, 'cm'), trap: 'Bok kwadratu = średnica koła wpisanego' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 捆綁兩個相同圓柱罐子一圈所需繩長（1 個圓周 ＋ 2 條直徑！）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var ans = H.rd(d * pi + 2 * d, 2);
      return H.mkQ(3, 'Sznurkiem ciasno związano razem 2 walcowate puszki napoju o jednakowej średnicy przekroju ' + d + ' cm (nie licząc długości na węzeł). Ile co najmniej cm sznurka potrzeba? (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(2 * d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm', H.fmt(H.rd(d * pi + 4 * d, 2)) + ' cm'],
        'Dwa półkola po lewej i prawej stronie dają razem 1 pełny obwód koła (' + H.fmt(H.rd(d * pi, 2)) + ' cm), a górny i dolny odcinek prosty mają długość po 1 średnicy (2 × ' + d + ' = ' + (2 * d) + ' cm), łącznie ' + H.fmt(ans) + ' cm!',
        { mode: 'word', trap: 'Związanie 2 puszek = 1 obwód koła + 2 średnice' });
    },
    function () { // T20 兩個同心圓跑道內外圈起跑線相差（2π × 跑道闊度）
      var gap = H.pick([1, 1.5, 2]);
      var diff = H.rd(2 * 3.14 * gap, 2);
      return H.mkQ(3, 'Na okrągłym stadionie są dwa współśrodkowe tory: wewnętrzny i zewnętrzny, oddalone od siebie o ' + gap + ' m (promień wewnętrznego toru to 20 m). O ile metrów tor zewnętrzny jest dłuższy od wewnętrznego na jednym okrążeniu? (Przyjmij π = 3.14)',
        H.fmt(diff) + ' m', [H.fmt(H.rd(3.14 * gap, 2)) + ' m', gap + ' m', H.fmt(H.rd(2 * 3.14 * 20, 2)) + ' m'],
        'Promień zewnętrzny jest większy od wewnętrznego o ' + gap + ' m, różnica obwodów = 2 × 3.14 × ' + gap + ' = ' + H.fmt(diff) + ' m (nie zależy to od promienia wewnętrznego 20 m!).',
        { mode: 'word', trap: 'Różnica obwodów kół współśrodkowych = 2π × szerokość' });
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
      return H.mkQ(1, 'Średnica półkola wynosi ' + d + ' cm. Oblicz długość ŁUKU tego półkola (bez średnicy; przyjmij π = ' + piLbl + '): ',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + d, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm'],
        'Uwaga: pytanie dotyczy tylko długości łuku: długość łuku półkola = ' + d + ' × ' + piLbl + ' ÷ 2 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 半圓周界（已知直徑，附圖）
      var d = H.pick([10, 14, 20, 28]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(1, 'Jak pokazano na rysunku, oblicz OBWÓD półkola o średnicy ' + d + ' cm. (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + d / 2, 2)) + ' cm', H.fmt(H.rd(d * pi, 2)) + ' cm'],
        'Obwód półkola = długość łuku półkola + średnica = ' + H.fmt(arc) + ' + ' + d + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_d', d, 0, 'cm') });
    },
    function () { // T03 半圓周界（已知半徑，附圖）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd(r * pi, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Jak pokazano na rysunku, promień półkola wynosi ' + r + ' cm. Oblicz obwód tego półkola. (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * arc, 2)) + ' cm'],
        'Obwód półkola = πr + 2r = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm (pamiętaj o dodaniu dwóch promieni, czyli średnicy!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T04 四分一圓周界（附圖）
      var r = H.pick([7, 10, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 4, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Jak pokazano na rysunku, oblicz obwód ćwiartki koła o promieniu ' + r + ' cm. (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Obwód ćwiartki koła = 1/4 obwodu koła + dwa promienie = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T05 跑道周界（兩半圓 + 兩直道，附圖）
      var d = H.pick([28, 42, 70]), straight = H.pick([50, 80, 100]);
      var c = (d * 22) / 7;
      var ans = c + 2 * straight;
      return H.mkQ(1, 'Jak pokazano na rysunku, bieżnia stadionu składa się z prostokąta pośrodku oraz dwóch półkoli po bokach. Proste odcinki mają długość ' + straight + ' m, a szerokość (średnica półkoli) wynosi ' + d + ' m. Jaka jest całkowita długość jednego okrążenia bieżni w metrach? (Przyjmij π = 22/7)',
        ans + ' m', [(c + straight) + ' m', (c + 2 * straight + 2 * d) + ' m', (2 * (straight + d)) + ' m'],
        'Lewe i prawe półkole tworzą razem 1 pełny obwód koła (' + d + ' × 22/7 = ' + c + ' m), plus górny i dolny odcinek prosty (' + straight + ' × 2 = ' + (2 * straight) + ' m), łącznie ' + ans + ' m (nie dodawaj przerywanych średnic!).',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, straight, 'm') });
    },
    function () { // T06 3/4 圓（缺一角食鬼）周界
      var r = H.pick([7, 14, 20]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) * 0.75, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Z okrągłej pizzy (o promieniu ' + r + ' cm) odcięto 1/4. Ile wynosi obwód pozostałych 3/4 pizzy w cm? (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        'Obwód = 3/4 obwodu koła + dwa promienie wzdłuż cięcia = ' + H.fmt(arc) + ' + ' + (2 * r) + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T07 60° 扇形弧長
      var r = H.pick([6, 12, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 6, 2);
      return H.mkQ(1, 'Wycinek koła ma kąt środkowy 60° i promień ' + r + ' cm. Jaka jest długość jego łuku w cm? (Przyjmij π = ' + piLbl + ')',
        H.fmt(arc) + ' cm', [H.fmt(H.rd(arc + 2 * r, 2)) + ' cm', H.fmt(H.rd(arc * 2, 2)) + ' cm', H.fmt(H.rd(arc / 2, 2)) + ' cm'],
        '60° ÷ 360° = 1/6 koła; długość łuku = 2 × ' + r + ' × ' + piLbl + ' × 1/6 = ' + H.fmt(arc) + ' cm。', { mode: 'fill' });
    },
    function () { // T08 120° 扇形周界
      var r = H.pick([6, 15, 21]);
      var pi = r === 21 ? (22 / 7) : 3.14;
      var piLbl = r === 21 ? '22/7' : '3.14';
      var arc = H.rd((2 * r * pi) / 3, 2);
      var ans = H.rd(arc + 2 * r, 2);
      return H.mkQ(1, 'Wycinek koła ma kąt środkowy 120° i promień ' + r + ' cm. Ile wynosi jego OBWÓD w cm? (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm', H.fmt(H.rd(2 * r * pi, 2)) + ' cm'],
        '120°/360° = 1/3 obwodu koła = ' + H.fmt(arc) + ' cm, plus dwa promienie ' + (2 * r) + ' cm, obwód = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 拱門形（上方半圓 + 下方長方形 3 條邊）
      var d = H.pick([14, 20]), sideH = H.pick([12, 15, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 2, 2);
      var ans = H.rd(arc + d + 2 * sideH, 2);
      return H.mkQ(1, 'Łukowate drzwi składają się u dołu z prostokąta o szerokości ' + d + ' cm i wysokości ' + sideH + ' cm, a na górze z półkola o średnicy ' + d + ' cm. Oblicz obwód zewnętrzny całych drzwi. (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + d, 2)) + ' cm', H.fmt(H.rd(arc + 2 * sideH, 2)) + ' cm', H.fmt(H.rd(d * pi + 2 * sideH, 2)) + ' cm'],
        'Obwód zewnętrzny składa się z: długości łuku półkola (' + H.fmt(arc) + ') + dwóch prostych boków po lewej i prawej (' + (2 * sideH) + ') + dolnej krawędzi (' + d + ')= ' + H.fmt(ans) + ' cm (krawędzi wewnętrznych nie należy liczyć podwójnie).', { mode: 'word' });
    },
    function () { // T10 靠牆圍半圓形菜園（直徑靠牆不需圍欄！）
      var d = H.pick([14, 21, 28]);
      var ans = (d * 22 / 7) / 2;
      return H.mkQ(1, 'Rolnik ogrodził płotem przy prostej ścianie warzywnik w kształcie półkola o średnicy ' + d + ' m (strona przy ścianie nie wymaga płotu). Ile metrów płotu potrzebuje? (Przyjmij π = 22/7)',
        ans + ' m', [(ans + d) + ' m', (ans * 2) + ' m', (ans + d / 2) + ' m'],
        'Średnica przylega do ściany, więc wystarczy ogrodzić długość łuku półkola: ' + d + ' × 22/7 ÷ 2 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T11 兩個相等半圓背對背拼合（S 形波浪弧長）
      var d = H.pick([14, 20]);
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var ans = H.rd(d * pi, 2);
      return H.mkQ(1, 'Połączono końcami dwa łuki półokręgów o tej samej średnicy ' + d + ' cm, tworząc krzywą w kształcie litery „S”. Jaka jest całkowita długość tej krzywej w cm? (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans + 2 * d, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Dwa jednakowe łuki półokręgów tworzą razem dokładnie 1 pełny obwód koła: ' + d + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。', { mode: 'fill' });
    },
    function () { // T12 概念辨析：圓切成兩個半圓，周界總和增加了多少？
      var d = H.pick([10, 12, 16, 20]);
      return H.mkQ(1, 'Okrągłą kartkę o średnicy ' + d + ' cm rozcięto wzdłuż średnicy na dwa półkola. O ile cm suma obwodów tych dwóch półkoli 【zwiększyła się】 w porównaniu z obwodem pierwotnego koła?',
        (d * 2) + ' cm', [d + ' cm', '0 cm (suma obwodów się nie zmienia)', (d / 2) + ' cm'],
        'Jedno cięcie tworzy „dwie średnice” jako nowe krawędzie, więc suma obwodów wzrasta o 2 × ' + d + ' = ' + (d * 2) + ' cm!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 忘加直徑陷阱（半圓周界標準選擇題）
      var r = H.pick([7, 14]);
      var arc = (r * 22) / 7;
      var ans = arc + 2 * r;
      return H.mkQ(2, 'Półokrągła deseczka ma promień ' + r + ' cm. Jaki jest jej obwód w cm? (Przyjmij π = 22/7)',
        ans + ' cm', [arc + ' cm', (arc + r) + ' cm', (2 * arc) + ' cm'],
        'Najczęstsza pułapka w 6. klasie! Do obwodu półkola należy dodać „średnicę (2r = ' + (2 * r) + ' cm)": ' + arc + ' + ' + (2 * r) + ' = ' + ans + ' cm (dodanie tylko 1 promienia lub pominięcie średnicy powoduje błąd w całym zadaniu).',
        { mode: 'mc', trap: 'Do obwodu półkola należy dodać średnicę (2r)' });
    },
    function () { // T14 已知半圓周界反推半徑／直徑（高頻名校題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var p = H.rd(r * pi + 2 * r, 2); // e.g. r=7 -> 36; r=10 -> 51.4
      return H.mkQ(2, 'Obwód półkola wynosi ' + H.fmt(p) + ' cm. Oblicz promień tego półkola. (Przyjmij π = ' + piLbl + ')',
        r + ' cm', [(r * 2) + ' cm', H.fmt(H.rd(p / pi, 1)) + ' cm', (r + 2) + ' cm'],
        'Obwód półkola = (π + 2) × r; r = ' + H.fmt(p) + ' ÷ (' + piLbl + ' + 2) = ' + r + ' cm (nie dziel bezpośrednio przez π!).',
        { mode: 'word', trap: 'Wyznaczanie promienia z obwodu półkola (÷ (π + 2))' });
    },
    function () { // T15 跑道「跑 N 圈」＋ 單位混用（直道米、闊厘米或總距離公里）
      var d = 70, straight = 90; // 1 圈 = 220 + 180 = 400 m!
      var laps = H.pick([3, 4, 5]);
      var totalKm = H.fmt((400 * laps) / 1000, 1);
      return H.mkQ(2, H.pick(H.NAMES) + ' przebiegła wokół standardowej bieżni o prostych odcinkach długości 90 m i półkolistych końcach o średnicy 70 m ' + laps + ' okrążeń. Ile 【kilometrów】 łącznie przebiegła? (Przyjmij π = 22/7)',
        totalKm + ' km', [(400 * laps) + ' km', H.fmt((400 * laps + 140 * laps) / 1000, 2) + ' km', H.fmt((400 * laps) / 100, 1) + ' km'],
        '1 okrążenie = 70 × 22/7 + 90 × 2 = 220 + 180 = 400 m; ' + laps + ' razy = ' + (400 * laps) + ' m = ' + totalKm + ' km (uwaga: zamiana metrów na kilometry to ÷ 1000!).',
        { mode: 'word', trap: 'Wiele okrążeń bieżni + pułapka zamiany m na km' });
    },
    function () { // T16 雙半圓太極／大小半圓組合周界（大弧 ＋ 兩小弧，無直邊！）
      var D = H.pick([14, 28]); // 大半圓直徑 D，底下兩個直徑 D/2 的小半圓 -> 總周界剛好 = πD！
      var ans = (D * 22) / 7;
      return H.mkQ(2, 'Figura składa się u góry z 1 dużego łuku półokręgu o średnicy ' + D + ' cm oraz u dołu z 2 małych łuków półokręgów o średnicy ' + (D / 2) + ' cm każdy (bez odcinków prostych). Jaki jest obwód tej figury w cm? (Przyjmij π = 22/7)',
        ans + ' cm', [(ans + D) + ' cm', (ans / 2) + ' cm', (ans * 1.5) + ' cm'],
        'Duży łuk półokręgu = ' + (ans / 2) + ' cm; dwa małe łuki półokręgów razem tworzą dokładnie 1 okrąg o średnicy ' + (D / 2) + ' cm, obwód = ' + (ans / 2) + ' cm; łączny obwód = ' + ans + ' cm!',
        { mode: 'mc', trap: 'Duży łuk półokręgu + dwa małe łuki półokręgów (bez średnic)' });
    },
    function () { // T17 扇形周界給「圓心角 90°」與「直徑」混淆陷阱！
      var d = H.pick([20, 28]);
      var r = d / 2;
      var pi = d === 28 ? (22 / 7) : 3.14;
      var piLbl = d === 28 ? '22/7' : '3.14';
      var arc = H.rd((d * pi) / 4, 2);
      var ans = H.rd(arc + d, 2);
      return H.mkQ(2, 'Z okrągłej pizzy o 【średnicy】 ' + d + ' cm wycięto wycinek koła o kącie środkowym 90°. Jaki jest obwód tego wycinka w cm? (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(arc + 2 * d, 2)) + ' cm', H.fmt(arc) + ' cm', H.fmt(H.rd(arc + r, 2)) + ' cm'],
        'W zadaniu podano średnicę ' + d + ' cm (promień ' + r + ' cm): długość łuku = ' + d + ' × ' + piLbl + ' ÷ 4 = ' + H.fmt(arc) + ' cm, plus dwa promienie (razem ' + d + ' cm)= ' + H.fmt(ans) + ' cm。',
        { mode: 'fill', trap: 'Obwód wycinka koła 90° przy danej średnicy' });
    },
    function () { // T18 跑道內加兩條虛線直徑是多餘干擾（概念判斷）
      return H.mkQ(2, 'Które z poniższych wyrażeń poprawnie oblicza 【obwód zewnętrzny】 standardowej bieżni złożonej z prostokąta i dwóch półkoli po bokach? (Niech długość prostej wynosi L, a średnica półkola D)',
        'π × D + 2 × L',
        ['π × D + 2 × L + 2 × D', 'π × D + L', '2 × π × D + 2 × L'],
        'Dwie wewnętrzne średnice leżą wewnątrz figury i nie należą do obwodu zewnętrznego, dlatego liczymy tylko „1 pełny obwód koła (πD) + 2 proste odcinki (2L)”.',
        { mode: 'mc', trap: 'Obwód zewnętrzny nie obejmuje krawędzi wewnętrznych' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓環扇形（同心圓 1/4 圓環周界）
      var R = 14, r = 7; // outer arc = 22, inner arc = 11, two straight segments = 2*(14-7)=14 -> 47 cm!
      var ans = 22 + 11 + 2 * (R - r);
      return H.mkQ(3, 'Papierowy wachlarz ma kształt „ćwiartki pierścienia kołowego” o promieniu dużego koła 14 cm i promieniu małego koła 7 cm. Oblicz obwód tego wachlarza. (Przyjmij π = 22/7)',
        ans + ' cm', ['33 cm', '40 cm', '61 cm'],
        'Długość łuku zewnętrznego = 2×14×22/7÷4 = 22 cm; długość łuku wewnętrznego = 2×7×22/7÷4 = 11 cm; oba proste boki mają po (14 − 7) = 7 cm, czyli razem 22 + 11 + 7×2 = ' + ans + ' cm!',
        { mode: 'word', trap: 'Obwód wycinka pierścienia = łuk zewn. + łuk wewn. + 2×szerokość pierścienia' });
    },
    function () { // T20 正方形四邊各向外貼一個半圓（四葉花周界）
      var s = H.pick([7, 10, 14]);
      var pi = s === 10 ? 3.14 : (22 / 7);
      var piLbl = s === 10 ? '3.14' : '22/7';
      var ans = H.rd(2 * s * pi, 2); // 4 個半圓 = 2 個完整圓周！
      return H.mkQ(3, 'Na czterech bokach kwadratu o boku ' + s + ' cm, traktując je jako średnice, narysowano na zewnątrz 4 półkola, tworząc czteropłatkowy kwiat. Oblicz 【obwód zewnętrzny】 tego kwiatu. (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm', [H.fmt(H.rd(ans + 4 * s, 2)) + ' cm', H.fmt(H.rd(ans / 2, 2)) + ' cm', H.fmt(H.rd(ans * 2, 2)) + ' cm'],
        'Obwód zewnętrzny tworzą wyłącznie 4 łuki półokręgów (= 2 pełne obwody kół), a cztery boki kwadratu są wewnątrz i nie liczą się! Obwód = 2 × ' + s + ' × ' + piLbl + ' = ' + H.fmt(ans) + ' cm。',
        { mode: 'word', trap: 'Obwód czteropłatkowego kwiatu = 2 obwody kół (bez wewnętrznego kwadratu)' });
    }
  ];

  // =========================================================================
  // 09. MATH-P6-09-CIRCAREA：圓面積與圓環面積（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-09-CIRCAREA'] = [
    function () { // T01 已知半徑求圓面積（π = 3.14，附圖）
      var r = H.pick([3, 4, 5, 6, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Jak pokazano na rysunku, promień koła wynosi ' + r + ' cm. Oblicz pole tego koła. (Przyjmij π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Pole koła = π × promień × promień = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm² (nie wpisuj jednostki cm).',
        { mode: 'fill', svg: H.SVG.circle(r, false, 'cm') });
    },
    function () { // T02 已知直徑求圓面積（π = 3.14，附圖）
      var d = H.pick([8, 10, 12, 16, 20]);
      var r = d / 2, area = H.rd(3.14 * r * r, 2);
      return H.mkQ(1, 'Jak pokazano na rysunku, średnica koła wynosi ' + d + ' cm. Oblicz pole tego koła. (Przyjmij π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * d * d, 2)) + ' cm²', H.fmt(H.rd(3.14 * d, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²'],
        'Najpierw oblicz promień: ' + d + ' ÷ 2 = ' + r + ' cm; pole = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.circle(d, true, 'cm') });
    },
    function () { // T03 半徑是 7 的倍數求圓面積（π = 22/7）
      var r = H.pick([7, 14, 21]);
      var area = (22 * r * r) / 7;
      return H.mkQ(1, 'Promień okrągłego basenu wynosi ' + r + ' m. Jakie jest pole powierzchni wody w m²? (Przyjmij π = 22/7)',
        area + ' m²', [((2 * 22 * r) / 7) + ' m²', (area / 2) + ' m²', (area * 2) + ' m²'],
        'Pole = 22/7 × ' + r + ' × ' + r + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 半圓面積（π = 22/7 或 3.14，附圖）
      var r = H.pick([7, 10, 14]);
      var pi = r === 10 ? 3.14 : (22 / 7);
      var piLbl = r === 10 ? '3.14' : '22/7';
      var area = H.rd((pi * r * r) / 2, 2);
      return H.mkQ(1, 'Jak pokazano na rysunku, promień półkola wynosi ' + r + ' cm. Oblicz pole tego półkola. (Przyjmij π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(pi * r + 2 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Pole półkola = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 2 = ' + H.fmt(area) + ' cm² (do pola nie dodaje się średnicy!).',
        { mode: 'fill', svg: H.SVG.semiOrTrack('semi_r', r, 0, 'cm') });
    },
    function () { // T05 四分一圓面積（附圖）
      var r = H.pick([4, 8, 10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var area = H.rd((pi * r * r) / 4, 2);
      return H.mkQ(1, 'Jak pokazano na rysunku, oblicz pole tej ćwiartki koła o promieniu ' + r + ' cm. (Przyjmij π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area * 4, 2)) + ' cm²', H.fmt(H.rd((2 * pi * r) / 4 + 2 * r, 2)) + ' cm²'],
        'Pole ćwiartki koła = ' + piLbl + ' × ' + r + ' × ' + r + ' ÷ 4 = ' + H.fmt(area) + ' cm²。',
        { mode: 'fill', svg: H.SVG.semiOrTrack('quarter', r, 0, 'cm') });
    },
    function () { // T06 圓環面積（大圓減小圓，附圖）
      var pair = H.pick([[10, 6, 3.14, '3.14'], [10, 8, 3.14, '3.14'], [14, 7, 22 / 7, '22/7'], [21, 14, 22 / 7, '22/7']]);
      var R = pair[0], r = pair[1], pi = pair[2], piLbl = pair[3];
      var area = H.rd(pi * (R * R - r * r), 2);
      var wrongDiffSq = H.rd(pi * (R - r) * (R - r), 2);
      return H.mkQ(1, 'Jak pokazano na rysunku, w pierścieniu kołowym promień dużego koła wynosi ' + R + ' cm, a promień małego koła wynosi ' + r + ' cm. Oblicz pole zacieniowanego pierścienia kołowego. (Przyjmij π = ' + piLbl + ')',
        H.fmt(area) + ' cm²', [H.fmt(wrongDiffSq) + ' cm²', H.fmt(H.rd(pi * R * R, 2)) + ' cm²', H.fmt(H.rd(pi * (R + r), 2)) + ' cm²'],
        'Pole pierścienia = π × (R² − r²) = ' + piLbl + ' × (' + (R * R) + ' − ' + (r * r) + ') = ' + H.fmt(area) + ' cm² (nie obliczaj błędnie jako π × (R − r)² = ' + H.fmt(wrongDiffSq) + '!)。',
        { mode: 'word', svg: H.SVG.ringOrSquare('ring', R, r, 'cm') });
    },
    function () { // T07 切餅拼長方形公式原理（概念選擇）
      var r = H.pick([5, 7, 10]);
      return H.mkQ(1, 'Koło o promieniu ' + r + ' cm podzielono równo na wiele jednakowych małych wycinków i ułożono z nich figurę zbliżoną do prostokąta. Do czego zbliżone są odpowiednio „długość” i „szerokość” tego prostokąta?',
        'Długość = połowa obwodu koła (πr), szerokość = promień (r)',
        ['Długość = cały obwód koła (2πr), szerokość = promień (r)', 'Długość = średnica (2r), szerokość = promień (r)', 'Długość = połowa obwodu koła (πr), szerokość = średnica (2r)'],
        'Po ułożeniu w prostokąt górny i dolny bok tworzy połowa obwodu koła, więc długość = πr, a szerokość = r. Stąd wyprowadza się wzór na pole koła: πr × r = πr².', { mode: 'mc' });
    },
    function () { // T08 已知圓周反求圓面積（兩步必考題！）
      var r = H.pick([5, 7, 10, 14]);
      var pi = (r % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0) ? '22/7' : '3.14';
      var c = H.rd(2 * pi * r, 2);
      var area = H.rd(pi * r * r, 2);
      return H.mkQ(1, 'Obwód okrągłego klombu wynosi ' + H.fmt(c) + ' m. Jakie jest jego pole w m²? (Przyjmij π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(area * 4, 2)) + ' m²', H.fmt(H.rd(c * r, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Kroki: (1) Promień = ' + H.fmt(c) + ' ÷ ' + piLbl + ' ÷ 2 = ' + r + ' m; (2) Pole = ' + piLbl + ' × ' + r + ' × ' + r + ' = ' + H.fmt(area) + ' m²。',
        { mode: 'word' });
    },
    function () { // T09 正方形減內接圓陰影面積（附圖）
      var s = H.pick([10, 14, 20]);
      var r = s / 2;
      var pi = s === 14 ? (22 / 7) : 3.14;
      var piLbl = s === 14 ? '22/7' : '3.14';
      var ans = H.rd(s * s - pi * r * r, 2);
      return H.mkQ(1, 'Jak pokazano na rysunku, bok kwadratu ma długość ' + s + ' cm i wpisano w niego największe możliwe koło. Oblicz pole szarej zacieniowanej części. (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', (s * s) + ' cm²', H.fmt(H.rd(s * s - pi * s, 2)) + ' cm²'],
        'Pole zacieniowanej części = pole kwadratu − pole koła = ' + (s * s) + ' − ' + H.fmt(H.rd(pi * r * r, 2)) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', svg: H.SVG.ringOrSquare('square', s, 0, 'cm') });
    },
    function () { // T10 60° / 120° 扇形面積
      var r = H.pick([6, 12]);
      var deg = H.pick([60, 120]);
      var area = H.rd(3.14 * r * r * (deg / 360), 2);
      return H.mkQ(1, 'Oblicz pole wycinka koła o promieniu ' + r + ' cm i kącie środkowym ' + deg + ' °. (Przyjmij π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * r * r, 2)) + ' cm²', H.fmt(H.rd(area * 2, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Pole wycinka koła = 3.14 × ' + r + ' × ' + r + ' × (' + deg + '° ÷ 360°) = ' + H.fmt(area) + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 跑道總面積（中間長方形 ＋ 兩端半圓拼一圓）
      var d = 14, L = H.pick([20, 30, 40]);
      var area = L * d + (22 * 7 * 7) / 7; // 154 + L*14
      return H.mkQ(1, 'Jak pokazano na rysunku, boisko składa się ze środkowego prostokąta o długości ' + L + ' m i szerokość ' + d + ' m oraz dwóch półkoli po lewej i prawej stronie. Oblicz pole całego boiska. (Przyjmij π = 22/7)',
        area + ' m²', [(L * d + 22 * 14 * 14 / 7) + ' m²', (L * d + 44) + ' m²', (L * d) + ' m²'],
        'Dwa półkola po bokach tworzą 1 koło o promieniu 7 m (154 m²) + środkowy prostokąt (' + L + ' × 14 = ' + (L * d) + ' m²)= ' + area + ' m²。',
        { mode: 'word', svg: H.SVG.semiOrTrack('track', d, L, 'm') });
    },
    function () { // T12 羊綁在草地木樁能吃到的最大面積
      var rope = H.pick([7, 10, 14]);
      var pi = rope === 10 ? 3.14 : (22 / 7);
      var piLbl = rope === 10 ? '3.14' : '22/7';
      var area = H.rd(pi * rope * rope, 2);
      return H.mkQ(1, 'Owca jest przywiązana sznurem o długości ' + rope + ' m do palika na środku płaskiej łąki. Na jak dużym polu trawy może się maksymalnie paść? (Przyjmij π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(2 * pi * rope, 2)) + ' m²', H.fmt(H.rd(area / 4, 2)) + ' m²', H.fmt(H.rd(area / 2, 2)) + ' m²'],
        'Długość sznura ' + rope + ' m to promień koła: pole = ' + piLbl + ' × ' + rope + ' × ' + rope + ' = ' + H.fmt(area) + ' m²。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 半徑擴大 N 倍，面積擴大 N² 倍！（高頻概念陷阱）
      var k = H.pick([2, 3, 4]);
      return H.mkQ(2, 'Jeśli średnica koła wzrośnie ' + k + ' razy, ile razy wzrośnie jego 【pole】?',
        (k * k) + ' razy', [k + ' razy', (k * 2) + ' razy', (k * k * k) + ' razy'],
        'Pole jest proporcjonalne do kwadratu promienia (średnicy)! Gdy wzrasta ' + k + ' razy, pole wzrasta ' + k + ' × ' + k + ' = ' + (k * k) + ' razy (nie myl z obwodem i nie wybieraj błędnie ' + k + ' razy).',
        { mode: 'mc', trap: 'Pole zmienia się z kwadratem promienia (k² razy)' });
    },
    function () { // T14 圓環題給「內圓半徑」與「小路闊度」（非直接給外半徑！）
      var r = H.pick([5, 7, 10]), road = H.pick([2, 3, 7]);
      var R = r + road;
      var pi = (r % 7 === 0 && road % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (r % 7 === 0 && road % 7 === 0) ? '22/7' : '3.14';
      var area = H.rd(pi * (R * R - r * r), 2);
      return H.mkQ(2, 'Wokół okrągłego basenu o promieniu ' + r + ' m ułożono okrężną ścieżkę o szerokości ' + road + ' m. Jakie jest pole tej ścieżki w m²? (Przyjmij π = ' + piLbl + ')',
        H.fmt(area) + ' m²', [H.fmt(H.rd(pi * road * road, 2)) + ' m²', H.fmt(H.rd(pi * (r * r - road * road), 2)) + ' m²', H.fmt(H.rd(pi * R * R, 2)) + ' m²'],
        'Najpierw oblicz promień zewnętrzny R = ' + r + ' + ' + road + ' = ' + R + ' m; pole ścieżki = ' + piLbl + ' × (' + R + '² − ' + r + '²) = ' + H.fmt(area) + ' m²。',
        { mode: 'word', trap: 'Promień zewn. pierścienia = promień wewn. + szerokość ścieżki' });
    },
    function () { // T15 圓面積公式誤用 r×2 代替 r²（反辨識陷阱）
      var r = H.pick([6, 8, 9]);
      var ans = H.rd(3.14 * r * r, 2);
      var wrong = H.rd(3.14 * r * 2, 2);
      return H.mkQ(2, 'Obliczając pole koła o promieniu ' + r + ' cm, ' + H.pick(H.NAMES) + ' błędnie obliczyła je jako „3.14 × ' + r + ' × 2 = ' + H.fmt(wrong) + '”. O ile cm² poprawny wynik jest większy od jej wyniku? (Przyjmij π = 3.14)',
        H.fmt(H.rd(ans - wrong, 2)) + ' cm²', [H.fmt(ans) + ' cm²', H.fmt(wrong) + ' cm²', '0 cm²'],
        'Poprawne pole koła = 3.14 × ' + r + ' × ' + r + ' = ' + H.fmt(ans) + ' cm², czyli więcej od błędnie obliczonego obwodu o ' + H.fmt(H.rd(ans - wrong, 2)) + ' cm²。',
        { mode: 'fill', trap: 'Rozróżnianie r² (pole) i 2r (obwód)' });
    },
    function () { // T16 切餅拼長方形後「周界比圓周多出 2r」（經典名校陷阱！）
      var r = H.pick([5, 7, 8, 10]);
      var area = H.rd(3.14 * r * r, 2);
      return H.mkQ(2, 'Po podzieleniu koła na równe części i ułożeniu ich w przybliżony prostokąt okazało się, że obwód tego prostokąta jest 【większy od obwodu koła o ' + (2 * r) + ' cm】. Jakie było pole pierwotnego koła w cm²? (Przyjmij π = 3.14)',
        H.fmt(area) + ' cm²', [H.fmt(H.rd(3.14 * (2 * r) * (2 * r), 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * r, 2)) + ' cm²', H.fmt(H.rd(area / 2, 2)) + ' cm²'],
        'Dwie dodatkowe szerokości powstałego prostokąta to dokładnie „2 promienie”! Więc r = ' + (2 * r) + ' ÷ 2 = ' + r + ' cm, a pole koła = 3.14 × ' + r + '² = ' + H.fmt(area) + ' cm²。',
        { mode: 'word', trap: 'Nadmiar obwodu prostokąta = 2r do wyliczenia pola' });
    },
    function () { // T17 圓內最大正方形（直徑作對角線！）或給直徑求圓面積單位陷阱
      var d = H.pick([10, 14, 20]);
      var r = d / 2;
      var pi = d === 14 ? (22 / 7) : 3.14;
      var piLbl = d === 14 ? '22/7' : '3.14';
      var sqArea = (d * d) / 2; // 兩條垂直對角線 d × d ÷ 2
      var ans = H.rd(pi * r * r - sqArea, 2);
      return H.mkQ(2, 'Wewnątrz koła o średnicy ' + d + ' cm wpisano 【największy】 kwadrat (jego przekątna to średnica). Jakie jest pole pozostałej części koła poza kwadratem w cm²? (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(pi * r * r, 2)) + ' cm²', sqArea + ' cm²', H.fmt(H.rd(d * d - pi * r * r, 2)) + ' cm²'],
        'Pole koła = ' + H.fmt(H.rd(pi * r * r, 2)) + ' cm²; wpisany kwadrat można podzielić na dwa trójkąty o podstawie ' + d + ' i wysokości ' + r + ' , więc jego pole = ' + d + ' × ' + r + ' = ' + sqArea + ' cm²; pozostała część = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Pole największego kwadratu w kole = d × r' });
    },
    function () { // T18 周界相同比面積（圓 > 正方形 > 長方形，概念必考！）
      return H.mkQ(2, 'Z trzech kawałków drutu o dokładnie takiej samej długości uformowano koło, kwadrat oraz prostokąt. Która z tych figur ma 【największe】 pole?',
        'koło', ['Kwadrat', 'Prostokąt', 'Wszystkie trzy figury mają takie samo pole'],
        'Własność stałego obwodu: przy takim samym obwodzie wielokąt foremny o większej liczbie boków ma większe pole, a największe pole ma koło (koło > kwadrat > prostokąt).',
        { mode: 'mc', trap: 'Porównanie pól przy równym obwodzie (koło największe)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 葉片陰影（兩個四分一圓重疊減正方形：2 × 1/4πr² − r²）
      var r = H.pick([10, 14]);
      var pi = r === 14 ? (22 / 7) : 3.14;
      var piLbl = r === 14 ? '22/7' : '3.14';
      var ans = H.rd((pi * r * r) / 2 - r * r, 2);
      return H.mkQ(3, 'W kwadracie o boku ' + r + ' cm z dwóch przeciwległych wierzchołków jako środków i promieniu ' + r + ' cm narysowano po jednej ćwiartce koła, które nakładają się na kształt „liścia”. Oblicz pole zacieniowanego liścia. (Przyjmij π = ' + piLbl + ')',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(r * r - (pi * r * r) / 4, 2)) + ' cm²', H.fmt(H.rd((pi * r * r) / 4, 2)) + ' cm²', (r * r) + ' cm²'],
        'Klasyczne zadanie na pole części wspólnej! Zacieniowany liść = pole 2 ćwiartek koła − pole kwadratu = pole półkola − pole kwadratu = ' + H.fmt(H.rd((pi * r * r) / 2, 2)) + ' − ' + (r * r) + ' = ' + H.fmt(ans) + ' cm²。',
        { mode: 'word', trap: 'Pole wspólnego „liścia” (półkole − kwadrat)' });
    },
    function () { // T20 已知「以 r 為邊長的正方形面積」（即 r²）直接求圓面積（不需開方！）
      var sq = H.pick([20, 30, 40, 50]);
      var ans = H.rd(3.14 * sq, 2);
      return H.mkQ(3, 'Pole pewnego kwadratu wynosi ' + sq + ' cm². Jeśli bok tego kwadratu przyjmiemy jako promień koła, jakie będzie pole tego koła w cm²? (Przyjmij π = 3.14)',
        H.fmt(ans) + ' cm²', [H.fmt(H.rd(3.14 * sq * sq, 1)) + ' cm²', H.fmt(H.rd(3.14 * sq / 4, 2)) + ' cm²', H.fmt(H.rd(2 * 3.14 * sq, 2)) + ' cm²'],
        'Sprytne podstawienie: pole kwadratu = bok × bok = r² = ' + sq + ' cm²! Nie trzeba wyznaczać r — wystarczy podstawić do wzoru na pole koła = πr² = 3.14 × ' + sq + ' = ' + H.fmt(ans) + ' cm²!',
        { mode: 'mc', trap: 'Podstawienie r² przy obliczaniu pola koła' });
    }
  ];

  // =========================================================================
  // 10. MATH-P6-10-SPEED：速率與行程圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-10-SPEED'] = [
    function () { // T01 基本求速率（km/h）
      var t = H.ri(2, 5), v = H.pick([40, 45, 50, 60, 75]), d = v * t;
      return H.mkQ(1, 'Autobus przejechał autostradą ' + d + ' km w czasie ' + t + ' godz. Jaka była średnia prędkość autobusu w km/h?',
        v + ' km/h', [(v + 10) + ' km/h', (d * t) + ' km/h', Math.round(v / 2) + ' km/h'],
        'Prędkość = droga ÷ czas = ' + d + ' ÷ ' + t + ' = ' + v + ' km/h。', { mode: 'fill' });
    },
    function () { // T02 基本求距離（m/s）
      var v = H.ri(4, 9), t = H.pick([15, 20, 25, 30, 40]), d = v * t;
      return H.mkQ(1, H.pick(H.NAMES) + ' biegnie z prędkością ' + v + ' m/s po bieżni przez ' + t + ' s. Ile metrów w tym czasie przebiegnie?',
        d + ' m', [(d + v) + ' m', H.fmt(H.rd(t / v, 1)) + ' m', (v + t) + ' m'],
        'Droga = prędkość × czas = ' + v + ' × ' + t + ' = ' + d + ' m.', { mode: 'fill' });
    },
    function () { // T03 基本求時間（小時）
      var v = H.pick([50, 60, 75, 80]), t = H.pick([1.5, 2, 2.5, 3, 4]), d = H.rd(v * t, 1);
      return H.mkQ(1, 'Prom płynie z prędkością ' + v + ' km/h przepływa ' + H.fmt(d) + ' km. Ile godzin potrzebuje?',
        H.fmt(t) + ' godz.', [H.fmt(t + 1) + ' godz.', H.fmt(d * v) + ' godz.', H.fmt(H.rd(t / 2, 2)) + ' godz.'],
        'Czas = droga ÷ prędkość = ' + H.fmt(d) + ' ÷ ' + v + ' = ' + H.fmt(t) + ' godz.', { mode: 'fill' });
    },
    function () { // T04 行程圖讀圖：靜止休息時間（附動態行程圖）
      var t1 = 1, t2 = H.pick([1.5, 2]), t3 = t2 + 1, d1 = H.pick([12, 16, 20]);
      var restMin = Math.round((t2 - t1) * 60);
      return H.mkQ(1, 'Na wykresie pokazano trasę rowerową, którą pokonał ' + H.pick(H.NAMES) + '. Ile minut odpoczywał (stał w miejscu) w trakcie jazdy?',
        restMin + ' min', [Math.round(t1 * 60) + ' min', Math.round(t3 * 60) + ' min', '0 minut'],
        'Poziomy odcinek na wykresie oznacza brak zmiany odległości (odpoczynek): od ' + t1 + ' godz. do ' + t2 + ' godz., razem ' + H.fmt(t2 - t1) + ' godz. = ' + restMin + ' min.',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [t2, d1], [t3, d1 * 2]], t3, d1 * 2, 'godz.', 'km') });
    },
    function () { // T05 行程圖讀圖：求某段平均速率（附圖）
      var t1 = 2, d1 = H.pick([16, 20, 24, 30]), v = d1 / t1;
      return H.mkQ(1, 'Na podstawie poniższego wykresu: w pierwszych ' + t1 + ' godz. jaka jest średnia prędkość (w km/h)?',
        v + ' km/h', [d1 + ' km/h', (v / 2) + ' km/h', (v * 2) + ' km/h'],
        'W pierwszych ' + t1 + ' godz. przebyto ' + d1 + ' km, prędkość = ' + d1 + ' ÷ ' + t1 + ' = ' + v + ' km/h。',
        { mode: 'fill', svg: H.SVG.travelGraph([[0, 0], [t1, d1], [3, d1], [4, d1 + 10]], 4, d1 + 10, 'godz.', 'km') });
    },
    function () { // T06 速率單位換算：m/s → km/h（× 3.6）
      var ms = H.pick([5, 10, 15, 20, 25]);
      var kmh = ms * 3.6;
      return H.mkQ(1, 'Przelicz prędkość ' + ms + ' m/s na km/h:', kmh + ' km/h',
        [(ms * 60) + ' km/h', (ms * 10) + ' km/h', H.fmt(H.rd(ms / 3.6, 1)) + ' km/h'],
        '1 godzina = 3600 sekund, 1 kilometr = 1000 metrów: ' + ms + ' × 3600 ÷ 1000 = ' + ms + ' × 3.6 = ' + kmh + ' km/h。', { mode: 'fill' });
    },
    function () { // T07 速率單位換算：km/h → m/s（÷ 3.6）
      var kmh = H.pick([18, 36, 54, 72, 90, 108]);
      var ms = kmh / 3.6;
      return H.mkQ(1, 'Pociąg metra jedzie z prędkością ' + kmh + ' km/h. Ile metrów pokonuje w każdą sekundę (m/s)?',
        ms + ' m/s', [(kmh / 60) + ' m/s', (kmh * 3.6) + ' m/s', (ms * 10) + ' m/s'],
        kmh + ' × 1000 ÷ 3600 = ' + kmh + ' ÷ 3.6 = ' + ms + ' m/s。', { mode: 'fill' });
    },
    function () { // T08 時間為分鐘（30 分鐘 / 45 分鐘）求距離
      var v = H.pick([40, 60, 80]);
      var mins = H.pick([15, 30, 45]);
      var d = (v * mins) / 60;
      return H.mkQ(1, 'Samochód osobowy jechał z prędkością ' + v + ' km/h przez ' + mins + ' min. Ile kilometrów przejechał łącznie?',
        d + ' km', [(v * mins) + ' km', (d * 2) + ' km', (v / mins) + ' km'],
        'Najpierw dopełnij ' + mins + ' min zamieniamy na godziny: ' + mins + '/60 = ' + H.frac(mins, 60) + ' godz.; droga = ' + v + ' × ' + H.frac(mins, 60) + ' = ' + d + ' km.', { mode: 'fill' });
    },
    function () { // T09 兩者相向而行（相遇問題）
      var v1 = H.pick([40, 45, 50]), v2 = H.pick([50, 55, 60]), t = H.ri(2, 4), d = (v1 + v2) * t;
      return H.mkQ(1, 'Samochody A i B wyruszają jednocześnie z dwóch miast oddalonych o ' + d + ' km i jadą naprzeciw siebie. Samochód A ma prędkość ' + v1 + ' km/h, a samochód B prędkość ' + v2 + ' km/h. Po ilu godzinach się spotkają?',
        t + ' godz.', [(t + 1) + ' godz.', H.fmt(H.rd(d / v1, 1)) + ' godz.', H.fmt(H.rd(d / Math.abs(v2 - v1 + 1), 1)) + ' godz.'],
        'Czas do spotkania = całkowita droga ÷ suma prędkości = ' + d + ' ÷ (' + v1 + ' + ' + v2 + ') = ' + t + ' godz.', { mode: 'word' });
    },
    function () { // T10 同向而行求相距距離
      var v1 = H.pick([65, 70, 80]), v2 = H.pick([45, 50, 55]), t = H.ri(2, 4), gap = (v1 - v2) * t;
      return H.mkQ(1, 'Ciężarówka i samochód osobowy ruszają jednocześnie z tego samego miejsca w tym samym kierunku. Samochód osobowy jedzie z prędkością ' + v1 + ' km/h, a ciężarówka ma prędkość ' + v2 + ' km/h，' + t + ' godz. później — jaka będzie odległość między nimi (w km)?',
        gap + ' km', [((v1 + v2) * t) + ' km', (v1 - v2) + ' km', (gap + 10) + ' km'],
        'Odległość w tym samym kierunku = (różnica prędkości) × czas = (' + v1 + ' − ' + v2 + ') × ' + t + ' = ' + gap + ' km.', { mode: 'word' });
    },
    function () { // T11 比較誰跑得最快（相同距離時間越短越快）
      return H.mkQ(1, 'Czworo uczniów wzięło udział w finale biegu na 100 m. Ich wyniki są poniżej. Który uczeń był najszybszy (miał największą prędkość)?',
        'Kacper: 14.8 s',
        ['Janek: 15.4 s', 'Filip: 16.1 s', 'Tomek: 15.05 s'],
        'Przy tej samej drodze krótszy czas oznacza większą prędkość! 14.8 s to najkrótszy czas, więc Kacper był najszybszy.', { mode: 'mc' });
    },
    function () { // T12 出發與到達時間差求速率
      var v = H.pick([48, 56, 60, 72]), d = v * 1.5;
      return H.mkQ(1, 'Autokar wyjechał ze szkoły o 9:15 i dotarł do celu o 10:45. Przejechał łącznie ' + d + ' km. Ile wynosiła jego średnia prędkość w km/h?',
        v + ' km/h', [(d / 2) + ' km/h', H.fmt(H.rd(d / 1.3, 1)) + ' km/h', (v + 12) + ' km/h'],
        'Czas jazdy = 10:45 − 9:15 = 1 godz. 30 min = 1.5 godz. (nie 1.3 godz.!); prędkość = ' + d + ' ÷ 1.5 = ' + v + ' km/h。', { mode: 'word' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 往返平均速率（絕不可把兩速率加起來除以 2！！王牌陷阱！）
      var pack = H.pick([
        { d: 120, v1: 60, v2: 40, ans: 48, wrong: 50 },
        { d: 60, v1: 30, v2: 20, ans: 24, wrong: 25 },
        { d: 180, v1: 90, v2: 60, ans: 72, wrong: 75 }
      ]);
      return H.mkQ(2, 'Samochód jedzie z miejscowości A do miejscowości B oddalonej o ' + pack.d + ' km. Prędkość w pierwszą stronę wynosi ' + pack.v1 + ' km/h, a w drodze powrotnej tą samą trasą jedzie z prędkością ' + pack.v2 + ' km/h z powrotem do A. Ile wynosi średnia prędkość całej podróży w obie strony (w km/h)?',
        pack.ans + ' km/h', [pack.wrong + ' km/h', (pack.ans / 2) + ' km/h', (pack.v1 - pack.v2) + ' km/h'],
        'Uwaga na częstą pułapkę! Średnia prędkość = całkowita droga ÷ całkowity czas, nie wolno po prostu liczyć (' + pack.v1 + '+' + pack.v2 + ')÷2 = ' + pack.wrong + '! Całkowita droga = ' + (pack.d * 2) + ' km, całkowity czas = ' + (pack.d / pack.v1) + ' + ' + (pack.d / pack.v2) + ' = ' + (pack.d / pack.v1 + pack.d / pack.v2) + ' godz., średnia prędkość = ' + pack.ans + ' km/h!',
        { mode: 'mc', trap: 'Średnia prędkość w obie strony = całkowita droga ÷ całkowity czas' });
    },
    function () { // T14 隱藏數量：「來回」忘記乘 2！
      var d = H.pick([600, 750, 900]), tMin = H.pick([10, 12, 15]);
      var ans = (d * 2) / tMin;
      return H.mkQ(2, H.pick(H.NAMES) + ' Idąc pieszo z domu na odległość ' + d + ' m (do: ' + H.pick(H.PLACES) + '), po odebraniu książki wraca od razu tą samą drogą do domu. W obie strony idzie łącznie ' + tMin + ' min. Ile metrów pokonuje średnio w ciągu minuty?',
        ans + ' m/min', [(ans / 2) + ' m/min', (d * 2) + ' m/min', (ans + 20) + ' m/min'],
        'Ukryta liczba: „w obie strony” = 2 trasy! Całkowita droga = ' + d + ' × 2 = ' + (d * 2) + ' m; prędkość = ' + (d * 2) + ' ÷ ' + tMin + ' = ' + ans + ' m/min.',
        { mode: 'fill', trap: 'Ukryta liczba: odległość × 2 (w obie strony)' });
    },
    function () { // T15 行程圖問「全程平均速率（含中途休息時間）」！（休息時間必須計入總時間！）
      var d = 24, tTotal = 3; // 0->1h: 12km, 1->2h: 12km(rest), 2->3h: 24km -> avg = 24/3 = 8 km/h (NOT 24/2=12!)
      return H.mkQ(2, 'Na podstawie poniższego wykresu (z 1-godzinnym odpoczynkiem po drodze) oblicz średnią prędkość całej podróży (od wyjazdu do przyjazdu) w km/h.',
        '8 km/h', ['12 km/h', '6 km/h', '24 km/h'],
        'Mianownik średniej prędkości całej podróży musi zawierać czas odpoczynku! Całkowita droga 24 km ÷ całkowity czas 3 godz. = 8 km/h (pominięcie odpoczynku dałoby błędnie 12 km/h).',
        { mode: 'mc', svg: H.SVG.travelGraph([[0, 0], [1, 12], [2, 12], [3, 24]], 3, 24, 'godz.', 'km'), trap: 'Średnia prędkość całej podróży uwzględnia czas odpoczynku' });
    },
    function () { // T16 時間寫作「1 小時 15 分鐘 ≠ 1.15 小時」陷阱！
      var v = H.pick([40, 60, 80]);
      var d = v * 1.25;
      return H.mkQ(2, 'Samochód osobowy jedzie z prędkością ' + v + ' km/h przez 1 godzinę 15 minut. Ile kilometrów przejechał łącznie?',
        H.fmt(d) + ' km', [H.fmt(H.rd(v * 1.15, 1)) + ' km', (v + 15) + ' km', H.fmt(v * 1.5) + ' km'],
        'Pułapka systemu 60-minutowego! 1 godz. 15 min = 1 i 15/60 = 1.25 godz. (nie 1.15 godz.!); droga = ' + v + ' × 1.25 = ' + H.fmt(d) + ' km.',
        { mode: 'fill', trap: '1 godz. 15 min = 1.25 godz. (nie 1.15)' });
    },
    function () { // T17 比較不同單位的速率（km/h vs m/s）
      return H.mkQ(2, 'Gepard biegnie z prędkością 25 m/s, a motorówka płynie z prędkością 72 km/h. Kto porusza się szybciej i o ile km/h?',
        'Gepard jest szybszy o 18 km/h',
        ['Motorówka jest szybsza o 47 km/h', 'Oba poruszają się tak samo szybko', 'Gepard jest szybszy o 10 km/h'],
        'Najpierw ujednolicamy do km/h: gepard = 25 × 3.6 = 90 km/h, motorówka = 72 km/h, więc gepard jest szybszy o 90 − 72 = 18 km/h.',
        { mode: 'mc', trap: 'Porównywanie mieszanych jednostek km/h i m/s' });
    },
    function () { // T18 追及問題（慢車先走一段，快車追上）
      var vSlow = 40, vFast = 60, leadH = H.pick([1, 1.5, 2]);
      var gap = vSlow * leadH;
      var catchT = gap / (vFast - vSlow);
      return H.mkQ(2, 'Ciężarówka wyjeżdża z prędkością 40 km/h o ' + H.fmt(leadH) + ' godz. wcześniej, po czym samochód osobowy rusza z tego samego miejsca tą samą drogą z prędkością 60 km/h. Po ilu godzinach samochód osobowy dogoni ciężarówkę?',
        H.fmt(catchT) + ' godz.', [H.fmt(H.rd(gap / vFast, 1)) + ' godz.', H.fmt(catchT + leadH) + ' godz.', H.fmt(H.rd(gap / (vFast + vSlow), 1)) + ' godz.'],
        'Ciężarówka przejechała wcześniej 40 × ' + H.fmt(leadH) + ' = ' + gap + ' km; co godzinę dystans maleje o (60 − 40) = 20 km; czas pościgu = ' + gap + ' ÷ 20 = ' + H.fmt(catchT) + ' godz.',
        { mode: 'word', trap: 'Zadanie na doganianie = początkowa przewaga ÷ różnica prędkości' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 火車過橋（總距離 ＝ 橋長 ＋ 車長！）
      var bridge = H.pick([320, 420, 560]), train = H.pick([120, 140, 180]), v = 20;
      var t = (bridge + train) / v;
      return H.mkQ(3, 'Pociąg o długości ' + train + ' m jedzie z prędkością ' + v + ' m/s i całkowicie przejeżdża przez most o długości ' + bridge + ' m (od wjazdu lokomotywy na most do zjazdu ostatniego wagonu). Ile sekund to trwa?',
        t + ' s', [(bridge / v) + ' s', ((bridge - train) / v) + ' s', (t + 5) + ' s'],
        'Klasyczne zadanie z pociągiem i mostem: całkowity przejazd wymaga pokonania „długości mostu + długości pociągu” = ' + bridge + ' + ' + train + ' = ' + (bridge + train) + ' m; czas = ÷ ' + v + ' = ' + t + ' s.',
        { mode: 'word', trap: 'Droga pociągu przez most = długość mostu + długość pociągu' });
    },
    function () { // T20 兩車相向而行，中途已知速率與時間求另一車速率（列方程／逆推）
      var d = 300, t = 2.5, v1 = H.pick([52, 56, 64]);
      var v2 = d / t - v1; // 120 - v1
      return H.mkQ(3, 'Miasta A i B są oddalone o 300 km. Dwa samochody wyruszają jednocześnie z obu miast naprzeciw siebie i spotykają się po 2.5 godz. Średnia prędkość samochodu A wynosi ' + v1 + ' km/h. Jaka jest średnia prędkość samochodu B w km/h?',
        v2 + ' km/h', [(120 + v1) + ' km/h', (v2 - 10) + ' km/h', (d / t) + ' km/h'],
        'Suma prędkości obu samochodów = 300 ÷ 2.5 = 120 km/h; prędkość samochodu B = 120 − ' + v1 + ' = ' + v2 + ' km/h。',
        { mode: 'word', trap: 'Zadanie na spotkanie: wyznaczanie prędkości jednego pojazdu' });
    }
  ];

  // =========================================================================
  // 11. MATH-P6-11-PROTRACTOR：角（二）量角器、平角、周角與反角（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-11-PROTRACTOR'] = [
    function () { // T01 辨認反角（180° < θ < 360°）
      var ref = H.pick([195, 215, 240, 265, 310]);
      return H.mkQ(1, 'Który z poniższych kątów jest kątem wklęsłym?',
        ref + '°', ['90°', '135°', '180°'],
        'Kąt wklęsły ma miarę większą niż 180° i mniejszą niż 360°; 180° to kąt półpełny, 135° to kąt rozwarty, a 90° to kąt prosty.', { mode: 'mc' });
    },
    function () { // T02 已知銳角求對應反角（360° − θ，附圖）
      var deg = H.pick([45, 55, 65, 75, 110, 125]);
      var ans = 360 - deg;
      return H.mkQ(1, 'Jak pokazano na rysunku, mniejszy kąt między dwoma półprostymi wynosi ' + deg + ' °. Oblicz miarę zewnętrznego kąta wklęsłego a:',
        ans + '°', [(180 - deg) + '°', (270 - deg) + '°', (ans - 10) + '°'],
        'Kąt pełny = 360°, kąt wklęsły a = 360° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('reflex', deg) });
    },
    function () { // T03 平角求未知角（180° − θ，附圖）
      var deg = H.pick([38, 46, 54, 62, 118, 126]);
      var ans = 180 - deg;
      return H.mkQ(1, 'Jak pokazano na rysunku, dwa przyległe kąty na linii prostej wynoszą ' + deg + ' ° oraz a. Oblicz miarę kąta a:',
        ans + '°', [(90 - Math.min(deg, 80)) + '°', (360 - deg) + '°', (ans + 10) + '°'],
        'Suma kątów przyległych na prostej tworzy kąt półpełny 180°: a = 180° − ' + deg + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('straight', deg) });
    },
    function () { // T04 周角（同頂點三角之和 360°，附圖）
      var d1 = H.pick([105, 115, 125, 135]), d2 = H.pick([85, 95, 110]);
      var ans = 360 - d1 - d2;
      return H.mkQ(1, 'Jak pokazano na rysunku, trzy półproste wychodzą z jednego punktu. Dwa z kątów mają miary ' + d1 + ' ° i ' + d2 + ' °. Oblicz miarę kąta a:',
        ans + '°', [(180 - Math.abs(d1 - d2)) + '°', (ans + 20) + '°', (d1 + d2) + '°'],
        'Suma kątów wokół jednego wierzchołka = 360° (kąt pełny): a = 360° − ' + d1 + '° − ' + d2 + '° = ' + ans + '°。',
        { mode: 'fill', svg: H.SVG.angleFig('point', d1, d2) });
    },
    function () { // T05 直角內分兩角（餘角 90° − θ）
      var d = H.pick([24, 32, 37, 48, 56, 63]);
      return H.mkQ(1, 'Kąt prosty został podzielony półprostą na dwa kąty, z których jeden ma ' + d + ' °. Ile stopni ma drugi kąt?',
        (90 - d) + '°', [(180 - d) + '°', (90 + d) + '°', (100 - d) + '°'],
        'Kąt prosty = 90°, drugi kąt = 90° − ' + d + '° = ' + (90 - d) + '°。', { mode: 'fill' });
    },
    function () { // T06 鐘面整時夾角（每小時大格 = 30°）
      var hr = H.pick([2, 4, 5, 7, 8, 10]);
      var small = Math.min(hr * 30, 360 - hr * 30);
      return H.mkQ(1, 'po południu, godz. ' + hr + ' — o tej pełnej godzinie ile stopni ma mniejszy kąt między wskazówką godzinową a minutową na tarczy zegara?',
        small + '°', [(360 - small) + '°', (hr * 15) + '°', (small + 15) + '°'],
        'Każda godzina na tarczy = 360° ÷ 12 = 30°, o godz. ' + hr + ' wskazówki obejmują ' + Math.min(hr, 12 - hr) + ' kratki/kratek = ' + small + '°。', { mode: 'fill' });
    },
    function () { // T07 角的分類（銳角、直角、鈍角、平角、反角、周角排序）
      return H.mkQ(1, 'Uporządkuj podane kąty od najmniejszego do największego (punkt za całość): kąt półpełny, kąt wklęsły, kąt rozwarty, kąt prosty',
        'kąt prosty < kąt rozwarty < kąt półpełny < kąt wklęsły',
        ['kąt prosty < kąt półpełny < kąt rozwarty < kąt wklęsły', 'kąt rozwarty < kąt prosty < kąt półpełny < kąt wklęsły', 'kąt prosty < kąt rozwarty < kąt wklęsły < kąt półpełny'],
        'kąt prosty = 90° < kąt rozwarty (90°–180°) < kąt półpełny = 180° < kąt wklęsły (180°–360°).', { mode: 'mc' });
    },
    function () { // T08 三角形內角和求第三角
      var a = H.ri(35, 75), b = H.ri(35, 70), c = 180 - a - b;
      return H.mkQ(1, 'Dwa kąty wewnętrzne trójkąta mają miary ' + a + ' ° i ' + b + ' °. Ile stopni ma trzeci kąt wewnętrzny?',
        c + '°', [(360 - a - b) + '°', (a + b) + '°', (c + 10) + '°'],
        'Suma kątów trójkąta = 180°: 180° − ' + a + '° − ' + b + '° = ' + c + '°。', { mode: 'fill' });
    },
    function () { // T09 等腰三角形已知頂角求底角
      var top = H.pick([40, 50, 70, 80, 100, 110]);
      var base = (180 - top) / 2;
      return H.mkQ(1, 'Kąt przy wierzchołku trójkąta równoramiennego ma ' + top + ' °. Ile stopni ma każdy z jego kątów przy podstawie?',
        base + '°', [(180 - top) + '°', top + '°', (base - 10) + '°'],
        'Dwa kąty przy podstawie są równe: (180° − ' + top + '°) ÷ 2 = ' + base + '°。', { mode: 'fill' });
    },
    function () { // T10 四邊形內角和（360°）求第四角
      var a = H.pick([75, 85, 95]), b = H.pick([80, 90, 100]), c = H.pick([70, 85, 105]);
      var d = 360 - a - b - c;
      return H.mkQ(1, 'Trzy kąty wewnętrzne czworokąta mają miary ' + a + '°, ' + b + ' ° i ' + c + ' °. Ile stopni ma czwarty kąt wewnętrzny?',
        d + '°', [(180 - Math.abs(a - b)) + '°', (d + 15) + '°', (d - 15) + '°'],
        'Suma kątów czworokąta = 360°: 360° − ' + a + '° − ' + b + '° − ' + c + '° = ' + d + '°。', { mode: 'fill' });
    },
    function () { // T11 直角與周角換算
      var k = H.pick([2, 3, 4]);
      var nm = k === 2 ? 'kąt półpełny (180°)' : (k === 3 ? '270° (kąt wklęsły)' : 'kąt pełny (360°)');
      return H.mkQ(1, k + ' razy kąt prosty — ile to łącznie stopni?', (k * 90) + '°',
        [(k * 45) + '°', (k * 60) + '°', (k * 180) + '°'],
        'Każdy kąt prosty ma 90°, ' + k + ' × 90° = ' + (k * 90) + '°(' + nm + ')。', { mode: 'fill' });
    },
    function () { // T12 方向旋轉角度（順時針轉 135° / 225°）
      var pack = H.pick([
        { from: 'północ', deg: 135, dir: 'zgodnie z ruchem wskazówek zegara', ans: 'południowy wschód', w: ['północny wschód', 'południowy zachód', 'wschód'] },
        { from: 'wschód', deg: 225, dir: 'zgodnie z ruchem wskazówek zegara', ans: 'północny zachód', w: ['południowy zachód', 'północny wschód', 'zachód'] },
        { from: 'południe', deg: 135, dir: 'przeciwnie do ruchu wskazówek zegara', ans: 'północny wschód', w: ['północny zachód', 'południowy wschód', 'wschód'] }
      ]);
      return H.mkQ(1, H.pick(H.NAMES) + ' Patrząc początkowo na ' + pack.from + '，' + pack.dir + ' wykonano obrót o ' + pack.deg + '°(' + (pack.deg / 45) + ' × 1/8 kąta pełnego), w którym kierunku patrzy teraz?',
        pack.ans, pack.w, 'Każdy obrót o 45° to przesunięcie o 1 z 8 kierunków; obrót o ' + pack.deg + ' ° to przesunięcie o ' + (pack.deg / 45) + ' krok(i) na ' + pack.ans + '。', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 量角器內外圈讀數看錯陷阱（鈍角看成銳角！）
      var real = H.pick([125, 130, 140, 145, 155]);
      var wrong = 180 - real;
      return H.mkQ(2, H.pick(H.NAMES) + ' Podczas mierzenia kątomierzem wyraźnie rozwartego kąta (większego niż kąt prosty) omyłkowo odczytano drugą skalę i zapisano „ ' + wrong + ' °”. Jaka powinna być prawidłowa miara tego kąta?',
        real + '°', [(360 - wrong) + '°', (wrong + 90) + '°', (real - 10) + '°'],
        'Skala wewnętrzna i zewnętrzna kątomierza dopełniają się do 180°! Skoro kąt jest rozwarty, prawidłowy odczyt = 180° − ' + wrong + '° = ' + real + '°。',
        { mode: 'mc', trap: 'Błędny odczyt z drugiej skali kątomierza (dopełnienie do 180°)' });
    },
    function () { // T14 量角器「不從 0° 開始」量度（須相減！）
      var s = H.pick([20, 25, 30, 35]), e = H.pick([115, 125, 140, 150]), ans = e - s;
      return H.mkQ(2, 'Jedno ramię kąta przyłożono do wewnętrznej skali kątomierza na ' + s + ' °, a drugie ramię wskazuje na wewnętrznej skali ' + e + ' °. Ile stopni ma ten kąt?',
        ans + '°', [e + '°', (e + s) + '°', (180 - e) + '°'],
        'Gdy ramię nie leży na 0°, nie można bezpośrednio odczytać ' + e + ' °! Miara kąta = ' + e + '° − ' + s + '° = ' + ans + '°。',
        { mode: 'fill', trap: 'Odczyt z kątomierza nie od zera wymaga odejmowania' });
    },
    function () { // T15 問鐘面「反角」（大於 180° 那一邊！）
      var hr = H.pick([2, 3, 4, 5]);
      var small = hr * 30, reflex = 360 - small;
      return H.mkQ(2, 'przed południem, godz. ' + hr + ' — o tej pełnej godzinie ile stopni ma kąt wklęsły między wskazówką godzinową a minutową?',
        reflex + '°', [small + '°', (180 + small) + '°', (reflex - 30) + '°'],
        'Przeczytaj uważnie: chodzi o kąt wklęsły (>180°)! Mniejszy kąt = ' + hr + ' × 30° = ' + small + ' °, kąt wklęsły = 360° − ' + small + '° = ' + reflex + '°。',
        { mode: 'mc', trap: 'Kąt wklęsły na tarczy zegara zamiast kąta mniejszego' });
    },
    function () { // T16 用 180° 量角器量度反角的正確方法
      var small = H.pick([55, 70, 85, 115]);
      return H.mkQ(2, 'Mierząc kąt wklęsły zwykłym półkolistym kątomierzem, najpierw zmierzono jego wewnętrzny mniejszy kąt, który wynosi ' + small + ' °. Ile stopni ma ten kąt wklęsły?',
        (360 - small) + '°', [(180 + small) + '°', (180 - small) + '°', (270 - small) + '°'],
        'Prawidłowy sposób na kąt wklęsły: 360° − mniejszy kąt = 360° − ' + small + '° = ' + (360 - small) + ' ° (nie dodawaj błędnie 180°!).',
        { mode: 'fill', trap: 'Kąt wklęsły = 360° − mniejszy kąt (nie 180° + mniejszy kąt)' });
    },
    function () { // T17 鐘面「半時」（例如 3 時 30 分 ≠ 90°！時針已走半格！）
      var pack = H.pick([
        { t: '3:30', ans: '75°', w: ['90°', '60°', '105°'], note: 'O 3:30 wskazówka minutowa wskazuje 6 (180°), a godzinowa jest dokładnie między 3 a 4 (105°). Kąt między nimi = 180° − 105° = 75° (na pewno nie 90°!).' },
        { t: '2:30', ans: '105°', w: ['120°', '90°', '115°'], note: 'O 2:30 wskazówka minutowa wskazuje 6 (180°), a godzinowa jest dokładnie między 2 a 3 (75°). Kąt między nimi = 180° − 75° = 105°' },
        { t: '1:30', ans: '135°', w: ['150°', '120°', '145°'], note: 'O 1:30 wskazówka minutowa wskazuje 6 (180°), a godzinowa jest dokładnie między 1 a 2 (45°). Kąt między nimi = 180° − 45° = 135°' }
      ]);
      return H.mkQ(2, 'Gdy zegar wskazuje „ ' + pack.t + '”, ile stopni ma mniejszy kąt między wskazówką godzinową a minutową?',
        pack.ans, pack.w, pack.note + '。',
        { mode: 'mc', trap: 'W ciągu pół godziny wskazówka godzinowa przesuwa się o 15°' });
    },
    function () { // T18 直線上含代數倍數角（a + 2a + 30° = 180°）
      var a = H.pick([25, 30, 35, 40]);
      var extra = 180 - 3 * a;
      return H.mkQ(2, 'Trzy sąsiednie kąty leżące na jednej prostej mają miary a, 2a oraz ' + extra + ' °. Oblicz miarę kąta „2a”:',
        (2 * a) + '°', [a + '°', (a + extra) + '°', (180 - a) + '°'],
        '3a + ' + extra + ' ° = 180°, skąd a = ' + a + ' °; uwaga: pytanie dotyczy kąta 2a = ' + (2 * a) + '°!',
        { mode: 'fill', trap: 'Równanie z kątem półpełnym + pytanie o 2a zamiast a' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩條直線相交（對頂角相等 ＋ 鄰角互補）
      var a = H.pick([48, 56, 64, 72]);
      return H.mkQ(3, 'Dwie proste przecinają się w jednym punkcie, tworząc cztery kąty. Wiadomo, że jeden z kątów ostrych ma miarę ' + a + ' °. Jakie miary mają odpowiednio jego przyległy kąt rozwarty oraz kąt wierzchołkowy?',
        'Przyległy kąt rozwarty ' + (180 - a) + ' °, kąt wierzchołkowy ' + a + '°',
        ['Przyległy kąt rozwarty ' + a + ' °, kąt wierzchołkowy ' + (180 - a) + '°', 'Przyległy kąt rozwarty ' + (90 + a) + ' °, kąt wierzchołkowy ' + a + '°', 'Oba mają miarę ' + (180 - a) + '°'],
        'Przecięcie dwóch prostych: kąty wierzchołkowe są równe (' + a + ' °), a dwa sąsiednie kąty na jednej prostej są przyległe (180° − ' + a + '° = ' + (180 - a) + '°)。',
        { mode: 'mc', trap: 'Kąty wierzchołkowe i przyległe razem' });
    },
    function () { // T20 紙張摺角問題（摺疊造成兩個相等角！）
      var fold = H.pick([35, 40, 50, 55]);
      var ans = 180 - 2 * fold;
      return H.mkQ(3, 'Prostokątny pasek papieru zagięto do góry wzdłuż linii zgięcia, która tworzy z dolną krawędzią kąt ' + fold + ' °. Ponieważ dwie warstwy w miejscu zgięcia tworzą dokładnie równe kąty, ile stopni ma pozostała niezakryta część kąta półpełnego?',
        ans + '°', [(180 - fold) + '°', (90 - fold) + '°', (2 * fold) + '°'],
        'Zagięcie tworzy przy dolnej krawędzi dwa jednakowe kąty po ' + fold + ' °, pozostały kąt = 180° − 2 × ' + fold + '° = ' + ans + '°。',
        { mode: 'word', trap: 'Ukryte równe kąty przy składaniu papieru (odejmij podwojony kąt)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P6-12-TESSELLATION：圖形密鋪（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-12-TESSELLATION'] = [
    function () { // T01 密鋪兩大條件（無空隙、不重疊）
      return H.mkQ(1, 'Która z poniższych definicji „parkietażu” (teselacji) jest najdokładniejsza?',
        'Pokrycie płaszczyzny figurami bez żadnych przerw i bez nakładania się',
        ['Między figurami mogą być niewielkie przerwy, o ile są ułożone równo', 'Wszystkie figury muszą być kwadratami', 'Figury mogą na siebie nachodzić'],
        'Dwa podstawowe warunki parkietażu: bez przerw (pustych miejsc) i bez nakładania się.', { mode: 'mc' });
    },
    function () { // T02 哪種正多邊形「不能」單獨密鋪？
      var bad = H.pick(['pięciokąt foremny', 'Siedmiokąt foremny', 'ośmiokąt foremny', 'Dziesięciokąt foremny']);
      return H.mkQ(1, 'Który z poniższych wielokątów foremnych 【NIE MOŻE】 samodzielnie tworzyć parkietażu na płaszczyźnie?',
        bad, ['Trójkąt równoboczny', 'Kwadrat', 'sześciokąt foremny'],
        'Tylko wielokąty foremne, których kąt wewnętrzny dzieli 360° bez reszty (trójkąt równoboczny 60°, kwadrat 90°, sześciokąt foremny 120°), mogą samodzielnie tworzyć parkietaż!', { mode: 'mc' });
    },
    function () { // T03 密鋪頂點內角和條件（360°）
      return H.mkQ(1, 'Podczas tworzenia parkietażu z jednakowych wielokątów, ile stopni musi wynosić suma wszystkich kątów wewnętrznych schodzących się w każdym wspólnym wierzchołku?',
        '360°', ['180°', '270°', '90°'],
        'Aby wokół wspólnego wierzchołka zamknąć pełny krąg bez przerw i nakładania, suma kątów wewnętrznych musi wynosić dokładnie kąt pełny, czyli 360°.', { mode: 'mc' });
    },
    function () { // T04 等邊三角形密鋪一個頂點需多少個？
      return H.mkQ(1, 'Każdy kąt wewnętrzny trójkąta równobocznego ma 60°. Ile trójkątów równobocznych schodzi się w każdym wspólnym wierzchołku podczas układania parkietażu?',
        '6 liczb', ['3 razy', '4 liczby', '5 liczb'],
        '360° ÷ 60° = 6 trójkątów.', { mode: 'fill' });
    },
    function () { // T05 正六邊形密鋪（蜂巢結構）一個頂點需多少個？
      return H.mkQ(1, 'Plaster miodu tworzy parkietaż z sześciokątów foremnych. Każdy kąt wewnętrzny sześciokąta foremnego ma 120°. Ile sześciokątów foremnych styka się w każdym wierzchołku?',
        '3 razy', ['4 liczby', '6 liczb', '5 liczb'],
        '360° ÷ 120° = 3 (3 × 120° = 360°).', { mode: 'fill' });
    },
    function () { // T06 任意三角形能否密鋪？
      return H.mkQ(1, 'Które z poniższych stwierdzeń dotyczących parkietażu z trójkątów jest prawdziwe?',
        'Trójkąt dowolnego kształtu (w tym trójkąt różnoboczny) może samodzielnie tworzyć parkietaż',
        ['Tylko trójkąt równoboczny może samodzielnie tworzyć parkietaż', 'Tylko trójkąt prostokątny i równoboczny mogą tworzyć parkietaż', 'Trójkąt rozwartokątny nie może samodzielnie tworzyć parkietażu'],
        'Dwa jednakowe dowolne trójkąty po odwróceniu jednego z nich tworzą równoległobok, a równoległoboki zawsze tworzą parkietaż — dlatego „każdy trójkąt” może tworzyć parkietaż (suma kątów 180° × 2 = 360°)!', { mode: 'mc' });
    },
    function () { // T07 任意四邊形能否密鋪？
      return H.mkQ(1, 'Która z poniższych czterech figur 【NIE MOŻE】 samodzielnie tworzyć parkietażu na płaszczyźnie?',
        'koło', ['Nieregularny czworokąt wypukły', 'Trapez', 'Równoległobok'],
        'Każdy czworokąt (suma kątów 360°) może tworzyć parkietaż, łącząc cztery różne kąty w jednym punkcie; brzeg koła jest krzywą, więc stykające się koła zawsze zostawiają puste miejsca i nie mogą tworzyć parkietażu.', { mode: 'mc' });
    },
    function () { // T08 正五邊形為何不能單獨密鋪（108° 計算）
      return H.mkQ(1, 'Każdy kąt wewnętrzny pięciokąta foremnego ma 108°. Jeśli połączymy 3 pięciokąty foremne w jednym wierzchołku, jak duża przerwa (w stopniach) zostanie?',
        '36°', ['54°', '72°', '108°'],
        '3 × 108° = 324°, do kąta pełnego 360° brakuje 360° − 324° = 36° (dołożenie 4. przekroczyłoby 360° i nachodziłoby na inne), więc nie może samodzielnie tworzyć parkietażu!', { mode: 'fill' });
    },
    function () { // T09 組合密鋪：正方形 ＋ 等邊三角形（頂點算 360°）
      return H.mkQ(1, 'W jednym wierzchołku parkietażu złożonego łączymy 2 kwadraty (każdy kąt 90°) oraz pewną liczbę trójkątów równobocznych (każdy kąt 60°). Ile trójkątów równobocznych potrzeba w tym wierzchołku?',
        '3 razy', ['2 monety', '4 liczby', '1 moneta'],
        '2 × 90° = 180°, zostaje 360° − 180° = 180°, a 180° ÷ 60° = 3 trójkąty równoboczne.', { mode: 'fill' });
    },
    function () { // T10 組合密鋪：正八邊形（135°）＋ 正方形（90°）
      return H.mkQ(1, 'Każdy kąt wewnętrzny ośmiokąta foremnego ma 135°. W parkietażu złożonym z płytek podłogowych w galerii handlowej w każdym wierzchołku stykają się 2 ośmiokąty foremne i 1 inny wielokąt foremny. Jaki to wielokąt foremny?',
        'Kwadrat (kąt wewnętrzny 90°)', ['Trójkąt równoboczny (kąt wewnętrzny 60°)', 'Pięciokąt foremny (kąt wewnętrzny 108°)', 'Sześciokąt foremny (kąt wewnętrzny 120°)'],
        '360° − 2 × 135° = 360° − 270° = 90°, a 90° odpowiada kwadratowi!', { mode: 'mc' });
    },
    function () { // T11 組合密鋪：正六邊形（120°）＋ 等邊三角形（60°）
      return H.mkQ(1, 'W wierzchołku parkietażu złożonego ułożono już 2 sześciokąty foremne (każdy kąt wewnętrzny 120°). Ile trójkątów równobocznych (każdy kąt wewnętrzny 60°) trzeba jeszcze dołożyć, aby wypełnić 360°?',
        '2 monety', ['1 moneta', '3 razy', '4 liczby'],
        '360° − 2 × 120° = 120°, a 120° ÷ 60° = 2 trójkąty równoboczne.', { mode: 'fill' });
    },
    function () { // T12 正方形改造平移密鋪（艾雪藝術原理）
      return H.mkQ(1, 'Z lewej strony kwadratu wycięto zakrzywiony fragment i 【przesunięto】 go na prawą stronę, tworząc nową figurę. Czy ta nowa figura może samodzielnie tworzyć parkietaż?',
        'Tak, ponieważ wypukły i wklęsły brzeg po lewej i prawej stronie idealnie do siebie pasują bez przerw',
        ['Nie, ponieważ nie jest już wielokątem foremnym', 'Nie, ponieważ krzywe nigdy nie mogą tworzyć parkietażu', 'Może tworzyć parkietaż tylko w połączeniu z trójkątami'],
        'Figura utworzona przez wycięcie i przesunięcie zachowuje pole oraz dopasowanie boków — lewy i prawy brzeg dokładnie się uzupełniają, więc może samodzielnie tworzyć parkietaż (zasada mozaik Eschera).', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 香港集合包容定義陷阱（菱形、梯形、平行四邊形皆可密鋪！）
      return H.mkQ(2, 'Nauczyciel rozdał uczniom cztery zestawy płytek: A (romb), B (trapez prostokątny), C (trójkąt różnoboczny), D (pięciokąt foremny). 【Ile】 z tych zestawów może samodzielnie tworzyć parkietaż na płaszczyźnie?',
        '3 zestawy (A, B, C)', ['1 zestaw (tylko A)', '2 zestawy (A, B)', '4 zestawy (wszystkie)'],
        'Każdy trójkąt i każdy czworokąt (w tym romb i trapez) może samodzielnie tworzyć parkietaż! Tylko pięciokąt foremny (108° nie dzieli 360°) nie może, więc są 3 zestawy.',
        { mode: 'mc', trap: 'Dowolny trójkąt i czworokąt mogą tworzyć parkietaż' });
    },
    function () { // T14 正十二邊形（150°）配等邊三角形（60°）組合密鋪
      return H.mkQ(2, 'Każdy kąt wewnętrzny dwunastokąta foremnego ma 150°. Jeśli połączymy 2 dwunastokąty foremne w jednym wierzchołku i dołożymy 1 wielokąt foremny, aby dokładnie utworzyć parkietaż, jaki to będzie wielokąt foremny?',
        'Trójkąt równoboczny (60°)', ['Kwadrat (90°)', 'Sześciokąt foremny (120°)', 'Nie da się utworzyć parkietażu'],
        '360° − 2 × 150° = 60°, dokładnie mieści się 1 trójkąt równoboczny!',
        { mode: 'mc', trap: 'Parkietaż złożony: 150° × 2 + 60° = 360°' });
    },
    function () { // T15 迷思拆解：「只有正多邊形才能密鋪」是錯的！
      return H.mkQ(2, 'Które z poniższych stwierdzeń o parkietażu jest 【FAŁSZYWE】?',
        'Tylko wielokąty foremne o wszystkich równych bokach mogą samodzielnie tworzyć parkietaż',
        ['Sześciokąty foremne i trójkąty równoboczne mogą tworzyć parkietaż złożony', 'Trójkąty prostokątne powstałe z przecięcia prostokąta wzdłuż przekątnej mogą tworzyć parkietaż', 'Koła nie mogą tworzyć na płaszczyźnie parkietażu bez przerw'],
        'Uwaga — szukaj 【FAŁSZYWEGO】 zdania! Prostokąty, równoległoboki, dowolne trapezy i dowolne trójkąty nie są wielokątami foremnymi, a wszystkie mogą samodzielnie tworzyć parkietaż!',
        { mode: 'mc', trap: 'Pułapka przeczenia: „które zdanie jest fałszywe”' });
    },
    function () { // T16 用地磚鋪滿長方形地面計總塊數（密鋪面積計算）
      var L = H.pick([240, 300, 360]), W = H.pick([180, 240]), s = 30;
      var cnt = (L / s) * (W / s);
      return H.mkQ(2, 'Korytarz ma długość ' + (L / 100) + ' m i szerokość ' + (W / 100) + ' m; podłogę wykładamy kwadratowymi płytkami o boku ' + s + ' cm. Ile płytek potrzeba łącznie?',
        cnt + ' ciastek', [((L * W) / s) + ' ciastek', (cnt / 10) + ' ciastek', (cnt * 10) + ' ciastek'],
        'Najpierw zamień metry na centymetry: długość ' + L + ' cm ÷ 30 = ' + (L / s) + ' płytek, na szerokości ' + W + ' cm ÷ 30 = ' + (W / s) + ' płytek, łącznie ' + cnt + ' płytek (uważaj na mieszanie metrów i centymetrów!).',
        { mode: 'word', trap: 'Parkietaż z płytek + zamiana metrów na centymetry' });
    },
    function () { // T17 正六邊形(120°) + 正方形(90°) + 等邊三角形(60°) 三種混合密鋪
      return H.mkQ(2, 'W pewnym kolorowym wzorze płytek w każdym wierzchołku stykają się bez przerw 1 sześciokąt foremny (120°), 2 kwadraty (po 90°) oraz 1 nieznany wielokąt foremny. Ile stopni ma każdy kąt wewnętrzny tego nieznanego wielokąta foremnego?',
        '60° (trójkąt równoboczny)', ['90° (kwadrat)', '120° (sześciokąt foremny)', '45°'],
        '360° − 120° − 90° × 2 = 60°, to trójkąt równoboczny!',
        { mode: 'fill', trap: 'Wyznaczanie kąta w parkietażu złożonym z trzech figur' });
    },
    function () { // T18 平行四邊形兩個內角為 70° 及 110°，拼點需幾隻角
      var a = H.pick([65, 70, 75, 80]), b = 180 - a;
      return H.mkQ(2, 'Kąty wewnętrzne równoległoboku wynoszą odpowiednio ' + a + ' ° i ' + b + ' °. Podczas układania parkietażu z tego równoległoboku w każdym wierzchołku schodzą się dokładnie 2 kąty po ' + a + ' ° oraz ile kątów po ' + b + ' °?',
        '2 monety', ['1 moneta', '3 razy', '4 liczby'],
        '2 × ' + a + '° + 2 × ' + b + ' ° = 2 × 180° = 360°, więc potrzeba 2 kątów po ' + b + ' °.',
        { mode: 'fill', trap: 'Sąsiednie kąty równoległoboku dają 180° i razem 360°' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 判斷多組正多邊形組合哪組「不能」圍成 360°
      return H.mkQ(3, 'Który z poniższych zestawów wielokątów foremnych 【NIE MOŻE】 utworzyć dokładnie 360° w jednym wierzchołku?',
        '2 pięciokąty foremne (108°) + 1 ośmiokąt foremny (135°)',
        ['1 sześciokąt foremny (120°) + 4 trójkąty równoboczne (60°)', '2 ośmiokąty foremne (135°) + 1 kwadrat (90°)', '2 dwunastokąty foremne (150°) + 1 trójkąt równoboczny (60°)'],
        'Sprawdź sumę kątów w każdej odpowiedzi: 2 × 108° + 135° = 351° ≠ 360° (brakuje 9°, zostaje przerwa), a pozostałe trzy dają dokładnie 360°!',
        { mode: 'mc', trap: 'Sprawdzanie sumy 360° dla zestawów wielokątów foremnych' });
    },
    function () { // T20 兩款全等直角三角形拼滿長方形地磚數量計算
      var L = 120, W = 90, a = 30, b = 15;
      var cnt = (L * W) / ((a * b) / 2);
      return H.mkQ(3, 'Tablicę o długości 120 cm i szerokości 90 cm pokrywamy bez przerw przystającymi kolorowymi trójkątami prostokątnymi o przyprostokątnych 30 cm i 15 cm. Ile trójkątów potrzeba łącznie?',
        cnt + ' naklejek', [(cnt / 2) + ' naklejek', (cnt * 2) + ' naklejek', '24 trójkąty'],
        '2 trójkąty prostokątne tworzą 1 prostokąt 30 cm × 15 cm (450 cm²); pole całkowite 10800 ÷ 225 = ' + cnt + ' szt.',
        { mode: 'word', trap: 'Liczenie trójkątów prostokątnych łączonych w prostokąty' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P6 = B.P6 || {};

  // =========================================================================
  // 13. MATH-P6-13-CROSSSEC：立體截面與圓柱展開圖（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-13-CROSSSEC'] = [
    function () { // T01 平行底面橫切圓柱得圓形
      return H.mkQ(1, 'Walec przecięto prosto 【równolegle do podstawy】. Jaki kształt ma otrzymany przekrój?',
        'Koło tej samej wielkości co podstawa', ['Prostokąt', 'Elipsa', 'trójkąt'],
        'Gdy graniastosłup lub walec tniemy równolegle do podstawy, przekrój ma zawsze dokładnie taki sam kształt i wielkość jak podstawa (koło).', { mode: 'mc' });
    },
    function () { // T02 垂直底面沿軸線縱切圓柱得長方形
      return H.mkQ(1, 'Walec przecięto prosto 【prostopadle do podstawy】. Jaki kształt ma otrzymany przekrój?',
        'Prostokąt (lub kwadrat)', ['koło', 'trójkąt', 'Trapez'],
        'Cięcie walca prostopadle do podstawy daje prostokąt o dwóch parach równych boków i czterech kątach prostych (a jeśli wysokość jest równa cięciwie — kwadrat).', { mode: 'mc' });
    },
    function () { // T03 平行底面橫切角柱（五角柱 / 六角柱）
      var p = H.pick([['graniastosłup trójkątny', 'trójkąt'], ['graniastosłup pięciokątny', 'pięciokąt'], ['graniastosłup sześciokątny', 'sześciokąt']]);
      return H.mkQ(1, 'Gdy bryłę (' + p[0] + ') przetniemy równolegle do podstawy, jaki kształt i wielkość ma przekrój?',
        'Taki sam jak podstawa, czyli ' + p[1], ['Mniejszy niż podstawa: ' + p[1], 'Prostokąt', 'koło'],
        'Graniastosłup ma taką samą szerokość na całej wysokości, więc przekrój równoległy do podstawy to zawsze przystający do podstawy ' + p[1] + '。', { mode: 'mc' });
    },
    function () { // T04 平行底面橫切圓錐／角錐（越近頂點越小！）
      var p = H.pick([['Stożek', 'koło'], ['ostrosłup czworokątny', 'czworokąt'], ['ostrosłup trójkątny', 'trójkąt']]);
      return H.mkQ(1, 'Gdy bryłę (' + p[0] + ' — po przecięciu równolegle do podstawy, jaki kształt ma przekrój i jak jego wielkość wypada w porównaniu z podstawą?',
        'Taki sam kształt jak podstawa: ' + p[1] + ', ale o mniejszym polu niż podstawa',
        ['Dokładnie tej samej wielkości co podstawa: ' + p[1], 'Większy niż podstawa: ' + p[1], 'Prostokąt'],
        'Stożki i ostrosłupy zwężają się ku górze — przekrój równoległy do podstawy ma ten sam kształt, ale im bliżej wierzchołka, tym jest mniejszy!', { mode: 'mc' });
    },
    function () { // T05 切球體（任何角度必得圓形！）
      return H.mkQ(1, 'Jeśli przetniemy pełną kulę płasko pod dowolnym kątem, jaki kształt będzie miał przekrój?',
        'koło', ['Elipsa', 'Półkole', 'trójkąt'],
        'Każdy płaski przekrój kuli jest kołem, a największe pole ma przekrój przechodzący przez środek kuli.', { mode: 'mc' });
    },
    function () { // T06 圓柱展開圖的組成（2 圓 + 1 長方形，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([8, 10, 12]);
      return H.mkQ(1, 'Na rysunku przedstawiono siatkę walca. Co odpowiada „długości” prostokąta powierzchni bocznej względem podstawy walca?',
        'Obwód podstawy', ['Średnica podstawy', 'Promień podstawy', 'Wysokość walca'],
        'Po zwinięciu prostokąta powierzchni bocznej jego długość dokładnie otacza koło podstawy, więc jest równa obwodowi podstawy (πd).',
        { mode: 'mc', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T07 計算圓柱展開圖側面長方形的長（附圖）
      var d = H.pick([7, 10, 14, 20]), h = H.pick([8, 12, 15]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var len = H.rd(d * pi, 2);
      return H.mkQ(1, 'Jak pokazano na rysunku, średnica podstawy walca wynosi ' + d + ' cm, a wysokość ' + h + ' cm. Jeśli przetniemy powierzchnię boczną wzdłuż wysokości i ją rozłożymy, jaka będzie długość tego prostokąta w cm? (Przyjmij π = ' + piLbl + ')',
        H.fmt(len) + ' cm', [d + ' cm', (d * 2) + ' cm', H.fmt(H.rd(len * h, 1)) + ' cm'],
        'Długość prostokąta powierzchni bocznej = obwód podstawy = ' + d + ' × ' + piLbl + ' = ' + H.fmt(len) + ' cm。',
        { mode: 'fill', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T08 計算圓柱側面積（招紙面積，附圖）
      var d = H.pick([7, 10, 14]), h = H.pick([6, 8, 10]);
      var pi = (d % 7 === 0) ? (22 / 7) : 3.14;
      var piLbl = (d % 7 === 0) ? '22/7' : '3.14';
      var sideA = H.rd(d * pi * h, 2);
      return H.mkQ(1, 'Puszka napoju w kształcie walca ma średnicę podstawy ' + d + ' cm i wysokości ' + h + ' cm, a jej powierzchnia boczna jest całkowicie oklejona etykietą (bez nakładania się). Jakie jest pole etykiety w cm²? (Przyjmij π = ' + piLbl + ')',
        H.fmt(sideA) + ' cm²', [H.fmt(H.rd(d * pi, 2)) + ' cm²', (d * h) + ' cm²', H.fmt(H.rd(sideA * 2, 2)) + ' cm²'],
        'Pole powierzchni bocznej = obwód podstawy × wysokość = ' + d + ' × ' + piLbl + ' × ' + h + ' = ' + H.fmt(sideA) + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h) });
    },
    function () { // T09 垂直底面經過圓錐頂點縱切得等腰三角形
      return H.mkQ(1, 'Jaką figurą jest przekrój powstały po przecięciu stożka prostego pionowo od wierzchołka w dół przez środek podstawy?',
        'Trójkąt równoramienny', ['koło', 'Prostokąt', 'Trapez'],
        'Przecięcie stożka pionowo przez wierzchołek daje dwa równe boki skośne i podstawę równą średnicy, więc zawsze powstaje trójkąt równoramienny.', { mode: 'mc' });
    },
    function () { // T10 圓柱體的側面展開成正方形時（高 = 底面圓周）
      var d = H.pick([7, 10, 14]);
      var pi = d === 10 ? 3.14 : (22 / 7);
      var piLbl = d === 10 ? '3.14' : '22/7';
      var h = H.rd(d * pi, 2);
      return H.mkQ(1, 'Średnica podstawy walca wynosi ' + d + ' cm, a po rozwinięciu jego powierzchnia boczna tworzy dokładnie „kwadrat”. Jaka jest wysokość tego walca w cm? (Przyjmij π = ' + piLbl + ')',
        H.fmt(h) + ' cm', [d + ' cm', (d / 2) + ' cm', H.fmt(H.rd(h / 2, 2)) + ' cm'],
        'Skoro powierzchnia boczna po rozwinięciu to kwadrat, to „wysokość = obwód podstawy” = ' + d + ' × ' + piLbl + ' = ' + H.fmt(h) + ' cm。', { mode: 'fill' });
    },
    function () { // T11 圓錐展開圖組成（1 個扇形 ＋ 1 個圓形）
      return H.mkQ(1, 'Z jakich dwóch figur płaskich składa się siatka stożka po jego rozcięciu i rozłożeniu na płasko?',
        '1 wycinek koła i 1 koło', ['1 trójkąt i 1 koło', '1 prostokąt i 2 koła', '2 wycinki koła'],
        'Rozwinięta powierzchnia boczna stożka to wycinek koła, a jego podstawa to koło.', { mode: 'mc' });
    },
    function () { // T12 識別哪些立體橫切必得相同大小截面
      return H.mkQ(1, 'Którą z poniższych brył można przecinać równolegle do podstawy na różnych wysokościach, aby za każdym razem otrzymać przekrój o „dokładnie tym samym rozmiarze”?',
        'graniastosłup sześciokątny', ['ostrosłup czworokątny', 'Stożek', 'kula'],
        'Wszystkie graniastosłupy i walce mają jednakowy przekrój na całej wysokości, więc cięcia równoległe do podstawy są zawsze przystające; w ostrosłupach, stożkach i kulach rozmiar się zmienia.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 斜切圓柱體得「橢圓形」（不是圓形！）
      return H.mkQ(2, 'Jaki kształt ma przekrój powstały po „ukośnym przecięciu” walcowatej szynki jednym cięciem (nierównoległym do podstawy i nieprzecinającym podstaw)?',
        'Elipsa', ['koło', 'Prostokąt', 'Trapez'],
        'Częsta pułapka: koło otrzymamy tylko przy cięciu walca równolegle do podstawy, a cięcie ukośne zawsze daje elipsę!',
        { mode: 'mc', trap: 'Ukośne cięcie walca daje elipsę (nie koło)' });
    },
    function () { // T14 切正方體可切出三角形、正方形、長方形、梯形、五邊形、六邊形，但「切不出圓形／七邊形」！
      return H.mkQ(2, 'Którego z poniższych kształtów przekroju „nie można” otrzymać, przecinając sześcian jednym prostym cięciem?',
        'Koło (lub siedmiokąt)', ['Trójkąt równoboczny', 'Prostokąt', 'sześciokąt'],
        'Sześcian ma tylko 6 płaskich ścian, więc jedno cięcie może przeciąć najwyżej 6 ścian (maksymalnie sześciokąt), a wszystkie krawędzie są proste – nigdy nie powstanie koło ani siedmiokąt!',
        { mode: 'mc', trap: 'Przekrój sześcianu ma maksymalnie 6 prostych boków' });
    },
    function () { // T15 判斷哪張長方形紙＋圓片能摺成圓柱（檢查長 ≈ πd！）
      return H.mkQ(2, 'Aby złożyć walec z jednego prostokątnego kartonu i dwóch kół (bez zakładek i przerw), gdy średnica koła wynosi 10 cm, jakie wymiary powinien mieć karton? (Przyjmij π = 3.14)',
        'Długość 31.4 cm × szerokość 15 cm',
        ['Długość 10 cm × szerokość 15 cm', 'Długość 20 cm × szerokość 10 cm', 'Długość 78.5 cm × szerokość 10 cm'],
        'Jeden bok prostokąta musi być dokładnie równy obwodowi koła: 10 × 3.14 = 31.4 cm (78.5 to pułapka z polem, a 10 to pułapka ze średnicą!).',
        { mode: 'mc', trap: 'Sprawdzenie siatki walca: długość = πd' });
    },
    function () { // T16 把長方體切成兩段後「表面積增加 2 個截面」！
      var w = H.pick([6, 8, 10]), h = H.pick([4, 5, 6]), L = H.pick([15, 20]);
      var inc = 2 * w * h;
      return H.mkQ(2, 'Tasiemkę o długości ' + L + ' cm i szerokość ' + w + ' cm i wysokości ' + h + ' cm przecięto poprzecznie prostopadle do długości na 2 części. O ile cm² „wzrosło” pole powierzchni całkowitej?',
        inc + ' cm²', [(w * h) + ' cm²', (L * w * 2) + ' cm²', '0 cm²'],
        'Każde cięcie dodaje „2 nowe przekroje”! Pole przekroju = ' + w + ' × ' + h + ' = ' + (w * h) + ' cm², więc przyrost to 2 × ' + (w * h) + ' = ' + inc + ' cm² (długość ' + L + ' cm to zbędna informacja).',
        { mode: 'fill', trap: 'Jedno cięcie dodaje pola 2 przekrojów' });
    },
    function () { // T17 圓柱體「橫切」變 3 段（切 2 刀，增加 4 個底面！）
      var r = 7; // 底面積 = 154 cm²
      return H.mkQ(2, 'Drewnianą kłodę w kształcie walca o promieniu podstawy 7 cm pocięto poprzecznie na „3 krótsze walce”. O ile cm² wzrosło pole powierzchni całkowitej? (Przyjmij π = 22/7)',
        '616 cm²', ['308 cm²', '462 cm²', '154 cm²'],
        'Podwójna pułapka! Pocięcie na 3 części wymaga „2 cięć”. Każde cięcie dodaje 2 koła, czyli łącznie przybywają 4 podstawy: 4 × (22/7 × 7 × 7) = 4 × 154 = 616 cm²!',
        { mode: 'word', trap: 'Podział na 3 części = 2 cięcia = przyrost o 4 przekroje' });
    },
    function () { // T18 斜切圓錐體（不過頂點且不平行底面）vs 切四角錐
      return H.mkQ(2, 'Tort w kształcie walca ma promień podstawy 10 cm i wysokość 12 cm. Jeśli przetniemy go jednym cięciem prostopadle do podstawy przez jej środek, jakie będzie pole przekroju (prostokąta) w cm²?',
        '240 cm²', ['120 cm²', '314 cm²', '628 cm²'],
        'Pułapka w treści! Cięcie przez środek sprawia, że szerokością prostokąta jest „średnica” 20 cm (a nie promień 10 cm!), wysokość to 12 cm, więc pole przekroju = 20 × 12 = 240 cm²!',
        { mode: 'fill', trap: 'Pionowe cięcie walca przez środek: szerokość przekroju = średnica (2r)' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓柱展開圖求「總表面積」（側面積 ＋ 2 個圓底，附圖）
      var r = 7, d = 14, h = H.pick([6, 10, 12]);
      var side = 44 * h, tops = 154 * 2, tot = side + tops;
      return H.mkQ(3, 'Jak pokazano na rysunku, zamknięta puszka w kształcie walca ma średnicę podstawy 14 cm i wysokość ' + h + ' cm. Ile cm² blachy potrzeba łącznie do wykonania tej puszki? (Przyjmij π = 22/7)',
        tot + ' cm²', [side + ' cm²', (side + 154) + ' cm²', (tot + 154) + ' cm²'],
        'Pole powierzchni bocznej = 14 × 22/7 × ' + h + ' = ' + side + ' cm²; dwie podstawy = 2 × (22/7 × 7²) = 308 cm²; pole całkowite = ' + tot + ' cm²。',
        { mode: 'word', svg: H.SVG.cylinderNet(d, h), trap: 'Pole całkowite walca = pole boczne + 2 × pole podstawy' });
    },
    function () { // T20 無蓋圓柱形筆筒表面積（只計 1 個圓底！）
      var r = 5, d = 10, h = H.pick([10, 12, 15]);
      var side = H.rd(3.14 * d * h, 1), base = 78.5, tot = H.rd(side + base, 1);
      return H.mkQ(3, H.pick(H.NAMES) + ' Z kartonu wykonano „otwarty z góry” (bez wieczka) walcowaty pojemnik na długopisy o średnicy podstawy 10 cm i wysokości ' + h + ' cm. Ile co najmniej cm² kartonu potrzeba? (Przyjmij π = 3.14)',
        H.fmt(tot) + ' cm²', [H.fmt(H.rd(side + 2 * base, 1)) + ' cm²', H.fmt(side) + ' cm²', H.fmt(H.rd(base * h, 1)) + ' cm²'],
        '„Bez wieczka” oznacza tylko 1 podstawę! Pole powierzchni bocznej = 31.4 × ' + h + ' = ' + H.fmt(side) + ' cm², plus 1 podstawa 78.5 cm² = ' + H.fmt(tot) + ' cm²。',
        { mode: 'word', trap: 'Walec bez wieczka ma tylko 1 pole podstawy' });
    }
  ];

  // =========================================================================
  // 14. MATH-P6-14-ROTSYM：對稱進階與旋轉對稱（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-14-ROTSYM'] = [
    function () { // T01 正方形旋轉對稱折數（4 折）
      return H.mkQ(1, 'Podczas pełnego obrotu kwadratu wokół jego środka (360°), ile razy pokrywa się on z figurą wyjściową (jaka jest krotność symetrii obrotowej)?',
        '4-krotna', ['2-krotna', '1-krotna', '8-krotna'],
        'Kwadrat pokrywa się z wyjściową figurą co 90°: 360° ÷ 90° = 4-krotna symetria obrotowa.', { mode: 'fill' });
    },
    function () { // T02 長方形（非正方形）旋轉對稱折數（2 折）與軸對稱（2 條）
      return H.mkQ(1, 'Ile osi symetrii ma prostokąt o nierównych sąsiednich bokach i jaką ma krotność symetrii obrotowej?',
        '2 osie symetrii, 2-krotna symetria obrotowa',
        ['4 osie symetrii, 4-krotna symetria obrotowa', '2 osie symetrii, 4-krotna symetria obrotowa', '4 osie symetrii, 2-krotna symetria obrotowa'],
        'Przekątne prostokąta (niebędącego kwadratem) nie są osiami symetrii! Ma on tylko 2 osie symetrii i pokrywa się co 180°, czyli ma 2-krotną symetrię obrotową.', { mode: 'mc' });
    },
    function () { // T03 正 N 邊形對稱軸與旋轉對稱折數均為 N
      var p = H.pick([['Trójkąt równoboczny', 3], ['pięciokąt foremny', 5], ['sześciokąt foremny', 6], ['ośmiokąt foremny', 8]]);
      return H.mkQ(1, p[0] + ' — jaką ma krotność symetrii obrotowej i ile ma osi symetrii?',
        p[1] + ' -krotna symetria obrotowa, ' + p[1] + ' osie/osi symetrii',
        [p[1] + ' -krotna symetria obrotowa, ' + (p[1] * 2) + ' osie/osi symetrii', '2-krotna symetria obrotowa, ' + p[1] + ' osie/osi symetrii', '1-krotna, ' + p[1] + ' osie/osi symetrii'],
        'Wielokąt foremny o n bokach zawsze ma n osi symetrii i n-krotną symetrię obrotową (najmniejszy kąt obrotu = 360° ÷ n).', { mode: 'mc' });
    },
    function () { // T04 最小旋轉重合角度計算（360° ÷ n）
      var n = H.pick([3, 4, 5, 6, 8]);
      var ang = 360 / n;
      return H.mkQ(1, 'Figura o ' + n + ' -krotnej symetrii obrotowej — o ile stopni co najmniej trzeba ją obrócić zgodnie z ruchem wskazówek zegara wokół środka obrotu, aby po raz pierwszy pokryła się z figurą wyjściową?',
        ang + '°', [(180 / n) + '°', (ang * 2) + '°', '360°'],
        'Najmniejszy kąt pokrycia = 360° ÷ krotność = 360° ÷ ' + n + ' = ' + ang + '°。', { mode: 'fill' });
    },
    function () { // T05 已知最小重合角反求折數
      var ang = H.pick([45, 60, 72, 90, 120, 180]);
      var fold = 360 / ang;
      return H.mkQ(1, 'Wzór wiatraczka obraca się wokół środka i co każde ' + ang + ' ° zgodnie z ruchem wskazówek zegara dokładnie pokrywa się ze swoim wyjściowym wyglądem. Jaką ma krotność symetrii obrotowej?',
        fold + ' -krotna', [(180 / ang) + ' -krotna', (fold * 2) + ' -krotna', ang + ' -krotna'],
        'Krotność = 360° ÷ ' + ang + '° = ' + fold + ' -krotna.', { mode: 'fill' });
    },
    function () { // T06 菱形（非正方形）對稱性
      return H.mkQ(1, 'Jakie własności symetrii ma „romb”, którego żadne kąty nie są proste?',
        '2 osie symetrii, 2-krotna symetria obrotowa',
        ['4 osie symetrii, 4-krotna symetria obrotowa', '0 osi symetrii, 2-krotna symetria obrotowa', '2 osie symetrii, brak symetrii obrotowej'],
        'Dwie przekątne rombu są jego 2 osiami symetrii, a po obrocie o 180° romb pokrywa się sam ze sobą, więc ma 2-krotną symetrię obrotową.', { mode: 'mc' });
    },
    function () { // T07 英文字母「既有軸對稱又有旋轉對稱」（H, I, O, X）
      var good = H.pick(['H', 'I', 'X', 'O']);
      return H.mkQ(1, 'Która z poniższych wielkich liter alfabetu łacińskiego jest „jednocześnie” figurą osiowosymetryczną i ma symetrię obrotową?',
        good, ['A', 'M', 'S'],
        'A i M mają tylko symetrię osiową; S ma tylko 2-krotną symetrię obrotową; ' + good + ' ma jednocześnie symetrię osiową i 2-krotną (O ma nieskończenie wiele krotności) symetrię obrotową.', { mode: 'mc' });
    },
    function () { // T08 英文字母「只有旋轉對稱，沒有軸對稱」（N, S, Z）
      var good = H.pick(['N', 'S', 'Z']);
      return H.mkQ(1, 'Która z poniższych wielkich liter alfabetu łacińskiego „ma symetrię obrotową, ale nie ma osi symetrii”?',
        good, ['H', 'T', 'B'],
        good + ' po obrocie o 180° pokrywa się z wyjściową literą (2-krotna symetria obrotowa), ale przy żadnym zgięciu obie połówki się nie pokryją (0 osi symetrii)!', { mode: 'mc' });
    },
    function () { // T09 等腰梯形對稱性（1 條對稱軸，非旋轉對稱！）
      return H.mkQ(1, 'Które zdanie o własnościach symetrii „trapezu równoramiennego” jest prawdziwe?',
        'Ma 1 oś symetrii i nie ma symetrii obrotowej',
        ['Ma 2 osie symetrii i 2-krotną symetrię obrotową', 'Nie ma osi symetrii i ma 2-krotną symetrię obrotową', 'Ma 1 oś symetrii i 2-krotną symetrię obrotową'],
        'Trapez równoramienny po zgięciu wzdłuż odcinka łączącego środki obu podstaw pokrywa się (1 oś symetrii), ale po obrocie o 180° odwraca się do góry nogami, więc nie ma symetrii obrotowej.', { mode: 'mc' });
    },
    function () { // T10 圓形的旋轉對稱與軸對稱
      return H.mkQ(1, 'Ile osi symetrii ma koło?',
        'Nieskończenie wiele', ['4', '2', '360'],
        'Każda prosta przechodząca przez środek koła jest jego osią symetrii, więc jest ich nieskończenie wiele.', { mode: 'mc' });
    },
    function () { // T11 識別「沒有旋轉對稱」的圖形（等腰三角形 / 半圓 / 箭頭）
      var bad = H.pick(['Trójkąt równoramienny (nierównoboczny)', 'Półkole', 'Trapez równoramienny', 'Gwiazda pięcioramienna foremna z odciętym jednym ramieniem']);
      return H.mkQ(1, 'Która z poniższych figur płaskich „nie ma” symetrii obrotowej?',
        bad, ['Równoległobok', 'sześciokąt foremny', 'Prostokąt'],
        bad + ' musi zostać obrócony/a o pełne 360°, aby po raz pierwszy pokryć się z figurą wyjściową (tylko 1 raz), więc z definicji nie ma symetrii obrotowej.', { mode: 'mc' });
    },
    function () { // T12 香港洋紫荊區徽（5 瓣旋轉對稱）
      return H.mkQ(1, 'Godło Hongkongu przedstawia kwiat bauhinii złożony z 5 identycznych płatków ułożonych zgodnie z ruchem wskazówek zegara. Jaką ma krotność symetrii obrotowej i czy ma osie symetrii?',
        '5-krotna symetria obrotowa, 0 osi symetrii',
        ['5-krotna symetria obrotowa, 5 osi symetrii', '1-krotna, 5 osi symetrii', '10-krotna symetria obrotowa, 5 osi symetrii'],
        '5 płatków wygiętych w tym samym kierunku pokrywa się co 72° (5-krotna symetria), ale ponieważ płatki są wygięte w jedną stronę, po zgięciu nie pokrywają się (0 osi symetrii)!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 平行四邊形必考陷阱（0 條對稱軸，但有 2 折旋轉對稱！）
      return H.mkQ(2, 'Ile osi symetrii i jaką krotność symetrii obrotowej ma zwykły „równoległobok”, którego sąsiednie boki nie są równe, a kąty nie są proste?',
        '0 osi symetrii, 2-krotna symetria obrotowa',
        ['2 osie symetrii, 2-krotna symetria obrotowa', '2 osie symetrii, brak symetrii obrotowej', '0 osi symetrii, brak symetrii obrotowej'],
        'Najczęstsza pułapka z geometrii! Zwykły równoległobok „nie ma ani jednej osi symetrii” (nie pokrywa się po zgięciu), ale pokrywa się po obrocie o 180° (2-krotna symetria obrotowa)!',
        { mode: 'mc', trap: 'Równoległobok: 0 osi symetrii, 2-krotna symetria obrotowa' });
    },
    function () { // T14 旋轉 360° 才重合一次「不算」旋轉對稱！
      return H.mkQ(2, H.pick(H.NAMES) + ' mówi: „Każda figura po pełnym obrocie o 360° wraca na swoje miejsce, więc wszystkie figury mają symetrię obrotową”. Czy ma rację?',
        'Nie ma racji, figura z symetrią obrotową musi podczas pełnego obrotu pokryć się „co najmniej 2 razy”',
        ['Ma rację, każda figura ma co najmniej 1-krotną symetrię obrotową', 'Nie ma racji, figura musi mieć oś symetrii, aby miała symetrię obrotową', 'Ma rację, wystarczy, że pole powierzchni się nie zmienia'],
        'Definicja matematyczna: figurę nazywamy obrotowo symetryczną dopiero wtedy, gdy podczas pełnego obrotu (360°) wokół stałego punktu pokryje się z wyjściową figurą „2 razy lub więcej”.',
        { mode: 'mc', trap: 'Definicja symetrii obrotowej: pokrycie >= 2 razy w pełnym obrocie' });
    },
    function () { // T15 兩條對稱軸的圖形（長方形）切記對角線不是對稱軸！
      return H.mkQ(2, 'Jeśli prostokąt o długości 10 cm i szerokości 6 cm zegniemy wzdłuż jednej z jego przekątnych, czy obie części dokładnie się pokryją? Czy ta przekątna jest osią symetrii?',
        'Nie pokryją się dokładnie; przekątna „nie jest” osią symetrii prostokąta',
        ['Pokryją się dokładnie, ponieważ oba trójkąty są przystające', 'Pokryją się dokładnie; prostokąt ma 4 osie symetrii', 'Nie pokryją się, ponieważ prostokąt nie ma osi symetrii'],
        'Chociaż przekątna dzieli prostokąt na dwa przystające trójkąty, po zgięciu wierzchołki się mijają i nie pokrywają! Tylko przekątne kwadratu są osiami symetrii.',
        { mode: 'mc', trap: 'Przekątna prostokąta nie jest osią symetrii' });
    },
    function () { // T16 集合包容定義陷阱（正方形與長方形均屬平行四邊形！）
      return H.mkQ(2, 'Które z poniższych stwierdzeń dotyczących klasyfikacji i symetrii czworokątów w szkole podstawowej w Hongkongu jest „prawdziwe”?',
        'Wszystkie kwadraty są szczególnymi przypadkami prostokąta i rombu oraz mają 4-krotną symetrię obrotową',
        ['Żaden równoległobok nie ma osi symetrii', 'Każdy trójkąt równoramienny ma tylko 1 oś symetrii', 'Prostokąt nie jest równoległobokiem'],
        'Zgodnie z definicją inkluzywną stosowaną w Hongkongu: kwadrat jest równoległobokiem (ma 4 osie symetrii), a trójkąt równoboczny jest trójkątem równoramiennym (ma 3 osie symetrii), więc tylko pierwsze stwierdzenie jest w pełni poprawne!',
        { mode: 'mc', trap: 'Inkluzywna definicja figur geometrycznych (Hongkong)' });
    },
    function () { // T17 數字時鐘鏡像 / 倒轉讀數（2 折旋轉對稱數字 0, 1, 6/9, 8）
      var code = H.pick(['808', '181', '609', '986', '818']);
      return H.mkQ(2, 'Który zestaw kart z cyframi zegara elektronicznego po obróceniu do góry nogami o 180° nadal czyta się dokładnie tak samo jak na początku (ma 2-krotną symetrię obrotową)?',
        code, ['828', '151', '639'],
        'Cyfry 0, 1 i 8 po obrocie o 180° nie zmieniają się, a 6 i 9 zamieniają się miejscami, dlatego ' + code + ' po obróceniu o 180° nadal czyta się jako ' + code + '!',
        { mode: 'mc', trap: 'Rozpoznawanie cyfr o symetrii obrotowej 180°' });
    },
    function () { // T18 風車／車輪塗色破壞對稱（本來 4 折，塗紅 1 格變不對稱或 2 折！）
      return H.mkQ(2, 'Biały kwadrat podzielony na 4 pola (pierwotnie o 4-krotnej symetrii obrotowej) ma 2 przeciwległe pola zamalowane na czarno, a pozostałe 2 pola pozostają białe. Jaką krotność symetrii obrotowej ma wzór po zamalowaniu?',
        '2-krotna', ['4-krotna', 'Brak symetrii obrotowej', '3-krotna'],
        'Po zamalowaniu 2 przeciwległych pól obrót o 90° zamienia czerń z bielą i pola się nie pokrywają; dopiero obrót o 180° daje pokrycie, więc symetria zmienia się z 4-krotnej na 2-krotną!',
        { mode: 'mc', trap: 'Zmiana rzędu symetrii obrotowej przez zamalowanie pól' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 組合圖案最小公倍／公因折數（內層 4 折 + 外層 6 折 -> gcd(4,6) = 2 折！）
      return H.mkQ(3, 'Wewnętrzny pierścień odznaki to kwadrat (4-krotna symetria obrotowa), a zewnętrzny współśrodkowy pierścień to sześciokąt foremny (6-krotna symetria obrotowa). Jaką symetrię obrotową ma cała odznaka?',
        '2-krotna', ['4-krotna', '6-krotną', '12-krotną'],
        'Aby cały wzór pokrył się jednocześnie w obu warstwach, rząd symetrii wynosi NWD(4, 6) = 2 (2-krotna — pokrywa się co 180°)!',
        { mode: 'mc', trap: 'Symetria dwuwarstwowego wzoru współśrodkowego = NWD' });
    },
    function () { // T20 補最少格子使其成為 2 折旋轉對稱（空間推理）
      return H.mkQ(3, 'Na siatce 3×3 zamalowano na czarno 2 pola: lewy górny róg (1. wiersz, 1. kolumna) oraz środkowe górne pole (1. wiersz, 2. kolumna). Ile co najmniej pól trzeba jeszcze zamalować, aby cała siatka miała „2-krotną symetrię obrotową”?',
        '2 pola (prawy dolny róg oraz środkowe dolne pole)', ['1 pole (środkowe)', '3 pola', '4 pola'],
        '2-krotna symetria obrotowa oznacza, że pole symetryczne o 180° względem środka (2,2) też musi być czarne: (1,1)→(3,3) oraz (1,2)→(3,2). Trzeba zamalować co najmniej 2 pola!',
        { mode: 'mc', trap: 'Dopasowanie pól w symetrii środkowej na siatce 3×3' });
    }
  ];

  // =========================================================================
  // 15. MATH-P6-15-AVERAGE：平均數（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-15-AVERAGE'] = [
    function () { // T01 基本 4 個數求平均數
      var avg = H.ri(72, 92);
      var a = avg - 4, b = avg + 6, c = avg - 2, d = avg;
      return H.mkQ(1, H.pick(H.NAMES) + ' Wyniki z czterech kartkówek z matematyki to kolejno ' + a + ' pkt, ' + b + ' pkt, ' + c + ' pkt oraz ' + d + ' pkt. Jaka jest jego średnia ocen?',
        avg + ' min', [(avg + 2) + ' min', (avg - 2) + ' min', (a + b + c + d) + ' min'],
        'Średnia = suma ÷ liczba wyników = (' + a + ' + ' + b + ' + ' + c + ' + ' + d + ') ÷ 4 = ' + avg + ' min.', { mode: 'fill' });
    },
    function () { // T02 5 個數求平均數（小數結果）
      var base = H.ri(14, 30);
      var arr = [base, base + 2, base - 1, base + 3, base - 1]; // sum = 5*base + 3 -> avg = base + 0.6
      var ans = H.rd(arr.reduce(function (s, x) { return s + x; }, 0) / 5, 1);
      return H.mkQ(1, 'Od poniedziałku do piątku księgarnia sprzedała odpowiednio następującą liczbę czasopism dla dzieci: ' + arr.join(', ') + ' egz. Ile średnio egzemplarzy sprzedawano dziennie przez te pięć dni?',
        H.fmt(ans) + ' szt.', [base + ' szt.', H.fmt(ans + 1) + ' szt.', String(arr.reduce(function (s, x) { return s + x; }, 0)) + ' szt.'],
        'Suma: ' + arr.reduce(function (s, x) { return s + x; }, 0) + ' ÷ 5 = ' + H.fmt(ans) + ' szt.', { mode: 'fill' });
    },
    function () { // T03 已知平均數和項數求總和
      var n = H.ri(4, 7), avg = H.ri(65, 88), tot = n * avg;
      return H.mkQ(1, n + ' uczniów ma średnią masę ciała równą ' + avg + ' kg (lub średni wynik ' + avg + ' pkt). Jaka jest łączna wartość dla tych ' + n + ' uczniów?',
        String(tot), [String(tot + avg), String(Math.round(avg / n)), String(tot - avg)],
        'Suma = średnia × liczba elementów = ' + avg + ' × ' + n + ' = ' + tot + '。', { mode: 'fill' });
    },
    function () { // T04 已知平均數逆求其中 1 個未知項（4 項）
      var avg = H.ri(78, 90);
      var s1 = avg - 5, s2 = avg + 3, s3 = avg - 4;
      var s4 = avg * 4 - s1 - s2 - s3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Średni wynik z czterech sprawdzianów (polski, angielski, matematyka, przyroda) wynosi ' + avg + ' pkt. Wiadomo, że z polskiego uzyskano ' + s1 + ' pkt, z angielskiego ' + s2 + ' pkt, a z przyrody ' + s3 + ' pkt. Ile punktów uzyskano z matematyki?',
        s4 + ' min', [(s4 - 4) + ' min', (s4 + 4) + ' min', avg + ' min'],
        'Łącznie z 4 przedmiotów = ' + avg + ' × 4 = ' + (avg * 4) + ' pkt; matematyka = ' + (avg * 4) + ' − ' + s1 + ' − ' + s2 + ' − ' + s3 + ' = ' + s4 + ' min.', { mode: 'word' });
    },
    function () { // T05 已知前 3 次平均，求第 4 次要考幾分才能達目標平均
      var curAvg = H.ri(76, 84), targetAvg = curAvg + 3;
      var need = targetAvg * 4 - curAvg * 3;
      return H.mkQ(1, H.pick(H.NAMES) + ' Średnia z pierwszych 3 dyktand wynosi ' + curAvg + ' pkt. Uczeń chce podnieść średnią z 4 dyktand do ' + targetAvg + ' pkt. Ile punktów musi zdobyć na 4. dyktandzie?',
        need + ' min', [(targetAvg + 3) + ' min', (need - 3) + ' min', (targetAvg * 2 - curAvg) + ' min'],
        'Docelowa suma z 4 dyktand = ' + targetAvg + ' × 4 = ' + (targetAvg * 4) + '; na 4. dyktandzie musi zdobyć ' + (targetAvg * 4) + ' − ' + (curAvg * 3) + ' = ' + need + ' min.', { mode: 'word' });
    },
    function () { // T06 合併兩組求整體加權平均數
      var n1 = 3, a1 = 80, n2 = 2, a2 = 90;
      var ans = (n1 * a1 + n2 * a2) / (n1 + n2); // 84
      return H.mkQ(1, '3 uczniów z grupy A wpłaciło średnio po 80 zł, a 2 uczniów z grupy B średnio po 90 zł. Ile średnio wpłacił każdy z tych 5 uczniów?',
        ans + ' zł', ['85 zł', '82 zł', '86 zł'],
        'Łączna wpłata = 3 × 80 + 2 × 90 = 420 zł; średnia ogólna = 420 ÷ 5 = 84 zł (nie licz (80+90)÷2 = 85 zł!).', { mode: 'mc' });
    },
    function () { // T07 平均數範圍性質判斷（必介乎最大與最小之間）
      return H.mkQ(1, 'Wzrost pięciorga uczniów mieści się w przedziale od 138 cm do 156 cm. Która z poniższych wartości 【może być】 ich średnim wzrostem?',
        '147 cm', ['135 cm', '158 cm', 'poniżej 138 cm'],
        'Średnia zawsze znajduje się pomiędzy najmniejszą a największą wartością w zbiorze danych (od 138 cm do 156 cm).', { mode: 'mc' });
    },
    function () { // T08 表格／星期平均消費（隱藏數量：一星期 = 7 天）
      var tot = H.pick([140, 175, 210, 245, 280]);
      var avg = tot / 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' W ciągu 【jednego tygodnia】 wydano na przejazdy łącznie ' + tot + ' zł. Ile średnio wydawano na przejazdy dziennie?',
        avg + ' zł', [H.fmt(H.rd(tot / 5, 1)) + ' zł', (avg + 5) + ' zł', (avg - 5) + ' zł'],
        'Ukryta liczba „1 tydzień = 7 dni”: ' + tot + ' ÷ 7 = ' + avg + ' zł (nie dziel omyłkowo przez 5 dni).', { mode: 'fill' });
    },
    function () { // T09 加入一個新數後的平均數
      var n = 4, avg = H.ri(18, 28), add = avg + 5 * 2;
      var newAvg = (n * avg + add) / (n + 1);
      return H.mkQ(1, 'Średnia 4 liczb wynosi ' + avg + '. Po dopisaniu jeszcze jednej liczby ' + add + ' jaka będzie nowa średnia tych 5 liczb?',
        H.fmt(newAvg), [H.fmt((avg + add) / 2), H.fmt(avg + 1), H.fmt(newAvg + 2)],
        'Nowa suma = ' + avg + ' × 4 + ' + add + ' = ' + (n * avg + add) + '; nowa średnia = ÷ 5 = ' + H.fmt(newAvg) + '。', { mode: 'fill' });
    },
    function () { // T10 移走一個最高分後的平均數
      var n = 5, avg = 82, top = 98;
      var newAvg = (n * avg - top) / (n - 1); // (410-98)/4 = 78
      return H.mkQ(1, '5 jurorów przyznało występowi średnio 82 pkt. Jeśli odrzucimy najwyższą ocenę 98 pkt, jaka będzie średnia ocen pozostałych 4 jurorów?',
        newAvg + ' min', ['80 pkt', '79 pkt', '86 pkt'],
        'Suma 5 ocen: 410 − 98 = 312 pkt; średnia pozostałych 4 jurorów = 312 ÷ 4 = 78 pkt.', { mode: 'fill' });
    },
    function () { // T11 移多補少思維（概念選擇）
      var a = H.ri(14, 24), b = a + 8;
      return H.mkQ(1, 'W koszyku A jest ' + b + ' jabłek, a w koszyku B jest ' + a + ' jabłek. Ile jabłek trzeba przełożyć z koszyka A do koszyka B, aby w obu koszykach było tyle samo jabłek (tyle, ile wynosi średnia)?',
        '4 liczby', ['8 kątów', '2 monety', '6 liczb'],
        'Różnica wynosi 8 jabłek; przenosimy połowę różnicy (8 ÷ 2 = 4 jabłka), więc w obu koszykach będzie po ' + (a + 4) + ' szt.!', { mode: 'mc' });
    },
    function () { // T12 小數平均數（重量／升）
      var a = 1.4, b = 1.8, c = 2.2;
      return H.mkQ(1, 'Trzy butelki soku mają pojemność 1.4 L, 1.8 L oraz 2.2 L. Ile wynosi średnia pojemność jednej butelki?',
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
      return H.mkQ(2, H.pick(H.NAMES) + ' Liczba podskoków na skakance od poniedziałku do czwartku wyniosła: ' + n1 + ' razy, 0 razy (odpoczynek), ' + n2 + ' razy, ' + n3 + ' razy. Ile średnio razy dziennie skakano przez te 【cztery dni】?',
        ans + ' razy', [wrong + ' razy', (ans + 4) + ' razy', sum + ' razy'],
        'Największa pułapka egzaminacyjna! „0” jest pełnoprawną daną, więc trzeba podzielić przez 4 (cztery dni), a nie przez 3! (' + n1 + ' + 0 + ' + n2 + ' + ' + n3 + ') ÷ 4 = ' + ans + ' razy.',
        { mode: 'mc', trap: 'W średniej wartość „0” musi być uwzględniona w liczbie danych' });
    },
    function () { // T14 「缺席不計」vs「0 分計入」對比辨析！
      var a = 80, b = 86, c = 92; // 3 人平均 86（缺席 1 人不計）
      return H.mkQ(2, '4-osobowa grupa uczniów pisała sprawdzian, ale 1 osoba była chora i 【nie uczestniczyła】 w nim. Pozostałe 3 osoby uzyskały wyniki: 80 pkt, 86 pkt i 92 pkt. Jaka jest średnia wyników uczniów, którzy pisali sprawdzian?',
        '86 pkt', ['64.5 pkt', '84 pkt', '88 pkt'],
        'Nieobecnego ucznia nie wliczamy do mianownika! Dzielimy tylko przez 3 obecnych: (80 + 86 + 92) ÷ 3 = 86 pkt (rozróżniaj „0 pkt” od „braku wyniku z powodu nieobecności”).',
        { mode: 'mc', trap: 'Rozróżnianie „braku danych (nieobecność)” od „0 pkt”' });
    },
    function () { // T15 兩組人數不等的加權平均陷阱（不可直接平均兩個平均數！）
      var boys = 20, bAvg = 75, girls = 30, gAvg = 85;
      var ans = (boys * bAvg + girls * gAvg) / (boys + girls); // (1500+2550)/50 = 81
      return H.mkQ(2, 'W szóstej klasie jest 20 chłopców (średnia z matematyki 75 pkt) oraz 30 dziewcząt (średnia z matematyki 85 pkt). Jaka jest średnia z matematyki dla całego rocznika?',
        ans + ' min', ['80 pkt', '82 pkt', '79 pkt'],
        'Gdy liczebności są różne, nie wolno liczyć (75+85)÷2 = 80! Suma punktów = 20×75 + 30×85 = 4050 pkt, średnia całego rocznika = 4050 ÷ 50 = 81 pkt.',
        { mode: 'word', trap: 'Średnia ważona to nie zwykła średnia z dwóch średnich' });
    },
    function () { // T16 隱藏人數（「主角和 3 位朋友」共 4 人！）
      var nm = H.pick(H.NAMES), avg = H.ri(36, 52), sum = avg * 4;
      return H.mkQ(2, nm + ' z 3 przyjaciółmi złożyli się na prezent urodzinowy za ' + sum + ' zł. Ile średnio musi zapłacić każda osoba?',
        avg + ' zł', [H.fmt(H.rd(sum / 3, 1)) + ' zł', (avg - 4) + ' zł', (avg + 6) + ' zł'],
        'Pułapka ukrytej liczby osób: ' + nm + ' oraz 3 przyjaciół to razem 4 osoby! Średnio na osobę = ' + sum + ' ÷ 4 = ' + avg + ' zł (nie dziel omyłkowo przez 3).',
        { mode: 'fill', trap: 'Ukryta liczba osób: bohater i N przyjaciół = N+1 osób' });
    },
    function () { // T17 抄錯一個數後的正確平均數（差值 ÷ 項數）
      var n = 5, wrongAvg = 78, diff = 15; // 89 誤抄成 74（少計了 15）-> 正確平均 78 + 15/5 = 81
      return H.mkQ(2, 'Nauczyciel obliczył średnią 5 uczniów jako 78 pkt. Podczas sprawdzania odkrył, że wynik 89 pkt jednego z uczniów błędnie przepisał jako 74 pkt. Jaka jest prawidłowa średnia tych 5 uczniów po poprawce?',
        '81 pkt', ['75 pkt', '93 pkt', '80 pkt'],
        'Zaniżono o 89 − 74 = 15 pkt; dzieląc na 5 osób, każda zyskuje 15 ÷ 5 = 3 pkt; prawidłowa średnia = 78 + 3 = 81 pkt!',
        { mode: 'word', trap: 'Korekta średniej po błędnie przepisanej danej' });
    },
    function () { // T18 未知數同時出現在平均數算式中（含兩個相等未知數）
      var avg = 24, a = 18, b = 22; // 4 個數平均 24 -> 總和 96 -> 餘下兩相同數各 (96-40)/2 = 28
      return H.mkQ(2, 'Średnia czterech liczb wynosi 24. Dwie z nich to 18 i 22, a pozostałe dwie są sobie równe. Ile wynosi każda z tych dwóch równych liczb?',
        '28', ['56', '24', '26'],
        'Suma 4 liczb = 24 × 4 = 96; suma pozostałych dwóch = 96 − 18 − 22 = 56; każda z nich = 56 ÷ 2 = 28.',
        { mode: 'fill', trap: 'Wyznaczanie dwóch równych niewiadomych ze średniej' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 比賽「去掉 1 個最高分和 1 個最低分」反推餘下平均
      var scores = [94, 88, 86, 84, 72];
      var trimAvg = (88 + 86 + 84) / 3; // 86
      return H.mkQ(3, 'W konkursie recytatorskim 5 jurorów przyznało oceny: 94, 88, 86, 84 i 72 pkt. Zgodnie z regulaminem przed obliczeniem średniej odrzuca się 1 najwyższą i 1 najniższą ocenę. Jaki jest końcowy wynik uczestnika?',
        trimAvg + ' min', ['84.8 pkt', '85 pkt', '87 pkt'],
        'Po odrzuceniu najwyższej (94) i najniższej (72) zostają 3 oceny: (88 + 86 + 84) ÷ 3 = 86 pkt (uwaga: mianownik zmienia się na 3).',
        { mode: 'word', trap: 'Po odrzuceniu skrajnych wartości liczba danych zmniejsza się o 2' });
    },
    function () { // T20 兩組重疊一項（前 3 數平均 + 後 3 數平均 − 5 數總和 ＝ 中間第 3 數！）
      // 5 數：10, 14, 18, 22, 26 -> 全平均 18(總90)；前3平均14(總42)；後3平均22(總66)；42+66-90 = 18!
      var mid = H.pick([16, 18, 20, 24]);
      var tot5 = mid * 5, sumF3 = (mid - 4) * 3, sumL3 = (mid + 4) * 3;
      return H.mkQ(3, 'Średnia 5 liczb wynosi ' + mid + ', przy czym średnia pierwszych 3 liczb wynosi ' + (mid - 4) + ', a średnia ostatnich 3 liczb wynosi ' + (mid + 4) + '. Jaka jest środkowa (3.) liczba?',
        String(mid), [String(mid - 4), String(mid + 4), String(mid * 2)],
        'Zadanie na logiczne myślenie: suma pierwszych 3 liczb (' + sumF3 + ') + suma ostatnich 3 liczb (' + sumL3 + ') policzyła środkową liczbę o jeden raz za dużo! Środkowa liczba = ' + sumF3 + ' + ' + sumL3 + ' − ' + tot5 + ' = ' + mid + '。',
        { mode: 'word', trap: 'Wyznaczanie elementu wspólnego (suma 3 pierw. + suma 3 ost. − suma 5)' });
    }
  ];

  // =========================================================================
  // 16. MATH-P6-16-LINEDESC：折線圖（20 種題型，全附動態 SVG 折線圖！）
  // =========================================================================
  B.P6['MATH-P6-16-LINEDESC'] = [
    function () { // T01 讀出最高值與月份
      var labs = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj'];
      var vals = [20, 35, 30, 50, 40];
      return H.mkQ(1, 'Na podstawie poniższego wykresu liniowego określ, w którym miesiącu sprzedaż była 【najwyższa】 i ile sztuk sprzedano?',
        'Kwiecień, 50 szt.', ['Maj, 40 szt.', 'Luty, 35 szt.', 'Kwiecień, 45 szt.'],
        'Najwyższy punkt wykresu liniowego znajduje się w kwietniu i odpowiada wartości 50 szt. na osi pionowej.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Sprzedaż (szt.)', 60, 10) });
    },
    function () { // T02 讀出最低值
      var labs = ['poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek'];
      var vals = [26, 22, 18, 24, 28];
      return H.mkQ(1, 'Poniższy wykres liniowy przedstawia temperaturę przez pięć dni pewnego tygodnia. Którego dnia temperatura była 【najniższa】?',
        'Środa (18°C)', ['Wtorek (22°C)', 'Czwartek (24°C)', 'Piątek (28°C)'],
        'Najniższy punkt znajduje się w środę i wynosi 18°C.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Temperatura (°C)', 32, 8) });
    },
    function () { // T03 求兩點相差（增幅）
      var labs = ['Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec'];
      var v1 = H.pick([15, 20]), v2 = v1 + H.pick([20, 25, 30]);
      var vals = [v1, v1 + 10, v1 + 5, v2, v2 - 5];
      return H.mkQ(1, 'Na podstawie poniższego wykresu liniowego oblicz, o ile 【więcej】 książek wypożyczono w czerwcu niż w marcu?',
        (v2 - v1) + ' szt.', [v2 + ' szt.', (v2 + v1) + ' szt.', (v2 - v1 - 5) + ' szt.'],
        'Czerwiec: ' + v2 + ' szt. − marzec: ' + v1 + ' szt. = o ' + (v2 - v1) + ' szt.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Wypożyczenia (szt.)', 60, 15) });
    },
    function () { // T04 找出「升幅最大（最陡峭上升）」的時段
      var labs = ['9:00', '10:00', '11:00', '12:00', '13:00'];
      var vals = [10, 15, 45, 50, 40];
      return H.mkQ(1, 'Na podstawie poniższego wykresu liniowego liczby klientów w centrum handlowym wskaż przedział czasu, w którym ruch 【wzrósł najszybciej】 (odcinek jest najbardziej stromy)?',
        'od 10:00 do 11:00', ['od 9:00 do 10:00', 'od 11:00 do 12:00', 'Od 12:00 do 13:00'],
        'Od 10:00 do 11:00 wartość gwałtownie wzrosła z 15 do 45 (wzrost o 30) — odcinek jest najbardziej stromy!',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Liczba osób (w setkach)', 60, 15) });
    },
    function () { // T05 找出「跌幅最大」的時段
      var labs = ['Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad'];
      var vals = [55, 50, 20, 25, 15];
      return H.mkQ(1, 'Na podstawie poniższego wykresu liniowego sprzedaży lodów: między którymi dwoma sąsiednimi miesiącami sprzedaż „spadła najbardziej”?',
        'Od sierpnia do września', ['Od lipca do sierpnia', 'Od września do października', 'Od października do listopada'],
        'Od sierpnia do września wartość gwałtownie spadła z 50 do 20 (spadek o 30) — to największy spadek.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Sprzedaż (kartony)', 60, 15) });
    },
    function () { // T06 讀出「保持不變（水平線段）」的時段
      var labs = ['Tydzień 1', 'Tydzień 2', 'Tydzień 3', 'Tydzień 4', 'Tydzień 5'];
      var vals = [20, 30, 30, 45, 50];
      return H.mkQ(1, 'Na podstawie poniższego wykresu liniowego wysokości rośliny: w którym okresie jej wysokość „pozostała bez zmian”?',
        'Od 2. do 3. tygodnia', ['Od 1. do 2. tygodnia', 'Od 3. do 4. tygodnia', 'Od 4. do 5. tygodnia'],
        'Poziomy odcinek na wykresie liniowym oznacza brak zmian wartości (w 2. i 3. tygodniu wysokość wynosiła 30 cm).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Wysokość (cm)', 60, 15) });
    },
    function () { // T07 求五個月總和
      var labs = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj'];
      var vals = [10, 20, 15, 25, 30];
      return H.mkQ(1, 'Na podstawie poniższego wykresu liniowego: ile łącznie parasoli sprzedano od stycznia do maja?',
        '100 szt.', ['90 szt.', '110 szt.', '20 szt.'],
        'Suma = 10 + 20 + 15 + 25 + 30 = 100 szt.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Sprzedaż (szt.)', 40, 10) });
    },
    function () { // T08 結合折線圖求 5 個月平均數
      var labs = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj'];
      var vals = [12, 18, 20, 24, 26]; // sum 100, avg 20
      return H.mkQ(1, 'Na podstawie poniższego wykresu liniowego: jaka była średnia miesięczna sprzedaż w ciągu tych 5 miesięcy?',
        '20 szt.', ['100 szt.', '22 szt.', '18 szt.'],
        'Suma: 12 + 18 + 20 + 24 + 26 = 100 szt.; średnia = 100 ÷ 5 = 20 szt.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Sprzedaż (szt.)', 32, 8) });
    },
    function () { // T09 整體趨勢描述（上升 / 下降 / 先升後降）
      var labs = ['2021', '2022', '2023', '2024', '2025'];
      var vals = [15, 25, 35, 42, 55];
      return H.mkQ(1, 'Przyjrzyj się poniższemu wykresowi liniowemu wypożyczeń e-booków. Jaki jest ogólny trend w latach 2021–2025?',
        'Stały wzrost', ['Stały spadek', 'Najpierw wzrost, potem spadek', 'Bez zmian'],
        'Wartości rosną z roku na rok (15→25→35→42→55), co pokazuje wyraźny stały trend wzrostowy.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Wypożyczenia (w tys.)', 60, 15) });
    },
    function () { // T10 折線圖的中間值估計（線性內插！）
      var labs = ['8:00', '10:00', '12:00', '14:00'];
      var vals = [20, 30, 34, 28];
      return H.mkQ(1, 'Na podstawie poniższego wykresu liniowego temperatury: oszacuj, ile wynosiła temperatura o godzinie 9:00 (dokładnie w połowie między 8:00 a 10:00), w °C?',
        '25°C', ['20°C', '30°C', '22°C'],
        'O 8:00 było 20°C, a o 10:00 było 30°C, więc dokładnie w połowie odcinka (o 9:00) temperatura wynosi około (20 + 30) ÷ 2 = 25°C.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Temperatura (°C)', 40, 10) });
    },
    function () { // T11 最高與最低相差（極差）
      var labs = ['Pn', 'Wt', 'Śr', 'Cz', 'Pt'];
      var vals = [18, 42, 30, 54, 36];
      return H.mkQ(1, 'Na podstawie poniższego wykresu liniowego: jaka jest różnica między najwyższą a najniższą wartością w ciągu tych pięciu dni?',
        '36', ['54', '18', '24'],
        'Najwyższa 54 − najniższa 18 = różnica 36.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Liczba osób', 60, 15) });
    },
    function () { // T12 判斷折線圖的適用用途
      return H.mkQ(1, 'Do przedstawiania jakiego rodzaju danych statystycznych najlepiej nadaje się wykres liniowy?',
        'Trendów zmian danych w czasie',
        ['Procentowego udziału poszczególnych części w całości', 'Porównania ulubionych owoców w różnych klasach', 'Porównania liczby dziewcząt i chłopców w szkole'],
        'Główną zaletą wykresu liniowego jest wyraźne pokazanie wzrostów, spadków oraz tempa zmian (nachylenia) w kolejnych chwilach czasu.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 結合百分率計算（某月比上月增加了百分之幾！）
      var labs = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień'];
      var vals = [40, 50, 45, 60];
      return H.mkQ(2, 'Na podstawie poniższego wykresu liniowego: o ile procent wzrosła sprzedaż w lutym w porównaniu ze styczniem?',
        '25%', ['10%', '20%', '125%'],
        'Procent wzrostu = (50 − 40) ÷ 40 × 100% = 25% (nie wpisuj błędnie 10% za różnicę 10 szt. i nie bierz 50 jako mianownika!).',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Sprzedaż (szt.)', 60, 15), trap: 'Wykres liniowy + obliczanie procentu wzrostu (wartość początkowa w mianowniku)' });
    },
    function () { // T14 縱軸單位是「（千人）」忘記乘 1000！（香港考卷最陰險陷阱！）
      var labs = ['Marzec', 'Kwiecień', 'Maj', 'Czerwiec'];
      var vals = [12, 18, 25, 20];
      return H.mkQ(2, 'Przyjrzyj się poniższemu wykresowi liniowemu liczby zwiedzających wystawę (uwaga: jednostka na osi pionowej to „tys. osób”). Ile osób odwiedziło wystawę w maju?',
        '25000 osób', ['25 osób', '2500 osób', '250 osób'],
        'Opis osi pionowej to „(tys. osób)”, więc odczyt 25 oznacza 25 × 1000 = 25000 osób! Przeoczenie jednostki w nawiasie prowadzi do błędu.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Liczba osób (tys. osób)', 30, 10), trap: 'Pułapka mnożnika jednostki na osi pionowej „(tys. osób)”' });
    },
    function () { // T15 問「由 3 月至 6 月淨上升」vs「最高點」混淆
      var labs = ['Marzec', 'Kwiecień', 'Maj', 'Czerwiec'];
      var vals = [20, 45, 50, 35];
      return H.mkQ(2, 'Na podstawie poniższego wykresu liniowego: o ile sztuk netto wzrosła sprzedaż w czerwcu w porównaniu z marcem?',
        '15 szt.', ['30 szt.', '35 szt.', '50 szt.'],
        'Zadanie porównuje tylko czerwiec (35) z marcem (20): 35 − 20 = 15 szt. (szczytowa wartość 50 w maju jest tylko zmyłką).',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Sprzedaż (szt.)', 60, 15), trap: 'Pominięcie wartości pośrednich i porównanie tylko wskazanych miesięcy' });
    },
    function () { // T16 估計折線圖「某兩個數值之間首次超過 X 的時間」
      var labs = ['10:00', '11:00', '12:00', '13:00'];
      var vals = [20, 30, 50, 40];
      return H.mkQ(2, 'Na podstawie poniższego wykresu liniowego: temperatura wody rośnie jednostajnie z 30°C o 11:00 do 50°C o 12:00. O której godzinie osiągnie około 40°C?',
        '11:30', ['11:15', '11:45', '12:30'],
        '40°C leży dokładnie w połowie między 30°C a 50°C, więc odpowiada dokładnie połowie między 11:00 a 12:00 = 11:30.',
        { mode: 'mc', svg: H.SVG.lineGraph(labs, vals, 'Temperatura wody (°C)', 60, 15), trap: 'Odczytywanie czasu na osi poziomej na podstawie wartości pośredniej z osi pionowej' });
    },
    function () { // T17 橫軸不是連續時間卻畫折線圖（辨錯題！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Sprzedaż czterech owoców („Jabłka, Pomarańcze, Banany, Arbuzy”) przedstawiono na wykresie liniowym. Nauczyciel powiedział, że to niewłaściwe. Dlaczego?',
        'Różne owoce to odrębne kategorie, a nie ciągłe zmiany w czasie — należy użyć wykresu słupkowego',
        ['Sprzedaży owoców nie można wyrazić liczbami', 'Na wykresie liniowym można narysować tylko 3 pozycje', 'Do pokazania sprzedaży trzeba koniecznie użyć wykresu kołowego'],
        'Wykres liniowy nadaje się tylko do danych uporządkowanych w czasie (np. lata, miesiące, godziny); do porównywania odrębnych kategorii służy wykres słupkowy.',
        { mode: 'mc', trap: 'Do danych kategorycznych nie należy używać wykresu liniowego' });
    },
    function () { // T18 折線圖求「佔五個月總銷量的百分之幾」
      var labs = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj'];
      var vals = [15, 25, 20, 10, 30]; // sum 100
      return H.mkQ(2, 'Na podstawie poniższego wykresu liniowego: jaki procent „łącznej sprzedaży” z tych pięciu miesięcy stanowi sprzedaż w lutym?',
        '25%', ['20%', '30%', '15%'],
        'Łączna sprzedaż z pięciu miesięcy = 15 + 25 + 20 + 10 + 30 = 100 szt.; luty stanowi 25 ÷ 100 × 100% = 25%.',
        { mode: 'fill', svg: H.SVG.lineGraph(labs, vals, 'Sprzedaż (szt.)', 40, 10), trap: 'Wykres liniowy — obliczanie procentowego udziału w sumie' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 折線圖＋預測下一月（依穩定升幅推算）
      var labs = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień'];
      var vals = [16, 24, 32, 40];
      return H.mkQ(3, 'Poniższy wykres liniowy pokazuje sprzedaż toreb wielokrotnego użytku w sklepie przez pierwsze 4 miesiące. Jeśli sprzedaż będzie dalej rosła w tym samym miesięcznym tempie, ile toreb sprzeda się w czerwcu?',
        '56 szt.', ['48 szt.', '50 szt.', '64 szt.'],
        'Co miesiąc przybywa po 8 szt.! Uwaga, pytanie dotyczy „czerwca” (a nie maja, gdzie jest 48 szt.): maj 48 szt. → czerwiec 48 + 8 = 56 szt.!',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Sprzedaż (szt.)', 48, 12), trap: 'Przewidywanie z przeskokiem miesiąca (pytanie o czerwiec, nie o maj)' });
    },
    function () { // T20 折線圖＋已知全年/六個月平均反推缺漏月份
      var labs = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień'];
      var vals = [30, 40, 35, 45]; // 4月總150；若5個月平均38 -> 總190 -> 5月 = 40
      return H.mkQ(3, 'Poniższy wykres liniowy pokazuje kwoty oszczędności od stycznia do kwietnia (w zł). Jeśli „średnie oszczędności z pięciu miesięcy” (od stycznia do maja) wynoszą 38 zł, ile trzeba zaoszczędzić w maju?',
        '40 zł', ['38 zł', '45 zł', '35 zł'],
        'Łączne oszczędności z 5 miesięcy = 38 × 5 = 190 zł; pierwsze 4 miesiące razem: 30 + 40 + 35 + 45 = 150 zł; maj = 190 − 150 = 40 zł.',
        { mode: 'word', svg: H.SVG.lineGraph(labs, vals, 'Oszczędności (zł)', 50, 10), trap: 'Wykres liniowy i średnia arytmetyczna — obliczanie brakującej wartości' });
    }
  ];

  // =========================================================================
  // 17. MATH-P6-17-PIECHART：圓形圖（20 種題型，附精確動態 SVG 圓形圖！）
  // =========================================================================
  B.P6['MATH-P6-17-PIECHART'] = [
    function () { // T01 圓形圖求缺少的百分率（100% − 其餘，附圖）
      var a = 35, b = 25, c = 15, x = 100 - a - b - c; // 25%
      return H.mkQ(1, 'Poniższy wykres kołowy pokazuje ulubione sporty uczniów klasy 6. Jaki procent całego rocznika stanowią uczniowie, którzy najbardziej lubią „Badmintona”?',
        x + '%', ['20%', '30%', '75%'],
        'Cały wykres kołowy to 100%: badminton = 100% − 35% − 25% − 15% = 25%.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'piłka nożna', val: a, txt: a + '%' }, { name: 'piłka do koszykówki', val: b, txt: b + '%' }, { name: 'Pływanie', val: c, txt: c + '%' }, { name: 'Badminton', val: x, txt: '?%' }]) });
    },
    function () { // T02 已知總人數求某扇形人數（附圖）
      var tot = H.pick([200, 300, 400]);
      var p1 = 40, p2 = 25, p3 = 20, p4 = 15;
      var ans = (tot * p2) / 100;
      return H.mkQ(1, 'Poniższy wykres kołowy przedstawia sposób dojazdu do szkoły ' + tot + ' uczniów. Ilu uczniów dojeżdża „Autobusem”?',
        ans + ' os.', [(tot * p1 / 100) + ' os.', p2 + ' os.', (ans + 20) + ' os.'],
        'Autobus stanowi 25%: ' + tot + ' × 25% = ' + ans + ' uczniów.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Pieszo', val: p1, txt: '40%' }, { name: 'autobus', val: p2, txt: '25%' }, { name: 'Metro', val: p3, txt: '20%' }, { name: 'Autobus szkolny', val: p4, txt: '15%' }]) });
    },
    function () { // T03 百分率化圓心角度數（360° × pct%）
      var pct = H.pick([10, 15, 20, 25, 30, 35, 40]);
      var deg = Math.round(360 * pct / 100);
      return H.mkQ(1, 'Na wykresie kołowym wycinek stanowiący ' + pct + '% całości — ile stopni ma jego kąt środkowy?',
        deg + '°', [(180 * pct / 100) + '°', pct + '°', (360 - deg) + '°'],
        'Kąt środkowy = 360° × ' + pct + '% = ' + deg + '°。', { mode: 'fill' });
    },
    function () { // T04 圓心角度數化百分率（deg ÷ 360° × 100%）
      var pair = H.pick([[36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]]);
      return H.mkQ(1, 'Na wykresie kołowym kąt środkowy wycinka dla pewnej pozycji wynosi ' + pair[0] + ' °. Jaki procent całości stanowi ta pozycja?',
        pair[1] + '%', [pair[0] + '%', (100 - pair[1]) + '%', (pair[1] * 2) + '%'],
        pair[0] + '° ÷ 360° × 100% = ' + pair[1] + '%。', { mode: 'fill' });
    },
    function () { // T05 圓心角形式圓形圖求未知角（360° − 其餘，附圖）
      var a = 120, b = 90, c = 60, x = 360 - a - b - c; // 90°
      return H.mkQ(1, 'Poniższy wykres kołowy pokazuje rozkład księgozbioru biblioteki za pomocą kątów środkowych. Ile stopni ma kąt środkowy wycinka „Komiksy”?',
        x + '°', ['60°', '120°', '100°'],
        'Suma kątów środkowych wynosi 360°: 360° − 120° − 90° − 60° = 90°.',
        { mode: 'fill', svg: H.SVG.pieChart([{ name: 'Opowiadania', val: a, txt: '120°' }, { name: 'Popularnonaukowe', val: b, txt: '90°' }, { name: 'Historia', val: c, txt: '60°' }, { name: 'Komiksy', val: x, txt: '?°' }]) });
    },
    function () { // T06 已知某扇形為直角（90° = 25% = 1/4）求數量
      var tot = H.pick([80, 120, 160, 240, 320]);
      var ans = tot / 4;
      return H.mkQ(1, 'Na wykresie kołowym przedstawiającym zajęcia pozalekcyjne ' + tot + ' uczniów wycinek „Kółko plastyczne” ma kąt prosty (90°). Ilu uczniów chodzi na kółko plastyczne?',
        ans + ' os.', [(tot / 2) + ' os.', '90 osób', (ans + 10) + ' os.'],
        '90° ÷ 360° = 1/4 (25%), czyli ' + tot + ' × 1/4 = ' + ans + ' uczniów.', { mode: 'fill' });
    },
    function () { // T07 兩項目相差人數（附圖）
      var tot = H.pick([200, 400]);
      var diff = (tot * (45 - 20)) / 100;
      return H.mkQ(1, 'Poniższy wykres kołowy przedstawia napoje wybrane przez ' + tot + ' klientów. O ile więcej osób wybrało „Herbatę z mlekiem” niż „Kawę”?',
        diff + ' os.', ['25 osób', (tot * 0.45) + ' os.', (tot * 0.65) + ' os.'],
        'Różnica wynosi 45% − 20% = 25%, czyli różnica w liczbie osób = ' + tot + ' × 25% = ' + diff + ' uczniów.',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Herbata z mlekiem', val: 45, txt: '45%' }, { name: 'Herbata z cytryną', val: 25, txt: '25%' }, { name: 'Kawa', val: 20, txt: '20%' }, { name: 'Inne', val: 10, txt: '10%' }]) });
    },
    function () { // T08 分數型圓形圖（1/2, 1/4, 1/8...，約至最簡）
      return H.mkQ(1, 'Wykres kołowy podzielono na trzy części: A stanowi 1/2, B stanowi 1/3, a C stanowi pozostałą część. Jaką część całego wykresu stanowi C? (Podaj w postaci ułamka nieskracalnego)',
        '1/6', ['1/5', '2/5', '1/4'],
        '1 − 1/2 − 1/3 = 6/6 − 3/6 − 2/6 = 1/6。', { mode: 'fill' });
    },
    function () { // T09 已知圓心角與總數求該項數量（例如 72° / 360° = 1/5）
      var deg = H.pick([72, 108, 144]);
      var tot = H.pick([100, 150, 200]);
      var ans = (tot * deg) / 360;
      return H.mkQ(1, 'Na wykresie kołowym dla łącznie ' + tot + ' ankiet wycinek „Bardzo zadowolony” ma kąt środkowy ' + deg + ' °. Ile ankiet wskazało „Bardzo zadowolony”?',
        ans + ' ankiet', [deg + ' ankiet', (tot - ans) + ' ankiet', (ans * 2) + ' ankiet'],
        tot + ' × (' + deg + '° ÷ 360°) = ' + ans + ' ankiet.', { mode: 'fill' });
    },
    function () { // T10 已知各類別真實數量求某類圓心角（繪製圓形圖前置步驟）
      var a = 15, b = 25, c = 20; // tot = 60 -> a: 90°, b: 150°, c: 120°
      return H.mkQ(1, 'Rysujemy wykres kołowy dla 60 doniczek kwiatów: 15 róż, 25 tulipanów i 20 chryzantem. Ile stopni powinien mieć kąt środkowy wycinka „Tulipany”?',
        '150°', ['90°', '120°', '25°'],
        '(25 ÷ 60) × 360° = 150°。', { mode: 'fill' });
    },
    function () { // T11 兩項合共佔幾分之幾
      return H.mkQ(1, 'Na wykresie kołowym książki z opowiadaniami stanowią 35%, a komiksy 25%. Jaką część całego księgozbioru stanowią te dwa rodzaje książek łącznie? (Podaj w postaci ułamka nieskracalnego)',
        '3/5', ['60/100', '2/5', '3/4'],
        '35% + 25% = 60% = 60/100 = 3/5。', { mode: 'fill' });
    },
    function () { // T12 圓形圖最適用用途
      return H.mkQ(1, 'Co jest głównym zadaniem wykresu kołowego?',
        'Pokazanie udziału poszczególnych części w całości (w procentach lub ułamkach)',
        ['Trendu zmian codziennej temperatury', 'Dokładnego wypisania wzrostu każdej osoby', 'Porównania łącznej liczby uczniów w dwóch różnych szkołach'],
        'Wykres kołowy przedstawia całość (100%) jako pełne koło, dzięki czemu można od razu zobaczyć udział procentowy poszczególnych kategorii.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 已知某扇形實際人數，反推全級【總人數】！（附圖）
      var p = 25, part = H.pick([45, 60, 75]);
      var tot = (part * 100) / p;
      return H.mkQ(2, 'Na podstawie poniższego wykresu kołowego wiadomo, że „metrem” dojeżdża do szkoły ' + part + ' uczniów. Ilu uczniów jest łącznie w całym roczniku?',
        tot + ' os.', [(part * 3) + ' os.', H.fmt(part * 0.25) + ' os.', (tot + part) + ' os.'],
        'Obliczamy łączną liczbę uczniów: metro stanowi 25%, co odpowiada ' + part + ' osobom, więc łączna liczba uczniów = ' + part + ' ÷ 25% = ' + tot + ' osób!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'Pieszo', val: 40, txt: '40%' }, { name: 'Metro', val: 25, txt: '25%' }, { name: 'autobus', val: 20, txt: '20%' }, { name: 'Autobus szkolny', val: 15, txt: '15%' }]), trap: 'Obliczanie całości na podstawie jednego wycinka koła' });
    },
    function () { // T14 已知「A 比 B 多 X 人」，反推總人數！（名校必考！）
      var diff = H.pick([20, 30, 40]); // 45% - 25% = 20% -> tot = diff / 0.2
      var tot = diff * 5;
      return H.mkQ(2, 'Na poniższym wykresie kołowym uczniów wybierających „książki fabularne” (45%) jest o ' + diff + ' osób więcej niż wybierających „książki popularnonaukowe” (25%). Ilu uczniów wzięło udział w ankiecie?',
        tot + ' os.', [(diff * 4) + ' os.', (diff * 2) + ' os.', (tot / 2) + ' os.'],
        'Różnica procentowa = 45% − 25% = 20%, co odpowiada ' + diff + ' osobom; łączna liczba osób = ' + diff + ' ÷ 20% = ' + tot + ' osób!',
        { mode: 'word', svg: H.SVG.pieChart([{ name: 'książka z bajkami', val: 45, txt: '45%' }, { name: 'Książki popularnonaukowe', val: 25, txt: '25%' }, { name: 'Komiksy', val: 20, txt: '20%' }, { name: 'Inne', val: 10, txt: '10%' }]), trap: 'Obliczanie całości na podstawie różnicy między dwoma wycinkami' });
    },
    function () { // T15 陷阱：兩個不同總數的圓形圖「不可直接用百分率比真實人數」！
      return H.mkQ(2, 'Wykres kołowy szkoły A pokazuje, że dziewczęta stanowią 60%, a wykres szkoły B – że dziewczęta stanowią 50%. ' + H.pick(H.NAMES) + ' twierdzi, że „w szkole A jest na pewno więcej dziewcząt niż w szkole B”. Czy ma rację?',
        'Nieprawda, ponieważ nie znamy łącznej liczby uczniów w szkole A ani w szkole B',
        ['Prawda, ponieważ 60% jest większe niż 50%', 'Prawda, ponieważ oba wykresy kołowe mają takie samo pole', 'Nieprawda, w szkole B jest na pewno więcej dziewcząt'],
        'Kluczowa pułapka! Jeśli w szkole A uczy się 100 osób (60 dziewcząt), a w szkole B – 500 osób (250 dziewcząt), to w szkole B jest więcej dziewcząt! Bez znajomości całości nie można porównywać rzeczywistych liczb.',
        { mode: 'mc', trap: 'Bez znajomości całości nie można porównywać liczb bezwzględnych na podstawie procentów' });
    },
    function () { // T16 半圓（50% = 180°）內含兩項，隱藏條件 50%！
      var p = H.pick([18, 22, 28, 32]), other = 50 - p;
      return H.mkQ(2, 'Wykres kołowy jest podzielony średnicą na dwie równe połowy: górną i dolną. Cała górna połowa to „Jedzenie” (50%), a dolna dzieli się na „Transport (' + p + '%)” i „Oszczędności”. Jaki procent całości stanowią „Oszczędności”?',
        other + '%', [(100 - p) + '%', (p + 50) + '%', (other + 10) + '%'],
        'Średnica dzieli koło na pół, więc dolna połowa stanowi 50%. Zatem Oszczędności = 50% − ' + p + '% = ' + other + '%。',
        { mode: 'fill', trap: 'Podział średnicą ukrywa warunek 50%' });
    },
    function () { // T17 混用「分數＋百分率＋圓心角」三種標示求最後一塊！
      // 1/4 (25%) + 35% + 72° (20%) = 80% -> 餘下 20%
      return H.mkQ(2, 'Wykres kołowy ma cztery części: A stanowi 1/4, B stanowi 35%, kąt środkowy C wynosi 72°, a D stanowi pozostałą część. Jaki procent całości stanowi D?',
        '20%', ['25%', '18%', '30%'],
        'Zamieniamy wszystko na procenty: A: 1/4 = 25%, C: 72° ÷ 360° = 20%; D = 100% − 25% − 35% − 20% = 20%!',
        { mode: 'mc', trap: 'Przeliczanie ułamków, procentów i kątów środkowych' });
    },
    function () { // T18 已知某項人數求「另一項」人數（不問總數直接跨項求！）
      var pA = 20, pB = 35, cntA = H.pick([24, 36, 48]);
      var cntB = (cntA / pA) * pB;
      return H.mkQ(2, 'Na wykresie kołowym „Pływanie” stanowi 20%, a „Gry zespołowe” – 35%. Wiadomo, że „Pływanie” wybrało ' + cntA + ' osób. Ile osób wybrało „Gry zespołowe”?',
        cntB + ' os.', [(cntA * 5) + ' os.', (cntA + 15) + ' os.', (cntB + 10) + ' os.'],
        'Najpierw obliczamy całość: ' + cntA + ' ÷ 20% = ' + (cntA * 5) + ' osób; następnie „Gry zespołowe”: ' + (cntA * 5) + ' × 35% = ' + cntB + ' uczniów.',
        { mode: 'word', trap: 'Obliczanie liczebności wycinka B na podstawie wycinka A' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 圓形圖「支出分配」＋ 已知月薪求儲蓄金額及圓心角
      var salary = H.pick([20000, 24000, 30000]);
      var rent = 40, food = 30, misc = 15, save = 15;
      var saveAmt = (salary * save) / 100;
      return H.mkQ(3, 'Miesięczna pensja taty wynosi ' + salary + ' zł. Na wykresie kołowym wydatków: czynsz stanowi 40%, wyżywienie – 30%, inne wydatki – 15%, a reszta to oszczędności. Ile złotych tata oszczędza co miesiąc? Ile stopni ma kąt środkowy wycinka oszczędności?',
        saveAmt + ' zł, 54°', [(saveAmt * 2) + ' zł, 108°', saveAmt + ' zł, 15°', (salary * 0.25) + ' zł, 90°'],
        'Oszczędności stanowią 100% − 40% − 30% − 15% = 15%; kwota oszczędności = ' + salary + ' × 15% = ' + saveAmt + ' zł; kąt środkowy = 360° × 15% = 54°.',
        { mode: 'word', trap: 'Podwójne pytanie o kwotę i kąt środkowy' });
    },
    function () { // T20 兩校圓形圖各自給總人數，比較真實人數差距！
      var aTot = 400, aPct = 35; // 140
      var bTot = 500, bPct = 30; // 150 -> 乙校反多 10 人！
      return H.mkQ(3, 'W szkole A jest 400 uczniów, a wykres kołowy pokazuje, że uczniowie noszący okulary stanowią 35%. W szkole B jest 500 uczniów, a noszący okulary stanowią 30%. W której szkole więcej uczniów nosi okulary i o ilu więcej?',
        'W szkole B, o 10 osób więcej', ['W szkole A, o 5 osób więcej', 'W szkole A, o 20 osób więcej', 'W obu szkołach tyle samo'],
        'Szkoła A: 400 × 35% = 140 osób; Szkoła B: 500 × 30% = 150 osób. Choć w szkole B procent jest niższy, ogólna liczba uczniów jest większa, więc w rzeczywistości jest o 10 osób więcej!',
        { mode: 'word', trap: 'Porównywanie rzeczywistych liczb z dwóch wykresów kołowych o różnych całościach' });
    }
  ];

  // =========================================================================
  // 18. MATH-P6-18-STATMIS：統計圖的選用與誤導性統計圖辨析（20 種題型）
  // =========================================================================
  B.P6['MATH-P6-18-STATMIS'] = [
    function () { // T01 縱軸不從 0 開始造成的視覺誇大（附誤導性動態 SVG 圖！）
      return H.mkQ(1, 'Spójrz na poniższy wykres słupkowy sprzedaży. Słupek marki A wydaje się znacznie wyższy od słupka marki B. Co na tym wykresie wprowadza w błąd?',
        'Oś pionowa nie zaczyna się od 0 (zaczyna się od 90), co wyolbrzymia różnicę między nimi',
        ['Nie podano etykiet liczbowych', 'Kolory słupków są zbyt jaskrawe', 'Za mało kategorii na osi poziomej'],
        'Oś pionowa zaczyna się od 90, przez co 98 i 92 (różnica wynosi w rzeczywistości tylko 6) wizualnie wyglądają na różniące się aż 4-krotnie!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Marka A', 'Marka B', 'Marka C'], [98, 92, 95], 90, 100, 'Zadowolenie') });
    },
    function () { // T02 選用統計圖：比較 5 個班級籌款總額 → 棒形圖
      return H.mkQ(1, 'Szkoła chce porównać łączną kwotę zbiórki charytatywnej w pięciu klasach: od 6A do 6E. Jaki rodzaj wykresu będzie najbardziej odpowiedni?',
        'Wykres słupkowy', ['Wykres liniowy', 'Wykres kołowy', 'Piktogram (nie pokazuje dokładnych kwot)'],
        'Wykres słupkowy najlepiej nadaje się do przejrzystego porównywania konkretnych wartości różnych niezależnych kategorii.', { mode: 'mc' });
    },
    function () { // T03 選用統計圖：顯示香港 1 至 12 月平均氣溫變化 → 折線圖
      return H.mkQ(1, 'Obserwatorium chce przedstawić trend zmian średniej temperatury w Hongkongu od stycznia do grudnia. Jaki rodzaj wykresu będzie najbardziej odpowiedni?',
        'Wykres liniowy', ['Wykres kołowy', 'Złożony wykres słupkowy', 'Piktogram'],
        'Do pokazywania trendów wzrostowych i spadkowych w czasie najlepszym wyborem jest wykres liniowy.', { mode: 'mc' });
    },
    function () { // T04 選用統計圖：展示家庭每月開支各項目所佔百分比 → 圓形圖
      return H.mkQ(1, 'Tata chce od razu zobaczyć, jaki procent miesięcznego dochodu stanowią osobno czynsz, wyżywienie, transport i oszczędności. Jaki rodzaj wykresu będzie najbardziej odpowiedni?',
        'Wykres kołowy', ['Wykres liniowy', 'Piktogram', 'Histogram'],
        'Wykres kołowy służy do przedstawiania udziału poszczególnych części w całości stanowiącej 100%.', { mode: 'mc' });
    },
    function () { // T05 選用統計圖：同時比較五個年級「男生與女生」的人數 → 複合棒形圖
      return H.mkQ(1, 'Szkoła chce na jednym wykresie porównać liczbę „chłopców” i „dziewcząt” z klas 1–6 uczestniczących w zajęciach pozalekcyjnych. Co będzie najlepsze?',
        'Złożony wykres słupkowy', ['Pojedynczy wykres liniowy', 'Wykres kołowy', 'Pojedynczy piktogram'],
        'Złożony wykres słupkowy pozwala pokazać obok siebie dane dla chłopców i dziewcząt w każdej klasie, co ułatwia porównanie.', { mode: 'mc' });
    },
    function () { // T06 讀出誤導圖中的「真實差距」（不被視覺欺騙，附圖）
      var v1 = H.pick([108, 110]), v2 = H.pick([102, 104]);
      return H.mkQ(1, 'Spójrz na poniższy wykres słupkowy, którego oś pionowa zaczyna się od 100. O ile sztuk w rzeczywistości różni się sprzedaż w sklepie A i w sklepie B?',
        (v1 - v2) + ' szt.', [v1 + ' szt.', ((v1 - v2) * 3) + ' szt.', '100 szt.'],
        'Nie daj się zmylić różnicą wysokości słupków! Odczytaj bezpośrednio rzeczywiste wartości: ' + v1 + ' − ' + v2 + ' = ' + (v1 - v2) + ' szt.',
        { mode: 'fill', svg: H.SVG.misleadingBar(['Oddział A', 'Oddział B', 'Sklep C'], [v1, v2, v2 + 2], 100, 112, 'Sprzedaż (szt.)') });
    },
    function () { // T07 象形圖圖案大小不一造成的誤導
      return H.mkQ(1, 'Na piktogramie w pewnej reklamie symbol samochodu oznaczający „sprzedaż naszej firmy” narysowano dwukrotnie większy niż symbol „konkurencji”, a obok napisano tylko „każdy samochód oznacza 100 aut”. Jaki problem ma taki rysunek?',
        'Nierówna wielkość symboli wizualnie powiększa pole i wyolbrzymia sprzedaż tej firmy',
        ['Oznaczenie 100 aut jednym samochodem to za dużo', 'Powinno się ułożyć symbole poziomo', 'Rysunek samochodu jest zbyt skomplikowany'],
        'Na piktogramie wszystkie symbole muszą mieć dokładnie taki sam rozmiar, w przeciwnym razie wprowadzają odbiorcę w błąd, sugerując większą liczbę.', { mode: 'mc' });
    },
    function () { // T08 3D 立體圓形圖的透視誤導
      return H.mkQ(1, 'W reklamie nachylono wykres kołowy, tworząc efekt trójwymiarowy (3D), i umieszczono wycinek własnego produktu z przodu. Jakie złudzenie optyczne to powoduje?',
        'Przedni wycinek wydaje się wizualnie większy, przez co jego udział wygląda na większy niż w rzeczywistości',
        ['Powoduje, że suma procentów przekracza 100%', 'Uniemożliwia zmierzenie kąta środkowego', 'Nie wprowadza w ogóle w błąd'],
        'Perspektywa 3D sprawia, że wycinek na pierwszym planie wydaje się grubszy i ma większe pole, co w reklamach często wykorzystuje się do zawyżania udziału w rynku.', { mode: 'mc' });
    },
    function () { // T09 橫軸時間間距不均勻（例如：2015, 2020, 2021, 2022 等距排列）
      return H.mkQ(1, 'Na osi poziomej wykresu liniowego w równych odstępach zaznaczono lata: „2015, 2020, 2021, 2022”. Co jest nie tak z takim oznaczeniem?',
        'Odstępy czasu na osi poziomej są nierówne (najpierw 5 lat, potem po 1 roku), co zniekształca nachylenie wykresu',
        ['Jest za mało lat, by narysować wykres liniowy', 'Powinno się ułożyć lata odwrotnie, od 2022 roku', 'Jest całkowicie poprawnie, bez żadnego błędu'],
        'Oś pozioma wykresu liniowego musi mieć równą skalę czasu, inaczej nachylenie nie oddaje prawdziwego tempa zmian.', { mode: 'mc' });
    },
    function () { // T10 缺少圖例／標題／單位的統計圖缺陷
      return H.mkQ(1, 'Na złożonym wykresie słupkowym są dwie serie słupków: niebieskie i czerwone, ale wykres nie ma ani legendy, ani jednostek na osi pionowej. Jaki problem napotka czytelnik?',
        'Nie można rozpoznać, co oznaczają niebieskie i czerwone słupki ani w jakich jednostkach podano dane',
        ['Nie można stwierdzić, który słupek jest wyższy', 'Szerokość słupków jest na pewno błędna', 'Nie można użyć kalkulatora'],
        'Kompletny wykres musi mieć tytuł, etykiety osi (z jednostkami) oraz legendę (w przypadku wykresów złożonych).', { mode: 'mc' });
    },
    function () { // T11 數據非常大（例如萬人級）應設「一格代表大數」棒形圖
      return H.mkQ(1, 'Aby przedstawić roczną liczbę odwiedzających w pięciu głównych atrakcjach turystycznych Hongkongu (od 120 tys. do 480 tys.), najlepiej zastosować:',
        'Wykres słupkowy, gdzie jedna kratka oznacza 50 tys. lub 100 tys.', ['Piktogram, gdzie jeden symbol oznacza 1 osobę', 'Wykres słupkowy, gdzie jedna kratka oznacza 10 osób', 'Wykres kołowy bez żadnych oznaczeń'],
        'Przy dużych liczbach należy użyć wykresu słupkowego z odpowiednią skalą (np. jedna kratka = 50 tys. osób).', { mode: 'mc' });
    },
    function () { // T12 縱軸刻度不均（0, 10, 20, 50, 100）
      return H.mkQ(1, 'Na osi pionowej wykresu słupkowego w równych odstępach od dołu do góry zapisano: „0, 10, 20, 50, 100”. Jaki błąd jest na tym wykresie?',
        'Kolejne podziałki na osi pionowej oznaczają różne wartości (nierówna skala)',
        ['Oś pionowa nie powinna zaczynać się od 0', 'Największa wartość nie powinna przekraczać 50', 'Na osi poziomej nie napisano 0'],
        'Każdy równy odcinek na osi pionowej musi oznaczać tę samą wartość (np. każda kratka to 20), w przeciwnym razie proporcje wysokości słupków są zniekształcone.', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 計算「視覺倍數」vs「真實倍數」拆穿誇大廣告！（附圖）
      return H.mkQ(2, 'Spójrz na poniższy wykres słupkowy z osią pionową zaczynającą się od 80: słupek marki A (96 pkt) jest 4 razy wyższy niż słupek marki B (84 pkt). O ile procent w rzeczywistości marka A przewyższa markę B? (Zaokrąglij do całości)',
        'Około 14% (w rzeczywistości tylko o 12 pkt więcej)', ['300% (4 razy więcej)', '400%', '12%'],
        'Pułapka wizualna! Słupki mają wysokość 16 jednostek i 4 jednostki (wygląda to na 4 razy więcej), ale rzeczywiste wartości to 96 i 84: przewaga wynosi (96 − 84) ÷ 84 × 100% ≈ 14.3%!',
        { mode: 'mc', svg: H.SVG.misleadingBar(['Marka A', 'Marka B', 'Marka C'], [96, 84, 88], 80, 100, 'Ocena (pkt)'), trap: 'Obcięta oś pionowa: pozorna krotność a rzeczywisty wzrost' });
    },
    function () { // T14 寬度變 2 倍、高度也變 2 倍的平面圖示 → 面積變 4 倍！（誇大陷阱）
      return H.mkQ(2, 'Zysk firmy w tym roku jest 2 razy większy niż w zeszłym. Na plakacie narysowano kwadratowy worek z pieniędzmi o boku 2 razy dłuższym niż zeszłoroczny. Ile razy większe pole ma ten rysunek, wyolbrzymiając wzrost?',
        '4 razy', ['2 razy', '3 razy', '8 razy'],
        'Zwiększenie boku 2 razy powiększa pole figury 2 × 2 = 4 razy! Powiększanie całego symbolu zamiast dodania kolejnych symboli mocno wyolbrzymia wzrost.',
        { mode: 'mc', trap: 'Podwojenie długości i szerokości powiększa pole 4 razy' });
    },
    function () { // T15 兩幅折線圖「縱軸比例尺不同」並列比較（高頻名校陷阱！）
      return H.mkQ(2, 'Gazeta zamieściła obok siebie wykresy liniowe sprzedaży sklepów A i B: na wykresie A jedna kratka na osi pionowej oznacza 10 sztuk, a na wykresie B – 100 sztuk. Nachylenie linii na obu wykresach wygląda tak samo. Który sklep rozwija się szybciej?',
        'Sklep B rozwija się znacznie szybciej (jedna kratka to 10 razy więcej niż w sklepie A)',
        ['Oba sklepy rozwijają się w dokładnie takim samym tempie', 'Sklep A rozwija się szybciej', 'Nie można porównać'],
        'Porównując dwa wykresy, zawsze najpierw sprawdź skalę osi pionowej! Przy takim samym nachyleniu rzeczywisty przyrost sklepu B (100 sztuk na kratkę) jest 10 razy większy niż sklepu A (10 sztuk na kratkę)!',
        { mode: 'mc', trap: 'Nie można bezpośrednio porównywać nachylenia wykresów o różnych skalach osi pionowej' });
    },
    function () { // T16 樣本偏頗／人數太少造成的統計誤導
      return H.mkQ(2, 'Reklama nowego napoju głosi: „Aż 80% mieszkańców najbardziej lubi naszą markę!”. Drobny druk ujawnia, że zapytano tylko 5 osób (w tym 4 pracowników tej firmy). Jaki poważny błąd ma to badanie?',
        'Próba jest zbyt mała i stronnicza – nie reprezentuje wszystkich mieszkańców',
        ['4 ÷ 5 nie równa się 80%', 'Nie powinno się przedstawiać wyniku w procentach', 'Wystarczyłoby zapytać 6 osób'],
        'Choć obliczenie 4/5 = 80% jest poprawne, tak mała próba (tylko 5 osób) i pytanie własnych pracowników nie są reprezentatywne – to klasyczne manipulowanie statystyką!',
        { mode: 'mc', trap: 'Zbyt mała i niereprezentatywna próba' });
    },
    function () { // T17 圓形圖百分率總和 ≠ 100%（複選題硬畫圓形圖！）
      return H.mkQ(2, 'Wyniki ankiety wielokrotnego wyboru o zainteresowaniach: czytanie 60%, sport 55%, muzyka 45% (suma 160%). Dlaczego NIE MOŻNA przedstawić tych danych na wykresie kołowym?',
        'Ponieważ przy wielokrotnym wyborze suma przekracza 100%, a na wykresie kołowym suma wszystkich wycinków musi wynosić dokładnie 100%',
        ['Ponieważ nie ma więcej niż 4 kategorii', 'Ponieważ procenty nie mogą być większe niż 50%', 'Ponieważ najpierw należałoby wszystko podzielić przez 2'],
        'Wykres kołowy nadaje się tylko do rozłącznych danych jednokrotnego wyboru o sumie 100%; do danych wielokrotnego wyboru należy użyć wykresu słupkowego!',
        { mode: 'mc', trap: 'Dane wielokrotnego wyboru o sumie powyżej 100% nie nadają się na wykres kołowy' });
    },
    function () { // T18 省略「波浪斷軸符號」與正確修正方法
      return H.mkQ(2, 'Jaki jest najprostszy sposób, aby zmienić mylący wykres słupkowy z osią pionową zaczynającą się od 50 na wykres obiektywny i niewprowadzający w błąd?',
        'Zmienić początek osi pionowej na 0 i zastosować równą skalę',
        ['Pomalować wszystkie słupki na ten sam kolor', 'Zamienić oś poziomą z osią pionową', 'Usunąć słupek o najmniejszej wartości'],
        'Wykres słupkowy musi rzetelnie oddawać proporcje wartości długością słupków; oś pionowa musi zaczynać się od 0, a każda działka na skali musi być równa.',
        { mode: 'mc', trap: 'Sposób naprawienia wykresu wprowadzającego w błąd przez ucięcie osi pionowej' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 實戰綜合：看誤導圖反駁廣告聲稱（附圖）
      return H.mkQ(3, 'Pewna szkoła korepetycji wydrukowała poniższy wykres słupkowy, reklamując: „Po użyciu naszych materiałów wyniki wzrosły aż trzykrotnie!”. Na podstawie rzeczywistych danych na wykresie (wcześniej 82 pkt, obecnie 88 pkt) wskaż przyczynę wprowadzenia w błąd i oblicz, o ile punktów wyniki wzrosły naprawdę?',
        'Oś pionowa zaczyna się od 80, co wizualnie wyolbrzymia wysokość; faktyczny wzrost to tylko 6 pkt (ok. 7.3%)',
        ['Skala osi pionowej jest całkowicie poprawna, wynik faktycznie wzrósł 3-krotnie', 'Faktycznie wzrosło o 24 pkt', 'Odstępy czasu na osi poziomej są błędne, wynik faktycznie spadł o 6 pkt'],
        'Wysokość słupka zmienia się z 2 kratek na 8 kratek, co wygląda na 4-krotny wzrost, ale to sztuczka wizualna wynikająca ze startu od 80; prawdziwy wzrost wynosi tylko 88 − 82 = 6 pkt (6 ÷ 82 ≈ 7.3%).',
        { mode: 'word', svg: H.SVG.misleadingBar(['Przed użyciem', 'Po użyciu', 'Cel'], [82, 88, 90], 80, 92, 'Średnia punktów'), trap: 'Demaskowanie przesady reklamowej prawdziwymi danymi' });
    },
    function () { // T20 同時比較三種情境為每項配對最適合統計圖（全對才給分）
      return H.mkQ(3, 'Dopasuj kolejno najbardziej odpowiedni wykres statystyczny do poniższych trzech badań (punkty tylko za wszystkie poprawne odpowiedzi): (A) Trend rocznej liczby absolwentów naszej szkoły w ciągu ostatnich 10 lat; (B) Udział procentowy tegorocznych absolwentów klasy 6 przechodzących do szkół średnich w poszczególnych dzielnicach; (C) Liczba wypożyczonych książek przez chłopców i dziewczęta w czterech klasach szóstych.',
        '(A) wykres liniowy, (B) wykres kołowy, (C) złożony wykres słupkowy',
        ['(A) wykres słupkowy, (B) wykres liniowy, (C) wykres kołowy', '(A) wykres kołowy, (B) wykres słupkowy, (C) wykres liniowy', '(A) wykres liniowy, (B) złożony wykres słupkowy, (C) wykres kołowy'],
        'Trend czasowy → wykres liniowy; udział procentowy w całości → wykres kołowy; podwójne porównanie chłopców i dziewcząt w różnych grupach → złożony wykres słupkowy.',
        { mode: 'mc', trap: 'Łączne dopasowanie trzech głównych wykresów (punkty tylko za wszystkie poprawne)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG["pl"] = root.LM_MATH_BANKS_BY_LANG["pl"] || {};
  B["P6"] = B["P6"] || {};
  var ADDON = {"MATH-P6-01-DECDIV":[[1,"3.63 ÷ 1.1 = ?","3.3",[],"Pomnóż dzielną i dzielnik przez 10, aby otrzymać 36.3 ÷ 11 = 3.3. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Przesuń przecinek w dzielnej i dzielniku, aby dzielnik był liczbą całkowitą",null],[1,"0.07 ÷ 0.1 ÷ 0.1 = ?","7",[],"Dzielenie przez 0.1 to to samo co mnożenie przez 10; 0.07 × 10 × 10 = 7. | Zasady oceniania: Często mylone z mnożeniem przez 0.1, co daje 0.0007 (0 punktów).","fill","Dzielenie przez 0.1 jest równe mnożeniu przez 10",null],[1,"7.2 ÷ 0.09 × 2 = ?","160",[],"7.2 ÷ 0.09 = 720 ÷ 9 = 80; 80 × 2 = 160. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Podziel przez dzielnik z dwoma miejscami po przecinku (dopisz zero), a potem pomnóż",null],[1,"57 ÷ 0.13 × 5 × 0.13 = ?","285",[],"Najpierw skróć ÷ 0.13 i × 0.13: 57 × 5 = 285. | Zasady oceniania: Bezpośrednie obliczenie 57 ÷ 0.13 daje ułamek nieskończony; użyj skracania dla sprytnego obliczenia!","fill","Zmień kolejność mnożenia i dzielenia wraz ze znakami, aby skrócić 0.13",null],[1,"(2.37 + 2.73) × 7.77 = ? (Podaj wynik w zaokrągleniu do 2 miejsc po przecinku)","39.63",[],"2.37 + 2.73 = 5.1; 5.1 × 7.77 = 39.627 ≈ 39.63. | Zasady oceniania: Wynik musi być zaokrąglony do 2 miejsc po przecinku.","fill","Dodaj w nawiasie, pomnóż i zaokrąglij do 2 miejsc po przecinku",null],[1,"Które z poniższych wyrażeń najlepiej nadaje się do oszacowania wartości '15.97 ÷ 4.28'?","16 ÷ 4",["16 ÷ 5","15 ÷ 5","17 ÷ 4"],"15.97 jest bliskie 16, 4.28 jest bliskie 4, a 16 dzieli się przez 4, więc 16 ÷ 4 to najlepsze oszacowanie. | Zasady oceniania: Pełna liczba punktów za wybranie 16 ÷ 4.","mc","Szacowanie dzielenia ułamków dziesiętnych",null],[1,"Które z poniższych wyrażeń ma wartość równą 0.78?","78 ÷ 100",["78 ÷ 0.1","78 ÷ 0.01","78 ÷ 10"],"78 ÷ 100 = 0.78; dzielenie przez 0.1 lub 0.01 powiększa liczbę do 780 lub 7800. | Zasady oceniania: Pełna liczba punktów za wybranie 78 ÷ 100.","mc","Dzielenie przez 100 przesuwa przecinek o 2 miejsca w lewo",null],[1,"Herbaciarnia sprzedaje 1.8 kg liści herbaty za $50.4. Jaka jest średnia cena liści herbaty za kg?","$28",[],"Średnia cena za kg: 50.4 ÷ 1.8 = 504 ÷ 18 = 28 (dolarów)\nOdpowiedź: Średnia cena liści herbaty wynosi $28 za kg. | Zasady oceniania: Wymagany pełny zapis poziomy obliczeń, jednostka oraz zdanie końcowe.","word","Dzielenie dziesiętne w celu obliczenia ceny jednostkowej",null],[1,"Wstążkę o długości 4.14 m pocięto na kawałki po 0.23 m każdy. Można wyciąć co najwyżej ______ kawałków.","18",[],"4.14 ÷ 0.23 = 414 ÷ 23 = 18 kawałków. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Dzielenie dziesiętne z zaokrągleniem w dół (liczba kawałków wstążki)",null],[1,"Pierwotna cena butelki mleka sojowego wynosiła $39.8. Teraz jest w promocji i kosztuje o $7.5 mniej za butelkę. Mama płaci $100 za 2 butelki mleka sojowego w promocji. Ile reszty powinna otrzymać?","$35.4",[],"Reszta: 100 - (39.8 - 7.5) × 2 = 100 - 32.3 × 2 = 100 - 64.6 = 35.4 (dolarów)\nOdpowiedź: Powinna otrzymać $35.4 reszty. | Zasady oceniania: Nawiasy muszą być użyte poprawnie w zapisie poziomym.","word","Rabat na 2 butelki i obliczanie reszty",null],[2,"Bilet autobusowy dla ucznia do Muzeum Nauki kosztuje $4.7. Nauczyciel ma $147.7. Autobusem może pojechać co najwyżej ______ uczniów, a zostanie $______.","31, 2",[],"147.7 ÷ 4.7 = 1477 ÷ 47 = 31 ... 20 (podziel resztę przez 10, aby otrzymać rzeczywistą resztę $2.0); autobusem może pojechać co najwyżej 31 uczniów, a zostanie $2. | Zasady oceniania: Bardzo częstym błędem jest zapomnienie o podzieleniu reszty przez 10 i wpisanie $20 reszty (0 punktów)!","fill","Dzielenie dziesiętne ze skalowaniem reszty (ilu uczniów maksymalnie)",null],[2,"Siu Fong ma $155.3 oszczędności. Chce kupić zestaw encyklopedii kosztujący $500. Jeśli począwszy od jutra będzie oszczędzać $8.5 każdego dnia, przez co najmniej ile dni musi oszczędzać?","41 dni",[],"Kwota, której jeszcze brakuje: 500 - 155.3 = 344.7 (dolarów)\nPotrzebna liczba dni: 344.7 ÷ 8.5 ≈ 40.55 (dni)\n40 dni nie wystarczy, więc musi oszczędzać przez co najmniej 41 dni.\nOdpowiedź: Musi oszczędzać przez co najmniej 41 dni. | Zasady oceniania: Należy zaokrąglić w górę do 41 dni; odpowiedź 40 dni powoduje utratę punktu za odpowiedź.","word","Dzielenie dziesiętne z zaokrągleniem w górę (co najmniej ile dni)",null],[2,"Szklany słoik pełen kolorowych koralików waży łącznie 1.4 kg. Po wyjęciu połowy koralików pozostałe koraliki wraz ze słoikiem ważą łącznie 0.8 kg. Koraliki znajdujące się pierwotnie w słoiku ważyły ______ kg, a pusty szklany słoik waży ______ kg.","1.2, 0.2",[],"Wyjęta połowa koralików waży 1.4 - 0.8 = 0.6 kg; więc wszystkie koraliki pierwotnie ważyły 0.6 × 2 = 1.2 kg; pusty słoik waży 1.4 - 1.2 = 0.2 kg. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Obliczanie wstecz z wagi po wyjęciu połowy, aby znaleźć pierwotną wagę netto i wagę naczynia",null],[2,"Zamień 27.536 na liczbę mieszaną w najprostszej postaci: ______","27 67/125",[],"0.536 = 536/1000; podziel licznik i mianownik przez 8 (NWD), aby otrzymać 67/125, więc wynik to 27 67/125. | Zasady oceniania: Odejmij punkty, jeśli ułamek nie jest skrócony do najprostszej postaci.","fill","Zamiana ułamka dziesiętnego na ułamek zwykły: liczba z 3 miejscami po przecinku na najprostszą liczbę mieszaną",null],[3,"Cennik firmy kurierskiej jest następujący: $16 za pierwsze 0.5 kg oraz $4.50 za każde kolejne 0.1 kg (każda waga mniejsza niż 0.1 kg jest liczona jako 0.1 kg). Pan Chan wysyła paczkę o wadze 0.86 kg. Musi zapłacić $______ za przesyłkę.","34",[],"Waga przekraczająca pierwsze 0.5 kg = 0.86 - 0.5 = 0.36 kg; ponieważ każda część poniżej 0.1 kg liczy się jako 0.1 kg, 0.36 kg jest liczone jako 0.4 kg (czyli 4 jednostki po 0.1 kg): 16 + 4.5 × 4 = 16 + 18 = $34! | Zasady oceniania: Brak zaokrąglenia w górę i obliczenie 3.6 jednostki daje $32.2 (0 punktów)! Bardzo częste zadanie z życia codziennego na egzaminach w HK.","fill","Taryfa pocztowa przedziałowa z zaokrągleniem w górę (część 0.1 kg liczona jako 0.1 kg)",null],[3,"Sklep A sprzedaje maseczki po $120 za pudełko w ofercie 'Kup 2, 1 gratis'. Sklep B sprzedaje te same maseczki po $149 za pudełko w ofercie 'Dopłać $1 za 1 dodatkowe pudełko'. Wujek potrzebuje kupić 6 pudełek maseczek. Wybiera sklep z niższą średnią ceną i płaci $500. Powinien otrzymać $______ reszty.","50",[],"Porównanie 6 pudełek: Sklep A 'Kup 2, 1 gratis' (3 pudełka w zestawie za $240), 6 pudełek to 2 zestawy = 240 × 2 = $480; Sklep B 'Dopłać $1 za 1 dodatkowe' (2 pudełka za $150), 6 pudełek to 3 zestawy = 150 × 3 = $450 (taniej!). Płacąc $500, dostaje reszty 500 - 450 = $50. | Zasady oceniania: Wybranie Sklepu A i podanie $20 reszty daje 0 punktów.","fill","Porównaj dwie oferty promocyjne i oblicz resztę (Kup 2, 1 gratis vs +$1 za 1 dodatkowe)",null],[1,"3 3/5 - 1 4/5 ÷ 3/5 = ? (Podaj odpowiedź w najprostszej postaci)","3/5",[],"Najpierw wykonaj dzielenie: (9/5) ÷ (3/5) = 3; potem odejmij: 3 3/5 - 3 = 3/5. | Zasady oceniania: Najpierw dzielenie, potem odejmowanie; skróć wynik.","fill","Działania na liczbach mieszanych (dzielenie przed odejmowaniem)",null],[1,"2.3 × 51 ÷ 3 = ?","39.1",[],"Najpierw oblicz 51 ÷ 3 = 17, a potem 2.3 × 17 = 39.1. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Sprytne mnożenie i dzielenie dziesiętne: najpierw podziel 51 ÷ 3 = 17",null],[1,"Dla której z poniższych par liczb ich iloczyn jest równy ich najmniejszej wspólnej wielokrotności (NWW)?","13 i 15",["2 i 4","6 i 9","14 i 21"],"Tylko liczby względnie pierwsze (NWD = 1) mają iloczyn równy ich NWW. 13 i 15 są względnie pierwsze, podczas gdy pozostałe trzy pary mają wspólny dzielnik większy niż 1. | Zasady oceniania: Pełna liczba punktów za wybranie 13 i 15.","mc","Iloczyn liczb względnie pierwszych jest równy ich NWW",null],[2,"Zalecana wysokość dziecięcego biurka do nauki to połowa wzrostu ucznia. Siu Shing ma 135.4 cm wzrostu, a biurko, z którego obecnie korzysta, ma wysokość 69.5 cm. Jego biurko jest o ______ cm wyższe od zalecanej wysokości.","1.8",[],"Zalecana wysokość = 135.4 ÷ 2 = 67.7 cm; wyższe o 69.5 - 67.7 = 1.8 cm. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Różnica między rzeczywistą wysokością biurka a zalecaną wysokością (połowa wzrostu)",null]],"MATH-P6-02-PCT1":[[1,"(a) Zamień 2 7/10 na procent: ______; (b) Zamień 24% na ułamek zwykły w najprostszej postaci: ______.","(a) 270%; (b) 6/25",[],"(a) 2.7 × 100% = 270%; (b) 24/100 = 6/25. | Zasady oceniania: 1 punkt za każdą lukę; odejmij punkty, jeśli (b) nie jest skrócony.","fill","Zamiana między liczbami mieszanymi, procentami i najprostszymi ułamkami zwykłymi",null],[1,"Która z poniższych liczb ma NAJMNIEJSZĄ wartość?","0.2%",["0.02","2%","0.2"],"Zamień wszystkie na ułamki dziesiętne: 0.2% = 0.002, 0.02 = 0.02, 2% = 0.02, 0.2 = 0.2; dlatego 0.2% jest najmniejsze. | Zasady oceniania: Pełna liczba punktów za wybranie 0.2%.","mc","Porównywanie 0.2%, 0.02 i 2%",null],[1,"Dane jest A = 7 19/25 oraz C = 779%, a wartość B znajduje się pomiędzy A i C. Która z poniższych liczb może być wartością B?","7.77",["7.73","7.79","7.8"],"A = 7.76 oraz C = 7.79; ściśle pomiędzy 7.76 a 7.79 mieści się tylko 7.77. | Zasady oceniania: Pełna liczba punktów za wybranie 7.77.","mc","Znajdowanie ułamka dziesiętnego między liczbą mieszaną a procentem",null],[1,"1.76 × 50% ÷ 3/5 = ? (Podaj wynik jako liczbę mieszaną w najprostszej postaci)","1 7/15",[],"1.76 × 0.5 = 0.88 = 22/25; (22/25) × (5/3) = 22/15 = 1 7/15. | Zasady oceniania: Wynik musi być w najprostszej postaci.","fill","Mieszane mnożenie i dzielenie ułamków dziesiętnych, procentów i ułamków zwykłych",null],[1,"(a) 1 + 30% = ______ %; (b) 150% z 38 to ______.","(a) 130; (b) 57",[],"(a) 100% + 30% = 130%; (b) 38 × 1.5 = 57. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Dodawanie 1 + 30% i mnożenie przez procent powyżej 100%",null]],"MATH-P6-03-PCT2":[[1,"W klasie 6A jest 12 chłopców i 13 dziewcząt. Dziewczęta stanowią ______ % całej klasy.","52",[],"Łączna liczba uczniów = 12 + 13 = 25; procent dziewcząt = (13 / 25) × 100% = 52%. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Obliczanie procentu części z całości (najpierw dodaj wszystkich uczniów)",null],[1,"Ka Lam miesza 160 mL mleka kokosowego i 90 mL mleka sojowego, aby przygotować kubek kokosowego mleka sojowego. Jaki procent całego napoju stanowi mleko kokosowe?","64%",["36%","56.25%","70%"],"Całkowita objętość napoju = 160 + 90 = 250 mL; mleko kokosowe stanowi (160 / 250) × 100% = 64%. | Zasady oceniania: Pełna liczba punktów za wybranie 64%.","mc","Napój mieszany: najpierw oblicz całkowitą objętość przed wyliczeniem procentu",null],[1,"Opakowanie uzupełniające płynu do prania ma pierwotnie pojemność 2 L. Opakowanie promocyjne daje 200 mL gratis. Dodatkowy darmowy płyn stanowi ______ % pierwotnej pojemności.","10",[],"2 L = 2000 mL; procent gratisu = (200 / 2000) × 100% = 10%. | Zasady oceniania: Brak zamiany L na mL i obliczenie 200 ÷ 2 daje 0 punktów.","fill","Najpierw zamień jednostki, a potem oblicz, jaki procent pierwotnej ilości stanowi dodatek",null],[1,"Karton soku pomarańczowego zawiera pierwotnie 1.6 L. Po wprowadzeniu opakowania promocyjnego z 25% więcej soku każdy karton zawiera teraz ______ L soku pomarańczowego.","2",[],"1.6 × (1 + 25%) = 1.6 × 1.25 = 2 L. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Wzrost procentowy o 25% w celu obliczenia nowej pojemności",null],[1,"Wstążka ma długość 500 cm. 40% jej całkowitej długości zużyto na wykonanie kwiatków, a 35% jej całkowitej długości zużyto na pakowanie prezentów. Ile cm wstążki zostało?","125 cm",[],"Pozostała wstążka: 500 × (1 - 40% - 35%) = 500 × 25% = 125 (cm)\nOdpowiedź: Zostało 125 cm wstążki. | Zasady oceniania: Wymagany pełny zapis poziomy obliczeń, jednostka oraz zdanie końcowe.","word","Odejmij dwa procenty całości, aby obliczyć pozostałą rzeczywistą ilość",null],[1,"Miesięczna pensja pani Lam wynosi $25 000. Co miesiąc wydaje $12 000, a całą resztę oszczędza. Jaki procent swojej miesięcznej pensji oszczędza co miesiąc?","52%",[],"Procent oszczędności: (25000 - 12000) ÷ 25000 × 100% = 13000 ÷ 25000 × 100% = 52%\nOdpowiedź: Co miesiąc oszczędza 52% swojej miesięcznej pensji. | Zasady oceniania: Obliczenie zamiast tego procentu wydatków (48%) daje 0 punktów.","word","Najpierw oblicz pozostałe oszczędności, a potem procent miesięcznej pensji",null],[2,"Nauczyciel kupił pięć tuzinów tartaletek jajecznych, a uczniowie zjedli 28 z nich. Jaki procent wszystkich tartaletek jajecznych został zjedzony?","46 2/3 %",["17 6/7 %","50%","53 1/3 %"],"Pięć tuzinów = 12 × 5 = 60 tartaletek; procent zjedzonych = (28 / 60) × 100% = (7 / 15) × 100% = 140/3 % = 46 2/3 %. | Zasady oceniania: Pełna liczba punktów za wybranie 46 2/3 %; zachowaj procent w postaci liczby mieszanej w najprostszej postaci.","mc","Ukryta liczba 'pięć tuzinów' + procent w postaci liczby mieszanej (46 2/3 %)",null],[2,"W pudełku jest 25 czerwonych klocków, a niebieskich klocków jest o 5 mniej niż czerwonych. Liczba czerwonych klocków stanowi ______ % liczby NIEBIESKICH klocków.","125",[],"Niebieskie klocki = 25 - 5 = 20; przyjmując niebieskie klocki (20) jako podstawę (mianownik): (25 / 20) × 100% = 125%. | Zasady oceniania: Przyjęcie czerwonych klocków (25) jako mianownika i odpowiedź 80% daje 0 punktów.","fill","Oblicz, jakim procentem B jest A (wstaw wielkość bazową B do mianownika)",null],[2,"Tata ma $1000. Daje 33% z tego starszemu bratu i 7/20 z tego młodszemu bratu. Starsza siostra mówi: 'Młodszy brat dostaje więcej pieniędzy niż starszy brat.' Jej stwierdzenie jest (poprawne / niepoprawne): ______, ponieważ młodszy brat dostaje o $______ więcej niż starszy brat.","poprawne, 20",[],"Starszy brat dostaje 1000 × 33% = $330; młodszy brat dostaje 1000 × 7/20 = $350 (czyli 35%); 350 - 330 = $20, więc stwierdzenie jest poprawne. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Porównaj procent i ułamek kwoty oraz oceń prawdziwość zdania",null],[2,"W 1 L napoju mieszanego 70% stanowi woda, a 15% zagęszczony sok pomarańczowy. O ile mL więcej jest wody niż zagęszczonego soku pomarańczowego?","550 mL",["55 mL","5.5 mL","75 mL"],"1 L = 1000 mL; wody jest więcej niż soku pomarańczowego o 1000 × (70% - 15%) = 1000 × 55% = 550 mL. | Zasady oceniania: Pełna liczba punktów za wybranie 550 mL.","mc","Zamiana 1 L na mL połączona z różnicą dwóch procentów",null],[3,"Książka ma 200 stron. Tsz Hin czyta 25% całej książki pierwszego dnia, a drugiego dnia czyta 40% POZOSTAŁYCH stron. W tej książce pozostało jeszcze ______ nieprzeczytanych stron.","90",[],"Pozostało po pierwszym dniu: 200 × (1 - 25%) = 150 stron; drugiego dnia czyta 40% pozostałych stron, więc zostaje 150 × (1 - 40%) = 90 stron! | Zasady oceniania: Wielu uczniów błędnie oblicza 200 × (1 - 25% - 40%) = 70 stron (ignorując 'pozostałych'), otrzymując 0 punktów!","fill","Zaawansowana dwuetapowa pułapka 'procent z pozostałych'",null],[1,"W magazynie znajduje się 5000 kartonów soku jabłkowego, z których 5% jest przeterminowanych. Jaki procent wszystkich kartonów soku jabłkowego NIE jest przeterminowany? ______ %.","95",[],"100% - 5% = 95% (5000 kartonów to dodatkowa informacja rozpraszająca). | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Procent nieprzeterminowanych (5000 kartonów to zbędne dane)",null],[2,"Tata ma $100. Wydaje 23 dolary i 50 centów na przekąski oraz $37.2 na artykuły papiernicze. Jaki procent jego pierwotnej kwoty stanowią pozostałe pieniądze?","39.3%",[],"23 dolary 50 centów = $23.5; pozostałe pieniądze = 100 - 23.5 - 37.2 = $39.3; procent pierwotnej kwoty = 39.3 ÷ 100 × 100% = 39.3%.\nOdpowiedź: Pozostałe pieniądze stanowią 39.3% pierwotnej kwoty. | Zasady oceniania: Należy dopisać znak %.","word","Dolary/centy i odejmowanie dziesiętne w celu obliczenia pozostałej kwoty jako procentu pierwotnej",null]],"MATH-P6-04-DISCOUNT":[[1,"Pani Chan kupiła parę skórzanych butów o cenie katalogowej $800 w specjalnej cenie sprzedaży $520. Jaki procent ceny katalogowej zapłaciła i jakiej zniżki (% rabatu) udzielono?","65% ceny katalogowej (35% zniżki)",[],"520 ÷ 800 × 100% = 65% ceny katalogowej, co oznacza rabat 100% - 65% = 35% zniżki.\nOdpowiedź: Buty sprzedano za 65% ceny katalogowej (35% zniżki). | Zasady oceniania: W systemie HK zapłacenie 65% ceny katalogowej oznacza 35% zniżki (nigdy nie pisz 65% zniżki).","word","Obliczanie stawki rabatu (% zniżki vs % ceny katalogowej) na podstawie ceny katalogowej i ceny sprzedaży",null],[1,"Podczas wyprzedaży likwidacyjnej księgarnia sprzedaje wszystkie książki z 70% zniżką (tj. za 30% ceny katalogowej). O ile tańsza jest książka w twardej oprawie o cenie katalogowej $180?","$126",[],"Zaoszczędzona kwota (rabat): 180 × (1 - 30%) = 180 × 70% = 126 (dolarów)\nOdpowiedź: Jest tańsza o $126. | Zasady oceniania: Obliczenie ceny sprzedaży 180 × 30% = $54 (błędne zrozumienie 'o ile tańsza') daje 0 punktów!","word","Obliczanie kwoty rabatu ('o ile tańsza') zamiast ceny sprzedaży",null],[2,"Która z poniższych tabliczek promocyjnych daje klientom NAJWIĘKSZY rabat (czyli największą obniżkę ceny)?","55% ZNIŻKI",["Sprzedaż za 55% ceny katalogowej","50% ZNIŻKI","Taniej o 5%"],"Zamień wszystkie na rzeczywisty płacony procent: 'Sprzedaż za 55% ceny katalogowej' = płacisz 55% (45% zniżki); '55% ZNIŻKI' = 55% rabatu, płacisz tylko 45%; '50% ZNIŻKI' = płacisz 50%; 'Taniej o 5%' = płacisz 95%. Zatem 55% ZNIŻKI daje największy rabat! | Zasady oceniania: Pełna liczba punktów za wybranie 55% ZNIŻKI; klasyczna pułapka językowa na rabat w P6 w HK!","mc","Czerwona linia rabatów w HK: '% ZNIŻKI' vs 'sprzedaż za % ceny katalogowej'",null],[2,"Suszarka do włosów A ma cenę katalogową $220 i jest sprzedawana z 10% zniżką (90% ceny katalogowej). Suszarka do włosów B ma cenę katalogową $240 i jest sprzedawana z 20% zniżką (80% ceny katalogowej). Suszarka ______ (A / B) ma niższą cenę sprzedaży, a jej cena sprzedaży wynosi $______.","B, 192",[],"Suszarka A = 220 × 90% = $198; Suszarka B = 240 × 80% = $192; Suszarka B jest tańsza, z ceną sprzedaży $192. | Zasady oceniania: Obie luki muszą być poprawne, aby uzyskać punkty.","fill","Porównaj rzeczywiste ceny sprzedaży dwóch produktów o różnych cenach katalogowych i rabatach",null],[3,"Torebka jest sprzedawana z 30% zniżką (70% ceny katalogowej), co oznacza, że jest o $297 tańsza od ceny katalogowej. CENA SPRZEDAŻY tej torebki wynosi $______.","693",[],"30% zniżki (1 - 70% = 30%) odpowiada zaoszczędzonym $297;\nCena katalogowa = 297 ÷ 30% = $990;\nPytanie dotyczy CENY SPRZEDAŻY: 990 - 297 = $693 (lub 990 × 70% = $693)! | Zasady oceniania: Podwójna pułapka: (1) błędne obliczenie 297 ÷ 70%; (2) obliczenie ceny katalogowej $990 i zapomnienie o odjęciu $297, aby uzyskać cenę sprzedaży!","fill","Klasyczne zadanie egzaminacyjne: przy 30% zniżki oszczędza się $297, oblicz wstecz cenę sprzedaży",null]],"MATH-P6-07-CIRCUM":[[1,"(a) Średnica koła wynosi 4 cm. Jego obwód wynosi ______ cm (Przyjmij π = 3.14); (b) Okrągły arkusz papieru do pieczenia ma promień 7 cm. Jego obwód wynosi ______ cm (Przyjmij π = 22/7).","(a) 12.56; (b) 44",[],"(a) 4 × 3.14 = 12.56 cm; (b) 7 × 2 × 22/7 = 44 cm. | Zasady oceniania: Dla każdej części należy użyć podanej wartości π.","fill","Oblicz obwód koła przy użyciu określonej wartości π (3.14 vs 22/7)",null],[1,"Tsz Tung rozstawia ramiona cyrkla na 3 cm, aby narysować okrąg. Jaki jest obwód tego okręgu w cm? (Przyjmij π = 3.14)","18.84 cm",["6 cm","9.42 cm","28.26 cm"],"Rozstaw ramion cyrkla = promień r = 3 cm; obwód = 3 × 2 × 3.14 = 18.84 cm. | Zasady oceniania: Pełna liczba punktów za wybranie 18.84 cm; 9.42 błędnie traktuje rozstaw jako średnicę, a 28.26 błędnie oblicza pole.","mc","Rozstaw ramion cyrkla to promień, a nie średnica",null],[1,"Który z poniższych wzorów dotyczących koła jest POPRAWNY?","Obwód = Promień × 2 × π",["Promień = Średnica × 2","Promień = Obwód ÷ π","π = Średnica ÷ Obwód"],"Obwód C = Średnica × π = Promień × 2 × π; wszystkie pozostałe opcje są odwrócone lub brakuje w nich × 2 / ÷ 2. | Zasady oceniania: Pełna liczba punktów za wybranie Obwód = Promień × 2 × π.","mc","Sprawdzenie pojęciowe wzorów na obwód koła i π",null],[1,"Obwód okrągłej kartki papieru wynosi 31.4 cm. Jej promień wynosi ______ cm. (Przyjmij π = 3.14)","5",[],"Średnica = 31.4 ÷ 3.14 = 10 cm; promień = 10 ÷ 2 = 5 cm. | Zasady oceniania: Zapomnienie o podzieleniu przez 2 i podanie średnicy 10 cm daje 0 punktów.","fill","Obliczanie promienia z obwodu koła (pamiętaj o podzieleniu przez 2 po podzieleniu przez π)",null],[1,"Koło roweru o średnicy 58 cm wykonuje 5 pełnych obrotów po płaskim podłożu. Przesuwa się do przodu o ______ cm. (Przyjmij π = 3.14)","910.6",[],"Przebyta droga = 58 × 3.14 × 5 = 290 × 3.14 = 910.6 cm. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Droga przebyta przez koło wykonujące 5 obrotów",null],[1,"Miedziany drut ma długość 62.8 cm. Ile dokładnie okrągłych miedzianych obręczy o promieniu 5 cm można z niego zrobić? (Przyjmij π = 3.14)","2 obręcze",[],"Liczba obręczy: 62.8 ÷ (5 × 2 × 3.14) = 62.8 ÷ 31.4 = 2 (obręcze)\nOdpowiedź: Można zrobić dokładnie 2 okrągłe miedziane obręcze. | Zasady oceniania: Przy dzieleniu przez obwód jednej obręczy należy użyć nawiasów.","word","Podziel całkowitą długość drutu przez obwód jednego koła, aby znaleźć liczbę obręczy",null],[1,"Jeśli każdy bok kwadratu (lub promień koła) zostanie powiększony 2 razy w stosunku do pierwotnej długości, to ile razy zwiększy się jego pole?","4 razy",["2 razy","6 razy","8 razy"],"Pole jest proporcjonalne do kwadratu długości boku (lub promienia): 2 × 2 = 4 razy. | Zasady oceniania: Pełna liczba punktów za wybranie 4 razy.","mc","Podwojenie długości boku / promienia zwiększa pole czterokrotnie",null],[1,"Trapez ma górną podstawę długości 5 cm i dolną podstawę długości 6 cm (wysokość trapezu nie jest podana). Ile wynosi pole tego trapezu?","Nie można obliczyć",["5.5 cm²","11 cm²","22 cm²"],"Pole trapezu = (górna podstawa + dolna podstawa) × wysokość ÷ 2. Bez wysokości nie można obliczyć pola. | Zasady oceniania: Pełna liczba punktów za wybranie Nie można obliczyć; egzaminy w HK często sprawdzają 'niewystarczające informacje'.","mc","Sprawdzenie logiczne: brak wysokości trapezu oznacza, że pola nie można obliczyć",null],[2,"Figura po prawej stronie to kwadrat zawierający trójkąt, którego podstawa pokrywa się z dolnym bokiem kwadratu, a górny wierzchołek leży na przeciwległym boku. Wiedząc, że pole trójkąta wynosi 390 cm², a jego wysokość wynosi 26 cm, oblicz długość boku kwadratu w cm.","30 cm",[],"Podstawa trójkąta jest równa długości boku kwadratu: 390 × 2 ÷ 26 = 780 ÷ 26 = 30 (cm)\nOdpowiedź: Długość boku kwadratu wynosi 30 cm. | Zasady oceniania: Zapomnienie o pomnożeniu przez 2 i podanie 15 cm daje 0 punktów.","word","Obliczanie wstecz z pola wpisanego trójkąta, aby znaleźć długość boku kwadratu",{"kind":"square_with_inscribed_tri","triAreaCm2":390,"triHeightCm":26}],[1,"Obwód kwadratu wynosi 44 cm. Jego pole wynosi ______ cm².","121",[],"Długość boku = 44 ÷ 4 = 11 cm; pole = 11 × 11 = 121 cm². | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Powtórka: oblicz pole kwadratu na podstawie jego obwodu",null],[2,"Kwadrat ma długość boku 16 cm. Jedną parę jego równoległych boków skrócono do 0.25 pierwotnej długości (podczas gdy druga para pozostała bez zmian). Obwód powstałego prostokąta wynosi ______ cm.","40",[],"Skrócona para boków = 16 × 0.25 = 4 cm; druga para pozostaje 16 cm; obwód nowego prostokąta = (16 + 4) × 2 = 40 cm. | Zasady oceniania: Błędne pomnożenie wszystkich czterech boków przez 0.25 (odpowiedź 16 cm) daje 0 punktów!","fill","Nowy obwód po skróceniu tylko jednej pary równoległych boków kwadratu do 0.25 razy",null]],"MATH-P6-09-CIRCAREA":[[1,"Okrągły ogród ma średnicę 56 m. Na całym ogrodzie ułożono sztuczną trawę kosztującą $30 za metr kwadratowy. Ile to kosztuje łącznie? (Przyjmij π = 22/7)","$73 920",[],"Promień = 56 ÷ 2 = 28 (m)\nPole koła = 28 × 28 × 22/7 = 2464 (m²)\nCałkowity koszt: 2464 × 30 = 73 920 (dolarów)\nOdpowiedź: Kosztuje to łącznie $73 920. | Zasady oceniania: Bezpośrednie podniesienie średnicy 56 do kwadratu (56 × 56 × 22/7) daje 0 punktów!","word","Wzór na pole koła (najpierw podziel średnicę przez 2, aby uzyskać promień) w połączeniu z kosztem trawy",null],[2,"Na figurze po prawej stronie środkową częścią jest kwadrat o boku 10 cm, a po lewej i prawej stronie przylega do niego ćwierćkole o promieniu 10 cm. Całkowite pole zacieniowanej figury wynosi ______ cm². (Przyjmij π = 3.14)","257",[],"Dwa ćwierćkola łączą się w 1 półkole: pole półkola = 10 × 10 × 3.14 ÷ 2 = 157 cm²; pole kwadratu = 10 × 10 = 100 cm²; całkowite pole = 100 + 157 = 257 cm². | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Kwadrat plus dwa ćwierćkola (tworzące półkole) — całkowite pole",{"kind":"square_plus_two_quarters_area","sideCm":10,"pi":"3.14"}],[3,"Okrągły klomb ma promień 6 m. Wokół zewnętrznej krawędzi klombu zbudowano okrągłą żwirową ścieżkę o szerokości 4 m (tworzącą pierścień kołowy). Pole tej żwirowej ścieżki wynosi ______ m². (Przyjmij π = 3.14)","200.96",[],"Promień zewnętrzny R = 6 + 4 = 10 m, promień wewnętrzny r = 6 m;\nPole pierścienia = (10² - 6²) × 3.14 = (100 - 36) × 3.14 = 64 × 3.14 = 200.96 m²! | Zasady oceniania: Najczęstszym błędem jest obliczanie (10 - 6)² × 3.14 = 50.24 (0 punktów)!","fill","Pole pierścienia kołowego: π(R² - r²), NIE π(R - r)²!",{"kind":"concentric_ring_area","outerRCm":10,"innerRCm":6,"pi":"3.14"}],[3,"Z kwadratowego kartonu o boku 20 cm wycięto największe możliwe koło (koło wpisane) (Przyjmij π = 3.14):\n(a) Całkowite pole pozostałych czterech narożników (zacieniowany obszar) wynosi ______ cm²;\n(b) Całkowity obwód pozostałego zacieniowanego obszaru wynosi ______ cm.","(a) 86; (b) 142.8",[],"(a) Pole kwadratu = 20 × 20 = 400 cm²; promień koła = 10 cm, pole koła = 10 × 10 × 3.14 = 314 cm²; zacieniowane pole = 400 - 314 = 86 cm².\n(b) Obwód zacieniowanego obszaru składa się z 4 zewnętrznych boków kwadratu ORAZ wewnętrznego obwodu koła: 20 × 4 + 20 × 3.14 = 80 + 62.8 = 142.8 cm! | Zasady oceniania: Część (b) to klasyczna pułapka z egzaminów najlepszych szkół: wycięcie wewnętrznego koła zwiększa obwód o cały obwód koła!","fill","Kwadrat minus koło wpisane: zarówno pole zacieniowanych narożników, jak i zacieniowany obwód",{"kind":"square_minus_circle_corners","squareSideCm":20,"pi":"3.14"}]],"MATH-P6-08-SEMIARC":[[2,"Oblicz obwód półkola po prawej stronie (średnica = 28 m, przyjmij π = 22/7): obwód wynosi ______ m.","72",[],"Obwód półkola = połowa obwodu koła + 1 średnica = 28 × (22/7) ÷ 2 + 28 = 44 + 28 = 72 m! | Zasady oceniania: Zapomnienie o dodaniu średnicy i wpisanie tylko długości łuku 44 m daje 0 punktów! (Najważniejsza czerwona linia geometrii w HK)","fill","Czerwona linia obwodu półkola: trzeba dodać z powrotem średnicę!",{"kind":"semicircle_perimeter","diameterM":28,"pi":"22/7"}],[2,"Oblicz obwód ćwierćkola (wycinka 90°) o promieniu 10 cm (Przyjmij π = 3.14): obwód wynosi ______ cm.","35.7",[],"Długość łuku ćwierćkola = 10 × 2 × 3.14 ÷ 4 = 15.7 cm; należy dodać dwa promienie: 15.7 + 10 + 10 = 35.7 cm! | Zasady oceniania: Pominięcie obu promieni (15.7) lub dodanie tylko jednego promienia (25.7) daje 0 punktów.","fill","Obwód ćwierćkola: trzeba dodać z powrotem OBA promienie!",{"kind":"quarter_circle_perimeter","radiusCm":10,"pi":"3.14"}],[2,"Figura po prawej stronie składa się z kwadratu o boku 10 m oraz półkola przylegającego do jego górnego boku. Obwód całej złożonej figury wynosi ______ m. (Przyjmij π = 3.14)","45.7",[],"Łączący bok długości 10 m leży wewnątrz figury i NIE jest liczony! Zewnętrzny brzeg składa się z łuku półkola oraz 3 boków kwadratu: 10 × 3.14 ÷ 2 + 10 × 3 = 15.7 + 30 = 45.7 m. | Zasady oceniania: Częsty błąd: policzenie 4 boków kwadratu (łącznie z wewnętrzną linią łączącą), co daje 55.7 m (0 punktów)!","fill","Obwód półkola połączonego z kwadratem: nie licz wewnętrznej średnicy łączącej!",{"kind":"semicircle_plus_square_perim","sideM":10,"pi":"3.14"}]],"MATH-P6-06-VOLWATER":[[1,"Prostopadłościenne pudełko kartonowe ma 30 cm długości, 25 cm szerokości i 10 cm wysokości. Jego objętość wynosi ______ cm³, co jest równe ______ L.","7500, 7.5",[],"Objętość = 30 × 25 × 10 = 7500 cm³; ponieważ 1000 cm³ = 1 L, jest to równe 7.5 L. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Objętość prostopadłościanu i zamiana na litry (1000 cm³ = 1 L)",null],[1,"Figura po prawej stronie to schodkowa bryła 3-D: dolna warstwa ma 6 cm długości, 6 cm szerokości i 6 cm wysokości; górna warstwa ma 6 cm długości, 4 cm szerokości i 3 cm wysokości. Objętość całej bryły wynosi ______ cm³.","288",[],"Objętość dolnej warstwy = 6 × 6 × 6 = 216 cm³; objętość górnej warstwy = 6 × 4 × 3 = 72 cm³; całkowita objętość = 216 + 72 = 288 cm³. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Metoda podziału do obliczania objętości schodkowej bryły 3-D",{"kind":"stepped_3d_volume","baseL":6,"baseW":6,"lowerH":6,"upperW":4,"upperH":3}],[1,"Miarka o pojemności 1000 mL zawiera pierwotnie 450 mL wody. Po całkowitym zanurzeniu 2 identycznych pluszowych misiów w wodzie poziom wody podnosi się do kreski 790 mL. Stosując metodę wypornościową, objętość KAŻDEGO pluszowego misia wynosi ______ cm³.","170",[],"1 mL = 1 cm³; łączna objętość 2 pluszowych misiów = 790 - 450 = 340 cm³; objętość 1 pluszowego misia = 340 ÷ 2 = 170 cm³. | Zasady oceniania: Zapomnienie o podzieleniu przez 2 i podanie 340 cm³ daje 0 punktów.","fill","Metoda wypornościowa w miarce: oblicz objętość 1 przedmiotu (trzeba podzielić przez 2)",{"kind":"displacement_cup","maxMl":1000,"beforeMl":450,"afterMl":790,"itemCount":2,"itemName":"pluszowy miś"}],[1,"Do pustego prostopadłościennego akwarium o wewnętrznej długości 30 cm, szerokości 20 cm i wysokości 15 cm wlano 4.5 L wody. Głębokość wody wynosi ______ cm.","7.5",[],"4.5 L = 4500 cm³; głębokość wody = 4500 ÷ (30 × 20) = 4500 ÷ 600 = 7.5 cm (wysokość akwarium 15 cm to dane rozpraszające, potwierdzające tylko brak przelania). | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Obliczanie głębokości wody na podstawie pola podstawy akwarium i objętości wody w litrach",null],[1,"Prostopadłościenny drewniany pręt o przekroju 2 cm × 2 cm można pociąć dokładnie na 56 drewnianych sześcianów, z których każdy ma objętość 8 cm³. Jaka jest długość tego drewnianego pręta w cm?","112 cm",["56 cm","98 cm","224 cm"],"Każdy sześcian ma objętość 8 cm³ (długość boku 2 cm), więc 56 sześcianów ma łączną objętość 56 × 8 = 448 cm³; długość pręta = 448 ÷ (2 × 2) = 112 cm (lub po prostu 2 × 56 = 112 cm). | Zasady oceniania: Pełna liczba punktów za wybranie 112 cm.","mc","Prostopadłościenny pręt pocięty na 56 sześcianów o objętości 8 cm³ w celu znalezienia długości pręta",{"kind":"wood_bar_cut_cubes","crossSection":[2,2],"cubeCount":56,"cubeVol":8}],[1,"Sześcienne drewniane pudełko ma objętość 64 cm³. Długość jego boku wynosi ______ cm, a całkowite pole powierzchni jego 6 ścian wynosi ______ cm².","4, 96",[],"Ponieważ 4 × 4 × 4 = 64, długość boku wynosi 4 cm; każda ściana ma pole 4 × 4 = 16 cm², więc 6 ścian ma całkowite pole powierzchni 16 × 6 = 96 cm². | Zasady oceniania: 1 punkt za każdą lukę.","fill","Obliczanie długości boku z objętości sześcianu (64 = 4 × 4 × 4) oraz całkowitego pola powierzchni",null],[1,"Dwuwarstwowa bryła jest zbudowana z jednostkowych sześcianów o objętości 1 cm³: dolna warstwa ma 4 rzędy × 3 kolumny, a górna warstwa zakrywa tylko lewą połowę dolnej warstwy i ma 2 rzędy × 3 kolumny. Objętość tej bryły wynosi ______ cm³.","18",[],"Dolna warstwa ma 4 × 3 = 12 sześcianów, górna warstwa ma 2 × 3 = 6 sześcianów, całkowita objętość = 18 cm³. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Liczenie jednostkowych sześcianów w dwuwarstwowej bryle 3-D",null],[1,"Pojemności trzech butelek z wodą wynoszą: Butelka P (1 1/10 L), Butelka Q (1.18 L) oraz Butelka R (4/5 L). Która butelka ma pojemność NAJBLIŻSZĄ 1 L? Butelka ______.","P",[],"Różnice względem 1 L: P różni się o 0.1 L, Q różni się o 0.18 L, R (0.8 L) różni się o 0.2 L; dlatego Butelka P jest najbliżej 1 L. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Porównywanie ułamkowych i dziesiętnych pojemności najbliższych 1 L",null],[2,"Prostopadłościenne akwarium ma wewnętrzną długość podstawy 15 cm i szerokość 12 cm oraz zawiera wodę o głębokości 10 cm. Po wyjęciu całkowicie zanurzonej kryształowej kuli o objętości 216 cm³ poziom wody w akwarium OPADA DO ______ cm.","8.8",[],"Spadek poziomu wody = 216 ÷ (15 × 12) = 216 ÷ 180 = 1.2 cm;\nPytanie dotyczy poziomu, DO KTÓREGO OPADA: 10 - 1.2 = 8.8 cm! | Zasady oceniania: Łatwo pomylić z 'opada o 1.2 cm' bez odjęcia od 10 (0 punktów)!","fill","Metoda wypornościowa: rozróżniaj 'opada o' i 'opada do'!",null],[2,"Akwarium o wewnętrznej długości 20 cm, szerokości 15 cm i wysokości 12 cm zawiera wodę o głębokości 10 cm. Po całkowitym zanurzeniu w akwarium dużego żelaznego bloku przelewa się 250 mL wody. Jaka jest objętość tego żelaznego bloku w cm³?","850 cm³",[],"Wysokość pustej przestrzeni nad wodą = 12 - 10 = 2 cm, objętość pustej przestrzeni = 20 × 15 × 2 = 600 cm³;\nObjętość żelaznego bloku = wypełniona pusta przestrzeń + przelana woda = 600 + 250 = 850 (cm³)\nOdpowiedź: Objętość tego żelaznego bloku wynosi 850 cm³. | Zasady oceniania: Podanie wyłącznie przelanej wody 250 cm³ daje 0 punktów!","word","Wyporność z przelaniem: objętość przedmiotu = pusta przestrzeń + przelana woda!",null],[2,"Każda z 6 ścian drewnianego sześcianu ma na sobie 1 kropkę. Teraz 3 takie sześciany sklejono w rzędzie, tworząc prostopadłościan. Ile kropek jest widocznych na zewnętrznej powierzchni nowej bryły? ______ kropek.","14",[],"3 sześciany mają pierwotnie 3 × 6 = 18 ścian; sklejenie ich w rzędzie tworzy 2 złącza zakrywające 2 × 2 = 4 ściany; widoczne kropki = 18 - 4 = 14. | Zasady oceniania: Obliczenie 18 - 2 = 16 (każde złącze zakrywa 2 ściany, nie 1) daje 0 punktów.","fill","Sklejanie sześcianów zmniejsza liczbę powierzchni o 2 ściany na każde złącze",null],[2,"Prostopadłościenny zbiornik na wodę ma wewnętrzne pole podstawy 240 cm². Po wrzuceniu do zbiornika kilku stalowych kulek o objętości 40 cm³ każda (wszystkie całkowicie zanurzone bez przelania) poziom wody podnosi się o 1.5 cm. Do zbiornika wrzucono łącznie ______ stalowych kulek.","9",[],"Objętość wypartej wody = 240 × 1.5 = 360 cm³; liczba stalowych kulek = 360 ÷ 40 = 9. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Obliczanie wstecz ze wzrostu poziomu wody liczby zanurzonych przedmiotów",null],[3,"OTWARTE OD GÓRY (bez pokrywki) prostopadłościenne drewniane pudełko wykonano z drewnianych desek o grubości 2 cm. Mierząc z zewnątrz, pudełko ma 34 cm długości, 24 cm szerokości i 17 cm wysokości. Jaka jest pojemność tego otwartego od góry drewnianego pudełka w mL?","9000 mL",[],"Wymiary wewnętrzne: długość wewnętrzna = 34 - 2 × 2 = 30 cm, szerokość wewnętrzna = 24 - 2 × 2 = 20 cm;\nPonieważ pudełko NIE MA POKRYWKI, na górze nie ma deski, więc od wysokości zewnętrznej odejmujemy grubość tylko RAZ: 17 - 2 = 15 cm!\nPojemność = 30 × 20 × 15 = 9000 cm³ = 9000 mL.\nOdpowiedź: Pojemność tego otwartego od góry drewnianego pudełka wynosi 9000 mL. | Zasady oceniania: Odjęcie podwójnej grubości od wysokości (17 - 4 = 13 → 7800 mL) daje 0 punktów!","word","Krytyczna czerwona linia egzaminacyjna: otwarte od góry grube pudełko (odejmij 2× grubość od długości i szerokości, tylko 1× od wysokości!)",null],[3,"Prostopadłościenny karton ma wewnętrzne wymiary: długość 17 cm, szerokość 13 cm i wysokość 10 cm. Do kartonu pakowane są drewniane sześciany o boku 3 cm (sześcianów nie można ciąć). W środku zmieści się co najwyżej ______ drewnianych sześcianów.","60",[],"Należy zaokrąglić w dół wzdłuż każdego wymiaru osobno:\nWzdłuż długości: 17 ÷ 3 = 5 sześcianów (zostaje 2 cm, kolejny się nie zmieści);\nWzdłuż szerokości: 13 ÷ 3 = 4 sześciany (zostaje 1 cm);\nWzdłuż wysokości: 10 ÷ 3 = 3 sześciany (zostaje 1 cm);\nMaksymalna liczba = 5 × 4 × 3 = 60 sześcianów! | Zasady oceniania: Dzielenie dużej objętości przez małą objętość (17 × 13 × 10) ÷ 27 ≈ 81 sześcianów daje 0 punktów!","fill","Krytyczna czerwona linia egzaminacyjna: pakowanie sześcianów wymaga zaokrąglenia w dół dla każdego wymiaru osobno, nigdy dzielenia objętości!",null]],"MATH-P6-10-SPEED":[[1,"Uzupełnij: (a) Czas = 2 h, prędkość = 17 km/h → droga = ______ km; (b) Droga = 96 km, prędkość = 32 km/h → czas = ______ h; (c) Droga = 18 m, czas = 4.5 s → prędkość = ______ m/s.","(a) 34; (b) 3; (c) 4",[],"(a) 17 × 2 = 34 km; (b) 96 ÷ 32 = 3 h; (c) 18 ÷ 4.5 = 4 m/s. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Podstawowy wzór prędkość-droga-czas (Droga = Prędkość × Czas)",null],[1,"Która z poniższych jednostek najlepiej nadaje się do wyrażenia prędkości ciężarówki jadącej autostradą?","km/h",["m/s","h/km","km/s"],"Prędkości pojazdów wyraża się w kilometrach na godzinę (km/h); w bieganiu lub pływaniu zazwyczaj używa się metrów na sekundę (m/s). | Zasady oceniania: Pełna liczba punktów za wybranie km/h.","mc","Wyczucie typowych jednostek prędkości dla pojazdów",null],[1,"Hei Ching ukończyła wyścig pływacki na 50 m stylem motylkowym w 40 sekund. Jaka była jej średnia prędkość w m/s?","1.25 m/s",["0.8 m/s","1.5 m/s","2 m/s"],"Prędkość = Droga ÷ Czas = 50 ÷ 40 = 1.25 m/s. | Zasady oceniania: Pełna liczba punktów za wybranie 1.25 m/s; dystraktor 0.8 pochodzi z 40 ÷ 50 (odwrócony wzór!).","mc","Średnia prędkość (50 m ÷ 40 s = 1.25 m/s)",null],[1,"Zamień jednostki czasu: (a) 0.6 godziny = ______ minut; (b) 190 minut = ______ godzin (podaj wynik jako liczbę mieszaną w najprostszej postaci); (c) 672 minuty = ______ godzin (podaj wynik jako ułamek dziesiętny).","(a) 36; (b) 3 1/6; (c) 11.2",[],"(a) 0.6 × 60 = 36 minut; (b) 190 ÷ 60 = 3 10/60 = 3 1/6 godziny; (c) 672 ÷ 60 = 11.2 godziny. | Zasady oceniania: Użycie systemu dziesiętnego (100) w (a) i napisanie 60 min lub 6 min daje 0 punktów.","fill","Zamiana dziesiętnych i ułamkowych godzin na minuty (system sześćdziesiątkowy, nie dziesiętny!)",null],[1,"Młodszy brat spędził dziś 8/15 godziny na odrabianiu pracy domowej i skończył o `5:15 po południu`. O której godzinie zaczął odrabiać pracę domową?","4:43 po południu",["5:47 po południu","4:45 po południu","4:37 po południu"],"8/15 godziny = (8/15) × 60 = 32 minuty; 5:15 po południu minus 32 minuty = 4:43 po południu. | Zasady oceniania: Pełna liczba punktów za wybranie 4:43 po południu.","mc","Zamień ułamkowe godziny na minuty, a następnie oblicz wstecz godzinę rozpoczęcia",null],[1,"Pan Chan jedzie samochodem z domu do szkoły na łącznym dystansie 13 km 200 m ze średnią prędkością 44 km/h. Ile godzin zajmuje mu cała podróż?","0.3 godziny (lub 3/10 godziny / 18 minut)",[],"13 km 200 m = 13.2 km.\nCzas podróży: 13.2 ÷ 44 = 0.3 (godziny)\nOdpowiedź: Cała podróż zajmuje 0.3 godziny. | Zasady oceniania: Brak zamiany na 13.2 km (np. użycie 13.02 lub 13200 ÷ 44) daje 0 punktów.","word","Zamień złożoną odległość (13 km 200 m) na dziesiętne km przed obliczeniem czasu",null],[1,"Sum Yuet jedzie rowerem z muzeum do parku przez centrum sportowe (z muzeum do centrum sportowego: 1.4 km; z centrum sportowego do parku: 2.6 km; istnieje też bezpośrednia droga o długości 2.7 km między parkiem a muzeum). Jej średnia prędkość na całej trasie wynosi 16 km/h. Ile godzin zajmuje jej ta wycieczka rowerowa?","0.25 godziny (lub 1/4 godziny)",[],"2.7 km to zbędna informacja, ponieważ nie pojechała tą drogą; rzeczywista droga = 1.4 + 2.6 = 4 km.\nCzas podróży: (1.4 + 2.6) ÷ 16 = 4 ÷ 16 = 0.25 (godziny)\nOdpowiedź: Zajmuje jej to łącznie 0.25 godziny. | Zasady oceniania: Dodanie nieużywanej drogi 2.7 km daje 0 punktów.","word","Dystraktor zbędnej trasy: licz tylko trasę faktycznie przebytą",null],[1,"Ślimak pełza 7.1 m po krawędzi doniczki z prędkością 0.1 m/s. Pełza łącznie przez ______ sekund.","71",[],"Czas = 7.1 ÷ 0.1 = 71 sekund. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Dzielenie dziesiętnej drogi przez 0.1 m/s w celu obliczenia czasu",null],[1,"Czasy potrzebne czterem uczniom na złożenie modelu samochodu to: Ho Ching 1 godzina, Wing Hei 98 minut, Ngo Ka 1 1/2 godziny, a Miu Yan 56 minut. Który uczeń potrzebował najwięcej czasu?","Wing Hei",["Ho Ching","Ngo Ka","Miu Yan"],"Zamień wszystkie na minuty: Ho Ching 60 min, Wing Hei 98 min, Ngo Ka 90 min, Miu Yan 56 min; dlatego Wing Hei potrzebował najwięcej czasu. | Zasady oceniania: Pełna liczba punktów za wybranie Wing Hei.","mc","Porównywanie czasów podanych w mieszanych godzinach i minutach",null],[2,"Yuen Pan i Chi Wang biorą razem udział w biegu długodystansowym ze średnią prędkością odpowiednio 12 km/h i 8.5 km/h. Yuen Pan dobiega do mety pierwszy w 2 godziny. Ile km dzieli Chi Wanga od linii mety w tym momencie?","7 km",["3.5 km","17 km","24 km"],"Całkowity dystans biegu = 12 × 2 = 24 km; po 2 godzinach Chi Wang przebiegł 8.5 × 2 = 17 km; odległość od mety = 24 - 17 = 7 km (lub (12 - 8.5) × 2 = 7 km). | Zasady oceniania: Pełna liczba punktów za wybranie 7 km; 17 km to dystans już przebiegnięty, a nie pozostały!","mc","Dwóch biegaczy w tym samym wyścigu: pozostały dystans wolniejszego biegacza, gdy szybszy kończy bieg",null],[2,"Przeanalizuj wykres podróży pana Chana między domem a parkiem: wyjeżdża z domu (0 km) o 09:00 → osiąga 6 km o 09:30 → pozostaje na 6 km od 09:30 do 09:45 → przybywa do parku (12 km) o 10:15 → wyjeżdża z parku o 10:45 → wraca do domu (0 km) o 11:45.\n(a) Pan Chan zatrzymał się na ______ minut w drodze do parku;\n(b) Średnia prędkość pana Chana z domu do parku (wliczając postój) wynosiła ______ km/h;\n(c) Średnia prędkość pana Chana w drodze powrotnej z parku do domu wynosiła ______ km/h.","(a) 15; (b) 9.6; (c) 12",[],"(a) Od 09:30 do 09:45 trwa postój przez 15 minut;\n(b) Całkowita odległość z domu do parku = 12 km, całkowity czas od 09:00 do 10:15 = 1.25 godziny, średnia prędkość = 12 ÷ 1.25 = 9.6 km/h (program HK wymaga wliczenia czasu postoju do całkowitego czasu przy obliczaniu średniej prędkości!);\n(c) Odległość powrotna = 12 km, czas od 10:45 do 11:45 = 1 godzina, prędkość = 12 ÷ 1 = 12 km/h. | Zasady oceniania: Odjęcie czasu postoju w (b) i podzielenie przez 1 godzinę, co daje 12 km/h, daje 0 punktów!","fill","Wykres podróży: poziomy odcinek oznacza postój; średnia prędkość MUSI uwzględniać czas postoju!",{"kind":"travel_graph","title":"Wykres podróży pana Chana (dom i park)","points":[["09:00",0],["09:30",6],["09:45",6],["10:15",12],["10:45",12],["11:45",0]]}],[2,"Gepard biegnie z prędkością 25 m/s, a samochód osobowy jedzie z prędkością 80 km/h. Które z nich jest szybsze? (Gepard / Samochód osobowy) ______, a różnica w pokonywanej przez nie odległości na godzinę wynosi ______ km.","Gepard, 10",[],"Zamień 25 m/s na km/h: 25 m na sekundę oznacza, że w ciągu 1 godziny (3600 sekund) przebiegnie 25 × 3600 = 90 000 m = 90 km/h; 90 > 80, więc gepard jest szybszy o 90 - 80 = 10 km na godzinę. | Zasady oceniania: 1 punkt za każdą lukę; szybki przelicznik to × 3.6 (25 × 3.6 = 90 km/h).","fill","Zamiana jednostek między m/s a km/h w celu porównania prędkości",null],[2,"Odległość z domu do Tsing Yi wynosi 36 km. Jeśli pan Luk jedzie ze średnią prędkością 50 km/h bez zatrzymywania się, czy może dotrzeć do Tsing Yi w ciągu 40 minut? Wyjaśnij dlaczego.","Nie, ponieważ w 40 minut (2/3 godziny) może przejechać co najwyżej 50 × 2/3 = 33 1/3 km, co jest mniej niż 36 km (lub potrzebuje 36 ÷ 50 = 0.72 godziny = 43.2 minuty > 40 minut)",[],"40 minut = 40/60 = 2/3 godziny; maksymalna droga = 50 × 2/3 = 33 1/3 km < 36 km, więc nie może. | Zasady oceniania: Wniosek i uzasadnienie matematyczne muszą być spójne dla uzyskania pełnej liczby punktów.","fill","Pytanie otwarte z wyjaśnieniem: 'Czy może dotrzeć w ciągu 40 minut? Dlaczego?'",null],[3,"Rowerzysta jedzie z Miasta A do Miasta B, które jest oddalone o 24 km. Jego prędkość pod górę w tamtą stronę wynosi 12 km/h, a prędkość z góry w drodze powrotnej wynosi 24 km/h. Jaka jest jego średnia prędkość w km/h na CAŁEJ trasie w obie strony?","16 km/h",[],"Czas w tamtą stronę = 24 ÷ 12 = 2 (godziny); czas powrotu = 24 ÷ 24 = 1 (godzina);\nŁączna droga w obie strony = 24 × 2 = 48 (km), łączny czas = 2 + 1 = 3 (godziny);\nŚrednia prędkość na całej trasie = 48 ÷ 3 = 16 (km/h)!\nOdpowiedź: Jego średnia prędkość na całej trasie w obie strony wynosi 16 km/h. | Zasady oceniania: Najsłynniejsza pułapka egzaminacyjna w HK: obliczenie średniej arytmetycznej (12 + 24) ÷ 2 = 18 km/h daje 0 punktów!","word","Wielka pułapka egzaminacyjna: średnia prędkość w obie strony NIE jest średnią arytmetyczną obu prędkości!",null],[3,"Miasto A i Miasto B są oddalone od siebie o 150 km. O 9:00 rano ciężarówka (prędkość 55 km/h) wyjeżdża z Miasta A, a w tym samym czasie samochód osobowy (prędkość 70 km/h) wyjeżdża z Miasta B, jadąc naprzeciw siebie. Spotkają się o ______:______ rano.","10:12",[],"Łączna prędkość = 55 + 70 = 125 km/h; czas do spotkania = 150 ÷ 125 = 1.2 godziny = 1 godzina 12 minut; 9:00 rano + 1 godzina 12 minut = 10:12 rano. | Zasady oceniania: Wszystkie części muszą być poprawne; 0.2 godziny = 12 minut (nigdy nie pisz 20 minut!).","fill","Zadanie na spotkanie przy ruchu naprzeciw siebie (całkowita odległość ÷ suma prędkości)",null],[1,"Wai Hung przyszedł do szkoły o 7:55 rano i wyszedł ze szkoły o 3:30 po południu. Przebywał w szkole łącznie przez ______ godzin ______ minut. (Wszystkie luki muszą być poprawne)","7, 35",[],"3:30 po południu = 15:30; 15:30 - 07:55 = 7 godzin 35 minut. | Zasady oceniania: Wszystkie luki muszą być poprawne, aby uzyskać punkty.","fill","Obliczanie czasu spędzonego w szkole od rana do popołudnia",null],[2,"Mama zaczęła ładować telefon komórkowy o 8:27 wieczorem. Kiedy sprawdziła telefon o 11:03 wieczorem tego samego dnia, okazało się, że jest już W PEŁNI naładowany. Który z poniższych czasów MÓGŁ być rzeczywistym czasem potrzebnym na naładowanie telefonu?","2 godziny 31 minut",["2 godziny 42 minuty","3 godziny 06 minut","3 godziny 24 minuty"],"Od 8:27 wieczorem do 11:03 wieczorem mija 2 godziny 36 minut; ponieważ telefon był już w pełni naładowany w chwili sprawdzenia, rzeczywisty czas ładowania musi wynosić ≤ 2 godziny 36 minut, więc możliwy jest tylko czas 2 godziny 31 minut! | Zasady oceniania: Pełna liczba punktów za wybranie 2 godziny 31 minut; sprytne zadanie z życia codziennego w HK na logiczne myślenie o czasie!","mc","Logiczne rozumowanie o czasie: rzeczywisty czas ładowania musi być mniejszy lub równy czasowi, który upłynął",null]],"MATH-P6-05-EQUATION2":[[1,"Rozwiąż równanie: 5r - 10.2 = 3.3, r = ______.","2.7",[],"5r = 3.3 + 10.2 = 13.5; r = 13.5 ÷ 5 = 2.7. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Równanie dwukrokowe z ułamkami dziesiętnymi",null],[1,"Rozwiąż równanie: p / 5 - 8.1 = 1.4, p = ______.","47.5",[],"p / 5 = 1.4 + 8.1 = 9.5; p = 9.5 × 5 = 47.5. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Równanie dziesiętne z dzieleniem",null],[1,"Rozwiąż poniższe równania: (a) M × 15% = 6, M = ______; (b) k × 120% + 6 = 66, k = ______.","(a) 40; (b) 50",[],"(a) M = 6 ÷ 0.15 = 40; (b) 1.2k = 60, k = 60 ÷ 1.2 = 50. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Równania jednokrokowe i dwukrokowe z procentami",null],[1,"Rozwiąż równanie: (B - 100) × 70% = 350, B = ______.","600",[],"B - 100 = 350 ÷ 0.7 = 500; B = 500 + 100 = 600. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Równanie procentowe z nawiasami",null],[1,"Rozwiąż równanie: (57 - T) / 3 = 9, T = ______.","30",[],"57 - T = 9 × 3 = 27; T = 57 - 27 = 30. | Zasady oceniania: Częsty błąd ze znakiem daje 57 + 27 = 84 (0 punktów).","fill","Równanie ułamkowe, w którym niewiadoma jest odjemnikiem",null],[1,"Rozwiąż równanie: 7(w + 14.5) / 5 = 28, w = ______.","5.5",[],"7(w + 14.5) = 28 × 5 = 140; w + 14.5 = 140 ÷ 7 = 20; w = 20 - 14.5 = 5.5. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Równanie ułamkowe z nawiasem i stałą dziesiętną",null],[1,"Rozwiąż równanie: 3w - 24/25 = 45, w = ?","15.32",["15.33","15.34","16.57"],"24/25 = 0.96; 3w = 45 + 0.96 = 45.96; w = 45.96 ÷ 3 = 15.32. | Zasady oceniania: Pełna liczba punktów za wybranie 15.32.","mc","Rozwiązywanie równania z ułamkiem zwykłym zamienionym na dziesiętny (24/25 = 0.96)",null],[1,"Paczka skarpetek zawiera 3 pary i pierwotnie kosztuje $30 za paczkę. Po rabacie każda paczka kosztuje $k, co daje średnią cenę $6 za parę. Które z poniższych równań można wykorzystać do obliczenia ceny po rabacie k za każdą paczkę skarpetek?","k / 3 = 6",["30 - k = 6","3k = 6","6k = 30"],"Pierwotna cena $30 to dane rozpraszające; każda paczka po rabacie kosztuje $k za 3 pary, więc średnia cena za parę to k / 3 = 6. | Zasady oceniania: Pełna liczba punktów za wybranie k / 3 = 6.","mc","Wybór poprawnego równania z pominięciem zbędnej ceny pierwotnej",null],[1,"Każdy zeszyt kosztuje $23.5, a każdy ołówek kosztuje $4.5. Siu Chun kupił 1 zeszyt i kilka ołówków, płacąc łącznie $50.5. Ile ołówków kupił Siu Chun? (Należy rozwiązać za pomocą równania)","6 ołówków",[],"Niech y oznacza liczbę ołówków kupionych przez Siu Chuna.\n23.5 + 4.5y = 50.5\n4.5y = 27\ny = 6\nOdpowiedź: Siu Chun kupił 6 ołówków. | Zasady oceniania: Należy wprowadzić niewiadomą i ułożyć równanie; metoda arytmetyczna daje 0 punktów.","word","Zadanie tekstowe za pomocą równania: 1 zeszyt i kilka ołówków",null],[1,"W kinie liczba widzów płci męskiej stanowi 125% liczby widzów płci żeńskiej. Wiedząc, że na sali jest 120 mężczyzn, oblicz, ile kobiet jest na sali w tym kinie. (Należy rozwiązać za pomocą równania)","96 osób",[],"Niech x oznacza liczbę kobiet na sali w kinie.\n125% x = 120\n1.25x = 120\nx = 96\nOdpowiedź: W kinie jest 96 widzów płci żeńskiej. | Zasady oceniania: Należy wprowadzić niewiadomą i ułożyć równanie; błędne obliczenie 120 × 125% = 150 daje 0 punktów.","word","Odwrotne równanie procentowe: liczba mężczyzn stanowi 125% liczby kobiet",null],[2,"Jeśli 2(R + 8) / 5 = 8, jaka jest wartość '1.5R'?","18",["12","32","48"],"Najpierw oblicz R: 2(R + 8) = 40 → R + 8 = 20 → R = 12;\nPytanie dotyczy 1.5R = 1.5 × 12 = 18! | Zasady oceniania: Pełna liczba punktów za wybranie 18; wielu uczniów zatrzymuje się po obliczeniu R = 12 i wybiera 12!","mc","Oblicz R, a potem podstaw, aby znaleźć 1.5R (dwukrokowa pułapka!)",null],[2,"Młodsza siostra miała pierwotnie Y cukierków. Dała 2/3 z nich młodszemu bratu, a następnie zjadła 3 z pozostałych cukierków. Zapisz liczbę cukierków, które jej zostały, w najprostszej postaci algebraicznej: ______ cukierków.","Y / 3 - 3 (lub 1/3 Y - 3)",[],"Po oddaniu 2/3 zostaje 1 - 2/3 = 1/3, czyli Y/3 cukierków; po zjedzeniu kolejnych 3 zostaje Y/3 - 3 cukierków. | Zasady oceniania: Napisanie 2Y/3 - 3 (użycie oddanej ilości zamiast pozostałej) daje 0 punktów!","fill","Dwukrokowe wyrażenie algebraiczne z resztą ułamkową (oddanie 2/3 pozostawia 1/3!)",null],[2,"Górna podstawa trapezu ma długość 5 cm, dolna podstawa jest 1.5 razy dłuższa od górnej podstawy, a pole trapezu wynosi 37.5 cm². Ile wynosi wysokość tego trapezu w cm? (Należy rozwiązać za pomocą równania)","6 cm",[],"Dolna podstawa = 5 × 1.5 = 7.5 cm; niech h cm oznacza wysokość trapezu.\n(5 + 7.5) × h ÷ 2 = 37.5\n12.5h = 75\nh = 6\nOdpowiedź: Wysokość tego trapezu wynosi 6 cm. | Zasady oceniania: Należy rozwiązać za pomocą równania; odejmij punkty za zapomnienie o pomnożeniu przez 2.","word","Geometria z równaniem: oblicz wysokość trapezu, gdy dolna podstawa to 1.5× górnej podstawy",null],[2,"Siu Ming ma $P. Dzieli pieniądze po równo na trzy części, jedną część daje młodszemu bratu, dwie części zachowuje dla siebie, a ze swojej części wydaje $50 na owoce. Które wyrażenie algebraiczne przedstawia kwotę pieniędzy, jaka została Siu Mingowi?","2P/3 - 50",["3P/2 - 50","P/3 - 50","(2P - 50)/3"],"Zachowuje 2/3 z P, czyli $2P/3, a następnie odejmuje $50, otrzymując 2P/3 - 50. | Zasady oceniania: Pełna liczba punktów za wybranie 2P/3 - 50.","mc","Wyrażenie algebraiczne dla podziału na części i wydatku (2P/3 - 50)",null],[3,"Dane jest równanie 67 = 7.7 + (★ / 11) ÷ (5 / 11). Jaka jest wartość ★?","296.5",["373.5","343.5","303"],"Najpierw uprość (★/11) ÷ (5/11) = ★/5;\n★/5 = 67 - 7.7 = 59.3;\n★ = 59.3 × 5 = 296.5! | Zasady oceniania: Pełna liczba punktów za wybranie 296.5; skrócenie mianownika 11 jest kluczowym krokiem.","mc","Mieszane równanie dziesiętno-ułamkowe z dzieleniem w celu znalezienia nieznanego symbolu",null],[3,"Przychód sklepu z zabawkami w tym roku wzrósł o 25% w porównaniu z zeszłym rokiem. Jego przychód w tym roku wynosi $150 000. Jaki był jego przychód w zeszłym roku? (Należy rozwiązać za pomocą równania)","$120 000",[],"Niech $x oznacza przychód w zeszłym roku.\nx × (1 + 25%) = 150 000\n1.25x = 150 000\nx = 120 000\nOdpowiedź: Jego przychód w zeszłym roku wynosił $120 000. | Zasady oceniania: Błędne obliczenie 150 000 × (1 - 25%) = $112 500 daje 0 punktów!","word","Odwrotny wzrost procentowy za pomocą równania łączącego wyrazy podobne (x + 25%x = 1.25x)",null],[1,"Rozwiąż równanie: 1.8E + 1.2 = 10.2, E = ______.","5",[],"1.8E = 10.2 - 1.2 = 9; E = 9 ÷ 1.8 = 5. Sprawdzenie: 1.8 × 5 + 1.2 = 9 + 1.2 = 10.2. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Rozwiąż dwukrokowe równanie dziesiętne i sprawdź wynik",null]],"MATH-P6-15-AVERAGE":[[1,"(a) Oblicz średnią liczb 33, 34, 35, 36 i 37: ______; (b) Oblicz średnią liczb 24, 26, 28 i 30: ______.","(a) 35; (b) 27",[],"Średnia ciągu arytmetycznego jest równa (pierwsza + ostatnia) ÷ 2: (a) (33 + 37) ÷ 2 = 35; (b) (24 + 30) ÷ 2 = 27. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Szybka średnia liczb równomiernie rozłożonych (wartość środkowa jest średnią)",null],[2,"(a) Oblicz średnią liczb 11, 17, 12, 0, 14 i 6: ______; (b) Oblicz średnią liczb 86, 90, 0 i 76: ______.","(a) 10; (b) 63",[],"(a) Jest 6 liczb (0 MUSI być policzone!): (11 + 17 + 12 + 0 + 14 + 6) ÷ 6 = 60 ÷ 6 = 10;\n(b) Są 4 liczby: (86 + 90 + 0 + 76) ÷ 4 = 252 ÷ 4 = 63. | Zasady oceniania: Pominięcie 0 w liczebności (dzielenie przez 5 lub 3) daje 0 punktów!","fill","Czerwona linia średniej na egzaminach w HK: '0' MUSI być uwzględnione w liczebności (mianowniku)!",null],[1,"Oblicz średnią następujących sześciu liczb: 22, 0, 5.5, 5.5, 9, 9. Średnia wynosi ______.","8.5",[],"Suma = 22 + 0 + 5.5 + 5.5 + 9 + 9 = 51; średnia = 51 ÷ 6 = 8.5. | Zasady oceniania: Zignorowanie 0 i podzielenie przez 5 daje 10.2 (0 punktów).","fill","Średnia ułamków dziesiętnych z uwzględnieniem 0 w mianowniku",null],[1,"Średnia ocen Siu Ling z pięciu dyktand z angielskiego wynosi 89 punktów. Jej wyniki z pierwszych czterech dyktand to 82, 95, 92 i 86. Ile punktów zdobyła w piątym dyktandzie?","90 punktów",[],"Wynik z piątego dyktanda: 89 × 5 - (82 + 95 + 92 + 86) = 445 - 355 = 90 (punktów)\nOdpowiedź: W piątym dyktandzie zdobyła 90 punktów. | Zasady oceniania: Wymagany pełny zapis poziomy obliczeń, kolejne kroki oraz zdanie końcowe.","word","Oblicz piąty wynik na podstawie średniej pięciu wyników i pierwszych czterech wyników",null],[1,"W pewnej społeczności mieszka 3765 starszych mieszkańców, a ich średnia wieku wynosi 65 lat. Zakładając, że wszyscy 3765 mieszkańcy nadal będą mieszkać w tej społeczności za rok, jak zmieni się ich średnia wieku?","Wzrośnie o 1 rok",["Pozostanie bez zmian","Zmniejszy się o 1 rok","Nie można obliczyć"],"Każdy staje się o 1 rok starszy, więc dodanie 1 do każdej wartości zwiększa średnią o 1 rok (do 66 lat), niezależnie od łącznej liczby 3765. | Zasady oceniania: Pełna liczba punktów za wybranie Wzrośnie o 1 rok.","mc","Własność przesunięcia średniej (dodanie 1 do wszystkich wartości dodaje 1 do średniej)",null],[2,"Średni wzrost sześciu uczniów wynosi 170 cm. Wzrost pięciu z nich to 150 cm, 165 cm, 165 cm, 175 cm i 175 cm. Jaka jest różnica wzrostu w cm między najwyższym a najniższym z tych sześciu uczniów?","40 cm",[],"Wzrost 6. ucznia = 170 × 6 - (150 + 165 + 165 + 175 + 175) = 1020 - 830 = 190 (cm) (najwyższy!)\nRóżnica między najwyższym a najniższym: 190 - 150 = 40 (cm)\nOdpowiedź: Różnica wzrostu między najwyższym a najniższym uczniem wynosi 40 cm. | Zasady oceniania: Po obliczeniu wzrostu 6. ucznia (190 cm) nie zapomnij odjąć wzrostu najniższego (150 cm)!","word","Znajdź wzrost 6. ucznia, a potem oblicz rozstęp (najwyższy minus najniższy)",null],[2,"Średnia 9 liczb wynosi 1.5. Trzy z tych liczb są równe 2, kolejne cztery liczby są równe 1.2, a jedna liczba wynosi 0. Ostatnia pozostała liczba to ______.","2.7",[],"Suma wszystkich 9 liczb = 1.5 × 9 = 13.5; suma 8 znanych liczb = 2 × 3 + 1.2 × 4 + 0 = 6 + 4.8 = 10.8; pozostała liczba = 13.5 - 10.8 = 2.7. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Odejmij sumę 8 zgrupowanych liczb (łącznie z 0) od sumy 9 liczb, aby znaleźć ostatnią",null],[2,"Średnie dzienne wydatki starszego brata od poniedziałku do piątku wynoszą $85. Wydał $55 w poniedziałek, $79 w środę i $205 w piątek, a jego wydatki w czwartek były o $12 większe niż we wtorek.\n(a) Jego wydatki we wtorek wynosiły $______; (b) Jego wydatki w czwartek wynosiły $______.","(a) 37; (b) 49",[],"Łączne wydatki z 5 dni = 85 × 5 = $425; wtorek + czwartek = 425 - (55 + 79 + 205) = $86;\nMetoda sumy i różnicy: wtorek = (86 - 12) ÷ 2 = $37; czwartek = 37 + 12 = $49. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Użyj średniej z 5 dni oraz warunku sumy i różnicy (czwartek o $12 więcej niż wtorek), aby wyznaczyć oba dni",null],[2,"Kieszonkowe sześciorga przyjaciół wynosi: Siu Ming $35, Siu Mei $50, Siu Keung $43, Tai Keung $27, Ah Wai $38 i Siu Wah (nieznane). Jeśli średnie kieszonkowe sześciorga przyjaciół wynosi WIĘCEJ niż $43 i MNIEJ niż $50, ile kieszonkowego może mieć Siu Wah?","$79",["$52","$115","$150"],"Suma dla 5 znanych przyjaciół = 35 + 50 + 43 + 27 + 38 = $193;\nSuma dla całej 6 musi mieścić się między 43 × 6 = $258 a 50 × 6 = $300;\nSiu Wah musi mieć między 258 - 193 = $65 a 300 - 193 = $107, więc pasuje tylko $79! | Zasady oceniania: Pełna liczba punktów za wybranie $79.","mc","Obliczanie wstecz z przedziału średniej (między $43 a $50), aby znaleźć możliwą 6. wartość",null],[1,"Wyniki sprawdzianu siedmiu uczniów to: 50, 63, 72, 41, 59, 0 i 33. Oblicz średni wynik tych siedmiu uczniów (podaj wynik jako liczbę mieszaną w najprostszej postaci): ______ punktów.","45 3/7",[],"Łączna liczba punktów = 50 + 63 + 72 + 41 + 59 + 0 + 33 = 318; podziel przez 7 (trzeba policzyć 0 punktów!): 318 ÷ 7 = 45 3/7 punktu. | Zasady oceniania: Pominięcie 0 i podzielenie przez 6, dające 53 punkty, daje 0 punktów!","fill","Nieskończona dziesiętnie średnia zapisana jako najprostsza liczba mieszana (z uwzględnieniem 0)",null],[3,"Chór liczy 42 członków, a ich ogólna średnia wieku wynosi 12.4 roku. Wiedząc, że jest w nim 30 chłopców o średniej wieku 12 lat, oblicz średnią wieku dziewcząt.","13.4 roku",[],"Łączny wiek wszystkich członków = 12.4 × 42 = 520.8 (lat);\nŁączny wiek chłopców = 12 × 30 = 360 (lat);\nLiczba dziewcząt = 42 - 30 = 12;\nŚrednia wieku dziewcząt = (520.8 - 360) ÷ 12 = 160.8 ÷ 12 = 13.4 (roku)\nOdpowiedź: Średnia wieku dziewcząt wynosi 13.4 roku. | Zasady oceniania: Nigdy nie obliczaj 12.4 × 2 - 12 = 12.8 (ignorując nierówne liczebności grup!), 0 punktów!","word","Zaawansowana średnia ważona: oblicz średnią wieku dziewcząt ze średniej łącznej i średniej chłopców",null],[3,"Miesięczny dochód taty od stycznia do czerwca wynosił: $30 050, $21 670, $22 690, $15 730, $30 000 i $42 000. Aby podnieść średni miesięczny dochód za pierwszą połowę roku do $30 000 (pozostawiając pozostałe pięć miesięcy bez zmian), dochód z kwietnia musi zostać zmieniony na $______.","33 590",[],"Docelowy łączny dochód za 6 miesięcy = 30 000 × 6 = $180 000; suma pozostałych pięciu miesięcy = 30050 + 21670 + 22690 + 30000 + 42000 = $146 410;\nDochód za kwiecień musi zostać zmieniony na 180 000 - 146 410 = $33 590. | Zasady oceniania: Zauważ, że pytanie brzmi 'zmieniony na', a nie 'zwiększony o' (wzrost wyniósłby $17 860).","fill","Obliczanie wstecz z docelowej średniej ($30 000), aby skorygować dochód jednego miesiąca",null],[2,"Piekarnia sprzedaje pół tuzina tartaletek jajecznych za $25.20, a każdą tartaletkę owocową za $12.80.\n(a) Średnio każda tartaletka jajeczna jest o $______ tańsza od każdej tartaletki owocowej;\n(b) Dziś tartaletki owocowe są w ofercie 'Kup 3, 1 gratis'. Mama chce 8 tartaletek owocowych i płaci $100. Powinna otrzymać $______ reszty.","(a) 8.6; (b) 23.2",[],"(a) Pół tuzina = 6 tartaletek, więc każda tartaletka jajeczna kosztuje 25.2 ÷ 6 = $4.2; tańsza o 12.8 - 4.2 = $8.6.\n(b) 'Kup 3, 1 gratis' (4 tartaletki w zestawie, płacisz za 3), więc 8 tartaletek wymaga 2 zestawów, płacąc za 6 tartaletek: 12.8 × 6 = $76.8; reszta = 100 - 76.8 = $23.2. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Cena jednostkowa z pół tuzina + obliczanie reszty przy ofercie 'Kup 3, 1 gratis'",null]],"MATH-P6-17-PIECHART":[[1,"Na podstawie wykresu kołowego przedstawiającego 'Ulubiony kolor tła gazetki ściennej 120 uczniów z rocznika': Czerwony 30%, Niebieski 25%, Żółty 20%, Zielony 20%, Inne 5%.\n(a) ______ uczniów wybrało Czerwony;\n(b) O ______ więcej uczniów wybrało Niebieski niż Inne.","(a) 36; (b) 24",[],"(a) 120 × 30% = 36 uczniów; (b) 120 × (25% - 5%) = 120 × 20% = 24 uczniów. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Mnożenie procentów z wykresu kołowego przez całkowitą liczbę uczniów",{"kind":"pie_chart","title":"Ulubiony kolor tła gazetki ściennej (120 uczniów)","total":120,"slices":[{"label":"Czerwony","pct":30},{"label":"Niebieski","pct":25},{"label":"Żółty","pct":20},{"label":"Zielony","pct":20},{"label":"Inne","pct":5}]}],[2,"Przeanalizuj wykres kołowy przedstawiający 'Jak 180 uczniów dojeżdża do szkoły' (oznaczony kątami środkowymi): Metro 144°, Autobus 90°, Autobus szkolny 72°, Pieszo 54°.\n(a) Uczniowie dojeżdżający metrem stanowią ______ % wszystkich uczniów;\n(b) ______ uczniów jeździ autobusem szkolnym.","(a) 40; (b) 36",[],"(a) (144° / 360°) × 100% = 40%; (b) 180 × (72° / 360°) = 180 × 1/5 = 36 uczniów. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Obliczanie procentów i liczebności na podstawie kątów środkowych (360°) na wykresie kołowym",{"kind":"pie_chart_angles","title":"Jak uczniowie dojeżdżają do szkoły","total":180,"slices":[{"label":"Metro","deg":144},{"label":"Autobus","deg":90},{"label":"Autobus szkolny","deg":72},{"label":"Pieszo","deg":54}]}]],"MATH-P6-16-LINEDESC":[[1,"Na podstawie wykresu liniowego 'Miesięczne zużycie prądu rodziny Tang w ciągu ostatnich 6 miesięcy' (oś pionowa: 1 duża jednostka = 50 jednostek, podzielona na 5 małych jednostek): Sty 240, Lut 210, Mar 210, Kwi 260, Maj 320, Cze 380 jednostek.\n(a) Każda mała jednostka na osi pionowej oznacza ______ jednostek;\n(b) Zużycie prądu było takie samo w miesiącach ______ i ______;\n(c) Największy wzrost między dwoma kolejnymi miesiącami nastąpił od ______ do ______ (wzrost o ______ jednostek).","(a) 10; (b) Lut, Mar; (c) Kwi do Maj (lub Maj do Cze, w obu przypadkach 60 jednostek)",[],"(a) 50 ÷ 5 = 10 jednostek; (b) W Lut i Mar zużycie wynosi po 210 jednostek (odcinek poziomy); (c) Zarówno Kwi→Maj, jak i Maj→Cze wzrosły o 60 jednostek (najwięcej). | Zasady oceniania: (a) 1 punkt; (b) oba poprawnie 1 punkt; (c) akceptowane zarówno Kwi do Maj, jak i Maj do Cze z 60 jednostkami.","fill","Odczytywanie dużych/małych podziałek siatki i trendów na wykresie liniowym",{"kind":"line_chart","title":"Miesięczne zużycie prądu rodziny Tang (jednostki)","majorStep":50,"minorStep":10,"items":[{"label":"Sty","value":240},{"label":"Lut","value":210},{"label":"Mar","value":210},{"label":"Kwi","value":260},{"label":"Maj","value":320},{"label":"Cze","value":380}]}],[1,"Na podstawie wykresu liniowego 'Zużycie jednorazowych pałeczek w restauracji w drugiej połowie roku' (jednostka: tysiące par): Lip 28, Sie 32, Wrz 26, Paź 38, Lis 20, Gru 16.\n(a) Restauracja zużyła łącznie ______ par jednorazowych pałeczek w drugiej połowie roku;\n(b) Zużycie w październiku stanowiło ______ całkowitego zużycia w drugiej połowie roku (podaj wynik jako ułamek w najprostszej postaci).","(a) 160 000; (b) 19/80",[],"(a) (28 + 32 + 26 + 38 + 20 + 16) × 1000 = 160 000 par; (b) 38/160 = 19/80. | Zasady oceniania: Zapomnienie o pomnożeniu przez 'tysiące par' w (a) i wpisanie 160 daje 0 punktów!","fill","Wykres liniowy z dużą jednostką skali (tysiące par): łączna suma i najprostszy ułamek",{"kind":"line_chart","title":"Zużycie jednorazowych pałeczek w restauracji (tys. par)","majorStep":10,"minorStep":2,"items":[{"label":"Lip","value":28},{"label":"Sie","value":32},{"label":"Wrz","value":26},{"label":"Paź","value":38},{"label":"Lis","value":20},{"label":"Gru","value":16}]}],[1,"W zeszłym roku wydawnictwo opublikowało książki z różnych przedmiotów: Język chiński 8000 egzemplarzy, Język angielski 6500 egzemplarzy, Muzyka 2000 egzemplarzy, Informatyka 4500 egzemplarzy.\n(a) Liczba książek do muzyki wydanych w zeszłym roku stanowiła ______ % liczby książek do języka chińskiego;\n(b) W pierwszej połowie tego roku liczba wydanych książek do matematyki stanowiła 40% zeszłorocznych książek do języka angielskiego, czyli ______ egzemplarzy.","(a) 25; (b) 2600",[],"(a) 2000 ÷ 8000 × 100% = 25%; (b) 6500 × 40% = 2600 egzemplarzy. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Dane z wykresu statystycznego połączone z obliczeniami procentowymi",null],[1,"W zeszłym tygodniu restauracja hotpot sprzedała następujące składniki: Mięso 944 talerze, Pulpety 632 talerze, Warzywa 698 talerzy, Pierożki 377 talerzy. Zaokrąglij każdą liczbę najpierw do najbliższej SETKI: Warzywa ≈ ______ talerzy, Pierożki ≈ ______ talerzy.","700, 400",[],"Liczba 698 ma cyfrę dziesiątek 9, więc zaokrągla się w górę do 700; 377 ma cyfrę dziesiątek 7, więc zaokrągla się w górę do 400. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Zaokrąglanie danych statystycznych do najbliższej setki",null]],"MATH-P6-11-PROTRACTOR":[[1,"1 kąt pełny = ______ ° = ______ kąty półpełne = ______ kąty proste.","360, 2, 4",[],"Kąt pełny = 360°, kąt półpełny = 180°, kąt prosty = 90°; 360 ÷ 180 = 2, 360 ÷ 90 = 4. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Zależność między kątem pełnym, kątem półpełnym i kątem prostym",null],[1,"Która z poniższych miar kątów to KĄT WKLĘSŁY?","245°",["90°","175°","180°"],"Kąt wklęsły jest większy niż 180° i mniejszy niż 360° (180° to kąt półpełny; 175° to kąt rozwarty), więc 245° to kąt wklęsły. | Zasady oceniania: Pełna liczba punktów za wybranie 245°.","mc","Definicja kąta wklęsłego (między 180° a 360°)",null],[1,"Za pomocą kątomierza zmierzono wewnętrzny kąt rozwarty PQR i wynosi on 115°. Jaka jest miara KĄTA WKLĘSŁEGO PQR? ______ °.","245",[],"Kąt wklęsły PQR = 360° - 115° = 245°. | Zasady oceniania: Wpisanie kąta wewnętrznego 115° daje 0 punktów.","fill","Sprytny sposób mierzenia kąta wklęsłego: 360° minus kąt wewnętrzny",{"kind":"reflex_angle_measure","innerDeg":115,"reflexDeg":245,"label":"PQR"}],[1,"Cheuk On stoi twarzą na południowy wschód. Po obrocie o 270° w lewo będzie stał twarzą na ______.","południowy zachód",[],"Obrót o 270° w lewo (przeciwnie do ruchu wskazówek zegara) to to samo co obrót o 90° w prawo (zgodnie z ruchem wskazówek zegara); obrót o 90° zgodnie z ruchem wskazówek zegara z południowego wschodu daje południowy zachód. | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Obrót o 270° w lewo (przeciwnie do ruchu wskazówek zegara) równa się obrotowi o 90° w prawo (zgodnie z ruchem wskazówek zegara)",null]],"MATH-P6-14-ROTSYM":[[1,"(a) Pięciokąt foremny ma ______ osi symetrii; (b) Sześciokąt foremny ma ______ osi symetrii; (c) Koło ma ______ osi symetrii.","(a) 5; (b) 6; (c) nieskończenie wiele",[],"Wielokąt foremny o n bokach ma n osi symetrii; każda prosta przechodząca przez środek koła jest jego osią symetrii, więc koło ma ich nieskończenie wiele. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Liczba osi symetrii wielokątów foremnych i koła",null],[2,"Wewnątrz prostokąta narysowano krzywą linię od lewego dolnego rogu do prawego górnego rogu, dzielącą prostokąt na górny lewy obszar X oraz dolny prawy obszar Y. Które z poniższych stwierdzeń jest poprawne?","X i Y mają taki sam obwód",["Obwód X jest krótszy niż obwód Y","Obwód X jest dłuższy niż obwód Y","Nie można porównać"],"Obwód X = 1 długość + 1 szerokość + wspólna krzywa; Obwód Y = 1 długość + 1 szerokość + dokładnie ta sama wspólna krzywa! Zatem X i Y mają równe obwody (mimo że ich pola są różne). | Zasady oceniania: Pełna liczba punktów za wybranie X i Y mają taki sam obwód; uczniowie często dają się zmylić wizualnie przez różne pola!","mc","Prostokąt podzielony krzywą od lewego dolnego do prawego górnego rogu: X i Y mają równe obwody!",{"kind":"rect_split_curve_perim","parts":["X","Y"]}]],"MATH-P6-13-CROSSSEC":[[1,"W graniastosłupie sześciokątnym liczba krawędzi jest ______ razy większa od liczby wierzchołków (podaj wynik jako ułamek dziesiętny lub ułamek zwykły).","1.5 (lub 1 1/2)",[],"Graniastosłup sześciokątny ma 18 krawędzi i 12 wierzchołków; 18 ÷ 12 = 1.5 raza (dla dowolnego graniastosłupa n-kątnego 3n ÷ 2n = 1.5 raza!). | Zasady oceniania: Pełna liczba punktów za poprawną odpowiedź.","fill","Stosunek liczby krawędzi do wierzchołków w graniastosłupie sześciokątnym (18 ÷ 12 = 1.5 raza)",null],[1,"Która figura 3-D ma dokładnie 10 ścian, 18 krawędzi i 10 wierzchołków? ______.","ostrosłup dziewięciokątny",[],"Liczba wierzchołków = liczba ścian = 10, więc jest to ostrosłup o podstawie (10 - 1) = 9-kąta (ostrosłup dziewięciokątny); sprawdzenie krawędzi = 2 × 9 = 18, co się zgadza. | Zasady oceniania: Należy wyraźnie podać 'ostrosłup dziewięciokątny' (lub 'ostrosłup o podstawie 9-kąta').","fill","Rozpoznawanie ostrosłupa dziewięciokątnego na podstawie 10 ścian, 18 krawędzi i 10 wierzchołków",null],[1,"Walec ma łącznie ______ ścian, w tym ______ płaskie ściany oraz ______ zakrzywioną powierzchnię.","3, 2, 1",[],"Walec ma 2 płaskie ściany w kształcie koła (górną i dolną) oraz 1 zakrzywioną powierzchnię boczną, co daje łącznie 3 ściany. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Ściany walca (2 płaskie ściany + 1 zakrzywiona powierzchnia = 3 ściany)",null],[2,"Zgodnie z programem nauczania matematyki w Hongkongu sześcian jest szczególnym rodzajem prostopadłościanu. Dlatego prostopadłościan może mieć CO NAJWYŻEJ ______ kwadratowych ścian; jeśli prostopadłościan NIE jest sześcianem, może mieć co najwyżej ______ kwadratowe ściany.","6, 2",[],"Ponieważ sześcian jest szczególnym prostopadłościanem, prostopadłościan może mieć do 6 kwadratowych ścian; jeśli nie jest sześcianem, jedna para przeciwległych ścian może być kwadratami (2 ściany), podczas gdy pozostałe 4 ściany boczne muszą być prostokątami niebędącymi kwadratami. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Definicja inkluzywna w HK: sześcian jest prostopadłościanem, więc prostopadłościan ma co najwyżej 6 kwadratowych ścian!",null],[2,"Model graniastosłupa trójkątnego (6 plastikowych kulek, 9 patyczków) oraz model ostrosłupa czworokątnego (5 plastikowych kulek, 8 patyczków) zostały rozłożone na części. Materiały połączono, aby zbudować ostrosłup ośmiokątny. Na koniec zostanie ______ plastikowych kulek i ______ patyczek.","2, 1",[],"Łączne materiały: 6 + 5 = 11 kulek, 9 + 8 = 17 patyczków;\nOstrosłup ośmiokątny potrzebuje 8 + 1 = 9 kulek oraz 8 × 2 = 16 patyczków;\nPozostanie: 11 - 9 = 2 kulki oraz 17 - 16 = 1 patyczek. | Zasady oceniania: 1 punkt za każdą lukę.","fill","Rozkładanie dwóch modeli szkieletowych 3-D (graniastosłup trójkątny + ostrosłup czworokątny) w celu zbudowania ostrosłupa ośmiokątnego",null],[3,"Siatkę sześcianu typu '1-4-1' (4 kwadraty wszerz, 3 kwadraty wzdłuż) należy wyciąć z prostokątnego arkusza kartonu o długości 1 m i szerokości 60 cm. Jaka jest maksymalna możliwa długość boku w cm sześcianu złożonego z tej siatki? ______ cm.","20",[],"1 m = 100 cm;\nDopasowanie 4 kwadratów wzdłuż długości: każdy kwadrat może mieć co najwyżej 100 ÷ 4 = 25 cm;\nDopasowanie 3 kwadratów wzdłuż szerokości: każdy kwadrat może mieć co najwyżej 60 ÷ 3 = 20 cm;\nOba ograniczenia długości i szerokości muszą być spełnione, więc wybieramy mniejszą wartość: 20 cm! | Zasady oceniania: Sprawdzenie tylko długości 100 ÷ 4 = 25 cm (szerokość 3 × 25 = 75 > 60 wykracza poza arkusz!) daje 0 punktów!","fill","Zaawansowane zadanie na wycinanie: siatka sześcianu 1-4-1 z arkusza 1 m × 60 cm ograniczona w obu wymiarach",{"kind":"paper_cut_cube_net","paperLenCm":100,"paperWidCm":60,"netCols":4,"netRows":3}],[3,"Wybierz 6 kart spośród kart z cyframi '5, 6, 9, 1, 7, 3, 8', aby utworzyć NAJWIĘKSZĄ 6-cyfrową liczbę, która jest PODZIELNA PRZEZ 6: ______","987 516",[],"Suma wszystkich 7 kart = 5 + 6 + 9 + 1 + 7 + 3 + 8 = 39 (wielokrotność 3). Aby pozostać podzielną przez 3 po odrzuceniu 1 karty, musimy odrzucić wielokrotność 3 (3, 6 lub 9). Aby zmaksymalizować liczbę, odrzucamy najmniejszą z nich, czyli '3', pozostawiając 9, 8, 7, 6, 5, 1 (suma cyfr 36). Na miejscu jedności umieszczamy mniejszą cyfrę parzystą 6, aby liczba była podzielna przez 2, a pozostałe ustawiamy w kolejności malejącej, otrzymując 987 516! | Zasady oceniania: Zweryfikowane wyczerpującym sprawdzeniem permutacji jako jedyne maksimum 987 516.","fill","Wybierz 6 z 7 kart, aby utworzyć największą 6-cyfrową liczbę podzielną przez 6 (podzielną zarówno przez 2, jak i przez 3)",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P6"][tid] = B["P6"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P6"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "pl") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
