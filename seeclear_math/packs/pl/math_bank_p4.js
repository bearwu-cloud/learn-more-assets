(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['pl']=r.LM_MATH_BANKS_BY_LANG['pl']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 4 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="130" y="122" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">dł. ' + L + ' ' + u + '</text>' +
        '<text x="38" y="68" text-anchor="end" font-size="11.5" font-weight="800" fill="#0F172A">' + W + ' ' + u + '</text>' +
        '<text x="130" y="74" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0369A1">Szerokość wycięcia ' + notchW + ' ' + u + '</text>' +
        '<text x="105" y="45" font-size="10.5" font-weight="800" fill="#DC2626">głębokość ' + notchD + ' ' + u + '</text>' +
      '</svg>';
    },

    // 4. 3x3 八方向地圖（items: { NW, N, NE, W, C, E, SW, S, SE }，附正北方向標）
    compassGrid: function (items) {
      var order = [
        [items.NW || '', items.N || '', items.NE || ''],
        [items.W || '', items.C || 'środek', items.E || ''],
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
        '<text x="264" y="14" text-anchor="middle" font-size="11" font-weight="900" fill="#DC2626">Północ</text>';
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
        '<text x="' + x0 + '" y="13" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Liczba') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P4 = B.P4 || {};

  function lcm(a, b) { return Math.round((a * b) / H.gcd(a, b)); }

  // =========================================================================
  // 01. MATH-P4-01-MUL2D：兩位數乘兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-01-MUL2D'] = [
    function () { // T01 兩位數 × 整十數
      var a = H.ri(23, 79), b = H.ri(2, 9) * 10, ans = a * b;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans + b), String(ans - a)],
        'Najpierw oblicz ' + a + ' × ' + (b / 10) + ' = ' + (a * b / 10) + ', a następnie dopisz na końcu iloczynu jedno 0, otrzymując ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數 × 兩位數（基本直式）
      var a = H.ri(21, 59), b = H.ri(13, 38);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      var ans = a * b;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + b + ' =',
        String(ans), [String(a * (b % 10) + a * Math.floor(b / 10)), String(ans + 10), String(ans - 10)],
        'Rozpiszmy mnożenie pisemne: ' + a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + '；' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + '; po dodaniu otrzymujemy ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 三位數 × 兩位數（基本）
      var a = H.ri(123, 349), b = H.ri(12, 34);
      if (b % 10 === 0) b += 3;
      var ans = a * b;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans + 100), String(ans - 100), String(ans + b)],
        a + ' × ' + (b % 10) + ' = ' + (a * (b % 10)) + ', plus ' + a + ' × ' + (Math.floor(b / 10) * 10) + ' = ' + (a * Math.floor(b / 10) * 10) + ', razem daje to ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 中間有 0 的三位數 × 兩位數
      var h = H.ri(2, 6), u = H.ri(3, 9), a = h * 100 + u, b = H.ri(14, 36);
      if (b % 10 === 0) b += 2;
      var ans = a * b;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + b + ' =',
        String(ans), [String((h * 10 + u) * b), String(ans + 100), String(ans - 10)],
        '0 w rzędzie dziesiątek pomnożone przez dowolną liczbę daje 0 — pamiętaj o dodaniu przeniesienia z rzędu jedności: ' + a + ' × ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾有 0 的簡便計算（兩因數尾均有 0）
      var a = H.ri(12, 45) * 10, b = H.ri(2, 8) * 10, ans = a * b;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + b + ' =',
        String(ans), [String(ans / 10), String(ans * 10), String(ans + 100)],
        'Najpierw oblicz ' + (a / 10) + ' × ' + (b / 10) + ' = ' + ((a / 10) * (b / 10)) + ', a następnie dopisz dwa 0, otrzymując ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位數乘兩位數估算
      var a = H.pick([29, 31, 49, 51, 69]), b = H.pick([19, 21, 39, 41]);
      var est = Math.round(a / 10) * 10 * Math.round(b / 10) * 10;
      return H.mkQ(1, 'Która z poniższych liczb jest najbliższa wynikowi szacowania „ ' + a + ' × ' + b + '”?',
        String(est), [String(est / 10), String(est + 400), String(Math.max(100, est - 300))],
        a + ' ≈ ' + (Math.round(a / 10) * 10) + '，' + b + ' ≈ ' + (Math.round(b / 10) * 10) + ', szacunkowo około ' + est + '。', { mode: 'mc' });
    },
    function () { // T07 乘法直式第二行代表意義（十位補 0 概念）
      var a = H.ri(32, 68), b = H.ri(23, 47);
      if (b % 10 === 0) b += 4;
      var tens = Math.floor(b / 10);
      return H.mkQ(1, 'Podczas obliczania pisemnie „ ' + a + ' × ' + b + '”, gdy mnożymy przez cyfrę dziesiątek mnożnika „ ' + tens + '” liczbę ' + a + ', jakie działanie w rzeczywistości wykonujemy?',
        a + ' × ' + (tens * 10), [a + ' × ' + tens, a + ' × ' + (b % 10), a + ' + ' + (tens * 10)],
        'Na miejscu dziesiątek mnożnika ' + tens + ' oznacza ' + (tens * 10) + ', więc drugi iloczyn częściowy to ' + a + ' × ' + (tens * 10) + ' = ' + (a * tens * 10) + '。', { mode: 'mc' });
    },
    function () { // T08 乘法結合律巧算（25 × 4 / 125 × 8）
      var pack = H.pick([
        [25, 4, H.ri(13, 37)],
        [125, 8, H.ri(11, 29)]
      ]);
      var ans = pack[0] * pack[1] * pack[2];
      return H.mkQ(1, 'Sprytne liczenie: ' + pack[0] + ' × ' + pack[2] + ' × ' + pack[1] + ' =',
        String(ans), [String(ans / 10), String(ans + 100), String(pack[2] * 10)],
        'Najpierw oblicz ' + pack[0] + ' × ' + pack[1] + ' = ' + (pack[0] * pack[1]) + ', a następnie razy ' + pack[2] + ' daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 購物總價（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(14, 38), q = H.ri(12, 28);
      var tot = p * q;
      return H.mkQ(1, 'Szkoła zamówiła ' + q + ' kompletów ' + item + ', każdy komplet kosztuje ' + p + ' dol. Ile dolarów trzeba zapłacić razem?',
        tot + ' zł', [(tot + p) + ' zł', (tot - q) + ' zł', (p + q) + ' zł'],
        'Łączna cena = ' + p + ' × ' + q + ' = ' + tot + ' zł.', { mode: 'fill' });
    },
    function () { // T10 座位排數總人數
      var rows = H.ri(16, 28), seats = H.ri(18, 32), tot = rows * seats;
      return H.mkQ(1, 'W auli ustawiono ' + rows + ' rzędów krzeseł, a w każdym rzędzie jest ' + seats + ' krzeseł. Ile krzeseł jest łącznie w auli?',
        tot + ' naklejek', [(rows + seats) + ' naklejek', (tot + seats) + ' naklejek', (tot - rows) + ' naklejek'],
        'Łącznie = ' + seats + ' × ' + rows + ' = ' + tot + ' szt.', { mode: 'fill' });
    },
    function () { // T11 兩位數乘兩位數積的位數
      return H.mkQ(1, 'Ile cyfr może mieć iloczyn dowolnej „liczby dwucyfrowej” przez inną „liczbę dwucyfrową”?',
        'Liczba trzycyfrowa lub czterocyfrowa', ['Zawsze liczba trzycyfrowa', 'Zawsze liczba czterocyfrowa', 'Liczba dwucyfrowa lub trzycyfrowa'],
        'Najmniejszy: 10 × 10 = 100 (liczba trzycyfrowa); największy: 99 × 99 = 9801 (liczba czterocyfrowa), więc może to być tylko liczba trzycyfrowa lub czterocyfrowa.', { mode: 'mc' });
    },
    function () { // T12 四格面積法拆解對應
      var a = H.pick([23, 34, 42, 53]), b = H.pick([16, 27, 38]);
      var a1 = Math.floor(a / 10) * 10, a2 = a % 10, b1 = Math.floor(b / 10) * 10, b2 = b % 10;
      var ans = a * b;
      return H.mkQ(1, 'Oblicz metodą pola prostokąta (rozbijania na 4 części) działanie ' + a + ' × ' + b + ', rozbijając ' + a + ' na (' + a1 + ' + ' + a2 + ') oraz ' + b + ' na (' + b1 + ' + ' + b2 + '). Ile wynosi łączny iloczyn po zsumowaniu wszystkich czterech pól?',
        String(ans), [String(a1 * b1 + a2 * b2), String(ans + 10), String(ans - 10)],
        'Cztery pola to odpowiednio ' + (a1 * b1) + ' + ' + (a1 * b2) + ' + ' + (a2 * b1) + ' + ' + (a2 * b2) + ' = ' + ans + ' (nie pomiń dwóch pól krzyżowych!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 乘積末尾有多少個 0（25×40 / 150×40）
      var pack = H.pick([
        [25, 40, '3 razy', '1000'],
        [50, 60, '3 razy', '3000'],
        [125, 80, '4 liczby', '10000'],
        [250, 40, '4 liczby', '10000']
      ]);
      return H.mkQ(2, 'W działaniu „ ' + pack[0] + ' × ' + pack[1] + '” — ile „0” jest na końcu tego iloczynu? (Uwaga: po pomnożeniu mogą powstać dodatkowe zera!)',
        pack[2], ['1 moneta', '2 monety', '5 liczb'],
        pack[0] + ' × ' + pack[1] + ' = ' + pack[3] + ', więc na końcu jest razem ' + pack[2] + ' zer (nie licz tylko zer występujących w obu czynnikach!).',
        { mode: 'mc', trap: 'Dodatkowe zera na końcu powstające przy mnożeniu czynników' });
    },
    function () { // T14 [陷阱] 隱藏數量「一打 / 一星期 / 半年 / 來回」
      var name = H.pick(H.NAMES), perDay = H.ri(18, 35);
      var weeks = H.ri(2, 4), days = weeks * 7, tot = perDay * days;
      return H.mkQ(2, name + ' Każdego dnia ćwiczy pisanie ' + perDay + ' znaków chińskich przez ' + weeks + ' tygodni z rzędu. Ile znaków napisał łącznie?',
        tot + ' szt.', [(perDay * weeks) + ' szt.', (perDay * weeks * 5) + ' szt.', (tot + perDay) + ' szt.'],
        '1 tydzień = 7 dni, ' + weeks + ' tyg. = ' + days + ' dni; łącznie napisano ' + perDay + ' × ' + days + ' = ' + tot + ' znaków.',
        { mode: 'fill', trap: 'Ukryta liczba (1 tydzień = 7 dni)' });
    },
    function () { // T15 [陷阱] 買 12 套送 1 套 / 每盒 12 件（一打半＝18）
      var price = H.ri(14, 28), ans = price * 18;
      var snack = H.pick(['babeczka', 'bułka', 'jabłko', 'pomarańcza']);
      return H.mkQ(2, 'Ile prostych boków ma figura: ' + snack + ' kosztuje ' + price + ' zł. Pani Zosia kupiła „półtora tuzina”. Ile złotych musi zapłacić łącznie?',
        ans + ' zł', [(price * 12) + ' zł', (price * 6) + ' zł', (price * 15) + ' zł'],
        '„Półtora tuzina” = 12 + 6 = 18 sztuk; łączna cena = ' + price + ' × 18 = ' + ans + ' zł.',
        { mode: 'fill', trap: 'Ukryta liczba (półtora tuzina = 18)' });
    },
    function () { // T16 [陷阱] 單程與來回距離（每天來回 × 星期）
      var dist = H.ri(125, 245), days = H.pick([12, 14, 15]);
      var ans = dist * 2 * days;
      return H.mkQ(2, 'Dom Kacpra jest oddalony od szkoły o ' + dist + ' m. Codziennie chodzi pieszo do szkoły i z powrotem (w obie strony). W ciągu ' + days + ' dni szkolnych ile metrów przeszedł łącznie?',
        ans + ' m', [(dist * days) + ' m', (ans + dist) + ' m', (dist * 4 * days) + ' m'],
        'Dzienna droga w obie strony = ' + dist + ' × 2 = ' + (dist * 2) + ' m; ' + days + ' dni przeszedł łącznie ' + (dist * 2) + ' × ' + days + ' = ' + ans + ' m (nie zapomnij pomnożyć przez 2!).',
        { mode: 'fill', trap: 'Zapomnienie o pomnożeniu przez 2 przy drodze w obie strony' });
    },
    function () { // T17 [陷阱] 多餘資訊干擾（人數與單價）
      var books = H.ri(16, 28), pBook = H.ri(32, 48), pBag = H.ri(120, 180);
      var ans = books * pBook;
      return H.mkQ(2, 'W księgarni każda encyklopedia kosztuje ' + pBook + ' zł, a każdy plecak kosztuje ' + pBag + ' zł. Biblioteka kupiła tylko ' + books + ' encyklopedii. Ile złotych musi zapłacić łącznie?',
        ans + ' zł', [(ans + pBag) + ' zł', (books * pBag) + ' zł', (books * (pBook + pBag)) + ' zł'],
        'Cena plecaka to informacja zbędna; łączna cena = ' + pBook + ' × ' + books + ' = ' + ans + ' zł.',
        { mode: 'fill', trap: 'Zbędna informacja w treści zadania' });
    },
    function () { // T18 [陷阱] 積的變化規律（一個因數看錯位或擴大）
      var a = H.ri(16, 34), wrongB = 21, rightB = 12;
      var diff = a * (wrongB - rightB);
      return H.mkQ(2, 'Zosia obliczała „ ' + a + ' × 12”, ale przez pomyłkę odczytała 12 jako 21. O ile jej wynik był większy od poprawnej odpowiedzi?',
        String(diff), [String(a * 12), String(a * 21), String(9)],
        'Policzono o (21 - 12) = 9 razy za dużo liczby ' + a + ', więc wynik jest większy o ' + a + ' × 9 = ' + diff + '。',
        { mode: 'fill', trap: 'Błędne odczytanie mnożnika — obliczanie różnicy' });
    },
    function () { // T19 [高階] 團體購票（主角和 N 位朋友 + 成人票，列式應用題）
      var name = H.pick(H.NAMES), friends = H.ri(11, 17);
      var kids = friends + 1; // 主角 + 朋友！
      var pKid = H.ri(24, 38), pAdult = H.ri(55, 75), adults = 2;
      var tot = kids * pKid + adults * pAdult;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) Bilet wstępu do parku rozrywki kosztuje dla dorosłego ' + pAdult + ' zł, a dla dziecka ' + pKid + ' zł. 2 nauczycieli zabrało ' + name + ' i ' + friends + ' uczniów na wycieczkę do parku rozrywki. Ile złotych muszą zapłacić łącznie za bilety dla wszystkich?',
        tot + ' zł', [(friends * pKid + adults * pAdult) + ' zł', (kids * pKid) + ' zł', ((kids + adults) * pKid) + ' zł'],
        'Łączna liczba dzieci = ' + name + ' (1 osoba) + ' + friends + ' uczniów = ' + kids + ' osób! Zapis działania: ' + pAdult + ' × ' + adults + ' + ' + pKid + ' × (' + friends + ' + 1) = ' + (adults * pAdult) + ' + ' + (kids * pKid) + ' = ' + tot + ' zł.',
        { mode: 'word', trap: 'Bohater i N kolegów (pominięcie bohatera +1)' });
    },
    function () { // T20 [高階] 四位數數字卡拼最大積（高階思維）
      var pack = H.pick([
        ['2, 4, 6, 8', '82 × 64', 82 * 64, 84 * 62],
        ['3, 5, 7, 9', '93 × 75', 93 * 75, 95 * 73],
        ['1, 4, 6, 9', '91 × 64', 91 * 64, 94 * 61]
      ]);
      var best = Math.max(pack[2], pack[3]);
      var bestExpr = pack[2] >= pack[3] ? pack[1] : pack[1].replace(/(\d)(\d) × (\d)(\d)/, '$1$4 × $3$2');
      return H.mkQ(3, '(Zadanie na myślenie) Użyj każdej z kart z cyframi „ ' + pack[0] + '” po jednym razie, aby utworzyć dwie liczby dwucyfrowe i je pomnożyć. Jaki jest największy możliwy iloczyn?',
        String(best), [String(Math.min(pack[2], pack[3])), String(best - 100), String(best + 20)],
        'Największe dwie cyfry umieść na wyższych pozycjach, a im bliższe siebie są obie liczby, tym większy iloczyn: ' + bestExpr + ' = ' + best + ' (porównaj obie pary po zamianie cyfr jedności: ' + pack[2] + ' i ' + pack[3] + ', wybierz większy ' + best + ')。',
        { mode: 'word', trap: 'Aby uzyskać największy iloczyn, różnica między liczbami musi być najmniejsza' });
    }
  ];

  // =========================================================================
  // 02. MATH-P4-02-DIV2D：兩位數除兩／三位數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-02-DIV2D'] = [
    function () { // T01 整十數除整百數（口算消零）
      var d = H.ri(3, 9) * 10, q = H.ri(4, 12), n = d * q;
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q * 10), String(q + 1), String(Math.max(1, q - 1))],
        'Skreślamy po jednym 0 na końcu dzielnej i dzielnika: ' + (n / 10) + ' ÷ ' + (d / 10) + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T02 兩位數除兩位數（整除）
      var d = H.ri(12, 24), q = H.ri(3, 4), n = d * q;
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 2)],
        d + ' × ' + q + ' = ' + n + ', więc iloraz to ' + q + '。', { mode: 'fill' });
    },
    function () { // T03 兩位數除三位數（商為一位數，整除）
      var d = H.ri(24, 48), q = H.ri(4, 9), n = d * q;
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q * 10)],
        'Rozłóż ' + d + ' zaokrąglamy do pełnych dziesiątek, aby oszacować iloraz, i sprawdzamy: ' + d + ' × ' + q + ' = ' + n + ', więc iloraz to ' + q + '。', { mode: 'fill' });
    },
    function () { // T04 兩位數除三位數（商為兩位數，整除）
      var d = H.ri(14, 34), q = H.ri(12, 27), n = d * q;
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' =',
        String(q), [String(q + 1), String(q - 1), String(q + 10)],
        'Najpierw dzielimy dwie pierwsze cyfry przez ' + d + ' , otrzymując cyfrę dziesiątek ilorazu, a następnie spisujemy cyfrę jedności i dzielimy dalej: ' + n + ' ÷ ' + d + ' = ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 有餘數的除法
      var d = H.ri(16, 32), q = H.ri(11, 24), r = H.ri(3, d - 3), n = d * q + r;
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' = (zapisz iloraz i resztę)',
        q + ' … ' + r, [(q - 1) + ' … ' + (r + d), (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        d + ' × ' + q + ' = ' + (d * q) + ', reszta = ' + n + ' − ' + (d * q) + ' = ' + r + ' (reszta musi być mniejsza niż dzielnik ' + d + ')。', { mode: 'fill' });
    },
    function () { // T06 商中間有 0 的除法（如 624 ÷ 12 ＝ 52？改 416 ÷ 13? 用 q = 20+r 不對，三位數除以兩位數商最多兩位，所以做 4 位或 3 位末尾 0！）
      var d = H.ri(15, 29), q = H.ri(2, 4) * 10, r = H.ri(2, d - 3), n = d * q + r;
      return H.mkQ(1, 'Oblicz: ' + n + ' ÷ ' + d + ' = (Uwaga: jeśli w rzędzie jedności nie starcza do dzielenia, w ilorazie trzeba dopisać 0!)',
        q + ' … ' + r, [(q / 10) + ' … ' + r, (q + 1) + ' … ' + r, q + ' … ' + (r + 1)],
        'Po wpisaniu cyfry dziesiątek ' + (q / 10) + ' reszta w rzędzie jedności ' + r + ' jest mniejsza niż dzielnik ' + d + ' , więc w rzędzie jedności trzeba dopisać 0, co daje ' + q + ' … ' + r + '。', { mode: 'fill' });
    },
    function () { // T07 判斷商是幾位數
      var d = H.ri(26, 45), n = H.ri(180, d * 10 - 15);
      return H.mkQ(1, 'Nie wykonując dzielenia pisemnego, określ, ilucyfrowy jest wynik dzielenia « ' + n + ' ÷ ' + d + ' »?',
        'Liczba jednocyfrowa', ['Liczba dwucyfrowa', 'Liczba trzycyfrowa', 'Liczba czterocyfrowa'],
        'Dwie pierwsze cyfry dzielnej ' + Math.floor(n / 10) + ' jest mniejsza niż dzielnik ' + d + ' nie wystarczają na 1 dziesiątkę ilorazu, więc iloraz jest liczbą jednocyfrową.', { mode: 'mc' });
    },
    function () { // T08 試商方向概念（四捨法把除數看小，初商易偏大）
      var d = H.pick([21, 32, 41, 52]);
      return H.mkQ(1, 'Gdy dzielnikiem jest „ ' + d + '”, zazwyczaj zaokrąglamy w dół i traktujemy ' + d + ' jako ' + (Math.floor(d / 10) * 10) + ' , aby oszacować iloraz. Jeśli iloczyn oszacowanego ilorazu i dzielnika jest większy od dzielnej, jak należy poprawić iloraz?',
        'Zmniejszyć pierwszy iloraz o 1', ['Zwiększyć pierwszy iloraz o 1', 'Dodać resztę do ilorazu', 'Przeliczyć ponownie, zaokrąglając w górę'],
        'Zaokrąglenie w dół zmniejsza dzielnik, więc pierwszy iloraz bywa za duży; jeśli iloczyn jest za duży, należy zmniejszyć iloraz o 1.', { mode: 'mc' });
    },
    function () { // T09 除法驗算（商 × 除數 ＋ 餘數 ＝ 被除數）
      var d = H.ri(18, 35), q = H.ri(12, 22), r = H.ri(4, 15), n = d * q + r;
      return H.mkQ(1, 'Pewna liczba podzielona przez ' + d + ', a iloraz to ' + q + ', a reszta to ' + r + '. Jaka jest ta dzielna?',
        String(n), [String(d * q), String(d * q - r), String(d * (q + r))],
        'Dzielna = dzielnik × iloraz + reszta = ' + d + ' × ' + q + ' + ' + r + ' = ' + n + '。', { mode: 'fill' });
    },
    function () { // T10 餘數與除數的關係（最大餘數）
      var d = H.ri(19, 46);
      return H.mkQ(1, 'W działaniu „□ ÷ ' + d + ' = 15 r. ★” jaka może być największa reszta ★?',
        String(d - 1), [String(d), String(d + 1), '14'],
        'Reszta musi być mniejsza od dzielnika, więc największa reszta = dzielnik - 1 = ' + d + ' − 1 = ' + (d - 1) + '。', { mode: 'fill' });
    },
    function () { // T11 均分應用題（整除）
      var perBox = H.ri(15, 28), boxes = H.ri(12, 25), tot = perBox * boxes;
      return H.mkQ(1, 'Fabryka wyprodukowała ' + tot + ' ciastek, po ' + perBox + ' w jednym pudełku. Ile dokładnie pudełek można z nich napełnić?',
        boxes + ' szt.', [(boxes + 1) + ' szt.', (boxes - 1) + ' szt.', (boxes + 10) + ' szt.'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' pudełek.', { mode: 'fill' });
    },
    function () { // T12 求單價（總價 ÷ 數量）
      var item = H.pick(H.ITEMS_STATIONERY), qty = H.ri(14, 26), price = H.ri(12, 29), tot = qty * price;
      return H.mkQ(1, 'Pani Nowak kupiła ' + qty + ' szt. ' + item + ', płacąc łącznie ' + tot + ' zł. Ile średnio kosztuje jedna sztuka ' + item + ')?',
        price + ' zł', [(price + 2) + ' zł', (price - 2) + ' zł', (qty) + ' zł'],
        'Cena jednostkowa = ' + tot + ' ÷ ' + qty + ' = ' + price + ' zł.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 餘數邏輯：進一法（「最少需要」旅遊巴／箱子）
      var cap = H.pick([28, 36, 42, 45]), full = H.ri(4, 8), rem = H.ri(5, cap - 5);
      var people = cap * full + rem, need = full + 1;
      return H.mkQ(2, 'Na wycieczkę szkolną jedzie łącznie ' + people + ' uczniów i nauczycieli. Każdy autokar może zabrać maksymalnie ' + cap + ' osób. Ile co najmniej autokarów trzeba wynająć?',
        need + ' taksówek', [full + ' taksówek', (need + 1) + ' taksówek', rem + ' taksówek'],
        people + ' ÷ ' + cap + ' = ' + full + ' (taks.) r. ' + rem + ' (os.); pozostałe ' + rem + ' osób nadal wymaga dodatkowego 1 autokaru (zaokrąglenie w górę), więc łącznie potrzeba ' + full + ' + 1 = ' + need + ' autokarów.',
        { mode: 'fill', trap: 'Zadanie z resztą: zaokrąglenie w górę (ile co najmniej potrzeba)' });
    },
    function () { // T14 [陷阱] 餘數邏輯：去尾法（「最多可買／可做」）
      var price = H.ri(24, 39), q = H.ri(6, 12), rem = H.ri(8, price - 3);
      var budget = price * q + rem;
      var item = H.pick(H.ITEMS_SPORT);
      return H.mkQ(2, 'Cena za 1 szt. ' + item + ' kosztuje ' + price + ' zł, a budżet na zawody sportowe wynosi ' + budget + ' zł. Ile maksymalnie można kupić sztuk ' + item + '?',
        q + ' szt.', [(q + 1) + ' szt.', rem + ' szt.', (q - 1) + ' szt.'],
        budget + ' ÷ ' + price + ' = ' + q + ' (szt.), reszta ' + rem + ' (zł); reszta pieniędzy nie wystarcza na kolejną sztukę (zaokrąglenie w dół), więc można kupić maksymalnie ' + q + ' szt.',
        { mode: 'fill', trap: 'Logika reszty: zaokrąglenie w dół (ile maksymalnie można kupić)' });
    },
    function () { // T15 [陷阱] 末尾同時劃 0 後，餘數忘記補回 0！
      var d = H.pick([20, 30, 40, 50]), q = H.ri(12, 19), r = H.pick([10, 20]);
      if (r >= d) r = 10;
      var n = d * q + r;
      return H.mkQ(2, 'Oblicz w prosty sposób działanie „ ' + n + ' ÷ ' + d + '”. Ile wynoszą kolejno iloraz i reszta? (Uważaj na resztę!)',
        q + ' … ' + r, [q + ' … ' + (r / 10), (q * 10) + ' … ' + r, (q + 1) + ' … ' + (r / 10)],
        'Po skreśleniu po jednym 0 w dzielnej i dzielniku iloraz się nie zmienia (nadal wynosi ' + q + '), ale reszta zmniejszyła się 10 razy, więc trzeba dopisać jedno 0 — dlatego reszta to ' + r + ' (a nie ' + (r / 10) + '!)。',
        { mode: 'mc', trap: 'Niezmienniczość ilorazu: zapomnienie o dopisaniu zera do reszty po skreśleniu zer' });
    },
    function () { // T16 [陷阱] 還差多少才能裝滿最後一盒（除數 － 餘數）
      var box = H.ri(18, 28), full = H.ri(11, 18), rem = H.ri(5, box - 4);
      var tot = box * full + rem, need = box - rem;
      return H.mkQ(2, 'Piekarnia upiekła ' + tot + ' ciasteczek, po ' + box + ' ciasteczek do pełnego słoika. Ile co najmniej ciasteczek trzeba jeszcze dopiec, aby zapełnić wszystkie słoiki bez żadnej reszty?',
        need + ' ciastek', [rem + ' ciastek', (full + 1) + ' ciastek', (box + rem) + ' ciastek'],
        tot + ' ÷ ' + box + ' = ' + full + ' (sł.), reszta ' + rem + ' (szt.); w ostatnim słoiku brakuje jeszcze ' + box + ' − ' + rem + ' = ' + need + ' ciastek.',
        { mode: 'fill', trap: 'Uzupełnianie reszty do całości (dzielnik minus reszta)' });
    },
    function () { // T17 [陷阱] 使商是兩位數的方格最小填法
      var d = H.pick([34, 45, 56, 63]);
      var tens = Math.floor(d / 10);
      var unit = d % 10;
      // □28 ÷ 34: 若前兩位 □2 >= 34，□ 最小要填 4（因 32 < 34！）
      var mid = unit - 2; // 確保 tens*10 + mid < d
      var minDigit = tens + 1;
      return H.mkQ(2, 'Aby iloraz liczby trzycyfrowej „□ ' + mid + '8 ÷ ' + d + '” był [liczbą dwucyfrową], jaką najmniejszą cyfrę należy wpisać w kratkę □?',
        String(minDigit), [String(tens), String(minDigit + 1), '9'],
        'Aby iloraz był dwucyfrowy, dwie pierwsze cyfry „□ ' + mid + '” muszą tworzyć liczbę większą lub równą ' + d + '. Jeśli wpiszemy ' + tens + '，' + tens + '' + mid + ' ＜ ' + d + ' , to za mało do podzielenia, więc najmniejsza cyfra to ' + minDigit + '!',
        { mode: 'fill', trap: 'Wartość graniczna liczby cyfr ilorazu: pominięcie porównania kolejnej cyfry' });
    },
    function () { // T18 [陷阱] 逆向倍數（甲是乙的 N 倍，知甲求乙）
      var club = H.pick(H.CLUBS), k = H.ri(12, 18), b = H.ri(14, 25), a = k * b;
      return H.mkQ(2, 'W bibliotece szkolnej jest ' + a + ' książek z opowiadaniami, czyli dokładnie ' + k + ' razy tyle, co encyklopedii. Ile jest encyklopedii?',
        b + ' szt.', [(a * k) + ' szt.', (a - k) + ' szt.', (b + 2) + ' szt.'],
        'Książek z opowiadaniami jest ' + k + ' razy więcej niż encyklopedii; aby obliczyć mniejszą liczbę encyklopedii, należy podzielić: ' + a + ' ÷ ' + k + ' = ' + b + ' szt.',
        { mode: 'fill', trap: 'Błędne użycie mnożenia w zadaniu odwrotnym na wielokrotność' });
    },
    function () { // T19 [高階] 雙重餘數邏輯（包成箱，餘下再散賣求總收入，列式應用題）
      var perBox = 24, boxes = H.ri(11, 16), rem = H.ri(6, 18), tot = perBox * boxes + rem;
      var pBox = 120, pOne = 6;
      var rev = boxes * pBox + rem * pOne;
      return H.mkQ(3, '(Zadanie z zapisem obliczeń) Gospodarstwo zebrało ' + tot + ' pomarańczy. Pakujemy po ' + perBox + ' pakuje się do jednej skrzynki (każda skrzynka kosztuje ' + pBox + ' zł), a pozostałe pomarańcze sprzedaje się na sztuki (każda za ' + pOne + ' zł). Ile złotych uzyskano ze sprzedaży wszystkich pomarańczy?',
        rev + ' zł', [(boxes * pBox) + ' zł', ((boxes + 1) * pBox) + ' zł', (tot * pOne) + ' zł'],
        tot + ' ÷ ' + perBox + ' = ' + boxes + ' (skrz.), reszta ' + rem + ' (szt.); łączny przychód = ' + pBox + ' × ' + boxes + ' + ' + pOne + ' × ' + rem + ' = ' + (boxes * pBox) + ' + ' + (rem * pOne) + ' = ' + rev + ' zł.',
        { mode: 'word', trap: 'Ponowny podział reszty przy obliczaniu łącznego przychodu' });
    },
    function () { // T20 [高階] 兩步除法比較性價比（哪間更便宜）
      var p1 = H.pick([15, 18, 22]), n1 = H.pick([12, 16]), tot1 = p1 * n1;
      var p2 = p1 - 2, n2 = H.pick([18, 24]), tot2 = p2 * n2;
      return H.mkQ(3, '(Zadanie z zapisem obliczeń) W sklepie A ' + n1 + ' kartonów mleka kosztuje łącznie ' + tot1 + ' zł, a w sklepie B ' + n2 + ' kartonów tego samego mleka kosztuje łącznie ' + tot2 + ' zł. W którym sklepie jeden karton jest średnio tańszy i o ile złotych?',
        'Sklep B, taniej o 2 zł za karton', ['Sklep A, taniej o 2 zł za karton', 'Sklep B, taniej o 4 zł za karton', 'Ceny w obu sklepach są takie same'],
        'Sklep A za karton = ' + tot1 + ' ÷ ' + n1 + ' = ' + p1 + ' zł; sklep B za karton = ' + tot2 + ' ÷ ' + n2 + ' = ' + p2 + ' zł; w sklepie B karton jest tańszy o ' + p1 + ' − ' + p2 + ' = 2 zł.',
        { mode: 'word', trap: 'Porównując ceny jednostkowe, nie porównuj wprost cen łącznych' });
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
      return H.mkQ(1, n + ' — jaka jest ' + k + ' . wielokrotność tej liczby?',
        String(n * k), [String(n * (k - 1)), String(n * (k + 1)), String(n + k)],
        'Wielokrotność nr ' + k + ' = ' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T02 列出所有因數（全對才給分）
      var pack = H.pick([
        [18, '1, 2, 3, 6, 9, 18', '1, 2, 3, 6, 18', '2, 3, 6, 9, 18', '1, 2, 3, 6, 8, 18'],
        [24, '1, 2, 3, 4, 6, 8, 12, 24', '1, 2, 3, 4, 6, 12, 24', '1, 2, 4, 6, 8, 12, 24', '2, 3, 4, 6, 8, 12, 24'],
        [28, '1, 2, 4, 7, 14, 28', '1, 2, 4, 7, 28', '1, 2, 4, 14, 28', '2, 4, 7, 14, 28'],
        [30, '1, 2, 3, 5, 6, 10, 15, 30', '1, 2, 3, 5, 6, 15, 30', '1, 3, 5, 6, 10, 15, 30', '1, 2, 5, 6, 10, 15, 30']
      ]);
      return H.mkQ(1, 'Wypisz ' + pack[0] + ' — „wszystkie dzielniki” tej liczby (punkt tylko za komplet poprawnych odpowiedzi):',
        pack[1], [pack[2], pack[3], pack[4]],
        'Połącz w pary (metodą tęczy) wszystkie liczby, które dzielą bez reszty ' + pack[0] + ' , pamiętając o 1 i samej tej liczbie: ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 數因數個數
      var n = H.pick([16, 20, 24, 32, 36]);
      var fs = getFactors(n);
      return H.mkQ(1, 'Cyfra ' + n + ' — ile różnych dzielników ma ta liczba?',
        fs.length + ' szt.', [(fs.length - 1) + ' szt.', (fs.length + 1) + ' szt.', (fs.length - 2) + ' szt.'],
        n + ' — wszystkie dzielniki to ' + fs.join(', ') + ' to razem ' + fs.length + ' jabłek.', { mode: 'fill' });
    },
    function () { // T04 判斷哪個是倍數
      var n = H.pick([7, 8, 9, 12, 13]), good = n * H.ri(5, 9);
      return H.mkQ(1, 'Która z poniższych liczb jest dla ' + n + ' wielokrotnością?',
        String(good), [String(good + 2), String(good - 3), String(good + 5)],
        good + ' ÷ ' + n + ' = ' + (good / n) + ', bez reszty, więc ' + good + ' to ' + n + ' — wielokrotnością tej liczby.', { mode: 'mc' });
    },
    function () { // T05 判斷哪個是因數
      var n = H.pick([48, 56, 60, 72]), fs = getFactors(n).filter(function (x) { return x > 3 && x < n; });
      var good = H.pick(fs);
      var bads = [7, 11, 13, 17, 19, 23].filter(function (x) { return n % x !== 0; }).slice(0, 3);
      return H.mkQ(1, 'Która z poniższych liczb jest dla ' + n + ' dzielnikiem?',
        String(good), bads.map(String),
        n + ' ÷ ' + good + ' = ' + (n / good) + ' (dzieli się bez reszty), więc ' + good + ' to ' + n + ' — dzielnikiem tej liczby.', { mode: 'mc' });
    },
    function () { // T06 最大因數與最小倍數概念
      var n = H.ri(17, 65);
      return H.mkQ(1, 'Dla liczby ' + n + ' jakie są kolejno jej „największy dzielnik” i „najmniejsza wielokrotność”?',
        'Wszystkie mają po ' + n, ['1 i ' + n, n + ' i ' + (2 * n), '1 i ' + (2 * n)],
        'Najmniejszym dzielnikiem każdej liczby naturalnej dodatniej jest 1, a największym dzielnikiem jest ona sama (' + n + '); najmniejszą wielokrotnością również jest ona sama (' + n + ')。', { mode: 'mc' });
    },
    function () { // T07 因數與倍數的相互關係
      var a = H.ri(6, 9), b = H.ri(4, 8), prod = a * b;
      return H.mkQ(1, 'Ponieważ ' + a + ' × ' + b + ' = ' + prod + ', które z poniższych zdań jest „prawdziwe”?',
        prod + ' to ' + a + ' — jej wielokrotnością, a ' + a + ' to ' + prod + ' — jej dzielnikiem',
        [a + ' to ' + prod + ' — jej wielokrotnością, a ' + prod + ' to ' + a + ' — jej dzielnikiem',
         prod + ' to ' + a + ' i ' + b + ' — jej dzielnikiem',
         a + ' to ' + b + ' — jej wielokrotnością'],
        'Zapamiętaj zasadę: „Większa liczba jest wielokrotnością mniejszej, a mniejsza jest dzielnikiem większej”.', { mode: 'mc' });
    },
    function () { // T08 2 的倍數（雙數）判別
      var odd1 = H.ri(10, 49) * 2 + 1, odd2 = H.ri(50, 99) * 2 + 1, odd3 = H.ri(100, 199) * 2 + 1;
      var even = H.ri(20, 90) * 2;
      return H.mkQ(1, 'Która z poniższych liczb jest wielokrotnością liczby 2 (liczbą parzystą)?',
        String(even), [String(odd1), String(odd2), String(odd3)],
        'Liczby o cyfrze jedności 0, 2, 4, 6 lub 8 są wielokrotnościami liczby 2; tylko ' + even + ' .', { mode: 'mc' });
    },
    function () { // T09 5 的倍數判別
      var good = H.ri(11, 39) * 5;
      return H.mkQ(1, 'Która z poniższych liczb „dzieli się przez 5”?',
        String(good), [String(good + 2), String(good + 3), String(good - 1)],
        'Liczby zakończone cyfrą 0 lub 5 są wielokrotnościami liczby 5, ' + good + ' .', { mode: 'mc' });
    },
    function () { // T10 3 的倍數判別（各位數字之和）
      var good = H.pick([123, 246, 357, 468, 519, 624, 735]);
      return H.mkQ(1, 'Nie dzieląc, użyj sumy cyfr, aby wskazać, która z poniższych liczb jest „wielokrotnością liczby 3”?',
        String(good), [String(good + 1), String(good + 2), String(good - 1)],
        'Jeśli suma cyfr liczby dzieli się przez 3, to ta liczba jest wielokrotnością liczby 3: ' + good + ' — suma cyfr tej liczby dzieli się przez 3.', { mode: 'mc' });
    },
    function () { // T11 某範圍內某數的倍數個數
      var n = H.pick([6, 7, 8, 9]), limit = 50;
      var cnt = Math.floor(limit / n);
      return H.mkQ(1, 'Od 1 do ' + limit + ' ile jest łącznie ' + n + ' wielokrotnością?',
        cnt + ' szt.', [(cnt - 1) + ' szt.', (cnt + 1) + ' szt.', (cnt + 2) + ' szt.'],
        limit + ' ÷ ' + n + ' = ' + cnt + ' … ' + (limit % n) + ', więc jest ich łącznie ' + cnt + ' jabłek.', { mode: 'fill' });
    },
    function () { // T12 排長方形陣列（因數配對數）
      var n = H.pick([12, 18, 20, 24]);
      var pairs = Math.ceil(getFactors(n).length / 2);
      return H.mkQ(1, 'Rozłóż ' + n + ' jednakowych kwadratowych kartoników układamy bez przerw w prostokąt (nie licząc obrotu, np. 2×6 i 6×2 to ten sam układ). Na ile różnych sposobów można je ułożyć?',
        pairs + ' sposobów', [(pairs * 2) + ' sposobów', (pairs + 1) + ' sposobów', (pairs - 1) + ' sposobów'],
        'Liczba sposobów ułożenia równa się liczbie par dzielników liczby ' + n + ' (łącznie ' + getFactors(n).length + ' dzielników, które tworzą ' + pairs + ' pary), czyli ' + pairs + ' sposobów.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 某數同時是「A 的倍數」也是「A 的因數」
      var k = H.ri(14, 48);
      return H.mkQ(2, 'Tajemnicza liczba jest jednocześnie dzielnikiem liczby ' + k + ' oraz wielokrotnością liczby ' + k + ' . Jaka to tajemnicza liczba?',
        String(k), ['1', String(2 * k), String(k * k)],
        'Największym dzielnikiem i najmniejszą wielokrotnością danej liczby jest ona sama, więc jedyną liczbą spełniającą oba warunki jest ' + k + '!',
        { mode: 'fill', trap: 'Największy dzielnik jest równy najmniejszej wielokrotności' });
    },
    function () { // T14 [陷阱] 完全平方數的因數個數是單數（如 36 有 9 個，不是 10 個！）
      var s = H.pick([4, 6, 8, 9]), n = s * s, fs = getFactors(n);
      return H.mkQ(2, 'Dla liczby ' + n + ' — ile ma różnych dzielników? (Uważaj na powtarzający się w parze dzielnik ' + s + ' × ' + s + '!)',
        fs.length + ' szt.', [(fs.length + 1) + ' szt.', (fs.length - 1) + ' szt.', (fs.length + 2) + ' szt.'],
        n + ' — dzielniki tej liczby: ' + fs.join(', ') + '. Ponieważ ' + s + ' × ' + s + ' = ' + n + '，' + s + ' liczy się tylko raz, liczba dzielników jest nieparzysta (łącznie ' + fs.length + ' dzielników)!',
        { mode: 'fill', trap: 'Kwadrat liczby: powtarzający się dzielnik liczy się tylko raz' });
    },
    function () { // T15 [陷阱] 同時是 2、3、5 的倍數（最小兩位/三位數）
      var min2 = 30, min3 = 120;
      var ask3 = H.ri(0, 1) === 1;
      return H.mkQ(2, 'Jaka jest „najmniejsza ' + (ask3 ? 'Śr' : 'dwu') + ' cyfrowa” liczba będąca jednocześnie wielokrotnością liczb 2, 3 i 5?',
        String(ask3 ? min3 : min2),
        ask3 ? ['105', '110', '150'] : ['15', '20', '60'],
        'Liczba będąca wielokrotnością 2 i 5 musi mieć na końcu 0; ma też dzielić się przez 3, więc jest wielokrotnością 30 — najmniejsza ' + (ask3 ? 'Liczba trzycyfrowa to 120' : 'Liczba dwucyfrowa to 30') + '。',
        { mode: 'fill', trap: 'Wspólna wielokrotność liczb 2, 3 i 5 zawsze kończy się cyfrą 0' });
    },
    function () { // T16 [陷阱] 某區間內（如 30 至 60 之間）的倍數
      var n = H.pick([7, 8, 9]), lo = 30, hi = 60;
      var list = [];
      for (var v = lo; v <= hi; v++) if (v % n === 0) list.push(v);
      return H.mkQ(2, 'w ciągu ' + lo + ' do ' + hi + ' – ile wynosi suma wszystkich wielokrotności liczby ' + n + ' w tym zakresie?',
        String(list.reduce(function (a, b) { return a + b; }, 0)),
        [String(list[0] + list[list.length - 1]), String(list.reduce(function (a, b) { return a + b; }, 0) - list[0]), String(list.length)],
        'Pasujące wielokrotności to ' + list.join(', ') + ', suma = ' + list.join(' + ') + ' = ' + list.reduce(function (a, b) { return a + b; }, 0) + '。',
        { mode: 'fill', trap: 'Pominięcie krańców przedziału lub podanie liczby wielokrotności zamiast sumy' });
    },
    function () { // T17 [陷阱] 質數概念預熱（只有 2 個因數的數 vs 1 只有 1 個因數）
      return H.mkQ(2, 'Które z poniższych zdań o liczbie dzielników liczby „1” jest „prawdziwe”?',
        'Liczba 1 ma tylko 1 dzielnik (samą siebie)', ['Liczba 1 ma 2 dzielniki', 'Liczba 1 nie ma żadnych dzielników', '1 nie jest dzielnikiem innych liczb całkowitych'],
        'Liczba 1 ma tylko 1 dzielnik; ponadto 1 jest najmniejszym dzielnikiem każdej liczby naturalnej dodatniej.', { mode: 'mc', trap: 'Błędne przekonanie, że każda liczba ma co najmniej 2 dzielniki' });
    },
    function () { // T18 [陷阱] 既是 A 的因數，又是 B 的倍數
      var pack = H.pick([
        [36, 6, '6, 12, 18, 36', '6, 12, 18', '12, 18, 36', '1, 6, 12, 18, 36'],
        [48, 8, '8, 16, 24, 48', '8, 16, 24', '8, 16, 32, 48', '1, 8, 16, 24, 48'],
        [40, 5, '5, 10, 20, 40', '5, 10, 15, 20, 40', '5, 10, 20', '1, 5, 10, 20, 40']
      ]);
      return H.mkQ(2, 'Wypisz wszystkie liczby („zarówno ' + pack[0] + ' oraz wielokrotnością liczby ' + pack[1] + ' – wielokrotność)” (punkty tylko za całość):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Najpierw znajdź dzielniki liczby ' + pack[0] + ' , a następnie wybierz te podzielne przez ' + pack[1] + ' bez reszty: ' + pack[2] + ' (nie pomiń samej liczby ' + pack[1] + ' i ' + pack[0] + ' !).',
        { mode: 'mc', trap: 'Podwójny warunek (łącznie z liczbami skrajnymi)' });
    },
    function () { // T19 [高階] 數字卡組 3 的倍數（填方格求所有可能值之和）
      var d1 = H.ri(2, 7), d2 = H.ri(1, 8);
      var rem = (d1 + d2) % 3;
      var cands = [];
      for (var x = 0; x <= 9; x++) if ((d1 + d2 + x) % 3 === 0) cands.push(x);
      var maxX = cands[cands.length - 1];
      return H.mkQ(3, '(Zadanie na myślenie) Liczba trzycyfrowa „ ' + d1 + '□' + d2 + '” jest podzielna przez 3. Jaka jest „największa” cyfra, którą można wpisać w kratkę □? Ile jest wszystkich możliwych cyfr?',
        'Największa to ' + maxX + ' to razem ' + cands.length + ' szt.',
        ['Największa to ' + (maxX - 3) + ' to razem ' + (cands.length - 1) + ' szt.', 'Największa to 9, łącznie 3 cyfry', 'Największa to ' + maxX + ' to razem ' + (cands.length - 1) + ' szt.'],
        'Suma cyfr = ' + d1 + ' + ' + d2 + ' + □ musi być podzielna przez 3; można wpisać ' + cands.join(', ') + ', największa to ' + maxX + ' to razem ' + cands.length + ' możliwości (pamiętaj, że 0 można wpisać w miejscu dziesiątek!).',
        { mode: 'mc', trap: 'Pominięcie 0 w kratce dziesiątek' });
    },
    function () { // T20 [高階] 分組活動因數篩選應用題
      var tot = H.pick([36, 42, 48]);
      var valid = getFactors(tot).filter(function (x) { return x >= 4 && x <= 10; });
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) Na lekcji WF-u jest ' + tot + ' uczniów. Nauczyciel chce podzielić ich na równe grupy po od 4 do 10 osób w każdej (włącznie z 4 i 10), tak aby nikt nie został bez grupy. Na ile różnych sposobów można to zrobić?',
        valid.length + ' sposobów', [(valid.length + 1) + ' sposobów', (valid.length - 1) + ' sposobów', getFactors(tot).length + ' sposobów'],
        'Liczba osób w grupie musi być dzielnikiem liczby ' + tot + ' ; jej dzielniki od 4 do 10 to: ' + valid.join(', ') + ', więc jest ich łącznie ' + valid.length + ' możliwości podziału.',
        { mode: 'word', trap: 'Dzielenie na grupy za pomocą dzielników z przedziału' });
    }
  ];

  // =========================================================================
  // 04. MATH-P4-04-HCFLCM：公倍數與公因數（L.C.M. 與 H.C.F.，20 種題型）
  // =========================================================================
  B.P4['MATH-P4-04-HCFLCM'] = [
    function () { // T01 求兩數的 H.C.F.（最大公因數）
      var pack = H.pick([[12, 18], [16, 24], [18, 27], [20, 30], [24, 36], [28, 42]]);
      var h = H.gcd(pack[0], pack[1]);
      return H.mkQ(1, 'Wyznacz dla liczb ' + pack[0] + ' i ' + pack[1] + ' największy wspólny dzielnik (NWD):',
        String(h), [String(lcm(pack[0], pack[1])), String(h / 2 || 1), String(h * 2)],
        pack[0] + ' i ' + pack[1] + ' : największy ze wspólnych dzielników to ' + h + ' (nie pomyl z NWW!).', { mode: 'fill' });
    },
    function () { // T02 求兩數的 L.C.M.（最小公倍數）
      var pack = H.pick([[6, 8], [6, 9], [8, 12], [9, 12], [10, 15], [12, 18]]);
      var l = lcm(pack[0], pack[1]);
      return H.mkQ(1, 'Wyznacz dla liczb ' + pack[0] + ' i ' + pack[1] + ' najmniejszą wspólną wielokrotność (NWW):',
        String(l), [String(H.gcd(pack[0], pack[1])), String(pack[0] * pack[1]), String(l * 2)],
        pack[0] + ' i ' + pack[1] + ' : pierwsza wspólna wielokrotność to ' + l + '。', { mode: 'fill' });
    },
    function () { // T03 列出所有公因數（全對才給分）
      var pack = H.pick([
        [12, 18, '1, 2, 3, 6', '1, 2, 3', '2, 3, 6', '1, 2, 3, 6, 9'],
        [16, 24, '1, 2, 4, 8', '1, 2, 4', '2, 4, 8', '1, 2, 4, 8, 16'],
        [18, 30, '1, 2, 3, 6', '1, 2, 3, 5, 6', '2, 3, 6', '1, 3, 6']
      ]);
      return H.mkQ(1, 'Wypisz ' + pack[0] + ' i ' + pack[1] + ' „wszystkie wspólne dzielniki” (punkty tylko za całość):',
        pack[2], [pack[3], pack[4], pack[5]],
        'Najpierw znajdź NWD, a następnie wypisz wszystkie dzielniki NWD – to wszystkie wspólne dzielniki: ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T04 求頭三個公倍數（全對才給分）
      var pack = H.pick([[4, 6, 12], [6, 9, 18], [8, 12, 24], [6, 10, 30]]);
      var l = pack[2];
      return H.mkQ(1, 'Wypisz ' + pack[0] + ' i ' + pack[1] + ' „trzy pierwsze wspólne wielokrotności” (punkty tylko za całość):',
        l + ', ' + (l * 2) + ', ' + (l * 3),
        [(pack[0] * pack[1]) + ', ' + (pack[0] * pack[1] * 2) + ', ' + (pack[0] * pack[1] * 3),
         l + ', ' + (l + pack[1]) + ', ' + (l + 2 * pack[1]),
         (l / 2) + ', ' + l + ', ' + (l * 2)],
        'Wszystkie wspólne wielokrotności są wielokrotnościami NWW (' + l + '): ' + l + ', ' + (l * 2) + ', ' + (l * 3) + '。', { mode: 'mc' });
    },
    function () { // T05 倍數關係的兩數（直接秒殺 H.C.F. 與 L.C.M.）
      var sm = H.pick([6, 8, 9, 12, 15]), bg = sm * H.ri(2, 4);
      return H.mkQ(1, 'Wiadomo, że ' + bg + ' to ' + sm + ' (wielokrotność), to dla ' + sm + ' i ' + bg + ' jakie są odpowiednio NWD i NWW?',
        'H.C.F. = ' + sm + '，L.C.M. = ' + bg,
        ['H.C.F. = ' + bg + '，L.C.M. = ' + sm, 'H.C.F. = 1，L.C.M. = ' + (sm * bg), 'H.C.F. = ' + (sm / 2) + '，L.C.M. = ' + bg],
        'Gdy większa liczba jest wielokrotnością mniejszej: mniejsza liczba to NWD (' + sm + '), a większa liczba to NWW (' + bg + ')!', { mode: 'mc' });
    },
    function () { // T06 互質兩數（如 7 與 9，H.C.F.=1，L.C.M.=積）
      var pack = H.pick([[5, 8], [7, 9], [4, 9], [8, 9], [5, 12]]);
      return H.mkQ(1, pack[0] + ' i ' + pack[1] + ' jakie są odpowiednio NWD i NWW?',
        'H.C.F. = 1，L.C.M. = ' + (pack[0] * pack[1]),
        ['H.C.F. = 0，L.C.M. = ' + (pack[0] * pack[1]), 'H.C.F. = ' + pack[0] + '，L.C.M. = ' + pack[1], 'H.C.F. = 1，L.C.M. = ' + (pack[0] + pack[1])],
        pack[0] + ' i ' + pack[1] + ' nie mają wspólnego dzielnika większego niż 1 (są względnie pierwsze), więc NWD = 1, a NWW = iloczyn liczb = ' + (pack[0] * pack[1]) + '。', { mode: 'mc' });
    },
    function () { // T07 求某範圍內最大的公倍數
      var pack = H.pick([[6, 8, 24, 100], [8, 12, 24, 100], [6, 9, 18, 100], [10, 15, 30, 100]]);
      var l = pack[2], maxV = Math.floor(pack[3] / l) * l;
      return H.mkQ(1, 'Od 1 do 100: dla liczb ' + pack[0] + ' i ' + pack[1] + ' jaka jest największa wspólna wielokrotność?',
        String(maxV), [String(l), String(maxV - l), String(maxV + l)],
        'L.C.M. = ' + l + '；100 ÷ ' + l + ' = ' + Math.floor(100 / l) + ' … ' + (100 % l) + ', największa wspólna wielokrotność = ' + l + ' × ' + Math.floor(100 / l) + ' = ' + maxV + '。', { mode: 'fill' });
    },
    function () { // T08 已知 L.C.M. 求第 k 個公倍數
      var l = H.pick([12, 15, 18, 24]), k = H.ri(3, 6);
      return H.mkQ(1, 'Najmniejsza wspólna wielokrotność (NWW) dwóch liczb wynosi ' + l + '. Jaka jest ' + k + ' . z kolei wspólna wielokrotność tych dwóch liczb?',
        String(l * k), [String(l + k), String(l * (k - 1)), String(l * (k + 1))],
        'Wielokrotność nr ' + k + ' . wspólna wielokrotność = NWW × ' + k + ' = ' + l + ' × ' + k + ' = ' + (l * k) + '。', { mode: 'fill' });
    },
    function () { // T09 已知 H.C.F. 求所有公因數個數
      var h = H.pick([12, 16, 18, 20]), fs = getFactors(h);
      return H.mkQ(1, 'Największy wspólny dzielnik (NWD) liczb A i B wynosi ' + h + '. Ile wspólnych dzielników mają liczby A i B?',
        fs.length + ' szt.', [(fs.length - 1) + ' szt.', (fs.length + 1) + ' szt.', '1 moneta'],
        'Wszystkie wspólne dzielniki obu liczb to dzielniki ich NWD (' + h + '): ' + fs.join(', ') + ', łącznie ' + fs.length + ' jabłek.', { mode: 'fill' });
    },
    function () { // T10 同時開出巴士（L.C.M. 基本應用）
      var pack = H.pick([[12, 18, 36], [10, 15, 30], [8, 12, 24], [15, 20, 60]]);
      return H.mkQ(1, 'Autobus linii A odjeżdża co ' + pack[0] + ' minut, a autobus linii B co ' + pack[1] + ' minut. Oba autobusy odjechały jednocześnie o 8:00 rano. Po ilu minutach najwcześniej odjadą ponownie jednocześnie?',
        pack[2] + ' min', [H.gcd(pack[0], pack[1]) + ' min', (pack[0] + pack[1]) + ' min', (pack[2] * 2) + ' min'],
        'Aby znaleźć czas kolejnego jednoczesnego odjazdu, oblicz NWW(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' min.', { mode: 'fill' });
    },
    function () { // T11 剪成最長等長小段（H.C.F. 基本應用）
      var pack = H.pick([[24, 36, 12], [18, 30, 6], [20, 28, 4], [32, 48, 16]]);
      return H.mkQ(1, 'Czerwona i niebieska wstążka mają długość odpowiednio ' + pack[0] + ' cm i ' + pack[1] + ' cm. Chcemy pociąć obie na równe kawałki bez reszty. Jaka może być największa długość każdego kawałka w cm?',
        pack[2] + ' cm', [lcm(pack[0], pack[1]) + ' cm', (pack[2] / 2) + ' cm', (pack[1] - pack[0]) + ' cm'],
        'Aby znaleźć największą długość kawałka, oblicz NWD(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm。', { mode: 'fill' });
    },
    function () { // T12 判斷是否公倍數／公因數概念
      return H.mkQ(1, 'Dla dowolnych dwóch dodatnich liczb całkowitych, które z poniższych stwierdzeń jest zawsze prawdziwe?',
        'Najmniejszy wspólny dzielnik to zawsze 1, a największa wspólna wielokrotność nie istnieje',
        ['Największa wspólna wielokrotność to zawsze iloczyn obu liczb', 'Najmniejsza wspólna wielokrotność jest zawsze mniejsza od największego wspólnego dzielnika', 'Dwie liczby na pewno nie mają wspólnego dzielnika 1'],
        '1 jest dzielnikiem każdej liczby, więc najmniejszy wspólny dzielnik to zawsze 1; wielokrotności można tworzyć w nieskończoność, więc nie ma największej wspólnej wielokrotności.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] H.C.F. 應用問「共可剪成多少段」而非「每段幾長」！
      var pack = H.pick([[24, 36, 12], [18, 27, 9], [30, 45, 15], [20, 32, 4]]);
      var seg = (pack[0] / pack[2]) + (pack[1] / pack[2]);
      return H.mkQ(2, 'Dwie listewki o długości odpowiednio ' + pack[0] + ' cm i ' + pack[1] + ' cm pocięto na najdłuższe możliwe równe części (bez reszty). „Na ile części łącznie” można je pociąć? (Uwaga: pytanie dotyczy liczby części!)',
        seg + ' części', [pack[2] + ' części', (pack[0] / pack[2]) + ' części', (pack[1] / pack[2]) + ' części'],
        'Największa długość jednej części = NWD(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' cm; łączna liczba części = ' + pack[0] + ' ÷ ' + pack[2] + ' + ' + pack[1] + ' ÷ ' + pack[2] + ' = ' + (pack[0] / pack[2]) + ' + ' + (pack[1] / pack[2]) + ' = ' + seg + ' części (nie podawaj samego NWD!).',
        { mode: 'fill', trap: 'W zadaniu z NWD łatwo podać długość części zamiast ich liczby' });
    },
    function () { // T14 [陷阱] L.C.M. 結合具體鐘面時間（幾時幾分再次同時響）
      var pack = H.pick([[12, 15, 60, '9:00'], [10, 12, 60, '9:00'], [15, 20, 60, '9:00'], [15, 18, 90, '9:30']]);
      return H.mkQ(2, 'Zegar A dzwoni co ' + pack[0] + ' minut, a zegar B co ' + pack[1] + ' minut. Oba zegary zadzwoniły jednocześnie o 8:00 rano. O której godzinie rano zadzwonią ponownie jednocześnie?',
        'przed południem, godz. ' + pack[3], ['8: ' + (pack[0] + pack[1]), '8: ' + pack[1], '10:00 rano'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' minut; do godziny 8:00 dodajemy ' + pack[2] + ' minut = ' + pack[3] + '。',
        { mode: 'mc', trap: 'Przeliczanie NWW na czas na zegarze' });
    },
    function () { // T15 [陷阱] 用長方形瓷磚拼最小正方形（L.C.M. 求邊長 vs 所需塊數！）
      var pack = H.pick([[6, 8, 24], [6, 9, 18], [4, 6, 12], [8, 12, 24]]);
      var side = pack[2], blocks = (side / pack[0]) * (side / pack[1]);
      return H.mkQ(2, 'Z prostokątnych naklejek o długości ' + pack[1] + ' cm i szerokość ' + pack[0] + ' cm układamy bez nakładania najmniejszy możliwy kwadrat. Ile co najmniej takich naklejek potrzeba?',
        blocks + ' naklejek', [side + ' naklejek', ((side / pack[0]) + (side / pack[1])) + ' naklejek', (blocks * 2) + ' naklejek'],
        'Najmniejszy bok kwadratu = NWW(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; wzdłuż długości potrzeba ' + (side / pack[1]) + ' szt., wzdłuż szerokości potrzeba ' + (side / pack[0]) + ' szt., łącznie potrzeba ' + (side / pack[1]) + ' × ' + (side / pack[0]) + ' = ' + blocks + ' szt. (nie podawaj samego boku ' + side + '!)。',
        { mode: 'fill', trap: 'Układanie kwadratu z NWW: pominięcie mnożenia liczby naklejek wzdłuż i wszerz' });
    },
    function () { // T16 [陷阱] 同時分兩種禮物（問最多分給幾位小朋友，以及每人分得幾件）
      var pack = H.pick([[24, 32, 8], [18, 24, 6], [30, 42, 6], [28, 35, 7]]);
      var kids = pack[2], each = (pack[0] / kids) + (pack[1] / kids);
      return H.mkQ(2, 'Nauczyciel rozdał po równo ' + pack[0] + ' cukierków i ' + pack[1] + ' ciastek jak największej liczbie dzieci, tak aby nic nie zostało. Ile łącznie cukierków i ciastek otrzymało każde dziecko?',
        each + ' szt.', [kids + ' szt.', (pack[0] / kids) + ' szt.', (pack[1] / kids) + ' szt.'],
        'Największa liczba dzieci = NWD(' + pack[0] + ', ' + pack[1] + ') = ' + kids + ' os.; każde dziecko otrzymuje ' + (pack[0] / kids) + ' cukierków + ' + (pack[1] / kids) + ' ciastek = ' + each + ' szt.',
        { mode: 'fill', trap: 'Pytanie o łączną liczbę sztuk na osobę, a nie o liczbę osób' });
    },
    function () { // T17 [陷阱] 餘數相同（除以 A 和 B 均餘 1，求最小數）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [5, 6, 30], [6, 9, 18]]);
      var ans = pack[2] + 1;
      return H.mkQ(2, 'Woreczek ma ponad 10 kulek. Niezależnie od tego, czy rozdzielimy je po równo między ' + pack[0] + ' dzieci, czy między ' + pack[1] + ' dzieci, zawsze „zostaje 1 kulka”. Ile co najmniej kulek jest w tym woreczku?',
        ans + ' kropek', [pack[2] + ' kropek', (pack[2] - 1) + ' kropek', (pack[0] * pack[1] + 1) + ' kropek'],
        'Najpierw oblicz NWW(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ', a następnie dodaj pozostałą 1 kulkę, co daje ' + ans + ' kropek.',
        { mode: 'fill', trap: 'Zadanie z resztą z dzielenia wymaga NWW + reszta' });
    },
    function () { // T18 [陷阱] 兩數都是大於 1 的數，已知其中一數和 H.C.F.／L.C.M. 反推另一數
      var pack = H.pick([[12, 18, 6, 36], [8, 12, 4, 24], [10, 15, 5, 30], [16, 24, 8, 48]]);
      return H.mkQ(2, 'Liczba A wynosi ' + pack[0] + ', a największy wspólny dzielnik (NWD) liczb A i B wynosi ' + pack[2] + ', zaś najmniejsza wspólna wielokrotność (NWW) wynosi ' + pack[3] + '. Ile wynosi liczba B?',
        String(pack[1]), [String(pack[3] - pack[0]), String(pack[2] * 2), String(pack[3] / 2)],
        'Korzystamy z własności „A × B = NWD × NWW”: B = ' + pack[2] + ' × ' + pack[3] + ' ÷ ' + pack[0] + ' = ' + pack[1] + '。',
        { mode: 'fill', trap: 'Wyznaczanie niewiadomej (iloczyn dwóch liczb = NWD × NWW)' });
    },
    function () { // T19 [高階] 日曆值日遇合（每隔 N 天 ＝ 週期 N＋1？小心港式「每 N 天一次」語意）
      var pack = H.pick([[4, 6, 12], [6, 8, 24], [3, 5, 15], [4, 5, 20]]);
      var startDay = H.ri(1, 5), nextDay = startDay + pack[2];
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) Janek chodzi do biblioteki co ' + pack[0] + ' dni, a Zosia chodzi do biblioteki co ' + pack[1] + ' dni. Poszli razem do biblioteki w maju, dnia ' + startDay + ' . Którego dnia maja znów spotkają się w bibliotece?',
        'w maju, dnia ' + nextDay + ' . dzień', ['w maju, dnia ' + pack[2] + ' . dzień', 'w maju, dnia ' + (startDay + pack[0] + pack[1]) + ' . dzień', 'w maju, dnia ' + (nextDay - 1) + ' . dzień'],
        'L.C.M.(' + pack[0] + ', ' + pack[1] + ') = ' + pack[2] + ' dni; od maja, dnia ' + startDay + ' , dodajemy ' + pack[2] + ' dni = w maju, dnia ' + nextDay + ' (nie podawaj samego ' + pack[2] + ' , zapominając dodać datę początkową ' + startDay + '!)。',
        { mode: 'word', trap: 'Obliczanie daty: zapomnienie o dodaniu daty początkowej' });
    },
    function () { // T20 [高階] 長方形剪成最大相同正方形（無剩餘，求剪出個數）
      var pack = H.pick([[36, 24, 12], [45, 30, 15], [40, 24, 8], [48, 36, 12]]);
      var side = pack[2], cnt = (pack[0] / side) * (pack[1] / side);
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) Prostokątną kartkę o długości ' + pack[0] + ' cm i szerokość ' + pack[1] + ' cm pocięto na jednakowe kwadraty o największym możliwym polu, bez resztek papieru. Ile kwadratów można wyciąć?',
        cnt + ' naklejek', [side + ' naklejek', ((pack[0] / side) + (pack[1] / side)) + ' naklejek', (cnt * 2) + ' naklejek'],
        'Największy bok kwadratu = NWD(' + pack[0] + ', ' + pack[1] + ') = ' + side + ' cm; wzdłuż długości można wyciąć ' + (pack[0] / side) + ' szt., wzdłuż szerokości ' + (pack[1] / side) + ' szt., łącznie ' + (pack[0] / side) + ' × ' + (pack[1] / side) + ' = ' + cnt + ' szt.',
        { mode: 'word', trap: 'Wycinanie największych kwadratów z prostokąta (NWD, a potem liczba sztuk)' });
    }
  ];

  // =========================================================================
  // 05. MATH-P4-05-DISTRIB：四則混合計算（二）與乘法分配性質（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-05-DISTRIB'] = [
    function () { // T01 先乘後加
      var a = H.ri(18, 45), b = H.ri(6, 12), c = H.ri(4, 9), ans = a + b * c;
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' × ' + c + ' =',
        String(ans), [String((a + b) * c), String(ans + 10), String(ans - b)],
        'Kolejność działań (najpierw mnożenie i dzielenie, potem dodawanie i odejmowanie): ' + a + ' + ' + (b * c) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 先除後減
      var d = H.ri(4, 9), q = H.ri(6, 14), b = d * q, a = H.ri(q + 15, q + 45), ans = a - q;
      return H.mkQ(1, 'Oblicz: ' + a + ' − ' + b + ' ÷ ' + d + ' =',
        String(ans), [String(Math.round((a - b) / d) || ans + 5), String(a + q), String(ans + 2)],
        'Najpierw wykonaj dzielenie ' + b + ' ÷ ' + d + ' = ' + q + ', a następnie ' + a + ' − ' + q + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 括號優先（先加後乘）
      var a = H.ri(12, 26), b = H.ri(8, 19), c = H.ri(4, 8), ans = (a + b) * c;
      return H.mkQ(1, 'Oblicz: (' + a + ' + ' + b + ') × ' + c + ' =',
        String(ans), [String(a + b * c), String(a * c + b), String(ans + c)],
        'Najpierw obliczamy w nawiasie: ' + a + ' + ' + b + ' = ' + (a + b) + ', a następnie razy ' + c + ' daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 括號優先（先減後除）
      var d = H.ri(4, 9), q = H.ri(7, 16), b = H.ri(14, 32), a = d * q + b;
      return H.mkQ(1, 'Oblicz: (' + a + ' − ' + b + ') ÷ ' + d + ' =',
        String(q), [String(q + 2), String(Math.max(1, q - 2)), String(d * q)],
        'Najpierw obliczamy w nawiasie: ' + a + ' − ' + b + ' = ' + (a - b) + ', a następnie podziel przez ' + d + ' daje ' + q + '。', { mode: 'fill' });
    },
    function () { // T05 雙乘相加（兩組乘法同時算）
      var a = H.ri(6, 12), b = H.ri(5, 9), c = H.ri(4, 11), d = H.ri(3, 8);
      var ans = a * b + c * d;
      return H.mkQ(1, 'Oblicz: ' + a + ' × ' + b + ' + ' + c + ' × ' + d + ' =',
        String(ans), [String((a * b + c) * d), String(ans + 10), String(Math.abs(a * b - c * d))],
        'Najpierw wykonaj oba mnożenia: ' + (a * b) + ' + ' + (c * d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 乘法分配律正向展開 (a + b) × c
      var a = H.pick([20, 30, 40, 50]), b = H.ri(2, 6), c = H.ri(4, 8);
      return H.mkQ(1, 'Zgodnie z rozdzielnością mnożenia, (' + a + ' + ' + b + ') × ' + c + ' jest równe któremu z poniższych wyrażeń?',
        a + ' × ' + c + ' + ' + b + ' × ' + c,
        [a + ' × ' + c + ' + ' + b, a + ' + ' + b + ' × ' + c, a + ' × ' + b + ' + ' + c],
        'Rozdzielność mnożenia: każdy składnik w nawiasie należy pomnożyć osobno przez ' + c + ', czyli ' + a + ' × ' + c + ' + ' + b + ' × ' + c + '。', { mode: 'mc' });
    },
    function () { // T07 乘法分配律逆向抽出公因數（加法湊 100）
      var c = H.ri(13, 39), a = H.ri(23, 67), b = 100 - a, ans = c * 100;
      return H.mkQ(1, 'Sprytne liczenie z użyciem rozdzielności mnożenia: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + c), String(c * (a - b) > 0 ? c * (a - b) : ans - 100)],
        'Wyłącz wspólny czynnik ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 乘法分配律逆向抽出公因數（減法湊 100）
      var c = H.ri(14, 48), b = H.ri(17, 45), a = 100 + b, ans = c * 100;
      return H.mkQ(1, 'Sprytne liczenie z użyciem rozdzielności mnożenia: ' + c + ' × ' + a + ' − ' + c + ' × ' + b + ' =',
        String(ans), [String(c * 10), String(ans + 100), String(c * (a + b))],
        'Wyłącz wspólny czynnik ' + c + '：' + c + ' × (' + a + ' − ' + b + ') = ' + c + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 拆數巧算（× 101 或 × 102）
      var k = H.pick([101, 102]), a = H.ri(23, 68), ans = a * k;
      return H.mkQ(1, 'Oblicz sprytnie, korzystając z rozdzielności mnożenia: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 + 1), String(a * 100 + (k - 100)), String(ans + 10)],
        'Rozłóż ' + k + ' rozpisz jako (100 + ' + (k - 100) + ')：' + a + ' × 100 + ' + a + ' × ' + (k - 100) + ' = ' + (a * 100) + ' + ' + (a * (k - 100)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 拆數巧算（× 99 或 × 98）
      var k = H.pick([99, 98]), a = H.ri(21, 56), ans = a * k;
      return H.mkQ(1, 'Oblicz sprytnie, korzystając z rozdzielności mnożenia: ' + a + ' × ' + k + ' =',
        String(ans), [String(a * 100 - 1), String(a * 100 + a * (100 - k)), String(ans - 10)],
        'Rozłóż ' + k + ' zapisz jako (100 - ' + (100 - k) + ')：' + a + ' × 100 − ' + a + ' × ' + (100 - k) + ' = ' + (a * 100) + ' − ' + (a * (100 - k)) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.ri(34, 68), c = 100 - b, a = H.ri(235, 485), ans = a - 100;
      return H.mkQ(1, 'Sprytne liczenie: ' + a + ' − ' + b + ' − ' + c + ' =',
        String(ans), [String(a - b + c), String(ans + 10), String(ans - 10)],
        'Kolejne odejmowanie dwóch liczb jest równe odjęciu ich sumy: ' + a + ' − (' + b + ' + ' + c + ') = ' + a + ' − 100 = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 兩步購物綜合列式
      var name = H.pick(H.NAMES), p1 = H.ri(14, 28), p2 = H.ri(8, 16), qty = H.ri(3, 6);
      var tot = (p1 + p2) * qty;
      return H.mkQ(1, name + ' Kupiono ' + qty + ' zestawów przyborów; w każdym jest zeszyt za ' + p1 + ' zł i długopis za ' + p2 + ' zł. Ile trzeba zapłacić łącznie? (Zapisz wyrażenie z nawiasami)',
        tot + ' zł', [(p1 + p2 * qty) + ' zł', (p1 * qty + p2) + ' zł', (tot + p2) + ' zł'],
        'Zapis działania: (' + p1 + ' + ' + p2 + ') × ' + qty + ' = ' + (p1 + p2) + ' × ' + qty + ' = ' + tot + ' zł.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 隱藏「× 1」的分配律（a × 99 ＋ a）
      var a = H.ri(24, 69), ans = a * 100;
      return H.mkQ(2, 'Sprytne liczenie: ' + a + ' × 99 + ' + a + ' = (pamiętaj, że ' + a + ' równa się ' + a + ' × 1!)',
        String(ans), [String(a * 99), String(a * 99 + 1), String(a * 101)],
        a + ' × 99 + ' + a + ' × 1 = ' + a + ' × (99 + 1) = ' + a + ' × 100 = ' + ans + '。',
        { mode: 'fill', trap: 'Ukryty czynnik ×1 w rozdzielności mnożenia' });
    },
    function () { // T14 [陷阱] 同級乘除切勿亂加括號湊整！（如 72 ÷ 8 × 9 ≠ 72 ÷ 72）
      var a = H.pick([48, 56, 64, 72]), b = 8, c = H.ri(3, 6);
      var ans = (a / b) * c;
      return H.mkQ(2, 'Oblicz: ' + a + ' ÷ ' + b + ' × ' + c + ' = (pamiętaj, że mnożenie i dzielenie wykonujemy od lewej do prawej!)',
        String(ans), [String(Math.max(1, Math.round(a / (b * c)))), String(a * c / b + 2), String(a / b + c)],
        'Mnożenie i dzielenie są równorzędne — liczymy od lewej do prawej: ' + a + ' ÷ ' + b + ' = ' + (a / b) + ', a następnie razy ' + c + ' daje ' + ans + ' (nie wolno mnożyć przed dzieleniem!).',
        { mode: 'fill', trap: 'Błędne wykonanie mnożenia po prawej stronie przy równorzędnym mnożeniu i dzieleniu' });
    },
    function () { // T15 [陷阱] 加減同級湊整陷阱（a － b ＋ c ≠ a － (b ＋ c)）
      var a = H.ri(140, 190), b = H.ri(35, 55), c = H.ri(25, 45);
      var ans = a - b + c;
      return H.mkQ(2, 'Oblicz: ' + a + ' − ' + b + ' + ' + c + ' =',
        String(ans), [String(a - (b + c)), String(a + b + c), String(ans + 10)],
        'Dodawanie i odejmowanie są równorzędne — liczymy od lewej do prawej: ' + a + ' − ' + b + ' = ' + (a - b) + ', a po dodaniu ' + c + ' daje ' + ans + ' (nie przenoś błędnie + ' + c + ' do nawiasu za znakiem minus, zmieniając je na odejmowanie!).',
        { mode: 'fill', trap: 'Błędne traktowanie a - b + c jako a - (b + c)' });
    },
    function () { // T16 [陷阱] 除法沒有「除數分配律」！
      return H.mkQ(2, 'W którym z poniższych równań lewa i prawa strona NIE są równe? (Uwaga: dzielnika nie wolno rozdzielać!)',
        '120 ÷ (4 + 6) = 120 ÷ 4 + 120 ÷ 6',
        ['(40 + 60) ÷ 5 = 40 ÷ 5 + 60 ÷ 5', '25 × (4 + 8) = 25 × 4 + 25 × 8', '180 ÷ 6 ÷ 3 = 180 ÷ (6 × 3)'],
        '120 ÷ (4 + 6) = 120 ÷ 10 = 12, ale 120 ÷ 4 + 120 ÷ 6 = 30 + 20 = 50 — te wyniki w ogóle nie są równe!',
        { mode: 'mc', trap: 'Błędne zastosowanie rozdzielności do dzielnika' });
    },
    function () { // T17 [陷阱] 連除性質巧算（a ÷ b ÷ c ＝ a ÷ (b × c)）
      var k = H.ri(4, 15), a = k * 20;
      return H.mkQ(2, 'Oblicz sprytnie, korzystając z własności kolejnego dzielenia: ' + a + ' ÷ 4 ÷ 5 =',
        String(k), [String(k * 5), String(k * 4), String(k * 20)],
        'Kolejne dzielenie przez dwie liczby jest równe dzieleniu przez ich iloczyn: ' + a + ' ÷ (4 × 5) = ' + a + ' ÷ 20 = ' + k + '。',
        { mode: 'fill', trap: 'Błąd przy kolejnym dzieleniu: odejmowanie dzielników lub dzielenie od końca' });
    },
    function () { // T18 [陷阱] 括號決定結果（問哪道列式才正確）
      var tot = H.ri(80, 120), spent = H.ri(24, 44), days = 4;
      return H.mkQ(2, 'Kacper miał na początku ' + tot + ' zł, a na książki wydał ' + spent + ' zł. Pozostałe pieniądze podzielił po równo na ' + days + ' dni jako kieszonkowe. Które działanie poprawnie oblicza dzienne kieszonkowe?',
        '(' + tot + ' − ' + spent + ') ÷ ' + days,
        [tot + ' − ' + spent + ' ÷ ' + days, tot + ' ÷ ' + days + ' − ' + spent, '(' + tot + ' + ' + spent + ') ÷ ' + days],
        'Najpierw trzeba obliczyć resztę pieniędzy (ująć odejmowanie w nawias), a potem podzielić przez ' + days + '：(' + tot + ' − ' + spent + ') ÷ ' + days + '。',
        { mode: 'mc', trap: 'Brak nawiasów w wyrażeniu złożonym (błędny zapis to 0 pkt za zadanie)' });
    },
    function () { // T19 [高階] 必須用括號列式的兩步找回／均分應用題
      var name = H.pick(H.NAMES), paid = 200, p = H.ri(18, 28), q = H.ri(4, 6);
      var rem = paid - p * q;
      var friends = 2;
      if (rem % 2 !== 0) { p += 1; rem = paid - p * q; }
      var each = rem / friends;
      return H.mkQ(3, '(Zadanie tekstowe — zapisz działanie z użyciem nawiasu) ' + name + ' Mając 200 zł, kupiono za ' + q + ' pudełek ciastek po ' + p + ' zł kredki, a resztę pieniędzy podzielono po równo między 2 młodsze siostry. Ile złotych otrzymała każda siostra?',
        each + ' zł', [rem + ' zł', (paid - p * q / 2) + ' zł', (each + 5) + ' zł'],
        'Działanie: (200 - ' + p + ' × ' + q + ') ÷ 2 = (200 − ' + (p * q) + ') ÷ 2 = ' + rem + ' ÷ 2 = ' + each + ' zł.',
        { mode: 'word', trap: 'Trzeba użyć nawiasów (inaczej najpierw wykonasz dzielenie przed odejmowaniem)' });
    },
    function () { // T20 [高階] 乘法分配律變式（雙倍轉換：36×28 ＋ 72×36）
      var c = H.ri(12, 29), a = H.ri(24, 46), halfB = (100 - a) / 2;
      if ((100 - a) % 2 !== 0) { a += 1; halfB = (100 - a) / 2; }
      var ans = c * 100;
      return H.mkQ(3, '(Trudniejsze zadanie) Oblicz sprytnie bez pisemnego liczenia, używając rozdzielności mnożenia: ' + c + ' × ' + a + ' + ' + (2 * c) + ' × ' + halfB + ' =',
        String(ans), [String(c * (a + halfB)), String(ans + c), String(ans * 2)],
        'Rozłóż ' + (2 * c) + ' × ' + halfB + ' zapisz jako ' + c + ' × (2 × ' + halfB + ') = ' + c + ' × ' + (2 * halfB) + '; następnie wyłącz przed nawias ' + c + '：' + c + ' × (' + a + ' + ' + (2 * halfB) + ') = ' + c + ' × 100 = ' + ans + '!',
        { mode: 'word', trap: 'Przekształcenie wielokrotności i zastosowanie rozdzielności mnożenia' });
    }
  ];

  // =========================================================================
  // 06. MATH-P4-06-IMPROPER：真分數、假分數與帶分數互化（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-06-IMPROPER'] = [
    function () { // T01 分類真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      return H.mkQ(1, 'Który z poniższych ułamków jest ułamkiem właściwym?',
        n + '/' + d, [d + '/' + d, (d + 2) + '/' + d, '1 1/' + d],
        'Licznik ułamka właściwego musi być mniejszy od mianownika (wartość < 1); tylko ' + n + '/' + d + ' .', { mode: 'mc' });
    },
    function () { // T02 分類假分數（含分子等於分母！）
      var d = H.ri(4, 9), n = d + H.ri(1, 5);
      return H.mkQ(1, 'Który z poniższych ułamków jest ułamkiem niewłaściwym?',
        n + '/' + d, [(d - 1) + '/' + d, '2 1/' + d, '1/' + d],
        'Licznik ułamka niewłaściwego jest większy lub równy mianownikowi (wartość ≥ 1), więc ' + n + '/' + d + ' jest ułamkiem niewłaściwym.', { mode: 'mc' });
    },
    function () { // T03 帶分數化假分數
      var w = H.ri(2, 6), d = H.ri(3, 9), r = H.ri(1, d - 1);
      var num = w * d + r;
      return H.mkQ(1, 'Zamień liczbę mieszaną „ ' + w + ' i ' + r + '/' + d + '” na ułamek niewłaściwy:',
        num + '/' + d, [(w * r + d) + '/' + d, (w + r) + '/' + d, (num + 1) + '/' + d],
        'Licznik = całość × mianownik + licznik = ' + w + ' × ' + d + ' + ' + r + ' = ' + num + ', mianownik bez zmian, otrzymujemy ' + num + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T04 假分數化帶分數
      var d = H.ri(4, 9), w = H.ri(2, 6), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var num = w * d + r;
      return H.mkQ(1, 'Zamień ułamek niewłaściwy „ ' + num + '/' + d + '” na liczbę mieszaną:',
        w + ' i ' + r + '/' + d, [(w - 1) + ' i ' + (r + d) + '/' + d, r + ' i ' + w + '/' + d, (w + 1) + ' i ' + r + '/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + r + ', iloraz to całości, a reszta to licznik, otrzymujemy ' + w + ' i ' + r + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T05 假分數化整數（剛好整除）
      var d = H.ri(3, 9), w = H.ri(3, 8), num = d * w;
      return H.mkQ(1, 'Zamień ułamek niewłaściwy „ ' + num + '/' + d + '” na liczbę całkowitą:',
        String(w), [w + '/' + d, String(w + 1), String(w - 1)],
        num + ' ÷ ' + d + ' = ' + w + ' (bez reszty), co daje dokładnie liczbę całkowitą ' + w + '。', { mode: 'fill' });
    },
    function () { // T06 整數化指定分母的假分數
      var w = H.ri(3, 7), d = H.ri(4, 9);
      return H.mkQ(1, 'Zapisz liczbę całkowitą „ ' + w + '” jako ułamek niewłaściwy o mianowniku ' + d + ' :',
        (w * d) + '/' + d, [w + '/' + d, (w + d) + '/' + d, (w * d + 1) + '/' + d],
        '1 = ' + d + '/' + d + ', więc ' + w + ' = ' + (w * d) + '/' + d + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數包含多少個單位分數（1/d）
      var w = H.ri(2, 5), d = H.ri(4, 8), r = H.ri(1, d - 1);
      var cnt = w * d + r;
      return H.mkQ(1, '"' + w + ' i ' + r + '/' + d + '” — ile to łącznie ułamków 1/' + d + '?',
        cnt + ' szt.', [(w + r) + ' szt.', (w * d) + ' szt.', r + ' szt.'],
        'Najpierw zamień na ułamek niewłaściwy ' + cnt + '/' + d + ', czyli jest ich łącznie ' + cnt + ' części po 1/' + d + '。', { mode: 'fill' });
    },
    function () { // T08 帶分數拆分成「整數 ＋ 真分數」
      var w = H.ri(3, 8), d = H.ri(5, 9), r = H.ri(1, d - 1);
      return H.mkQ(1, '"' + w + ' i ' + r + '/' + d + '” jest równa któremu z poniższych wyrażeń?',
        w + ' + ' + r + '/' + d, [w + ' × ' + r + '/' + d, w + ' − ' + r + '/' + d, w + ' ÷ ' + r + '/' + d],
        'Liczba mieszana oznacza całość «plus» część ułamkową, czyli ' + w + ' + ' + r + '/' + d + ' (a nie mnożenie!).', { mode: 'mc' });
    },
    function () { // T09 數線上假分數的位置（兩整數之間）
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 1), num = w * d + r;
      return H.mkQ(1, 'Ułamek niewłaściwy „ ' + num + '/' + d + '” leży pomiędzy którymi dwiema kolejnymi liczbami całkowitymi?',
        w + ' i ' + (w + 1), [(w - 1) + ' i ' + w, (w + 1) + ' i ' + (w + 2), '0 i 1'],
        num + '/' + d + ' = ' + w + ' i ' + r + '/' + d + ', jest większy od ' + w + ' i mniejszy od ' + (w + 1) + '。', { mode: 'mc' });
    },
    function () { // T10 比較帶分數與假分數大小
      var d = H.ri(4, 7), w = H.ri(2, 5), r = H.ri(1, d - 2);
      var leftNum = w * d + r, rightNum = leftNum + 1;
      return H.mkQ(1, 'Porównaj: „ ' + w + ' i ' + r + '/' + d + '” i „ ' + rightNum + '/' + d + '”, która z nich jest większa?',
        rightNum + '/' + d + ' jest większe', [w + ' i ' + r + '/' + d + ' jest większe', 'Oba są równe', 'Nie można porównać'],
        w + ' i ' + r + '/' + d + ' = ' + leftNum + '/' + d + ' ＜ ' + rightNum + '/' + d + '。', { mode: 'mc' });
    },
    function () { // T11 假分數化帶分數並約至最簡
      var w = H.ri(2, 5), half = H.ri(2, 5), d = half * 2, num = w * d + half;
      return H.mkQ(1, 'Zamień ułamek niewłaściwy „ ' + num + '/' + d + '” na liczbę mieszaną i skróć do postaci nieskracalnej:',
        w + ' 1/2', [w + ' i ' + half + '/' + d, (w + 1) + ' 1/2', w + ' 1/' + d],
        num + ' ÷ ' + d + ' = ' + w + ' … ' + half + ' → ' + w + ' i ' + half + '/' + d + ', po skróceniu otrzymujemy ' + w + ' 1/2.', { mode: 'fill' });
    },
    function () { // T12 除法寫成分數形式（a ÷ b ＝ a/b）
      var d = H.ri(4, 7), w = H.ri(2, 4), r = 1, a = w * d + r;
      return H.mkQ(1, 'Rozłóż ' + a + ' pizz podzielono po równo między ' + d + ' uczniów. Ile pizzy dostanie każdy uczeń? (Podaj odpowiedź jako liczbę mieszaną)',
        w + ' i ' + r + '/' + d + ' ciastek', [d + '/' + a + ' ciastek', (w + 1) + ' ciastek', w + ' i ' + d + '/' + r + ' ciastek'],
        a + ' ÷ ' + d + ' = ' + a + '/' + d + ' = ' + w + ' i ' + r + '/' + d + ' ciastek.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 分子等於分母（如 7/7）是真分數還是假分數？
      var d = H.ri(5, 12);
      return H.mkQ(2, 'Jak poprawnie przeczytać ułamek „ ' + d + '/' + d + '” to jaki rodzaj ułamka?',
        'Ułamek niewłaściwy', ['Ułamek właściwy', 'Liczba mieszana', 'Ani ułamek właściwy, ani niewłaściwy'],
        'Ułamek niewłaściwy ma licznik większy lub 【równy】 mianownikowi (wartość ≥ 1), więc ' + d + '/' + d + ' (= 1) jest ułamkiem niewłaściwym!',
        { mode: 'mc', trap: 'Uznanie ułamka o liczniku równym mianownikowi za właściwy' });
    },
    function () { // T14 [陷阱] 未知數使分數成真／假分數（最大真分數與最小假分數）
      var d = H.ri(6, 13);
      return H.mkQ(2, 'Jeśli „a/' + d + '” to największy ułamek właściwy, a „b/' + d + '” to najmniejszy ułamek niewłaściwy (a, b są liczbami naturalnymi dodatnimi), oblicz a + b:',
        String(2 * d - 1), [String(2 * d), String(2 * d + 1), String(d)],
        'Licznik największego ułamka właściwego a = ' + (d - 1) + '; licznik najmniejszego ułamka niewłaściwego b = ' + d + ' (nie pomyl z ' + (d + 1) + '!)；a + b = ' + (2 * d - 1) + '。',
        { mode: 'fill', trap: 'Błędne przyjęcie licznika d+1 dla najmniejszego ułamka niewłaściwego' });
    },
    function () { // T15 [陷阱] 整數拆借 1 改寫（用於退位減法：5 ＝ 4 又 8/8）
      var w = H.ri(4, 9), d = H.ri(5, 11);
      return H.mkQ(2, 'Z liczby całkowitej ' + w + ' pożycz 1 i zapisz w postaci ułamka: ' + w + ' = ' + (w - 1) + ' □/' + d + ', jaką liczbę należy wpisać w okienko □?',
        String(d), [String(w), '1', String(d - 1)],
        'Pożyczone 1 = ' + d + '/' + d + ', więc ' + w + ' = ' + (w - 1) + ' i ' + d + '/' + d + '。',
        { mode: 'fill', trap: 'Pożyczenie 1 i zapisanie jako ułamek o równym liczniku i mianowniku' });
    },
    function () { // T16 [陷阱] 帶分數借 1 化假分數分子（如 3 又 2/7 ＝ 2 又 9/7）
      var w = H.ri(3, 8), d = H.ri(5, 10), r = H.ri(1, d - 2);
      var newR = d + r;
      return H.mkQ(2, 'Rozpisanie przez pożyczenie 1: „ ' + w + ' i ' + r + '/' + d + ' = ' + (w - 1) + ' □/' + d + '”, jaką liczbę należy wpisać w miejsce □?',
        String(newR), [String(r + 1), String(d - r), String(10 + r)],
        'Pożyczamy 1 z całości i zamieniamy na ' + d + '/' + d + ', dodajemy do początkowego ' + r + '/' + d + ' daje ' + newR + '/' + d + ' (nie dodajemy 10!).',
        { mode: 'fill', trap: 'Błędne dodawanie 10 przy pożyczaniu 1 w liczbie mieszanej' });
    },
    function () { // T17 [陷阱] 排序：混合真分數、假分數、帶分數與整數（全對才給分）
      var d = 5;
      // 9/5 (=1 4/5), 2, 1 又 3/5 (=8/5), 11/5 (=2 1/5)
      return H.mkQ(2, 'Uporządkuj poniższe cztery liczby 【od najmniejszej do największej】: 2, 9/5, 1 3/5, 11/5 (punkty tylko za pełną poprawną kolejność):',
        '1 3/5 < 9/5 < 2 < 11/5',
        ['9/5 < 1 3/5 < 2 < 11/5', '1 3/5 < 2 < 9/5 < 11/5', '11/5 < 2 < 9/5 < 1 3/5'],
        'Zamień wszystko na ułamki niewłaściwe o tym samym mianowniku: 1 3/5 = 8/5, 9/5, 2 = 10/5, 11/5. Od najmniejszej do największej: 1 3/5 < 9/5 < 2 < 11/5.',
        { mode: 'mc', trap: 'Porównywanie i porządkowanie ułamków w różnych postaciach' });
    },
    function () { // T18 [陷阱] 帶分數分子反比大於分母之非標準寫法整理
      var w = H.ri(2, 5), d = H.ri(4, 7), extra = d + H.ri(1, d - 1);
      var trueW = w + 1, trueR = extra - d;
      while (H.gcd(trueR, d) !== 1) { extra = d + 1; trueR = 1; }
      return H.mkQ(2, 'Uporządkuj nieprawidłowy zapis „ ' + w + ' i ' + extra + '/' + d + '” do standardowej liczby mieszanej (część ułamkowa musi być nieskracalnym ułamkiem właściwym):',
        trueW + ' i ' + trueR + '/' + d,
        [w + ' i ' + trueR + '/' + d, (trueW + 1) + ' i ' + trueR + '/' + d, trueW + ' i ' + extra + '/' + d],
        extra + '/' + d + ' = 1 ' + trueR + '/' + d + ', dodając całość ' + w + ' daje ' + trueW + ' i ' + trueR + '/' + d + '。',
        { mode: 'fill', trap: 'Przeniesienie nadmiaru z części ułamkowej do całości' });
    },
    function () { // T19 [高階] 單位分數補滿至下一個整數
      var w = H.ri(2, 5), d = H.ri(5, 9), r = H.ri(1, d - 1);
      var num = w * d + r, need = d - r, nextW = w + 1;
      return H.mkQ(3, '(Zadanie na myślenie) Do ułamka niewłaściwego „ ' + num + '/' + d + '” ile co najmniej trzeba dodać części „1/' + d + '”, aby otrzymać najmniejszą możliwą liczbę całkowitą? Jaka to liczba całkowita?',
        'Dodaj ' + need + ' części, aby otrzymać liczbę całkowitą ' + nextW,
        ['Dodaj ' + r + ' części, aby otrzymać liczbę całkowitą ' + nextW, 'Dodaj ' + need + ' części, aby otrzymać liczbę całkowitą ' + w, 'Dodaj ' + (need + d) + ' części, aby otrzymać liczbę całkowitą ' + (nextW + 1)],
        num + '/' + d + ' = ' + w + ' i ' + r + '/' + d + ', do kolejnej liczby całkowitej ' + nextW + ' brakuje ' + need + '/' + d + ', czyli ' + need + ' części po 1/' + d + '。',
        { mode: 'mc', trap: 'Dopełnienie do kolejnej liczby całkowitej' });
    },
    function () { // T20 [高階] 分數的實物重量分配應用題（列式應用題）
      var kg = H.ri(11, 19), bags = H.pick([4, 6, 8]);
      while (kg % bags === 0) kg += 1;
      var ans = H.mixedFrac(kg, bags);
      return H.mkQ(3, '(Zadanie tekstowe z działaniem) Liczba jednakowych pomarańczy na wadze wynosi ' + kg + ' kg ryżu podzielono po równo na ' + bags + ' worków. Ile kilogramów waży każdy worek? (Podaj odpowiedź jako nieskracalną liczbę mieszaną)',
        ans + ' kg', [H.frac(bags, kg) + ' kg', Math.floor(kg / bags) + ' kg', (Math.floor(kg / bags) + 1) + ' kg'],
        'Działanie: ' + kg + ' ÷ ' + bags + ' = ' + kg + '/' + bags + ' = ' + ans + ' kg (pamiętaj o skróceniu ułamka!).',
        { mode: 'word', trap: 'Zamiana dzielenia na liczbę mieszaną i skrócenie do postaci nieskracalnej' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 07. MATH-P4-07-EQUIV：擴分、約分與最簡等值分數（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-07-EQUIV'] = [
    function () { // T01 看分數條寫最簡分數（附 SVG）
      var pack = H.pick([[8, 4, '1/2'], [8, 6, '3/4'], [10, 4, '2/5'], [12, 4, '1/3'], [12, 9, '3/4'], [10, 6, '3/5']]);
      return H.mkQ(1, 'Prostokąt na rysunku podzielono na równe części. Jaki ułamek całej figury jest zamalowany? (Skróć ułamek do postaci nieskracalnej)',
        pack[2], [pack[1] + '/' + pack[0], H.frac(pack[0] - pack[1], pack[0]), '1/' + pack[1]],
        'Cała figura ma ' + pack[0] + ' równych części, zamalowano ' + pack[1] + ' części, czyli ' + pack[1] + '/' + pack[0] + ', po skróceniu do postaci nieskracalnej to ' + pack[2] + '。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]) });
    },
    function () { // T02 基本擴分填分子
      var d = H.pick([3, 4, 5, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(2, 6);
      return H.mkQ(1, 'Rozszerzanie ułamka — uzupełnij lukę: ' + n + '/' + d + ' = □/' + (d * k) + ', jaką liczbę należy wpisać w okienko □?',
        String(n * k), [String(n + k), String(n * (k - 1) || 1), String(d * k - n)],
        'Mianownik z ' + d + ' pomnożono przez ' + k + ' i otrzymano ' + (d * k) + ', więc licznik też mnożymy przez ' + k + '：' + n + ' × ' + k + ' = ' + (n * k) + '。', { mode: 'fill' });
    },
    function () { // T03 基本擴分填分母
      var d = H.pick([4, 5, 6, 7]), n = H.ri(1, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var k = H.ri(3, 7);
      return H.mkQ(1, 'Rozszerzanie ułamka — uzupełnij lukę: ' + n + '/' + d + ' = ' + (n * k) + '/□. Jaką liczbę należy wpisać w miejsce □?',
        String(d * k), [String(d + k), String(d * (k - 1)), String(n * k + d)],
        'Licznik pomnożono przez ' + k + ', więc mianownik też mnożymy przez ' + k + '：' + d + ' × ' + k + ' = ' + (d * k) + '。', { mode: 'fill' });
    },
    function () { // T04 基本約分至最簡
      var base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [5, 6], [3, 7]]);
      var k = H.ri(3, 8);
      var nn = base[0] * k, dd = base[1] * k;
      return H.mkQ(1, 'Skróć ułamek „ ' + nn + '/' + dd + '” do postaci nieskracalnej:',
        base[0] + '/' + base[1], [H.frac(base[0], base[1] + 1), (base[0] * 2) + '/' + (base[1] * 2), base[1] + '/' + base[0]],
        'Podziel licznik i mianownik przez NWD: ' + k + '：' + nn + '/' + dd + ' = ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T05 判斷哪一個是最簡分數
      var base = H.pick(['5/8', '7/9', '4/7', '5/12', '7/10']);
      return H.mkQ(1, 'Który z poniższych ułamków jest już ułamkiem nieskracalnym?',
        base, ['6/9', '8/12', '10/15'],
        base + ' ma licznik i mianownik o jedynym wspólnym dzielniku 1, więc nie da się go już skrócić; pozostałe trzy można jeszcze skrócić.', { mode: 'mc' });
    },
    function () { // T06 辨別等值分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6);
      var eq = (base[0] * k) + '/' + (base[1] * k);
      return H.mkQ(1, 'Który z poniższych ułamków jest równy ułamkowi „ ' + base[0] + '/' + base[1] + '”?',
        eq, [(base[0] + k) + '/' + (base[1] + k), (base[0] * k) + '/' + (base[1] * (k + 1)), (base[0] * 2) + '/' + (base[1] * 3)],
        'Pomnóż licznik i mianownik przez ' + k + ' daje ' + eq + ' (nie dodawaj tej samej liczby do licznika i mianownika!).', { mode: 'mc' });
    },
    function () { // T07 連續等式擴分
      var n = 2, d = 5;
      var k1 = H.pick([2, 3]), k2 = H.pick([4, 6]);
      return H.mkQ(1, 'Uzupełnij równe ułamki: ' + n + '/' + d + ' = ' + (n * k1) + '/' + (d * k1) + ' = □/' + (d * k2) + '. Jaką liczbę należy wpisać w □?',
        String(n * k2), [String(n * k1 + k2), String(d * k2 - n), String(n * k2 + 1)],
        'ma dokładnie tyle prostych boków: ' + n + '/' + d + ' rozszerzamy przez ' + k2 + ' razy: ' + n + ' × ' + k2 + ' = ' + (n * k2) + '。', { mode: 'fill' });
    },
    function () { // T08 用通分（擴分）比較兩個異分母分數
      var pack = H.pick([
        ['2/3', '3/4', '3/4 jest większe', '2/3 = 8/12，3/4 = 9/12'],
        ['3/5', '7/10', '7/10 jest większe', '3/5 = 6/10 ＜ 7/10'],
        ['5/6', '7/8', '7/8 jest większe', '5/6 = 20/24，7/8 = 21/24'],
        ['4/5', '7/10', '4/5 jest większe', '4/5 = 8/10 ＞ 7/10']
      ]);
      return H.mkQ(1, 'Porównaj za pomocą rozszerzania ułamków: „ ' + pack[0] + '” i „ ' + pack[1] + '”, która z nich jest większa?',
        pack[2], [pack[2] === pack[0] + ' jest większe' ? pack[1] + ' jest większe' : pack[0] + ' jest większe', 'Oba są równe', 'Nie można porównać'],
        'Porównanie po sprowadzeniu do wspólnego mianownika: ' + pack[3] + ', więc ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 帶分數部分約簡
      var w = H.ri(2, 6), base = H.pick([[1, 2], [2, 3], [3, 4], [2, 5]]), k = H.ri(2, 5);
      return H.mkQ(1, 'Zamień liczbę mieszaną „ ' + w + ' i ' + (base[0] * k) + '/' + (base[1] * k) + '” do postaci nieskracalnej:',
        w + ' i ' + base[0] + '/' + base[1],
        [(w / k > 1 ? Math.floor(w / k) : 1) + ' i ' + base[0] + '/' + base[1], w + ' i ' + (base[0] * 2) + '/' + (base[1] * 2), (w + 1) + ' i ' + base[0] + '/' + base[1]],
        'Przy skracaniu dzielimy tylko licznik i mianownik części ułamkowej przez ' + k + ', część całkowita ' + w + ' pozostaje bez zmian, otrzymujemy ' + w + ' i ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T10 大數約簡（雙重公因數）
      var base = H.pick([[3, 4], [2, 3], [3, 5], [5, 6]]), k = H.pick([6, 8, 9, 12]);
      return H.mkQ(1, 'Zapisz słownie liczbę „ ' + (base[0] * k) + '/' + (base[1] * k) + '” – skróć do ułamka nieskracalnego:',
        base[0] + '/' + base[1], [(base[0] * 2) + '/' + (base[1] * 2), (base[0] * 3) + '/' + (base[1] * 3), base[1] + '/' + base[0]],
        'NWD licznika i mianownika wynosi ' + k + ', dzielimy oba przez ' + k + ' daje ' + base[0] + '/' + base[1] + '。', { mode: 'fill' });
    },
    function () { // T11 幾分之幾生活題（約至最簡）
      var tot = H.pick([24, 30, 36, 40]), part = H.pick([12, 15, 18, 20]);
      if (part >= tot) part = tot / 2;
      var ans = H.frac(part, tot);
      return H.mkQ(1, 'W klasie 4A jest łącznie ' + tot + ' uczniów, z czego ' + part + ' nosi okulary. Jaką część klasy stanowią uczniowie noszący okulary? (Skróć ułamek do postaci nieskracalnej)',
        ans, [part + '/' + tot, H.frac(tot - part, tot), '1/2' === ans ? '1/3' : '1/2'],
        part + '/' + tot + ' po skróceniu do ułamka nieskracalnego daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T12 等值分數概念（分子分母同加一數值會變）
      return H.mkQ(1, 'Jeśli do licznika i mianownika ułamka właściwego „2/3” dodamy jednocześnie 2, otrzymamy „4/5”. Jak zmieni się wartość ułamka?',
        'Zwiększy się', ['Nie zmieni się', 'Zmniejszy się', 'Będzie 2 razy większy'],
        'Rozszerzając ułamek, można tylko mnożyć, a nie dodawać! 2/3 = 10/15, 4/5 = 12/15 – dodanie tej samej liczby dodatniej zwiększyło ułamek właściwy.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 分子加上某數，分母要乘多少／加多少才保持等值？
      var n = H.pick([2, 3]), d = H.pick([5, 7]), k = H.pick([3, 4]);
      var addN = n * (k - 1), addD = d * (k - 1);
      return H.mkQ(2, 'Aby w ułamku „ ' + n + '/' + d + '” dodać do licznika ' + addN + ', ile trzeba dodać do mianownika, aby wartość ułamka się nie zmieniła?',
        String(addD), [String(addN), String(d * k), String(k)],
        'Licznik zmienił się z ' + n + ' i otrzymano ' + (n + addN) + ' (pomnożony ' + k + ' razy), więc mianownik też trzeba pomnożyć przez ' + k + ' i otrzymano ' + (d * k) + ', czyli dodać ' + (d * k) + ' − ' + d + ' = ' + addD + ' (nie wolno po prostu dodać ' + addN + '!)。',
        { mode: 'fill', trap: 'Dodawanie do licznika i obliczanie zmiany mianownika (najpierw znajdź mnożnik)' });
    },
    function () { // T14 [陷阱] 單位換算分數化最簡（如 45 分鐘佔 1 小時幾分之幾）
      var pack = H.pick([
        ['45 minut', '1 godzina', '3/4', '45/60', '9/20', '4/5'],
        ['40 minut', '1 godzina', '2/3', '4/10', '2/5', '3/5'],
        ['25 cm', '1 m', '1/4', '1/40', '25/100', '1/5'],
        ['600 mL', '1 L', '3/5', '3/50', '6/10', '2/3'],
        ['750 g', '1 kg', '3/4', '3/40', '7/10', '4/5']
      ]);
      return H.mkQ(2, '"' + pack[0] + '” to jaka część wielkości „ ' + pack[1] + '”? (Koniecznie skróć do ułamka nieskracalnego)',
        pack[2], [pack[3], pack[4], pack[5]],
        'Najpierw zamień na tę samą jednostkę, a potem skróć: ' + pack[0] + ' ÷ ' + pack[1] + ' = ' + pack[2] + '。',
        { mode: 'fill', trap: 'Zamiana jednostek i skracanie ułamka do postaci nieskracalnej' });
    },
    function () { // T15 [陷阱] 找出分數之間的中間分數（把兩邊擴分）
      var pack = H.pick([
        ['1/3', '1/2', '5/12', '1/4', '2/3', '7/12'],
        ['2/5', '3/5', '1/2', '1/3', '2/3', '3/4'],
        ['1/4', '1/3', '7/24', '1/5', '1/2', '5/12']
      ]);
      return H.mkQ(2, 'Który z poniższych ułamków leży pomiędzy „ ' + pack[0] + '” i „ ' + pack[1] + '”?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Rozszerzając oba końce do wspólnego mianownika, od razu widać, że ułamek pośrodku to ' + pack[2] + '。',
        { mode: 'mc', trap: 'Szukanie ułamka pomiędzy dwoma ułamkami wymaga rozszerzenia' });
    },
    function () { // T16 [陷阱] 多個分數由大至小排列（含 1/2 基準比較，全對才給分）
      return H.mkQ(2, 'Uporządkuj ułamki „2/3, 5/8, 7/12” od największego do najmniejszego (punktacja za pełną poprawność):',
        '2/3 ＞ 5/8 ＞ 7/12', ['5/8 ＞ 2/3 ＞ 7/12', '7/12 ＞ 5/8 ＞ 2/3', '2/3 ＞ 7/12 ＞ 5/8'],
        'Sprowadzamy do wspólnego mianownika 24: 2/3 = 16/24, 5/8 = 15/24, 7/12 = 14/24, więc 2/3 > 5/8 > 7/12.',
        { mode: 'mc', trap: 'Porządkowanie trzech ułamków o różnych mianownikach (wspólny mianownik)' });
    },
    function () { // T17 [陷阱] 沒塗色部分（反向問法！）附 SVG
      var pack = H.pick([[8, 2, '3/4', '1/4'], [10, 4, '3/5', '2/5'], [12, 3, '3/4', '1/4'], [12, 8, '1/3', '2/3']]);
      return H.mkQ(2, 'Spójrz na rysunek. Jaką część całej figury stanowi część niezamalowana (biała)? (Skróć do ułamka nieskracalnego – uważaj, pytanie dotyczy białej części!)',
        pack[2], [pack[3], (pack[0] - pack[1]) + '/' + pack[0], '1/2'],
        'Niezamalowanych części jest ' + (pack[0] - pack[1]) + ' , co stanowi ' + (pack[0] - pack[1]) + '/' + pack[0] + ' = ' + pack[2] + ' (nie pomyl z częścią zamalowaną ' + pack[3] + '!)。',
        { mode: 'fill', svg: H.SVG4.fracBar(pack[0], pack[1]), trap: 'Pytanie odwrotne o część niezamalowaną' });
    },
    function () { // T18 [陷阱] 假分數約分後再化帶分數
      var base = H.pick([[5, 3, '1 i 2/3'], [7, 4, '1 i 3/4'], [9, 4, '2 i 1/4'], [11, 5, '2 i 1/5']]);
      var k = H.ri(3, 6);
      return H.mkQ(2, 'Zamień ułamek niewłaściwy „ ' + (base[0] * k) + '/' + (base[1] * k) + '” skróć do ułamka nieskracalnego i zamień na liczbę mieszaną:',
        base[2], [base[0] + '/' + base[1], '1 1/' + base[1], '3 i 1/' + base[1]],
        'Najpierw podziel oba przez ' + k + ' daje ' + base[0] + '/' + base[1] + ', a następnie zamień na liczbę mieszaną, otrzymując ' + base[2] + '。',
        { mode: 'fill', trap: 'Zapomnienie o zamianie ułamka niewłaściwego na liczbę mieszaną lub o skróceniu' });
    },
    function () { // T19 [高階] 已知最簡分數及分子分母之和反推原分數
      var base = H.pick([[2, 3], [3, 4], [2, 5], [3, 5]]);
      var k = H.ri(3, 6), n = base[0] * k, d = base[1] * k, sum = n + d;
      return H.mkQ(3, '(Zadanie na myślenie) Pewien ułamek po skróceniu do postaci nieskracalnej wynosi „ ' + base[0] + '/' + base[1] + '”, a suma jego początkowego licznika i mianownika wynosi ' + sum + '. Jaki był ten ułamek na początku?',
        n + '/' + d, [base[0] + '/' + base[1], (n + 2) + '/' + (d - 2), d + '/' + n],
        'Suma licznika i mianownika ułamka nieskracalnego wynosi ' + (base[0] + base[1]) + '; mnożnik rozszerzenia = ' + sum + ' ÷ ' + (base[0] + base[1]) + ' = ' + k + '; ułamek początkowy = (' + base[0] + '×' + k + ')/(' + base[1] + '×' + k + ') = ' + n + '/' + d + '。',
        { mode: 'word', trap: 'Odtwarzanie ułamka przed skróceniem na podstawie sumy i proporcji' });
    },
    function () { // T20 [高階] 兩桶水取用後比較誰吃得多（不同分數等值比較應用題）
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) Każdy miał po jednej pizzy tej samej wielkości: ' + p[0] + ' zjadł(a) 3/4 pizzy, ' + p[1] + ' zjadł(a) 9/12 pizzy, a Kacper zjadł 5/6 pizzy. Kto zjadł najwięcej? Które dwie osoby zjadły tyle samo?',
        'Najwięcej Kacper; ' + p[0] + ' i ' + p[1] + ' tyle samo',
        [p[1] + ' najwięcej; ' + p[0] + ' i Kacper tyle samo', p[0] + ' najwięcej; wszyscy troje zjedli różne ilości', 'Wszyscy troje zjedli tyle samo'],
        'Sprowadzamy do wspólnego mianownika 12: 3/4 = 9/12 (więc ' + p[0] + ' i ' + p[1] + ' zjedli tyle samo), natomiast 5/6 = 10/12 jest największe, więc Kacper zjadł najwięcej!',
        { mode: 'mc', trap: 'Rozpoznawanie ułamków równoważnych i porównywanie trzech wartości' });
    }
  ];

  // =========================================================================
  // 08. MATH-P4-08-FRACMIX：同分母分數加減混合（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-08-FRACMIX'] = [
    function () { // T01 同分母真分數加法（結果約至最簡）
      var pack = H.pick([[8, 1, 5, '3/4'], [10, 3, 5, '4/5'], [12, 1, 7, '2/3'], [9, 2, 4, '2/3'], [12, 5, 5, '5/6']]);
      return H.mkQ(1, 'Oblicz: ' + pack[1] + '/' + pack[0] + ' + ' + pack[2] + '/' + pack[0] + ' = (skróć do ułamka nieskracalnego)',
        pack[3], [(pack[1] + pack[2]) + '/' + (pack[0] * 2), (pack[1] + pack[2]) + '/' + pack[0], H.frac(Math.abs(pack[2] - pack[1]), pack[0])],
        'Dodawanie ułamków o tym samym mianowniku – mianownik bez zmian, dodajemy liczniki: (' + pack[1] + '+' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] + pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T02 同分母減法（約至最簡）
      var pack = H.pick([[8, 7, 3, '1/2'], [10, 9, 3, '3/5'], [12, 11, 5, '1/2'], [12, 11, 3, '2/3'], [9, 8, 2, '2/3']]);
      return H.mkQ(1, 'Oblicz: ' + pack[1] + '/' + pack[0] + ' − ' + pack[2] + '/' + pack[0] + ' = (skróć do ułamka nieskracalnego)',
        pack[3], [(pack[1] - pack[2]) + '/' + pack[0], (pack[1] - pack[2]) + '/0', H.frac(pack[1] - pack[2] + 1, pack[0])],
        '(' + pack[1] + ' − ' + pack[2] + ')/' + pack[0] + ' = ' + (pack[1] - pack[2]) + '/' + pack[0] + ' = ' + pack[3] + '。', { mode: 'fill' });
    },
    function () { // T03 1 減去真分數
      var d = H.ri(5, 11), n = H.ri(2, d - 1);
      while (H.gcd(n, d) !== 1) n = 1;
      var ans = H.frac(d - n, d);
      return H.mkQ(1, 'Oblicz: 1 - ' + n + '/' + d + ' =',
        ans, [n + '/' + d, '1 i ' + n + '/' + d, H.frac(d - n + 1, d)],
        'Zamieniamy 1 na ' + d + '/' + d + '：' + d + '/' + d + ' − ' + n + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 同分母真分數相加進位成帶分數
      var d = H.pick([5, 7, 8, 9]), a = H.ri(Math.ceil(d / 2), d - 1), b = H.ri(Math.ceil(d / 2), d - 1);
      var ans = H.mixedFrac(a + b, d);
      return H.mkQ(1, 'Oblicz: ' + a + '/' + d + ' + ' + b + '/' + d + ' = (zapisz odpowiedź jako liczbę mieszaną w postaci nieskracalnej)',
        ans, [(a + b) + '/' + (2 * d), H.mixedFrac(a + b + 1, d), H.frac(Math.abs(a - b) || 1, d)],
        'Suma liczników wynosi ' + (a + b) + '/' + d + ', co po zamianie na liczbę mieszaną w postaci nieskracalnej daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數加帶分數（不進位）
      var d = H.pick([5, 7, 9]), w1 = H.ri(1, 3), w2 = H.ri(1, 3), a = 1, b = H.ri(2, d - 2);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Oblicz: ' + w1 + ' i ' + a + '/' + d + ' + ' + w2 + ' i ' + b + '/' + d + ' = (skróć do ułamka nieskracalnego)',
        ans, [(w1 + w2) + ' i ' + (a + b) + '/' + (2 * d), H.mixedFrac((w1 + w2 + 1) * d + a + b, d), H.mixedFrac((w1 + w2) * d + b, d)],
        'Całości dodajemy do całości, ułamki do ułamków: (' + w1 + '+' + w2 + ') + (' + a + '+' + b + ')/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 帶分數加帶分數（分子滿 1 進位）
      var d = H.pick([5, 6, 7, 8]), w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var a = d - 1, b = H.ri(2, d - 1);
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Oblicz: ' + w1 + ' i ' + a + '/' + d + ' + ' + w2 + ' i ' + b + '/' + d + ' = (zapisz odpowiedź jako liczbę mieszaną w postaci nieskracalnej)',
        ans, [(w1 + w2) + ' i ' + (a + b) + '/' + d, (w1 + w2) + ' i ' + (a + b - d) + '/' + d, H.mixedFrac((w1 + w2) * d + a + b - 1, d)],
        'Całości dają ' + (w1 + w2) + ', ułamki dają ' + (a + b) + '/' + d + ' (gdy osiągnie 1, przenosimy całość!), po uporządkowaniu i skróceniu otrzymujemy ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 帶分數減帶分數（不退位）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 3), b = H.ri(1, 2), a = H.ri(b + 2, d - 1);
      var ans = H.mixedFrac((w1 - w2) * d + (a - b), d);
      return H.mkQ(1, 'Oblicz: ' + w1 + ' i ' + a + '/' + d + ' − ' + w2 + ' i ' + b + '/' + d + ' = (skróć do ułamka nieskracalnego)',
        ans, [H.mixedFrac((w1 - w2) * d + (a + b), d), H.mixedFrac((w1 - w2 - 1) * d + (a - b), d), H.mixedFrac((w1 + w2) * d + (a - b), d)],
        'Po odjęciu całości otrzymujemy ' + (w1 - w2) + ', po odjęciu liczników otrzymujemy ' + (a - b) + '/' + d + ', a po skróceniu otrzymujemy ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 整數減帶分數（拆 1 退位！）
      var w1 = H.ri(5, 9), w2 = H.ri(1, 3), d = H.pick([5, 7, 8, 9]), r = H.ri(1, d - 1);
      while (H.gcd(r, d) !== 1) r = 1;
      var ans = (w1 - w2 - 1) + ' i ' + (d - r) + '/' + d;
      return H.mkQ(1, 'Oblicz: ' + w1 + ' − ' + w2 + ' i ' + r + '/' + d + ' =',
        ans, [(w1 - w2) + ' i ' + r + '/' + d, (w1 - w2) + ' i ' + (d - r) + '/' + d, (w1 - w2 - 1) + ' i ' + r + '/' + d],
        'Rozłóż ' + w1 + ' rozbijamy na ' + (w1 - 1) + ' i ' + d + '/' + d + ', a następnie odejmij ' + w2 + ' i ' + r + '/' + d + ' = ' + ans + ' (nie zapomnij o pożyczeniu 1!).', { mode: 'fill' });
    },
    function () { // T09 同分母三個真分數連加
      var d = H.pick([7, 9, 10]), a = 2, b = 3, c = 4;
      var ans = H.mixedFrac(a + b + c, d);
      return H.mkQ(1, 'Oblicz: ' + a + '/' + d + ' + ' + b + '/' + d + ' + ' + c + '/' + d + ' = (zapisz odpowiedź jako liczbę mieszaną w postaci nieskracalnej)',
        ans, [(a + b + c) + '/' + (3 * d), H.mixedFrac(a + b + c + 1, d), H.mixedFrac(a + b + c - 1, d)],
        '(' + a + ' + ' + b + ' + ' + c + ')/' + d + ' = ' + (a + b + c) + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 同分母加減混合（無括號）
      var d = H.pick([7, 8, 9]), a = H.ri(4, d - 1), b = H.ri(1, 3), c = H.ri(2, d - 1);
      var totN = a - b + c;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(1, 'Oblicz: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (skróć do ułamka nieskracalnego)',
        ans, [H.mixedFrac(a + b + c, d), H.mixedFrac(Math.max(1, Math.abs(a - b - c)), d), H.mixedFrac(totN + 1, d)],
        'Obliczamy od lewej do prawej: (' + a + ' − ' + b + ' + ' + c + ')/' + d + ' = ' + totN + '/' + d + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T11 繩長接駁生活題
      var d = 8, w1 = H.ri(1, 3), a = 3, w2 = H.ri(1, 2), b = 3;
      var ans = H.mixedFrac((w1 + w2) * d + a + b, d);
      return H.mkQ(1, 'Czerwony sznurek ma długość ' + w1 + ' i ' + a + '/' + d + ' m, a niebieski sznurek ma długość ' + w2 + ' i ' + b + '/' + d + ' m. Ile metrów mają razem oba sznurki? (Skróć do ułamka nieskracalnego)',
        ans + ' m', [(w1 + w2) + ' i 6/8 m', H.mixedFrac((w1 + w2) * d + a + b + 1, d) + ' m', (w1 + w2 + 1) + ' m'],
        '(' + w1 + '+' + w2 + ') + (3+3)/8 = ' + (w1 + w2) + ' i 6/8 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T12 果汁飲用剩餘量
      var d = 5, w = H.ri(2, 4), r = 4, drink = 2;
      return H.mkQ(1, 'W butelce jest ' + w + ' i ' + r + '/' + d + ' L soku pomarańczowego. Po wypiciu ' + drink + '/' + d + ' L soku, ile litrów zostało?',
        w + ' i ' + (r - drink) + '/' + d + ' L', [(w - 1) + ' i ' + (r - drink) + '/' + d + ' L', w + ' i ' + (r + drink) + '/' + d + ' L', (r - drink) + '/' + d + ' L'],
        w + ' i ' + r + '/' + d + ' − ' + drink + '/' + d + ' = ' + w + ' i ' + (r - drink) + '/' + d + ' L.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 帶分數拆餅退位減法（分子不夠減！）
      var d = H.pick([5, 7, 8, 9]), w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      var a = H.ri(1, 2), b = H.ri(d - 2, d - 1);
      var tot = (w1 - w2) * d + (a - b);
      var ans = H.mixedFrac(tot, d);
      return H.mkQ(2, 'Oblicz: ' + w1 + ' i ' + a + '/' + d + ' − ' + w2 + ' i ' + b + '/' + d + ' = (uwaga: gdy licznik jest za mały do odjęcia, trzeba rozmienić całość!)',
        ans, [(w1 - w2) + ' i ' + (b - a) + '/' + d, H.mixedFrac(tot + d, d), H.mixedFrac(tot + 1, d)],
        'Licznik ' + a + ' ＜ ' + b + ', trzeba pożyczyć 1 całość: ' + w1 + ' i ' + a + '/' + d + ' = ' + (w1 - 1) + ' i ' + (a + d) + '/' + d + ', odjąć ' + w2 + ' i ' + b + '/' + d + ' daje ' + ans + ' (nie odwracaj kolejności na ' + b + ' − ' + a + '!)。',
        { mode: 'fill', trap: 'Błędne odwrócenie odejmowania liczników przy odejmowaniu liczb mieszanych z pożyczaniem' });
    },
    function () { // T14 [陷阱] 含括號的同分母加減混合（先算括號內！）
      var d = 7, w = 5, a = 1, b = 3, c = 2; // 5 - (1 3/7 + 2/7) = 5 - 1 5/7 = 3 2/7
      var wTot = H.ri(4, 7), wSub = H.ri(1, 2);
      var totN = wTot * d - (wSub * d + b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Oblicz: ' + wTot + ' − (' + wSub + ' i ' + b + '/' + d + ' + ' + c + '/' + d + ') =',
        ans, [H.mixedFrac(wTot * d - wSub * d - b + c, d), H.mixedFrac(totN + d, d), H.mixedFrac(totN - 1, d)],
        'Najpierw obliczamy w nawiasie = ' + wSub + ' i ' + (b + c) + '/' + d + ', a następnie od ' + wTot + ' odejmujemy z pożyczaniem, otrzymując ' + ans + '。',
        { mode: 'fill', trap: 'Nie zmieniono znaku przy opuszczaniu nawiasu po minusie' });
    },
    function () { // T15 [陷阱] 加減先後次序陷阱（a － b ＋ c 不可先加 b＋c！）
      var d = 9, a = H.ri(7, 8), b = H.ri(4, 5), c = H.ri(2, 3);
      var ans = H.frac(a - b + c, d);
      var wrongN = Math.max(1, a - (b + c));
      return H.mkQ(2, 'Oblicz: ' + a + '/' + d + ' − ' + b + '/' + d + ' + ' + c + '/' + d + ' = (uważaj, nie wolno najpierw obliczać ' + b + '/' + d + ' + ' + c + '/' + d + '!)',
        ans, [H.frac(wrongN, d), H.frac(a + b + c, d), H.frac(a - b, d)],
        'Dodawanie i odejmowanie są równorzędne — liczymy od lewej do prawej: ' + a + '/' + d + ' − ' + b + '/' + d + ' = ' + (a - b) + '/' + d + ', a po dodaniu ' + c + '/' + d + ' = ' + ans + '。',
        { mode: 'fill', trap: 'Błąd kolejności działań: wykonanie dodawania po prawej stronie przed odejmowaniem' });
    },
    function () { // T16 [陷阱] 逆向比較分數減法（「甲比乙重 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = 8;
      var w1 = H.ri(3, 5), a = 3, b = 5; // 退位減！
      var diffN = w1 * d + a - (1 * d + b);
      var ans = H.mixedFrac(diffN, d);
      return H.mkQ(2, p[0] + ' ma plecak o wadze ' + w1 + ' i ' + a + '/' + d + ' kg i jest on cięższy niż ten, który ma ' + p[1] + ', o 1 i ' + b + '/' + d + ' kg. ' + p[1] + ' – ile kg waży ten plecak? (Skróć do ułamka nieskracalnego)',
        ans + ' kg', [H.mixedFrac(w1 * d + a + d + b, d) + ' kg', H.mixedFrac(diffN + d, d) + ' kg', (w1 - 1) + ' i 1/4 kg'],
        p[0] + ': ten plecak jest cięższy, więc ' + p[1] + ' ma plecak lżejszy – odejmujemy: ' + w1 + ' i ' + a + '/' + d + ' - 1 i ' + b + '/' + d + ' = ' + ans + ' kg (słowo „cięższy” nie oznacza tu dodawania!).',
        { mode: 'fill', trap: 'Odwrócone porównanie („cięższy” wymaga odejmowania i pożyczania)' });
    },
    function () { // T17 [陷阱] 減去兩次後餘下（帶分數連減退位）
      var d = 6, orig = H.ri(4, 6), u1 = 5, u2 = 5; // orig - 5/6 - 5/6 = orig - 10/6 = orig - 1 2/3
      var remN = orig * d - u1 - u2;
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(2, 'Sznurek o długości ' + orig + ' m wstążki. Najpierw odcięto ' + u1 + '/' + d + ' m, a potem odcięto jeszcze ' + u2 + '/' + d + ' m. Ile metrów zostało? (Skróć do ułamka nieskracalnego)',
        ans + ' m', [H.mixedFrac(orig * d - u1, d) + ' m', H.mixedFrac(remN + d, d) + ' m', (orig - 1) + ' i 2/3 m'],
        'Łącznie odcięto 10/6 = 1 i 2/3 m; zostało ' + orig + ' - 1 i 2/3 = ' + ans + ' m.',
        { mode: 'fill', trap: 'Kolejne odejmowanie dwóch ułamków z pożyczaniem i skracaniem' });
    },
    function () { // T18 [陷阱] 帶分數巧算交換位置（先加湊整再減）
      var d = 7, w1 = H.ri(2, 4), w2 = H.ri(1, 2), w3 = H.ri(1, 3);
      var a = 2, b = 4, c = 5; // a+c = 7 = 1整！
      var totN = (w1 - w2 + w3) * d + (a - b + c);
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(2, 'Sprytne liczenie: ' + w1 + ' i ' + a + '/' + d + ' − ' + w2 + ' i ' + b + '/' + d + ' + ' + w3 + ' i ' + c + '/' + d + ' =',
        ans, [H.mixedFrac(totN + d, d), H.mixedFrac(Math.max(1, totN - d), d), H.mixedFrac(totN + 1, d)],
        'Zmieniamy kolejność ze znakami, aby najpierw uzyskać całość: (' + w1 + ' i 2/7 + ' + w3 + ' i 5/7) - ' + w2 + ' i 4/7 = ' + (w1 + w3 + 1) + ' − ' + w2 + ' i 4/7 = ' + ans + '。',
        { mode: 'fill', trap: 'Grupowanie ze znakami do całości, a potem odejmowanie z pożyczaniem' });
    },
    function () { // T19 [高階] 兩桶水倒入大缸，問離滿缸還差多少（列式應用題）
      var cap = H.ri(6, 9), d = 10, w1 = 2, a = 7, w2 = 1, b = 9; // sum = 4 6/10 = 4 3/5
      var remN = cap * d - (w1 * d + a + w2 * d + b);
      var ans = H.mixedFrac(remN, d);
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) Pojemność pustego wiadra wynosi ' + cap + ' L. Mama najpierw wlała ' + w1 + ' i ' + a + '/' + d + ' L wody, a potem dolała jeszcze ' + w2 + ' i ' + b + '/' + d + ' L wody. Ile litrów wody trzeba jeszcze dolać, aby dokładnie napełnić wiadro? (Zapisz działanie z nawiasami i skróć wynik do ułamka nieskracalnego)',
        ans + ' L', [H.mixedFrac(w1 * d + a + w2 * d + b, d) + ' L', H.mixedFrac(remN + d, d) + ' L', H.mixedFrac(remN + 2, d) + ' L'],
        'Działanie: ' + cap + ' − (' + w1 + ' i ' + a + '/' + d + ' + ' + w2 + ' i ' + b + '/' + d + ') = ' + cap + ' - 4 i 3/5 = ' + ans + ' L.',
        { mode: 'word', trap: 'Dodawanie w nawiasie, odejmowanie z pożyczaniem i skracanie do postaci nieskracalnej' });
    },
    function () { // T20 [高階] 繩子打結重疊求總長（扣減打結消耗）
      var d = 8, w1 = 2, a = 5, w2 = 1, b = 7, knot = 3; // 2 5/8 + 1 7/8 - 3/8 = 4 1/8
      var totN = (w1 + w2) * d + a + b - knot;
      var ans = H.mixedFrac(totN, d);
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) Związano razem sznur o długości ' + w1 + ' i ' + a + '/' + d + ' m i drugi sznur o długości ' + w2 + ' i ' + b + '/' + d + ' m, zużywając na supeł ' + knot + '/' + d + ' m. Jaka jest całkowita długość związanego sznura w metrach? (Skróć do ułamka nieskracalnego)',
        ans + ' m', [H.mixedFrac((w1 + w2) * d + a + b, d) + ' m', H.mixedFrac(totN - knot, d) + ' m', H.mixedFrac(totN + d, d) + ' m'],
        'Działanie: ' + w1 + ' i ' + a + '/' + d + ' + ' + w2 + ' i ' + b + '/' + d + ' − ' + knot + '/' + d + ' = ' + ans + ' m (pamiętaj, aby odjąć długość zużytą na supeł!).',
        { mode: 'word', trap: 'Przy związywaniu trzeba odjąć długość zużytą na supeł' });
    }
  ];

  // =========================================================================
  // 09. MATH-P4-09-DEC1：小數（一）：十分位、百分位位值與末尾零（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-09-DEC1'] = [
    function () { // T01 小數讀法（小數部分逐個數字讀！）
      var w = H.ri(3, 15), d1 = H.ri(1, 9), d2 = H.ri(1, 9);
      var ch = ['zero', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb', 'siedem', '八', 'dziewięć'];
      var wRead = w >= 10 ? ('D ' + (w % 10 ? ch[w % 10] : '')) : ch[w];
      var ans = wRead + ' kropka ' + ch[d1] + ch[d2];
      var bad1 = wRead + ' kropka ' + ch[d1] + ' D ' + ch[d2];
      return H.mkQ(1, 'Liczba dziesiętna « ' + w + '.' + d1 + d2 + '”?',
        ans, [bad1, wRead + ' kropka zero ' + ch[d1] + ch[d2], ch[d1] + ch[d2] + ' kropka ' + wRead],
        'Cyfry po kropce dziesiętnej należy czytać pojedynczo (nie jako liczbę dwucyfrową): czytamy « ' + ans + '"。', { mode: 'mc' });
    },
    function () { // T02 指出十分位數字
      var a = H.ri(1, 9), b = H.ri(1, 9), c = H.ri(1, 9);
      while (b === a || b === c) b = (b % 9) + 1;
      return H.mkQ(1, 'W liczbie dziesiętnej « ' + a + '.' + b + c + ' » która cyfra znajduje się w rzędzie «części dziesiątych»?',
        String(b), [String(c), String(a), '0'],
        'Pierwsza cyfra na prawo od kropki dziesiętnej to część dziesiąta, więc jest to cyfra ' + b + '。', { mode: 'fill' });
    },
    function () { // T03 指出百分位數字的數值
      var a = H.ri(2, 8), b = H.ri(1, 9), c = H.ri(1, 9);
      while (c === a || c === b) c = (c % 9) + 1;
      return H.mkQ(1, 'W liczbie dziesiętnej « ' + a + '.' + b + c + '” jaką wartość ma cyfra „ ' + c + '” ma jaką wartość?',
        '0.0' + c, ['0.' + c, String(c), String(c * 100)],
        c + ' jest na miejscu części setnych (2. miejsce po kropce), co oznacza ' + c + ' części 0.01, czyli 0.0 ' + c + '。', { mode: 'fill' });
    },
    function () { // T04 展開式合成小數
      var t = H.ri(2, 7), u = H.ri(1, 9), d1 = H.ri(1, 8), d2 = H.ri(1, 9);
      var ans = t + '' + u + '.' + d1 + d2;
      return H.mkQ(1, 'ma dokładnie tyle prostych boków: ' + t + ' dziesiątek, ' + u + ' jedności, ' + d1 + ' części 0.1 i ' + d2 + ' części 0.01 — jaka to liczba?',
        ans, [t + '' + u + '.' + d2 + d1, t + '.' + u + d1 + d2, u + '' + t + '.' + d1 + d2],
        'Zapisz zgodnie z wartościami pozycji: ' + (t * 10) + ' + ' + u + ' + 0.' + d1 + ' + 0.0' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 末尾補零與刪零性質（3.5 ＝ 3.50）
      var w = H.ri(2, 9), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Który z poniższych ułamków dziesiętnych ma taką samą wartość jak « ' + w + '.' + d1 + ' »?',
        w + '.' + d1 + '0', [w + '.0' + d1, w + '0.' + d1, '0.' + w + d1],
        'Dopisanie lub usunięcie «0» na końcu ułamka dziesiętnego nie zmienia jego wartości (' + w + '.' + d1 + ' = ' + w + '.' + d1 + ' 0); ale wstawienie 0 w środku zmienia wartość!', { mode: 'mc' });
    },
    function () { // T06 化簡小數（刪去多餘尾零）
      var w = H.ri(4, 19), d1 = H.ri(1, 9);
      return H.mkQ(1, 'Zapisz ułamek dziesiętny « ' + w + '.' + d1 + ' 00» w najprostszej postaci dziesiętnej:',
        w + '.' + d1, [w + '.' + d1 + '0', String(w) + String(d1), w + '.0' + d1],
        'Usuń zbędne 0 na końcu ułamka dziesiętnego, otrzymując ' + w + '.' + d1 + '。', { mode: 'fill' });
    },
    function () { // T07 兩位小數化為分母 100 的分數（並約簡）
      var pack = H.pick([['0.25', '1/4'], ['0.75', '3/4'], ['0.2', '1/5'], ['0.4', '2/5'], ['0.6', '3/5'], ['0.8', '4/5'], ['0.5', '1/2']]);
      return H.mkQ(1, 'Zapisz ułamek dziesiętny « ' + pack[0] + ' » jako ułamek nieskracalny:',
        pack[1], ['1/3', '2/3', '1/8'],
        pack[0] + ' zapisz jako ułamek zwykły, a następnie skróć do ułamka nieskracalnego, otrzymując ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 港幣角／元轉寫兩位小數
      var dollars = H.ri(5, 38), cents = H.pick([5, 10, 20, 50, 80]);
      var ans = dollars + '.' + (cents < 10 ? '0' + cents : String(cents));
      return H.mkQ(1, 'Zapisz słownie liczbę „ ' + dollars + ' dol. ' + cents + ' gr» zapisz jako ułamek dziesiętny w «zł» (do dwóch miejsc po przecinku):',
        ans + ' zł', [dollars + '.' + cents + ' zł', (dollars + cents / 10).toFixed(2) + ' zł', (dollars * 10 + cents / 10).toFixed(2) + ' zł'],
        '1 zł = 100 gr, ' + cents + ' gr = ' + (cents / 100).toFixed(2) + ' zł, więc razem ' + ans + ' zł.', { mode: 'mc' });
    },
    function () { // T09 厘米化米（兩位小數）
      var m = H.ri(1, 5), cm = H.pick([8, 15, 25, 40, 75]);
      var ans = H.fmt(m + cm / 100, 2);
      return H.mkQ(1, 'Zapisz słownie liczbę „ ' + m + ' m ' + cm + ' cm» zapisz jako ułamek dziesiętny w «m»:',
        ans + ' m', [H.fmt(m + cm / 10, 2) + ' m', (m * 100 + cm) + ' m', H.fmt(m + cm / 1000, 3) + ' m'],
        '1 m = 100 cm, ' + cm + ' cm = ' + (cm / 100) + ' m, razem ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T10 比較一位小數與兩位小數大小
      var w = H.ri(3, 8), a = H.ri(4, 8), b = a - 1;
      var x = w + '.' + a, y = w + '.' + b + '9';
      return H.mkQ(1, 'Porównaj „ ' + x + '” i „ ' + y + ' », który ułamek dziesiętny jest większy?',
        x + ' jest większe', [y + ' jest większe', 'Oba są równe', 'Nie można porównać'],
        'Najpierw porównaj części dziesiąte: ' + x + ' = ' + x + ' 0, część dziesiąta ' + a + ' ＞ ' + b + ', więc ' + x + ' jest większa (nie myśl, że więcej cyfr oznacza większą liczbę!).', { mode: 'mc' });
    },
    function () { // T11 0.01 的個數
      var w = H.ri(1, 4), d1 = H.ri(2, 8), d2 = H.ri(1, 9);
      var cnt = w * 100 + d1 * 10 + d2;
      return H.mkQ(1, 'Liczba dziesiętna « ' + w + '.' + d1 + d2 + ' » składa się łącznie z ilu części 0.01?',
        cnt + ' szt.', [d2 + ' szt.', (d1 * 10 + d2) + ' szt.', (cnt * 10) + ' szt.'],
        '1 = 100 części 0.01, 0.1 = 10 części 0.01, więc razem jest ' + cnt + ' części 0.01.', { mode: 'fill' });
    },
    function () { // T12 十分位為 0 的寫法（如 5 個一與 7 個百分之一）
      var w = H.ri(3, 9), c = H.ri(2, 9);
      return H.mkQ(1, 'Liczba składa się z ' + w + ' jedności i ' + c + ' części 0.01 — jak zapisać tę liczbę jako ułamek dziesiętny?',
        w + '.0' + c, [w + '.' + c, w + '.' + c + '0', '0.' + w + c],
        'Gdy brakuje cyfry w rzędzie części dziesiątych, trzeba wpisać 0 jako wypełniacz: ' + w + '.0' + c + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 哪個「0」刪去後小數值會改變？
      var w = H.ri(2, 8), d = H.ri(3, 9);
      return H.mkQ(2, 'W którym z poniższych ułamków dziesiętnych usunięcie wszystkich «0» «zmieni» jego wartość?',
        w + '.0' + d, [w + '.' + d + '0', w + '.' + d + '00', (w + 1) + '.50'],
        w + '.0' + d + ' ma 0 w rzędzie części dziesiątych (w środku), po usunięciu powstanie ' + w + '.' + d + ', wartość się zwiększyła! W pozostałych trzech opcjach 0 jest na końcu.',
        { mode: 'mc', trap: 'Zer w środku nie wolno usuwać, można usuwać tylko zera na końcu' });
    },
    function () { // T14 [陷阱] 小數排序（含整數、一位、兩位小數，全對才給分）
      var w = H.ri(4, 7);
      var a = w + '.09', b = w + '.19', c = w + '.2', d = w + '.25';
      return H.mkQ(2, 'Zapisz słownie liczbę „ ' + c + ', ' + a + ', ' + d + ', ' + b + '” od najmniejszego do największego (wymagana pełna poprawność):',
        a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d,
        [c + ' ＜ ' + a + ' ＜ ' + b + ' ＜ ' + d, a + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + d, d + ' ＜ ' + c + ' ＜ ' + b + ' ＜ ' + a],
        'Rozłóż ' + c + ' dopisz zero jako ' + c + ' 0, porównując cyfra po cyfrze otrzymujemy ' + a + ' ＜ ' + b + ' ＜ ' + c + ' ＜ ' + d + '。',
        { mode: 'mc', trap: 'Błędne założenie, że liczba z 1 miejscem po kropce jest mniejsza niż z 2 miejscami' });
    },
    function () { // T15 [陷阱] 跑步計時比賽（時間越短越快＝冠軍！）
      var p = H.pickN(H.NAMES, 3);
      var t1 = '13.85', t2 = '13.9', t3 = '14.02';
      return H.mkQ(2, 'W finale biegu na 100 m ' + p[0] + ' uzyskał(a) czas ' + t2 + ' s, ' + p[1] + ' uzyskał(a) czas ' + t1 + ' s, ' + p[2] + ' uzyskał(a) czas ' + t3 + ' s. Kto wygrał?',
        p[1], [p[0], p[2], p[0] + ' i ' + p[1] + ' Remis na 1. miejscu'],
        'Im krótszy czas biegu, tym szybciej! 13.85 < 13.90 < 14.02, więc ' + p[1] + ' wygrywa (nie wybieraj największej liczby!).',
        { mode: 'mc', trap: 'Im mniejszy czas biegu, tym szybciej' });
    },
    function () { // T16 [陷阱] 兩位小數之間有多少個兩位小數 vs 無限多個小數
      return H.mkQ(2, 'Ile jest «ułamków dziesiętnych o dwóch miejscach po kropce» pomiędzy «0.5» a «0.6» (nie licząc 0.5 i 0.6)?',
        '9 liczb', ['0 powierzchni', '10 liczb', 'Nieskończenie wiele'],
        '0.51, 0.52, 0.53, 0.54, 0.55, 0.56, 0.57, 0.58, 0.59 — dokładnie 9 takich ułamków (bez ograniczenia liczby miejsc po kropce byłoby ich nieskończenie wiele).',
        { mode: 'mc', trap: 'Liczba ułamków dwumiejscowych (9, nie 0 ani 10)' });
    },
    function () { // T17 [陷阱] 1 米 5 厘米誤寫成 1.5 米陷阱
      var m = H.ri(2, 6), cm = H.ri(3, 9);
      return H.mkQ(2, 'Zapisz słownie liczbę „ ' + m + ' m ' + cm + ' cm» zapisane jako ułamek dziesiętny w «m» — jaka jest poprawna odpowiedź?',
        m + '.0' + cm + ' m', [m + '.' + cm + ' m', m + '.' + cm + ' 0 m', '0.' + m + cm + ' m'],
        cm + ' cm = ' + cm + '/100 m = 0.0 ' + cm + ' m, w częściach dziesiątych trzeba dopisać 0, co daje ' + m + '.0' + cm + ' m (' + m + '.' + cm + ' m to ' + m + ' m ' + (cm * 10) + ' cm!).',
        { mode: 'mc', trap: 'Brak 0 na miejscu części dziesiątych przy zamianie jednocyfrowych cm na m' });
    },
    function () { // T18 [陷阱] 同一數字在不同位值的倍數關係
      var d = H.ri(3, 8);
      return H.mkQ(2, 'W liczbie dziesiętnej « ' + d + '.0' + d + ' » ile razy cyfra jedności « ' + d + ' » jest większa od cyfry części setnych « ' + d + ' »?',
        '100 razy', ['10 razy', '1000 razy', '1 raz'],
        'Cyfra jedności oznacza ' + d + ', a cyfra części setnych oznacza 0.0 ' + d + ', dzieli je 2 miejsca (10 × 10), więc jest 100 razy większa!',
        { mode: 'mc', trap: 'Różnica dwóch rzędów to 100 razy, a nie 10 razy' });
    },
    function () { // T19 [高階] 用數字卡組大於某數的最小兩位小數（思考題）
      return H.mkQ(3, '(Zadanie na myślenie) Używając kart z cyframi «0, 3, 5, 8» i kropki dziesiętnej po jednym razie, utwórz «najmniejszy ułamek dziesiętny większy od 3 o dwóch miejscach po kropce». Jaki to ułamek?',
        '30.58', ['3.058', '35.08', '3.58'],
        'Musi mieć «dwa miejsca po kropce» i wykorzystywać wszystkie cztery karty, więc część całkowita ma dwie cyfry; aby była większa od 3 i najmniejsza, bierzemy najmniejszą liczbę dwucyfrową 30 i po kropce 58, co daje 30.58 (3.058 ma trzy miejsca po kropce, więc nie spełnia warunku!).',
        { mode: 'mc', trap: 'Warunek dwóch miejsc po kropce i użycia wszystkich 4 kart' });
    },
    function () { // T20 [高階] 跳遠與跑步雙向比較應用題
      var p = H.pickN(H.NAMES, 3);
      return H.mkQ(3, '(Zadanie tekstowe) W zawodach skoku w dal z miejsca ' + p[0] + ' skoczył(a) 1.65 m, ' + p[1] + ' skoczył(a) 1.7 m, ' + p[2] + ' skoczył(a) 1 m 68 cm. Uporządkuj miejsca 1., 2. i 3. od najlepszego wyniku (punkty tylko za całość):',
        p[1] + ' (1.), ' + p[2] + ' (2.), ' + p[0] + ' (3.)',
        [p[2] + ' (1.), ' + p[0] + ' (2.), ' + p[1] + ' (3.)', p[0] + ' (1.), ' + p[2] + ' (2.), ' + p[1] + ' (3.)', p[1] + ' (1.), ' + p[0] + ' (2.), ' + p[2] + ' (3.)'],
        'Zamień wszystko na m: ' + p[1] + ' 1.70 m > ' + p[2] + ' 1.68 m > ' + p[0] + ' 1.65 m (im dalszy skok, tym wyższe miejsce!).',
        { mode: 'mc', trap: 'Ujednolicenie jednostek i dopisanie zera do porównania' });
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
      return H.mkQ(1, 'Oblicz: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans - 1, 1), 1), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans + 0.1, 1), 1)],
        'Wyrównaj kropki dziesiętne i dodaj: ' + a.toFixed(1) + ' + ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數加法
      var a = H.ri(125, 485) / 100, b = H.ri(135, 395) / 100;
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Oblicz: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Wyrównaj kropki dziesiętne i dodaj cyfra po cyfrze; jeśli na końcu jest 0, można je usunąć, otrzymując ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數減法（退位）
      var b = H.ri(16, 48) / 10, a = H.rd(b + H.ri(14, 39) / 10, 1);
      if (Math.round(a * 10) % 10 >= Math.round(b * 10) % 10) { a = H.rd(Math.floor(a) + 0.2, 1); b = H.rd(Math.floor(b) + 0.7, 1); if (a <= b) a = H.rd(b + 2.5, 1); }
      var ans = H.rd(a - b, 1);
      return H.mkQ(1, 'Oblicz: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(Math.abs(ans - 0.5), 1), 1), H.fmt(H.rd(a + b, 1), 1)],
        'Wyrównaj kropki dziesiętne; jeśli w częściach dziesiątych brakuje do odjęcia, pożycz 1 z jedności: ' + a.toFixed(1) + ' − ' + b.toFixed(1) + ' = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T04 兩位小數減法
      var a = H.pick([8.42, 9.35, 7.24, 6.53]), b = H.pick([2.68, 3.79, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(1, 'Oblicz: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 0.1, 2), 2), H.fmt(H.rd(ans + 0.2, 2), 2)],
        'Wyrównaj kropki dziesiętne i odejmij z pożyczaniem, otrzymując ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T05 異位小數加法（一位加兩位，小數點對齊！）
      var a = H.pick([4.6, 5.8, 7.4, 8.9]), b = H.pick([2.35, 3.47, 1.86]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' = (uwaga: wyrównaj kropki dziesiętne, a nie końce liczb!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 10 + b, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Rozłóż ' + a + ' zapisz jako ' + a.toFixed(2) + ' dodaj, wyrównując kropki dziesiętne: ' + a.toFixed(2) + ' + ' + b + ' = ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T06 整數加小數
      var a = H.ri(8, 25), b = H.pick([3.45, 4.78, 6.25, 2.85]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Oblicz: ' + a + ' + ' + b + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(a / 100 + b, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans - 1, 2), 2)],
        'Kropka dziesiętna liczby całkowitej jest na prawo od jedności (' + a + '.00), wyrównaj i dodaj, otrzymując ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T07 購物總價（兩件小數標價）
      var name = H.pick(H.NAMES), i1 = H.pick(H.ITEMS_STATIONERY), i2 = H.pick(H.ITEMS_SNACK);
      var p1 = H.pick([12.5, 16.8, 18.4]), p2 = H.pick([6.8, 9.5, 7.6]);
      var ans = H.rd(p1 + p2, 1);
      return H.mkQ(1, name + ' kupił(a) za ' + p1.toFixed(1) + ' zł ' + i1 + ' i za ' + p2.toFixed(1) + ' zł ' + i2 + '. Ile dolarów musi zapłacić razem?',
        H.money(ans), [H.money(H.rd(p1 - p2, 1)), H.money(H.rd(ans + 1, 1)), H.money(H.rd(ans - 1, 1))],
        p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' = ' + H.fmt(ans, 1) + ' zł.', { mode: 'fill' });
    },
    function () { // T08 身高差距
      var p = H.pickTwo(H.NAMES), h1 = H.pick([1.48, 1.52, 1.56]), h2 = H.pick([1.34, 1.39, 1.41]);
      var diff = H.rd(h1 - h2, 2);
      return H.mkQ(1, p[0] + ' wys. ' + h1.toFixed(2) + ' m, ' + p[1] + ' wys. ' + h2.toFixed(2) + ' m. ' + p[0] + ' jest wyższy(-a) niż ' + p[1] + ' o ile m?',
        H.fmt(diff, 2) + ' m', [H.fmt(H.rd(h1 + h2, 2), 2) + ' m', H.fmt(H.rd(diff + 0.1, 2), 2) + ' m', H.fmt(H.rd(diff + 0.02, 2), 2) + ' m'],
        h1.toFixed(2) + ' − ' + h2.toFixed(2) + ' = ' + H.fmt(diff, 2) + ' m.', { mode: 'fill' });
    },
    function () { // T09 小數連加巧算（湊整法）
      var a = H.pick([3.4, 4.7, 5.6, 6.8]), c = H.rd(10 - a, 1), b = H.pick([2.85, 4.35, 3.75]);
      var ans = H.rd(10 + b, 2);
      return H.mkQ(1, 'Sprytne liczenie: ' + a + ' + ' + b + ' + ' + c + ' =',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Najpierw dopełnij ' + a + ' + ' + c + ' do 10, a potem dodaj ' + b + ' daje ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T10 兩位小數相加化簡去尾零
      var a = H.pick([2.35, 3.45, 4.65]), b = H.pick([1.65, 2.55, 3.35]);
      var ans = H.rd(a + b, 2);
      return H.mkQ(1, 'Oblicz: ' + a.toFixed(2) + ' + ' + b.toFixed(2) + ' = (usuń zbędne 0 na końcu)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans - 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        a.toFixed(2) + ' + ' + b.toFixed(2) + ' = ' + ans.toFixed(2) + ', po usunięciu 0 na końcu otrzymujemy ' + H.fmt(ans, 2) + '。', { mode: 'fill' });
    },
    function () { // T11 兩位小數連減性質（a － b － c ＝ a － (b ＋ c)）
      var b = H.pick([1.35, 2.48, 3.64]), c = H.rd(5 - b, 2), a = H.pick([12.7, 15.8, 18.6]);
      var ans = H.rd(a - 5, 1);
      return H.mkQ(1, 'Sprytne liczenie: ' + a + ' − ' + b.toFixed(2) + ' − ' + c.toFixed(2) + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(ans + 1, 1), 1), H.fmt(H.rd(ans - 1, 1), 1)],
        'Kolejne odejmowanie dwóch liczb = odjęcie ich sumy: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(2) + ') = ' + a + ' − 5 = ' + H.fmt(ans, 1) + '。', { mode: 'fill' });
    },
    function () { // T12 估算小數加減
      var a = H.pick([19.85, 29.92, 39.78]), b = H.pick([10.15, 20.08, 14.95]);
      var est = Math.round(a) + Math.round(b);
      return H.mkQ(1, 'Która z poniższych liczb całkowitych jest najbliższa wyrażeniu « ' + a + ' + ' + b + '”?',
        String(est), [String(est - 10), String(est + 10), String(Math.round(a) - Math.round(b))],
        a + ' ≈ ' + Math.round(a) + '，' + b + ' ≈ ' + Math.round(b) + ', suma wynosi około ' + est + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 整數減兩位小數（補 .00 連續退位！）
      var a = H.pick([10, 20, 50]), b = H.pick([3.48, 6.75, 8.26, 4.59]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Oblicz: ' + a + ' − ' + b.toFixed(2) + ' = (pamiętaj o dopisaniu .00 i kolejnym pożyczaniu!)',
        H.fmt(ans, 2), [H.fmt(H.rd(a - Math.floor(b) + (b % 1), 2), 2), H.fmt(H.rd(ans + 1, 2), 2), H.fmt(H.rd(ans + 0.1, 2), 2)],
        'Trzeba zamienić ' + a + ' na ' + a + '.00, a potem odjąć: ' + a + '.00 − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + ' (Najczęstszy błąd: przepisanie części dziesiętnej bez pożyczania!).',
        { mode: 'fill', trap: 'Odejmowanie ułamka od liczby całkowitej bez dopisania .00 i pożyczania' });
    },
    function () { // T14 [陷阱] 一位小數減兩位小數（百分位須補 0 退位！）
      var a = H.pick([8.2, 9.4, 7.3, 6.5]), b = H.pick([2.68, 3.75, 4.86]);
      var ans = H.rd(a - b, 2);
      return H.mkQ(2, 'Oblicz: ' + a.toFixed(1) + ' − ' + b.toFixed(2) + ' = (pamiętaj, aby najpierw dopisać 0 na miejscu części setnych odjemnej!)',
        H.fmt(ans, 2), [H.fmt(H.rd(ans + 0.1, 2), 2), H.fmt(H.rd(ans + 0.08, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Rozłóż ' + a.toFixed(1) + ' zapisz jako ' + a.toFixed(2) + ' i odejmij z pożyczaniem: ' + a.toFixed(2) + ' − ' + b.toFixed(2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Brak dopisania 0 w częściach setnych przy odejmowaniu ułamków o 1 i 2 miejscach' });
    },
    function () { // T15 [陷阱] 逆向比較小數加減（「甲比乙少 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), a = H.pick([14.6, 18.5, 22.8]), diff = H.pick([3.75, 4.65, 5.45]);
      var b = H.rd(a + diff, 2);
      return H.mkQ(2, p[0] + ' Mamy ' + a.toFixed(1) + ' zł, w porównaniu z ' + p[1] + ', „mniej” o ' + diff.toFixed(2) + ' zł. ' + p[1] + ' ile ma złotych?',
        H.money(b), [H.money(H.rd(a - diff, 2)), H.money(H.rd(b - 1, 2)), H.money(H.rd(b + 1, 2))],
        p[0] + ' jest wyższy(-a) niż ' + p[1] + ' mniej, czyli ' + p[1] + ' ma więcej, więc dodajemy: ' + a.toFixed(1) + ' + ' + diff.toFixed(2) + ' = ' + H.fmt(b, 2) + ' zł (słowo «mniej» nie zawsze oznacza odejmowanie!).',
        { mode: 'fill', trap: 'Odwrócone porównanie: „mniej” oznacza dodawanie' });
    },
    function () { // T16 [陷阱] 單位不統一（元與角／升與毫升／米與厘米）
      var L = H.pick([1.45, 2.35, 1.85]), ml = H.pick([650, 750, 850]);
      var ans = H.rd(L + ml / 1000, 2);
      return H.mkQ(2, 'W butelce było ' + L + ' L soku, a mama dolała jeszcze ' + ml + ' mL. Ile «L» soku jest teraz w butelce?',
        H.fmt(ans, 2) + ' L', [H.fmt(H.rd(L + ml, 2), 2) + ' L', H.fmt(H.rd(L + ml / 100, 2), 2) + ' L', H.fmt(H.rd(L - ml / 1000, 2), 2) + ' L'],
        'Najpierw ujednolić jednostki: ' + ml + ' mL = ' + (ml / 1000) + ' L; razem ' + L + ' + ' + (ml / 1000) + ' = ' + H.fmt(ans, 2) + ' L.',
        { mode: 'fill', trap: 'Bezpośrednie dodanie L i mL bez przeliczenia' });
    },
    function () { // T17 [陷阱] 含括號小數加減混合
      var a = 20, b = H.pick([6.45, 7.85, 8.35]), c = H.pick([4.6, 5.4, 3.8]);
      var ans = H.rd(a - (b + c), 2);
      return H.mkQ(2, 'Oblicz: ' + a + ' − (' + b.toFixed(2) + ' + ' + c.toFixed(1) + ') =',
        H.fmt(ans, 2), [H.fmt(H.rd(a - b + c, 2), 2), H.fmt(H.rd(b + c, 2), 2), H.fmt(H.rd(ans + 1, 2), 2)],
        'Najpierw oblicz w nawiasach: ' + b.toFixed(2) + ' + ' + c.toFixed(2) + ' = ' + H.fmt(b + c, 2) + '; następnie obliczamy ' + a + '.00 − ' + H.fmt(b + c, 2) + ' = ' + H.fmt(ans, 2) + '。',
        { mode: 'fill', trap: 'Opuszczenie nawiasów bez zmiany znaku oraz pożyczanie z liczby całkowitej' });
    },
    function () { // T18 [陷阱] 看錯小數點／算錯一位反推正確答案
      var a = H.pick([4.5, 6.2, 7.8]), b = H.pick([2.35, 3.45]);
      var wrong = H.rd(a + b * 10, 1); // 把小數點看右移了一位
      var right = H.rd(a + b, 2);
      return H.mkQ(2, 'Zosia obliczała „ ' + a + ' + ' + b + '” pomylił się i w liczbie ' + b + ' miało przesuniętą kropkę dziesiętną o jedno miejsce w prawo, więc policzyła je jako ' + (b * 10).toFixed(1) + ' przy dodawaniu. O ile jej błędny wynik był większy od poprawnego?',
        H.fmt(H.rd(wrong - right, 2), 2), [H.fmt(right, 2), H.fmt(wrong, 2), H.fmt(H.rd(b * 10, 1), 1)],
        'Błędny wynik = ' + wrong + ', poprawny wynik = ' + right + '; większy o ' + wrong + ' − ' + right + ' = ' + H.fmt(H.rd(wrong - right, 2), 2) + '。',
        { mode: 'fill', trap: 'Błędnie odczytana kropka dziesiętna i różnica wyników' });
    },
    function () { // T19 [高階] 購物兩項並用優惠券減免，付 100 元找回（列式應用題）
      var name = H.pick(H.NAMES), p1 = H.pick([38.5, 42.8, 46.5]), p2 = H.pick([26.4, 29.6, 31.8]);
      var coupon = 10, paid = 100;
      var net = H.rd(p1 + p2 - coupon, 1), change = H.rd(paid - net, 1);
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) ' + name + ' kupił(a) w księgarni książkę za ' + p1.toFixed(1) + ' zł i piórnik za ' + p2.toFixed(1) + ' zł, a przy kasie użyła bonu na 10 zł (od łącznej kwoty odjęto 10 zł). Zapłaciła banknotem 100 zł. Ile reszty powinna otrzymać? (Zapisz działanie z nawiasami)',
        H.money(change), [H.money(net), H.money(H.rd(paid - p1 - p2, 1)), H.money(H.rd(change - coupon, 1))],
        'Zapis: 100 - (' + p1.toFixed(1) + ' + ' + p2.toFixed(1) + ' − 10) = 100 − ' + H.fmt(net, 1) + ' = ' + H.fmt(change, 1) + ' zł.',
        { mode: 'word', trap: 'Rabat z bonu i obliczanie reszty z nawiasami' });
    },
    function () { // T20 [高階] 連油桶稱重求淨油重與空桶重（經典港式奧數/名校題）
      var oil = H.pick([4.6, 5.2, 6.4]), empty = H.pick([0.85, 0.95, 1.15]);
      var full = H.rd(oil + empty, 2), half = H.rd(oil / 2 + empty, 2);
      return H.mkQ(3, '(Zadanie z zapisem działania) Puszka oleju z olejem waży razem ' + full.toFixed(2) + ' kg, a po zużyciu «połowy» oleju waży razem ' + half.toFixed(2) + ' kg. Ile kilogramów oleju arachidowego było pierwotnie w pojemniku? Ile waży pusty pojemnik?',
        'Olej arachidowy: ' + H.fmt(oil, 1) + ' kg, pusty pojemnik: ' + empty.toFixed(2) + ' kg',
        ['Olej arachidowy: ' + H.fmt(oil / 2, 1) + ' kg, pusty pojemnik: ' + empty.toFixed(2) + ' kg',
         'Olej arachidowy: ' + H.fmt(oil, 1) + ' kg, pusty pojemnik: ' + H.fmt(H.rd(full - oil / 2, 2), 2) + ' kg',
         'Olej arachidowy: ' + H.fmt(H.rd(full - empty * 2, 2), 2) + ' kg, pusty pojemnik: ' + empty.toFixed(2) + ' kg'],
        'Masa połowy oleju = ' + full.toFixed(2) + ' − ' + half.toFixed(2) + ' = ' + H.fmt(oil / 2, 1) + ' kg; masa całego oleju = ' + H.fmt(oil / 2, 1) + ' + ' + H.fmt(oil / 2, 1) + ' = ' + H.fmt(oil, 1) + ' kg; pusty pojemnik = ' + full.toFixed(2) + ' − ' + H.fmt(oil, 1) + ' = ' + empty.toFixed(2) + ' kg.',
        { mode: 'word', trap: 'Masa z pojemnikiem minus połowa oleju nie odejmuje masy pojemnika' });
    }
  ];

  // =========================================================================
  // 11. MATH-P4-11-PERIM：周界（一）：長方形、正方形與凹角平移（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-11-PERIM'] = [
    function () { // T01 長方形周界基本計算（附 SVG）
      var L = H.ri(9, 18), W = H.ri(4, 8), p = 2 * (L + W);
      return H.mkQ(1, 'Spójrz na rysunek i oblicz obwód tego prostokąta:',
        p + ' cm', [(L + W) + ' cm', (L * W) + ' cm', (2 * L + W) + ' cm'],
        'Obwód prostokąta = (długość + szerokość) × 2 = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形周界基本計算（附 SVG）
      var s = H.ri(6, 16), p = 4 * s;
      return H.mkQ(1, 'Spójrz na rysunek i oblicz obwód tego kwadratu:',
        p + ' cm', [(s * s) + ' cm', (s * 2) + ' cm', (s + 4) + ' cm'],
        'Obwód kwadratu = długość boku × 4 = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 已知正方形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Obwód kwadratowej chusteczki wynosi ' + p + ' cm. Ile centymetrów ma jej bok?',
        s + ' cm', [(p / 2) + ' cm', (p - 4) + ' cm', (s * s) + ' cm'],
        'Bok kwadratu = obwód ÷ 4 = ' + p + ' ÷ 4 = ' + s + ' cm.', { mode: 'fill' });
    },
    function () { // T04 已知長方形周界與長，反推闊（先除以 2！）
      var L = H.ri(11, 20), W = H.ri(5, 10), p = 2 * (L + W);
      return H.mkQ(1, 'Obwód prostokątnej ramki na obrazek wynosi ' + p + ' cm, a długość to ' + L + ' cm. Jaka jest jej szerokość w cm?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', (W * 2) + ' cm'],
        'Długość + szerokość = ' + p + ' ÷ 2 = ' + (L + W) + ' cm; szerokość = ' + (L + W) + ' − ' + L + ' = ' + W + ' cm (nie zapomnij podzielić przez 2!).', { mode: 'fill' });
    },
    function () { // T05 L 形凹角平移求周界（附 SVG）
      var L = H.ri(12, 20), W = H.ri(8, 14), p = 2 * (L + W);
      return H.mkQ(1, 'Spójrz na wielokąt w kształcie litery L (wszystkie kąty są proste). Oblicz jego obwód metodą przesunięcia boków:',
        p + ' cm', [(L + W) + ' cm', (p + 8) + ' cm', (L * W) + ' cm'],
        'Przesuwając poziomy i pionowy krótszy bok wcięcia na zewnątrz, otrzymujemy pełny prostokąt o długości ' + L + ' cm i szerokość ' + W + ' cm! Obwód = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, null, null, 'cm') });
    },
    function () { // T06 操場跑多圈（周界 × 圈數）
      var L = H.pick([60, 80, 100]), W = H.pick([40, 50]), laps = H.ri(3, 5);
      var p = 2 * (L + W), tot = p * laps;
      return H.mkQ(1, 'Prostokątne boisko do koszykówki ma długość ' + L + ' m i szerokość ' + W + ' m. Kacper przebiegł wzdłuż jego obwodu ' + laps + ' razy. Ile metrów przebiegł łącznie?',
        tot + ' m', [p + ' m', ((L + W) * laps) + ' m', (L * W * laps) + ' m'],
        'Obwód 1 okrążenia = (' + L + ' + ' + W + ') × 2 = ' + p + ' m; ' + laps + ' razy = ' + p + ' × ' + laps + ' = ' + tot + ' m.', { mode: 'fill' });
    },
    function () { // T07 兩倍關係長方形求周界
      var W = H.ri(5, 11), L = W * 2, p = 2 * (L + W);
      return H.mkQ(1, 'Prostokąt ma szerokość ' + W + ' cm, a jego długość jest 2 razy większa od szerokości. Ile centymetrów wynosi jego obwód?',
        p + ' cm', [(L + W) + ' cm', (W * 4) + ' cm', (L * W) + ' cm'],
        'Długość = ' + W + ' × 2 = ' + L + ' cm; obwód = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm.', { mode: 'fill' });
    },
    function () { // T08 三角形／不規則多邊形周界（各邊相加）
      var a = H.ri(7, 13), b = H.ri(8, 14), c = H.ri(9, 15), d = H.ri(6, 12);
      var p = a + b + c + d;
      return H.mkQ(1, 'Cztery boki nieregularnego czworokąta mają długości ' + a + ' cm, ' + b + ' cm, ' + c + ' cm i ' + d + ' cm. Ile cm wynosi jego obwód?',
        p + ' cm', [(p * 2) + ' cm', (p - d) + ' cm', (a + b + c) + ' cm'],
        'Dodajemy długości czterech zewnętrznych boków: ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T09 等邊多邊形周界（正六邊形／正五邊形）
      var sides = H.pick([5, 6, 8]), len = H.ri(6, 14), p = sides * len;
      var sName = sides === 5 ? 'pięciokąt foremny' : (sides === 6 ? 'sześciokąt foremny' : 'ośmiokąt foremny');
      return H.mkQ(1, 'Ile prostych boków ma figura: ' + sName + ' ma każdy bok długości ' + len + ' cm. Ile cm wynosi jego obwód?',
        p + ' cm', [(len * 4) + ' cm', (p + len) + ' cm', (len + sides) + ' cm'],
        sName + ' Mamy ' + sides + ' równych boków, obwód = ' + len + ' × ' + sides + ' = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T10 周界概念（封閉圖形外圍總長度）
      return H.mkQ(1, 'Które z poniższych zdań dotyczących pojęcia «obwodu» jest «prawdziwe»?',
        'Obwód to całkowita długość zewnętrznej linii zamkniętej figury płaskiej, mierzona w jednostkach długości (np. cm, m)',
        ['Obwód to wielkość powierzchni wewnątrz figury, mierzona w cm²', 'Prostokąt o większym obwodzie ma zawsze większe pole', 'Linie podziału wewnątrz figury również wlicza się do obwodu'],
        'Obwód to wyłącznie całkowita długość «najbardziej zewnętrznego» brzegu figury, wyrażona w cm lub m (nie w cm²), bez doliczania linii wewnętrznych.', { mode: 'mc' });
    },
    function () { // T11 給定長比闊多 X 求周界
      var W = H.ri(6, 12), d = H.ri(4, 9), L = W + d, p = 2 * (L + W);
      return H.mkQ(1, 'Prostokątne biurko ma szerokość ' + W + ' cm, a jego długość jest większa od szerokości o ' + d + ' cm. Jaki jest obwód blatu biurka w cm?',
        p + ' cm', [(2 * (W + d)) + ' cm', (L + W) + ' cm', (2 * (W + W - d)) + ' cm'],
        'Długość = ' + W + ' + ' + d + ' = ' + L + ' cm; obwód = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm。', { mode: 'fill' });
    },
    function () { // T12 兩個正方形並排拼成長方形求周界（少掉 2 條內邊！）
      var s = H.ri(5, 11), p = 6 * s;
      return H.mkQ(1, 'Dwa kwadraty o boku ' + s + ' cm ułożono obok siebie, tworząc duży prostokąt. Jaki jest obwód tego dużego prostokąta w cm?',
        p + ' cm', [(8 * s) + ' cm', (4 * s) + ' cm', (7 * s) + ' cm'],
        'Nowy prostokąt ma długość ' + (2 * s) + ' cm i szerokość ' + s + ' cm, obwód = (' + (2 * s) + ' + ' + s + ') × 2 = ' + p + ' cm (2 stykające się boki są wewnątrz i nie liczą się do obwodu!).', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 凹字形周界（必加回兩條垂直凹入邊！附 SVG）
      var L = H.ri(14, 20), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var p = 2 * (L + W) + 2 * nd;
      return H.mkQ(2, 'Spójrz na wielokąt w kształcie litery U (wszystkie kąty są proste) i oblicz jego obwód: (Uwaga na dwa pionowe boki wcięcia na górze!)',
        p + ' cm', [(2 * (L + W)) + ' cm', (2 * (L + W) + nd) + ' cm', (2 * (L + W) + 2 * nw) + ' cm'],
        'Obwód zewnętrznego prostokąta = (' + L + ' + ' + W + ') × 2 = ' + (2 * (L + W)) + ' cm; po przesunięciu poziomego dna wcięcia do góry zostają jeszcze 2 pionowe boki wcięcia o głębokości ' + nd + ' cm, więc całkowity obwód = ' + (2 * (L + W)) + ' + 2 × ' + nd + ' = ' + p + ' cm!',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm'), trap: 'Pominięcie dwóch boków wcięcia w obwodzie figury w kształcie U' });
    },
    function () { // T14 [陷阱] 靠牆圍長方形花圃（只圍 3 邊，最短籬笆長邊靠牆！）
      var L = H.ri(12, 20), W = H.ri(6, 10);
      var minFence = L + 2 * W;
      return H.mkQ(2, 'Ogrodnik ogrodził przy długiej ścianie prostokątną rabatę o długości ' + L + ' m i szerokość ' + W + ' m (strona przy ścianie nie wymaga siatki). Ile metrów siatki potrzeba co najmniej?',
        minFence + ' m', [(2 * (L + W)) + ' m', (2 * L + W) + ' m', (L + W) + ' m'],
        'Najoszczędniej jest ustawić dłuższy bok (' + L + ' m) przy ścianie: potrzeba co najmniej 1 długość + 2 szerokości = ' + L + ' + ' + W + ' × 2 = ' + minFence + ' m!',
        { mode: 'fill', trap: 'Ogrodzenie przy ścianie obejmuje tylko 3 boki (najoszczędniej dłuższym bokiem przy ścianie)' });
    },
    function () { // T15 [陷阱] 鐵線由長方形改摺成正方形（周界守恆！）
      var L = H.ri(10, 16), W = L - H.pick([4, 6, 8]);
      var p = 2 * (L + W), s = p / 4;
      return H.mkQ(2, 'Rozpleciono drut, który tworzył prostokąt o długości ' + L + ' cm i szerokość ' + W + ' cm, i ułożono z niego kwadrat. Jaka jest długość boku tego kwadratu w cm?',
        s + ' cm', [p + ' cm', (L + W) + ' cm', (s + 2) + ' cm'],
        'Całkowita długość drutu (obwód) się nie zmienia = (' + L + ' + ' + W + ') × 2 = ' + p + ' cm; bok kwadratu = ' + p + ' ÷ 4 = ' + s + ' cm。',
        { mode: 'fill', trap: 'Obwód nie zmienia się po ponownym ułożeniu' });
    },
    function () { // T16 [陷阱] 正方形角上剪去一個小正方形（周界不變！）
      var big = H.ri(12, 20), cut = H.ri(3, 5), p = 4 * big;
      return H.mkQ(2, 'Z rogu kwadratowej kartki o boku ' + big + ' cm wycięto mały kwadrat o boku ' + cut + ' cm. Jaki jest «obwód» pozostałej kartki w kształcie litery L w cm?',
        p + ' cm', [(p - 2 * cut) + ' cm', (p - 4 * cut) + ' cm', (p + 2 * cut) + ' cm'],
        'Po wycięciu małego kwadratu z rogu dwie nowe krawędzie wycięcia są równe dwóm odciętym krawędziom zewnętrznym; po przesunięciu obwód w ogóle się nie zmienia i nadal wynosi ' + big + ' × 4 = ' + p + ' cm!',
        { mode: 'fill', trap: 'Błędne przekonanie, że wycięcie rogu skraca obwód' });
    },
    function () { // T17 [陷阱] 單位不統一求周界（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([60, 75, 80]);
      var L_cm = Math.round(L_m * 100), p = 2 * (L_cm + W_cm);
      return H.mkQ(2, 'Prostokątna tablica ogłoszeń ma długość ' + L_m + ' m i szerokość ' + W_cm + ' cm. Wzdłuż całej ramy trzeba przykleić ozdobną taśmę. Ile «centymetrów» taśmy potrzeba?',
        p + ' cm', [Math.round(2 * (L_m + W_cm)) + ' cm', (L_cm + W_cm) + ' cm', (p / 100) + ' cm'],
        L_m + ' m = ' + L_cm + ' cm; obwód = (' + L_cm + ' + ' + W_cm + ') × 2 = ' + p + ' cm.',
        { mode: 'fill', trap: 'Brak przeliczenia metrów na centymetry przy obliczaniu obwodu' });
    },
    function () { // T18 [陷阱] 一張長方形對摺剪成兩個完全相同長方形，周界總和變化
      var L = H.ri(12, 20), W = H.ri(6, 10);
      return H.mkQ(2, 'Prostokątną kartkę o długości ' + L + ' cm i szerokość ' + W + ' cm rozcięto na pół wzdłuż linii środkowej równoległej do «szerokości», otrzymując dwa mniejsze prostokąty. O ile cm suma obwodów tych dwóch prostokątów jest większa od pierwotnego?',
        (2 * W) + ' cm', [W + ' cm', (2 * L) + ' cm', '0 cm'],
        'Jedno cięcie dodaje 2 nowe krawędzie o długości ' + W + ' cm, więc suma obwodów zwiększa się o ' + W + ' × 2 = ' + (2 * W) + ' cm!',
        { mode: 'fill', trap: 'Rozcięcie dodaje długość dwóch krawędzi cięcia' });
    },
    function () { // T19 [高階] 長方形剪出最大正方形，求餘下長方形的周界（列式應用題）
      var L = H.ri(16, 24), W = H.ri(9, 13);
      var remL = W, remW = L - W;
      var remP = 2 * (remL + remW); // 奇妙規律：2*(W + L - W) = 2L！
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) Z prostokątnego kartonu o długości ' + L + ' cm i szerokość ' + W + ' cm wycięto największy możliwy kwadrat. Oblicz obwód pozostałego małego prostokąta w cm.',
        remP + ' cm', [(4 * W) + ' cm', (2 * (L + W) - 4 * W) + ' cm', (remL + remW) + ' cm'],
        'Bok największego kwadratu = ' + W + ' cm; boki pozostałego małego prostokąta to ' + W + ' cm oraz (' + L + ' − ' + W + ') = ' + remW + ' cm; obwód = (' + W + ' + ' + remW + ') × 2 = ' + remP + ' cm。',
        { mode: 'word', trap: 'Obwodu pozostałego prostokąta nie można obliczyć, odejmując mały obwód od dużego' });
    },
    function () { // T20 [高階] 3 個小長方形拼大正方形反推周界
      var w = H.ri(3, 6), L = w * 3, bigP = 4 * L, smallP = 2 * (L + w);
      return H.mkQ(3, '(Zadanie na myślenie) Z 3 jednakowych małych prostokątów (długość ' + L + ' cm i szerokość ' + w + ' cm) ułożonych obok siebie utworzono duży kwadrat. O ile cm różni się obwód każdego małego prostokąta od obwodu utworzonego dużego kwadratu?',
        (bigP - smallP) + ' cm', [bigP + ' cm', smallP + ' cm', (3 * smallP - bigP) + ' cm'],
        'Bok dużego kwadratu = ' + L + ' cm, obwód = ' + L + ' × 4 = ' + bigP + ' cm; obwód małego prostokąta = (' + L + ' + ' + w + ') × 2 = ' + smallP + ' cm; różnica = ' + bigP + ' − ' + smallP + ' = ' + (bigP - smallP) + ' cm。',
        { mode: 'word', trap: 'Zależność wymiarów w układance i porównanie obwodów' });
    }
  ];

  // =========================================================================
  // 12. MATH-P4-12-AREA1：面積（一）：cm²、m² 與長正方形面積逆算（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-12-AREA1'] = [
    function () { // T01 長方形面積基本計算（附 SVG）
      var L = H.ri(8, 17), W = H.ri(4, 9), area = L * W;
      return H.mkQ(1, 'Spójrz na rysunek i oblicz pole tego prostokąta:',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (L + W) + ' cm²', (area + L) + ' cm²'],
        'Pole prostokąta = długość × szerokość = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.rect(L, W, 'cm') });
    },
    function () { // T02 正方形面積基本計算（附 SVG）
      var s = H.ri(5, 14), area = s * s;
      return H.mkQ(1, 'Spójrz na rysunek i oblicz pole tego kwadratu:',
        area + ' cm²', [(4 * s) + ' cm²', (2 * s) + ' cm²', (area + s) + ' cm²'],
        'Pole kwadratu = bok × bok = ' + s + ' × ' + s + ' = ' + area + ' cm² (nie mnóż przez 4!).',
        { mode: 'fill', svg: H.SVG4.rect(s, s, 'cm') });
    },
    function () { // T03 選擇合適的面積單位（cm² 或 m²）
      var pack = H.pick([
        ['powierzchnia podłogi w klasie', 'metr kwadratowy (m²)', 'centymetr kwadratowy (cm²)', 'metr (m)', 'centymetr (cm)'],
        ['powierzchnia karty miejskiej', 'centymetr kwadratowy (cm²)', 'metr kwadratowy (m²)', 'centymetr (cm)', 'metr (m)'],
        ['powierzchnia boiska do koszykówki', 'metr kwadratowy (m²)', 'centymetr kwadratowy (cm²)', 'metr (m)', 'kilometr (km)'],
        ['powierzchnia okładki zeszytu ćwiczeń do matematyki', 'centymetr kwadratowy (cm²)', 'metr kwadratowy (m²)', 'centymetr (cm)', 'milimetr (mm)']
      ]);
      return H.mkQ(1, 'Do pomiaru cechy „ ' + pack[0] + ' » – która jednostka jest najbardziej odpowiednia?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Do dużych powierzchni (pokój/boisko) używamy metrów kwadratowych (m²); do kart i okładek książek – centymetrów kwadratowych (cm²).', { mode: 'mc' });
    },
    function () { // T04 已知長方形面積和長，反推闊
      var L = H.ri(8, 16), W = H.ri(4, 10), area = L * W;
      return H.mkQ(1, 'Pole prostokątnego plakatu wynosi ' + area + ' cm², a jego długość to ' + L + ' cm. Jaka jest jej szerokość w cm?',
        W + ' cm', [(area - L) + ' cm', (W * 2) + ' cm', (area / 2 - L) + ' cm'],
        'Szerokość = pole ÷ długość = ' + area + ' ÷ ' + L + ' = ' + W + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知正方形面積反推邊長（常見平方數）
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s;
      return H.mkQ(1, 'Pole kwadratowej płytki podłogowej wynosi ' + area + ' cm². Ile centymetrów ma jej bok?',
        s + ' cm', [(area / 4) + ' cm', (area / 2) + ' cm', (s + 1) + ' cm'],
        'Ponieważ ' + s + ' × ' + s + ' = ' + area + ', więc długość boku wynosi ' + s + ' cm (nie dziel pola przez 4!).', { mode: 'fill' });
    },
    function () { // T06 平方米計算（課室／草地）
      var L = H.ri(9, 16), W = H.ri(6, 9), area = L * W;
      return H.mkQ(1, 'Prostokątna pracownia komputerowa ma długość ' + L + ' m i szerokość ' + W + ' m. Ile metrów kwadratowych wynosi powierzchnia jej podłogi?',
        area + ' m²', [(2 * (L + W)) + ' m²', (area + L) + ' m²', (area - W) + ' m²'],
        'Pole = ' + L + ' × ' + W + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T07 數格仔面積（每個方格邊長 1 cm）
      var cnt = H.ri(14, 29);
      return H.mkQ(1, 'Na kartce w kratkę, gdzie każda kratka ma pole 1 cm², wzór zajmuje ' + cnt + ' pełnych kratek i 4 połowy kratki. Jakie jest pole tego wzoru w cm²?',
        (cnt + 2) + ' cm²', [(cnt + 4) + ' cm²', cnt + ' cm²', (cnt + 8) + ' cm²'],
        '4 połowy kratki tworzą 2 pełne kratki, łączne pole = ' + cnt + ' + 2 = ' + (cnt + 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 邊長倍數長方形求面積
      var W = H.ri(4, 9), L = W * 3, area = L * W;
      return H.mkQ(1, 'Prostokąt ma szerokość ' + W + ' cm, a długość jest 3 razy większa od szerokości. Jakie jest jego pole w cm²?',
        area + ' cm²', [(2 * (L + W)) + ' cm²', (W * 3) + ' cm²', (W * W) + ' cm²'],
        'Długość = ' + W + ' × 3 = ' + L + ' cm; pole = ' + L + ' × ' + W + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 兩塊相同長方形拼合面積
      var L = H.ri(7, 12), W = H.ri(4, 7), tot = 2 * L * W;
      return H.mkQ(1, '2 prostokątne naklejki o długości ' + L + ' cm i szerokość ' + W + ' cm ułożono obok siebie bez nakładania. Jakie jest ich łączne pole w cm²?',
        tot + ' cm²', [(L * W) + ' cm²', (tot * 2) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Ponieważ pola się nie nakładają, po prostu je dodajemy: ' + (L * W) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 鋪地毯／油漆收費計算
      var L = H.ri(6, 10), W = H.ri(4, 7), rate = H.pick([40, 50, 60]);
      var area = L * W, cost = area * rate;
      return H.mkQ(1, 'Salon ma długość ' + L + ' m i szerokość ' + W + ' m. Ułożenie drewnianej podłogi kosztuje za każdy metr kwadratowy ' + rate + ' dol. Ile dolarów trzeba zapłacić razem?',
        cost + ' zł', [(2 * (L + W) * rate) + ' zł', (area + rate) + ' zł', (cost + rate) + ' zł'],
        'Pole = ' + L + ' × ' + W + ' = ' + area + ' m²; koszt = ' + area + ' × ' + rate + ' = ' + cost + ' zł.', { mode: 'fill' });
    },
    function () { // T11 比較正方形與長方形面積
      var s = 8, L = 10, W = 6; // 64 vs 60 (same perimeter 32!)
      return H.mkQ(1, 'Kwadrat o boku 8 cm i prostokąt o długości 10 cm oraz szerokości 6 cm mają taki sam obwód (po 32 cm). Która figura ma większe pole i o ile cm²?',
        'Kwadrat ma większe pole o 4 cm²', ['Prostokąt ma większe pole o 4 cm²', 'Oba pola są równe', 'Kwadrat ma większe pole o 8 cm²'],
        'Pole kwadratu = 8 × 8 = 64 cm²; pole prostokąta = 10 × 6 = 60 cm²; przy równym obwodzie kwadrat ma największe pole (większe o 4 cm²).', { mode: 'mc' });
    },
    function () { // T12 正方形邊長擴大 2 倍面積變幾倍
      var k = H.pick([2, 3]);
      return H.mkQ(1, 'Bok kwadratu powiększono ' + k + ' razy. Ile razy większe będzie jego pole w porównaniu do pierwotnego?',
        (k * k) + ' razy', [k + ' razy', (k * 4) + ' razy', (k * 2) + ' razy'],
        'Nowe pole = (' + k + 'a) × (' + k + 'a) = ' + (k * k) + ' a², czyli będzie większe ' + (k * k) + ' razy!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 平方米 ＝ 10,000 平方厘米（萬倍進率大陷阱！）
      var m2 = H.ri(2, 6);
      return H.mkQ(2, m2 + ' metrów kwadratowych (' + m2 + ' m²) to ile centymetrów kwadratowych (cm²)? (Uwaga: przelicznik to nie 100!)',
        (m2 * 10000).toLocaleString('en-US') + ' cm²',
        [(m2 * 100).toLocaleString('en-US') + ' cm²', (m2 * 1000).toLocaleString('en-US') + ' cm²', (m2 * 100000).toLocaleString('en-US') + ' cm²'],
        '1 m = 100 cm, więc 1 m² = 100 × 100 = 10 000 cm²; ' + m2 + ' m² = ' + (m2 * 10000).toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Błędne przyjęcie, że 1 m² to 100 cm²' });
    },
    function () { // T14 [陷阱] 周界反推面積（高年級必考陷阱！）
      var s = H.ri(6, 13), p = 4 * s, area = s * s;
      return H.mkQ(2, '«Obwód» kwadratowej rabaty kwiatowej wynosi ' + p + ' m. Ile metrów kwadratowych wynosi jej «pole»?',
        area + ' m²', [(p * p) + ' m²', (p * 4) + ' m²', (s * 2) + ' m²'],
        'Najpierw z obwodu obliczamy bok = ' + p + ' ÷ 4 = ' + s + ' m; następnie obliczamy pole = ' + s + ' × ' + s + ' = ' + area + ' m²。',
        { mode: 'fill', trap: 'Obliczanie pola kwadratu z obwodu' });
    },
    function () { // T15 [陷阱] 已知長方形周界與長，反推闊再求面積
      var L = H.ri(11, 18), W = H.ri(5, 9), p = 2 * (L + W), area = L * W;
      return H.mkQ(2, 'Obwód prostokąta wynosi ' + p + ' cm, a długość to ' + L + ' cm. Jakie ma pole w cm²?',
        area + ' cm²', [(L * (p - L)) + ' cm²', (L * (p - 2 * L)) + ' cm²', p + ' cm²'],
        'Szerokość = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm; pole = ' + L + ' × ' + W + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Wyznaczanie szerokości z obwodu prostokąta bez dzielenia przez 2 przed obliczeniem pola' });
    },
    function () { // T16 [陷阱] 面積反推正方形周界
      var s = H.pick([6, 7, 8, 9, 11, 12]), area = s * s, p = 4 * s;
      return H.mkQ(2, 'Pole kwadratowej kartki papieru wynosi ' + area + ' cm². Ile centymetrów wynosi jej „obwód”?',
        p + ' cm', [s + ' cm', (area / 2) + ' cm', (area) + ' cm'],
        'Najpierw z ' + s + ' × ' + s + ' = ' + area + ' oblicz długość boku: ' + s + ' cm; obwód = ' + s + ' × 4 = ' + p + ' cm.',
        { mode: 'fill', trap: 'Wyznaczanie obwodu na podstawie pola' });
    },
    function () { // T17 [陷阱] 單位不統一求面積（米與厘米混用）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(L_m * 100) * W_cm;
      return H.mkQ(2, 'Prostokątny stół ma długość ' + L_m + ' m i szerokość ' + W_cm + ' cm. Ile centymetrów kwadratowych wynosi pole blatu stołu?',
        areaCm2.toLocaleString('en-US') + ' cm²',
        [Math.round(L_m * W_cm) + ' cm²', (areaCm2 / 10).toLocaleString('en-US') + ' cm²', (areaCm2 * 10).toLocaleString('en-US') + ' cm²'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' cm; pole = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' = ' + areaCm2.toLocaleString('en-US') + ' cm²。',
        { mode: 'mc', trap: 'Obliczanie pola bez ujednolicenia metrów i centymetrów' });
    },
    function () { // T18 [陷阱] 從長方形剪出最大正方形，求餘下部分面積
      var L = H.ri(14, 22), W = H.ri(7, 12);
      var sq = W * W, rem = L * W - sq;
      return H.mkQ(2, 'Z prostokątnej kartki o długości ' + L + ' cm i szerokość ' + W + ' cm wycięto największy możliwy kwadrat. Jakie jest pole pozostałego papieru w cm²?',
        rem + ' cm²', [sq + ' cm²', (L * W) + ' cm²', ((L - W) * (L - W)) + ' cm²'],
        'Bok największego kwadratu = szerokość ' + W + ' cm; pozostałe pole = ' + L + ' × ' + W + ' − ' + W + ' × ' + W + ' = (' + L + ' − ' + W + ') × ' + W + ' = ' + rem + ' cm²。',
        { mode: 'fill', trap: 'Wycinanie największego kwadratu i obliczanie pozostałego pola' });
    },
    function () { // T19 [高階] 鋪方磚所需塊數（米化厘米再計算！列式應用題）
      var L_m = H.pick([4, 5, 6]), W_m = H.pick([3, 4]), tileCm = H.pick([20, 25, 50]);
      var tiles = ((L_m * 100) / tileCm) * ((W_m * 100) / tileCm);
      return H.mkQ(3, '(Zadanie z obliczeniami) Prostokątna kuchnia ma długość ' + L_m + ' m i szerokość ' + W_m + ' m. Podłogę należy wyłożyć kwadratowymi płytkami o boku ' + tileCm + ' cm. Ile płytek potrzeba łącznie do wyłożenia całej podłogi?',
        tiles + ' ciastek', [(L_m * W_m) + ' ciastek', (tiles / 100) + ' ciastek', Math.round((L_m * W_m * 100) / tileCm) + ' ciastek'],
        'Najpierw ujednolicamy jednostki: na długości ' + (L_m * 100) + ' cm mieści się ' + ((L_m * 100) / tileCm) + ' płytek, na szerokości ' + (W_m * 100) + ' cm mieści się ' + ((W_m * 100) / tileCm) + ' płytek; łącznie potrzeba ' + ((L_m * 100) / tileCm) + ' × ' + ((W_m * 100) / tileCm) + ' = ' + tiles + ' ciastek.',
        { mode: 'word', trap: 'Zamiana jednostek przy układaniu płytek (1 m² = 10 000 cm²)' });
    },
    function () { // T20 [高階] 靠牆用 24 米籬笆圍最大面積（正方形 vs 長方形思考題）
      var len = H.pick([20, 24, 28, 32]);
      // 獨立四邊圍成最大面積長方形（邊長整數）：正方形 s = len/4
      var s = len / 4, maxA = s * s;
      return H.mkQ(3, '(Zadanie na myślenie) Ogrodnik ma ogrodzenie o długości ' + len + ' m i chce nim ogrodzić prostokątny (w tym kwadratowy) klomb o bokach wyrażonych w pełnych metrach. Jakie maksymalne pole w metrach kwadratowych może mieć ten klomb?',
        maxA + ' metrów kwadratowych', [(len * len) + ' metrów kwadratowych', ((s + 1) * (s - 1)) + ' metrów kwadratowych', ((s + 2) * (s - 2)) + ' metrów kwadratowych'],
        'Obwód jest stały i wynosi ' + len + ' m, więc długość + szerokość = ' + (len / 2) + ' m; im bliższe są te dwie liczby, tym większy jest ich iloczyn, więc gdy długość = szerokość = ' + s + ' m (kwadrat), pole jest największe: ' + s + ' × ' + s + ' = ' + maxA + ' metrów kwadratowych!',
        { mode: 'word', trap: 'Przy równym obwodzie największe pole ma kwadrat' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P4 = B.P4 || {};

  // =========================================================================
  // 13. MATH-P4-13-AREA2：分割法與填補法求多邊形面積（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-13-AREA2'] = [
    function () { // T01 L 形面積（分割／填補法，附 SVG）
      var L = H.ri(12, 18), W = H.ri(9, 13), topW = H.ri(5, 8), rightH = H.ri(4, 6);
      var area = L * W - (L - topW) * (W - rightH);
      return H.mkQ(1, 'Spójrz na wielokąt w kształcie litery L na rysunku (wszystkie kąty są proste) i oblicz jego pole:',
        area + ' cm²', [(L * W) + ' cm²', (topW * W + L * rightH) + ' cm²', (2 * (L + W)) + ' cm²'],
        'Metoda dopełniania: duży prostokąt ' + L + ' × ' + W + ' = ' + (L * W) + ' cm², minus wycięcie w prawym górnym rogu (' + L + '−' + topW + ') × (' + W + '−' + rightH + ') = ' + ((L - topW) * (W - rightH)) + ' cm², co daje ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.lShape(L, W, topW, rightH, 'cm') });
    },
    function () { // T02 凹字形面積（填補法，附 SVG）
      var L = H.ri(14, 20), W = H.ri(9, 13), nw = H.ri(4, 6), nd = H.ri(3, 5);
      var area = L * W - nw * nd;
      return H.mkQ(1, 'Spójrz na wklęsłą figurę na rysunku (wszystkie kąty są proste) i oblicz jej pole:',
        area + ' cm²', [(L * W) + ' cm²', (L * W + nw * nd) + ' cm²', (2 * (L + W) + 2 * nd) + ' cm²'],
        'Metoda dopełniania: prostokąt zewnętrzny ' + L + ' × ' + W + ' - wycięcie ' + nw + ' × ' + nd + ' = ' + (L * W) + ' − ' + (nw * nd) + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG4.uShape(L, W, nw, nd, 'cm') });
    },
    function () { // T03 回字形相框面積（大長方形減小長方形）
      var L = H.ri(14, 20), W = H.ri(10, 14), inL = H.ri(8, 11), inW = H.ri(5, 7);
      var area = L * W - inL * inW;
      return H.mkQ(1, 'Prostokątna drewniana ramka na zdjęcie ma długość zewnętrzną ' + L + ' cm i szerokość zewnętrzną ' + W + ' cm. W środku wycięto prostokątny otwór na zdjęcie o długości ' + inL + ' cm i szerokość ' + inW + ' cm. Jakie jest pole drewnianej ramki w cm²?',
        area + ' cm²', [(L * W) + ' cm²', (inL * inW) + ' cm²', (L * W + inL * inW) + ' cm²'],
        'Pole ramki = ' + L + ' × ' + W + ' − ' + inL + ' × ' + inW + ' = ' + (L * W) + ' − ' + (inL * inW) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T04 T 字形面積（上下兩長方形相加）
      var topL = H.ri(12, 18), topW = H.ri(3, 5), stemW = H.ri(4, 6), stemH = H.ri(6, 10);
      var area = topL * topW + stemW * stemH;
      return H.mkQ(1, 'Znak informacyjny w kształcie litery „T” składa się z górnej poziomej deski o długości ' + topL + ' cm i wysokości ' + topW + ' cm oraz dolnego pionowego słupka o szerokości ' + stemW + ' cm i wysokości ' + stemH + ' cm, połączonych bez nakładania się. Jakie jest łączne pole w cm²?',
        area + ' cm²', [(topL * (topW + stemH)) + ' cm²', (topL * topW) + ' cm²', (area + stemW * topW) + ' cm²'],
        'Metoda podziału: pozioma deska ' + (topL * topW) + ' + pionowy słupek ' + (stemW * stemH) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T05 凸字形面積（兩長方形無重疊拼合）
      var botL = H.ri(12, 18), botH = H.ri(5, 8), topS = H.ri(4, 6);
      var area = botL * botH + topS * topS;
      return H.mkQ(1, 'Podest w kształcie odwróconej litery „T” składa się z dolnego prostokąta o długości ' + botL + ' m i szerokość ' + botH + ' m oraz wystającego u góry kwadratu o boku ' + topS + ' m. Jakie jest łączne pole w metrach kwadratowych?',
        area + ' m²', [(botL * (botH + topS)) + ' m²', (botL * botH - topS * topS) + ' m²', (area + topS) + ' m²'],
        'Metoda podziału: ' + botL + ' × ' + botH + ' + ' + topS + ' × ' + topS + ' = ' + (botL * botH) + ' + ' + (topS * topS) + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T06 兩個大小不同正方形並排拼合面積
      var s1 = H.ri(7, 12), s2 = H.ri(4, 6), area = s1 * s1 + s2 * s2;
      return H.mkQ(1, 'Dwa kwadraty o bokach ' + s1 + ' cm oraz ' + s2 + ' cm ułożono obok siebie (bez nakładania się). Jakie jest ich łączne pole w cm²?',
        area + ' cm²', [((s1 + s2) * (s1 + s2)) + ' cm²', (s1 * s1 - s2 * s2) + ' cm²', ((s1 + s2) * s1) + ' cm²'],
        'Łączne pole = ' + s1 + ' × ' + s1 + ' + ' + s2 + ' × ' + s2 + ' = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 三級實心階梯形面積
      var w = H.ri(3, 5), h1 = H.ri(2, 4);
      var area = w * h1 + w * (2 * h1) + w * (3 * h1);
      return H.mkQ(1, 'Widok z boku trzypoziomowych schodów: każdy stopień ma szerokość ' + w + ' cm, a wysokości kolejnych trzech stopni wynoszą ' + h1 + ' cm, ' + (2 * h1) + ' cm i ' + (3 * h1) + ' cm. Jakie jest ich łączne pole w cm²?',
        area + ' cm²', [(3 * w * 3 * h1) + ' cm²', (w * 3 * h1) + ' cm²', (area + w * h1) + ' cm²'],
        'Podział pionowy na trzy prostokąty i dodanie pól: ' + (w * h1) + ' + ' + (w * 2 * h1) + ' + ' + (w * 3 * h1) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 大正方形四個角各剪去一個小正方形
      var big = H.ri(12, 18), cut = H.ri(2, 4);
      var area = big * big - 4 * cut * cut;
      return H.mkQ(1, 'Z rogu kwadratowej kartki o boku ' + big + ' cm wycięto w każdym z czterech rogów mały kwadrat o boku ' + cut + ' cm. Jakie jest pole pozostałego kartonu w kształcie krzyża w cm²?',
        area + ' cm²', [(big * big - cut * cut) + ' cm²', (big * big) + ' cm²', ((big - 2 * cut) * (big - 2 * cut)) + ' cm²'],
        'Metoda dopełniania: ' + big + ' × ' + big + ' − 4 × (' + cut + ' × ' + cut + ') = ' + (big * big) + ' − ' + (4 * cut * cut) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 長方形草地中央有正方形魚池（求草地面積）
      var L = H.ri(15, 22), W = H.ri(10, 14), pool = H.ri(4, 6);
      var area = L * W - pool * pool;
      return H.mkQ(1, 'Prostokątny park o długości ' + L + ' m i szerokość ' + W + ' m ma pośrodku kwadratowy staw rybny o boku ' + pool + ' m, a reszta jest pokryta trawą. Jakie jest pole trawnika w metrach kwadratowych?',
        area + ' m²', [(L * W) + ' m²', (L * W + pool * pool) + ' m²', (area + pool) + ' m²'],
        'Pole trawnika = ' + L + ' × ' + W + ' − ' + pool + ' × ' + pool + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T10 H 字形面積（填補上下兩缺口）
      var L = H.ri(12, 16), W = H.ri(10, 14), nw = H.ri(4, 6), nd = H.ri(3, 4);
      var area = L * W - 2 * nw * nd;
      return H.mkQ(1, 'Symetryczna tabliczka w kształcie litery „H” ma długość zewnętrzną ' + L + ' cm i wysokości ' + W + ' cm; pośrodku u góry i u dołu znajduje się prostokątne wycięcie o szerokości ' + nw + ' cm i głębokości ' + nd + ' cm. Jakie jest pole tabliczki w cm²?',
        area + ' cm²', [(L * W - nw * nd) + ' cm²', (L * W) + ' cm²', (area - nw) + ' cm²'],
        'Metoda dopełniania: ' + L + ' × ' + W + ' − 2 × (' + nw + ' × ' + nd + ') = ' + (L * W) + ' − ' + (2 * nw * nd) + ' = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 分割法與填補法概念比較
      return H.mkQ(1, 'Gdy obliczamy pole tego samego wielokąta w kształcie litery L „metodą podziału” i „metodą dopełniania”, która metoda daje większy wynik?',
        'Obie metody dają dokładnie takie samo pole', ['Metoda podziału daje większe pole', 'Metoda dopełniania daje większe pole', 'Zależy to od wielkości figury'],
        'Niezależnie od tego, czy dzielimy i dodajemy, czy dopełniamy i odejmujemy, mierzymy ten sam wielokąt, więc końcowe pole zawsze będzie równe!', { mode: 'mc' });
    },
    function () { // T12 五個相同正方形拼成十字形
      var s = H.ri(4, 9), area = 5 * s * s;
      return H.mkQ(1, 'Symetryczny znak krzyża składa się z 5 kwadratów o boku ' + s + ' cm ułożonych bez nakładania się. Jakie jest jego łączne pole w cm²?',
        area + ' cm²', [(4 * s * s) + ' cm²', (9 * s * s) + ' cm²', (12 * s) + ' cm²'],
        'Łączne pole = 5 × (' + s + ' × ' + s + ') = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 十字形小路貫穿草地（重疊中心正方形只減 1 次！）
      var L = H.ri(16, 24), W = H.ri(10, 14), rw = H.ri(2, 3);
      var grass = (L - rw) * (W - rw);
      var wrong = L * W - L * rw - W * rw;
      return H.mkQ(2, 'Prostokątny trawnik o długości ' + L + ' m i szerokość ' + W + ' m ma pośrodku jedną ścieżkę poziomą i jedną pionową w kształcie krzyża, każdą o szerokości ' + rw + ' m. Jakie jest łączne pole pozostałego trawnika w metrach kwadratowych? (Uważaj, aby nie odjąć skrzyżowania dwa razy!)',
        grass + ' m²', [wrong + ' m²', (L * W - L * rw) + ' m²', (L * W - rw * rw) + ' m²'],
        'Przesuwając ścieżki na krawędź, trawnik tworzy prostokąt o długości (' + L + '−' + rw + ') m i szerokości (' + W + '−' + rw + ') m: ' + (L - rw) + ' × ' + (W - rw) + ' = ' + grass + ' m² (gdyby odjąć obie ścieżki wprost, skrzyżowanie zostałoby odjęte o jeden raz za dużo!).',
        { mode: 'fill', trap: 'Skrzyżowania ścieżek nie wolno odejmować dwa razy' });
    },
    function () { // T14 [陷阱] 均勻邊框外包（相框外圍闊 d，外長要加 2d！）
      var inL = H.ri(10, 16), inW = H.ri(6, 10), d = H.ri(2, 3);
      var outL = inL + 2 * d, outW = inW + 2 * d;
      var border = outL * outW - inL * inW;
      return H.mkQ(2, 'Prostokątny park o długości ' + inL + ' m i szerokość ' + inW + ' m jest otoczony ze wszystkich stron ścieżką żwirową o jednakowej szerokości ' + d + ' m. Jakie jest pole tej ścieżki żwirowej w metrach kwadratowych?',
        border + ' m²', [((inL + d) * (inW + d) - inL * inW) + ' m²', (outL * outW) + ' m²', (2 * (inL + inW) * d) + ' m²'],
        'Po lewej, prawej, u góry i u dołu dodajemy po ' + d + ' m: długość zewnętrzna = ' + inL + '+2×' + d + ' = ' + outL + ' m, szerokość zewnętrzna = ' + inW + '+2×' + d + ' = ' + outW + ' m; ścieżka żwirowa = ' + outL + '×' + outW + ' − ' + inL + '×' + inW + ' = ' + border + ' m² (nie wolno dodać tylko 1 raz ' + d + '!)。',
        { mode: 'fill', trap: 'Do długości i szerokości zewnętrznej ścieżki należy dodać podwojoną szerokość' });
    },
    function () { // T15 [陷阱] 兩張長方形紙重疊（求總覆蓋面積，只減 1 次重疊）
      var L1 = H.ri(10, 14), W1 = H.ri(6, 8), L2 = H.ri(8, 12), W2 = H.ri(5, 7), ov = H.ri(12, 20);
      var cov = L1 * W1 + L2 * W2 - ov;
      return H.mkQ(2, 'Dwa prostokątne kartony o polach ' + (L1 * W1) + ' cm² oraz ' + (L2 * W2) + ' cm² położono płasko na stole tak, że częściowo na siebie nachodzą; pole części wspólnej wynosi ' + ov + ' cm². Jakie łączne pole stołu jest przykryte w cm²?',
        cov + ' cm²', [(L1 * W1 + L2 * W2) + ' cm²', (L1 * W1 + L2 * W2 - 2 * ov) + ' cm²', (L1 * W1 + L2 * W2 + ov) + ' cm²'],
        'Przykryte pole = suma pól obu kartonów - pole części wspólnej = ' + (L1 * W1) + ' + ' + (L2 * W2) + ' − ' + ov + ' = ' + cov + ' cm²。',
        { mode: 'fill', trap: 'Przy przykrytym polu odejmujemy część wspólną tylko 1 raz' });
    },
    function () { // T16 [陷阱] 兩張卡紙重疊問「非重疊部分總面積」（要減 2 次！）
      var a1 = H.ri(50, 80), a2 = H.ri(40, 70), ov = H.ri(10, 20);
      var nonOv = a1 + a2 - 2 * ov;
      return H.mkQ(2, 'Kontynuacja nakładania: dwa kartony A i B mają pola odpowiednio ' + a1 + ' cm² oraz ' + a2 + ' cm², a pole części wspólnej wynosi ' + ov + ' cm². Jakie jest łączne pole pojedynczych warstw obu kartonów, które „nie nachodzą na siebie”, w cm²?',
        nonOv + ' cm²', [(a1 + a2 - ov) + ' cm²', (a1 + a2) + ' cm²', (a1 - ov) + ' cm²'],
        'Pojedyncza warstwa A = ' + a1 + '−' + ov + ', pojedyncza warstwa B = ' + a2 + '−' + ov + ', łącznie = ' + a1 + ' + ' + a2 + ' − 2 × ' + ov + ' = ' + nonOv + ' cm² (pytając o nienachodzące się pojedyncze warstwy, trzeba odjąć 2 razy!).',
        { mode: 'fill', trap: 'Przy polu pojedynczych nienachodzących warstw należy odjąć część wspólną 2 razy' });
    },
    function () { // T17 [陷阱] L 形已知總面積反推未知邊長
      var L = H.ri(14, 18), W = H.ri(10, 12), topW = H.ri(5, 7), rightH = H.ri(4, 6);
      var area = topW * W + (L - topW) * rightH;
      return H.mkQ(2, 'Pokój w kształcie litery L składa się z lewego prostokąta (szerokość ' + topW + ' m, wysokość ' + W + ' m) oraz prawej wystającej części (długość ' + (L - topW) + ' m, wysokość y m). Wiadomo, że łączne pole całego pokoju wynosi ' + area + ' metrów kwadratowych. Oblicz wysokość prawej części y:',
        rightH + ' m', [(W - rightH) + ' m', (rightH + 2) + ' m', Math.round(area / L) + ' m'],
        'Pole lewej części = ' + topW + ' × ' + W + ' = ' + (topW * W) + ' m²; pole prawej części = ' + area + ' − ' + (topW * W) + ' = ' + (area - topW * W) + ' m²；y = ' + (area - topW * W) + ' ÷ ' + (L - topW) + ' = ' + rightH + ' m.',
        { mode: 'fill', trap: 'Wyznaczanie brakującej długości boku z pola figury złożonej' });
    },
    function () { // T18 [陷阱] 牆壁開窗油漆面積（減去門與窗！）
      var wallL = H.ri(6, 9), wallH = H.ri(3, 4), doorA = 2, winA = 3;
      var paintA = wallL * wallH - doorA - winA;
      return H.mkQ(2, 'Prostokątna ściana ma długość ' + wallL + ' m, wysokość ' + wallH + ' m. Na ścianie znajdują się drzwi o polu ' + doorA + ' m² oraz okno o polu ' + winA + ' m² (drzwi i okna nie wymagają malowania). Jakie jest pole ściany do pomalowania w metrach kwadratowych?',
        paintA + ' m²', [(wallL * wallH) + ' m²', (wallL * wallH - doorA) + ' m²', (wallL * wallH + doorA + winA) + ' m²'],
        'Pole do pomalowania = ' + wallL + ' × ' + wallH + ' − ' + doorA + ' − ' + winA + ' = ' + paintA + ' m²。',
        { mode: 'fill', trap: 'Od rzeczywistej powierzchni malowania należy odjąć drzwi i okna' });
    },
    function () { // T19 [高階] L 形同時求面積與周界並比較費用（列式應用題）
      var L = 16, W = 12, topW = 6, rightH = 5;
      var area = L * W - (L - topW) * (W - rightH); // 192 - 70 = 122
      var rate = H.pick([20, 25, 30]), cost = area * rate;
      return H.mkQ(3, '(Zadanie z obliczeniami) Spójrz na plan świetlicy osiedlowej w kształcie litery L na rysunku (jednostki zmieniono na metry). Całą salę trzeba wyłożyć wykładziną antypoślizgową, której cena za metr kwadratowy wynosi ' + rate + ' dol. Ile dolarów trzeba zapłacić razem?',
        cost + ' zł', [(L * W * rate) + ' zł', (2 * (L + W) * rate) + ' zł', ((area + 10) * rate) + ' zł'],
        'Pole świetlicy = 16 × 12 - (16 - 6) × (12 - 5) = 192 - 70 = 122 metrów kwadratowych; łączny koszt = 122 × ' + rate + ' = ' + cost + ' zł.',
        { mode: 'word', svg: H.SVG4.lShape(L, W, topW, rightH, 'm'), trap: 'Najpierw oblicz pole metodą dopełniania, a następnie pomnóż przez cenę jednostkową' });
    },
    function () { // T20 [高階] 雙重回字形／田字形四格花圃（橫直各兩條路）
      var L = 22, W = 16, rw = 2;
      // 兩條直路、一條橫路：(22 - 2*2) * (16 - 2) = 18 * 14 = 252
      var ans = (L - 2 * rw) * (W - rw);
      return H.mkQ(3, '(Zadanie z obliczeniami) Na prostokątnym polu uprawnym o długości 22 m i szerokości 16 m wytyczono „2 ścieżki pionowe” i „1 ścieżkę poziomą”, każdą o szerokości 2 m (dzieląc pole na 6 mniejszych prostokątów). Jakie jest łączne pole pozostałej ziemi uprawnej w metrach kwadratowych?',
        ans + ' metrów kwadratowych', [((L - rw) * (W - rw)) + ' metrów kwadratowych', (L * W - 2 * rw * W - rw * L) + ' metrów kwadratowych', (L * W) + ' metrów kwadratowych'],
        'Metoda przesuwania i łączenia: od długości odejmujemy 2 ścieżki pionowe = 22 - 2 × 2 = 18 m; od szerokości odejmujemy 1 ścieżkę poziomą = 16 - 2 = 14 m; pozostałe pole = 18 × 14 = ' + ans + ' metrów kwadratowych!',
        { mode: 'word', trap: 'Metoda przesuwania i łączenia przy wielu ścieżkach pionowych i poziomych' });
    }
  ];

  // =========================================================================
  // 14. MATH-P4-14-COMPASS8：八個主要方向（20 種題型，附動態 3×3 地圖 SVG！）
  // =========================================================================
  var DIR_MAP = [
    { key: 'N', name: 'północ', opp: 'południe' },
    { key: 'NE', name: 'północny wschód', opp: 'południowy zachód' },
    { key: 'E', name: 'wschód', opp: 'zachód' },
    { key: 'SE', name: 'południowy wschód', opp: 'północny zachód' },
    { key: 'S', name: 'południe', opp: 'północ' },
    { key: 'SW', name: 'południowy zachód', opp: 'północny wschód' },
    { key: 'W', name: 'zachód', opp: 'wschód' },
    { key: 'NW', name: 'północny zachód', opp: 'południowy wschód' }
  ];
  function genGridMap() {
    var ps = H.pickN(['szkoła', 'biblioteka', 'hala sportowa', 'park', 'stacja metra', 'centrum handlowe', 'basen', 'Poczta', 'Altana'], 9);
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
      return H.mkQ(1, 'Spójrz na mapę okolicy na rysunku. „ ' + place + '” stoi przy „ ' + m.items.C + ' » znajduje się w którym kierunku?',
        d.name, [d.opp, 'północ', 'wschód'],
        'Punktem odniesienia jest „ ' + m.items.C + ' jako środek, patrząc w kierunku ' + place + ', znajduje się ' + d.name + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T02 讀九宮格地圖：由中心出發找指定方向的建築物（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      var others = DIR_MAP.filter(function (x) { return x.key !== d.key; });
      var bads = H.pickN(others, 3).map(function (x) { return m.items[x.key]; });
      return H.mkQ(1, 'Spójrz na rysunek: co znajduje się względem « ' + m.items.C + '” w kierunku [' + d.name + ']?',
        m.items[d.key], bads,
        'Zaczynając od dnia: ' + m.items.C + ' w kierunku ' + d.name + ' widać właśnie ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T03 四偶方向命名規範（先東西、後南北）
      return H.mkQ(1, 'Jak w języku chińskim nazywa się kierunek leżący dokładnie pomiędzy „wschodem” a „południem”?',
        'południowy wschód', ['kierunek wschodnio-południowy', 'południowy zachód', 'północny wschód'],
        'W języku chińskim cztery kierunki pośrednie mają kolejność „najpierw wschód/zachód, potem północ/południe”: wschód-północ, wschód-południe, zachód-północ, zachód-południe (odwrotnie niż po angielsku: NE, SE, NW, SW).', { mode: 'mc' });
    },
    function () { // T04 找出與指定四偶方向相反的方向
      var d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(1, 'Który kierunek jest dokładnie przeciwny do kierunku « ' + d.name + '” — jaki kierunek jest dokładnie przeciwny?',
        d.opp, [d.name, 'północ', 'zachód'],
        'Wschód jest naprzeciw zachodu, a południe naprzeciw północy, więc ' + d.name + ' — kierunek przeciwny to ' + d.opp + '。', { mode: 'mc' });
    },
    function () { // T05 指南針順時針順序（北→東北→東→…）
      var idx = H.ri(0, 7), next = DIR_MAP[(idx + 1) % 8];
      return H.mkQ(1, 'Spośród ośmiu głównych kierunków, zaczynając od „ ' + DIR_MAP[idx].name + '”, jaki jest następny sąsiedni kierunek zgodnie z ruchem wskazówek zegara?',
        next.name, [DIR_MAP[(idx + 7) % 8].name, DIR_MAP[(idx + 2) % 8].name, DIR_MAP[(idx + 4) % 8].name],
        'Zgodnie z ruchem wskazówek zegara: północ → północny wschód → wschód → południowy wschód → południe → południowy zachód → zachód → północny zachód; następny to ' + next.name + '。', { mode: 'mc' });
    },
    function () { // T06 地圖上正北／正南／正東／正西讀圖（SVG）
      var m = genGridMap(), d = H.pick([DIR_MAP[0], DIR_MAP[2], DIR_MAP[4], DIR_MAP[6]]);
      return H.mkQ(1, 'Spójrz na rysunek. Aby z miejsca „ ' + m.items.C + '” i zmierzamy do „ ' + m.items[d.key] + '”, w którym kierunku należy iść?',
        d.name, [d.opp, 'północny wschód', 'południowy zachód'],
        'Zaczynając od dnia: ' + m.items.C + ' w kierunku ' + d.name + ' Idź prosto, aby tam dotrzeć ' + m.items[d.key] + '。',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T07 日出與日落方向
      var isRise = H.ri(0, 1) === 1;
      return H.mkQ(1, 'Rano słońce wschodzi na wschodzie. Jeśli ' + H.pick(H.NAMES) + ' Stojąc rano tyłem do słońca, w którą stronę jest zwrócony?',
        isRise ? 'zachód' : 'zachód', ['wschód', 'południe', 'północ'],
        'Słońce jest na wschodzie, więc stojąc tyłem do wschodu, jest zwrócony w dokładnie przeciwnym kierunku – na zachód.', { mode: 'mc' });
    },
    function () { // T08 面向某方時，左邊／右邊是哪一方
      var pack = H.pick([
        ['północ', 'Prawa strona', 'wschód', 'zachód', 'południe', 'północny wschód'],
        ['północ', 'Lewa strona', 'zachód', 'wschód', 'południe', 'północny zachód'],
        ['wschód', 'Prawa strona', 'południe', 'północ', 'zachód', 'południowy wschód'],
        ['południe', 'Prawa strona', 'zachód', 'wschód', 'północ', 'południowy zachód']
      ]);
      return H.mkQ(1, 'Gdy patrzysz na „ ' + pack[0] + '”, jaki kierunek wskazuje [' + pack[1] + ']?',
        pack[2], [pack[3], pack[4], pack[5]],
        'Wyobraź sobie obrót według zasady «góra – północ, dół – południe, lewo – zachód, prawo – wschód»: gdy patrzysz na ' + pack[0] + ', to ' + pack[1] + ' to ' + pack[2] + '。', { mode: 'mc' });
    },
    function () { // T09 介乎「西」和「北」之間的方向
      return H.mkQ(1, 'Jaki kierunek znajduje się dokładnie pomiędzy «zachodem» a «północą»?',
        'północny zachód', ['Zachód-północ', 'północny wschód', 'południowy zachód'],
        'Kierunek pomiędzy zachodem a północą nazywa się północnym zachodem.', { mode: 'mc' });
    },
    function () { // T10 兩格同行方向讀圖（如 NW 在 SW 的正北方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Spójrz na rysunek: « ' + m.items.NW + '” stoi przy „ ' + m.items.SW + ' » znajduje się w którym kierunku?',
        'północ', ['południe', 'północny zachód', 'południowy zachód'],
        m.items.NW + ' i ' + m.items.SW + ' znajdują się w tej samej kolumnie, ' + m.items.NW + ' jest dokładnie powyżej, więc jest na północy!',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T11 兩格同排方向讀圖（如 NE 在 NW 的東方，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Spójrz na rysunek: « ' + m.items.NE + '” stoi przy „ ' + m.items.NW + ' » znajduje się w którym kierunku?',
        'wschód', ['zachód', 'północny wschód', 'północny zachód'],
        m.items.NE + ' i ' + m.items.NW + ' znajdują się w tym samym wierszu, ' + m.items.NE + ' jest dokładnie po prawej, więc jest na wschodzie.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T12 四個對角方位直讀（NW 與 SE 的相對方位，SVG）
      var m = genGridMap();
      return H.mkQ(1, 'Spójrz na rysunek. Aby z miejsca „ ' + m.items.NW + '” idzie ukośnie do „ ' + m.items.SE + '”, w którym kierunku się porusza?',
        'południowy wschód', ['północny zachód', 'północny wschód', 'południowy zachód'],
        'Idąc ukośnie z lewego górnego rogu (północny zachód) do prawego dolnego rogu (południowy wschód), poruszamy się na południowy wschód.',
        { mode: 'mc', svg: m.svg });
    },
    function () { // T13 [陷阱] 觀測中心不在九宮格中央！（「A 在 B 的哪一方」，SVG）
      var m = genGridMap();
      // 問 m.items.N 在 m.items.W 的東北方！
      return H.mkQ(2, 'Spójrz na rysunek: « ' + m.items.N + '” stoi przy „ ' + m.items.W + '”? (Uwaga: punktem odniesienia jest „ ' + m.items.W + '"!)',
        'północny wschód', ['północny zachód', 'północ', 'południowy zachód'],
        'Ustaw punkt obserwacyjny w „ ' + m.items.W + '”, spójrz w prawy górny róg na „ ' + m.items.N + '”, więc jest na północnym wschodzie (nie pomyl punktu odniesienia z ' + m.items.C + '!).',
        { mode: 'mc', svg: m.svg, trap: 'Punkt odniesienia poza środkiem (punktem odniesienia jest wskazane miejsce)' });
    },
    function () { // T14 [陷阱] 「在」字主客倒置（甲在乙的 X 方 → 乙在甲的哪一方）
      var pl = H.pickTwo(H.PLACES), d = H.pick([DIR_MAP[1], DIR_MAP[3], DIR_MAP[5], DIR_MAP[7]]);
      return H.mkQ(2, pl[0] + ' Jaki dzień wypada między: ' + pl[1] + ' to « ' + d.name + ' ». W takim razie, ' + pl[1] + ' Jaki dzień wypada między: ' + pl[0] + ' znajduje się w którym kierunku?',
        d.opp, [d.name, 'północ', 'wschód'],
        'Zasada kierunków przeciwnych: po zamianie punktów miejscami kierunek jest dokładnie przeciwny, ' + d.name + ' ma kierunek przeciwny: ' + d.opp + '。',
        { mode: 'mc', trap: 'Zapomniano zmienić kierunek na przeciwny przy zamianie punktów' });
    },
    function () { // T15 [陷阱] 反向提問：「哪個地方在 A 的西南方？」（即以 A 為中心找西南，SVG）
      var m = genGridMap();
      // m.items.S 在 m.items.E 的西南方！
      return H.mkQ(2, 'Spójrz na rysunek: które miejsce znajduje się od „ ' + m.items.E + '” w kierunku [południowy zachód]?',
        m.items.S, [m.items.SW, m.items.SE, m.items.NE],
        'Patrząc z „ ' + m.items.E + '” jako punktu środkowego w lewy dolny róg (południowy zachód), trafiamy dokładnie na „ ' + m.items.S + '” (a nie na lewy dolny róg całego rysunku, gdzie jest ' + m.items.SW + '!)。',
        { mode: 'mc', svg: m.svg, trap: 'Pomylenie rogu całego rysunku z południowym zachodem od danego punktu' });
    },
    function () { // T16 [陷阱] 連續兩步路線描述（由 A 經 B 到 C，SVG）
      var m = genGridMap();
      return H.mkQ(2, 'Spójrz na rysunek. Kacper wyrusza z „ ' + m.items.SW + '”, najpierw idzie do „ ' + m.items.C + ' », a potem do « ' + m.items.N + '”. W jakich kierunkach kolejno idzie na tych dwóch odcinkach?',
        'Najpierw na północny wschód, potem na północ', ['Najpierw na południowy zachód, potem na północ', 'Najpierw na wschód, potem na północ', 'Najpierw na północny wschód, potem na południe'],
        'Zaczynając od dnia: ' + m.items.SW + ' Ukośnie w prawo w górę do ' + m.items.C + ' to północny wschód, a potem w górę do ' + m.items.N + ' to północ.',
        { mode: 'mc', svg: m.svg, trap: 'Łączenie kierunków na trasie wieloetapowej' });
    },
    function () { // T17 [陷阱] 指南針非標準擺放（方向標「北」指向左方！）
      return H.mkQ(2, 'Na nietypowej mapie róża wiatrów wskazuje, że «północ» jest po [lewej stronie] kartki. Jaki kierunek wskazuje [góra] kartki?',
        'wschód', ['zachód', 'południe', 'północ'],
        'Obróć kartkę tak, aby północ była u góry, lub policz zgodnie z ruchem wskazówek zegara «północ→wschód→południe→zachód»: północ po lewej → wschód musi być u góry → południe po prawej → zachód na dole!',
        { mode: 'mc', trap: 'Wyznaczanie kierunków zgodnie z ruchem wskazówek zegara na mapie bez północy u góry' });
    },
    function () { // T18 [陷阱] 影子方向與太陽方向相反
      return H.mkQ(2, 'Wieczorem słońce zachodzi na zachodzie. W którą stronę będzie skierowany cień masztu flagowego na boisku?',
        'wschód', ['zachód', 'północ', 'południe'],
        'Światło słoneczne pada z zachodu, więc cień przedmiotu zawsze pada w przeciwnym kierunku – na wschód!',
        { mode: 'mc', trap: 'Kierunek cienia jest przeciwny do źródła światła' });
    },
    function () { // T19 [高階] 根據線索推理三地點相對方位（文字推理題）
      var pl = H.pickN(H.PLACES, 3);
      return H.mkQ(3, '(Zadanie logiczne) Wiadomo, że: ' + pl[0] + ' Jaki dzień wypada między: ' + pl[1] + ' — dokładnie 100 m na północ, ' + pl[2] + ' Jaki dzień wypada między: ' + pl[1] + ' — dokładnie 100 m na wschód. Pytanie: ' + pl[2] + ' Jaki dzień wypada między: ' + pl[0] + ' znajduje się w którym kierunku?',
        'południowy wschód', ['północny wschód', 'północny zachód', 'południowy zachód'],
        'Narysuj szkic: ' + pl[1] + ' jest w lewym dolnym narożniku (kąt prosty), ' + pl[0] + ' jest u góry (północ), ' + pl[2] + ' jest po prawej (wschód). Patrząc z ' + pl[0] + ' i patrząc w stronę ' + pl[2] + ' jest na dole po prawej, czyli na południowy wschód!',
        { mode: 'mc', trap: 'Wyznaczanie kierunków trzech punktów tworzących kąt prosty' });
    },
    function () { // T20 [高階] 折返路線＋九宮格終點定位（SVG）
      var m = genGridMap();
      return H.mkQ(3, '(Zadanie tekstowe) Spójrz na rysunek. Janek wyrusza z „ ' + m.items.SE + '”, najpierw idzie o 1 pole na północ, potem o 1 pole na północny zachód, a na końcu o 1 pole na południe. Do jakiego miejsca dociera na końcu?',
        m.items.C, [m.items.N, m.items.W, m.items.E],
        'Śledź krok po kroku: ' + m.items.SE + ' → (na północ) ' + m.items.E + ' → (na północny zachód) ' + m.items.N + ' → (na południe) ' + m.items.C + '!',
        { mode: 'mc', svg: m.svg, trap: 'Wyznaczanie położenia po trzech kolejnych ruchach' });
    }
  ];

  // =========================================================================
  // 15. MATH-P4-15-RHOMBUS：菱形的特性與四邊形家族包含關係（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-15-RHOMBUS'] = [
    function () { // T01 菱形核心定義（四邊相等）附 SVG
      return H.mkQ(1, 'Spójrz na romb na rysunku. Która z poniższych własności «zawsze» przysługuje rombowi?',
        'Wszystkie cztery boki mają równą długość, a dwie pary boków przeciwległych są do siebie równoległe',
        ['Wszystkie cztery kąty muszą być proste', 'Ma tylko jedną parę boków równoległych', 'Cztery boki mają różne długości parami'],
        'Romb ma wszystkie cztery boki równe, dwie pary boków równoległych i równe kąty przeciwległe; ale jego cztery kąty nie muszą być proste (tylko kwadrat ma cztery równe boki i cztery kąty proste).',
        { mode: 'mc', svg: H.SVG4.quadFig('rhombus', '') });
    },
    function () { // T02 菱形周界計算（附 SVG）
      var s = H.ri(6, 17), p = 4 * s;
      return H.mkQ(1, 'Spójrz na rysunek: jeden z boków rombu ma długość ' + s + ' cm. Ile cm wynosi jego obwód?',
        p + ' cm', [(s * 2) + ' cm', (s * s) + ' cm', (s + 4) + ' cm'],
        'Wszystkie cztery boki rombu są równe, więc obwód = ' + s + ' × 4 = ' + p + ' cm。',
        { mode: 'fill', svg: H.SVG4.quadFig('rhombus', s + ' cm') });
    },
    function () { // T03 已知菱形周界反推邊長
      var s = H.ri(7, 19), p = 4 * s;
      return H.mkQ(1, 'Obwód latawca w kształcie rombu wynosi ' + p + ' cm. Ile centymetrów ma każdy jego bok?',
        s + ' cm', [(p / 2) + ' cm', (p - 4) + ' cm', (s + 2) + ' cm'],
        'Romb ma cztery równe boki, więc długość boku = ' + p + ' ÷ 4 = ' + s + ' cm.', { mode: 'fill' });
    },
    function () { // T04 辨認圖形名稱（平行四邊形 / 菱形 / 梯形，SVG）
      var pack = H.pick([
        ['rhombus', 'Romb', 'Trapez', 'Prostokąt', 'Kwadrat'],
        ['trap', 'Trapez', 'Równoległobok', 'Romb', 'Kwadrat'],
        ['para', 'Równoległobok', 'Trapez', 'Kwadrat', 'Prostokąt']
      ]);
      return H.mkQ(1, 'Przyjrzyj się własnościom geometrycznym figury na rysunku. Jaki to najprawdopodobniej czworokąt?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Na podstawie liczby par boków równoległych i równości wszystkich czterech boków figura na rysunku to ' + pack[1] + '。',
        { mode: 'mc', svg: H.SVG4.quadFig(pack[0], '') });
    },
    function () { // T05 正方形與菱形的共同點與不同點
      return H.mkQ(1, 'Co jest «wspólne» dla kwadratu i zwykłego rombu?',
        'Wszystkie cztery boki są równe i mają dwie pary boków równoległych',
        ['Wszystkie cztery kąty zawsze muszą być proste', 'Oba mają tylko 1 oś symetrii', 'Oba mają tylko jedną parę boków równoległych'],
        'Oba mają cztery równe boki i dwie pary boków równoległych; różnią się tym, że w kwadracie wszystkie cztery kąty są proste, a zwykły romb ma dwa kąty rozwarte i dwa kąty ostre.', { mode: 'mc' });
    },
    function () { // T06 香港集合包含定義：正方形屬菱形！
      return H.mkQ(1, 'Zgodnie z definicją klasyfikacji czworokątów w szkole podstawowej, które z poniższych zdań jest «prawdziwe»?',
        'Wszystkie kwadraty są rombami',
        ['Kwadraty nie są rombami', 'Wszystkie romby są kwadratami', 'Wszystkie równoległoboki są rombami'],
        'Romb definiuje się jako «czworokąt o czterech równych bokach». Kwadrat ma cztery równe boki, więc każdy kwadrat jest szczególnym przypadkiem rombu!', { mode: 'mc' });
    },
    function () { // T07 香港集合包含定義：菱形屬平行四邊形！
      return H.mkQ(1, 'Zgodnie z przyjętą w szkole definicją matematyczną, do której rodziny czworokątów należy romb?',
        'Równoległobok', ['Prostokąt', 'Trapez', 'Kwadrat'],
        'Romb ma «dwie pary boków równoległych», dlatego wszystkie romby są równoległobokami!', { mode: 'mc' });
    },
    function () { // T08 梯形與平行四邊形的區別
      return H.mkQ(1, 'Dlaczego równoległobok «nie jest» trapezem?',
        'Ponieważ trapez ma tylko jedną parę boków równoległych, a równoległobok ma dwie pary boków równoległych',
        ['Ponieważ równoległobok nie ma kątów prostych', 'Ponieważ żaden z czterech boków trapezu nie jest równy', 'Ponieważ przeciwległe boki równoległoboku nie są równe'],
        'Przyjęto tu ścisłą definicję: trapez ma «tylko» jedną parę boków równoległych, a równoległobok ma dwie pary boków równoległych, więc jeden nie należy do drugiego.', { mode: 'mc' });
    },
    function () { // T09 菱形的對角特徵
      return H.mkQ(1, 'Jakie rodzaje kątów ma romb, którego żaden z czterech kątów wewnętrznych nie jest prosty?',
        'Dwa kąty ostre i dwa kąty rozwarte (kąty przeciwległe są równe)',
        ['Trzy kąty ostre i jeden kąt rozwarty', 'Dwa kąty proste i dwa kąty ostre', 'Wszystkie cztery są kątami rozwartymi'],
        'W zwykłym rombie kąty przeciwległe są równe, a kąty przy jednym boku sumują się do 180°, więc zawsze ma on parę równych kątów ostrych i parę równych kątów rozwartych.', { mode: 'mc' });
    },
    function () { // T10 鷂形（箏形）與菱形的區別
      return H.mkQ(1, 'Deltoid ma dwie pary równych «boków przyległych». Jaka jest największa różnica między nim a rombem?',
        'Romb ma wszystkie cztery boki równe i boki przeciwległe równoległe, a zwykły deltoid nie ma wszystkich czterech boków równych ani boków równoległych',
        ['Deltoid ma dwie pary boków równoległych', 'Romb nie ma żadnych równych boków', 'Deltoid zawsze jest prostokątem'],
        'Deltoid ma tylko dwie pary równych boków sąsiednich i zazwyczaj nie ma boków równoległych; romb ma wszystkie cztery boki równe i dwie pary boków równoległych.', { mode: 'mc', svg: H.SVG4.quadFig('kite', '') });
    },
    function () { // T11 菱形對角線垂直特性
      return H.mkQ(1, 'Narysuj dwie przekątne rombu. Jaką szczególną własność mają te przekątne w miejscu przecięcia?',
        'Są do siebie prostopadłe i dzielą się na połowy', ['Zawsze mają dokładnie taką samą długość', 'Są równoległe i nigdy się nie przecinają', 'Nigdy nie przecinają się w środku'],
        'Przekątne rombu są zawsze «prostopadłe (90°)» i dzielą się na połowy (zwykle nie są jednak równej długości – równe są tylko w kwadracie).', { mode: 'mc' });
    },
    function () { // T12 選棒砌四邊形（4 支相同長飲管）
      return H.mkQ(1, 'Które dwa z poniższych czworokątów można ułożyć z 4 słomek dokładnie tej samej długości, łącząc je końcami?',
        'Kwadrat lub romb', ['Prostokąt lub trapez', 'Zwykły równoległobok lub trapez', 'Trapez lub deltoid'],
        'Cztery równe boki zawsze tworzą romb, a jeśli ustawimy cztery kąty proste, powstanie kwadrat!', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 同時滿足「長方形」和「菱形」條件的圖形（溫氏圖交集！）
      return H.mkQ(2, 'Czworokąt jest jednocześnie «prostokątem» i «rombem». Jaka to na pewno figura?',
        'Kwadrat', ['Zwykły równoległobok', 'Trapez', 'Deltoid'],
        'Prostokąt (wszystkie kąty proste) ∩ romb (wszystkie boki równe) = kwadrat! To klasyczne zadanie z diagramem Venna.',
        { mode: 'mc', trap: 'Częścią wspólną prostokąta i rombu jest kwadrat' });
    },
    function () { // T14 [陷阱] 多項分類（全對才給分）：以下哪些必屬平行四邊形？
      return H.mkQ(2, 'Spośród pięciu figur: «kwadrat, prostokąt, romb, trapez, deltoid», które «zawsze są» równoległobokami? (Punkty tylko za wskazanie wszystkich poprawnych)',
        'Kwadrat, prostokąt, romb',
        ['Tylko kwadrat i prostokąt', 'Kwadrat, prostokąt, romb, trapez', 'Prostokąt, romb, deltoid'],
        'Kwadrat, prostokąt i romb mają «dwie pary boków równoległych», więc wszystkie są równoległobokami; trapez ma tylko jedną parę, a deltoid zazwyczaj nie ma żadnej.',
        { mode: 'mc', trap: 'Zbiór czworokątów obejmuje wiele podtypów' });
    },
    function () { // T15 [陷阱] 「四條邊相等的四邊形一定是正方形」辨偽
      return H.mkQ(2, 'Oceń, czy to zdanie jest prawdziwe: «Czworokąt, którego wszystkie cztery boki są równe, musi być kwadratem.»',
        'Fałsz – może to być też zwykły romb (bez kątów prostych)',
        ['Prawda – tylko kwadrat ma cztery równe boki', 'Fałsz – to na pewno trapez', 'Prawda – gdy cztery boki są równe, cztery kąty muszą być proste'],
        'Cztery równe boki oznaczają tylko, że to «romb»; aby na pewno był kwadratem, musi mieć jeszcze «cztery kąty proste»!',
        { mode: 'mc', trap: 'Pominięcie warunku kątów prostych przy rozpoznawaniu kwadratu' });
    },
    function () { // T16 [陷阱] 活動正方形框架推斜後變成甚麼圖形？
      return H.mkQ(2, 'Ruchomą ramkę w kształcie «kwadratu» zrobioną ze słomek lekko pochylono na bok (kąty wewnętrzne nie mają już 90°). W jaki czworokąt się zmieni?',
        'Romb', ['Prostokąt', 'Trapez', 'Deltoid'],
        'Po pochyleniu wszystkie cztery boki nadal są równe i obie pary boków przeciwległych pozostają równoległe, ale znikają kąty proste, więc powstaje «romb» (uwaga: po pochyleniu prostokąta powstaje zwykły równoległobok!).',
        { mode: 'mc', trap: 'Pochylenie kwadratu daje romb (nie prostokąt)' });
    },
    function () { // T17 [陷阱] 兩個完全相同的等邊三角形拼成的四邊形
      return H.mkQ(2, 'Połączono wzdłuż jednego boku dwa identyczne «trójkąty równoboczne». Jaka figura na pewno powstanie z takiego połączenia?',
        'Romb', ['Kwadrat', 'Trapez', 'Prostokąt'],
        'Wszystkie 4 boki zewnętrzne są równe bokowi trójkąta równobocznego (cztery równe boki), a kąty wewnętrzne wynoszą 60° i 120°, więc na pewno powstanie romb!',
        { mode: 'mc', trap: 'Dwa trójkąty równoboczne połączone w romb' });
    },
    function () { // T18 [陷阱] 釘板上只有「一個」直角的四邊形能否是長方形或平行四邊形？
      return H.mkQ(2, 'Jeśli w równoległoboku „jeden kąt jest prosty”, to jakie będą jego pozostałe trzy kąty?',
        'Pozostałe trzy kąty również muszą być proste (figura staje się prostokątem lub kwadratem)',
        ['Będzie miał tylko jeden kąt prosty i trzy kąty rozwarte', 'Będzie miał dwa kąty proste i dwa kąty ostre', 'Nie da się tego określić'],
        'Przeciwległe kąty równoległoboku są równe, a sąsiednie sumują się do 180°. Jeśli jeden kąt ma 90°, to pozostałe trzy też muszą mieć po 90°!',
        { mode: 'mc', trap: 'Równoległobok z jednym kątem 90° ma wszystkie kąty proste' });
    },
    function () { // T19 [高階] 用鐵線由菱形改圍長方形求闊（列式應用題）
      var s = H.ri(9, 15), p = 4 * s, L = s + H.ri(3, 6), W = p / 2 - L;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) Rozwinięto drut, który dokładnie otaczał kwadrat o boku ' + s + ' cm w kształcie rombu rozplątano i ułożono z niego prostokąt o długości ' + L + ' cm. Jaka jest szerokość tego prostokąta w cm?',
        W + ' cm', [(p - L) + ' cm', (p - 2 * L) + ' cm', s + ' cm'],
        'Całkowita długość drutu = obwód rombu = ' + s + ' × 4 = ' + p + ' cm; szerokość prostokąta = ' + p + ' ÷ 2 − ' + L + ' = ' + W + ' cm。',
        { mode: 'word', trap: 'Obliczanie szerokości prostokąta z obwodu rombu o równych bokach' });
    },
    function () { // T20 [高階] 四邊形特徵猜謎（結合對稱軸與包含關係）
      return H.mkQ(3, '(Zadanie na myślenie) Odgadnij czworokąt: ① ma dwie pary boków równoległych; ② wszystkie cztery boki są równej długości; ③ ma dokładnie 2 osie symetrii. Jaki to czworokąt?',
        'Romb (niebędący kwadratem)', ['Kwadrat', 'Prostokąt', 'Trapez'],
        'Kwadrat ma 4 osie symetrii, więc nie spełnia warunku ③; prostokąt nie ma wszystkich boków równych, więc nie spełnia warunku ②; tylko zwykły romb spełnia wszystkie trzy warunki!',
        { mode: 'mc', trap: 'Wykluczenie kwadratu za pomocą liczby osi symetrii' });
    }
  ];

  // =========================================================================
  // 16. MATH-P4-16-DISSECT：圖形的分割與拼砌（20 種題型）
  // =========================================================================
  B.P4['MATH-P4-16-DISSECT'] = [
    function () { // T01 沿正方形一條對角線剪一刀
      return H.mkQ(1, 'Jakie dwie figury powstaną po przecięciu kwadratowej kartki wzdłuż jednej z jej przekątnych?',
        'Dwa trójkąty prostokątne równoramienne', ['Dwa trójkąty równoboczne', 'Dwa prostokąty', 'Dwa równoległoboki'],
        'Kwadrat ma równe sąsiednie boki i kąty proste, więc po przecięciu wzdłuż przekątnej zawsze powstaną dwa identyczne trójkąty prostokątne równoramienne.', { mode: 'mc' });
    },
    function () { // T02 沿長方形一條對角線剪一刀
      return H.mkQ(1, 'Jakie dwie figury powstaną po przecięciu prostokątnej kartki (długość różna od szerokości) jednym cięciem wzdłuż przekątnej?',
        'Dwa identyczne trójkąty prostokątne', ['Dwa trójkąty prostokątne równoramienne', 'Dwa trójkąty równoboczne', 'Dwa trapezy'],
        'Prostokąt ma kąty proste, lecz różne długości sąsiednich boków, więc po przecięciu wzdłuż przekątnej powstają dwa przystające trójkąty prostokątne różnoboczne.', { mode: 'mc' });
    },
    function () { // T03 兩個相同直角三角形最多可拼出哪種圖形
      return H.mkQ(1, 'Której z poniższych figur 【NIE MOŻNA】 ułożyć z dwóch identycznych „trójkątów prostokątnych równoramiennych”?',
        'Trapez', ['Kwadrat', 'Duży trójkąt prostokątny równoramienny', 'Równoległobok'],
        'Łącząc przeciwprostokątne, otrzymamy kwadrat; łącząc przyprostokątne, otrzymamy duży trójkąt prostokątny równoramienny lub równoległobok, ale z dwóch takich trójkątów nie da się ułożyć trapezu o tylko jednej parze boków równoległych.', { mode: 'mc' });
    },
    function () { // T04 平行四邊形剪一刀（垂直於底）拼成長方形
      return H.mkQ(1, 'Gdy przetniemy równoległobok jednym cięciem wzdłuż „wysokości”, otrzymamy trójkąt i jaką inną figurę?',
        'Trapez prostokątny', ['Kwadrat', 'Romb', 'Trójkąt równoboczny'],
        'Po przecięciu wzdłuż wysokości (nieprzechodzącej przez przeciwległe wierzchołki) z jednej strony odcinamy trójkąt prostokątny, a z drugiej zostaje trapez prostokątny (gdy cięcie przejdzie przez wierzchołki, powstaną dwa trójkąty prostokątne).', { mode: 'mc' });
    },
    function () { // T05 正方形沿中線對摺剪開
      return H.mkQ(1, 'Na jakie dwie figury podzieli się kwadratowa kartka po jednym cięciu wzdłuż odcinka łączącego środki przeciwległych boków?',
        'Dwa identyczne prostokąty', ['Dwa kwadraty', 'Dwa trójkąty', 'Dwa romby'],
        'Szerokość zmniejsza się o połowę, a długość się nie zmienia, więc powstaną dwa identyczne prostokąty, w których długość jest 2 razy większa od szerokości.', { mode: 'mc' });
    },
    function () { // T06 兩個完全相同的梯形必可拼成甚麼？
      return H.mkQ(1, 'Jaki czworokąt na pewno powstanie po złożeniu dwóch identycznych „trapezów”, z których jeden jest odwrócony?',
        'Równoległobok', ['Kwadrat', 'Romb', 'pięciokąt'],
        'Złożenie dwóch przystających trapezów (jednego odwróconego) zawsze daje równoległobok (a w przypadku trapezów prostokątnych może dać prostokąt).', { mode: 'mc' });
    },
    function () { // T07 正六邊形由中心分割成多少個等邊三角形
      return H.mkQ(1, 'Na ile identycznych trójkątów równobocznych podzieli się „sześciokąt foremny”, jeśli połączymy jego środek z wszystkimi 6 wierzchołkami?',
        '6 liczb', ['3 razy', '4 liczby', '8 kątów'],
        'Sześciokąt foremny dzieli się ze środka na 6 przystających trójkątów równobocznych (każdy kąt środkowy ma 360° ÷ 6 = 60°).', { mode: 'mc' });
    },
    function () { // T08 一個正方形最少分成幾個小正方形？
      return H.mkQ(1, 'Na co najmniej ile „identycznych pod względem wielkości” małych kwadratów można pociąć duży kwadrat?',
        '4 liczby', ['2 monety', '3 razy', '6 liczb'],
        '2 × 2 = 4 identyczne małe kwadraty (z 2 ani 3 nie da się ułożyć kwadratu!).', { mode: 'mc' });
    },
    function () { // T09 兩個相同直角梯形拼成長方形
      return H.mkQ(1, 'Jaka figura na pewno powstanie po złożeniu dwóch identycznych „trapezów prostokątnych” wzdłuż ukośnego ramienia (jednego odwróconego)?',
        'Prostokąt (lub kwadrat)', ['Romb', 'trójkąt', 'pięciokąt'],
        'Trapez prostokątny ma już dwa kąty proste; po połączeniu ukośnych ramion wszystkie cztery kąty będą proste, więc powstanie prostokąt (w szczególnym przypadku kwadrat).', { mode: 'mc' });
    },
    function () { // T10 菱形沿兩條對角線剪開
      return H.mkQ(1, 'Ile i jakiego rodzaju trójkątów powstanie po przecięciu rombu wzdłuż „obu przekątnych”?',
        '4 identyczne trójkąty prostokątne', ['4 trójkąty równoboczne', '2 trójkąty równoramienne', '4 trójkąty rozwartokątne'],
        'Przekątne rombu są prostopadłe i dzielą się na połowy, więc po przecięciu zawsze powstaną 4 przystające trójkąty prostokątne!', { mode: 'mc' });
    },
    function () { // T11 三角形剪一刀平行於底邊
      return H.mkQ(1, 'Po przecięciu trójkąta jednym cięciem wzdłuż prostej równoległej do podstawy otrzymamy mały trójkąt i jaką inną figurę?',
        'Trapez', ['Równoległobok', 'Prostokąt', 'Romb'],
        'Linia cięcia jest równoległa do podstawy, więc dolny czworokąt ma tylko jedną parę boków równoległych — jest to trapez!', { mode: 'mc' });
    },
    function () { // T12 七巧板組成（基本認知）
      return H.mkQ(1, 'Jakie figury płaskie zawiera tradycyjny chiński zestaw „tangram”?',
        '5 trójkątów prostokątnych równoramiennych, 1 kwadrat i 1 równoległobok',
        ['4 trójkąty, 2 kwadraty i 1 trapez', '5 trójkątów równobocznych, 1 prostokąt i 1 romb', '6 trójkątów i 1 kwadrat'],
        'Tangram składa się z 7 elementów: 2 dużych, 1 średniego i 2 małych trójkątów prostokątnych równoramiennych + 1 kwadratu + 1 równoległoboku.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 三角形剪去一個角，餘下可能是甚麼多邊形？
      return H.mkQ(2, 'Ile maksymalnie boków będzie miała pozostała kartka (jakim będzie wielokątem), jeśli od trójkątnej kartki „odetniemy jeden róg” wzdłuż linii prostej?',
        'Czworokąt (4 boki)', ['Trójkąt (3 boki)', 'Pięciokąt (5 boków)', 'Sześciokąt (6 boków)'],
        'Odcięcie jednego rogu zamienia 1 wierzchołek w 2 nowe, więc z 3 boków robią się 4 (czworokąt); jeśli linia cięcia przejdzie przez przeciwległy wierzchołek, nadal zostanie trójkąt.',
        { mode: 'mc', trap: 'Odcięcie jednego rogu dodaje jeden bok' });
    },
    function () { // T14 [陷阱] 長方形剪去一個角，餘下可能是幾邊形？（3／4／5 邊！）
      return H.mkQ(2, 'W wielokąt o ilu maksymalnie bokach może zamienić się pozostała część prostokątnej kartki po odcięciu jednego rogu „jednym prostym cięciem”?',
        'pięciokąt', ['trójkąt', 'czworokąt', 'sześciokąt'],
        'Gdy odetniemy róg między sąsiednimi bokami, z 4 kątów ubywa 1 i przybywają 2, co daje 4 - 1 + 2 = 5 kątów (pięciokąt)! Zależnie od cięcia można otrzymać trójkąt, czworokąt lub pięciokąt.',
        { mode: 'mc', trap: 'Po jednym cięciu prostokąta powstaje co najwyżej pięciokąt' });
    },
    function () { // T15 [陷阱] 最少用多少個相同的等邊三角形可拼成一個梯形？
      return H.mkQ(2, 'Ile co najmniej identycznych „trójkątów równobocznych” potrzeba, aby bez nakładania się ułożyć z nich 【trapez】?',
        '3 razy', ['2 monety', '4 liczby', '6 liczb'],
        'Z 2 trójkątów równobocznych powstaje „romb” (dwie pary boków równoległych); trzeba użyć 3 (ułożonych naprzemiennie obok siebie), aby otrzymać trapez równoramienny o jednej parze boków równoległych!',
        { mode: 'mc', trap: '2 tworzą romb zamiast trapezu, potrzeba 3' });
    },
    function () { // T16 [陷阱] 兩個相同長方形拼成正方形的長闊條件
      var w = H.ri(4, 9);
      return H.mkQ(2, 'Aby złożyć kwadrat z dwóch identycznych prostokątów, jeśli szerokość każdego z nich wynosi ' + w + ' cm, to jaka musi być długość każdego prostokąta w cm?',
        (2 * w) + ' cm', [w + ' cm', (4 * w) + ' cm', (w + 2) + ' cm'],
        'Dwie szerokości ułożone obok siebie tworzą bok nowego kwadratu (2 × ' + w + ' = ' + (2 * w) + ' cm), więc pierwotna długość musi być dokładnie 2 razy większa od szerokości!',
        { mode: 'fill', trap: 'Dwa prostokąty tworzące kwadrat spełniają warunek: długość = 2 × szerokość' });
    },
    function () { // T17 [陷阱] 連續剪出最大正方形（輾轉分割！）
      var L = 18, W = 12; // 剪 12x12 -> 餘 12x6 -> 再剪 2 個 6x6！共 3 個正方形
      return H.mkQ(2, 'Mamy prostokątną kartkę o długości 18 cm i szerokości 12 cm. Za każdym razem wycinamy z pozostałego papieru „największy możliwy kwadrat”, aż cała kartka zostanie zużyta. Ile łącznie kwadratów można wyciąć?',
        '3 razy', ['2 monety', '4 liczby', '6 liczb'],
        'Za 1. razem wycinamy 1 kwadrat 12×12 (zostaje 12×6); za 2. i 3. razem z 12×6 wycinamy dokładnie 2 kwadraty 6×6, co daje łącznie 1 + 2 = 3 kwadraty!',
        { mode: 'fill', trap: 'Kolejne wycinanie największych kwadratów krok po kroku' });
    },
    function () { // T18 [陷阱] 任何四邊形沿一條對角線剪開必得兩個甚麼？
      return H.mkQ(2, 'Jeśli przetniemy „dowolny” trapez jednym cięciem wzdłuż jednej przekątnej, jakie dwie figury na pewno otrzymamy?',
        'Dwa trójkąty (zazwyczaj o różnych polach)', ['Dwa identyczne trójkąty', 'Trójkąt i równoległobok', 'Dwa małe trapezy'],
        'Podstawy trapezu mają różne długości, więc dwa trójkąty powstałe po przecięciu wzdłuż przekątnej mają tę samą wysokość, ale różne podstawy — zatem mają różne pola!',
        { mode: 'mc', trap: 'Błędne założenie, że przekątna trapezu dzieli go na dwa przystające trójkąty' });
    },
    function () { // T19 [高階] 用 4 個相同直角三角形拼大正方形（趙爽弦圖留空小正方形）
      var a = 8, b = 6; // 大正方形外邊由？改用經典：4 個長 10 闊 4 長方形圍成回字大正方形！
      var L = H.ri(9, 13), W = H.ri(3, 5);
      var bigS = L + W, holeS = L - W, holeA = holeS * holeS;
      return H.mkQ(3, '(Zadanie logiczne) Z 4 identycznych prostokątów (każdy o długości ' + L + ' cm i szerokość ' + W + ' cm) ułożonych w kształt wiatraka utworzono duży kwadrat o boku (' + L + ' + ' + W + ') cm, z małym pustym kwadratem pośrodku. Jakie jest pole tego małego kwadratu w cm²?',
        holeA + ' cm²', [(W * W) + ' cm²', (L * L) + ' cm²', (bigS * bigS - 4 * L * W + 10) + ' cm²'],
        'Bok pustego kwadratu w środku = długość - szerokość = ' + L + ' − ' + W + ' = ' + holeS + ' cm, pole = ' + holeS + ' × ' + holeS + ' = ' + holeA + ' cm² (można też sprawdzić: ' + bigS + '² − 4×' + L + '×' + W + ' ).',
        { mode: 'word', trap: 'Bok pustego kwadratu w wiatraku to długość minus szerokość' });
    },
    function () { // T20 [高階] 拼出全部不重複長方形並求最小周界（面積 24 cm²）
      return H.mkQ(3, '(Zadanie logiczne) Używając wszystkich 12 małych kwadratów o boku 1 cm, układamy pełny duży prostokąt. Który sposób ułożenia daje „najkrótszy obwód” i ile on wynosi w cm?',
        '3 cm × 4 cm, obwód 14 cm', ['2 cm × 6 cm, obwód 16 cm', '1 cm × 12 cm, obwód 26 cm', '3 cm × 4 cm, obwód 12 cm'],
        '12 = 1×12 (obwód 26) = 2×6 (obwód 16) = 3×4 (obwód 14); im kształt bliższy kwadratowi, tym krótszy obwód!',
        { mode: 'mc', trap: 'Przy stałym polu: im bliższe boki, tym krótszy obwód' });
    }
  ];

  // =========================================================================
  // 17. MATH-P4-17-SYMMETRY：對稱圖形與對稱軸數量（20 種題型，附純輪廓 SVG！）
  // =========================================================================
  B.P4['MATH-P4-17-SYMMETRY'] = [
    function () { // T01 正方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Spójrz na kwadrat na rysunku. Ile ma łącznie osi symetrii?',
        '4', ['2', '1', '8 osi'],
        'Kwadrat ma oś poziomą, pionową i dwie przekątne — łącznie 4 osie symetrii.',
        { mode: 'mc', svg: H.SVG4.symShape('square') });
    },
    function () { // T02 長方形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Spójrz na prostokąt na rysunku (długość różna od szerokości). Ile ma łącznie osi symetrii?',
        '2', ['4', '1', '0 boków'],
        'Prostokąt ma tylko 2 osie symetrii — poziomą i pionową (po złożeniu wzdłuż przekątnej połówki się nie pokrywają!).',
        { mode: 'mc', svg: H.SVG4.symShape('rect') });
    },
    function () { // T03 等邊三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Spójrz na trójkąt równoboczny na rysunku. Ile ma łącznie osi symetrii?',
        '3 boki', ['1', '2', '6 osi'],
        'Wszystkie trzy wysokości trójkąta równobocznego są osiami symetrii — łącznie 3.',
        { mode: 'mc', svg: H.SVG4.symShape('equiTri') });
    },
    function () { // T04 一般等腰三角形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Spójrz na zwykły trójkąt równoramienny (nierównoboczny) na rysunku. Ile ma łącznie osi symetrii?',
        '1', ['2', '3 boki', '0 boków'],
        'Osią symetrii jest tylko 1 prosta przechodząca przez wierzchołek między ramionami i środek podstawy.',
        { mode: 'mc', svg: H.SVG4.symShape('isoTri') });
    },
    function () { // T05 菱形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Spójrz na zwykły romb (niebędący kwadratem) na rysunku. Ile ma łącznie osi symetrii?',
        '2', ['4', '1', '0 boków'],
        '2 przekątne rombu są jednocześnie jego 2 osiami symetrii.',
        { mode: 'mc', svg: H.SVG4.symShape('rhombus') });
    },
    function () { // T06 正五邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Spójrz na pięciokąt foremny na rysunku. Ile ma łącznie osi symetrii?',
        '5 osi', ['1', '2', '10 osi'],
        'Wielokąt foremny o n bokach ma zawsze n osi symetrii, więc pięciokąt foremny ma 5 osi.',
        { mode: 'mc', svg: H.SVG4.symShape('regPent') });
    },
    function () { // T07 正六邊形對稱軸數量（附 SVG）
      return H.mkQ(1, 'Spójrz na sześciokąt foremny na rysunku. Ile ma łącznie osi symetrii?',
        '6 osi', ['3 boki', '2', '12 osi'],
        'Sześciokąt foremny ma 3 proste łączące przeciwległe wierzchołki + 3 proste łączące środki przeciwległych boków = 6 osi symetrii.',
        { mode: 'mc', svg: H.SVG4.symShape('regHex') });
    },
    function () { // T08 圓形的對稱軸數量
      return H.mkQ(1, 'Ile łącznie osi symetrii ma koło?',
        'Nieskończenie wiele', ['1', '2', '4'],
        'Każda prosta przechodząca przez środek koła (zawierająca średnicę) jest jego osią symetrii, więc ma ich nieskończenie wiele!', { mode: 'mc' });
    },
    function () { // T09 大寫英文字母軸對稱判別
      var good = H.pick(['A', 'M', 'T', 'U', 'V', 'W', 'Y']);
      return H.mkQ(1, 'Która z poniższych wielkich liter alfabetu łacińskiego jest „figurą osiowosymetryczną”? (według standardowej czcionki drukowanej)',
        good, ['F', 'N', 'Z'],
        'Litera ' + good + ' ma pionową oś symetrii i po złożeniu dokładnie się pokrywa; litery F, N, Z nie mają osi symetrii (N i Z mają tylko symetrię obrotową).', { mode: 'mc' });
    },
    function () { // T10 漢字軸對稱判別
      var good = H.pick(['中', '田', '木', '王', 'dni', '大', 'Nd']);
      return H.mkQ(1, 'Który z poniższych znaków chińskich (zapisanych symetryczną czcionką) jest figurą osiowosymetryczną?',
        good, ['水', '心', '少'],
        '"' + good + '” po złożeniu wzdłuż pionowej osi symetrii dokładnie się pokrywa, jest więc znakiem osiowosymetrycznym.', { mode: 'mc' });
    },
    function () { // T11 半圓形的對稱軸數量
      return H.mkQ(1, 'Ile łącznie osi symetrii ma „półkole”?',
        '1', ['2', '0 boków', 'Nieskończenie wiele'],
        'Półkole ma tylko 1 oś symetrii — prostą prostopadłą przechodzącą przez środek średnicy (nie myl z kołem, które ma nieskończenie wiele osi!).', { mode: 'mc' });
    },
    function () { // T12 等腰梯形的對稱軸數量
      return H.mkQ(1, 'Ile łącznie osi symetrii ma „trapez równoramienny”?',
        '1', ['2', '0 boków', '4'],
        'Trapez równoramienny ma tylko 1 pionową oś symetrii łączącą środki obu podstaw.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 一般平行四邊形不是軸對稱圖形！（頭號香港必考大伏！附 SVG）
      return H.mkQ(2, 'Spójrz na zwykły równoległobok na rysunku (boki nie są wszystkie równe, brak kątów prostych). Ile ma łącznie osi symetrii? (Bardzo częsta pułapka!)',
        '0 osi (nie jest to figura osiowosymetryczna)', ['2', '1', '4'],
        'Zwykłego równoległoboku nie da się złożyć wzdłuż żadnej prostej tak, aby połowy się pokryły! Ma 0 osi symetrii (nie myl z symetrią obrotową ani z prostokątem!).',
        { mode: 'mc', svg: H.SVG4.symShape('para'), trap: 'Błędne przekonanie, że równoległobok ma 2 osie symetrii' });
    },
    function () { // T14 [陷阱] 長方形的對角線是不是對稱軸？
      return H.mkQ(2, 'Janek powiedział: „Przekątna prostokąta dzieli go na dwa identyczne trójkąty, więc przekątna jest też osią symetrii prostokąta”. Czy ma rację?',
        'Nie, po złożeniu wzdłuż przekątnej dwa trójkąty się nie pokryją',
        ['Tak, ponieważ pola po obu stronach są równe', 'Tak, prostokąt ma łącznie 4 osie symetrii', 'Nie, prostokąt ma tylko 1 oś symetrii'],
        'Równe pola nie oznaczają, że po złożeniu figury się pokryją! Po złożeniu prostokąta wzdłuż przekątnej wierzchołki się mijają, więc przekątna „nie jest” osią symetrii (w przeciwieństwie do kwadratu).',
        { mode: 'mc', trap: 'Błędne uznanie przekątnej prostokąta za oś symetrii' });
    },
    function () { // T15 [陷阱] 哪些字母同時有「2 條」對稱軸（橫＋直）？
      var good = H.pick(['H', 'I', 'O', 'X']);
      return H.mkQ(2, 'Która z poniższych wielkich liter drukowanych ma jednocześnie poziomą i pionową oś symetrii (razem 2 osie symetrii)?',
        good, ['A', 'E', 'S'],
        'Litera ' + good + ' Po złożeniu wzdłuż osi poziomej i pionowej połówki dokładnie się pokrywają (2 osie symetrii); A i E mają tylko 1 oś, a S ma 0 osi!',
        { mode: 'mc', trap: 'Litery S/N/Z łatwo pomylić z figurami osiowosymetrycznymi' });
    },
    function () { // T16 [陷阱] 鏡子／對摺剪紙還原圖形
      return H.mkQ(2, 'Kwadratową kartkę złożono na pół 1 raz, przy linii zgięcia wycięto półkole, a następnie kartkę całkowicie rozłożono. Jaki kształt będzie miał otwór na środku?',
        'koło', ['Półkole', 'Kwadrat', 'trójkąt'],
        'Po złożeniu 1 raz i rozłożeniu dwa półkola łączą się symetrycznie wzdłuż zgięcia, tworząc pełne koło!',
        { mode: 'mc', trap: 'Rozkładanie wycinanki i odtwarzanie symetrii' });
    },
    function () { // T17 [陷阱] 四邊形依對稱軸數目由多至少排序（全對才給分）
      return H.mkQ(2, 'Uporządkuj figury: „zwykły równoległobok, kwadrat, trapez równoramienny, prostokąt” według liczby osi symetrii od NAJWIĘKSZEJ do NAJMNIEJSZEJ (wszystkie muszą być poprawne):',
        'Kwadrat > Prostokąt > Trapez równoramienny > Zwykły równoległobok',
        ['Kwadrat > Prostokąt > Zwykły równoległobok > Trapez równoramienny',
         'Kwadrat > Trapez równoramienny > Prostokąt > Zwykły równoległobok',
         'Prostokąt > Kwadrat > Trapez równoramienny > Zwykły równoległobok'],
        'Liczba osi symetrii wynosi kolejno: kwadrat (4) > prostokąt (2) > trapez równoramienny (1) > zwykły równoległobok (0).',
        { mode: 'mc', trap: 'Porządkowanie czworokątów według liczby osi symetrii (równoległobok ma 0)' });
    },
    function () { // T18 [陷阱] 軸對稱性質：對應點到對稱軸距離相等
      var d = H.ri(3, 9);
      return H.mkQ(2, 'W figurze osiowosymetrycznej punkty A i B są punktami symetrycznymi. Jeśli odległość punktu A od osi symetrii wynosi ' + d + ' cm, to jaka jest odległość między punktem A i punktem B w cm?',
        (2 * d) + ' cm', [d + ' cm', (d / 2) + ' cm', (d + 2) + ' cm'],
        'Oba punkty symetryczne leżą po przeciwnych stronach osi w równej odległości od niej, więc odległość AB = ' + d + ' + ' + d + ' = ' + (2 * d) + ' cm!',
        { mode: 'fill', trap: 'Odległość między punktami symetrycznymi jest 2 razy większa od odległości do osi' });
    },
    function () { // T19 [高階] 對摺兩次剪洞（展開有幾個洞？）
      return H.mkQ(3, '(Zadanie na myślenie) Kwadratową kartkę złożono najpierw na pół w pionie, a potem w poziomie (łącznie dwa zgięcia), a następnie odcięto mały trójkąt w rogu „bez zgięcia”. Co stanie się z kartką po całkowitym rozłożeniu?',
        'Wszystkie cztery zewnętrzne rogi mają wycięty mały trójkąt (powstaje ośmiokąt)',
        ['Na samym środku pojawia się otwór w kształcie rombu', 'Tylko w dwóch rogach brakuje trójkąta', 'Na samym środku pojawiają się cztery małe otwory'],
        'Róg bez zgięcia odpowiada „czterem zewnętrznym rogom” dużego kwadratu po rozłożeniu, więc odcięte zostają wszystkie cztery rogi; dopiero odcięcie rogu przy „przecięciu obu zgięć (środek)” utworzyłoby na środku otwór w kształcie rombu!',
        { mode: 'mc', trap: 'Dwukrotne złożenie: odcięcie zewnętrznego rogu a rogu środkowego' });
    },
    function () { // T20 [高階] 軸對稱圖形周界推算（只給一半邊長，列式應用題）
      var top = H.ri(6, 10), side = H.ri(8, 12), bot = H.ri(10, 14);
      // 沿垂直對稱軸畫出左半邊（不含對稱軸線本身）：上橫 top/2、左斜 side、下橫 bot/2 -> 完整周界 = top + bot + 2*side
      var halfPerimEdge = top + side + bot; // 左半邊外圍三段（假設 top, bot 是半邊長）
      var fullP = 2 * halfPerimEdge;
      return H.mkQ(3, '(Zadanie tekstowe) Sześciokąt osiowosymetryczny jest podzielony pionową osią symetrii na dwie równe połowy. Wiadomo, że trzy zewnętrzne boki lewej połowy (bez samej osi symetrii) mają długości ' + top + ' cm, ' + side + ' cm i ' + bot + ' cm. Jaki jest obwód całej figury osiowosymetrycznej w cm?',
        fullP + ' cm', [halfPerimEdge + ' cm', (fullP + 2 * side) + ' cm', (halfPerimEdge + side) + ' cm'],
        'Obie strony są całkowicie symetryczne, więc suma długości zewnętrznych boków prawej połowy jest równa lewej: (' + top + ' + ' + side + ' + ' + bot + ') × 2 = ' + halfPerimEdge + ' × 2 = ' + fullP + ' cm。',
        { mode: 'word', trap: 'Sama oś symetrii leży wewnątrz i nie wlicza się do obwodu' });
    }
  ];

  // =========================================================================
  // 18. MATH-P4-18-BAR2：棒形圖（二）：一格代表 10/50/100 與四捨五入（20 種題型）
  // =========================================================================
  function genBigBar(step) {
    var cats = H.pickN(['książka z bajkami', 'Komiksy', 'Książki naukowe', 'Encyklopedie', 'Książki historyczne'], 4);
    var mults = H.shuffle([2, 3, 4, 5]);
    var vals = mults.map(function (m) { return m * step; });
    var yMax = step * 6;
    return { cats: cats, vals: vals, yMax: yMax, step: step, svg: H.SVG4.barBig(cats, vals, yMax, step, 'Liczba książek') };
  }

  B.P4['MATH-P4-18-BAR2'] = [
    function () { // T01 讀取一格代表 10 的棒形圖數值（SVG）
      var b = genBigBar(10), idx = H.ri(0, 3);
      return H.mkQ(1, 'Na podstawie wykresu słupkowego obok, ile egzemplarzy kategorii „ ' + b.cats[idx] + '” ma biblioteka?',
        b.vals[idx] + ' szt.', [(b.vals[idx] / 10) + ' szt.', (b.vals[idx] + 10) + ' szt.', (b.vals[idx] - 10) + ' szt.'],
        'Jedna działka na osi pionowej oznacza 10 książek, ' + b.cats[idx] + ' zajmuje ' + (b.vals[idx] / 10) + ' kratki/kratek = ' + b.vals[idx] + ' szt.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T02 讀取一格代表 50 的棒形圖數值（SVG）
      var b = genBigBar(50), idx = H.ri(0, 3);
      return H.mkQ(1, 'Na podstawie wykresu słupkowego obok, gdzie 1 działka na osi pionowej oznacza 50 książek, ile jest egzemplarzy kategorii „ ' + b.cats[idx] + '”?',
        b.vals[idx] + ' szt.', [(b.vals[idx] / 50) + ' szt.', (b.vals[idx] + 50) + ' szt.', (b.vals[idx] / 5) + ' szt.'],
        b.cats[idx] + ' Odczyt na osi pionowej: ' + b.vals[idx] + ' szt.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T03 讀取一格代表 100 的棒形圖數值（SVG）
      var b = genBigBar(100), idx = H.ri(0, 3);
      return H.mkQ(1, 'Na podstawie wykresu słupkowego obok, ile egzemplarzy ma kategoria „ ' + b.cats[idx] + '”?',
        b.vals[idx] + ' szt.', [(b.vals[idx] / 100) + ' szt.', (b.vals[idx] / 10) + ' szt.', (b.vals[idx] + 100) + ' szt.'],
        'Jedna działka na osi pionowej oznacza 100 książek, więc jest to ' + b.vals[idx] + ' szt.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T04 判斷縱軸每 1 格代表多少（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      return H.mkQ(1, 'Spójrz na wykres słupkowy obok. Ile książek oznacza „1 duża działka” na osi pionowej?',
        step + ' szt.', [(step * 2) + ' szt.', (step / 2) + ' szt.', (step * 5) + ' szt.'],
        'Na osi pionowej pierwsza podziałka od 0 wskazuje ' + step + ', więc każda kratka oznacza: ' + step + ' szt.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T05 找出最多與最少之差（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var mx = Math.max.apply(null, b.vals), mn = Math.min.apply(null, b.vals), diff = mx - mn;
      return H.mkQ(1, 'Na podstawie wykresu obok, o ile więcej jest książek z kategorii o NAJWIĘKSZEJ liczbie niż z kategorii o NAJMNIEJSZEJ liczbie?',
        diff + ' szt.', [(mx + mn) + ' szt.', mx + ' szt.', (diff / step) + ' szt.'],
        'Najwięcej: ' + mx + ' szt. − najmniej: ' + mn + ' szt. = ' + diff + ' szt.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T06 計算四種圖書總數（SVG）
      var step = H.pick([10, 50, 100]), b = genBigBar(step);
      var sum = b.vals.reduce(function (a, c) { return a + c; }, 0);
      return H.mkQ(1, 'Na podstawie wykresu obok, ile ŁĄCZNIE jest książek tych czterech rodzajów?',
        sum + ' szt.', [(sum - b.vals[0]) + ' szt.', (sum + step) + ' szt.', (sum / step) + ' szt.'],
        'Łącznie = ' + b.vals.join(' + ') + ' = ' + sum + ' szt.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T07 四捨五入至十位（為一格代表 10 作歸納）
      var n = H.pick([124, 136, 247, 353, 468, 572]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(1, 'Przed narysowaniem wykresu słupkowego, w którym „1 działka oznacza 10”, zaokrąglij liczbę „ ' + n + '” do DZIESIĄTEK. Jaki jest wynik?',
        String(ans), [String(ans + 10), String(ans - 10), String(Math.round(n / 100) * 100)],
        'Spójrz na cyfrę jedności, aby zaokrąglić do dziesiątek: ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T08 四捨五入至百位（為一格代表 100 作歸納）
      var n = H.pick([348, 352, 629, 764, 845, 951]);
      var ans = Math.round(n / 100) * 100;
      return H.mkQ(1, 'Przed narysowaniem wykresu słupkowego, w którym „1 działka oznacza 100”, zaokrąglij liczbę „ ' + n + '” do SETEK. Jaki jest wynik?',
        String(ans), [String(ans === Math.floor(n / 100) * 100 ? ans + 100 : ans - 100), String(Math.round(n / 10) * 10), String(ans + 200)],
        'Spójrz na cyfrę dziesiątek (5 lub więcej zaokrąglamy w górę, mniej niż 5 w dół): ' + n + ' ≈ ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 某數據佔多少格（一格代表 50 或 100）
      var step = H.pick([50, 100]), grids = H.ri(4, 9), val = step * grids;
      return H.mkQ(1, 'Na wykresie słupkowym, gdzie „1 działka oznacza ' + step + ' osób”, aby przedstawić ' + val + ' osób, ile kratek wysokości powinien mieć słupek?',
        grids + ' jednostek', [(grids * 2) + ' jednostek', (grids + 1) + ' jednostek', (val / 10) + ' jednostek'],
        val + ' ÷ ' + step + ' = ' + grids + ' jednostek.', { mode: 'fill' });
    },
    function () { // T10 兩指定類別合共（SVG）
      var b = genBigBar(50);
      var sum = b.vals[0] + b.vals[2];
      return H.mkQ(1, 'Na podstawie wykresu obok, ile łącznie książek mają kategorie „ ' + b.cats[0] + '” i „ ' + b.cats[2] + '”?',
        sum + ' szt.', [Math.abs(b.vals[0] - b.vals[2]) + ' szt.', (sum + 50) + ' szt.', (b.vals[1] + b.vals[3]) + ' szt.'],
        b.vals[0] + ' + ' + b.vals[2] + ' = ' + sum + ' szt.',
        { mode: 'fill', svg: b.svg });
    },
    function () { // T11 選擇合適的縱軸單位（一格代表 10 / 50 / 100）
      return H.mkQ(1, 'Jeśli cztery dane statystyczne to 280, 420, 590 i 710, a oś pionowa wykresu słupkowego ma tylko 8 działek wysokości, którą skalę najlepiej wybrać?',
        '1 działka oznacza 100', ['1 działka oznacza 10', '1 działka oznacza 20', '1 działka oznacza 50'],
        'Największa wartość to 710, więc 8 działek musi pomieścić co najmniej 800: 8 × 100 = 800 (gdy 1 działka oznacza 50, sięga najwyżej do 400 – to za mało!).', { mode: 'mc' });
    },
    function () { // T12 棒形圖倍數比較（甲是乙的幾倍，SVG）
      var cats = ['poniedziałek', 'wtorek', 'środa', 'czwartek'];
      var vals = [100, 300, 200, 400];
      return H.mkQ(1, 'Na podstawie wykresu słupkowego liczby zwiedzających obok, ile razy więcej osób zwiedzało w czwartek niż w poniedziałek?',
        '4 razy', ['3 razy', '2 razy', '300 razy'],
        'Czwartek 400 osób ÷ poniedziałek 100 osób = 4 razy.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 500, 100, 'Liczba osób') });
    },
    function () { // T13 [陷阱] 半格讀數（一格代表 50 → 半格 ＝ 25；一格代表 100 → 半格 ＝ 50！SVG）
      var cats = ['jabłko', 'pomarańcza', 'gruszka', 'winogrona'];
      var vals = [150, 250, 200, 350];
      var idx = H.pick([0, 1, 3]);
      return H.mkQ(2, 'Na podstawie wykresu obok (1 duża działka na osi pionowej oznacza 100 szt.), słupek dla „ ' + cats[idx] + '” kończy się dokładnie w połowie między dwiema liniami poziomymi (pół działki). Ile sztuk oznacza?',
        vals[idx] + ' szt.', [(vals[idx] - 45) + ' szt.', (vals[idx] + 50) + ' szt.', (vals[idx] - 50) + ' szt.'],
        'Każda działka oznacza 100 sztuk, więc „pół działki” oznacza 50 sztuk (a nie 5!), ' + cats[idx] + ' to ' + vals[idx] + ' jabłek.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Liczba sztuk'), trap: 'Błędne odczytanie połowy dużej działki jako 5 lub 0.5' });
    },
    function () { // T14 [陷阱] 湊整至最接近的五十（一格代表 50 之四捨五入！）
      var pack = H.pick([
        [178, '200', '150', '180', '100'],
        [223, '200', '250', '220', '300'],
        [336, '350', '300', '340', '400'],
        [462, '450', '500', '460', '400']
      ]);
      return H.mkQ(2, 'Podczas tworzenia wykresu słupkowego, gdzie „1 działka oznacza 50”, zaokrąglij liczbę „ ' + pack[0] + '” do najbliższej WIELOKROTNOŚCI 50. Jaką wartość należy narysować?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Porównaj odległość liczby ' + pack[0] + ' od dwóch sąsiednich wielokrotności liczby 50; najbliżej jest ' + pack[1] + '。',
        { mode: 'mc', trap: 'Zaokrąglanie do wielokrotności 50 (nie do dziesiątek/setek)' });
    },
    function () { // T15 [陷阱] 四捨五入「連續進位」陷阱（如 296 取十位 ＝ 300！）
      var n = H.pick([296, 398, 495, 597]);
      var ans = Math.round(n / 10) * 10;
      return H.mkQ(2, 'Zaokrąglij liczbę „ ' + n + '” do DZIESIĄTEK. Jaki jest wynik? (Uwaga na przeniesienie do kolejnego rzędu!)',
        String(ans), [String(ans - 10), String(ans - 100), String(ans + 10)],
        'Cyfra jedności ≥ 5 zwiększa dziesiątki o 1; w dziesiątkach 9 + 1 = 10 przenosi 1 do rzędu setek, co daje ' + ans + '!',
        { mode: 'fill', trap: 'Zaokrąglanie z przeniesieniem przez cyfrę 9' });
    },
    function () { // T16 [陷阱] 橫向棒形圖／縱軸數值問「佔總數幾分之幾（約至最簡）」（SVG）
      var cats = ['minibus', 'autobus', 'Metro', 'Pieszo'];
      var vals = [50, 150, 200, 100]; // 總數 = 500
      return H.mkQ(2, 'Wykres słupkowy obok pokazuje środki transportu uczniów do szkoły. Jaką część wszystkich ankietowanych stanowią uczniowie jeżdżący metrem? (Zapisz ułamek nieskracalny)',
        '2/5', ['1/2', '3/10', '2/3'],
        'Razem uczniów = 50 + 150 + 200 + 100 = 500; metrem jeździ 200 osób, czyli 200/500 = 2/5.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 250, 50, 'Liczba osób'), trap: 'Po odczytaniu wykresu pamiętaj o obliczeniu sumy wszystkich osób i skróceniu ułamka' });
    },
    function () { // T17 [陷阱] 已知四項總數與圖中三項，反推漏畫的第四項（SVG）
      var cats = ['Klasa A', 'Klasa B', 'Klasa C'];
      var v = [H.pick([100, 150]), H.pick([200, 250]), H.pick([150, 200])];
      var dVal = H.pick([100, 150, 200]);
      var tot = v[0] + v[1] + v[2] + dVal;
      return H.mkQ(2, 'Wykres obok pokazuje kwoty zebrane przez klasy 4A, 4B i 4C. Wiadomo, że wszystkie cztery klasy 4A, 4B, 4C i 4D zebrały razem ' + tot + ' zł. Ile zł zebrała pominięta na wykresie klasa 4D?',
        dVal + ' zł', [(tot - v[0] - v[1]) + ' zł', (dVal + 50) + ' zł', (v[0] + v[1] + v[2]) + ' zł'],
        'Klasy A, B i C razem = ' + v.join(' + ') + ' = ' + (v[0] + v[1] + v[2]) + ' zł; klasa D = ' + tot + ' − ' + (v[0] + v[1] + v[2]) + ' = ' + dVal + ' zł.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, v, 300, 50, 'Kwota (zł)'), trap: 'Obliczanie brakującej wartości słupka' });
    },
    function () { // T18 [陷阱] 問「少於某數的項目合共多少」（條件篩選，SVG）
      var cats = ['styczeń (1. miesiąc)', 'luty (2. miesiąc)', 'Marzec', 'Kwiecień'];
      var vals = [150, 300, 200, 350];
      return H.mkQ(2, 'Na podstawie wykresu obok, ile łącznie sztuk sprzedano w miesiącach o sprzedaży MNIEJSZEJ niż 250 sztuk?',
        '350 szt.', ['650 szt.', '1000 szt.', '200 szt.'],
        'Mniej niż 250 sztuk sprzedano w styczniu (150) i w marcu (200), razem 150 + 200 = 350 szt.',
        { mode: 'fill', svg: H.SVG4.barBig(cats, vals, 400, 100, 'Liczba sztuk'), trap: 'Dodawanie tylko miesięcy spełniających warunek' });
    },
    function () { // T19 [高階] 棒形圖結合單價求總營業額（列式應用題，SVG）
      var cats = ['czekolada', 'Truskawka', 'Matcha', 'Waniliowe'];
      var vals = [200, 150, 100, 250]; // 總數 700
      var price = H.pick([8, 12, 15]), tot = 700 * price;
      return H.mkQ(3, '(Zadanie tekstowe z działaniem) Wykres obok przedstawia liczbę porcji czterech smaków lodów sprzedanych w cukierni w ciągu tygodnia. Każda porcja kosztuje ' + price + ' zł. Ile zł zarobiła cukiernia w tym tygodniu ze sprzedaży lodów?',
        tot.toLocaleString('en-US') + ' zł',
        [(250 * price).toLocaleString('en-US') + ' zł', (700 + price) + ' zł', ((700 - 100) * price).toLocaleString('en-US') + ' zł'],
        'Łączna liczba porcji = 200 + 150 + 100 + 250 = 700; łączny przychód = 700 × ' + price + ' = ' + tot.toLocaleString('en-US') + ' zł.',
        { mode: 'word', svg: H.SVG4.barBig(cats, vals, 300, 50, 'Liczba porcji'), trap: 'Odczytanie dużych liczb z wykresu i pomnożenie przez cenę jednostkową' });
    },
    function () { // T20 [高階] 四捨五入誤差分析（原數可能的最大與最小值）
      var r = H.pick([300, 400, 500, 600]);
      var maxOrig = r + 49, minOrig = r - 50;
      return H.mkQ(3, '(Zadanie na myślenie) Liczbę zwiedzających szkołę zaokrąglono do SETEK i narysowano na wykresie słupkowym jako ' + r + ' osób. Jaka mogła być „największa” i „najmniejsza” rzeczywista liczba zwiedzających?',
        'Najwięcej: ' + maxOrig + ' osób, najmniej ' + minOrig + ' os.',
        ['Najwięcej: ' + (r + 50) + ' osób, najmniej ' + (r - 50) + ' os.',
         'Najwięcej: ' + (r + 40) + ' osób, najmniej ' + (r - 40) + ' os.',
         'Najwięcej: ' + (r + 49) + ' osób, najmniej ' + (r - 49) + ' os.'],
        'Przy zaokrąglaniu do setek patrzymy na cyfrę dziesiątek: najmniej to ' + minOrig + ' (dziesiątki 5 zaokrąglamy w górę do ' + r + '); najwięcej to ' + maxOrig + ' (dziesiątki 4 zaokrąglamy w dół do ' + r + ', a nie ' + (r + 50) + '!)。',
        { mode: 'mc', trap: 'Wyznaczanie zakresu przed zaokrągleniem (+49 / -50)' });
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
  B["P4"] = B["P4"] || {};
  var ADDON = {"MATH-P4-01-MUL2D":[[1,"64 × 48 = ?","3072",[],"64 × 8 = 512; 64 × 40 = 2560; 512 + 2560 = 3072. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Mnożenie liczby dwucyfrowej przez dwucyfrową z przeniesieniem",null],[1,"70 × 136 = ?","9520",[],"Najpierw oblicz 7 × 136 = 952, a następnie dopisz jedno 0 na końcu, aby otrzymać 9520. | Schemat oceniania: Pominięcie końcowego zera daje 0 punktów.","fill","Mnożenie liczby trzycyfrowej przez wielokrotność liczby 10 (końcowe zero)",null],[2,"Użyj sprytnego sposobu mnożenia, aby uzupełnić luki: 32 × 125 = ( ___ ) × ( 8 × 125 ) = ______","4, 4000",[],"Rozłóż 32 na 4 × 8, najpierw oblicz 8 × 125 = 1000, a następnie pomnóż przez 4, co daje 4000. | Schemat oceniania: 1 punkt za każdą lukę.","fill","Łączność mnożenia (tworzenie 1000)",null],[1,"Chi Chung oszczędza $45 każdego miesiąca. Przeznacza wszystkie swoje oszczędności z jednego roku na zakup zdalnie sterowanego samochodu. Ile kosztuje zdalnie sterowany samochód?","$540",[],"Rok ma 12 miesięcy.\nKoszt zdalnie sterowanego samochodu: 45 × 12 = 540 (dolarów)\nOdpowiedź: Zdalnie sterowany samochód kosztuje $540. | Schemat oceniania: Wymagane jest działanie w poziomie, odpowiedź i zdanie podsumowujące.","word","Ukryta wielkość: 1 rok = 12 miesięcy",null],[1,"Całodobowy sklep spożywczy (24-godzinny) ma średni przychód $265 na godzinę. Jaki jest całkowity przychód tego sklepu w ciągu „pół doby”?","$3180",[],"Doba ma 24 godziny, więc pół doby to 12 godzin.\nPrzychód za pół doby: 265 × 12 = 3180 (dolarów)\nOdpowiedź: Całkowity przychód za pół doby wynosi $3180. | Schemat oceniania: Pomnożenie przez 24 (błędne zrozumienie „pół doby”) daje 0 punktów za całe zadanie.","word","Ukryta wielkość: pół doby = 12 godzin",null],[1,"Pracownik kawiarni zarabia $55 za godzinę i pracuje 8 godzin dziennie. W zeszłym miesiącu pracował przez 22 dni. Ile łącznie zarobił?","$9680",[],"Łączne zarobki: 55 × 8 × 22 = 440 × 22 = 9680 (dolarów)\nOdpowiedź: Pracownik zarobił łącznie $9680. | Schemat oceniania: Przyznać punkty za poprawne działanie w poziomie.","word","Wielokrotne mnożenie trzech liczb przy obliczaniu zarobków",null],[1,"Każda skrzynka świeżego mleka zawiera 25 kartonów, a każdy karton mieści 236 mL mleka. Ile mL świeżego mleka znajduje się łącznie w 4 skrzynkach?","23600 mL",[],"Łączna objętość mleka: 236 × 25 × 4 = 236 × 100 = 23600 (mL)\nOdpowiedź: W 4 skrzynkach znajduje się łącznie 23600 mL świeżego mleka. | Schemat oceniania: Przyznać punkty za poprawne działanie w poziomie; obliczenie 25 × 4 = 100 jako pierwsze minimalizuje ryzyko błędu.","word","Mnożenie trzech liczb (grupowanie 25 × 4 = 100)",null]],"MATH-P4-02-DIV2D":[[1,"756 ÷ 28 = ?","27",[],"28 × 20 = 560; 756 - 560 = 196; 196 ÷ 28 = 7; więc iloraz wynosi 27. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Dzielenie bez reszty przez dzielnik dwucyfrowy",null],[1,"943 ÷ 26 = ? (Podaj iloraz i resztę)","36 … 7",[],"26 × 36 = 936; 943 - 936 = 7, więc odpowiedź to 36 … 7. | Schemat oceniania: Zarówno iloraz, jak i reszta muszą być poprawne.","fill","Dzielenie z resztą przez dzielnik dwucyfrowy",null],[1,"689 ÷ 34 = ? (Podaj iloraz i resztę)","20 … 9",[],"34 × 20 = 680 z resztą 9. Po uzyskaniu 2 w rzędzie dziesiątek, 9 nie dzieli się przez 34, więc w rzędzie jedności należy wpisać 0, co daje 20 … 9. | Schemat oceniania: Pominięcie 0 w rzędzie jedności (zapis 2 … 9) daje 0 punktów.","fill","Dzielenie liczby trzycyfrowej przez dwucyfrową z 0 w rzędzie jedności ilorazu",null],[2,"Mama płaci 4 banknotami po $50 za ręczniki, które kosztują po $18 za sztukę. Ile co najwyżej ręczników może kupić? (Zapisz działanie w poziomie, obliczenia, odpowiedź i zdanie podsumowujące)","11 ręczników",[],"Maksymalna liczba ręczników: 50 × 4 ÷ 18 = 200 ÷ 18 = 11 (ręczników) … 2 (dolary)\nPozostałe $2 nie wystarczą na zakup kolejnego ręcznika.\nOdpowiedź: Może kupić co najwyżej 11 ręczników. | Schemat oceniania: Zaokrąglenie w dół daje 11 ręczników; błędne zaokrąglenie w górę do 12 odejmuje punkt za odpowiedź.","word","Logika reszty: zaokrąglenie w dół („co najwyżej”), ukryta suma (4 × $50)",null],[3,"Podziel 490 przez „największą dwucyfrową liczbę parzystą”. Iloraz wynosi ______.","5",[],"Największa liczba dwucyfrowa to 99 (nieparzysta), więc największa dwucyfrowa liczba parzysta to 98; 490 ÷ 98 = 5. | Schemat oceniania: Podzielenie przez 99 lub 90 daje 0 punktów.","fill","Ukryta wiedza: największa dwucyfrowa liczba parzysta = 98",null]],"MATH-P4-05-DISTRIB":[[1,"520 - 864 ÷ 18 = ?","472",[],"Najpierw dzielenie: 864 ÷ 18 = 48; potem odejmowanie: 520 - 48 = 472. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Kolejność wykonywania działań: dzielenie przed odejmowaniem",null],[1,"315 - 216 ÷ (12 × 3) = ?","309",[],"Najpierw oblicz wyrażenie w nawiasie: 12 × 3 = 36; następnie podziel: 216 ÷ 36 = 6; na koniec 315 - 6 = 309. | Schemat oceniania: Zignorowanie nawiasów i obliczenie 216 ÷ 12 × 3 = 54 daje 0 punktów.","fill","Wieloetapowe działania mieszane z nawiasami",null],[1,"175 + (14 × 9 ÷ 21) - 46 = ?","135",[],"Wewnątrz nawiasu: 14 × 9 = 126, 126 ÷ 21 = 6; następnie 175 + 6 - 46 = 135. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Mnożenie i dzielenie w nawiasach, a następnie dodawanie i odejmowanie",null],[2,"W każdym pudełku mango jest 16 owoców mango, a w każdym pudełku kiwi jest 28 owoców kiwi. Ciocia dzieli po równo 1 pudełko mango i 2 pudełka kiwi między 4 rodziny. Ile sztuk owoców otrzyma każda rodzina? (Należy zapisać jedno wyrażenie z nawiasem)","18 sztuk",[],"Owoce na jedną rodzinę: (16 + 28 × 2) ÷ 4 = (16 + 56) ÷ 4 = 72 ÷ 4 = 18 (sztuk)\nOdpowiedź: Każda rodzina otrzyma 18 sztuk owoców. | Schemat oceniania: Pominięcie nawiasów (zapis 16 + 28 × 2 ÷ 4) czyni działanie w poziomie błędnym i daje 0 punktów za całe zadanie!","word","Obowiązkowe nawiasy w wyrażeniu złożonym (najpierw dodaj, potem podziel po równo)",null],[2,"Pierwotna cena pudełka śniadaniowego wynosi $38, a Yan Yee ma dokładnie tyle pieniędzy, aby kupić 3 takie pudełka. Dziś pudełka śniadaniowe są w promocji po $29 za sztukę. Po zakupie 2 pudełek w cenie promocyjnej Yan Yee zostało $______.","56",[],"Pieniądze Yan Yee na początku: 38 × 3 = $114; wydane na 2 pudełka w promocji: 29 × 2 = $58; pozostało: 114 - 58 = $56. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Obliczanie początkowego budżetu z ceny pierwotnej, a następnie reszty przy cenie promocyjnej",null],[2,"Młodszy brat ma słoik z 320 cukierkami owocowymi. Po zjedzeniu 264 cukierków resztę zjada dokładnie w ciągu dwóch tygodni. W ciągu tych dwóch tygodni zjada średnio ______ cukierków dziennie.","4",[],"Dwa tygodnie = 14 dni; pozostałe cukierki = 320 - 264 = 56; średnio zjadane dziennie = 56 ÷ 14 = 4 cukierki. | Schemat oceniania: Dzielenie przez 2 lub 7 daje 0 punktów.","fill","Najpierw odejmowanie, potem dzielenie przez dwa tygodnie (14 dni)",null],[3,"Wiedząc, że rok 2008 był rokiem przestępnym, ile łącznie dni jest w pięciu latach: „2008, 2012, 2016, 2020, 2024”? ______","1830",[],"Wszystkie pięć lat jest wielokrotnościami liczby 4 (wszystkie są latami przestępnymi), więc każdy ma 366 dni; łączna liczba dni = 366 × 5 = 1830 dni. | Schemat oceniania: Użycie 365 × 5 = 1825 daje 0 punktów.","fill","Pułapka z łączną liczbą dni w pięciu kolejnych latach przestępnych",null],[1,"Pierwotna cena zestawu encyklopedii wynosi $420, a cena promocyjna na Targach Książki to $355. Starszy brat i młodszy brat dzielą się kosztem po równo, aby kupić jeden zestaw w cenie promocyjnej. Średnio każda osoba płaci ______ dolarów ______ centów.","177, 50",[],"Pierwotna cena $420 jest informacją zbędną. 355 ÷ 2 = $177.5, czyli 177 dolarów 50 centów. | Schemat oceniania: Pełne punkty tylko wtedy, gdy obie luki są poprawne; zapisanie $0.5 jako 5 centów daje 0 punktów.","fill","Równy podział kosztu promocyjnego w dolarach i centach (cena pierwotna jako zmyłka)",null],[2,"Kapusta choy sum kosztuje $16 za kg, a kapusta pak choi kosztuje za kg połowę tego, co choy sum. Mama kupuje „po 2 kg każdej” – zarówno choy sum, jak i pak choi. Ile musi zapłacić łącznie?","$48",[],"Cena pak choi za kg: 16 ÷ 2 = $8; Łączna zapłata: (16 + 16 ÷ 2) × 2 = 24 × 2 = 48 (dolarów)\nOdpowiedź: Musi zapłacić łącznie $48. | Schemat oceniania: Przeoczenie „po 2 kg każdej” i podanie odpowiedzi $24 daje 0 punktów za całe zadanie.","word","Zakup po 2 kg każdego rodzaju + połowa ceny jednostkowej (obliczenie dwuetapowe)",null]],"MATH-P4-03-FACTORS":[[1,"Które z poniższych liczb są podzielne przez 3? (Wpisz wszystkie poprawne litery; wszystkie muszą być poprawne, aby uzyskać punkty)\nA. 1245   B. 2468   C. 5070   D. 6214","A, C",[],"A: 1+2+4+5=12 (tak); B: 2+4+6+8=20 (nie); C: 5+0+7+0=12 (tak); D: 6+2+1+4=13 (nie). | Schemat oceniania: Wszystkie odpowiedzi muszą być poprawne, aby otrzymać punkty.","fill","Podzielność przez 3 (suma cyfr jest wielokrotnością 3); wszystko albo nic",null],[1,"(a) Jaką najmniejszą liczbę trzeba dodać do 782, aby była podzielna przez 5? ______; (b) Jaką najmniejszą liczbę trzeba odjąć od 3067, aby była podzielna przez 10? ______.","(a) 3; (b) 7",[],"(a) Dodanie 3 do cyfry jedności 2 daje 5 (785), co jest podzielne przez 5; (b) Odjęcie 7 od cyfry jedności daje 0 (3060), co jest podzielne przez 10. | Schemat oceniania: 1 punkt za każdą lukę.","fill","Najmniejsza liczba do dodania/odjęcia dla podzielności przez 5 i 10",null],[2,"Zapisz najmniejszą czterocyfrową liczbę nieparzystą, która jest „podzielna przez 5”: ______","1005",[],"Liczba podzielna przez 5 kończy się cyfrą 0 lub 5. Ponieważ musi być nieparzysta, cyfrą jedności musi być 5. Aby liczba czterocyfrowa była jak najmniejsza, wstawiamy 1 w rzędzie tysięcy oraz 0 w rzędzie setek i dziesiątek, otrzymując 1005. | Schemat oceniania: Zapisanie 1000 (parzysta) lub 1025 daje 0 punktów.","fill","Najmniejsza czterocyfrowa liczba nieparzysta podzielna przez 5",null],[2,"Liczba trzycyfrowa „★52” jest podzielna przez 3. Największa możliwa wartość ★ wynosi ______.","8",[],"Suma cyfr ★ + 5 + 2 = ★ + 7 musi być wielokrotnością liczby 3. ★ może wynosić 2, 5 lub 8, więc największa to 8 (852 ÷ 3 = 284). | Schemat oceniania: Podanie 2 lub 5 (nie największej) daje 0 punktów.","fill","Brakująca cyfra w liczbie trzycyfrowej podzielnej przez 3 (znajdź maksimum)",null],[3,"Liczba czterocyfrowa „2 □ 4 △” jest podzielna zarówno przez 2, jak i przez 3. Wpisz odpowiednie cyfry, aby ta liczba czterocyfrowa była jak największa: 2 ______ 4 ______","2946",[],"Aby zmaksymalizować wartość, najpierw ustaw cyfrę setek □ na największą cyfrę 9. Suma cyfr wynosi 2 + 9 + 4 + △ = 15 + △. Aby liczba była podzielna przez 2 (parzysta) i przez 3, △ musi być parzysta i sprawiać, że 15 + △ będzie wielokrotnością 3, więc △ może wynosić 0 lub 6. Wybór największej daje 6, czyli 2946. | Schemat oceniania: Zapisanie 2848 (niepodzielna przez 3) lub 2940 (nie największa) daje 0 punktów.","fill","Największa liczba czterocyfrowa podzielna jednocześnie przez 2 i 3",null],[2,"Jaka jest różnica między największą liczbą dwucyfrową a najmniejszą liczbą dwucyfrową podzielnymi przez 3? ______","87",[],"Największą liczbą dwucyfrową podzielną przez 3 jest 99, a najmniejszą liczbą dwucyfrową podzielną przez 3 jest 12; różnica wynosi 99 - 12 = 87. | Schemat oceniania: Błędne uznanie 3 za najmniejszą liczbę dwucyfrową (99 - 3 = 96) daje 0 punktów.","fill","Różnica między największą i najmniejszą dwucyfrową wielokrotnością liczby 3",null],[1,"Wypisz wszystkie dzielniki liczby 24 (wszystkie muszą być poprawne, aby uzyskać punkty): ______","1, 2, 3, 4, 6, 8, 12, 24",[],"Pary dzielników: 1×24, 2×12, 3×8, 4×6 — łącznie 8 dzielników. | Schemat oceniania: Pominięcie jakiegokolwiek dzielnika (zwłaszcza 1 lub 24) daje 0 punktów za całe zadanie.","fill","Wypisywanie wszystkich dzielników bez pomijania 1 i samej liczby; wszystko albo nic",null],[1,"Siódma wielokrotność pewnej liczby wynosi 63. Wśród wszystkich dzielników tej liczby najmniejszy to ______, a największy to ______.","1, 9",[],"Ta liczba to 63 ÷ 7 = 9. Dla każdej dodatniej liczby całkowitej najmniejszym dzielnikiem jest zawsze 1, a największym dzielnikiem jest zawsze sama ta liczba (9). | Schemat oceniania: 1 punkt za każdą lukę.","fill","Wyznaczanie liczby z jej k-tej wielokrotności, a następnie jej najmniejszego i największego dzielnika",null],[1,"Wypisz wszystkie liczby pierwsze między 10 a 25 (wszystkie muszą być poprawne, aby uzyskać punkty): ______","11, 13, 17, 19, 23",[],"Sprawdź po kolei: 11, 13, 17, 19 i 23 mają tylko po dwa dzielniki (1 i samą siebie); 15 = 3×5 oraz 21 = 3×7 są liczbami złożonymi. | Schemat oceniania: Wszystkie muszą być poprawne, aby uzyskać punkty; uczniowie często mylnie uznają 21 za liczbę pierwszą.","fill","Wypisywanie liczb pierwszych w zakresie (unikanie pułapki 15/21/27); wszystko albo nic",null],[2,"Jeśli P jest liczbą pierwszą, które z poniższych stwierdzeń jest „NIEPOPRAWNE”?","P musi być liczbą nieparzystą",["P ma dokładnie dwa dzielniki","1 jest dzielnikiem liczby P","2 razy P jest liczbą złożoną"],"2 jest liczbą pierwszą, a jednocześnie jest liczbą parzystą, więc stwierdzenie „P musi być liczbą nieparzystą” jest niepoprawne! Wszystkie pozostałe stwierdzenia są prawdziwe. | Schemat oceniania: Przyznać punkt za wybranie „P musi być liczbą nieparzystą”.","mc","2 jest jedyną parzystą liczbą pierwszą (obalenie mitu, że „wszystkie liczby pierwsze są nieparzyste”)",null],[1,"Gdy pomnożymy przez siebie dowolne dwie liczby pierwsze, jakiego rodzaju liczbą musi być iloczyn?","Liczbą złożoną",["Liczbą pierwszą","Liczbą parzystą","Liczbą nieparzystą"],"Niech dwie liczby pierwsze to p i q. Ich iloczyn p×q ma co najmniej dzielniki 1, p, q oraz p×q (a jeśli p = q, to nadal ma 3 dzielniki: 1, p, p²), więc musi być liczbą złożoną. | Schemat oceniania: Przyznać punkt za wybranie „Liczbą złożoną”.","mc","Iloczyn dwóch liczb pierwszych jest zawsze liczbą złożoną",null]],"MATH-P4-04-HCFLCM":[[1,"Użyj metody wypisywania, aby znaleźć Największy Wspólny Dzielnik (NWD) liczb 18 i 24:\n(a) Wszystkie dzielniki liczby 18: ______; (b) Wszystkie dzielniki liczby 24: ______; (c) NWD liczb 18 i 24 wynosi ______.","(a) 1, 2, 3, 6, 9, 18; (b) 1, 2, 3, 4, 6, 8, 12, 24; (c) 6",[],"Ich wspólne dzielniki to 1, 2, 3 i 6, więc Największy Wspólny Dzielnik (NWD) to 6. | Schemat oceniania: Wszystkie dzielniki w (a) i (b) muszą być poprawne, aby otrzymać punkty za te części.","fill","Wyznaczanie NWD metodą wypisywania dzielników",null],[1,"Użyj krótkiego dzielenia (wspólnego rozkładu), aby znaleźć NWD liczb 24 i 36: ______","12",[],"Podziel 24 i 36 przez 2, otrzymując 12 i 18; podziel ponownie przez 2, otrzymując 6 i 9; podziel przez 3, otrzymując 2 i 3 (liczby względnie pierwsze). NWD = 2 × 2 × 3 = 12. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź; uczniowie często zapominają podzielić przez ostatni wspólny dzielnik 3 i odpowiadają 4.","fill","Wyznaczanie NWD metodą krótkiego dzielenia",null],[1,"Znajdź Najmniejszą Wspólną Wielokrotność (NWW) liczb 12 i 18: ______","36",[],"NWD liczb 12 i 18 to 6, a pozostałe ilorazy to 2 i 3, więc NWW = 6 × 2 × 3 = 36. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Wyznaczanie NWW metodą krótkiego dzielenia",null],[1,"Wiedząc, że 45 jest wielokrotnością liczby 9: (a) NWD liczb 9 i 45 wynosi ______; (b) NWW liczb 9 i 45 wynosi ______.","(a) 9; (b) 45",[],"Gdy większa liczba jest wielokrotnością mniejszej, NWD = mniejsza liczba (9), a NWW = większa liczba (45). | Schemat oceniania: 1 punkt za każdą lukę.","fill","Skrót na NWD i NWW, gdy jedna liczba jest wielokrotnością drugiej",null],[1,"(a) NWD liczb 8 i 9 wynosi ______; (b) NWW liczb 8 i 9 wynosi ______.","(a) 1; (b) 72",[],"Dwie kolejne dodatnie liczby całkowite (8 i 9) są względnie pierwsze: ich NWD wynosi 1, a ich NWW to ich iloczyn 8 × 9 = 72. | Schemat oceniania: 1 punkt za każdą lukę; uczniowie często wpisują 0 jako NWD liczb względnie pierwszych.","fill","Liczby względnie pierwsze: NWD = 1 i NWW = iloczyn",null],[1,"Pierwsza wspólna wielokrotność (NWW) liczb 14 i 9 wynosi 126. Ich trzecia wspólna wielokrotność wynosi ______.","378",[],"Wszystkie wspólne wielokrotności są wielokrotnościami NWW, więc trzecia wspólna wielokrotność = 126 × 3 = 378. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Znajdowanie k-tej wspólnej wielokrotności na podstawie NWW",null],[2,"Autobus linii A odjeżdża co 12 minut, a autobus linii B odjeżdża co 15 minut. Oba autobusy odjeżdżają razem o 8:00 rano. Następny wspólny odjazd nastąpi o godzinie ______ : ______ rano.","9:00 rano (9 h 0 min)",[],"NWW liczb 12 i 15 to 60 minut (czyli 1 godzina); 8:00 + 1 godzina = 9:00 rano. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Zastosowanie NWW w życiu codziennym: wspólny odjazd autobusów",null],[2,"Nauczycielka ma 30 ołówków i 45 gumek. Chce podzielić po równo wszystkie przybory do jednakowych zestawów upominkowych, tak aby nic nie zostało. Ile co najwyżej zestawów może przygotować? ______","15",[],"Maksymalna liczba zestawów to NWD liczb 30 i 45 = 15 zestawów (w każdym po 2 ołówki i 3 gumki). | Schemat oceniania: Pomylenie NWD z NWW i odpowiedź 90 daje 0 punktów.","fill","Zastosowanie NWD w życiu codziennym: maksymalna liczba jednakowych zestawów",null],[3,"NWD dwóch liczb wynosi 6, a ich NWW wynosi 36. Wiedząc, że jedną z tych liczb jest 12, druga liczba wynosi ______.","18",[],"Korzystając z własności „Pierwsza liczba × Druga liczba = NWD × NWW”: 6 × 36 = 216, więc druga liczba = 216 ÷ 12 = 18. Sprawdzenie: NWD(12, 18) = 6, NWW(12, 18) = 36. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Wyznaczanie nieznanej liczby na podstawie NWD i NWW",null]],"MATH-P4-06-IMPROPER":[[1,"Który z poniższych ułamków „NIE” jest ułamkiem niewłaściwym?","7/8",["8/8","19/7","15/6"],"Ułamek niewłaściwy ma licznik większy lub równy mianownikowi (więc 8/8 również jest ułamkiem niewłaściwym). Tylko 7/8 ma licznik mniejszy od mianownika, co czyni go ułamkiem właściwym. | Schemat oceniania: Przyznać punkt za wybranie 7/8; uczniowie często mylnie biorą 8/8 za ułamek właściwy.","mc","Ułamek o liczniku równym mianownikowi (8/8) jest ułamkiem niewłaściwym",null],[1,"Zamień 12 5/8 na ułamek niewłaściwy: ______","101/8",[],"Licznik = 12 × 8 + 5 = 96 + 5 = 101; mianownik pozostaje 8, co daje 101/8. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Zamiana liczby mieszanej na ułamek niewłaściwy",null],[1,"Zamień 42/8 na liczbę mieszaną w najprostszej postaci: ______","5 1/4",[],"42 ÷ 8 = 5 … 2, co daje 5 2/8. Podziel licznik i mianownik przez 2, aby skrócić do najprostszej postaci: 5 1/4. | Schemat oceniania: Brak skrócenia do najprostszej postaci (zapis 5 2/8) odejmuje punkty lub daje 0 punktów (ścisła zasada od klasy 4!).","fill","Zamiana ułamka niewłaściwego na liczbę mieszaną w najprostszej postaci",null],[1,"Porównaj i wpisz „>”, „<” lub „=”: (a) 6 ___ 48/8; (b) 13/13 ___ 5/6.","(a) =; (b) >",[],"(a) 48 ÷ 8 = 6, więc są równe; (b) 13/13 = 1, co jest większe od ułamka właściwego 5/6. | Schemat oceniania: 1 punkt za każdą lukę.","fill","Rozpoznawanie równości między liczbami całkowitymi a ułamkami niewłaściwymi",null],[3,"Uporządkuj ułamki 7/8, 9/10 i 5/6 w kolejności malejącej (wszystkie muszą być poprawne, aby uzyskać punkty): ______ > ______ > ______","9/10 > 7/8 > 5/6",[],"Każdemu ułamkowi brakuje 1 części do całości (1): 9/10 brakuje 1/10 do 1 (najmniejsza różnica), 7/8 brakuje 1/8 do 1, a 5/6 brakuje 1/6 do 1 (największa różnica). Im bliżej 1, tym większy ułamek, więc 9/10 > 7/8 > 5/6. | Schemat oceniania: Wszystkie muszą być poprawne, aby otrzymać punkty; klasyczne zadanie na wysokie wyczucie liczbowe.","fill","Porównywanie ułamków o różnych mianownikach przez dopełnienie do 1",null]],"MATH-P4-07-EQUIV":[[1,"Wpisz odpowiednie liczby w luki: (a) 5/9 = ( ___ )/18 = ( ___ )/54; (b) 7 = ( ___ )/4.","(a) 10, 30; (b) 28",[],"(a) Pomnóż licznik i mianownik przez 2, aby uzyskać 10/18, oraz przez 6, aby uzyskać 30/54; (b) 7 × 4 = 28, czyli 28/4. | Schemat oceniania: 1 punkt za każdą lukę.","fill","Ułamki równoważne przez rozszerzanie; liczba całkowita jako ułamek niewłaściwy",null],[1,"Skróć ułamek 36/48 do najprostszej postaci: ______","3/4",[],"NWD liczb 36 i 48 wynosi 12; podzielenie licznika i mianownika przez 12 daje 3/4. | Schemat oceniania: Brak skrócenia do najprostszej postaci (np. 6/8 lub 9/12) daje 0 punktów.","fill","Skracanie ułamka do najprostszej postaci (ułamek nieskracalny)",null],[2,"Uporządkuj liczby 0.28, 1.105 oraz 1 2/10 w kolejności malejącej (wszystkie muszą być poprawne, aby uzyskać punkty): ______ > ______ > ______","1 2/10 > 1.105 > 0.28",[],"Zamień 1 2/10 na ułamek dziesiętny 1.2 (czyli 1.200). Porównując cyfrę części dziesiątych: 1.200 > 1.105 > 0.28. | Schemat oceniania: Wszystkie muszą być poprawne, aby otrzymać punkty; częsty błąd to przekonanie, że 1.105 jest większe, bo ma więcej cyfr po przecinku.","fill","Porządkowanie ułamków mieszanych i dziesiętnych; wszystko albo nic",null],[2,"Luty w tym roku ma 28 dni, z czego 1/4 stanowią święta i ferie szkolne, a pozostałe dni to dni nauki szkolnej. Ile dni nauki szkolnej jest w lutym w tym roku? ______","21",[],"Liczba dni wolnych: 28 ÷ 4 = 7 dni; dni nauki szkolnej: 28 - 7 = 21 dni (lub dni nauki stanowią 3/4: 28 ÷ 4 × 3 = 21 dni). | Schemat oceniania: Odpowiedź 7 dni (nieuważne przeczytanie pytania o „dni nauki szkolnej”) daje 0 punktów.","fill","Znajdowanie ułamka dopełniającego (dni nauki szkolnej, gdy wolne to 1/4)",null],[3,"Rysunek po prawej to kwadratowa siatka 3×3 (łącznie 9 jednakowych małych kwadratów), na której zacieniowano 3 pełne małe kwadraty oraz 2 połowy kwadratów podzielone wzdłuż przekątnej. Jaka część całej figury jest zacieniowana?","4/9",[],"2 połowy kwadratów łączą się w 1 pełny mały kwadrat; łączne pole zacieniowane = 3 + 1 = 4 kwadraty, co stanowi 4/9 całej figury. | Schemat oceniania: Policzenie połówek kwadratów jako pełnych kwadratów (odpowiedź 5/9) daje 0 punktów.","fill","Łączenie połówek kwadratów wzdłuż przekątnej na siatce, aby uzyskać najprostszy ułamek",{"kind":"fraction_grid_diagonal","size":3,"fullCells":3,"halfCells":2}],[1,"Jeśli 4/7 = 8/14 = y/21, to y = ______.","12",[],"Mianownik zwiększa się z 7 do 21 (× 3), więc pomnóż licznik 4 przez 3, aby otrzymać y = 12. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Wyznaczanie nieznanego licznika za pomocą ułamków równoważnych",null]],"MATH-P4-08-FRACMIX":[[1,"7/16 + 13/16 = ? (Zapisz odpowiedź w najprostszej postaci)","1 1/4",[],"7/16 + 13/16 = 20/16 = 1 4/16 = 1 1/4. | Schemat oceniania: Zapisanie 20/16 lub 1 4/16 (nie w najprostszej postaci) powoduje odjęcie punktów.","fill","Dodawanie ułamków o tym samym mianowniku, zamiana na liczbę mieszaną i skracanie",null],[1,"5 5/9 + 4 7/9 = ? (Zapisz odpowiedź w najprostszej postaci)","10 1/3",[],"Części całkowite: 5 + 4 = 9; ułamki: 5/9 + 7/9 = 12/9 = 1 3/9 = 1 1/3; razem = 9 + 1 1/3 = 10 1/3. | Schemat oceniania: Zapisanie 9 12/9 lub 10 3/9 (nieskrócone) powoduje odjęcie punktów.","fill","Dodawanie liczb mieszanych z przeniesieniem i skracaniem",null],[1,"8 - 2 3/10 = ?","5 7/10",[],"Zapisz 8 jako 7 10/10; 7 - 2 = 5 oraz 10/10 - 3/10 = 7/10, co daje 5 7/10. | Schemat oceniania: Częsty błąd: wykonanie 8 - 2 = 6 bez pożyczenia całości i zapisanie 6 3/10 (daje 0 punktów).","fill","Odejmowanie liczby mieszanej od liczby całkowitej z pożyczaniem całości",null],[1,"3 5/14 + 9/14 - 6/14 = ? (Zapisz odpowiedź w najprostszej postaci)","3 4/7",[],"Część ułamkowa: 5/14 + 9/14 - 6/14 = 8/14 = 4/7; dodanie części całkowitej 3 daje 3 4/7. | Schemat oceniania: Pozostawienie wyniku 3 8/14 bez skrócenia powoduje odjęcie punktów.","fill","Mieszane dodawanie i odejmowanie ułamków o jednakowych mianownikach ze skracaniem",null],[2,"6 1/12 - 2 7/12 = ? (Zapisz odpowiedź w najprostszej postaci)","3 1/2",[],"1/12 jest mniejsze niż 7/12, więc pożycz 1 z 6, zapisując 5 13/12; 5 - 2 = 3 oraz 13/12 - 7/12 = 6/12 = 1/2, co daje 3 1/2. | Schemat oceniania: Zapisanie 3 6/12 (nieskrócone) powoduje odjęcie punktów.","fill","Odejmowanie liczb mieszanych z pożyczaniem całości i skracaniem",null],[1,"Młodsza siostra waży 34 3/8 kg, a starsza siostra waży 41 3/8 kg. Ile wynosi ich łączna masa w kg? (Zapisz odpowiedź w najprostszej postaci)","75 3/4 kg",[],"Łączna masa: 34 3/8 + 41 3/8 = 75 6/8 = 75 3/4 (kg)\nOdpowiedź: Ich łączna masa wynosi 75 3/4 kg. | Schemat oceniania: Brak skrócenia (75 6/8) odejmuje punkt za odpowiedź.","word","Zadanie tekstowe na dodawanie liczb mieszanych o tym samym mianowniku",null],[2,"Zielona wstążka ma długość 5 3/10 m. Pomarańczowa wstążka jest o 3 7/10 m krótsza od zielonej wstążki. Jaka jest łączna długość obu wstążek w m? (Zapisz obliczenia; podaj odpowiedź w najprostszej postaci)","6 9/10 m",[],"Długość pomarańczowej wstążki: 5 3/10 - 3 7/10 = 1 6/10 (m)\nŁączna długość: 5 3/10 + 1 6/10 = 6 9/10 (m)\nOdpowiedź: Łączna długość obu wstążek wynosi 6 9/10 m. | Schemat oceniania: Częsty błąd: zatrzymanie się po obliczeniu długości pomarańczowej wstążki i zapomnienie o dodaniu zielonej!","word","Dwuetapowe zadanie tekstowe z liczbami mieszanymi (odejmowanie, potem dodawanie); najprostsza postać",null],[2,"Ekipa drogowa remontuje drogę o długości 40 m. Rano wyremontowano 18 5/8 m, a po południu 19 7/8 m. Ile metrów drogi pozostało jeszcze do wyremontowania? (Zapisz odpowiedź w najprostszej postaci)","1 1/2 m",[],"Długość niewyremontowanego odcinka: 40 - (18 5/8 + 19 7/8) = 40 - 38 4/8 = 1 4/8 = 1 1/2 (m)\nOdpowiedź: Do wyremontowania pozostało jeszcze 1 1/2 m drogi. | Schemat oceniania: Brak skrócenia (1 4/8) powoduje odjęcie punktów.","word","Liczba całkowita minus suma dwóch liczb mieszanych; wymagane skrócenie",null]],"MATH-P4-09-DEC1":[[1,"Każda duża kwadratowa siatka oznacza 1.\n(a) Zapisz zacieniowaną część jako ułamek dziesiętny: ______; (b) Zapisz ten ułamek dziesiętny słowami: ______.","(a) 2.06; (b) dwa przecinek zero sześć",[],"2 całe kwadraty oznaczają 2, a 6 ze 100 małych kwadratów oznacza 0.06, co daje 2.06, czytane jako „dwa przecinek zero sześć”. | Schemat oceniania: Zapisanie 2.6 daje 0 punktów; cyfry po znaku dziesiętnym należy czytać pojedynczo.","fill","Reprezentacja na siatce setkowej liczby o 2 miejscach po przecinku z zerem na pozycji dziesiątych",{"kind":"decimal_hundred_grid","wholeGrids":2,"shadedHundredths":6}],[1,"W liczbie „364.287”: (a) cyfra „8” stoi na miejscu ______; (b) cyfra „2” oznacza ______.","(a) części setnych; (b) 0.2 (lub 2/10)",[],"Miejsca po znaku dziesiętnym to części dziesiąte, części setne i części tysięczne. „8” stoi w rzędzie części setnych; „2” stoi w rzędzie części dziesiątych i oznacza 0.2. | Schemat oceniania: 1 punkt za każdą lukę; wpisanie „setek” w (a) daje 0 punktów.","fill","Wartość pozycyjna cyfr w ułamku dziesiętnym",null],[1,"Zapisz następujące ułamki zwykłe i liczby mieszane jako ułamki dziesiętne: (a) 9/10 = ______; (b) 7 5/100 = ______; (c) 3 24/1000 = ______.","(a) 0.9; (b) 7.05; (c) 3.024",[],"Mianownik 100 daje 2 miejsca po znaku dziesiętnym (5/100 = 0.05); mianownik 1000 daje 3 miejsca po znaku dziesiętnym (24/1000 = 0.024). | Schemat oceniania: 1 punkt za każdą lukę; wpisanie 7.5 w (b) lub 3.24 w (c) daje 0 punktów.","fill","Zamiana ułamków dziesiętnych zwykłych na zapis dziesiętny z zerami na pustych pozycjach",null],[2,"Przelicz jednostki, używając ułamków dziesiętnych lub liczb całkowitych: (a) 3 m 8 cm = ______ m; (b) 6.07 L = ______ mL; (c) 7 km 5 m = ______ km.","(a) 3.08; (b) 6070; (c) 7.005",[],"(a) 8 cm = 0.08 m, więc 3.08 m; (b) 6.07 × 1000 = 6070 mL; (c) 5 m = 0.005 km, więc 7.005 km. | Schemat oceniania: 1 punkt za każdą lukę; częste pułapki: wpisanie 6007 lub 670 w (b), albo 7.05 w (c).","fill","Zamiana jednostek złożonych na pojedyncze jednostki w postaci dziesiętnej z zerami",null],[1,"Użyj kartoników z cyframi „5, 0, 3” oraz kartonika ze znakiem dziesiętnym „.” po jednym razie każdego z nich, aby utworzyć najmniejszy możliwy ułamek dziesiętny o dwóch miejscach po przecinku: ______","0.35",[],"Umieść 0 w rzędzie jedności, aby zminimalizować część całkowitą, mniejszą cyfrę 3 w rzędzie części dziesiątych, a 5 w rzędzie części setnych, otrzymując 0.35. | Schemat oceniania: Zapisanie 3.05 daje 0 punktów (0 może stać w rzędzie jedności ułamka dziesiętnego!).","fill","Układanie najmniejszego ułamka dziesiętnego o 2 miejscach po przecinku z kartoników",null],[1,"Zaokrąglij podane liczby: (a) Zaokrąglij 96 do najbliższej dziesiątki: ______; (b) Zaokrąglij 581 do najbliższej setki: ______.","(a) 100; (b) 600",[],"(a) Cyfra jedności 6 ≥ 5 zaokrągla w górę, więc 90 + 10 = 100; (b) Cyfra dziesiątek 8 ≥ 5 zaokrągla w górę do 600. | Schemat oceniania: 1 punkt za każdą lukę.","fill","Zaokrąglanie do najbliższej dziesiątki i najbliższej setki",null],[2,"Która z poniższych liczb po zaokrągleniu do „najbliższej setki” daje 35000?","34991",["35711","34063","35528"],"Przy zaokrąglaniu do najbliższej setki spójrz na cyfrę dziesiątek: 35711 → 35700; 34063 → 34100; 35528 → 35500; w przypadku 34991 cyfra dziesiątek 9 zaokrągla w górę, przenosząc cyfrę setek (9 + 1 = 10) do rzędu tysięcy, co daje 35000! | Schemat oceniania: Przyznać punkt za wybranie 34991.","mc","Pułapka zaokrąglania z kolejnym przeniesieniem (34991 → 35000)",null],[3,"Rejestr sklepu wskazuje, że sprzedano około 60 sztuk towaru (w zaokrągleniu do najbliższej dziesiątki). Jaka jest różnica między „największą” a „najmniejszą” możliwą rzeczywistą sprzedażą?","9 sztuk",["5 sztuk","10 sztuk","11 sztuk"],"Liczby całkowite, które po zaokrągleniu do najbliższej dziesiątki dają 60, mieszczą się w przedziale od 55 do 64. Różnica między największą (64) a najmniejszą (55) wynosi 64 - 55 = 9 sztuk. | Schemat oceniania: Przyznać punkt za wybranie 9 sztuk; wielu uczniów błędnie włącza 65 i odpowiada 10 sztuk.","mc","Wyznaczanie dolnego i górnego ograniczenia liczby zaokrąglonej do najbliższej dziesiątki",null]],"MATH-P4-10-DEC2":[[1,"8 + 7.65 = ?","15.65",[],"Potraktuj 8 jako 8.00 i wyrównaj znaki dziesiętne: 8.00 + 7.65 = 15.65. | Schemat oceniania: Błędne wyrównanie 8 z rzędem części setnych (zapis 7.73) daje 0 punktów.","fill","Dodawanie liczby całkowitej i ułamka dziesiętnego (wyrównywanie pozycji dziesiętnych)",null],[1,"6.04 + 8.16 = ?","14.2",[],"6.04 + 8.16 = 14.20; usuń niepotrzebne końcowe 0 i zapisz 14.2. | Schemat oceniania: Zasady oceniania wymagają usunięcia zbędnych zer na końcu ułamka dziesiętnego (chyba że wskazano dokładną liczbę miejsc po przecinku).","fill","Dodawanie ułamków o 2 miejscach po przecinku i odrzucanie końcowego zera",null],[1,"12 - 4.78 = ?","7.22",[],"12.00 - 4.78 = 7.22. | Schemat oceniania: Częsty błąd: przepisanie .78 w dół i podanie odpowiedzi 8.78 (daje 0 punktów).","fill","Odejmowanie ułamka o 2 miejscach po przecinku od liczby całkowitej z pożyczaniem",null],[2,"W liczbie „15.56”, jaka jest różnica między wartościami reprezentowanymi przez dwie cyfry „5”? ______","4.5",[],"Cyfra „5” w rzędzie jedności oznacza 5, a cyfra „5” w rzędzie części dziesiątych oznacza 0.5; ich różnica wynosi 5 - 0.5 = 4.5. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Różnica między wartościami tej samej cyfry na różnych pozycjach dziesiętnych",null],[2,"18.45 - 21.6 + 3.21 = ?","0.06",[],"Najpierw dodaj przed odjęciem, aby uniknąć liczb ujemnych: (18.45 + 3.21) - 21.6 = 21.66 - 21.6 = 0.06. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Zmiana kolejności wyrazów w dodawaniu i odejmowaniu ułamków dziesiętnych w celu uniknięcia liczb ujemnych",null],[3,"Jeśli 20.54 - 15.7 + ▲ = 24.1, to ▲ = ______.","19.26",[],"Najpierw oblicz znaną część po lewej stronie: 20.54 - 15.7 = 4.84; zatem 4.84 + ▲ = 24.1, więc ▲ = 24.1 - 4.84 = 19.26. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Obliczenie odwrotne w celu znalezienia niewiadomej w działaniach mieszanych na ułamkach dziesiętnych",null],[2,"Pan Chan przejechał rowerem 2400 m z Miasta A do Miasta B, a następnie przejechał 2 km 850 m do Miasta C. Przejechał łącznie ______ km (podaj odpowiedź jako ułamek dziesiętny).","5.25",[],"2400 m = 2.4 km; 2 km 850 m = 2.85 km; 2.4 + 2.85 = 5.25 km. | Schemat oceniania: Podaj odpowiedź jako ułamek dziesiętny w km (pomiń ewentualne końcowe zero).","fill","Zamiana jednostek dziesiętnych i dodawanie (m i km)",null]],"MATH-P4-12-AREA1":[[1,"Pole banknotu o nominale $20 z Hongkongu wynosi około 98 ______.","centymetrów kwadratowych",["centymetrów","metrów","metrów kwadratowych"],"Pole powierzchni musi być mierzone w jednostkach „kwadratowych”; banknot ma wymiary około 14 cm × 7 cm ≈ 98 centymetrów kwadratowych. | Schemat oceniania: Przyznać punkt za wybranie centymetrów kwadratowych.","mc","Rozróżnianie jednostek długości od jednostek pola",null],[1,"Kwadratowa deska drewniana ma bok o długości 8 m. Jakie jest jej pole w m²?","64 m²",["16 m²","32 m²","80 m²"],"Pole kwadratu = bok × bok = 8 × 8 = 64 m² (32 m to obwód, a nie pole). | Schemat oceniania: Przyznać punkt za wybranie 64 m².","mc","Mylenie pola z obwodem kwadratu (8×8 kontra 8×4)",null],[1,"Prostokątny karton ma pole 96 cm² i szerokość 8 cm. Jego długość wynosi ______ cm.","12",[],"Długość = Pole ÷ Szerokość = 96 ÷ 8 = 12 cm. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Wyznaczanie długości prostokąta na podstawie pola i szerokości",null],[1,"Prostokątny trawnik ma 36 m długości, a jego szerokość stanowi połowę jego długości. Jakie jest pole tego trawnika w m²?","648 m²",[],"Szerokość = 36 ÷ 2 = 18 (m)\nPole trawnika: 36 × (36 ÷ 2) = 36 × 18 = 648 (m²)\nOdpowiedź: Pole tego trawnika wynosi 648 m². | Schemat oceniania: Wymagane jest działanie w poziomie, jednostki i zdanie podsumowujące.","word","Szerokość jest połową długości, następnie obliczenie pola",null],[1,"Spójrz na zacieniowaną figurę na papierze w kratkę (każdy mały kwadrat ma bok 1 cm i pole 1 cm²): jest tam 11 pełnych kwadratów i 4 trójkąty będące połowami kwadratów. Pole zacieniowanej części wynosi ______ cm².","13",[],"4 połowy kwadratów tworzą 2 pełne kwadraty; łączne pole = 11 + 2 = 13 cm². | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Liczenie kratek na papierze milimetrowym (2 połowy kwadratu = 1 pełny kwadrat)",{"kind":"grid_count_area","cellCm":1,"fullCells":11,"halfCells":4}],[1,"Nauczycielka przecięła duży arkusz papieru rysunkowego na 4 równe części, a każda część jest kwadratem o boku 9 cm. Jakie było pierwotne pole dużego arkusza papieru rysunkowego w cm²?","324 cm²",[],"Pierwotne pole arkusza: 9 × 9 × 4 = 81 × 4 = 324 (cm²)\nOdpowiedź: Pierwotne pole dużego arkusza papieru rysunkowego wynosiło 324 cm². | Schemat oceniania: Częsty błąd: obliczenie 9 × 4 = 36 (błędne obliczenie obwodu).","word","Obliczanie pierwotnego pola arkusza pociętego na 4 równe kwadraty",null],[2,"Prostokątna mata podłogowa ma długość 4 m i szerokość 200 cm. Pole tej maty wynosi ______ m².","8",[],"Najpierw ujednolić jednostki do metrów: 200 cm = 2 m; Pole = 4 × 2 = 8 m². | Schemat oceniania: Bezpośrednie pomnożenie 4 × 200 = 800 daje 0 punktów!","fill","Różne jednostki długości przy obliczaniu pola (najpierw zamień cm na m)",null],[2,"Drut o długości 1 m został wygięty tak, aby utworzył dokładnie kwadrat. Pole tego kwadratu wynosi ______ cm².","625",[],"1 m = 100 cm; długość boku kwadratu = 100 ÷ 4 = 25 cm; Pole = 25 × 25 = 625 cm². | Schemat oceniania: Przyznać punkt za poprawną odpowiedź; podwójna pułapka (zamiana na 100 cm, podział przez 4 w celu znalezienia boku, a potem podniesienie do kwadratu).","fill","Drut o długości 1 m wygięty w kwadrat: zamiana jednostek + przejście z obwodu na pole",null],[2,"Prostokątny trawnik ma obwód 256 m i szerokość 58 m. Jakie jest pole tego trawnika w m²? (Zapisz działanie w poziomie, obliczenia, odpowiedź i zdanie podsumowujące)","4060 m²",[],"Długość prostokąta = 256 ÷ 2 - 58 = 128 - 58 = 70 (m)\nPole trawnika: 70 × 58 = 4060 (m²)\nOdpowiedź: Pole tego trawnika wynosi 4060 m². | Schemat oceniania: Wyznaczenie długości (2 punkty), obliczenie pola (2 punkty), jednostki i zdanie podsumowujące (2 punkty).","word","Obliczanie pola na podstawie obwodu (klasyczny pewniak egzaminacyjny)",null],[2,"Z prostokątnego arkusza papieru kolorowego o długości 18 cm i szerokości 11 cm wycięto „największy” możliwy kwadrat. Pole pozostałej części wynosi ______ cm².","77",[],"Długość boku największego kwadratu jest równa szerokości prostokąta (11 cm). Pozostała część ma 11 cm długości i 18 - 11 = 7 cm szerokości, więc jej pole = 11 × 7 = 77 cm² (lub 18×11 - 11×11 = 77). | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Wycinanie największego kwadratu z prostokąta i obliczanie pola pozostałej części",null],[1,"(a) 9 L 34 mL = ______ mL; (b) 50 cm 1 mm = ______ mm.","(a) 9034; (b) 501",[],"(a) 9000 + 34 = 9034 mL; (b) 50 × 10 + 1 = 501 mm. | Schemat oceniania: 1 punkt za każdą lukę.","fill","Powtórzenie zamiany jednostek objętości i długości",null],[1,"Lot HX101 wylatuje z Hongkongu o godzinie `10:20`, a lot HX102 o godzinie `16:55`. Różnica między godzinami odlotu tych dwóch samolotów wynosi ______ godzin ______ minut.","6, 35",[],"16:55 minus 10:20 = 6 godzin 35 minut. | Schemat oceniania: Obie luki muszą być poprawne, aby otrzymać punkty.","fill","Obliczanie różnicy czasu między odlotami samolotów",null],[2,"Szkolna przerwa świąteczno-noworoczna trwa od 23 grudnia do 3 stycznia następnego roku (włącznie z obydwoma dniami). Ile dni trwa cała przerwa? ______","12",[],"Grudzień ma 31 dni: liczba dni w grudniu = 31 - 23 + 1 = 9 dni; liczba dni w styczniu = 3 dni; razem = 9 + 3 = 12 dni. | Schemat oceniania: Zapomnienie o dodaniu 1 (obliczenie 31 - 23 = 8) lub zapomnienie, że grudzień ma 31 dni, daje 0 punktów.","fill","Liczenie dni włącznie na przełomie roku (grudzień ma 31 dni)",null]],"MATH-P4-11-PERIM":[[1,"Oblicz obwód podanych figur:\n(a) Kwadrat o boku 7 cm ma obwód ______ cm;\n(b) Prostokąt o długości 23 m i szerokości 11 m ma obwód ______ m.","(a) 28; (b) 68",[],"(a) 7 × 4 = 28 cm; (b) (23 + 11) × 2 = 34 × 2 = 68 m. | Schemat oceniania: 1 punkt za każdą lukę; częstym błędem w (b) jest zapomnienie o pomnożeniu przez 2 i wpisanie 34 m.","fill","Obwód kwadratu i prostokąta",{"kind":"rect_square_perim","squareSideCm":7,"rectLenM":23,"rectWidM":11}],[1,"Prostokątna rabata kwiatowa ma obwód 72 m i długość 22 m. Ile wynosi jej szerokość w m?","14 m",["28 m","36 m","50 m"],"Długość + Szerokość = 72 ÷ 2 = 36 m; Szerokość = 36 - 22 = 14 m. | Schemat oceniania: Przyznać punkt za wybranie 14 m; zmyłka 50 m = 72 - 22 (zapomnienie o podzieleniu przez 2).","mc","Wyznaczanie szerokości prostokąta z obwodu i długości",null],[2,"Oblicz obwód figury schodkowej po prawej stronie (wszystkie kąty są proste). Obwód tej figury wynosi ______ cm.","84",[],"Stosując metodę przesunięcia, przesuń poziome krawędzie schodków w górę, a pionowe w prawo, aby utworzyć pełny prostokąt o wymiarach 24 cm na 18 cm! Obwód = (24 + 18) × 2 = 84 cm. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź; uczniowie często rezygnują, ponieważ nie podano długości każdego pojedynczego stopnia.","fill","Metoda przesunięcia dla obwodu figury schodkowej",{"kind":"staircase_perimeter","totalH":24,"totalW":18,"stepTopW":6,"stepRightH":8}],[3,"Ze środka górnej krawędzi prostokątnej kartki o długości 20 cm i szerokości 14 cm wycięto prostokątne wcięcie o szerokości 6 cm i głębokości 5 cm (tworząc kształt litery U). Obwód pozostałej figury wynosi ______ cm.","78",[],"Przesunięcie dolnej krawędzi wcięcia (6 cm) w górę odtwarza pierwotną górną krawędź, ale dwie wewnętrzne pionowe krawędzie po 5 cm nie znoszą się i trzeba je dodać! Obwód = (20 + 14) × 2 + 5 × 2 = 68 + 10 = 78 cm. | Schemat oceniania: Ślepe zastosowanie skrótu schodkowego i odpowiedź 68 cm (pominięcie dwóch wewnętrznych krawędzi po 5 cm) daje 0 punktów!","fill","Obwód wklęsłego kształtu U (należy doliczyć dwie wewnętrzne krawędzie pionowe)",{"kind":"concaved_u_perimeter","outerL":20,"outerW":14,"cutW":6,"cutDepth":5}],[3,"3 jednakowe kwadraty, każdy o boku 6 cm, ułożono obok siebie w jednym rzędzie, tworząc duży prostokąt. Obwód tego dużego prostokąta wynosi ______ cm.","48",[],"Długość dużego prostokąta = 6 × 3 = 18 cm, szerokość = 6 cm; Obwód = (18 + 6) × 2 = 48 cm (nie można liczyć 24 × 3 = 72 cm, ponieważ 4 stykające się boki są schowane w środku). | Schemat oceniania: Zsumowanie obwodów 3 kwadratów (72 cm) daje 0 punktów.","fill","Zmiana obwodu przy układaniu kwadratów obok siebie (ukryte wewnętrzne boki)",null]],"MATH-P4-13-AREA2":[[1,"Figura po prawej stronie powstała przez ułożenie obok siebie (bez nakładania) prostokąta o wymiarach 7 cm na 5 cm oraz kwadratu o boku 4 cm. Całkowite pole tej figury wynosi ______ cm².","51",[],"Pole prostokąta = 7 × 5 = 35 cm²; Pole kwadratu = 4 × 4 = 16 cm²; Całkowite pole = 35 + 16 = 51 cm². | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Metoda podziału dla złożonego pola w kształcie litery L",{"kind":"composite_l_area","rectA":[7,5],"rectB":[4,4]}],[2,"Dwie jednakowe prostokątne karty (każda o długości 8 cm i szerokości 2 cm) częściowo na siebie zachodzą pod kątem prostym, tworząc kształt krzyża. Jakie jest całkowite pole powierzchni zakrytej przez całą figurę w cm²?","28 cm²",["16 cm²","24 cm²","32 cm²"],"Suma pól obu kart = 8 × 2 × 2 = 32 cm²; część wspólna pośrodku jest kwadratem o boku 2 cm (pole = 2 × 2 = 4 cm²); pole netto = 32 - 4 = 28 cm². | Schemat oceniania: Przyznać punkt za wybranie 28 cm²; zmyłka 32 cm² sprawdza, czy uczeń pamięta o odjęciu części wspólnej!","mc","Pole nakładających się figur (należy odjąć wspólny kwadrat)",{"kind":"overlapping_rects_cross","rectLen":8,"rectWid":2}],[1,"Prostokątna ramka na zdjęcie ma wymiary zewnętrzne 14 cm długości i 10 cm szerokości oraz wewnętrzny prostokątny otwór na zdjęcie o długości 8 cm i szerokości 6 cm. Pole drewnianego obramowania (zacieniowana część) wynosi ______ cm².","92",[],"Pole dużego prostokąta = 14 × 10 = 140 cm²; Pole wewnętrznego pustego otworu = 8 × 6 = 48 cm²; Pole zacieniowane = 140 - 48 = 92 cm². | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Metoda odejmowania (zewnętrzny minus wewnętrzny) dla pola pustej ramki",{"kind":"hollow_frame_area","outerL":14,"outerW":10,"innerL":8,"innerW":6}]],"MATH-P4-15-RHOMBUS":[[1,"Zgodnie z inkluzywną klasyfikacją czworokątów, który z poniższych czworokątów jest „rodzajem prostokąta”?","Kwadrat",["Romb","Trapez","Ogólny równoległobok"],"Kwadrat ma cztery kąty proste oraz przeciwległe boki równe i równoległe, więc w pełni spełnia definicję prostokąta. Dlatego kwadrat jest rodzajem prostokąta (jak również rombu i równoległoboku). | Schemat oceniania: Przyznać punkt za wybranie Kwadratu.","mc","Inkluzywna hierarchia czworokątów: kwadrat jest rodzajem prostokąta",null],[1,"Które z poniższych własności są „wspólne” dla ogólnego równoległoboku i rombu?\nI. Dwie pary przeciwległych boków są równej długości  II. Dwie pary przeciwległych boków są równoległe  III. Wszystkie cztery boki są równej długości","Tylko I i II",["Tylko I i III","Tylko II i III","I, II i III"],"Oba czworokąty mają dwie pary przeciwległych boków równoległych i równej długości (I i II); jednak tylko romb ma z definicji wszystkie cztery boki równe (III nie dotyczy ogólnego równoległoboku). | Schemat oceniania: Przyznać punkt za wybranie „Tylko I i II”.","mc","Wspólne własności równoległoboku i rombu (test wielokrotnego wyboru I/II/III)",null],[1,"Tsz Lok ma 3 bambusowe patyczki o długościach 5 cm, 5 cm i 8 cm. Aby zbudować równoległobok, potrzebuje jeszcze jednego bambusowego patyczka o długości ______ cm.","8",[],"Przeciwległe boki równoległoboku mają równą długość. Ma już dwa patyczki po 5 cm i jeden po 8 cm, więc potrzebuje jeszcze jednego patyczka o długości 8 cm. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Dobieranie brakującego patyczka do zbudowania równoległoboku",null],[1,"Na siatce 5×5 połączenie kolejnych czterech wierzchołków (2, 4), (4, 2), (2, 0) i (0, 2) tworzy kwadrat. Jeśli lewy i prawy wierzchołek przesuniemy do wewnątrz odpowiednio na (3, 2) i (1, 2), powstała figura ma cztery równe boki i nie ma kątów prostych. Jest to ______.","romb",[],"Przekątne dzielą się na połowy pod kątem prostym, ale mają różną długość (4 jednostki pionowo, 2 jednostki poziomo). Wszystkie cztery skośne boki są równe i nie ma kątów prostych, więc musi to być romb. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Rysowanie rombu na geoplanie/siatce (4 równe boki, brak kątów prostych)",{"kind":"pinboard_rhombus","grid":5,"points":[[2,4],[4,2],[2,0],[0,2]]}],[1,"Ho Hin ma dwa drewniane patyczki o długościach 5 cm i 8 cm. Który z poniższych patyczków musi dobrać, aby móc zbudować trójkąt?","8 cm",["3 cm","13 cm","15 cm"],"Trzeci bok musi być większy od różnicy dwóch boków (8 - 5 = 3 cm) i mniejszy od ich sumy (8 + 5 = 13 cm), czyli między 4 cm a 12 cm, więc poprawna odpowiedź to 8 cm. | Schemat oceniania: Przyznać punkt za wybranie 8 cm; 3 cm (3+5=8) i 13 cm (5+8=13) leżą na granicy i nie mogą utworzyć trójkąta.","mc","Nierówność trójkąta: dopuszczalny zakres długości trzeciego boku",null]],"MATH-P4-16-DISSECT":[[2,"Łącząc dwa jednakowe „trójkąty prostokątne równoramienne” wzdłuż równych krawędzi, której z poniższych figur „NIE MOŻNA” utworzyć?","Trapezu",["Kwadratu","Równoległoboku","Większego trójkąta prostokątnego równoramiennego"],"Połączenie wzdłuż przeciwprostokątnych daje kwadrat; połączenie wzdłuż przyprostokątnych daje większy trójkąt prostokątny równoramienny lub równoległobok; żadne ułożenie nie utworzy trapezu o tylko jednej parze boków równoległych. | Schemat oceniania: Przyznać punkt za wybranie Trapezu.","mc","Łączenie dwóch jednakowych trójkątów prostokątnych równoramiennych (nie da się utworzyć trapezu)",null],[1,"Gdy połączymy dwa jednakowe romby (niebędące kwadratami) wzdłuż jednego boku, na pewno utworzą one ______.","Równoległobok",["Kwadrat","Prostokąt","Trapez"],"Romb ma równoległe przeciwległe boki i cztery równe boki; ułożenie dwóch jednakowych rombów obok siebie zachowuje równoległość krawędzi górnej/dolnej oraz lewej/prawej, tworząc równoległobok. | Schemat oceniania: Przyznać punkt za wybranie Równoległoboku.","mc","Łączenie dwóch jednakowych rombów",null],[1,"(a) Z 4 jednakowych trójkątów równobocznych można złożyć ______; (b) Z 2 trójkątów i 3 prostokątów można złożyć ______.","(a) ostrosłup trójkątny; (b) graniastosłup trójkątny",[],"(a) 1 trójkątna podstawa + 3 trójkątne ściany boczne = ostrosłup trójkątny; (b) 2 trójkątne podstawy + 3 prostokątne ściany boczne = graniastosłup trójkątny. | Schemat oceniania: 1 punkt za każdą lukę.","fill","Rozpoznawanie brył (figur 3D) na podstawie ich ścian (figur 2D)",null],[3,"Figura po prawej składa się z 4 jednakowych małych trójkątów równobocznych tworzących jeden duży trójkąt równoboczny (1 na górze, 3 w dolnym rzędzie: prosty po lewej, odwrócony pośrodku, prosty po prawej). Ile łącznie „rombów” można policzyć na tym rysunku?","3",[],"Odwrócony trójkąt równoboczny pośrodku może połączyć się osobno z „górnym trójkątem”, „dolnym lewym trójkątem” i „dolnym prawym trójkątem”, tworząc 3 romby o różnych orientacjach! | Schemat oceniania: Pominięcie ukośnych rombów i podanie odpowiedzi 1 lub 2 daje 0 punktów.","fill","Liczenie wszystkich rombów w złożonej figurze trójkątnej bez pominięć",{"kind":"equilateral_4_count_rhombus","totalSmallTriangles":4}]],"MATH-P4-17-SYMMETRY":[[2,"Która z poniższych figur płaskich „NIE” jest figurą osiowosymetryczną (tzn. ma 0 osi symetrii)?","Ogólny równoległobok (ani prostokąt, ani romb)",["Prostokąt","Romb","Trapez równoramienny"],"Prostokąt ma 2 osie symetrii, romb ma 2, a trapez równoramienny ma 1. Ogólnego równoległoboku nie da się złożyć wzdłuż żadnej prostej tak, aby obie połówki dokładnie się nałożyły, więc ma 0 osi symetrii! | Schemat oceniania: Przyznać punkt za wybranie Ogólnego równoległoboku; absolutny klasyk-pułapka na egzaminach!","mc","Ogólny równoległobok ma 0 osi symetrii",null],[1,"Podaj liczbę osi symetrii dla każdej z figur płaskich: (a) Kwadrat ma ______; (b) Trójkąt równoboczny ma ______; (c) Prostokąt (niebędący kwadratem) ma ______.","(a) 4; (b) 3; (c) 2",[],"Kwadrat ma 4 (2 symetralne boków i 2 przekątne); trójkąt równoboczny ma 3; prostokąt ma tylko 2 (złożenie wzdłuż przekątnej nie pokrywa się!). | Schemat oceniania: 1 punkt za każdą lukę; w (c) uczniowie często błędnie odpowiadają 4.","fill","Liczba osi symetrii popularnych wielokątów",null],[1,"Które z poniższych liter alfabetu angielskiego są figurami osiowosymetrycznymi? (Wszystkie muszą być poprawne, aby uzyskać punkty) `A  F  H  M  N  S  T`","A, H, M, T",[],"Litery A, M i T mają po 1 pionowej osi symetrii; H ma 2 osie symetrii; F, N i S nie mają osi symetrii (uwaga: N i S mają jedynie symetrię środkową/obrotową, a nie osiową). | Schemat oceniania: Wszystkie muszą być poprawne, aby uzyskać punkty; uczniowie często mylą symetrię obrotową (N, S) z symetrią osiową.","fill","Rozpoznawanie osiowosymetrycznych liter; wszystko albo nic",null]],"MATH-P4-14-COMPASS8":[[1,"Jeśli Sze Ki patrzy obecnie na „południowy wschód (SE)”, jaki kierunek znajduje się za nią?","Północny zachód (NW)",["Południowy zachód (SW)","Północny wschód (NE)","Zachód (W)"],"Wschód jest przeciwny do zachodu, a południe jest przeciwne do północy, więc kierunkiem przeciwnym do południowego wschodu (SE) jest północny zachód (NW). | Schemat oceniania: Przyznać punkt za wybranie Północnego zachodu (NW).","mc","Kierunki przeciwne wśród 8 kierunków róży wiatrów",null],[1,"Tsz Lok patrzy na północny wschód (NE). (a) Po obrocie w prawo o jeden kąt prosty będzie patrzył na ______; (b) Jeśli zamiast tego obróci się w lewo o dwa kąty proste, będzie patrzył na ______.","(a) Południowy wschód (SE); (b) Południowy zachód (SW)",[],"8 kierunków zgodnie z ruchem wskazówek zegara: N → NE → E → SE → S → SW → W → NW. Każdy kąt prosty (90°) przesuwa o 2 kroki: obrót w prawo o 90° z NE daje SE; obrót o 180° daje kierunek przeciwny SW. | Schemat oceniania: 1 punkt za każdą lukę.","fill","Obrót o kąty proste (90°/180° zgodnie/przeciwnie do ruchu wskazówek zegara) na 8-kierunkowym kompasie",null],[1,"Spójrz na mapę Parku Zwierząt (Północ N jest u góry; siatka 3×3: górny rząd „Szkoła, Pawilon Rekinów, Teatr” | środkowy rząd „Pawilon Pand, Pętla autobusowa, Toaleta” | dolny rząd „Sklepik, Pawilon Pingwinów, Poczta”):\n(a) Poczta znajduje się na ______ od Pętli autobusowej;\n(b) Szkoła znajduje się na ______ od Pętli autobusowej;\n(c) ______ znajduje się na południowy zachód (SW) od Pętli autobusowej.","(a) Południowy wschód (SE); (b) Północny zachód (NW); (c) Sklepik",[],"Przyjmując Pętlę autobusową za punkt odniesienia: Poczta (prawy dolny róg) jest na SE; Szkoła (lewy górny róg) jest na NW; Sklepik (lewy dolny róg) jest na SW. | Schemat oceniania: 1 punkt za każdą lukę.","fill","Względne położenie na mapie siatkowej z 8 kierunkami świata",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Szkoła","Pawilon Rekinów","Teatr"],["Pawilon Pand","Pętla autobusowa","Toaleta"],["Sklepik","Pawilon Pingwinów","Poczta"]]}],[2,"Na mapie placu zabaw o wymiarach 3×3 (Północ N jest u góry: górny rząd „Sklepik, Klomb, Szklarnia” | środkowy rząd „Punkt A, Punkt B, Punkt C” | dolny rząd „Wejście, Punkt D, Sala”), Summer stoi „na południowy wschód (SE) od Sklepiku” oraz „na południowy zachód (SW) od Szklarni”. W którym punkcie stoi Summer? ______","Punkt B",[],"Przekątna SE ze Sklepiku (lewy górny róg) przechodzi przez „Punkt B, Salę”; przekątna SW ze Szklarni (prawy górny róg) przechodzi przez „Punkt B, Wejście”; ich punktem przecięcia jest „Punkt B”. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź.","fill","Wyznaczanie punktu przecięcia na podstawie dwóch wskazówek kierunków kompasu",{"kind":"grid_map_8dir","northArrow":"up","grid":[["Sklepik","Klomb","Szklarnia"],["Punkt A","Punkt B","Punkt C"],["Wejście","Punkt D","Sala"]]}],[2,"Spójrz na plan centrum handlowego (Uwaga: strzałka północy N wskazuje „45° w lewy górny róg”! Siatka 3×3: górny rząd „Jubiler, Restauracja, Butik” | środkowy rząd „Informacja, Atrium, Odzież” | dolny rząd „Księgarnia, Toaleta, Kawiarnia”):\n(a) Jubiler znajduje się na ______ od Atrium;\n(b) Restauracja znajduje się na ______ od Atrium;\n(c) Odzież znajduje się na ______ od Atrium.","(a) Północ (N); (b) Północny wschód (NE); (c) Południowy wschód (SE)",[],"Ponieważ N wskazuje lewy górny róg: lewy górny = N, góra = NE, prawy górny = E, prawo = SE, prawy dolny = S, dół = SW, lewy dolny = W, lewo = NW. Dlatego Jubiler (lewy górny) jest na N, Restauracja (góra) jest na NE, a Odzież (prawo) jest na SE. | Schemat oceniania: 1 punkt za każdą lukę; klasyczna pułapka z ukośną strzałką północy!","fill","Zmiana orientacji 8 kierunków świata przy ukośnej strzałce północy (45° w lewy górny róg)",{"kind":"grid_map_8dir","northArrow":"up_left","grid":[["Jubiler","Restauracja","Butik"],["Informacja","Atrium","Odzież"],["Księgarnia","Toaleta","Kawiarnia"]]}],[2,"Na mapie dzielnicy 3×3 (Północ N jest u góry: górny rząd „Poczta, Park, Szkoła” | środkowy rząd „Księgarnia, Plac, Targ” | dolny rząd „Przychodnia, Stacja, Bank”):\n(a) Księgarnia znajduje się na południowy zachód (SW) od ______;\n(b) Przychodnia znajduje się na południe (S) od ______.","(a) Parku; (b) Księgarni (lub Poczty)",[],"(a) „Księgarnia jest na SW od X” oznacza, że X jest na NE od Księgarni — na NE od Księgarni (środkowy lewy) jest Park (górny środkowy)!\n(b) Przychodnia (dolny lewy) jest na południe od Księgarni (środkowy lewy) oraz Poczty (górny lewy). | Schemat oceniania: 1 punkt za każdą lukę; częstym błędem w (a) jest patrzenie na SW od Księgarni (odwrócony kierunek)!","fill","Odwrócone sformułowanie kierunku: „A jest na SW od ___”",null],[1,"Autobus 45A odjeżdża z Pętli autobusowej (0, 2), najpierw jedzie na północny wschód (NE) do Parku (1, 1), potem na wschód (E) do Galerii (2, 1), a na koniec na północ (N) do Basenu (2, 0). W drodze „powrotnej” tą samą trasą z Basenu z powrotem na Pętlę autobusową jedzie najpierw na ______, potem na ______, a na koniec na ______.","Południe (S), Zachód (W), Południowy zachód (SW)",[],"Każdy odcinek drogi powrotnej ma dokładnie przeciwny kierunek: N → S, E → W, NE → SW. | Schemat oceniania: Wszystkie trzy kierunki muszą być poprawne, aby uzyskać punkty.","fill","Kierunki powrotne na wieloetapowej trasie autobusowej",{"kind":"bus_route_8dir","northArrow":"up","stops":[{"name":"Pętla autobusowa","pos":[0,2]},{"name":"Park","pos":[1,1]},{"name":"Galeria","pos":[2,1]},{"name":"Basen","pos":[2,0]}]}],[3,"Na mapie nie ma strzałki północy, ale Punkt A znajduje się bezpośrednio nad Punktem B i wiadomo, że „Punkt A jest na południowy wschód (SE) od Punktu B”. Jeśli Punkt C znajduje się bezpośrednio po prawej stronie Punktu B, to Punkt C znajduje się na ______ od Punktu B.","Południowy zachód (SW)",[],"Jeśli bezpośrednio w górę jest SE, to obrót o 90° zgodnie z ruchem wskazówek zegara (bezpośrednio w prawo) odpowiada obrotowi o 90° z SE: SE → S → SW! Zatem Punkt C znajduje się na południowy zachód (SW) od Punktu B. | Schemat oceniania: Przyznać punkt za poprawną odpowiedź; zadanie wysokiego rzędu na rozumowanie przestrzenne z obrotem.","fill","Wyznaczanie kierunku trzeciego punktu bez strzałki północy",null]],"MATH-P4-18-BAR2":[[1,"Spójrz na poziomy wykres słupkowy „Przekąski sprzedane dziś w sklepiku” (każda podziałka oznacza 10 porcji): Kanapka 30, Kiełbaska 20, Skrzydełka 60, Siu Mai 70, Kulki rybne 100.\n(a) Liczba sprzedanych porcji Skrzydełek jest ______ razy większa niż liczba Kanapek;\n(b) Siu Mai stanowi ______ wszystkich sprzedanych przekąsek (zapisz w najprostszej postaci).","(a) 2; (b) 1/4",[],"(a) 60 ÷ 30 = 2 razy; (b) Suma = 30 + 20 + 60 + 70 + 100 = 280 porcji; Siu Mai = 70/280 = 1/4. | Schemat oceniania: Brak skrócenia w (b) (zapis 70/280) powoduje odjęcie punktów.","fill","Odczytywanie poziomego wykresu słupkowego + skracanie ułamka",{"kind":"bar_chart","orientation":"horizontal","title":"Przekąski sprzedane dziś w sklepiku","unitPerGrid":10,"items":[{"label":"Kanapka","value":30},{"label":"Kiełbaska","value":20},{"label":"Skrzydełka","value":60},{"label":"Siu Mai","value":70},{"label":"Kulki rybne","value":100}]}],[1,"Spójrz na wykres słupkowy „Ulubione przedmioty uczniów” (1 podziałka oznacza 50 uczniów): J. chiński 100, J. angielski 50, Matematyka 150, Wiedza ogólna 150, Informatyka 250.\n(a) Ilu uczniów głosowało łącznie? ______;\n(b) Liczba uczniów lubiących Informatykę jest ______ razy większa niż liczba uczniów lubiących J. angielski.","(a) 700; (b) 5",[],"(a) 100 + 50 + 150 + 150 + 250 = 700 uczniów; (b) 250 ÷ 50 = 5 razy. | Schemat oceniania: 1 punkt za każdą lukę.","fill","Wykres słupkowy o dużej skali (1 podziałka = 50)",{"kind":"bar_chart","orientation":"vertical","title":"Ulubione przedmioty uczniów","unitPerGrid":50,"items":[{"label":"J. chiński","value":100},{"label":"J. angielski","value":50},{"label":"Matematyka","value":150},{"label":"Wiedza ogólna","value":150},{"label":"Informatyka","value":250}]}],[2,"Szkoła notuje liczbę uczniów zapisanych na zajęcia pozalekcyjne: Taniec towarzyski 118, Orkiestra symfoniczna 104, Tenis stołowy 135, Piłka nożna 109. Jeśli wszystkie liczby zostaną „zaokrąglone do najbliższej dziesiątki” przed narysowaniem wykresu słupkowego, na którym 1 podziałka oznacza 10 uczniów:\n(a) Tenis stołowy należy narysować na wysokość ______ podziałek; (b) Orkiestrę symfoniczną należy narysować na wysokość ______ podziałek.","(a) 14; (b) 10",[],"135 zaokrągla się do 140 (140 ÷ 10 = 14 podziałek); 104 zaokrągla się do 100 (100 ÷ 10 = 10 podziałek). | Schemat oceniania: 1 punkt za każdą lukę; 135 ma cyfrę jedności 5 i musi zostać zaokrąglone w górę do 140!","fill","Zaokrąglanie danych do najbliższej dziesiątki przed sporządzeniem wykresu słupkowego",null],[2,"Sklep odzieżowy zaokrągla sprzedaż różnych bluzek „do najbliższej dziesiątki”, aby sporządzić wykres słupkowy, który pokazuje około 60 sprzedanych bluzek damskich. Która z poniższych liczb mogła być „rzeczywistą” sprzedażą bluzek damskich?","64 sztuki",["54 sztuki","65 sztuk","49 sztuk"],"Liczby, które zaokrąglają się do 60 przy zaokrąglaniu do najbliższej dziesiątki, leżą w przedziale od 55 do 64: 54 → 50, 65 → 70, 49 → 50; tylko 64 sztuki zaokrągla się do 60. | Schemat oceniania: Przyznać punkt za wybranie 64 sztuk.","mc","Wyznaczanie możliwych wartości rzeczywistych z zaokrąglonego odczytu na wykresie słupkowym (60)",null],[1,"Napoje sprzedane w automacie w ciągu ostatniej godziny: Sok jabłkowy 5 kartonów, Sok pomarańczowy 6 kartonów, Herbata chryzantemowa (Herbata chryz.) 3 kartony, Sok winogronowy 4 kartony, Zielona herbata 2 kartony.\n(a) Ile kartonów „soku” sprzedano w ciągu ostatniej godziny? ______;\n(b) Soki stanowiły ______ wszystkich sprzedanych napojów (zapisz w najprostszej postaci).","(a) 15; (b) 3/4",[],"(a) Do soków zaliczają się Sok jabłkowy, Sok pomarańczowy i Sok winogronowy: 5 + 6 + 4 = 15 kartonów (wyklucz herbaty); (b) Wszystkie napoje = 20 kartonów, więc 15/20 = 3/4. | Schemat oceniania: Wliczenie Herbaty chryzantemowej lub Zielonej herbaty jako soku jest błędne; brak skrócenia w (b) odejmuje punkty.","fill","Filtrowanie kategorii przed sumowaniem (licz tylko soki, wyklucz herbaty)",{"kind":"bar_chart","orientation":"vertical","title":"Napoje sprzedane w automacie (ostatnia godzina)","unitPerGrid":1,"items":[{"label":"Sok jabłkowy","value":5},{"label":"Sok pomarańczowy","value":6},{"label":"Herbata chryz.","value":3},{"label":"Sok winogronowy","value":4},{"label":"Zielona herbata","value":2}]}],[1,"Spójrz na wykres słupkowy „Miesięczne oszczędności czworga uczniów” (1 podziałka oznacza $20): Alex $120, Chloe $160, Ryan $90 (4.5 podziałki), Sonia $140.\n(a) Alex i Chloe zaoszczędzili łącznie $______;\n(b) Ryan zaoszczędził o $______ mniej niż Sonia.","(a) 280; (b) 50",[],"(a) 120 + 160 = $280; (b) 140 - 90 = $50. | Schemat oceniania: 1 punkt za każdą lukę.","fill","Wykres słupkowy ze skalą 1 podziałka = $20 i odczytem połówki podziałki ($90)",{"kind":"bar_chart","orientation":"vertical","title":"Miesięczne oszczędności czworga uczniów","unitPerGrid":20,"items":[{"label":"Alex","value":120},{"label":"Chloe","value":160},{"label":"Ryan","value":90},{"label":"Sonia","value":140}]}],[3,"Kontynuując zadanie z wykresem słupkowym sklepu odzieżowego: rzeczywista sprzedaż wyniosła 68 koszul męskich i 54 bluzki damskie. Każde pudełko kartonowe mieści co najwyżej 8 sztuk odzieży. Aby spakować wszystkie koszule męskie do wysyłki, potrzeba co najmniej ______ pudełek kartonowych.","9",[],"Pakujemy tylko koszule męskie (54 bluzki damskie to informacja zbędna): 68 ÷ 8 = 8 (pudełek) … 4 (sztuki). Pozostałe 4 sztuki wymagają jeszcze 1 pudełka, więc potrzeba co najmniej 8 + 1 = 9 pudełek. | Schemat oceniania: Dodanie bluzek damskich lub zapomnienie o zaokrągleniu w górę (odpowiedź 8) daje 0 punktów.","fill","Dane z wykresu słupkowego ze zbędną informacją + logika zaokrąglania reszty w górę",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P4"][tid] = B["P4"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P4"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "pl") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
