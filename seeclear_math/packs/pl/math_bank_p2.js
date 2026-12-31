(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['pl']=r.LM_MATH_BANKS_BY_LANG['pl']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 2 Math Bank (17 Topics x 20 Templates = 340 Parameterized HK Exam Templates) */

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
        '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="9" font-weight="800" fill="#475569">g (maks. 1kg)</text>' +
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
        '<line x1="248" y1="50" x2="248" y2="22" stroke="#DC2626" stroke-width="2.2"/><polygon points="248,16 243,26 253,26" fill="#DC2626"/><text x="248" y="13" text-anchor="middle" font-size="10.5" font-weight="900" fill="#DC2626">Północ</text>' +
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
        '<text x="144" y="119" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">Każdy ● oznacza 1 ' + (legendTxt || 'os.') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 01. MATH-P2-01-NUM3D：三位數的認識（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-01-NUM3D'] = [
    function () { // T01 看三柱算柱寫三位數（附 SVG）
      var d = [H.ri(1, 7), H.ri(0, 6), H.ri(1, 7)];
      var num = d[0] * 100 + d[1] * 10 + d[2];
      return H.mkQ(1, 'Spójrz na koraliki na liczydle na rysunku i zapisz liczbę trzycyfrową, którą przedstawia:',
        String(num), [String(d[2] * 100 + d[1] * 10 + d[0]), String(num + 10), String(num - 1)],
        'Setki ' + d[0] + ' koralików, dziesiątki: ' + d[1] + ' koralików, jedności: ' + d[2] + ' koralików, co daje razem ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['sto', 'D', 'J']) });
    },
    function () { // T02 讀出中間有 0 的三位數
      var pack = H.pick([
        ['305', 'trzysta pięć', 'trzysta zero pięć', 'trzysta pięćdziesiąt', 'trzydzieści pięć'],
        ['608', 'sześćset osiem', 'sześćset zero osiem', 'sześćset osiemdziesiąt', 'sześćdziesiąt osiem'],
        ['409', 'czterysta dziewięć', 'czterysta zero dziewięć', 'czterysta dziewięćdziesiąt', 'czterdzieści dziewięć'],
        ['702', 'siedemset dwa', 'siedemset zero dwa', 'siedemset dwadzieścia', 'siedemdziesiąt dwa']
      ]);
      return H.mkQ(1, 'Zapisz liczbę trzycyfrową „ ' + pack[0] + '”:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Cyfra dziesiątek to 0, więc czytamy tylko setki i jedności: „ ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['pięćset siedem', '507', '570', '57', '5007'],
        ['osiemset czterdzieści', '840', '804', '84', '480'],
        ['dziewięćset dwanaście', '912', '921', '902', '9102']
      ]);
      return H.mkQ(1, 'Zapisz słownie liczbę „ ' + pack[0] + '” za pomocą cyfr arabskich:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Zapisz kolejno setki, dziesiątki i jedności, w puste miejsce wpisz 0, co daje ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T04 指出百位數字
      var a = H.ri(2, 9), b = (a % 9) + 1, c = ((a + 2) % 9) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Spośród czterech liczb: „ ' + num + '” jaką wartość ma cyfra „ ' + a + '” znajduje się w jakim rzędzie?',
        'rząd setek', ['rząd dziesiątek', 'rząd jedności', 'rząd tysięcy'],
        'Trzecia cyfra od prawej to rząd setek, ' + a + ' oznacza ' + (a * 100) + '。', { mode: 'fill' });
    },
    function () { // T05 指出指定數字所代表的數值
      var a = H.ri(2, 8), b = (a % 8) + 1, c = ((a + 3) % 8) + 1;
      var num = a * 100 + b * 10 + c;
      return H.mkQ(1, 'Spośród czterech liczb: „ ' + num + '” jaką wartość ma cyfra „ ' + b + '” ma jaką wartość?',
        String(b * 10), [String(b), String(b * 100), String(a * 100)],
        b + ' jest na miejscu dziesiątek i oznacza ' + b + ' dziesiątek, czyli ' + (b * 10) + '。', { mode: 'fill' });
    },
    function () { // T06 展開式合成三位數
      var h = H.ri(2, 9), t = H.ri(1, 8), u = H.ri(1, 9), ans = h * 100 + t * 10 + u;
      return H.mkQ(1, 'ma dokładnie tyle prostych boków: ' + h + ' setek, ' + t + ' dziesiątek i ' + u + ' jedności. Jaka to liczba?',
        String(ans), [String(t * 100 + h * 10 + u), String(h * 100 + u * 10 + t), String(h + t + u)],
        (h * 100) + ' + ' + (t * 10) + ' + ' + u + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三位數比較大小
      var h = H.ri(3, 8), a = h * 100 + 49, b = h * 100 + 51;
      return H.mkQ(1, 'Porównaj „ ' + a + '” i „ ' + b + '” – która liczba jest większa?',
        String(b), [String(a), 'Są równe', 'Nie można porównać'],
        'Cyfra setek jest taka sama: ' + h + ', porównujemy dziesiątki: 5 > 4, więc ' + b + ' jest większa.', { mode: 'mc' });
    },
    function () { // T08 每 50 一數（順數規律）
      var start = H.pick([200, 350, 450, 600]);
      return H.mkQ(1, 'Uzupełnij ciąg liczbowy według reguły: ' + start + ', ' + (start + 50) + ', ' + (start + 100) + ', □. Jaką liczbę należy wpisać w □?',
        String(start + 150), [String(start + 110), String(start + 200), String(start + 120)],
        'Za każdym razem dodajemy 50: ' + (start + 100) + ' + 50 = ' + (start + 150) + '。', { mode: 'fill' });
    },
    function () { // T09 每 100 一數（倒數規律）
      var start = H.pick([840, 760, 920, 680]);
      return H.mkQ(1, 'Odliczaj wstecz według reguły: ' + start + ', ' + (start - 100) + ', ' + (start - 200) + ', □. Jaką liczbę należy wpisać w □?',
        String(start - 300), [String(start - 210), String(start - 400), String(start - 250)],
        'Za każdym razem odejmujemy 100, cyfra setek maleje o 1, otrzymujemy ' + (start - 300) + '。', { mode: 'fill' });
    },
    function () { // T10 10 個一百等於 1000
      return H.mkQ(1, 'Ile to razem 10 setek („100”)?',
        '1 000', ['100', '110', '10 000'],
        '10 setek daje dokładnie jeden tysiąc (1 000).', { mode: 'fill' });
    },
    function () { // T11 辨認三位單數與雙數
      var even = H.ri(120, 480) * 2;
      return H.mkQ(1, 'Która z poniższych liczb trzycyfrowych jest liczbą parzystą?',
        String(even), [String(even + 1), String(even + 3), String(even - 1)],
        'Sprawdź cyfrę jedności: liczby zakończone na 0, 2, 4, 6 lub 8 są parzyste, pasuje tylko ' + even + ' .', { mode: 'mc' });
    },
    function () { // T12 最大三位數與最小三位數
      return H.mkQ(1, 'Ile wynoszą odpowiednio największa i najmniejsza liczba trzycyfrowa?',
        '999 i 100', ['999 i 101', '998 i 100', '1000 i 100'],
        'Najmniejsza liczba trzycyfrowa to 100, a największa to 999.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 數字卡含 0 組最小三位數（0 不能放百位！）
      return H.mkQ(2, 'Używając każdej z kart z cyframi „0, 4, 7” dokładnie raz, ułóż najmniejszą liczbę trzycyfrową. Jaki jest wynik? (Uwaga: 0 nie może stać w rzędzie setek!)',
        '407', ['047', '470', '704'],
        'Cyfra setek nie może wynosić 0, więc wstawiamy najmniejszą niezerową cyfrę 4, w dziesiątkach od razu 0 — otrzymujemy 407!',
        { mode: 'fill', trap: 'W najmniejszej liczbie trzycyfrowej cyfra setek nie może być równa 0' });
    },
    function () { // T14 [陷阱] 數字卡組最大三位單數／雙數
      return H.mkQ(2, 'Używając każdej z kart z cyframi „2, 5, 8” dokładnie raz, ułóż największą trzycyfrową liczbę nieparzystą. Jaki jest wynik?',
        '825', ['852', '582', '285'],
        'Liczba nieparzysta musi mieć na końcu nieparzystą cyfrę 5, a pozostałe 8 i 2 ustawiamy malejąco od lewej, co daje 825 (852 jest liczbą parzystą!).',
        { mode: 'fill', trap: 'Dla największej liczby nieparzystej cyfra jedności musi być nieparzysta' });
    },
    function () { // T15 [陷阱] 跨百位倒數／順數（如 402 倒數 4 個數 ＝ 398！）
      var h = H.ri(3, 8), start = h * 100 + 2, ans = start - 4;
      return H.mkQ(2, 'Zaczynając od „ ' + start + '”, odliczaj wstecz po 1 cztery razy. Do jakiej liczby dojdziesz?',
        String(ans), [String(h * 100 - 2 + 10), String(start + 4), String((h - 1) * 100 + 89)],
        start + ' → ' + (start - 1) + ' → ' + (h * 100) + ' → ' + (h * 100 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Odliczanie wstecz przez pełną setkę łatwo powoduje błąd w dziesiątkach' });
    },
    function () { // T16 [陷阱] 算柱放 4 粒珠能表示的最大／最小三位數
      return H.mkQ(2, 'Na liczydle z trzema słupkami (setki, dziesiątki, jedności) umieść wszystkie 4 koraliki. Jaką najmniejszą liczbę trzycyfrową można w ten sposób przedstawić?',
        '103', ['400', '130', '004'],
        'Liczba trzycyfrowa musi mieć co najmniej 1 koralik w rzędzie setek, a pozostałe 3 dajemy na jedności, żeby była najmniejsza: 103!',
        { mode: 'fill', trap: 'Dla najmniejszej liczby trzycyfrowej na liczydle trzeba zostawić 1 koralik w setkach' });
    },
    function () { // T17 [陷阱] 三位數由大至小排序（全對才給分）
      return H.mkQ(2, 'Uporządkuj liczby „508, 580, 805, 850” od największej do najmniejszej (punkt tylko za pełną poprawność):',
        '850 ＞ 805 ＞ 580 ＞ 508',
        ['850 ＞ 580 ＞ 805 ＞ 508', '805 ＞ 850 ＞ 580 ＞ 508', '508 ＜ 580 ＜ 805 ＜ 850'],
        'Zwróć uwagę, że zadanie wymaga kolejności od największej do najmniejszej: 850 > 805 > 580 > 508.',
        { mode: 'mc', trap: 'Kolejność malejąca (od największej do najmniejszej) — nie pomyl z rosnącą' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「10」（如 430 有 43 個 10！）
      var tens = H.ri(24, 68), num = tens * 10;
      return H.mkQ(2, 'Policz przy elemencie „ ' + num + '” zawiera łącznie ile dziesiątek („10”)? (Pamiętaj, aby zamienić też setki na dziesiątki!)',
        tens + ' szt.', [(tens % 10) + ' szt.', Math.floor(tens / 10) + ' szt.', num + ' szt.'],
        'W każdej setce (100) jest 10 dziesiątek, więc ' + num + ' ma łącznie ' + tens + ' dziesiątek (nie patrz tylko na cyfrę dziesiątek ' + (tens % 10) + '!)。',
        { mode: 'fill', trap: 'Patrzenie tylko na cyfrę dziesiątek bez uwzględnienia dziesiątek z setek' });
    },
    function () { // T19 [高階] 50 個一包買滿 320 個最少買幾包（每 50 一數）
      return H.mkQ(3, '(Zadanie tekstowe) Papier kolorowy pakowany jest po 50 arkuszy. Nauczycielka potrzebuje 320 arkuszy dla uczniów. Ile co najmniej paczek musi kupić i ile arkuszy zostanie?',
        'Co najmniej 7 paczek, zostanie 30 arkuszy', ['Co najmniej 6 paczek, zostanie 20 arkuszy', 'Co najmniej 7 paczek, zostanie 20 arkuszy', 'Co najmniej 8 paczek, zostanie 80 arkuszy'],
        '6 paczek to tylko 300 arkuszy (za mało); 7 paczek to 350 arkuszy (wystarczy), zostaje 350 - 320 = 30 arkuszy!',
        { mode: 'mc', trap: 'Gdy pełne paczki nie wystarczają, trzeba kupić o 1 paczkę więcej' });
    },
    function () { // T20 [高階] 數字謎題推理三位數
      return H.mkQ(3, '(Zadanie logiczne) Odgadnij liczbę trzycyfrową: ① jest parzysta; ② cyfra setek to największa liczba jednocyfrowa; ③ cyfra dziesiątek jest o 2 większa od cyfry jedności; ④ suma wszystkich cyfr wynosi 15. Jaka to liczba?',
        '942', ['924', '951', '960'],
        'Cyfra setek to 9, więc dziesiątki + jedności = 15 - 9 = 6. Skoro dziesiątki są o 2 większe od jedności, to mamy 4 dziesiątki i 2 jedności (parzysta). Odpowiedź: 942!',
        { mode: 'mc', trap: 'Wnioskowanie o cyfrach na podstawie kilku warunków' });
    }
  ];

  // =========================================================================
  // 02. MATH-P2-02-ADDSUB3D：三位數加減法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-02-ADDSUB3D'] = [
    function () { // T01 三位數加法（單次進位）
      var a = H.ri(125, 458), b = H.ri(134, 389), ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        'Ustaw cyfry w słupku od jedności, dodawaj i przenoś dalej: ' + a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三位數加法（兩次連續進位）
      var a = H.ri(268, 489), b = H.ri(256, 378), ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 100), String(ans - 10), String(ans + 10)],
        'Gdy jedności osiągną 10, przenosimy 1 do dziesiątek; gdy dziesiątki osiągną 10, przenosimy 1 do setek — otrzymujemy ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數減法（單次退位）
      var b = H.ri(124, 348), a = b + H.ri(135, 396), ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 10), String(ans - 10), String(ans + 100)],
        'Ustaw cyfry w słupku i odejmuj z pożyczaniem: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 三位數減兩位數（數位對齊！）
      var a = H.ri(215, 585), b = H.ri(38, 89), ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' = (Pamiętaj o wyrównaniu jedności pod jednościami!)',
        String(ans), [String(ans + 10), String(ans - 10), String(a - b * 10 > 0 ? a - b * 10 : ans + 100)],
        'Jedności pod jednościami, dziesiątki pod dziesiątkami: ' + a + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 整百加減口算
      var a = H.ri(3, 6) * 100, b = H.ri(2, 3) * 100;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(a + b), [String(a - b), String((a + b) / 10), String(a + b + 100)],
        (a / 100) + ' setek dodać ' + (b / 100) + ' setek = ' + ((a + b) / 100) + ' setek = ' + (a + b) + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數加三位數進位
      var a = H.ri(46, 98), b = H.ri(245, 578), ans = a + b;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        String(ans), [String(ans - 10), String(ans + 100), String(a * 10 + b)],
        a + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 加減互逆驗算
      var a = H.ri(148, 365), b = H.ri(126, 284), sum = a + b;
      return H.mkQ(1, 'Wiadomo, że ' + a + ' + ' + b + ' = ' + sum + ', więc ' + sum + ' − ' + b + ' równa się ile?',
        String(a), [String(b), String(sum), String(a + 10)],
        'Dodawanie i odejmowanie są działaniami odwrotnymi: od sumy odejmujemy jeden składnik i otrzymujemy drugi składnik ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 購物合計（兩件玩具／書本）
      var p1 = H.ri(128, 285), p2 = H.ri(115, 248), tot = p1 + p2;
      return H.mkQ(1, 'Samochodzik kosztuje ' + p1 + ' zł, a zestaw klocków kosztuje ' + p2 + ' zł. Ile złotych trzeba zapłacić za obie zabawki?',
        tot + ' zł', [Math.abs(p1 - p2) + ' zł', (tot - 10) + ' zł', (tot + 100) + ' zł'],
        p1 + ' + ' + p2 + ' = ' + tot + ' zł.', { mode: 'fill' });
    },
    function () { // T09 求相差數量（比多少）
      var a = H.ri(345, 580), b = H.ri(168, 289), diff = a - b;
      return H.mkQ(1, 'Na górnej półce regału jest ' + a + ' książek z bajkami, a na dolnej ' + b + ' książek. O ile więcej książek jest na górnej półce niż na dolnej?',
        diff + ' szt.', [(a + b) + ' szt.', (diff + 10) + ' szt.', (diff - 10) + ' szt.'],
        a + ' − ' + b + ' = ' + diff + ' szt.', { mode: 'fill' });
    },
    function () { // T10 找未知加數（□ ＋ a ＝ b）
      var x = H.ri(125, 295), a = H.ri(140, 280), b = x + a;
      return H.mkQ(1, 'Uzupełnij: □ + ' + a + ' = ' + b + ', jaką liczbę należy wpisać w okienko □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        '□ = ' + b + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T11 滿百進位加法（如 365 ＋ 135 ＝ 500）
      var a = H.ri(145, 385), b = 500 - a;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        '500', ['400', '490', '510'],
        'Przeniesienia z jedności i dziesiątek dają razem dokładnie 500.', { mode: 'fill' });
    },
    function () { // T12 三位數減三位數得兩位數（百位相減為 0 不寫！）
      var b = H.ri(325, 465), a = b + H.ri(45, 88), ans = a - b;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' =',
        String(ans), [String(ans + 100), String(ans + 10), String(ans - 10)],
        'Po odjęciu setek zostaje 0, którego nie zapisujemy — wynik jest liczbą dwucyfrową: ' + ans + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 整百跨位連續退位減法（如 500 － 168！小二必考！）
      var h = H.ri(4, 9) * 100, b = H.ri(124, h - 135), ans = h - b;
      return H.mkQ(2, 'Oblicz: ' + h + ' − ' + b + ' = (Uwaga: w dziesiątkach jest 0, pożyczamy 1 z setek i zostaje 9!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        h + ' : w jednościach brakuje do odjęcia, po pożyczeniu 1 z setek w dziesiątkach zostaje 9, a w jednościach jest 10: ' + h + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Odejmowanie od pełnych setek — zapomnienie, że dziesiątki zmieniają się na 9' });
    },
    function () { // T14 [陷阱] 被減數十位是 0 的跨位退位（如 603 － 248！）
      var a = H.ri(5, 8) * 100 + H.ri(2, 6), b = H.ri(157, 389), ans = a - b;
      return H.mkQ(2, 'Oblicz: ' + a + ' − ' + b + ' = (Uwaga na pożyczanie przez 0 w dziesiątkach!)',
        String(ans), [String(ans + 10), String(ans + 100), String(ans - 10)],
        'W jednościach brakuje do odjęcia, pożyczamy 1 z dziesiątek (0 w dziesiątkach pożycza 1 z setek i zmienia się na 9): ' + a + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Pożyczanie przez zero w środku liczby' });
    },
    function () { // T15 [陷阱] 逆向比較（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.ri(310, 480), diff = H.ri(65, 135), b = a - diff;
      return H.mkQ(2, p[0] + ' ma oszczędności ' + a + ' zł, w porównaniu z ' + p[1] + ', „więcej” o ' + diff + ' zł. ' + p[1] + ' ma oszczędności (w zł)?',
        b + ' zł', [(a + diff) + ' zł', (b + 10) + ' zł', (b - 10) + ' zł'],
        p[0] + ' ma więcej, czyli ' + p[1] + ' ma mniej, więc odejmujemy: ' + a + ' − ' + diff + ' = ' + b + ' zł (nie dodawaj automatycznie, gdy widzisz słowo „więcej”!).',
        { mode: 'fill', trap: 'Odwrócone porównanie: „więcej” oznacza odejmowanie' });
    },
    function () { // T16 [陷阱] 逆向比較（「甲比乙少 X，知甲求乙」）
      var a = H.ri(185, 325), diff = H.ri(78, 145), b = a + diff;
      return H.mkQ(2, 'Chłopców jest ' + a + ' osób, mniej niż dziewczynek o ' + diff + ' osób. Ile jest dziewczynek?',
        b + ' os.', [(a - diff) + ' os.', (b - 10) + ' os.', (a + b) + ' os.'],
        'Chłopców jest mniej, więc dziewczynek jest więcej — dodajemy: ' + a + ' + ' + diff + ' = ' + b + ' osób (nie odejmuj automatycznie, gdy widzisz słowo „mniej”!).',
        { mode: 'fill', trap: 'Odwrócone porównanie: „mniej” oznacza dodawanie' });
    },
    function () { // T17 [陷阱] 找未知減數（a － □ ＝ b）
      var b = H.ri(135, 265), x = H.ri(128, 245), a = b + x;
      return H.mkQ(2, 'Uzupełnij: ' + a + ' − □ = ' + b + ', jaką liczbę należy wpisać w okienko □?',
        String(x), [String(a + b), String(x + 10), String(x - 10)],
        'Odjemnik = odjemna - różnica = ' + a + ' − ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Błędne użycie dodawania przy szukaniu nieznanego odjemnika' });
    },
    function () { // T18 [陷阱] 多餘資訊干擾（只問水果總數卻混入朱古力）
      var apples = H.ri(135, 225), oranges = H.ri(118, 195), chocs = H.ri(80, 140);
      var tot = apples + oranges;
      return H.mkQ(2, 'W sklepie jest ' + apples + ' jabłek, ' + oranges + ' pomarańczy i ' + chocs + ' pudełek czekoladek. Ile łącznie owoców jest w sklepie?',
        tot + ' szt.', [(tot + chocs) + ' szt.', (apples + chocs) + ' szt.', (oranges + chocs) + ' szt.'],
        'Czekoladki nie są owocami (zbędna informacja), łączna liczba owoców = ' + apples + ' + ' + oranges + ' = ' + tot + ' szt.!',
        { mode: 'fill', trap: 'Zbędna informacja jako zmyłka (czekoladki to nie owoce)' });
    },
    function () { // T19 [高階] 付 500 元買兩件物品找回（列式應用題）
      var p1 = H.ri(165, 215), p2 = H.ri(138, 185), tot = p1 + p2, change = 500 - tot;
      return H.mkQ(3, '(Zadanie z zapisem działania) Tata wziął 500 zł i kupił parę butów sportowych za ' + p1 + ' zł oraz plecak za ' + p2 + ' zł. Ile złotych reszty powinien otrzymać?',
        change + ' zł', [tot + ' zł', (500 - p1) + ' zł', (change + 10) + ' zł'],
        'Działanie: 500 - ' + p1 + ' − ' + p2 + ' = ' + (500 - p1) + ' − ' + p2 + ' = ' + change + ' zł.',
        { mode: 'word', trap: 'Dwuetapowe obliczanie reszty przez kolejne odejmowanie' });
    },
    function () { // T20 [高階] 兩數之和與其中一數變化（看錯十位求正確答案）
      var a = 246, b = 158, ans = a + b; // 404
      return H.mkQ(3, '(Zadanie logiczne) Janek podczas obliczania „ ' + a + ' + ' + b + '” pomylił się i w liczbie ' + b + ' odczytał cyfrę dziesiątek „5” jako „8”. O ile większy był jego błędny wynik od poprawnej odpowiedzi?',
        '30', ['3', '300', '80'],
        'W rzędzie dziesiątek odczytał o 8 - 5 = 3 dziesiątki za dużo, więc wynik jest większy o 30!',
        { mode: 'mc', trap: 'Błędnie odczytana cyfra dziesiątek zmienia wynik o dziesiątki, a nie o jedności' });
    }
  ];

  // =========================================================================
  // 03. MATH-P2-03-MIXEDAS：加減混合計算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-03-MIXEDAS'] = [
    function () { // T01 三個數連加
      var a = H.ri(115, 245), b = H.ri(108, 225), c = H.ri(105, 195), ans = a + b + c;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans - 100)],
        a + ' + ' + b + ' = ' + (a + b) + ', a po dodaniu ' + c + ' daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 三個數連減
      var a = H.ri(520, 780), b = H.ri(135, 225), c = H.ri(115, 195), ans = a - b - c;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Odejmuj kolejno od lewej do prawej: ' + a + ' − ' + b + ' = ' + (a - b) + ', a następnie odejmij ' + c + ' daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 先加後減
      var a = H.ri(235, 395), b = H.ri(125, 245), c = H.ri(140, 260), ans = a + b - c;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(a + b + c), String(ans - 10)],
        'Od lewej do prawej: ' + a + ' + ' + b + ' = ' + (a + b) + ', a następnie odejmij ' + c + ' daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 先減後加
      var a = H.ri(360, 580), b = H.ri(145, 265), c = H.ri(120, 240), ans = a - b + c;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - b - c > 0 ? a - b - c : ans - 50), String(ans + 10), String(a + b + c)],
        'Od lewej do prawej: ' + a + ' − ' + b + ' = ' + (a - b) + ', a po dodaniu ' + c + ' daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 巴士上落客加減混合
      var start = H.ri(32, 58), off = H.ri(12, 24), on = H.ri(15, 28), ans = start - off + on;
      return H.mkQ(1, 'W autobusie było ' + start + ' pasażerów, na przystanku wysiadło ' + off + ' osób, a następnie wsiadło ' + on + ' osób. Ilu pasażerów jest teraz w autobusie?',
        ans + ' dzieci', [(start - off - on > 0 ? start - off - on : start) + ' dzieci', (start + off + on) + ' dzieci', (ans + 2) + ' dzieci'],
        start + ' − ' + off + ' + ' + on + ' = ' + ans + ' uczniów.', { mode: 'fill' });
    },
    function () { // T06 兩位數湊整連加（先湊 100）
      var a = H.ri(26, 68), c = 100 - a, b = H.ri(35, 85), ans = 100 + b;
      return H.mkQ(1, 'Sprytne liczenie: ' + a + ' + ' + b + ' + ' + c + ' =',
        String(ans), [String(ans - 10), String(ans + 10), String(ans + 100)],
        'Najpierw dopełnij do dziesiątki: ' + a + ' + ' + c + ' = 100, a potem dodajemy ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 圖書借出再歸還
      var orig = H.ri(240, 420), out = H.ri(65, 125), ret = H.ri(45, 95), ans = orig - out + ret;
      return H.mkQ(1, 'W bibliotece było początkowo ' + orig + ' książek, rano wypożyczono ' + out + ' książek, a po południu uczniowie oddali ' + ret + ' książek. Ile książek jest teraz razem?',
        ans + ' szt.', [(orig - out - ret) + ' szt.', (orig + out + ret) + ' szt.', (ans + 10) + ' szt.'],
        orig + ' − ' + out + ' + ' + ret + ' = ' + ans + ' szt.', { mode: 'fill' });
    },
    function () { // T08 連減兩次購物餘額
      var tot = 300, p1 = H.ri(68, 128), p2 = H.ri(55, 115), ans = tot - p1 - p2;
      return H.mkQ(1, 'Mama wzięła 300 zł, na warzywa wydała ' + p1 + ' zł, a na owoce wydała ' + p2 + ' zł. Ile złotych jej zostało?',
        ans + ' zł', [(p1 + p2) + ' zł', (tot - p1 + p2) + ' zł', (ans + 10) + ' zł'],
        '300 − ' + p1 + ' − ' + p2 + ' = ' + ans + ' zł.', { mode: 'fill' });
    },
    function () { // T09 連加求三個班總人數
      var c1 = H.ri(26, 34), c2 = H.ri(26, 34), c3 = H.ri(26, 34), ans = c1 + c2 + c3;
      return H.mkQ(1, 'W klasie 2A jest ' + c1 + ' uczniów, w klasie 2B jest ' + c2 + ' uczniów, a w klasie 2C jest ' + c3 + ' uczniów. Ile razem uczniów jest w tych trzech klasach drugich?',
        ans + ' os.', [(c1 + c2) + ' os.', (ans + 10) + ' os.', (ans - 10) + ' os.'],
        c1 + ' + ' + c2 + ' + ' + c3 + ' = ' + ans + ' uczniów.', { mode: 'fill' });
    },
    function () { // T10 由左至右順序概念
      return H.mkQ(1, 'Jaka jest prawidłowa kolejność działań przy obliczaniu „120 - 40 + 30”?',
        'Od lewej do prawej: najpierw 120 - 40 = 80, potem 80 + 30 = 110',
        ['Najpierw 40 + 30 = 70, potem 120 - 70 = 50', 'Najpierw 120 + 30 = 150, a potem zamiast odjąć 40 trzeba odjąć 70', 'Które łatwiejsze, to z prawej liczyć najpierw'],
        'Dodawanie i odejmowanie bez nawiasów trzeba wykonywać po kolei „od lewej do prawej”! Policzenie najpierw 40 + 30 daje błędny wynik 50.', { mode: 'mc' });
    },
    function () { // T11 賣出再補貨（整百計算）
      var start = 400, sold = H.ri(145, 235), restock = H.ri(120, 210), ans = start - sold + restock;
      return H.mkQ(1, 'W kwiaciarni było 400 róż, rano sprzedano ' + sold + ' róż, a w południe dowieziono ' + restock + ' róż. Ile róż jest teraz w kwiaciarni?',
        ans + ' szt.', [(start - sold) + ' szt.', (start + sold - restock) + ' szt.', (ans + 10) + ' szt.'],
        '400 − ' + sold + ' + ' + restock + ' = ' + ans + ' szt.', { mode: 'fill' });
    },
    function () { // T12 兩個小朋友合買後剩餘
      var a = H.ri(65, 95), b = H.ri(55, 85), price = H.ri(85, 115), ans = a + b - price;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' Mamy ' + a + ' zł, ' + p[1] + ' Mamy ' + b + ' zł. Po wspólnym zakupie prezentu urodzinowego za ' + price + ' zł, ile złotych im zostało?',
        ans + ' zł', [(a + b) + ' zł', (a + b + price) + ' zł', (ans + 10) + ' zł'],
        a + ' + ' + b + ' − ' + price + ' = ' + ans + ' zł.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 同級加減湊整誤區（a － b ＋ c ≠ a － (b ＋ c)！）
      var a = H.ri(240, 360), b = H.ri(55, 75), c = 100 - b;
      var ans = a - b + c;
      return H.mkQ(2, 'Oblicz: ' + a + ' − ' + b + ' + ' + c + ' = (bardzo częsta pułapka: nigdy nie licz najpierw ' + b + ' + ' + c + ' = 100!)',
        String(ans), [String(a - 100), String(a + 100), String(ans + 10)],
        'Obliczaj od lewej do prawej: ' + a + ' − ' + b + ' = ' + (a - b) + ', a po dodaniu ' + c + ' daje ' + ans + ' (błędne dodanie najpierw ' + b + '+' + c + ' daje błędny wynik ' + (a - 100) + '!)。',
        { mode: 'fill', trap: 'Błędne grupowanie b + c w działaniu a - b + c' });
    },
    function () { // T14 [陷阱] 不夠減需先加再減（交換帶符號搬家！）
      var a = H.ri(45, 78), b = H.ri(110, 145), c = H.ri(135, 185);
      var ans = a + c - b;
      return H.mkQ(2, 'Oblicz: ' + a + ' − ' + b + ' + ' + c + ' = (wskazówka: możesz przenieść „+ ' + c + '” razem ze znakiem plus na początek i policzyć najpierw!)',
        String(ans), [String(a + b + c), String(Math.abs(a - b) + c), String(ans + 10)],
        'Przestawianie wyrazów ze znakiem: ' + a + ' + ' + c + ' − ' + b + ' = ' + (a + c) + ' − ' + b + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Zmiana kolejności przez przestawianie ze znakiem' });
    },
    function () { // T15 [陷阱] 倒推原來有多少（先減後加反推！）
      var off = H.ri(14, 24), on = H.ri(18, 28), now = H.ri(38, 56);
      var orig = now - on + off;
      return H.mkQ(2, 'Na przystanku z autobusu wysiadło ' + off + ' osób, a wsiadło ' + on + ' osób. Teraz w autobusie jest razem ' + now + ' osób. Ilu pasażerów było w autobusie [na początku]?',
        orig + ' dzieci', [(now - off + on) + ' dzieci', (now + off + on) + ' dzieci', (orig + 2) + ' dzieci'],
        'Liczenie wstecz: odejmij tych, którzy wsiedli, i dodaj tych, którzy wysiedli: ' + now + ' − ' + on + ' + ' + off + ' = ' + orig + ' dzieci!',
        { mode: 'fill', trap: 'Odwracanie znaków przy liczeniu początkowej liczby' });
    },
    function () { // T16 [陷阱] 連減兩數剛好湊整百（500 － 136 － 64）
      var b = H.ri(124, 168), c = 200 - b, a = 500, ans = 300;
      return H.mkQ(2, 'Sprytne liczenie: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(310), String(290)],
        'Kolejne odejmowanie dwóch liczb = odjęcie ich sumy: 500 - (' + b + ' + ' + c + ') = 500 − 200 = 300!',
        { mode: 'fill', trap: 'Różnica między łącznym odejmowaniem a działaniem a - b + c' });
    },
    function () { // T17 [陷阱] 連環比較（甲比乙多、丙比甲少）
      var b = H.ri(120, 180), d1 = H.ri(35, 65), d2 = H.ri(25, 55);
      var a = b + d1, c = a - d2;
      return H.mkQ(2, 'W pudełku B jest ' + b + ' kulek. W pudełku A jest o ' + d1 + ' kulek więcej niż w pudełku B, a w pudełku C jest o ' + d2 + ' kulek mniej niż w pudełku A. Ile kulek jest w pudełku C?',
        c + ' kropek', [(b - d2) + ' kropek', (b + d1 + d2) + ' kropek', a + ' kropek'],
        'Najpierw obliczamy pudełko A = ' + b + ' + ' + d1 + ' = ' + a + ' kulek; następnie pudełko C = ' + a + ' − ' + d2 + ' = ' + c + ' kropek.',
        { mode: 'fill', trap: 'Dwuetapowe porównanie — pilnuj punktu odniesienia' });
    },
    function () { // T18 [陷阱] 賣掉一半／連減跨百位（400 － 158 － 96）
      var b = H.ri(135, 178), c = H.ri(85, 118), ans = 400 - b - c;
      return H.mkQ(2, 'Oblicz: 400 - ' + b + ' − ' + c + ' =',
        String(ans), [String(ans + 10), String(ans + 100), String(400 - b + c)],
        '400 − ' + b + ' = ' + (400 - b) + ', a następnie odejmij ' + c + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Odejmowanie z pożyczką od pełnych setek' });
    },
    function () { // T19 [高階] 比較兩盒合共與第三盒相差（列式應用題）
      var a = H.ri(135, 185), b = H.ri(125, 175), c = H.ri(190, 230), diff = a + b - c;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) W klasach pierwszych jest ' + a + ' uczniów, w klasach drugich jest ' + b + ' uczniów, a w klasach trzecich jest ' + c + ' uczniów. O ilu uczniów więcej jest razem w klasach pierwszych i drugich niż w klasach trzecich?',
        diff + ' os.', [(a + b) + ' os.', (a + b + c) + ' os.', (diff + 10) + ' os.'],
        'Działanie: ' + a + ' + ' + b + ' − ' + c + ' = ' + (a + b) + ' − ' + c + ' = ' + diff + ' uczniów.',
        { mode: 'word', trap: 'Suma dwóch grup minus trzecia grupa' });
    },
    function () { // T20 [高階] 兩箱互相移動物品求原來相差（經典思維題）
      var move = H.ri(12, 25), diff = move * 2;
      return H.mkQ(3, '(Zadanie na myślenie) W koszyku A było początkowo więcej jabłek niż w koszyku B. Mama wzięła z koszyka A ' + move + ' jabłek i przełożyła do koszyka B, po czym w obu koszykach było tyle samo jabłek. O ile jabłek więcej było [początkowo] w koszyku A niż w koszyku B?',
        diff + ' szt.', [move + ' szt.', (move + 10) + ' szt.', (move * 4) + ' szt.'],
        'W A ubyło ' + move + ' szt., a jednocześnie w B przybyło ' + move + ' szt., więc różnica między koszykami zmniejszyła się o ' + move + ' + ' + move + ' = ' + diff + ' szt., czyli początkowo było o tyle więcej: ' + diff + ' szt.!',
        { mode: 'mc', trap: 'Wyrównywanie: początkowa różnica to dwukrotność przeniesionej liczby' });
    }
  ];

  // =========================================================================
  // 04. MATH-P2-04-MULT：基本乘法與乘法表（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-04-MULT'] = [
    function () { // T01 連加改寫成乘法算式
      var n = H.ri(4, 9), times = H.ri(3, 7);
      var expr = Array(times + 1).join(n + ' + ').slice(0, -3);
      return H.mkQ(1, 'Zapisz dodawanie jednakowych składników „ ' + expr + '” jako mnożenie i podaj wynik:',
        n + ' × ' + times + ' = ' + (n * times),
        [n + ' + ' + times + ' = ' + (n + times), n + ' × ' + (times - 1) + ' = ' + (n * (times - 1)), n + ' × ' + (times + 1) + ' = ' + (n * (times + 1))],
        'Mamy ' + times + ' razy po ' + n + ' dodajemy do siebie i zapisujemy jako ' + n + ' × ' + times + ' = ' + (n * times) + '。', { mode: 'mc' });
    },
    function () { // T02 乘數表基本口算（6 至 9 段）
      var a = H.ri(6, 9), b = H.ri(4, 9), ans = a * b;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + b + ' =',
        String(ans), [String(a + b), String(ans + a), String(ans - b)],
        a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 乘數表反推未知因數（□ × a ＝ prod）
      var a = H.ri(4, 9), x = H.ri(3, 9), prod = a * x;
      return H.mkQ(1, 'Uzupełnij: □ × ' + a + ' = ' + prod + ', jaką liczbę należy wpisać w okienko □?',
        String(x), [String(x + 1), String(x - 1), String(prod - a)],
        'Tabliczka mnożenia przez ' + a + ' : ' + x + ' × ' + a + ' = ' + prod + '。', { mode: 'fill' });
    },
    function () { // T04 乘法交換律（a × b ＝ b × a）
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      return H.mkQ(1, 'Które z poniższych działań ma taki sam wynik jak „ ' + a + ' × ' + b + '”?',
        b + ' × ' + a, [a + ' + ' + b, (a + 1) + ' × ' + (b - 1), a + ' × ' + (b + 1)],
        'Przemienność mnożenia: zamiana czynników miejscami nie zmienia iloczynu (' + a + ' × ' + b + ' = ' + b + ' × ' + a + ')。', { mode: 'mc' });
    },
    function () { // T05 任何數乘 0 都等於 0
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Oblicz: ' + a + ' × 0 =',
        '0', [String(a), '1', String(a * 10)],
        '0 razy liczba ' + a + ' daje 0 — każda liczba pomnożona przez 0 daje 0.', { mode: 'fill' });
    },
    function () { // T06 任何數乘 1 都等於原數
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Oblicz: 1 × ' + a + ' =',
        String(a), ['1', '0', String(a + 1)],
        '1 moneta ' + a + ' to ' + a + '。', { mode: 'fill' });
    },
    function () { // T07 每盒數量 × 盒數（基本生活題）
      var per = H.ri(4, 9), boxes = H.ri(3, 8), tot = per * boxes;
      return H.mkQ(1, 'W każdym pudełku jest ' + per + ' babeczek. Mama kupiła ' + boxes + ' pudełek. Ile babeczek jest razem?',
        tot + ' szt.', [(per + boxes) + ' szt.', (tot + per) + ' szt.', (tot - boxes) + ' szt.'],
        per + ' × ' + boxes + ' = ' + tot + ' jabłek.', { mode: 'fill' });
    },
    function () { // T08 動物腳數計算（每隻 4 條腿／每隻昆蟲 6 條腿）
      var isBug = H.ri(0, 1) === 1, legs = isBug ? 6 : 4, n = H.ri(5, 9);
      var ani = isBug ? 'mrówki (każda ma 6 nóg)' : 'pieski (każdy ma 4 łapy)';
      return H.mkQ(1, 'Na łące są ' + n + ' szt. ' + ani + '. Ile nóg mają razem?',
        (legs * n) + ' (boki)', [(legs + n) + ' (boki)', (legs * (n + 1)) + ' (boki)', (legs * (n - 1)) + ' (boki)'],
        legs + ' × ' + n + ' = ' + (legs * n) + ' nóg.', { mode: 'fill' });
    },
    function () { // T09 一星期 7 天乘法
      var weeks = H.ri(3, 8), days = weeks * 7;
      return H.mkQ(1, weeks + ' tygodni to ile razem dni?',
        days + ' dni', [(weeks * 5) + ' dni', (weeks + 7) + ' dni', (days + 7) + ' dni'],
        '1 tydzień = 7 dni, ' + weeks + ' × 7 = ' + days + ' dni.', { mode: 'fill' });
    },
    function () { // T10 10 的乘法
      var n = H.ri(3, 9);
      return H.mkQ(1, 'W każdym albumie mieści się 10 naklejek. ' + n + ' albumów — ile naklejek zmieści się w nich razem?',
        (n * 10) + ' naklejek', [(n + 10) + ' naklejek', (n * 5) + ' naklejek', (n * 10 + 10) + ' naklejek'],
        '10 × ' + n + ' = ' + (n * 10) + ' szt.', { mode: 'fill' });
    },
    function () { // T11 求某數的幾倍
      var base = H.ri(4, 9), k = H.ri(3, 8), ans = base * k;
      return H.mkQ(1, 'Czerwonych koralików jest ' + base + ' , a niebieskich koralików jest ' + k + ' razy więcej niż czerwonych. Ile jest niebieskich koralików?',
        ans + ' kropek', [(base + k) + ' kropek', (ans + base) + ' kropek', (ans - k) + ' kropek'],
        base + ' × ' + k + ' = ' + ans + ' kropek.', { mode: 'fill' });
    },
    function () { // T12 排隊陣列（行 × 列）
      var r = H.ri(4, 8), c = H.ri(5, 9), tot = r * c;
      return H.mkQ(1, 'Na apelu uczniowie ustawili się w ' + r + ' rzędów, po ' + c + ' uczniów w każdym rzędzie. Ilu jest razem uczniów?',
        tot + ' os.', [(r + c) + ' os.', (tot + r) + ' os.', (tot - c) + ' os.'],
        c + ' × ' + r + ' = ' + tot + ' uczniów.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 7 × 5 ＋ 7 ＝ 7 × □（乘數表拆併概念！）
      var a = H.ri(6, 9), b = H.ri(4, 7);
      return H.mkQ(2, '"' + a + ' × ' + b + ' + ' + a + '” jest równe „ ' + a + ' × □”. Jaką liczbę należy wpisać w okienko □?',
        String(b + 1), [String(b), String(a + b), String(b + 2)],
        b + ' razy po ' + a + ' plus jeszcze 1 raz ' + a + ' to razem ' + (b + 1) + ' razy po ' + a + ', czyli ' + a + ' × ' + (b + 1) + '!',
        { mode: 'fill', trap: 'Sens mnożenia: dodanie jeszcze jednej grupy zwiększa czynnik o 1' });
    },
    function () { // T14 [陷阱] 比較 0 × 8 與 0 ＋ 8！
      var n = H.ri(5, 9);
      return H.mkQ(2, 'Porównaj „0 × ' + n + '” oraz „0 + ' + n + '”. Który wynik jest większy?',
        '0 + ' + n + ' jest większe', ['0 × ' + n + ' jest większe', 'Oba są równe', 'Oba wynoszą 0'],
        '0 × ' + n + ' = 0, ale 0 + ' + n + ' = ' + n + ', więc 0 + ' + n + ' jest większe!',
        { mode: 'mc', trap: '0 razy dowolna liczba to 0, a 0 plus dowolna liczba jej nie zmienia' });
    },
    function () { // T15 [陷阱] 隱藏數量「主角和 N 位朋友」（漏加主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), each = H.ri(4, 8);
      var people = friends + 1, tot = people * each;
      return H.mkQ(2, name + ' i ' + friends + ' znajomych kupiło po ' + each + ' kulek rybnych. Ile kulek rybnych kupili razem?',
        tot + ' kropek', [(friends * each) + ' kropek', (each + friends) + ' kropek', (tot + each) + ' kropek'],
        'Łączna liczba osób = ' + name + ' (1 osoba) + ' + friends + ' znajomych = ' + people + ' osób! Razem kupili ' + each + ' × ' + people + ' = ' + tot + ' kropek.',
        { mode: 'fill', trap: 'Główny bohater i N znajomych (pominięcie głównego bohatera)' });
    },
    function () { // T16 [陷阱] 「一對／一雙」＝ 2 隻（如 7 對波鞋共有幾隻）
      var pairs = H.ri(5, 9), tot = pairs * 2;
      return H.mkQ(2, 'W szafce na buty stoi ' + pairs + ' par butów sportowych. Ile [pojedynczych] butów jest razem w szafce?',
        tot + ' szt.', [pairs + ' szt.', (pairs + 2) + ' szt.', (pairs * 4) + ' szt.'],
        '1 para = 2 sztuki, ' + pairs + ' par = 2 × ' + pairs + ' = ' + tot + ' szt.!',
        { mode: 'fill', trap: 'Ukryta liczba (1 para = 2 sztuki)' });
    },
    function () { // T17 [陷阱] 乘加混合（買幾件再多 1 件／付 50 元找回）
      var p = H.ri(6, 9), q = H.ri(4, 6), paid = 60, change = paid - p * q;
      return H.mkQ(2, 'Każdy długopis kosztuje ' + p + ' zł. Janek kupił ' + q + ' długopisy i zapłacił 60 zł. Ile reszty powinien otrzymać?',
        change + ' zł', [(p * q) + ' zł', (paid - p) + ' zł', (change + p) + ' zł'],
        'Łączna cena = ' + p + ' × ' + q + ' = ' + (p * q) + ' zł; reszta = 60 - ' + (p * q) + ' = ' + change + ' zł (nie podawaj samej łącznej ceny!).',
        { mode: 'fill', trap: 'Zapomnienie o odjęciu kosztu od zapłaconej kwoty przy liczeniu reszty' });
    },
    function () { // T18 [陷阱] 隱藏數量「半打＝6」
      var p = H.ri(4, 9), tot = p * 6;
      return H.mkQ(2, 'Każda bułeczka kosztuje ' + p + ' zł. Tata kupił „pół tuzina” bułeczek. Ile musi zapłacić razem?',
        tot + ' zł', [(p * 12) + ' zł', (p * 5) + ' zł', (p + 6) + ' zł'],
        'Pół tuzina = 6 sztuk, razem trzeba zapłacić ' + p + ' × 6 = ' + tot + ' zł.',
        { mode: 'fill', trap: 'Ukryta liczba (pół tuzina = 6)' });
    },
    function () { // T19 [高階] 植樹間隔問題（排成一行 6 棵樹，只有 5 個間隔！）
      var trees = H.ri(5, 8), gap = H.ri(4, 7), dist = (trees - 1) * gap;
      return H.mkQ(3, '(Zadanie na myślenie) Wzdłuż prostej drogi przed szkołą posadzono ' + trees + ' drzew. Odległość między każdymi dwoma sąsiednimi drzewami wynosi ' + gap + ' m. Jaka jest odległość od 1. do ostatniego ( ' + trees + ' .) drzewa w metrach? (Uważnie policz odstępy!)',
        dist + ' m', [(trees * gap) + ' m', ((trees + 1) * gap) + ' m', (trees + gap) + ' m'],
        trees + ' drzew ma między sobą tylko (' + trees + ' − 1) = ' + (trees - 1) + ' odstępów! Odległość = ' + gap + ' × ' + (trees - 1) + ' = ' + dist + ' m (nie mnóż bezpośrednio przez ' + trees + '!)。',
        { mode: 'word', trap: 'Zadanie o drzewach: liczba odstępów = liczba drzew minus 1' });
    },
    function () { // T20 [高階] 乘積相等的兩組不同口訣（如 2×6 ＝ 3×4 ＝ 12）
      var pack = H.pick([
        [12, '2 × 6 i 3 × 4', '2 × 5 i 3 × 4', '2 × 6 i 3 × 5', '2 × 7 i 3 × 4'],
        [18, '2 × 9 i 3 × 6', '2 × 8 i 3 × 6', '2 × 9 i 4 × 5', '3 × 5 i 2 × 9'],
        [24, '3 × 8 i 4 × 6', '3 × 7 i 4 × 6', '3 × 8 i 4 × 5', '4 × 7 i 3 × 8']
      ]);
      return H.mkQ(3, '(Zadanie z gwiazdką) W której parze działań iloczyn obu mnożeń jest równy dokładnie „ ' + pack[0] + '"?',
        pack[1], [pack[2], pack[3], pack[4]],
        pack[1] + ' dają ten sam iloczyn równy ' + pack[0] + '。',
        { mode: 'mc', trap: 'Różne mnożenia o tym samym iloczynie' });
    }
  ];

  // =========================================================================
  // 05. MATH-P2-05-DIV1：基本除法（一）：整除與乘除互逆（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-05-DIV1'] = [
    function () { // T01 基本整除口算
      var d = H.ri(3, 9), q = H.ri(3, 9), n = d * q;
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(n - d)],
        'Pomyśl o tabliczce mnożenia: ' + d + ' × ' + q + ' = ' + n + ', więc iloraz to ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 均分概念（把 N 個平均分給 k 人）
      var d = H.ri(3, 8), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Rozłóż ' + n + ' cukierków podzielono po równo między ' + d + ' dzieci. Ile cukierków dostanie każde dziecko?',
        q + ' kropek', [(q + 1) + ' kropek', (n - d) + ' kropek', (q - 1) + ' kropek'],
        n + ' ÷ ' + d + ' = ' + q + ' kropek.', { mode: 'fill' });
    },
    function () { // T03 包含概念（每 k 個裝一袋，可裝幾袋）
      var per = H.ri(4, 9), bags = H.ri(3, 8), tot = per * bags;
      return H.mkQ(1, 'Mamy ' + tot + ' jabłek. Pakujemy po ' + per + ' szt. do jednej torby. Ile dokładnie toreb zapełnimy?',
        bags + ' toreb', [per + ' toreb', (bags + 1) + ' toreb', (tot - per) + ' toreb'],
        tot + ' ÷ ' + per + ' = ' + bags + ' toreb.', { mode: 'fill' });
    },
    function () { // T04 乘除互逆寫出對應除法
      var a = H.ri(4, 9), b = H.ri(3, 8);
      while (a === b) b = (b % 8) + 2;
      var prod = a * b;
      return H.mkQ(1, 'Na podstawie mnożenia „ ' + a + ' × ' + b + ' = ' + prod + '” jakie dzielenie można zapisać?',
        prod + ' ÷ ' + a + ' = ' + b,
        [a + ' ÷ ' + b + ' = ' + prod, prod + ' ÷ ' + a + ' = ' + a, b + ' ÷ ' + a + ' = ' + prod],
        'Iloczyn podzielony przez jeden czynnik daje drugi czynnik: ' + prod + ' ÷ ' + a + ' = ' + b + '。', { mode: 'mc' });
    },
    function () { // T05 辨認被除數、除數與商
      var d = H.ri(4, 8), q = H.ri(3, 7), n = d * q;
      return H.mkQ(1, 'W dzieleniu „ ' + n + ' ÷ ' + d + ' = ' + q + '” ile wynoszą kolejno dzielnik i iloraz?',
        'Dzielnik to ' + d + ', a iloraz to ' + q,
        ['Dzielnik to ' + n + ', a iloraz to ' + d, 'Dzielnik to ' + q + ', a iloraz to ' + d, 'Dzielnik to ' + d + ', a iloraz to ' + n],
        n + ' to dzielna, ' + d + ' to dzielnik, ' + q + ' to iloraz.', { mode: 'mc' });
    },
    function () { // T06 任何非零數除以自己等於 1
      var a = H.ri(4, 9);
      return H.mkQ(1, 'Oblicz: ' + a + ' ÷ ' + a + ' =',
        '1', ['0', String(a), String(a * a)],
        'Rozłóż ' + a + ' przedmiotów podzielono po równo między ' + a + ' osób – każda osoba dostaje 1 przedmiot!', { mode: 'fill' });
    },
    function () { // T07 任何數除以 1 等於自己
      var a = H.ri(5, 9);
      return H.mkQ(1, 'Oblicz: ' + a + ' ÷ 1 =',
        String(a), ['1', '0', String(a - 1)],
        'Każda liczba podzielona przez 1 daje tę samą liczbę ' + a + '。', { mode: 'fill' });
    },
    function () { // T08 0 除以非零數等於 0
      var d = H.ri(3, 9);
      return H.mkQ(1, 'Oblicz: 0 ÷ ' + d + ' =',
        '0', [String(d), '1', String(d - 1)],
        'Na pustym talerzu jest 0 cukierków. Jeśli podzielimy je między ' + d + ' osób, każda osoba dostanie 0 cukierków.', { mode: 'fill' });
    },
    function () { // T09 求單價（總價 ÷ 件數）
      var q = H.ri(3, 8), p = H.ri(4, 9), tot = q * p;
      return H.mkQ(1, 'Za ' + q + ' jednakowych długopisów zapłacono łącznie ' + tot + ' zł. Ile kosztuje jeden długopis?',
        p + ' zł', [(p + 1) + ' zł', (tot - q) + ' zł', (p - 1) + ' zł'],
        tot + ' ÷ ' + q + ' = ' + p + ' zł.', { mode: 'fill' });
    },
    function () { // T10 連減幾次剛好減完變 0
      var d = H.ri(4, 9), q = H.ri(4, 8), n = d * q;
      return H.mkQ(1, 'Od liczby ' + n + ' odejmujemy kolejno ' + d + '. Ile razy trzeba odjąć, aby otrzymać dokładnie 0?',
        q + ' razy', [d + ' razy', (q + 1) + ' razy', (n - d) + ' razy'],
        'Dzielenie to skrócony zapis wielokrotnego odejmowania: ' + n + ' ÷ ' + d + ' = ' + q + ' razy.', { mode: 'fill' });
    },
    function () { // T11 求倍數（甲是乙的幾倍）
      var b = H.ri(3, 8), k = H.ri(3, 8), a = b * k;
      return H.mkQ(1, 'W koszyku jest ' + a + ' pomarańczy i ' + b + ' jabłek. Ile razy liczba pomarańczy jest większa od liczby jabłek?',
        k + ' razy', [(a - b) + ' razy', (k + 1) + ' razy', b + ' razy'],
        a + ' ÷ ' + b + ' = ' + k + ' razy.', { mode: 'fill' });
    },
    function () { // T12 每星期 7 天求幾星期
      var w = H.ri(3, 9), days = w * 7;
      return H.mkQ(1, days + ' dni to ile tygodni?',
        w + ' tygodni', [(w + 1) + ' tygodni', (days - 7) + ' tygodni', (w - 1) + ' tygodni'],
        days + ' ÷ 7 = ' + w + ' tygodni.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知被除數（□ ÷ a ＝ b）
      var a = H.ri(4, 9), b = H.ri(4, 9), x = a * b;
      return H.mkQ(2, 'Uzupełnij: □ ÷ ' + a + ' = ' + b + '. Jaką liczbę należy wpisać w okienko □? (Uważaj, żeby nie dzielić!)',
        String(x), [String(a + b), String(Math.abs(a - b) || 2), String(x + a)],
        'Dzielna = dzielnik × iloraz = ' + a + ' × ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Aby obliczyć dzielną, należy użyć mnożenia' });
    },
    function () { // T14 [陷阱] 未知除數（a ÷ □ ＝ b）
      var x = H.ri(3, 9), b = H.ri(4, 9), a = x * b;
      return H.mkQ(2, 'Uzupełnij: ' + a + ' ÷ □ = ' + b + ', jaką liczbę należy wpisać w okienko □?',
        String(x), [String(a - b), String(x + 1), String(b)],
        'Dzielnik = dzielna ÷ iloraz = ' + a + ' ÷ ' + b + ' = ' + x + '。',
        { mode: 'fill', trap: 'Błędne użycie odejmowania lub mnożenia przy szukaniu dzielnika' });
    },
    function () { // T15 [陷阱] 隱藏人數「主角和 N 位朋友平分」！（漏計主角 1 人！）
      var name = H.pick(H.NAMES), friends = H.ri(3, 6), people = friends + 1, each = H.ri(4, 9), tot = people * each;
      return H.mkQ(2, name + ' i ' + friends + ' przyjaciół dzieli między siebie po równo ' + tot + ' naklejek. Ile naklejek dostanie każda osoba?',
        each + ' naklejek', [Math.round(tot / friends) + ' naklejek', (each + 1) + ' naklejek', (tot - friends) + ' naklejek'],
        'Razem jest ' + name + ' (1 osoba) + ' + friends + ' znajomych = ' + people + ' osób! Każda osoba dostaje ' + tot + ' ÷ ' + people + ' = ' + each + ' szt.',
        { mode: 'fill', trap: 'Główny bohater i N przyjaciół dzielą po równo (dzielnik to N + 1)' });
    },
    function () { // T16 [陷阱] 逆向倍數（甲是乙的 k 倍，知甲求乙）
      var k = H.ri(3, 8), b = H.ri(4, 9), a = k * b;
      return H.mkQ(2, 'Książek z opowiadaniami jest ' + a + ' i jest ich ' + k + ' razy więcej niż komiksów. Ile jest komiksów?',
        b + ' szt.', [(a - k) + ' szt.', (a + k) + ' szt.', (b + 1) + ' szt.'],
        'Książek z opowiadaniami jest więcej, a komiksów mniej – aby obliczyć liczbę komiksów, trzeba podzielić: ' + a + ' ÷ ' + k + ' = ' + b + ' szt. (słowo „razy” nie oznacza tu mnożenia!).',
        { mode: 'fill', trap: 'Błędne użycie mnożenia w zadaniu odwrotnym na wielokrotność' });
    },
    function () { // T17 [陷阱] 0 不能作除數概念
      return H.mkQ(2, 'Które z poniższych działań „ma sens i daje wynik równy 0”?',
        '0 ÷ 6', ['6 ÷ 0', '6 ÷ 6', '6 − 0'],
        '0 może być dzielną (0 ÷ 6 = 0), ale 0 nigdy nie może być dzielnikiem (6 ÷ 0 nie ma sensu)!',
        { mode: 'mc', trap: 'Nie wolno dzielić przez 0' });
    },
    function () { // T18 [陷阱] 繩子對摺兩次變成 4 等份！
      var len = H.pick([20, 24, 28, 32, 36]), ans = len / 4;
      return H.mkQ(2, 'Tasiemkę o długości ' + len + ' cm złożono na pół, a potem jeszcze raz na pół (łącznie złożono ją dwa razy), a następnie rozcięto na zgięciach. Jaką długość w cm ma każdy kawałek?',
        ans + ' cm', [(len / 2) + ' cm', (len - 2) + ' cm', (ans + 2) + ' cm'],
        '1 złożenie na pół daje 2 części, a 2 złożenia dają 2 × 2 = 4 części! Każdy kawałek ma długość ' + len + ' ÷ 4 = ' + ans + ' cm (nie dzielimy przez 2!).',
        { mode: 'fill', trap: 'Dwukrotne złożenie na pół daje 4 części, a nie 2' });
    },
    function () { // T19 [高階] 先加總再平分（列式應用題）
      var d = H.ri(4, 7), each = H.ri(5, 9), tot = d * each;
      var a = H.ri(10, tot - 10), b = tot - a;
      return H.mkQ(3, '(Zadanie z zapisem działania) Nauczyciel ma czerwonych jabłek: ' + a + ' oraz zielonych jabłek: ' + b + ' . Wszystkie jabłka układa po równo na ' + d + ' talerzach. Ile jabłek będzie na każdym talerzu?',
        each + ' szt.', [tot + ' szt.', (each + 1) + ' szt.', (each - 1) + ' szt.'],
        'Łącznie = ' + a + ' + ' + b + ' = ' + tot + ' szt.; na talerzu = ' + tot + ' ÷ ' + d + ' = ' + each + ' jabłek.',
        { mode: 'word', trap: 'Zadanie dwuetapowe: najpierw dodaj, potem podziel po równo' });
    },
    function () { // T20 [高階] 剪繩子刀數 vs 段數（剪 3 刀變 4 段！）
      var cuts = 3, segs = cuts + 1, each = H.ri(4, 9), tot = segs * each;
      return H.mkQ(3, '(Zadanie z gwiazdką) Listewkę o długości ' + tot + ' cm przepiłowano równomiernie „ ' + cuts + ' razy”. Jaką długość w cm ma każdy kawałek? (Uwaga: gdy przepiłujemy ' + cuts + ' razy, na ile części podzielimy listewkę?)',
        each + ' cm', [Math.round(tot / cuts) + ' cm', (each + 1) + ' cm', (tot - cuts) + ' cm'],
        'Przepiłowanie ' + cuts + ' razy dzieli listewkę na ' + cuts + ' + 1 = ' + segs + ' części! Każdy kawałek ma długość ' + tot + ' ÷ ' + segs + ' = ' + each + ' cm (nie dziel od razu przez ' + cuts + '!)。',
        { mode: 'word', trap: 'Liczba kawałków = liczba cięć + 1' });
    }
  ];

  // =========================================================================
  // 06. MATH-P2-06-DIV2：有餘數的除法（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-06-DIV2'] = [
    function () { // T01 基本有餘數除法
      var d = H.ri(4, 9), q = H.ri(3, 8), r = H.ri(1, d - 1), n = d * q + r;
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' = (zapisz iloraz i resztę)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r === 1 ? 2 : r - 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', reszta ' + n + ' − ' + (d * q) + ' = ' + r + '(' + r + ' ＜ ' + d + ')。', { mode: 'fill' });
    },
    function () { // T02 餘數必小於除數（求最大餘數）
      var d = H.ri(4, 9);
      return H.mkQ(1, 'W dzieleniu z resztą „□ ÷ ' + d + ' = 6 r. ★” jaka może być największa możliwa reszta ★?',
        String(d - 1), [String(d), String(d + 1), '1'],
        'Reszta musi być mniejsza od dzielnika, więc największa reszta = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T03 辨別哪道有餘數除法算錯了（餘數大於或等於除數！）
      var d = 6;
      return H.mkQ(1, 'Które z poniższych dzieleń z resztą jest 【BŁĘDNE】?',
        '31 ÷ 6 = 4 … 7', ['31 ÷ 6 = 5 … 1', '29 ÷ 6 = 4 … 5', '25 ÷ 6 = 4 … 1'],
        'W działaniu 31 ÷ 6 = 4 r. 7 reszta 7 jest większa od dzielnika 6, co oznacza, że iloraz jest za mały (powinno być 5 r. 1)!', { mode: 'mc' });
    },
    function () { // T04 均分問餘下幾個
      var d = H.ri(4, 8), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Rozłóż ' + n + ' kulek podzielono po równo między ' + d + ' dzieci. Gdy każde dziecko dostanie po ' + q + ' szt., ile kulek zostanie?',
        r + ' kropek', [q + ' kropek', (d - r) + ' kropek', (r + 1) + ' kropek'],
        n + ' ÷ ' + d + ' = ' + q + ' … ' + r + ', zostaje ' + r + ' kropek.', { mode: 'fill' });
    },
    function () { // T05 裝袋問可裝滿幾袋、餘幾個
      var per = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(1, per - 1), n = per * q + r;
      return H.mkQ(1, 'Mamy ' + n + ' pomarańczy. Pakujemy po ' + per + ' szt. do jednej torby. Ile pełnych toreb można najwięcej zapełnić i ile pomarańczy zostanie?',
        q + ' toreb, reszta ' + r + ' szt.', [r + ' toreb, reszta ' + q + ' szt.', (q + 1) + ' toreb, reszta 0 szt.', (q - 1) + ' toreb, reszta ' + (r + per) + ' szt.'],
        n + ' ÷ ' + per + ' = ' + q + ' (toreb) r. ' + r + ' (szt.).', { mode: 'mc' });
    },
    function () { // T06 驗算求被除數（除數 × 商 ＋ 餘數）
      var d = H.ri(4, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), n = d * q + r;
      return H.mkQ(1, 'Pewna liczba podzielona przez ' + d + ', a iloraz to ' + q + ', a reszta to ' + r + '. Jaka to liczba?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + 1))],
        'Dzielna = ' + d + ' × ' + q + ' + ' + r + ' = ' + (d * q) + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T07 一星期 7 天換算幾星期餘幾天
      var w = H.ri(3, 6), r = H.ri(2, 6), days = w * 7 + r;
      return H.mkQ(1, days + ' dni to ile tygodni i ile dni?',
        w + ' tygodni i ' + r + ' dni', [(w + 1) + ' tygodni i ' + r + ' dni', r + ' tygodni i ' + w + ' dni', w + ' tygodni i ' + (7 - r) + ' dni'],
        days + ' ÷ 7 = ' + w + ' … ' + r + '。', { mode: 'mc' });
    },
    function () { // T08 判斷哪個數除以某數沒有餘數
      var d = H.pick([6, 7, 8, 9]), good = d * H.ri(4, 8);
      return H.mkQ(1, 'Która z poniższych liczb po podzieleniu przez ' + d + ' „nie daje reszty”?',
        String(good), [String(good + 1), String(good + 3), String(good - 2)],
        good + ' ÷ ' + d + ' = ' + (good / d) + ' – dzieli się dokładnie bez reszty.', { mode: 'mc' });
    },
    function () { // T09 除數的最小值（已知餘數是 r，除數最少是 r ＋ 1）
      var r = H.ri(4, 7);
      return H.mkQ(1, 'W działaniu „□ ÷ ▲ = 5 r. ' + r + '” jaka jest 【NAJMNIEJSZA】 możliwa wartość dzielnika ▲?',
        String(r + 1), [String(r), String(r - 1), '1'],
        'Dzielnik musi być większy od reszty ' + r + ', więc dzielnik wynosi co najmniej ' + r + ' + 1 = ' + (r + 1) + '!', { mode: 'fill' });
    },
    function () { // T10 雙數與單數除以 2 的餘數
      var odd = H.ri(11, 39) * 2 + 1;
      return H.mkQ(1, 'Jeśli dowolną „liczbę nieparzystą” (np. ' + odd + ') podzielimy przez 2, jaka zawsze będzie reszta?',
        '1', ['0', '2', '3'],
        'Liczba parzysta podzielona przez 2 daje resztę 0, a liczba nieparzysta podzielona przez 2 zawsze daje resztę 1.', { mode: 'mc' });
    },
    function () { // T11 括號最大填幾（□ × d ＜ n）
      var d = H.ri(5, 9), q = H.ri(4, 8), n = d * q + H.ri(1, d - 1);
      return H.mkQ(1, 'Jaką największą liczbę całkowitą można wpisać w okienko □, aby nierówność „□ × ' + d + ' ＜ ' + n + '” była prawdziwa?',
        String(q), [String(q + 1), String(q - 1), String(d)],
        q + ' × ' + d + ' = ' + (d * q) + ' ＜ ' + n + ', natomiast ' + (q + 1) + ' × ' + d + ' = ' + (d * (q + 1)) + ' ＞ ' + n + ', więc największa liczba to ' + q + '。', { mode: 'fill' });
    },
    function () { // T12 買貼紙最多買幾張、餘幾元
      var p = H.ri(6, 9), q = H.ri(4, 7), r = H.ri(2, p - 1), money = p * q + r;
      return H.mkQ(1, 'Jedna naklejka kosztuje ' + p + ' zł. Zosia ma ' + money + ' zł. Ile najwięcej naklejek może kupić i ile złotych jej zostanie?',
        q + ' szt., reszta ' + r + ' zł', [(q + 1) + ' szt., reszta 0 zł', r + ' szt., reszta ' + q + ' zł', q + ' szt., reszta ' + (p - r) + ' zł'],
        money + ' ÷ ' + p + ' = ' + q + ' (szt.) r. ' + r + ' (zł).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 進一法（「最少需要」多少架車／張枱！）
      var cap = H.ri(4, 7), full = H.ri(4, 8), r = H.ri(1, cap - 1), people = cap * full + r;
      return H.mkQ(2, 'Mamy ' + people + ' dzieci jedzie taksówkami do parku. Jedna taksówka może przewieźć najwyżej ' + cap + ' pasażerów. Ile co najmniej taksówek potrzeba?',
        (full + 1) + ' taksówek', [full + ' taksówek', (full + 2) + ' taksówek', r + ' taksówek'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taks.) r. ' + r + ' (os.); pozostałe ' + r + ' osób też musi pojechać kolejną taksówką (zaokrąglenie w górę), więc potrzeba co najmniej ' + (full + 1) + ' taksówek!',
        { mode: 'fill', trap: 'Zaokrąglenie wyniku z resztą w górę (ile co najmniej potrzeba)' });
    },
    function () { // T14 [陷阱] 去尾法（「最多可買／可紮」）
      var need = H.ri(5, 8), q = H.ri(4, 8), r = H.ri(2, need - 1), tot = need * q + r;
      return H.mkQ(2, 'Z każdych ' + need + ' kwiatów układa się jeden bukiet. Kwiaciarnia ma ' + tot + ' kwiatów. Ile najwięcej pełnych bukietów może ułożyć?',
        q + ' bukietów', [(q + 1) + ' bukietów', r + ' bukietów', (q - 1) + ' bukietów'],
        tot + ' ÷ ' + need + ' = ' + q + ' (buk.) r. ' + r + ' (kw.); pozostałe ' + r + ' kwiatów nie wystarczy na 1 bukiet (odrzucenie reszty), więc można ułożyć najwyżej ' + q + ' bukietów!',
        { mode: 'fill', trap: 'Odrzucenie reszty (ile najwięcej można zrobić)' });
    },
    function () { // T15 [陷阱] 最少加多少個才剛好分完沒有餘數（除數 － 餘數！）
      var d = H.ri(5, 8), q = H.ri(4, 7), r = H.ri(1, d - 2), tot = d * q + r, add = d - r;
      return H.mkQ(2, 'Nauczyciel ma ' + tot + ' cukierków i chce je podzielić po równo między ' + d + ' uczniów bez reszty. Ile najmniej cukierków nauczyciel musi „dokupić”?',
        add + ' kropek', [r + ' kropek', d + ' kropek', (add + d) + ' kropek'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; zostaje reszta ' + r + ' szt., więc po dokupieniu ' + d + ' − ' + r + ' = ' + add + ' szt. starczy dokładnie na jeszcze jedną kolejkę!',
        { mode: 'fill', trap: 'Uzupełnianie reszty (dzielnik minus reszta)' });
    },
    function () { // T16 [陷阱] 最少拿走多少個才剛好分完（等於餘數 r！）
      var d = H.ri(5, 9), q = H.ri(4, 8), r = H.ri(2, d - 1), tot = d * q + r;
      return H.mkQ(2, 'W pudełku jest ' + tot + ' ciastek, po ' + d + ' szt. w paczce. Ile najmniej ciastek trzeba „zabrać”, aby pozostałe wypełniły dokładnie pełne paczki?',
        r + ' ciastek', [(d - r) + ' ciastek', q + ' ciastek', d + ' ciastek'],
        tot + ' ÷ ' + d + ' = ' + q + ' … ' + r + '; zabierając nadmiarową resztę ' + r + ' szt., dzielenie wyjdzie bez reszty!',
        { mode: 'fill', trap: 'Rozróżnianie zabierania (reszta) od dokładania (dzielnik minus reszta)' });
    },
    function () { // T17 [陷阱] 同時求「最大被除數」（餘數取 d－1！）
      var d = H.ri(5, 8), q = H.ri(4, 7), maxR = d - 1, maxN = d * q + maxR;
      return H.mkQ(2, 'W działaniu „□ ÷ ' + d + ' = ' + q + ' … ★” jaka może być 【największa】 dzielna □?',
        String(maxN), [String(d * q), String(d * q + 1), String(d * q + d)],
        'Aby dzielna była największa, reszta musi być największa (' + d + ' − 1) = ' + maxR + ': □ = ' + d + ' × ' + q + ' + ' + maxR + ' = ' + maxN + '!',
        { mode: 'fill', trap: 'Największa dzielna wymaga największej reszty d - 1' });
    },
    function () { // T18 [陷阱] 週期規律彩旗（紅、黃、藍、綠 4 色循環，第 N 面是甚麼色！）
      var colors = ['Czerwony', 'Żółty', 'Niebieski', 'Zielony'];
      var n = H.pick([17, 18, 19, 22, 23, 25, 26]);
      var r = n % 4;
      var ans = colors[r === 0 ? 3 : r - 1];
      return H.mkQ(2, 'Chorągiewki w auli są rozwieszone w powtarzającym się co 4 kolory układzie: „czerwony, żółty, niebieski, zielony, czerwony, żółty, niebieski, zielony…”. Jaki kolor ma chorągiewka nr ' + n + ' ?',
        ans, colors.filter(function (c) { return c !== ans; }),
        'Po 4 chorągiewki w grupie: ' + n + ' ÷ 4 = ' + Math.floor(n / 4) + ' grup i reszta ' + r + ' szt.; reszta ' + r + ' odpowiada pozycji nr ' + (r || 4) + ' w grupie — ' + ans + '!',
        { mode: 'mc', trap: 'Wykorzystanie reszty do wskazania pozycji w cyklu' });
    },
    function () { // T19 [高階] 週期剛好整除（餘數為 0 代表該組最後一個！）
      var colors = ['Czerwony koralik', 'Żółty koralik', 'Niebieski koralik', 'Biały koralik', 'Zielony koralik'];
      var n = H.pick([20, 25, 30, 35]);
      return H.mkQ(3, '(Zadanie na myślenie) Bransoletka jest nawleczona w powtarzającym się co 5 koralików układzie: „czerwony, żółty, niebieski, biały, zielony”. Jakiego koloru jest koralik nr ' + n + ' ? (Uwaga na brak reszty!)',
        'Zielony koralik', ['Czerwony koralik', 'Żółty koralik', 'Biały koralik'],
        n + ' ÷ 5 = ' + (n / 5) + ' grup dokładnie bez reszty, co oznacza, że jest to w grupie nr ' + (n / 5) + ' 【ostatni koralik】 — zielony koralik (nie pomyl z 1. koralikiem czerwonym!).',
        { mode: 'mc', trap: 'Dzielenie bez reszty (reszta 0) wskazuje ostatni element cyklu' });
    },
    function () { // T20 [高階] 兩步除法進一法（先算總人數再租船，列式應用題）
      var boys = H.ri(14, 19), girls = H.ri(13, 18), tot = boys + girls, cap = 6;
      if (tot % cap === 0) girls += 1;
      tot = boys + girls;
      var boats = Math.ceil(tot / cap);
      return H.mkQ(3, '(Zadanie tekstowe z działaniem) W klasie 2A jest ' + boys + ' chłopców i ' + girls + ' dziewczynek, którzy wybierają się na łódki. Jedna łódka mieści najwyżej ' + cap + ' os. Ile najmniej łódek musi wynająć cała klasa?',
        boats + ' łódek', [Math.floor(tot / cap) + ' łódek', (boats + 1) + ' łódek', (tot % cap) + ' łódek'],
        'Łączna liczba osób = ' + boys + ' + ' + girls + ' = ' + tot + ' os.; ' + tot + ' ÷ ' + cap + ' = ' + Math.floor(tot / cap) + ' (łódek) … ' + (tot % cap) + ' (os.); po zaokrągleniu w górę potrzeba co najmniej ' + boats + ' łódek.',
        { mode: 'word', trap: 'Najpierw zsumuj liczbę osób, a potem zaokrąglij w górę liczbę łódek' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 07. MATH-P2-07-NUM4D：四位數的認識（20 種題型，附 4 柱算柱 SVG！）
  // =========================================================================
  B.P2['MATH-P2-07-NUM4D'] = [
    function () { // T01 看四柱算柱寫四位數（附 SVG）
      var d = [H.ri(1, 6), H.ri(0, 5), H.ri(1, 6), H.ri(0, 6)];
      var num = d[0] * 1000 + d[1] * 100 + d[2] * 10 + d[3];
      return H.mkQ(1, 'Odczytaj koraliki na liczydle na rysunku i zapisz przedstawioną liczbę czterocyfrową:',
        String(num), [String(num + 100), String(num - 10), String(d[3] * 1000 + d[2] * 100 + d[1] * 10 + d[0])],
        'Tysiące: ' + d[0] + ', setki: ' + d[1] + ', dziesiątki: ' + d[2] + ', jedności: ' + d[3] + ', zapisujemy: ' + num + '。',
        { mode: 'fill', svg: H.SVG2.abacus(d, ['tys.', 'sto', 'D', 'J']) });
    },
    function () { // T02 中間有一個零的讀法
      var pack = H.pick([
        ['3 045', 'trzy tysiące czterdzieści pięć', 'trzy tysiące czterysta pięć', 'trzy tysiące cztery pięć', 'trzysta czterdzieści pięć'],
        ['5 208', 'pięć tysięcy dwieście osiem', 'pięć tysięcy dwadzieścia osiem', 'pięć tysięcy zero dwieście osiem', 'pięć tysięcy dwieście osiemdziesiąt'],
        ['7 060', 'siedem tysięcy sześćdziesiąt', 'siedemset sześćdziesiąt', 'siedem tysięcy sześć', 'siedem tysięcy sześćset']
      ]);
      return H.mkQ(1, 'Liczbę czterocyfrową „ ' + pack[0] + '”:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Środkowe 0 czytamy odpowiednio do pozycji (bez pominięcia rzędów), a końcowego 0 nie czytamy, czyli: „ ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T03 中間連續兩個零（只讀一個「零」！）
      var pack = H.pick([
        ['4 006', 'cztery tysiące sześć', 'cztery tysiące zero zero sześć', 'cztery tysiące sześćdziesiąt', 'cztery tysiące sześćset'],
        ['6 009', 'sześć tysięcy dziewięć', 'sześć tysięcy zero zero dziewięć', 'sześć tysięcy dziewięćdziesiąt', 'sześćset dziewięć'],
        ['8 003', 'osiem tysięcy trzy', 'osiem tysięcy zero zero trzy', 'osiem tysięcy trzydzieści', 'osiem tysięcy trzysta']
      ]);
      return H.mkQ(1, 'Liczbę czterocyfrową „ ' + pack[0] + '”:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Dwa kolejne zera w środku oznaczają brak setek i dziesiątek, więc czytamy: „ ' + pack[1] + '"。', { mode: 'mc' });
    },
    function () { // T04 中文轉寫阿剌伯數字
      var pack = H.pick([
        ['dwa tysiące pięćdziesiąt', '2 050', '2 500', '2 005', '250'],
        ['pięć tysięcy trzysta cztery', '5 304', '5 340', '5 034', '534'],
        ['dziewięć tysięcy osiem', '9 008', '9 080', '9 800', '908']
      ]);
      return H.mkQ(1, 'Zapisz słownie liczbę „ ' + pack[0] + '” za pomocą cyfr arabskich:',
        pack[1], [pack[2], pack[3], pack[4]],
        'Wyrównaj rzędy tysięcy, setek, dziesiątek i jedności, uzupełniając zerami, otrzymasz: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T05 指出千位數字
      var a = H.ri(2, 9), b = (a % 9) + 1;
      var num = a * 1000 + b * 100 + 35;
      return H.mkQ(1, 'Spośród czterech liczb: „ ' + num + '” jaką wartość ma cyfra „ ' + a + '” znajduje się w jakim rzędzie?',
        'rząd tysięcy', ['rząd setek', 'rząd dziesiątek', 'Dziesiątki tysięcy'],
        'Czwarta cyfra od prawej to rząd tysięcy, ' + a + ' oznacza ' + (a * 1000) + '。', { mode: 'fill' });
    },
    function () { // T06 指出百位數字的數值
      var a = H.ri(2, 8), b = (a % 8) + 1;
      var num = a * 1000 + b * 100 + 42;
      return H.mkQ(1, 'Spośród czterech liczb: „ ' + num + '” jaką wartość ma cyfra „ ' + b + '” ma jaką wartość?',
        String(b * 100), [String(b), String(b * 10), String(b * 1000)],
        b + ' stoi na miejscu setek i oznacza ' + (b * 100) + '。', { mode: 'fill' });
    },
    function () { // T07 展開式合成四位數
      var th = H.ri(2, 8), t = H.ri(2, 9), u = H.ri(1, 9), ans = th * 1000 + t * 10 + u;
      return H.mkQ(1, 'Oblicz: ' + (th * 1000) + ' + ' + (t * 10) + ' + ' + u + ' =',
        String(ans), [String(th * 1000 + t * 100 + u), String(th * 100 + t * 10 + u), String(ans + 100)],
        'Na miejscu setek brak cyfry, więc wpisujemy 0; razem otrzymujemy ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四位數大小比較
      var th = H.ri(3, 8), a = th * 1000 + 890, b = th * 1000 + 901;
      return H.mkQ(1, 'Porównaj „ ' + a + '” i „ ' + b + '”, która z nich jest większa?',
        String(b), [String(a), 'Są równe', 'Nie można porównać'],
        'Cyfry tysięcy są równe, w rzędzie setek 9 > 8, więc ' + b + ' jest większa.', { mode: 'mc' });
    },
    function () { // T09 每 500 一數
      var start = H.pick([1500, 2000, 3500, 4000]);
      return H.mkQ(1, 'Licz zgodnie z regułą rosnąco: ' + start + ', ' + (start + 500) + ', ' + (start + 1000) + ', □. Jaką liczbę należy wpisać w □?',
        String(start + 1500), [String(start + 1050), String(start + 2000), String(start + 1100)],
        'Dodawaj po 500 za każdym razem: ' + (start + 1000) + ' + 500 = ' + (start + 1500) + '。', { mode: 'fill' });
    },
    function () { // T10 1000 等於多少個 100／200／500
      var unit = H.pick([100, 200, 250, 500]), cnt = 1000 / unit;
      return H.mkQ(1, 'Ile „ ' + unit + '” daje razem dokładnie 1 000?',
        cnt + ' szt.', [(cnt * 2) + ' szt.', (cnt + 1) + ' szt.', (cnt === 10 ? 100 : 10) + ' szt.'],
        unit + ' × ' + cnt + ' = 1 000。', { mode: 'fill' });
    },
    function () { // T11 最大四位數與最小四位數
      return H.mkQ(1, 'O ile „najmniejsza liczba czterocyfrowa” jest większa od „największej liczby trzycyfrowej”?',
        '1', ['10', '100', '1 000'],
        '1 000 − 999 = 1。', { mode: 'fill' });
    },
    function () { // T12 由幾個一千和幾個十組成
      var th = H.ri(3, 8), t = H.ri(2, 9), ans = th * 1000 + t * 10;
      return H.mkQ(1, 'ma dokładnie tyle prostych boków: ' + th + ' tys. i ' + t + ' dziesiątek — jaka to liczba?',
        String(ans), [String(th * 1000 + t * 100), String(th * 1000 + t), String(th * 100 + t * 10)],
        (th * 1000) + ' + ' + (t * 10) + ' = ' + ans + ' (na miejscu setek i jedności wpisujemy 0).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個四位數「一個零都不用讀」？
      return H.mkQ(2, 'Która z poniższych liczb czterocyfrowych przy czytaniu po chińsku 【nie wymaga wypowiedzenia żadnego „zero”】?',
        '3 400', ['3 040', '3 404', '3 004'],
        'W liczbie 3 400 oba zera są na końcu i ich nie czytamy („trzy tysiące czterysta”); pozostałe trzy liczby mają 0 w środku, gdzie po chińsku czyta się „zero”!',
        { mode: 'mc', trap: 'Końcowych zer się nie czyta, środkowe zero się czyta' });
    },
    function () { // T14 [陷阱] 數字卡含 0 組最小四位數（0 不可放千位！）
      return H.mkQ(2, 'Używając każdej z kart z cyframi „0, 3, 6, 8” po jednym razie, ułóż 【najmniejszą liczbę czterocyfrową】. Jaki jest wynik?',
        '3 068', ['0 368', '3 608', '3 680'],
        'Na miejscu tysięcy nie może stać 0, więc najpierw stawiamy najmniejszą niezerową cyfrę 3, potem na miejscu setek 0, a pozostałe rosnąco — otrzymujemy 3 068!',
        { mode: 'fill', trap: 'W najmniejszej liczbie czterocyfrowej cyfra tysięcy nie może być równa 0' });
    },
    function () { // T15 [陷阱] 數字卡組最大四位雙數
      return H.mkQ(2, 'Używając każdej z kart z cyframi „1, 4, 7, 9” po jednym razie, ułóż 【największą czterocyfrową liczbę parzystą】. Jaki jest wynik?',
        '9 714', ['9 741', '9 471', '7 914'],
        'Liczba parzysta musi mieć na końcu cyfrę parzystą 4, a pozostałe 9, 7, 1 układamy malejąco od lewej, co daje 9 714 (9 741 jest nieparzyste!).',
        { mode: 'fill', trap: 'Największa liczba parzysta musi mieć parzystą cyfrę jedności' });
    },
    function () { // T16 [陷阱] 跨千位倒數（如 5002 倒數 4 個數 ＝ 4998！）
      var th = H.ri(3, 8), start = th * 1000 + 2, ans = start - 4;
      return H.mkQ(2, 'Zaczynając od „ ' + start + '”, odliczając w dół po 1 cztery razy, na jakiej liczbie się zatrzymamy?',
        String(ans), [String((th - 1) * 1000 + 989), String(th * 1000 - 2 + 100), String(start + 4)],
        start + ' → ' + (start - 1) + ' → ' + (th * 1000) + ' → ' + (th * 1000 - 1) + ' → ' + ans + '。',
        { mode: 'fill', trap: 'Odliczanie w dół przez próg tysiąca z kolejnymi pożyczkami' });
    },
    function () { // T17 [陷阱] 四位數排序（由小至大，全對才給分）
      return H.mkQ(2, 'Uporządkuj liczby „4 080, 4 008, 4 800, 4 088” 【od najmniejszej do największej】 (punkty tylko za całą poprawną kolejność):',
        '4 008 ＜ 4 080 ＜ 4 088 ＜ 4 800',
        ['4 080 ＜ 4 008 ＜ 4 088 ＜ 4 800', '4 008 ＜ 4 088 ＜ 4 080 ＜ 4 800', '4 800 ＞ 4 088 ＞ 4 080 ＞ 4 008'],
        'Porównaj najpierw setki, potem dziesiątki i jedności: 4 008 < 4 080 < 4 088 < 4 800.',
        { mode: 'mc', trap: 'Porządkowanie liczb czterocyfrowych z wieloma zerami' });
    },
    function () { // T18 [陷阱] 某數裏面共有多少個「100」（如 3 400 有 34 個 100！）
      var h = H.ri(23, 68), num = h * 100;
      return H.mkQ(2, 'Policz przy elemencie „ ' + num + '” zawiera 【łącznie】 ile setek („100”)?',
        h + ' szt.', [(h % 10) + ' szt.', Math.floor(h / 10) + ' szt.', (h * 10) + ' szt.'],
        'Każdy 1 000 ma 10 setek (100), więc ' + num + ' zawiera łącznie ' + h + ' setek (nie patrz tylko na cyfrę setek!).',
        { mode: 'fill', trap: 'Patrzenie tylko na cyfrę setek z pominięciem setek zawartych w tysiącach' });
    },
    function () { // T19 [高階] 算柱放 5 粒珠表示最大與最小四位數之差
      return H.mkQ(3, '(Zadanie na myślenie) Na czteroprętowym liczydle (tysiące, setki, dziesiątki, jedności) umieszczamy wszystkie 【5 koralików】. Jaką „największą liczbę czterocyfrową” i „najmniejszą liczbę czterocyfrową” można w ten sposób przedstawić?',
        'Największa: 5 000, najmniejsza: 1 004', ['Największa: 5 000, najmniejsza: 1 040', 'Największa: 5 555, najmniejsza: 1 004', 'Największa: 4 100, najmniejsza: 1 004'],
        'Wszystkie na tysiącach dają największą 5 000; 1 koralik na tysiącach i pozostałe 4 na jednościach dają najmniejszą 1 004!',
        { mode: 'mc', trap: 'Tworzenie największej i najmniejszej liczby czterocyfrowej przy ustalonej liczbie koralików' });
    },
    function () { // T20 [高階] 四張數字卡組最接近 6000 的數
      return H.mkQ(3, '(Zadanie na myślenie) Używając każdej z kart z cyframi „1, 5, 8, 9” po jednym razie, ułóż liczbę czterocyfrową 【najbliższą 6 000】. Jaki jest wynik?',
        '5 981', ['5 891', '8 159', '5 918'],
        '5 981 różni się od 6 000 tylko o 19 — to najbliższa 6 000 ze wszystkich możliwości!',
        { mode: 'mc', trap: 'Aby być najbliżej 6000, użyj 59XX i jak najbardziej ją powiększ' });
    }
  ];

  // =========================================================================
  // 08. MATH-P2-08-METER：米（m）與厘米（cm）換算（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-08-METER'] = [
    function () { // T01 米化厘米（1 m ＝ 100 cm）
      var m = H.ri(2, 9);
      return H.mkQ(1, m + ' m (metrów) — ile to cm (centymetrów)?',
        (m * 100) + ' cm', [(m * 10) + ' cm', (m * 1000) + ' cm', m + ' cm'],
        '1 m = 100 cm, więc ' + m + ' m = ' + (m * 100) + ' cm。', { mode: 'fill' });
    },
    function () { // T02 厘米化米（整百）
      var m = H.ri(3, 9);
      return H.mkQ(1, (m * 100) + ' cm to ile m?',
        m + ' m', [(m * 10) + ' m', (m * 100) + ' m', (m + 1) + ' m'],
        'Każde 100 cm to 1 m, więc ' + (m * 100) + ' cm = ' + m + ' m.', { mode: 'fill' });
    },
    function () { // T03 複名數化厘米（X m Y cm）
      var m = H.ri(1, 5), cm = H.ri(15, 85), tot = m * 100 + cm;
      return H.mkQ(1, '"' + m + ' m ' + cm + ' cm” — ile to cm?',
        tot + ' cm', [(m * 10 + cm) + ' cm', (m + cm) + ' cm', (tot + 10) + ' cm'],
        m + ' m = ' + (m * 100) + ' cm, plus ' + cm + ' cm = ' + tot + ' cm.', { mode: 'fill' });
    },
    function () { // T04 厘米化複名數（m 和 cm）
      var m = H.ri(2, 6), cm = H.ri(12, 88), tot = m * 100 + cm;
      return H.mkQ(1, tot + ' cm — ile to metrów i centymetrów?',
        m + ' m ' + cm + ' cm', [cm + ' m ' + m + ' cm', (m * 10) + ' m ' + cm + ' cm', (m + 1) + ' m ' + cm + ' cm'],
        tot + ' cm = ' + (m * 100) + ' cm + ' + cm + ' cm = ' + m + ' m ' + cm + ' cm.', { mode: 'mc' });
    },
    function () { // T05 選擇合適長度單位（米或厘米）
      var pack = H.pick([
        ['Długość ołówka (ok. 16 jednostek)', 'centymetr (cm)', 'metr (m)', 'gram (g)', 'litr (L)'],
        ['Długość tablicy szkolnej (ok. 4 jednostki)', 'metr (m)', 'centymetr (cm)', 'kilogram (kg)', 'mililitr (mL)'],
        ['Wysokość autobusu piętrowego (ok. 4 jednostki)', 'metr (m)', 'centymetr (cm)', 'gram (g)', 'minuta'],
        ['Szerokość książki z bajkami (ok. 18 jednostek)', 'centymetr (cm)', 'metr (m)', 'kilogram (kg)', 'godz.']
      ]);
      return H.mkQ(1, '"' + pack[0] + '”, która jednostka długości najlepiej pasuje w nawiasie?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Do krótszych przedmiotów używamy centymetrów (cm); do tablicy, autobusu, masztu i basenu – metrów (m).', { mode: 'mc' });
    },
    function () { // T06 半米等於多少厘米
      return H.mkQ(1, 'Ile centymetrów to „pół metra”?',
        '50 cm', ['5 cm', '500 cm', '10 cm'],
        '1 m = 100 cm, pół metra = 100 ÷ 2 = 50 cm.', { mode: 'fill' });
    },
    function () { // T07 兩段繩子相加（厘米進位成米）
      var a = H.pick([60, 70, 80]), b = H.pick([50, 60, 70]), tot = a + b;
      return H.mkQ(1, 'Czerwony sznurek ma długość ' + a + ' cm, a niebieski sznurek ma ' + b + ' cm. Ile metrów i centymetrów mają oba sznurki razem?',
        '1 m ' + (tot - 100) + ' cm', ['1 m ' + tot + ' cm', '2 m ' + (tot - 100) + ' cm', (tot - 100) + ' cm'],
        a + ' + ' + b + ' = ' + tot + ' cm = 1 m ' + (tot - 100) + ' cm.', { mode: 'mc' });
    },
    function () { // T08 1 米減去若干厘米
      var cut = H.ri(25, 78), rem = 100 - cut;
      return H.mkQ(1, 'Ze wstążki o długości 1 m odcięto ' + cut + ' cm. Ile centymetrów zostało?',
        rem + ' cm', [(cut - 1) + ' cm', (rem + 10) + ' cm', (100 + cut) + ' cm'],
        '1 m = 100 cm; 100 - ' + cut + ' = ' + rem + ' cm.', { mode: 'fill' });
    },
    function () { // T09 身高比較（1 米 35 厘米 vs 128 厘米）
      var h1 = 135, h2 = 128, diff = h1 - h2;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' ma 1 m 35 cm wzrostu, a ' + p[1] + ' ma 128 cm wzrostu. Kto jest wyższy i o ile centymetrów?',
        p[0] + ' jest wyższy(a) o ' + diff + ' cm', [p[1] + ' jest wyższy(a) o ' + diff + ' cm', p[0] + ' jest wyższy(a) o 17 cm', 'Oboje mają taki sam wzrost'],
        '1 m 35 cm = 135 cm > 128 cm, różnica to 135 - 128 = ' + diff + ' cm.', { mode: 'mc' });
    },
    function () { // T10 量度工具配對（米尺／滾輪／軟尺）
      return H.mkQ(1, 'Który przyrząd jest najwygodniejszy do zmierzenia długości bieżni na szkolnym boisku?',
        'Koło pomiarowe (lub długa miarka zwijana)', ['Krótka linijka 15 cm', 'Ekierka', 'Waga'],
        'Dłuższe odcinki najlepiej mierzyć kołem pomiarowym lub długą miarką zwijaną.', { mode: 'mc' });
    },
    function () { // T11 連續相加達 2 米
      var a = H.pick([60, 75, 85]), b = H.pick([55, 65, 75]), need = 200 - a - b;
      return H.mkQ(1, 'Sznurek A ma długość ' + a + ' cm, a sznurek B ma ' + b + ' cm. Jak długi (w cm) musi być sznurek C, aby wszystkie trzy miały razem dokładnie 2 m?',
        need + ' cm', [(100 - a > 0 ? 100 - a : need + 20) + ' cm', (a + b) + ' cm', (need + 100) + ' cm'],
        '2 m = 200 cm; 200 - ' + a + ' − ' + b + ' = ' + need + ' cm。', { mode: 'fill' });
    },
    function () { // T12 每步長 50 cm 走幾步是 3 米
      var m = H.pick([2, 3, 4]), steps = (m * 100) / 50;
      return H.mkQ(1, 'Jeden krok Janka ma 50 cm długości. Ile kroków musi zrobić, aby przejść dokładnie ' + m + ' m?',
        steps + ' kroków', [m + ' kroków', (steps * 2) + ' kroków', (steps + 1) + ' kroków'],
        m + ' m = ' + (m * 100) + ' cm; ' + (m * 100) + ' ÷ 50 = ' + steps + ' kroków.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 中間補零陷阱（2 米 5 厘米 ＝ 205 厘米，不是 25 厘米或 250 厘米！）
      var m = H.ri(2, 6), cm = H.ri(3, 9), tot = m * 100 + cm;
      return H.mkQ(2, '"' + m + ' m ' + cm + ' cm” – ile to centymetrów? (Uwaga: pamiętaj o zerze na miejscu dziesiątek!)',
        tot + ' cm', [(m * 10 + cm) + ' cm', (m * 100 + cm * 10) + ' cm', (m + cm) + ' cm'],
        m + ' m = ' + (m * 100) + ' cm, plus ' + cm + ' cm = ' + tot + ' cm (a nie ' + (m * 10 + cm) + ' ani ' + (m * 100 + cm * 10) + ' cm!).',
        { mode: 'fill', trap: 'Pominięcie zera na miejscu dziesiątek przy zamianie metrów na centymetry' });
    },
    function () { // T14 [陷阱] 比較「3 米 8 厘米」與「380 厘米」！
      var m = H.ri(2, 5), cm = H.ri(4, 9);
      var v1 = m * 100 + cm, v2 = m * 100 + cm * 10;
      return H.mkQ(2, 'Porównaj „ ' + m + ' m ' + cm + ' cm” i „ ' + v2 + ' cm” – który odcinek jest dłuższy?',
        v2 + ' cm jest dłuższy', ['Oba są równej długości', m + ' m ' + cm + ' cm jest dłuższy', 'Nie można porównać'],
        m + ' m ' + cm + ' cm = ' + v1 + ' cm < ' + v2 + ' cm!',
        { mode: 'mc', trap: 'Błędne zapisanie X m Y cm jako XY0 cm' });
    },
    function () { // T15 [陷阱] 混合單位排序（由短至長，全對才給分）
      return H.mkQ(2, 'Uporządkuj długości „2 m 5 cm, 250 cm, 198 cm, 3 m” od [NAJKRÓTSZEJ DO NAJDŁUŻSZEJ] (punkt tylko za całą poprawną kolejność):',
        '198 cm < 2 m 5 cm < 250 cm < 3 m',
        ['198 cm < 250 cm < 2 m 5 cm < 3 m', '2 m 5 cm < 198 cm < 250 cm < 3 m', '3 m < 250 cm < 2 m 5 cm < 198 cm'],
        'Po zamianie na centymetry: 198 cm < 205 cm < 250 cm < 300 cm.',
        { mode: 'mc', trap: 'Porządkowanie mieszanych jednostek (metrów i centymetrów)' });
    },
    function () { // T16 [陷阱] 單位不統一減法（2 米 － 65 厘米）
      var m = H.ri(2, 4), cut = H.ri(45, 85), rem = m * 100 - cut;
      return H.mkQ(2, 'Kawałek materiału ma długość ' + m + ' m. Odcięto ' + cut + ' cm na pracę plastyczną. Ile centymetrów zostało?',
        rem + ' cm', [(cut - m) + ' cm', (rem + 100) + ' cm', (m * 10 - cut > 0 ? m * 10 - cut : rem - 100) + ' cm'],
        m + ' m = ' + (m * 100) + ' cm; ' + (m * 100) + ' − ' + cut + ' = ' + rem + ' cm.',
        { mode: 'fill', trap: 'Odejmowanie metrów i centymetrów bez zamiany jednostek' });
    },
    function () { // T17 [陷阱] 逆向比較身高（「甲比乙矮 14 cm，知甲求乙」）
      var a = H.ri(115, 132), diff = H.ri(9, 16), b = a + diff;
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' wys. ' + a + ' cm i ma mniej wzrostu niż ' + p[1] + ' — jest „niższy(a)” o ' + diff + ' cm. ' + p[1] + ' ile ma cm wzrostu?',
        b + ' cm', [(a - diff) + ' cm', (b + 10) + ' cm', (a + 100) + ' cm'],
        p[0] + ' Skoro jest niższy(a), to ' + p[1] + ' ma więcej wzrostu — dodajemy: ' + a + ' + ' + diff + ' = ' + b + ' cm!',
        { mode: 'fill', trap: 'Odwrócone porównanie: przy słowie „niższy” trzeba dodać' });
    },
    function () { // T18 [陷阱] 50 厘米長紙條剪 3 次變 4 段？改用繩子對摺量度
      var half = H.ri(60, 85), full = half * 2;
      return H.mkQ(2, 'Sznurek złożono na pół na dwie równe części i zmierzono długość: ' + half + ' cm. Ile metrów i centymetrów miał ten sznurek na początku?',
        '1 m ' + (full - 100) + ' cm', [half + ' cm', '2 m ' + (full - 100) + ' cm', '1 m ' + half + ' cm'],
        'Początkowa długość = ' + half + ' + ' + half + ' = ' + full + ' cm = 1 m ' + (full - 100) + ' cm.',
        { mode: 'mc', trap: 'Obliczanie pierwotnej długości po złożeniu na pół i zamiana na m i cm' });
    },
    function () { // T19 [高階] 跳遠合共與 3 米比較（列式應用題）
      var j1 = 128, j2 = 135, tot = j1 + j2, rem = 300 - tot;
      return H.mkQ(3, '(Zadanie z obliczeniami) Kacper w pierwszym skoku skoczył 1 m 28 cm, a w drugim 1 m 35 cm. Ile centymetrów brakuje mu łącznie w obu skokach do 3 m?',
        rem + ' cm', [tot + ' cm', (rem + 100) + ' cm', (300 - j1) + ' cm'],
        'Oba skoki razem = 128 + 135 = 263 cm; do 300 cm brakuje 300 - 263 = ' + rem + ' cm.',
        { mode: 'word', trap: 'Zamiana jednostek złożonych na centymetry przed odejmowaniem' });
    },
    function () { // T20 [高階] 兩條木條重疊綁長求總長（扣重疊 15 cm）
      var a = 120, b = 110, ov = 15, ans = a + b - ov;
      return H.mkQ(3, '(Zadanie z obliczeniami) Związano razem kij bambusowy o długości 1 m 20 cm i kij o długości 1 m 10 cm. Zakładka pośrodku ma 15 cm. Jaka jest łączna długość związanego kija w centymetrach?',
        ans + ' cm', [(a + b) + ' cm', (a + b + ov) + ' cm', (a + b - 2 * ov) + ' cm'],
        '120 + 110 − 15 = ' + ans + ' cm (zakładkę odejmujemy tylko raz!).',
        { mode: 'word', trap: 'Łączenie z zakładką: długość zakładki odejmujemy jeden raz' });
    }
  ];

  // =========================================================================
  // 09. MATH-P2-09-TIME3：時、分與跨小時經過時間（20 種題型，附鐘面 SVG！）
  // =========================================================================
  B.P2['MATH-P2-09-TIME3'] = [
    function () { // T01 讀鐘面幾時幾分（5 分鐘刻度，附 SVG）
      var h = H.ri(2, 10), m = H.pick([10, 15, 20, 25, 35, 40, 45]);
      return H.mkQ(1, 'Spójrz na tarczę zegara na rysunku. Która jest godzina?',
        h + ' godz. ' + m + ' min', [(h + 1) + ' godz. ' + m + ' min', h + ' godz. ' + (m / 5) + ' min', Math.round(m / 5) + ' godz. ' + (h * 5) + ' min'],
        'Krótka wskazówka (godzinowa) minęła właśnie ' + h + ', a długa wskazówka (minutowa) wskazuje liczbę ' + (m / 5) + '(' + (m / 5) + ' × 5 = ' + m + ' min), więc jest ' + h + ' godz. ' + m + ' min.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T02 讀鐘面半點（X 時 30 分，附 SVG）
      var h = H.ri(1, 11);
      return H.mkQ(1, 'Spójrz na tarczę zegara na rysunku. Która jest godzina?',
        h + ' :30', [h + ' :06', (h + 1) + ' :30', '6: ' + (h * 5) + ' min'],
        'Wskazówka godzinowa jest dokładnie między ' + h + ' i ' + (h === 12 ? 1 : h + 1) + ' , a wskazówka minutowa wskazuje 6, więc jest ' + h + ' :30 (pół godziny po ' + h + ' ).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 30) });
    },
    function () { // T03 1 小時 ＝ 60 分鐘
      var hrs = H.ri(2, 4);
      return H.mkQ(1, hrs + ' godz. to ile minut?',
        (hrs * 60) + ' min', [(hrs * 100) + ' min', (hrs * 30) + ' min', (hrs + 60) + ' min'],
        '1 godz. = 60 min, ' + hrs + ' × 60 = ' + (hrs * 60) + ' min.', { mode: 'fill' });
    },
    function () { // T04 幾時幾分化作分鐘（如 1 小時 25 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, '„1 godz. ' + m + ' min” – ile to minut?',
        tot + ' min', [(100 + m) + ' min', (m + 1) + ' min', (tot + 10) + ' min'],
        '60 + ' + m + ' = ' + tot + ' min.', { mode: 'fill' });
    },
    function () { // T05 分鐘化小時和分鐘（如 85 分鐘）
      var m = H.ri(15, 45), tot = 60 + m;
      return H.mkQ(1, tot + ' min – ile to godzin i minut?',
        '1 godz. ' + m + ' min', ['1 godz. ' + (tot - 100 > 0 ? tot - 100 : m + 10) + ' min', '2 godz. ' + m + ' min', '1 godz. ' + (60 - m) + ' min'],
        tot + ' − 60 = ' + m + ', więc to 1 godz. ' + m + ' min.', { mode: 'mc' });
    },
    function () { // T06 分針走一大格是 5 分鐘
      var g = H.ri(3, 9);
      return H.mkQ(1, 'Wskazówka minutowa przesunęła się zgodnie z ruchem wskazówek zegara z liczby 12 na liczbę ' + g + '. Ile minut upłynęło?',
        (g * 5) + ' min', [g + ' min', (g * 10) + ' min', (g * 60) + ' min'],
        'Każda duża działka na tarczy to 5 min dla wskazówki minutowej; po przejściu ' + g + ' dużych działek = ' + g + ' × 5 = ' + (g * 5) + ' min.', { mode: 'fill' });
    },
    function () { // T07 同小時內經過時間
      var h = H.ri(8, 11), m1 = 10, m2 = H.pick([35, 45, 50]);
      return H.mkQ(1, 'Lekcja języka chińskiego zaczyna się o ' + h + ' godz. ' + m1 + ' min, a kończy o ' + h + ' godz. ' + m2 + ' min. Ile minut trwa ta lekcja?',
        (m2 - m1) + ' min', [(m2 + m1) + ' min', m2 + ' min', (m2 - m1 + 10) + ' min'],
        m2 + ' − ' + m1 + ' = ' + (m2 - m1) + ' min.', { mode: 'fill' });
    },
    function () { // T08 剛好過 1 小時（時針走 1 大格）
      var h = H.ri(2, 9), m = H.pick([15, 25, 40]);
      return H.mkQ(1, 'Jest godzina ' + h + ' godz. ' + m + ' min. Która będzie godzina za 1 godzinę?',
        (h + 1) + ' godz. ' + m + ' min', [h + ' godz. ' + (m + 1) + ' min', (h + 2) + ' godz. ' + m + ' min', (h + 1) + ' godz. ' + (m + 10) + ' min'],
        'Po upływie 1 godziny wskazówka godzinowa przesuwa się o 1 działkę, a minuty pozostają bez zmian: ' + (h + 1) + ' godz. ' + m + ' min.', { mode: 'mc' });
    },
    function () { // T09 半小時＝30 分鐘，一刻鐘＝15 分鐘
      return H.mkQ(1, 'Ile minut to odpowiednio „pół godziny” i „jedna godzina”?',
        '30 min i 60 min', ['50 min i 100 min', '15 min i 30 min', '20 min i 60 min'],
        '1 godz. = 60 min, pół godziny = 30 min.', { mode: 'mc' });
    },
    function () { // T10 推算結束時間（未跨整點）
      var h = H.ri(3, 8), m1 = 15, dur = H.pick([20, 30, 35]);
      return H.mkQ(1, 'Kreskówka zaczyna się o ' + h + ' godz. ' + m1 + ' min i trwa ' + dur + ' min. O której godzinie się kończy?',
        h + ' godz. ' + (m1 + dur) + ' min', [(h + 1) + ' godz. ' + (m1 + dur) + ' min', h + ' godz. ' + dur + ' min', h + ' godz. ' + (m1 + dur - 10) + ' min'],
        m1 + ' + ' + dur + ' = ' + (m1 + dur) + ' min, więc jest ' + h + ' godz. ' + (m1 + dur) + ' min.', { mode: 'mc' });
    },
    function () { // T11 分針走一圈，時針走幾大格？
      return H.mkQ(1, 'Gdy wskazówka minutowa wykona na tarczy „1 pełny obrót” zgodnie z ruchem wskazówek zegara, o ile dużych działek przesunie się wskazówka godzinowa?',
        '1 duża działka (1 godzina)', ['5 dużych działek', '12 dużych działek', '60 dużych działek'],
        '1 obrót wskazówki minutowej = 60 min = 1 godzina, więc wskazówka godzinowa przesuwa się dokładnie o 1 dużą działkę.', { mode: 'mc' });
    },
    function () { // T12 讀準 1 分鐘細刻度（如 3 時 17 分，附 SVG）
      var h = H.ri(2, 9), m = H.pick([12, 23, 38, 42]);
      return H.mkQ(1, 'Spójrz na tarczę zegara na rysunku. Która godzina jest najdokładniejsza?',
        h + ' godz. ' + m + ' min', [(h + 1) + ' godz. ' + m + ' min', h + ' godz. ' + (m + 5) + ' min', h + ' godz. ' + (m - 5) + ' min'],
        'Wskazówka godzinowa minęła właśnie ' + h + ', a wskazówka minutowa przekroczyła ' + (Math.floor(m / 5) * 5) + ' min o ' + (m % 5) + ' małych działek, czyli ' + h + ' godz. ' + m + ' min.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T13 [陷阱] 快到整點鐘面！（如 3 時 55 分，時針很接近 4，易錯讀成 4 時 55 分！附 SVG）
      var h = H.ri(2, 9), m = 55;
      return H.mkQ(2, 'Spójrz na tarczę zegara na rysunku. Która jest godzina? (Częsta pułapka: uważaj, krótka wskazówka nie doszła jeszcze do ' + (h + 1) + '!)',
        h + ' :55', [(h + 1) + ' :55', (h + 1) + ' :11', h + ' :11'],
        'Wskazówka minutowa wskazuje 11 (55 min) i zbliża się pełna godzina; krótka wskazówka jest bardzo blisko ' + (h + 1) + ' , ale jeszcze nie minęła ' + (h + 1) + ', więc nadal jest ' + h + ' :55!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Przy 55 minutach wskazówka godzinowa jest blisko następnej godziny — łatwo odczytać o 1 godzinę za dużo' });
    },
    function () { // T14 [陷阱] 跨小時經過時間（如 9:40 到 10:15 ＝ 35 分鐘！）
      var h = H.ri(8, 10), m1 = 40, m2 = 15;
      return H.mkQ(2, 'Czas na bajkę trwa od ' + h + ' :40 do ' + (h + 1) + ' :15. Ile minut trwa? (Przekroczenie pełnej godziny!)',
        '35 min', ['25 min', '55 min', '75 min'],
        'Liczenie etapami przez pełną godzinę: ' + h + ':40 → ' + (h + 1) + ':00 to 20 min; ' + (h + 1) + ':00 → ' + (h + 1) + ':15 to 15 min; razem 20 + 15 = 35 min!',
        { mode: 'fill', trap: 'Przy przekroczeniu pełnej godziny nie wolno po prostu odejmować mniejszej liczby minut od większej' });
    },
    function () { // T15 [陷阱] 推算結束時間（跨過整點進位：60 分進 1 小時！）
      var h = H.ri(2, 8), m1 = 45, dur = 35; // 45+35 = 80 分 = 1 小時 20 分 -> (h+1) 時 20 分
      return H.mkQ(2, 'Zajęcia plastyczne zaczynają się o ' + h + ' :45 — o tej godzinie zaczynają się zajęcia, które trwają 35 minut. O której godzinie się skończą?',
        (h + 1) + ' :20', [h + ' :80', (h + 1) + ' :10', (h + 1) + ' :35'],
        '45 + 35 = 80 min = 1 godz. 20 min, po zamianie otrzymujemy ' + (h + 1) + ' :20!',
        { mode: 'mc', trap: '60 minut to 1 godzina (nie 100)' });
    },
    function () { // T16 [陷阱] 倒推開始時間（退位借 60 分鐘！）
      var h = H.ri(4, 10), m2 = 10, dur = 30; // (h-1) 時 40 分
      return H.mkQ(2, 'Autobus przyjeżdża na przystanek końcowy o ' + h + ' :10, a cała podróż trwała 30 minut. O której godzinie autobus odjechał?',
        (h - 1) + ' :40', [h + ' :40', (h - 1) + ' :20', (h - 1) + ' :80'],
        'Od 10 minut nie można odjąć 30 minut, więc pożyczamy 1 godzinę (60 minut): ' + (h - 1) + ' godz. 70 min - 30 min = ' + (h - 1) + ' :40!',
        { mode: 'mc', trap: 'Cofanie czasu przez pełną godzinę — zamiana 1 godz. na 60 min' });
    },
    function () { // T17 [陷阱] 鐘面快了／慢了幾分鐘求正確時間（附 SVG）
      var h = H.ri(3, 8), m = 25;
      return H.mkQ(2, 'Zegar ścienny na rysunku spieszy się o 10 minut. Która jest teraz prawidłowa godzina?',
        h + ' :15', [h + ' :35', (h - 1) + ' :15', h + ' :25'],
        'Tarcza pokazuje ' + h + ' :25. Ponieważ zegar „spieszy się” o 10 minut, aby obliczyć prawidłową godzinę, trzeba odjąć 10 minut: ' + h + ' :15 (nie dodawaj!).',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m), trap: 'Gdy zegar się spieszy, aby uzyskać prawidłowy czas, należy odjąć' });
    },
    function () { // T18 [陷阱] 比較誰做功課用時較少（1 小時 10 分 vs 75 分鐘）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(2, p[0] + ' – czas nauki to 1 godzina i 10 minut, a ' + p[1] + ' – 75 minut. Kto uczył się dłużej i o ile minut?',
        p[1] + ' – dłużej o 5 minut', [p[0] + ' – dłużej o 35 minut', p[1] + ' – dłużej o 65 minut', 'Tyle samo czasu'],
        '1 godz. 10 min = 60 + 10 = 70 minut < 75 minut, więc ' + p[1] + ' – dłużej o 75 - 70 = 5 minut.',
        { mode: 'mc', trap: 'Błędne uznanie 1 godz. 10 min za 110 minut' });
    },
    function () { // T19 [高階] 兩節課加小息總時間（應用題）
      return H.mkQ(3, '(Zadanie tekstowe) Pierwsza lekcja zaczyna się o 8:30 rano i trwa 35 minut. Po niej następuje 15-minutowa przerwa, a następnie druga lekcja (35 minut). O której godzinie kończy się druga lekcja?',
        '9:55', ['9:40', '10:05', '9:15'],
        'Łączny czas = 35 + 15 + 35 = 85 minut = 1 godzina 25 minut; 8:30 + 1 godz. 25 min = 9:55!',
        { mode: 'word', trap: 'Dodawanie trzech odcinków czasu z zamianą minut na godziny' });
    },
    function () { // T20 [高階] 跨越多小時＋分鐘計算（8:45 到 11:20）
      return H.mkQ(3, '(Zadanie tekstowe) Zwiedzanie muzeum nauki rozpoczęło się o 8:45 przed południem i zakończyło o 11:20 przed południem. Ile godzin i ile minut trwało zwiedzanie?',
        '2 godziny 35 minut', ['3 godziny 25 minut', '2 godziny 25 minut', '3 godziny 35 minut'],
        '8:45 → 10:45 to 2 godziny; 10:45 → 11:20 to 35 minut; razem 2 godziny 35 minut!',
        { mode: 'word', trap: 'Obliczanie upływu czasu przez dwie godziny z pożyczaniem minut' });
    }
  ];

  // =========================================================================
  // 10. MATH-P2-10-AMPM：上午（a.m.）、下午（p.m.）與一天 24 小時（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-10-AMPM'] = [
    function () { // T01 上午／下午英文縮寫對應
      return H.mkQ(1, 'Jaką porę dnia oznaczają angielskie skróty „a.m.” i „p.m.”?',
        'a.m. oznacza przed południem, p.m. oznacza po południu',
        ['a.m. oznacza po południu, p.m. oznacza przed południem', 'Oba oznaczają poranek', 'a.m. oznacza wieczór, p.m. oznacza południe'],
        'Przed południem (od północy do południa) używamy a.m.; po południu (od południa do północy) używamy p.m.', { mode: 'mc' });
    },
    function () { // T02 生活作息配對上午／下午（吃早餐）
      return H.mkQ(1, 'Janek codziennie o 7:30 rano je śniadanie przed wyjściem do szkoły. Jak zapisać tę godzinę?',
        '7:30 a.m. (7:30 przed południem)', ['7:30 p.m. (7:30 po południu)', '19:30 a.m.', '7:30 po południu'],
        'Poranek należy do pory przedpołudniowej (a.m.).', { mode: 'mc' });
    },
    function () { // T03 生活作息配對上午／下午（吃晚飯）
      return H.mkQ(1, 'Rodzina je kolację o 7 wieczorem. Jak zapisać tę godzinę w systemie 12-godzinnym?',
        '7:00 p.m. (7:00 po południu)', ['7:00 a.m. (7:00 przed południem)', '7:00 przed południem', '7:00 noon'],
        'Czas od południa (12:00) do północy należy do p.m., więc godzinę 7 wieczorem zapisujemy jako 7:00 p.m.', { mode: 'mc' });
    },
    function () { // T04 一天共有 24 小時（時針轉 2 圈）
      return H.mkQ(1, 'Ile godzin ma jedna doba (dzień)? Ile pełnych obrotów wykona wskazówka godzinowa na tarczy zegara?',
        '24 godziny, 2 obroty', ['12 godzin, 1 obrót', '24 godziny, 1 obrót', '60 godzin, 2 obroty'],
        '12 godzin przed południem + 12 godzin po południu = 24 godziny, wskazówka godzinowa wykonuje 2 pełne obroty.', { mode: 'mc' });
    },
    function () { // T05 兩日共有多少小時
      var d = H.pick([2, 3]);
      return H.mkQ(1, d + ' dni — ile to łącznie godzin?',
        (d * 24) + ' godz.', [(d * 12) + ' godz.', (d * 60) + ' godz.', (d + 24) + ' godz.'],
        '1 dzień = 24 godziny, więc ' + d + ' dni = ' + d + ' × 24 = ' + (d * 24) + ' godz.', { mode: 'fill' });
    },
    function () { // T06 辨認一天之中最早的時刻
      return H.mkQ(1, 'Która z poniższych godzin tego samego dnia jest najwcześniejsza?',
        '8:15 a.m.', ['9:00 a.m.', '1:30 p.m.', '7:45 p.m.'],
        'Przed południem (a.m.) jest wcześniej niż po południu (p.m.), więc 8:15 a.m. jest najwcześniej.', { mode: 'mc' });
    },
    function () { // T07 辨認一天之中最遲的時刻
      return H.mkQ(1, 'Która z poniższych godzin tego samego dnia jest najpóźniejsza?',
        '10:20 p.m.', ['11:50 a.m.', '4:30 p.m.', '8:40 p.m.'],
        'Godzina 10:20 p.m. wieczorem jest najbliżej północy, więc jest najpóźniejsza.', { mode: 'mc' });
    },
    function () { // T08 鐘面加情境讀出 a.m. / p.m.（附 SVG）
      var h = 3, m = 45;
      return H.mkQ(1, 'Po lekcjach Zosia patrzy na zegar ścienny na rysunku przed odrabianiem lekcji. Jak należy zapisać tę godzinę?',
        '3:45 p.m. (3:45 po południu)', ['3:45 a.m. (3:45 przed południem)', '4:45 p.m.', '3:09 p.m.'],
        'Czas po lekcjach to popołudnie (p.m.), zegar wskazuje 3:45, czyli 3:45 p.m.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, m) });
    },
    function () { // T09 上午經過幾小時仍在上午
      var h = H.ri(7, 9), add = 2;
      return H.mkQ(1, 'Biblioteka otwiera się przed południem o godzinie ' + h + ' :00. Która godzina będzie po ' + add + ' godz.?',
        'przed południem, godz. ' + (h + add) + ' :00', ['po południu, godz. ' + (h + add) + ' :00', 'przed południem, godz. ' + (h + add + 1) + ' :00', 'przed południem, godz. ' + (h - add) + ' :00'],
        h + ' + ' + add + ' = ' + (h + add) + ', to wciąż przed godziną 12:00 w południe, czyli przed południem, godz. ' + (h + add) + ' :00.', { mode: 'mc' });
    },
    function () { // T10 下午經過幾小時仍在下午
      var h = H.ri(2, 6), add = 3;
      return H.mkQ(1, 'po południu, godz. ' + h + ' :00 rozpoczyna się trening pływania. Która godzina będzie za ' + add + ' godz.?',
        'po południu, godz. ' + (h + add) + ' :00', ['przed południem, godz. ' + (h + add) + ' :00', 'po południu, godz. ' + (h + add + 1) + ' :00', 'po południu, godz. ' + (h + 1) + ' :00'],
        'po południu, godz. ' + (h + add) + ' :00.', { mode: 'mc' });
    },
    function () { // T11 半日等於多少小時
      return H.mkQ(1, 'Ile godzin trwa „pół dnia” (pół doby)?',
        '12 godzin', ['6 godzin', '24 godziny', '30 godzin'],
        '1 doba = 24 godziny, pół doby = 24 ÷ 2 = 12 godzin.', { mode: 'fill' });
    },
    function () { // T12 判斷「午夜」與「正午」
      return H.mkQ(1, 'O której godzinie rozpoczyna się nowy dzień?',
        '12:00 w nocy (północ)', ['12:00 w południe', '6:00 rano (wschód słońca)', '6:00 po południu (zachód słońca)'],
        'Każdy dzień zaczyna się o północy (12:00 w nocy) i kończy następnej nocy o północy (łącznie 24 godziny).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 正午 12:30 是「下午（p.m.）」！（頭號香港必考大伏！）
      return H.mkQ(2, 'W porze obiadu w południe zegar wskazuje 12:30. Czy należy to zapisać jako „przed południem (a.m.)”, czy „po południu (p.m.)”?',
        '12:30 po południu (12:30 p.m.)', ['12:30 przed południem (12:30 a.m.)', 'Ani przed południem, ani po południu', '1:30 po południu'],
        'Po godzinie 12:00 w południe zaczyna się popołudnie! Godzinę 12:30 w dzień zapisujemy jako 12:30 p.m. (po południu); 12:30 a.m. to środek nocy!',
        { mode: 'mc', trap: 'Błędny zapis 12:30 w południe jako a.m.' });
    },
    function () { // T14 [陷阱] 深夜凌晨 12:15 是「上午（a.m.）」！
      return H.mkQ(2, 'Głęboką nocą, gdy wszyscy już śpią, jest 15 minut po północy (12:15). Czy zapisać to jako „a.m.”, czy „p.m.”?',
        '12:15 a.m. (12:15 przed południem)', ['12:15 p.m. (12:15 po południu)', '1:15 p.m.', '12:15 noon'],
        'Północ (12:00) to początek nowego dnia, więc 15 minut po północy to 12:15 a.m. (12:15 przed południem)!',
        { mode: 'mc', trap: 'Błędny zapis 12:15 w nocy jako p.m.' });
    },
    function () { // T15 [陷阱] 跨越正午（上午 10 時過 4 小時 ＝ 下午 2 時！）
      var h = H.ri(9, 11), add = 4, end = (h + add) - 12;
      return H.mkQ(2, 'Teraz jest przed południem, godz. ' + h + ' :00. Która będzie godzina za ' + add + ' godz.? (Uwaga na przekroczenie południa!)',
        'po południu, godz. ' + end + ' :00', ['przed południem, godz. ' + end + ' :00', 'po południu, godz. ' + (h + add) + ' :00', 'przed południem, godz. ' + (h + add) + ' :00'],
        'Od godz. ' + h + ' :00 przed południem do 12:00 w południe jest ' + (12 - h) + ' godz.; dodając jeszcze ' + end + ' godz., przechodzimy na popołudnie — czyli po południu, godz. ' + end + ' :00!',
        { mode: 'mc', trap: 'Zapomnienie o zmianie przedpołudnia na popołudnie po przekroczeniu 12:00' });
    },
    function () { // T16 [陷阱] 上午與下午相隔時間（上午 10 時至下午 3 時 ＝ 5 小時！）
      var h1 = H.ri(9, 11), h2 = H.ri(2, 5), diff = (12 - h1) + h2;
      return H.mkQ(2, 'Sklep jest otwarty od godz. ' + h1 + ' :00 przed południem do godz. ' + h2 + ' :00 po południu. Ile łącznie godzin jest otwarty?',
        diff + ' godz.', [Math.abs(h1 - h2) + ' godz.', (diff + 1) + ' godz.', (diff - 1) + ' godz.'],
        'przed południem, godz. ' + h1 + ' :00 do 12:00 w południe jest ' + (12 - h1) + ' godz., a od 12:00 w południe do popołudniowej godz. ' + h2 + ' :00 jest ' + h2 + ' godz., czyli razem ' + diff + ' godz. (nie można liczyć: ' + h1 + ' − ' + h2 + '!)。',
        { mode: 'fill', trap: 'Przy obliczaniu upływu czasu przez południe nie wolno bezpośrednio odejmować obu liczb' });
    },
    function () { // T17 [陷阱] 同一天四個時間排序（含 12:30 a.m. 與 12:30 p.m.！全對才給分）
      return H.mkQ(2, 'Uporządkuj cztery godziny tego samego dnia: „12:30 p.m., 9:00 a.m., 12:30 a.m., 3:00 p.m.” od najwcześniejszej do najpóźniejszej (punkt za pełną poprawność):',
        '12:30 a.m. → 9:00 a.m. → 12:30 p.m. → 3:00 p.m.',
        ['9:00 a.m. → 12:30 a.m. → 12:30 p.m. → 3:00 p.m.',
         '9:00 a.m. → 12:30 p.m. → 3:00 p.m. → 12:30 a.m.',
         '12:30 a.m. → 12:30 p.m. → 9:00 a.m. → 3:00 p.m.'],
        '12:30 a.m. w nocy jest najwcześniej! Następnie 9:00 a.m., 12:30 p.m. w południe i na końcu 3:00 p.m.',
        { mode: 'mc', trap: '12:30 a.m. to najwcześniejsza godzina w ciągu dnia' });
    },
    function () { // T18 [陷阱] 剛好過 12 小時（上午變下午、下午變上午）
      var h = H.ri(3, 9);
      return H.mkQ(2, 'Od godziny „ ' + h + ' :00 przed południem” po upływie dokładnie 12 godzin która będzie godzina?',
        'po południu, godz. ' + h + ' :00', ['przed południem, godz. ' + h + ' :00', 'następnego dnia w nocy, godz. ' + h + ' :00', '12:00 po południu'],
        'Po 12 godzinach pora przedpołudniowa zmienia się dokładnie na tę samą godzinę po południu: po południu, godz. ' + h + ' :00!',
        { mode: 'mc', trap: 'Po upływie 12 godzin liczba na zegarze się nie zmienia, ale a.m. i p.m. zamieniają się miejscami' });
    },
    function () { // T19 [高階] 跨午夜睡眠時數（晚上 9 時至翌日早上 7 時）
      var bed = H.pick([9, 10]), wake = H.pick([6, 7]);
      var hrs = (12 - bed) + wake;
      return H.mkQ(3, '(Zadanie tekstowe) Hanna poszła spać wieczorem o ' + bed + ' :00 (' + bed + ':00 p.m.), a wstała następnego dnia rano o ' + wake + ' :00 (' + wake + ':00 a.m.). Ile łącznie godzin spała?',
        hrs + ' godz.', [Math.abs(bed - wake) + ' godz.', (hrs + 2) + ' godz.', (hrs - 1) + ' godz.'],
        'Wieczorem od godz. ' + bed + ' :00 do północy (12:00) jest ' + (12 - bed) + ' godz., a od północy do porannej godz. ' + wake + ' :00 jest ' + wake + ' godz., czyli razem ' + hrs + ' godz.!',
        { mode: 'word', trap: 'Obliczanie czasu snu przez północ przez dodawanie dwóch odcinków' });
    },
    function () { // T20 [高階] 跨中午＋分鐘營業總時長（上午 10:30 至下午 2:00）
      return H.mkQ(3, '(Zadanie tekstowe) Wystawa jest otwarta od 10:30 przed południem do 2:00 po południu. Ile godzin i ile minut jest otwarta?',
        '3 godziny 30 minut', ['4 godziny 30 minut', '8 godziny 30 minut', '2 godziny 30 minut'],
        '10:30 a.m. → 12:00 (południe) = 1 godzina 30 minut; plus 12:00 → 2:00 p.m. = 2 godziny; razem 3 godziny 30 minut!',
        { mode: 'word', trap: 'Łączny czas otwarcia przez południe z połówką godziny' });
    }
  ];

  // =========================================================================
  // 11. MATH-P2-11-NOTES：香港紙幣、小數價錢牌與找贖（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-11-NOTES'] = [
    function () { // T01 認識香港法定紙幣面值
      return H.mkQ(1, 'Który z poniższych nominałów jest prawnym „banknotem” w obiegu w Hongkongu?',
        '50 dol.', ['5 dolarów', '2 dolary', '30 dol.'],
        'Nominały banknotów w Hongkongu to 10, 20, 50, 100, 500 i 1000 dol.; 5 dol. i 2 dol. to monety, a banknotu 30 dol. nie ma.', { mode: 'mc' });
    },
    function () { // T02 一張大紙幣換小紙幣（100 元換 20 元／50 元）
      var pack = H.pick([[100, 20, 5], [100, 50, 2], [50, 10, 5], [500, 100, 5], [1000, 500, 2]]);
      return H.mkQ(1, '1 banknot o nominale ' + pack[0] + ' dol. — na ile dokładnie banknotów o nominale ' + pack[1] + ' dol. można go rozmienić?',
        pack[2] + ' naklejek', [(pack[2] * 2) + ' naklejek', (pack[2] + 1) + ' naklejek', (pack[2] - 1 || 10) + ' naklejek'],
        pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + ' szt.', { mode: 'fill' });
    },
    function () { // T03 點算多張紙幣總值
      var n100 = H.ri(1, 3), n50 = H.ri(1, 2), n20 = H.ri(1, 3);
      var tot = n100 * 100 + n50 * 50 + n20 * 20;
      return H.mkQ(1, 'W kopercie jest: ' + n100 + ' szt. po 100 dol., ' + n50 + ' szt. po 50 dol. i ' + n20 + ' szt. po 20 dol. Ile to razem dolarów?',
        tot + ' zł', [(tot + 20) + ' zł', (tot - 50) + ' zł', (n100 + n50 + n20) + ' zł'],
        (n100 * 100) + ' + ' + (n50 * 50) + ' + ' + (n20 * 20) + ' = ' + tot + ' zł.', { mode: 'fill' });
    },
    function () { // T04 讀懂小數價錢牌（$28.50 ＝ 28 元 5 角）
      var d = H.ri(14, 68), c = H.pick([2, 5, 8]);
      return H.mkQ(1, 'Na metce na półce z zabawkami widnieje cena „$' + d + '.' + c + ' 0”. Ile to dolarów i dziesiątek centów?',
        d + ' dol. ' + c + ' jiao', [d + ' dol. ' + (c * 10) + ' jiao', c + ' dol. ' + d + ' jiao', (d + c) + ' zł'],
        'Przed kropką dziesiętną są dolary (' + d + ' dol.), a pierwsza cyfra po kropce to dziesiątki centów (' + c + ' × 10 centów).', { mode: 'mc' });
    },
    function () { // T05 把幾元幾角寫成小數價錢牌
      var d = H.ri(9, 45), c = H.pick([1, 4, 5, 9]);
      return H.mkQ(1, 'Pudełko kredek kosztuje „ ' + d + ' dol. ' + c + ' × 10 centów”. Co powinno widnieć na metce z ceną?',
        '$' + d + '.' + c + '0', ['$' + d + '.0' + c, '$' + d + c + '.00', '$' + c + '.' + d + '0'],
        d + ' dol. ' + c + ' × 10 centów na metce zapisuje się jako $' + d + '.' + c + '0。', { mode: 'mc' });
    },
    function () { // T06 整元購物找回（付 100 元）
      var price = H.ri(36, 84), change = 100 - price;
      return H.mkQ(1, 'Kupujesz piórnik za ' + price + ' dol. i płacisz banknotem 100 dol. Ile dolarów reszty otrzymasz?',
        change + ' zł', [(change + 10) + ' zł', (change - 10) + ' zł', price + ' zł'],
        '100 − ' + price + ' = ' + change + ' zł.', { mode: 'fill' });
    },
    function () { // T07 兩件整元貨品合計
      var p1 = H.ri(28, 65), p2 = H.ri(18, 54), tot = p1 + p2;
      return H.mkQ(1, 'Książka kosztuje ' + p1 + ' dol., a puzzle kosztują ' + p2 + ' dol. Ile dolarów trzeba zapłacić za oba przedmioty?',
        tot + ' zł', [Math.abs(p1 - p2) + ' zł', (tot - 10) + ' zł', (tot + 10) + ' zł'],
        p1 + ' + ' + p2 + ' = ' + tot + ' zł.', { mode: 'fill' });
    },
    function () { // T08 付 50 元買含 5 角貨品找回（如 $18.50）
      var d = H.ri(14, 38), price = d + 0.5, change = 50 - price;
      return H.mkQ(1, 'Zosia kupiła pudełko sushi za $' + price.toFixed(2) + ' i zapłaciła banknotem 50 dol. Ile dolarów reszty powinna otrzymać?',
        '$' + change.toFixed(2), ['$' + (change + 1).toFixed(2), '$' + (change - 0.5).toFixed(2), '$' + price.toFixed(2)],
        'Od 50 dol. najpierw odejmujemy ' + d + ' dol., zostaje ' + (50 - d) + ' dol., a po odjęciu 50 centów otrzymujemy $' + change.toFixed(2) + '。', { mode: 'fill' });
    },
    function () { // T09 紙幣與硬幣合算
      var n50 = 1, n10 = H.ri(2, 4), n5 = H.ri(1, 3), tot = 50 + n10 * 10 + n5 * 5;
      return H.mkQ(1, 'W portfelu jest 1 banknot 50 dol., ' + n10 + ' szt. po 10 dol. i ' + n5 + ' szt. po 5 dol. Ile to razem dolarów?',
        tot + ' zł', [(tot + 5) + ' zł', (tot - 10) + ' zł', (50 + n10 + n5) + ' zł'],
        '50 + ' + (n10 * 10) + ' + ' + (n5 * 5) + ' = ' + tot + ' zł.', { mode: 'fill' });
    },
    function () { // T10 1000 元大鈔認識
      return H.mkQ(1, 'Który z obecnie używanych banknotów w Hongkongu ma 【największy】 nominał?',
        '1 000 dol.', ['500 dol.', '100 dol.', '2 000 dol.'],
        'Największy nominał banknotu w Hongkongu to 1 000 dol. (potocznie nazywany „złotym bykiem”).', { mode: 'mc' });
    },
    function () { // T11 幾元幾角相加（無進位）
      var d1 = H.ri(12, 25), d2 = H.ri(8, 19);
      return H.mkQ(1, 'Chleb kosztuje $' + d1 + '.30, a mleko kosztuje $' + d2 + '.50. Ile dolarów kosztują razem?',
        '$' + (d1 + d2) + '.80', ['$' + (d1 + d2 + 1) + '.80', '$' + (d1 + d2) + '.08', '$' + (d1 + d2) + '.20'],
        'Dolary plus dolary dają ' + (d1 + d2) + ' dol., 30 centów plus 50 centów daje 80 centów, razem $' + (d1 + d2) + '.80。', { mode: 'fill' });
    },
    function () { // T12 比較價錢牌大小（$19.80 vs $20.10）
      return H.mkQ(1, 'Który z poniższych towarów ma „najniższą” cenę?',
        '$19.80', ['$20.10', '$21.00', '$19.90'],
        'Najpierw porównujemy dolary (19 ＜ 20), potem dziesiątki centów (80 centów ＜ 90 centów), więc $19.80 jest najtańsze.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 價錢牌「$8.05」vs「$8.50」辨識！
      var d = H.ri(6, 15);
      return H.mkQ(2, 'Porównaj dwie ceny: „$' + d + '.50” oraz „$' + d + '.05”. Które z poniższych zdań jest „prawdziwe”?',
        '$' + d + '.50 to ' + d + ' dol. 50 centów, więc w porównaniu z $' + d + '.05(' + d + ' dol. 5 centów) jest droższe',
        ['Obie ceny są takie same — wynoszą ' + d + ' dol. 50 centów', '$' + d + '.05 jest droższe', '$' + d + '.50 to ' + d + ' dol. 5 centów'],
        'Pierwsza cyfra po kropce dziesiętnej oznacza dziesiątki centów (50 centów = 5 × 10 centów), druga cyfra to centy (05 centów) — różnica między nimi to 45 centów!',
        { mode: 'mc', trap: 'Mylenie .50 (50 centów) z .05 (5 centów)' });
    },
    function () { // T14 [陷阱] 付 50 元找回含角退位（易忘退 1 元！）
      var d = H.ri(18, 36), c = H.pick([3, 6, 8]);
      var price = d + c / 10, change = H.rd(50 - price, 1);
      var wrong = H.rd((50 - d) + c / 10, 1);
      return H.mkQ(2, 'Zabawka kosztuje $' + price.toFixed(2) + '. Płacisz banknotem 50 dol. Ile dolarów reszty otrzymasz? (Uwaga: pożycz 1 dolara jako 100 centów!)',
        '$' + change.toFixed(2), ['$' + wrong.toFixed(2), '$' + H.rd(change + 1, 2).toFixed(2), '$' + H.rd(change - 1, 2).toFixed(2)],
        '$50.00 − $' + price.toFixed(2) + ' = $' + change.toFixed(2) + ' (Nie oblicz błędnie $' + wrong.toFixed(2) + '!)。',
        { mode: 'fill', trap: 'Odejmowanie ceny z centami od pełnych dolarów bez pożyczenia 1 dolara' });
    },
    function () { // T15 [陷阱] 最少要付幾張 20 元紙幣才夠買？
      var price = H.pick([45, 52, 68, 74]), notes = Math.ceil(price / 20);
      return H.mkQ(2, 'Kacper ma przy sobie same banknoty „20 dol.”. Chce kupić zabawkę za ' + price + ' dol. Ile co najmniej banknotów po 20 dol. musi zapłacić?',
        notes + ' naklejek', [(notes - 1) + ' naklejek', (notes + 1) + ' naklejek', price + ' naklejek'],
        (notes - 1) + ' szt. to tylko ' + ((notes - 1) * 20) + ' dol. — to za mało; trzeba zapłacić co najmniej ' + notes + ' szt. (razem ' + (notes * 20) + ' dol.)!',
        { mode: 'fill', trap: 'Zaokrąglanie w górę liczby banknotów przy płatności' });
    },
    function () { // T16 [陷阱] 付了 2 張 50 元買物找回（總付款 100 元）
      var p = H.ri(62, 88), change = 100 - p;
      return H.mkQ(2, 'Plecak kosztuje ' + p + ' dol. Mama zapłaciła 【2 banknotami po 50 dol.】. Ile dolarów reszty powinna otrzymać?',
        change + ' zł', [(p - 50) + ' zł', (change + 10) + ' zł', (50 + change) + ' zł'],
        '2 banknoty po 50 dol. = 100 dol.; reszta wynosi 100 − ' + p + ' = ' + change + ' zł.',
        { mode: 'fill', trap: 'Najpierw oblicz łączną zapłaconą kwotę przy wielu banknotach' });
    },
    function () { // T17 [陷阱] 兩件 5 角湊成 1 元進位（如 $12.50 ＋ $14.50 ＝ $27.00）
      var d1 = H.ri(11, 24), d2 = H.ri(12, 25), tot = d1 + d2 + 1;
      return H.mkQ(2, 'Sok kosztuje $' + d1 + '.50, a ciastko kosztuje $' + d2 + '.50. Ile dolarów trzeba zapłacić za obie rzeczy?',
        tot + ' zł', [(d1 + d2) + ' zł', '$' + (d1 + d2) + '.50', (tot + 1) + ' zł'],
        '50 centów + 50 centów = 1 dolar, więc ' + d1 + ' + ' + d2 + ' + 1 = ' + tot + ' dol.!',
        { mode: 'fill', trap: 'Przeniesienie dwóch 50-centówek na 1 dolara' });
    },
    function () { // T18 [陷阱] 夠不夠錢？還欠多少元？
      var have = 50, p1 = 28, p2 = 34, need = p1 + p2 - have;
      return H.mkQ(2, 'Filip ma tylko 1 banknot 50 dol. Chce kupić książkę z bajkami za ' + p1 + ' dol. i pudełko klocków za ' + p2 + ' dol. Czy ma wystarczająco dużo pieniędzy? Ile dolarów mu brakuje?',
        'Nie wystarczy, brakuje ' + need + ' zł', ['Wystarczy, zostanie ' + need + ' zł', 'Nie wystarczy, brakuje 22 dol.', 'Akurat wystarczy'],
        'Łączna cena = ' + p1 + ' + ' + p2 + ' = ' + (p1 + p2) + ' dol. ＞ 50 dol., brakuje ' + (p1 + p2) + ' − 50 = ' + need + ' zł.',
        { mode: 'mc', trap: 'Sprawdzanie, czy wystarczy pieniędzy, i obliczanie różnicy' });
    },
    function () { // T19 [高階] 買 3 件相同物品付 100 元找回（列式應用題）
      var p = H.ri(18, 28), tot = p * 3, change = 100 - tot;
      return H.mkQ(3, '(Zadanie z treścią — zapisz działanie) Każde pudełko plasteliny kosztuje ' + p + ' dol. Pani Nowak kupiła 3 pudełka i zapłaciła banknotem 100 dol. Ile dolarów reszty powinna otrzymać?',
        change + ' zł', [tot + ' zł', (100 - p) + ' zł', (change + 10) + ' zł'],
        'Łączna cena 3 pudełek = ' + p + ' × 3 = ' + tot + ' dol.; reszta = 100 − ' + tot + ' = ' + change + ' zł.',
        { mode: 'word', trap: 'Najpierw pomnóż łączną cenę, a potem oblicz resztę ze 100 dol.' });
    },
    function () { // T20 [高階] 湊出剛好 80 元的最少紙幣張數
      return H.mkQ(3, '(Zadanie na myślenie) Używając banknotów z Hongkongu (10 dol., 20 dol., 50 dol., 100 dol.), aby złożyć dokładnie „80 dol.”, ile 【najmniej】 banknotów potrzeba i jakie to banknoty?',
        '3 banknoty (po 1 banknocie 50 dol., 20 dol. i 10 dol.)',
        ['4 banknoty (4 banknoty po 20 dol.)', '2 banknoty (50 dol. i 30 dol.)', '8 banknotów (8 banknotów po 10 dol.)'],
        'Nie ma banknotu 30 dol.! Potrzeba co najmniej 1 banknot 50 dol. + 1 banknot 20 dol. + 1 banknot 10 dol. = 3 banknoty.',
        { mode: 'mc', trap: 'Dobieranie najmniejszej liczby banknotów (brak banknotu 30 dol.)' });
    }
  ];

  // =========================================================================
  // 12. MATH-P2-12-WEIGHT：天平比較與克（g）、公斤（kg）讀磅（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-12-WEIGHT'] = [
    function () { // T01 看天平傾斜判斷哪個較重（附 SVG）
      var leftHeavy = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Spójrz na wagę szalkową na rysunku. Co jest „cięższe”: jabłko czy gruszka?',
        leftHeavy ? 'Jabłko jest cięższe' : 'Gruszka jest cięższa',
        [leftHeavy ? 'Gruszka jest cięższa' : 'Jabłko jest cięższe', 'Oba ważą tyle samo', 'Nie można porównać'],
        'Strona wagi szalkowej, która „opada”, jest cięższa, a uniesiona strona jest lżejsza, więc ' + (leftHeavy ? 'jabłko' : 'gruszka') + ' waży więcej.',
        { mode: 'mc', svg: H.SVG2.balanceCompare('jabłko', 'gruszka', leftHeavy ? -1 : 1) });
    },
    function () { // T02 讀 1000 g 磅秤（每大格 100 g，附 SVG）
      var g = H.pick([200, 300, 400, 600, 700, 800]);
      return H.mkQ(1, 'Spójrz na wagę na rysunku (każda duża podziałka oznacza 100 g). Ile gramów (g) waży ta paczka herbatników?',
        g + ' g', [(g + 100) + ' g', (g - 100) + ' g', (g / 10) + ' g'],
        'Wskazówka wskazuje dokładnie ' + g + ' g。',
        { mode: 'fill', svg: H.SVG2.scale1kg(g) });
    },
    function () { // T03 1 公斤 ＝ 1000 克
      return H.mkQ(1, 'Ile gramów (g) to 1 kilogram (kg)?',
        '1 000 gramów', ['100 gramów', '10 gramów', '500 gramów'],
        '1 kilogram = 1 000 gramów.', { mode: 'fill' });
    },
    function () { // T04 幾公斤化克
      var kg = H.ri(2, 8);
      return H.mkQ(1, kg + ' kg — ile to gramów?',
        (kg * 1000) + ' g', [(kg * 100) + ' g', (kg * 10) + ' g', (kg + 1000) + ' g'],
        kg + ' × 1 000 = ' + (kg * 1000) + ' g.', { mode: 'fill' });
    },
    function () { // T05 選擇合適重量單位（克或公斤）
      var pack = H.pick([
        ['Paczka chipsów (ok. 60 jednostek)', 'gram (g)', 'kilogram (kg)', 'centymetr (cm)', 'metr (m)'],
        ['Duży arbuz (ok. 4 jednostki)', 'kilogram (kg)', 'gram (g)', 'centymetr (cm)', 'godz.'],
        ['Moneta (ok. 5 jednostek)', 'gram (g)', 'kilogram (kg)', 'metr (m)', 'litr (L)'],
        ['Waga ucznia szkoły podstawowej (ok. 25 jednostek)', 'kilogram (kg)', 'gram (g)', 'centymetr (cm)', 'mililitr (mL)']
      ]);
      return H.mkQ(1, '"' + pack[0] + '” — jaka jednostka masy najbardziej pasuje w nawiasie?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Dla lżejszych przedmiotów używamy gramów (g), a dla cięższych przedmiotów lub masy ciała — kilogramów (kg).', { mode: 'mc' });
    },
    function () { // T06 天平平衡表示一樣重（附 SVG）
      return H.mkQ(1, 'Spójrz na rysunek: obie szalki wagi są w równowadze poziomej; na lewej szalce leży 1 pomarańcza, a na prawej odważnik 200 g. Ile gramów waży ta pomarańcza?',
        '200 gramów', ['100 gramów', '400 gramów', '0 gramów'],
        'Poziome ustawienie wagi oznacza, że obie strony ważą tyle samo, więc pomarańcza waży 200 gramów.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 pomarańcza', '200 g', 0) });
    },
    function () { // T07 半公斤等於 500 克
      return H.mkQ(1, 'Ile gramów to „pół kilograma”?',
        '500 gramów', ['50 gramów', '5 gramów', '250 gramów'],
        'Połowa z 1 000 gramów to 500 gramów.', { mode: 'fill' });
    },
    function () { // T08 兩包食物總重（克）
      var a = H.pick([250, 320, 450]), b = H.pick([180, 240, 350]), tot = a + b;
      return H.mkQ(1, 'Paczka herbatników waży ' + a + ' g, a paczka orzeszków waży ' + b + ' g. Ile gramów ważą obie paczki razem?',
        tot + ' g', [Math.abs(a - b) + ' g', (tot + 100) + ' g', (tot - 100) + ' g'],
        a + ' + ' + b + ' = ' + tot + ' g.', { mode: 'fill' });
    },
    function () { // T09 幾包 250 克（或 500 克）湊成 1 公斤
      var g = H.pick([250, 500]), cnt = 1000 / g;
      return H.mkQ(1, 'Każda kostka masła waży ' + g + ' g. Ile kostek masła waży razem dokładnie 1 kilogram?',
        cnt + ' szt.', [(cnt * 2) + ' szt.', (cnt + 1) + ' szt.', '10 szt.'],
        '1 kilogram = 1 000 g, ' + cnt + ' × ' + g + ' = 1 000 g.', { mode: 'fill' });
    },
    function () { // T10 1000 克減去用去的克數
      var use = H.pick([350, 450, 620, 740]), rem = 1000 - use;
      return H.mkQ(1, 'Z paczki cukru o wadze 1 kilograma zużyto do ciasta ' + use + ' g. Ile gramów zostało?',
        rem + ' g', [(use - 100) + ' g', (rem + 100) + ' g', (1000 + use) + ' g'],
        '1 000 − ' + use + ' = ' + rem + ' g.', { mode: 'fill' });
    },
    function () { // T11 兩件物件重量相差
      var a = H.pick([650, 780, 840]), b = H.pick([320, 410, 490]), diff = a - b;
      return H.mkQ(1, 'W plecaku książka z bajkami waży ' + a + ' g, a zeszyt ćwiczeń waży ' + b + ' g. O ile gramów książka z bajkami jest cięższa od zeszytu ćwiczeń?',
        diff + ' g', [(a + b) + ' g', (diff + 100) + ' g', (diff - 10) + ' g'],
        a + ' − ' + b + ' = ' + diff + ' g.', { mode: 'fill' });
    },
    function () { // T12 比較 1 公斤與 950 克
      return H.mkQ(1, 'Porównaj „1 kilogram” i „950 gramów”. Która masa jest większa i o ile gramów?',
        '1 kg jest cięższy o 50 g', ['950 g jest cięższe o 949 g', 'Oba ważą tyle samo', '1 kg jest cięższy o 150 g'],
        '1 kg = 1 000 g > 950 g, więc jest cięższy o 1 000 - 950 = 50 g.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 讀 1000 g 磅秤的「半格（50 g）」（附 SVG）
      var g = H.pick([250, 350, 550, 750]);
      return H.mkQ(2, 'Spójrz na wagę na rysunku (każda duża działka to 100 g, a każda mała działka to 50 g). Wskazówka zatrzymała się dokładnie w połowie między dwiema dużymi kreskami. Ile gramów waży ta kiść bananów?',
        g + ' g', [(g - 50) + ' g', (g + 50) + ' g', (g - 45) + ' g'],
        'Każda mała działka to 50 g, wskazówka wskazuje ' + g + ' g (uwaga: to nie 5 g!).',
        { mode: 'fill', svg: H.SVG2.scale1kg(g), trap: 'Odczyt połowy działki na wadze (połowa ze 100 g to 50 g)' });
    },
    function () { // T14 [陷阱] 1 公斤棉花 vs 1 000 克鐵塊（體積大不代表較重！）
      return H.mkQ(2, 'Jeśli na obu szalkach wagi szalkowej położymy osobno «1 kg waty» i «1 000 g żelaza», co stanie się z wagą?',
        'Pozostanie w równowadze (oba ważą tyle samo)', ['Szalka z żelazem opadnie w dół', 'Szalka z watą opadnie w dół', 'Wata odleci w górę'],
        '1 kg = 1 000 g, więc oba mają dokładnie taką samą masę, niezależnie od objętości czy materiału!',
        { mode: 'mc', trap: 'Błędne ocenianie masy na podstawie materiału lub objętości' });
    },
    function () { // T15 [陷阱] 三物傳遞天平推理（甲比乙重、乙比丙重 → 誰最輕？）
      return H.mkQ(2, 'Ważymy owoce na wadze szalkowej: jabłko jest cięższe od pomarańczy, a gruszka jest cięższa od jabłka. Który owoc jest NAJLŻEJSZY? (Uwaga: pytamy o najlżejszy!)',
        'pomarańcza', ['jabłko', 'gruszka', 'Nie można porównać'],
        'Od najcięższego do najlżejszego: gruszka > jabłko > pomarańcza, więc najlżejsza jest «pomarańcza» (nie wskaż przypadkiem najcięższej gruszki!).',
        { mode: 'mc', trap: 'Porównanie trzech przedmiotów z pytaniem o najlżejszy' });
    },
    function () { // T16 [陷阱] 1 個大球 ＝ 3 個小球，天平一對多代換！
      var sm = H.pick([100, 150, 200]), big = sm * 3;
      return H.mkQ(2, 'Spójrz na wagę szalkową w równowadze na rysunku: 1 ananas waży tyle samo co 3 jednakowe cytryny. Jeśli każda cytryna waży ' + sm + ' g, ile gramów waży 1 ananas?',
        big + ' g', [sm + ' g', (sm * 2) + ' g', (sm + 3) + ' g'],
        sm + ' × 3 = ' + big + ' g.',
        { mode: 'fill', svg: H.SVG2.balanceCompare('1 ananas', '3 cytryny', 0), trap: 'Podstawianie równoważnych mas na wadze' });
    },
    function () { // T17 [陷阱] 連碗稱重求食物淨重（減空碗重！）
      var tot = H.pick([650, 750, 850]), bowl = 200, net = tot - bowl;
      return H.mkQ(2, 'Miska z winogronami położona na wadze waży łącznie ' + tot + ' g. Wiadomo, że pusta miska waży ' + bowl + ' g. Ile gramów ważą same winogrona (waga netto)?',
        net + ' g', [(tot + bowl) + ' g', tot + ' g', (net - bowl) + ' g'],
        'Waga netto = ' + tot + ' − ' + bowl + ' = ' + net + ' g.',
        { mode: 'fill', trap: 'Zapomnienie o odjęciu wagi pustego naczynia' });
    },
    function () { // T18 [陷阱] 逆向比較（書包甲比乙重 300 g，知甲求乙）
      var a = 900, diff = 300, b = a - diff;
      return H.mkQ(2, 'Worek A z owocami waży ' + a + ' g i jest «cięższy» od worka B o ' + diff + ' g. Ile gramów waży worek B z owocami?',
        b + ' g', [(a + diff) + ' g', (b + 100) + ' g', (a - 100) + ' g'],
        'Skoro A jest cięższy, to B jest lżejszy — odejmujemy: ' + a + ' − ' + diff + ' = ' + b + ' g.',
        { mode: 'fill', trap: 'Odwrotne porównanie (widząc «cięższy», trzeba odjąć)' });
    },
    function () { // T19 [高階] 磅秤上放 4 個相同蘋果共重 800 g，求每個重幾克（列式應用題）
      var n = 4, each = H.pick([150, 200, 220]), tot = n * each;
      return H.mkQ(3, '(Zadanie tekstowe z działaniem) Liczba jednakowych pomarańczy na wadze wynosi ' + n + ' , a ich łączna masa to ' + tot + ' g. Ile gramów waży jedna pomarańcza?',
        each + ' g', [(tot * n) + ' g', (tot - n) + ' g', (each + 50) + ' g'],
        'Masa jednej pomarańczy = ' + tot + ' ÷ ' + n + ' = ' + each + ' g.',
        { mode: 'word', trap: 'Dzielenie łącznej masy w celu obliczenia masy jednej sztuki' });
    },
    function () { // T20 [高階] 雙天平連環代換（1 瓜 ＝ 2 梨，1 梨 ＝ 3 桃 → 1 瓜 ＝ 6 桃！）
      return H.mkQ(3, '(Zadanie na myślenie) Waga szalkowa pokazuje: 1 melon waży tyle samo co 2 gruszki, a 1 gruszka waży tyle samo co 3 brzoskwinie. Ile brzoskwiń waży tyle samo co 1 melon?',
        '6 liczb', ['5 liczb', '3 razy', '4 liczby'],
        '2 gruszki = 2 × 3 = 6 brzoskwiń, więc 1 melon waży tyle samo co 6 brzoskwiń (nie dodawaj 2 + 3 = 5!).',
        { mode: 'mc', trap: 'Podwójne podstawianie na wadze wymaga mnożenia, a nie dodawania' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P2 = B.P2 || {};

  // =========================================================================
  // 13. MATH-P2-13-ANGLES：角的大小、直角、銳角與鈍角（20 種題型，附角 SVG！）
  // =========================================================================
  B.P2['MATH-P2-13-ANGLES'] = [
    function () { // T01 辨認直角（附 SVG）
      return H.mkQ(1, 'Spójrz na rysunek. Jaki to kąt?',
        'Kąt prosty', ['Kąt ostry', 'Kąt rozwarty', 'Kąt półpełny'],
        'Dwa ramiona są do siebie prostopadłe (dokładnie pasują do kąta prostego ekierki) — to jest kąt prosty.',
        { mode: 'mc', svg: H.SVG2.angleShow(90, true) });
    },
    function () { // T02 辨認銳角（附 SVG）
      var deg = H.pick([35, 45, 55]);
      return H.mkQ(1, 'Spójrz na rysunek. Ten kąt jest mniejszy od kąta prostego — jak się nazywa?',
        'Kąt ostry', ['Kąt prosty', 'Kąt rozwarty', 'Linia krzywa'],
        'Kąt o rozwarciu mniejszym od kąta prostego nazywa się «kątem ostrym».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T03 辨認鈍角（附 SVG）
      var deg = H.pick([120, 130, 140]);
      return H.mkQ(1, 'Spójrz na rysunek. Ten kąt jest większy od kąta prostego — jak się nazywa?',
        'Kąt rozwarty', ['Kąt ostry', 'Kąt prosty', 'Kąt półpełny'],
        'Kąt o rozwarciu większym od kąta prostego (ale mniejszym od kąta półpełnego) nazywa się «kątem rozwartym».',
        { mode: 'mc', svg: H.SVG2.angleShow(deg, false) });
    },
    function () { // T04 角的組成要素
      return H.mkQ(1, 'Z czego składa się «kąt»?',
        'Z 1 wierzchołka i 2 prostych ramion', ['Z 2 wierzchołków i 1 prostego ramienia', 'Z 1 wierzchołka i 2 krzywych', 'Z 3 wierzchołków i 3 prostych ramion'],
        'Każdy kąt ma 1 wierzchołek oraz 2 proste ramiona wychodzące z tego wierzchołka.', { mode: 'mc' });
    },
    function () { // T05 銳角、直角、鈍角大小排序（全對才給分）
      return H.mkQ(1, 'Uporządkuj «kąt rozwarty, kąt ostry, kąt prosty» OD NAJMNIEJSZEGO DO NAJWIĘKSZEGO (punkt za pełną poprawną kolejność):',
        'kąt ostry < kąt prosty < kąt rozwarty', ['kąt prosty < kąt ostry < kąt rozwarty', 'kąt rozwarty < kąt prosty < kąt ostry', 'kąt ostry < kąt rozwarty < kąt prosty'],
        'Kąt ostry jest mniejszy od prostego, a rozwarty większy od prostego, więc: kąt ostry < kąt prosty < kąt rozwarty.', { mode: 'mc' });
    },
    function () { // T06 鐘面 3 時正（或 9 時正）夾角是直角（附鐘面 SVG）
      var h = H.pick([3, 9]);
      return H.mkQ(1, 'Spójrz na tarczę zegara na rysunku (godzina ' + h + ' :00). Jaki jest mniejszy kąt utworzony między wskazówką godzinową a minutową?',
        'Kąt prosty', ['Kąt ostry', 'Kąt rozwarty', 'To nie jest kąt'],
        'O godzinie 3:00 i 9:00 wskazówka godzinowa i minutowa są do siebie prostopadłe i tworzą kąt prosty!',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T07 鐘面 2 時正（或 1 時正）夾角是銳角（附 SVG）
      var h = H.pick([1, 2, 10, 11]);
      return H.mkQ(1, 'Spójrz na tarczę zegara na rysunku (godzina ' + h + ' :00). Jaki jest mniejszy kąt między wskazówką godzinową a minutową?',
        'Kąt ostry', ['Kąt prosty', 'Kąt rozwarty', 'koło'],
        'Rozwarcie jest mniejsze niż kąt prosty o godzinie 3:00, więc jest to kąt ostry.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T08 鐘面 4 時正（或 5 時正）夾角是鈍角（附 SVG）
      var h = H.pick([4, 5, 7, 8]);
      return H.mkQ(1, 'Spójrz na tarczę zegara na rysunku (godzina ' + h + ' :00). Jaki jest mniejszy kąt między wskazówką godzinową a minutową?',
        'Kąt rozwarty', ['Kąt ostry', 'Kąt prosty', 'Nie ma kąta'],
        'Rozwarcie jest większe niż kąt prosty o godzinie 3:00, więc jest to kąt rozwarty.',
        { mode: 'mc', svg: H.SVG2.clockFace(h, 0) });
    },
    function () { // T09 數長方形有多少個直角
      return H.mkQ(1, 'Ile kątów prostych ma prostokątna okładka podręcznika do matematyki?',
        '4 liczby', ['2 monety', '3 razy', '1 moneta'],
        'Wszystkie cztery kąty prostokąta są kątami prostymi.', { mode: 'fill' });
    },
    function () { // T10 數三角尺上有幾個直角、幾個銳角
      return H.mkQ(1, 'Jakie są trzy kąty ekierki z naszego piórnika?',
        '1 kąt prosty i 2 kąty ostre', ['Wszystkie 3 to kąty proste', '1 kąt prosty, 1 kąt ostry i 1 kąt rozwarty', '2 kąty proste i 1 kąt ostry'],
        'Ekierka zawsze ma 1 kąt prosty i 2 kąty ostre.', { mode: 'mc' });
    },
    function () { // T11 檢驗直角的方法
      return H.mkQ(1, 'Jeśli nie masz pod ręką kątomierza, jaki jest najdokładniejszy sposób sprawdzenia, czy kąt jest «kątem prostym»?',
        'Przystawić kąt prosty ekierki (lub prostokątny róg kartki papieru) i sprawdzić, czy dokładnie pasuje',
        ['Zmierzyć linijką długość obu ramion', 'Zgadywać na oko', 'Zważyć, ile waży kąt'],
        'Przyłóż wierzchołek i ramiona kąta prostego ekierki — jeśli dokładnie się pokrywają, to jest to kąt prosty.', { mode: 'mc' });
    },
    function () { // T12 剪刀張開越大，角怎樣變化
      return H.mkQ(1, 'Gdy coraz bardziej otwieramy oba ostrza nożyczek, jak zmienia się kąt między nimi?',
        'Staje się coraz większy', ['Staje się coraz mniejszy', 'W ogóle się nie zmienia', 'Zamienia się w linię krzywą'],
        'Miara kąta zależy od «stopnia rozwarcia» ramion — im większe rozwarcie, tym większy kąt!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 角的大小與邊的長短「完全無關」！（頭號小二必考大伏！）
      return H.mkQ(2, 'Jeśli każde z dwóch prostych ramion kąta ostrego przedłużymy linijką o 5 cm, jak zmieni się miara tego kąta?',
        'W ogóle się nie zmienia', ['Zwiększy się', 'Zmniejszy się', 'Stanie się kątem prostym'],
        'Wielkość kąta zależy wyłącznie od «rozwarcia ramion», a w ogóle nie zależy od długości narysowanych ramion!',
        { mode: 'mc', trap: 'Błędne przekonanie, że im dłuższe ramiona, tym większy kąt' });
    },
    function () { // T14 [陷阱] 放大鏡看直角，直角仍是直角！（不會變鈍角！）
      return H.mkQ(2, 'Janek patrzy przez «lupę powiększającą 5 razy» na kąt prosty w książce. Jaki kąt widzi przez lupę?',
        'Nadal jest to kąt prosty', ['Staje się kątem rozwartym', 'Staje się 5 kątami prostymi', 'Staje się kątem ostrym'],
        'Lupa sprawia tylko, że linie wydają się grubsze i dłuższe, ale nie zmienia rozwarcia ramion, więc nadal jest to kąt prosty!',
        { mode: 'mc', trap: 'Błędne przekonanie, że kąt oglądany przez lupę staje się większy' });
    },
    function () { // T15 [陷阱] 黑板的大直角 vs 三角尺的小直角比較
      return H.mkQ(2, 'Porównaj «kąt prosty dużej tablicy szkolnej» oraz «kąt prosty małej ekierki w ręku». Który kąt jest większy?',
        'Oba kąty proste są równe', ['Kąt prosty dużej tablicy jest większy', 'Kąt prosty małej ekierki jest większy', 'Nie można porównać'],
        'Wszystkie kąty proste na świecie mają dokładnie takie samo rozwarcie — są równe!',
        { mode: 'mc', trap: 'Wszystkie kąty proste są równe' });
    },
    function () { // T16 [陷阱] 紅領巾（等腰鈍角三角形）有幾個銳角、幾個鈍角？
      return H.mkQ(2, 'Wśród 3 kątów wewnętrznych trójkąta rozwartokątnego ile maksymalnie może być kątów rozwartych, a jakie są pozostałe kąty?',
        'Tylko 1 kąt rozwarty, a pozostałe 2 są ostre', ['Mogą być 2 kąty rozwarte', '1 kąt rozwarty, 1 kąt prosty i 1 kąt ostry', 'Wszystkie 3 są kątami rozwartymi'],
        'Trójkąt może mieć co najwyżej 1 kąt rozwarty (lub 1 kąt prosty), a pozostałe 2 muszą być kątami ostrymi!',
        { mode: 'mc', trap: 'Trójkąt ma co najwyżej 1 kąt rozwarty' });
    },
    function () { // T17 [陷阱] 鐘面 3 時 30 分「不是」直角！（是銳角！附 SVG）
      return H.mkQ(2, 'Spójrz na tarczę zegara na rysunku pokazującą «3:30». Czy kąt między wskazówką godzinową a minutową jest prosty, ostry czy rozwarty? (Uwaga: wskazówka godzinowa minęła już 3!)',
        'Kąt ostry', ['Kąt prosty', 'Kąt rozwarty', 'Kąt półpełny'],
        'O godzinie 3:30 wskazówka godzinowa znajduje się w połowie drogi między 3 a 4, więc dzieli ją od wskazówki minutowej na 6 tylko 2.5 godziny na tarczy (mniej niż 3 godziny tworzące kąt prosty). Dlatego jest to kąt ostry!',
        { mode: 'mc', svg: H.SVG2.clockFace(3, 30), trap: 'Mylenie godziny 3:30 z kątem prostym (w rzeczywistości to kąt ostry)' });
    },
    function () { // T18 [陷阱] 兩條曲邊圍成的尖口不是角！
      return H.mkQ(2, 'Która z poniższych figur «nie ma» kątów w sensie matematycznym?',
        'koło', ['Kwadrat', 'trójkąt', 'Prostokąt'],
        'Ramiona kąta muszą być «liniami prostymi». Koło ma tylko linię krzywą i nie ma prostych boków, więc nie ma kątów.',
        { mode: 'mc', trap: 'Ramiona kąta muszą być proste' });
    },
    function () { // T19 [高階] 數組合角（從同一頂點畫出 3 條射線共有 3 個角！）
      return H.mkQ(3, '(Zadanie na myślenie) Z jednego wierzchołka O poprowadzono 3 półproste w różnych kierunkach (jak otwarty wachlarz z trzema żebrami). Ile łącznie kątów można policzyć na rysunku? (Pamiętaj, aby policzyć także duży kąt złożony z mniejszych!)',
        '3 razy', ['2 monety', '1 moneta', '6 liczb'],
        '1 mały kąt po lewej + 1 mały kąt po prawej + 1 duży kąt z nich złożony = 2 + 1 = 3 kąty!',
        { mode: 'mc', trap: 'Pominięcie dużego złożonego kąta podczas liczenia kątów' });
    },
    function () { // T20 [高階] 長方形紙剪去一個角後剩下多少個直角？（3 個！）
      return H.mkQ(3, '(Zadanie na myślenie) Z prostokątnej kartki papieru odcięto po linii prostej jeden róg (linia cięcia nie przechodzi przez inne wierzchołki). Ile «kątów prostych» pozostało w otrzymanym pięciokącie?',
        '3 kąty proste (oraz dodatkowo 2 kąty rozwarte)', ['4 kąty proste', '2 kąty proste', '5 kątów prostych'],
        'Z pierwotnych 4 kątów prostych 1 został odcięty, więc pozostały 3 kąty proste, a przy nowym cięciu powstały 2 kąty rozwarte!',
        { mode: 'mc', trap: 'Po odcięciu jednego rogu prostokąta zostają 3 kąty proste' });
    }
  ];

  // =========================================================================
  // 14. MATH-P2-14-PERP：垂直線（20 種題型，附垂直線 SVG！）
  // =========================================================================
  B.P2['MATH-P2-14-PERP'] = [
    function () { // T01 辨認垂直線（附 SVG）
      return H.mkQ(1, 'Spójrz na rysunek. Jak nazywamy te dwie proste przecinające się pod kątem prostym?',
        'Proste prostopadłe (wzajemnie prostopadłe)', ['Proste równoległe', 'Linia krzywa', 'Proste ukośne'],
        'Dwie proste przecinające się pod kątem prostym to proste wzajemnie prostopadłe.',
        { mode: 'mc', svg: H.SVG2.perpFig('perp') });
    },
    function () { // T02 辨認非垂直的斜交線（附 SVG）
      return H.mkQ(1, 'Spójrz na dwie przecinające się proste na rysunku. Czy są one do siebie prostopadłe?',
        'Nie, ponieważ przy przecięciu nie tworzą kąta prostego', ['Tak, każde przecinające się proste są prostopadłe', 'Tak, ponieważ obie są liniami prostymi', 'Nie można tego stwierdzić'],
        'Przecinają się pod kątami ostrymi i rozwartymi, a nie pod kątem prostym, więc nie są prostopadłe!',
        { mode: 'mc', svg: H.SVG2.perpFig('slanted') });
    },
    function () { // T03 生活中的垂直線實例
      var good = H.pick(['Dwie sąsiednie proste krawędzie podręcznika do matematyki', 'Sąsiednia krawędź pozioma i pionowa tablicy szkolnej', 'Miejsce przecięcia poprzecznej i pionowej belki krzyża', 'Dwa sąsiednie boki kwadratowej płytki podłogowej']);
      return H.mkQ(1, 'Który z poniższych przykładów najlepiej przedstawia «proste wzajemnie prostopadłe»?',
        good, ['Dwie równoległe szyny prostego toru kolejowego', 'Dwa ramiona litery «V»', 'Poręcze po obu stronach pochylonej zjeżdżalni'],
        good + ' przecinają się pod kątem prostym i tworzą parę prostych prostopadłych.', { mode: 'mc' });
    },
    function () { // T04 長方形有多少對互相垂直的相鄰邊
      return H.mkQ(1, 'Ile par sąsiednich boków prostopadłych (czyli ile kątów prostych) ma prostokąt?',
        '4 pary', ['2 pary', '1 para', '8 par'],
        'Prostokąt ma 4 kąty proste, a każdemu z nich odpowiada 1 para prostopadłych sąsiednich boków — razem 4 pary.', { mode: 'fill' });
    },
    function () { // T05 辨認大寫字母中的垂直線
      var good = H.pick(['L', 'T', 'H', 'E', 'F']);
      return H.mkQ(1, 'Która z poniższych wielkich liter alfabetu łacińskiego w standardowym druku zawiera „odcinki prostopadłe do siebie”?',
        good, ['V', 'W', 'Z'],
        'Litera ' + good + ' ma poziomą i pionową kreskę prostopadłe do siebie (tworzą kąt prosty); litery V, W i Z mają wyłącznie skośne odcinki tworzące kąty ostre.', { mode: 'mc' });
    },
    function () { // T06 漢字中的垂直線
      var good = H.pick(['D', '工', '土', '王', '田']);
      return H.mkQ(1, 'Który z poniższych znaków chińskich (w standardowym druku) zawiera kreski prostopadłe do siebie?',
        good, ['os.', '八', '入'],
        '"' + good + '” ma poziomą i pionową kreskę przecinające się pod kątem prostym, czyli są do siebie prostopadłe.', { mode: 'mc' });
    },
    function () { // T07 畫垂直線的工具
      return H.mkQ(1, 'Jakiego przyrządu najlepiej użyć, aby przez dany punkt narysować dokładną prostą prostopadłą do danej prostej?',
        'Ekierka', ['Cyrkiel', 'Gumka do mazania', 'Sznurek'],
        'Przyłóż jedną przyprostokątną ekierki do danej prostej i narysuj linię wzdłuż drugiej przyprostokątnej, aby uzyskać prostą prostopadłą.', { mode: 'mc' });
    },
    function () { // T08 直角記號的畫法
      return H.mkQ(1, 'Jaki symbol zazwyczaj rysujemy w miejscu przecięcia dwóch prostych w rysunku matematycznym, aby oznaczyć, że są do siebie prostopadłe?',
        'Mały kwadracik (symbol kąta prostego)', ['Kółko', 'Falista linia', 'Gwiazdka'],
        'Narysowanie małego kwadracika w kącie przecięcia oznacza, że obie proste tworzą kąt prosty i są do siebie prostopadłe.', { mode: 'mc' });
    },
    function () { // T09 兩條垂直線相交形成幾個直角（十字形）
      return H.mkQ(1, 'Dwie proste przecinają się prostopadle na kształt znaku „+”. Ile łącznie kątów prostych powstaje wokół punktu przecięcia?',
        '4 liczby', ['1 moneta', '2 monety', '3 razy'],
        'Wszystkie cztery kąty w takim skrzyżowaniu są proste — razem 4!', { mode: 'fill' });
    },
    function () { // T10 T 字形垂直線形成幾個直角
      return H.mkQ(1, 'Pozioma i pionowa kreska litery „T” są do siebie prostopadłe. Ile kątów prostych powstaje w miejscu ich przecięcia?',
        '2 monety', ['1 moneta', '4 liczby', '0 powierzchni'],
        'Po lewej i prawej stronie punktu przecięcia w literze „T” jest po 1 kącie prostym — razem 2 kąty proste.', { mode: 'fill' });
    },
    function () { // T11 L 字形垂直線形成幾個直角
      return H.mkQ(1, 'Pionowa i dolna pozioma kreska litery „L” są do siebie prostopadłe. Ile kątów prostych tworzy narożnik?',
        '1 moneta', ['2 monety', '4 liczby', '0 powierzchni'],
        'Litera „L” ma tylko 1 kąt prosty po wewnętrznej stronie.', { mode: 'fill' });
    },
    function () { // T12 等邊三角形有沒有垂直線
      return H.mkQ(1, 'Czy wśród trzech boków „trójkąta równobocznego” znajdują się boki do siebie prostopadłe?',
        'Nie (ponieważ wszystkie trzy kąty są ostre)', ['Tak, 1 para', 'Tak, 2 pary', 'Tak, 3 pary'],
        'Trójkąt równoboczny nie ma żadnego kąta prostego, więc nie ma w nim boków prostopadłych.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 斜著擺放的兩條直線也可以互相垂直！（頭號小二必考大伏！附 SVG）
      return H.mkQ(2, 'Spójrz na rysunek: te dwie ukośnie ułożone proste przecinają się pod kątem prostym. Czy są to „proste prostopadłe”?',
        'Tak, wystarczy że przecinają się pod kątem prostym — nie muszą być ułożone poziomo i pionowo',
        ['Nie, proste prostopadłe muszą składać się z jednej linii poziomej i jednej pionowej', 'Nie, ponieważ linie są ukośne', 'Można je nazwać tylko liniami o kącie ostrym'],
        '„Prostopadłość” oznacza, że kąt między prostymi wynosi 90° (kąt prosty). Nawet jeśli cały układ obrócimy ukośnie, proste nadal pozostają prostopadłe!',
        { mode: 'mc', svg: H.SVG2.perpFig('tiltedPerp'), trap: 'Błędne uznanie ukośnie ułożonych prostych prostopadłych za nieprostopadłe' });
    },
    function () { // T14 [陷阱] 兩條線目前沒碰到，延長後垂直相交也是垂直線概念
      return H.mkQ(2, 'Kwadrat został podzielony przez dwie krzyżujące się przekątne na cztery części. Jaka zależność zachodzi między „dwiema przekątnymi” kwadratu?',
        'Są do siebie prostopadłe (przecinają się pod 4 kątami prostymi)', ['Są do siebie równoległe', 'Nie przecinają się', 'Przecinają się pod kątem rozwartym'],
        'Dwie przekątne kwadratu są do siebie prostopadłe w jego środku!',
        { mode: 'mc', trap: 'Przekątne kwadratu są do siebie prostopadłe' });
    },
    function () { // T15 [陷阱] 點到直線的最短距離是「垂直線段」！（過馬路走直線）
      return H.mkQ(2, 'Zosia stoi 3 m od brzegu basenu. Aby dojść do prostego brzegu basenu „najkrótszą drogą”, którą trasę powinna wybrać?',
        'Iść po linii prostej prostopadłej do brzegu basenu', ['Iść ukośnie w lewo', 'Iść ukośnie w prawo', 'Iść krętą drogą'],
        'Spośród wszystkich odcinków łączących punkt z prostą „odcinek prostopadły jest najkrótszy”!',
        { mode: 'mc', trap: 'Najkrótszy odcinek od punktu do prostej to odcinek prostopadły' });
    },
    function () { // T16 [陷阱] 字母「H」裏共有多少個直角（4 個！）
      return H.mkQ(2, 'W wielkiej drukowanej literze „H” środkowa pozioma kreska jest prostopadła zarówno do lewej, jak i do prawej pionowej kreski. Ile łącznie kątów prostych powstaje?',
        '4 liczby', ['2 monety', '1 moneta', '8 kątów'],
        'Po lewej stronie przecięcia jest po 1 kącie prostym u góry i u dołu (2 kąty), a po prawej również u góry i u dołu (2 kąty) — razem 4 kąty proste!',
        { mode: 'fill', trap: 'Pomijanie górnych lub dolnych kątów przy liczeniu kątów prostych w literze H' });
    },
    function () { // T17 [陷阱] 過直線外一點能畫多少條垂直線？（只能畫 1 條！）
      return H.mkQ(2, 'Ile co najwyżej prostych prostopadłych do danej prostej można poprowadzić przez punkt P leżący poza tą prostą?',
        'Można narysować tylko 1', ['Można narysować 2', 'Można narysować nieskończenie wiele', 'Nie można narysować ani jednej'],
        'Przez punkt leżący poza prostą przechodzi dokładnie 1 prosta prostopadła do danej prostej!',
        { mode: 'mc', trap: 'Przez punkt poza prostą przechodzi tylko 1 prosta prostopadła' });
    },
    function () { // T18 [陷阱] 垂直是「互相」的（不能只說一條線是垂直線）
      return H.mkQ(2, 'Prosta A i prosta B przecinają się pod kątem prostym. Które z poniższych stwierdzeń jest najdokładniejsze?',
        'Prosta A jest prostopadła do prostej B, a prosta B jest prostopadła do prostej A (są wzajemnie prostopadłe)',
        ['Tylko prosta A jest prostopadła, a prosta B nie', 'Tylko pozioma linia nazywa się prostopadłą', 'Obie proste są do siebie równoległe'],
        'Prostopadłość to relacja „wzajemna” między dwiema prostymi — nie można powiedzieć o jednej prostej w oderwaniu, że jest prostopadła.',
        { mode: 'mc', trap: 'Relacja prostopadłości jest wzajemna (symetryczna)' });
    },
    function () { // T19 [高階] 漢字「田」字格共有多少個小直角？（思考題）
      return H.mkQ(3, '(Zadanie na myślenie) Narysuj linijką znak „田” złożony z 4 małych kwadratów. Ile łącznie kątów prostych 90° zawierają te 4 małe kwadraty? (Każdy mały kwadrat ma 4 kąty)',
        '16 kątów', ['4 liczby', '8 kątów', '12 liczb'],
        'Każdy mały kwadrat ma wewnątrz 4 kąty proste, więc 4 × 4 = 16 kątów prostych!',
        { mode: 'fill', trap: 'Siatka „田” zawiera 4 × 4 = 16 wewnętrznych kątów prostych' });
    },
    function () { // T20 [高階] 兩條垂直線與第三條線構成直角三角形
      return H.mkQ(3, '(Zadanie na myślenie) Narysuj na kartce dwa prostopadłe do siebie odcinki AB i BC (przecinające się w punkcie B), a następnie połącz punkty A i C linią prostą. Jaka figura powstanie?',
        'Trójkąt prostokątny', ['Kwadrat', 'Prostokąt', 'Trójkąt równoboczny'],
        'Trzy proste boki tworzą trójkąt, a kąt przy wierzchołku B jest prosty, więc na pewno powstanie trójkąt prostokątny!',
        { mode: 'mc', trap: 'Połączenie końców dwóch odcinków prostopadłych zawsze tworzy trójkąt prostokątny' });
    }
  ];

  // =========================================================================
  // 15. MATH-P2-15-QUADS：正方形與長方形的邊角特性（20 種題型）
  // =========================================================================
  B.P2['MATH-P2-15-QUADS'] = [
    function () { // T01 正方形的核心特性
      return H.mkQ(1, 'Który z poniższych opisów „kwadratu” jest w pełni poprawny?',
        'Wszystkie cztery boki mają równą długość, a wszystkie cztery kąty są proste',
        ['Tylko dwie pary przeciwległych boków są równe, a wszystkie cztery kąty są proste', 'Wszystkie cztery boki są równe, ale nie ma kątów prostych', 'Tylko trzy kąty są proste'],
        'Kwadrat spełnia oba warunki naraz: 4 boki równej długości + 4 kąty proste.', { mode: 'mc' });
    },
    function () { // T02 長方形的核心特性
      return H.mkQ(1, 'Który z poniższych opisów „prostokąta” jest „poprawny”?',
        'Przeciwległe boki mają równą długość, a wszystkie cztery kąty są proste',
        ['Wszystkie cztery boki muszą mieć równą długość', 'Tylko dwa kąty są proste', 'Brak boków równoległych do siebie'],
        'Prostokąt ma dwie pary równych boków przeciwległych oraz wszystkie cztery kąty proste.', { mode: 'mc' });
    },
    function () { // T03 已知正方形一邊求另外三邊
      var s = H.ri(5, 16);
      return H.mkQ(1, 'Jeden z boków kwadratu ma długość ' + s + ' cm. Jaką długość w cm ma każdy z pozostałych trzech boków?',
        'Wszystkie mają po ' + s + ' cm', ['Wszystkie mają po ' + (s * 2) + ' cm', 'Nie da się ustalić', 'Odpowiednio ' + s + ', ' + (s + 2) + ', ' + (s + 2) + ' cm'],
        'Wszystkie cztery boki kwadratu są równe, więc każdy z nich ma ' + s + ' cm。', { mode: 'mc' });
    },
    function () { // T04 已知長方形長與闊求另外兩邊
      var L = H.ri(9, 18), W = H.ri(4, 8);
      return H.mkQ(1, 'Górny bok prostokąta ma długość ' + L + ' cm, a lewy bok ma długość ' + W + ' cm. Jakie długości w cm mają jego dolny i prawy bok?',
        'Dolny bok: ' + L + ' cm, prawy bok: ' + W + ' cm',
        ['Dolny bok: ' + W + ' cm, prawy bok: ' + L + ' cm', 'Oba mają po ' + L + ' cm', 'Oba mają po ' + W + ' cm'],
        'Przeciwległe boki prostokąta są równe: dolny bok = górny bok = ' + L + ' cm, prawy bok = lewy bok = ' + W + ' cm。', { mode: 'mc' });
    },
    function () { // T05 正方形與長方形的相同點
      return H.mkQ(1, 'Co „wspólnego” mają kwadrat i prostokąt?',
        'Oba mają 4 proste boki, równe boki przeciwległe i 4 kąty proste',
        ['Wszystkie 4 boki zawsze muszą być równe', 'Oba mają tylko 2 kąty proste', 'Żaden z nich nie jest czworokątem'],
        'Oba są czworokątami, mają 4 kąty proste oraz przeciwległe boki równe i równoległe.', { mode: 'mc' });
    },
    function () { // T06 選飲管砌長方形
      return H.mkQ(1, 'Aby ułożyć „prostokąt” z 4 słomek, który zestaw słomek należy wybrać?',
        '5 cm, 5 cm, 8 cm, 8 cm', ['5 cm, 6 cm, 7 cm, 8 cm', '4 cm, 4 cm, 4 cm, 7 cm', '3 cm, 5 cm, 8 cm, 8 cm'],
        'Przeciwległe boki prostokąta są równe, więc potrzebne są dwie pary słomek równej długości (5, 5 oraz 8, 8).', { mode: 'mc' });
    },
    function () { // T07 選飲管砌正方形
      return H.mkQ(1, 'Aby ułożyć kwadrat z 4 słomek, jakie muszą być długości tych 4 słomek?',
        'Wszystkie 4 słomki muszą mieć dokładnie taką samą długość', ['2 długie i 2 krótkie', '3 równej długości i 1 inna', 'Wszystkie 4 zupełnie różnej długości'],
        'Wszystkie cztery boki kwadratu muszą mieć dokładnie taką samą długość.', { mode: 'mc' });
    },
    function () { // T08 正方形四邊總長（周界概念預熱）
      var s = H.ri(4, 9);
      return H.mkQ(1, 'Aby uformować z drutu kwadrat o boku ' + s + ' cm, ile łącznie cm drutu potrzeba?',
        (s * 4) + ' cm', [(s * 2) + ' cm', (s + 4) + ' cm', (s * 3) + ' cm'],
        'Cztery boki są równe: ' + s + ' × 4 = ' + (s * 4) + ' cm。', { mode: 'fill' });
    },
    function () { // T09 長方形四邊總長
      var L = H.ri(7, 12), W = H.ri(3, 6), tot = L + L + W + W;
      return H.mkQ(1, 'Prostokątna kartka ma długość ' + L + ' cm i szerokość ' + W + ' cm. Jaka jest suma długości wszystkich jej czterech boków w cm?',
        tot + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        L + ' + ' + W + ' + ' + L + ' + ' + W + ' = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T10 釘板圍正方形（每邊格數相同）
      var g = H.ri(3, 6);
      return H.mkQ(1, 'Budując kwadrat na kwadratowym geoplanie (tablicy z kołkami), jeśli górny bok zajmuje ' + g + ' jednostek, to ile jednostek powinien zajmować lewy bok?',
        g + ' jednostek', [(g * 2) + ' jednostek', (g - 1) + ' jednostek', (g + 1) + ' jednostek'],
        'Wszystkie boki kwadratu są równej długości, więc każdy bok zajmuje ' + g + ' jednostek.', { mode: 'fill' });
    },
    function () { // T11 四邊形基本邊與頂點數
      return H.mkQ(1, 'Ile prostych boków i ile wierzchołków ma każdy czworokąt?',
        '4 proste boki, 4 wierzchołki', ['3 proste boki, 3 wierzchołki', '4 proste boki, 2 wierzchołki', '5 prostych boków, 5 wierzchołków'],
        'Czworokąt, jak sama nazwa wskazuje, ma 4 proste boki i 4 kąty (wierzchołki).', { mode: 'mc' });
    },
    function () { // T12 兩個相同正方形並排拼成甚麼圖形
      return H.mkQ(1, 'Jeśli złożymy obok siebie dwa identyczne kwadraty, jaka figura powstanie?',
        'Prostokąt', ['Kwadrat', 'trójkąt', 'koło'],
        'Po złożeniu obok siebie długość podwaja się, a szerokość pozostaje bez zmian, zaś wszystkie cztery kąty są nadal proste — powstaje więc prostokąt!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 香港集合包含定義：正方形是特殊的長方形！（核心必考！）
      return H.mkQ(2, 'Zgodnie z klasyfikacją czworokątów w matematyce szkoły podstawowej w Hongkongu, które z poniższych stwierdzeń jest „poprawne”?',
        'Kwadrat jest szczególnym przypadkiem prostokąta (kwadrat należy do prostokątów)',
        ['Kwadrat nie należy do prostokątów', 'Wszystkie prostokąty są kwadratami', 'Prostokąt nie jest czworokątem'],
        'Prostokąt ma z definicji «cztery kąty proste i równe przeciwległe boki». Kwadrat spełnia oba te warunki, więc jest szczególnym rodzajem prostokąta!',
        { mode: 'mc', trap: 'Definicja zawierania: kwadrat należy do prostokątów' });
    },
    function () { // T14 [陷阱] 旋轉 45° 斜放的正方形「仍然是正方形」（不是變了菱形就不是正方形！）
      return H.mkQ(2, 'Jeśli obrócimy kwadratową kartkę o 45°, stawiając ją narożnikiem do góry (jak diament), czy nadal jest kwadratem?',
        'Nadal jest kwadratem (obrót figury nie zmienia jej kształtu)',
        ['Nie, stała się trójkątem', 'Nie, kwadrat musi leżeć płasko', 'Stała się figurą bez kątów prostych'],
        'Obrót nie zmienia długości boków ani kątów prostych! Nadal ma cztery równe boki i cztery kąty proste, więc wciąż jest kwadratem!',
        { mode: 'mc', trap: 'Obrócony o 45° kwadrat nadal jest kwadratem' });
    },
    function () { // T15 [陷阱] 從長方形紙剪出「最大」正方形，邊長等於長方形的「闊」！
      var L = H.ri(11, 18), W = H.ri(6, 10);
      return H.mkQ(2, 'Z prostokątnej kartki o długości ' + L + ' cm i szerokość ' + W + ' cm wycięto «największy możliwy kwadrat». Ile cm ma bok tego kwadratu?',
        W + ' cm', [L + ' cm', (L - W) + ' cm', Math.round((L + W) / 2) + ' cm'],
        'Wszystkie boki kwadratu są równe, więc maksymalny bok wyznacza krótsza «szerokość»: ' + W + ' cm (gdyby wziąć ' + L + ' cm, kartka byłaby za wąska!).',
        { mode: 'fill', trap: 'Największy kwadrat z prostokąta ma bok równy szerokości' });
    },
    function () { // T16 [陷阱] 承上：剪去最大正方形後，餘下的長方形長與闊是多少？
      var L = 14, W = 9; // 餘下 9 cm × 5 cm！
      return H.mkQ(2, 'Z prostokątnej kartki o długości ' + L + ' cm i szerokość ' + W + ' cm odcięto największy możliwy kwadrat (o boku ' + W + ' cm). Ile cm mają długość i szerokość pozostałego mniejszego prostokąta?',
        W + ' cm i ' + (L - W) + ' cm',
        [L + ' cm i ' + (L - W) + ' cm', (L - W) + ' cm i ' + (L - W) + ' cm', W + ' cm i ' + W + ' cm'],
        'Początkowa długość ' + L + ' cm minus ' + W + ' cm daje ' + (L - W) + ' cm, a drugi bok to nadal ' + W + ' cm!',
        { mode: 'mc', trap: 'Wymiary reszty prostokąta po odcięciu największego kwadratu' });
    },
    function () { // T17 [陷阱] 最少用多少個相同的正方形才能拼成一個「更大」的正方形？（4 個，不是 2 個！）
      return H.mkQ(2, 'Ile co najmniej jednakowych małych kwadratowych kartoników potrzeba, aby bez nakładania ułożyć z nich «większy kwadrat»?',
        '4 kartoniki (2 × 2)', ['2 kartoniki', '3 kartoniki', '6 kartoników'],
        'Z 2 powstaje prostokąt, a z 3 kształt litery L lub pasek. Aby ułożyć większy kwadrat, potrzeba co najmniej 2 × 2 = 4 kartoników!',
        { mode: 'mc', trap: 'Do ułożenia większego kwadratu potrzeba co najmniej 4 (nie 2)' });
    },
    function () { // T18 [陷阱] 已知四邊總長求正方形邊長
      var s = H.ri(6, 12), tot = s * 4;
      return H.mkQ(2, 'Sznurek o długości ' + tot + ' centymetrów dokładnie tworzy obwód kwadratu. Ile centymetrów ma bok tego kwadratu?',
        s + ' cm', [(tot / 2) + ' cm', (tot - 4) + ' cm', (s + 2) + ' cm'],
        'Kwadrat ma cztery równe boki: ' + tot + ' ÷ 4 = ' + s + ' cm.',
        { mode: 'fill', trap: 'Wyznaczanie boku kwadratu z obwodu' });
    },
    function () { // T19 [高階] 數「田」字格內共有多少個正方形（4 小 ＋ 1 大 ＝ 5 個！）
      return H.mkQ(3, '(Zadanie na myślenie) Z 4 jednakowych małych kwadratów ułożono kratkę 2 × 2 (kształt znaku «田»). Ile łącznie kwadratów można policzyć na całym rysunku? (Nie zapomnij o dużym kwadracie zewnętrznym!)',
        '5 liczb', ['4 liczby', '6 liczb', '8 kątów'],
        '4 małe kwadraty + 1 duży kwadrat zewnętrzny = 5 kwadratów!',
        { mode: 'fill', trap: 'Pominięcie dużego kwadratu przy liczeniu figur złożonych' });
    },
    function () { // T20 [高階] 數 3 格並排長條中共有多少個長方形（3＋2＋1 ＝ 6 個！）
      return H.mkQ(3, '(Zadanie na myślenie) 3 małe prostokąty ułożono obok siebie w jeden długi pasek (jak trzy połączone wagony pociągu). Ile łącznie różnych prostokątów można policzyć na tym rysunku?',
        '6 liczb', ['3 razy', '4 liczby', '5 liczb'],
        '3 pojedyncze + 2 złożone z dwóch części + 1 duży z trzech części = 3 + 2 + 1 = 6 prostokątów!',
        { mode: 'fill', trap: 'Pominięcie prostokątów złożonych z 2 i 3 części przy liczeniu' });
    }
  ];

  // =========================================================================
  // 16. MATH-P2-16-COMPASS：四個主要方向（東、南、西、北，20 種題型）
  // =========================================================================
  function genMap2() {
    var ps = H.pickN(['szkoła', 'park', 'centrum handlowe', 'basen', 'biblioteka', 'Stacja', 'Poczta', 'Altana'], 5);
    return { N: ps[0], S: ps[1], E: ps[2], W: ps[3], C: ps[4], svg: H.SVG2.compass4(ps[0], ps[1], ps[2], ps[3], ps[4]) };
  }

  B.P2['MATH-P2-16-COMPASS'] = [
    function () { // T01 看十字地圖讀北方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Spójrz na rysunek: « ' + m.N + '” stoi przy „ ' + m.C + ' » znajduje się w którym kierunku?',
        'północ', ['południe', 'wschód', 'zachód'],
        'Róża wiatrów wskazuje północ u góry; ' + m.N + ' Jaki dzień wypada między: ' + m.C + ' znajduje się powyżej, czyli na północ.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 看十字地圖讀南方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Spójrz na rysunek: « ' + m.S + '” stoi przy „ ' + m.C + ' » znajduje się w którym kierunku?',
        'południe', ['północ', 'wschód', 'zachód'],
        'Północ u góry, południe na dole; ' + m.S + ' Jaki dzień wypada między: ' + m.C + ' znajduje się poniżej, czyli na południe.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 看十字地圖讀東方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Spójrz na rysunek: « ' + m.E + '” stoi przy „ ' + m.C + ' » znajduje się w którym kierunku?',
        'wschód', ['zachód', 'północ', 'południe'],
        'Zachód po lewej, wschód po prawej; ' + m.E + ' Jaki dzień wypada między: ' + m.C + ' znajduje się po prawej, czyli na wschód.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T04 看十字地圖讀西方（附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Spójrz na rysunek: « ' + m.W + '” stoi przy „ ' + m.C + ' » znajduje się w którym kierunku?',
        'zachód', ['wschód', 'północ', 'południe'],
        'Zachód po lewej, wschód po prawej; ' + m.W + ' Jaki dzień wypada między: ' + m.C + ' znajduje się po lewej, czyli na zachód.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T05 給方向找地點（附 SVG）
      var m = genMap2();
      var pack = H.pick([['północ', m.N], ['południe', m.S], ['wschód', m.E], ['zachód', m.W]]);
      var bads = [m.N, m.S, m.E, m.W].filter(function (x) { return x !== pack[1]; });
      return H.mkQ(1, 'Spójrz na rysunek: co znajduje się względem « ' + m.C + '"【' + pack[0] + ']?',
        pack[1], bads,
        'Patrząc od ' + m.C + ' w kierunku ' + pack[0] + ' widać właśnie ' + pack[1] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T06 太陽升起與落下方向
      return H.mkQ(1, 'Z którego kierunku Słońce wschodzi każdego ranka, a w którym zachodzi wieczorem?',
        'Wschodzi na wschodzie, zachodzi na zachodzie', ['Wschodzi na zachodzie, zachodzi na wschodzie', 'Wschodzi na północy, zachodzi na południu', 'Wschodzi na południu, zachodzi na północy'],
        'Słońce wschodzi na wschodzie, a zachodzi na zachodzie.', { mode: 'mc' });
    },
    function () { // T07 東與西相對、南與北相對
      var pack = H.pick([['wschód', 'zachód'], ['zachód', 'wschód'], ['północ', 'południe'], ['południe', 'północ']]);
      return H.mkQ(1, 'Który kierunek jest dokładnie przeciwny do kierunku « ' + pack[0] + ' »?',
        pack[1], [pack[0], pack[0] === 'wschód' || pack[0] === 'zachód' ? 'północ' : 'wschód', pack[0] === 'wschód' || pack[0] === 'zachód' ? 'południe' : 'zachód'],
        'Wschód jest przeciwny do zachodu, a południe do północy.', { mode: 'mc' });
    },
    function () { // T08 面向北方時的左右前後
      return H.mkQ(1, 'Gdy stoisz przodem na «północ», jakie trzy kierunki masz odpowiednio za plecami, po lewej i po prawej stronie?',
        'Za plecami południe, po lewej zachód, po prawej wschód',
        ['Za plecami południe, po lewej wschód, po prawej zachód', 'Za plecami wschód, po lewej zachód, po prawej południe', 'Za plecami zachód, po lewej południe, po prawej wschód'],
        'Stojąc przodem na północ: przód – północ, tył – południe, lewo – zachód, prawo – wschód.', { mode: 'mc' });
    },
    function () { // T09 面向東方時的左右前後
      return H.mkQ(1, 'Rano Janek stoi przodem do wschodzącego Słońca (na wschód). Jaki kierunek ma za plecami?',
        'zachód', ['wschód', 'północ', 'południe'],
        'Stojąc przodem na wschód, za plecami ma dokładnie przeciwny zachód.', { mode: 'mc' });
    },
    function () { // T10 順時針四方向順序
      return H.mkQ(1, 'W jakiej kolejności kompas wskazuje kierunki, zaczynając od «północy» i poruszając się «zgodnie z ruchem wskazówek zegara»?',
        'Północ → Wschód → Południe → Zachód', ['Północ → Zachód → Południe → Wschód', 'Północ → Południe → Wschód → Zachód', 'Wschód → Północ → Zachód → Południe'],
        'Kolejność zgodna z ruchem wskazówek zegara: «Północ, Wschód, Południe, Zachód».', { mode: 'mc' });
    },
    function () { // T11 辨別指南針工具用途
      return H.mkQ(1, 'Gdy zgubimy się na wycieczce, który przyrząd pomoże nam rozpoznać wschód, południe, zachód i północ?',
        'Kompas', ['Linijka', 'Waga', 'Miarka z podziałką'],
        'Kompas wykorzystuje pole magnetyczne Ziemi, wskazując kierunek północ–południe.', { mode: 'mc' });
    },
    function () { // T12 由南走到北（經過中心，附 SVG）
      var m = genMap2();
      return H.mkQ(1, 'Spójrz na rysunek. Zosia wyrusza z « ' + m.S + ' », mija « ' + m.C + ' » i idzie do « ' + m.N + ' ». W którym kierunku cały czas idzie?',
        'północ', ['południe', 'wschód', 'zachód'],
        'Idzie prosto z dołu do góry, czyli na północ.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 參考點互換：「A 在 B 的東方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES);
      return H.mkQ(2, pl[0] + ' Jaki dzień wypada między: ' + pl[1] + ' na wschód. W takim razie ' + pl[1] + ' Jaki dzień wypada między: ' + pl[0] + ' znajduje się w którym kierunku?',
        'zachód', ['wschód', 'północ', 'południe'],
        'Po zamianie punktu odniesienia kierunek musi być przeciwny: ' + pl[1] + ' Jaki dzień wypada między: ' + pl[0] + ' na zachód!',
        { mode: 'mc', trap: 'Zamiana punktu odniesienia odwraca kierunek' });
    },
    function () { // T14 [陷阱] 面向「南方」時，左面是東方、右面是西方！（勿套用左西右東！）
      return H.mkQ(2, 'Maja stoi przodem na «południe». Który kierunek ma po swojej [prawej stronie]? (Uważaj, żeby nie pomylić ze wschodem!)',
        'zachód', ['wschód', 'północ', 'południe'],
        'Gdy stoisz przodem na południe, ciało jest odwrócone o pół obrotu: po lewej jest wschód, a po prawej zachód!',
        { mode: 'mc', trap: 'Odwrócenie lewej i prawej strony przy patrzeniu na południe' });
    },
    function () { // T15 [陷阱] 面向「西方」時，右面是北方！
      return H.mkQ(2, 'Wieczorem Kacper stoi przodem do zachodzącego Słońca (na zachód). Który kierunek ma po swojej [prawej stronie]?',
        'północ', ['południe', 'wschód', 'zachód'],
        'Stojąc przodem na zachód, zgodnie z ruchem wskazówek zegara (zachód → północ) po prawej jest północ!',
        { mode: 'mc', trap: 'Prawa strona to północ przy patrzeniu na zachód' });
    },
    function () { // T16 [陷阱] 非中心參考點問答（「中心在東邊建築的哪一方」，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Spójrz na rysunek: « ' + m.C + '” stoi przy „ ' + m.E + ' » znajduje się w którym kierunku? (Uwaga: punktem odniesienia jest « ' + m.E + ' »!)',
        'zachód', ['wschód', 'północ', 'południe'],
        'Stojąc w miejscu ' + m.E + ' i patrząc w stronę ' + m.C + ' znajduje się po lewej, czyli na zachód!',
        { mode: 'mc', svg: m.svg, trap: 'Punkt odniesienia nie leży na środku rysunku' });
    },
    function () { // T17 [陷阱] 兩步路線（先向西、再向南，附 SVG）
      var m = genMap2();
      return H.mkQ(2, 'Spójrz na rysunek. Janek idzie najpierw z « ' + m.E + ' » do « ' + m.C + ' », a potem do « ' + m.S + ' ». W jakich dwóch kierunkach kolejno idzie?',
        'Najpierw na zachód, potem na południe', ['Najpierw na wschód, potem na południe', 'Najpierw na zachód, potem na północ', 'Najpierw na południe, potem na zachód'],
        m.E + ' → ' + m.C + ' oznacza ruch w lewo (na zachód), ' + m.C + ' → ' + m.S + ' oznacza ruch w dół (na południe).',
        { mode: 'mc', svg: m.svg, trap: 'Określanie dwóch kolejnych kierunków ruchu' });
    },
    function () { // T18 [陷阱] 吹「北風」是從北方吹向南方！
      return H.mkQ(2, 'Zimą wieje «wiatr północny» (wiatr wiejący z północy). W którym kierunku powiewa flaga na boisku szkolnym?',
        'południe', ['północ', 'wschód', 'zachód'],
        'Wiatr północny wieje z północy na południe, więc flaga powiewa na południe!',
        { mode: 'mc', trap: 'Kierunek wiatru oznacza skąd wieje; flaga powiewa w stronę przeciwną' });
    },
    function () { // T19 [高階] 根據線索排列四座建築位置（推理題）
      return H.mkQ(3, '(Zadanie logiczne) Cztery sklepy stoją w jednym rzędzie z zachodu na wschód: piekarnia jest na zachód od księgarni, sklep z zabawkami jest na wschód od księgarni, a kwiaciarnia jest na zachód od piekarni. Który sklep stoi najbardziej na [zachodzie]?',
        'Kwiaciarnia', ['piekarnia', 'księgarnia', 'sklep z zabawkami'],
        'Kolejność z zachodu na wschód: kwiaciarnia → piekarnia → księgarnia → sklep z zabawkami; najbardziej na zachodzie jest kwiaciarnia!',
        { mode: 'mc', trap: 'Wnioskowanie o kolejności w rzędzie wschód–zachód' });
    },
    function () { // T20 [高階] 兩次連續轉向定位
      return H.mkQ(3, '(Zadanie na myślenie) Janek stał przodem na «północ». Najpierw wykonał «obrót w prawo», a potem «w tył zwrot». W którym kierunku jest zwrócony na końcu?',
        'zachód', ['wschód', 'południe', 'północ'],
        'Przodem na północ → obrót w prawo daje «wschód» → w tył zwrot (kierunek przeciwny) daje «zachód»!',
        { mode: 'mc', trap: 'Obrót w prawo i następnie w tył zwrot' });
    }
  ];

  // =========================================================================
  // 17. MATH-P2-17-PICTO：象形圖（一格代表 1，20 種題型，全數附零劇透 SVG！）
  // =========================================================================
  function genPicto() {
    var cats = H.pickN(['jabłko', 'pomarańcza', 'banan', 'winogrona', 'Arbuz', 'Truskawka'], 4);
    var vals = H.shuffle([3, 5, 6, 8]);
    return { cats: cats, vals: vals, svg: H.SVG2.pictoChart(cats, vals, 'os.') };
  }

  B.P2['MATH-P2-17-PICTO'] = [
    function () { // T01 點數單項數量（附 SVG）
      var p = genPicto(), idx = H.ri(0, 3);
      return H.mkQ(1, 'Spójrz na wykres obrazkowy (każdy ● oznacza 1 osobę). Ile osób lubi jeść « ' + p.cats[idx] + ' »?',
        p.vals[idx] + ' os.', [(p.vals[idx] + 1) + ' os.', (p.vals[idx] - 1) + ' os.', (p.vals[idx] + 2) + ' os.'],
        'Policz kropki w rzędzie « ' + p.cats[idx] + ' » — jest ich łącznie ' + p.vals[idx] + ' = ' + p.vals[idx] + ' uczniów.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T02 找出最多人喜歡的項目（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), idx = p.vals.indexOf(mx);
      return H.mkQ(1, 'Spójrz na wykres obrazkowy. Który owoc jest najbardziej lubiany przez uczniów?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' ma łącznie ' + mx + ' ● — najwięcej spośród czterech owoców.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T03 找出最少人喜歡的項目（SVG）
      var p = genPicto(), mn = Math.min.apply(null, p.vals), idx = p.vals.indexOf(mn);
      return H.mkQ(1, 'Spójrz na wykres obrazkowy. Który owoc lubi najmniej uczniów?',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        p.cats[idx] + ' ma tylko ' + mn + ' ● — najmniej spośród czterech owoców.',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T04 最多與最少相差多少人（SVG）
      var p = genPicto(), mx = Math.max.apply(null, p.vals), mn = Math.min.apply(null, p.vals);
      return H.mkQ(1, 'Na podstawie wykresu oblicz, o ile osób więcej lubi owoc najpopularniejszy niż najmniej popularny.',
        (mx - mn) + ' os.', [(mx + mn) + ' os.', mx + ' os.', mn + ' os.'],
        mx + ' − ' + mn + ' = ' + (mx - mn) + ' uczniów.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T05 計算全部總人數（SVG）
      var p = genPicto(), tot = p.vals[0] + p.vals[1] + p.vals[2] + p.vals[3];
      return H.mkQ(1, 'Na podstawie wykresu podaj, ilu uczniów [łącznie] zapytano w tej ankiecie.',
        tot + ' dzieci', [(tot - 2) + ' dzieci', (tot + 2) + ' dzieci', (tot - p.vals[0]) + ' dzieci'],
        p.vals.join(' + ') + ' = ' + tot + ' uczniów.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T06 兩指定項目合共人數（SVG）
      var p = genPicto(), sum = p.vals[0] + p.vals[1];
      return H.mkQ(1, 'Na podstawie wykresu podaj, ilu uczniów łącznie lubi « ' + p.cats[0] + '” i „ ' + p.cats[1] + ' » razem?',
        sum + ' os.', [Math.abs(p.vals[0] - p.vals[1]) + ' os.', (sum + 1) + ' os.', (p.vals[2] + p.vals[3]) + ' os.'],
        p.vals[0] + ' + ' + p.vals[1] + ' = ' + sum + ' uczniów.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T07 兩指定項目相差人數（SVG）
      var p = genPicto(), diff = Math.abs(p.vals[1] - p.vals[2]);
      return H.mkQ(1, 'Na podstawie wykresu podaj, ilu uczniów łącznie lubi « ' + p.cats[1] + '” i „ ' + p.cats[2] + ' » — jaka jest różnica w liczbie osób?',
        diff + ' os.', [(p.vals[1] + p.vals[2]) + ' os.', (diff + 1) + ' os.', Math.max(p.vals[1], p.vals[2]) + ' os.'],
        Math.max(p.vals[1], p.vals[2]) + ' − ' + Math.min(p.vals[1], p.vals[2]) + ' = ' + diff + ' uczniów.',
        { mode: 'fill', svg: p.svg });
    },
    function () { // T08 找出第 2 受歡迎的項目（SVG）
      var p = genPicto(), sorted = p.vals.slice().sort(function (a, b) { return b - a; });
      var secondV = sorted[1], idx = p.vals.indexOf(secondV);
      return H.mkQ(1, 'Na podstawie wykresu podaj, który owoc zajął «2. miejsce» pod względem popularności.',
        p.cats[idx], p.cats.filter(function (_, i) { return i !== idx; }),
        'Od największej do najmniejszej liczby: 8, 6, 5, 3; na 2. miejscu (6 osób) jest ' + p.cats[idx] + '。',
        { mode: 'mc', svg: p.svg });
    },
    function () { // T09 象形圖繪製規則常識
      return H.mkQ(1, 'Dlaczego podczas rysowania «wykresu obrazkowego» każdy symbol i odstępy między nimi muszą być jednakowej wielkości?',
        'Aby można było bezpośrednio porównywać długości rzędów bez złudzenia optycznego',
        ['Ponieważ im większa liczba, tym większy powinien być rysunek', 'Tylko dla ozdoby, wcale nie trzeba ich wyrównywać', 'Rysowanie różnych wielkości ułatwia liczenie'],
        'Jednolity rozmiar i równe odstępy obrazków pozwalają dokładnie porównać liczebności po długości rzędów!', { mode: 'mc' });
    },
    function () { // T10 寵物統計象形圖讀數（SVG）
      var cats = ['piesek', 'kotek', 'Chomik', 'Złota rybka'], vals = H.shuffle([4, 6, 7, 2]);
      var idx = H.ri(0, 3);
      return H.mkQ(1, 'Wykres przedstawia liczbę zwierząt domowych uczniów klasy 2B (każdy ● oznacza 1 szt.). Ile razem uczniowie mają zwierząt „ ' + cats[idx] + '"?',
        vals[idx] + ' szt.', [(vals[idx] + 1) + ' szt.', (vals[idx] - 1) + ' szt.', (vals[idx] + 2) + ' szt.'],
        'Policz przy elemencie „ ' + cats[idx] + '” ma w rzędzie łącznie ' + vals[idx] + ' szt.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'szt.') });
    },
    function () { // T11 兩組一樣多的象形圖辨識（SVG）
      var cats = ['Czerwony', 'Niebieski', 'Żółty', 'Zielony'], vals = [5, 7, 5, 3];
      return H.mkQ(1, 'Spójrz na piktogram. Które dwa kolory lubi „tyle samo” osób?',
        'Czerwony i żółty', ['Czerwony i niebieski', 'Niebieski i zielony', 'Żółty i zielony'],
        'Czerwony i żółty mają po tyle samo: po 5 ● (5 osób).',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'os.') });
    },
    function () { // T12 倍數比較（剛好是 2 倍，SVG）
      var cats = ['piłka nożna', 'piłka do koszykówki', 'Pływanie', 'Bieganie'], vals = [8, 4, 5, 7];
      return H.mkQ(1, 'Spójrz na wykres. Ile razy więcej osób lubi „piłkę nożną” niż „koszykówkę”?',
        '2 razy', ['4 razy', '3 razy', '12 razy'],
        'Piłka nożna: 8 osób ÷ koszykówka: 4 osoby = 2 razy.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'os.') });
    },
    function () { // T13 [陷阱] 轉投／新增後誰變最多？（SVG）
      var cats = ['jabłko', 'pomarańcza', 'banan', 'winogrona'], vals = [6, 7, 4, 5];
      return H.mkQ(2, 'Spójrz na wykres. Jeśli dziś dołączyło 3 nowych uczniów, którzy lubią „jabłka”, który owoc jest teraz najpopularniejszy i ile osób go lubi?',
        'Jabłko, 9 osób', ['Pomarańcza, 7 osób', 'Jabłko, 6 osób', 'Pomarańcza, 10 osób'],
        'Jabłka lubiło 6 osób + 3 osoby = 9 osób, co przewyższa pomarańcze (7 osób)!',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'os.'), trap: 'Dodanie nowych osób zmienia kolejność' });
    },
    function () { // T14 [陷阱] 問「還差幾人」才與最多的一樣多（SVG）
      var cats = ['autobus', 'Metro', 'Autobus szkolny', 'Pieszo'], vals = [5, 9, 6, 4];
      return H.mkQ(2, 'Spójrz na wykres. O ilu więcej uczniów musiałoby jeździć „autobusem”, aby zrównać się z najpopularniejszym środkiem transportu?',
        '4 osoby', ['5 osób', '9 osób', '14 osób'],
        'Najwięcej osób jeździ metrem (9 osób), a autobusem 5 osób; brakuje 9 - 5 = 4 osoby.',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'os.'), trap: 'Wyrównanie różnicy do najliczniejszej grupy' });
    },
    function () { // T15 [陷阱] 條件篩選（超過 5 人的項目合共幾人？SVG）
      var cats = ['Rysowanie', 'Taniec', 'Śpiew', 'Szachy'], vals = [7, 4, 6, 5];
      return H.mkQ(2, 'Spójrz na wykres. Ile łącznie osób uczęszcza na koła zainteresowań, w których jest [więcej niż 5 osób] (bez grup liczących dokładnie 5 osób)?',
        '13 osób', ['18 osób', '22 osoby', '7 osób'],
        '„Więcej niż 5 osób” nie obejmuje szachów (dokładnie 5 osób)! Tylko rysowanie (7) i śpiew (6), razem 7 + 6 = 13 osób!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'os.'), trap: '„Więcej niż 5” nie zawiera samej liczby 5' });
    },
    function () { // T16 [陷阱] 某組數量是 0 的象形圖（漏看 0 組！）
      var cats = ['Słonecznie', 'Pochmurno', 'Deszczowo', 'Wichura'], vals = [8, 5, 3, 0];
      return H.mkQ(2, 'Wykres przedstawia pogodę z ostatnich 16 dni. Przez ile dni była „wichura”? O ile więcej było dni słonecznych niż deszczowych?',
        'Wichura: 0 dni; o 5 dni słonecznych więcej niż deszczowych',
        ['Wichura: 1 dzień; o 5 dni słonecznych więcej niż deszczowych', 'Wichura: 0 dni; o 3 dni słoneczne więcej niż deszczowych', 'Wichura: 0 dni; o 11 dni słonecznych więcej niż deszczowych'],
        'Brak obrazków przy wichurze oznacza 0 dni; słoneczne 8 - deszczowe 3 = o 5 dni więcej.',
        { mode: 'mc', svg: H.SVG2.pictoChart(cats, vals, 'dni'), trap: 'Pusty rząd oznacza 0' });
    },
    function () { // T17 [陷阱] 兩組之和比另一組多多少（SVG）
      var cats = ['babeczka', 'bułka', 'Ciasto', 'herbatnik'], vals = [6, 5, 8, 4];
      return H.mkQ(2, 'Spójrz na wykres. O ilu więcej uczniów kupiło „babeczki jajeczne” i „chleb” razem niż „ciasto”?',
        '3 osoby', ['11 osób', '19 osób', '2 osoby'],
        'Babeczki jajeczne 6 + chleb 5 = 11 osób; o 11 - 8 = 3 osoby więcej niż ciasto (8 osób).',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'os.'), trap: 'Najpierw dodaj dwie grupy, a potem odejmij trzecią' });
    },
    function () { // T18 [陷阱] 反推缺席人數（全班 28 人，圖中只訪問了 22 人！）
      var cats = ['Wiosna', 'Lato', 'Jesień', 'Zima'], vals = [5, 7, 4, 6]; // sum = 22
      return H.mkQ(2, 'Klasa 2A liczy 26 uczniów. Wykres przedstawia ulubione pory roku obecnych dziś uczniów (każdy wybrał 1). Ilu uczniów było dziś [nieobecnych] i nie głosowało?',
        '4 dzieci', ['22 osoby', '5 dzieci', '6 osób'],
        'Zagłosowało = 5 + 7 + 4 + 6 = 22 osoby; nieobecnych = 26 - 22 = 4 osoby!',
        { mode: 'fill', svg: H.SVG2.pictoChart(cats, vals, 'os.'), trap: 'Odejmij liczbę głosujących na wykresie od liczby wszystkich uczniów' });
    },
    function () { // T19 [高階] 象形圖結合單價計算（每件 5 元，列式應用題，SVG）
      var cats = ['długopis', 'ołówek', 'linijka', 'gumka'], vals = [4, 6, 3, 5]; // sum = 18
      var p = H.pick([4, 5, 6]), tot = 18 * p;
      return H.mkQ(3, '(Zadanie z zapisem obliczeń) Wykres przedstawia liczbę 4 artykułów papierniczych sprzedanych rano w sklepie (każdy ● oznacza 1 szt.). Jeśli każdy artykuł kosztuje w promocji ' + p + ' zł, ile złotych uzyskano rano ze sprzedaży?',
        tot + ' zł', ['18 zł', (6 * p) + ' zł', (tot + p) + ' zł'],
        'Łączna liczba sztuk = 4 + 6 + 3 + 5 = 18 szt.; łączny przychód = ' + p + ' × 18 = ' + tot + ' zł.',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'szt.'), trap: 'Policz łączną liczbę sztuk i pomnóż przez cenę jednostkową' });
    },
    function () { // T20 [高階] 象形圖按總數反推隱藏第四項（列式應用題，SVG）
      var cats = ['książka z bajkami', 'Komiksy', 'Książki naukowe'];
      var vals = [7, 6, 5]; // sum = 18
      var tot = 25, fourth = tot - 18; // 7
      return H.mkQ(3, '(Zadanie z zapisem obliczeń) Zosia ma razem 25 książek podzielonych na 4 kategorie: bajki, komiksy, książki naukowe i encyklopedie. Na wykresie zaznaczono liczbę pierwszych trzech kategorii (każdy ● oznacza 1 szt.). Ile „encyklopedii” ma Zosia?',
        fourth + ' szt.', ['18 szt.', (fourth + 1) + ' szt.', (fourth - 1) + ' szt.'],
        'Pierwsze trzy kategorie razem = 7 + 6 + 5 = 18 szt.; encyklopedie = 25 - 18 = ' + fourth + ' szt.!',
        { mode: 'word', svg: H.SVG2.pictoChart(cats, vals, 'szt.'), trap: 'Odejmij trzy grupy z wykresu od sumy całkowitej, aby znaleźć czwartą' });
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
  B["P2"] = B["P2"] || {};
  var ADDON = {"MATH-P2-01-NUM3D":[[1,"Zapisz liczbę 608 słownie: ______","sześćset osiem",[],"Cyfra setek to 6 (sześćset), cyfra dziesiątek to 0, a cyfra jedności to 8 (osiem), co daje „sześćset osiem”. | Zasada oceniania: Błędy ortograficzne lub pominięcie części liczby dają 0 punktów.","fill","Czytanie i zapisywanie liczb z zerem na miejscu dziesiątek",null],[1,"Zapisz liczbę „osiemset pięćdziesiąt” cyframi: ______","850",[],"„Osiemset” oznacza 8 na miejscu setek, „pięćdziesiąt” oznacza 5 na miejscu dziesiątek, a na miejscu jedności umieszczamy 0, co daje 850. | Zasada oceniania: Przyznaj pełną liczbę punktów za dokładnie poprawną odpowiedź.","fill","Zero końcowe jako symbol pustego miejsca",null],[1,"W liczbie 839: (a) cyfra „3” znajduje się na miejscu ______; (b) cyfra „8” oznacza wartość ______.","(a) dziesiątek; (b) 800",[],"Od prawej do lewej rzędy to: jedności, dziesiątki i setki. „3” jest na miejscu dziesiątek; „8” jest na miejscu setek, więc jej wartość to 800. | Zasada oceniania: Części (a) i (b) są punktowane po równo; napisanie „setek” zamiast „800” w (b) daje 0 punktów.","fill","Mylenie nazwy rzędu z wartością cyfrową",null],[1,"Uzupełnij luki odpowiednimi liczbami: 574 = 70 + ______ + ______","500, 4 (w dowolnej kolejności)",[],"Liczba 574 składa się z 500, 70 i 4. Ponieważ 70 jest już podane, pozostałe składniki to 500 i 4. | Zasada oceniania: Obie luki muszą być poprawne, aby uzyskać punkty; dwie odpowiedzi mogą być w dowolnej kolejności.","fill","Postać rozwinięta w zmienionej kolejności",null],[1,"Uporządkuj następujące liczby od największej do najmniejszej: 472, 742, 427, 724 (wszystkie muszą być poprawnie zapisane, aby uzyskać punkty)","742 > 724 > 472 > 427",[],"Najpierw porównaj cyfry setek (7 > 4), a następnie porównaj cyfry dziesiątek (742 > 724; 472 > 427). | Zasada oceniania: Liczby muszą być całkowicie uporządkowane od największej do najmniejszej; jakakolwiek błędna liczba lub odwrócona kolejność daje 0 punktów.","fill","Porządkowanie oceniane zero-jedynkowo",null],[1,"Uzupełnij luki zgodnie z regułą ciągu: (a) 350, 400, ______, 500, ______; (b) 900, ______, 700, ______, 500","(a) 450, 550; (b) 800, 600",[],"(a) Licz w przód, dodając za każdym razem 50; (b) Licz wstecz, odejmując za każdym razem 100. | Zasada oceniania: 1 punkt za każdą lukę.","fill","Mieszanie liczenia w przód i wstecz",null],[1,"Jaka jest największa 3-cyfrowa liczba parzysta?","998",["900","990","999"],"Największą liczbą 3-cyfrową jest 999 (nieparzysta). Odjęcie 1 daje największą 3-cyfrową liczbę parzystą, czyli 998. | Zasada oceniania: Przyznaj pełną liczbę punktów za wybranie 998.","mc","Pojęcie największej/najmniejszej liczby parzystej i nieparzystej",null],[2,"Użyj kart z cyframi „0, 4, 7”, aby utworzyć najmniejszą 3-cyfrową liczbę nieparzystą: ______","407",[],"Zera (0) nie można umieścić na miejscu setek, a liczba nieparzysta musi mieć cyfrę nieparzystą na miejscu jedności (nieparzysta jest tylko 7). Wstaw więc 4 na miejsce setek, 0 na miejsce dziesiątek i 7 na miejsce jedności, co daje 407. | Zasada oceniania: Napisanie „047” lub „470” daje 0 punktów.","fill","Zero nie może stać na miejscu setek; warunek parzystości/nieparzystości",null],[1,"Spójrz na liczydło:\n(a) Zapisz słownie liczbę pokazaną na liczydle: ______; (b) Cyfra na miejscu dziesiątek to ______, co oznacza wartość ______.","(a) sześćset pięć; (b) 0, 0",[],"W kolumnie setek jest 6 koralików, w kolumnie dziesiątek 0 koralików, a w kolumnie jedności 5 koralików, co daje 605, czyli słownie „sześćset pięć”. | Zasada oceniania: (a) musi być zapisane słownie; w (b) obie luki muszą być poprawne, aby uzyskać punkty.","fill","Zero jako symbol pustego pręta dziesiątek",{"kind":"abacus_3col","columns":["S","D","J"],"beads":[6,0,5]}],[3,"Dołóż jeszcze 2 koraliki na liczydło (obecnie pokazuje 524), aby utworzyć największą możliwą 3-cyfrową liczbę nieparzystą. Ta liczba to ______.","625",[],"Aby liczba była jak największa, najpierw dokładamy koraliki na miejsce setek. Jednak cyfra jedności to obecnie 4 (parzysta), więc musimy dodać 1 koralik na miejsce jedności, aby uzyskać 5 (nieparzysta), a pozostały 1 koralik na miejsce setek, aby uzyskać 6, co daje 625. | Zasada oceniania: Odpowiedź 724 (z pominięciem warunku nieparzystości) daje 0 punktów.","fill","Dokładanie koralików na liczydle w celu utworzenia największej liczby nieparzystej",{"kind":"abacus_3col","columns":["S","D","J"],"beads":[5,2,4],"addBeads":2}]],"MATH-P2-02-ADDSUB3D":[[1,"487 + 356 = ?","843",[],"Jedności: 7 + 6 = 13 (przeniesienie 1); Dziesiątki: 8 + 5 + 1 = 14 (przeniesienie 1); Setki: 4 + 3 + 1 = 8, co daje 843. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź.","fill","Kolejne przeniesienia",null],[1,"268 + 195 + 347 = ?","810",[],"268 + 195 = 463; 463 + 347 = 810. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź.","fill","Dodawanie kolejnych trzech liczb 3-cyfrowych",null],[1,"82 - 37 = ?","45",[],"Na miejscu jedności 2 jest mniejsze od 7, więc pożyczamy 1 dziesiątkę z miejsca dziesiątek: 12 - 7 = 5; na miejscu dziesiątek: 7 - 3 = 4, co daje 45. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź.","fill","Odejmowanie z pożyczaniem",null],[1,"91 - 36 - 28 = ?","27",[],"Obliczaj od lewej do prawej: 91 - 36 = 55; 55 - 28 = 27. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź; uczniowie często błędnie obliczają najpierw 36 - 28.","fill","Wielokrotne odejmowanie liczb 2-cyfrowych",null],[2,"348 + □ = 523, □ = ______","175",[],"Odejmij znany składnik od sumy: 523 - 348 = 175. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź.","fill","Wyznaczanie brakującego składnika",null],[2,"Które z poniższych wyrażeń najlepiej nadaje się do oszacowania wyniku działania 289 + 412?","300 + 400",["200 + 400","300 + 500","200 + 500"],"Liczba 289 jest najbliższa 300, a liczba 412 jest najbliższa 400, więc 300 + 400 jest najbardziej odpowiednim szacowaniem. | Zasada oceniania: Przyznaj pełną liczbę punktów za wybranie 300 + 400.","mc","Zaokrąglanie do najbliższej setki przy szacowaniu",null],[3,"Wpisz brakujące cyfry w dodawaniu pisemnym tak, aby obliczenie było poprawne: 2□7 + △68 = 645. Wtedy □ = ______, △ = ______.","□ = 7, △ = 3",[],"Jedności: 7 + 8 = 15 (zapisz 5, przenieś 1); Dziesiątki: □ + 6 + 1 kończy się na 4, więc □ = 7 (przenieś 1); Setki: 2 + △ + 1 = 6, więc △ = 3. Sprawdzenie: 277 + 368 = 645. | Zasada oceniania: Obie luki muszą być poprawne, aby uzyskać pełną liczbę punktów; częstym błędem jest zapomnienie o dodaniu przeniesionej 1 z rzędu jedności.","fill","Wnioskowanie wstecz w dodawaniu pisemnym z przeniesieniem",{"kind":"vertical_fill_add","top":["2","?","7"],"bot":["?","6","8"],"sum":["6","4","5"]}],[1,"Piekarnia sprzedała wczoraj 368 tartaletek jajecznych, a dzisiaj 275 tartaletek jajecznych. Ile tartaletek jajecznych sprzedano łącznie w ciągu tych dwóch dni?","643 tartaletki jajeczne",[],"Łączna liczba tartaletek jajecznych sprzedanych w ciągu dwóch dni:\n368 + 275 = 643 (tartaletki jajeczne)\nOdpowiedź: W ciągu dwóch dni sprzedano łącznie 643 tartaletki jajeczne. | Zasada oceniania: Zapis działania 1,5 punktu, wynik 1 punkt, pełna odpowiedź z jednostką 0,5 punktu; błędny zapis działania daje 0 punktów za całe zadanie.","word","Zasada oceniania zadań tekstowych (HK)",null],[1,"Kwiaciarnia miała początkowo 94 tulipany. Rano sprzedano 28 tulipanów, a po południu 37 tulipanów. Ile tulipanów zostało w kwiaciarni?","29 tulipanów",[],"Liczba pozostałych tulipanów:\n94 - 28 - 37 = 29 (tulipanów)\nOdpowiedź: W kwiaciarni zostało 29 tulipanów. | Zasada oceniania: Przyznaj punkty za poprawny zapis działania; obliczenie najpierw łącznej sprzedaży, a następnie odjęcie również jest akceptowane.","word","Obliczanie reszty po dwóch sprzedażach",null],[2,"W koszu na owoce znajdują się 24 ciasteczka, 38 truskawek i 126 winogron. Ile sztuk owoców jest łącznie w koszu?","164 sztuki",[],"Ciasteczka nie są owocami, więc liczba 24 jest zbędną informacją.\nŁączna liczba owoców: 38 + 126 = 164 (sztuki)\nOdpowiedź: W koszu jest łącznie 164 sztuki owoców. | Zasada oceniania: Uwzględnienie 24 ciasteczek czyni zapis działania błędnym i daje 0 punktów za całe zadanie!","word","Dystraktor ze zbędną informacją: filtrowanie kategorii",null]],"MATH-P2-03-MIXEDAS":[[1,"420 - 38 + 75 = ?","457",[],"Obliczaj od lewej do prawej: 420 - 38 = 382; 382 + 75 = 457. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź; uczniowie często błędnie obliczają najpierw 38 + 75.","fill","Działania mieszane dodawania i odejmowania od lewej do prawej",null],[2,"84 - □ = 39, □ = ______","45",[],"Odjemnik = Odjemna - Różnica = 84 - 39 = 45. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź; uczniowie często błędnie dodają obie liczby.","fill","Wyznaczanie brakującego odjemnika",null],[2,"Sklep z modelami sprzedał wczoraj 178 pudełek klocków, co było o 36 pudełek mniej niż dzisiaj. Ile pudełek klocków sprzedano dzisiaj?","214 pudełek",[],"Wczoraj sprzedano mniej niż dzisiaj, co oznacza, że dzisiaj sprzedano więcej niż wczoraj, więc stosujemy dodawanie.\nLiczba pudełek sprzedanych dzisiaj:\n178 + 36 = 214 (pudełek)\nOdpowiedź: Dzisiaj sprzedano 214 pudełek klocków. | Zasada oceniania: Błędny zapis działania (napisanie 178 - 36) daje 0 punktów za całe zadanie!","word","Odwrócone porównanie różnicowe",null],[2,"Po tym jak Wing Sze wydała $245 na parę butów sportowych, zostało jej $168. Ile pieniędzy miała Wing Sze na początku?","$413",[],"Kwota początkowa = Kwota wydana + Kwota pozostała.\nKwota, którą Wing Sze miała na początku:\n245 + 168 = 413 (dolarów)\nOdpowiedź: Wing Sze miała na początku $413. | Zasada oceniania: Napisanie 245 - 168 w zapisie działania daje 0 punktów za całe zadanie.","word","Wnioskowanie wstecz w celu znalezienia kwoty początkowej",null],[2,"Kuzyn kupił 45 jajek. Po zużyciu dwóch tuzinów jajek do zrobienia puddingów, ile jajek zostało?","21 jajek",[],"Jeden tuzin = 12 jajek, więc dwa tuziny = 24 jajka.\nLiczba pozostałych jajek: 45 - 24 = 21 (jajek)\nOdpowiedź: Zostało 21 jajek. | Zasada oceniania: Potraktowanie dwóch tuzinów jako 2 lub 20 czyni zapis działania błędnym i daje 0 punktów.","word","Ukryta wielkość: pół tuzina / dwa tuziny",null],[3,"Jeśli ★ + ★ = 16 oraz ★ + ▲ = 15, to ▲ = ?","7",["6","8","9"],"Z równania ★ + ★ = 16 otrzymujemy ★ = 8. Po podstawieniu do 8 + ▲ = 15 dostajemy ▲ = 7. | Zasada oceniania: Przyznaj pełną liczbę punktów za wybranie 7.","mc","Myślenie algebraiczne z symbolami obrazkowymi",null]],"MATH-P2-04-MULT":[[1,"8 × 7 = ?","56",[],"Z tabliczki mnożenia przez 8: 8 × 7 = 56. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź.","fill","Biegłość w tabliczce mnożenia",null],[1,"9 × 0 = ______; jeśli 100 × □ = 0, to □ = ______.","0; 0",[],"Każda liczba pomnożona przez 0 daje 0; 100 pomnożone przez 0 daje 0. | Zasada oceniania: 1 punkt za każdą lukę; uczniowie często błędnie odpowiadają 9 lub 1.","fill","Mnożenie dowolnej liczby przez 0 daje 0",null],[1,"(a) 6 × □ = 48; (b) □ × 9 = 63","(a) 8; (b) 7",[],"(a) 6 × 8 = 48, więc wpisz 8; (b) 7 × 9 = 63, więc wpisz 7. | Zasada oceniania: 1 punkt za każdą lukę.","fill","Odwrócona tabliczka mnożenia",null],[1,"Które z poniższych wyrażeń ma taki sam wynik jak 7 × 4?","7 + 7 + 7 + 7",["7 + 4","4 + 4 + 4 + 4","7 + 7 + 7"],"7 × 4 oznacza dodanie liczby 7 cztery razy, czyli 7 + 7 + 7 + 7 = 28. | Zasada oceniania: Przyznaj pełną liczbę punktów za wybranie 7 + 7 + 7 + 7.","mc","Zamiana między wielokrotnym dodawaniem a mnożeniem",null],[1,"Uzupełnij lukę odpowiednią liczbą: 9 × 4 = 4 × □, □ = ______.","9",[],"Na mocy przemienności mnożenia 9 × 4 = 4 × 9 = 36, więc wpisz 9. | Zasada oceniania: Odpowiedź 36 (podanie iloczynu zamiast czynnika) daje 0 punktów.","fill","Przemienność mnożenia",null],[1,"Spójrz na rysunek i uzupełnij luki:\n(a) ______ grup po ______; (b) Mnożenie: ______ × ______ = ______ gwiazdek.","(a) 5 grup po 6; (b) 6 × 5 = 30 gwiazdek (zapis 5 × 6 jest również akceptowany w HK)",[],"Na każdym talerzu jest 6 gwiazdek, a łącznie jest 5 talerzy, czyli 5 grup po 6: 6 × 5 = 30 gwiazdek. | Zasada oceniania: Wszystkie luki muszą być poprawne, aby uzyskać punkty.","fill","Pojęcie: liczba elementów w grupie × liczba grup",{"kind":"equal_groups","groups":5,"perGroup":6,"item":"star"}],[2,"Uzupełnij luki dwiema odpowiednimi liczbami (nie mogą być równe 0): 8 × ______ = 4 × ______","np. 1 i 2 (lub 2 i 4, 3 i 6, 4 i 8 itd., gdzie druga liczba jest dwa razy większa od pierwszej)",[],"Ponieważ 8 jest dwa razy większe od 4, gdy lewy czynnik wynosi k, prawy czynnik musi wynosić 2k (np. 8 × 3 = 4 × 6 = 24). | Zasada oceniania: Przyznaj punkty za dowolną parę liczb różnych od zera, która sprawia, że obie strony są równe.","fill","Równoważność podwajania i połowienia",null],[1,"Każde pudełko kolorowych kredek zawiera 50 kredek. Biblioteka kupiła 6 pudełek. Jest ______ grup po 50, co daje łącznie ______ kredek.","6; 300",[],"6 pudełek oznacza 6 grup po 50; 50 × 6 = 300 kredek. | Zasada oceniania: 1 punkt za każdą lukę.","fill","Wielokrotności liczb 50 i 100",null],[2,"Książka przyrodnicza z opowiadaniami ma 135 stron. Książka detektywistyczna ma o 48 stron więcej niż książka przyrodnicza. Ile stron mają obie książki razem?","318 stron",[],"Najpierw oblicz liczbę stron w książce detektywistycznej: 135 + 48 = 183 (strony)\nŁączna liczba stron w obu książkach: 135 + 183 = 318 (stron)\n(Lub zapis działania: 135 + 48 + 135 = 318)\nOdpowiedź: Obie książki mają razem 318 stron. | Zasada oceniania: Uczniowie bardzo często zapominają dodać pierwszą książkę (odpowiadając tylko 183 strony), tracąc punkty za zapis działania lub otrzymując jedynie częściowe punkty za kroki.","word","Dwuetapowe porównanie, a następnie suma",null],[2,"Chun Hei i 5 kolegów z klasy kupują po jednym kartonie soku za $8. Muszą zapłacić łącznie $______.","48",[],"Chun Hei plus 5 kolegów z klasy to łącznie 1 + 5 = 6 osób; $8 × 6 = $48. | Zasada oceniania: Odpowiedź 40 (pominięcie samego Chun Heia) daje 0 punktów.","fill","Ukryta wielkość: główny bohater i N przyjaciół",null],[2,"Lok Yi ćwiczy 6 utworów na pianinie każdego dnia. Ile utworów wyćwiczy w ciągu tygodnia?","42 utwory",[],"Tydzień ma 7 dni.\nLiczba utworów wyćwiczonych w ciągu tygodnia: 6 × 7 = 42 (utwory)\nOdpowiedź: Wyćwiczy 42 utwory w ciągu tygodnia. | Zasada oceniania: Zapis działania 6 × 7 = 42 (utwory) wraz z pełnym zdaniem odpowiedzi i jednostką.","word","Ukryta wielkość: jeden tydzień",null],[2,"Pudełko rurek jajecznych zawiera 8 rurek jajecznych i kosztuje $15. Tata kupił 4 pudełka. Ile rurek jajecznych kupił łącznie?","32 rurki jajeczne",[],"Pytanie dotyczy tego, „ile rurek jajecznych” kupił, więc cena $15 jest zbędną informacją.\nŁączna liczba kupionych rurek jajecznych: 8 × 4 = 32 (rurki jajeczne)\nOdpowiedź: Kupił łącznie 32 rurki jajeczne. | Zasada oceniania: Błędne obliczenie 15 × 4 daje 0 punktów za całe zadanie.","word","Dystraktor ze zbędną informacją: cena kontra liczba sztuk",null],[3,"Wzdłuż parkowej ścieżki stoi rząd 9 latarni ulicznych, a odległość między każdymi dwiema sąsiednimi latarniami wynosi 5 metrów. Odległość od 1. latarni do 9. latarni wynosi ______ metrów.","40",[],"Między 9 latarniami ulicznymi jest 9 - 1 = 8 odstępów; 5 × 8 = 40 metrów. | Zasada oceniania: Najczęstszym błędem jest obliczenie 5 × 9 = 45 metrów (0 punktów).","fill","Zadanie z odstępami między słupkami/drzewami (N - 1)",null]],"MATH-P2-11-NOTES":[[2,"8-letni Tsz Long odwiedza oceanarium ze swoim tatą i mamą. Bilet dla dorosłego kosztuje $295, a bilet dla dziecka $160. Ile rodzina Tsz Longa musi zapłacić za bilety łącznie?","$750",[],"Informacja „8-letni” oznacza tylko, że Tsz Long potrzebuje biletu dla dziecka; tata i mama to 2 osoby dorosłe.\nŁączna kwota do zapłaty: 295 + 295 + 160 = 750 (dolarów)\nOdpowiedź: Rodzina Tsz Longa musi zapłacić za bilety łącznie $750. | Zasada oceniania: Częste błędy to doliczenie tylko 1 biletu dla dorosłego (295 + 160) lub omyłkowe dodanie liczby 8.","word","Ukryta wielkość: członkowie rodziny; zbędna informacja: wiek",null],[3,"Bułeczka ananasowa kosztuje $6. Teraz trwa promocja „Kup 5, a 1 dostaniesz gratis”. Starszy brat chce kupić 6 bułeczek ananasowych. Musi zapłacić tylko $______.","30",[],"Kupno 5 bułeczek daje 1 bułeczkę gratis (łącznie 6 bułeczek), więc musi zapłacić tylko za 5 bułeczek: $6 × 5 = $30. | Zasada oceniania: Odpowiedź 36 daje 0 punktów.","fill","Logika promocji Kup N, a 1 dostaniesz gratis",null],[1,"$24.60 odpowiada ______ dolarom oraz ______ monetom 10-centowym.","24, 6",[],"Liczba przed kropką dziesiętną to 24 dolary, a pierwsza cyfra po kropce (.60 = 60 centów) odpowiada 6 monetom 10-centowym. | Zasada oceniania: Napisanie 60 zamiast 6 przy monetach 10-centowych daje 0 punktów.","fill","Przeliczanie cen z zapisem dziesiętnym na dolary i jednostki 10-centowe",null],[1,"Karton mleka kosztuje $20. Siu Ki płaci wyłącznie monetami $5. Musi zapłacić ______ monetami $5.","4",[],"5 × 4 = 20, więc musi zapłacić 4 monetami $5. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź.","fill","Liczenie potrzebnych monet",null],[1,"Świeże mleko kosztuje $14 za karton, a kanapka kosztuje $19 za sztukę. Mama płaci $50 za jeden karton świeżego mleka i jedną kanapkę. Ile reszty powinna otrzymać?","$17",[],"Reszta, którą powinna otrzymać:\n50 - 14 - 19 = 17 (dolarów)\nOdpowiedź: Powinna otrzymać $17 reszty. | Zasada oceniania: Należy wyraźnie zaznaczyć „reszty”; zapis działania musi być poprawny, aby uzyskać punkty.","word","Dwuetapowe wielokrotne odejmowanie przy obliczaniu reszty",null],[2,"Plecak kosztuje $288, bidon kosztuje $165, a pudełko na lunch kosztuje $215. Tsz Hin ma $400. Które dwa przedmioty może kupić jednocześnie?","Bidon i pudełko na lunch",[],"Sprawdź każdą parę: plecak + bidon = $453 (przekracza $400); plecak + pudełko na lunch = $503 (przekracza $400); bidon + pudełko na lunch = $165 + $215 = $380 (≤ $400). | Zasada oceniania: Oba przedmioty muszą być poprawne, aby uzyskać punkty.","fill","Sprawdzanie kombinacji mieszczącej się w budżecie",null]],"MATH-P2-08-METER":[[2,"Uzupełnij luki, używając pojedynczych lub złożonych jednostek: (a) 4 m 7 cm = ______ cm; (b) 325 cm = ______ m ______ cm.","(a) 407; (b) 3, 25",[],"1 m = 100 cm. (a) 400 + 7 = 407 cm; (b) 325 = 300 + 25 = 3 m 25 cm. | Zasada oceniania: W (a) uczniowie bardzo łatwo piszą 47 cm (zapominając o zerze w środku); wszystkie części każdego podpunktu muszą być poprawne.","fill","Zamiana jednostek złożonych z zerem w środku",null],[1,"Uzupełnij luki odpowiednimi jednostkami długości (cm / m): (a) Drzwi do klasy mają około 210 ______ wysokości; (b) Standardowe boisko do koszykówki ma około 28 ______ długości.","(a) cm; (b) m",[],"Drzwi mają około 2 m wysokości, czyli około 210 cm (210 m byłoby zdecydowanie za wysoko); boisko do koszykówki ma około 28 m długości. | Zasada oceniania: 1 punkt za każdą lukę; należy użyć standardowych jednostek metrycznych (centymetry / metry).","fill","Wyczucie długości w życiu codziennym (centymetry kontra metry)",null],[1,"Które z poniższych narzędzi pomiarowych najlepiej nadaje się do zmierzenia długości bieżni na szkolnym boisku?","Koło pomiarowe",["Linijka centymetrowa","Przymiar metrowy","Miara taśmowa"],"Bieżnia na boisku jest długa i ma zakręty, dlatego koło pomiarowe jest najbardziej odpowiednim narzędziem do jej zmierzenia. | Zasada oceniania: Przyznaj pełną liczbę punktów za wybranie odpowiedzi Koło pomiarowe.","mc","Wybór odpowiedniego narzędzia pomiarowego",null],[2,"Spójrz uważnie na rysunek linijki:\n(a) Pisak ma ______ cm długości; (b) Spinacz biurowy jest o ______ cm krótszy od pisaka.","(a) 9; (b) 5",[],"Pisak zaczyna się przy 2 cm zamiast przy 0 cm, więc jego długość wynosi 11 - 2 = 9 cm; różnica wynosi 9 - 4 = 5 cm. | Zasada oceniania: Bezpośrednie odczytanie końcowej wartości 11 cm w (a) daje 0 punktów.","fill","Mierzenie od podziałki innej niż zero na linijce",{"kind":"ruler_measure","rulerMaxCm":15,"items":[{"name":"Pisak","startCm":2,"endCm":11},{"name":"Spinacz biurowy","startCm":0,"endCm":4}]}],[1,"Jedna stopa Ming Hina ma około 18 cm długości. Mierzy on długość szafki na buty swoimi stopami i szafka ma dokładnie 5 długości stopy. Szafka na buty ma około ______ cm długości.","90",[],"18 × 5 = 90 (lub 18 + 18 + 18 + 18 + 18 = 90) cm. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź.","fill","Szacowanie długości za pomocą umownej jednostki",null],[1,"Uporządkuj następujące przedmioty od najgrubszego do najcieńszego według ich rzeczywistej grubości (wpisz litery; wszystkie muszą być poprawne, aby uzyskać punkty):\nA. Pudełko chusteczek  B. Karta Octopus  C. Podręcznik do matematyki","A > C > B",[],"Pudełko chusteczek jest najgrubsze, następnie podręcznik do matematyki, a karta Octopus jest najcieńsza. | Zasada oceniania: Wszystkie elementy muszą być poprawne, aby uzyskać punkty.","fill","Porządkowanie grubości w życiu codziennym; zero-jedynkowo",null]],"MATH-P2-09-TIME3":[[1,"Zapisz godzinę pokazaną na tarczy zegara:\n______ : ______ (w godzinach i minutach)","4:48 (4 godziny 48 minut)",[],"Wskazówka godzinowa minęła 4, ale nie doszła jeszcze do 5, więc godzina to 4; wskazówka minutowa jest o 3 małe podziałki za 9 (45 minut), co oznacza 48 minut. | Zasada oceniania: Uczniowie bardzo łatwo błędnie odczytują ten czas jako 5:48 (0 punktów za całe zadanie).","fill","Błędne odczytanie następnej godziny, gdy wskazówka minutowa jest blisko 12",{"kind":"analog_clock","hour":4,"minute":48}],[1,"Sze Wing zaczęła jeść śniadanie o 7:16 a.m. i skończyła o 7:49 a.m. Jedzenie śniadania zajęło jej ______ minut.","33",[],"49 - 16 = 33 minuty. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź.","fill","Przedział czasu w obrębie tej samej godziny",null],[1,"1 godzina i 35 minut to łącznie ______ minut.","95",[],"1 godzina = 60 minut; 60 + 35 = 95 minut. | Zasada oceniania: Błędne użycie systemu dziesiętnego (100) i napisanie 135 minut daje 0 punktów.","fill","Przeliczanie godzin na minuty (system sześćdziesiątkowy)",null]],"MATH-P2-10-AMPM":[[2,"Koncert rozpoczyna się o `11:25 a.m.` i trwa 1 godzinę i 45 minut. Koncert kończy się o ______ (uwzględnij a.m. lub p.m.).","1:10 p.m.",[],"25 min + 45 min = 70 min = 1 godzina 10 minut; 11:00 a.m. + 1 godzina + 1 godzina 10 minut = 1:10 p.m. | Zasada oceniania: Wszystkie elementy muszą być poprawne; zapomnienie o zmianie a.m. na p.m. skutkuje utratą punktów lub 0 punktami.","fill","Przekraczanie południa (a.m. na p.m.) i przeniesienie w systemie sześćdziesiątkowym",null],[1,"(a) 2024 to rok przestępny. Ten rok ma ______ dni, luty ma ______ dni, a następny rok przestępny to ______.\n(b) Pierwszym dniem tygodnia jest ______; godzina 12:00 (______) to koniec dnia (wpisz „południe” lub „północ”).","(a) 366, 29, 2028; (b) niedziela, północ",[],"Rok przestępny ma 366 dni (29 dni w lutym) i przypada co 4 lata (2024 + 4 = 2028); pierwszym dniem tygodnia jest niedziela; 12:00 w nocy (północ) to koniec dnia. | Zasada oceniania: 1 punkt za każdą lukę.","fill","Rok zwykły, rok przestępny i fakty kalendarzowe",null],[2,"Szkoła organizuje 4-dniowe targi książki, które rozpoczynają się 14 maja. Ostatnim dniem targów książki jest ______.","17 maja",[],"Licząc włącznie: 14, 15, 16 i 17 maja dają 4 dni (14 + 4 - 1 = 17). | Zasada oceniania: Uczniowie najczęściej odpowiadają 18 maja (14 + 4), co daje 0 punktów.","fill","Włączne liczenie dni (dodaj dni minus 1)",null],[3,"Muzeum Nauki jest zamknięte z powodu konserwacji od 30 lipca do 2 sierpnia. Muzeum Nauki jest zamknięte łącznie przez ______ dni.","4",[],"Lipiec jest miesiącem mającym 31 dni, więc dni zamknięcia to 30 lipca, 31 lipca, 1 sierpnia i 2 sierpnia, co daje łącznie 4 dni. | Zasada oceniania: Pamiętaj, że lipiec ma 31 dni (przyjęcie 30 dni powoduje pominięcie 1 dnia).","fill","Włączne liczenie dni na przełomie miesięcy",null],[2,"Spójrz na kalendarz na maj 2026 roku (1 maja to piątek, a miesiąc ma 31 dni):\n(a) Drugą sobotą tego miesiąca jest ______;\n(b) W maju jest ______ piątków.","(a) 9 maja; (b) 5",[],"1 maja to piątek, więc soboty wypadają 2, 9, 16, 23 i 30 maja (drugą z nich jest 9 maja); piątki wypadają 1, 8, 15, 22 i 29 maja, co daje łącznie 5 piątków. | Zasada oceniania: Każdy podpunkt musi być całkowicie poprawny, aby uzyskać punkty.","fill","Wnioskowanie o dniach tygodnia w kalendarzu; zero-jedynkowo",{"kind":"calendar_month","year":2026,"month":5,"firstWeekday":5,"days":31}]],"MATH-P2-14-PERP":[[1,"Przyjrzyj się uważnie następującym literom: `H  O  P  T  S  B` (wszystkie muszą być poprawne, aby uzyskać punkty)\n(a) Litery utworzone wyłącznie z linii prostych: ______; (b) Litery utworzone zarówno z linii prostych, jak i z linii krzywych: ______.","(a) H, T; (b) P, B",[],"Litery H i T są utworzone wyłącznie z linii prostych; O i S wyłącznie z linii krzywych; P i B zawierają zarówno linie proste, jak i krzywe. | Zasada oceniania: Pominięcie lub dopisanie jakiejkolwiek dodatkowej litery w podpunkcie daje 0 punktów.","fill","Klasyfikacja oceniana zero-jedynkowo",null],[1,"Wypisz wszystkie poniższe litery, które zawierają linie prostopadłe (wszystkie muszą być poprawne, aby uzyskać punkty): `A  E  L  N  H  S`","E, L, H",[],"Litery E, L i H zawierają linie poziome i pionowe przecinające się pod kątem prostym (linie prostopadłe); A i N mają przecinające się linie ukośne, a S jest zakrzywione. | Zasada oceniania: Wszystkie litery muszą być poprawne, aby uzyskać punkty.","fill","Rozpoznawanie linii prostopadłych",null]],"MATH-P2-13-ANGLES":[[1,"Porównaj miary trzech poniższych kątów i uporządkuj je od największego do najmniejszego (wpisz litery; wszystkie muszą być poprawne, aby uzyskać punkty):\n______ > ______ > ______","B > C > A",[],"Miara kąta zależy od rozwarcia jego dwóch ramion, a nie od długości ramion. Kąt rozwarty B (125°) > kąt prosty C (90°) > kąt ostry A (55°). | Zasada oceniania: Wszystkie litery muszą być poprawne, aby uzyskać punkty; kąt ostry został celowo narysowany z dłuższymi ramionami, aby sprawdzić prawdziwe zrozumienie pojęcia.","fill","Miara kąta nie zależy od długości ramion; zero-jedynkowo",{"kind":"angle_compare","angles":[{"label":"A","deg":55},{"label":"B","deg":125},{"label":"C","deg":90}]}],[1,"Spójrz na czworokąt na rysunku:\nTa figura ma następującą liczbę kątów: ______ prostych, ______ ostrych i ______ rozwartych.","2, 1, 1",[],"Lewy górny i lewy dolny kąt to kąty proste (2), prawy górny kąt to kąt rozwarty (1), a prawy dolny kąt to kąt ostry (1). | Zasada oceniania: 1 punkt za każdą lukę.","fill","Liczenie kątów wewnętrznych wielokąta według rodzaju",{"kind":"polygon_angles","shape":"right_trapezium","rightAngles":2,"obtuse":1,"acute":1}],[2,"O której z poniższych pełnych godzin wskazówka godzinowa i wskazówka minutowa zegara tworzą kąt ostry?","godzina 2:00",["godzina 3:00","godzina 5:00","godzina 6:00"],"O godzinie 2:00 wskazówki są oddalone od siebie o 2 duże podziałki (60°, kąt ostry); godzina 3:00 tworzy kąt prosty 90°; godzina 5:00 tworzy kąt rozwarty 150°; godzina 6:00 tworzy kąt półpełny 180°. | Zasada oceniania: Przyznaj pełną liczbę punktów za wybranie odpowiedzi godzina 2:00.","mc","Kąty ostre, proste i rozwarte tworzone przez wskazówki zegara",{"kind":"clock_angle_mc","clocks":["2:00","3:00","5:00","6:00"]}]],"MATH-P2-15-QUADS":[[1,"Ostrosłup pięciokątny ma łącznie ______ ścian. Jego podstawą jest ______, a wszystkie jego ściany boczne to ______.","6, pięciokąt, trójkąty",[],"Ostrosłup n-kątny ma n + 1 ścian (1 podstawę będącą n-kątem + n trójkątnych ścian bocznych), więc ostrosłup pięciokątny ma 6 ścian. | Zasada oceniania: 1 punkt za każdą lukę.","fill","Liczba ścian i kształt podstawy ostrosłupa",null],[1,"Graniastosłup sześciokątny ma łącznie ______ ścian. Obie jego podstawy to ______, a jego ściany boczne to ______.","8, sześciokąty, prostokąty (lub czworokąty)",[],"Graniastosłup n-kątny ma n + 2 ściany (2 podstawy będące n-kątami + n prostokątnych ścian bocznych), więc graniastosłup sześciokątny ma 8 ścian. | Zasada oceniania: 1 punkt za każdą lukę.","fill","Liczba ścian oraz własności podstaw i ścian bocznych graniastosłupa",null],[2,"Na lekcji techniki jest 1 kartka w kształcie sześciokąta i 6 kartek w kształcie trójkąta. Połączenie ich dokładnie ze sobą tworzy jaką bryłę? ______.","ostrosłup sześciokątny",[],"1 sześciokąt jako podstawa oraz 6 trójkątów jako ściany boczne tworzą ostrosłup sześciokątny. | Zasada oceniania: Należy wyraźnie napisać „ostrosłup sześciokątny” (napisanie samego „ostrosłup” nie daje pełnej liczby punktów).","fill","Rozpoznawanie bryły na podstawie jej ścian (figur płaskich)",{"kind":"net_parts_3d","faces":["hexagon","triangle","triangle","triangle","triangle","triangle","triangle"]}],[1,"Która z poniższych brył ma „wyłącznie powierzchnię zakrzywioną i brak ścian płaskich” oraz może toczyć się w dowolnym kierunku?","Kula",["Walec","Stożek","Graniastosłup trójkątny"],"Walec ma 2 ściany płaskie i 1 powierzchnię zakrzywioną; stożek ma 1 ścianę płaską i 1 powierzchnię zakrzywioną; tylko kula ma wyłącznie powierzchnię zakrzywioną. | Zasada oceniania: Przyznaj pełną liczbę punktów za wybranie odpowiedzi Kula.","mc","Powierzchnie zakrzywione i własności toczenia się brył",null],[1,"Spójrz na figury i sklasyfikuj je (wszystkie muszą być poprawne, aby uzyskać punkty):\n(a) Czworokąty: ______; (b) Pięciokąty: ______; (c) Sześciokąty: ______.","(a) B, E; (b) C; (c) D",[],"Zarówno kwadrat, jak i prostokąt mają 4 proste boki, więc oba są czworokątami (zgodnie z definicją inkluzywną stosowaną w HK). | Zasada oceniania: Pominięcie kwadratu B w (a) daje 0 punktów.","fill","Definicja inkluzywna zbiorów: kwadrat jest czworokątem",{"kind":"shape_classify","shapes":["circle","square","pentagon","hexagon","rectangle","triangle"]}]],"MATH-P2-16-COMPASS":[[1,"Sum Yu stoi zwrócona twarzą na zachód. Jej plecy są zwrócone na ______.","wschód",[],"Wschód jest naprzeciwko zachodu, a południe naprzeciwko północy; gdy stoi twarzą na zachód, jej plecy są zwrócone na wschód. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź.","fill","Przeciwne kierunki świata",null],[2,"Long Hin jest zwrócony twarzą na wschód. Po wykonaniu obrotu o kąt prosty w prawo będzie zwrócony na ______.","południe",[],"Kolejność zgodna z ruchem wskazówek zegara to północ → wschód → południe → zachód. Stojąc twarzą na wschód i obracając się w prawo (zgodnie z ruchem wskazówek zegara) o 90°, staje się twarzą na południe. | Zasada oceniania: Przyznaj pełną liczbę punktów za poprawną odpowiedź; uczniowie często mylą skręt w lewo ze skrętem w prawo.","fill","Kierunek świata po obrocie o ćwierć obrotu w lewo/prawo",null],[2,"Spójrz na mapę okolicy (północ jest na górze):\n[Górny rząd: Biblioteka, Park, Basen | Środkowy rząd: Poczta, Plac Centralny, Szkoła | Dolny rząd: Piekarnia, Stacja MTR, Supermarket]\n(a) Szkoła znajduje się na ______ od Placu Centralnego;\n(b) Plac Centralny znajduje się na ______ od Stacji MTR;\n(c) Siu Ching wyrusza z Piekarni, idzie 1 kratkę na wschód, a następnie 2 kratki na północ. Zatrzymuje się w miejscu o nazwie ______.","(a) wschód; (b) północ; (c) Park",[],"(a) Biorąc Plac Centralny jako punkt odniesienia, Szkoła jest po prawej stronie, czyli na wschód; (b) Biorąc Stację MTR jako punkt odniesienia, Plac Centralny jest nad nią, czyli na północ; (c) Z Piekarni idąc na wschód, dociera do Stacji MTR, a następnie idąc 2 kratki na północ, mija Plac Centralny i dociera do Parku. | Zasada oceniania: 1 punkt za każdy podpunkt; w (b) częstym błędem jest odwrócenie punktu odniesienia i odpowiedź „południe”.","fill","Pułapka odwróconego punktu odniesienia",{"kind":"grid_map_4dir","northArrow":"up","grid":[["Biblioteka","Park","Basen"],["Poczta","Plac Centralny","Szkoła"],["Piekarnia","Stacja MTR","Supermarket"]]}]],"MATH-P2-17-PICTO":[[1,"Spójrz uważnie na piktogram „Ulubione zajęcia pozalekcyjne klasy 2B” (każda ikona oznacza 1 ucznia): Badminton 7, Rysowanie 9, Pływanie 6, Szachy 4, Jazda na rowerze 5.\n(a) Najpopularniejszym zajęciem jest ______, które wybrało ______ uczniów;\n(b) O ______ uczniów więcej lubi Rysowanie niż Szachy;\n(c) W klasie 2B jest łącznie ______ uczniów.","(a) Rysowanie, 9; (b) 5; (c) 31",[],"(a) Najpopularniejszym zajęciem jest Rysowanie (9 uczniów); (b) 9 - 4 = 5 uczniów; (c) 7 + 9 + 6 + 4 + 5 = 31 uczniów. | Zasada oceniania: 1 punkt za każdą lukę.","fill","Sumowanie łącznej liczebności bez pominięcia żadnej kategorii",{"kind":"pictogram_1to1","title":"Ulubione zajęcia pozalekcyjne klasy 2B","unitPerIcon":1,"items":[{"label":"Badminton","count":7},{"label":"Rysowanie","count":9},{"label":"Pływanie","count":6},{"label":"Szachy","count":4},{"label":"Jazda na rowerze","count":5}]}],[3,"Spójrz na piktogram stoiska z owocami (każda ikona oznacza 1 owoc: Jabłka 8, Pomarańcze 6, Gruszki 5, Mango 9). Jeśli po południu sprzedano jeszcze 4 pomarańcze, który rodzaj owoców ma najwyższą sprzedaż łączną w ciągu całego dnia? Ile sztuk sprzedano łącznie?","Pomarańcze, 10",[],"Początkowo sprzedano 6 pomarańczy; dodanie jeszcze 4 po południu daje 10 pomarańczy, co przewyższa mango (9) i daje najwyższy wynik. | Zasada oceniania: Obie części odpowiedzi muszą być poprawne, aby uzyskać punkty.","fill","Piktogram połączony z wnioskowaniem warunkowym",{"kind":"pictogram_1to1","title":"Owoce sprzedane na stoisku z owocami rano","unitPerIcon":1,"items":[{"label":"Jabłka","count":8},{"label":"Pomarańcze","count":6},{"label":"Gruszki","count":5},{"label":"Mango","count":9}]}]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P2"][tid] = B["P2"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P2"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "pl") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
