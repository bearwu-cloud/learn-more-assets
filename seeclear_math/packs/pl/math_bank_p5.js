(function(r){r.LM_MATH_BANKS_BY_LANG=r.LM_MATH_BANKS_BY_LANG||{};r.LM_MATH_BANKS_BY_LANG['pl']=r.LM_MATH_BANKS_BY_LANG['pl']||{};})(typeof window!=='undefined'?window:globalThis);
/* LearnMore HK Primary 5 Math Bank (18 Topics x 20 Templates = 360 Parameterized HK Exam Templates) */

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
        '<text x="108" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Podstawa ' + base + ' ' + u + '</text>' +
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
          '<text x="88" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Podstawa ' + base + ' ' + u + '</text>' +
          '<text x="196" y="64" font-size="11.5" font-weight="800" fill="#DC2626">' + h + ' ' + u + '</text>' +
          (slant ? '<text x="98" y="54" font-size="11" font-weight="700" fill="#475569">' + slant + ' ' + u + '</text>' : '') +
        '</svg>';
      }
      return '<svg viewBox="0 0 240 120" width="225" height="112" xmlns="http://www.w3.org/2000/svg">' +
        '<polygon points="116,22 204,96 36,96" fill="#DCFCE7" stroke="#1E293B" stroke-width="2"/>' +
        '<line x1="116" y1="22" x2="116" y2="96" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="4,3"/>' +
        '<rect x="116" y="86" width="10" height="10" fill="none" stroke="#DC2626" stroke-width="1.4"/>' +
        '<text x="120" y="113" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Podstawa ' + base + ' ' + u + '</text>' +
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
        '<text x="126" y="19" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Górna podstawa ' + top + ' ' + u + '</text>' +
        '<text x="126" y="114" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F172A">Dolna podstawa ' + bot + ' ' + u + '</text>' +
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
        '<text x="117" y="115" text-anchor="middle" font-size="11.5" font-weight="800" fill="#DC2626">dł. ' + L + ' ' + u + '</text>' +
        '<text x="200" y="96" font-size="11.5" font-weight="800" fill="#0369A1">Szerokość ' + W + ' ' + u + '</text>' +
        '<text x="56" y="73" text-anchor="end" font-size="11.5" font-weight="800" fill="#047857">wys. ' + Hh + ' ' + u + '</text>' +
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
        [0, 'Północ'], [45, 'Północny wschód'], [90, 'wschód'], [135, 'Południowy wschód'],
        [180, 'południe'], [225, 'Południowy zachód'], [270, 'zachód'], [315, 'Północny zachód']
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
        '<text x="' + x0 + '" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E293B">' + (unit || 'Liczba osób') + '</text>' +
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 01. MATH-P5-01-LARGENUM：多位數與大數估算（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-01-LARGENUM'] = [
    function () { // T01 中國數字讀數（百萬位）
      var pack = H.pick([
        ['3 405 200', 'trzy miliony czterysta pięć tysięcy dwieście', 'trzy miliony czterysta pięćdziesiąt tysięcy dwieście', 'trzydzieści cztery miliony pięćdziesiąt tysięcy dwieście', 'trzy miliony czterdzieści pięć tysięcy dwieście'],
        ['6 080 500', 'sześć milionów osiemdziesiąt tysięcy pięćset', 'sześć milionów osiemset tysięcy pięćset', 'sześćdziesiąt milionów osiemset tysięcy pięćset', 'sześć milionów osiemdziesiąt pięć tysięcy'],
        ['8 500 040', 'osiem milionów pięćset tysięcy czterdzieści', 'osiem milionów pięćdziesiąt tysięcy czterdzieści', 'osiem milionów pięćset tysięcy czterysta', 'osiemdziesiąt pięć milionów czterdzieści']
      ]);
      return H.mkQ(1, 'Zapisz liczbę wielocyfrową „ ' + pack[0] + '” słownie:',
        pack[1], [pack[2], pack[3], pack[4]], 'Podziel liczbę na grupy po trzy cyfry od końca (klasa milionów, tysięcy i jedności) i odczytaj kolejno każdą grupę (zer na końcu nie czytamy).', { mode: 'mc' });
    },
    function () { // T02 中國數字寫作阿剌伯數字（千萬級）
      var pack = H.pick([
        ['dwadzieścia milionów pięćset tysięcy trzysta', '20 500 300', '20 050 300', '25 000 300', '2 050 300'],
        ['czterdzieści trzy miliony siedemdziesiąt', '43 000 070', '43 000 700', '40 300 070', '4 300 070'],
        ['siedemdziesiąt milionów osiemdziesiąt cztery tysiące', '70 084 000', '70 804 000', '7 008 400', '70 080 400']
      ]);
      return H.mkQ(1, 'Zapisz słownie liczbę „ ' + pack[0] + '” za pomocą cyfr arabskich:',
        pack[1], [pack[2], pack[3], pack[4]], 'Najpierw zapisz klasę milionów, a potem uzupełnij klasę tysięcy i jedności (brakujące miejsca uzupełnij zerami), otrzymasz ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T03 指出指定數字的數位（百萬位 / 十萬位 / 千萬位）
      var d = H.ri(2, 9);
      var num = d + ' 045 618';
      return H.mkQ(1, 'Spośród czterech liczb: „ ' + num + '” w jakim rzędzie stoi cyfra „ ' + d + '”?',
        'Rząd milionów', ['Rząd setek tysięcy', 'Rząd dziesiątek milionów', 'Dziesiątki tysięcy'],
        '7. miejsce od prawej to rząd milionów, więc ' + d + ' oznacza ' + d + ' 000 000。', { mode: 'fill' });
    },
    function () { // T04 指出指定數字所代表的數值
      var d = H.ri(3, 8);
      var num = '1' + d + ' 402 900';
      return H.mkQ(1, 'Spośród czterech liczb: „ ' + num + '” jaką wartość ma cyfra „ ' + d + '” jaką wartość oznacza?',
        d + ' 000 000', [d + '00 000', d + '0 000', d + '0 000 000'],
        d + ' stoi w rzędzie milionów i oznacza ' + d + ' 000 000(' + d + ' mln).', { mode: 'mc' });
    },
    function () { // T05 四捨五入取約數至「萬位」
      var m = H.ri(23, 86), th = H.pick([6, 7, 8, 9]);
      var num = m * 10000 + th * 1000 + H.ri(100, 899);
      var ans = (m + 1) * 10000;
      return H.mkQ(1, 'Rozłóż ' + num.toLocaleString('en-US') + ' zaokrąglij do rzędu dziesiątek tysięcy:',
        ans.toLocaleString('en-US'), [(m * 10000).toLocaleString('en-US'), ((m + 1) * 1000).toLocaleString('en-US'), ((m + 10) * 10000).toLocaleString('en-US')],
        'Aby zaokrąglić do dziesiątek tysięcy, spójrz na cyfrę tysięcy „ ' + th + '” (≥ 5 – zaokrąglamy w górę), dodaj 1 do dziesiątek tysięcy, a pozostałe cyfry zastąp 0, otrzymując ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T06 四捨五入取約數至「十萬位」（捨去情況）
      var hm = H.ri(14, 78), tm = H.pick([1, 2, 3, 4]);
      var num = hm * 100000 + tm * 10000 + H.ri(1200, 8900);
      var ans = hm * 100000;
      return H.mkQ(1, 'Rozłóż ' + num.toLocaleString('en-US') + ' zaokrąglij do rzędu setek tysięcy:',
        ans.toLocaleString('en-US'), [((hm + 1) * 100000).toLocaleString('en-US'), (hm * 10000).toLocaleString('en-US'), (num - tm * 10000).toLocaleString('en-US')],
        'Spójrz na cyfrę dziesiątek tysięcy „ ' + tm + '” (< 5 – zaokrąglamy w dół), setki tysięcy pozostają bez zmian, a pięć ostatnich cyfr zastąp 0, otrzymując ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T07 四捨五入取約數至「百萬位」
      var mm = H.ri(2, 8), hm = H.pick([5, 6, 7, 8, 9]);
      var num = mm * 1000000 + hm * 100000 + H.ri(10000, 89000);
      var ans = (mm + 1) * 1000000;
      return H.mkQ(1, 'W pewnym roku łączna liczba turystów w Hongkongu wyniosła ' + num.toLocaleString('en-US') + ' osób. Ile w przybliżeniu wynosi ta liczba po zaokrągleniu do rzędu milionów?',
        ans.toLocaleString('en-US'), [(mm * 1000000).toLocaleString('en-US'), ((mm + 1) * 100000).toLocaleString('en-US'), ((mm + 2) * 1000000).toLocaleString('en-US')],
        'Spójrz na cyfrę setek tysięcy ' + hm + ' ≥ 5, więc zaokrąglamy w górę, dodając 1 do rzędu milionów, co daje ' + ans.toLocaleString('en-US') + '。', { mode: 'fill' });
    },
    function () { // T08 以「萬」為單位改寫整萬數
      var w = H.ri(125, 680);
      return H.mkQ(1, 'Rozłóż ' + (w * 10000).toLocaleString('en-US') + ' zapisz w dziesiątkach tysięcy:',
        w + ' dziesiątek tysięcy', [(w * 10) + ' dziesiątek tysięcy', H.fmt(w / 10, 1) + ' dziesiątek tysięcy', (w * 100) + ' dziesiątek tysięcy'],
        'Usuń 4 końcowe zera, aby wyrazić liczbę w dziesiątkach tysięcy: ' + w + ' dziesiątek tysięcy.', { mode: 'fill' });
    },
    function () { // T09 以「億」為單位認識 9 位數
      var yi = H.ri(2, 9);
      return H.mkQ(1, 'Ile dziesiątek tysięcy równa się stu milionom? Gdy zapiszemy liczbę „ ' + yi + ' × 100 milionów” cyframi arabskimi, ile zer znajduje się za liczbą ' + yi + ' ?',
        '10 000 dziesiątek tysięcy, 8 zer na końcu', ['1000 dziesiątek tysięcy, 7 zer na końcu', '100 dziesiątek tysięcy, 6 zer na końcu', '100 000 dziesiątek tysięcy, 9 zer na końcu'],
        '100 milionów = 100 000 000 = 10 000 dziesiątek tysięcy, więc na końcu ma 8 zer.', { mode: 'mc' });
    },
    function () { // T10 比較多位數大小（含位數不同）
      return H.mkQ(1, 'Uporządkuj podane cztery liczby wielocyfrowe rosnąco (od najmniejszej do największej; punktowane tylko w całości poprawne rozwiązanie): 989 999, 1 002 000, 1 020 000, 998 999',
        '989 999 < 998 999 < 1 002 000 < 1 020 000',
        ['1 002 000 < 989 999 < 998 999 < 1 020 000', '989 999 < 998 999 < 1 020 000 < 1 002 000', '998 999 < 989 999 < 1 002 000 < 1 020 000'],
        'Najpierw porównaj liczbę cyfr (liczba sześciocyfrowa < liczba siedmiocyfrowa), a przy tej samej liczbie cyfr porównuj kolejno od najwyższego rzędu.', { mode: 'mc' });
    },
    function () { // T11 大數估算（估計一堆物件總數：先數一小格再乘格數）
      var perBox = H.ri(18, 28), boxes = H.pick([12, 16, 20, 25]);
      var est = perBox * boxes;
      return H.mkQ(1, 'Biblioteka podzieliła regał ścienny na ' + boxes + ' podobnych półek. Na jednej z nich mieści się około ' + perBox + ' książek. Oszacuj, ile książek mieści się na całym regale?',
        'Około ' + est + ' szt.', ['Około ' + (perBox + boxes) + ' szt.', 'Około ' + (est * 10) + ' szt.', 'Około ' + Math.round(est / 2) + ' szt.'],
        'Szacowanie metodą podziału na równe części: ' + perBox + ' × ' + boxes + ' = ' + est + ' szt.', { mode: 'fill' });
    },
    function () { // T12 用指定數字卡排最大六位數
      return H.mkQ(1, 'Ułóż z kart z cyframi „0, 2, 5, 7, 8, 9” największą liczbę sześciocyfrową (każdej karty użyj tylko raz):',
        '987 520', ['987 502', '987 250', '897 520'],
        'Ułóż cyfry od największej do najmniejszej od lewej do prawej strony: 987 520.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 數字卡排「最小」六位數（最高位不可放 0！）
      return H.mkQ(2, 'Ułóż z kart z cyframi „0, 0, 3, 5, 7, 9” najmniejszą liczbę sześciocyfrową (każdej karty użyj tylko raz):',
        '300 579', ['003 579', '305 079', '357 900'],
        'Na najwyższej pozycji nie może stać 0! Najpierw wpisz najmniejszą cyfrę różną od zera (3), a zaraz za nią umieść wszystkie zera, otrzymując 300 579.',
        { mode: 'mc', trap: 'Pierwsza cyfra najmniejszej liczby wielocyfrowej nie może być zerem' });
    },
    function () { // T14 連續進位陷阱（例如 3 996 400 取至萬位 ＝ 4 000 000！）
      var lead = H.ri(2, 7);
      var num = lead * 1000000 + 996400;
      var ans = (lead + 1) * 1000000;
      return H.mkQ(2, 'Rozłóż ' + num.toLocaleString('en-US') + ' zaokrąglij do rzędu dziesiątek tysięcy:',
        ans.toLocaleString('en-US'), [(lead * 1000000 + 990000).toLocaleString('en-US'), (lead * 1000000 + 100000).toLocaleString('en-US'), (ans + 10000).toLocaleString('en-US')],
        'Pułapka przeniesienia łańcuchowego! Cyfra tysięcy to 6 (zaokrąglenie w górę), co zmienia dziesiątki tysięcy 9→10, a następnie setki tysięcy 9→10, przenosząc aż do rzędu milionów, co daje ' + ans.toLocaleString('en-US') + '!',
        { mode: 'fill', trap: 'Zaokrąglanie z przeniesieniem łańcuchowym przy cyfrze 9' });
    },
    function () { // T15 反推近似值的【最大】和【最小】可能原數！（小五必考王牌陷阱！）
      var k = H.pick([40, 50, 60, 80]);
      var maxOrig = k * 10000 + 4999;
      var minOrig = k * 10000 - 5000;
      return H.mkQ(2, 'Pewna liczba całkowita po zaokrągleniu do rzędu dziesiątek tysięcy wynosi ' + (k * 10000).toLocaleString('en-US') + '. Jaka może być największa możliwa wartość tej liczby przed zaokrągleniem?',
        maxOrig.toLocaleString('en-US'), [minOrig.toLocaleString('en-US'), (k * 10000 + 4000).toLocaleString('en-US'), (k * 10000 + 5000).toLocaleString('en-US')],
        'Aby po zaokrągleniu w dół otrzymać ' + k + ' dziesiątek tysięcy, największa możliwa cyfra tysięcy to 4, a na pozostałych miejscach wpisujemy 9, więc największa liczba to ' + maxOrig.toLocaleString('en-US') + ' (najmniejsza natomiast to ' + minOrig.toLocaleString('en-US') + ')!',
        { mode: 'mc', trap: 'Wyznaczanie największej i najmniejszej możliwej liczby przed zaokrągleniem' });
    },
    function () { // T16 中國數字讀法「讀出兩個零 / 一個零都不讀」辨析
      return H.mkQ(2, 'Którą z poniższych liczb wielocyfrowych odczytuje się bez wypowiadania ani jednego «zera»?',
        '5 400 3000'.replace('3000', '3000').replace('5 400 3000', '54 003 000'),
        ['50 403 000', '54 000 300', '54 030 000'],
        'Odczytaj kolejno grupami: 54 003 000 (pięćdziesiąt cztery miliony trzy tysiące – wszystkie zera znajdują się na końcach klas, więc żadnego zera się nie czyta!).',
        { mode: 'mc', trap: 'Zasada pomijania końcowych zer w klasach podczas czytania' });
    },
    function () { // T17 國際三位分節（逗號）vs 中文四位分節（萬、億）混淆！
      return H.mkQ(2, 'Co oznacza „12” w liczbie „12,340,000”?',
        'Dwanaście milionów (1200 dziesiątek tysięcy)', ['Sto dwadzieścia tysięcy', 'Sto dwadzieścia milionów', 'Tysiąc dwieście'],
        'Przecinki w zapisie angielskim dzielą liczbę co 3 cyfry. Liczba 12,340,000 ma 8 cyfr, więc „12” stoi w klasie milionów i oznacza 12 milionów (1200 dziesiątek tysięcy – nie pomyl tego ze 120 tysiącami!).',
        { mode: 'mc', trap: 'Pułapka podziału co 3 cyfry kontra podział co 4 cyfry' });
    },
    function () { // T18 同一數字「不同數位」所代表數值相差多少倍
      return H.mkQ(2, 'Ile razy większa jest wartość cyfry „4” po lewej stronie od wartości cyfry „4” po prawej stronie w liczbie „4 840 000”?',
        '100 razy', ['10 razy', '1000 razy', '2 razy'],
        'Cyfra 4 po lewej stronie stoi w rzędzie milionów (4 000 000), a cyfra 4 po prawej w rzędzie dziesiątek tysięcy (40 000); różnica wynosi 2 rzędy, czyli jest 100 razy większa!',
        { mode: 'fill', trap: 'Zależność wielokrotności tej samej cyfry w różnych rzędach' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 近似值「最大與最小可能原數」相差多少？
      var base = H.pick([200000, 300000, 500000]);
      // 取至萬位：max = base + 4999, min = base - 5000 -> diff = 9999!
      return H.mkQ(3, 'Pewna liczba całkowita po zaokrągleniu do rzędu dziesiątek tysięcy wynosi około ' + base.toLocaleString('en-US') + '. Jaka jest różnica między jej największą a najmniejszą możliwą wartością?',
        '9 999', ['10 000', '5 000', '9 000'],
        'Największa wartość to ' + (base + 4999).toLocaleString('en-US') + ', a najmniejsza to ' + (base - 5000).toLocaleString('en-US') + ', więc różnica wynosi 4999 + 5000 = 9 999!',
        { mode: 'word', trap: 'Różnica między największą a najmniejszą możliwą liczbą przed zaokrągleniem = 9999' });
    },
    function () { // T20 同時滿足「最大雙數」與「約至十萬位為某數」的數字卡推理
      return H.mkQ(3, 'Ułóż z kart z cyframi „0, 2, 4, 6, 7, 9” sześciocyfrową liczbę nieparzystą najbliższą liczbie 700 000 (każdej karty użyj tylko raz):',
        '702 469', ['697 420', '702 496', '697 240'],
        'Porównajmy kandydatów najbliższych 700 000: 702 469 (różnica 2 469) i 697 420 (parzysta – odpada! Największa liczba nieparzysta zaczynająca się od 6 to 694 207, różnica 5 793). Zatem najbliższa liczba nieparzysta to 702 469!',
        { mode: 'mc', trap: 'Jednoczesne spełnienie warunku bliskości i parzystości/nieparzystości' });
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
      return H.mkQ(1, 'Oblicz: ' + n1 + '/' + d1 + ' + ' + n2 + '/' + d2 + ' = ? (skróć do ułamka nieskracalnego)',
        ans, [H.frac(n1 + n2, d1 + d2), H.mixedFrac(n1 * 2 + n2 + 1, d2), H.frac(n1 + n2, d2)],
        'Sprowadź do wspólnego mianownika ' + d2 + '：' + (n1 * 2) + '/' + d2 + ' + ' + n2 + '/' + d2 + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 基本異分母加法（互質分母）
      var pair = H.pick([[1, 2, 1, 3], [1, 3, 1, 4], [2, 3, 1, 4], [1, 4, 2, 5], [1, 3, 2, 5]]);
      var num = pair[0] * pair[3] + pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Oblicz: ' + pair[0] + '/' + pair[1] + ' + ' + pair[2] + '/' + pair[3] + ' = ? (skróć do ułamka nieskracalnego)',
        ans, [H.frac(pair[0] + pair[2], pair[1] + pair[3]), H.mixedFrac(num + 1, den), H.mixedFrac(Math.abs(pair[0] * pair[3] - pair[2] * pair[1]), den)],
        'Użyj NWW = ' + den + ' do sprowadzenia do wspólnego mianownika: ' + (pair[0] * pair[3]) + '/' + den + ' + ' + (pair[2] * pair[1]) + '/' + den + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 基本異分母減法
      var pair = H.pick([[3, 4, 1, 3], [5, 6, 1, 4], [4, 5, 1, 2], [7, 8, 1, 3], [5, 6, 2, 5]]);
      var num = pair[0] * pair[3] - pair[2] * pair[1], den = pair[1] * pair[3];
      var ans = H.mixedFrac(num, den);
      return H.mkQ(1, 'Oblicz: ' + pair[0] + '/' + pair[1] + ' − ' + pair[2] + '/' + pair[3] + ' = ? (skróć do ułamka nieskracalnego)',
        ans, [H.frac(Math.max(1, pair[0] - pair[2]), Math.max(2, pair[1] - pair[3])), H.mixedFrac(num + 2, den), H.mixedFrac(pair[0] * pair[3] + pair[2] * pair[1], den)],
        'Odejmij po sprowadzeniu do wspólnego mianownika i skróć do ułamka nieskracalnego, otrzymując ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 異分母帶分數加法（不進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 3);
      var ans = (w1 + w2) + ' 5/6';
      return H.mkQ(1, 'Oblicz: ' + w1 + ' 1/2 + ' + w2 + ' 1/3 = ?',
        ans, [(w1 + w2) + ' 2/5', (w1 + w2 + 1) + ' 1/6', (w1 + w2) + ' 1/6'],
        'Dodaj części całkowite, otrzymując ' + (w1 + w2) + ', a ułamki sprowadź do wspólnego mianownika: 3/6 + 2/6 = 5/6; razem ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 異分母帶分數加法（滿 1 進位）
      var w1 = H.ri(1, 3), w2 = H.ri(1, 2);
      // 3/4 + 2/3 = 17/12 = 1 又 5/12
      var ans = (w1 + w2 + 1) + ' 5/12';
      return H.mkQ(1, 'Oblicz: ' + w1 + ' 3/4 + ' + w2 + ' 2/3 = ? (skróć do ułamka nieskracalnego)',
        ans, [(w1 + w2) + ' 5/12', (w1 + w2) + ' 5/7', (w1 + w2 + 1) + ' 1/12'],
        '3/4 + 2/3 = 9/12 + 8/12 = 17/12 = 1 5/12; razem z całościami (' + w1 + '+' + w2 + ') po przeniesieniu daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 異分母帶分數減法（不退位）
      var w1 = H.ri(3, 6), w2 = H.ri(1, 2);
      // 5/6 - 1/4 = 7/12
      var ans = (w1 - w2) + ' 7/12';
      return H.mkQ(1, 'Oblicz: ' + w1 + ' 5/6 − ' + w2 + ' 1/4 = ?',
        ans, [(w1 - w2) + ' 4/2', (w1 - w2) + ' 1/3', (w1 - w2 - 1) + ' 7/12'],
        'Wspólny mianownik 12: 10/12 − 3/12 = 7/12, a część całkowita ' + w1 + ' − ' + w2 + ' = ' + (w1 - w2) + ', co daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 三個異分母分數連加
      // 1/2 + 1/3 + 1/6 = 1; or 1/2 + 1/4 + 1/8 = 7/8; or 1/3 + 1/4 + 1/6 = 3/4
      var pack = H.pick([
        ['1/2 + 1/4 + 1/8', '7/8', '3/14', '5/8', '1'],
        ['1/3 + 1/4 + 1/6', '3/4', '3/13', '5/6', '7/12'],
        ['1/2 + 1/3 + 1/4', '1 1/12', '3/9', '11/12', '1 1/6']
      ]);
      return H.mkQ(1, 'Oblicz: ' + pack[0] + ' = ? (skróć do ułamka nieskracalnego)', pack[1], [pack[2], pack[3], pack[4]],
        'Najpierw znajdź NWW trzech mianowników, sprowadź wszystko naraz do wspólnego mianownika, dodaj i skróć do ułamka nieskracalnego, otrzymując ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T08 整數減分數（借 1 化假分數）
      var w = H.ri(3, 7), d = H.pick([5, 6, 8, 9]), n = H.ri(1, d - 1);
      var ans = (w - 1) + ' i ' + H.frac(d - n, d);
      return H.mkQ(1, 'Oblicz: ' + w + ' − ' + H.frac(n, d) + ' = ? (skróć do ułamka nieskracalnego)',
        ans, [w + ' i ' + H.frac(d - n, d), (w - 1) + ' i ' + H.frac(n, d), (w - 1) + ''],
        'Rozłóż ' + w + ' – pożycz 1 i zapisz jako ' + (w - 1) + ' i ' + d + '/' + d + ', a po odjęciu otrzymasz ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 找兩個分母的最小公分母（L.C.M.）
      var pair = H.pick([[6, 8, 24], [4, 6, 12], [6, 9, 18], [8, 12, 24], [9, 12, 36]]);
      return H.mkQ(1, 'Obliczając „1/' + pair[0] + ' + 1/' + pair[1] + '”, jakiego najmniejszego wspólnego mianownika najwygodniej użyć?',
        String(pair[2]), [String(pair[0] * pair[1]), String(pair[0] + pair[1]), String(H.gcd(pair[0], pair[1]))],
        pair[0] + ' i ' + pair[1] + ' : najmniejsza wspólna wielokrotność (NWW) to ' + pair[2] + '。', { mode: 'mc' });
    },
    function () { // T10 絲帶接駁總長度（米）
      var nm = H.pick(H.NAMES);
      var w1 = H.ri(1, 2), w2 = H.ri(1, 2);
      var ans = (w1 + w2) + ' 11/12 m';
      return H.mkQ(1, nm + ' Czerwona wstążka ma długość ' + w1 + ' 1/4 m, a niebieska wstążka ' + w2 + ' 2/3 m. Ile metrów długości mają obie wstążki razem?',
        ans, [(w1 + w2) + ' 3/7 m', (w1 + w2 + 1) + ' 1/12 m', (w1 + w2) + ' 5/12 m'],
        '1/4 + 2/3 = 3/12 + 8/12 = 11/12; razem ' + ans + '。', { mode: 'word' });
    },
    function () { // T11 果汁飲用後餘下多少升
      var w = H.ri(2, 4);
      // w 又 3/4 - 2/5 = w 又 7/20
      var ans = w + ' 7/20 L';
      return H.mkQ(1, 'W lodówce było ' + w + ' 3/4 L mleka. ' + H.pick(H.NAMES) + ' Po wypiciu 2/5 L na śniadanie, ile litrów mleka zostało?',
        ans, [w + ' 1/1 L', (w - 1) + ' 7/20 L', w + ' 11/20 L'],
        'Wspólny mianownik 20: 15/20 − 8/20 = 7/20; zostało ' + ans + '。', { mode: 'word' });
    },
    function () { // T12 異分母分數比較大小（差多少）
      return H.mkQ(1, 'O ile „5/6” jest większe od „3/4”? (Zapisz wynik jako ułamek nieskracalny)',
        '1/12', ['2/2', '1/6', '1/4'],
        '5/6 − 3/4 = 10/12 − 9/12 = 1/12。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 帶分數退位減法（分數不夠減須向整數借 1！）
      var w1 = H.ri(4, 7), w2 = H.ri(1, 2);
      // w1 又 1/4 - w2 又 2/3 = (w1-w2-1) 又 (15-8)/12 = (w1-w2-1) 又 7/12
      var ans = (w1 - w2 - 1) + ' 7/12';
      var wrong = (w1 - w2) + ' 5/12';
      return H.mkQ(2, 'Oblicz: ' + w1 + ' 1/4 − ' + w2 + ' 2/3 = ? (skróć do ułamka nieskracalnego)',
        ans, [wrong, (w1 - w2) + ' 7/12', (w1 - w2 - 1) + ' 5/12'],
        'Pułapka odejmowania z pożyczaniem! Od 3/12 nie można odjąć 8/12, więc trzeba pożyczyć 1 z całości i zamienić na 15/12 (15/12 − 8/12 = 7/12). Nie odwracaj kolejności, obliczając błędnie ' + wrong + '!',
        { mode: 'mc', trap: 'Odejmowanie liczb mieszanych o różnych mianownikach z pożyczaniem 1' });
    },
    function () { // T14 加減混合去括號變號陷阱（a - (b + c) vs a - (b - c)）
      // 4 - (1 又 1/2 + 3/4) = 4 - 2 又 1/4 = 1 又 3/4
      return H.mkQ(2, 'Oblicz: 4 − (1 1/2 + 3/4) = ? (skróć do ułamka nieskracalnego)',
        '1 i 3/4', ['3 1/4', '2 i 1/4', '1 1/4'],
        'Najpierw oblicz działanie w nawiasie: 1 2/4 + 3/4 = 2 1/4; następnie 4 − 2 1/4 = 1 3/4 (nie pomiń nawiasu, bo błędnie wyjdzie 4 − 1 1/2 + 3/4 = 3 1/4!).',
        { mode: 'fill', trap: 'Kolejność działań z nawiasem i dodawaniem po znaku minus' });
    },
    function () { // T15 逆向比較（A 比 B 少 X，已知 A 求 B！）
      var p = H.pickTwo(H.NAMES);
      // A = 2 又 3/5 kg，比 B 少 3/4 kg -> B = 2 又 3/5 + 3/4 = 3 又 7/20 kg
      return H.mkQ(2, p[0] + ' ma plecak ważący 2 3/5 kg, który w porównaniu z tym, co ma ' + p[1] + ', jest lżejszy o 3/4 kg. ' + p[1] + ' – ile waży plecak tej osoby?',
        '3 7/20 kg', ['1 17/20 kg', '2 17/20 kg', '3 3/20 kg'],
        'Pułapka odwrotnego porównania! ' + p[0] + ' ma lżejszy plecak, więc ' + p[1] + ' ma cięższy — należy dodać: 2 12/20 + 15/20 = 3 7/20 kg (nie odejmuj tylko dlatego, że widzisz słowo „lżejszy”!).',
        { mode: 'word', trap: 'Odwrotne porównanie: A jest lżejsze od B o X, oblicz B' });
    },
    function () { // T16 分母相加常見錯法辨析（1/2 + 1/3 ≠ 2/5！）
      return H.mkQ(2, H.pick(H.NAMES) + ' Podczas obliczania „2/5 + 1/3” ktoś dodał licznik do licznika i mianownik do mianownika, otrzymując „3/8”. Czy prawidłowy wynik jest większy czy mniejszy od „3/8” i o ile?',
        'Większy o 43/120', ['Są równe', 'Mniejszy o 1/15', 'Większy o 11/15'],
        'Poprawnie: 2/5 + 1/3 = 6/15 + 5/15 = 11/15; 11/15 − 3/8 = 88/120 − 45/120 = 43/120! Mianowników nie wolno po prostu dodawać.',
        { mode: 'mc', trap: 'Błąd osobnego dodawania liczników i mianowników' });
    },
    function () { // T17 帶分數單位混用（小時與分鐘：1 又 1/4 小時 ＋ 40 分鐘）
      return H.mkQ(2, H.pick(H.NAMES) + ' Powtórka z języka polskiego trwała 1 1/4 godziny, a z matematyki 40 minut. Ile łącznie godzin trwała nauka? (Zapisz wynik w postaci liczby mieszanej z ułamkiem nieskracalnym)',
        '1 11/12 godziny', ['1 41/60 godziny', '2 1/12 godziny', '1 3/4 godziny'],
        'Najpierw zamień 40 minut na godziny: 40/60 = 2/3 godziny; 1 1/4 + 2/3 = 1 3/12 + 8/12 = 1 11/12 godziny.',
        { mode: 'word', trap: 'Mieszanie godzin w ułamku i minut' });
    },
    function () { // T18 結果忘記「約至最簡」扣分陷阱！
      // 5/12 + 1/4 = 8/12 = 2/3
      return H.mkQ(2, 'Oblicz: 5/12 + 1/4 = ? (wynik podaj jako ułamek nieskracalny)',
        '2/3', ['8/12', '6/16', '3/4'],
        '5/12 + 3/12 = 8/12, ale w szkole podstawowej (od klasy 4 wzwyż) wynik należy obowiązkowo skrócić do ułamka nieskracalnego 2/3 (zapis 8/12 skutkuje utratą punktów).',
        { mode: 'mc', trap: 'Wynik ułamkowy musi być skrócony do ułamka nieskracalnego' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 兩段剪繩再比較（先算總用去再求餘下）
      // 原長 5 米，第一次剪 1 又 5/6 米，第二次比第一次多剪 1/4 米，還餘多少米？
      // 第2次 = 1 又 10/12 + 3/12 = 2 又 1/12；共用 = 3 又 11/12；餘 = 1 又 1/12 米
      return H.mkQ(3, 'Wstążka ma długość 5 m. Za pierwszym razem odcięto z niej 1 5/6 m, a za drugim o 1/4 m więcej niż za pierwszym. Ile metrów wstążki zostało? (Zapisz działanie z użyciem nawiasów)',
        '1 1/12 m', ['2 11/12 m', '1 11/12 m', '3 1/12 m'],
        'Za drugim razem odcięto 1 5/6 + 1/4 = 2 1/12 m; zostało = 5 − (1 5/6 + 2 1/12) = 5 − 3 11/12 = 1 1/12 m.',
        { mode: 'word', trap: 'Porównywanie wieloetapowe + zapis z nawiasami' });
    },
    function () { // T20 湊整巧算（交換律配同分母先加！）
      // (3 又 5/8 + 2 又 4/9) + (1 又 3/8 - 4/9) = 5 + 2 = 7!
      var w1 = H.ri(2, 4), w2 = H.ri(1, 3), w3 = H.ri(1, 2);
      var ans = w1 + w2 + w3 + 1;
      return H.mkQ(3, 'Sprytne liczenie: ' + w1 + ' 5/8 + ' + w2 + ' 4/9 + ' + w3 + ' 3/8 − 4/9 = ?',
        String(ans), [String(ans - 1), ans + ' 1/8', String(ans + 1)],
        'Zastosuj przemienność dodawania dla wspólnych mianowników: (' + w1 + ' 5/8 + ' + w3 + ' 3/8) + (' + w2 + ' 4/9 − 4/9) = ' + (w1 + w3 + 1) + ' + ' + w2 + ' = ' + ans + '!',
        { mode: 'fill', trap: 'Sprytne łączenie ułamków o tym samym mianowniku' });
    }
  ];

  // =========================================================================
  // 03. MATH-P5-03-FRACMUL：分數乘法與交叉約分（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-03-FRACMUL'] = [
    function () { // T01 分數乘整數
      var d = H.pick([4, 5, 6, 8]), n = H.ri(1, d - 1), k = d * H.ri(2, 4);
      var ans = (n * k) / d;
      return H.mkQ(1, 'Oblicz: ' + H.frac(n, d) + ' × ' + k + ' = ?',
        String(ans), [String(ans + n), H.frac(n, d * k), String(k - n)],
        'Najpierw skróć liczbę całkowitą z mianownikiem: ' + k + ' ÷ ' + d + ' = ' + (k / d) + ', a potem pomnóż przez licznik, otrzymując ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數乘真分數（可交叉約分）
      var pack = H.pick([
        ['3/4 × 8/9', '2/3', '24/36', '1/3', '3/2'],
        ['5/6 × 3/10', '1/4', '15/60', '1/2', '3/4'],
        ['4/7 × 14/15', '8/15', '56/105', '4/15', '7/15'],
        ['6/11 × 22/27', '4/9', '132/297', '2/9', '8/9']
      ]);
      return H.mkQ(1, 'Oblicz: ' + pack[0] + ' = ? (Najpierw skróć na krzyż, wynik podaj w ułamku nieskracalnym)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Najpierw skróć liczniki i mianowniki na krzyż, potem pomnóż; ułamek nieskracalny to ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T03 帶分數乘整數（先化假分數！）
      var w = H.ri(1, 3), d = H.pick([4, 5, 6]), n = 1, k = d * 2;
      var ans = (w * d + n) * 2;
      return H.mkQ(1, 'Oblicz: ' + w + ' i ' + n + '/' + d + ' × ' + k + ' = ?',
        String(ans), [String(w * k + n), String(ans - 2), String(ans + d)],
        'Najpierw zamień liczbę mieszaną na ułamek niewłaściwy ' + (w * d + n) + '/' + d + ', a następnie po skróceniu z ' + k + ' otrzymasz ' + ans + ' (nie mnóż samych części całkowitych!).', { mode: 'fill' });
    },
    function () { // T04 帶分數乘真分數
      // 2 又 2/5 × 5/8 = 12/5 × 5/8 = 3/2 = 1 又 1/2
      var pack = H.pick([
        ['2 2/5 × 5/8', '1 1/2', '2 i 1/4', '3/4', '1 1/4'],
        ['1 3/7 × 7/15', '2/3', '1 1/5', '1/3', '1 i 2/3'],
        ['3 1/3 × 3/5', '2', '3 1/5', '1 i 2/3', '3']
      ]);
      return H.mkQ(1, 'Oblicz: ' + pack[0] + ' = ? (skróć do ułamka nieskracalnego)', pack[1], [pack[2], pack[3], pack[4]],
        'Najpierw zamień liczbę mieszaną na ułamek niewłaściwy, potem skróć na krzyż i oblicz: ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數乘帶分數
      var pack = H.pick([
        ['1 1/2 × 1 1/3', '2', '1 1/6', '2 1/6', '1 i 2/3'],
        ['2 1/4 × 1 1/3', '3', '2 1/12', '2 1/3', '3 1/4'],
        ['1 3/5 × 1 1/4', '2', '1 3/20', '2 3/20', '1 4/5']
      ]);
      return H.mkQ(1, 'Oblicz: ' + pack[0] + ' = ? (skróć do ułamka nieskracalnego)', pack[1], [pack[2], pack[3], pack[4]],
        'Obie liczby mieszane trzeba najpierw zamienić na ułamki niewłaściwe, a potem skrócić na krzyż i pomnożyć (nie wolno mnożyć osobno całości i osobno ułamków!), otrzymując ' + pack[1] + '。', { mode: 'mc' });
    },
    function () { // T06 三個分數連乘
      var pack = H.pick([
        ['2/3 × 3/4 × 4/5', '2/5', '1/5', '3/5', '24/60'],
        ['3/5 × 5/7 × 7/9', '1/3', '3/9', '2/3', '1/9'],
        ['4/9 × 3/8 × 6/5', '1/5', '2/5', '3/10', '72/360']
      ]);
      return H.mkQ(1, 'Oblicz: ' + pack[0] + ' = ? (skróć do ułamka nieskracalnego)', pack[1], [pack[2], pack[3], pack[4]],
        'Przy mnożeniu trzech ułamków można od razu skrócić na krzyż wspólne czynniki, otrzymując ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T07 求一個數的幾分之幾（一步應用題）
      var tot = H.pick([36, 48, 60, 72]);
      var num = H.pick([2, 3, 5]), den = H.pick([4, 6]);
      if (num >= den) num = den - 1;
      var ans = (tot * num) / den;
      return H.mkQ(1, 'W kąciku czytelniczym jest łącznie ' + tot + ' książek z opowiadaniami, z czego ' + H.frac(num, den) + ' to książki w języku chińskim. Ile jest książek w języku chińskim?',
        ans + ' szt.', [(tot - ans) + ' szt.', (ans + 4) + ' szt.', Math.round(tot / den) + ' szt.'],
        tot + ' × ' + H.frac(num, den) + ' = ' + ans + ' szt.', { mode: 'fill' });
    },
    function () { // T08 分數單位換算（小時化分鐘 / 米化厘米）
      var f = H.pick([[3, 4, 45], [2, 3, 40], [5, 6, 50], [7, 12, 35], [4, 5, 48]]);
      return H.mkQ(1, f[0] + '/' + f[1] + ' godz. to ile minut?',
        f[2] + ' min', [(f[2] + 10) + ' min', (60 - f[2]) + ' min', (f[0] * 10) + ' min'],
        '1 godzina = 60 minut: ' + f[0] + '/' + f[1] + ' × 60 = ' + f[2] + ' min.', { mode: 'fill' });
    },
    function () { // T09 長方形面積（分數長 × 分數闊）
      var ans = '3 3/4 m²';
      return H.mkQ(1, 'Prostokątne płótno ma długość 2 1/2 m i szerokość 1 1/2 m. Jakie jest jego pole w m²?',
        ans, ['2 1/4 m²', '4 m²', '8 m²'],
        '5/2 × 3/2 = 15/4 = 3 3/4 m² (nie licz błędnie 2×1 i 1/2×1/2, żeby dostać 2 1/4!).', { mode: 'fill' });
    },
    function () { // T10 乘以真分數積變小、乘以大於 1 的假分數積變大
      return H.mkQ(1, 'Bez wykonywania obliczeń wskaż, iloczyn w którym z poniższych działań jest [mniejszy niż] 3/5?',
        '3/5 × 4/7', ['3/5 × 7/4', '3/5 × 1 1/3', '3/5 × 5/5'],
        'Mnożenie przez ułamek właściwy mniejszy od 1 (4/7) daje iloczyn mniejszy od liczby wyjściowej; mnożenie przez liczbę większą od 1 zwiększa wynik.', { mode: 'mc' });
    },
    function () { // T11 求餘下數量（總數 × (1 − 用去分數)）
      var tot = H.pick([40, 48, 64, 80]);
      var ans = (tot * 5) / 8;
      return H.mkQ(1, H.pick(H.NAMES) + ' Mamy ' + tot + ' zł kieszonkowego. Po wydaniu 3/8 całości na przybory szkolne, ile złotych zostało?',
        ans + ' zł', [(tot - ans) + ' zł', (ans - 5) + ' zł', (tot / 8) + ' zł'],
        'Pozostała część to 1 − 3/8 = 5/8; zostało ' + tot + ' × 5/8 = ' + ans + ' zł.', { mode: 'word' });
    },
    function () { // T12 買幾包相同重量的食物（帶分數乘整數應用）
      var bags = H.pick([4, 6, 8]);
      var ans = (bags * 3) / 4; // 每包 3/4 kg
      return H.mkQ(1, 'Każde opakowanie ryżu waży 3/4 kg; ' + H.pick(H.ADULTS) + ' Kupiono ' + bags + ' szt. — ile kg waży wszystko razem?',
        H.mixedFrac(bags * 3, 4) + ' kg', [H.mixedFrac(bags, 4) + ' kg', (bags + 3) + ' kg', (ans + 1) + ' kg'],
        '3/4 × ' + bags + ' = ' + H.mixedFrac(bags * 3, 4) + ' kg.', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 「吃去 1/4 公斤」vs「吃去整盒的 1/4」經典對比陷阱！
      var tot = H.pick([2, 3, 4]);
      var ans = (tot - 1) + ' 3/4 kg';
      var wrong = H.mixedFrac(tot * 3, 4) + ' kg';
      return H.mkQ(2, 'Pudełko truskawek waży ' + tot + ' kg. Rodzina zjadła [1/4 kg] (uwaga na jednostkę!). Ile kilogramów zostało?',
        ans, [wrong, '1/4 kg', (tot - 1) + ' i 1/4 kg'],
        'Częsta pułapka w zadaniach! „1/4 kg” ma jednostkę, więc oznacza konkretną masę i należy użyć odejmowania: ' + tot + ' − 1/4 = ' + ans + ' (gdyby nie było „kg”, użylibyśmy mnożenia: ' + wrong + '!)。',
        { mode: 'mc', trap: 'Ułamki: „z jednostką (odejmowanie)” vs „bez jednostki (mnożenie)”' });
    },
    function () { // T14 帶分數乘帶分數切忌「整數乘整數、分數乘分數」！
      return H.mkQ(2, H.pick(H.NAMES) + ' Podczas obliczania „2 1/2 × 2 1/2” zapisano „2×2 + 1/2×1/2 = 4 1/4”. O ile poprawna odpowiedź jest większa od tego błędnego wyniku?',
        '2', ['0 (obliczyła poprawnie)', '1 i 3/4', '1'],
        'Poprawnie: 5/2 × 5/2 = 25/4 = 6 1/4; jest większa od 4 1/4 o 2 (przed mnożeniem liczb mieszanych trzeba je zamienić na ułamki niewłaściwe!).',
        { mode: 'mc', trap: 'Przy mnożeniu liczb mieszanych nie wolno osobno mnożyć całości i ułamków' });
    },
    function () { // T15 連續「佔餘下的幾分之幾」（先算餘下再乘！）
      var tot = H.pick([60, 90, 120]);
      // 第一天看 1/3（餘 2/3），第二天看餘下的 1/4（= 2/3 × 1/4 = 1/6），問第二天看多少頁
      var day2 = tot / 6;
      return H.mkQ(2, H.pick(H.NAMES) + ' Komiks ma ' + tot + ' stron. Pierwszego dnia przeczytano 1/3 całej książki, a drugiego dnia 1/4 [pozostałych] stron. Ile stron przeczytano drugiego dnia?',
        day2 + ' str.', [(tot / 4) + ' str.', (tot / 3) + ' str.', (tot / 2) + ' str.'],
        'Po pierwszym dniu zostało ' + tot + ' × (1 − 1/3) = ' + (tot * 2 / 3) + ' stron; drugiego dnia przeczytano ' + (tot * 2 / 3) + ' × 1/4 = ' + day2 + ' stron (nie należy od razu mnożyć ' + tot + ' × 1/4!)。',
        { mode: 'word', trap: 'Ułamki: „ułamek z pozostałej części”' });
    },
    function () { // T16 隱藏數量（「半打」/「一打」乘分數重量）
      var ans = '4 1/2 kg'; // 12 × 3/8 = 9/2 = 4 又 1/2
      return H.mkQ(2, 'Każda puszka waży 3/8 kg. Ile kg waży razem [tuzin] takich samych puszek?',
        ans, ['2 1/4 kg', '3 3/8 kg', '9 kg'],
        'Ukryta liczba „tuzin = 12 sztuk”: 3/8 × 12 = 9/2 = 4 1/2 kg.',
        { mode: 'fill', trap: 'Ukryta liczba: tuzin = 12' });
    },
    function () { // T17 乘法分配律巧算（(3/4 + 2/5) × 20）
      var ans = 15 + 8; // 23
      return H.mkQ(2, 'Oblicz: (3/4 + 2/5) × 20 = ?',
        String(ans), ['17', '20', '25'],
        'Zastosuj rozdzielność mnożenia względem dodawania i skróć osobno: 3/4 × 20 + 2/5 × 20 = 15 + 8 = 23.',
        { mode: 'fill', trap: 'Rozdzielność mnożenia ułamków' });
    },
    function () { // T18 先乘後減 vs 括號優先（5/6 − 1/6 × 3）
      return H.mkQ(2, 'Oblicz: 5/6 − 1/6 × 3 = ? (skróć do ułamka nieskracalnego)',
        '1/3', ['2', '2/3', '1/2'],
        'Pułapka kolejności wykonywania działań! Najpierw 1/6 × 3 = 1/2, potem 5/6 − 3/6 = 2/6 = 1/3 (nie odejmuj najpierw, bo wyjdzie 4/6 × 3 = 2!).',
        { mode: 'mc', trap: 'Kolejność działań: najpierw mnożenie, potem odejmowanie' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 連續減去「餘下分數」求最後剩餘
      var tot = H.pick([80, 120, 160]);
      // 用去 1/4（餘 3/4），再用去餘下的 1/3（餘 3/4 × 2/3 = 1/2）
      var left = tot / 2;
      return H.mkQ(3, 'W zbiorniku było ' + tot + ' L wody. Rano zużyto 1/4 całości, a po południu 1/3 [pozostałej] wody. Ile litrów wody zostało na koniec? (Zapisz działanie z użyciem nawiasów)',
        left + ' L', [H.fmt(H.rd(tot * (1 - 1 / 4 - 1 / 3), 1)) + ' L', (tot / 4) + ' L', (tot * 3 / 4) + ' L'],
        'Działanie: ' + tot + ' × (1 − 1/4) × (1 − 1/3) = ' + tot + ' × 3/4 × 2/3 = ' + left + ' L.',
        { mode: 'word', trap: 'Mnożenie ułamków dla kolejnych reszt' });
    },
    function () { // T20 提取公因數巧算（3/7 × 11 + 3/7 × 3）
      var a = H.ri(5, 11), b = 14 - a;
      var num = H.pick([2, 3, 4, 5]);
      var ans = num * 2;
      return H.mkQ(3, 'Sprytne liczenie: ' + num + '/7 × ' + a + ' + ' + num + '/7 × ' + b + ' = ?',
        String(ans), [String(ans + num), String(num), String(ans - 1)],
        'Wyłączanie wspólnego czynnika przed nawias: ' + num + '/7：' + num + '/7 × (' + a + ' + ' + b + ') = ' + num + '/7 × 14 = ' + ans + '!',
        { mode: 'fill', trap: 'Sprytne wyłączanie wspólnego czynnika w ułamkach' });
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
      return H.mkQ(1, 'Oblicz: ' + a + ' ÷ ' + n + '/' + d + ' = ?',
        String(ans), [H.mixedFrac(a * n, d), String(Math.round(ans / 2)), String(ans + d)],
        'Dzielenie przez ułamek to mnożenie przez jego odwrotność: ' + a + ' × ' + d + '/' + n + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 真分數除以整數
      var n = H.pick([4, 6, 8, 9]), d = n + H.pick([1, 3, 5]);
      var g = H.gcd(n, d); n /= g; d /= g;
      var k = H.pick([2, 3]);
      var ans = H.frac(n, d * k);
      return H.mkQ(1, 'Oblicz: ' + n + '/' + d + ' ÷ ' + k + ' = ? (skróć do ułamka nieskracalnego)',
        ans, [H.mixedFrac(n * k, d), H.frac(n, d), H.frac(n + 1, d * k)],
        'Dzielenie przez ' + k + ' oznacza mnożenie przez 1/' + k + '：' + n + '/' + d + ' × 1/' + k + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 真分數除以真分數（倒數交叉約分）
      var pack = H.pick([
        ['3/4 ÷ 9/8', '2/3', '27/32', '3/2', '1/3'],
        ['5/6 ÷ 5/12', '2', '1/2', '25/72', '4'],
        ['4/9 ÷ 2/3', '2/3', '8/27', '3/2', '1/3'],
        ['7/8 ÷ 7/4', '1/2', '2', '49/32', '1/4']
      ]);
      return H.mkQ(1, 'Oblicz: ' + pack[0] + ' = ? (skróć do ułamka nieskracalnego)', pack[1], [pack[2], pack[3], pack[4]],
        'Zostaw dzielną bez zmian, zamień „÷” na „×”, odwróć dzielnik i po skróceniu otrzymasz ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T04 帶分數除以整數
      var pack = H.pick([
        ['2 2/5 ÷ 4', '3/5', '2 1/10', '9 3/5', '2/5'],
        ['3 1/3 ÷ 5', '2/3', '16 2/3', '3/5', '1 i 2/3'],
        ['4 1/2 ÷ 3', '1 1/2', '13 1/2', '1 1/6', '2 1/2']
      ]);
      return H.mkQ(1, 'Oblicz: ' + pack[0] + ' = ? (skróć do ułamka nieskracalnego)', pack[1], [pack[2], pack[3], pack[4]],
        'Najpierw zamień liczbę mieszaną na ułamek niewłaściwy, potem pomnóż przez odwrotność liczby całkowitej i po skróceniu otrzymasz ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T05 帶分數除以帶分數
      var pack = H.pick([
        ['2 1/4 ÷ 1 1/2', '1 1/2', '2 1/2', '3 3/8', '2/3'],
        ['3 1/3 ÷ 1 2/3', '2', '3', '1/2', '5 5/9'],
        ['2 2/5 ÷ 1 1/5', '2', '2 2/25', '1/2', '3']
      ]);
      return H.mkQ(1, 'Oblicz: ' + pack[0] + ' = ? (skróć do ułamka nieskracalnego)', pack[1], [pack[2], pack[3], pack[4]],
        'Obie liczby mieszane zamień na ułamki niewłaściwe, potem pomnóż przez odwrotność i po skróceniu otrzymasz ' + pack[1] + '。', { mode: 'fill' });
    },
    function () { // T06 認識「倒數」（哪個數的倒數是 3/7？）
      var pair = H.pick([['2 1/3', '3/7'], ['1 2/5', '5/7'], ['1 i 3/4', '4/7']]);
      return H.mkQ(1, 'Jaka jest odwrotność liczby mieszanej „ ' + pair[0] + '”?',
        pair[1], ['2 3/1', '7/3', '1/2'],
        'Najpierw zamień liczbę mieszaną na ułamek niewłaściwy, potem zamień miejscami licznik z mianownikiem, otrzymując odwrotność ' + pair[1] + ' (iloczyn obu liczb musi być równy 1).', { mode: 'mc' });
    },
    function () { // T07 包含除法應用（每袋裝幾分之幾公斤，共可裝多少袋）
      var cap = H.pick([[3, 4], [2, 5], [3, 5]]);
      var bags = H.ri(6, 12);
      var tot = H.mixedFrac(cap[0] * bags, cap[1]);
      return H.mkQ(1, 'W sklepie jest ' + tot + ' kg ryżu. Jeśli pakujemy go po ' + cap[0] + '/' + cap[1] + ' kg do jednej torby, ile pełnych toreb otrzymamy?',
        bags + ' toreb', [(bags + 2) + ' toreb', (bags - 1) + ' toreb', Math.round(bags / 2) + ' toreb'],
        'Liczba toreb = ' + tot + ' ÷ ' + cap[0] + '/' + cap[1] + ' = ' + bags + ' toreb.', { mode: 'word' });
    },
    function () { // T08 分數乘除混合（3/4 × 2/5 ÷ 3/10）
      return H.mkQ(1, 'Oblicz: 3/4 × 2/5 ÷ 3/10 = ? (skróć do ułamka nieskracalnego)',
        '1', ['9/100', '2', '1/2'],
        'Zamień wszystko na mnożenie: 3/4 × 2/5 × 10/3 = 1.', { mode: 'fill' });
    },
    function () { // T09 分數四則混合（先除後加）
      // 1/2 + 3/4 ÷ 3/2 = 1/2 + 1/2 = 1
      return H.mkQ(1, 'Oblicz: 1/2 + 3/4 ÷ 3/2 = ? (skróć do ułamka nieskracalnego)',
        '1', ['5/6', '1 1/4', '3/4'],
        'Najpierw dzielenie 3/4 × 2/3 = 1/2, potem 1/2 + 1/2 = 1.', { mode: 'fill' });
    },
    function () { // T10 括號優先的分數混合運算
      // (2/3 + 1/6) ÷ 5/6 = (5/6) × (6/5) = 1
      return H.mkQ(1, 'Oblicz: (2/3 + 1/6) ÷ 5/6 = ?',
        '1', ['13/15', '25/36', '2'],
        'Najpierw w nawiasie 4/6 + 1/6 = 5/6, potem po podzieleniu przez 5/6 otrzymujemy 1.', { mode: 'fill' });
    },
    function () { // T11 已知長方形面積與長，求闊（分數除法）
      // 面積 3 又 3/4 m²，長 2 又 1/2 m -> 闊 = 15/4 × 2/5 = 3/2 = 1 又 1/2 m
      return H.mkQ(1, 'Prostokątny klomb ma pole 3 3/4 m² i długość 2 1/2 m. Jaka jest jego szerokość w metrach?',
        '1 1/2 m', ['1 1/4 m', '9 3/8 m', '2 m'],
        'Szerokość = pole ÷ długość = 15/4 ÷ 5/2 = 15/4 × 2/5 = 1 1/2 m.', { mode: 'word' });
    },
    function () { // T12 商的大小規律判斷（除以真分數商變大！）
      return H.mkQ(1, 'Wynik którego z poniższych działań jest [większy niż] 4/5?',
        '4/5 ÷ 2/3', ['4/5 × 2/3', '4/5 ÷ 3/2', '4/5 ÷ 1 1/4'],
        'Dzielenie przez ułamek właściwy mniejszy od 1 (2/3) to mnożenie przez odwrotność większą od 1 (3/2), więc iloraz jest większy od liczby wyjściowej!', { mode: 'mc' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 分數包含除法「餘下多少升」（切忌把分數商的小數／真分數部分當餘數！）
      // 2 升 ÷ 3/5 升 = 10/3 = 3 又 1/3 瓶 -> 最多 3 瓶，餘下 = 2 - 3 × 3/5 = 1/5 升（絕非 1/3 升！）
      return H.mkQ(2, H.pick(H.ADULTS) + ' 2 L soku rozlewamy do butelek po 3/5 L do pełna. Ile pełnych butelek można napełnić i ile litrów soku zostanie?',
        '3 butelki, zostanie 1/5 L', ['3 butelki, zostanie 1/3 L', '4 butelki, zostanie 0 L', '3 butelki, zostanie 2/5 L'],
        'Klasyczna pułapka! 2 ÷ 3/5 = 3 1/3 butelki — „1/3” oznacza 1/3 butelki, a nie 1/3 L! Rzeczywista reszta to 2 − 3 × 3/5 = 1/5 L (lub 1/3 × 3/5 = 1/5 L)!',
        { mode: 'mc', trap: 'Pułapka reszty przy dzieleniu ułamków (1/3 butelki ≠ 1/3 L)' });
    },
    function () { // T14 連除陷阱：a ÷ b ÷ c（兩個除數都要翻轉，絕不可先把後面相除！）
      // 3/4 ÷ 1/2 ÷ 3/2 = 3/4 × 2 × 2/3 = 1 (vs wrong 3/4 ÷ (1/2÷3/2) = 9/4)
      return H.mkQ(2, 'Oblicz: 3/4 ÷ 1/2 ÷ 3/2 = ? (skróć do ułamka nieskracalnego)',
        '1', ['2 i 1/4', '9/16', '1/2'],
        'Od lewej do prawej zamień oba dzielniki na odwrotności: 3/4 × 2/1 × 2/3 = 1 (dzielenie nie jest łączne, nie licz najpierw 1/2 ÷ 3/2!).',
        { mode: 'mc', trap: 'W kolejnym dzieleniu ułamków nie wolno łączyć dwóch ostatnich liczb' });
    },
    function () { // T15 逆向求原總數（已知幾分之幾對應多少，求全部）
      var part = H.pick([18, 24, 30, 36]);
      var tot = (part * 5) / 3;
      return H.mkQ(2, H.pick(H.NAMES) + ' Przeczytano 3/5 książki z opowiadaniami, co stanowi dokładnie ' + part + ' stron. Ile stron ma cała książka?',
        tot + ' str.', [H.fmt(H.rd(part * 3 / 5, 1)) + ' str.', (tot - part) + ' str.', (part + 20) + ' str.'],
        'Aby znaleźć całość na podstawie jej części, użyj dzielenia: ' + part + ' ÷ 3/5 = ' + part + ' × 5/3 = ' + tot + ' stron (nie mnóż bezpośrednio przez 3/5!).',
        { mode: 'fill', trap: 'Wyznaczanie całości na podstawie części ułamkowej' });
    },
    function () { // T16 「0 沒有倒數，1 的倒數是 1」（概念辨析）
      return H.mkQ(2, 'Które z poniższych stwierdzeń dotyczących odwrotności liczby jest 【BŁĘDNE】?',
        'Odwrotnością liczby 0 jest 0',
        ['Odwrotnością liczby 1 jest 1', 'Odwrotność ułamka właściwego jest zawsze większa niż 1', 'Iloczyn dwóch liczb wzajemnie odwrotnych jest zawsze równy 1'],
        'Żadna liczba pomnożona przez 0 nie da 1 (a mianownik nie może być równy 0), więc 0 nie ma odwrotności!',
        { mode: 'mc', trap: 'Liczba 0 nie ma odwrotności' });
    },
    function () { // T17 陷阱：問「平均每小時走幾公里」vs「走 1 公里要幾小時」（誰是被除數！）
      // 3/4 小時走了 3 公里 -> 每小時 = 3 ÷ 3/4 = 4 公里；走 1 公里 = 3/4 ÷ 3 = 1/4 小時
      return H.mkQ(2, H.pick(H.NAMES) + ' Przejście 3 km zajęło 3/4 godziny. Ile godzin zajmuje średnio 【przejście 1 km】?',
        '1/4 godziny', ['4 godziny', '2 1/4 godziny', '3/4 godziny'],
        'Przeczytaj uważnie pytanie – szukaną jednostką są „godziny”! Gdy szukasz godzin, „godziny” są dzielną: 3/4 ÷ 3 = 1/4 godziny (3 ÷ 3/4 = 4 oznacza prędkość 4 km na godzinę!).',
        { mode: 'mc', trap: 'Zadania na wartość jednostkową z ułamkami: rozróżnianie dzielnej i dzielnika' });
    },
    function () { // T18 忘記化簡或誤把被除數翻轉陷阱
      return H.mkQ(2, 'Które z poniższych przekształceń jest 【POPRAWNE】 przy obliczaniu „2/3 ÷ 4/5”?',
        '2/3 × 5/4', ['3/2 × 4/5', '3/2 × 5/4', '2/3 × 4/5'],
        'Zasada dzielenia ułamków: „pierwszy ułamek bez zmian, dzielenie zamień na mnożenie, drugi odwróć” – odwracamy tylko dzielnik 4/5 na 5/4.',
        { mode: 'mc', trap: 'Nie odwracaj dzielnej' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 已知「餘下數量」逆推原總量（除以 (1 − 3/8)！）
      var left = H.pick([25, 35, 45, 55]); // 餘下佔 5/8 -> 原 = left × 8 / 5
      var tot = (left * 8) / 5;
      return H.mkQ(3, 'Ekipa buduje ścieżkę rowerową. Wybudowano już 3/8 całej trasy, a zostało jeszcze ' + left + ' km. Jaka jest całkowita długość tej ścieżki rowerowej? (Zapisz działanie z nawiasami)',
        tot + ' km', [H.fmt(H.rd(left * 8 / 3, 1)) + ' km', (left + 15) + ' km', (tot - left) + ' km'],
        'Pozostałe ' + left + ' km odpowiada (1 − 3/8) = 5/8 całej długości; cała długość = ' + left + ' ÷ (1 − 3/8) = ' + tot + ' km.',
        { mode: 'word', trap: 'Obliczanie całości na podstawie pozostałej części' });
    },
    function () { // T20 複雜分數四則混合（括號＋先乘除後加減）
      // (3 又 1/2 - 1 又 3/4) ÷ 7/8 + 1/2 = (7/4 × 8/7) + 1/2 = 2 + 1/2 = 2 又 1/2
      return H.mkQ(3, 'Oblicz: (3 1/2 − 1 3/4) ÷ 7/8 + 1/2 = ? (skróć do ułamka nieskracalnego)',
        '2 1/2', ['2', '1 1/2', '3 1/2'],
        'W nawiasie: 3 2/4 − 1 3/4 = 1 3/4 = 7/4; następnie dzielenie: 7/4 × 8/7 = 2; na koniec dodaj 1/2 i otrzymasz 2 1/2.',
        { mode: 'word', trap: 'Odejmowanie liczb mieszanych z pożyczaniem + dzielenie przez odwrotność + dodawanie' });
    }
  ];

  // =========================================================================
  // 05. MATH-P5-05-DEC3：千分位認識與小數、分數互化（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-05-DEC3'] = [
    function () { // T01 認識千分位數位
      var d = H.ri(2, 9);
      return H.mkQ(1, 'W ułamku dziesiętnym „4.18 ' + d + '” jaką wartość ma cyfra „ ' + d + '”?',
        'części tysięczne', ['części setne', 'części dziesiętne', 'części dziesięciotysięczne'],
        'Pierwsza cyfra po kropce dziesiętnej to części dziesiętne, druga to części setne, a trzecia to części tysięczne.', { mode: 'fill' });
    },
    function () { // T02 千分位數字代表數值
      var d = H.ri(2, 9);
      return H.mkQ(1, 'W liczbie „7.05 ' + d + '” jaką wartość ma cyfra „ ' + d + '” jaką wartość oznacza?',
        '0.00' + d, ['0.0' + d, '0.' + d, String(d * 1000)],
        d + ' stoi na miejscu części tysięcznych, co oznacza ' + d + '/1000 = 0.00' + d + '。', { mode: 'mc' });
    },
    function () { // T03 三位小數讀法（小數部分逐字讀！）
      return H.mkQ(1, 'Jak poprawnie przeczytać ułamek dziesiętny „12.045”?',
        'dwanaście kropka zero cztery pięć', ['dwanaście kropka zero czterdzieści pięć', 'dwanaście kropka cztery pięć', 'jeden dwa kropka zero cztery pięć'],
        'Część całkowitą czytamy normalnie jako „dwanaście”, a cyfry po kropce musimy czytać pojedynczo jako „zero cztery pięć”, nie „czterdzieści pięć”.', { mode: 'mc' });
    },
    function () { // T04 常見分數化小數（分母 8：1/8=0.125, 3/8=0.375...）
      var n = H.pick([1, 3, 5, 7]);
      var dec = (n / 8).toFixed(3);
      return H.mkQ(1, 'Zamień ułamek ' + n + '/8 na ułamek dziesiętny:', dec,
        [(n / 8 + 0.05).toFixed(3), '0.' + n + '8', (n * 0.12).toFixed(2)],
        n + ' ÷ 8 = ' + dec + ' (warto zapamiętać: 1/8 = 0.125).', { mode: 'fill' });
    },
    function () { // T05 帶分數化小數
      var w = H.ri(2, 6), pair = H.pick([[3, 4, '75'], [3, 8, '375'], [7, 20, '35'], [9, 25, '36']]);
      var ans = w + '.' + pair[2];
      return H.mkQ(1, 'Zamień liczbę mieszaną ' + w + ' i ' + pair[0] + '/' + pair[1] + ' na ułamek dziesiętny:',
        ans, [w + '.' + pair[0] + pair[1], '0.' + pair[2], (w + 1) + '.' + pair[2]],
        'Część całkowita pozostaje bez zmian, zamień część ułamkową na ułamek dziesiętny i połącz, otrzymując ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 兩位小數化最簡分數
      var pair = H.pick([[0.24, '6/25'], [0.35, '7/20'], [0.45, '9/20'], [0.64, '16/25'], [0.85, '17/20']]);
      return H.mkQ(1, 'Zamień ułamek dziesiętny ' + pair[0] + ' na ułamek nieskracalny:', pair[1],
        [Math.round(pair[0] * 100) + '/100', '1/4', '3/5'],
        pair[0] + ' = ' + Math.round(pair[0] * 100) + '/100, po skróceniu do ułamka nieskracalnego otrzymujemy ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T07 三位小數化最簡分數（0.125 = 1/8 等）
      var pair = H.pick([[0.125, '1/8'], [0.375, '3/8'], [0.625, '5/8'], [0.875, '7/8'], [0.025, '1/40']]);
      return H.mkQ(1, 'Zamień ułamek dziesiętny ' + pair[0] + ' na ułamek nieskracalny:', pair[1],
        [Math.round(pair[0] * 1000) + '/1000', '1/4', '3/10'],
        'Podziel licznik i mianownik przez ich NWD, aby skrócić do ułamka nieskracalnego: ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T08 大於 1 的小數化最簡帶分數
      var w = H.ri(2, 5), pair = H.pick([[0.4, '2/5'], [0.75, '3/4'], [0.125, '1/8'], [0.6, '3/5']]);
      return H.mkQ(1, 'Zamień ułamek dziesiętny ' + (w + pair[0]) + ' na liczbę mieszaną w postaci nieskracalnej:',
        w + ' i ' + pair[1], [w + ' 1/2', (w + 1) + ' i ' + pair[1], pair[1]],
        'Część całkowitą zapisujemy jako ' + w + ', a część ułamkową ' + pair[0] + ' zamieniamy na ' + pair[1] + ', co razem daje ' + w + ' i ' + pair[1] + '。', { mode: 'fill' });
    },
    function () { // T09 三位小數加減法（對齊小數點）
      var a = 4.325, b = 1.875;
      return H.mkQ(1, 'Oblicz: 4.325 + 1.875 = ? (pomiń zbędne zera na końcu)',
        '6.2', ['6.200', '5.2', '6.19'],
        '4.325 + 1.875 = 6.200, po usunięciu zer na końcu zapisujemy 6.2.', { mode: 'fill' });
    },
    function () { // T10 毫升化升（三位小數表示）
      var ml = H.pick([350, 425, 680, 1250, 2075]);
      var ans = H.fmt(ml / 1000, 3);
      return H.mkQ(1, 'Rozłóż ' + ml + ' mL zamień na L (zapisz jako ułamek dziesiętny):',
        ans + ' L', [H.fmt(ml / 100, 2) + ' L', H.fmt(ml / 10, 1) + ' L', ml + ' L'],
        '1 L = 1000 mL: ' + ml + ' ÷ 1000 = ' + ans + ' L.', { mode: 'fill' });
    },
    function () { // T11 克化公斤（三位小數）
      var g = H.pick([250, 625, 1080, 3005]);
      var ans = H.fmt(g / 1000, 3);
      return H.mkQ(1, 'Torba jabłek waży ' + g + ' g. Ile to kilogramów? (Zapisz jako ułamek dziesiętny)',
        ans + ' kg', [H.fmt(g / 100, 2) + ' kg', (g * 1000) + ' kg', H.fmt(g / 10, 1) + ' kg'],
        g + ' ÷ 1000 = ' + ans + ' kg.', { mode: 'fill' });
    },
    function () { // T12 除不盡分數化小數取至兩位（例如 2/3 ≈ 0.67）
      var pair = H.pick([['2/3', '0.67', '0.66', '0.6', '0.7'], ['5/6', '0.83', '0.84', '0.8', '0.85'], ['4/7', '0.57', '0.58', '0.56', '0.6']]);
      return H.mkQ(1, 'Zamień ułamek ' + pair[0] + ' na ułamek dziesiętny (zaokrąglij do dwóch miejsc po kropce):',
        pair[1], [pair[2], pair[3], pair[4]], 'Dziel do trzeciego miejsca po kropce, a następnie zaokrąglij, otrzymując ' + pair[1] + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 小數比較大小（位數多 ≠ 數值大：0.4 > 0.399！）
      return H.mkQ(2, 'Uporządkuj następujące cztery ułamki dziesiętne od największego do najmniejszego (punkt tylko za pełną poprawną odpowiedź): 0.4, 0.399, 0.405, 0.049',
        '0.405 > 0.4 > 0.399 > 0.049',
        ['0.405 > 0.399 > 0.049 > 0.4', '0.399 > 0.405 > 0.049 > 0.4', '0.4 > 0.405 > 0.399 > 0.049'],
        'Dopisz zera do trzech miejsc po kropce i porównaj: 0.405 > 0.400 > 0.399 > 0.049 (nie myśl, że więcej cyfr oznacza większą liczbę!).',
        { mode: 'mc', trap: 'Więcej cyfr po kropce nie oznacza większej wartości' });
    },
    function () { // T14 分數與小數混合排序（全對才給分！）
      return H.mkQ(2, 'Uporządkuj liczby „3/8, 0.38, 2/5, 0.308” od najmniejszej do największej (punkt tylko za pełną poprawną odpowiedź):',
        '0.308 < 3/8 < 0.38 < 2/5',
        ['3/8 < 0.308 < 0.38 < 2/5', '0.308 < 0.38 < 3/8 < 2/5', '0.308 < 2/5 < 3/8 < 0.38'],
        'Zamień wszystkie na ułamki o trzech miejscach po kropce: 0.308 < 0.375 (3/8) < 0.380 < 0.400 (2/5).',
        { mode: 'mc', trap: 'Porządkowanie ułamków zwykłych i dziesiętnych (do trzech miejsc po kropce)' });
    },
    function () { // T15 近似值末尾的「0」不可刪去（例如 3.996 取至百分位 = 4.00！）
      return H.mkQ(2, 'Zaokrąglij ułamek dziesiętny „3.996” do 【części setnych】 (dwóch miejsc po kropce). Jaki jest poprawny zapis?',
        '4.00', ['4', '3.99', '3.90'],
        'Cyfra 6 na miejscu części tysięcznych powoduje zaokrąglenie w górę i przeniesienie aż do 4.00; dwa zera na końcu oznaczają dokładność do części setnych, więc musisz je zachować i zapisać 4.00!',
        { mode: 'mc', trap: 'Przy zaokrąglaniu należy zachować końcowe zera' });
    },
    function () { // T16 小數點退位減法（整數減三位小數：10 − 2.045）
      var ans = '7.955';
      return H.mkQ(2, 'Oblicz: 10 − 2.045 = ?',
        ans, ['8.045', '7.055', '8.955'],
        'Zapisz 10 jako 10.000 i odejmij z pożyczaniem: 10.000 − 2.045 = 7.955.',
        { mode: 'fill', trap: 'Odejmowanie ułamka dziesiętnego od liczby całkowitej (dopisanie zer i pożyczanie)' });
    },
    function () { // T17 複名數單位轉換陷阱（3 公斤 45 克 ＝ 3.045 公斤 ≠ 3.45 公斤！）
      var kg = H.ri(2, 6), g = H.pick([25, 45, 60, 85]);
      var ans = kg + '.0' + g;
      return H.mkQ(2, 'Zapisz słownie liczbę „ ' + kg + ' kg ' + g + ' g” jako kilogramy w zapisie dziesiętnym:',
        ans + ' kg', [kg + '.' + g + ' kg', (kg * 1000 + g) + ' kg', kg + '.00' + g + ' kg'],
        g + ' g = ' + g + '/1000 kg = 0.0 ' + g + ' kg, więc razem to ' + ans + ' kg (nie pomiń 0 na miejscu części dziesiętnych i nie napisz ' + kg + '.' + g + '!)。',
        { mode: 'mc', trap: 'Zamiana jednostek złożonych na ułamek dziesiętny – brak 0 w częściach dziesiętnych' });
    },
    function () { // T18 問「0.45 裡面有多少個 0.001（千分之一）」？
      var d = H.pick([0.35, 0.45, 0.62, 1.2]);
      var cnt = Math.round(d * 1000);
      return H.mkQ(2, 'Liczba dziesiętna « ' + d + '” mieści w sobie ile części tysięcznych (0.001)?',
        cnt + ' szt.', [Math.round(d * 100) + ' szt.', Math.round(d * 10) + ' szt.', '5 liczb'],
        d + ' ÷ 0.001 = ' + cnt + ' (nie patrz tylko na cyfrę części tysięcznych i nie odpowiadaj 0 ani 5!).',
        { mode: 'fill', trap: 'Łączna liczba części tysięcznych w liczbie' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 介乎兩數之間的無限多個小數（找三位小數）
      return H.mkQ(3, 'Która z poniższych liczb znajduje się pomiędzy „3/8” a „2/5”?',
        '0.385', ['0.37', '0.405', '0.35'],
        '3/8 = 0.375, 2/5 = 0.400, więc tylko 0.385 leży między 0.375 a 0.400.',
        { mode: 'mc', trap: 'Znajdowanie liczby między dwoma ułamkami poprzez zamianę na ułamki dziesiętne' });
    },
    function () { // T20 三位小數反推四捨五入至百分位後為 2.50 的最大與最小原數差
      return H.mkQ(3, 'Ułamek dziesiętny z trzema cyframi po kropce zaokrąglony do części setnych wynosi 2.50. Jaka jest różnica między jego największą a najmniejszą możliwą wartością?',
        '0.009', ['0.01', '0.005', '0.004'],
        'Największa wartość to 2.504, najmniejsza to 2.495, a różnica wynosi 2.504 − 2.495 = 0.009.',
        { mode: 'word', trap: 'Różnica między największą a najmniejszą wartością przy zaokrągleniu' });
    }
  ];

  // =========================================================================
  // 06. MATH-P5-06-DECSHIFT：小數乘除 10、100、1000（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-06-DECSHIFT'] = [
    function () { // T01 小數乘 10
      var a = H.pick([0.48, 3.25, 12.06, 0.075]);
      var ans = H.fmt(a * 10, 3);
      return H.mkQ(1, 'Oblicz: ' + a + ' × 10 = ?', ans, [H.fmt(a * 100, 3), H.fmt(a / 10, 4), String(a)],
        'Mnożenie przez 10 przesuwa kropkę dziesiętną o 1 miejsce w prawo, co daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T02 小數乘 100
      var a = H.pick([0.085, 2.4, 1.07, 0.63]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(1, 'Oblicz: ' + a + ' × 100 = ?', ans, [H.fmt(a * 10, 3), H.fmt(a * 1000, 1), H.fmt(a / 100, 4)],
        'Mnożenie przez 100 przesuwa kropkę dziesiętną o 2 miejsca w prawo (w razie potrzeby dopisz 0), co daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T03 小數乘 1000
      var a = H.pick([0.04, 1.25, 0.308, 4.5]);
      var ans = H.fmt(a * 1000, 1);
      return H.mkQ(1, 'Oblicz: ' + a + ' × 1000 = ?', ans, [H.fmt(a * 100, 2), H.fmt(a * 10, 3), H.fmt(a * 10000, 1)],
        'Mnożenie przez 1000 przesuwa kropkę dziesiętną o 3 miejsca w prawo (w razie potrzeby dopisz 0), co daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T04 小數除以 10
      var a = H.pick([4.6, 0.85, 32.4, 105]);
      var ans = H.fmt(a / 10, 3);
      return H.mkQ(1, 'Oblicz: ' + a + ' ÷ 10 = ?', ans, [H.fmt(a * 10, 2), H.fmt(a / 100, 4), String(a)],
        'Dzielenie przez 10 przesuwa kropkę dziesiętną o 1 miejsce w lewo, co daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T05 小數除以 100
      var a = H.pick([6.5, 48, 0.9, 125.4]);
      var ans = H.fmt(a / 100, 4);
      return H.mkQ(1, 'Oblicz: ' + a + ' ÷ 100 = ?', ans, [H.fmt(a / 10, 3), H.fmt(a / 1000, 5), H.fmt(a * 100, 1)],
        'Dzielenie przez 100 przesuwa kropkę dziesiętną o 2 miejsca w lewo (z przodu dopisz 0 w razie potrzeby), co daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T06 小數除以 1000
      var a = H.pick([75, 420, 8.5, 1650]);
      var ans = H.fmt(a / 1000, 4);
      return H.mkQ(1, 'Oblicz: ' + a + ' ÷ 1000 = ?', ans, [H.fmt(a / 100, 3), H.fmt(a / 10, 2), H.fmt(a * 1000, 1)],
        'Dzielenie przez 1000 przesuwa kropkę dziesiętną o 3 miejsca w lewo, co daje ' + ans + '。', { mode: 'fill' });
    },
    function () { // T07 單位換算：米化厘米（× 100）
      var m = H.pick([1.45, 0.08, 3.6, 2.05]);
      var ans = H.fmt(m * 100, 1);
      return H.mkQ(1, m + ' m = ile cm?', ans + ' cm',
        [H.fmt(m * 10, 2) + ' cm', H.fmt(m * 1000, 1) + ' cm', H.fmt(m / 100, 4) + ' cm'],
        '1 m = 100 cm, zamieniając większą jednostkę na mniejszą, mnożymy przez 100: ' + m + ' × 100 = ' + ans + ' cm.', { mode: 'fill' });
    },
    function () { // T08 單位換算：厘米化米（÷ 100）
      var cm = H.pick([45, 8, 136, 205]);
      var ans = H.fmt(cm / 100, 2);
      return H.mkQ(1, cm + ' cm = ile m?', ans + ' m',
        [H.fmt(cm / 10, 1) + ' m', H.fmt(cm / 1000, 3) + ' m', (cm * 100) + ' m'],
        'Zamieniając mniejszą jednostkę na większą, dzielimy przez 100: ' + cm + ' ÷ 100 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T09 單位換算：公里化米（× 1000）
      var km = H.pick([0.65, 2.08, 4.5, 0.09]);
      var ans = H.fmt(km * 1000, 1);
      return H.mkQ(1, 'Szlak turystyczny ma długość ' + km + ' km. Ile to metrów?', ans + ' m',
        [H.fmt(km * 100, 1) + ' m', H.fmt(km * 10, 2) + ' m', H.fmt(km / 1000, 5) + ' m'],
        '1 km = 1000 m: ' + km + ' × 1000 = ' + ans + ' m.', { mode: 'fill' });
    },
    function () { // T10 100 張影印紙總厚求 1 張厚（÷ 100）
      var thick = H.pick([1.2, 0.9, 1.5, 0.8]); // cm -> 1張 mm or cm
      var ans = H.fmt(thick / 100, 4);
      return H.mkQ(1, 'Stos 100 jednakowych kartek papieru ma grubość ' + thick + ' cm. Jaka jest grubość 1 kartki w cm?',
        ans + ' cm', [H.fmt(thick / 10, 3) + ' cm', H.fmt(thick * 100, 1) + ' cm', H.fmt(thick / 1000, 5) + ' cm'],
        thick + ' ÷ 100 = ' + ans + ' cm。', { mode: 'fill' });
    },
    function () { // T11 填乘數／除數（3.45 × □ = 345）
      return H.mkQ(1, 'Uzupełnij brakującą liczbę: 0.72 × □ = 720. Jaką liczbę oznacza □?',
        '1000', ['100', '10', '10000'],
        'Aby z 0.72 otrzymać 720, kropka dziesiętna przesuwa się o 3 miejsca w prawo, więc mnożymy przez 1000.', { mode: 'fill' });
    },
    function () { // T12 買 100 件小文具總價
      var p = H.pick([2.5, 3.8, 4.2, 0.65]);
      var ans = H.money(p * 100);
      return H.mkQ(1, 'Każda teczka kosztuje ' + H.money(p) + '. Ile zapłaci szkoła za zamówienie 100 sztuk?',
        ans, [H.money(p * 10), H.money(p * 1000), H.money(p + 100)],
        p + ' × 100 = ' + ans + '。', { mode: 'fill' });
    },

    // --- Stage 2: 6 種港式審題陷阱 ---
    function () { // T13 乘以 0.1 / 0.01 等同除以 10 / 100（方向極易搞反！）
      var a = H.pick([36.5, 4.8, 125, 0.7]);
      var ans = H.fmt(a * 0.01, 4);
      return H.mkQ(2, 'Oblicz: ' + a + ' × 0.01 = ?', ans,
        [H.fmt(a * 100, 1), H.fmt(a * 0.1, 3), H.fmt(a * 0.001, 5)],
        'Pułapka: mnożenie przez 0.01 (czyli 1/100) zmniejsza liczbę – kropka dziesiętna przesuwa się o 2 miejsca w 【LEWO】, co daje ' + ans + ' (nie przesuwaj w prawo tylko dlatego, że widzisz znak mnożenia!).',
        { mode: 'mc', trap: 'Mnożenie przez 0.01: przesunięcie kropki o 2 miejsca w lewo' });
    },
    function () { // T14 除以 0.1 / 0.01 等同乘以 10 / 100（反向右移！）
      var a = H.pick([2.45, 0.38, 6.4, 0.09]);
      var ans = H.fmt(a * 100, 2);
      return H.mkQ(2, 'Oblicz: ' + a + ' ÷ 0.01 = ?', ans,
        [H.fmt(a / 100, 4), H.fmt(a * 10, 3), H.fmt(a * 1000, 1)],
        'Pułapka: dzielenie przez 0.01 to to samo co mnożenie przez 100 – kropka dziesiętna przesuwa się o 2 miejsca w 【PRAWO】, co daje ' + ans + '!',
        { mode: 'mc', trap: 'Dzielenie przez 0.01: przesunięcie kropki o 2 miejsca w prawo' });
    },
    function () { // T15 連續移位：先乘 100 再除以 1000
      var a = H.pick([4.56, 12.8, 0.75]);
      var ans = H.fmt(a / 10, 4);
      return H.mkQ(2, 'Rozłóż ' + a + ' najpierw pomnożymy przez 100, a potem podzielimy przez 1000, jaką liczbę otrzymamy na końcu?',
        ans, [H.fmt(a * 10, 3), H.fmt(a / 100, 4), String(a)],
        'Przesunięcie o 2 miejsca w prawo i 3 miejsca w lewo = łącznie o 1 miejsce w lewo, co daje ' + ans + '。',
        { mode: 'fill', trap: 'Kolejne przesunięcia kropki dziesiętnej (wynik końcowy)' });
    },
    function () { // T16 「元」與「角／分」或「米」與「毫米」跨兩級換算（× 1000）
      var m = H.pick([0.05, 0.24, 1.3]);
      var ans = H.fmt(m * 1000, 1);
      return H.mkQ(2, 'Rozłóż ' + m + ' m zamień na 【milimetry (mm)】:', ans + ' mm',
        [H.fmt(m * 100, 1) + ' mm', H.fmt(m * 10, 2) + ' mm', H.fmt(m / 1000, 5) + ' mm'],
        '1 m = 100 cm = 1000 mm! ' + m + ' × 1000 = ' + ans + ' mm (nie mnóż tylko przez 100!).',
        { mode: 'fill', trap: 'Zamiana metrów na milimetry wymaga mnożenia przez 1000' });
    },
    function () { // T17 面積單位換算陷阱（1 m² = 10000 cm²，不是 100 cm²！！）
      var m2 = H.pick([0.35, 1.2, 2.5]);
      var ans = Math.round(m2 * 10000);
      return H.mkQ(2, 'Zamień pole powierzchni ' + m2 + ' m² na cm²:',
        ans + ' cm²', [H.fmt(m2 * 100) + ' cm²', H.fmt(m2 * 1000) + ' cm²', H.fmt(m2 / 100, 4) + ' cm²'],
        'Przelicznik pola to 100 × 100 = 10000! ' + m2 + ' × 10000 = ' + ans + ' cm² (nie mnóż przez 100!).',
        { mode: 'mc', trap: '1 m² = 10000 cm² (nie 100)' });
    },
    function () { // T18 除以 20 / 500 巧算轉化（÷ 500 = × 2 ÷ 1000）
      var a = H.pick([35, 45, 65, 85]);
      var ans = H.fmt(a / 500, 3);
      return H.mkQ(2, 'Oblicz: ' + a + ' ÷ 500 = ?', ans,
        [H.fmt(a / 50, 2), H.fmt(a / 5000, 4), H.fmt(a * 2 / 100, 2)],
        'Pomnóż licznik i mianownik przez 2: (' + a + ' × 2) ÷ 1000 = ' + (a * 2) + ' ÷ 1000 = ' + ans + '。',
        { mode: 'fill', trap: 'Zamiana dzielenia przez 500 na dzielenie przez 1000' });
    },

    // --- Stage 3: 2 種高階挑戰 ---
    function () { // T19 小數點移位差倍問題（向右移一位比原數多 10.8，求原數！）
      var orig = H.pick([1.2, 1.5, 2.4, 3.6]);
      var diff = H.rd(orig * 9, 1);
      return H.mkQ(3, 'Po przesunięciu kropki dziesiętnej w pewnej liczbie o jedno miejsce w prawo nowa liczba jest większa od pierwotnej o ' + H.fmt(diff) + '. Jaka była pierwotna liczba?',
        H.fmt(orig), [H.fmt(H.rd(diff / 10, 2)), H.fmt(H.rd(orig * 10, 1)), H.fmt(H.rd(diff / 11, 2))],
        'Przesunięcie kropki o 1 miejsce w prawo zwiększa liczbę 10-krotnie, czyli różnica to (10 − 1) = 9 razy tyle co pierwotna liczba! Pierwotna liczba = ' + H.fmt(diff) + ' ÷ 9 = ' + H.fmt(orig) + '。',
        { mode: 'word', trap: 'Przesunięcie kropki o 1 miejsce w prawo – zadanie na różnicę (÷ 9)' });
    },
    function () { // T20 小數點向左移一位與原數之和求原數（÷ 11！）
      var orig = H.pick([12, 23, 35, 46]);
      var sum = H.rd(orig * 1.1, 1);
      return H.mkQ(3, 'Po przesunięciu kropki dziesiętnej w pewnej liczbie o jedno miejsce w lewo suma nowej i pierwotnej liczby wynosi ' + H.fmt(sum) + '. Jaka była pierwotna liczba?',
        String(orig), [H.fmt(orig / 10, 1), H.fmt(H.rd(sum / 10, 2)), String(orig + 1)],
        'Przyjmijmy, że nowa liczba to 1 część, a pierwotna to 10 części – razem 11 części! Nowa liczba = ' + H.fmt(sum) + ' ÷ 11 = ' + H.fmt(orig / 10, 1) + ', pierwotna liczba = ' + orig + '。',
        { mode: 'word', trap: 'Przesunięcie kropki o 1 miejsce w lewo – zadanie na sumę (÷ 11)' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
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
      return H.mkQ(1, 'Oblicz: ' + H.fmt(a / 10, 1) + ' × ' + k + ' =',
        H.fmt(v, 1), [H.fmt(v * 10, 0), H.fmt(v / 10, 2), H.fmt(H.rd(v + k * 0.1, 1), 1)],
        'Najpierw pomnóż liczby całkowite ' + a + ' × ' + k + ' = ' + (a * k) + ', iloczyn ma 1 miejsce po kropce, co daje ' + H.fmt(v, 1) + '。', { mode: 'fill' });
    },
    function () { // T02 兩位小數 × 整數
      var a = H.ri(105, 395);
      if (a % 5 === 0) a += 2;
      var k = H.ri(3, 7);
      var v = H.rd((a / 100) * k, 2);
      return H.mkQ(1, 'Oblicz: ' + (a / 100).toFixed(2) + ' × ' + k + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.1, 2), 2)],
        'Najpierw oblicz ' + a + ' × ' + k + ' = ' + (a * k) + ', a następnie odlicz 2 miejsca od prawej i postaw kropkę, otrzymując ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T03 一位小數 × 一位小數
      var a = H.ri(11, 49), b = H.ri(12, 39);
      if (a % 10 === 0) a += 3;
      if (b % 10 === 0) b += 4;
      if ((a * b) % 10 === 0) b += 1;
      var v = H.rd((a / 10) * (b / 10), 2);
      return H.mkQ(1, 'Oblicz: ' + H.fmt(a / 10, 1) + ' × ' + H.fmt(b / 10, 1) + ' =',
        H.fmt(v, 2), [H.fmt(v * 10, 1), H.fmt(v / 10, 3), H.fmt(H.rd(v + 0.2, 2), 2)],
        'Oba czynniki mają po 1 miejscu po kropce, więc iloczyn ma 1 + 1 = 2 miejsca po kropce: ' + a + ' × ' + b + ' = ' + (a * b) + ' → ' + H.fmt(v, 2) + '。', { mode: 'fill' });
    },
    function () { // T04 判斷積的小數位數（末尾無 0）
      var a = H.pick([1.23, 2.47, 3.19, 4.37]), b = H.pick([0.3, 1.7, 2.9]);
      return H.mkQ(1, 'Bez obliczania dokładnego wyniku określ, ile miejsc po kropce będzie miał iloczyn „ ' + a + ' × ' + b + '”?',
        '3 miejsca po kropce', ['2 miejsca po kropce', '4 miejsca po kropce', '1 miejsce po kropce'],
        a + ' ma 2 miejsca po przecinku, ' + b + ' ma 1 miejsce po przecinku, a iloczyn ostatnich cyfr nie jest równy 0, więc iloczyn ma 2 + 1 = 3 miejsca po przecinku.', { mode: 'mc' });
    },
    function () { // T05 已知整數積反推小數積
      var a = H.pick([23, 34, 46, 57]), b = H.pick([17, 19, 28, 39]);
      var prod = a * b;
      var ans = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Wiadomo, że ' + a + ' × ' + b + ' = ' + prod + ', bez obliczeń pisemnych zapisz od razu wynik ' + H.fmt(a / 10, 1) + ' × ' + (b / 100).toFixed(2) + ' :',
        H.fmt(ans, 3), [H.fmt(ans * 10, 2), H.fmt(ans * 100, 1), H.fmt(ans / 10, 4)],
        'Oba czynniki mają łącznie 1 + 2 = 3 miejsca po przecinku, więc w liczbie ' + prod + ' przesuwamy przecinek o 3 miejsca w lewo i otrzymujemy ' + H.fmt(ans, 3) + '。', { mode: 'fill' });
    },
    function () { // T06 購物總價（單價小數 × 數量）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var price = H.pick([4.5, 6.8, 8.4, 12.6, 15.5]);
      var qty = H.ri(3, 7);
      var tot = H.rd(price * qty, 1);
      return H.mkQ(1, name + ' Kupiono ' + qty + ' szt. ' + item + ', każda w cenie ' + price.toFixed(1) + ' dol. Ile dolarów trzeba zapłacić razem?',
        H.money(tot), [H.money(tot * 10), H.money(H.rd(tot - price, 1)), H.money(H.rd(tot + price, 1))],
        price.toFixed(1) + ' × ' + qty + ' = ' + H.fmt(tot, 1) + ' zł.', { mode: 'fill' });
    },
    function () { // T07 純小數相乘（前位補 0）
      var a = H.pick([2, 3, 4, 6, 7]), b = H.pick([3, 4, 7, 8]);
      if ((a * b) % 10 === 0) b = 7;
      var v = H.rd((a / 10) * (b / 100), 3);
      return H.mkQ(1, 'Oblicz: 0. ' + a + ' × 0.0' + b + ' =',
        H.fmt(v, 3), [H.fmt(v * 10, 2), H.fmt(v * 100, 1), H.fmt(v / 10, 4)],
        a + ' × ' + b + ' = ' + (a * b) + ', iloczyn powinien mieć 1 + 2 = 3 miejsca po przecinku; brakujące miejsca z przodu uzupełniamy zerem, otrzymując ' + H.fmt(v, 3) + '。', { mode: 'fill' });
    },
    function () { // T08 長方形面積（小數邊長）
      var L = H.pick([3.5, 4.2, 5.4, 6.5]), W = H.pick([2.4, 1.8, 3.2, 2.6]);
      var area = H.rd(L * W, 2);
      return H.mkQ(1, 'Prostokątna kartka ma długość ' + L + ' cm i szerokość ' + W + ' cm. Ile cm² wynosi jej pole?',
        H.fmt(area, 2) + ' cm²', [H.fmt(H.rd((L + W) * 2, 1), 1) + ' cm²', H.fmt(H.rd(area * 10, 1), 1) + ' cm²', H.fmt(H.rd(area / 2, 2), 2) + ' cm²'],
        'Pole prostokąta = długość × szerokość = ' + L + ' × ' + W + ' = ' + H.fmt(area, 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 積與原數的大小比較（乘以小於 1 或大於 1）
      var a = H.pick([3.8, 5.6, 7.4, 9.2]), b = H.pick([0.65, 0.82, 0.49]);
      return H.mkQ(1, 'Bez wykonywania obliczeń wskaż, iloczyn którego z poniższych działań jest mniejszy od ' + a + '"?',
        a + ' × ' + b, [a + ' × 1.05', a + ' × 1.2', a + ' × 1'],
        'Gdy liczbę dodatnią mnożymy przez ułamek dziesiętny mniejszy od 1 (' + b + '), iloczyn będzie mniejszy od pierwotnej liczby.', { mode: 'mc' });
    },
    function () { // T10 積取近似值至十分位
      var a = H.pick([2.34, 3.17, 4.28, 1.86]), b = H.pick([1.4, 2.3, 1.7]);
      var exact = H.rd(a * b, 3);
      var ans = H.rd(exact, 1);
      return H.mkQ(1, 'Oblicz ' + a + ' × ' + b + ' i zaokrąglij wynik do części dziesiątych:',
        ans.toFixed(1), [H.rd(exact, 2).toFixed(2), H.rd(ans + 0.1, 1).toFixed(1), H.rd(ans - 0.1, 1).toFixed(1)],
        'Dokładny iloczyn to ' + exact + ', patrząc na cyfrę części setnych zaokrąglamy do części dziesiątych i otrzymujemy ' + ans.toFixed(1) + '。', { mode: 'fill' });
    },
    function () { // T11 估算小數乘法
      var a = H.pick([4.92, 6.08, 7.95, 8.12]), b = H.pick([3.04, 4.96, 5.02]);
      var est = Math.round(a) * Math.round(b);
      return H.mkQ(1, 'Która z poniższych liczb jest najbliższa wynikowi szacowania „ ' + a + ' × ' + b + '”?',
        String(est), [String(est + 10), String(Math.max(1, est - 10)), String(est * 10)],
        'Rozłóż ' + a + ' ≈ ' + Math.round(a) + ', ' + b + ' ≈ ' + Math.round(b) + ', szacowany iloczyn to około ' + Math.round(a) + ' × ' + Math.round(b) + ' = ' + est + '。', { mode: 'mc' });
    },
    function () { // T12 簡便計算（0.25 × 4 / 0.125 × 8）
      var pack = H.pick([
        ['0.25 × ' + H.pick([3.7, 5.3, 7.9]) + ' × 4', 1],
        ['0.125 × ' + H.pick([4.6, 6.2, 8.4]) + ' × 8', 1]
      ]);
      var mid = parseFloat(pack[0].split('×')[1].trim());
      return H.mkQ(1, 'Oblicz sprytnie, korzystając z przemienności mnożenia: ' + pack[0] + ' =',
        H.fmt(mid, 1), [H.fmt(mid * 10, 0), H.fmt(H.rd(mid / 2, 2), 2), H.fmt(H.rd(mid * 2, 1), 1)],
        'Najpierw połącz w pełną całość (0.25 × 4 = 1 lub 0.125 × 8 = 1), a potem pomnóż przez ' + mid + ', otrzymując ' + H.fmt(mid, 1) + '。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 末尾出現 0 化簡後的實際小數位數
      var pack = H.pick([
        [1.25, 0.4, '0.5', '1 miejsce po kropce'],
        [2.5, 0.4, '1', '0 miejsc po przecinku (liczba całkowita)'],
        [0.16, 0.25, '0.04', '2 miejsca po kropce']
      ]);
      return H.mkQ(2, 'Oblicz „ ' + pack[0] + ' × ' + pack[1] + '” — po usunięciu zbędnych zer na końcu jaki jest najprostszy wynik?',
        pack[2], [pack[2] + '00', H.fmt(parseFloat(pack[2]) * 10, 2), H.fmt(parseFloat(pack[2]) / 10, 3)],
        pack[0] + ' × ' + pack[1] + ' daje na końcu 0; po usunięciu zbędnych zer końcowych otrzymujemy ' + pack[2] + '(' + pack[3] + ')。', { mode: 'fill', trap: 'Liczba miejsc po przecinku po skreśleniu zer końcowych' });
    },
    function () { // T14 [陷阱] 付款找回（含混合購物）
      var name = H.pick(H.NAMES), s = H.pick(H.ITEMS_SNACK);
      var p = H.pick([6.8, 7.5, 8.6, 9.4]);
      var q = H.ri(3, 5);
      var paid = 50;
      var change = H.rd(paid - p * q, 1);
      return H.mkQ(2, name + ' Kupiono ' + q + ' opakowań ' + s + ', każda paczka kosztuje ' + p.toFixed(1) + ' zł. Zapłaciła banknotem 50 zł. Ile zł reszty powinna otrzymać?',
        H.money(change), [H.money(H.rd(p * q, 1)), H.money(H.rd(change + 1, 1)), H.money(H.rd(change - 1, 1))],
        'Łączna cena = ' + p.toFixed(1) + ' × ' + q + ' = ' + H.fmt(p * q, 1) + ' zł; reszta = 50 - ' + H.fmt(p * q, 1) + ' = ' + H.fmt(change, 1) + ' zł (nie podawaj samej kwoty do zapłaty!).',
        { mode: 'fill', trap: 'Brak odjęcia kwoty zakupu przy liczeniu reszty' });
    },
    function () { // T15 [陷阱] 隱藏數量「半打 / 一打」× 小數單價
      var adult = H.pick(H.ADULTS), snack = H.pick(['babeczka', 'bułka', 'sok', 'jabłko']);
      var unitP = H.pick([4.5, 5.5, 6.5, 7.5]);
      var isDozen = H.ri(0, 1) === 1;
      var cnt = isDozen ? 12 : 6;
      var lbl = isDozen ? 'tuzin' : 'pół tuzina';
      var ans = H.rd(unitP * cnt, 1);
      return H.mkQ(2, adult + ' kupuje w sklepie „ ' + lbl + '"' + snack + ', każdy po ' + unitP.toFixed(1) + ' dol. Ile dolarów trzeba zapłacić razem?',
        H.money(ans), [H.money(H.rd(unitP * (isDozen ? 6 : 12), 1)), H.money(H.rd(unitP * 10, 1)), H.money(H.rd(ans + unitP, 1))],
        lbl + ' czyli ' + cnt + ' szt., do zapłaty: ' + unitP.toFixed(1) + ' × ' + cnt + ' = ' + H.fmt(ans, 1) + ' zł.',
        { mode: 'fill', trap: 'Ukryta liczba (tuzin / pół tuzina)' });
    },
    function () { // T16 [陷阱] 單位換算混用（米/厘米 或 升/毫升）
      var lenM = H.pick([1.25, 1.45, 2.35, 1.85]);
      var n = H.ri(3, 6);
      var cmAns = Math.round(lenM * n * 100);
      return H.mkQ(2, 'Wstążka ma długość ' + lenM + ' m; na 1 kokardkę potrzeba jednej wstążki. Na ' + n + ' kokardek ile «cm» wstążki potrzeba łącznie?',
        cmAns + ' cm', [H.fmt(H.rd(lenM * n, 2), 2) + ' cm', (cmAns / 10) + ' cm', (cmAns * 10) + ' cm'],
        'Najpierw obliczamy łączną długość: ' + lenM + ' × ' + n + ' = ' + H.fmt(H.rd(lenM * n, 2), 2) + ' m = ' + cmAns + ' cm (uwaga: pytanie jest o centymetry!).',
        { mode: 'fill', trap: 'Zamiana jednostek: metry na centymetry' });
    },
    function () { // T17 [陷阱] 小數乘法分配律逆用（a×c + b×c）
      var c = H.pick([3.6, 4.8, 6.4, 7.5]);
      var a = H.pick([2.7, 3.4, 4.3, 6.2]);
      var b = H.rd(10 - a, 1);
      var ans = H.rd(c * 10, 1);
      return H.mkQ(2, 'Sprytne liczenie: ' + c + ' × ' + a + ' + ' + c + ' × ' + b + ' =',
        H.fmt(ans, 1), [H.fmt(H.rd(c * 20, 1), 1), H.fmt(c, 1), H.fmt(H.rd(ans + c, 1), 1)],
        'Wyłącz wspólny czynnik ' + c + '：' + c + ' × (' + a + ' + ' + b + ') = ' + c + ' × 10 = ' + H.fmt(ans, 1) + '。',
        { mode: 'fill', trap: 'Ułatwianie obliczeń za pomocą rozdzielności mnożenia' });
    },
    function () { // T18 [陷阱] 價格含多餘資訊干擾
      var name = H.pick(H.NAMES);
      var pApple = H.pick([4.8, 5.4, 6.2]), pChoc = H.pick([12.5, 15.8]);
      var kg = H.pick([1.5, 2.5]);
      var ans = H.rd(pApple * kg, 2);
      return H.mkQ(2, 'W sklepie owocowym jabłka kosztują ' + pApple.toFixed(1) + ' zł za kg, a w sklepie obok pudełko czekoladek kosztuje ' + pChoc.toFixed(1) + ' zł. ' + name + ' kupuje tylko ' + kg + ' kg jabłek. Ile zł musi zapłacić?',
        H.money(ans), [H.money(H.rd(ans + pChoc, 2)), H.money(H.rd(pChoc * kg, 2)), H.money(H.rd(pApple + kg, 2))],
        'Cena czekoladek to informacja zbędna; łączna cena jabłek = ' + pApple.toFixed(1) + ' × ' + kg + ' = ' + H.fmt(ans, 2) + ' zł.',
        { mode: 'fill', trap: 'Zbędna informacja w treści zadania' });
    },
    function () { // T19 [高階] 分段收費 / 套餐與散買比較（列式應用題）
      var name = H.pick(H.NAMES);
      var p1 = H.pick([14.5, 16.5, 18.5]), p2 = H.pick([8.4, 9.6, 10.8]);
      var n1 = 2, n2 = 3;
      var tot = H.rd(p1 * n1 + p2 * n2, 1);
      var paid = 100;
      var change = H.rd(paid - tot, 1);
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) ' + name + ' kupuje w księgarni ' + n1 + ' książek z opowiadaniami (po ' + p1.toFixed(1) + ' zł za sztukę) oraz ' + n2 + ' zeszytów ćwiczeń (po ' + p2.toFixed(1) + ' zł za sztukę). Płaci 100 zł. Ile zł reszty otrzyma? (Zapisz działanie z użyciem nawiasów)',
        H.money(change), [H.money(tot), H.money(H.rd(change + p2, 1)), H.money(H.rd(change - p2, 1))],
        'Zapis: 100 - (' + p1.toFixed(1) + ' × ' + n1 + ' + ' + p2.toFixed(1) + ' × ' + n2 + ') = 100 − (' + H.fmt(p1 * n1, 1) + ' + ' + H.fmt(p2 * n2, 1) + ') = 100 − ' + H.fmt(tot, 1) + ' = ' + H.fmt(change, 1) + ' zł.',
        { mode: 'word', trap: 'Mnożenie ułamków dziesiętnych i obliczanie reszty z nawiasami' });
    },
    function () { // T20 [高階] 的士／停車分段收費小數應用題
      var base = 29, extraRate = 1.9;
      var totalKm = H.pick([5, 6, 7]);
      var extraKm = totalKm - 2;
      var extraHalf = extraKm * 5; // 每 0.2 km 一跳
      var fare = H.rd(base + extraHalf * extraRate, 1);
      return H.mkQ(3, '(Zadanie z treścią) Taksówka za pierwsze 2 km pobiera 29 zł, a za każde kolejne 0.2 km (niepełne 0.2 km liczy się jako pełne 0.2 km) dolicza 1.9 zł. Pan Nowak przejechał dokładnie ' + totalKm + ' km. Ile zł musi zapłacić za kurs?',
        H.money(fare), [H.money(H.rd(base + extraKm * extraRate, 1)), H.money(H.rd(base + totalKm * 5 * extraRate, 1)), H.money(H.rd(fare + 1.9, 1))],
        'Dodatkowy dystans = ' + totalKm + ' − 2 = ' + extraKm + ' km, co daje ' + extraKm + ' ÷ 0.2 = ' + extraHalf + ' odcinków taryfowych; opłata = 29 + ' + extraHalf + ' × 1.9 = 29 + ' + H.fmt(extraHalf * extraRate, 1) + ' = ' + H.fmt(fare, 1) + ' zł.',
        { mode: 'word', trap: 'Taryfa odcinkowa — należy odjąć dystans pierwszego odcinka' });
    }
  ];

  // =========================================================================
  // 08. MATH-P5-08-ALGEXPR：代數符號與代數式（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-08-ALGEXPR'] = [
    function () { // T01 省略乘號標準寫法
      var k = H.ri(3, 9), v = H.pick(['a', 'b', 'm', 'x', 'y']);
      return H.mkQ(1, 'Zapisz w najprostszej postaci wyrażenie algebraiczne: „ ' + v + ' × ' + k + '": ',
        k + v, [v + k, k + '+' + v, v + '×' + k],
        'W wyrażeniu algebraicznym liczbę zapisujemy przed literą i pomijamy znak mnożenia «×», pisząc ' + k + v + '。', { mode: 'mc' });
    },
    function () { // T02 除以整數改寫成分數形式
      var k = H.ri(3, 8), v = H.pick(['a', 'n', 'p', 'x']);
      return H.mkQ(1, 'Zapisz za pomocą wyrażenia algebraicznego: „ ' + v + ' cukierków podzielono po równo między ' + k + ' uczniów — ile sztuk dostanie każdy?”:',
        v + '/' + k, [k + '/' + v, k + v, v + '−' + k],
        'Dzielenie w wyrażeniach algebraicznych zapisujemy zwykle w postaci ułamka: ' + v + ' ÷ ' + k + ' = ' + v + '/' + k + '。', { mode: 'mc' });
    },
    function () { // T03 加法代數式（比某數多）
      var p = H.pickTwo(H.NAMES), d = H.ri(4, 15), v = H.pick(['x', 'y', 'a']);
      return H.mkQ(1, p[0] + ' Mamy ' + v + ' zł, ' + p[1] + ' jest wyższy(-a) niż ' + p[0] + ' więcej o ' + d + ' zł. ' + p[1] + ' ile ma złotych?',
        v + ' + ' + d, [v + ' − ' + d, d + v, d + ' − ' + v],
        'od ' + v + ' jest większe o ' + d + ', zapisujemy jako ' + v + ' + ' + d + '。', { mode: 'mc' });
    },
    function () { // T04 減法代數式（原有減去用去）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SNACK);
      var tot = H.ri(20, 50), v = H.pick(['m', 'k', 'n']);
      return H.mkQ(1, name + ' miała na początku ' + tot + ' szt. ' + item + ', po zjedzeniu ' + v + ' sztuk ile sztuk zostało?',
        tot + ' − ' + v, [v + ' − ' + tot, tot + ' + ' + v, tot + v],
        'Pozostała liczba = liczba początkowa - zjedzone = ' + tot + ' − ' + v + ' (nie odwracaj kolejności na ' + v + ' − ' + tot + ')。', { mode: 'mc' });
    },
    function () { // T05 乘法代數式（單價 × 數量）
      var item = H.pick(H.ITEMS_STATIONERY), p = H.ri(6, 18), v = H.pick(['n', 'p', 'x']);
      return H.mkQ(1, 'Cena 1 szt.: ' + item + ' kosztuje ' + p + ' zł; przy zakupie ' + v + ' szt. ile zł trzeba zapłacić?',
        p + v, [p + ' + ' + v, v + '/' + p, p + ' − ' + v],
        'Łączna cena = cena jednostkowa × liczba sztuk = ' + p + ' × ' + v + ' = ' + p + v + ' zł.', { mode: 'mc' });
    },
    function () { // T06 兩步代數式（乘加）
      var k = H.ri(2, 6), b = H.ri(3, 12), v = H.pick(['a', 'x', 'y']);
      return H.mkQ(1, '"' + v + ' razy ' + k + ' plus ' + b + '” — jakim wyrażeniem algebraicznym można to zapisać?',
        k + v + ' + ' + b, [k + '(' + v + ' + ' + b + ')', b + v + ' + ' + k, v + ' + ' + (k + b)],
        'Najpierw mnożenie, potem dodawanie: ' + v + ' × ' + k + ' + ' + b + ' = ' + k + v + ' + ' + b + '。', { mode: 'mc' });
    },
    function () { // T07 代入求值（一步乘法）
      var k = H.ri(4, 9), x = H.ri(5, 14);
      var ans = k * x;
      return H.mkQ(1, 'Jeśli a = ' + x + ', oblicz wartość wyrażenia algebraicznego ' + k + ' a:',
        String(ans), [String(k + x), String(k * 10 + x), String(ans + k)],
        k + ' a oznacza ' + k + ' × a = ' + k + ' × ' + x + ' = ' + ans + ' (nie sklejaj cyfr w liczbę dwucyfrową!).', { mode: 'fill' });
    },
    function () { // T08 代入求值（乘減）
      var k = H.ri(3, 7), x = H.ri(4, 10), b = H.ri(2, 9);
      var ans = k * x - b;
      return H.mkQ(1, 'Jeśli y = ' + x + ', oblicz wartość ' + k + 'y − ' + b + ' :',
        String(ans), [String(k * x + b), String(k * (x - b)), String(ans + 2)],
        'Podstaw y = ' + x + '：' + k + ' × ' + x + ' − ' + b + ' = ' + (k * x) + ' − ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T09 代入求值（分數除法形式）
      var d = H.ri(3, 6), q = H.ri(4, 12), b = H.ri(3, 9);
      var x = d * q;
      var ans = q + b;
      return H.mkQ(1, 'Jeśli m = ' + x + ', oblicz m/' + d + ' + ' + b + ' :',
        String(ans), [String(Math.round((x + b) / d)), String(x * d + b), String(ans + 1)],
        'Najpierw wykonaj dzielenie: ' + x + ' ÷ ' + d + ' + ' + b + ' = ' + q + ' + ' + b + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 化簡同類項（加法）
      var a = H.ri(2, 7), b = H.ri(2, 6), v = H.pick(['x', 'a', 'n']);
      return H.mkQ(1, 'Uprość wyrażenie algebraiczne: ' + a + v + ' + ' + b + v + ' =',
        (a + b) + v, [(a * b) + v, (a + b) + v + '²', a + b + ' + ' + v],
        a + ' razy po ' + v + ' plus ' + b + ' razy po ' + v + ' równa się ' + (a + b) + ' razy po ' + v + ', czyli ' + (a + b) + v + '。', { mode: 'mc' });
    },
    function () { // T11 化簡含 1 個未知數（a ＋ 3a）
      var b = H.ri(2, 7), v = H.pick(['a', 'k', 'y']);
      return H.mkQ(1, 'Uprość wyrażenie algebraiczne: ' + v + ' + ' + b + v + ' =',
        (b + 1) + v, [b + v, (b + 1) + v + '²', b + ' + ' + v],
        'Samo ' + v + ' jest równe 1 ' + v + ', więc 1 ' + v + ' + ' + b + v + ' = ' + (b + 1) + v + '。', { mode: 'mc' });
    },
    function () { // T12 正方形周界代數式
      var v = H.pick(['a', 's', 'k']);
      return H.mkQ(1, 'Bok kwadratu ma długość ' + v + ' centymetrów. Ile centymetrów wynosi jego obwód?',
        '4' + v, [v + ' + 4', '2' + v, v + '²'],
        'Kwadrat ma 4 równe boki, obwód = ' + v + ' × 4 = 4' + v + ' cm.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 括號列式（先加減後乘除）
      var name = H.pick(H.NAMES), d = H.ri(4, 9), n = H.ri(3, 5), v = H.pick(['p', 'x']);
      return H.mkQ(2, name + ' miała na początku ' + v + ' cukierków, a potem dokupiono jeszcze ' + d + ' cukierków i podzielono wszystkie po równo na ' + n + ' części. Ile cukierków jest w każdej części?',
        '(' + v + ' + ' + d + ') ÷ ' + n, [v + ' + ' + d + ' ÷ ' + n, v + ' ÷ ' + n + ' + ' + d, n + '(' + v + ' + ' + d + ')'],
        'Najpierw trzeba dodać i ująć sumę w nawias, a dopiero potem podzielić przez ' + n + '：(' + v + ' + ' + d + ') ÷ ' + n + '。', { mode: 'mc', trap: 'Pominięcie nawiasów powodujące błędną kolejność działań' });
    },
    function () { // T14 [陷阱] 找回款項的代數式（100 － 3a）
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_STATIONERY);
      var cnt = H.ri(3, 6), paid = H.pick([50, 100]), v = H.pick(['c', 'p', 'x']);
      return H.mkQ(2, name + ' Kupiono ' + cnt + ' szt. ' + item + ', każda w cenie ' + v + ' zł; zapłacono ' + paid + ' zł. Ile reszty powinien otrzymać?',
        paid + ' − ' + cnt + v, [cnt + v + ' − ' + paid, paid + ' − ' + v + ' × ' + cnt + ' + 1', '(' + paid + ' − ' + v + ') × ' + cnt],
        'Łączny wydatek wynosi ' + cnt + v + ' zł, reszta = zapłacona kwota - łączny wydatek = ' + paid + ' − ' + cnt + v + ' zł.',
        { mode: 'mc', trap: 'Odwrócona kolejność przy obliczaniu reszty' });
    },
    function () { // T15 [陷阱] 三個連續整數之和（設中間數為 n）
      var v = H.pick(['n', 'm', 'k']);
      return H.mkQ(2, 'Spośród trzech kolejnych liczb całkowitych «środkowa» liczba to ' + v + '. Jaka jest suma tych trzech kolejnych liczb całkowitych?',
        '3' + v, ['3' + v + ' + 3', '3' + v + ' − 3', v + ' + 3'],
        'Te trzy liczby to kolejno (' + v + ' − 1), ' + v + ', (' + v + ' + 1); po dodaniu -1 i +1 się znoszą, więc suma = 3 ' + v + '。',
        { mode: 'mc', trap: 'Uproszczenie przez oznaczenie środkowej z kolejnych liczb' });
    },
    function () { // T16 [陷阱] 年齡差不變（N 年後歲數）
      var p = H.pickTwo(H.NAMES), diff = H.ri(3, 8), yrs = H.ri(4, 10), v = H.pick(['a', 'x']);
      return H.mkQ(2, p[0] + ' ma w tym roku ' + v + ' lat, ' + p[1] + ' jest wyższy(-a) niż ' + p[0] + ' jest starszy(a) o ' + diff + ' lat. ' + yrs + ' lat później ' + p[1] + ' ile będzie mieć lat?',
        v + ' + ' + (diff + yrs), [v + ' + ' + diff, v + ' + ' + yrs, v + ' + ' + (diff * yrs)],
        p[1] + ' ma w tym roku (' + v + ' + ' + diff + ') lat, ' + yrs + ' lat później dodajemy jeszcze ' + yrs + ', co daje ' + v + ' + ' + (diff + yrs) + ' lat.',
        { mode: 'mc', trap: 'Podwójne przesunięcie w czasie i różnica wieku' });
    },
    function () { // T17 [陷阱] 長方形周界（已知長與闊用代數式表示）
      var w = H.ri(4, 9), v = H.pick(['L', 'a', 'x']);
      return H.mkQ(2, 'Prostokąt ma długość ' + v + ' cm i szerokość ' + w + ' cm. Ile cm wynosi jego obwód?',
        '2' + v + ' + ' + (2 * w), ['2' + v + ' + ' + w, v + ' + ' + w, w + v],
        'Obwód prostokąta = (' + v + ' + ' + w + ') × 2 = 2' + v + ' + ' + (2 * w) + ' cm (nie pomnóż tylko długości przez 2, zapominając o szerokości!).',
        { mode: 'mc', trap: 'Pominięcie podwojenia szerokości w obwodzie prostokąta' });
    },
    function () { // T18 [陷阱] 雙變數代入求值（含括號）
      var x = H.ri(5, 11), y = H.ri(2, 4), k = H.ri(2, 4);
      var ans = k * (x - y);
      return H.mkQ(2, 'Jeśli a = ' + x + ', b = ' + y + ', oblicz wartość ' + k + ' wartość (a - b):',
        String(ans), [String(k * x - y), String(k * (x + y)), String(x - k * y)],
        'Najpierw obliczamy w nawiasie: a - b = ' + x + ' − ' + y + ' = ' + (x - y) + ', a następnie razy ' + k + ' daje ' + ans + '。',
        { mode: 'fill', trap: 'Brak pomnożenia drugiego składnika przy opuszczaniu nawiasu' });
    },
    function () { // T19 [高階] 逆向比較代數式（甲是乙的 k 倍多 b）
      var k = H.ri(2, 4), b = H.ri(5, 12), x = H.ri(8, 15);
      var tot = x + (k * x + b);
      return H.mkQ(3, '(Zadanie z treścią) W pudełku jest y niebieskich koralików, a liczba czerwonych koralików stanowi ' + k + ' -krotność niebieskich i jeszcze ' + b + ' koralików. (1) Zapisz najprostszym wyrażeniem algebraicznym, ile łącznie koralików jest w pudełku; (2) Gdy y = ' + x + ' , ile łącznie jest koralików? (Podaj wartość liczbową z podpunktu (2))',
        tot + ' kropek', [(k * x + b) + ' kropek', ((k + 1) * x - b) + ' kropek', (k * (x + b) + x) + ' kropek'],
        '(1) Łącznie jest y + (' + k + 'y + ' + b + ') = ' + (k + 1) + 'y + ' + b + ' koralików; (2) Podstawiając y = ' + x + '：' + (k + 1) + ' × ' + x + ' + ' + b + ' = ' + tot + ' kropek.',
        { mode: 'word', trap: 'Pominięcie samych niebieskich koralików przy redukcji wyrazów podobnych' });
    },
    function () { // T20 [高階] 規律圖形火柴棒通項代入
      var n = H.ri(10, 20);
      var ans = 3 * n + 1;
      return H.mkQ(3, '(Zadanie z treścią) Z zapałek układamy połączone kwadraty: na 1 kwadrat potrzeba 4 zapałek, na 2 kwadraty — 7 zapałek, na 3 kwadraty — 10 zapałek itd., więc na n kwadratów potrzeba (3n + 1) zapałek. Chcemy ułożyć ' + n + ' połączonych kwadratów. Ile zapałek potrzeba łącznie?',
        ans + ' szt.', [(4 * n) + ' szt.', (3 * n) + ' szt.', (3 * n + 4) + ' szt.'],
        'Podstaw n = ' + n + '：3 × ' + n + ' + 1 = ' + (3 * n) + ' + 1 = ' + ans + ' zapałek (sąsiednie kwadraty mają 1 wspólny bok, więc nie można użyć po prostu 4n).',
        { mode: 'word', trap: 'Błędne przyjęcie wzoru 4n w ciągu geometrycznym' });
    }
  ];

  // =========================================================================
  // 09. MATH-P5-09-EQUATION1：簡易方程（一）（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-09-EQUATION1'] = [
    function () { // T01 一步加法方程（天平圖）
      var a = H.ri(7, 25), x = H.ri(9, 32), rhs = x + a;
      return H.mkQ(1, 'Spójrz na rysunek wagi w równowadze i rozwiąż równanie: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + (rhs + a), 'x = ' + (x + 2), 'x = ' + Math.max(1, x - 2)],
        'Odejmij od obu stron wagi ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance('x + ' + a, String(rhs)) });
    },
    function () { // T02 一步減法方程（x － a ＝ b）
      var a = H.ri(8, 24), b = H.ri(15, 45), x = a + b;
      return H.mkQ(1, 'Rozwiąż równanie: y - ' + a + ' = ' + b,
        'y = ' + x, ['y = ' + Math.abs(b - a), 'y = ' + (x + 1), 'y = ' + (x - 2)],
        'Dodaj do obu stron równania ' + a + ': y = ' + b + ' + ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T03 一步乘法方程（天平圖）
      var k = H.ri(3, 9), x = H.ri(6, 18), rhs = k * x;
      return H.mkQ(1, 'Spójrz na rysunek wagi w równowadze i rozwiąż równanie: ' + k + 'a = ' + rhs,
        'a = ' + x, ['a = ' + (rhs - k), 'a = ' + (rhs + k), 'a = ' + (x + 1)],
        'Podziel obie strony wagi przez ' + k + ': a = ' + rhs + ' ÷ ' + k + ' = ' + x + '。',
        { mode: 'fill', svg: H.SVG5.balance(k + 'a', String(rhs)) });
    },
    function () { // T04 一步除法方程（m / k ＝ q）
      var k = H.ri(3, 8), q = H.ri(7, 16), x = k * q;
      return H.mkQ(1, 'Rozwiąż równanie: m ÷ ' + k + ' = ' + q,
        'm = ' + x, ['m = ' + (q + k), 'm = ' + Math.max(1, q - k), 'm = ' + (x + k)],
        'Pomnóż obie strony równania przez ' + k + ': m = ' + q + ' × ' + k + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T05 辨別哪一個才是方程
      var a = H.ri(3, 9), b = H.ri(12, 30);
      return H.mkQ(1, 'Które z poniższych wyrażeń jest równaniem?',
        a + 'x = ' + b, [a + 'x + ' + b, a + ' + ' + b + ' = ' + (a + b), 'x + ' + a + ' ＞ ' + b],
        'Równanie musi zawierać zarówno niewiadomą, jak i znak równości (=); tylko ' + a + 'x = ' + b + ' .', { mode: 'mc' });
    },
    function () { // T06 檢驗方程的解
      var k = H.ri(4, 8), x = H.ri(5, 12), rhs = k * x;
      return H.mkQ(1, 'Która z poniższych liczb jest rozwiązaniem równania „ ' + k + 'n = ' + rhs + '”?',
        'n = ' + x, ['n = ' + (x + 1), 'n = ' + (x - 1), 'n = ' + (rhs - k)],
        'Sprawdzenie przez podstawienie: lewa strona = ' + k + ' × ' + x + ' = ' + rhs + ' = prawa strona, więc n = ' + x + '。', { mode: 'mc' });
    },
    function () { // T07 加數在前的加法方程（a ＋ x ＝ b）
      var a = H.ri(14, 38), x = H.ri(11, 29), rhs = a + x;
      return H.mkQ(1, 'Rozwiąż równanie: ' + a + ' + p = ' + rhs,
        'p = ' + x, ['p = ' + (a + rhs), 'p = ' + (x + 2), 'p = ' + Math.max(1, x - 3)],
        'Odejmij od obu stron ' + a + ': p = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T08 小數一步加法方程
      var a = H.pick([2.4, 3.5, 4.8, 5.6]), x = H.pick([3.2, 4.5, 6.1, 7.4]);
      var rhs = H.rd(a + x, 1);
      return H.mkQ(1, 'Rozwiąż równanie: x + ' + a + ' = ' + rhs,
        'x = ' + x, ['x = ' + H.rd(rhs + a, 1), 'x = ' + H.rd(x + 1, 1), 'x = ' + H.rd(Math.max(0.5, x - 1), 1)],
        'Odejmij od obu stron ' + a + ': x = ' + rhs + ' − ' + a + ' = ' + x + '。', { mode: 'fill' });
    },
    function () { // T09 分數一步減法方程（同分母）
      var d = H.pick([5, 7, 8, 9]), a = H.ri(1, 2), b = H.ri(2, d - a - 1);
      var ans = H.frac(a + b, d);
      return H.mkQ(1, 'Rozwiąż równanie: k - ' + H.frac(a, d) + ' = ' + H.frac(b, d) + ' (skróć do ułamka nieskracalnego)',
        'k = ' + ans, ['k = ' + H.frac(Math.abs(b - a) || 1, d), 'k = ' + H.frac(a + b + 1, d), 'k = 1'],
        'Dodaj do obu stron ' + H.frac(a, d) + ': k = ' + H.frac(b, d) + ' + ' + H.frac(a, d) + ' = ' + ans + '。', { mode: 'fill' });
    },
    function () { // T10 看圖列方程（天平兩側）
      var k = H.ri(3, 7), tot = k * H.ri(4, 11);
      return H.mkQ(1, 'Waga na rysunku po prawej stronie jest w równowadze, a każdy sześcian waży w g. Które równanie poprawnie opisuje zależność na wadze?',
        k + 'w = ' + tot, ['w + ' + k + ' = ' + tot, 'w ÷ ' + k + ' = ' + tot, tot + 'w = ' + k],
        'Na lewej szalce jest ' + k + ' × w (czyli ' + k + ' w), a prawa szalka waży ' + tot + ' g, więc równanie to ' + k + 'w = ' + tot + '。',
        { mode: 'mc', svg: H.SVG5.balance(k + ' × w', tot + ' g') });
    },
    function () { // T11 一步應用列方程（合共）
      var name = H.pick(H.NAMES), a = H.ri(18, 42), x = H.ri(15, 35), tot = a + x;
      return H.mkQ(1, name + ' miał(a) początkowo y zł, a mama dołożyła ' + a + ' zł, więc ma teraz łącznie ' + tot + ' zł. Wyznacz y (zapisz równanie):',
        x + ' zł', [(tot + a) + ' zł', (x + 4) + ' zł', (x - 4) + ' zł'],
        'Równanie: y + ' + a + ' = ' + tot + ' → y = ' + tot + ' − ' + a + ' = ' + x + ' zł.', { mode: 'fill' });
    },
    function () { // T12 一步應用列方程（均分）
      var k = H.ri(4, 8), each = H.ri(6, 15), tot = k * each;
      return H.mkQ(1, 'Podzielono n kulek po równo między ' + k + ' dzieci. Gdy każde dziecko dostanie po ' + each + ' kulek. Ile kulek było na początku? (Zapisz równanie)',
        tot + ' kropek', [(each + k) + ' kropek', (each - k) + ' kropek', (tot + k) + ' kropek'],
        'Równanie: n ÷ ' + k + ' = ' + each + ' → n = ' + each + ' × ' + k + ' = ' + tot + ' kropek.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 未知數在減數位置（a － x ＝ b）
      var x = H.ri(12, 28), b = H.ri(15, 34), a = x + b;
      return H.mkQ(2, 'Rozwiąż równanie: ' + a + ' − x = ' + b + ' (Uwaga: niewiadoma jest na miejscu odjemnika!)',
        'x = ' + x, ['x = ' + (a + b), 'x = ' + (b - 2), 'x = ' + (x + 2)],
        'Odjemnik = odjemna - różnica: x = ' + a + ' − ' + b + ' = ' + x + ' (Nie dodawaj omyłkowo ' + a + ' + ' + b + '!)。',
        { mode: 'fill', trap: 'Błędne użycie dodawania, gdy niewiadoma jest odjemnikiem' });
    },
    function () { // T14 [陷阱] 未知數在除數位置（a ÷ x ＝ b）
      var x = H.ri(4, 9), b = H.ri(5, 12), a = x * b;
      return H.mkQ(2, 'Rozwiąż równanie: ' + a + ' ÷ y = ' + b + ' (Uwaga: niewiadoma jest na miejscu dzielnika!)',
        'y = ' + x, ['y = ' + (a * b), 'y = ' + (a - b), 'y = ' + (x + 2)],
        'Dzielnik = dzielna ÷ iloraz: y = ' + a + ' ÷ ' + b + ' = ' + x + ' (Nie obliczaj omyłkowo ' + a + ' × ' + b + '!)。',
        { mode: 'fill', trap: 'Błędne użycie mnożenia, gdy niewiadoma jest dzielnikiem' });
    },
    function () { // T15 [陷阱] 逆向比較列方程（「甲比乙多 X，知甲求乙」）
      var p = H.pickTwo(H.NAMES), d = H.ri(12, 26), b = H.ri(28, 55), a = b + d;
      return H.mkQ(2, p[0] + ' ma ' + a + ' naklejek, w porównaniu z ' + p[1] + ', „więcej” o ' + d + ' szt. Niech ' + p[1] + ' ma k naklejek. Które równanie pozwala obliczyć k i daje poprawny wynik?',
        'k + ' + d + ' = ' + a + '；k = ' + b,
        ['k − ' + d + ' = ' + a + '；k = ' + (a + d), 'k + ' + a + ' = ' + d + '；k = ' + b, d + 'k = ' + a + '；k = ' + b],
        p[0] + ' jest wyższy(-a) niż ' + p[1] + ' więcej, więc ' + p[1] + ' ma mniej: k + ' + d + ' = ' + a + ' → k = ' + b + ' (Nie stosuj na widok słowa „więcej” działania ' + a + ' + ' + d + ')。',
        { mode: 'mc', trap: 'Porównanie odwrotne (błąd przy „o ... więcej”)' });
    },
    function () { // T16 [陷阱] 逆向倍數列方程（「甲是乙的 k 倍，知甲求乙」）
      var k = H.ri(3, 6), b = H.ri(12, 24), a = k * b;
      var club = H.pick(H.CLUBS);
      return H.mkQ(2, club + ' W klasach starszych jest ' + a + ' uczniów, czyli ' + k + ' -krotność liczby uczniów klas młodszych. Niech w klasach młodszych będzie m uczniów; oblicz m (zapisz równanie):',
        b + ' os.', [(a * k) + ' os.', (a - k) + ' os.', (b + k) + ' os.'],
        'Równanie: ' + k + 'm = ' + a + ' → m = ' + a + ' ÷ ' + k + ' = ' + b + ' uczniów.',
        { mode: 'fill', trap: 'Błędne użycie mnożenia w zadaniu odwrotnym na wielokrotność' });
    },
    function () { // T17 [陷阱] 先化簡再解一步方程（ax ＋ bx ＝ c）
      var a = H.ri(2, 4), b = H.ri(2, 5), x = H.ri(5, 13), c = (a + b) * x;
      return H.mkQ(2, 'Najpierw zredukuj wyrazy podobne, a następnie rozwiąż równanie: ' + a + 'x + ' + b + 'x = ' + c,
        'x = ' + x, ['x = ' + Math.round(c / a), 'x = ' + (c - a - b), 'x = ' + (x + 1)],
        'Po redukcji wyrazów podobnych otrzymujemy ' + (a + b) + 'x = ' + c + ' → x = ' + c + ' ÷ ' + (a + b) + ' = ' + x + '。',
        { mode: 'fill', trap: 'Pominięcie dodania współczynników przy redukcji wyrazów podobnych' });
    },
    function () { // T18 [陷阱] 單位不同的一步方程（米與厘米）
      var cutCm = H.pick([35, 45, 65, 75]);
      var leftM = H.pick([1.2, 1.5, 1.8]);
      var leftCm = Math.round(leftM * 100);
      var origCm = cutCm + leftCm;
      return H.mkQ(2, 'Sznurek miał początkowo długość y cm. Po odcięciu ' + cutCm + ' cm pozostało ' + leftM + ' m. Zapisz równanie i oblicz y:',
        origCm + ' cm', [H.fmt(H.rd(cutCm + leftM, 1), 1) + ' cm', (leftCm - cutCm) + ' cm', (origCm + 10) + ' cm'],
        'Najpierw ujednolić jednostki: ' + leftM + ' m = ' + leftCm + ' cm; równanie: y - ' + cutCm + ' = ' + leftCm + ' → y = ' + origCm + ' cm.',
        { mode: 'fill', trap: 'Brak ujednolicenia jednostek po obu stronach równania' });
    },
    function () { // T19 [高階] 列方程求長方形未知邊長（已知面積）
      var W = H.ri(6, 12), L = H.ri(13, 22), area = L * W;
      return H.mkQ(3, '(Rozwiąż za pomocą równania) Pole prostokątnego klombu wynosi ' + area + ' m², a jego szerokość to ' + W + ' m. Niech długość klombu wynosi y m. Zapisz równanie, oblicz długość klombu i podaj odpowiedź:',
        L + ' m', [(area - W) + ' m', Math.round(area / 2 - W) + ' m', (L + 2) + ' m'],
        'Niech długość klombu wynosi y m. Równanie: ' + W + 'y = ' + area + ' → y = ' + area + ' ÷ ' + W + ' = ' + L + '. Odpowiedź: długość klombu wynosi ' + L + ' m.',
        { mode: 'word', trap: 'Pomylenie wzoru na pole ze wzorem na obwód' });
    },
    function () { // T20 [高階] 列方程解購物找回原價題
      var name = H.pick(H.NAMES), item = H.pick(H.ITEMS_SPORT);
      var paid = 200, change = H.ri(32, 88), price = paid - change;
      return H.mkQ(3, '(Rozwiąż za pomocą równania) ' + name + ' kupił(a) w sklepie sportowym ' + item + ', zapłacił(a) 200 zł, a sprzedawca wydał ' + change + ' zł reszty. Niech cena początkowa produktu („ ' + item + '”) wynosi p zł. Zapisz równanie i oblicz p:',
        price + ' zł', [(paid + change) + ' zł', (price + 10) + ' zł', (price - 10) + ' zł'],
        'Niech cena początkowa wynosi p zł. Równanie: 200 - p = ' + change + ' (lub p + ' + change + ' = 200)→ p = 200 − ' + change + ' = ' + price + '. Odpowiedź: cena produktu („ ' + item + '”) wynosi ' + price + ' zł.',
        { mode: 'word', trap: 'Układanie równania z niewiadomą na miejscu odjemnika' });
    }
  ];

  // =========================================================================
  // 10. MATH-P5-10-PARAAREA：平行四邊形的面積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-10-PARAAREA'] = [
    function () { // T01 基本公式求面積（附 SVG 圖）
      var b = H.ri(7, 16), h = H.ri(4, 10), area = b * h;
      return H.mkQ(1, 'Spójrz na rysunek po prawej stronie i oblicz pole tego równoległoboku:',
        area + ' cm²', [(area / 2) + ' cm²', ((b + h) * 2) + ' cm²', (area + b) + ' cm²'],
        'Pole równoległoboku = podstawa × wysokość = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求面積（SVG 必考陷阱）
      var b = H.ri(8, 15), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      var area = b * h;
      return H.mkQ(1, 'Spójrz na rysunek i oblicz pole równoległoboku (uważaj, aby odróżnić wysokość od boku ukośnego):',
        area + ' cm²', [(b * slant) + ' cm²', ((b + slant) * 2) + ' cm²', (area / 2) + ' cm²'],
        'Wysokość musi być prostopadła do podstawy, więc wysokość to ' + h + ' cm(' + slant + ' cm to bok ukośny), pole = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm') });
    },
    function () { // T03 面積單位（平方米）
      var b = H.ri(9, 18), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Trawnik w kształcie równoległoboku ma podstawę o długości ' + b + ' m i odpowiadającą jej wysokość ' + h + ' m. Jakie jest pole tego trawnika w m²?',
        area + ' m²', [((b + h) * 2) + ' m²', (area / 2) + ' m²', (area + 10) + ' m²'],
        'Pole = ' + b + ' × ' + h + ' = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 割補法原理概念
      return H.mkQ(1, 'Odcięto trójkąt wzdłuż wysokości równoległoboku i przesunięto go na drugą stronę, tworząc prostokąt. Czemu w pierwotnym równoległoboku odpowiada „szerokość” tego prostokąta?',
        'Wysokość', ['Bok ukośny', 'Podstawa', 'Połowa obwodu'],
        'Po przekształceniu długość prostokąta = podstawa równoległoboku, szerokość prostokąta = wysokość równoległoboku, a pole pozostaje bez zmian.', { mode: 'mc' });
    },
    function () { // T05 已知面積和底，反推高
      var b = H.ri(6, 14), h = H.ri(5, 11), area = b * h;
      return H.mkQ(1, 'Pole równoległoboku wynosi ' + area + ' cm², a jego podstawa ma długość ' + b + ' cm. Ile centymetrów ma odpowiadająca jej wysokość?',
        h + ' cm', [(h * 2) + ' cm', (area - b) + ' cm', (h + 2) + ' cm'],
        'Wysokość = pole ÷ podstawa = ' + area + ' ÷ ' + b + ' = ' + h + ' cm.', { mode: 'fill' });
    },
    function () { // T06 已知面積和高，反推底
      var b = H.ri(8, 17), h = H.ri(4, 9), area = b * h;
      return H.mkQ(1, 'Pole równoległoboku wynosi ' + area + ' cm², a wysokość wynosi ' + h + ' cm. Ile cm ma jego podstawa?',
        b + ' cm', [(b * 2) + ' cm', (area - h) + ' cm', (b + 3) + ' cm'],
        'Podstawa = pole ÷ wysokość = ' + area + ' ÷ ' + h + ' = ' + b + ' cm。', { mode: 'fill' });
    },
    function () { // T07 小數底或高求面積
      var b = H.pick([4.5, 6.5, 8.5, 7.2]), h = H.pick([4, 6, 8]);
      var area = H.rd(b * h, 1);
      return H.mkQ(1, 'Podstawa równoległoboku ma długość ' + b + ' cm, a wysokość wynosi ' + h + ' cm. Jakie ma pole w cm²?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area / 2, 1) + ' cm²', H.fmt((b + h) * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²'],
        'Pole = ' + b + ' × ' + h + ' = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 平行四邊形的高的條數
      return H.mkQ(1, 'Ile wysokości prostopadłych do tej samej pary przeciwległych boków można narysować w równoległoboku?',
        'Nieskończenie wiele', ['Tylko 1', 'Tylko 2', 'Tylko 4'],
        'Odległość prostopadła między dwoma równoległymi bokami jest wszędzie jednakowa, więc można narysować nieskończenie wiele wysokości o tej samej długości.', { mode: 'mc' });
    },
    function () { // T09 香港集合包容定義（正方形/長方形屬平行四邊形）
      return H.mkQ(1, 'Zgodnie z klasyfikacją figur geometrycznych w szkole podstawowej, które z poniższych zdań jest prawdziwe?',
        'Wszystkie prostokąty i kwadraty są równoległobokami',
        ['Kwadrat nie jest równoległobokiem', 'Wszystkie równoległoboki są prostokątami', 'Trapez należy do równoległoboków'],
        'Każdy czworokąt o dwóch parach boków równoległych jest równoległobokiem, więc kwadraty, prostokąty i romby są równoległobokami.', { mode: 'mc' });
    },
    function () { // T10 等底等高面積比較
      var b = H.ri(6, 12), h = H.ri(5, 9);
      return H.mkQ(1, 'Równoległobok A i równoległobok B mają podstawę równą ' + b + ' cm oraz wysokość równą ' + h + ' cm, ale równoległobok A jest bardziej pochylony niż B. Który z nich ma większe pole?',
        'Oba pola są równe', ['Równoległobok A ma większe pole', 'Równoległobok B ma większe pole', 'Nie można porównać'],
        'Pole równoległoboku zależy wyłącznie od podstawy i wysokości (równe podstawy i równe wysokości dają równe pola), niezależnie od kąta pochylenia.', { mode: 'mc' });
    },
    function () { // T11 兩塊相同平行四邊形拼合面積
      var b = H.ri(6, 11), h = H.ri(4, 8), tot = 2 * b * h;
      return H.mkQ(1, 'Połączono bez nakładania 2 jednakowe płytki w kształcie równoległoboku o podstawie ' + b + ' cm i wysokości ' + h + ' cm. Jakie jest ich łączne pole w cm²?',
        tot + ' cm²', [(b * h) + ' cm²', (tot * 2) + ' cm²', ((b + h) * 4) + ' cm²'],
        'Pole jednej płytki = ' + b + ' × ' + h + ' = ' + (b * h) + ' cm²; łączne pole dwóch płytek = ' + (b * h) + ' × 2 = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 底和高同時擴大 2 倍
      var area = H.ri(12, 30);
      return H.mkQ(1, 'Pole równoległoboku wynosi ' + area + ' cm². Jeśli zarówno jego podstawę, jak i wysokość zwiększymy dwukrotnie, jakie będzie nowe pole w cm²?',
        (area * 4) + ' cm²', [(area * 2) + ' cm²', (area * 8) + ' cm²', (area + 4) + ' cm²'],
        'Nowe pole = (podstawa × 2) × (wysokość × 2) = pole początkowe × 4 = ' + area + ' × 4 = ' + (area * 4) + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 兩組不同底與高互相對應反推（核心名校題）
      var b1 = 12, h1 = 6, b2 = 9, h2 = 8; // 12*6=72, 9*8=72
      var scale = H.pick([1, 2]);
      b1 *= scale; h1 *= scale; b2 *= scale; h2 *= scale;
      return H.mkQ(2, 'Jedna z podstaw równoległoboku ma długość ' + b1 + ' cm, a odpowiadająca jej wysokość ma ' + h1 + ' cm; drugi bok (przyjęty jako podstawa) ma długość ' + b2 + ' cm. Ile cm wynosi wysokość opuszczona na tę podstawę o długości ' + b2 + ' cm?',
        h2 + ' cm', [h1 + ' cm', Math.round((b1 * h2) / b2) + ' cm', (b1 - b2 + h1) + ' cm'],
        'Pole tego samego równoległoboku jest takie samo: pole = ' + b1 + ' × ' + h1 + ' = ' + (b1 * h1) + ' cm²; druga wysokość = ' + (b1 * h1) + ' ÷ ' + b2 + ' = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Pomylenie par podstawa–wysokość' });
    },
    function () { // T14 [陷阱] 長方形框架拉斜成平行四邊形（周界 vs 面積）
      return H.mkQ(2, 'Ruchomą ramkę w kształcie prostokąta zrobioną ze słomek lekko pochylono, tworząc równoległobok. Jak zmienią się jej obwód i pole?',
        'Obwód bez zmian, pole maleje', ['Obwód bez zmian, pole bez zmian', 'Obwód rośnie, pole maleje', 'Obwód maleje, pole maleje'],
        'Długości 4 słomek nie zmieniły się, więc obwód pozostaje bez zmian; po pochyleniu zmniejszyła się jednak wysokość, więc pole zmalało!',
        { mode: 'mc', trap: 'Błędne przekonanie, że po pochyleniu ramki pole się nie zmienia' });
    },
    function () { // T15 [陷阱] 單位不統一（米與厘米混用）
      var bM = H.pick([1.2, 1.5, 2.4]), hCm = H.pick([40, 50, 60]);
      var areaCm2 = Math.round(bM * 100 * hCm);
      return H.mkQ(2, 'Deska w kształcie równoległoboku ma podstawę o długości ' + bM + ' m i wysokość ' + hCm + ' cm. Ile cm² wynosi jej pole?',
        areaCm2 + ' cm²', [Math.round(bM * hCm) + ' cm²', (areaCm2 / 10) + ' cm²', (areaCm2 * 10) + ' cm²'],
        'Najpierw ujednolić jednostki: ' + bM + ' m = ' + Math.round(bM * 100) + ' cm; pole = ' + Math.round(bM * 100) + ' × ' + hCm + ' = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Bezpośrednie mnożenie m i cm bez przeliczenia jednostek' });
    },
    function () { // T16 [陷阱] 已知周界與一條邊長反推底再求面積
      var slant = H.ri(6, 10), b = H.ri(11, 16), perim = 2 * (b + slant), h = slant - 2;
      var area = b * h;
      return H.mkQ(2, 'Obwód równoległoboku wynosi ' + perim + ' cm, długość jednego z jego boków ukośnych to ' + slant + ' cm, a wysokość opuszczona na podstawę ma ' + h + ' cm. Oblicz jego pole:',
        area + ' cm²', [(slant * h) + ' cm²', ((perim - slant) * h) + ' cm²', (b * slant) + ' cm²'],
        'Najpierw wyznacz podstawę z obwodu: podstawa = ' + perim + ' ÷ 2 − ' + slant + ' = ' + b + ' cm; pole = ' + b + ' × ' + h + ' = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Wyznaczanie długości podstawy z obwodu' });
    },
    function () { // T17 [陷阱] 面積與周界並考（用斜邊算周界，用高算面積）
      var b = H.ri(10, 16), h = H.ri(5, 7), slant = h + 3;
      var perim = 2 * (b + slant);
      return H.mkQ(2, 'Spójrz na rysunek i oblicz obwód tego równoległoboku (uważaj, aby nie użyć wysokości zamiast boku!):',
        perim + ' cm', [(2 * (b + h)) + ' cm', (b * h) + ' cm', (b + slant) + ' cm'],
        'Obwód to suma długości czterech boków zewnętrznych: (' + b + ' + ' + slant + ') × 2 = ' + perim + ' cm (przerywana linia ' + h + ' cm to wewnętrzna wysokość i nie wlicza się jej do obwodu).',
        { mode: 'fill', svg: H.SVG5.para(b, h, slant, 'cm'), trap: 'Błędne użycie wysokości wewnętrznej przy obliczaniu obwodu' });
    },
    function () { // T18 [陷阱] 鋪設費用／種花數量（先求面積再乘單價）
      var b = H.ri(8, 14), h = H.ri(5, 8), rate = H.pick([15, 20, 25]);
      var area = b * h, cost = area * rate;
      return H.mkQ(2, 'W parku jest rabatka w kształcie równoległoboku o podstawie ' + b + ' m, wysokość ' + h + ' m. Na każdym metrze kwadratowym można posadzić ' + rate + ' tulipanów. Ile łącznie tulipanów można posadzić na tej rabatce?',
        cost + ' szt.', [(area + rate) + ' szt.', Math.round(cost / 2) + ' szt.', ((b + h) * 2 * rate) + ' szt.'],
        'Pole rabatki = ' + b + ' × ' + h + ' = ' + area + ' m²; łącznie = ' + area + ' × ' + rate + ' = ' + cost + ' tulipanów.',
        { mode: 'fill', trap: 'Mylenie pola z obwodem w zadaniach' });
    },
    function () { // T19 [高階] 長方形草地開平行四邊形小路（平移扣減法）
      var L = H.ri(18, 26), W = H.ri(10, 14), roadW = H.ri(2, 4);
      var grass = (L - roadW) * W;
      return H.mkQ(3, '(Zadanie z zapisem obliczeń) Prostokątny trawnik ma długość ' + L + ' m i szerokość ' + W + ' m; przez środek poprowadzono ścieżkę w kształcie równoległoboku o szerokości ' + roadW + ' m (łączącą górny i dolny bok). Ile metrów kwadratowych wynosi łączne pole pozostałego trawnika?',
        grass + ' metrów kwadratowych', [(L * W) + ' metrów kwadratowych', ((L - roadW) * (W - roadW)) + ' metrów kwadratowych', (L * W - roadW) + ' metrów kwadratowych'],
        'Podstawa ścieżki = ' + roadW + ' m, wysokość = ' + W + ' m, pole = ' + roadW + ' × ' + W + ' = ' + (roadW * W) + ' m²; pozostały trawnik = ' + L + ' × ' + W + ' − ' + roadW + ' × ' + W + ' = (' + L + ' − ' + roadW + ') × ' + W + ' = ' + grass + ' m².',
        { mode: 'word', trap: 'Zadanie ze ścieżką przecinającą figurę (metoda przesunięcia)' });
    },
    function () { // T20 [高階] 等高雙平行四邊形合拼與剪裁
      var b1 = H.ri(9, 14), b2 = H.ri(5, 8), h = H.ri(6, 9);
      var diff = (b1 - b2) * h;
      return H.mkQ(3, '(Zadanie z zapisem obliczeń) Z kolorowego papieru w kształcie równoległoboku o podstawie ' + b1 + ' cm i wysokości ' + h + ' cm wycięto mniejszy równoległobok o tej samej wysokości i podstawie ' + b2 + ' cm. Ile cm² wynosi pole pozostałej części? (Zapisz działanie z użyciem nawiasów)',
        diff + ' cm²', [(b1 * h) + ' cm²', ((b1 + b2) * h) + ' cm²', Math.round(diff / 2) + ' cm²'],
        'Zapis działania: (' + b1 + ' − ' + b2 + ') × ' + h + ' = ' + (b1 - b2) + ' × ' + h + ' = ' + diff + ' cm².',
        { mode: 'word', trap: 'Wymagane użycie nawiasów do uproszczenia obliczeń' });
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
      return H.mkQ(1, 'Spójrz na rysunek i oblicz pole tego trójkąta ostrokątnego:',
        area + ' cm²', [(b * h) + ' cm²', (b + h) + ' cm²', (area + b) + ' cm²'],
        'Pole trójkąta = podstawa × wysokość ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm² (pamiętaj, aby podzielić przez 2!).',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, null, 'cm') });
    },
    function () { // T02 直角三角形面積（附斜邊干擾 SVG）
      var triples = [[6, 8, 10], [8, 15, 17], [9, 12, 15], [5, 12, 13], [10, 24, 26]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      return H.mkQ(1, 'Spójrz na rysunek i oblicz pole tego trójkąta prostokątnego:',
        area + ' cm²', [(t[0] * t[1]) + ' cm²', ((t[1] * t[2]) / 2) + ' cm²', (t[0] + t[1] + t[2]) + ' cm²'],
        'W trójkącie prostokątnym dwie przyprostokątne są dla siebie podstawą i wysokością (' + t[2] + ' cm to bok ukośny), pole = ' + t[1] + ' × ' + t[0] + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm') });
    },
    function () { // T03 鈍角三角形外部高求面積（附 SVG 圖）
      var b = H.ri(6, 14), h = H.ri(5, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var slant = h + H.ri(2, 4);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Spójrz na rysunek: wysokość tego trójkąta rozwartokątnego narysowano na zewnątrz figury. Oblicz jego pole:',
        area + ' cm²', [(b * h) + ' cm²', Math.round((b * slant) / 2) + ' cm²', (area + h) + ' cm²'],
        'Niezależnie od tego, czy wysokość leży wewnątrz trójkąta, czy na przedłużeniu boku na zewnątrz, wzór to nadal: podstawa × wysokość ÷ 2 = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('obtuse', b, h, slant, 'cm') });
    },
    function () { // T04 雙拼旋轉法原理概念
      return H.mkQ(1, 'Jaką figurę zawsze można ułożyć z dwóch przystających (identycznych) trójkątów, aby wyprowadzić wzór na pole trójkąta?',
        'Równoległobok', ['Kwadrat', 'Trapez', 'koło'],
        'Z dowolnych dwóch przystających trójkątów po obróceniu i złożeniu powstaje równoległobok o tej samej podstawie i wysokości, dlatego pole trójkąta = pole równoległoboku ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 帶斜邊干擾的銳角三角形（SVG）
      var b = H.ri(8, 16), h = H.ri(4, 9);
      if ((b * h) % 2 !== 0) b += 1;
      var slant = h + H.ri(2, 5);
      var area = (b * h) / 2;
      return H.mkQ(1, 'Spójrz na rysunek i oblicz pole trójkąta (zwróć uwagę na wybór prostopadłej wysokości):',
        area + ' cm²', [Math.round((b * slant) / 2) + ' cm²', (b * h) + ' cm²', (area + 5) + ' cm²'],
        'Wysokość prostopadła do podstawy ' + b + ' cm wynosi ' + h + ' cm, pole = ' + b + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.tri('acute', b, h, slant, 'cm') });
    },
    function () { // T06 三角形面積小數結果
      var b = H.pick([5, 7, 9, 11]), h = H.pick([3, 5, 7]);
      var area = H.rd((b * h) / 2, 1);
      return H.mkQ(1, 'Trójkąt ma podstawę o długości ' + b + ' cm i wysokość ' + h + ' cm. Ile cm² wynosi jej pole?',
        H.fmt(area, 1) + ' cm²', [(b * h) + ' cm²', H.fmt(area + 0.5, 1) + ' cm²', H.fmt(area - 0.5, 1) + ' cm²'],
        'Pole = ' + b + ' × ' + h + ' ÷ 2 = ' + (b * h) + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 等腰直角三角形面積
      var s = H.ri(4, 12) * 2;
      var area = (s * s) / 2;
      return H.mkQ(1, 'Chusta w kształcie trójkąta prostokątnego równoramiennego ma obie przyprostokątne o długości ' + s + ' cm. Ile cm² wynosi jej pole?',
        area + ' cm²', [(s * s) + ' cm²', (s * 2) + ' cm²', (area / 2) + ' cm²'],
        'Pole = ' + s + ' × ' + s + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 等底等高的三角形與平行四邊形關係
      var pa = H.ri(24, 60) * 2;
      return H.mkQ(1, 'Pole równoległoboku wynosi ' + pa + ' cm². Ile cm² wynosi pole trójkąta o tej samej podstawie i wysokości?',
        (pa / 2) + ' cm²', [pa + ' cm²', (pa * 2) + ' cm²', (pa / 4) + ' cm²'],
        'Pole trójkąta o tej samej podstawie i wysokości jest równe połowie pola równoległoboku: ' + pa + ' ÷ 2 = ' + (pa / 2) + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 已知三角形面積求等底等高平行四邊形面積
      var ta = H.ri(14, 45);
      return H.mkQ(1, 'Pole trójkąta wynosi ' + ta + ' m². Ile m² wynosi pole równoległoboku o tej samej podstawie i wysokości?',
        (ta * 2) + ' m²', [ta + ' m²', H.fmt(ta / 2, 1) + ' m²', (ta * 4) + ' m²'],
        'Pole równoległoboku o tej samej podstawie i wysokości jest 2 razy większe od pola trójkąta: ' + ta + ' × 2 = ' + (ta * 2) + ' m²。', { mode: 'fill' });
    },
    function () { // T10 三角形高的條數
      return H.mkQ(1, 'Ile różnych wysokości ma każdy trójkąt (odpowiadających trzem różnym podstawom)?',
        '3 boki', ['1', '2', 'Nieskończenie wiele'],
        'Trójkąt ma 3 boki; każdemu bokowi jako podstawie odpowiada 1 wysokość, więc ma łącznie 3 wysokości.', { mode: 'mc' });
    },
    function () { // T11 香港集合包容定義（等邊屬等腰）
      return H.mkQ(1, 'Według klasyfikacji figur geometrycznych w programie szkoły podstawowej w Hongkongu, które z poniższych stwierdzeń jest „prawdziwe”?',
        'Wszystkie trójkąty równoboczne są trójkątami równoramiennymi',
        ['Trójkąt równoboczny nie jest trójkątem równoramiennym', 'Trójkąt prostokątny zawsze ma dwie wysokości na zewnątrz', 'Trójkąt rozwartokątny nie ma wysokości'],
        'Trójkąt równoramienny definiuje się jako trójkąt mający „co najmniej dwa boki równe”; trójkąt równoboczny ma trzy równe boki, więc jest też trójkątem równoramiennym.', { mode: 'mc' });
    },
    function () { // T12 多面三角旗總面積
      var b = H.ri(10, 20), h = H.ri(12, 24);
      if ((b * h) % 2 !== 0) b += 1;
      var n = H.ri(4, 8), tot = ((b * h) / 2) * n;
      return H.mkQ(1, 'Na święto szkoły trzeba wykonać ' + n + ' jednakowych trójkątnych chorągiewek, każda o podstawie ' + b + ' cm i wysokości ' + h + ' cm. Ile cm² materiału potrzeba łącznie?',
        tot + ' cm²', [(tot * 2) + ' cm²', ((b * h) / 2) + ' cm²', (tot + b * h) + ' cm²'],
        'Pole jednej chorągiewki = ' + b + ' × ' + h + ' ÷ 2 = ' + ((b * h) / 2) + ' cm²；' + n + ' chorągiewek wymaga łącznie ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 已知面積和底，反推高（必先乘 2！）
      var b = H.ri(6, 14), h = H.ri(5, 11);
      if ((b * h) % 2 !== 0) b += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Pole trójkąta wynosi ' + area + ' cm², a podstawa wynosi ' + b + ' cm. Ile cm wynosi jego wysokość? (Uważaj, aby nie zapomnieć pomnożyć przez 2!)',
        h + ' cm', [H.fmt(area / b, 1) + ' cm', (h * 2) + ' cm', (area - b) + ' cm'],
        'Wysokość = pole × 2 ÷ podstawa = ' + area + ' × 2 ÷ ' + b + ' = ' + h + ' cm (najczęstszy błąd: zapomnienie o pomnożeniu przez 2!).',
        { mode: 'fill', trap: 'Zapomnienie o pomnożeniu przez 2 przy obliczaniu wysokości trójkąta' });
    },
    function () { // T14 [陷阱] 已知面積和高，反推底（必先乘 2！）
      var b = H.ri(8, 16), h = H.ri(4, 10);
      if ((b * h) % 2 !== 0) h += 1;
      var area = (b * h) / 2;
      return H.mkQ(2, 'Pole trójkątnego klombu wynosi ' + area + ' m², a wysokość wynosi ' + h + ' m. Ile m wynosi jego podstawa?',
        b + ' m', [H.fmt(area / h, 1) + ' m', (b * 2) + ' m', (b + 2) + ' m'],
        'Podstawa = pole × 2 ÷ wysokość = ' + area + ' × 2 ÷ ' + h + ' = ' + b + ' m。',
        { mode: 'fill', trap: 'Zapomnienie o pomnożeniu przez 2 przy obliczaniu podstawy trójkąta' });
    },
    function () { // T15 [陷阱] 平行線間同底不同頂點三角形比較
      var b = H.ri(8, 14), h = H.ri(5, 9), area = (b * h) / 2;
      if ((b * h) % 2 !== 0) { b += 1; area = (b * h) / 2; }
      return H.mkQ(2, 'Pomiędzy dwiema równoległymi prostymi oddalonymi od siebie o ' + h + ' cm narysowano dwa trójkąty o podstawie ' + b + ' cm każdy (jeden ostrokątny, drugi rozwartokątny). O ile cm² różnią się pola tych dwóch trójkątów?',
        '0 cm²', [area + ' cm²', (h) + ' cm²', (b) + ' cm²'],
        'Odległość między prostymi równoległymi jest wszędzie taka sama, więc oba trójkąty mają tę samą podstawę i wysokość; pole każdego z nich wynosi ' + area + ' cm², więc różnica wynosi 0 cm²!',
        { mode: 'mc', trap: 'Równe pola przy tej samej podstawie i wysokości między prostymi równoległymi' });
    },
    function () { // T16 [陷阱] 長方形內剪出最大三角形
      var L = H.ri(10, 20), W = H.ri(6, 12);
      var area = (L * W) / 2;
      return H.mkQ(2, 'Z prostokątnego arkusza papieru o długości ' + L + ' cm i szerokość ' + W + ' cm wycięto trójkąt o największym możliwym polu. Ile cm² wynosi pole tego trójkąta?',
        area + ' cm²', [(L * W) + ' cm²', ((W * W) / 2) + ' cm²', (area + W) + ' cm²'],
        'Największy trójkąt ma za podstawę długość prostokąta, a za wysokość jego szerokość – jego pole stanowi dokładnie połowę pola prostokąta: ' + L + ' × ' + W + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', trap: 'Największy trójkąt w prostokącie ma połowę jego pola' });
    },
    function () { // T17 [陷阱] 直角三角形利用面積反推斜邊上的高
      var triples = [[6, 8, 10], [12, 16, 20], [15, 20, 25]];
      var t = H.pick(triples);
      var area = (t[0] * t[1]) / 2;
      var hHyp = H.rd((area * 2) / t[2], 1);
      return H.mkQ(2, 'Dwie przyprostokątne trójkąta prostokątnego mają długości ' + t[0] + ' cm i ' + t[1] + ' cm, a przeciwprostokątna ma długość ' + t[2] + ' cm. Oblicz długość wysokości opuszczonej na przeciwprostokątną (w cm).',
        H.fmt(hHyp, 1) + ' cm', [H.fmt(hHyp / 2, 1) + ' cm', t[0] + ' cm', H.fmt(H.rd(hHyp + 1.2, 1), 1) + ' cm'],
        'Najpierw obliczamy pole z dwóch przyprostokątnych = ' + t[0] + ' × ' + t[1] + ' ÷ 2 = ' + area + ' cm²; wysokość na przeciwprostokątną = ' + area + ' × 2 ÷ ' + t[2] + ' = ' + H.fmt(hHyp, 1) + ' cm。',
        { mode: 'fill', svg: H.SVG5.tri('right', t[1], t[0], t[2], 'cm'), trap: 'Obliczanie wysokości na przeciwprostokątną z równości pól' });
    },
    function () { // T18 [陷阱] 單位換算（米與厘米）求三角形面積
      var bM = H.pick([1.2, 1.6, 2.4]), hCm = H.pick([50, 60, 80]);
      var areaCm2 = Math.round((bM * 100 * hCm) / 2);
      return H.mkQ(2, 'Trójkątny znak drogowy ma podstawę ' + bM + ' m i wysokość ' + hCm + ' cm. Ile cm² wynosi jej pole?',
        areaCm2 + ' cm²', [(areaCm2 * 2) + ' cm²', Math.round((bM * hCm) / 2) + ' cm²', (areaCm2 / 10) + ' cm²'],
        bM + ' m = ' + Math.round(bM * 100) + ' cm; pole = ' + Math.round(bM * 100) + ' × ' + hCm + ' ÷ 2 = ' + areaCm2 + ' cm²。',
        { mode: 'fill', trap: 'Podwójna pułapka: zamiana jednostek i dzielenie przez 2' });
    },
    function () { // T19 [高階] 長方形布剪等腰直角小三角旗最多幾面（不可拼貼）
      var side = H.pick([20, 25, 30]);
      var nx = H.ri(3, 5), ny = H.ri(2, 4);
      var L = side * nx + 10, W = side * ny + 8;
      var maxFlags = nx * ny * 2;
      return H.mkQ(3, '(Zadanie z zapisem obliczeń) Z prostokątnego kawałka materiału o długości ' + L + ' cm i szerokość ' + W + ' cm trzeba wyciąć chorągiewki w kształcie trójkąta prostokątnego równoramiennego o przyprostokątnych długości ' + side + ' cm (nie można zszywać resztek). Ile najwięcej chorągiewek można wyciąć?',
        maxFlags + ' szt.', [(nx * ny) + ' szt.', Math.floor((L * W) / ((side * side) / 2)) + ' szt.', (maxFlags + 2) + ' szt.'],
        'Każde 2 chorągiewki tworzą 1 kwadrat o boku ' + side + ' cm! Wzdłuż długości można wyciąć ' + L + ' ÷ ' + side + ' = ' + nx + ' szt. (zostaje 10 cm, za mało), a wzdłuż szerokości ' + W + ' ÷ ' + side + ' = ' + ny + ' szt. (zostaje 8 cm, za mało), razem ' + nx + ' × ' + ny + ' = ' + (nx * ny) + ' kwadratów, czyli ' + (nx * ny) + ' × 2 = ' + maxFlags + ' chorągiewek (nie wolno dzielić pól całkowitych!).',
        { mode: 'word', trap: 'Wycinanie bez łączenia resztek (najpierw dopasuj kwadraty, potem zaokrąglij w dół wzdłuż boków)' });
    },
    function () { // T20 [高階] 正方形減角（求陰影面積）
      var S = H.pick([12, 16, 20]);
      var cut = S / 2;
      var triArea = (cut * cut) / 2;
      var rem = S * S - triArea;
      return H.mkQ(3, '(Zadanie z zapisem obliczeń) Z kwadratowej kartki o boku ' + S + ' cm odcięto w jednym rogu trójkąt prostokątny wzdłuż środków dwóch sąsiednich boków. Ile cm² wynosi pole pozostałej części kartki?',
        rem + ' cm²', [(S * S - cut * cut) + ' cm²', triArea + ' cm²', (S * S - S) + ' cm²'],
        'Pole kwadratu = ' + S + ' × ' + S + ' = ' + (S * S) + ' cm²; obie przyprostokątne odciętego trójkąta mają długość ' + S + ' ÷ 2 = ' + cut + ' cm, pole = ' + cut + ' × ' + cut + ' ÷ 2 = ' + triArea + ' cm²; pozostała część = ' + (S * S) + ' − ' + triArea + ' = ' + rem + ' cm².',
        { mode: 'word', trap: 'Odcięty trójkąt ma boki równe połowie boku kwadratu' });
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
      return H.mkQ(1, 'Spójrz na rysunek i oblicz pole tego trapezu:',
        area + ' cm²', [((top + bot) * h) + ' cm²', (top * bot * h / 2) + ' cm²', (area + h) + ' cm²'],
        'Pole trapezu = (górna podstawa + dolna podstawa) × wysokość ÷ 2 = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, null, 'cm') });
    },
    function () { // T02 附斜邊干擾求梯形面積（SVG）
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 8), slant = h + H.ri(2, 4);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Spójrz na rysunek i oblicz pole trapezu (uważaj, aby odróżnić wysokość od ramienia skośnego):',
        area + ' cm²', [Math.round(((top + bot) * slant) / 2) + ' cm²', ((top + bot) * h) + ' cm²', (area + top) + ' cm²'],
        'Wysokość to odcinek prostopadły do podstaw o długości ' + h + ' cm (nie ramię skośne ' + slant + ' cm), pole = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。',
        { mode: 'fill', svg: H.SVG5.trap(top, bot, h, slant, 'cm') });
    },
    function () { // T03 直角梯形面積
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Trapez prostokątny ma górną podstawę długości ' + top + ' m, dolną podstawę długości ' + bot + ' m, a ramię prostopadłe do podstaw ma długość ' + h + ' m. Ile metrów kwadratowych wynosi jego pole?',
        area + ' m²', [((top + bot) * h) + ' m²', (bot * h) + ' m²', (area + 4) + ' m²'],
        'Ramię prostopadłe do podstaw w trapezie prostokątnym to wysokość: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' m²。', { mode: 'fill' });
    },
    function () { // T04 梯形雙拼公式推導原理
      return H.mkQ(1, 'Składając dwa przystające trapezy (jeden odwrócony), można otrzymać równoległobok. Czego równa jest „podstawa” tego równoległoboku w pierwotnym trapezie?',
        'Sumie górnej i dolnej podstawy', ['Różnicy dolnej i górnej podstawy', 'Iloczynowi górnej i dolnej podstawy', 'Tylko dolnej podstawie'],
        'Po odwróceniu i złożeniu podstawa równoległoboku = górna podstawa + dolna podstawa trapezu, a wysokość się nie zmienia, więc pole jednego trapezu = (górna podstawa + dolna podstawa) × wysokość ÷ 2.', { mode: 'mc' });
    },
    function () { // T05 已知上下底之和與高直接求面積
      var sum = H.ri(14, 28) * 2, h = H.ri(5, 11);
      var area = (sum * h) / 2;
      return H.mkQ(1, 'Suma długości obu podstaw trapezu wynosi ' + sum + ' cm, a wysokość wynosi ' + h + ' cm. Ile cm² wynosi jej pole?',
        area + ' cm²', [(sum * h) + ' cm²', (sum + h) + ' cm²', (area / 2) + ' cm²'],
        'Podstaw od razu całą sumę „górna podstawa + dolna podstawa”: ' + sum + ' × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T06 梯形小數面積
      var top = H.pick([3.5, 4.5, 5.5]), bot = top + H.pick([3.5, 4.5, 5.5]), h = H.pick([4, 6, 8]);
      var area = H.rd(((top + bot) * h) / 2, 1);
      return H.mkQ(1, 'Trapez ma górną podstawę ' + top + ' cm, dolnej podstawie ' + bot + ' cm i wysokości ' + h + ' cm. Ile cm² wynosi jego pole?',
        H.fmt(area, 1) + ' cm²', [H.fmt(area * 2, 1) + ' cm²', H.fmt(area + h, 1) + ' cm²', H.fmt(area - 2, 1) + ' cm²'],
        '(' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + H.fmt(top + bot, 1) + ' × ' + h + ' ÷ 2 = ' + H.fmt(area, 1) + ' cm²。', { mode: 'fill' });
    },
    function () { // T07 組合圖形：長方形 ＋ 三角形（小屋形）
      var w = H.ri(8, 14), hRect = H.ri(5, 9), hRoof = H.ri(4, 8);
      if ((w * hRoof) % 2 !== 0) hRoof += 1;
      var ans = w * hRect + (w * hRoof) / 2;
      return H.mkQ(1, 'Znak w kształcie domku składa się z dolnego prostokąta (o długości ' + w + ' cm i wysokości ' + hRect + ' cm) oraz górnego trójkątnego dachu (o podstawie ' + w + ' cm i wysokości ' + hRoof + ' cm). Ile cm² wynosi łączne pole?',
        ans + ' cm²', [(w * (hRect + hRoof)) + ' cm²', (w * hRect) + ' cm²', (ans + w) + ' cm²'],
        'Podział na części: prostokąt ' + (w * hRect) + ' + trójkąt ' + ((w * hRoof) / 2) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T08 組合圖形：L 形（分割法）
      var bigL = H.ri(12, 18), bigW = H.ri(10, 14), cutL = H.ri(5, 8), cutW = H.ri(4, 6);
      var ans = bigL * bigW - cutL * cutW;
      return H.mkQ(1, 'Z prostokątnej kartki o długości ' + bigL + ' cm i szerokość ' + bigW + ' cm wycięto w rogu mniejszy prostokąt o długości ' + cutL + ' cm i szerokość ' + cutW + ' cm. Ile cm² wynosi pole pozostałej części kartonika w kształcie litery L?',
        ans + ' cm²', [(bigL * bigW) + ' cm²', (bigL * bigW + cutL * cutW) + ' cm²', (ans - cutL) + ' cm²'],
        'Metoda dopełnienia: duży prostokąt - wycięty mały prostokąt = ' + (bigL * bigW) + ' − ' + (cutL * cutW) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T09 組合圖形：正方形內挖空小正方形（回字形）
      var big = H.ri(10, 16), sm = H.ri(4, 7);
      var ans = big * big - sm * sm;
      return H.mkQ(1, 'Duży kwadrat ma bok długości ' + big + ' cm, a w samym środku wycięto z niego mały kwadrat o boku ' + sm + ' cm. Ile cm² wynosi pole pozostałej ramki?',
        ans + ' cm²', [((big - sm) * (big - sm)) + ' cm²', (big * big + sm * sm) + ' cm²', (big * 4 - sm * 4) + ' cm²'],
        'Pole ramki = ' + big + ' × ' + big + ' − ' + sm + ' × ' + sm + ' = ' + (big * big) + ' − ' + (sm * sm) + ' = ' + ans + ' cm²。', { mode: 'fill' });
    },
    function () { // T10 梯形倒放（平行的兩條是左右邊）概念
      var top = H.ri(5, 9), bot = top + H.ri(4, 6), h = H.ri(6, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(1, 'Trapez leży bokiem; jego dwa równoległe boki (lewy i prawy) mają długości ' + top + ' cm i ' + bot + ' cm, a odległość pozioma między tymi równoległymi bokami wynosi ' + h + ' cm. Ile cm² wynosi jego pole?',
        area + ' cm²', [((top + bot) * h) + ' cm²', (bot * h) + ' cm²', (area - h) + ' cm²'],
        'To para równoległych boków stanowi podstawy trapezu, a odległość prostopadła między nimi to wysokość: (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 = ' + area + ' cm²。', { mode: 'fill' });
    },
    function () { // T11 組合圖形：兩個梯形對稱拼成六邊形
      var top = H.ri(6, 10), bot = top + H.ri(4, 8), h = H.ri(4, 7);
      var tot = (top + bot) * h; // 2 * ((top+bot)*h/2)
      return H.mkQ(1, 'Sześciokąt powstał ze złożenia dwóch jednakowych trapezów wzdłuż ich dolnych podstaw; każdy trapez ma górną podstawę ' + top + ' cm, dolnej podstawie ' + bot + ' cm i wysokości ' + h + ' cm. Ile cm² wynosi łączne pole sześciokąta?',
        tot + ' cm²', [Math.round(tot / 2) + ' cm²', (tot * 2) + ' cm²', (bot * h * 2) + ' cm²'],
        'Suma pól dwóch jednakowych trapezów = (' + top + ' + ' + bot + ') × ' + h + ' ÷ 2 × 2 = (' + top + ' + ' + bot + ') × ' + h + ' = ' + tot + ' cm²。', { mode: 'fill' });
    },
    function () { // T12 梯形定義（香港標準：只有一組對邊平行）
      return H.mkQ(1, 'Zgodnie z definicją w programie nauczania matematyki w Hongkongu, którą z poniższych cech ma trapez?',
        'Ma tylko jedną parę boków równoległych', ['Ma dwie pary boków równoległych', 'Wszystkie cztery boki są zawsze równe', 'Zawsze ma dwa kąty proste'],
        'W programie nauczania Hongkongu trapez to czworokąt mający „tylko jedną parę boków równoległych” (równoległobok nie jest trapezem).', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 已知面積、上底、下底，反推高（必先乘 2！）
      var top = H.ri(5, 9), bot = top + H.ri(3, 7), h = H.ri(5, 10);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Pole trapezu wynosi ' + area + ' cm², górna podstawa wynosi ' + top + ' cm, a dolna podstawa wynosi ' + bot + ' cm. Ile cm wynosi jego wysokość?',
        h + ' cm', [H.fmt(area / (top + bot), 1) + ' cm', (h * 2) + ' cm', (h + 2) + ' cm'],
        'Wysokość = pole × 2 ÷ (górna podstawa + dolna podstawa) = ' + area + ' × 2 ÷ (' + top + ' + ' + bot + ') = ' + (area * 2) + ' ÷ ' + (top + bot) + ' = ' + h + ' cm。',
        { mode: 'fill', trap: 'Zapomniano pomnożyć przez 2 przy obliczaniu wysokości trapezu' });
    },
    function () { // T14 [陷阱] 已知面積、高、下底，反推上底
      var top = H.ri(4, 9), bot = top + H.ri(4, 8), h = H.ri(4, 8);
      if (((top + bot) * h) % 2 !== 0) bot += 1;
      var area = ((top + bot) * h) / 2;
      return H.mkQ(2, 'Pole trapezu wynosi ' + area + ' cm², a wysokość wynosi ' + h + ' cm, a dolna podstawa wynosi ' + bot + ' cm. Oblicz długość jego górnej podstawy w cm.',
        top + ' cm', [Math.max(1, Math.round(area / h - bot)) + ' cm', (top + bot) + ' cm', (top + 2) + ' cm'],
        'Górna podstawa + dolna podstawa = ' + area + ' × 2 ÷ ' + h + ' = ' + (top + bot) + ' cm; górna podstawa = ' + (top + bot) + ' − ' + bot + ' = ' + top + ' cm。',
        { mode: 'fill', trap: 'Zapomniano odjąć dolnej podstawy lub pomnożyć przez 2 przy obliczaniu górnej podstawy' });
    },
    function () { // T15 [陷阱] 靠牆圍梯形菜園（周界減高得上下底之和！）
      var fence = H.pick([36, 40, 44, 48]), h = H.pick([10, 12, 14]);
      var sumBases = fence - h;
      var area = (sumBases * h) / 2;
      return H.mkQ(2, 'Pan Jan użył ' + fence + ' m płotu, aby przy ścianie ogrodzić grządkę w kształcie trapezu prostokątnego (strona przy ścianie nie wymaga płotu, a bok prostopadły do ściany ma długość równą wysokości, czyli ' + h + ' m). Ile metrów kwadratowych wynosi pole grządki?',
        area + ' m²', [((fence * h) / 2) + ' m²', (sumBases * h) + ' m²', ((fence - 2 * h) * h / 2) + ' m²'],
        'Górna podstawa + dolna podstawa = długość płotu - wysokość = ' + fence + ' − ' + h + ' = ' + sumBases + ' m; pole = ' + sumBases + ' × ' + h + ' ÷ 2 = ' + area + ' m²。',
        { mode: 'fill', trap: 'Przy trapezie przy ścianie nie trzeba znać długości każdej z podstaw osobno' });
    },
    function () { // T16 [陷阱] 梯形中剪去最大平行四邊形，求餘下三角形面積
      var top = H.ri(6, 10), bot = top + H.ri(4, 10), h = H.ri(5, 9);
      if (((bot - top) * h) % 2 !== 0) bot += 1;
      var triArea = ((bot - top) * h) / 2;
      return H.mkQ(2, 'Z trapezu o górnej podstawie ' + top + ' cm, dolnej podstawie ' + bot + ' cm i wysokości ' + h + ' cm wycięto największy możliwy równoległobok. Ile cm² wynosi pole pozostałej części?',
        triArea + ' cm²', [(top * h) + ' cm²', (((top + bot) * h) / 2) + ' cm²', ((bot - top) * h) + ' cm²'],
        'Podstawa największego równoległoboku = górna podstawa ' + top + ' cm, pozostała część to trójkąt (podstawa ' + (bot - top) + ' cm i wysokości ' + h + ' cm), pole = (' + bot + ' − ' + top + ') × ' + h + ' ÷ 2 = ' + triArea + ' cm²。',
        { mode: 'fill', trap: 'Po wycięciu największego równoległoboku z trapezu pozostaje trójkąt' });
    },
    function () { // T17 [陷阱] 堆疊原木總數（借用梯形面積公式）
      var top = H.ri(4, 7), layers = H.ri(5, 8), bot = top + layers - 1;
      var tot = ((top + bot) * layers) / 2;
      return H.mkQ(2, 'W tartaku ułożono kłody w kształt trapezu: w najwyższej warstwie jest ' + top + ' szt., w każdej kolejnej warstwie poniżej jest o 1 kłodę więcej, a w najniższej warstwie jest ' + bot + ' szt.; ułożono łącznie ' + layers + ' warstw. Ile kłód znajduje się w całym stosie?',
        tot + ' (boki)', [((top + bot) * layers) + ' (boki)', (((top + bot) * (layers - 1)) / 2) + ' (boki)', (tot + layers) + ' (boki)'],
        'Łączna liczba kłód = (górna warstwa + dolna warstwa) × liczba warstw ÷ 2 = (' + top + ' + ' + bot + ') × ' + layers + ' ÷ 2 = ' + tot + ' nóg.',
        { mode: 'fill', trap: 'Częsty błąd: obliczanie liczby warstw kłód jako dół minus góra' });
    },
    function () { // T18 [陷阱] 兩個正方形並排重疊（扣減重疊區）
      var s1 = H.ri(8, 12), s2 = H.ri(6, 9), ov = H.ri(10, 20);
      var ans = s1 * s1 + s2 * s2 - ov;
      return H.mkQ(2, 'Dwa kwadraty o bokach ' + s1 + ' cm oraz ' + s2 + ' cm leżą płasko, częściowo na siebie zachodząc; pole części wspólnej wynosi ' + ov + ' cm². Jaką łączną powierzchnię stołu w cm² zakrywają?',
        ans + ' cm²', [(s1 * s1 + s2 * s2) + ' cm²', (s1 * s1 + s2 * s2 - 2 * ov) + ' cm²', (s1 * s1 + s2 * s2 + ov) + ' cm²'],
        'Zakryte pole = suma pól obu kwadratów - pole części wspólnej (odejmujemy tylko 1 raz) = ' + (s1 * s1) + ' + ' + (s2 * s2) + ' − ' + ov + ' = ' + ans + ' cm²。',
        { mode: 'fill', trap: 'Pole części wspólnej odjęto za dużo razy lub zapomniano je odjąć' });
    },
    function () { // T19 [高階] 凸字形 / 箭咀組合多邊形面積（列式應用題）
      var bodyL = H.ri(10, 16), bodyW = H.ri(4, 8);
      var headBase = bodyW + H.ri(4, 8), headH = H.ri(6, 10);
      if ((headBase * headH) % 2 !== 0) headH += 1;
      var ans = bodyL * bodyW + (headBase * headH) / 2;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) Strzałka składa się z prostokątnego trzonka (długość ' + bodyL + ' cm i szerokość ' + bodyW + ' cm) oraz grotu w kształcie trójkąta równoramiennego (podstawa ' + headBase + ' cm i wysokości ' + headH + ' cm), połączonych bez zachodzenia na siebie. Oblicz pole całej strzałki:',
        ans + ' cm²', [(bodyL * bodyW + headBase * headH) + ' cm²', (bodyL * headBase) + ' cm²', (ans - bodyW) + ' cm²'],
        'Prostokątny trzonek = ' + bodyL + ' × ' + bodyW + ' = ' + (bodyL * bodyW) + ' cm²; trójkątny grot = ' + headBase + ' × ' + headH + ' ÷ 2 = ' + ((headBase * headH) / 2) + ' cm²; pole całkowite = ' + (bodyL * bodyW) + ' + ' + ((headBase * headH) / 2) + ' = ' + ans + ' cm².',
        { mode: 'word', trap: 'Zapomniano podzielić przez 2 pole trójkąta po podziale wielokąta złożonego' });
    },
    function () { // T20 [高階] 長方形內剪出梯形＋三角形留白（填補法）
      var L = H.ri(16, 22), W = H.ri(10, 14);
      var top = H.ri(6, 10), bot = L - 2;
      if (((top + bot) * W) % 2 !== 0) bot -= 1;
      var trapA = ((top + bot) * W) / 2;
      var leftA = L * W - trapA;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) Z prostokątnego kartonu o długości ' + L + ' cm i szerokość ' + W + ' cm prostokątnego plakatu wycięto trapez o górnej podstawie ' + top + ' cm, dolnej podstawie ' + bot + ' cm i wysokości ' + W + ' cm. Ile centymetrów kwadratowych wynosi łączne pole pozostałych ścinków papieru?',
        leftA + ' cm²', [trapA + ' cm²', (L * W - (top + bot) * W) + ' cm²', (leftA + 10) + ' cm²'],
        'Pole prostokąta = ' + L + ' × ' + W + ' = ' + (L * W) + ' cm²; pole trapezu = (' + top + ' + ' + bot + ') × ' + W + ' ÷ 2 = ' + trapA + ' cm²; pozostała część = ' + (L * W) + ' − ' + trapA + ' = ' + leftA + ' cm².',
        { mode: 'word', trap: 'Pytanie dotyczy pozostałych ścinków, a nie wyciętego trapezu' });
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
  var B = root.LM_MATH_BANKS_BY_LANG['pl'];
  B.P5 = B.P5 || {};

  // =========================================================================
  // 13. MATH-P5-13-VOL1：體積（一）：cm³、m³ 與分層點數（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-13-VOL1'] = [
    function () { // T01 1 立方厘米的定義
      return H.mkQ(1, 'Jaką długość krawędzi ma sześcienny klocek, którego objętość wynosi dokładnie 1 centymetr sześcienny (1 cm³)?',
        '1 centymetr', ['1 m', '10 cm', '1 milimetr'],
        '1 cm × 1 cm × 1 cm = 1 cm³, więc długość krawędzi wynosi 1 centymetr.', { mode: 'mc' });
    },
    function () { // T02 1 立方米的定義
      return H.mkQ(1, 'Jaka jest objętość dużego kontenera w kształcie sześcianu o krawędzi 1 metra?',
        '1 metr sześcienny (1 m³)', ['1 metr kwadratowy (1 m²)', '100 centymetrów sześciennych (100 cm³)', '1000 centymetrów sześciennych (1000 cm³)'],
        '1 m × 1 m × 1 m = 1 m³ (jednostką objętości są jednostki sześcienne, a nie kwadratowe).', { mode: 'mc' });
    },
    function () { // T03 選擇合適的體積單位（物件估計）
      var pack = H.pick([
        ['Przestrzeń klasy szkolnej', 'metr sześcienny (m³)', 'centymetr sześcienny (cm³)', 'metr kwadratowy (m²)', 'centymetr (cm)'],
        ['Objętość gumki do mazania', 'centymetr sześcienny (cm³)', 'metr sześcienny (m³)', 'centymetr kwadratowy (cm²)', 'milimetr (mm)'],
        ['Objętość autobusu piętrowego', 'metr sześcienny (m³)', 'centymetr sześcienny (cm³)', 'metr kwadratowy (m²)', 'kilometr (km)'],
        ['Objętość kartonika z napojem', 'centymetr sześcienny (cm³)', 'metr sześcienny (m³)', 'centymetr kwadratowy (cm²)', 'metr (m)']
      ]);
      return H.mkQ(1, 'Do pomiaru cechy „ ' + pack[0] + '” – która z poniższych jednostek jest najbardziej odpowiednia?',
        pack[1], [pack[2], pack[3], pack[4]],
        'Do dużych przestrzeni (klasa, autobus, kontener) używamy metrów sześciennych (m³), a do małych przedmiotów (gumka, piórnik, kartonik z napojem) – centymetrów sześciennych (cm³).', { mode: 'mc' });
    },
    function () { // T04 兩層積木分層點數
      var l1 = H.ri(6, 12), l2 = H.ri(2, l1 - 2), tot = l1 + l2;
      return H.mkQ(1, 'Z małych sześcianów o objętości 1 cm³ zbudowano bryłę: w dolnej warstwie jest ' + l1 + ' szt., a w górnej warstwie ' + l2 + ' szt. Jaka jest objętość tej bryły w cm³?',
        tot + ' cm³', [(l1 * l2) + ' cm³', l1 + ' cm³', (tot + 2) + ' cm³'],
        'Dodajemy warstwami: ' + l1 + ' + ' + l2 + ' = ' + tot + ' szt. = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T05 三層金字塔形積木點數
      var l1 = H.ri(8, 12), l2 = H.ri(4, 7), l3 = H.ri(1, 3), tot = l1 + l2 + l3;
      return H.mkQ(1, 'Trzywarstwowa bryła zbudowana z klocków 1 cm³ ma od dołu do góry odpowiednio ' + l1 + ' szt., ' + l2 + ' szt. i ' + l3 + ' szt. Jaka jest łączna objętość tej bryły w cm³?',
        tot + ' cm³', [(l1 + l2) + ' cm³', (l1 * 3) + ' cm³', (tot - l3) + ' cm³'],
        'Objętość całkowita = ' + l1 + ' + ' + l2 + ' + ' + l3 + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T06 體積守恆（改變形狀不改體積）
      var n = H.ri(12, 24);
      var p = H.pickTwo(H.NAMES);
      return H.mkQ(1, p[0] + ' i ' + p[1] + ' użyli po ' + n + ' klocków 1 cm³: ' + p[0] + ' zbudował(a) prostopadłościan, a ' + p[1] + ' zbudował(a) schodki. Czyja bryła ma większą objętość?',
        'Są równe, obie mają ' + n + ' cm³', [p[0] + ' ma większą bryłę', p[1] + ' ma większą bryłę', 'Nie można porównać'],
        'Jeśli liczba użytych klocków 1 cm³ jest taka sama i nie zachodzą na siebie, to niezależnie od ułożenia objętość zawsze wynosi ' + n + ' cm³。', { mode: 'mc' });
    },
    function () { // T07 長方體行列層點數（每層排數 × 層數）
      var r = H.ri(3, 5), c = H.ri(2, 4), h = H.ri(2, 4);
      var tot = r * c * h;
      return H.mkQ(1, 'Z klocków 1 cm³ budujemy prostopadłościan: w każdym rzędzie kładziemy ' + r + ' szt., układamy ' + c + ' rzędów na jedną warstwę i nakładamy ' + h + ' warstw. Jaka jest objętość w cm³?',
        tot + ' cm³', [(r * c) + ' cm³', (r + c + h) + ' cm³', (tot + r) + ' cm³'],
        'W każdej warstwie jest ' + r + ' × ' + c + ' = ' + (r * c) + ' szt., łącznie ' + h + ' warstw = ' + (r * c) + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T08 2 cm 邊長小積木拼合（留意每粒不是 1 cm³！）
      var n = H.ri(4, 9);
      var ans = n * 8;
      return H.mkQ(1, 'Objętość każdego małego klocka sześciennego wynosi 8 cm³. Z ' + n + ' takich klocków zbudowano bryłę. Jaka jest jej łączna objętość w cm³?',
        ans + ' cm³', [n + ' cm³', (n * 2) + ' cm³', (n * 4) + ' cm³'],
        'Objętość całkowita = ' + n + ' × 8 = ' + ans + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 補齊成大正方體還差多少粒（2×2×2 或 3×3×3）
      var side = H.pick([2, 3]);
      var full = side * side * side;
      var cur = H.ri(Math.floor(full / 2), full - 2);
      var need = full - cur;
      return H.mkQ(1, 'Obecnie jest ' + cur + ' klocków 1 cm³. Ile co najmniej klocków trzeba jeszcze dodać, aby zbudować pełny sześcian o krawędzi ' + side + ' cm?',
        need + ' kropek', [(side * side - cur > 0 ? side * side - cur : need + 3) + ' kropek', full + ' kropek', (need + 2) + ' kropek'],
        'Sześcian o krawędzi ' + side + ' cm wymaga łącznie ' + side + ' × ' + side + ' × ' + side + ' = ' + full + ' szt., brakuje jeszcze ' + full + ' − ' + cur + ' = ' + need + ' kropek.', { mode: 'fill' });
    },
    function () { // T10 比較兩物件體積大小（單位統一）
      var v1 = H.ri(18, 35), v2 = v1 + H.ri(5, 14);
      return H.mkQ(1, 'Bryła A jest zbudowana z ' + v1 + ' klocków 1 cm³, a bryła B z ' + v2 + ' klocków 1 cm³. O ile cm³ większa jest objętość bryły B od bryły A?',
        (v2 - v1) + ' cm³', [(v1 + v2) + ' cm³', v2 + ' cm³', (v2 - v1 + 2) + ' cm³'],
        'Różnica = ' + v2 + ' − ' + v1 + ' = ' + (v2 - v1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 拆開正方體每層相等
      var layer = H.pick([4, 9, 16]), h = H.ri(2, 4);
      var tot = layer * h;
      return H.mkQ(1, 'Pełny graniastosłup ma w każdej warstwie ' + layer + ' klocków 1 cm³ i składa się z ' + h + ' warstw. Jaka jest objętość całkowita w cm³?',
        tot + ' cm³', [(layer + h) + ' cm³', layer + ' cm³', (tot + layer) + ' cm³'],
        'Objętość całkowita = ' + layer + ' × ' + h + ' = ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 區分體積與面積概念
      return H.mkQ(1, 'Które z poniższych określeń opisuje „objętość” przedmiotu?',
        'Wielkość przestrzeni zajmowanej przez książkę', ['Wielkość okładki książki', 'Suma długości czterech krawędzi okładki książki', 'Masa książki'],
        'Wielkość przestrzeni zajmowanej przez przedmiot nazywamy „objętością”; wielkość powierzchni to pole, a długość brzegu to obwód.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 1 立方米 ＝ 1,000,000 立方厘米（百萬進率大陷阱！）
      var m3 = H.ri(2, 5);
      return H.mkQ(2, m3 + ' metrów sześciennych (' + m3 + ' m³) – ile to centymetrów sześciennych (cm³)? (Uwaga: przelicznik to nie 100!)',
        (m3 * 1000000).toLocaleString('en-US') + ' cm³',
        [(m3 * 100).toLocaleString('en-US') + ' cm³', (m3 * 1000).toLocaleString('en-US') + ' cm³', (m3 * 10000).toLocaleString('en-US') + ' cm³'],
        '1 m = 100 cm, więc 1 m³ = 100 × 100 × 100 = 1 000 000 cm³; ' + m3 + ' m³ = ' + (m3 * 1000000).toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Błędne mnożenie przez 100 lub 1000 przy zamianie m³ na cm³' });
    },
    function () { // T14 [陷阱] 隱藏底層積木分層點數
      var top = H.ri(2, 4), visibleBase = H.ri(3, 5);
      var base = visibleBase + top; // 頂層下方必有被遮擋的底層積木
      var tot = base + top;
      return H.mkQ(2, 'Dwuwarstwową pełną bryłę zbudowano z klocków 1 cm³ (bez wiszących klocków): w górnej warstwie jest ' + top + ' szt., a patrząc z góry, w dolnej warstwie widocznych jest (niezakrytych przez górną warstwę) ' + visibleBase + ' szt. Jaka jest łączna objętość tej bryły w cm³?',
        tot + ' cm³', [(visibleBase + top) + ' cm³', (visibleBase + 2 * top + 1) + ' cm³', (base) + ' cm³'],
        'Bezpośrednio pod górną warstwą ( ' + top + ' szt.) ukryta jest taka sama liczba ( ' + top + ' szt.) klocków z dolnej warstwy! Zatem w dolnej warstwie jest łącznie ' + visibleBase + ' + ' + top + ' = ' + base + ' szt., objętość całkowita = ' + base + ' + ' + top + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Pominięto ukryte klocki dolnej warstwy zasłonięte przez górną warstwę' });
    },
    function () { // T15 [陷阱] 從大長方體挖空核心（空心框體積）
      var L = 4, W = 4, Hh = H.pick([2, 3]);
      var full = L * W * Hh;
      var hole = 2 * 2 * Hh;
      var ans = full - hole;
      return H.mkQ(2, 'Prostopadłościan z klocków o wymiarach 4×4× ' + Hh + ' (w cm) ma wydrążony przez środek od góry do dołu otwór o wymiarach 2×2× ' + Hh + ' cm. Jaka jest objętość pozostałych klocków w cm³?',
        ans + ' cm³', [full + ' cm³', (full - 4) + ' cm³', (ans - 4) + ' cm³'],
        'Całość = 4 × 4 × ' + Hh + ' = ' + full + ' cm³; otwór = 2 × 2 × ' + Hh + ' = ' + hole + ' cm³; pozostało = ' + full + ' − ' + hole + ' = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Zapomniano pomnożyć otwór przelotowy przez wysokość (liczbę warstw)' });
    },
    function () { // T16 [陷阱] 階梯形立體（3 級台階每級闊度相同）
      var w = H.ri(2, 4);
      var tot = (3 + 2 + 1) * w;
      return H.mkQ(2, 'Z klocków 1 cm³ zbudowano pełne 3-stopniowe schody: każdy stopień ma szerokość ' + w + ' szt., 1. stopień ma wysokość 1 klocka, 2. stopień – 2 klocków, a 3. stopień – 3 klocków. Jaka jest objętość całkowita w cm³?',
        tot + ' cm³', [(3 * w) + ' cm³', (9 * w) + ' cm³', (tot + w) + ' cm³'],
        'Każdy przekrój z boku ma 1 + 2 + 3 = 6 szt., a szerokość to ' + w + ' szt., objętość całkowita = 6 × ' + w + ' = ' + tot + ' cm³。',
        { mode: 'fill', trap: 'Pominięto wewnętrzne klocki podpierające stopnie schodów' });
    },
    function () { // T17 [陷阱] 單位比較（0.5 m³ vs 50,000 cm³）
      return H.mkQ(2, 'Porównaj „0.5 metra sześciennego” oraz „50 000 centymetrów sześciennych” – która objętość jest większa?',
        '0.5 metra sześciennego jest większe', ['50 000 centymetrów sześciennych jest większe', 'Oba są równe', 'Nie można porównać'],
        '0.5 m³ = 0.5 × 1 000 000 = 500 000 cm³, czyli 10 razy więcej niż 50 000 cm³!',
        { mode: 'mc', trap: 'Błędne założenie, że 1 m³ = 100 000 cm³' });
    },
    function () { // T18 [陷阱] 每個小正方體邊長 2 cm（體積是 8 cm³ 而非 2 cm³）
      var cnt = H.ri(5, 11);
      var ans = cnt * 8;
      return H.mkQ(2, 'Jeśli z ' + cnt + ' małych sześcianów o krawędzi 2 cm ułożono w bryłę. Jaka jest łączna objętość tej bryły w cm³? (Uwaga na objętość jednego sześcianu!)',
        ans + ' cm³', [(cnt * 2) + ' cm³', (cnt * 4) + ' cm³', (cnt * 6) + ' cm³'],
        'Objętość jednego sześcianu o krawędzi 2 cm = 2 × 2 × 2 = 8 cm³; objętość całkowita = ' + cnt + ' × 8 = ' + ans + ' cm³。',
        { mode: 'fill', trap: 'Błędnie obliczono objętość sześcianu o krawędzi 2 cm jako 2 lub 4 cm³' });
    },
    function () { // T19 [高階] 已知分層格網頂視高度圖求總體積（列式應用題）
      var a = H.ri(2, 4), b = H.ri(1, 3), c = H.ri(2, 3), d = H.ri(1, 2);
      var sum = a + b + c + d;
      var unitVol = H.pick([1, 8]);
      var side = unitVol === 1 ? 1 : 2;
      var ans = sum * unitVol;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) Na planszy o polach 2×2 ułożono w górę klocki sześcienne o krawędzi ' + side + ' cm; liczby klocków ułożonych na czterech polach wynoszą odpowiednio ' + a + ' szt., ' + b + ' szt., ' + c + ' szt. i ' + d + ' szt. Ile centymetrów sześciennych wynosi łączna objętość całej bryły?',
        ans + ' centymetrów sześciennych', [sum + ' centymetrów sześciennych', (sum * side) + ' centymetrów sześciennych', (ans + unitVol) + ' centymetrów sześciennych'],
        'Łączna liczba klocków = ' + a + ' + ' + b + ' + ' + c + ' + ' + d + ' = ' + sum + ' szt.; objętość jednego klocka = ' + side + ' × ' + side + ' × ' + side + ' = ' + unitVol + ' cm³; objętość całkowita = ' + sum + ' × ' + unitVol + ' = ' + ans + ' centymetrów sześciennych.',
        { mode: 'word', trap: 'Zsumowanie klocków na wielu polach i pomnożenie przez objętość jednego klocka' });
    },
    function () { // T20 [高階] 補滿 3×3×3 正方體所需積木費用
      var have = H.ri(14, 21), need = 27 - have, price = H.pick([2.5, 3.5, 4.5]);
      var cost = H.rd(need * price, 1);
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) Janek ma teraz ' + have + ' drewnianych kostek 1 cm³ i chce dokupić kostki, aby zbudować pełny sześcian o wymiarach 3 cm × 3 cm × 3 cm. Jeśli jedna kostka kosztuje ' + price.toFixed(1) + ' zł, ile najmniej złotych musi zapłacić?',
        H.money(cost), [H.money(H.rd(27 * price, 1)), H.money(H.rd((9 - have > 0 ? 9 - have : need + 2) * price, 1)), H.money(H.rd(have * price, 1))],
        'Duży sześcian wymaga 3 × 3 × 3 = 27 kostek; trzeba dokupić 27 - ' + have + ' = ' + need + ' szt.; koszt = ' + need + ' × ' + price.toFixed(1) + ' = ' + H.fmt(cost, 1) + ' zł.',
        { mode: 'word', trap: 'Obliczenie brakujących kostek do pełnego sześcianu i pomnożenie przez cenę jednostkową' });
    }
  ];

  // =========================================================================
  // 14. MATH-P5-14-VOL2：長方體與正方體的體積（20 種題型）
  // =========================================================================
  B.P5['MATH-P5-14-VOL2'] = [
    function () { // T01 長方體體積基本計算（附 SVG）
      var L = H.ri(6, 12), W = H.ri(3, 7), Hh = H.ri(4, 8), vol = L * W * Hh;
      return H.mkQ(1, 'Spójrz na rysunek i oblicz objętość tego prostopadłościanu:',
        vol + ' cm³', [(L * W) + ' cm³', ((L + W + Hh) * 4) + ' cm³', (2 * (L * W + W * Hh + L * Hh)) + ' cm³'],
        'Objętość prostopadłościanu = długość × szerokość × wysokość = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' cm³。',
        { mode: 'fill', svg: H.SVG5.cuboid(L, W, Hh, 'cm') });
    },
    function () { // T02 正方體體積基本計算（附 SVG）
      var s = H.ri(3, 9), vol = s * s * s;
      return H.mkQ(1, 'Pudełko prezentowe w kształcie sześcianu ma krawędź długości ' + s + ' cm. Jaka jest jego objętość w cm³?',
        vol + ' cm³', [(s * s) + ' cm³', (s * s * 6) + ' cm³', (s * 12) + ' cm³'],
        'Objętość sześcianu = krawędź × krawędź × krawędź = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³ (nie pomyl tego z polem powierzchni 6×krawędź² ani z krawędź×3!).',
        { mode: 'fill', svg: H.SVG5.cuboid(s, s, s, 'cm') });
    },
    function () { // T03 已知底面積與高求體積
      var baseA = H.ri(24, 65), Hh = H.ri(4, 9), vol = baseA * Hh;
      return H.mkQ(1, 'Akwarium w kształcie prostopadłościanu ma pole podstawy ' + baseA + ' cm², a wysokość wynosi ' + Hh + ' cm. Jaka jest jego objętość w cm³?',
        vol + ' cm³', [(baseA + Hh) + ' cm³', (baseA * Hh * 2) + ' cm³', (vol + baseA) + ' cm³'],
        'Objętość = pole podstawy × wysokość = ' + baseA + ' × ' + Hh + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T04 已知體積、長、闊，反推高
      var L = H.ri(6, 10), W = H.ri(4, 7), Hh = H.ri(5, 9), vol = L * W * Hh;
      return H.mkQ(1, 'Drewniana skrzynia w kształcie prostopadłościanu ma objętość ' + vol + ' cm³, długość ' + L + ' cm, szerokość ' + W + ' cm. Ile cm wynosi jego wysokość?',
        Hh + ' cm', [(vol / L) + ' cm', (Hh + 2) + ' cm', (vol - L * W) + ' cm'],
        'Wysokość = objętość ÷ długość ÷ szerokość = ' + vol + ' ÷ (' + L + ' × ' + W + ') = ' + vol + ' ÷ ' + (L * W) + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T05 已知體積與底面積反推高
      var baseA = H.pick([25, 36, 40, 48, 50]), Hh = H.ri(6, 12), vol = baseA * Hh;
      return H.mkQ(1, 'Klocek w kształcie prostopadłościanu ma objętość ' + vol + ' cm³, a pole podstawy ' + baseA + ' cm². Jaka jest jego wysokość w cm?',
        Hh + ' cm', [(Hh * 2) + ' cm', (vol - baseA) + ' cm', (Hh + 3) + ' cm'],
        'Wysokość = objętość ÷ pole podstawy = ' + vol + ' ÷ ' + baseA + ' = ' + Hh + ' cm。', { mode: 'fill' });
    },
    function () { // T06 已知正方體體積反推邊長（常見立方數）
      var s = H.pick([3, 4, 5, 6, 7, 10]), vol = s * s * s;
      return H.mkQ(1, 'Objętość sześcianu wynosi ' + vol + ' cm³. Jaka jest długość jego krawędzi w cm?',
        s + ' cm', [Math.round(vol / 3) + ' cm', (s * s) + ' cm', (s + 1) + ' cm'],
        'Ponieważ ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ', więc krawędź sześcianu ma długość ' + s + ' cm (nie dziel objętości przez 3!).', { mode: 'fill' });
    },
    function () { // T07 長方體貨櫃體積（立方米）
      var L = H.ri(5, 10), W = H.ri(2, 4), Hh = H.ri(2, 4), vol = L * W * Hh;
      return H.mkQ(1, 'Kontener w kształcie prostopadłościanu ma długość ' + L + ' m i szerokość ' + W + ' m, wysokość ' + Hh + ' m. Jaka jest jego objętość w metrach sześciennych?',
        vol + ' m³', [((L + W + Hh) * 4) + ' m³', (L * W) + ' m³', (vol + L) + ' m³'],
        'Objętość = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + vol + ' m³。', { mode: 'fill' });
    },
    function () { // T08 小數邊長長方體體積
      var L = H.pick([4.5, 6.5, 8.5]), W = 4, Hh = H.pick([2.5, 3.5, 5]);
      var vol = H.rd(L * W * Hh, 1);
      return H.mkQ(1, 'Prostopadłościan ma długość ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + Hh + ' cm. Oblicz jego objętość:',
        H.fmt(vol, 1) + ' cm³', [H.fmt(L * W, 1) + ' cm³', H.fmt(vol * 2, 1) + ' cm³', H.fmt(vol + 10, 1) + ' cm³'],
        'Objętość = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + H.fmt(L * W, 1) + ' × ' + Hh + ' = ' + H.fmt(vol, 1) + ' cm³。', { mode: 'fill' });
    },
    function () { // T09 已知正方體一面面積求體積
      var s = H.ri(4, 9), faceA = s * s, vol = s * s * s;
      return H.mkQ(1, 'Pole jednej ściany sześcianu wynosi ' + faceA + ' cm². Jaka jest jego objętość w cm³?',
        vol + ' cm³', [(faceA * 6) + ' cm³', (faceA * 4) + ' cm³', (s * 12) + ' cm³'],
        'Ponieważ ' + s + ' × ' + s + ' = ' + faceA + ', więc długość krawędzi wynosi ' + s + ' cm; objętość = ' + faceA + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T10 體積比較（長方體 vs 正方體）
      var s = 6, L = 8, W = 5, Hh = 5; // 216 vs 200
      var diff = s * s * s - L * W * Hh;
      return H.mkQ(1, 'Sześcian A ma krawędź długości ' + s + ' cm, a prostopadłościan B ma długość ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + Hh + ' cm. O ile cm³ różnią się ich objętości?',
        diff + ' cm³', [(s * s * s) + ' cm³', (L * W * Hh) + ' cm³', (diff + 10) + ' cm³'],
        'A = 6×6×6 = 216 cm³; B = 8×5×5 = 200 cm³; różnica = 216 - 200 = ' + diff + ' cm³。', { mode: 'fill' });
    },
    function () { // T11 兩個相同長方體拼合總體積
      var L = H.ri(5, 9), W = H.ri(3, 6), Hh = H.ri(3, 5);
      var tot = 2 * L * W * Hh;
      return H.mkQ(1, 'Połączono 2 jednakowe cegły o długości ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + Hh + ' cm. Jaka jest ich łączna objętość w cm³?',
        tot + ' cm³', [(L * W * Hh) + ' cm³', (tot * 2) + ' cm³', (tot + L * W) + ' cm³'],
        'Objętość jednej cegły = ' + L + ' × ' + W + ' × ' + Hh + ' = ' + (L * W * Hh) + ' cm³; dwie cegły mają łącznie ' + tot + ' cm³。', { mode: 'fill' });
    },
    function () { // T12 已知正方體底面周界求體積
      var s = H.ri(3, 8), perim = s * 4, vol = s * s * s;
      return H.mkQ(1, 'Obwód podstawy sześcianu wynosi ' + perim + ' cm. Jaka jest jego objętość w cm³?',
        vol + ' cm³', [(perim * perim * perim) + ' cm³', (s * s) + ' cm³', (vol + s) + ' cm³'],
        'Długość boku = ' + perim + ' ÷ 4 = ' + s + ' cm; objętość = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' cm³。', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 裝正方體積木（逐邊取整，不可總體積相除！）
      var s = H.pick([2, 3]);
      var nx = H.ri(3, 4), ny = H.ri(2, 3), nz = H.ri(2, 3);
      var L = s * nx + 1, W = s * ny + 1, Hh = s * nz + 1;
      var exact = nx * ny * nz;
      var wrong = Math.floor((L * W * Hh) / (s * s * s));
      if (wrong === exact) wrong = exact + 3;
      return H.mkQ(2, 'Wewnętrzna długość pudełka w kształcie prostopadłościanu wynosi ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + Hh + ' cm. Ile maksymalnie sześciennych klocków o krawędzi ' + s + ' cm zmieści się w środku? (Klocków nie można ciąć)',
        exact + ' kropek', [wrong + ' kropek', (nx * ny) + ' kropek', (exact + nx) + ' kropek'],
        'Trzeba zaokrąglić w dół dla każdego wymiaru: na długość zmieści się ' + nx + ' szt. (zostaje 1 cm), na szerokość ' + ny + ' szt., na wysokość ' + nz + ' szt., więc maksymalnie zmieści się ' + nx + ' × ' + ny + ' × ' + nz + ' = ' + exact + ' szt. (nie wolno dzielić całkowitej objętości!).',
        { mode: 'fill', trap: 'Zaokrąglanie w dół dla każdego boku przy układaniu klocków' });
    },
    function () { // T14 [陷阱] 正方體邊長倍增（體積變 8 倍或 27 倍）
      var k = H.pick([2, 3]);
      var mult = k * k * k;
      return H.mkQ(2, 'Jeśli długość krawędzi sześcianu zwiększymy ' + k + ' -krotnie, ile razy zwiększy się jego objętość?',
        mult + ' razy', [k + ' razy', (k * k) + ' razy', (k * 6) + ' razy'],
        'Nowa objętość = (' + k + 'a) × (' + k + 'a) × (' + k + 'a) = ' + mult + ' a³, czyli ' + mult + ' razy!',
        { mode: 'mc', trap: 'Błędne założenie, że objętość rośnie k razy przy k-krotnym zwiększeniu krawędzi' });
    },
    function () { // T15 [陷阱] 從長方體切出最大正方體，求餘下體積
      var s = H.ri(4, 7), L = s + H.ri(3, 6), W = s + H.ri(1, 3);
      var total = L * W * s, cube = s * s * s, rem = total - cube;
      return H.mkQ(2, 'Z drewnianego klocka w kształcie prostopadłościanu o długości ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + s + ' cm wycięto największy możliwy sześcian. Jaka jest objętość pozostałej części w cm³?',
        rem + ' cm³', [cube + ' cm³', total + ' cm³', (rem - s) + ' cm³'],
        'Krawędź największego sześcianu jest ograniczona najkrótszym bokiem ' + s + ' cm, objętość = ' + s + '³ = ' + cube + ' cm³; pozostało = ' + total + ' − ' + cube + ' = ' + rem + ' cm³。',
        { mode: 'fill', trap: 'Krawędź największego sześcianu równa najkrótszej krawędzi' });
    },
    function () { // T16 [陷阱] 單位不統一（米與厘米混用求長方體體積）
      var L_m = H.pick([1.2, 1.5, 2]), W_cm = H.pick([20, 30, 40]), H_cm = H.pick([10, 15, 20]);
      var vol = Math.round(L_m * 100) * W_cm * H_cm;
      return H.mkQ(2, 'Drewniany słup w kształcie prostopadłościanu ma długość ' + L_m + ' m i szerokość ' + W_cm + ' cm i wysokości ' + H_cm + ' cm. Jaka jest jego objętość w centymetrach sześciennych?',
        vol.toLocaleString('en-US') + ' cm³',
        [Math.round(L_m * W_cm * H_cm).toLocaleString('en-US') + ' cm³', (vol / 10).toLocaleString('en-US') + ' cm³', (vol * 10).toLocaleString('en-US') + ' cm³'],
        L_m + ' m = ' + Math.round(L_m * 100) + ' cm; objętość = ' + Math.round(L_m * 100) + ' × ' + W_cm + ' × ' + H_cm + ' = ' + vol.toLocaleString('en-US') + ' cm³。',
        { mode: 'mc', trap: 'Nieujednolicone jednostki wymiarów prostopadłościanu' });
    },
    function () { // T17 [陷阱] 長方體鐵塊熔鑄成另一長方體（體積守恆反推高）
      var L1 = 12, W1 = 8, H1 = 5; // 480
      var L2 = 10, W2 = 6; // 60 -> H2 = 8
      var scale = H.pick([1, 2]);
      var vol = (L1 * scale) * W1 * H1;
      var h2 = vol / ((L2 * scale) * W2);
      return H.mkQ(2, 'Kawałek plasteliny w kształcie prostopadłościanu o długości ' + (L1 * scale) + ' cm i szerokość ' + W1 + ' cm i wysokości ' + H1 + ' cm ulepiono na nowo w prostopadłościan o długości ' + (L2 * scale) + ' cm i szerokość ' + W2 + ' cm. Jaka jest wysokość nowego prostopadłościanu w cm?',
        h2 + ' cm', [H1 + ' cm', (h2 + 2) + ' cm', (h2 * 2) + ' cm'],
        'Objętość bez zmian = ' + (L1 * scale) + ' × ' + W1 + ' × ' + H1 + ' = ' + vol + ' cm³; nowa wysokość = ' + vol + ' ÷ (' + (L2 * scale) + ' × ' + W2 + ') = ' + h2 + ' cm。',
        { mode: 'fill', trap: 'Obliczanie wysokości z zachowania objętości' });
    },
    function () { // T18 [陷阱] 無蓋厚木箱容量（高只減 1 倍厚度！）
      var t = 1;
      var L = H.ri(12, 18), W = H.ri(10, 14), Hh = H.ri(8, 12);
      var inL = L - 2 * t, inW = W - 2 * t, inH = Hh - t;
      var cap = inL * inW * inH;
      return H.mkQ(2, 'Otwarta od góry (bez wieka) gruba drewniana skrzynia w kształcie prostopadłościanu ma wymiary zewnętrzne: długość ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + Hh + ' cm, a grubość ścianki wynosi ' + t + ' cm. Jaka jest pojemność wewnętrzna tej skrzyni w cm³?',
        cap + ' cm³',
        [(inL * inW * (Hh - 2 * t)) + ' cm³', (L * W * Hh) + ' cm³', ((L - t) * (W - t) * (Hh - t)) + ' cm³'],
        'Długość wewnętrzna = ' + L + ' − 2 = ' + inL + ' cm, szerokość wewnętrzna = ' + W + ' − 2 = ' + inW + ' cm; ponieważ jest bez wieka, od wysokości odejmujemy tylko 1 grubość dna: ' + Hh + ' − 1 = ' + inH + ' cm; pojemność = ' + inL + ' × ' + inW + ' × ' + inH + ' = ' + cap + ' cm³。',
        { mode: 'fill', trap: 'Skrzynia bez wieka: od wysokości odejmuje się grubość tylko 1 raz' });
    },
    function () { // T19 [高階] 組合 L 形立體體積（分割法 / 填補法，列式應用題）
      var bigL = H.ri(10, 14), bigW = H.ri(6, 8), bigH = H.ri(7, 10);
      var cutL = H.ri(4, 6), cutH = H.ri(3, 5);
      var ans = bigL * bigW * bigH - cutL * bigW * cutH;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) Pełną rzeźbę z kamienia w kształcie litery L można traktować jako duży prostopadłościan o długości ' + bigL + ' cm i szerokość ' + bigW + ' cm i wysokości ' + bigH + ' cm, z którego górnej części odcięto mały prostopadłościan o długości ' + cutL + ' cm i szerokość ' + bigW + ' cm i wysokości ' + cutH + ' cm. Oblicz objętość rzeźby:',
        ans + ' centymetrów sześciennych', [(bigL * bigW * bigH) + ' centymetrów sześciennych', (bigL * bigW * bigH + cutL * bigW * cutH) + ' centymetrów sześciennych', (ans - cutL * cutH) + ' centymetrów sześciennych'],
        'Metoda dopełnienia: duży prostopadłościan - odcięty mały prostopadłościan = ' + bigL + ' × ' + bigW + ' × ' + bigH + ' − ' + cutL + ' × ' + bigW + ' × ' + cutH + ' = ' + (bigL * bigW * bigH) + ' − ' + (cutL * bigW * cutH) + ' = ' + ans + ' centymetrów sześciennych.',
        { mode: 'word', trap: 'Dopełnianie i odejmowanie w bryłach złożonych' });
    },
    function () { // T20 [高階] 長方體切割增減高反推原體積
      var s = H.ri(5, 8), dh = H.ri(3, 5), dVol = s * s * dh;
      var origH = s + dh, origVol = s * s * origH;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem obliczeń) Prostopadłościan o podstawie kwadratowej po skróceniu wysokości o ' + dh + ' cm staje się sześcianem o krawędzi ' + s + ' cm. Jaka była początkowa objętość tego prostopadłościanu w centymetrach sześciennych?',
        origVol + ' centymetrów sześciennych', [(s * s * s) + ' centymetrów sześciennych', dVol + ' centymetrów sześciennych', (origVol + s * s) + ' centymetrów sześciennych'],
        'Wszystkie boki podstawy początkowego prostopadłościanu mają długość ' + s + ' cm, początkowa wysokość = ' + s + ' + ' + dh + ' = ' + origH + ' cm; początkowa objętość = ' + s + ' × ' + s + ' × ' + origH + ' = ' + origVol + ' centymetrów sześciennych.',
        { mode: 'word', trap: 'Najpierw odtwórz początkową wysokość, potem oblicz objętość' });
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
      return H.mkQ(1, 'Przyjrzyj się siatce sześcianu na rysunku. Po złożeniu jej w sześcian, która ściana leży naprzeciwko ściany „ ' + letters[2] + '”?',
        letters[4], [letters[0], letters[1], letters[3]],
        'Ściany w jednym rzędzie oddzielone jednym polem są naprzeciwległe: „ ' + letters[2] + '” i „ ' + letters[4] + '” oddziela pole „ ' + letters[3] + '”, więc leżą naprzeciw siebie.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T02 1-4-1 上下蓋找對面（SVG）
      var nums = H.shuffle(['1', '2', '3', '4', '5', '6']);
      var cells = [
        { r: 0, c: 0, t: nums[0] },
        { r: 1, c: 0, t: nums[1] }, { r: 1, c: 1, t: nums[2] }, { r: 1, c: 2, t: nums[3] }, { r: 1, c: 3, t: nums[4] },
        { r: 2, c: 2, t: nums[5] }
      ];
      return H.mkQ(1, 'Przyjrzyj się siatce sześcianu na rysunku. Po złożeniu jej w sześcian, która ściana leży naprzeciwko ściany „ ' + nums[0] + '”?',
        nums[5], [nums[1], nums[2], nums[4]],
        'W siatce typu 1-4-1 dwie ściany w górnym i dolnym rzędzie (' + nums[0] + ' i ' + nums[5] + ') po złożeniu zawsze leżą naprzeciw siebie (góra i dół).',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T03 正方體基本性質（面、棱、頂點）
      return H.mkQ(1, 'Ile ścian, krawędzi i wierzchołków ma łącznie sześcian?',
        '6 ścian, 12 krawędzi, 8 wierzchołków',
        ['6 ścian, 8 krawędzi, 12 wierzchołków', '8 ścian, 12 krawędzi, 6 wierzchołków', '6 ścian, 12 krawędzi, 6 wierzchołków'],
        'Zarówno sześcian, jak i prostopadłościan mają 6 ścian, 12 krawędzi i 8 wierzchołków.', { mode: 'mc' });
    },
    function () { // T04 長方體的面的形狀
      return H.mkQ(1, 'Który z poniższych opisów 6 ścian prostopadłościanu jest „prawdziwy”?',
        'Maksymalnie 2 naprzeciwległe ściany mogą być kwadratami, a pozostałe 4 są prostokątami',
        ['Wszystkie 6 ścian musi być różnymi prostokątami', 'Maksymalnie 1 ściana może być kwadratem', 'Może mieć dokładnie 4 ściany będące kwadratami i 2 będące prostokątami'],
        'Prostopadłościan może mieć wszystkie 6 ścian będących prostokątami albo 2 naprzeciwległe ściany będące kwadratami i 4 jednakowe prostokątne ściany boczne; jeśli 4 ściany są kwadratami, bryła musi być sześcianem (wszystkie 6 ścian to kwadraty).', { mode: 'mc' });
    },
    function () { // T05 正方體棱長總和
      var s = H.ri(4, 15);
      return H.mkQ(1, 'Aby wygiąć z drutu szkielet sześcianu o krawędzi długości ' + s + ' cm, ile minimum centymetrów drutu potrzeba?',
        (s * 12) + ' cm', [(s * 6) + ' cm', (s * 8) + ' cm', (s * 4) + ' cm'],
        'Sześcian ma 12 równych krawędzi, łączna długość = ' + s + ' × 12 = ' + (s * 12) + ' cm.', { mode: 'fill' });
    },
    function () { // T06 長方體棱長總和
      var L = H.ri(7, 14), W = H.ri(4, 6), Hh = H.ri(3, 5);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(1, 'Ze słomek i plasteliny zbudowano szkielet prostopadłościanu o długości ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + Hh + ' cm. Jaka jest łączna długość wszystkich krawędzi w cm?',
        tot + ' cm', [((L + W + Hh) * 2) + ' cm', (L + W + Hh) + ' cm', (L * W * Hh) + ' cm'],
        'Prostopadłościan ma po 4 krawędzie długości, szerokości i wysokości: łączna długość = (' + L + ' + ' + W + ' + ' + Hh + ') × 4 = ' + tot + ' cm。', { mode: 'fill' });
    },
    function () { // T07 2-3-1 型展開圖找對面（SVG）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E', 'F']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] }, { r: 1, c: 3, t: ch[4] },
        { r: 2, c: 2, t: ch[5] }
      ];
      return H.mkQ(1, 'Przyjrzyj się siatce sześcianu typu 2-3-1 na rysunku. Po złożeniu jej w sześcian, która ściana leży naprzeciwko ściany „ ' + ch[2] + '”?',
        ch[4], [ch[0], ch[1], ch[3]],
        'W środkowym rzędzie poziomym „ ' + ch[2] + ', ' + ch[3] + ', ' + ch[4] + '” pola oddzielone jedną kratką („ ' + ch[2] + '” i „ ' + ch[4] + '”) leżą naprzeciw siebie.',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T08 2-2-2 階梯形展開圖找對面（SVG）
      var ch = H.shuffle(['wschód', 'południe', 'zachód', 'Północ', 'Góra', 'Dół']);
      var cells = [
        { r: 0, c: 0, t: ch[0] }, { r: 0, c: 1, t: ch[1] },
        { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 2, t: ch[4] }, { r: 2, c: 3, t: ch[5] }
      ];
      return H.mkQ(1, 'Na rysunku przedstawiono schodkową siatkę sześcianu typu 2-2-2. Po złożeniu jej w sześcian, która ściana leży naprzeciwko ściany „ ' + ch[0] + '”?',
        ch[3], [ch[1], ch[2], ch[5]],
        'W siatce schodkowej końce litery Z leżą naprzeciw siebie: „ ' + ch[0] + '” naprzeciw „ ' + ch[3] + '", "' + ch[1] + '” naprzeciw „ ' + ch[4] + '", "' + ch[2] + '” naprzeciw „ ' + ch[5] + '"。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells) });
    },
    function () { // T09 正方體展開圖共有多少種（冷知識基礎）
      return H.mkQ(1, 'Nie licząc obrotów i odbić lustrzanych, ile łącznie różnych siatek ma sześcian?',
        '11 rodzajów', ['6 sposobów', '8 rodzajów', '12 rodzajów'],
        'Sześcian ma łącznie 11 siatek: typu 1-4-1 (6), typu 2-3-1 (3), typu 2-2-2 (1) i typu 3-3 (1).', { mode: 'mc' });
    },
    function () { // T10 已知正方體棱長總和反推邊長
      var s = H.ri(4, 12), tot = s * 12;
      return H.mkQ(1, 'Sznurek o długości ' + tot + ' cm drutu wystarczyło dokładnie na wygięcie szkieletu sześcianu. Jaka jest długość krawędzi tego sześcianu w cm?',
        s + ' cm', [(tot / 6) + ' cm', (tot / 4) + ' cm', (tot / 8) + ' cm'],
        'Sześcian ma 12 krawędzi, długość krawędzi = ' + tot + ' ÷ 12 = ' + s + ' cm。', { mode: 'fill' });
    },
    function () { // T11 正方體與長方體的包含關係
      return H.mkQ(1, 'Które z poniższych zdań o relacji między sześcianem a prostopadłościanem jest „prawdziwe”?',
        'Sześcian jest szczególnym przypadkiem prostopadłościanu', ['Prostopadłościan jest szczególnym przypadkiem sześcianu', 'Sześcian ma więcej krawędzi niż prostopadłościan', 'Sześcian ma mniej wierzchołków niż prostopadłościan'],
        'Sześcian spełnia wszystkie warunki prostopadłościanu (6 prostokątnych ścian, przeciwległe ściany równe), a ponadto długość = szerokość = wysokość, więc sześcian jest szczególnym przypadkiem prostopadłościanu.', { mode: 'mc' });
    },
    function () { // T12 長方體組裝所需長短竹籤
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      return H.mkQ(1, 'Aby z patyczków bambusowych zbudować prostopadłościan o długości ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + Hh + ' cm, ile patyczków każdej z trzech długości będzie potrzebnych?',
        'Po 4 sztuki, łącznie 12 sztuk', ['Po 2 sztuki, łącznie 6 sztuk', 'Po 3 sztuki, łącznie 9 sztuk', 'Po 6 sztuk, łącznie 18 sztuk'],
        'Prostopadłościan ma 3 grupy równoległych krawędzi (długość, szerokość, wysokość), po 4 krawędzie w każdej grupie, łącznie 12 krawędzi.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 判別「田字格 / 一線超 4 格」無效假展開圖（SVG）
      var cells = [
        { r: 0, c: 0, t: '1' }, { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '3' }, { r: 1, c: 1, t: '4' }, { r: 1, c: 2, t: '5' }, { r: 1, c: 3, t: '6' }
      ];
      return H.mkQ(2, 'Rysunek składa się z 6 równych kwadratów. Czy można z niego złożyć pełny sześcian? Dlaczego?',
        'Nie, ponieważ układ 2×2 kwadratów na rysunku spowoduje nakładanie się ścian',
        ['Tak, ponieważ jest dokładnie 6 kwadratów', 'Nie, ponieważ brakuje jednej ściany', 'Tak, po złożeniu 1 i 6 są naprzeciwko siebie'],
        'Każdy układ zawierający kształt „2×2”, „kształt litery U” lub „5 kwadratów w jednym rzędzie” po złożeniu na pewno będzie miał nakładające się ściany i nie da się z niego złożyć sześcianu!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Rozpoznawanie fałszywej siatki z układem 2×2' });
    },
    function () { // T14 [陷阱] 骰子對面之和等於 7（附展開圖 SVG）
      var cells = [
        { r: 0, c: 1, t: '2' },
        { r: 1, c: 0, t: '1' }, { r: 1, c: 1, t: '3' }, { r: 1, c: 2, t: '?' }, { r: 1, c: 3, t: '4' },
        { r: 2, c: 1, t: '5' }
      ];
      return H.mkQ(2, 'Suma oczek na przeciwległych ścianach standardowej kostki zawsze wynosi 7. Spójrz na siatkę na rysunku — jaką liczbę należy wpisać na ścianie oznaczonej „?”?',
        '6', ['1', '4', '2'],
        '„?” i „1” w rzędzie dzieli jeden kwadrat, więc są naprzeciwko siebie, zatem „?” = 7 - 1 = 6.',
        { mode: 'fill', svg: H.SVG5.cubeNet(cells), trap: 'Wnioskowanie z sumy 7 na przeciwległych ścianach' });
    },
    function () { // T15 [陷阱] 無蓋正方體紙盒（只有 5 個面，附展開圖找底面）
      var ch = H.shuffle(['A', 'B', 'C', 'D', 'E']);
      var cells = [
        { r: 0, c: 1, t: ch[0] },
        { r: 1, c: 0, t: ch[1] }, { r: 1, c: 1, t: ch[2] }, { r: 1, c: 2, t: ch[3] },
        { r: 2, c: 1, t: ch[4] }
      ];
      return H.mkQ(2, 'Na rysunku przedstawiono siatkę pudełka w kształcie sześcianu bez wieczka (krzyż z 5 pól). Która ściana po złożeniu będzie „podstawą” (bez ściany naprzeciwko)?',
        ch[2], [ch[0], ch[1], ch[4]],
        ch[0] + ' naprzeciwko ' + ch[4] + '，' + ch[1] + ' naprzeciwko ' + ch[3] + ', a znajdująca się pośrodku ściana „ ' + ch[2] + '” nie ma ściany naprzeciwko, więc jest podstawą otwartego pudełka!',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells), trap: 'Znajdowanie jedynej podstawy otwartego sześcianu' });
    },
    function () { // T16 [陷阱] 已知長方體棱長總和、長、闊，反推高（忘先除 4！）
      var L = H.ri(9, 14), W = H.ri(5, 8), Hh = H.ri(4, 7);
      var tot = 4 * (L + W + Hh);
      return H.mkQ(2, 'Z prostokątnych naklejek o długości ' + tot + ' cm drutu dokładnie utworzyło szkielet prostopadłościanu. Wiadomo, że długość wynosi ' + L + ' cm i szerokość ' + W + ' cm. Ile cm wynosi jego wysokość?',
        Hh + ' cm', [(tot - L - W) + ' cm', (Hh * 4) + ' cm', (Hh + 2) + ' cm'],
        'Jedna trójka (długość + szerokość + wysokość) = ' + tot + ' ÷ 4 = ' + (L + W + Hh) + ' cm; wysokość = ' + (L + W + Hh) + ' − ' + L + ' − ' + W + ' = ' + Hh + ' cm (najczęstszy błąd: zapomnienie o podzieleniu najpierw przez 4!).',
        { mode: 'fill', trap: 'Obliczanie wysokości z sumy krawędzi prostopadłościanu bez podzielenia przez 4' });
    },
    function () { // T17 [陷阱] 長方體絲帶十字包裝打結長度
      var L = H.ri(14, 20), W = H.ri(10, 14), Hh = H.ri(6, 10), bow = H.pick([20, 25, 30]);
      var tot = 2 * L + 2 * W + 4 * Hh + bow;
      return H.mkQ(2, 'Prostopadłościenne pudełko prezentowe o długości ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + Hh + ' cm przewiązano na krzyż wstążką (krzyż na spodzie i na górze), a na kokardkę zużyto dodatkowo ' + bow + ' cm. Ile cm wstążki potrzeba łącznie?',
        tot + ' cm', [(2 * (L + W + Hh) + bow) + ' cm', (4 * (L + W + Hh) + bow) + ' cm', (2 * L + 2 * W + 4 * Hh) + ' cm'],
        'Wiązanie na krzyż obejmuje 2 długości, 2 szerokości i 4 wysokości! Całkowita długość = 2× ' + L + ' + 2×' + W + ' + 4×' + Hh + ' + ' + bow + ' = ' + tot + ' cm。',
        { mode: 'fill', trap: 'Wstążka wiązana na krzyż przebiega przez wysokość 4 razy' });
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
      return H.mkQ(2, 'Spójrz na siatkę sześcianu na rysunku. Która ściana po złożeniu znajdzie się naprzeciwko „ ' + ch[0] + '”?',
        ch[3], [ch[1], ch[2], ch[5]],
        'Najpierw dobierz przeciwległe ściany w kolumnie: ' + ch[2] + ' naprzeciwko ' + ch[4] + '; górne i dolne skrzydło: ' + ch[1] + ' naprzeciwko ' + ch[5] + '; pozostałe ' + ch[0] + ' musi być naprzeciwko ' + ch[3] + '。',
        { mode: 'mc', svg: H.SVG5.cubeNet(cells2), trap: 'Znajdowanie przeciwległych ścian metodą zygzaka (Z)' });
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
      return H.mkQ(3, '(Zadanie z zapisem obliczeń) Szkielet prostopadłościanu z drutu o długości ' + pack[0] + ' cm i szerokość ' + pack[1] + ' cm i wysokości ' + pack[2] + ' cm rozłożono i z całego drutu wygięto na nowo szkielet sześcianu. Jaka jest objętość tego szkieletu sześcianu w centymetrach sześciennych?',
        vol + ' centymetrów sześciennych', [(pack[0] * pack[1] * pack[2]) + ' centymetrów sześciennych', (tot) + ' centymetrów sześciennych', (s * s * 6) + ' centymetrów sześciennych'],
        'Całkowita długość drutu = (' + pack[0] + ' + ' + pack[1] + ' + ' + pack[2] + ') × 4 = ' + tot + ' cm; długość krawędzi sześcianu = ' + tot + ' ÷ 12 = ' + s + ' cm; objętość sześcianu = ' + s + ' × ' + s + ' × ' + s + ' = ' + vol + ' centymetrów sześciennych.',
        { mode: 'word', trap: 'Zachowanie sumy krawędzi (nie objętości) przy obliczaniu nowej objętości' });
    },
    function () { // T20 [高階] 6 張卡紙選配砌長方體（表面配對推理）
      var L = H.ri(8, 12), W = H.ri(5, 7), Hh = H.ri(3, 4);
      var surf = 2 * (L * W + W * Hh + L * Hh);
      return H.mkQ(3, '(Zadanie z zapisem obliczeń) Na zajęcia plastyczne trzeba wykonać zamknięte kartonowe pudełko w kształcie prostopadłościanu o długości ' + L + ' cm i szerokość ' + W + ' cm i wysokości ' + Hh + ' cm (bez zakładek na klejenie). Ile co najmniej centymetrów kwadratowych kartonu potrzeba na wycięcie siatki?',
        surf + ' cm²', [(L * W + W * Hh + L * Hh) + ' cm²', (L * W * Hh) + ' cm²', (surf - L * W) + ' cm²'],
        '6 ścian jest parami równych: pole powierzchni = (' + L + ' × ' + W + ' + ' + W + ' × ' + Hh + ' + ' + L + ' × ' + Hh + ') × 2 = (' + (L * W) + ' + ' + (W * Hh) + ' + ' + (L * Hh) + ') × 2 = ' + surf + ' cm².',
        { mode: 'word', trap: 'Pominięcie mnożenia przez 2 przy polu powierzchni siatki prostopadłościanu' });
    }
  ];

  // =========================================================================
  // 16. MATH-P5-16-PRISMPYR：角柱與角錐的頂點、棱和面（20 種題型）
  // =========================================================================
  var PRISM_NAMES = { 3: 'trójkątny', 4: 'czworokątny', 5: 'pięciokątny', 6: 'sześciokątny', 7: 'siedmiokątny', 8: 'ośmiokątny', 9: 'dziewięciokątny', 10: 'dziesięciokątny' };

  B.P5['MATH-P5-16-PRISMPYR'] = [
    function () { // T01 n 角柱的頂點數（2n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Dany jest „ ' + PRISM_NAMES[n] + ' graniastosłup”. Ile ma łącznie wierzchołków?',
        (2 * n) + ' szt.', [(n + 1) + ' szt.', (3 * n) + ' szt.', (n + 2) + ' szt.'],
        'Graniastosłup n-kątny ma po n wierzchołków w górnej i dolnej podstawie, czyli łącznie 2n = 2 × ' + n + ' = ' + (2 * n) + ' wierzchołków.', { mode: 'fill' });
    },
    function () { // T02 n 角柱的棱數（3n）
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Dany jest „ ' + PRISM_NAMES[n] + ' graniastosłup”. Ile ma łącznie krawędzi?',
        (3 * n) + ' (boki)', [(2 * n) + ' (boki)', (n + 2) + ' (boki)', (3 * n + 1) + ' (boki)'],
        'Graniastosłup n-kątny ma n krawędzi w górnej podstawie, n w dolnej i n bocznych, czyli łącznie 3n = 3 × ' + n + ' = ' + (3 * n) + ' krawędzi.', { mode: 'fill' });
    },
    function () { // T03 n 角柱的面數（n + 2）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Dany jest „ ' + PRISM_NAMES[n] + ' graniastosłup”. Ile ma łącznie ścian?',
        (n + 2) + ' szt.', [(n + 1) + ' szt.', (2 * n) + ' szt.', n + ' szt.'],
        'Graniastosłup n-kątny ma 2 podstawy + n ścian bocznych = ' + n + ' + 2 = ' + (n + 2) + ' ścian.', { mode: 'fill' });
    },
    function () { // T04 n 角錐的頂點數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Dany jest „ ' + PRISM_NAMES[n] + ' ostrosłup”. Ile ma łącznie wierzchołków?',
        (n + 1) + ' szt.', [(2 * n) + ' szt.', n + ' szt.', (n + 2) + ' szt.'],
        'Ostrosłup n-kątny ma n wierzchołków w podstawie + 1 wierzchołek główny = ' + n + ' + 1 = ' + (n + 1) + ' wierzchołków.', { mode: 'fill' });
    },
    function () { // T05 n 角錐的棱數（2n）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Dany jest „ ' + PRISM_NAMES[n] + ' ostrosłup”. Ile ma łącznie krawędzi?',
        (2 * n) + ' (boki)', [(3 * n) + ' (boki)', (n + 1) + ' (boki)', (2 * n + 1) + ' (boki)'],
        'Ostrosłup n-kątny ma n krawędzi podstawy + n krawędzi bocznych = 2 × ' + n + ' = ' + (2 * n) + ' krawędzi.', { mode: 'fill' });
    },
    function () { // T06 n 角錐的面數（n + 1）
      var n = H.ri(3, 9);
      return H.mkQ(1, 'Dany jest „ ' + PRISM_NAMES[n] + ' ostrosłup”. Ile ma łącznie ścian?',
        (n + 1) + ' szt.', [(n + 2) + ' szt.', (2 * n) + ' szt.', n + ' szt.'],
        'Ostrosłup n-kątny ma 1 podstawę + n trójkątnych ścian bocznych = ' + n + ' + 1 = ' + (n + 1) + ' ścian.', { mode: 'fill' });
    },
    function () { // T07 角柱側面的形狀
      return H.mkQ(1, 'Jakiego kształtu są wszystkie „ściany boczne” graniastosłupa prostego?',
        'Prostokąt (lub kwadrat)', ['trójkąt', 'Trapez', 'koło'],
        'Wszystkie ściany boczne graniastosłupa prostego są prostokątami (w szczególnym przypadku kwadratami), natomiast wszystkie ściany boczne ostrosłupa są trójkątami.', { mode: 'mc' });
    },
    function () { // T08 角錐側面的形狀
      return H.mkQ(1, 'Jakiego kształtu są wszystkie „ściany boczne” każdego ostrosłupa?',
        'trójkąt', ['Prostokąt', 'Równoległobok', 'pięciokąt'],
        'Wszystkie ściany boczne ostrosłupa zbiegają się w jednym wierzchołku głównym, dlatego każda ściana boczna musi być trójkątem.', { mode: 'mc' });
    },
    function () { // T09 由面數反推幾角柱
      var n = H.ri(4, 9);
      return H.mkQ(1, 'Graniastosłup ma łącznie ' + (n + 2) + ' ścian. Jaki to graniastosłup?',
        PRISM_NAMES[n] + ' graniastosłup', [PRISM_NAMES[Math.min(10, n + 1)] + ' graniastosłup', PRISM_NAMES[n - 1] + ' graniastosłup', PRISM_NAMES[n] + ' ostrosłup'],
        'Liczba ścian graniastosłupa = n + 2, więc liczba boków podstawy n = ' + (n + 2) + ' − 2 = ' + n + ', zatem jest to ' + PRISM_NAMES[n] + ' graniastosłup.', { mode: 'mc' });
    },
    function () { // T10 由棱數反推幾角錐
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Ostrosłup ma łącznie ' + (2 * n) + ' krawędzi. Jaki to ostrosłup?',
        PRISM_NAMES[n] + ' ostrosłup', [PRISM_NAMES[Math.min(10, n + 1)] + ' ostrosłup', PRISM_NAMES[Math.max(3, n - 1)] + ' ostrosłup', PRISM_NAMES[n] + ' graniastosłup'],
        'Liczba krawędzi ostrosłupa = 2n, więc liczba boków podstawy n = ' + (2 * n) + ' ÷ 2 = ' + n + ', zatem jest to ' + PRISM_NAMES[n] + ' ostrosłup.', { mode: 'mc' });
    },
    function () { // T11 由總棱數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Graniastosłup ma łącznie ' + (3 * n) + ' krawędzi. Jakim wielokątem jest podstawa tego graniastosłupa?',
        n + ' -kąt', [(n + 2) + ' -kąt', (n - 1) + ' -kąt', (2 * n) + ' -kąt'],
        'Liczba krawędzi graniastosłupa = 3n, więc liczba boków podstawy = ' + (3 * n) + ' ÷ 3 = ' + n + ', czyli ' + n + ' -kąt.', { mode: 'mc' });
    },
    function () { // T12 由頂點數反推幾角柱
      var n = H.ri(3, 8);
      return H.mkQ(1, 'Graniastosłup ma łącznie ' + (2 * n) + ' wierzchołków. Ile ma łącznie ścian?',
        (n + 2) + ' szt.', [(n + 1) + ' szt.', (2 * n) + ' szt.', (3 * n) + ' szt.'],
        'Wierzchołki = 2n → n = ' + n + '; liczba ścian = n + 2 = ' + (n + 2) + ' jabłek.', { mode: 'fill' });
    },
    function () { // T13 [陷阱] 唯一「所有面都是三角形」的立體（三角錐）
      return H.mkQ(2, 'W której z poniższych brył „wszystkie ściany (wraz z podstawą)” są trójkątami?',
        'ostrosłup trójkątny', ['graniastosłup trójkątny', 'ostrosłup czworokątny', 'graniastosłup czworokątny'],
        'Ostrosłup trójkątny ma trójkątną podstawę i 3 trójkątne ściany boczne (łącznie 4 ściany w kształcie trójkąta); ostrosłup czworokątny ma w podstawie czworokąt, a graniastosłup trójkątny ma prostokątne ściany boczne.',
        { mode: 'mc', trap: 'Mylenie kształtów ścian graniastosłupa trójkątnego i ostrosłupa trójkątnego' });
    },
    function () { // T14 [陷阱] 歐拉公式／性質排除（角柱總棱數必是 3 的倍數）
      var bad = H.pick([13, 14, 16, 17, 19, 20]);
      return H.mkQ(2, 'Która z poniższych liczb „nie może” być łączną liczbą krawędzi żadnego graniastosłupa?',
        bad + ' (boki)', ['12 osi', '15 krawędzi', '18 krawędzi'],
        'Łączna liczba krawędzi każdego graniastosłupa n-kątnego wynosi 3n, więc zawsze jest wielokrotnością liczby 3, a ' + bad + ' nie dzieli się przez 3!',
        { mode: 'mc', trap: 'Liczba krawędzi graniastosłupa musi być wielokrotnością 3' });
    },
    function () { // T15 [陷阱] 角錐的頂點數 ＝ 面數（獨特規律！）
      var v = H.ri(5, 10);
      return H.mkQ(2, 'Pewna bryła ma ' + v + ' ścian i ' + v + ' wierzchołków (liczba ścian jest równa liczbie wierzchołków). Jaka to bryła?',
        PRISM_NAMES[v - 1] + ' ostrosłup', [PRISM_NAMES[v] + ' ostrosłup', PRISM_NAMES[v - 2] + ' graniastosłup', PRISM_NAMES[v - 1] + ' graniastosłup'],
        'Tylko w ostrosłupie liczba ścian (n + 1) jest równa liczbie wierzchołków (n + 1)! n = ' + v + ' − 1 = ' + (v - 1) + ', więc jest to ' + PRISM_NAMES[v - 1] + ' ostrosłup.',
        { mode: 'mc', trap: 'Liczba ścian ostrosłupa równa liczbie wierzchołków (odejmij 1, aby otrzymać boki podstawy)' });
    },
    function () { // T16 [陷阱] 用膠泥球（頂點）與竹籤（棱）做模型
      var n = H.ri(4, 7), isPrism = H.ri(0, 1) === 1;
      var balls = isPrism ? 2 * n : n + 1;
      var sticks = isPrism ? 3 * n : 2 * n;
      var name = PRISM_NAMES[n] + (isPrism ? 'graniastosłup' : 'ostrosłup');
      return H.mkQ(2, 'Na zajęciach z techniki używamy kulek z plasteliny jako wierzchołków i patyczków jako krawędzi, aby zbudować szkielet bryły: „ ' + name + '”. Ile łącznie kulek z plasteliny i patyczków potrzeba?',
        (balls + sticks) + ' szt.', [sticks + ' szt.', balls + ' szt.', (balls + sticks + n) + ' szt.'],
        name + ' Potrzeba kulek z plasteliny (wierzchołków): ' + balls + ' + patyczków (krawędzi): ' + sticks + ' = ' + (balls + sticks) + ' szt.',
        { mode: 'fill', trap: 'Pytanie o łączną liczbę kulek z plasteliny i patyczków' });
    },
    function () { // T17 [陷阱] 角柱棱數比頂點數多多少（3n － 2n ＝ n）
      var n = H.ri(4, 9);
      return H.mkQ(2, 'Liczba krawędzi pewnego graniastosłupa jest o ' + n + ' większa od liczby jego wierzchołków. Ile ścian ma łącznie ten graniastosłup?',
        (n + 2) + ' szt.', [(n + 1) + ' szt.', (2 * n) + ' szt.', n + ' szt.'],
        'Liczba krawędzi graniastosłupa - liczba wierzchołków = 3n - 2n = n, zatem n = ' + n + '(' + PRISM_NAMES[n] + ' graniastosłup), więc liczba ścian = ' + n + ' + 2 = ' + (n + 2) + ' szt.!',
        { mode: 'fill', trap: 'Obliczanie liczby ścian na podstawie różnicy krawędzi i wierzchołków' });
    },
    function () { // T18 [陷阱] 同底面的角柱與角錐棱數差
      var n = H.ri(4, 8);
      return H.mkQ(2, 'Ile prostych boków ma figura: ' + PRISM_NAMES[n] + ' graniastosłup a ' + PRISM_NAMES[n] + ' ostrosłup — o ile różni się ich „łączna liczba krawędzi”?',
        n + ' (boki)', [(n + 1) + ' (boki)', (2 * n) + ' (boki)', (n - 1) + ' (boki)'],
        PRISM_NAMES[n] + ' graniastosłup ma ' + (3 * n) + ' krawędzi, ' + PRISM_NAMES[n] + ' ostrosłup ma ' + (2 * n) + ' krawędzi, więc różnica wynosi ' + (3 * n) + ' − ' + (2 * n) + ' = ' + n + ' nóg.',
        { mode: 'fill', trap: 'Mylenie wzorów na liczbę krawędzi graniastosłupa i ostrosłupa' });
    },
    function () { // T19 [高階] 已知頂點＋棱＋面總和反推立體（列式應用題）
      var n = H.ri(4, 7);
      // n 角柱：2n + 3n + (n+2) = 6n + 2
      var tot = 6 * n + 2;
      return H.mkQ(3, '(Zadanie z zapisem obliczeń) Suma liczby wierzchołków, krawędzi i ścian pewnego graniastosłupa wynosi ' + tot + '. Jaki to graniastosłup i ile ma łącznie krawędzi?',
        PRISM_NAMES[n] + ' graniastosłup, ' + (3 * n) + ' krawędzi',
        [PRISM_NAMES[n + 1] + ' graniastosłup, ' + (3 * (n + 1)) + ' krawędzi', PRISM_NAMES[n - 1] + ' graniastosłup, ' + (3 * (n - 1)) + ' krawędzi', PRISM_NAMES[n] + ' ostrosłup, ' + (2 * n) + ' krawędzi'],
        'W graniastosłupie: wierzchołki + krawędzie + ściany = 2n + 3n + (n + 2) = 6n + 2 = ' + tot + ' → 6n = ' + (tot - 2) + ' → n = ' + n + '(' + PRISM_NAMES[n] + ' graniastosłup), liczba krawędzi = 3 × ' + n + ' = ' + (3 * n) + ' nóg.',
        { mode: 'word', trap: 'Wyznaczanie graniastosłupa ze wzoru 6n + 2' });
    },
    function () { // T20 [高階] 把角柱與角錐底面完全貼合（歐拉複合體算面數與棱數）
      var n = H.ri(4, 7);
      // 貼合後：面數 = (n+2-1) + (n+1-1) = 2n+1，棱數 = 3n + 2n - n = 4n，頂點 = 2n + 1
      var faces = 2 * n + 1, edges = 4 * n;
      return H.mkQ(3, '(Zadanie z zapisem obliczeń) Mamy dwie bryły: ' + PRISM_NAMES[n] + ' ostrosłup oraz mający taką samą podstawę ' + PRISM_NAMES[n] + ' graniastosłup. Podstawę ostrosłupa przyklejono dokładnie do górnej podstawy graniastosłupa, tworząc wieżę. Ile widocznych ścian na zewnątrz i ile krawędzi ma ta wieża?',
        faces + ' ścian, ' + edges + ' krawędzi',
        [(2 * n + 3) + ' ścian, ' + (5 * n) + ' krawędzi', (2 * n + 1) + ' ścian, ' + (5 * n) + ' krawędzi', (2 * n + 2) + ' ścian, ' + edges + ' krawędzi'],
        'Po sklejeniu 2 stykające się ściany są ukryte: liczba ścian = (' + (n + 2) + ' + ' + (n + 1) + ') − 2 = ' + faces + ' ; pokrywające się ' + n + ' krawędzi podstawy liczymy tylko raz: liczba krawędzi = ' + (3 * n) + ' + ' + (2 * n) + ' − ' + n + ' = ' + edges + ' nóg.',
        { mode: 'word', trap: 'Przy łączeniu brył trzeba odjąć ukryte ściany i nakładające się krawędzie' });
    }
  ];

  // =========================================================================
  // 17. MATH-P5-17-BEARING：方向與位置（三）：八方向角度轉向（20 種題型）
  // =========================================================================
  var DIRS8 = ['północ', 'północny wschód', 'wschód', 'południowy wschód', 'południe', 'południowy zachód', 'zachód', 'północny zachód'];
  function turnDir(idx, steps) {
    return ((idx + steps) % 8 + 8) % 8;
  }

  B.P5['MATH-P5-17-BEARING'] = [
    function () { // T01 順時針轉 90°（2 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 2);
      return H.mkQ(1, name + ' Początkowy kierunek to „ ' + DIRS8[start] + '”. Jaki będzie kierunek po obrocie o 90° zgodnie z ruchem wskazówek zegara?',
        DIRS8[end], [DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, 4)]],
        'Kąt między sąsiednimi z 8 kierunków wynosi 45°, więc obrót o 90° zgodnie z ruchem wskazówek zegara to 2 kroki: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T02 逆時針轉 90°（附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -2);
      return H.mkQ(1, name + ' Początkowy kierunek to „ ' + DIRS8[start] + '”. Jaki będzie kierunek po obrocie o 90° przeciwnie do ruchu wskazówek zegara?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 4)]],
        'Obrót o 90° przeciwnie do ruchu wskazówek zegara to 2 kroki wstecz: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T03 順時針轉 45°（1 格）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 1);
      return H.mkQ(1, name + ' Początkowy kierunek to „ ' + DIRS8[start] + '”. Jaki będzie kierunek po obrocie o 45° zgodnie z ruchem wskazówek zegara?',
        DIRS8[end], [DIRS8[turnDir(start, -1)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 3)]],
        'Każdy obrót o 45° to 1 krok; od ' + DIRS8[start] + ' o 1 krok zgodnie z ruchem wskazówek zegara to ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T04 逆時針轉 45°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -1);
      return H.mkQ(1, name + ' Początkowy kierunek to „ ' + DIRS8[start] + '”. Jaki będzie kierunek po obrocie o 45° przeciwnie do ruchu wskazówek zegara?',
        DIRS8[end], [DIRS8[turnDir(start, 1)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'Obrót o 45° przeciwnie do ruchu wskazówek zegara to 1 krok wstecz: ' + DIRS8[start] + ' → ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T05 順時針轉 135°（3 格，附羅盤 SVG）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 3);
      return H.mkQ(1, name + ' Początkowy kierunek to „ ' + DIRS8[start] + '”. Jaki będzie kierunek po obrocie o 135° zgodnie z ruchem wskazówek zegara?',
        DIRS8[end], [DIRS8[turnDir(start, -3)], DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)]],
        '135° ÷ 45° = 3 kroki; od ' + DIRS8[start] + ' policz 3 kroki zgodnie z ruchem wskazówek zegara, aby dotrzeć do ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45) });
    },
    function () { // T06 逆時針轉 135°
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, -3);
      return H.mkQ(1, name + ' Początkowy kierunek to „ ' + DIRS8[start] + '”. Jaki będzie kierunek po obrocie o 135° przeciwnie do ruchu wskazówek zegara?',
        DIRS8[end], [DIRS8[turnDir(start, 3)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        '135° to 3 kroki; od ' + DIRS8[start] + ' policz 3 kroki przeciwnie do ruchu wskazówek zegara, aby dotrzeć do ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T07 向後轉 180°（相反方向）
      var start = H.ri(0, 7), end = turnDir(start, 4);
      return H.mkQ(1, 'Igła kompasu początkowo wskazywała „ ' + DIRS8[start] + '”. W jakim kierunku będzie wskazywał po obrocie o 180° (pół obrotu)?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 3)]],
        'Obrót o 180° to 4 podziałki, więc wskazuje dokładnie przeciwny kierunek: ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T08 相反方向速答（四偶方向）
      var start = H.pick([1, 3, 5, 7]), end = turnDir(start, 4);
      return H.mkQ(1, 'Który kierunek jest dokładnie przeciwny do kierunku « ' + DIRS8[start] + '” — jaki kierunek jest dokładnie przeciwny?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 1)]],
        'Wschód jest naprzeciw zachodu, a południe naprzeciw północy, więc ' + DIRS8[start] + ' — kierunek przeciwny to ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T09 轉多少個直角（1/4 圈、1/2 圈、3/4 圈）
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var end = turnDir(start, 6); // 3 個直角 = 270° 順 = 90° 逆
      return H.mkQ(1, name + ' jest zwrócony na „ ' + DIRS8[start] + '”. W którą stronę jest teraz zwrócony po obrocie o 3 kąty proste (270°) zgodnie z ruchem wskazówek zegara?',
        DIRS8[end], [DIRS8[turnDir(start, 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 5)]],
        'Obrót o 270° (6 podziałek) zgodnie z ruchem wskazówek zegara to tyle samo, co obrót o 90° (2 podziałki) przeciwnie do ruchu wskazówek zegara, więc jest zwrócony na ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T10 兩方向之間順時針夾角
      var start = H.ri(0, 7), steps = H.pick([1, 2, 3, 5]);
      var end = turnDir(start, steps), deg = steps * 45;
      return H.mkQ(1, 'Zaczynając od „ ' + DIRS8[start] + '” zgodnie z ruchem wskazówek zegara do „ ' + DIRS8[end] + '” — o ile stopni łącznie się obrócił?',
        deg + '°', [(360 - deg) + '°', (deg + 45) + '°', (Math.max(45, deg - 45)) + '°'],
        'Zaczynając od dnia: ' + DIRS8[start] + ' zgodnie z ruchem wskazówek zegara do ' + DIRS8[end] + ', przechodząc łącznie ' + steps + ' kratki/kratek: ' + steps + ' × 45° = ' + deg + '°。', { mode: 'mc' });
    },
    function () { // T11 向右轉 / 向左轉（生活指令對應 90°）
      var name = H.pick(H.NAMES), start = H.ri(0, 7), right = H.ri(0, 1) === 1;
      var end = turnDir(start, right ? 2 : -2);
      return H.mkQ(1, name + ' jest zwrócony na „ ' + DIRS8[start] + '” i usłyszał komendę „W ' + (right ? 'prawo' : 'lewo') + ' zwrot” (obrót o 90°). W którą stronę jest teraz zwrócony?',
        DIRS8[end], [DIRS8[turnDir(start, right ? -2 : 2)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, right ? 1 : -1)]],
        'W prawo zwrot = obrót o 90° zgodnie z ruchem wskazówek zegara; w lewo zwrot = obrót o 90° przeciwnie do ruchu wskazówek zegara, więc zwraca się na ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T12 225° 順時針轉向
      var start = H.ri(0, 7), end = turnDir(start, 5);
      return H.mkQ(1, 'Robot był początkowo zwrócony na „ ' + DIRS8[start] + '”. W którą stronę jest teraz zwrócony po obrocie o 225° zgodnie z ruchem wskazówek zegara?',
        DIRS8[end], [DIRS8[turnDir(start, -5)], DIRS8[turnDir(start, 4)], DIRS8[turnDir(start, 3)]],
        '225° ÷ 45° = 5 podziałek; od ' + DIRS8[start] + ' licząc 5 podziałek zgodnie z ruchem wskazówek zegara dochodzimy do ' + DIRS8[end] + '。', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 參考點對調：「A 在 B 的 X 方 → B 在 A 的哪一方？」
      var pl = H.pickTwo(H.PLACES), d = H.pick([1, 3, 5, 7]);
      var opp = turnDir(d, 4);
      return H.mkQ(2, 'Na mapie ' + pl[0] + ' Jaki dzień wypada między: ' + pl[1] + ' to « ' + DIRS8[d] + ' ». W takim razie, ' + pl[1] + ' Jaki dzień wypada między: ' + pl[0] + ' znajduje się w którym kierunku?',
        DIRS8[opp], [DIRS8[d], DIRS8[turnDir(d, 2)], DIRS8[turnDir(d, -2)]],
        'Gdy punkt obserwacji zmienia się z „ ' + pl[1] + '” na „ ' + pl[0] + '”, kierunek jest dokładnie przeciwny: ' + DIRS8[d] + ' ma kierunek przeciwny: ' + DIRS8[opp] + '!',
        { mode: 'mc', trap: 'Zamiana punktu odniesienia wymaga odwrócenia kierunku' });
    },
    function () { // T14 [陷阱] 已知轉向後的方向，倒推「原來」面向（逆向思考）
      var name = H.pick(H.NAMES), orig = H.ri(0, 7), steps = H.pick([2, 3, 5]);
      var end = turnDir(orig, steps), deg = steps * 45;
      return H.mkQ(2, name + ' obrócił się zgodnie z ruchem wskazówek zegara o ' + deg + ' ° i teraz jest zwrócony na „ ' + DIRS8[end] + '”. W którą stronę był zwrócony „pierwotnie”?',
        DIRS8[orig], [DIRS8[turnDir(end, steps)], DIRS8[turnDir(orig, 4)], DIRS8[turnDir(orig, 1)]],
        'Aby znaleźć kierunek początkowy, należy cofnąć się w przeciwnym kierunku: od ' + DIRS8[end] + ' obrócić się przeciwnie do ruchu wskazówek zegara o ' + deg + '°(' + steps + ' podziałek), wracając do ' + DIRS8[orig] + '。',
        { mode: 'mc', trap: 'Błąd: obrót w tę samą stronę zamiast cofnięcia przy szukaniu kierunku początkowego' });
    },
    function () { // T15 [陷阱] 先順後逆兩步連續轉向
      var name = H.pick(H.NAMES), start = H.ri(0, 7);
      var s1 = H.pick([3, 4, 5]), s2 = H.pick([1, 2]);
      var end = turnDir(start, s1 - s2);
      return H.mkQ(2, name + ' Początkowy kierunek to „ ' + DIRS8[start] + '”, najpierw obrócił się zgodnie z ruchem wskazówek zegara o ' + (s1 * 45) + ' °, a następnie przeciwnie do ruchu wskazówek zegara o ' + (s2 * 45) + ' °. W którą stronę jest zwrócony na końcu?',
        DIRS8[end], [DIRS8[turnDir(start, s1 + s2)], DIRS8[turnDir(start, s2 - s1)], DIRS8[turnDir(start, s1)]],
        'Obrót netto = zgodnie z ruchem wskazówek zegara o ' + (s1 * 45) + '° − ' + (s2 * 45) + ' ° = zgodnie z ruchem wskazówek zegara o ' + ((s1 - s2) * 45) + '°(' + (s1 - s2) + ' podziałek), docierając do ' + DIRS8[end] + '。',
        { mode: 'mc', trap: 'Błąd: dodanie obrotów w przeciwnych kierunkach zamiast ich odjęcia' });
    },
    function () { // T16 [陷阱] 指南針北方向旋轉（非標準上北地圖！）
      var pack = H.pick([
        ['w prawo', 'południe', 'północ', 'zachód', 'wschód'],
        ['w dół', 'zachód', 'wschód', 'południe', 'północ']
      ]);
      // 若地圖「北方」指向右方（順轉 90°）：原本東(右)→下，南(下)→左，西(左)→上；問「下方」是哪一方？答案南方！
      // 若北方指向下方（轉 180°）：右方是西方！
      var qStem = pack[0] === 'w prawo'
        ? 'Na specjalnej mapie kierunków „północ” wskazuje na kartce 【w prawo】. Który kierunek oznacza na kartce 【w dół】?'
        : 'Na specjalnej mapie kierunków „północ” wskazuje na kartce 【w dół】. Który kierunek oznacza na kartce 【w prawo】?';
      return H.mkQ(2, qStem, pack[1], [pack[2], pack[3], pack[4]],
        'Ustal kolejność zgodnie z ruchem wskazówek zegara „północ → wschód → południe → zachód”: jeśli północ jest po prawej, to wschód jest na dole, południe po lewej… sprawdź uważnie!',
        { mode: 'mc', trap: 'Wyznaczanie kierunków na mapie, gdzie północ nie jest u góry' });
    },
    function () { // T17 [陷阱] 逆時針轉超過半圈（225° 或 270°）
      var start = H.ri(0, 7), steps = H.pick([5, 6]);
      var end = turnDir(start, -steps), deg = steps * 45;
      return H.mkQ(2, 'Wiatrowskaz początkowo wskazywał „ ' + DIRS8[start] + '”, a po obrocie przeciwnie do ruchu wskazówek zegara o ' + deg + ' ° na który kierunek wskazuje?',
        DIRS8[end], [DIRS8[turnDir(start, steps)], DIRS8[turnDir(start, -2)], DIRS8[turnDir(start, 4)]],
        'obrócić się przeciwnie do ruchu wskazówek zegara o ' + deg + '°(' + steps + ' podziałek) = obrót zgodnie z ruchem wskazówek zegara o ' + (360 - deg) + '°(' + (8 - steps) + ' podziałek), wskazując ' + DIRS8[end] + '。',
        { mode: 'mc', svg: H.SVG5.compass8(start * 45), trap: 'Obrót o duży kąt przeciwnie do ruchu wskazówek zegara' });
    },
    function () { // T18 [陷阱] 問「最小」旋轉角度與方向
      var start = H.ri(0, 7), steps = H.pick([-1, -2, -3]);
      var end = turnDir(start, steps), deg = Math.abs(steps) * 45;
      return H.mkQ(2, 'Aby obrócić się z „ ' + DIRS8[start] + '” do „ ' + DIRS8[end] + '”, jaki sposób obrotu wymaga „najmniejszej” liczby stopni?',
        'obrócić się przeciwnie do ruchu wskazówek zegara o ' + deg + '°', ['Obrót zgodnie z ruchem wskazówek zegara o ' + deg + '°', 'Obrót zgodnie z ruchem wskazówek zegara o ' + (360 - deg) + '°', 'obrócić się przeciwnie do ruchu wskazówek zegara o ' + (360 - deg) + '°'],
        'Zaczynając od dnia: ' + DIRS8[start] + ' Przeciwnie do ruchu wskazówek zegara wystarczy ' + Math.abs(steps) + ' podziałek (' + deg + ' °), co jest mniejsze niż ' + (360 - deg) + ' ° zgodnie z ruchem wskazówek zegara!',
        { mode: 'mc', trap: 'Należy wybrać najmniejszy kąt, a nie większy kąt zgodnie z ruchem wskazówek zegara' });
    },
    function () { // T19 [高階] 行程路線原路折返方向描述（列式／文字題）
      var pl = H.pickN(H.PLACES, 3);
      var d1 = H.pick([1, 2, 3]), d2 = H.pick([0, 4, 7]);
      var r2 = turnDir(d2, 4), r1 = turnDir(d1, 4);
      return H.mkQ(3, '(Zadanie tekstowe) Janek wyruszył z ' + pl[0] + ', najpierw poszedł na „ ' + DIRS8[d1] + '” do ' + pl[1] + ', a następnie na „ ' + DIRS8[d2] + '” do ' + pl[2] + '. Jeśli wraca tą samą drogą z ' + pl[2] + ' do ' + pl[0] + ', w którą stronę powinien najpierw pójść do ' + pl[1] + ', a potem w którą stronę wrócić do ' + pl[0] + '?',
        'najpierw na ' + DIRS8[r2] + ', a potem na ' + DIRS8[r1],
        ['najpierw na ' + DIRS8[r1] + ', a potem na ' + DIRS8[r2], 'najpierw na ' + DIRS8[d2] + ', a potem na ' + DIRS8[d1], 'najpierw na ' + DIRS8[d1] + ', a potem na ' + DIRS8[d2]],
        'Wracając tą samą drogą, trzeba nie tylko odwrócić kierunek każdego odcinka, ale też odwrócić ich kolejność: ' + pl[2] + '→' + pl[1] + '(' + DIRS8[r2] + '), a następnie ' + pl[1] + '→' + pl[0] + '(' + DIRS8[r1] + ')。',
        { mode: 'mc', trap: 'Droga powrotna ma przeciwne kierunki i odwróconą kolejność' });
    },
    function () { // T20 [高階] 九宮格網格多步座標方向定位
      var name = H.pick(H.NAMES);
      var pack = H.pick([
        ['idzie 2 kratki na północ, a następnie 2 kratki na wschód', 'północny wschód', 'północny zachód', 'południowy wschód', 'południowy zachód'],
        ['idzie 3 kratki na południe, a następnie 3 kratki na zachód', 'południowy zachód', 'południowy wschód', 'północny zachód', 'północny wschód'],
        ['idzie 2 kratki na północ, a następnie 2 kratki na zachód', 'północny zachód', 'północny wschód', 'południowy zachód', 'południowy wschód'],
        ['idzie 2 kratki na południe, a następnie 2 kratki na wschód', 'południowy wschód', 'południowy zachód', 'północny wschód', 'północny zachód']
      ]);
      return H.mkQ(3, '(Zadanie tekstowe) Na papierze w kratkę ' + name + ' wyrusza z punktu początkowego O: ' + pack[0] + ' i dociera do punktu końcowego P. W jakim kierunku od punktu O znajduje się punkt P? (Podaj kierunek patrząc z punktu O na punkt P)',
        pack[1], [pack[2], pack[3], pack[4]],
        'Liczba kratek na północ/południe i na wschód/zachód jest równa, więc tworzą kierunek ukośny 45°: punkt P leży od punktu O w kierunku ' + pack[1] + '。',
        { mode: 'mc', trap: 'Rozróżnianie „kierunku P względem O” od „kierunku O względem P”' });
    }
  ];

  // 修正 T16 數學嚴謹性（重寫 T16 確保順時針 北→東→南→西 100% 精準無誤）
  B.P5['MATH-P5-17-BEARING'][15] = function () {
    var pack = H.pick([
      ['w prawo', 'w dół', 'wschód', 'południe', 'zachód', 'północ'],
      ['w prawo', 'w lewo', 'południe', 'wschód', 'zachód', 'północ'],
      ['w dół', 'w prawo', 'zachód', 'wschód', 'południe', 'północ'],
      ['w lewo', 'w górę', 'wschód', 'zachód', 'południe', 'północ']
    ]);
    return H.mkQ(2, 'Na obróconej mapie oznaczenie kierunków pokazuje, że „północ” wskazuje na kartce 【 ' + pack[0] + ' 】. Zgodnie z układem zgodnym z ruchem wskazówek zegara „północ → wschód → południe → zachód”, kierunek na kartce 【 ' + pack[1] + ' 】 jaki oznacza kierunek?',
      pack[2], [pack[3], pack[4], pack[5]],
      'Dopasuj kierunki zgodnie z ruchem wskazówek zegara (północ → wschód → południe → zachód): gdy północ wskazuje ' + pack[0] + ', to ' + pack[1] + ' musi oznaczać ' + pack[2] + '!',
      { mode: 'mc', trap: 'Dopasowanie zgodne z ruchem wskazówek zegara na niestandardowej mapie' });
  };

  // =========================================================================
  // 18. MATH-P5-18-COMPBAR：複合棒形圖（20 種題型，全數附動態無劇透雙棒 SVG！）
  // =========================================================================
  function genCompData() {
    var cats = H.pickN(['chór', 'drużyna koszykówki', 'koło programowania', 'koło plastyczne', 'drużyna lekkoatletyczna', 'drużyna pływacka'], 3);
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
    var svg = H.SVG5.compBar(cats, 'Chłopcy', v1, 'Dziewczęta', v2, 50, 10, 'Liczba osób');
    return { cats: cats, v1: v1, v2: v2, svg: svg };
  }

  B.P5['MATH-P5-18-COMPBAR'] = [
    function () { // T01 讀取單項男生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Na podstawie złożonego wykresu słupkowego: dla „ ' + d.cats[idx] + '” — ilu uczestniczy chłopców?',
        d.v1[idx] + ' os.', [d.v2[idx] + ' os.', (d.v1[idx] + d.v2[idx]) + ' os.', (d.v1[idx] + 5) + ' os.'],
        'Patrząc na legendę, niebieski słupek oznacza chłopców; ' + d.cats[idx] + ' — wysokość niebieskiego słupka wskazuje ' + d.v1[idx] + ' uczniów.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T02 讀取單項女生人數
      var d = genCompData(), idx = H.ri(0, 2);
      return H.mkQ(1, 'Na podstawie złożonego wykresu słupkowego: dla „ ' + d.cats[idx] + '” — ile uczestniczy dziewcząt?',
        d.v2[idx] + ' os.', [d.v1[idx] + ' os.', (d.v1[idx] + d.v2[idx]) + ' os.', (d.v2[idx] + 5) + ' os.'],
        'Patrząc na legendę, czerwony słupek oznacza dziewczęta; ' + d.cats[idx] + ' — wysokość czerwonego słupka wskazuje ' + d.v2[idx] + ' uczniów.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T03 單一興趣班男女合共人數
      var d = genCompData(), idx = H.ri(0, 2);
      var sum = d.v1[idx] + d.v2[idx];
      return H.mkQ(1, 'Na podstawie złożonego wykresu słupkowego: dla „ ' + d.cats[idx] + '” — ile osób (chłopców i dziewcząt) uczestniczy łącznie?',
        sum + ' os.', [Math.abs(d.v1[idx] - d.v2[idx]) + ' os.', d.v1[idx] + ' os.', (sum + 10) + ' os.'],
        d.cats[idx] + ' Łącznie = ' + d.v1[idx] + ' + ' + d.v2[idx] + ' = ' + sum + ' uczniów.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T04 單一興趣班男女相差人數
      var d = genCompData(), idx = H.ri(0, 2);
      var diff = Math.abs(d.v1[idx] - d.v2[idx]);
      return H.mkQ(1, 'Na podstawie złożonego wykresu słupkowego, dla „ ' + d.cats[idx] + '” o ile osób różni się liczba chłopców i dziewcząt?',
        diff + ' os.', [(d.v1[idx] + d.v2[idx]) + ' os.', (diff + 5) + ' os.', Math.max(d.v1[idx], d.v2[idx]) + ' os.'],
        'Różnica = ' + Math.max(d.v1[idx], d.v2[idx]) + ' − ' + Math.min(d.v1[idx], d.v2[idx]) + ' = ' + diff + ' uczniów.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T05 三組男生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Na podstawie rysunku, ilu łącznie 【chłopców】 uczęszcza na trzy kółka zainteresowań?',
        s1 + ' os.', [s2 + ' os.', (s1 + s2) + ' os.', (s1 + 10) + ' os.'],
        'Suma chłopców z trzech grup = ' + d.v1[0] + ' + ' + d.v1[1] + ' + ' + d.v1[2] + ' = ' + s1 + ' uczniów.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T06 三組女生合共總人數
      var d = genCompData();
      var s1 = d.v1[0] + d.v1[1] + d.v1[2], s2 = d.v2[0] + d.v2[1] + d.v2[2];
      return H.mkQ(1, 'Na podstawie rysunku, ile łącznie 【dziewcząt】 uczęszcza na trzy kółka zainteresowań?',
        s2 + ' os.', [s1 + ' os.', (s1 + s2) + ' os.', (s2 + 10) + ' os.'],
        'Suma dziewcząt z trzech grup = ' + d.v2[0] + ' + ' + d.v2[1] + ' + ' + d.v2[2] + ' = ' + s2 + ' uczniów.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T07 縱軸每一大格代表多少人
      var step = H.pick([10, 20, 50]);
      var cats = ['poniedziałek', 'wtorek', 'środa'];
      var v1 = [step * 2, step * 3, step * 4], v2 = [step * 1, step * 4, step * 3];
      return H.mkQ(1, 'Spójrz na złożony wykres słupkowy na rysunku: ile wypożyczonych książek oznacza „1 duża działka” na osi pionowej?',
        step + ' szt.', [(step * 2) + ' szt.', (step / 2) + ' szt.', (step * 5) + ' szt.'],
        'Na osi pionowej sąsiednia podziałka przeskakuje z 0 na ' + step + ', więc każda duża działka oznacza ' + step + ' szt.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Książki po chińsku', v1, 'Książki po angielsku', v2, step * 5, step, 'Liczba książek') });
    },
    function () { // T08 找出男生最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var vals = H.shuffle([20, 35, 45]);
      var v2 = [30, 25, 40];
      var bestIdx = vals.indexOf(45);
      return H.mkQ(1, 'Na podstawie rysunku, które kółko zainteresowań ma najwięcej 【chłopców】?',
        cats[bestIdx], [cats[(bestIdx + 1) % 3], cats[(bestIdx + 2) % 3], 'Wszystkie trzy mają tyle samo'],
        'Porównując trzy niebieskie słupki, najwyższy ma ' + cats[bestIdx] + ' (45 osób).',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Chłopcy', vals, 'Dziewczęta', v2, 50, 10, 'Liczba osób') });
    },
    function () { // T09 找出總人數最多的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [20, 40, 25], v2 = [25, 35, 30]; // sums: 45, 75, 55
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(1, 'Na podstawie rysunku, które kółko zainteresowań ma największą 【łączną liczbę osób】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Wszystkie trzy mają tyle samo'],
        c2[bestIdx] + ' Razem jest ' + a2[bestIdx] + ' + ' + b2[bestIdx] + ' = 75 osób, czyli najwięcej spośród trzech grup.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Chłopcy', a2, 'Dziewczęta', b2, 50, 10, 'Liczba osób') });
    },
    function () { // T10 兩組同性別比較（甲班男生比乙班男生多幾人）
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 25, 35], v2 = [30, 40, 20];
      return H.mkQ(1, 'Na podstawie rysunku: ' + cats[0] + ' ma więcej chłopców niż ' + cats[1] + ' — o ilu?',
        '20 osób', ['15 osób', '10 osób', '70 osób'],
        cats[0] + ' Chłopcy: 45 osób - ' + cats[1] + ' (chłopcy: 25 osób) = 20 osób.',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Chłopcy', v1, 'Dziewczęta', v2, 50, 10, 'Liczba osób') });
    },
    function () { // T11 全部男女生總人數（6 支棒總和）
      var d = genCompData();
      var tot = d.v1[0] + d.v1[1] + d.v1[2] + d.v2[0] + d.v2[1] + d.v2[2];
      var s1 = d.v1[0] + d.v1[1] + d.v1[2];
      return H.mkQ(1, 'Na podstawie rysunku, ile 【łącznie】 było uczestników (chłopców i dziewcząt) na trzech kółkach zainteresowań?',
        tot + ' osób', [s1 + ' osób', (tot - s1) + ' osób', (tot + 10) + ' osób'],
        'Chłopcy łącznie ' + s1 + ' + dziewczęta łącznie ' + (tot - s1) + ' = ' + tot + ' uczestników.',
        { mode: 'fill', svg: d.svg });
    },
    function () { // T12 複合棒形圖的用途概念
      return H.mkQ(1, 'W statystyce, jaka jest główna zaleta używania „złożonego wykresu słupkowego” (podwójnych słupków obok siebie) w porównaniu ze zwykłym wykresem słupkowym?',
        'Pozwala jednocześnie porównywać obok siebie różnice między dwiema powiązanymi grupami danych w tej samej kategorii',
        ['Pozwala pokazać ciągły trend zmian temperatury w ciągu dnia', 'Pozwala dokładnie pokazać kąty środkowe poszczególnych części w stosunku do całości', 'Nie wymaga rysowania podziałki na osi pionowej'],
        'Złożony wykres słupkowy nadaje się do porównywania obok siebie dwóch grup danych (np. chłopców i dziewcząt, pierwszego i drugiego semestru); do ciągłych zmian służy wykres liniowy, a do udziałów — wykres kołowy.', { mode: 'mc' });
    },
    function () { // T13 [陷阱] 找出男女生人數「相差最多」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [45, 30, 35], v2 = [20, 25, 45]; // diffs: 25, 5, 10
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(0);
      return H.mkQ(2, 'Na podstawie rysunku, w którym kółku zainteresowań 【różnica między liczbą chłopców i dziewcząt jest największa】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Różnica we wszystkich trzech grupach jest taka sama'],
        c2[bestIdx] + ' Chłopcy: 45 osób, dziewczęta: 20 osób, różnica wynosi 25 osób — to największa różnica z trzech grup (nie patrz tylko na najwyższy słupek!).',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Chłopcy', a2, 'Dziewczęta', b2, 50, 10, 'Liczba osób'), trap: 'Błąd: wybór grupy o największej sumie zamiast największej różnicy' });
    },
    function () { // T14 [陷阱] 找出男女生人數「最接近（相差最少）」的組別
      var cats = H.pickN(H.CLUBS, 3);
      var v1 = [40, 35, 20], v2 = [15, 30, 45]; // diffs: 25, 5, 25
      var perm = H.shuffle([0, 1, 2]);
      var c2 = perm.map(function (i) { return cats[i]; });
      var a2 = perm.map(function (i) { return v1[i]; });
      var b2 = perm.map(function (i) { return v2[i]; });
      var bestIdx = perm.indexOf(1);
      return H.mkQ(2, 'Na podstawie rysunku, w którym kółku zainteresowań liczba chłopców i dziewcząt jest 【najbardziej zbliżona】?',
        c2[bestIdx], [c2[(bestIdx + 1) % 3], c2[(bestIdx + 2) % 3], 'Nie ma różnicy'],
        c2[bestIdx] + ' Różnica między chłopcami a dziewczętami to tylko 35 - 30 = 5 osób, więc wysokość obu słupków jest najbardziej zbliżona.',
        { mode: 'mc', svg: H.SVG5.compBar(c2, 'Chłopcy', a2, 'Dziewczęta', b2, 50, 10, 'Liczba osób'), trap: 'Najbardziej zbliżone oznacza najmniejszą różnicę wysokości' });
    },
    function () { // T15 [陷阱] 全部男生總數比全部女生總數多幾人（動態數據）
      var grp = H.pick([['klasa 4A', 'klasa 4B', 'klasa 4C'], ['klasa 5A', 'klasa 5B', 'klasa 5C'], ['grupa A', 'grupa B', 'grupa C']]);
      var v1 = [H.pick([25, 30, 35]), H.pick([30, 35, 40]), H.pick([30, 35, 45])];
      var v2 = [v1[0] - 5, v1[1] - H.pick([5, 10]), v1[2] - 5];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2], diff = s1 - s2;
      return H.mkQ(2, 'Na podstawie rysunku, o ilu więcej jest wszystkich 【chłopców】 niż wszystkich 【dziewcząt】 w trzech grupach?',
        diff + ' os.', [(diff - 5) + ' os.', (diff + 10) + ' os.', (s1 + s2) + ' os.'],
        'Chłopcy łącznie ' + v1.join('+') + ' = ' + s1 + ' osób; dziewczynki łącznie: ' + v2.join('+') + ' = ' + s2 + ' osób; więcej o ' + s1 + ' − ' + s2 + ' = ' + diff + ' uczniów.',
        { mode: 'fill', svg: H.SVG5.compBar(grp, 'Chłopcy', v1, 'Dziewczęta', v2, 50, 10, 'Liczba osób'), trap: 'Porównanie sum całego wykresu – łatwo odjąć tylko jedną grupę' });
    },
    function () { // T16 [陷阱] 複合棒形圖結合分數（求甲佔總數幾分之幾，約至最簡）
      var set = H.pick([
        [['jabłko', 'pomarańcza', 'gruszka'], [20, 30, 10], [30, 10, 20], 1, '1/3', ['1/4', '3/10', '5/12']],
        [['jabłko', 'Mango', 'Arbuz'], [15, 25, 20], [15, 15, 10], 0, '3/10', ['1/4', '2/5', '1/3']],
        [['winogrona', 'pomarańcza', 'Truskawka'], [20, 10, 30], [20, 20, 20], 0, '1/3', ['1/4', '5/12', '1/6']]
      ]);
      var idx = set[3], sumItem = set[1][idx] + set[2][idx];
      var tot = set[1][0] + set[1][1] + set[1][2] + set[2][0] + set[2][1] + set[2][2];
      return H.mkQ(2, 'Wykres przedstawia złożony wykres słupkowy sprzedaży owoców rano i po południu. Jaki ułamek całkowitej dziennej sprzedaży wszystkich trzech owoców stanowi dzienna sprzedaż owocu „ ' + set[0][idx] + '”? (Skróć ułamek do postaci nieskracalnej)',
        set[4], set[5],
        'Cały dzień ' + set[0][idx] + ' = ' + set[1][idx] + '+' + set[2][idx] + ' = ' + sumItem + ' szt.; suma = ' + tot + ' szt.; stanowi ' + sumItem + '/' + tot + ' = ' + set[4] + '。',
        { mode: 'fill', svg: H.SVG5.compBar(set[0], 'Rano', set[1], 'Po południu', set[2], 40, 10, 'Liczba sztuk'), trap: 'Zapomniano zsumować sprzedaż z rana i popołudnia przed skróceniem ułamka' });
    },
    function () { // T17 [陷阱] 銷量金額計算（兩產品單價不同，動態月與單價）
      var cats = ['styczeń (1. miesiąc)', 'luty (2. miesiąc)', 'Marzec'];
      var v1 = [H.pick([15, 20, 25]), H.pick([20, 25, 30]), H.pick([20, 25, 35])];
      var v2 = [H.pick([10, 15, 20]), H.pick([15, 20, 25]), H.pick([20, 30, 35])];
      var mIdx = H.ri(0, 2), p1 = H.pick([8, 10, 12]), p2 = H.pick([15, 20, 25]);
      var rev = v1[mIdx] * p1 + v2[mIdx] * p2;
      return H.mkQ(2, 'Wykres przedstawia sprzedaż w sklepie papierniczym od stycznia do marca: zeszytów (po ' + p1 + ' zł za sztukę) i teczek (po ' + p2 + ' zł za sztukę). ' + cats[mIdx] + ' – ile złotych otrzymano łącznie za oba rodzaje artykułów?',
        rev + ' zł', [((v1[mIdx] + v2[mIdx]) * p1) + ' zł', ((v1[mIdx] + v2[mIdx]) * p2) + ' zł', (rev + 50) + ' zł'],
        cats[mIdx] + ' Zeszyty: ' + v1[mIdx] + ' szt. × ' + p1 + ' zł = ' + (v1[mIdx] * p1) + ' zł; teczki: ' + v2[mIdx] + ' szt. × ' + p2 + ' zł = ' + (v2[mIdx] * p2) + ' zł; łącznie ' + rev + ' zł (uwaga na różne ceny jednostkowe!).',
        { mode: 'fill', svg: H.SVG5.compBar(cats, 'Zeszyty', v1, 'teczka', v2, 40, 10, 'Liczba'), trap: 'Różne ceny jednostkowe obu słupków – nie można najpierw dodać, a potem pomnożyć' });
    },
    function () { // T18 [陷阱] 女生人數比男生多的組別共有多少個
      var cats = H.pickN(['Koło matematyczne', 'Koło przyrodnicze', 'Koło plastyczne', 'Koło muzyczne', 'Koło teatralne'], 3);
      var a = H.pick([25, 30, 35]), b = H.pick([30, 35, 40]), c = H.pick([35, 40, 45]);
      var v1 = [a + 10, b - 10, c - 15], v2 = [a, b, c];
      var sumF = b + c;
      return H.mkQ(2, 'Na podstawie wykresu: w ilu kołach [liczba dziewczynek jest większa niż chłopców]? Ile łącznie dziewczynek należy do tych kół?',
        '2 koła, łącznie ' + sumF + ' os.', ['1 koło, łącznie ' + c + ' os.', '2 koła, łącznie ' + (a + b + c) + ' os.', '3 koła, łącznie ' + (a + b + c) + ' os.'],
        'Więcej dziewczynek niż chłopców jest w kołach: ' + cats[1] + '(' + b + '＞' + v1[1] + ') oraz ' + cats[2] + '(' + c + '＞' + v1[2] + '), razem 2 koła; dziewczynek łącznie ' + b + ' + ' + c + ' = ' + sumF + ' uczniów.',
        { mode: 'mc', svg: H.SVG5.compBar(cats, 'Chłopcy', v1, 'Dziewczęta', v2, 50, 10, 'Liczba osób'), trap: 'Po zastosowaniu warunku dodaj tylko pasujące grupy' });
    },
    function () { // T19 [高階] 複合棒形圖平均數與總和比較（列式應用題）
      var cats = ['I kwartał', 'II kwartał', 'III kwartał'];
      var baseA = H.pick([20, 25, 30]), dAvg = H.pick([5, 10]);
      var v1 = [baseA - 5, baseA + 10, baseA - 5]; // avg = baseA
      var v2 = [baseA + dAvg - 5, baseA + dAvg, baseA + dAvg + 5]; // avg = baseA + dAvg
      var s1 = baseA * 3, s2 = (baseA + dAvg) * 3;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) Wykres przedstawia sprzedaż rowerów w oddziałach A i B w pierwszych trzech kwartałach. O ile więcej rowerów średnio na kwartał sprzedał oddział B niż oddział A?',
        dAvg + ' taksówek', [(dAvg * 3) + ' taksówek', (dAvg * 2) + ' taksówek', (baseA + dAvg) + ' taksówek'],
        'Łączna sprzedaż oddziału A = ' + v1.join('+') + ' = ' + s1 + ' szt., średnio ' + baseA + ' szt.; łączna sprzedaż oddziału B = ' + v2.join('+') + ' = ' + s2 + ' szt., średnio ' + (baseA + dAvg) + ' szt.; różnica = ' + dAvg + ' autokarów.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Oddział A', v1, 'Oddział B', v2, 50, 10, 'Sprzedaż (szt.)'), trap: 'Zapomniano podzielić przez 3 kwartały i błędnie podano łączną różnicę ' + (dAvg * 3) + ' taksówek' });
    },
    function () { // T20 [高階] 目標差距反推（第四組需要多少人，列式應用題）
      var cats = ['P4', 'P5', 'P6'];
      var v1 = [H.pick([20, 25, 30]), H.pick([25, 30, 35]), H.pick([20, 25, 30])];
      var v2 = [H.pick([25, 30]), H.pick([35, 40]), H.pick([30, 35])];
      var s1 = v1[0] + v1[1] + v1[2], s2 = v2[0] + v2[1] + v2[2];
      var need = H.pick([25, 30, 35]), target = s1 + need;
      return H.mkQ(3, '(Zadanie tekstowe z zapisem działania) Wykres przedstawia liczbę dziewczynek i chłopców ze starszych trzech klas uczestniczących w dniu sportu. Szkoła szacuje, że łącznie z klasą 3 weźmie udział ' + target + ' chłopców. Ilu chłopców z klasy 3 weźmie udział? (Uwaga: nie dodaj omyłkowo liczby dziewczynek!)',
        need + ' os.', [Math.abs(target - s2) + ' os.', (need + 10) + ' os.', (need + 5) + ' os.'],
        'Chłopcy ze starszych klas łącznie = ' + v1.join(' + ') + ' = ' + s1 + ' os.; chłopcy z klasy 3 = ' + target + ' − ' + s1 + ' = ' + need + ' os.',
        { mode: 'word', svg: H.SVG5.compBar(cats, 'Chłopcy', v1, 'Dziewczęta', v2, 50, 10, 'Liczba osób'), trap: 'Wykres zawiera mylące dane o dziewczynkach' });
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
  B["P5"] = B["P5"] || {};
  var ADDON = {"MATH-P5-01-LARGENUM":[[1,"Zapisz liczbę „600 741 000” słowami: ______","sześćset milionów siedemset czterdzieści jeden tysięcy",[],"Pogrupuj cyfry po trzy od prawej strony: 600 | 741 | 000 -> sześćset milionów siedemset czterdzieści jeden tysięcy (końcowych zer nie czytamy). | Kryteria oceniania: 0 pkt, jeśli pominięto któreś słowo oznaczające rząd wielkości lub błędnie dopisano końcowe zera.","fill","Czytanie liczb wielocyfrowych z wieloma zerami między milionami a tysiącami",null],[1,"Zapisz liczbę „czterysta milionów dwadzieścia osiem tysięcy trzysta” cyframi arabskimi: ______","400 028 300 (lub 400028300)",[],"Klasa milionów: 400, klasa tysięcy: 028, klasa jedności: 300, co łącznie daje 400 028 300. | Kryteria oceniania: 0 pkt, jeśli pominięto którekolwiek zero pełniące rolę wypełniacza miejsca.","fill","Zamiana zapisu słownego na cyfry arabskie z zerami w pustych rzędach",null],[1,"Zapisz liczbę „dwadzieścia milionów sześćdziesiąt siedem tysięcy cztery” cyframi arabskimi: ______","20 067 004 (lub 20067004)",[],"Klasa milionów: 20, klasa tysięcy: 067, klasa jedności: 004, zapisujemy jako 20 067 004. | Kryteria oceniania: Przyznaj punkt za poprawny zapis liczbowy.","fill","Zera wewnętrzne zarówno w klasie tysięcy, jak i w klasie jedności",null],[1,"Która z poniższych liczb ma cyfrę 4 w rzędzie dziesiątek milionów oraz cyfrę 3 w rzędzie dziesiątek tysięcy?","45 039 000",["4 930 000","38 740 000","4 238 000"],"45 039 000 to liczba 8-cyfrowa z cyfrą 4 w rzędzie dziesiątek milionów, 5 w rzędzie milionów, 0 w rzędzie setek tysięcy i 3 w rzędzie dziesiątek tysięcy; liczby 4 930 000 i 4 238 000 są tylko 7-cyfrowe (najwyższy rząd to miliony). | Kryteria oceniania: Przyznaj punkt za wybranie 45 039 000.","mc","Podwójne sprawdzenie wartości pozycyjnej w rzędach dziesiątek milionów i dziesiątek tysięcy",null],[1,"(a) Zaokrąglij liczbę 84 783 324 do pełnych milionów: ______; (b) Zaokrąglij liczbę 217 763 do pełnych dziesiątek tysięcy: ______.","(a) 85 000 000; (b) 220 000",[],"(a) Cyfra setek tysięcy to 7 >= 5, więc zaokrąglamy w górę do 85 000 000; (b) Cyfra tysięcy to 7 >= 5, więc zaokrąglamy w górę do 220 000. | Kryteria oceniania: 1 pkt za każdą lukę; nie pomijaj końcowych zer.","fill","Zaokrąglanie liczb wielocyfrowych do dziesiątek tysięcy i do milionów",null],[1,"Uzupełnij luki zgodnie z regułą (wszystkie muszą być poprawne, aby zdobyć punkt): 388 000 -> 389 000 -> ______ -> ______ -> 392 000","390 000, 391 000",[],"Dodawaj po 1000 w każdym kroku, pamiętając o przejściu przez rząd dziesiątek tysięcy z 389 000 na 390 000 i 391 000. | Kryteria oceniania: Wszystkie odpowiedzi muszą być poprawne, aby otrzymać punkty.","fill","Liczenie co 1000 z przekroczeniem progu dziesiątek tysięcy",null],[1,"Zapisz słowami „najmniejszą 7-cyfrową liczbę nieparzystą”: ______","jeden milion jeden (lub milion jeden)",[],"Najmniejsza liczba 7-cyfrowa to 1 000 000 (parzysta); dodanie 1 daje najmniejszą 7-cyfrową liczbę nieparzystą 1 000 001, czyli słownie „jeden milion jeden”. | Kryteria oceniania: 0 pkt za odpowiedź „jeden milion” (liczba parzysta).","fill","Zapisanie słowami najmniejszej 7-cyfrowej liczby nieparzystej",null],[2,"Wybierz 7 kart spośród następujących 8 kart z cyframi: „5, 8, 4, 7, 1, 3, 2, 9”, aby ułożyć największą 7-cyfrową liczbę nieparzystą: ______","9 875 431",[],"Aby zmaksymalizować liczbę 7-cyfrową, na pierwszych sześciu miejscach ustaw największe cyfry 9, 8, 7, 5, 4, 3 (odrzucając parzystą cyfrę 2), a w rzędzie jedności umieść najmniejszą cyfrę nieparzystą 1, otrzymując 9 875 431 (jest to więcej niż 9 875 423 uzyskane po odrzuceniu 1!). | Kryteria oceniania: Częsty błąd: nawykowe odrzucenie najmniejszej cyfry 1 i wpisanie 9 875 423 (przeoczenie, że odrzucenie 2 pozwala wstawić 3 w rzędzie dziesiątek), 0 pkt.","fill","Wybór 7 z 8 kart do utworzenia największej 7-cyfrowej liczby nieparzystej",null],[2,"Jaką najmniejszą liczbę trzeba dodać do „9 999 997”, aby otrzymać 8-cyfrową liczbę nieparzystą? ______","4",[],"Najmniejsza liczba 8-cyfrowa to 10 000 000 (parzysta), więc najmniejsza 8-cyfrowa liczba nieparzysta to 10 000 001; 10 000 001 - 9 999 997 = 4. | Kryteria oceniania: Łatwo przeoczyć słowo „nieparzystą” i odpowiedzieć 3 (co daje parzystą 10 000 000), 0 pkt!","fill","Podwójna pułapka: przejście do 8-cyfrowej liczby „nieparzystej”",null],[2,"Przyjrzyj się uważnie 6-kolumnowemu liczydłu (wskazującemu 235 904). W tej liczbie wartość reprezentowana przez cyfrę dziesiątek tysięcy jest ______ razy większa od wartości reprezentowanej przez cyfrę tysięcy.","6",[],"Cyfra „3” w rzędzie dziesiątek tysięcy oznacza 30 000, a cyfra „5” w rzędzie tysięcy oznacza 5000; 30 000 ÷ 5000 = 6 razy! | Kryteria oceniania: Wielu uczniów mechanicznie powtarza „sąsiednie rzędy różnią się 10 razy” i błędnie wpisuje 10, 0 pkt!","fill","Stosunek wartości cyfry dziesiątek tysięcy do cyfry tysięcy (30000 ÷ 5000 = 6, nie 10!)",{"kind":"abacus_6col","columns":["ST","DT","T","S","D","J"],"beads":[2,3,5,9,0,4]}],[2,"Wydatki firmy A w zeszłym roku wyniosły $635 694. Po zaokrągleniu do pełnych „tysięcy” wydatki firmy A i firmy B były dokładnie takie same. Która z poniższych kwot mogła być rzeczywistym wydatkiem firmy B?","$636 423",["$635 204","$636 647","$634 780"],"Zaokrąglenie kwoty $635 694 firmy A do pełnych tysięcy daje $636 000. Sprawdzamy opcje: $635 204 -> $635 000, $636 647 -> $637 000, $636 423 -> $636 000, $634 780 -> $635 000. | Kryteria oceniania: Przyznaj punkt za wybranie $636 423.","mc","Wyznaczanie możliwej wartości rzeczywistej na podstawie tej samej wartości zaokrąglonej do tysięcy",null],[3,"Uporządkuj poniższe cztery liczby od największej do najmniejszej (wpisz litery; wszystkie muszą być poprawne, aby zdobyć punkt):\nA. dwieście czterdzieści milionów dziewięć   B. najmniejsza 9-cyfrowa liczba nieparzysta   C. 231 500 000   D. dziewięćdziesiąt osiem milionów","A > C > B > D",[],"Zapisz cyframi arabskimi, aby porównać: A = 240 000 009, B = 100 000 001, C = 231 500 000, D = 98 000 000; stąd A > C > B > D. | Kryteria oceniania: Całość musi być poprawna; uczniowie często błędnie stawiają dziewięćdziesiąt osiem milionów (8 cyfr) przed najmniejszą 9-cyfrową liczbą nieparzystą.","fill","Porządkowanie liczb zapisanych słownie, cyframi i opisowo (wszystko albo nic)",null],[2,"Wiadomo, że dodatnia liczba całkowita K ma dokładnie 3 dzielniki, a mianowicie 1, 5 i K. Wtedy K = ______.","25",[],"Posiadanie tylko jednego dzielnika (5) poza 1 i samą sobą oznacza, że K = 5 × 5 = 25 (jej 3 dzielniki to 1, 5 i 25). | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Powtórka z dzielników: liczba mająca dokładnie 3 dzielniki musi być kwadratem liczby pierwszej",null]],"MATH-P5-02-FRACADD":[[1,"3 7/9 + 5 1/4 + 1/2 = ? (Podaj wynik w najprostszej postaci)","9 19/36",[],"Znajdź wspólny mianownik 36: 3 28/36 + 5 9/36 + 18/36 = 8 55/36 = 9 19/36. | Kryteria oceniania: Wynik musi być zapisany jako liczba mieszana w postaci nieskracalnej.","fill","Dodawanie liczb mieszanych o różnych mianownikach i skracanie",null],[1,"7 - 2 5/7 - 1/6 = ?","4 5/42",[],"Najpierw połącz oba odjemniki: 2 30/42 + 7/42 = 2 37/42; 7 - 2 37/42 = 6 42/42 - 2 37/42 = 4 5/42. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Kolejne odejmowanie dwóch ułamków o różnych mianownikach od liczby całkowitej",null],[1,"11 1/4 - 8 3/8 + 5 1/2 = ?","8 3/8",[],"Sprowadź do mianownika 8: 11 2/8 - 8 3/8 + 5 4/8 = (11 - 8 + 5) + (2 - 3 + 4)/8 = 8 3/8. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Dodawanie i odejmowanie liczb mieszanych o różnych mianownikach z pożyczaniem całości",null],[1,"Spośród liczb 3 9/11, 2 1/2 i 2 3/8 najmniejsza jest liczba ______.","2 3/8",[],"Najpierw porównaj części całkowite: 3 9/11 jest największa; następnie porównaj 1/2 (= 4/8) i 3/8: 3/8 jest mniejsze, więc 2 3/8 jest najmniejsza. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Porównywanie wielkości trzech liczb mieszanych",null],[1,"Starszy brat bierze udział w maratonie o długości 42 km. Przebiega 15 5/6 km do pierwszego punktu z wodą, a następnie kolejne 7 3/4 km do drugiego punktu z wodą. Ile km biegu jeszcze mu zostało?","18 5/12 km",[],"Pozostały dystans: 42 - 15 5/6 - 7 3/4 = 42 - (15 10/12 + 7 9/12) = 42 - 23 7/12 = 18 5/12 (km)\nOdpowiedź: Do końca biegu zostało 18 5/12 km. | Kryteria oceniania: Wymagane pełne działanie, obliczenia pośrednie, uproszczony wynik i zdanie z odpowiedzią.","word","Zadanie tekstowe na obliczanie pozostałego dystansu w km przez odejmowanie",null]],"MATH-P5-03-FRACMUL":[[1,"6 2/9 × 1 3/8 = ? (Podaj wynik w najprostszej postaci)","8 5/9",[],"Zamień na ułamki niewłaściwe: (56/9) × (11/8) = (7/9) × (11/1) = 77/9 = 8 5/9. | Kryteria oceniania: Częsty błąd: mnożenie oddzielnie części całkowitych i ułamkowych (zapis 6×1 + 2/9×3/8), 0 pkt!","fill","Mnożenie liczb mieszanych przez zamianę na ułamki niewłaściwe i skracanie na krzyż",null],[1,"5/12 × (3 - 1 1/5) = ? (Podaj wynik w najprostszej postaci)","3/4",[],"W nawiasie: 3 - 1 1/5 = 1 4/5 = 9/5; 5/12 × 9/5 = 9/12 = 3/4. | Kryteria oceniania: Odejmij punkty, jeśli wynik nie jest skrócony do najprostszej postaci (zapis 9/12).","fill","Obliczanie nawiasów przed mnożeniem ułamków",null],[2,"Powieść składa się z Tomu 1 i Tomu 2. Tom 1 ma 240 stron, a Tom 2 ma 1 1/15 razy więcej stron niż Tom 1. Ile stron mają oba tomy „razem”?","496 stron",[],"Łączna liczba stron: 240 + 240 × 1 1/15 = 240 + 256 = 496 (stron) (lub 240 × (1 + 1 1/15) = 496 stron)\nOdpowiedź: Oba tomy mają razem 496 stron. | Kryteria oceniania: Obliczenie tylko Tomu 2 (256 stron) i zapomnienie o dodaniu Tomu 1 (240 stron) daje błędny zapis działania i 0 pkt.","word","Tom 2 jest 1 1/15 razy dłuższy od Tomu 1; obliczanie łącznej liczby stron obu tomów",null],[2,"Każdy kartonik herbaty cytrynowej ma 250 mL. Butelka herbaty cytrynowej ma pojemność „o 9/10 większą” niż kartonik (tzn. o 9/10 pojemności kartonika więcej). Butelka herbaty cytrynowej ma ______ mL.","475",[],"250 × (1 + 9/10) = 250 × (19/10) = 475 mL (lub 250 + 250 × 9/10 = 250 + 225 = 475 mL). | Kryteria oceniania: Nie licz błędnie 250 + 9/10 = 250 9/10 mL (pomijając pomnożenie przez podstawę 250 mL).","fill","„O 9/10 więcej” oznacza część całości, a nie rzeczywistą objętość w mL",null],[3,"Do zrobienia jednej kokardki potrzeba 1 1/6 m wstążki. Mama ma 12 1/2 m wstążki i chce zrobić 10 kokardek.\n(a) Czy wystarczy jej wstążki? (Tak / Nie): ______;\n(b) Dlaczego? (Wyjaśnij za pomocą wyrażenia): ______.","(a) Tak; (b) Do zrobienia 10 kokardek potrzeba tylko 1 1/6 × 10 = 11 2/3 m, co jest mniejsze niż 12 1/2 m (zostaje 5/6 m)",[],"Potrzebna wstążka = (7/6) × 10 = 70/6 = 11 2/3 m; ponieważ 11 2/3 < 12 1/2, wstążki wystarczy. | Kryteria oceniania: Wniosek i uzasadnienie matematyczne muszą być w pełni zgodne, aby otrzymać komplet punktów.","fill","Zadanie otwarte z uzasadnieniem: „Czy wystarczy? Dlaczego?”",null],[1,"Szczeniak zjada 1/6 kg karmy każdego dnia. Ile kg karmy zjada w ciągu jednego tygodnia? (Podaj wynik jako liczbę mieszaną)","1 1/6 kg",[],"W tygodniu jest 7 dni.\nŁącznie zjedzona karma: 1/6 × 7 = 7/6 = 1 1/6 (kg)\nOdpowiedź: W ciągu jednego tygodnia zjada 1 1/6 kg karmy. | Kryteria oceniania: Wynik musi być zapisany jako liczba mieszana 1 1/6 (nie jako ułamek niewłaściwy 7/6).","word","Mnożenie ułamka połączone z wiedzą, że 1 tydzień to 7 dni",null],[1,"Worek czerwonego ryżu waży 2 kg, a worek białego ryżu waży 4 1/2 razy więcej niż worek czerwonego ryżu. Rodzina pana Chana zjadła w zeszłym tygodniu 1/6 worka białego ryżu, co oznacza, że zjedli ______ kg białego ryżu.","1 1/2 (lub 1.5)",[],"Jeden worek białego ryżu waży 2 × 4 1/2 = 9 kg; zjedzona ilość = 9 × 1/6 = 9/6 = 1 1/2 kg. | Kryteria oceniania: Odejmij punkty, jeśli wynik nie jest skrócony.","fill","Dwuetapowe mnożenie ułamków (oblicz wagę białego ryżu, potem pomnóż przez zjedzoną część)",null]],"MATH-P5-04-FRACDIV":[[1,"9/10 ÷ 6 = ? (Podaj wynik w najprostszej postaci)","3/20",[],"9/10 × 1/6 = (3/10) × (1/2) = 3/20. | Kryteria oceniania: Odejmij punkty, jeśli ułamek nie jest skrócony do najprostszej postaci (zapis 9/60).","fill","Dzielenie ułamka przez liczbę całkowitą z użyciem odwrotności i skracania",null],[1,"24 ÷ 3 3/13 = ? (Podaj wynik w najprostszej postaci)","7 3/7",[],"3 3/13 = 42/13; 24 × (13/42) = (4 × 13) / 7 = 52/7 = 7 3/7. | Kryteria oceniania: Wynik musi być liczbą mieszaną w postaci nieskracalnej.","fill","Dzielenie liczby całkowitej przez liczbę mieszaną za pomocą odwrotności ułamka niewłaściwego",null],[1,"3/4 × 2 2/5 ÷ 6/7 = ? (Podaj wynik w najprostszej postaci)","2 1/10",[],"(3/4) × (12/5) × (7/6) = (3 × 12 × 7) / (4 × 5 × 6) = 21/10 = 2 1/10. | Kryteria oceniania: Przyznaj punkt za poprawny uproszczony wynik.","fill","Mnożenie i dzielenie ułamków w jednym wyrażeniu (odwracamy tylko dzielnik)",null],[1,"12 ÷ 1 1/5 ÷ 2 2/3 = ? (Podaj wynik w najprostszej postaci)","3 3/4",[],"12 × (5/6) × (3/8) = 10 × (3/8) = 30/8 = 15/4 = 3 3/4. | Kryteria oceniania: Uczniowie często zapominają wziąć odwrotność również drugiego dzielnika.","fill","Kolejne dzielenie ułamków przez mnożenie przez odwrotności wszystkich dzielników",null],[1,"2 1/12 × 4/5 + 3 2/3 ÷ 2 4/9 = ? (Podaj wynik w najprostszej postaci)","3 1/6",[],"Lewa część: (25/12) × (4/5) = 5/3 = 1 2/3; prawa część: (11/3) × (9/22) = 3/2 = 1 1/2; suma = 1 4/6 + 1 3/6 = 3 1/6. | Kryteria oceniania: Wynik musi być liczbą mieszaną w najprostszej postaci.","fill","Kolejność wykonywania działań: mnożenie i dzielenie ułamków przed dodawaniem",null],[1,"Które z poniższych wyrażeń najlepiej nadaje się do oszacowania wartości „5 7/10 ÷ 2 3/4”?","6 ÷ 3",["5 ÷ 2","5 ÷ 3","6 ÷ 2"],"5 7/10 jest bliskie 6 (7/10 > 1/2); 2 3/4 jest bliskie 3 (3/4 > 1/2); dlatego 6 ÷ 3 jest najlepszym oszacowaniem. | Kryteria oceniania: Przyznaj punkt za wybranie 6 ÷ 3.","mc","Szacowanie dzielenia liczb mieszanych przez zaokrąglanie do najbliższej całości",null],[1,"Ile ułamków „5/7” dodanych do siebie daje sumę równą 8 4/7?","12",["4","8","10"],"8 4/7 = 60/7; (60/7) ÷ (5/7) = 60 ÷ 5 = 12. | Kryteria oceniania: Przyznaj punkt za wybranie 12.","mc","Od wielokrotnego dodawania do dzielenia: ile ułamków 5/7 daje w sumie 8 4/7",null],[1,"Skrzynka truskawek waży 10 1/2 kg. Sprzedawca dzieli 1/2 skrzynki po równo na 3 porcje. Ile kg waży każda porcja? (Podaj wynik w najprostszej postaci)","1 3/4 kg",[],"Waga każdej porcji: 10 1/2 × 1/2 ÷ 3 = (21/2) × (1/2) × (1/3) = 7/4 = 1 3/4 (kg)\nOdpowiedź: Każda porcja waży 1 3/4 kg. | Kryteria oceniania: Wymagane pełne wyrażenie, kroki, najprostsza postać i zdanie z odpowiedzią.","word","Zadanie tekstowe na równy podział z wykorzystaniem dzielenia ułamków",null],[2,"Jeśli 6/11 ÷ □ = 1/33, to □ = ______.","18",[],"Dzielnik = dzielna ÷ iloraz = (6/11) ÷ (1/33) = (6/11) × 33 = 6 × 3 = 18. | Kryteria oceniania: Częsty błąd: obliczanie (6/11) × (1/33), 0 pkt.","fill","Wyznaczanie nieznanego dzielnika w dzieleniu ułamków",null],[2,"Sklep spożywczy ma 3 jednakowe kartony makaronu ryżowego, ważące łącznie 14 2/5 kg. Jeśli każde opakowanie makaronu waży 2/5 kg, ile opakowań znajduje się w „jednym kartonie”?","12 opakowań",[],"Liczba opakowań w jednym kartonie: 14 2/5 ÷ 3 ÷ 2/5 = (72/5) × (1/3) × (5/2) = 12 (opakowań)\nOdpowiedź: W jednym kartonie jest 12 opakowań. | Kryteria oceniania: Częsty błąd: zapomnienie o podzieleniu przez 3 i podanie 36 opakowań dla wszystkich 3 kartonów (błędne działanie, 0 pkt!).","word","Dwuetapowe dzielenie: od łącznej wagi 3 kartonów do liczby opakowań w „1 kartonie”",null],[2,"Kelner rozlewa 3 4/5 L sosu sojowego do butelek o pojemności 3/8 L każda. „Co najwyżej” ile butelek można napełnić do pełna?","10 butelek",["9 butelek","11 butelek","12 butelek"],"(3 4/5) ÷ (3/8) = (19/5) × (8/3) = 152/15 = 10 2/15 (butelki); reszta nie wystarczy do napełnienia kolejnej butelki, więc można napełnić co najwyżej 10 butelek. | Kryteria oceniania: Przyznaj punkt za wybranie 10 butelek.","mc","Dzielenie ułamków z zaokrągleniem w dół (co najwyżej ile butelek można napełnić)",null],[2,"Pojemność akwarium wynosi 30 L, a każde wiadro mieści co najwyżej 8 1/2 L wody. Aby napełnić puste akwarium za pomocą wiadra, potrzeba „co najmniej” ilu wiader wody?","4 wiadra",[],"30 ÷ 8 1/2 = 30 × (2/17) = 60/17 = 3 9/17 (wiadra)\n3 wiadra nie wystarczą do napełnienia akwarium, więc potrzeba co najmniej 4 wiader.\nOdpowiedź: Potrzeba co najmniej 4 wiader wody. | Kryteria oceniania: Wpisanie 3 9/17 wiadra lub 3 wiader powoduje utratę punktu za odpowiedź.","word","Dzielenie ułamków z zaokrągleniem w górę (co najmniej ile wiader potrzeba)",null],[3,"Mama rozlewa 2 1/2 L mleka sojowego do butelek o pojemności 4/5 L każda:\n(a) Można napełnić co najwyżej ______ butelek;\n(b) Po napełnieniu butelek zostaje ______ L mleka sojowego;\n(c) Jeśli mama chce napełnić „jeszcze jedną butelkę”, musi dolać co najmniej ______ L mleka sojowego.","(a) 3; (b) 1/10; (c) 7/10",[],"(a) (5/2) ÷ (4/5) = 25/8 = 3 1/8 butelki, więc można napełnić co najwyżej 3 butelki;\n(b) Pozostałe mleko sojowe = 2 1/2 - 3 × (4/5) = 5/2 - 12/5 = 1/10 L (Uwaga: NIE 1/8 L! 1/8 oznacza „1/8 butelki”);\n(c) Ilość, której nadal brakuje = 4/5 - 1/10 = 8/10 - 1/10 = 7/10 L. | Kryteria oceniania: W (b) najczęstszym błędem na egzaminach jest napisanie 1/8 L (pomylenie ułamka butelki z litrami), 0 pkt!","fill","Trudne zadanie egzaminacyjne: rzeczywista reszta w litrach i ilość potrzebna do napełnienia kolejnej butelki",null],[3,"Ming Hin spędził 1 3/4 godziny na odrabianiu pracy domowej. Jeśli zaczął o `4:00 p.m.`, to skończył o ______. (Podaj odpowiedź w „systemie 24-godzinnym”)","17:45",[],"1 3/4 godziny = 1 godzina 45 minut; 4:00 p.m. = 16:00; 16:00 + 1 godzina 45 minut = 17:45. | Kryteria oceniania: Zapisanie 5:45 p.m. (brak systemu 24-godzinnego) daje 0 pkt; potraktowanie 3/4 godziny jako 34 min lub 75 min daje 0 pkt.","fill","Zamiana ułamkowych godzin na minuty oraz czasu 12-godzinnego na 24-godzinny",null],[1,"Zapisz każdy iloraz jako ułamek w najprostszej postaci: (a) 4 ÷ 12 = ______; (b) 16 ÷ 14 = ______ (jako liczba mieszana w najprostszej postaci).","(a) 1/3; (b) 1 1/7",[],"(a) 4/12 = 1/3; (b) 16/14 = 8/7 = 1 1/7. | Kryteria oceniania: Odejmij punkty, jeśli nie skrócono do najprostszej postaci.","fill","Zapisywanie dzielenia dwóch liczb całkowitych jako ułamka w najprostszej postaci",null],[1,"W klasie 5A jest 14 chłopców i 16 dziewcząt.\n(a) Liczba dziewcząt stanowi ______ liczby chłopców (liczba mieszana w najprostszej postaci);\n(b) Chłopcy stanowią ______ całej klasy (ułamek w najprostszej postaci).","(a) 1 1/7; (b) 7/15",[],"(a) 16 ÷ 14 = 1 1/7 razy; (b) Cała klasa = 14 + 16 = 30 uczniów, więc chłopcy stanowią 14/30 = 7/15. | Kryteria oceniania: 1 pkt za każdą lukę; odejmij punkty, jeśli nie skrócono.","fill","Wyznaczanie ułamka całej klasy (najpierw zsumuj wszystkich uczniów, potem skróć)",null],[2,"Mama dzieli 2 5/8 kg żelek po równo na 7 porcji. Młodszy brat bierze jedną porcję i zjada „pół porcji”. Młodszy brat zjada ______ kg żelek. (W najprostszej postaci)","3/16",[],"Każda porcja waży: 2 5/8 ÷ 7 = (21/8) × (1/7) = 3/8 kg; pół porcji = (3/8) × (1/2) = 3/16 kg. | Kryteria oceniania: Zapomnienie o wzięciu „pół porcji” (wpisanie 3/8) daje 0 pkt.","fill","Dwuetapowe dzielenie ułamków: podziel na 7 porcji, a potem weź „pół porcji”",null],[2,"W baku samochodu taty jest 33 1/2 L benzyny. Codzienny przejazd do biura i z powrotem zużywa 3 3/10 L benzyny. Co najwyżej ile przejazdów w obie strony do biura można wykonać na tej benzynie? ______","10",[],"(33 1/2) ÷ (3 3/10) = (67/2) × (10/33) = 335/33 = 10 5/33 (przejazdu); pozostała benzyna nie wystarcza na kolejny przejazd w obie strony, więc co najwyżej 10 razy. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Zaokrąglanie w dół przy dzieleniu ułamków dla maksymalnej liczby przejazdów w obie strony",null]],"MATH-P5-07-DECMUL":[[1,"1.06 × 3.2 = ?","3.392",[],"106 × 32 = 3392; oba czynniki mają łącznie 2 + 1 = 3 miejsca po przecinku, co daje 3.392. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Ustalanie miejsca przecinka przy mnożeniu ułamka o 2 miejscach po przecinku przez ułamek o 1 miejscu",null],[1,"0.02 × 0.05 = ?","0.001",[],"2 × 5 = 10; oba czynniki mają łącznie 2 + 2 = 4 miejsca po przecinku, co daje najpierw 0.0010, a po odrzuceniu końcowego zera 0.001. | Kryteria oceniania: Bardzo łatwo pomylić się i zapisać 0.01 lub 0.0001 (0 pkt).","fill","Mnożenie ułamków dziesiętnych wymagające dopisania zer wiodących i odrzucenia zera końcowego",null],[1,"24.8 × 25 = ?","620",[],"Rozłóż 24.8 na 6.2 × 4; 6.2 × (4 × 25) = 6.2 × 100 = 620. | Kryteria oceniania: Odrzuć końcowe .0 i wpisz liczbę całkowitą 620.","fill","Sprytne liczenie: mnożenie ułamka dziesiętnego przez 25 przez wyłączenie 4, aby uzyskać 100",null],[1,"8.3 × 0.14 = ? (Zaokrąglij wynik do części dziesiątych)","1.2",[],"8.3 × 0.14 = 1.162; zaokrąglając do części dziesiątych, cyfra części setnych to 6 >= 5, więc zaokrąglamy w górę do 1.2. | Kryteria oceniania: Odejmij punkty, jeśli wynik nie został zaokrąglony (zapis 1.162).","fill","Zaokrąglanie iloczynu ułamków dziesiętnych do części dziesiątych",null],[1,"Które z poniższych wyrażeń najlepiej nadaje się do oszacowania wartości „21.49 × 9.9”?","21 × 10",["21 × 9","22 × 9","22 × 10"],"Liczba 21.49 ma 4 w rzędzie części dziesiątych, więc zaokrągla się w dół do około 21; 9.9 ma 9 w rzędzie części dziesiątych, więc zaokrągla się w górę do około 10; zatem wyrażenie 21 × 10 jest najodpowiedniejsze. | Kryteria oceniania: Przyznaj punkt za wybranie 21 × 10.","mc","Szacowanie mnożenia ułamków dziesiętnych",null],[1,"W pracowni plastycznej było pierwotnie 5 rolek wstążki, każda o długości 4.83 m. Po zużyciu 13.45 m ile m wstążki zostało?","10.7 m",["1.7 m","17.7 m","24.15 m"],"4.83 × 5 - 13.45 = 24.15 - 13.45 = 10.7 m. | Kryteria oceniania: Przyznaj punkt za wybranie 10.7 m.","mc","Zastosowanie mnożenia i odejmowania ułamków dziesiętnych",null],[2,"Sklep z suszonymi owocami morza pakuje suszone kalmary w torebki po 0.6 kg każda. Suszone kalmary kosztują $32.4 za kg. Mama kupuje 7 torebek suszonych kalmarów. Ile musi zapłacić łącznie? (Zaokrąglij wynik do części dziesiątych)","$136.1",[],"Łączna kwota do zapłaty: 32.4 × 0.6 × 7 = 19.44 × 7 = 136.08 (dolarów) ≈ 136.1 (dolarów)\nOdpowiedź: Musi zapłacić łącznie około $136.1. | Kryteria oceniania: Poprawne działanie w jednej linii; wynik końcowy musi być zaokrąglony do części dziesiątych ($136.1).","word","Kolejne mnożenie ułamków dziesiętnych do obliczenia ceny łącznej i zaokrąglenie do części dziesiątych",null],[1,"1.25 × 9 = ?","11.25",[],"125 × 9 = 1125, po oddzieleniu dwóch miejsc dziesiętnych otrzymujemy 11.25 (lub 1.25 × 8 + 1.25 = 10 + 1.25 = 11.25). | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Mnożenie liczby o 2 miejscach po przecinku przez liczbę całkowitą 1-cyfrową",null]],"MATH-P5-06-DECSHIFT":[[1,"Które z poniższych wyrażeń ma taką samą wartość jak „0.54 × 5.3”?","5.4 × 0.53",["5.4 × 5.3","54 × 5.3","54 × 0.0053"],"0.54 × 5.3 ma łącznie 2 + 1 = 3 miejsca po przecinku; 5.4 × 0.53 ma również 1 + 2 = 3 miejsca po przecinku przy tych samych cyfrach znaczących, więc iloczyn pozostaje niezmieniony. | Kryteria oceniania: Przyznaj punkt za wybranie 5.4 × 0.53.","mc","Niezmienniczość iloczynu przy przeciwnych przesunięciach przecinka dziesiętnego",null]],"MATH-P5-05-DEC3":[[1,"Która z poniższych liczb jest najmniejsza?","8.523",["8.53","9","8.8"],"Porównaj kolejno jedności, części dziesiąte i części setne: 8.523 < 8.53 < 8.8 < 9. | Kryteria oceniania: Przyznaj punkt za wybranie 8.523.","mc","Porównywanie ułamków dziesiętnych (więcej cyfr po przecinku nie oznacza większej liczby)",null],[2,"Waga starszego brata wynosi 59.5997 kg. Jaki jest wynik zaokrąglenia jego wagi do „części setnych”?","59.60 kg",["59 kg","59.59 kg","59.6 kg"],"Zaokrąglając do części setnych, cyfra części tysięcznych 9 zaokrągla w górę; 9 + 1 = 10 w rzędzie części setnych przenosi 1 do części dziesiątych, dając 6, a „0 w rzędzie części setnych należy zachować”, aby pokazać dokładność: zapisujemy 59.60 kg! | Kryteria oceniania: Wybór 59.6 kg to klasyczna pułapka szkolna (nigdy nie odrzucaj końcowego 0 na zaokrąglonym miejscu)!","mc","Zaokrąglanie do części setnych: bezwzględna zasada zachowania końcowego 0!",null],[2,"W liczbie „42.573” różnica między wartościami reprezentowanymi przez cyfrę „5” i cyfrę „3” wynosi ______.","0.497",[],"Cyfra „5” w rzędzie części dziesiątych oznacza 0.5, a cyfra „3” w rzędzie części tysięcznych oznacza 0.003; różnica = 0.500 - 0.003 = 0.497. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź; uczniowie często błędnie obliczają 0.5 - 0.3 = 0.2 lub 5 - 3 = 2.","fill","Różnica między dwiema wartościami pozycyjnymi w ułamku dziesiętnym (dopisanie zer przed odejmowaniem)",null],[2,"Pojemność wiadra wynosi 2.3 L i znajduje się w nim już 1.25 L wody. Z butelki o pojemności 1.8 L dolewa się wody do wiadra, aż wiadro będzie zupełnie pełne. Ile L wody zostało w butelce?","0.75 L",[],"Woda potrzebna do napełnienia wiadra: 2.3 - 1.25 = 1.05 (L)\nWoda pozostała w butelce: 1.8 - (2.3 - 1.25) = 1.8 - 1.05 = 0.75 (L)\nOdpowiedź: W butelce zostało 0.75 L wody. | Kryteria oceniania: Użyj nawiasów 1.8 - (2.3 - 1.25) lub wyraźnie pokaż oba etapy.","word","Obliczanie ilości wody pozostałej w butelce po dopełnieniu częściowo napełnionego wiadra",null],[3,"Starsza siostra używa kart z cyframi „6, 8, 4, 2” oraz przecinka dziesiętnego, aby ułożyć „największą liczbę o 2 miejscach po przecinku”, a młodszy brat używa tych samych czterech kart, aby ułożyć „najmniejszą liczbę o 2 miejscach po przecinku”. Różnica między ich dwiema liczbami wynosi ______.","61.56",[],"Największa liczba o 2 miejscach po przecinku to 86.42, a najmniejsza to 24.86; różnica = 86.42 - 24.86 = 61.56. | Kryteria oceniania: Dokładnie sprawdź pożyczanie zarówno w rzędzie części setnych, jak i części dziesiątych podczas odejmowania.","fill","Różnica między największą a najmniejszą liczbą o 2 miejscach po przecinku z 4 kart",null],[1,"50 - 1.49 = ?","48.51",[],"50.00 - 1.49 = 48.51. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Odejmowanie liczby o 2 miejscach po przecinku od liczby całkowitej z pożyczaniem",null]],"MATH-P5-10-PARAAREA":[[2,"Oblicz pole równoległoboku. Jego pole wynosi ______ cm².","126",[],"Pole równoległoboku = podstawa × odpowiednia wysokość = 14 × 9 = 126 cm² (skośny bok 11 cm nie jest wysokością; to zmyłka!). | Kryteria oceniania: Pomnożenie przez skośny bok 14 × 11 = 154 daje 0 pkt.","fill","Pole równoległoboku ze skośnym bokiem jako zbędną daną",{"kind":"parallelogram_area","baseCm":14,"heightCm":9,"slantCm":11}],[1,"Równoległobok ma pole 702 m², wysokość 26 m i skośny bok 30 m. Długość jego odpowiedniej podstawy wynosi ______ m.","27",[],"Podstawa = Pole ÷ Wysokość = 702 ÷ 26 = 27 m (skośny bok 30 m to zmyłka). | Kryteria oceniania: Odejmij punkty za brak lub błędną jednostkę.","fill","Wyznaczanie podstawy równoległoboku na podstawie pola i wysokości (ze skośnym bokiem jako zmyłką)",{"kind":"parallelogram_find_base","areaM2":702,"heightM":26,"slantM":30}],[1,"Równoległobok ma podstawę 20 cm, skośny bok 25 cm i pole 440 cm². Jaka jest jego wysokość w cm?","22 cm",["20 cm","25 cm","44 cm"],"Wysokość = Pole ÷ Podstawa = 440 ÷ 20 = 22 cm. | Kryteria oceniania: Przyznaj punkt za wybranie 22 cm.","mc","Wyznaczanie wysokości równoległoboku na podstawie pola i podstawy",{"kind":"parallelogram_find_h","areaCm2":440,"baseCm":20,"slantCm":25}],[2,"Dwa sąsiednie boki równoległoboku mają odpowiednio długości 15 cm i 10 cm. Wiedząc, że wysokość opuszczona na bok 15 cm ma 8 cm, oblicz wysokość opuszczoną na bok 10 cm: ______ cm.","12",[],"Najpierw oblicz pole równoległoboku = 15 × 8 = 120 cm²; następnie podziel to samo pole przez drugą podstawę 10 cm: odpowiednia wysokość = 120 ÷ 10 = 12 cm. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź; klasyczne zadanie egzaminacyjne z dwiema parami podstawy i wysokości!","fill","Odpowiednie podstawy i wysokości równoległoboku: wykorzystanie równego pola do znalezienia drugiej wysokości",null],[3,"Przez prostokątny trawnik o długości 25 m i szerokości 16 m biegnie skośna żwirowa ścieżka w kształcie równoległoboku o szerokości 3 m (przecinająca trawnik od górnej krawędzi do dolnej krawędzi, o podstawie 3 m i wysokości prostopadłej 16 m). Łączne pole pozostałego trawnika wynosi ______ m².","352",[],"Pole ścieżki = 3 × 16 = 48 m²; zsunięcie lewej i prawej części trawnika tworzy prostokąt o długości (25 - 3) = 22 m i szerokości 16 m, więc pole = 22 × 16 = 352 m². | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Zaawansowane pole: usunięcie ścieżki-równoległoboku z prostokąta (ta sama wysokość)",null]],"MATH-P5-11-TRIAREA":[[1,"Trójkąt ma podstawę 16 cm i odpowiednią wysokość 11 cm. Jego pole wynosi ______ cm².","88",[],"Pole trójkąta = podstawa × wysokość ÷ 2 = 16 × 11 ÷ 2 = 88 cm². | Kryteria oceniania: Zapomnienie o podzieleniu przez 2 i wpisanie 176 daje 0 pkt.","fill","Pole trójkąta: zapomnienie o podzieleniu przez 2",{"kind":"triangle_area_basic","baseCm":16,"heightCm":11}],[2,"Przyjrzyj się uważnie trójkątowi rozwartokątnemu. Pole tego trójkąta wynosi ______ cm².","300",[],"Jako podstawę trójkąta rozwartokątnego liczymy tylko ciągły bok 25 cm (nigdy nie dodawaj przerywanego przedłużenia 20 cm!). Pole = 25 × 24 ÷ 2 = 300 cm². | Kryteria oceniania: Przyjęcie podstawy jako 25 + 20 = 45 cm (co daje 540 cm²) daje 0 pkt! Klasyczna pułapka egzaminacyjna.","fill","Zewnętrzna wysokość trójkąta rozwartokątnego: nie wliczaj przerywanego przedłużenia podstawy!",{"kind":"obtuse_triangle_ext_height","baseCm":25,"extCm":20,"heightCm":24}],[1,"Trzy boki trójkąta prostokątnego mają długości 6 cm, 8 cm i 10 cm. Jego pole wynosi ______ cm².","24",[],"Dwa krótsze boki przy kącie prostym (6 cm i 8 cm) są prostopadłe i służą jako podstawa i wysokość; przeciwprostokątna 10 cm nie jest używana. Pole = 6 × 8 ÷ 2 = 24 cm². | Kryteria oceniania: Użycie przeciwprostokątnej 10 cm daje 0 pkt.","fill","Trójkąt prostokątny: dwa boki prostopadłe są podstawą i wysokością (przeciwprostokątna jako zmyłka)",null],[1,"Trójkąt ma pole 108 cm² i podstawę 18 cm. Jego wysokość wynosi ______ cm.","12",[],"Wysokość = Pole × 2 ÷ Podstawa = 108 × 2 ÷ 18 = 12 cm. | Kryteria oceniania: Najczęstszy błąd to zapomnienie o pomnożeniu przez 2 (obliczenie 108 ÷ 18 = 6 cm), 0 pkt!","fill","Wyznaczanie wysokości trójkąta z pola i podstawy (najpierw trzeba pomnożyć przez 2)",null],[1,"Dwa trójkąty leżą między parą prostych równoległych. Oba mają podstawy na tej samej prostej równoległej o równej długości 12 cm, a proste równoległe są oddalone od siebie o 7 cm. Różnica pól między tymi dwoma trójkątami wynosi ______ cm².","0",[],"Proste równoległe są wszędzie jednakowo oddalone, więc oba trójkąty mają tę samą podstawę (12 cm) i równą wysokość (7 cm), każdy o polu 42 cm²; różnica wynosi 0 cm². | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Zasada, że trójkąty o równej podstawie i równej wysokości mają równe pola",null]],"MATH-P5-12-TRAPAREA":[[1,"Trapez ma górną podstawę 12 m, dolną podstawę 18 m i wysokość 10 m. Pole tego trapezu wynosi ______ m².","150",[],"Pole trapezu = (12 + 18) × 10 ÷ 2 = 30 × 10 ÷ 2 = 150 m². | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Wzór na pole trapezu: (górna podstawa + dolna podstawa) × wysokość ÷ 2",{"kind":"trapezium_area","topM":12,"bottomM":18,"heightM":10}],[1,"Figura po prawej stronie powstała przez połączenie górnego i dolnego trapezu wzdłuż wspólnego boku 10 cm: górny trapez ma górną podstawę 15 cm, dolną podstawę 10 cm i wysokość 6 cm; dolny trapez ma górną podstawę 10 cm, dolną podstawę 20 cm i wysokość 8 cm. Pole całej figury wynosi ______ cm².","195",[],"Górny trapez = (15 + 10) × 6 ÷ 2 = 75 cm²; dolny trapez = (10 + 20) × 8 ÷ 2 = 120 cm²; pole całkowite = 75 + 120 = 195 cm². | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Pole figury złożonej z dwóch ułożonych jeden na drugim trapezów",{"kind":"double_trapezium_area","top1":15,"mid":10,"h1":6,"bot2":20,"h2":8}],[2,"Figura po prawej stronie powstała przez ułożenie dwóch jednakowych kwadratów obok siebie. Obwód całej figury wynosi 48 cm. Jakie jest pole „jednego” kwadratu w cm²?","64 cm²",["36 cm²","128 cm²","144 cm²"],"Dwa kwadraty ułożone obok siebie mają 6 zewnętrznych boków (nie 8!); każdy bok = 48 ÷ 6 = 8 cm; pole jednego kwadratu = 8 × 8 = 64 cm². | Kryteria oceniania: Przyznaj punkt za wybranie 64 cm²; podzielenie przez 8 dające bok 6 cm prowadzi do błędnej odpowiedzi 36 cm².","mc","Dwa jednakowe kwadraty obok siebie: obwód ma 6 boków (nie 8!), aby wyznaczyć pole",{"kind":"two_squares_perim","totalPerimCm":48}],[2,"Figura po prawej stronie to trapez o górnej podstawie 14 cm i dolnej podstawie 38 cm. Zacieniowany trójkąt o podstawie 38 cm i wierzchołku leżącym na górnej podstawie ma pole 380 cm².\n(a) Wysokość tego trapezu wynosi ______ cm;\n(b) Pole całego trapezu wynosi ______ cm².","(a) 20; (b) 520",[],"(a) Trójkąt i trapez mają „tę samą wysokość”: wysokość = 380 × 2 ÷ 38 = 20 cm;\n(b) Pole trapezu = (14 + 38) × 20 ÷ 2 = 52 × 10 = 520 cm². | Kryteria oceniania: 1 pkt za każdą lukę; bardzo częste zadanie egzaminacyjne z geometrii!","fill","Wyznaczanie wysokości i pola trapezu na podstawie pola wpisanego zacieniowanego trójkąta",{"kind":"trapezium_shaded_tri_height","topCm":14,"bottomCm":38,"triAreaCm2":380}],[1,"Z dolnej krawędzi prostokątnego kartonu o długości 16 cm i szerokości 10 cm wycięto trójkątne wcięcie o podstawie 16 cm i wysokości 6 cm. Pole pozostałej zacieniowanej części wynosi ______ cm².","112",[],"Pole prostokąta = 16 × 10 = 160 cm²; trójkątne wcięcie = 16 × 6 ÷ 2 = 48 cm²; pozostałe pole = 160 - 48 = 112 cm². | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Metoda odejmowania dla obliczenia pola zacieniowanej figury złożonej",{"kind":"rect_minus_tri","rectL":16,"rectW":10,"triBase":16,"triH":6}],[1,"Trapez ma pole 120 cm², wysokość 10 cm i górną podstawę 9 cm. Jego dolna podstawa ma długość ______ cm.","15",[],"Górna podstawa + dolna podstawa = Pole × 2 ÷ Wysokość = 120 × 2 ÷ 10 = 24 cm; dolna podstawa = 24 - 9 = 15 cm. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Wyznaczanie dolnej podstawy trapezu na podstawie pola, wysokości i górnej podstawy",null],[2,"Na papierze w kratkę narysowano wzór strzałki (złożony z prostokątnego trzonu o długości 8 cm i szerokości 4 cm połączonego z trójkątnym grotem o podstawie 8 cm i wysokości 5 cm). Pole całej strzałki wynosi ______ cm².","52",[],"Pole trzonu = 8 × 4 = 32 cm²; pole grota = 8 × 5 ÷ 2 = 20 cm²; pole całkowite = 32 + 20 = 52 cm². | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Podział figury strzałki na prostokąt i trójkąt",{"kind":"arrow_polygon_area","rectL":8,"rectW":4,"triBase":8,"triH":5}],[3,"Rolnik używa 46 m siatki ogrodzeniowej przy prostym kamiennym murze, aby ogrodzić ogródek warzywny w kształcie trapezu prostokątnego (ukośny bok przylega do kamiennego muru, a siatka tworzy górną podstawę, dolną podstawę oraz prostopadłą wysokość równą 14 m). Pole tego ogródka wynosi ______ m².","224",[],"Górna podstawa + dolna podstawa = 46 - 14 = 32 m (nie trzeba znać długości każdej z podstaw osobno!); pole trapezu = 32 × 14 ÷ 2 = 224 m². | Kryteria oceniania: Podstaw „górna podstawa + dolna podstawa = 32” bezpośrednio jako całość.","fill","Trapez ogrodzony przy murze (całkowita długość siatki minus wysokość daje sumę podstaw)",null],[1,"Na rysunku po prawej stronie punkt O jest środkiem okręgu, OE jest promieniem o długości 8 cm, a odcinek CF przechodzi przez środek O i ma oba końce na okręgu. Długość odcinka CF wynosi ______ cm.","16",[],"Odcinek CF przechodzi przez środek i oba jego końce leżą na okręgu, więc jest średnicą; średnica = promień × 2 = 8 × 2 = 16 cm. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Średnica jest równa 2 długościom promienia",{"kind":"circle_parts","center":"O","radiusCm":8,"diameterSeg":"CF","radiusSeg":"OE"}],[1,"Które z poniższych stwierdzeń dotyczących własności koła i okręgu jest „nieprawdziwe”?","Odcinek łączący dwa punkty na okręgu może być dłuższy od średnicy",["Średnica jest najdłuższym odcinkiem w kole","W kole można narysować nieskończenie wiele średnic","Suma długości dwóch promieni jest równa jednej średnicy"],"Żaden odcinek łączący dwa punkty na okręgu (cięciwa) nie może być dłuższy od średnicy, więc to stwierdzenie jest nieprawdziwe. | Kryteria oceniania: Przyznaj punkt za wybranie nieprawdziwego stwierdzenia.","mc","Rozpoznawanie, że średnica jest najdłuższym odcinkiem w kole",null],[1,"Dwa jednakowe styczne okręgi mieszczą się ciasno obok siebie wewnątrz prostokąta ABCD. Szerokość BC prostokąta wynosi 12 cm. Długość AB prostokąta wynosi ______ cm, a promień każdego okręgu wynosi ______ cm.","24, 6",[],"Szerokość prostokąta jest równa średnicy okręgu (12 cm), więc promień = 12 ÷ 2 = 6 cm; długość jest równa dwóm średnicom = 12 × 2 = 24 cm. | Kryteria oceniania: 1 pkt za każdą lukę.","fill","Dwa jednakowe okręgi wpisane obok siebie w prostokąt (długość = 2 × szerokość)",{"kind":"rect_two_circles","rectWidthBC":12}],[1,"Z tekturowego trapezu o górnej podstawie 30 cm, dolnej podstawie 60 cm i wysokości 30 cm wycięto „największe” możliwe koło. Jaka jest średnica tego koła w cm?","30 cm",["15 cm","45 cm","60 cm"],"Średnica koła nie może przekroczyć wysokości trapezu (30 cm), a górna podstawa jest wystarczająco szeroka, aby je pomieścić, więc maksymalna średnica wynosi 30 cm. | Kryteria oceniania: Przyznaj punkt za wybranie 30 cm.","mc","Największe koło wycięte z trapezu lub prostokąta jest ograniczone przez najmniejszą wysokość/szerokość",{"kind":"trapezium_max_circle","topCm":30,"bottomCm":60,"heightCm":30}],[2,"W kwadrat po prawej stronie wpisano ciasno 4 jednakowe okręgi (2 rzędy × 2 kolumny), każdy o promieniu 5 cm. Jakie jest pole tego kwadratu w cm²?","400 cm²",["100 cm²","200 cm²","80 cm²"],"Średnica każdego okręgu = 5 × 2 = 10 cm; wzdłuż każdego boku leżą 2 okręgi, więc bok kwadratu = 10 × 2 = 20 cm; pole = 20 × 20 = 400 cm². | Kryteria oceniania: Przyznaj punkt za wybranie 400 cm²; bardzo łatwo zapomnieć pomnożyć przez 2 i pomylić średnicę z promieniem, błędnie wybierając 100 cm².","mc","4 jednakowe okręgi wpisane w kwadrat (długość boku = 4 promienie!)",{"kind":"square_four_circles","radiusCm":5}],[2,"Okrąg o promieniu 4 cm jest ściśle wpisany w przekrzywiony kwadrat ABCD (okrąg dotyka wszystkich czterech boków). Pole kwadratu ABCD wynosi ______ cm².","64",[],"Niezależnie od tego, czy kwadrat jest przekrzywiony, czy nie, długość jego boku jest równa średnicy okręgu = 4 × 2 = 8 cm; pole = 8 × 8 = 64 cm². | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Kwadrat opisany na okręgu (nawet przekrzywiony) ma bok równy średnicy",{"kind":"circle_inscribed_square_outer","radiusCm":4}],[2,"Trzy okręgi (duży, średni i mały) stykają się ze sobą zewnętrznie, a ich promienie wynoszą odpowiednio 15 cm, 10 cm i 5 cm. X, Y i Z to środki tych trzech okręgów, połączone w trójkąt XYZ. Jaki jest obwód trójkąta XYZ w cm?","60 cm",[],"Długości trzech boków to (15 + 10), (10 + 5) i (15 + 5), więc każdy promień jest liczony dwukrotnie:\nObwód: (15 + 10 + 5) × 2 = 30 × 2 = 60 (cm)\nOdpowiedź: Obwód trójkąta XYZ wynosi 60 cm. | Kryteria oceniania: Wymagane działanie w jednej linii, jednostka i zdanie z odpowiedzią; zapomnienie o pomnożeniu przez 2 (30 cm) skutkuje utratą punktów.","word","Obwód trójkąta utworzonego ze środków trzech wzajemnie stycznych okręgów = 2(r1 + r2 + r3)",{"kind":"three_tangent_circles_triangle","r1":15,"r2":10,"r3":5}],[2,"Siu Ching chce użyć cyrkla do narysowania na papierze okręgu o średnicy 9 cm. Rozstaw nóżek cyrkla powinien wynosić ______ cm.","4.5 (lub 4 1/2)",[],"Odległość między obiema nóżkami cyrkla jest równa promieniowi okręgu: 9 ÷ 2 = 4.5 cm. | Kryteria oceniania: Wpisanie 9 cm (pomylenie średnicy z promieniem) daje 0 pkt.","fill","Rozstaw cyrkla jest równy „promieniowi”, a nie średnicy",null],[3,"Rysunek po prawej stronie pokazuje 4 jednakowe okręgi ustawione w rzędzie, przy czym każdy sąsiedni okrąg przechodzi dokładnie przez środek sąsiedniego okręgu. Wiedząc, że całkowita długość AB od skrajnie lewego punktu A do skrajnie prawego punktu B wynosi 80 cm, jaki jest promień każdego okręgu w cm?","16 cm",["10 cm","20 cm","12 cm"],"4 okręgi mają 3 odstępy między środkami (każdy po 1r), plus lewy promień skrajnie lewego okręgu (1r) i prawy promień skrajnie prawego okręgu (1r), więc AB = 3r + 2r = 5r! Stąd r = 80 ÷ 5 = 16 cm. | Kryteria oceniania: Przyznaj punkt za wybranie 16 cm; wielu uczniów błędnie zakłada 4 średnice (8r) lub 4 promienie (4r)!","mc","Zaawansowane zadanie egzaminacyjne: 4 nakładające się okręgi przechodzące przez sąsiednie środki mają długość całkowitą 5r!",{"kind":"four_overlapping_circles_line","count":4,"totalLenCm":80}],[3,"W kwadrat wpisano duży okrąg (środek M); w duży okrąg wpisano średni okrąg (środek N) przechodzący przez M; w średni okrąg wpisano mały okrąg (środek O) przechodzący przez N. Wiedząc, że promień małego okręgu wynosi 3 cm, obwód kwadratu wynosi ______ cm.","96",[],"Promień małego okręgu 3 cm -> średnica 6 cm = promień średniego okręgu; średnica średniego okręgu 12 cm = promień dużego okręgu; średnica dużego okręgu 24 cm = bok kwadratu! Obwód kwadratu = 24 × 4 = 96 cm. | Kryteria oceniania: Stopniowe podwajanie (3 -> 6 -> 12 -> 24 -> ×4 = 96), klasyczne wyzwanie egzaminacyjne!","fill","Trzy zagnieżdżone okręgi podwajające się krokowo (mała średnica = średni promień, średnia średnica = duży promień)",{"kind":"nested_3_circles_in_square","smallRadiusCm":3}],[1,"Złożenie ze sobą dwóch „trapezów” o dokładnie takim samym kształcie i rozmiarze zawsze utworzy ______.","równoległobok",["kwadrat","prostokąt","romb"],"Obrócenie jednego trapezu o 180° i przyłożenie go wzdłuż ukośnego boku daje dwa równoległe boki poziome o długości (górna podstawa + dolna podstawa), zawsze tworząc równoległobok (tak właśnie wyprowadza się wzór na pole trapezu). | Kryteria oceniania: Przyznaj punkt za wybranie równoległoboku.","mc","Dwa identyczne trapezy można zawsze połączyć w równoległobok",null]],"MATH-P5-16-PRISMPYR":[[1,"Kula ma środek O, a punkty A, B, C, D i E leżą na powierzchni kuli. Odległość między którą parą punktów „niekoniecznie” jest taka sama jak między pozostałymi?","D i E",["A i O","B i O","C i O"],"Odległość od środka O do dowolnego punktu na powierzchni kuli jest równa promieniowi (OA = OB = OC); jednak odległość między dwoma punktami na powierzchni D i E zależy od ich położenia i niekoniecznie jest równa promieniowi. | Kryteria oceniania: Przyznaj punkt za wybranie D i E.","mc","Odległości od środka kuli do punktów na powierzchni są równe (ale niekoniecznie między dwoma punktami na powierzchni)",{"kind":"sphere_points","center":"O","surfacePoints":["A","B","C","D","E"]}],[1,"Kulę przecięto poziomo, uzyskując trzy kołowe przekroje X, Y i Z, przy czym tylko przekrój Y przechodzi przez środek O. (a) Który przekrój ma największe pole? Przekrój ______; (b) Wszystkie przekroje mają kształt ______.","(a) Y; (b) kołowy (lub koła)",[],"Każdy przekrój kuli jest kołem, a przekrój przechodzący przez środek ma największy promień, a tym samym największe pole. | Kryteria oceniania: 1 pkt za każdą lukę.","fill","Przekrój przechodzący przez środek kuli ma największe pole",{"kind":"sphere_cross_sections","sections":["X (blisko góry)","Y (przez środek)","Z (blisko dołu)"]}],[1,"Sześcian ma łącznie ______ wierzchołków, ______ ścian i ______ krawędzi. (Wszystkie muszą być poprawne, aby zdobyć punkt)","8, 6, 12",[],"Sześcian (szczególny przypadek graniastosłupa czworokątnego) ma 8 wierzchołków, 6 kwadratowych ścian i 12 równych krawędzi. | Kryteria oceniania: Wszystkie odpowiedzi muszą być poprawne, aby otrzymać punkty.","fill","Podstawowe własności sześcianu (wierzchołki, ściany, krawędzie; wszystko albo nic)",null],[1,"Graniastosłup sześciokątny ma łącznie ______ krawędzi, ______ ścian i ______ wierzchołków.","18, 8, 12",[],"Dla graniastosłupa n-kątnego: krawędzie = 3n = 18, ściany = n + 2 = 8, wierzchołki = 2n = 12. | Kryteria oceniania: 1 pkt za każdą lukę.","fill","Wzory na krawędzie, ściany i wierzchołki graniastosłupa sześciokątnego (3n, n+2, 2n)",null],[1,"Bryła ma 12 krawędzi i 7 wierzchołków. Nazwa tej bryły to ______.","ostrosłup sześciokątny",[],"Sprawdź wzory: graniastosłup czworokątny ma 12 krawędzi, ale 8 wierzchołków; ostrosłup sześciokątny ma 2 × 6 = 12 krawędzi i 6 + 1 = 7 wierzchołków, więc jest to ostrosłup sześciokątny! | Kryteria oceniania: Wpisanie prostopadłościanu / sześcianu (12 krawędzi, ale 8 wierzchołków) daje 0 pkt.","fill","Rozpoznawanie ostrosłupa na podstawie 12 krawędzi i 7 wierzchołków",null],[1,"Gdy pionowy walec przetnie się raz „równolegle do jego podstawy”, jaką figurą płaską jest otrzymany przekrój?","Koło",["Prostokąt","Kwadrat","Trójkąt"],"Przecięcie walca równolegle do podstawy daje przekrój identyczny pod względem kształtu i wielkości z jego podstawą, czyli koło. | Kryteria oceniania: Przyznaj punkt za wybranie Koło.","mc","Poziomy przekrój walca (równoległy do podstawy)",null],[1,"Gdy stożek przetnie się poziomo równolegle do jego podstawy, które z poniższych stwierdzeń najlepiej opisuje otrzymany przekrój w porównaniu z pierwotną podstawą?","Również koło, ale o mniejszym polu",["Również koło, o takim samym polu","Trójkąt","Owal"],"Stożek zwęża się ku wierzchołkowi, więc przekrój równoległy do podstawy ma ten sam kształt co podstawa (koło), lecz mniejsze pole im bliżej wierzchołka. | Kryteria oceniania: Przyznaj punkt za wybranie „Również koło, ale o mniejszym polu”.","mc","Poziomy przekrój stożka ma taki sam kształt jak podstawa, ale mniejsze pole",null],[1,"W pudełku plastycznym znajduje się 5 prostokątów i 2 pięciokąty, które stanowią dokładnie wszystkie ściany pewnej bryły. Ta bryła to ______.","graniastosłup pięciokątny",[],"2 pięciokąty jako dwie podstawy + 5 prostokątów jako ściany boczne = graniastosłup pięciokątny. | Kryteria oceniania: Należy wyraźnie podać „graniastosłup pięciokątny”.","fill","Rozpoznawanie bryły na podstawie 7 ścian (5 prostokątów + 2 pięciokąty)",null],[1,"Rysując tylko „jedną linię prostą” na prostokącie i przecinając wzdłuż niej, której z poniższych par figur „nie da się” uzyskać?","Dwóch kół",["Dwóch trójkątów","Dwóch prostokątów","Jednego trójkąta i jednego trapezu"],"Przecięcie wielokąta wzdłuż linii prostej daje wyłącznie wielokąty o prostych bokach i nigdy nie utworzy zaokrąglonych kół; dwa trójkąty (wzdłuż przekątnej), dwa prostokąty (równolegle do boku) oraz trójkąt i trapez (od wierzchołka do przeciwległego boku) są możliwe. | Kryteria oceniania: Przyznaj punkt za wybranie Dwóch kół.","mc","Rozcinanie wielokąta jednym prostym cięciem",null],[2,"Na stole leży 10 identycznych plastikowych patyczków (jako krawędzie) i 6 plastikowych kulek (jako wierzchołki). Korzystając z tych materiałów (nie wszystkie muszą być użyte), które z poniższych szkieletów brył można zbudować?\nI. Ostrosłup sześciokątny  II. Ostrosłup czworokątny  III. Graniastosłup trójkątny","Tylko II i III",["Tylko I","Tylko II","I, II i III"],"Sprawdź zapotrzebowanie: I. Ostrosłup sześciokątny wymaga 12 patyczków i 7 kulek (za mało!); II. Ostrosłup czworokątny wymaga 8 patyczków i 5 kulek (wystarczy); III. Graniastosłup trójkątny wymaga 9 patyczków i 6 kulek (wystarczy). Stąd tylko II i III. | Kryteria oceniania: Zawsze wypisz potrzebną liczbę krawędzi i wierzchołków dla każdej opcji, aby je porównać!","mc","Wystarczalność plastikowych patyczków (krawędzi) i kulek (wierzchołków) do budowy szkieletów brył (I/II/III)",null],[2,"Dla ostrosłupa prawidłowego czworokątnego: (a) przekrój uzyskany przez cięcie równoległe do podstawy to ______; (b) przekrój uzyskany przez cięcie pionowe przechodzące przez wierzchołek i prostopadłe do podstawy to ______.","(a) kwadrat (lub czworokąt); (b) trójkąt",[],"Podstawą ostrosłupa czworokątnego jest kwadrat, więc cięcie równoległe do podstawy daje mniejszy kwadrat; cięcie pionowe przez wierzchołek daje trójkąt równoramienny. | Kryteria oceniania: 1 pkt za każdą lukę.","fill","Różne przekroje ostrosłupa czworokątnego: równoległy do podstawy vs pionowy przez wierzchołek",null]],"MATH-P5-15-CUBENET":[[1,"Którą z poniższych siatek złożonych z 6 kwadratów „można” złożyć w sześcian?","Rysunek A",["Rysunek B","Rysunek C","Rysunek D"],"Układ 1-4-1 można złożyć w sześcian; siatki z blokiem 2×2, zachodzącymi na siebie ścianami po tej samej stronie lub 5 kwadratami w jednym rzędzie nie mogą utworzyć zamkniętego sześcianu. | Kryteria oceniania: Przyznaj punkt za wybranie Rysunku A.","mc","Poprawna siatka sześcianu (1-4-1 poprawna; blok 2x2, 4-2 po tej samej stronie, pięć w rzędzie niepoprawne)",{"kind":"cube_nets_mc","options":[{"label":"A","pattern":"1-4-1","valid":true},{"label":"B","pattern":"2x2_block","valid":false},{"label":"C","pattern":"same_side_4_2","valid":false},{"label":"D","pattern":"five_in_row","valid":false}]}],[1,"Aby utworzyć pełną siatkę „walca”, który z poniższych zestawów figur płaskich jest potrzebny?","1 prostokąt i 2 jednakowe koła",["1 prostokąt i 1 koło","1 wycinek koła i 1 koło","2 prostokąty i 2 koła"],"Rozwinięcie powierzchni bocznej walca daje 1 prostokąt, a górna i dolna podstawa to 2 jednakowe koła. | Kryteria oceniania: Przyznaj punkt za wybranie 1 prostokąt i 2 jednakowe koła.","mc","Elementy siatki walca (1 prostokąt + 2 jednakowe koła)",null],[2,"Aby zbudować szkielet prostopadłościanu o długości 8 cm, szerokości 5 cm i wysokości 3 cm, jaka łączna długość drutu jest potrzebna?","64 cm",["16 cm","32 cm","120 cm"],"Prostopadłościan ma po 4 krawędzie dla długości, szerokości i wysokości: łączna długość = (8 + 5 + 3) × 4 = 16 × 4 = 64 cm. | Kryteria oceniania: Przyznaj punkt za wybranie 64 cm; 120 cm to zmyłka z błędnego obliczenia objętości!","mc","Łączna długość 12 krawędzi szkieletu prostopadłościanu (3 grupy po 4 krawędzie)",null],[2,"Otwarte od góry tekturowe pudełko w kształcie prostopadłościanu (długość 10 cm, szerokość 6 cm, wysokość 4 cm) ma łącznie ______ ścian; do jego wykonania potrzeba 1 podstawy o wymiarach 10×6, 2 ścian bocznych o wymiarach 10×4 oraz ______ ścian bocznych o wymiarach 6×4.","5, 2",[],"Otwarty od góry prostopadłościan nie ma górnej ściany, co daje łącznie 5 ścian: 1 podstawa (10×6) + 2 ściany przednia/tylna (10×4) + 2 ściany lewa/prawa (6×4). | Kryteria oceniania: 1 pkt za każdą lukę.","fill","Dopasowywanie wymiarów przeciwległych ścian w siatce prostopadłościanu bez wieczka",null],[3,"Gdy siatkę sześcianu typu „1-4-1” (górny kwadrat A; środkowy rząd od lewej do prawej B, C, D, E; dolny kwadrat F) złożymy w sześcian:\n(a) Ścianą naprzeciwko ściany „A” jest ściana ______;\n(b) Ścianą naprzeciwko ściany „B” jest ściana ______;\n(c) Ścianą naprzeciwko ściany „C” jest ściana ______.","(a) F; (b) D; (c) E",[],"W siatce 1-4-1 ściany oddzielone jednym kwadratem w tym samym rzędzie leżą naprzeciwko siebie (B naprzeciwko D, C naprzeciwko E), a górna i dolna klapka A i F są naprzeciwko siebie. | Kryteria oceniania: Wszystkie odpowiedzi muszą być poprawne, aby otrzymać punkty.","fill","Znajdowanie przeciwległych ścian w siatce sześcianu (pomiń jeden kwadrat dla przeciwległej ściany)",{"kind":"cube_net_opposite_face","pattern":"1-4-1","labels":{"top":"A","row":["B","C","D","E"],"bottom":"F"}}]],"MATH-P5-08-ALGEXPR":[[1,"Które z poniższych wyrażeń algebraicznych jest uproszczoną postacią „y + y + y”?","3y",["y + 3","y/3","3 - y"],"Dodanie 3 jednakowych y jest równe 3 × y; w algebrze znak mnożenia się pomija i zapisuje 3y. | Kryteria oceniania: Przyznaj punkt za wybranie 3y.","mc","Upraszczanie wyrażenia algebraicznego: y + y + y = 3y (nie y + 3)",null],[1,"Odpowiedz za pomocą wyrażeń algebraicznych: (a) W lodówce było 12 butelek napoju gazowanego. Tata i mama wypili łącznie F butelek. Zostało ______ butelek napoju; (b) Skarbonka Ming Minga jest pusta. Codziennie wrzuca do niej $m. Po 5 dniach ma łącznie $______.","(a) 12 - F; (b) 5m",[],"(a) Początkowa ilość minus wypite = 12 - F; (b) $m dziennie × 5 dni = 5m. | Kryteria oceniania: 1 pkt za każdą lukę; wpisanie F - 12 w (a) daje 0 pkt; w (b) pomiń znak mnożenia i napisz 5m.","fill","Zapisywanie codziennego odejmowania i mnożenia za pomocą wyrażeń algebraicznych",null],[1,"Które z poniższych wyrażeń algebraicznych oznacza „6 podzielić przez y, a następnie odjąć 2”?","6/y - 2",["6/(y - 2)","(y - 2)/6","y/6 - 2"],"„6 podzielić przez y” zapisujemy jako 6/y, a „następnie odjąć 2” odejmuje 2 poza ułamkiem, dając 6/y - 2; zapis 6/(y - 2) oznacza 6 podzielone przez (y - 2). | Kryteria oceniania: Przyznaj punkt za wybranie 6/y - 2.","mc","Najpierw dzielenie potem odejmowanie vs najpierw odejmowanie potem dzielenie (grupująca rola kreski ułamkowej)",null],[1,"Oblicz wartość wyrażenia „m / 5” w zależności od wartości m: (a) Gdy m = 45, m / 5 = ______; (b) Gdy m = 70, m / 5 = ______.","(a) 9; (b) 14",[],"45 ÷ 5 = 9; 70 ÷ 5 = 14. | Kryteria oceniania: 1 pkt za każdą lukę.","fill","Podstawianie wartości do wyrażenia algebraicznego",null],[2,"Które z poniższych zapisów są „równaniami”? (Wpisz wszystkie litery oznaczające poprawne odpowiedzi; wszystkie muszą być poprawne, aby zdobyć punkt)\nA. 4W < 10   B. 12 ÷ 4 = 3   C. 6B = 2   D. 7 ≠ y/6   E. 5/k - 9   F. 8 = (Q - 3)/2","C, F",[],"Równanie musi zawierać zarówno niewiadomą, jak i znak równości „=”. A i D to nierówności; B nie ma niewiadomej; E nie ma znaku równości (to tylko wyrażenie algebraiczne); jedynie C i F są równaniami! | Kryteria oceniania: Wszystko musi być poprawnie; uczniowie często pomijają F, ponieważ niewiadoma znajduje się po prawej stronie.","fill","Definicja równania: musi zawierać zarówno niewiadomą, jak i znak równości (wszystko albo nic)",null],[1,"Trapez równoramienny ma górną podstawę 8 cm, dolną podstawę 12 cm, a każde ukośne ramię ma długość B cm. Zapisz jego obwód jako wyrażenie algebraiczne w najprostszej postaci: ______ cm.","20 + 2B (lub 2B + 20)",[],"Obwód = 8 + 12 + B + B = 20 + 2B cm. | Kryteria oceniania: Odejmij punkty / 0 pkt, jeśli nie uproszczono (8 + 12 + B + B) lub pominięto jedno ramię (20 + B).","fill","Wyrażenie algebraiczne na obwód trapezu równoramiennego (dwa ramiona = 2B)",{"kind":"isosceles_trapezium_alg","topCm":8,"bottomCm":12,"legExpr":"B"}],[2,"Równoległobok ma podstawę 9 m, wysokość Y m i skośny bok 6 m. Zapisz jego pole jako wyrażenie algebraiczne: ______ m².","9Y",[],"Pole równoległoboku = podstawa × wysokość = 9 × Y = 9Y m² (skośny bok 6 m jest zbędny). | Kryteria oceniania: Wpisanie 6Y lub 54 daje 0 pkt.","fill","Wyrażenie algebraiczne na pole równoległoboku ze skośnym bokiem jako zmyłką",{"kind":"parallelogram_alg_area","baseM":9,"heightExpr":"Y","slantM":6}],[2,"Nauczyciel dzieli słoik z K szczęśliwymi gwiazdkami po równo między Tsz Ching i 3 kolegów z klasy. Zapisz liczbę szczęśliwych gwiazdek, jaką dostanie każda osoba, jako wyrażenie algebraiczne: ______.","K / 4",[],"Tsz Ching plus 3 kolegów z klasy to łącznie 1 + 3 = 4 osoby, więc każda osoba dostaje K / 4 szczęśliwych gwiazdek. | Kryteria oceniania: Wpisanie K / 3 (zapomnienie o wliczeniu Tsz Ching) daje 0 pkt!","fill","Ukryta liczba osób w wyrażeniu algebraicznym: bohater plus 3 kolegów (dziel przez 4, nie przez 3!)",null],[3,"Dzisiejszy indeks UV wynosi P, co stanowi dokładnie 2-krotność wczorajszego indeksu UV; prognozowany jutrzejszy indeks UV jest o 3 większy niż wczorajszy. Zapisz prognozowany jutrzejszy indeks UV jako wyrażenie algebraiczne: ______.","P / 2 + 3",[],"Dzisiejszy to 2-krotność wczorajszego, więc wczorajszy indeks UV wynosił P / 2; jutrzejszy jest o 3 większy od wczorajszego, co daje P / 2 + 3. | Kryteria oceniania: Częstym błędem odwrócenia wielokrotności jest zapisanie 2P + 3 (0 pkt).","fill","Odwracanie wielokrotności, aby zapisać wczorajszą wielkość algebraicznie (P ÷ 2, nie 2P)",null],[1,"Każde pudełko ołówków zawiera Y ołówków. Pani Lee kupuje 8 pudełek i rozdaje 5 ołówków swoim uczniom. Pani Lee ma teraz ______ ołówków.","8Y - 5",[],"8 pudełek zawiera łącznie 8Y ołówków; po rozdaniu 5 ołówków zostaje 8Y - 5 ołówków. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Dwuetapowe wyrażenie algebraiczne: zakup 8 pudełek po Y ołówków i rozdanie 5",null]],"MATH-P5-09-EQUATION1":[[1,"Rozwiąż poniższe równania: (a) 4w = 72, w = ______; (b) y / 12 = 24, y = ______.","(a) 18; (b) 288",[],"(a) w = 72 ÷ 4 = 18; (b) y = 24 × 12 = 288. | Kryteria oceniania: Częsty błąd w (b): liczenie 24 ÷ 12 = 2 (0 pkt).","fill","Rozwiązywanie prostych równań z mnożeniem i dzieleniem",null],[1,"Rozwiąż równanie: y / 24 = 1 / 4, y = ______.","6",[],"Pomnóż obie strony przez 24: y = (1/4) × 24 = 6. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Rozwiązywanie jednoetapowego równania z ułamkiem",null],[1,"Rozwiąż poniższe równania: (a) 4H - 22 = 22, H = ______; (b) 2w - 60 = 34, w = ______.","(a) 11; (b) 47",[],"(a) 4H = 22 + 22 = 44, H = 11; (b) 2w = 34 + 60 = 94, w = 47. | Kryteria oceniania: 1 pkt za każdą lukę; częsty błąd w (a): zobaczenie dwóch liczb 22 i błędne skrócenie ich do 0!","fill","Rozwiązywanie równań dwuetapowych: najpierw przenieś wyraz stały, potem podziel przez współczynnik",null],[1,"Starszy brat ma k naklejek. Młodsza siostra ma o 5 więcej niż 2-krotność liczby naklejek starszego brata. Wiedząc, że młodsza siostra ma 31 naklejek, wskaż, które z poniższych równań pozwala obliczyć liczbę naklejek starszego brata.","2k + 5 = 31",["2k - 5 = 31","k/2 - 5 = 31","k/2 + 5 = 31"],"O 5 więcej niż 2-krotność naklejek starszego brata to 2k + 5, co równa się 31 naklejkom młodszej siostry, więc równanie ma postać 2k + 5 = 31. | Kryteria oceniania: Przyznaj punkt za wybranie 2k + 5 = 31.","mc","Wybieranie poprawnego równania na podstawie opisu słownego",null],[1,"Pan Wong kupuje 2 identyczne teczki i pudełko długopisów za $30, płacąc łącznie $100. Ile kosztuje każda teczka? (Rozwiąż za pomocą równania)","$35",[],"Niech $y oznacza cenę każdej teczki.\n2y + 30 = 100\n2y = 70\ny = 35\nOdpowiedź: Każda teczka kosztuje $35. | Kryteria oceniania: Bezwzględny wymóg: należy wprowadzić niewiadomą i ułożyć równanie; rozwiązanie czysto arytmetyczne (100 - 30) ÷ 2 daje 0 pkt za całe zadanie!","word","Wymagane rozwiązanie równaniem (wprowadź niewiadomą, ułóż równanie, rozwiąż, zapisz odpowiedź)",null],[2,"Mama kupuje pudełko cukierków i dzieli je po równo do dwóch szklanych słoików. Po tym, jak starsza siostra dorzuciła po 10 kolejnych cukierków do każdego słoika, w każdym słoiku jest 38 cukierków. Ile cukierków było w pudełku na początku? (Rozwiąż za pomocą równania)","56 cukierków",[],"Niech x oznacza początkową liczbę cukierków w pudełku.\nx / 2 + 10 = 38\nx / 2 = 28\nx = 56\nOdpowiedź: Na początku w pudełku było 56 cukierków. | Kryteria oceniania: Należy rozwiązać równaniem; najpierw odejmij 10 przed pomnożeniem przez 2 (pomnożenie przez 2 na początku bez pomnożenia 10 dające x + 10 = 76 skutkuje 0 pkt).","word","Zadanie tekstowe z równaniem dwuetapowym z dzieleniem (x/2 + 10 = 38)",null],[3,"Prostokąt ma długość y cm, szerokość 7 cm i obwód 38 cm. Ułóż równanie, aby znaleźć długość prostokąta: y = ______ cm.","12",[],"Równanie: 2(y + 7) = 38 -> y + 7 = 19 -> y = 12 (cm). | Kryteria oceniania: Przyznaj punkt za poprawne równanie i właściwe wyliczenie y = 12.","fill","Równanie dwuetapowe z nawiasem (2(y + 7) = 38) powiązane z obwodem prostokąta",null],[1,"Rozwiąż równanie: 5m + 18 = 63, m = ______.","9",[],"5m = 63 - 18 = 45; m = 45 ÷ 5 = 9. | Kryteria oceniania: Przyznaj punkt za poprawną odpowiedź.","fill","Rozwiązywanie dwuetapowego równania z dodawaniem",null]],"MATH-P5-18-COMPBAR":[[1,"Przyjrzyj się uważnie złożonemu wykresowi słupkowemu obok siebie „Sprzedaż słodkich zup w cukierni (sty–kwi)” (Zupa z czerwonej fasoli vs Zupa z zielonej fasoli, w miskach): Sty (120, 100), Lut (90, 140), Mar (160, 200), Kwi (150, 110).\n(a) Liczba misek Zupy z zielonej fasoli sprzedanych w marcu jest 2 razy większa niż liczba sprzedana w miesiącu ______;\n(b) Miesiące, w których sprzedano mniej misek Zupy z zielonej fasoli niż Zupy z czerwonej fasoli, to ______ i ______ (wszystkie muszą być poprawne, aby zdobyć punkt);\n(c) Od stycznia do kwietnia sprzedano łącznie ______ misek Zupy z czerwonej fasoli.","(a) styczeń (lub sty); (b) styczeń, kwiecień (lub sty, kwi); (c) 520",[],"(a) 200 misek Zupy z zielonej fasoli w marcu to 2 razy więcej niż 100 misek w styczniu; (b) Styczeń (100 < 120) i kwiecień (110 < 150); (c) 120 + 90 + 160 + 150 = 520 misek. | Kryteria oceniania: Wszystkie odpowiedzi w (b) muszą być poprawne, aby otrzymać punkty.","fill","Porównywanie dwóch serii na złożonym wykresie słupkowym z słupkami obok siebie",{"kind":"compound_bar_chart","style":"side_by_side","title":"Sprzedaż słodkich zup w cukierni (sty–kwi)","series":["Zupa z czerwonej fasoli","Zupa z zielonej fasoli"],"items":[{"label":"Sty","v1":120,"v2":100},{"label":"Lut","v1":90,"v2":140},{"label":"Mar","v1":160,"v2":200},{"label":"Kwi","v1":150,"v2":110}]}],[1,"Przyjrzyj się uważnie skumulowanemu wykresowi słupkowemu „Roczna produkcja smartfonów (w 10 000 szt.)” (1. półrocze, 2. półrocze): 2021 (40, 35), 2022 (50, 0), 2023 (45, 55), 2024 (60, 60).\n(a) W 2. półroczu ______ roku firma nie wyprodukowała żadnych smartfonów;\n(b) Produkcja z 1. półrocza w 2023 roku stanowi ______ całkowitej produkcji w tym roku (w najprostszej postaci).","(a) 2022; (b) 9/20",[],"(a) Produkcja z 2. półrocza w 2022 roku wynosi 0; (b) Całkowita produkcja w 2023 roku = 45 + 55 = 100 (dziesiątek tysięcy sztuk), więc 1. półrocze = 45/100 = 9/20. | Kryteria oceniania: Odejmij punkty, jeśli (b) nie jest skrócone (45/100).","fill","Odczytywanie sum i roku z zerową produkcją ze skumulowanego wykresu słupkowego",{"kind":"compound_bar_chart","style":"stacked","title":"Roczna produkcja smartfonów (w 10 000 szt.)","series":["1. półrocze","2. półrocze"],"items":[{"label":"2021","v1":40,"v2":35},{"label":"2022","v1":50,"v2":0},{"label":"2023","v1":45,"v2":55},{"label":"2024","v1":60,"v2":60}]}],[1,"Zgodnie ze złożonym wykresem słupkowym obok siebie „Korzystanie ze szkolnych pomieszczeń w zeszłym miesiącu (wizyty)”: Biblioteka (Chłopcy 60, Dziewczęta 90), Pracownia komputerowa (Chłopcy 80, Dziewczęta 70), Sala muzyczna (Chłopcy 40, Dziewczęta 50), Aula (Chłopcy 75, Dziewczęta 45).\n(a) Które dwa pomieszczenia miały taką samą „łączną liczbę wizyt”? (Wszystkie muszą być poprawne, aby zdobyć punkt) ______ i ______;\n(b) Dziewczęta odwiedziły Bibliotekę o ______ razy więcej niż Salę muzyczną.","(a) Biblioteka, Pracownia komputerowa; (b) 40",[],"(a) Biblioteka: 60 + 90 = 150, Pracownia komputerowa: 80 + 70 = 150, co jest równe; (b) 90 - 50 = 40 wizyt. | Kryteria oceniania: Wszystkie odpowiedzi w (a) muszą być poprawne, aby otrzymać punkty.","fill","Sumowanie chłopców i dziewcząt na złożonym wykresie słupkowym w celu znalezienia pomieszczeń o równej sumie",{"kind":"compound_bar_chart","style":"side_by_side","title":"Korzystanie ze szkolnych pomieszczeń w zeszłym miesiącu (wizyty)","series":["Chłopcy","Dziewczęta"],"items":[{"label":"Biblioteka","v1":60,"v2":90},{"label":"Pracownia komputerowa","v1":80,"v2":70},{"label":"Sala muzyczna","v1":40,"v2":50},{"label":"Aula","v1":75,"v2":45}]}],[1,"Chińska restauracja sprzedała w zeszłym miesiącu dim sum: Małe 8588 talerzyków, Średnie 2262 talerzyki, Duże 4896 talerzyków, Specjalne 6933 talerzyki. Najpierw „zaokrąglij wszystkie dane do pełnych tysięcy”, a potem narysuj piktogram, w którym 1 ● oznacza 1000 talerzyków. Ile ● należy narysować łącznie dla Małych i Dużych dim sum? ______","14",[],"Małe: 8588 -> 9000 (9 ●); Duże: 4896 -> 5000 (5 ●); razem 9 + 5 = 14 ●. | Kryteria oceniania: Najpierw zaokrąglij każdą kategorię przed policzeniem symboli (nie sumuj przed zaokrągleniem).","fill","Zaokrąglanie danych do pełnych tysięcy w celu sporządzenia piktogramu, gdzie 1 symbol = 1000",null],[1,"Sprzedawca w sklepie pracował 8 1/5 godziny w poniedziałek, 7 godzin we wtorek i 9 1/10 godziny w środę. Jaki był jego średni czas pracy dziennie w ciągu tych trzech dni? (Podaj wynik w najprostszej postaci)","8 1/10 godziny",[],"Średnia na dzień: (8 1/5 + 7 + 9 1/10) ÷ 3 = 24 3/10 ÷ 3 = (243/10) × (1/3) = 81/10 = 8 1/10 (godziny)\nOdpowiedź: Jego średni czas pracy wynosił 8 1/10 godziny dziennie. | Kryteria oceniania: Wymagane pełne wyrażenie, najprostsza postać i zdanie z odpowiedzią.","word","Średnia liczb mieszanych (łączne godziny pracy z 3 dni podzielone przez 3)",null],[2,"W październiku oddział A lodziarni sprzedał 4 smaki lodów: waniliowe 240 pucharków, czekoladowe 310 pucharków, truskawkowe 190 pucharków i mango 260 pucharków; oddział B sprzedał łącznie 920 pucharków tych samych 4 smaków.\n(a) Oddział A sprzedał średnio ______ pucharków na jeden smak;\n(b) Różnica w łącznej sprzedaży między oboma oddziałami w październiku wyniosła ______ pucharków.","(a) 250; (b) 80",[],"(a) Suma dla oddziału A = 240 + 310 + 190 + 260 = 1000 pucharków, średnia na smak = 1000 ÷ 4 = 250 pucharków; (b) 1000 - 920 = 80 pucharków. | Kryteria oceniania: 1 pkt za każdą lukę.","fill","Obliczanie średniej sprzedaży na smak dla oddziału A i różnicy w sprzedaży całkowitej",null],[2,"Wyniki końcowych egzaminów Siu Mei z czterech przedmiotów (maksymalnie 100 punktów z przedmiotu): język chiński 82, język angielski 74, matematyka 91, wiedza ogólna 78. Jeśli przedział 75–84 punktów to ocena B:\n(a) Siu Mei uzyskała ocenę B z ______ przedmiotów;\n(b) Ze wszystkich czterech przedmiotów Siu Mei straciła łącznie ______ punktów.","(a) 2; (b) 75",[],"(a) Wyniki z przedziału 75–84 to język chiński (82) i wiedza ogólna (78), czyli 2 przedmioty (język angielski 74 jest poniżej 75); (b) Maksymalna liczba punktów z 4 przedmiotów = 400, suma zdobytych = 82 + 74 + 91 + 78 = 325, łącznie stracone punkty = 400 - 325 = 75. | Kryteria oceniania: 1 pkt za każdą lukę.","fill","Interpretowanie przedziałów ocen (75-84) i obliczanie łącznej liczby straconych punktów z egzaminów",null],[3,"W zeszłym tygodniu dwa oddziały cukierni sprzedawały serniki ($45 za sztukę) i ciasta z mango ($38 za sztukę): oddział w Central sprzedał 60 serników i 50 ciast z mango; oddział w Causeway Bay sprzedał 48 serników i 65 ciast z mango. Łączny przychód ze sprzedaży tych dwóch rodzajów ciast w obu oddziałach różnił się o $______.","30",[],"Oddział w Central = 60 × 45 + 50 × 38 = 2700 + 1900 = $4600; oddział w Causeway Bay = 48 × 45 + 65 × 38 = 2160 + 2470 = $4630; różnica = 4630 - 4600 = $30. | Kryteria oceniania: Dokładnie oblicz każdą sumę ważoną przed odejmowaniem.","fill","Łączenie danych sprzedaży z cenami jednostkowymi w celu znalezienia różnicy przychodów dwóch oddziałów",null]],"MATH-P5-17-BEARING":[[2,"Siu Mei stoi zwrócona twarzą na południowy wschód. Po obróceniu się w lewo o kąt prosty, w jakim kierunku zwrócone są teraz jej „plecy”?","Południowy zachód",["Południowy wschód","Północny wschód","Północny zachód"],"Stojąc twarzą na południowy wschód i obracając się w lewo o 90° (przeciwnie do ruchu wskazówek zegara), staje twarzą na północny wschód; gdy stoi twarzą na północny wschód, jej „plecy” są zwrócone na południowy zachód! | Kryteria oceniania: Przyznaj punkt za wybranie Południowy zachód; przeoczenie słowa „plecy” prowadzi do błędnego wybrania Północny wschód.","mc","Powtórka z 8 kierunków świata: obrót o kąt prosty, a następnie pytanie o kierunek za plecami",null]]};
  Object.keys(ADDON).forEach(function (tid) {
    B["P5"][tid] = B["P5"][tid] || [];
    ADDON[tid].forEach(function (row) {
      B["P5"][tid].push(function () {
        var svgHtml = (row[7] && H.SVG_EXAM) ? H.SVG_EXAM.render(row[7], "pl") : '';
        return H.mkQ(row[0], row[1], row[2], row[3], row[4], { mode: row[5], trap: row[6], svg: svgHtml });
      });
    });
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* __LM_HK_EXAM_ADDON_END__ */
