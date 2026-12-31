(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['pl']=r.LM_MATH_BANKS_BY_LANG['pl']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 3 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
   P3 Dedicated Vector SVG Diagram Kit (Zero-Spoiler Exam Diagrams)
   ============================================================================ */
(function (root) {
  'use strict';
  var H = root.LM_MATH_HELPERS;
  var SVG3 = {
    // 1. 五位數算柱圖（萬、千、百、十、個，零數字劇透）
    abacus5: function (digits) {
      var labels = ['Dz. tys.', 'tys.', 'sto', 'D', 'J'];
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
        '<text x="' + (bx + bw / 2).toFixed(1) + '" y="39" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">' + (objName || 'gumka') + '</text>' +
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
            '<text x="108" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Górny A</text>' +
            '<text x="108" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#DC2626">Dolny C</text>' +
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
        '<text x="262" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Północ</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Liczba osób') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 01. MATH-P3-01-NUM5D：五位數的認識（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-01-NUM5D'] = [
    function () { // T01 看五柱算柱寫五位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 5), H.ri(1, 6)];
      var num = d[0] * 10000 + d[1] * 1000 + d[2] * 100 + d[3] * 10 + d[4];
      return H.mkQ(1, 'Przyjrzyj się koralikom na liczydle i zapisz przedstawioną liczbę pięciocyfrową (cyframi arabskimi):',
        String(num), [String(num + 100), String(num - 10), String(d[4] * 10000 + d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Policz koraliki od lewej do prawej w rzędach dziesiątek tysięcy, tysięcy, setek, dziesiątek i jedności (puste miejsce to 0), otrzymujesz ' + num + '。',
        { mode: 'fill', svg: H.SVG3.abacus5(d) });
    },
    function () { // T02 中國數字讀寫（中間有 0）
      var pack = H.pick([
        ['30 405', 'trzydzieści tysięcy czterysta pięć', 'trzy tysiące czterysta pięć', 'trzydzieści tysięcy czterysta pięćdziesiąt', 'trzydzieści cztery tysiące pięć'],
        ['50 082', 'pięćdziesiąt tysięcy osiemdziesiąt dwa', 'pięć tysięcy osiemdziesiąt dwa', 'pięćdziesiąt tysięcy osiemset dwa', 'pięćdziesiąt osiem tysięcy dwa'],
        ['74 006', 'siedemdziesiąt cztery tysiące sześć', 'siedemset czterdzieści tysięcy sześć', 'siedemdziesiąt tysięcy czterysta sześć', 'siedem tysięcy czterysta sześć'],
        ['80 310', 'osiemdziesiąt tysięcy trzysta dziesięć', 'osiem tysięcy trzysta dziesięć', 'osiemdziesiąt tysięcy trzysta jeden', 'osiemdziesiąt trzy tysiące dziesięć']
      ]);
      return H.mkQ(1, 'Liczbę pięciocyfrową „ ' + pack[0] + '”:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Kolejnych zer w środku oraz na końcu liczby nie czytamy osobno, więc czytamy ją jako „ ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['czterdzieści tysięcy sześćdziesiąt', '40 060', '40 600', '4 060', '40 006'],
        ['sześćdziesiąt pięć tysięcy trzy', '65 003', '65 030', '60 503', '6 503'],
        ['dziewięćdziesiąt tysięcy osiemset jeden', '90 801', '90 081', '98 001', '90 810']
      ]);
      return H.mkQ(1, 'Zapisz słownie liczbę „ ' + pack[0] + '” za pomocą cyfr arabskich:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Ustaw kolejno pięć rzędów: dziesiątki tysięcy, tysiące, setki, dziesiątki i jedności, w puste miejsca wpisz 0 i otrzymasz ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出萬位數字
      var d1 = H.ri(2, 9), d2 = (d1 % 9) + 1, num = d1 * 10000 + d2 * 1000 + 345;
      return H.mkQ(1, 'Spośród czterech liczb: „ ' + num + '” jaką wartość ma cyfra „ ' + d1 + '” znajduje się w jakim rzędzie?',
        'Dziesiątki tysięcy', ['rząd tysięcy', 'rząd setek', 'Rząd setek tysięcy'],
        'Piąta cyfra od prawej to rząd dziesiątek tysięcy, więc ' + d1 + ' stoi na miejscu dziesiątek tysięcy.', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = H.ri(1, 9);
      while (b === a) b = (b % 9) + 1;
      var num = a * 10000 + b * 1000 + 506;
      return H.mkQ(1, 'Spośród czterech liczb: „ ' + num + '” jaką wartość ma cyfra „ ' + a + '”?',
        String(a * 10000), [String(a * 1000), String(a), String(a * 100)],
        a + ' stoi na miejscu dziesiątek tysięcy i oznacza ' + a + ' dziesiątek tysięcy, czyli ' + (a * 10000) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成五位數
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(2, 9);
      var ans = a * 10000 + b * 100 + c;
      return H.mkQ(1, 'Oblicz: ' + (a * 10000) + ' + ' + (b * 100) + ' + ' + c + ' =',
        String(ans), [String(a * 10000 + b * 1000 + c), String(a * 1000 + b * 100 + c), String(a * 10000 + b * 100 + c * 10)],
        'Na miejscu tysięcy i dziesiątek brak cyfr, więc wpisujemy 0 i razem otrzymujemy ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 一萬等於多少個一千／一百
      var isHun = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Liczba 10 000 to ile „ ' + (isHun ? '100' : '1 000') + '"?',
        isHun ? '100 monet' : '10 liczb', isHun ? ['10 liczb', '1 000', '10 000'] : ['100 monet', '1 000', '1 moneta'],
        isHun ? '100 × 100 = 10 000, więc jest 100 setek (100).' : '10 × 1 000 = 10 000, więc jest 10 tysięcy (1 000).', { mode: 'mc' });
    },
    function () { // T08 順數／倒數（加 1000 或減 1000）
      var start = H.ri(25, 68) * 1000 + H.ri(100, 800);
      return H.mkQ(1, 'Licząc po kolei i dodając za każdym razem 1 000: ' + start + ', ' + (start + 1000) + ', ' + (start + 2000) + ', □. Jaką liczbę należy wpisać w okienko?',
        String(start + 3000), [String(start + 2100), String(start + 4000), String(start + 12000)],
        'Dodaj 1 do cyfry tysięcy, otrzymujesz ' + (start + 3000) + '。', { mode: 'fill' });
    },
    function () { // T09 五位數大小比較
      var a = H.ri(3, 7) * 10000 + 890, b = (a - 890) + 1020;
      return H.mkQ(1, 'Porównaj „ ' + a + '” i „ ' + b + '” – która liczba jest większa?',
        String(b), [String(a), 'Obie liczby są równe', 'Nie można porównać'],
        'Cyfra dziesiątek tysięcy jest taka sama, porównaj cyfrę tysięcy: ' + b + ' ma cyfrę tysięcy 1, co jest większe niż ' + a + ' z cyfrą tysięcy 0, więc ' + b + ' jest większa.', { mode: 'mc' });
    },
    function () { // T10 最小五位數與最大四位數相差
      return H.mkQ(1, 'O ile „najmniejsza liczba pięciocyfrowa” jest większa od „największej liczby czterocyfrowej”?',
        '1', ['10', '100', '1 000'],
        'Najmniejsza liczba pięciocyfrowa to 10 000, a największa czterocyfrowa to 9 999; różnica wynosi 10 000 - 9 999 = 1.', { mode: 'fill' });
    },
    function () { // T11 最大五位數與最小五位數
      return H.mkQ(1, 'Jaka jest największa parzysta liczba pięciocyfrowa?',
        '99 998', ['99 999', '98 764', '10 000'],
        'Największa liczba pięciocyfrowa to 99 999 (nieparzysta); po odjęciu 1 otrzymujemy największą parzystą liczbę pięciocyfrową: 99 998.', { mode: 'fill' });
    },
    function () { // T12 由幾個一萬和幾個一百組成
      var w = H.ri(3, 8), h = H.ri(12, 35);
      // 避免進位混亂，h 取 2..9
      h = H.ri(2, 9);
      var ans = w * 10000 + h * 100;
      return H.mkQ(1, 'Liczba składa się z ' + w + ' dziesiątek tysięcy i ' + h + ' setek. Jaka to liczba?',
        String(ans), [String(w * 10000 + h * 1000), String(w * 1000 + h * 100), String(w * 10000 + h * 10)],
        w + ' dziesiątek tysięcy to ' + (w * 10000) + '，' + h + ' setek to ' + (h * 100) + ', co razem daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 讀數中「只讀出一個零」vs「不讀出零」的五位數
      return H.mkQ(2, 'Którą z poniższych liczb pięciocyfrowych czytamy, 【nie wymawiając żadnego „zera”】?',
        '45 000', ['40 500', '45 005', '40 050'],
        'Nie czytamy tylko zer na końcu: 45 000 czytamy jako „czterdzieści pięć tysięcy”; pozostałe trzy liczby mają 0 w środku, więc trzeba przeczytać „zero”!',
        { mode: 'mc', trap: 'Zero w środku się czyta, zer na końcu nie' });
    },
    function () { // T14 [陷阱] 數字卡組最小五位數（0 不能放萬位！）
      return H.mkQ(2, 'Używając każdej z kart z cyframi „0, 2, 5, 7, 9” dokładnie raz, utwórz 【najmniejszą liczbę pięciocyfrową】. Jaka to liczba? (Uwaga: pierwsza cyfra nie może być 0!)',
        '20 579', ['02 579', '25 790', '20 759'],
        'W rzędzie dziesiątek tysięcy nie może stać 0, więc najpierw wpisujemy tam najmniejszą niezerową cyfrę 2, w rzędzie tysięcy od razu dajemy 0, a resztę układamy rosnąco: 20 579!',
        { mode: 'fill', trap: 'Pierwsza cyfra najmniejszej liczby pięciocyfrowej nie może być 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大五位單數／雙數
      return H.mkQ(2, 'Używając każdej z kart z cyframi „0, 3, 4, 7, 8” dokładnie raz, utwórz 【największą pięciocyfrową liczbę nieparzystą】. Jaka to liczba?',
        '87 403', ['87 430', '87 340', '84 703'],
        'Najpierw układamy malejąco: 87 430 (parzysta), ale zadanie wymaga liczby „nieparzystej”, więc najmniejszą nieparzystą cyfrę 3 przesuwamy na miejsce jedności i otrzymujemy 87 403!',
        { mode: 'fill', trap: 'Tworzenie największej liczby pięciocyfrowej nieparzystej wymaga dobrania cyfry jedności' });
    },
    function () { // T16 [陷阱] 算柱上用 6 粒算珠表示最大／最小五位數（附算柱概念）
      return H.mkQ(2, 'Na pięcioprętowym liczydle (dziesiątki tysięcy, tysiące, setki, dziesiątki, jedności) umieszczamy wszystkie 【5 koralików】. Jaką „najmniejszą liczbę pięciocyfrową” można w ten sposób utworzyć?',
        '10 004', ['50 000', '10 040', '00 005'],
        'W rzędzie dziesiątek tysięcy musi być co najmniej 1 koralik, a pozostałe 4 dajemy na jedności, aby liczba była najmniejsza: 10 004!',
        { mode: 'fill', trap: 'Najmniejsza liczba pięciocyfrowa na liczydle (1 koralik w dziesiątkach tysięcy)' });
    },
    function () { // T17 [陷阱] 三個五位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Uporządkuj liczby „60 509, 65 009, 60 590, 65 090” 【malejąco】 (punkt za całkowicie poprawną kolejność):',
        '65 090 ＞ 65 009 ＞ 60 590 ＞ 60 509',
        ['65 090 ＞ 60 590 ＞ 65 009 ＞ 60 509', '65 009 ＞ 65 090 ＞ 60 590 ＞ 60 509', '60 509 ＞ 60 590 ＞ 65 009 ＞ 65 090'],
        'Najpierw porównujemy cyfrę tysięcy (5 > 0), a potem dziesiątek i jedności: 65 090 > 65 009 > 60 590 > 60 509.',
        { mode: 'mc', trap: 'Porządkowanie liczb pięciocyfrowych o podobnych cyfrach' });
    },
    function () { // T18 [陷阱] 同一數字在不同數位相差多少（如 68 620 中兩個 6 相差）
      var d = H.ri(3, 8);
      var num = d * 10000 + 4 * 1000 + d * 100 + 25;
      var diff = d * 10000 - d * 100;
      return H.mkQ(2, 'Spośród czterech liczb: „ ' + num + '”, wartość cyfry dziesiątek tysięcy „ ' + d + '” i cyfry setek „ ' + d + '” — o ile się 【różnią】?',
        String(diff), [String(d * 10000 + d * 100), '0', String(d * 99)],
        'w rzędzie dziesiątek tysięcy ' + d + ' oznacza ' + (d * 10000) + ', w rzędzie setek ' + d + ' oznacza ' + (d * 100) + ', różnica wynosi ' + (d * 10000) + ' − ' + (d * 100) + ' = ' + diff + '!',
        { mode: 'fill', trap: 'Różnica wartości tej samej cyfry na różnych miejscach (nie 0!)' });
    },
    function () { // T19 [高階] 跨萬位進位倒數／順數（如 20 003 倒數 5 個數）
      var w = H.ri(2, 6), n = w * 10000 + 3, back = 5, ans = n - back;
      return H.mkQ(3, '(Zagadka) Zaczynając od „ ' + n + '”, odliczając wstecz po 1 kolejno ' + back + ' razy (czyli ' + n + ' − ' + back + '), do jakiej liczby pięciocyfrowej dojdziesz?',
        String(ans), [String(w * 10000 - 2 + 100), String((w - 1) * 10000 + 998), String(n + back)],
        'Kolejne pożyczki przez rząd dziesiątek tysięcy: ' + n + ' → ' + (n - 1) + ' → ' + (n - 2) + ' → ' + (w * 10000) + ' → ' + (w * 10000 - 1) + ' → ' + ans + '。',
        { mode: 'word', trap: 'Kolejne pożyczki przez rząd dziesiątek tysięcy (uzupełnienie 999)' });
    },
    function () { // T20 [高階] 條件組數推理（最接近 50 000 的五位數）
      return H.mkQ(3, '(Zagadka) Używając każdej z kart z cyframi „1, 4, 6, 8, 9” dokładnie raz, utwórz liczbę pięciocyfrową 【najbliższą 50 000】. Jaka to liczba?',
        '49 861', ['61 489', '48 961', '49 681'],
        'Największa mniejsza od 50 000 to 49 861 (różnica tylko 139); najmniejsza większa od 50 000 to 61 489 (różnica 11 489), więc najbliższa jest 49 861!',
        { mode: 'mc', trap: 'Szukając najbliższej liczby, porównaj kandydatów poniżej i powyżej celu' });
    }
  ];

  // =========================================================================
  // 02. MATH-P3-02-EST4D：四位數加減與估算（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-02-EST4D'] = [
    function () { // T01 四位數加法（含進位）
      var a = H.ri(1456, 4879), b = H.ri(1235, 3968), ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(ans - 100)],
        'Dodawaj pisemnie od jedności z przenoszeniem: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 四位數減法（含退位）
      var b = H.ri(1345, 3678), a = b + H.ri(1256, 4125), ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 100), String(ans + 100)],
        'Odejmuj pisemnie od jedności z pożyczaniem: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 四位數連加
      var a = H.ri(1120, 2340), b = H.ri(1250, 2450), c = H.ri(1080, 2190), ans = a + b + c;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 100), String(ans + 100), String(ans + 10)],
        a + ' + ' + b + ' = ' + (a + b) + ', a po dodaniu ' + c + ' daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 四位數加減混合
      var a = H.ri(3500, 5800), b = H.ri(1200, 2400), c = H.ri(1100, 2300), ans = a - b + c;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 200), String(a + b + c), String(ans + 100)],
        'Od lewej do prawej: ' + a + ' − ' + b + ' = ' + (a - b) + ', a po dodaniu ' + c + ' daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百估算加法
      var a = H.pick([1985, 2978, 3015, 4022]), b = H.pick([1018, 1992, 2985]);
      var est = Math.round(a / 100) * 100 + Math.round(b / 100) * 100;
      return H.mkQ(1, 'Który pełny tysiąc jest najbliższy wynikowi „ ' + a + ' + ' + b + '”?',
        String(est), [String(est + 1000), String(est - 1000), String(est + 2000)],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + '，' + b + ' ≈ ' + (Math.round(b / 100) * 100) + ', w przybliżeniu ' + est + '。', { mode: 'mc' });
    },
    function () { // T06 整千估算減法
      var a = H.pick([6980, 7015, 8025, 8990]), b = H.pick([2995, 3012, 3988]);
      var est = Math.round(a / 1000) * 1000 - Math.round(b / 1000) * 1000;
      return H.mkQ(1, 'Oszacuj wynik „ ' + a + ' − ' + b + '” — do której liczby jest najbliższy?',
        String(est), [String(est + 1000), String(est - 1000), String(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)],
        a + ' ≈ ' + (Math.round(a / 1000) * 1000) + '，' + b + ' ≈ ' + (Math.round(b / 1000) * 1000) + ', różnica wynosi w przybliżeniu ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 四位數加三位數（數位對齊！）
      var a = H.ri(2340, 5680), b = H.ri(456, 895), ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' = (Pamiętaj o wyrównaniu jedności pod jednościami!)',
        String(ans), [String(a + b * 10), String(ans + 100), String(ans - 100)],
        'Wyrównaj setki liczby trzycyfrowej pod setkami liczby czterocyfrowej i dodaj: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 補湊整百巧算（如 2450 ＋ 998）
      var a = H.ri(1345, 4565), ans = a + 998;
      return H.mkQ(1, 'Sprytne liczenie: ' + a + ' + 998 =',
        String(ans), [String(a + 1002), String(a + 990), String(a + 1000)],
        'Najpierw dodaj 1000 zamiast 998, a potem odejmij dodane nadmiarowo 2: ' + a + ' + 1000 − 2 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物兩件電器總價
      var p1 = H.ri(1280, 2890), p2 = H.ri(1150, 2480), tot = p1 + p2;
      return H.mkQ(1, 'Tata kupił za ' + p1 + ' zł tablet i za ' + p2 + ' zł drukarkę. Ile musi zapłacić razem?',
        tot + ' zł', [(tot - 100) + ' zł', (tot + 100) + ' zł', Math.abs(p1 - p2) + ' zł'],
        p1 + ' + ' + p2 + ' = ' + tot + ' zł.', { mode: 'fill' });
    },
    function () { // T10 展覽參觀人數相差
      var sat = H.ri(3450, 5890), sun = sat - H.ri(850, 1650), diff = sat - sun;
      return H.mkQ(1, 'W sobotę targi książki odwiedziło ' + sat + ' osób, a w niedzielę ' + sun + ' osób. O ile więcej osób przyszło w sobotę niż w niedzielę?',
        diff + ' os.', [(sat + sun) + ' os.', (diff + 100) + ' os.', (diff - 100) + ' os.'],
        sat + ' − ' + sun + ' = ' + diff + ' uczniów.', { mode: 'fill' });
    },
    function () { // T11 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(1230, 2850), a = H.ri(1140, 2450), b = x + a;
      return H.mkQ(1, 'Uzupełnij: □ + ' + a + ' = ' + b + ', jaką liczbę należy wpisać w okienko □?',
        String(x), [String(a + b), String(x + 100), String(x - 100)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T12 判斷是否夠錢（估算應用）
      var p1 = 1890, p2 = 2050, budget = 4000;
      return H.mkQ(1, 'Mama ma ze sobą 4 000 zł i chce kupić za ' + p1 + ' zł biurko oraz za ' + p2 + ' zł regał. Oszacuj, czy wystarczy jej pieniędzy? Ile jej zostanie lub zabraknie?',
        'Wystarczy, zostanie 60 zł', ['Nie wystarczy, zabraknie 60 zł', 'Wystarczy, zostanie 160 zł', 'Nie wystarczy, zabraknie 140 zł'],
        '1 890 + 2 050 = 3 940 zł < 4 000 zł, wystarczy i zostanie 4 000 - 3 940 = 60 zł.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整千跨位連續退位減法（如 5000 － 1648！）
      var th = H.ri(4, 9) * 1000, sub = H.ri(1234, 3489), ans = th - sub;
      return H.mkQ(2, 'Oblicz: ' + th + ' − ' + sub + ' = (uwaga na kolejne pożyczki przez kilka zer w środku!)',
        String(ans), [String(ans + 100), String(ans + 110), String(ans - 100)],
        'Pożyczamy 1 z rzędu tysięcy, co daje 990 + 10 (setki 9, dziesiątki 9, jedności 10) i odejmujemy kolejno: ' + th + ' − ' + sub + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Zapomniano zmienić środkowe zera na 9 przy pożyczaniu z pełnych tysięcy' });
    },
    function () { // T14 [陷阱] 被減數中間雙零退位（如 6004 － 2358）
      var a = H.ri(5, 8) * 1000 + H.ri(2, 6), b = H.ri(1457, 3689), ans = a - b;
      return H.mkQ(2, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Gdy brakuje w jednościach, pożyczamy 1 z tysięcy; setki i dziesiątki zmieniają się z 0 na 9: ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Pożyczanie przez dwa zera w środku' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var a = H.ri(3400, 5600), diff = H.ri(680, 1250), b = a - diff;
      return H.mkQ(2, 'Sad zebrał w tym roku ' + a + ' jabłek, czyli o ' + diff + ' więcej niż w zeszłym roku. Ile jabłek zebrano w zeszłym roku?',
        b + ' szt.', [(a + diff) + ' szt.', (b + 100) + ' szt.', (b - 100) + ' szt.'],
        'W tym roku jest więcej niż w zeszłym, więc w zeszłym było mniej — odejmujemy: ' + a + ' − ' + diff + ' = ' + b + ' szt. (nie dodawaj automatycznie, widząc słowo „więcej”!).',
        { mode: 'fill', trap: 'Odwrócone porównanie: „więcej” oznacza odejmowanie' });
    },
    function () { // T16 [陷阱] 連減含括號陷阱（a － (b ＋ c)）
      var a = 5000, b = H.ri(1240, 1890), c = H.ri(1150, 1680), ans = a - (b + c);
      return H.mkQ(2, 'Oblicz: ' + a + ' − (' + b + ' + ' + c + ') =',
        String(ans), [String(a - b + c), String(ans + 100), String(b + c)],
        'Najpierw obliczamy w nawiasie ' + b + ' + ' + c + ' = ' + (b + c) + ', a następnie ' + a + ' − ' + (b + c) + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Nie zmieniono znaku przy opuszczaniu nawiasu po minusie' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(1250, 2450), x = H.ri(1340, 2650), a = b + x;
      return H.mkQ(2, 'Uzupełnij: ' + a + ' − □ = ' + b + ', jaką liczbę należy wpisać w okienko □?',
        String(x), [String(a + b), String(x + 100), String(x - 10)],
        'Odjemnik = odjemna - różnica: ' + a + ' − ' + b + ' = ' + x + ' (nie używaj błędnie dodawania!).',
        { mode: 'fill', trap: 'Błędne dodawanie przy szukaniu odjemnika' });
    },
    function () { // T18 [陷阱] 估算夠不夠錢時，必須「全部向上估」還是「向下估」？
      return H.mkQ(2, 'Zabawkowy samochód kosztuje 1 820 zł, a model statku 2 140 zł. Aby szybko mieć pewność, że 4 000 zł „na pewno wystarczy”, jak najbezpieczniej zaokrąglić obie ceny przy szacowaniu?',
        'Zaokrąglić obie w górę (1 900 + 2 200 = 4 100 lub policzyć dokładnie 1 820 + 2 140 = 3 960)',
        ['Zaokrąglić obie w dół do 1 000 + 2 000 = 3 000 i uznać, że wystarczy', 'Oszacować dowolnie jedną liczbę', 'Dodać tylko cyfry tysięcy'],
        'Sprawdzając, czy „pieniędzy na pewno wystarczy”, zaokrąglanie w dół zaniża sumę i może sprawić, że zabraknie pieniędzy; bezpiecznie jest szacować w górę (lub policzyć dokładnie)!',
        { mode: 'mc', trap: 'Kierunek szacowania budżetu (zaokrąglanie w dół prowadzi do błędu)' });
    },
    function () { // T19 [高階] 兩店優惠滿額減價後找回（列式應用題）
      var p1 = H.ri(1480, 1980), p2 = H.ri(1250, 1650), disc = 300, paid = 4000;
      var net = p1 + p2 - disc, change = paid - net;
      return H.mkQ(3, '(Zadanie z zapisem działania) W sklepie AGD przy zakupach od 2 500 zł obowiązuje rabat ' + disc + ' zł. Pan Nowak kupił za ' + p1 + ' zł odkurzacz i za ' + p2 + ' zł wentylator. Zapłacił 4 000 zł. Ile reszty powinien otrzymać? (Zapisz jedno wyrażenie z nawiasami)',
        change + ' zł', [net + ' zł', (paid - p1 - p2) + ' zł', (change - disc) + ' zł'],
        'Działanie: 4 000 - (' + p1 + ' + ' + p2 + ' − ' + disc + ') = 4 000 − ' + net + ' = ' + change + ' zł.',
        { mode: 'word', trap: 'Rabat od kwoty minimalnej i obliczanie reszty z nawiasami' });
    },
    function () { // T20 [高階] 三間學校籌款（甲知、乙比甲少、丙比乙多，求總和）
      var a = H.ri(2400, 3200), d1 = H.ri(350, 650), d2 = H.ri(450, 750);
      var b = a - d1, c = b + d2, tot = a + b + c;
      return H.mkQ(3, '(Zadanie z zapisem działania) Podczas marszu charytatywnego Szkoła A zebrała ' + a + ' zł, Szkoła B zebrała o ' + d1 + ' zł mniej niż Szkoła A, a Szkoła C o ' + d2 + ' zł więcej niż Szkoła B. Ile złotych zebrały trzy szkoły łącznie?',
        tot + ' zł', [(a + b) + ' zł', (a + (a - d1) + (a + d2)) + ' zł', (tot - d1) + ' zł'],
        'Szkoła B = ' + a + ' − ' + d1 + ' = ' + b + ' zł; Szkoła C = ' + b + ' + ' + d2 + ' = ' + c + ' zł; łącznie = ' + a + ' + ' + b + ' + ' + c + ' = ' + tot + ' zł (uwaga: Szkoła C ma więcej niż Szkoła B, a nie Szkoła A!).',
        { mode: 'word', trap: 'Porównania łańcuchowe — uważaj, do czego się porównuje' });
    }
  ];

  // =========================================================================
  // 03. MATH-P3-03-MUL1：一位數乘兩位數／三位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-03-MUL1'] = [
    function () { // T01 一位數 × 兩位數（基本）
      var a = H.ri(23, 89), k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans + 10), String(ans - k), String(ans + k)],
        'Mnożenie sposobem rozdzielnym: ' + (Math.floor(a / 10) * 10) + ' × ' + k + ' + ' + (a % 10) + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 一位數 × 三位數（連續進位）
      var a = H.ri(136, 487), k = H.ri(4, 9), ans = a * k;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans - 100), String(ans + 10), String(ans - 10)],
        'Mnożymy kolejno od jedności i dodajemy przeniesienia: ' + a + ' × ' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 整百數 × 一位數
      var h = H.ri(3, 9) * 100, k = H.ri(3, 8), ans = h * k;
      return H.mkQ(1, 'Oblicz: ' + h + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(ans - 100)],
        'Najpierw oblicz ' + (h / 100) + ' × ' + k + ' = ' + ((h / 100) * k) + ', a następnie dopisujemy dwa zera, co daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 被乘數中間有 0（如 307 × 6）
      var h = H.ri(2, 7), u = H.ri(3, 9), a = h * 100 + u, k = H.ri(4, 8), ans = a * k;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + k + ' = (uwaga: w rzędzie dziesiątek jest 0, pamiętaj dodać przeniesienie z jedności!)',
        String(ans), [String((h * 10 + u) * k), String(h * k * 100 + (u * k % 10)), String(ans + 10)],
        'Jedności: ' + u + ' × ' + k + ' = ' + (u * k) + ' (przenosimy ' + Math.floor(u * k / 10) + '), dziesiątki 0 × ' + k + ' + ' + Math.floor(u * k / 10) + ' = ' + Math.floor(u * k / 10) + ', setki ' + h + ' × ' + k + ' = ' + (h * k) + ', co daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 被乘數末尾有 0（如 240 × 5）
      var a = H.ri(14, 48) * 10, k = H.ri(3, 8), ans = a * k;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + k + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 10)],
        'Najpierw oblicz ' + (a / 10) + ' × ' + k + ' = ' + ((a / 10) * k) + ', dopisujemy 0 na końcu i otrzymujemy ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 任何數乘 0 與乘 1 性質
      var a = H.ri(235, 895);
      return H.mkQ(1, 'Oblicz: ' + a + ' × 0 + ' + a + ' × 1 =',
        String(a), ['0', String(a * 2), '1'],
        'Każda liczba pomnożona przez 0 daje 0, a przez 1 daje samą siebie, więc 0 + ' + a + ' = ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 三個一位數連乘
      var a = H.ri(15, 35), b = H.ri(2, 4), c = H.ri(2, 5), ans = a * b * c;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + b + ' × ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans + a), String(ans - b)],
        'Najpierw oblicz ' + a + ' × ' + b + ' = ' + (a * b) + ', a następnie razy ' + c + ' daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 估算三位數 × 一位數
      var a = H.pick([198, 297, 304, 496, 503]), k = H.ri(4, 8);
      var est = Math.round(a / 100) * 100 * k;
      return H.mkQ(1, 'Oszacuj wynik „ ' + a + ' × ' + k + '” — do której liczby jest najbliższy?',
        String(est), [String(est / 10), String(est + 500), String(Math.max(100, est - 500))],
        a + ' ≈ ' + (Math.round(a / 100) * 100) + ', szacunkowo około ' + (Math.round(a / 100) * 100) + ' × ' + k + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T09 購物總價（單價三位數 × 件數）
      var item = H.pick(H.ITEMS_SPORT), p = H.ri(128, 268), q = H.ri(3, 6), tot = p * q;
      return H.mkQ(1, 'Szkolny klub sportowy kupił ' + q + ' szt. ' + item + ', każda w cenie ' + p + ' dol. Ile dolarów trzeba zapłacić razem?',
        tot + ' zł', [(tot + p) + ' zł', (tot - 10) + ' zł', (p + q) + ' zł'],
        p + ' × ' + q + ' = ' + tot + ' zł.', { mode: 'fill' });
    },
    function () { // T10 每日頁數 × 一星期
      var pages = H.ri(24, 58), tot = pages * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Czytając codziennie ' + pages + ' stron książki z opowiadaniami, ile stron przeczytasz w ciągu tygodnia (7 dni)?',
        tot + ' str.', [(pages * 5) + ' str.', (tot + pages) + ' str.', (pages + 7) + ' str.'],
        pages + ' × 7 = ' + tot + ' str.', { mode: 'fill' });
    },
    function () { // T11 分拆法理解
      var a = H.pick([46, 57, 68, 74]), k = H.ri(3, 7);
      var tens = Math.floor(a / 10) * 10, ones = a % 10;
      return H.mkQ(1, 'Obliczając „ ' + a + ' × ' + k + '” metodą rozdzielenia, na jakie dwa działania można to rozbić i dodać?',
        tens + ' × ' + k + ' + ' + ones + ' × ' + k,
        [Math.floor(a / 10) + ' × ' + k + ' + ' + ones + ' × ' + k, tens + ' × ' + k + ' + ' + ones, a + ' × ' + (k - 1) + ' + ' + k],
        'Rozłóż ' + a + ' rozbijamy na ' + tens + ' + ' + ones + ', mnożymy oddzielnie przez ' + k + ' i dodajemy wyniki.', { mode: 'mc' });
    },
    function () { // T12 倍數求值（乙是甲的 k 倍）
      var a = H.ri(45, 135), k = H.ri(3, 6), b = a * k;
      return H.mkQ(1, 'W małym pudełku jest ' + a + ' klocków, a w dużym pudełku jest ' + k + ' razy więcej klocków niż w małym. Ile klocków jest w dużym pudełku?',
        b + ' kropek', [(a + k) + ' kropek', (b + a) + ' kropek', (b - a) + ' kropek'],
        a + ' × ' + k + ' = ' + b + ' kropek.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 積的末尾 0 個數（如 250 × 4 ＝ 1000，有 3 個 0！）
      var pack = H.pick([[250, 4, '3 razy', '1 000'], [125, 8, '3 razy', '1 000'], [150, 6, '2 monety', '900'], [450, 2, '2 monety', '900']]);
      return H.mkQ(2, 'W działaniu „ ' + pack[0] + ' × ' + pack[1] + '” ile zer znajduje się na końcu iloczynu?',
        pack[2], ['1 moneta', pack[2] === '3 razy' ? '2 monety' : '3 razy', '4 liczby'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', więc na końcu jest razem ' + pack[2] + ' zer (nie patrz tylko na jedno 0 w czynniku!).',
        { mode: 'mc', trap: 'Mnożenie cyfr końcowych daje dodatkowe zera na końcu' });
    },
    function () { // T14 [陷阱] 0 乘任何數 vs 0 加任何數比較
      return H.mkQ(2, 'Porównaj „0 × 999” i „0 + 999”. Który wynik jest większy i o ile?',
        '0 + 999 jest większe o 999', ['Oba są równe', '0 × 999 jest większe o 999', '0 + 999 jest większe o 1'],
        '0 × 999 = 0, ale 0 + 999 = 999, różnica wynosi 999!', { mode: 'mc', trap: 'Mylenie mnożenia z 0 i dodawania z 0' });
    },
    function () { // T15 [陷阱] 隱藏數量（半打＝6、一打＝12、主角與朋友）
      var name = H.pick(H.NAMES), friends = H.ri(4, 7), price = H.ri(38, 68);
      var people = friends + 1, tot = people * price;
      return H.mkQ(2, name + ' i ' + friends + ' przyjaciół wspólnie kupuje bilety na bufet, po ' + price + ' zł za osobę. Ile muszą zapłacić wszyscy razem?',
        tot + ' zł', [(friends * price) + ' zł', (tot + price) + ' zł', (price * 2) + ' zł'],
        'Łączna liczba osób = ' + name + ' (1 osoba) + ' + friends + ' znajomych = ' + people + ' os.; razem do zapłaty ' + price + ' × ' + people + ' = ' + tot + ' dol.!',
        { mode: 'fill', trap: 'Główny bohater i N znajomych (pominięcie głównego bohatera)' });
    },
    function () { // T16 [陷阱] 買 2 件再問「一共」（甲盒＋乙盒，乙盒是甲盒的 k 倍）
      var a = H.ri(36, 75), k = H.ri(3, 5), tot = a * (k + 1);
      return H.mkQ(2, 'W koszyku jest ' + a + ' jabłek, a pomarańczy jest ' + k + ' razy więcej niż jabłek. Ile 【jabłek i pomarańczy razem】 jest w koszyku?',
        tot + ' szt.', [(a * k) + ' szt.', (a * (k - 1)) + ' szt.', (a + k) + ' szt.'],
        'Pomarańcze = ' + a + ' × ' + k + ' = ' + (a * k) + ' szt.; razem = ' + a + ' + ' + (a * k) + ' = ' + tot + ' szt. (nie podawaj tylko liczby pomarańczy!).',
        { mode: 'fill', trap: 'W zadaniu o sumie i wielokrotności pominięto dodanie pierwotnej liczby' });
    },
    function () { // T17 [陷阱] 使積為四位數的最小填法（□32 × 4）
      return H.mkQ(2, 'Jaką najmniejszą cyfrę należy wpisać w okienko □, aby iloczyn w działaniu „□35 × 3” był 【liczbą czterocyfrową】?',
        '4', ['3', '5', '2'],
        'Gdy wpiszemy 3: 335 × 3 = 1 005 (liczba czterocyfrowa! Zaraz — 335 × 3 = 1005 to już liczba czterocyfrowa!). Dokładnie sprawdzaj obliczenia!',
        { mode: 'fill', trap: 'Przeniesienie w setkach przekracza tysiąc' });
    },
    function () { // T18 [陷阱] 來回泳池游 N 次（1 個來回 ＝ 2 個池長）
      var len = 50, roundTrips = H.ri(3, 6), ans = len * 2 * roundTrips;
      return H.mkQ(2, 'Standardowy basen ma 50 m długości. Kacper przepłynął w nim ' + roundTrips + ' razy „tam i z powrotem”. Ile metrów przepłynął łącznie?',
        ans + ' m', [(len * roundTrips) + ' m', (ans + len) + ' m', (len * 4 * roundTrips) + ' m'],
        '1 raz „tam i z powrotem” = 50 × 2 = 100 m; ' + roundTrips + ' razy „tam i z powrotem” = 100 × ' + roundTrips + ' = ' + ans + ' m.',
        { mode: 'fill', trap: 'Pominięto mnożenie przez 2 przy „tam i z powrotem”' });
    },
    function () { // T19 [高階] 找回款項應用題（帶 500 元買多件物品）
      var p = H.ri(68, 118), q = 4, paid = 500, change = paid - p * q;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(3, '(Zadanie z zapisem działania) Tata zabrał 500 zł i kupił ' + q + ' szt. ' + item + ', każda w cenie ' + p + ' zł. Ile reszty powinien otrzymać?',
        change + ' zł', [(p * q) + ' zł', (paid - p) + ' zł', (change + 10) + ' zł'],
        'Działanie: 500 - ' + p + ' × ' + q + ' = 500 − ' + (p * q) + ' = ' + change + ' zł.',
        { mode: 'word', trap: 'Zadanie łączące mnożenie z obliczaniem reszty' });
    },
    function () { // T20 [高階] 數字卡組「三位數 × 一位數」最大積
      return H.mkQ(3, '(Zagadka) Używając każdej z kart z cyframi „2, 5, 7, 9” dokładnie raz, ułóż działanie „liczba trzycyfrowa × liczba jednocyfrowa”, aby iloczyn był 【największy】. Ile wynosi ten największy iloczyn?',
        '6 768', ['6 813', '6 594', '6 678'],
        'Największą cyfrę 9 stawiamy jako mnożnik jednocyfrowy, a resztę układamy malejąco: 752 × 9 = 6 768; porównując z 952 × 7 = 6 664, największy wynik to 752 × 9 = 6 768!',
        { mode: 'mc', trap: 'Największa cyfra musi być czynnikiem jednocyfrowym, aby otrzymać największy iloczyn' });
    }
  ];
  // 修正 T17 精確邏輯：335 × 3 = 1005 確為四位數！改為清晰無歧義的 □25 × 3 -> 325×3=975（三位），425×3=1275（四位），答案 4！
  B.P3['MATH-P3-03-MUL1'][16] = function () {
    return H.mkQ(2, 'Jaką najmniejszą cyfrę należy wpisać w kratkę □, aby wynik działania «□25 × 3» był 【liczbą czterocyfrową】?',
      '4', ['3', '5', '2'],
      'Jeśli wpiszemy 3: 325 × 3 = 975 (nadal liczba trzycyfrowa); jeśli 4: 425 × 3 = 1 275 (liczba czterocyfrowa), więc najmniejsza cyfra to 4!',
      { mode: 'fill', trap: 'Sprawdzenie progu między liczbą trzycyfrową a czterocyfrową' });
  };

  // =========================================================================
  // 04. MATH-P3-04-DIV1：兩位數／三位數除以一位數（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-04-DIV1'] = [
    function () { // T01 兩位數 ÷ 一位數（整除）
      var d = H.ri(3, 8), q = H.ri(12, 29);
      while (d * q >= 100) q = H.ri(11, Math.floor(98 / d));
      var n = d * q;
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        n + ' ÷ ' + d + ' = ' + q + ' (sprawdzenie: ' + q + ' × ' + d + ' = ' + n + ')。', { mode: 'fill' });
    },
    function () { // T02 三位數 ÷ 一位數（商三位數，整除）
      var d = H.ri(3, 7), q = H.ri(112, 198);
      while (d * q >= 1000) q -= 30;
      var n = d * q;
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 10), String(q + 1)],
        'Dzielimy kolejno od cyfry setek: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 ÷ 一位數（百位不夠除，商兩位數）
      var d = H.ri(5, 9), q = H.ri(34, 89);
      while (d * q < 100 || d * q >= d * 100) q = H.ri(25, 79);
      var n = d * q;
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 10), String(q - 1), String(q + 1)],
        'Cyfra setek jest za mała do podzielenia, bierzemy dwie pierwsze cyfry i dzielimy przez ' + d + ', wynik zapisujemy w rzędzie dziesiątek: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 有餘數除法（三位數 ÷ 一位數）
      var d = H.ri(4, 9), q = H.ri(45, 95), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' = (zapisz iloraz i resztę)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), q + ' … ' + (r - 1), (q + 1) + ' … ' + r],
        d + ' × ' + q + ' = ' + (d * q) + ', reszta = ' + n + ' − ' + (d * q) + ' = ' + r + '。', { mode: 'fill' });
    },
    function () { // T05 商末尾有 0（如 640 ÷ 4 ＝ 160）
      var d = H.ri(3, 8), q10 = H.ri(12, 24), q = q10 * 10, n = d * q;
      while (n >= 1000) { q10 -= 4; q = q10 * 10; n = d * q; }
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q10), String(q + 1), String(q - 10)],
        'Najpierw oblicz ' + (n / 10) + ' ÷ ' + d + ' = ' + q10 + ', następnie 0 jedności dzielimy przez ' + d + ' , co daje 0, otrzymujemy ' + q + '。', { mode: 'fill' });
    },
    function () { // T06 0 除以任何非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Oblicz: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', 'Brak rozwiązania'],
        'Dzielimy 0 równo na ' + d + ' części, każda część wynosi 0 (uwaga: 0 nie może być dzielnikiem, ale może być dzielną).', { mode: 'mc' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(6, 9), n = H.ri(215, 589);
      return H.mkQ(1, 'Nie wykonując dzielenia pisemnego, określ, ilucyfrowy jest wynik dzielenia « ' + n + ' ÷ ' + d + ' »?',
        'Liczba dwucyfrowa', ['Liczba trzycyfrowa', 'Liczba jednocyfrowa', 'Liczba czterocyfrowa'],
        'Cyfra setek dzielnej ' + Math.floor(n / 100) + ' jest mniejsza niż dzielnik ' + d + ', więc iloraz jest liczbą dwucyfrową.', { mode: 'mc' });
    },
    function () { // T08 除法驗算反求被除數
      var d = H.ri(5, 9), q = H.ri(32, 78), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Pewna liczba podzielona przez ' + d + ', a iloraz to ' + q + ', a reszta to ' + r + '. Jaka to liczba?',
        String(n), [String(d * q), String(d * q - r), String(n + d)],
        'Dzielna = dzielnik × iloraz + reszta = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T09 餘數必小於除數（求最大餘數）
      var d = H.ri(5, 9);
      return H.mkQ(1, 'W działaniu „□ ÷ ' + d + ' = 48 … ★», jaka może być największa reszta ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Reszta musi być mniejsza od dzielnika, więc największa reszta = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T10 平均分配應用（整除）
      var boxes = H.ri(4, 8), each = H.ri(24, 65), tot = boxes * each;
      return H.mkQ(1, 'Rozłóż ' + tot + ' ołówków podzielono równo między ' + boxes + ' klas. Ile ołówków otrzyma każda klasa?',
        each + ' szt.', [(each + 10) + ' szt.', (each - 1) + ' szt.', (tot - boxes) + ' szt.'],
        tot + ' ÷ ' + boxes + ' = ' + each + ' szt.', { mode: 'fill' });
    },
    function () { // T11 求每件價錢（單價）
      var n = H.ri(3, 7), p = H.ri(36, 98), tot = n * p;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(1, 'Za ' + n + ' sztuk produktu (' + item + ') kosztowało łącznie ' + tot + ' zł. Ile kosztuje 1 szt. (' + item + ')?',
        p + ' zł', [(p + 2) + ' zł', (p - 2) + ' zł', (tot + n) + ' zł'],
        tot + ' ÷ ' + n + ' = ' + p + ' zł.', { mode: 'fill' });
    },
    function () { // T12 一星期平均每日閱讀頁數
      var perDay = H.ri(18, 45), tot = perDay * 7;
      return H.mkQ(1, H.pick(H.NAMES) + ' Przez tydzień (7 dni) przeczytano łącznie ' + tot + ' stron książki. Ile średnio stron przeczytano dziennie?',
        perDay + ' str.', [(perDay + 2) + ' str.', (perDay - 2) + ' str.', (tot - 7) + ' str.'],
        tot + ' ÷ 7 = ' + perDay + ' str.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 商中間有 0！（如 624 ÷ 6 ＝ 104，漏寫 0 變 14！）
      var d = H.pick([3, 4, 5, 6, 7]), h = H.ri(1, Math.floor(9 / d));
      var u = H.ri(2, 9);
      var q = h * 100 + u, n = q * d;
      return H.mkQ(2, 'Oblicz: ' + n + ' ÷ ' + d + ' = (częsta pułapka: pamiętaj, aby wpisać 0 w rzędzie dziesiątek ilorazu!)',
        String(q), [String(h * 10 + u), String(q + 10), String(q - 10)],
        'W rzędzie setek wynik to ' + h + ' , następnie cyfra dziesiątek jest mniejsza niż ' + d + ' i nie daje 1, więc w rzędzie dziesiątek musimy dopisać «0», a po spisaniu cyfry jedności otrzymujemy ' + q + ' (nie pomiń zera, żeby nie wyszło ' + (h * 10 + u) + '!)。',
        { mode: 'fill', trap: 'Pominięcie 0 w środku ilorazu' });
    },
    function () { // T14 [陷阱] 商末尾有 0 且有餘數（如 482 ÷ 4 ＝ 120 … 2！）
      var d = H.pick([4, 5, 6, 7]), q10 = H.ri(12, 16), q = q10 * 10, r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(2, 'Oblicz: ' + n + ' ÷ ' + d + ' = (podaj iloraz i resztę, uważaj na cyfrę jedności ilorazu!)',
        q + ' … ' + r, [q10 + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Reszta w rzędzie jedności ' + r + ' nie dzieli się dalej, więc na końcu ilorazu musimy dopisać «0», otrzymując ' + q + ' … ' + r + ' (nie zapisuj jako ' + q10 + ' … ' + r + '!)。',
        { mode: 'fill', trap: 'Pominięcie 0 na końcu ilorazu' });
    },
    function () { // T15 [陷阱] 餘數邏輯：進一法（「最少需要」多少條船／張桌子）
      var cap = H.ri(4, 8), full = H.ri(14, 28), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Na spotkanie przyszło łącznie ' + people + ' rodziców. Przy jednym długim stole może usiąść maksymalnie ' + cap + ' osób. Ile co najmniej stołów trzeba przygotować?',
        (full + 1) + ' naklejek', [full + ' naklejek', (full + 2) + ' naklejek', r + ' naklejek'],
        people + ' ÷ ' + cap + ' = ' + full + ' (szt.) r. ' + r + ' (os.); pozostałe ' + r + ' osób nadal potrzebuje 1 dodatkowego stołu (zaokrąglenie w górę), więc potrzeba łącznie ' + (full + 1) + ' szt.',
        { mode: 'fill', trap: 'Zadanie z resztą: zaokrąglenie w górę (ile co najmniej potrzeba)' });
    },
    function () { // T16 [陷阱] 餘數邏輯：去尾法（「最多可做」多少個蝴蝶結／買幾件）
      var need = H.ri(5, 9), q = H.ri(16, 32), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Z każdych ' + need + ' cm wstążki potrzeba na 1 kokardkę. Mamy wstążkę o długości ' + tot + ' cm. Ile maksymalnie całych kokardek można zawiązać?',
        q + ' szt.', [(q + 1) + ' szt.', r + ' szt.', (q - 1) + ' szt.'],
        tot + ' ÷ ' + need + ' = ' + q + ' (szt.), reszta ' + r + ' cm; pozostałe ' + r + ' cm nie wystarcza na 1 kokardkę (odrzucenie reszty), więc można zawiązać najwyżej ' + q + ' jabłek.',
        { mode: 'fill', trap: 'Zadanie z resztą: odrzucenie reszty (ile maksymalnie można zrobić)' });
    },
    function () { // T17 [陷阱] 使「□45 ÷ 6」商為三位數的最小填法
      var d = H.pick([5, 6, 7, 8]);
      return H.mkQ(2, 'Jaką najmniejszą cyfrę należy wpisać w kratkę □, aby wynik dzielenia «□45 ÷ ' + d + ' » był 【liczbą trzycyfrową】?',
        String(d), [String(d - 1), String(d + 1), '1'],
        'Aby iloraz był trzycyfrowy, cyfra setek musi być większa lub równa dzielnikowi ' + d + ', więc najmniejsza cyfra to ' + d + '。',
        { mode: 'fill', trap: 'Cyfra setek równa dzielnikowi daje już 1 w rzędzie setek' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，求乙）
      var k = H.ri(4, 8), b = H.ri(28, 65), a = k * b;
      return H.mkQ(2, 'W gospodarstwie jest ' + a + ' kur. Liczba kur jest ' + k + ' razy większa niż liczba kaczek. Ile kaczek jest w gospodarstwie?',
        b + ' szt.', [(a * k) + ' szt.', (a - k) + ' szt.', (b + k) + ' szt.'],
        'Kur jest więcej niż kaczek, więc liczbę kaczek obliczamy przez dzielenie: ' + a + ' ÷ ' + k + ' = ' + b + ' szt. (nie mnóż automatycznie, gdy widzisz słowo «razy»!).',
        { mode: 'fill', trap: 'Błędne użycie mnożenia w zadaniu odwrotnym na wielokrotność' });
    },
    function () { // T19 [高階] 裝箱後餘下還欠幾個（列式應用題）
      var box = 6, full = H.ri(21, 35), r = H.ri(1, 5), tot = box * full + r, need = box - r;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) Piekarnia upiekła ' + tot + ' babeczek jajecznych i pakuje je po ' + box + ' szt. do pudełka. (1) Ile pełnych pudełek można maksymalnie zapakować? (2) Ile jeszcze babeczek trzeba dopiec, aby zapełnić kolejne pudełko z pozostałych babeczek? (Podaj odpowiedź na pytanie (2))',
        need + ' szt.', [r + ' szt.', (full + 1) + ' szt.', (box + r) + ' szt.'],
        tot + ' ÷ ' + box + ' = ' + full + ' (pudełek), reszta ' + r + ' (szt.); zostało ' + r + ' szt., więc brakuje jeszcze ' + box + ' − ' + r + ' = ' + need + ' szt., aby zapełnić kolejne pudełko.',
        { mode: 'word', trap: 'Dopełnienie reszty (dzielnik minus reszta)' });
    },
    function () { // T20 [高階] 比較誰打字／跑步較快（不同總時間比較每分鐘速度）
      var p = H.pickTwo(H.NAMES);
      var r1 = H.ri(48, 62), t1 = 4, w1 = r1 * t1;
      var r2 = r1 + 6, t2 = 5, w2 = r2 * t2;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) ' + p[0] + ' w ciągu ' + t1 + ' min napisał(a) ' + w1 + ' znaków, a ' + p[1] + ' w ciągu ' + t2 + ' min napisał(a) ' + w2 + ' znaków. Kto pisze szybciej? O ile więcej znaków średnio na minutę?',
        p[1] + ' pisze szybciej, o 6 znaków na minutę więcej', [p[0] + ' pisze szybciej, o 6 znaków na minutę więcej', p[1] + ' pisze szybciej, o ' + (w2 - w1) + ' znaków na minutę więcej', 'Oboje idą tak samo szybko'],
        p[0] + ' na minutę pisze ' + w1 + ' ÷ ' + t1 + ' = ' + r1 + ' znaków; ' + p[1] + ' na minutę pisze ' + w2 + ' ÷ ' + t2 + ' = ' + r2 + ' znaków; ' + p[1] + ' pisze więcej na minutę o ' + r2 + ' − ' + r1 + ' = 6 znaków.',
        { mode: 'word', trap: 'Aby porównać tempo, należy najpierw podzielić przez czas, wyznaczając liczbę na minutę' });
    }
  ];

  // =========================================================================
  // 05. MATH-P3-05-MIXEDOPS：四則混合計算（一）（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-05-MIXEDOPS'] = [
    function () { // T01 先乘後加
      var a = H.ri(15, 45), b = H.ri(4, 9), c = H.ri(3, 8), ans = a + b * c;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(a + b + c)],
        'Najpierw mnożenie, potem dodawanie: ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先乘後減
      var b = H.ri(4, 9), c = H.ri(4, 8), a = b * c + H.ri(15, 45), ans = a - b * c;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' × ' + c + ' =',
        String(ans), [String((a - b) * c), String(ans + 10), String(ans - 5)],
        'Najpierw obliczamy mnożenie ' + b + ' × ' + c + ' = ' + (b * c) + ', a następnie ' + a + ' − ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先除後加
      var d = H.ri(3, 8), q = H.ri(6, 15), b = d * q, a = H.ri(12, 48), ans = a + q;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a + b) / d) || ans + 5), String(ans + 10), String(a - q > 0 ? a - q : ans + 2)],
        'Najpierw dzielenie, potem dodawanie: ' + a + ' + ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先除後減
      var d = H.ri(3, 8), q = H.ri(5, 14), b = d * q, a = q + H.ri(18, 52), ans = a - q;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(a + q), String(ans + 10), String(Math.max(1, ans - 5))],
        'Najpierw dzielenie, potem odejmowanie: ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 圓括號優先（先加後乘）
      var a = H.ri(6, 15), b = H.ri(5, 14), c = H.ri(3, 7), ans = (a + b) * c;
      return H.mkQ(1, 'Oblicz: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Najpierw obliczamy w nawiasie: ' + (a + b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 圓括號優先（先減後乘）
      var b = H.ri(8, 16), a = b + H.ri(7, 18), c = H.ri(3, 8), ans = (a - b) * c;
      return H.mkQ(1, 'Oblicz: (' + a + ' − ' + b + ') × ' + c + ' =',
        String(ans), [String(a - b * c > 0 ? a - b * c : ans + 10), String((a + b) * c), String(ans + c)],
        'Najpierw obliczamy w nawiasie: ' + (a - b) + ' × ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圓括號優先（先加後除）
      var d = H.ri(4, 8), q = H.ri(6, 14), a = H.ri(12, 26), b = d * q - a;
      return H.mkQ(1, 'Oblicz: (' + a + ' + ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 1), String(a + b)],
        'Najpierw obliczamy w nawiasie: ' + (a + b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T08 圓括號優先（先減後除）
      var d = H.ri(3, 8), q = H.ri(7, 15), b = H.ri(14, 28), a = d * q + b;
      return H.mkQ(1, 'Oblicz: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(q - 2), String(d * q)],
        'Najpierw obliczamy w nawiasie: ' + (a - b) + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T09 乘加在左（a × b ＋ c）
      var a = H.ri(6, 12), b = H.ri(4, 8), c = H.ri(15, 38), ans = a * b + c;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + b + ' + ' + c + ' =',
        String(ans), [String(a * (b + c)), String(ans - 10), String(ans + 10)],
        'Najpierw mnożenie, potem dodawanie: ' + (a * b) + ' + ' + c + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 兩組乘法相加
      var a = H.ri(4, 9), b = H.ri(3, 8), c = H.ri(5, 9), d = H.ri(2, 7), ans = a * b + c * d;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Najpierw obliczamy oba mnożenia: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 運算次序概念題
      return H.mkQ(1, 'Którą część działania złożonego «80 - (12 + 8) × 3» należy obliczyć jako pierwszą?',
        '12 + 8', ['80 − 12', '8 × 3', '80 − 3'],
        'Kolejność wykonywania działań: «najpierw nawiasy, potem mnożenie i dzielenie, na końcu dodawanie i odejmowanie», więc najpierw obliczamy 12 + 8 w nawiasie.', { mode: 'mc' });
    },
    function () { // T12 購物連買帶減簡單列式
      var p = H.ri(12, 24), q = H.ri(3, 5), paid = 150, ans = paid - p * q;
      return H.mkQ(1, H.pick(H.NAMES) + ' Mamy 150 zł. Kupiono ' + q + ' pudełek ciastek po ' + p + ' zł za pudełko. Ile złotych zostało?',
        ans + ' zł', [(p * q) + ' zł', ((paid - p) * q) + ' zł', (ans + p) + ' zł'],
        '150 − ' + p + ' × ' + q + ' = 150 − ' + (p * q) + ' = ' + ans + ' zł.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 括號內先乘除後加減（如 100 － (12 ＋ 6 × 5)）
      var a = H.ri(10, 20), b = H.ri(4, 7), c = H.ri(3, 6), tot = 100;
      var inner = a + b * c, ans = tot - inner;
      return H.mkQ(2, 'Oblicz: ' + tot + ' − (' + a + ' + ' + b + ' × ' + c + ') = (pamiętaj, że w nawiasie także mnożenie wykonujemy przed dodawaniem!)',
        String(ans), [String(tot - (a + b) * c > 0 ? tot - (a + b) * c : ans + 20), String(tot - a + b * c), String(inner)],
        'W nawiasie najpierw mnożenie, potem dodawanie: ' + a + ' + ' + (b * c) + ' = ' + inner + '; następnie obliczamy ' + tot + ' − ' + inner + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Pominięcie kolejności działań (mnożenie/dzielenie przed dodawaniem/odejmowaniem) wewnątrz nawiasu' });
    },
    function () { // T14 [陷阱] 同級乘除由左至右（如 36 ÷ 6 × 2 ＝ 12，非 3！）
      var k = H.ri(4, 9), b = H.pick([4, 6]), a = k * b, c = H.pick([2, 3]);
      var ans = k * c;
      return H.mkQ(2, 'Oblicz: ' + a + ' ÷ ' + b + ' × ' + c + ' = (uwaga: mnożenie i dzielenie są równorzędne — wykonujemy je od lewej do prawej!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(ans + 2), String(k + c)],
        a + ' ÷ ' + b + ' = ' + k + ', a następnie razy ' + c + ' daje ' + ans + ' (nie wykonuj najpierw mnożenia ' + b + ' × ' + c + '!)。',
        { mode: 'fill', trap: 'Błędne wykonanie mnożenia po prawej stronie przy równorzędnym mnożeniu i dzieleniu' });
    },
    function () { // T15 [陷阱] 把兩道分步算式合併為一道綜合橫式（何時要加括號！）
      var a = H.ri(24, 42), b = H.ri(12, 18), c = 6;
      return H.mkQ(2, 'Połącz «① ' + a + ' + ' + b + ' = ' + (a + b) + ' » oraz «② ' + (a + b) + ' ÷ ' + c + ' » w jedno wyrażenie złożone. Który zapis jest poprawny?',
        '(' + a + ' + ' + b + ') ÷ ' + c,
        [a + ' + ' + b + ' ÷ ' + c, a + ' ÷ ' + c + ' + ' + b, '(' + a + ' − ' + b + ') ÷ ' + c],
        'Aby najpierw wykonać dodawanie, a potem dzielenie, dodawanie trzeba ująć w nawias: (' + a + ' + ' + b + ') ÷ ' + c + '!',
        { mode: 'mc', trap: 'Pominięcie nawiasu przy łączeniu w jedno wyrażenie' });
    },
    function () { // T16 [陷阱] 添上圓括號使等式成立
      // 4 + 5 × 6 = 54 -> (4 + 5) × 6
      var a = H.ri(3, 7), b = H.ri(4, 8), c = H.ri(5, 9), target = (a + b) * c;
      return H.mkQ(2, 'Porównaj „ ' + a + ' + ' + b + ' × ' + c + ' » oraz «(' + a + ' + ' + b + ') × ' + c + ' » — o ile różnią się ich wyniki?',
        String(target - (a + b * c)), [String(target), '0', String(a * c)],
        'Bez nawiasu = ' + (a + b * c) + '; z nawiasem = ' + target + '; różnica wynosi ' + (target - (a + b * c)) + ' (widać, jak ważne jest zapisanie nawiasu!).',
        { mode: 'fill', trap: 'Różnica wyniku z nawiasem i bez nawiasu' });
    },
    function () { // T17 [陷阱] 哪道算式刪去括號後結果「不變」？
      return H.mkQ(2, 'W którym z poniższych wyrażeń usunięcie nawiasów «nie zmieni» wyniku?',
        '(8 × 6) + 25', ['(8 + 6) × 25', '60 − (20 + 15)', '72 ÷ (4 + 5)'],
        'W wyrażeniu «8 × 6 + 25» mnożenie i tak wykonuje się przed dodawaniem, więc nawias (8 × 6) jest zbędny i jego usunięcie nie zmienia wyniku! W pozostałych trzech opcjach usunięcie nawiasów zmienia kolejność działań.',
        { mode: 'mc', trap: 'Rozróżnianie nawiasów potrzebnych i zbędnych' });
    },
    function () { // T18 [陷阱] 一件賣貴了還是便宜了（比價混合算式）
      var pSingle = H.ri(14, 22), packN = 4, packP = pSingle * packN - 12;
      var savePerOne = pSingle - packP / packN;
      return H.mkQ(2, 'Pojedyncza paczka chusteczek kosztuje ' + pSingle + ' zł, a zestaw promocyjny 4 paczek kosztuje łącznie ' + packP + ' zł. O ile złotych taniej wychodzi średnio jedna paczka w zestawie niż przy zakupie pojedynczym?',
        savePerOne + ' zł', ['12 zł', (packP / packN) + ' zł', (savePerOne + 2) + ' zł'],
        'Działanie: ' + pSingle + ' − ' + packP + ' ÷ ' + packN + ' = ' + pSingle + ' − ' + (packP / packN) + ' = ' + savePerOne + ' zł (nie podawaj łącznej oszczędności 12 zł!).',
        { mode: 'fill', trap: 'Pytanie o średnią oszczędność na sztuce, a nie łączną' });
    },
    function () { // T19 [高階] 必須用括號列式的分糖應用題（列式應用題）
      var name = H.pick(H.NAMES), a = H.ri(26, 44), b = H.ri(16, 28), kids = 6;
      var rem = (a + b) % kids;
      b += (kids - rem) % kids;
      var each = (a + b) / kids;
      return H.mkQ(3, '(Zadanie tekstowe — zapisz działanie z użyciem nawiasu) ' + name + ' ma ' + a + ' cukierków truskawkowych i ' + b + ' cukierków cytrynowych. Wymieszała je i podzieliła równo między ' + kids + ' kolegów. Ile cukierków otrzymała każda osoba?',
        each + ' kropek', [Math.round(a + b / kids) + ' kropek', (a + b) + ' kropek', (each + 2) + ' kropek'],
        'Zapis działania: (' + a + ' + ' + b + ') ÷ ' + kids + ' = ' + (a + b) + ' ÷ ' + kids + ' = ' + each + ' kropek.',
        { mode: 'word', trap: 'Konieczne użycie nawiasu w zapisie działania (błędny zapis daje 0 pkt za zadanie)' });
    },
    function () { // T20 [高階] 兩款門票合購與找回（列式應用題）
      var pAdult = H.pick([45, 55, 65]), pKid = H.pick([22, 28, 32]);
      var tot = pAdult * 2 + pKid * 3, paid = 300, change = paid - tot;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) Bilet normalny na wystawę kosztuje ' + pAdult + ' zł, a ulgowy dla dziecka ' + pKid + ' zł. Państwo Kowalscy z 3 dzieci kupili bilety i zapłacili 300 zł. Ile reszty powinni otrzymać?',
        change + ' zł', [tot + ' zł', (paid - pAdult - pKid * 3) + ' zł', (change + pAdult) + ' zł'],
        'Jest 2 dorosłych (pan i pani Kowalscy!): 300 - (' + pAdult + ' × 2 + ' + pKid + ' × 3) = 300 − (' + (pAdult * 2) + ' + ' + (pKid * 3) + ') = 300 − ' + tot + ' = ' + change + ' zł.',
        { mode: 'word', trap: 'Ukryta liczba osób (pan i pani = 2 dorosłych)' });
    }
  ];

  // =========================================================================
  // 06. MATH-P3-06-FRAC1：分數（一）：整體的部分與比較（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-06-FRAC1'] = [
    function () { // T01 看等分圓餅寫分數（附 SVG）
      var d = H.pick([5, 6, 7, 8]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      return H.mkQ(1, 'Koło na rysunku podzielono na równe części. Jaki ułamek całej figury stanowi zamalowana część?',
        n + '/' + d, [(d - n) + '/' + d, d + '/' + n, n + '/' + (d - n)],
        'Koło podzielono na ' + d + ' równych części (mianownik), zamalowano ' + n + ' części (licznik), czyli ' + n + '/' + d + '。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, n) });
    },
    function () { // T02 分數讀法（先讀分母「幾分之」，再讀分子）
      var pack = H.pick([['3/7', 'trzy siódme', 'siedem trzecich', 'siedem trzecie', 'trzy siódemki'], ['5/8', 'pięć ósmych', 'osiem piątych', 'osiem piąte', 'pięć ósmych'], ['4/9', 'cztery dziewiąte', 'dziewięć czwartych', 'cztery dziewiątki', 'cztery przez dziewięć']]);
      return H.mkQ(1, 'Jak poprawnie przeczytać ułamek „ ' + pack[0] + '”?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Czytając ułamek, najpierw czytamy licznik, a potem mianownik: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出分子和分母
      var d = H.ri(6, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'W ułamku „ ' + n + '/' + d + '” ile wynoszą odpowiednio licznik i mianownik?',
        'Licznik to ' + n + ', a mianownik to ' + d,
        ['Licznik to ' + d + ', a mianownik to ' + n, 'Licznik to ' + (d - n) + ', a mianownik to ' + d, 'Licznik to 1, a mianownik to ' + d],
        'Nad kreską ułamkową znajduje się licznik (' + n + '), a pod nią mianownik (' + d + ')。', { mode: 'mc' });
    },
    function () { // T04 同分母分數比較（分子越大越大）
      var d = H.ri(7, 12), a = H.ri(2, 4), b = H.ri(a + 2, d - 1);
      return H.mkQ(1, 'Porównaj „ ' + a + '/' + d + '” i „ ' + b + '/' + d + '”, który ułamek jest większy?',
        b + '/' + d, [a + '/' + d, 'Oba są równe', 'Nie można porównać'],
        'Gdy mianowniki są takie same, większy jest ten ułamek, który ma większy licznik: ' + b + ' ＞ ' + a + ', więc ' + b + '/' + d + ' jest większa.', { mode: 'mc' });
    },
    function () { // T05 同分子分數比較（分母越小反而越大！）
      var n = H.pick([1, 2, 3]), d1 = H.ri(4, 6), d2 = d1 + H.ri(2, 4);
      return H.mkQ(1, 'Porównaj „ ' + n + '/' + d1 + '” i „ ' + n + '/' + d2 + '”, który ułamek jest większy?',
        n + '/' + d1, [n + '/' + d2, 'Oba są równe', 'Nie można porównać'],
        'Ten sam placek pokrojony na mniej części daje większe kawałki! Gdy liczniki są takie same, mniejszy mianownik oznacza większy ułamek, więc ' + n + '/' + d1 + ' ＞ ' + n + '/' + d2 + '。', { mode: 'mc' });
    },
    function () { // T06 一個集合的幾分之幾（實物個數，如 12 粒糖的 1/3）
      var d = H.pick([3, 4, 5, 6]), each = H.ri(3, 6), tot = d * each;
      return H.mkQ(1, 'W pudełku jest łącznie ' + tot + ' czekoladek. Ile czekoladek stanowi „1/' + d + '” z nich?',
        each + ' kropek', [d + ' kropek', (tot - d) + ' kropek', (each * 2) + ' kropek'],
        'Rozłóż ' + tot + ' czekoladek dzielimy po równo na ' + d + ' części, każda część ma ' + tot + ' ÷ ' + d + ' = ' + each + ' kropek.', { mode: 'fill' });
    },
    function () { // T07 一組物件的 n/d（如 15 個蘋果的 2/5）
      var d = H.pick([4, 5, 6]), each = H.ri(3, 5), n = H.ri(2, d - 1), tot = d * each, ans = each * n;
      return H.mkQ(1, 'W koszu z owocami jest ' + tot + ' pomarańczy. Ile pomarańczy stanowi „ ' + n + '/' + d + '” z nich?',
        ans + ' szt.', [each + ' szt.', (tot - ans) + ' szt.', (n * d) + ' szt.'],
        'Najpierw obliczmy 1 część: ' + tot + ' ÷ ' + d + ' = ' + each + ' szt.; bierzemy ' + n + ' części: ' + each + ' × ' + n + ' = ' + ans + ' jabłek.', { mode: 'fill' });
    },
    function () { // T08 單位分數個數（如 5/8 有 5 個 1/8）
      var d = H.ri(5, 11), n = H.ri(3, d - 1);
      return H.mkQ(1, '"' + n + '/' + d + '” ile jest łącznie ułamków „1/' + d + '"?',
        n + ' szt.', [d + ' szt.', (d - n) + ' szt.', '1 moneta'],
        'Licznik to ' + n + ', co oznacza, że składa się z ' + n + ' części po 1/' + d + ' .', { mode: 'fill' });
    },
    function () { // T09 等於 1 的分數（分子等於分母）
      var d = H.ri(4, 12);
      return H.mkQ(1, 'Który z poniższych ułamków jest równy dokładnie „1”?',
        d + '/' + d, ['1/' + d, (d - 1) + '/' + d, '1/2'],
        'Dzielimy całość na ' + d + ' części i bierzemy wszystkie ' + d + ' części, czyli ' + d + '/' + d + ' = 1。', { mode: 'mc' });
    },
    function () { // T10 同分母三個分數排序（小至大，全對才給分）
      var d = H.pick([9, 11]);
      return H.mkQ(1, 'Uporządkuj ułamki „5/' + d + ', 2/' + d + ', 8/' + d + '” od najmniejszego do największego (wymagana pełna poprawność):',
        '2/' + d + ' ＜ 5/' + d + ' ＜ 8/' + d,
        ['8/' + d + ' ＜ 5/' + d + ' ＜ 2/' + d, '2/' + d + ' ＜ 8/' + d + ' ＜ 5/' + d, '5/' + d + ' ＜ 2/' + d + ' ＜ 8/' + d],
        'Przy tym samym mianowniku porównujemy bezpośrednio liczniki: 2 < 5 < 8.', { mode: 'mc' });
    },
    function () { // T11 一星期的幾天用分數表示
      var days = H.pick([2, 3, 4, 5]);
      return H.mkQ(1, 'Tydzień ma 7 dni. Jaką częścią tygodnia są ' + days + ' dni?',
        days + '/7', ['7/' + days, (7 - days) + '/7', days + '/5'],
        'Całość to 7 dni, bierzemy ' + days + ' dni, czyli na 7 części przypada ' + days + '(' + days + '/7)。', { mode: 'fill' });
    },
    function () { // T12 一打蘋果中的幾粒
      var k = H.pick([5, 7, 11]);
      return H.mkQ(1, 'W tuzinie (12 sztuk) jajek ' + k + ' ma brązową skorupkę. Jaką część tuzina stanowią brązowe jajka?',
        k + '/12', ['12/' + k, (12 - k) + '/12', k + '/10'],
        'Tuzin ma 12 sztuk, więc stanowią one ' + k + '/12。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 沒「平均分」不能直接寫成分數！
      return H.mkQ(2, 'Janek odłamał od dużego ciastka dwa kawałki – jeden duży i jeden mały – i zjadł ten mniejszy. Czy może powiedzieć, że zjadł dokładnie „1/2” tego ciastka?',
        'Nie, ponieważ nie zostało podzielone po równo na 2 równe części',
        ['Tak, ponieważ podział na 2 kawałki i wzięcie 1 kawałka to 1/2', 'Tak, wystarczy, że są 2 części', 'Nie, zjadł 2/1'],
        'Podstawą ułamka jest równy podział (każda część musi być identycznej wielkości)! Kawałków odłamanych nierówno nie można zapisać jako 1/2.',
        { mode: 'mc', trap: 'Pominięcie warunku równego podziału' });
    },
    function () { // T14 [陷阱] 同分子分數由【大至小】排列（反直覺！全對才給分）
      var n = H.pick([1, 2, 3]);
      return H.mkQ(2, 'Zapisz słownie liczbę „ ' + n + '/9, ' + n + '/5, ' + n + '/7, ' + n + '/4” od największego do najmniejszego (wymagana pełna poprawność):',
        n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9',
        [n + '/9 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/4',
         n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/5 ＞ ' + n + '/9',
         n + '/5 ＞ ' + n + '/4 ＞ ' + n + '/7 ＞ ' + n + '/9'],
        'Gdy liczniki są takie same, mniejszy mianownik oznacza większy ułamek: 4 < 5 < 7 < 9, więc ' + n + '/4 ＞ ' + n + '/5 ＞ ' + n + '/7 ＞ ' + n + '/9!',
        { mode: 'mc', trap: 'Błędne przekonanie przy równych licznikach, że większy mianownik daje większy ułamek' });
    },
    function () { // T15 [陷阱] 看圖問「沒有塗色（空白）」佔幾分之幾！（附 SVG）
      var d = H.pick([5, 7, 8]), shaded = H.ri(1, 3);
      var blank = d - shaded;
      while (H.gcd(blank, d) !== 1) { shaded = 1; blank = d - 1; }
      return H.mkQ(2, 'Spójrz na rysunek. Jaką część całej figury stanowi NIEZAMALOWANA (pusta) część? (Uwaga: pytanie dotyczy części pustej!)',
        blank + '/' + d, [shaded + '/' + d, shaded + '/' + blank, d + '/' + blank],
        'Cała figura jest podzielona na ' + d + ' równych części, pustych jest ' + blank + ' części, więc stanowią one ' + blank + '/' + d + ' (nie podawaj zamalowanej części ' + shaded + '/' + d + '!)。',
        { mode: 'fill', svg: H.SVG3.fracPie(d, shaded), trap: 'Pytanie o niezamalowaną część zamiast zamalowanej' });
    },
    function () { // T16 [陷阱] 兩個不同大小的整體，各自的 1/2 不一定相等！
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' wypił(a) 1/2 butelki soku o pojemności 500 mL, a ' + p[1] + ' wypił(a) 1/2 butelki soku o pojemności 1 L. Kto wypił więcej soku?',
        p[1] + ' wypił(a) więcej', ['Oboje wypili tyle samo', p[0] + ' wypił(a) więcej', 'Nie można porównać'],
        'Ponieważ całości mają różne wielkości, ich 1/2 też są różne! ' + p[0] + ' wypił(a) 250 mL, ' + p[1] + ' wypił(a) 500 mL, więc ' + p[1] + ' wypił(a) więcej!',
        { mode: 'mc', trap: 'Traktowanie 1/2 z różnych całości jako równych' });
    },
    function () { // T17 [陷阱] 誰吃得多 vs 誰剩下的多（反問剩下！）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'Mając po jednym torcie tej samej wielkości, ' + p[0] + ' zjadł(a) 1/4 tortu, a ' + p[1] + ' zjadł(a) 1/6 tortu. Kto ma teraz WIĘCEJ pozostałego tortu?',
        p[1] + ' ma więcej', [p[0] + ' ma więcej', 'Oboje mają tyle samo', 'Nie można porównać'],
        p[0] + ' zjadł(a) 1/4 > ' + p[1] + ' zjadł(a) 1/6; im mniej się zje, tym więcej zostaje, więc ' + p[1] + ' ma więcej!',
        { mode: 'mc', trap: 'Im mniej zjedzono, tym więcej zostaje' });
    },
    function () { // T18 [陷阱] 填括號使分數比較成立（同分子找合適分母）
      return H.mkQ(2, 'Jeśli „1/6 < 1/□ < 1/3”, jakie dwie liczby całkowite można wpisać w pole □? (wymagana pełna poprawność)',
        '4 i 5', ['2 i 3', '7 i 8', '3 i 6'],
        'Gdy oba liczniki to 1, mianownik musi być pomiędzy 3 a 6 (większy mianownik daje mniejszy ułamek), więc pasują tylko 4 i 5.',
        { mode: 'mc', trap: 'Odwrócenie kierunku nierówności dla mianowników przy równych licznikach' });
    },
    function () { // T19 [高階] 實物分配後問「還餘下多少個」（列式應用題）
      var tot = H.pick([24, 30, 36]), d = 6, eatenN = H.pick([2, 3]);
      var eaten = (tot / d) * eatenN, left = tot - eaten;
      return H.mkQ(3, '(Zadanie tekstowe z obliczeniem) W skrzynce jest łącznie ' + tot + ' gruszek. Mama oddała sąsiadom ' + eatenN + '/' + d + ' z nich. Ile gruszek ZOSTAŁO w skrzynce?',
        left + ' szt.', [eaten + ' szt.', (tot / d) + ' szt.', (left - eatenN) + ' szt.'],
        'Oddano = ' + tot + ' ÷ ' + d + ' × ' + eatenN + ' = ' + eaten + ' szt.; zostało = ' + tot + ' − ' + eaten + ' = ' + left + ' szt. (nie podawaj liczby oddanych gruszek: ' + eaten + ' szt.!).',
        { mode: 'word', trap: 'Szukanie liczby pozostałych sztuk zamiast zabranych' });
    },
    function () { // T20 [高階] 一盒糖分別取 1/3 和 1/4（不同分母實物比較）
      var tot = 24, a = tot / 3, b = tot / 4, rem = tot - a - b;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Zadanie tekstowe z obliczeniem) W pudełku są 24 cukierki. ' + p[0] + ' wziął/wzięła 1/3 całego pudełka, a ' + p[1] + ' wziął/wzięła 1/4 całego pudełka. Ile cukierków zostało na koniec w pudełku?',
        rem + ' kropek', [(a + b) + ' kropek', a + ' kropek', (rem + 2) + ' kropek'],
        p[0] + ' wziął/wzięła 24 ÷ 3 = 8 cukierków, a ' + p[1] + ' wziął/wzięła 24 ÷ 4 = 6 cukierków; zostało 24 - 8 - 6 = ' + rem + ' kropek.',
        { mode: 'word', trap: 'Odejmowanie dwóch ułamków o różnych mianownikach w zadaniu praktycznym' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 07. MATH-P3-07-FRAC2：同分母分數加減及與 1 的互化（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-07-FRAC2'] = [
    function () { // T01 同分母真分數加法（和 < 1）
      var d = H.pick([7, 9, 11]), a = H.ri(1, 3), b = H.ri(2, d - a - 1);
      return H.mkQ(1, 'Oblicz: ' + a + '/' + d + ' + ' + b + '/' + d + ' =',
        (a + b) + '/' + d, [(a + b) + '/' + (2 * d), Math.abs(b - a) + '/' + d, (a + b + 1) + '/' + d],
        'Przy dodawaniu ułamków o tym samym mianowniku mianownik pozostaje bez zmian, a liczniki dodajemy: ' + a + ' + ' + b + ' = ' + (a + b) + ', co daje ' + (a + b) + '/' + d + ' (nie dodawaj mianowników!).', { mode: 'fill' });
    },
    function () { // T02 同分母減法
      var d = H.pick([7, 9, 11]), a = H.ri(5, d - 1), b = H.ri(1, a - 2);
      return H.mkQ(1, 'Oblicz: ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (a - b) + '/' + d, [(a - b) + '/0', (a + b) + '/' + d, (a - b + 1) + '/' + d],
        'Mianownik bez zmian, odejmujemy liczniki: (' + a + ' − ' + b + ')/' + d + ' = ' + (a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T03 相加剛好等於 1
      var d = H.ri(5, 11), a = H.ri(2, d - 2), b = d - a;
      return H.mkQ(1, 'Oblicz: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (zamień na liczbę całkowitą)',
        '1', [d + '/' + (2 * d), '0', '2'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + d + '/' + d + ' = 1。', { mode: 'fill' });
    },
    function () { // T04 1 減去真分數
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(1, 'Oblicz: 1 - ' + a + '/' + d + ' =',
        (d - a) + '/' + d, [a + '/' + d, (d - a) + '/' + (d - 1), '1/' + d],
        'Najpierw zapisz 1 jako ' + d + '/' + d + '：' + d + '/' + d + ' − ' + a + '/' + d + ' = ' + (d - a) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 補滿 1 填空（a/d ＋ □ ＝ 1）
      var d = H.ri(6, 12), a = H.ri(2, d - 2), need = d - a;
      return H.mkQ(1, 'Uzupełnij: ' + a + '/' + d + ' + □/' + d + ' = 1. Jaką liczbę należy wpisać w pole □?',
        String(need), [String(a), String(d), String(need + 1)],
        '1 = ' + d + '/' + d + ', więc □ = ' + d + ' − ' + a + ' = ' + need + '。', { mode: 'fill' });
    },
    function () { // T06 同分母三個分數連加（和 < 1）
      var d = H.pick([9, 11]), a = 1, b = 2, c = 4;
      return H.mkQ(1, 'Oblicz: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a + b + c) + '/' + d, [(a + b + c) + '/' + (3 * d), (a + b) + '/' + d, (a + b + c + 1) + '/' + d],
        'Mianownik bez zmian, dodajemy liczniki: 1 + 2 + 4 = 7, co daje ' + (a + b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 同分母三個分數連減
      var d = H.pick([9, 11]), a = d - 1, b = 2, c = 3;
      return H.mkQ(1, 'Oblicz: ' + a + '/' + d + ' − ' + b + '/' + d + ' − ' + c + '/' + d + ' =',
        (a - b - c) + '/' + d, [(a - b + c) + '/' + d, (b + c) + '/' + d, (a - b - c + 1) + '/' + d],
        '(' + a + ' − ' + b + ' − ' + c + ')/' + d + ' = ' + (a - b - c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 1 連減兩個真分數
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(1, 'Oblicz: 1 - ' + a + '/' + d + ' − ' + b + '/' + d + ' =',
        (d - a - b) + '/' + d, [(a + b) + '/' + d, (d - a + b) + '/' + d, (d - a) + '/' + d],
        'Zamieniamy 1 na ' + d + '/' + d + '：(' + d + ' − ' + a + ' − ' + b + ')/' + d + ' = ' + (d - a - b) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T09 同分母加減混合（無括號）
      var d = H.pick([7, 9, 11]), a = H.ri(4, 6), b = H.ri(1, 3), c = 2;
      return H.mkQ(1, 'Oblicz: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' =',
        (a - b + c) + '/' + d, [(a - b - c >= 0 ? a - b - c : 1) + '/' + d, (a + b + c) + '/' + d, (a - b + c) + '/' + (3 * d)],
        'Obliczamy liczniki od lewej do prawej: ' + a + ' − ' + b + ' + ' + c + ' = ' + (a - b + c) + ', co daje ' + (a - b + c) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T10 吃薄餅合共（應用題）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4);
      return H.mkQ(1, 'Pizzę podzielono po równo na ' + d + ' kawałków. ' + p[0] + ' zjadł(a) ' + a + '/' + d + ' całości, a ' + p[1] + ' zjadł(a) ' + b + '/' + d + ' całości. Jaką część pizzy zjedli razem?',
        (a + b) + '/' + d + ' szt.', [(a + b) + '/' + (2 * d) + ' szt.', (d - a - b) + '/' + d + ' szt.', Math.abs(a - b) + '/' + d + ' szt.'],
        a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ' jabłek.', { mode: 'fill' });
    },
    function () { // T11 繩子剪去後餘下
      var d = 11, a = 9, b = H.ri(3, 5);
      return H.mkQ(1, 'Sznurek ma długość ' + a + '/' + d + ' m. Odcięto ' + b + '/' + d + ' m, ile metrów pozostało?',
        (a - b) + '/' + d + ' m', [(a + b) + '/' + d + ' m', b + '/' + d + ' m', (d - a + b) + '/' + d + ' m'],
        a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ' m.', { mode: 'fill' });
    },
    function () { // T12 與 1 互化判斷（多個分數相加是否等於 1）
      var d = 8;
      return H.mkQ(1, 'Wynik którego z poniższych działań jest równy dokładnie „1”?',
        '3/8 + 5/8', ['3/8 + 4/8', '1/4 + 2/4', '5/9 + 3/9'],
        '3/8 + 5/8 = 8/8 = 1; w pozostałych trzech przypadkach suma liczników nie jest równa mianownikowi.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 經典錯誤辨析：分母不可相加！（如 2/7 ＋ 3/7 ≠ 5/14！）
      var d = H.pick([7, 9, 11]), a = 2, b = 3;
      return H.mkQ(2, 'Kacper, obliczając „ ' + a + '/' + d + ' + ' + b + '/' + d + '”, napisał odpowiedź „ ' + (a + b) + '/' + (2 * d) + '”. Na czym polega jego błąd i jaki jest poprawny wynik?',
        'Przy dodawaniu ułamków o tym samym mianowniku nie dodajemy mianowników; poprawny wynik to ' + (a + b) + '/' + d,
        ['Policzył poprawnie, wynik to właśnie ' + (a + b) + '/' + (2 * d), 'Nie należy dodawać liczników; poprawny wynik to ' + a + '/' + (2 * d), 'Poprawny wynik to 1'],
        'Dodawanie ułamków o tym samym mianowniku oznacza, że liczba części (mianownik) pozostaje bez zmian, a dodajemy tylko wzięte części (liczniki), więc wynik to ' + (a + b) + '/' + d + '。',
        { mode: 'mc', trap: 'Błędne dodawanie mianowników przy dodawaniu/odejmowaniu ułamków o tym samym mianowniku' });
    },
    function () { // T14 [陷阱] 問「還餘下幾分之幾」（先加兩人吃的再用 1 減！）
      var p = H.pickTwo(H.NAMES), d = 9, a = H.ri(2, 3), b = H.ri(2, 4), rem = d - a - b;
      return H.mkQ(2, 'Jest jeden tort: ' + p[0] + ' zjadł(a) ' + a + '/' + d + ' całości, a ' + p[1] + ' zjadł(a) ' + b + '/' + d + ' całości. Jaka część tego tortu ZOSTAŁA?',
        rem + '/' + d, [(a + b) + '/' + d, (d - a) + '/' + d, (d - b) + '/' + d],
        'Razem zjedli ' + (a + b) + '/' + d + ', więc zostało 1 - ' + (a + b) + '/' + d + ' = ' + rem + '/' + d + ' (nie podawaj, ile zjedli razem!).',
        { mode: 'fill', trap: 'Pytanie o pozostałą część zamiast zjedzonej' });
    },
    function () { // T15 [陷阱] 同分母相減等於 0
      var d = H.ri(5, 11), a = H.ri(2, d - 1);
      return H.mkQ(2, 'Oblicz: ' + a + '/' + d + ' − ' + a + '/' + d + ' =',
        '0', ['1', '0/0', '1/' + d],
        'Odjęcie od siebie dwóch takich samych liczb zawsze daje 0 (0/' + d + ' = 0)。', { mode: 'mc', trap: 'Błędne zapisanie 1 lub 0/0 przy odejmowaniu dwóch równych ułamków' });
    },
    function () { // T16 [陷阱] 含括號的 1 減去分數和（1 － (a/d ＋ b/d)）
      var d = 11, a = H.ri(2, 4), b = H.ri(3, 5), rem = d - a - b;
      return H.mkQ(2, 'Oblicz: 1 - (' + a + '/' + d + ' + ' + b + '/' + d + ') =',
        rem + '/' + d, [(d - a + b) + '/' + d, (a + b) + '/' + d, (rem + 1) + '/' + d],
        'Najpierw obliczamy wyrażenie w nawiasie ' + a + '/' + d + ' + ' + b + '/' + d + ' = ' + (a + b) + '/' + d + ', a następnie odejmujemy je od 1 (' + d + '/' + d + '), otrzymując ' + rem + '/' + d + '。',
        { mode: 'fill', trap: 'Nie zmieniono znaku przy opuszczaniu nawiasu po minusie' });
    },
    function () { // T17 [陷阱] 減法未知數（a/d － □/d ＝ b/d）
      var d = 11, a = 9, b = H.ri(2, 5), x = a - b;
      return H.mkQ(2, 'Uzupełnij: ' + a + '/' + d + ' − □/' + d + ' = ' + b + '/' + d + ', jaką liczbę należy wpisać w okienko □?',
        String(x), [String(a + b), String(d - b), String(x + 1)],
        'Odejmujemy liczniki: ' + a + ' − □ = ' + b + ' → □ = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Szukanie nieznanego odjemnika w odejmowaniu ułamków' });
    },
    function () { // T18 [陷阱] 逆向比較分數（「甲比乙多 2/9，知甲求乙」）
      var d = 9, a = 7, diff = 2, b = a - diff;
      return H.mkQ(2, 'Czerwony pasek papieru ma ' + a + '/' + d + ' m i jest „dłuższy” od żółtego paska o ' + diff + '/' + d + ' m. Ile metrów długości ma żółty pasek?',
        b + '/' + d + ' m', ['1 m', (a + diff) + '/' + d + ' m', (d - b) + '/' + d + ' m'],
        'Czerwony pasek jest dłuższy, czyli żółty pasek jest krótszy — używamy odejmowania: ' + a + '/' + d + ' − ' + diff + '/' + d + ' = ' + b + '/' + d + ' m.',
        { mode: 'fill', trap: 'Odwrócone porównanie: przy słowie „dłuższy” należy odjąć' });
    },
    function () { // T19 [高階] 全班人數三部分（步行＋坐車＋其餘，列式應用題）
      var d = 11, w = 3, bus = 5, rem = d - w - bus;
      return H.mkQ(3, '(Zadanie z zapisem działania) Wśród uczniów całej klasy pieszo do szkoły chodzi ' + w + '/' + d + ', autobusem jeździ ' + bus + '/' + d + ', a wszyscy pozostali jadą metrem. Jaką część klasy stanowią uczniowie dojeżdżający metrem? (Zapisz działanie z użyciem nawiasów.)',
        rem + '/' + d, [(w + bus) + '/' + d, (bus - w) + '/' + d, (d - w) + '/' + d],
        'Zapis działania: 1 - (' + w + '/' + d + ' + ' + bus + '/' + d + ') = 1 − ' + (w + bus) + '/' + d + ' = ' + rem + '/' + d + '。',
        { mode: 'word', trap: 'Traktuj całą klasę jako całość 1, a następnie odejmij sumę w nawiasie' });
    },
    function () { // T20 [高階] 喝去再倒回（加減混合生活題）
      var d = 9, start = 7, drink = 4, add = 5;
      var ans = start - drink + add; // 8/9
      return H.mkQ(3, '(Zadanie z zapisem działania) W bidonie było początkowo ' + start + '/' + d + ' L wody, na lekcji WF wypito ' + drink + '/' + d + ' L, a na przerwie dolano jeszcze ' + add + '/' + d + ' L. Ile litrów wody jest teraz w bidonie? Ile litrów brakuje do pełnego 1 L?',
        'Obecnie jest ' + ans + '/' + d + ' L, brakuje ' + (d - ans) + '/' + d + ' L',
        ['Obecnie jest ' + (start - drink) + '/' + d + ' L, brakuje ' + (d - start + drink) + '/' + d + ' L',
         'Obecnie jest 1 L, brakuje 0 L',
         'Obecnie jest ' + (ans - 1) + '/' + d + ' L, brakuje ' + (d - ans + 1) + '/' + d + ' L'],
        'Obecnie = ' + start + '/' + d + ' − ' + drink + '/' + d + ' + ' + add + '/' + d + ' = ' + ans + '/' + d + ' L; do 1 L brakuje 1 - ' + ans + '/' + d + ' = ' + (d - ans) + '/' + d + ' L.',
        { mode: 'word', trap: 'Dwuczęściowe pytanie: dodawanie i odejmowanie ułamków oraz dopełnianie do 1' });
    }
  ];

  // =========================================================================
  // 08. MATH-P3-08-MMKM：毫米（mm）與公里（km）（20 種題型，附直尺 SVG！）
  // =========================================================================
  B.P3['MATH-P3-08-MMKM'] = [
    function () { // T01 0 cm 起讀直尺毫米長度（附 SVG）
      var mm = H.pick([24, 33, 38, 42, 47, 53]);
      return H.mkQ(1, 'Spójrz na linijkę na rysunku. Jaka jest długość tej gumki do mazania w milimetrach (mm)?',
        mm + ' mm', [H.fmt(mm / 10, 1) + ' mm', (mm + 10) + ' mm', (mm - 5) + ' mm'],
        'Od 0 cm do ' + Math.floor(mm / 10) + ' cm i ' + (mm % 10) + ' małych działek, czyli ' + mm + ' mm (' + mm + ' mm)。',
        { mode: 'fill', svg: H.SVG3.ruler(0, mm, 'gumka') });
    },
    function () { // T02 厘米化毫米（1 cm ＝ 10 mm）
      var cm = H.ri(4, 18);
      return H.mkQ(1, cm + ' cm to ile milimetrów (mm)?',
        (cm * 10) + ' mm', [(cm * 100) + ' mm', (cm * 1000) + ' mm', cm + ' mm'],
        '1 cm = 10 mm, więc ' + cm + ' × 10 = ' + (cm * 10) + ' mm。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X cm Y mm 化毫米
      var cm = H.ri(3, 9), mm = H.ri(2, 8), tot = cm * 10 + mm;
      return H.mkQ(1, '"' + cm + ' cm ' + mm + ' mm” to ile milimetrów?',
        tot + ' mm', [(cm * 100 + mm) + ' mm', (cm + mm) + ' mm', (tot + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm, plus ' + mm + ' mm = ' + tot + ' mm.', { mode: 'fill' });
    },
    function () { // T04 毫米化複名數（cm 和 mm）
      var cm = H.ri(5, 14), mm = H.ri(1, 9), tot = cm * 10 + mm;
      return H.mkQ(1, tot + ' mm to ile centymetrów i ile milimetrów?',
        cm + ' cm ' + mm + ' mm', [mm + ' cm ' + cm + ' mm', (cm + 1) + ' cm ' + mm + ' mm', '0 cm ' + tot + ' mm'],
        tot + ' ÷ 10 = ' + cm + ' cm, reszta ' + mm + ' mm.', { mode: 'mc' });
    },
    function () { // T05 公里化米（1 km ＝ 1000 m）
      var km = H.ri(2, 9);
      return H.mkQ(1, km + ' km to ile metrów (m)?',
        (km * 1000) + ' m', [(km * 100) + ' m', (km * 10) + ' m', (km * 10000) + ' m'],
        '1 km = 1000 m, więc ' + km + ' km = ' + (km * 1000) + ' m.', { mode: 'fill' });
    },
    function () { // T06 複合單位：X km Y m 化米
      var km = H.ri(2, 7), m = H.pick([150, 240, 380, 650, 820]), tot = km * 1000 + m;
      return H.mkQ(1, '"' + km + ' km ' + m + ' m” to ile metrów?',
        tot + ' m', [(km * 100 + m) + ' m', (km + m) + ' m', (tot + 100) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, plus ' + m + ' m = ' + tot + ' m.', { mode: 'fill' });
    },
    function () { // T07 米化複名數（km 和 m）
      var km = H.ri(3, 8), m = H.pick([250, 420, 680, 750]), tot = km * 1000 + m;
      return H.mkQ(1, tot + ' m to ile kilometrów i ile metrów?',
        km + ' km ' + m + ' m', [(km * 10) + ' km ' + m + ' m', km + ' km ' + (m / 10) + ' m', (km + 1) + ' km ' + m + ' m'],
        'Każde 1000 m to 1 km, więc ' + tot + ' m = ' + km + ' km ' + m + ' m.', { mode: 'mc' });
    },
    function () { // T08 選擇合適長度單位（mm / cm / m / km）
      var pack = H.pick([
        ['grubość monety 1 zł', 'milimetr (mm)', 'centymetr (cm)', 'metr (m)', 'kilometr (km)'],
        ['długość tunelu podwodnego', 'kilometr (km)', 'centymetr (cm)', 'milimetr (mm)', 'decymetr'],
        ['grubość podręcznika do matematyki', 'milimetr (mm)', 'metr (m)', 'kilometr (km)', 'litr (L)'],
        ['całkowity dystans maratonu', 'kilometr (km)', 'milimetr (mm)', 'centymetr (cm)', 'gram (g)']
      ]);
      return H.mkQ(1, 'Do pomiaru cechy „ ' + pack[0] + '” — która jednostka długości jest najodpowiedniejsza?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Do bardzo cienkich i drobnych przedmiotów używamy milimetrów (mm); do długich tras, tuneli i maratonów — kilometrów (km).', { mode: 'mc' });
    },
    function () { // T09 米化毫米（1 m ＝ 1000 mm）
      var m = H.ri(2, 6);
      return H.mkQ(1, m + ' m to ile milimetrów?',
        (m * 1000) + ' mm', [(m * 100) + ' mm', (m * 10) + ' mm', (m * 10000) + ' mm'],
        '1 m = 100 cm = 1000 mm, więc ' + m + ' m = ' + (m * 1000) + ' mm.', { mode: 'fill' });
    },
    function () { // T10 400 米運動場跑幾圈是 2 公里
      var km = H.pick([2, 4]);
      var laps = (km * 1000) / 400;
      return H.mkQ(1, 'Jedno okrążenie bieżni ma długość 400 m. Aby przebiec ' + km + ' km, ile okrążeń trzeba zrobić?',
        laps + ' okrążeń', [(laps * 2) + ' okrążeń', (laps - 1) + ' okrążeń', (km * 4) + ' okrążeń'],
        km + ' km = ' + (km * 1000) + ' m; ' + (km * 1000) + ' ÷ 400 = ' + laps + ' okrążeń.', { mode: 'fill' });
    },
    function () { // T11 簡單長度加減（單位已統一）
      var a = H.ri(35, 65), b = H.ri(18, 32);
      return H.mkQ(1, 'Czerwona wstążka ma długość ' + a + ' mm, a niebieska wstążka ma długość ' + b + ' mm. Ile milimetrów wynosi łączna długość obu wstążek?',
        (a + b) + ' mm', [(a - b) + ' mm', (a + b) * 10 + ' mm', (a + b + 10) + ' mm'],
        a + ' + ' + b + ' = ' + (a + b) + ' mm.', { mode: 'fill' });
    },
    function () { // T12 半公里等於多少米
      return H.mkQ(1, '„Pół kilometra” to ile metrów?',
        '500 m', ['50 m', '5000 m', '100 m'],
        '1 km = 1000 m, pół kilometra = 1000 ÷ 2 = 500 m.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 斷尺量度！（物件由 2 cm 開始量，附直尺 SVG！）
      var startMm = 20, lenMm = H.pick([26, 33, 37, 42]);
      var endMm = startMm + lenMm;
      return H.mkQ(2, 'Spójrz na rysunek: spinacz biurowy nie jest przyłożony do 0 cm! Zaczyna się przy 2 cm. Jaka jest jego rzeczywista długość w milimetrach (mm)?',
        lenMm + ' mm', [endMm + ' mm', (endMm - 10) + ' mm', (lenMm + 10) + ' mm'],
        'Od wskazania końca przedmiotu należy odjąć wskazanie początku: ' + endMm + ' mm − ' + startMm + ' mm = ' + lenMm + ' mm (nie odczytuj bezpośrednio wskazania końca ' + endMm + ' mm!)。',
        { mode: 'fill', svg: H.SVG3.ruler(startMm, lenMm, 'spinacz biurowy'), trap: 'Zapomniano odjąć wartość początkową przy mierzeniu uszkodzoną linijką' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（3 km 45 m ＝ 3045 m，不是 345 m！）
      var km = H.ri(2, 8), m = H.ri(15, 85), tot = km * 1000 + m;
      return H.mkQ(2, '"' + km + ' km ' + m + ' m” to ile metrów? (Uważaj, aby dopisać 0 na miejscu setek!)',
        tot + ' m', [(km * 100 + m) + ' m', (km * 1000 + m * 10) + ' m', (km + m) + ' m'],
        km + ' km = ' + (km * 1000) + ' m, plus ' + m + ' m = ' + tot + ' m (a nie ' + (km * 100 + m) + ' m!).',
        { mode: 'fill', trap: 'Brak zera na miejscu setek przy zamianie kilometrów na metry' });
    },
    function () { // T15 [陷阱] 混合單位由短至長排序（mm, cm, m, km，全對才給分）
      return H.mkQ(2, 'Uporządkuj długości „800 mm, 2 m, 150 cm, 1 km” od NAJKRÓTSZEJ do NAJDŁUŻSZEJ (punktacja tylko za całą poprawną kolejność):',
        '800 mm < 150 cm < 2 m < 1 km',
        ['150 cm < 800 mm < 2 m < 1 km', '2 m < 150 cm < 800 mm < 1 km', '1 km < 2 m < 150 cm < 800 mm'],
        'Zamień wszystko na centymetry, aby porównać: 800 mm = 80 cm < 150 cm < 2 m = 200 cm < 1 km = 100 000 cm.',
        { mode: 'mc', trap: 'Nie porównuj samych liczb przy porządkowaniu różnych jednostek długości' });
    },
    function () { // T16 [陷阱] 混合單位減法（1 km － 350 m 或 5 cm － 18 mm）
      var cm = H.ri(5, 9), mm = H.ri(14, 38), ans = cm * 10 - mm;
      return H.mkQ(2, 'Ołówek miał początkowo długość ' + cm + ' cm. Po zużyciu ' + mm + ' mm, ile „milimetrów” zostało?',
        ans + ' mm', [(cm - mm > 0 ? cm - mm : mm - cm) + ' mm', (cm * 100 - mm) + ' mm', (ans + 10) + ' mm'],
        cm + ' cm = ' + (cm * 10) + ' mm; ' + (cm * 10) + ' − ' + mm + ' = ' + ans + ' mm.',
        { mode: 'fill', trap: 'Bezpośrednie odejmowanie centymetrów i milimetrów bez ujednolicenia jednostek' });
    },
    function () { // T17 [陷阱] 比較「3 km 80 m」與「3 800 m」
      var km = H.ri(2, 6), m = H.pick([50, 60, 80]);
      var v1 = km * 1000 + m, v2 = km * 1000 + m * 10;
      return H.mkQ(2, 'Porównaj „ ' + km + ' km ' + m + ' m” i „ ' + v2 + ' m” — która z tych długości jest większa? O ile metrów się różnią?',
        v2 + ' m jest dłuższe, różnica wynosi ' + (v2 - v1) + ' m',
        ['Oba są równej długości', km + ' km ' + m + ' m jest dłuższe, różnica wynosi ' + (v2 - v1) + ' m', v2 + ' m jest dłuższe, różnica wynosi ' + m + ' m'],
        km + ' km ' + m + ' m = ' + v1 + ' m; jest krótsze od ' + v2 + ' m o ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' m!',
        { mode: 'mc', trap: 'Błędne zapisanie 3 km 80 m jako 3800 m' });
    },
    function () { // T18 [陷阱] 疊書厚度計算（mm 化 cm）
      var mm = H.pick([15, 25, 35]), n = 4, totMm = mm * n, totCm = totMm / 10;
      return H.mkQ(2, 'Jeden komiks ma grubość ' + mm + ' mm. Jeśli ułożymy na sobie ' + n + ' takich samych komiksów, jaka będzie ich łączna grubość w „centymetrach”?',
        totCm + ' cm', [totMm + ' cm', (totMm * 10) + ' cm', (totCm + 1) + ' cm'],
        'Łączna grubość = ' + mm + ' × ' + n + ' = ' + totMm + ' mm = ' + totCm + ' cm (uważaj, pytanie dotyczy centymetrów!).',
        { mode: 'fill', trap: 'Zapomniano przeliczyć wynik z milimetrów na centymetry' });
    },
    function () { // T19 [高階] 行山總距離與還差幾米達目標（列式應用題）
      var targetKm = 3, walked = H.pick([1450, 1680, 1850]), rem = targetKm * 1000 - walked;
      return H.mkQ(3, '(Zadanie z zapisem działania) Szlak turystyczny ma długość ' + targetKm + ' km. Janek przeszedł już ' + walked + ' m. Ile metrów musi jeszcze przejść, aby dotrzeć do końca szlaku?',
        rem + ' m', [(walked - targetKm) + ' m', (rem + 1000) + ' m', (targetKm * 100 - walked > 0 ? targetKm * 100 - walked : rem - 100) + ' m'],
        targetKm + ' km = ' + (targetKm * 1000) + ' m; brakuje jeszcze ' + (targetKm * 1000) + ' − ' + walked + ' = ' + rem + ' m.',
        { mode: 'word', trap: 'Zamiana kilometrów na metry i odejmowanie z pożyczaniem' });
    },
    function () { // T20 [高階] 三段接駁長度（含重疊 8 mm 貼合）
      var len = 45, ov = 8; // 兩條各長 45 mm 的紙條重疊 8 mm 貼成一條長紙條
      var ans = len * 2 - ov;
      return H.mkQ(3, '(Zadanie z zapisem działania) Dwa paski kolorowego papieru, każdy o długości ' + len + ' mm, sklejono w jeden długi pasek, przy czym zakładka w miejscu sklejenia ma długość ' + ov + ' mm. Jaka jest łączna długość sklejonego paska w milimetrach?',
        ans + ' mm', [(len * 2) + ' mm', (len * 2 + ov) + ' mm', (len * 2 - 2 * ov) + ' mm'],
        'Działanie: ' + len + ' × 2 − ' + ov + ' = 90 − ' + ov + ' = ' + ans + ' mm (zakładkę odejmujemy tylko 1 raz!).',
        { mode: 'word', trap: 'Przy sklejaniu na zakładkę należy odjąć długość zakładki 1 raz' });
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
      return H.mkQ(1, 'Przelicz godzinę „popołudniową ' + h + ':' + pad2(m) + '” na zapis 24-godzinny (punktacja tylko za całą poprawną odpowiedź):',
        ans, [pad2(h) + ':' + pad2(m), pad2(h + 10) + ':' + pad2(m), 'po południu, godz. ' + ans],
        'Do liczby godzin czasu popołudniowego dodaj 12 i usuń określenie „po południu”: ' + h + ' + 12 = ' + (h + 12) + ', co daje ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 上午 12 小時制轉 24 小時制（補前導 0！）
      var h = H.ri(6, 9), m = H.pick([8, 15, 30, 42]);
      var ans = pad2(h) + ':' + pad2(m);
      return H.mkQ(1, 'Przelicz godzinę „poranną ' + h + ':' + pad2(m) + '” na zapis 24-godzinny (punktacja tylko za całą poprawną odpowiedź):',
        ans, [pad2(h + 12) + ':' + pad2(m), 'przed południem, godz. ' + ans, h + ':' + pad2(m) + '0'],
        'Dla godzin od 1 do 11 rano zachowaj liczbę godzin (dopisując wiodące 0, jeśli jest jednocyfrowa) i usuń określenie „rano”, zapisując ' + ans + '。', { mode: 'mc' });
    },
    function () { // T03 看電子鐘（24 小時制）轉 12 小時制（附 SVG）
      var h24 = H.ri(13, 22), m = H.pick([10, 25, 40, 55]);
      var h12 = h24 - 12;
      var tStr = pad2(h24) + ':' + pad2(m);
      return H.mkQ(1, 'Odczytaj godzinę z zegara cyfrowego w systemie 24-godzinnym i zapisz ją w systemie 12-godzinnym (podaj przed południem / po południu; punktacja tylko za całą poprawną odpowiedź):',
        'po południu, godz. ' + h12 + ':' + pad2(m),
        ['przed południem, godz. ' + h12 + ':' + pad2(m), 'po południu, godz. ' + h24 + ':' + pad2(m), 'po południu, godz. ' + (h12 + 2) + ':' + pad2(m)],
        h24 + ' > 12, po odjęciu 12 otrzymujemy po południu ' + h12 + ':' + pad2(m) + '。',
        { mode: 'mc', svg: H.SVG3.clockDigital(tStr) });
    },
    function () { // T04 分化秒（1 分鐘 ＝ 60 秒）
      var min = H.ri(2, 6);
      return H.mkQ(1, min + ' min to ile sekund?',
        (min * 60) + ' s', [(min * 100) + ' s', (min * 10) + ' s', (min + 60) + ' s'],
        '1 minuta = 60 sekund, więc ' + min + ' × 60 = ' + (min * 60) + ' s.', { mode: 'fill' });
    },
    function () { // T05 分和秒化秒（如 2 分 25 秒）
      var min = H.ri(1, 4), sec = H.ri(12, 48), tot = min * 60 + sec;
      return H.mkQ(1, '"' + min + ' min ' + sec + ' s” to łącznie ile sekund?',
        tot + ' s', [(min * 100 + sec) + ' s', (min + sec) + ' s', (tot + 60) + ' s'],
        min + ' × 60 + ' + sec + ' = ' + (min * 60) + ' + ' + sec + ' = ' + tot + ' s.', { mode: 'fill' });
    },
    function () { // T06 秒化分和秒（如 145 秒）
      var min = H.ri(2, 4), sec = H.ri(10, 50), tot = min * 60 + sec;
      return H.mkQ(1, tot + ' s to ile minut i ile sekund?',
        min + ' min ' + sec + ' s', [(min - 1) + ' min ' + (sec + 60) + ' s', (min + 1) + ' min ' + sec + ' s', '1 min ' + (tot - 100) + ' s'],
        tot + ' ÷ 60 = ' + min + ' min, reszta ' + sec + ' s.', { mode: 'mc' });
    },
    function () { // T07 秒針走 1 大格是幾秒
      var big = H.ri(2, 7);
      return H.mkQ(1, 'Wskazówka sekundowa na tarczy zegara przesunęła się zgodnie z ruchem wskazówek zegara od liczby 12 do liczby ' + big + '. Ile sekund minęło?',
        (big * 5) + ' s', [big + ' s', (big * 10) + ' s', (big * 60) + ' s'],
        'Przejście wskazówki sekundowej o 1 dużą działkę trwa 5 s, więc przejście o ' + big + ' dużych działek = ' + big + ' × 5 = ' + (big * 5) + ' s.', { mode: 'fill' });
    },
    function () { // T08 24 小時制計算經過時間（整小時／分鐘）
      var h1 = H.ri(9, 13), m1 = 15, dh = H.ri(2, 4), dm = 20;
      var h2 = h1 + dh, m2 = m1 + dm;
      return H.mkQ(1, 'Film rozpoczął się o ' + pad2(h1) + ':' + pad2(m1) + ' , a zakończył o ' + pad2(h2) + ':' + pad2(m2) + ' . Ile czasu trwał film?',
        dh + ' godz. ' + dm + ' min', [(dh + 1) + ' godz. ' + dm + ' min', dh + ' godz. ' + (dm + 15) + ' min', (dh - 1) + ' godz. ' + dm + ' min'],
        pad2(h2) + ':' + pad2(m2) + ' − ' + pad2(h1) + ':' + pad2(m1) + ' = ' + dh + ' godz. ' + dm + ' min.', { mode: 'mc' });
    },
    function () { // T09 24 小時制推算結束時間
      var h1 = H.ri(14, 17), m1 = 20, dh = 2, dm = 35;
      return H.mkQ(1, 'Koncert rozpoczął się o ' + pad2(h1) + ':' + pad2(m1) + ' i trwał ' + dh + ' godz. ' + dm + ' min. O której godzinie zakończył się koncert? (Odpowiedz w zapisie 24-godzinnym.)',
        pad2(h1 + dh) + ':' + pad2(m1 + dm),
        [pad2(h1 + dh - 12) + ':' + pad2(m1 + dm), pad2(h1 + dh + 1) + ':' + pad2(m1 + dm), pad2(h1 + dh) + ':' + pad2(m1)],
        'Dodaj godziny do godzin, minuty do minut: ' + pad2(h1 + dh) + ':' + pad2(m1 + dm) + '。', { mode: 'fill' });
    },
    function () { // T10 選擇合適時間單位（秒 / 分 / 時）
      var pack = H.pick([
        ['przebiegnięcie biegu na 100 m', 'sekunda', 'minuta', 'godz.', 'dni'],
        ['jedno klaśnięcie w dłonie', 'sekunda', 'minuta', 'godz.', 'tydzień'],
        ['jedna lekcja matematyki', 'minuta', 'sekunda', 'godz.', 'dni']
      ]);
      return H.mkQ(1, 'Do pomiaru cechy „ ' + pack[0] + '” — która jednostka czasu jest najodpowiedniejsza?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Do bardzo krótkich czynności lub sprintów używamy „sekund”; do lekcji trwającej ok. 35 min — „minut”.', { mode: 'mc' });
    },
    function () { // T11 24 小時制比較先後
      return H.mkQ(1, 'Która z poniższych godzin tego samego dnia jest najwcześniejsza?',
        '08:45', ['13:10', '09:05', '18:00'],
        'W systemie 24-godzinnym porównujemy bezpośrednio liczby: 08:45 jest najmniejsze, czyli najwcześniej.', { mode: 'mc' });
    },
    function () { // T12 一天等於 24 小時
      return H.mkQ(1, 'Wskazówka godzinowa wykonała na tarczy zegara dokładnie „2 pełne obroty”. Ile czasu minęło?',
        '1 doba (24 godziny)', ['12 godzin', '2 godziny', '60 minut'],
        '1 obrót wskazówki godzinowej to 12 godzin, więc 2 obroty = 24 godziny = 1 doba.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 午夜 12:15（上午 12:15）轉 24 小時制 ＝ 00:15！（頭號香港必考大伏！）
      var m = H.pick([10, 15, 25, 40]);
      return H.mkQ(2, 'Zamień późnonocną godzinę „12: ' + pad2(m) + '” na system 24-godzinny (punkty tylko za pełną poprawność, uważaj na północ!):',
        '00:' + pad2(m), ['12:' + pad2(m), '24:' + pad2(m), '01:' + pad2(m)],
        'Północ (godzina 12 w nocy) to początek dnia, dlatego w systemie 24-godzinnym zapisujemy ją jako „00”! Zatem 12: ' + pad2(m) + ' = 00:' + pad2(m) + '(12:' + pad2(m) + ' to południe!).',
        { mode: 'mc', trap: 'Zamiana północy (12 w nocy) na godzinę 00 w systemie 24-godzinnym' });
    },
    function () { // T14 [陷阱] 中午「下午 12:30」轉 24 小時制 ＝ 12:30（不可加 12 變 24:30！）
      var m = H.pick([15, 20, 30, 45]);
      return H.mkQ(2, 'Zamień południową godzinę „12: ' + pad2(m) + '” na zapis 24-godzinny (punktacja tylko za całą poprawną odpowiedź):',
        '12:' + pad2(m), ['24:' + pad2(m), '00:' + pad2(m), 'po południu 12: ' + pad2(m)],
        'Od 12:00 do 12:59 w południe w systemie 24-godzinnym zostaje „12” bez dodawania 12, czyli 12: ' + pad2(m) + ' (nie istnieje godzina 24: ' + pad2(m) + '!)。',
        { mode: 'mc', trap: 'Błędne dodanie 12 do godziny 12 w południe (daje 24)' });
    },
    function () { // T15 [陷阱] 電子鐘 00:35 轉 12 小時制 ＝ 上午 12:35（附 SVG）
      var m = H.pick([18, 25, 35, 50]);
      return H.mkQ(2, 'Spójrz na zegar elektroniczny na rysunku i zapisz tę godzinę w systemie 12-godzinnym (punkty tylko za pełną poprawność):',
        'przed południem 12: ' + pad2(m), ['po południu 12: ' + pad2(m), 'przed południem 00: ' + pad2(m), 'wieczorem 00: ' + pad2(m)],
        '00:' + pad2(m) + ' to chwila po północy; w systemie 12-godzinnym zapisujemy ją jako „przed południem 12: ' + pad2(m) + '"。',
        { mode: 'mc', svg: H.SVG3.clockDigital('00:' + pad2(m)), trap: 'Zamiana 00:XX na system 12-godzinny daje przed południem 12:XX' });
    },
    function () { // T16 [陷阱] 橫跨中午的 12 小時制經過時間（先轉 24 小時制最不易錯！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 4);
      var diffH = (h2 + 12) - h1;
      return H.mkQ(2, 'Wystawa jest otwarta od „ ' + h1 + ':30 rano” do „ ' + h2 + ':30 po południu”. Ile łącznie godzin jest otwarta?',
        diffH + ' godz.', [Math.abs(h1 - h2) + ' godz.', (diffH - 1) + ' godz.', (diffH + 1) + ' godz.'],
        'Najpierw zamień na system 24-godzinny: rano ' + h1 + ':30 = ' + pad2(h1) + ':30, po południu ' + h2 + ':30 = ' + (h2 + 12) + ':30; po odjęciu otrzymujemy ' + diffH + ' godz. (nie obliczaj ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Pominięcie zamiany na system 24-godzinny przy liczeniu czasu przez południe' });
    },
    function () { // T17 [陷阱] 減法退位（1 小時 ＝ 60 分鐘，不是 100 分鐘！）
      var h1 = 14, m1 = 45, h2 = 16, m2 = 20; // 16:20 - 14:45 = 1 小時 35 分鐘
      return H.mkQ(2, 'Konkurs matematyczny rozpoczął się o 14:45, a zakończył o 16:20. Ile czasu trwał konkurs? (Uwaga: 1 godzina = 60 minut!)',
        '1 godzina 35 minut', ['2 godziny 25 minut', '1 godzina 75 minut', '1 godzina 25 minut'],
        'Od 20 minut nie można odjąć 45 minut, więc pożyczamy 1 godzinę = 60 minut: 15:80 - 14:45 = 1 godzina 35 minut (nie pożyczamy 100!).',
        { mode: 'mc', trap: 'Błędne traktowanie pożyczania przy odejmowaniu czasu jak systemu dziesiętnego (100 zamiast 60)' });
    },
    function () { // T18 [陷阱] 賽跑時間越短越快（秒與分秒比較）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, 'W biegu na 400 m ' + p[0] + ' miał(a) czas 1 min 15 s, a ' + p[1] + ' miał(a) czas 80 s. Kto pobiegł szybciej i o ile sekund?',
        p[0] + ' pobiegł(a) szybciej o 5 s', [p[1] + ' pobiegł(a) szybciej o 5 s', p[0] + ' pobiegł(a) szybciej o 35 s', 'Oboje idą tak samo szybko'],
        '1 min 15 s = 60 + 15 = 75 s < 80 s; im krótszy czas, tym szybciej, więc ' + p[0] + ' pobiegł(a) szybciej o 80 - 75 = 5 s!',
        { mode: 'mc', trap: 'Zamiana minut na sekundy oraz zasada: krótszy czas biegu oznacza większą prędkość' });
    },
    function () { // T19 [高階] 已知結束時間和時長，倒推開始時間（跨整點退位，列式應用題）
      return H.mkQ(3, '(Zadanie tekstowe) Przedstawienie teatralne trwało 1 godzinę 45 minut i zakończyło się o 20:15. O której godzinie się rozpoczęło? (Odpowiedz w systemie 24-godzinnym)',
        '18:30', ['19:30', '18:70', '22:00'],
        '20:15 po pożyczeniu 1 godziny daje 19:75; po odjęciu 1 godziny 45 minut = początek o 18:30.',
        { mode: 'word', trap: 'Obliczanie czasu rozpoczęcia wstecz z pożyczaniem w systemie sześćdziesiątkowym (60)' });
    },
    function () { // T20 [高階] 跨午夜經過時間計算（22:30 至翌日 06:15）
      return H.mkQ(3, '(Zadanie tekstowe) Kacper poszedł spać wieczorem o 22:30, a wstał następnego dnia rano o 06:15. Ile czasu spał łącznie?',
        '7 godzin 45 minut', ['8 godzin 15 minut', '16 godzin 15 minut', '8 godzin 45 minut'],
        'Liczenie etapami: od 22:30 do 24:00 (północ) = 1 godzina 30 minut; dodajemy od 00:00 do 06:15 = 6 godzin 15 minut; razem 7 godzin 45 minut!',
        { mode: 'word', trap: 'Obliczanie czasu przez północ etapami' });
    }
  ];

  // =========================================================================
  // 10. MATH-P3-10-CAPACITY：升（L）與毫升（mL）與量杯讀數（20 種題型，附量杯 SVG！）
  // =========================================================================
  B.P3['MATH-P3-10-CAPACITY'] = [
    function () { // T01 讀量杯液面刻度（1 L 量杯，每格 100 mL，附 SVG）
      var val = H.pick([300, 400, 600, 700, 800, 900]);
      return H.mkQ(1, 'Spójrz na miarkę na rysunku. Ile mililitrów (mL) wody jest w środku?',
        val + ' mL', [(val + 100) + ' mL', (val - 100) + ' mL', (val / 10) + ' mL'],
        'Poziom cieczy wskazuje dokładnie podziałkę ' + val + ' mL。',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val) });
    },
    function () { // T02 升化毫升（1 L ＝ 1000 mL）
      var L = H.ri(2, 9);
      return H.mkQ(1, L + ' L — ile to mililitrów (mL)?',
        (L * 1000) + ' mL', [(L * 100) + ' mL', (L * 10) + ' mL', (L * 10000) + ' mL'],
        '1 litr = 1 000 mililitrów, więc ' + L + ' L = ' + (L * 1000) + ' mL。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 升 Y 毫升化毫升
      var L = H.ri(2, 6), ml = H.pick([150, 250, 480, 650, 820]), tot = L * 1000 + ml;
      return H.mkQ(1, '"' + L + ' L ' + ml + ' mL” — ile to mililitrów (mL)?',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L + ml) + ' mL', (tot + 100) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL, plus ' + ml + ' mL = ' + tot + ' mL.', { mode: 'fill' });
    },
    function () { // T04 毫升化升和毫升
      var L = H.ri(2, 7), ml = H.pick([350, 420, 680, 750]), tot = L * 1000 + ml;
      return H.mkQ(1, tot + ' mL — ile to litrów i mililitrów?',
        L + ' L ' + ml + ' mL', [(L * 10) + ' L ' + ml + ' mL', L + ' L ' + (ml / 10) + ' mL', (L + 1) + ' L ' + ml + ' mL'],
        tot + ' mL = ' + (L * 1000) + ' mL + ' + ml + ' mL = ' + L + ' L ' + ml + ' mL.', { mode: 'mc' });
    },
    function () { // T05 選擇合適容量單位（L 或 mL）
      var pack = H.pick([
        ['kartonik herbaty cytrynowej (250 jednostka)', 'mililitr (mL)', 'litr (L)', 'gram (g)', 'milimetr (mm)'],
        ['ilość wody w akwarium (40 jednostka)', 'litr (L)', 'mililitr (mL)', 'kilogram (kg)', 'metr (m)'],
        ['krople do oczu (15 jednostka)', 'mililitr (mL)', 'litr (L)', 'centymetr (cm)', 'kilogram (kg)'],
        ['pojemność wanny (180 jednostka)', 'litr (L)', 'mililitr (mL)', 'kilometr (km)', 'milimetr (mm)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '” — jaka jednostka pojemności najlepiej pasuje w nawiasie?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Małe napoje i krople mierzymy w mililitrach (mL); akwarium, wiadro i wannę w litrach (L).', { mode: 'mc' });
    },
    function () { // T06 500 mL 量杯讀數（每格 100 mL，附 SVG）
      var val = H.pick([200, 300, 400]);
      return H.mkQ(1, 'Spójrz na miarkę 500 mL na rysunku. Ile mililitrów cieczy się w niej znajduje?',
        val + ' mL', [(val + 50) + ' mL', (val - 50) + ' mL', (val * 2) + ' mL'],
        'Poziom cieczy wskazuje dokładnie ' + val + ' mL na podziałce.',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val) });
    },
    function () { // T07 1 升可倒滿幾杯 250 mL（或 200 mL）
      var cup = H.pick([200, 250, 500]), cnt = 1000 / cup;
      return H.mkQ(1, 'Ile kubków można dokładnie napełnić 1 litrem świeżego mleka, jeśli każdy ma pojemność ' + cup + ' mL?',
        cnt + ' szt.', [(cnt * 2) + ' szt.', (cnt + 1) + ' szt.', '10 liczb'],
        '1 L = 1 000 mL; 1 000 ÷ ' + cup + ' = ' + cnt + ' jabłek.', { mode: 'fill' });
    },
    function () { // T08 毫升直接加法（多瓶合共）
      var each = H.pick([250, 330, 350, 375]), n = H.ri(3, 5), tot = each * n;
      return H.mkQ(1, 'W jednej puszce napoju jest ' + each + ' mL. Jeśli kupisz ' + n + ' szt., ile mL napoju będzie łącznie?',
        tot + ' mL', [(tot + each) + ' mL', (each + n) + ' mL', (tot - each) + ' mL'],
        each + ' × ' + n + ' = ' + tot + ' mL。', { mode: 'fill' });
    },
    function () { // T09 兩杯水相加湊滿 1 升
      var a = H.pick([350, 420, 640, 730]), need = 1000 - a;
      return H.mkQ(1, 'W miarce było początkowo ' + a + ' mL wody. Ile jeszcze mL wody trzeba dolać, aby było dokładnie 1 L?',
        need + ' mL', [(100 - a > 0 ? 100 - a : need + 100) + ' mL', (need - 100) + ' mL', (1000 + a) + ' mL'],
        '1 L = 1 000 mL; 1 000 - ' + a + ' = ' + need + ' mL.', { mode: 'fill' });
    },
    function () { // T10 容量比較（L 與 mL 互比）
      var a = 2500, b = 3; // 2500 mL vs 3 L
      return H.mkQ(1, 'Dzbanek A ma pojemność 2 500 mL, a dzbanek B ma pojemność 3 L. Który dzbanek ma większą pojemność i o ile mililitrów?',
        'Dzbanek B jest większy o 500 mL', ['Dzbanek A jest większy o 500 mL', 'Oba mają taką samą pojemność', 'Dzbanek B jest większy o 1 500 mL'],
        '3 L = 3 000 mL > 2 500 mL; różnica to 3 000 - 2 500 = 500 mL.', { mode: 'mc' });
    },
    function () { // T11 半升等於多少毫升
      return H.mkQ(1, '„Pół litra” soku — ile to mililitrów?',
        '500 mL', ['50 mL', '5 mL', '250 mL'],
        '1 L = 1 000 mL, więc pół litra = 1 000 ÷ 2 = 500 mL.', { mode: 'fill' });
    },
    function () { // T12 容量概念（容器本身能盛載的最大水量）
      return H.mkQ(1, 'Po przelaniu 500 mL wody do pustego dzbanka wypełnił się on po brzegi. Gdy całą tę wodę przelano do dużej miski, miska napełniła się tylko do połowy. Jaka jest „pojemność” tej dużej miski?',
        '1 L (1 000 mL)', ['500 mL', '250 mL', '2 L'],
        '500 mL to tylko połowa dużej miski, więc pełna miska mieści 500 × 2 = 1 000 mL = 1 L!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 量杯刻度在兩線正中間（半格讀數！附 SVG）
      var val = H.pick([300, 500, 700, 900]); // max 1000, step 200 -> 300/500/700/900 正好在兩刻度中線！
      return H.mkQ(2, 'Spójrz na miarkę na rysunku (1 duża działka oznacza 200 mL). Powierzchnia wody zatrzymuje się dokładnie w połowie między dwiema kreskami podziałki. Ile mL wody jest w miarce?',
        val + ' mL', [(val - 50) + ' mL', (val + 50) + ' mL', (val - 90) + ' mL'],
        '1 duża działka to 200 mL, więc pół działki to 100 mL; poziom wody wskazuje ' + val + ' mL!',
        { mode: 'fill', svg: H.SVG3.beaker(1000, 200, val), trap: 'Odczyt połowy działki na miarce (połowa z 200 to 100)' });
    },
    function () { // T14 [陷阱] 複合單位中間補零（2 L 50 mL ＝ 2050 mL，不是 250 mL！）
      var L = H.ri(2, 7), ml = H.pick([25, 40, 60, 80]), tot = L * 1000 + ml;
      return H.mkQ(2, '"' + L + ' L ' + ml + ' mL” — ile to mililitrów? (Uważaj na dopisanie 0 na miejscu setek!)',
        tot + ' mL', [(L * 100 + ml) + ' mL', (L * 1000 + ml * 10) + ' mL', (L + ml) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL, plus ' + ml + ' mL = ' + tot + ' mL (a nie ' + (L * 100 + ml) + ' mL!)。',
        { mode: 'fill', trap: 'Pominięcie zera na miejscu setek przy zamianie litrów na mililitry' });
    },
    function () { // T15 [陷阱] 升減毫升跨位退位（3 L － 650 mL）
      var L = H.ri(2, 5), drink = H.pick([450, 650, 750, 820]), rem = L * 1000 - drink;
      return H.mkQ(2, 'W baniaku było początkowo ' + L + ' L wody mineralnej. Po odlaniu ' + drink + ' mL, ile mililitrów wody zostało w baniaku?',
        rem + ' mL', [(rem + 1000) + ' mL', (L * 100 - drink > 0 ? L * 100 - drink : rem - 100) + ' mL', (drink - L) + ' mL'],
        L + ' L = ' + (L * 1000) + ' mL; ' + (L * 1000) + ' − ' + drink + ' = ' + rem + ' mL。',
        { mode: 'fill', trap: 'Odejmowanie mililitrów od litrów wymaga zamiany i pożyczenia z tysięcy' });
    },
    function () { // T16 [陷阱] 問「還差多少毫升才倒滿」（量杯倒滿問題，附 SVG）
      var val = H.pick([250, 350, 450]);
      var need = 500 - val;
      return H.mkQ(2, 'Spójrz na miarkę 500 mL na rysunku (1 duża działka = 100 mL). Teraz jest w niej ' + val + ' mL wody. Ile mL trzeba jeszcze dolać, aby wypełnić ją dokładnie do 500 mL?',
        need + ' mL', [val + ' mL', (1000 - val) + ' mL', (need + 100) + ' mL'],
        '500 − ' + val + ' = ' + need + ' mL (uważaj: maksymalna podziałka miarki to 500 mL, a nie 1 L!).',
        { mode: 'fill', svg: H.SVG3.beaker(500, 100, val), trap: 'Błędne przyjęcie, że miarka 500 mL ma pojemność 1 L' });
    },
    function () { // T17 [陷阱] 倒進幾個容器需要多少次（餘數進一法！）
      var cup = 300, tot = 1000; // 1000 ÷ 300 = 3 ... 100 -> 最少要 4 個杯！
      return H.mkQ(2, 'Mama chce przelać cały 1 litr zupy do misek o pojemności 300 mL każda. Ile co najmniej misek musi przygotować, aby pomieścić całą zupę?',
        '4 liczby', ['3 razy', '5 liczb', '10 liczb'],
        '1 000 ÷ 300 = 3 (miski), reszta 100 (mL); pozostałe 100 mL wymaga jeszcze 1 miski (zaokrąglenie w górę), więc potrzeba łącznie 4 misek!',
        { mode: 'fill', trap: 'Dzielenie z resztą przy rozlewaniu – zaokrąglenie liczby naczyń w górę' });
    },
    function () { // T18 [陷阱] 排序：混合 L 與 mL 由大至小（全對才給分）
      return H.mkQ(2, 'Uporządkuj pojemności „1 L 80 mL, 1 800 mL, 2 L, 950 mL” od największej do najmniejszej (punkty tylko za pełną poprawność):',
        '2 L > 1 800 mL > 1 L 80 mL > 950 mL',
        ['2 L > 1 L 80 mL > 1 800 mL > 950 mL', '1 800 mL > 950 mL > 2 L > 1 L 80 mL', '950 mL > 1 L 80 mL > 1 800 mL > 2 L'],
        'Wszystko w mililitrach: 2 000 mL > 1 800 mL > 1 080 mL > 950 mL.',
        { mode: 'mc', trap: '1 L 80 mL (1 080 mL) jest mniejsze niż 1 800 mL' });
    },
    function () { // T19 [高階] 混合果汁調配（升與毫升並用，列式應用題）
      var orange = 1, apple = 650, cup = 250, n = 4; // 1000 + 650 - 4*250 = 650 mL
      var tot = orange * 1000 + apple, rem = tot - cup * n;
      return H.mkQ(3, '(Zadanie z działaniem) Mama zmieszała 1 L soku pomarańczowego i ' + apple + ' mL soku jabłkowego na poncz owocowy, po czym rozdała ' + n + ' dzieciom. Każde dziecko wypiło ' + cup + ' mL. Ile mililitrów ponczu zostało?',
        rem + ' mL', [(cup * n) + ' mL', tot + ' mL', (rem + 250) + ' mL'],
        'Łączna ilość = 1 000 + ' + apple + ' = ' + tot + ' mL; wypito ' + cup + ' × ' + n + ' = ' + (cup * n) + ' mL; zostało ' + tot + ' − ' + (cup * n) + ' = ' + rem + ' mL.',
        { mode: 'word', trap: 'Zamiana litrów na mililitry, następnie dodawanie, mnożenie i odejmowanie' });
    },
    function () { // T20 [高階] 兩桶水互相傾倒（經典倒水差額題）
      var a = 2400, b = 1200, move = 600;
      return H.mkQ(3, '(Zadanie na myślenie) W wiadrze A jest 2 L 400 mL wody, a w wiadrze B jest 1 L 200 mL wody. Ile mililitrów wody trzeba przelać z wiadra A do wiadra B, aby w obu wiadrach było tyle samo wody?',
        move + ' mL', ['1 200 mL', '1 800 mL', '400 mL'],
        'Wiadro A ma o 2 400 - 1 200 = 1 200 mL więcej niż wiadro B; po przelaniu połowy nadwyżki do wiadra B ilość będzie równa: 1 200 ÷ 2 = 600 mL (nie przelewaj całych 1 200 mL!).',
        { mode: 'word', trap: 'Wyrównywanie ilości: przelewamy tylko połowę różnicy' });
    }
  ];

  // =========================================================================
  // 11. MATH-P3-11-WEIGHT2：公斤（kg）與克（g）複合換算（20 種題型，附磅秤 SVG！）
  // =========================================================================
  B.P3['MATH-P3-11-WEIGHT2'] = [
    function () { // T01 讀磅秤指針（2 kg 磅，每小格 100 g，附 SVG）
      var g = H.pick([600, 800, 1200, 1400, 1700]);
      return H.mkQ(1, 'Spójrz na wagę na rysunku (1 duża działka = 1 kg, 1 mała działka = 100 g). Ile gramów (g) waży przedmiot?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'Wskazówka pokazuje ' + Math.floor(g / 1000) + ' kg i dodatkowo ' + ((g % 1000) / 100) + ' małych działek = ' + g + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, g) });
    },
    function () { // T02 公斤化克（1 kg ＝ 1000 g）
      var kg = H.ri(2, 9);
      return H.mkQ(1, kg + ' kg — ile to gramów (g)?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg * 10000) + ' g'],
        '1 kg = 1 000 g, więc ' + kg + ' kg = ' + (kg * 1000) + ' g。', { mode: 'fill' });
    },
    function () { // T03 複合單位：X 公斤 Y 克化克
      var kg = H.ri(2, 6), g = H.pick([180, 250, 420, 650, 875]), tot = kg * 1000 + g;
      return H.mkQ(1, '"' + kg + ' kg ' + g + ' g” — ile to gramów?',
        tot + ' g', [(kg * 100 + g) + ' g', (kg + g) + ' g', (tot + 100) + ' g'],
        kg + ' kg = ' + (kg * 1000) + ' g, plus ' + g + ' g = ' + tot + ' g.', { mode: 'fill' });
    },
    function () { // T04 克化公斤和克
      var kg = H.ri(2, 7), g = H.pick([240, 380, 560, 720]), tot = kg * 1000 + g;
      return H.mkQ(1, tot + ' g — ile to kilogramów i gramów?',
        kg + ' kg ' + g + ' g', [(kg * 10) + ' kg ' + g + ' g', kg + ' kg ' + (g / 10) + ' g', (kg + 1) + ' kg ' + g + ' g'],
        tot + ' g = ' + (kg * 1000) + ' g + ' + g + ' g = ' + kg + ' kg ' + g + ' g.', { mode: 'mc' });
    },
    function () { // T05 選擇合適重量單位（kg 或 g）
      var pack = H.pick([
        ['waga ucznia trzeciej klasy szkoły podstawowej (ok. 30 jednostka)', 'kilogram (kg)', 'gram (g)', 'milimetr (mm)', 'mililitr (mL)'],
        ['waga jednej truskawki (ok. 20 jednostka)', 'gram (g)', 'kilogram (kg)', 'litr (L)', 'metr (m)'],
        ['rodzinne opakowanie białego ryżu (5 jednostka)', 'kilogram (kg)', 'gram (g)', 'centymetr (cm)', 'mililitr (mL)'],
        ['Masa ołówka (ok. 8 jednostek)', 'gram (g)', 'kilogram (kg)', 'litr (L)', 'kilometr (km)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '” — jaka jednostka masy najbardziej pasuje w nawiasie?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Do lżejszych przedmiotów (truskawka, ołówek, herbatnik) używamy gramów (g); do cięższych (masa ciała, worek ryżu, arbuz) — kilogramów (kg).', { mode: 'mc' });
    },
    function () { // T06 5 kg 磅秤讀整數／半公斤（附 SVG）
      var g = H.pick([1500, 2500, 3500, 4000]);
      var lbl = (g % 1000 === 0) ? ((g / 1000) + ' kg') : (Math.floor(g / 1000) + ' kg ' + (g % 1000) + ' g');
      return H.mkQ(1, 'Spójrz na wagę do 5 kg na rysunku (1 mała podziałka oznacza 100 g). Ile waży ta torba owoców?',
        lbl, [(g / 100) + ' kg', (Math.floor(g / 1000) + 1) + ' kg', g + ' kg'],
        'Wskazówka wskazuje ' + lbl + ' (czyli ' + g + ' g)。',
        { mode: 'mc', svg: H.SVG3.scaleDial(5, g) });
    },
    function () { // T07 1 公斤等於幾包 200 g / 250 g / 500 g
      var packG = H.pick([200, 250, 500]), cnt = 1000 / packG;
      return H.mkQ(1, 'Każde opakowanie mąki waży ' + packG + ' g. Ile takich opakowań waży razem dokładnie 1 kg?',
        cnt + ' opakowań', [(cnt * 2) + ' opakowań', (cnt + 1) + ' opakowań', '10 opakowań'],
        '1 kg = 1 000 g; 1 000 ÷ ' + packG + ' = ' + cnt + ' opakowań.', { mode: 'fill' });
    },
    function () { // T08 相同物件總重（單重 × 個數）
      var g = H.pick([180, 220, 240, 260]), n = H.ri(3, 5), tot = g * n;
      return H.mkQ(1, 'Każde jabłko waży ' + g + ' g, ' + n + ' szt. jednakowych jabłek. Ile gramów ważą razem?',
        tot + ' g', [(tot + g) + ' g', (g + n) + ' g', (tot - g) + ' g'],
        g + ' × ' + n + ' = ' + tot + ' g.', { mode: 'fill' });
    },
    function () { // T09 兩袋貨品總重（g 加 g 進位成 kg 和 g）
      var a = H.pick([650, 750, 850]), b = H.pick([550, 650, 750]), tot = a + b;
      return H.mkQ(1, 'Paczka cukru waży ' + a + ' g, a paczka soli waży ' + b + ' g. Ile kilogramów i gramów ważą razem obie paczki?',
        '1 kg ' + (tot - 1000) + ' g', ['1 kg ' + tot + ' g', '2 kg ' + (tot - 1000) + ' g', (tot - 1000) + ' g'],
        a + ' + ' + b + ' = ' + tot + ' g = 1 kg ' + (tot - 1000) + ' g.', { mode: 'mc' });
    },
    function () { // T10 1 公斤減去若干克
      var sub = H.pick([280, 360, 450, 640]), rem = 1000 - sub;
      return H.mkQ(1, 'Z paczki 1 kg czerwonej fasoli zużyto ' + sub + ' g do gotowania. Ile gramów fasoli zostało?',
        rem + ' g', [(100 - sub > 0 ? 100 - sub : rem + 100) + ' g', (rem - 100) + ' g', (1000 + sub) + ' g'],
        '1 000 − ' + sub + ' = ' + rem + ' g.', { mode: 'fill' });
    },
    function () { // T11 比較重量（kg 與 g）
      return H.mkQ(1, 'Porównaj «1 kg żelaza» i «1 000 g bawełny». Co jest cięższe?',
        'Oba ważą tyle samo', ['1 kg żelaza jest cięższe', '1 000 g bawełny jest cięższe', 'Nie można porównać'],
        '1 kg = 1 000 g — niezależnie od materiału (żelazo czy bawełna) masa jest dokładnie taka sama!', { mode: 'mc' });
    },
    function () { // T12 半公斤等於多少克
      return H.mkQ(1, 'Ile gramów to «pół kilograma» wieprzowiny?',
        '500 gramów', ['50 gramów', '5 gramów', '250 gramów'],
        '1 kg = 1 000 g, pół kilograma = 500 g.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 複合單位中間補零（3 kg 50 g ＝ 3050 g！）
      var kg = H.ri(2, 7), g = H.pick([20, 35, 65, 85]), tot = kg * 1000 + g;
      return H.mkQ(2, '"' + kg + ' kg ' + g + ' g» to ile gramów? (Uważaj na dopisanie 0 w rzędzie setek!)',
        tot + ' g', [(kg * 100 + g) + ' g', (kg * 1000 + g * 10) + ' g', (kg + g) + ' g'],
        kg + ' kg = ' + (kg * 1000) + ' g, plus ' + g + ' g = ' + tot + ' g (nie pomiń 0 w rzędzie setek, żeby nie wyszło ' + (kg * 100 + g) + ' g!).',
        { mode: 'fill', trap: 'Pominięcie 0 w rzędzie setek przy zamianie kg na g' });
    },
    function () { // T14 [陷阱] 連籃稱重求淨重（必須減去空籃重！）
      var tot = H.pick([1850, 2150, 2350]), basket = H.pick([350, 450]), net = tot - basket;
      return H.mkQ(2, 'Koszyk pomarańczy razem z koszykiem waży ' + tot + ' g. Pusty koszyk waży ' + basket + ' g. Ile gramów ważą same pomarańcze (masa netto)?',
        net + ' g', [(tot + basket) + ' g', tot + ' g', (net - basket) + ' g'],
        'Masa netto = masa z koszykiem - masa pustego koszyka = ' + tot + ' − ' + basket + ' = ' + net + ' g.',
        { mode: 'fill', trap: 'Obliczanie masy netto po odjęciu masy opakowania' });
    },
    function () { // T15 [陷阱] 磅秤讀出兩件物件總重，反推其中一件重量（附 SVG）
      var totG = 1600, known = 950, ans = totG - known;
      return H.mkQ(2, 'Arbuza o masie ' + known + ' g oraz kiść winogron położono razem na wadze pokazanej na rysunku (1 mała podziałka to 100 g). Waga wskazuje łączną masę. Ile gramów waży ta kiść winogron?',
        ans + ' g', [totG + ' g', (totG + known) + ' g', (ans + 100) + ' g'],
        'Łączna masa odczytana z wagi = ' + totG + ' g; masa winogron = ' + totG + ' − ' + known + ' = ' + ans + ' g。',
        { mode: 'fill', svg: H.SVG3.scaleDial(2, totG), trap: 'Odczyt z wagi i odjęcie znanej masy przedmiotu' });
    },
    function () { // T16 [陷阱] 重量排序（混合 kg 與 g，全對才給分）
      return H.mkQ(2, 'Uporządkuj masy «2 kg 40 g, 2 400 g, 3 kg, 980 g» od [najlżejszej do najcięższej] (punkty tylko za całą poprawną kolejność):',
        '980 g < 2 kg 40 g < 2 400 g < 3 kg',
        ['980 g < 2 400 g < 2 kg 40 g < 3 kg', '3 kg < 2 kg 40 g < 980 g < 2 400 g', '2 kg 40 g < 980 g < 2 400 g < 3 kg'],
        'Zamiana na gramy do porównania: 980 g < 2 040 g < 2 400 g < 3 000 g.',
        { mode: 'mc', trap: '2 kg 40 g (2040 g) jest mniejsze niż 2400 g' });
    },
    function () { // T17 [陷阱] 電梯／橋樑限重判斷（單位換算比較）
      var limitKg = 2, boxG = 450, n = 5, totG = boxG * n; // 2250 g > 2000 g 超重！
      return H.mkQ(2, 'Torba wielorazowa może unieść maksymalnie ' + limitKg + ' kg. Włożono do niej ' + n + ' szt. pudełek herbatników po ' + boxG + ' g każde. Czy torba będzie przeciążona? O ile gramów jest przeciążona lub ile gramów można jeszcze dołożyć?',
        'Będzie przeciążona o ' + (totG - limitKg * 1000) + ' g',
        ['Nie będzie przeciążona, można dołożyć jeszcze 250 g', 'Dokładnie równe 2 kg', 'Będzie przeciążona o 450 g'],
        '5 × 450 = 2 250 g > 2 000 g (2 kg), przeciążenie wynosi 2 250 - 2 000 = 250 g!',
        { mode: 'mc', trap: 'Porównanie z limitem masy wymaga zamiany na gramy' });
    },
    function () { // T18 [陷阱] 逆向比較重量（「甲比乙輕 450 g，知甲求乙」）
      var a = 1250, diff = 450, b = a + diff;
      return H.mkQ(2, 'Paczka A waży 1 kg 250 g i jest «lżejsza» od paczki B o ' + diff + ' g. Ile gramów waży paczka B?',
        b + ' g', [(a - diff) + ' g', (b + 100) + ' g', (a + 1000) + ' g'],
        'Paczka A jest lżejsza, więc paczka B jest cięższa — dodajemy: 1 250 + ' + diff + ' = ' + b + ' g (nie odejmuj odruchowo przez słowo «lżejsza»!).',
        { mode: 'fill', trap: 'Odwrotne porównanie: słowo «lżejsza» oznacza dodawanie' });
    },
    function () { // T19 [高階] 1 盒連 6 粒蘋果總重，知空盒重求每粒蘋果重（列式應用題）
      var box = 160, each = H.pick([180, 210, 220]), n = 6, tot = box + each * n;
      return H.mkQ(3, '(Zadanie z zapisem działania) W pudełku prezentowym znajduje się ' + n + ' szt. jednakowych jabłek; razem z pudełkiem ważą ' + tot + ' g. Puste pudełko waży ' + box + ' g. Ile średnio waży jedno jabłko w gramach? (Zapisz działanie z użyciem nawiasów)',
        each + ' g', [Math.round(tot / n) + ' g', (tot - box) + ' g', (each + 20) + ' g'],
        'Zapis działania: (' + tot + ' − ' + box + ') ÷ ' + n + ' = ' + (tot - box) + ' ÷ ' + n + ' = ' + each + ' g (nie zapomnij najpierw odjąć masy pustego pudełka przed dzieleniem!).',
        { mode: 'word', trap: 'Najpierw odejmij puste pudełko, potem podziel (konieczne nawiasy)' });
    },
    function () { // T20 [高階] 天平兩邊代換求物件重量（1 西瓜 ＝ 4 蘋果）
      var apple = H.pick([180, 220, 250]), melon = apple * 4, tot = melon + apple * 2;
      return H.mkQ(3, '(Zadanie na myślenie) Na wadze szalkowej 1 arbuz waży dokładnie tyle samo, co 4 jednakowe jabłka. Jeśli jedno jabłko waży ' + apple + ' g, to ile gramów ważą razem 1 arbuz i 2 jabłka?',
        tot + ' g', [melon + ' g', (apple * 5) + ' g', (apple * 8) + ' g'],
        '1 arbuz + 2 jabłka = 4 + 2 = masa 6 jabłek: ' + apple + ' × 6 = ' + tot + ' g!',
        { mode: 'word', trap: 'Podstawianie równych mas przy obliczaniu łącznej wagi' });
    }
  ];

  // =========================================================================
  // 12. MATH-P3-12-MONEY3：香港貨幣（三）：元與毫小數對齊加減（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-12-MONEY3'] = [
    function () { // T01 元和角寫成「$」標價
      var d = H.ri(6, 48), c = H.pick([1, 2, 5, 8]);
      var ans = '$' + d + '.' + c + '0';
      return H.mkQ(1, 'Zapisz słownie liczbę „ ' + d + ' dol. ' + c + ' dzies. centów» zapisz w formie ceny spotykanej w sklepach w Hongkongu (z dwoma miejscami po kropce):',
        ans, ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        '1 dziesiątka centów = 10 centów = $0.10, więc ' + d + ' dol. ' + c + ' dzies. centów zapisujemy jako ' + ans + '。', { mode: 'mc' });
    },
    function () { // T02 標價轉讀「幾元幾角」
      var d = H.ri(12, 65), c = H.pick([2, 3, 5, 7, 8]);
      return H.mkQ(1, 'Na metce przyborów szkolnych napisano «$' + d + '.' + c + ' 0» — ile to dolarów i ile dziesiątek centów?',
        d + ' dol. ' + c + ' jiao', [d + ' dol. ' + (c * 10) + ' jiao', c + ' dol. ' + d + ' jiao', d + ' dol. ' + c + ' centów'],
        'Pierwsza cyfra po kropce oznacza dziesiątki centów, więc to ' + d + ' dol. ' + c + ' dzies. centów.', { mode: 'mc' });
    },
    function () { // T03 兩件貨品標價相加（無進位）
      var d1 = H.ri(12, 35), c1 = H.ri(1, 4), d2 = H.ri(10, 28), c2 = H.ri(1, 4);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Długopis kosztuje ' + d1 + ' dol. ' + c1 + ' dzies. centów, a zeszyt kosztuje ' + d2 + ' dol. ' + c2 + ' dzies. centów. Ile dolarów trzeba zapłacić razem?',
        tot.toFixed(1) + ' zł', [H.rd(tot + 1, 1).toFixed(1) + ' zł', H.rd(tot - 1, 1).toFixed(1) + ' zł', H.rd(tot + 0.2, 1).toFixed(1) + ' zł'],
        'Dodaj dolary do dolarów i dziesiątki centów do dziesiątek centów: ' + d1 + '.' + c1 + ' + ' + d2 + '.' + c2 + ' = ' + tot.toFixed(1) + ' zł.', { mode: 'fill' });
    },
    function () { // T04 兩件貨品相加（角滿 10 進 1 元！）
      var d1 = H.ri(15, 38), c1 = H.ri(6, 9), d2 = H.ri(11, 29), c2 = H.ri(5, 8);
      var tot = H.rd(d1 + d2 + (c1 + c2) / 10, 1);
      return H.mkQ(1, 'Obliczenie: $' + d1 + '.' + c1 + '0 + $' + d2 + '.' + c2 + '0 =',
        '$' + tot.toFixed(2), ['$' + H.rd(tot - 1, 2).toFixed(2), '$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot + 0.1, 2).toFixed(2)],
        c1 + ' dzies. centów + ' + c2 + ' jiao = ' + (c1 + c2) + ' dzies. centów (przenosimy 1 dolara, zostaje ' + (c1 + c2 - 10) + ' dzies. centów), razem $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T05 標價減法（退 1 元變 10 角！）
      var d1 = H.ri(25, 58), c1 = H.ri(1, 4), d2 = H.ri(10, 20), c2 = H.ri(6, 9);
      var diff = H.rd((d1 + c1 / 10) - (d2 + c2 / 10), 1);
      return H.mkQ(1, 'Obliczenie: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 =',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(diff - 0.1, 2).toFixed(2), '$' + H.rd(diff + 0.2, 2).toFixed(2)],
        c1 + ' dzies. centów to za mało, by odjąć ' + c2 + ' dzies. centów, więc rozmieniamy 1 dolara na 10 dzies. centów: $' + d1 + '.' + c1 + '0 − $' + d2 + '.' + c2 + '0 = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T06 硬幣換算（幾個 5 角／2 元湊成某元）
      var dollars = H.ri(4, 12);
      return H.mkQ(1, 'Ile monet «50 centów ($0.50)» daje razem dokładnie ' + dollars + ' dolarów?',
        (dollars * 2) + ' szt.', [dollars + ' szt.', (dollars * 5) + ' szt.', (dollars * 10) + ' szt.'],
        '2 monety po 50 centów = 1 dolar, więc ' + dollars + ' dolarów wymaga ' + dollars + ' × 2 = ' + (dollars * 2) + ' monet 50-centowych.', { mode: 'fill' });
    },
    function () { // T07 香港紙幣找換（一張 100 元可換幾張 20 元）
      var note = H.pick([100, 500]), small = H.pick([20, 50]);
      var cnt = note / small;
      return H.mkQ(1, 'Jeden banknot ' + note + ' -dolarowy (HKD) można dokładnie rozmienić na ile banknotów po ' + small + ' dol. można go rozmienić?',
        cnt + ' naklejek', [(cnt * 2) + ' naklejek', (cnt + 1) + ' naklejek', (cnt - 1) + ' naklejek'],
        note + ' ÷ ' + small + ' = ' + cnt + ' szt.', { mode: 'fill' });
    },
    function () { // T08 數香港硬幣總值
      var n5 = H.ri(2, 4), n2 = H.ri(2, 4), n50c = H.pick([1, 3]);
      var tot = H.rd(n5 * 5 + n2 * 2 + n50c * 0.5, 1);
      return H.mkQ(1, 'W portfelu jest ' + n5 + ' po 5 dolarów, ' + n2 + ' po 2 dolary oraz ' + n50c + ' monet 50-centowych. Ile to razem dolarów?',
        '$' + tot.toFixed(2), ['$' + H.rd(tot + 1, 2).toFixed(2), '$' + H.rd(tot - 0.5, 2).toFixed(2), '$' + H.rd(tot + 2, 2).toFixed(2)],
        (n5 * 5) + ' + ' + (n2 * 2) + ' + ' + (n50c * 0.5).toFixed(1) + ' = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 付款找回（整十元減元角）
      var paid = 50, price = H.pick([23.5, 28.4, 34.8, 37.2]);
      var change = H.rd(paid - price, 1);
      return H.mkQ(1, 'Kupujesz książkę z opowiadaniami za $' + price.toFixed(2) + ' i płacisz banknotem 50-dolarowym. Ile dolarów reszty otrzymasz?',
        '$' + change.toFixed(2), ['$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2), '$' + price.toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T10 比較兩店價錢相差
      var p1 = H.pick([18.8, 22.5, 26.4]), p2 = H.rd(p1 - H.pick([2.9, 3.6, 4.7]), 1);
      var diff = H.rd(p1 - p2, 1);
      return H.mkQ(1, 'Ten sam bidon w sklepie A kosztuje $' + p1.toFixed(2) + ', a w sklepie B kosztuje $' + p2.toFixed(2) + '. O ile dolarów sklep B jest tańszy od sklepu A?',
        '$' + diff.toFixed(2), ['$' + H.rd(diff + 1, 2).toFixed(2), '$' + H.rd(p1 + p2, 2).toFixed(2), '$' + H.rd(diff - 0.2, 2).toFixed(2)],
        '$' + p1.toFixed(2) + ' − $' + p2.toFixed(2) + ' = $' + diff.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T11 香港流通硬幣種類常識
      return H.mkQ(1, 'Którego z poniższych nominałów [NIE MA] wśród obecnych monet obiegowych w Hongkongu?',
        '3 dolary', ['2 dolary', '5 jiao', '10 zł'],
        'Monety obiegowe w Hongkongu to 10 centów, 20 centów, 50 centów, 1 dolar, 2 dolary, 5 dolarów i 10 dolarów — nie ma monety 3-dolarowej.', { mode: 'mc' });
    },
    function () { // T12 三件小食合計
      var a = 6.5, b = 8.8, c = 4.7, tot = H.rd(a + b + c, 1);
      return H.mkQ(1, 'Zosia kupiła tartaletkę jajeczną za $' + a.toFixed(2) + ', sok za $' + b.toFixed(2) + ' i bułkę za $' + c.toFixed(2) + '. Ile dolarów musi zapłacić razem?',
        '$' + tot.toFixed(2), ['$19.00', '$21.00', '$18.50'],
        '6.50 + 8.80 + 4.70 = $' + tot.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整元減元角退位（$100 － $36.40 易錯算 $64.40！）
      var price = H.pick([36.4, 42.7, 58.6, 63.8]);
      var change = H.rd(100 - price, 1);
      var wrong = H.rd(100 - Math.floor(price) + (price % 1), 1);
      return H.mkQ(2, 'Kupujesz plecak szkolny za $' + price.toFixed(2) + ' i płacisz banknotem 100-dolarowym. Ile dolarów reszty otrzymasz? (Uważaj na pożyczanie z całości dolarów!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        'Zapisz $100 jako $100.00 i pożycz 1 dolara: $100.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Nie oblicz błędnie $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Pominięcie pożyczenia 1 dolara przy odejmowaniu kwoty z centami od pełnych dolarów' });
    },
    function () { // T14 [陷阱] 小數點不對齊陷阱（$12 ＋ $4.50 ≠ $16.05！）
      var a = H.ri(14, 28), b = H.pick([3.5, 4.8, 6.2, 7.5]), ans = H.rd(a + b, 1);
      return H.mkQ(2, 'Album z obrazkami kosztuje ' + a + ' dolarów, a pudełko kredek kosztuje $' + b.toFixed(2) + '. Ile dolarów kosztują obie rzeczy razem?',
        '$' + ans.toFixed(2), ['$' + H.rd(a / 10 + b, 2).toFixed(2), '$' + H.rd(ans + 1, 2).toFixed(2), '$' + H.rd(ans - 0.5, 2).toFixed(2)],
        a + ' dolarów to $' + a + '.00; ustaw kropki dziesiętne jedna pod drugą i dodaj: $' + a + '.00 + $' + b.toFixed(2) + ' = $' + ans.toFixed(2) + '。',
        { mode: 'fill', trap: 'Niepoprawne wyrównanie kropki dziesiętnej przy dodawaniu pełnych dolarów i kwot z centami' });
    },
    function () { // T15 [陷阱] 「差多少元才夠買」（還欠款項）
      var have = H.pick([34.5, 42.8, 56.4]), price = H.rd(have + H.pick([15.8, 17.6, 23.9]), 1);
      var shortAmt = H.rd(price - have, 1);
      return H.mkQ(2, 'Model zabawkowy kosztuje $' + price.toFixed(2) + '，' + H.pick(H.NAMES) + ' ma teraz tylko $' + have.toFixed(2) + '. Ile dolarów mu jeszcze brakuje, aby go kupić?',
        '$' + shortAmt.toFixed(2), ['$' + H.rd(shortAmt + 1, 2).toFixed(2), '$' + H.rd(price + have, 2).toFixed(2), '$' + H.rd(shortAmt - 0.2, 2).toFixed(2)],
        'Brakująca kwota = $' + price.toFixed(2) + ' − $' + have.toFixed(2) + ' = $' + shortAmt.toFixed(2) + '。',
        { mode: 'fill', trap: 'Obliczanie brakującej kwoty z pożyczaniem dolarów' });
    },
    function () { // T16 [陷阱] 價目表多餘資訊干擾
      var p1 = 12.8, p2 = 9.5, p3 = 25.0;
      var tot = H.rd(p1 + p2, 1);
      return H.mkQ(2, 'Cennik w sklepiku szkolnym: kanapka $12.80, gorąca czekolada $9.50, sałatka $25.00. Kacper kupił tylko jedną kanapkę i jedną gorącą czekoladę. Ile dolarów musi zapłacić razem?',
        '$' + tot.toFixed(2), ['$47.30', '$37.80', '$34.50'],
        'Cena sałatki to zbędna informacja; łączna kwota = $12.80 + $9.50 = $' + tot.toFixed(2) + '。',
        { mode: 'fill', trap: 'Zbędne dane w cenniku jako utrudnienie' });
    },
    function () { // T17 [陷阱] 4 元 5 仙（$4.05）vs 4 元 5 角（$4.50）！
      var d = H.ri(3, 9), c = H.pick([2, 5, 8]);
      return H.mkQ(2, 'Zapisz słownie liczbę „ ' + d + ' dol. ' + c + ' dzies. centów» jako cenę, Janek napisał «$' + d + '.0' + c + ' ». Czy to poprawny zapis? Jak powinno być poprawnie?',
        'Źle, należy zapisać $' + d + '.' + c + '0',
        ['Dobrze, dokładnie $' + d + '.0' + c, 'Źle, należy zapisać $' + d + '.00' + c, 'Źle, należy zapisać $0. ' + d + c],
        c + ' jiao = ' + (c * 10) + ' centów, więc należy zapisać na miejscu części dziesiątych jako $' + d + '.' + c + '0($' + d + '.0' + c + ' to ' + c + ' centów!).',
        { mode: 'mc', trap: 'Pomylenie dziesiątek centów z pojedynczymi centami ($X.0Y zamiast $X.Y0)' });
    },
    function () { // T18 [陷阱] 付兩張紙幣（例如兩張 20 元 ＝ 40 元）求找回
      var price = H.pick([28.6, 31.4, 33.8]), paid = 40, change = H.rd(paid - price, 1);
      return H.mkQ(2, 'Zakup przyborów szkolnych kosztuje razem $' + price.toFixed(2) + '. Hanna zapłaciła [dwoma banknotami po 20 dolarów]. Ile dolarów reszty powinna otrzymać?',
        '$' + change.toFixed(2), ['$' + H.rd(Math.abs(20 - price), 2).toFixed(2), '$' + H.rd(50 - price, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        'Dwa banknoty po 20 dolarów to razem $40.00; reszta = $40.00 - $' + price.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'fill', trap: 'Obliczanie łącznej zapłaconej kwoty z kilku banknotów' });
    },
    function () { // T19 [高階] 買兩件貨品加「買滿 50 元減 5 元」優惠找回（列式應用題）
      var p1 = 28.5, p2 = 26.8, disc = 5, paid = 100;
      var net = H.rd(p1 + p2 - disc, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Zadanie z zapisem działania) Promocja w supermarkecie: «Zniżka $5 przy zakupach od $50». Mama kupiła owoce za $28.50 i świeże mleko za $26.80, a zapłaciła banknotem 100-dolarowym. Ile dolarów reszty powinna otrzymać? (Zapisz działanie z użyciem nawiasów)',
        '$' + change.toFixed(2), ['$' + net.toFixed(2), '$' + H.rd(paid - p1 - p2, 2).toFixed(2), '$' + H.rd(change - 5, 2).toFixed(2)],
        'Działanie w poziomie: 100 - (28.50 + 26.80 - 5) = 100 - 50.30 = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Zniżka od progu kwotowego i reszta ze 100 dolarów z liczbami dziesiętnymi' });
    },
    function () { // T20 [高階] 買 2 件相同貨品總價找回（小數連加＋退位）
      var p = H.pick([16.8, 18.5, 22.4]), paid = 50;
      var tot = H.rd(p * 2, 1), change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Zadanie z zapisem działania) Każde pudełko czekoladek kosztuje $' + p.toFixed(2) + ', tata kupił 2 pudełka i zapłacił banknotem o nominale $50. Ile reszty powinien otrzymać?',
        '$' + change.toFixed(2), ['$' + tot.toFixed(2), '$' + H.rd(paid - p, 2).toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2)],
        '2 pudełka kosztują razem $' + p.toFixed(2) + ' + $' + p.toFixed(2) + ' = $' + tot.toFixed(2) + '; reszta: $50.00 − $' + tot.toFixed(2) + ' = $' + change.toFixed(2) + '。',
        { mode: 'word', trap: 'Suma dwóch produktów w tej samej cenie i obliczenie reszty' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P3 = B.P3 || {};

  // =========================================================================
  // 13. MATH-P3-13-PARALLEL：平行線（20 種題型，附線段 SVG！）
  // =========================================================================
  B.P3['MATH-P3-13-PARALLEL'] = [
    function () { // T01 辨認平行線（附 SVG）
      return H.mkQ(1, 'Spójrz na proste A i B na rysunku obok. Jaka zależność zachodzi między nimi?',
        'Są równoległe (tworzą parę prostych równoległych)', ['Są prostopadłe', 'Przecinają się pod kątem ostrym', 'Linie krzywe'],
        'Proste A i B, niezależnie od tego, jak daleko je przedłużymy w obie strony, nigdy się nie przetną, a odległość między nimi jest wszędzie taka sama — są to proste równoległe.',
        { mode: 'mc', svg: H.SVG3.parallelLines('parallel') });
    },
    function () { // T02 辨認垂直線與平行線區別（附 SVG）
      return H.mkQ(1, 'Na rysunku obok dwie proste przecinają się pod kątem prostym (90°). Jak nazywamy takie proste?',
        'Proste prostopadłe (wzajemnie prostopadłe)', ['Proste równoległe (równoległe do siebie)', 'Linia krzywa', 'Łuki'],
        'Dwie proste przecinające się pod kątem prostym nazywamy „prostymi prostopadłymi”; te, które nigdy się nie przecinają, to „proste równoległe”.',
        { mode: 'mc', svg: H.SVG3.parallelLines('perp') });
    },
    function () { // T03 平行線的核心定義
      return H.mkQ(1, 'Które z poniższych zdań najdokładniej opisuje „parę prostych równoległych” leżących na jednej płaszczyźnie?',
        'Dwie proste, które nigdy się nie przecinają, a odległość między nimi jest wszędzie taka sama',
        ['Dwa odcinki są równoległe, jeśli w danej chwili się nie stykają', 'Dwa odcinki, które muszą mieć dokładnie taką samą długość', 'Dwie proste, które muszą być ułożone poziomo'],
        'Najważniejszą cechą prostych równoległych jest to, że „po nieskończonym przedłużeniu nigdy się nie przetną” i „odległość między nimi jest wszędzie taka sama” — niezależnie od długości i tego, czy są poziome.', { mode: 'mc' });
    },
    function () { // T04 生活中的平行線實例
      var good = H.pick(['Dwie szyny prostego toru metra', 'Górna i dolna prosta krawędź linijki', 'Białe pasy na przejściu dla pieszych', 'Górna i dolna krawędź prostokątnej tablicy']);
      return H.mkQ(1, 'Który z poniższych przykładów z życia codziennego najlepiej przedstawia „proste równoległe”?',
        good, ['Dwa rozchylone ostrza nożyczek', 'Wskazówka godzinowa i minutowa na zegarze o godzinie 3:00', 'Dwie kreski litery „V”'],
        good + ' — odległość między nimi jest wszędzie taka sama i nie przecinają się, więc są przykładem prostych równoległych.', { mode: 'mc' });
    },
    function () { // T05 數長方形有多少組平行線
      return H.mkQ(1, 'Ile par równoległych boków przeciwległych ma prostokąt?',
        '2 pary', ['1 para', '4 pary', '0 par'],
        'Prostokąt ma 1 parę boków „górny i dolny” oraz 1 parę „lewy i prawy”, czyli razem 2 pary równoległych boków przeciwległych.', { mode: 'mc' });
    },
    function () { // T06 數梯形有多少組平行線（附 SVG）
      return H.mkQ(1, 'Spójrz na trapez na rysunku obok. Ile par boków równoległych ma ten trapez i które to boki?',
        'Tylko 1 parę (górny bok A i dolny bok C)', ['2 pary (A i C oraz B i D)', '4 pary', 'Nie ma boków równoległych'],
        'Trapez ma tylko jedną parę boków równoległych (A // C); ramiona B i D po przedłużeniu w górę w końcu się przetną.',
        { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T07 數三角形有沒有平行邊
      return H.mkQ(1, 'Ile maksymalnie par boków równoległych może mieć trójkąt?',
        '0 par (nie ma boków równoległych)', ['1 para', '2 pary', '3 pary'],
        'Każde dwa boki trójkąta przecinają się w wierzchołku, więc trójkąt nigdy nie może mieć boków równoległych!', { mode: 'mc' });
    },
    function () { // T08 正六邊形有多少組平行對邊
      return H.mkQ(1, 'Ile par równoległych boków przeciwległych ma „sześciokąt foremny”?',
        '3 pary', ['2 pary', '6 par', '1 para'],
        'Sześciokąt foremny ma 6 boków równoległych parami naprzeciwko siebie, co daje 6 ÷ 2 = 3 pary prostych równoległych.', { mode: 'mc' });
    },
    function () { // T09 平行線間垂直距離處處相等（數值題）
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Proste A i B są równoległe. Jeśli po lewej stronie zmierzymy odległość między nimi i wynosi ona ' + d + ' cm, to jaka będzie odległość między tymi prostymi po przesunięciu się o 20 cm w prawo (w cm)?',
        d + ' cm', [(d + 20) + ' cm', (d * 2) + ' cm', '20 cm'],
        'Proste równoległe są wszędzie jednakowo oddalone od siebie — bez względu na to, jak daleko przesuniemy się w prawo, odległość między nimi nadal wynosi ' + d + ' cm!', { mode: 'fill' });
    },
    function () { // T10 畫平行線的工具方法
      return H.mkQ(1, 'Jakiego zestawu przyborów geometrycznych używa się zazwyczaj (przesuwając jeden po drugim), aby dokładnie narysować prostą równoległą do danej prostej?',
        'Linijki i ekierki', ['Tylko cyrkla', 'Tylko gumki do mazania', 'Tylko kątomierza'],
        'Przykładając jedną przyprostokątną ekierki ściśle do linijki i przesuwając ekierkę wzdłuż linijki, można dokładnie narysować proste równoległe.', { mode: 'mc' });
    },
    function () { // T11 英文字母找平行線
      var good = H.pick(['H', 'E', 'F', 'N', 'Z']);
      return H.mkQ(1, 'Która z poniższych drukowanych wielkich liter zawiera parę „linii równoległych”?',
        good, ['L', 'T', 'V'],
        'Litera ' + good + ' zawiera równoległe kreski; L i T mają tylko linie prostopadłe, a ramiona litery V się przecinają.', { mode: 'mc' });
    },
    function () { // T12 判斷是否平行（斜放的平行線仍是平行線！）
      return H.mkQ(1, 'Dwie proste nachylone w prawo w górę pod kątem 45° mają wszędzie taką samą odległość między sobą. Czy są to proste równoległe?',
        'Tak, proste równoległe mogą być poziome, pionowe lub nachylone pod dowolnym kątem',
        ['Nie, proste równoległe muszą być poziome', 'Nie, linie ukośne na pewno nie są równoległe', 'Tylko linie pionowe mogą być równoległe'],
        'Dopóki leżą na jednej płaszczyźnie i nigdy się nie przecinają, proste o dowolnym kierunku (poziome, pionowe, ukośne) są równoległe!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 視覺看起來未相交但延長後會相交的線段！（附 SVG）
      return H.mkQ(2, 'Spójrz na dwa zielone odcinki na rysunku obok. Teraz się nie przecinają. Czy są równoległe? Dlaczego?',
        'Nie, ponieważ odległość między nimi stopniowo się zmniejsza i po przedłużeniu w prawo na pewno się przetną',
        ['Tak, ponieważ na rysunku te dwie linie się nie stykają', 'Tak, ponieważ obie są liniami prostymi', 'Nie można tego stwierdzić'],
        'Aby sprawdzić równoległość, trzeba zobaczyć, czy linie przetną się po „nieskończonym przedłużeniu”! Na rysunku po lewej jest szerzej, a po prawej węziej — po przedłużeniu się przetną, więc nie są równoległe!',
        { mode: 'mc', svg: H.SVG3.parallelLines('converge'), trap: 'Mylenie krótkich odcinków, które jeszcze się nie przecinają, z prostymi równoległymi' });
    },
    function () { // T14 [陷阱] 兩條長度不同的線段能否互相平行？
      return H.mkQ(2, 'Odcinek A ma długość 3 cm, a odcinek B ma długość 10 cm. Oba odcinki są ułożone poziomo, a odległość między nimi wynosi wszędzie 4 cm. Czy są do siebie równoległe?',
        'Są równoległe (równoległość nie zależy od długości odcinków)', ['Nie są równoległe, ponieważ nie mają równej długości', 'Nie są równoległe, ponieważ są za krótkie', 'Można je uznać tylko za prostopadłe'],
        'O równoległości decyduje jedynie ten sam kierunek oraz to, czy odcinki po przedłużeniu nigdy się nie przetną — nie ma to nic wspólnego z ich długością!',
        { mode: 'mc', trap: 'Błędne przekonanie, że równoległe odcinki muszą mieć równą długość' });
    },
    function () { // T15 [陷阱] 同垂直於第三條直線的兩條直線互相平行！
      return H.mkQ(2, 'Na jednej płaszczyźnie prosta A jest prostopadła do prostej C, i prosta B również jest prostopadła do prostej C (A i B to różne proste). Jaka zależność zachodzi między prostą A i prostą B?',
        'Są do siebie równoległe', ['Są prostopadłe', 'Przecinają się pod kątem ostrym', 'Nie ma między nimi żadnej zależności'],
        'Na jednej płaszczyźnie dwie proste prostopadłe do tej samej trzeciej prostej muszą być „równoległe do siebie” (tak jak boki drabiny są prostopadłe do szczebla).',
        { mode: 'mc', trap: 'Dwie proste prostopadłe do tej samej trzeciej prostej są równoległe' });
    },
    function () { // T16 [陷阱] 平行線間的「垂線段最短」（斜線比垂直距離長！）
      var d = H.ri(4, 8);
      return H.mkQ(2, 'Odległość między dwiema prostymi równoległymi wynosi ' + d + ' cm. Jeśli między tymi dwiema prostymi równoległymi narysujemy „odcinek ukośny” łączący obie proste, to jaka na pewno będzie długość tego odcinka?',
        'Większa niż ' + d + ' cm', ['Równa ' + d + ' cm', 'Mniejsza niż ' + d + ' cm', 'Na pewno ' + (d * 2) + ' cm'],
        'Między dwiema prostymi równoległymi „najkrótszy jest odcinek prostopadły”, więc każdy odcinek ukośny łączący te proste musi być dłuższy niż odległość ' + d + ' cm!',
        { mode: 'mc', trap: 'Odcinek prostopadły między prostymi równoległymi jest najkrótszy' });
    },
    function () { // T17 [陷阱] 字母「E」有幾組平行線？（3 條橫線兩兩平行 ＝ 3 對！）
      return H.mkQ(2, 'W wielkiej literze „E” trzy poziome odcinki — górny, środkowy i dolny — są do siebie równoległe. Ile par odcinków równoległych tworzą razem?',
        '3 pary (górny ze środkowym, środkowy z dolnym, górny z dolnym)', ['1 para', '2 pary', '6 par'],
        '3 proste równoległe dobieramy w pary: 1. z 2., 2. z 3. oraz 1. z 3. — razem 3 pary!',
        { mode: 'mc', trap: '3 proste równoległe tworzą 3 pary, a nie 2 pary' });
    },
    function () { // T18 [陷阱] 同一組平行線之間畫出所有垂直線段，它們的關係是？
      return H.mkQ(2, 'Między dwiema poziomymi prostymi równoległymi narysowano 3 odcinki prostopadłe łączące górną i dolną prostą. Jakie są długości tych 3 odcinków i jak są one położone względem siebie?',
        'Mają dokładnie taką samą długość i są do siebie równoległe',
        ['Mają różne długości, ale są do siebie równoległe', 'Mają taką samą długość, ale się przecinają', 'Tylko środkowy odcinek jest najdłuższy'],
        'Odległość między prostymi równoległymi jest wszędzie taka sama, a odcinki prostopadłe do tej samej prostej są do siebie równoległe, więc wszystkie 3 odcinki mają równą długość i są równoległe!',
        { mode: 'mc', trap: 'Wszystkie odcinki prostopadłe między prostymi równoległymi są równe i równoległe' });
    },
    function () { // T19 [高階] 兩組平行線相交圍成甚麼圖形？
      return H.mkQ(3, '(Zadanie na myślenie) Na jednej płaszczyźnie przecięto ze sobą „dwie pary prostych równoległych o różnych kierunkach”. Jaką figurą „na pewno” jest czworokąt utworzony w środku?',
        'Równoległobok', ['Trapez', 'Kwadrat', 'trójkąt'],
        'Powstały czworokąt ma „dwie pary boków równoległych”, więc na pewno jest równoległobokiem (jeśli proste przecinają się pod kątem prostym, powstaje prostokąt lub kwadrat, które również są równoległobokami)!',
        { mode: 'mc', trap: 'Przecięcie dwóch par prostych równoległych zawsze tworzy równoległobok' });
    },
    function () { // T20 [高階] 數方格／漢字「田」或「井」的平行線對數
      return H.mkQ(3, '(Zadanie na myślenie) Ile par boków równoległych ma pięciokąt foremny? (Uwaga na wielokąty foremne o nieparzystej liczbie boków!)',
        '0 par (nie ma boków równoległych)', ['1 para', '2 pary', '5 par'],
        'Tylko wielokąty foremne o „parzystej” liczbie boków (kwadrat, sześciokąt foremny, ośmiokąt foremny...) mają równoległe boki przeciwległe; pięciokąt foremny nie ma żadnych boków równoległych!',
        { mode: 'mc', trap: 'Wielokąty foremne o nieparzystej liczbie boków nie mają równoległych boków przeciwległych' });
    }
  ];

  // =========================================================================
  // 14. MATH-P3-14-QUADS2：平行四邊形與梯形的特性（20 種題型）
  // =========================================================================
  B.P3['MATH-P3-14-QUADS2'] = [
    function () { // T01 平行四邊形定義
      return H.mkQ(1, 'Którą z poniższych własności na pewno ma każdy „równoległobok”?',
        'Ma dwie pary boków równoległych, a boki przeciwległe mają równą długość',
        ['Ma tylko jedną parę boków równoległych', 'Wszystkie cztery boki muszą być równe', 'Wszystkie cztery kąty muszą być proste'],
        'Równoległobok ma dwie pary boków równoległych i równych oraz równe kąty przeciwległe; nie musi jednak mieć kątów prostych ani wszystkich boków równych.', { mode: 'mc' });
    },
    function () { // T02 梯形定義（香港標準：只有一組對邊平行！）
      return H.mkQ(1, 'Jak nazywamy czworokąt, który ma „tylko jedną parę boków równoległych”?',
        'Trapez', ['Równoległobok', 'Prostokąt', 'Kwadrat'],
        'Czworokąt mający tylko jedną parę boków równoległych to trapez.', { mode: 'mc', svg: H.SVG3.parallelLines('trap') });
    },
    function () { // T03 平行四邊形對邊相等求未知邊長
      var a = H.ri(7, 15), b = H.ri(4, 6);
      return H.mkQ(1, 'Dwa sąsiednie boki równoległoboku mają długości ' + a + ' cm i ' + b + ' cm. Jakie są długości pozostałych dwóch boków (w cm)?',
        a + ' cm i ' + b + ' cm', [a + ' cm i ' + a + ' cm', b + ' cm i ' + b + ' cm', (a + b) + ' cm i ' + b + ' cm'],
        'Boki przeciwległe równoległoboku są równe, więc pozostałe dwa boki również mają długości ' + a + ' cm i ' + b + ' cm。', { mode: 'mc' });
    },
    function () { // T04 平行四邊形周界（四邊相加）
      var a = H.ri(8, 15), b = H.ri(4, 7), p = 2 * (a + b);
      return H.mkQ(1, 'Dwa sąsiednie boki równoległoboku mają długości ' + a + ' cm i ' + b + ' cm. Ile centymetrów wynosi suma długości wszystkich jego czterech boków (obwód)?',
        p + ' cm', [(a + b) + ' cm', (a * b) + ' cm', (2 * a + b) + ' cm'],
        'Boki przeciwległe są równe, więc obwód = (' + a + ' + ' + b + ') × 2 = ' + p + ' cm.', { mode: 'fill' });
    },
    function () { // T05 直角梯形的直角數量
      return H.mkQ(1, 'Ile kątów prostych ma „trapez prostokątny”?',
        '2 monety', ['1 moneta', '3 razy', '4 liczby'],
        'Podstawy trapezu są równoległe, więc jeśli jedno ramię jest prostopadłe do podstawy, tworzy po jednym kącie prostym z górną i dolną podstawą — razem 2 kąty proste!', { mode: 'mc' });
    },
    function () { // T06 等腰梯形的特性
      return H.mkQ(1, 'Jaką szczególną własność ma „trapez równoramienny”, oprócz posiadania tylko jednej pary boków równoległych?',
        'Dwa nierównoległe ramiona mają równą długość', ['Górna i dolna podstawa mają równą długość', 'Wszystkie cztery boki są równe', 'Wszystkie cztery kąty są proste'],
        'W trapezie równoramiennym oba ramiona mają równą długość (ale podstawy nie mogą być równe, bo wtedy byłby równoległobokiem!).', { mode: 'mc' });
    },
    function () { // T07 香港集合包容定義：正方形與長方形均屬平行四邊形！
      return H.mkQ(1, 'Według szkolnej klasyfikacji figur, które z poniższych czworokątów 【należą】 do równoległoboków?',
        'Zarówno prostokąt, jak i kwadrat należą do równoległoboków',
        ['Tylko figury skośne są równoległobokami, prostokąt nie', 'Trapez należy do równoległoboków', 'Tylko kwadrat należy, prostokąt nie'],
        'Zarówno prostokąt, jak i kwadrat mają dwie pary boków równoległych, więc w pełni spełniają definicję równoległoboku!', { mode: 'mc' });
    },
    function () { // T08 飲管選材砌平行四邊形
      return H.mkQ(1, 'Janek chce ułożyć równoległobok z 4 słomek. Który zestaw długości słomek 【może】 utworzyć równoległobok?',
        '6 cm, 6 cm, 9 cm, 9 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 8 cm', '5 cm, 5 cm, 6 cm, 9 cm'],
        'Boki przeciwległe równoległoboku muszą być równe, więc 4 słomki muszą tworzyć dwie pary o równych długościach (6, 6, 9, 9).', { mode: 'mc' });
    },
    function () { // T09 飲管選材砌梯形
      return H.mkQ(1, 'Który zestaw długości boków najlepiej nadaje się do ułożenia „trapezu równoramiennego”?',
        'Górna podstawa 5 cm, dolna podstawa 9 cm, oba ramiona po 6 cm',
        ['Górna podstawa 7 cm, dolna podstawa 7 cm, oba ramiona po 6 cm', 'Wszystkie cztery boki po 6 cm', 'Górna podstawa 5 cm, dolna podstawa 9 cm, ramiona 4 cm i 7 cm'],
        'Trapez równoramienny musi mieć „ramiona równej długości” oraz „podstawy różnej długości” (gdyby obie podstawy miały po 7 cm, powstałby równoległobok!).', { mode: 'mc' });
    },
    function () { // T10 梯形的上底、下底與腰
      return H.mkQ(1, 'Jak w trapezie nazywa się para przeciwległych boków, które są do siebie równoległe?',
        'Podstawa górna i podstawa dolna', ['Dwa ramiona', 'Przekątne', 'Wysokość i przeciwprostokątna'],
        'Para równoległych boków w trapezie to „podstawa górna” i „podstawa dolna” (nawet jeśli trapez leży bokiem, równoległe boki nadal nazywamy podstawami!).', { mode: 'mc' });
    },
    function () { // T11 平行四邊形活動易變形特性（生活應用）
      return H.mkQ(1, 'Składane kraty i rozkładane wieszaki często mają siatkę w kształcie „równoległoboku”. Jaką właściwość równoległoboku się tu wykorzystuje?',
        'Łatwo się odkształca przy przesuwaniu (brak sztywności)', ['Nigdy się nie odkształca (jest sztywny)', 'Ma tylko jedną parę boków równoległych', 'Cztery kąty są na stałe proste'],
        'Trójkąt jest sztywny i nie zmienia kształtu; równoległobok łatwo się składa i rozciąga, dlatego dobrze nadaje się do składanych krat.', { mode: 'mc' });
    },
    function () { // T12 判斷是否屬於四邊形
      return H.mkQ(1, 'Ile boków i ile kątów mają zarówno równoległobok, jak i trapez?',
        '4 boki, 4 kąty', ['3 boki, 3 kąty', '4 boki, 2 kąty', '5 boków, 5 kątów'],
        'Oba należą do czworokątów — każdy ma 4 boki i 4 kąty.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 釘板上把平行四邊形其中一個頂點移動一格變梯形
      return H.mkQ(2, 'Na tablicy z gwoździkami rozpięto gumką prostokąt (górny bok ma 5 jednostek, dolny bok ma 5 jednostek). Jeśli przesuniemy tylko prawy górny róg gumki o 2 jednostki w prawo (górny bok będzie miał 7 jednostek, a dolny 5), w jaki czworokąt się zamieni?',
        'Trapez prostokątny', ['Równoległobok', 'Kwadrat', 'Romb'],
        'Górna i dolna podstawa są nadal równoległe, ale nie są już równe (7 ≠ 5), a po lewej stronie pozostają dwa kąty proste — dlatego powstaje „trapez prostokątny”!',
        { mode: 'mc', trap: 'Przesunięcie jednego wierzchołka na tablicy z gwoździkami zamienia równoległobok w trapez' });
    },
    function () { // T14 [陷阱] 一個梯形【最多】可以有多少個直角？（2 個，不可能是 3 個！）
      return H.mkQ(2, 'Ile kątów prostych „co najwyżej” może mieć trapez?',
        '2 monety', ['1 moneta', '3 razy', '4 liczby'],
        'Jeśli czworokąt ma 3 kąty proste, czwarty kąt też musi być prosty — wtedy staje się prostokątem (ma dwie pary boków równoległych, więc nie jest już trapezem!). Zatem trapez ma co najwyżej 2 kąty proste!',
        { mode: 'mc', trap: 'Trapez nie może mieć 3 ani 4 kątów prostych' });
    },
    function () { // T15 [陷阱] 一個梯形【最多】可以有多少條邊相等？（3 條！）
      return H.mkQ(2, 'Ile boków równej długości „co najwyżej” może mieć trapez?',
        '3 boki', ['2', '4', '0 boków'],
        'Gdy wszystkie 4 boki są równe, figura jest rombem lub kwadratem (ma dwie pary boków równoległych, nie jest trapezem); natomiast trapez równoramienny, w którym „górna podstawa = lewe ramię = prawe ramię”, może mieć 3 równe boki!',
        { mode: 'mc', trap: 'Trapez może mieć co najwyżej 3 równe boki (przy 4 staje się rombem)' });
    },
    function () { // T16 [陷阱] 橫放的梯形辨別（平行對邊在左右！）
      return H.mkQ(2, 'Obrócono trapez o 90° tak, aby równoległe przeciwległe boki znalazły się po lewej i prawej stronie. Czy to nadal jest trapez?',
        'Tak, kształt figury nie zmienia się po obrocie', ['Nie, równoległe boki trapezu muszą być na górze i na dole', 'Staje się równoległobokiem', 'Staje się prostokątem'],
        'Dopóki figura ma „tylko jedną parę boków równoległych”, bez względu na kąt obrotu pozostaje trapezem!',
        { mode: 'mc', trap: 'Kształt figury nie zmienia się po obrocie' });
    },
    function () { // T17 [陷阱] 長方形框架拉斜成平行四邊形，邊長與角怎變？
      return H.mkQ(2, 'Jeśli pochylimy ramkę w kształcie prostokąta, tworząc zwykły równoległobok, jak zmienią się długości czterech boków i cztery kąty?',
        'Długości czterech boków się nie zmieniają; cztery kąty proste zamieniają się w dwa kąty ostre i dwa kąty rozwarte',
        ['Cztery boki skróciły się; cztery kąty nadal są proste', 'Przeciwległe boki przestają być równe; powstaje trapez', 'Cztery boki wydłużyły się; pojawiają się dwa kąty proste'],
        'Długości boków ramki się nie zmieniły, więc przeciwległe boki są nadal równe i równoległe; natomiast 4 kąty po 90° zmieniły się w 2 kąty ostre i 2 kąty rozwarte.',
        { mode: 'mc', trap: 'Pochylenie ramki nie zmienia długości boków, ale zmienia kąty' });
    },
    function () { // T18 [陷阱] 多項分類（全對才給分）：以下哪些有兩組平行邊？
      return H.mkQ(2, 'Ile spośród figur: „kwadrat, prostokąt, zwykły równoległobok, trapez prostokątny, trapez równoramienny” ma „dwie pary boków równoległych”? (Punkt tylko za całkowicie poprawną odpowiedź)',
        '3 rodzaje (kwadrat, prostokąt, zwykły równoległobok)', ['1 rodzaj (tylko zwykły równoległobok)', '2 rodzaje (prostokąt i kwadrat)', 'Wszystkie 5 rodzajów'],
        'Oba rodzaje trapezów mają tylko jedną parę boków równoległych; kwadrat, prostokąt i zwykły równoległobok — razem 3 figury — mają dwie pary boków równoległych.',
        { mode: 'mc', trap: 'W klasyfikacji czworokątów łatwo pominąć kwadrat i prostokąt' });
    },
    function () { // T19 [高階] 用等腰梯形與平行四邊形拼圖求周界（應用題）
      var top = 5, bot = 9, leg = 6;
      var p = top + bot + 2 * leg;
      return H.mkQ(3, '(Zadanie tekstowe) Górna podstawa trapezu równoramiennego ma długość ' + top + ' cm, dolna podstawa ma długość ' + bot + ' cm, a jedno z jego ramion ma długość ' + leg + ' cm. Czy wstążka o długości 30 cm wystarczy do opasania tego trapezu równoramiennego dookoła? Ile cm zostanie lub zabraknie?',
        'Wystarczy, zostanie ' + (30 - p) + ' cm', ['Nie wystarczy, brakuje ' + (30 - p) + ' cm', 'Wystarczy, zostanie ' + (30 - top - bot - leg) + ' cm', 'Wystarczy dokładnie'],
        'Oba ramiona trapezu równoramiennego mają długość ' + leg + ' cm, obwód = ' + top + ' + ' + bot + ' + ' + leg + ' + ' + leg + ' = ' + p + ' cm < 30 cm, zostaje 30 - ' + p + ' = ' + (30 - p) + ' cm。',
        { mode: 'word', trap: 'Aby obliczyć obwód trapezu równoramiennego, należy dodać oba ramiona' });
    },
    function () { // T20 [高階] 從梯形剪一刀分出最大平行四邊形（邊長推理）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), leg = H.ri(5, 9);
      return H.mkQ(3, '(Zadanie na myślenie) Z trapezu o górnej podstawie ' + top + ' cm, dolnej podstawie ' + bot + ' cm i lewym ramieniu ' + leg + ' cm wycięto jednym cięciem równoległym do lewego ramienia równoległobok i trójkąt. Ile cm długości ma podstawa tego trójkąta?',
        (bot - top) + ' cm', [top + ' cm', bot + ' cm', leg + ' cm'],
        'Górna i dolna podstawa odciętego równoległoboku mają długość ' + top + ' cm, więc pozostała część pierwotnej dolnej podstawy (czyli podstawa trójkąta) = ' + bot + ' − ' + top + ' = ' + (bot - top) + ' cm!',
        { mode: 'word', trap: 'Zależność podstaw przy podziale trapezu na równoległobok i trójkąt' });
    }
  ];

  // =========================================================================
  // 15. MATH-P3-15-TRIS：三角形分類與重疊身分（20 種題型，附三角形 SVG！）
  // =========================================================================
  B.P3['MATH-P3-15-TRIS'] = [
    function () { // T01 辨認等邊三角形（附 SVG）
      var s = H.ri(5, 11);
      return H.mkQ(1, 'Spójrz na długości trzech boków trójkąta na rysunku. Jaki to trójkąt?',
        'Trójkąt równoboczny', ['Trójkąt różnoboczny', 'Trójkąt prostokątny', 'Trójkąt rozwartokątny'],
        'Wszystkie trzy boki mają po ' + s + ' cm (wszystkie boki równe), więc jest to trójkąt równoboczny.',
        { mode: 'mc', svg: H.SVG3.triFig('equi', s, s, s) });
    },
    function () { // T02 辨認等腰三角形（附 SVG）
      var leg = H.ri(7, 12), base = H.ri(4, 6);
      return H.mkQ(1, 'Spójrz na długości boków trójkąta na rysunku. Jaki to trójkąt?',
        'Trójkąt równoramienny', ['Trójkąt równoboczny', 'Trójkąt różnoboczny', 'Trójkąt prostokątny'],
        'Dwa boki mają równą długość (po ' + leg + ' cm), a trzeci jest inny — to trójkąt równoramienny.',
        { mode: 'mc', svg: H.SVG3.triFig('iso', leg, leg, base) });
    },
    function () { // T03 辨認直角三角形（附 SVG）
      return H.mkQ(1, 'Spójrz na rysunek: ten trójkąt ma jeden kąt prosty, a wszystkie trzy boki mają różne długości (6 cm, 8 cm, 10 cm). Jak nazywa się taki trójkąt?',
        'Trójkąt prostokątny', ['Trójkąt równoboczny', 'Trójkąt równoramienny', 'Trójkąt prostokątny równoramienny'],
        'Ma jeden kąt prosty i trzy nierówne boki, więc jest to trójkąt prostokątny (nierównoramienny).',
        { mode: 'mc', svg: H.SVG3.triFig('right', 6, 8, 10) });
    },
    function () { // T04 辨認等腰直角三角形（雙重身分！附 SVG）
      var s = H.ri(5, 10);
      return H.mkQ(1, 'Spójrz na rysunek: ten trójkąt ma jeden kąt prosty, a oba boki tworzące kąt prosty mają długość ' + s + ' cm. Jakie dwa rodzaje trójkątów jednocześnie opisują ten trójkąt?',
        'Trójkąt prostokątny równoramienny (jest zarówno równoramienny, jak i prostokątny)',
        ['Trójkąt prostokątny równoboczny', 'Trójkąt prostokątny różnoboczny', 'To tylko trójkąt równoramienny, a nie prostokątny'],
        'Ma dwa równe boki i jeden kąt prosty, dlatego nazywa się „trójkątem prostokątnym równoramiennym”.',
        { mode: 'mc', svg: H.SVG3.triFig('isoRight', s, s, '') });
    },
    function () { // T05 等邊三角形求周界
      var s = H.ri(6, 18), p = 3 * s;
      return H.mkQ(1, 'Jeden bok trójkąta równobocznego ma długość ' + s + ' centymetrów. Ile centymetrów wynosi jego obwód?',
        p + ' cm', [(s * 4) + ' cm', (s * 2) + ' cm', (s + 3) + ' cm'],
        'Trójkąt równoboczny ma trzy równe boki: ' + s + ' × 3 = ' + p + ' cm.', { mode: 'fill' });
    },
    function () { // T06 已知等邊三角形周界反推邊長
      var s = H.ri(7, 19), p = 3 * s;
      return H.mkQ(1, 'Z drutu o długości ' + p + ' cm uformowano dokładnie trójkąt równoboczny. Jaka jest długość jego boku w cm?',
        s + ' cm', [(p / 2) + ' cm', (p - 3) + ' cm', (s + 2) + ' cm'],
        'Długość boku = ' + p + ' ÷ 3 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T07 等腰三角形已知腰與底求周界
      var leg = H.ri(8, 14), base = H.ri(5, 9), p = 2 * leg + base;
      return H.mkQ(1, 'Podstawa trójkąta równoramiennego ma długość ' + base + ' cm, a jedno z jego ramion ma długość ' + leg + ' cm. Ile cm wynosi jego obwód?',
        p + ' cm', [(leg + base) + ' cm', (2 * base + leg) + ' cm', (3 * leg) + ' cm'],
        'Oba ramiona mają po ' + leg + ' cm, obwód = ' + leg + ' + ' + leg + ' + ' + base + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T08 已知等腰三角形周界與底求腰長
      var base = H.ri(6, 12), leg = H.ri(8, 15), p = base + 2 * leg;
      return H.mkQ(1, 'Obwód trójkąta równoramiennego wynosi ' + p + ' cm, a podstawa ma długość ' + base + ' cm. Jaka jest długość każdego ramienia w cm?',
        leg + ' cm', [(p - base) + ' cm', (leg + 2) + ' cm', Math.round(p / 3) + ' cm'],
        'Długość ramienia = (' + p + ' − ' + base + ') ÷ 2 = ' + (p - base) + ' ÷ 2 = ' + leg + ' cm。', { mode: 'fill' });
    },
    function () { // T09 三角形穩定性生活應用
      return H.mkQ(1, 'Ramy rowerowe i stalowe konstrukcje mostów często buduje się z „trójkątów”. Jaką właściwość trójkąta się tu wykorzystuje?',
        'Jest sztywny i niełatwo się odkształca (stabilność)', ['Łatwo się wydłuża i skraca', 'Wszystkie trzy boki muszą być równe', 'Zawsze ma kąt prosty'],
        'Gdy długości trzech boków trójkąta są ustalone, jego kształt nie może się zmienić — ma bardzo dużą sztywność.', { mode: 'mc' });
    },
    function () { // T10 數一個三角形有多少條邊和頂點
      return H.mkQ(1, 'Jaką właściwość mają trzy kąty wewnętrzne trójkąta równobocznego?',
        'Wszystkie trzy kąty są równe (i są kątami ostrymi)', ['Ma jeden kąt prosty i dwa kąty ostre', 'Ma jeden kąt rozwarty i dwa kąty ostre', 'Wszystkie trzy kąty są różnej miary'],
        'Trójkąt równoboczny ma trzy równe boki i trzy równe kąty (wszystkie są kątami ostrymi po 60°).', { mode: 'mc' });
    },
    function () { // T11 不等邊三角形判斷
      return H.mkQ(1, 'Który zestaw długości boków tworzy „trójkąt różnoboczny”?',
        '5 cm, 7 cm, 9 cm', ['6 cm, 6 cm, 8 cm', '7 cm, 7 cm, 7 cm', '5 cm, 5 cm, 8 cm'],
        'Wszystkie trzy boki: 5, 7, 9 mają różne długości, więc jest to trójkąt różnoboczny.', { mode: 'mc' });
    },
    function () { // T12 用飲管拼等腰三角形
      return H.mkQ(1, 'Na stole leżą cztery słomki o długościach 4 cm, 7 cm, 7 cm i 10 cm. Jak można wybrać 3 z nich, aby ułożyć trójkąt równoramienny?',
        'Wybrać 7 cm, 7 cm i 4 cm (lub 7 cm, 7 cm i 10 cm)',
        ['Wybrać 4 cm, 7 cm i 10 cm', 'Trzeba użyć wszystkich 4 słomek naraz', 'Nie da się ułożyć trójkąta równoramiennego'],
        'Trzeba użyć dwóch równych słomek po 7 cm jako ramion, a jako podstawę można dobrać 4 cm albo 10 cm (7 + 7 > 10).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：等邊三角形屬於等腰三角形！（核心必考！）
      return H.mkQ(2, 'Zgodnie z klasyfikacją w matematyce w szkole podstawowej, które z poniższych zdań jest „prawdziwe”?',
        'Wszystkie trójkąty równoboczne są trójkątami równoramiennymi',
        ['Trójkąt równoboczny nie jest trójkątem równoramiennym', 'Wszystkie trójkąty równoramienne są trójkątami równobocznymi', 'Trójkąt równoboczny może być trójkątem prostokątnym'],
        'Trójkąt równoramienny definiuje się jako trójkąt mający „co najmniej dwa równe boki”. Trójkąt równoboczny ma trzy równe boki, więc spełnia ten warunek i na pewno jest trójkątem równoramiennym!',
        { mode: 'mc', trap: 'Definicja inkluzywna: trójkąty równoboczne należą do równoramiennych' });
    },
    function () { // T14 [陷阱] 一個三角形最多有多少個直角？（只能有 1 個！）
      return H.mkQ(2, 'Ile kątów prostych „co najwyżej” może mieć trójkąt?',
        '1 moneta', ['2 monety', '3 razy', '0 powierzchni'],
        'Gdyby miał 2 kąty proste, dwa boki byłyby równoległe i nie mogłyby się przeciąć w trzecim wierzchołku (a suma kątów przekroczyłaby 180°), więc może mieć co najwyżej 1 kąt prosty!',
        { mode: 'mc', trap: 'Trójkąt może mieć co najwyżej 1 kąt prosty' });
    },
    function () { // T15 [陷阱] 等邊三角形能否同時是「直角三角形」？
      return H.mkQ(2, 'Zosia mówi: „Potrafię narysować [trójkąt równoboczny prostokątny].” Czy zgadzasz się z nią? Dlaczego?',
        'Nie zgadzam się, w trójkącie równobocznym wszystkie trzy kąty są równe (ostre), więc nie może mieć kąta prostego',
        ['Zgadzam się, wystarczy wyprostować trójkąt równoboczny, aby powstał kąt prosty', 'Zgadzam się, przecięcie kwadratu na pół daje trójkąt równoboczny prostokątny', 'Nie zgadzam się, trójkąt równoboczny ma kąt rozwarty'],
        'Przecięcie kwadratu na pół daje trójkąt prostokątny „równoramienny” (przeciwprostokątna jest dłuższa od przyprostokątnych), a nie równoboczny prostokątny! Trójkąt równoboczny ma zawsze trzy kąty ostre po 60°!',
        { mode: 'mc', trap: 'Mylenie trójkąta prostokątnego równoramiennego z równobocznym' });
    },
    function () { // T16 [陷阱] 三角形三邊不等式（兩短邊之和必須「大於」最長邊！）
      return H.mkQ(2, 'Z którego zestawu długości słomek „nie można” ułożyć trójkąta? (Zwróć uwagę na sumę dwóch krótszych boków!)',
        '3 cm, 4 cm, 8 cm', ['4 cm, 5 cm, 6 cm', '5 cm, 5 cm, 8 cm', '6 cm, 7 cm, 10 cm'],
        '3 + 4 = 7 < 8; suma dwóch krótszych boków jest mniejsza niż najdłuższy bok, więc nie da się ich połączyć w trójkąt!',
        { mode: 'mc', trap: 'Suma dwóch krótszych boków musi być większa niż trzeci bok' });
    },
    function () { // T17 [陷阱] 兩短邊之和「剛好等於」最長邊也不能圍成三角形！
      return H.mkQ(2, 'Czy z trzech słomek o długościach 4 cm, 5 cm i 9 cm, połączonych końcami, można ułożyć trójkąt?',
        'Nie można, ponieważ 4 + 5 = 9 — ułożą się tylko w jedną prostą linię',
        ['Można, powstanie trójkąt różnoboczny', 'Można, powstanie trójkąt prostokątny', 'Można, powstanie trójkąt równoramienny'],
        'Suma dwóch krótszych boków musi być „ostro większa” niż trzeci bok (4 + 5 = 9 daje tylko linię prostą, nie da się złożyć trójkąta!).',
        { mode: 'mc', trap: 'Gdy suma dwóch krótszych boków jest równa trzeciemu, nie powstanie trójkąt' });
    },
    function () { // T18 [陷阱] 已知等腰三角形兩邊長（如 3 cm 和 7 cm），求周界！（腰必是 7 cm！）
      return H.mkQ(2, 'Dwa boki trójkąta równoramiennego mają długości 3 cm i 7 cm. Ile cm wynosi obwód tego trójkąta równoramiennego? (Sprawdź uważnie, czy da się go zbudować!)',
        '17 cm', ['13 cm', 'Możliwe są zarówno 13 cm, jak i 17 cm', '10 cm'],
        'Gdyby ramiona miały po 3 cm: 3 + 3 = 6 < 7 — nie da się ułożyć trójkąta! Zatem ramiona muszą mieć po 7 cm, boki to 7, 7 i 3, a obwód = 7 + 7 + 3 = 17 cm!',
        { mode: 'fill', trap: 'Obliczanie obwodu trójkąta równoramiennego z dwóch boków wymaga użycia nierówności trójkąta do odrzucenia fałszywego wyniku' });
    },
    function () { // T19 [高階] 用鐵線由正方形改圍等邊三角形（列式應用題）
      var sqS = H.pick([6, 9, 12, 15]), p = 4 * sqS, triS = p / 3;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) Rozwinięto drut, który dokładnie otaczał kwadrat o boku ' + sqS + ' cm, i ułożono z niego trójkąt równoboczny. Jaka jest długość boku tego trójkąta równobocznego w cm?',
        triS + ' cm', [sqS + ' cm', p + ' cm', (triS + 2) + ' cm'],
        'Całkowita długość drutu = ' + sqS + ' × 4 = ' + p + ' cm; bok trójkąta równobocznego = ' + p + ' ÷ 3 = ' + triS + ' cm。',
        { mode: 'word', trap: 'Zachowanie obwodu przy zmianie kształtu figury' });
    },
    function () { // T20 [高階] 遮蓋露出一角猜三角形類型
      return H.mkQ(3, '(Zagadka) W kopercie ukryto trójkąt, widać tylko „jeden kąt ostry”. Jaki to może być trójkąt?',
        'Może być ostrokątny, prostokątny lub rozwartokątny',
        ['Na pewno jest ostrokątny', 'Na pewno jest równoboczny', 'Na pewno nie jest rozwartokątny'],
        'Każdy trójkąt ma co najmniej 2 kąty ostre! Dlatego po samym 1 widocznym kącie ostrym nie da się określić pozostałych dwóch kątów — możliwe są wszystkie trzy rodzaje trójkątów!',
        { mode: 'mc', trap: 'Każdy trójkąt ma co najmniej dwa kąty ostre' });
    }
  ];

  // =========================================================================
  // 16. MATH-P3-16-GRIDMAP：地圖與位置進階（多步方向路線追蹤，20 種題型）
  // =========================================================================
  function genMap3() {
    var ps = H.pickN(['Brama szkoły', 'Boisko', 'biblioteka', 'Sala muzyczna', 'Altana', 'Stołówka', 'Sala plastyczna', 'Aula', 'Ogród'], 9);
    return { items: ps, svg: H.SVG3.gridMap(ps) };
  }

  B.P3['MATH-P3-16-GRIDMAP'] = [
    function () { // T01 單步讀圖：正北／正南／正東／正西（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'północ'], [7, 'południe'], [5, 'wschód'], [3, 'zachód']]);
      return H.mkQ(1, 'Spójrz na plan szkoły. Jakie miejsce leży od obiektu „ ' + m.items[pack[0]] + '” stoi przy „ ' + m.items[4] + ' » znajduje się w którym kierunku?',
        pack[1], ['północ', 'południe', 'wschód', 'zachód'].filter(function (x) { return x !== pack[1]; }),
        'Punktem odniesienia jest „ ' + m.items[4] + '”, a „ ' + m.items[pack[0]] + '” leży od niego na ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 單步讀圖：由中心出發找指定方向地點（附 SVG）
      var m = genMap3();
      var pack = H.pick([[1, 'północ'], [7, 'południe'], [5, 'wschód'], [3, 'zachód']]);
      var bads = [1, 7, 5, 3].filter(function (i) { return i !== pack[0]; }).map(function (i) { return m.items[i]; });
      return H.mkQ(1, 'Spójrz na rysunek: co znajduje się względem « ' + m.items[4] + '” w kierunku [' + pack[1] + ']?',
        m.items[pack[0]], bads,
        'Zaczynając od dnia: ' + m.items[4] + ' i patrząc w stronę ' + pack[1] + ' To właśnie ' + m.items[pack[0]] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四個主要方向口訣（上北、下南、左西、右東）
      return H.mkQ(1, 'Na standardowej mapie, jeśli u góry jest „północ”, to jakie kierunki są odpowiednio po lewej i po prawej stronie?',
        'Po lewej zachód, po prawej wschód', ['Po lewej wschód, po prawej zachód', 'Po lewej południe, po prawej północ', 'Po lewej północ, po prawej południe'],
        'Zasada na standardowej mapie: „góra — północ, dół — południe, lewo — zachód, prawo — wschód”.', { mode: 'mc' });
    },
    function () { // T04 相反方向速答
      var pack = H.pick([['wschód', 'zachód'], ['zachód', 'wschód'], ['północ', 'południe'], ['południe', 'północ']]);
      return H.mkQ(1, 'Który kierunek jest dokładnie przeciwny do kierunku « ' + pack[0] + '” — jaki kierunek jest do niego dokładnie przeciwny?',
        pack[1], [pack[0], pack[0] === 'wschód' || pack[0] === 'zachód' ? 'północ' : 'wschód', pack[0] === 'wschód' || pack[0] === 'zachód' ? 'południe' : 'zachód'],
        'Wschód odpowiada zachodowi, a południe północy, więc kierunek przeciwny to ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 兩步直線路線追蹤（由左上出發，附 SVG）
      var m = genMap3();
      // items[0] -> 向東 1 格 items[1] -> 向南 1 格 items[4]
      return H.mkQ(1, 'Spójrz na rysunek. Janek idzie najpierw z « ' + m.items[0] + '”, idzie najpierw o 1 kratkę na wschód, a potem o 1 kratkę na południe. Dokąd dotrze?',
        m.items[4], [m.items[1], m.items[3], m.items[5]],
        m.items[0] + ' → (na wschód) ' + m.items[1] + ' → (na południe) ' + m.items[4] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 兩步路線追蹤（由左下出發，附 SVG）
      var m = genMap3();
      // items[6] -> 向北 2 格 items[0] -> 向東 1 格 items[1]
      return H.mkQ(1, 'Spójrz na rysunek. Zosia wyrusza z « ' + m.items[6] + '”, idzie najpierw o 2 kratki na północ, a potem o 1 kratkę na wschód. Dokąd dotrze?',
        m.items[1], [m.items[0], m.items[4], m.items[2]],
        m.items[6] + ' o 2 kratki na północ do miejsca ' + m.items[0] + ', a potem o 1 kratkę na wschód do miejsca ' + m.items[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 選擇正確兩步路線（由左下到右上，附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Spójrz na rysunek. Aby z miejsca „ ' + m.items[6] + '” dojść po liniach siatki (bez chodzenia na ukos) do miejsca „ ' + m.items[2] + '”, która z poniższych tras jest poprawna?',
        '2 kratki na wschód, potem 2 kratki na północ',
        ['2 kratki na zachód, potem 2 kratki na północ', '2 kratki na wschód, potem 2 kratki na południe', '1 kratka na wschód, potem 2 kratki na północ'],
        m.items[6] + ' jest w lewym dolnym rogu, a ' + m.items[2] + ' w prawym górnym rogu, więc trzeba iść o 2 kratki na wschód i o 2 kratki na północ.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T08 指南針紅色指針永遠指向哪一方？
      return H.mkQ(1, 'Gdy używamy kompasu na zewnątrz, w jakim kierunku zawsze wskazuje koniec igły oznaczony literą „N”?',
        'północ', ['południe', 'wschód', 'zachód'],
        'Z języka angielskiego: N oznacza North (północ), S oznacza South (południe), E oznacza East (wschód), W oznacza West (zachód).', { mode: 'mc' });
    },
    function () { // T09 格數換算實際距離（每格 50 米）
      var stepM = H.pick([50, 100]), steps = H.ri(3, 5), dist = stepM * steps;
      return H.mkQ(1, 'Na planie w kratkę każda 1 kratka oznacza w rzeczywistości odległość ' + stepM + ' m. Hanna poszła najpierw o 2 kratki na północ, a potem na wschód o ' + (steps - 2) + ' kratki/kratek. Ile metrów przeszła łącznie?',
        dist + ' m', [(stepM * 2) + ' m', steps + ' m', (dist + stepM) + ' m'],
        'Przeszła łącznie ' + steps + ' kratki/kratek: ' + stepM + ' × ' + steps + ' = ' + dist + ' m.', { mode: 'fill' });
    },
    function () { // T10 順時針四方向順序
      var pack = H.pick([['Północ', 'wschód'], ['wschód', 'południe'], ['południe', 'zachód'], ['zachód', 'Północ']]);
      return H.mkQ(1, 'Stoisz przodem w kierunku „ ' + pack[0] + '”. Po obrocie w prawo o kąt prosty, w którym kierunku jesteś teraz zwrócony(-a)?',
        pack[1] + ' (kierunek)', [pack[0] + ' (kierunek)', pack[1] === 'wschód' || pack[1] === 'zachód' ? 'południe' : 'zachód', pack[1] === 'wschód' ? 'zachód' : 'wschód'],
        'Obrót w prawo = obrót o 90° zgodnie z ruchem wskazówek zegara (północ → wschód → południe → zachód → północ), z kierunku ' + pack[0] + ' na kierunek ' + pack[1] + '.', { mode: 'mc' });
    },
    function () { // T11 邊格讀圖：同豎列上下關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Spójrz na rysunek: « ' + m.items[8] + '” stoi przy „ ' + m.items[2] + ' » znajduje się w którym kierunku?',
        'południe', ['północ', 'wschód', 'zachód'],
        m.items[8] + ' Jaki dzień wypada między: ' + m.items[2] + ' — bezpośrednio poniżej, więc leży na południu.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 邊格讀圖：同橫排左右關係（附 SVG）
      var m = genMap3();
      return H.mkQ(1, 'Spójrz na rysunek: « ' + m.items[3] + '” stoi przy „ ' + m.items[5] + ' » znajduje się w którym kierunku?',
        'zachód', ['wschód', 'północ', 'południe'],
        m.items[3] + ' Jaki dzień wypada między: ' + m.items[5] + ' — bezpośrednio po lewej, więc leży na zachodzie.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 三步折返路線（先東後西抵消！附 SVG）
      var m = genMap3();
      // 從 items[0] 出發：向東 2 格(2) -> 向南 2 格(8) -> 向西 1 格(7)
      return H.mkQ(2, 'Spójrz na rysunek. Kacper wyrusza z miejsca „ ' + m.items[0] + '”, idzie najpierw o 2 kratki na wschód, potem o 2 kratki na południe, a na koniec o 1 kratkę na zachód. W którym miejscu się zatrzyma?',
        m.items[7], [m.items[8], m.items[6], m.items[4]],
        m.items[0] + ' → (wschód 2) ' + m.items[2] + ' → (południe 2) ' + m.items[8] + ' → (zachód 1) ' + m.items[7] + '。',
        { mode: 'mc', svg: m.svg, trap: 'Śledzenie położenia po trzech krokach ze zmianą kierunku' });
    },
    function () { // T14 [陷阱] 倒推起點！（已知走法與終點，反推原本在哪裏！附 SVG）
      var m = genMap3();
      // 終點 items[5]，走法是「向東 1 格，再向南 1 格」-> 倒推：向北 1 格(2) -> 向西 1 格(1)！
      return H.mkQ(2, 'Spójrz na rysunek. Filip wyruszył z pewnego miejsca, poszedł najpierw o 1 kratkę na wschód, potem o 1 kratkę na południe i na koniec dotarł do miejsca „ ' + m.items[5] + '”. Z którego miejsca wyruszył [na początku]?',
        m.items[1], [m.items[8], m.items[4], m.items[2]],
        'Aby odtworzyć drogę wstecz, idziemy w odwrotnej kolejności i w przeciwnym kierunku: od miejsca ' + m.items[5] + ' o 1 kratkę na północ do miejsca ' + m.items[2] + ', a potem o 1 kratkę na zachód z powrotem do punktu startowego ' + m.items[1] + '!',
        { mode: 'mc', svg: m.svg, trap: 'Odtwarzanie punktu startowego wymaga odwrócenia kolejności i kierunków' });
    },
    function () { // T15 [陷阱] 回程路線描述（方向相反＋次序倒轉！）
      return H.mkQ(2, 'Idąc do szkoły, Janek wyszedł z domu i poszedł najpierw 300 m na [północ], a potem 200 m na [wschód], docierając do szkoły. Po lekcjach wraca do domu tą samą drogą. Jak powinien iść?',
        'Najpierw 200 m na zachód, potem 300 m na południe',
        ['Najpierw 300 m na południe, potem 200 m na zachód', 'Najpierw 200 m na wschód, potem 300 m na północ', 'Najpierw 300 m na zachód, potem 200 m na południe'],
        'Powrót tą samą drogą wymaga pokonania najpierw drugiego odcinka, a potem pierwszego, zawsze w przeciwnym kierunku: najpierw 200 m na zachód, potem 300 m na południe!',
        { mode: 'mc', trap: 'Zapomnienie o odwróceniu kolejności odcinków w drodze powrotnej' });
    },
    function () { // T16 [陷阱] 參考點對調：「A 在 B 的東方 → B 在 A 的西方」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Jaki dzień wypada między: ' + pl[1] + ' dokładnie 400 m na południe. W takim razie ' + pl[1] + ' Jaki dzień wypada między: ' + pl[0] + ' znajduje się w którym kierunku?',
        'dokładnie na północ', ['dokładnie na południe', 'dokładnie na wschód', 'dokładnie na zachód'],
        'Po zamianie punktu odniesienia kierunek staje się przeciwny: ' + pl[1] + ' Jaki dzień wypada między: ' + pl[0] + ' — dokładnie na północ.',
        { mode: 'mc', trap: 'Odwrócenie kierunku przy zamianie punktu odniesienia' });
    },
    function () { // T17 [陷阱] 面向「南方」時，左面是「東方」！（容易搞反！）
      return H.mkQ(2, 'Gdy stoisz przodem na „południe”, który kierunek masz po swojej [lewej] stronie? (Uważaj, żeby nie pomylić z regułą dla północy!)',
        'wschód', ['zachód', 'północ', 'południe'],
        'Reguła „lewo — zachód, prawo — wschód” działa tylko wtedy, gdy patrzysz na północ! Gdy patrzysz na południe, obracasz się o 180°, więc po lewej stronie jest wschód, a po prawej zachód!',
        { mode: 'mc', trap: 'Błędne zastosowanie reguły „lewo — zachód, prawo — wschód” przy patrzeniu na południe' });
    },
    function () { // T18 [陷阱] 走一圈回到起點（缺少的最後一步！）
      return H.mkQ(2, 'Robot wyruszył ze startu, przeszedł 4 kratki na północ, potem 3 kratki na wschód, a następnie 4 kratki na południe. Jak powinien iść na końcu, aby wrócić najkrótszą drogą na start?',
        '3 kratki na zachód', ['3 kratki na wschód', '4 kratki na południe', '4 kratki na północ'],
        '4 kratki na północ i 4 kratki na południe znoszą się wzajemnie, więc robot jest teraz 3 kratki dokładnie na wschód od startu — aby wrócić, musi przejść 3 kratki na zachód!',
        { mode: 'mc', trap: 'Powrót na start po zniesieniu się ruchów północ–południe' });
    },
    function () { // T19 [高階] 淨位移計算（東 500 m，西 200 m，現距起點多遠及方向）
      var e = 500, w = 200, net = e - w;
      return H.mkQ(3, '(Zadanie tekstowe) Na prostej nadmorskiej promenadzie biegnącej ze wschodu na zachód Bartek wyruszył z molo i pobiegł najpierw na wschód ' + e + ' m, a potem zawrócił i pobiegł na zachód ' + w + ' m. W jakiej odległości od molo się teraz znajduje i po której jego stronie?',
        'W odległości ' + net + ' m od molo, na wschód od niego',
        ['W odległości ' + (e + w) + ' m od molo, na wschód od niego', 'W odległości ' + net + ' m od molo, na zachód od niego', 'W odległości 200 m od molo, na zachód od niego'],
        'Najpierw na wschód ' + e + ' m, potem z powrotem na zachód ' + w + ' m, odległość końcowa = ' + e + ' − ' + w + ' = ' + net + ' m, nadal na wschód od molo (uwaga: pytanie dotyczy „odległości od molo”, a nie łącznego dystansu 700 m!).',
        { mode: 'mc', trap: 'Rozróżnianie „odległości od startu” od „łącznej przebytej drogi”' });
    },
    function () { // T20 [高階] 四步路線找最短繞道距離（附 SVG，每格 40 m）
      var m = genMap3();
      return H.mkQ(3, '(Zadanie tekstowe) Spójrz na rysunek: przejście o 1 sąsiednią kratkę oznacza 40 m (bez chodzenia na ukos). Zosia chce przejść z miejsca „ ' + m.items[0] + ' » i idzie do « ' + m.items[8] + '”, ale po drodze musi najpierw przejść przez miejsce „ ' + m.items[4] + '”, aby coś zabrać. Ile co najmniej kratek musi przejść i ile to łącznie metrów?',
        'Co najmniej 4 kratki, łącznie 160 m', ['Co najmniej 2 kratki, łącznie 80 m', 'Co najmniej 3 kratki, łącznie 120 m', 'Co najmniej 5 kratek, łącznie 200 m'],
        'Z lewego górnego rogu do środka są co najmniej 2 kratki (1 na wschód, 1 na południe), a ze środka do prawego dolnego rogu co najmniej 2 kratki (1 na wschód, 1 na południe); razem 4 kratki = 4 × 40 = 160 m.',
        { mode: 'word', svg: m.svg, trap: 'Przeliczanie najkrótszej liczby kroków na siatce na metry' });
    }
  ];

  // =========================================================================
  // 17. MATH-P3-17-BARCHART：棒形圖（一）：一格代表 1、2、5 及半格讀數（20 種題型）
  // =========================================================================
  function genBar3(step, halfIdx) {
    var cats = H.pickN(['jabłko', 'pomarańcza', 'banan', 'winogrona', 'Arbuz', 'Mango'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    if (halfIdx != null && step === 2) vals[halfIdx] = vals[halfIdx] - 1; // 半格 = 1！
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG3.barSmall(cats, vals, yMax, step, 'Liczba osób', false) };
  }

  B.P3['MATH-P3-17-BARCHART'] = [
    function () { // T01 讀取一格代表 1 的棒形圖（SVG）
      var b = genBar3(1, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Spójrz na wykres słupkowy (1 kratka oznacza 1 osobę). Ilu uczniów najbardziej lubi „ ' + b.cats[idx] + '”?',
        b.vals[idx] + ' os.', [(b.vals[idx] + 1) + ' os.', (b.vals[idx] - 1) + ' os.', (b.vals[idx] * 2) + ' os.'],
        b.cats[idx] + ' — wysokość słupka wskazuje ' + b.vals[idx] + ' uczniów.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 2 的棒形圖（SVG）
      var b = genBar3(2, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Spójrz na wykres słupkowy (1 kratka oznacza 2 osoby). Ilu uczniów lubi „ ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' os.', [(b.vals[idx] / 2) + ' os.', (b.vals[idx] + 2) + ' os.', (b.vals[idx] - 2) + ' os.'],
        'Na osi pionowej każda 1 kratka oznacza 2 osoby, ' + b.cats[idx] + ' zajmuje ' + (b.vals[idx] / 2) + ' kratki/kratek = ' + b.vals[idx] + ' uczniów.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 5 的棒形圖（SVG）
      var b = genBar3(5, null), idx = H.ri(0, 3);
      return H.mkQ(1, 'Spójrz na wykres słupkowy (1 kratka oznacza 5 osób). Ilu uczniów lubi „ ' + b.cats[idx] + ' »?',
        b.vals[idx] + ' os.', [(b.vals[idx] / 5) + ' os.', (b.vals[idx] + 5) + ' os.', (b.vals[idx] - 5) + ' os.'],
        'Każda 1 kratka oznacza 5 osób, więc ' + b.cats[idx] + ' ma ' + b.vals[idx] + ' uczniów.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表幾個單位（SVG）
      var step = H.pick([1, 2, 5]), b = genBar3(step, null);
      return H.mkQ(1, 'Spójrz na wykres słupkowy na rysunku. Ile osób oznacza „1 kratka” na osi pionowej?',
        step + ' os.', [step === 1 ? '2 osoby' : '1 osoba', step === 5 ? '10 osób' : '5 osób', (step * 4) + ' os.'],
        'Na osi pionowej od 0 do pierwszej linii siatki jest ' + step + ', więc każda kratka oznacza: ' + step + ' uczniów.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最受歡迎的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), idx = b.vals.indexOf(mx);
      return H.mkQ(1, 'Na podstawie rysunku, który owoc jest najbardziej lubiany przez uczniów?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' ma najwyższy słupek (' + mx + ' os.), więc jest najbardziej lubiany.',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T06 找出最少人選擇的項目（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mn = Math.min.apply(null, b.vals), idx = b.vals.indexOf(mn);
      return H.mkQ(1, 'Na podstawie rysunku, który owoc wybrało najmniej uczniów?',
        b.cats[idx], b.cats.filter(function (_, i) { return i !== idx; }),
        b.cats[idx] + ' ma najniższy słupek (' + mn + ' os.).',
        { mode: 'mc', svg: b.svg });
    },
    function () { // T07 計算四組受訪總人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var tot = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Na podstawie rysunku, ilu uczniów łącznie wzięło udział w ankiecie?',
        tot + ' dzieci', [(tot - b.vals[0]) + ' dzieci', (tot + step) + ' dzieci', (tot / step) + ' dzieci'],
        'Dodajmy liczbę osób ze wszystkich czterech grup: ' + b.vals.join(' + ') + ' = ' + tot + ' uczniów.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T08 最多與最少相差人數（SVG）
      var step = H.pick([2, 5]), b = genBar3(step, null);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals);
      return H.mkQ(1, 'Na podstawie wykresu oblicz, o ile osób więcej lubi owoc najpopularniejszy niż najmniej popularny.',
        (mx - mn) + ' os.', [(mx + mn) + ' os.', mx + ' os.', ((mx - mn) / step) + ' os.'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' uczniów.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T09 某數據需要畫多少格（一格代表 5）
      var grids = H.ri(3, 8), val = grids * 5;
      return H.mkQ(1, 'Na wykresie słupkowym, gdzie „1 kratka oznacza 5 książek”, aby przedstawić ' + val + ' książek z opowiadaniami, ile kratek wysokości powinien mieć słupek?',
        grids + ' jednostek', [val + ' jednostek', (grids + 1) + ' jednostek', (grids * 2) + ' jednostek'],
        val + ' ÷ 5 = ' + grids + ' jednostek.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBar3(5, null), sum = b.vals[0] + b.vals[1];
      return H.mkQ(1, 'Na podstawie wykresu podaj, ilu uczniów łącznie lubi « ' + b.cats[0] + '” i „ ' + b.cats[1] + ' » razem?',
        sum + ' os.', [Math.abs(b.vals[0] - b.vals[1]) + ' os.', (sum + 5) + ' os.', (b.vals[2] + b.vals[3]) + ' os.'],
        b.vals[0] + ' + ' + b.vals[1] + ' = ' + sum + ' uczniów.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 棒形圖必備要素常識
      return H.mkQ(1, 'Aby wykonać kompletny wykres słupkowy, trzeba zawrzeć tytuł, nazwy kategorii i podziałkę na osi pionowej. Jaka powinna być „szerokość” poszczególnych słupków?',
        'Wszystkie słupki powinny mieć równą szerokość, a odstępy między słupkami także powinny być równe',
        ['Słupek oznaczający więcej osób należy narysować szerzej', 'Można dowolnie rysować różne szerokości', 'Wykres słupkowy nie wymaga tytułu'],
        'Na wykresie słupkowym wartości przedstawia się wyłącznie za pomocą „długości (wysokości)”; szerokość i odstępy słupków muszą być jednakowe, aby nie wprowadzać czytelnika w błąd.', { mode: 'mc' });
    },
    function () { // T12 倍數比較（甲是乙的 2 倍，SVG）
      var cats = ['piłka do koszykówki', 'piłka nożna', 'Pływanie', 'Lekkoatletyka'];
      var vals = [10, 20, 15, 25];
      return H.mkQ(1, 'Spójrz na wykres: ile razy więcej osób uczestniczy w zajęciach „Piłka nożna” niż „Koszykówka”?',
        '2 razy', ['10 razy', '3 razy', '4 razy'],
        'Piłka nożna 20 osób ÷ Koszykówka 10 osób = 2 razy.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Liczba osób', false) });
    },
    function () { // T13 [陷阱] 一格代表 2 的「半格讀數」（無柱頂數字！附 SVG）
      var cats = ['poniedziałek', 'wtorek', 'środa', 'czwartek'];
      var vals = [4, 7, 6, 9]; // 7 和 9 是半格！
      var idx = H.pick([1, 3]);
      return H.mkQ(2, 'Przyjrzyj się załączonemu wykresowi słupkowemu (na osi pionowej 1 kratka oznacza 2 książki, nad słupkami nie ma liczb). Słupek dla „ ' + cats[idx] + '” kończy się dokładnie w połowie między dwiema liniami (pół kratki). Ile wypożyczonych książek to oznacza?',
        vals[idx] + ' szt.', [(vals[idx] - 1) + ' szt.', (vals[idx] + 1) + ' szt.', ((vals[idx] - 1) / 2) + ' szt.'],
        '1 kratka oznacza 2 książki, więc „pół kratki” oznacza 1 książkę! ' + cats[idx] + ' wys. ' + ((vals[idx] - 1) / 2) + ' i pół kratki = ' + vals[idx] + ' szt.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Liczba książek', true), trap: 'Odczyt pół kratki, gdy 1 kratka oznacza 2' });
    },
    function () { // T14 [陷阱] 問「畫多少格」而非「有多少人」（反問格數！一格代表 2）
      var val = H.pick([7, 9, 11, 13]);
      var whole = Math.floor(val / 2);
      return H.mkQ(2, 'Na wykresie słupkowym, gdzie „1 kratka oznacza 2 osoby”, aby przedstawić ' + val + ' osób, ile kratek wysokości powinien mieć słupek?',
        whole + ' i pół kratki', [val + ' jednostek', (whole + 1) + ' jednostek', whole + ' jednostek'],
        val + ' ÷ 2 = ' + whole + ' kratek i zostaje 1 osoba; 1 osoba to pół kratki, więc trzeba narysować ' + whole + ' i pół kratki!',
        { mode: 'mc', trap: 'Liczba nieparzysta przy skali 1 kratka = 2 wymaga narysowania pół kratki' });
    },
    function () { // T15 [陷阱] 「某項再加 N 人就跟最多的一樣多」（SVG）
      var cats = ['Rysowanie', 'Kaligrafia', 'Gra go', 'Śpiew'];
      var vals = [10, 25, 15, 20];
      return H.mkQ(2, 'Na podstawie załączonego wykresu: o ile osób musi wzrosnąć liczba uczestników koła „Rysunek”, aby dorównać najliczniejszemu kołu zainteresowań?',
        '15 osób', ['10 osób', '25 osób', '35 osób'],
        'Najwięcej osób ma Kaligrafia (25 osób), Rysunek ma obecnie 10 osób, więc trzeba dodać 25 - 10 = 15 osób.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 30, 5, 'Liczba osób', false), trap: 'Wyrównanie różnicy do najliczniejszej grupy' });
    },
    function () { // T16 [陷阱] 兩組之和與另一組比較（甲＋乙比丙多多少，SVG）
      var cats = ['Czerwony', 'Niebieski', 'Żółty', 'Zielony'];
      var vals = [15, 10, 20, 5];
      return H.mkQ(2, 'Na podstawie wykresu: o ile więcej osób lubi „czerwony i niebieski” razem niż kolor „żółty”?',
        '5 osób', ['25 osób', '10 osób', '15 osób'],
        'Czerwony + niebieski = 15 + 10 = 25 osób; to o 25 - 20 = 5 osób więcej niż żółty (20 osób).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Liczba osób', false), trap: 'Dwuetapowy odczyt wykresu: najpierw dodawanie, potem odejmowanie' });
    },
    function () { // T17 [陷阱] 一格代表 2 時，誤把「格數」當「人數」相加！（無柱頂數字，SVG）
      var cats = ['autobus', 'Metro', 'minibus', 'Pieszo'];
      var vals = [6, 10, 4, 8]; // 總人數 = 28（格數共 14）
      return H.mkQ(2, 'Spójrz na wykres słupkowy (1 kratka na osi pionowej oznacza 2 osoby). Ilu uczniów [łącznie] uwzględniono dla czterech środków transportu? (Uwaga: 1 kratka to 2 osoby!)',
        '28 uczniów', ['14 uczniów', '24 uczniów', '30 uczniów'],
        'Liczba osób w grupach to 6 + 10 + 4 + 8 = 28 uczniów (nie licz samych kratek: 3 + 5 + 2 + 4 = 14!).',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Liczba osób', true), trap: 'Liczenie samych kratek z pominięciem skali (1 kratka = 2)' });
    },
    function () { // T18 [陷阱] 條件篩選（超過 12 人共有幾組？合共幾人？SVG）
      var cats = ['3A', '3B', '3C', '3D'];
      var vals = [10, 15, 20, 10];
      return H.mkQ(2, 'Na podstawie wykresu: ile łącznie książek wypożyczyły klasy, które wypożyczyły [powyżej 12 książek]?',
        '35 książek', ['55 książek', '20 książek', '25 książek'],
        'Powyżej 12 książek mają klasy 3B (15) i 3C (20), razem 15 + 20 = 35 książek.',
        { mode: 'fill', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Liczba książek', false), trap: 'Sumowanie po wybraniu pozycji spełniających warunek' });
    },
    function () { // T19 [高階] 棒形圖結合單價計算總收入（列式應用題，SVG）
      var cats = ['babeczka', 'Bułka ananasowa', 'Bułka kokosowa', 'Bułka z parówką'];
      var vals = [20, 15, 10, 15]; // 總計 60 個
      var p = H.pick([6, 8, 9]), tot = 60 * p;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) Wykres przedstawia liczbę czterech rodzajów bułek sprzedanych w piekarni w ciągu godziny. Każda bułka kosztuje ' + p + ' zł. Ile złotych zarobiła piekarnia w ciągu tej godziny?',
        tot + ' zł', [(20 * p) + ' zł', (60 + p) + ' zł', ((60 - 10) * p) + ' zł'],
        'Łączna liczba sztuk = 20 + 15 + 10 + 15 = 60 szt.; łączny przychód = 60 × ' + p + ' = ' + tot + ' zł.',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 25, 5, 'Liczba sztuk', false), trap: 'Odczyt sumy z wykresu i pomnożenie przez cenę jednostkową' });
    },
    function () { // T20 [高階] 已知全班總人數反推漏畫一組的格數（列式應用題，SVG）
      var cats = ['Wiosna', 'Lato', 'Jesień'];
      var vals = [6, 10, 8]; // 總 24，全班 32 -> 冬天 8 人（4 格）
      var totalClass = 34, winter = totalClass - 24; // 10 人 = 5 格
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) W klasie 3A jest ' + totalClass + ' uczniów; każdy wybrał tylko jedną ulubioną porę roku. Na wykresie zaznaczono liczbę osób dla wiosny, lata i jesieni (1 kratka oznacza 2 osoby). Ile osób wybrało „zimę”? Ile kratek wysokości powinien mieć jej słupek?',
        winter + ' osób, narysować ' + (winter / 2) + ' jednostek',
        [winter + ' osób, narysować ' + winter + ' jednostek', '8 osób, 4 kratki', '12 osób, 6 kratek'],
        'Wiosna + lato + jesień = 6 + 10 + 8 = 24 osoby; zima = ' + totalClass + ' − 24 = ' + winter + ' osób; 1 kratka oznacza 2 osoby, więc należy narysować ' + winter + ' ÷ 2 = ' + (winter / 2) + ' kratek!',
        { mode: 'word', svg: H.SVG3.barSmall(cats, vals, 12, 2, 'Liczba osób', false), trap: 'Obliczenie brakującej grupy i przeliczenie na liczbę kratek' });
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
  B["P3"] = B["P3"] || {};
  var ADDON = {"MATH-P3-01-NUM5D":[[1,"Zapisz liczbę „60028” słownie: ______","sześćdziesiąt tysięcy dwadzieścia osiem",[],"Cyfra dziesiątek tysięcy to 6 (sześćdziesiąt tysięcy), cyfry tysięcy i setek to 0, a cyfry dziesiątek i jedności tworzą dwadzieścia osiem, więc liczbę tę czytamy „sześćdziesiąt tysięcy dwadzieścia osiem”. | Uwaga do oceniania: Błędna pisownia lub pominięcie/przestawienie wyrazów daje 0 punktów.","fill","Odczytywanie i zapisywanie słowne liczb z kolejnymi zerami w środku",null],[1,"Zapisz liczbę „dziewięćdziesiąt trzy tysiące czterdzieści” cyframi: ______","93040",[],"9 w rzędzie dziesiątek tysięcy, 3 w rzędzie tysięcy, 0 w rzędzie setek, 4 w rzędzie dziesiątek i 0 w rzędzie jedności daje 93040. | Uwaga do oceniania: 0 punktów, jeśli którakolwiek cyfra jest błędna.","fill","Zera w środku i na końcu przy zapisie liczb cyframi",null],[1,"W liczbie „74815”: (a) cyfra „4” znajduje się w rzędzie ______; (b) cyfra „7” oznacza ______.","(a) tysięcy; (b) 70000",[],"Od prawej do lewej rzędy to: jedności, dziesiątki, setki, tysiące i dziesiątki tysięcy. „4” stoi w rzędzie tysięcy; „7” stoi w rzędzie dziesiątek tysięcy i oznacza 70000. | Uwaga do oceniania: Wpisanie w (b) „dziesiątek tysięcy” zamiast „70000” daje 0 punktów.","fill","Rozróżnianie nazwy rzędu od wartości pozycyjnej cyfry",null],[1,"Która z poniższych liczb ma „8” w rzędzie dziesiątek tysięcy i „0” w rzędzie setek?","83045",["80345","38045","83405"],"83045 ma 8 w rzędzie dziesiątek tysięcy i 0 w rzędzie setek; 80345 ma 0 w rzędzie tysięcy; 38045 ma 3 w rzędzie dziesiątek tysięcy; 83405 ma 0 w rzędzie dziesiątek. | Uwaga do oceniania: Przyznaj punkty za 83045.","mc","Wybór liczby spełniającej dwa warunki pozycyjne",null],[1,"Uporządkuj podane liczby rosnąco (wszystkie muszą być poprawnie): 76420, 9986, 76240, 78015","9986 < 76240 < 76420 < 78015",[],"Najpierw porównaj liczbę cyfr: liczba 4-cyfrowa 9986 jest najmniejsza. Następnie porównaj cyfry tysięcy i setek trzech liczb 5-cyfrowych: 76240 < 76420 < 78015. | Uwaga do oceniania: Całość musi być poprawna; częstym błędem jest patrzenie tylko na pierwszą cyfrę „9” i uznanie 9986 za największą.","fill","Liczba 4-cyfrowa jako dystraktor przy porządkowaniu liczb 5-cyfrowych; wszystko albo nic",null],[1,"Odczytaj liczbę z liczydła i zapisz ją:\n(a) Cyframi: ______; (b) Słownie: ______.","(a) 40520; (b) czterdzieści tysięcy pięćset dwadzieścia",[],"Dziesiątki tysięcy: 4, tysiące: 0, setki: 5, dziesiątki: 2, jedności: 0, co daje 40520, czyli słownie „czterdzieści tysięcy pięćset dwadzieścia”. | Uwaga do oceniania: Po połowie punktów za (a) i (b).","fill","Puste kolumny (zera) na 5-kolumnowym liczydle",{"kind":"abacus_5col","columns":["DT","T","S","D","J"],"beads":[4,0,5,2,0]}],[2,"Odliczaj wstecz według wzoru i uzupełnij luki: 50002, 50001, 50000, ______, ______, ______","49999, 49998, 49997",[],"Za każdym razem odejmuj 1; 50000 minus 1 przekracza próg dziesiątek tysięcy do 49999, a następnie 49998 i 49997. | Uwaga do oceniania: Wszystkie muszą być poprawne; częste błędy to 59999 lub 4999.","fill","Odliczanie wstecz z przekroczeniem progu dziesiątek tysięcy / tysięcy",null],[2,"Użyj kart z cyframi „0, 3, 5, 7, 8” po jednym razie każdej, aby utworzyć najmniejszą 5-cyfrową liczbę parzystą: ______","30578",[],"Cyfra dziesiątek tysięcy nie może być 0, więc wybierz najmniejszą niezerową cyfrę 3. Cyfra jedności musi być parzysta: umieszczenie 0 na miejscu jedności daje 35780, co jest większe niż umieszczenie 8 na miejscu jedności i 0 na miejscu tysięcy, dające 30578. | Uwaga do oceniania: Wpisanie 35780 lub 03578 daje 0 punktów.","fill","0 nie może stać na początku liczby; warunek parzystości cyfry jedności",null],[2,"Użyj kart z cyframi „0, 2, 4, 6, 9”, aby utworzyć 5-cyfrową liczbę nieparzystą większą niż 60000 i mniejszą niż 62000: ______","60249 (lub 60429)",[],"Aby liczba była większa niż 60000 i mniejsza niż 62000, cyfra dziesiątek tysięcy musi wynosić 6, a cyfra tysięcy 0. Aby była to 5-cyfrowa liczba nieparzysta, na końcu musi stać jedyna cyfra nieparzysta, czyli 9. Pozostałe cyfry 2 i 4 trafiają na miejsca setek i dziesiątek, dając 60249 lub 60429. | Uwaga do oceniania: Przyznaj punkty za 60249 albo 60429.","fill","Warunek zakresu połączony z warunkiem nieparzystości",null],[3,"Połączone trójkąty równoboczne ułożono z zapałek: Rysunek 1 zużywa 3 zapałki, Rysunek 2 zużywa 5 zapałek, Rysunek 3 zużywa 7 zapałek, a Rysunek 4 zużywa 9 zapałek. Zgodnie z tym wzorem Rysunek 8 potrzebuje łącznie ______ zapałek.","17",[],"Każdy kolejny trójkąt wymaga tylko 2 dodatkowych zapałek (ma 1 wspólny bok). Rysunek n potrzebuje 2 × n + 1 zapałek, więc Rysunek 8 potrzebuje 2 × 8 + 1 = 17 zapałek. | Uwaga do oceniania: Odpowiedź 3 × 8 = 24 daje 0 punktów.","fill","Wnioskowanie o ciągu liczbowym ze wspólnymi bokami",{"kind":"matchstick_triangles","figures":[1,2,3,4],"sticksPerFig":[3,5,7,9]}],[1,"Uzupełnij luki odpowiednimi liczbami: 42059 = 40000 + ______ + 50 + ______","2000, 9",[],"Liczba 42059 składa się z 4 dziesiątek tysięcy, 2 tysięcy, 5 dziesiątek i 9 jedności, więc brakujące liczby to 2000 i 9. | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Rozwinięty zapis pozycyjny liczby 5-cyfrowej",null],[2,"Użyj kart z cyframi „0, 2, 4, 7, 9” po jednym razie każdej, aby utworzyć największą 5-cyfrową liczbę nieparzystą: ______","94207",[],"Aby liczba była jak największa, umieść największą cyfrę 9 w rzędzie dziesiątek tysięcy. Ponieważ cyfra jedności musi być nieparzysta, zachowaj mniejszą cyfrę nieparzystą 7 na miejsce jedności, a cyfry 4, 2, 0 ułóż malejąco w rzędach tysięcy, setek i dziesiątek, otrzymując 94207. | Uwaga do oceniania: Wpisanie 74209 lub zignorowanie nieparzystości (97420) daje 0 punktów.","fill","Tworzenie największej 5-cyfrowej liczby nieparzystej z pięciu kart",null]],"MATH-P3-02-EST4D":[[1,"3867 + 2594 = ?","6461",[],"Dodawaj kolumna po kolumnie od rzędu jedności z przenoszeniem: 3867 + 2594 = 6461. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Dodawanie liczb 4-cyfrowych z kolejnymi przeniesieniami",null],[1,"5003 - 1768 = ?","3235",[],"Odejmij z kolejnym pożyczaniem przez zera: 5003 - 1768 = 3235. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź; uczniowie często zapominają zmniejszyć setki i dziesiątki po pożyczeniu.","fill","Odejmowanie przez kolejne zera w środku liczby",null],[1,"1425 - 678 - 349 = ?","398",[],"Obliczaj od lewej do prawej: 1425 - 678 = 747; 747 - 349 = 398. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Wielokrotne odejmowanie z pożyczaniem",null]],"MATH-P3-03-MUL1":[[1,"408 × 7 = ?","2856",[],"Jedności: 8 × 7 = 56 (przenieś 5); dziesiątki: 0 × 7 + 5 = 5; setki: 4 × 7 = 28, co daje 2856. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Mnożenie liczby 3-cyfrowej z zerem w środku przez liczbę 1-cyfrową",null],[1,"7000 × 6 = ?","42000",[],"7 × 6 = 42, a następnie dopisz 3 zera, otrzymując 42000. | Uwaga do oceniania: Brak lub nadmiar zer daje 0 punktów.","fill","Mnożenie wielokrotności 1000 przez liczbę 1-cyfrową",null]],"MATH-P3-04-DIV1":[[1,"856 ÷ 8 = ?","107",[],"Setki: 8 ÷ 8 = 1; dziesiątki: 5 nie dzieli się przez 8, więc wpisz 0; 56 ÷ 8 = 7. Iloraz wynosi 107. | Uwaga do oceniania: Częsty błąd 17 (pominięcie 0 w rzędzie dziesiątek) daje 0 punktów.","fill","Pomijanie zera w środku ilorazu",null],[1,"619 ÷ 6 = ? (Podaj iloraz i resztę)","103 … 1",[],"600 ÷ 6 = 100; 19 ÷ 6 = 3 reszta 1, więc 619 ÷ 6 = 103 … 1. | Uwaga do oceniania: Zarówno iloraz, jak i reszta muszą być poprawne; pominięcie 0 w ilorazie (13 … 1) daje 0 punktów.","fill","Zapis dzielenia z resztą",null],[2,"Które z poniższych dzieleń nie daje reszty (ma „resztę 0”)?","512 ÷ 8",["314 ÷ 5","429 ÷ 4","265 ÷ 3"],"512 ÷ 8 = 64 (dzielenie bez reszty); 314 ÷ 5 daje resztę 4; 429 ÷ 4 daje resztę 1; 265 ÷ 3 daje resztę 1. | Uwaga do oceniania: Przyznaj punkty za 512 ÷ 8.","mc","Sprawdzanie podzielności i zerowej reszty",null],[3,"W dzieleniu „★ ÷ 7 = 28 … ▲”, jeśli reszta ▲ jest największą możliwą liczbą całkowitą, to dzielna ★ = ______.","202",[],"Reszta musi być mniejsza od dzielnika 7, więc największa reszta to ▲ = 6. Dzielna wynosi ★ = 28 × 7 + 6 = 196 + 6 = 202. | Uwaga do oceniania: Użycie 7 jako reszty i otrzymanie 203 daje 0 punktów.","fill","Wyznaczanie największej dzielnej z warunku reszta < dzielnik",null],[2,"Na każdej stronie albumu na znaczki mieści się co najwyżej 8 znaczków. Antek chce włożyć do albumu wszystkie 139 znaczków. Co najmniej ile stron potrzebuje? (Zapisz działanie w poziomie, odpowiedź i zdanie podsumowujące)","18 stron",[],"139 ÷ 8 = 17 (stron) … 3 (znaczki)\nPozostałe 3 znaczki wymagają jeszcze 1 strony: 17 + 1 = 18 (stron)\nPotrzebuje co najmniej 18 stron. | Uwaga do oceniania: Działanie 139 ÷ 8 = 17 … 3 (1 pkt), dodanie 1 strony i zdanie końcowe dla 18 stron (2 pkt); podanie tylko 17 stron odbiera punkty za odpowiedź.","word","Logika reszty: zaokrąglanie w górę (co najmniej potrzebne)",null],[2,"Nauczyciel plastyki tnie wstążkę o długości 1 m na krótkie kawałki po 8 cm każdy. Można odciąć co najwyżej ______ kawałków, a zostanie ______ cm wstążki.","12, 4",[],"Najpierw zamień na tę samą jednostkę: 1 m = 100 cm; 100 ÷ 8 = 12 (kawałków) … 4 (cm). Pozostałe 4 cm nie wystarczą na kolejny kawałek. | Uwaga do oceniania: Wszystkie muszą być poprawne; częstym błędem jest brak zamiany 1 m na 100 cm.","fill","Logika reszty: zaokrąglanie w dół z zamianą jednostek (m na cm)",null],[3,"Nauczycielka plastyki ma 189 kredek. Po równym podzieleniu ich między 8 grup oddaje wszystkie pozostałe kredki Grupie 1. Ile łącznie kredek ma Grupa 1? ______","28",[],"189 ÷ 8 = 23 (kredek) … 5 (kredek). Grupa 1 dostaje 23 kredki oraz pozostałe 5 kredek: 23 + 5 = 28 kredek. | Uwaga do oceniania: Podanie samego ilorazu 23 lub samej reszty 5 daje 0 punktów.","fill","Logika reszty: przekazanie wszystkich pozostałych sztuk jednej grupie",null],[1,"Sadownik pakuje 144 gruszki do toreb po 6 gruszek w każdej, a następnie wkłada po 4 torby do jednego kartonu. Ile kartonów potrzebuje sadownik łącznie? (Zapisz działanie w poziomie, odpowiedź i zdanie podsumowujące)","6 kartonów",[],"Liczba potrzebnych kartonów: 144 ÷ 6 ÷ 4 = 24 ÷ 4 = 6 (kartonów)\nSadownik potrzebuje łącznie 6 kartonów. | Uwaga do oceniania: Akceptowane jest zarówno 144 ÷ 6 ÷ 4, jak i 144 ÷ (6 × 4); błędne działanie daje 0 punktów.","word","Dwuetapowe pakowanie z wielokrotnym dzieleniem",null],[2,"Stoisko z grami na festynie oferuje „Promocję dla grupy 4 osób za $76”. Janek i 3 kolegów z klasy grają razem. Średnio każda osoba musi zapłacić $______.","19",[],"Janek i 3 kolegów z klasy to łącznie 1 + 3 = 4 osoby, co odpowiada ofercie dla grupy 4 osób: 76 ÷ 4 = $19. | Uwaga do oceniania: Dzielenie przez 3 daje 0 punktów.","fill","Ukryta ilość: główny bohater plus 3 znajomych",null]],"MATH-P3-05-MIXEDOPS":[[1,"620 - 48 × 9 = ?","188",[],"Mnożenie wykonaj przed odejmowaniem: 48 × 9 = 432; 620 - 432 = 188. | Uwaga do oceniania: Obliczanie od lewej do prawej jako (620 - 48) × 9 daje 0 punktów.","fill","Kolejność działań: mnożenie przed odejmowaniem",null],[1,"850 - 7 × (134 - 58) = ?","318",[],"Najpierw oblicz działanie w nawiasie: 134 - 58 = 76; potem pomnóż: 7 × 76 = 532; na końcu odejmij: 850 - 532 = 318. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Najpierw nawiasy, potem mnożenie",null],[2,"2348 - 3000 + 852 = ?","200",[],"Przestaw wyrazy wraz z ich znakami działań, aby dodać przed odejmowaniem: (2348 + 852) - 3000 = 3200 - 3000 = 200. | Uwaga do oceniania: W klasie 3 nie uczy się liczb ujemnych; połącz oba składniki przed odjęciem 3000.","fill","Przestawianie wyrazów ze znakami, aby uniknąć ujemnych wyników pośrednich",null],[2,"36 × 7 + 64 × 7 = ?","700",[],"Wyłącz wspólny mnożnik 7 przed nawias: (36 + 64) × 7 = 100 × 7 = 700. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Zastosowanie rozdzielności mnożenia do uzyskania okrągłej liczby",null],[1,"Tablet kosztuje $4280. Karol zaoszczędził $1895, a jego młodsza siostra zaoszczędziła $1460. Jeśli połączą swoje oszczędności, aby kupić ten tablet, ile jeszcze pieniędzy potrzebują? (Należy użyć nawiasów, aby zapisać jedno wyrażenie)","$925",[],"Brakująca kwota: 4280 - (1895 + 1460) = 4280 - 3355 = 925 (dolarów)\nPotrzebują jeszcze $925. | Uwaga do oceniania: Zadanie wymaga użycia nawiasów; zapisanie kolejnego odejmowania bez nawiasów odbiera punkty za metodę.","word","Wymagane nawiasy; obliczanie brakującej kwoty po połączeniu oszczędności",null],[2,"Buty sportowe kosztowały pierwotnie $385 za parę, a teraz są w promocji po $298 za parę. Drużyna koszykówki kupuje 6 par butów sportowych. O ile taniej wychodzi łącznie? (Należy użyć nawiasów do zapisu wyrażenia)","$522",[],"Łączna oszczędność: (385 - 298) × 6 = 87 × 6 = 522 (dolary)\nŁącznie jest o $522 taniej. | Uwaga do oceniania: Wyrażenie (385 - 298) × 6 (1 pkt), obliczenie i odpowiedź (2 pkt); obliczenie łącznej ceny promocyjnej 298 × 6 daje 0 punktów.","word","Różnica cen razy ilość (o ile taniej); wymagane nawiasy",null],[1,"Kubek ceramiczny kosztuje $58. Czajnik elektryczny kosztuje o $45 mniej niż 4 kubki ceramiczne. Ile kosztuje czajnik elektryczny?","$187",[],"Cena czajnika elektrycznego: 58 × 4 - 45 = 232 - 45 = 187 (dolarów)\nCzajnik elektryczny kosztuje $187. | Uwaga do oceniania: Przyznaj punkty za poprawne wyrażenie i odpowiedź.","word","Mnożenie połączone z odejmowaniem (wielokrotność minus różnica)",null],[2,"W skrzynce pomarańczy są 54 pomarańcze, czyli o 38 więcej niż w skrzynce melonów miodowych. Sklep owocowy kupuje 7 skrzynek melonów miodowych. Ile melonów miodowych jest łącznie?","112",["266","378","644"],"Skrzynka pomarańczy ma o 38 więcej niż skrzynka melonów, więc w skrzynce melonów jest mniej: 54 - 38 = 16 melonów. W 7 skrzynkach jest 16 × 7 = 112 melonów. | Uwaga do oceniania: Przyznaj punkty za 112; dystraktor 644 = (54 + 38) × 7 sprawdza pułapkę „widzisz «więcej», od razu dodaj”.","mc","Odwrotne porównanie połączone z mnożeniem",null],[1,"Aula szkolna podzielona jest na 5 sektorów po 125 miejsc w każdym. Podczas Dnia Rodzica w auli pozostało 48 wolnych miejsc. Ilu rodziców jest w auli?","577 rodziców",[],"Liczba rodziców: 125 × 5 - 48 = 625 - 48 = 577 (rodziców)\nW auli jest 577 rodziców. | Uwaga do oceniania: Przyznaj punkty za poprawne wyrażenie, wynik i jednostkę.","word","Mnożenie, a potem odejmowanie w celu znalezienia zajętych miejsc",null],[2,"Model samochodu kosztuje $95, czyli jest o $25 tańszy od pluszowej zabawki. Sklep z upominkami sprzedaje średnio 5 pluszowych zabawek dziennie. Ile sklep zarobi ze sprzedaży pluszowych zabawek w ciągu jednego tygodnia? $______","4200",[],"Model samochodu jest o $25 tańszy od pluszowej zabawki, więc pluszowa zabawka kosztuje więcej: 95 + 25 = $120. W tygodniu jest 7 dni, więc łączny przychód wynosi 120 × 5 × 7 = $4200. | Uwaga do oceniania: Częste błędy to obliczanie 95 - 25 lub zapomnienie, że tydzień ma 7 dni.","fill","Odwrotne porównanie plus ukryta ilość (7 dni w tygodniu)",null],[3,"Jeśli ♥ - 18 + 35 = 82, to ile wynosi ♥?","65",["47","99","135"],"Działaj od końca: 82 - 35 = 47; 47 + 18 = 65. Sprawdzenie: 65 - 18 + 35 = 47 + 35 = 82. | Uwaga do oceniania: Przyznaj punkty za 65.","mc","Rozwiązywanie równania z symbolem metodą od końca",null],[3,"Napoje gazowane w sklepie kosztują $9 za puszkę, a obowiązuje promocja „Kup 3, 1 dostaniesz gratis”. Tata chce zdobyć 12 puszek napoju. Jaką najmniejszą kwotę musi zapłacić? $______","81",[],"Każdy zestaw „Kup 3, 1 gratis” daje 4 puszki. 12 ÷ 4 = 3 zestawy, a Tata płaci tylko za 3 puszki w zestawie, więc płaci za 3 × 3 = 9 puszek: 9 × 9 = $81. | Uwaga do oceniania: Odpowiedź 9 × 12 = 108 lub odjęcie tylko 1 puszki (99) daje 0 punktów.","fill","Logika grupowania w promocjach „Kup N, 1 gratis”",null],[1,"(145 + 55) × 6 = ?","1200",[],"Najpierw oblicz w nawiasie: 145 + 55 = 200; potem pomnóż przez 6: 200 × 6 = 1200. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Dodawanie w nawiasach i mnożenie przez liczbę 1-cyfrową",null],[1,"1800 - (1120 + 295) = ?","385",[],"Najpierw oblicz w nawiasie: 1120 + 295 = 1415; potem odejmij: 1800 - 1415 = 385. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Odejmowanie z pierwszeństwem nawiasów",null],[1,"Każdy karton herbatników zawiera 8 pudełek, a każde pudełko zawiera 15 herbatników. Supermarket kupuje 5 kartonów herbatników. Ile herbatników jest łącznie?","600 herbatników",[],"Łączna liczba herbatników: 15 × 8 × 5 = 15 × 40 = 600 (herbatników)\nŁącznie jest 600 herbatników. | Uwaga do oceniania: Przyznaj punkty za poprawne wyrażenie; zgrupowanie 8 × 5 = 40 ułatwia liczenie w pamięci.","word","Wielokrotne mnożenie do znalezienia całości",null],[2,"W supermarkecie 6 puszek mielonki kosztuje łącznie $138. Mama kupuje 4 puszki takiej samej mielonki. Ile musi zapłacić łącznie?","$92",[],"Kwota do zapłaty: 138 ÷ 6 × 4 = 23 × 4 = 92 (dolary)\nMusi zapłacić łącznie $92. | Uwaga do oceniania: Wyrażenie 138 ÷ 6 × 4 (1 pkt), obliczenie i zdanie końcowe (2 pkt).","word","Metoda jednostkowa: najpierw cena 1 sztuki, potem mnożenie",null]],"MATH-P3-12-MONEY3":[[2,"Zestaw podwieczorkowy w restauracji szybkiej obsługi kosztuje $42. Obowiązuje oferta specjalna: „Kup jeden zestaw, a drugi otrzymasz za pół ceny”. Sonia i jej kuzyn kupują razem 2 zestawy podwieczorkowe. Ile muszą zapłacić łącznie? $______","63",[],"Pierwszy zestaw kosztuje $42, a drugi za pół ceny kosztuje 42 ÷ 2 = $21. Łączny koszt = 42 + 21 = $63. | Uwaga do oceniania: Podanie samej połowy ceny ($21) lub 42 × 2 = $84 daje 0 punktów.","fill","Logika promocji „drugi produkt za pół ceny”",null],[1,"(a) 2 banknoty po $50 można wymienić na ______ monet po $5; (b) 1 banknot $1000 można wymienić na ______ banknotów po $20.","(a) 20; (b) 50",[],"(a) 50 × 2 = $100, a 100 ÷ 5 = 20 monet; (b) 1000 ÷ 20 = 50 banknotów. | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Rozmienianie banknotów o dużych nominałach",null]],"MATH-P3-06-FRAC1":[[1,"(a) 7/12 to ______ części po 1/12; (b) 9 części po 1/9 daje liczbę całkowitą ______.","(a) 7; (b) 1",[],"7/12 składa się z 7 części po 1/12; ułamek, którego licznik równa się mianownikowi, czyli 9/9, jest równy 1. | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Pojęcie ułamków o liczniku 1",null],[2,"Prostokąt po prawej stronie jest podzielony na 10 równych części, z których 3 części są zacieniowane. Jaki ułamek całej figury jest „niezacieniowany (biały)”? ______ (Podaj odpowiedź jako ułamek)","7/10",[],"Jest łącznie 10 równych części, a 3 części są zacieniowane. Pytanie dotyczy części białej (niezacieniowanej): 10 - 3 = 7 części, co stanowi 7/10 całej figury. | Uwaga do oceniania: Błędne przeczytanie polecenia i wpisanie części zacieniowanej 3/10 daje 0 punktów.","fill","Pytanie o część niezacieniowaną zamiast zacieniowanej",{"kind":"fraction_grid","rows":2,"cols":5,"shaded":3,"askPart":"unshaded"}],[1,"Na której z poniższych figur zacieniowana część stanowi 1/3 całej figury?","Figura B",["Figura A","Figura C","Figura D"],"Ułamek wymaga podziału całości na równe części. Tylko Figura B jest podzielona na 3 równe części, z których 1 część jest zacieniowana. | Uwaga do oceniania: Przyznaj punkty za Figurę B.","mc","Warunek równych części dla poprawnego ułamka",{"kind":"fraction_equal_parts_mc","options":[{"label":"A","equal":false,"parts":3,"shaded":1},{"label":"B","equal":true,"parts":3,"shaded":1},{"label":"C","equal":true,"parts":4,"shaded":1},{"label":"D","equal":false,"parts":3,"shaded":1}]}],[1,"W szufladzie jest 5 naklejek z gwiazdką i 8 naklejek z księżycem. Jaki ułamek wszystkich naklejek stanowią naklejki z gwiazdką? ______ (Podaj odpowiedź jako ułamek)","5/13",[],"W szufladzie jest łącznie 5 + 8 = 13 naklejek, więc naklejki z gwiazdką stanowią 5/13 wszystkich naklejek. | Uwaga do oceniania: Użycie 8 w mianowniku (5/8) daje 0 punktów.","fill","Część całego zbioru (należy zsumować, aby otrzymać mianownik)",null],[1,"Które z poniższych porównań ułamków jest poprawne?","3/5 > 3/11",["1/7 > 1/4","5/9 > 7/9","12/13 < 9/13"],"Dla ułamków o tym samym liczniku: im mniejszy mianownik, tym większy ułamek, więc 3/5 > 3/11 jest poprawne. Znaki nierówności w pozostałych trzech opcjach są odwrócone. | Uwaga do oceniania: Przyznaj punkty za 3/5 > 3/11.","mc","Ten sam licznik: większy mianownik oznacza mniejszy ułamek",null],[1,"Uporządkuj podane ułamki rosnąco (wszystkie muszą być poprawnie): 4/7, 4/11, 4/5","4/11 < 4/7 < 4/5",[],"Liczniki są jednakowe (4). Im większy mianownik, tym mniejszy ułamek, więc 4/11 < 4/7 < 4/5. | Uwaga do oceniania: Całość musi być poprawna.","fill","Porządkowanie ułamków o tym samym liczniku; wszystko albo nic",null],[2,"Wpisz w nawias odpowiednią liczbę całkowitą tak, aby nierówność „5 / ( ___ ) > 5 / 9” była prawdziwa (musi to być ułamek właściwy): ______","6, 7 lub 8 (dowolna z nich)",[],"Przy tym samym liczniku 5, aby ułamek był większy niż 5/9, mianownik musi być mniejszy niż 9. Aby pozostał to ułamek właściwy, mianownik musi być większy niż 5, więc poprawne są liczby 6, 7 lub 8. | Uwaga do oceniania: Przyznaj punkty za 6, 7 lub 8; liczby >= 9 dają 0 punktów.","fill","Znajdowanie poprawnego mianownika dla ułamków o tym samym liczniku",null],[1,"Dwa paski papieru równej długości poniżej reprezentują tę samą całość. Zapisz ułamek równoważny na podstawie zacieniowanych części: 4/6 = ( ___ ) / 3.","2",[],"Zacieniowane długości obu pasków są jednakowe: górny pasek pokazuje 4/6, a dolny 2/3, więc 4/6 = 2/3. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Rozpoznawanie ułamków równoważnych na diagramach paskowych",{"kind":"equivalent_fraction_bars","bar1":{"parts":6,"shaded":4},"bar2":{"parts":3,"shaded":2}}],[2,"Kwiaciarnia ma 24 tulipany, z czego 5/8 jest czerwonych. Ile jest czerwonych tulipanów? ______","15",[],"Podziel 24 tulipany na 8 równych grup: 24 ÷ 8 = 3 tulipany w grupie. Czerwone tulipany to 5 grup: 3 × 5 = 15 tulipanów. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Obliczanie ułamka zbioru obiektów",null],[3,"Pudełko czekoladek zawiera 20 sztuk. Ciemne czekoladki stanowią 2/5 całego pudełka, a białe czekoladki stanowią 3/4 „reszty”. Ile jest białych czekoladek? ______","9",[],"Ciemne czekoladki: 20 ÷ 5 × 2 = 8 sztuk. Pozostałe czekoladki: 20 - 8 = 12 sztuk. Białe czekoladki to 3/4 reszty: 12 ÷ 4 × 3 = 9 sztuk. | Uwaga do oceniania: Obliczenie 3/4 z 20 (15 sztuk) przez przeoczenie słowa „reszty” daje 0 punktów.","fill","Dwuetapowa pułapka „ułamek z reszty”",null],[3,"Marek zjadł 1/2 swojej pizzy, a Zosia również zjadła 1/2 swojej pizzy. Czy ilości pizzy, które zjedli, muszą być takie same?","Niekoniecznie; zależy to od tego, czy obie początkowe pizze były tej samej wielkości",["Tak, muszą być takie same, ponieważ 1/2 = 1/2","Marek zjadł więcej","Zosia zjadła więcej"],"Ułamek oznacza część całości. Jeśli obie początkowe pizze (całości) mają różne wielkości, to 1/2 każdej z nich będzie miała inną rzeczywistą wielkość. | Uwaga do oceniania: Kluczowe pytanie pojęciowe o ułamkach różnych całości.","mc","Tego samego ułamka różnych całości nie można bezpośrednio porównywać co do wielkości",null]],"MATH-P3-07-FRAC2":[[1,"3/11 + 2/11 + 4/11 = ?","9/11",[],"Dodając ułamki o tym samym mianowniku, pozostaw mianownik 11 bez zmian i dodaj liczniki: 3 + 2 + 4 = 9, co daje 9/11. | Uwaga do oceniania: Dodanie mianowników i otrzymanie 9/33 daje 0 punktów.","fill","Dodawanie ułamków o tym samym mianowniku (nigdy nie dodawaj mianowników)",null],[2,"Starszy brat kupił pizzę, aby podzielić się z młodszą siostrą. „Każde z nich zjadło” 2/7 pizzy. Jaka część pizzy została?","3/7 pizzy",[],"„Każde zjadło 2/7” oznacza dwukrotne odjęcie 2/7.\nPozostała pizza: 1 - 2/7 - 2/7 = 7/7 - 2/7 - 2/7 = 3/7 (pizzy)\nZostało 3/7 pizzy. | Uwaga do oceniania: Odjęcie 2/7 tylko raz (przeoczenie „każde zjadło”) daje 0 punktów.","word","Odejmowanie ułamków o tym samym mianowniku od 1 całości; ukryte „każde zjadło” (dwie porcje)",null],[1,"13/15 - 6/15 = ?","7/15",[],"Pozostaw wspólny mianownik 15 bez zmian i odejmij liczniki: 13 - 6 = 7, co daje 7/15. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Odejmowanie ułamków o tym samym mianowniku",null],[1,"Hubert spędził 5/12 godziny na joggingu, a następnie 7/12 godziny na skakaniu na skakance. Ile godzin spędził łącznie na ćwiczeniach?","1 godzina",[],"Łączny czas: 5/12 + 7/12 = 12/12 = 1 (godzina)\nSpędził łącznie 1 godzinę na ćwiczeniach. | Uwaga do oceniania: 12/12 należy skrócić do 1 godziny, aby uzyskać pełną liczbę punktów.","word","Suma ułamków dająca 1 całą godzinę",null]],"MATH-P3-08-MMKM":[[2,"Zamiana jednostek: (a) 6 km 35 m = ______ m; (b) 4 kg 8 g = ______ g; (c) 70 mm = ______ cm.","(a) 6035; (b) 4008; (c) 7",[],"1 km = 1000 m, więc 6000 + 35 = 6035 m; 1 kg = 1000 g, więc 4000 + 8 = 4008 g; 1 cm = 10 mm, więc 70 ÷ 10 = 7 cm. | Uwaga do oceniania: 1 punkt za każdą lukę; wpisanie 635 w (a) lub 408 / 48 w (b) daje 0 punktów.","fill","Pułapka wewnętrznych zer przy zamianie jednostek o podstawie 1000",null],[1,"Uzupełnij luki odpowiednimi jednostkami miary (mm / cm / m / km / g / kg):\n(a) Grubość monety $10 wynosi około 3 ______;\n(b) Całkowita długość mostu Hongkong–Zhuhai–Makau wynosi około 55 ______;\n(c) Masa ucznia klasy 3 szkoły podstawowej wynosi około 28 ______.","(a) mm; (b) km; (c) kg",[],"Grubość monety jest bardzo mała i mierzy się ją w milimetrach (mm); długość mostu morskiego mierzy się w kilometrach (km); masę ucznia mierzy się w kilogramach (kg). | Uwaga do oceniania: 1 punkt za każdą lukę; należy użyć standardowych jednostek metrycznych.","fill","Wyczucie codziennych jednostek miary",null],[2,"Która z poniższych długości jest największa?","3 km 450 m",["3 km 45 m","3405 m","345 m"],"Zamień wszystkie długości na metry, aby porównać: 3 km 45 m = 3045 m; 3405 m = 3405 m; 3 km 450 m = 3450 m; 345 m = 345 m. Zatem 3 km 450 m jest największa. | Uwaga do oceniania: Przyznaj punkty za 3 km 450 m.","mc","Porównywanie długości podanych w jednostkach złożonych",null],[2,"Przyjrzyj się rysunkowi linijki (każda duża działka to 1 cm; każda mała działka to 1 mm):\n(a) Zakreślacz ma długość ______ mm; (b) Spinacz jest o ______ mm krótszy od zakreślacza.","(a) 72; (b) 45",[],"Długość zakreślacza = 82 - 10 = 72 mm; długość spinacza = 82 - 55 = 27 mm; różnica = 72 - 27 = 45 mm. | Uwaga do oceniania: 1 punkt za każdą lukę; brak odjęcia punktu początkowego lub podanie wyniku w cm daje 0 punktów.","fill","Niezerowy punkt początkowy na linijce; zamiana odczytu w cm na mm",{"kind":"ruler_measure_mm","rulerMaxCm":10,"items":[{"name":"Zakreślacz","startMm":10,"endMm":82},{"name":"Spinacz","startMm":55,"endMm":82}]}],[1,"Który przyrząd pomiarowy jest najbardziej odpowiedni do dokładnego zmierzenia grubości gumki do ścierania?","Linijka centymetrowa",["Kółko pomiarowe","Miarka krawiecka","Przymiar metrowy"],"Gumka do ścierania ma grubość zaledwie od kilku do kilkunastu milimetrów. Linijka centymetrowa ma drobną podziałkę milimetrową i jest najbardziej odpowiednia. | Uwaga do oceniania: Przyznaj punkty za Linijkę centymetrową.","mc","Dobór właściwego przyrządu do mierzenia małej grubości",null],[1,"Spójrz na mapę odległości tras (w km): Z Osiedla na Basen prowadzą dwie trasy — przez Przystanek autobusowy (4 km + 5 km) albo przez Park (6 km + 4 km). Tata jedzie samochodem z Osiedla na Basen. Najkrótsza trasa ma ______ km.","9",[],"Przez Przystanek autobusowy: 4 + 5 = 9 km; przez Park: 6 + 4 = 10 km; najkrótsza trasa ma 9 km. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Porównywanie długości różnych tras w celu znalezienia najkrótszej drogi",{"kind":"route_distance_map","nodes":["Osiedle","Przystanek autobusowy","Park","Basen"],"edges":[["Osiedle","Przystanek autobusowy",4],["Przystanek autobusowy","Basen",5],["Osiedle","Park",6],["Park","Basen",4]]}],[1,"(a) 8 m 60 cm = ______ cm; (b) 35 km = ______ m.","(a) 860; (b) 35000",[],"1 m = 100 cm, więc 800 + 60 = 860 cm; 1 km = 1000 m, więc 35 × 1000 = 35000 m. | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Zamiana jednostek złożonych (m i cm) oraz km na pojedyncze jednostki",null]],"MATH-P3-11-WEIGHT2":[[1,"5084 g = ______ kg ______ g (obie luki muszą być poprawnie)","5, 84",[],"5084 g = 5000 g + 84 g = 5 kg 84 g. | Uwaga do oceniania: Obie wartości muszą być poprawne.","fill","Zamiana pojedynczej jednostki masy na jednostkę złożoną",null],[1,"Papaja waży 1680 g. Jest o 1450 g lżejsza od arbuza. Ile gramów waży arbuz?","3130 g",[],"Papaja jest lżejsza od arbuza, więc arbuz jest cięższy.\nMasa arbuza: 1680 + 1450 = 3130 (g)\nArbuz waży 3130 g. | Uwaga do oceniania: Odejmowanie po zobaczeniu słowa „lżejsza” daje 0 punktów.","word","Odwrotne porównanie masy (lżejsza niż)",null],[3,"Przyjrzyj się rysunkowi zrównoważonej wagi szalkowej. Każda gruszka waży ______ g.","120",[],"Łączna masa odważników = 200 + 100 + 50 + 10 = 360 g; każda gruszka waży 360 ÷ 3 = 120 g. | Uwaga do oceniania: Podanie łącznej masy 360 g bez podzielenia przez 3 daje 0 punktów.","fill","Sumowanie odważników na szalce, a następnie dzielenie w celu znalezienia masy jednej sztuki",{"kind":"balance_scale","left":[{"item":"Gruszka","count":3}],"rightWeightsG":[200,100,50,10]}],[1,"Zgodnie z rysunkiem zrównoważonej wagi szalkowej, masa 1 ▲ równa się masie ______ ■.","4",[],"2 ▲ = 8 ■, więc 1 ▲ = 8 ÷ 2 = 4 ■. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Podstawianie równoważnych mas z symbolami na wadze szalkowej",{"kind":"balance_symbols","left":{"symbol":"▲","count":2},"right":{"symbol":"■","count":8}}],[2,"Puszka z ciastkami księżycowymi (razem z puszką) waży na wadze 1 kg 250 g. Wiedząc, że pusta puszka waży 380 g, masa netto samych ciastek w środku wynosi ______ g.","870",[],"1 kg 250 g = 1250 g; masa netto ciastek = 1250 - 380 = 870 g. | Uwaga do oceniania: Przed odjęciem należy zamienić jednostkę złożoną na gramy.","fill","Masa brutto minus masa pustego pojemnika",null]],"MATH-P3-10-CAPACITY":[[2,"(a) 8 L 5 mL = ______ mL; (b) 3 L 40 mL = ______ mL; (c) 2007 mL = ______ L ______ mL.","(a) 8005; (b) 3040; (c) 2, 7",[],"1 L = 1000 mL. (a) 8000 + 5 = 8005; (b) 3000 + 40 = 3040; (c) 2007 = 2000 + 7 = 2 L 7 mL. | Uwaga do oceniania: Każda część musi być w pełni poprawna; wpisanie 805 lub 85 w (a) daje 0 punktów.","fill","Podwójne zera w środku przy zamianie L na mL",null],[1,"Uzupełnij luki odpowiednimi jednostkami pojemności (L / mL):\n(a) Kartonik herbaty cytrynowej zawiera około 250 ______;\n(b) Pojemność domowego garnka na zupę wynosi około 4 ______;\n(c) Pojemność czajnika elektrycznego wynosi około 2000 ______.","(a) mL; (b) L; (c) mL",[],"Napój w kartoniku mierzy się w mL; garnek na zupę mieści około 4 L; 2000 mL to 2 L, co odpowiada czajnikowi elektrycznemu (2000 L byłoby zdecydowanie za dużo). | Uwaga do oceniania: 1 punkt za każdą lukę; w (c) celowo użyto 2000, aby sprawdzić dopasowanie wielkości liczby do jednostki.","fill","Standardowe jednostki pojemności (L / mL) z wyczuciem wielkości liczb",null],[1,"Które z poniższych naczyń codziennego użytku ma pojemność większą niż 1 L?","Wiadro łazienkowe",["Filiżanka do kawy","Puszka napoju gazowanego","Miseczka na ryż"],"Filiżanka do kawy, puszka napoju gazowanego (około 330 mL) i miseczka na ryż mieszczą mniej niż 1 L; wiadro łazienkowe mieści około 8–10 L, czyli więcej niż 1 L. | Uwaga do oceniania: Przyznaj punkty za Wiadro łazienkowe.","mc","Codzienne wyczucie porównania z pojemnością 1 L",null],[1,"Przyjrzyj się rysunkowi menzurki o pojemności 500 mL (każda duża działka to 100 mL, podzielona na 2 małe działki po 50 mL każda). W menzurce znajduje się ______ mL wody.","350",[],"300 mL plus 1 mała działka (50 mL) = 350 mL. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Odczytywanie drobnych podziałek na menzurce",{"kind":"measuring_cup","maxMl":500,"stepMl":50,"waterMl":350}],[2,"Dzbanek i termos są napełnione wodą po brzegi, a cała woda zostaje przelana do menzurek. Różnica pojemności między dzbankiem a termosem wynosi ______ mL.","750",[],"Pojemność dzbanka = 1400 mL; pojemność termosu = 650 mL; różnica = 1400 - 650 = 750 mL. | Uwaga do oceniania: Zwróć uwagę na różne skale maksymalne i podziałki obu menzurek.","fill","Odejmowanie odczytów z dwóch menzurek o różnych skalach",{"kind":"measuring_cup_compare","cupA":{"name":"Dzbanek","maxMl":2000,"waterMl":1400},"cupB":{"name":"Termos","maxMl":1000,"waterMl":650}}],[1,"Duże wiadro jest napełnione wodą po brzegi, a cała woda zostaje przelana do dwóch menzurek o pojemności 2 L. Pierwsza menzurka jest całkowicie pełna, a poziom wody w drugiej sięga kreski 800 mL. Pojemność dużego wiadra wynosi ______ mL.","2800",[],"2 L = 2000 mL; 2000 + 800 = 2800 mL. | Uwaga do oceniania: Odpowiedź „2 L 800 mL” zamiast przeliczenia na jedną jednostkę „mL” zgodnie z poleceniem powoduje utratę punktów.","fill","Łączna pojemność w więcej niż jednej menzurce",{"kind":"measuring_cup_multi","cups":[{"maxMl":2000,"waterMl":2000},{"maxMl":2000,"waterMl":800}]}],[1,"1 L soku owocowego pozwala całkowicie napełnić 4 jednakowe szklanki. Pojemność każdej szklanki wynosi ______ mL.","250",[],"1 L = 1000 mL; 1000 ÷ 4 = 250 mL. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Równy podział pojemności 1 L",null],[3,"Kubek P o pojemności „mniejszej niż 1 L” zostaje napełniony wodą i cała woda zostaje przelana do pustego dzbanka Q. Dzbanek Q nadal nie jest pełny. Który z poniższych wniosków „musi być prawdziwy”?","Pojemność kubka P jest mniejsza niż pojemność dzbanka Q",["Pojemność dzbanka Q jest większa niż 1 L","Pojemność dzbanka Q jest mniejsza niż 1 L","Kubek P i dzbanek Q mają taką samą pojemność"],"Skoro cała woda z P nie potrafi napełnić Q, pojemność Q musi być większa niż P (czyli P jest mniejszy). Jednak Q może mieć 800 mL (mniej niż 1 L) albo 1500 mL (więcej niż 1 L), więc żadne porównanie z 1 L nie jest pewne. | Uwaga do oceniania: Klasyczna pułapka rozumowania logicznego.","mc","Wnioskowanie logiczne, gdy naczynie nie jest wypełnione do pełna",null],[1,"Butelka soku pomarańczowego zawiera 2 L. Eryk wypił z niej 450 mL. Ile mililitrów soku pomarańczowego zostało w butelce?","1550 mL",[],"2 L = 2000 mL.\nPozostały sok pomarańczowy: 2000 - 450 = 1550 (mL)\nW butelce zostało 1550 mL soku pomarańczowego. | Uwaga do oceniania: Brak zamiany 2 L na 2000 mL i obliczenie 450 - 2 daje 0 punktów.","word","Ujednolicenie L i mL przed odejmowaniem",null]],"MATH-P3-09-TIME24":[[1,"Gdy wskazówka sekundowa na tarczy zegara przesunie się o 60 małych działek (1 pełny obrót), ile czasu upłynie?","1 minuta",["1 sekunda","1 godzina","60 minut"],"1 mała działka dla wskazówki sekundowej to 1 sekunda, więc 60 małych działek to 60 sekund = 1 minuta. | Uwaga do oceniania: Przyznaj punkty za 1 minuta.","mc","Pełny obrót wskazówki sekundowej równy 1 minucie",null],[1,"Cyprian zaczął wiązać sznurówki, gdy stoper wskazywał `00:14`, a skończył, gdy wskazywał `00:41`. Wiązanie sznurówek zajęło mu ______ sekund.","27",[],"41 - 14 = 27 sekund. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Czas w sekundach na stoperze",null],[1,"Który z poniższych zapisów godziny oznacza ten sam czas co `21:08` w systemie 24-godzinnym?","9:08 wieczorem",["9:08 rano","1:08 po południu","11:08 w nocy"],"21 - 12 = 9, czyli jest to godzina wieczorna, zatem 9:08 wieczorem. | Uwaga do oceniania: Przyznaj punkty za 9:08 wieczorem.","mc","Zamiana czasu 24-godzinnego na czas 12-godzinny",null],[2,"Zapisz podane godziny w „systemie 24-godzinnym” (wszystkie muszą być poprawnie):\n(a) 4:05 po południu = ______;\n(b) 12:25 w nocy (po północy) = ______;\n(c) 12:30 po południu = ______.","(a) 16:05; (b) 00:25; (c) 12:30",[],"Dodaj 12 do 4 po południu, aby otrzymać 16:05; 12:25 w nocy po północy zapisujemy w systemie 24-godzinnym jako 00:25; 12:30 po południu pozostaje 12:30 bez dodawania 12. | Uwaga do oceniania: Całość musi być poprawna; wpisanie 12:25 w (b) albo 24:30 / 00:30 w (c) daje 0 punktów.","fill","Zamiana godzin po północy 00:xx i po południu 12:xx; wszystko albo nic",null],[1,"Biblioteka osiedlowa jest czynna od `09:30` do `20:30`. Ile godzin dziennie biblioteka jest otwarta? ______ godzin","11",[],"20:30 minus 09:30 = 11 godzin. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Łączny czas otwarcia przechodzący przez południe",null],[1,"Godziny odjazdu promu z Central na wyspę Lamma to: `07:15, 07:45, 08:15, 08:45`. Prom odpływa co ______ minut. Następny prom odpłynie o godzinie ______ (podaj odpowiedź w systemie 24-godzinnym).","30, 09:15",[],"Kolejne promy odpływają w odstępach co 30 minut; 08:45 plus 30 minut to 09:15. | Uwaga do oceniania: 1 punkt za każdą lukę; czas 24-godzinny musi być zapisany 4 cyframi (09:15).","fill","Rozkład rejsów promu o stałym odstępie",null],[2,"Rozkład jazdy autobusu lotniskowego to: `19:46, 20:20, 21:18, 22:05, 23:02`.\n(a) Odstęp między autobusami o `21:18` i `22:05` wynosi ______ minut;\n(b) Tata przychodzi na przystanek o 9:25 wieczorem. Musi czekać na następny autobus co najmniej ______ minut.","(a) 47; (b) 40",[],"(a) Od 21:18 do 22:00 są 42 minuty, plus 5 minut daje 47 minut; (b) 9:25 wieczorem to 21:25, więc Tata spóźnił się na autobus o 21:18 i musi poczekać na autobus o 22:05: 35 + 5 = 40 minut. | Uwaga do oceniania: 1 punkt za każdą lukę; w (b) zamień na system 24-godzinny i zauważ, że autobus o 21:18 już odjechał.","fill","Odstęp w rozkładzie jazdy przekraczający pełną godzinę i obliczanie czasu oczekiwania",null],[2,"Film trwa 1 godzinę i 50 minut i kończy się o `15:20`. O której godzinie rozpoczął się film w systemie 12-godzinnym (podaj przed południem lub po południu)? ______ (Całość musi być poprawna)","1:30 po południu",[],"15:20 minus 1 godzina 50 minut = 13:30, czyli 1:30 po południu w systemie 12-godzinnym. | Uwaga do oceniania: Całość musi być poprawna; pominięcie pory dnia lub brak zamiany na system 12-godzinny daje 0 punktów.","fill","Obliczanie godziny rozpoczęcia od końca w systemie 12-godzinnym",null],[3,"Autobus nocny wyjeżdża z miasta o `23:35`, a podróż trwa 50 minut. O której godzinie autobus dociera na przystanek końcowy? ______ (Podaj odpowiedź w systemie 24-godzinnym)","00:25",[],"23:35 plus 25 minut daje północ 00:00, a plus pozostałe 25 minut daje 00:25. | Uwaga do oceniania: Zapisanie 24:25 daje 0 punktów według reguł zapisu 24-godzinnego (00:00–23:59).","fill","Obliczanie czasu 24-godzinnego z przekroczeniem północy",null],[1,"(a) Rok 2026 jest rokiem zwykłym. Luty tego roku ma ______ dni; (b) Pierwszym dniem każdego tygodnia jest ______.","(a) 28; (b) niedziela",[],"Luty ma 28 dni w roku zwykłym; w programie nauczania w Hongkongu pierwszym dniem tygodnia jest niedziela. | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Rok zwykły a rok przestępny oraz pierwszy dzień tygodnia",null]],"MATH-P3-13-PARALLEL":[[1,"Spośród wielkich liter `E  H  K  M  V  Z` które litery zawierają „linie równoległe”? ______ (Wszystkie muszą być poprawnie)","E, H, M, Z",[],"Litera E ma trzy równoległe linie poziome; H ma dwie równoległe linie pionowe; M ma dwa równoległe boki zewnętrzne; Z ma równoległą linię górną i dolną; K i V nie mają linii równoległych. | Uwaga do oceniania: Wszystkie litery muszą być podane poprawnie.","fill","Rozpoznawanie linii równoległych w literach; wszystko albo nic",null]],"MATH-P3-15-TRIS":[[1,"Kawałek włóczki o długości 24 cm przecięto na trzy równe części. Połączenie tych trzech kawałków końcami tworzy jaki rodzaj trójkąta?","Trójkąt równoboczny",["Trójkąt prostokątny","Trójkąt różnoboczny","Trójkąt prostokątny równoramienny"],"Przecięcie na 3 równe części daje trzy boki po 8 cm każdy. Trójkąt o trzech równych bokach to trójkąt równoboczny. | Uwaga do oceniania: Przyznaj punkty za Trójkąt równoboczny.","mc","Przecięcie sznurka na trzy równe części, aby utworzyć trójkąt",null],[1,"Przyjrzyj się czterem trójkątom.\n(a) Trójkąt prostokątny równoramienny: ______; (b) Trójkąt różnoboczny: ______; (c) Trójkąt równoboczny: ______.","(a) B; (b) C; (c) A",[],"B ma dwa równe boki i jeden kąt prosty; C ma trzy boki różnej długości; A ma trzy równe boki. | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Klasyfikacja trójkątów, w tym trójkąta prostokątnego równoramiennego",{"kind":"triangle_classify","shapes":[{"label":"A","type":"equilateral"},{"label":"B","type":"isosceles_right"},{"label":"C","type":"scalene"},{"label":"D","type":"isosceles"}]}],[2,"Który z poniższych zestawów słomek „nie może” utworzyć trójkąta?","3 cm, 4 cm, 8 cm",["5 cm, 5 cm, 5 cm","4 cm, 6 cm, 7 cm","6 cm, 6 cm, 9 cm"],"Suma dwóch krótszych boków trójkąta musi być większa niż najdłuższy bok. Dla 3 cm, 4 cm, 8 cm mamy 3 + 4 = 7 < 8, więc nie mogą utworzyć trójkąta. | Uwaga do oceniania: Przyznaj punkty za 3 cm, 4 cm, 8 cm.","mc","Nierówność trójkąta: suma dowolnych dwóch boków > trzeciego boku",null],[3,"Przecięcie kwadratu wzdłuż jednej z jego przekątnych daje dwa trójkąty jakiego rodzaju?","Trójkąty prostokątne równoramienne",["Trójkąty równoboczne","Trójkąty prostokątne różnoboczne","Trójkąty rozwartokątne"],"Kwadrat ma cztery równe boki i cztery kąty proste. Przecięcie wzdłuż przekątnej daje dwa trójkąty, z których każdy ma dwa równe boki tworzące kąt prosty, czyli są to trójkąty prostokątne równoramienne. | Uwaga do oceniania: Przyznaj punkty za Trójkąty prostokątne równoramienne; przecięcie prostokąta wzdłuż przekątnej daje trójkąty prostokątne różnoboczne.","mc","Podział czworokąta wzdłuż przekątnej na dwa przystające trójkąty",null]],"MATH-P3-14-QUADS2":[[1,"Figura po prawej stronie to równoległobok ABCD o bokach AB = 7 cm i BC = 5 cm (rysunek nie w skali). Bez użycia linijki długość boku AD wynosi ______ cm, a długość boku CD wynosi ______ cm.","5, 7",[],"Przeciwległe boki równoległoboku mają równą długość, więc AD = BC = 5 cm i CD = AB = 7 cm. | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Przeciwległe boki równoległoboku są równe",{"kind":"parallelogram_sides","vertices":["A","B","C","D"],"ab":7,"bc":5}],[2,"Przyjrzyj się poniższym czworokątom (wszystkie muszą być poprawnie):\n(a) Wszystkie równoległoboki: ______;\n(b) Równoległoboki bez kątów prostych: ______;\n(c) Czworokąt z tylko jedną parą równoległych boków przeciwległych (trapez): ______.","(a) A, B, C, E; (b) C, E; (c) D",[],"W inkluzywnej klasyfikacji (HK EDB) kwadraty, prostokąty i romby mają po dwie pary równoległych boków przeciwległych, więc wszystkie są równoległobokami. Wśród nich C i E nie mają kątów prostych; trapez D ma tylko jedną parę równoległych boków przeciwległych. | Uwaga do oceniania: Każda część musi być w pełni poprawna; pominięcie kwadratu A, prostokąta B lub rombu E w (a) daje 0 punktów.","fill","Klasyfikacja inkluzywna: kwadraty, prostokąty i romby są równoległobokami",{"kind":"quadrilateral_classify","shapes":[{"label":"A","type":"square"},{"label":"B","type":"rectangle"},{"label":"C","type":"parallelogram"},{"label":"D","type":"trapezium"},{"label":"E","type":"rhombus"}]}],[1,"Trapez równoramienny ma górną podstawę o długości 4 cm, jedno ramię o długości 5 cm oraz dolną podstawę 3 razy dłuższą od górnej podstawy. Jego drugie ramię ma długość ______ cm, a dolna podstawa ma długość ______ cm.","5, 12",[],"Oba ramiona trapezu równoramiennego są równe, więc drugie ramię ma 5 cm; dolna podstawa = 4 × 3 = 12 cm. | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Równe ramiona trapezu równoramiennego i wielokrotność dla dolnej podstawy",{"kind":"isosceles_trapezium","topCm":4,"legCm":5,"bottomRatio":3}],[1,"Nauczyciel daje Kalinie dwie listewki o długości 8 cm i dwie listewki o długości 5 cm. Którego czworokąta Kalina „nie może” ułożyć, łącząc te cztery listewki końcami?","Romb",["Prostokąt","Równoległobok","Deltoid"],"Wszystkie cztery boki rombu muszą mieć równą długość, natomiast te listewki mają dwie różne długości (8 cm i 5 cm), więc nie można ułożyć rombu. | Uwaga do oceniania: Przyznaj punkty za Romb.","mc","Układanie czworokątów z 4 listewek geometrycznych",null],[2,"Na planszy z kołkami (geoplanie) 5×5 połączono trzy wierzchołki A(1,3), B(3,3) oraz C(2,1), tworząc dwa boki AB i AC. Aby dorysować dwie proste linie i uzupełnić równoległobok ABDC, w którym punkcie siatki należy umieścić czwarty wierzchołek D? (Przesuń poziomo o taką samą liczbę jednostek)","(4, 1) (2 jednostki w prawo od C)",[],"Bok AB biegnie o 2 jednostki w prawo od (1,3) do (3,3). Przeciwległy bok CD musi być równoległy i równy AB, więc przesunięcie o 2 jednostki w prawo od C(2,1) daje D(4,1). | Uwaga do oceniania: Przyznaj punkty za zaznaczenie D(4,1) i połączenie odcinkami od linijki na geoplanie/karcie pracy.","fill","Uzupełnianie wierzchołka równoległoboku na geoplanie / siatce",{"kind":"pinboard_complete","grid":5,"shape":"parallelogram","givenPoints":[[1,3],[3,3],[2,1]],"missingPoint":[4,1]}],[1,"Bryła (figura przestrzenna) ma łącznie 7 ścian. Która z poniższych nazw „może być” jej nazwą?","Graniastosłup pięciokątny",["Ostrosłup czworokątny","Ostrosłup pięciokątny","Graniastosłup sześciokątny"],"Graniastosłup pięciokątny ma 5 + 2 = 7 ścian (ostrosłup sześciokątny również ma 6 + 1 = 7 ścian). Ostrosłup czworokątny ma 5 ścian, ostrosłup pięciokątny ma 6 ścian, a graniastosłup sześciokątny ma 8 ścian. | Uwaga do oceniania: Przyznaj punkty za Graniastosłup pięciokątny.","mc","Rozpoznawanie graniastosłupa lub ostrosłupa na podstawie łącznej liczby ścian",null],[1,"Bryła (figura przestrzenna) ma łącznie 8 ścian: (a) jeśli jest ostrosłupem, to jest to ostrosłup ______; (b) jeśli jest graniastosłupem, to jest to graniastosłup ______.","(a) siedmiokątny; (b) sześciokątny",[],"Liczba boków podstawy ostrosłupa = ściany - 1 = 7 (ostrosłup siedmiokątny); liczba boków podstawy graniastosłupa = ściany - 2 = 6 (graniastosłup sześciokątny). | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Rozróżnianie reguł liczby ścian dla graniastosłupów i ostrosłupów",null],[1,"Która z poniższych brył nie ma „żadnej powierzchni zakrzywionej”?","Graniastosłup trójkątny",["Walec","Stożek","Kula"],"Walec, stożek i kula mają powierzchnie zakrzywione; graniastosłup trójkątny składa się z 2 trójkątów i 3 prostokątów, a wszystkie z nich są płaskimi ścianami. | Uwaga do oceniania: Przyznaj punkty za Graniastosłup trójkątny.","mc","Rozróżnianie powierzchni zakrzywionych od płaskich ścian w bryłach",null],[1,"Podstawą ostrosłupa siedmiokątnego jest ______, a ma on ______ trójkątnych ścian bocznych.","siedmiokąt, 7",[],"Ostrosłup n-kątny ma w podstawie wielokąt o n bokach oraz n trójkątnych ścian bocznych, więc ostrosłup siedmiokątny ma w podstawie siedmiokąt i 7 trójkątnych ścian bocznych. | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Rozpoznawanie kształtu podstawy i ścian bocznych ostrosłupa",null],[1,"Kwadrat ma ______ pary równoległych boków przeciwległych, ______ równe boki oraz ______ kąty proste.","2, 4, 4",[],"Kwadrat ma 2 pary równoległych boków przeciwległych, 4 równe boki i 4 kąty proste. | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Własności kwadratów i prostokątów",null],[2,"„Walcowatą” puszkę napoju postawiono pionowo na białej kartce papieru i obrysowano jej podstawę. Jaka figura płaska powstanie?","Koło",["Kwadrat","Prostokąt","Owal"],"Obie podstawy walca są jednakowymi kołami, więc obrysowanie dolnej krawędzi daje koło. | Uwaga do oceniania: Przyznaj punkty za Koło.","mc","Określanie figury płaskiej powstałej z obrysu podstawy bryły",null]],"MATH-P3-16-GRIDMAP":[[2,"Wiktoria była początkowo zwrócona na Wschód. Po skręceniu w lewo o dwa kąty proste, który kierunek znajduje się „za nią”?","Wschód",["Południe","Zachód","Północ"],"Będąc zwróconą na Wschód i skręcając w lewo o 1 kąt prosty, patrzy na Północ; skręcając w lewo o 2 kąty proste (180°), patrzy na Zachód. Pytanie dotyczy kierunku za nią: gdy patrzy na Zachód, za nią jest Wschód! | Uwaga do oceniania: Przyznaj punkty za Wschód; wielu uczniów przeoczy słowa „za nią” i błędnie wybierze Zachód.","mc","Podwójna pułapka: skręt w lewo o dwa kąty proste, a następnie pytanie o kierunek za sobą",null],[2,"Przyjrzyj się mapie okolicy (Uwaga: strzałka Północy wskazuje w „lewo”!): \n[Górny rząd: Przystań, Fontanna, Przystanek busa | Środkowy rząd: Sklepik, Park, Toaleta | Dolny rząd: Postój taxi, Szkoła, Poczta]\n(a) Fontanna znajduje się na ______ od Parku;\n(b) Sklepik znajduje się na ______ od Parku;\n(c) Toaleta znajduje się na ______ od Parku.","(a) Wschód; (b) Północ; (c) Południe",[],"Ponieważ strzałka Północy wskazuje w lewo (Lewo = Północ, Prawo = Południe, Góra = Wschód, Dół = Zachód): Fontanna jest nad Parkiem (Wschód); Sklepik jest na lewo od Parku (Północ); Toaleta jest na prawo od Parku (Południe). | Uwaga do oceniania: 1 punkt za każdą lukę; założenie, że „góra to Północ”, czyni każdą odpowiedź błędną!","fill","Zmiana orientacji kierunków świata, gdy Północ wskazuje w lewo",{"kind":"grid_map_4dir","northArrow":"left","grid":[["Przystań","Fontanna","Przystanek busa"],["Sklepik","Park","Toaleta"],["Postój taxi","Szkoła","Poczta"]]}],[1,"Helena stoi zwrócona na Południe, a jej młodsza kuzynka stoi po jej lewej stronie. Kuzynka znajduje się na ______ od Heleny.","Wschód",[],"Gdy patrzysz na Południe, Wschód jest po lewej stronie, Zachód po prawej, a Północ z tyłu. | Uwaga do oceniania: Przyznaj punkty za poprawną odpowiedź.","fill","Określanie kierunków świata po lewej/prawej stronie, gdy patrzymy na Południe",null]],"MATH-P3-17-BARCHART":[[1,"Przyjrzyj się poziomemu wykresowi słupkowemu „Ulubione programy Dnia Otwartego uczniów klasy 3” (każda podziałka oznacza 2 uczniów): Śpiew 12, Teatr 24, Iluzja 18, Taniec 16.\n(a) Liczba uczniów lubiących Teatr jest ______ razy większa od liczby uczniów lubiących Śpiew;\n(b) Iluzję lubi o ______ uczniów więcej niż Taniec;\n(c) Łącznie głosowało ______ uczniów klasy 3.","(a) 2; (b) 2; (c) 70",[],"(a) 24 ÷ 12 = 2 razy; (b) 18 - 16 = 2 uczniów; (c) 12 + 24 + 18 + 16 = 70 uczniów. | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Poziomy wykres słupkowy z podziałką 1 kratka = 2 uczniów i porównanie wielokrotności",{"kind":"bar_chart","orientation":"horizontal","title":"Ulubione programy Dnia Otwartego uczniów klasy 3","unitPerGrid":2,"items":[{"label":"Śpiew","value":12},{"label":"Teatr","value":24},{"label":"Iluzja","value":18},{"label":"Taniec","value":16}]}],[2,"Na podstawie wykresu słupkowego „Ulubione kierunki podróży uczniów klasy 3C” (1 głos na ucznia: Japonia 10, Korea Południowa 5, Tajwan 6, Singapur 5):\n(a) Które dwa kierunki mają taką samą liczbę głosów? (Oba muszą być poprawnie) ______ i ______;\n(b) Wiedząc, że klasa 3C liczy łącznie 30 uczniów, tego dnia nie głosowało ______ uczniów.","(a) Korea Południowa, Singapur; (b) 4",[],"(a) Korea Południowa i Singapur mają po 5 głosów; (b) Łączna liczba głosów = 10 + 5 + 6 + 5 = 26 uczniów, więc 30 - 26 = 4 uczniów nie głosowało. | Uwaga do oceniania: (a) Oba muszą być poprawne; (b) zsumuj wszystkie 4 słupki, a potem odejmij od 30.","fill","Wyznaczanie nieobecnych przez odjęcie głosów od liczebności klasy; równe wartości (wszystko albo nic)",{"kind":"bar_chart","orientation":"vertical","title":"Ulubione kierunki podróży uczniów klasy 3C","unitPerGrid":1,"items":[{"label":"Japonia","value":10},{"label":"Korea Południowa","value":5},{"label":"Tajwan","value":6},{"label":"Singapur","value":5}]}],[1,"Przyjrzyj się wykresowi słupkowemu „Napoje sprzedane wczoraj w sklepiku szkolnym” (każda podziałka oznacza 5 opakowań): Świeże mleko 25, Mleko sojowe 35, Sok pomarańczowy 15, Woda 40.\n(a) Łączna sprzedaż napojów ______ oraz ______ równa się sprzedaży Wody (oba muszą być poprawnie);\n(b) Różnica między najlepiej i najsłabiej sprzedającym się napojem wynosi ______ opakowań.","(a) Świeże mleko, Sok pomarańczowy; (b) 25",[],"(a) Świeże mleko (25) + Sok pomarańczowy (15) = 40 opakowań, tyle samo co Woda (40 opakowań); (b) 40 - 15 = 25 opakowań. | Uwaga do oceniania: (a) Oba muszą być poprawne.","fill","Wykres słupkowy z podziałką 1 kratka = 5 sztuk i suma dwóch słupków równa trzeciemu",{"kind":"bar_chart","orientation":"vertical","title":"Napoje sprzedane wczoraj w sklepiku szkolnym","unitPerGrid":5,"items":[{"label":"Świeże mleko","value":25},{"label":"Mleko sojowe","value":35},{"label":"Sok pomarańczowy","value":15},{"label":"Woda","value":40}]}],[2,"Zasady szkoły stanowią, że kółko zainteresowań otworzy dodatkową grupę tylko wtedy, gdy zapisze się „więcej niż 15 uczniów”. Zgodnie z wykresem słupkowym (każda podziałka oznacza 2 uczniów): Chór 14, Olimpiada matematyczna 18, Pływanie 15 (7 i pół podziałki), Taniec 22. Które zajęcia otworzą dodatkową grupę? (Wszystkie muszą być poprawnie)","Olimpiada matematyczna, Taniec",[],"„Więcej niż 15 uczniów” nie obejmuje Pływania, które ma dokładnie 15 uczniów. Dlatego warunek spełniają tylko Olimpiada matematyczna (18) i Taniec (22). | Uwaga do oceniania: Wszystkie muszą być poprawnie; uwzględnienie Pływania (15 uczniów) daje 0 punktów.","fill","„Więcej niż 15” wyklucza 15; odczytywanie połówek podziałki (1 podziałka = 2)",{"kind":"bar_chart","orientation":"vertical","title":"Zapisy na zajęcia pozalekcyjne","unitPerGrid":2,"items":[{"label":"Chór","value":14},{"label":"Olimpiada matematyczna","value":18},{"label":"Pływanie","value":15},{"label":"Taniec","value":22}]}],[1,"Ankieta dotycząca sposobu dojazdu uczniów klasy 3B do szkoły: Autobus szkolny 9, Metro (MTR) 7, Autobus 6, Pieszo 5.\n(a) Jeśli 1 ikonka oznacza 1 ucznia, dla Autobusu szkolnego należy narysować ______ ikonek;\n(b) Łącznie ______ uczniów korzysta z transportu publicznego (Metro (MTR) i Autobus);\n(c) Odpowiedni tytuł tego piktogramu to: „______”.","(a) 9; (b) 13; (c) Sposoby dojazdu uczniów klasy 3B do szkoły (dowolny równoważny tytuł)",[],"(a) 9 uczniów dla Autobusu szkolnego oznacza 9 ikonek; (b) 7 + 6 = 13 uczniów; (c) Tytuł musi określać badaną grupę (uczniowie klasy 3B) oraz temat ankiety (sposoby dojazdu do szkoły). | Uwaga do oceniania: Dokładne ocenianie dla (a) i (b); odejmij punkty w (c), jeśli brakuje grupy docelowej lub tematu.","fill","Tworzenie piktogramu 1 do 1 i formułowanie właściwego tytułu wykresu",{"kind":"pictogram_1to1","title":"Sposoby dojazdu uczniów klasy 3B do szkoły","unitPerIcon":1,"items":[{"label":"Autobus szkolny","count":9},{"label":"Metro (MTR)","count":7},{"label":"Autobus","count":6},{"label":"Pieszo","count":5}]}],[1,"Przyjrzyj się wykresowi słupkowemu „Książki wypożyczone z biblioteki w ciągu jednego tygodnia” (każda podziałka oznacza 10 książek): Książki fabularne 60, Książki popularnonaukowe 40, Komiksy 80, Słowniki i encyklopedie 20.\n(a) Najczęściej wypożyczanym rodzajem są ______, w liczbie ______ książek;\n(b) Liczba wypożyczonych Komiksów jest ______ razy większa od liczby Słowników i encyklopedii.","(a) Komiksy, 80; (b) 4",[],"(a) Komiksy mają najwyższy słupek równy 80 książek; (b) 80 ÷ 20 = 4 razy. | Uwaga do oceniania: 1 punkt za każdą lukę.","fill","Wykres słupkowy z podziałką 1 kratka = 10 książek i porównanie wielokrotności",{"kind":"bar_chart","orientation":"vertical","title":"Książki wypożyczone z biblioteki w ciągu jednego tygodnia","unitPerGrid":10,"items":[{"label":"Książki fabularne","value":60},{"label":"Książki popularnonaukowe","value":40},{"label":"Komiksy","value":80},{"label":"Słowniki i encyklopedie","value":20}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P3"][tid] = B["P3"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P3"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "pl") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
